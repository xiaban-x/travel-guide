/**
 * trips/5/yunnan/config.ts
 * 云南五天四季自驾游 — TripConfig 适配层
 *
 * 将 seasonal-routes.ts (SeasonData[]) 和 data.ts 桥接进通用 TripConfig
 * 组件层只依赖 TripConfig，不直接 import seasonal-routes
 */

import type { TripConfig, SeasonConfig } from "@/lib/trip-types";
import { allSeasons }         from "./seasonal-routes";
import {
  flightPrices,
  carRental,
  seasonalGuide,
  holidayFlightPrices,
} from "./data";

// ─── 将 SeasonData 转换为 SeasonConfig ─────────────────────────
// 两者结构几乎相同，主要差异：
//   SeasonData.itinerary[].foods: string[]
//   SeasonConfig.itinerary[].foods: FoodItem[] | string[]  ← 两者都兼容
// photoSpots 从 page.tsx 内的 SEASON_PHOTO_SPOTS 常量迁移进来

const SEASON_PHOTO_SPOTS: Record<string, SeasonConfig["photoSpots"]> = {
  spring: [
    { name: "磻溪S弯油菜花", tag: "春日首选", time: "06:30~08:30", desc: "油菜花金黄配S弯公路和洱海，一年中最经典的构图", outfit: "暖色系/碎花裙", images: [{ src: "/spots/洱海S弯_春_xhs_0.jpg", platform: "xiaohongshu", postUrl: "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%A7%E7%90%86%E7%A3%BB%E6%BA%AA%20S%E5%BC%AF%E6%B4%B1%E6%B5%B7%E6%98%A5%E5%A4%A9&type=51" },{ src: "/spots/洱海S弯_春_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/洱海S弯_春_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/洱海S弯_春_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "双廊樱花倒影",   tag: "3~4月限定", time: "08:00~10:00", desc: "樱花倒映洱海，无风时水面如镜，3月下旬~4月中旬盛开", outfit: "粉色/白色", images: [{ src: "/spots/大理樱花_春_xhs_0.jpg", platform: "xiaohongshu", postUrl: "https://www.xiaohongshu.com/search_result?keyword=%E5%A4%A7%E7%90%86%E5%8F%8C%E5%BB%8A%E6%B4%B1%E6%B5%B7%E6%A8%B1%E8%8A%B1&type=51" },{ src: "/spots/大理樱花_春_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/大理樱花_春_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/大理樱花_春_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "喜洲白族稻田",   tag: "白族风情", time: "10:00~12:00", desc: "白墙黑瓦配嫩绿春田，是春天大理最有温度的一处", outfit: "白族服装（租20元）", images: [{ src: "/spots/喜洲稻田_春_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/喜洲稻田_春_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/喜洲稻田_春_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/喜洲稻田_春_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "丽江古城春花街", tag: "古城花开", time: "09:00~11:00", desc: "春天鲜花铺满石板路，白墙配花色人像最出片", outfit: "浅色裙装", images: [{ src: "/spots/丽江古城_春_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/丽江古城_春_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/丽江古城_春_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/丽江古城_春_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "蓝月谷融雪宝石蓝", tag: "颜色最纯", time: "08:30~10:30", desc: "春天雪水融化，蓝月谷水量最大，蓝色最纯正，偏振镜必备", outfit: "白色/深色对比", images: [{ src: "/spots/蓝月谷_春_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/蓝月谷_春_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/蓝月谷_春_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/蓝月谷_春_xhs_3.jpg", platform: "xiaohongshu" }] },
  ],
  summer: [
    { name: "普达措翠绿草甸", tag: "避暑天堂", time: "08:00~11:00", desc: "夏天草甸最绿，牦牛漫步其中，高原仙境感极强", outfit: "休闲运动，防晒", images: [{ src: "/spots/普达措_夏_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/普达措_夏_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/普达措_夏_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/普达措_夏_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "泸沽湖夏日蓝天", tag: "女儿国",   time: "14:00~17:00", desc: "夏天天空蓝得出奇，里格半岛俯瞰湖水宝石蓝", outfit: "鲜艳色系", images: [{ src: "/spots/泸沽湖_夏_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/泸沽湖_夏_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/泸沽湖_夏_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/泸沽湖_夏_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "石林夏日风貌",   tag: "世界遗产", time: "09:00~11:00", desc: "雨后石林青翠，峰林间水珠晶莹，夏天自带水墨感", outfit: "深色系防晒", images: [{ src: "/spots/石林_夏_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/石林_夏_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/石林_夏_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/石林_夏_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "香格里拉古城夏",  tag: "高原凉爽", time: "17:00~19:00", desc: "夏天香格里拉气温仅17℃，转经筒+藏区氛围，傍晚云彩壮观", outfit: "薄外套必备", images: [{ src: "/spots/香格里拉_夏_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/香格里拉_夏_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/香格里拉_夏_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/香格里拉_夏_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "梅里雪山金字塔峰", tag: "神山圣地", time: "06:00~08:00", desc: "梅里雪山卡瓦博格峰，雨季出太阳时彩虹概率大，极具震撼感", outfit: "厚外套+防雨", images: [{ src: "/spots/梅里雪山_夏_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/梅里雪山_夏_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/梅里雪山_夏_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/梅里雪山_夏_xhs_3.jpg", platform: "xiaohongshu" }] },
  ],
  autumn: [
    { name: "香格里拉白杨金林", tag: "10月限定",  time: "08:00~11:00", desc: "整片白杨树同时变金黄，仰拍金色树冠+蓝天，一生必去的秋色", outfit: "暖色系/米白", images: [{ src: "/spots/香格里拉秋_秋_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/香格里拉秋_秋_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/香格里拉秋_秋_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/香格里拉秋_秋_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "普达措秋日红叶",   tag: "最佳拍摄季", time: "14:00~16:00", desc: "湖岸红叶倒映蓝湖，秋天色彩最饱和，一年中色彩最丰富的时刻", outfit: "深色/酒红系", images: [{ src: "/spots/普达措秋_秋_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/普达措秋_秋_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/普达措秋_秋_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/普达措秋_秋_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "黑龙潭秋日雪山倒影", tag: "雪山最美", time: "07:30~09:00", desc: "秋天玉龙雪山积雪恢复，岸边银杏泛黄时构图加前景树，绝美", outfit: "秋色系", images: [{ src: "/spots/丽江黑龙潭_秋_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/丽江黑龙潭_秋_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/丽江黑龙潭_秋_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/丽江黑龙潭_秋_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "洱海才村码头秋色",  tag: "日出圣地", time: "06:00~07:30", desc: "秋天空气通透，日出金光铺满洱海，苍山轮廓清晰，一年最佳时段", outfit: "任意浅色", images: [{ src: "/spots/洱海日落_秋_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/洱海日落_秋_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/洱海日落_秋_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/洱海日落_秋_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "泸沽湖秋芦苇",     tag: "金色苇海", time: "14:00~17:00", desc: "秋天芦苇全部变金黄，穿白色与环境呼应；侧光让芦苇质感突出", outfit: "白色/奶油色", images: [{ src: "/spots/泸沽湖秋_秋_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/泸沽湖秋_秋_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/泸沽湖秋_秋_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/泸沽湖秋_秋_xhs_3.jpg", platform: "xiaohongshu" }] },
  ],
  winter: [
    { name: "翠湖红嘴鸥喂食",   tag: "冬日独有",  time: "09:30~11:30", desc: "手持小鱼干举高，海鸥俯冲瞬间，快门1/1000连拍，治愈感爆棚", outfit: "深色外套（海鸥白色突出）", images: [{ src: "/spots/翠湖红嘴鸥_冬_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/翠湖红嘴鸥_冬_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/翠湖红嘴鸥_冬_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/翠湖红嘴鸥_冬_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "大理冬日暖阳",     tag: "淡季最舒适", time: "10:00~14:00", desc: "冬天大理15℃，游客极少，古城石板路沐浴冬日阳光，最慵懒的云南", outfit: "轻外套，阳光感", images: [{ src: "/spots/大理冬天_冬_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/大理冬天_冬_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/大理冬天_冬_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/大理冬天_冬_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "丽江古城冬日雪景",  tag: "可遇不可求", time: "雪后次日清晨", desc: "丽江偶降雪，雪后未化时的石板路和纳西民居，宛如水墨画", outfit: "深色系，与雪对比", images: [{ src: "/spots/丽江古城_冬_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/丽江古城_冬_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/丽江古城_冬_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/丽江古城_冬_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "玉龙雪山冰川雪地",  tag: "积雪最厚",  time: "09:00~11:00", desc: "冬天4680米积雪1~2米，穿红色/橙色衣服与白雪对比最强烈", outfit: "红/橙/黄色系", images: [{ src: "/spots/玉龙雪山_冬_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/玉龙雪山_冬_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/玉龙雪山_冬_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/玉龙雪山_冬_xhs_3.jpg", platform: "xiaohongshu" }] },
    { name: "冰川公园雪季",      tag: "雪景巅峰",  time: "08:30~10:30", desc: "冬天雪季冰川公园景象最壮观，索道可能因大雪临时关闭，出发前查官网", outfit: "保暖+防水", images: [{ src: "/spots/冰川公园_冬_xhs_0.jpg", platform: "xiaohongshu" },{ src: "/spots/冰川公园_冬_xhs_1.jpg", platform: "xiaohongshu" },{ src: "/spots/冰川公园_冬_xhs_2.jpg", platform: "xiaohongshu" },{ src: "/spots/冰川公园_冬_xhs_3.jpg", platform: "xiaohongshu" }] },
  ],
};

// ─── 将 SeasonData 适配为 SeasonConfig ─────────────────────────
const seasons: SeasonConfig[] = allSeasons.map((s) => ({
  id:           s.id,
  name:         s.name,
  months:       s.months,
  emoji:        s.emoji,
  tagline:      s.tagline,
  highlights:   s.highlights,
  warnings:     s.warnings,
  bestFor:      s.bestFor,
  gradientFrom: s.gradientFrom,
  gradientTo:   s.gradientTo,
  itinerary:    s.itinerary as any,    // foods: string[] 兼容
  photoSpots:   SEASON_PHOTO_SPOTS[s.id] ?? [],
}));

// ─── 将 data.ts 的 carRental 适配 ──────────────────────────────
const carRentalConfig = {
  recommended: carRental.recommended,
  platforms:   carRental.platforms,
  tips:        carRental.tips,
  drives: [
    { label: "昆明→大理", km: "320km", hours: "4小时" },
    { label: "大理→丽江", km: "200km", hours: "3小时" },
    { label: "丽江→昆明", km: "520km", hours: "6.5小时" },
  ],
};

// ─── TripConfig 导出 ────────────────────────────────────────────
const yunnanConfig: TripConfig = {
  id:          "yunnan",
  title:       "云南五天自驾游攻略",
  subtitle:    "昆明 → 大理 → 丽江 · 精确到小时 · 落地租车 · 四季全覆盖",
  heroEmoji:   "🏔️",
  durationDays: 5,
  destination: "昆明",
  tags: ["✈️ 机票比价", "🚗 租车推荐", "🗺️ 精华行程", "🍜 特色美食", "📸 拍照机位", "🌸 四季攻略"],
  defaultSeason: "spring",

  seasons,

  flightRoutes: flightPrices,
  holidayFlightPrices: holidayFlightPrices as any,

  carRental: carRentalConfig,

  budget: {
    items: [
      { icon: "🚗", label: "租车+油费+过路费", price: "1,000~1,500元", note: "5天合计" },
      { icon: "🏨", label: "住宿",             price: "1,500~3,000元", note: "5晚合计" },
      { icon: "🎫", label: "景点门票",          price: "800~1,000元",   note: "每人" },
      { icon: "🍜", label: "餐饮",             price: "200~400元",     note: "每人" },
    ],
    summary: "人均约 3,000 ~ 5,000 元",
    note: "含机票往返（深圳出发约+700元，上海约+1,000元，西安约+800元）",
    importantTips: [
      { icon: "⚠️", title: "玉龙雪山大索道", content: "必须提前7天+预约！旺季超难抢，小程序/携程/美团均可预约" },
      { icon: "⛽", title: "景区无加油站", content: "玉龙雪山、石林等景区内无加油站，每天出发前加满油" },
      { icon: "🏥", title: "高原反应备药", content: "海拔4680米！备好氧气瓶（城区购约15元，景区约30~50元）" },
    ],
  },

  // 四季概览卡片（首屏）
  seasonalGuide: seasonalGuide.map((s) => ({
    ...s,
    images: (s.images ?? []).map((src: string) => ({ src })),
  })),
};

export default yunnanConfig;
