import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WinterBookingTop from "../../../../components/WinterBookingTop";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  capeKamuiOtaruCanalCruiseDayTour,
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruAsarigawaSkiDayTour,
  otaruCanalCruiseSealCarving,
  otaruShakotanYoichiCoachTour,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoKokusaiSkiOtaruAquariumDayTour,
  sapporoSnowFestivalStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import {
  sapporoKokusaiOtaruDayTour,
  yoichiOtaruWalkingTour,
} from "../../../../lib/klook-links-winter-hokkaido";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import OtaruTenguyamaLine from "../../../../components/OtaruTenguyamaLine";
import Stay22Map from "../../../../components/Stay22Map";

// Added 12 Dec 2026 (task jtk-20261212-TR02). Mirrors the English guide
// (pages/guides/attractions/otaru-day-trip-from-sapporo.tsx) section for section; every figure,
// date and source comes from that page and none was added for this edition. The title leads
// with 小樽一日游（从札幌出发）, the Singapore / Malaysia search term.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/otaru-day-trip-from-sapporo";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "小樽一日游" }];

const OWN = dateLabel("2026-11-01", LOCALE);
const SEASON_ISO = "2026-11-06";
const SEASON = dateLabel(SEASON_ISO, LOCALE);
const FESTIVAL_CHECKED = dateLabel("2026-10-30", LOCALE);
const JMA_CHECKED = dateLabel("2026-10-28", LOCALE);
const LAST_CHECKED = dateLabel("2026-11-17", LOCALE);

const JR_FARE = "¥800";
const JR_FAST = "约 35 分钟";
const BUS_FARE = "¥730";
const BUS_RETURN = "¥1,360";
const CRUISE_DAY = "¥1,800";
const CRUISE_NIGHT = "¥2,000";
const CRUISE_CHILD = "¥500";
const AIRPORT_FARE = "¥1,230";
const FEB_MAX = "0.4°C";
const SNOW_LIGHT_PATH = "2027 年 2 月 6 日至 13 日";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const transportRows = [
  {
    leg: "首选：札幌 → 小樽，JR 快速 Airport（快速エアポート）",
    time: "约 35 分钟",
    fare: `成人单程 ${JR_FARE}（自由席）；4 号车厢 u-Seat指定席 ¥1,800`,
    note: `最常用的方式，什么都不用预订：1、2、3、5、6 号车厢是自由席。与开往新千岁机场的列车属于同一条快速 Airport 线路，每小时有好几班，Kitaca、Suica、PASMO 都能直接刷闸机。票价和时间于 ${LAST_CHECKED} 在 JR 北海道官网重新核对。`,
  },
  {
    leg: "札幌 → 小樽，普通列车（普通）",
    time: "约 46 分钟",
    fare: `成人 ${JR_FARE}，与快速相同`,
    note: "票价一样，但慢约 10 分钟，只有刚好停在站台上时才值得坐。2026 年 10 月 30 日在同一个 JR 北海道页面查到的数字。",
  },
  {
    leg: "札幌 → 小樽，高速巴士（高速おたる号）",
    time: "经圆山约 1 小时，经北大 1 小时 3 分钟，经望洋台 1 小时 5 分钟",
    fare: `单程 ${BUS_FARE}，往返 ${BUS_RETURN}`,
    note: `比 ${JR_FARE} 便宜的 ${BUS_FARE} 是坐巴士的唯一理由，代价是每趟多花约 15 分钟。北海道中央巴士官方票价，核对日期 ${OWN}。`,
  },
  {
    leg: "新千岁机场 → 小樽，直达",
    time: "最快 73 分钟",
    fare: `${AIRPORT_FARE} 是到札幌的票价；小樽更远，请买到小樽的车票`,
    note: `JR 北海道官方数字。快速 Airport 不用换乘，经过札幌直达小樽，如果航班在中午前抵达，到达当天下午就能去小樽。核对日期 ${OWN}。`,
  },
  {
    leg: "小樽 → 余市（Nikka 蒸馏所）",
    time: "JR 函馆本线约 30 分钟，或从小樽站巴士总站坐巴士约 40 分钟",
    fare: "请在车站确认：核对过的运营方页面没有这段票价",
    note: `Nikka 官方交通页面有一句关键提醒：“小樽站与余市站之间运行的列车很少”。蒸馏所离 JR 余市站步行 5 分钟。核对日期 ${OWN}。`,
  },
  {
    leg: "札幌出发的导览一日游",
    time: "一整天，札幌接送",
    fare: "按座位、按日期；Klook 价格随日期变化，请打开产品页面查看",
    note: "花钱买的不是很简单的小樽这一段，而是坐火车不方便的部分：余市、神威岬、滑雪场或雪地乐园。",
  },
];

const stopRows = [
  {
    stop: "小樽运河（小樽運河）",
    where: "从 JR 小樽站沿下坡步行约 10 分钟",
    allow: "步行 30–45 分钟",
    cost: "散步免费；游船另计",
    note: "照片里的风景是运河边的仓库建筑和步道上的煤气灯。这里只是一处观景地点，不需要安排整个下午，所以比较实际的安排是把运河和游船或堺町通排在一起，而不是只把它当作目的地。",
  },
  {
    stop: "小樽运河游船",
    where: "中央桥旁的售票处和码头，从车站走一小段路",
    allow: "40 分钟，另加运营方要求的提前 15 分钟到场",
    cost: `成人白天 ${CRUISE_DAY}、夜间 ${CRUISE_NIGHT}；小学生（儿童）白天夜间都是 ${CRUISE_CHILD}`,
    note: `运营方官方票价和航程时间，核对日期 ${SEASON}。成人票从初中生算起。冬季船上会加装顶棚，但仍会因天气停航，在这段海岸这种情况并不少见。运河亮灯后才最好看，建议坐夜间游船班次。`,
  },
  {
    stop: "堺町通（堺町通り）",
    where: "从运河延伸出去的历史商业区主街",
    allow: "1–2 小时",
    cost: "免费；但一般会在这里消费",
    note: "旧银行和仓库改建的建筑里有玻璃工房、音乐盒店、甜品店和蒸汽时钟。小樽一日游的时间大多花在这里，这也是只待两小时会觉得太短的原因。",
  },
  {
    stop: "寿司：寿司屋通和街边小摊",
    where: "从运河往车站方向走进去几个街区",
    allow: "午餐 1 小时",
    cost: "按店家价格，本页不列出",
    note: "小樽是渔港，寿司是游客专程前来品尝、而不只是拍照的当地美食。周末热门的店最好先预约，这也是这一天真正需要预约的项目。",
  },
  {
    stop: "天狗山缆车",
    where: "从车站往内陆坐一段巴士",
    allow: "含上山时间 1.5–2 小时",
    cost: "2026-27 冬季往返成人 ¥2,000、儿童 ¥1,000；2026 年夏季成人 ¥1,800",
    note: `缆车官方页面，核对日期 ${SEASON}：今年冬季运营期为 2026 年 11 月 28 日至 2027 年 3 月 28 日，9:00 起每 12 分钟一班，一般运营日上行末班 19:48、下行末班 20:00（2026 年 12 月 11 日重新核对），12 月 31 日和 1 月 1 日至 3 日提前结束。想看入夜后的市区灯光就晚点去。2026 年夏季为 4 月 25 日至 11 月 3 日，两季之间停运检修。`,
  },
  {
    stop: "Nikka 威士忌余市蒸馏所",
    where: "往西一个城镇，JR 余市站步行 5 分钟",
    allow: "含往返交通 2–3 小时",
    cost: "参观导览免费；博物馆试饮吧收费",
    note: `Nikka 官方说明，核对日期 ${SEASON}：“蒸馏所参观导览免费”、“请提前预约”。最早可提前 4 周预约，当天没有候补。没有预约也可以去商店、Rita's Kitchen 和 Nikka 博物馆，但不能进入生产区。12 月 23 日至 1 月 7 日以及 6 月 11 日休馆。`,
  },
];

const shapeRows = [
  {
    shape: "半天（出门到回来约 4 小时）",
    covers: "运河、堺町通、蒸汽时钟，加上午餐",
    verdict: "足以游览小樽的主要景点；如果这天其余时间要留在札幌，就选这个",
    note: `两段 ${JR_FARE} 的车程，坐车时间合计约 1 小时 10 分钟。9:00 从札幌出发，14:00 就能回来，下午完整保留。`,
  },
  {
    shape: "一整天（约 8 小时）",
    covers: "以上内容，加上运河游船，以及天狗山或小樽水族馆",
    verdict: "大多数人最合适的安排。这座小城适合悠闲的下午，而不是赶时间的上午",
    note: "拉长行程的理由只有一个：运河入夜后更好看，而北海道从秋季中段到初春天黑得早，不用待到很晚就能看到。",
  },
  {
    shape: "加上余市的长行程（10 小时以上）",
    covers: "上午小樽，下午 Nikka 蒸馏所",
    verdict: "为了蒸馏所值得，也是这一天里参加导览团明显比自己去更好的唯一安排",
    note: `Nikka 要求预约，官方交通页面也提醒小樽和余市之间列车很少：前往余市的列车班次很少，而蒸馏所参观又须按预约的固定时段，参加导览团就不用自己处理这个问题。核对日期 ${OWN}。`,
  },
  {
    shape: "在小樽住一晚",
    covers: "亮灯的运河、寿司晚餐，以及旅行团大巴到达之前的早晨",
    verdict: "常被低估的选择，而且几乎不增加花费：小樽回札幌只要一趟 ¥800 的火车",
    note: "特别推荐 2 月上半月：小樽举办雪灯之路，札幌则因为雪祭最难订房。",
  },
];

const faqItems = [
  {
    q: "札幌到小樽怎么去？",
    a: `从札幌站坐 JR 快速 Airport（快速エアポート）：${JR_FAST}，成人单程 ${JR_FARE}，依据 JR 北海道官方票价页和推荐路线（${LAST_CHECKED} 重新核对）。1、2、3、5、6 号车厢是自由席，Kitaca、Suica、PASMO 都能刷闸机，所以不用提前买票。4 号车厢 u-Seat指定席合计 ¥1,800，只有带着行李箱或滑雪板包时才值得。普通列车同样 ${JR_FARE}，约 46 分钟（2026 年 10 月 30 日核对），只有刚好停在站台上时才坐。`,
  },
  {
    q: "札幌到小樽坐火车要多久、多少钱？",
    a: `JR 快速 Airport 约 35 分钟，单程 ${JR_FARE}，往返 ¥1,600，为 JR 北海道官方数字，${LAST_CHECKED} 重新核对。u-Seat指定席单程 ¥1,800。只为一天的小樽行程，任何铁路周游券都不划算。`,
  },
  {
    q: "从札幌去小樽一日游值得吗？",
    a: `值得。这是从札幌出发最便宜、最近的一日游：单程 ${JR_FARE}、${JR_FAST}，不用预订，运河、堺町通加上寿司午餐，步行就能排满半天。运河本身约半小时，请以堺町通和吃饭为主来安排。雪灯之路期间（${SNOW_LIGHT_PATH}）建议待到晚上。`,
  },
  {
    q: "小樽需要待多久？",
    a: `市区 3 到 4 小时可以看完运河、堺町通并吃午餐；5 到 6 小时则能加上 ${CRUISE_DAY}、40 分钟的运河游船，以及天狗山缆车或水族馆，成为完整的一天。只有加上余市的 Nikka 蒸馏所，才需要 10 小时以上。`,
  },
  {
    q: "札幌出发的小樽一日游，跟团还是坐火车？",
    a: `如果只去小樽，坐火车：单程 ${JR_FARE}、${JR_FAST}，市区都能步行。只有加上火车难以到达的地方才需要跟团，例如 Nikka 余市蒸馏所（需提前预约，小樽到余市列车少）、滑雪场或雪地乐园。可以用本页的按钮在 Klook 比较这些行程。`,
  },
  {
    q: "札幌到小樽最便宜的方式是什么？",
    a: `北海道中央巴士的高速おたる号，单程 ${BUS_FARE}、往返 ${BUS_RETURN}（核对日期 ${OWN}），按路线约 1 小时至 1 小时 5 分钟。比 ${JR_FARE} 的火车便宜 ¥70，但每趟慢约 25 到 30 分钟；除非你的出发地离巴士站比离车站近，否则不划算。`,
  },
  {
    q: "小樽冬天去更好吗？",
    a: `看运河的话，是的，而且有特别推荐的一周。根据小樽观光协会官方页面，小樽雪灯之路（小樽雪あかりの路）举办日期为 ${SNOW_LIGHT_PATH}（${SEASON} 重新核对）；协会公布日期后注明「詳細は決まり次第お知らせいたします」（详细内容确定后公布），因此 2027 年确定的只有日期，本页不列出时间和会场。这段日期和 2027 年札幌雪祭（2 月 4 日至 11 日）几乎重叠，这是火车拥挤的原因，也是两个活动适合安排在同一趟旅行的原因。冬季有两点要注意。根据日本气象厅 1991–2020 年札幌平年值，2 月日最高气温平均为 ${FEB_MAX}（核对日期 ${JMA_CHECKED}），地面是压实的雪而不是湿雪，防滑比防水更重要。另外，运营方说明运河游船会因天气停航，冬季确实可能发生，所以不要把旅途中唯一的晚上全部寄托在夜间游船上。`,
  },
  {
    q: "小樽和余市要安排在同一天吗？",
    a: `如果你对威士忌感兴趣，是的，而且这是这一天里跟团比坐火车更好的唯一部分。Nikka 威士忌余市蒸馏所离 JR 余市站步行 5 分钟，从小樽坐 JR 函馆本线约 30 分钟，但 Nikka 官方交通页面有一句决定性的提醒：“小樽站与余市站之间运行的列车很少”。再加上 Nikka 官方 FAQ 的“蒸馏所参观导览免费”和“请提前预约”，等于前往余市的列车班次很少，而蒸馏所参观又须按预约的固定时段，这正是预订巴士团最合适的情况。两者核对日期均为 ${OWN}。如果没有预约也要去，商店、Rita's Kitchen 和 Nikka 博物馆对所有游客开放，博物馆试饮吧收费，但不能进入生产区。蒸馏所 12 月 23 日至 1 月 7 日以及 6 月 11 日休馆。`,
  },
  {
    q: "小樽运河游船多少钱？需要预约吗？",
    a: `成人白天 ${CRUISE_DAY}、夜间 ${CRUISE_NIGHT}，小学生（儿童）白天夜间都是 ${CRUISE_CHILD}，航程 40 分钟，为运营方官方数字，核对日期 ${OWN}。成人票从初中生算起。在中央桥旁的售票处和码头上船，从车站走一小段路就到，运营方要求出发前 15 分钟到场。预约不是必须的，但更稳妥：这是按固定时刻表航行的小船，小城又常有旅行团，2 月或 8 月下午的特定游船班次值得先订，5 月工作日通常可以现场乘坐。夜间游船最值得安排：运河亮灯后的景色更值得欣赏，票价只差 ¥200。运营方自己提醒的一点：会因天气停航。`,
  },
  {
    q: "小樽一日游需要买铁路周游券吗？",
    a: `不需要，差距很大。火车单程 ${JR_FARE}，一天往返 ¥1,600；JR 北海道官方周游券价格（核对日期 ${OWN}）为北海道铁路周游券连续 5 天 ¥22,000、7 天 ¥28,000、10 天 ¥37,000（入境前购买），在车站购买贵 ¥1,000。一趟一日游完全不划算。周游券要到一整周的行程才有意义，而且那时也应该先比较的不是北海道全域周游券，而是可在新千岁、札幌、小樽、登别使用的 4 天札幌–登别区域周游券（¥10,000），或可在新千岁、札幌、小樽、美瑛、富良野、旭川使用的札幌–富良野区域周游券（¥11,000）。北海道 7 日行程按实际路线算过一次。小樽一天的话，买 ${JR_FARE} 的车票或直接刷 IC 卡就行。`,
  },
  {
    q: "带孩子去小樽一日游合适吗？",
    a: `比北海道大部分地方合适，原因是几乎都能步行，而且多数免费。运河散步、蒸汽时钟、堺町通的音乐盒店和玻璃工房都在平地上步行可达，运河游船小学生（儿童）${CRUISE_CHILD}、成人 ${CRUISE_DAY}。下雨或很冷的下午可以去室内的小樽水族馆；冬季从札幌出发的雪地乐园一日游，则是把小樽和玩雪安排在一起。有两点要注意：从车站到运河是下坡，回程就是拖着疲惫的腿走上坡；运河和堺町通一带是石板路，12 月到 3 月积雪压实，推婴儿车比札幌市区辛苦。`,
  },
  {
    q: "小樽下雨天可以做什么？",
    a: `以一日游来说很少见，市区大部分都能照常逛。堺町通是一整条室内店铺的街道：可以动手体验的玻璃工房、音乐盒店，以及旧银行建筑里的甜品店和咖啡馆。小樽水族馆在室内，带孩子的雨天首选。真正受雨影响的是运河游船，运营方会因天气停航；天狗山缆车看的是景色，云层低时就没有意义。天气预报不好时，把顺序倒过来：先逛堺町通、慢慢吃午餐，放晴再坐游船或缆车。这也是有些导览团把小樽和白色恋人公园等室内景点安排在一起的原因。`,
  },
  {
    q: "抵达新千岁机场当天可以去小樽吗？",
    a: `可以，而且是利用抵达日下午的好方法。根据 JR 北海道官方机场页面，新千岁机场到小樽最快 73 分钟（核对日期 ${OWN}），快速 Airport 不用换乘就经过札幌直达小樽，所以不用先放行李。同一页面显示 9:00 至 16:00 每小时有 6 班机场列车，机场到札幌的票价为 ${AIRPORT_FARE}。有两个条件：航班要在中午前后抵达，下午才够用；行李要有地方放。小樽站的寄存柜在活动期间会被占满，所以可以当晚住小樽，或预订接送先去札幌酒店。航班较晚抵达的话，亮灯的运河夜晚依然可行：散步免费，夜间游船在天黑后开航。`,
  },
];

const otaruSameTrip: KlookTripPrepItem[] = [
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "小樽一日游的关键不是提前买票，而是及时获取天气和交通信息：运营方说明运河游船会因天气停航，小樽到余市的列车班次少，错过一班下午的行程就要重排。",
  },
  {
    label: "新千岁机场接送（包车与拼车）",
    ctaLabel: "查看新千岁接送 →",
    url: klookFor(newChitoseAirportTransfers.url, LOCALE),
    why: "带着行李在小樽住一晚时用。快速 Airport 不用换乘直达小樽，最快 73 分钟，大多数人坐火车就行；预订车辆适合晚到或带滑雪板包的团体。",
  },
  {
    label: "北海道札幌–富良野区域周游券（4 天）",
    ctaLabel: "查看区域周游券 →",
    url: klookFor(sapporoFuranoAreaPass.url, LOCALE),
    why: "不是为了往返 ¥1,600 的小樽一日游。JR 北海道官方价格 4 天 ¥11,000，小樽也能用，只有在一周行程同时要去旭川或富良野时才划算。",
  },
  {
    label: "札幌出发余市与小樽步行一日游",
    ctaLabel: "查看余市与小樽行程 →",
    url: klookFor(yoichiOtaruWalkingTour.url, LOCALE),
    why: "这一天里预订明显更省事的部分：Nikka 蒸馏所参观是固定时间的预约，官方交通页面也提醒小樽和余市之间列车很少。蒸馏所 12 月 23 日至 1 月 7 日休馆。",
  },
  {
    label: "小樽站周边酒店",
    ctaLabel: "在 Klook 查看小樽酒店 →",
    url: klookFor(sapporoSnowFestivalStayAreas[2].url, LOCALE),
    why: "适合发现运河晚上比中午好看的游客，以及 2027 年 2 月 6 日至 13 日雪灯之路期间；那时札幌也因雪祭客房紧张。",
  },
];

const TITLE = "小樽一日游（从札幌出发）2027：JR 35 分钟 ¥800";
const DESC =
  "小樽一日游从札幌出发：JR 约 35 分钟、单程 ¥800，不用预订。半天逛运河、堺町通再吃寿司；余市和雪地行程可在 Klook 比较。";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function OtaruDayTripFromSapporoZhCnPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新于 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            小樽一日游（从札幌出发）：<br />JR 35 分钟、¥800，要待多久
          </h1>
          <p className={styles.heroSubtitle}>
            每小时好几班的火车，{JR_FAST}、{JR_FARE}。运河半小时就看完，其余时间留给堺町通、寿司店，有兴趣的话再加上威士忌蒸馏所。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${monthLabel(updated.iso, LOCALE)}`, "运营方官方票价并注明核对日期", "2027 雪灯之路日期", "跟团与坐火车比较"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>从札幌出发的小樽一日游</strong>，坐 JR 快速 Airport 单程<strong>约 35 分钟</strong>，成人单程 <strong>{JR_FARE}</strong>，不用订座（JR 北海道，核对日期 {LAST_CHECKED}）。半天可以逛运河、堺町通并吃寿司午餐；如果安排一整天，还可乘坐 40 分钟的运河游船。只有加上余市的 Nikka 蒸馏所、滑雪场或雪地乐园时，才需要预订行程。
          </p>
        </section>

        <WinterBookingTop
          heading="这个冬天，札幌出发的小樽一日游该订哪一个？"
          checkedIso={SEASON_ISO}
          deadline={
            <>
              如果要配合 2027 年 2 月 6 日至 13 日的雪灯之路，请在 12 月 31 日前订好行程或小樽住宿。想去 Nikka 蒸馏所的话，预约提前 4 周开放，雪灯之路期间的参观大约从 1 月 9 日起可以预约；12 月 23 日至 1 月 7 日休馆。
            </>
          }
          tours={[
            {
              title: "小樽、白色恋人公园与雪地乐园一日游",
              url: klookFor(otaruSnowParkDayTour.url, LOCALE),
              price: "约 US$65–76",
              duration: "一整天",
              departs: "札幌",
            },
            {
              title: "札幌国际滑雪场滑雪或玩雪＋小樽观光一日游",
              url: klookFor(sapporoKokusaiOtaruDayTour.url, LOCALE),
              price: null,
              duration: "10 小时",
              departs: "札幌",
            },
            {
              title: "札幌出发小樽朝里川温泉滑雪场一日游",
              url: klookFor(otaruAsarigawaSkiDayTour.url, LOCALE),
              price: null,
              duration: "见产品页面",
              departs: "札幌",
            },
          ]}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>火车时间</p>
                <p className={styles.verdictStatValue}>约 35 分钟（快速 Airport）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>单程票价</p>
                <p className={styles.verdictStatValue}>成人 {JR_FARE}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>建议时间</p>
                <p className={styles.verdictStatValue}>半天；一整天更好</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>需要预订吗？</p>
                <p className={styles.verdictStatValue}>不需要，余市和游船除外</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>从札幌出发的小樽一日游</strong>，坐快速 Airport 单程 <strong>{JR_FARE}、{JR_FAST}</strong>，为 JR 北海道官方数字（{LAST_CHECKED} 重新核对）；每小时好几班，闸机可刷 IC 卡，所以不用预订。到了小樽：从车站沿下坡步行约 10 分钟就是有煤气灯的<strong>运河</strong>，看完约<strong>半小时</strong>；<strong>堺町通</strong>是有玻璃工房、音乐盒店和旧银行建筑的历史商业街，一两个小时大多花在这里；还有渔港小城的<strong>寿司</strong>。主要的收费项目是<strong>运河游船</strong>：成人白天 <strong>{CRUISE_DAY}</strong>、夜间 <strong>{CRUISE_NIGHT}</strong>、小学生（儿童）<strong>{CRUISE_CHILD}</strong>，航程 <strong>40 分钟</strong>；运河亮灯后的景色更值得欣赏，所以更推荐夜间游船。<strong>半天</strong>可以逛完市区；大多数人适合安排<strong>一整天</strong>；只有<strong>余市的 Nikka 蒸馏所</strong>值得排到 10 小时。游船票价核对日期 {OWN}。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                余市与小樽一日游 →
              </KlookLink>
              <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                查看运河游船 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="同一趟旅行要订的"
          heading="小樽一日游实际要预订什么"
          intro="火车票无需提前预订：车站买票 ¥800，街道散步免费。剩下的是接收天气和时刻表通知的流量、在小樽过夜时的机场交通、行程比一天长时才需要的周游券、有导览的余市行程，以及如果你是为了夜晚的运河而来，一间住处。"
          items={otaruSameTrip}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>札幌到小樽怎么去？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            从札幌站坐<strong>快速 Airport（快速エアポート）</strong>，<strong>{JR_FAST}</strong>、<strong>{JR_FARE}</strong>。这是 JR 北海道官方数字，也是几乎所有人的答案：与开往新千岁机场的列车属于同一条快速 Airport 线路，每小时好几班，6 节车厢中有 5 节是自由席，Kitaca、Suica、PASMO 都能刷闸机。下表加上其他选择，以及本行程中唯一交通较为不便的路段：小樽到余市。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路段", "时间", "票价", "说明"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transportRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后核对：{LAST_CHECKED}。资料来源：<a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html" target="_blank" rel="noopener">JR 北海道票价</a>（札幌–小樽 {JR_FARE}，指定席 ¥1,800）、<a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener">JR 北海道冬季推荐路线</a>（札幌 → 小樽 35 分钟，快速 Airport）。新千岁机场的数字来自 JR 北海道机场页面，巴士票价和路线为北海道中央巴士官方资料，核对日期均为 {OWN}。普通列车 46 分钟是 2026 年 10 月 30 日为<Link href="/zh-cn/guides/attractions/sapporo-snow-festival-tours" style={{ color: "var(--text)", fontWeight: 600 }}>札幌雪祭指南</Link>核对的数字。
          </p>
          <Stay22Map place="sapporoStation" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>有什么</span>
          <h2 className={styles.sectionTitle}>在小樽实际要做什么？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            逛逛商店街、品尝当地美食，再决定是否乘运河游船或上天狗山。小樽是从车站沿下坡展开的港口小城，规划前值得知道的是：几乎不用花钱。下面 6 个地点中，只有 2 个收费，其余都能免费进入。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地点", "位置", "建议时间", "费用", "要知道的事"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stopRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>“建议时间”一栏是本站为安排行程定的参考</strong>，不是运营方的数字。费用一栏除了餐厅那一行，都是运营方或观光协会公布的价格（核对日期 {OWN}），餐费不列出。热门日期值得提前预约的是运河游船，它也是清单中唯一可能因天气取消的项目：因天气停航是运营方自己公布的规定。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              运河游船＋手作体验 →
            </KlookLink>
            <KlookLink href={klookFor(capeKamuiOtaruCanalCruiseDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              神威岬与运河游船一日游（夏季）→
            </KlookLink>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              余市与小樽一日游 →
            </KlookLink>
          </div>
          <OtaruTenguyamaLine locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>停留时间</span>
          <h2 className={styles.sectionTitle}>小樽需要待多久？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>市区 3 到 4 小时就够，5 到 6 小时是很充实的一天。</strong>因为车程又短又便宜，安排小樽一日游时，真正需要考虑的不是交通方式，而是游玩时间；一旦加上余市或亮灯的运河，答案就完全不同。以下是四种安排，以及各自能看到什么。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["安排", "包含", "建议", "要知道的事"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {shapeRows.map((row) => (
                    <tr key={row.shape}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.shape}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>冬季</span>
          <h2 className={styles.sectionTitle}>小樽冬天去更好吗？</h2>
          <p className={styles.bodyText}>
            看运河的话，是的，而且有特别推荐的一周。根据小樽观光协会官方页面，<strong>小樽雪灯之路（小樽雪あかりの路）</strong>举办日期为<strong>{SNOW_LIGHT_PATH}</strong>（{SEASON} 重新核对）。协会公布日期后注明「詳細は決まり次第お知らせいたします」（详细内容确定后公布），所以 2027 年已公布的只有日期，本页也只写日期，不推测时间和会场。
          </p>
          <p className={styles.bodyText}>
            这段日期几乎和<strong>2027 年札幌雪祭（2 月 4 日至 11 日）</strong>完全重叠（执行委员会公告，核对日期 {FESTIVAL_CHECKED}）。因此这两周快速 Airport 很挤，札幌客满时小樽酒店是实际可行的替代选择；也因此两个活动值得安排在同一趟旅行。雪祭的部分请看<Link href="/zh-cn/guides/attractions/sapporo-snow-festival-tours">札幌雪祭指南</Link>；<Link href="/zh-cn/guides/attractions/sapporo-snow-festival-itinerary">札幌雪祭 3 日行程</Link>则把小樽的晚上排在第 2 天，在大通会场和 Tsudome 会场的两天之间。
          </p>
          <p className={styles.bodyText}>
            2 月去小樽有两件实际的事。根据日本气象厅 1991–2020 年札幌平年值，这一带 2 月的<strong>日最高气温平均</strong>为 <strong>{FEB_MAX}</strong>（核对日期 {JMA_CHECKED}），脚下是压实的雪而不是湿雪，防滑比防水更重要，运河和堺町通一带的石板路是整趟旅行最滑的地方。另外，根据运营方的说明，<strong>运河游船会因天气停航</strong>，如果乘夜间游船欣赏运河亮灯是你此行的主要目的，请多留一个晚上。不过沿运河散步不受游船停航影响：不管船开不开，仍可免费漫步运河沿岸和堺町通，欣赏煤气灯。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽与雪地乐园一日游 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              滑雪半天＋小樽 →
            </KlookLink>
            <KlookLink href={klookFor(otaruAsarigawaSkiDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽朝里川滑雪一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>小樽＋余市</span>
          <h2 className={styles.sectionTitle}>小樽和余市要安排在同一天吗？</h2>
          <p className={styles.bodyText}>
            如果威士忌是你来北海道的理由之一，是的，而且这是这一天里参加导览团明显比自己买车票更好的唯一一段。<strong>Nikka 威士忌余市蒸馏所</strong>离 JR 余市站<strong>步行 5 分钟</strong>，从小樽坐 JR 函馆本线约 <strong>30 分钟</strong>，或从小樽站巴士总站坐巴士约 <strong>40 分钟</strong>。这些都是 Nikka 官方数字（核对日期 {OWN}），决定性的一句话也在同一页：<em>“小樽站与余市站之间运行的列车很少”</em>。
          </p>
          <p className={styles.bodyText}>
            再加上 Nikka 官方 FAQ 的另外两点。<em>“蒸馏所参观导览免费”</em>：不用预留门票钱。但<em>“请提前预约”</em>：参观时间是固定的。前往余市的列车班次很少，而蒸馏所参观又须按预约的固定时段，这正是导览团最能派上用场的情况，所以本节推荐下面两个行程，而不是自己买车票。如果自己去又没有预约，蒸馏所商店、Rita&apos;s Kitchen 和 Nikka 博物馆对所有游客开放，博物馆试饮吧收费；没有预约参观则不能进入生产区。蒸馏所 <strong>12 月 23 日至 1 月 7 日</strong>以及 <strong>6 月 11 日</strong>休馆（{SEASON} 重新核对），所以新年期间两个行程都去不了蒸馏所。第一个是有英语助理随行、坐火车和巴士的小团一日游；第二个是行程名称也包含海岸景点神威岬的巴士一日游，12 月到 2 月预订前，请先在产品页面确认冬季路线。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              余市与小樽步行一日游 →
            </KlookLink>
            <KlookLink href={klookFor(otaruShakotanYoichiCoachTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              神威岬＋余市巴士一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>跟团或坐火车</span>
          <h2 className={styles.sectionTitle}>参加行程更好，还是坐火车就行？</h2>
          <p className={styles.bodyText}>
            去小樽坐火车，加在小樽之后的行程才订巴士团。这不是个人偏好，而是从票价算出来的结论。
          </p>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>只去小樽就坐火车</p>
              <p className={styles.whoForDesc}>
                {JR_FARE}、{JR_FAST}，每小时好几班，不用预订，刷 IC 卡进站。运河、堺町通和寿司午餐都在步行范围内，没有需要导游才能去的地方，也没有巴士能帮你省下的时间。只逛小樽的行程，等于为用不上的巴士接送服务付费。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>行程有余市就参加导览团</p>
              <p className={styles.whoForDesc}>
                这才是真正需要跟团的情况。Nikka 要求提前预约，官方交通页面也提醒小樽和余市之间列车很少：前往余市的列车班次很少，而蒸馏所参观又须按预约的固定时段。导览团能同时解决这两个问题，巴士团还能加上坐公共交通更难到的地方。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>行程有雪地活动就订巴士团</p>
              <p className={styles.whoForDesc}>
                滑雪场或雪地乐园需要缆车票、租借和交通，行程一次就能订好这三样。没有带装备的游客，比自己一样一样安排省事；在 2 月，也能在以户外为主的小樽下午之前，加上一个室内或活动型的上午。手稻、Kiroro、留寿都各自一日游的比较，请看<Link href="/zh-cn/guides/attractions/sapporo-ski-day-trip">札幌滑雪一日游攻略</Link>。
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>不管哪一种，都要确认取消规定</p>
              <p className={styles.whoForDesc}>
                这段海岸的特点：按运营方规定，运河游船会因天气停航，2 月北海道的公路行程也可能一样。预订巴士团前，请确认运营方取消时和你自己取消时各是什么条件；两者通常不同，而且每个行程、每个日期都不一样，本页无法替你回答。
              </p>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            还有一样不是交通也不是行程的东西要准备：流量。运河游船看天气开航，小樽到余市的列车很少，而 2027 年雪灯之路的详细内容在撰写本页时还没公布，这些出行信息都要通过手机及时获取，而不是到柜台查询。{" "}
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              查看 Klook eSIM →
            </KlookLink>{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan">日本 eSIM 推荐指南</Link>比较了其他选择。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>周游券</span>
          <h2 className={styles.sectionTitle}>小樽一日游需要买铁路周游券吗？</h2>
          <p className={styles.bodyText}>
            不需要，两者费用相差很大，无需细算。往返票价是 <strong>¥1,600</strong>。相比之下，JR 北海道官方周游券价格（核对日期 {OWN}）：<strong>北海道铁路周游券</strong>连续 5 天 <strong>¥22,000</strong>、7 天 <strong>¥28,000</strong>、10 天 <strong>¥37,000</strong>（入境前购买），在车站购买贵 ¥1,000。三种都是连续使用的周游券，没有可自选日期的版本。
          </p>
          <p className={styles.bodyText}>
            周游券要到一整周的北海道行程才有意义，而且那时通常也不是北海道全域周游券最合适。JR 北海道的两种 4 天区域周游券都能在小樽使用：<strong>札幌–登别区域周游券</strong>（<strong>¥10,000</strong>）可在新千岁、札幌、小樽、登别使用；<strong>札幌–富良野区域周游券</strong>（<strong>¥11,000</strong>）可在新千岁、札幌、小樽、美瑛、富良野、旭川使用（内陆一日游请看<Link href="/guides/attractions/furano-biei-tour" hrefLang="en">札幌出发富良野与美瑛一日游（英文）</Link>，比较火车和巴士团）。以札幌为据点的一周，应该先比较这两种，因为这一周实际会坐的就是这些路段。<Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary">北海道 7 日行程</Link>按实际的 7 晚路线算过一次，<Link href="/guides/transport/jr-pass-guide" hrefLang="en">JR Pass 攻略（英文）</Link>也用同样方法计算全国版。小樽一天的话：买 {JR_FARE} 的车票，或直接刷 IC 卡。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看 JR 北海道周游券价格 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>冬季旅行的其他部分</span>
          <h2 className={styles.sectionTitle}>冬天的小樽一日游要搭配什么？</h2>
          <p className={styles.bodyText}>
            小樽是一天的行程，放在更长的旅行里效果最好。<Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">札幌 3 日行程（英文）</Link>把它排在第 2 天，在市区日和长时间巴士团之间；<Link href="/zh-cn/guides/attractions/hokkaido-winter-tours">北海道冬季一日游</Link>指南则把这一天和旭山动物园、美瑛青池亮灯行程以及雪地行程放在一起比较。如果你来北海道是为了雪，<Link href="/zh-cn/guides/attractions/niseko-ski-tours">二世谷滑雪指南</Link>介绍北海道的滑雪度假村，小樽则适合排在机场和滑雪场之间当作休息日。<Link href="/zh-cn/guides/attractions/japan-winter-itinerary">日本冬季行程</Link>介绍如何将北海道行程与本州路线衔接。旭山动物园的门票和冬季开放时间，请看<Link href="/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">旭山动物园一日游</Link>。
          </p>
          <p className={styles.bodyText}>
            如果你从东京出发、觉得北海道太远，本州也有看雪的一日游。<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en">高山与白川乡行程（英文）</Link>可以看雪中的老街，<Link href="/zh-cn/guides/attractions/jigokudani-snow-monkey-tour">地狱谷雪猴一日游</Link>是另一个冬季限定的行程。<Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">东京出发 GALA 汤泽滑雪一日游</Link>可以代替上面的札幌滑雪日；如果是亮灯的运河吸引你来，<Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en">东京灯饰（英文）</Link>介绍了东京的冬季灯饰。
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            JR 北海道的两种区域周游券都能在小樽使用：<Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={linkStyle}>札幌–登别区域周游券（英文）</Link>和<Link href="/zh-cn/guides/transport/sapporo-furano-area-pass" style={linkStyle}>札幌-富良野区域铁路周游券</Link>。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <Link href="/guides/attractions/otaru-aquarium-tickets" hrefLang="en" style={linkStyle}>小樽水族馆（英文）</Link>2026 年 11 月 24 日至 12 月 11 日休馆；12 月 12 日起开放时间 10:00–16:00（冬季成人 ¥1,300）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            札幌这一边，西区的<Link href="/guides/attractions/shiroi-koibito-park-tickets" hrefLang="en" style={linkStyle}>白色恋人公园（英文）</Link>成人 ¥1,200，开放时间 10:00–17:30。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            想在附近滑雪的话，<Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={linkStyle}>Kiroro（英文）</Link>一日缆车票 2026 年 12 月 12 日起成人 ¥9,200，在此之前为 ¥5,800。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="把小樽和其他景点安排在一起的一日游"
          intro="四个从札幌出发的行程，各自把小樽和只靠 ¥800 火车难以到达的地方安排在一起：余市蒸馏所、雪地乐园或滑雪场。如果只去小樽，这些都不必代替火车。"
          tours={[
            withKlookLocale(yoichiOtaruWalkingTour, LOCALE, { title: "札幌出发余市与小樽步行一日游", desc: "有英语助理随行的小团，坐火车和巴士：Nikka 余市蒸馏所、清酒酒厂与小樽运河游船，步行约 4 公里" }),
            withKlookLocale(otaruShakotanYoichiCoachTour, LOCALE, { title: "小樽、神威岬、岛武意海岸与余市蒸馏所巴士一日游", desc: "沿积丹半岛走一整天并加上余市蒸馏所，适合只逛小樽觉得一天不够时" }),
            withKlookLocale(sapporoKokusaiOtaruDayTour, LOCALE, { title: "札幌国际滑雪场滑雪或玩雪＋小樽观光一日游", desc: "含札幌往返交通的 10 小时行程，分为初学者和中高级等多种套餐" }),
            withKlookLocale(otaruSnowParkDayTour, LOCALE, { title: "小樽、白色恋人公园与雪地乐园一日游", desc: "把小樽运河和蒸汽时钟、白色恋人公园和玩雪安排在一起的北海道一日游" }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 日行程（冬季）：雪祭、小樽与滑雪（英文）" },
            { href: "/zh-cn/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日游 2026-27：手稻、喜乐乐、留寿都" },
            { href: "/guides/attractions/furano-biei-tour", title: "札幌出发富良野与美瑛一日游（2026）：冬季亮灯（英文）" },
            { href: "/zh-cn/guides/transport/hokkaido-rail-pass", title: "JR 北海道铁路周游券 2026：5 日 ¥22,000，价格与是否划算" },
            { href: "/zh-cn/guides/attractions/hokkaido-7-day-itinerary", title: "北海道7日游（2027）：每日路线与周游券算法" },
            { href: "/zh-cn/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭（2027）：2/4–11 三会场免费，该订什么" },
            { href: "/zh-cn/guides/attractions/japan-winter-itinerary", title: "日本冬季行程 12 天（2027）：每日安排" },
            { href: "/zh-cn/guides/attractions/niseko-ski-tours", title: "二世谷滑雪（2027）：接送、教练课与四大区域" },
            { href: "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "东京到GALA汤泽 2026-27：新干线时间、票价、开放日" },
            { href: "/zh-cn/guides/attractions/jigokudani-snow-monkey-tour", title: "地狱谷野猿公苑（2027）：东京出发一日游与交通" },
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "白川乡与高山一日游 2026：3 个出发地与票价（英文）" },
            { href: "/guides/attractions/tokyo-illumination-tours", title: "东京灯饰 2026：日期、时间与免费景点（英文）" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 攻略（2026）：价格、范围与是否划算（英文）" },
            { href: "/zh-cn/guides/esim/best-esim-japan", title: "日本eSIM推荐（2026）：流量卡方案比较与 Klook 日本 eSIM" },
            { href: "/guides/attractions", title: "日本其他景点 →（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>单程 {JR_FARE}，只需决定一件事</h2>
            <p className={styles.ctaBannerDesc}>
              火车不用预订。需要提前预订的是余市蒸馏所、滑雪场等周边行程，以及热门日期的运河游船。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看余市与小樽一日游 →
              </KlookLink>
              <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                查看运河游船 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
