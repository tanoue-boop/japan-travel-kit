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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  fujiHakoneDayTour,
  galaNaebaSkiDayTripTokyo,
  jrTokyoWidePass,
  fujikawaguchikoHotels,
  karuizawaShinkansenDayTrip,
  karuizawaShinjukuDayTour,
  kawaguchikoYamanakakoBusTour,
  keiseiSkylinerUrl,
  klookEsim,
  naritaExpressRoundTripUrl,
  nikkoCulturalDayTourUrl,
  nikkoWorldHeritageDayTour,
} from "../../../../lib/klook-links";
import Stay22Map from "../../../../components/Stay22Map";
import { karuizawaPrinceLiftTicket } from "../../../../lib/klook-links-a35";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";

// Traditional Chinese (Taiwan) edition of /guides/transport/tokyo-wide-pass, as of 2026-12-02
// (task jtk-20261202-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in
// the same order. Every price, fare, date and source is the English page's (jreast.co.jp pass
// page and terms, the 28 January 2026 press release, eki-net shinkansen tables, the 2026
// fare-revision pamphlet, Fujikyu, Tokyo Monorail, Tobu as carried); nothing added and no
// first-hand claims.
// Title term: JR東京廣域周遊券 — JR East's own Traditional Chinese page
// (jreast.co.jp/zh-CHT/multi/pass/tokyowidepass.html), bring-you.info (?p=28996 "JR東京廣域周遊券攻略"),
// ec.ltn.com.tw, uptogo.com.tw and hk01.com write the pass this way.
// Klook ad id: the spare list in data/klook-adids.json was empty on 2 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/tokyo-wide-pass";
// R04 (23 Dec 2026, jtk-20261223-R04): title changed for the 2nd and last time (1st: eba2288d, 6 Dec).
const TITLE = "JR東京廣域周遊券 2026：價格、劃位、3天回本行程";
const H1 = "JR東京廣域周遊券 2026：¥16,000 價格、劃位教學與 3 天怎麼回本";
const DESC =
  "JR東京廣域周遊券 2026 成人 ¥16,000，連續 3 天。輕井澤 ¥11,860 加日光 ¥8,280 來回就回本；劃位教學、哪些車不能搭。";

const CHECKED = dateLabel("2026-10-30", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-10", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-10";
const MONORAIL_CHECKED = dateLabel("2026-10-25", LOCALE);
const TOBU_CHECKED = dateLabel("2026-10-19", LOCALE);
const FARE_CHECKED = dateLabel("2026-11-19", LOCALE);
const FARE_CHECKED_ISO = "2026-11-19";
const TODAY = dateLabel("2026-11-28", LOCALE);
const TODAY_ISO = "2026-11-28";
/** R06 (6 Dec 2026): pass price, Fuji Excursion fare and JNTO's note on the 2026 changes re-read. */
const R06 = dateLabel("2026-12-06", LOCALE);
const R06_ISO = "2026-12-06";
/** R02 (15 Dec 2026): pass page, terms and the English area map read on jreast.co.jp — same edge stations as the English page. */
const R02 = dateLabel("2026-12-15", LOCALE);
const R02_ISO = "2026-12-15";
/**
 * R04 (23 Dec 2026): read by node fetch / pdfjs on 23 Dec 2026 —
 *   jreast.co.jp pass page (adult ¥16,000 / child ¥8,000, ~¥21,500 example) and terms (seat tickets from a
 *   reserved-seat ticket machine, ticket office or Travel Center before boarding; Tokaido Shinkansen, JR bus,
 *   Hayabusa/Komachi, GranClass, Green Car excluded; Tobu-only limited expresses excluded);
 *   JR East FAQ (rail pass holders: up to 15 online reservations including the pass; the limit resets once the
 *   tickets are picked up; tickets go on sale 10:00 JST one month before the boarding date);
 *   eki-net JR-EAST Train Reservation guide seat_ticket.html (for passes bought elsewhere, seats not picked up by
 *   21:00 the day before are cancelled automatically);
 *   Tobu spacia_JR.pdf: JR Shinjuku–Tobu-Nikko fare ¥2,040 + JR through limited express charge ¥2,100 = ¥4,140.
 */
const R04 = dateLabel("2026-12-23", LOCALE);
const R04_ISO = "2026-12-23";
const NIKKO_RT = "¥8,280";
const JREAST_FAQ = "https://www.jreast.co.jp/en/multi/faq/";
const EKINET_SEAT_GUIDE = "https://www.eki-net.com/top/tr/guide/reserve/seat_ticket.html";
const JR_EAST_TRAIN_RESERVATION = "https://www.eki-net.com/en/jreast-train-reservation/Top/Index";
const TOBU_JR_PDF = "https://www.tobu.co.jp/pdf/transit_fare/spacia_JR.pdf";

/** 劃位方式：依 JR 東日本使用條件、FAQ 與 JR-EAST Train Reservation 指南，2026 年 12 月 23 日確認。 */
const seatRows = [
  {
    how: "結論",
    where: "上車前取得指定席券",
    rule: "普通車廂指定席不另收費。可在車站的指定席售票機、綠色窗口劃位，或在 JR-EAST Train Reservation 線上預約：線上未取票的預約最多 15 筆（含周遊券本身），取票後額度重置。",
  },
  {
    how: "線上：JR-EAST Train Reservation",
    where: "JR 東日本官方訂票網站",
    rule: "乘車日 1 個月前的 10:00（日本時間）開放。預約後須在車站售票機或窗口取出指定席券才能上車；在其他管道購買的周遊券，若前一天 21:00 前未取票，預約會自動取消。",
  },
  {
    how: "車站：指定席售票機",
    where: "JR 東日本主要車站",
    rule: "兌換周遊券後，可直接在指定席售票機（Reserved Seat Ticket Vending Machine）劃位。",
  },
  {
    how: "車站：綠色窗口、旅遊服務中心",
    where: "JR 售票處（Midori-no-Madoguchi）、JR EAST Travel Service Center",
    rule: "由站務人員代為劃位，適合要一次劃好多班列車或需要說明時使用。",
  },
  {
    how: "上車後",
    where: "—",
    rule: "上車後不能再改成指定席。富士回遊、翼號、日光號、鬼怒川號、SPACIA 鬼怒川號全車指定席，必須先劃位。",
  },
];

/** 官方路線圖的文字版：各方向範圍內最遠的車站。 */
const edgeRows = [
  {
    dir: "結論",
    line: "從東京往各方向",
    edge: "GALA湯澤、佐久平、大前、小淵澤、河口湖、那須鹽原／黑磯、大津港、伊豆急下田",
    trips: "河口湖、輕井澤、日光、GALA湯澤、伊豆、水戶與兩座機場都在範圍內；仙台、新潟、長野、京都不在範圍內",
  },
  { dir: "西北", line: "上越新幹線", edge: "GALA湯澤（僅冬季與春季營運）、越後湯澤", trips: "GALA湯澤滑雪一日遊；上毛高原也在範圍內" },
  { dir: "西", line: "北陸新幹線", edge: "佐久平（JR 小海線為小諸）", trips: "輕井澤（範圍終點前一站）" },
  { dir: "西（群馬）", line: "JR 吾妻線", edge: "大前", trips: "經長野原草津口前往草津溫泉；最後的巴士區段不適用" },
  { dir: "西（富士山）", line: "中央線 + 富士急行", edge: "小淵澤（中央線）、河口湖（富士急行）", trips: "河口湖與富士山景、甲府" },
  { dir: "北", line: "東北新幹線 + 東北本線", edge: "那須鹽原（新幹線）、黑磯（在來線）", trips: "那須高原、宇都宮" },
  { dir: "北（日光）", line: "JR 日光線、JR 與東武直通特急", edge: "日光（JR）、東武日光與鬼怒川溫泉（東武）", trips: "日光東照宮、鬼怒川溫泉" },
  { dir: "東北", line: "常磐線 + 水郡線", edge: "大津港（常磐線）、常陸大子（水郡線）", trips: "水戶、日立" },
  { dir: "南", line: "東海道線・伊東線 + 伊豆急行", edge: "伊豆急下田", trips: "橫濱、熱海、伊東、伊豆海岸" },
  { dir: "機場", line: "N'EX（JR）與東京單軌電車", edge: "成田機場、羽田機場", trips: "抵達日或離境日也能用周遊券" },
];

/** 周遊券不適用的列車與服務。依 JR 東日本周遊券頁面與使用條件，2026 年 12 月 15 日確認。 */
const notCoveredRows = [
  {
    service: "結論",
    status: "✗ 需另付費",
    note: "東海道新幹線、隼號與小町號、JR 巴士、地下鐵、市區公車、合作路線以外的私鐵，以及超出上表終點站的區間。",
  },
  { service: "東海道新幹線（東京–名古屋–京都–大阪）", status: "✗ 完全不適用", note: "由其他公司（JR 東海）營運，任何 JR 東日本周遊券皆不適用。" },
  { service: "隼號與小町號（東北新幹線）", status: "✗ 需另付特急費用", note: "使用條件明確排除。到那須鹽原請改搭山彥號或那須野號。" },
  { service: "綠色車廂（Green Car）、GranClass", status: "✗ 需另付費", note: "周遊券僅適用普通車廂；GranClass 不可搭乘。" },
  { service: "JR 巴士", status: "✗ 不可搭乘", note: "使用條件明文規定。前往草津溫泉的最後一段即屬此類。" },
  { service: "從東武車站發車或抵達的特急（例：淺草出發）", status: "✗ 不可搭乘", note: "只限從 JR 線直通進入東武線的列車，且出發站或抵達站其中之一必須是 JR 車站。" },
  { service: "富士山特急、富士山景觀特急、富士登山電車的指定席", status: "✗ 座位費另付", note: "富士急行本身適用，但這些列車的座位費需另付。" },
  { service: "東京地下鐵、都營地下鐵、市區公車", status: "✗ 不適用", note: "市區移動請準備 IC 卡。" },
  { service: "小田急（箱根）、京王、京成（Skyliner）、西武", status: "✗ 不適用", note: "包含的非 JR 路線只有富士急行、伊豆急行、東京單軌電車、臨海線、上信電鐵、New Shuttle 與 JR 東武直通區間。" },
];
const EAST_PASS_CHECKED = dateLabel("2026-11-17", LOCALE);

const ADULT = "¥16,000";
const CHILD = "¥8,000";
const MODEL_ROUTE = "¥21,500";

const OFFICIAL = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";
const OFFICIAL_TERMS = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass_terms.html";
const FUJIKYU_EXCURSION = "https://www.fujikyu-railway.jp/fujikaiyuu/";
const FUJIKYU = "https://www.fujikyu-railway.jp/";
const EKINET_HOKURIKU = "https://www.eki-net.com/top/e-ticket/pdf/hokuriku_normal.pdf";
const EKINET_JOETSU = "https://www.eki-net.com/top/e-ticket/pdf_pr/joetsu_normal.pdf";
const FARE_REVISION = "https://www.jreast.co.jp/2026unchin-kaitei/";
const NEX_TICKETS = "https://www.jreast.co.jp/en/multi/nex/tickets/";
const JR_EAST_PASSES = "https://www.jreast.co.jp/en/multi/pass/";
const JRP = "https://japanrailpass.net/en/";
const PRINCE_LIFT = "https://www.princehotels.co.jp/ski/karuizawa/winter/lift/";

const PASS_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const KAWAGUCHIKO_URL = klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE);
const NIKKO_URL = klookFor(nikkoCulturalDayTourUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const PRINCE_URL = klookFor(karuizawaPrinceLiftTicket.url, LOCALE);
const ESIM_LABEL = "查看 Klook eSIM 價格 →";
const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const NIKKO_HERITAGE_URL = klookFor(nikkoWorldHeritageDayTour.url, LOCALE);
const KARUIZAWA_TOUR_URL = klookFor(karuizawaShinjukuDayTour.url, LOCALE);
const KAWAGUCHIKO_HOTELS_URL = klookFor(fujikawaguchikoHotels.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const h3Style = { fontSize: "1.15rem", marginTop: "1.5rem" } as const;

/** 路線表：各目的地的路線，以及不用周遊券時的來回票價。 */
const destinationRows = [
  {
    dest: "結論",
    line: "河口湖、輕井澤、日光、越後湯澤／GALA湯澤 4 個目的地中任選兩處安排一日遊",
    rt: "¥16,680 以上",
    vs: "+¥680 以上，✓ 買周遊券",
    note: "最便宜的組合「河口湖 ¥8,400 + 日光 ¥8,280」為 ¥16,680，已超過 3 日券 ¥16,000；輕井澤 + 日光 ¥20,140。只安排一趟來回行程，車資不會達到 ¥16,000，最貴的 GALA湯澤也只有 ¥14,260。",
  },
  {
    dest: "河口湖（富士山）",
    line: "富士回遊，新宿 ⇄ 河口湖。JR 路段與富士急行線路段皆可使用周遊券搭乘",
    rt: "¥8,400",
    vs: "−¥7,600，買單程車票",
    note: "依富士急行票價，單程 ¥4,200（¥2,580 + ¥1,620），最快 1 小時 53 分。沒有自由席，請先劃指定席。",
  },
  {
    dest: "輕井澤",
    line: "北陸新幹線，東京 ⇄ 輕井澤",
    rt: "¥11,860",
    vs: "−¥4,140，買單程車票",
    note: "單程 ¥5,930：基本票價 ¥2,750 + 特急費用 ¥3,180，指定席、一般期間。",
  },
  {
    dest: "日光",
    line: "JR 與東武直通特急（日光號、鬼怒川號、SPACIA 鬼怒川號），JR 新宿 ⇄ 東武日光",
    rt: NIKKO_RT,
    vs: "−¥7,720，買單程車票",
    note: "依東武公布的 JR 直通特急票價，JR 新宿–東武日光單程 ¥4,140（票價 ¥2,040 + 特急費用 ¥2,100），JR 直通特急不分旺季淡季。直通到東武日光的班次很少，請先查時刻。從淺草出發的東武特急不適用周遊券。",
  },
  {
    dest: "越後湯澤",
    line: "上越新幹線，東京 ⇄ 越後湯澤",
    rt: "¥13,400",
    vs: "−¥2,600，買單程車票",
    note: "單程 ¥6,700：¥3,520 + ¥3,180。車站全年開放，位於 GALA湯澤的前一站。",
  },
  {
    dest: "GALA湯澤（滑雪）",
    line: "上越新幹線，東京 ⇄ GALA湯澤",
    rt: "¥14,260",
    vs: "−¥1,740，買單程車票",
    note: "單程 ¥7,130：¥3,850 + ¥3,280。GALA湯澤站僅於冬季及春季開放。",
  },
  {
    dest: "兩趟：河口湖 + 日光",
    line: "富士回遊來回 + JR 新宿直通東武日光特急來回",
    rt: "¥16,680",
    vs: "+¥680，買周遊券",
    note: "超過 ¥16,000 的最便宜組合。",
  },
  {
    dest: "兩趟：輕井澤 + 日光",
    line: "北陸新幹線來回 + JR 新宿直通東武日光特急來回",
    rt: "¥20,140",
    vs: "+¥4,140，買周遊券",
    note: "新幹線與直通特急都可用周遊券搭乘指定席。",
  },
  {
    dest: "兩趟：河口湖 + 輕井澤",
    line: "富士回遊來回 + 北陸新幹線來回",
    rt: "¥20,260",
    vs: "+¥4,260，買周遊券",
    note: "不含日光時最便宜的組合。",
  },
  {
    dest: "兩趟：河口湖 + GALA湯澤",
    line: "富士回遊來回 + 上越新幹線來回（冬季）",
    rt: "¥22,660",
    vs: "+¥6,660，買周遊券",
    note: "在連續 3 天內，安排一天遊覽富士山、一天滑雪。",
  },
  {
    dest: "兩趟：GALA湯澤 + 日光",
    line: "JR 東日本官方公布的車資試算範例，指定席",
    rt: `約 ${MODEL_ROUTE}`,
    vs: "約 +¥5,500，買周遊券",
    note: "JR 東日本針對這張周遊券公開的比較。",
  },
  {
    dest: "成田機場",
    line: "N'EX，成田機場 ⇄ 東京",
    rt: "¥5,200",
    vs: "−¥10,800，買 N'EX 來回車票",
    note: "以 N'EX 來回車票計算。分開買兩張單程票，到東京車站單程 ¥3,140。",
  },
  {
    dest: "羽田機場",
    line: "東京單軌電車，羽田 ⇄ 濱松町",
    rt: "¥1,040",
    vs: "−¥14,960",
    note: `單程 ¥520，13 分鐘（東京單軌電車，${MONORAIL_CHECKED}確認）。`,
  },
];

/** 表 1：價格與購買資格。依 JR 東日本。 */
const priceRows = [
  {
    item: "結論",
    value: `${ADULT}／${CHILD}`,
    note: "2026 年連續 3 天，成人 ¥16,000、兒童 ¥8,000。2026 年 3 月 14 日起各調漲 ¥1,000 與 ¥500（原 ¥15,000／¥7,500）。",
  },
  {
    item: "成人（12 歲以上）",
    value: ADULT,
    note: `自 2026 年 3 月 14 日起，由原本的 ¥15,000 調漲。仍寫 ¥15,000 的頁面是舊資訊。${PRICE_CHECKED}確認。`,
  },
  {
    item: "兒童（6～11 歲）",
    value: CHILD,
    note: "同日由 ¥7,500 調漲，正好是成人價格的一半。",
  },
  {
    item: "兒童（0～5 歲）",
    value: "不需購票",
    note: "依 Klook 商品頁說明，未滿 6 歲不單獨占用座位即免費；若占用座位則需購買兒童周遊券。",
  },
  {
    item: "有效期間",
    value: "連續 3 天",
    note: "從您選擇的開始日起連續 3 天，周遊券在票面印製的 3 天內有效。即使其中一天未使用，當天仍計入有效期間。",
  },
  {
    item: "購買資格",
    value: "持外國護照者",
    note: "JR 東日本說明，只有持非日本護照的旅客可使用；不像全國版 JAPAN RAIL PASS 那樣要求「短期滯在」入境身分。",
  },
  {
    item: "需出示的證件",
    value: "護照正本",
    note: "購買與兌換時都需要。JR 東日本說明不能使用影本，且護照在周遊券的整個使用期間內皆須有效。",
  },
];

/** 表 2：周遊券可搭與不可搭的列車。依 JR 東日本。 */
const coverageRows = [
  {
    service: "結論",
    allowed: "JR 東日本 + 合作路線",
    note: "路線圖範圍內的 JR 東日本列車（含新幹線），加上富士急行、伊豆急行、東京單軌電車、臨海線、上信電鐵、New Shuttle，以及前往日光的 JR 與東武直通特急。不適用的項目整理在下一個表格。",
  },
  {
    service: "有效區域內的 JR 東日本路線",
    allowed: "✓ 指定席與自由席",
    note: "普通、快速、急行、特急列車（含新幹線）的普通車廂皆可搭乘，指定席不另收費。翼號、日光號、鬼怒川號、SPACIA 鬼怒川號為全車指定席，請先取得指定席券。",
  },
  {
    service: "到 GALA湯澤、佐久平、那須鹽原的新幹線",
    allowed: "✓ 適用",
    note: "上越新幹線到 GALA湯澤、北陸新幹線到佐久平（途經輕井澤）、東北新幹線到那須鹽原；隼號與小町號除外。GALA湯澤站僅於冬季及春季開放。",
  },
  {
    service: "富士急行全線（含河口湖）",
    allowed: "✓ 適用",
    note: "富士急行全線都在周遊券範圍內，因此可搭富士回遊往返新宿–河口湖。",
  },
  {
    service: "伊豆急行、東京單軌電車、臨海線、上信電鐵",
    allowed: "✓ 適用",
    note: "各公司全線，以及大宮與鐵道博物館之間的 New Shuttle。由於周遊券適用於東京單軌電車，因此也可搭乘至羽田機場。",
  },
  {
    service: "前往東武日光的 JR 與東武直通特急",
    allowed: "✓ 指定席不另收費",
    note: "日光號、鬼怒川號、SPACIA 鬼怒川號直通列車。栗橋到下今市之間只限這些直通列車；從下今市起也可搭東武普通與快速列車到東武日光與鬼怒川溫泉。",
  },
];

/** 表 3：只用營運公司公布的票價計算。 */
const fareRows = [
  {
    journey: "結論",
    fare: "最便宜的兩趟長程 ¥13,600",
    source: "下列各行合計",
    note: "N'EX 來回加上一趟富士回遊來回，比周遊券少 ¥2,400。把 N'EX 換成輕井澤或 GALA湯澤來回，就超過 ¥16,000。",
  },
  {
    journey: "成田機場 ⇄ 東京車站，N'EX 來回車票",
    fare: "成人 ¥5,200，兒童 ¥2,600",
    source: `JR 東日本，${PRICE_CHECKED}確認`,
    note: "14 天內去程與回程各一次，普通車廂指定席。分別購買往返新宿的兩張單程車票，合計為 ¥6,660。",
  },
  {
    journey: "成田機場 → 東京，N'EX 單程",
    fare: "¥3,140",
    source: `JR 東日本，${CHECKED}確認`,
    note: "到品川、澀谷、新宿為 ¥3,330。N'EX 普通車廂的所有座位都可劃位。",
  },
  {
    journey: "新宿 ⇄ 河口湖，富士回遊",
    fare: "單程 ¥4,200，來回 ¥8,400",
    source: `富士急行，${PRICE_CHECKED}確認`,
    note: "基本票價 ¥2,580 + 特急券 ¥1,620，最快 1 小時 53 分。每天有 4 班往返列車，沒有自由席車廂。",
  },
  {
    journey: "羽田機場 ⇄ 濱松町，東京單軌電車",
    fare: "單程成人 ¥520，兒童 ¥260",
    source: `東京單軌電車，${MONORAIL_CHECKED}確認`,
    note: "13 分鐘，約每 5 分鐘一班。金額不大，但可用周遊券搭乘，而且多數東京行程會搭兩次。",
  },
  {
    journey: "JR 東日本的範例：東京 → GALA湯澤 → 大宮 → 東武日光 → 新宿，指定席",
    fare: `約 ${MODEL_ROUTE}`,
    source: `JR 東日本，${PRICE_CHECKED}確認`,
    note: "上越新幹線往返 GALA湯澤，加上日光特急的來回車資。與 ¥16,000 的周遊券相比，兩天的交通約省 ¥5,500。",
  },
];

/** 表 4：旅客容易搞混的三種周遊券。 */
const passRows = [
  {
    pass: "JR東京廣域周遊券",
    price: `成人 ${ADULT}，兒童 ${CHILD}`,
    valid: "連續 3 天",
    covers:
      "東京與關東地區的 JR 東日本路線，加上富士急行、伊豆急行、東京單軌電車、臨海線、上信電鐵全線與 JR 東武直通特急。不含東海道新幹線。",
    pick: "住在東京，安排兩到三趟河口湖、日光、輕井澤、伊豆、GALA湯澤一日遊",
  },
  {
    pass: "JR EAST PASS",
    price: "5 天 ¥35,000，10 天 ¥50,000（兒童半價）",
    valid: "連續 5 天或 10 天",
    covers:
      "不只關東，而是 JR 東日本全線，加上東京單軌電車、青之森鐵道（Aoimori Railway）、IGR 岩手銀河鐵道、仙台機場鐵道、三陸鐵道、北越急行。",
    pick: "行程包含仙台、青森、新潟或長野時。價格是兩倍以上，但範圍遠不止兩倍",
  },
  {
    pass: "JR EAST PASS（長野、新潟地區）",
    price: "已停售",
    valid: "—",
    covers:
      "已停售。JR 東日本於 2026 年 3 月 13 日停售長野、新潟地區與東北地區兩種周遊券，並整合為上述單一版本的 JR EAST PASS。",
    pick: "不適用。若有頁面仍推薦 2026 年旅行使用這張周遊券，那是舊資訊",
  },
  {
    pass: "JAPAN RAIL PASS（全國版）",
    price: "線上 ¥50,000，海外代理商 ¥53,000（7 天，普通車廂）",
    valid: "連續 7、14 或 21 天",
    covers:
      "全國 JR 路線，包括 JR 東日本周遊券都不能搭的東海道新幹線，但搭希望號與瑞穗號需另付費用。",
    pick: "只有行程離開東日本時。若僅在東京周邊旅遊 3 天，票價超過東京廣域周遊券的三倍",
  },
];

/** 周遊券划算與不划算的情況。 */
const worthRows = [
  {
    plan: "3 天中有一天河口湖、一天其他一日遊，加上成田機場交通",
    verdict: "✓ 買",
    why: "N'EX 來回 ¥5,200 加富士回遊來回 ¥8,400，還沒搭乘山手線，光是這兩趟行程的車資就已達 ¥13,600，接近周遊券的 ¥16,000。再加一趟一日遊就划算。",
  },
  {
    plan: "一天 GALA湯澤滑雪 + 一天日光",
    verdict: "✓ 買",
    why: `JR 東日本官方的車資試算範例正是這個組合，指定席約 ${MODEL_ROUTE}，周遊券為 ${ADULT}。`,
  },
  {
    plan: "持日本護照",
    verdict: "✗ 不符資格",
    why: "JR 東日本僅限持非日本護照的旅客購買，購買與兌換時都必須出示護照正本。",
  },
];

/** 第 2 步：3 天交通合計與 ¥16,000 周遊券比較。 */
const breakEvenRows = [
  {
    combo: "結論：兩趟一日遊來回（河口湖、日光、輕井澤、越後湯澤、GALA湯澤任選）",
    total: "¥16,680 以上",
    diff: "+¥680 以上",
    verdict: "✓ 買周遊券。只有一趟一日遊來回不會達到 ¥16,000",
  },
  { combo: "一趟富士回遊往返河口湖", total: "¥8,400", diff: "−¥7,600", verdict: "✗ 單獨購票" },
  { combo: "一趟 JR 新宿直通特急往返東武日光", total: NIKKO_RT, diff: "−¥7,720", verdict: "✗ 單獨購票" },
  { combo: "一趟北陸新幹線往返輕井澤", total: "¥11,860", diff: "−¥4,140", verdict: "✗ 單獨購票" },
  { combo: "富士回遊來回 + 日光直通特急來回", total: "¥16,680", diff: "+¥680", verdict: "✓ 買周遊券" },
  { combo: "輕井澤新幹線來回 + 日光直通特急來回", total: "¥20,140", diff: "+¥4,140", verdict: "✓ 買周遊券" },
  { combo: "只有 N'EX 來回（成田 ⇄ 東京）", total: "¥5,200", diff: "−¥10,800", verdict: "✗ 買 N'EX 來回車票" },
  {
    combo: "N'EX 來回 + 富士回遊來回",
    total: "¥13,600",
    diff: "−¥2,400",
    verdict: "車資尚未達到周遊券票價。在連續 3 天內再加一趟長程就划算",
  },
  { combo: "富士回遊來回 + 輕井澤新幹線來回", total: "¥20,260", diff: "+¥4,260", verdict: "✓ 買周遊券" },
  { combo: "富士回遊來回 + GALA湯澤新幹線來回", total: "¥22,660", diff: "+¥6,660", verdict: "✓ 買周遊券" },
  { combo: "JR 東日本範例：GALA湯澤 + 日光，指定席", total: `約 ${MODEL_ROUTE}`, diff: "約 +¥5,500", verdict: "✓ 買周遊券" },
  {
    combo: "JR 東日本範例 + 富士回遊來回（3 天全部用上）",
    total: "約 ¥29,900",
    diff: "約 +¥13,900",
    verdict: "✓ 買周遊券",
  },
];

/** 3 天行程範例。只有官方公布票價的區段才列出金額。 */
const itineraryRows = [
  {
    pattern: "結論",
    day1: "從東京出發一趟長程",
    day2: "第二趟長程",
    day3: "第三趟，或機場交通",
    sum: "已確認票價的兩趟來回就從 ¥16,680 起（河口湖 + 日光），已超過 ¥16,000 的周遊券",
  },
  {
    pattern: "輕井澤、富士山與離境",
    day1: "搭北陸新幹線往返輕井澤（¥11,860）",
    day2: "搭富士回遊往返河口湖（¥8,400）",
    day3: "搭乘 N'EX 從東京前往成田機場（¥3,140），再搭機離境",
    sum: "分開買為 ¥23,400，周遊券省 ¥7,400",
  },
  {
    pattern: "富士山、日光與機場",
    day1: "抵達成田，搭 N'EX 進東京（¥3,140）",
    day2: "搭富士回遊往返河口湖（¥8,400）",
    day3: "搭 JR 新宿直通特急往返東武日光（¥8,280）",
    sum: "分開買為 ¥19,820，周遊券省 ¥3,820",
  },
  {
    pattern: "雪景與神社（冬季至春季）",
    day1: "搭上越新幹線到 GALA湯澤滑雪",
    day2: "搭日光特急往返東武日光",
    day3: "搭富士回遊往返河口湖（¥8,400）",
    sum: `加上 JR 東日本 GALA湯澤與日光範例 ${MODEL_ROUTE}，約 ¥29,900，約省 ¥13,900`,
  },
  {
    pattern: "滑雪一天、東京兩天",
    day1: "搭上越新幹線往返 GALA湯澤（¥14,260）",
    day2: "搭地鐵遊東京",
    day3: "搭地鐵遊東京",
    sum: "¥14,260，比周遊券少 ¥1,740，請直接買新幹線車票",
  },
];

/** 冬季：用周遊券去滑雪。 */
const skiRows = [
  { plan: "結論：GALA湯澤一天 + 輕井澤一天", train: "¥26,120", vs: "✓ +¥10,120，買周遊券", lift: "在各滑雪場另外付費" },
  { plan: "僅安排一天 GALA湯澤滑雪行程", train: "¥14,260", vs: "✗ −¥1,740，買新幹線車票", lift: "GALA ¥8,000（線上 ¥7,000）" },
  {
    plan: "只滑輕井澤王子一天",
    train: "¥11,860",
    vs: "✗ −¥4,140，買新幹線車票",
    lift: "2026 年 12 月 19 日起 ¥10,000（12 月 18 日前 ¥8,000），線上便宜 ¥500",
  },
  { plan: "GALA湯澤滑雪一天 + 河口湖一天", train: "¥22,660", vs: "✓ +¥6,660，買周遊券", lift: "GALA ¥8,000（線上 ¥7,000）" },
  { plan: "輕井澤王子滑雪一天 + 河口湖一天", train: "¥20,260", vs: "✓ +¥4,260，買周遊券", lift: "輕井澤王子旺季 ¥10,000" },
];

/** 備案：周遊券不划算的行程與替代方案。 */
const planBRows = [
  {
    trip: "只有一天河口湖，沒有其他行程",
    instead: "富士回遊車票，單程 ¥4,200",
    why: `來回 ¥8,400，對比 ${ADULT} 的周遊券。富士急行，${PRICE_CHECKED}確認。若當天重點是看風景，巴士一日遊也是選項。`,
  },
  {
    trip: "唯一的長程是機場交通",
    instead: "N'EX 來回車票，¥5,200",
    why: `14 天內去程與回程各一次，含指定席。JR 東日本，${PRICE_CHECKED}確認。`,
  },
  {
    trip: "一日遊只有日光",
    instead: "東武 NIKKO PASS ALL AREA，成人 ¥8,000",
    why: `東武鐵道推出、適用於從淺草出發行程的周遊券：4 天內可搭一趟淺草到下今市的來回，加上東武線與日光地區巴士，特急座位費用另計。東武，${TOBU_CHECKED}確認。`,
  },
  {
    trip: "大部分時間都在東京市區",
    instead: "IC 卡或東京地鐵券",
    why: "這張周遊券無法通過東京地下鐵、都營地下鐵的驗票閘門，也不能搭市區公車，對澀谷、淺草、銀座的行程沒有幫助。",
  },
  {
    trip: "行程包含京都或大阪",
    instead: "另外購買東海道新幹線車票，或全國版 JR Pass",
    why: "JR 東日本的周遊券都不能搭東海道新幹線，有效區域也遠遠到不了關西。",
  },
  {
    trip: "一日遊安排在不連續的日期",
    instead: "每趟按區間單獨購票",
    why: "有效期間為連續 3 天，使用日期會印在周遊券上。即使其中一天未使用，當天仍計入有效期間。",
  },
];

const buySteps = [
  {
    title: "出發前在 JR 東日本官網或代理商線上購票",
    desc: `JR 東日本在自家 JR-EAST Train Reservation 網站販售周遊券，Klook 等代理商則販售兌換券形式。無論哪一種，您購買後須於日本兌換實體周遊券，實體票不會事先郵寄。${CHECKED}確認。`,
  },
  {
    title: "在日本憑護照兌換",
    desc: "JR 東日本提供兩種方式：附護照讀取器的指定席售票機（請準備好護照的 IC 晶片資料頁），或由站務人員確認資格後發券的 JR EAST Travel Service Center。Klook 商品頁列出羽田與成田為兌換地點，抵達前請先確認您的兌換券須在哪個櫃檯辦理兌換。",
  },
  {
    title: "選定 3 天後就照著用",
    desc: "有效期間為連續 3 天，使用日期會印在周遊券上。如果東京的日子被一段京都行程分成前後兩段，這張周遊券就不適合您的行程；分別購買兩趟一日遊的車票，會比購買中間有一天未使用的周遊券便宜。",
  },
  {
    title: "上車前先劃位，不要上車再處理",
    desc: "普通車廂指定席不另收費，但 JR 東日本規定必須先取得指定席券，可在指定席售票機、JR 售票處（綠色窗口，Midori-no-Madoguchi）或旅遊服務中心辦理。新幹線與富士回遊尤其要先劃位；富士回遊完全沒有自由席車廂。",
  },
  {
    title: "地鐵費用另外準備",
    desc: "這張周遊券無法通過東京地下鐵或都營地下鐵的驗票閘門。市區移動請準備已儲值的 IC 卡，並在東京交通攻略中確認飯店附近的車站屬於哪一家鐵路或地鐵公司。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR東京廣域周遊券 2026 多少錢？",
    a: "連續 3 天，12 歲以上成人 ¥16,000，6～11 歲兒童 ¥8,000。JR 東日本自 2026 年 3 月 14 日起由 ¥15,000 與 ¥7,500 調漲為此價格，因此寫著 2026 年旅行 ¥15,000 的頁面是舊資訊。0～5 歲不需劃位（不單獨占用座位）就不需購票。價格已於 2026 年 12 月 23 日在 JR 東日本周遊券頁面再次確認。",
  },
  {
    q: "JR東京廣域周遊券 3 天怎麼用才回本？",
    a: "連續 3 天內有兩趟長程一日遊就回本，只有一趟則不划算。從東京出發的來回票價：富士回遊到河口湖 ¥8,400、JR 新宿直通特急到東武日光 ¥8,280、輕井澤 ¥11,860、越後湯澤 ¥13,400、GALA湯澤 ¥14,260（新幹線電子車票、指定席、一般期間）。最便宜的兩趟組合河口湖 + 日光為 ¥16,680，輕井澤 + 日光 ¥20,140，都超過 ¥16,000 的周遊券；任一目的地單趟來回都不到 ¥16,000。周遊券不能搭東京地下鐵、都營地下鐵或市區公車。日光票價依東武於 2026 年 12 月 23 日確認，富士回遊於 2026 年 12 月 6 日、新幹線票價於 2026 年 11 月 28 日確認。",
  },
  {
    q: "JR東京廣域周遊券怎麼劃位？",
    a: "上車前在 JR 東日本車站的指定席售票機、綠色窗口（Midori-no-Madoguchi）或旅遊服務中心取得指定席券，普通車廂指定席不另收費；上車後不能再改成指定席。也可以在 JR 東日本的 JR-EAST Train Reservation 網站線上預約，乘車日 1 個月前 10:00（日本時間）開放，未取票的預約最多 15 筆（含周遊券本身），取票後額度重置；在其他管道購買的周遊券，前一天 21:00 前未取票會自動取消。富士回遊與日光號等全車指定席列車必須先劃位。2026 年 12 月 23 日依 JR 東日本使用條件、FAQ 與 JR-EAST Train Reservation 指南確認。",
  },
  {
    q: "JR東京廣域周遊券哪些車不能搭？",
    a: "東海道新幹線（JR 東海營運）、東北新幹線的隼號與小町號、GranClass、JR 巴士都不能搭；綠色車廂需另付費用。東武線只限 JR 線直通的特急（日光號、鬼怒川號、SPACIA 鬼怒川號），從淺草等東武車站發著的特急不適用。東京地下鐵、都營地下鐵、市區公車，以及小田急、京王、京成 Skyliner、西武也不適用。富士山特急、富士山景觀特急與富士登山電車的指定席需另付座位費。2026 年 12 月 23 日依 JR 東日本使用條件確認。",
  },
  {
    q: "JR東京廣域周遊券在哪裡買比較方便？",
    a: "出發前在 JR 東日本官方的 JR-EAST Train Reservation 網站，或透過 Klook 等代理商購買，再到日本憑非日本護照正本兌換實體周遊券。兩種都能用 JR-EAST Train Reservation 線上劃位，但在其他管道購買的周遊券，前一天 21:00 前未取票的預約會自動取消；代理商的兌換券也要先確認兌換地點（Klook 商品頁列出羽田與成田）。兌換可用附護照讀取器的指定席售票機或 JR EAST Travel Service Center。2026 年 12 月 23 日依 JR 東日本周遊券頁面與 FAQ 確認。",
  },
];

const dayTripTours = [
  withKlookLocale(jrTokyoWidePass, LOCALE, {
    title: "JR東京廣域周遊券（連續 3 天）",
    desc: "Klook 販售的 JR 東日本關東地區周遊券。商品頁列出富士山、輕井澤、伊豆與 GALA湯澤為可前往的地區，並在羽田或成田憑護照兌換",
  }),
  withKlookLocale(kawaguchikoYamanakakoBusTour, LOCALE, {
    title: "東京出發：河口湖、山中湖溫泉巴士一日遊",
    desc: "行程 9.5～11 小時的團體巴士一日遊，搭配新倉山淺間公園與大石公園，再加上山中湖遊船或溫泉",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "東京出發：新幹線輕井澤一日遊",
    desc: "自由行方案：北陸新幹線來回，商品頁建議王子購物廣場、舊輕井澤銀座、輕井澤塔列辛與雲場池",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "JR東京廣域周遊券" }];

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

export default function ZhTwTokyoWidePassPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>{updatedLabel} 更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            連續 3 天搭乘東京周邊的 JR 東日本列車，河口湖、日光、輕井澤與 GALA湯澤都在適用範圍內。本文整理了 JR
            東日本的官方票價、3 天怎麼排才回本、劃位方式，以及哪些車不能搭。
          </p>
          <div className={styles.heroBadges}>
            {[`${R04}確認價格與劃位規則`, "JR 東日本・東武官方票價", "3 天回本的計算"].map((t) => (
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
                <p className={styles.verdictStatLabel}>成人</p>
                <p className={styles.verdictStatValue}>{ADULT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>兒童（6～11 歲）</p>
                <p className={styles.verdictStatValue}>{CHILD}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>有效期間</p>
                <p className={styles.verdictStatValue}>連續 3 天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>新幹線</p>
                <p className={styles.verdictStatValue}>可搭乘（東海道新幹線除外）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR東京廣域周遊券 2026 年成人 {ADULT}</strong>（6～11 歲兒童 {CHILD}），<strong>連續 3 天</strong>有效，2026 年 3 月 14 日起由 ¥15,000 調漲（JR 東日本，{R04}確認）。東京往返輕井澤 1 次 <strong>¥11,860</strong> 已達周遊券的 74%，再往返日光 1 次（JR 新宿出發 <strong>{NIKKO_RT}</strong>）合計 <strong>¥20,140</strong>，就比周遊券多 ¥4,140；最便宜的兩趟河口湖（¥8,400）加日光也有 ¥16,680。只跑一趟來回回不了本，最貴的東京–GALA湯澤也只有 ¥14,260。
            </p>
            <p className={styles.verdictText}>
              官方路線圖的範圍到上越新幹線的 <strong>GALA湯澤</strong>、北陸新幹線的<strong>佐久平</strong>（輕井澤的下一站）、<strong>日光</strong>與鬼怒川溫泉、富士急行的<strong>河口湖</strong>與<strong>伊豆急下田</strong>，成田與羽田機場也包含在內（JR 東日本，{R02}確認）。指定席不另收費，但上車前要先劃位。
            </p>
            <p className={styles.verdictText}>
              不能搭東海道新幹線、東京地下鐵或市區公車，僅限持非日本護照的旅客購買，並在日本憑該護照兌換。本頁介紹的是 3
              天的關東周遊券；若計畫安排 5 天或 10 天的東北、新潟或長野長途旅行，
              <Link href="/zh-tw/guides/transport/jr-east-pass" style={textLink}>
                JR東日本鐵路周遊券
              </Link>
              為連續 5 天 ¥35,000、10 天 ¥50,000（JR 東日本，{EAST_PASS_CHECKED}確認）。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                東京出發：河口湖一日遊 →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR東京廣域周遊券 →
              </KlookLink>
              <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                東京出發：日光一日遊 →
              </KlookLink>
              <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                {ESIM_LABEL}
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                只買 N&apos;EX 來回車票 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Map + fare vs pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>路線與票價</span>
          <h2 className={styles.sectionTitle}>哪些一日遊能讓 JR東京廣域周遊券划算？</h2>
          <p className={styles.bodyText}>
            在連續 3 天內去河口湖、輕井澤、日光、越後湯澤／GALA湯澤其中兩地即可：最便宜的組合河口湖（¥8,400）加日光（{NIKKO_RT}），按區間單獨購票為
            ¥16,680，輕井澤（¥11,860）加日光為 ¥20,140，3 日券則是 {ADULT}。只前往其中一地，來回車資都不到 {ADULT}。
          </p>
          <p className={styles.bodyText}>
            周遊券範圍從東京往西到河口湖、往北到日光、往西北到輕井澤與 GALA湯澤、往南到伊豆，以及兩座機場。下表列出依各鐵路公司公布的票價計算，從東京出發、單獨購票的成人來回車資。
          </p>
          <Table head={["目的地", "從東京出發的路線", "一般來回票價", `與 ${ADULT} 周遊券的差額`, "說明"]}>
            {destinationRows.map((row) => (
              <tr key={row.dest}>
                <td className={styles.tdProvider}>{row.dest}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.line}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.rt}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.vs}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{R04_ISO}。依據{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a>
            （周遊券價格，{R04}確認）、
            <a href={TOBU_JR_PDF} target="_blank" rel="noopener noreferrer">東武 JR 線直通特急票價表</a>
            （JR 新宿–東武日光，{R04}確認）、
            <a href={FUJIKYU_EXCURSION} target="_blank" rel="noopener noreferrer">fujikyu-railway.jp/fujikaiyuu/</a>
            （富士回遊，{R06}確認）與{" "}
            <a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">eki-net 北陸新幹線票價表</a>。
            新幹線票價為{TODAY}讀取的 JR 東日本新幹線電子車票價格，一般期間普通車廂指定席（特急費用於旺季加收 ¥200、淡季減收
            ¥200），基本票價採 2026 年 3 月 14 日票價調整後的金額。出處：
            <a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">eki-net 上越新幹線票價表</a>、
            <a href={FARE_REVISION} target="_blank" rel="noopener noreferrer">JR 東日本 2026 年票價調整</a>與
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 東日本周遊券頁面與路線圖</a>。富士回遊與 N&apos;EX
            票價於{PRICE_CHECKED}確認。富士山、輕井澤或滑雪一日遊的詳細規劃，請見
            <Link href="/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={textLink}>
              河口湖一日遊
            </Link>
            、
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={textLink}>
              輕井澤一日遊（英文）
            </Link>
            與
            <Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>
              GALA湯澤滑雪一日遊
            </Link>
            攻略。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>2026 年的變更：</strong>JR 東日本 2026 年 1 月 28 日的新聞稿（JNTO 整理於「<a href="https://www.japan.travel/en/ca/news/certain-jr-passes-are-about-to-get-more-convenient/" target="_blank" rel="noopener noreferrer">Certain JR Passes Are About to Get More Convenient!</a>」）將這張周遊券由 ¥15,000 調漲為 {ADULT}，適用於 2026 年 3 月 14 日起使用的周遊券，與購買日期無關；N&apos;EX 來回車票由 ¥5,000 調為 ¥5,200。文中 2026 年 4 月 1 日起可在附護照讀取器的售票機兌換，指的是全國版 JAPAN RAIL PASS；JR東京廣域周遊券原本就能在這些售票機領取。關於這張周遊券的劃位方式，並未提到任何變更。{R06}讀取。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              透過 Klook 購買 JR東京廣域周遊券 →
            </KlookLink>
          </div>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>同一天可一起預訂</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                周遊券僅涵蓋鐵路交通。如果 3 天中有一天去河口湖或日光，一日遊行程可一次訂好當地巴士與景點；若要劃位，抵達當天就需要能使用行動網路。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
                <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  東京出發：河口湖一日遊 →
                </KlookLink>
                <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  東京出發：日光一日遊 →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  {ESIM_LABEL}
                </KlookLink>
              </div>
            </div>
          </div>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>預訂周遊券、周遊券可搭的機場列車與住宿</h2>
          <div className={styles.sameDayGrid}>
            <KlookLink href={klookFor(jrTokyoWidePass.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>鐵路周遊券</span>
              <span className={styles.sameDayTitle}>{"JR東京廣域周遊券（連續 3 天）"}</span>
              <span className={styles.sameDayWhy}>連續 3 天搭乘關東地區的 JR 東日本與合作路線，憑護照在成田或羽田兌換。</span>
              <span className={styles.sameDayCta}>查看東京廣域周遊券 →</span>
            </KlookLink>
            <KlookLink href={klookFor(naritaExpressRoundTripUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>成田機場 ⇄ 東京</span>
              <span className={styles.sameDayTitle}>{"成田特快（N'EX）來回票"}</span>
              <span className={styles.sameDayWhy}>如果周遊券的使用期間不是從抵達當天開始，可另外購買 N&apos;EX 來回車票，往返機場與市區。</span>
              <span className={styles.sameDayCta}>查看 N&apos;EX 來回票 →</span>
            </KlookLink>
            <KlookLink href={klookFor(fujiHakoneDayTour.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>東京出發一日遊</span>
              <span className={styles.sameDayTitle}>{"富士山五合目、箱根、蘆之湖一日遊"}</span>
              <span className={styles.sameDayWhy}>如果只想去富士山一天，巴士一日遊可能比 3 天周遊券划算，購買前請先比較。</span>
              <span className={styles.sameDayCta}>查看一日遊 →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.tokyoStation, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>東京住宿</span>
              <span className={styles.sameDayTitle}>{"東京車站與丸之內的飯店"}</span>
              <span className={styles.sameDayWhy}>新幹線與大部分周遊券行程都從東京車站出發，住在這裡，使用周遊券的每一天都能少轉乘一次。</span>
              <span className={styles.sameDayCta}>在 Klook 查看飯店 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            以下連結前往 Klook，Klook 支付的佣金不會增加您的費用。價格與可預訂名額以 Klook 為準，請在商品頁面選擇您的旅遊日期，確認價格與供應情況。
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>JR東京廣域周遊券 2026 多少錢？</h2>
          <p className={styles.bodyText}>
            連續 3 天，成人 {ADULT}、6～11 歲兒童 {CHILD}（JR 東日本，{R04}確認），比 2026 年 3 月 13 日以前的 ¥15,000／¥7,500 各貴 ¥1,000 與 ¥500。您會看到其他金額，是因為價格調整：JR 東日本於{" "}
            <strong>2026 年 3 月 14 日</strong>調漲這張周遊券，與推出新 JR EAST PASS 屬於同一波調整。
          </p>
          <Table head={["項目", "金額", "附帶條件"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.value}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{R04_ISO}。依據{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a>。
            價格於{R04}在 JR 東日本周遊券頁面再次確認；有效期間與購買資格於{CHECKED}確認；¥15,000 調整為 {ADULT}{" "}
            出自 2026 年 1 月 28 日新推出與調整周遊券的新聞稿。未滿 6 歲的規定依 Klook 商品頁說明。全國版周遊券、2026 年 10
            月的漲價與是否划算的計算，請見
            <Link href="/zh-tw/guides/transport/jr-pass-guide" style={textLink}>
              JR Pass 價格攻略
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "2 1 260px" }}>
              在 Klook 預訂 JR東京廣域周遊券（連續 3 天）→
            </KlookLink>
          </div>
        </section>

        {/* Coverage */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>適用範圍</span>
          <h2 className={styles.sectionTitle}>JR東京廣域周遊券適用範圍有哪些？（路線圖）</h2>
          <p className={styles.bodyText}>
            關東地區的 JR 東日本列車（含新幹線），加上富士急行、伊豆急行、東京單軌電車、臨海線與上信電鐵全線。在 JR 東日本官方路線圖上，範圍終點是 GALA湯澤（上越新幹線）、佐久平（北陸新幹線）、那須鹽原（東北新幹線）、河口湖（富士急行）與伊豆急下田（伊豆急行），成田與羽田機場也在範圍內（JR 東日本，{R02}確認）。
          </p>

          <h3 className={styles.sectionTitle} style={h3Style}>
            JR東京廣域周遊券路線圖各方向到哪裡？
          </h3>
          <p className={styles.bodyText}>
            官方路線圖是圖片，以下改寫成文字：各方向範圍內的最後一站，以及範圍內的一日遊目的地。
          </p>
          <Table head={["方向", "路線", "路線圖上的終點站", "範圍內的一日遊"]}>
            {edgeRows.map((row) => (
              <tr key={row.dir}>
                <td className={styles.tdProvider}>{row.dir}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.line}</td>
                <td style={{ fontSize: "0.85rem", fontWeight: 600 }}>{row.edge}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.trips}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{R02_ISO}。依據
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 東日本 JR東京廣域周遊券頁面與路線圖</a>。終點站為英文版路線圖上標示的車站；GALA湯澤站僅於冬季與春季營運。
          </p>

          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "2 1 260px" }}>
              在 Klook 預訂 JR東京廣域周遊券 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              N&apos;EX 來回（成田）→
            </KlookLink>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              京成 Skyliner（成田）→
            </KlookLink>
          </div>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>日光、輕井澤、河口湖的行程與住宿</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                周遊券只包含火車。一日遊行程可一併處理當地的巴士交通；連續 3 天的話，在河口湖或日光住一晚，就能用同一間住宿跑兩個目的地。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
                <KlookLink href={NIKKO_HERITAGE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  東京出發日光一日遊 →
                </KlookLink>
                <KlookLink href={KARUIZAWA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  新宿出發輕井澤一日遊 →
                </KlookLink>
                <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  東京出發河口湖一日遊 →
                </KlookLink>
                <KlookLink href={KAWAGUCHIKO_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  在 Klook 查看河口湖住宿 →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  {ESIM_LABEL}
                </KlookLink>
              </div>
              <Stay22Map address="Tobu-Nikko Station, Nikko, Japan" label="日光" locale={LOCALE} />
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={h3Style}>
            範圍內包含哪些列車？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            路線圖範圍內 JR 東日本普通、快速、急行、特急列車（含新幹線）普通車廂的指定席與自由席，加上富士急行、伊豆急行、東京臨海高速鐵道（臨海線）、東京單軌電車與上信電鐵的<strong>全線</strong>，以及大宮到鐵道博物館之間的 New Shuttle。
          </p>
          <Table head={["路線與服務", "周遊券可搭？", "使用說明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{R02_ISO}。依據
            <a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">JR東京廣域周遊券使用條件</a>與
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">周遊券頁面</a>。使用條件註明內容以 2026 年 3 月為準。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>不適用</span>
          <h2 className={styles.sectionTitle}>JR東京廣域周遊券哪些車不能搭？</h2>
          <p className={styles.bodyText}>
            東海道新幹線、隼號與小町號、GranClass、JR 巴士、東京地下鐵與都營地下鐵、市區公車，以及小田急、京王、京成、西武等私鐵；綠色車廂要另付費用。東武特急只限從 JR 線直通運行的列車（JR 東日本使用條件，{R04}確認）。
          </p>
          <Table head={["列車與服務", "持周遊券", "說明"]}>
            {notCoveredRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{R04_ISO}。依據
            <a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">jreast.co.jp/multi/en/pass/tokyowidepass_terms.html</a>。周遊券不包含的市區交通，請見
            <Link href="/zh-tw/guides/transport/tokyo-transportation" style={textLink}>
              東京交通攻略
            </Link>
            與
            <Link href="/zh-tw/guides/transport/ic-cards-japan" style={textLink}>
              日本 IC 卡
            </Link>
            。
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR東京廣域周遊券 3 天怎麼用才回本？</h2>
          <p className={styles.bodyText}>
            3 天內安排兩趟長程一日遊就回本：輕井澤加日光分開買是 ¥20,140，比周遊券多 ¥4,140；最便宜的河口湖加日光也有 ¥16,680。要判斷自己的行程是否適合購買周遊券，只要將原本需要購買的車票費用加總即可。下列票價都是營運公司公布的；輕井澤、日光與
            GALA湯澤的來回在上方路線表中。計算分兩步：先查每段交通的票價，再加總 3 天的交通費。
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            第 1 步：不用周遊券，每段交通多少錢？
          </h3>
          <Table head={["區間", "一般票價", "出處", "說明"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>關鍵的計算。</strong>抵達成田，以 ¥5,200 買 N&apos;EX 來回車票，再花一天搭富士回遊來回河口湖
            ¥8,400：還沒搭乘山手線，光是這兩趟行程的車資就已達 <strong>¥13,600，接近周遊券的 {ADULT}</strong>。若從另一座機場離境，加上羽田單軌電車單程
            ¥520，再一趟一日遊就划算。因此，有兩趟郊外行程的 3 天適合買周遊券，而 3 天都在東京市區活動、而周遊券又不適用於地鐵的行程，則不划算。
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            第 2 步：3 天交通合計是否超過 {ADULT}？
          </h3>
          <Table head={["3 天內的交通", "分開購買", `與 ${ADULT} 周遊券比較`, "建議"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.combo}>
                <td className={styles.tdProvider}>{row.combo}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.total}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.diff}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{R04_ISO}。依據
            <a href={NEX_TICKETS} target="_blank" rel="noopener noreferrer">JR 東日本 N&apos;EX 車票</a>、
            <a href={FUJIKYU} target="_blank" rel="noopener noreferrer">富士急行</a>、
            <a href={TOBU_JR_PDF} target="_blank" rel="noopener noreferrer">東武 JR 線直通特急票價表</a>與上方的 eki-net
            新幹線票價表。第 1 步的成人票價：JR 東日本與富士急行，{PRICE_CHECKED}確認；輕井澤與 GALA湯澤來回取自路線表，
            {FARE_CHECKED}確認；JR 新宿–東武日光 {NIKKO_RT}（來回）於{R04}確認。JR 東日本範例中的 GALA湯澤部分，就是
            <Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>
              東京出發 GALA湯澤一日遊
            </Link>
            攻略中的滑雪日，該攻略從滑雪場的角度做了同樣的周遊券計算。
          </p>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>回本的兩趟一日遊，也可以參加行程</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                周遊券只包含火車。輕井澤、日光、河口湖與 GALA湯澤的一日遊行程，會一併安排當地交通與景點；若某一天改參加行程，請把那天的車資從上表扣除，再確認周遊券是否仍然划算。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
                <KlookLink href={KARUIZAWA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  新宿出發：輕井澤一日遊 →
                </KlookLink>
                <KlookLink href={NIKKO_HERITAGE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  東京出發：日光一日遊 →
                </KlookLink>
                <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  東京出發：河口湖一日遊 →
                </KlookLink>
                <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  東京出發：GALA湯澤滑雪一日遊 →
                </KlookLink>
              </div>
            </div>
          </div>
          <Table head={["您的行程", "判斷", "原因"]}>
            {worthRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            有兩件事不是公開票價，要在商品頁確認：一是<strong>取消與改期條件</strong>，因為您必須指定連續 3
            天，而滑雪季的日期最先售罄；二是兌換券上寫的<strong>兌換地點</strong>，羽田與成田機場的兌換櫃檯及售票機服務時間各不相同，太晚抵達可能要隔天早上才能兌換，而非抵達當天。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR東京廣域周遊券 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              比較 N&apos;EX 來回車票 →
            </KlookLink>
          </div>
        </section>

        {/* Itinerary patterns */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程</span>
          <h2 className={styles.sectionTitle}>JR東京廣域周遊券 3 天行程怎麼排？</h2>
          <p className={styles.bodyText}>
            以東京為住宿地點，連續 3 天每天安排一趟長程交通。輕井澤、富士山加機場交通分開買是 ¥23,400，周遊券省 ¥7,400；成田入境、富士山加日光是 ¥19,820，省 ¥3,820。
          </p>
          <Table head={["行程", "第 1 天", "第 2 天", "第 3 天", "已確認票價的區段與周遊券比較"]}>
            {itineraryRows.map((row) => (
              <tr key={row.pattern}>
                <td className={styles.tdProvider}>{row.pattern}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.day1}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.day2}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.day3}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{R04_ISO}。依據
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 東日本周遊券頁面</a>、
            <a href={TOBU_JR_PDF} target="_blank" rel="noopener noreferrer">東武 JR 線直通特急票價表</a>（日光，{R04}確認）與
            <a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">eki-net 北陸新幹線票價表</a>。票價：N&apos;EX
            單程與富士回遊來回取自 JR 東日本與富士急行，JR 東日本 {MODEL_ROUTE} 範例皆於{PRICE_CHECKED}確認；輕井澤與 GALA湯澤來回於
            {FARE_CHECKED}確認。把這 3 天排進 7 天行程，請見
            <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en" style={textLink}>
              東京 7 天行程（英文）
            </Link>
            。GALA湯澤站僅於冬季及春季開放，富士回遊沒有自由席車廂，請最晚於搭乘前一天完成劃位。
          </p>
        </section>

        {/* Plan B */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>備案</span>
          <h2 className={styles.sectionTitle}>什麼情況下 JR東京廣域周遊券不划算？</h2>
          <p className={styles.bodyText}>
            連續 3 天內長程交通不到兩趟時，有更便宜的方式能達到同樣目的。以下列出各種行程及適合的替代方案。
          </p>
          <Table head={["您的行程", "改買這個", "原因"]}>
            {planBRows.map((row) => (
              <tr key={row.trip}>
                <td className={styles.tdProvider}>{row.trip}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.instead}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{FARE_CHECKED_ISO}（周遊券價格）與 {PRICE_CHECKED_ISO}（N&apos;EX、富士急行）。依據
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 東日本周遊券頁面</a>；東武金額於{TOBU_CHECKED}
            確認。替代方案的完整說明：市區觀光用的
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket" style={textLink}>
              東京地鐵券
            </Link>
            、N&apos;EX 與其他機場交通的
            <Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={textLink}>
              成田機場到東京交通（N&apos;EX 到東京車站 ¥3,140、Skyliner ¥2,580）
            </Link>
            ，以及其他地區周遊券的
            <Link href="/guides/transport" hrefLang="en" style={textLink}>
              日本交通攻略（英文）
            </Link>
            。
          </p>
        </section>

        {/* Mt Fuji / Kawaguchiko */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>富士山</span>
          <h2 className={styles.sectionTitle}>東京廣域周遊券可以去富士山、河口湖嗎？</h2>
          <p className={styles.bodyText}>
            可以，這也是多數人購買它的最大理由。富士急行<strong>全線</strong>都在周遊券範圍內，所以
            <strong>富士回遊</strong>（Fuji Excursion）從新宿直通富士急行線到河口湖，不需另外購票。富士急行公布的單程票價為{" "}
            <strong>¥4,200</strong>（基本票價 ¥2,580 + 特急券 ¥1,620），最快 <strong>1 小時 53 分</strong>。{PRICE_CHECKED}確認。
          </p>
          <p className={styles.bodyText}>
            實際使用上有兩點要注意。富士回遊<strong>每天有 4 班往返列車</strong>（部分季節加開一班），而且
            <strong>完全沒有自由席車廂</strong>，沒有指定席券就算持周遊券也無法搭乘。請在前往月台前，先在售票機或售票處取得指定席券。另外，
            <strong>富士山特急、富士山景觀特急（Fujisan View Express）與富士登山電車</strong>的指定席需在周遊券之外另付費用。
          </p>
          <p className={styles.bodyText}>
            富士急樂園站在同一條富士急行線上、河口湖的前一站，因此也可使用周遊券搭車前往樂園門口。入園免費，遊樂設施不包含在周遊券內；依日期的 1 日券與單次搭乘價格，請見
            <Link href="/zh-tw/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>
              富士急樂園門票
            </Link>
            攻略。
          </p>
          <p className={styles.bodyText}>
            上山的交通工具不在周遊券適用範圍內。從河口湖到富士 Subaru Line 五合目的巴士不適用，富士山地區的觀光巴士也不適用。如果當天重點是風景而非火車，從東京出發的巴士一日遊，往往比周遊券加巴士車票更簡單。
            <Link href="/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>
              河口湖一日遊攻略
            </Link>
            與
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>
              富士山一日遊攻略（英文）
            </Link>
            詳細比較了這兩種方式。
          </p>
          <KlookLink
            href={KAWAGUCHIKO_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            在 Klook 比較河口湖一日遊 →
          </KlookLink>
        </section>

        {/* Shinkansen */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新幹線</span>
          <h2 className={styles.sectionTitle}>JR東京廣域周遊券可以搭新幹線嗎？</h2>
          <p className={styles.bodyText}>
            可以，有效區域內的 JR 東日本新幹線普通車廂，指定席不另收費；東海道新幹線與隼號、小町號除外。新幹線讓東京 3
            天的行程範圍更廣：北陸新幹線到<strong>輕井澤</strong>，上越新幹線到<strong>GALA湯澤</strong>（JR
            東日本註明只在冬季與春季開放的車站），東北新幹線則往北到路線圖的邊界。
          </p>
          <p className={styles.bodyText}>
            <strong>東海道新幹線</strong>完全不在這張周遊券的適用範圍內，因為不是 JR 東日本營運。行程有京都、大阪或名古屋的話，無論您持有哪種周遊券，這段都要另外購票。票價請見
            <Link href="/zh-tw/guides/transport/tokyo-to-kyoto" style={linkStyle}>
              東京到京都
            </Link>
            ，車票種類請見
            <Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={linkStyle}>
              新幹線攻略（英文）
            </Link>
            。<strong>綠色車廂（Green Car）與 GranClass</strong> 也不在周遊券內，即使是可搭乘的列車也需另付費用。
          </p>
          <p className={styles.bodyText}>
            以輕井澤來說，周遊券與一日遊行程提供的服務不同：周遊券僅涵蓋鐵路交通，行程要自己安排；一日遊則把行程與交通一起訂好。
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>
              輕井澤一日遊攻略（英文）
            </Link>
            兩種都有介紹，
            <Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>
              日光一日遊攻略（英文）
            </Link>
            則以同樣方式整理了 JR 東日本範例所用的日光路線。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              新幹線輕井澤一日遊 →
            </KlookLink>
            <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              東京出發：日光一日遊 →
            </KlookLink>
          </div>
        </section>

        {/* Ski */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>滑雪</span>
          <h2 className={styles.sectionTitle}>可以用 JR東京廣域周遊券從東京去滑雪嗎？</h2>
          <p className={styles.bodyText}>
            可以。安排兩天滑雪行程，並使用周遊券搭乘新幹線，GALA湯澤（來回 ¥14,260）加輕井澤（來回 ¥11,860）的新幹線票價合計
            ¥26,120，比 {ADULT} 的周遊券多 ¥10,120。只滑一天不夠划算，滑雪纜車券一律須另外購買。
          </p>
          <Table head={["3 天內的冬季行程", "火車按區間單獨購票", `與 ${ADULT} 周遊券比較`, "纜車券（成人、1 日、現場）"]}>
            {skiRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.train}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.vs}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.lift}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{TODAY_ISO}。依據
            <a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">eki-net 上越新幹線票價表</a>與
            <a href={PRINCE_LIFT} target="_blank" rel="noopener noreferrer">輕井澤王子大飯店滑雪場纜車票價</a>
            。輕井澤王子就在輕井澤車站旁；各季價格請見
            <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={textLink}>
              輕井澤王子纜車券攻略（英文）
            </Link>
            ，GALA 的 2026-27 價格請見
            <Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>
              東京出發 GALA湯澤一日遊
            </Link>
            攻略。
          </p>
          <p className={styles.bodyText}>
            以 GALA湯澤來說，從東京出發的上越新幹線可用周遊券搭乘，以一般期間新幹線電子車票計算來回為{" "}
            <strong>¥14,260</strong>（{FARE_CHECKED}確認）。單獨這一趟比 {ADULT} 的周遊券少 ¥1,740，所以只有在連續 3
            天內再去河口湖、輕井澤或日光其中一地時才划算。GALA湯澤站僅於冬季及春季開放，纜車券、裝備租借與教學課程都另計；包含 GALA湯澤官方 2026-27
            雪季票價的滑雪一日遊規劃，請見
            <Link href="/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>
              GALA湯澤滑雪一日遊攻略
            </Link>
            。滑雪季請在兌換周遊券後立刻取得新幹線指定席券。
          </p>
          <KlookLink
            href={GALA_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            在 Klook 比較 GALA湯澤滑雪一日遊 →
          </KlookLink>{" "}
          <KlookLink
            href={PRINCE_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            在 Klook 查看輕井澤王子纜車券 →
          </KlookLink>
        </section>

        {/* Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>JR東京廣域周遊券與 JR Pass 比較：該買哪一張？</h2>
          <p className={styles.bodyText}>
            行程以東京周邊為主就買 3 天 {ADULT} 的 JR東京廣域周遊券；7 天的 JAPAN RAIL PASS 線上購買 ¥50,000，要等行程包含京都或大阪才划算，因為 JR 東日本的周遊券都不含東海道新幹線。若 5 天或 10 天要去仙台、青森、新潟或長野，介於兩者之間的 JR EAST PASS（¥35,000／¥50,000）較合適。
          </p>
          <Table head={["周遊券", "價格（成人）", "有效期間", "適用範圍", "適合誰"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{FARE_CHECKED_ISO}（東京廣域周遊券）。依據
            <a href={JR_EAST_PASSES} target="_blank" rel="noopener noreferrer">JR 東日本周遊券</a>與
            <a href={JRP} target="_blank" rel="noopener noreferrer">japanrailpass.net</a>。JR 東日本的金額於{CHECKED}
            取自其周遊券頁面與 2026 年 1 月 28 日新聞稿；JAPAN RAIL PASS 價格於同日取自 japanrailpass.net，7 天普通車廂線上購買
            ¥50,000、海外代理商 ¥53,000（14 天 ¥80,000／¥84,000，21 天 ¥100,000／¥105,000）。最容易混淆的是表格中的第三列：
            <strong>JR EAST PASS（長野、新潟地區）</strong>與東北地區周遊券都已於 2026 年 3 月 13
            日停售，仍推薦這個冬天使用它們的攻略，介紹的是買不到的周遊券。全國版 JR Pass 是否划算的試算，請見
            <Link href="/zh-tw/guides/transport/jr-pass-guide" style={textLink}>
              JR Pass 攻略
            </Link>
            ，過了輕井澤之後的北陸路線請見
            <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={textLink}>
              東京到金澤（英文）
            </Link>
            。
          </p>
        </section>

        {/* Buying */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購買方式</span>
          <h2 className={styles.sectionTitle}>JR東京廣域周遊券在哪裡買比較方便？</h2>
          <p className={styles.bodyText}>
            出發前在 JR 東日本的 JR-EAST Train Reservation 網站或透過 Klook 購買兌換券，再到日本憑非日本護照正本兌換周遊券；兩種都能在 JR-EAST Train Reservation 線上劃位（{R04}確認）。兌換券的兌換地點及改期條件，指定 3
            天之前，請在商品頁確認這兩點。
          </p>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            付款前有一項購買資格值得在商品頁確認，因為兩個販售管道的寫法不同。<strong>JR 東日本</strong>只要求非日本護照，沒有「短期滯在」入境身分的要求；
            <strong>Klook 商品頁</strong>則寫明持日本護照或日本永久居留資格者不符資格。如果您持外國護照住在日本，這個差異決定該向代理商購買還是直接向
            JR 東日本購買，因為發券的櫃檯會套用各自販售管道的規定。{CHECKED}確認。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR東京廣域周遊券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            推薦 eSIM 是為了旅途中的實際上網需求：無論是辦理劃位、使用 JR-EAST Train Reservation 網站，還是出示兌換券，都需要在抵達時就能使用手機上網。
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={textLink}>
              日本 eSIM 推薦
            </Link>
            以查核過的價格比較了其他選擇。
          </p>
        </section>

        {/* Same-trip bookings */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>同趟旅程</span>
          <h2 className={styles.sectionTitle}>同一趟旅程還該預訂什麼？</h2>
          <p className={styles.bodyText}>
            周遊券僅涵蓋鐵路交通。目的地的行程，以及周遊券 3 天沒涵蓋到的機場交通，都要另外預訂；去河口湖或日光的那天，一日遊行程有時比周遊券加當地巴士更簡單。價格依季節變動，請在商品頁面選擇您的旅遊日期，確認價格與供應情況。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              東京出發：河口湖一日遊 →
            </KlookLink>
            <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              東京出發：日光一日遊 →
            </KlookLink>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              GALA湯澤滑雪一日遊 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              成田特快（N&apos;EX）來回車票 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="劃位與周遊券兌換券，都需要您抵達當天就有行動數據。" />

        {/* Seat reservations */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>劃位</span>
          <h2 className={styles.sectionTitle}>JR東京廣域周遊券怎麼劃位？</h2>
          <p className={styles.bodyText}>
            普通車廂指定席已包含在周遊券內，不另收費。JR 東日本規定
            <strong>上車前必須先取得指定席券</strong>，可在指定席售票機、JR 售票處（綠色窗口，Midori-no-Madoguchi）或旅遊服務中心辦理，也能在 JR-EAST Train Reservation 線上預約後到車站取票；不可等到上車後才請列車長辦理。
          </p>
          <Table head={["劃位方式", "在哪裡", "條件"]}>
            {seatRows.map((row) => (
              <tr key={row.how}>
                <td className={styles.tdProvider}>{row.how}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.where}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.rule}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核實日期：{R04_ISO}。依據
            <a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">JR東京廣域周遊券使用條件</a>、
            <a href={JREAST_FAQ} target="_blank" rel="noopener noreferrer">JR 東日本 FAQ</a>（線上預約 15 筆上限與取票後重置、1 個月前 10:00 開賣）與
            <a href={EKINET_SEAT_GUIDE} target="_blank" rel="noopener noreferrer">JR-EAST Train Reservation 指定席預約指南</a>（其他管道購買的周遊券，前一天 21:00 前未取票自動取消）。線上預約入口：
            <a href={JR_EAST_TRAIN_RESERVATION} target="_blank" rel="noopener noreferrer">JR-EAST Train Reservation</a>。
          </p>
          <p className={styles.bodyText}>
            最需要注意的是沒有自由席車廂的<strong>富士回遊</strong>，以及<strong>滑雪季的上越新幹線</strong>，前往 GALA湯澤的列車會擠滿帶著雪板的一日遊旅客。直通東武日光的特急
            <strong>日光號、鬼怒川號、SPACIA 鬼怒川號</strong>，在這張周遊券上也是搭乘指定席，而且 JR
            東日本明確表示只有從 JR 線直通的列車才算：從東武車站發車的特急完全不適用。
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            若要在湯澤滑雪，請見
            <Link href="/guides/attractions/ishiuchi-maruyama-lift-ticket" hrefLang="en" style={linkStyle}>
              石打丸山（英文）
            </Link>
            （現場 1 日 ¥8,500）、
            <Link href="/guides/attractions/kandatsu-lift-ticket" hrefLang="en" style={linkStyle}>
              神立（英文）
            </Link>
            （平日 ¥5,800）與
            <Link href="/guides/attractions/maiko-lift-ticket" hrefLang="en" style={linkStyle}>
              舞子（英文）
            </Link>
            （¥7,300），皆為 2026-27 雪季成人價格。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="JR東京廣域周遊券常見問題" />

        <KlookTourPicks
          heading="使用這張周遊券時可搭配的一日遊行程"
          intro="周遊券涵蓋鐵路交通，以下商品則提供抵達目的地後的一日遊行程；有時巴士一日遊明顯比鐵路周遊券更合適。請在商品頁面選擇您的旅遊日期，確認最新價格。"
          tours={dayTripTours}
        />

        <Related
          items={[
            { href: "/zh-tw/guides/transport/jr-east-pass", title: "JR東日本鐵路周遊券 2026：5 天 ¥35,000，東北與長野新潟地區是否划算" },
            { href: "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "東京到GALA湯澤 2026-27：新幹線時間・票價・開放日" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 攻略 2026：價格、是否划算與購買方式" },
            { href: "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "河口湖一日遊 2026：東京到河口湖交通，巴士、富士回遊或一日遊行程" },
            { href: "/guides/attractions/nikko-day-trip", title: "東京出發日光一日遊（2026）：交通、費用與是否參加行程（英文）" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "東京出發輕井澤一日遊（2026）：新幹線時間與行程比較（英文）" },
            { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
            { href: "/zh-tw/guides/transport/tokyo-airport-transfer", title: "東京機場交通2026：成田機場到東京、羽田機場到東京車資與時間" },
            { href: "/zh-tw/guides/attractions/hakone-free-pass", title: "箱根周遊券 2026：新宿出發票價與是否划算" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
            { href: "/guides/transport", title: "更多日本交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>3 天，暢遊關東</h2>
            <p className={styles.ctaBannerDesc}>
              {ADULT} 即可連續 3 天搭乘 JR 東日本列車，包含前往河口湖的富士回遊與前往輕井澤的新幹線。如果只安排一趟一日遊，請直接購買那段車票。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 JR東京廣域周遊券 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 N&apos;EX 來回車票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
