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
 * Traditional Chinese (Taiwan) edition of /guides/esim/airalo-japan-review (task jtk-20261226-TR01).
 * Mirrors the English page section for section, like the Korean edition: the opening answer, the fit
 * table, the Airalo / Simbye / Japan Wireless / Klook price table, Moshi Moshi vs Asialink, the
 * next-step cards, the pay-before-you-land block, the short answer, the quick verdict, overview, plan
 * table, pros and cons, who it suits, setup, verdict, troubleshooting and FAQ. Every price comes from
 * the same sources as the English page (data/esim-prices.json, lib/japan-wireless, and the Asialink /
 * Discover / Discover+ figures the English page lists from airalo.com on 15 Dec 2026); check dates are
 * the English page's. The English page's EsimPromoLine (Airalo Black Friday, ended 30 Nov 2026)
 * renders nothing after its end date, so it is left out here.
 *
 * Title: "Airalo" in Latin as airalo.com/zh-TW writes it, with 日本 eSIM, 評價 and 方案／費用
 * (checked 25 Dec 2026).
 */

const ROUTE = "/zh-tw/guides/esim/airalo-japan-review";
const LOCALE = "zh-tw" as const;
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
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "尚未確認";

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "6 Nov 2026" -> "2026-11-6", for dateLabel(). */
function isoOfEnDate(s: string): string {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  return m ? `${m[3]}-${EN_MONTH.indexOf(m[2]) + 1}-${m[1]}` : s;
}
const KLOOK_SPECS_CHECKED = dateLabel(isoOfEnDate(klookEsim.specsCheckedAt), LOCALE);

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_PRICE_UNKNOWN = "請至 Klook 查看";
const EN_MARK = "（英文）";

/** "Unlimited / 7 days" -> "吃到飽 / 7 天". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "吃到飽").replace(/(\d+) days?$/, "$1 天");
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
      ? "每天 3 GB 內高速，之後降速"
      : "每天 2 GB 內高速，之後 1 Mbps";
  return { usd: p.priceUsd, name: planName(p.name), codeUsd: p.discountedUsd, cap };
}

/** Cheapest Japan Wireless eSIM lasting `days` with `gb` GB (null = an unlimited plan). */
function jwCell(days: number, gb: number | null): Cell {
  const all = [
    ...JW_ESIM_4G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE ${p.gb} GB / ${p.days} 天`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_5G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `5G ${p.gb} GB / ${p.days} 天`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_4G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE 吃到飽 / ${p.days} 天`, cover: 3 * p.days, unl: true, cap: "每天 3 GB 內高速，之後 256 kbps" })),
    ...JW_ESIM_5G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `5G 吃到飽 / ${p.days} 天`, cover: Infinity, unl: true, cap: "無每日上限（合理使用政策）" })),
  ];
  const best = all
    .filter((p) => p.days >= days && (gb === null ? p.unl : p.cover >= gb))
    .sort((a, b) => a.usd - b.usd)[0];
  return best ? { usd: best.usd, name: best.name, cap: best.cap } : null;
}

const TRIPS: { label: string; days: number; gb: number | null }[] = [
  { label: "7 天、7 GB（每天 1 GB）", days: 7, gb: 7 },
  { label: "14 天、14 GB（每天 1 GB）", days: 14, gb: 14 },
  { label: "7 天、吃到飽", days: 7, gb: null },
  { label: "14 天、吃到飽", days: 14, gb: null },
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

/** "Simbye（4 列全部）" or "Simbye 3 列、Airalo 1 列". */
function winnerSummary(): string {
  const counts = new Map<string, number>();
  for (const r of compareRows) if (r.winner) counts.set(COL_NAME[r.winner], (counts.get(COL_NAME[r.winner]) ?? 0) + 1);
  const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 1) return `${sorted[0][0]}（${compareRows.length} 列全部）`;
  return sorted.map(([n, c]) => `${n} ${c} 列`).join("、");
}

const usd = (c: Cell): string => (c ? formatUsd(c.usd) : "—");

/** A Moshi Moshi (Airalo Japan) plan from the price file: gb null = unlimited. */
function mm(gb: number | null, days: number): EsimPlan | undefined {
  return getProvider("airalo").plans.find((p) => p.days === days && (gb === null ? p.unlimited : !p.unlimited && p.gb === gb));
}
const mmUsd = (gb: number | null, days: number): string => {
  const p = mm(gb, days);
  return p ? formatUsd(p.priceUsd) : "—";
};
const mmList = (pairs: [number, number][]): string => pairs.map(([gb, days]) => `${gb} GB / ${days} 天 ${mmUsd(gb, days)}`).join("、");

/** Airalo's eSIMs that work in Japan, as the English page lists them from airalo.com (15 Dec 2026, USD). */
const AIRALO_LINES: { name: string; where: string; fixed: string; unlimited: string; networks: string; fiveG: string; phone: string }[] = [
  {
    name: "Moshi Moshi",
    where: "僅限日本（日本全國，包含沖繩與北海道）",
    fixed: mmList([[1, 3], [3, 7], [5, 7], [10, 7], [10, 15], [20, 30], [50, 30]]),
    unlimited: `7 天 ${mmUsd(null, 7)}、15 天 ${mmUsd(null, 15)}、30 天 ${mmUsd(null, 30)}；每天 3 GB 內高速`,
    networks: "SoftBank（主要網路）、KDDI、Rakuten",
    fiveG: "是，三家網路皆支援 5G",
    phone: "否，僅提供上網服務",
  },
  {
    name: "Asialink",
    where: "亞洲區域 eSIM，日本是適用國家之一",
    fixed: "3 GB / 3 天 $6.00、5 GB / 7 天 $10.00、10 GB / 15 天 $17.00、20 GB / 30 天 $32.00、50 GB / 30 天 $50.00、20 GB / 90 天 $36.00",
    unlimited: "7 天 $23.00、15 天 $42.00、30 天 $65.00；每天 3 GB 內高速",
    networks: "Airalo 亞洲頁面未列出",
    fiveG: "未標示",
    phone: "否，僅提供上網服務",
  },
  {
    name: "Discover",
    where: "全球 eSIM，包含日本",
    fixed: "1 GB / 7 天 $5.00、3 GB / 7 天 $10.00、5 GB / 15 天 $17.00、10 GB / 30 天 $25.00",
    unlimited: "7 天 $30.00、15 天 $50.00、30 天 $80.00；每天 3 GB 內高速",
    networks: "未列出",
    fiveG: "未標示",
    phone: "否，僅提供上網服務",
  },
  {
    name: "Discover+",
    where: "附通話分鐘數與簡訊額度的全球 eSIM，包含日本",
    fixed: "1 GB + 通話 10 分鐘 + 簡訊 10 則 / 7 天 $9.00、2 GB + 通話 20 分鐘 + 簡訊 20 則 / 15 天 $17.00、3 GB + 通話 30 分鐘 + 簡訊 30 則 / 30 天 $36.00",
    unlimited: "無",
    networks: "未列出",
    fiveG: "未標示",
    phone: "有，+1（美國）號碼；接聽來電也會扣除通話分鐘數。沒有日本手機門號",
  },
];

const TITLE = "Airalo 日本 eSIM 評價 2026：方案費用、網路與設定";
const H1 = "Airalo 日本 eSIM 評價 2026：方案費用、網路與設定";
const DESC = `Airalo 日本 eSIM 評價：方案費用 ${planPrice(A_FROM)}、${planPrice(A_5GB)}，使用 SoftBank、KDDI 與 Rakuten 網路。與 Klook eSIM、Simbye、Sakura Mobile 的價格比較及設定方式。`;

const pros = [
  "Airalo 表示已有超過 3,000 萬人使用",
  "抵達前即可立即開通",
  `方案 ${FROM} 起，也有吃到飽方案`,
  "使用 SoftBank 5G 網路，KDDI 與 Rakuten 為其他可用網路",
  "可在 App 內加值，不需要新的 QR Code",
];

const cons = [
  "僅提供上網服務（不含語音通話與簡訊）",
  "需要支援 eSIM 的手機",
  `上方表格相同行程條件的 ${compareRows.length} 列中，有 ${simbyeCheaperRows} 列比 Simbye 貴`,
];

const whoFor = [
  {
    title: "短期旅客",
    desc: "需要行動上網、不需要語音通話的 1～4 週旅程。Airalo 的 7 天與 30 天方案適合大多數觀光行程。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    title: "第一次使用 eSIM 的人",
    desc: "在 Airalo App 中掃描 QR Code 並完成啟用的步驟很簡單，即使您從未使用過 eSIM，也能依照 App 的說明完成安裝。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "短期、低用量的旅程",
    desc: `Airalo 的小容量方案 ${FROM} 起，適合幾天內使用地圖與通訊軟體；需要更多流量時，請比較頁面上方的表格。`,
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
    title: "下載 Airalo App",
    desc: "iOS 與 Android 皆可免費下載，也可在 airalo.com 購買。請先建立帳號。",
  },
  {
    title: "購買日本方案",
    desc: "搜尋日本，選擇需要的天數與流量後結帳。eSIM 與安裝資訊會顯示在 App 中。",
  },
  {
    title: "出發前在 Wi-Fi 環境下安裝",
    desc: "可從 App 安裝，或從「設定」→「行動服務」（或「行動數據」）→「加入 eSIM」安裝。Airalo 的說明：保持穩定的網路連線、安裝過程中不要中斷，安裝後也不要刪除 eSIM。",
  },
  {
    title: "抵達日本後連線",
    desc: "開啟 Airalo 線路，將它設為行動數據使用的線路，並開啟這條線路的「數據漫遊」。使用期限從 eSIM 第一次在日本連上網路時開始計算，而不是從安裝時開始。",
  },
];

const FAQ_GOOD: FaqItem = {
  q: "Airalo 在日本好用嗎？",
  a: `好用，適合每天使用約 1～3 GB 的日本旅程。Airalo 的日本 eSIM（Moshi Moshi）是使用 SoftBank 5G 網路、僅提供上網服務的 eSIM，KDDI 與 Rakuten 為其他可用網路；費用從 ${planPrice(A_FROM)} 到 7 天吃到飽（每天 3 GB 內高速）${mmUsd(null, 7)}（Airalo 日本頁面，${AIRALO_READ_ON}確認）。它沒有電話號碼，語音通話需透過 WhatsApp 或 LINE，而且也不是最便宜的：本頁相同行程條件的 ${compareRows.length} 列中，有 ${simbyeCheaperRows} 列 Simbye 的定價較低。`,
};
const FAQ_WHICH: FaqItem = {
  q: "在日本該買哪一種 Airalo eSIM：Moshi Moshi 還是 Asialink？",
  a: `如果只去日本，請選 Moshi Moshi：7 天 5 GB 為 ${mmUsd(5, 7)}，Asialink 為 $10.00；7 天吃到飽為 ${mmUsd(null, 7)}，Asialink 為 $23.00。只有在同一趟旅程也會前往 Asialink 適用的其他亞洲國家時，Asialink 才比較划算。兩者都僅提供上網服務，吃到飽方案也都在每天超過 3 GB 後降速（Airalo 日本與亞洲頁面，${AIRALO_READ_ON}確認）。`,
};
const FAQ_CHEAPER: FaqItem = {
  q: "在日本，Airalo 比 Simbye 或 Klook eSIM 便宜嗎？",
  a: `以定價來看並沒有。7 天 7 GB 的價格為 Airalo ${usd(R7.cells.airalo)}、Simbye ${usd(R7.cells.simbye)}、Japan Wireless eSIM ${usd(R7.cells.jw)}；14 天吃到飽為 Airalo ${usd(U14.cells.airalo)}、Simbye ${usd(U14.cells.simbye)}、Japan Wireless eSIM ${usd(U14.cells.jw)}。各列最低價：${winnerSummary()}；Simbye 輸入折扣碼 ${SIMBYE_DISCOUNT_CODE} 可再折 ${SIMBYE_DISCOUNT_PERCENT}%。Klook eSIM 的價格依日期而異，各行程的價格請在 Klook 商品頁查看（價格於 ${pricesCheckedAt}確認）。`,
};
const FAQ_PRICE: FaqItem = {
  q: "Airalo 日本方案費用多少？",
  a: `Airalo 日本方案從 ${planPrice(A_FROM)} 到 7 天吃到飽方案 ${UNLIMITED}；7 天 5 GB 為 ${A_5GB ? formatUsd(A_5GB.priceUsd) : "—"}（美元價格，${pricesCheckedAt}確認）。`,
};
const FAQ_INSTALL: FaqItem = {
  q: "抵達前如何安裝 Airalo？",
  a: "在 Airalo App 或 airalo.com 購買方案後，出發前在 Wi-Fi 環境下安裝 eSIM，安裝過程中不要中斷。Airalo 表示使用期限從 eSIM 連上適用地區的行動網路時開始計算，因此在搭機前安裝不會消耗天數；抵達後請啟用 Airalo eSIM，並開啟「數據漫遊」。",
};
const answerFaq: FaqItem[] = [FAQ_GOOD, FAQ_WHICH, FAQ_CHEAPER, FAQ_PRICE, FAQ_INSTALL];

const faqItems: FaqItem[] = [
  {
    q: "Airalo 可靠嗎？",
    a: "可靠。Airalo 是透過 App 與網站提供 200 多個國家與地區數據方案的 eSIM 商店，官網表示已有超過 3,000 萬人選擇它。在日本，它的 eSIM 使用 SoftBank 網路，KDDI 與 Rakuten 為其他可用網路。",
  },
  {
    q: "在日本可以為 Airalo eSIM 加值嗎？",
    a: "可以，前提是該方案有提供加值方案：在 Airalo App 中購買後，會直接加到手機已安裝的 eSIM 上，不需要掃描新的 QR Code。Airalo 日本頁面說明這張 eSIM 可以線上加值。",
  },
  {
    q: "iPhone 可以使用 Airalo 嗎？",
    a: "可以，只要是支援 eSIM 且未被電信業者鎖定的 iPhone 即可。請前往「設定」→「行動服務」→「加入 eSIM」，或從 Airalo App 安裝。Airalo 表示被電信業者或網路鎖定的手機無法使用其 eSIM，因此請先向您在台灣使用的電信業者確認手機是否被鎖定。",
  },
];

const worksInJapanFaq: FaqItem[] = [
  {
    q: "Airalo 在日本使用哪家電信網路？",
    a: `Airalo 日本頁面上的主要網路為 SoftBank，完整網路清單另有 KDDI 與 Rakuten（${AIRALO_READ_ON}確認）。Airalo 說明 eSIM 可能會依網路的可用性與速度在這些網路之間切換，您也可以在手機設定中調整。`,
  },
  {
    q: "Airalo 比在機場買 SIM 卡好嗎？",
    a: "對大多數旅客來說是的。機場 SIM 卡需要在抵達後尋找櫃檯或販賣機，而 Airalo 在出發前購買並安裝，抵達後即可連線，不需要領取任何東西。",
  },
];

const commonIssues = [
  {
    problem: "抵達後 eSIM 無法連線",
    fix: "先開啟再關閉飛航模式。如果仍然沒有訊號，請到「設定」→「行動服務」（行動數據），手動選取 Airalo eSIM。",
  },
  {
    problem: "QR Code 無法掃描",
    fix: "請確認這組 QR Code 尚未使用過，eSIM 的 QR Code 只能使用一次。請開啟 Airalo App，點選「My eSIMs」找其他安裝方式（手動輸入資訊）。",
  },
  {
    problem: "可以上網但速度非常慢",
    fix: "請檢查 APN 設定。前往「設定」→「行動服務」→「行動數據選項」→「APN」，確認 APN 與 Airalo App 中的資訊相同。也可以重新啟動手機。",
  },
  {
    problem: "eSIM 顯示已啟用，但無法上網",
    fix: "請確認 Airalo eSIM 的「數據漫遊」已開啟。iPhone：「設定」→「行動服務」→ Airalo 方案 → 開啟「數據漫遊」。Android：「設定」→「網路」→「行動數據」→「漫遊」。",
  },
];

/** The English page's NextStepCards set for this route (lib/next-step.ts), in Traditional Chinese. */
const NEXT_STEP = [
  {
    kind: `eSIM · 輸入折扣碼 ${SIMBYE_DISCOUNT_CODE} 折 ${SIMBYE_DISCOUNT_PERCENT}%`,
    title: "Simbye 日本 eSIM",
    why: `透過此連結，Simbye 日本方案可享 ${SIMBYE_DISCOUNT_PERCENT}% 折扣；與 Airalo 按流量比較的結果，請看下方表格。`,
    cta: "查看 Simbye eSIM →",
    href: simbyeTrackedUrl(NEXT_STEP_PLACEMENT, TAG),
    klook: false,
  },
  {
    kind: "eSIM",
    title: "Klook 日本 eSIM",
    why: "SoftBank 5G 或 IIJ（使用 Docomo 網路）的行動數據，可與門票、機場交通在同一筆 Klook 訂單中預訂。",
    cta: "查看 Klook eSIM 方案 →",
    href: KLOOK_ESIM_URL,
    klook: true,
  },
];

const PAY_BEFORE_LAND_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "成田特快（N'EX）來回票",
    ctaLabel: "查看 N'EX 來回票 →",
    why: "抵達成田時：前往東京市中心的電車，和 eSIM 一樣可以在出發前付款。",
  },
  {
    label: "羽田機場利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    why: "抵達羽田時：前往東京主要飯店與車站的巴士座位，可在搭機前預訂。",
  },
  {
    label: "JR HARUKA 關空特急車票",
    ctaLabel: "查看 HARUKA 車票 →",
    why: "抵達關西機場時：前往京都或大阪的機場列車，可在出發前付款。",
  },
  {
    label: "東京地下鐵票（24／48／72 小時）",
    ctaLabel: "查看地下鐵票 →",
    why: "24、48 或 72 小時內無限次搭乘東京 Metro 與都營地下鐵，前幾天不必替 IC 卡儲值。",
  },
];
const payBeforeLand: KlookTripPrepItem[] = airaloReviewPayBeforeLand.map((item, i) => withKlookLocale(item, LOCALE, PAY_BEFORE_LAND_ZH[i] ?? {}));

const S5 = cheapestAtLeastGb("simbye", 5);
const SIMBYE_FROM = cheapestPlan("simbye");

const related: RelatedItem[] = [
  { href: localGuide("/guides/esim/best-esim-japan", LOCALE).href, title: "日本網卡推薦（2026）：eSIM 方案比較與 Klook 日本 eSIM" },
  { href: "/guides/esim/airalo-vs-holafly-japan", title: `Airalo vs Holafly 日本（2026）：該選哪一個？${EN_MARK}` },
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { href: "/zh-tw/guides/esim/best-esim-japan", label: "日本網卡推薦" }, { label: "Airalo 日本 eSIM 評價" }];

const noteStyle = { fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

/** The English page's ProviderPlanTable for Airalo, in Traditional Chinese. */
function PlanTable() {
  const provider = getProvider("airalo");
  const note = (n?: string | null) => (n && n.startsWith("Fair-use") ? "吃到飽方案適用合理使用政策" : null);
  return (
    <div>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["方案", "流量", "天數", "價格", "每 GB 價格"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plansFor("airalo").map((plan) => (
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
        <span className={tools.liveBadge}><span className={tools.liveDot} /> 每天查核價格</span>
        <span>
          美元價格依 {provider.name} 官網，{provider.fetchedAt ? dateLabel(provider.fetchedAt.slice(0, 10), LOCALE) : "尚未確認"}確認。{" "}
          <Guide en="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>比較所有業者 →</Guide>
        </span>
      </p>
    </div>
  );
}

export default function ZhTwAiraloJapanReviewPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(answerFaq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("airalo", ROUTE, "Airalo Japan eSIM", "從 Airalo App 安裝、僅提供上網服務的日本 eSIM，有固定流量與吃到飽方案。"),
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
            Airalo 的日本方案與價格、使用的電信網路、與 Klook eSIM、Simbye、Sakura Mobile 的比較，以及出發前的安裝方式。
          </p>
          <div className={styles.heroBadges}>
            {["每天查核價格", "獨立評測", "僅提供上網服務的 eSIM"].map((t) => (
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
          <strong>如果每天使用約 1～3 GB 就足夠，Airalo 在日本很好用：</strong>日本 eSIM（Moshi Moshi）的費用為 {planPrice(A_5GB)}、7 天
          10 GB {mmUsd(10, 7)}、7 天吃到飽 {UNLIMITED}，使用 <strong>SoftBank 5G</strong> 網路，也可使用 KDDI 與 Rakuten 網路（Airalo
          日本頁面，{AIRALO_READ_ON}確認）。吃到飽方案每天 3 GB 內高速，之後降速；Moshi Moshi 的所有方案都不附日本手機門號。它不是最便宜的：7 天
          7 GB 為 Simbye {usd(R7.cells.simbye)}、Airalo {usd(R7.cells.airalo)}，7 天吃到飽為 Simbye {usd(U7.cells.simbye)}、Airalo{" "}
          {usd(U7.cells.airalo)}。
        </p>

        <Disclosure />

        <section className={styles.bodySection} id="is-airalo-good-for-japan">
          <span className={styles.sectionLabel}>簡短回答</span>
          <h2 className={styles.sectionTitle}>{FAQ_GOOD.q}</h2>
          <p className={styles.bodyText}>{FAQ_GOOD.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>您的行程</th>
                    <th>適合 Airalo？</th>
                    <th>原因</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>結論</strong>
                    </td>
                    <td colSpan={2}>
                      <strong>
                        適合只去日本、每天使用約 1～3 GB 的旅客；它不是最便宜的，需要電話號碼或每天需要超過 3 GB 高速流量時，請選擇其他業者。
                      </strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>地圖、電車、LINE 與社群媒體（每天約 1 GB）</td>
                    <td>適合</td>
                    <td>
                      7 天 10 GB {mmUsd(10, 7)}；15 天 20 GB {mmUsd(20, 15)}
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>每天用量不超過 3 GB：視訊通話、上傳照片</td>
                    <td>適合</td>
                    <td>吃到飽 7 天 {mmUsd(null, 7)}，每天 3 GB 內高速，之後會降速，直到 24 小時後重置</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>每天超過 3 GB 仍需高速</td>
                    <td>有更適合的選擇</td>
                    <td>
                      Japan Wireless eSIM 5G 吃到飽方案在手機使用時沒有每日流量上限（7 天 {usd(U7.cells.jw)}，熱點分享每天 1 GB）；Klook eSIM 的吃到飽方案每天
                      10 GB 內高速
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>需要日本手機門號</td>
                    <td>不適合</td>
                    <td>
                      Moshi Moshi 僅提供上網服務；Airalo 的 Discover+ 提供的是美國 +1 號碼，不是日本手機門號（有日本手機門號的選擇請看{" "}
                      <Guide en="/guides/esim/sakura-mobile-review">Sakura Mobile 評價</Guide>）
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>同一趟旅程去日本與其他亞洲國家</td>
                    <td>適合，選 Asialink</td>
                    <td>
                      整趟旅程一張 eSIM；7 天吃到飽 $23.00，僅限日本的 Moshi Moshi 為 {mmUsd(null, 7)}（
                      <a href="#moshi-moshi-vs-asialink">見下表</a>）
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>相同天數與流量條件下的最低價</td>
                    <td>不適合</td>
                    <td>
                      <a href="#airalo-vs-klook-vs-simbye">價格表</a>的 {compareRows.length} 列中，有 {simbyeCheaperRows} 列 Simbye 較便宜
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p style={noteStyle}>
            最後確認：{LAST_CHECKED}。Airalo：{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            與{" "}
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>
            （Discover+）；Japan Wireless eSIM：{" "}
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>
            （價格於 {JW_CHECKED}確認）；Klook eSIM 的速度條件依其 {KLOOK_SPECS_CHECKED}的商品頁資訊。
          </p>
        </section>

        <section className={styles.comparisonSection} data-placement={PLACEMENT} id="airalo-vs-klook-vs-simbye">
          <span className={styles.sectionLabel}>價格比較</span>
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
                      <strong>結論</strong>
                    </td>
                    <td colSpan={COLS.length + 1}>
                      <strong>最低定價：{winnerSummary()}。</strong>如果重視 App 操作與 App 內加值，可選擇 Airalo；需要手機使用時沒有每日流量上限的 5G 方案，請選
                      Japan Wireless eSIM；門票或機場交通已在 Klook 預訂時，請選 Klook eSIM。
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
                                {cell.codeUsd ? `（使用折扣碼 ${formatUsd(cell.codeUsd)}）` : ""}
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
            最後確認：{LAST_CHECKED}。每格為該業者在該列天數以上、流量以上的最便宜方案，以美元定價表示。Airalo 依{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            ，Simbye 依{" "}
            <a href="https://simbye.com/products/esim-japan" target="_blank" rel="noopener noreferrer nofollow">
              simbye.com/products/esim-japan
            </a>
            ，於 {AIRALO_READ_ON}確認，兩者也與{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker">日本 eSIM 價格追蹤</Guide>的每日價格資料（{pricesCheckedAt}）一致；Japan
            Wireless eSIM 依{" "}
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>
            （{JW_CHECKED}）。Klook eSIM 的價格依日期而異，請以您的旅行日期在商品頁查看。Sakura Mobile 的方案、網路與日本手機門號選擇，請看{" "}
            <Guide en="/guides/esim/sakura-mobile-review">Sakura Mobile 評價</Guide>；Reddit 上旅客常討論的 eSIM 價格比較，請看{" "}
            <Guide en="/guides/esim/best-esim-japan-reddit">Reddit 日本 eSIM 推薦</Guide>。
          </p>
          <div className={buyStyles.buttons}>
            <a href={simbyeTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buy} target="_blank" rel="sponsored nofollow noopener">
              查看 Simbye（輸入折扣碼折 {SIMBYE_DISCOUNT_PERCENT}%）→
            </a>
            <KlookLink href={KLOOK_ESIM_URL} adPlacement={PLACEMENT} className={buyStyles.buy} target="_blank" rel={KLOOK_REL}>
              查看 Klook eSIM →
            </KlookLink>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
            輸入折扣碼 <strong>{SIMBYE_DISCOUNT_CODE}</strong>，所有 Simbye eSIM 方案可折 {SIMBYE_DISCOUNT_PERCENT}%；點擊 Simbye
            按鈕會自動套用。以上為聯盟連結。
          </p>
          <div className={buyStyles.buttons} style={{ marginTop: "0.75rem" }}>
            <a
              href={JW_ESIM_PLANS_URL}
              className={buyStyles.buySecondary}
              target="_blank"
              rel={JW_REL}
              data-placement="airalo-review-compare-jw"
            >
              Japan Wireless eSIM：5G 吃到飽 →
            </a>
            <a href={airaloTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buySecondary} target="_blank" rel="sponsored nofollow noopener">
              查看 Airalo 日本 eSIM →
            </a>
          </div>
          <JwCouponNote product="esim" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection} id="moshi-moshi-vs-asialink">
          <span className={styles.sectionLabel}>選擇 Airalo eSIM</span>
          <h2 className={styles.sectionTitle}>{FAQ_WHICH.q}</h2>
          <p className={styles.bodyText}>{FAQ_WHICH.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Airalo eSIM</th>
                    <th>適用地區</th>
                    <th>固定流量（USD）</th>
                    <th>吃到飽（USD）</th>
                    <th>日本的網路</th>
                    <th>5G</th>
                    <th>熱點分享</th>
                    <th>電話號碼</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>結論</strong>
                    </td>
                    <td colSpan={7}>
                      <strong>
                        只去日本請選 Moshi Moshi：7 天 5 GB 為 {mmUsd(5, 7)}，Asialink 為 $10.00；7 天吃到飽為 {mmUsd(null, 7)}，Asialink
                        為 $23.00。
                      </strong>{" "}
                      如果日本只是較長旅程中的其中一站，才適合選擇 Asialink 或 Discover；只有 Discover+ 附電話號碼，而且是美國 +1 號碼。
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
                      <td>可以，但需視手機與網路是否支援</td>
                      <td>{l.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={noteStyle}>
            最後確認：{LAST_CHECKED}。美元價格依{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            （Moshi Moshi）、{" "}
            <a href={AIRALO_ASIA_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/asia-esim
            </a>
            （Asialink）與{" "}
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>
            （Discover、Discover+）上的標示；熱點分享依 Airalo{" "}
            <a href={AIRALO_HOTSPOT_URL} target="_blank" rel="noopener noreferrer nofollow">
              說明中心
            </a>
            。Airalo 的亞洲與全球頁面沒有列出這些 eSIM 在日本使用的網路，因此本表也不列出。表中只列出部分方案，Moshi Moshi
            的所有方案請看下方價格表。
          </p>
        </section>

        {/* The English page's <NextStepCards /> (lib/next-step.ts), in Traditional Chinese */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>下一步</span>
          <h2 className={styles.sectionTitle}>購買 Airalo 前，請先比較這兩款 eSIM</h2>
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
            label="出發前付款"
            heading="出發前還有什麼可以先付款？"
            intro="出發前可以先處理的不只有 eSIM。機場到市區的交通，以及前幾天的東京地鐵乘車券，也都能在出發前於 Klook 預訂；請依您抵達的機場選擇："
            items={payBeforeLand}
            locale={LOCALE}
            headingLevel={3}
          />
        </div>

        {/* The English page's <EsimPageAnswer /> (lib/esim-page-answers.ts), in Traditional Chinese */}
        <div className={styles.verdictBox} data-placement="esim-page-answer">
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>簡短回答</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
              如果您重視 App 與客服，Airalo 值得選擇：7 天 5 GB 為 {A_5GB ? formatUsd(A_5GB.priceUsd) : "—"}。只看價格的話，
              {S5
                ? `Simbye 的 ${planName(S5.name)} 方案為 ${formatUsd(S5.priceUsd)}，輸入折扣碼 ${SIMBYE_DISCOUNT_CODE} 後為 ${formatUsd(S5.discountedUsd ?? S5.priceUsd)}。`
                : "本頁比較的業者中，Simbye 的定價最低。"}
            </p>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              查看 Simbye eSIM{SIMBYE_FROM ? `（${formatUsd(SIMBYE_FROM.priceUsd)} 起）` : ""} →
            </a>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.7rem", lineHeight: 1.6 }}>
              或{" "}
              <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} style={accent}>
                查看 Klook eSIM 價格 →
              </KlookLink>{" "}
              ·{" "}
              <a href={getProvider("airalo").affiliateUrl} target="_blank" rel="sponsored nofollow noopener" style={accent}>
                查看 Airalo eSIM →
              </a>{" "}
              ·{" "}
              <Guide en="/guides/esim/best-esim-japan" style={accent}>
                依需求挑選日本 eSIM
              </Guide>
              <br />
              以上為聯盟連結。價格於 {pricesCheckedAt}確認。
            </p>
          </div>
        </div>

        {/* Quick Verdict */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速結論</span>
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
                <p className={styles.verdictStatLabel}>適合對象</p>
                <p className={styles.verdictStatValue}>短期旅行、第一次使用 eSIM 的人</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最低價格</p>
                <p className={styles.verdictStatValue}>{FROM}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>網路</p>
                <p className={styles.verdictStatValue}>{network(getProvider("airalo").network)}</p>
              </div>
            </div>
            <a href={AIRALO_VERDICT_URL} className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
              查看 Airalo 日本 eSIM →
            </a>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概覽</span>
          <h2 className={styles.sectionTitle}>Airalo 是什麼？</h2>
          <p className={styles.bodyText}>
            Airalo 是提供 200 多個國家與地區 eSIM 方案的商店，官網表示已有超過 3,000 萬人選擇它。它沒有自己的電信網路：日本 eSIM 以 SoftBank
            為主要網路，完整網路清單另有 KDDI 與 Rakuten（Airalo 日本頁面，{AIRALO_READ_ON}確認），並透過 App 與網站提供僅限上網服務的方案。
          </p>
          <p className={styles.bodyText}>
            Airalo 的日本方案以「Moshi Moshi」為名。方案從 {FROM} 起，最多到 20 GB，另有吃到飽方案（7 天：{UNLIMITED}）；以下價格於{" "}
            {pricesCheckedAt}確認。所有方案都僅提供上網服務，不含語音通話與簡訊。
          </p>
          <p className={styles.bodyText}>
            另一家主打吃到飽方案的業者 Holafly 只提供吃到飽方案，使用 KDDI（au）與 SoftBank 網路，熱點分享每天 1 GB；每日價格與網路請看{" "}
            <Guide en="/guides/esim/holafly-japan-review" style={accent}>Holafly 日本評價</Guide>。Reddit 上對 Airalo 在日本好不好用的看法，以及與
            Saily、Ubigi、Simbye 的 7 天價格比較，請看{" "}
            <Guide en="/guides/esim/best-esim-japan-reddit" style={accent}>Reddit 日本 eSIM 推薦</Guide>的整理。
          </p>
          <p className={styles.bodyText}>
            最大的優點是簡單：出發前購買並安裝，方案效期會從 eSIM 首次在日本連上網路時開始計算，不需要在機場領取任何東西。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>費用</span>
          <h2 className={styles.sectionTitle}>{FAQ_PRICE.q}</h2>
          <p className={styles.bodyText}>{FAQ_PRICE.a}</p>
          <PlanTable />
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem" }}>
            最後確認：{LAST_CHECKED}，依{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            （美元）。本頁相同天數與流量的 Airalo 價格，也都列在{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker">日本 eSIM 價格追蹤</Guide>中。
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

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>適合對象</span>
          <h2 className={styles.sectionTitle}>Airalo 適合哪些人？</h2>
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
          <span className={styles.sectionLabel}>設定教學</span>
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
            如果不透過 App，而是用業者提供的 QR Code 安裝，或使用 Android 手機？{" "}
            <Guide en="/guides/esim/how-to-set-up-esim-japan" style={accent}>
              iPhone 與 Android 的日本 eSIM 設定方式
            </Guide>
            列出兩種手機的設定路徑，以及抵達後需要開啟的項目。
          </p>
        </section>

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>總結</span>
          <h2 className={styles.sectionTitle}>結論</h2>
          <p className={styles.verdictText}>
            Airalo 日本 eSIM 適合想使用知名 App、以 SoftBank 為主要網路，並希望在同一張 eSIM 上加值的旅客，行程從幾天到一個月皆可。
          </p>
          <p className={styles.verdictText}>
            只看價格的話，它不是最便宜的：在本頁上方的比較中，相同行程條件的 {compareRows.length} 列裡有 {simbyeCheaperRows} 列 Simbye
            較便宜。所有方案都僅提供上網服務，語音通話需透過 WhatsApp 或 LINE。
          </p>
          <p className={styles.verdictText}>
            想要最低價格，請比較 Simbye；如果機場交通或門票本來就要在 Klook 預訂，Klook eSIM 可以在同一筆訂單中一起結帳。
          </p>
          <a href={AIRALO_VERDICT_URL} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            查看 Airalo 日本 eSIM →
          </a>
        </section>

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>疑難排解</span>
          <h2 className={styles.sectionTitle}>Airalo 在日本無法使用？快速解決方法</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            抵達後的問題大多是手機設定，而不是網路本身。以下整理 eSIM 使用的網路，以及旅客常遇到問題的快速解決方法。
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
                    <th>問題</th>
                    <th>解決方法</th>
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
            只比較價格嗎？{" "}
            <Guide en="/guides/esim/simbye-japan-review" style={accent}>Simbye 日本 eSIM 評價</Guide>整理了本頁比較中的最低定價，{" "}
            <Guide en="/guides/esim/japan-esim-10-days" style={accent}>日本 eSIM 10 天方案</Guide>則說明哪個 Airalo 方案適合 10
            天行程，以及需要多少 GB。Airalo 的每日價格，以及其他所有業者的價格與各價格的確認日期，請看{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker" style={accent}>今日日本 eSIM 價格追蹤</Guide>。
          </p>
        </section>

        <FaqList items={faqItems} />

        <Related items={related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>比較所有日本 eSIM 選擇</h2>
            <p className={styles.ctaBannerDesc}>Airalo 與 Holafly、eSIM Go、Sakura Mobile 的價格、網路涵蓋範圍與功能比較。</p>
            <Link href={localGuide("/guides/esim/best-esim-japan", LOCALE).href} className={styles.ctaBannerBtn}>
              查看完整 eSIM 比較 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
