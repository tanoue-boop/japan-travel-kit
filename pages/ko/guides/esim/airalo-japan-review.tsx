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
 * Korean edition of /guides/esim/airalo-japan-review (task jtk-20261226-TR01). Mirrors the English
 * page section for section: the opening answer, the fit table, the Airalo / Simbye / Japan Wireless /
 * Klook price table, Moshi Moshi vs Asialink, the next-step cards, the pay-before-you-land block, the
 * short answer, the quick verdict, overview, plan table, pros and cons, who it suits, setup, verdict,
 * troubleshooting and FAQ. Every price comes from the same sources as the English page
 * (data/esim-prices.json, lib/japan-wireless, and the Asialink / Discover / Discover+ figures the
 * English page lists from airalo.com on 15 Dec 2026); check dates are the English page's.
 * The English page's EsimPromoLine (Airalo Black Friday, ended 30 Nov 2026) renders nothing after
 * its end date, so it is left out here.
 *
 * Title: "에어알로(Airalo)" as airalo.com/ko, haniseoul ko and saily ko write it, then "에어알로";
 * 일본 eSIM, 후기 and 요금 as Korean searches write them (checked 25 Dec 2026).
 */

const ROUTE = "/ko/guides/esim/airalo-japan-review";
const LOCALE = "ko" as const;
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
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "확인 전";

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "6 Nov 2026" -> "2026-11-6", for dateLabel(). */
function isoOfEnDate(s: string): string {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  return m ? `${m[3]}-${EN_MONTH.indexOf(m[2]) + 1}-${m[1]}` : s;
}
const KLOOK_SPECS_CHECKED = dateLabel(isoOfEnDate(klookEsim.specsCheckedAt), LOCALE);

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_PRICE_UNKNOWN = "클룩에서 확인";
const EN_MARK = "(영어)";

/** "Unlimited / 7 days" -> "무제한 / 7일". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "무제한").replace(/(\d+) days?$/, "$1일");
}
/** "SoftBank (+2 others)" -> "SoftBank 외 2개". */
const network = (s: string) => s.replace(/\s*\(\+(\d+) others?\)/, " 외 $1개");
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
      ? "하루 3 GB까지 고속, 이후 감속"
      : "하루 2 GB까지 고속, 이후 1 Mbps";
  return { usd: p.priceUsd, name: planName(p.name), codeUsd: p.discountedUsd, cap };
}

/** Cheapest Japan Wireless eSIM lasting `days` with `gb` GB (null = an unlimited plan). */
function jwCell(days: number, gb: number | null): Cell {
  const all = [
    ...JW_ESIM_4G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE ${p.gb} GB / ${p.days}일`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_5G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `5G ${p.gb} GB / ${p.days}일`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_4G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE 무제한 / ${p.days}일`, cover: 3 * p.days, unl: true, cap: "하루 3 GB까지 고속, 이후 256 kbps" })),
    ...JW_ESIM_5G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `5G 무제한 / ${p.days}일`, cover: Infinity, unl: true, cap: "하루 제한 없음(공정 사용 정책)" })),
  ];
  const best = all
    .filter((p) => p.days >= days && (gb === null ? p.unl : p.cover >= gb))
    .sort((a, b) => a.usd - b.usd)[0];
  return best ? { usd: best.usd, name: best.name, cap: best.cap } : null;
}

const TRIPS: { label: string; days: number; gb: number | null }[] = [
  { label: "7일, 7 GB(하루 1 GB)", days: 7, gb: 7 },
  { label: "14일, 14 GB(하루 1 GB)", days: 14, gb: 14 },
  { label: "7일, 무제한", days: 7, gb: null },
  { label: "14일, 무제한", days: 14, gb: null },
];

type ColKey = "airalo" | "simbye" | "jw";
const COLS: { key: ColKey; name: string }[] = [
  { key: "airalo", name: "에어알로" },
  { key: "simbye", name: "Simbye" },
  { key: "jw", name: "Japan Wireless eSIM" },
];
const COL_NAME: Record<ColKey, string> = { airalo: "에어알로", simbye: "Simbye", jw: "Japan Wireless eSIM" };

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

/** 4 -> "네 가지" (native Korean counter for 1-4, digits above). */
const koCount = (n: number): string => (n >= 1 && n <= 4 ? `${["한", "두", "세", "네"][n - 1]} 가지` : `${n}가지`);

/** "네 가지 여행 조건 모두" or "네 가지 여행 조건 중 세 가지 조건에서": where Simbye's list price is lower. */
const simbyeScope =
  simbyeCheaperRows === compareRows.length
    ? `${koCount(compareRows.length)} 여행 조건 모두`
    : `${koCount(compareRows.length)} 여행 조건 중 ${koCount(simbyeCheaperRows)} 조건에서`;

/** "Simbye(네 가지 조건 모두)" or "Simbye 세 가지 조건, 에어알로 한 가지 조건". */
function winnerSummary(): string {
  const counts = new Map<string, number>();
  for (const r of compareRows) if (r.winner) counts.set(COL_NAME[r.winner], (counts.get(COL_NAME[r.winner]) ?? 0) + 1);
  const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 1) return `${sorted[0][0]}(${koCount(compareRows.length)} 조건 모두)`;
  return sorted.map(([n, c]) => `${n} ${koCount(c)} 조건`).join(", ");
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
const mmList = (pairs: [number, number][]): string => pairs.map(([gb, days]) => `${gb} GB / ${days}일 ${mmUsd(gb, days)}`).join(", ");

/** Airalo's eSIMs that work in Japan, as the English page lists them from airalo.com (15 Dec 2026, USD). */
const AIRALO_LINES: { name: string; where: string; fixed: string; unlimited: string; networks: string; fiveG: string; phone: string }[] = [
  {
    name: "Moshi Moshi",
    where: "일본 전용(오키나와와 홋카이도를 포함한 일본 전역)",
    fixed: mmList([[1, 3], [3, 7], [5, 7], [10, 7], [10, 15], [20, 30], [50, 30]]),
    unlimited: `7일 ${mmUsd(null, 7)}, 15일 ${mmUsd(null, 15)}, 30일 ${mmUsd(null, 30)}. 하루 3 GB까지 고속`,
    networks: "SoftBank(주 통신망), KDDI, Rakuten",
    fiveG: "예, 세 통신망 모두 5G",
    phone: "아니요, 데이터 전용",
  },
  {
    name: "Asialink",
    where: "아시아 지역 eSIM. 일본도 사용 가능한 국가 중 하나",
    fixed: "3 GB / 3일 $6.00, 5 GB / 7일 $10.00, 10 GB / 15일 $17.00, 20 GB / 30일 $32.00, 50 GB / 30일 $50.00, 20 GB / 90일 $36.00",
    unlimited: "7일 $23.00, 15일 $42.00, 30일 $65.00. 하루 3 GB까지 고속",
    networks: "에어알로 아시아 페이지에 표시 없음",
    fiveG: "표시 없음",
    phone: "아니요, 데이터 전용",
  },
  {
    name: "Discover",
    where: "글로벌 eSIM. 일본 포함",
    fixed: "1 GB / 7일 $5.00, 3 GB / 7일 $10.00, 5 GB / 15일 $17.00, 10 GB / 30일 $25.00",
    unlimited: "7일 $30.00, 15일 $50.00, 30일 $80.00. 하루 3 GB까지 고속",
    networks: "표시 없음",
    fiveG: "표시 없음",
    phone: "아니요, 데이터 전용",
  },
  {
    name: "Discover+",
    where: "통화와 SMS가 포함된 글로벌 eSIM. 일본 포함",
    fixed: "1 GB + 통화 10분 + SMS 10건 / 7일 $9.00, 2 GB + 통화 20분 + SMS 20건 / 15일 $17.00, 3 GB + 통화 30분 + SMS 30건 / 30일 $36.00",
    unlimited: "없음",
    networks: "표시 없음",
    fiveG: "표시 없음",
    phone: "예, +1(미국) 번호. 걸려 오는 전화도 통화 시간에서 차감. 일본 번호는 없음",
  },
];

const TITLE = "에어알로(Airalo) 일본 eSIM 후기 2026: 요금·통신망·설정";
const H1 = "에어알로(Airalo) 일본 eSIM 후기 2026: 요금·통신망·설정";
const DESC = `에어알로(Airalo) 일본 eSIM 요금은 ${planPrice(A_FROM)}, ${planPrice(A_5GB)}이며 SoftBank, KDDI, Rakuten 망을 씁니다. 클룩 eSIM, Simbye, Sakura Mobile과의 요금 비교와 설정 방법.`;

const pros = [
  "에어알로는 3,000만 명 이상이 이용했다고 밝힘",
  "도착 전에 바로 개통 가능",
  `최저 요금 ${FROM}, 무제한 요금제도 있음`,
  "SoftBank 5G, 예비 통신망으로 KDDI와 Rakuten",
  "앱에서 충전, 새 QR 코드 불필요",
];

const cons = [
  "데이터 전용(음성 통화와 SMS 없음)",
  "eSIM을 지원하는 휴대폰 필요",
  `위 가격 비교표의 ${simbyeScope} Simbye보다 비쌈`,
];

const whoFor = [
  {
    title: "단기 여행자",
    desc: "통화보다 모바일 데이터가 필요한 1~4주 여행. 에어알로의 7일, 30일 요금제가 대부분의 관광 일정에 맞습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    title: "eSIM을 처음 쓰는 사람",
    desc: "에어알로 앱에서는 QR 코드를 스캔하고 개통하는 과정이 간단합니다. eSIM을 한 번도 써 본 적이 없어도 앱의 안내대로 설치할 수 있습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "짧고 데이터를 적게 쓰는 여행",
    desc: `에어알로의 소용량 요금제는 ${FROM}부터이며 며칠간 지도와 메신저를 사용하기에 적합합니다. 더 많은 데이터가 필요하다면 위쪽 표를 비교하세요.`,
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
    title: "에어알로 앱 내려받기",
    desc: "iOS와 Android에서 무료로 받을 수 있고, airalo.com에서도 살 수 있습니다. 계정을 만드세요.",
  },
  {
    title: "일본 요금제 구매",
    desc: "일본을 검색해 필요한 일수와 데이터를 고르고 결제하세요. eSIM과 설치 정보가 앱에 표시됩니다.",
  },
  {
    title: "출국 전에 와이파이에서 설치",
    desc: "앱에서 설치하거나 설정 → 셀룰러(또는 모바일 데이터) → eSIM 추가로 설치하세요. 에어알로는 안정적인 인터넷 연결을 유지하고, 설치를 중단하지 말고, 설치 후 eSIM을 삭제하지 말라고 안내합니다.",
  },
  {
    title: "일본에 도착하면 연결",
    desc: "에어알로 회선을 켜고 모바일 데이터용 회선으로 설정한 뒤, 이 회선의 데이터 로밍을 켜세요. 이용 기간은 설치한 때가 아니라 eSIM이 일본에서 처음 통신망에 연결될 때 시작됩니다.",
  },
];

const FAQ_GOOD: FaqItem = {
  q: "에어알로는 일본에서 쓰기 좋은가요?",
  a: `네, 하루 1~3 GB 정도를 쓰는 일본 여행이라면 좋습니다. 에어알로의 일본 eSIM(Moshi Moshi)은 데이터 전용 eSIM으로, SoftBank 5G를 주 통신망으로 사용하며 KDDI와 Rakuten 통신망도 이용할 수 있습니다. 요금은 ${planPrice(A_FROM)}부터 7일 무제한(하루 3 GB까지 고속) ${mmUsd(null, 7)}까지입니다(에어알로 일본 페이지, ${AIRALO_READ_ON} 확인). 전화번호가 없으므로 통화는 WhatsApp이나 LINE으로 해야 하고, 가장 저렴하지도 않습니다. 가격 비교표의 ${simbyeScope} Simbye의 정가가 더 낮습니다.`,
};
const FAQ_WHICH: FaqItem = {
  q: "일본에서는 에어알로 eSIM 중 무엇을 사야 하나요? Moshi Moshi와 Asialink 비교",
  a: `일본만 여행한다면 Moshi Moshi입니다. 7일 5 GB는 ${mmUsd(5, 7)}로 Asialink의 $10.00보다 싸고, 7일 무제한은 ${mmUsd(null, 7)}로 Asialink의 $23.00보다 쌉니다. Asialink가 더 나은 경우는 같은 여행에서 Asialink를 사용할 수 있는 다른 아시아 국가도 방문할 때뿐입니다. 둘 다 데이터 전용이고, 둘 다 무제한 요금제는 하루 3 GB를 넘으면 느려집니다(에어알로 일본, 아시아 페이지, ${AIRALO_READ_ON} 확인).`,
};
const FAQ_CHEAPER: FaqItem = {
  q: "에어알로는 일본에서 Simbye나 클룩 eSIM보다 저렴한가요?",
  a: `아니요, 정가 기준으로는 아닙니다. 7일 7 GB는 에어알로 ${usd(R7.cells.airalo)}, Simbye ${usd(R7.cells.simbye)}, Japan Wireless eSIM ${usd(R7.cells.jw)}이고, 14일 무제한은 에어알로 ${usd(U14.cells.airalo)}, Simbye ${usd(U14.cells.simbye)}, Japan Wireless eSIM ${usd(U14.cells.jw)}입니다. 각 조건의 최저가는 ${winnerSummary()}이며, Simbye는 코드 ${SIMBYE_DISCOUNT_CODE}를 입력하면 ${SIMBYE_DISCOUNT_PERCENT}% 더 할인됩니다. 클룩 eSIM 가격은 날짜에 따라 달라지므로 여행별 가격은 클룩 상품 페이지에서 확인하세요(가격 ${pricesCheckedAt} 확인).`,
};
const FAQ_PRICE: FaqItem = {
  q: "에어알로 일본 요금은 얼마인가요?",
  a: `에어알로 일본 요금제는 ${planPrice(A_FROM)}부터 7일 무제한 요금제 ${UNLIMITED}까지이고, 7일 5 GB는 ${A_5GB ? formatUsd(A_5GB.priceUsd) : "—"}입니다(미국 달러, ${pricesCheckedAt} 확인).`,
};
const FAQ_INSTALL: FaqItem = {
  q: "도착 전에 에어알로를 어떻게 설치하나요?",
  a: "에어알로 앱이나 airalo.com에서 요금제를 산 뒤, 출국 전에 Wi-Fi에 연결한 상태에서 eSIM 설치를 끝까지 완료하세요. 에어알로는 eSIM이 이용 지역의 모바일 통신망에 연결될 때 이용 기간이 시작된다고 안내하므로, 비행 전에 설치해도 이용 일수가 줄지 않습니다. 일본에 도착하면 회선을 켜고 데이터 로밍을 켜세요.",
};
const answerFaq: FaqItem[] = [FAQ_GOOD, FAQ_WHICH, FAQ_CHEAPER, FAQ_PRICE, FAQ_INSTALL];

const faqItems: FaqItem[] = [
  {
    q: "에어알로는 믿을 만한가요?",
    a: "네. 에어알로는 앱과 웹사이트에서 200곳 이상의 국가와 지역용 데이터 요금제를 제공하는 eSIM 스토어이며, 자사 사이트에서 3,000만 명 이상이 이용했다고 밝힙니다. 일본에서는 SoftBank를 주 통신망으로 사용하며, KDDI와 Rakuten 통신망도 이용할 수 있습니다.",
  },
  {
    q: "일본에서 에어알로 eSIM을 충전할 수 있나요?",
    a: "네, 충전 패키지가 제공되는 경우 가능합니다. 에어알로 앱에서 사면 휴대폰에 이미 설치된 eSIM에 추가되며, 새 QR 코드를 스캔할 필요가 없습니다. 에어알로 일본 페이지는 이 eSIM의 데이터를 온라인으로 충전할 수 있다고 설명합니다.",
  },
  {
    q: "iPhone에서 에어알로를 쓸 수 있나요?",
    a: "네, eSIM을 지원하고 SIM 잠금이 해제된 iPhone이라면 쓸 수 있습니다. 설정 → 셀룰러 → eSIM 추가로 가거나 에어알로 앱에서 설치하세요. 에어알로는 SIM 잠금이 해제되지 않은 단말기에서는 eSIM을 쓸 수 없다고 밝히므로, 먼저 한국에서 이용 중인 통신사에 잠금 여부를 확인하세요.",
  },
];

const worksInJapanFaq: FaqItem[] = [
  {
    q: "에어알로는 일본에서 어떤 통신망을 쓰나요?",
    a: `에어알로 일본 페이지에서는 SoftBank가 주 통신망이고, 전체 통신망 목록에는 KDDI와 Rakuten도 있습니다(${AIRALO_READ_ON} 확인). 에어알로는 eSIM은 통신망 이용 가능 여부와 속도에 따라 통신망을 전환하며, 휴대전화 설정에서 직접 바꿀 수도 있다고 안내합니다.`,
  },
  {
    q: "공항에서 SIM을 사는 것보다 에어알로가 나은가요?",
    a: "대부분의 여행자에게는 그렇습니다. 공항에서 파는 SIM 카드는 도착한 뒤 카운터나 자판기를 찾아야 하지만, 에어알로는 출국 전에 사서 설치해 두면 도착 후 바로 연결되고 받으러 갈 것이 없습니다.",
  },
];

const commonIssues = [
  {
    problem: "도착 후 eSIM이 연결되지 않음",
    fix: "비행기 모드를 켰다가 끄세요. 그래도 신호가 없으면 설정 → 셀룰러(모바일 데이터)에서 에어알로 eSIM 회선을 직접 선택하세요.",
  },
  {
    problem: "QR 코드가 스캔되지 않음",
    fix: "이미 스캔하지 않았는지 확인하세요. eSIM QR 코드는 한 번만 쓸 수 있습니다. 에어알로 앱에서 'My eSIMs'를 눌러 다른 설치 방법(수동 입력 정보)을 찾으세요.",
  },
  {
    problem: "모바일 데이터는 되지만 매우 느림",
    fix: "APN 설정을 확인하세요. 설정 → 셀룰러 → 셀룰러 데이터 옵션 → APN에서 앱에 안내된 APN 값과 일치하는지 확인하세요. 또는 휴대폰을 다시 시작하세요.",
  },
  {
    problem: "eSIM은 활성 상태인데 인터넷이 안 됨",
    fix: "에어알로 eSIM 회선의 '데이터 로밍'이 켜져 있는지 확인하세요. iPhone은 설정 → 셀룰러 → 에어알로 요금제 → 데이터 로밍 켜기, Android는 설정 → 네트워크 → 모바일 데이터 → 로밍입니다.",
  },
];

/** The English page's NextStepCards set for this route (lib/next-step.ts), in Korean. */
const NEXT_STEP = [
  {
    kind: `eSIM · 코드 ${SIMBYE_DISCOUNT_CODE}로 ${SIMBYE_DISCOUNT_PERCENT}% 할인`,
    title: "Simbye 일본 eSIM",
    why: `아래 링크로 Simbye 일본 eSIM 페이지에 들어가면 일본 요금제에 ${SIMBYE_DISCOUNT_PERCENT}% 할인이 적용됩니다. 에어알로와 GB별로 비교한 결과는 아래 표에 있습니다.`,
    cta: "Simbye eSIM 보기 →",
    href: simbyeTrackedUrl(NEXT_STEP_PLACEMENT, TAG),
    klook: false,
  },
  {
    kind: "eSIM",
    title: "클룩 일본 eSIM",
    why: "SoftBank 5G 또는 IIJ(Docomo) 모바일 데이터를 입장권, 공항 이동 상품 등 클룩에서 다른 상품과 함께 결제할 수 있습니다.",
    cta: "클룩 eSIM 요금제 보기 →",
    href: KLOOK_ESIM_URL,
    klook: true,
  },
];

const PAY_BEFORE_LAND_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "나리타 익스프레스(N'EX) 왕복권",
    ctaLabel: "N'EX 왕복권 보기 →",
    why: "나리타에 도착할 때: 도쿄 중심부로 가는 열차를 eSIM처럼 출국 전에 결제할 수 있습니다.",
  },
  {
    label: "하네다 공항 리무진 버스",
    ctaLabel: "하네다 버스 보기 →",
    why: "하네다에 도착할 때: 도쿄의 주요 호텔과 역으로 가는 버스 좌석을 비행 전에 예약할 수 있습니다.",
  },
  {
    label: "JR 하루카 공항 특급 열차권",
    ctaLabel: "하루카 열차권 보기 →",
    why: "간사이 공항에 도착할 때: 교토나 오사카로 가는 공항 열차를 출국 전에 결제할 수 있습니다.",
  },
  {
    label: "도쿄 서브웨이 티켓(24/48/72시간)",
    ctaLabel: "서브웨이 티켓 보기 →",
    why: "도쿄 메트로와 도에이 지하철을 24, 48, 72시간 동안 무제한으로 탈 수 있어, 처음 며칠은 IC 카드를 충전하지 않아도 됩니다.",
  },
];
const payBeforeLand: KlookTripPrepItem[] = airaloReviewPayBeforeLand.map((item, i) => withKlookLocale(item, LOCALE, PAY_BEFORE_LAND_KO[i] ?? {}));

const S5 = cheapestAtLeastGb("simbye", 5);
const SIMBYE_FROM = cheapestPlan("simbye");

const related: RelatedItem[] = [
  { href: localGuide("/guides/esim/best-esim-japan", LOCALE).href, title: "일본 이심 추천 2026: eSIM 7곳 비교·7일 가격" },
  { href: "/guides/esim/airalo-vs-holafly-japan", title: `에어알로 vs Holafly 일본(2026): 어느 쪽을 고를까?${EN_MARK}` },
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { href: "/ko/guides/esim/best-esim-japan", label: "일본 이심 추천" }, { label: "에어알로 일본 eSIM 후기" }];

const noteStyle = { fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

/** The English page's ProviderPlanTable for Airalo, in Korean. */
function PlanTable() {
  const provider = getProvider("airalo");
  const note = (n?: string | null) => (n && n.startsWith("Fair-use") ? "공정 사용 정책 적용" : null);
  return (
    <div>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["요금제", "데이터", "기간", "가격", "1 GB당 가격"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plansFor("airalo").map((plan) => (
                <tr key={plan.id}>
                  <td className={styles.tdProvider}>{planName(plan.name)}</td>
                  <td style={{ fontWeight: 700, color: plan.unlimited ? "var(--accent)" : "var(--sumi)", whiteSpace: "nowrap" }}>
                    {plan.unlimited ? "무제한" : `${plan.gb} GB`}
                    {note(plan.note) && <span className={tools.tdNote}>{note(plan.note)}</span>}
                  </td>
                  <td className={styles.tdNetwork} style={{ whiteSpace: "nowrap" }}>{plan.days}일</td>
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
        <span className={tools.liveBadge}><span className={tools.liveDot} /> 매일 가격 확인</span>
        <span>
          미국 달러 가격은 {provider.name} 공식 사이트 기준, {provider.fetchedAt ? dateLabel(provider.fetchedAt.slice(0, 10), LOCALE) : "확인 전"} 확인.{" "}
          <Guide en="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>모든 업체 비교 →</Guide>
        </span>
      </p>
    </div>
  );
}

export default function KoAiraloJapanReviewPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(answerFaq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("airalo", ROUTE, "Airalo Japan eSIM", "에어알로 앱에서 설치하는 일본 데이터 전용 eSIM. 정량 요금제와 무제한 요금제가 있습니다."),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.ko }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>가격 확인 {pricesCheckedAt}, 업데이트 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            에어알로의 일본 요금제와 가격, 사용하는 통신망, 클룩 eSIM, Simbye, Sakura Mobile과의 비교, 출국 전에 설치하는 방법을
            정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {["매일 가격 확인", "독립 리뷰", "데이터 전용 eSIM"].map((t) => (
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
          <strong>하루 1~3 GB 정도면 충분하다면 에어알로(Airalo)는 일본에서 쓰기 좋습니다.</strong> 일본 eSIM(Moshi Moshi) 요금은{" "}
          {planPrice(A_5GB)}, 7일 10 GB {mmUsd(10, 7)}, 7일 무제한 {UNLIMITED}이며, <strong>SoftBank 5G</strong>를 주 통신망으로
          사용하며, KDDI와 Rakuten 통신망도 이용할 수 있습니다(에어알로 일본 페이지, {AIRALO_READ_ON} 확인). 무제한 요금제는 하루 3
          GB까지는 고속 데이터를 제공하고, 이를 초과하면 속도가 느려지며, Moshi Moshi 요금제에는 전화번호가 없습니다. 가장 저렴하지는 않습니다. 7일 7 GB는 Simbye{" "}
          {usd(R7.cells.simbye)}, 에어알로 {usd(R7.cells.airalo)}이고, 7일 무제한은 Simbye {usd(U7.cells.simbye)}, 에어알로{" "}
          {usd(U7.cells.airalo)}입니다.
        </p>

        <Disclosure />

        <section className={styles.bodySection} id="is-airalo-good-for-japan">
          <span className={styles.sectionLabel}>짧은 답</span>
          <h2 className={styles.sectionTitle}>{FAQ_GOOD.q}</h2>
          <p className={styles.bodyText}>{FAQ_GOOD.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>여행 유형</th>
                    <th>에어알로?</th>
                    <th>이유</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>추천</strong>
                    </td>
                    <td colSpan={2}>
                      <strong>
                        일본만 여행하며 하루 1~3 GB를 쓴다면 좋습니다. 가장 저렴하지는 않으며, 전화번호가 필요하거나 하루 3 GB를 초과해
                        고속 데이터를 써야 한다면 다른 선택지가 맞습니다.
                      </strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>지도, 열차, LINE, SNS(하루 약 1 GB)</td>
                    <td>예</td>
                    <td>
                      7일 10 GB {mmUsd(10, 7)}, 15일 20 GB {mmUsd(20, 15)}
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>하루 3 GB까지: 영상 통화, 사진 업로드</td>
                    <td>예</td>
                    <td>무제한 7일 {mmUsd(null, 7)}. 하루 3 GB까지 고속, 이후 24시간 초기화 때까지 감속</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>하루 3 GB를 초과해 고속 데이터를 사용</td>
                    <td>더 맞는 선택지가 있음</td>
                    <td>
                      Japan Wireless eSIM 5G 무제한은 휴대폰 자체 사용에 하루 제한이 없습니다(7일 {usd(U7.cells.jw)}, 핫스팟은 하루
                      1 GB). 클룩 eSIM의 무제한 요금제는 하루 10 GB까지 고속입니다
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>일본 전화번호가 필요</td>
                    <td>아니요</td>
                    <td>
                      Moshi Moshi는 데이터 전용입니다. 에어알로의 Discover+는 일본 번호가 아니라 미국 +1 번호입니다(일본 번호가 있는
                      선택지는 <Guide en="/guides/esim/sakura-mobile-review">사쿠라 모바일 후기</Guide> 참고)
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>일본과 다른 아시아 국가를 한 번에 여행</td>
                    <td>예, Asialink</td>
                    <td>
                      여행 전체에 eSIM 하나. 7일 무제한 $23.00, 일본 전용 Moshi Moshi는 {mmUsd(null, 7)}(
                      <a href="#moshi-moshi-vs-asialink">아래 표</a>)
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>이용 기간과 데이터 용량이 같을 때 최저가</td>
                    <td>아니요</td>
                    <td>
                      <a href="#airalo-vs-klook-vs-simbye">가격 비교표</a>의 {simbyeScope} Simbye가 더 저렴
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p style={noteStyle}>
            마지막 확인: {LAST_CHECKED}. 에어알로:{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            ,{" "}
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>
            (Discover+). Japan Wireless eSIM:{" "}
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>
            (가격 {JW_CHECKED} 확인). 클룩 eSIM의 속도 조건은 {KLOOK_SPECS_CHECKED} 상품 정보 기준입니다.
          </p>
        </section>

        <section className={styles.comparisonSection} data-placement={PLACEMENT} id="airalo-vs-klook-vs-simbye">
          <span className={styles.sectionLabel}>가격 비교</span>
          <h2 className={styles.sectionTitle}>{FAQ_CHEAPER.q}</h2>
          <p className={styles.bodyText}>{FAQ_CHEAPER.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>여행 조건</th>
                    {COLS.map((c) => (
                      <th key={c.key}>
                        {c.name}
                        {c.key === "jw" ? <JwCouponNote product="esim" locale={LOCALE} inline /> : null}
                      </th>
                    ))}
                    <th>클룩 eSIM</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>추천</strong>
                    </td>
                    <td colSpan={COLS.length + 1}>
                      <strong>가장 저렴한 정가: {winnerSummary()}.</strong> 앱과 앱 안 충전을 원하면 에어알로, 휴대폰에서 하루 제한
                      없는 5G를 원하면 Japan Wireless eSIM, 입장권이나 공항 이동 상품을 이미 클룩에서 예약했다면 클룩 eSIM을 고르세요.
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
                                {cell.codeUsd ? ` (코드 적용 시 ${formatUsd(cell.codeUsd)})` : ""}
                                <br />
                                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                                  {cell.name}
                                  {cell.cap ? `, ${cell.cap}` : ""}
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
            마지막 확인: {LAST_CHECKED}. 각 칸에는 해당 행의 이용 기간과 데이터 용량 이상인 업체별 최저가 요금제를 표시했으며, 가격은 미국 달러 정가입니다.
            에어알로는{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            , Simbye는{" "}
            <a href="https://simbye.com/products/esim-japan" target="_blank" rel="noopener noreferrer nofollow">
              simbye.com/products/esim-japan
            </a>
            에서 {AIRALO_READ_ON}에 확인했고, 둘 다{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker">일본 eSIM 가격 추적</Guide>의 일일 가격 정보({pricesCheckedAt})와
            같습니다. Japan Wireless eSIM은{" "}
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>
            ({JW_CHECKED}) 기준입니다. 클룩 eSIM 가격은 날짜에 따라 달라지므로 여행 날짜로 상품 페이지에서 확인하세요. Sakura Mobile의
            요금제, 통신망, 일본 번호 선택지는 <Guide en="/guides/esim/sakura-mobile-review">사쿠라 모바일 후기</Guide>에, 레딧에서
            여행자들이 많이 이야기하는 eSIM의 가격 비교는{" "}
            <Guide en="/guides/esim/best-esim-japan-reddit">레딧 일본 eSIM 추천</Guide>에 있습니다.
          </p>
          <div className={buyStyles.buttons}>
            <a href={simbyeTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buy} target="_blank" rel="sponsored nofollow noopener">
              Simbye 보기(코드로 {SIMBYE_DISCOUNT_PERCENT}% 할인) →
            </a>
            <KlookLink href={KLOOK_ESIM_URL} adPlacement={PLACEMENT} className={buyStyles.buy} target="_blank" rel={KLOOK_REL}>
              클룩 eSIM 보기 →
            </KlookLink>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
            코드 <strong>{SIMBYE_DISCOUNT_CODE}</strong>를 입력하면 모든 Simbye eSIM 요금제가 {SIMBYE_DISCOUNT_PERCENT}% 할인됩니다.
            Simbye 버튼을 누르면 코드가 자동으로 적용됩니다. 제휴 링크입니다.
          </p>
          <div className={buyStyles.buttons} style={{ marginTop: "0.75rem" }}>
            <a
              href={JW_ESIM_PLANS_URL}
              className={buyStyles.buySecondary}
              target="_blank"
              rel={JW_REL}
              data-placement="airalo-review-compare-jw"
            >
              Japan Wireless eSIM: 5G 무제한 →
            </a>
            <a href={airaloTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buySecondary} target="_blank" rel="sponsored nofollow noopener">
              에어알로 일본 eSIM 보기 →
            </a>
          </div>
          <JwCouponNote product="esim" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection} id="moshi-moshi-vs-asialink">
          <span className={styles.sectionLabel}>에어알로 eSIM 고르기</span>
          <h2 className={styles.sectionTitle}>{FAQ_WHICH.q}</h2>
          <p className={styles.bodyText}>{FAQ_WHICH.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>에어알로 eSIM</th>
                    <th>사용 지역</th>
                    <th>정량 데이터(USD)</th>
                    <th>무제한(USD)</th>
                    <th>일본 통신망</th>
                    <th>5G</th>
                    <th>핫스팟</th>
                    <th>전화번호</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>추천</strong>
                    </td>
                    <td colSpan={7}>
                      <strong>
                        일본만 여행한다면 Moshi Moshi입니다. 7일 5 GB는 {mmUsd(5, 7)}로 Asialink의 $10.00보다 싸고, 7일 무제한은{" "}
                        {mmUsd(null, 7)}로 Asialink의 $23.00보다 쌉니다.
                      </strong>{" "}
                      Asialink나 Discover는 일본 외에 다른 아시아 국가도 함께 여행하는 일정일 때만 선택하세요. 전화번호를 제공하는
                      요금제는 Discover+뿐이며, 미국 국가번호(+1) 번호입니다.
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
                      <td>예, 휴대폰과 통신망이 지원하는 경우</td>
                      <td>{l.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={noteStyle}>
            마지막 확인: {LAST_CHECKED}. 미국 달러 가격은{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>
            (Moshi Moshi),{" "}
            <a href={AIRALO_ASIA_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/asia-esim
            </a>
            (Asialink),{" "}
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>
            (Discover, Discover+)의 표시 가격이고, 핫스팟은 에어알로{" "}
            <a href={AIRALO_HOTSPOT_URL} target="_blank" rel="noopener noreferrer nofollow">
              고객센터
            </a>{" "}
            기준입니다. 에어알로의 아시아, 글로벌 페이지에는 이 eSIM들이 쓰는 일본 통신망이 나와 있지 않아 이 표에도 적지 않았습니다. 일부
            요금제만 표시했으며, Moshi Moshi의 모든 요금제는 아래 가격 표에 있습니다.
          </p>
        </section>

        {/* The English page's <NextStepCards /> (lib/next-step.ts), in Korean */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>다음 단계</span>
          <h2 className={styles.sectionTitle}>에어알로를 사기 전에 확인할 eSIM 두 곳</h2>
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
            label="도착 전에 결제"
            heading="도착 전에 또 무엇을 결제할 수 있나요?"
            intro="출국 전에 결제할 수 있는 것은 eSIM만이 아닙니다. 공항에서 시내로 가는 교통편과 처음 며칠 동안의 도쿄 지하철 이용권도 출국 전에 클룩에서 예약할 수 있습니다. 도착하는 공항에 맞는 상품을 고르세요."
            items={payBeforeLand}
            locale={LOCALE}
            headingLevel={3}
          />
        </div>

        {/* The English page's <EsimPageAnswer /> (lib/esim-page-answers.ts), in Korean */}
        <div className={styles.verdictBox} data-placement="esim-page-answer">
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>짧은 답</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
              앱과 고객 지원을 중시한다면 에어알로를 고를 만합니다. 7일 5 GB가 {A_5GB ? formatUsd(A_5GB.priceUsd) : "—"}입니다. 가격만
              보면{" "}
              {S5
                ? `Simbye의 ${planName(S5.name)} 요금제가 ${formatUsd(S5.priceUsd)}, 코드 ${SIMBYE_DISCOUNT_CODE}를 입력하면 ${formatUsd(S5.discountedUsd ?? S5.priceUsd)}입니다.`
                : "여기서 비교한 업체 중 Simbye의 정가가 가장 낮습니다."}
            </p>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              Simbye eSIM{SIMBYE_FROM ? ` ${formatUsd(SIMBYE_FROM.priceUsd)}부터` : ""} 보기 →
            </a>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.7rem", lineHeight: 1.6 }}>
              또는{" "}
              <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} style={accent}>
                클룩 eSIM 가격 보기 →
              </KlookLink>{" "}
              ·{" "}
              <a href={getProvider("airalo").affiliateUrl} target="_blank" rel="sponsored nofollow noopener" style={accent}>
                에어알로 eSIM 보기 →
              </a>{" "}
              ·{" "}
              <Guide en="/guides/esim/best-esim-japan" style={accent}>
                목적별 일본 eSIM 추천
              </Guide>
              <br />
              제휴 링크입니다. 가격 {pricesCheckedAt} 확인.
            </p>
          </div>
        </div>

        {/* Quick Verdict */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>한눈에 보는 평가</span>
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
                <p className={styles.verdictStatLabel}>추천 대상</p>
                <p className={styles.verdictStatValue}>단기 여행, eSIM을 처음 쓰는 사람</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>최저 요금</p>
                <p className={styles.verdictStatValue}>{FROM}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>통신망</p>
                <p className={styles.verdictStatValue}>{network(getProvider("airalo").network)}</p>
              </div>
            </div>
            <a href={AIRALO_VERDICT_URL} className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
              에어알로 일본 eSIM 보기 →
            </a>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>에어알로는 어떤 서비스인가요?</h2>
          <p className={styles.bodyText}>
            에어알로는 200곳 이상의 국가와 지역에서 쓸 수 있는 eSIM 스토어이며, 자사 사이트에서 3,000만 명 이상이 이용했다고 밝힙니다.
            자체 통신망을 운영하지는 않습니다. 일본 eSIM은 SoftBank를 주 통신망으로 쓰고 전체 통신망 목록에 KDDI와 Rakuten이
            있으며(에어알로 일본 페이지, {AIRALO_READ_ON} 확인), 앱과 웹사이트에서 데이터 전용 요금제를 제공합니다.
          </p>
          <p className={styles.bodyText}>
            일본 요금제는 &ldquo;Moshi Moshi&rdquo;라는 이름으로 제공합니다. 요금제는 {FROM}부터 20 GB까지이고 무제한 요금제도
            있으며(7일: {UNLIMITED}), 아래 가격은 {pricesCheckedAt}에 확인했습니다. 모든 요금제는 데이터 전용이며 음성 통화와 SMS는
            포함되지 않습니다.
          </p>
          <p className={styles.bodyText}>
            또 다른 대형 eSIM 업체인 Holafly는 무제한 요금제만 제공하며, KDDI(au)와 SoftBank 망을 쓰고 핫스팟 데이터는 하루
            1 GB입니다. 하루 가격과 통신망은{" "}
            <Guide en="/guides/esim/holafly-japan-review" style={accent}>Holafly 일본 리뷰</Guide>에 있습니다. 레딧에서 에어알로가 일본에서
            쓸 만한지, 그리고 Saily, Ubigi, Simbye와 7일 가격을 비교한 내용은{" "}
            <Guide en="/guides/esim/best-esim-japan-reddit" style={accent}>레딧 일본 eSIM 추천</Guide> 요약에 있습니다.
          </p>
          <p className={styles.bodyText}>
            가장 큰 장점은 사용이 간편하다는 점입니다. 출국 전에 사서 설치해 두면, eSIM이 일본에서 처음 통신망에 연결될 때 요금제가
            시작됩니다. 공항에서 따로 수령할 필요가 없습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>{FAQ_PRICE.q}</h2>
          <p className={styles.bodyText}>{FAQ_PRICE.a}</p>
          <PlanTable />
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem" }}>
            마지막 확인: {LAST_CHECKED},{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            기준(미국 달러). 이 페이지의 에어알로 가격은 같은 일수와 데이터 기준으로{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker">일본 eSIM 가격 추적</Guide>에도 있습니다.
          </p>
        </section>

        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>평가</span>
          <h2 className={styles.sectionTitle}>장점과 단점</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>장점</p>
              <ul className={styles.pickList}>
                {pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>단점</p>
              <ul className={styles.pickList}>
                {cons.map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>추천 대상</span>
          <h2 className={styles.sectionTitle}>에어알로는 누구에게 맞나요?</h2>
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
          <span className={styles.sectionLabel}>설정 방법</span>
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
            앱 대신 업체의 QR 코드로 설치하거나 Android 휴대폰을 쓰나요?{" "}
            <Guide en="/guides/esim/how-to-set-up-esim-japan" style={accent}>
              iPhone과 Android에서 일본 eSIM 설정하는 법
            </Guide>
            에 두 기기의 설정 경로와 도착 후 켜야 할 항목이 있습니다.
          </p>
        </section>

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>결론</span>
          <h2 className={styles.sectionTitle}>총평</h2>
          <p className={styles.verdictText}>
            에어알로 일본 eSIM은 잘 알려진 앱, SoftBank 주 통신망, 같은 eSIM에서의 충전을 원하는 여행자에게 맞으며, 며칠에서 한
            달까지의 여행에 적합합니다.
          </p>
          <p className={styles.verdictText}>
            가격만 보면 가장 저렴하지는 않습니다. 이 페이지 위쪽 가격 비교표의 {simbyeScope} Simbye가 더
            저렴합니다. 모든 요금제는 데이터 전용이므로 통화는 WhatsApp이나 LINE으로 해야
            합니다.
          </p>
          <p className={styles.verdictText}>
            최저가를 원한다면 Simbye를 비교하세요. 공항 이동이나 입장권을 클룩에서 예약할 계획이라면 클룩 eSIM도 클룩에서 다른 상품과
            함께 결제할 수 있습니다.
          </p>
          <a href={AIRALO_VERDICT_URL} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            에어알로 일본 eSIM 보기 →
          </a>
        </section>

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>문제 해결</span>
          <h2 className={styles.sectionTitle}>일본에서 에어알로가 안 될 때 빠른 해결법</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            도착 후 생기는 문제는 대부분 통신망이 아니라 휴대폰 설정 때문입니다. 아래에 eSIM이 쓰는 통신망과, 여행자가 자주 겪는 문제의
            빠른 해결법을 정리했습니다.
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
                    <th>문제</th>
                    <th>해결법</th>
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
            가격만 비교한다면{" "}
            <Guide en="/guides/esim/simbye-japan-review" style={accent}>Simbye 일본 eSIM 리뷰</Guide>에서 여기서 비교한 가장 낮은
            정가를,{" "}
            <Guide en="/guides/esim/japan-esim-10-days" style={accent}>10일 일본 eSIM</Guide>에서 10일 여행에 맞는 에어알로 요금제와
            필요한 GB를 확인하세요. 날짜별 에어알로 가격은 다른 모든 업체의 가격, 각 가격의 확인 날짜와 함께{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker" style={accent}>오늘의 일본 eSIM 가격 추적</Guide>에 있습니다.
          </p>
        </section>

        <FaqList items={faqItems} />

        <Related items={related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>일본 eSIM 선택지 전체 비교</h2>
            <p className={styles.ctaBannerDesc}>에어알로를 Holafly, eSIM Go, Sakura Mobile과 가격, 사용 가능 지역, 기능별로 비교했습니다.</p>
            <Link href={localGuide("/guides/esim/best-esim-japan", LOCALE).href} className={styles.ctaBannerBtn}>
              eSIM 전체 비교 보기 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
