/**
 * 长沙三天游 — 示例配置
 * 展示如何用 TripConfig 描述一个完整行程
 *
 * 使用步骤：
 *   1. 复制此文件到 trips/changsha/config.ts
 *   2. 填入真实数据
 *   3. 运行爬虫填充图片和机票价格
 *   4. app/page.tsx 里 import 此 config
 */

import type { TripConfig } from "@/lib/trip-types";

const changshaConfig: TripConfig = {
  id: "changsha",
  title: "长沙三天文艺游攻略",
  subtitle: "橘子洲 → 岳麓山 → 太平街 · 网红小吃全覆盖",
  heroEmoji: "🌶️",
  durationDays: 3,
  destination: "长沙",
  tags: ["✈️ 机票比价", "🍜 特色美食", "🗺️ 精华行程", "📸 拍照机位"],

  // ─── 季节 ────────────────────────────────────────────────
  defaultSeason: "spring",
  seasons: [
    {
      id: "spring",
      name: "春日长沙",
      months: "3月 ~ 5月",
      emoji: "🌸",
      tagline: "油菜花田、岳麓山绿意、太平街烟火气",
      highlights: [
        "岳麓山樱花（3月下旬~4月初）",
        "橘子洲毛泽东青年雕塑+春花",
        "五一广场人像摄影",
      ],
      warnings: [
        "4月多梅雨，随身带伞",
        "五一黄金周人多建议提前订房",
      ],
      bestFor: "文艺青年、小红书打卡",
      gradientFrom: "from-pink-500",
      gradientTo: "to-rose-600",
      itinerary: [
        {
          day: 1,
          title: "长沙",
          subtitle: "打卡网红地标",
          color: "from-orange-500 to-red-500",
          driveInfo: "机场打车到市区约45分钟，约60元",
          schedule: [
            { time: "10:00", activity: "抵达长沙黄花国际机场，打车入住" },
            { time: "12:00", activity: "文和友超级文和友（排队建议工作日）" },
            { time: "14:00", activity: "太平街游览（长沙最古老商业街）" },
            { time: "16:00", activity: "茶颜悦色（太平街店，必喝幽兰拿铁）" },
            { time: "17:30", activity: "橘子洲头，看毛泽东青年雕像+日落" },
            { time: "20:00", activity: "坡子街夜宵：臭豆腐/糖油粑粑/口味虾" },
          ],
          photoSpots: [
            {
              name: "橘子洲毛泽东青年雕像",
              tag: "网红必拍",
              time: "17:00~18:30",
              bestTime: "17:00~18:30",
              desc: "夕阳侧光，雕像轮廓感最强，建议用广角",
              tip: "夕阳侧光，雕像轮廓感最强，建议用广角",
              location: "橘子洲",
              images: [],
            },
          ],
          foods: [
            { name: "臭豆腐", shop: "火宫殿", price: "8~15元", desc: "长沙必吃，外焦里嫩" },
            { name: "糖油粑粑", shop: "街头摊", price: "5元", desc: "外皮焦糖，内心软糯" },
            { name: "茶颜悦色", shop: "幽兰拿铁", price: "16元", desc: "长沙限定，外地喝不到" },
          ],
        },
        {
          day: 2,
          title: "岳麓山",
          subtitle: "爬山+博物馆",
          color: "from-green-500 to-emerald-600",
          schedule: [
            { time: "08:00", activity: "打车至岳麓山南门（3元公交也可）" },
            { time: "08:30", activity: "登岳麓山至云麓宫（约1.5小时）" },
            { time: "11:00", activity: "参观爱晚亭（枫叶秋天最美）" },
            { time: "12:30", activity: "午餐：湖南大学食堂体验（学生价格）" },
            { time: "14:00", activity: "湖南省博物馆（马王堆汉墓，免费预约）" },
            { time: "17:00", activity: "IFS/五一广场商圈逛街" },
            { time: "20:00", activity: "超级文和友夜宵（提前预约排号）" },
          ],
          foods: [
            { name: "剁椒鱼头", shop: "土家菜馆", price: "48~68元", desc: "湘菜代表，辣而鲜" },
            { name: "长沙米粉", shop: "甘长顺", price: "10~15元", desc: "百年老店" },
          ],
        },
        {
          day: 3,
          title: "返程",
          subtitle: "扫货伴手礼",
          color: "from-blue-500 to-cyan-600",
          schedule: [
            { time: "09:00", activity: "坡子街早餐：长沙米粉/虾饺" },
            { time: "10:00", activity: "德思勤购物中心（网红打卡点）" },
            { time: "12:00", activity: "伴手礼：茶颜悦色礼盒/黑色经典臭豆腐" },
            { time: "14:00", activity: "打车去机场（预留2小时）" },
          ],
          foods: [
            { name: "口味虾", shop: "文和友", price: "50~80元/斤", desc: "长沙夏夜标配" },
          ],
        },
      ],
      photoSpots: [
        {
          name: "橘子洲头日落",
          tag: "网红必拍",
          time: "17:00~18:30",
          desc: "湘江宽阔背景，毛泽东青年雕像剪影，夕阳染红天空",
          outfit: "暖色系，与天空呼应",
          images: [],  // 运行 image-scraper.js 后自动填充
        },
        {
          name: "岳麓山爱晚亭",
          tag: "文化地标",
          time: "09:00~11:00",
          desc: "古亭+绿树，春天翠绿，秋天枫红，四季皆宜",
          outfit: "清新系",
          images: [],
        },
      ],
    },
  ],

  // ─── 机票 ────────────────────────────────────────────────
  flightRoutes: [
    {
      from: "上海",
      duration: "2h10m",
      airlines: "东航/吉祥/春秋",
      seasons: [
        { season: "春季", months: "3~5月", price: "¥380起", note: "性价比最高" },
        { season: "夏季", months: "6~8月", price: "¥420起", note: "暑期小幅上涨" },
        { season: "秋季", months: "9~11月", price: "¥350起", note: "淡季低价" },
        { season: "冬季", months: "12~2月", price: "¥300起", note: "最便宜" },
      ],
    },
    {
      from: "北京",
      duration: "2h30m",
      airlines: "国航/首都/海航",
      seasons: [
        { season: "春季", months: "3~5月", price: "¥450起" },
        { season: "夏季", months: "6~8月", price: "¥500起" },
        { season: "秋季", months: "9~11月", price: "¥420起" },
        { season: "冬季", months: "12~2月", price: "¥380起" },
      ],
    },
  ],

  // ─── 预算 ────────────────────────────────────────────────
  budget: {
    items: [
      { icon: "✈️", label: "机票往返",   price: "600~1,000元", note: "上海出发参考" },
      { icon: "🏨", label: "住宿",       price: "300~600元",   note: "3晚合计" },
      { icon: "🍜", label: "餐饮",       price: "200~400元",   note: "3天合计" },
      { icon: "🎫", label: "景点门票",   price: "50~100元",    note: "多数免费" },
    ],
    summary: "人均约 1,500 ~ 2,500 元",
    note: "含机票往返（上海出发），长沙消费低于云南",
    importantTips: [
      { icon: "📱", title: "文和友需预约", content: "超级文和友排队1~3小时，强烈建议提前取号" },
      { icon: "🌶️", title: "辣度注意",    content: "湘菜普遍重辣，不能吃辣提前说" },
    ],
  },
};

export default changshaConfig;
