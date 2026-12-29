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
  cheapestAtLeastGb,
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
 * Simplified Chinese edition of /guides/esim/sakura-mobile-review (task jtk-20261211-TR01).
 * Mirrors the English page section for section — the four opening answers, the plan table, the
 * five comparison tables, the five-step setup, pros and cons, the Klook / Simbye / Airalo
 * comparison, the verdict and the five FAQ — with the same yen figures, the same Sakura Mobile
 * links and the same check dates (PLANS_CHECKED, TRUSTPILOT_CHECKED, ...). USD figures come from
 * data/esim-prices.json exactly as on the English page. Nothing here the English page does not say.
 *
 * Title: "Sakura Mobile 日本 eSIM". Google results for Singapore/Malaysia readers (checked 11 Dec
 * 2026) write the brand in Latin as "Sakura Mobile", next to 日本 eSIM / 评测.
 */

const ROUTE = "/zh-cn/guides/esim/sakura-mobile-review";
const LOCALE = "zh-cn" as const;

// The English page's check dates, as ISO, shown in Chinese.
const OFFICIAL_CHECKED = dateLabel("2026-10-25", LOCALE);
const YEN_PRICES_CHECKED = dateLabel("2026-11-09", LOCALE);
const TRUSTPILOT_CHECKED = dateLabel("2026-11-11", LOCALE);
const CTR_CHECKED_ISO = "2026-11-27";
const PLANS_CHECKED = dateLabel("2026-11-18", LOCALE);
const PLANS_CHECKED_ISO = "2026-11-18";
const OPENING_CHECKED_ISO = "2026-12-12"; // re-read 12 Dec 2026 (R01), as on the English page
const VERDICT_CHECKED = dateLabel("2026-11-27", LOCALE);
const HOTSPOT_CHECKED_ISO = "2026-11-11";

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
const KLOOK_PRICE_UNKNOWN = "请到 Klook 查看";

const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "尚未核实";

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "6 Nov 2026" -> "2026-11-6", for dateLabel(). */
function isoOfEnDate(s: string): string {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  return m ? `${m[3]}-${EN_MONTH.indexOf(m[2]) + 1}-${m[1]}` : s;
}
const KLOOK_CHECKED = dateLabel(isoOfEnDate(klookEsim.checkedAt), LOCALE);
const KLOOK_SPECS_CHECKED = dateLabel(isoOfEnDate(klookEsim.specsCheckedAt), LOCALE);

/** "Unlimited / 7 days" -> "无限流量 / 7 天". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "无限流量").replace(/(\d+) days?$/, "$1 天");
}
const label = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)}（${planName(p.name)}）` : "—");
const fromLabel = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} / ${planName(p.name)}` : "—");
/** "SoftBank (+2 others)" -> "SoftBank（另有 2 家）". */
const network = (s: string) => s.replace(/\s*\(\+(\d+) others?\)/, "（另有 $1 家）");

const SIMBYE_FROM = fromLabel(cheapestPlan("simbye"));
const FROM = fromLabel(cheapestPlan("sakura"));
const AIRALO_FROM = fromLabel(cheapestPlan("airalo"));

// Task jtk-20261212-R01: the same figures as the English page, re-read on sakuramobile.jp
// (/travel/esim/, /travel/sim/, /about-us/) on this date; Japan Wireless from lib/japan-wireless.
const R01_CHECKED_ISO = "2026-12-12";
const SAKURA_7 = { cap: "¥4,620", unlimited: "¥5,775", voice: "¥10,340" };
const SAKURA_14 = { cap: "¥6,930", unlimited: "¥9,240", voice: "¥14,575" };
const JW_7 = jwEsim5g(7);
const JW_14 = jwEsim5g(14);
const yen = (n: number | undefined) => (n ? `¥${n.toLocaleString("en-US")}` : "—");
// Simbye sells 15 days, not 14, so the 14-day column shows the shortest plan that covers it.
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
  { product: "旅行 eSIM，每天 3 GB（docomo）", length: "1–90 天", data: "每天 3 GB，之后 200 kbps", price: "7 天 ¥4,620，30 天 ¥9,900", calls: "不能，只能上网" },
  { product: "旅行 eSIM，无限流量（au）", length: "1–31 天", data: "手机本身使用不限量", price: "7 天 ¥5,775，30 天 ¥14,575", calls: "不能，只能上网" },
  { product: "旅行语音＋流量 eSIM（au）", length: "最长 90 天", data: "每天 3 GB", price: "见官方价目表", calls: "可以，日本手机号码，日本国内通话最多 480 分钟，需当面核验身份" },
  { product: "旅行 SIM 卡", length: "4–93 天", data: "每天 3 GB 或无限流量", price: "¥3,850 起", calls: "不能，只能上网" },
  { product: "旅行随身 WiFi 租赁", length: "按天", data: "所有设备共用的 WiFi", price: "每天 ¥329 起", calls: "不能" },
  { product: "月租语音＋流量 SIM／eSIM（docomo）", length: "按月", data: "每月 5–100 GB", price: "每月 ¥3,278–¥12,078＋开通费 ¥5,500", calls: "可以，070/080/090 号码，通话费每 30 秒 16.5 日元" },
  { product: "月租纯上网 SIM／eSIM（docomo）", length: "按月", data: "每月 5–100 GB", price: "每月 ¥2,728–¥11,528＋开通费 ¥5,500", calls: "不能" },
  { product: "月租随身 WiFi（SoftBank）", length: "按月", data: "100 GB 或 200 GB", price: "每月 ¥5,478 或 ¥7,128＋开通费 ¥5,500", calls: "不能" },
  { product: "家用 WiFi／光纤", length: "无最低合约期限", data: "不限量", price: "每月 ¥7,678（家用 WiFi、1 Gbps 光纤），¥10,428（10 Gbps）", calls: "不能" },
];

const orderRows = [
  {
    product: "旅行 eSIM（上网）",
    order: "出发前随时在线下单",
    receive: "收到附有 eSIM 页面链接的邮件，在该页面生成二维码，无需领取",
    starts: "每天 3 GB：安装当天开始。无限流量：手机在日本连上网络当天开始",
  },
  {
    product: "旅行语音＋流量 eSIM",
    order: "在线下单",
    receive: "须到柜台当面核验身份后领取，eSIM 不通过邮件发送",
    starts: "身份核验后生成二维码当天开始",
  },
  {
    product: "旅行 SIM 卡",
    order: "最晚在领取日 3 天前下单",
    receive: "成田、羽田、关西或福冈机场柜台，新宿办公室，酒店，邮局或住宅地址",
    starts: "插卡后设置 APN；无需归还，用完自行丢弃",
  },
  {
    product: "随身 WiFi 租赁",
    order: "在线下单",
    receive: "成田、羽田、关西、福冈或新千岁机场，邮局，或你的住处",
    starts: "装入预付邮资的回邮信封，投进日本邮政的任意邮筒归还",
  },
  {
    product: "月租 SIM／eSIM",
    order: "英文在线申请，不需要日本银行账户",
    receive: "持在留卡或个人编号卡（My Number）：在线核验身份后，eSIM 二维码通过邮件发送，SIM 卡邮寄。只有护照：到机场柜台或新宿办公室领取",
    starts: "按月计费，无最低合约期限",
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
  { feature: "价格，7 天／14 天（含税）", unlimited: `${SAKURA_7.unlimited}／${SAKURA_14.unlimited}`, cap: `${SAKURA_7.cap}／${SAKURA_14.cap}` },
  { feature: "网络", unlimited: "au（KDDI）5G", cap: "docomo 5G" },
  { feature: "高速流量", unlimited: "手机本身使用不限量，没有每日上限", cap: "每天最多 3 GB" },
  {
    feature: "用完每日额度后",
    unlimited: "没有每日额度",
    cap: "不会断网，但 eSIM 限速 200 kbps，实体 SIM 卡限速 1 Mbps",
  },
  {
    feature: "额度何时恢复",
    unlimited: "—",
    cap: "每天日本时间午夜",
  },
  {
    feature: "热点／网络共享",
    unlimited: "可以，整趟行程共用一个额度：1–3 天套餐 2 GB，7 天 6 GB，14 天 13 GB，27–31 天 30 GB",
    cap: "可以，未列出单独的热点额度",
  },
  { feature: "最长天数", unlimited: "31 天", cap: "90 天" },
  {
    feature: "日本手机号码",
    unlimited: "不提供，只能上网",
    cap: "此套餐只能上网；另售的语音＋流量 eSIM 附号码",
  },
  {
    feature: "何时可以安装",
    unlimited: "出发前，在自己的国家就能安装",
    cap: "只能在想开始使用的当天安装",
  },
  {
    feature: "使用天数何时开始计算",
    unlimited: "抵达日本后",
    cap: "安装 eSIM 后",
  },
];

const simVsEsimRows = [
  { feature: "取得方式", esim: "发给你的二维码，不需要寄送", sim: "在日本境内领取或配送" },
  { feature: "可购买的天数", esim: "1–90 天", sim: "4、7、10、12、15、21、31、46、62、93 天" },
  { feature: "网络", esim: "au（无限流量）或 docomo（每天 3 GB）", sim: "au（无限流量）或 docomo（每天 3 GB）" },
  { feature: "当天用完 3 GB 后的速度", esim: "200 kbps", sim: "1 Mbps" },
  { feature: "日本手机号码", esim: "只能上网；语音＋流量 eSIM 是另一款产品", sim: "不提供，只能上网" },
  {
    feature: "设备要求",
    esim: "无锁且支持 eSIM；中国大陆、香港、澳门版 iPhone 与 Apple Watch 不兼容",
    sim: "无锁（SIM-free）",
  },
  { feature: "准备时间", esim: "无，直接发给你，不用邮寄", sim: "最晚在领取日 3 天前下单" },
  { feature: "归还", esim: "无需归还", sim: "无需归还" },
];

const pickupRows = [
  { where: "机场柜台", detail: "成田、羽田、关西或福冈国际机场：关西与福冈是 Sakura Mobile 的自营柜台，成田与羽田是合作柜台", note: "最常见的方式，落地领取，搭电车前就能上网" },
  { where: "Sakura Mobile 新宿办公室", detail: "东京西新宿（另有福生（横田）、岩国、佐世保的合作柜台）", note: "住在东京市中心，或语音＋流量需要当面核验身份时" },
  { where: "你的酒店", detail: "Sakura Mobile 可寄送到日本任何酒店", note: "入住时领取；适合深夜抵达，或抵达的机场没有柜台" },
  { where: "附近邮局", detail: "全国都可以", note: "Sakura Mobile 建议住 Airbnb、不方便收件时使用" },
  { where: "住宅地址", detail: "日本全国都可领取，包括住宅地址", note: "住在亲友家或长租住处时" },
];

const pros = [
  "英文网站、英文结账与英文客服中心",
  "eSIM、实体 SIM 卡、随身 WiFi 三种方式，都在同一家公司",
  "au 无限流量 5G，或 docomo 每天 3 GB",
  "通过语音＋流量 eSIM，可以取得日本手机号码",
  "可在成田、羽田、关西或福冈领取，或寄到酒店",
];

const cons = [
  "价格是纯上网旅行 eSIM 的好几倍",
  "主要的 eSIM 与 SIM 卡套餐不附手机号码",
  "语音＋流量须在抵达后当面核验身份",
  "中国大陆、香港、澳门版 iPhone 完全无法使用 eSIM",
  "无限流量套餐的热点有整趟行程的额度，和手机本身使用不同",
];

const whoFor = [
  {
    title: "长期停留的旅客",
    desc: "eSIM 套餐有效期最长 90 天，实体 SIM 最长 93 天，并按天计价，所以停留六周也只要买一次，不必接连购买多个短期套餐。",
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
    title: "需要日本手机号码的旅客",
    desc: "日本旅行 eSIM 几乎都只能上网。Sakura Mobile 的语音＋流量 eSIM 是例外：抵达日本后当面核验身份，就能取得日本手机号码、短信与日本国内通话。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: "前往乡村与偏远地区的旅客",
    desc: "docomo 是日本乡村覆盖最广的运营商，每天 3 GB 套餐使用的就是 docomo 网络。如果要去东北、四国或九州乡村地区，请选这个套餐；无限流量套餐使用的是 au 网络。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "手机不能使用 eSIM 的人",
    desc: "有锁的手机、旧款手机，或中国大陆、香港、澳门版 iPhone，大多数旅行 eSIM 都用不了。Sakura Mobile 还有实体 SIM 卡和随身 WiFi 租赁可以改用。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

const setupSteps = [
  {
    title: "关闭手机上的其他 eSIM 与 SIM",
    desc: "这是 Sakura Mobile 设置说明的第一步：开始前，把 Sakura Mobile 以外的 eSIM 和实体 SIM 全部关闭，以免安装到错误的线路上。",
  },
  {
    title: "连上稳定的 WiFi",
    desc: "描述文件要通过网络下载，所以需要中途不会断线的连接。请使用酒店或家里的 WiFi，不要使用走动时容易断线的机场热点。",
  },
  {
    title: "生成二维码，然后扫描或长按",
    desc: "Sakura Mobile 以二维码形式发放 eSIM。显示二维码后，用要安装的手机扫描；如果二维码就在这部手机的屏幕上，长按即可。说明中没有手动输入 SM-DP+ 的步骤。",
  },
  {
    title: "Android 手机还要完成 APN 设置",
    desc: "Android 比 iPhone 多一步：名称 sakuramobile，APN vmobile.jp，用户名 sakura@sakuramobile.jp，密码 sakura，认证类型：PAP 或 CHAP，全部小写。",
  },
  {
    title: "按套餐选择正确的安装时间",
    desc: "无限流量可以在出发前安装，使用期从抵达日本后开始。每天 3 GB 套餐一安装就开始计算，所以请落地后再安装。语音＋流量在抵达前完全无法开通。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Sakura Mobile 可靠吗？",
    a: `可靠。Sakura Mobile 由 Og inc. 运营，地址为东京都新宿区西新宿 1-3-13 Zenken Plaza II，据该公司介绍，自 2014 年起已为超过 50 万名客户提供服务；注册与客服都用英文，套餐使用 docomo 与 au 网络，在关西机场和福冈机场设有自营柜台，在成田、羽田设有合作柜台（sakuramobile.jp/about-us，${R01_CHECKED_ISO} 查阅）。在 Trustpilot 上，${TRUSTPILOT_CHECKED}查阅时有 1,586 条评价，TrustScore 4.8。如果只是一两周、只需要上网的行程，它并不便宜：7 天旅行 eSIM 为 ${SAKURA_7.cap}（每天 3 GB）或 ${SAKURA_7.unlimited}（无限流量），含税。`,
  },
  {
    q: "Sakura Mobile 每天 3GB 还是无限流量，该选哪个？",
    a: `流量用得多就选无限流量：使用 au（KDDI）5G，没有每日上限，7 天 ${SAKURA_7.unlimited}、14 天 ${SAKURA_14.unlimited}（含税），套餐有效期 1–31 天，只有热点有额度（7 天套餐 6 GB，14 天 13 GB）。停留较久或要去乡村就选每天 3 GB：使用 docomo，7 天 ${SAKURA_7.cap}、14 天 ${SAKURA_14.cap}，套餐有效期最长 90 天，当天用满 3 GB 后降到 200 kbps，直到日本时间午夜。${R01_CHECKED_ISO} 在 sakuramobile.jp/travel/esim/ 查阅。`,
  },
  {
    q: "Sakura Mobile 和 Japan Wireless，无限流量选哪个更好？",
    a: `短期旅行选 Japan Wireless 更便宜：它的 KDDI 5G 无限流量 eSIM 7 天 ${yen(JW_7?.yen)}、14 天 ${yen(JW_14?.yen)}，Sakura Mobile 无限流量为 ${SAKURA_7.unlimited} 与 ${SAKURA_14.unlimited}，两者都没有每日流量上限。停留超过一个月（每天 3 GB 套餐最长 90 天）、需要实体 SIM 卡，或想通过语音＋流量 eSIM 取得日本手机号码，Sakura Mobile 更合适。Japan Wireless 于 ${JW_ESIM_RECHECKED}、Sakura Mobile 于 ${R01_CHECKED_ISO} 查阅。`,
  },
  {
    q: "Sakura Mobile eSIM 附日本手机号码吗？",
    a: `上网用的 eSIM 不附：每天 3 GB 与无限流量 eSIM 都只能上网。每天 3 GB 语音＋流量 eSIM（au）附日本手机号码、短信，以及日本国内通话（1–10 天套餐最多 120 分钟，61–90 天 480 分钟），7 天 ${SAKURA_7.voice}、14 天 ${SAKURA_14.voice}（含税），但开始使用前须在机场柜台或新宿办公室当面核验身份。居民可以用月租语音＋流量 SIM 或 eSIM 取得 070/080/090 号码。${R01_CHECKED_ISO} 在 sakuramobile.jp 查阅。`,
  },
  {
    q: "Sakura Mobile SIM 卡在哪里领取？",
    a: `可在成田、羽田、关西或福冈国际机场、Sakura Mobile 新宿办公室、你的酒店、附近邮局或住宅地址领取。最晚在领取日 3 天前下单，SIM 卡用完不需要寄回。上网 eSIM 不需要领取，通过邮件送达。${R01_CHECKED_ISO} 在 sakuramobile.jp/travel/sim/ 查阅。`,
  },
];

const related: RelatedItem[] = [
  { href: "/guides/esim/japan-phone-number-for-foreigners", title: "外国人的日本手机号码：070/080/090 套餐（英文）" },
  { href: "/guides/esim/japan-sim-card-for-students", title: "留学生日本 SIM 卡：套餐与在留卡（英文）" },
  { href: "/guides/esim/japan-sim-card-working-holiday", title: "打工度假日本 SIM 卡：套餐与规定（英文）" },
  { href: "/guides/esim/japan-home-internet-for-foreigners", title: "外国人的日本家用网络：价格与安装（英文）" },
  { href: "/guides/esim/japan-sim-card-long-term-stay", title: "日本长期停留 SIM 卡：90 天以上套餐（英文）" },
  { href: "/zh-cn/guides/esim/best-esim-japan", title: "日本eSIM推荐（2026）：流量卡方案比较与 Klook 日本 eSIM" },
  { href: "/zh-cn/guides/esim/airalo-japan-review", title: "Airalo 日本 eSIM 测评 2026：价格、网络与设置" },
  { href: "/guides/esim/japan-sim-card-vs-esim-2026", title: "日本 SIM 卡与 eSIM 2026：该买哪个？（英文）" },
  { href: "/guides/esim/pocket-wifi-vs-esim-japan", title: "日本随身 WiFi 与 eSIM（2026）：哪个更好？（英文）" },
  { href: "/guides/esim/esim-go-japan-review", title: "eSIM Go 日本测评 2026：最好的平价 eSIM？（英文）" },
];

const TITLE = "Sakura Mobile 日本 eSIM 评测 2026：eSIM 与 SIM 卡价格、是否可靠";
const H1 = "Sakura Mobile 评测 2026：eSIM 与 SIM 卡价格、是否可靠";
const DESC = `Sakura Mobile 日本 eSIM 评测：旅行 eSIM ${verdictPrices.sakuraTravelFrom} 起，7 天 ${verdictPrices.sakuraTravel7Days3Gb}（每天 3 GB）或无限流量 ${verdictPrices.sakuraTravel7DaysUnlimited}，SIM 卡 ${SIM_CARD_FROM} 起。2014 年起营业的东京公司。`;

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { href: "/zh-cn/guides/esim/best-esim-japan", label: "日本eSIM推荐" }, { label: "Sakura Mobile 评测" }];

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

/** The English page's EsimBrandCompare, in Chinese: Sakura's cheapest plan per trip against Simbye's. */
function BrandCompare() {
  const tag = pageTag(useRouter().pathname);
  const placement = ESIM_PLACEMENT.brandCompare;
  const rows: { trip: string; plan: EsimPlan; simbye: EsimPlan | null }[] = [];
  const add = (trip: string, days: number, plan: EsimPlan | null) => {
    if (plan) rows.push({ trip, plan, simbye: cheapestCovering("simbye", days, plan) });
  };
  for (const days of [3, 7, 15, 30]) add(`${days} 天`, days, cheapestCovering("sakura", days));
  if (!rows.every((r) => r.plan.unlimited)) add("7 天，无限流量", 7, cheapestUnlimited("sakura", 7));
  return (
    <section className={blocks.block} data-placement={placement}>
      <h2 className={blocks.heading}>Sakura Mobile、Simbye 与 Klook eSIM：同样的行程天数并排比较</h2>
      <p className={blocks.intro}>
        下表按行程天数列出 Sakura Mobile 最便宜的套餐，以及天数与流量至少相同的最便宜 Simbye 套餐。
      </p>
      <table className={blocks.table}>
        <thead>
          <tr>
            <th>行程</th>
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
                    {simbye.discountedUsd ? `（使用优惠码后：${formatUsd(simbye.discountedUsd)}）` : ""}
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
          购买 Simbye →
        </a>
        <KlookLink href={KLOOK_ESIM_URL} adPlacement={placement} className={blocks.buySecondary} target="_blank" rel={KLOOK_REL}>
          查看 Klook eSIM →
        </KlookLink>
        <a href={getProvider("sakura").affiliateUrl} className={blocks.buySecondary} target="_blank" rel="sponsored nofollow noopener">
          购买 Sakura Mobile →
        </a>
      </div>
      <p className={blocks.code}>
        所有 Simbye eSIM 套餐均可使用优惠码 <strong className={blocks.codeValue}>{SIMBYE_DISCOUNT_CODE}</strong> 享受{" "}
        {SIMBYE_DISCOUNT_PERCENT}% 折扣。点 Simbye 按钮会自动套用。
      </p>
      <p className={blocks.note}>
        价格为美元，{pricesCheckedAt}核实。各家无限流量套餐的高速额度不同，比较价格前请先确认套餐条件。Klook 在选择天数与流量前只显示
        US$1.05 起，没有说明是哪个套餐，所以不列出各套餐价格。以上为推广联盟链接。
      </p>
    </section>
  );
}

/** The English page's ProviderPlanTable for Sakura Mobile, in Chinese. */
function PlanTable() {
  const provider = getProvider("sakura");
  const note = (n?: string | null) =>
    !n ? null : n.startsWith("3 GB/day") ? "每天 3 GB 高速，之后降速（Docomo）" : n.startsWith("Unlimited on-device") ? "手机本身使用不限量（au/KDDI），热点按套餐天数设额度" : null;
  return (
    <div>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["套餐", "流量", "天数", "价格", "每 GB 价格"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sakuraPlans.map((plan) => (
                <tr key={plan.id}>
                  <td className={styles.tdProvider}>{planName(plan.name)}</td>
                  <td style={{ fontWeight: 700, color: plan.unlimited ? "var(--accent)" : "var(--sumi)", whiteSpace: "nowrap" }}>
                    {plan.unlimited ? "无限流量" : `${plan.gb} GB`}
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
        <span className={tools.liveBadge}><span className={tools.liveDot} /> 每天核实价格</span>
        <span>
          美元价格取自 {provider.name} 官方网站，{provider.fetchedAt ? dateLabel(provider.fetchedAt.slice(0, 10), LOCALE) : "尚未核实"}核实。{" "}
          <Link href="/zh-cn/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>比较所有服务商→</Link>
        </span>
      </p>
    </div>
  );
}

export default function ZhCnSakuraMobileReviewPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("sakura", ROUTE, "Sakura Mobile Travel eSIM", "日本公司的旅行 eSIM，有每天 3 GB 与无限流量套餐。"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-cn"] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>价格核实 {pricesCheckedAt}，更新 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Sakura Mobile 的旅行 eSIM {verdictPrices.sakuraTravelFrom} 起，7 天每天 3 GB（docomo）{" "}
            {verdictPrices.sakuraTravel7Days3Gb}，无限流量（au）{verdictPrices.sakuraTravel7DaysUnlimited}；SIM 卡{" "}
            {SIM_CARD_FROM} 起，均含税。这是一家面向访日旅客的日本公司，由东京新宿的 Og inc. 运营，自 2014 年起服务旅客，在成田、
            羽田、关西、福冈机场设有领取柜台（sakuramobile.jp，最近核实日期：{OPENING_CHECKED_ISO}）。
          </p>
          <div className={styles.heroBadges}>
            {["每天核实价格", "独立测评", "实体 SIM 与 eSIM"].map((t) => (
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
            申请 Sakura Mobile →
          </a>
          <a href={esimLink("simbye")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            短期旅行：Simbye eSIM →
          </a>
          <KlookLink href={KLOOK_ESIM_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            短期旅行：Klook eSIM →
          </KlookLink>
        </div>
        <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", margin: "0 0 1.5rem", lineHeight: 1.6 }}>
          要比价格？Simbye 日本 eSIM {SIMBYE_FROM} 起，优惠码 <strong>{SIMBYE_DISCOUNT_CODE}</strong> 可减{" "}
          {SIMBYE_DISCOUNT_PERCENT}%（价格数据 {pricesCheckedAt}核实）。{" "}
          <a href={esimLink("simbye")} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">
            查看 Simbye 日本套餐 →
          </a>{" "}
          Klook 价格随日期变动，这里不列出。
        </p>

        <section className={styles.bodySection} style={{ marginBottom: "1.5rem" }}>
          <h2 className={styles.sectionTitle}>Sakura Mobile 可靠吗？</h2>
          <p className={styles.bodyText}>
            可靠。Sakura Mobile 是由东京企业运营的通信服务，运营公司为位于新宿区西新宿的 Og inc.，据该公司介绍，自 2014 年起已为超过 50 万名客户提供服务。问题不在于信誉，而在于价格：如果是一两周、只需要上网的行程，它比纯上网 eSIM 贵。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>结论</td>
                    <td className={styles.ftEsim}>
                      <strong>可靠：在东京登记的运营公司，有办公室、机场柜台与英文客服。</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>运营公司</td>
                    <td className={styles.ftSim}>Og inc.，东京都新宿区西新宿 1-3-13 Zenken Plaza II 6 楼（邮编 160-0023）</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>营业起始</td>
                    <td className={styles.ftSim}>2014 年，按其自己的统计客户超过 50 万人</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>网络</td>
                    <td className={styles.ftSim}>旅行套餐使用 docomo 与 au（KDDI）；全部产品涵盖 docomo、au 与 SoftBank</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>客服</td>
                    <td className={styles.ftSim}>注册、套餐变更与技术支持都用英文；在关西机场和福冈机场设有自营柜台，成田、羽田有合作柜台，另有新宿办公室；可用海外信用卡付款</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>评价</td>
                    <td className={styles.ftSim}>
                      Trustpilot TrustScore 4.8，共 1,586 条评价（<a href={TRUSTPILOT_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>trustpilot.com</a>，{TRUSTPILOT_CHECKED}查阅）
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最近核实日期：{R01_CHECKED_ISO}。来源：<a href={SAKURA_ABOUT_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>sakuramobile.jp/about-us</a>。
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile 的 eSIM 和 SIM 卡该选哪个？</h2>
          <p className={styles.bodyText}>
            网络与套餐相同（docomo 每天 3 GB 或 au 无限流量），取得方式不同：eSIM 通过电子邮件以二维码形式提供，可选择 1–90 天的套餐；SIM 卡是在日本
            领取的实体卡，可选择 4–93 天的套餐。如果你的手机不能用 eSIM（包括中国大陆、香港、澳门版 iPhone），请选 SIM 卡；当天用满 3 GB 后，
            实体 SIM 卡的网速降至 1 Mbps，eSIM 的网速降至 200 kbps。
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile 多少钱？</h2>
          <p className={styles.bodyText}>
            旅行 eSIM {verdictPrices.sakuraTravelFrom} 起；7 天为 {verdictPrices.sakuraTravel7Days3Gb}（每天 3 GB）或{" "}
            {verdictPrices.sakuraTravel7DaysUnlimited}（无限流量），SIM 卡 {SIM_CARD_FROM} 起，均含税。附日本手机号码的月租套餐每月{" "}
            {verdictPrices.sakuraMonthly5Gb}，另加开通费 {verdictPrices.sakuraActivation}。
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile SIM 卡可以在机场领取吗？</h2>
          <p className={styles.bodyText}>
            可以。只要最晚在领取日 3 天前下单，就能在成田、羽田、关西、福冈 4 座机场的柜台领取。也可以寄到酒店或邮局；上网用的 eSIM
            完全不需要领取。
          </p>
        </section>

        {/* The English page's one-line Sakura lead and sign-up button, then the translated verdict box. */}
        <p className={styles.bodyText}>
          <strong>Sakura Mobile 一句话总结：</strong>旅行 eSIM <strong>{verdictPrices.sakuraTravelFrom} 起</strong>（7 天每天
          3 GB {verdictPrices.sakuraTravel7Days3Gb}，无限流量 {verdictPrices.sakuraTravel7DaysUnlimited}），附日本手机号码的
          <strong>月租语音＋流量套餐每月 {verdictPrices.sakuraMonthly5Gb} 起</strong>，另加开通费{" "}
          {verdictPrices.sakuraActivation}，均含税（sakuramobile.jp，{VERDICT_CHECKED}查阅）。要在 Sakura Mobile 自己的网站申请。
          如果是一两周、只需要上网的行程，直接买下表中的 Klook eSIM 更简单。
        </p>
        <p style={{ margin: "0 0 1.1rem" }}>
          <a href={SAKURA_AFFILIATE} className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
            申请 Sakura Mobile →
          </a>
        </p>
        <EsimVerdictBox route={ROUTE} locale="zh-cn" />

        <p className={styles.bodyText}>
          <strong>Sakura Mobile eSIM 有两种上网套餐：docomo 每天 3 GB，7 天 {SAKURA_7.cap}（14 天 {SAKURA_14.cap}）；au 无限流量，7 天 {SAKURA_7.unlimited}（14 天 {SAKURA_14.unlimited}），均含税。</strong>短期旅行想要最便宜、没有每日上限的流量，Japan Wireless 的 5G 无限流量 eSIM 7 天 {yen(JW_7?.yen)}；需要日本手机号码（语音＋流量 eSIM）、实体 SIM 卡，或停留超过一个月（每天 3 GB 最长 90 天），就选 Sakura Mobile（sakuramobile.jp {R01_CHECKED_ISO}、japan-wireless.com {JW_ESIM_RECHECKED} 查阅）。
        </p>
        <p className={styles.bodyText}>
          <strong>Sakura Mobile</strong> 是一家日本服务商，同时销售短期旅行套餐（<strong>Sakura Mobile eSIM</strong>{" "}
          <strong>7 天 ¥4,620</strong> 起，SIM 卡 ¥3,850 起）和面向在日居民的月租套餐：附 070/080/090 日本号码的{" "}
          <strong>Sakura Mobile SIM 卡</strong>或 eSIM，使用 docomo 网络，<strong>每月 ¥3,278</strong> 起，另加开通费 ¥5,500
          （含税，sakuramobile.jp，{PLANS_CHECKED}）。如果停留三个月或以上（留学、打工度假或工作），选月租套餐；几周到一个月，选旅行
          eSIM；只需要一两周上网的话，Simbye 或 Klook 这类纯上网 eSIM 更便宜。
        </p>

        <BrandCompare />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>套餐与价格</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 卖什么，每个套餐多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            产品分两类：按天购买的旅行套餐，以及给住在日本的人用的月租套餐。月租语音＋流量 SIM 或 eSIM 附日本手机号码，
            <strong>每月 ¥3,278</strong> 起；旅行 eSIM 一周 <strong>¥4,620</strong>。所有价格均含税。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>产品</th>
                    <th>天数</th>
                    <th>流量</th>
                    <th>价格（含税）</th>
                    <th>手机号码与通话</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>怎么选</td>
                    <td className={styles.ftEsim} colSpan={4}>
                      <strong>在日本停留一个月或以上，选月租 SIM 或 eSIM；两周以内、只需要上网，先比较纯上网 eSIM。</strong>
                      介于两者之间，选旅行 eSIM。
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
            最近核实日期：{PLANS_CHECKED_ISO}。依据 sakuramobile.jp 的{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>旅行 eSIM</a>、
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>旅行 SIM 卡</a>、
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>随身 WiFi 租赁</a>与
            <a href={SAKURA_MONTHLY_PRICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>月租价目表</a>
            页面。光纤另有初装费 ¥3,300–¥25,300（视建筑而定），家用 WiFi 为 ¥5,500。学生使用优惠码 &ldquo;studentdiscount&rdquo;
            可减月租开通费 ¥1,100。长期停留适合哪个月租档位，见{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={tools.inlineLink}>日本长期停留 SIM 卡（英文）</Link>；
            在留卡的办理顺序见{" "}
            <Link href="/guides/esim/japan-sim-card-working-holiday" className={tools.inlineLink}>打工度假 SIM 卡指南（英文）</Link>；
            家用网络见{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" className={tools.inlineLink}>外国人的日本家用网络（英文）</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概况</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 是什么？</h2>
          <p className={styles.bodyText}>
            Sakura Mobile 是专为外国访客打造、只做日本市场的 SIM 与 eSIM 服务商。和 Airalo 这类全球 eSIM 平台不同，它专做日本：套餐、
            机场柜台、设备兼容性检查工具和客服中心，都是为带着海外手机来日本的人设计的，而且全部使用英文。
          </p>
          <p className={styles.bodyText}>
            它销售三种产品。<strong>旅行 eSIM</strong> 以二维码发放，可用 1 到 90 天。<strong>旅行 SIM 卡</strong>是在机场领取或寄到
            酒店的实体卡，按固定天数销售，最长 93 天。<strong>随身 WiFi</strong> 租赁是给两种都不能用的手机的替代方案，Sakura Mobile
            标示每天 299 日元起（含税 329 日元），{OFFICIAL_CHECKED}查阅。这项租赁与其他日本随身 WiFi 公司的比较，见{" "}
            <Link href="/zh-cn/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>日本随身 WiFi 租赁</Link>。
          </p>
          <p className={styles.bodyText}>
            它的无限流量旅行 eSIM 使用 au（KDDI）5G，没有每日速度上限，但热点有按套餐天数设定的额度，从 1–3 天套餐的 2 GB 到 27–31
            天套餐的 30 GB（{HOTSPOT_CHECKED_ISO} 查阅）。它和 Simbye、Airalo、eSIM Go、Holafly 在价格与公平使用规定上的比较，见{" "}
            <Link href="/zh-cn/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>日本 eSIM 无限流量比较</Link>。
          </p>
          <p className={styles.bodyText}>
            和其他服务商比较之前要先知道：标准 eSIM 与 SIM 套餐只能上网。Sakura Mobile 把它们标为 &ldquo;没有电话号码，只能上网&rdquo;，
            和 Airalo 或 Holafly 一样。它多出来的是另售的<strong>语音＋流量 eSIM</strong>，附日本手机号码，但抵达日本后须当面核验身份。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>套餐类型</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 每天 3GB 还是无限流量，该选哪个？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            整天看视频、导航、视频通话，选无限流量（7 天 {SAKURA_7.unlimited}）；停留超过 31 天或要去乡村、想用 docomo，选每天 3 GB（{SAKURA_7.cap}）。这是两家运营商的两款不同产品，不是同一产品的两种容量：无限流量使用 au（KDDI），手机本身没有每日上限；每天 3 GB 使用 docomo，用满 3 GB 后降到 200 kbps，直到日本时间午夜。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>无限流量（au）</th>
                    <th>每天 3 GB（docomo）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>适合</td>
                    <td className={styles.ftEsim}><strong>31 天以内、每天大量使用</strong></td>
                    <td className={styles.ftEsim}><strong>用量少、需要 docomo 乡村覆盖，或停留 32–90 天</strong></td>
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
            最近核实日期：{R01_CHECKED_ISO}。来源：<a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>sakuramobile.jp/travel/esim/</a>（价格含税；热点额度取自同一页面的套餐列表）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow" data-placement="sakura-review-plan-table">
              申请 Sakura Mobile eSIM →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            实际怎么选：要去乡村地区，或每天 3 GB 明显够用、又更想用 docomo，选<strong>每天 3 GB</strong>。整天看视频、导航、视频通话，
            或想在出发前装好 eSIM、不想在机场手忙脚乱，选<strong>无限流量</strong>；但如果会和别人共用网络，先确认热点额度。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 要花多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            一周每天 3 GB <strong>¥4,620</strong>，无限流量 <strong>¥5,775</strong>；一个月分别为 <strong>¥9,900</strong> 与{" "}
            <strong>¥14,575</strong>。下表的日元金额来自 Sakura Mobile 自己公布的比较表，{YEN_PRICES_CHECKED}重新核对，7 天、10 天、30 天
            与其 eSIM 套餐页的含税价格一致；美元一栏是本站每日价格追踪中同一套餐的价格，最近更新于 {pricesCheckedAt}。同一笔订单购买两张
            或以上 eSIM 或 SIM 卡，自动减 10%。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>行程天数</th>
                    <th>每天 3 GB（docomo）</th>
                    <th>无限流量（au）</th>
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
            最近核实日期：{R01_CHECKED_ISO}（7 天、10 天与 30 天；另有 14 天，每天 3 GB {SAKURA_14.cap}，无限流量 {SAKURA_14.unlimited}）。来源：{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile 旅行 eSIM 页面
            </a>
            。3 天、5 天与 15 天三行取自 Sakura Mobile 的比较文章，{YEN_PRICES_CHECKED}查阅。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            关于税金：Sakura Mobile 的比较表每个套餐只列一个日元金额，没有标注是否含税；产品页则把主要价格两种都列出，旅行 eSIM 为
            &ldquo;from 1,250 JPY (1,375 JPY, tax incl.)&rdquo;，旅行 SIM 卡为 &ldquo;from 3,500 JPY (3,850 JPY, tax
            incl.)&rdquo;。7 天、10 天与 30 天的金额与 eSIM 套餐页的含税价格完全一致（税前 ¥4,200、¥5,100、¥9,000），所以表中金额请视为
            总价，并在结账时确认。15 天每天 3 GB 的金额在 {YEN_PRICES_CHECKED}的比较文章中误写为 &ldquo;7,1650&rdquo;，这里显示为
            ¥7,165，结账时请确认。Sakura Mobile 也说明只以日元收款，其他币种显示的价格仅供参考。
          </p>
          <div style={{ marginTop: "1.75rem" }}>
            <PlanTable />
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>细则</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 的无限流量真的不限量吗？</h2>
          <p className={styles.bodyText}>
            手机本身使用确实不限量。Sakura Mobile 把无限流量套餐描述为 &ldquo;High speed: unlimited&rdquo;，对手机上使用的流量没有列出
            公平使用限速。这并不常见，因为大多数日本 &ldquo;无限流量&rdquo; eSIM 其实是每日额度，用完就降速。
          </p>
          <p className={styles.bodyText}>
            限制在<strong>热点</strong>上。无限流量套餐可以开热点，但用的是另一个额度，按套餐天数设定，整趟行程共用，不会每天重置：1–3
            天套餐 2 GB，4 天 3 GB，7 天 6 GB，10 天 9 GB，15 天 15 GB，27–31 天套餐 30 GB。如果你要和旅伴或笔记本电脑共享网络，请按
            这个数字来选套餐，而不是看 &ldquo;无限流量&rdquo; 这几个字。{OFFICIAL_CHECKED}查阅。
          </p>
          <p className={styles.bodyText}>
            每天 3 GB 套餐的限制写得很清楚：当天超过 3 GB 不会断网，但 eSIM 会降到 200 kbps，实体 SIM 卡降到 1 Mbps，直到第二天
            额度恢复。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>通话与短信</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile eSIM 附日本手机号码吗？</h2>
          <p className={styles.bodyText}>
            上网用的 eSIM 不附；只有旅行用的每天 3 GB 语音＋流量 eSIM（7 天 {SAKURA_7.voice}、14 天 {SAKURA_14.voice}，含税，须当面核验身份）和月租套餐附号码（{R01_CHECKED_ISO} 查阅）。
          </p>
          <p className={styles.bodyText}>
            附号码的有两款产品：给居民的月租<strong>语音＋流量 SIM 或 eSIM</strong>，以及给访客的旅行<strong>每天 3 GB 语音＋流量
            eSIM</strong>。月租套餐提供一般的 070、080 或 090 号码，Sakura Mobile 表示可以用来开银行账户和租房；每月 ¥3,278 起，日本国内
            通话每 30 秒 16.5 日元，在日本接听免费（{PLANS_CHECKED}查阅）。和其他取得日本号码方式的比较，见{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" className={tools.inlineLink}>外国人的日本手机号码（英文）</Link>。
          </p>
          <p className={styles.bodyText}>
            旅行产品中，无限流量与每天 3 GB 上网套餐，无论 eSIM 还是实体 SIM，都标为 &ldquo;没有电话号码，只能上网&rdquo;。提供号码的
            旅行套餐是<strong>每天 3 GB 语音＋流量 eSIM</strong>，使用 au 5G，在同样每天 3 GB 的基础上，加上日本手机号码、短信与日本国内
            通话。
          </p>
          <p className={styles.bodyText}>
            通话时间按套餐天数设上限：10 天或以下的套餐，日本国内通话最多 <strong>120 分钟</strong>；11 到 30 天{" "}
            <strong>240 分钟</strong>；31 到 60 天 <strong>360 分钟</strong>；61 到 90 天 <strong>480 分钟</strong>。
          </p>
          <p className={styles.bodyText}>
            根据 Sakura Mobile 的说明，该套餐有两个使用条件。根据日本法律，语音＋流量 eSIM 在开始服务前须<strong>当面核验身份</strong>，
            而且<strong>抵达日本前无法开通</strong>，使用期在你落地并完成核验后才开始。所以这是要提前下单、入境后才开通的套餐，不能在出发
            前一晚设置好。{OFFICIAL_CHECKED}查阅。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>设置指南</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile eSIM 怎么设置？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            先关闭其他线路、连上稳定的 WiFi，再扫描二维码；Sakura Mobile 的设置说明没有手动输入 SM-DP+ 的方式。之后 Android 要手动填写
            APN，iPhone 不需要。全部五个步骤，最容易出错的是<em>什么时候</em>安装。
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
            步骤与 APN 值于 {OFFICIAL_CHECKED}在 Sakura Mobile 旅行 eSIM 设置说明中查阅。{" "}
            <Link href="/zh-cn/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>
              日本 eSIM 设置完整教程 →
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>兼容性</span>
          <h2 className={styles.sectionTitle}>哪些手机能用 Sakura Mobile？</h2>
          <p className={styles.bodyText}>
            有两个条件，还有一个很多旅客会忽略的例外。手机必须<strong>无锁（SIM-free）</strong>，Sakura Mobile 建议购买前先确认；
            要用 eSIM，手机还必须支持 eSIM。
          </p>
          <p className={styles.bodyText}>
            例外是在中国大陆、香港及澳门销售的 Apple 设备。Sakura Mobile 明确表示{" "}
            <strong>中国大陆、香港和澳门版 iPhone 与 Apple Watch 不兼容 eSIM</strong>。这些机型出厂就没有 eSIM，任何服务商都无法解决。
            如果你用的是这类手机，请改用实体旅行 SIM 卡；如果手机还有锁，就用随身 WiFi。Sakura Mobile 网站有设备兼容性检查工具，付款前
            请先查。{OFFICIAL_CHECKED}查阅。
          </p>
          <p className={styles.bodyText}>
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>
              哪些 iPhone 能用日本 eSIM（英文）→
            </Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>SIM 与 eSIM</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 的 SIM 卡和 eSIM 哪个更好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            几乎所有人都适合 eSIM：不用寄送、不用等待，出发前就能装到手机上。<strong>Sakura Mobile SIM 卡</strong>更好的情况有三种：
            手机不能用 eSIM；手机是中国大陆、香港或澳门版 iPhone；或想要较宽松的限速，因为当天用满 3 GB 后，实体 SIM 降到 1 Mbps，eSIM
            降到 200 kbps。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>旅行 eSIM</th>
                    <th>旅行 SIM 卡</th>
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
            于 {OFFICIAL_CHECKED}在 Sakura Mobile 的 eSIM 与 SIM 卡页面查阅。{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" className={tools.inlineLink}>
              日本 SIM 卡与 eSIM，所有服务商比较（英文）→
            </Link>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.6rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            因为语音＋流量产品，Sakura Mobile 也出现在日本号码是关键的三个页面：{" "}
            <Link href="/guides/esim/japan-esim-students" className={tools.inlineLink}>学生与长期留学（英文）</Link>、
            <Link href="/guides/esim/japan-esim-business" className={tools.inlineLink}>商务出行（英文）</Link>与
            <Link href="/guides/esim/japan-esim-android" className={tools.inlineLink}>Android 手机（英文）</Link>；
            Sakura Mobile 的套餐在 Android 手机上也需要手动设置 APN。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>如何下单</span>
          <h2 className={styles.sectionTitle}>怎么申请 Sakura Mobile，又怎么拿到手？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            所有产品都在线用英文申请。上网 eSIM 通过邮件送达，不用领取；实体 SIM 卡须最晚在领取日 3 天前下单；凡是附日本手机号码的产品
            都要核验身份。已有登记住址的在留卡，可以在线核验；只有护照，就要到柜台当面核验。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>产品</th>
                    <th>下单</th>
                    <th>取得方式</th>
                    <th>开始时间／归还</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>最快的方式</td>
                    <td className={styles.ftEsim} colSpan={3}>
                      <strong>纯上网旅行 eSIM：下单、打开邮件、生成二维码，无需领取，也无需核验身份。</strong>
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
            最近核实日期：{PLANS_CHECKED_ISO}。依据{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>旅行 eSIM</a>、
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>旅行 SIM 卡</a>、
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>随身 WiFi 租赁</a>与
            <a href={SAKURA_VOICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>月租语音＋流量</a>
            页面。持留学签证入境的学生，可参考{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" className={tools.inlineLink}>留学生日本 SIM 卡（英文）</Link>
            ，其中按学期日程说明了办理在留卡的时间。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>领取</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile SIM 卡在哪里领取？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            可在<strong>成田、羽田、关西或福冈</strong>机场柜台、Sakura Mobile 新宿办公室、你的酒店、附近邮局或住宅地址领取，Sakura Mobile 寄送范围覆盖日本全国。
            最晚在<strong>领取日 3 天前</strong>下单，用完后也不需要寄回。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>地点</th>
                    <th>Sakura Mobile 提供的服务</th>
                    <th>适合情况</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>怎么选</td>
                    <td className={styles.ftEsim} colSpan={2}>
                      <strong>在成田、羽田、关西或福冈落地，选机场柜台；其他机场，寄到酒店。</strong>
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
            最近核实日期：{R01_CHECKED_ISO}。来源：<a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>sakuramobile.jp/travel/sim/</a> 与 /about-us/。随身 WiFi 也以同样的方式领取与归还。
          </p>
        </section>

        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>评估</span>
          <h2 className={styles.sectionTitle}>优点与缺点</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>优点</p>
              <ul className={styles.pickList}>
                {pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>缺点</p>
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
          <h2 className={styles.sectionTitle}>Sakura Mobile 的评价如何？</h2>
          <p className={styles.bodyText}>
            Sakura Mobile 在 Trustpilot 的 TrustScore 为 4.8（满分 5），共 1,586 条评价，{TRUSTPILOT_CHECKED}查阅。这个分数评的是服务，
            不会改变下方比较中它与纯上网 eSIM 的价格差距，而这个差距正是考虑其他服务商的主要原因。{" "}
            <a href={TRUSTPILOT_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              查看 Trustpilot 评价 →
            </a>
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>适合谁</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 值得买吗？哪些人不需要？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            对下面四类旅客来说值得，因为他们需要纯上网 eSIM 平台无法提供的服务。如果你的行程是在大城市玩一两周、手机支持 eSIM、只需要
            上网，就不需要它：{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan" className={tools.inlineLink}>日本eSIM推荐</Link>与{" "}
            <Link href="/zh-cn/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>Reddit eSIM 建议核对</Link>
            都列出了更便宜的选择，{" "}
            <Link href="/guides/esim" className={tools.inlineLink}>日本 eSIM 指南（英文）</Link>则说明怎么在出发前准备好日本 eSIM。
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

        {/* R01 (12 Dec 2026): the English page's table 2 — Sakura Mobile against Japan Wireless, Klook and Simbye at 7 and 14 days, one checkout per row. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比较</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 和 Japan Wireless：无限流量选哪个更好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            短期旅行选 Japan Wireless：它的 5G 无限流量 eSIM 7 天 {yen(JW_7?.yen)}、14 天 {yen(JW_14?.yen)}，Sakura Mobile 为 {SAKURA_7.unlimited} 与 {SAKURA_14.unlimited}，两者都没有每日流量上限。停留一个月以上、需要 SIM 卡或日本手机号码，选 Sakura Mobile；每日高速额度够用的话，Simbye 与 Klook 更便宜。Klook 价格随日期变动，这里不列出。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>eSIM</th>
                    <th>7 天</th>
                    <th>14 天</th>
                    <th>每日高速额度</th>
                    <th>网络</th>
                    <th>日本手机号码</th>
                    <th>取得方式</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>怎么选</td>
                    <td className={styles.ftEsim} colSpan={7}>
                      <strong>长期停留或需要手机号码＝Sakura Mobile／短期旅行无限流量＝Japan Wireless／最便宜＝Simbye 或 Klook。</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Sakura Mobile 无限流量</td>
                    <td className={styles.tdPrice}>{SAKURA_7.unlimited}</td>
                    <td className={styles.tdPrice}>{SAKURA_14.unlimited}</td>
                    <td className={styles.ftSim}>没有（热点按套餐 6 GB／13 GB）；每天 3 GB 套餐最长 90 天</td>
                    <td className={styles.ftSim}>au（KDDI）5G；每天 3 GB 为 docomo</td>
                    <td className={styles.ftSim}>只有语音＋流量 eSIM 附号码（{SAKURA_7.voice}／{SAKURA_14.voice}）</td>
                    <td className={styles.ftSim}>邮件链接，或在机场、酒店、邮局领取 SIM 卡</td>
                    <td>
                      <a href={SAKURA_AFFILIATE} className={styles.tdLink} target="_blank" rel="noopener noreferrer nofollow" data-placement="sakura-review-compare-sakura">
                        申请 Sakura Mobile →
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Japan Wireless 5G 无限流量</td>
                    <td className={styles.tdPrice}>{yen(JW_7?.yen)}</td>
                    <td className={styles.tdPrice}>{yen(JW_14?.yen)}</td>
                    <td className={styles.ftSim}>没有（极大量使用适用公平使用规定；热点每天 1 GB）</td>
                    <td className={styles.ftSim}>KDDI 5G</td>
                    <td className={styles.ftSim}>不提供，只能上网</td>
                    <td className={styles.ftSim}>购买后立即取得二维码</td>
                    <td>
                      <a href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL} data-placement="sakura-review-compare-jw">
                        Japan Wireless eSIM →
                      </a>
                      <JwCouponNote locale="zh-cn" product="esim" inline />
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>{KLOOK_NAME}</td>
                    <td className={tools.tdMuted}>{KLOOK_PRICE_UNKNOWN}</td>
                    <td className={tools.tdMuted}>{KLOOK_PRICE_UNKNOWN}</td>
                    <td className={styles.ftSim}>无限流量套餐：每天 10 GB，之后 128 kbps</td>
                    <td className={styles.ftSim}>SoftBank 5G（按天计费套餐）／IIJ（Docomo）4G LTE（总量型套餐）</td>
                    <td className={styles.ftSim}>不提供，只能上网</td>
                    <td className={styles.ftSim}>二维码凭证</td>
                    <td>
                      <KlookLink href={KLOOK_ESIM_URL} className={styles.tdLink} target="_blank" rel={KLOOK_REL}>
                        Klook eSIM →
                      </KlookLink>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Simbye 无限流量</td>
                    <td className={styles.tdPrice}>{simbyeLabel(simbyeUnl7)}</td>
                    <td className={styles.tdPrice}>{simbyeLabel(simbyeUnl14)}</td>
                    <td className={styles.ftSim}>每天 2 GB 高速，之后 1 Mbps</td>
                    <td className={styles.ftSim}>{network(getProvider("simbye").network)}</td>
                    <td className={styles.ftSim}>不提供，只能上网</td>
                    <td className={styles.ftSim}>只有 eSIM；优惠码 {SIMBYE_DISCOUNT_CODE} 减 {SIMBYE_DISCOUNT_PERCENT}%</td>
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
            最近核实日期：Sakura Mobile 为 {R01_CHECKED_ISO}（<a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>sakuramobile.jp/travel/esim/</a>，含税）；Japan Wireless 为 {JW_ESIM_RECHECKED}（<a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>japan-wireless.com/esim/choosePlan</a>，页面所列日元价格）；Simbye 美元价格来自其价格数据，{pricesCheckedAt}核实（Simbye 只卖 15 天，没有 14 天）；Klook 商品信息于 {KLOOK_SPECS_CHECKED}查阅。所有日本 eSIM 的整体排名见 <Link href="/zh-cn/guides/esim/best-esim-japan" className={tools.inlineLink}>日本eSIM推荐</Link>，Japan Wireless 的套餐详情见 <Link href="/guides/esim/japan-wireless-esim-review" className={tools.inlineLink}>Japan Wireless eSIM 评测（英文）</Link>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>短期旅行、只需要上网？</strong>想要没有每日上限就选 Japan Wireless，每日额度够用就选 Simbye 或 Klook eSIM。<strong>需要日本手机号码、实体 SIM，或要在日本停留一个月以上？</strong>那就选 Sakura Mobile。额外的费用换来的是其他三家服务商无法提供的服务。已经在用 Airalo 应用的话，Airalo {AIRALO_FROM} 起，Sakura Mobile 为 {FROM} 起。Klook 商品页于 {KLOOK_CHECKED}查阅。
          </p>
        </section>

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>结论</span>
          <h2 className={styles.sectionTitle}>总评</h2>
          <p className={styles.verdictText}>
            Sakura Mobile 提供的是其他 eSIM 平台所没有的服务：一家可以用英文办理的日本运营商转售商，三种上网方式，以及短期访客取得日本手机号码的
            几乎唯一可行途径。如果你要停留一个月以上、要去大城市以外很远的地方，或手机不能用 eSIM，就值得考虑 Sakura Mobile。
          </p>
          <p className={styles.verdictText}>
            价格确实更高：{FROM} 起（{pricesCheckedAt}核实），是 Airalo 入门套餐（{AIRALO_FROM}）的好几倍。多付的钱换来 docomo 或 au
            5G、机场柜台、用英文回答的客服中心，以及可以选择要号码。对有这些需求的旅客来说，值得支付这笔额外费用；如果只是在东京用一周上网，显然不值得。
          </p>
          <p className={styles.verdictText}>
            购买前有两点需要注意。选<strong>套餐</strong>要和选服务商一样仔细：无限流量是 au，可在出发前安装；每天 3 GB 是 docomo，
            一安装就开始计算。另外，如果有人要用你的手机热点上网，请按热点额度来选天数，而不是看 &ldquo;无限流量&rdquo; 这几个字。
          </p>
          <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            申请 Sakura Mobile →
          </a>
        </section>

        <FaqList items={faqItems} />

        <Related items={related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>比较所有日本 eSIM</h2>
            <p className={styles.ctaBannerDesc}>
              看看 Sakura Mobile 与 Airalo、Holafly、eSIM Go 在价格、网络覆盖与功能上的比较。
            </p>
            <Link href="/zh-cn/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              查看日本eSIM推荐 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
