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

// Simplified Chinese edition of /guides/transport/tokyo-wide-pass, as of 2026-12-02 (task
// jtk-20261202-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, fare, date and source is the English page's (jreast.co.jp pass page and
// terms, the 28 January 2026 press release, eki-net shinkansen tables, the 2026 fare-revision
// pamphlet, Fujikyu, Tokyo Monorail, Tobu as carried); nothing added and no first-hand claims.
// Title term (Singapore / Malaysia Google): JR东京广域周游券 — JR East's own Simplified Chinese
// page (jreast.co.jp/zh-CHS/multi/pass/tokyowidepass.html) and bring-you.info/zh-hans/
// jr-tokyo-wide-pass ("JR东京广域周游券攻略") write the pass this way.
// Klook ad id: the spare list in data/klook-adids.json was empty on 2 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/tokyo-wide-pass";
const TITLE = "JR东京广域周游券2026：¥16,000价格、线路图与是否划算";
const H1 = "JR东京广域周游券 2026：¥16,000 价格、适用范围线路图与是否划算？";
const DESC =
  "JR东京广域周游券价格为 3 天 ¥16,000，附适用范围线路图。河口湖 ¥8,400 + 轻井泽 ¥11,860 往返共 ¥20,260，两趟一日游就划算。";
/** R06: pass price and Fuji Excursion re-checked 6 Dec 2026, as on the English page. */
const R06 = dateLabel("2026-12-06", LOCALE);
const R06_ISO = "2026-12-06";
/** R02 (15 Dec 2026): pass page, terms and the English area map read on jreast.co.jp — same edge stations as the English page. */
const R02 = dateLabel("2026-12-15", LOCALE);
const R02_ISO = "2026-12-15";

/** 把官方线路图写成文字：各方向适用范围内的最后一站。 */
const edgeRows = [
  {
    dir: "结论",
    line: "从东京出发的所有方向",
    edge: "GALA汤泽、佐久平、大前、小渊泽、河口湖、那须盐原／黑矶、大津港、伊豆急下田",
    trips: "河口湖、轻井泽、日光、GALA汤泽、伊豆、水户和两个机场都在范围内；仙台、新潟、长野、京都不在范围内",
  },
  { dir: "西北", line: "上越新干线", edge: "GALA汤泽（仅冬春营业）、越后汤泽", trips: "GALA汤泽滑雪一日游；上毛高原也在范围内" },
  { dir: "西", line: "北陆新干线", edge: "佐久平（JR 小海线到小诸）", trips: "轻井泽（终点前一站）" },
  { dir: "西（群马）", line: "JR 吾妻线", edge: "大前", trips: "经长野原草津口去草津温泉——最后一段巴士不含" },
  { dir: "西（富士山）", line: "中央本线 + 富士急行", edge: "小渊泽（中央本线）；河口湖（富士急行）", trips: "河口湖与富士山景、甲府" },
  { dir: "北", line: "东北新干线 + 东北本线", edge: "那须盐原（新干线）；黑矶（普通线）", trips: "那须高原、宇都宫" },
  { dir: "北（日光）", line: "JR 日光线；JR·东武直通特急", edge: "日光（JR）；东武日光、鬼怒川温泉（东武）", trips: "日光东照宫、鬼怒川温泉" },
  { dir: "东北", line: "常磐线 + 水郡线", edge: "大津港（常磐线）；常陆大子（水郡线）", trips: "水户、日立" },
  { dir: "南", line: "东海道线·伊东线 + 伊豆急行", edge: "伊豆急下田", trips: "横滨、热海、伊东、伊豆海岸" },
  { dir: "机场", line: "N'EX（JR）与东京单轨电车", edge: "成田机场；羽田机场", trips: "抵达日或离境日也能用周游券" },
];

/** 周游券不能乘坐的列车与服务。依据 JR 东日本周游券页面和使用条件，2026 年 12 月 15 日核实。 */
const notCoveredRows = [
  {
    service: "结论",
    status: "✗ 另付费用",
    note: "东海道新干线、隼号与小町号、JR 巴士、地铁、市区公交车、合作线路以外的私铁，以及超出上表终点站的区间。",
  },
  { service: "东海道新干线（东京–名古屋–京都–大阪）", status: "✗ 不可用", note: "由另一家公司（JR 东海）运营，任何 JR 东日本周游券都不能乘坐。" },
  { service: "隼号与小町号（东北新干线）", status: "✗ 特急费另付", note: "使用条件明确排除。去那须盐原请乘山彦号或那须野号。" },
  { service: "绿色车厢、GranClass", status: "✗ 另付费用", note: "周游券仅限普通车厢；GranClass 不可使用。" },
  { service: "JR 巴士", status: "✗ 不可用", note: "使用条件中写明——去草津温泉的最后一段就属于这种情况。" },
  { service: "从东武车站始发或终到的特急（如浅草出发）", status: "✗ 不可用", note: "只有从 JR 线直通东武线的列车才算；出发站或到达站必须有一个是 JR 车站。" },
  { service: "富士山特急、富士山景观特急、富士登山电车的指定席", status: "✗ 座位费另付", note: "富士急行线路本身包含在内，但这些列车的座位费需另付。" },
  { service: "东京Metro、都营地铁、市区公交车", status: "✗ 不包含", note: "市内移动请准备交通卡。" },
  { service: "小田急（箱根）、京王、京成（Skyliner）、西武", status: "✗ 不包含", note: "包含的非 JR 线路只有富士急行、伊豆急行、东京单轨电车、临海线、上信电铁、New Shuttle 和 JR·东武直通区间。" },
];

const CHECKED = dateLabel("2026-10-30", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-10", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-10";
const MONORAIL_CHECKED = dateLabel("2026-10-25", LOCALE);
const TOBU_CHECKED = dateLabel("2026-10-19", LOCALE);
const FARE_CHECKED = dateLabel("2026-11-19", LOCALE);
const FARE_CHECKED_ISO = "2026-11-19";
const TODAY = dateLabel("2026-11-28", LOCALE);
const TODAY_ISO = "2026-11-28";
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
const ESIM_LABEL = "查看 Klook eSIM 价格 →";
const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const NIKKO_HERITAGE_URL = klookFor(nikkoWorldHeritageDayTour.url, LOCALE);
const KARUIZAWA_TOUR_URL = klookFor(karuizawaShinjukuDayTour.url, LOCALE);
const KAWAGUCHIKO_HOTELS_URL = klookFor(fujikawaguchikoHotels.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const h3Style = { fontSize: "1.15rem", marginTop: "1.5rem" } as const;

/** 路线表：各目的地的线路，以及不用周游券时的往返票价。 */
const destinationRows = [
  {
    dest: "推荐",
    line: "从河口湖、轻井泽、日光、越后汤泽／GALA汤泽这 4 个目的地中任选两处安排一日游",
    rt: "¥20,260 起",
    vs: "+¥4,260 以上——✓ 买周游券",
    note: "已确认票价的最便宜组合是河口湖 ¥8,400 + 轻井泽 ¥11,860，比 3 日周游券 ¥16,000 多 ¥4,260。只安排一趟往返行程，车费不到 ¥16,000，最贵的 GALA汤泽也只有 ¥14,260。",
  },
  {
    dest: "河口湖（富士山）",
    line: "富士回游，新宿 ⇄ 河口湖。JR 线路和富士急行线路均可使用周游券乘坐",
    rt: "¥8,400",
    vs: "−¥7,600——单独买票",
    note: "按富士急行票价单程 ¥4,200（¥2,580 + ¥1,620），最快 1 小时 53 分。没有自由席，请先预订指定席。",
  },
  {
    dest: "轻井泽",
    line: "北陆新干线，东京 ⇄ 轻井泽",
    rt: "¥11,860",
    vs: "−¥4,140——单独买票",
    note: "单程 ¥5,930：乘车券 ¥2,750 + 特急费 ¥3,180，指定席，平常期。",
  },
  {
    dest: "日光",
    line: "JR 与东武直通特急（日光号、鬼怒川号、SPACIA鬼怒川号），JR 新宿 ⇄ 东武日光",
    rt: "未查到官方票价",
    vs: `计入 JR 东日本 ${MODEL_ROUTE} 的示例`,
    note: "只能乘坐从 JR 线直通东武线的列车，从浅草出发的东武特急不能用周游券。由于未查到该路段的官方票价，日光只计入 JR 东日本的 GALA汤泽 + 日光示例。",
  },
  {
    dest: "越后汤泽",
    line: "上越新干线，东京 ⇄ 越后汤泽",
    rt: "¥13,400",
    vs: "−¥2,600——单独买票",
    note: "单程 ¥6,700：¥3,520 + ¥3,180。该站全年开放，位于 GALA汤泽的前一站。",
  },
  {
    dest: "GALA汤泽（滑雪）",
    line: "上越新干线，东京 ⇄ GALA汤泽",
    rt: "¥14,260",
    vs: "−¥1,740——单独买票",
    note: "单程 ¥7,130：¥3,850 + ¥3,280。GALA汤泽站仅在冬季和春季开放。",
  },
  {
    dest: "两趟：河口湖 + 轻井泽",
    line: "富士回游往返 + 北陆新干线往返",
    rt: "¥20,260",
    vs: "+¥4,260——买周游券",
    note: "超过 ¥16,000 的最便宜组合。",
  },
  {
    dest: "两趟：河口湖 + GALA汤泽",
    line: "富士回游往返 + 上越新干线往返（冬季）",
    rt: "¥22,660",
    vs: "+¥6,660——买周游券",
    note: "连续 3 天内安排一天富士山、一天滑雪。",
  },
  {
    dest: "两趟：GALA汤泽 + 日光",
    line: "JR 东日本官方公布的费用测算示例，指定席",
    rt: `约 ${MODEL_ROUTE}`,
    vs: "约 +¥5,500——买周游券",
    note: "JR 东日本为这张周游券公开的比较。",
  },
  {
    dest: "成田机场",
    line: "N'EX，成田机场 ⇄ 东京",
    rt: "¥5,200",
    vs: "−¥10,800——买 N'EX 往返票",
    note: "按 N'EX 往返票计算。买两张单程票的话，到东京站单程 ¥3,140。",
  },
  {
    dest: "羽田机场",
    line: "东京单轨电车，羽田 ⇄ 滨松町",
    rt: "¥1,040",
    vs: "−¥14,960",
    note: `单程 ¥520，13 分钟（东京单轨电车，${MONORAIL_CHECKED}核实）。`,
  },
];

/** 表 1：价格与购买资格。以 JR 东日本为准。 */
const priceRows = [
  {
    item: "成人（12 岁及以上）",
    value: ADULT,
    note: `自 2026 年 3 月 14 日起，由原来的 ¥15,000 上调。仍写 ¥15,000 的页面是旧信息。${PRICE_CHECKED}核实。`,
  },
  {
    item: "儿童（6～11 岁）",
    value: CHILD,
    note: "同一天由 ¥7,500 上调，正好是成人价格的一半。",
  },
  {
    item: "儿童（0～5 岁）",
    value: "不需要购票",
    note: "Klook 商品页写明，6 岁以下不单独占座即可免费；如果单独占座，需要购买儿童周游券。",
  },
  {
    item: "有效期",
    value: "连续 3 天",
    note: "从你选定的开始日期起连续 3 天，周游券在券面注明的连续 3 天内有效。即使其中一天未使用，当天仍计入有效期。",
  },
  {
    item: "购买资格",
    value: "外国护照持有人",
    note: "JR 东日本说明仅限持外国护照的旅客使用，不像全国版 JAPAN RAIL PASS 那样要求以“短期滞在”身份入境。",
  },
  {
    item: "需要出示",
    value: "护照原件",
    note: "购买和领取时都需要。JR 东日本说明复印件不可用，护照必须在使用周游券的整个期间内有效。",
  },
];

/** 表 2：周游券能坐和不能坐的线路。以 JR 东日本为准。 */
const coverageRows = [
  {
    service: "结论",
    allowed: "JR 东日本 + 合作线路",
    note: "线路图范围内的 JR 东日本列车（含新干线），以及富士急行、伊豆急行、东京单轨电车、临海线、上信电铁、New Shuttle 和开往日光的 JR·东武直通特急。不能乘坐的线路见下一张表。",
  },
  {
    service: "适用范围内的 JR 东日本线路",
    allowed: "✓ 指定席与自由席",
    note: "普通、快速、急行、特急列车（含新干线）的普通车厢均可乘坐，指定席不另收费。翼号、日光号、鬼怒川号、SPACIA 鬼怒川号为全车指定席，请先取得指定席券。",
  },
  {
    service: "到 GALA汤泽、佐久平、那须盐原的新干线",
    allowed: "✓ 包含",
    note: "上越新干线到 GALA汤泽，北陆新干线到佐久平（途经轻井泽），东北新干线到那须盐原——隼号和小町号除外。GALA汤泽站仅在冬春营业。",
  },
  {
    service: "富士急行全线（含河口湖）",
    allowed: "✓ 包含",
    note: "富士急行全线包含在内，所以可以用周游券乘富士回游往返新宿–河口湖。",
  },
  {
    service: "伊豆急行、东京单轨电车、临海线、上信电铁",
    allowed: "✓ 包含",
    note: "各公司全线，以及大宫至铁道博物馆之间的 New Shuttle。有了东京单轨电车，羽田机场也在周游券范围内。",
  },
  {
    service: "开往东武日光的 JR·东武直通特急",
    allowed: "✓ 指定席免费",
    note: "日光号、鬼怒川号、SPACIA 鬼怒川号直通列车。栗桥至下今市之间只能乘这些直通列车；从下今市起也可乘东武普通、快速列车到东武日光和鬼怒川温泉。",
  },
];

/** 表 3：只用运营方公布的票价计算。 */
const fareRows = [
  {
    journey: "推荐",
    fare: "两趟长途中最便宜的组合 ¥13,600",
    source: "下方各行合计",
    note: "N'EX 往返加一趟富士回游往返，比周游券少 ¥2,400。把 N'EX 换成轻井泽或 GALA汤泽往返，就超过 ¥16,000。",
  },
  {
    journey: "成田机场 ⇄ 东京站，N'EX 往返票",
    fare: "成人 ¥5,200，儿童 ¥2,600",
    source: `JR 东日本，${PRICE_CHECKED}核实`,
    note: "14 天内可乘坐普通车厢指定席去程一次、回程一次。分别购买往返新宿的两张单程车票，合计为 ¥6,660。",
  },
  {
    journey: "成田机场 → 东京，N'EX 单程",
    fare: "¥3,140",
    source: `JR 东日本，${CHECKED}核实`,
    note: "到品川、涩谷、新宿是 ¥3,330。N'EX 普通车厢所有座位都可以预订指定席。",
  },
  {
    journey: "新宿 ⇄ 河口湖，富士回游",
    fare: "单程 ¥4,200，往返 ¥8,400",
    source: `富士急行，${PRICE_CHECKED}核实`,
    note: "乘车券 ¥2,580 + 特急券 ¥1,620，最快 1 小时 53 分。每天有 4 班往返列车，没有自由席。",
  },
  {
    journey: "羽田机场 ⇄ 滨松町，东京单轨电车",
    fare: "单程成人 ¥520，儿童 ¥260",
    source: `东京单轨电车，${MONORAIL_CHECKED}核实`,
    note: "13 分钟，约每 5 分钟一班。金额不大，但可以用周游券乘坐，东京之行一般会坐两次。",
  },
  {
    journey: "JR 东日本的示例：东京 → GALA汤泽 → 大宫 → 东武日光 → 新宿，指定席",
    fare: `约 ${MODEL_ROUTE}`,
    source: `JR 东日本，${PRICE_CHECKED}核实`,
    note: "上越新干线往返 GALA汤泽，加日光特急往返。和 ¥16,000 的周游券相比，两天的交通费约可节省 ¥5,500。",
  },
];

/** 表 4：容易混淆的三种周游券。 */
const passRows = [
  {
    pass: "JR东京广域周游券",
    price: `成人 ${ADULT}，儿童 ${CHILD}`,
    valid: "连续 3 天",
    covers:
      "东京及关东地区的 JR 东日本线路，加上富士急行、伊豆急行、东京单轨电车、临海线、上信电铁全线以及 JR 与东武直通特急。不含东海道新干线。",
    pick: "住在东京，从河口湖、日光、轻井泽、伊豆、GALA汤泽中选两三处做一日游",
  },
  {
    pass: "JR EAST PASS",
    price: "5 天 ¥35,000，10 天 ¥50,000（儿童半价）",
    valid: "连续 5 天或 10 天",
    covers:
      "不只关东，而是 JR 东日本全线，加上东京单轨电车、青之森铁道（Aoimori Railway）、IGR岩手银河铁道、仙台机场铁道、三陆铁道、北越急行。",
    pick: "行程里有仙台、青森、新潟或长野时。价格是两倍多，适用范围则远不止两倍",
  },
  {
    pass: "JR EAST PASS（长野、新潟地区）",
    price: "已停售",
    valid: "—",
    covers:
      "已停售。JR 东日本于 2026 年 3 月 13 日停止销售长野、新潟地区和东北地区两种周游券，并整合为上述统一版本的 JR EAST PASS。",
    pick: "不适用。仍在为 2026 年旅行推荐它的页面是旧信息",
  },
  {
    pass: "JAPAN RAIL PASS（全国）",
    price: "网上 ¥50,000，海外代理商 ¥53,000（7 天，普通车厢）",
    valid: "连续 7、14 或 21 天",
    covers:
      "全国 JR 线路，包括 JR 东日本周游券都不能坐的东海道新干线，但仅凭 JR Pass 无法乘坐希望号和瑞穗号，需另付附加费。",
    pick: "只在行程离开东日本时。如果仅在东京周边旅行 3 天，票价是东京广域周游券的三倍多",
  },
];

/** 周游券划算与不划算的情况。 */
const worthRows = [
  {
    plan: "3 天里有一天河口湖、一天其他一日游，再加成田机场往返",
    verdict: "✓ 买",
    why: "N'EX 往返 ¥5,200、富士回游往返 ¥8,400，还没乘坐山手线，仅这两趟行程的车费就已达 ¥13,600，接近周游券的 ¥16,000。再安排一趟一日游，购买周游券就划算。",
  },
  {
    plan: "一天 GALA汤泽滑雪 + 一天日光",
    verdict: "✓ 买",
    why: `JR 东日本官方公布的示例正是这个组合，指定席约 ${MODEL_ROUTE}，周游券是 ${ADULT}。`,
  },
  {
    plan: "你持日本护照",
    verdict: "✗ 不符合资格",
    why: "JR 东日本只卖给持外国护照的旅客，购买和领取时都要出示护照原件。",
  },
];

/** 第 2 步：把 3 天的移动加起来，与 ¥16,000 的周游券比较。 */
const breakEvenRows = [
  {
    combo: "推荐：两趟一日游往返（河口湖、轻井泽、越后汤泽、GALA汤泽中任选）",
    total: "¥20,260 起",
    diff: "+¥4,260 起",
    verdict: "✓ 买周游券。只安排一趟一日游往返，车费不到 ¥16,000",
  },
  { combo: "一趟富士回游往返河口湖", total: "¥8,400", diff: "−¥7,600", verdict: "✗ 单独购票" },
  { combo: "只有 N'EX 往返（成田 ⇄ 东京）", total: "¥5,200", diff: "−¥10,800", verdict: "✗ 买 N'EX 往返票" },
  {
    combo: "N'EX 往返 + 富士回游往返",
    total: "¥13,600",
    diff: "−¥2,400",
    verdict: "车费尚未达到周游券票价。在连续 3 天内再安排一趟长途行程就划算",
  },
  { combo: "富士回游往返 + 轻井泽新干线往返", total: "¥20,260", diff: "+¥4,260", verdict: "✓ 买周游券" },
  { combo: "富士回游往返 + GALA汤泽新干线往返", total: "¥22,660", diff: "+¥6,660", verdict: "✓ 买周游券" },
  { combo: "JR 东日本示例：GALA汤泽 + 日光，指定席", total: `约 ${MODEL_ROUTE}`, diff: "约 +¥5,500", verdict: "✓ 买周游券" },
  {
    combo: "JR 东日本示例 + 富士回游往返（3 天全部用上）",
    total: "约 ¥29,900",
    diff: "约 +¥13,900",
    verdict: "✓ 买周游券",
  },
];

/** 3 天行程示例。只有运营方公布票价的区间才写金额。 */
const itineraryRows = [
  {
    pattern: "推荐",
    day1: "从东京出发跑一趟长途",
    day2: "第二趟长途",
    day3: "第三趟，或去机场",
    sum: "已确认票价的两趟往返就从 ¥20,260 起，比 ¥16,000 的周游券多 ¥4,260",
  },
  {
    pattern: "轻井泽、富士山及离境",
    day1: "乘北陆新干线往返轻井泽（¥11,860）",
    day2: "乘富士回游往返河口湖（¥8,400）",
    day3: "乘坐 N'EX 从东京前往成田机场（¥3,140），随后乘飞机离境",
    sum: "分开买共 ¥23,400，用周游券省 ¥7,400",
  },
  {
    pattern: "富士山、日光、机场",
    day1: "抵达成田，乘 N'EX 到东京（¥3,140）",
    day2: "乘富士回游往返河口湖（¥8,400）",
    day3: "乘日光特急直通东武日光往返",
    sum: "已核实路段的车费合计为 ¥11,540；日光往返车费须超过差额 ¥4,460，购买周游券才划算",
  },
  {
    pattern: "雪景与神社（冬季至春季）",
    day1: "乘上越新干线到 GALA汤泽滑雪",
    day2: "乘日光特急往返东武日光",
    day3: "乘富士回游往返河口湖（¥8,400）",
    sum: `加上 JR 东日本 GALA汤泽与日光示例的 ${MODEL_ROUTE}，约 ¥29,900，约省 ¥13,900`,
  },
  {
    pattern: "一天滑雪，两天东京",
    day1: "乘上越新干线往返 GALA汤泽（¥14,260）",
    day2: "乘地铁游东京",
    day3: "乘地铁游东京",
    sum: "¥14,260，比周游券少 ¥1,740，所以买新干线车票",
  },
];

/** 冬季：用周游券去滑雪。 */
const skiRows = [
  { plan: "推荐：GALA汤泽一天 + 轻井泽一天", train: "¥26,120", vs: "✓ +¥10,120，买周游券", lift: "在各滑雪场另行购买" },
  { plan: "仅安排一天 GALA汤泽滑雪行程", train: "¥14,260", vs: "✗ −¥1,740，买新干线车票", lift: "GALA ¥8,000（网上 ¥7,000）" },
  {
    plan: "只滑轻井泽王子大饭店滑雪场一天",
    train: "¥11,860",
    vs: "✗ −¥4,140，买新干线车票",
    lift: "2026 年 12 月 19 日起 ¥10,000（12 月 18 日前 ¥8,000），网上便宜 ¥500",
  },
  { plan: "GALA汤泽滑雪一天 + 河口湖一天", train: "¥22,660", vs: "✓ +¥6,660，买周游券", lift: "GALA ¥8,000（网上 ¥7,000）" },
  { plan: "轻井泽王子滑雪一天 + 河口湖一天", train: "¥20,260", vs: "✓ +¥4,260，买周游券", lift: "轻井泽王子旺季 ¥10,000" },
];

/** 备选方案：周游券不划算的行程，以及改买什么。 */
const planBRows = [
  {
    trip: "只去一天河口湖，没有其他长途",
    instead: "富士回游车票，单程 ¥4,200",
    why: `往返 ¥8,400，远低于 ${ADULT} 的周游券。富士急行，${PRICE_CHECKED}核实。如果这一天主要是看风景，巴士一日游也是一个选择。`,
  },
  {
    trip: "唯一的长途是机场往返",
    instead: "N'EX 往返票，¥5,200",
    why: `14 天内去程一次、回程一次，含指定席。JR 东日本，${PRICE_CHECKED}核实。`,
  },
  {
    trip: "唯一的一日游是日光",
    instead: "东武 NIKKO PASS ALL AREA，成人 ¥8,000",
    why: `东武铁道推出的、适用于浅草出发行程的周游券：4 天内可乘一次浅草至下今市往返，以及东武线和日光地区巴士，特急座位费另付。东武，${TOBU_CHECKED}核实。`,
  },
  {
    trip: "大部分时间都在东京市内",
    instead: "交通卡或东京地铁通票",
    why: "这张周游券不能用于乘坐东京Metro 和都营地铁，也不能坐市区公交车，对涩谷、浅草、银座这样的市内行程没有帮助。",
  },
  {
    trip: "行程里有京都或大阪",
    instead: "另买东海道新干线车票，或买全国版 JR Pass",
    why: "JR 东日本周游券都不能乘坐东海道新干线，有效区域也到不了关西。",
  },
  {
    trip: "一日游的日子不连续",
    instead: "每趟按区间单独购票",
    why: "有效期为连续 3 天，使用日期会印在周游券上。即使其中一天未使用，当天仍计入有效期。",
  },
];

const buySteps = [
  {
    title: "出发前在 JR 东日本网站或代理平台网上购买",
    desc: `JR 东日本在官方的 JR-EAST Train Reservation 网站上销售这张周游券，Klook 等代理平台以兑换券形式销售。无论通过哪种方式购买，都需要在日本领取实体周游券，实体票不会提前邮寄。${CHECKED}核实。`,
  },
  {
    title: "在日本凭护照领取",
    desc: "JR 东日本提供两种方式：带护照读取器的指定席售票机（请准备好护照的 IC 芯片资料页），或由工作人员核对资格并发券的 JR EAST Travel Service Center。Klook 商品页写明兑换地点为羽田和成田，抵达前请确认你的兑换券对应哪个柜台。",
  },
  {
    title: "选定 3 天后就按这 3 天用",
    desc: "有效期为连续 3 天，使用日期会印在周游券上。如果你在东京的日子被京都行程隔开，这张周游券就不适合你的行程，分别购买两趟一日游所需的车票，会比购买中间有一天未使用的周游券便宜。",
  },
  {
    title: "请在上车前完成座位预订，不要等到上车后再办理",
    desc: "普通车厢指定席已包含在内、不另收费，但 JR 东日本规定必须先取得指定席券，可以在指定席售票机、JR 售票处（绿色窗口，Midori-no-Madoguchi）或旅行服务中心办理。新干线和富士回游尤其要提前预订，富士回游完全没有自由席。",
  },
  {
    title: "地铁费用另外准备",
    desc: "这张周游券不能用于乘坐东京Metro 和都营地铁。市内移动请准备一张充好值的交通卡，可通过东京交通指南，确认酒店附近的车站属于哪家铁路或地铁运营商。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年 JR东京广域周游券多少钱？",
    a: "连续 3 天，12 岁及以上成人 ¥16,000，6～11 岁儿童 ¥8,000。JR 东日本自 2026 年 3 月 14 日起从 ¥15,000 和 ¥7,500 调整为现价，所以为 2026 年旅行写 ¥15,000 的页面是旧信息。0～5 岁儿童不单独占座就不需要购票。价格于 2026 年 12 月 15 日在 JR 东日本周游券页面再次核实。",
  },
  {
    q: "JR东京广域周游券是否划算？",
    a: "连续 3 天里有两趟长途一日游就划算，只有一趟就不划算。按 JR 东日本和富士急行的票价，从东京出发的往返是：乘富士回游到河口湖 ¥8,400，轻井泽 ¥11,860，越后汤泽 ¥13,400，GALA汤泽 ¥14,260（新干线电子票，指定席，平常期）。最便宜的组合河口湖 + 轻井泽是 ¥20,260，比 ¥16,000 的周游券多 ¥4,260；上述任一目的地的往返车费均不到 ¥16,000。周游券不能乘坐东京Metro、都营地铁和市区公交车，所以在东京市内度过的日子用不上。周游券价格和富士回游票价于 2026 年 12 月 6 日核实，新干线票价于 2026 年 11 月 28 日核实。",
  },
  {
    q: "JR东京广域周游券线路图包括哪些范围？",
    a: "东京周边的 JR 东日本线路，以及富士急行、伊豆急行、东京单轨电车、临海线、上信电铁全线。JR 东日本官方线路图上的终点站是 GALA汤泽（上越新干线）、轻井泽下一站佐久平（北陆新干线）、那须盐原（东北新干线）、大前（吾妻线）、小渊泽（中央本线）、河口湖（富士急行）、日光・东武日光・鬼怒川温泉、大津港（常磐线）和伊豆急下田。东海道新干线、隼号与小町号、JR 巴士、地铁和市区公交车不能使用。2026 年 12 月 15 日在 JR 东日本周游券页面、线路图和使用条件中核实。",
  },
  {
    q: "JR东京广域周游券能去成田机场或羽田机场吗？",
    a: "两个都能去。成田机场乘 N'EX（指定席不另收费），羽田机场乘合作线路东京单轨电车。去成田的京成 Skyliner 属于私铁，不包含在内。单独买票的话，N'EX 往返 ¥5,200，单轨电车单程 ¥520，只用于机场往返的话 ¥16,000 的周游券并不划算。适用范围于 2026 年 12 月 15 日在 JR 东日本线路图上核实。",
  },
  {
    q: "JR东京广域周游券能去轻井泽吗？",
    a: "能。北陆新干线可乘到轻井泽的下一站佐久平，普通车厢指定席不另收费。东京–轻井泽往返单买电子票为 ¥11,860（平常期），再加一趟一日游，例如河口湖 ¥8,400，合计 ¥20,260，比 ¥16,000 的周游券贵。从轻井泽出发的巴士（如去草津温泉）不包含在内。适用范围于 2026 年 12 月 15 日核实，票价于 2026 年 11 月 28 日核实。",
  },
];

const dayTripTours = [
  withKlookLocale(jrTokyoWidePass, LOCALE, {
    title: "JR东京广域周游券（连续 3 天）",
    desc: "Klook 销售的 JR 东日本关东周游券。商品页列出富士山、轻井泽、伊豆、GALA汤泽为可到达的地方，凭护照在羽田或成田兑换",
  }),
  withKlookLocale(kawaguchikoYamanakakoBusTour, LOCALE, {
    title: "东京出发河口湖、山中湖温泉巴士一日游",
    desc: "行程 9.5～11 小时的拼团巴士游，新仓山浅间公园、大石公园，加上山中湖游船或温泉",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "东京出发新干线轻井泽一日游",
    desc: "自由行形式，含北陆新干线往返，商品页推荐王子购物广场、旧轻井泽银座、轻井泽塔列辛和云场池",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "JR东京广域周游券" }];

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

export default function ZhCnTokyoWidePassPage({ updated }: { updated: PageUpdated }) {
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
            连续 3 天乘坐东京周边的 JR 东日本列车，河口湖、日光、轻井泽和 GALA汤泽都在周游券的适用范围内。本文整理了 JR 东日本的官方票价、周游券的适用范围，以及哪些往返行程使用周游券更划算。
          </p>
          <div className={styles.heroBadges}>
            {[`${R02}核实价格与线路图`, "JR 东日本官方票价", "是否划算的计算"].map((t) => (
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
            <span className={styles.verdictLabel}>快速回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人</p>
                <p className={styles.verdictStatValue}>{ADULT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>儿童（6～11 岁）</p>
                <p className={styles.verdictStatValue}>{CHILD}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>有效期</p>
                <p className={styles.verdictStatValue}>连续 3 天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>新干线</p>
                <p className={styles.verdictStatValue}>可以乘坐（东海道新干线除外）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR东京广域周游券</strong>成人 <strong>{ADULT}</strong>（6～11 岁儿童 {CHILD}），可在<strong>连续 3 天</strong>内乘坐东京周边的 JR 东日本列车（含新干线）。官方线路图的范围到上越新干线 <strong>GALA汤泽</strong>、北陆新干线 <strong>佐久平</strong>（轻井泽的下一站）、<strong>日光</strong>与鬼怒川温泉、富士急行 <strong>河口湖</strong>和 <strong>伊豆急下田</strong>，成田、羽田两个机场也包含在内（JR 东日本，{R02}核实）。任何一趟往返都回不了本——最贵的东京–GALA汤泽往返是 <strong>¥14,260</strong>——但任意两趟就够：河口湖（¥8,400）加轻井泽（¥11,860）是 <strong>¥20,260</strong>，比周游券多 ¥4,260。
            </p>
            <p className={styles.verdictText}>
              这张周游券不能用于乘坐东海道新干线、东京Metro 和市区公交车，仅限持外国护照的旅客购买，并须在日本凭该护照领取。本页介绍的是 3 天的关东周游券；如果计划安排 5 天或 10 天的东北、新潟或长野长途旅行，<Link href="/zh-cn/guides/transport/jr-east-pass" style={textLink}>JR东日本铁路周游券</Link>连续 5 天 ¥35,000，10 天 ¥50,000（JR 东日本，{EAST_PASS_CHECKED}核实）。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                东京出发河口湖一日游 →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看 JR东京广域周游券 →
              </KlookLink>
              <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                东京出发日光一日游 →
              </KlookLink>
              <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                {ESIM_LABEL}
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                只买 N&apos;EX 往返票 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Map + fare vs pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>路线与票价</span>
          <h2 className={styles.sectionTitle}>去哪些地方一日游，JR东京广域周游券才划算？</h2>
          <p className={styles.bodyText}>
            在连续 3 天内前往河口湖、轻井泽、日光、越后汤泽／GALA汤泽中的任意两处即可。最便宜的组合河口湖（¥8,400）加轻井泽（¥11,860）按区间单独购票是 ¥20,260，而 3 日周游券是 {ADULT}。只去其中一处，往返车费不到 {ADULT}。
          </p>
          <p className={styles.bodyText}>
            周游券区域从东京往西到河口湖，往北到日光，往西北到轻井泽和 GALA汤泽，往南到伊豆，并包括两个机场。下表列出根据各铁路运营商公布的票价计算，从东京出发、单独购票的成人往返车费。
          </p>
          <Table head={["目的地", "从东京出发的线路", "普通往返票价", `与 ${ADULT} 周游券的差额`, "详情"]}>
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
            最近核实日期：{R06_ISO}。依据：<a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a>（周游券价格，{R06}核实）、<a href={FUJIKYU_EXCURSION} target="_blank" rel="noopener noreferrer">fujikyu-railway.jp/fujikaiyuu/</a>（富士回游，{R06}核实）与<a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">eki-net 北陆新干线票价表</a>。新干线票价为{TODAY}读取的数据，是 JR 东日本新干线电子票平常期普通车厢指定席的价格（特急附加费在旺季增加 ¥200，淡季减少 ¥200），乘车券采用 2026 年 3 月 14 日票价调整后的金额。出处：<a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">eki-net 上越新干线票价表</a>、<a href={FARE_REVISION} target="_blank" rel="noopener noreferrer">JR 东日本 2026 年票价调整</a>与<a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 东日本周游券页面及区域图</a>。富士回游和 N&apos;EX 票价于{PRICE_CHECKED}核实。富士山、轻井泽或滑雪一日游的详细安排，请看<Link href="/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={textLink}>河口湖一日游</Link>、<Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={textLink}>轻井泽一日游（英文）</Link>和<Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>GALA汤泽滑雪一日游</Link>攻略。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>2026 年的变化。</strong>JR 东日本 2026 年 1 月 28 日的新闻稿（JNTO 在<a href="https://www.japan.travel/en/ca/news/certain-jr-passes-are-about-to-get-more-convenient/" target="_blank" rel="noopener noreferrer">“Certain JR Passes Are About to Get More Convenient!”</a>中做了整理）将这张周游券从 ¥15,000 上调为 {ADULT}，适用于 2026 年 3 月 14 日起使用的周游券（与购买日期无关），N&apos;EX 往返票也从 ¥5,000 调为 ¥5,200。文中提到 2026 年 4 月 1 日起可在带护照读取器的售票机领取，对象是全国版 JAPAN RAIL PASS；JR东京广域周游券此前已可在这些售票机领取。关于这张周游券的座位预订，没有写明任何变化。{R06}读取。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 购买 JR东京广域周游券 →
            </KlookLink>
          </div>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>同一天可以一起预订</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                周游券仅涵盖铁路交通。如果 3 天中有一天去河口湖或日光，参加一日游可一次预订当地巴士交通和景点行程；预订座位需要你一抵达就能上网。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
                <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  东京出发河口湖一日游 →
                </KlookLink>
                <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  东京出发日光一日游 →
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
          <h2 className={styles.sectionTitle}>预订周游券、周游券可乘的机场列车与住宿</h2>
          <div className={styles.sameDayGrid}>
            <KlookLink href={klookFor(jrTokyoWidePass.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>铁路周游券</span>
              <span className={styles.sameDayTitle}>{"JR东京广域周游券（连续 3 天）"}</span>
              <span className={styles.sameDayWhy}>连续 3 天乘坐关东地区的 JR 东日本与合作线路，凭护照在成田或羽田兑换。</span>
              <span className={styles.sameDayCta}>查看东京广域周游券 →</span>
            </KlookLink>
            <KlookLink href={klookFor(naritaExpressRoundTripUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>成田机场 ⇄ 东京</span>
              <span className={styles.sameDayTitle}>{"成田特快（N'EX）往返票"}</span>
              <span className={styles.sameDayWhy}>如果周游券的使用期间不是从抵达当天开始，机场往返可另外购买 N&apos;EX 往返票。</span>
              <span className={styles.sameDayCta}>查看 N&apos;EX 往返票 →</span>
            </KlookLink>
            <KlookLink href={klookFor(fujiHakoneDayTour.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>东京出发一日游</span>
              <span className={styles.sameDayTitle}>{"富士山五合目、箱根、芦之湖一日游"}</span>
              <span className={styles.sameDayWhy}>如果只想去富士山一天，巴士一日游可能比 3 天周游券划算，购买前请先比较。</span>
              <span className={styles.sameDayCta}>查看一日游 →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.tokyoStation, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>东京住宿</span>
              <span className={styles.sameDayTitle}>{"东京站与丸之内的酒店"}</span>
              <span className={styles.sameDayWhy}>新干线与大部分周游券行程都从东京站出发，住在这里，使用周游券的每一天都能少换乘一次。</span>
              <span className={styles.sameDayCta}>在 Klook 查看酒店 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            以下链接前往 Klook，Klook 支付的佣金不会增加你的费用。价格与可预订情况以 Klook 为准，请在商品页面选择你的出行日期，查看相关价格和预订情况。
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>JR东京广域周游券多少钱？</h2>
          <p className={styles.bodyText}>
            连续 3 天，成人 {ADULT}，6～11 岁儿童 {CHILD}（JR 东日本，{R02}核实）。你会看到其他金额，是因为价格调整：JR 东日本在推出新 JR EAST PASS 的同一轮调整中，于 <strong>2026 年 3 月 14 日</strong>上调了这张周游券的价格。
          </p>
          <Table head={["项目", "金额", "附带条件"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.value}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{R06_ISO}。依据：<a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a>。价格于{R06}在 JR 东日本周游券页面再次核实，有效期和购买资格于{CHECKED}核实；¥15,000 调整为 {ADULT} 出自 2026 年 1 月 28 日关于新设与调整周游券的新闻稿。6 岁以下的规定以 Klook 商品页为准。全国版周游券、2026 年 10 月涨价以及是否划算的计算，请看<Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>JR Pass 价格攻略（英文）</Link>。
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>适用范围</span>
          <h2 className={styles.sectionTitle}>JR东京广域周游券的适用范围是什么？（线路图）</h2>
          <p className={styles.bodyText}>
            关东地区的 JR 东日本列车（含新干线），以及富士急行、伊豆急行、东京单轨电车、临海线、上信电铁全线。在 JR 东日本官方线路图上，范围的终点是 GALA汤泽（上越新干线）、佐久平（北陆新干线）、那须盐原（东北新干线）、河口湖（富士急行）和伊豆急下田（伊豆急行），成田、羽田机场也在范围内（JR 东日本，{R02}核实）。
          </p>

          <h3 className={styles.sectionTitle} style={h3Style}>
            JR东京广域周游券线路图各方向到哪里？
          </h3>
          <p className={styles.bodyText}>
            官方线路图是图片，这里改写成文字：各方向适用范围内的最后一站，以及范围内的一日游目的地。
          </p>
          <Table head={["方向", "线路", "线路图上的终点站", "范围内的一日游"]}>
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
            最近核实日期：{R02_ISO}。依据：<a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 东日本 JR东京广域周游券页面与线路图</a>。终点站以英文版线路图标示为准；GALA汤泽站仅在冬春营业。
          </p>

          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "2 1 260px" }}>
              在 Klook 预订 JR东京广域周游券 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              N&apos;EX 往返（成田）→
            </KlookLink>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              京成 Skyliner（成田）→
            </KlookLink>
          </div>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>日光、轻井泽、河口湖：一日游与住宿</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                周游券只包含列车。一日游团能解决目的地的巴士交通；连续 3 天的话，在河口湖或日光住一晚，两个目的地可以共用一家酒店。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
                <KlookLink href={NIKKO_HERITAGE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  东京出发日光一日游 →
                </KlookLink>
                <KlookLink href={KARUIZAWA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  新宿出发轻井泽一日游 →
                </KlookLink>
                <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  东京出发河口湖一日游 →
                </KlookLink>
                <KlookLink href={KAWAGUCHIKO_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  在 Klook 看河口湖酒店 →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  {ESIM_LABEL}
                </KlookLink>
              </div>
              <Stay22Map address="Tobu-Nikko Station, Nikko, Japan" label="日光" locale={LOCALE} />
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={h3Style}>
            范围内包含哪些？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            线路图范围内 JR 东日本普通、快速、急行、特急列车（含新干线）普通车厢的指定席与自由席，以及富士急行、伊豆急行、东京临海高速铁道（临海线）、东京单轨电车、上信电铁<strong>全线</strong>和大宫至铁道博物馆之间的 New Shuttle。
          </p>
          <Table head={["线路与服务", "能否使用", "说明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{R02_ISO}。依据：<a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">JR东京广域周游券使用条件</a>和<a href={OFFICIAL} target="_blank" rel="noopener noreferrer">周游券页面</a>。使用条件注明为 2026 年 3 月时的信息。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>不可乘坐</span>
          <h2 className={styles.sectionTitle}>JR东京广域周游券不能坐哪些列车？</h2>
          <p className={styles.bodyText}>
            东海道新干线、隼号与小町号、JR 巴士、东京Metro与都营地铁、市区公交车，以及小田急、京王、京成、西武等私铁。东武特急只有从 JR 线直通运行的列车才能乘坐（JR 东日本使用条件，{R02}核实）。
          </p>
          <Table head={["列车与服务", "持周游券", "说明"]}>
            {notCoveredRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{R02_ISO}。依据：<a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">jreast.co.jp/multi/en/pass/tokyowidepass_terms.html</a>。周游券不包含的市内交通，请看<Link href="/zh-cn/guides/transport/tokyo-transportation" style={textLink}>东京交通指南</Link>和<Link href="/zh-cn/guides/transport/ic-cards-japan" hrefLang="en" style={textLink}>日本交通卡（英文）</Link>。
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>JR东京广域周游券是否划算？</h2>
          <p className={styles.bodyText}>
            3 天里有两趟一日游就划算：河口湖加轻井泽分开买是 ¥20,260，比周游券多 ¥4,260。要判断自己的行程是否适合购买周游券，只需将原本需要购买的车票费用相加。下面每个票价都是运营方公布的；轻井泽和 GALA汤泽的新干线往返在上面的路线表里。只有东京至日光没有写金额，由于未查到该路段的官方票价，改由最后一行 JR 东日本的示例计入。计算分两步：先查每段的票价，再计算 3 天的交通费总额。
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            第 1 步：不用周游券，每段要多少钱？
          </h3>
          <Table head={["区间", "一般票价", "出处", "详情"]}>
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
            <strong>判断是否划算的费用测算。</strong>抵达成田后花 ¥5,200 买 N&apos;EX 往返票，再用一天乘富士回游往返河口湖 ¥8,400，还没乘坐山手线，仅这两趟行程的车费就已达 <strong>¥13,600</strong>，接近周游券的 {ADULT}。如果从另一个机场离境，再加羽田单轨电车单程 ¥520，再安排一趟一日游，购买周游券就划算。所以有两趟近郊游的 3 天行程用周游券更省钱；如果 3 天都在东京市内活动，而周游券又不能用于乘坐地铁，则不划算。
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            第 2 步：3 天的交通费合计超过 {ADULT} 吗？
          </h3>
          <Table head={["3 天内的移动", "分开买", `与 ${ADULT} 周游券比较`, "建议"]}>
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
            最近核实日期：{FARE_CHECKED_ISO}。依据：<a href={NEX_TICKETS} target="_blank" rel="noopener noreferrer">JR 东日本 N&apos;EX 车票</a>、<a href={FUJIKYU} target="_blank" rel="noopener noreferrer">富士急行</a>与上面的 eki-net 新干线票价表。第 1 步的成人票价来自 JR 东日本和富士急行，{PRICE_CHECKED}核实；轻井泽和 GALA汤泽往返取自路线表，{FARE_CHECKED}核实。JR 东日本示例中的 GALA汤泽部分，就是<Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>东京出发 GALA汤泽一日游</Link>攻略里的滑雪日，那篇从滑雪场的角度做了同样的周游券计算。
          </p>
          <Table head={["你的行程", "判断", "原因"]}>
            {worthRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            有两件事不是公布票价，需要在商品页上确认，而不是在这里：一是<strong>取消与改期条件</strong>，因为你要指定连续 3 天，而滑雪季的日期最先售罄；二是兑换券上写的<strong>领取地点</strong>，羽田和成田的柜台与售票机营业时间不同，如果航班抵达时间较晚，可能要到第二天早上才能领取周游券，而不是抵达当天。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR东京广域周游券 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              对比 N&apos;EX 往返票 →
            </KlookLink>
          </div>
        </section>

        {/* Itinerary patterns */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程</span>
          <h2 className={styles.sectionTitle}>JR东京广域周游券 3 天行程怎么安排？</h2>
          <p className={styles.bodyText}>
            以东京为住宿地点，连续 3 天每天安排一趟长途行程。轻井泽、富士山及机场交通的车票分别购买，合计为 ¥23,400，所以周游券省 ¥7,400。只有日光往返没有写金额，由于未查到该路段的官方票价，请按你的日期在 JR 东日本的票价查询中确认。
          </p>
          <Table head={["行程", "第 1 天", "第 2 天", "第 3 天", "已确认票价区间与周游券比较"]}>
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
            最近核实日期：{FARE_CHECKED_ISO}。依据：<a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 东日本周游券页面</a>与<a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">eki-net 北陆新干线票价表</a>。N&apos;EX 单程、富士回游往返和 JR 东日本的 {MODEL_ROUTE} 示例都于{PRICE_CHECKED}核实；轻井泽和 GALA汤泽往返于{FARE_CHECKED}核实。把这 3 天放进 7 天行程，请看<Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en" style={textLink}>东京 7 天行程（英文）</Link>。GALA汤泽站仅在冬季和春季开放，富士回游没有自由席，请最晚于出发前一天完成座位预订。
          </p>
        </section>

        {/* Plan B */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>备选方案</span>
          <h2 className={styles.sectionTitle}>什么情况下 JR东京广域周游券不划算？</h2>
          <p className={styles.bodyText}>
            连续 3 天里长途不到两趟时，可以选择更便宜的交通方式完成相同行程。下面是这些情况，以及改买什么。
          </p>
          <Table head={["你的行程", "改买这个", "原因"]}>
            {planBRows.map((row) => (
              <tr key={row.trip}>
                <td className={styles.tdProvider}>{row.trip}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.instead}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{FARE_CHECKED_ISO}（周游券价格）与 {PRICE_CHECKED_ISO}（N&apos;EX、富士急行）。依据：<a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 东日本周游券页面</a>；东武价格于{TOBU_CHECKED}核实。各替代方案的详情：市内游用<Link href="/zh-cn/guides/attractions/tokyo-subway-ticket" style={textLink}>东京地铁通票</Link>，N&apos;EX 与其他机场交通看<Link href="/zh-cn/guides/transport/tokyo-airport-transfer" style={textLink}>成田机场到东京市区交通</Link>，其他地区周游券看<Link href="/guides/transport" hrefLang="en" style={textLink}>日本交通攻略（英文）</Link>。
          </p>
        </section>

        {/* Mt Fuji / Kawaguchiko */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>富士山</span>
          <h2 className={styles.sectionTitle}>东京广域周游券能去富士山和河口湖吗？</h2>
          <p className={styles.bodyText}>
            能，这也是多数人买它的最大理由。因为富士急行<strong>全线</strong>都包含在周游券内，<strong>富士回游</strong>从新宿直通富士急行线开到河口湖，不需要另外买票。富士急行公布的这段票价是单程 <strong>¥4,200</strong>（乘车券 ¥2,580 + 特急券 ¥1,620），最快 <strong>1 小时 53 分</strong>。{PRICE_CHECKED}核实。
          </p>
          <p className={styles.bodyText}>
            有两点要注意。富士回游<strong>每天有 4 班往返列车</strong>（部分季节加开 1 班），而且<strong>完全没有自由席</strong>，所以没有指定席券，即使有周游券也上不了车。去站台之前，请在售票机或售票处取得指定席券。另外，<strong>富士山特急、富士山景观特急（Fujisan View Express）和富士登山电车</strong>的指定席需在周游券之外另付费用。
          </p>
          <p className={styles.bodyText}>
            富士急乐园站在同一条富士急行线上，河口湖的前一站，因此，也可使用周游券乘车前往乐园门口。入园免费，游乐设施不包含在周游券内；按日期的一日通票和单项设施价格，请看<Link href="/zh-cn/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>富士急乐园门票</Link>攻略。
          </p>
          <p className={styles.bodyText}>
            上山的交通工具不在周游券适用范围内。从河口湖到斯巴鲁线五合目的巴士、富士山地区的观光巴士都不能用周游券。如果这一天的重点是风景而不是火车，从东京出发的巴士一日游往往比周游券加巴士票更省事。<Link href="/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>河口湖一日游攻略</Link>和<Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>富士山一日游攻略（英文）</Link>对两种方式做了比较。
          </p>
          <KlookLink
            href={KAWAGUCHIKO_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            在 Klook 比较河口湖一日游 →
          </KlookLink>
        </section>

        {/* Shinkansen */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新干线</span>
          <h2 className={styles.sectionTitle}>JR东京广域周游券能坐新干线吗？</h2>
          <p className={styles.bodyText}>
            能，可以乘坐有效区域内的 JR 东日本新干线普通车厢，指定席不另收费；东海道新干线以及隼号、小町号除外。搭乘新干线，可大幅扩大东京出发 3 天行程的旅行范围：乘北陆新干线可到<strong>轻井泽</strong>，乘上越新干线可到 <strong>GALA汤泽</strong>（JR 东日本说明该站仅在冬季和春季开放），乘东北新干线可往北到路线图边缘。
          </p>
          <p className={styles.bodyText}>
            <strong>东海道新干线</strong>完全不在这张周游券的适用范围内，因为不是 JR 东日本运营的。行程里有京都、大阪或名古屋的话，不管你手上是什么周游券，这一段都要另外买票。票价请看<Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>东京到京都新干线</Link>，车票种类请看<Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={linkStyle}>新干线攻略（英文）</Link>。<strong>绿色车厢和 GranClass</strong> 也不在周游券范围内，即使是周游券能坐的列车也要另付费用。
          </p>
          <p className={styles.bodyText}>
            以轻井泽为例，周游券和一日游的作用不同：周游券仅涵盖铁路交通，当天怎么玩由你安排；一日游把行程和交通一起订好。<Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>轻井泽一日游攻略（英文）</Link>两种方式都写了，<Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>日光一日游攻略（英文）</Link>则用同样的方式整理了 JR 东日本示例中的日光路线。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              新干线轻井泽一日游 →
            </KlookLink>
            <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              东京出发日光一日游 →
            </KlookLink>
          </div>
        </section>

        {/* Ski */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>滑雪</span>
          <h2 className={styles.sectionTitle}>能用 JR东京广域周游券从东京去滑雪吗？</h2>
          <p className={styles.bodyText}>
            能。安排两天滑雪行程，并使用周游券乘坐新干线：GALA汤泽（往返 ¥14,260）和轻井泽（往返 ¥11,860）的新干线票价合计 ¥26,120，比 {ADULT} 的周游券多 ¥10,120。只滑一天不够，缆车票一律另付。
          </p>
          <Table head={["3 天内的冬季行程", "火车单独购票", `与 ${ADULT} 周游券比较`, "缆车票（成人，1 天，现场）"]}>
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
            最近核实日期：{TODAY_ISO}。依据：<a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">eki-net 上越新干线票价表</a>与<a href={PRINCE_LIFT} target="_blank" rel="noopener noreferrer">轻井泽王子大饭店滑雪场缆车票价</a>。轻井泽王子就在轻井泽站旁边；各时段价格见<Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={textLink}>轻井泽王子缆车票攻略（英文）</Link>，GALA汤泽官方的 2026-27 价格见<Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>东京出发 GALA汤泽一日游</Link>攻略。
          </p>
          <p className={styles.bodyText}>
            具体到 GALA汤泽：从东京出发的上越新干线可以用周游券乘坐，这趟往返按平常期新干线电子票是 <strong>¥14,260</strong>（{FARE_CHECKED}核实）。单这一趟比 {ADULT} 的周游券少 ¥1,740，所以只有在连续 3 天内再去河口湖、轻井泽或日光其中一处时，周游券才划算。GALA汤泽站仅在冬季和春季开放，缆车票、装备租赁和教学都另付；包含 GALA汤泽官方 2026-27 雪季票价的滑雪一日游安排，请看<Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>GALA汤泽滑雪一日游攻略</Link>。滑雪季请在领取周游券后马上取得新干线指定席券。
          </p>
          <KlookLink
            href={GALA_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            在 Klook 比较 GALA汤泽滑雪一日游 →
          </KlookLink>{" "}
          <KlookLink
            href={PRINCE_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            在 Klook 查看轻井泽王子缆车票 →
          </KlookLink>
        </section>

        {/* Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>JR东京广域周游券和 JR Pass 比，该买哪个？</h2>
          <p className={styles.bodyText}>
            行程只在东京周边，就买 3 天 {ADULT} 的 JR东京广域周游券；7 天的 JAPAN RAIL PASS 网上购买 ¥50,000，只有路线包含京都或大阪时才划算，因为东海道新干线从不在 JR 东日本的周游券范围内。要去仙台、青森、新潟或长野并用 5 天或 10 天，则介于两者之间的 JR EAST PASS（¥35,000／¥50,000）更合适。
          </p>
          <Table head={["周游券", "价格（成人）", "有效期", "适用范围", "适合谁"]}>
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
            最近核实日期：{FARE_CHECKED_ISO}（东京广域周游券）。依据：<a href={JR_EAST_PASSES} target="_blank" rel="noopener noreferrer">JR 东日本周游券</a>与<a href={JRP} target="_blank" rel="noopener noreferrer">japanrailpass.net</a>。JR 东日本的金额于{CHECKED}从其周游券页面和 2026 年 1 月 28 日新闻稿核实；JAPAN RAIL PASS 价格于同一天从 japanrailpass.net 核实，7 天普通车厢网上购买 ¥50,000，通过海外代理商 ¥53,000（14 天 ¥80,000／¥84,000，21 天 ¥100,000／¥105,000）。最容易弄错的是第三行：<strong>JR EAST PASS（长野、新潟地区）</strong>和东北地区周游券都已于 2026 年 3 月 13 日停售，如果有攻略仍推荐在今年冬季使用这两款周游券，那么其中介绍的产品已经无法购买。全国版是否划算请看<Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>JR Pass 攻略（英文）</Link>，过了轻井泽的北陆路线请看<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={textLink}>东京到金泽（英文）</Link>。
          </p>
        </section>

        {/* Buying */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购买</span>
          <h2 className={styles.sectionTitle}>JR东京广域周游券在哪里买？</h2>
          <p className={styles.bodyText}>
            在 JR 东日本的 JR-EAST Train Reservation 网站购买周游券，或通过 Klook 购买兑换券，然后在日本凭外国护照原件领取周游券。仅凭搜索结果无法确认兑换券的兑换地点和改期条件，指定 3 天之前，请在商品页上把这两点都确认好。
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
            付款前有一个购买资格的细节值得在商品页上确认，因为两个销售方的说法不同。<strong>JR 东日本</strong>只要求外国护照，没有“短期滞在”入境的条件；<strong>Klook 商品页</strong>写明日本护照持有人和日本永久居留者不符合资格。如果你持外国护照住在日本，这个差别决定了你该从代理平台买还是直接向 JR 东日本买：发券柜台会按各自销售方的规定办理。{CHECKED}核实。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR东京广域周游券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            推荐 eSIM 是出于旅行中的实际上网需求：无论是预订座位、使用 JR-EAST Train Reservation 网站，还是出示兑换券，都需要你在抵达时就能使用手机上网。<Link href="/zh-cn/guides/esim/best-esim-japan" style={textLink}>日本 eSIM 推荐</Link>按核实过的价格比较了其他选择。
          </p>
        </section>

        {/* Same-trip bookings */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>一起预订</span>
          <h2 className={styles.sectionTitle}>同一趟旅行还应该订什么？</h2>
          <p className={styles.bodyText}>
            周游券仅涵盖铁路交通。目的地那一天的安排，以及周游券 3 天不包含的机场交通，都要另外预订；去河口湖或日光的那天，一日游有时比周游券加当地巴士更省事。价格随季节变化，请在商品页面选择你的出行日期，查看相关价格和预订情况。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              东京出发河口湖一日游 →
            </KlookLink>
            <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              东京出发日光一日游 →
            </KlookLink>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              GALA汤泽滑雪一日游 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              成田特快（N&apos;EX）往返票 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="预订座位和出示周游券兑换券，抵达时都需要能上网。" />

        {/* Seat reservations */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预订座位</span>
          <h2 className={styles.sectionTitle}>东京广域周游券可以预订座位吗？</h2>
          <p className={styles.bodyText}>
            可以，普通车厢指定席包含在周游券内，不另收费。关键在于手续：JR 东日本规定<strong>上车前必须先取得指定席券</strong>，可以在指定席售票机、JR 售票处（绿色窗口，Midori-no-Madoguchi）或旅行服务中心办理，不能上车后找列车员处理。
          </p>
          <p className={styles.bodyText}>
            最需要注意的是没有自由席的<strong>富士回游</strong>，以及<strong>滑雪季的上越新干线</strong>，那时开往 GALA汤泽的列车挤满了带着滑雪板的一日游旅客。直通东武日光的特急<strong>日光号、鬼怒川号和 SPACIA鬼怒川号</strong>用这张周游券也要坐指定席，而且 JR 东日本写明只限从 JR 线直通运行的列车：从东武车站始发的特急完全不能用周游券。
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            想在汤泽滑雪，可以看<Link href="/guides/attractions/ishiuchi-maruyama-lift-ticket" hrefLang="en" style={linkStyle}>石打丸山（英文）</Link>（现场 1 天 ¥8,500）、<Link href="/guides/attractions/kandatsu-lift-ticket" hrefLang="en" style={linkStyle}>神立（英文）</Link>（平日 ¥5,800）和<Link href="/guides/attractions/maiko-lift-ticket" hrefLang="en" style={linkStyle}>舞子（英文）</Link>（¥7,300），均为 2026-27 雪季成人价格。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="JR东京广域周游券常见问题" />

        <KlookTourPicks
          heading="可搭配这张周游券安排的一日游行程"
          intro="周游券涵盖铁路交通，以下产品则提供抵达目的地后的一日游行程；有时巴士一日游明显比铁路周游券更合适。请打开商品页查看你所选日期的当前价格。"
          tours={dayTripTours}
        />

        <Related
          items={[
            { href: "/zh-cn/guides/transport/jr-east-pass", title: "JR东日本铁路周游券 2026：5 天 ¥35,000，东北与长野新潟地区是否划算" },
            { href: "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "东京到GALA汤泽 2026-27：新干线时间・票价・开放日" },
            { href: "/guides/transport/jr-pass-guide", title: "JR Pass 攻略 2026：价格、是否划算与购买方式（英文）" },
            { href: "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "河口湖一日游 2026：东京到河口湖怎么去，巴士、富士回游还是跟团" },
            { href: "/guides/attractions/nikko-day-trip", title: "东京出发日光一日游（2026）：交通、费用与要不要跟团（英文）" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "东京出发轻井泽一日游（2026）：新干线时间与跟团比较（英文）" },
            { href: "/zh-cn/guides/transport/tokyo-transportation", title: "东京交通攻略 2026：地铁、JR、交通卡与东京地铁通票，每天交通费比较" },
            { href: "/zh-cn/guides/transport/tokyo-airport-transfer", title: "成田机场到东京市区交通（2026）：Skyliner、N'EX 与利木津巴士比较" },
            { href: "/zh-cn/guides/attractions/hakone-free-pass", title: "箱根周游券 2026：新宿出发价格与是否划算" },
            { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起" },
            { href: "/guides/transport", title: "更多日本交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>3 天走遍关东</h2>
            <p className={styles.ctaBannerDesc}>
              {ADULT} 可连续 3 天乘坐 JR 东日本列车，包括去河口湖的富士回游和去轻井泽的新干线。如果只安排了一趟一日游，就只买那一趟的车票。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 JR东京广域周游券 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 N&apos;EX 往返票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
