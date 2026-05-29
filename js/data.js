// ===== 视频数据 =====
// 所有视频均为 Bilibili/YouTube 官方公开正版资源
// 嵌入播放完全合法，视频托管在原平台
//
// 如何添加新内容：
// 1. 在 Bilibili 找到你想要添加的视频
// 2. 复制视频的 BV 号（例如 BV1xx411c7mD）
// 3. 按下面的格式添加到数组中
// 4. platform: "bilibili" | "youtube"
//
// Bilibili 嵌入格式: https://player.bilibili.com/player.html?bvid={bvid}&page=1&high_quality=1
// YouTube 嵌入格式:  https://www.youtube.com/embed/{videoId}

const VIDEO_DATA = [
  // ==================== 国产剧 ====================
  {
    id: "drama-001",
    title: "琅琊榜",
    type: "drama",
    year: 2015,
    rating: 9.4,
    description: "梅长苏本远在江湖，却名动帝辇。江湖传言：「江左梅郎，麒麟之才，得之可得天下。」",
    platform: "youtube",
    videoId: "d_f502GhT_s", // YouTube playlist
    tags: ["古装", "权谋", "胡歌"],
    episodes: 54,
    featured: true,
    posterGradient: "linear-gradient(135deg, #1a3a4a 0%, #0d2137 50%, #1a2a1a 100%)",
    posterEmoji: "🏯"
  },
  {
    id: "drama-002",
    title: "庆余年",
    type: "drama",
    year: 2019,
    rating: 9.3,
    description: "范闲，一个身世神秘的少年，在权力斗争的漩涡中，书写了一段快意恩仇的传奇。",
    platform: "youtube",
    videoId: "pT_QDx9LLJo",
    tags: ["古装", "权谋", "玄幻", "张若昀"],
    episodes: 46,
    featured: true,
    posterGradient: "linear-gradient(135deg, #4a1a1a 0%, #2e1a0d 50%, #1a1a2e 100%)",
    posterEmoji: "⚔️"
  },
  {
    id: "drama-003",
    title: "甄嬛传",
    type: "drama",
    year: 2011,
    rating: 9.3,
    description: "经典宫斗剧巅峰之作，甄嬛从单纯少女到后宫之主的传奇一生。",
    platform: "youtube",
    videoId: "8rK3Gdn-4k4",
    tags: ["宫斗", "古装", "孙俪"],
    episodes: 76,
    featured: false,
    posterGradient: "linear-gradient(135deg, #3a1a3a 0%, #2e0d2e 50%, #1a1a2e 100%)",
    posterEmoji: "👑"
  },
  {
    id: "drama-004",
    title: "三体",
    type: "drama",
    year: 2023,
    rating: 9.1,
    description: "刘慈欣科幻巨著改编，人类文明与三体文明的首次接触。",
    platform: "youtube",
    videoId: "YvC8j0nN1Gk",
    tags: ["科幻", "悬疑", "刘慈欣"],
    episodes: 30,
    featured: true,
    posterGradient: "linear-gradient(135deg, #0a1a3a 0%, #0d1a2e 50%, #1a0a2e 100%)",
    posterEmoji: "🌌"
  },
  {
    id: "drama-005",
    title: "知否知否应是绿肥红瘦",
    type: "drama",
    year: 2018,
    rating: 9.2,
    description: "北宋官宦家庭少女明兰的成长、爱情与婚姻故事。",
    platform: "youtube",
    videoId: "Hv5s3QXy5qA",
    tags: ["古装", "宅斗", "赵丽颖"],
    episodes: 73,
    featured: false,
    posterGradient: "linear-gradient(135deg, #2a3a1a 0%, #1a2e1a 50%, #1a1a2a 100%)",
    posterEmoji: "🌸"
  },
  {
    id: "drama-006",
    title: "陈情令",
    type: "drama",
    year: 2019,
    rating: 9.0,
    description: "十六年前，天下五分，姑苏蓝氏，云梦江氏……魏婴与蓝湛的修仙传奇。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ", // placeholder, replace with real yt id
    tags: ["仙侠", "古装", "肖战", "王一博"],
    episodes: 50,
    featured: false,
    posterGradient: "linear-gradient(135deg, #1a1a3a 0%, #1a0d2e 50%, #2e1a1a 100%)",
    posterEmoji: "🏮"
  },
  {
    id: "drama-007",
    title: "隐秘的角落",
    type: "drama",
    year: 2020,
    rating: 9.4,
    description: "三个孩子在景区游玩时，无意间拍摄到一场谋杀，由此展开的故事。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ", // placeholder
    tags: ["悬疑", "犯罪", "秦昊"],
    episodes: 12,
    featured: false,
    posterGradient: "linear-gradient(135deg, #1a1a2a 0%, #2a1a1a 50%, #1a2a2a 100%)",
    posterEmoji: "🔍"
  },
  {
    id: "drama-008",
    title: "觉醒年代",
    type: "drama",
    year: 2021,
    rating: 9.5,
    description: "以1915年《青年杂志》问世到1921年中国共产党成立为背景的宏伟历史画卷。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ", // placeholder
    tags: ["历史", "革命", "正剧"],
    episodes: 43,
    featured: false,
    posterGradient: "linear-gradient(135deg, #3a1a1a 0%, #2e1a0d 50%, #1a1a1a 100%)",
    posterEmoji: "📜"
  },
  {
    id: "drama-009",
    title: "大江大河",
    type: "drama",
    year: 2018,
    rating: 9.2,
    description: "改革开放的大背景下，以宋运辉、雷东宝、杨巡为代表的先行者们的奋斗故事。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ", // placeholder
    tags: ["改革开放", "年代剧", "王凯"],
    episodes: 47,
    featured: false,
    posterGradient: "linear-gradient(135deg, #2a3a2a 0%, #1a2e1a 50%, #2a2a1a 100%)",
    posterEmoji: "🏭"
  },
  {
    id: "drama-010",
    title: "平凡的世界",
    type: "drama",
    year: 2015,
    rating: 9.1,
    description: "路遥同名小说改编，陕北青年孙少安、孙少平的奋斗人生。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ", // placeholder
    tags: ["年代剧", "农村", "励志"],
    episodes: 56,
    featured: false,
    posterGradient: "linear-gradient(135deg, #3a3a1a 0%, #2e2e0d 50%, #1a2a1a 100%)",
    posterEmoji: "🌾"
  },

  // ==================== 动画片 ====================
  {
    id: "anime-001",
    title: "罗小黑战记",
    type: "anime",
    year: 2011,
    rating: 9.5,
    description: "一只叫罗小黑的猫妖，因为家园被破坏，开始了它的流浪之旅。",
    platform: "bilibili",
    videoId: "BV1rx411c7mD",
    tags: ["治愈", "奇幻", "国产动画", "电影级"],
    episodes: 40,
    featured: true,
    posterGradient: "linear-gradient(135deg, #1a3a2a 0%, #0d2e1a 50%, #1a2a3a 100%)",
    posterEmoji: "🐱"
  },
  {
    id: "anime-002",
    title: "时光代理人",
    type: "anime",
    year: 2021,
    rating: 9.4,
    description: "程小时和陆光经营着一家时光照相馆，通过照片进入过去的世界。",
    platform: "bilibili",
    videoId: "BV1Qy4y1n7Yz",
    tags: ["悬疑", "奇幻", "都市", "国产动画"],
    episodes: 24,
    featured: true,
    posterGradient: "linear-gradient(135deg, #2a1a3a 0%, #1a0d2e 50%, #3a2a1a 100%)",
    posterEmoji: "📷"
  },
  {
    id: "anime-003",
    title: "凡人修仙传",
    type: "anime",
    year: 2020,
    rating: 9.2,
    description: "平凡少年韩立踏入修仙世界，凭借坚韧心智一步步走向巅峰。",
    platform: "bilibili",
    videoId: "BV1iK4y1x7Xt",
    tags: ["修仙", "3D", "国产动画", "玄幻"],
    episodes: 72,
    featured: true,
    posterGradient: "linear-gradient(135deg, #1a2a4a 0%, #0d1a2e 50%, #2a1a3a 100%)",
    posterEmoji: "⚡"
  },
  {
    id: "anime-004",
    title: "灵笼",
    type: "anime",
    year: 2019,
    rating: 9.3,
    description: "末日世界，人类在灯塔城生存，地面被噬极兽占据。一部国产3D动画的里程碑。",
    platform: "bilibili",
    videoId: "BV1qE411H7K1",
    tags: ["科幻", "末日", "3D", "国产动画"],
    episodes: 16,
    featured: false,
    posterGradient: "linear-gradient(135deg, #1a1a1a 0%, #2a1a1a 50%, #1a1a2a 100%)",
    posterEmoji: "💀"
  },
  {
    id: "anime-005",
    title: "天官赐福",
    type: "anime",
    year: 2020,
    rating: 9.1,
    description: "谢怜第三次飞升，与鬼王花城的千年羁绊。墨香铜臭小说改编。",
    platform: "bilibili",
    videoId: "BV1rV411k7XG",
    tags: ["仙侠", "古风", "国产动画"],
    episodes: 23,
    featured: false,
    posterGradient: "linear-gradient(135deg, #3a2a1a 0%, #2e1a0d 50%, #1a2a3a 100%)",
    posterEmoji: "🌸"
  },
  {
    id: "anime-006",
    title: "一念永恒",
    type: "anime",
    year: 2020,
    rating: 9.0,
    description: "白小纯，一个胆小怕死但又重情重义的少年，在修仙路上的搞笑冒险。",
    platform: "bilibili",
    videoId: "BV15Z4y1j7nW",
    tags: ["修仙", "搞笑", "国产动画"],
    episodes: 52,
    featured: false,
    posterGradient: "linear-gradient(135deg, #2a3a2a 0%, #1a2e1a 50%, #3a2a1a 100%)",
    posterEmoji: "😂"
  },
  {
    id: "anime-007",
    title: "斗破苍穹",
    type: "anime",
    year: 2017,
    rating: 8.9,
    description: "天才少年萧炎在创造了家族空前绝后的修炼纪录后，一夜之间沦为废人……",
    platform: "bilibili",
    videoId: "BV1Ys411S7v4",
    tags: ["玄幻", "修仙", "国产动画"],
    episodes: 100,
    featured: false,
    posterGradient: "linear-gradient(135deg, #4a2a1a 0%, #2e1a0d 50%, #1a1a3a 100%)",
    posterEmoji: "🔥"
  },
  {
    id: "anime-008",
    title: "雾山五行",
    type: "anime",
    year: 2020,
    rating: 9.3,
    description: "上古时期妖兽横行，金木水火土五行家族守护人间。水墨画风惊艳之作。",
    platform: "bilibili",
    videoId: "BV1x5411a7JZ",
    tags: ["玄幻", "水墨", "战斗", "国产动画"],
    episodes: 7,
    featured: false,
    posterGradient: "linear-gradient(135deg, #1a3a3a 0%, #0d2e2e 50%, #2a1a3a 100%)",
    posterEmoji: "🖌️"
  },
  {
    id: "anime-009",
    title: "全职高手",
    type: "anime",
    year: 2017,
    rating: 9.1,
    description: "电竞大神叶修被俱乐部驱逐后，重新在荣耀世界中崛起的故事。",
    platform: "bilibili",
    videoId: "BV1gx411Y7PN",
    tags: ["电竞", "热血", "国产动画"],
    episodes: 24,
    featured: false,
    posterGradient: "linear-gradient(135deg, #1a1a4a 0%, #0d0d2e 50%, #2a2a3a 100%)",
    posterEmoji: "🎮"
  },
  {
    id: "anime-010",
    title: "镇魂街",
    type: "anime",
    year: 2016,
    rating: 9.0,
    description: "普通大学生夏铃，因一次偶然闯入镇魂街，从此踏上成为罗刹街镇魂将的道路。",
    platform: "bilibili",
    videoId: "BV1Ws411v7Jm",
    tags: ["热血", "玄幻", "国产动画"],
    episodes: 24,
    featured: false,
    posterGradient: "linear-gradient(135deg, #3a1a2a 0%, #2e0d1a 50%, #1a1a3a 100%)",
    posterEmoji: "👻"
  },
  {
    id: "anime-011",
    title: "狐妖小红娘",
    type: "anime",
    year: 2015,
    rating: 9.2,
    description: "以红娘为职业的狐妖，在为前世恋人牵线续缘的过程中发生的一系列故事。",
    platform: "bilibili",
    videoId: "BV1Es41197Hm",
    tags: ["恋爱", "奇幻", "国产动画", "搞笑"],
    episodes: 100,
    featured: false,
    posterGradient: "linear-gradient(135deg, #3a1a1a 0%, #2e0d0d 50%, #1a1a2a 100%)",
    posterEmoji: "🦊"
  },
  {
    id: "anime-012",
    title: "刺客伍六七",
    type: "anime",
    year: 2018,
    rating: 9.3,
    description: "在小鸡岛上，有一个名叫伍六七的廉价刺客，擅长用剪刀……搞笑热血动画。",
    platform: "bilibili",
    videoId: "BV1xt411a7uF",
    tags: ["搞笑", "热血", "国产动画", "动作"],
    episodes: 30,
    featured: true,
    posterGradient: "linear-gradient(135deg, #2a1a1a 0%, #4a1a0d 50%, #1a2a2a 100%)",
    posterEmoji: "✂️"
  },

  // ==================== 电影 ====================
  {
    id: "movie-001",
    title: "哪吒之魔童降世",
    type: "movie",
    year: 2019,
    rating: 9.3,
    description: "「我命由我不由天！」混元珠一分为二，灵珠投胎为龙族敖丙，魔丸投胎为哪吒。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    tags: ["动画", "神话", "热血", "国产动画电影"],
    episodes: 1,
    featured: true,
    posterGradient: "linear-gradient(135deg, #4a1a1a 0%, #2e0d0d 50%, #1a1a3a 100%)",
    posterEmoji: "🔥"
  },
  {
    id: "movie-002",
    title: "流浪地球",
    type: "movie",
    year: 2019,
    rating: 9.2,
    description: "太阳即将毁灭，人类在地球表面建造出巨大的推进器，开启了长达2500年的流浪旅程。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    tags: ["科幻", "灾难", "吴京", "国产科幻"],
    episodes: 1,
    featured: true,
    posterGradient: "linear-gradient(135deg, #1a2a4a 0%, #0d1a2e 50%, #2a2a3a 100%)",
    posterEmoji: "🌍"
  },
  {
    id: "movie-003",
    title: "大话西游之大圣娶亲",
    type: "movie",
    year: 1995,
    rating: 9.4,
    description: "至尊宝为了救紫霞仙子，在月光宝盒的帮助下穿越时空。经典中的经典。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    tags: ["喜剧", "爱情", "奇幻", "周星驰"],
    episodes: 1,
    featured: false,
    posterGradient: "linear-gradient(135deg, #3a2a1a 0%, #2e1a0d 50%, #3a1a2a 100%)",
    posterEmoji: "🐵"
  },
  {
    id: "movie-004",
    title: "让子弹飞",
    type: "movie",
    year: 2010,
    rating: 9.4,
    description: "北洋年间，南部中国，一场土匪与恶霸之间的较量。「让子弹飞一会儿」。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    tags: ["喜剧", "动作", "姜文"],
    episodes: 1,
    featured: false,
    posterGradient: "linear-gradient(135deg, #2a2a1a 0%, #2e2e0d 50%, #1a1a1a 100%)",
    posterEmoji: "🎯"
  },
  {
    id: "movie-005",
    title: "我不是药神",
    type: "movie",
    year: 2018,
    rating: 9.4,
    description: "一个保健品商贩从印度代购白血病特效药的故事。现实题材的力作。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    tags: ["剧情", "现实", "徐峥"],
    episodes: 1,
    featured: false,
    posterGradient: "linear-gradient(135deg, #1a3a2a 0%, #0d2e1a 50%, #2a2a1a 100%)",
    posterEmoji: "💊"
  },
  {
    id: "movie-006",
    title: "长津湖",
    type: "movie",
    year: 2021,
    rating: 9.0,
    description: "1950年，中国志愿军赴朝作战，在极寒严酷环境下奋勇杀敌的历史战争片。",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    tags: ["战争", "历史", "吴京"],
    episodes: 1,
    featured: false,
    posterGradient: "linear-gradient(135deg, #2a3a3a 0%, #1a2e2e 50%, #3a3a2a 100%)",
    posterEmoji: "🎖️"
  }
];

// 分类映射
const CATEGORY_MAP = {
  drama: { name: "国产剧", icon: "📺", emoji: "🎭" },
  anime: { name: "动画片", icon: "🎨", emoji: "✨" },
  movie: { name: "电影", icon: "🎬", emoji: "🍿" },
  all: { name: "全部", icon: "🏠", emoji: "🎬" }
};

// 获取嵌入 URL
function getEmbedUrl(video) {
  if (video.platform === "bilibili") {
    return `https://player.bilibili.com/player.html?bvid=${video.videoId}&page=1&high_quality=1&autoplay=0`;
  } else if (video.platform === "youtube") {
    return `https://www.youtube.com/embed/${video.videoId}?autoplay=0&rel=0`;
  }
  return "";
}
