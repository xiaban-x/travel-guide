#!/usr/bin/env node
/**
 * image-scraper.js — 通用小红书图片抓取工具
 *
 * 使用：
 *   node image-scraper.js --city changsha --keywords "橘子洲头,岳麓山,太平街" [--count 4] [--port 9222]
 *
 * 输出：
 *   - 图片下载到 public/trips/<city>/spots/<keyword>_<n>.jpg
 *   - scraped-images.json 记录所有抓取结果
 *
 * 前提：
 *   - Chrome 以 --remote-debugging-port=9222 启动
 *   - Chrome 已登录小红书
 *
 * 依赖：仅 Node.js 内置模块（http, https, fs, net, crypto）
 */

"use strict";
const http  = require("http");
const https = require("https");
const fs    = require("fs");
const path  = require("path");
const net   = require("net");

// ─── 参数解析 ────────────────────────────────────────────────
const args = process.argv.slice(2);
const get  = (flag) => { const i = args.indexOf(flag); return i >= 0 ? args[i + 1] : null; };

const CITY     = get("--city")     || "unknown";
const KEYWORDS = (get("--keywords") || "").split(",").map(s => s.trim()).filter(Boolean);
const COUNT    = parseInt(get("--count") || "4", 10);
const CDP_PORT = parseInt(get("--port")  || "9222", 10);
const OUT_DIR  = path.resolve(process.cwd(), `public/trips/${CITY}/spots`);

if (!KEYWORDS.length) {
  console.error("❌ 请传入 --keywords，如：--keywords \"橘子洲头,岳麓山\"");
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
console.log(`📁 输出目录：${OUT_DIR}`);
console.log(`🔍 关键词：${KEYWORDS.join(", ")} (每词抓 ${COUNT} 张)`);

// ─── CDP 工具函数 ────────────────────────────────────────────

function httpGet(url) {
  return new Promise((resolve, reject) => {
    http.get(url, res => {
      let data = "";
      res.on("data", d => (data += d));
      res.on("end", () => { try { resolve(JSON.parse(data)); } catch (e) { resolve(data); } });
    }).on("error", reject);
  });
}

function getTab(port) {
  return httpGet(`http://localhost:${port}/json/list`).then(tabs => {
    const tab = tabs.find(t => t.type === "page" && t.webSocketDebuggerUrl);
    if (!tab) throw new Error("没有找到可用的浏览器 tab，请确保 Chrome 在正确端口运行");
    return tab;
  });
}

function connectCDP(wsUrl) {
  return new Promise((resolve, reject) => {
    const url  = new URL(wsUrl);
    const sock = net.createConnection({ host: url.hostname, port: parseInt(url.port) });
    const key  = require("crypto").randomBytes(16).toString("base64");
    let   buf  = "", upgraded = false, handlers = {};
    let   msgId = 1;

    sock.on("connect", () => {
      sock.write(
        `GET ${url.pathname} HTTP/1.1\r\nHost: ${url.host}\r\nUpgrade: websocket\r\n` +
        `Connection: Upgrade\r\nSec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`
      );
    });

    sock.on("data", chunk => {
      if (!upgraded) {
        buf += chunk.toString("binary");
        if (!buf.includes("\r\n\r\n")) return;
        upgraded = true;
        buf = "";
        let leftover = chunk.slice(chunk.indexOf("\r\n\r\n") + 4);
        if (leftover.length) processFrame(leftover);
        resolve(api);
        return;
      }
      processFrame(chunk);
    });

    function processFrame(buf) {
      if (buf.length < 2) return;
      const opcode = buf[0] & 0x0f;
      if (opcode !== 1) return;
      let payloadLen = buf[1] & 0x7f;
      let offset = 2;
      if (payloadLen === 126) { payloadLen = buf.readUInt16BE(2); offset = 4; }
      if (buf.length < offset + payloadLen) return;
      const msg = buf.slice(offset, offset + payloadLen).toString("utf8");
      try {
        const obj = JSON.parse(msg);
        if (obj.id && handlers[obj.id]) {
          handlers[obj.id](obj.result);
          delete handlers[obj.id];
        }
      } catch {}
    }

    function send(method, params = {}) {
      return new Promise(res => {
        const id = msgId++;
        handlers[id] = res;
        const body = JSON.stringify({ id, method, params });
        const len  = Buffer.byteLength(body);
        const frame = Buffer.alloc(len + 10);
        frame[0] = 0x81;
        frame[1] = 0x80 | (len < 126 ? len : 126);
        let offset = 2;
        if (len >= 126) { frame.writeUInt16BE(len, 2); offset = 4; }
        const mask = require("crypto").randomBytes(4);
        mask.copy(frame, offset); offset += 4;
        const payload = Buffer.from(body);
        for (let i = 0; i < payload.length; i++) frame[offset + i] = payload[i] ^ mask[i % 4];
        sock.write(frame.slice(0, offset + len));
      });
    }

    const api = {
      send,
      navigate: (url) => send("Page.navigate", { url }),
      eval: (expr) => send("Runtime.evaluate", { expression: expr, returnByValue: true })
        .then(r => r?.result?.value),
      close: () => sock.destroy(),
    };

    sock.on("error", reject);
  });
}

// ─── 图片下载 ─────────────────────────────────────────────────

function downloadImage(url, destPath) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith("https") ? https : http;
    const req = mod.get(url, { headers: { "Referer": "https://www.xiaohongshu.com/" } }, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadImage(res.headers.location, destPath).then(resolve).catch(reject);
      }
      const out = fs.createWriteStream(destPath);
      res.pipe(out);
      out.on("finish", () => { out.close(); resolve(destPath); });
      out.on("error", reject);
    });
    req.on("error", reject);
  });
}

// ─── 主流程 ───────────────────────────────────────────────────

const SEARCH_URL = (kw) =>
  `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(kw)}&type=51`;

const EXTRACT_IMAGES_JS = `
(function() {
  const imgs = Array.from(document.querySelectorAll("img"));
  return imgs
    .filter(img => {
      const src = img.src || img.dataset.src || "";
      return src.includes("sns-img")
        && img.naturalWidth > 200 && img.naturalHeight > 200
        && !src.includes("avatar") && !src.includes("icon");
    })
    .slice(0, ${COUNT * 2})
    .map(img => img.src || img.dataset.src);
})()
`;

async function scrapeKeyword(cdp, keyword, results) {
  console.log(`\n  🔍 搜索：${keyword}`);
  await cdp.navigate(SEARCH_URL(keyword));
  await new Promise(r => setTimeout(r, 3500));

  // 滚动加载更多
  await cdp.eval("window.scrollTo(0, 600)");
  await new Promise(r => setTimeout(r, 1500));

  const urls = await cdp.eval(EXTRACT_IMAGES_JS);
  if (!urls || !urls.length) {
    console.log(`  ⚠️  ${keyword}: 未找到图片`);
    results[keyword] = [];
    return;
  }

  console.log(`  📸 找到 ${urls.length} 个候选图片，下载前 ${COUNT} 张...`);
  const saved = [];
  let n = 0;
  for (const url of urls) {
    if (n >= COUNT) break;
    const ext  = "jpg";
    const name = `${keyword}_${n}.${ext}`;
    const dest = path.join(OUT_DIR, name);
    try {
      await downloadImage(url, dest);
      saved.push({ src: `/trips/${CITY}/spots/${name}`, platform: "xiaohongshu", srcUrl: url });
      console.log(`    ✅ ${name}`);
      n++;
    } catch (e) {
      console.log(`    ⚠️  下载失败：${url.slice(0, 60)}…`);
    }
  }
  results[keyword] = saved;
  console.log(`  🎉 ${keyword}: 保存 ${saved.length} 张`);
}

async function main() {
  console.log(`\n🚀 travel image scraper — city: ${CITY}\n`);

  const tab = await getTab(CDP_PORT);
  console.log(`✅ 已连接到 tab: ${tab.title || tab.url}`);
  const cdp = await connectCDP(tab.webSocketDebuggerUrl);

  const results = {};
  for (const kw of KEYWORDS) {
    await scrapeKeyword(cdp, kw, results);
  }

  cdp.close();

  // 写入 JSON
  const jsonPath = path.resolve(process.cwd(), `trips/${CITY}/scraped-images.json`);
  fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
  fs.writeFileSync(jsonPath, JSON.stringify(results, null, 2));
  console.log(`\n📄 结果已写入：${jsonPath}`);

  // 汇总
  const total = Object.values(results).reduce((s, arr) => s + arr.length, 0);
  console.log(`\n✅ 完成！共下载 ${total} 张图片`);
  console.log(`\n下一步：把 scraped-images.json 里的路径填入 trips/${CITY}/config.ts 的 images 字段`);
}

main().catch(e => { console.error("❌", e.message); process.exit(1); });
