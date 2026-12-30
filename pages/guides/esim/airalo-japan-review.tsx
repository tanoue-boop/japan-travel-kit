import Head from "next/head";
import NextStepCards from "../../../components/NextStepCards";
import Link from "next/link";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import KlookLink from "../../../components/KlookLink";
import KlookTripPrep from "../../../components/KlookTripPrep";
import styles from "../../../styles/BestEsimJapan.module.css";
import buyStyles from "../../../styles/EsimBuyBlocks.module.css";
import ProviderPlanTable from "../../../components/ProviderPlanTable";
import {
  cheapestAtLeastGb,
  cheapestPlan,
  formatUsd,
  getProvider,
  priceFromLabel,
  pricesCheckedLabel,
  unlimitedFromLabel,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { airaloTrackedUrl, ESIM_PLACEMENT, pageTag } from "../../../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../../../lib/simbye";
import { airaloReviewPayBeforeLand, klookEsim } from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { esimProductJsonLd } from "../../../lib/esim-picks";
import { EsimCtaTop } from "../../../components/EsimCta";
import EsimPromoLine from "../../../components/EsimPromoLine";
import { isEsimPromoLive } from "../../../lib/esim-verdict";
import { hreflangLinks } from "../../../components/Hreflang";
import JwCouponNote from "../../../components/JwCouponNote";
import {
  JW_ESIM_4G_FIXED,
  JW_ESIM_4G_UNLIMITED,
  JW_ESIM_5G_FIXED,
  JW_ESIM_5G_UNLIMITED,
  JW_ESIM_PLANS_URL,
  JW_ESIM_RECHECKED,
  JW_ESIM_SRC,
  JW_REL,
} from "../../../lib/japan-wireless";

const ROUTE = "/guides/esim/airalo-japan-review";
const TAG = pageTag(ROUTE);
// The comparison table keeps the placement (and Klook ad id) of the block it replaced.
const PLACEMENT = ESIM_PLACEMENT.brandCompare;

// All prices below are read from data/esim-prices.json, the same file as the price tracker
// (refreshed daily). Re-read 15 Dec 2026 (task jtk-20261215-R03, scripts in .r1215-03tmp/):
// - airalo.com/japan-esim?currency=USD (node fetch, Nuxt payload): all 17 Moshi Moshi prices equal
//   the price file of 14 Dec; operator "Moshi Moshi", networks Softbank / KDDI / Rakuten, each "5G";
//   "5G Data-only eSIM"; unlimited plans "Full speed up to 3 GB/day, then slower speeds. Resets
//   every 24 hours."; "Covers all of Japan, including Okinawa and Hokkaido."
// - airalo.com/asia-esim?currency=USD (node fetch answered 429; read with Playwright): Asialink,
//   Discover, Discover unlimited and Discover+ packages below, Japan in each one's country list; the
//   page lists no Japanese network for them. Discover+: "This eSIM includes a +1 (US-based) phone
//   number"; the other three are plan_type "data".
// - Airalo help centre, "Can I use tethering (Personal Hotspot)?": "Yes ... as long as it is
//   supported by your device and the network."
// - simbye.com/products/esim-japan.js: all nine variant prices equal the price file of 14 Dec.
const pricesCheckedAt = pricesCheckedLabel();
const FROM = priceFromLabel("airalo");
const UNLIMITED = unlimitedFromLabel("airalo", 7);
const AIRALO_OFFICIAL_URL = "https://www.airalo.com/japan-esim";
const AIRALO_ASIA_URL = "https://www.airalo.com/asia-esim";
const AIRALO_GLOBAL_URL = "https://www.airalo.com/global-esim";
const AIRALO_HOTSPOT_URL =
  "https://www.airalo.com/help/using-managing-esims/ZSEEHBT5HW6F/can-i-use-tethering-personal-hotspot/5XTAX1X7HR0B";
const AIRALO_READ_ON = "15 Dec 2026";
const LAST_CHECKED = "2026-12-15";

const A_FROM = cheapestPlan("airalo");
const A_5GB = cheapestAtLeastGb("airalo", 5);

/** Cheapest plan lasting at least `days` with at least `gb` GB (null = unlimited only). */
function cheapestFor(id: EsimProviderId, days: number, gb: number | null): EsimPlan | null {
  const plans = getProvider(id).plans.filter(
    (p) => p.days >= days && (gb === null ? p.unlimited : p.unlimited || (p.gb ?? 0) >= gb)
  );
  return plans.reduce<EsimPlan | null>((a, b) => (!a || b.priceUsd < a.priceUsd ? b : a), null);
}

/** One cell of the 7- / 14-day table: list price, plan, and the daily speed rule on unlimited plans. */
type Cell = { usd: number; name: string; codeUsd?: number; cap?: string } | null;

function esimCell(id: EsimProviderId, days: number, gb: number | null): Cell {
  const p = cheapestFor(id, days, gb);
  if (!p) return null;
  const cap = !p.unlimited
    ? undefined
    : id === "airalo"
      ? "full speed to 3 GB a day, then slower"
      : "full speed to 2 GB a day, then 1 Mbps";
  return { usd: p.priceUsd, name: p.name, codeUsd: p.discountedUsd, cap };
}

/** Cheapest Japan Wireless eSIM lasting `days` with `gb` GB (null = an unlimited plan). */
function jwCell(days: number, gb: number | null): Cell {
  const all = [
    ...JW_ESIM_4G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE ${p.gb} GB / ${p.days} days`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_5G_FIXED.map((p) => ({ usd: p.usd, days: p.days, name: `5G ${p.gb} GB / ${p.days} days`, cover: p.gb, unl: false, cap: undefined as string | undefined })),
    ...JW_ESIM_4G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `4G LTE Unlimited / ${p.days} days`, cover: 3 * p.days, unl: true, cap: "full speed to 3 GB a day, then 256 kbps" })),
    ...JW_ESIM_5G_UNLIMITED.map((p) => ({ usd: p.usd, days: p.days, name: `5G Unlimited / ${p.days} days`, cover: Infinity, unl: true, cap: "no daily cutoff (fair-usage policy)" })),
  ];
  const best = all
    .filter((p) => p.days >= days && (gb === null ? p.unl : p.cover >= gb))
    .sort((a, b) => a.usd - b.usd)[0];
  return best ? { usd: best.usd, name: best.name, cap: best.cap } : null;
}

/** The 7- and 14-day trips the task asked for, at a gigabyte a day, plus unlimited. */
const TRIPS: { label: string; days: number; gb: number | null }[] = [
  { label: "7 days, 7 GB (1 GB a day)", days: 7, gb: 7 },
  { label: "14 days, 14 GB (1 GB a day)", days: 14, gb: 14 },
  { label: "7 days, unlimited", days: 7, gb: null },
  { label: "14 days, unlimited", days: 14, gb: null },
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
const [R7, R14, U7, U14] = compareRows;

const simbyeCheaperRows = compareRows.filter(
  (r) => r.cells.airalo && r.cells.simbye && r.cells.simbye.usd < r.cells.airalo.usd
).length;

/** "Simbye in all 4 rows" or "Simbye in 3 of 4 rows, Airalo in 1". */
function winnerSummary(): string {
  const counts = new Map<string, number>();
  for (const r of compareRows) if (r.winner) counts.set(COL_NAME[r.winner], (counts.get(COL_NAME[r.winner]) ?? 0) + 1);
  const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 1) return `${sorted[0][0]} in all ${compareRows.length} rows`;
  return sorted.map(([n, c], i) => (i === 0 ? `${n} in ${c} of ${compareRows.length} rows` : `${n} in ${c}`)).join(", ");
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
const mmList = (pairs: [number, number][]): string =>
  pairs.map(([gb, days]) => `${gb} GB / ${days} days ${mmUsd(gb, days)}`).join(" · ");

/** Airalo's eSIMs that work in Japan, read on its Japan and Asia pages on 15 Dec 2026 (USD). */
const AIRALO_LINES: {
  name: string;
  where: string;
  fixed: string;
  unlimited: string;
  networks: string;
  fiveG: string;
  phone: string;
}[] = [
  {
    name: "Moshi Moshi",
    where: "Japan only (all of Japan, including Okinawa and Hokkaido)",
    fixed: mmList([[1, 3], [3, 7], [5, 7], [10, 7], [10, 15], [20, 30], [50, 30]]),
    unlimited: `7 days ${mmUsd(null, 7)} · 15 days ${mmUsd(null, 15)} · 30 days ${mmUsd(null, 30)}; full speed to 3 GB a day`,
    networks: "SoftBank (primary), KDDI, Rakuten",
    fiveG: "Yes, 5G on all three",
    phone: "No, data only",
  },
  {
    name: "Asialink",
    where: "Asia regional eSIM; Japan is one of its countries",
    fixed: "3 GB / 3 days $6.00 · 5 GB / 7 days $10.00 · 10 GB / 15 days $17.00 · 20 GB / 30 days $32.00 · 50 GB / 30 days $50.00 · 20 GB / 90 days $36.00",
    unlimited: "7 days $23.00 · 15 days $42.00 · 30 days $65.00; full speed to 3 GB a day",
    networks: "Not listed on Airalo's Asia page",
    fiveG: "Not stated",
    phone: "No, data only",
  },
  {
    name: "Discover",
    where: "Global eSIM; Japan included",
    fixed: "1 GB / 7 days $5.00 · 3 GB / 7 days $10.00 · 5 GB / 15 days $17.00 · 10 GB / 30 days $25.00",
    unlimited: "7 days $30.00 · 15 days $50.00 · 30 days $80.00; full speed to 3 GB a day",
    networks: "Not listed",
    fiveG: "Not stated",
    phone: "No, data only",
  },
  {
    name: "Discover+",
    where: "Global eSIM with minutes and SMS; Japan included",
    fixed: "1 GB + 10 min + 10 SMS / 7 days $9.00 · 2 GB + 20 min + 20 SMS / 15 days $17.00 · 3 GB + 30 min + 30 SMS / 30 days $36.00",
    unlimited: "None",
    networks: "Not listed",
    fiveG: "Not stated",
    phone: "Yes, a +1 (US) number; incoming calls use the minutes. No Japanese number",
  },
];

// Task jtk-20261230-C01 (30 Dec 2026): title in the question form the page-one queries use ("is airalo good
// in japan"). Re-read that day: airalo.com/japan-esim?currency=USD (node fetch, Nuxt payload) — all 17 Moshi
// Moshi prices equal the price file of 29 Dec, networks Softbank / KDDI / Rakuten; the Simbye partner feed —
// all nine Japan prices equal the price file. Simbye is cheaper in all four same-trip rows.
const TITLE = "Is Airalo Good in Japan? 2026 Review";
const DESCRIPTION = `Yes for 1–3 GB a day: Airalo's eSIM runs on SoftBank (KDDI, Rakuten backup), from ${A_FROM ? `${formatUsd(A_FROM.priceUsd)} for ${A_FROM.name.replace(" / ", "/")}` : "—"}. Not the cheapest: Simbye is lower in ${simbyeCheaperRows} of ${compareRows.length} trips.`;

const pros = [
  "Airalo says over 30 million people have used it",
  "Instant activation before you land",
  `Plans from ${FROM} — including unlimited`,
  "5G on SoftBank, with KDDI and Rakuten as fallback networks",
  "Top-ups from the app, no new QR code",
];

const cons = [
  "Data-only (no voice calls or SMS)",
  "Requires eSIM-compatible phone",
  `Costs more than Simbye in ${simbyeCheaperRows} of ${compareRows.length} same-trip rows in the table above`,
];

const whoFor = [
  {
    title: "Short-trip travellers",
    desc: "1–4 week visits where you need data, not calling. Airalo's 7-day and 30-day plans cover most tourist itineraries.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    title: "First-time eSIM users",
    desc: "Airalo's app makes scanning and activating a QR code straightforward — even if you've never used an eSIM before.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Short, light-data trips",
    desc: `From ${FROM}, Airalo's small plans cover a few days of maps and messaging; for bigger allowances, compare the table at the top.`,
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
    title: "Download the Airalo app",
    desc: "Available free on iOS and Android, or buy on airalo.com. Create an account.",
  },
  {
    title: "Buy your Japan plan",
    desc: "Search for Japan, pick the days and data you need, and check out. The eSIM and its installation details appear in the app.",
  },
  {
    title: "Install it at home, on Wi-Fi",
    desc: "Install from the app, or via Settings → Cellular (or Mobile Data) → Add eSIM. Airalo's instructions: keep a stable internet connection, do not interrupt the installation, and do not delete the eSIM afterwards.",
  },
  {
    title: "Connect when you land in Japan",
    desc: "Turn the Airalo line on, select it for mobile data and switch on Data Roaming for it. The plan's validity starts when the eSIM first connects to a network in Japan, not when you install it.",
  },
];

/**
 * The question H2s answered in a line each, and the page's FAQPage. Prices come from the price
 * file (Airalo and Simbye re-read on their own pages 15 Dec 2026) and lib/japan-wireless.ts;
 * network and install facts from airalo.com/japan-esim. Task jtk-20261215-R03 folded the old
 * "Does Airalo work in Japan?" H2 into "Is Airalo good for Japan?".
 */
const FAQ_GOOD = {
  q: "Is Airalo good in Japan?",
  a: `Yes, for a Japan trip that uses about 1–3 GB a day. Airalo's Japan eSIM (Moshi Moshi) is a data-only 5G eSIM on SoftBank, with KDDI and Rakuten as its other networks, from ${A_FROM ? `${formatUsd(A_FROM.priceUsd)} for ${A_FROM.name}` : "—"} to ${mmUsd(null, 7)} for 7 days of unlimited data at full speed up to 3 GB a day (Airalo's Japan page, checked ${AIRALO_READ_ON}). It has no phone number, so calls go through WhatsApp or LINE, and it is not the cheapest: Simbye's list price is lower in ${simbyeCheaperRows} of ${compareRows.length} same-trip rows on this page.`,
};
const FAQ_WHICH = {
  q: "Which Airalo eSIM should I buy for Japan: Moshi Moshi or Asialink?",
  a: `Moshi Moshi, if Japan is the only country on the trip: 5 GB for 7 days is ${mmUsd(5, 7)} against $10.00 on Asialink, and 7 days of unlimited data ${mmUsd(null, 7)} against $23.00. Asialink pays off only when the same trip also visits other Asian countries it covers. Both are data only, and both unlimited plans slow down after 3 GB a day (Airalo's Japan and Asia pages, checked ${AIRALO_READ_ON}).`,
};
const FAQ_CHEAPER = {
  q: "Is Airalo cheaper than Simbye or Klook eSIM for Japan?",
  a: `No, not on list price. For 7 days with 7 GB, Airalo is ${usd(R7.cells.airalo)} against ${usd(R7.cells.simbye)} on Simbye and ${usd(R7.cells.jw)} on Japan Wireless eSIM; for 14 days of unlimited data, ${usd(U14.cells.airalo)} against ${usd(U14.cells.simbye)} and ${usd(U14.cells.jw)}. Cheapest per row: ${winnerSummary()}, and Simbye's code ${SIMBYE_DISCOUNT_CODE} takes a further ${SIMBYE_DISCOUNT_PERCENT}% off. Klook eSIM prices change by date, so its price for each trip is on the Klook listing (prices checked ${pricesCheckedAt}).`,
};

const answerFaq = [
  FAQ_GOOD,
  FAQ_WHICH,
  FAQ_CHEAPER,
  {
    q: "How much is Airalo for Japan?",
    a: `Airalo's Japan plans run from ${A_FROM ? `${formatUsd(A_FROM.priceUsd)} for ${A_FROM.name}` : "—"} to ${UNLIMITED} for its 7-day unlimited plan; 5 GB for 7 days is ${A_5GB ? formatUsd(A_5GB.priceUsd) : "—"} (prices in USD, checked ${pricesCheckedAt}).`,
  },
  {
    q: "How do I install Airalo before landing?",
    a: "Buy the plan in the Airalo app or on airalo.com, then install the eSIM at home on Wi-Fi without interrupting the installation. Airalo says the validity period starts when the eSIM connects to a mobile network in its coverage area, so installing before the flight does not use up days; turn the line on and enable Data Roaming when you land.",
  },
];

const faqItems = [
  FAQ_GOOD,
  {
    q: "Is Airalo legit?",
    a: "Yes. Airalo is an eSIM store that sells data plans covering 200+ locations through its app and website, and its own site says over 30 million people have chosen it. In Japan its eSIM runs on SoftBank, with KDDI and Rakuten as the other networks it can use.",
  },
  {
    q: "Can I top up my Airalo eSIM in Japan?",
    a: "Yes, where a top-up package is offered: buy it in the Airalo app and it is added to the eSIM already on your phone, with no new QR code to scan. Airalo's Japan page describes the eSIM as rechargeable online.",
  },
  {
    q: "Can I use Airalo on iPhone?",
    a: "Yes, on any iPhone that supports eSIM and is not carrier-locked. Go to Settings → Cellular → Add eSIM, or install from the Airalo app. Airalo states that carrier- or network-locked phones cannot use its eSIMs, so check the lock with your home carrier first.",
  },
];

const worksInJapanFaq = [
  {
    q: "Which network does Airalo use in Japan?",
    a: `SoftBank is the primary network on Airalo's Japan page, and the full network list adds KDDI and Rakuten (checked ${AIRALO_READ_ON}). Airalo notes the eSIM may switch between these networks based on availability and speed, and that you can adjust this in your device settings.`,
  },
  {
    q: "Is Airalo better than buying a SIM at the airport?",
    a: "For most travellers, yes. An airport SIM means finding a counter or vending machine after landing, while Airalo is bought and installed from home and connects once you land, with nothing to collect.",
  },
];

const commonIssues = [
  {
    problem: "eSIM not connecting after arrival",
    fix: "Toggle airplane mode on and off. If still no signal, go to Settings → Cellular / Mobile Data and manually select your Airalo profile.",
  },
  {
    problem: "QR code won't scan",
    fix: "Make sure you haven't already scanned it — eSIM QR codes are single-use. Open the Airalo app and tap 'My eSIMs' to find an alternative installation option (manual details).",
  },
  {
    problem: "Data working but very slow",
    fix: "Check your APN settings. Go to Settings → Cellular → Cellular Data Options → APN and confirm the APN matches the details in the Airalo app. Alternatively, restart your phone.",
  },
  {
    problem: "eSIM shows as active but no internet",
    fix: "Ensure 'Data Roaming' is turned on for your Airalo profile. On iPhone: Settings → Cellular → Airalo plan → enable Data Roaming. On Android: Settings → Network → Mobile Data → Roaming.",
  },
];

export const getStaticProps = () => ({
  // promoLive is decided at build time, so a build after the offer's end leaves the line out.
  props: { updated: pageUpdated(ROUTE), promoLive: isEsimPromoLive("airalo-black-friday-2026") },
});

export default function AiraloJapanReviewPage({ updated, promoLive }: { updated: PageUpdated; promoLive: boolean }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta
          name="description"
          content={DESCRIPTION}
        />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim/airalo-japan-review" />
        {hreflangLinks("/guides/esim/airalo-japan-review")}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim/airalo-japan-review" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: answerFaq.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("airalo", "/guides/esim/airalo-japan-review", "Airalo Japan eSIM", "Data-only Japan eSIM with fixed and unlimited plans, installed from Airalo's app."),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: "/guides/esim/airalo-japan-review",
              headline: TITLE,
              updated,
            }),
          }}
        />
      </Head>

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides/esim" className={styles.breadLink}>eSIM</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Airalo Japan eSIM Review</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Prices checked {pricesCheckedAt}
          </p>
          <h1 className={styles.heroTitle}>
            Is Airalo Good in Japan? 2026 Review
          </h1>
          <p className={styles.heroSubtitle}>
            Airalo&apos;s Japan plans and prices, the networks it uses, how it compares with Klook eSIM, Simbye and
            Sakura Mobile, and how to install it before you fly.
          </p>
          <div className={styles.heroBadges}>
            {["Prices checked daily", "Independently Reviewed", "Data-Only eSIM"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* The answer, before anything else (tasks jtk-20261123-03, jtk-20261215-R03: "Is Airalo good for Japan?") */}
        <p className={styles.bodyText}>
          <strong>Yes, Airalo is good in Japan if you use about 1–3 GB a day.</strong> Its Japan eSIM (Moshi Moshi)
          runs on <strong>SoftBank 5G</strong> with KDDI and Rakuten as backup networks, and costs from{" "}
          {A_FROM ? `${formatUsd(A_FROM.priceUsd)} for ${A_FROM.name}` : "—"} to {mmUsd(null, 7)} for 7 days of unlimited
          data at full speed up to 3 GB a day (Airalo&apos;s Japan page, checked {AIRALO_READ_ON}). It has no phone
          number, and it is not the cheapest: Simbye&apos;s list price is lower in {simbyeCheaperRows} of{" "}
          {compareRows.length} same-trip rows on this page — for 7 days with 7 GB, {usd(R7.cells.simbye)} against
          Airalo&apos;s {usd(R7.cells.airalo)}.
        </p>

        {/* Disclosure */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you buy through them, at no extra cost to you.
            This doesn&apos;t affect our review or verdict.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* A31: Airalo's dated Unlimited offer, one line, gone by itself after its end date. */}
        <EsimPromoLine id="airalo-black-friday-2026" live={promoLive} route={ROUTE} />

        {/* R03: the question the searches ask, answered with a fit table (who it suits, in GB a day). */}
        <section className={styles.bodySection} id="is-airalo-good-for-japan">
          <span className={styles.sectionLabel}>Short answer</span>
          <h2 className={styles.sectionTitle}>Is Airalo good for Japan?</h2>
          <p className={styles.bodyText}>{FAQ_GOOD.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Your trip</th>
                    <th>Airalo?</th>
                    <th>Why</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>Verdict</strong>
                    </td>
                    <td colSpan={2}>
                      <strong>
                        Good for 1–3 GB a day on a Japan-only trip; not the cheapest, and not the answer for a phone
                        number or more than 3 GB a day at full speed.
                      </strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Maps, trains, LINE and social media (about 1 GB a day)</td>
                    <td>Yes</td>
                    <td>
                      10 GB for 7 days is {mmUsd(10, 7)}; 20 GB for 15 days {mmUsd(20, 15)}
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Up to 3 GB a day: video calls, photo uploads</td>
                    <td>Yes</td>
                    <td>Unlimited, 7 days {mmUsd(null, 7)}, full speed to 3 GB a day, then slower until the 24-hour reset</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>More than 3 GB a day at full speed</td>
                    <td>Not the best fit</td>
                    <td>
                      Japan Wireless eSIM 5G Unlimited has no daily cutoff on the phone ({usd(U7.cells.jw)} for 7 days, hotspot
                      1 GB a day); Klook eSIM&apos;s unlimited tier keeps full speed to 10 GB a day
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Need a Japanese phone number</td>
                    <td>No</td>
                    <td>
                      Moshi Moshi is data only; Airalo&apos;s Discover+ gives a US +1 number, not a Japanese one (see the{" "}
                      <Link href="/guides/esim/sakura-mobile-review">Sakura Mobile review</Link> for the Japanese-number option)
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Japan plus other Asian countries on one trip</td>
                    <td>Yes, Asialink</td>
                    <td>
                      One eSIM for the whole trip; 7 days unlimited $23.00 against {mmUsd(null, 7)} on Japan-only Moshi Moshi
                      (<a href="#moshi-moshi-vs-asialink">table below</a>)
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Lowest price for the same days and data</td>
                    <td>No</td>
                    <td>
                      Simbye costs less in {simbyeCheaperRows} of {compareRows.length} rows of the{" "}
                      <a href="#airalo-vs-klook-vs-simbye">price table</a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
            Last checked: {LAST_CHECKED}. Airalo:{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            and{" "}
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>{" "}
            (Discover+); Japan Wireless eSIM:{" "}
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>{" "}
            (prices read {JW_ESIM_RECHECKED}); Klook eSIM&apos;s speed rule from its listing data of {klookEsim.specsCheckedAt}.
          </p>
        </section>

        {/* Airalo vs Simbye vs Japan Wireless eSIM vs Klook eSIM, 7 and 14 days (R03) */}
        <section className={styles.comparisonSection} data-placement={PLACEMENT} id="airalo-vs-klook-vs-simbye">
          <span className={styles.sectionLabel}>Price comparison</span>
          <h2 className={styles.sectionTitle}>Is Airalo cheaper than Simbye or Klook eSIM for Japan?</h2>
          <p className={styles.bodyText}>{FAQ_CHEAPER.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Trip</th>
                    {COLS.map((c) => (
                      <th key={c.key}>
                        {c.name}
                        {c.key === "jw" ? <JwCouponNote product="esim" inline /> : null}
                      </th>
                    ))}
                    <th>Klook eSIM</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>Verdict</strong>
                    </td>
                    <td colSpan={COLS.length + 1}>
                      <strong>Cheapest list price: {winnerSummary()}.</strong> Airalo is the pick for its app and
                      in-app top-ups, Japan Wireless eSIM for 5G with no daily cutoff on the phone, and Klook eSIM if
                      your tickets or transfers are already on Klook.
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
                                {cell.codeUsd ? ` (${formatUsd(cell.codeUsd)} with code)` : ""}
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
                      <td>{klookEsim.priceUnknownLabel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
            Last checked: {LAST_CHECKED}. Each cell is that provider&apos;s cheapest plan lasting at least the row&apos;s
            days with at least its data, in USD list prices. Airalo read on{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            and Simbye on{" "}
            <a href="https://simbye.com/products/esim-japan" target="_blank" rel="noopener noreferrer nofollow">
              simbye.com/products/esim-japan
            </a>{" "}
            on {AIRALO_READ_ON}, both equal to the daily price file of the{" "}
            <Link href="/guides/esim/japan-esim-price-tracker">Japan eSIM price tracker</Link> ({pricesCheckedAt}); Japan
            Wireless eSIM on{" "}
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer nofollow">
              japan-wireless.com/esim/choosePlan
            </a>{" "}
            ({JW_ESIM_RECHECKED}). Klook eSIM prices change by date, so open the listing for yours. Sakura Mobile&apos;s
            plans, networks and Japanese-number option are covered in our{" "}
            <Link href="/guides/esim/sakura-mobile-review">Sakura Mobile review</Link>, and the eSIMs travellers argue
            over on Reddit, price-checked, in{" "}
            <Link href="/guides/esim/best-esim-japan-reddit">best eSIM for Japan (Reddit picks)</Link>.
          </p>
          <div className={buyStyles.buttons}>
            <a href={simbyeTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buy} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye ({SIMBYE_DISCOUNT_PERCENT}% off with code) →
            </a>
            <KlookLink
              href={klookEsim.url}
              adPlacement={PLACEMENT}
              className={buyStyles.buy}
              target="_blank"
              rel="sponsored nofollow noopener"
            >
              Check Klook eSIM →
            </KlookLink>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.5rem" }}>
            Code <strong>{SIMBYE_DISCOUNT_CODE}</strong> takes {SIMBYE_DISCOUNT_PERCENT}% off any Simbye eSIM plan; the
            Simbye button applies it for you. Affiliate links.
          </p>
          <div className={buyStyles.buttons} style={{ marginTop: "0.75rem" }}>
            <a
              href={JW_ESIM_PLANS_URL}
              className={buyStyles.buySecondary}
              target="_blank"
              rel={JW_REL}
              data-placement="airalo-review-compare-jw"
            >
              Japan Wireless eSIM: 5G Unlimited →
            </a>
            <a href={airaloTrackedUrl(PLACEMENT, TAG)} className={buyStyles.buySecondary} target="_blank" rel="sponsored nofollow noopener">
              Get Airalo Japan eSIM →
            </a>
          </div>
          <JwCouponNote product="esim" />
        </section>

        {/* R03: which Airalo eSIM to buy — Moshi Moshi (Japan) vs Asialink / Discover (regional, global) */}
        <section className={styles.comparisonSection} id="moshi-moshi-vs-asialink">
          <span className={styles.sectionLabel}>Which Airalo eSIM</span>
          <h2 className={styles.sectionTitle}>Which Airalo eSIM should I buy for Japan: Moshi Moshi or Asialink?</h2>
          <p className={styles.bodyText}>{FAQ_WHICH.a}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Airalo eSIM</th>
                    <th>Where it works</th>
                    <th>Fixed data (USD)</th>
                    <th>Unlimited (USD)</th>
                    <th>Networks in Japan</th>
                    <th>5G</th>
                    <th>Hotspot</th>
                    <th>Phone number</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>Verdict</strong>
                    </td>
                    <td colSpan={7}>
                      <strong>
                        Japan only: Moshi Moshi — 5 GB for 7 days {mmUsd(5, 7)} against $10.00 on Asialink, unlimited 7
                        days {mmUsd(null, 7)} against $23.00.
                      </strong>{" "}
                      Asialink or Discover only when Japan is one stop of a longer trip; Discover+ is the only one with a
                      phone number, and it is a US +1 number.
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
                      <td>Yes, where the phone and network support it</td>
                      <td>{l.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
            Last checked: {LAST_CHECKED}. USD prices as listed on{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            (Moshi Moshi),{" "}
            <a href={AIRALO_ASIA_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/asia-esim
            </a>{" "}
            (Asialink) and{" "}
            <a href={AIRALO_GLOBAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/global-esim
            </a>{" "}
            (Discover, Discover+); hotspot from Airalo&apos;s{" "}
            <a href={AIRALO_HOTSPOT_URL} target="_blank" rel="noopener noreferrer nofollow">
              help centre
            </a>
            . Airalo&apos;s Asia and global pages do not name the Japanese networks those eSIMs use, so this table does
            not either. Selected plan sizes shown; every Moshi Moshi plan is in the price table further down.
          </p>
        </section>

        {/* A29 (27 Nov 2026): the next step right under the answer — this page sent 0 affiliate_click
            in GA4 for 20–26 Nov. Cards per path in lib/next-step.ts. */}
        <NextStepCards />

        {/* Pay before you land (task jtk-20261123-03): directly under the comparison and its buttons. */}
        <div id="pay-before-you-land" data-placement="pay-before-you-land">
          <KlookTripPrep
            label="Pay before you land"
            heading="What Else Can You Pay for Before You Land?"
            intro="The eSIM is not the only thing you can settle at home. The airport ride and the first days of Tokyo subway rides are bookable on Klook before you fly; pick the line for the airport you land at:"
            items={airaloReviewPayBeforeLand}
            headingLevel={3}
          />
        </div>

        <EsimPageAnswer route={ROUTE} />

        {/* Quick Verdict */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Verdict</span>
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
                <p className={styles.verdictStatLabel}>Best For</p>
                <p className={styles.verdictStatValue}>Short trips, first-time eSIM users</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Price From</p>
                <p className={styles.verdictStatValue}>{FROM}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Network</p>
                <p className={styles.verdictStatValue}>{getProvider("airalo").network}</p>
              </div>
            </div>
            <a href="https://airalo.pxf.io/c/7213504/1268485/15608" className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
              Get Airalo Japan eSIM →
            </a>
          </div>
        </div>

        <EsimCtaTop />

        {/* What is Airalo */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What is Airalo?</h2>
          <p className={styles.bodyText}>
            Airalo is an eSIM store covering 200+ locations, and its own site says over 30 million people have
            chosen it. It does not run a network of its own: its Japan eSIM uses SoftBank as the primary network,
            with KDDI and Rakuten in the full network list (Airalo&apos;s Japan page, checked {AIRALO_READ_ON}), and
            it sells data-only plans through its app and website.
          </p>
          <p className={styles.bodyText}>
            For Japan, Airalo sells plans under the &ldquo;Moshi Moshi&rdquo; name. Plans range from {FROM}{" "}
            up to 20 GB, plus unlimited plans (7 days: {UNLIMITED}); prices below were checked on {pricesCheckedAt}.
            All plans are data-only — there are no voice calls or SMS included.
          </p>
          <p className={styles.bodyText}>
            Holafly, the other big unlimited brand, sells unlimited data only, on KDDI (au) and SoftBank with 1 GB of
            hotspot data per day; its price per day and network are in the{" "}
            <Link href="/guides/esim/holafly-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>Holafly Japan review</Link>.
            Whether Airalo is good in Japan according to Reddit, priced against Saily, Ubigi and Simbye for 7 days, is in the{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" style={{ color: "var(--accent)", fontWeight: 600 }}>best eSIM for Japan Reddit</Link> summary.
          </p>
          <p className={styles.bodyText}>
            The key appeal is simplicity: buy and install before you fly, and the plan starts when the eSIM first
            connects to a network in Japan. There is nothing to collect at the airport.
          </p>
        </section>

        {/* Plans table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>How much is Airalo for Japan?</h2>
          <p className={styles.bodyText}>{answerFaq[3].a}</p>
          <ProviderPlanTable providerId="airalo" />
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem" }}>
            Last checked: {LAST_CHECKED} on{" "}
            <a href={AIRALO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer nofollow">
              airalo.com/japan-esim
            </a>{" "}
            (USD). Every Airalo price on this page for the same days and data is also in the{" "}
            <Link href="/guides/esim/japan-esim-price-tracker">Japan eSIM price tracker</Link>.
          </p>
        </section>

        {/* Pros & Cons */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>Assessment</span>
          <h2 className={styles.sectionTitle}>Pros &amp; Cons</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>Pros</p>
              <ul className={styles.pickList}>
                {pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>Cons</p>
              <ul className={styles.pickList}>
                {cons.map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Who is it for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Fit</span>
          <h2 className={styles.sectionTitle}>Who Is Airalo Best For?</h2>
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

        {/* Setup steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Setup guide</span>
          <h2 className={styles.sectionTitle}>How do I install Airalo before landing?</h2>
          <p className={styles.bodyText}>{answerFaq[4].a}</p>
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
            Installing a provider&apos;s QR code instead of the app, or using an Android phone? The guide to{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              how to set up an eSIM for Japan on iPhone and Android
            </Link>{" "}
            has the Settings paths for both and what to switch on when you land.
          </p>
        </section>

        {/* Verdict */}
        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>Bottom line</span>
          <h2 className={styles.sectionTitle}>Verdict</h2>
          <p className={styles.verdictText}>
            Airalo Japan suits travellers who want a well-known app, SoftBank as the primary network and top-ups
            from the same eSIM, for a trip of a few days to a month.
          </p>
          <p className={styles.verdictText}>
            On price alone it is not the cheapest: Simbye costs less in {simbyeCheaperRows} of {compareRows.length}{" "}
            same-trip rows in the comparison at the top of this page. All plans are data-only, so calls go through
            WhatsApp or LINE.
          </p>
          <p className={styles.verdictText}>
            For the lowest price, compare Simbye; if you are booking transfers or tickets on Klook anyway, Klook
            eSIM keeps it in one checkout.
          </p>
          <a href="https://airalo.pxf.io/c/7213504/1268485/15608" className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            Get Airalo Japan eSIM →
          </a>
        </section>

        {/* Troubleshooting. Its old H2 "Does Airalo work in Japan?" was folded into "Is Airalo good for
            Japan?" at the top (task jtk-20261215-R03), so the two do not answer the same question twice. */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>Troubleshooting</span>
          <h2 className={styles.sectionTitle}>Airalo not working in Japan? Quick fixes</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Most problems after landing are a setting on the phone rather than the network. Below: which network the
            eSIM uses, and the quickest fixes for the issues travellers run into.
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
                    <th>Problem</th>
                    <th>Fix</th>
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
            Comparing on price alone? The{" "}
            <Link href="/guides/esim/simbye-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Simbye Japan eSIM review
            </Link>{" "}
            covers the lowest list prices compared here, and{" "}
            <Link href="/guides/esim/japan-esim-10-days" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM for 10 days
            </Link>{" "}
            shows which Airalo plan lasts a ten-day trip and how many GB it needs. Airalo&apos;s price on any day, beside
            every other provider and the date each price was read, is in the{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM prices today tracker
            </Link>
            .
          </p>
        </section>

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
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
        </section>

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/esim/best-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                  <line x1="9" y1="16" x2="13" y2="16" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan 2026: Top 4 Picks Compared</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <div className={styles.relatedCardSoon}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <path d="M15 2v4a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>eSIM vs SIM Card for Japan: Which Should You Get?</p>
                <span className={styles.relatedSoon}>Coming soon</span>
              </div>
            </div>
            <Link href="/guides/esim/airalo-vs-holafly-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <path d="M15 2v4a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Airalo vs Holafly for Japan (2026): Which Should You Choose?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Compare all Japan eSIM options</h2>
            <p className={styles.ctaBannerDesc}>
              See how Airalo stacks up against Holafly, eSIM Go, and Sakura Mobile on price,
              coverage, and features.
            </p>
            <Link href="/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              View Full eSIM Comparison →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
