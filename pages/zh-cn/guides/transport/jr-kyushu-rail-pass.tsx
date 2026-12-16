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
import {
  fukuokaStayAreas,
  klookEsim,
  jrKyushuPassTripPrep,
  jrKyushuRailPass,
  jrKyushuSameDayCards,
  yufuinBeppuNoMoriTour,
  nagasakiSmallGroupDayTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { agodaCityUrl } from "../../../../lib/agoda-links";

// Simplified Chinese edition of /guides/transport/jr-kyushu-rail-pass, as of 2026-12-06 (task
// jtk-20261206-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Kyushu, checked 1 Dec 2026);
// nothing added and no first-hand claims.
// Title term: JR九州铁路周游券 — JR Kyushu's own Simplified Chinese pass page
// (jrkyushu.co.jp/cn/railpass/index.html) with the areas 全九州版 / 北部九州版 / 南部九州版, also
// gltjp.com/zh-hans and extrabux.com/chs; "北九州 JR Pass" is carried once in the description.
// Klook ad id: the spare list in data/klook-adids.json was empty on 6 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// Re-synced with the English page on 2026-12-09 (task jtk-20261209-R02): new title / H1 / description,
// 3/5/7-day price table, area and break-even tables, exchange-counter table, which-pass CTA row and FAQ.
// Re-synced on 2026-12-16 (task jtk-20261216-R01): which-pass table (incl. Fukuoka Wide → Mobile Pass),
// Northern Kyushu / Hakata–Kokura / refund H2s, seat-and-refund table, hotel block and FAQ.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/jr-kyushu-rail-pass";
const TITLE = "JR九州铁路周游券 2026：全九州版、北部九州版、南部九州版价格";
const DESC =
  "JR九州铁路周游券 2026：全九州3/5/7天¥22,000–¥26,000，北部九州¥15,000/¥17,000，南部¥12,000，选哪种、是否划算。";

const CHECKED_ISO = "2026-12-16";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const GUIDEBOOK = "https://www.jrkyushu.co.jp/english/pdf/railpass_guidebook.pdf";
const REVISION_2025 = "https://www.jrkyushu.co.jp/english/pdf/price_revision2025.pdf";
const AOU_PASS = "https://www.jrkyushu.co.jp/train/kyushu-de-ao/";
const FARE_SOURCE = "https://www.jrkyushu.co.jp/railway/kaitei/pdf/241217_unchinkaitei_guidebook.pdf";
const JR_PASS_REVISION = "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/04/16/20260409_Price_revision_for_the_Japan_Rail_Pass.pdf";

const PASS_URL = klookFor(jrKyushuRailPass.url, LOCALE);
const HAKATA_HOTELS_URL = klookFor(fukuokaStayAreas[1].url, LOCALE);
const YUFUIN_TOUR_URL = klookFor(yufuinBeppuNoMoriTour.url, LOCALE);
const NAGASAKI_TOUR_URL = klookFor(nagasakiSmallGroupDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/**
 * 表 1：种类 × 3 / 5 / 7 天 × 成人 / 儿童（JR 九州官方列表）。第一行是建议。
 * 格内为「成人 / 儿童」；JR 九州不销售的天数为「—」。
 */
const priceRows = [
  {
    pass: "建议：博多 ⇄ 鹿儿岛中央 = 全九州版；福冈、别府、由布院、长崎 = 北部九州版",
    d3: "全九州 ¥22,000 · 北部 ¥15,000",
    d5: "全九州 ¥24,000 · 北部 ¥17,000",
    d7: "全九州 ¥26,000",
    online: "JR 九州网上购票便宜 ¥1,000",
  },
  {
    pass: "全九州版",
    d3: "¥22,000 / ¥11,000",
    d5: "¥24,000 / ¥12,000",
    d7: "¥26,000 / ¥13,000",
    online: "¥21,000 / ¥23,000 / ¥25,000",
  },
  {
    pass: "北部九州版",
    d3: "¥15,000 / ¥7,500",
    d5: "¥17,000 / ¥8,500",
    d7: "—",
    online: "¥14,000 / ¥16,000",
  },
  {
    pass: "南部九州版",
    d3: "¥12,000 / ¥6,000",
    d5: "—",
    d7: "—",
    online: "¥11,000",
  },
];

/** 表 1b：各版本的适用范围。 */
const areaRows = [
  { pass: "全九州版", area: "JR 九州所有线路（含下关）；九州新干线博多–鹿儿岛中央全程，以及往长崎的西九州新干线" },
  { pass: "北部九州版", area: "福冈、佐贺、长崎、大分（由布院、别府）与熊本；九州新干线仅限博多–熊本，含西九州新干线" },
  { pass: "南部九州版", area: "熊本、大分及其以南的宫崎与鹿儿岛地区；九州新干线仅限熊本–鹿儿岛中央" },
];

/** 表 1c：单程普通票价 × 乘车次数，对比周游券。第一行是建议。 */
const breakEvenRows = [
  {
    trip: "建议：只往返一次时，只有全九州版（鹿儿岛）划算；北部九州版需要两趟往返",
    fare: "—",
    rides: "—",
    total: "—",
    pass: "—",
    result: "长崎 + 由布院往返：周游券省 ¥10,240",
  },
  { trip: "博多 ⇄ 鹿儿岛中央（九州新干线）", fare: "¥11,950", rides: "× 2", total: "¥23,900", pass: "全九州版 3 天 ¥22,000", result: "✓ 周游券省 ¥1,900" },
  { trip: "博多 ⇄ 长崎（接力海鸥号 + 西九州新干线）", fare: "¥6,490", rides: "× 2", total: "¥12,980", pass: "北部九州版 3 天 ¥15,000", result: "✗ 单独购票便宜 ¥2,020" },
  { trip: "博多 ⇄ 由布院（由布院之森）", fare: "¥6,130", rides: "× 2", total: "¥12,260", pass: "北部九州版 3 天 ¥15,000", result: "✗ 单独购票便宜 ¥2,740" },
  { trip: "博多 ⇄ 长崎与博多 ⇄ 由布院", fare: "¥6,490 + ¥6,130", rides: "各 × 2", total: "¥25,240", pass: "北部九州版 3 天 ¥15,000", result: "✓ 周游券省 ¥10,240" },
];

/** 表：九州的周游券兑换、购买地点。第一行是建议。 */
const exchangeRows = [
  { place: "建议：飞抵福冈的话，在机场或博多兑换", all: "✓", north: "✓", south: "✗", hours: "福冈机场 9:00–17:00 · 博多 7:00–22:00" },
  { place: "博多（中央检票口旁 2 号、3 号窗口，提供外语服务）", all: "✓", north: "✓", south: "✗", hours: "7:00–22:00" },
  { place: "福冈机场 JR KYUSHU RAIL PASS 兑换处（仅限兑换）", all: "✓", north: "✓", south: "✗", hours: "9:00–17:00" },
  { place: "小仓、佐贺、长崎", all: "✓", north: "✓", south: "✗", hours: "7:00–21:00" },
  { place: "门司港、佐世保", all: "✓", north: "✓", south: "✗", hours: "7:30–19:00" },
  { place: "别府", all: "✓", north: "✓", south: "✗", hours: "7:00–19:00" },
  { place: "大分、熊本", all: "✓", north: "✓", south: "✓", hours: "7:00–21:00" },
  { place: "鹿儿岛中央、宫崎", all: "✓", north: "✗", south: "✓", hours: "7:00–21:00" },
  { place: "宫崎机场", all: "✓", north: "✗", south: "✓", hours: "10:00–12:10, 12:50–17:30" },
];

const RECEPTION = "https://www.jrkyushu.co.jp/english/railpass/how_to_purchase/reception_place.html";
const HOW_TO_BUY = "https://www.jrkyushu.co.jp/english/railpass/howtopurchase_index.html";

/** 表：有什么变化。第一行是结论。 */
const changeRows = [
  { pass: "2026 年 10 月 1 日：JR九州铁路周游券不变", before: "—", after: "自 2025 年 4 月 1 日起同一价格", change: "涨价的只有全国版 JR Pass（7 天 ¥50,000 → ¥53,000）" },
  { pass: "北部九州版 3 天", before: "¥12,000", after: "¥15,000", change: "+¥3,000" },
  { pass: "北部九州版 5 天", before: "¥15,000", after: "¥17,000", change: "+¥2,000" },
  { pass: "全九州版 3 天", before: "¥20,000", after: "¥22,000", change: "+¥2,000" },
  { pass: "全九州版 5 天", before: "¥22,500", after: "¥24,000", change: "+¥1,500" },
  { pass: "全九州版 7 天", before: "¥25,000", after: "¥26,000", change: "+¥1,000" },
  { pass: "南部九州版 3 天", before: "¥10,000", after: "¥12,000", change: "+¥2,000" },
];

/** 表：2026 年 10 月 1 日的周游券与全九州版 3 天。第一行是建议。 */
const aouRows = [
  {
    item: "建议",
    aou: "只有带儿童时更便宜：成人 1 名 + 儿童 1 名 ¥26,000",
    krp: "成人更便宜（每人 ¥22,000），而且只有这张含免费指定席；成人 1 名 + 儿童 1 名 ¥33,000",
  },
  { item: "成人 / 儿童", aou: "¥23,000 / ¥3,000（儿童须与成人同行）", krp: "¥22,000 / ¥11,000（网上购票 ¥21,000）" },
  { item: "有效期", aou: "连续 3 天，2026 年 10 月 1 日至 12 月 24 日使用", krp: "连续 3 天，全年" },
  { item: "列车", aou: "JR 九州所有线路，含九州新干线与西九州新干线", krp: "JR 九州所有线路，含九州新干线与西九州新干线" },
  { item: "座位", aou: "仅限普通车厢自由席", krp: "自由席，另含不限次数的免费指定席" },
  { item: "由布院之森", aou: "✗ 全车指定席：须另购指定席特急券", krp: "✓ 免费指定席" },
  { item: "购票渠道", aou: "仅限 JR 九州网络列车预约，至 2026 年 12 月 21 日", krp: "海外旅行社、JR 九州铁路周游券网上购票、JR 九州车站" },
];

/** 表：免费指定席。第一行是结论。 */
const seatRows = [
  { pass: "全九州版", free: "不限次数", after: "—", yufuin: "✓ 可随意订座" },
  { pass: "北部九州版", free: "最多 6 次", after: "每趟列车另购特急券", yufuin: "✓ 每订一次由布院之森座位用掉 6 次中的 1 次" },
  { pass: "南部九州版", free: "最多 6 次", after: "每趟列车另购特急券", yufuin: "✗ 不适用" },
  { pass: "在 JR 九州铁路周游券网上购票提前订的座位", free: "不计入 6 次", after: "每区间 ¥1,000（D&S 列车 ¥1,500）", yufuin: "付费 KRP Option Ticket" },
];

const MOBILE_PASS = "https://www.jrkyushu.co.jp/english/railpass/mobilepass.html";
const NEWS = "https://www.jrkyushu.co.jp/english/news/";

/** 表：该买哪一种周游券（含福冈广域）。第一行是建议。 */
const chooseRows = [
  {
    pass: "建议",
    price: "福冈、由布院、别府、长崎买北部九州版 ¥15,000（3 天）",
    days: "3 或 5",
    ends: "只有路线包括鹿儿岛中央或宫崎时才买全九州版",
    seats: "6 次免费指定席足够大多数 3 天行程",
    fits: "福冈广域版已停售；在福冈周边玩 2 天，现在是 ¥3,500 的 Mobile Pass",
  },
  {
    pass: "全九州版",
    price: "¥22,000 / ¥24,000 / ¥26,000",
    days: "连续 3 / 5 / 7 天",
    ends: "下关、鹿儿岛中央、宫崎、长崎；九州新干线博多–鹿儿岛中央",
    seats: "不限次数",
    fits: "博多 ⇄ 鹿儿岛中央，或一周游遍九州",
  },
  {
    pass: "北部九州版",
    price: "¥15,000 / ¥17,000",
    days: "连续 3 / 5 天",
    ends: "南至熊本 / 三角，东至大分，西至长崎与佐世保；九州新干线博多–熊本",
    seats: "最多 6 次",
    fits: "福冈加长崎、由布院、别府或熊本",
  },
  {
    pass: "南部九州版",
    price: "¥12,000",
    days: "连续 3 天",
    ends: "北至熊本与大分，鹿儿岛中央与宫崎；九州新干线熊本–鹿儿岛中央",
    seats: "最多 6 次",
    fits: "不经博多，游熊本、鹿儿岛与宫崎",
  },
  {
    pass: "JR九州铁路周游券（福冈广域版）→ JR KYUSHU MOBILE PASS 福冈广域",
    price: "周游券于 2024 年 3 月 31 日停售；Mobile Pass ¥3,500",
    days: "连续 2 天",
    ends: "门司港；特急最远到行桥、鸟栖与久留米；不含新干线",
    seats: "无：仅限自由席",
    fits: "坐普通列车或特急自由席游福冈周边（小仓、门司港）",
  },
];

/** 表：订座与退款。第一行是结论。 */
const seatRefundRows = [
  {
    item: "建议",
    where: "在 JR 九州售票处或订座机订座",
    cost: "免费",
    limit: "周游券只能在开始使用前退款：扣 10%",
  },
  {
    item: "在九州订座",
    where: "绿色窗口（Midori-no-madoguchi）或指定席售票机",
    cost: "免费",
    limit: "全九州版不限次数；北部、南部九州版最多 6 次，之后每趟列车另购特急券",
  },
  {
    item: "网上提前订座（KRP Option Ticket）",
    where: "JR KYUSHU RAIL PASS Online Booking",
    cost: "每区间 ¥1,000（新干线、特急、快速）；D&S 观光列车 ¥1,500；儿童半价",
    limit: "不计入 6 次；每趟列车座位有限",
  },
  {
    item: "在 Online Booking 购买的周游券",
    where: "在 Online Booking 办理退款",
    cost: "售价的 10%",
    limit: "使用首日 23:00 前",
  },
  {
    item: "在 JR 九州窗口开出的周游券",
    where: "开票窗口",
    cost: "售价的 10%",
    limit: "使用首日前一天为止；首日起不退款",
  },
  {
    item: "海外旅行社兑换券（例如 Klook）",
    where: "购买的旅行社",
    cost: "按旅行社规定",
    limit: "JR 九州不办理退款",
  },
  {
    item: "尚未领取的网上订座",
    where: "Online Booking",
    cost: "¥340",
    limit: "列车出发前",
  },
  {
    item: "已领取的指定席车票",
    where: "绿色窗口（Midori-no-madoguchi）",
    cost: "出发 2 天前为止 ¥340；前一天起 30%（最低 ¥340）",
    limit: "列车出发前",
  },
];

/** 表 2：JR 九州普通单程票价，也就是周游券的比较对象。 */
const fareRows = [
  { route: "博多 → 鹿儿岛中央（九州新干线）", regular: "¥11,950", ret: "¥23,900", online: "¥11,200（Kyushu Net Hayatoku 7）" },
  { route: "博多 → 长崎（接力海鸥号 + 海鸥号）", regular: "¥6,490", ret: "¥12,980", online: "¥3,400（Watashitachi mo Kamome Hayatoku 7）" },
  { route: "博多 → 由布院（由布院之森）", regular: "¥6,130", ret: "¥12,260", online: "¥5,600（Kyushu Net Kippu）" },
  { route: "博多 → 别府（音速号 SONIC）", regular: "¥6,910", ret: "¥13,820", online: "¥3,800（2-mai Kippu，2 张组合中的 1 张）" },
  { route: "博多 → 熊本（九州新干线）", regular: "¥5,840", ret: "¥11,680", online: "¥3,900–¥4,800（Kyushu Net Hayatoku 7）" },
  { route: "熊本 → 鹿儿岛中央（九州新干线）", regular: "¥7,970", ret: "¥15,940", online: "¥7,440（Kyushu Net Kippu）" },
];

/** 表 3：常见行程是否划算。第一行是建议。 */
const worthRows = [
  {
    plan: "建议：3 天内博多 → 由布院 → 别府 → 博多，再加长崎往返",
    tickets: "¥26,020",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✓ 周游券省 ¥11,020",
  },
  {
    plan: "博多 → 由布院（由布院之森）、别府 → 博多（音速号）；由布院–别府坐巴士",
    tickets: "¥13,040",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✗ 单独购票便宜 ¥1,960",
  },
  {
    plan: "3 至 5 天内博多 ⇄ 长崎与博多 ⇄ 由布院",
    tickets: "¥25,240",
    pass: "北部九州版 3 天 ¥15,000（5 天 ¥17,000）",
    verdict: "✓ 周游券省 ¥8,240 以上",
  },
  {
    plan: "博多 ⇄ 鹿儿岛中央往返",
    tickets: "¥23,900",
    pass: "全九州版 3 天 ¥22,000",
    verdict: "✓ 周游券省 ¥1,900",
  },
  {
    plan: "一周：从博多往返长崎、由布院与鹿儿岛",
    tickets: "¥49,140",
    pass: "全九州版 7 天 ¥26,000",
    verdict: "✓ 周游券省 ¥23,140",
  },
  {
    plan: "熊本 ⇄ 鹿儿岛中央往返",
    tickets: "¥15,940",
    pass: "南部九州版 3 天 ¥12,000",
    verdict: "✓ 周游券省 ¥3,940",
  },
  {
    plan: "只有博多 ⇄ 长崎往返",
    tickets: "¥12,980",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✗ 单独购票便宜 ¥2,020",
  },
  {
    plan: "只有博多 ⇄ 由布院往返",
    tickets: "¥12,260",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✗ 单独购票便宜 ¥2,740",
  },
];

/** 表 4：各版本可乘坐的列车（依 JR 九州列示）。 */
const coverageRows = [
  {
    service: "九州新干线（瑞穗号、樱花号、燕子号）",
    all: "✓ 博多–鹿儿岛中央",
    north: "△ 仅限博多–熊本",
    south: "△ 仅限熊本–鹿儿岛中央",
  },
  { service: "西九州新干线（海鸥号，往长崎）", all: "✓", north: "✓", south: "✗" },
  { service: "由布院之森、音速号与大部分特急", all: "✓", north: "✓", south: "✗（仅少数，例如 阿苏BOY!、A列车、九州横断特急）" },
  { service: "免费指定席", all: "不限次数", north: "最多 6 次", south: "最多 6 次" },
  { service: "山阳新干线博多–小仓", all: "✗", north: "✗", south: "✗" },
  { service: "观光列车 36+3", all: "绿色车厢（Green Car），须加价", north: "绿色车厢（Green Car），须加价", south: "绿色车厢（Green Car），须加价" },
  { service: "九州七星号（Seven Stars）、或る列车、KANPACHI ICHIROKU", all: "✗", north: "✗", south: "✗" },
  { service: "JR 九州巴士、福冈市地铁、其他铁路公司", all: "✗", north: "✗", south: "✗" },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年 JR九州铁路周游券多少钱？",
    a: "全九州版 3 天 ¥22,000、5 天 ¥24,000、7 天 ¥26,000；北部九州版 3 天 ¥15,000、5 天 ¥17,000；南部九州版 3 天 ¥12,000（JR 九州，2026 年 12 月 16 日核实；6 至 11 岁儿童半价；有效期为连续天数）。这些价格自 2025 年 4 月 1 日起适用，2026 年 10 月 1 日并未调整，当时涨价的只有全国版 Japan Rail Pass；JR 九州自己的铁路周游券网上购票每种都便宜 ¥1,000。",
  },
  {
    q: "JR九州铁路周游券北部九州版划算吗？",
    a: "有两趟长途往返就划算：博多 ⇄ 长崎加博多 ⇄ 由布院按 JR 九州普通票价为 ¥25,240，北部九州版 3 天为 ¥15,000（5 天 ¥17,000）。只有一趟长崎或由布院往返（¥12,980 或 ¥12,260）的话，单独购票更便宜。北部九州版适用于熊本 / 三角及大分以北地区，含九州新干线博多–熊本与西九州新干线，最多可免费订座 6 次。",
  },
  {
    q: "JR九州铁路周游券可以坐博多到小仓吗？",
    a: "新干线不行：博多–小仓属于 JR 西日本的山阳新干线，任何一种 JR九州铁路周游券都不适用。博多与小仓之间的 JR 九州在来线（包括音速号特急）则可用全九州版与北部九州版乘坐。",
  },
  {
    q: "JR九州铁路周游券可以退款吗？",
    a: "只能在开始使用前退款，并扣除 10%：在 JR KYUSHU RAIL PASS Online Booking 购买的周游券，可在该网站于使用首日 23:00 前退款；在 JR 九州窗口开出的周游券，须在使用首日前一天为止到开票窗口办理。海外旅行社的兑换券由该旅行社退款。开始使用后一律不退款（JR 九州，2026 年 12 月 16 日核实）。",
  },
  {
    q: "JR九州铁路周游券可以坐由布院之森吗？",
    a: "可以，全九州版与北部九州版都能坐，南部九州版不适用。由布院之森全车指定席：全九州版可免费不限次数订座，北部九州版每次预订会占用 6 次免费指定席额度中的 1 次。不用周游券的话，博多到由布院按 JR 九州普通指定席票价单程 ¥6,130。",
  },
];

const SAME_DAY_CN: Partial<KlookSameDayCard>[] = [
  {
    label: "博多站周边酒店",
    kind: "酒店",
    ctaLabel: "查看博多酒店 →",
    why: "九州新干线、往长崎的接力海鸥号与由布院之森都从博多发车。",
  },
  {
    label: "九州一日游：由布院之森列车、由布院、如意轮寺、太宰府与别府地狱",
    kind: "一日游",
    ctaLabel: "查看由布院、别府一日游 →",
    why: "如果从福冈出发只去由布院与别府，巴士一日游的费用可能低于 3 天周游券。",
  },
  {
    label: "福冈出发长崎小团一日游",
    kind: "一日游",
    ctaLabel: "查看长崎一日游 →",
    why: "8:00 从博多站出发，约 18:00 返回：原爆资料馆、和平公园与哥拉巴园。",
  },
  {
    label: "Klook 日本 eSIM",
    kind: "eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "在 JR 九州周游券网站订座、查询兑换处开放时间都要上网，抵达日本后就需要上网。",
  },
];
const sameDayCards: KlookSameDayCard[] = jrKyushuSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_CN[i] ?? {}),
);

const TRIP_PREP_CN: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR九州铁路周游券（北部九州版、南部九州版、全九州版）",
    ctaLabel: "查看 JR九州周游券 →",
    why: "JR 九州把 Klook 列为周游券的海外购票渠道之一。算过行程、确认周游券更划算后再购买，并在商品页面确认兑换券的兑换地点。",
  },
  {
    label: "博多站周边酒店",
    ctaLabel: "查看博多酒店 →",
    why: "北部所有使用 JR九州周游券的行程都从博多出发：九州新干线、往长崎的接力海鸥号与由布院之森都从这个车站发车。",
  },
  {
    label: "九州一日游：由布院之森列车、由布院、如意轮寺、太宰府与别府地狱",
    ctaLabel: "查看由布院、别府一日游 →",
    why: "如果从福冈出发只去由布院与别府，一天的巴士行程可能比 3 天周游券便宜，购买前请比较两者价格。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "在 JR 九州周游券购票网站订座、查询兑换处开放时间都要上网，抵达福冈后就需要上网。",
  },
];
const tripPrepItems: KlookTripPrepItem[] = jrKyushuPassTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_CN[i] ?? {}),
);

const tours = [
  withKlookLocale(jrKyushuRailPass, LOCALE, {
    title: "JR九州铁路周游券（北部九州版、南部九州版、全九州版）",
    desc: "按地区分 3、5 或 7 天，限持外国护照并盖有短期停留印章的旅客；Klook 的说明把博多、由布院与别府列在北部九州版范围内",
  }),
  withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
    title: "九州一日游：由布院之森列车、由布院、如意轮寺、太宰府与别府地狱",
    desc: "福冈出发的 10.5 小时拼团行程。一条路线含海地狱与由布院之森列车，另一条含海地狱与灶地狱门票",
  }),
  withKlookLocale(nagasakiSmallGroupDayTour, LOCALE, {
    title: "福冈出发长崎小团一日游",
    desc: "8:00 从博多站出发，约 18:00 返回，行程有原爆资料馆、和平公园、滨町商店街与哥拉巴园",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: TITLE }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function ZhCnJrKyushuRailPassPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            三种周游券按 3、5、7 天的价格，哪一种适合你的路线，对照 JR 九州到鹿儿岛、长崎与由布院票价的回本计算，以及在哪里兑换兑换券。
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED}核实价格`, "JR 九州官方数据", "按实际路线计算是否划算"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>北部九州版 3 / 5 天</p>
                <p className={styles.verdictStatValue}>¥15,000 / ¥17,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>全九州版 3 / 5 / 7 天</p>
                <p className={styles.verdictStatValue}>¥22,000–¥26,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>南部九州版 3 天</p>
                <p className={styles.verdictStatValue}>¥12,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>划算的条件</p>
                <p className={styles.verdictStatValue}>2 趟以上长途往返</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR九州铁路周游券</strong>（JR Kyushu Rail Pass）全九州版 3 / 5 / 7 天 <strong>¥22,000 / ¥24,000 / ¥26,000</strong>，北部九州版 3 / 5 天 <strong>¥15,000 / ¥17,000</strong>，南部九州版 3 天 <strong>¥12,000</strong>；有效期为连续天数，6 至 11 岁儿童半价（JR 九州，{CHECKED}核实）。如果计划往返博多和鹿儿岛中央（单独购票 ¥23,900），就买<strong>全九州版</strong>；如果行程包括福冈、别府、由布院与长崎，就买<strong>北部九州版</strong>。价格自 2025 年 4 月 1 日起没有变化——2026 年 10 月 1 日涨价的只有全国版 Japan Rail Pass——而 通过 JR 九州官网购买，每种周游券都便宜 ¥1,000。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR九州铁路周游券 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="和周游券一起预订：博多住宿、一日游与上网" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>2026 年 JR九州铁路周游券多少钱？</h2>
          <p className={styles.bodyText}>
            按地区与天数，成人 ¥12,000 至 ¥26,000，6 至 11 岁儿童半价。去福冈、由布院与别府就买<strong>北部九州版</strong>（3 天 ¥15,000、5 天 ¥17,000）；博多 ⇄ 鹿儿岛中央的新干线往返需要 ¥22,000 起的<strong>全九州版</strong>。
          </p>
          <Table head={["周游券", "3 天（成人 / 儿童）", "5 天（成人 / 儿童）", "7 天（成人 / 儿童）", "成人，JR 九州网上购票"]}>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.d3}</td>
                <td className={styles.tdPrice}>{row.d5}</td>
                <td className={styles.tdPrice}>{row.d7}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.online}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{CHECKED_ISO}，依据{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周游券页面</a>（{OFFICIAL}）和{" "}
            <a href={GUIDEBOOK} target="_blank" rel="noopener" style={sourceLink}>JR 九州周游券指南</a>（2026 年 4 月 1 日版）中的网上购票价格。儿童为 6 至 11 岁；有效期按连续天数计算。JR 九州另外销售福冈及近郊可用的 2 天 JR KYUSHU MOBILE PASS，价格 ¥3,500。
          </p>
          <div style={{ marginTop: "1rem" }}>
            <Table head={["周游券", "适用范围"]}>
              {areaRows.map((row) => (
                <tr key={row.pass}>
                  <td className={styles.tdProvider}>{row.pass}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.area}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            买周游券划算吗？用单程普通票价 × 乘车次数，对比涵盖这些区间的最便宜周游券：
          </p>
          <Table head={["行程", "单程普通票价", "次数", "单独购票合计", "周游券", "结果"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.trip}>
                <td className={styles.tdProvider}>{row.trip}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.rides}</td>
                <td className={styles.tdPrice}>{row.total}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.result}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{CHECKED_ISO}。成人普通票价（车票加指定席，一般时期）依据{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>JR 九州 2025 年 4 月票价调整指南</a>（{FARE_SOURCE}）；周游券价格依据 {OFFICIAL}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看 JR九州铁路周游券 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>同时预订其他旅行产品：</strong>博多站的住宿、由布院与别府巴士一日游或博多出发的长崎一日游（各可代替周游券的一天），以及路上使用列车 App 和订座所需的日本 eSIM。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              博多站周边酒店 →
            </KlookLink>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              福冈出发由布院、别府一日游 →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              博多出发长崎一日游 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 日本 eSIM →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection} id="which-pass">
          <span className={styles.sectionLabel}>选哪一种</span>
          <h2 className={styles.sectionTitle}>JR九州铁路周游券该买哪一种？</h2>
          <p className={styles.bodyText}>
            去福冈、别府、由布院与长崎就买<strong>北部九州版</strong>（3 天 ¥15,000）；只要路线里有鹿儿岛中央或宫崎，就买<strong>全九州版</strong>（3 天 ¥22,000）——光是博多 ⇄ 鹿儿岛中央往返，单独购票就要 ¥23,900。旧的 JR九州铁路周游券（福冈广域版）已停售：JR 九州于 2024 年 3 月 31 日结束销售，福冈地区现在改为只能坐自由席的 2 天 ¥3,500 Mobile Pass。
          </p>
          <Table head={["周游券", "成人价格", "天数", "适用范围的边界", "免费订座", "适合"]}>
            {chooseRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.days}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.ends}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.seats}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.fits}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{CHECKED_ISO}，依据{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周游券页面</a>（{OFFICIAL}）、<a href={MOBILE_PASS} target="_blank" rel="noopener" style={sourceLink}>JR KYUSHU MOBILE PASS 页面</a>（{MOBILE_PASS}）以及{" "}
            <a href={NEWS} target="_blank" rel="noopener" style={sourceLink}>JR 九州新闻</a>（{NEWS}）中 2024 年 3 月 1 日的停售公告。6 至 11 岁儿童半价。Mobile Pass 须在有人检票口出示手机画面，不能坐任何新干线（包括博多–久留米）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看 JR九州铁路周游券（全九州版、北部九州版、南部九州版）→
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>在哪里过夜：</strong>使用 JR九州铁路周游券的行程通常先住博多，再沿音速号或由布院之森的线路住别府，全九州版则在新干线终点鹿儿岛中央过夜。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            {(
              [
                ["fukuoka", "Agoda 福冈酒店 →"],
                ["beppu", "Agoda 别府酒店 →"],
                ["kagoshima", "Agoda 鹿儿岛酒店 →"],
              ] as const
            ).map(([city, label]) => (
              <a
                key={city}
                href={agodaCityUrl(city, LOCALE, "zh-cn-jr-kyushu-rail-pass")}
                target="_blank"
                rel="sponsored nofollow noopener"
                data-partner="agoda"
                data-product-type="hotel"
                className={styles.pickCta}
              >
                {label}
              </a>
            ))}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 日本 eSIM →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock
          city="fukuoka"
          areas={["hakata", "beppu", "kagoshima"]}
          heading="持 JR九州铁路周游券住哪里：博多、别府、鹿儿岛"
          intro="每一站各有 Agoda 与 Klook 的酒店搜索，旁边附 Trip.com 同一城市的酒店列表。"
          mapArea="hakata"
        />

        <section className={styles.bodySection} id="northern-kyushu-pass">
          <span className={styles.sectionLabel}>北部九州版</span>
          <h2 className={styles.sectionTitle}>JR九州铁路周游券北部九州版划算吗？</h2>
          <p className={styles.bodyText}>
            3 至 5 天内有两趟长途往返就划算：博多 ⇄ 长崎加博多 ⇄ 由布院按 JR 九州普通票价为 ¥25,240，<strong>北部九州版</strong> 3 天为 ¥15,000（5 天 ¥17,000）。只有一趟长崎或由布院往返（¥12,980 或 ¥12,260）的话，单独购票更便宜。
          </p>
          <p className={styles.bodyText}>
            北部九州版适用于熊本 / 三角及大分以北的 JR 九州列车：九州新干线博多–熊本、往长崎的西九州新干线、往别府与大分的音速号，以及由布院之森。最多可免费订座 6 次；鹿儿岛中央、宫崎以及日轮号、指宿之玉手箱、海幸山幸与雾岛号特急不在范围内。和其他版本一样，它也不能坐博多–小仓的新干线。北部九州版行程的逐日计算请看{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>九州 5 天行程（英文）</Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection} id="oct-2026-pass">
          <span className={styles.sectionLabel}>2025 与 2026 年的变更</span>
          <h2 className={styles.sectionTitle}>JR九州铁路周游券在 2026 年 10 月 1 日有变化吗？</h2>
          <p className={styles.bodyText}>
            没有。JR 集团于 2026 年 4 月 9 日公布的 2026 年 10 月 1 日价格调整，对象是全国版 <strong>Japan Rail Pass</strong>（普通车厢 7 / 14 / 21 天 ¥50,000 / ¥80,000 / ¥100,000 → ¥53,000 / ¥84,000 / ¥105,000）。JR九州铁路周游券维持 JR 九州在 <strong>2025 年 4 月 1 日</strong>制定的价格，当时每一种都上调了 ¥1,000 至 ¥3,000。2026 年 10 月 1 日还推出了一张日本国内用的周游券<strong>「九州であおう」乘车周游券</strong>：3 天 ¥23,000 可乘坐 JR 九州所有线路，只能坐自由席，销售至 2026 年 12 月 21 日。
          </p>
          <Table head={["周游券（成人）", "2025 年 4 月 1 日以前", "现在", "变化"]}>
            {changeRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.before}</td>
                <td className={styles.tdPrice}>{row.after}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            2026 年 10 月 1 日的周游券与全九州版 3 天对比：
          </p>
          <Table head={["", "「九州であおう」周游券（2026 年 10 月 1 日至 12 月 24 日）", "全九州版 3 天"]}>
            {aouRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.aou}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.krp}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{CHECKED_ISO}，依据{" "}
            <a href={REVISION_2025} target="_blank" rel="noopener" style={sourceLink}>JR 九州 2025 年 4 月调价公告</a>（{REVISION_2025}）、jrkyushu.co.jp 上的{" "}
            <a href={JR_PASS_REVISION} target="_blank" rel="noopener" style={sourceLink}>JR 集团 Japan Rail Pass 调价公告</a>
            （日文；JAPAN RAIL PASS 预约网站在一段时间内维持旧价格）和{" "}
            <a href={AOU_PASS} target="_blank" rel="noopener" style={sourceLink}>JR 九州「九州であおう」页面</a>（{AOU_PASS}，日文）。「九州であおう」周游券在使用首日 1 个月前的 5:30 开始销售，最晚可在 2026 年 12 月 22 日开始使用；JR 九州每售出一张成人周游券，就向熊本县捐赠 ¥1,000 用于震后重建。山阳新干线博多–小仓与博多南线不适用。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR九州周游券划算吗？</h2>
          <p className={styles.bodyText}>
            3 至 5 天内有两趟长途往返就划算；如果只安排一次一日游，或只游览由布院和别府，则不划算。下表按 JR 九州普通票价（车票加指定席，一般时期）加总大多数游客规划的行程；由布院–别府通常坐巴士，不计入。
          </p>
          <Table head={["你的行程", "单独购票", "周游券", "结果"]}>
            {worthRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td className={styles.tdPrice}>{row.tickets}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            上述合计所用的单程票价（未注明的从博多出发）：
          </p>
          <Table head={["区间（单程）", "普通票价", "往返", "JR 九州网上票价"]}>
            {fareRows.map((row) => (
              <tr key={row.route}>
                <td className={styles.tdProvider}>{row.route}</td>
                <td className={styles.tdPrice}>{row.regular}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.online}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{CHECKED_ISO}（{FARE_SOURCE}）。普通票价依据{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>JR 九州 2025 年 4 月票价调整指南</a>
            计算，该指南列出每种网上车票相对于一般时期成人普通指定席票价的优惠金额。网上票价有数量限制，部分须提前 3 天或 7 天购买。儿童半价。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>付款之前，</strong>先确认两件票价以外的事。JR 九州只在开始使用前办理周游券退款并扣除 10%（<a href="#refunds" style={sourceLink}>期限见下文</a>），而且天数从开始日起连续计算，所以请先定下长途移动的日期。另外，如果某一段只是一趟一日游，JR 九州官网的网上优惠车票（到长崎 ¥3,400 起）可能比周游券更便宜。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR九州铁路周游券 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一趟旅程一起预订"
          heading="和 JR九州铁路周游券一起预订什么"
          intro="周游券、博多住宿、可以代替周游券一天的一日游，以及上网。Klook 价格随日期变化，请打开商品页面查看出行日期的价格。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>适用范围</span>
          <h2 className={styles.sectionTitle}>JR九州周游券可以坐哪些列车？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            适用范围内的 JR 九州列车，包括新干线与特急的普通车厢。最容易忽略的是不适用的部分：博多–小仓的新干线、豪华观光列车，以及所有非 JR 线路。
          </p>
          <Table head={["列车／服务", "全九州版", "北部九州版", "南部九州版"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.all}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.north}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.south}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{CHECKED_ISO}，依据{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>jrkyushu.co.jp</a>
            。JR 九州 2026 年 4 月的指南列出，肥萨线八代–吉松与吉松–隼人区间因暴雨停运。北部九州版不能坐日轮号、指宿之玉手箱、海幸山幸与雾岛号特急。在 JR 九州周游券网上购票网站订的座位不计入 6 次免费指定席，额外订座每区间 ¥1,000（D&S 列车 ¥1,500）。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新干线</span>
          <h2 className={styles.sectionTitle}>JR九州铁路周游券可以坐博多到小仓吗？</h2>
          <p className={styles.bodyText}>
            新干线不行。博多–小仓属于 JR 西日本的山阳新干线，任何一种 JR九州铁路周游券都不适用；两站之间的 JR 九州在来线（包括音速号特急）可用全九州版与北部九州版乘坐，小仓站也能兑换这两种周游券。
          </p>
          <p className={styles.bodyText}>
            西九州新干线方面，全九州版与北部九州版可以乘坐：武雄温泉–长崎的西九州新干线海鸥号，以及博多–武雄温泉的接力海鸥号特急都包括在内，接力海鸥号加海鸥号一起订座只算 1 次指定席。南部九州版不适用。
          </p>
          <p className={styles.bodyText}>
            九州新干线方面，全九州版可乘坐博多–鹿儿岛中央全程，北部九州版限博多–熊本，南部九州版仅限熊本–鹿儿岛中央。
          </p>
          <p className={styles.bodyText}>
            由于<strong>山阳新干线博多至小仓区间</strong>属于 JR 西日本，从大阪或广岛乘新干线前往博多时，需要另行购票（该线路的票价请看{" "}<Link href="/guides/transport/osaka-to-hiroshima-shinkansen" hrefLang="en" style={linkStyle}>大阪到广岛新干线攻略（英文）</Link>）。如果行程大多在本州，可以比较 7 天 ¥53,000 起的{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>全国版 JR Pass（英文）</Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection} id="seats">
          <span className={styles.sectionLabel}>由布院之森与座位</span>
          <h2 className={styles.sectionTitle}>JR九州铁路周游券可以坐由布院之森吗？</h2>
          <p className={styles.bodyText}>
            可以，全九州版与北部九州版都能坐由布院之森，南部九州版不行。全车都是指定席，所以要先订座：全九州版免费不限次数，北部九州版用掉 6 次免费指定席中的 1 次。不用周游券的话，由布院之森从博多到由布院按普通指定席票价单程 ¥6,130，JR 九州的网上车票 Kyushu Net Kippu 为 ¥5,600。2026 年 10 至 12 月的 ¥23,000「九州であおう」周游券，如果不另购指定席特急券就不能坐由布院之森。时刻、运行日程和订座方法请看{" "}
            <Link href="/guides/transport/yufuin-no-mori-train" hrefLang="en" style={linkStyle}>由布院之森列车攻略（英文）</Link>
            。
          </p>
          <Table head={["周游券", "免费指定席", "免费次数用完后", "由布院之森"]}>
            {seatRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.free}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.after}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.yufuin}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{CHECKED_ISO}，依据{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周游券页面</a>（{OFFICIAL}）。免费指定席可以在九州的 JR 九州售票处（Midori-no-madoguchi）或指定席售票机订座。最该先订座的是由布院之森：JR 九州在 1 个月前的 10:00 开始销售座位（为撰写九州行程攻略，于 2026 年 11 月 7 日在 JR 九州网站核实）。
          </p>
        </section>

        <section className={styles.comparisonSection} id="refunds">
          <span className={styles.sectionLabel}>订座与退款</span>
          <h2 className={styles.sectionTitle}>JR九州铁路周游券可以退款吗？</h2>
          <p className={styles.bodyText}>
            只能在开始使用前退款，并扣除 10%：在 JR KYUSHU RAIL PASS Online Booking 购买的周游券可在使用首日 23:00 前退款，在 JR 九州窗口开出的周游券须在使用首日前一天为止办理。在 JR 九州售票处或售票机订座免费；在网上提前订座每区间 ¥1,000，观光列车（D&amp;S）为 ¥1,500。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>订座与退款</caption>
                <thead>
                  <tr>
                    {["", "办理地点", "费用或手续费", "限制或期限"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seatRefundRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.where}</td>
                      <td className={styles.tdPrice}>{row.cost}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{CHECKED_ISO}，依据{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周游券页面</a>（{OFFICIAL}）的「Seat Reservations」与「Regarding Refunds」部分。列车满座不能作为退款理由。福冈地区的 Mobile Pass 只能在激活前退款，手续费 ¥440（{MOBILE_PASS}）。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>购买方式</span>
          <h2 className={styles.sectionTitle}>JR九州铁路周游券在哪里买、在哪里兑换？</h2>
          <p className={styles.bodyText}>
            可以在 JR 九州的周游券网上购票网站购买（比车站价格便宜 ¥1,000），也可以向海外旅行社购买兑换券——JR 九州列出 JTB、日本旅行（Nippon Travel Agency）、JALPAK、KKday、Klook 与 Ctrip——或者抵达后在 JR 九州售票处购买（现金、信用卡或支付宝）。无论通过哪种方式购买，之后都要到 JR 九州指定的窗口领取：博多与福冈机场兑换处办理全九州版与北部九州版，鹿儿岛中央与宫崎办理全九州版与南部九州版。
          </p>
          <p className={styles.bodyText}>
            每位使用者都须携带护照原件（不接受照片或复印件），护照上须有入境时的短期停留印章或贴纸。网上购票者还须携带付款用的信用卡和二维码兑换凭证；旅行社的兑换券自开出之日起 3 个月内有效。周游券对象是持外国护照、居住在日本以外的旅客，仅限购买者本人使用。
          </p>
          <Table head={["兑换处", "全九州版", "北部九州版", "南部九州版", "营业时间（每天）"]}>
            {exchangeRows.map((row) => (
              <tr key={row.place}>
                <td className={styles.tdProvider}>{row.place}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.all}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.north}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.south}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最近核实日期：{CHECKED_ISO}，依据{" "}
            <a href={RECEPTION} target="_blank" rel="noopener" style={sourceLink}>JR 九州周游券兑换地点</a>（{RECEPTION}）和{" "}
            <a href={HOW_TO_BUY} target="_blank" rel="noopener" style={sourceLink}>购买方式</a>（{HOW_TO_BUY}）。福冈机场的窗口仅兑换通过旅行社或网上购买的周游券，并可办理指定席车票。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR九州铁路周游券 →
            </KlookLink>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              博多站周边酒店 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一日游还是周游券</span>
          <h2 className={styles.sectionTitle}>去由布院和长崎，买周游券还是参加一日游？</h2>
          <p className={styles.bodyText}>
            如果由布院与别府是唯一一趟从福冈出发的行程，预订巴士一日游即可一次游览两座小镇和别府地狱，不需要周游券。路线比较请看{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>福冈出发由布院、别府一日游攻略（英文）</Link>
            。较长的行程，{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>九州 5 天行程（英文）</Link>
            逐日计算北部九州版，{" "}
            <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>福冈 2 天行程（英文）</Link>
            则说明为什么市区两天很少需要周游券。铁路周游券也不能乘坐往唐人町的福冈市地铁，巨蛋旁美术馆的票价、开放时间和参观所需时间，请看{" "}
            <Link href="/guides/attractions/teamlab-fukuoka-tickets" hrefLang="en" style={linkStyle}>teamLab 福冈门票攻略（英文）</Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              由布院、别府一日游 →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              长崎一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在长崎县，出发前值得先购票的有两个：<Link href="/guides/attractions/huis-ten-bosch-tickets" hrefLang="en" style={linkStyle}>豪斯登堡（英文）</Link>与<Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>军舰岛登岛游（英文）</Link>。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            改坐巴士吗？<Link href="/guides/transport/sunq-pass" hrefLang="en" style={linkStyle}>SUNQ Pass（英文）</Link>可乘坐九州各地的高速巴士与公共巴士，3 天 ¥8,500 起。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            从博多坐 JR 香椎线可到海之中道，前往<Link href="/guides/attractions/marine-world-uminonakamichi-tickets" hrefLang="en" style={linkStyle}>海之中道海洋世界（英文）</Link>（成人 ¥2,500）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在福冈市内，<Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>福冈观光周游券 Fukuoka Tourist City Pass（英文）</Link>一天内可乘坐巴士、铁路、地铁与渡轮（¥2,500）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在别府，一张<Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>别府地狱巡游（英文）</Link>门票（成人 ¥2,400）2 天内可参观全部 7 个地狱。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            沿途景点方面，<Link href="/guides/attractions/kumamoto-castle-tickets" hrefLang="en" style={linkStyle}>熊本城（英文）</Link>成人 ¥800，长崎的<Link href="/guides/attractions/glover-garden-tickets" hrefLang="en" style={linkStyle}>哥拉巴园（英文）</Link>¥1,300。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="九州铁路旅行接下来预订什么"
          intro="周游券负责火车，这些商品负责抵达之后的行程。请打开商品页面查看出行日期的当前价格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程 2026：坐 JR 游福冈、别府与长崎（英文）" },
            { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福冈 2 天行程 2026：太宰府、柳川或由布院（英文）" },
            { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "福冈出发由布院与别府一日游 2026：跟团与火车对比（英文）" },
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 福冈森林门票 2026：价格与参观时长（英文）" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 价格 2026：7、14、21 天费用与是否划算（英文）" },
            { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "大阪到广岛新干线（英文）" },
            { href: "/zh-cn/guides/transport/hokkaido-rail-pass", title: "北海道铁路周游券 2026：价格与是否划算" },
            { href: "/guides/transport", title: "更多交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>两趟长途移动，周游券就更划算</h2>
            <p className={styles.ctaBannerDesc}>
              从博多往返长崎与由布院，单独购票为 ¥25,240；北部九州版铁路周游券 3 天 ¥15,000。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 JR九州铁路周游券 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
