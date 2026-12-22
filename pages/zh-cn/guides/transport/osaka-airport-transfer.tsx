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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  jrHarukaUrl,
  kansaiAirportLimousineBus,
  klookEsim,
  luggageDeliveryCards,
  nankaiRapitUrl,
  osakaAirportArrivalPrep,
  osakaAirportStayAreas,
  osakaStayAreas,
} from "../../../../lib/klook-links";
import { pocketWifi } from "../../../../lib/pocket-wifi";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { AT_NIGHT, INBOUND_REL, airportTaxiSources, airportTaxiUrls } from "../../../../lib/inbound-partners";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";

// Simplified Chinese edition of /guides/transport/osaka-airport-transfer, as of 2026-12-08 (task
// jtk-20261207-TR02). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every fare, time, date and source is the English page's (westjr.co.jp, nankai.co.jp,
// kansai-airport.or.jp, kate.co.jp, okkbus.co.jp, greentomato-j.com as carried); nothing added and
// no first-hand claims.
// Title term: 关西机场到大阪市区 — the phrase Simplified results use for this trip
// (bring-you.info/zh-hans "大阪关西机场到难波", ekitan.com/zh-cn "HARUKA 特快列车",
// kintetsu.co.jp/foreign/chinese-kan/access/kix.html, pelago.com/zh Rapi:t listing).
// Klook ad id: the spare list in data/klook-adids.json was empty on 8 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// 2026-12-11 (task jtk-20261211-R01): the same airport x destination table, Uber / taxi / Klook
// door-to-door table, question headings and FAQ as the English page; Nankai's ¥970 ordinary fare
// (kensaku.nankai.co.jp), Kansai Airport's taxi table and Uber's route-page average as read there.
// 2026-12-22 (task jtk-20261222-R05): mirrors the English rebuild — every transfer mode x
// destination table (MK flat rates from mk-group.co.jp/osaka/airport/, Airport Taxi's ¥22,790
// fixed fare), the KIX → Namba group-size table, the late-arrival rows and FAQ. Uber's route-page
// average is no longer quoted: ride-app fares are not published by an operator.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/osaka-airport-transfer";
const TITLE = "关西机场到大阪市区交通 2026：南海 Rapi:t、HARUKA、利木津巴士";
const H1 = "关西机场到大阪市区交通 2026：难波、梅田、伊丹机场怎么去";
const DESC =
  "关西机场到大阪市区：难波乘 Rapi:t 34 分钟 ¥1,410，梅田乘 JR ¥1,210 或 HARUKA ¥1,900，巴士 ¥1,400，伊丹 ¥650。";

const CHECKED = dateLabel("2026-11-23", LOCALE);
const TAXI_CHECKED = dateLabel("2026-12-11", LOCALE);
const OLD_CHECKED = dateLabel("2026-11-06", LOCALE);
/** 所有交通方式表、人数分摊表和深夜抵达表于此日期再次核实。 */
const R05_CHECKED = "2026-12-22";
const MK_URL = "https://www.mk-group.co.jp/osaka/airport/";

const OFFICIAL_SOURCES = [
  { name: "JR 西日本 HARUKA 单程票", url: "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/" },
  { name: "南海 Rapi:t 电子车票", url: "https://www.nankai.co.jp/en_railway/ticket/rapit" },
  { name: "关西机场列车信息", url: "https://www.kansai-airport.or.jp/en/access/from-airport/train" },
  { name: "关西机场交通巴士票价", url: "https://www.kate.co.jp/en/timetable/" },
  { name: "大阪机场交通伊丹机场巴士", url: "https://www.okkbus.co.jp/en/timetable/U/" },
  { name: "关西机场交通 USJ 巴士", url: "https://www.kate.co.jp/en/timetable/detail/NU" },
  { name: "Green Tomato 关西机场拼车接送", url: "https://www.greentomato-j.com/eng/shuttle/kix.php" },
  { name: "南海车费查询", url: "https://kensaku.nankai.co.jp/pc/U1" },
  { name: "关西机场出租车车费", url: "https://www.kansai-airport.or.jp/en/access/from-airport/taxi" },
];

const SHARED_URL = klookFor("https://www.klook.com/en-US/activity/136895-shared-transfer-kansai-airport-to-osaka/", LOCALE);
const PRIVATE_URL = klookFor("https://www.klook.com/en-US/activity/15418-private-kansai-international-airport-transfers-osaka/", LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NAMBA_HOTELS_URL = klookFor(osakaStayAreas[1].url, LOCALE);
const UMEDA_HOTELS_URL = klookFor(osakaAirportStayAreas[2].url, LOCALE);
const LIMO_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1265375&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F18203-kansai-airport-one-way-transfer-osaka%2F",
  LOCALE,
);
const LIMO_NEXT_URL = klookFor(kansaiAirportLimousineBus.url, LOCALE);
const JR_PASS_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F",
  LOCALE,
);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const note = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>{label}</a>
);

/** 表 1：机场 × 目的地。最快方式、车程、票价、最便宜方式、晚到。第一行是结论。 */
const answerRows = [
  { route: "结论", fastest: "难波：Rapi:t；梅田、新大阪、京都：HARUKA；USJ：巴士；从伊丹机场：巴士", time: "34–75 分钟", fare: "¥1,410–¥2,700", cheapest: "难波：南海机场急行 ¥970；梅田：JR 快速 ¥1,210；伊丹机场：巴士 ¥650", late: "午夜后只有开往大阪站的巴士（0:15）；其他情况选提前预订的专车或出租车" },
  { route: "关西机场 → 难波 / 心斋桥", fastest: "南海 Rapi:t", time: "最快 34 分钟", fare: "¥1,410（电子车票）", cheapest: "南海机场急行，¥970，约 43 分钟", late: "OCAT 末班巴士 21:25；深夜巴士停运；出租车约 ¥23,320" },
  { route: "关西机场 → 梅田 / 大阪站", fastest: "JR HARUKA", time: "约 45–50 分钟", fare: "¥1,900（HARUKA 单程票）", cheapest: "JR 关西机场快速，¥1,210，约 65–70 分钟", late: "可以：巴士 23:45（¥1,800）和 0:15（¥2,700，无现金）" },
  { route: "关西机场 → 新大阪", fastest: "JR HARUKA", time: "约 50 分钟", fare: "¥1,900（HARUKA 单程票）", cheapest: "JR HARUKA，¥1,900", late: "HARUKA 末班约 22:16；出租车约 ¥25,480" },
  { route: "关西机场 → 日本环球影城", fastest: "利木津巴士", time: "约 1 小时 10 分钟", fare: "¥1,800", cheapest: "利木津巴士，¥1,800", late: "第 1 航站楼末班 17:10；出租车约 ¥21,970" },
  { route: "关西机场 → 京都", fastest: "JR HARUKA", time: "约 75 分钟", fare: "¥2,700（HARUKA 单程票）", cheapest: "JR HARUKA，¥2,700（巴士 ¥2,800）", late: "HARUKA 末班约 22:16，末班巴士 23:20" },
  { route: "伊丹机场 → 梅田", fastest: "利木津巴士", time: "约 25–30 分钟", fare: "¥650", cheapest: "利木津巴士，¥650", late: "只有国内航班；请对照航班时间确认末班巴士" },
  { route: "伊丹机场 → 难波", fastest: "利木津巴士", time: "约 30 分钟", fare: "¥650", cheapest: "利木津巴士，¥650", late: "只有国内航班；请对照航班时间确认末班巴士" },
  { route: "关西机场 → 伊丹机场", fastest: "直达利木津巴士", time: "约 70–75 分钟", fare: "¥2,200", cheapest: "直达利木津巴士，¥2,200", late: "第 1 航站楼末班 19:10；出租车约 ¥28,630" },
];

/**
 * 表 2（R05，2026-12-22）：所有交通方式 × 目的地（关西机场 → 难波 / 梅田 / 京都、伊丹机场 → 梅田），
 * 加行李和深夜抵达两列。第一行是结论。不写 Klook 价格；网约车车费没有运营方公布，也不写金额。
 */
const transferRows = [
  { mode: "结论", namba: "列车 ¥970–¥1,410", umeda: "列车 ¥1,210–¥1,900", kyoto: "HARUKA ¥2,700", itami: "巴士 ¥650", bags: "大件行李或 3 人以上：选按车计价的接送", late: "0:15 之后：提前预订的车或出租车" },
  { mode: "列车（南海 / JR）", namba: "机场急行 ¥970，43 分钟 · Rapi:t ¥1,410，34 分钟", umeda: "JR 快速 ¥1,210，65–70 分钟 · HARUKA ¥1,900，47 分钟", kyoto: "HARUKA ¥2,700，75 分钟", itami: "单轨电车 ¥200 + 阪急", bags: "自己搬；Rapi:t 和 HARUKA 有行李架", late: "HARUKA 末班约 22:16" },
  { mode: "利木津巴士", namba: "到 OCAT ¥1,400，50 分钟", umeda: "¥1,800，60 分钟", kyoto: "¥2,800，85–90 分钟", itami: "¥650，25–30 分钟", bags: "放进行李舱，无需预约", late: "大阪站 23:45 和 0:15（¥2,700，无现金）；京都 23:20" },
  { mode: "拼车接送", namba: "Green Tomato 每人 ¥8,800", umeda: "Green Tomato 每人 ¥8,800", kyoto: "Yasaka 每人 ¥4,300", itami: "—", bags: "Green Tomato：每人 2 件行李", late: "Green Tomato 仅限 5:00–20:30 抵达；Yasaka 须提前 2 天 12:00 前预约" },
  { mode: "定额出租车（MK）", namba: "中央区 ¥15,400，浪速区 ¥14,800", umeda: "北区 ¥16,400", kyoto: "¥23,800 起（八条口）", itami: "北区 ¥5,700", bags: "按车计价；埃尔法（5 座）+¥2,000，海狮（9 座）+¥8,000", late: "必须预约，24 小时预约电话；过路费和机场停车费另付" },
  { mode: "定额专车（Airport Taxi）", namba: "¥22,790（大阪市内各区）", umeda: "¥22,790", kyoto: "¥32,860（京都市中心各区）", itami: "¥22,790（大阪市内）", bags: "埃尔法：最多 5 人、1–4 件行李箱；无儿童座椅", late: "全天 24 小时；22:00–5:59 加收 ¥3,500；含过路费" },
  { mode: "打表出租车", namba: "含过路费约 ¥23,320，50 分钟", umeda: "约 ¥24,400，50 分钟", kyoto: "约 ¥43,150，100 分钟", itami: "—", bags: "视车辆后备箱空间而定", late: "出租车乘车处通宵；22:00–5:00 加收 20%" },
  { mode: "专车接送（Klook）", namba: "在 Klook 查看价格", umeda: "在 Klook 查看价格", kyoto: "在 Klook 查看价格", itami: "在 Klook 查看价格", bags: "预订时选择车型", late: "商品页面注明提供 24 小时服务" },
  { mode: "Uber、DiDi、GO（App）", namba: "车费以 App 显示为准", umeda: "车费以 App 显示为准", kyoto: "车费以 App 显示为准", itami: "—", bags: "视派来的车辆而定", late: "第 1、第 2 航站楼设有网约车乘车处" },
];

/**
 * 表 3（R05）：关西机场 → 难波（中央区），按人数计算的全组费用。MK = 定额 ¥15,400 + 过路费 ¥2,260
 * （关西机场到大阪市中心的估算）+ 关西机场停车费 ¥1,000；5 人 = 埃尔法（+¥2,000）。Airport Taxi 的
 * 埃尔法可坐 5 人，含过路费。关西机场没有写明打表出租车的乘坐人数，所以 5 人一栏留空。
 */
const groupRows = [
  { mode: "结论", p1: "列车", p2: "列车", p3: "列车", p4: "列车（坐车每人多 ¥3,255）", p5: "列车（坐车每人多 ¥2,722）" },
  { mode: "南海机场急行（每人 ¥970）", p1: "¥970", p2: "¥1,940", p3: "¥2,910", p4: "¥3,880", p5: "¥4,850" },
  { mode: "Rapi:t（每人 ¥1,410）", p1: "¥1,410", p2: "¥2,820", p3: "¥4,230", p4: "¥5,640", p5: "¥7,050" },
  { mode: "MK 定额出租车，含过路费和停车费", p1: "¥18,660", p2: "¥18,660", p3: "¥18,660", p4: "¥18,660", p5: "¥20,660" },
  { mode: "— MK 每人", p1: "¥18,660", p2: "¥9,330", p3: "¥6,220", p4: "¥4,665", p5: "¥4,132" },
  { mode: "Airport Taxi（定额，含过路费）", p1: "¥22,790", p2: "¥22,790", p3: "¥22,790", p4: "¥22,790", p5: "¥22,790" },
  { mode: "打表出租车（约）", p1: "¥23,320", p2: "¥23,320", p3: "¥23,320", p4: "¥23,320", p5: "—" },
];

const kixOptions = [
  { option: "南海 Rapi:t 到难波", time: "34–38 分钟", price: "电子车票 ¥1,410", bestFor: "难波、道顿堀" },
  { option: "南海机场急行到难波", time: "约 43 分钟", price: "基本车费 ¥970", bestFor: "不买指定席车票去难波" },
  { option: "JR HARUKA 到天王寺", time: "约 30 分钟", price: "优惠价 ¥1,600", bestFor: "天王寺、阿倍野" },
  { option: "JR HARUKA 到大阪站", time: "约 45–50 分钟", price: "优惠价 ¥1,900", bestFor: "梅田" },
  { option: "JR 关西机场快速到大阪站", time: "约 65–70 分钟", price: "¥1,210", bestFor: "省钱去梅田，ICOCA" },
  { option: "JR HARUKA 到新大阪", time: "约 50 分钟", price: "优惠价 ¥1,900", bestFor: "换乘新干线" },
  { option: "利木津巴士到难波（OCAT）", time: "约 50 分钟", price: "¥1,400", bestFor: "行李多，难波" },
  { option: "利木津巴士到大阪站", time: "约 60 分钟", price: "¥1,800", bestFor: "行李多，梅田" },
  { option: "利木津巴士到上本町", time: "约 55 分钟", price: "¥1,800", bestFor: "上本町、心斋桥" },
  { option: "专车接送（Klook）", time: "到酒店门口", price: "按车计价，见 Klook", bestFor: "家庭、团体" },
  { option: "打表出租车到大阪北区", time: "约 50 分钟", price: "含过路费约 ¥24,400", bestFor: "团体，到酒店门口" },
];

const fareRows = [
  { route: "关西机场 → 难波", service: "南海机场急行，普通车票或 ICOCA", adult: "¥970", child: "—", source: "南海车费查询，2026-12-11" },
  { route: "关西机场 → 难波", service: "Rapi:t 电子车票，普通座", adult: "¥1,410", child: "¥710", source: "南海" },
  { route: "关西机场 → 难波", service: "Rapi:t 电子车票，超级座位（Super Seat）", adult: "¥1,590", child: "¥910", source: "南海" },
  { route: "关西机场 → 大阪站", service: "JR 关西机场快速，普通车票或 ICOCA", adult: "¥1,210", child: "—", source: "关西机场" },
  { route: "关西机场 → 天王寺", service: "HARUKA 单程票", adult: "¥1,600", child: "¥800", source: "JR 西日本" },
  { route: "关西机场 → 大阪、新大阪", service: "HARUKA 单程票", adult: "¥1,900", child: "¥950", source: "JR 西日本" },
  { route: "关西机场 → 京都", service: "HARUKA 单程票", adult: "¥2,700", child: "¥1,350", source: "JR 西日本" },
];

const itamiBusRows = [
  { item: "单程票价", value: "成人 ¥2,200，儿童 ¥1,100" },
  { item: "往返", value: "成人 ¥4,000，14 天内有效" },
  { item: "车程", value: "伊丹机场到第 1 航站楼约 1 小时 10 分钟至 1 小时 15 分钟" },
  { item: "关西机场第 1 航站楼出发", value: "每天 8 班：7:30、8:50、10:00、11:00、12:00、14:50、17:50、19:10" },
  { item: "大阪（伊丹）机场出发", value: "每天 9 班：7:00、8:10、10:40、11:40、12:40、14:40、15:40、17:40、20:20" },
  { item: "预约", value: "不接受预约，先到先上车" },
  { item: "伊丹机场乘车处", value: "5 号乘车处发车" },
];

const itmOptions = [
  { option: "利木津巴士到梅田", time: "约 25–30 分钟", price: "¥650", bestFor: "梅田酒店、大阪站" },
  { option: "利木津巴士到难波", time: "约 30 分钟", price: "¥650", bestFor: "难波、道顿堀（10 号乘车处）" },
  { option: "利木津巴士到新大阪", time: "约 25 分钟", price: "¥510", bestFor: "换乘新干线" },
  { option: "单轨电车到萤池，再换乘阪急", time: "单轨电车约 3 分钟", price: "单轨电车 ¥200，阪急车费另付", bestFor: "全程坐电车到梅田" },
];

const kyotoRows = [
  { option: "JR HARUKA", time: "约 75 分钟", price: "单程优惠价 ¥2,700", note: "直达京都站" },
  { option: "利木津巴士", time: "约 1 小时 25 分钟至 1 小时 30 分钟", price: "¥2,800", note: "到京都站八条口" },
];

const lateRows = [
  { option: "JR HARUKA", last: "关西机场约 22:16", note: "约 23:03 到达大阪站。" },
  { option: "利木津巴士到难波（OCAT）", last: "第 1 航站楼约 21:25", note: "¥1,400。" },
  { option: "利木津巴士到京都", last: "第 1 航站楼约 23:20", note: "¥2,800。" },
  { option: "利木津巴士到大阪站", last: "第 1 航站楼 23:45", note: "¥1,800，按普通票价的末班车。" },
  { option: "深夜巴士到大阪站", last: "第 1 航站楼 0:15", note: "约 1:13 到达大阪站。成人 ¥2,700，儿童 ¥1,350（11 月 23 日核实）。只能无现金支付，满员时不加开班次。" },
  { option: "专车（Klook）", last: "提前预订，任何时间", note: "Klook 将其关西机场专车接送商品页面注明提供 24 小时服务。按车计价，出发前预订。" },
  { option: "定额专车（Airport Taxi）", last: "全天 24 小时，提前预订", note: "到大阪市内各区 ¥22,790，含过路费，22:00 至 5:59 加收 ¥3,500。1:00–4:00 的预订只有在两天前 18:00 之前可以免费取消。" },
  { option: "定额出租车（MK）", last: "提前预订", note: "到中央区（难波）¥15,400，到北区（梅田）¥16,400，过路费和关西机场停车费 ¥1,000 另付；预约电话 24 小时开放。" },
  { option: "深夜巴士到南海难波", last: "停运", note: "关西机场交通公司显示该线路目前停运。" },
  { option: "出租车", last: "通宵", note: "根据关西机场的车费页面，22:00 至 5:00 加收 20%，所以到难波约 ¥27,530（车费 ¥21,060 + 20%，再加过路费 ¥2,260）。" },
  { option: "Uber、DiDi、GO", last: "视附近车辆而定", note: "关西机场在第 1、第 2 航站楼标有网约车乘车处；车费以 App 显示为准。" },
];

const harukaVsRapitRows = [
  { feature: "运营公司", haruka: "JR 西日本", rapit: "南海（私营铁路）" },
  { feature: "单程票价", haruka: "大阪或新大阪 ¥1,900，京都 ¥2,700（优惠价）", rapit: "¥1,410（电子车票）" },
  { feature: "车程", haruka: "天王寺 30、大阪 45–50、新大阪 50、京都 75 分钟", rapit: "到难波最快 34 分钟" },
  { feature: "可用 JR Pass", haruka: "可以", rapit: "不可以" },
  { feature: "JR 关西地区周游券", haruka: "可乘自由席", rapit: "不可以" },
  { feature: "直达", haruka: "天王寺、大阪、新大阪、京都", rapit: "难波" },
  { feature: "优惠车票", haruka: "HARUKA 单程票", rapit: "Rapi:t 电子车票" },
];

const destinationRows = [
  { dest: "难波（道顿堀、心斋桥）", pick: "南海 Rapi:t", note: "最快 34 分钟直达，不用换乘。" },
  { dest: "梅田 / 大阪站", pick: "HARUKA", note: "约 45 分钟直达。利木津巴士约 60 分钟。" },
  { dest: "天王寺", pick: "HARUKA", note: "JR HARUKA 约 30 分钟直达。" },
  { dest: "新大阪", pick: "HARUKA", note: "约 50 分钟直达，方便换乘新干线。" },
  { dest: "上本町", pick: "利木津巴士", note: "约 55 分钟，不用换乘列车，¥1,800。" },
  { dest: "京都", pick: "HARUKA", note: "约 75 分钟直达，不用换乘（单程优惠价 ¥2,700，或使用 JR Pass）。" },
];

const harukaPoints = [
  {
    title: "可以使用 JR Pass",
    desc: "HARUKA 由 JR 西日本运营，可以使用日本铁路通票（JR Pass）。持通票的旅客可以在关西机场站的 JR 售票处预订座位，JR 西日本公布的售票处营业时间为早上 5:30 至晚上 11:00。",
  },
  {
    title: "直达大阪、京都和新大阪",
    desc: "HARUKA 从关西机场直达天王寺（约 30 分钟）、大阪站（约 45–50 分钟）、新大阪（约 50 分钟）和京都（约 75 分钟）。如果你要继续前往京都，或在新大阪换乘新干线，搭乘 HARUKA 的这段行程均无须换乘。",
  },
  {
    title: "面向外国游客的单程优惠票",
    desc: "JR 西日本的 HARUKA 单程票适用于持外国护照、以短期停留（Temporary Visitor）身份入境日本的旅客。JR 西日本表示这款车票无法在日本境内购买，所以请在出发前购票。ICOCA 卡需要另外在车站售票机购买。",
  },
  {
    title: "白天每 30 至 40 分钟一班",
    desc: "关西机场公布的班次为早上 9 点至晚上 8 点每 30 至 40 分钟一班，其他时段每小时一班。首班车工作日约早上 6:31、周末及节假日约早上 6:40 发车，末班车约晚上 10:16 发车。",
  },
];

const rapiTPoints = [
  {
    title: "去难波最快",
    desc: "南海公布的关西机场到难波最短车程为 34 分钟。难波站方便前往道顿堀及心斋桥，与梅田并列为大阪两大交通枢纽。",
  },
  {
    title: "不能使用 JR Pass",
    desc: "Rapi:t 由南海私营铁路运营，不属于 JR，所以仅凭 JR Pass 无法乘坐。南海出售将车费与特急券合在一起的 Rapi:t 电子车票，仅限所选的一天使用；未使用的车票在发车前 5 分钟之前可以在 App 内退票。",
  },
  {
    title: "两种座位，车程相同",
    desc: "乘坐 Rapi:t 除车费外还需要特急券：成人普通座 ¥700，超级座位 ¥910；在车上购买加收 ¥300，通过南海电铁的免纸质车票服务购买可节省 ¥150。两种座位在同一列车上，超级座位提供更宽敞的空间，车程则相同。",
  },
];

const tips = [
  {
    title: "关西机场建在人工岛上，请预留更多时间",
    desc: "关西国际机场建于大阪湾的人工岛上，所有公路和铁路都经过同一座桥。返程赶飞机时请预留更多时间。",
  },
  {
    title: "确认你降落的航站楼",
    desc: "利木津巴士先停第 2 航站楼，约 15 分钟后再停第 1 航站楼。本页的时间都是第 1 航站楼的发车时间，所以抵达第 2 航站楼的旅客须留意该航站楼较早的巴士发车时间。",
  },
  {
    title: "在车站购买 ICOCA",
    desc: "ICOCA 是关西地区的交通 IC 卡。JR 西日本表示可以在关西机场站的售票机购买，但不能用信用卡购买，所以请准备一些现金。",
  },
  {
    title: "持 JR Pass 的旅客请乘坐 HARUKA",
    desc: "如果你持有 JR Pass，并且要去大阪、京都或新大阪，可以乘坐 HARUKA。抵达后在车站的 JR 售票处预订座位，因为 Rapi:t 的车票对持通票的旅客来说是额外费用。",
  },
  {
    title: "伊丹机场离市区比关西机场近得多",
    desc: "伊丹机场（ITM）只有日本国内航班，位于大阪市中心北面。利木津巴士到梅田约 25 至 30 分钟，所以从国内航班进市区的时间很短。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "关西机场去大阪市区最好的方式是什么？",
    a: "大多数酒店坐列车最好：去难波乘南海 Rapi:t，用 Rapi:t 电子车票最快 34 分钟，¥1,410；去大阪站（梅田）或新大阪乘 JR HARUKA，用 HARUKA 单程票约 45 至 50 分钟，¥1,900。利木津巴士到难波（OCAT）¥1,400，到大阪站和日本环球影城 ¥1,800，行李放进行李舱。",
  },
  {
    q: "关西机场到难波最便宜的方式是什么？",
    a: "南海机场急行：基本车费 ¥970，约 43 分钟，不需要指定席车票，可以用 ICOCA。Rapi:t 用电子车票 ¥1,410，贵 ¥440，快约 9 分钟；利木津巴士到 OCAT 约 50 分钟，¥1,400。",
  },
  {
    q: "大阪机场专车接送多少钱？",
    a: "按车计价，不按人计价：从关西机场出发，MK 定额出租车到中央区（难波）¥15,400、到北区（梅田）¥16,400，过路费和停车费 ¥1,000 另付，到难波合计约 ¥18,660；Airport Taxi 的定额车费到大阪市内各区 ¥22,790，含过路费；打表出租车约 ¥23,320。4 人同行时，MK 每人约 ¥4,665，而 Rapi:t 是 ¥1,410，所以坐车换来的是门到门的舒适，而不是省钱。",
  },
  {
    q: "深夜抵达关西机场怎么办？",
    a: "HARUKA 末班车约 22:16 发车（约 23:03 到大阪站）。列车结束后，开往大阪站的利木津巴士 23:45 发车（¥1,800），只能无现金支付的深夜巴士 0:15 发车（¥2,700，约 1:13 到达）；开往京都的末班巴士 23:20。之后只能乘坐出发前预订的车（Airport Taxi 22:00 至 5:59 加收 ¥3,500）或出租车，出租车 22:00 至 5:00 加收 20%。Green Tomato 等拼车接送只接 20:30 前抵达的旅客。",
  },
  {
    q: "关西机场怎么去伊丹机场？",
    a: "乘坐直达利木津巴士：约 1 小时 10 至 15 分钟，成人 ¥2,200，关西机场第 1 航站楼每天 8 班（末班 19:10），不接受预约。出租车含过路费约 ¥28,630。从伊丹机场进市区，巴士到梅田或难波约 30 分钟，¥650。",
  },
];

const ninjaWifi = pocketWifi("ninja-wifi");

const arrivalPrep = [
  withKlookLocale(osakaAirportArrivalPrep[0], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "巴士乘车处、换乘站台和酒店地图都要在手机上查看，出发前在家安装好，入境后就能上网。",
  }),
  {
    label: "机场取还的随身 WiFi",
    why: "适合多人同行或旧款手机，可以代替 eSIM。需要在机场柜台领取和归还，航班太早或太晚时要留意柜台营业时间。",
    ctaLabel: "查看 WiFi 租赁 →",
    url: klookFor(ninjaWifi.affiliateUrl, LOCALE),
  },
  withKlookLocale(osakaAirportArrivalPrep[1], LOCALE, {
    label: "大阪周游卡",
    ctaLabel: "查看大阪周游卡 →",
    why: "进入市区后使用：包含大阪地铁、市营公交车和 40 多处设施的门票，但两条机场线路和日本环球影城都不能使用。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[2], LOCALE, {
    label: "JR 关西地区周游券",
    ctaLabel: "查看 JR 关西地区周游券 →",
    why: "如果你还要坐 JR 去京都、奈良或姬路，值得比较一下价格，因为 JR 西日本的这款周游券可以乘坐 HARUKA 的自由席。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[3], LOCALE, {
    label: "梅田酒店",
    ctaLabel: "在 Klook 查看梅田酒店 →",
    why: "HARUKA 停靠大阪站，所以住梅田从关西机场一趟车就到，伊丹机场的利木津巴士也到这一带。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[4], LOCALE, {
    label: "难波酒店",
    ctaLabel: "在 Klook 查看难波酒店 →",
    why: "Rapi:t 的终点站在难波，住在这里长途飞行后不用再换乘列车。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[5], LOCALE, {
    label: "日本环球影城周边酒店（环球城）",
    ctaLabel: "在 Klook 查看环球城酒店 →",
    why: "适合以乐园为主要目的的行程。从环球城站（Universal City Station）步行到乐园大门约 5 分钟。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[6], LOCALE, {
    label: "大阪美食之旅",
    ctaLabel: "查看大阪美食之旅 →",
    why: "第一个晚上离开道顿堀主街的安排，不需要自己规划路线。",
  }),
  withKlookLocale(osakaAirportArrivalPrep[7], LOCALE, {
    label: "京都、奈良一日游",
    ctaLabel: "查看一日游 →",
    why: "从大阪出发的导览一日游，一次预订就包含清水寺、伏见稻荷和奈良公园。",
  }),
  withKlookLocale(luggageDeliveryCards.osakaAirportTransfer, LOCALE, {
    label: "关西机场行李寄送",
    ctaLabel: "查看行李寄送 →",
    why: "回程时使用：在大阪或京都的酒店将行李交给寄送服务，到关西机场领取，最后一个早上就不用拖着箱子坐车。请在服务商页面确认你的酒店是否在服务范围内，以及交件截止时间。",
  }),
];

const stayAreas = [
  withKlookLocale(osakaAirportStayAreas[0], LOCALE, {
    area: "难波",
    why: "南海 Rapi:t 从关西机场约 40 分钟直达，不用换乘。",
  }),
  withKlookLocale(osakaAirportStayAreas[1], LOCALE, {
    area: "天王寺",
    why: "JR HARUKA 在市区的第一个停靠站，距关西机场 30 分钟，可以使用 JR Pass。",
  }),
  withKlookLocale(osakaAirportStayAreas[2], LOCALE, {
    area: "梅田 / 大阪站",
    why: "可以乘 HARUKA（经天王寺或新大阪）或两座机场的利木津巴士到达；如果要换乘新干线，这里更适合作为住宿区域。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "关西机场到大阪市区" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows, boldFirst = false }: { head: string[]; rows: ReactNode[][]; boldFirst?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={`${h}-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i} style={boldFirst && i === 0 ? { fontWeight: 700 } : undefined}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

function Points({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className={styles.stepsList}>
      {items.map((point, i) => (
        <div key={i} className={styles.stepCard}>
          <span className={styles.stepNum}>{i + 1}</span>
          <div className={styles.stepBody}>
            <p className={styles.stepTitle}>{point.title}</p>
            <p className={styles.stepDesc}>{point.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ZhCnOsakaAirportTransferPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            从关西机场（KIX）和伊丹机场到难波、梅田、新大阪、USJ 和京都最快的方式，一张表看清；再把专车接送、定额出租车、拼车和网约车放在一起比较，并算出 1 至 5 人的费用。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "机场 × 目的地对照表", "专车、出租车与列车比较"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <p className={styles.bodyText}>
          <strong>从关西机场到难波，最便宜的是南海机场急行，¥970，约 43 分钟；最快的是 Rapi:t，最快 34 分钟，¥1,410</strong>；到梅田乘 JR HARUKA ¥1,900，约 47 分钟；从伊丹机场乘巴士到梅田 ¥650。<strong>提前预订的车按车计价</strong>：MK 定额出租车到难波含过路费和机场停车费约 ¥18,660，Airport Taxi 的定额车费到大阪市内各区 ¥22,790。<strong>所以即使 4 人同行（每人约 ¥4,665，而 Rapi:t 是 ¥1,410），列车仍然更便宜；3 人以上带大件行李箱、带小孩，或 22:00 之后降落时，再选择订车。</strong>
        </p>
        <p className={styles.bodyText}>
          深夜抵达时，HARUKA 末班车约 22:16，开往大阪站的末班巴士 0:15（只能无现金支付）；之后只能乘坐提前预订的车，或加收 20% 的出租车。南海、JR 西日本、关西机场、关西机场交通、MK 和 Airport Taxi 的票价于{dateLabel(R05_CHECKED, LOCALE)}再次核实；伊丹机场巴士于{CHECKED}核实。
        </p>

        <section className={styles.comparisonSection} id="by-destination">
          <span className={styles.sectionLabel}>机场 × 目的地</span>
          <h2 className={styles.sectionTitle}>关西机场去大阪市区最好的方式是什么？</h2>
          <p className={styles.bodyText}>
            去难波坐 Rapi:t，去梅田、新大阪或京都坐 HARUKA；去 USJ 或带大件行李坐利木津巴士；多人带行李同行或午夜后降落，就提前订车。在下表找到你的抵达机场和酒店区域：第一行是结论，最后一列列出深夜抵达时仍可搭乘的交通工具。
          </p>
          <SimpleTable
            head={["机场 → 区域", "最快方式", "车程", "成人票价", "最便宜方式", "深夜抵达"]}
            rows={answerRows.map((r) => [r.route, r.fastest, r.time, r.fare, r.cheapest, r.late])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            最近核实日期：2026-12-11（Rapi:t、南海基本车费、HARUKA、关西机场利木津巴士和关西机场出租车车费表；JR 快速和伊丹机场巴士为 2026-11-23）。均为成人单程票价；HARUKA 票价为 JR 西日本面向持外国护照、短期停留（Temporary Visitor）身份旅客的 HARUKA 单程票，无法在日本境内购买。巴士时间为第 1 航站楼发车时间，道路拥堵时耗时更长；出租车车费为关西机场公布的含过路费大致金额。资料来源：{" "}
            {OFFICIAL_SOURCES.map((s, i) => (
              <span key={s.url}>
                {ext(s.url, s.name)}
                {i < OFFICIAL_SOURCES.length - 1 ? "、" : "。"}
              </span>
            ))}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 关西机场拼车接送到大阪 →
            </KlookLink>
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 关西机场专车接送（全天服务）→
            </KlookLink>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook HARUKA 车票 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook Rapi:t 车票 →
            </KlookLink>
            <KlookLink href={ESIM_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              落地就能用的日本 eSIM →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            抵达前要预订什么？
          </h3>
          <p className={styles.bodyText}>
            指定席车票和手机上网是出发前要准备好的两件事：HARUKA 单程票不在日本境内销售，而出发前安装好的 eSIM 在巴士乘车处就能用。多人同行或深夜抵达时可以选专车。如果还没订酒店，先按列车来选：{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>大阪住宿区域（英文）</Link>比较了难波（Rapi:t）与梅田、新大阪（HARUKA）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={NAMBA_HOTELS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 难波酒店 →
            </KlookLink>
            <KlookLink href={UMEDA_HOTELS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 梅田酒店 →
            </KlookLink>
          </div>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>预订机场交通和到达后的住宿</h2>
          <div className={styles.sameDayGrid}>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>关西机场 → 大阪 / 京都</span>
              <span className={styles.sameDayTitle}>{"JR HARUKA 机场特急"}</span>
              <span className={styles.sameDayWhy}>从关西机场到天王寺、新大阪和京都，住梅田、新大阪或京都时选这趟列车。</span>
              <span className={styles.sameDayCta}>查看 HARUKA 车票 →</span>
            </KlookLink>
            <KlookLink href={RAPIT_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>关西机场 → 难波</span>
              <span className={styles.sameDayTitle}>{"南海 Rapi:t 车票"}</span>
              <span className={styles.sameDayWhy}>从关西机场一趟车到难波，住难波或心斋桥的酒店时选这趟列车。</span>
              <span className={styles.sameDayCta}>查看 Rapi:t 车票 →</span>
            </KlookLink>
            <KlookLink href={LIMO_NEXT_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>关西机场 → 酒店附近站点</span>
              <span className={styles.sameDayTitle}>{"关西机场利木津巴士（单程）"}</span>
              <span className={styles.sameDayWhy}>坐在巴士座位上到大阪站、难波、京都和日本环球影城，带着行李也不用换乘列车。</span>
              <span className={styles.sameDayCta}>查看利木津巴士 →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.namba, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>大阪住宿</span>
              <span className={styles.sameDayTitle}>{`${HOTEL_AREAS.namba.name["zh-cn"]}酒店`}</span>
              <span className={styles.sameDayWhy}>{HOTEL_AREAS.namba.feature["zh-cn"]}</span>
              <span className={styles.sameDayCta}>在 Klook 查看酒店 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            以上链接通往 Klook，Klook 支付的佣金不会让你多付费用。价格和可预订情况以 Klook 为准，请在服务商页面选择出行日期确认。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>最便宜</span>
          <h2 className={styles.sectionTitle}>关西机场到难波最便宜的方式是什么？</h2>
          <p className={styles.bodyText}>
            最便宜的是南海机场急行：基本车费 ¥970，约 43 分钟，不需要指定席车票，可以用 ICOCA。Rapi:t 用电子车票 ¥1,410，贵 ¥440，但有对号座位、快约 9 分钟；利木津巴士到 OCAT 约 50 分钟，¥1,400。去梅田最便宜的是 JR 关西机场快速，¥1,210，约 65 至 70 分钟；持 JR Pass 乘坐 HARUKA 不需要额外付费。最近核实日期：2026-12-11，{ext(OFFICIAL_SOURCES[7].url, "南海车费查询")}（关西机场–难波，42.8 公里）、{ext(OFFICIAL_SOURCES[2].url, "关西机场列车信息")}。
          </p>
          <p className={styles.bodyText}>
            JR 快速停靠站多，从日根野及天王寺站开始，车内乘客较多，带大件行李时坐 HARUKA 或巴士更轻松。进入市区后，我们的{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>大阪交通指南（英文）</Link>介绍了地铁和一日券。
          </p>
        </section>

        <section className={styles.comparisonSection} id="door-to-door">
          <span className={styles.sectionLabel}>专车、拼车、出租车与列车</span>
          <h2 className={styles.sectionTitle}>大阪机场专车接送多少钱？</h2>
          <p className={styles.bodyText}>
            专车按车计价：从关西机场出发，MK 定额出租车到中央区（难波）¥15,400、到北区（梅田）¥16,400，过路费另付；Airport Taxi 的定额车费到大阪市内各区 ¥22,790，含过路费。拼车接送按人计价（到大阪酒店 ¥8,800，到京都 ¥4,300），列车或巴士每人 ¥650 至 ¥2,800。
          </p>
          <SimpleTable
            head={["交通方式", "关西机场 → 难波", "关西机场 → 梅田", "关西机场 → 京都", "伊丹机场 → 梅田", "行李", "深夜抵达"]}
            rows={transferRows.map((r) => [r.mode, r.namba, r.umeda, r.kyoto, r.itami, r.bags, r.late])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            最近核实日期：{R05_CHECKED}。{ext(OFFICIAL_SOURCES[8].url, "关西机场出租车页面")}（含过路费的打表车费、22:00–5:00 加收 20%、MK 到京都的示例、Yasaka 拼车和网约车乘车处）、{" "}
            {ext(MK_URL, "MK 机场定额车费表")}（单程按车计价，过路费另付，关西机场接机停车费 ¥1,000，伊丹机场 ¥300）、{" "}
            {ext(airportTaxiSources.rates, "Airport Taxi 车费表")}（按车计价，含过路费）、{" "}
            {ext(OFFICIAL_SOURCES[6].url, "Green Tomato")}、{ext(OFFICIAL_SOURCES[3].url, "关西机场交通")}、{ext(OFFICIAL_SOURCES[1].url, "南海")}和{ext(OFFICIAL_SOURCES[0].url, "JR 西日本")}。Klook 的价格随日期和车型变化，网约车车费在 App 内决定，所以本页都不列出。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-transfer-table">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 预订关西机场专车接送 →
            </KlookLink>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 关西机场拼车接送 →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi：关西机场到大阪每车 ¥22,790 →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.86rem", color: "var(--text-muted)" }}>
            Airport Taxi 的埃尔法最多可坐 5 人、放 1–4 件行李箱；司机在机场免费等候 30 分钟，前一天日本时间 18:00 之前可以免费取消，22:00–5:59 加收 {AT_NIGHT}。不提供儿童座椅，带幼儿的家庭请询问 Klook 的商品页面或 MK。（联盟链接。）
          </p>
          <p className={styles.bodyText}>
            住在乐园附近？我们的{" "}
            <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={linkStyle}>USJ 酒店指南（英文）</Link>介绍了从关西机场到环球城的直达巴士。
          </p>
        </section>

        <section className={styles.comparisonSection} id="taxi-worth-it">
          <span className={styles.sectionLabel}>按人数</span>
          <h2 className={styles.sectionTitle}>关西机场坐出租车到难波值得吗？</h2>
          <p className={styles.bodyText}>
            只看价格的话不值得：无论几个人，列车都更便宜。4 人同行时，MK 定额车到难波每人约 ¥4,665（含过路费和停车费共 ¥18,660），而 Rapi:t 是 ¥1,410，坐车每人多花约 ¥3,255；如果带大件行李箱、带小孩、酒店离车站远，或在 22:00 之后降落（出租车乘车处的出租车加收 20%），这笔钱就值得花。
          </p>
          <SimpleTable
            head={["关西机场 → 难波，全组费用", "1 人", "2 人", "3 人", "4 人", "5 人"]}
            rows={groupRows.map((r) => [r.mode, r.p1, r.p2, r.p3, r.p4, r.p5])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            最近核实日期：{R05_CHECKED}。成人票价。MK = 到中央区定额 ¥15,400 + 过路费 ¥2,260（关西机场对大阪市中心的估算）+ 关西机场停车费 ¥1,000；5 人 = MK 的埃尔法（+¥2,000）。打表出租车 = 关西机场公布的白天含过路费大致金额。资料来源：{" "}
            {ext(MK_URL, "MK")}、{ext(airportTaxiSources.rates, "Airport Taxi")}、{ext(OFFICIAL_SOURCES[8].url, "关西机场")}、{ext(OFFICIAL_SOURCES[7].url, "南海车费查询")}、{ext(OFFICIAL_SOURCES[1].url, "南海 Rapi:t")}。
          </p>
          <p className={styles.bodyText}>
            去京都时差距缩小：4 张 HARUKA 单程票 ¥10,800，Yasaka 拼车 4 个座位 ¥17,200，MK 到京都站（八条口）定额 ¥23,800 起，加过路费 ¥4,360 和停车费 ¥1,000，每人约 ¥7,290。伊丹机场是唯一一个坐车和巴士差不多的机场：MK 到北区（梅田）¥5,700，加过路费和停车费 ¥300，而巴士每人 ¥650。也可以先把行李箱寄走——请看{" "}
            <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>日本行李寄送指南（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-group-table">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              家庭出行的关西机场专车（Klook）→
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook Rapi:t 车票 →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>简短结论</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>关西机场到难波</p>
                <p className={styles.verdictStatValue}>Rapi:t（最快 34 分钟）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>关西机场到大阪站</p>
                <p className={styles.verdictStatValue}>HARUKA（约 45 分钟）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>伊丹机场到梅田</p>
                <p className={styles.verdictStatValue}>利木津巴士（¥650）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>关西机场到伊丹机场</p>
                <p className={styles.verdictStatValue}>直达巴士（¥2,200）</p>
              </div>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>关西国际机场（KIX）</span>
          <h2 className={styles.sectionTitle}>从关西机场到大阪有哪些方式？</h2>
          <p className={styles.bodyText}>
            住难波就坐南海 Rapi:t，住梅田、天王寺或新大阪就坐 JR HARUKA。行李重适合坐利木津巴士，出租车能到酒店门口但费用高。坐 HARUKA 到达大阪站的当晚，可以步行 7 分钟去梅田看夜景，<Link href="/zh-cn/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>梅田蓝天大厦空中庭园门票与夜景时段</Link>（成人 ¥2,000，最后入场 22:00）请先确认。
          </p>
          <SimpleTable
            head={["交通方式", "时间", "成人票价", "适合"]}
            rows={kixOptions.map((r) => [r.option, r.time, r.price, r.bestFor])}
          />
          <p className={styles.bodyText} style={note}>
            最近核实日期：2026-11-23（南海、JR 西日本、关西机场和关西机场交通的成人单程票价；关西机场出租车车费表为{TAXI_CHECKED}）。HARUKA 优惠价为 JR 西日本面向符合条件的外国游客的 HARUKA 单程票。道路拥堵时耗时可能更长。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>按目的地</span>
          <h2 className={styles.sectionTitle}>我的酒店所在区域坐哪趟机场列车最好？</h2>
          <p className={styles.bodyText}>
            选停靠酒店所在车站的列车，因为带着行李换乘比多坐几分钟更累。还没订酒店？我们的{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>大阪住宿区域（英文）</Link>{" "}
            按各区域停靠的机场列车做了比较。
          </p>
          <SimpleTable
            head={["目的地", "最佳选择", "原因"]}
            rows={destinationRows.map((r) => [r.dest, r.pick, r.note])}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook HARUKA 车票 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook Rapi:t 车票 →
            </KlookLink>
            <KlookLink href={LIMO_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook 利木津巴士 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="抵达前"
          heading="抵达大阪前要预订什么？"
          intro="机场交通定好后，以下几项也值得提前准备。下面的住宿区域指南按线路和机场比较了各酒店区域。"
          items={arrivalPrep}
        />
        <p className={styles.bodyText}>
          还在选住宿区域？请看{" "}
          <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>大阪住宿区域（英文）</Link>，再用我们的{" "}
          <Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={linkStyle}>大阪 2 日行程（英文）</Link>或{" "}
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>大阪、京都 3 日行程（英文）</Link>安排每天的计划；从关西机场进出、回程顺路去神户的 5 天行程，请看{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>关西 5 日行程（英文）</Link>。
        </p>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>关西机场到难波的列车票价是多少？</h2>
          <p className={styles.bodyText}>
            关西机场到难波的 Rapi:t，用南海的 Rapi:t 电子车票成人 ¥1,410（儿童 ¥710），包含车费和普通座；超级座位 ¥1,590。到大阪站，JR 关西机场快速 ¥1,210，HARUKA 用 HARUKA 单程票 ¥1,900。
          </p>
          <SimpleTable
            head={["路线", "车票", "成人", "儿童", "资料来源"]}
            rows={fareRows.map((r) => [r.route, r.service, r.adult, r.child, r.source.includes("2026-") ? r.source : `${r.source}，${CHECKED}`])}
          />
          <p className={styles.bodyText} style={note}>
            JR 西日本的页面注明，2026 年 11 月 1 日及之后售出的车票价格有调整。不用电子车票时，Rapi:t 需要基本车费加成人特急券 ¥700，南海机场急行只需基本车费（2026-12-11 南海车费查询为 ¥970），所以用纸质车票乘坐 Rapi:t 合计 ¥1,670。HARUKA 的正常票价当天无法从 JR 西日本读取，所以本表没有列出。最近核实日期：2026-12-11，{" "}
            {ext(OFFICIAL_SOURCES[1].url, "南海")}、{ext(OFFICIAL_SOURCES[0].url, "JR 西日本")}、{ext(OFFICIAL_SOURCES[2].url, "关西机场")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook Rapi:t 车票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>直接比较</span>
          <h2 className={styles.sectionTitle}>HARUKA 和 Rapi:t 应该坐哪一趟？</h2>
          <p className={styles.bodyText}>
            去难波坐 Rapi:t，去本表其他目的地坐 HARUKA。两趟列车在市区没有共同停靠站，所以要按酒店位置选，而不是按票价选。完整比较请看{" "}
            <Link href="/zh-cn/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>HARUKA 与南海 Rapi:t 比较</Link>。
          </p>
          <SimpleTable
            head={["", "JR HARUKA", "南海 Rapi:t"]}
            rows={harukaVsRapitRows.map((r) => [r.feature, r.haruka, r.rapit])}
          />
          <p className={styles.bodyText} style={note}>
            JR 西日本和南海的成人单程票价，{CHECKED}核实。HARUKA 车程为关西机场公布的时间。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>HARUKA 优惠</span>
          <h2 className={styles.sectionTitle}>HARUKA 优惠车票是否划算？</h2>
          <p className={styles.bodyText}>
            如果你符合条件，又要坐 HARUKA，就划算。JR 西日本的 HARUKA 单程票到大阪或新大阪 ¥1,900，到京都 ¥2,700，包含普通车厢的指定席或自由席，不需要另买特急券（{CHECKED}核实）。
          </p>
          <p className={styles.bodyText}>
            有三项限制。需要外国护照和短期停留（Temporary Visitor）身份。JR 西日本表示这款车票无法在日本境内购买，因此无法等到抵达机场后才购买。另外不能在中途车站下车，如在中途车站出站，车票即告失效。如果当天还要坐其他 JR 列车，也请比较{" "}
            <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={linkStyle}>JR 关西地区周游券</Link>（1 日 ¥2,700，3 日 ¥5,500）的价格，它可以乘坐 HARUKA 的自由席，并可预订 2 次指定席。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              查看 Klook HARUKA 车票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>关西机场到京都</span>
          <h2 className={styles.sectionTitle}>关西机场可以直达京都吗？</h2>
          <p className={styles.bodyText}>
            可以。JR HARUKA 直达京都站约 75 分钟，利木津巴士直达约 1 小时 25 至 30 分钟。
          </p>
          <SimpleTable
            head={["交通方式", "时间", "成人票价", "到达"]}
            rows={kyotoRows.map((r) => [r.option, r.time, r.price, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            JR 西日本、关西机场和关西机场交通，{CHECKED}核实。只有开往机场方向的巴士需要预约。首末班时间、到京都酒店的拼车接送，以及深夜抵达后的方案，请看{" "}
            <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={linkStyle}>关西机场到京都（英文）</Link>。
          </p>
          <p className={styles.bodyText}>
            要去京都？JR 西日本的 1 日{" "}
            <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={linkStyle}>JR 关西地区周游券</Link>与到京都的 HARUKA 单程票同为 ¥2,700，而且当天其他 JR 列车也都可以乘坐。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>两座机场之间</span>
          <h2 className={styles.sectionTitle}>关西机场怎么去伊丹机场？</h2>
          <p className={styles.bodyText}>
            乘坐直达利木津巴士：从第 1 航站楼约 1 小时 10 至 15 分钟，成人 ¥2,200（末班 19:10，{dateLabel(R05_CHECKED, LOCALE)}再次核实）。班次不多，第 1 航站楼每天只有 8 班，所以请先对照你的航班时间确认；两座机场之间坐打表出租车含过路费约 ¥28,630（关西机场出租车页面）。
          </p>
          <SimpleTable
            head={["关西机场到伊丹机场巴士", `${CHECKED}核实`]}
            rows={itamiBusRows.map((r) => [r.item, r.value])}
          />
          <p className={styles.bodyText} style={note}>
            关西机场交通时刻表。部分班次由阪急观光巴士运营。第 1 航站楼 12:00 至 14:50 之间没有班次，请留意这段时间没有巴士班次。出发前请在运营公司的时刻表上确认时间。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>伊丹机场（ITM）</span>
          <h2 className={styles.sectionTitle}>伊丹机场怎么去大阪市区？</h2>
          <p className={styles.bodyText}>
            乘坐利木津巴士：到梅田约 25 至 30 分钟 ¥650，到难波约 30 分钟 ¥650，到新大阪约 25 分钟 ¥510。
          </p>
          <SimpleTable
            head={["交通方式", "时间", "成人票价", "适合"]}
            rows={itmOptions.map((r) => [r.option, r.time, r.price, r.bestFor])}
          />
          <p className={styles.bodyText} style={note}>
            梅田和难波的巴士于 2026-11-23 在{ext(OFFICIAL_SOURCES[4].url, "大阪机场交通")}核实；新大阪巴士和大阪单轨电车的数据于{OLD_CHECKED}核实。伊丹机场只有日本国内航班，所以大多数国际旅客在关西机场抵达。梅田巴士从 9 号乘车处发车，难波巴士从 10 号乘车处发车。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>IC 卡</span>
          <h2 className={styles.sectionTitle}>在机场可以使用 ICOCA 吗？</h2>
          <p className={styles.bodyText}>
            可以。ICOCA 可以支付 JR 关西机场快速和机场出发的南海列车车费，JR 西日本表示它可以在日本全国的铁路和巴士使用。不过 HARUKA 和 Rapi:t 在车费之外仍需要指定席车票。
          </p>
          <p className={styles.bodyText}>
            JR 西日本在关西机场站的 JR 售票处出售面向游客设计的 ICOCA，¥2,000，含 ¥500 押金；需要外国护照和短期停留（Temporary Visitor）身份，每人限购一张。最近核实日期：2026-11-23，{" "}
            {ext("https://www.westjr.co.jp/global/en/howto/icoca/", "JR 西日本 ICOCA 页面")}。充值方法和其他可用范围请看我们的{" "}
            <Link href="/zh-cn/guides/transport/ic-cards-japan" style={linkStyle}>日本 IC 卡指南</Link>。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>深夜抵达</span>
          <h2 className={styles.sectionTitle} id="late-night">深夜抵达关西机场怎么办？</h2>
          <p className={styles.bodyText}>
            HARUKA 末班车约 22:16 从关西机场发车（约 23:03 到大阪站）；之后开往大阪站的巴士 23:45 发车，只能无现金支付的深夜巴士 0:15 从第 1 航站楼发车（约 1:13 到大阪站）。0:15 之后进市区，只能乘坐出发前预订的车（Airport Taxi ¥22,790，深夜加收 {AT_NIGHT}，或 MK 定额出租车），或在出租车乘车处坐加收 20% 的出租车；Green Tomato 等拼车接送只接 20:30 前抵达的旅客。
          </p>
          <SimpleTable
            head={["交通方式", "末班发车", "说明"]}
            rows={lateRows.map((r) => [r.option, r.last, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            最近核实日期：{R05_CHECKED}，大阪站和 OCAT 巴士见{ext("https://www.kate.co.jp/en/timetable/detail/UM", "关西机场交通")}，出租车加价和网约车乘车处见{ext(OFFICIAL_SOURCES[8].url, "关西机场出租车页面")}，以及{ext(MK_URL, "MK")}和{ext(airportTaxiSources.home, "Airport Taxi")}；HARUKA 时间{CHECKED}核实。南海的末班车时间本页未能从运营公司页面确认，请在南海的时刻表查询中确认你的出行日期。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-late-night">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 预订深夜关西机场专车 →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi：定额车费，全天 24 小时 →
            </a>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>HARUKA 特急</span>
          <h2 className={styles.sectionTitle}>关于 HARUKA 要知道什么？</h2>
          <Points items={harukaPoints} />
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 购买 HARUKA 车票 →
            </KlookLink>
            <KlookLink href={JR_PASS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 购买 JR Pass（可乘 HARUKA）→
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>南海 Rapi:t</span>
          <h2 className={styles.sectionTitle}>关于 Rapi:t 要知道什么？</h2>
          <Points items={rapiTPoints} />
          <KlookLink
            href={RAPIT_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            在 Klook 购买南海 Rapi:t 车票 →
          </KlookLink>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>机场利木津巴士</span>
          <h2 className={styles.sectionTitle}>从关西机场要不要坐利木津巴士？</h2>
          <p className={styles.bodyText}>
            行李重或酒店附近有站点时就坐。机场利木津巴士在关西机场和伊丹机场都有，直达大阪站、难波（OCAT）、上本町和京都。从机场开往市区的班次不接受预约，座位先到先得。
          </p>
          <p className={styles.bodyText}>
            也可以不带行李箱上路：在大阪或京都的酒店把箱子提前寄到关西机场，在第 1 航站楼出发层领取。截止时间、大和运输的收费和柜台位置，请看{" "}
            <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>日本行李寄送指南（英文）</Link>。
          </p>
          <p className={styles.bodyText}>
            回程时，如果买了免税商品，请预留更多时间：从 2026 年 11 月 1 日起，{" "}
            <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={linkStyle}>日本免税改为退税方式（英文）</Link>，托运行李前需要在关西机场出发大厅的终端机接受海关确认，商品要放在手提行李里。
          </p>
          <KlookLink
            href={LIMO_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            在 Klook 购买关西机场利木津巴士车票 →
          </KlookLink>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>提示</span>
          <h2 className={styles.sectionTitle}>抵达关西机场前要知道什么？</h2>
          <Points items={tips} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            坐车前需要在机场买 SIM 卡？关西机场第 1 航站楼 1 楼有 SIM 卡自动售卖机，其中两台 24 小时营业，SIM 卡柜台营业时间为 06:00 至 23:00；我们的{" "}
            <Link href="/zh-cn/guides/esim/japan-airport-sim-cards" style={linkStyle}>机场 SIM 卡指南</Link>按航站楼列出了所有柜台和售卖机（2026 年 11 月 20 日核实）。选哪种套餐、KDDI 的 povo 大阪 eSIM，以及关西机场和伊丹机场的免费 Wi-Fi，请看{" "}
            <Link href="/guides/esim/japan-esim-osaka" hrefLang="en" style={linkStyle}>大阪 eSIM 指南（英文）</Link>。
          </p>
        </section>

        <BookingEsimCard lead="在关西机场降落？出发前准备好上网。" />

        <KlookStayAreas
          heading="住在哪里往返机场最方便？"
          intro="从关西机场出发，按酒店位置就能分清：Rapi:t 和 HARUKA 分别服务大阪市内不同区域，通常选择停靠酒店附近车站的列车即可。如果还没订房，选下列区域之一，抵达和回程的交通都能一并定下来。"
          areas={stayAreas}
          mapPlace="namba"
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿区域 2026：难波、梅田、新大阪比较（英文）" },
            { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR 关西地区周游券：价格、适用范围与是否划算" },
            { href: "/zh-cn/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA 和南海 Rapi:t 哪个好？关西机场到京都、难波票价与时间（2026）" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪 2 日行程（英文）" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "大阪、京都 3 日行程（英文）" },
            { href: "/zh-cn/guides/transport/tokyo-airport-transfer", title: "成田机场到东京：成田、羽田机场交通比较" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：是否划算" },
            { href: "/zh-cn/guides/transport/ic-cards-japan", title: "ICOCA 退卡手续费 ¥220？关西机场怎么退｜日本交通卡 2026" },
            { href: "/zh-cn", title: "简体中文版全部攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>要坐火车游遍日本？</h2>
            <p className={styles.ctaBannerDesc}>
              JR Pass 可以乘坐关西机场出发的 HARUKA，以及大阪、京都、东京之间的所有新干线。看看它对你的行程是否划算。
            </p>
            <Link href="/zh-cn/guides/transport/jr-pass-guide" className={styles.ctaBannerBtn}>
              阅读 JR Pass 指南→
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
