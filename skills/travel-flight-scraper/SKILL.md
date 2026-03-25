# travel-flight-scraper Skill

## 触发条件
当用户说以下内容时触发：
- "查一下飞 XX 的机票价格"
- "帮我抓取节假日机票价格"
- "scrape flight prices to XX"
- "查清明节/劳动节/国庆节机票"

## 执行流程

### Step 1: 确认参数
询问用户（若未提供）：
1. **目的地**（如 `长沙`）
2. **出发城市**（如 `上海,深圳,北京`，逗号分隔）
3. **节假日**（默认：清明节,劳动节,端午节,国庆节）
4. **CDP 端口**（默认 9222）

### Step 2: 检查前提
```bash
netstat -ano | findstr "9222"
```
若未监听，提示用户启动 Chrome（同 travel-image-scraper）。

### Step 3: 执行爬虫
```bash
node <path-to>/scraper/flight-scraper.js \
  --to <destination> \
  --from <from_cities> \
  --holidays <holidays> \
  --port <port>
```

Node.js 路径：`C:\openclaw\openclaw\runtime\node-v22.22.0-win-x64\node.exe`

爬虫执行时间约 3~10 分钟（取决于路线×节假日组合数量），运行期间保持浏览器窗口可见。

### Step 4: 汇报结果
读取输出的 `flight-prices.json`，用表格形式展示：

```
✅ 机票价格查询完成！（2026-03-25 查询）

上海 → 长沙：
  清明节 04-03出发: ¥380  04-06返回: ¥420
  劳动节 04-29出发: ¥450  05-05返回: ¥480
  国庆节 09-29出发: ¥620  10-07返回: ¥580

深圳 → 长沙：
  清明节 04-03出发: ¥350  ...
```

### Step 5: 导入提示
```
下一步：将 flight-prices.json 导入 trips/changsha/config.ts：

import flightPrices from "./flight-prices.json";
// 在 config 里加：
holidayFlightPrices: flightPrices,
```

## 注意事项
- 携程价格日历显示的是当日查询最低价，非锁定价格
- 节假日日期每年变化，`flight-scraper.js` 里的 `HOLIDAY_DATES` 需年度更新
- 若某日期返回 N/A，可能是：
  1. 该日期不在携程日历显示窗口（需调整查询起始日期）
  2. 没有直飞航班
  3. 携程页面加载慢（增大等待时间）
- 爬虫运行期间请勿操作浏览器
