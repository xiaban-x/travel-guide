# 长沙三天游（示例）

这是一个**示例配置**，展示如何用 `TripConfig` 描述一个完整行程。

## 使用步骤

1. **复制为正式目录**：
   ```bash
   cp -r trips/_example_changsha trips/changsha
   ```

2. **抓取图片**（需要 Chrome CDP 9222）：
   ```bash
   node scraper/image-scraper.js \
     --city changsha \
     --keywords "橘子洲头,岳麓山爱晚亭,太平街,五一广场,坡子街夜宵"
   ```

3. **查询机票价格**：
   ```bash
   node scraper/flight-scraper.js \
     --to 长沙 \
     --from 上海,深圳,北京
   ```

4. **更新 config.ts**，填入图片路径和机票价格

5. **切换主页面**：
   ```ts
   // app/page.tsx
   import tripConfig from "@/trips/changsha/config";
   ```

---

`config.ts` 中的 `images: []` 是占位符，运行爬虫后会自动填充。
