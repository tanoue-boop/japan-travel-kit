import Head from "next/head";
import Link from "next/link";
import EsimUseCaseTable from "../../../../components/EsimUseCaseTable";
import EsimBuyGuide from "../../../../components/EsimBuyGuide";
import { esimPicksCopy } from "../../../../lib/esim-picks-copy";
import styles from "../../../../styles/BestEsimJapan.module.css";
import tools from "../../../../styles/Tools.module.css";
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
import SimbyeOffer from "../../../../components/SimbyeOffer";
import { simCards } from "../../../../lib/sim-cards";
import {
  allEsimPlans,
  cheapestAtLeastGb,
  cheapestPlan,
  cheapestUnlimited,
  formatUsd,
  getProvider,
  latestCheckedAt,
  type EsimPlanRow,
  type EsimProviderId,
} from "../../../../lib/esim-prices";
import { klookEsim } from "../../../../lib/klook-links";
import { cnKlookEsim } from "../../../../lib/klook-links-zh-cn";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { KLOOK_ESIM_FACTS } from "../../../../lib/klook-esim-facts";
import { JSONLD_LANG, dateLabel } from "../../../../lib/i18n";
import EsimVerdictBox from "../../../../components/EsimVerdictBox";
import { SilkroamCompareNote, SilkroamCompareRow, SilkroamJapanOnlyCell, silkroamColumn } from "../../../../components/SilkroamCompareRow";
import EsimSixCompare, { sixCompareFacts } from "../../../../components/EsimSixCompare";

const SIX = sixCompareFacts();
import BookingEsimCard from "../../../../components/BookingEsimCard";
import JwCouponNote from "../../../../components/JwCouponNote";
import { EsimPartnerTrio, RoamingVsEsim } from "../../../../components/EsimRoamingCompare";
import { JW_ESIM_4G_FIXED, JW_ESIM_5G_UNLIMITED, JW_ESIM_PLANS_URL, JW_ESIM_READ_1216, JW_REL } from "../../../../lib/japan-wireless";

/**
 * Simplified Chinese edition of /guides/esim/best-esim-japan. Mirrors the English page
 * block by block as of 2026-11-05 — same sections, tables, CTAs and FAQ — and computes
 * every price from lib/esim-prices.ts with the same functions, so no figure is added
 * or copied by hand; only the words around them are localised.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/esim/best-esim-japan";
// 14 Nov 2026 (R02): same direction as the English page — year, the count compared and
// "价格表" in the title, the answer by use in the description.
// P01 (5 Dec 2026): aligned with the other editions — the query words first, then "6 家" and price.
const TITLE = "日本eSIM推荐 2026：日本流量卡 7 家价格对比";
const DESC = `日本eSIM推荐 2026：7 家日本流量卡价格对比，多数行程选 Simbye（10 GB ${
  cheapestAtLeastGb("simbye", 10) ? formatUsd(cheapestAtLeastGb("simbye", 10)!.priceUsd) : ""
}），要日本号码选 Sakura Mobile。`;
/** The day the Sakura Mobile and Holafly phone-number and hotspot terms were re-read (English COMPARE_CHECKED_ISO). */
const COMPARE_CHECKED = dateLabel("2026-11-14", LOCALE);

const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "22 Oct 2026" (the English constants' format) -> "2026年10月22日". */
function enDate(s: string): string {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  const mi = m ? EN_MONTHS.indexOf(m[2]) + 1 : 0;
  return m && mi ? dateLabel(`${m[3]}-${mi}-${m[1]}`, LOCALE) : s;
}

/** The price job's ISO timestamp, as the same UTC calendar day formatDate() prints. */
function isoDate(iso: string | null): string {
  if (!iso) return "尚未核查";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "未知";
  return dateLabel(`${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`, LOCALE);
}

const pricesCheckedAt = isoDate(latestCheckedAt());
const SPECS_CHECKED = enDate("29 Oct 2026");
const KLOOK_SPECS_CHECKED = enDate(klookEsim.specsCheckedAt);
const KLOOK_CHECKED = enDate(klookEsim.checkedAt);
// Simbye joined after the others, so its rows have their own date (the English SIMBYE_SPECS_CHECKED_AT).
const SIMBYE_CHECKED = dateLabel("2026-11-05", LOCALE);

/** "10 GB / 30 days" -> "10 GB／30 天"; "Unlimited / 7 days" -> "无限流量／7 天". Figures untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "无限流量").replace(/(\d+) days?$/, "$1 天").replace(" / ", "／");
}

/** The provider's network string from the price data, with its English connectives in Chinese. */
function networkLabel(s: string): string {
  return s.replace(/ ?\(\+2 others\)/g, "（另有 2 家）").replace(/\(Unlimited\)/g, "（无限流量）").replace(/ or /g, " 或 ").replace(/\/day/g, "/天");
}

// The plan table is English-only, so links to it are labelled as English.
const PLANS_HREF = "/zh-cn/guides/esim/japan-esim-data-plans";

const HOLAFLY_ALT = {
  esimId: "airalo" as EsimProviderId,
  ctaLabel: "获取 Airalo 无限流量 eSIM →",
  note: "Holafly 无法通过我们的链接购买——Airalo 是我们推荐的替代选择。",
};

/** Chinese copy of the default in components/SimbyeOffer.tsx. {plan} prints the feed's English plan name. */
const SIMBYE_OFFER = {
  label: "Simbye 优惠：",
  text: "优惠码 {code} 可让每个 eSIM 套餐立减 {percent}%：{plan} 定价 {list}，使用优惠码后 {price}。",
  cta: "获取 Simbye eSIM →",
};

type TopPick = {
  id: string;
  esimId: EsimProviderId;
  rank: number;
  name: string;
  bestFor: string;
  badgeCls: string;
  target: string;
  summary: string;
  pros: string[];
  cons: string[];
  ctaLabel: string;
  ctaAlt?: typeof HOLAFLY_ALT;
  /** One line of fact for why the pick sits where it does, with live prices in it. */
  why: () => string;
};

const tenGb = (id: EsimProviderId) => {
  const plan = cheapestAtLeastGb(id, 10);
  return plan ? formatUsd(plan.priceUsd) : "—";
};

// Summary / pros / cons are lib/sim-cards.ts in Chinese; rating, voice and SIM flags are read from it.
const topPicks: TopPick[] = [
  {
    id: "simbye-japan",
    esimId: "simbye",
    rank: 1,
    name: "Simbye 日本 eSIM",
    bestFor: "结论：多数行程首选，10 GB 最便宜",
    badgeCls: styles.pickBadgeGreen,
    target: "只需要数据的大多数旅客，任何行程都适用。",
    summary: "纯数据的日本 eSIM，使用 NTT docomo、KDDI/au、SoftBank 与 Rakuten Mobile 网络，固定流量套餐从 1 GB 到 50 GB，无限流量套餐每天前 2 GB 全速。价格数据中的每个套餐都允许开热点。",
    pros: ["固定流量套餐的定价是五家中最低", "四家日本运营商，自动选择", "每个日本套餐都允许开热点", "50 GB 套餐有效期 180 天"],
    cons: ["纯数据（没有日本号码、通话或短信）", "无限流量套餐每天超过 2 GB 后降到 1 Mbps", "无限流量套餐无法充值"],
    ctaLabel: "获取 Simbye eSIM →",
    why: () =>
      `定价是五家中最低：10 GB 为 ${tenGb("simbye")}，eSIM Go 是 ${tenGb("esimgo")}、Airalo 是 ${tenGb("airalo")}；使用四家日本运营商网络，并允许开热点。`,
  },
  {
    id: "airalo-japan",
    esimId: "airalo",
    rank: 2,
    name: "Airalo 日本 eSIM",
    bestFor: "App 与客服首选",
    badgeCls: styles.pickBadgeBlue,
    target: "注重 App 体验、在线即时客服及不限量热点共享的游客。",
    summary: "全球最大的 eSIM 平台，用户超过 1,000 万。出发前先安装，抵达日本后即可启用——不用排队，也不用实体 SIM。",
    pros: ["全球最大的 eSIM 平台", "出发前就能完成启用设置", "套餐从 1 GB 到无限流量、3 到 30 天", "超过 1,000 万旅客使用"],
    cons: ["纯数据（不含语音通话或短信）", "需要支持 eSIM 的手机"],
    ctaLabel: "获取 Airalo eSIM →",
    why: () =>
      `10 GB 要 ${tenGb("airalo")}，比较贵，但无限流量套餐每天前 3 GB 全速、热点共享没有限制，还有 24 小时在线即时客服。`,
  },
  {
    id: "holafly-japan",
    esimId: "holafly",
    rank: 3,
    name: "Holafly 日本 eSIM",
    bestFor: "无限流量首选",
    badgeCls: styles.pickBadgeOrange,
    target: "高流量需求用户：远程办公、直播或每天进行视频通话的人。",
    summary: "无限流量 eSIM，无需随时关注剩余流量。很受需要随时在线的欧美旅客欢迎。",
    pros: ["手机本身流量不限", "套餐天数 1 到 90 天任选", "受美国与欧洲旅客欢迎", "扫二维码即可设置"],
    cons: ["纯数据（不含通话或短信）", "热点每天上限 1 GB", "比有流量上限的套餐贵"],
    ctaLabel: "获取 Holafly eSIM →",
    ctaAlt: HOLAFLY_ALT,
    why: () =>
      `只卖无限流量，${formatUsd(cheapestUnlimited("holafly")?.priceUsd ?? 0)} 起，手机本身没有每日限速门槛；排在 Airalo 之后，因为热点每天上限 1 GB，而且我们没有它的链接。`,
  },
  {
    id: "esim-go-japan",
    esimId: "esimgo",
    rank: 4,
    name: "eSIM Go 日本（Breeze）",
    bestFor: "流量最大",
    badgeCls: styles.pickBadgeBlue,
    target: "预算有限，或计划在一次行程中游览多个亚洲国家的游客。",
    summary: "覆盖 190 多个国家、性价比极高的 eSIM，通过 eSIM Go 的消费者品牌 Breeze 销售。适合预算有限，或一次旅行前往多个国家的游客。",
    pros: ["短期无限流量套餐，1 天起", "190 多个国家可用", "扫二维码即时启用", "非常适合多国行程"],
    cons: ["纯数据（不含语音或短信）", "品牌知名度不如 Airalo 或 Holafly", "需要支持 eSIM 的手机"],
    ctaLabel: "获取 eSIM Go →",
    why: () =>
      `10 GB 为 ${tenGb("esimgo")}，而且是这里唯一有 100 GB、200 GB 套餐与 1 天起无限流量套餐的服务商。`,
  },
  {
    id: "sakura-mobile",
    esimId: "sakura",
    rank: 5,
    name: "Sakura Mobile 旅游 eSIM",
    bestFor: "长期停留首选",
    badgeCls: styles.pickBadgeGreen,
    target: "停留一个月以上、需要语音通话与英文客服的人。",
    summary: "适合长期停留、需要英语客服的游客的日本本地服务商。旅游 eSIM 有每日 3 GB 或无限流量；实体 SIM 套餐可加语音。",
    pros: ["完整的英语客服", "提供可语音通话的 SIM 套餐（实体 SIM）", "实体 SIM 或 eSIM 均可", "最适合停留 1 个月以上"],
    cons: ["价格比纯数据转售商高", "首次设置稍慢"],
    ctaLabel: "获取 Sakura Mobile →",
    why: () =>
      "价格在五家中最高，但它是五家里唯一卖日本号码（含通话与短信）的，也是唯一有实体 SIM 的。",
  },
];

/**
 * Cheapest plan that covers a trip of `days` days needing `gb` GB in total — the
 * English page's own rule: Holafly left out (no link to it), daily-capped plans
 * measured on cap × trip days.
 */
function cheapestForTrip(days: number, gb: number): EsimPlanRow | null {
  const rows = allEsimPlans
    .filter((p) => {
      if (p.providerId === "holafly") return false;
      if (p.days < days) return false;
      if (p.unlimited) return true;
      if (p.dailyCapGb) return p.dailyCapGb * days >= gb;
      return (p.gb ?? 0) >= gb;
    })
    .sort((a, b) => a.priceUsd - b.priceUsd || a.days - b.days);
  return rows[0] ?? null;
}

function tripPlanLabel(days: number, gb: number): string {
  const p = cheapestForTrip(days, gb);
  return p ? `${p.provider} ${planName(p.name)} — ${formatUsd(p.priceUsd)}` : "—";
}

const SHORT_TRIP_PLAN = cheapestAtLeastGb("simbye", 10);
const LONG_TRIP_PLAN = cheapestAtLeastGb("simbye", 20);
const SIMBYE_UNLIMITED = cheapestUnlimited("simbye", 7);
const ESIMGO_UNLIMITED = cheapestUnlimited("esimgo", 7);
const AIRALO_UNLIMITED = cheapestUnlimited("airalo", 7);
const SAKURA_DAILY_LONG = allEsimPlans.find((p) => p.id === "sakura-90-gb-30-days") ?? null;

/** "$13.99（10 GB／30 天）", or "—". */
function planLabel(plan: { priceUsd: number; name: string } | null): string {
  return plan ? `${formatUsd(plan.priceUsd)}（${planName(plan.name)}）` : "—";
}

const itineraryPicks = [
  {
    trip: "10 天以内、一般观光用量",
    pick: "Simbye 固定流量套餐",
    detail: () =>
      `${planLabel(SHORT_TRIP_PLAN)}——10 GB 对十天的行程来说是每天 1 GB 还有富余。Simbye 的价格数据列出 NTT docomo、KDDI/au、SoftBank 与 Rakuten Mobile，日本页面也写明“你不需要手动选网络”。允许开热点。`,
  },
  {
    trip: "2 到 4 周",
    pick: "注重总流量选 Simbye，偏好每日固定额度选 Sakura Mobile",
    detail: () =>
      `${planLabel(LONG_TRIP_PLAN)} 按每天 1 GB 计可用 20 天，同样使用这四家运营商网络。如果你更希望每天重新获得一份高速流量额度，Sakura Mobile 的每日 3 GB 系列使用 Docomo 5G 网络——${planLabel(SAKURA_DAILY_LONG)}——只有在单日用超过 3 GB 后才会降到 200 kbps。`,
  },
  {
    trip: "日本乡村、山区、离岛",
    pick: "使用 Docomo 网络的套餐，或支持四家日本运营商网络的套餐",
    detail: () =>
      "Sakura Mobile 的每日 3 GB 套餐使用 Docomo 5G 网络，Simbye 与 eSIM Go 则是多家运营商自动选择。Airalo 的日本页面显示 SoftBank 为主要网络，另有两家页面未列名称（核查日期 2026年11月1日）；Klook 的商品页上，按天计的套餐使用 SoftBank 5G 网络，总流量套餐使用 docomo 4G LTE 网络。",
  },
  {
    trip: "无限流量——远程办公、看视频、笔记本电脑开热点",
    pick: "看价格选 Simbye Unlimited；要更多全速流量选 eSIM Go Premium 或 Airalo Unlimited",
    detail: () =>
      `Simbye 的 ${planLabel(SIMBYE_UNLIMITED)} 是一周套餐中定价最低的，每天前 2 GB 全速，之后 1 Mbps。eSIM Go 的 ${planLabel(ESIMGO_UNLIMITED)} 全速可用 5 天 30 GB、10 天 60 GB 或 15 天 90 GB，之后“速度会降低（但仍足以播放 720p 视频）”，而且“每个套餐都支持热点共享”。Airalo 的 ${planLabel(AIRALO_UNLIMITED)} 每天前 3 GB 全速，之后以 1 Mbps 使用到 24 小时重置，并写明“热点共享与连接设备数量没有限制”。`,
  },
  {
    trip: "需要日本电话号码",
    pick: "Sakura Mobile 语音＋数据 eSIM",
    detail: () =>
      "六家里唯一带日本号码、通话与短信的套餐：au（KDDI）5G、每天 3 GB，1～10 天套餐含 120 分钟通话、11～30 天含 240 分钟、31～60 天含 360 分钟、61～90 天含 480 分钟。它需要在日本现场完成身份证件核验，使用期在核验之后才开始，而不是抵达日本就开始。",
  },
  {
    trip: "一次旅行同时前往日本和韩国或台湾",
    pick: "改买亚洲区域 eSIM，而不是日本专用",
    detail: () =>
      "Airalo 的 Asia eSIM 覆盖“18 个国家与网络”，名单中包括日本、韩国与台湾；Breeze 的 eSIM Asia 覆盖“13 个国家与网络”，所查阅的页面上没有国家名单。两者都是独立产品，和本页标价的日本套餐不同。",
  },
];

/** 0.5 GB / 1 GB a day planning figures — arithmetic, as on the English page. */
const dataNeedRows = [10, 14, 21].map((days) => ({
  days,
  light: days * 0.5,
  normal: days,
}));

const networkRows = [
  {
    provider: "Simbye",
    carriers: networkLabel(getProvider("simbye").network),
    how: "运营商以 Simbye 价格数据所列为准；其日本页面写明“你不需要手动选网络”，并说明 50 GB 套餐只使用 NTT Docomo 网络。允许开热点。纯数据。",
    checked: SIMBYE_CHECKED,
  },
  {
    provider: "Airalo（Moshi Moshi Japan）",
    carriers: "SoftBank（主要网络），另有 2 家页面未列名称",
    how: "日本产品页把 SoftBank 列为主要网络，并显示“+2 others”但未列出名称。纯数据。",
    checked: enDate("1 Nov 2026"),
  },
  {
    provider: "eSIM Go（Breeze）",
    carriers: "NTT Docomo、KDDI、Rakuten Mobile、SoftBank",
    how: "“你的设备会自动连上信号最强的网络。”纯数据——“不含短信或语音通话。”",
    checked: SPECS_CHECKED,
  },
  {
    provider: "Sakura Mobile——每日 3 GB 套餐",
    carriers: "Docomo 5G",
    how: "每日额度系列。可开热点；没有电话号码、没有语音、没有短信。",
    checked: SPECS_CHECKED,
  },
  {
    provider: "Sakura Mobile——无限流量与语音＋数据",
    carriers: "au（KDDI）5G",
    how: "无限流量为纯数据；语音＋数据带日本号码，需要现场完成身份核验。",
    checked: SPECS_CHECKED,
  },
  {
    provider: cnKlookEsim.label,
    carriers: "SoftBank 5G（按天计套餐）／IIJ（Docomo）4G LTE（总流量套餐）",
    how: "没有电话号码——纯数据。热点共享：支持。资料来自 Klook 的商品数据，而不是商品页本身。",
    checked: KLOOK_SPECS_CHECKED,
  },
];

const unlimitedRows = [
  {
    plan: "Simbye Unlimited",
    full: "每天 2 GB",
    after: "根据其价格数据，“之后以 1 Mbps 不限量”",
    hotspot: "“允许——可供笔记本电脑、平板或同行旅伴使用”",
    checked: SIMBYE_CHECKED,
  },
  {
    plan: "Airalo Unlimited（日本）",
    full: "每天 3 GB",
    after: "“当天剩余时间”降为 1 Mbps；流量“每 24 小时重置，从你启用 eSIM 的时间起算”",
    hotspot: "“热点共享与连接设备数量没有限制”",
    checked: SPECS_CHECKED,
  },
  {
    plan: "eSIM Go Premium Unlimited",
    full: "5 天 30 GB、10 天 60 GB、15 天 90 GB",
    after: "“速度会降低（但仍足以播放 720p 视频）”",
    hotspot: "“每个套餐都支持热点共享”，不另收费",
    checked: SPECS_CHECKED,
  },
  {
    plan: "Sakura Mobile Unlimited（au 5G）",
    full: "手机本身不限量",
    after: "所查阅的页面上未公布手机本身的限速门槛",
    hotspot: "按套餐时长设上限——根据套餐天数为 2 GB 到 30 GB",
    checked: SPECS_CHECKED,
  },
  {
    plan: "Sakura Mobile 每日 3 GB（Docomo 5G）",
    full: "每天 3 GB",
    after: "“每天使用 3 GB 数据后，速度将限制在 200 Kbps”",
    hotspot: "可使用",
    checked: SPECS_CHECKED,
  },
  {
    plan: `${cnKlookEsim.label}——无限流量套餐`,
    full: "每天 10 GB",
    after: "根据商品数据，每日 10 GB 后降为 128 kbps",
    hotspot: "支持",
    checked: KLOOK_SPECS_CHECKED,
  },
  {
    plan: "Holafly 无限流量",
    full: "未公布每日门槛",
    after: "适用“Fair Usage Policy”，官方表示一次不超过一天，之后恢复原速",
    hotspot: "每天可共享 1 GB",
    checked: "2026年11月6日",
  },
];

const timingRows = [
  {
    provider: "Simbye",
    starts: "“套餐只有在 eSIM 首次在目的地连接时才开始计算。”",
    install: "可以——其日本页面说出发前用 Wi-Fi 先安装",
    refund: "从未安装或启用且未使用任何数据，在购买后 30 天内申请可全额退款；详见其退款政策",
    checked: SIMBYE_CHECKED,
  },
  {
    provider: "Airalo",
    starts:
      "“eSIM 套餐的有效期在以下任一情况发生时开始：当你在覆盖范围内连上支持的网络，或当你安装 eSIM 时。”大多数套餐从连上网络起算——以该套餐的 Validity Policy（有效期政策）为准。",
    install: "大多数套餐可以在家提前安装；请先看该套餐的 Validity Policy",
    refund: "可以从 Airalo 账户提交退款申请；已过期或已用完的 eSIM 不符合条件",
    checked: SPECS_CHECKED,
  },
  {
    provider: "eSIM Go（Breeze）",
    starts: "“套餐有效期从在日本首次使用数据开始，而不是从购买时开始。”",
    install: "“出发前先安装。”",
    refund: "“如果你还没有使用任何数据，可以获得全额退款——无需理由”，3 个工作日内处理",
    checked: SPECS_CHECKED,
  },
  {
    provider: "Sakura Mobile",
    starts:
      "无限流量纯数据：“抵达日本后开始计算使用期”。每日 3 GB 数据：“安装 eSIM 后开始计算使用期”。语音＋数据：抵达日本并完成现场身份核验之后。",
    install: "每日 3 GB 套餐请抵达日本后再安装——如果在出发前安装，套餐就会开始计时",
    refund: "所查阅的页面上没有公布退款条款",
    checked: SPECS_CHECKED,
  },
  {
    provider: cnKlookEsim.label,
    starts: `以二维码电子券销售（“${klookEsim.listingTitle}”）；现有的商品数据未说明何时开始计算`,
    install: "未说明——请查看商品页",
    refund: "未说明——请查看商品页",
    checked: KLOOK_SPECS_CHECKED,
  },
];

/** R04 (16 Dec 2026): cheapest Japan Wireless eSIM lasting `days` with `gb` (choosePlan, read 16 Dec 2026). */
function jwTripPlan(days: number, gb: number): string {
  const all = [
    ...JW_ESIM_4G_FIXED.map((p) => ({ ...p, name: `4G LTE ${p.gb} GB／${p.days} 天`, cover: p.gb })),
    ...JW_ESIM_5G_UNLIMITED.map((p) => ({ ...p, name: `5G 无限流量／${p.days} 天`, cover: Infinity })),
  ];
  const best = all.filter((p) => p.days >= days && p.cover >= gb).sort((a, b) => a.usd - b.usd)[0];
  return best ? `US$${best.usd.toFixed(2)}（${best.name}）` : "—";
}

// R04 (16 Dec 2026): FAQPage carries the first five only — roaming, SIM vs eSIM, then the basics.
const faqItems: FaqItem[] = [
  {
    q: "去日本用 eSIM 还是开国际漫游更划算？",
    a: `只要上网，日本 eSIM 更划算：Simbye 10 GB（30 天）是 ${formatUsd(cheapestAtLeastGb("simbye", 10)?.priceUsd ?? 0)}（价格核查 ${pricesCheckedAt}）。以台湾三家电信为例，日本漫游 7 天是远传 NT$903（NT$129／天）、台湾大哥大 NT$1,043（NT$149／天）、中华电信日本日租型最高 NT$1,043（每天最高 NT$149），均为月租型用户、优惠至 2026/12/31 的价格（2026-12-16 各电信官网）。漫游的好处是无需安装、原号码照常使用；用 eSIM 时也能让原 SIM 开着收短信，只要关闭原 SIM 的数据漫游。`,
  },
  {
    q: "日本 eSIM 和实体 SIM 卡有什么区别？",
    a: "区别在获取方式和手机条件：eSIM 在线购买、扫二维码安装，出发前就能装好，抵达日本开启即可上网，不用领卡或换卡；实体 SIM 卡要到机场领取或邮寄、插进手机，只有手机不支持 eSIM 或被运营商锁定时才需要。本页比较的服务商中，只有 Sakura Mobile 同时销售实体 SIM 卡。",
  },
  {
    q: "eSIM 是什么？去日本需要吗？",
    a: "eSIM 是内置在手机里的数字 SIM——不需要实体卡片。你用二维码下载配置文件，马上就能用。去日本不一定要 eSIM，但它是目前最方便的选项：出发前买好并安装，抵达日本后启用。",
  },
  {
    q: "哪些手机在日本支持 eSIM？",
    a: "大多数近几年的手机都支持 eSIM：iPhone XS 以后、Google Pixel 3 以后、Samsung Galaxy S20 以后，以及许多其他 Android 旗舰机。请到手机「设置」→「关于本机」确认。注意：部分被运营商锁定的手机可能不支持 eSIM。",
  },
  {
    q: "用日本 eSIM 的时候，原来的手机号码还能继续使用吗？",
    a: "可以——这是 eSIM 最大的优点之一。大多数双卡手机可以同时使用两张 SIM。让原来的号码继续接收电话和短信，由日本 eSIM 负责数据。",
  },
  {
    q: "日本要用 Airalo 还是 Holafly？",
    a: "对大多数人来说 Airalo 比较好——价格较低，流量套餐选择也更灵活，而且按 Airalo 官方日本页面，主要网络是 SoftBank（核查日期 2026年11月1日）。如果你真的需要无限流量（远程办公、大量看视频），并且旅行预算能够接受价格差异，Holafly 才是更好的选择。",
  },
  {
    q: "抵达日本后 eSIM 不能用怎么办？",
    a: "首先确认该 eSIM 线路已开启“数据漫游”。如果仍无法连接网络，可以开启飞行模式后再关闭，强制重新搜索网络。这里列的每一家都提供 24 小时在线人工客服——Airalo 与 Holafly 响应特别快。",
  },
  {
    q: "Airalo 在日本用哪家网络？",
    a: "以 Airalo 官方日本页面上显示的网络为准：SoftBank 是主要网络，另有“+2 others”，但页面没有列出名称，所以本指南也不列名称。核查日期 2026年11月1日。如果某一家运营商对你的行程很重要，购买前请先打开该页面的网络列表确认。",
  },
  {
    q: "Sakura Mobile 是什么？适合谁？",
    a: "Sakura Mobile 是日本本地的运营商，专为旅客与长期停留者提供 SIM 卡与 eSIM。和 Airalo、Holafly 不同，Sakura Mobile 含语音通话功能、有英语客服，套餐也适用到 90 天的停留。它使用 Docomo（日本最大的运营商）网络。它比便宜的 eSIM 贵，但对任何需要日本电话号码或长期停留的人来说是最好的选择。",
  },
  {
    q: "去日本需要多少流量？",
    a: "一般观光用途——Google 地图、消息、轻度浏览、拍几张照——每天 1 GB 是合理的估计。10 天的行程大约用 8～10 GB。如果你大量用导航开车、看视频，或远程办公，请按每天 2 GB 以上估算。多数旅客觉得 3～5 GB 的套餐足够一周的日本行。",
  },
  {
    q: "日本流量卡（eSIM）要多少钱？",
    a: `日本 eSIM 的价格因服务商与流量档位而不同（核查时间 ${pricesCheckedAt}）。省钱选项：Simbye ${planLabel(cheapestPlan("simbye"))} 起、eSIM Go ${planLabel(cheapestPlan("esimgo"))} 起、Airalo ${planLabel(cheapestPlan("airalo"))} 起。中档：5 GB 套餐 Simbye ${planLabel(cheapestAtLeastGb("simbye", 5))}，eSIM Go ${planLabel(cheapestAtLeastGb("esimgo", 5))}，Airalo ${planLabel(cheapestAtLeastGb("airalo", 5))}。无限流量：Holafly ${planLabel(cheapestUnlimited("holafly"))} 起。日本本地、有英语电话客服：Sakura Mobile ${planLabel(cheapestPlan("sakura"))} 起。一般旅客一周的行程，预计在 $10～20。`,
  },
  {
    q: "日本行程买无限流量值得吗？",
    a: "对大多数游客：不值得。日本的酒店、便利店与景区 Wi-Fi 覆盖很好。3～5 GB 的套餐就能撑过一般一周的导航、消息与浏览。无限流量套餐（例如 Holafly）贵 2～3 倍，主要对大量看视频、频繁视频通话，或会去 Wi-Fi 不好的地区的重度用户有意义。如果拿不定主意，先从 5 GB 开始，再考虑要不要加。",
  },
  {
    q: "到了日本可以加购流量吗？",
    a: "可以——大多数服务商支持在 App 内充值，不需要新的二维码。用 Airalo 的话，在 App 里买一个新套餐，它会自动加到你现有的 eSIM 配置文件上。eSIM Go 与 Sakura Mobile 有类似的充值流程。Holafly 的无限流量套餐是固定天数的，停留时间更长则需要购买新的套餐。",
  },
  {
    q: "日本的 eSIM 套餐含通话与短信吗？",
    a: "大多数面向旅客的 eSIM 套餐——包括 Simbye、Airalo、eSIM Go 与 Holafly——都是纯数据，不含语音通话或短信。在日本要通话，可以通过移动数据使用 WhatsApp、LINE 或 FaceTime 通话。如果你真的需要一个可以通话的日本号码，主要服务商里 Sakura Mobile 是最好的选择。",
  },
  {
    q: "日本 eSIM 什么时候启用？",
    a: "出发前就先安装（扫二维码）——这需要 2～5 分钟和一个 Wi-Fi 连接。不过大多数套餐的天数是从你在日本第一次连上网络开始算，不是从你安装配置文件开始。所以抵达日本后再把移动数据切换到日本的 eSIM，套餐才会在你需要的时候开始计时。",
  },
  {
    q: "日本哪家网络覆盖最好？",
    a: "Docomo 的乡村覆盖最完整，所以如果你的行程会离开主要城市，值得特意选它——Simbye、eSIM Go 与 Sakura Mobile 都使用它的网络。SoftBank 与 KDDI（Holafly 使用；SoftBank 也是 Airalo 日本页面上的主要网络）在城市与热门旅游线路上表现很好。走经典的东京－京都－大阪－广岛路线，哪一家都够用，你感觉不出差别。",
  },
  {
    q: "日本流量卡什么时候买？",
    a: "eSIM 出发前就买好，抵达日本后立即启用——没有等的理由，也不会售罄。实体 SIM 不一样：机场柜台与售卖机在旺季真的会缺热门套餐，而预订 Sakura Mobile 的 SIM 卡到机场或酒店取件，既比抵达后现场购买便宜，也比碰运气稳妥。",
  },
  {
    q: "用 eSIM 可以拿到日本电话号码吗？",
    a: `只有 Sakura Mobile 可以。它的语音＋数据 eSIM 使用 au（KDDI）5G 网络，每天 3 GB 高速数据，带日本号码、语音通话与短信——1～10 天套餐含 120 分钟通话、11～30 天含 240 分钟、31～60 天含 360 分钟、61～90 天含 480 分钟——但需要在日本现场完成身份核验，使用期在核验之后才开始。Simbye、Airalo、eSIM Go 与 Klook 的商品，日本套餐都是纯数据：没有日本号码、没有短信、没有语音。如果你只是需要接收验证码短信，把原本的 SIM 留在另一个卡槽开着，让 eSIM 负责数据就好。核查时间 ${SPECS_CHECKED}。`,
  },
  {
    q: "无限流量会限速吗？",
    a: `会——每个日本“无限流量”套餐都有公布的门槛。Simbye 每天前 2 GB 全速，之后 1 Mbps。Airalo 超过 3 GB 后，当天剩余时间降到 1 Mbps，流量“每 24 小时重置，从你启用 eSIM 的时间起算”。eSIM Go 的 Premium Unlimited 全速可用 5 天 30 GB、10 天 60 GB 或 15 天 90 GB，之后“速度会降低（但仍足以播放 720p 视频）”。Sakura Mobile 的无限流量套餐手机本身不限量，但热点根据套餐时长上限 2～30 GB；它的每日 3 GB 套餐在单日用超过 3 GB 后降到 200 kbps。Klook 商品的无限流量套餐每天前 10 GB 全速，之后 128 kbps。Airalo 与 eSIM Go 的数据核查时间 ${SPECS_CHECKED}；Klook 的数据来自其 ${KLOOK_SPECS_CHECKED} 的商品数据。`,
  },
  {
    q: "日本 eSIM 完全没有使用，可以退款吗？",
    a: `要看服务商。根据 Simbye 的退款政策，从未安装或启用且未使用任何数据的 eSIM，在购买后 30 天内申请可全额退款。eSIM Go 写明“如果你还没有使用任何数据，可以获得全额退款——无需理由”，3 个工作日内处理。Airalo 可以从账户提交退款申请，并注明已过期或已用完的 eSIM 不符合条件。Sakura Mobile 的旅游 eSIM 页面没有公布退款条款，Klook 商品的条款未列于此，请在商品页确认。另一个需要注意的是有效期的起算时间，而不是费用：eSIM Go 的有效期“从在日本首次使用数据开始，而不是从购买时开始”，但 Sakura Mobile 的每日 3 GB 套餐“安装 eSIM 后开始计算”——所以这些套餐要抵达日本后再安装，不要在出发前安装。核查时间 ${SPECS_CHECKED}。`,
  },
  {
    q: "为什么我的日本 eSIM 速度很慢？",
    a: "几个可能原因：你用掉了大部分流量（许多套餐在门槛后限速）、你在覆盖不好的地方（隧道、山区），或是在涩谷、京都站等人流密集的地方遇到网络拥堵。先试着开关飞行模式。如果流量还没用完、速度也没改善，请联系服务商客服。",
  },
];

const trail: Crumb[] = [
  { href: "/zh-cn/guides/attractions", label: "日本景点门票" },
  { label: "日本eSIM推荐" },
];

/** One Klook eSIM slot, under the two tables where a reader has just made a decision. */
function KlookEsimSlot({ why }: { why: string }) {
  return (
    <div className={styles.pickTarget} style={{ marginTop: "1.25rem", flexWrap: "wrap", gap: "0.6rem" }}>
      <span className={styles.pickTargetLabel}>Klook 也有：</span>
      <span>
        {why}{" "}
        <KlookLink
          href={cnKlookEsim.url}
          target="_blank"
          rel={KLOOK_REL}
          style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}
        >
          查看 Klook eSIM 价格 →
        </KlookLink>
      </span>
    </div>
  );
}

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function CnBestEsimJapanPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>价格核查时间 {pricesCheckedAt}</p>
          <h1 className={styles.heroTitle}>
            日本eSIM推荐 2026： <br />7 家流量卡对比（价格表）
          </h1>
          <p className={styles.heroSubtitle}>
            7 家日本 eSIM 的网络、10 GB 价格、无限流量、电话号码与热点共享一次对比，并告诉你哪种行程该选哪一家。
          </p>
          <div className={styles.heroBadges}>
            {["价格每天核查", "7 款 eSIM 比较", "独立评测"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* P01 (28 Nov 2026): the one conclusion box, Simbye first, as on the English page (A31). */}
        <EsimVerdictBox route={ROUTE} locale="zh-cn" />

        {/* The answer first: one sentence per use, with the price and the date in it (14 Nov 2026). */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            {/* R04 (16 Dec 2026): price band, networks and set-up first, the same figures as zh-tw. */}
            <strong>
              日本 eSIM 怎么选：7 天 10 GB 左右的日本 eSIM 约 {formatUsd(SIX.week[0].plan.priceUsd)}～{formatUsd(SIX.week[2].plan.priceUsd)}（Japan Wireless eSIM 7 天 5 GB 是 {jwTripPlan(7, 5)}，核查 {JW_ESIM_READ_1216}），
              都连 docomo、SoftBank 或 KDDI（au）的全国网络；出发前用 Wi-Fi 安装，抵达日本开启数据漫游就能上网。
            </strong>{" "}
            <strong>
              截至 2026 年 12 月，本页比较的 7 款日本 eSIM，10 GB／7 天最低是 {SIX.week[0].name} 的{" "}
              {formatUsd(SIX.week[0].plan.priceUsd)}（{planName(SIX.week[0].plan.name)}）。
            </strong>
            其次是 {SIX.week[1].name} {formatUsd(SIX.week[1].plan.priceUsd)}、{SIX.week[2].name} {formatUsd(SIX.week[2].plan.priceUsd)}；
            无限流量 10 天最便宜的是 {SIX.unlimited[0].name} 的 {formatUsd(SIX.unlimited[0].plan.priceUsd)}，需要日本电话号码则 7 款中只有 Sakura Mobile 提供。
          </p>
        </section>

        {/* R06 (29 Nov 2026): the same six-plan table as the English page, same figures. */}
        <EsimSixCompare locale="zh-cn" pageTag="zh-cn-best-esim-japan" formatPlan={planName} heading="2026 年日本 eSIM 哪个最好？7 家价格与网络对比" />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>日本eSIM推荐</strong>：多数行程选 <strong>Simbye</strong>，它的 <strong>{planLabel(SHORT_TRIP_PLAN)}</strong>{" "}
            是本页 7 家中 10 GB 最便宜的套餐，使用 NTT docomo、KDDI/au、SoftBank 与 Rakuten Mobile 网络（价格核查 {pricesCheckedAt}）。
            需要<strong>日本电话号码</strong>的话，7 家中只有 <strong>Sakura Mobile 的语音＋数据 eSIM</strong> 提供——au 5G、每天最多 3 GB，需在日本现场完成身份核验。
            要<strong>无限流量</strong>，一周套餐最便宜的是 Simbye 的 <strong>{planLabel(SIMBYE_UNLIMITED)}</strong>；要给笔记本电脑开热点，选 Airalo 的{" "}
            <strong>{planLabel(AIRALO_UNLIMITED)}</strong>，官方未设热点共享上限。
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            价格由每天重新读取的程序于 {pricesCheckedAt} 从各服务商官网读取。Sakura Mobile 与 Holafly 的电话号码、网络与热点条件核查日为 {COMPARE_CHECKED}；
            其他服务商的网络、合理使用门槛与退款规定的读取时间为 {SPECS_CHECKED}（Simbye 为 {SIMBYE_CHECKED}，来自 simbye.com 与其价格数据）；Klook 的资料来自其 {KLOOK_SPECS_CHECKED} 的商品数据。
          </p>
        </section>

        <BookingEsimCard lead="选好了吗？出发前先安装 eSIM。" />


        {/* Japan eSIM comparison — the conclusion in the first row. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>日本 eSIM 对比<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>日本 eSIM 对比表：结论是多数行程选 Simbye</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["服务商", "适用人群", "最低价", "最便宜套餐", "网络", "语音／短信", "实体SIM", "评分", silkroamColumn("zh-cn"), ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {topPicks.map(({ id, esimId, bestFor, ctaLabel, ctaAlt }) => {
                    const sim = simCards.find((s) => s.id === id)!;
                    const cheapest = cheapestPlan(esimId);
                    const affiliateUrl = getProvider(ctaAlt?.esimId ?? esimId).affiliateUrl;
                    const url = affiliateUrl === "#" ? PLANS_HREF : affiliateUrl;
                    const isExternal = affiliateUrl !== "#";
                    const label = ctaAlt?.ctaLabel ?? ctaLabel;
                    return (
                      <tr key={id}>
                        <td className={styles.tdProvider}>{sim.provider}</td>
                        <td className={styles.tdBestFor}>{bestFor}</td>
                        <td className={styles.tdPrice}>{cheapest ? formatUsd(cheapest.priceUsd) : "—"}</td>
                        <td className={styles.tdNetwork}>{cheapest ? planName(cheapest.name) : "—"}</td>
                        <td className={styles.tdNetwork}>{networkLabel(getProvider(esimId).network)}</td>
                        <td>{sim.voiceCall ? <span className={styles.yes}>✓</span> : <span className={styles.no}>✗</span>}</td>
                        <td>{sim.physicalSim ? <span className={styles.yes}>✓</span> : <span className={styles.no}>✗</span>}</td>
                        <td>
                          <span className={styles.tdRating}>
                            {sim.rating !== null && <span style={{ color: "var(--accent)" }}>★</span>}
                            {sim.rating ?? "—"}
                          </span>
                        </td>
                        <SilkroamJapanOnlyCell locale="zh-cn" />
                        <td>
                          {isExternal ? (
                            <a
                              href={url}
                              className={styles.tdLink}
                              target="_blank"
                              rel={ctaAlt || esimId === "simbye" ? "sponsored nofollow noopener" : "noopener noreferrer nofollow"}
                            >
                              {label}
                            </a>
                          ) : (
                            <Link href={PLANS_HREF} className={styles.tdLink}>
                              {label}
                            </Link>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {/* Unranked extra: Klook's listing blocks automated price reads. */}
                  <tr>
                    <td className={styles.tdProvider}>{cnKlookEsim.label}</td>
                    <td className={styles.tdBestFor}>已经在 Klook 订门票的人</td>
                    <td className={tools.tdMuted}>在 Klook 查看</td>
                    <td className={tools.tdMuted}>—</td>
                    <td className={tools.tdMuted}>商品页未标示</td>
                    <td><span className={styles.no}>✗</span></td>
                    <td><span className={styles.no}>✗</span></td>
                    <td className={tools.tdMuted}>未排名</td>
                    <SilkroamJapanOnlyCell locale="zh-cn" />
                    <td>
                      <KlookLink href={cnKlookEsim.url} className={styles.tdLink} target="_blank" rel={KLOOK_REL}>
                        查看 Klook eSIM 价格 →
                      </KlookLink>
                    </td>
                  </tr>
                  {/* R04 (16 Dec 2026): Japan Wireless eSIM, choosePlan prices of 16 Dec 2026. */}
                  <tr>
                    <td className={styles.tdProvider}>Japan Wireless eSIM</td>
                    <td className={styles.tdBestFor}>要 5G 无限流量、没有每日流量上限（KDDI 5G）的人</td>
                    <td className={styles.tdPrice} style={{ whiteSpace: "normal" }}>7 天 5 GB：{jwTripPlan(7, 5)}</td>
                    <td className={styles.tdNetwork}>15 天 10 GB：{jwTripPlan(15, 10)}；5G 无限流量 7 天 US${JW_ESIM_5G_UNLIMITED.find((p) => p.days === 7)?.usd.toFixed(2)}</td>
                    <td className={styles.tdNetwork}>KDDI 5G（5G 套餐）／NTT docomo 4G LTE（4G 套餐）</td>
                    <td><span className={styles.no}>✗</span></td>
                    <td><span className={styles.no}>✗</span></td>
                    <td className={tools.tdMuted}>未排名</td>
                    <SilkroamJapanOnlyCell locale="zh-cn" />
                    <td>
                      <a href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL} data-placement="zh-cn-best-esim-compare-jw">
                        查看 Japan Wireless eSIM →
                      </a>
                      <JwCouponNote locale="zh-cn" product="esim" inline />
                    </td>
                  </tr>
                  <SilkroamCompareRow locale="zh-cn" />
                </tbody>
              </table>
            </div>
          </div>
          <SilkroamCompareNote locale="zh-cn" />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Klook 单独列出，不参与排名。上面五家是按每天从各自官网读取的价格排名；Klook 的 eSIM 价格随日期变化（核查日 {KLOOK_CHECKED}），
            所以没有价格或流量档位可以拿来和它们比较。请打开商品页查看当前的套餐。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-muted)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem" }}>
            <span className={tools.liveBadge}><span className={tools.liveDot} /> 价格每天核查</span>
            <span>
              「最低价」是各服务商最便宜的日本套餐，时间点为 {pricesCheckedAt}。{" "}
              <Link href="/zh-cn/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>查看所有套餐、按每 GB 单价排序→</Link>
            </span>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            只有 Sakura Mobile 卖语音套餐与实体 SIM 卡——另外四家都是纯数据的 eSIM。如果你需要一个日本电话号码，或你的手机完全不能用 eSIM，
            在考虑价格之前选择就只剩一个。请看{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" className={tools.inlineLink}>
              日本 SIM 卡 vs eSIM（英文）→
            </Link>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {(latestCheckedAt() ?? "").slice(0, 10)}（价格）／2026-11-14（Sakura Mobile、Holafly 条件）。官方页面：simbye.com/products/esim-japan ·
            airalo.com/japan-esim · breezesim.com/products/esim-japan · sakuramobile.jp/travel/esim · esim.holafly.com/esim-japan ·
            japan-wireless.com/esim/choosePlan（{JW_ESIM_READ_1216}）
          </p>
          <EsimPartnerTrio locale="zh-cn" pageTag="zh-cn-best-esim-japan" />
        </section>

        {/* R04 (16 Dec 2026): roaming vs eSIM vs pocket WiFi for 7 days, the same table as zh-tw. */}
        <RoamingVsEsim locale="zh-cn" pageTag="zh-cn-best-esim-japan" />

        {/* R04: SIM card vs eSIM, conclusion row first (the same rows as the zh-tw 网卡 table). */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>实体 SIM vs eSIM<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>日本 eSIM 和实体 SIM 卡有什么区别？</h2>
          <p className={styles.bodyText}>
            手机支持 eSIM 就选 eSIM：出发前扫二维码安装，抵达日本就能上网，不用领卡或换卡；手机不支持 eSIM 才买实体 SIM 卡。想保留原号码收短信，可以让原 SIM 与 eSIM 同时开着。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>方式</th>
                    <th>怎么获取</th>
                    <th>何时能用</th>
                    <th>手机条件</th>
                    <th>日本号码</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>结论</td>
                    <td className={styles.tdBestFor} colSpan={4}>手机支持 eSIM 就买 eSIM（出发前装好，抵达日本即可使用）；不支持才买实体 SIM 卡</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>eSIM（例：Simbye、Klook、Japan Wireless）</td>
                    <td style={{ fontSize: "0.82rem" }}>在线购买，收到二维码后用 Wi-Fi 安装</td>
                    <td style={{ fontSize: "0.82rem" }}>出发前安装，抵达日本后开启即可上网</td>
                    <td style={{ fontSize: "0.82rem" }}>需要支持 eSIM、未被运营商锁定的手机（iPhone XS 以后等）</td>
                    <td style={{ fontSize: "0.82rem" }}>多为纯数据；附日本号码的只有 Sakura Mobile 语音＋数据 eSIM</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>实体 SIM 卡</td>
                    <td style={{ fontSize: "0.82rem" }}>预订后到机场或酒店领取，或抵达后购买，插入手机</td>
                    <td style={{ fontSize: "0.82rem" }}>拿到卡、换卡之后</td>
                    <td style={{ fontSize: "0.82rem" }}>不支持 eSIM 的手机也能用（需有 SIM 卡槽、未被锁定）</td>
                    <td style={{ fontSize: "0.82rem" }}>Sakura Mobile 的实体 SIM 套餐可加语音</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-16。官方页面：simbye.com/products/esim-japan · sakuramobile.jp/travel/esim · japan-wireless.com/esim/choosePlan · klook.com/zh-CN/activity/109393
          </p>
        </section>

        <EsimUseCaseTable copy={esimPicksCopy["zh-cn"]} checkedLabel={pricesCheckedAt} formatPlan={planName} klookLocale="zh-cn" />

        {/* Q: What is the best eSIM for Japan? — the pick-by-itinerary table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>简短回答<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>日本 eSIM 哪一家最好？</h2>
          <p className={styles.bodyText}>
            没有单一的最佳选择，因为这五家服务商面向的旅行需求并不相同。Simbye 的固定流量套餐定价最低；eSIM Go 的流量最大；要无限流量又不限热点共享，选 Airalo；
            要日本电话号码，只有 Sakura Mobile。找到符合自己需求的选项：
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>你的行程</th>
                    <th>该买什么</th>
                    <th>原因——天数、GB、运营商、价格</th>
                  </tr>
                </thead>
                <tbody>
                  {itineraryPicks.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider} style={{ minWidth: "170px" }}>{row.trip}</td>
                      <td className={styles.tdBestFor} style={{ minWidth: "180px" }}>{row.pick}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "300px" }}>{row.detail()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            价格时间点为 {pricesCheckedAt}；运营商名单、合理使用门槛与区域套餐的国家数，于 {SPECS_CHECKED} 从各服务商官网读取。
          </p>
          <KlookEsimSlot why="如果这趟行程的门票与交通已经放在 Klook 的购物车里，Klook 的日本 eSIM 可以一起结算——按天计套餐使用 SoftBank 5G 网络，总流量套餐使用 IIJ（Docomo）4G LTE 网络，支持热点共享。这里不列入排名，因为 Klook 未注明 US$1.05 起售价对应的具体套餐，请打开商品页查看当前的套餐。" />
        </section>

        {/* Q: Which eSIM is best for a 2-week trip? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>两周行程<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>两周日本旅行用哪款 eSIM 最好？</h2>
          <p className={styles.bodyText}>
            <strong>{tripPlanLabel(14, 14)}</strong> 是能按每天 1 GB 用满 14 天的最便宜套餐；如果你的用途是地图、消息和拍几张照，而不是看视频，
            <strong>{tripPlanLabel(14, 7)}</strong> 就够了。两者都是 30 天套餐，所以对于两周的行程，限制因素不是有效期，而是流量。
          </p>
          <p className={styles.bodyText}>
            有两个替代选择值得多花钱，但都是出于特定理由，而不是一般情况。Sakura Mobile 的
            {planLabel(allEsimPlans.find((p) => p.id === "sakura-45-gb-15-days") ?? null)}
            每天提供 3 GB 高速流量（Docomo 5G），不用一直担心总流量不够用，适合两周里会去山区或小岛的行程。如果两周的出差需要笔记本电脑开热点，
            {planLabel(cheapestUnlimited("esimgo", 15))} 或 {planLabel(cheapestUnlimited("airalo", 15))}
            可以买到同样天数的无限流量——各自限速到多少，请看下面的限速表。
          </p>
        </section>

        {/* Q: How much data do I need in Japan? — the days-to-GB table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>估算流量<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>去日本需要多少流量？</h2>
          <p className={styles.bodyText}>
            地图、消息、拍几张照、偶尔查时刻表，可按<strong>每天 0.5 GB</strong> 估算；如果还会使用视频通话、观看短视频或在线听音乐，可按<strong>每天 1 GB</strong> 估算。
            这样算来 10 天的行程是 5～10 GB、两周是 7～14 GB、三周是 10.5～21 GB——远低于服务商视为重度使用的量：Airalo 的合理使用门槛是单日 3 GB，
            Sakura Mobile 的每日上限是 3 GB，Klook 商品的无限流量套餐每天前 10 GB 全速。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>行程天数</th>
                    <th>每天 0.5 GB</th>
                    <th>每天 1 GB</th>
                    <th>覆盖每天 0.5 GB 的最便宜套餐</th>
                    <th>覆盖每天 1 GB 的最便宜套餐</th>
                  </tr>
                </thead>
                <tbody>
                  {dataNeedRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider}>{row.days} 天</td>
                      <td className={styles.tdPrice}>{row.light} GB</td>
                      <td className={styles.tdPrice}>{row.normal} GB</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>
                        {tripPlanLabel(row.days, row.light)}
                      </td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>
                        {tripPlanLabel(row.days, row.normal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            GB 列是按上面的估算数字计算的；套餐列是能覆盖该用量的最便宜在售套餐，价格读取于 {pricesCheckedAt}。Holafly 不列入这两列，因为本站没有可以购买它的链接。
            每日上限型套餐按“每日上限 × 行程天数”计算，而不是看标示的总量，这是和固定流量套餐公平比较的唯一方法。{" "}
            <Link href="/zh-cn/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>
              所有套餐，按每 GB 单价排序→
            </Link>
          </p>
          <KlookEsimSlot why="Klook 的日本 eSIM 分档从 500 MB 到 50 GB，另有无限流量选项，所以同样覆盖这些用量。US$1.05 是选择套餐天数和流量前显示的起售价，因此这里不列各套餐价格。" />
        </section>

        {/* Q: Which network is best in Japan? — carrier table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>网络对比<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>日本哪家网络最好，Docomo、au 还是 SoftBank？</h2>
          <p className={styles.bodyText}>
            在东京－京都－大阪－广岛路线上，实际上没有差别——三家都覆盖城市与新干线沿线。差别在离开这些地方之后：日本本地服务商的乡村套餐都建立在 Docomo 的网络上；
            而且本次查阅的服务商页面均未公布覆盖率数据，因此，选择套餐时应看实际使用哪家运营商网络，而不是看宣传。销售品牌不等于实际提供网络的运营商：
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            速度参考（第三方测速，非本站测试）：Tokyo Cheapo 繁体中文版「去日本旅行的最佳 eSIM 卡推介」的平均下载速度为 ESIMJAPAN.com 约 191 Mbps、Airalo 与 Sakura Mobile 约 181 Mbps、Ubigi 约 147 Mbps（2026-12-16 读取 tokyocheapo.com；数字随地点与时段变化）。
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>套餐</th>
                    <th>在日本使用的运营商网络</th>
                    <th>服务商的说明</th>
                    <th>核查日</th>
                  </tr>
                </thead>
                <tbody>
                  {networkRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.provider}</td>
                      <td className={styles.tdNetwork} style={{ minWidth: "180px" }}>{row.carriers}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "280px" }}>{row.how}</td>
                      <td className={tools.tdMuted} style={{ whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            如果你根本不想选运营商，Simbye 与 eSIM Go 就是不用你选的：两者都列出四家运营商，并自动选择其中一家。
          </p>
        </section>

        {/* "Unlimited", throttling and hotspot */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>使用规则<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>“无限流量”具体指什么？能否开热点？</h2>
          <p className={styles.bodyText}>
            没有任何日本无限流量套餐是无限全速的。每一家都公布了门槛与超过后的限速，而差别最大的是热点——一家完全不限制热点共享，另一家按 GB 设上限。
            如果你买无限流量是为了给笔记本电脑开热点，决定的就是这一列：
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>套餐</th>
                    <th>全速上限</th>
                    <th>超过之后</th>
                    <th>热点／共享网络</th>
                    <th>核查日</th>
                  </tr>
                </thead>
                <tbody>
                  {unlimitedRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider} style={{ minWidth: "170px" }}>{row.plan}</td>
                      <td className={styles.tdPrice} style={{ minWidth: "150px", whiteSpace: "normal" }}>{row.full}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "240px" }}>{row.after}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.hotspot}</td>
                      <td className={tools.tdMuted} style={{ whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            引号中的内容为服务商原文的中文翻译，查阅日期见最后一列。Holafly 是第六家卖无限流量的服务商，热点每天上限 1 GB；它在上面的比较表中，但这里没有链接，
            因为本站目前没有可加入的 Holafly 推广联盟计划。{" "}
            <Link href="/zh-cn/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>
              日本 eSIM 无限流量详细说明 →
            </Link>{" "}
            <Link href="/zh-cn/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>
              日本 eSIM 价格比较（每 GB、每天）→
            </Link>
          </p>
        </section>

        {/* Phone numbers, SMS and voice */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>通话与短信<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>日本电话号码、短信及语音通话</h2>
          <p className={styles.bodyText}>
            六家里有五家是纯数据——没有日本号码、没有短信、没有语音。eSIM Go 直接写明（“不含短信或语音通话。纯数据。”），Simbye 的日本页面写着“通话与短信：不含”，Airalo 的日本套餐是纯数据、没有号码，
            Klook 的商品数据则把服务类型标为没有电话号码、纯数据。
          </p>
          <p className={styles.bodyText}>
            例外是 <strong>Sakura Mobile 的语音＋数据 eSIM</strong>：au（KDDI）5G、每天 3 GB 高速数据、带日本号码可通话与收发短信，所含通话分钟数随套餐增加——
            1～10 天套餐 120 分钟、11～30 天 240 分钟、31～60 天 360 分钟、61～90 天 480 分钟（{COMPARE_CHECKED} 核查）。它有一个纯数据套餐没有的条件：需要在日本现场完成身份核验，使用期在核验之后才开始，
            而不是抵达日本就开始。信息于 {SPECS_CHECKED} 查阅自 sakuramobile.jp。
          </p>
          <p className={styles.bodyText}>
            如果你真正需要的是接收银行验证码短信，根本不需要日本号码：让原本的 SIM 和 eSIM 同时开着，由 eSIM 负责数据即可。通话的话，日本人自己用的是 LINE，
            WhatsApp 或 FaceTime 也都可以通过移动数据使用。{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={tools.inlineLink}>
              带号码的长期停留套餐（英文）→
            </Link>
          </p>
        </section>

        {/* Refunds and install timing */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>时间点<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>什么时候开始计时，什么时候还能退款</h2>
          <p className={styles.bodyText}>
            对某些服务商来说提前安装没有问题，对另一些服务商来说却会让套餐提前开始计时，因为各服务商对“什么会启动有效期”的规定不一样。对短天数套餐来说，差别可能是一两天：
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>服务商</th>
                    <th>什么会开始计时</th>
                    <th>出发前可以先安装吗？</th>
                    <th>未使用能否退款</th>
                    <th>核查日</th>
                  </tr>
                </thead>
                <tbody>
                  {timingRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider} style={{ minWidth: "140px" }}>{row.provider}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "300px" }}>{row.starts}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.install}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "220px" }}>{row.refund}</td>
                      <td className={tools.tdMuted} style={{ whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Q: Do I need an eSIM for Japan? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>购买前须知<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>去日本需要 eSIM 吗？</h2>
          <p className={styles.bodyText}>
            不需要——入境日本没有任何规定要你有 eSIM，而且酒店、便利店、车站和大多数咖啡馆都有 Wi-Fi。eSIM 解决的是这些有 Wi-Fi 的地方之间的上网需求，
            例如在站台查询临时变更的时刻表、在公交站查看地图，或排队时扫码查看餐厅菜单。本页最便宜的日本套餐是 Simbye 的
            {planLabel(cheapestPlan("simbye"))}，比大多数运营商一天的漫游费还便宜。
          </p>
          <p className={styles.bodyText}>
            有两项检查比价格更重要。你的手机必须支持 eSIM 而且没有被运营商锁定；你的套餐必须符合你的出行方式，而不是只看你离开多久——
            一个 30 天、5 GB 的套餐，对两周都要视频通话的行程来说就是买错了。{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" className={tools.inlineLink}>
              你的手机在日本能用 eSIM 吗？（英文）→
            </Link>
          </p>
        </section>

        {/* Q: iPhone and Android */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>按手机<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>在日本，iPhone 和 Android 用哪个 eSIM 最好？</h2>
          <p className={styles.bodyText}>
            iPhone 和 Android 可选的服务商相同。这五家都没有 iPhone 专用或 Android 专用的日本套餐——它们都是标准的 eSIM 配置文件，用二维码或激活链接安装，
            该选哪一家应该由上面的表格决定，而不是由你的手机决定。不同的是购买前要做的检查，以及安装时要进的菜单。
          </p>
          <p className={styles.bodyText}>
            iPhone 需要 iPhone XS 以后的机型且未锁运营商，配置文件加在「设置」→「蜂窝网络」；Android 则要检查 EID，而且菜单位置在 Samsung、Pixel、Xperia
            与 OnePlus 上各不相同。各有专门的教程：{" "}
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>
              iPhone 用日本 eSIM（英文）→
            </Link>{" "}
            与{" "}
            <Link href="/guides/esim/japan-esim-android" className={tools.inlineLink}>
              Android 用日本 eSIM（英文）→
            </Link>
          </p>
        </section>

        {/* Top Picks */}
        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>日本 eSIM 推荐<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>五家服务商排名</h2>
          <div className={styles.picksList}>
            {topPicks.map(({ id, esimId, rank, name, bestFor, badgeCls, target, summary, pros, cons, ctaLabel, ctaAlt, why }) => {
              const sim = simCards.find((s) => s.id === id)!;
              const affiliateUrl = getProvider(ctaAlt?.esimId ?? esimId).affiliateUrl;
              const url = affiliateUrl === "#" ? PLANS_HREF : affiliateUrl;
              const isExternal = affiliateUrl !== "#";
              const label = ctaAlt?.ctaLabel ?? ctaLabel;
              return (
                <article key={id} id={id} className={styles.pickCard}>
                  <div className={styles.pickCardHeader}>
                    <div className={styles.pickRank}>
                      <span className={styles.pickNumber}>{rank}<span className="sr-only">. </span></span>
                      <div className={styles.pickMeta}>
                        <span className={`${styles.pickBadge} ${badgeCls}`}>{bestFor}<span className="sr-only">：</span></span>
                        <span className={styles.pickName}>{name}</span>
                      </div>
                    </div>
                    <span className={styles.pickRating}>
                      {sim.rating !== null && <span style={{ color: "var(--accent)" }}>★</span>}
                      {sim.rating ?? "—"}
                    </span>
                  </div>
                  <div className={styles.pickCardBody}>
                    <p className={styles.pickSummary}>{summary}</p>
                    <div className={styles.pickTarget}>
                      <span className={styles.pickTargetLabel}>适用人群：</span>
                      <span>{target}</span>
                    </div>
                    <div className={styles.pickTarget} style={{ marginTop: "0.6rem" }}>
                      <span className={styles.pickTargetLabel}>为什么排第 {rank}：</span>
                      <span>{why()}</span>
                    </div>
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
                    <div className={styles.pickCtaRow}>
                      {isExternal ? (
                        <a
                          href={url}
                          className={styles.pickCta}
                          target="_blank"
                          rel={ctaAlt || esimId === "simbye" ? "sponsored nofollow noopener" : "noopener noreferrer nofollow"}
                        >
                          {label}
                        </a>
                      ) : (
                        <Link href={PLANS_HREF} className={styles.pickCta}>
                          {label}
                        </Link>
                      )}
                      <Link href={PLANS_HREF} className={styles.pickCtaInternal}>
                        比较所有套餐
                      </Link>
                    </div>
                    {esimId === "simbye" && <SimbyeOffer copy={SIMBYE_OFFER} />}
                    {ctaAlt && (
                      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
                        {ctaAlt.note}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Fifth slot, deliberately unranked — see the note under the comparison table. */}
          <article id="klook-japan-esim" className={styles.pickCard} style={{ marginTop: "1.5rem" }}>
            <div className={styles.pickCardHeader}>
              <div className={styles.pickRank}>
                <div className={styles.pickMeta}>
                  <span className={`${styles.pickBadge} ${styles.pickBadgeBlue}`}>另一个选择<span className="sr-only">：</span></span>
                  <span className={styles.pickName}>{cnKlookEsim.label}</span>
                </div>
              </div>
            </div>
            <div className={styles.pickCardBody}>
              <p className={styles.pickSummary}>
                Klook 也销售日本 eSIM，如果你已经在 Klook 预订门票或交通，值得考虑：一次结算，同一个账号管理。它不列入排名：Klook 的价格随日期变化，
                所以没有经过核查的价格可以拿来排名。请打开商品页查看当前的套餐。
              </p>
              <div className={styles.pickTarget}>
                <span className={styles.pickTargetLabel}>适用人群：</span>
                <span>已经在 Klook 买日本门票或交通、想把 eSIM 放在同一个账号的旅客。</span>
              </div>
              <div className={styles.pickCtaRow}>
                <KlookLink href={cnKlookEsim.url} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
                  查看 Klook eSIM 价格 →
                </KlookLink>
                <Link href={PLANS_HREF} className={styles.pickCtaInternal}>
                  比较所有套餐
                </Link>
              </div>
              <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
                在 Klook 上的商品名称为“{klookEsim.listingTitle}”。{KLOOK_ESIM_FACTS["zh-cn"]}
              </p>
            </div>
          </article>
        </section>

        <EsimBuyGuide copy={esimPicksCopy["zh-cn"]} />

        <FaqList items={faqItems} />

        {/* Deep dives — every destination here is English-only, so each is labelled. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>深入了解<span className="sr-only">：</span></span>
          <h2 className={styles.sectionTitle}>如果你的情况比较特殊</h2>
          <p className={styles.bodyText}>
            本页是按一般行程为五家排名。有几种常见情况会改变答案，各有专门的攻略：
          </p>
          <ul className={styles.pickList}>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/does-esim-work-in-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
                eSIM 在日本到底能不能用？（英文）
              </Link>
              ——购买前要对手机做的三项检查。
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={{ color: "var(--accent)", fontWeight: 600 }}>
                SIM 卡 vs eSIM（英文）
              </Link>
              ——不论价格，只能用实体 SIM 的两种情况。
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-esim-students" style={{ color: "var(--accent)", fontWeight: 600 }}>
                学生与长期留学（英文）
              </Link>
              ——按月计价，以及日本国内 MVNO 何时胜过所有旅游 eSIM。
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-esim-family-group" style={{ color: "var(--accent)", fontWeight: 600 }}>
                家庭与团体（英文）
              </Link>
              ——几个人以上，一台共用的随身 Wi-Fi（Pocket WiFi）会比每人一张 eSIM 划算。
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-esim-business" style={{ color: "var(--accent)", fontWeight: 600 }}>
                商务出差（英文）
              </Link>
              ——重点是热点条款而不是价格，因为笔记本电脑开热点会让一天的用量变成三倍。
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-esim-android" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Android 手机（英文）
              </Link>
              ——EID 检查，以及在 Samsung、Pixel、Xperia 与 OnePlus 上要打开的菜单。
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/simbye-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Simbye 详细介绍（英文）
              </Link>
              ——我们的最低价推荐：所有日本套餐、优惠码，以及不适合哪些人。
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/esim-go-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
                eSIM Go 详细介绍（英文）
              </Link>
              ——单独一家看：价格、网络与热点共享。
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/zh-cn/guides/esim/best-esim-japan-reddit" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Reddit 推荐什么
              </Link>
              ——r/JapanTravel 的常见建议，对照本月的价格核查。
            </li>
          </ul>
        </section>

        <Related
          items={[
            { href: "/guides/esim/japan-esim-10-days", title: "日本 eSIM 10 天：需要多少流量？（英文）" },
            { href: "/zh-cn/guides/esim/japan-esim-data-plans", title: "日本 eSIM 流量套餐对比推荐 2026：1GB 到无限流量" },
            { href: "/guides/esim/japan-sim-card-long-term-stay", title: "日本长期停留 SIM 卡：90 天以上套餐（英文）" },
            { href: "/guides/esim/cheapest-esim-japan", title: "日本最便宜的 eSIM 2026：省钱首选（英文）" },
            { href: "/zh-cn/guides/esim/airalo-japan-review", title: "Airalo 日本 eSIM 测评 2026：价格、网络与设置" },
            { href: "/zh-cn/guides/esim/sakura-mobile-review", title: "Sakura Mobile 日本 eSIM 评测 2026：eSIM 与 SIM 卡价格、是否可靠" },
            { href: "/zh-cn/guides/esim/japan-esim-unlimited", title: "日本 eSIM 无限流量推荐 2026：每天价格与实际降速门槛" },
            { href: "/zh-cn/guides/esim/japan-esim-price-tracker", title: "日本 eSIM 网卡价格 2026：每 GB 和每天比较" },
            { href: "/zh-cn/guides/esim/how-to-set-up-esim-japan", title: "日本 eSIM 怎么设置？购买、安装、开通 5 步教程 2026" },
            { href: "/guides/esim/japan-esim-iphone", title: "iPhone 用日本 eSIM 推荐（2026）：设置与推荐（英文）" },
            { href: "/guides/esim/airalo-vs-holafly-japan", title: "日本旅行选 Airalo 还是 Holafly：哪款 eSIM 更合适？（英文）" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>准备好比较所有套餐了吗？</h2>
            <p className={styles.ctaBannerDesc}>
              五家服务商的每一个日本 eSIM 套餐，按每 GB 单价排序，每天更新。
            </p>
            <Link href={PLANS_HREF} className={styles.ctaBannerBtn}>
              按每 GB 单价查看所有套餐→
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
