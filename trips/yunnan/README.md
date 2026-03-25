# 云南五天自驾游

此目录存放云南旅游攻略的所有数据，对应 `travel-guide-template` 框架的 `TripConfig`。

## 数据文件

| 文件 | 说明 |
|------|------|
| `config.ts` | 完整 TripConfig（从 yunnan-travel 项目迁移） |
| `scraped-images.json` | 小红书图片抓取结果索引 |
| `flight-prices.json` | 节假日机票价格（携程抓取） |

## 数据来源

- **图片**：通过 `travel-image-scraper` skill 从小红书抓取，31个景点×4张
- **机票价格**：通过 `travel-flight-scraper` skill 从携程抓取，2026-03-25 查询
- **行程/美食**：人工整理，精确到小时，覆盖四季四套路线

## 图片目录

图片存放在主项目 `public/spots/` 下（原始路径），迁移到框架后统一到：
`public/trips/yunnan/spots/`
