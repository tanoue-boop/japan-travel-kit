import Head from "next/head";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import JwCouponNote from "../../../../components/JwCouponNote";
import { EsimCtaTop } from "../../../../components/EsimCta";
import styles from "../../../../styles/BestEsimJapan.module.css";
import tools from "../../../../styles/Tools.module.css";
import buyStyles from "../../../../styles/EsimBuyBlocks.module.css";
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
  cheapestPlan,
  cheapestUnlimited,
  formatUsd,
  getProvider,
  latestCheckedAt,
  plansFor,
  type EsimPlan,
  type EsimProviderId,
} from "../../../../lib/esim-prices";
import { airaloTrackedUrl, ESIM_PLACEMENT, pageTag } from "../../../../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, SIMBYE_JAPAN_DISCOUNT_URL, simbyeTrackedUrl } from "../../../../lib/simbye";
import { airaloReviewPayBeforeLand, klookEsim, type KlookTripPrepItem } from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { esimProductJsonLd } from "../../../../lib/esim-picks";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { localGuide } from "../../../../lib/attraction-prices-l10n";
import {
  JW_ESIM_4G_FIXED,
  JW_ESIM_4G_UNLIMITED,
  JW_ESIM_5G_FIXED,
  JW_ESIM_5G_UNLIMITED,
  JW_ESIM_PLANS_URL,
  JW_ESIM_RECHECKED,
  JW_ESIM_SRC,
  JW_REL,
} from "../../../../lib/japan-wireless";

/**
 * Simplified Chinese edition of /guides/esim/airalo-japan-review (task jtk-20261226-TR01). Mirrors
 * the English page section for section, like the Korean edition: the opening answer, the fit table,
 * the Airalo / Simbye / Japan Wireless / Klook price table, Moshi Moshi vs Asialink, the next-step
 * cards, the pay-before-you-land block, the short answer, the quick verdict, overview, plan table,
 * pros and cons, who it suits, setup, verdict, troubleshooting and FAQ. Every price comes from the
 * same sources as the English page (data/esim-prices.json, lib/japan-wireless, and the Asialink /
 * Discover / Discover+ figures the English page lists from airalo.com on 15 Dec 2026); check dates
 * are the English page's. The English page's EsimPromoLine (Airalo Black Friday, ended 30 Nov 2026)
 * renders nothing after its end date, so it is left out here.
 *
 * Title: "Airalo 日本 eSIM 测评" with 价格, as Simplified Chinese searches write them (checked 25 Dec 2026).
 */

const ROUTE = "/zh-cn/guides/esim/airalo-japan-review";
const LOCALE = "zh-cn" as const;
const TAG = pageTag(ROUTE);
// The comparison table keeps the English page's placement.
const PLACEMENT = ESIM_PLACEMENT.brandCompare;

const AIRALO_OFFICIAL_URL = "https://www.airalo.com/japan-esim";
const AIRALO_ASIA_URL = "https://www.airalo.com/asia-esim";
const AIRALO_GLOBAL_URL = "https://www.airalo.com/global-esim";
const AIRALO_HOTSPOT_URL =
  "https://www.airalo.com/help/using-managing-esims/ZSEEHBT5HW6F/can-i-use-tethering-personal-hotspot/5XTAX1X7HR0B";
const AIRALO_VERDICT_URL = "https://airalo.pxf.io/c/7213504/1268485/15608";
// The English page's AIRALO_READ_ON ("15 Dec 2026") and LAST_CHECKED ("2026-12-15").
const AIRALO_READ_ON = dateLabel("2026-12-15", LOCALE);
const LAST_CHECKED = dateLabel("2026-12-15", LOCALE);
const JW_CHECKED = dateLabel(JW_ESIM_RECHECKED, LOCALE);

const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "尚未核实";

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "6 Nov 2026" -> "2026-11-6", for dateLabel(). */
function isoOfEnDate(s: string): string {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  return m ? `${m[3]}-${EN_MONTH.indexOf(m[2]) + 1}-${m[1]}` : s;
}
const KLOOK_SPECS_CHECKED = dateLabel(isoOfEnDate(klookEsim.specsCheckedAt), LOCALE);

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_PRICE_UNKNOWN = "请到 Klook 查看";
const EN_MARK = "（英文）";

/** "Unlimited / 7 days" -> "无限流量 / 7 天". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "无限流量").replace(/(\d+) days?$/, "$1 天");
}
/** "SoftBank (+2 others)" -> "SoftBank（另有 2 家）". */
const network = (s: string) => s.replace(/\s*\(\+(\d+) others?\)/, "（另有 $1 家）");
const planPrice = (p: EsimPlan | null) => (p ? `${planName(p.name)} ${formatUsd(p.priceUsd)}` : "—");

/** An internal link: this edition's page when it exists, otherwise the English page, marked. */
function Guide({ en, children, style, className }: { en: string; children: ReactNode; style?: CSSProperties; className?: string }) {
  const g = localGuide(en, LOCALE);
  return (
    <Link href={g.href} hrefLang={g.english ? "en" : undefined} style={style} className={className}>
      {children}
      {g.english ? EN_MARK : ""}
    </Link>
  );
}
const accent = { color: "var(--accent)", fontWeight: 600 } as const;

const A_FROM = cheapestPlan("airalo");
const A_5GB = cheapestAtLeastGb("airalo", 5);
const A_UNL7 = cheapestUnlimited("airalo", 7);
const FROM = A_FROM ? `${formatUsd(A_FROM.priceUsd)} / ${planName(A_FROM.name)}` : "—";
const UNLIMITED = A_UNL7 ? formatUsd(A_UNL7.priceUsd) : "—";

/** Cheapest plan lasting at least `days` with at least `gb` GB (null = unlimited only). */
function cheapestFor(id: EsimProviderId, days: number, gb: number | null): EsimPlan | null {
  const plans = getProvider(id).plans.filter(
    (p) => p.days >= days && (gb === null ? p.unlimited : p.unlimited || (p.gb ?? 0) >= gb)
  );
  return plans.reduce<EsimPlan | null>((a, b) => (!a || b.priceUsd < a.priceUsd ? b : a), null);
}

type Cell = { usd: number; name: string; codeUsd?: number; cap?: string } | null;

function esimCell(id: EsimProviderId, days: number, gb: number | null): Cell {
  const p = cheapestFor(id, days, gb);
  if (!p) return null;
  const cap = !p.unlimited
    ? undefined
    : id === "airalo"
      ? "每天前 3 GB 可享高速网络，超出后降速"
      : "每天前 2 GB 可享高速网络，超出后限速至 1 Mbps";
  return { usd: p.priceUsd, name: planName(p.name), codeUsd: p.discountedUsd, cap };
}

/** Cheapest Japan Wireless eSIM lasting `days` with `gb` GB (null = an unlimited plan). */
function jwCell(days: number, gb: number | null): Cell {
  const all = [
    ...JW_ESIM_4G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE ${p.gb} GB / ${p.days} 天`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_5G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `5G ${p.gb} GB / ${p.days} 天`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_4G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE 无限流量 / ${p.days} 天`, cover: 3 * p.days, unl: true, cap: "每天前 3 GB 可享高速网络，超出后限速至 256 kbps" })),
    ...JW_ESIM_5G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `5G 无限流量 / ${p.days} 天`, cover: Infinity, unl: true, cap: "没有每日流量上限（公平使用政策）" })),
  ];
  const best = all
    .filter((p) => p.days >= days && (gb === null ? p.unl : p.cover >= gb))
    .sort((a, b) => a.usd - b.usd)[0];
  return best ? { usd: best.usd, name: best.name, cap: best.cap } : null;
}

const TRIPS: { label: string; days: number; gb: number | null }[] = [
  { label: "7 天、7 GB（每天 1 GB）", days: 7, gb: 7 },
  { label: "14 天、14 GB（每天 1 GB）", days: 14, gb: 14 },
  { label: "7 天、无限流量", days: 7, gb: null },
  { label: "14 天、无限流量", days: 14, gb: null },
];

type ColKey = "airalo" | "simbye" | "jw";
const COLS: { key: ColKey; name: string }[] = [
  { key: "airalo", name: "Airalo" },
  { key: "simbye", name: "Simbye" },
  { key: "jw", name: "Japan Wireless eSIM" },
];
const COL_NAME: Record<ColKey, string> = { airalo: "Airalo", simbye: "Simbye", jw: "Japan Wireless eSIM" };

const compareRows = TRIPS.map((t) => {
  const cells: Record<ColKey, Cell> = {
    airalo: esimCell("airalo", t.days, t.gb),
    simbye: esimCell("simbye", t.days, t.gb),
    jw: jwCell(t.days, t.gb),
  };
  let winner: ColKey | null = null;
  for (const c of COLS) {
    const cell = cells[c.key];
    if (cell && (!winner || cell.usd < cells[winner]!.usd)) winner = c.key;
  }
  return { ...t, cells, winner };
});
const [R7, , U7, U14] = compareRows;

const simbyeCheaperRows = compareRows.filter(
  (r) => r.cells.airalo && r.cells.simbye && r.cells.simbye.usd < r.cells.airalo.usd
).length;

/** "4 种行程的最低价均为 Simbye" or "各行程最低价：Simbye 3 种，Airalo 1 种". */
function winnerSummary(): string {
  const counts = new Map<string, number>();
  for (const r of compareRows) if (r.winner) counts.set(COL_NAME[r.winner], (counts.get(COL_NAME[r.winner]) ?? 0) + 1);
  const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 1) return `${compareRows.length} 种行程的最低价均为 ${sorted[0][0]}`;
  return `各行程最低价：${sorted.map(([n, c]) => `${n} ${c} 种`).join("，")}`;
}

const usd = (c: Cell): string => (c ? formatUsd(c.usd) : "—");

/** "本表列出的 4 种行程中，Simbye 的标价都更低" (or "…有 3 种 Simbye 的标价更低"). */
const SIMBYE_CHEAPER =
  simbyeCheaperRows === compareRows.length
    ? `本表列出的 ${compareRows.length} 种行程中，Simbye 的标价都更低`
    : `本表列出的 ${compareRows.length} 种行程中，有 ${simbyeCheaperRows} 种 Simbye 的标价更低`;

/** A Moshi Moshi (Airalo Japan) plan from the price file: gb null = unlimited. */
function mm(gb: number | null, days: number): EsimPlan | undefined {
  return getProvider("airalo").plans.find((p) => p.days === days && (gb === null ? p.unlimited : !p.unlimited && p.gb === gb));
}
const mmUsd = (gb: number | null, days: number): string => {
  const p = mm(gb, days);
  return p ? formatUsd(p.priceUsd) : "—";
};
const mmList = (pairs: [number, number][]): string => pairs.map(([gb, days]) => `${gb} GB / ${days} 天 ${mmUsd(gb, days)}`).join("，");

/** Airalo's eSIMs that work in Japan, as the English page lists them from airalo.com (15 Dec 2026, USD). */
const AIRALO_LINES: { name: string; where: string; fixed: string; unlimited: string; networks: string; fiveG: string; phone: string }[] = [
  {
    name: "Moshi Moshi",
    where: "仅限日本（日本全境，包括冲绳和北海道）",
    fixed: mmList([[1, 3], [3, 7], [5, 7], [10, 7], [10, 15], [20, 30], [50, 30]]),
    unlimited: `7 天 ${mmUsd(null, 7)}，15 天 ${mmUsd(null, 15)}，30 天 ${mmUsd(null, 30)}。每天前 3 GB 可享高速网络`,
    networks: "SoftBank（主网络）、KDDI、Rakuten",
    fiveG: "支持，三家网络均为 5G",
    phone: "没有，仅限上网",
  },
  {
    name: "Asialink",
    where: "亚洲区域 eSIM，日本是可使用的国家之一",
    fixed: "3 GB / 3 天 $6.00，5 GB / 7 天 $10.00，10 GB / 15 天 $17.00，20 GB / 30 天 $32.00，50 GB / 30 天 $50.00，20 GB / 90 天 $36.00",
    unlimited: "7 天 $23.00，15 天 $42.00，30 天 $65.00。每天前 3 GB 可享高速网络",
    networks: "Airalo 亚洲页面未列出",
    fiveG: "未说明",
    phone: "没有，仅限上网",
  },
  {
    name: "Discover",
    where: "全球 eSIM，包括日本",
    fixed: "1 GB / 7 天 $5.00，3 GB / 7 天 $10.00，5 GB / 15 天 $17.00，10 GB / 30 天 $25.00",
    unlimited: "7 天 $30.00，15 天 $50.00，30 天 $80.00。每天前 3 GB 可享高速网络",
    networks: "未列出",
    fiveG: "未说明",
    phone: "没有，仅限上网",
  },
  {
    name: "Discover+",
    where: "含通话分钟数和短信的全球 eSIM，包括日本",
    fixed: "1 GB + 10 分钟通话 + 10 条短信 / 7 天 $9.00，2 GB + 20 分钟通话 + 20 条短信 / 15 天 $17.00，3 GB + 30 分钟通话 + 30 条短信 / 30 天 $36.00",
    unlimited: "无",
    networks: "未列出",
    fiveG: "未说明",
    phone: "有，+1（美国）号码，接听来电也会扣通话分钟数。没有日本手机号码",
  },
];

const TITLE = "Airalo 日本 eSIM 测评 2026：价格、网络与设置";
const H1 = "Airalo 日本 eSIM 测评 2026：价格、网络与设置";
const DESC = `Airalo 日本 eSIM 测评：价格为 ${planPrice(A_FROM)}、${planPrice(A_5GB)}，使用 SoftBank、KDDI 与 Rakuten 网络。与 Klook eSIM、Simbye、Sakura Mobile 的价格比较及设置方法。`;

const pros = [
  "Airalo 称已有超过 3,000 万人使用",
  "抵达日本前即可立即开通",
  `最低价格 ${FROM}，也有无限流量套餐`,
  "SoftBank 5G，KDDI 与 Rakuten 作为备用网络",
  "在 App 内充值，不需要新的二维码",
];

const cons = [
  "仅限上网（不含语音通话和短信）",
  "手机需要支持 eSIM",
  simbyeCheaperRows === compareRows.length
    ? `在上方表格列出的 ${compareRows.length} 种行程中，都比 Simbye 贵`
    : `在上方表格列出的 ${compareRows.length} 种行程中，有 ${simbyeCheaperRows} 种比 Simbye 贵`,
];

const whoFor = [
  {
    title: "短期旅行的游客",
    desc: "需要上网、不需要打电话的 1～4 周旅行。Airalo 的 7 天和 30 天套餐适合大多数观光行程。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    title: "第一次使用 eSIM 的人",
    desc: "在 Airalo App 里扫描二维码、安装和启用的步骤都很简单。即使从没用过 eSIM，也可以按 App 的提示完成安装。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "用量少的短期旅行",
    desc: `Airalo 的小流量套餐 ${FROM} 起，足够几天内查看地图和发消息。需要更多流量的话，请比较页面上方的表格。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v2m0 8v2m-4-6h2a2 2 0 1 0 0-4H9a2 2 0 1 0 0 4h2a2 2 0 1 0 0 4H9" />
      </svg>
    ),
  },
];

const setupSteps = [
  {
    title: "下载 Airalo App",
    desc: "iOS 和 Android 都可免费下载，也可以在 airalo.com 购买。先注册账号。",
  },
  {
    title: "购买日本套餐",
    desc: "搜索日本，选择需要的天数和流量后付款。eSIM 和安装信息会显示在 App 里。",
  },
  {
    title: "出发前连上 Wi-Fi 安装",
    desc: "在 App 内安装，或通过“设置 → 蜂窝网络（或移动数据）→ 添加 eSIM”安装。Airalo 的说明：保持稳定的网络连接，不要中断安装，安装后不要删除 eSIM。",
  },
  {
    title: "抵达日本后连接",
    desc: "打开 Airalo 线路，将其设为移动数据线路，并为这条线路开启数据漫游。有效期从 eSIM 首次在日本连接移动网络时开始计算，而不是从安装时开始。",
  },
];

const FAQ_GOOD: FaqItem = {
  q: "Airalo 在日本好用吗？",
  a: `好用，适合在日本旅行期间每天使用 1～3 GB 的游客。Airalo 的日本 eSIM（Moshi Moshi）是仅限上网的 5G eSIM，使用 SoftBank 网络，KDDI 和 Rakuten 也是可用网络，价格从 ${planPrice(A_FROM)} 到 7 天无限流量（每天前 3 GB 可享高速网络）${mmUsd(null, 7)}（Airalo 日本页面，${AIRALO_READ_ON}核实）。它没有电话号码，打电话要用 WhatsApp 或 LINE，而且价格也不是最低：${SIMBYE_CHEAPER}。`,
};
const FAQ_WHICH: FaqItem = {
  q: "在日本该买哪种 Airalo eSIM？Moshi Moshi 与 Asialink 比较",
  a: `只去日本的话选 Moshi Moshi：7 天 5 GB 为 ${mmUsd(5, 7)}，Asialink 为 $10.00；7 天无限流量为 ${mmUsd(null, 7)}，Asialink 为 $23.00。如果同一趟行程还会前往 Asialink 可使用的其他亚洲国家，选择 Asialink 才更划算。两者都仅限上网，无限流量套餐每天超过 3 GB 后都会降速（Airalo 日本与亚洲页面，${AIRALO_READ_ON}核实）。`,
};
const FAQ_CHEAPER: FaqItem = {
  q: "在日本，Airalo 比 Simbye 或 Klook eSIM 便宜吗？",
  a: `按标价不便宜。7 天 7 GB：Airalo ${usd(R7.cells.airalo)}，Simbye ${usd(R7.cells.simbye)}，Japan Wireless eSIM ${usd(R7.cells.jw)}；14 天无限流量：Airalo ${usd(U14.cells.airalo)}，Simbye ${usd(U14.cells.simbye)}，Japan Wireless eSIM ${usd(U14.cells.jw)}。${winnerSummary()}，而且 Simbye 使用优惠码 ${SIMBYE_DISCOUNT_CODE} 还能再减 ${SIMBYE_DISCOUNT_PERCENT}%。Klook eSIM 的价格随日期变化，每个行程的价格请在 Klook 商品页面查看（价格于 ${pricesCheckedAt}核实）。`,
};
const FAQ_PRICE: FaqItem = {
  q: "Airalo 日本套餐多少钱？",
  a: `Airalo 日本套餐从 ${planPrice(A_FROM)} 到 7 天无限流量套餐 ${UNLIMITED}，7 天 5 GB 为 ${A_5GB ? formatUsd(A_5GB.priceUsd) : "—"}（美元价格，${pricesCheckedAt}核实）。`,
};
const FAQ_INSTALL: FaqItem = {
  q: "抵达前怎样安装 Airalo？",
  a: "在 Airalo App 或 airalo.com 购买套餐，然后出发前在 Wi-Fi 环境下安装 eSIM，安装过程中不要中断。Airalo 说明有效期从 eSIM 首次连接适用地区的移动网络时开始计算，因此起飞前安装不会开始计算有效期。抵达日本后打开线路并开启数据漫游即可。",
};
const answerFaq: FaqItem[] = [FAQ_GOOD, FAQ_WHICH, FAQ_CHEAPER, FAQ_PRICE, FAQ_INSTALL];

const faqItems: FaqItem[] = [
  {
    q: "Airalo 可靠吗？",
    a: "可靠。Airalo 是通过 App 和网站提供 200 多个国家和地区 eSIM 套餐的服务商，官网称已有超过 3,000 万人选择它。在日本，它的 eSIM 使用 SoftBank 网络，KDDI 和 Rakuten 也是可用网络。",
  },
  {
    q: "在日本可以给 Airalo eSIM 充值吗？",
    a: "可以，前提是有提供充值套餐：在 Airalo App 里购买后，会加到手机上已安装的 eSIM 中，不需要扫描新的二维码。Airalo 日本页面说明这款 eSIM 可以在线充值。",
  },
  {
    q: "iPhone 可以用 Airalo 吗？",
    a: "可以，只要 iPhone 支持 eSIM 且没有被运营商锁定。进入“设置 → 蜂窝网络 → 添加 eSIM”，或在 Airalo App 内安装。Airalo 说明被运营商或网络锁定的手机无法使用它的 eSIM，所以请先向你的原运营商确认手机是否已解锁。",
  },
];

const worksInJapanFaq: FaqItem[] = [
  {
    q: "Airalo 在日本用哪家网络？",
    a: `Airalo 日本页面上的主网络是 SoftBank，完整的网络列表还有 KDDI 和 Rakuten（${AIRALO_READ_ON}核实）。Airalo 说明 eSIM 可能会根据可用性和速度在这些网络之间切换，你也可以在设备设置中调整。`,
  },
  {
    q: "Airalo 比在机场买 SIM 卡更好吗？",
    a: "对大多数游客来说是的。机场 SIM 卡需要在抵达后前往柜台或自动售货机购买，而 Airalo 在出发前购买并安装，抵达后直接连接，不需要领取任何东西。",
  },
];

const commonIssues = [
  {
    problem: "抵达后 eSIM 连不上",
    fix: "打开再关闭飞行模式。仍然没有信号的话，进入“设置 → 蜂窝网络 / 移动数据”，手动选择 Airalo eSIM 线路。",
  },
  {
    problem: "二维码扫描不了",
    fix: "确认之前没有扫描过，eSIM 二维码只能使用一次。打开 Airalo App，点击“My eSIMs”，查找其他安装方式（手动输入信息）。",
  },
  {
    problem: "能上网但非常慢",
    fix: "检查 APN 设置。进入“设置 → 蜂窝网络 → 蜂窝数据选项 → APN”，确认 APN 与 Airalo App 中的信息一致。也可以重启手机。",
  },
  {
    problem: "eSIM 显示已启用但无法上网",
    fix: "确认 Airalo eSIM 线路的“数据漫游”已开启。iPhone：设置 → 蜂窝网络 → Airalo 套餐 → 开启数据漫游。Android：设置 → 网络 → 移动数据 → 漫游。",
  },
];

/** The English page's NextStepCards set for this route (lib/next-step.ts), in Simplified Chinese. */
const NEXT_STEP = [
  {
    kind: `eSIM，使用优惠码 ${SIMBYE_DISCOUNT_CODE} 减 ${SIMBYE_DISCOUNT_PERCENT}%`,
    title: "Simbye 日本 eSIM",
    why: `通过这个链接购买 Simbye 日本套餐可减 ${SIMBYE_DISCOUNT_PERCENT}%。按 GB 与 Airalo 比较的结果见下方表格。`,
    cta: "查看 Simbye eSIM →",
    href: simbyeTrackedUrl(NEXT_STEP_PLACEMENT, TAG),
    klook: false,
  },
  {
    kind: "eSIM",
    title: "Klook 日本 eSIM",
    why: "SoftBank 5G 或 IIJ（docomo）上网套餐，可以和门票、机场交通在同一个 Klook 订单中预订。",
    cta: "查看 Klook eSIM 套餐 →",
    href: KLOOK_ESIM_URL,
    klook: true,
  },
];

const PAY_BEFORE_LAND_ZH_CN: Partial<KlookTripPrepItem>[] = [
  {
    label: "成田特快（N'EX）往返票",
    ctaLabel: "查看 N'EX 往返票 →",
    why: "在成田机场抵达：前往东京市中心的列车，和 eSIM 一样可以出发前付款。",
  },
  {
    label: "羽田机场利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    why: "在羽田机场抵达：前往东京主要酒店和车站的巴士座位，可以起飞前预订。",
  },
  {
    label: "JR Haruka 机场特快车票",
    ctaLabel: "查看 Haruka 车票 →",
    why: "在关西机场抵达：前往京都或大阪的机场列车，可以出发前付款。",
  },
  {
    label: "东京地铁通票（24/48/72 小时）",
    ctaLabel: "查看地铁通票 →",
    why: "24、48 或 72 小时内不限次数乘坐东京地铁和都营地铁，最初几天不用给 IC 卡充值。",
  },
];
const payBeforeLand: KlookTripPrepItem[] = airaloReviewPayBeforeLand.map((item, i) => withKlookLocale(item, LOCALE, PAY_BEFORE_LAND_ZH_CN[i] ?? {}));

const S5 = cheapestAtLeastGb("simbye", 5);
const SIMBYE_FROM = cheapestPlan("simbye");

const related: RelatedItem[] = [
  { href: localGuide("/guides/esim/best-esim-japan", LOCALE).href, title: "日本eSIM推荐（2026）：流量卡方案比较与 Klook 日本 eSIM" },
  { href: "/guides/esim/airalo-vs-holafly-japan", title: `Airalo 与 Holafly 日本比较（2026）：该选哪个？${EN_MARK}` },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { href: "/zh-cn/guides/esim/best-esim-japan", label: "日本eSIM推荐" }, { label: "Airalo 日本 eSIM 测评" }];

const noteStyle = { fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

/** The English page's ProviderPlanTable for Airalo, in Simplified Chinese. */
function PlanTable() {
  const provider = getProvider("airalo");
  const note = (n?: string | null) => (n && n.startsWith("Fair-use") ? "适用公平使用政策" : null);
  return (
    <div>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["套餐", "流量", "有效期", "价格", "每 GB 价格"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plansFor("airalo").map((plan) => (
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
          美元价格来自 {provider.name} 官网，{provider.fetchedAt ? dateLabel(provider.fetchedAt.slice(0, 10), LOCALE) : "尚未核实"}核实。{" "}
          <Guide en="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>比较所有服务商 →</Guide>
        </span>
      </p>
    </div>
  );
}

export default function ZhCnAiraloJapanReviewPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(answerFaq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("airalo", ROUTE, "Airalo Japan eSIM", "通过 Airalo App 安装的日本 eSIM，仅限上网，有固定流量套餐和无限流量套餐。"),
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
            Airalo 的日本套餐与价格、使用的网络、与 Klook eSIM、Simbye 和 Sakura Mobile 的比较，以及出发前如何安装。
          </p>
          <div className={styles.heroBadges}>
            {["每天核实价格", "独立评测", "仅限上网的 eSIM"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* The answer, before anything else */}
        <p className={styles.bodyText}>
          <strong>如果每天使用 1～3 GB 就够用，Airalo 在日本很好用：</strong>它的日本 eSIM（Moshi Moshi）价格为{" "}
          {planPrice(A_5GB)}、10 GB / 7 天 {mmUsd(10, 7)}、无限流量 / 7 天 {UNLIMITED}，使用 <strong>SoftBank 5G</strong>，KDDI 和
          Rakuten 也是可用网络（Airalo 日本页面，{AIRALO_READ_ON}核实）。无限流量套餐每天前 3 GB 可享高速网络，超出后降速，而且 Moshi Moshi
          套餐都不含电话号码。它不是最便宜的：7 天 7 GB，Simbye 标价 {usd(R7.cells.simbye)}，Airalo 为 {usd(R7.cells.airalo)}；7
          天无限流量，Simbye 为 {usd(U7.cells.simbye)}，Airalo 为 {usd(U7.cells.airalo)}。
        </p>

        <Disclosure />

        <section className={styles.bodySection} id="is-airalo-good-for-japan">
          <span className={styles.sectionLabel}>简短回答</span>
          <h2 className={styles.sectionTitle}>{FAQ_GOOD.q}</h2>
          <p className={styles.bodyText}>{FAQ_GOOD.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>你的行程</th>
                    <th>选 Airalo？</th>
                    <th>原因</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>结论</strong>
                    </td>
                    <td colSpan={2}>
                      <strong>
                        只去日本、每天用 1～3 GB 的话很合适；它不是最便宜的，需要电话号码或每天需要超过 3 GB 的高速流量时也不适合。
                      </strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>地图、电车、LINE 和社交媒体（每天约 1 GB）</td>
                    <td>适合</td>
                    <td>
                      7 天 10 GB {mmUsd(10, 7)}，15 天 20 GB {mmUsd(20, 15)}
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>每天用量不超过 3 GB：视频通话、上传照片</td>
                    <td>适合</td>
                    <td>无限流量 7 天 {mmUsd(null, 7)}，每天前 3 GB 可享高速网络，超出后降速，24 小时后重置</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>每天需要超过 3 GB 的高速流量</td>
                    <td>有更合适的选择</td>
                    <td>
                      Japan Wireless eSIM 5G 无限流量套餐在手机端使用时没有每日流量上限（7 天 {usd(U7.cells.jw)}，热点共享流量上限为每天 1 GB）；Klook eSIM
                      的无限流量套餐每天 10 GB 内保持高速
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>需要日本手机号码</td>
                    <td>不适合</td>
                    <td>
                      Moshi Moshi 仅限上网；Airalo 的 Discover+ 提供的是美国 +1 号码，不是日本号码（有日本号码的选择见{" "}
                      <Guide en="/guides/esim/sakura-mobile-review">Sakura Mobile 评测</Guide>）
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>同一趟行程去日本和其他亚洲国家</td>
                    <td>适合，选 Asialink</td>
                    <td>
                      整趟行程一张 eSIM；7 天无限流量 $23.00，只限日本的 Moshi Moshi 为 {mmUsd(null, 7)}（
                      <a href="#moshi-moshi-vs-asialink">见下表</a>）
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>相同天数和流量下的最低价格</td>
                    <td>不适合</td>
                    <td>
                      <a href="#airalo-vs-klook-vs-simbye">价格表</a>：{SIMBYE_CHEAPER}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p style={noteStyle}>
            最后核实：{LAST_CHECKED}。Airalo：
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            与
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>
            （Discover+）；Japan Wireless eSIM：
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>
            （价格于 {JW_CHECKED}核实）；Klook eSIM 的速度条件来自 {KLOOK_SPECS_CHECKED}的商品页面信息。
          </p>
        </section>

        <section className={styles.comparisonSection} data-placement={PLACEMENT} id="airalo-vs-klook-vs-simbye">
          <span className={styles.sectionLabel}>价格比较</span>
          <h2 className={styles.sectionTitle}>{FAQ_CHEAPER.q}</h2>
          <p className={styles.bodyText}>{FAQ_CHEAPER.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>行程</th>
                    {COLS.map((c) => (
                      <th key={c.key}>
                        {c.name}
                        {c.key === "jw" ? <JwCouponNote product="esim" locale={LOCALE} inline /> : null}
                      </th>
                    ))}
                    <th>Klook eSIM</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>结论</strong>
                    </td>
                    <td colSpan={COLS.length + 1}>
                      <strong>按标价，{winnerSummary()}。</strong>想要 App 和 App 内充值选 Airalo；想在手机端使用没有每日流量上限的 5G
                      选 Japan Wireless eSIM；门票或机场交通已经在 Klook 预订的话选 Klook eSIM。
                    </td>
                  </tr>
                  {compareRows.map((row) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider}>{row.label}</td>
                      {COLS.map((c) => {
                        const cell = row.cells[c.key];
                        return (
                          <td key={c.key}>
                            {cell ? (
                              <>
                                {row.winner === c.key ? <strong>{formatUsd(cell.usd)}</strong> : formatUsd(cell.usd)}
                                {cell.codeUsd ? `（使用优惠码 ${formatUsd(cell.codeUsd)}）` : ""}
                                <br />
                                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                                  {cell.name}
                                  {cell.cap ? `，${cell.cap}` : ""}
                                </span>
                              </>
                            ) : (
                              "—"
                            )}
                          </td>
                        );
                      })}
                      <td>{KLOOK_PRICE_UNKNOWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={noteStyle}>
            最后核实：{LAST_CHECKED}。每个单元格是该服务商中有效期不少于该行天数、流量不少于该行流量的最低价套餐，均为美元标价。Airalo 于{" "}
            {AIRALO_READ_ON}在
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            核实，Simbye 在
            <a href="https://simbye.com/products/esim-japan" target="_blank" rel="noopener noreferrer nofollow">
              simbye.com/products/esim-japan
            </a>
            核实，两者都与<Guide en="/guides/esim/japan-esim-price-tracker">日本 eSIM 价格追踪</Guide>的每日价格数据（
            {pricesCheckedAt}）一致；Japan Wireless eSIM 以
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>
            为准（{JW_CHECKED}）。Klook eSIM 的价格随日期变化，请按你的出行日期打开商品页面查看。Sakura Mobile 的套餐、网络和日本手机号码选项见
            <Guide en="/guides/esim/sakura-mobile-review">Sakura Mobile 评测</Guide>，Reddit 上游客讨论较多的 eSIM 及其价格比较见
            <Guide en="/guides/esim/best-esim-japan-reddit">Reddit 日本 eSIM 推荐</Guide>。
          </p>
          <div className={buyStyles.buttons}>
            <a href={simbyeTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buy} target="_blank" rel="sponsored nofollow noopener">
              购买 Simbye（使用优惠码减 {SIMBYE_DISCOUNT_PERCENT}%）→
            </a>
            <KlookLink href={KLOOK_ESIM_URL} adPlacement={PLACEMENT} className={buyStyles.buy} target="_blank" rel={KLOOK_REL}>
              查看 Klook eSIM →
            </KlookLink>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
            优惠码 <strong>{SIMBYE_DISCOUNT_CODE}</strong> 可让所有 Simbye eSIM 套餐减 {SIMBYE_DISCOUNT_PERCENT}%；点击 Simbye
            按钮会自动使用优惠码。以上为推广链接。
          </p>
          <div className={buyStyles.buttons} style={{ marginTop: "0.75rem" }}>
            <a
              href={JW_ESIM_PLANS_URL}
              className={buyStyles.buySecondary}
              target="_blank"
              rel={JW_REL}
              data-placement="airalo-review-compare-jw"
            >
              Japan Wireless eSIM：5G 无限流量 →
            </a>
            <a href={airaloTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buySecondary} target="_blank" rel="sponsored nofollow noopener">
              购买 Airalo 日本 eSIM →
            </a>
          </div>
          <JwCouponNote product="esim" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection} id="moshi-moshi-vs-asialink">
          <span className={styles.sectionLabel}>选哪种 Airalo eSIM</span>
          <h2 className={styles.sectionTitle}>{FAQ_WHICH.q}</h2>
          <p className={styles.bodyText}>{FAQ_WHICH.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Airalo eSIM</th>
                    <th>可使用地区</th>
                    <th>固定流量（美元）</th>
                    <th>无限流量（美元）</th>
                    <th>日本网络</th>
                    <th>5G</th>
                    <th>热点</th>
                    <th>电话号码</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>结论</strong>
                    </td>
                    <td colSpan={7}>
                      <strong>
                        只去日本选 Moshi Moshi：7 天 5 GB 为 {mmUsd(5, 7)}，Asialink 为 $10.00；7 天无限流量为 {mmUsd(null, 7)}
                        ，Asialink 为 $23.00。
                      </strong>
                      只有日本是更长行程中的一站时才选 Asialink 或 Discover；只有 Discover+ 有电话号码，而且是美国 +1 号码。
                    </td>
                  </tr>
                  {AIRALO_LINES.map((l) => (
                    <tr key={l.name}>
                      <td className={styles.tdProvider}>{l.name}</td>
                      <td>{l.where}</td>
                      <td>{l.fixed}</td>
                      <td>{l.unlimited}</td>
                      <td>{l.networks}</td>
                      <td>{l.fiveG}</td>
                      <td>可以，前提是手机和网络支持</td>
                      <td>{l.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={noteStyle}>
            最后核实：{LAST_CHECKED}。美元价格以
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            （Moshi Moshi）、
            <a href={AIRALO_ASIA_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/asia-esim
            </a>
            （Asialink）与
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>
            （Discover、Discover+）上的标价为准；热点信息来自 Airalo
            <a href={AIRALO_HOTSPOT_URL} target="_blank" rel="noopener noreferrer nofollow">
              帮助中心
            </a>
            。Airalo 的亚洲和全球页面没有写明这些 eSIM 使用的日本网络，所以本表也不列出。表中只列出部分套餐，Moshi Moshi 的全部套餐见下方价格表。
          </p>
        </section>

        {/* The English page's <NextStepCards /> (lib/next-step.ts), in Simplified Chinese */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>购买 Airalo 前值得比较的两款 eSIM</h2>
          <div className={styles.sameDayGrid}>
            {NEXT_STEP.map((card) =>
              card.klook ? (
                <KlookLink key={card.title} href={card.href} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
                  <span className={styles.sameDayKind}>{card.kind}</span>
                  <span className={styles.sameDayTitle}>{card.title}</span>
                  <span className={styles.sameDayWhy}>{card.why}</span>
                  <span className={styles.sameDayCta}>{card.cta}</span>
                </KlookLink>
              ) : (
                <a key={card.title} href={card.href} target="_blank" rel="sponsored nofollow noopener" className={styles.sameDayCard}>
                  <span className={styles.sameDayKind}>{card.kind}</span>
                  <span className={styles.sameDayTitle}>{card.title}</span>
                  <span className={styles.sameDayWhy}>{card.why}</span>
                  <span className={styles.sameDayCta}>{card.cta}</span>
                </a>
              )
            )}
          </div>
        </section>

        <div id="pay-before-you-land" data-placement="pay-before-you-land">
          <KlookTripPrep
            label="抵达前付款"
            heading="抵达前还可以预订并付款的有哪些？"
            intro="出发前可以付款的不只是 eSIM。从机场前往市区的交通和最初几天的东京地铁通票，也都可以在出发前通过 Klook 预订。请按你抵达的机场选择："
            items={payBeforeLand}
            locale={LOCALE}
            headingLevel={3}
          />
        </div>

        {/* The English page's <EsimPageAnswer /> (lib/esim-page-answers.ts), in Simplified Chinese */}
        <div className={styles.verdictBox} data-placement="esim-page-answer">
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>简短回答</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
              如果你看重 App 和客服支持，Airalo 值得选择：7 天 5 GB 为 {A_5GB ? formatUsd(A_5GB.priceUsd) : "—"}。只看价格的话，
              {S5
                ? `Simbye 的 ${planName(S5.name)} 套餐为 ${formatUsd(S5.priceUsd)}，使用优惠码 ${SIMBYE_DISCOUNT_CODE} 后为 ${formatUsd(S5.discountedUsd ?? S5.priceUsd)}。`
                : "这里比较的服务商中 Simbye 的标价最低。"}
            </p>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              购买 Simbye eSIM{SIMBYE_FROM ? `（${formatUsd(SIMBYE_FROM.priceUsd)} 起）` : ""} →
            </a>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.7rem", lineHeight: 1.6 }}>
              或者{" "}
              <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} style={accent}>
                查看 Klook eSIM 价格 →
              </KlookLink>{" "}
              |{" "}
              <a href={getProvider("airalo").affiliateUrl} target="_blank" rel="sponsored nofollow noopener" style={accent}>
                购买 Airalo eSIM →
              </a>{" "}
              |{" "}
              <Guide en="/guides/esim/best-esim-japan" style={accent}>
                按需求选择日本 eSIM
              </Guide>
              <br />
              以上为推广链接。价格于 {pricesCheckedAt}核实。
            </p>
          </div>
        </div>

        {/* Quick Verdict */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速结论</span>
            <div className={styles.verdictStarRow}>
              <div className={styles.verdictStars}>
                <span className={styles.starFull}>★</span>
                <span className={styles.starFull}>★</span>
                <span className={styles.starFull}>★</span>
                <span className={styles.starFull}>★</span>
                <span className={styles.starHalf}>★</span>
              </div>
              <span className={styles.verdictScore}>4.5 / 5</span>
            </div>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>适合</p>
                <p className={styles.verdictStatValue}>短期旅行、第一次使用 eSIM 的人</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最低价格</p>
                <p className={styles.verdictStatValue}>{FROM}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>网络</p>
                <p className={styles.verdictStatValue}>{network(getProvider("airalo").network)}</p>
              </div>
            </div>
            <a href={AIRALO_VERDICT_URL} className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
              购买 Airalo 日本 eSIM →
            </a>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概况</span>
          <h2 className={styles.sectionTitle}>Airalo 是什么？</h2>
          <p className={styles.bodyText}>
            Airalo 是提供 200 多个国家和地区 eSIM 套餐的服务商，官网称已有超过 3,000 万人选择它。它没有自己的网络：日本 eSIM 以 SoftBank
            为主网络，完整网络列表中还有 KDDI 和 Rakuten（Airalo 日本页面，{AIRALO_READ_ON}核实），并通过 App 和网站提供仅限上网的套餐。
          </p>
          <p className={styles.bodyText}>
            Airalo 的日本套餐名为 &ldquo;Moshi Moshi&rdquo;。套餐从 {FROM} 起，最高 20 GB，另有无限流量套餐（7 天：{UNLIMITED}）；以下价格于{" "}
            {pricesCheckedAt}核实。所有套餐都仅限上网，不含语音通话和短信。
          </p>
          <p className={styles.bodyText}>
            另一家主打无限流量的服务商 Holafly 只提供无限流量套餐，使用 KDDI（au）和 SoftBank 网络，热点流量每天 1 GB；它的每日价格和网络见
            <Guide en="/guides/esim/holafly-japan-review" style={accent}>Holafly 日本评测</Guide>。Reddit 上对 Airalo 在日本是否好用的看法，以及与
            Saily、Ubigi、Simbye 的 7 天价格比较，见
            <Guide en="/guides/esim/best-esim-japan-reddit" style={accent}>Reddit 日本 eSIM 推荐</Guide>汇总。
          </p>
          <p className={styles.bodyText}>
            它最大的优点是使用简单：出发前购买并安装，eSIM 首次在日本连接移动网络时，套餐有效期才开始计算，到机场不需要领取任何东西。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>{FAQ_PRICE.q}</h2>
          <p className={styles.bodyText}>{FAQ_PRICE.a}</p>
          <PlanTable />
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem" }}>
            最后核实：{LAST_CHECKED}，以
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            为准（美元）。本页所有 Airalo 价格，也可以在
            <Guide en="/guides/esim/japan-esim-price-tracker">日本 eSIM 价格追踪</Guide>中按相同天数和流量查看。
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

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>适合谁</span>
          <h2 className={styles.sectionTitle}>Airalo 最适合哪些人？</h2>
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

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>设置方法</span>
          <h2 className={styles.sectionTitle}>{FAQ_INSTALL.q}</h2>
          <p className={styles.bodyText}>{FAQ_INSTALL.a}</p>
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
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            如果不通过 App，而是扫描服务商提供的二维码安装，或者使用 Android 手机？
            <Guide en="/guides/esim/how-to-set-up-esim-japan" style={accent}>
              iPhone 与 Android 设置日本 eSIM 的方法
            </Guide>
            列出了两种手机的设置路径，以及抵达后需要开启的选项。
          </p>
        </section>

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>总结</span>
          <h2 className={styles.sectionTitle}>结论</h2>
          <p className={styles.verdictText}>
            Airalo 日本 eSIM 适合希望使用知名 App、以 SoftBank 为主要网络，并能在同一张 eSIM 上充值的游客，行程从几天到一个月都可以。
          </p>
          <p className={styles.verdictText}>
            只看价格的话它不是最便宜的：在本页上方的比较中，{SIMBYE_CHEAPER}。所有套餐都仅限上网，打电话要用 WhatsApp 或 LINE。
          </p>
          <p className={styles.verdictText}>
            想要最低价格就比较 Simbye；如果本来就要在 Klook 预订机场交通或门票，Klook eSIM 可以在同一个订单里一起付款。
          </p>
          <a href={AIRALO_VERDICT_URL} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            购买 Airalo 日本 eSIM →
          </a>
        </section>

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>故障排除</span>
          <h2 className={styles.sectionTitle}>Airalo 在日本无法使用？快速解决方法</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            抵达后的问题大多是手机设置造成的，而不是网络本身。下面整理了这款 eSIM 使用的网络，以及游客常遇到的问题和最快的解决方法。
          </p>
          <div className={styles.faqList}>
            {worksInJapanFaq.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
          <div className={styles.tableWrap} style={{ marginTop: "1.5rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>问题</th>
                    <th>解决方法</th>
                  </tr>
                </thead>
                <tbody>
                  {commonIssues.map((row) => (
                    <tr key={row.problem}>
                      <td className={styles.tdProvider}>{row.problem}</td>
                      <td>{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            只比较价格？
            <Guide en="/guides/esim/simbye-japan-review" style={accent}>Simbye 日本 eSIM 评测</Guide>介绍了本页比较中最低的标价，
            <Guide en="/guides/esim/japan-esim-10-days" style={accent}>日本 eSIM 10 天</Guide>说明哪个 Airalo 套餐够 10 天行程、需要多少
            GB。Airalo 每天的价格，连同其他所有服务商的价格和每个价格的核实日期，见
            <Guide en="/guides/esim/japan-esim-price-tracker" style={accent}>今日日本 eSIM 价格追踪</Guide>。
          </p>
        </section>

        <FaqList items={faqItems} />

        <Related items={related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>比较所有日本 eSIM 选择</h2>
            <p className={styles.ctaBannerDesc}>从价格、可使用地区和功能比较 Airalo 与 Holafly、eSIM Go、Sakura Mobile。</p>
            <Link href={localGuide("/guides/esim/best-esim-japan", LOCALE).href} className={styles.ctaBannerBtn}>
              查看完整 eSIM 比较 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
