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

// Traditional Chinese edition of /guides/transport/jr-kyushu-rail-pass, as of 2026-12-06 (task
// jtk-20261206-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Kyushu, checked 1 Dec 2026);
// nothing added and no first-hand claims.
// Title term: JR九州鐵路周遊券 — JR Kyushu's own Traditional Chinese pages
// (jrkyushu.co.jp/chinese/railpass/railpass.html, "JR九州鐵路周遊券 > 用戶優惠") with the areas
// 全九州版 / 北部九州版 / 南部九州版; funtime.com.tw writes "北九州" for the northern pass, which
// the description carries once.
// Klook ad id: the spare list in data/klook-adids.json was empty on 6 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// Re-synced with the English page on 2026-12-09 (task jtk-20261209-R02): new title/H1/description,
// price table by 3/5/7 days, area, break-even and exchange-counter tables, "which one" CTA row and
// FAQ; prices checked 9 Dec 2026.
// Re-synced on 2026-12-16 (task jtk-20261216-R01): "which pass" table (incl. the discontinued
// Fukuoka Wide pass → JR Kyushu Mobile Pass), Northern pass and Hakata–Kokura question H2s,
// seat reservations and refunds table, FAQ swapped to the same 5 questions as English.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/jr-kyushu-rail-pass";
const TITLE = "JR九州鐵路周遊券 2026：全九州版、北部九州版、南部九州版價格";
const DESC =
  "JR九州鐵路周遊券2026：全九州3/5/7天¥22,000–¥26,000、北部九州¥15,000/¥17,000、南部九州¥12,000，選哪種、划算嗎？";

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
 * 表 1：種類 × 3 / 5 / 7 天 × 成人 / 兒童（JR 九州官方列表）。第一列是結論。
 * 儲存格為「成人 / 兒童」；JR 九州未販售的天數為「—」。
 */
const priceRows = [
  {
    pass: "建議：博多 ⇄ 鹿兒島中央 = 全九州版；福岡、別府、由布院、長崎 = 北部九州版",
    d3: "全九州版 ¥22,000 · 北部九州版 ¥15,000",
    d5: "全九州版 ¥24,000 · 北部九州版 ¥17,000",
    d7: "全九州版 ¥26,000",
    online: "JR 九州線上購票便宜 ¥1,000",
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

/** 表 1b：各版本的適用範圍。 */
const areaRows = [
  { pass: "全九州版", area: "JR 九州所有路線（含下關）；九州新幹線博多–鹿兒島中央全線，以及往長崎的西九州新幹線" },
  { pass: "北部九州版", area: "福岡、佐賀、長崎、大分（由布院、別府）與熊本；九州新幹線僅限博多–熊本，含西九州新幹線" },
  { pass: "南部九州版", area: "熊本、大分以南的熊本、大分、宮崎與鹿兒島地區；九州新幹線僅限熊本–鹿兒島中央" },
];

/** 表 1c：單程一般票價 × 搭乘次數，與周遊券比較。第一列是結論。 */
const breakEvenRows = [
  {
    trip: "建議：一趟長途往返只有全九州版（鹿兒島）划算；北部九州版需要兩趟來回",
    fare: "—",
    rides: "—",
    total: "—",
    pass: "—",
    result: "長崎 + 由布院來回：周遊券省 ¥10,240",
  },
  { trip: "博多 ⇄ 鹿兒島中央（九州新幹線）", fare: "¥11,950", rides: "× 2", total: "¥23,900", pass: "全九州版 3 天 ¥22,000", result: "✓ 周遊券省 ¥1,900" },
  { trip: "博多 ⇄ 長崎（接力海鷗號 + 西九州新幹線）", fare: "¥6,490", rides: "× 2", total: "¥12,980", pass: "北部九州版 3 天 ¥15,000", result: "✗ 單獨購票便宜 ¥2,020" },
  { trip: "博多 ⇄ 由布院（由布院之森）", fare: "¥6,130", rides: "× 2", total: "¥12,260", pass: "北部九州版 3 天 ¥15,000", result: "✗ 單獨購票便宜 ¥2,740" },
  { trip: "博多 ⇄ 長崎與博多 ⇄ 由布院", fare: "¥6,490 + ¥6,130", rides: "各 × 2", total: "¥25,240", pass: "北部九州版 3 天 ¥15,000", result: "✓ 周遊券省 ¥10,240" },
];

/** 表：在九州兌換或購買周遊券的地點。第一列是結論。 */
const exchangeRows = [
  { place: "建議：搭飛機抵達福岡，就在機場或博多兌換", all: "✓", north: "✓", south: "✗", hours: "福岡機場 9:00–17:00 · 博多 7:00–22:00" },
  { place: "博多（中央口旁 2 號與 3 號窗口，提供外語服務）", all: "✓", north: "✓", south: "✗", hours: "7:00–22:00" },
  { place: "福岡機場 JR KYUSHU RAIL PASS 兌換櫃檯（僅限兌換）", all: "✓", north: "✓", south: "✗", hours: "9:00–17:00" },
  { place: "小倉、佐賀、長崎", all: "✓", north: "✓", south: "✗", hours: "7:00–21:00" },
  { place: "門司港、佐世保", all: "✓", north: "✓", south: "✗", hours: "7:30–19:00" },
  { place: "別府", all: "✓", north: "✓", south: "✗", hours: "7:00–19:00" },
  { place: "大分、熊本", all: "✓", north: "✓", south: "✓", hours: "7:00–21:00" },
  { place: "鹿兒島中央、宮崎", all: "✓", north: "✗", south: "✓", hours: "7:00–21:00" },
  { place: "宮崎機場", all: "✓", north: "✗", south: "✓", hours: "10:00–12:10, 12:50–17:30" },
];

const RECEPTION = "https://www.jrkyushu.co.jp/english/railpass/how_to_purchase/reception_place.html";
const HOW_TO_BUY = "https://www.jrkyushu.co.jp/english/railpass/howtopurchase_index.html";

/** 表：有什麼變化。第一列是結論。 */
const changeRows = [
  { pass: "2026 年 10 月 1 日：JR九州鐵路周遊券不變", before: "—", after: "自 2025 年 4 月 1 日起同一價格", change: "調漲的只有全國版 JR Pass（7 天 ¥50,000 → ¥53,000）" },
  { pass: "北部九州版 3 天", before: "¥12,000", after: "¥15,000", change: "+¥3,000" },
  { pass: "北部九州版 5 天", before: "¥15,000", after: "¥17,000", change: "+¥2,000" },
  { pass: "全九州版 3 天", before: "¥20,000", after: "¥22,000", change: "+¥2,000" },
  { pass: "全九州版 5 天", before: "¥22,500", after: "¥24,000", change: "+¥1,500" },
  { pass: "全九州版 7 天", before: "¥25,000", after: "¥26,000", change: "+¥1,000" },
  { pass: "南部九州版 3 天", before: "¥10,000", after: "¥12,000", change: "+¥2,000" },
];

/** 表：2026 年 10 月 1 日的周遊券與全九州版 3 天。第一列是建議。 */
const aouRows = [
  {
    item: "建議",
    aou: "只有帶兒童時較便宜：成人 1 名 + 兒童 1 名 ¥26,000",
    krp: "成人較便宜（每人 ¥22,000），而且只有這張含免費指定席；成人 1 名 + 兒童 1 名 ¥33,000",
  },
  { item: "成人 / 兒童", aou: "¥23,000 / ¥3,000（兒童須與成人同行）", krp: "¥22,000 / ¥11,000（線上購票 ¥21,000）" },
  { item: "有效期間", aou: "連續 3 天，2026 年 10 月 1 日至 12 月 24 日使用", krp: "連續 3 天，全年" },
  { item: "列車", aou: "JR 九州所有路線，含九州新幹線與西九州新幹線", krp: "JR 九州所有路線，含九州新幹線與西九州新幹線" },
  { item: "座位", aou: "僅限普通車廂自由席", krp: "自由席，另含不限次數的免費指定席" },
  { item: "由布院之森", aou: "✗ 全車指定席：須另購指定席特急券", krp: "✓ 免費指定席" },
  { item: "購票管道", aou: "僅限 JR 九州網路列車預約，至 2026 年 12 月 21 日", krp: "海外旅行社、JR 九州鐵路周遊券線上購票、JR 九州車站" },
];

/** 表：免費指定席。第一列是結論。 */
const seatRows = [
  { pass: "全九州版", free: "不限次數", after: "—", yufuin: "✓ 可隨意劃位" },
  { pass: "北部九州版", free: "最多 6 次", after: "每班列車另購特急券", yufuin: "✓ 每次預約由布院之森指定席，會使用 6 次免費劃位額度中的 1 次" },
  { pass: "南部九州版", free: "最多 6 次", after: "每班列車另購特急券", yufuin: "✗ 不適用" },
  { pass: "在 JR 九州鐵路周遊券線上購票預先劃的座位", free: "不計入 6 次", after: "每區間 ¥1,000（D&S 列車 ¥1,500）", yufuin: "付費 KRP Option Ticket" },
];

const MOBILE_PASS = "https://www.jrkyushu.co.jp/english/railpass/mobilepass.html";
const NEWS = "https://www.jrkyushu.co.jp/english/news/";

/** 表：該買哪一種（搜尋「九州周遊券」會出現的 4 種）。第一列是結論。 */
const chooseRows = [
  {
    pass: "建議",
    price: "福岡、由布院、別府、長崎買北部九州版 ¥15,000（3 天）",
    days: "3 或 5",
    ends: "路線有鹿兒島中央或宮崎時才需要全九州版",
    seats: "6 次免費劃位足夠大多數 3 天行程",
    fits: "福岡廣域版已停售；福岡周邊 2 天現在是 ¥3,500 的 Mobile Pass",
  },
  {
    pass: "全九州版",
    price: "¥22,000 / ¥24,000 / ¥26,000",
    days: "連續 3 / 5 / 7 天",
    ends: "下關、鹿兒島中央、宮崎、長崎；九州新幹線博多–鹿兒島中央",
    seats: "不限次數",
    fits: "博多 ⇄ 鹿兒島中央，或環九州一週",
  },
  {
    pass: "北部九州版",
    price: "¥15,000 / ¥17,000",
    days: "連續 3 / 5 天",
    ends: "南至熊本／三角，東至大分，西至長崎與佐世保；九州新幹線博多–熊本",
    seats: "最多 6 次",
    fits: "福岡加上長崎、由布院、別府或熊本",
  },
  {
    pass: "南部九州版",
    price: "¥12,000",
    days: "連續 3 天",
    ends: "北至熊本與大分，鹿兒島中央與宮崎；九州新幹線熊本–鹿兒島中央",
    seats: "最多 6 次",
    fits: "不經博多的熊本、鹿兒島與宮崎",
  },
  {
    pass: "JR九州鐵路周遊券（福岡廣域版）→ JR KYUSHU MOBILE PASS 福岡廣域",
    price: "周遊券 2024 年 3 月 31 日停售；Mobile Pass ¥3,500",
    days: "連續 2 天",
    ends: "門司港；特急可搭到行橋、鳥栖與久留米；不含新幹線",
    seats: "無：只能坐自由席",
    fits: "以普通列車或特急自由席遊福岡周邊（小倉、門司港）",
  },
];

/** 表：劃位與退款。第一列是結論。 */
const seatRefundRows = [
  {
    item: "建議",
    where: "在 JR 九州售票櫃檯或售票機劃位",
    cost: "免費",
    limit: "周遊券只能在開始使用前退款：扣 10%",
  },
  {
    item: "在九州劃位",
    where: "Midori-no-madoguchi 售票櫃檯或指定席售票機",
    cost: "免費",
    limit: "全九州版不限次數；北部九州版與南部九州版最多 6 次，之後每班列車另購特急券",
  },
  {
    item: "線上預先劃位（KRP Option Ticket）",
    where: "JR KYUSHU RAIL PASS Online Booking",
    cost: "每區間 ¥1,000（新幹線、特急、快速）；D&S 觀光列車 ¥1,500；兒童半價",
    limit: "不計入 6 次；每班列車座位有限",
  },
  {
    item: "在線上購票網站購買的周遊券",
    where: "在線上購票網站申請退款",
    cost: "票價的 10%",
    limit: "使用首日 23:00 前",
  },
  {
    item: "在 JR 九州櫃檯開立的周遊券",
    where: "原開立櫃檯",
    cost: "票價的 10%",
    limit: "使用首日的前一天為止；首日起不退款",
  },
  {
    item: "海外旅行社兌換券（例如 Klook）",
    where: "原購買的旅行社",
    cost: "依旅行社規定",
    limit: "JR 九州不受理退款",
  },
  {
    item: "線上劃位、尚未取票",
    where: "線上購票網站",
    cost: "¥340",
    limit: "列車出發前",
  },
  {
    item: "已取票的指定席券",
    where: "Midori-no-madoguchi",
    cost: "出發 2 天前為止 ¥340；前一天起 30%（最低 ¥340）",
    limit: "列車出發前",
  },
];

/** 表 2：JR 九州一般單程票價，也就是周遊券的比較對象。 */
const fareRows = [
  { route: "博多 → 鹿兒島中央（九州新幹線）", regular: "¥11,950", ret: "¥23,900", online: "¥11,200（Kyushu Net Hayatoku 7）" },
  { route: "博多 → 長崎（接力海鷗號 + 海鷗號）", regular: "¥6,490", ret: "¥12,980", online: "¥3,400（Watashitachi mo Kamome Hayatoku 7）" },
  { route: "博多 → 由布院（由布院之森）", regular: "¥6,130", ret: "¥12,260", online: "¥5,600（Kyushu Net Kippu）" },
  { route: "博多 → 別府（音速號 SONIC）", regular: "¥6,910", ret: "¥13,820", online: "¥3,800（2-mai Kippu，2 張組合中的 1 張）" },
  { route: "博多 → 熊本（九州新幹線）", regular: "¥5,840", ret: "¥11,680", online: "¥3,900–¥4,800（Kyushu Net Hayatoku 7）" },
  { route: "熊本 → 鹿兒島中央（九州新幹線）", regular: "¥7,970", ret: "¥15,940", online: "¥7,440（Kyushu Net Kippu）" },
];

/** 表 3：常見行程是否划算。第一列是建議。 */
const worthRows = [
  {
    plan: "建議：3 天內博多 → 由布院 → 別府 → 博多，再加長崎來回",
    tickets: "¥26,020",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✓ 周遊券省 ¥11,020",
  },
  {
    plan: "博多 → 由布院（由布院之森）、別府 → 博多（音速號）；由布院–別府搭巴士",
    tickets: "¥13,040",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✗ 單獨購票便宜 ¥1,960",
  },
  {
    plan: "3 至 5 天內博多 ⇄ 長崎與博多 ⇄ 由布院",
    tickets: "¥25,240",
    pass: "北部九州版 3 天 ¥15,000（5 天 ¥17,000）",
    verdict: "✓ 周遊券省 ¥8,240 以上",
  },
  {
    plan: "博多 ⇄ 鹿兒島中央來回",
    tickets: "¥23,900",
    pass: "全九州版 3 天 ¥22,000",
    verdict: "✓ 周遊券省 ¥1,900",
  },
  {
    plan: "一週：從博多來回長崎、由布院與鹿兒島",
    tickets: "¥49,140",
    pass: "全九州版 7 天 ¥26,000",
    verdict: "✓ 周遊券省 ¥23,140",
  },
  {
    plan: "熊本 ⇄ 鹿兒島中央來回",
    tickets: "¥15,940",
    pass: "南部九州版 3 天 ¥12,000",
    verdict: "✓ 周遊券省 ¥3,940",
  },
  {
    plan: "只有博多 ⇄ 長崎來回",
    tickets: "¥12,980",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✗ 單獨購票便宜 ¥2,020",
  },
  {
    plan: "只有博多 ⇄ 由布院來回",
    tickets: "¥12,260",
    pass: "北部九州版 3 天 ¥15,000",
    verdict: "✗ 單獨購票便宜 ¥2,740",
  },
];

/** 表 4：各版本可搭的列車（依 JR 九州列示）。 */
const coverageRows = [
  {
    service: "九州新幹線（瑞穗號、櫻花號、燕子號）",
    all: "✓ 博多–鹿兒島中央",
    north: "△ 僅限博多–熊本",
    south: "△ 僅限熊本–鹿兒島中央",
  },
  { service: "西九州新幹線（海鷗號，往長崎）", all: "✓", north: "✓", south: "✗" },
  { service: "由布院之森、音速號與大部分特急", all: "✓", north: "✓", south: "✗（僅少數，例如 阿蘇BOY!、A列車、九州橫斷特急）" },
  { service: "免費指定席", all: "不限次數", north: "最多 6 次", south: "最多 6 次" },
  { service: "山陽新幹線博多–小倉", all: "✗", north: "✗", south: "✗" },
  { service: "觀光列車 36+3", all: "綠色車廂（Green Car），須加價", north: "綠色車廂（Green Car），須加價", south: "綠色車廂（Green Car），須加價" },
  { service: "九州七星號（Seven Stars）、或る列車、KANPACHI ICHIROKU", all: "✗", north: "✗", south: "✗" },
  { service: "JR 九州巴士、福岡市地下鐵、其他鐵路公司", all: "✗", north: "✗", south: "✗" },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年 JR九州鐵路周遊券多少錢？",
    a: "全九州版 3 天 ¥22,000、5 天 ¥24,000、7 天 ¥26,000；北部九州版 3 天 ¥15,000、5 天 ¥17,000；南部九州版 3 天 ¥12,000（JR 九州，2026 年 12 月 16 日確認；6 至 11 歲兒童半價；天數連續計算）。這些價格自 2025 年 4 月 1 日起適用，2026 年 10 月 1 日並未變動，當時調漲的只有全國版 Japan Rail Pass；JR 九州自己的鐵路周遊券線上購票每種都便宜 ¥1,000。",
  },
  {
    q: "JR 北部九州版周遊券划算嗎？",
    a: "有兩趟長途往返就划算：博多 ⇄ 長崎加上博多 ⇄ 由布院，依 JR 九州一般票價為 ¥25,240，北部九州版 3 天為 ¥15,000（5 天 ¥17,000）。只有一趟長崎或由布院來回（¥12,980 或 ¥12,260）時，單獨購票比較便宜。北部九州版適用熊本／三角與大分以北的地區、九州新幹線博多–熊本與西九州新幹線，最多可免費劃位 6 次。",
  },
  {
    q: "JR九州鐵路周遊券可以搭博多到小倉嗎？",
    a: "新幹線不行：博多–小倉是 JR 西日本的山陽新幹線，任何一種 JR九州鐵路周遊券都不適用。博多與小倉之間的 JR 九州在來線（包括音速號特急）則可用全九州版與北部九州版搭乘。",
  },
  {
    q: "JR九州鐵路周遊券可以退款嗎？",
    a: "只能在開始使用前退款，並扣除 10%：在 JR KYUSHU RAIL PASS 線上購票網站購買的周遊券，可在該網站於使用首日 23:00 前申請；在 JR 九州櫃檯開立的周遊券，須在使用首日的前一天以前到原櫃檯辦理。海外旅行社的兌換券由旅行社處理退款。開始使用後一律不退款（JR 九州，2026 年 12 月 16 日確認）。",
  },
  {
    q: "JR九州鐵路周遊券可以搭由布院之森嗎？",
    a: "可以，全九州版與北部九州版都能搭，南部九州版不適用。由布院之森全車指定席：全九州版可免費不限次數劃位，北部九州版則會使用 6 次免費劃位額度中的 1 次。不用周遊券的話，博多到由布院依 JR 九州一般指定席票價單程 ¥6,130。",
  },
];

const SAME_DAY_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "博多站周邊飯店",
    kind: "飯店",
    ctaLabel: "查看博多飯店 →",
    why: "九州新幹線、往長崎的接力海鷗號與由布院之森都從博多發車。",
  },
  {
    label: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府與別府地獄",
    kind: "一日遊",
    ctaLabel: "查看由布院、別府一日遊 →",
    why: "如果從福岡出發只去由布院與別府，巴士一日遊的費用可能比 3 天周遊券便宜。",
  },
  {
    label: "福岡出發長崎小團一日遊",
    kind: "一日遊",
    ctaLabel: "查看長崎一日遊 →",
    why: "8:00 從博多站出發，約 18:00 返回：原爆資料館、和平公園與哥拉巴園。",
  },
  {
    label: "Klook 日本 eSIM",
    kind: "eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "在 JR 九州周遊券網站劃位、查詢兌換處開放時間都要上網，抵達當天就需要行動數據。",
  },
];
const sameDayCards: KlookSameDayCard[] = jrKyushuSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_ZH[i] ?? {}),
);

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR九州鐵路周遊券（北部九州版、南部九州版、全九州版）",
    ctaLabel: "查看 JR九州周遊券 →",
    why: "JR 九州將 Klook 列為周遊券的海外販售管道之一。算過行程、確認周遊券較划算後再購買，並在商品頁確認兌換券的兌換地點。",
  },
  {
    label: "博多站周邊飯店",
    ctaLabel: "查看博多飯店 →",
    why: "北部所有使用 JR九州周遊券的行程都從博多出發：九州新幹線、往長崎的接力海鷗號與由布院之森都從這個車站發車。",
  },
  {
    label: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府與別府地獄",
    ctaLabel: "查看由布院、別府一日遊 →",
    why: "如果從福岡出發只去由布院與別府，一天的巴士行程可能比 3 天周遊券便宜，購買前請比較兩者價格。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "在 JR 九州周遊券購票網站劃位、查詢兌換處開放時間都要上網，抵達福岡當天就需要行動數據。",
  },
];
const tripPrepItems: KlookTripPrepItem[] = jrKyushuPassTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tours = [
  withKlookLocale(jrKyushuRailPass, LOCALE, {
    title: "JR九州鐵路周遊券（北部九州版、南部九州版、全九州版）",
    desc: "依地區分 3、5 或 7 天，限持外國護照並蓋有短期停留戳章的旅客；Klook 的說明將博多、由布院與別府列在北部九州版範圍內",
  }),
  withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
    title: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府與別府地獄",
    desc: "福岡出發的 10.5 小時併團行程。一條路線含海地獄與由布院之森列車，另一條含海地獄與竈地獄門票",
  }),
  withKlookLocale(nagasakiSmallGroupDayTour, LOCALE, {
    title: "福岡出發長崎小團一日遊",
    desc: "8:00 從博多站出發，約 18:00 返回，行程有原爆資料館、和平公園、濱町商店街與哥拉巴園",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: TITLE }];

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

export default function ZhTwJrKyushuRailPassPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-tw"] }),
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
            三種周遊券的 3、5、7 天價格、哪一種適合您的路線、對照 JR 九州到鹿兒島、長崎與由布院的票價是否划算，以及兌換券在哪裡兌換。
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED}確認價格`, "JR 九州官方票價", "以實際路線試算是否划算"].map((t) => (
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
            <span className={styles.verdictLabel}>重點整理</span>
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
                <p className={styles.verdictStatLabel}>划算的條件</p>
                <p className={styles.verdictStatValue}>2 趟以上的長途往返</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR九州鐵路周遊券</strong>（JR Kyushu Rail Pass）全九州版 3 / 5 / 7 天 <strong>¥22,000 / ¥24,000 / ¥26,000</strong>，北部九州版 3 / 5 天 <strong>¥15,000 / ¥17,000</strong>，南部九州版 3 天 <strong>¥12,000</strong>；天數連續計算，6 至 11 歲兒童半價（JR 九州，{CHECKED}確認）。搭博多 ⇄ 鹿兒島中央來回（單獨購票 ¥23,900）就買<strong>全九州版</strong>；福岡、別府、由布院與長崎則買<strong>北部九州版</strong>。價格自 2025 年 4 月 1 日起未變，2026 年 10 月 1 日調漲的只有全國版 Japan Rail Pass；透過 JR 九州官網購買，每種周遊券都便宜 ¥1,000。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR九州鐵路周遊券 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="與周遊券一起預訂：博多住宿、一日遊與行動數據" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>2026 年 JR九州鐵路周遊券多少錢？</h2>
          <p className={styles.bodyText}>
            依地區與天數，成人 ¥12,000 至 ¥26,000，6 至 11 歲兒童半價。福岡、由布院與別府請買<strong>北部九州版</strong>（3 天 ¥15,000、5 天 ¥17,000）；博多 ⇄ 鹿兒島中央的新幹線來回需要 ¥22,000 起的<strong>全九州版</strong>。
          </p>
          <Table head={["周遊券", "3 天（成人 / 兒童）", "5 天（成人 / 兒童）", "7 天（成人 / 兒童）", "成人，JR 九州線上購票"]}>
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
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周遊券頁面</a>（{OFFICIAL}）與{" "}
            <a href={GUIDEBOOK} target="_blank" rel="noopener" style={sourceLink}>JR 九州周遊券指南</a>（2026 年 4 月 1 日版）中的線上購票價格。兒童為 6 至 11 歲；天數連續計算。JR 九州另販售福岡與近郊可用的 2 天 JR KYUSHU MOBILE PASS，價格 ¥3,500。
          </p>
          <div style={{ marginTop: "1rem" }}>
            <Table head={["周遊券", "適用範圍"]}>
              {areaRows.map((row) => (
                <tr key={row.pass}>
                  <td className={styles.tdProvider}>{row.pass}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.area}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            划算嗎？以單程一般票價 × 實際搭乘次數，對照涵蓋這些區間的最便宜周遊券：
          </p>
          <Table head={["行程", "單程一般票價", "搭乘次數", "單獨購票合計", "周遊券", "結果"]}>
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
            最後確認：{CHECKED_ISO}。一般成人票價（車票加指定席，一般期間）依{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>JR 九州 2025 年 4 月票價調整指南</a>（{FARE_SOURCE}）；周遊券價格依 {OFFICIAL}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看 JR九州鐵路周遊券 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>建議與周遊券一併預訂：</strong>博多站的住宿、由布院與別府巴士一日遊或博多出發的長崎一日遊（各可取代周遊券的一天），以及途中使用列車 App 與劃位所需的日本 eSIM。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              博多站周邊飯店 →
            </KlookLink>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              福岡出發由布院、別府一日遊 →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              博多出發長崎一日遊 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 日本 eSIM →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection} id="which-pass">
          <span className={styles.sectionLabel}>選哪一種</span>
          <h2 className={styles.sectionTitle}>JR九州鐵路周遊券該買哪一種？</h2>
          <p className={styles.bodyText}>
            福岡、別府、由布院與長崎買<strong>北部九州版</strong>（3 天 ¥15,000）；只要路線有鹿兒島中央或宮崎，就買<strong>全九州版</strong>（3 天 ¥22,000），光是博多 ⇄ 鹿兒島中央來回，單獨購票就要 ¥23,900。舊的 JR九州鐵路周遊券（福岡廣域版）已不再販售：JR 九州在 2024 年 3 月 31 日結束販售，福岡地區現在改為 2 天 ¥3,500、只能坐自由席的 Mobile Pass。
          </p>
          <Table head={["周遊券", "成人價格", "天數", "適用範圍的端點", "免費劃位", "適合"]}>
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
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周遊券頁面</a>（{OFFICIAL}）、<a href={MOBILE_PASS} target="_blank" rel="noopener" style={sourceLink}>JR KYUSHU MOBILE PASS</a>（{MOBILE_PASS}）與 <a href={NEWS} target="_blank" rel="noopener" style={sourceLink}>JR 九州最新消息</a>中 2024 年 3 月 1 日的停售公告（{NEWS}）。6 至 11 歲兒童半價。Mobile Pass 須在有人剪票口出示手機畫面，不能搭任何新幹線（包括博多–久留米）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看 JR九州鐵路周遊券（全九州版、北部九州版、南部九州版）→
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>住宿安排：</strong>使用 JR九州鐵路周遊券的行程通常住博多，接著住音速號或由布院之森沿線的別府，全九州版則在新幹線終點鹿兒島中央過夜。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            {(
              [
                ["fukuoka", "Agoda 福岡飯店 →"],
                ["beppu", "Agoda 別府飯店 →"],
                ["kagoshima", "Agoda 鹿兒島飯店 →"],
              ] as const
            ).map(([city, label]) => (
              <a
                key={city}
                href={agodaCityUrl(city, LOCALE, "zh-tw-jr-kyushu-rail-pass")}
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
          heading="使用 JR九州鐵路周遊券住哪裡：博多、別府、鹿兒島"
          intro="每一站各有 Agoda 與 Klook 的飯店搜尋，旁邊附上同一城市的 Trip.com 飯店列表。"
          mapArea="hakata"
        />

        <section className={styles.bodySection} id="northern-kyushu-pass">
          <span className={styles.sectionLabel}>北部九州版</span>
          <h2 className={styles.sectionTitle}>JR 北部九州版周遊券划算嗎？</h2>
          <p className={styles.bodyText}>
            3 至 5 天內有兩趟長途往返就划算：博多 ⇄ 長崎加上博多 ⇄ 由布院，依 JR 九州一般票價為 ¥25,240，<strong>北部九州版</strong> 3 天為 ¥15,000（5 天 ¥17,000）。只有一趟長崎或由布院來回（¥12,980 或 ¥12,260）時，單獨購票比較便宜。
          </p>
          <p className={styles.bodyText}>
            北部九州版適用熊本／三角以北與大分以北的 JR 九州列車：九州新幹線博多–熊本、往長崎的西九州新幹線、往別府與大分的音速號，以及由布院之森。最多可免費劃位 6 次；鹿兒島中央、宮崎，以及日輪號、指宿之玉手箱、海幸山幸與霧島號特急都不在範圍內。和其他版本一樣，不能搭博多–小倉的新幹線。<Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>九州 5 天行程（英文）</Link>逐日試算了北部九州版的行程。
          </p>
        </section>

        <section className={styles.comparisonSection} id="oct-2026-pass">
          <span className={styles.sectionLabel}>2025 與 2026 年的變更</span>
          <h2 className={styles.sectionTitle}>JR九州鐵路周遊券在 2026 年 10 月 1 日有變動嗎？</h2>
          <p className={styles.bodyText}>
            沒有。JR 集團於 2026 年 4 月 9 日公布的 2026 年 10 月 1 日價格調整，對象是全國版 <strong>Japan Rail Pass</strong>（普通車廂 7 / 14 / 21 天 ¥50,000 / ¥80,000 / ¥100,000 → ¥53,000 / ¥84,000 / ¥105,000）。JR九州鐵路周遊券維持 JR 九州在 <strong>2025 年 4 月 1 日</strong>訂定的價格，當時每一種都調漲 ¥1,000 至 ¥3,000。2026 年 10 月 1 日另外推出一張日本國內用的周遊券<strong>「九州であおう」乘車周遊券</strong>：3 天 ¥23,000 可搭 JR 九州所有路線，只能坐自由席，販售至 2026 年 12 月 21 日。
          </p>
          <Table head={["周遊券（成人）", "2025 年 4 月 1 日以前", "現在", "變動"]}>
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
            2026 年 10 月 1 日的周遊券與全九州版 3 天比較：
          </p>
          <Table head={["", "「九州であおう」周遊券（2026 年 10 月 1 日至 12 月 24 日）", "全九州版 3 天"]}>
            {aouRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.aou}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.krp}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={REVISION_2025} target="_blank" rel="noopener" style={sourceLink}>JR 九州 2025 年 4 月調整公告</a>（{REVISION_2025}）、jrkyushu.co.jp 上的{" "}
            <a href={JR_PASS_REVISION} target="_blank" rel="noopener" style={sourceLink}>JR 集團 Japan Rail Pass 價格調整公告</a>
            （日文；JAPAN RAIL PASS 預約網站在一段期間內維持舊價格）與{" "}
            <a href={AOU_PASS} target="_blank" rel="noopener" style={sourceLink}>JR 九州「九州であおう」頁面</a>（{AOU_PASS}，日文）。「九州であおう」周遊券在使用首日 1 個月前的 5:30 開始販售，最晚可在 2026 年 12 月 22 日開始使用；JR 九州每售出一張成人周遊券，就捐 ¥1,000 給熊本縣作為震災復興之用。山陽新幹線博多–小倉與博多南線不適用。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR九州周遊券划算嗎？</h2>
          <p className={styles.bodyText}>
            3 至 5 天內有兩趟長途往返就划算；若只安排一次一日遊，或只遊覽由布院與別府，則不划算。下表以 JR 九州一般票價（車票加指定席，一般期間）加總多數旅客規劃的行程；由布院–別府通常搭巴士，不計入。
          </p>
          <Table head={["您的行程", "單獨購票", "周遊券", "結果"]}>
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
            上述合計所用的單程票價（未註明者從博多出發）：
          </p>
          <Table head={["區間（單程）", "一般票價", "來回", "JR 九州線上票價"]}>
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
            最後確認：{CHECKED_ISO}（{FARE_SOURCE}）。一般票價依{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>JR 九州 2025 年 4 月票價調整指南</a>
            計算，該指南列出每種線上車票相對於一般期間成人一般指定席票價的優惠金額。線上票價有張數限制，部分須在 3 天或 7 天前購買。兒童半價。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>付款之前，</strong>先確認兩件票價以外的事。周遊券只能在開始使用前退款，JR 九州會扣除 10% 後退還（<a href="#refunds" style={sourceLink}>期限見下方</a>），而且天數從開始日起連續計算，所以請先決定長程移動的日期。另外，如果某一段只是一趟一日遊，JR 九州官網的優惠車票（到長崎 ¥3,400 起）可能比周遊券更便宜。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR九州鐵路周遊券 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一趟旅程一起預訂"
          heading="搭配 JR九州鐵路周遊券一起預訂什麼"
          intro="周遊券、博多住宿、可以取代周遊券一天的一日遊，以及行動數據。Klook 價格依日期而變，請打開商品頁查看所選日期的價格。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>適用範圍</span>
          <h2 className={styles.sectionTitle}>JR九州周遊券可以搭哪些列車？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            適用範圍內的 JR 九州列車，包括新幹線與特急的普通車廂。最容易忽略的是不適用的部分：博多–小倉的新幹線、豪華觀光列車，以及所有非 JR 路線。
          </p>
          <Table head={["列車／服務", "全九州版", "北部九州版", "南部九州版"]}>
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
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>jrkyushu.co.jp</a>
            。JR 九州 2026 年 4 月的指南列出，肥薩線八代–吉松與吉松–隼人區間因豪雨停駛。北部九州版不能搭日輪號、指宿之玉手箱、海幸山幸與霧島號特急。在 JR 九州周遊券線上購票網站劃的座位不計入 6 次免費指定席，額外劃位每區間 ¥1,000（D&S 列車 ¥1,500）。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新幹線</span>
          <h2 className={styles.sectionTitle}>JR九州鐵路周遊券可以搭博多到小倉嗎？</h2>
          <p className={styles.bodyText}>
            新幹線不行。博多–小倉是 JR 西日本的山陽新幹線，任何一種 JR九州鐵路周遊券都不適用；兩站之間的 JR 九州在來線（包括音速號特急）則可用全九州版與北部九州版搭乘，小倉站也能兌換這兩種周遊券。
          </p>
          <p className={styles.bodyText}>
            西九州新幹線方面，全九州版與北部九州版可以搭：武雄溫泉–長崎的西九州新幹線海鷗號，以及博多–武雄溫泉的接力海鷗號特急都包括在內，接力海鷗號加海鷗號一起劃位只算 1 次指定席。南部九州版不適用。
          </p>
          <p className={styles.bodyText}>
            九州新幹線方面，全九州版可搭博多–鹿兒島中央全線，北部九州版限博多–熊本，南部九州版只限熊本–鹿兒島中央。
          </p>
          <p className={styles.bodyText}>
            由於<strong>山陽新幹線博多–小倉區間</strong>屬於 JR 西日本，從大阪或廣島搭新幹線過來，到博多為止要另外買票（該路線的票價請看<Link href="/guides/transport/osaka-to-hiroshima-shinkansen" hrefLang="en" style={linkStyle}>大阪到廣島新幹線攻略（英文）</Link>）。如果行程大多在本州，可以比較 7 天 ¥53,000 起的{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>全國版 JR Pass（英文）</Link>
            。
          </p>
        </section>

        <section className={styles.comparisonSection} id="seats">
          <span className={styles.sectionLabel}>由布院之森與座位</span>
          <h2 className={styles.sectionTitle}>JR九州鐵路周遊券可以搭由布院之森嗎？</h2>
          <p className={styles.bodyText}>
            可以，全九州版與北部九州版都能搭由布院之森，南部九州版不行。全車都是指定席，所以要先劃位：全九州版免費不限次數，北部九州版用掉 6 次免費指定席中的 1 次。不用周遊券的話，由布院之森從博多到由布院依一般指定席票價單程 ¥6,130，JR 九州的線上車票 Kyushu Net Kippu 為 ¥5,600。2026 年 10 至 12 月的 ¥23,000「九州であおう」周遊券，若沒有另購指定席特急券就不能搭由布院之森。時刻、運行日程與劃位方式請看{" "}
            <Link href="/guides/transport/yufuin-no-mori-train" hrefLang="en" style={linkStyle}>由布院之森列車攻略（英文）</Link>
            。
          </p>
          <Table head={["周遊券", "免費指定席", "用完免費次數後", "由布院之森"]}>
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
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周遊券頁面</a>（{OFFICIAL}）。免費指定席可在九州的 JR 九州售票櫃檯（Midori-no-madoguchi）或指定席售票機劃位。最該先劃位的是由布院之森：JR 九州在 1 個月前的 10:00 開放座位購票（為撰寫九州行程攻略，於 2026 年 11 月 7 日在 JR 九州網站確認）。
          </p>
        </section>

        <section className={styles.comparisonSection} id="refunds">
          <span className={styles.sectionLabel}>劃位與退款</span>
          <h2 className={styles.sectionTitle}>JR九州鐵路周遊券可以退款嗎？</h2>
          <p className={styles.bodyText}>
            只能在開始使用前退款，並扣除 10%：在 JR KYUSHU RAIL PASS 線上購票網站購買的周遊券可在使用首日 23:00 前申請，在 JR 九州櫃檯開立的周遊券須在使用首日的前一天以前辦理。在 JR 九州售票櫃檯或售票機劃位免費；在線上預先劃位每區間 ¥1,000，觀光列車（D&amp;S 列車）為 ¥1,500。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>
                  劃位與退款
                </caption>
                <thead>
                  <tr>
                    {["", "辦理地點", "費用／手續費", "限制／期限"].map((h) => (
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
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 九州周遊券頁面</a>（{OFFICIAL}）的「Seat Reservations」與「Regarding Refunds」。列車客滿不構成退款理由。福岡地區的 Mobile Pass 只能在啟用前退款，手續費 ¥440（{MOBILE_PASS}）。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>購買方式</span>
          <h2 className={styles.sectionTitle}>JR九州鐵路周遊券在哪裡買、在哪裡兌換？</h2>
          <p className={styles.bodyText}>
            可在 JR 九州的周遊券線上購票網站購買（比車站價格便宜 ¥1,000）、向海外旅行社購買兌換券（JR 九州列出 JTB、日本旅行（Nippon Travel Agency）、JALPAK、KKday、Klook 與 Ctrip），或抵達後在 JR 九州櫃檯購買（現金、信用卡或支付寶（Alipay））。無論以哪種方式購買，之後都要到 JR 九州指定櫃檯領取：博多與福岡機場兌換櫃檯辦理全九州版與北部九州版，鹿兒島中央與宮崎辦理全九州版與南部九州版。
          </p>
          <p className={styles.bodyText}>
            每位使用者都要攜帶護照正本（不接受照片或影本），且護照上須有入境時取得的「短期停留」入境章或貼紙。線上購買者還要帶付款用的信用卡與 QR code 兌換單；旅行社的兌換券自開立起 3 個月內有效。周遊券對象是持外國護照、居住在日本以外的旅客，只限購買者本人使用。
          </p>
          <Table head={["兌換櫃檯", "全九州版", "北部九州版", "南部九州版", "營業時間（每天）"]}>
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
            最後確認：{CHECKED_ISO}，依{" "}
            <a href={RECEPTION} target="_blank" rel="noopener" style={sourceLink}>JR 九州周遊券兌換地點</a>（{RECEPTION}）與{" "}
            <a href={HOW_TO_BUY} target="_blank" rel="noopener" style={sourceLink}>購買方式</a>（{HOW_TO_BUY}）。福岡機場櫃檯只兌換向旅行社或線上購買的周遊券，並可劃位取票。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR九州鐵路周遊券 →
            </KlookLink>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              博多站周邊飯店 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一日遊或周遊券</span>
          <h2 className={styles.sectionTitle}>去由布院與長崎，該買周遊券還是參加一日遊？</h2>
          <p className={styles.bodyText}>
            如果由布院與別府是唯一一趟從福岡出發的行程，預訂巴士一日遊就能一次走訪兩個小鎮與別府地獄，不需要周遊券。路線比較請看{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>福岡出發由布院、別府一日遊攻略（英文）</Link>
            。較長的行程，{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>九州 5 天行程（英文）</Link>
            逐日試算北部九州版，{" "}
            <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>福岡 2 天行程（英文）</Link>
            則說明為什麼市區兩天很少需要周遊券。鐵路周遊券也不能搭往唐人町的福岡市地下鐵，巨蛋旁美術館的票價、開放時間與參觀所需時間，請看{" "}
            <Link href="/guides/attractions/teamlab-fukuoka-tickets" hrefLang="en" style={linkStyle}>teamLab 福岡門票攻略（英文）</Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              由布院、別府一日遊 →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              長崎一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在長崎縣，出發前值得先購票的有兩個：<Link href="/guides/attractions/huis-ten-bosch-tickets" hrefLang="en" style={linkStyle}>豪斯登堡（英文）</Link>與<Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>軍艦島登島行程（英文）</Link>。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            改搭巴士嗎？<Link href="/guides/transport/sunq-pass" hrefLang="en" style={linkStyle}>SUNQ Pass（英文）</Link>可搭九州各地的高速巴士與路線巴士，3 天 ¥8,500 起。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            從博多搭 JR 香椎線可到海之中道，前往<Link href="/guides/attractions/marine-world-uminonakamichi-tickets" hrefLang="en" style={linkStyle}>海之中道海洋世界（英文）</Link>（成人 ¥2,500）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在福岡市內，<Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>福岡觀光周遊券 Fukuoka Tourist City Pass（英文）</Link>一天內可搭巴士、鐵路、地下鐵與渡輪（¥2,500）。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在別府，一張<Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>別府地獄巡禮（英文）</Link>門票（成人 ¥2,400）2 天內可參觀全部 7 個地獄。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            沿途景點方面，<Link href="/guides/attractions/kumamoto-castle-tickets" hrefLang="en" style={linkStyle}>熊本城（英文）</Link>成人 ¥800，長崎的<Link href="/guides/attractions/glover-garden-tickets" hrefLang="en" style={linkStyle}>哥拉巴園（英文）</Link>¥1,300。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="九州鐵路旅行接著預訂什麼"
          intro="周遊券涵蓋鐵路交通，以下商品則可搭配抵達後的行程。請打開商品頁查看所選日期的目前價格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程 2026：搭 JR 遊福岡、別府與長崎（英文）" },
            { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福岡 2 天行程 2026：太宰府、柳川或由布院（英文）" },
            { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "福岡出發由布院與別府一日遊 2026：跟團與火車比較（英文）" },
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 福岡森林門票 2026：價格與參觀時間（英文）" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 價格 2026：7、14、21 天費用與是否划算（英文）" },
            { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "大阪到廣島新幹線（英文）" },
            { href: "/zh-tw/guides/transport/hokkaido-rail-pass", title: "北海道鐵路周遊券 2026：價格與是否划算" },
            { href: "/guides/transport", title: "更多交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>兩趟長程移動，周遊券就比較划算</h2>
            <p className={styles.ctaBannerDesc}>
              從博多來回長崎與由布院，單獨購票為 ¥25,240；北部九州版鐵路周遊券 3 天 ¥15,000。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 JR九州鐵路周遊券 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
