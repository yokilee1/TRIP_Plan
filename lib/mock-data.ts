import type { AdminMetric, DestinationRank, FeedbackEntry, TripPlan } from "@/lib/types";

export const navItems = [
  { href: "/", label: "首页" },
  { href: "/planner", label: "规划页" },
  { href: "/trips/chengdu-2026-05-01", label: "行程详情" },
  { href: "/history", label: "历史记录" },
  { href: "/admin", label: "管理页" }
];

export const templates = [
  {
    key: "budget",
    label: "省钱",
    description: "控制预算和移动成本，优先高性价比餐厅与地铁/步行"
  },
  {
    key: "balanced",
    label: "均衡",
    description: "兼顾打卡、休息和预算，适合第一次做旅行计划"
  },
  {
    key: "deep",
    label: "深度游",
    description: "更慢的节奏，适合文化参观、城市漫步和二次探索"
  }
] as const;

export const preferences = ["美食", "历史文化", "城市漫步", "摄影", "博物馆", "夜生活", "亲子"];

export const mockTrips: TripPlan[] = [
  {
    id: "chengdu-2026-05-01",
    title: "成都 4 天慢旅行",
    origin: "上海",
    destination: "成都",
    startDate: "2026-05-01",
    endDate: "2026-05-04",
    budget: 3500,
    dailyBudget: 875,
    pace: "standard",
    preferences: ["美食", "历史文化", "城市漫步"],
    status: "ready",
    summary: "以川菜、城市漫游和轻量景点为主，节奏均衡，适合首次到访的自由行。",
    transportHint: "建议高铁 + 市内地铁/步行组合，减少跨区打车成本。",
    weatherHint: "5 月气温温和，午后可能有阵雨，保留室内备选。",
    notes: ["预留机场/车站缓冲时间", "晚餐尽量提前预订热门店", "第二天安排轻松午后休息"],
    generatedAt: "2026-04-18 09:30",
    updatedAt: "2026-04-18 11:45",
    days: [
      {
        dayIndex: 1,
        date: "2026-05-01",
        title: "抵达与城市热身",
        summary: "入住后先做轻量移动，晚上安排一条美食路径。",
        dayBudget: 720,
        items: [
          { id: "1-1", time: "11:20", place: "成都东站 -> 市中心酒店", category: "交通", notes: "高铁到达后打车或地铁进入市区", cost: 45 },
          { id: "1-2", time: "15:30", place: "宽窄巷子", category: "散步", notes: "拍照和适应城市节奏", cost: 0 },
          { id: "1-3", time: "18:30", place: "川菜晚餐", category: "餐饮", notes: "选择口碑店，建议提前排队或订位", cost: 220 },
          { id: "1-4", time: "20:10", place: "锦里夜游", category: "夜游", notes: "以轻松散步为主，避免行程过满", cost: 35 }
        ]
      },
      {
        dayIndex: 2,
        date: "2026-05-02",
        title: "文化与公园穿插",
        summary: "上午文化点，下午公园与茶馆，节奏放慢。",
        dayBudget: 900,
        items: [
          { id: "2-1", time: "09:10", place: "武侯祠", category: "景点", notes: "避开中午高峰，先看主展区", cost: 60 },
          { id: "2-2", time: "12:00", place: "人民公园茶馆", category: "休息", notes: "保留长时间坐下恢复体力", cost: 35 },
          { id: "2-3", time: "15:00", place: "杜甫草堂", category: "景点", notes: "按照片区和主题展区慢逛", cost: 50 },
          { id: "2-4", time: "19:00", place: "火锅晚餐", category: "餐饮", notes: "当天晚间只排一个重餐，避免过饱", cost: 280 }
        ]
      },
      {
        dayIndex: 3,
        date: "2026-05-03",
        title: "大熊猫与街区探索",
        summary: "把早起成本放到大熊猫基地，下午回到街区慢逛。",
        dayBudget: 980,
        items: [
          { id: "3-1", time: "08:00", place: "熊猫基地", category: "景点", notes: "早到可以看到更活跃的熊猫", cost: 55 },
          { id: "3-2", time: "12:30", place: "回城午餐", category: "餐饮", notes: "简单快餐，给下午留体力", cost: 90 },
          { id: "3-3", time: "15:00", place: "太古里 / IFS", category: "购物", notes: "兼顾拍照和商圈步行", cost: 0 },
          { id: "3-4", time: "18:40", place: "小酒馆或咖啡馆", category: "夜生活", notes: "根据当天体力决定是否延长停留", cost: 160 }
        ]
      },
      {
        dayIndex: 4,
        date: "2026-05-04",
        title: "返程缓冲",
        summary: "留出收拾与返程弹性，不再安排密集打卡。",
        dayBudget: 580,
        items: [
          { id: "4-1", time: "09:30", place: "早餐与收拾", category: "生活", notes: "保留 1 小时整理行李", cost: 40 },
          { id: "4-2", time: "11:00", place: "伴手礼采购", category: "购物", notes: "以方便携带的小件为主", cost: 150 },
          { id: "4-3", time: "14:00", place: "成都双流机场", category: "交通", notes: "预留安检和候机时间", cost: 120 }
        ]
      }
    ],
    runs: [
      { id: "run-101", provider: "planner-core", status: "success", latencyMs: 3860, createdAt: "2026-04-18 09:29" },
      { id: "run-102", provider: "poi-enricher", status: "success", latencyMs: 1420, createdAt: "2026-04-18 09:30" }
    ]
  },
  {
    id: "tokyo-2026-06-12",
    title: "东京 5 天街区与美食",
    origin: "深圳",
    destination: "东京",
    startDate: "2026-06-12",
    endDate: "2026-06-16",
    budget: 6800,
    dailyBudget: 1360,
    pace: "deep",
    preferences: ["美食", "摄影", "城市漫步"],
    status: "draft",
    summary: "以街区探索、咖啡、商店和轻量夜景为主，适合重体验、慢节奏用户。",
    transportHint: "建议地铁为主，首尾两天预留机场接驳时间。",
    weatherHint: "夏季潮湿，注意室内备选和补水。",
    notes: ["已收藏 3 家寿司店", "晚间给地铁换乘保留缓冲", "购物安排在第三天下午"],
    generatedAt: "2026-04-22 14:20",
    updatedAt: "2026-04-23 10:15",
    days: [
      {
        dayIndex: 1,
        date: "2026-06-12",
        title: "抵达与初识街区",
        summary: "浅草与隅田川周边慢速散步。",
        dayBudget: 1200,
        items: [
          { id: "t1", time: "15:00", place: "浅草寺", category: "景点", notes: "航班后保持轻松", cost: 0 },
          { id: "t2", time: "18:00", place: "河岸晚餐", category: "餐饮", notes: "简单餐食，控制疲劳", cost: 260 }
        ]
      }
    ],
    runs: [
      { id: "run-201", provider: "planner-core", status: "queued", latencyMs: 0, createdAt: "2026-04-22 14:20" }
    ]
  },
  {
    id: "xinjiang-2026-07-08",
    title: "新疆 6 天游牧风景线",
    origin: "北京",
    destination: "伊犁",
    startDate: "2026-07-08",
    endDate: "2026-07-13",
    budget: 9800,
    dailyBudget: 1633,
    pace: "light",
    preferences: ["摄影", "自然景观"],
    status: "failed",
    summary: "以长距离移动和自然景观为主，模型在外部信息校验环节出现失败。",
    transportHint: "长途车程多，建议减少同日景点数。",
    weatherHint: "昼夜温差大，准备分层衣物。",
    notes: ["道路条件需要二次确认", "增加观景点和休息点", "失败后等待重试"],
    generatedAt: "2026-04-20 18:05",
    updatedAt: "2026-04-20 18:21",
    days: [],
    runs: [
      { id: "run-301", provider: "planner-core", status: "failed", latencyMs: 8211, createdAt: "2026-04-20 18:05", errorMessage: "POI source timeout while resolving scenic stops" }
    ]
  }
];

export const adminMetrics: AdminMetric[] = [
  { label: "日规划任务数", value: "1,284", delta: "+12.4%", tone: "positive" },
  { label: "规划成功率", value: "96.2%", delta: "+1.8%", tone: "positive" },
  { label: "平均生成耗时", value: "4.2s", delta: "-0.6s", tone: "neutral" },
  { label: "导出次数", value: "538", delta: "+9.1%", tone: "positive" }
];

export const destinationRanks: DestinationRank[] = [
  { name: "成都", plans: 182, successRate: 98, avgBudget: 3520 },
  { name: "东京", plans: 168, successRate: 96, avgBudget: 6840 },
  { name: "桂林", plans: 134, successRate: 95, avgBudget: 2980 },
  { name: "西安", plans: 122, successRate: 97, avgBudget: 2650 },
  { name: "重庆", plans: 117, successRate: 96, avgBudget: 3100 }
];

export const feedbackEntries: FeedbackEntry[] = [
  {
    id: "fb-1",
    tripId: "chengdu-2026-05-01",
    user: "用户 1248",
    score: 5,
    comment: "预算拆分很清晰，第二天安排的节奏也很舒服。",
    status: "reviewed",
    createdAt: "2026-04-18 13:05"
  },
  {
    id: "fb-2",
    tripId: "tokyo-2026-06-12",
    user: "用户 0881",
    score: 4,
    comment: "希望增加更多车站换乘提示和步行时间。",
    status: "unread",
    createdAt: "2026-04-22 15:40"
  },
  {
    id: "fb-3",
    tripId: "xinjiang-2026-07-08",
    user: "用户 5410",
    score: 2,
    comment: "路线里有一个景点不稳定，建议加失败回退。",
    status: "closed",
    createdAt: "2026-04-20 19:22"
  }
];

export function getTripById(id: string) {
  return mockTrips.find((trip) => trip.id === id);
}
