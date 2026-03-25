# 爬虫工具说明

## image-scraper.js — 小红书图片抓取

### 使用方式
```bash
node scraper/image-scraper.js \
  --city changsha \
  --keywords "橘子洲头,岳麓山,太平街,五一广场" \
  --count 4 \
  --port 9222
```

### 参数
| 参数 | 说明 | 默认值 |
|------|------|--------|
| `--city` | 城市 ID（用于文件命名和输出路径） | unknown |
| `--keywords` | 搜索关键词，逗号分隔 | （必填）|
| `--count` | 每个关键词抓取图片数量 | 4 |
| `--port` | Chrome CDP 调试端口 | 9222 |

### 输出
- 图片：`public/trips/<city>/spots/<keyword>_<n>.jpg`
- 索引：`trips/<city>/scraped-images.json`

### 填入 config
```ts
// trips/changsha/config.ts
images: [
  { src: "/trips/changsha/spots/橘子洲头_0.jpg", platform: "xiaohongshu" },
  { src: "/trips/changsha/spots/橘子洲头_1.jpg", platform: "xiaohongshu" },
]
```

---

## flight-scraper.js — 节假日机票价格抓取

### 使用方式
```bash
node scraper/flight-scraper.js \
  --to 长沙 \
  --from 上海,深圳,北京 \
  --holidays 清明节,劳动节,国庆节 \
  --port 9222
```

### 参数
| 参数 | 说明 | 默认值 |
|------|------|--------|
| `--to` | 目的地城市 | （必填）|
| `--from` | 出发城市，逗号分隔 | 上海,深圳,北京 |
| `--holidays` | 节假日，逗号分隔 | 清明节,劳动节,端午节,国庆节 |
| `--port` | Chrome CDP 调试端口 | 9222 |

### 输出
`flight-prices.json`（符合 `HolidayFlightPrices` 结构）：
```json
{
  "queryDate": "2026-03-25",
  "note": "数据来源：携程机票价格日历",
  "routes": {
    "上海 → 长沙": {
      "清明节(04-03出发)": { "price": "¥380", "source": "携程" },
      "清明节(04-06返回)": { "price": "¥420", "source": "携程" }
    }
  }
}
```

### 填入 config
```ts
// trips/changsha/config.ts
import flightPrices from "./flight-prices.json";

const config: TripConfig = {
  ...
  holidayFlightPrices: flightPrices,
}
```

---

## 前提条件

1. **Chrome 以 CDP 模式启动**
   ```bash
   # macOS
   open -a "Google Chrome" --args --remote-debugging-port=9222
   
   # Windows
   "C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222
   ```

2. **已登录小红书**（图片抓取需要登录状态）
3. **已登录携程**（机票价格抓取需要登录状态）

---

## 节假日日期更新

每年国务院发布放假安排后，更新 `flight-scraper.js` 里的 `HOLIDAY_DATES` 对象即可：

```js
const HOLIDAY_DATES = {
  "清明节": { out: ["04-03", "04-04"], back: ["04-06", "04-07"] },
  "劳动节": { out: ["04-29", "04-30"], back: ["05-05", "05-06"] },
  // ...
};
```
