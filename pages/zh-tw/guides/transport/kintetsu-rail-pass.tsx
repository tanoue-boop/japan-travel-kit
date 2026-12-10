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
import {
  iseFutamiBusTourOsaka,
  iseShrineOkageGuidedTour,
  jrKansaiAreaPass,
  kintetsuRailPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  naraHotels,
  osakaStayAreas,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese edition of /guides/transport/kintetsu-rail-pass, as of 2026-12-05 (task
// jtk-20261205-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, fare, date and source is the English page's (kintetsu.co.jp pass pages
// re-read 4 Dec 2026, AONIYOSHI fares 27 Nov 2026, fare tables 4 Nov 2026); nothing added and no
// first-hand claims.
// Title term: 近鐵電車周遊券 — Kintetsu's own Traditional Chinese pass page (kintetsu.co.jp/foreign/
// chinese-han/ticket/, title "近鐵電車周遊券（KINTETSU RAIL PASS）") and 12go's zh listing; the
// shorter 近鐵周遊券 also appears on that page and in Taiwan/Hong Kong results, so the description
// carries both. Station and bus names follow the same official pages (大阪難波, 近鐵奈良, 生駒山上,
// 奈良交通巴士, 鳥羽市 Kamome 巴士); train names stay Latin as Kintetsu writes them.
// Klook ad id: the spare list in data/klook-adids.json was empty on 5 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/kintetsu-rail-pass";
const TITLE = "近鐵電車周遊券 2026：1、2、5 日券價格與是否划算";
const H1 = "近鐵電車周遊券（KINTETSU RAIL PASS）2026：1、2、5 日券價格與是否划算";
const DESC =
  "近鐵周遊券價格：1 日券 ¥1,900、2 日券 ¥3,700、5 日券 ¥4,900、5 日券 plus ¥6,700。特急券另購，JR Pass 不能搭近鐵。整理哪些行程購買周遊券才划算。";

const CHECKED = dateLabel("2026-12-04", LOCALE);
const FARES_CHECKED = dateLabel("2026-11-04", LOCALE);
const KANSAI_CHECKED = dateLabel("2026-11-03", LOCALE);
const ISE_PASS_CHECKED = dateLabel("2026-11-28", LOCALE);
const LAST_CHECKED = "2026-12-04";
const AONI_CHECKED = dateLabel("2026-11-27", LOCALE);
const AONI_LAST_CHECKED = "2026-11-27";

const OFFICIAL_PASS_URL = "https://www.kintetsu.co.jp/foreign/english/ticket/";
const OFFICIAL_AONIYOSHI_URL = "https://www.kintetsu.co.jp/senden/aoniyoshi/";
const OFFICIAL_FARES_URL = "https://www.kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf";
const OFFICIAL_JRP_URL = "https://japanrailpass.net/en/use/conditions-for-use/";

const PASS_URL = klookFor(kintetsuRailPass.url, LOCALE);
const NARA_TOUR_URL = klookFor(kyotoNaraKiyomizuTour.url, LOCALE);
const KANSAI_PASS_URL = klookFor(jrKansaiAreaPass.url, LOCALE);
const ISE_TOUR_URL = klookFor(iseShrineOkageGuidedTour.url, LOCALE);
const ISE_BUS_URL = klookFor(iseFutamiBusTourOsaka.url, LOCALE);
const NAMBA_HOTELS_URL = klookFor(osakaStayAreas[1].url, LOCALE);
const NARA_HOTELS_URL = klookFor(naraHotels.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const ESIM_LABEL = "查看 Klook eSIM 價格 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 表 1：四種周遊券。第一列是結論。 */
const priceRows = [
  {
    pass: "結論",
    adult: "¥1,900–¥6,700",
    child: "成人半價",
    valid: "1、2 或 5 天",
    zone: "1 日券／2 日券：大阪、奈良、京都。5 日券／plus：近鐵全線，包含名古屋與伊勢志摩",
    express: "一律不含，需另購特急券",
    bus: "5 日券以外的 3 種可搭奈良交通巴士；伊勢志摩的巴士只限 plus",
  },
  {
    pass: "1 日券",
    adult: "¥1,900",
    child: "¥950",
    valid: "僅限使用當天",
    zone: "大阪難波–近鐵奈良、京都–筒井、長田–生駒、鳥居前–生駒山上",
    express: "另付：難波–奈良 ¥520；AONIYOSHI ¥520 + ¥210",
    bus: "奈良交通巴士：奈良公園、西之京、法隆寺",
  },
  {
    pass: "2 日券",
    adult: "¥3,700",
    child: "¥1,850",
    valid: "連續 2 天",
    zone: "大阪府、奈良縣、京都府內的近鐵全線",
    express: "另付：難波–京都 ¥920；AONIYOSHI ¥920 + ¥210",
    bus: "奈良交通巴士：上述區間加上飛鳥、室生、山之邊之道",
  },
  {
    pass: "5 日券",
    adult: "¥4,900",
    child: "¥2,450",
    valid: "連續 5 天",
    zone: "近鐵全線加伊賀鐵道，可到名古屋、伊勢與志摩",
    express: "另付：難波或名古屋–伊勢市一般座位 ¥1,340；HINOTORI 與 Shimakaze 的高級座位更貴",
    bus: "不含",
  },
  {
    pass: "5 日券 plus",
    adult: "¥6,700",
    child: "¥3,350",
    valid: "連續 5 天",
    zone: "近鐵全線加伊賀鐵道",
    express: "與 5 日券相同，一律另購",
    bus: "奈良交通巴士、三重交通巴士與鳥羽市 Kamome（海鷗）巴士的指定區間",
  },
];

/** 表 2：適用範圍。 */
const coverageRows = [
  {
    service: "結論",
    allowed: "只限近鐵列車",
    note: "在周遊券適用範圍內的普通車與急行不需另購車票。特急列車（AONIYOSHI、HINOTORI、Shimakaze 等）需另購特急券。不能搭 JR 列車、大阪地鐵與機場列車。",
  },
  {
    service: "近鐵普通車與急行",
    allowed: "✓ 適用範圍內",
    note: "近鐵說明急行（EXPRESS）與普通車（LOCAL）只憑周遊券或基本車資車票即可搭乘。適用範圍依周遊券種類而不同。",
  },
  {
    service: "特急列車",
    allowed: "✗ 另購車票",
    note: "近鐵說明僅憑周遊券不能搭乘特急。特急全車對號座，需另購特急券。周遊券涵蓋基本車資。",
  },
  {
    service: "觀光列車的特別座位",
    allowed: "✗ 另付費用",
    note: "Shimakaze、HINOTORI、Blue Symphony 與 AONIYOSHI 都屬於特急，規則相同，高級座位還要再加價。",
  },
  {
    service: "伊賀鐵道",
    allowed: "✓ 5 日券與 plus",
    note: "兩種 5 日券的頁面都有列出。請向站務人員出示個別票券（Mini Ticket）畫面，不要掃描。",
  },
  {
    service: "登山纜車（Cable Car）",
    allowed: "✓ 列明的區間",
    note: "近鐵的數位票券說明寫有向站務人員出示個別票券畫面搭乘登山纜車的方式。1 日券的範圍列有鳥居前–生駒山上。",
  },
  {
    service: "空中纜車（Ropeway）",
    allowed: "✗ 不能搭乘",
    note: "近鐵說明周遊券不能搭乘空中纜車，因此 5 日券 plus 雖可搭往御在所空中纜車的巴士，但周遊券不適用於空中纜車。",
  },
  {
    service: "巴士",
    allowed: "◐ 依票種而定",
    note: "1 日券與 2 日券：只有奈良交通巴士。5 日券：不含。5 日券 plus：奈良交通巴士、三重交通巴士與鳥羽市 Kamome 巴士。",
  },
  {
    service: "大阪地鐵、京都市營地下鐵與阪神",
    allowed: "✗ 不能搭乘",
    note: "直通列車駛出近鐵路線時，請在最後一個近鐵車站（長田、大阪難波或竹田）下車，或在上車站購買一般車票。",
  },
  {
    service: "JR 路線與關西機場列車",
    allowed: "✗ 不能搭乘",
    note: "這是近鐵的票券，兩種機場列車都不適用此周遊券。往返機場的交通請另外安排。",
  },
];

/** 表 3：成人車資，依近鐵票價表。 */
const fareRows = [
  { journey: "結論", basic: "周遊券涵蓋", express: "一律要付", total: "沒有周遊券時" },
  { journey: "大阪難波 → 近鐵奈良", basic: "¥680", express: "¥520", total: "¥1,200" },
  { journey: "京都 → 近鐵奈良", basic: "¥760", express: "¥520", total: "¥1,280" },
  { journey: "大阪難波 → 京都", basic: "¥1,140", express: "¥920", total: "¥2,060" },
  { journey: "大阪難波 → 伊勢市", basic: "¥2,170", express: "¥1,340", total: "¥3,510" },
  { journey: "大阪難波 → 賢島", basic: "¥2,770", express: "¥1,640", total: "¥4,410" },
  { journey: "京都 → 伊勢市", basic: "¥2,430", express: "¥1,640", total: "¥4,070" },
  { journey: "近鐵名古屋 → 伊勢市", basic: "¥1,740", express: "¥1,340", total: "¥3,080" },
  { journey: "近鐵名古屋 → 賢島", basic: "¥2,370", express: "¥1,640", total: "¥4,010" },
  { journey: "大阪難波 → 近鐵名古屋", basic: "¥2,860", express: "¥1,930", total: "¥4,790" },
];

/** 表 4：以基本車資計算是否划算，因為所有票種都不包含特急費用。 */
const worthRows = [
  {
    plan: "結論",
    sum: "單純來回一趟通常不划算；串連兩段行程通常划算",
    pass: "所有票種",
    verdict: "把基本車資加起來比較",
  },
  { plan: "大阪 ⇄ 奈良來回", sum: "¥680 × 2 = ¥1,360", pass: "1 日券 ¥1,900", verdict: "✗ 單獨購票省 ¥540" },
  { plan: "京都 ⇄ 奈良來回", sum: "¥760 × 2 = ¥1,520", pass: "1 日券 ¥1,900", verdict: "✗ 單獨購票省 ¥380" },
  {
    plan: "同一天大阪 → 奈良 → 京都 → 大阪",
    sum: "¥680 + ¥760 + ¥1,140 = ¥2,580",
    pass: "1 日券 ¥1,900",
    verdict: "✓ 省 ¥680",
  },
  {
    plan: "上述大阪、奈良、京都的環狀行程，隔天再從大阪來回奈良",
    sum: "¥2,580 + ¥1,360 = ¥3,940",
    pass: "2 日券 ¥3,700",
    verdict: "✓ 省 ¥240",
  },
  {
    plan: "京都 → 伊勢市，再從伊勢市 → 大阪難波",
    sum: "¥2,430 + ¥2,170 = ¥4,600",
    pass: "5 日券 ¥4,900",
    verdict: "✗ 單獨購票省 ¥300",
  },
  {
    plan: "京都 → 伊勢市 → 大阪難波，加上大阪 ⇄ 奈良來回",
    sum: "¥4,600 + ¥1,360 = ¥5,960",
    pass: "5 日券 ¥4,900",
    verdict: "✓ 省 ¥1,060",
  },
  { plan: "大阪 ⇄ 伊勢市來回", sum: "¥2,170 × 2 = ¥4,340", pass: "5 日券 ¥4,900", verdict: "✗ 單獨購票省 ¥560" },
  { plan: "大阪 ⇄ 賢島來回", sum: "¥2,770 × 2 = ¥5,540", pass: "5 日券 ¥4,900", verdict: "✓ 省 ¥640" },
  { plan: "名古屋 ⇄ 伊勢市來回", sum: "¥1,740 × 2 = ¥3,480", pass: "5 日券 ¥4,900", verdict: "✗ 單獨購票省 ¥1,420" },
  { plan: "名古屋 ⇄ 賢島來回", sum: "¥2,370 × 2 = ¥4,740", pass: "5 日券 ¥4,900", verdict: "✗ 單獨購票省 ¥160" },
  {
    plan: "大阪 → 伊勢市 → 名古屋，加上大阪 ⇄ 奈良來回",
    sum: "¥2,170 + ¥1,740 + ¥1,360 = ¥5,270",
    pass: "5 日券 ¥4,900",
    verdict: "✓ 省 ¥370",
  },
];

/** 表 5：去奈良選近鐵還是 JR。 */
const compareRows = [
  {
    item: "結論",
    kintetsu: "住難波、去奈良、伊勢或吉野",
    jr: "從關西機場入境，或行程以 JR 為主",
  },
  {
    item: "價格",
    kintetsu: "1 日券 ¥1,900，或從大阪難波單程 ¥680",
    jr: `1 日 ¥2,700 至 4 日 ¥6,700，${KANSAI_CHECKED}確認`,
  },
  {
    item: "奈良的車站",
    kintetsu: "近鐵奈良站，兩站中步行到奈良公園較近的一站",
    jr: "JR 奈良站，離公園稍遠",
  },
  {
    item: "從京都到奈良",
    kintetsu: "搭特急約 34 分鐘（需付周遊券不含的特急費用）",
    jr: "搭 JR 快速約 41 分鐘",
  },
  {
    item: "關西機場交通",
    kintetsu: "不適用",
    jr: "可搭 HARUKA",
  },
  {
    item: "奈良的巴士",
    kintetsu: "1 日券、2 日券與 5 日券 plus 可搭奈良交通巴士，5 日券不可",
    jr: "不能搭乘",
  },
  {
    item: "伊勢神宮",
    kintetsu: "5 日券（¥4,900）與 5 日券 plus 可到伊勢市、鳥羽與賢島",
    jr: `不在適用範圍內。JR 的伊勢、熊野、和歌山地區周遊券（Ise-Kumano-Wakayama Area Tourist Pass）5 天 ¥16,500，${ISE_PASS_CHECKED}確認`,
  },
  {
    item: "其他範圍",
    kintetsu: "5 日券可到伊勢、志摩與名古屋",
    jr: "神戶、姬路等 JR 西日本關西地區",
  },
];

/** 表 6：AONIYOSHI，成人，兩人共用雙人座席時每人金額。 */
const aoniyoshiRows = [
  { journey: "結論", basic: "周遊券涵蓋", express: "另付", special: "另付", withPass: "¥730–¥1,130" },
  { journey: "大阪難波 ⇄ 近鐵奈良", basic: "¥680", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "京都 ⇄ 近鐵奈良", basic: "¥760", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "大阪難波 ⇄ 京都", basic: "¥1,140", express: "¥920", special: "¥210", withPass: "¥1,130" },
];

const buySteps = [
  {
    title: "在網路上或透過海外旅行社購買",
    desc: `近鐵以數位票券形式在網路上 24 小時販售這張周遊券，也透過 Klook 等海外旅行社販售。一筆訂單最多 4 張。${FARES_CHECKED}確認。`,
  },
  {
    title: "不需要領取實體票",
    desc: "周遊券是顯示在手機上的動態 QR Code，不需要到售票櫃檯領取紙本車票。向近鐵購買的周遊券從憑證以瀏覽器開啟，Klook 的部落格則說明在 App 內啟用。若商品頁面另有說明，請依憑證上的指示操作。",
  },
  {
    title: "購買後 180 天內開始使用，並在使用當天啟用",
    desc: "近鐵說明周遊券須在購買後 180 天內開始使用。請在第一天點選 Activate Tickets。啟用後無法取消，啟用其中 1 張個別票券，其餘也會一併啟用。",
  },
  {
    title: "在驗票閘門掃描即時畫面",
    desc: "QR Code 每 5 分鐘更新，因此截圖無法使用，而且需要網路連線。請關閉瀏覽器的自動翻譯與深色模式。多人共用一支手機時，其他人先通過驗票閘門，持手機的人最後通過。",
  },
  {
    title: "另外購買特急券",
    desc: "可在近鐵網站、特急券售票櫃檯或售票機購買。可以只買特急券，基本車資由周遊券涵蓋。在網站購買的車票，請在同一網站變更。",
  },
  {
    title: "隨身攜帶護照",
    desc: "周遊券限以「短期滯在」身分入境的外國旅客使用，不可轉讓，近鐵也請旅客隨身攜帶護照以便出示。Klook 商品頁面註明持日本護照者與日本居民不能購買。",
  },
  {
    title: "付款前先確認退款規定",
    desc: "近鐵的使用條件寫明，在網路上或透過旅行社購買的周遊券不能在車站售票處退款，列車延誤也不退款。啟用後無法取消。透過 Klook 購買時，適用商品頁面上的取消規定。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "近鐵電車周遊券多少錢？",
    a: `12 歲以上成人：1 日券 ¥1,900、2 日券 ¥3,700、5 日券 ¥4,900、5 日券 plus ¥6,700。6 至 11 歲兒童為 ¥950、¥1,850、¥2,450、¥3,350，未滿 6 歲免費。4 種周遊券都不包含特急費用。${CHECKED}於 kintetsu.co.jp 確認。`,
  },
  {
    q: "去奈良和京都，買近鐵電車周遊券划算嗎？",
    a: "要來回超過一趟才划算。大阪難波–奈良來回 ¥1,360、京都–奈良來回 ¥1,520，都低於 1 日券的 ¥1,900。若同一天安排大阪、奈良、京都的環狀行程（基本車資 ¥2,580），可省 ¥680。以上只計基本車資，因為所有票種都不包含特急費用。",
  },
  {
    q: "JR Pass 可以搭近鐵嗎？",
    a: "不行。日本鐵路周遊券（JR Pass）是 JR 集團的票券，其使用條件寫明 JR 以外公司經營的路線需另付車資；列出的少數非 JR 區間中也沒有近鐵。JR關西地區鐵路周遊券同樣不能搭近鐵。持 JR Pass 的旅客可從京都改搭 JR 奈良線到 JR 奈良站。",
  },
  {
    q: "近鐵電車周遊券包含近鐵特急嗎？",
    a: "不包含。4 種周遊券都只包含基本車資，需另購特急券：一般座位大阪難波–奈良 ¥520、大阪難波–京都 ¥920、到伊勢市 ¥1,340。JR Pass 也都不能搭。觀光列車 AONIYOSHI 還需要特別車廂券：兩人共用雙人座席時，成人每人大阪難波或京都–近鐵奈良 ¥520 + ¥210 = ¥730，大阪難波–京都 ¥920 + ¥210 = ¥1,130。原則上週四以外每天行駛。",
  },
  {
    q: "去奈良和伊勢，該買近鐵電車周遊券還是 JR關西地區鐵路周遊券？",
    a: "去伊勢就選近鐵電車周遊券 5 日券或 5 日券 plus。JR關西地區鐵路周遊券到不了伊勢，近鐵的 1 日券與 2 日券也只限大阪、奈良、京都範圍。單純的名古屋–伊勢市來回基本車資 ¥3,480，大阪難波–伊勢市來回 ¥4,340，都低於 ¥4,900 的周遊券，所以要再去賢島或多安排一天行程才划算。到伊勢市的特急每趟另付 ¥1,340。",
  },
];

const tours = [
  withKlookLocale(kintetsuRailPass, LOCALE, {
    title: "近鐵電車周遊券（1 日、2 日、5 日、plus）",
    desc: "Klook 販售的數位周遊券，可搭大阪、奈良、京都、名古屋與三重的近鐵列車。特急需另外購買特急券",
  }),
  withKlookLocale(kyotoNaraKiyomizuTour, LOCALE, {
    title: "京都、奈良一日遊：清水寺、伏見稻荷與奈良公園",
    desc: "以寺廟與神社為主的同一天行程，可從大阪或京都出發",
  }),
  withKlookLocale(iseShrineOkageGuidedTour, LOCALE, {
    title: "伊勢神宮與托福橫丁導覽團",
    desc: "抵達伊勢後由導遊帶您參拜神宮、逛托福橫丁。前往伊勢用周遊券，抵達後參加當地導覽行程",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "近鐵電車周遊券" }];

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

export default function ZhTwKintetsuRailPassPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            可搭大阪、奈良、京都、名古屋與伊勢志摩近鐵列車的 4 種數位周遊券。以下整理各票種價格，並用車資計算哪些行程購買周遊券才划算。
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED}確認價格`, "近鐵官方數字", "是否划算的計算"].map((t) => (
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
                <p className={styles.verdictStatLabel}>1 日券／2 日券</p>
                <p className={styles.verdictStatValue}>¥1,900 / ¥3,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>5 日券／5 日券 plus</p>
                <p className={styles.verdictStatValue}>¥4,900 / ¥6,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>兒童（6–11 歲）</p>
                <p className={styles.verdictStatValue}>半價</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>特急</p>
                <p className={styles.verdictStatValue}>需另購特急券</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>近鐵電車周遊券</strong>（KINTETSU RAIL PASS）成人 <strong>1 日 ¥1,900</strong>、<strong>2 日 ¥3,700</strong>、<strong>5 日 ¥4,900</strong>、<strong>5 日券 plus ¥6,700</strong>（兒童 ¥950 至 ¥3,350），{CHECKED}於 kintetsu.co.jp 確認。特急券一律另購（大阪難波–奈良 ¥520），而且 <strong>JR Pass 不能搭近鐵</strong>，持 JR Pass 的旅客要付京都–近鐵奈良車資 ¥760，或搭 JR 到 JR 奈良站。
            </p>
            <p className={styles.verdictText}>
              1 日券與 2 日券可搭大阪、奈良、京都一帶的近鐵路線，兩種 5 日券可到名古屋與伊勢志摩。串連兩段行程才划算，例如同一天安排大阪、奈良、京都的行程（車資 ¥2,580）；若只在大阪與奈良之間來回（¥1,360）則不划算。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                在 Klook 查看近鐵電車周遊券 →
              </KlookLink>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                或參加奈良導覽一日遊 →
              </KlookLink>
              <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                {ESIM_LABEL}
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Next step: the localized counterpart of the English page's <NextStepCards set={...} />. */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>先準備 QR Code 周遊券需要的行動數據，再購買周遊券</h2>
          <p className={styles.bodyText}>周遊券是每 5 分鐘更新的動態 QR Code，通過驗票閘門時手機必須連上網路。</p>
          <div className={styles.sameDayGrid}>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>eSIM</span>
              <span className={styles.sameDayTitle}>{"Klook 日本 eSIM"}</span>
              <span className={styles.sameDayWhy}>驗票閘門不接受截圖，整趟旅程請保持行動數據開啟。</span>
              <span className={styles.sameDayCta}>查看 Klook eSIM 方案 →</span>
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>鐵路周遊券</span>
              <span className={styles.sameDayTitle}>{"近鐵電車周遊券（1、2 或 5 日）"}</span>
              <span className={styles.sameDayWhy}>1 日券與 2 日券可到大阪、奈良、京都；5 日券可到名古屋與伊勢志摩。</span>
              <span className={styles.sameDayCta}>查看近鐵電車周遊券 →</span>
            </KlookLink>
            <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>住宿</span>
              <span className={styles.sameDayTitle}>{"難波飯店"}</span>
              <span className={styles.sameDayWhy}>往奈良的近鐵列車從大阪難波發車。</span>
              <span className={styles.sameDayCta}>在 Klook 查看飯店 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            以上連結前往 Klook，Klook 支付的佣金不會增加您的費用。價格與可預訂名額以 Klook 為準，請在商品頁面選擇您的旅遊日期，確認價格與供應情況。
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>近鐵電車周遊券多少錢？</h2>
          <p className={styles.bodyText}>
            共有 4 種周遊券，主要差別在可搭乘的範圍。1 日券與 2 日券只限大阪、奈良、京都一帶，5 日券可到名古屋、伊勢與志摩。成人為 12 歲以上，兒童為 6 至 11 歲，未滿 6 歲免費。
          </p>
          <Table head={["票種", "成人", "兒童", "有效期間", "近鐵適用範圍", "特急與 AONIYOSHI", "巴士"]}>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.child}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.zone}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.bus}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            每種周遊券另附約 40 間（1 日券與 2 日券）或約 70 間（5 日券）設施的優惠，每間設施限用 1 次。特急費用為成人、一般座位金額，取自近鐵票價表。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{LAST_CHECKED}（價格）與 {AONI_LAST_CHECKED}（AONIYOSHI 費用）。
            <a href={OFFICIAL_PASS_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_PASS_URL}</a>、
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              購買近鐵電車周遊券（1、2 或 5 日）→
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>適用範圍</span>
          <h2 className={styles.sectionTitle}>近鐵電車周遊券可以搭哪些交通工具？</h2>
          <Table head={["交通工具", "可否使用", "說明"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            依近鐵的周遊券、使用條件、數位票券與 FAQ 頁面，{FARES_CHECKED}確認；價格與特急規則於{CHECKED}再次確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>特急</span>
          <h2 className={styles.sectionTitle}>近鐵特急包含在內嗎？</h2>
          <p className={styles.bodyText}>
            不包含。近鐵電車周遊券與 JR Pass 都不含近鐵特急，需另購特急券（大阪難波–奈良 ¥520、大阪難波–京都 ¥920、到伊勢市 ¥1,340）。近鐵說明僅憑周遊券不能搭乘特急，而且特急全車對號座。實際上周遊券涵蓋的是基本車資，再加上下方表格第三欄的特急費用。急行與普通車不需另付費用。所以每段行程要考慮的，是省下的時間值不值得付特急費用，而不是周遊券能不能搭。
          </p>
          <p className={styles.bodyText}>
            可以在網路上單獨購買特急券並選座，也可在車站售票櫃檯或售票機購買。網路購買的特急券可免費變更列車 3 次，其他特急券只能在發車前變更 1 次。退款只限列車發車前，並扣除手續費。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>AONIYOSHI</span>
          <h2 className={styles.sectionTitle}>近鐵電車周遊券可以搭 AONIYOSHI 嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            可以，但成人每人要另付 ¥730 至 ¥1,130。AONIYOSHI 是行駛於大阪難波、近鐵奈良與京都之間的觀光特急，周遊券涵蓋基本車資，另需購買特急券與特別車廂券。原則上週四以外每天行駛，近鐵不販售與其他特急連乘的特急券。
          </p>
          <Table head={["區間", "基本車資", "特急費用", "特別車廂費用", "持周遊券需另付"]}>
            {aoniyoshiRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.basic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.special}</td>
                <td className={styles.tdPrice}>{row.withPass}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            成人每人金額，適用於兩人共用雙人座席，或三至四人共用沙龍座席。兒童半價，¥10 以下進位。一人單獨使用雙人座席時，還要另買一張兒童特急券與特別車廂券。依近鐵 AONIYOSHI 頁面，{AONI_CHECKED}確認。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{AONI_LAST_CHECKED}。
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass 可以搭近鐵嗎？</h2>
          <p className={styles.bodyText}>
            不行。日本鐵路周遊券是 JR 集團的票券，其使用條件寫明 JR 以外公司經營的路線需另付車資；列出的少數非 JR 區間中也沒有近鐵。JR關西地區鐵路周遊券同樣不能搭近鐵。持有{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>
              JR Pass（英文）
            </Link>
            的旅客，可從京都改搭 JR 奈良線到 JR 奈良站，或付京都–近鐵奈良的近鐵車資 ¥760。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{LAST_CHECKED}。
            <a href={OFFICIAL_JRP_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_JRP_URL}</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>是否划算</span>
          <h2 className={styles.sectionTitle}>去奈良和京都，近鐵電車周遊券划算嗎？</h2>
          <p className={styles.bodyText}>
            要有串連兩段行程才划算：單純的大阪–奈良來回（¥1,360）或京都–奈良來回（¥1,520）都低於 1 日券的 ¥1,900，同一天安排大阪、奈良、京都的行程（¥2,580）則可省 ¥680。請把您每天的基本車資加起來比較。特急費用不論有沒有周遊券都要付，所以不列入計算。下表車資均為成人單程，取自近鐵票價表。兒童車資為成人車資的一半，¥10 以下進位。
          </p>
          <Table head={["區間（單程）", "基本車資", "特急費用", "合計"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice}>{row.basic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.total}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            依近鐵特急票價表，{FARES_CHECKED}與 2026 年 3 月 14 日起的票價表核對。大阪難波、京都與奈良的區間於{AONI_CHECKED}依近鐵 AONIYOSHI 票價表再次確認，沒有變動。特急費用為一般座位金額，高級座位更貴。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            最後確認：{AONI_LAST_CHECKED}（大阪、京都與奈良車資）與 2026-11-04（伊勢與名古屋車資）。
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>、
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_FARES_URL}</a>
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["您的行程", "基本車資", "周遊券", "結果"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
                  <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.pass}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>試算結果：</strong>單純來回一趟通常不划算，串連兩段行程通常划算。設施優惠與巴士可能改變結果，但本頁沒有確認巴士車資，所以沒有列入計算，<strong>5 日券 plus</strong> 也因此不在表中。它比 5 日券貴 ¥1,800，只有在伊勢、鳥羽與志摩多次搭巴士時才值得購買，請先查好搭巴士那幾天的車資。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看近鐵電車周遊券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>近鐵電車周遊券與 JR關西地區鐵路周遊券：去奈良和伊勢選哪一張？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            去伊勢選近鐵電車周遊券 5 日券（¥4,900）：JR關西地區鐵路周遊券到不了伊勢，而 JR 的{" "}
            <Link href="/guides/transport/ise-kumano-wakayama-area-pass" hrefLang="en" style={linkStyle}>
              伊勢、熊野、和歌山地區周遊券（英文）
            </Link>
            （¥16,500）是為繞行整個紀伊半島設計的。只去奈良一天的話兩張都不用買，買兩張單程票即可。需要周遊券時，再依住宿地點與入境機場選擇。住在難波選近鐵；從關西機場入境則選 JR，因為{" "}
            <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>
              JR關西地區鐵路周遊券
            </Link>
            包含 HARUKA。過去可同時搭近鐵、阪急與京阪的私鐵周遊卡{" "}
            <Link href="/guides/transport/kansai-thru-pass" hrefLang="en" style={linkStyle}>
              關西周遊卡（Kansai Thru Pass，英文）
            </Link>
            已停售，後繼票券為 KANSAI RAILWAY PASS LITE（2 天 ¥5,200）。
          </p>
          <Table head={["", "近鐵電車周遊券", "JR關西地區鐵路周遊券"]}>
            {compareRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.kintetsu}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.jr}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            京都–奈良的所需時間取自奈良官方旅遊指南，與{" "}
            <Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en" style={textLink}>
              日本初次旅遊行程（英文）
            </Link>
            使用的數字相同。抵達奈良後的半天與一天行程，請參考{" "}
            <Link href="/guides/attractions/nara-day-trip" hrefLang="en" style={textLink}>
              從京都或大阪出發的奈良一日遊（英文）
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看近鐵電車周遊券 →
            </KlookLink>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看 JR關西地區鐵路周遊券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>伊勢志摩</span>
          <h2 className={styles.sectionTitle}>近鐵電車周遊券可以去伊勢嗎？</h2>
          <p className={styles.bodyText}>
            可以，兩種 5 日券都適用；1 日券與 2 日券的範圍不包含伊勢。到伊勢市的基本車資，從大阪難波單程 ¥2,170，從近鐵名古屋 ¥1,740，若想搭乘較快的特急列車，須再付 ¥1,340。單純來回時 ¥4,900 的周遊券不划算，但一路搭到賢島，或從伊勢前往名古屋並加上一天奈良行程，就划算。
          </p>
          <p className={styles.bodyText}>
            不想自己安排行程的話，伊勢當地可參加導覽團，也可以改為參加巴士一日遊，不搭電車。請注意，下方的巴士一日遊以日語進行，提供翻譯機，最少 20 人成團。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ISE_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              伊勢導覽團 →
            </KlookLink>
            <KlookLink href={ISE_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              大阪出發伊勢巴士一日遊 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購買方式</span>
          <h2 className={styles.sectionTitle}>近鐵電車周遊券要去哪裡領取？</h2>
          <p className={styles.bodyText}>不需要領取。購買與使用的流程如下。</p>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看近鐵電車周遊券 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            驗票閘門讀取的是即時畫面，不接受截圖，所以使用這張周遊券特別需要行動數據。其他選擇請見{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={textLink}>
              日本網卡推薦
            </Link>
            的比較。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住宿</span>
          <h2 className={styles.sectionTitle}>使用近鐵電車周遊券，住哪裡最方便？</h2>
          <p className={styles.bodyText}>
            難波。往奈良的列車從大阪難波站發車，近鐵路線也在這裡與大阪地鐵相接。如果想一早去參觀寺廟，也可以在奈良住一晚。各區域比較請見{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              大阪住宿區域指南（英文）
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              難波飯店 →
            </KlookLink>
            <KlookLink href={NARA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              奈良飯店 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            三重縣近鐵沿線的兩座主題樂園：<Link href="/guides/attractions/shima-spain-village-tickets" hrefLang="en" style={linkStyle}>志摩西班牙村（英文）</Link>（搭近鐵到鵜方站再轉巴士）與 <Link href="/guides/attractions/nagashima-spa-land-tickets" hrefLang="en" style={linkStyle}>長島溫泉樂園（英文）</Link>。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            近鐵鳥羽站附近的 <Link href="/guides/attractions/toba-aquarium-tickets" hrefLang="en" style={linkStyle}>鳥羽水族館（英文）</Link>成人 ¥2,800，每天 9:30–17:00 開放。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            沿線的兩處門票：鳥羽站旁的 <Link href="/guides/attractions/mikimoto-pearl-island-tickets" hrefLang="en" style={linkStyle}>御木本珍珠島（英文）</Link>（¥1,650），以及上野市站附近的 <Link href="/guides/attractions/iga-ninja-museum-tickets" hrefLang="en" style={linkStyle}>伊賀流忍者博物館（英文）</Link>（¥1,000）。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="搭配周遊券一起預訂"
          intro="周遊券涵蓋鐵路交通，抵達後的觀光行程可參考以下商品。請在商品頁面查看您旅遊日期的最新價格。"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/nara-day-trip", title: "奈良一日遊（2026）（英文）" },
            { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較" },
            { href: "/guides/transport/kansai-thru-pass", title: "關西周遊卡 2026：已停售與替代票券（英文）" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪 2 天行程（英文）" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "大阪京都 3 天行程（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（英文）" },
            { href: "/zh-tw/guides/transport/hokuriku-arch-pass", title: "JR 北陸拱型鐵路周遊券 2026：¥35,000 價格與是否划算" },
            { href: "/guides/transport", title: "更多交通攻略（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>有串連兩段行程，周遊券就開始划算</h2>
            <p className={styles.ctaBannerDesc}>
              大阪、奈良、京都一天 ¥1,900，到伊勢與名古屋 5 天 ¥4,900。只來回奈良一趟的話，買兩張單程票即可。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看近鐵電車周遊券 →
              </KlookLink>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看奈良導覽一日遊 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
