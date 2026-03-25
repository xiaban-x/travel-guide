/**
 * 四季分板块数据结构设计
 * 每个季节有：独立路线 + 专属机位 + 当季美食
 */

export const seasonalItineraries = [
  {
    season: "春季",
    months: "3月中旬~5月",
    emoji: "🌸",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-950/30",
    borderColor: "border-pink-500/30",
    tagColor: "bg-pink-500/20 text-pink-300",
    bestPeriod: "3月15日~4月20日（樱花+梅花同期）",
    weather: "昆明15~22℃ · 大理14~20℃ · 丽江10~18℃",
    heroImage: "/spots/云南春天_0.jpg",
    images: ["/spots/云南春天_0.jpg", "/spots/云南春天_1.jpg", "/spots/云南春天_2.jpg", "/spots/云南春天_3.jpg"],

    // 春季五天路线（以花为主线）
    route: {
      title: "花开云南·春季精华线",
      summary: "昆明樱花 → 大理古城花街 → 洱海环湖 → 丽江古城 → 玉龙雪山（花+雪同框）",
      days: [
        {
          day: 1,
          title: "昆明·春城赏花",
          color: "from-pink-500 to-rose-500",
          schedule: [
            { time: "飞机落地", activity: "昆明长水机场取车（SUV全险，约300~500元/天）" },
            { time: "13:00", activity: "入住昆明市区酒店，推荐翠湖附近（步行可达各景点）" },
            { time: "14:00", activity: "圆通山樱花公园（3月最美，免费）——千株日本樱花盛开" },
            { time: "16:00", activity: "翠湖公园（免费）——湖心岛+垂柳+红嘴鸥（冬春限定）" },
            { time: "18:00", activity: "昆明老街·文林街晚餐：过桥米线+汽锅鸡" },
            { time: "20:00", activity: "南强街夜市（文艺小店+咖啡馆聚集地）" },
          ],
          foods: [
            { name: "过桥米线", shop: "建新园/云海肴", price: "35~80元", desc: "昆明名片，汤底鲜美，配料丰富" },
            { name: "汽锅鸡", shop: "老字号餐厅", price: "80~120元", desc: "云南特色蒸法，鸡肉嫩滑汤清" },
            { name: "炸乳饼", shop: "街头小摊", price: "8~15元", desc: "外酥内嫩，蘸蜂蜜或辣酱" },
          ],
        },
        {
          day: 2,
          title: "昆明→大理·白族花街",
          color: "from-pink-400 to-purple-500",
          schedule: [
            { time: "08:00", activity: "出发前往石林风景区（距昆明78km，约1小时）" },
            { time: "09:00", activity: "石林风景区（门票175元，约2.5小时）——春季石缝间野花怒放" },
            { time: "12:00", activity: "石林附近午餐：撒尼族烤肉+荞粑粑" },
            { time: "13:30", activity: "出发大理（约320km，约4小时，走昆楚大高速）" },
            { time: "17:30", activity: "抵达大理，入住古城内白族民居客栈（推荐人民路附近）" },
            { time: "18:30", activity: "大理古城·洋人街漫步，看三月街（春季古城最热闹的集市）" },
            { time: "19:30", activity: "晚餐：乳扇烤串+大理扎染体验（餐后可选）" },
          ],
          foods: [
            { name: "乳扇", shop: "古城路边摊", price: "5~15元/串", desc: "牛奶制成，烤后蘸玫瑰糖，春季必吃" },
            { name: "喜洲粑粑", shop: "喜洲老字号", price: "5~8元", desc: "外酥内软，甜咸均有" },
            { name: "白族酸辣鱼", shop: "古城白族餐厅", price: "60~100元", desc: "洱海鱼，酸辣爽口" },
          ],
        },
        {
          day: 3,
          title: "洱海环湖·花与水的交响",
          color: "from-cyan-500 to-blue-500",
          schedule: [
            { time: "06:30", activity: "才村码头看日出（春季日出约07:00，薄雾+苍山+水面最美）" },
            { time: "08:00", activity: "早餐，启动环湖（顺时针，全程约130km）" },
            { time: "09:00", activity: "喜洲古镇（春季稻田碧绿+白族建筑+苍山背景，停留1.5h）" },
            { time: "11:00", activity: "洱源梨花谷（春季限定！梨花+油菜花海，3月下旬~4月初最美）" },
            { time: "13:00", activity: "午餐：白族土八碗（人均50~80元）" },
            { time: "14:30", activity: "双廊古镇（网红树+洱海，春日阳光最柔和）" },
            { time: "16:30", activity: "磻溪S弯（光线低角度，洱海S形倒影最佳时段）" },
            { time: "18:00", activity: "返回大理古城，海景餐厅晚餐" },
          ],
          foods: [
            { name: "砂锅鱼", shop: "双廊餐厅", price: "70~120元", desc: "洱海特色，鱼肉鲜嫩" },
            { name: "白族凉粉", shop: "喜洲古镇", price: "10~15元", desc: "凉爽开胃，配辣椒油" },
          ],
        },
        {
          day: 4,
          title: "丽江·玉龙雪山花海",
          color: "from-purple-500 to-indigo-600",
          schedule: [
            { time: "07:00", activity: "出发丽江（大丽高速，约200km，约2.5~3小时）" },
            { time: "10:00", activity: "抵达丽江，直奔玉龙雪山（约25km，提前7天预约大索道！）" },
            { time: "11:00", activity: "大索道上冰川公园（4680米）——春季雪山下方有杜鹃花海（4月）" },
            { time: "13:00", activity: "下山游览蓝月谷（宝石蓝湖水，春日最清澈）" },
            { time: "15:00", activity: "云杉坪（高山草甸+冷杉林，春天绿意最嫩最美）" },
            { time: "17:30", activity: "入住丽江古城外围（比古城内便宜30~50%）" },
            { time: "18:00", activity: "丽江古城：大水车→四方街→狮子山夜景" },
            { time: "19:30", activity: "晚餐：腊排骨火锅（春季新上野生菌套餐）" },
          ],
          foods: [
            { name: "腊排骨火锅", shop: "古城火锅店", price: "80~120元", desc: "丽江招牌，高原腊排骨" },
            { name: "鸡豆凉粉", shop: "古城路边摊", price: "10~15元", desc: "明代起源，配辣椒油" },
            { name: "丽江粑粑", shop: "街头烤摊", price: "8~15元", desc: "春季新品：玫瑰馅" },
          ],
          warning: "⚠️ 玉龙雪山大索道必须提前7天+预约！清明节期间极难抢，建议提前15天预约。",
        },
        {
          day: 5,
          title: "束河古镇·返程",
          color: "from-rose-500 to-orange-500",
          schedule: [
            { time: "07:00", activity: "黑龙潭公园（免费）——春季玉龙雪山倒影+垂柳绿意，晨光最美" },
            { time: "08:30", activity: "早餐：丽江粑粑+烤洋芋" },
            { time: "09:30", activity: "束河古镇（比丽江古城安静，春季花街最美，免费）" },
            { time: "11:30", activity: "四方街购买伴手礼：玫瑰盐/藏香/手工银饰" },
            { time: "13:00", activity: "午餐后出发返程（丽江机场→各城市）" },
          ],
          foods: [
            { name: "烤洋芋", shop: "束河街头", price: "5~10元", desc: "蘸蜂蜜黄油，丽江早餐神器" },
            { name: "丽江米灌肠", shop: "古城小摊", price: "10~20元", desc: "糯米灌制，煎熟即食" },
          ],
        },
      ],
    },

    // 春季专属拍照机位
    photoSpots: [
      {
        name: "圆通山樱花树下",
        tag: "春季限定",
        time: "09:00~11:00",
        bestMonth: "3月中下旬",
        desc: "大片日本樱花从头顶延伸，粉色花瓣雨效果；侧逆光仰拍，背景虚化成粉色光晕",
        outfit: "白色或淡粉色长裙",
        images: ["/spots/云南春天_0.jpg", "/spots/云南春天_1.jpg"],
      },
      {
        name: "洱源梨花谷",
        tag: "冷门必去",
        time: "09:00~12:00",
        bestMonth: "3月下旬~4月初",
        desc: "白色梨花+黄色油菜花海+远处苍山雪，三层色彩叠加；宽幅横构图最出片",
        outfit: "暖黄色或白色系",
        images: ["/spots/喜洲稻田_0.jpg", "/spots/云南春天_2.jpg"],
      },
      {
        name: "磻溪S弯（春日版）",
        tag: "网红首选",
        time: "08:00~10:00",
        bestMonth: "全年可拍，春季洱海最蓝",
        desc: "春季洱海水位高，S弯倒影最完整；站在弯道中央，低角度拍地面+湖面+山",
        outfit: "白裙/碎花裙",
        images: ["/spots/磻溪S弯_0.jpg", "/spots/磻溪S弯_1.jpg", "/spots/磻溪S弯_2.jpg"],
      },
      {
        name: "玉龙雪山杜鹃花海",
        tag: "4月限定",
        time: "09:00~12:00",
        bestMonth: "4月上中旬",
        desc: "海拔3000~3500米有大片野生杜鹃，红色/粉色花海+雪山背景，极震撼；需徒步约40分钟到达",
        outfit: "红色或粉色外套（与花呼应）",
        images: ["/spots/冰川公园4680_0.jpg", "/spots/云南春天_3.jpg"],
      },
      {
        name: "才村码头日出",
        tag: "春季最美",
        time: "06:30~07:30",
        bestMonth: "3~4月（薄雾最多）",
        desc: "春季晨雾弥漫洱海，日出时金光穿透雾气，层次感最强；长曝光拍水面倒影",
        outfit: "任意浅色",
        images: ["/spots/才村码头日出_0.jpg", "/spots/才村码头日出_1.jpg", "/spots/才村码头日出_2.jpg"],
      },
    ],

    // 春季专属美食
    seasonFoods: [
      { name: "玫瑰鲜花饼", season: "春季限定", desc: "3~5月鲜玫瑰上市，现做现卖，饼皮酥脆，玫瑰花瓣馅料最新鲜", where: "大理古城/丽江四方街", price: "5~10元/个" },
      { name: "大理梨花蜜", season: "春季限定", desc: "洱源梨花谷附近蜂农直售，春季新蜜最香", where: "洱源县路边", price: "30~80元/瓶" },
      { name: "野生水芹菜", season: "3~4月", desc: "云南山间野菜，春季最嫩，凉拌或炒腊肉均可", where: "当地农家餐厅", price: "20~40元/份" },
      { name: "昆明圆通酒酿", season: "春季", desc: "圆通山附近老店，甜酒酿配汤圆，春日暖意", where: "昆明翠湖附近老店", price: "15~25元/碗" },
    ],
  },

  // ===== 夏季 =====
  {
    season: "夏季",
    months: "6月~8月",
    emoji: "☀️",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-950/30",
    borderColor: "border-amber-500/30",
    tagColor: "bg-amber-500/20 text-amber-300",
    bestPeriod: "7月~8月（野生菌旺季+草甸最绿）",
    weather: "昆明20~26℃（全国最舒适）· 大理18~24℃ · 丽江15~22℃",
    heroImage: "/spots/喜洲稻田_0.jpg",
    images: ["/spots/喜洲稻田_0.jpg", "/spots/喜洲稻田_1.jpg", "/spots/喜洲稻田_2.jpg", "/spots/喜洲稻田_3.jpg"],

    route: {
      title: "避暑云南·夏季野生菌线",
      summary: "昆明避暑→大理稻田→洱海游船→香格里拉普达措→丽江束河",
      days: [
        {
          day: 1,
          title: "昆明·避暑天堂",
          color: "from-amber-500 to-yellow-500",
          schedule: [
            { time: "落地", activity: "昆明长水机场取车，享受25℃夏日清凉" },
            { time: "13:00", activity: "入住昆明市区，感受\"四季如春\"的清凉" },
            { time: "14:30", activity: "金殿公园（明代铜殿，夏日绿树成荫，免费）" },
            { time: "16:30", activity: "翠湖公园+附近云南大学校园（夏季绿意最浓）" },
            { time: "19:00", activity: "晚餐：野生菌火锅（6~9月限定！松茸/牛肝菌/鸡枞）" },
            { time: "21:00", activity: "昆明文创园K11/1903风尚街区夜晚闲逛" },
          ],
          foods: [
            { name: "野生菌火锅", shop: "云南菌菇馆/姚安土锅子", price: "120~250元/人", desc: "6~9月限定！松茸+牛肝菌+鸡枞+见手青，最鲜的时节" },
            { name: "汽锅鸡", shop: "昆明老字号", price: "80~150元", desc: "夏季加入当季野菜版本最美味" },
          ],
        },
        {
          day: 2,
          title: "昆明→大理·稻田绿野",
          color: "from-green-500 to-emerald-500",
          schedule: [
            { time: "08:00", activity: "出发大理（昆楚大高速，约320km，4小时）" },
            { time: "12:00", activity: "抵达大理，午餐：凉鸡米线（消暑首选）" },
            { time: "14:00", activity: "喜洲古镇（夏季稻田碧绿最美，可租白族服装拍照）" },
            { time: "16:00", activity: "洱海边骑行（夏季下午多阵雨，注意避雨）" },
            { time: "18:30", activity: "双廊古镇入住（海景房，傍晚观落日）" },
            { time: "19:30", activity: "晚餐：烤鱼+洱海虾（双廊码头附近餐厅）" },
          ],
          foods: [
            { name: "大理凉鸡米线", shop: "古城小吃街", price: "15~25元", desc: "夏日消暑神器，酸辣冰凉" },
            { name: "烤洱海虾", shop: "双廊码头餐厅", price: "40~80元", desc: "夏季肥美，现烤现吃" },
          ],
        },
        {
          day: 3,
          title: "大理→香格里拉·高原草甸",
          color: "from-teal-500 to-cyan-600",
          schedule: [
            { time: "07:30", activity: "才村码头日出后，出发香格里拉（约320km，5小时）" },
            { time: "13:00", activity: "抵达香格里拉（海拔3200m，建议慢走防高反）" },
            { time: "14:00", activity: "独克宗古城（夏季花卉繁茂，藏式建筑+玛尼堆）" },
            { time: "16:00", activity: "普达措国家公园（夏季草甸最绿，牧场湖泊）" },
            { time: "19:00", activity: "香格里拉晚餐：藏式火锅+酥油茶" },
          ],
          foods: [
            { name: "牦牛肉藏式火锅", shop: "独克宗古城内", price: "80~150元", desc: "夏季牦牛最肥，火锅鲜香" },
            { name: "青稞糌粑", shop: "藏式餐厅", price: "20~40元", desc: "高原主食，配酥油茶" },
          ],
          warning: "⚠️ 香格里拉海拔3200m，初到注意高反；夏季午后有强对流天气，进山前查天气预报。",
        },
        {
          day: 4,
          title: "香格里拉→丽江·雪山初见",
          color: "from-sky-500 to-blue-600",
          schedule: [
            { time: "08:00", activity: "梅里雪山（若天气好可见日照金山，约230km，约3.5小时单程——可选）" },
            { time: "或08:00", activity: "直接前往丽江（约190km，约3小时）" },
            { time: "12:00", activity: "抵达丽江，午餐" },
            { time: "14:00", activity: "玉龙雪山（大索道+蓝月谷，提前预约！）" },
            { time: "17:30", activity: "返回丽江古城，入住" },
            { time: "19:00", activity: "丽江古城夜游：大水车→四方街灯笼巷→清吧民谣" },
          ],
          foods: [
            { name: "丽江三文鱼", shop: "古城高原鱼餐厅", price: "60~100元", desc: "夏季产自高原冷水，肉质最鲜" },
            { name: "纳西烤肉", shop: "四方街夜市", price: "50~80元", desc: "夏夜露天烧烤，热闹非凡" },
          ],
        },
        {
          day: 5,
          title: "束河古镇·返程",
          color: "from-orange-500 to-rose-500",
          schedule: [
            { time: "07:00", activity: "黑龙潭公园（夏季绿意最浓，雪山倒影清晰）" },
            { time: "09:00", activity: "束河古镇（比古城安静，茶马古道历史遗迹）" },
            { time: "11:30", activity: "午餐后返程" },
          ],
          foods: [
            { name: "鸡豆凉粉", shop: "束河街头", price: "10~15元", desc: "夏日凉食，消暑开胃" },
          ],
        },
      ],
    },

    photoSpots: [
      {
        name: "普达措草甸",
        tag: "夏季限定",
        time: "10:00~14:00",
        bestMonth: "7月~8月",
        desc: "碧绿高山草甸+湖泊倒影+远山，雨后云雾缭绕更有仙气；骑马入画面增加层次",
        outfit: "暖色系户外装（防晒）",
        images: ["/spots/喜洲稻田_1.jpg", "/spots/喜洲稻田_2.jpg"],
      },
      {
        name: "喜洲稻田（夏季）",
        tag: "绿色稻田",
        time: "09:00~11:00",
        bestMonth: "6月~7月（秧苗最嫩绿）",
        desc: "碧绿嫩苗+白族民居，比秋天金色更清新；仰拍苍山背景+宽幅水稻田",
        outfit: "白色或浅蓝（与绿田对比）",
        images: ["/spots/喜洲稻田_0.jpg", "/spots/喜洲稻田_3.jpg"],
      },
      {
        name: "蓝月谷（夏季最蓝）",
        tag: "宝石蓝绝景",
        time: "11:00~14:00",
        bestMonth: "7月~8月（冰雪融水量大，湖色最蓝）",
        desc: "雪山融水最多时湖水宝石蓝最深；正午阳光直射水色最艳",
        outfit: "白色+蓝色系",
        images: ["/spots/蓝月谷_0.jpg", "/spots/蓝月谷_1.jpg", "/spots/蓝月谷_2.jpg"],
      },
      {
        name: "独克宗古城石板路",
        tag: "藏风人文",
        time: "清晨07:00~09:00",
        bestMonth: "夏季（少雾，石板干净）",
        desc: "全球最大转经筒为背景，早晨人少光线侧射，藏族服饰+古城石板路",
        outfit: "藏族风格（可租借）",
        images: ["/spots/云南秋天_0.jpg", "/spots/云南秋天_1.jpg"],
      },
    ],

    seasonFoods: [
      { name: "野生松茸", season: "7月~9月限定", desc: "云南最顶级食材，素烤/刺身/火锅三吃；产地香格里拉/楚雄品质最佳", where: "香格里拉/昆明专门店", price: "200~500元/份" },
      { name: "见手青（牛肝菌）", season: "6月~9月", desc: "最出名的\"中毒\"野生菌，炒熟必须透！味道鲜美无比", where: "云南各地", price: "50~150元/份" },
      { name: "鸡枞菌", season: "6月~8月", desc: "\"菌中之王\"，炒腊肉或做油鸡枞，香味浓郁独特", where: "楚雄/普洱/昆明", price: "60~200元/份" },
      { name: "雨水洋芋", season: "7月~8月", desc: "高原雨季新土豆，皮薄肉糯，油炸或烤制均可", where: "丽江/香格里拉路边摊", price: "5~15元" },
    ],
  },

  // ===== 秋季 =====
  {
    season: "秋季",
    months: "9月~11月",
    emoji: "🍂",
    color: "from-amber-600 to-red-600",
    bgColor: "bg-amber-950/30",
    borderColor: "border-amber-600/30",
    tagColor: "bg-amber-600/20 text-amber-200",
    bestPeriod: "10月上中旬（国庆后，价格回落+金叶最美）",
    weather: "昆明15~22℃ · 大理12~20℃ · 丽江8~18℃（昼夜温差大）",
    heroImage: "/spots/云南秋天_0.jpg",
    images: ["/spots/云南秋天_0.jpg", "/spots/云南秋天_1.jpg", "/spots/磻溪S弯_2.jpg", "/spots/磻溪S弯_3.jpg"],

    route: {
      title: "金秋云南·极色彩线",
      summary: "昆明→大理洱海蓝调→丽江古城→香格里拉金杨树林→玉龙雪山雪景",
      days: [
        {
          day: 1,
          title: "昆明·金秋古滇",
          color: "from-amber-600 to-orange-500",
          schedule: [
            { time: "落地", activity: "昆明取车，秋高气爽，能见度最好的时节" },
            { time: "13:00", activity: "滇池大坝观景台（秋季水天一色，远眺西山睡美人山脊）" },
            { time: "15:30", activity: "西山龙门（秋季红叶点缀，俯瞰整个滇池）" },
            { time: "18:00", activity: "昆明晚餐：野生菌（9月菌季尾巴）+腊肉拼盘" },
          ],
          foods: [
            { name: "野生菌（季末）", shop: "昆明菌菇餐厅", price: "100~200元/人", desc: "9月是菌季尾巴，抓紧最后机会" },
            { name: "宣威火腿", shop: "老字号腊味店", price: "30~80元", desc: "秋季新腌火腿开始上市" },
          ],
        },
        {
          day: 2,
          title: "昆明→大理·洱海蓝调",
          color: "from-blue-500 to-cyan-500",
          schedule: [
            { time: "08:00", activity: "出发大理" },
            { time: "12:30", activity: "抵达大理，午餐" },
            { time: "14:00", activity: "磻溪S弯（秋季洱海深蓝色最浓，能见度最高）" },
            { time: "16:00", activity: "崇圣寺三塔（秋日金光+三塔倒影，门票75元）" },
            { time: "17:30", activity: "才村码头看夕阳（秋日夕阳橙红，最美夕照时刻）" },
            { time: "18:30", activity: "双廊入住，晚餐" },
          ],
          foods: [
            { name: "洱海干鱼", shop: "大理古城特产店", price: "30~80元", desc: "秋季晒制，最香最干" },
            { name: "稻花鱼", shop: "喜洲农家餐厅", price: "50~100元", desc: "稻田养殖，秋收时节最肥美" },
          ],
        },
        {
          day: 3,
          title: "大理→香格里拉·金色世界",
          color: "from-yellow-500 to-amber-600",
          schedule: [
            { time: "07:00", activity: "清晨洱海拍秋日蓝调（最佳时段无风，湖面如镜）" },
            { time: "08:30", activity: "出发香格里拉（约350km，约5.5小时）" },
            { time: "14:30", activity: "抵达香格里拉，直奔纳帕海（秋季金黄芦苇+蓝天白云）" },
            { time: "16:00", activity: "独克宗古城（秋日斜阳打在藏式建筑上，色彩最美）" },
            { time: "17:30", activity: "香格里拉周边杨树林（10月中下旬金黄色，超级出片）" },
            { time: "19:00", activity: "晚餐：牦牛肉火锅+青稞酒" },
          ],
          foods: [
            { name: "牦牛肉", shop: "香格里拉藏餐厅", price: "100~180元", desc: "秋季牦牛最肥，肉质最好" },
            { name: "松茸烤制", shop: "路边摊/农家", price: "80~200元/份", desc: "9月末最后的松茸" },
          ],
        },
        {
          day: 4,
          title: "香格里拉→丽江·雪山金光",
          color: "from-orange-500 to-red-500",
          schedule: [
            { time: "07:00", activity: "香格里拉杨树林拍早晨金光（10月最佳！清晨金色光束穿林）" },
            { time: "09:30", activity: "出发丽江（约190km，约3小时）" },
            { time: "13:00", activity: "玉龙雪山（秋季雪量适中，冰川+蓝天对比最强烈）" },
            { time: "16:00", activity: "黑龙潭公园（秋季水清透，雪山倒影最完整）" },
            { time: "18:00", activity: "丽江古城秋夜（古城路灯+红叶+石板路）" },
          ],
          foods: [
            { name: "腊排骨火锅", shop: "丽江古城火锅店", price: "80~120元", desc: "秋冬款，加入当季野蘑菇" },
          ],
        },
        {
          day: 5,
          title: "丽江·金叶返程",
          color: "from-red-500 to-rose-600",
          schedule: [
            { time: "07:00", activity: "黑龙潭公园秋日金叶+雪山（秋季最美晨景之一）" },
            { time: "09:00", activity: "束河古镇（秋日银杏/枫叶，安静的秋意）" },
            { time: "11:30", activity: "购物：当季新做玫瑰盐/腊货/菌菇干" },
            { time: "13:00", activity: "午餐后返程" },
          ],
          foods: [
            { name: "腊货拼盘", shop: "束河古镇市场", price: "30~80元", desc: "秋季新腌制各种腊肉，最新鲜" },
          ],
        },
      ],
    },

    photoSpots: [
      {
        name: "香格里拉金杨树林",
        tag: "秋季限定神作",
        time: "08:00~10:00",
        bestMonth: "10月中下旬（最金最浓）",
        desc: "整片山谷金黄色白杨树，晨光从侧面射入树间，金色光柱感；逆光仰拍最震撼",
        outfit: "红色/橙色/深棕（与金叶互补）",
        images: ["/spots/云南秋天_0.jpg", "/spots/云南秋天_1.jpg"],
      },
      {
        name: "磻溪S弯（秋季）",
        tag: "洱海最蓝",
        time: "09:00~11:00",
        bestMonth: "10月~11月（湖水最蓝最清）",
        desc: "秋季洱海能见度全年最高，S弯倒影颜色最深；无风清晨倒影完美",
        outfit: "浅色系（与深蓝洱海对比）",
        images: ["/spots/磻溪S弯_0.jpg", "/spots/磻溪S弯_2.jpg"],
      },
      {
        name: "纳帕海金色芦苇",
        tag: "冷门神机位",
        time: "10:00~14:00",
        bestMonth: "10月~11月",
        desc: "整片金黄色芦苇湿地+远山+蓝天，广角宽幅最出片；秋风中芦苇摇曳动态感强",
        outfit: "深色系（与芦苇金黄对比）",
        images: ["/spots/喜洲稻田_2.jpg", "/spots/喜洲稻田_3.jpg"],
      },
      {
        name: "黑龙潭（秋季雪山倒影）",
        tag: "秋高气爽",
        time: "07:30~09:00",
        bestMonth: "10月（初雪后最美）",
        desc: "秋季能见度最高，玉龙雪山轮廓最清晰，倒影最完整；初雪后来一场完美的\"雪山+秋叶\"双拼",
        outfit: "任意浅色",
        images: ["/spots/黑龙潭雪山倒影_0.jpg", "/spots/黑龙潭雪山倒影_1.jpg", "/spots/黑龙潭雪山倒影_2.jpg"],
      },
    ],

    seasonFoods: [
      { name: "喜洲稻花鱼", season: "9月~10月（稻收季）", desc: "稻田中养殖，秋收时捞出，肉质细腻；红烧/清蒸均美", where: "喜洲古镇农家", price: "50~100元" },
      { name: "宣威火腿（新腌）", season: "10月~11月", desc: "秋季猪肉开始腌制，买新腌火腿带回家最好", where: "宣威/昆明土特产店", price: "80~300元/斤" },
      { name: "秋梨", season: "9月~10月", desc: "大理洱源秋梨汁多甜脆，路边直接买", where: "洱源县沿途", price: "5~10元/斤" },
      { name: "砂糖橘+沃柑", season: "11月开始", desc: "云南秋冬水果最甜，昆明果市价格低", where: "昆明果市", price: "3~8元/斤" },
    ],
  },

  // ===== 冬季 =====
  {
    season: "冬季",
    months: "12月~2月",
    emoji: "❄️",
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-950/30",
    borderColor: "border-blue-500/30",
    tagColor: "bg-blue-500/20 text-blue-300",
    bestPeriod: "1月中旬~2月初（避开春节，红嘴鸥+雪山最佳）",
    weather: "昆明8~16℃（冬日暖阳）· 大理5~14℃ · 丽江2~12℃（早晨接近0℃）",
    heroImage: "/spots/黑龙潭雪山倒影_0.jpg",
    images: ["/spots/黑龙潭雪山倒影_0.jpg", "/spots/黑龙潭雪山倒影_1.jpg", "/spots/黑龙潭雪山倒影_2.jpg", "/spots/黑龙潭雪山倒影_3.jpg"],

    route: {
      title: "暖冬云南·候鸟与雪山线",
      summary: "昆明翠湖红嘴鸥→大理冬日暖阳→玉龙雪山最厚积雪→丽江古城雪景（偶尔）",
      days: [
        {
          day: 1,
          title: "昆明·候鸟之城",
          color: "from-blue-500 to-sky-500",
          schedule: [
            { time: "落地", activity: "昆明取车，享受冬日15℃暖阳（全国此时最温暖城市）" },
            { time: "12:30", activity: "翠湖公园（11月~3月红嘴鸥数万只聚集，5毛钱面包喂鸥）" },
            { time: "14:30", activity: "云南省博物馆（2小时，了解云南历史文化）" },
            { time: "16:30", activity: "圆通山（冬季梅花开放，静谧清香）" },
            { time: "18:30", activity: "晚餐：昆明酸汤鱼+冬日热锅米线" },
          ],
          foods: [
            { name: "昆明热锅米线", shop: "老字号米线馆", price: "20~40元", desc: "冬日热气腾腾，汤底浓郁" },
            { name: "酸汤鱼火锅", shop: "云南酸汤餐厅", price: "80~150元", desc: "番茄酸汤底，冬季驱寒最好" },
          ],
        },
        {
          day: 2,
          title: "昆明→大理·冬日暖阳",
          color: "from-sky-400 to-blue-500",
          schedule: [
            { time: "08:00", activity: "出发大理（走昆楚大高速）" },
            { time: "12:00", activity: "到达大理，古城冬日人少价格最低" },
            { time: "13:00", activity: "午餐：大理砂锅鱼（冬日最暖）" },
            { time: "14:30", activity: "磻溪S弯（冬季洱海水量少，S弯路面更宽，苍山有雪时同框震撼）" },
            { time: "16:00", activity: "崇圣寺三塔（冬季蓝天最深，三塔颜色最纯净）" },
            { time: "18:00", activity: "双廊古镇（冬季人极少，住宿最便宜，海景最纯粹）" },
          ],
          foods: [
            { name: "砂锅鱼（冬日版）", shop: "双廊餐厅", price: "70~120元", desc: "冬季加入菌菇炖制，汤更鲜美" },
            { name: "烤乳扇", shop: "古城路边摊", price: "5~15元", desc: "冬季围炉烤乳扇别有滋味" },
          ],
        },
        {
          day: 3,
          title: "洱海冬景·环湖",
          color: "from-indigo-500 to-blue-600",
          schedule: [
            { time: "06:30", activity: "才村码头冬日日出（冬季日出约08:00，雾气轻薄，阳光直射）" },
            { time: "08:30", activity: "喜洲古镇（冬日晨光斜射白族建筑，无游客超安静）" },
            { time: "11:00", activity: "海舌公园（冬季水清见底，360°全景洱海最纯净）" },
            { time: "13:30", activity: "午餐" },
            { time: "14:30", activity: "大理古城购伴手礼，暖意古城散步" },
            { time: "18:30", activity: "出发丽江或在大理住第三晚" },
          ],
          foods: [
            { name: "凉鸡米线（热汤版）", shop: "大理古城", price: "15~25元", desc: "冬季改热汤版本，暖胃首选" },
          ],
        },
        {
          day: 4,
          title: "丽江·雪山日照金山",
          color: "from-sky-300 to-indigo-500",
          schedule: [
            { time: "06:30", activity: "黑龙潭公园（冬季玉龙雪山积雪最厚，倒影最壮观，日照金山概率高）" },
            { time: "09:00", activity: "出发玉龙雪山（大索道，冬季积雪最深，景色最震撼！）" },
            { time: "10:30", activity: "冰川公园4680m（冬季需租厚棉衣+手套，约100元）" },
            { time: "13:00", activity: "下山游览蓝月谷（冬季湖面可能部分结冰，别样美景）" },
            { time: "16:00", activity: "丽江古城（冬季若降雪，古城雪景极美！）" },
            { time: "19:00", activity: "晚餐：腊排骨火锅+丽江粑粑（冬日必需品）" },
          ],
          foods: [
            { name: "腊排骨火锅", shop: "丽江古城火锅店", price: "80~120元", desc: "冬日最佳，围炉而食" },
            { name: "丽江酥油茶", shop: "古城藏式茶馆", price: "15~30元/壶", desc: "冬日暖手暖胃" },
          ],
          warning: "⚠️ 玉龙雪山冬季必须租加厚棉衣（景区有售约100元），4680米体感零下十几度；大索道冬季偶有因大风关闭，出发前查景区公告。",
        },
        {
          day: 5,
          title: "束河·冬日温柔返程",
          color: "from-blue-400 to-indigo-500",
          schedule: [
            { time: "08:00", activity: "束河古镇（冬日晨霜+石板路，清冷又温柔）" },
            { time: "10:00", activity: "古城集市购买年货：腊肉/核桃/松茸干" },
            { time: "12:00", activity: "午餐后前往丽江机场返程" },
          ],
          foods: [
            { name: "丽江腊肉", shop: "束河市场", price: "60~150元/斤", desc: "冬季新腌最香，带回最合适" },
            { name: "核桃糖", shop: "古城街头", price: "20~50元/袋", desc: "云南核桃+红糖，冬日零食" },
          ],
        },
      ],
    },

    photoSpots: [
      {
        name: "翠湖红嘴鸥（冬季限定）",
        tag: "冬季独有",
        time: "09:00~11:00",
        bestMonth: "11月~3月",
        desc: "数万只红嘴鸥铺满翠湖，人鸥互动；举起面包伸直手臂，仰拍海鸥扑翼，背景昆明蓝天",
        outfit: "深色（与白色海鸥对比鲜明）",
        images: ["/spots/黑龙潭雪山倒影_0.jpg", "/spots/黑龙潭雪山倒影_2.jpg"],
      },
      {
        name: "玉龙雪山冰川（冬季最美）",
        tag: "雪量最厚",
        time: "09:00~12:00",
        bestMonth: "12月~2月",
        desc: "冬季积雪最厚，蓝天+白雪对比最强烈；穿红色外套在4680m雪地上行走最出片",
        outfit: "红色/橙色厚外套（景区有租借）",
        images: ["/spots/冰川公园4680_0.jpg", "/spots/冰川公园4680_1.jpg", "/spots/冰川公园4680_2.jpg", "/spots/冰川公园4680_3.jpg"],
      },
      {
        name: "黑龙潭冬日日照金山",
        tag: "日照金山概率最高",
        time: "07:00~08:30",
        bestMonth: "12月~2月（冬季晴天多，金山出现频率最高）",
        desc: "雪山被日出朝阳染成金色，持续约10~20分钟；湖面倒影+金色雪山+晨雾是云南最美明信片",
        outfit: "任意暖色",
        images: ["/spots/黑龙潭雪山倒影_1.jpg", "/spots/黑龙潭雪山倒影_3.jpg"],
      },
      {
        name: "大理苍山雪+洱海",
        tag: "冬日大片",
        time: "09:00~12:00",
        bestMonth: "12月~1月（降雪后苍山白顶）",
        desc: "冬季降雪后苍山顶部白雪皑皑，蓝色洱海+白色雪山+蓝天三层叠加，大理最壮观景色",
        outfit: "浅蓝或白色（融入天空色调）",
        images: ["/spots/磻溪S弯_2.jpg", "/spots/磻溪S弯_3.jpg"],
      },
    ],

    seasonFoods: [
      { name: "昆明红嘴鸥周边烤品", season: "冬季", desc: "翠湖附近烤洋芋、烤豆腐、热米线，冬日边喂鸥边吃", where: "昆明翠湖周边摊位", price: "5~15元" },
      { name: "腊肉（新腌）", season: "12月~1月", desc: "云南冬季腌制腊肉最佳时节，香格里拉藏香猪腊肉最香", where: "香格里拉/丽江土特产店", price: "100~300元/斤" },
      { name: "冬日热锅米线", season: "冬季", desc: "昆明传统冬日吃法，小锅在桌上继续加热，全程热乎乎", where: "昆明老字号米线馆", price: "20~35元" },
      { name: "丽江酥油茶", season: "冬季最佳", desc: "高原冬日必备，暖身驱寒，配糌粑更地道", where: "丽江/香格里拉藏式餐厅", price: "15~30元/壶" },
    ],
  },
];
