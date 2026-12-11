import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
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
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  fujiHakoneDayTour,
  fujiQHighlandAdmission,
  fujiQHighlandPass,
  fujiQHighlandQPack,
  fujikawaguchikoHotels,
  fujiPhotographyDayTour,
  kawaguchikoYamanakakoBusTour,
  klookEsim,
  mtFujiPass,
  naritaLimousineBus,
  tokyoMtFujiHighwayBus,
  tokyoStayAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/fuji-q-highland-tickets) section by section as of
// 2026-11-28 (task-jtk-20261128-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's (fujiq.jp and bus.fujikyu.co.jp,
// read 23 Nov 2026); nothing is added. Title terms: 富士急乐园门票 and 一日通票 — the names
// Simplified Chinese results use (livejapan.com/zh-cn, jeepe.jp/zh, bring-you.info/zh-hans,
// Rakuten Travel Experiences zh-cn). Ride names stay in English apart from the two whose Japanese
// kanji name is the official one (战栗迷宫, 绝望要塞).
//
// 2 Dec 2026 (task-jtk-20261202-R01): brought in line with the English page's R01 changes — the
// price calendar (December 2026 ¥7,200–¥7,900, 12 Jan to early Feb 2027 ¥6,000), the official
// date-change and Toku-Q cancellation rules, the where-to-buy table, the Toku-Q Klook cards and the
// January 2027 hours. Figures re-read on fujiq.jp and bus.fujikyu.co.jp on 2 Dec 2026.
//
// 11 Dec 2026 (task-jtk-20261211-R03): mirrors the English R03 re-read — title order "Free Pass,
// Toku-Q Pack & Price" (一日通票、Toku-Q Pack 与价格; 富士急乐园门票 kept for check-i18n), 4-column
// ticket table, new stay and Tokyo-transport sections with tables and Klook cards, the cards after
// the three park listings, the past 10 Dec closure removed and FAQ reordered as in English.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/fuji-q-highland-tickets";
const TITLE = "富士急乐园门票 2026：一日通票、Toku-Q Pack 与价格";
const H1 = TITLE;
const DESC =
  "富士急乐园门票 2026：入园 ¥0，一日通票 ¥6,000–¥7,900，新宿出发 Toku-Q Pack（巴士+通票）¥11,100，另附酒店与交通。";

const LAST_CHECKED = "2026-12-11";
const CHECKED = dateLabel(LAST_CHECKED, LOCALE);

const OFFICIAL = {
  ticket: "https://www.fujiq.jp/en/ticket/",
  rides: "https://www.fujiq.jp/en/ticket/attraction.html",
  priority: "https://www.fujiq.jp/en/ticket/priority.html",
  tokuQ: "https://bus.fujikyu.co.jp/otoku/fujiq-beginner/",
  superTokuQ: "https://www.fujiq.jp/event/tokuQpack_2025.html",
  hours: "https://www.fujiq.jp/en/schedule/index.html",
  hotel: "https://www.fujiq.jp/en/relate/index.html",
  bus: "https://bus.fujikyu.co.jp/highway/detail/id/1",
  calendar: "https://www.fujiq.jp/ticket/OP/202612OP.pdf",
  change: "https://www.fujiq.jp/ticket/m08jja0000000fet.html",
};
const TOKYO_BUS_URL = "https://bus.fujikyu.co.jp/highway/detail/id/37";
const TRAIN_URL = "https://www.fujikyu-railway.jp/fujikaiyuu/";
const RAIL_FARE_URL = "https://www.fujikyu-railway.jp/fare/";
const HOTEL_PERKS_URL = "https://www.highlandresort.co.jp/style/";

const QPACK_URL = klookFor(fujiQHighlandQPack.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const lastChecked = { marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

// Table 1 (11 Dec 2026, R03): ticket type × what it includes × adult price × where to buy, as on
// the English page. Row 1 is the answer; the rest are as fujiq.jp and bus.fujikyu.co.jp list them.
const priceRows = [
  ["该买哪一种", "大型过山车乘坐 4 次及以上 → 一日通票。乘坐 1–2 次 → 免费入园后按次付费。从东京出发且不自驾 → Toku-Q Pack", "入园 ¥0 · 一日通票 ¥6,000 – ¥7,900 · Super Toku-Q Pack ¥11,100", "官方网站或乐园售票处；Toku-Q Pack 在官方网站或电话预订"],
  ["仅入园（免费入园券）", "入园资格；所有游乐项目需在园内售票机另行购票", "免费（¥0）", "售票处或在线"],
  ["一日通票（Free Pass）", "全天不限次数乘坐，乐园明确规定不包含在通票内的游乐项目除外", "按日期 ¥6,000 – ¥7,900（2026 年 12 月 ¥7,200 – ¥7,900；2027 年 1 月 12 日至 2 月上旬 ¥6,000）", "官方在线、乐园售票处、Klook"],
  ["Toku-Q Pack（巴士 + 一日通票）", "往返直达高速巴士 + 一日通票，从东京、静冈周边 30 多个地点以及名古屋、京都、大阪出发", "价格因出发地而异", "富士急官方在线或富士急客服中心（巴士座位需预订）"],
  ["Super Toku-Q Pack（Busta 新宿）", "往返新宿巴士 + 一日通票 + 一项过山车优先乘坐一次（9:00 – 10:00）", "成人 ¥11,100 · 初高中生 ¥10,700 · 小学生 ¥7,100", "富士急官方在线"],
  ["优先券（惊险设施优先乘坐）", "缩短一项设施的排队时间；仍需一日通票或单次乘坐券", "因游乐项目和时段而异；各年龄段票价相同", "使用日期前 3 天的 18:00 起官方在线发售，或各设施旁的售票机"],
  ["下午通票", "13:00 起不限次数乘坐", "按日期 ¥4,100 – ¥6,000", "官方在线或乐园售票处"],
  ["Sunset★Night Pass", "在闭园时间晚于 19:00 的日期，16:00 起不限次数乘坐", "¥3,700 / ¥4,000", "仅限当天在乐园售票处购买"],
  ["托马斯乐园通票", "可乘坐托马斯乐园全部 12 项设施；托马斯乐园以外的游乐项目需另行购票", "按日期 ¥3,000 – ¥3,500", "官方在线或乐园售票处"],
  ["含线上排队服务的一日通票（分身君）", "可通过 Q-chan App 为指定游乐项目线上排队；数量有限，仅面向成人、中学生及小学生发售", "一日通票价格 + ¥2,000", "官方在线，最晚入园前一天"],
  ["大型过山车乘坐一次", "Fujiyama、Takabisha、Eejanaika、ZOKKON、Attack on Titan THE RIDE", "¥2,000", "园内售票机"],
];

// "How do you get to Fuji-Q from Tokyo?" — row 1 is the answer. Bus figures from bus.fujikyu.co.jp
// (id/1, id/37); the Fuji Excursion from fujikyu-railway.jp (fare to Fuji-Q Highland worked out from
// the published fare table), as on the English page.
const transportRows = [
  ["该选哪一种", "巴士约 1 小时 40 分钟 · 火车 1 小时 53 – 56 分钟", "巴士在线 ¥2,000 · 火车 ¥4,130", "想省钱、在乐园门口下车就坐巴士；还想要一日通票就选 Toku-Q Pack；不想受堵车影响就坐火车"],
  ["高速巴士：Busta 新宿 → 富士急乐园", "约 1 小时 40 分钟", "¥2,200（在线付款 ¥2,000）", "全车对号入座；提前一个月开售；部分班次在乐园休园日停运"],
  ["高速巴士：东京站 / 上野 → 富士急乐园", "从东京站约 1 小时 50 分钟", "¥2,300", "需提前预订并付款"],
  ["Super Toku-Q Pack：Busta 新宿（往返巴士 + 一日通票）", "单程约 1 小时 40 分钟", "巴士与通票合计 ¥11,100", "含一项过山车优先乘坐一次（9:00 – 10:00）；预订后不能更改日期"],
  ["富士回游特急：新宿 → 富士急乐园站", "1 小时 53 – 56 分钟，无需换乘", "¥4,130（车费 ¥2,510 + 特急费 ¥1,620）", "新宿 7:30、8:30、9:30、10:30 发车（另有季节性班次）；回程末班 17:44 从富士急乐园站发车"],
];

// Where to stay near the park, from fujiq.jp/en/relate/ and highlandresort.co.jp/style/. Row 1 is the answer.
const stayRows = [
  ["该选哪一种", "—", "想一早就玩过山车，选 Highland Resort Hotel & Spa；想看富士山景色、泡温泉，选河口湖的旅馆"],
  ["Highland Resort Hotel & Spa（官方酒店）", "与乐园相连；高速巴士站就在酒店前", "工作日开园前 15 分钟、周末及节假日开园前 30 分钟优先入园，退房当天同样适用；入住前与退房后可寄存行李；免费停车；富士山站有免费接驳车"],
  ["Highland Station Inn（官方，胶囊酒店）", "距富士急乐园站步行 3 分钟", "含一日通票的住宿方案附带优先入园"],
  ["Fujisan Station Hotel（官方）", "距富士山站步行 2 分钟，坐火车到富士急乐园 3 分钟", "富士急列出的官方酒店权益"],
  ["河口湖的旅馆与酒店", "巴士和火车在富士急之后的下一站就是河口湖站", "湖景与富士山景色、温泉；无乐园专属权益"],
];

const ageRows = [
  ["成人（18–64 岁）", "¥6,000 – ¥7,900", "¥4,100 – ¥6,000"],
  ["初中生与高中生", "¥5,500 – ¥7,400", "¥3,800 – ¥5,700"],
  ["小学生", "¥4,400 – ¥5,100", "¥3,500 – ¥4,200"],
  ["幼儿（1 岁及以上）", "¥2,100 – ¥2,600", "¥1,700 – ¥2,100"],
  ["老年人（65 岁及以上）","¥2,100 – ¥2,600", "¥1,700 – ¥2,100"],
];

// Pay per ride, from fujiq.jp/en/ticket/attraction.html. Row 1 is the break-even.
const rideRows = [
  ["玩几次才划算", "大型过山车 3 次 = ¥6,000", "相当于一日通票最低价日期的票价；大型过山车 4 次（¥8,000）在任何日期都比一日通票贵"],
  ["Fujiyama、Takabisha、Eejanaika、ZOKKON、Attack on Titan THE RIDE", "每次 ¥2,000", "大多数游客专程来玩的设施"],
  ["Tondemina、Tekkotsubanchou、Nagashimasuka、Fuji Airways、Panic Rock、绝望要塞（Desperation Fortress）、3D Shooting Ride", "每次 ¥1,500", "Tentekomai（同为 ¥1,500）暂停运营至 2027 年 7 月下旬"],
  ["战栗迷宫（Senritsu Meikyu，废弃医院鬼屋）", "每组 ¥4,000 / ¥8,000", "每组最多 4 人；持一日通票或下午通票的游客 ¥4,000，未持上述通票的游客 ¥8,000；发售指定时段的门票"],
  ["托马斯乐园设施", "每次 ¥500", "或购买托马斯乐园通票 ¥3,000 – ¥3,500"],
];

// The Toku-Q Pack, the plain pass and the priority ticket side by side. Row 1 is the answer.
const compareRows = [
  ["该选哪一种", "—", "从东京坐巴士：Toku-Q Pack。已经在湖区或坐火车前往：一日通票。游客较多的日期：可另行加购优先乘坐券。"],
  ["Super Toku-Q Pack（新宿高速巴士总站出发）", "成人 ¥11,100、初高中生 ¥10,700、小学生 ¥7,100", "往返高速巴士 + 一日通票 + 一项过山车优先乘坐一次（9:00–10:00 使用）"],
  ["Toku-Q Pack（其他出发地）", "价格因出发地而异","往返直达巴士 + 一日通票，从东京、静冈周边 30 多个地点以及名古屋、京都、大阪出发"],
  ["只买一日通票", "按日期 ¥6,000 – ¥7,900", "不限次数乘坐；不含交通"],
  ["优先券（富士急的快速通行）", "价格因游乐项目和使用时段而异；各年龄段票价相同", "缩短一项设施的排队时间；仍需一日通票或单次乘坐券。自使用日期前 3 天的 18:00 起在线发售"],
];

// Where to buy, as on the English page. Row 1 is the answer.
const buyRows = [
  ["在哪里买", "日期可能变动选官方网站；想用中文付款或买含巴士的套票选 Klook；当天才决定就去售票处", "—", "—"],
  ["富士急官方在线（fujiq.jp）", "指定日期，成人按日期 ¥6,000 – ¥7,900", "需提前购买；当天请到售票处", "不可退款；购票后 60 天内、使用日 23:00 前可更改日期"],
  ["乐园售票处", "与在线相同的按日期票价", "可以；Sunset★Night Pass（16:00 起）仅在此发售", "购票后不可退款"],
  ["Toku-Q Pack（官方在线或富士急客服中心）", "巴士座位与一日通票按同一日期预订，价格因出发地而异", "高速巴士套票需预订", "不可更改日期；取消费：10 天前至 2 天前 10%，前一天起 20%，发车后不退款"],
  ["Klook", "一日通票、入园券或 Q Pack（一日通票 + 巴士）", "因商品而异", "因商品而异，付款前请确认条款"],
];

// Under the stay table: the lake hotels and the coach tour for the next day (as English).
const stayCards: KlookSameDayCard[] = [
  {
    label: "富士河口湖酒店",
    ctaLabel: "查看富士急与河口湖周边酒店 →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "酒店",
    why: "Klook 的富士河口湖酒店页面，可按你的日期比较乐园与河口湖周边的客房。",
  },
  {
    label: "河口湖与山中湖温泉一日巴士游（东京出发）",
    ctaLabel: "查看河口湖巴士一日游 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    kind: "一日游",
    why: "住一晚的话，第二天就可以留给湖区：在富士山同一侧参加由导游带领的巴士一日游。",
  },
];

// Under the Tokyo transport table: the bus seat and the lakes tour (as English).
const transportCards: KlookSameDayCard[] = [
  {
    label: "东京–富士山高速巴士",
    ctaLabel: "查看东京–富士山高速巴士 →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "巴士",
    why: "仅预订巴士座位，可通过中文页面预订。巴士在河口湖站之前停靠富士急乐园。",
  },
  {
    label: "河口湖与山中湖温泉一日巴士游（东京出发）",
    ctaLabel: "查看河口湖巴士一日游 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    kind: "一日游",
    why: "适合同行者中比起游乐项目更想看湖区的人：由导游带领游览河口湖与山中湖的巴士一日游。",
  },
];

// Under the three Klook park listings: the same-day bookings (as English) — lakes tour, hotel, bus, eSIM.
const afterListingCards: KlookSameDayCard[] = [
  {
    label: "河口湖与山中湖温泉一日巴士游（东京出发）",
    ctaLabel: "查看河口湖巴士一日游 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    kind: "一日游",
    why: "旅程中湖区的部分，乘巴士游览，可安排在去乐园的前一天或后一天。",
  },
  {
    label: "富士河口湖酒店",
    ctaLabel: "查看富士河口湖酒店 →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "酒店",
    why: "在乐园附近住一晚，可以选择有优先入园权益的酒店或湖景住宿，也不用赶 17:44 的末班火车。",
  },
  {
    label: "东京–富士山高速巴士",
    ctaLabel: "查看东京–富士山高速巴士 →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "巴士",
    why: "仅包含从东京出发的巴士座位，适合另外购买一日通票的人。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    kind: "eSIM",
    why: "优先券在使用日期前 3 天在线开售，线上排队也通过 Q-chan App 进行，这一天离不开有流量的手机。",
  },
];

// Directly under the Toku-Q answer: Klook's Tokyo-departure bus options and a coach day tour.
const tokuQCards: KlookSameDayCard[] = [
  {
    label: "富士急乐园 Q Pack（一日通票 + 高速巴士）",
    ctaLabel: "查看 Q Pack（一日通票 + 巴士）→",
    url: QPACK_URL,
    kind: "一日通票 + 巴士",
    why: "相当于 Toku-Q Pack 的 Klook 商品，可通过中文页面预订一日通票及新宿或上野出发的往返高速巴士。",
  },
  {
    label: "东京–富士山高速巴士",
    ctaLabel: "查看东京–富士山高速巴士 →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "巴士",
    why: "仅预订巴士座位，适合到园内再买一日通票或按次付费的人。巴士在河口湖之前停靠富士急乐园。",
  },
  {
    label: "东京出发富士山风景摄影一日游",
    ctaLabel: "查看富士山一日游 →",
    url: klookFor(fujiPhotographyDayTour.url, LOCALE),
    kind: "一日游",
    why: "适合同行者中不坐过山车的人：从东京乘巴士游览新仓山浅间公园忠灵塔（五重塔）、河口湖与忍野八海。",
  },
];

const hoursRows = [
  ["简答", "9:00 或 10:00 开园，17:00 – 19:00 闭园", "营业时间因日期而异，出发前请查看当月营业时间表"],
  ["2026 年 12 月工作日（至 25 日）", "10:00 – 17:00", "Q-ILLUMI 灯饰每个营业日 16:00 – 19:00"],
  ["2026 年 12 月周末", "9:00 – 18:00", "12 月 12–13 日、19–20 日"],
  ["2026 年 12 月 26 – 30 日", "9:00 – 19:00", "12 月 31 日 9:00 营业至次日 1:00"],
  ["2027 年 1 月", "1 月 1–2 日 9:00 – 19:00，之后大多为 10:00 – 17:00", "1 月 13–14 日、20–21 日、27–28 日休园"],
  ["因施工暂停运营的设施", "—", "Tentekomai 2026 年 10 月 5 日至 2027 年 7 月下旬（预定）；摩天轮 2026 年 11 月 9 日至 2027 年 1 月 31 日；Red Tower 目前暂停运营"],
];

// Under the price table: the bus bundle and bus seat, the lakes tour and a night at the lake.
const priceTableCards: KlookSameDayCard[] = [
  {
    label: "富士急乐园 Q Pack（一日通票 + 高速巴士）",
    ctaLabel: "在 Klook 查看富士急 Q Pack →",
    url: QPACK_URL,
    kind: "一日通票 + 巴士",
    why: "一张电子凭证包含一日通票及从新宿或上野出发的往返高速巴士车票，支持通过中文页面预订及付款。",
  },
  {
    label: "东京–富士山高速巴士",
    ctaLabel: "查看富士山高速巴士 →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "巴士",
    why: "仅包含巴士车票，适合按次付费或到园内再买一日通票的人。这趟巴士停靠富士急乐园与河口湖。",
  },
  {
    label: "河口湖与山中湖温泉一日巴士游（东京出发）",
    ctaLabel: "查看河口湖巴士一日游 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    kind: "一日游",
    why: "适合同行者中更喜欢欣赏湖景而非体验游乐项目的人：在富士山同一侧参加由导游带领的巴士一日游。",
  },
  {
    label: "富士河口湖酒店",
    ctaLabel: "查看富士河口湖酒店 →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "酒店",
    why: "新宿出发的巴士在乐园之后的下一站就是河口湖站，在湖边住一晚，就能将乐园一日游扩展为两天的旅行行程。",
  },
];

const whoFor = [
  {
    title: "适合买 Toku-Q Pack / Q Pack 的情况",
    desc: "如果从东京出发且不自驾。两种套票均包含一日通票和往返高速巴士车票，只需预订一次，无需分三次购票，而且巴士直达富士急乐园的专用巴士站，不需要在车站再换乘。",
  },
  {
    title: "只买一日通票的情况",
    desc: "你已经在富士五湖一带，或者坐火车前往，而且打算乘坐大型过山车 4 次及以上。成人一日通票 ¥6,000 至 ¥7,900；大型过山车每次 ¥2,000，玩 4 次就是 ¥8,000。",
  },
  {
    title: "只入园的情况",
    desc: "如果体验游乐项目不是你此行的主要目的。富士急免费入园，可以在园内售票机按次购买游乐项目门票。如果是为了富士山景色、火影忍者与托马斯区域，或者只打算乘坐一两次过山车，这是合适的做法。",
  },
];

const steps = [
  {
    title: "首先确认乐园免费入园，一日通票用于体验游乐项目",
    desc: `富士急官方票价页面写明乐园免费入园，乘坐券在园内售票机发售。所以要决定的不是要不要买门票，而是买一日通票还是按次付费。${CHECKED}确认。`,
  },
  {
    title: "查询实际入园当天的票价，而不是最低票价",
    desc: `票价按日期而定：成人一日通票 ¥6,000 至 ¥7,900，13:00 起可用的下午通票 ¥4,100 至 ¥6,000。富士急公布每月票价表，做预算前请先查实际前往日期的价格。${CHECKED}确认。`,
  },
  {
    title: "买一日通票之前，先决定交通方式",
    desc: "套票与单买一日通票的区别就在于是否包含交通。Toku-Q Pack 与 Klook 的 Q Pack 含东京出发的往返高速巴士，单买一日通票则不含。如果坐火车前往（乘坐 JR 列车到大月站，再换乘富士急行线到富士急乐园站），只买一日通票就够了。",
  },
  {
    title: "查看当天的营业时间与暂停运营的设施",
    desc: `营业时间因日期而异：12 月大多数工作日 10:00 至 17:00，12 月周末 9:00 至 18:00，月度营业时间表也会列出各日期暂停运营的游乐项目。Tentekomai 因施工暂停运营至 2027 年 7 月下旬。${CHECKED}确认。`,
  },
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "2026 年富士急乐园门票多少钱？",
    a: `富士急乐园免费入园，要花钱的是玩设施：一日通票 18–64 岁成人 ¥6,000 至 ¥7,900、初中生与高中生 ¥5,500 至 ¥7,400、小学生 ¥4,400 至 ¥5,100、1 岁及以上幼儿与 65 岁及以上老年人 ¥2,100 至 ¥2,600。根据官方票价日历，成人一日通票 2026 年 12 月为 ¥7,200 至 ¥7,900，2027 年 1 月 12 日至 2 月上旬为 ¥6,000。13:00 起可用的下午通票成人 ¥4,100 至 ¥6,000。大型过山车乘坐一次 ¥2,000。以上为${CHECKED}在 fujiq.jp 确认的票价。`,
  },
  {
    q: "Toku-Q Pack 是什么？",
    a: `富士急自己的套票：包含往返富士急乐园的直达高速巴士车票及一日通票（Free Pass），从东京、静冈周边 30 多个地点以及名古屋、京都、大阪出发，价格因出发地而异。从新宿高速巴士总站（Busta 新宿）出发的 Super Toku-Q Pack 另含一次过山车优先乘坐权益，可在 9:00 至 10:00 之间使用，成人 ¥11,100、初高中生 ¥10,700、小学生 ¥7,100；巴士在线票价与一日通票分开购买则合计 ¥10,000 至 ¥11,900。在富士急官方在线网站或富士急客服中心发售。Klook 的 Q Pack 是另一种一日通票加巴士的商品。${CHECKED}在 fujiq.jp 与 bus.fujikyu.co.jp 确认。`,
  },
  {
    q: "富士急乐园免费入园吗？",
    a: `是的。官方票价页面写明富士急乐园免费入园（免费入园券 ¥0），游客在园内售票机购买乘坐券。同行者中不体验游乐项目的游客可以免费入园，看看乐园与富士山景色。${CHECKED}确认。`,
  },
  {
    q: "富士急乐园附近住哪里好？",
    a: `富士急的官方酒店 Highland Resort Hotel & Spa 与乐园相连：住客工作日可在开园前 15 分钟、周末及节假日开园前 30 分钟优先入园（退房当天同样适用），入住前与退房后可寄存行李，并可免费停车；不过乘坐游乐项目仍需一日通票或乘坐券。距富士急乐园站步行 3 分钟的 Highland Station Inn，含一日通票的住宿方案附带优先入园。想看富士山景色、泡温泉的话，就住在下一站的河口湖。${CHECKED}在 highlandresort.co.jp 与 fujiq.jp 确认。`,
  },
  {
    q: "从东京怎么去富士急乐园？",
    a: `乘坐富士急高速巴士：从新宿高速巴士总站（Busta 新宿）约 1 小时 40 分钟，¥2,200（在线付款 ¥2,000）；从东京站约 1 小时 50 分钟，¥2,300；巴士在河口湖站之前停靠乐园门前。坐火车的话，富士回游特急从新宿直达富士急乐园站，需 1 小时 53 至 56 分钟，¥4,130（车费 ¥2,510 加特急费 ¥1,620），每天上午 4 班，回程末班 17:44。Toku-Q Pack 则把往返巴士与一日通票合在一起。${CHECKED}在富士急巴士与铁道官方网站确认。`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "富士急一日通票（Free Pass）值得买吗？还是按次付费更好？",
    a: `数一数打算乘坐几次大型过山车。Fujiyama、Takabisha、Eejanaika、ZOKKON 与 Attack on Titan THE RIDE 每次 ¥2,000，玩 3 次是 ¥6,000，等于一日通票的最低价；玩 4 次是 ¥8,000，比任何日期的一日通票（¥6,000 至 ¥7,900）都贵。如果打算玩 4 次及以上，就买一日通票，只玩一两次就按次付费。乘坐价格为${CHECKED}在 fujiq.jp 确认。`,
  },
  {
    q: "富士急乐园门票可以在哪里提前购买？",
    a: `可以在富士急官方在线售票网站或 Klook 购买。官方网站按与乐园售票处相同的按日期票价发售一日通票、下午通票与托马斯乐园通票，不可退款，但可在购票后 60 天内、原定使用日 23:00 前更改使用日期。Klook 通过中文页面发售一日通票、入园券与含巴士的 Q Pack。Toku-Q Pack 在富士急官方网站与富士急客服中心发售。${CHECKED}确认。`,
  },
  {
    q: "富士急乐园有快速通行券吗？",
    a: `有，富士急称为优先券（Priority Ticket）。可以缩短清单上一项热门设施的排队时间，价格因游乐项目和使用时段而异，各年龄段票价相同，自使用日期前 3 天的 18:00 起在线发售至使用时段前 60 分钟，数量有限。使用优先乘坐券时，仍需持有一日通票或游乐项目单次票。另一种可在开园前入园的提前入园一日通票，2026 年 12 月 1 日至 2027 年 2 月 5 日不发售。${CHECKED}确认。`,
  },
  {
    q: "富士急乐园的营业时间是几点？",
    a: `营业时间因日期而异。2026 年 12 月大多数工作日 10:00 至 17:00、周末 9:00 至 18:00；12 月 26–30 日 9:00 至 19:00，12 月 31 日营业至次日 1:00。2027 年 1 月大多为 10:00 至 17:00，1 月 13 日至 28 日每周三、周四休园。富士急会公布每月营业时间表与各日期暂停运营的游乐项目。${CHECKED}在 fujiq.jp 确认。`,
  },
  {
    q: "富士急乐园有哪些代表性的过山车？",
    a: "号称“King of Coasters”的 Fujiyama、四维超级过山车 Eejanaika、号称最陡的过山车 Takabisha，以及 ZOKKON，每次都是 ¥2,000。空中过山车 Tentekomai 因兴建新设施，2026 年 10 月 5 日至 2027 年 7 月下旬（预定）暂停运营。园内也有火影忍者（NARUTO）、托马斯和朋友们（Thomas & Friends）与 San-X 角色主题区域。",
  },
  {
    q: "在富士急乐园能看到富士山吗？",
    a: "乐园位于河口湖附近的富士山脚下，天气晴朗时富士山就在乐园背后。和富士五湖其他地方一样，能不能看到取决于天气，与盛夏相比，在凉爽干燥的季节看到富士山的机会更高。建议根据天气预报选择晴天出行，但这并不能保证一定能看到富士山。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "新宿周边酒店",
    ctaLabel: "在 Klook 查看新宿酒店 →",
    url: klookFor(tokyoStayAreas[0].url, LOCALE),
    why: "去河口湖的高速巴士在新宿上车，住在新宿的话，一早去乐园的巴士走路就能到巴士站。",
  },
  {
    label: "河口湖与山中湖温泉一日巴士游（东京出发）",
    ctaLabel: "查看河口湖巴士一日游 →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    why: "同一条路线上的湖区，由导游带你从东京玩一天；如果湖景和过山车一样重要，可以排在乐园前后一天。",
  },
  {
    label: "富士山与箱根一日游（东京出发）",
    ctaLabel: "查看一日游 →",
    url: klookFor(fujiHakoneDayTour.url, LOCALE),
    why: "从东京一天看富士山的另一种方式，同一辆巴士也会去箱根，适合同行者中想跳过游乐设施的人。",
  },
  {
    label: "成田机场利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    url: klookFor(naritaLimousineBus.url, LOCALE),
    why: "可以放大件行李、开往东京市中心各站的机场巴士，抵达日本当天就能直接到之后去乐园的酒店；请先确认停靠站列表。",
  },
];

const parkPicks = [
  withKlookLocale(fujiQHighlandQPack, LOCALE, {
    title: "富士急乐园 Q Pack（一日通票 + 高速巴士）",
    desc: "不限次数乘坐的一日通票加上新宿或上野出发的往返高速巴士，整天行程只需购票一次",
  }),
  withKlookLocale(fujiQHighlandPass, LOCALE, {
    title: "富士急乐园一日通票（Free Pass）",
    desc: "仅包含一日通票，适合自行前往河口湖的游客",
  }),
  withKlookLocale(fujiQHighlandAdmission, LOCALE, {
    title: "富士急乐园入园券",
    desc: "仅包含入园资格，不含游乐项目通票，适合为了富士山景色与主题区域前往的人",
  }),
];

const transportPicks = [
  withKlookLocale(tokyoMtFujiHighwayBus, LOCALE, {
    title: "东京–富士山高速巴士",
    desc: "从东京直达河口湖、富士急乐园与富士山站的巴士，仅包含巴士车票，不含跟团游服务",
  }),
  withKlookLocale(mtFujiPass, LOCALE, {
    title: "Mt. Fuji Pass（1、2 或 3 日）",
    desc: "富士五湖周边巴士与列车不限次数乘坐，含缆车与游湖船，适合不跟团的自由行旅客",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "富士急乐园门票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows, boldFirst = false }: { head: string[]; rows: ReactNode[][]; boldFirst?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} style={boldFirst && r === 0 ? { fontWeight: 700 } : undefined}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const checkedLine = (...urls: string[]) => `最后确认：${LAST_CHECKED}。资料来源：${urls.join("、")}`;

export default function ZhCnFujiQHighlandTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-cn"] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            入园免费，只有体验游乐项目才需要付费。一日通票、包含一日通票和巴士车票的 Toku-Q Pack 套票，或每次 ¥2,000 的过山车单次票，哪一种更便宜，取决于你打算玩几次游乐项目。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票价", "免费入园"].map((t) => (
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
            <strong>富士急乐园免费入园，成人一日通票（Free Pass）在官方日期票价日历上为 ¥6,000 至 ¥7,900</strong>：2026 年 12 月为 ¥7,200 至 ¥7,900，2027 年 1 月 12 日至 2 月上旬为 ¥6,000。<strong>Toku-Q Pack 在一日通票之外加上往返直达高速巴士</strong>：从 Busta 新宿出发的 Super Toku-Q Pack 成人 ¥11,100，含一次过山车优先乘坐；若巴士在线购票（单程 ¥2,000）再另买一日通票，合计 ¥10,000 至 ¥11,900。不买通票的话，大型过山车每次 ¥2,000，所以乘坐 4 次及以上时一日通票更便宜。以上为{CHECKED}在 fujiq.jp 与 bus.fujikyu.co.jp 确认的票价。
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>入园</p>
                <p className={styles.verdictStatValue}>免费</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>一日通票（成人）</p>
                <p className={styles.verdictStatValue}>¥6,000 – ¥7,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>大型过山车一次</p>
                <p className={styles.verdictStatValue}>¥2,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>从东京出发</p>
                <p className={styles.verdictStatValue}>Toku-Q / Q Pack（一日通票 + 巴士）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>简单来说：</strong>不用买入园门票，入园是免费的。打算乘坐大型过山车 4 次及以上就买一日通票，午饭后才到园的话，就买下午通票，也可以不提前购票，入园后在售票机按次付费。如果从东京出发且不自驾，请购买附往返巴士的一日通票：富士急的 Toku-Q Pack 或 Klook 的 Q Pack。以上为{CHECKED}在 fujiq.jp 确认的票价。
            </p>
            <KlookLink href={QPACK_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              在 Klook 查看富士急 Q Pack →
            </KlookLink>
          </div>
        </div>

        <HotelStayBlock city="kawaguchiko" areas={["fujiQ", "kawaguchikoStation", "lakeKawaguchi"]} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>富士急乐园门票多少钱？</h2>
          <p className={styles.bodyText}>
            入园免费；一日通票（Free Pass）成人按日期 ¥6,000 至 ¥7,900；含往返巴士的新宿出发 Super Toku-Q Pack 为 ¥11,100；大型过山车每次 ¥2,000。各类门票的内容与购买渠道如下：
          </p>
          <Table head={["票种", "包含内容", "成人票价", "购买渠道"]} rows={priceRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.ticket, OFFICIAL.superTokuQ, OFFICIAL.tokuQ, OFFICIAL.priority, OFFICIAL.rides)}
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            各年龄的一日通票与下午通票票价
          </h3>
          <Table head={["年龄类别", "一日通票", "下午通票（13:00 起）"]} rows={ageRows} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            乐园按日期定价并公布每月票价表，请查询计划入园当天的票价。幼儿票可在线购买二维码电子票，也可在入园当天前往售票处购买。
          </p>
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.ticket)}
          </p>
        </section>

        <KlookSameDayCards
          heading="安排乐园这一天：附巴士的一日通票、只买巴士、湖区一日游，或在湖边住一晚"
          cards={priceTableCards}
          footnote={
            <>
              想找客房能看到富士山的湖畔旅馆，请看<Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">河口湖富士山景观旅馆（英文）</Link>。
            </>
          }
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>入园</span>
          <h2 className={styles.sectionTitle}>富士急免费入园吗？</h2>
          <p className={styles.bodyText}>
            是的。富士急乐园官方票价页面写明乐园免费入园：免费入园券价格为 ¥0，可在售票处或在线领取；入园后，可在园内售票机购买各游乐项目的单次票，或使用一日通票乘坐。这种免费入园的方式在日本大型游乐园中并不常见，对于兴趣各不相同的同行游客来说十分方便：不体验游乐项目的游客可以免费入园，欣赏富士山景色以及火影忍者、托马斯乐园与 San-X 区域。{CHECKED}确认。
          </p>
          <p className={styles.bodyText}>
            乐园最具代表性的游乐项目是过山车：号称“King of Coasters”的 Fujiyama、四维过山车 Eejanaika、拥有陡峭俯冲轨道的 Takabisha，以及 ZOKKON。空中过山车 Tentekomai 因兴建新设施，2026 年 10 月 5 日至 2027 年 7 月下旬（预定）暂停运营。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一日通票或按次付费</span>
          <h2 className={styles.sectionTitle}>富士急一日通票与按次付费，哪个更便宜？</h2>
          <p className={styles.bodyText}>
            乘坐大型过山车达到 4 次及以上时，一日通票更便宜：每次 ¥2,000，乘坐 4 次共 ¥8,000，高于一日通票最高价 ¥7,900；3 次是 ¥6,000，等于最低价。根据官方游乐项目价目表，各项目的单次票价如下：
          </p>
          <Table head={["设施", "每次价格", "备注"]} rows={rideRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.rides)}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Toku-Q Pack</span>
          <h2 className={styles.sectionTitle}>Toku-Q Pack 是什么？</h2>
          <p className={styles.bodyText}>
            Toku-Q Pack（Toku Q Pack，得Qパック）是富士急的套票，包含往返富士急乐园的直达高速巴士车票及一日通票，价格因出发地而异。从新宿高速巴士总站出发的 Super Toku-Q Pack 另含一次过山车优先乘坐权益，可在 9:00 至 10:00 之间使用，成人 ¥11,100。比较一下：新宿巴士在线购票（单程 ¥2,000）再另外买一日通票，合计 ¥10,000 至 ¥11,900（因日期而异）。
          </p>
          <p className={styles.bodyText}>
            Toku-Q Pack 在富士急官方在线网站或富士急客服中心发售，从东京、静冈周边 30 多个地点以及名古屋、京都、大阪出发。预订后不能更改使用日期，需要重新预订并取消原预订；取消费为使用日 10 天前至 2 天前 10%，前一天起至发车前 20%。{CHECKED}确认。
          </p>
          <KlookSameDayCards
            heading="在 Klook 预订东京出发：一日通票 + 巴士、只买巴士、富士山一日游"
            cards={tokuQCards}
            adPlacement="tokuq-cards"
          />
          <Table head={["选项", "价格", "内容"]} rows={compareRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.superTokuQ, OFFICIAL.tokuQ, OFFICIAL.change, OFFICIAL.priority, OFFICIAL.bus)}
          </p>
          <p className={styles.bodyText}>
            优先券是乐园的快速通行券：可以缩短富士急乐园指定的一个游乐项目（包括 Fujiyama、ZOKKON、Takabisha 与 Eejanaika）的排队时间，各年龄段票价相同，数量有限，每次最多购买 10 张；自使用日期前 3 天的 18:00 起在线发售至使用时段前 60 分钟，或当天在各设施旁的售票机购买。优先券不能代替一日通票，使用优先乘坐券时，仍需持有一日通票或游乐项目单次票。{CHECKED}确认。
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>票种选择</span>
          <h2 className={styles.sectionTitle}>选择 Toku-Q Pack、一日通票，还是免费入园？</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>提前购票</span>
          <h2 className={styles.sectionTitle}>富士急门票可以在哪里提前购买？</h2>
          <p className={styles.bodyText}>
            如果日期可能变动，就在富士急官方网站购买，购票后 60 天内可更改使用日期。想用中文付款或购买一日通票加巴士的套票，选 Klook；乐园售票处则在当天以相同的按日期票价发售同样的一日通票。
          </p>
          <Table head={["购票渠道", "日期与票价", "当天购买", "取消或更改"]} rows={buyRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.ticket, OFFICIAL.change, OFFICIAL.tokuQ)}
          </p>
          <p className={styles.bodyText}>
            官方网站另有仅限在线购买的提前入园一日通票与含线上排队服务的一日通票（最晚可在入园前一天购买）。通过官方渠道购买的门票不支持退款或部分取消，购票后也不能更改游客人数或门票年龄类别。{CHECKED}确认。
          </p>
          <p className={styles.bodyText}>
            Klook 发售一日通票、入园券与 Q Pack（一日通票加上新宿或上野出发的往返高速巴士），支持通过中文页面预订及付款。富士急乐园一日游也可以安排在东京一周的行程中：<Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en">东京 7 天行程（英文）</Link>将富士山一日游安排在行程的第 6 天，<Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices">日本景点门票价格表</Link>则把富士急和其他大型乐园放在一起比较。
          </p>
        </section>

        <KlookTourPicks
          heading="Klook 上的三种富士急商品，按推荐顺序"
          intro="三种门票均适用于同一座乐园，区别在于票价是否包含交通费用及游乐项目费用。从东京出发选 Q Pack，坐火车前往选一日通票，如果是为了景色和主题区域而不是过山车，就选入园券。"
          tours={parkPicks}
        />
        <KlookSameDayCards
          heading="同一天还可预订：湖区一日游、附近住一晚、巴士与手机流量"
          cards={afterListingCards}
          adPlacement="after-listings"
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住宿</span>
          <h2 className={styles.sectionTitle}>富士急乐园附近住哪里？</h2>
          <p className={styles.bodyText}>
            <strong>Highland Resort Hotel &amp; Spa</strong> 是富士急的官方酒店，与乐园相连，住客可从酒店地下一层经住客专用入口入园：工作日开园前 15 分钟、周末及节假日开园前 30 分钟，退房当天同样适用。如果更想要湖景和温泉，巴士和火车的下一站就是河口湖。
          </p>
          <Table head={["住宿", "位置", "住客的乐园权益"]} rows={stayRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(HOTEL_PERKS_URL, OFFICIAL.hotel)}
          </p>
          <p className={styles.bodyText}>
            酒店的优先入园只是让你提前进园，并不包含乘坐：仍需一日通票或乘坐券，而且这段时间只有部分设施运营。客房 15:00 起可入住，可以回房间休息后再回到乐园。酒店有托马斯、火影忍者与角落小伙伴（Sumikko Gurashi）主题客房；旁边的富士山温泉（Fujiyama Onsen）因施工暂停营业，恢复时间未定，住客可改到富士山酒店（Hotel Mount Fuji）泡温泉。{CHECKED}确认。
          </p>
          <KlookSameDayCards
            heading="在乐园附近住一晚，第二天游湖区"
            cards={stayCards}
            adPlacement="stay-cards"
          />
          <p className={styles.bodyText}>
            如果景色与温泉比一早玩设施更重要，再往前一站就是河口湖，<Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">河口湖富士山景观旅馆（英文）</Link>对比了河口湖的 6 家旅馆。带孩子旅行的话，<Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en">东京亲子行程（英文）</Link>介绍了如何在迪士尼游玩日与室内活动日之间安排一日游。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>营业时间</span>
          <h2 className={styles.sectionTitle}>富士急乐园的营业时间是几点？</h2>
          <p className={styles.bodyText}>
            富士急乐园根据日期不同，于 9:00 或 10:00 开园，17:00 至 19:00 之间闭园，偶尔也有休园日：2027 年 1 月 13 日至 28 日的每周三、周四。
          </p>
          <Table head={["时期", "营业时间", "备注"]} rows={hoursRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.hours)}
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步骤</span>
          <h2 className={styles.sectionTitle}>富士急乐园购票步骤</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <BookingEsimCard lead="富士急门票买好了？出发前先准备好上网方式。" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>从东京怎么去富士急？</h2>
          <p className={styles.bodyText}>
            乘坐富士急高速巴士：从 Busta 新宿约 1 小时 40 分钟，¥2,200（在线付款 ¥2,000）；从东京站约 1 小时 50 分钟，¥2,300，在乐园门前下车。富士回游特急从新宿直达富士急乐园站，需 1 小时 53 至 56 分钟，¥4,130，无需换乘，也不受堵车影响。
          </p>
          <Table head={["路线", "所需时间", "成人票价（单程）", "备注"]} rows={transportRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.bus, TOKYO_BUS_URL, OFFICIAL.superTokuQ, TRAIN_URL, RAIL_FARE_URL)}
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            到富士急乐园站的火车票价，是用新宿–河口湖合计 ¥4,200 减去富士急行线票价表上大月–河口湖与大月–富士急乐园两段票价的差额 ¥70 算出的。富士回游全车对号入座，提前一个月的 10:00 开售。巴士遇堵车时所需时间会更长。
          </p>
          <KlookSameDayCards
            heading="从东京出发：只买巴士座位，或乘巴士游湖区"
            cards={transportCards}
            adPlacement="transport-cards"
          />
          <p className={styles.bodyText}>
            正因为有这个区别，才会有含巴士的套票，而一日往返通常也是套票更划算：巴士在乐园门口下车、回程也从那里上车，不需要配合大月的换乘时间。如果想保留弹性，<Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={textLink}>富士山自由行一日游（英文）</Link>介绍不含乐园门票的同一条路线，<Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo" hrefLang="en" style={textLink}>东京出发河口湖一日游（英文）</Link>介绍再往前一站的湖区，<Link href="/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo" style={textLink}>东京出发富士山一日游比较</Link>则适合同行者中想去五合目的人。
          </p>
        </section>

        <KlookTripPrep
          label="同日行程预订推荐"
          heading="富士急这一天，还值得预订什么？"
          intro="乐园门票决定了这一天的行程，出发的住宿区域与乐园两侧的湖区，是这趟旅程需要的其他预订。"
          items={tripPrepItems}
        />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="富士急乐园常见问题" />

        <KlookTourPicks
          heading="不买 Q Pack 的交通方式"
          intro="如果你已经有一日通票，或者比起过山车更想游览富士五湖，以下两种交通产品可满足出行需求：高速巴士停靠富士急乐园与河口湖，抵达后，则可凭周游券乘坐当地巴士及列车。"
          tours={transportPicks}
        />

        <p className={styles.bodyText}>
          富士急巴士的出发地新宿，也是<Link href="/guides/attractions/where-to-stay-in-tokyo" hrefLang="en">东京住宿区域攻略（英文）</Link>推荐给第一次去东京的旅客的住宿区域。
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            还想多看看乐园周边的湖区吗？富士急的<Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass（英文）</Link>可在 1 至 3 天内乘坐富士山周边的巴士与列车。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            附近的河口湖畔有往返 ¥1,200 的<Link href="/guides/attractions/mt-fuji-panoramic-ropeway-tickets" hrefLang="en" style={linkStyle}>富士山全景缆车（英文）</Link>，以及工作日 ¥1,800 的<Link href="/guides/attractions/kawaguchiko-music-forest-museum-tickets" hrefLang="en" style={linkStyle}>河口湖音乐盒之森美术馆（英文）</Link>。
          </p>
        </section>
        <EsimCtaBottom />

        <Related
          items={[
            { href: "/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "东京出发河口湖一日游（2026）：路线、车费与一天能玩什么（英文）" },
            { href: "/guides/attractions/mt-fuji-day-trip-tokyo", title: "东京出发富士山自由行一日游（2026）（英文）" },
            { href: "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "东京出发富士山一日游比较" },
            { href: "/zh-cn/guides/attractions/tokyo-disney-tickets", title: "东京迪士尼门票：票价与购票方式" },
            { href: "/zh-cn/guides/attractions/usj-tickets-express-pass", title: "日本环球影城门票与快速通行证" },
            { href: "/zh-cn/guides/attractions/sanrio-puroland-tickets", title: "三丽鸥彩虹乐园门票 2026：价格、优先入场券、线上与现场购票" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "东京塔门票（2026）：票价与购票方式（英文）" },
            { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京必去景点：哪些要提前订、哪些直接去" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点门票攻略" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>整天行程一次购票</h2>
            <p className={styles.ctaBannerDesc}>
              Q Pack 的一张电子凭证包含一日通票及从新宿或上野出发的往返高速巴士车票，支持通过中文页面预订及付款，不需要分别准备巴士与一日通票就能一日往返。
            </p>
            <KlookLink href={QPACK_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              查看富士急 Q Pack →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
