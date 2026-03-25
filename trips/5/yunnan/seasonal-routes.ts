/**
 * 云南五天四季自驾游路线数据
 * 每季：独立路线 + 季节专属机位 + 当季美食 + 注意事项
 */

export type Season = "spring" | "summer" | "autumn" | "winter";

export interface SeasonalScheduleItem {
  time: string;
  activity: string;
  photo?: string; // 拍摄提示
}

export interface SeasonalPhotoSpot {
  name: string;
  location: string;
  bestTime: string;
  tip: string;
  equipment?: string;
  images?: string[];
  sourceUrl?: string;
  platform?: string;
}

export interface SeasonalItineraryDay {
  day: number;
  title: string;
  subtitle: string;
  color: string;
  schedule: SeasonalScheduleItem[];
  photoSpots: SeasonalPhotoSpot[];
  foods: string[];
  driveInfo?: string;
}

export interface SeasonData {
  id: Season;
  name: string;
  months: string;
  emoji: string;
  tagline: string;
  highlights: string[];
  warnings: string[];
  bestFor: string;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  coverImage?: string;
  itinerary: SeasonalItineraryDay[];
}

// ─────────────────────────────────────────────────────────────
// 🌸 春天：3~5月
// ─────────────────────────────────────────────────────────────
export const springData: SeasonData = {
  id: "spring",
  name: "春日云南",
  months: "3月中旬 ~ 5月初",
  emoji: "🌸",
  tagline: "洱海樱花、油菜花海、古城花街，最美的云南",
  highlights: [
    "洱海海东/磻溪S弯油菜花盛开",
    "大理双廊樱花倒映洱海",
    "喜洲古镇白族建筑+绿色稻田",
    "玉龙雪山蓝月谷颜色最纯正（雪水融化）",
    "人流量适中，住宿价格合理",
  ],
  warnings: [
    "4月开始进入雨季前期，偶有阵雨",
    "五一前后价格上涨，提前预订",
    "洱海风大（3月），环湖骑行注意防晒",
  ],
  bestFor: "摄影爱好者、情侣、花海打卡",
  color: "text-pink-400",
  gradientFrom: "from-pink-500",
  gradientTo: "to-rose-600",
  itinerary: [
    {
      day: 1,
      title: "昆明 → 大理",
      subtitle: "抵达·花香古城",
      color: "from-pink-500 to-rose-600",
      driveInfo: "昆明机场 → 大理古城，走昆楚高速，约4小时350km",
      schedule: [
        { time: "08:00", activity: "抵达昆明长水机场，取车，加满油" },
        { time: "09:30", activity: "出发驾车前往大理（昆楚高速G56）" },
        { time: "13:30", activity: "抵达大理古城，午餐：人民路鲜花饼+砂锅米线" },
        { time: "15:00", activity: "漫步大理古城人民路、洋人街、五华楼" },
        { time: "17:00", activity: "驾车至才村码头，看洱海日落（春日金光洒水面）", photo: "📸 码头栈桥+夕阳，18:00~18:30最佳" },
        { time: "19:30", activity: "古城晚餐：凉拌青稞、乳扇、烤乳扇" },
        { time: "21:00", activity: "入住古城客栈或洱海边民宿" },
      ],
      photoSpots: [
        { name: "才村码头日落", location: "大理才村码头栈桥末端", bestTime: "18:00~18:30", tip: "逆光拍人+洱海金光，春天水质清澈蓝绿色", platform: "xiaohongshu" },
        { name: "古城花街", location: "大理古城人民路中段", bestTime: "上午10:00~12:00", tip: "春天鲜花铺满街道，白墙配花色最出片" },
      ],
      foods: ["大理鲜花饼（玫瑰、菊花口味）", "乳扇（烤或炸）", "砂锅米线", "木瓜水（酸甜开胃）"],
    },
    {
      day: 2,
      title: "磻溪S弯 + 喜洲",
      subtitle: "油菜花·白族风情",
      color: "from-yellow-400 to-orange-500",
      driveInfo: "大理古城 → 磻溪S弯 → 喜洲古镇，沿洱海西岸G221，约60km",
      schedule: [
        { time: "06:30", activity: "驱车前往磻溪S弯（40分钟），春天油菜花盛开", photo: "📸 山顶制高点俯拍S弯+洱海，黄金1小时最佳" },
        { time: "08:00", activity: "磻溪S弯拍摄（建议至少留1.5小时）" },
        { time: "10:00", activity: "下山前往喜洲古镇（约30分钟）" },
        { time: "10:30", activity: "喜洲古镇漫步，白族民居+绿色田野", photo: "📸 白墙蓝天+田间小路，春天嫩绿最美" },
        { time: "12:00", activity: "喜洲粑粑午餐（当地名吃）" },
        { time: "14:00", activity: "驾车前往双廊古镇（约1小时）" },
        { time: "15:00", activity: "双廊古镇赏樱花（3月下旬~4月中旬盛开）", photo: "📸 樱花+洱海背景，双廊岛附近最密" },
        { time: "17:30", activity: "双廊日落，洱海东岸角度看苍山" },
        { time: "19:00", activity: "双廊晚餐：烤鱼+洱海鱼" },
      ],
      photoSpots: [
        { name: "磻溪S弯制高点", location: "大理市海东镇磻溪村，山顶观景台", bestTime: "06:30~08:30（黄金光线）", tip: "春天油菜花金黄，配S弯公路+洱海，国内最出名公路之一", equipment: "广角镜头，ND滤镜防过曝" },
        { name: "双廊樱花倒影", location: "双廊古镇码头及东莲花岛附近", bestTime: "3月下旬~4月中旬，上午8:00~10:00", tip: "樱花倒映洱海，无风时水面如镜，需在树下仰拍" },
        { name: "喜洲白族民居外墙", location: "喜洲古镇四方街附近", bestTime: "上午侧光，10:00~11:30", tip: "白墙黑瓦+蓝天，春天田间嫩绿色为背景" },
      ],
      foods: ["喜洲粑粑（烙饼，咸甜两种）", "双廊烤鱼（洱海鱼现烤）", "酸辣鱼火锅"],
    },
    {
      day: 3,
      title: "大理 → 丽江",
      subtitle: "苍山十八溪·古城夜色",
      color: "from-indigo-500 to-purple-600",
      driveInfo: "大理 → 丽江，走大丽高速G5611，约2小时150km",
      schedule: [
        { time: "08:00", activity: "苍山游览（可乘索道，春天杜鹃花盛开）", photo: "📸 苍山云海+杜鹃花，4~5月最佳" },
        { time: "11:00", activity: "出发前往丽江（大丽高速）" },
        { time: "13:30", activity: "抵达丽江，午餐：束河古镇鸡豆凉粉" },
        { time: "15:00", activity: "束河古镇闲逛（比大研古镇游客少，更有生活气息）" },
        { time: "17:00", activity: "黑龙潭公园拍玉龙雪山倒影", photo: "📸 雪山+倒影，春天雪线低，白雪皑皑最美" },
        { time: "19:00", activity: "大研古镇夜游，大水车亮灯" },
        { time: "20:30", activity: "四方街喝酒听歌、纳西烤肉" },
      ],
      photoSpots: [
        { name: "黑龙潭雪山倒影", location: "丽江黑龙潭公园，玉泉桥旁", bestTime: "07:30~09:00（晨光+无风）", tip: "春天玉龙雪山积雪多，倒影清晰，需赶早避人" },
        { name: "大水车夜景", location: "丽江大研古城入口", bestTime: "19:30~21:00", tip: "大水车亮灯后人多，建议侧身避人，长曝光拍水流" },
      ],
      foods: ["束河鸡豆凉粉", "纳西烤肉（猪膘肉）", "丽江粑粑", "玛咖炖排骨"],
    },
    {
      day: 4,
      title: "玉龙雪山 + 蓝月谷",
      subtitle: "世界最南端雪山·宝石蓝",
      color: "from-cyan-500 to-blue-600",
      driveInfo: "丽江市区 → 玉龙雪山景区约30km，打车或拼车约60元",
      schedule: [
        { time: "07:00", activity: "出发前往玉龙雪山（提前网购门票+索道票，避免排队）" },
        { time: "08:30", activity: "蓝月谷拍摄（春天雪水融化，蓝色最纯正）", photo: "📸 蓝月谷七彩水池，正午前逆光最蓝" },
        { time: "10:30", activity: "乘大索道上4680冰川公园（建议提前买票）" },
        { time: "12:00", activity: "4680平台拍雪景（注意高反，不要奔跑）", photo: "📸 雪地人像，背景纯白，简洁大气" },
        { time: "14:00", activity: "下山，前往甘海子草甸（免费，风景好）" },
        { time: "16:00", activity: "返回丽江，在古城附近超市购买手信" },
        { time: "19:00", activity: "晚餐：东巴宴（纳西族传统宴席）" },
      ],
      photoSpots: [
        { name: "蓝月谷宝石色水面", location: "玉龙雪山景区蓝月谷核心区", bestTime: "08:30~10:30（光线斜射入水）", tip: "春天冰雪融水量大，蓝色最深；站在观景台俯拍，用偏振镜消除水面反光", equipment: "偏振镜必备，广角+长焦都好用" },
        { name: "4680冰川雪地人像", location: "玉龙雪山冰川公园顶部", bestTime: "全天（注意云雾，上午更清晰）", tip: "穿色彩鲜艳衣服，与白雪形成对比；高反明显勿跑动" },
      ],
      foods: ["丽江炒鸡（招牌）", "酥油茶（高原补充热量）", "东巴手工艺品店附近小吃"],
    },
    {
      day: 5,
      title: "丽江 → 昆明 · 返程",
      subtitle: "逛完再走，不留遗憾",
      color: "from-green-500 to-teal-600",
      driveInfo: "丽江 → 昆明约4小时，或丽江直飞昆明45分钟",
      schedule: [
        { time: "08:00", activity: "清晨漫步大研古城（游客最少时段）", photo: "📸 石板路+晨雾+无人，早起专属风景" },
        { time: "09:30", activity: "束河古镇再逛，买手工艺品" },
        { time: "11:00", activity: "出发前往昆明（或机场）" },
        { time: "15:00", activity: "抵达昆明，若时间充裕游翠湖" },
        { time: "17:00", activity: "还车、候机或回家" },
      ],
      photoSpots: [
        { name: "大研古城清晨空巷", location: "丽江大研古城四方街周边", bestTime: "07:30~09:00", tip: "春天清晨薄雾笼罩，石板路反光，完全不同于白天的喧闹" },
      ],
      foods: ["昆明牛肉米线（行前最后一碗）", "炸洋芋（打包带走）"],
    },
  ],
};

// ─────────────────────────────────────────────────────────────
// ☀️ 夏天：6~8月（雨季·避暑天堂）
// ─────────────────────────────────────────────────────────────
export const summerData: SeasonData = {
  id: "summer",
  name: "夏日云南",
  months: "6月 ~ 8月",
  emoji: "☀️",
  tagline: "雨后彩虹、草甸如毯、高原避暑，反季旅行最爽",
  highlights: [
    "香格里拉普达措草甸翠绿如画",
    "泸沽湖碧蓝清澈，摩梭文化体验",
    "高原凉爽（香格里拉日均17℃），城市蒸烤时它25℃",
    "雨后云海壮观，梅里雪山出现彩虹概率大",
    "旺季前（6月初）人少价低",
  ],
  warnings: [
    "大理/丽江7~8月下午必有阵雨，上午拍摄为主",
    "香格里拉海拔3200m，需1天适应期，避免剧烈运动",
    "梅里雪山雨季云雾多，看日出需要运气",
    "暑假（7.15~8.31）人流量大，提前1个月订住宿",
  ],
  bestFor: "避暑族、家庭出游、户外徒步爱好者",
  color: "text-yellow-400",
  gradientFrom: "from-yellow-500",
  gradientTo: "to-orange-600",
  itinerary: [
    {
      day: 1,
      title: "昆明 → 香格里拉",
      subtitle: "飞越云贵高原",
      color: "from-yellow-500 to-orange-600",
      driveInfo: "昆明 → 香格里拉，走昆楚大高速+G214，约8小时（或丽江转车）。建议飞昆明再转丽江/香格里拉",
      schedule: [
        { time: "07:00", activity: "抵达昆明，取车或转机丽江" },
        { time: "10:00", activity: "抵达丽江，出发前往香格里拉（G214丽香高速）" },
        { time: "14:00", activity: "抵达香格里拉，入住独克宗古城民宿" },
        { time: "15:30", activity: "月光广场逛转经筒，领略藏区氛围" },
        { time: "17:00", activity: "龟山公园爬山俯瞰古城全景", photo: "📸 古城全景+远处山脉，傍晚云彩丰富" },
        { time: "19:30", activity: "晚餐：藏式火锅+牦牛肉+糌粑" },
      ],
      photoSpots: [
        { name: "独克宗古城鸟瞰", location: "龟山公园制高点", bestTime: "17:30~18:30（夕阳金光）", tip: "夏天云彩丰富，云雾缭绕古城，颇有仙境感" },
      ],
      foods: ["牦牛肉火锅", "糌粑（青稞粉）", "酥油茶", "松茸（7~8月当季，贵但值）"],
    },
    {
      day: 2,
      title: "普达措国家公园",
      subtitle: "天堂草甸·翡翠湖泊",
      color: "from-green-500 to-teal-600",
      driveInfo: "香格里拉市区 → 普达措约22km，景区内需乘摆渡车",
      schedule: [
        { time: "07:30", activity: "出发普达措（建议早去，下午可能下雨）" },
        { time: "08:30", activity: "碧塔海徒步（5km，湖畔草甸如绿地毯）", photo: "📸 夏天草甸最绿，配藏族牦牛入镜，充满高原感" },
        { time: "11:00", activity: "属都湖骑马或徒步" },
        { time: "13:00", activity: "景区内午餐，下午可能有阵雨，不影响游览" },
        { time: "15:00", activity: "返回香格里拉，下雨了正好逛转经筒、藏香店" },
        { time: "19:00", activity: "晚餐：松茸炒饭（夏季当季，人均30~80元）" },
      ],
      photoSpots: [
        { name: "碧塔海草甸牦牛", location: "普达措碧塔海湖西岸草甸", bestTime: "08:00~11:00（晴天）", tip: "夏天草甸最绿，牦牛自由行走，拍低角度广角，人与牛比例感强烈", equipment: "广角24mm，低角度拍摄" },
        { name: "属都湖倒影", location: "普达措属都湖北端", bestTime: "清晨无风时", tip: "湖面如镜，倒映雪山和绿色山坡，夏天倒影最完整" },
      ],
      foods: ["松茸（当季，拒绝贵的不合理的）", "云南腊肉炒野菜", "藏式奶酪"],
    },
    {
      day: 3,
      title: "香格里拉 → 泸沽湖",
      subtitle: "女儿国·神秘碧湖",
      color: "from-blue-500 to-indigo-600",
      driveInfo: "香格里拉 → 泸沽湖约230km，走G227+G248，约5小时山路，需谨慎驾驶",
      schedule: [
        { time: "07:30", activity: "出发前往泸沽湖（全程山路，风景好但需集中精力）" },
        { time: "12:30", activity: "抵达泸沽湖里格半岛，办理入住" },
        { time: "14:00", activity: "里格半岛步行游览，湖水宝蓝色惊艳", photo: "📸 里格半岛俯瞰，蓝色湖水+山峦，角度无敌" },
        { time: "16:00", activity: "骑马或乘船游湖（推荐划猪槽船）" },
        { time: "18:00", activity: "猪槽船上看落日" },
        { time: "20:00", activity: "篝火晚会（摩梭文化体验，自愿参与）" },
      ],
      photoSpots: [
        { name: "里格半岛制高点", location: "里格村后山小路，爬15分钟", bestTime: "上午08:00~10:00 或 傍晚17:00~18:30", tip: "俯视泸沽湖全景，夏天湖水蓝得出奇，云彩白净" },
        { name: "猪槽船日落", location: "泸沽湖里格码头出发", bestTime: "17:30~18:30", tip: "摩梭传统独木舟，夕阳照射水面，颜色橙红金黄" },
      ],
      foods: ["泸沽湖鱼（石板烤鱼）", "摩梭腊排骨", "猪膘肉", "当地酿青稞酒"],
    },
    {
      day: 4,
      title: "泸沽湖 → 丽江",
      subtitle: "返程·古城充电",
      color: "from-purple-500 to-pink-600",
      driveInfo: "泸沽湖 → 丽江约260km，约5小时",
      schedule: [
        { time: "07:00", activity: "泸沽湖清晨拍摄（晨雾+湖面，夏天最壮观）", photo: "📸 晨雾弥漫，湖面平静，魔幻时刻只有5~30分钟" },
        { time: "09:00", activity: "出发返回丽江" },
        { time: "14:00", activity: "抵达丽江，午休或逛束河古镇" },
        { time: "16:00", activity: "黑龙潭公园（玉龙雪山夏天可能被云遮，但绿色山景依然美）" },
        { time: "19:00", activity: "大研古城夜游，四方街看广场舞（纳西族）" },
      ],
      photoSpots: [
        { name: "泸沽湖晨雾", location: "里格半岛码头或草海边", bestTime: "06:30~07:30（日出后30分钟）", tip: "夏天雨季早晨湿度大，晨雾浓厚，湖面仙境感极强，需扛三脚架守候" },
      ],
      foods: ["丽江炒鸡", "纳西烤肉", "甜品：乌龟糍粑"],
    },
    {
      day: 5,
      title: "玉龙雪山 → 返程",
      subtitle: "最后的雪山告别",
      color: "from-cyan-400 to-blue-500",
      driveInfo: "丽江 → 玉龙雪山约30km，返程飞丽江或驾车昆明",
      schedule: [
        { time: "07:30", activity: "出发玉龙雪山（夏天上午天晴概率更高）" },
        { time: "09:00", activity: "蓝月谷拍摄（夏天水量充足，蓝绿色漂亮）" },
        { time: "11:00", activity: "大索道上4680（夏天下午多云，尽量上午去）" },
        { time: "13:30", activity: "返回丽江还车或前往机场" },
        { time: "16:00", activity: "丽江机场或出发昆明" },
      ],
      photoSpots: [
        { name: "蓝月谷夏日水色", location: "蓝月谷主景区", bestTime: "09:00~11:00", tip: "夏天雪山融水多，蓝月谷水位高，颜色更丰富，绿蓝渐变层次感强" },
      ],
      foods: ["玉龙雪山景区米饭（贵但必须吃一次）", "丽江机场鲜花饼（带走）"],
    },
  ],
};

// ─────────────────────────────────────────────────────────────
// 🍂 秋天：9~11月（最佳旅行季）
// ─────────────────────────────────────────────────────────────
export const autumnData: SeasonData = {
  id: "autumn",
  name: "秋色云南",
  months: "9月中旬 ~ 11月",
  emoji: "🍂",
  tagline: "金黄白杨、红叶普达措、泸沽湖芦苇，最美的季节",
  highlights: [
    "香格里拉金黄白杨林（10月最佳）",
    "普达措红叶+蓝湖，色彩最丰富",
    "泸沽湖芦苇金黄，倒影完美",
    "玉龙雪山积雪恢复，雪线低",
    "国庆节后人骤减，价格回落",
  ],
  warnings: [
    "国庆（10.1~10.7）人最多，价格最高，可错峰10.8后出发",
    "香格里拉10月底开始降温，早晚需厚外套",
    "白杨林高峰10月5日~20日，前后颜色稍淡",
  ],
  bestFor: "摄影发烧友、秋色打卡、错峰出行",
  color: "text-orange-400",
  gradientFrom: "from-orange-500",
  gradientTo: "to-amber-600",
  itinerary: [
    {
      day: 1,
      title: "昆明 → 香格里拉",
      subtitle: "秋高气爽·直奔高原",
      color: "from-orange-500 to-amber-600",
      driveInfo: "建议飞昆明→丽江，再驾车香格里拉（3小时），或昆明直飞香格里拉",
      schedule: [
        { time: "08:00", activity: "抵达丽江，取车出发香格里拉" },
        { time: "11:00", activity: "路过虎跳峡观景台停留拍照（金沙江峡谷秋色）", photo: "📸 峡谷深切，两侧山脉金红色，震撼" },
        { time: "13:00", activity: "抵达香格里拉，午餐" },
        { time: "15:00", activity: "纳帕海骑马（候鸟迁徙季，可见黑颈鹤）" },
        { time: "17:30", activity: "龟山公园看古城+远山秋色" },
        { time: "19:30", activity: "晚餐：松茸炖汤（9~10月末季）" },
      ],
      photoSpots: [
        { name: "虎跳峡秋色", location: "中虎跳峡观景台", bestTime: "10:00~14:00（正面受光）", tip: "秋天两侧山崖泛红，配金沙江深蓝，对比强烈；用长焦压缩距离感更震撼" },
        { name: "纳帕海草甸候鸟", location: "香格里拉纳帕海湿地", bestTime: "清晨07:00~09:00", tip: "9~10月黑颈鹤等候鸟迁徙此处，大长焦必备，绝对稀有的生态大片" },
      ],
      foods: ["松茸（秋季末尾）", "牦牛肉烤串", "藏式糌粑"],
    },
    {
      day: 2,
      title: "白水台 + 白杨林",
      subtitle: "金秋最美的1天",
      color: "from-yellow-500 to-amber-500",
      driveInfo: "香格里拉 → 白杨林约40km，G214往北",
      schedule: [
        { time: "07:00", activity: "出发前往白杨林（越早人越少，光线越好）" },
        { time: "08:00", activity: "白杨林拍摄（10月金黄达峰值）", photo: "📸 仰拍白杨树+蓝天，竖构图；逆光拍叶片半透明金色" },
        { time: "10:30", activity: "普达措国家公园入园" },
        { time: "11:00", activity: "碧塔海秋色（湖岸红叶倒映湖中）", photo: "📸 红叶+蓝湖，秋天色彩最饱和，下午光线比上午暖" },
        { time: "14:00", activity: "属都湖徒步（5km，金黄草甸+宝蓝湖水）" },
        { time: "17:00", activity: "返回香格里拉" },
        { time: "19:30", activity: "晚餐：烤牦牛肉配青稞酒" },
      ],
      photoSpots: [
        { name: "香格里拉白杨林", location: "香格里拉市北约40km，纳帕海北路转入", bestTime: "10月5日~20日，08:00~11:00", tip: "整片白杨树同时变黄，仰拍金黄树冠+蓝天；逆光最美，叶片透光呈金色", equipment: "50mm~85mm人像镜头，逆光拍人" },
        { name: "碧塔海红叶倒影", location: "普达措碧塔海湖面", bestTime: "10月，14:00~16:00（暖光）", tip: "无风时湖面如镜，红叶倒影颜色比实物更饱和，竖拍构图上实下虚" },
      ],
      foods: ["普达措景区香格里拉牦牛肉包子", "野生菌煮汤", "青稞饼"],
    },
    {
      day: 3,
      title: "香格里拉 → 泸沽湖",
      subtitle: "芦苇金黄·女儿国秋色",
      color: "from-amber-500 to-orange-600",
      driveInfo: "香格里拉 → 泸沽湖约230km，5小时",
      schedule: [
        { time: "07:30", activity: "出发泸沽湖" },
        { time: "12:30", activity: "抵达泸沽湖，草海芦苇10~11月金黄" },
        { time: "14:00", activity: "草海栈道漫步（芦苇随风摇曳，秋感极强）", photo: "📸 芦苇丛+蓝天，低角度仰拍人像最出片" },
        { time: "16:30", activity: "里格半岛看落日（秋天天空最透，远山清晰）" },
        { time: "18:30", activity: "泸沽湖边晚餐" },
        { time: "20:00", activity: "篝火晚会（秋天凉爽，比夏天舒适）" },
      ],
      photoSpots: [
        { name: "草海芦苇金色", location: "泸沽湖草海西岸栈道", bestTime: "10~11月，14:00~17:00（侧光）", tip: "秋天芦苇全部变金黄，穿白色或暖色系衣服与环境呼应；侧光让芦苇质感突出" },
        { name: "里格半岛秋日落", location: "里格半岛北端观景点", bestTime: "17:30~18:30", tip: "秋天空气通透，落日颜色从橙到紫，湖面倒影完整，是一年中最好的泸沽湖落日" },
      ],
      foods: ["泸沽湖石板烤鱼", "摩梭酸菜猪肉", "烤土豆"],
    },
    {
      day: 4,
      title: "泸沽湖 → 丽江",
      subtitle: "拍拍走走",
      color: "from-red-500 to-orange-500",
      driveInfo: "泸沽湖 → 丽江约5小时",
      schedule: [
        { time: "07:00", activity: "清晨泸沽湖晨雾（秋天早晚温差大，雾气浓）", photo: "📸 湖面金色晨雾+远山，像水墨画" },
        { time: "09:00", activity: "出发丽江" },
        { time: "14:00", activity: "抵达丽江，黑龙潭拍雪山（秋天雪线低，积雪厚）" },
        { time: "16:00", activity: "束河古镇、大研古城逛荡" },
        { time: "19:00", activity: "古城晚餐" },
      ],
      photoSpots: [
        { name: "黑龙潭秋日雪山倒影", location: "丽江黑龙潭公园", bestTime: "07:30~09:00", tip: "秋天积雪厚，倒影中雪山更震撼；岸边银杏泛黄时（10月底），构图加入前景树" },
      ],
      foods: ["丽江炒鸡", "黑山羊火锅（秋冬暖身）"],
    },
    {
      day: 5,
      title: "玉龙雪山 → 返程",
      subtitle: "秋日雪山，最后记忆",
      color: "from-blue-500 to-cyan-500",
      driveInfo: "丽江 → 玉龙雪山 → 昆明或机场",
      schedule: [
        { time: "07:30", activity: "出发玉龙雪山" },
        { time: "08:30", activity: "蓝月谷（秋天水量减少，蓝绿色调更深邃）" },
        { time: "10:30", activity: "大索道4680（秋天积雪恢复，雪景壮观）", photo: "📸 雪地+远处秋色山林，冷暖对比明显" },
        { time: "13:00", activity: "下山，出发昆明或机场" },
      ],
      photoSpots: [
        { name: "4680雪地俯瞰秋色山林", location: "玉龙雪山冰川公园顶部", bestTime: "上午（能见度好）", tip: "山顶雪白，山腰红黄秋色，山脚碧绿，三色分层，秋天独有" },
      ],
      foods: ["昆明最后一碗过桥米线"],
    },
  ],
};

// ─────────────────────────────────────────────────────────────
// ❄️ 冬天：12~2月（淡季低价·雪景猎人）
// ─────────────────────────────────────────────────────────────
export const winterData: SeasonData = {
  id: "winter",
  name: "冬日云南",
  months: "12月 ~ 次年2月",
  emoji: "❄️",
  tagline: "机票最便宜、人最少、玉龙雪山雪最厚、红嘴鸥最多",
  highlights: [
    "昆明翠湖红嘴鸥（11月~3月），喂食超治愈",
    "玉龙雪山积雪厚，雪景最震撼",
    "大理气候温暖（15℃），冬日阳光慵懒",
    "机票和住宿全年最低价",
    "人少景美，古城真实生活气息浓",
  ],
  warnings: [
    "香格里拉冬天极冷（最低-10℃），不建议冬季去",
    "玉龙雪山索道可能因大雪暂停，出发前查官网",
    "大理风大，洱海边保暖",
    "春节前后（1月底~2月初）人会增多，价格反弹",
  ],
  bestFor: "预算有限、摄影雪景、红嘴鸥爱好者、悠闲慢旅",
  color: "text-blue-300",
  gradientFrom: "from-blue-500",
  gradientTo: "to-indigo-600",
  itinerary: [
    {
      day: 1,
      title: "昆明·红嘴鸥",
      subtitle: "候鸟天堂·春城慢活",
      color: "from-sky-500 to-blue-600",
      driveInfo: "建议在昆明住1晚再出发，翠湖公园步行可达",
      schedule: [
        { time: "08:00", activity: "抵达昆明，取车入住翠湖周边" },
        { time: "10:00", activity: "翠湖公园喂红嘴鸥（11月~3月，买小鱼干2元/袋）", photo: "📸 海鸥飞扑喂食瞬间，快门1/1000以上，连拍" },
        { time: "12:00", activity: "午餐：桥香园过桥米线（16层配菜）" },
        { time: "14:00", activity: "云南省博物馆（免费）" },
        { time: "16:00", activity: "南屏街购物、炸洋芋" },
        { time: "19:00", activity: "晚餐：汽锅鸡（冬天必吃）" },
      ],
      photoSpots: [
        { name: "翠湖红嘴鸥喂食", location: "昆明翠湖公园东岸", bestTime: "09:30~11:30（最活跃时段）", tip: "手持小鱼干举高，海鸥俯冲抢食瞬间，用连拍抓动感；顺光拍，背景选蓝天", equipment: "长焦400mm最好，或手机直接举高拍" },
      ],
      foods: ["过桥米线（16层配菜）", "汽锅鸡（冬季暖胃必吃）", "炸洋芋", "宜良烤鸭"],
    },
    {
      day: 2,
      title: "昆明 → 大理",
      subtitle: "冬日阳光·古城暖意",
      color: "from-orange-400 to-amber-500",
      driveInfo: "昆明 → 大理，高速约4小时",
      schedule: [
        { time: "09:00", activity: "出发大理（昆楚高速）" },
        { time: "13:00", activity: "抵达大理，古城午餐" },
        { time: "14:30", activity: "大理古城慵懒漫步（冬日阳光暖和，游客极少）" },
        { time: "16:00", activity: "才村码头，冬日洱海（水面平静蓝绿色）", photo: "📸 码头+洱海+苍山雪，冬天苍山顶积雪，背景层次丰富" },
        { time: "18:00", activity: "日落：苍山顶积雪泛金光" },
        { time: "19:30", activity: "古城晚餐，冬夜人少安静" },
      ],
      photoSpots: [
        { name: "才村码头苍山雪景", location: "大理才村码头", bestTime: "16:00~17:30（冬日低角度暖光）", tip: "冬天苍山顶有积雪，苍山+洱海+码头三层构图，冬日低角度光线让整体暖橙，与雪山冷色形成对比" },
      ],
      foods: ["大理砂锅鱼（冬天暖身）", "鲜花饼带回家", "木瓜水"],
    },
    {
      day: 3,
      title: "大理 → 丽江",
      subtitle: "雪山作背景·纳西古城",
      color: "from-indigo-500 to-purple-600",
      driveInfo: "大理 → 丽江，大丽高速约2小时",
      schedule: [
        { time: "09:00", activity: "喜洲古镇（冬日人极少，真实的白族生活）" },
        { time: "11:00", activity: "出发丽江" },
        { time: "13:00", activity: "抵达丽江，入住古城" },
        { time: "15:00", activity: "黑龙潭公园（冬天玉龙雪山积雪厚，倒影最震撼）", photo: "📸 雪山倒影+冬日侧光，冬天水面更清澈，倒影最清晰" },
        { time: "17:00", activity: "大水车周边漫步（游客少，可慢慢拍）" },
        { time: "19:00", activity: "纳西烤肉配丽江啤酒" },
      ],
      photoSpots: [
        { name: "黑龙潭冬日雪山倒影", location: "丽江黑龙潭公园玉泉桥旁", bestTime: "08:00~10:00（晨光斜射）", tip: "冬天是雪山最清晰的季节，积雪厚、空气通透，倒影完美；早起7~8点人极少，完全独享" },
        { name: "大研古城雪后空巷", location: "丽江大研古城四方街周边", bestTime: "下雪后次日清晨07:00~09:00", tip: "丽江偶有降雪，雪后石板路白雪未化时极美，机会可遇不可求" },
      ],
      foods: ["丽江炒鸡", "玛咖炖猪蹄（冬天高原必备）", "丽江粑粑"],
    },
    {
      day: 4,
      title: "玉龙雪山·冰川雪景",
      subtitle: "冬日登顶，雪最厚的时候",
      color: "from-white/20 to-blue-400",
      driveInfo: "丽江 → 玉龙雪山约30km，打车60元",
      schedule: [
        { time: "07:30", activity: "出发玉龙雪山（冬天建议早去，下午可能大雪）" },
        { time: "09:00", activity: "大索道上4680平台（冬天积雪1~2米，景观最壮观）", photo: "📸 白茫茫雪原+蓝天，对比强烈，穿红色最出片" },
        { time: "11:00", activity: "蓝月谷（冬天水位低，但颜色更深蓝神秘）" },
        { time: "13:00", activity: "下山午餐" },
        { time: "15:00", activity: "甘海子草甸（冬天白雪覆盖，宁静空旷）" },
        { time: "17:00", activity: "返回丽江，古城最后一逛" },
      ],
      photoSpots: [
        { name: "4680冰川厚雪人像", location: "玉龙雪山冰川公园4506米平台", bestTime: "09:00~11:00", tip: "冬天积雪最厚（1~2米），穿鲜艳衣服（红/橙/黄）与白雪对比强烈；低角度蹲拍更震撼" },
        { name: "蓝月谷冬日深蓝", location: "蓝月谷核心景区", bestTime: "10:00~12:00", tip: "冬天水量少但颜色最深蓝，近乎宝石蓝，远景雪山清晰；构图纳入枯草前景增加层次" },
      ],
      foods: ["景区保暖茶（必须喝）", "酥油茶暖手", "下山后丽江炒鸡暖身"],
    },
    {
      day: 5,
      title: "束河古镇 · 返程",
      subtitle: "慢下来，感受冬日丽江",
      color: "from-teal-500 to-green-600",
      driveInfo: "丽江机场或昆明高速返回",
      schedule: [
        { time: "08:00", activity: "束河古镇清晨（冬天最有生活气息，本地人晒太阳）", photo: "📸 阳光照射古镇青石板，暖橙光线，手持即可" },
        { time: "10:00", activity: "当地集市或手工艺品店" },
        { time: "11:30", activity: "出发昆明或前往机场" },
        { time: "15:00", activity: "昆明最后买手信（鲜花饼/野生菌/普洱茶）" },
      ],
      photoSpots: [
        { name: "束河古镇晒太阳", location: "束河古镇三圣宫广场", bestTime: "10:00~12:00（冬日正午阳光最暖）", tip: "冬天本地老人聚集晒太阳，抓拍纪实人文；侧光勾勒人物轮廓感" },
      ],
      foods: ["丽江最后一碗纳西拌饭", "鲜花饼（真空包装带走）", "云南小粒咖啡豆"],
    },
  ],
};

export const allSeasons: SeasonData[] = [springData, summerData, autumnData, winterData];

// 季节适合景点矩阵（供路线说明用）
export const spotSeasonMatrix = {
  "磻溪S弯": { spring: "★★★★★油菜花", summer: "★★★绿色", autumn: "★★★★", winter: "★★清冷" },
  "大理樱花": { spring: "★★★★★3~4月盛开", summer: "×无花", autumn: "×无花", winter: "×无花" },
  "喜洲稻田": { spring: "★★★★嫩绿", summer: "★★★★★绿色最浓", autumn: "★★★★金黄收割", winter: "★★枯黄" },
  "蓝月谷": { spring: "★★★★★融雪水量最大", summer: "★★★★水量足", autumn: "★★★★", winter: "★★★水少色深" },
  "普达措": { spring: "★★★绿意", summer: "★★★★★草甸翠绿", autumn: "★★★★★红叶", winter: "★★白雪" },
  "泸沽湖": { spring: "★★★", summer: "★★★★蓝天最美", autumn: "★★★★★芦苇金黄", winter: "★★★" },
  "香格里拉白杨林": { spring: "×未变色", summer: "★★绿色", autumn: "★★★★★10月金黄", winter: "★枯叶" },
  "玉龙雪山": { spring: "★★★★雪量中", summer: "★★★★（上午）", autumn: "★★★★★积雪恢复", winter: "★★★★★积雪最厚" },
  "翠湖红嘴鸥": { spring: "★★★（3月末减少）", summer: "×已飞走", autumn: "×未到来", winter: "★★★★★11~3月" },
};
