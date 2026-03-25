# travel-image-scraper Skill

## 触发条件
当用户说以下内容时触发：
- "帮我抓取 XX 的图片"
- "从小红书爬 XX 景点图片"
- "给长沙攻略抓图片"
- "scrape images for XX"

## 执行流程

### Step 1: 确认参数
询问用户（若未提供）：
1. **城市 ID**（用于文件路径，如 `changsha`）
2. **关键词列表**（如 `橘子洲头,岳麓山,太平街`）
3. **每词抓几张**（默认 4）
4. **CDP 端口**（默认 9222）

### Step 2: 检查前提
```bash
# 检查 Chrome 是否在 CDP 端口监听
netstat -ano | findstr "9222"
```
若未监听，提示用户启动 Chrome：
> Chrome 需以调试模式启动：
> Windows: `"C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222`
> macOS: `open -a "Google Chrome" --args --remote-debugging-port=9222`

### Step 3: 执行爬虫
```bash
# 找到 image-scraper.js 的位置
# 优先在当前项目的 scraper/ 目录，其次在 travel-guide-template/scraper/
node <path-to>/scraper/image-scraper.js \
  --city <city_id> \
  --keywords "<keywords>" \
  --count <count> \
  --port <port>
```

Node.js 路径：`C:\openclaw\openclaw\runtime\node-v22.22.0-win-x64\node.exe`

### Step 4: 汇报结果
爬虫完成后，读取输出的 `scraped-images.json`，向用户展示：
- 每个关键词抓到几张
- 图片保存路径
- 如何将路径填入 `config.ts`

示例回复：
```
✅ 图片抓取完成！

橘子洲头: 4 张 → /trips/changsha/spots/橘子洲头_0.jpg ~ _3.jpg
岳麓山:   4 张 → /trips/changsha/spots/岳麓山_0.jpg ~ _3.jpg
太平街:   3 张 → /trips/changsha/spots/太平街_0.jpg ~ _2.jpg（部分图片过小被过滤）

下一步：将路径填入 trips/changsha/config.ts 的 photoSpots[*].images 字段
```

## 注意事项
- 爬虫只用 Node.js 内置模块，无需 npm install
- 图片过滤条件：sns-img 域名 + naturalWidth/Height > 200 + 非头像
- 如果小红书未登录，图片可能为空或较少，提示用户先登录
- 超时设为 30s/关键词，整体超时 5min
