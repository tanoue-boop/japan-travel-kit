import JwCouponNote from "../../../../components/JwCouponNote";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import KlookLink from "../../../../components/KlookLink";
import { EsimCtaTop } from "../../../../components/EsimCta";
import EsimVerdictBox from "../../../../components/EsimVerdictBox";
import styles from "../../../../styles/BestEsimJapan.module.css";
import tools from "../../../../styles/Tools.module.css";
import blocks from "../../../../styles/EsimBuyBlocks.module.css";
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
  type RelatedItem,
} from "../../../../components/IntlChrome";
import {
  cheapestCovering,
  cheapestPlan,
  cheapestUnlimited,
  formatUsd,
  getProvider,
  latestCheckedAt,
  plansFor,
  type EsimPlan,
} from "../../../../lib/esim-prices";
import { esimLink } from "../../../../lib/esim-specs";
import { ESIM_PLACEMENT, pageTag } from "../../../../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../../../../lib/simbye";
import { klookEsim } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import { verdictPrices } from "../../../../lib/esim-verdict";
import { esimProductJsonLd } from "../../../../lib/esim-picks";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { JW_ESIM_PLANS_URL, JW_ESIM_RECHECKED, JW_ESIM_SRC, JW_REL, jwEsim5g } from "../../../../lib/japan-wireless";

/**
 * Traditional Chinese edition of /guides/esim/sakura-mobile-review (task jtk-20261211-TR01).
 * Mirrors the English page section for section — the four opening answers, the plan table, the
 * five comparison tables, the five-step setup, pros and cons, the Klook / Simbye / Airalo
 * comparison, the verdict and the five FAQ — with the same yen figures, the same Sakura Mobile
 * links and the same check dates (PLANS_CHECKED, TRUSTPILOT_CHECKED, ...). USD figures come from
 * data/esim-prices.json exactly as on the English page. Nothing here the English page does not say.
 *
 * Title: "Sakura Mobile 評價" — Taiwanese and Hong Kong results write the brand in Latin letters
 * (Trustpilot, tokyocheapo.com zh_hk; Google TW/HK search, 11 Dec 2026), with 評價 as the review word.
 */

const ROUTE = "/zh-tw/guides/esim/sakura-mobile-review";
const LOCALE = "zh-tw" as const;

// The English page's check dates, as ISO, shown in Traditional Chinese.
const OFFICIAL_CHECKED = dateLabel("2026-10-25", LOCALE);
const YEN_PRICES_CHECKED = dateLabel("2026-11-09", LOCALE);
const TRUSTPILOT_CHECKED = dateLabel("2026-11-11", LOCALE);
const CTR_CHECKED_ISO = "2026-11-27";
const PLANS_CHECKED = dateLabel("2026-11-18", LOCALE);
const PLANS_CHECKED_ISO = "2026-11-18";
const OPENING_CHECKED_ISO = "2026-12-12";
const VERDICT_CHECKED = dateLabel("2026-11-27", LOCALE);
const HOTSPOT_CHECKED_ISO = "2026-11-11";
// Task jtk-20261212-R01: the same figures the English page re-read on sakuramobile.jp
// (/travel/esim/, /travel/sim/, /about-us/) on this date, and Japan Wireless from lib/japan-wireless.
const R01_CHECKED_ISO = "2026-12-12";
const SAKURA_7 = { cap: "¥4,620", unlimited: "¥5,775", voice: "¥10,340" };
const SAKURA_14 = { cap: "¥6,930", unlimited: "¥9,240", voice: "¥14,575" };
const JW_7 = jwEsim5g(7);
const JW_14 = jwEsim5g(14);
const yen = (n: number | undefined) => (n ? `¥${n.toLocaleString("en-US")}` : "—");

const SAKURA_ESIM_URL = "https://www.sakuramobile.jp/travel/esim/";
const TRUSTPILOT_URL = "https://www.trustpilot.com/review/sakuramobile.jp";
const SAKURA_AFFILIATE = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const SAKURA_MONTHLY_PRICE_URL = "https://www.sakuramobile.jp/monthly/price/";
const SAKURA_SIM_URL = "https://www.sakuramobile.jp/travel/sim/";
const SAKURA_WIFI_URL = "https://www.sakuramobile.jp/travel/wifi/";
const SAKURA_VOICE_URL = "https://www.sakuramobile.jp/monthly/voice/";
const SAKURA_ABOUT_URL = "https://www.sakuramobile.jp/about-us/";
const SIM_CARD_FROM = "¥3,850";

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_NAME = "Klook 日本 eSIM";
const KLOOK_PRICE_UNKNOWN = "請至 Klook 查看";

const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "尚未確認";

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "6 Nov 2026" -> "2026-11-6", for dateLabel(). */
function isoOfEnDate(s: string): string {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  return m ? `${m[3]}-${EN_MONTH.indexOf(m[2]) + 1}-${m[1]}` : s;
}
const KLOOK_CHECKED = dateLabel(isoOfEnDate(klookEsim.checkedAt), LOCALE);
const KLOOK_SPECS_CHECKED = dateLabel(isoOfEnDate(klookEsim.specsCheckedAt), LOCALE);

/** "Unlimited / 7 days" -> "吃到飽 / 7 天". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "吃到飽").replace(/(\d+) days?$/, "$1 天");
}
const label = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)}（${planName(p.name)}）` : "—");
const fromLabel = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} / ${planName(p.name)}` : "—");
/** "SoftBank (+2 others)" -> "SoftBank（另有 2 家）". */
const network = (s: string) => s.replace(/\s*\(\+(\d+) others?\)/, "（另有 $1 家）");

const SIMBYE_FROM = fromLabel(cheapestPlan("simbye"));
const FROM = fromLabel(cheapestPlan("sakura"));
const AIRALO_FROM = fromLabel(cheapestPlan("airalo"));
// Simbye's "Unlimited" plans (2 GB a day at full speed, then 1 Mbps); Simbye sells 15 days, not 14.
const simbyeUnl7 = plansFor("simbye").find((p) => p.unlimited && p.days === 7) ?? null;
const simbyeUnl14 = cheapestCovering("simbye", 14, simbyeUnl7 ?? undefined);
const simbyeLabel = (p: EsimPlan | null) =>
  p ? `${formatUsd(p.priceUsd)}${p.days !== 7 && p.days !== 14 ? `（${p.days} 天）` : ""}` : "—";

const sakuraPlans = plansFor("sakura");
function usdFor(days: number, unlimited: boolean): string {
  const plan = sakuraPlans.find((p) => p.days === days && p.unlimited === unlimited);
  return plan ? formatUsd(plan.priceUsd) : "—";
}

const productRows = [
  { product: "旅遊 eSIM，每天 3 GB（docomo）", length: "1～90 天", data: "每天 3 GB，之後 200 kbps", price: "7 天 ¥4,620、30 天 ¥9,900", calls: "否，只提供數據服務" },
  { product: "旅遊 eSIM，吃到飽（au）", length: "1～31 天", data: "手機本身使用吃到飽", price: "7 天 ¥5,775、30 天 ¥14,575", calls: "否，只提供數據服務" },
  { product: "旅遊語音＋數據 eSIM（au）", length: "最長 90 天", data: "每天 3 GB", price: "請見官方價目表", calls: "是，日本門號，國內通話最多 480 分鐘，須當面身分驗證" },
  { product: "旅遊 SIM 卡", length: "4～93 天", data: "每天 3 GB 或吃到飽", price: "¥3,850 起", calls: "否，只提供數據服務" },
  { product: "旅遊 WiFi 分享器租借", length: "按日計費", data: "所有裝置共用的 WiFi", price: "每天 ¥329 起", calls: "否" },
  { product: "月租語音＋數據 SIM／eSIM（docomo）", length: "按月", data: "每月 5～100 GB", price: "每月 ¥3,278～¥12,078＋開通費 ¥5,500", calls: "是，070/080/090 門號，通話每 30 秒 16.5 日圓" },
  { product: "月租數據方案 SIM／eSIM（docomo，只提供數據服務）", length: "按月", data: "每月 5～100 GB", price: "每月 ¥2,728～¥11,528＋開通費 ¥5,500", calls: "否" },
  { product: "月租 WiFi 分享器（SoftBank）", length: "按月", data: "100 GB 或 200 GB", price: "每月 ¥5,478 或 ¥7,128＋開通費 ¥5,500", calls: "否" },
  { product: "家用 WiFi／光纖", length: "無年約", data: "吃到飽", price: "每月 ¥7,678（家用 WiFi、1 Gbps 光纖）、¥10,428（10 Gbps）", calls: "否" },
];

const orderRows = [
  {
    product: "旅遊 eSIM（行動數據）",
    order: "出發前隨時線上訂購",
    receive: "收到附有 eSIM 頁面連結的電子郵件，在該頁面取得 QR Code，不需領取",
    starts: "每天 3 GB：安裝當天開始。吃到飽：手機在日本連上網路當天開始",
  },
  {
    product: "旅遊語音＋數據 eSIM",
    order: "線上訂購",
    receive: "須到櫃檯當面領取以完成身分驗證，eSIM 不以電子郵件寄送",
    starts: "身分驗證後發行 QR Code 的當天開始",
  },
  {
    product: "旅遊 SIM 卡",
    order: "最晚在領取日 3 天前訂購",
    receive: "成田、羽田、關西或福岡機場櫃檯、新宿辦公室、飯店、郵局或住家地址",
    starts: "插卡並設定 APN；不需歸還，用完自行丟棄",
  },
  {
    product: "WiFi 分享器租借",
    order: "線上訂購",
    receive: "成田、羽田、關西、福岡或新千歲機場、郵局或住宿地點",
    starts: "裝入預付回郵信封，投入任何日本郵政郵筒歸還",
  },
  {
    product: "月租 SIM／eSIM",
    order: "以英文線上申辦，不需日本銀行帳戶",
    receive: "持在留卡或個人編號卡：線上身分驗證後，eSIM QR Code 以電子郵件寄送、SIM 卡郵寄。只有護照：到機場櫃檯或新宿辦公室領取",
    starts: "按月計費，無綁約",
  },
];

const priceRows = [
  { days: 3, capJpy: "¥2,750", unlimitedJpy: "¥3,245" },
  { days: 5, capJpy: "¥3,850", unlimitedJpy: "¥4,565" },
  { days: 7, capJpy: "¥4,620", unlimitedJpy: "¥5,775" },
  { days: 10, capJpy: "¥5,610", unlimitedJpy: "¥7,370" },
  { days: 15, capJpy: "¥7,165", unlimitedJpy: "¥9,680" },
  { days: 30, capJpy: "¥9,900", unlimitedJpy: "¥14,575" },
];

const planDiffRows = [
  { feature: "價格，7 天／14 天（含稅）", unlimited: `${SAKURA_7.unlimited}／${SAKURA_14.unlimited}`, cap: `${SAKURA_7.cap}／${SAKURA_14.cap}` },
  { feature: "網路", unlimited: "au（KDDI）5G", cap: "docomo 5G" },
  { feature: "高速行動數據", unlimited: "手機本身使用吃到飽，沒有每日上限", cap: "每天最多 3 GB" },
  {
    feature: "用完每日額度後",
    unlimited: "沒有每日額度",
    cap: "不會斷線，但 eSIM 限速 200 kbps，實體 SIM 卡限速 1 Mbps",
  },
  {
    feature: "額度重置時間",
    unlimited: "—",
    cap: "每天日本時間午夜",
  },
  {
    feature: "熱點／網路分享",
    unlimited: "可使用，整趟旅程共用一個額度：1～3 天方案 2 GB、7 天 6 GB、14 天 13 GB、27～31 天 30 GB",
    cap: "可使用，未另列熱點額度",
  },
  { feature: "最長天數", unlimited: "31 天", cap: "90 天" },
  {
    feature: "日本門號",
    unlimited: "否，只提供數據服務",
    cap: "此方案只提供數據服務；另有語音＋數據 eSIM 附門號",
  },
  {
    feature: "可安裝的時間",
    unlimited: "出發前，可在台灣先安裝",
    cap: "只能在想開始使用的當天",
  },
  {
    feature: "開始計算天數的時間",
    unlimited: "抵達日本後",
    cap: "安裝 eSIM 時",
  },
];

const simVsEsimRows = [
  { feature: "取得方式", esim: "發行給您的 QR Code，不需寄送", sim: "在日本領取或寄送" },
  { feature: "販售天數", esim: "1～90 天", sim: "4、7、10、12、15、21、31、46、62、93 天" },
  { feature: "網路", esim: "au（吃到飽）或 docomo（每天 3 GB）", sim: "au（吃到飽）或 docomo（每天 3 GB）" },
  { feature: "當天用完 3 GB 後的速度", esim: "200 kbps", sim: "1 Mbps" },
  { feature: "日本門號", esim: "只提供數據服務；語音＋數據 eSIM 是另一項商品", sim: "否，只提供數據服務" },
  {
    feature: "手機條件",
    esim: "未被電信商鎖定且支援 eSIM；中國、香港、澳門版 iPhone 與 Apple Watch 不支援",
    sim: "未被電信商鎖定（SIM Free）",
  },
  { feature: "準備時間", esim: "不需要，直接發行，不用郵寄", sim: "最晚在領取日 3 天前訂購" },
  { feature: "歸還", esim: "不需歸還", sim: "不需歸還" },
];

const pickupRows = [
  { where: "機場櫃檯", detail: "成田、羽田、關西或福岡國際機場：關西與福岡是 Sakura Mobile 自營櫃檯，成田與羽田是合作櫃檯", note: "最常見的方式，抵達後領取，搭電車前就能上網" },
  { where: "Sakura Mobile 新宿辦公室", detail: "東京西新宿（另有福生（橫田）、岩國、佐世保的合作櫃檯）", note: "住在東京市中心的飯店，或語音＋數據方案的當面身分驗證" },
  { where: "您的飯店", detail: "Sakura Mobile 可寄送到日本任何飯店", note: "辦理入住時領取；適合晚到或從沒有櫃檯的機場入境" },
  { where: "附近的郵局", detail: "全國皆可", note: "Sakura Mobile 建議住 Airbnb、不方便收件時使用" },
  { where: "住家地址", detail: "日本全國都能領取，包括住家地址", note: "借住親友家或長期租屋時" },
];

const pros = [
  "英文網站、英文結帳與英文客服中心",
  "eSIM、實體 SIM 卡或 WiFi 分享器，同一家公司三種方式",
  "au 吃到飽 5G，或 docomo 每天 3 GB",
  "透過語音＋數據 eSIM 可以取得日本門號",
  "可在成田、羽田、關西或福岡領取，或寄送到飯店",
];

const cons = [
  "價格是只提供數據服務的旅遊 eSIM 的好幾倍",
  "主要的 eSIM 與 SIM 卡方案沒有門號",
  "語音＋數據須在抵達後當面身分驗證",
  "中國、香港、澳門版 iPhone 完全無法使用 eSIM",
  "吃到飽方案的熱點行動數據有整趟旅程的額度，和手機本身使用不同",
];

const whoFor = [
  {
    title: "長期停留的旅客",
    desc: "eSIM 最長賣到 90 天、實體 SIM 最長 93 天，以一天為單位，因此停留六週也只要買一次，不必串連好幾個短期方案。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    title: "需要日本門號的旅客",
    desc: "日本的旅遊 eSIM 幾乎都只提供數據服務。Sakura Mobile 的語音＋數據 eSIM 是例外：抵達日本後完成當面身分驗證，就能使用日本門號、簡訊與國內通話。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: "前往鄉間與地方的旅客",
    desc: "docomo 是日本電信商中地方網路涵蓋範圍最廣的，每天 3 GB 方案使用 docomo 網路。要去東北、四國或九州鄉間，請選這個方案；吃到飽方案則使用 au 網路。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "手機無法使用 eSIM 的人",
    desc: "被電信商鎖定的手機、舊款手機，或中國、香港、澳門版 iPhone，多數旅遊 eSIM 都無法使用。Sakura Mobile 還有實體 SIM 卡與 WiFi 分享器租借可以改用。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

const setupSteps = [
  {
    title: "關閉手機上其他所有 eSIM 與 SIM",
    desc: "這是 Sakura Mobile 設定說明的第一步：開始前先關閉 Sakura Mobile 以外的所有 eSIM 與實體 SIM，避免安裝到錯誤的線路上。",
  },
  {
    title: "連上穩定的 WiFi",
    desc: "設定檔透過網路下載，需要不會中途斷線的連線。請用飯店或家裡的 WiFi，避免使用走動時容易斷線的機場 WiFi。",
  },
  {
    title: "取得 QR Code，並掃描或長按",
    desc: "Sakura Mobile 以 QR Code 發行 eSIM。顯示 QR Code 後，用要安裝的手機掃描；若 QR Code 就在那支手機的螢幕上，則長按。說明中沒有手動輸入 SM-DP+ 的步驟。",
  },
  {
    title: "Android 要完成 APN 設定",
    desc: "Android 比 iPhone 多一個步驟：名稱 sakuramobile、APN vmobile.jp、使用者名稱 sakura@sakuramobile.jp、密碼 sakura、驗證類型：PAP 或 CHAP，全部小寫。",
  },
  {
    title: "依方案在正確的時間安裝",
    desc: "吃到飽可以在出發前安裝，使用期間在抵達日本後才開始。每天 3 GB 方案一安裝就開始計算，請抵達後再安裝。語音＋數據在抵達前完全無法開通。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Sakura Mobile 可靠嗎？",
    a: `可靠。Sakura Mobile 由 Og inc. 經營，地址為東京都新宿區西新宿 1-3-13 Zenken Plaza II，據該公司表示，自 2014 年起已服務超過 50 萬名客戶；申辦與客服都使用英文，提供 docomo 與 au 方案，在關西與福岡機場設有自營櫃檯，成田與羽田則是合作櫃檯（sakuramobile.jp/about-us，${R01_CHECKED_ISO} 確認）。${TRUSTPILOT_CHECKED}確認時，Trustpilot 上有 1,586 則評論、TrustScore 4.8。若是一到兩週只需要行動數據的旅程，它不是便宜的選擇：7 天旅遊 eSIM 為 ${SAKURA_7.cap}（每天 3 GB）或 ${SAKURA_7.unlimited}（吃到飽），含稅。`,
  },
  {
    q: "Sakura Mobile 每天 3GB 還是吃到飽：該選哪個？",
    a: `用量大就選吃到飽：使用 au（KDDI）5G 網路，沒有每日上限，7 天 ${SAKURA_7.unlimited}、14 天 ${SAKURA_14.unlimited}（含稅），提供 1～31 天的方案，只有熱點有額度（7 天方案 6 GB、14 天 13 GB）。停留較久或要去鄉間就選每天 3 GB：使用 docomo 網路，7 天 ${SAKURA_7.cap}、14 天 ${SAKURA_14.cap}，最長 90 天，當天用完 3 GB 後降到 200 kbps，直到日本時間午夜。${R01_CHECKED_ISO} 於 sakuramobile.jp/travel/esim/ 確認。`,
  },
  {
    q: "Sakura Mobile 和 Japan Wireless：吃到飽哪個比較好？",
    a: `短期旅程選 Japan Wireless 比較便宜：它的 5G 吃到飽 eSIM 使用 KDDI 網路，7 天 ${yen(JW_7?.yen)}、14 天 ${yen(JW_14?.yen)}，Sakura Mobile 吃到飽則是 ${SAKURA_7.unlimited} 與 ${SAKURA_14.unlimited}，兩者都沒有每日行動數據上限。停留超過一個月（每天 3 GB 方案最長 90 天）、需要實體 SIM 卡，或想透過語音＋數據 eSIM 取得日本門號，選 Sakura Mobile。Japan Wireless 於 ${JW_ESIM_RECHECKED}、Sakura Mobile 於 ${R01_CHECKED_ISO} 確認。`,
  },
  {
    q: "Sakura Mobile eSIM 有日本門號嗎？",
    a: `行動數據 eSIM 沒有：每天 3 GB 與吃到飽 eSIM 都只提供數據服務。每天 3 GB 語音＋數據 eSIM（au）附日本門號、簡訊，以及 1～10 天方案最多 120 分鐘的國內通話（61～90 天為 480 分鐘），7 天 ${SAKURA_7.voice}、14 天 ${SAKURA_14.voice}（含稅），但開始使用前須在機場櫃檯或新宿辦公室當面身分驗證。居民可用月租語音＋數據 SIM 或 eSIM 取得 070/080/090 門號。${R01_CHECKED_ISO} 於 sakuramobile.jp 確認。`,
  },
  {
    q: "Sakura Mobile SIM 卡在哪裡領取？",
    a: `可在成田、羽田、關西或福岡國際機場、Sakura Mobile 新宿辦公室、您的飯店、附近郵局或住家地址領取；最晚在領取日 3 天前訂購，SIM 卡用完不需歸還。行動數據 eSIM 以電子郵件寄送，不需領取。${R01_CHECKED_ISO} 於 sakuramobile.jp/travel/sim/ 確認。`,
  },
];

const related: RelatedItem[] = [
  { href: "/guides/esim/japan-phone-number-for-foreigners", title: "外國人的日本門號：070/080/090 方案（英文）" },
  { href: "/guides/esim/japan-sim-card-for-students", title: "留學生的日本 SIM 卡：方案與在留卡（英文）" },
  { href: "/guides/esim/japan-sim-card-working-holiday", title: "打工度假的日本 SIM 卡：方案與規定（英文）" },
  { href: "/guides/esim/japan-home-internet-for-foreigners", title: "外國人的日本家用網路：價格與安裝（英文）" },
  { href: "/guides/esim/japan-sim-card-long-term-stay", title: "日本長期停留 SIM 卡：90 天以上方案（英文）" },
  { href: "/zh-tw/guides/esim/best-esim-japan", title: "日本網卡推薦：eSIM 價格與網路比較" },
  { href: "/zh-tw/guides/esim/airalo-japan-review", title: "Airalo 日本 eSIM 評價 2026：方案費用、網路與設定" },
  { href: "/guides/esim/japan-sim-card-vs-esim-2026", title: "日本 SIM 卡與 eSIM 比較 2026：該買哪個？（英文）" },
  { href: "/guides/esim/pocket-wifi-vs-esim-japan", title: "日本 WiFi 分享器與 eSIM 比較（2026）：哪個比較好？（英文）" },
  { href: "/guides/esim/esim-go-japan-review", title: "eSIM Go 日本評測 2026：最划算的平價 eSIM？（英文）" },
];

const TITLE = "Sakura Mobile 評價 2026：日本 eSIM 與 SIM 卡價格、可靠嗎？";
const H1 = "Sakura Mobile 評價 2026：eSIM 與 SIM 卡價格、可靠嗎？";
const DESC = `Sakura Mobile 評價：旅遊 eSIM ${verdictPrices.sakuraTravelFrom} 起，7 天 ${verdictPrices.sakuraTravel7Days3Gb}（每天 3 GB）或吃到飽 ${verdictPrices.sakuraTravel7DaysUnlimited}，SIM 卡 ${SIM_CARD_FROM} 起。2014 年起經營的東京公司。`;

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { href: "/zh-tw/guides/esim/best-esim-japan", label: "日本網卡推薦" }, { label: "Sakura Mobile 評價" }];

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

/** The English page's EsimBrandCompare, in Traditional Chinese: Sakura's cheapest plan per trip against Simbye's. */
function BrandCompare() {
  const tag = pageTag(useRouter().pathname);
  const placement = ESIM_PLACEMENT.brandCompare;
  const rows: { trip: string; plan: EsimPlan; simbye: EsimPlan | null }[] = [];
  const add = (trip: string, days: number, plan: EsimPlan | null) => {
    if (plan) rows.push({ trip, plan, simbye: cheapestCovering("simbye", days, plan) });
  };
  for (const days of [3, 7, 15, 30]) add(`${days} 天`, days, cheapestCovering("sakura", days));
  if (!rows.every((r) => r.plan.unlimited)) add("7 天，吃到飽", 7, cheapestUnlimited("sakura", 7));
  return (
    <section className={blocks.block} data-placement={placement}>
      <h2 className={blocks.heading}>Sakura Mobile、Simbye 與 Klook eSIM：同樣天數並排比較</h2>
      <p className={blocks.intro}>
        每一列是 Sakura Mobile 在該天數最便宜的方案，以及天數與行動數據至少相同的最便宜 Simbye 方案。
      </p>
      <table className={blocks.table}>
        <thead>
          <tr>
            <th>旅程天數</th>
            <th>Sakura Mobile</th>
            <th>Simbye</th>
            <th>Klook eSIM</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ trip, plan, simbye }) => (
            <tr key={trip}>
              <td className={blocks.seller}>{trip}</td>
              <td data-label="Sakura Mobile">
                <strong>{formatUsd(plan.priceUsd)}</strong>
                <span className={blocks.withCode}>{planName(plan.name)}</span>
              </td>
              <td data-label="Simbye">
                {simbye ? (
                  <>
                    <strong>{formatUsd(simbye.priceUsd)}</strong>
                    {simbye.discountedUsd ? `（使用折扣碼 ${formatUsd(simbye.discountedUsd)}）` : ""}
                    <span className={blocks.withCode}>{planName(simbye.name)}</span>
                  </>
                ) : (
                  "—"
                )}
              </td>
              <td data-label="Klook eSIM">{KLOOK_PRICE_UNKNOWN}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={blocks.buttons}>
        <a href={simbyeTrackedUrl(placement, tag)} className={blocks.buy} target="_blank" rel="sponsored nofollow noopener">
          查看 Simbye →
        </a>
        <KlookLink href={KLOOK_ESIM_URL} adPlacement={placement} className={blocks.buySecondary} target="_blank" rel={KLOOK_REL}>
          查看 Klook eSIM →
        </KlookLink>
        <a href={getProvider("sakura").affiliateUrl} className={blocks.buySecondary} target="_blank" rel="sponsored nofollow noopener">
          查看 Sakura Mobile →
        </a>
      </div>
      <p className={blocks.code}>
        輸入折扣碼 <strong className={blocks.codeValue}>{SIMBYE_DISCOUNT_CODE}</strong>，所有 Simbye eSIM 方案折 {SIMBYE_DISCOUNT_PERCENT}%。
        點 Simbye 按鈕會自動套用。
      </p>
      <p className={blocks.note}>
        價格為美元，{pricesCheckedAt}確認。吃到飽方案的高速行動數據條件各不相同，只比價格前請先看條件。Klook 在選擇天數與行動數據前只顯示
        US$1.05 起，沒有說明是哪個方案，因此不列出各方案價格。以上為聯盟連結。
      </p>
    </section>
  );
}

/** The English page's ProviderPlanTable for Sakura Mobile, in Traditional Chinese. */
function PlanTable() {
  const provider = getProvider("sakura");
  const note = (n?: string | null) =>
    !n ? null : n.startsWith("3 GB/day") ? "每天 3 GB 高速，之後降速（Docomo）" : n.startsWith("Unlimited on-device") ? "手機本身使用吃到飽（au/KDDI），熱點依天數有額度" : null;
  return (
    <div>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["方案", "行動數據", "天數", "價格", "每 GB 價格"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sakuraPlans.map((plan) => (
                <tr key={plan.id}>
                  <td className={styles.tdProvider}>{planName(plan.name)}</td>
                  <td style={{ fontWeight: 700, color: plan.unlimited ? "var(--accent)" : "var(--sumi)", whiteSpace: "nowrap" }}>
                    {plan.unlimited ? "吃到飽" : `${plan.gb} GB`}
                    {note(plan.note) && <span className={tools.tdNote}>{note(plan.note)}</span>}
                  </td>
                  <td className={styles.tdNetwork} style={{ whiteSpace: "nowrap" }}>{plan.days} 天</td>
                  <td className={styles.tdPrice}>{formatUsd(plan.priceUsd)}</td>
                  <td className={plan.perGb === null ? tools.tdMuted : undefined} style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                    {plan.perGb === null ? "—" : `${formatUsd(plan.perGb)}/GB`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={{ marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--text-muted)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem" }}>
        <span className={tools.liveBadge}><span className={tools.liveDot} /> 每天確認價格</span>
        <span>
          美元價格取自 {provider.name} 官方網站，{provider.fetchedAt ? dateLabel(provider.fetchedAt.slice(0, 10), LOCALE) : "尚未確認"}確認。{" "}
          <Link href="/zh-tw/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>比較所有業者→</Link>
        </span>
      </p>
    </div>
  );
}

export default function ZhTwSakuraMobileReviewPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("sakura", ROUTE, "Sakura Mobile Travel eSIM", "日本公司的旅遊 eSIM，有每天 3 GB 與吃到飽方案。"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-tw"] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>價格確認：{pricesCheckedAt}，更新：{updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Sakura Mobile 旅遊 eSIM {verdictPrices.sakuraTravelFrom} 起，7 天每天 3 GB（docomo）{verdictPrices.sakuraTravel7Days3Gb}、
            吃到飽（au）{verdictPrices.sakuraTravel7DaysUnlimited}；SIM 卡 {SIM_CARD_FROM} 起，皆含稅。這是一家為訪日旅客服務的日本公司，由位於東京新宿的
            Og inc. 營運，自 2014 年起服務旅客，並在成田、羽田、關西與福岡機場設有領取櫃檯（sakuramobile.jp，最近確認：{OPENING_CHECKED_ISO}）。
          </p>
          <div className={styles.heroBadges}>
            {["每天確認價格", "獨立評測", "實體 SIM 與 eSIM"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.pickCtaRow} style={{ marginBottom: "0.6rem" }}>
          <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            申辦 Sakura Mobile →
          </a>
          <a href={esimLink("simbye")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            短期旅程：Simbye eSIM →
          </a>
          <KlookLink href={KLOOK_ESIM_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            短期旅程：Klook eSIM →
          </KlookLink>
        </div>
        <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", margin: "0 0 1.5rem", lineHeight: 1.6 }}>
          想比價格嗎？Simbye 日本 eSIM {SIMBYE_FROM} 起，輸入折扣碼 <strong>{SIMBYE_DISCOUNT_CODE}</strong> 折{" "}
          {SIMBYE_DISCOUNT_PERCENT}%（價格資料 {pricesCheckedAt}確認）。{" "}
          <a href={esimLink("simbye")} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">
            查看 Simbye 日本方案 →
          </a>{" "}
          Klook 價格依日期變動，因此不列出。
        </p>

        <section className={styles.bodySection} style={{ marginBottom: "1.5rem" }}>
          <h2 className={styles.sectionTitle}>Sakura Mobile 可靠嗎？</h2>
          <p className={styles.bodyText}>
            可靠。Sakura Mobile 是由東京的公司營運的服務，營運者為位於新宿區西新宿的 Og inc.；據該公司表示，自 2014 年起已服務超過 50 萬名客戶。需要考量的是價格，而非可信度：一到兩週只需要行動數據的旅程，它比只提供數據服務的 eSIM 貴。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>結論</td>
                    <td className={styles.ftEsim}>
                      <strong>可靠：在東京登記的業者，有辦公室、機場櫃檯與英文客服。</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>經營公司</td>
                    <td className={styles.ftSim}>Og inc.，東京都新宿區西新宿 1-3-13 Zenken Plaza II 6F（郵遞區號 160-0023）</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>營運年數</td>
                    <td className={styles.ftSim}>2014 年起，依其自行統計客戶超過 50 萬人</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>網路</td>
                    <td className={styles.ftSim}>旅遊方案使用 docomo 與 au（KDDI）；全系列產品使用 docomo、au 與 SoftBank 的網路</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>客服</td>
                    <td className={styles.ftSim}>申辦、方案管理及技術支援皆提供英文服務；關西與福岡機場有自營櫃檯，成田與羽田為合作櫃檯，另有新宿辦公室；接受海外發行的信用卡</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>評論</td>
                    <td className={styles.ftSim}>
                      Trustpilot TrustScore 4.8，共 1,586 則評論（
                      <a href={TRUSTPILOT_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>trustpilot.com</a>
                      ，{TRUSTPILOT_CHECKED}確認）
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最近確認：{R01_CHECKED_ISO}，{" "}
            <a href={SAKURA_ABOUT_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              sakuramobile.jp/about-us
            </a>
            。
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile eSIM 和 SIM 卡該選哪個？</h2>
          <p className={styles.bodyText}>
            網路與方案相同（docomo 每天 3 GB 或 au 吃到飽），取得方式不同：eSIM 透過電子郵件以 QR Code 提供，提供 1～90 天的方案；SIM 卡為在日本領取的實體卡，
            提供 4～93 天的方案。如果手機無法使用 eSIM（包括中國、香港、澳門版 iPhone），請選 SIM 卡；當天用完 3 GB 後，SIM 卡的網速降至 1 Mbps，eSIM 則降至 200 kbps。
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile 多少錢？</h2>
          <p className={styles.bodyText}>
            旅遊 eSIM {verdictPrices.sakuraTravelFrom} 起；7 天為 {verdictPrices.sakuraTravel7Days3Gb}（每天 3 GB）或{" "}
            {verdictPrices.sakuraTravel7DaysUnlimited}（吃到飽），SIM 卡 {SIM_CARD_FROM} 起，皆含稅。附日本門號的月租方案每月{" "}
            {verdictPrices.sakuraMonthly5Gb}，另加開通費 {verdictPrices.sakuraActivation}。
          </p>
          <h2 className={styles.sectionTitle}>可以在機場領取 Sakura Mobile SIM 卡嗎？</h2>
          <p className={styles.bodyText}>
            可以。最晚在領取日 3 天前訂購，就能在成田、羽田、關西、福岡四座機場的櫃檯領取。也可以寄到飯店或郵局；行動數據 eSIM 則完全不需要領取。
          </p>
        </section>

        {/* The English page's one-line Sakura lead and sign-up button, then the translated verdict box. */}
        <p className={styles.bodyText}>
          <strong>Sakura Mobile 一句話總結：</strong>旅遊 eSIM <strong>{verdictPrices.sakuraTravelFrom} 起</strong>（7 天每天 3 GB{" "}
          {verdictPrices.sakuraTravel7Days3Gb}、吃到飽 {verdictPrices.sakuraTravel7DaysUnlimited}），附日本門號的{" "}
          <strong>月租語音＋數據方案每月 {verdictPrices.sakuraMonthly5Gb} 起</strong>，另加開通費 {verdictPrices.sakuraActivation}，皆含稅
          （sakuramobile.jp，{VERDICT_CHECKED}確認）。請在 Sakura Mobile 官網申辦；一到兩週只需要行動數據的旅程，買下表中的 Klook eSIM 更簡單。
        </p>
        <p style={{ margin: "0 0 1.1rem" }}>
          <a href={SAKURA_AFFILIATE} className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
            申辦 Sakura Mobile →
          </a>
        </p>
        <EsimVerdictBox route={ROUTE} locale="zh-tw" />

        <p className={styles.bodyText}>
          <strong>Sakura Mobile eSIM 有兩種行動數據方案：docomo 每天 3 GB，7 天 {SAKURA_7.cap}（14 天 {SAKURA_14.cap}）；au 吃到飽，7 天 {SAKURA_7.unlimited}（14 天 {SAKURA_14.unlimited}），皆含稅。</strong>短期旅程想用最便宜、沒有每日上限的行動數據，Japan Wireless 的 5G 吃到飽 eSIM 7 天 {yen(JW_7?.yen)}；需要日本門號（語音＋數據 eSIM）、實體 SIM 卡，或停留超過一個月（每天 3 GB 最長 90 天），就選 Sakura Mobile（sakuramobile.jp {R01_CHECKED_ISO}、japan-wireless.com {JW_ESIM_RECHECKED} 確認）。
        </p>
        <p className={styles.bodyText}>
          <strong>Sakura Mobile</strong> 是同時販售短期旅遊方案（<strong>Sakura Mobile eSIM</strong> <strong>7 天 ¥4,620</strong> 起，或 SIM 卡
          ¥3,850 起）與提供給在日居民的月租方案的日本業者；附 070/080/090 日本門號的 <strong>Sakura Mobile SIM 卡</strong>或 eSIM 使用 docomo 網路，
          <strong>每月 ¥3,278</strong> 起，另加開通費 ¥5,500（含稅，sakuramobile.jp，{PLANS_CHECKED}）。留學、打工度假或工作等停留三個月以上，請選月租方案；
          停留數週到一個月選旅遊 eSIM；一到兩週只需要行動數據，Simbye 或 Klook 等只提供數據服務的 eSIM 比較便宜。
        </p>

        <BrandCompare />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>方案與價格</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 賣什麼？各方案多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            商品分成兩類：按天購買的旅遊方案，以及給住在日本的人用的月租方案。附日本門號的月租語音＋數據 SIM 或 eSIM <strong>每月 ¥3,278</strong> 起；
            旅遊 eSIM 一週 <strong>¥4,620</strong>。所有價格皆含稅。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>商品</th>
                    <th>天數</th>
                    <th>行動數據</th>
                    <th>價格（含稅）</th>
                    <th>門號與通話</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>怎麼選</td>
                    <td className={styles.ftEsim} colSpan={4}>
                      <strong>在日本一個月以上，選月租 SIM 或 eSIM；兩週以內且只需要行動數據，先比較只提供數據服務的 eSIM。</strong>介於兩者之間，選旅遊 eSIM。
                    </td>
                  </tr>
                  {productRows.map((row) => (
                    <tr key={row.product}>
                      <td className={styles.ftFeature}>{row.product}</td>
                      <td className={styles.ftSim}>{row.length}</td>
                      <td className={styles.ftSim}>{row.data}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td className={styles.ftSim}>{row.calls}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{PLANS_CHECKED_ISO}，sakuramobile.jp 的{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>旅遊 eSIM</a>、
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>旅遊 SIM 卡</a>、
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>WiFi 分享器租借</a>與
            <a href={SAKURA_MONTHLY_PRICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>月租價目表</a>頁面。
            光纖另依建築物收取初期費用 ¥3,300～¥25,300，家用 WiFi 為 ¥5,500。學生使用折扣碼 &ldquo;studentdiscount&rdquo; 可減免月租開通費 ¥1,100。
            長期停留適合哪個月租方案，請見{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={tools.inlineLink}>日本長期停留 SIM 卡（英文）</Link>；
            在留卡的辦理順序請見{" "}
            <Link href="/guides/esim/japan-sim-card-working-holiday" className={tools.inlineLink}>打工度假 SIM 卡指南（英文）</Link>；
            家用網路請見{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" className={tools.inlineLink}>外國人的日本家用網路（英文）</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概要</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 是什麼？</h2>
          <p className={styles.bodyText}>
            Sakura Mobile 是專為外國旅客打造、只做日本市場的 SIM 與 eSIM 業者。和 Airalo 等全球 eSIM 平台不同，它專做日本：方案、機場櫃檯、
            手機相容性檢查工具與客服中心，都是為了帶著海外手機抵達日本的人而設，而且全部提供英文。
          </p>
          <p className={styles.bodyText}>
            它販售三種商品。<strong>旅遊 eSIM</strong> 以 QR Code 發行，1～90 天。<strong>旅遊 SIM 卡</strong>是在機場領取或寄到飯店的實體 SIM，
            以固定天數販售，最長 93 天。<strong>WiFi 分享器</strong>租借則給兩者都無法使用的手機，Sakura Mobile 標示每天 299 日圓起（含稅 329 日圓），
            {OFFICIAL_CHECKED}確認。這項租借和其他日本 WiFi 分享器業者的比較，請見{" "}
            <Link href="/zh-tw/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>日本 WiFi 分享器租借</Link>。
          </p>
          <p className={styles.bodyText}>
            吃到飽旅遊 eSIM 使用 au（KDDI）5G 網路，沒有每日限速，但熱點依方案天數有額度，從 1～3 天方案 2 GB 到 27～31 天方案 30 GB（
            {HOTSPOT_CHECKED_ISO} 確認）。它和 Simbye、Airalo、eSIM Go、Holafly 在價格與公平使用條件上的比較，請見{" "}
            <Link href="/zh-tw/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>日本 eSIM 吃到飽比較</Link>。
          </p>
          <p className={styles.bodyText}>
            和其他業者比較前要先知道：標準的 eSIM 與 SIM 方案只提供數據服務。Sakura Mobile 標示為「沒有電話號碼，只有行動數據」，和 Airalo、Holafly 一樣。
            其他業者沒有的，是另外的<strong>語音＋數據 eSIM</strong>，它附日本門號，但必須在抵達日本後完成當面身分驗證。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>方案類型</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 每天 3GB 還是吃到飽：該選哪個？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            整天看影片、用導航、視訊通話，選吃到飽（7 天 {SAKURA_7.unlimited}）；停留超過 31 天或要前往非都會地區並使用 docomo 網路，選每天 3 GB（7 天 {SAKURA_7.cap}）。這是網路不同的兩項商品，不是同一商品的不同容量：吃到飽使用 au（KDDI），手機本身沒有每日上限；每天 3 GB 使用 docomo，用完 3 GB 後降到 200 kbps，直到日本時間午夜。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>吃到飽（au）</th>
                    <th>每天 3 GB（docomo）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>適合</td>
                    <td className={styles.ftEsim}><strong>31 天以內、每天大量使用</strong></td>
                    <td className={styles.ftEsim}><strong>上網用量較少，或需要 docomo 在非都會地區的網路涵蓋，或停留 32～90 天</strong></td>
                  </tr>
                  {planDiffRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td className={styles.ftEsim}>{row.unlimited}</td>
                      <td className={styles.ftSim}>{row.cap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{R01_CHECKED_ISO}，{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              sakuramobile.jp/travel/esim/
            </a>
            （價格含稅；熱點額度取自同一頁面的方案清單）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow" data-placement="sakura-review-plan-table">
              申辦 Sakura Mobile eSIM →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            實際選擇：要去鄉間，或每天 3 GB 已經足夠且想用 docomo 網路，選<strong>每天 3 GB</strong>。整天看影片、用導航、視訊通話，或想在出發前於家中安裝、
            不想在機場手忙腳亂，選<strong>吃到飽</strong>；但若會和其他人共用網路，請先確認熱點額度。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 價格是多少？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            一週每天 3 GB <strong>¥4,620</strong>、吃到飽 <strong>¥5,775</strong>；一個月則是 <strong>¥9,900</strong> 與 <strong>¥14,575</strong>。
            下表日圓金額是 Sakura Mobile 自己公布的比較表，{YEN_PRICES_CHECKED}再次確認，7、10、30 天與 eSIM 方案頁面的含稅價格一致；
            美元欄是本站每天確認價格中同一方案的價格，最近更新於 {pricesCheckedAt}。同一筆訂單購買兩張以上 eSIM 或 SIM 卡，自動折 10%。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>旅程天數</th>
                    <th>每天 3 GB（docomo）</th>
                    <th>吃到飽（au）</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.ftFeature}>{row.days} 天</td>
                      <td className={styles.tdPrice}>
                        {row.capJpy}
                        <span className={tools.tdNote}>{usdFor(row.days, false)}</span>
                      </td>
                      <td className={styles.tdPrice}>
                        {row.unlimitedJpy}
                        <span className={tools.tdNote}>{usdFor(row.days, true)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{R01_CHECKED_ISO}（7、10、30 天；另有 14 天每天 3 GB {SAKURA_14.cap}、吃到飽 {SAKURA_14.unlimited}），{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile 旅遊 eSIM 頁面
            </a>
            。3、5、15 天的列取自 {YEN_PRICES_CHECKED}確認的 Sakura Mobile 比較文章。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            關於稅金：Sakura Mobile 的比較表每個方案只列一個日圓金額，沒有標示是否含稅；商品頁面則把主要價格以兩種方式標示：旅遊 eSIM 為
            &ldquo;from 1,250 JPY (1,375 JPY, tax incl.)&rdquo;，旅遊 SIM 卡為 &ldquo;from 3,500 JPY (3,850 JPY, tax incl.)&rdquo;。
            7、10、30 天的金額與 eSIM 方案頁面的含稅價格完全一致（稅前 ¥4,200、¥5,100、¥9,000），因此請把表中金額視為總額，並在結帳時確認。
            15 天每天 3 GB 的金額在 {YEN_PRICES_CHECKED}的比較文章中誤植為 &ldquo;7,1650&rdquo;，此處以 ¥7,165 顯示，結帳時請再確認。
            Sakura Mobile 也說明僅接受以日圓付款，其他幣別的價格僅供參考。
          </p>
          <div style={{ marginTop: "1.75rem" }}>
            <PlanTable />
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>細節條件</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 吃到飽真的吃到飽嗎？</h2>
          <p className={styles.bodyText}>
            是的，手機直接上網確實不限流量。Sakura Mobile 把吃到飽方案描述為 &ldquo;High speed: unlimited&rdquo;，沒有針對手機上使用的行動數據列出公平使用限速。
            這並不常見，因為多數日本「吃到飽」eSIM 其實是每日額度，用完後降速。
          </p>
          <p className={styles.bodyText}>
            限制在<strong>熱點</strong>。吃到飽方案可以分享網路，但使用另一個依方案天數決定、整趟旅程共用、不會每天重置的額度：1～3 天方案 2 GB、
            4 天 3 GB、7 天 6 GB、10 天 9 GB、15 天 15 GB、27～31 天方案 30 GB。如果您要分享網路給同行旅伴或分享網路給筆電，請以這個數字、
            而不是「吃到飽」三個字來選方案。{OFFICIAL_CHECKED}確認。
          </p>
          <p className={styles.bodyText}>
            每天 3 GB 的方案已明確列出流量限制：當天超過 3 GB 不會斷線，但 eSIM 會降到 200 kbps、實體 SIM 卡降到 1 Mbps，直到隔天額度恢復。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>通話與簡訊</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile eSIM 有日本門號嗎？</h2>
          <p className={styles.bodyText}>
            行動數據 eSIM 沒有，只有旅遊每天 3 GB 語音＋數據 eSIM（7 天 {SAKURA_7.voice}、14 天 {SAKURA_14.voice}，含稅，須當面身分驗證）與月租方案附門號（{R01_CHECKED_ISO} 確認）。
          </p>
          <p className={styles.bodyText}>
            附門號的是兩項商品：給居民的月租<strong>語音＋數據 SIM 或 eSIM</strong>，以及給旅客的旅遊<strong>每天 3 GB 語音＋數據 eSIM</strong>。
            月租方案提供一般的 070、080 或 090 門號，Sakura Mobile 表示可用來開銀行帳戶與租屋；每月 ¥3,278 起，國內通話每 30 秒 16.5 日圓，
            在日本接聽免費（{PLANS_CHECKED}確認）。和其他取得日本門號的方式比較，請見{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" className={tools.inlineLink}>外國人的日本門號（英文）</Link>。
          </p>
          <p className={styles.bodyText}>
            旅遊方面，吃到飽與每天 3 GB 行動數據方案，不論 eSIM 或實體 SIM，都標示為「沒有電話號碼，只有行動數據」。附門號的旅遊方案是
            <strong>每天 3 GB 語音＋數據 eSIM</strong>，使用 au 5G 網路，在同樣每天 3 GB 之外加上日本門號、簡訊與國內通話。
          </p>
          <p className={styles.bodyText}>
            通話時間依方案天數而定：10 天以下方案國內通話最多 <strong>120 分鐘</strong>，11～30 天 <strong>240 分鐘</strong>，31～60 天{" "}
            <strong>360 分鐘</strong>，61～90 天 <strong>480 分鐘</strong>。
          </p>
          <p className={styles.bodyText}>
            附帶兩項條件，都是 Sakura Mobile 自己的說明。依日本法律，語音＋數據 eSIM 在開始服務前須<strong>當面身分驗證</strong>，而且
            <strong>抵達日本前無法開通</strong>，使用期間在抵達並完成驗證後才開始。所以這是事先申辦、入境後才開通的方案，無法在出發前一晚就設定好。
            {OFFICIAL_CHECKED}確認。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>設定教學</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile eSIM 怎麼設定？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            先關閉其他線路、連上穩定的 WiFi，再掃描 QR Code；Sakura Mobile 的設定說明沒有手動輸入 SM-DP+ 的方式。之後 Android 要手動填入 APN，
            iPhone 不需要。全部共五個步驟，最容易出錯的是<em>什麼時候</em>安裝。
          </p>
          <div className={styles.stepsList}>
            {setupSteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            步驟與 APN 設定值於 {OFFICIAL_CHECKED}從 Sakura Mobile 旅遊 eSIM 設定說明確認。{" "}
            <Link href="/zh-tw/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>
              日本 eSIM 設定完整教學 →
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>相容性</span>
          <h2 className={styles.sectionTitle}>哪些手機可以使用 Sakura Mobile？</h2>
          <p className={styles.bodyText}>
            有兩個條件，以及一個常被旅客忽略的例外。手機必須<strong>未被電信商鎖定（SIM Free）</strong>，Sakura Mobile 建議購買前先確認；
            若要用 eSIM，手機也必須支援 eSIM。
          </p>
          <p className={styles.bodyText}>
            例外是在大中華地區販售的 Apple 裝置。Sakura Mobile 明確表示<strong>中國、香港、澳門版 iPhone 與 Apple Watch 不支援 eSIM</strong>。
            這些機型出廠就沒有 eSIM，任何業者都無法解決。若您用的是這類手機，請改用實體旅遊 SIM 卡；如果手機同時被電信商鎖定，就用 WiFi 分享器。
            Sakura Mobile 官網有手機相容性檢查工具，付款前請先確認。{OFFICIAL_CHECKED}確認。
          </p>
          <p className={styles.bodyText}>
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>
              哪些 iPhone 可以使用日本 eSIM（英文）→
            </Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>SIM 與 eSIM</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile SIM 卡和 eSIM 哪個比較好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            幾乎所有人都適合 eSIM：不需寄送、沒有準備時間，出發前就能裝進手機。<strong>Sakura Mobile SIM 卡</strong>較好的情況有三種：
            手機無法使用 eSIM、手機是中國、香港或澳門版 iPhone，或想要降速較少的方案，因為當天用完 3 GB 後，實體 SIM 降到 1 Mbps，eSIM 則降到 200 kbps。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>旅遊 eSIM</th>
                    <th>旅遊 SIM 卡</th>
                  </tr>
                </thead>
                <tbody>
                  {simVsEsimRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td className={styles.ftEsim}>{row.esim}</td>
                      <td className={styles.ftSim}>{row.sim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {OFFICIAL_CHECKED}從 Sakura Mobile 的 eSIM 與 SIM 卡頁面確認。{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" className={tools.inlineLink}>
              日本 SIM 卡與 eSIM，所有業者比較（英文）→
            </Link>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.6rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            因為有語音＋數據商品，Sakura Mobile 也出現在日本門號是關鍵的三個頁面：{" "}
            <Link href="/guides/esim/japan-esim-students" className={tools.inlineLink}>學生與長期留學（英文）</Link>、
            <Link href="/guides/esim/japan-esim-business" className={tools.inlineLink}>商務出差（英文）</Link>與
            <Link href="/guides/esim/japan-esim-android" className={tools.inlineLink}>Android 手機（英文）</Link>；使用 Android 手機時，Sakura Mobile 的方案也需要手動輸入 APN。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>訂購方式</span>
          <h2 className={styles.sectionTitle}>怎麼申辦 Sakura Mobile？怎麼拿到？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            所有商品都以英文線上申辦。行動數據 eSIM 以電子郵件寄送，不需領取；實體 SIM 卡最晚要在領取日 3 天前訂購；附日本門號的商品都需要身分驗證：
            已有登記地址的在留卡可線上驗證，只有護照則要到櫃檯當面驗證。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>商品</th>
                    <th>訂購</th>
                    <th>取得方式</th>
                    <th>開始時間／歸還</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>最快的方式</td>
                    <td className={styles.ftEsim} colSpan={3}>
                      <strong>只提供數據服務的旅遊 eSIM：訂購、打開電子郵件、取得 QR Code，不需領取也不需身分驗證。</strong>
                    </td>
                  </tr>
                  {orderRows.map((row) => (
                    <tr key={row.product}>
                      <td className={styles.ftFeature}>{row.product}</td>
                      <td className={styles.ftSim}>{row.order}</td>
                      <td className={styles.ftSim}>{row.receive}</td>
                      <td className={styles.ftSim}>{row.starts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：{PLANS_CHECKED_ISO}，
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>旅遊 eSIM</a>、
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>旅遊 SIM 卡</a>、
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>WiFi 分享器租借</a>與
            <a href={SAKURA_VOICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>月租語音＋數據</a>頁面。
            持留學簽證入境的學生，請見{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" className={tools.inlineLink}>留學生的日本 SIM 卡（英文）</Link>，
            其中依學期日程整理了在留卡的時間點。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>領取</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile SIM 卡在哪裡領取？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            可在<strong>成田、羽田、關西或福岡</strong>機場櫃檯、Sakura Mobile 新宿辦公室、您的飯店、附近郵局或住家地址領取，Sakura Mobile 可寄送到日本全國。
            最晚在<strong>領取日 3 天前</strong>訂購，用完後也不需要寄回。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>地點</th>
                    <th>Sakura Mobile 提供的內容</th>
                    <th>適合情況</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>怎麼選</td>
                    <td className={styles.ftEsim} colSpan={2}>
                      <strong>從成田、羽田、關西或福岡入境 → 機場櫃檯；其他情況 → 寄到飯店。</strong>
                    </td>
                  </tr>
                  {pickupRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.ftFeature}>{row.where}</td>
                      <td className={styles.ftEsim}>{row.detail}</td>
                      <td className={styles.ftSim}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最近確認：{R01_CHECKED_ISO}，{" "}
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              sakuramobile.jp/travel/sim/
            </a>{" "}
            與 /about-us/。WiFi 分享器也以同樣方式領取與歸還。
          </p>
        </section>

        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>評估</span>
          <h2 className={styles.sectionTitle}>優點與缺點</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>優點</p>
              <ul className={styles.pickList}>
                {pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>缺點</p>
              <ul className={styles.pickList}>
                {cons.map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>口碑</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 的評價如何？</h2>
          <p className={styles.bodyText}>
            Sakura Mobile 在 Trustpilot 的 TrustScore 為 4.8 分（滿分 5 分），共 1,586 則評論（{TRUSTPILOT_CHECKED}確認）。這個分數評的是服務，
            並不改變下方比較中它與只提供數據服務的 eSIM 之間的價格差距，而價格差距正是考慮其他業者的主要原因。{" "}
            <a href={TRUSTPILOT_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              查看 Trustpilot 評論 →
            </a>
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>適合對象</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 值得買嗎？哪些人不需要？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            對以下四類旅客而言，Sakura Mobile 值得購買，因為只提供數據服務的 eSIM 平台並未提供這些旅客所需的服務。如果您的旅程是在大城市一到兩週、手機支援 eSIM、只需要行動數據，
            就不需要它：{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" className={tools.inlineLink}>日本網卡推薦</Link>與{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>Reddit eSIM 建議查證</Link>都列出這類旅程更便宜的選擇，{" "}
            <Link href="/guides/esim" className={tools.inlineLink}>日本 eSIM 指南（英文）</Link>則說明如何在出發前準備好日本 eSIM。
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* R01 (12 Dec 2026): the English page's table 2, Sakura Mobile against Japan Wireless, Klook and Simbye at 7 and 14 days. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 和 Japan Wireless：吃到飽哪個比較好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            短期旅程選 Japan Wireless：它的 5G 吃到飽 eSIM 7 天 {yen(JW_7?.yen)}、14 天 {yen(JW_14?.yen)}，Sakura Mobile 則是 {SAKURA_7.unlimited} 與 {SAKURA_14.unlimited}，兩者都沒有每日行動數據上限。停留超過一個月、需要 SIM 卡或日本門號，選 Sakura Mobile；每日高速額度就夠用的話，Simbye 與 Klook 更便宜。Klook 價格依日期變動，因此不列出。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>eSIM</th>
                    <th>7 天</th>
                    <th>14 天</th>
                    <th>每日高速上限</th>
                    <th>網路</th>
                    <th>日本門號</th>
                    <th>取得方式</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>怎麼選</td>
                    <td className={styles.ftEsim} colSpan={7}>
                      <strong>長期停留或需要門號 = Sakura Mobile／短期吃到飽 = Japan Wireless／最便宜 = Simbye 或 Klook。</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Sakura Mobile 吃到飽</td>
                    <td className={styles.tdPrice}>{SAKURA_7.unlimited}</td>
                    <td className={styles.tdPrice}>{SAKURA_14.unlimited}</td>
                    <td className={styles.ftSim}>無（熱點依方案 6 GB／13 GB）；每天 3 GB 方案最長 90 天</td>
                    <td className={styles.ftSim}>au（KDDI）5G；每天 3 GB 為 docomo</td>
                    <td className={styles.ftSim}>只有語音＋數據 eSIM 有（{SAKURA_7.voice}／{SAKURA_14.voice}）</td>
                    <td className={styles.ftSim}>電子郵件連結，或在機場、飯店、郵局領取 SIM 卡</td>
                    <td>
                      <a href={SAKURA_AFFILIATE} className={styles.tdLink} target="_blank" rel="noopener noreferrer nofollow" data-placement="sakura-review-compare-sakura">
                        申辦 Sakura Mobile →
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Japan Wireless 5G 吃到飽</td>
                    <td className={styles.tdPrice}>{yen(JW_7?.yen)}</td>
                    <td className={styles.tdPrice}>{yen(JW_14?.yen)}</td>
                    <td className={styles.ftSim}>無（極大量使用時適用公平使用政策；熱點每天 1 GB）</td>
                    <td className={styles.ftSim}>KDDI 5G</td>
                    <td className={styles.ftSim}>否，只提供數據服務</td>
                    <td className={styles.ftSim}>購買後立即取得 QR Code</td>
                    <td>
                      <a href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL} data-placement="sakura-review-compare-jw">
                        Japan Wireless eSIM →
                      </a>
                      <JwCouponNote locale="zh-tw" product="esim" inline />
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>{KLOOK_NAME}</td>
                    <td className={tools.tdMuted}>{KLOOK_PRICE_UNKNOWN}</td>
                    <td className={tools.tdMuted}>{KLOOK_PRICE_UNKNOWN}</td>
                    <td className={styles.ftSim}>吃到飽方案：每天 10 GB，之後 128 kbps</td>
                    <td className={styles.ftSim}>SoftBank 5G（按日計費方案）／IIJ（Docomo）4G LTE（總量型方案）</td>
                    <td className={styles.ftSim}>否，只提供數據服務</td>
                    <td className={styles.ftSim}>QR Code 憑證</td>
                    <td>
                      <KlookLink href={KLOOK_ESIM_URL} className={styles.tdLink} target="_blank" rel={KLOOK_REL}>
                        Klook eSIM →
                      </KlookLink>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Simbye 吃到飽</td>
                    <td className={styles.tdPrice}>{simbyeLabel(simbyeUnl7)}</td>
                    <td className={styles.tdPrice}>{simbyeLabel(simbyeUnl14)}</td>
                    <td className={styles.ftSim}>每天 2 GB 全速，之後 1 Mbps</td>
                    <td className={styles.ftSim}>{network(getProvider("simbye").network)}</td>
                    <td className={styles.ftSim}>否，只提供數據服務</td>
                    <td className={styles.ftSim}>只有 eSIM；折扣碼 {SIMBYE_DISCOUNT_CODE} 折 {SIMBYE_DISCOUNT_PERCENT}%</td>
                    <td>
                      <a href={esimLink("simbye")} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
                        Simbye eSIM →
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            最近確認：Sakura Mobile 為 {R01_CHECKED_ISO}（<a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>sakuramobile.jp/travel/esim/</a>，含稅）；Japan Wireless 為 {JW_ESIM_RECHECKED}（<a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>japan-wireless.com/esim/choosePlan</a>，日圓為頁面標示）；Simbye 美元價格取自其價格資料，{pricesCheckedAt}確認（Simbye 賣 15 天，沒有 14 天）；Klook 商品規格於 {KLOOK_SPECS_CHECKED}確認。完整排名請見 <Link href="/zh-tw/guides/esim/best-esim-japan" className={tools.inlineLink}>日本網卡推薦</Link>，Japan Wireless 的方案請見 <Link href="/guides/esim/japan-wireless-esim-review" className={tools.inlineLink}>Japan Wireless eSIM 評測（英文）</Link>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>短期旅程、只需要行動數據？</strong>不要每日上限選 Japan Wireless，每日額度夠用就選 Simbye 或 Klook eSIM。<strong>需要日本門號、實體 SIM，或要在日本停留一個月以上？</strong>就選 Sakura Mobile，額外支付的費用，換來的是其他三家業者未提供的服務。已經在用 Airalo App 的讀者可參考：Airalo {AIRALO_FROM} 起，Sakura Mobile 則是 {FROM} 起。Klook 價格依日期變動（商品頁面 {KLOOK_CHECKED}確認）。
          </p>
        </section>

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>結論</span>
          <h2 className={styles.sectionTitle}>總評</h2>
          <p className={styles.verdictText}>
            Sakura Mobile 提供的是一般 eSIM 平台沒有的服務：可用英文申辦的日本電信轉售商、三種連線方式，以及短期旅客取得日本門號的幾乎唯一途徑。
            如果您要停留一個月以上、要去大城市以外的地方，或手機無法使用 eSIM，就值得考慮 Sakura Mobile。
          </p>
          <p className={styles.verdictText}>
            價差確實存在：{FROM} 起（{pricesCheckedAt}確認），是 Airalo 最便宜方案（{AIRALO_FROM}）的好幾倍。這筆錢買到的是 docomo 或 au 5G、
            機場櫃檯、以英文回覆的客服中心，以及取得門號的選項。對有這些需求的旅客而言，值得支付這筆費用；只在東京用一週行動數據，就不值得。
          </p>
          <p className={styles.verdictText}>
            購買前有兩件事需要確認。選<strong>方案</strong>和選業者一樣要仔細：吃到飽使用 au 網路、可在出發前安裝；每天 3 GB 使用 docomo 網路、
            一安裝就開始計算。如果有人會用您的手機分享網路，請依熱點額度、而不是「吃到飽」三個字來決定天數。
          </p>
          <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            申辦 Sakura Mobile →
          </a>
        </section>

        <FaqList items={faqItems} />

        <Related items={related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>比較所有日本 eSIM</h2>
            <p className={styles.ctaBannerDesc}>
              Sakura Mobile 與 Airalo、Holafly、eSIM Go 在價格、網路涵蓋範圍與功能上的比較。
            </p>
            <Link href="/zh-tw/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              查看日本網卡推薦 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
