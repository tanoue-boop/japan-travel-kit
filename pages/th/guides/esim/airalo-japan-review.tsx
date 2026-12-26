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
 * Thai edition of /guides/esim/airalo-japan-review (task jtk-20261226-TR01). Mirrors the English
 * page section for section, like the Korean edition: the opening answer, the fit table, the Airalo /
 * Simbye / Japan Wireless / Klook price table, Moshi Moshi vs Asialink, the next-step cards, the
 * pay-before-you-land block, the short answer, the quick verdict, overview, plan table, pros and cons,
 * who it suits, setup, verdict, troubleshooting and FAQ. Every price comes from the same sources as the
 * English page (data/esim-prices.json, lib/japan-wireless, and the Asialink / Discover / Discover+
 * figures the English page lists from airalo.com on 15 Dec 2026); check dates are the English page's.
 * The English page's EsimPromoLine (Airalo Black Friday, ended 30 Nov 2026) renders nothing after its
 * end date, so it is left out here.
 *
 * Title: "รีวิว Airalo", "eSIM ญี่ปุ่น" and "ราคา" as airalo.com/th and Thai searches write them
 * (checked 25 Dec 2026); the brand stays in Latin script.
 */

const ROUTE = "/th/guides/esim/airalo-japan-review";
const LOCALE = "th" as const;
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
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "ยังไม่ได้ตรวจสอบ";

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "6 Nov 2026" -> "2026-11-6", for dateLabel(). */
function isoOfEnDate(s: string): string {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  return m ? `${m[3]}-${EN_MONTH.indexOf(m[2]) + 1}-${m[1]}` : s;
}
const KLOOK_SPECS_CHECKED = dateLabel(isoOfEnDate(klookEsim.specsCheckedAt), LOCALE);

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_PRICE_UNKNOWN = "ดูราคาใน Klook";
const EN_MARK = " (ภาษาอังกฤษ)";

/** "Unlimited / 7 days" -> "ไม่จำกัด / 7 วัน". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "ไม่จำกัด").replace(/(\d+) days?$/, "$1 วัน");
}
/** "SoftBank (+2 others)" -> "SoftBank และอีก 2 เครือข่าย". */
const network = (s: string) => s.replace(/\s*\(\+(\d+) others?\)/, " และอีก $1 เครือข่าย");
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
      ? "ความเร็วสูงวันละ 3 GB หลังจากนั้นความเร็วลดลง"
      : "ความเร็วสูงวันละ 2 GB หลังจากนั้น 1 Mbps";
  return { usd: p.priceUsd, name: planName(p.name), codeUsd: p.discountedUsd, cap };
}

/** Cheapest Japan Wireless eSIM lasting `days` with `gb` GB (null = an unlimited plan). */
function jwCell(days: number, gb: number | null): Cell {
  const all = [
    ...JW_ESIM_4G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE ${p.gb} GB / ${p.days} วัน`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_5G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `5G ${p.gb} GB / ${p.days} วัน`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_4G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE ไม่จำกัด / ${p.days} วัน`, cover: 3 * p.days, unl: true, cap: "ความเร็วสูงวันละ 3 GB หลังจากนั้น 256 kbps" })),
    ...JW_ESIM_5G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `5G ไม่จำกัด / ${p.days} วัน`, cover: Infinity, unl: true, cap: "ไม่มีเพดานรายวัน (ภายใต้นโยบายการใช้งานอย่างเป็นธรรม)" })),
  ];
  const best = all
    .filter((p) => p.days >= days && (gb === null ? p.unl : p.cover >= gb))
    .sort((a, b) => a.usd - b.usd)[0];
  return best ? { usd: best.usd, name: best.name, cap: best.cap } : null;
}

const TRIPS: { label: string; days: number; gb: number | null }[] = [
  { label: "7 วัน 7 GB (วันละ 1 GB)", days: 7, gb: 7 },
  { label: "14 วัน 14 GB (วันละ 1 GB)", days: 14, gb: 14 },
  { label: "7 วัน ไม่จำกัด", days: 7, gb: null },
  { label: "14 วัน ไม่จำกัด", days: 14, gb: null },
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

/** "Simbye ครบทั้ง 4 รายการ" or "Simbye 3 รายการ, Airalo 1 รายการ". */
function winnerSummary(): string {
  const counts = new Map<string, number>();
  for (const r of compareRows) if (r.winner) counts.set(COL_NAME[r.winner], (counts.get(COL_NAME[r.winner]) ?? 0) + 1);
  const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 1) return `${sorted[0][0]} ครบทั้ง ${compareRows.length} รายการ`;
  return sorted.map(([n, c]) => `${n} ${c} รายการ`).join(", ");
}

/** "ในทั้ง 4 รายการ" when Simbye is cheaper in every row, otherwise "ใน 3 จาก 4 รายการ". */
const cheaperIn = (): string =>
  simbyeCheaperRows === compareRows.length ? `ในทั้ง ${compareRows.length} รายการ` : `ใน ${simbyeCheaperRows} จาก ${compareRows.length} รายการ`;

const usd = (c: Cell): string => (c ? formatUsd(c.usd) : "—");

/** A Moshi Moshi (Airalo Japan) plan from the price file: gb null = unlimited. */
function mm(gb: number | null, days: number): EsimPlan | undefined {
  return getProvider("airalo").plans.find((p) => p.days === days && (gb === null ? p.unlimited : !p.unlimited && p.gb === gb));
}
const mmUsd = (gb: number | null, days: number): string => {
  const p = mm(gb, days);
  return p ? formatUsd(p.priceUsd) : "—";
};
const mmList = (pairs: [number, number][]): string => pairs.map(([gb, days]) => `${gb} GB / ${days} วัน ${mmUsd(gb, days)}`).join(", ");

/** Airalo's eSIMs that work in Japan, as the English page lists them from airalo.com (15 Dec 2026, USD). */
const AIRALO_LINES: { name: string; where: string; fixed: string; unlimited: string; networks: string; fiveG: string; phone: string }[] = [
  {
    name: "Moshi Moshi",
    where: "ใช้ได้เฉพาะญี่ปุ่น (ทั่วประเทศญี่ปุ่น รวมโอกินาวะและฮอกไกโด)",
    fixed: mmList([[1, 3], [3, 7], [5, 7], [10, 7], [10, 15], [20, 30], [50, 30]]),
    unlimited: `7 วัน ${mmUsd(null, 7)}, 15 วัน ${mmUsd(null, 15)}, 30 วัน ${mmUsd(null, 30)} ความเร็วสูงวันละ 3 GB`,
    networks: "SoftBank (เครือข่ายหลัก), KDDI, Rakuten",
    fiveG: "ได้ 5G ทั้งสามเครือข่าย",
    phone: "ไม่มี ใช้อินเทอร์เน็ตมือถือได้อย่างเดียว",
  },
  {
    name: "Asialink",
    where: "eSIM ภูมิภาคเอเชีย ญี่ปุ่นเป็นหนึ่งในประเทศที่ใช้ได้",
    fixed: "3 GB / 3 วัน $6.00, 5 GB / 7 วัน $10.00, 10 GB / 15 วัน $17.00, 20 GB / 30 วัน $32.00, 50 GB / 30 วัน $50.00, 20 GB / 90 วัน $36.00",
    unlimited: "7 วัน $23.00, 15 วัน $42.00, 30 วัน $65.00 ความเร็วสูงวันละ 3 GB",
    networks: "หน้าเอเชียของ Airalo ไม่ได้ระบุ",
    fiveG: "ไม่ได้ระบุ",
    phone: "ไม่มี ใช้อินเทอร์เน็ตมือถือได้อย่างเดียว",
  },
  {
    name: "Discover",
    where: "eSIM ทั่วโลก ใช้ในญี่ปุ่นได้",
    fixed: "1 GB / 7 วัน $5.00, 3 GB / 7 วัน $10.00, 5 GB / 15 วัน $17.00, 10 GB / 30 วัน $25.00",
    unlimited: "7 วัน $30.00, 15 วัน $50.00, 30 วัน $80.00 ความเร็วสูงวันละ 3 GB",
    networks: "ไม่ได้ระบุ",
    fiveG: "ไม่ได้ระบุ",
    phone: "ไม่มี ใช้อินเทอร์เน็ตมือถือได้อย่างเดียว",
  },
  {
    name: "Discover+",
    where: "eSIM ทั่วโลกที่มีนาทีโทรและ SMS ใช้ในญี่ปุ่นได้",
    fixed: "1 GB + โทร 10 นาที + SMS 10 ข้อความ / 7 วัน $9.00, 2 GB + โทร 20 นาที + SMS 20 ข้อความ / 15 วัน $17.00, 3 GB + โทร 30 นาที + SMS 30 ข้อความ / 30 วัน $36.00",
    unlimited: "ไม่มี",
    networks: "ไม่ได้ระบุ",
    fiveG: "ไม่ได้ระบุ",
    phone: "มี เป็นเบอร์ +1 (สหรัฐอเมริกา) สายเรียกเข้าก็หักจากนาทีโทร ไม่มีเบอร์ญี่ปุ่น",
  },
];

const TITLE = "รีวิว Airalo eSIM ญี่ปุ่น 2026: ราคา เครือข่าย และวิธีตั้งค่า";
const H1 = "รีวิว Airalo eSIM ญี่ปุ่น 2026: ราคา เครือข่าย และวิธีตั้งค่า";
const DESC = `รีวิว Airalo eSIM ญี่ปุ่น: ราคา ${planPrice(A_FROM)} และ ${planPrice(A_5GB)} ใช้เครือข่าย SoftBank, KDDI และ Rakuten พร้อมเทียบราคากับ Klook eSIM, Simbye และ Sakura Mobile และวิธีตั้งค่า`;

const pros = [
  "Airalo ระบุว่ามีผู้ใช้งานมากกว่า 30 ล้านคน",
  "เปิดใช้งานได้ทันทีก่อนเดินทาง",
  `ราคาขั้นต่ำ ${FROM} และมีแพ็กเกจแบบไม่จำกัดด้วย`,
  "ใช้ SoftBank 5G เป็นเครือข่ายหลัก และรองรับ KDDI กับ Rakuten",
  "เติมอินเทอร์เน็ตได้ในแอป ไม่ต้องสแกน QR code ใหม่",
];

const cons = [
  "ใช้อินเทอร์เน็ตมือถือได้อย่างเดียว (ไม่รองรับการโทรหรือ SMS)",
  "ต้องใช้มือถือที่รองรับ eSIM",
  `แพงกว่า Simbye ${cheaperIn()}ที่เปรียบเทียบสำหรับทริปเดียวกันในตารางด้านบน`,
];

const whoFor = [
  {
    title: "ผู้เดินทางระยะสั้น",
    desc: "ผู้ที่เดินทาง 1–4 สัปดาห์และเน้นใช้อินเทอร์เน็ตมือถือมากกว่าการโทร แพ็กเกจ 7 วันและ 30 วันของ Airalo ใช้กับแผนเที่ยวส่วนใหญ่ได้",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    title: "ผู้ที่ใช้ eSIM ครั้งแรก",
    desc: "แอป Airalo ช่วยให้ติดตั้ง eSIM ด้วย QR code และเปิดใช้งานได้ง่าย แม้จะไม่เคยใช้ eSIM มาก่อนก็ติดตั้งตามขั้นตอนในแอปได้",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "ทริปสั้นที่ใช้อินเทอร์เน็ตน้อย",
    desc: `แพ็กเกจขนาดเล็กของ Airalo เริ่มต้น ${FROM} พอสำหรับใช้แผนที่และแอปแชตไม่กี่วัน ถ้าต้องการปริมาณมากกว่านี้ ให้เทียบในตารางด้านบน`,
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
    title: "ดาวน์โหลดแอป Airalo",
    desc: "ดาวน์โหลดได้ฟรีทั้ง iOS และ Android หรือซื้อที่ airalo.com แล้วสร้างบัญชี",
  },
  {
    title: "ซื้อแพ็กเกจญี่ปุ่น",
    desc: "ค้นหาญี่ปุ่น เลือกจำนวนวันและปริมาณอินเทอร์เน็ตที่ต้องการ แล้วชำระเงิน eSIM และรายละเอียดการติดตั้งจะแสดงในแอป",
  },
  {
    title: "ติดตั้งผ่าน Wi-Fi ก่อนเดินทาง",
    desc: "ติดตั้งจากแอป หรือไปที่ การตั้งค่า → เซลลูลาร์ (หรือข้อมูลมือถือ) → เพิ่ม eSIM คำแนะนำของ Airalo คือ ใช้อินเทอร์เน็ตที่เสถียร อย่าขัดจังหวะการติดตั้ง และอย่าลบ eSIM หลังติดตั้งเสร็จ",
  },
  {
    title: "เชื่อมต่อเมื่อเดินทางถึงญี่ปุ่น",
    desc: "เปิดใช้งาน eSIM ของ Airalo แล้วตั้งเป็นสายสำหรับอินเทอร์เน็ตมือถือ จากนั้นเปิดโรมมิ่งข้อมูลของสายนี้ ระยะเวลาใช้งานเริ่มนับเมื่อ eSIM เชื่อมต่อเครือข่ายในญี่ปุ่นครั้งแรก ไม่ใช่ตอนติดตั้ง",
  },
];

const FAQ_GOOD: FaqItem = {
  q: "Airalo ใช้ในญี่ปุ่นดีไหม",
  a: `ดี ถ้าทริปญี่ปุ่นของคุณใช้อินเทอร์เน็ตประมาณวันละ 1–3 GB eSIM ญี่ปุ่นของ Airalo (Moshi Moshi) เป็น eSIM 5G สำหรับอินเทอร์เน็ตมือถืออย่างเดียวบน SoftBank และรองรับเครือข่าย KDDI กับ Rakuten ด้วย ราคาตั้งแต่ ${planPrice(A_FROM)} ถึง ${mmUsd(null, 7)} สำหรับแบบไม่จำกัด 7 วัน ซึ่งใช้ความเร็วสูงได้วันละ 3 GB (ตรวจสอบข้อมูลจากหน้าญี่ปุ่นของ Airalo เมื่อ ${AIRALO_READ_ON}) ไม่มีเบอร์โทรศัพท์ จึงต้องโทรผ่าน WhatsApp หรือ LINE และไม่ใช่ตัวเลือกที่ถูกที่สุด เพราะ Simbye มีราคาปกติต่ำกว่า${cheaperIn()}ที่เปรียบเทียบสำหรับทริปเดียวกันในหน้านี้`,
};
const FAQ_WHICH: FaqItem = {
  q: "ควรซื้อ eSIM ของ Airalo แบบไหนสำหรับญี่ปุ่น: Moshi Moshi หรือ Asialink",
  a: `ถ้าทริปนี้ไปญี่ปุ่นประเทศเดียว ให้เลือก Moshi Moshi แพ็กเกจ 5 GB 7 วันราคา ${mmUsd(5, 7)} เทียบกับ $10.00 ของ Asialink และแบบไม่จำกัด 7 วันราคา ${mmUsd(null, 7)} เทียบกับ $23.00 Asialink คุ้มค่ากว่าเฉพาะเมื่อในทริปเดียวกันคุณเดินทางไปประเทศอื่นในเอเชียที่ Asialink ใช้ได้ด้วย ทั้งสองแบบใช้อินเทอร์เน็ตมือถือได้อย่างเดียว และแพ็กเกจไม่จำกัดของทั้งคู่จะลดความเร็วหลังใช้ครบวันละ 3 GB (ตรวจสอบข้อมูลจากหน้าญี่ปุ่นและหน้าเอเชียของ Airalo เมื่อ ${AIRALO_READ_ON})`,
};
const FAQ_CHEAPER: FaqItem = {
  q: "Airalo ถูกกว่า Simbye หรือ Klook eSIM สำหรับญี่ปุ่นไหม",
  a: `ไม่ถูกกว่าเมื่อเทียบราคาปกติ สำหรับ 7 วัน 7 GB ราคา Airalo ${usd(R7.cells.airalo)} Simbye ${usd(R7.cells.simbye)} และ Japan Wireless eSIM ${usd(R7.cells.jw)} ส่วนแบบไม่จำกัด 14 วัน ราคา Airalo ${usd(U14.cells.airalo)} Simbye ${usd(U14.cells.simbye)} และ Japan Wireless eSIM ${usd(U14.cells.jw)} ถูกที่สุดในแต่ละรายการ: ${winnerSummary()} และโค้ด ${SIMBYE_DISCOUNT_CODE} ของ Simbye ลดเพิ่มอีก ${SIMBYE_DISCOUNT_PERCENT}% ราคา Klook eSIM เปลี่ยนตามวันที่ จึงต้องดูราคาของแต่ละทริปในหน้าสินค้า Klook (ตรวจสอบราคาเมื่อ ${pricesCheckedAt})`,
};
const FAQ_PRICE: FaqItem = {
  q: "Airalo สำหรับญี่ปุ่นราคาเท่าไร",
  a: `แพ็กเกจญี่ปุ่นของ Airalo มีราคาตั้งแต่ ${planPrice(A_FROM)} ถึง ${UNLIMITED} สำหรับแพ็กเกจไม่จำกัด 7 วัน ส่วน 5 GB 7 วันราคา ${A_5GB ? formatUsd(A_5GB.priceUsd) : "—"} (ราคาเป็นดอลลาร์สหรัฐ ตรวจสอบเมื่อ ${pricesCheckedAt})`,
};
const FAQ_INSTALL: FaqItem = {
  q: "ติดตั้ง Airalo ก่อนเดินทางถึงญี่ปุ่นอย่างไร",
  a: "ซื้อแพ็กเกจในแอป Airalo หรือที่ airalo.com แล้วติดตั้ง eSIM ผ่าน Wi-Fi ก่อนเดินทาง โดยไม่ขัดจังหวะการติดตั้ง Airalo ระบุว่าระยะเวลาใช้งานเริ่มนับเมื่อ eSIM เชื่อมต่อเครือข่ายมือถือในพื้นที่ให้บริการ การติดตั้งก่อนขึ้นเครื่องจึงไม่ทำให้จำนวนวันลดลง เมื่อเดินทางถึงญี่ปุ่นให้เปิดสายนี้และเปิดโรมมิ่งข้อมูล",
};
const answerFaq: FaqItem[] = [FAQ_GOOD, FAQ_WHICH, FAQ_CHEAPER, FAQ_PRICE, FAQ_INSTALL];

const faqItems: FaqItem[] = [
  {
    q: "Airalo น่าเชื่อถือไหม",
    a: "น่าเชื่อถือ Airalo เป็นผู้ให้บริการ eSIM ที่มีแพ็กเกจอินเทอร์เน็ตมือถือสำหรับกว่า 200 ประเทศและพื้นที่ผ่านแอปและเว็บไซต์ และเว็บไซต์ของ Airalo ระบุว่ามีผู้ใช้งานมากกว่า 30 ล้านคน ในญี่ปุ่น eSIM ของ Airalo ใช้เครือข่าย SoftBank และรองรับเครือข่าย KDDI กับ Rakuten ด้วย",
  },
  {
    q: "ซื้อแพ็กเกจอินเทอร์เน็ตเพิ่มสำหรับ eSIM ของ Airalo ในญี่ปุ่นได้ไหม",
    a: "ได้ ถ้ามีแพ็กเกจเติมให้เลือก ซื้อในแอป Airalo แล้วระบบจะเพิ่มเข้าไปใน eSIM ที่อยู่ในมือถืออยู่แล้ว ไม่ต้องสแกน QR code ใหม่ หน้าญี่ปุ่นของ Airalo ระบุว่า eSIM นี้เติมเงินออนไลน์ได้",
  },
  {
    q: "ใช้ Airalo กับ iPhone ได้ไหม",
    a: "ได้ ใช้ได้กับ iPhone ทุกรุ่นที่รองรับ eSIM และไม่ติดล็อกเครือข่าย ไปที่ การตั้งค่า → เซลลูลาร์ → เพิ่ม eSIM หรือติดตั้งจากแอป Airalo Airalo ระบุว่ามือถือที่ติดล็อกเครือข่ายใช้ eSIM ของ Airalo ไม่ได้ จึงควรตรวจสอบกับผู้ให้บริการในไทยก่อน",
  },
];

const worksInJapanFaq: FaqItem[] = [
  {
    q: "Airalo ใช้เครือข่ายไหนในญี่ปุ่น",
    a: `หน้าญี่ปุ่นของ Airalo ระบุ SoftBank เป็นเครือข่ายหลัก และรายชื่อเครือข่ายทั้งหมดมี KDDI และ Rakuten ด้วย (ตรวจสอบเมื่อ ${AIRALO_READ_ON}) Airalo ระบุว่า eSIM อาจสลับระหว่างเครือข่ายเหล่านี้ตามความพร้อมใช้งานและความเร็ว และปรับได้ในการตั้งค่าของเครื่อง`,
  },
  {
    q: "Airalo ดีกว่าซื้อซิมที่สนามบินไหม",
    a: "สำหรับผู้เดินทางส่วนใหญ่ใช่ หากซื้อซิมที่สนามบิน ต้องไปหาเคาน์เตอร์หรือตู้จำหน่ายหลังเครื่องลง ส่วน Airalo ซื้อและติดตั้งก่อนเดินทาง แล้วเชื่อมต่อได้เมื่อเดินทางถึง โดยไม่ต้องไปรับอะไร",
  },
];

const commonIssues = [
  {
    problem: "eSIM ไม่เชื่อมต่อหลังเดินทางถึง",
    fix: "เปิดแล้วปิดโหมดเครื่องบิน ถ้ายังไม่มีสัญญาณ ให้ไปที่ การตั้งค่า → เซลลูลาร์ / ข้อมูลมือถือ แล้วเลือกโปรไฟล์ Airalo เอง",
  },
  {
    problem: "สแกน QR code ไม่ได้",
    fix: "ตรวจสอบว่า QR code นี้ยังไม่เคยถูกสแกนมาก่อน เพราะ QR code ของ eSIM ใช้ได้ครั้งเดียว เปิดแอป Airalo แล้วแตะ 'My eSIMs' เพื่อหาวิธีติดตั้งแบบอื่น (กรอกรายละเอียดเอง)",
  },
  {
    problem: "ใช้อินเทอร์เน็ตได้แต่ช้ามาก",
    fix: "ตรวจสอบการตั้งค่า APN ไปที่ การตั้งค่า → เซลลูลาร์ → ตัวเลือกข้อมูลเซลลูลาร์ → APN และตรวจสอบว่า APN ตรงกับรายละเอียดในแอป Airalo หรือรีสตาร์ทมือถือ",
  },
  {
    problem: "eSIM แสดงว่าใช้งานอยู่แต่ไม่มีอินเทอร์เน็ต",
    fix: "ตรวจสอบว่าเปิด 'โรมมิ่งข้อมูล' ของโปรไฟล์ Airalo แล้ว iPhone: การตั้งค่า → เซลลูลาร์ → แพ็กเกจ Airalo → เปิดโรมมิ่งข้อมูล Android: การตั้งค่า → เครือข่าย → ข้อมูลมือถือ → โรมมิ่ง",
  },
];

/** The English page's NextStepCards set for this route (lib/next-step.ts), in Thai. */
const NEXT_STEP = [
  {
    kind: `eSIM · ลด ${SIMBYE_DISCOUNT_PERCENT}% ด้วยโค้ด ${SIMBYE_DISCOUNT_CODE}`,
    title: "Simbye eSIM ญี่ปุ่น",
    why: `แพ็กเกจญี่ปุ่นของ Simbye ลด ${SIMBYE_DISCOUNT_PERCENT}% ผ่านลิงก์นี้ ดูการเทียบกับ Airalo ตามจำนวน GB ได้ในตารางด้านล่าง`,
    cta: "ดู Simbye eSIM →",
    href: simbyeTrackedUrl(NEXT_STEP_PLACEMENT, TAG),
    klook: false,
  },
  {
    kind: "eSIM",
    title: "Klook eSIM ญี่ปุ่น",
    why: "อินเทอร์เน็ตมือถือบน SoftBank 5G หรือ IIJ (Docomo) ซื้อพร้อมตั๋วและบริการเดินทางจากสนามบินของ Klook ได้ในการชำระเงินครั้งเดียว",
    cta: "ดูแพ็กเกจ Klook eSIM →",
    href: KLOOK_ESIM_URL,
    klook: true,
  },
];

const PAY_BEFORE_LAND_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "ตั๋วไป-กลับ Narita Express (N'EX)",
    ctaLabel: "ดูตั๋วไป-กลับ N'EX →",
    why: "เมื่อเดินทางถึงนาริตะ: รถไฟเข้าใจกลางโตเกียว ชำระเงินก่อนเดินทางเหมือน eSIM",
  },
  {
    label: "รถบัสลีมูซีนสนามบินฮาเนดะ",
    ctaLabel: "ดูรถบัสฮาเนดะ →",
    why: "เมื่อเดินทางถึงฮาเนดะ: ที่นั่งรถบัสไปโรงแรมและสถานีหลักในโตเกียว จองก่อนขึ้นเครื่อง",
  },
  {
    label: "ตั๋วรถไฟด่วนสนามบิน JR Haruka",
    ctaLabel: "ดูตั๋ว Haruka →",
    why: "เมื่อเดินทางถึงสนามบินคันไซ: รถไฟสนามบินไปเกียวโตหรือโอซาก้า ชำระเงินก่อนเดินทาง",
  },
  {
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชั่วโมง)",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    why: "นั่ง Tokyo Metro และ Toei ได้ไม่จำกัด 24, 48 หรือ 72 ชั่วโมง จึงไม่ต้องเติมเงินบัตร IC ในช่วงวันแรก",
  },
];
const payBeforeLand: KlookTripPrepItem[] = airaloReviewPayBeforeLand.map((item, i) => withKlookLocale(item, LOCALE, PAY_BEFORE_LAND_TH[i] ?? {}));

const S5 = cheapestAtLeastGb("simbye", 5);
const SIMBYE_FROM = cheapestPlan("simbye");

const related: RelatedItem[] = [
  { href: localGuide("/guides/esim/best-esim-japan", LOCALE).href, title: "eSIM ญี่ปุ่น 2026: เทียบแพ็กเกจ และ eSIM ญี่ปุ่นของ Klook" },
  { href: "/guides/esim/airalo-vs-holafly-japan", title: `Airalo vs Holafly สำหรับญี่ปุ่น (2026): ควรเลือกแบบไหน${EN_MARK}` },
];

const trail: Crumb[] = [...TRAIL_BASE.th, { href: "/th/guides/esim/best-esim-japan", label: "eSIM ญี่ปุ่น" }, { label: "รีวิว Airalo eSIM ญี่ปุ่น" }];

const noteStyle = { fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

/** The English page's ProviderPlanTable for Airalo, in Thai. */
function PlanTable() {
  const provider = getProvider("airalo");
  const note = (n?: string | null) => (n && n.startsWith("Fair-use") ? "(ภายใต้นโยบายการใช้งานอย่างเป็นธรรม)" : null);
  return (
    <div>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["แพ็กเกจ", "อินเทอร์เน็ต", "ระยะเวลา", "ราคา", "ราคาต่อ GB"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plansFor("airalo").map((plan) => (
                <tr key={plan.id}>
                  <td className={styles.tdProvider}>{planName(plan.name)}</td>
                  <td style={{ fontWeight: 700, color: plan.unlimited ? "var(--accent)" : "var(--sumi)", whiteSpace: "nowrap" }}>
                    {plan.unlimited ? "ไม่จำกัด" : `${plan.gb} GB`}
                    {note(plan.note) && <span className={tools.tdNote}>{note(plan.note)}</span>}
                  </td>
                  <td className={styles.tdNetwork} style={{ whiteSpace: "nowrap" }}>{plan.days} วัน</td>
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
        <span className={tools.liveBadge}><span className={tools.liveDot} /> ตรวจสอบราคาทุกวัน</span>
        <span>
          ราคาดอลลาร์สหรัฐจากเว็บไซต์ทางการของ {provider.name} ตรวจสอบเมื่อ {provider.fetchedAt ? dateLabel(provider.fetchedAt.slice(0, 10), LOCALE) : "ยังไม่ได้ตรวจสอบ"}{" "}
          <Guide en="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>เทียบผู้ให้บริการทั้งหมด →</Guide>
        </span>
      </p>
    </div>
  );
}

export default function ThAiraloJapanReviewPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(answerFaq) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("airalo", ROUTE, "Airalo Japan eSIM", "eSIM ญี่ปุ่นสำหรับอินเทอร์เน็ตมือถืออย่างเดียว มีแพ็กเกจแบบจำกัดปริมาณและแบบไม่จำกัด ติดตั้งจากแอป Airalo"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.th }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>ตรวจสอบราคาเมื่อ {pricesCheckedAt} อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            แพ็กเกจและราคาญี่ปุ่นของ Airalo เครือข่ายที่ใช้ การเทียบกับ Klook eSIM, Simbye และ Sakura Mobile และวิธีติดตั้งก่อนเดินทาง
          </p>
          <div className={styles.heroBadges}>
            {["ตรวจสอบราคาทุกวัน", "รีวิวอิสระ", "eSIM สำหรับอินเทอร์เน็ตอย่างเดียว"].map((t) => (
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
          <strong>Airalo เหมาะกับการใช้งานในญี่ปุ่น หากคุณใช้อินเทอร์เน็ตวันละประมาณ 1–3 GB:</strong>{" "}
          eSIM ญี่ปุ่นของ Airalo (Moshi Moshi) ราคา {planPrice(A_5GB)}, 10 GB 7 วัน {mmUsd(10, 7)} และแบบไม่จำกัด 7 วัน {UNLIMITED} ใช้เครือข่าย{" "}
          <strong>SoftBank 5G</strong> และรองรับเครือข่าย KDDI กับ Rakuten ด้วย (ตรวจสอบข้อมูลจากหน้าญี่ปุ่นของ Airalo เมื่อ {AIRALO_READ_ON}){" "}
          แพ็กเกจไม่จำกัดใช้ความเร็วสูงได้วันละ 3 GB หลังจากนั้นความเร็วลดลง และไม่มีแพ็กเกจ Moshi Moshi ใดที่มีเบอร์โทรศัพท์{" "}
          Airalo ไม่ใช่ตัวเลือกที่ถูกที่สุด สำหรับ 7 วัน 7 GB ราคา Simbye {usd(R7.cells.simbye)} ส่วน Airalo {usd(R7.cells.airalo)} และแบบไม่จำกัด 7 วัน Simbye {usd(U7.cells.simbye)} ส่วน Airalo {usd(U7.cells.airalo)}
        </p>

        <Disclosure />

        <section className={styles.bodySection} id="is-airalo-good-for-japan">
          <span className={styles.sectionLabel}>คำตอบสั้น ๆ</span>
          <h2 className={styles.sectionTitle}>{FAQ_GOOD.q}</h2>
          <p className={styles.bodyText}>{FAQ_GOOD.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ทริปของคุณ</th>
                    <th>Airalo?</th>
                    <th>เหตุผล</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>สรุป</strong>
                    </td>
                    <td colSpan={2}>
                      <strong>
                        เหมาะกับการใช้วันละ 1–3 GB ในทริปที่ไปญี่ปุ่นประเทศเดียว ไม่ใช่ตัวเลือกที่ถูกที่สุด และไม่เหมาะถ้าต้องการเบอร์โทรศัพท์หรือใช้ความเร็วสูงเกินวันละ 3 GB
                      </strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>แผนที่ รถไฟ LINE และโซเชียลมีเดีย (ประมาณวันละ 1 GB)</td>
                    <td>เหมาะ</td>
                    <td>
                      10 GB 7 วัน {mmUsd(10, 7)} และ 20 GB 15 วัน {mmUsd(20, 15)}
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>ไม่เกินวันละ 3 GB: วิดีโอคอล อัปโหลดรูป</td>
                    <td>เหมาะ</td>
                    <td>แบบไม่จำกัด 7 วัน {mmUsd(null, 7)} ความเร็วสูงวันละ 3 GB หลังจากนั้นความเร็วลดลงจนกว่าจะรีเซ็ตทุก 24 ชั่วโมง</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>ใช้ความเร็วสูงเกินวันละ 3 GB</td>
                    <td>มีตัวเลือกที่เหมาะกว่า</td>
                    <td>
                      Japan Wireless eSIM 5G ไม่จำกัด ไม่จำกัดปริมาณรายวันเมื่อใช้งานบนมือถือ ({usd(U7.cells.jw)} สำหรับ 7 วัน ฮอตสปอตวันละ 1 GB) ส่วนแพ็กเกจไม่จำกัดของ Klook eSIM ใช้ความเร็วสูงได้วันละ 10 GB
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>ต้องการเบอร์โทรศัพท์ญี่ปุ่น</td>
                    <td>ไม่เหมาะ</td>
                    <td>
                      Moshi Moshi ใช้อินเทอร์เน็ตมือถือได้อย่างเดียว ส่วน Discover+ ของ Airalo ให้เบอร์ +1 ของสหรัฐอเมริกา ไม่ใช่เบอร์ญี่ปุ่น (ตัวเลือกที่มีเบอร์ญี่ปุ่นดูได้ใน{" "}
                      <Guide en="/guides/esim/sakura-mobile-review">รีวิว Sakura Mobile</Guide>)
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>ญี่ปุ่นและประเทศอื่นในเอเชียในทริปเดียว</td>
                    <td>เหมาะ — เลือกใช้ Asialink</td>
                    <td>
                      eSIM เดียวตลอดทริป แบบไม่จำกัด 7 วัน $23.00 เทียบกับ {mmUsd(null, 7)} ของ Moshi Moshi ที่ใช้ได้เฉพาะญี่ปุ่น (
                      <a href="#moshi-moshi-vs-asialink">ตารางด้านล่าง</a>)
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>ราคาต่ำสุดสำหรับจำนวนวันและอินเทอร์เน็ตเท่ากัน</td>
                    <td>ไม่เหมาะ</td>
                    <td>
                      Simbye ถูกกว่า{cheaperIn()}ที่เปรียบเทียบใน <a href="#airalo-vs-klook-vs-simbye">ตารางราคา</a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} Airalo:{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            และ{" "}
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>{" "}
            (Discover+) Japan Wireless eSIM:{" "}
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>{" "}
            (ตรวจสอบราคาเมื่อ {JW_CHECKED}) เงื่อนไขความเร็วของ Klook eSIM ตรวจสอบข้อมูลจากหน้าสินค้าเมื่อ {KLOOK_SPECS_CHECKED}
          </p>
        </section>

        <section className={styles.comparisonSection} data-placement={PLACEMENT} id="airalo-vs-klook-vs-simbye">
          <span className={styles.sectionLabel}>เทียบราคา</span>
          <h2 className={styles.sectionTitle}>{FAQ_CHEAPER.q}</h2>
          <p className={styles.bodyText}>{FAQ_CHEAPER.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ทริป</th>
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
                      <strong>สรุป</strong>
                    </td>
                    <td colSpan={COLS.length + 1}>
                      <strong>ราคาปกติต่ำสุด: {winnerSummary()}</strong>{" "}
                      เลือก Airalo ถ้าต้องการแอปและการเติมอินเทอร์เน็ตในแอป เลือก Japan Wireless eSIM ถ้าต้องการ 5G ที่ไม่จำกัดปริมาณรายวันเมื่อใช้งานบนมือถือ และเลือก Klook eSIM ถ้าจองตั๋วหรือการเดินทางจากสนามบินใน Klook ไว้แล้ว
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
                                {cell.codeUsd ? ` (${formatUsd(cell.codeUsd)} เมื่อใช้โค้ด)` : ""}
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
            ตรวจสอบล่าสุด: {LAST_CHECKED} แต่ละช่องคือแพ็กเกจที่ถูกที่สุดของผู้ให้บริการนั้นที่มีจำนวนวันและปริมาณอินเทอร์เน็ตไม่น้อยกว่าที่ระบุในแถว เป็นราคาปกติในสกุลดอลลาร์สหรัฐ ตรวจสอบข้อมูล Airalo จาก{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            และ Simbye จาก{" "}
            <a href="https://simbye.com/products/esim-japan" target="_blank" rel="noopener noreferrer nofollow">
              simbye.com/products/esim-japan
            </a>{" "}
            เมื่อ {AIRALO_READ_ON} ซึ่งตรงกับข้อมูลราคาที่อัปเดตทุกวันใน{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker">ตัวติดตามราคา eSIM ญี่ปุ่น</Guide> ({pricesCheckedAt}) ส่วน Japan Wireless eSIM ตรวจสอบข้อมูลจาก{" "}
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>{" "}
            ({JW_CHECKED}) ราคา Klook eSIM เปลี่ยนตามวันที่ จึงต้องเปิดหน้าสินค้าตามวันเดินทางของคุณ แพ็กเกจ เครือข่าย และตัวเลือกเบอร์ญี่ปุ่นของ Sakura Mobile อยู่ใน{" "}
            <Guide en="/guides/esim/sakura-mobile-review">รีวิว Sakura Mobile</Guide> และ eSIM ที่ผู้เดินทางพูดถึงใน Reddit พร้อมการเทียบราคาอยู่ใน{" "}
            <Guide en="/guides/esim/best-esim-japan-reddit">eSIM ญี่ปุ่นที่แนะนำใน Reddit</Guide>
          </p>
          <div className={buyStyles.buttons}>
            <a href={simbyeTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buy} target="_blank" rel="sponsored nofollow noopener">
              ดู Simbye (ลด {SIMBYE_DISCOUNT_PERCENT}% ด้วยโค้ด) →
            </a>
            <KlookLink href={KLOOK_ESIM_URL} adPlacement={PLACEMENT} className={buyStyles.buy} target="_blank" rel={KLOOK_REL}>
              ดู Klook eSIM →
            </KlookLink>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
            โค้ด <strong>{SIMBYE_DISCOUNT_CODE}</strong> ลด {SIMBYE_DISCOUNT_PERCENT}% สำหรับ eSIM ทุกแพ็กเกจของ Simbye และเมื่อกดปุ่ม Simbye ระบบจะใส่โค้ดให้อัตโนมัติ ลิงก์พันธมิตร
          </p>
          <div className={buyStyles.buttons} style={{ marginTop: "0.75rem" }}>
            <a
              href={JW_ESIM_PLANS_URL}
              className={buyStyles.buySecondary}
              target="_blank"
              rel={JW_REL}
              data-placement="airalo-review-compare-jw"
            >
              Japan Wireless eSIM: 5G ไม่จำกัด →
            </a>
            <a href={airaloTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buySecondary} target="_blank" rel="sponsored nofollow noopener">
              ดู Airalo eSIM ญี่ปุ่น →
            </a>
          </div>
          <JwCouponNote product="esim" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection} id="moshi-moshi-vs-asialink">
          <span className={styles.sectionLabel}>เลือก eSIM ของ Airalo</span>
          <h2 className={styles.sectionTitle}>{FAQ_WHICH.q}</h2>
          <p className={styles.bodyText}>{FAQ_WHICH.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>eSIM ของ Airalo</th>
                    <th>ใช้ได้ที่ไหน</th>
                    <th>แบบจำกัดปริมาณ (USD)</th>
                    <th>แบบไม่จำกัด (USD)</th>
                    <th>เครือข่ายในญี่ปุ่น</th>
                    <th>5G</th>
                    <th>ฮอตสปอต</th>
                    <th>เบอร์โทรศัพท์</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>สรุป</strong>
                    </td>
                    <td colSpan={7}>
                      <strong>
                        ไปญี่ปุ่นประเทศเดียว: Moshi Moshi 5 GB 7 วัน {mmUsd(5, 7)} เทียบกับ $10.00 ของ Asialink และแบบไม่จำกัด 7 วัน {mmUsd(null, 7)} เทียบกับ $23.00
                      </strong>{" "}
                      เลือก Asialink หรือ Discover เฉพาะเมื่อทริปนั้นไปหลายประเทศรวมถึงญี่ปุ่น Discover+ เป็นแบบเดียวที่มีเบอร์โทรศัพท์ และเป็นเบอร์ +1 ของสหรัฐอเมริกา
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
                      <td>ใช้ได้ ถ้ามือถือและเครือข่ายรองรับ</td>
                      <td>{l.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} ราคาดอลลาร์สหรัฐตามที่แสดงใน{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            (Moshi Moshi),{" "}
            <a href={AIRALO_ASIA_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/asia-esim
            </a>{" "}
            (Asialink) และ{" "}
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>{" "}
            (Discover, Discover+) ข้อมูลฮอตสปอตจาก{" "}
            <a href={AIRALO_HOTSPOT_URL} target="_blank" rel="noopener noreferrer nofollow">
              ศูนย์ช่วยเหลือ
            </a>{" "}
            ของ Airalo หน้าเอเชียและหน้าทั่วโลกของ Airalo ไม่ได้ระบุเครือข่ายในญี่ปุ่นที่ eSIM เหล่านี้ใช้ ตารางนี้จึงไม่ได้ระบุเช่นกัน แสดงเฉพาะบางแพ็กเกจ ส่วนแพ็กเกจ Moshi Moshi ทั้งหมดอยู่ในตารางราคาด้านล่าง
          </p>
        </section>

        {/* The English page's <NextStepCards /> (lib/next-step.ts), in Thai */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>ขั้นตอนถัดไป</span>
          <h2 className={styles.sectionTitle}>ก่อนซื้อ Airalo: eSIM สองรายที่ควรดู</h2>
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
            label="ชำระก่อนเดินทาง"
            heading="มีอะไรอีกบ้างที่ชำระเงินได้ก่อนเดินทางถึง"
            intro="eSIM ไม่ใช่สิ่งเดียวที่จัดการได้ก่อนเดินทาง บริการเดินทางจากสนามบินและตั๋วรถไฟใต้ดินในโตเกียวสำหรับวันแรกก็จองผ่าน Klook ได้ก่อนขึ้นเครื่อง เลือกรายการที่ตรงกับสนามบินที่คุณจะไปถึง"
            items={payBeforeLand}
            locale={LOCALE}
            headingLevel={3}
          />
        </div>

        {/* The English page's <EsimPageAnswer /> (lib/esim-page-answers.ts), in Thai */}
        <div className={styles.verdictBox} data-placement="esim-page-answer">
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
              Airalo คุ้มค่าถ้าคุณต้องการแอปและบริการช่วยเหลือของ Airalo: 5 GB 7 วันราคา {A_5GB ? formatUsd(A_5GB.priceUsd) : "—"}{" "}
              {S5
                ? `ถ้าดูที่ราคาอย่างเดียว ${planName(S5.name)} ของ Simbye ราคา ${formatUsd(S5.priceUsd)} หรือ ${formatUsd(S5.discountedUsd ?? S5.priceUsd)} เมื่อใช้โค้ด ${SIMBYE_DISCOUNT_CODE}`
                : "ถ้าดูที่ราคาอย่างเดียว Simbye มีราคาปกติต่ำที่สุดในบรรดาที่เทียบในหน้านี้"}
            </p>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              ดู Simbye eSIM{SIMBYE_FROM ? ` เริ่มต้น ${formatUsd(SIMBYE_FROM.priceUsd)}` : ""} →
            </a>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.7rem", lineHeight: 1.6 }}>
              หรือ{" "}
              <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} style={accent}>
                ดูราคา Klook eSIM →
              </KlookLink>{" "}
              ·{" "}
              <a href={getProvider("airalo").affiliateUrl} target="_blank" rel="sponsored nofollow noopener" style={accent}>
                ดู Airalo eSIM →
              </a>{" "}
              ·{" "}
              <Guide en="/guides/esim/best-esim-japan" style={accent}>
                eSIM ญี่ปุ่นที่แนะนำตามการใช้งาน
              </Guide>
              <br />
              ลิงก์พันธมิตร ตรวจสอบราคาเมื่อ {pricesCheckedAt}
            </p>
          </div>
        </div>

        {/* Quick Verdict */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>สรุปสั้น ๆ</span>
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
                <p className={styles.verdictStatLabel}>เหมาะกับ</p>
                <p className={styles.verdictStatValue}>ทริปสั้น ผู้ที่ใช้ eSIM ครั้งแรก</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ราคาขั้นต่ำ</p>
                <p className={styles.verdictStatValue}>{FROM}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เครือข่าย</p>
                <p className={styles.verdictStatValue}>{network(getProvider("airalo").network)}</p>
              </div>
            </div>
            <a href={AIRALO_VERDICT_URL} className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
              ดู Airalo eSIM ญี่ปุ่น →
            </a>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>Airalo คืออะไร</h2>
          <p className={styles.bodyText}>
            Airalo เป็นผู้ให้บริการ eSIM ที่ใช้ได้ในกว่า 200 ประเทศและพื้นที่ และเว็บไซต์ของ Airalo ระบุว่ามีผู้ใช้งานมากกว่า 30 ล้านคน Airalo ไม่มีเครือข่ายของตัวเอง eSIM ญี่ปุ่นใช้ SoftBank เป็นเครือข่ายหลัก และมี KDDI กับ Rakuten ในรายชื่อเครือข่ายทั้งหมด (ตรวจสอบข้อมูลจากหน้าญี่ปุ่นของ Airalo เมื่อ {AIRALO_READ_ON}) โดยขายแพ็กเกจอินเทอร์เน็ตมือถืออย่างเดียวผ่านแอปและเว็บไซต์
          </p>
          <p className={styles.bodyText}>
            สำหรับญี่ปุ่น Airalo ขายแพ็กเกจภายใต้ชื่อ &ldquo;Moshi Moshi&rdquo; มีตั้งแต่ {FROM} ไปจนถึง 20 GB และมีแพ็กเกจไม่จำกัด (7 วัน: {UNLIMITED}) ราคาด้านล่างตรวจสอบเมื่อ {pricesCheckedAt} ทุกแพ็กเกจใช้อินเทอร์เน็ตมือถือได้อย่างเดียว ไม่มีการโทรหรือ SMS
          </p>
          <p className={styles.bodyText}>
            Holafly ซึ่งเป็นแบรนด์แพ็กเกจไม่จำกัดรายใหญ่อีกราย ขายเฉพาะแบบไม่จำกัด บน KDDI (au) และ SoftBank โดยใช้ฮอตสปอตได้วันละ 1 GB ราคาต่อวันและเครือข่ายอยู่ใน{" "}
            <Guide en="/guides/esim/holafly-japan-review" style={accent}>รีวิว Holafly ญี่ปุ่น</Guide>{" "}
            ส่วน Airalo ใช้ในญี่ปุ่นดีไหมตามความเห็นใน Reddit พร้อมราคา 7 วันเทียบกับ Saily, Ubigi และ Simbye อยู่ในสรุป{" "}
            <Guide en="/guides/esim/best-esim-japan-reddit" style={accent}>eSIM ญี่ปุ่นที่แนะนำใน Reddit</Guide>
          </p>
          <p className={styles.bodyText}>
            ข้อดีหลักคือใช้งานง่าย: ซื้อและติดตั้งก่อนเดินทาง แล้วแพ็กเกจจะเริ่มนับเมื่อ eSIM เชื่อมต่อเครือข่ายในญี่ปุ่นครั้งแรก ไม่ต้องไปรับอะไรที่สนามบิน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>{FAQ_PRICE.q}</h2>
          <p className={styles.bodyText}>{FAQ_PRICE.a}</p>
          <PlanTable />
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem" }}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} จาก{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            (USD) ราคา Airalo ทุกรายการในหน้านี้สำหรับจำนวนวันและอินเทอร์เน็ตเท่ากันอยู่ใน{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker">ตัวติดตามราคา eSIM ญี่ปุ่น</Guide> ด้วย
          </p>
        </section>

        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>การประเมิน</span>
          <h2 className={styles.sectionTitle}>ข้อดีและข้อเสีย</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>ข้อดี</p>
              <ul className={styles.pickList}>
                {pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>ข้อเสีย</p>
              <ul className={styles.pickList}>
                {cons.map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เหมาะกับใคร</span>
          <h2 className={styles.sectionTitle}>Airalo เหมาะกับใคร</h2>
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
          <span className={styles.sectionLabel}>วิธีตั้งค่า</span>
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
            หากติดตั้งด้วย QR code ของผู้ให้บริการแทนการใช้แอป หรือใช้โทรศัพท์ Android คู่มือ{" "}
            <Guide en="/guides/esim/how-to-set-up-esim-japan" style={accent}>
              วิธีตั้งค่า eSIM สำหรับญี่ปุ่นบน iPhone และ Android
            </Guide>{" "}
            มีเมนูการตั้งค่าของทั้งสองระบบ และสิ่งที่ต้องเปิดเมื่อเดินทางถึง
          </p>
        </section>

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>สรุป</span>
          <h2 className={styles.sectionTitle}>สรุปรีวิว</h2>
          <p className={styles.verdictText}>
            Airalo ญี่ปุ่นเหมาะกับผู้เดินทางที่ต้องการแอปที่เป็นที่รู้จัก ใช้ SoftBank เป็นเครือข่ายหลัก และเติมอินเทอร์เน็ตใน eSIM เดิมได้ สำหรับทริปตั้งแต่ไม่กี่วันถึงหนึ่งเดือน
          </p>
          <p className={styles.verdictText}>
            ถ้าดูที่ราคาอย่างเดียว Airalo ไม่ใช่ตัวเลือกที่ถูกที่สุด Simbye ถูกกว่า{cheaperIn()}ที่เปรียบเทียบสำหรับทริปเดียวกันในตารางด้านบนของหน้านี้ ทุกแพ็กเกจใช้อินเทอร์เน็ตมือถือได้อย่างเดียว จึงต้องโทรผ่าน WhatsApp หรือ LINE
          </p>
          <p className={styles.verdictText}>
            ถ้าต้องการราคาต่ำที่สุด ให้เทียบกับ Simbye ถ้าคุณจองการเดินทางจากสนามบินหรือตั๋วใน Klook อยู่แล้ว Klook eSIM ช่วยให้ชำระเงินได้ในครั้งเดียว
          </p>
          <a href={AIRALO_VERDICT_URL} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            ดู Airalo eSIM ญี่ปุ่น →
          </a>
        </section>

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>แก้ปัญหา</span>
          <h2 className={styles.sectionTitle}>Airalo ใช้ไม่ได้ในญี่ปุ่น: วิธีแก้เบื้องต้น</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ปัญหาส่วนใหญ่หลังเดินทางถึงมาจากการตั้งค่าในมือถือ ไม่ใช่เครือข่าย ด้านล่างคือเครือข่ายที่ eSIM ใช้ และวิธีแก้ปัญหาที่ผู้เดินทางพบบ่อย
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
                    <th>ปัญหา</th>
                    <th>วิธีแก้</th>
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
            ถ้าเทียบเฉพาะราคา?{" "}
            <Guide en="/guides/esim/simbye-japan-review" style={accent}>รีวิว Simbye eSIM ญี่ปุ่น</Guide>{" "}
            มีราคาปกติต่ำสุดที่เทียบในหน้านี้ และ{" "}
            <Guide en="/guides/esim/japan-esim-10-days" style={accent}>eSIM ญี่ปุ่น 10 วัน</Guide>{" "}
            บอกว่าแพ็กเกจ Airalo แบบไหนใช้ได้ครบทริป 10 วันและต้องใช้กี่ GB ราคา Airalo ในแต่ละวันเทียบกับผู้ให้บริการอื่นทุกราย พร้อมวันที่ตรวจสอบแต่ละราคา อยู่ใน{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker" style={accent}>ตัวติดตามราคา eSIM ญี่ปุ่นวันนี้</Guide>
          </p>
        </section>

        <FaqList items={faqItems} />

        <Related items={related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เทียบตัวเลือก eSIM ญี่ปุ่นทั้งหมด</h2>
            <p className={styles.ctaBannerDesc}>ดูว่า Airalo เทียบกับ Holafly, eSIM Go และ Sakura Mobile อย่างไรในด้านราคา พื้นที่ใช้งาน และฟีเจอร์</p>
            <Link href={localGuide("/guides/esim/best-esim-japan", LOCALE).href} className={styles.ctaBannerBtn}>
              ดูการเทียบ eSIM ทั้งหมด →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
