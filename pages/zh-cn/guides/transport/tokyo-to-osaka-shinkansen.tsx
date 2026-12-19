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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  dotonboriDaytimeFoodTour,
  jrPassWholeJapan,
  kantoKansaiLuggageDelivery,
  klookEsim,
  luggageDeliveryCards,
  osakaAmazingPass,
  shinkansenTokyoOsaka,
  tokyoOsakaArrivalPrep,
  tokyoOsakaArrivalStayAreas,
  tokyoOsakaFareTablePrep,
  tokyoOsakaSameDayPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ShinkansenWhereToBuy, { JbtButton } from "../../../../components/ShinkansenWhereToBuy";

// Mirrors the English page (/guides/transport/tokyo-to-osaka-shinkansen) section by section as of
// 2026-11-27 (task jtk-20261127-TR02): same sections, tables, FAQ (5) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: 东京到大阪新干线 — the route as Simplified Chinese results write it (ekitan.com/zh-cn
// "从东京到大阪的新干线票价和订票方式", shinkansentickets.net/zh "东海道新干线…东京至大阪").
// 2026-11-30 (task jtk-20261130-R05): re-synced with the English page — lead "希望号 2 小时 27 分，
// ¥14,720", EX Hayatoku row (¥12,490 / ¥12,980), booking table with ticket / change / oversized-bag
// columns, shinkansen vs night bus vs flight table, Mt Fuji as its own H2, same-day block under the
// first Klook button. Sources and dates are the English page's.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen";
// jtk-20261219-C01 (19 Dec 2026): first title change — the landed question 东京到大阪新干线要多久 leads, with the time
// and the fare. Re-read 19 Dec: JR Central traininfo (Tokyo departure list of Sat 19 Dec, every train to Shin-Osaka:
// Nozomi 129 trains, 141–150 min, 147 min for 73 of them, first 06:00, last 21:24; Hikari 168–186; Kodama 222–234) and
// the smartEX reserved / non-reserved PDFs (Nozomi ¥14,520, unreserved ¥13,870; station ¥14,720 = smartEX + ¥200, as on
// the zh-tw edition).
const TITLE = "东京到大阪新干线要多久？2小时27分・票价14,720日元";
const H1 = "东京到大阪新干线要多久？2小时27分・票价14,720日元";
const DESC =
  "东京到大阪新干线要多久？希望号约 2 小时 27 分（最快 2 小时 21 分），指定席 14,720 日元，自由席 13,870 日元，附购票方式。";
const C01_ISO = "2026-12-19";

const OWN_ISO = "2026-11-30";
const OWN = dateLabel(OWN_ISO, LOCALE);
const EARLIER = dateLabel("2026-11-21", LOCALE);

const WINDOW_NOZOMI = "¥14,720";
const WINDOW_HIKARI = "¥14,400";
const SMART_NOZOMI = "¥14,520";
const SMART_HIKARI = "¥14,200";
const NON_RESERVED = "¥13,870";
const NOZOMI_TICKET = "¥4,960";
const JR_PASS_ONLINE = "¥50,000";
const JR_PASS_ORDER = "¥53,000";
const HAYATOKU7 = "¥12,490";
const HAYATOKU21 = "¥12,980";

const SHINKANSEN_URL = klookFor(shinkansenTokyoOsaka.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const LUGGAGE_URL = klookFor(kantoKansaiLuggageDelivery.url, LOCALE);
const AMAZING_PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);
const FOOD_TOUR_URL = klookFor(dotonboriDaytimeFoodTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

/** Only the periods still ahead on the date this page was checked. */
const nozomiAllReservedPeriods = [
  "2026 年 12 月 25 日–2027 年 1 月 5 日",
  "2027 年 1 月 9–11 日",
  "2027 年 3 月 20–22 日",
];

const fareRows = [
  {
    train: "希望号：最快，建议预订",
    time: "通常需要 2 小时 27 分，最快为 2 小时 21 分",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_NOZOMI}（smartEX ${SMART_NOZOMI}）`,
    green: "¥19,590（smartEX ¥19,390）",
    pass: `不可以，需另购 ${NOZOMI_TICKET} 车票`,
  },
  {
    train: "smartEX 提前预订优惠：最低票价",
    time: "同上",
    nonReserved: "—",
    reserved: `光号、回声号 ${HAYATOKU7}（EX 早特 7，提前 7 天以上）・希望号 ${HAYATOKU21}（EX 早特 21，提前 21 天以上）`,
    green: "—",
    pass: "不可以（需另购车票）",
  },
  {
    train: "光号：可使用 JR Pass",
    time: "2 小时 48 分至 3 小时 06 分",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_HIKARI}（smartEX ${SMART_HIKARI}）`,
    green: "¥19,270（smartEX ¥19,070）",
    pass: "可以",
  },
  {
    train: "回声号（各站停靠）",
    time: "3 小时 42 分至 3 小时 54 分",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_HIKARI}（smartEX ${SMART_HIKARI}）`,
    green: "¥19,270（smartEX ¥19,070）",
    pass: "可以",
  },
];

const frequencyRows = [
  {
    item: "希望号，东京 → 新大阪",
    value: "103 班，2 小时 21 分至 2 小时 30 分",
    detail: "2026 年 11 月 30 日（星期一）从东京出发、抵达新大阪站的所有希望号列车；典型车程（中位数）2 小时 27 分，无需换乘",
    source: "JR东海时刻表数据",
  },
  {
    item: "希望号首班车与末班车",
    value: "06:00 与 21:24",
    detail: "2026 年 11 月 30 日的东京发车时间。周末与节假日时刻表班次更多，末班车时间也会变化，请查看你出行日期的时刻表",
    source: "JR东海时刻表数据",
  },
  {
    item: "光号与回声号",
    value: "28 班与 11 班",
    detail: "2026 年 11 月 30 日光号 2 小时 48 分至 3 小时 06 分，回声号 3 小时 42 分至 3 小时 54 分，是 JR Pass 可以乘坐的列车",
    source: "JR东海时刻表数据",
  },
  {
    item: "全线班次",
    value: "每小时最多 18 班",
    detail: "错过一班车，通常不用等很久",
    source: "global.jr-central.co.jp",
  },
];

const passRows = [
  {
    item: "东京–大阪往返一次",
    answer: "分别购买去程和返程车票，无需购买周游券",
    cost: `smartEX 希望号指定席两张 ¥29,040，最便宜的 7 日周游券为 ${JR_PASS_ONLINE}`,
  },
  {
    item: "7 日普通车厢 JR Pass",
    answer: "2026 年 10 月 1 日起的价格",
    cost: `官方网站 ${JR_PASS_ONLINE}，海外旅行社的兑换券 ${JR_PASS_ORDER}`,
  },
  {
    item: "光号与回声号",
    answer: "周游券可以乘坐",
    cost: "普通车厢指定席与自由席都无需另付费用",
  },
  {
    item: "希望号",
    answer: "仅凭周游券不能乘坐",
    cost: `东京–新大阪每次乘车需额外支付 ${NOZOMI_TICKET}，普通车厢指定席、自由席及绿色车厢的附加车票价格相同（绿色车厢仅限绿色车厢周游券持有人使用）`,
  },
  {
    item: "周游券划算的情况",
    answer: "7 天内乘坐 4 段以上的长途列车",
    cost: "按 smartEX 价格计算，要乘坐 4 次希望号单程才超过 ¥50,000，所以需要再加上广岛、金泽或东北",
  },
];

const bookingRows = [
  {
    route: "smartEX（JR 官方网站与应用程序）：首选",
    price: `希望号指定席 ${SMART_NOZOMI}（所有指定席票价均低 ¥200），EX 早特 ${HAYATOKU7} 起`,
    ticket: "无需领取纸质车票：使用手机上的二维码车票或已绑定的 IC 卡即可直接通过检票闸机",
    cancel: "购票后 3 个月内，且不晚于发车前 4 分钟，均可免费改签，次数不限。退票手续费 ¥320。EX 早特 21 不能改签（需退票后重新预订）",
    bag: "可以：预订时选择带超大件行李放置区的座席（Seat with oversized baggage area）",
  },
  {
    route: "车站售票机或售票处",
    price: `车站价格：希望号 ${WINDOW_NOZOMI}，光号指定席 ${WINDOW_HIKARI}`,
    ticket: "可在东京站或其他 JR 车站直接购买纸质车票",
    cancel: `在 JR 售票处办理。JR Pass 持有人也在这里购买 ${NOZOMI_TICKET} 的希望号车票`,
    bag: "可以：向工作人员说明，或在指定席自动售票机上选择相应座席",
  },
  {
    route: "Klook 电子票（东京 → 大阪铁路页面）",
    price: "结账时显示所选日期对应的票价",
    ticket: "二维码通过电子邮件发送。Klook 线路页面说明东京–大阪区间无需取票即可直接上车",
    cancel: "以 Klook 的改签及退款规定为准，相关条款会在付款前显示",
    bag: "Klook 的该线路页面未说明是否可预订此类座席。这种座位请通过 smartEX 或在车站预订",
  },
  {
    route: "JR Pass（7 日普通车厢）",
    price: `线上 ${JR_PASS_ONLINE}，海外旅行社 ${JR_PASS_ORDER}；希望号每次另付 ${NOZOMI_TICKET}`,
    ticket: "使用周游券乘车。光号和回声号的指定席可在车站或网上免费预订",
    cancel: "只有同样 7 天内还要去广岛、金泽或东北才划算，请参考上方的 JR Pass 表格",
    bag: "可以：在售票处或 JAPAN RAIL PASS Reservation 预订",
  },
];

const altRows = [
  {
    option: "新干线（希望号）：市中心之间最快",
    time: "通常需要 2 小时 27 分，最快为 2 小时 21 分",
    cost: `指定席 ${WINDOW_NOZOMI}，自由席 ${NON_RESERVED}，提前 7 天预订 ${HAYATOKU7} 起（光号、回声号）`,
    centre: "东京站 → 新大阪直达，再乘御堂筋线两站到梅田",
    source: `smart-ex.jp 与 JR东海，${OWN}`,
  },
  {
    option: "JR 夜间高速巴士（Dream 号）",
    time: "夜间约 8 小时 30 分（东京站 21:30 → 大阪站 5:59）",
    cost: "每排 4 座 ¥3,300–¥12,500（青春 Eco Dream 号），每排 3 座 ¥5,000–¥14,500（Grand Dream 号），按日期而异",
    centre: "东京站八重洲南口或新宿高速巴士总站（Busta 新宿）→ 大阪站 JR 高速巴士总站。可省一晚住宿",
    source: `西日本 JR 巴士票价表，${OWN}；JR 巴士关东时刻表（2025 年 4 月修订）`,
  },
  {
    option: "飞机，羽田 → 伊丹或关西",
    time: "ANA 的该航线页面未公布飞行时长",
    cost: "ANA 票价页面显示往返 ¥18,824 起（2027 年 1 月的出行日期），按日期而异",
    centre: "需加上前往羽田的电车、机场手续，以及从伊丹或关西到大阪市区的巴士或电车",
    source: `ana.co.jp，${OWN}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "东京到大阪的新干线票价是多少？",
    a: `希望号普通车厢指定席在车站购买单程 ${WINDOW_NOZOMI}，在 JR 的 smartEX 购买 ${SMART_NOZOMI}。光号与回声号指定席 ${WINDOW_HIKARI}（smartEX ${SMART_HIKARI}），任何车次的自由席都是 ${NON_RESERVED}。最低的官方优惠票价为 smartEX 的 EX 早特 7：提前 7 天以上预订光号、回声号 ${HAYATOKU7}（希望号可选 EX 早特 21，${HAYATOKU21}）。优惠票数量有限，不适用日期不发售。普通车厢指定席以平季为准，旺季加价 ¥200、最旺季加价 ¥400，淡季减价 ¥200。于 ${OWN} 在 smartEX 与 JR东海官方网页核对。`,
  },
  {
    q: "东京到大阪新干线要多久？",
    a: `从东京站到新大阪，乘坐希望号通常需要 2 小时 27 分，最快为 2 小时 21 分，无需换乘。JR东海的列车信息显示，2026 年 12 月 19 日（星期六）共有 129 班希望号列车在该区间运行，首班车 06:00，末班车 21:24。光号需 2 小时 48 分至 3 小时 06 分，各站停靠的回声号需 3 小时 42 分至 3 小时 54 分。${C01_ISO} 核对。`,
  },
  {
    q: "东京到大阪新干线需要提前订座吗？",
    a: `通常不需要，但有些日期需要。平日每小时最多 18 班，购买自由席车票（${NON_RESERVED}）即可。以下期间希望号全车都是指定席：${nozomiAllReservedPeriods.join("；")}。这些期间光号与回声号仍有自由席车厢，但 JR 提醒可能非常拥挤。携带三边长度之和为 161 至 250 厘米的行李（未预订此类座席便携带超大件行李上车，需支付 ¥1,000）、需要按既定时间换乘其他交通工具，或想坐能看到富士山的座位时，一定要提前订座。全车实行指定席的期间于 ${EARLIER}、行李规定于 ${OWN} 在 JR东海网站核对。`,
  },
  {
    q: "东京到大阪，买 JR Pass 划算吗？",
    a: `如果只在东京和大阪之间往返一次，则不划算。smartEX 希望号指定席两张 ¥29,040，7 日普通车厢周游券的网上售价为 ${JR_PASS_ONLINE}，海外旅行社 ${JR_PASS_ORDER}（2026 年 10 月 1 日起的价格）。而且持周游券乘坐希望号时，每次都需另购 ${NOZOMI_TICKET} 的车票，只在日本的 JR 车站出售。同一周还要去广岛、金泽或东北，才开始划算。于 ${OWN} 在 japanrailpass.net 核对。`,
  },
  {
    q: "从东京前往大阪，坐在哪一侧能看到富士山？",
    a: "列车向西行驶时，选择行进方向右侧的座席：普通车厢选 E 座，绿色车厢选 D 座。这是 JR东海官方指南推荐的观景座席。购买自由席车票无法保证坐到观景座位，因此请提前预订指定席；JR东海也提醒，受天气影响可能看不到富士山。于 2026 年 11 月 21 日在 global.jr-central.co.jp 核对。",
  },
];

const topPrep = [
  withKlookLocale(tokyoOsakaSameDayPrep[0], LOCALE, {
    label: "梅田、大阪站周边酒店",
    ctaLabel: "在 Klook 查看大阪站周边酒店 →",
    why: "梅田距新大阪只有御堂筋线两站，下车后很快就能到达酒店。请预订新干线乘车当天晚上的客房。",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[1], LOCALE, {
    label: "大阪周游卡（1 日／2 日）",
    ctaLabel: "查看大阪周游卡 →",
    why: "抵达新大阪站后即可乘坐大阪地铁和市营巴士，同一天还能用于参观大阪城和乘坐游船。",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[2], LOCALE, {
    label: "当日行李配送（东京地区酒店 → 大阪地区酒店）",
    ctaLabel: "查看当日行李配送 →",
    why: "乘坐东海道新干线时，三边长度之和为 161 至 250 厘米的行李，需要预订带超大件行李放置区的座席。从酒店寄出行李，即可在大阪领取。请在商品页确认两家酒店都在服务范围内。",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[3], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "smartEX 的二维码车票、改签操作和晚点通知均可通过手机查看或处理，到达东京站之前就需要能上网。",
  }),
];

/** jtk-20261204-04: Umeda hotels (6.5%), Osaka Amazing Pass (5%), eSIM (20%) as same-day cards. */
const sameDayCards: KlookSameDayCard[] = [
  { ...topPrep[0], kind: "酒店" },
  { ...topPrep[1], kind: "交通券" },
  { ...topPrep[3], kind: "eSIM" },
];

const fareTablePrep = [
  withKlookLocale(tokyoOsakaFareTablePrep[0], LOCALE, {
    label: "大阪城、梅田蓝天大厦与道顿堀游船一日游",
    ctaLabel: "查看大阪一日游 →",
    why: "将大阪城、梅田展望台和道顿堀游船串联起来的一日导览行程，适合抵达后的第二天上午，或从东京乘坐早班希望号的那天。",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[1], LOCALE, {
    label: "大阪周游卡（1 日／2 日）",
    ctaLabel: "查看大阪周游卡 →",
    why: "抵达新大阪站后即可乘坐大阪地铁和市营巴士，同一天还能用于参观大阪城和乘坐游船。",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[2], LOCALE, {
    label: "日本环球影城周边酒店（环球城）",
    ctaLabel: "在 Klook 查看环球城酒店 →",
    why: "如果去大阪就是为了环球影城：从环球城站步行约 5 分钟就到园区入口，请同时预订新干线车票和乘车当晚的客房。",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[3], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "smartEX 改签、二维码车票和晚点通知均需通过手机操作或查看，到达东京站之前就需要能上网。",
  }),
];

const arrivalPrep = [
  withKlookLocale(tokyoOsakaArrivalPrep[0], LOCALE, {
    label: "道顿堀日间美食之旅",
    ctaLabel: "查看美食导览 →",
    why: "行程时间为 11:00 至 14:00，搭乘约 08:00 前从东京出发的列车即可赶上，下午还有时间。",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[1], LOCALE, {
    label: "大阪周游卡（1 日／2 日）",
    ctaLabel: "查看大阪周游卡 →",
    why: "抵达新大阪站后即可乘坐大阪地铁和市营巴士，同一天还能用于参观大阪城和乘坐游船。",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[2], LOCALE, {
    label: "梅田、大阪站周边酒店",
    ctaLabel: "在 Klook 查看大阪站周边酒店 →",
    why: "同时预订酒店客房和新干线车票，即可一并确定乘坐的车次和抵达当晚的住宿。",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[3], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "改签 smartEX 座位或查看晚点通知都在手机上进行，到达东京站之前就需要能上网。",
  }),
  withKlookLocale(luggageDeliveryCards.tokyoToOsakaFlyHome, LOCALE, {
    label: "行李配送（大阪、京都酒店 ⇔ 关西机场）",
    ctaLabel: "查看酒店 → 关西机场配送 →",
    why: "如果从关西乘飞机回国，最后一天早上，可采用与跨城市移动当天相同的行李配送方式：提前将行李从大阪或京都的酒店寄往关西机场，到机场后即可领取。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "行李配送使用方式（英文）" },
  }),
];

const stayAreas = [
  withKlookLocale(tokyoOsakaArrivalStayAreas[0], LOCALE, {
    area: "大阪梅田",
    why: "从新大阪乘御堂筋线两站，与大阪站相连；如果返程也乘坐列车，住在这里会更方便。",
  }),
  withKlookLocale(tokyoOsakaArrivalStayAreas[1], LOCALE, {
    area: "大阪难波",
    why: "从新大阪站乘坐御堂筋线即可直达，步行可到道顿堀，也是前往关西机场的南海电铁起点。",
  }),
  withKlookLocale(tokyoOsakaArrivalStayAreas[2], LOCALE, {
    area: "大阪天王寺",
    why: "御堂筋线常用乘车区间的终点站；如果从关西机场出境，可在本站直接乘坐 JR HARUKA。",
  }),
];

const tourPicks = [
  withKlookLocale(dotonboriDaytimeFoodTour, LOCALE, {
    title: "大阪道顿堀白天美食导览",
    desc: "11:00 至 14:00、2 至 10 人参加的 3 小时拼团徒步美食游，包含日式炸串、章鱼小丸子、居酒屋时令午餐套餐与当地甜点",
  }),
  withKlookLocale(osakaAmazingPass, LOCALE, {
    title: "大阪周游卡（1 日／2 日）",
    desc: "大阪地铁与市营巴士无限次乘坐，并可免费进入 40 多处设施的电子周游卡",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "东京到大阪新干线要多久" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function LastChecked({ date, sources }: { date: string; sources: { label: string; href?: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      <strong>最后核对：{date}</strong>。{" "}
      {sources.map((s, i) => (
        <span key={s.label}>
          {i > 0 ? "、" : ""}
          {s.href ? (
            <a href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ) : (
            s.label
          )}
        </span>
      ))}
    </p>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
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
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : c === 1 ? styles.tdPrice : undefined}
                    style={{ fontSize: c === 0 ? "0.88rem" : "0.85rem" }}
                  >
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

export default function ZhCnTokyoToOsakaShinkansenPage({ updated }: { updated: PageUpdated }) {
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
            希望号、光号、回声号的各类座席票价、乘车时间、JR Pass 是否划算以及购票方式。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${updatedLabel}`, "JR 官方票价（注明核对日期）", "JR Pass 是否划算", "购票渠道比较"].map((t) => (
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
            <strong>东京到大阪新干线要多久？</strong>希望号从东京站到新大阪站一般 <strong>2 小时 27 分</strong>，最快 2 小时 21 分，无需换乘；
            指定席单程 <strong>{WINDOW_NOZOMI}</strong>（在 JR 的 smartEX 购买 {SMART_NOZOMI}），自由席 {NON_RESERVED}。2026 年 12 月 19 日（星期六）JR东海的东京站发车列表中，开往新大阪的希望号共
            129 班，首班 06:00、末班 21:24（{C01_ISO} 在 JR东海列车信息与 smartEX 票价表核对）。最便宜的官方车票是 smartEX
            的 EX 早特 7：提前 7 天以上预订光号、回声号 <strong>{HAYATOKU7}</strong>（希望号可选 EX 早特 21，{HAYATOKU21}）。JR Pass 可以乘坐光号，但乘坐希望号要另购 {NOZOMI_TICKET} 的车票，所以只往返一次的话，分别购买去程和返程的单程票更便宜。
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>希望号指定席票价</p>
                <p className={styles.verdictStatValue}>{WINDOW_NOZOMI}，smartEX {SMART_NOZOMI}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>希望号车程</p>
                <p className={styles.verdictStatValue}>一般 2 小时 27 分，最快 2 小时 21 分</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最低票价</p>
                <p className={styles.verdictStatValue}>提前 7 天预订 {HAYATOKU7}，自由席 {NON_RESERVED}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持 JR Pass 乘坐希望号</p>
                <p className={styles.verdictStatValue}>需另购 {NOZOMI_TICKET} 车票</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>简单来说：</strong>除非同一周还要去广岛、金泽或东北，否则去程和回程各买一张希望号指定席。smartEX 两张单程票{" "}
              ¥29,040，最便宜的 7 日周游券则是 {JR_PASS_ONLINE}。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看东京 → 大阪车票 →
              </KlookLink>
              <JbtButton route="tokyoOsaka" locale="zh-cn" />
            </div>
          </div>
        </div>

        {/* jtk-20261204-04: same-day cards under the first Klook button (hotel 6.5%, pass 5%, eSIM 20%). */}
        <KlookSameDayCards heading="建议与新干线车票同时预订的项目" cards={sameDayCards} locale={LOCALE} />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>东京到大阪的新干线票价是多少？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            希望号指定席单程 {WINDOW_NOZOMI}，smartEX {SMART_NOZOMI}（成人 1 位、平季），smartEX 提前预订最便宜为 {HAYATOKU7}。三种列车的自由席都是{" "}
            {NON_RESERVED}，不随季节变化；普通车厢指定席在旺季加价 ¥200、最旺季加价 ¥400，淡季减价 ¥200，EX 早特在适用日期内的票价均相同。
          </p>
          <Table
            head={["列车类型", "东京 → 新大阪", "自由席", "指定席（车站／smartEX）", "绿色车厢（Green Car）", "能用 JR Pass 吗？"]}
            rows={fareRows.map((r) => [r.train, r.time, r.nonReserved, r.reserved, r.green, r.pass])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "JR东海 东海道新干线", href: "https://global.jr-central.co.jp/en/" },
              { label: "JR东海与 JR西日本新闻稿，2026 年 10 月 16 日（车站票价）", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
              { label: "smartEX 指定席票价（PDF）", href: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf" },
              { label: "smartEX 服务说明", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "EX 早特 7", href: "https://smart-ex.jp/en/product/hayatoku7/" },
              { label: "EX 早特 21", href: "https://smart-ex.jp/en/product/hayatoku21/" },
              { label: "JR东海列车信息", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            所列车程范围根据 JR东海时刻表中 2026 年 11 月 30 日东京至新大阪最快和最慢班次的运行时间得出。光号及绿色车厢的车站购票价格按 JR东海新闻稿中的费用表计算，各比 smartEX 价格高
            ¥200。EX 早特每班列车的优惠票数量有限，于乘车前 1 个月开始发售，黄金周、盂兰盆节及年末年初等不适用日期不发售。Klook 的价格随日期变化，因此本页不列出。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 东京 → 大阪车票 →
            </KlookLink>
          </div>
          <ShinkansenWhereToBuy route="tokyoOsaka" locale="zh-cn" />
        </section>

        <KlookTripPrep
          headingLevel={3}
          label="抵达大阪当天"
          heading="抵达大阪当天要预订的项目"
          intro="乘坐新干线只占当天行程中的 2 小时。建议在离开东京前安排好的其他四项行程：抵达首日的导览行程、市内周游卡、以游览环球影城为主要目的时，乐园入口附近的住宿，以及手机上网。"
          items={fareTablePrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>车程</span>
          <h2 className={styles.sectionTitle}>东京到大阪新干线要多久？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            乘坐希望号通常需要 2 小时 27 分，最快为 2 小时 21 分，无需换乘。光号停站较多，需 2 小时 48 分至 3 小时 06 分，回声号需 3 小时 42 分至 3 小时 54
            分；从东京开往新大阪的希望号，发车时间范围为 06:00 至 21:24。
          </p>
          <Table
            head={["项目", "数值", "说明", "数据来源"]}
            rows={frequencyRows.map((r) => [r.item, r.value, r.detail, r.source])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "JR东海列车信息（2026 年 11 月 30 日时刻表）", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
              { label: "JR东海 东海道新干线", href: "https://global.jr-central.co.jp/en/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            上述班次数量为某个星期一的时刻表数据。同一数据中 2026 年 11 月 21 日（星期六）希望号有 160 班，所以周末与节假日班次更多。行李规定与新干线整体介绍，请看{" "}
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              新干线新手攻略（英文）
            </Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>东京到大阪，买 JR Pass 划算吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只往返一次并不划算：smartEX 希望号指定席两张 ¥29,040，最便宜的 7 日周游券是 {JR_PASS_ONLINE}。周游券可以乘坐光号与回声号，但每次乘坐希望号都要另购{" "}
            {NOZOMI_TICKET} 的车票，而且只在日本的 JR 车站出售，乘车 1 个月前开始发售。
          </p>
          <Table
            head={["问题", "答案", "费用"]}
            rows={passRows.map((r) => [r.item, r.answer, r.cost])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "japanrailpass.net 价格", href: "https://japanrailpass.net/en/purchase/price/" },
              { label: "japanrailpass.net 希望号与瑞穗号车票", href: "https://japanrailpass.net/en/use/special-ticket/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            14 日和 21 日普通车厢周游券的网上购买价格分别为 ¥80,000、¥100,000，旅行社 ¥84,000、¥105,000。
            <Link href="/zh-cn/guides/transport/jr-pass-guide" style={linkStyle}>
              JR Pass 价格攻略
            </Link>
            整理了 2026 年 10 月的涨价，并根据你的实际乘车区间计算是否划算。想经由金泽前往大阪吗？
            <Link href="/zh-cn/guides/transport/hokuriku-arch-pass" style={linkStyle}>
              北陆拱型铁路周游券（Hokuriku Arch Pass）
            </Link>
            可在 7 天内乘坐北陆新干线与雷鸟号从东京到大阪，但不能乘坐东海道新干线。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              JAPAN RAIL PASS（7／14／21 日）→
            </KlookLink>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              或在 Klook 买单程票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>新干线、飞机与夜间巴士对比</span>
          <h2 className={styles.sectionTitle}>东京到大阪，新干线、飞机和夜间巴士哪个好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            对于大多数行程，新干线是首选。东京站到新大阪 2 小时 27 分，出发和抵达时都无需往返机场。最便宜的是 JR 夜间巴士，¥3,300 起，约需 8 小时 30 分；乘坐飞机还需计入前往羽田机场，以及从伊丹机场或关西机场前往市区的交通。
          </p>
          <Table
            head={["选项", "时间", "费用（成人 1 位，单程）", "市区之间的交通", "数据来源与核对日期"]}
            rows={altRows.map((r) => [r.option, r.time, r.cost, r.centre, r.source])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "smartEX 服务说明", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "西日本 JR 巴士 东京 ⇔ 大阪票价", href: "https://timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html" },
              { label: "JR 巴士关东 Dream 号时刻表（PDF）", href: "https://www.jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf" },
              { label: "ANA 东京 → 大阪航班", href: "https://www.ana.co.jp/en-jp/flights-from-tokyo-to-osaka" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            巴士票价由运营公司按日期设定。巴士发车及到达时间取自 JR 巴士关东时刻表中东京站至大阪站最早的班次。ANA 的金额是页面上显示的、近 48 小时内查到的往返票价，不保证能以该价格购票。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            途中想在京都停留吗？
            <Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>
              东京到京都交通
            </Link>
            比较了这一段的巴士与火车，
            <Link href="/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              京都到东京新干线攻略
            </Link>
            介绍回程。其他路段请看
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              新干线购票方式（英文）
            </Link>
            的表格，比较 smartEX、车站、Klook 与 JR Pass，以及超大件行李座席的规定。
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            从东京到大阪途中可以在名古屋下车吗？
          </h3>
          <p className={styles.bodyText}>
            可以，只要是乘车距离超过 100 公里的乘车券（基本车费）：JR东海允许在起点与终点之间的车站中途下车（出站后再进站），但不能走回头路。新干线特急券不适用中途下车规则，因此需要分别购买东京
            → 名古屋和名古屋 → 新大阪的特急券；smartEX 不能中途下车，出站后，未乘坐区间的车票即失效。规定于 2026 年 11 月 13 日在 JR东海的
            <a href="https://global.jr-central.co.jp/en/tickets/type/stopovers.html" target="_blank" rel="noopener">
              中途下车说明页
            </a>
            与 smart-ex.jp 核对。如何安排在名古屋停留当天的行程，请看
            <Link href="/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>
              东京到名古屋新干线攻略
            </Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>东京到大阪新干线怎么订票？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果想以最低价格购买指定席车票、免费改签并使用无需取纸质票的二维码车票，请使用 smartEX。如果已在日本且计划当天出发，可直接在车站购票。想和行程中的其他项目一起结账，用 Klook。smartEX
            从乘车日 1 年前的 5:30 起发售，到发车前 4 分钟为止，具体座席在乘车前 1 个月的 8:00 后确定。
          </p>
          <Table
            head={["购票渠道", "价格", "车票与取票", "改签与退票", "超大件行李座位"]}
            rows={bookingRows.map((r) => [r.route, r.price, r.ticket, r.cancel, r.bag])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "smartEX 服务说明", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "smartEX 超大件行李", href: "https://smart-ex.jp/en/entraining/oversized-baggage/" },
              { label: "JR东海 超大件行李", href: "https://global.jr-central.co.jp/en/info/oversized-baggage/" },
              { label: "JR东海与 JR西日本新闻稿（车站票价）", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
              { label: "japanrailpass.net 希望号与瑞穗号车票", href: "https://japanrailpass.net/en/use/special-ticket/" },
              { label: "Klook 东京 → 大阪铁路页面（规定显示在结账页面）" },
            ]}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 选择车次与座位等级 →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            东京到大阪新干线需要提前订座吗？
          </h3>
          <p className={styles.bodyText}>
            平日无需提前订座，但以下日期需要提前预订：这些期间希望号全车都是指定席，当天也无法购买希望号自由席车票，早间班次最先售罄。光号与回声号仍有自由席车厢，但 JR
            提醒可能非常拥挤。于 {EARLIER} 在 JR东海网站核对。
          </p>
          <ul className={styles.pickList}>
            {nozomiAllReservedPeriods.map((period) => (
              <li key={period}>
                <span className={styles.proIcon}>▸</span>
                <span><strong>{period}</strong></span>
              </li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            其他日期只有三种情况需要提前订座：携带三边长度之和为 161 至 250 厘米的行李时，需要预订带超大件行李放置区的指定席（未预订此类座席便携带超大件行李上车，需支付 ¥1,000，超过 250
            厘米的行李不能带上车）；需要按既定时间换乘其他交通工具；或想看富士山。自由席车厢无法提前预订上述两类座席。行李规定于 {OWN} 在 JR东海的
            <a href="https://global.jr-central.co.jp/en/info/oversized-baggage/" target="_blank" rel="noopener noreferrer">
              超大件行李说明页
            </a>
            核对。
          </p>
          <p className={styles.bodyText}>
            如果主要困扰是携带行李，而不是预订座席，可以让行李另外运送：Klook 上的 LuggAgent 当日配送，会把行李从东京地区的酒店送到大阪地区的酒店。预订前请在商品页确认两家酒店都在服务范围内，以及上午交运行李的截止时间。配送时间更长但价格更低的选择是大和运输的宅急便（TA-Q-BIN），不同尺寸行李的配送价格请看
            <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>
              日本行李配送（英文）
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={LUGGAGE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              东京 → 大阪当日行李配送 →
            </KlookLink>
          </div>

        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>富士山座位</span>
          <h2 className={styles.sectionTitle}>从东京前往大阪，坐在哪一侧能看到富士山？</h2>
          <p className={styles.bodyText}>
            列车向西行驶时，选择行进方向右侧的座席：普通车厢选 <strong>E 座</strong>，绿色车厢选 <strong>D 座</strong>。这是 JR东海官方指南推荐的观景座席。可在 smartEX
            的座位图上选择，或在售票处指定；能否看到取决于天气，JR东海也提醒可能看不到富士山。于 {EARLIER} 在
            <a href="https://global.jr-central.co.jp/en/goldenroute/shinkansen/" target="_blank" rel="noopener noreferrer">
              JR东海 Shinkansen Perfect Guide
            </a>
            核对。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>票价调整</span>
          <h2 className={styles.sectionTitle}>东京到大阪新干线票价会涨吗？</h2>
          <p className={styles.bodyText}>
            会，从 2027 年起。JR东海与 JR西日本于 2026 年 10 月 16 日宣布，<strong>自 2027 年 7 月 1 日起购买的希望号指定席车票</strong>，票价将上调，东京到新大阪从{" "}
            {WINDOW_NOZOMI} 调为 <strong>¥15,420</strong>。自 2027 年 12 月 15 日起乘车的绿色车厢车票，票价将从 ¥19,590 上调至 <strong>¥23,290</strong>。自由席票价不变，在这些日期之前购票的行程不受影响。新闻稿只列出车站价格，没有
            smartEX 价格。{EARLIER} 核对。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>抵达</span>
          <h2 className={styles.sectionTitle}>坐新干线到大阪后住哪里好？</h2>
          <p className={styles.bodyText}>
            推荐梅田或难波，这两个区域均可从新大阪站乘坐御堂筋线直达。新干线不经停大阪站，因此前往上述区域还需搭乘地铁；梅田只要两站，前往难波则需再乘坐几站，无需换乘。各区域比较请看
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>
              大阪住宿区域攻略（英文）
            </Link>
            。如果上午就到，1 日 {PRICES.osakaAmazingPass.adult} 的大阪周游卡可乘坐地铁并进入景点（运营方价格，于{" "}
            {dateLabel(PRICES.osakaAmazingPass.checked, LOCALE)} 核对）；
            <Link href="/guides/attractions/osaka-attractions-pass" style={linkStyle}>
              大阪周游卡费用对比表（英文）
            </Link>
            有详细计算，
            <Link href="/guides/attractions/osaka-2-day-itinerary" style={linkStyle}>
              大阪 2 天行程指南（英文）
            </Link>
            则提供接下来的游览安排。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              大阪周游卡 →
            </KlookLink>
            <KlookLink href={FOOD_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              道顿堀美食导览 →
            </KlookLink>
          </div>
        </section>

        <KlookStayAreas
          heading="大阪御堂筋线沿线酒店"
          intro="三个区域都在新大阪出发的御堂筋线上，因此可根据后续行程选择住宿区域，无需过多考虑如何抵达。"
          areas={stayAreas}
          mapPlace="umeda"
        />

        <KlookTripPrep
          label="与新干线一起预订"
          heading="抵达当天要预订的项目"
          intro="当天的 JR 列车行程已经确定。此外还需安排抵达后的午餐、市内交通、住宿和手机上网服务，以及如果从关西乘飞机回国，最后一天早上的行李配送。"
          items={arrivalPrep}
        />

        <KlookTourPicks
          heading="抵达第一天下午可以预订的行程"
          intro="中午前后到达的话，这两项活动就能安排好当天的行程。可预订日期与当前价格，请打开商品页确认。"
          tours={tourPicks}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>出发前</span>
          <h2 className={styles.sectionTitle}>乘车前别忘了准备的一件事</h2>
          <p className={styles.bodyText}>
            手机上网。smartEX 改签、二维码车票和晚点通知均需通过手机操作或查看，走出新大阪站后就需要使用地图。{" "}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              查看 Klook eSIM →
            </KlookLink>{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan" style={linkStyle}>
              日本 eSIM 推荐攻略
            </Link>
            比较了其他选择。
          </p>
        </section>

        <Related
          items={[
            { href: "/guides/attractions/japan-first-time-itinerary", title: "第一次去日本行程（2026）：9 天每日安排（英文）" },
            { href: "/guides/transport/shinkansen-guide", title: "新干线攻略 2026：车票、周游券与新手须知（英文）" },
            { href: "/zh-cn/guides/transport/tokyo-to-kyoto", title: "东京到京都新干线 2026：票价、车程时间与最便宜的方式" },
            { href: "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到东京新干线 2026：票价、车程时间与购票方式" },
            { href: "/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen", title: "东京到名古屋新干线 2026：票价、车程时间与购票方式" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 价格 2026：10 月 1 日新价格与是否划算" },
            { href: "/zh-cn", title: "简体中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>先订好座位，再安排大阪的行程</h2>
            <p className={styles.ctaBannerDesc}>
              想看富士山选 E 座，携带超大件行李时，选择带超大件行李放置区的指定席，持 JR Pass 就坐光号。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看东京 → 大阪车票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
