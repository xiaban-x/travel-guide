/**
 * travel-guide-template — 通用旅游攻略数据类型
 *
 * 使用方式：
 *   1. 在 trips/<city>/config.ts 里实现 TripConfig
 *   2. 所有组件只消费 TripConfig，不依赖任何具体城市数据
 *   3. 图片放 public/trips/<city>/spots/
 *   4. 爬虫输出 JSON → 导入进 config
 */

// ─── 通用类型 ───────────────────────────────────────────────

/** 平台来源标签 */
export type Platform = "xiaohongshu" | "douyin" | "weibo" | "manual";

/** 单张图片 */
export interface SpotImage {
  src: string;        // public/ 下相对路径，如 /trips/yunnan/spots/xxx.jpg
  platform?: Platform;
  postUrl?: string;   // 原帖链接
}

/** 日程条目 */
export interface ScheduleItem {
  time: string;       // "08:30"
  activity: string;
  photo?: string;     // 拍摄提示（可选）
}

/** 美食推荐 */
export interface FoodItem {
  name: string;
  shop?: string;
  price?: string;
  desc?: string;
}

/** 单个拍照机位 */
export interface PhotoSpot {
  name: string;
  tag: string;            // 简短标签，如 "网红首选"
  time: string;           // 最佳拍摄时段
  bestTime?: string;      // time 的别名，兼容旧数据
  desc: string;
  tip?: string;           // desc 的别名，兼容旧数据
  location?: string;      // 具体地点（可选）
  outfit?: string;        // 穿搭建议
  equipment?: string;     // 推荐器材（可选）
  images: SpotImage[] | string[];
}

/** 单天行程 */
export interface ItineraryDay {
  day: number;
  title: string;          // 城市名
  subtitle: string;       // 简短描述
  color: string;          // Tailwind gradient，如 "from-green-500 to-emerald-600"
  driveInfo?: string;     // 驾车信息
  schedule: ScheduleItem[];
  photoSpots?: PhotoSpot[]; // 当日推荐机位
  foods: FoodItem[];
  warning?: string;       // 重要提示
}

// ─── 季节相关 ────────────────────────────────────────────────

/** 季节 ID（可自定义，不强制四季）*/
export type SeasonId = string; // "spring" | "summer" | "autumn" | "winter" | "dry" | "wet" | ...

/** 单个季节数据 */
export interface SeasonConfig {
  id: SeasonId;
  name: string;           // "春日长沙"
  months: string;         // "3月 ~ 5月"
  emoji: string;
  tagline: string;
  highlights: string[];
  warnings: string[];
  bestFor: string;
  gradientFrom: string;   // Tailwind class
  gradientTo: string;
  coverImages?: SpotImage[];
  itinerary: ItineraryDay[];
  photoSpots: PhotoSpot[]; // 该季节的精选机位（用于拍照机位板块）
}

// ─── 机票价格 ─────────────────────────────────────────────────

/** 单条路线的季节价格 */
export interface FlightSeasonPrice {
  season: string;         // "春季"
  months: string;         // "3~5月"
  price: string;          // "¥480起"
  note?: string;
}

/** 单条出发城市的机票卡片 */
export interface FlightRoute {
  from: string;           // "上海"
  duration: string;       // "3h20m"
  airlines: string;       // "东航/南航/吉祥"
  seasons: FlightSeasonPrice[];
}

/** 节假日单个时间点价格 */
export interface HolidayPrice {
  price: string;          // "¥680"
  tip?: string;
  source?: string;
}

/** 节假日机票价格表 */
export interface HolidayFlightPrices {
  queryDate: string;      // "2026-03-25"
  note: string;
  routes: Record<string, Record<string, HolidayPrice>>;
}

// ─── 租车 ────────────────────────────────────────────────────

export interface CarRentalConfig {
  recommended: {
    name: string;
    models: string;
    price5d: string;
    reason: string;
  };
  platforms: { name: string; stars: number; note: string }[];
  tips: string[];
  drives?: { label: string; km: string; hours: string }[];
}

// ─── 费用预算 ────────────────────────────────────────────────

export interface BudgetItem {
  icon: string;
  label: string;
  price: string;
  note: string;
}

export interface BudgetConfig {
  items: BudgetItem[];
  summary: string;        // "人均约 3,000 ~ 5,000 元"
  note: string;
  importantTips?: { icon: string; title: string; content: string }[];
}

// ─── 顶层 TripConfig ─────────────────────────────────────────

/**
 * 完整行程配置 — 唯一需要填写的数据文件
 */
export interface TripConfig {
  // 基本信息
  id: string;             // "yunnan" | "changsha"
  title: string;          // "云南五天自驾游攻略"
  subtitle: string;       // "昆明 → 大理 → 丽江"
  heroEmoji: string;      // "🏔️"
  tags: string[];         // ["✈️ 机票比价", "🚗 租车推荐", ...]
  destination: string;    // 目的地城市/机场（用于机票查询）
  durationDays: number;   // 5

  // 四季（可以只填 1 个季节，或不分季节）
  seasons: SeasonConfig[];
  defaultSeason?: SeasonId;

  // 机票
  flightRoutes: FlightRoute[];
  holidayFlightPrices?: HolidayFlightPrices;

  // 租车（可选）
  carRental?: CarRentalConfig;

  // 预算
  budget: BudgetConfig;

  // 全局四季概览（首页四季卡片）
  seasonalGuide?: {
    season: string;
    emoji: string;
    months: string;
    weather: string;
    highlights: string[];
    mustSee: string[];
    tips: string;
    color: string;
    images?: SpotImage[];
  }[];
}
