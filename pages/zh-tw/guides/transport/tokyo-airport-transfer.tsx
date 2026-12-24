import Head from "next/head";
import Link from "next/link";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import {
  hanedaLimousineBus,
  keiseiSkylinerUrl,
  naritaBusSubwayCombo,
  naritaExpressRoundTripUrl,
  naritaLimousineBus,
  tokyoAirportStayAreas,
  tokyoAirportTripPrep,
  tokyoPrivateAirportTransfer,
  tokyoSharedAirportTransfer,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { AT_NIGHT, INBOUND_REL, airportTaxiUrls } from "../../../../lib/inbound-partners";

/**
 * 東京機場交通（繁體中文版）— mirrors pages/guides/transport/tokyo-airport-transfer.tsx
 * section by section as of 2026-11-01: same sections, tables, Klook CTAs and
 * components in the same order. Every fare, time and date is the English page's;
 * no figure was added in translation.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/tokyo-airport-transfer";
const TITLE = "東京機場交通2026：成田機場到東京、羽田機場到東京車資與時間";
const DESC =
  "東京機場交通：成田機場到東京¥1,060起，Skyliner 41分鐘¥2,580；羽田機場到東京京急11分鐘¥330。可在Klook訂車票。";

/** The day the operators' fares, times and frequencies were read. */
const CHECKED = dateLabel("2026-10-25", LOCALE);
/** Re-read on the operators' own sites for task-jtk-20261117-C01 — same rows as the English page's `fresh`. */
const CHECKED_TODAY_ISO = "2026-11-17";
const CHECKED_TODAY = dateLabel(CHECKED_TODAY_ISO, LOCALE);
/** The day the taxi flat fares and the Skyliner first/last departures were read. */
const CHECKED_TAXI = dateLabel("2026-10-28", LOCALE);
/**
 * task-jtk-20261221-R06 (21 Dec 2026), node fetch of the operators' own pages:
 * - Keisei skyliner/jp/skyliner/ticket.php: Ueno/Nippori–Narita fare ¥1,280 (IC ¥1,267) + Liner ¥1,300 = ¥2,580.
 * - Keisei 6 Nov 2026 fare release (Npoajb6M.pdf, pdfjs): current Keisei Ueno–Narita Airport ¥1,060 (IC ¥1,052)
 *   via the main line, ¥1,280 (IC ¥1,267) via the Narita Sky Access line; Skyliner surcharge +¥200 adult /
 *   +¥100 child from 13 Mar 2027; general fare revision applied for, planned for March 2028 (not yet approved).
 * - Keisei skyliner_timetable.php (timetable from 21 Nov 2026): Skyliner 1 Keisei Ueno 5:20 → Nippori 5:25 →
 *   Airport T2·3 6:01 → Narita Airport (T1) 6:03; 3 = 5:40 → 6:22 / 6:28; 5 = 6:00 → 6:41 / 6:44;
 *   7 = 6:20 → 7:05 / 7:08. Keisei's 20 Oct 2026 timetable release: the 5:20 train runs weekdays and weekends.
 * - JR East en/multi/nex/tickets: Tokyo ¥3,140; Shinagawa/Shibuya/Shinjuku ¥3,330; round trip ¥5,200 (14 days);
 *   en/multi/nex: Narita Airport → Tokyo fastest 53 min.
 * - narita-airport.jp/jp/access/taxi: zones A–F ¥23,500–¥38,500, tolls extra, late-night/early surcharge 22:00–5:00.
 * - airport-taxi.tokyo/en/rates: Narita ⇄ Chiyoda/Chuo/Koto/Sumida/Edogawa ¥27,200; Shinjuku/Shibuya/Taito/Minato
 *   ¥28,800; Nakano/Setagaya/Suginami/Nerima/Itabashi ¥33,300 (Alphard, tolls included); 22:00–5:59 +¥3,500.
 */
const R06_ISO = "2026-12-21";
const CHECKED_R06 = dateLabel(R06_ISO, LOCALE);

/** 成田機場到東京 — every option, conclusion row first (R06). */
const naritaAnswerRows = [
  {
    option: "結論",
    lands: "上野／淺草 → Skyliner；東京車站／新宿／澀谷 → N'EX；最省錢 → 京成本線",
    time: "41～53 分鐘（電車）",
    fare: "¥1,060～¥3,330",
    last: "Skyliner 平日 23:00、週末假日 22:40",
    conclusion: true,
  },
  {
    option: "京成 Skyliner",
    lands: "日暮里、京成上野",
    time: "第 2·3 航廈 → 京成上野 41 分鐘",
    fare: "¥2,580（乘車券 ¥1,280＋Liner 券 ¥1,300）",
    last: "平日 23:00、週末假日 22:40（成田機場站發）",
    conclusion: false,
  },
  {
    option: "成田特快 N'EX",
    lands: "東京、品川、澀谷、新宿、橫濱",
    time: "到東京車站最快 53 分鐘",
    fare: "東京 ¥3,140；品川／澀谷／新宿 ¥3,330",
    last: "請查 JR 東日本當天時刻表",
    conclusion: false,
  },
  {
    option: "京成 Access 特急",
    lands: "日暮里、京成上野、押上、淺草（直通）",
    time: "到淺草 50 分鐘",
    fare: "到日暮里／京成上野 ¥1,280（IC ¥1,267）",
    last: "請查京成當天時刻表",
    conclusion: false,
  },
  {
    option: "京成本線（特急）",
    lands: "京成上野",
    time: "京成未公布固定車程",
    fare: "¥1,060（IC ¥1,052），不收特急費",
    last: "請查京成當天時刻表",
    conclusion: false,
  },
  {
    option: "機場利木津巴士",
    lands: "東京車站／T-CAT、新宿、澀谷與各飯店",
    time: "時刻表到東京車站 1 小時 50 分",
    fare: "東京車站 ¥3,100；新宿或澀谷 ¥3,600",
    last: "依路線",
    conclusion: false,
  },
  {
    option: "計程車／預約接送",
    lands: "飯店門口",
    time: "視路況而定",
    fare: "排班定額 ¥23,500～¥38,500＋過路費；Airport Taxi ¥27,200～¥33,300（含過路費）",
    last: "24 小時",
    conclusion: false,
  },
];

/** 4 adults from Narita, per person (R06). Fares ÷ 4; nothing estimated. */
const perPersonRows = [
  {
    option: "結論：4 人＋大行李箱",
    dest: "新宿／澀谷／上野（台東區）",
    total: "Airport Taxi ¥28,800（含過路費）",
    each: "每人 ¥7,200",
    extra: "不用換車又較省錢的是 N'EX（每人 ¥3,330）或利木津巴士（¥3,600）",
    conclusion: true,
  },
  {
    option: "Airport Taxi（預約，Alphard）",
    dest: "千代田區、中央區、江東區、墨田區、江戶川區",
    total: "¥27,200",
    each: "¥6,800",
    extra: `含過路費；22:00～05:59 加 ${AT_NIGHT}`,
    conclusion: false,
  },
  {
    option: "Airport Taxi（預約，Alphard）",
    dest: "新宿區、澀谷區、台東區、港區等",
    total: "¥28,800",
    each: "¥7,200",
    extra: `含過路費；22:00～05:59 加 ${AT_NIGHT}`,
    conclusion: false,
  },
  {
    option: "Airport Taxi（預約，Alphard）",
    dest: "中野區、世田谷區、杉並區、練馬區、板橋區",
    total: "¥33,300",
    each: "¥8,325",
    extra: `含過路費；22:00～05:59 加 ${AT_NIGHT}`,
    conclusion: false,
  },
  {
    option: "成田排班定額計程車，C 區",
    dest: "中央區、千代田區、台東區、文京區、荒川區",
    total: "¥29,000～¥31,000",
    each: "¥7,250～¥7,750",
    extra: "過路費另計；22:00～05:00 深夜早朝加成另計",
    conclusion: false,
  },
  {
    option: "成田排班定額計程車，D 區",
    dest: "新宿區、澀谷區、豐島區、港區等",
    total: "¥31,500～¥32,500",
    each: "¥7,875～¥8,125",
    extra: "過路費另計；22:00～05:00 深夜早朝加成另計",
    conclusion: false,
  },
  {
    option: "機場利木津巴士",
    dest: "新宿",
    total: "¥14,400",
    each: "¥3,600",
    extra: "行李放車底，停靠站不一定在飯店門口",
    conclusion: false,
  },
  {
    option: "成田特快 N'EX",
    dest: "新宿",
    total: "¥13,320",
    each: "¥3,330",
    extra: "直達，不用換車；持 JR Pass 免費",
    conclusion: false,
  },
];

/** 東京到成田機場 — the first Skyliners from Keisei Ueno (timetable from 21 Nov 2026). */
const toNaritaRows = [
  {
    train: "結論",
    ueno: "5:20",
    nippori: "5:25",
    t23: "6:01",
    t1: "6:03",
    note: "最早 6:01 到第 2·3 航廈——比這更早要到機場，只能預約車或前一晚住機場附近",
    conclusion: true,
  },
  { train: "Skyliner 1 號", ueno: "5:20", nippori: "5:25", t23: "6:01", t1: "6:03", note: "平日與週末假日都有", conclusion: false },
  { train: "Skyliner 3 號", ueno: "5:40", nippori: "5:45", t23: "6:22", t1: "6:28", note: "平日時刻", conclusion: false },
  { train: "Skyliner 5 號", ueno: "6:00", nippori: "6:05", t23: "6:41", t1: "6:44", note: "平日時刻", conclusion: false },
  { train: "Skyliner 7 號", ueno: "6:20", nippori: "6:25", t23: "7:05", t1: "7:08", note: "平日時刻", conclusion: false },
];

// Klook — the same products as the English page, on the zh-TW locale path.
const skylinerUrl = klookFor(keiseiSkylinerUrl, LOCALE);
const nexRoundTripUrl = klookFor(naritaExpressRoundTripUrl, LOCALE);
const naritaBusUrl = klookFor(naritaLimousineBus.url, LOCALE);
const hanedaBusUrl = klookFor(hanedaLimousineBus.url, LOCALE);
const privateTransferUrl = klookFor(tokyoPrivateAirportTransfer.url, LOCALE);
const sharedTransferUrl = klookFor(tokyoSharedAirportTransfer.url, LOCALE);
const busSubwayComboUrl = klookFor(naritaBusSubwayCombo.url, LOCALE);

const stayAreas = [
  withKlookLocale(tokyoAirportStayAreas[0], LOCALE, {
    area: "東京車站／丸之內",
    why: "N'EX 從成田約 60 分鐘直達這裡，不用換車。",
  }),
  withKlookLocale(tokyoAirportStayAreas[1], LOCALE, {
    area: "新宿",
    why: "N'EX 直達停靠站（從成田約 90 分鐘），也是利木津巴士的停靠站；從羽田搭京急線轉一次車大約 37 分鐘。",
  }),
  withKlookLocale(tokyoAirportStayAreas[2], LOCALE, {
    area: "上野／淺草",
    why: "京成 Skyliner 41 分鐘到日暮里、約 44 分鐘到京成上野，是從成田抵達最快的一側。",
  }),
];

const tripPrep = [
  withKlookLocale(tokyoAirportTripPrep[0], LOCALE, {
    label: "Klook 日本 eSIM",
    why: "如果通關時就能上網，找月台、巴士乘車處以及辦理飯店入住都會順利許多，不必先去排 SIM 卡櫃台。",
    ctaLabel: "在 Klook 查看 eSIM 方案 →",
  }),
  withKlookLocale(tokyoAirportTripPrep[1], LOCALE, {
    label: "東京地鐵通票（24／48／72 小時）",
    why: "上述機場車票都不包含進城後的市內交通；地鐵通票可在 24、48 或 72 小時內搭乘東京地下鐵與都營地下鐵全線。",
    ctaLabel: "查看地鐵通票 →",
  }),
];

// ---------------------------------------------------------------------------
// The two master tables: every option, with the figure and the operator.
// ---------------------------------------------------------------------------


const hanedaMasterRows = [
  {
    option: "京急機場線",
    time: "第 3 航廈到品川 11 分鐘（第 1·2 航廈 14 分鐘）",
    fare: "到品川 ¥330（IC ¥327）",
    often: "隨到隨搭",
    lands: "品川，並直通新橋、銀座、淺草",
    source: "京急",
  },
  {
    option: "東京單軌電車",
    time: "到濱松町 13 分鐘",
    fare: "大人 ¥520、兒童 ¥260",
    often: "約每 5 分鐘",
    lands: "濱松町，可轉山手線",
    source: "東京單軌電車",
  },
  {
    option: "機場利木津巴士",
    time: "視路況而定，依路線",
    fare: "東京車站 ¥1,200；澀谷 ¥1,300；新宿／中野 ¥1,400",
    often: "依路線而定——請見巴士指南",
    lands: "飯店與車站停靠站，不用換車",
    source: "利木津巴士",
  },
  {
    option: "深夜／清晨接駁巴士",
    time: "視路況而定，依路線",
    fare: "新宿／池袋 ¥2,800；東京／銀座／淺草／秋葉原 ¥1,900",
    often: "機場發車 00:00～02:00",
    lands: "只停少數指定的市區站點",
    source: "利木津巴士",
  },
  {
    option: "定額計程車",
    time: "視路況而定，未公布數字",
    fare: "機場確認有定額制度，但未公布金額",
    often: "隨時可搭乘",
    lands: "您的飯店地址",
    source: "羽田機場",
  },
];

/** Keikyu's own estimated travel times from Haneda. */
const keikyuTimeRows = [
  { dest: "品川", t3: "11 分鐘", t12: "14 分鐘" },
  { dest: "東京", t3: "20 分鐘", t12: "23 分鐘" },
  { dest: "新橋", t3: "21 分鐘", t12: "24 分鐘" },
  { dest: "東銀座", t3: "23 分鐘", t12: "26 分鐘" },
  { dest: "澀谷", t3: "23 分鐘", t12: "26 分鐘" },
  { dest: "橫濱", t3: "23 分鐘", t12: "28 分鐘" },
  { dest: "新宿", t3: "30 分鐘", t12: "33 分鐘" },
  { dest: "淺草", t3: "34 分鐘", t12: "37 分鐘" },
  { dest: "池袋", t3: "38 分鐘", t12: "41 分鐘" },
];

/** What is actually worth buying before you fly, and what it costs if you do. */
const prebuyRows = [
  {
    item: "Skyliner 優惠票",
    price: "單程 ¥2,310、來回 ¥4,500（原價 ¥2,580／¥5,160）",
    collect: "電子票，或在第 1 航廈與第 2·3 航廈的 Skyliner 櫃台兌換",
    worth: "值得——同一班車，每趟便宜 ¥270",
  },
  {
    item: "京成 Skyliner ＋東京地鐵通票",
    price: "單程搭配 24／48／72 小時地鐵通票 ¥2,840／¥3,240／¥3,540；來回 ¥4,780／¥5,180／¥5,480",
    collect: "成田機場櫃台，或 Skyliner 電子票網站",
    worth: "值得，如果您在東京的日子主要靠地鐵移動",
  },
  {
    item: "N'EX 東京來回車票",
    price: "大人 ¥5,200、兒童 ¥2,600，效期 14 天",
    collect: "只能在成田機場第 1 航廈或第 2·3 航廈站出示護照領取",
    worth: "值得，如果回程也從成田飛——到新宿兩張單程要 ¥6,660",
  },
  {
    item: "單軌電車＆山手線優惠票",
    price: "大人 ¥590、兒童 ¥290（原價 ¥680～¥870）",
    collect: "羽田三個單軌電車站的售票機",
    worth: "只限販售日——週六、週日、假日與指定期間",
  },
  {
    item: "利木津巴士＋東京地鐵通票",
    price: "成田 ¥4,200（1 趟＋24 小時）到 ¥8,000（2 趟＋72 小時）；羽田 ¥2,300 到 ¥4,600",
    collect: "QR code 或兌換券，在巴士櫃台兌換",
    worth: "值得，如果有託運行李、行程又以地鐵為主",
  },
  {
    item: "京急羽得票（Hanetoku）＆東京地鐵通票",
    price: "搭配 24／48／72 小時通票 ¥1,600／¥2,100／¥2,600",
    collect: "羽田機場不販售——要透過 ANA、JAL MaaS 或晴空塔套票購買",
    worth: "只有在出發前就能買到時才划算；涵蓋第 1·2 航廈到泉岳寺",
  },
];

/** The late-arrival and pre-dawn-departure figures, which is where plans break. */
const nightRows = [
  {
    item: "京急末班車，羽田第 3 航廈 → 品川",
    detail: "00:08 發車、00:20 抵達，平日與週末相同",
    source: "京急",
    checked: CHECKED,
  },
  {
    item: "京急首班車，羽田第 3 航廈 → 品川",
    detail: "05:26 發車、05:46 抵達",
    source: "京急",
    checked: CHECKED,
  },
  {
    item: "從品川回羽田的末班車",
    detail: "平日 23:59（00:23 抵達）；週末 23:45，需在京急蒲田轉車",
    source: "京急",
    checked: CHECKED,
  },
  {
    item: "羽田深夜接駁巴士",
    detail: "00:00 到 02:00 之間從機場發車；新宿或池袋 ¥2,800，東京、銀座、淺草或秋葉原 ¥1,900",
    source: "利木津巴士",
    checked: CHECKED,
  },
  {
    item: "羽田清晨接駁巴士",
    detail: "約 04:00 起從市區開往第 3 航廈——池袋 03:35 發車、東新宿 03:50、新宿高速巴士總站（Busta 新宿）04:00",
    source: "利木津巴士",
    checked: CHECKED,
  },
  {
    item: "成田 Skyliner 末班車，平日",
    detail: "Skyliner 188 號 23:00 從成田機場站、23:03 從第 2·3 航廈站發車，23:43 抵達日暮里、23:48 抵達京成上野",
    source: "京成",
    checked: CHECKED_TAXI,
  },
  {
    item: "成田 Skyliner 末班車，週末與假日",
    detail: "Skyliner 186 號 22:40 從成田機場站、22:43 從第 2·3 航廈站發車，23:23 抵達日暮里、23:28 抵達京成上野",
    source: "京成",
    checked: CHECKED_TAXI,
  },
  {
    item: "成田 Skyliner 首班車",
    detail: "Skyliner 2 號 07:23 從成田機場站、07:27 從第 2·3 航廈站發車，08:23 抵達日暮里、08:29 抵達京成上野",
    source: "京成",
    checked: CHECKED_TAXI,
  },
];


/** Hotel area against airport — fastest, cheapest, and whether anything arrives without a transfer. */
const areaRows = [
  {
    area: "新宿",
    naritaFast: "N'EX 直達，¥3,330",
    naritaCheap: "Access 特急到日暮里 ¥1,280，再轉山手線",
    hanedaFast: "京急，第 3 航廈 30 分鐘（第 1·2 航廈 33 分鐘），轉一次車",
    direct: "成田搭 N'EX；兩座機場都有利木津巴士（¥3,600／¥1,400）",
  },
  {
    area: "澀谷",
    naritaFast: "N'EX 直達，¥3,330",
    naritaCheap: "Access 特急到日暮里 ¥1,280，再轉山手線",
    hanedaFast: "京急，第 3 航廈 23 分鐘（第 1·2 航廈 26 分鐘）",
    direct: "成田搭 N'EX；兩座機場都有利木津巴士（¥3,600／¥1,300）",
  },
  {
    area: "東京車站／丸之內",
    naritaFast: "N'EX，最快 53 分鐘，¥3,140",
    naritaCheap: "Access 特急到日暮里 ¥1,280，再轉山手線",
    hanedaFast: "京急，第 3 航廈 20 分鐘；或單軌電車 ¥520、13 分鐘到濱松町",
    direct: "成田搭 N'EX；兩座機場都有利木津巴士（¥3,100／¥1,200）",
  },
  {
    area: "上野／淺草",
    naritaFast: "Skyliner，41 分鐘到京成上野，¥2,580",
    naritaCheap: "京成本線特急到京成上野 ¥1,060",
    hanedaFast: "京急，第 3 航廈到淺草 34 分鐘，不用換車",
    direct: "兩邊都可以——成田搭 Skyliner 或 Access 特急，羽田搭京急直通淺草",
  },
  {
    area: "銀座",
    naritaFast: "N'EX 到東京車站 ¥3,140，再搭一站地下鐵",
    naritaCheap: "Access 特急直通東銀座，不用換車",
    hanedaFast: "京急，第 3 航廈到東銀座 23 分鐘",
    direct: "成田搭 Access 特急；羽田搭京急",
  },
];

/** Narita Airport's own six-zone flat taxi fare. Tolls are charged on top of every figure. */
const naritaTaxiRows = [
  { zone: "A", wards: "江戶川區、葛飾區、足立區", keiyo: "¥23,500", bay: "¥26,500" },
  { zone: "B", wards: "江東區、墨田區、港區（台場）、品川區（東八潮）", keiyo: "¥28,000", bay: "¥28,000" },
  { zone: "C", wards: "中央區、千代田區、台東區、文京區、荒川區", keiyo: "¥29,000", bay: "¥31,000" },
  { zone: "D", wards: "新宿區、豐島區、中野區、澀谷區、目黑區、港區、品川區、大田區", keiyo: "¥31,500", bay: "¥32,500" },
  { zone: "E", wards: "板橋區、北區、練馬區", keiyo: "¥34,000", bay: "¥36,000" },
  { zone: "F", wards: "世田谷區、杉並區、三鷹市、武藏野市", keiyo: "¥35,500", bay: "¥38,500" },
];

/** The per-person arithmetic — published one-way fares multiplied out, nothing new. */
const familyRows = [
  {
    option: "京成 Access 特急＋山手線",
    route: "成田 → 日暮里 → 新宿",
    four: "¥5,120，另加山手線那一段",
    each: "¥1,280",
    kids: "此路線未公布兒童票價",
  },
  {
    option: "京成 Skyliner＋山手線",
    route: "成田 → 日暮里 → 新宿",
    four: "¥10,320，另加山手線那一段",
    each: "¥2,580",
    kids: "兒童 ¥1,290，所以兩大兩小是 ¥7,740",
  },
  {
    option: "成田特快 N'EX",
    route: "成田 → 新宿，直達",
    four: "¥13,320",
    each: "¥3,330",
    kids: "來回車票兒童 ¥2,600、大人 ¥5,200",
  },
  {
    option: "機場利木津巴士",
    route: "成田 → 新宿，直達，行李放車底",
    four: "¥14,400",
    each: "¥3,600",
    kids: "成田路線未公布兒童票價",
  },
  {
    option: "定額計程車，D 區",
    route: "成田 → 新宿，門到門",
    four: "¥31,500～¥32,500＋過路費",
    each: "¥7,875～¥8,125＋過路費",
    kids: "同一個價——計價的是車，不是座位",
  },
  {
    option: "京急機場線",
    route: "羽田 → 品川，再轉一次車",
    four: "機場這一段 ¥1,320",
    each: "¥330",
    kids: "所查頁面未公布兒童票價",
  },
  {
    option: "機場利木津巴士",
    route: "羽田 → 新宿，直達",
    four: "¥5,600",
    each: "¥1,400",
    kids: "兒童 ¥700，所以兩大兩小是 ¥4,200",
  },
  {
    option: "東京單軌電車",
    route: "羽田 → 濱松町，再轉山手線",
    four: "機場這一段 ¥2,080",
    each: "¥520",
    kids: "兒童 ¥260，所以兩大兩小是 ¥1,560",
  },
];

const nexGuidePoints = [
  {
    title: "JR Pass 可以搭",
    desc: "N'EX 是 JR 的列車，所以持 JR Pass 免費搭乘，指定席也包含在內。如果您持有 7 日或 14 日周遊券，這就是抵達成田當天最直接的選擇。請在機場的 JR 售票處（綠色窗口／みどりの窓口）劃位。",
  },
  {
    title: "直達主要車站",
    desc: "N'EX 不用換車就能直達東京、品川、澀谷、新宿、池袋與橫濱。住在東京西側、又拖著行李的人，方便度上很難被超越。",
  },
  {
    title: "持外國護照者的來回車票",
    desc: `JR 東日本販售 N'EX 東京來回車票，大人 ¥5,200、兒童 ¥2,600，效期 14 天，可搭去程與回程各一次普通車指定席。到新宿兩張單程要 ¥6,660，所以省下 ¥1,460。只能在成田機場第 1 航廈或第 2·3 航廈站，出示非日本護照領取。查詢於 ${CHECKED}。`,
  },
  {
    title: "每 30 分鐘一班，車資隨季節浮動",
    desc: `JR 東日本表示，往東京、新宿與橫濱的列車一天中大部分時段每 30 分鐘一班；車資中的指定席費用，淡季便宜 ¥200，旺季則貴 ¥200。所以 ¥3,140 與 ¥3,330 是平常期的數字。查詢於 ${CHECKED}。`,
  },
];

const skylinerPoints = [
  {
    title: "京成電鐵前往東京市區最快的列車",
    desc: `京成公布 Skyliner 從機場第 2·3 航廈站到京成上野站需 41 分鐘，並形容到東京市中心「最快只要 36 分鐘」。在日暮里轉乘 JR 或地下鐵，就能到東京大部分區域。查詢於 ${CHECKED}。`,
  },
  {
    title: "¥2,580，分成兩部分",
    desc: `車資是 ¥1,280 的乘車券加 ¥1,300 的 Liner 券——合計 ¥2,580；乘車券部分用 IC 卡付的話是 ¥2,567。兒童 ¥1,290。京成的英文票價表仍寫著舊的 ¥2,470；它的日文車票頁與官方 FAQ 都寫 ¥2,580，本頁採用後者。查詢於 ${CHECKED}。`,
  },
  {
    title: "JR Pass 不能搭",
    desc: "Skyliner 屬於京成電鐵這家民營鐵路，不是 JR。持 JR Pass 不能搭。京成另有 Skyliner ＋東京地鐵 24／48／72 小時的組合票，如果您打算以地鐵作為東京市區的主要交通工具，這種套票更划算。",
  },
  {
    title: "每小時 3 班，事先買還更便宜",
    desc: `京成表示 Skyliner 每小時 3 班。京成官方販售的優惠票，單程 ¥2,310、來回 ¥4,500，櫃台原價則是 ¥2,580 與 ¥5,160；可以買電子票，或在機場 Skyliner 櫃台兌換。查詢於 ${CHECKED}。`,
  },
  {
    title: "最適合前往東京東側或北側的旅客",
    desc: "如果您的飯店在淺草、上野、秋葉原，或任何東京地下鐵／都營線到得了的地方，Skyliner 加地下鐵的組合常常比 N'EX 更快也更便宜。",
  },
];



const busFareRows = [
  { airport: "成田（NRT）", time: "公布的東京車站時刻表為 1 小時 50 分", price: "¥2,900～3,600", note: "依路線：迪士尼 ¥2,900、東京車站 ¥3,100、新宿 ¥3,600" },
  { airport: "羽田（HND）", time: "視路況而定，短得多", price: "¥1,000～1,400", note: "東京車站 ¥1,200、澀谷 ¥1,300、新宿 ¥1,400" },
];

const busPoints = [
  {
    title: "攜帶大型或沉重行李時最適合",
    desc: "機場利木津巴士把行李放進車底行李艙——您不必拖著行李穿過車廂，也不用扛著行李搭手扶梯。帶家人、帶滑雪裝備，或拉大型行李箱的人特別有用。",
  },
  {
    title: "直達主要飯店",
    desc: "很多利木津巴士路線直接停在主要飯店區：新宿、澀谷、東京車站、赤坂、池袋，部分路線停在個別飯店。路線請查 T-CAT（東京城市航空總站）的時刻表。",
  },
  {
    title: "不用轉車，而且末班車更晚",
    desc: "許多路線直達主要飯店與區域，所以您上一次車、下車就在門口附近——帶小小孩、長輩或大量裝備時很理想。機場巴士的營運時間也比大多數機場電車更晚，所以如果您在電車收班後才落地，巴士通常是叫計程車之前最便宜的選項。請確認您那條路線的末班時間。",
  },
  {
    title: "會受路況影響",
    desc: "東京高速公路在尖峰時段（早上 7～9 點、傍晚 5～8 點）可能嚴重塞車。如果您在尖峰時段移動，請預留更多交通時間，或考慮改搭電車，並用宅急便（行李宅配）把大型行李寄到飯店。",
  },
  {
    title: "旺季請提前訂",
    desc: "旺季提前訂可以在熱門路線上確保座位、鎖定車資，也省掉長途飛行後在機場櫃台排隊。",
  },
];

const transferTips = [
  {
    title: "落地前先把 IC 卡準備好",
    desc: "事先在手機上（Suica 或 PASMO App）設定好的交通 IC 卡，讓您一抵達就能直接刷進閘門，不用在售票機前排隊。如果您還沒有 IC 卡，成田與羽田機場的 IC 卡售票機都有英文介面。京成提醒一點：IC 卡只能付 Skyliner 的 ¥1,280 乘車券部分，¥1,300 的 Liner 券要另外購買。",
  },
  {
    title: "深夜抵達的選項有限",
    desc: `從羽田出發，往品川的京急末班車 00:08 從第 3 航廈開出；之後的選擇只剩深夜接駁巴士（00:00 到 02:00 之間從機場發車，新宿或池袋 ¥2,800，東京、銀座、淺草或秋葉原 ¥1,900）或用車。從成田出發，Skyliner 末班車平日 23:00、週末與假日 22:40 從機場開出。羽田完全沒有公布計程車車資，成田的定額車資未含過路費就從 ¥23,500 起跳，所以與其用猜的，不如把預約接送列入預算。時間與巴士車資查詢於 ${CHECKED}；Skyliner 發車時間與計程車車資查詢於 ${CHECKED_TAXI}。`,
  },
  {
    title: "持 JR Pass 的人：上車前先完成啟用",
    desc: "如果您帶著 JR Pass 兌換券抵達成田，請先在入境大廳的 JR 東日本旅行服務中心換成正式的周遊券，再去搭 N'EX。只有兌換券，無法通過驗票閘門。",
  },
  {
    title: "考慮行李宅配（宅急便）",
    desc: "日本的宅急便服務（最常見的是黑貓大和運輸）可以把行李從機場送到您的飯店，通常隔天送達。這讓您可以輕裝搭電車，不用拖著沉重的行李箱穿越車站。價格由宅配業者訂定，而不是上述任何一家交通業者，所以請到入境大廳的櫃台依您的行李尺寸確認。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "成田機場到東京怎麼去最快、最便宜？",
    a: `最快是京成 Skyliner：第 2·3 航廈到京成上野 41 分鐘、¥2,580（乘車券 ¥1,280＋Liner 券 ¥1,300）。最便宜是京成本線，到京成上野 ¥1,060（IC ¥1,052），不收特急費但車程較長。要到東京車站、新宿或澀谷，搭成田特快 N'EX 不用換車：到東京車站最快 53 分鐘、¥3,140，到新宿 ¥3,330，持 JR Pass 免費。於 ${CHECKED_R06} 核對自京成與 JR 東日本官網。`,
  },
  {
    q: "4 個人從成田搭計程車到東京，每人多少錢？",
    a: `成田機場排班的定額計程車，到新宿、澀谷所在的 D 區是 ¥31,500～¥32,500，4 人分攤每人 ¥7,875～¥8,125，而且過路費與 22:00～05:00 的深夜早朝加成另計。事先預約的 Airport Taxi 到新宿、澀谷、台東區是 ¥28,800（每人 ¥7,200），到千代田區、中央區 ¥27,200（每人 ¥6,800），都含過路費；22:00～05:59 加 ${AT_NIGHT}。同樣 4 人搭 N'EX 到新宿每人 ¥3,330、利木津巴士每人 ¥3,600。查詢於 ${CHECKED_R06}（成田機場、Airport Taxi 官網）。`,
  },
  {
    q: "羽田機場到東京怎麼去？",
    a: `搭電車 11～13 分鐘就到市區邊緣。京急機場線從羽田第 3 航廈到品川 11 分鐘、¥330，部分列車直通新橋、銀座、淺草方向；東京單軌電車的機場快速 13 分鐘到濱松町、¥520（兒童 ¥260），可轉乘 JR 山手線。機場利木津巴士到東京車站 ¥1,200、到新宿 ¥1,400，行李放車底。京急往品川的末班車 00:08 從第 3 航廈發車。車資與時間於 ${CHECKED_TODAY} 核對自各業者官網。`,
  },
  {
    q: "東京到成田機場要多早出發？",
    a: `從京成上野搭 Skyliner 到成田機場第 2·3 航廈約 41 分鐘。最早的 Skyliner 1 號 5:20 從京成上野發車、5:25 日暮里，6:01 抵達第 2·3 航廈、6:03 抵達成田機場站（第 1 航廈），平日與週末假日都有。請用航空公司的報到截止時間往回推；如果 6:01 抵達仍來不及，就要預約接送車，或前一晚住在機場附近。從東京車站、新宿出發則搭 N'EX，回程也從成田飛的話，N'EX 東京來回車票 ¥5,200、14 天內有效。查詢於 ${CHECKED_R06}（京成 2026 年 11 月 21 日起的時刻表、JR 東日本）。`,
  },
  {
    q: "Skyliner 會漲價嗎？",
    a: `會。京成公布 2027 年 3 月 13 日起 Skyliner 的特急料金（Liner 券）大人一律加 ¥200、兒童加 ¥100，也就是京成上野到成田機場從 ¥2,580 變成 ¥2,780。另外京成已在 2026 年 11 月 6 日申請調整整體運賃，預計 2028 年 3 月實施，目前仍是申請階段。查詢於 ${CHECKED_R06}（京成新聞稿）。`,
  },
];

const trail: Crumb[] = [
  { href: "/zh-tw/guides/attractions", label: "日本景點門票" },
  { label: "東京機場交通：成田機場到東京、羽田機場到東京" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTokyoAirportTransferPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG[LOCALE],
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            成田機場到東京的電車車資、計程車定額與 Skyliner 時刻於 {CHECKED_R06} 核對自京成、JR 東日本、成田機場與
            Airport Taxi 官網；羽田的數字核對自京急、東京單軌電車與利木津巴士。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "成田與羽田", "N'EX vs Skyliner"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* The answer first (R06, 21 Dec 2026): Narita in one sentence, Haneda in one. */}
        <p className={styles.bodyText}>
          <strong>成田機場到東京</strong>：最快是<strong>京成 Skyliner，41 分鐘到京成上野、¥2,580</strong>；最便宜是
          <strong>京成本線，到京成上野 ¥1,060</strong>；要到<strong>東京車站</strong>就搭<strong>成田特快 N&apos;EX，最快 53 分鐘、¥3,140</strong>。
          <strong>羽田機場到東京</strong>更近：<strong>京急 11 分鐘到品川、¥330</strong>。
        </p>
        <p className={styles.bodyText} style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
          大人單程車資，成田部分於 {CHECKED_R06} 核對自京成與 JR 東日本官網；4 人同行的計程車每人分攤、深夜抵達與回程
          （東京到成田機場）的答案在下方各節。京成公布 2027 年 3 月 13 日起 Skyliner 每位大人加 ¥200（變成 ¥2,780）。
        </p>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速結論</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成田最便宜</p>
                <p className={styles.verdictStatValue}>京成本線特急（¥1,060）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成田最快</p>
                <p className={styles.verdictStatValue}>京成 Skyliner（41 分鐘）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>羽田最便宜</p>
                <p className={styles.verdictStatValue}>京急到品川（¥330）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>原則：</strong>持 JR Pass，或要去東京西側（新宿、澀谷、橫濱），搭
              <strong>成田特快 N&apos;EX</strong>。要去上野或東京東側，搭<strong>京成 Skyliner</strong>。
              從<strong>羽田</strong>出發就搭京急線——快、便宜、好懂。
            </p>
          </div>
        </div>

        {/* P01 (13 Dec 2026): arrival block (eSIM + airport transfer) before the first heading. */}
        <ArrivalQuickBlock simbye airportTaxi />

        <EsimCtaTop />

        {/* Narita answer table (R06) */}
        <section className={styles.comparisonSection} id="narita-to-tokyo">
          <span className={styles.sectionLabel}>成田機場到東京</span>
          <h2 className={styles.sectionTitle}>成田機場到東京怎麼去最快、最便宜？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            最快是 <strong>Skyliner 41 分鐘、¥2,580</strong>，最便宜是<strong>京成本線 ¥1,060</strong>，不用換車到東京車站、
            新宿、澀谷的是 <strong>N&apos;EX（¥3,140／¥3,330）</strong>。表格依「下車地點」看最準：同一班車，住的地方不同，答案就不同。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["交通方式", "下車地點", "時間", "大人單程車資", "機場發末班"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {naritaAnswerRows.map((row) => (
                    <tr key={row.option} style={row.conclusion ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.option}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.lands}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {R06_ISO}</strong>（車資、N&apos;EX 時間、計程車）——{" "}
            <a href="https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/skyliner/ticket.php" target="_blank" rel="noopener noreferrer">京成 Skyliner 車資</a>、
            <a href="https://www.keisei.co.jp/news/detail.php?CN=8109" target="_blank" rel="noopener noreferrer">京成運賃新聞稿（現行京成本線 ¥1,060）</a>、
            <a href="https://www.jreast.co.jp/en/multi/nex/tickets/" target="_blank" rel="noopener noreferrer">JR 東日本 N&apos;EX</a>、
            <a href="https://www.narita-airport.jp/jp/access/taxi/" target="_blank" rel="noopener noreferrer">成田機場計程車</a>、
            <a href="https://www.airport-taxi.tokyo/en/rates" target="_blank" rel="noopener noreferrer">Airport Taxi 費率</a>。
            Skyliner 41 分鐘與末班車、Access 特急 50 分鐘來自京成官網（{CHECKED_TAXI}）；利木津巴士車資與時刻表來自{" "}
            <a href="https://www.limousinebus.co.jp/en/timetable/list/" target="_blank" rel="noopener noreferrer">利木津巴士</a>（{CHECKED}）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={skylinerUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 訂 Skyliner 車票 →
            </KlookLink>
            <KlookLink href={nexRoundTripUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 訂 N&apos;EX 來回車票 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Klook 頁面會在新分頁中開啟；本頁不列 Klook 價格，請在商品頁查看您那天的金額。京成官方的 Skyliner 優惠票與組合票請見下方
            <a href="#prebuy" style={{ color: "var(--text)", fontWeight: 600 }}>預購票一覽表</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>只在 Skyliner 和 N&apos;EX 之間猶豫？</strong>Skyliner 較快也較便宜，但只停日暮里與京成上野；N&apos;EX 直達東京、品川、
            澀谷、新宿、橫濱，而且 JR Pass 可以搭。兩者的座位、行李、班次與各飯店車站的逐項比較，請見{" "}
            <Link href="/zh-tw/guides/transport/skyliner-vs-nex" style={{ color: "var(--text)", fontWeight: 600 }}>Skyliner vs 成田特快（N&apos;EX）比較</Link>；
            本頁比較的是成田、羽田的全部交通方式。
          </p>
        </section>

        {/* Hotel area against airport */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>依飯店區域</span>
          <h2 className={styles.sectionTitle}>住新宿、上野、東京車站、淺草，各該搭什麼？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            一句話：成田出發住東側（上野、淺草）搭 Skyliner 或京成線，住東京車站與西側（新宿、澀谷）搭 N&apos;EX；羽田出發都搭京急。如果您已經知道要住哪裡，看這張表就能掌握各區域的交通選擇。找到您的住宿區域後，往右查看最快、最便宜的交通方式，
            以及是否有不必拖著行李箱轉車的選項。從成田出發，前往東京西側適合搭 N&apos;EX，前往東側則適合搭京成電鐵；
            從羽田出發，搭京急線都能前往這五個區域。轉乘時要即時查路線，出發前在台灣裝好 eSIM，落地開啟數據漫遊就能上網；esim 日本該選哪一家，請見{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan">日本 eSIM 推薦</Link>。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["飯店區域", "成田最快", "成田最便宜", "羽田最快", "不用轉車直達"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {areaRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.area}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.naritaFast}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.naritaCheap}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.hanedaFast}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.direct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            車資與成田車程於 {CHECKED} 查詢自 JR 東日本、京成與利木津巴士；羽田的時間是京急自家的估計值，
            不含轉乘本身的時間。還在挑房間？我們的{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo">東京住宿區域指南（英文）</Link>依路線與機場
            比較同樣這些區域，{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary">東京 5 天行程（英文）</Link>則會告訴您，較長的行程
            實際上多半在山手線的哪一側活動。
          </p>
        </section>

        {/* Taxi and private car, per person (R06) */}
        <section className={styles.comparisonSection} id="taxi">
          <span className={styles.sectionLabel}>計程車與包車</span>
          <h2 className={styles.sectionTitle}>成田機場計程車、包車到東京多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            成田機場排班的定額計程車依區域 <strong>¥23,500～¥38,500</strong>，<strong>過路費另計</strong>，
            <strong>22:00～05:00 另有深夜早朝加成</strong>；4 人分攤到新宿、澀谷（D 區）是<strong>每人 ¥7,875～¥8,125＋過路費</strong>。
            事先預約的 <strong>Airport Taxi</strong> 到新宿、澀谷、上野所在的台東區是 <strong>¥28,800、含過路費</strong>，4 人
            <strong>每人 ¥7,200</strong>。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["4 位大人從成田出發", "目的地", "一台車合計", "每人", "另計／備註"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {perPersonRows.map((row) => (
                    <tr key={`${row.option}-${row.dest}`} style={row.conclusion ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.option}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.dest}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.total}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.each}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.extra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {R06_ISO}</strong> ——{" "}
            <a href="https://www.narita-airport.jp/jp/access/taxi/" target="_blank" rel="noopener noreferrer">成田機場（計程車定額車資）</a>、
            <a href="https://www.airport-taxi.tokyo/en/rates" target="_blank" rel="noopener noreferrer">Airport Taxi（費率表，2026 年 12 月 17 日起依區域計價）</a>、
            <a href="https://www.jreast.co.jp/en/multi/nex/tickets/" target="_blank" rel="noopener noreferrer">JR 東日本</a>；利木津巴士車資查詢於 {CHECKED}。
            每人金額是一台車的公布金額除以 4。Airport Taxi 的費率表是參考價，實際金額以預約表單顯示為準；車型 Alphard 建議 2～4 人、行李箱 1～4 個。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }} data-placement="r06-narita-taxi">
            <a href={airportTaxiUrls.fromNarita} className={styles.verdictBtn} target="_blank" rel={INBOUND_REL}>
              預約 Airport Taxi（成田出發）→
            </a>
            <KlookLink href={privateTransferUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 機場專車接送 →
            </KlookLink>
            <KlookLink href={sharedTransferUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              Klook 共乘接送 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            <strong>班機 22:00 以後才抵達成田？</strong>Skyliner 末班車平日 23:00、週末假日 22:40 從機場開出，通關、領行李後常常趕不上；
            這時預約的車最實際——Airport Taxi 在 22:00～05:59 加 {AT_NIGHT}，仍含過路費，前一天 18:00（日本時間）前可免費取消。
            （聯盟行銷連結）
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1.25rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["排班定額計程車區域", "行政區與城市", "經京葉道路", "經灣岸線"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {naritaTaxiRows.map((row) => (
                    <tr key={row.zone}>
                      <td className={styles.tdProvider}>{row.zone}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.wards}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.keiyo}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.bay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            成田機場公布的排班計程車定額車資，查詢於 {CHECKED_R06}。兩欄是機場分開定價的兩條高速公路路線；機場表示過路費由乘客負擔，
            22:00～05:00 另有深夜早朝加成（未寫明金額），走一般道路時改為跳表計費。羽田機場確認有涵蓋東京都與神奈川縣的定額制度、
            過路費另計，但未公布金額；Airport Taxi 從羽田到東京 23 區依區域 ¥14,700～¥19,600（含過路費）。
          </p>
        </section>
        {/* Haneda master table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>羽田機場（HND）</span>
          <h2 className={styles.sectionTitle}>羽田機場到東京怎麼去？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            羽田距離東京市中心 15～20 公里，前往市區就像一般市內交通，不是長途跋涉：¥330、11 分鐘就到山手線上的品川。
            從羽田進市區，要考慮的幾乎從來不是車程，而是行李多寡，以及班機的抵達時間。羽田到新宿、淺草等各站的時間請見下方「羽田機場到新宿怎麼走？」。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["選項", "公布車程", "大人單程車資", "班次", "下車地點"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hanedaMasterRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.often}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.lands}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            查詢於 {CHECKED}：京急車資與預估車程來自京急的機場交通網站；單軌電車車資與 13 分鐘、約每 5 分鐘一班的
            數字來自東京單軌電車；巴士與接駁巴士車資來自利木津巴士。京急的 ¥330 是第 3 航廈到品川的車資（IC ¥327）
            ——品川以後的車資依轉乘路線而定。
          </p>
        </section>

        {/* Tokyo to Narita (R06) */}
        <section className={styles.comparisonSection} id="tokyo-to-narita">
          <span className={styles.sectionLabel}>回程</span>
          <h2 className={styles.sectionTitle}>東京到成田機場要多早出發？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            京成上野搭 Skyliner 到第 2·3 航廈約 <strong>41 分鐘</strong>。最早的 <strong>Skyliner 1 號 5:20</strong> 從京成上野發車，
            <strong>6:01 抵達第 2·3 航廈</strong>、6:03 抵達成田機場站（第 1 航廈），平日與週末假日都有。請用航空公司的報到截止時間往回推；
            如果 6:01 抵達仍來不及，就要預約接送車，或前一晚住在機場附近。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["列車", "京成上野發", "日暮里發", "第 2·3 航廈到", "成田機場（第 1 航廈）到", "備註"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {toNaritaRows.map((row) => (
                    <tr key={row.train} style={row.conclusion ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.train}</td>
                      <td className={styles.tdPrice}>{row.ueno}</td>
                      <td>{row.nippori}</td>
                      <td className={styles.tdPrice}>{row.t23}</td>
                      <td>{row.t1}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {R06_ISO}</strong> ——{" "}
            <a href="https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/traffic/skyliner_timetable.php" target="_blank" rel="noopener noreferrer">京成 Skyliner 時刻表</a>
            （2026 年 11 月 21 日起的時刻）。表上 3、5、7 號是平日時刻，週末假日請查同一頁。
          </p>
          <ul className={styles.bodyList} style={{ marginTop: "1rem" }}>
            <li><strong>住上野、淺草、日暮里：</strong>搭 Skyliner，或不劃位的 Access 特急（京成上野 ¥1,280）。</li>
            <li><strong>住東京車站、新宿、澀谷：</strong>搭 N&apos;EX 不用換車；回程也從成田飛的話，N&apos;EX 東京來回車票 ¥5,200、14 天內有效（成田機場站領取）。</li>
            <li><strong>清晨班機或行李多：</strong>預約車從飯店直接出發，Airport Taxi 到成田依區域 ¥27,200～¥33,300（含過路費），05:59 以前加 {AT_NIGHT}。</li>
            <li><strong>從羽田起飛：</strong>京急品川到羽田約 11～14 分鐘；清晨接駁巴士與末班車請見下方「深夜落地或清晨起飛怎麼辦？」。</li>
          </ul>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }} data-placement="r06-to-narita">
            <a href={airportTaxiUrls.toNarita} className={styles.verdictBtn} target="_blank" rel={INBOUND_REL}>
              預約 Airport Taxi（到成田機場）→
            </a>
            <KlookLink href={nexRoundTripUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 訂 N&apos;EX 來回車票 →
            </KlookLink>
            <KlookLink href={skylinerUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 訂 Skyliner 車票 →
            </KlookLink>
          </div>
        </section>
        {/* Cheapest */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>最便宜</span>
          <h2 className={styles.sectionTitle}>成田機場到東京最便宜的方式是什麼？</h2>
          <p className={styles.bodyText}>
            <strong>京成本線特急，¥1,060</strong> 到京成上野（IC ¥1,052）。它是一般通勤用的特急，不是高級列車，
            所以雖然叫「特急」，但不需另外支付特急費，也不用劃位，直接上車即可。京成未公布這班列車的固定車程；除了行李空間之外，
            車程不固定是選擇它時唯一需要取捨的地方。
          </p>
          <ul className={styles.bodyList}>
            <li><strong>¥1,060——京成本線特急</strong>到京成上野，經京成成田與船橋。從機場出發，票價最低的電車就是這班。</li>
            <li><strong>¥1,280——京成 Access 特急</strong>到日暮里或京成上野（IC ¥1,267），走較快的成田 Sky Access 線。京成公布直通淺草 50 分鐘，並且不用換車繼續開往日本橋、新橋與品川。</li>
            <li><strong>¥2,580——京成 Skyliner</strong>，用京成自家優惠票是 ¥2,310。多付 ¥1,300 購買 Liner 券，就能享有對號座位、行李架，以及 41 分鐘的車程。</li>
            <li><strong>¥0——持 JR Pass 搭 N&apos;EX。</strong>連對號座位也包含在內，對持有周遊券的旅客來說，這是遙遙領先的最划算又舒適的選擇。</li>
          </ul>
          <p className={styles.bodyText}>
            各種交通方式的價格差異就是如此：¥1,060 買到最慢的車，¥2,580 買到最快的車，而如果您在乎錢、不在乎指定席，¥1,280 的
            Access 特急是大多數人該搭的那一班。車資於 {CHECKED} 查詢自京成；本線的數字是京成車站票價表上印的數字。
          </p>
        </section>

        {/* Which airport is closer */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>成田 vs 羽田</span>
          <h2 className={styles.sectionTitle}>東京哪一座機場離市區比較近？</h2>
          <p className={styles.bodyText}>
            <strong>羽田</strong>，而且差距很大，業者自家的數字就看得出有多大。京急公布
            <strong>羽田第 3 航廈到品川 11 分鐘、¥330</strong>；<strong>成田</strong>公布最快的電車是 Skyliner，
            <strong>到京成上野 41 分鐘、¥2,580</strong>，到東京車站最快的是 N&apos;EX，
            <strong>「最快 53 分鐘」、¥3,140</strong>。因此選擇在羽田降落，光是進城交通就能省下約半小時，每人約
            <strong>¥2,250</strong>。成田在市區以東約 60～70 公里；羽田在市區以南 15～20 公里——所以一個是長途移動，
            另一個只是市內搭電車。
          </p>
          <p className={styles.bodyText}>
            這在您還在選機票時很重要。如果成田的機票每人比羽田便宜不到約 ¥2,500，交通費就把省下的錢抵銷了——回程那天
            也是同樣的算法，因為從成田出發的清晨航班，比 Skyliner 首班車還早。數字查詢於 {CHECKED}。
          </p>
        </section>

        {/* N'EX Guide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>成田特快</span>
          <h2 className={styles.sectionTitle}>成田特快 N&apos;EX 怎麼搭？</h2>
          <p className={styles.bodyText}>
            它是 JR 東日本的全車指定席特急，從成田兩個航廈開往東京、品川、澀谷、新宿、池袋與橫濱——一班車、不用換車，
            一天中大部分時段每 30 分鐘一班。您需要乘車券與特急券兩張，下面的單一車資數字就是兩者合計。
          </p>
          <div className={styles.stepsList}>
            {nexGuidePoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={nexRoundTripUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看 N&apos;EX 來回車票 →
            </KlookLink>
          </div>
        </section>

        {/* Skyliner Guide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>京成 Skyliner</span>
          <h2 className={styles.sectionTitle}>京成 Skyliner 怎麼搭？</h2>
          <p className={styles.bodyText}>
            它是京成沿成田 Sky Access 線開往日暮里與京成上野的指定席特急——成田出發最快的電車，每小時 3 班，
            而且 JR Pass 不能搭。
          </p>
          <div className={styles.stepsList}>
            {skylinerPoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={skylinerUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看 Skyliner 車票 →
            </KlookLink>
          </div>
        </section>

        {/* Haneda to Shinjuku */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>羽田</span>
          <h2 className={styles.sectionTitle}>羽田機場到新宿怎麼走？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            京急自家估計<strong>從第 3 航廈 30 分鐘</strong>、第 1·2 航廈 33 分鐘，轉一次車；其中機場到品川這段 ¥330。
            不用轉車的選擇是<strong>利木津巴士到新宿與中野站點，¥1,400</strong>（兒童 ¥700），行李放車底。單軌電車路線
            ——13 分鐘到濱松町、¥520，再轉山手線——適合目的地是濱松町、新橋或東京車站，而不是新宿的人。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["目的地", "從第 3 航廈", "從第 1·2 航廈"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {keikyuTimeRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td className={styles.tdPrice}>{row.t3}</td>
                      <td>{row.t12}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            京急的預估車程，查詢於 {CHECKED}。不含轉乘時間，其中幾個目的地需要轉一次車。¥330（IC ¥327）是第 3 航廈到
            品川的車資；之後的車資依轉乘路線而定，用{" "}
            <Link href="/zh-tw/guides/transport/ic-cards-japan">IC 卡指南</Link>就能支付全部車資，不必操作售票機。
          </p>
        </section>

        {/* Limousine Bus */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>機場巴士</span>
          <h2 className={styles.sectionTitle}>機場利木津巴士比電車好嗎？</h2>
          <p className={styles.bodyText}>
            如果您比起車程，更在意行李搬運是否方便，搭巴士會更適合。每人可將兩件行李放入巴士下方的行李艙，直到您下車前都不用再碰，而且很多路線
            的終點是飯店門口，而不是車站大廳。尖峰時段巴士就比較不利，因為同樣會受到高速公路塞車影響。每座機場沒有單一
            車資——業者依路線定價。
          </p>
          <div className={styles.tableWrap} style={{ marginBottom: "1.25rem", marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["機場", "車程", "單程車資", "備註"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {busFareRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.stepsList}>
            {busPoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            每條路線的車資、行李限制與預約規則，都在我們的{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus">東京機場利木津巴士指南（英文）</Link>裡，
            讀的是同一批業者頁面。上方巴士車資查詢於 {CHECKED}。
            通關後找月台與巴士乘車處都要用到手機網路，網卡怎麼選請見{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan">日本eSIM推薦</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={naritaBusUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              成田利木津巴士（Klook）→
            </KlookLink>
            <KlookLink href={hanedaBusUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              羽田利木津巴士（Klook）→
            </KlookLink>
          </div>
        </section>

        {/* Families */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>家庭與團體</span>
          <h2 className={styles.sectionTitle}>帶小孩的家庭最適合哪一種東京機場交通？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            四個人的老實答案是<strong>成田搭利木津巴士</strong>、<strong>羽田搭電車</strong>——而不是包車，雖然大多數網頁
            都在暗示包車。把公布車資乘出來，四人從成田搭定額計程車到新宿是
            <strong>每人 ¥7,875～¥8,125 加過路費</strong>，搭巴士則是<strong>每人 ¥3,600</strong>、行李放車底；從羽田搭電車
            那一段是 <strong>¥330</strong>。四個人時，包車每人並不會比巴士便宜；它只是比計程車便宜，那是另一回事。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["選項", "計價路線", "四位大人合計", "每人", "有小孩時"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {familyRows.map((row) => (
                    <tr key={`${row.option}-${row.route}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.option}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.four}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.each}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.kids}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            每個數字都是上方各表的公布單程車資乘出來的——京成、JR 東日本、京急、東京單軌電車與利木津巴士，查詢於{" "}
            {CHECKED}；D 區計程車車資來自成田機場，查詢於 {CHECKED_TAXI}，過路費還要另加。業者沒有公布兒童票價的地方，
            表格直接註明，而不是把大人票價砍半。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            <strong>那門到門的接送車什麼時候真的勝出？</strong>依公布的數字，有四種情況，而且關鍵在「門口」而不是價格：
          </p>
          <ul className={styles.bodyList}>
            <li><strong>您在末班車之後落地。</strong>羽田是 00:08 之後；成田的 Skyliner 末班車平日 23:00、週末 22:40 從機場開出。在那之後，只有專車才能直接送您到指定地址，而不只是車站或站牌。</li>
            <li><strong>您的飯店不在巴士路線上。</strong>巴士每人 ¥3,600，但前提是停靠站就在飯店附近；否則還得另外支付計程車費。</li>
            <li><strong>行李多到雙手都拿不下。</strong>兩大兩小、四個行李箱加一台嬰兒車，在日暮里轉車會非常吃力，而 ¥1,280 的 Access 特急省下的錢，只要有人得扛著行李箱爬一次樓梯，就沒了。</li>
            <li><strong>您一行有 5 人以上。</strong>巴士與電車按座位計價、人數一多就線性增加；7 人座或 10 人座按車計價，所以每人分攤的金額會持續下降，車票則不會。</li>
          </ul>
          <p className={styles.bodyText}>
            要在出發前預訂，而不是到計程車排班區才叫車：預約接送的重點是司機會追蹤您的航班號碼，這在入境大廳是安排不了的。請拿您一行
            人數的報價和上表的「每人」欄比較——如果沒有比巴士便宜，就搭巴士。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={privateTransferUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              全員同車的專車接送 →
            </KlookLink>
            <KlookLink href={sharedTransferUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              共乘接送，按座位計價 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.82rem", color: "var(--text-muted)" }}>
            兩個商品都會在新分頁開啟 Klook，並於 {CHECKED} 確認仍在販售。本頁不列 Klook 價格——專車接送依區域與車型報價，
            單一數字對大多數訂單來說都會是錯的。
          </p>
        </section>

        {/* Booking */}
        <section className={styles.comparisonSection} id="prebuy">
          <span className={styles.sectionLabel}>預訂</span>
          <h2 className={styles.sectionTitle}>機場交通需要事先預訂嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            電車方面，事先預訂是為了享有較低的票價，而不是為了搶座位：兩家業者都賣比櫃台價便宜的旅客票，
            而且兩者都還是要到機場領取。真正需要提前安排的，是必須事先預約車輛的接送服務——旺季的巴士指定路線，或是電車收班後才落地的
            航班要用的車。以下整理各種票券的價格與領取方式。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["值得預購嗎？", "價格", "領取方式", "我們的看法"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {prebuyRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.collect}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.worth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            價格查詢於 {CHECKED}，來自京成（Skyliner 優惠票與 Skyliner ＋東京地鐵通票組合）、JR 東日本（N&apos;EX 東京
            來回車票）、東京單軌電車（山手線優惠票及其販售日）、利木津巴士（巴士＋地鐵通票組合）與京急（羽得票組合，
            業者表示羽田機場不販售）。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            <strong>付款前，請先確認以下三件事。</strong>第一，是電子票還是要兌換的憑證：Skyliner 與巴士都可以是直接掃描的
            QR code，而 N&apos;EX 來回車票必須帶護照到機場車站領取，長途飛行後還要再排一次隊。第二，取消期限——在第三方預訂平台上
            是依各商品而定，不是鐵路公司訂的，請確認您那天日期顯示的規定。第三，您幾點落地：23:40 抵達羽田，離末班車只剩
            28 分鐘（第 3 航廈 00:08 發車，依京急深夜時段資訊頁，查核日 2026年11月1日），事先買什麼票都改變不了這一點，唯一的例外是預約專車接送。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={skylinerUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              在 Klook 訂 Skyliner 車票 →
            </KlookLink>
            <KlookLink href={nexRoundTripUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 訂 N&apos;EX 來回車票 →
            </KlookLink>
            <KlookLink href={naritaBusUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              成田利木津巴士 →
            </KlookLink>
            <KlookLink href={hanedaBusUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              羽田利木津巴士 →
            </KlookLink>
            <KlookLink href={privateTransferUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              機場專車接送 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Klook 頁面會在新分頁中開啟。本頁不列 Klook 價格：Klook 價格依日期而變——
            請在結帳時確認您那天的現價與取消規定。如果您在市區的日子以地鐵為主，可以看看{" "}
            <KlookLink href={busSubwayComboUrl} target="_blank" rel={KLOOK_REL} style={{ color: "var(--text)", fontWeight: 600 }}>
              巴士＋東京地鐵通票組合
            </KlookLink>
            ；通票本身值不值得，請看我們的{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket">東京地鐵券指南</Link>。
          </p>
        </section>

        {/* Late night and pre-dawn */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>深夜與清晨</span>
          <h2 className={styles.sectionTitle}>深夜落地或清晨起飛怎麼辦？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            這是值得在出發前就決定的事，因為末班車和首班車之間有一段固定的空檔。羽田的末班車 <strong>00:08</strong> 從第 3 航廈開出、首班車
            <strong>05:26</strong>；這段時間唯一有固定班次的大眾運輸是深夜接駁巴士，只停少數指定站點。成田的 Skyliner
            末班車平日 <strong>23:00</strong>、週末 <strong>22:40</strong> 從機場開出，首班車 <strong>07:23</strong>。
            06:40 起飛的航班，代表您得在首班車都還沒開之前就到航廈。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "業者公布的內容", "資料來源"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {nightRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}，{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <ul className={styles.bodyList} style={{ marginTop: "1.25rem" }}>
            <li><strong>午夜前在羽田落地：</strong>搭電車。¥330 到品川，勝過本頁其他所有選項。</li>
            <li><strong>00:10 到大約 02:00 之間在羽田落地：</strong>如果接駁巴士有站點靠近您的飯店就搭它——東京、銀座、淺草或秋葉原 ¥1,900，新宿或池袋 ¥2,800。否則就用車。</li>
            <li><strong>02:00 到 05:26 之間在羽田落地：</strong>預約的車，或待在航廈。羽田機場航廈仍開放，但電車已停駛。</li>
            <li><strong>平日 23:00 以後、或週末 22:40 以後在成田落地：</strong>當天的 Skyliner 已經收班。先查您那條路線的巴士，如果飯店不在路線上就訂車——定額計程車未含過路費就從 ¥23,500 起跳。</li>
            <li><strong>07:00 前起飛：</strong>羽田從 05:26 往回推、市區首班巴士約 04:00 往回推，或住在機場附近。清晨接駁巴士 03:35 從池袋、04:00 從新宿高速巴士總站（Busta 新宿）發車。</li>
          </ul>
          <p className={styles.bodyText}>
            這些選項中只有專車才能直接送您到指定地址，而不只是車站或站牌，這正是為什麼凌晨 1 點搭專車值得多花這筆錢，下午 2 點則是浪費。請在出發前
            預訂——司機會追蹤您的航班號碼才是重點，這在入境大廳是安排不了的。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={privateTransferUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              專車接送，羽田或成田 →
            </KlookLink>
            <KlookLink href={sharedTransferUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              一、兩人適合的共乘接送 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.82rem", color: "var(--text-muted)" }}>
            兩個商品都於 {CHECKED} 在 Klook 確認仍在販售。價格依區域與車型而定，請在結帳時確認——也請確認取消期限，
            因為依航班號碼預約的車，是本頁唯一一個當晚無法改訂的東西。
          </p>
        </section>

        {/* Tips */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>小提醒</span>
          <h2 className={styles.sectionTitle}>落地前還該知道什麼？</h2>
          <div className={styles.stepsList}>
            {transferTips.map((tip, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{tip.title}</p>
                  <p className={styles.stepDesc}>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Where to stay for easy airport access */}
        <KlookStayAreas
          heading="住在哪裡，機場來回最輕鬆"
          intro="哪一種交通最好，與其說取決於機場，不如說取決於您住哪裡，因為只有少數區域有直達機場的電車。如果您還沒訂飯店，先從這幾區挑一間，抵達與離開都會簡單很多——搭清晨航班離開時尤其重要。"
          areas={stayAreas}
          mapPlace="tokyoStation"
        />

        {/* Klook: two things the transfer ticket does not cover */}
        <KlookTripPrep
          heading="機場票沒涵蓋的兩件事"
          intro="機場交通票券只負責到第一個車站，以下兩項可補足前後的行程："
          items={tripPrep}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "東京住宿區域指南（2026）：依路線與機場比較最佳區域（英文）" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "東京機場利木津巴士（2026）：成田與羽田的車資、時間與站點（英文）" },
            { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：去日本旅遊值得買嗎？" },
            { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京 3 天行程（2026）：要訂什麼、依什麼順序（英文）" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "東京 5 天行程（2026）：五天行程與每天要訂的票（英文）" },
            { href: "/zh-tw/guides/transport/osaka-airport-transfer", title: "關西機場到大阪市區交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
            { href: "/guides/transport/shinkansen-guide", title: "新幹線指南 2026：車票、周遊券與新手須知（英文）" },
            { href: "/guides/transport", title: "所有日本交通指南（英文）→" },
          ]}
        />
      </div>
    </>
  );
}
