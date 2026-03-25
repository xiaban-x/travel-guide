# travel-guide-template

**一套代码，任意城市旅游攻略网站。**  
导入数据 → 自动渲染完整攻略页。

---

## 项目结构

```
travel-guide-template/
├── lib/
│   └── trip-types.ts          ← 所有数据类型定义（不改这里）
│
├── components/
│   └── trip/                  ← 通用 UI 组件（不含城市名）
│       ├── HeroSection.tsx
│       ├── SeasonSwitcher.tsx
│       ├── ItinerarySection.tsx
│       ├── PhotoSpotsSection.tsx
│       ├── FlightSection.tsx
│       ├── CarRentalSection.tsx
│       └── BudgetSection.tsx
│
├── trips/                     ← 每个城市一个子目录
│   ├── yunnan/
│   │   ├── config.ts          ← 云南行程全部数据（TripConfig）
│   │   └── README.md
│   │
│   └── _example_changsha/
│       ├── config.ts          ← 长沙示例（展示如何填写）
│       └── README.md
│
├── scraper/                   ← 数据抓取工具
│   ├── image-scraper.js       ← 小红书图片抓取
│   ├── flight-scraper.js      ← 携程/去哪儿机票价格抓取
│   └── README.md
│
└── skills/                    ← OpenClaw skill 封装
    ├── travel-image-scraper/
    │   └── SKILL.md
    └── travel-flight-scraper/
        └── SKILL.md
```

---

## 新增一个城市，只需 4 步

### 1. 新建数据目录
```bash
mkdir trips/changsha
```

### 2. 填写 `trips/changsha/config.ts`
参考 `trips/_example_changsha/config.ts` 的结构，填入：
- 城市/路线/天数
- 每天行程（时间轴）
- 美食推荐
- 拍照机位（含图片路径）
- 机票路线和价格
- 预算

### 3. 抓取数据（可选）
用内置爬虫工具自动填充图片和机票价格：

```bash
# 抓取小红书图片（存到 public/trips/changsha/spots/）
node scraper/image-scraper.js --city changsha --keywords "橘子洲头,岳麓山,太平街"

# 查询节假日机票价格（从上海/深圳/北京出发）
node scraper/flight-scraper.js --to 长沙 --from 上海,深圳,北京
```

爬虫输出标准 JSON，直接 `import` 进 config.ts。

### 4. 切换当前城市
在 `app/page.tsx` 里改一行：
```ts
import tripConfig from "@/trips/changsha/config";
// 改成你的城市即可，所有组件自动适配
```

---

## 爬虫工具

### image-scraper.js
- 通过 CDP 控制本地已登录的 Chrome（端口 9222）
- 搜索小红书关键词，抓取符合条件的图片
- 过滤条件：`sns-img` 域名、`naturalWidth > 200 && naturalHeight > 200`、非头像/图标
- 输出：下载图片到 `public/trips/<city>/spots/`，生成 `scraped-images.json`

### flight-scraper.js
- 通过 CDP 抓取携程机票价格日历
- 支持批量查询多个出发城市 × 多个节假日
- 输出：`flight-prices.json`（符合 `HolidayFlightPrices` 结构）

---

## OpenClaw Skills

两个可复用 skill，在任何旅游攻略项目中都能用：

- `travel-image-scraper`：对话触发图片抓取，结果自动写入 config
- `travel-flight-scraper`：对话触发机票查询，结果自动写入 config

---

## 技术栈
- **Next.js 15** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- 纯静态生成，可直接部署到 Vercel/Netlify
