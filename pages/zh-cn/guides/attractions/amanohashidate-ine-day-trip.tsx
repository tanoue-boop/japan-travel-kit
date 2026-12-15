import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import Stay22Map from "../../../../components/Stay22Map";
import { STAY22_KYOTO_MAPS } from "../../../../lib/stay22";
import {
  amanohashidateAnswerCards,
  amanohashidateIneBayScenicTour,
  amanohashidateIneChionjiTour,
  amanohashidateIneFullDayTour,
  amanohashidateIneMiyamaKyotoTour,
  amanohashidateIneMiyamaTour,
  amanohashidateIneTwoDayPass,
  amanohashidateTripPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Simplified Chinese edition of /guides/attractions/amanohashidate-ine-day-trip, added 2026-12-04
// (task jtk-20261204-TR03). Mirrors the English page section by section: quick answer, same-day
// cards, tour vs DIY table, hour-by-hour plan, worth it, tour comparison, one day, getting there
// (with the Kyoto vs Osaka table and the 2-day pass), official fares, season, rain and children,
// booking and cancellation, trip prep, FAQ (5 in FAQPage + 7 under "More questions"), tour picks,
// related guides and the closing banner. Every figure, date and source is the English page's;
// nothing first-hand. Title terms: 天桥立 / 伊根舟屋 / 一日游 as used in Singapore / Malaysia
// results (livejapan.com/zh-cn tour listings, bring-you.info zh-hans "伊根舟屋+天桥立一日旅行团",
// pelago.com/zh "天桥立、伊根舟屋和知恩寺一日游", enjoy-osaka-kyoto-kobe.com zh-Hans). No Klook ad
// id: the spare list was empty on 4 Dec 2026, so links keep aid=119070.
// Re-read 15 Dec 2026 (task jtk-20261215-R05), no fare changed; added the getting-there comparison
// table (Kyoto → Amanohashidate, conclusion first) and the winter table, mirrored from the English page.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/amanohashidate-ine-day-trip";
const TITLE = "天桥立、伊根舟屋一日游 2026：京都出发跟团与自由行比较";
const H1 = "天桥立与伊根舟屋一日游（2026）：京都出发跟团与自由行比较、列车票价";
const DESC =
  "从京都搭特急“桥立号”到天桥立 2 小时 14 分（单程 ¥4,790、往返 ¥9,580），高速巴士 ¥3,400–3,900；含伊根舟屋的一日游需 9–11 小时。";

const OWN = dateLabel("2026-11-06", LOCALE);
const NOW = dateLabel("2026-12-15", LOCALE);
const LAST_CHECKED = "2026-12-15";
const RAIL_ONE_WAY = "¥4,790";
const RAIL_RETURN = "¥9,580";

const FULL_DAY_URL = klookFor(amanohashidateIneFullDayTour.url, LOCALE);
const INE_BAY_URL = klookFor(amanohashidateIneBayScenicTour.url, LOCALE);
const CHIONJI_URL = klookFor(amanohashidateIneChionjiTour.url, LOCALE);
const MIYAMA_URL = klookFor(amanohashidateIneMiyamaTour.url, LOCALE);
const MIYAMA_KYOTO_URL = klookFor(amanohashidateIneMiyamaKyotoTour.url, LOCALE);
const TWO_DAY_PASS_URL = klookFor(amanohashidateIneTwoDayPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** R05 (15 Dec 2026): Kyoto → Amanohashidate, one adult one way, conclusion first. */
const getThereRows = [
  {
    way: "结论：搭特急“桥立号”（想顺便去伊根就参加一日游）",
    time: "2 小时 14 分",
    fare: "¥4,790",
    changes: "0",
    ine: "火车只到天桥立；去伊根还要乘巴士约 1 小时",
  },
  {
    way: "特急“桥立号”，京都 → 天桥立",
    time: "2 小时 14 分",
    fare: "指定席 ¥4,790（儿童 ¥2,400）",
    changes: "无",
    ine: "公共巴士 ¥400（约 1 小时），或观光急行巴士 ¥1,200（运行至 2026 年 12 月 20 日）",
  },
  {
    way: "丹海高速巴士，京都站（C2 乘车处）→ 天桥立站",
    time: "2 小时 5 分（07:20 → 09:25）",
    fare: "¥3,400～¥3,900，因日期而异（儿童 ¥1,800）",
    changes: "无",
    ine: "从天桥立站乘同样的巴士",
  },
  {
    way: "特急“舞鹤号”，在西舞鹤换乘",
    time: "3 小时 1 分",
    fare: "¥3,860（儿童 ¥1,930）",
    changes: "1",
    ine: "从天桥立站乘同样的巴士",
  },
  {
    way: "特急“城崎号”，在福知山和宫津换乘",
    time: "2 小时 53 分",
    fare: "¥3,840（儿童 ¥1,920）",
    changes: "2",
    ine: "从天桥立站乘同样的巴士",
  },
  {
    way: "天桥立与伊根一日游",
    time: "9～11 小时，京都往返",
    fare: "团费见所选日期的商品页",
    changes: "无",
    ine: "可以：伊根舟屋，多数套餐还含伊根湾游览船",
  },
];

/** R05: what runs in winter, from the operators' pages. */
const winterRows = [
  {
    place: "结论：三处冬季都照常运营",
    hours: "观景台请在 16:00 前游览，游览船末班 16:00",
    price: "一个观景台 + 游览船，成人 ¥2,000～¥2,200",
    off: "避开 2026 年 12 月 15～18 日",
  },
  {
    place: "天桥立 View Land（吊椅和单轨列车）",
    hours: "11 月 16 日至 2 月 15 日 9:00～16:30；吊椅上行末班 16:30，单轨列车上行末班 16:20",
    price: "成人 ¥1,000，小学生 ¥500（含上山交通）",
    off: "2026 年 12 月 15～17 日闭园；12 月 14 日和 18 日吊椅全天停运（仅单轨列车运行）；1 月 20 日 15:00 至 1 月 21 日 11:00、2 月 17 日 15:00 至 2 月 18 日 11:00 吊椅停运",
  },
  {
    place: "笠松公园缆车与吊椅",
    hours: "缆车 12 月和 1 月 9:00～17:00，2 月至 17:30，每 15 分钟一班。吊椅 10:00～16:00，12 月 1 日至 1 月 5 日每天运行，之后到 2 月底仅周末和节假日运行",
    price: "往返成人 ¥800，儿童 ¥400（同一张票可乘缆车或吊椅）",
    off: "2026 年 12 月 18 日全园闭园（缆车、吊椅和成相寺巴士）",
  },
  {
    place: "伊根湾游览船",
    hours: "9:00～16:00，每 30 分钟一班，约 25 分钟，每天运营",
    price: "成人 ¥1,200，6～12 岁 ¥600",
    off: "风浪大时可能停航",
  },
];

const tourRows = [
  {
    url: FULL_DAY_URL,
    name: "京都出发天桥立与伊根舟屋一日游",
    from: "多个城市出发，结账时选择出发时间",
    time: "商品页标示 07:30～18:30",
    stops: "智恩寺、天桥立缆车、伊根舟屋",
    tickets: "缆车或单轨列车、伊根游览船需另付费，套餐包含的除外",
    lunch: "不含午餐，可在自由活动时间自行用餐",
  },
  {
    url: INE_BAY_URL,
    name: "天桥立、伊根舟屋与伊根湾一日游",
    from: "大阪或京都，可以在一个城市上车、在另一个城市下车",
    time: "10～11 小时",
    stops: "天桥立、伊根舟屋、伊根湾游览船",
    tickets: "其中一个套餐包含两种门票，另一个需向导游购买",
    lunch: "未标示包含",
  },
  {
    url: CHIONJI_URL,
    name: "含智恩寺的海之京都一日游",
    from: "大阪或京都",
    time: "10.5 小时",
    stops: "天桥立、伊根舟屋、伊根湾游览船、智恩寺；可选 Tango Sea Train（丹后铁道观光列车）",
    tickets: "因方案而异；如缆车和吊椅都停运，退还缆车费用",
    lunch: "部分方案含当地特色餐",
  },
  {
    url: MIYAMA_URL,
    name: "含美山茅草屋之里",
    from: "大阪或京都",
    time: "9～10 小时",
    stops: "天桥立、伊根舟屋、美山",
    tickets: "请查看所选日期的商品页",
    lunch: "请查看所选日期的商品页",
  },
  {
    url: MIYAMA_KYOTO_URL,
    name: "含美山，京都出发",
    from: "商品页标示京都出发",
    time: "10 小时",
    stops: "天桥立、伊根舟屋、美山",
    tickets: "请查看所选日期的商品页",
    lunch: "请查看所选日期的商品页",
  },
];

const officialRows = [
  {
    stop: "伊根湾游览船",
    price: "成人 ¥1,200，6～12 岁 ¥600；每名成人可免费带一名 6 岁以下儿童",
    hours: "9:00～16:00，每个整点和半点开船，全年运营；约 25 分钟",
    note: "在日出（Hide）码头上船。风速达 10 m/s、浪高达 0.8 m 或能见度低于 300 m 时可能停航",
    source: "tankai.jp",
  },
  {
    stop: "笠松公园缆车与吊椅",
    price: "往返成人 ¥800，儿童 ¥400",
    hours: "缆车 3 月至 10 月 9:00～18:00，11 月和 2 月至 17:30，12 月和 1 月至 17:00。吊椅 3 月至 11 月 9:00～16:00",
    note: "1 月 6 日至 2 月底，吊椅仅在周末和节假日运行，10:00～16:00。缆车单程约 4 分钟",
    source: "tankai.jp",
  },
  {
    stop: "天桥立 View Land（天桥立ビューランド）",
    price: "成人 ¥1,000，小学生 ¥500",
    hours: "10 月 1 日至 11 月 15 日：9:00 开放，17:00 停止售票，开放至 17:30。11 月 16 日至 2 月 15 日：9:00～16:30。无固定闭园日",
    note: "从天桥立站步行约 7 分钟。2026 年 12 月 15～17 日闭园；12 月 14 日和 18 日吊椅停运，仅单轨列车运行",
    source: "viewland.jp",
  },
];

const routeRows = [
  {
    route: "推荐：京都站 → 天桥立，特急“桥立号”",
    time: "2 小时 14 分，无需换乘",
    fare: "成人 ¥4,790，儿童 ¥2,400，指定席（参考示例）",
    source: "uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "京都站 → 天桥立，丹海高速巴士",
    time: "2 小时 5 分（07:20 → 09:25）；每天往返 6 班",
    fare: "成人 ¥3,400～¥3,900（因日期而异），儿童 ¥1,800",
    source: "tankai.jp",
    checked: NOW,
  },
  {
    route: "天桥立站 → 伊根，观光急行巴士（2026 年 10 月 1 日至 12 月 20 日）",
    time: "09:50、10:50、12:50 发车（39 分钟后到日出码头）；伊根回程 12:30、14:30、15:50",
    fare: "单程 ¥1,200（儿童半价）；这条巴士的一日券 ¥1,500",
    source: "uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "天桥立站 → 伊根，丹海公共巴士",
    time: "约 1 小时；乘坐开往蒲入或伊根邮便局前的班次",
    fare: "到伊根湾 / 日出 ¥400（两个票价区，各 ¥200）",
    source: "tankai.jp、uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "京都 → 伊根，乘火车和巴士全程",
    time: "约 3 小时（从大阪约 3.5 小时）",
    fare: "以上各段票价之和",
    source: "ine-kankou.jp",
    checked: NOW,
  },
];

const tourVsSelfRows = [
  {
    item: "推荐",
    tour: "最适合只有一天的人：两个地方加游览船，不用自己看时刻表",
    bus: "自由行中最便宜，仅限观光急行巴士运行的 2026 年 12 月 20 日前",
    train: "自由行中最灵活；适合在当地住一晚",
  },
  {
    item: "京都 → 伊根",
    tour: "全程一辆旅游大巴，途中游览天桥立",
    bus: "高速巴士 2 小时 5 分，再转 09:50 或 10:50 的观光急行巴士",
    train: "特急 2 小时 14 分，再乘公共巴士约 1 小时；合计约 3 小时",
  },
  {
    item: "全程所需时间",
    tour: "商品页标示 9～11 小时（伊根湾一日游为 07:30 至约 17:30）",
    bus: "07:20 出发，18:30 或 19:20 回到京都站",
    train: "取决于所选列车班次；其中约 6 小时为交通时间",
  },
  {
    item: "交通费（成人往返）",
    tour: "已含在团费中，请查看所选日期的商品页",
    bus: "¥8,300～¥9,300（巴士单程 ¥3,400～¥3,900 × 2 + 观光急行巴士一日券 ¥1,500）",
    train: "¥10,380：火车 ¥9,580（单程 ¥4,790）+ 往返伊根的公共巴士 ¥800",
  },
  {
    item: "单程换乘次数",
    tour: "无",
    bus: "1 次（天桥立站）",
    train: "1 次（天桥立站）",
  },
  {
    item: "伊根湾游览船（¥1,200）",
    tour: "部分套餐包含，其他套餐需加购",
    bus: "在日出码头现场购票",
    train: "在日出码头现场购票",
  },
];

const dayPlanRows = [
  {
    time: "全天",
    self: "07:20～18:30，从京都站出发，乘高速巴士和观光急行巴士",
    tour: "京都站 07:30 至约 17:30（道顿堀约 18:30）",
  },
  {
    time: "07:20",
    self: "高速巴士从京都站（C2 乘车处）发车",
    tour: "07:30 出发",
  },
  {
    time: "09:25",
    self: "抵达天桥立站。步行约 7 分钟到 View Land，约 5 分钟到智恩寺",
    tour: "旅游大巴开往天桥立",
  },
  {
    time: "10:50",
    self: "乘观光急行巴士前往伊根（另有 09:50 和 12:50 的班次）",
    tour: "游览天桥立",
  },
  {
    time: "中午",
    self: "伊根：舟屋、午餐，在日出码头乘 25 分钟的伊根湾游览船（每 30 分钟一班，末班 16:00）",
    tour: "伊根舟屋；13:30 左右乘伊根湾游览船",
  },
  {
    time: "14:30",
    self: "乘观光急行巴士从伊根返回（末班 15:50）",
    tour: "旅游大巴返程",
  },
  {
    time: "16:20",
    self: "高速巴士从天桥立站发车，18:30 抵达京都站（下一班 17:10 → 19:20）",
    tour: "约 17:30 抵达京都站",
  },
];

const fromCityRows = [
  {
    item: "推荐",
    kyoto: "交通更便利：有直达列车和 07:20 发车的巴士",
    osaka: "搭火车或参加一日游；首班巴士到得太晚，来不及去伊根",
  },
  {
    item: "特急列车",
    kyoto: "“桥立号”，2 小时 14 分，无需换乘，¥4,790",
    osaka: "特急“鹳号”（こうのとり, Kounotori）转“桥立号”，2 小时 28 分，在福知山换乘，¥5,680",
  },
  {
    item: "高速巴士",
    kyoto: "2 小时 5 分；07:20 → 09:25；¥3,400～¥3,900",
    osaka: "09:30 从阪急三番街发车 → 12:18；回程末班 16:45；¥3,400～¥3,900",
  },
  {
    item: "乘火车和巴士到伊根",
    kyoto: "约 3 小时",
    osaka: "约 3 小时 30 分",
  },
  {
    item: "一日游",
    kyoto: "有京都出发的商品",
    osaka: "有大阪出发的商品；伊根湾一日游可以在一个城市上车、在另一个城市下车",
  },
];

const SOURCES = [
  "https://www.uminokyoto.jp/feature/detail.php?spid=85",
  "https://www.tankai.jp/highwaybus/kyotoline/",
  "https://www.tankai.jp/highwaybus/osakaline/",
  "https://www.uminokyoto.jp/news/detail.php?nid=1247",
  "https://www.tankai.jp/routebus/timetable/",
  "https://www.tankai.jp/trip/ineboat/",
  "https://www.ine-kankou.jp/access",
];

/** R05: the winter table's sources. */
const WINTER_SOURCES = [
  "https://www.viewland.jp/lift_mono/",
  "https://www.amanohashidate.jp/spot/viewland/",
  "https://www.tankai.jp/trip/cable/",
  "https://www.amanohashidate.jp/blog/20261201in/",
  "https://www.tankai.jp/trip/ineboat/",
];
const ROUTEBUS_SOURCE = "https://www.tankai.jp/routebus/";
const CRAB_SOURCE = "https://www.uminokyoto.jp/feature/detail.php?spid=29";

/** The five questions in FAQPage. The rest stay on the page under "More questions". */
const faqItems: FaqItem[] = [
  {
    q: "从京都怎么去天桥立？",
    a: `从京都站搭特急“桥立号”（はしだて）：2 小时 14 分，无需换乘；按区域旅游网站的参考示例，指定席单程 ¥4,790。丹海高速巴士更便宜，速度也差不多：从京都站到天桥立站 2 小时 5 分，票价 ¥3,400～¥3,900（因日期而异），每天往返 6 班；首班 07:20 发车，09:25 抵达。换乘 1～2 次的特急更便宜，约 3 小时，¥3,840～¥3,860。从天桥立到伊根，乘丹海公共巴士还要约 1 小时（¥400），所以想一天游览两地，参加天桥立与伊根一日游更省事。${NOW} 核实。`,
  },
  {
    q: "天桥立和伊根可以一天游览完吗？",
    a: `可以。一日游从京都或大阪出发，9～11 小时游览两地，并包含伊根湾游览船。从京都自由行，乘火车和巴士单程约 3 小时。2026 年 12 月 20 日前，观光急行巴士从天桥立站开往伊根，09:50、10:50 和 12:50 发车，伊根回程 12:30、14:30 和 15:50（单程 ¥1,200），所以搭京都 07:20 的高速巴士去、16:20 的巴士回，可以安排完整的一天。伊根游览船末班是 16:00。${NOW} 核实。`,
  },
  {
    q: "天桥立一日游值得参加吗？",
    a: `如果只有一天，值得，因为最难安排的是伊根：那里没有铁路，自由行的话，一整天都要围绕几班巴士来安排。一日游 9～11 小时游览天桥立、伊根舟屋，通常还包含伊根湾游览船，全程不用换乘；团费随日期变化，请查看商品页。自由行乘巴士的交通费约 ¥8,300～¥9,300，另加 ¥1,200 的游览船，适合想在任一地方多待一些时间，或打算在当地住一晚的人。`,
  },
  {
    q: "伊根游览船要坐多久？",
    a: `绕伊根湾一圈约 25 分钟。游览船从日出码头出发，9:00～16:00 每个整点和半点开船，全年运营；成人 ¥1,200，6～12 岁 ¥600，每名成人可免费带一名 6 岁以下儿童。个人游客不需要提前预约。风速达 10 m/s、浪高达 0.8 m 或能见度低于 300 m 时可能停航。${NOW} 核实。`,
  },
  {
    q: "冬天的天桥立有哪些地方开放？",
    a: `两处观景台和伊根游览船都照常开放，只是时间缩短。11 月 16 日至 2 月 15 日，View Land 9:00～16:30 开放（¥1,000）。笠松公园缆车 12 月和 1 月 9:00～17:00 运行（往返 ¥800）；吊椅 10:00～16:00 运行至 1 月 5 日，之后到 2 月底仅在周末和节假日运行。伊根湾游览船每天 9:00～16:00 每 30 分钟一班（¥1,200）。请避开 2026 年 12 月 15～18 日：View Land 12 月 15～17 日闭园，笠松公园 12 月 18 日闭园。开往伊根的观光急行巴士于 2026 年 12 月 20 日结束运行，之后自由行前往伊根要乘公共巴士（¥400）。${NOW} 核实。`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "从京都去天桥立一日游值得吗？",
    a: `值得，前提是把伊根也纳入行程，并能接受较长的一日游时间。天桥立本身是一条长 3.6 公里、长满松树的沙洲，根据 JR 西日本的数据，沙洲上有 5,000 多棵松树。再加上伊根约 230 座舟屋，你能看到京都府里京都市区没有的一面。需要考虑的是较长的往返时间：特急单程 2 小时 14 分，或一日游 9～11 小时。如果在京都只有两天，请留在市区。如果有三天或更多，天桥立与伊根很适合安排在预留的那一天。${OWN} 查阅。`,
  },
  {
    q: "从天桥立怎么去伊根？",
    a: `2026 年 12 月 20 日前，可以乘观光急行巴士，从天桥立站 09:50、10:50 或 12:50 发车（单程 ¥1,200，或这条巴士的一日券 ¥1,500）。全年都可以乘丹海公共巴士，选开往蒲入或伊根邮便局前的班次；按区域旅游网站和丹海时刻表，约 1 小时；按丹海的分区封顶票价，到伊根湾 / 日出 ¥400。回程的观光急行巴士从伊根 12:30、14:30 和 15:50 发车。${NOW} 核实。`,
  },
  {
    q: "什么时候去天桥立最好？",
    a: `没有哪个月份是最好的。JR 西日本介绍的是春天的樱花、夏天的青松、秋天的红叶和冬天的雪景。实际要注意的是冬季开放时间。缆车全年运行，但 12 月和 1 月每日运营至 17:00；11 月 16 日至 2 月 15 日，View Land 16:30 关闭；1 月 6 日至 2 月底，笠松公园的吊椅仅在周末和节假日运行。按区域旅游网站，冬天也是京都海岸的螃蟹季，从 11 月 6 日到 3 月 20 日左右。降雪无法提前确定，所以冬天去是为了清静和螃蟹，而不是为了一定能看到雪景。${NOW} 核实。`,
  },
  {
    q: "下雨天会怎么样？",
    a: `大部分行程照常进行，只是从观景台能看到的景色少一些。官方公布的伊根游览船停航条件不包括单纯下雨：条件是风速达 10 m/s、浪高达 0.8 m 或能见度低于 300 m。笠松公园的吊椅可能因天气或检修停运，View Land 的吊椅也有另行公布的停运安排。各一日游商品页的退款规定不同。其中一个写明，如运营方因极端天气取消，可以改期或全额退款；另一个则写明部分取消的行程不予退款。请看清你所预订商品页上的说明。`,
  },
  {
    q: "可以带孩子参加这个一日游吗？",
    a: `可以，但需要重点考虑全天行程的时长。预计 9～11 小时，其中很多时间在旅游大巴上。游览船 6～12 岁 ¥600，每名成人可免费带一名 6 岁以下儿童；缆车儿童往返 ¥400。View Land 小学生 ¥500，并有摩天轮，带孩子去这个观景台更轻松。请先确认所选一日游线路的儿童收费规定：京都出发天桥立与伊根舟屋一日游的商品页写明 0～2 岁不占座位免费，2 岁起按成人价收费。`,
  },
  {
    q: "这些一日游的取消规定是什么？",
    a: `各商品页显示，因一日游线路而异，在活动日期前 24 小时或 48 小时通知可以免费取消。部分美山线路的商品要求 48 小时。迟到或未按时到场不予退款；至少有一个京都出发的商品，如报名人数未达到最低成团人数 10 人，行程将取消，并提供改期或退款。以上为各一日游线路适用的预订条款，${OWN} 查阅，付款前请看清所选日期显示的条款。`,
  },
  {
    q: "关西广域铁路周游券（Kansai WIDE Area Pass）可以去天桥立吗？",
    a: `JR 西日本把天桥立列为这张周游券（5 天 ¥12,000）的目的地之一；2026 年 12 月 3 日核实的周游券地图上，从福知山和西舞鹤到天桥立的京都丹后铁道在适用范围内。前往伊根的公共巴士需另付车费。`,
  },
];

const ANSWER_CARDS_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "京都站周边酒店",
    kind: "酒店",
    ctaLabel: "在 Klook 查看京都站酒店 →",
    why: "07:20 的高速巴士和特急列车都从京都站出发，伊根湾一日游商品页标示约 17:30 回到这里，所以前一晚最好入住步行即可到达京都站的酒店。",
  },
  {
    label: "Klook 日本 eSIM",
    kind: "eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "自由行的话，一整天要靠伊根发车的三班巴士；参加一日游，则要在集合地点找到旅游大巴。无论哪种方式，都需要通过手机查询相关信息。",
  },
];
const answerCards: KlookSameDayCard[] = amanohashidateAnswerCards.map((card, i) =>
  withKlookLocale(card, LOCALE, ANSWER_CARDS_ZH[i] ?? {}),
);

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都站周边酒店",
    ctaLabel: "查看京都站酒店 →",
    why: "商品页上的一日游约 7:30 出发，火车和高速巴士也从这里出发，所以前一晚住在哪里，决定了你要多早起床。",
  },
  {
    label: "东京 → 京都新干线车票",
    ctaLabel: "查看东京 → 京都车票 →",
    why: "一日游当天出发早，约 17:30～18:30 回到市区，所以从东京过来要提前一天抵达。",
  },
  {
    label: "JR HARUKA 机场特急车票",
    ctaLabel: "查看 HARUKA 车票 →",
    why: "如果从关西机场入境，这是在一日游前一晚直达京都站一带的方式。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "7:30 就要集合，请提前确认集合地点；自由行的话，前往伊根的巴士时刻表也需要随时在手机上打开查看。",
  },
];
const tripPrepItems: KlookTripPrepItem[] = amanohashidateTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
    title: "京都出发天桥立与伊根舟屋一日游",
    desc: "拼团旅游大巴一日游，游览智恩寺、乘天桥立缆车，并在伊根舟屋一带自由活动；商品页标示 07:30～18:30，伊根游览船为加购项目",
  }),
  withKlookLocale(amanohashidateIneBayScenicTour, LOCALE, {
    title: "天桥立、伊根舟屋与伊根湾一日游",
    desc: "大阪或京都出发，可以在一个城市上车、在另一个城市下车；其中一个套餐包含缆车和伊根湾游览船门票",
  }),
  withKlookLocale(amanohashidateIneChionjiTour, LOCALE, {
    title: "海之京都一日游：天桥立、伊根与智恩寺",
    desc: "从大阪或京都出发的 10.5 小时行程，含伊根湾游览船和智恩寺，可选乘 Tango Sea Train（丹后铁道观光列车），部分方案含当地特色餐",
  }),
  withKlookLocale(amanohashidateIneMiyamaTour, LOCALE, {
    title: "天桥立、伊根舟屋与美山茅草屋之里一日游",
    desc: "9～10 小时游览三处：天桥立沙洲、伊根舟屋和美山茅草屋之里，大阪或京都出发",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "天桥立与伊根舟屋一日游" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnAmanohashidateIneDayTripPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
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
          <p className={styles.eyebrow}>更新于 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            日本海边的一条松树沙洲，和一片排满舟屋的海湾。这趟行程最难安排的是最后一小时的交通，因此本攻略重点介绍这一段路线。
          </p>
          <div className={styles.heroBadges}>
            {["官方票价与时间，标明核实日期", "跟团与火车比较表", "附具体时间的一日游行程表", "京都或大阪出发"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>从京都去天桥立，请在京都站搭特急“桥立号”（はしだて）：2 小时 14 分，无需换乘，指定席单程 {RAIL_ONE_WAY}（往返 {RAIL_RETURN}）。</strong>丹海（Tankai）高速巴士 2 小时 5 分，<strong>¥3,400～¥3,900</strong>；从天桥立到伊根，乘公共巴士还要约 1 小时（<strong>¥400</strong>）。如果想从京都出发，一天内同时游览天桥立和伊根舟屋，天桥立与伊根一日游 <strong>9～11 小时</strong>就能走完两地，全程不用换乘（海之京都与丹海，最近核实日期：{LAST_CHECKED}）。
            </p>
            <p className={styles.verdictText}>
              自由行的交通费，乘高速巴士和观光急行巴士约 ¥8,300～¥9,300，乘火车和公共巴士约 ¥10,380，另加 25 分钟的伊根湾游览船（<strong>¥1,200</strong>）。冬季两处观景台和游览船都照常开放，只是时间缩短；开往伊根的观光急行巴士于 2026 年 12 月 20 日结束运行。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                天桥立与伊根一日游 →
              </KlookLink>
              <KlookLink href={INE_BAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                含游览船门票的一日游 →
              </KlookLink>
            </div>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>京都出发的火车</p>
                <p className={styles.verdictStatValue}>2 小时 14 分到天桥立</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>一日游时长</p>
                <p className={styles.verdictStatValue}>京都或大阪出发 9～11 小时</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>伊根湾游览船</p>
                <p className={styles.verdictStatValue}>¥1,200，约 25 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>自由行从京都到伊根</p>
                <p className={styles.verdictStatValue}>单程约 3 小时</p>
              </div>
            </div>
          </div>
        </div>

        {/* R05 (15 Dec 2026): "amanohashidate from kyoto" answered first, with every way there in one table. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>从京都怎么去天桥立？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            从京都站搭特急“桥立号”：2 小时 14 分，无需换乘，单程 ¥4,790。丹海高速巴士更便宜，¥3,400～¥3,900，需 2 小时 5 分；但只有参加天桥立与伊根一日游，才不用再乘约 1 小时的当地巴士就能到达伊根舟屋。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["京都 → 天桥立", "所需时间", "成人单程票价", "换乘次数", "能到伊根吗？"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {getThereRows.map((row, i) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.way}</strong> : row.way}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.time}</strong> : row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.fare}</strong> : row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.changes}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.ine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。官方来源：
            {[SOURCES[0], SOURCES[1], ROUTEBUS_SOURCE, SOURCES[3]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
            火车票价是区域旅游网站的指定席参考示例。高速巴士票价按日期日历分档，最高一档适用于 12 月 25 日至 1 月 5 日。一日游时长是 {OWN} 查阅的 Klook 商品页内容。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              京都出发天桥立与伊根一日游 →
            </KlookLink>
            <KlookLink href={MIYAMA_KYOTO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              含美山茅草屋之里 →
            </KlookLink>
          </div>
          <KlookSameDayCards heading="天桥立一日游前后的预订" cards={answerCards} />
          <Stay22Map address={STAY22_KYOTO_MAPS["Kyoto Station"]} label="京都站" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>跟团与火车</span>
          <h2 className={styles.sectionTitle}>天桥立一日游值得参加，还是自己搭火车？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只有一天的话，请预订一日游：这是不用换乘、不用看巴士时刻表，就能游览天桥立、伊根舟屋并乘伊根湾游览船的唯一方式。自由行乘巴士的交通费约 ¥8,300～¥9,300，适合节奏较慢的一天，或在当地住一晚。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "一日游", "自由行：高速巴士 + 观光急行巴士", "自由行：特急列车 + 公共巴士"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourVsSelfRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.tour}</strong> : row.tour}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bus}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.train}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。官方来源：
            {SOURCES.slice(0, 2).concat(SOURCES[3], SOURCES[5]).map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
            一日游的时长和包含项目是 {OWN} 查阅的 Klook 商品页内容；所选日期的价格请看商品页。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看天桥立一日游 →
            </KlookLink>
            <KlookLink href={INE_BAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              含伊根湾游览船的一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程</span>
          <h2 className={styles.sectionTitle}>天桥立与伊根的一日行程怎么安排？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            自由行的话，从京都站乘 07:20 的高速巴士出发，18:30 回到京都站；一日游大约从 07:30 到 17:30。2026 年 12 月 20 日前，有开往伊根的观光急行巴士，不开车也能自己游览一天。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["时间", "自由行（至 2026 年 12 月 20 日）", "伊根湾一日游（商品页）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dayPlanRows.map((row, i) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.time}</strong> : row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.self}</strong> : row.self}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tour}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。巴士时间来自{" "}
            <a href={SOURCES[1]} target="_blank" rel="noopener noreferrer">tankai.jp</a>（时刻表于 2026 年 10 月 1 日修订）和
            <a href={SOURCES[3]} target="_blank" rel="noopener noreferrer">海之京都 DMO 公告</a>；游览船来自{" "}
            <a href={SOURCES[5]} target="_blank" rel="noopener noreferrer">tankai.jp</a>。一日游一栏是 {OWN} 查阅的伊根湾一日游商品页内容。12 月 20 日以后，请乘公共巴士前往伊根，并在丹海时刻表上确认平日和节假日的时间。
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概览</span>
          <h2 className={styles.sectionTitle}>从京都去天桥立一日游值得吗？</h2>
          <p className={styles.bodyText}>
            值得，前提是你有一天空闲，并把伊根一起安排进去。按 JR 西日本的数据，天桥立是一条长约 <strong>3.6 公里</strong>、有 <strong>5,000 多棵松树</strong>的沙洲，伊根湾沿岸约有 <strong>230 座舟屋</strong>。这两处景点的景观都与京都市区截然不同，这正是值得前往的原因。
          </p>
          <p className={styles.bodyText}>
            需要考虑的是往返路程较长。如果在京都只有两天，请按{" "}
            <Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en">京都两日游行程（英文）</Link>留在市区。如果有三天或更多，在{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en">京都三日游行程（英文）</Link>中空出来的那一天，可以用这里代替奈良或宇治。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较一日游</span>
          <h2 className={styles.sectionTitle}>天桥立与伊根一日游应该订哪一个？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果想体验经典的一日游路线，先看京都出发天桥立与伊根舟屋一日游；想提前把门票安排好，或需要在另一个城市结束行程，选伊根湾一日游。只有当美山茅草屋之里对你来说比在伊根的时间更重要时，才选含美山的行程。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["一日游", "出发地", "时长", "游览地点", "缆车与游览船", "午餐", "查阅日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tickets}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.lunch}</td>
                      <td style={{ fontSize: "0.82rem" }}>{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            这些内容取自搜索结果中显示的商品页，所以并非每一项都有，套餐也因日期而异。请查看所选日期的商品页：上面有当前价格、集合地点和你的套餐包含的项目。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              京都出发天桥立与伊根一日游 →
            </KlookLink>
            <KlookLink href={CHIONJI_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              含智恩寺的一日游 →
            </KlookLink>
            <KlookLink href={MIYAMA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              含美山的一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一天的安排</span>
          <h2 className={styles.sectionTitle}>天桥立和伊根可以一天游览完吗？</h2>
          <p className={styles.bodyText}>
            可以，这些一日游就是为此安排的。伊根湾一日游的商品页标示 7:30 出发，13:30 左右乘游览船，约 17:30 回到京都站，或约 18:30 回到道顿堀。自由行的话，从京都单程约 3 小时，一天中约 6 小时在路上；上面的行程表列出了各班巴士怎么衔接。
          </p>
          <p className={styles.bodyText}>
            三个时间决定了这一天的安排：伊根游览船末班 <strong>16:00</strong>、笠松公园吊椅 <strong>16:00</strong> 结束运营、View Land <strong>17:00</strong> 停止售票（11 月 16 日起 <strong>16:30</strong> 关闭）。参加一日游的话，上述时间均由旅行团统一安排。自由行的话，请从这几个时间倒推安排一天的行程。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>从天桥立怎么去伊根？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            从天桥立站乘丹海公共巴士：约 1 小时，到伊根湾 / 日出 ¥400。前往天桥立的交通较为便利，难点在于如何前往伊根。那里没有铁路，所以要按伊根观光协会的建议，乘观光急行巴士（运行至 2026 年 12 月 20 日），或乘开往<strong>蒲入</strong>或<strong>伊根邮便局前</strong>的公共巴士。如果使用铁路周游券，{" "}
            <Link href="/zh-cn/guides/transport/kansai-wide-area-pass" style={linkStyle}>关西广域铁路周游券 Kansai WIDE Area Pass</Link>
            （5 天 ¥12,000）把天桥立列为目的地之一，JR 西日本的周游券地图上，通往天桥立的京都丹后铁道也在适用范围内。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["路线", "所需时间", "票价", "来源"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}，{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。官方来源：
            {[SOURCES[0], SOURCES[1], SOURCES[3], SOURCES[4], ROUTEBUS_SOURCE, SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            从京都还是从大阪去天桥立更方便？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            从京都。京都有直达的特急列车和 07:20 的高速巴士；从大阪搭火车要在福知山换乘，首班高速巴士 12:18 才到天桥立，来不及再去伊根。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "京都出发", "大阪出发"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fromCityRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.kyoto}</strong> : row.kyoto}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.osaka}</strong> : row.osaka}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。官方来源：
            {[SOURCES[0], SOURCES[1], SOURCES[2], SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
            一日游的出发城市是 {OWN} 查阅的 Klook 商品页内容。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            如果你想在旅游大巴离开后继续停留，或在当地住一晚，自由行更合适。Klook 上的两日通票适合这类自由行安排：包含天桥立观光船、笠松公园和 View Land 两处观景台、伊根湾游览船以及当地巴士。从商品页面来看，不包含从京都出发的火车票。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TWO_DAY_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              天桥立与伊根两日通票 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            火车票价是区域旅游网站的参考示例，网站说明仅供参考。天桥立站与伊根之间的公共巴士，本攻略按约 1 小时计算，这是区域旅游网站和丹海当前时刻表上的时间。
          </p>
        </section>

        <BookingEsimCard lead="正在计划天桥立之行？出发前先准备好上网。" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价与时间</span>
          <h2 className={styles.sectionTitle}>游览船和观景台要多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            观景台 ¥800 或 ¥1,000，加上游览船 ¥1,200，如果你的一日游套餐不包含，成人共需 ¥2,000～¥2,200。观景台只需选一个：笠松公园或 View Land。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地点", "官方票价", "时间", "注意事项", "来源与核实日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {officialRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}，{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>笠松公园还是 View Land？</strong>按你想看的景色和你乘坐的旅游大巴来选。View Land 从车站步行可到，位于沙洲南侧的文殊山上，有摩天轮和单轨列车。笠松公园在海湾对岸，乘缆车上去。有些一日游已经定好去哪一个，请查看商品页。自由行游客无需提前预订游览船船票或任一观景台门票，两家运营方的页面都没有这样要求。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>何时去</span>
          <h2 className={styles.sectionTitle}>冬天的天桥立有哪些地方开放？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            两处观景台和伊根湾游览船整个冬季都照常运营，只是时间缩短：View Land 至 16:30，笠松公园缆车至 17:00，游览船末班 16:00。要避开的是 2026 年 12 月 15～18 日，View Land 和笠松公园先后因施工闭园。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["冬季（12 月～2 月）", "时间", "成人票价", "闭园或停运"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {winterRows.map((row, i) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.place}</strong> : row.place}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.hours}</strong> : row.hours}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.off}</strong> : row.off}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED}。官方来源：
            {WINTER_SOURCES.map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? "、" : "。"}
              </span>
            ))}
            两家运营方都说明，在上述日期以外，吊椅也可能因天气或检修停运。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            冬季（12 月至 2 月）去一日游前要知道什么？
          </h3>
          <ul className={styles.bodyText}>
            <li>
              <strong>降雪：</strong>JR 西日本介绍了冬天的雪景，但降雪无法提前确定。请查看京都北部（不是京都市区）的天气预报；如果日期可以调整，请选择可免费取消的一日游商品。
            </li>
            <li>
              <strong>螃蟹季：</strong>按<a href={CRAB_SOURCE} target="_blank" rel="noopener noreferrer">区域旅游网站</a>，京都海岸的松叶蟹季从 11 月 6 日到 3 月 20 日左右，所以冬天适合在伊根或天桥立吃螃蟹午餐；部分一日游套餐含当地海鲜餐。
            </li>
            <li>
              <strong>伊根湾游览船：</strong>全年每天运营，但丹海说明风浪大时可能停航，甲板上的海风也更冷。
            </li>
            <li>
              <strong>前往伊根的巴士：</strong>观光急行巴士于 2026 年 12 月 20 日结束运行。之后自由行前往伊根要乘公共巴士（¥400，约 1 小时），平日和节假日的时刻表不同。
            </li>
            <li>
              <strong>白天较短：</strong>观景台 16:30～17:00 就关闭，如果乘 09:25 到达的巴士，请先游览天桥立，或者参加一日游，由旅行团安排顺序。
            </li>
          </ul>
          <p className={styles.bodyText}>
            其他季节，JR 西日本介绍的是春天的樱花、夏天的青松和秋天的红叶，开放时间也更晚：盛夏时 View Land 和缆车都开放至 18:00。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天气与家庭</span>
          <h2 className={styles.sectionTitle}>下雨怎么办？可以带孩子去吗？</h2>
          <p className={styles.bodyText}>
            <strong>下雨时，</strong>行程通常照常进行。官方公布的伊根游览船停航条件是风速达 10 m/s、浪高达 0.8 m 或能见度低于 300 m，不包括下雨。缆车比露天吊椅更合适；有一个商品页写明，如缆车和吊椅都停运，会退还缆车费用，这一站改为步行游览。
          </p>
          <p className={styles.bodyText}>
            <strong>带孩子的话，</strong>儿童票价不高，但全天行程较长。游览船 6～12 岁 ¥600，每名成人可免费带一名 6 岁以下儿童；缆车往返 ¥400；View Land 小学生 ¥500。一日游的规定与此不同：京都出发天桥立与伊根舟屋一日游的商品页写明 2 岁起按成人价收费。以上票价均为 {OWN} 查阅。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预订</span>
          <h2 className={styles.sectionTitle}>什么时候预订？可以取消吗？</h2>
          <p className={styles.bodyText}>
            确定前往京都的日期后即可预订，周末或旺季要更早。并无固定的售罄时间，因为余位按一日游和日期分别计算，所以请现在就查看你的日期，不要等到前一天。这些是拼团旅游大巴一日游，不要等到出发当天才预订。
          </p>
          <p className={styles.bodyText}>
            因一日游线路而异，各商品页允许在活动日期前 <strong>24 小时或 48 小时</strong>通知免费取消。迟到或未按时到场不予退款；至少有一个京都出发的商品，报名人数未达到最低成团人数 10 人时可能取消。关于天气的说明也各不相同，付款前请确认。条款于 {OWN} 查阅。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看你的日期 →
            </KlookLink>
            <KlookLink href={MIYAMA_KYOTO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              京都出发的含美山行程 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="出发前"
          heading="天桥立一日游前后还要预订什么？"
          intro="行程 7:30 出发，因此前一晚的住宿安排也需要提前考虑。以下是一日游之外需要预订的项目。请打开商品页查看所选日期的价格。"
          items={tripPrepItems}
        />

        <EsimCtaBottom />

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>常见问题</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>更多问题</h3>
          <div className={styles.faqList}>
            {moreFaqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{faqItems.length + i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <KlookTourPicks
          heading="Klook 上的天桥立与伊根一日游"
          intro="大多数读者会在这四个商品之间选择。请打开商品页查看所选日期的当前价格和套餐选项。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/kyoto-3-day-itinerary", title: "京都三日游行程（2026）：每天的安排与需要预订的项目（英文）" },
            { href: "/guides/attractions/things-to-do-kyoto", title: "京都必去景点（2026）：寺院、时间安排与需要预订的项目（英文）" },
            { href: "/guides/attractions/where-to-stay-in-kyoto", title: "京都住宿（2026）：按线路和交通时间比较住宿区域（英文）" },
            { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区周游券 2026 价格：1日¥2,700～4日¥6,700" },
            { href: "/guides/attractions/himeji-castle-day-trip", title: "姬路城一日游（2026）：门票 ¥2,500，以及从大阪和京都出发的时间（英文）" },
            { href: "/guides/attractions/arima-onsen-day-trip", title: "有马温泉一日游（2026）：从大阪或神户出发，以及泡汤费用（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>一天游览两地，全程乘坐同一辆旅游大巴，无需自行查询巴士时刻表</h2>
            <p className={styles.ctaBannerDesc}>
              天桥立沙洲和伊根舟屋之间乘巴士约 1 小时。参加一日游，从京都或大阪出发只需预订一次。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看天桥立一日游 →
              </KlookLink>
              <KlookLink href={INE_BAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看伊根湾一日游 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
