#!/usr/bin/env node
/**
 * flight-scraper.js — 通用节假日机票价格抓取工具
 *
 * 使用：
 *   node flight-scraper.js --to 长沙 --from 上海,深圳,北京 [--holidays 清明节,劳动节,国庆节] [--port 9222]
 *
 * 输出：
 *   - flight-prices.json（符合 HolidayFlightPrices 结构）
 *   - 可直接 import 进 trips/<city>/config.ts
 *
 * 数据来源：携程机票价格日历（需本地 Chrome 已登录）
 *
 * 依赖：仅 Node.js 内置模块
 */

"use strict";
const http = require("http");
const fs   = require("fs");
const net  = require("net");
const path = require("path");

// ─── 参数解析 ────────────────────────────────────────────────
const args = process.argv.slice(2);
const get  = (flag) => { const i = args.indexOf(flag); return i >= 0 ? args[i + 1] : null; };

const TO_CITY    = get("--to")       || "";
const FROM_CITIES = (get("--from")   || "上海,深圳,北京").split(",").map(s => s.trim());
const CDP_PORT   = parseInt(get("--port") || "9222", 10);

// 默认抓清明/劳动/端午/国庆
const HOLIDAYS = (get("--holidays") || "清明节,劳动节,端午节,国庆节")
  .split(",").map(s => s.trim());

if (!TO_CITY) {
  console.error("❌ 请传入 --to，如：--to 昆明");
  process.exit(1);
}

// 城市 IATA/拼音代码映射（携程 URL 用）
const CITY_CODE = {
  "上海": "sha", "北京": "bjs", "深圳": "szx", "广州": "can",
  "成都": "ctu", "杭州": "hgh", "西安": "sia", "武汉": "wuh",
  "长沙": "csx", "重庆": "ckg", "南京": "njc", "天津": "tsn",
  // 目的地
  "昆明": "kmg", "三亚": "syx", "丽江": "ljg", "拉萨": "lxa",
  "西双版纳": "jjn", "大理": "dlu", "桂林": "kwe",
};

// 节假日日期范围（根据当年国务院通知填写，可传 --holidays-json 覆盖）
const HOLIDAY_DATES = {
  "清明节": { out: ["04-03", "04-04"], back: ["04-06", "04-07"] },
  "劳动节": { out: ["04-29", "04-30"], back: ["05-05", "05-06"] },
  "端午节": { out: ["05-30", "05-31"], back: ["06-02", "06-03"] },
  "国庆节": { out: ["09-29", "09-30"], back: ["10-07", "10-08"] },
};

// ─── CDP 工具（同 image-scraper）────────────────────────────

function httpGet(url) {
  return new Promise((resolve, reject) => {
    http.get(url, res => {
      let data = "";
      res.on("data", d => (data += d));
      res.on("end", () => { try { resolve(JSON.parse(data)); } catch { resolve(data); } });
    }).on("error", reject);
  });
}

function connectCDP(wsUrl) {
  return new Promise((resolve, reject) => {
    const url  = new URL(wsUrl);
    const sock = net.createConnection({ host: url.hostname, port: parseInt(url.port) });
    const key  = require("crypto").randomBytes(16).toString("base64");
    let   upgraded = false, handlers = {}, msgId = 1, partial = Buffer.alloc(0);

    sock.on("connect", () => {
      sock.write(
        `GET ${url.pathname} HTTP/1.1\r\nHost: ${url.host}\r\nUpgrade: websocket\r\n` +
        `Connection: Upgrade\r\nSec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`
      );
    });

    sock.on("data", chunk => {
      if (!upgraded) {
        const s = chunk.toString("binary");
        if (!s.includes("\r\n\r\n")) return;
        upgraded = true;
        const idx = chunk.indexOf("\r\n\r\n");
        if (idx + 4 < chunk.length) processFrame(chunk.slice(idx + 4));
        resolve(api);
        return;
      }
      processFrame(chunk);
    });

    function processFrame(buf) {
      partial = Buffer.concat([partial, buf]);
      while (partial.length >= 2) {
        const opcode = partial[0] & 0x0f;
        let payloadLen = partial[1] & 0x7f;
        let offset = 2;
        if (payloadLen === 126) { if (partial.length < 4) break; payloadLen = partial.readUInt16BE(2); offset = 4; }
        if (partial.length < offset + payloadLen) break;
        const payload = partial.slice(offset, offset + payloadLen);
        partial = partial.slice(offset + payloadLen);
        if (opcode === 1) {
          try {
            const obj = JSON.parse(payload.toString("utf8"));
            if (obj.id && handlers[obj.id]) { handlers[obj.id](obj.result); delete handlers[obj.id]; }
          } catch {}
        }
      }
    }

    function send(method, params = {}) {
      return new Promise(res => {
        const id = msgId++;
        handlers[id] = res;
        const body    = JSON.stringify({ id, method, params });
        const len     = Buffer.byteLength(body);
        const frame   = Buffer.alloc(len + 10);
        frame[0] = 0x81;
        frame[1] = 0x80 | (len < 126 ? len : 126);
        let off = 2;
        if (len >= 126) { frame.writeUInt16BE(len, 2); off = 4; }
        const mask = require("crypto").randomBytes(4);
        mask.copy(frame, off); off += 4;
        const payload = Buffer.from(body);
        for (let i = 0; i < payload.length; i++) frame[off + i] = payload[i] ^ mask[i % 4];
        sock.write(frame.slice(0, off + len));
      });
    }

    const api = {
      send,
      navigate: (url) => send("Page.navigate", { url }),
      eval: (expr) => send("Runtime.evaluate", { expression: expr, returnByValue: true })
        .then(r => r?.result?.value),
      waitFor: (ms) => new Promise(r => setTimeout(r, ms)),
      close: () => sock.destroy(),
    };

    sock.on("error", reject);
  });
}

// ─── 价格抓取逻辑 ─────────────────────────────────────────────

function makeCtrip(from, to, date) {
  const fc = CITY_CODE[from] || from.toLowerCase();
  const tc = CITY_CODE[to]   || to.toLowerCase();
  return `https://flights.ctrip.com/online/list/oneway-${fc}-${tc}?depdate=${date}&cabin=y`;
}

/**
 * 解析携程日期栏文本，返回 { "04-03": 480, "04-04": 520, ... }
 * 格式：MM-DD中文字符\n¥价格\n\t
 */
function parseCtripPrices(text) {
  const re = /(\d{2}-\d{2})[^\d\n]{0,4}\n[¥￥](\d{3,5})/g;
  const map = {};
  let m;
  while ((m = re.exec(text)) !== null) map[m[1]] = parseInt(m[2]);
  return map;
}

async function fetchPriceForDate(cdp, from, to, date) {
  const url = makeCtrip(from, to, date);
  await cdp.navigate(url);
  await cdp.waitFor(3500);

  const text = await cdp.eval(`
    (function() {
      const el = document.querySelector('.calendar-price-panel, .priceCalendarWrap, [class*="priceCalendar"]');
      return el ? el.innerText : document.body.innerText.slice(0, 3000);
    })()
  `);

  const prices = parseCtripPrices(text || "");
  return prices[date] ? `¥${prices[date]}` : "N/A";
}

// ─── 主流程 ───────────────────────────────────────────────────

async function main() {
  console.log(`\n🛫 flight-scraper — ${FROM_CITIES.join("/")} → ${TO_CITY}`);
  console.log(`📅 节假日：${HOLIDAYS.join(", ")}\n`);

  const tabs  = await httpGet(`http://localhost:${CDP_PORT}/json/list`);
  const tab   = tabs.find(t => t.type === "page" && t.webSocketDebuggerUrl);
  if (!tab) throw new Error("没有找到可用的浏览器 tab");
  console.log(`✅ 连接到 tab: ${tab.title || tab.url}`);
  const cdp = await connectCDP(tab.webSocketDebuggerUrl);

  const routes = {};

  for (const from of FROM_CITIES) {
    const routeKey = `${from} → ${TO_CITY}`;
    routes[routeKey] = {};
    console.log(`\n📍 路线：${routeKey}`);

    for (const holiday of HOLIDAYS) {
      const dates = HOLIDAY_DATES[holiday];
      if (!dates) { console.log(`  ⚠️  未知节假日：${holiday}`); continue; }

      for (const d of dates.out) {
        const key   = `${holiday}(${d}出发)`;
        const price = await fetchPriceForDate(cdp, from, TO_CITY, `2026-${d}`);
        routes[routeKey][key] = { price, source: "携程" };
        console.log(`  ${key}: ${price}`);
      }
      for (const d of dates.back) {
        const key   = `${holiday}(${d}返回)`;
        const price = await fetchPriceForDate(cdp, TO_CITY, from, `2026-${d}`);
        routes[routeKey][key] = { price, source: "携程" };
        console.log(`  ${key}: ${price}`);
      }
    }
  }

  cdp.close();

  const now  = new Date();
  const date = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;

  const output = {
    queryDate: date,
    note: "数据来源：携程机票价格日历，价格为当日查询最低价，仅供参考",
    routes,
  };

  const jsonPath = path.resolve(process.cwd(), "flight-prices.json");
  fs.writeFileSync(jsonPath, JSON.stringify(output, null, 2));
  console.log(`\n📄 结果已写入：${jsonPath}`);
  console.log(`\n下一步：将 flight-prices.json 导入 trips/${TO_CITY.toLowerCase()}/config.ts 的 holidayFlightPrices 字段`);
}

main().catch(e => { console.error("❌", e.message); process.exit(1); });
