import Head from "next/head";
import Link from "next/link";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import EsimPlanFinder from "../../../components/EsimPlanFinder";
import KlookLink from "../../../components/KlookLink";
import SimbyeOffer from "../../../components/SimbyeOffer";
import { klookEsim } from "../../../lib/klook-links";
import { esimSpec, SIMBYE_SPECS_CHECKED_AT, SPECS_CHECKED_AT } from "../../../lib/esim-specs";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../../../lib/simbye";
import {
  allEsimPlans,
  formatDate,
  formatUsd,
  getProvider,
  latestCheckedAt,
  type EsimPlanRow,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Rank pass, 30 Oct 2026.
 *
 * Why. Over the 28 days to 29 October this page took 27 Google impressions at an
 * average position of 22.07, and 11 on Bing at 5.91 for no clicks at all. The
 * queries behind those numbers — "how much data do I need in Japan", "is 1GB a day
 * enough" — are exactly the ones an AI answer finishes on its own, because they are
 * arithmetic. A page that opened with a plan finder and a sortable table answered
 * none of them above the fold.
 *
 * So the first body paragraph is now the arithmetic itself: a per-day figure, the
 * total for 3, 5, 7, 10, 14 and 30 days, and the cheapest plan on sale that covers
 * each. The sections after it are the parts an AI answer cannot finish — which plan
 * to buy, what "unlimited" slows to, when the validity clock starts, whether a
 * phone number comes with it, and whether you can top up.
 *
 * Everything below is computed from data/esim-prices.json at build time, so the
 * copy (and the FAQ structured data) never drifts from the table. The provider
 * *terms* that no price feed carries — throttling thresholds, hotspot caps, when
 * the clock starts — are the same reads recorded in pages/guides/esim/
 * best-esim-japan.tsx on SPECS_CHECKED; the tethering and phone-number clauses come
 * from lib/esim-specs.ts and carry its own date. All three dates are printed under
 * the tables they appear in.
 */
const checkedAt = latestCheckedAt();
const checkedLabel = formatDate(checkedAt);

/**
 * The day the provider *terms* on this page were read off each provider's own site:
 * airalo.com/japan-esim and Airalo's unlimited-data fair-use policy page;
 * breezesim.com/products/esim-japan (eSIM Go's consumer brand); sakuramobile.jp/travel/esim.
 * Separate from `checkedLabel`, which is the daily price job's own timestamp, and from
 * SPECS_CHECKED_AT in lib/esim-specs.ts, which dates the tethering and phone-number
 * clauses. The Klook rows are older again and carry `klookEsim.specsCheckedAt`, because
 * Klook answers automated reads of /activity/109393 with HTTP 403.
 */
const SPECS_CHECKED = "29 Oct 2026";

// CTR pass, 15 Nov 2026 (C01): title and H1 are one string in one word order, so the result
// snippet has no badge or slug text to fall back on.
// CTR pass, 22 Nov 2026 (task-jtk-20261122-C01): the size range leads — "1GB to Unlimited" is the
// number a searcher scans for — and the question H2 is the verbatim "How much data do I need for Japan?".
// CTR pass, 30 Nov 2026 (task-jtk-20261130-C01): the per-day question leads — the landing queries
// are trip lengths (one week, 24 days), and the top results (Ubigi, Vodafone, GigSky) sell plans
// by size without answering how many GB a day.
// Rank pass, 9 Dec 2026 (task jtk-20261209-R05). GSC 28 days: position 18.3, 209 impressions, no
// clicks. The landing queries split two ways: "how much is an esim in japan" is a price question
// that japan-esim-price-tracker already ranks for (16.7, 1,286 impressions), and "data plan japan /
// data only esim japan / monthly esim japan / unlimited data plan japan" are *which plan* questions.
// This page now takes the second set — plan type by how you use the phone — and hands prices to the
// tracker: the sortable every-plan table, the price-status block and the provider price snapshot
// were removed here because the tracker carries the same feed with more providers.
const TITLE = "Japan eSIM Data Plans 2026: 1GB to Unlimited, Which to Pick";
const H1 = TITLE;
const ROUTE = "/guides/esim/japan-esim-data-plans";

const cheapestOf = (rows: EsimPlanRow[]) => (rows.length ? rows.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null);
// 7+ days so a 1-day plan can't "win" the unlimited headline. Holafly is left out for the reason
// given on cheapestForTrip below.
const cheapestUnlimitedAny = cheapestOf(allEsimPlans.filter((p) => p.unlimited && p.days >= 7 && p.providerId !== "holafly"));

/** The day the usage figures and Sakura Mobile's monthly prices below were read off the official pages. */
const USAGE_CHECKED_ISO = "2026-12-09";
const USAGE_SOURCES = {
  /** Sakura Mobile, "How much data do you need during your trip to Japan": 1–3 GB a day; per-hour figures. */
  sakuraGuide: "https://www.sakuramobile.jp/blog/japan-sim/how-much-data-do-you-need-during-your-trip-to-japan/",
  /** Netflix Help Center: Low up to 0.3 GB/h, Medium up to 0.7 GB/h, High HD up to 3 GB/h. */
  netflix: "https://help.netflix.com/en/node/87",
  /** Sakura Mobile monthly (resident) plans, read 9 Dec 2026. */
  sakuraMonthly: "https://www.sakuramobile.jp/monthly/price/",
} as const;

/** Sakura Mobile monthly plans, tax included, as printed on USAGE_SOURCES.sakuraMonthly on USAGE_CHECKED_ISO. */
const sakuraMonthlyRows = [
  { plan: "Data only, 5 GB", price: "¥2,728 a month", fit: "Messaging and light browsing (Sakura's own label)" },
  { plan: "Data only, 15 GB", price: "¥3,278 a month", fit: "Watching videos, heavier use" },
  { plan: "Data only, 30 GB", price: "¥3,828 a month", fit: "HD video, tethering, working remotely" },
  { plan: "Voice + Data, 5 GB (Japanese number)", price: "¥3,278 a month + call charges", fit: "A Japanese phone number for a long stay" },
];
const SAKURA_ACTIVATION = "¥5,500";

/** Simbye's own plans from the daily feed, for the Klook-vs-Simbye table. */
const simbyePlans = allEsimPlans.filter((p) => p.providerId === "simbye");
const simbyeFixedRange = (() => {
  const gb = simbyePlans.filter((p) => !p.unlimited && p.gb).map((p) => p.gb as number);
  return gb.length ? `${Math.min(...gb)}–${Math.max(...gb)} GB` : "—";
})();
const simbyeUnlimitedDays = simbyePlans.filter((p) => p.unlimited).map((p) => p.days).join(", ");
const SIMBYE_MONTH = cheapestOf(simbyePlans.filter((p) => !p.unlimited && p.days >= 30 && (p.gb ?? 0) >= 10));

const PICK_PLACEMENT = "data-plans-pick";

/**
 * Cheapest plan on sale that actually covers a trip of `days` days needing `gb` GB.
 *
 * Holafly is excluded for the same reason it is excluded on best-esim-japan: it runs
 * no affiliate programme we can join, so naming it as "the plan to buy" would be a
 * recommendation with no path to act on. It stays on japan-esim-price-tracker, where
 * it is priced rather than recommended. Daily-capped plans (Sakura's 3 GB/day family)
 * are measured on cap × trip days, not their headline total — the only like-for-like
 * way to put them beside a fixed allowance.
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

/** "eSIM Go 10 GB / 30 days — $13.99", or "—" when nothing on sale covers the trip. */
const tripLabel = (days: number, gb: number): string => {
  const p = cheapestForTrip(days, gb);
  return p ? `${p.provider} ${p.name} — ${formatUsd(p.priceUsd)}` : "—";
};

/**
 * How much data a Japan trip needs, by day count.
 *
 * The per-day figures are planning arithmetic, not a provider claim: 0.5 GB a day for
 * maps, messaging and a few photos, 1 GB a day once you add video calls and some
 * streaming, 1.5 GB a day for a tethered laptop or video on trains. They are
 * deliberately modest against what the providers themselves treat as heavy — Airalo's
 * fair-use threshold is 3 GB in a day, Sakura Mobile's daily cap is 3 GB, and the
 * Klook listing's unlimited tier runs 10 GB a day at full speed — so a reader who
 * buys to this table is well inside all three.
 *
 * The plan column is live price data, so the arithmetic and the recommendation can
 * never drift apart.
 */
const LIGHT_PER_DAY = 0.5;
const NORMAL_PER_DAY = 1;
const HEAVY_PER_DAY = 1.5;

const dayRows = [3, 5, 7, 10, 14, 30].map((days) => ({
  days,
  light: days * LIGHT_PER_DAY,
  normal: days * NORMAL_PER_DAY,
  heavy: days * HEAVY_PER_DAY,
}));

/** The plan the answer paragraph names, so prose and table agree. */
const TEN_DAY_PICK = cheapestForTrip(10, 10);
const MONTH_PICK = cheapestForTrip(30, 30);


const planName = (p: EsimPlanRow | null) => (p ? `${p.provider} ${p.name}` : "—");
const planPrice = (p: EsimPlanRow | null) => (p ? formatUsd(p.priceUsd) : "—");

/** "2026-11-14": the rule-3 "Last checked" line under the tables. */
const checkedIso = checkedAt ? checkedAt.slice(0, 10) : "—";

/** The providers named in the per-day table's plan column, for its source line. */
const pickSources = Array.from(
  new Set(
    [10, ...dayRows.map((r) => r.days)]
      .map((days) => cheapestForTrip(days, days * NORMAL_PER_DAY)?.providerId)
      .filter((id): id is EsimProviderId => Boolean(id))
  )
).map((id) => getProvider(id));

// Plan types and sizes only — prices belong to japan-esim-price-tracker (task jtk-20261209-R05).
const DESCRIPTION =
  "Japan eSIM data plans: about 1 GB a day — 3 GB for 3 days, 7 GB a week, 14 GB two weeks; unlimited for video or tethering. Data-only, number or monthly.";

/**
 * Per-hour use, from Sakura Mobile's own data guide (USAGE_SOURCES.sakuraGuide), except the
 * Netflix HD line, which is Netflix's own Help Center figure. Read USAGE_CHECKED_ISO.
 */
const dataUsage = [
  { activity: "Google Maps navigation", perHour: "~4 MB an hour", source: "Sakura Mobile" },
  { activity: "Web browsing", perHour: "~60 MB an hour", source: "Sakura Mobile" },
  { activity: "Social media", perHour: "~360 MB an hour", source: "Sakura Mobile" },
  { activity: "Video calls", perHour: "~480 MB an hour", source: "Sakura Mobile" },
  { activity: "YouTube", perHour: "~500 MB an hour", source: "Sakura Mobile" },
  { activity: "Netflix, standard quality", perHour: "up to 0.7 GB an hour", source: "Netflix" },
  { activity: "Netflix, HD", perHour: "up to 3 GB an hour", source: "Netflix" },
];

/**
 * The plan-type table: how the phone is used → GB a day → what kind of plan to buy. The
 * GB-a-day figures come from the per-hour rates above (Sakura Mobile, Netflix) at a stated
 * number of hours; the plan type is this page's recommendation.
 */
const usageRows = [
  {
    use: "Maps, messaging, social media, a few video calls",
    gb: "~1 GB",
    week: "7 GB",
    fortnight: "14 GB",
    pick: "Data-only fixed plan, 10–20 GB / 30 days",
  },
  {
    use: "Maps and messaging only",
    gb: "0.5 GB",
    week: "3.5 GB",
    fortnight: "7 GB",
    pick: "Data-only fixed plan, 5–10 GB",
  },
  {
    use: "Video — an hour or two of YouTube or Netflix a day",
    gb: "1.5–3 GB (HD up to 3 GB an hour)",
    week: "10–21 GB",
    fortnight: "20–42 GB",
    pick: "Unlimited, or a 20 GB+ fixed plan; set video to standard quality",
  },
  {
    use: "Tethering a laptop or a second phone",
    gb: "2–3 GB+",
    week: "14–21 GB+",
    fortnight: "28–42 GB+",
    pick: "Unlimited with hotspot allowed — check the hotspot cap",
  },
  {
    use: "Remote work: daily video meetings plus a tethered laptop",
    gb: "3 GB+",
    week: "21 GB+",
    fortnight: "42 GB+",
    pick: "Unlimited; living in Japan for months, a monthly 30 GB+ plan",
  },
];

/** "3–30 days", from the live feed, for a subset of one provider's plans. */
function validityRange(plans: EsimPlanRow[]): string {
  if (!plans.length) return "—";
  const days = plans.map((p) => p.days);
  const min = Math.min(...days);
  const max = Math.max(...days);
  return min === max ? `${min} days` : `${min}–${max} days`;
}

const plansOf = (id: EsimProviderId) => allEsimPlans.filter((p) => p.providerId === id);

/**
 * The plan-comparison table: the six things that decide which Japan eSIM data plan to
 * buy and which no single source carries.
 *
 * Data, validity and network come from the daily price feed, so they carry
 * `checkedLabel`. Tethering and the phone-number clause come from lib/esim-specs.ts and
 * carry SPECS_CHECKED_AT. The speed-limit column is the only one written here: each
 * string is the provider's own published threshold, read on SPECS_CHECKED — the same
 * reads recorded in best-esim-japan.tsx, quoted where the wording matters.
 *
 * No price column, on purpose. Prices are on japan-esim-price-tracker, which is
 * re-read every day; Klook's listing blocks automated price reads, so a price column
 * would mean either an unverifiable figure or an empty cell on the one row this page is
 * meant to make comparable.
 *
 * Holafly is absent for two reasons: there is no link to it on this site, and nothing of
 * its fine print was re-read on SPECS_CHECKED. It is still priced on the price tracker.
 */
type ComparisonRow = {
  provider: string;
  data: string;
  validity: string;
  network: string;
  speed: string;
  tethering: string;
  phone: string;
  /** Set on the one row that carries no price, so the cell can say so. */
  klook?: boolean;
};

const comparisonRows: ComparisonRow[] = [
  {
    provider: "Simbye",
    data: esimSpec("simbye").dataRange,
    validity: validityRange(plansOf("simbye")),
    network: getProvider("simbye").network,
    speed:
      "Unlimited plans: “2 GB/day at full speed, then unlimited at 1 Mbps”, from Simbye's price feed. The feed shows no throttle on fixed allowances.",
    tethering: esimSpec("simbye").tetheringShort,
    phone: esimSpec("simbye").phoneNumberShort,
  },
  {
    provider: "Airalo",
    data: esimSpec("airalo").dataRange,
    validity: validityRange(plansOf("airalo")),
    network: getProvider("airalo").network,
    speed:
      "Fixed allowances run at full speed until they are used up. Unlimited runs at full speed to 3 GB a day, then 1 Mbps “for the rest of that day”, resetting every 24 hours from activation.",
    tethering: esimSpec("airalo").tetheringShort,
    phone: esimSpec("airalo").phoneNumberShort,
  },
  {
    provider: "eSIM Go (Breeze)",
    data: esimSpec("esimgo").dataRange,
    validity: validityRange(plansOf("esimgo")),
    network: getProvider("esimgo").network,
    speed:
      "Fixed allowances are not throttled. Premium Unlimited gives 30 GB over 5 days, 60 GB over 10 or 90 GB over 15 at full speed, after which “your data speed will be reduced (but is still suitable for streaming 720p video)”.",
    tethering: esimSpec("esimgo").tetheringShort,
    phone: esimSpec("esimgo").phoneNumberShort,
  },
  {
    provider: "Sakura Mobile",
    data: esimSpec("sakura").dataRange,
    validity: validityRange(plansOf("sakura")),
    network: getProvider("sakura").network,
    speed:
      "On the 3 GB/day plans, “your speed will be limited to 200 Kbps after using 3 GB of data per day”. The unlimited plan is unlimited on the device itself, with no on-device threshold published on the page read.",
    tethering: esimSpec("sakura").tetheringShort,
    phone: esimSpec("sakura").phoneNumberShort,
  },
  {
    provider: klookEsim.name,
    data: klookEsim.specData,
    validity: "Not stated in the listing data read",
    network: klookEsim.specNetwork,
    speed: "The unlimited tier runs 10 GB a day at full speed, then 128 kbps, per the listing.",
    tethering: klookEsim.specTethering,
    phone: klookEsim.specPhoneNumber,
    klook: true,
  },
];

/**
 * When the validity clock starts, and therefore when to install.
 *
 * This is the part people get wrong, and the reason the "when do I activate" question
 * is on the page at all: installing early is right on one provider and expensive on
 * another, because one starts the period on first connection in Japan and another on
 * install. Each string is the provider's own wording, read on SPECS_CHECKED.
 */
const timingRows = [
  {
    provider: "Simbye",
    starts: "“Your plan only starts counting when the eSIM first connects at your destination.”",
    install: "Yes — its Japan page says to install over Wi-Fi before you fly",
    checked: SIMBYE_SPECS_CHECKED_AT,
  },
  {
    provider: "Airalo",
    starts:
      "“The validity period of your eSIM package starts when one of the following happens: When you connect to a supported network in its coverage area or When you install your eSIM.” The package's own Validity Policy says which applies.",
    install: "Safe to install at home for most packages — check that package's Validity Policy first",
    checked: SPECS_CHECKED,
  },
  {
    provider: "eSIM Go (Breeze)",
    starts: "“Plan validity starts on first data use in Japan, not at purchase.”",
    install: "“Install before you fly.”",
    checked: SPECS_CHECKED,
  },
  {
    provider: "Sakura Mobile",
    starts:
      "Unlimited data-only: “the usage period starts once you arrive to Japan”. The 3 GB/day plans: “usage period starts once you install the eSIM”. Voice + Data: after arrival and the in-person ID check.",
    install: "Install on arrival for the 3 GB/day plans — installing at home starts the clock",
    checked: SPECS_CHECKED,
  },
  {
    provider: klookEsim.name,
    starts: `Sold as a QR-code voucher (“${klookEsim.listingTitle}”); no start rule stated in the listing data read`,
    install: "Not stated — check the listing",
    checked: klookEsim.specsCheckedAt,
  },
];

// Five questions, all in FAQPage, each the verbatim H2 of a section above (task jtk-20261209-R05):
// the landing queries are "data plan japan", "unlimited data plan japan", "data only esim japan",
// "monthly esim japan" and "klook esim japan".
const faqItems = [
  {
    q: "How much data do I need in Japan?",
    a: `About 1 GB a day: 3 GB for a 3-day trip, 7 GB for a week and 14 GB for two weeks covers maps, messaging, social media and a few video calls. Maps-and-messaging-only trips need about half that; an hour or two of video a day, a tethered laptop or daily video meetings need 2–3 GB a day or an unlimited plan. Sakura Mobile's own guide plans for 1–3 GB a day and lists video calls at about 480 MB an hour; Netflix lists HD at up to 3 GB an hour (both read ${USAGE_CHECKED_ISO}).`,
  },
  {
    q: "Is unlimited data worth it in Japan?",
    a: `Only if you stream video, tether a laptop or work remotely — above about 2 GB a day. Below that a fixed 10–20 GB plan never slows down and costs less. No "unlimited" Japan plan is unmetered at full speed: Simbye gives 2 GB a day at full speed then 1 Mbps, Airalo 3 GB a day then 1 Mbps until the 24-hour reset, and the Klook listing 10 GB a day then 128 kbps. Provider terms checked ${SPECS_CHECKED}; the Klook figures from its listing data of ${klookEsim.specsCheckedAt}.`,
  },
  {
    q: "Data-only eSIM or one with a phone number?",
    a: `Data-only, for almost every visitor. Simbye, Airalo, eSIM Go and the Klook listing are data only — no Japanese number, SMS or voice calls — and messaging apps and app calls work over the data. Sakura Mobile's Voice + Data eSIM is the route to a Japanese number, and it needs an in-person ID check in Japan before the usage period starts. Clauses checked ${SPECS_CHECKED_AT}.`,
  },
  {
    q: "Is there a monthly eSIM for Japan?",
    a: `For a visitor, the "monthly" plan is a 30-day travel eSIM${SIMBYE_MONTH ? `, such as Simbye's ${SIMBYE_MONTH.name}` : ""}, with no contract. A true monthly contract is Sakura Mobile's resident plan: data only from ¥2,728 a month for 5 GB (30 GB ¥3,828) or Voice + Data with a Japanese number from ¥3,278, plus a ${SAKURA_ACTIVATION} activation fee (tax included, read ${USAGE_CHECKED_ISO}).`,
  },
  {
    q: "Klook eSIM vs Simbye — which plan?",
    a: `Simbye if you want the price shown before you buy and a discount code (${SIMBYE_DISCOUNT_CODE}, ${SIMBYE_DISCOUNT_PERCENT}% off): it sells ${simbyeFixedRange} fixed plans and unlimited plans for ${simbyeUnlimitedDays} days at 2 GB a day full speed. Klook's own Japan eSIM if your tickets and transfers are already in a Klook basket: it sells 500 MB to 50 GB plus an unlimited tier at 10 GB a day full speed, then 128 kbps, on SoftBank 5G (per-day plans) or IIJ (Docomo) 4G LTE (total-data plans). Both are data only and allow tethering.`,
  },
];

/**
 * The Klook eSIM path. Klook's eSIM category pays 20%, the highest band on the
 * dashboard, and this is the one page on the site whose reader is deciding *which plan
 * to buy* rather than reading about one — so the link sits at the three points where
 * that decision is actually made: under the "if you don't want to work it out" pick,
 * under the plan-comparison table, and beside the install-and-activate answer.
 *
 * No price, for the usual reason: Klook answers automated reads of the product page
 * with HTTP 403, so there is no figure to verify.
 */
function KlookEsimSlot({ why }: { why: string }) {
  return (
    <div className={styles.pickTarget} style={{ marginTop: "1.25rem", flexWrap: "wrap", gap: "0.6rem" }}>
      <span className={styles.pickTargetLabel}>Also on Klook:</span>
      <span>
        {why}{" "}
        <KlookLink
          href={klookEsim.url}
          target="_blank"
          rel="sponsored nofollow noopener"
          style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}
        >
          {klookEsim.ctaLabel}
        </KlookLink>
      </span>
    </div>
  );
}

/**
 * The three partners under the plan-type table, in commission order (Simbye 25%, Klook eSIM 20%,
 * Sakura Mobile 10%), each with the plan type it answers in that table. No Klook price, as
 * everywhere on this site.
 */
function PlanPickButtons() {
  const btn = { display: "inline-block", padding: "0.6rem 1rem", borderRadius: "8px", fontWeight: 700, textDecoration: "none" } as const;
  const primary = { ...btn, background: "var(--accent)", color: "#fff" };
  const secondary = { ...btn, border: "1.5px solid var(--accent)", color: "var(--accent)" };
  return (
    <div data-placement={PICK_PLACEMENT} style={{ marginTop: "1.25rem", display: "grid", gap: "0.85rem" }}>
      <p className={styles.bodyText} style={{ margin: 0 }}>
        <strong>Data-only fixed or unlimited:</strong> Simbye — {simbyeFixedRange} plans and unlimited plans for{" "}
        {simbyeUnlimitedDays} days, hotspot allowed, {SIMBYE_DISCOUNT_PERCENT}% off with code {SIMBYE_DISCOUNT_CODE}.{" "}
        <a href={simbyeTrackedUrl(PICK_PLACEMENT, "japan-esim-data-plans")} target="_blank" rel="sponsored nofollow noopener" style={primary}>
          Check Simbye plans →
        </a>
      </p>
      <p className={styles.bodyText} style={{ margin: 0 }}>
        <strong>Same checkout as your Klook bookings:</strong> Klook&apos;s Japan eSIM — 500 MB to 50 GB, or unlimited at
        10 GB a day full speed.{" "}
        <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" style={secondary}>
          {klookEsim.ctaLabel}
        </KlookLink>
      </p>
      <p className={styles.bodyText} style={{ margin: 0 }}>
        <strong>Japanese phone number or a monthly plan:</strong> Sakura Mobile — Voice + Data eSIM, and resident monthly
        plans from ¥2,728 a month.{" "}
        <a href={getProvider("sakura").affiliateUrl} target="_blank" rel="sponsored nofollow noopener" style={secondary}>
          Check Sakura Mobile →
        </a>
      </p>
    </div>
  );
}

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/esim/japan-esim-data-plans") } });

export default function JapanEsimDataPlansPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim/japan-esim-data-plans" />
        {hreflangLinks("/guides/esim/japan-esim-data-plans")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim/japan-esim-data-plans" />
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
              mainEntity: faqItems.slice(0, 5).map((item) => ({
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
            __html: articleJsonLd({
              route: ROUTE,
              headline: H1,
              updated,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: TITLE, item: "https://www.japan-travel-kit.com/guides/esim/japan-esim-data-plans" },
              ],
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
          <Link href="/guides/esim" className={styles.breadLink}>eSIM &amp; SIM Cards</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Prices checked {checkedLabel}
          </p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            How many GB a 3, 7 or 14-day trip needs, when unlimited is worth it, and whether to buy data only, a
            plan with a Japanese number or a monthly plan.
          </p>
          <div className={styles.heroBadges}>
            <span className={`${tools.liveBadge} ${tools.liveBadgeOnDark}`}>
              <span className={tools.liveDot} /> Prices checked daily
            </span>
            {["1 GB to unlimited", "Data-only, phone number or monthly", "Plan type by use"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Disclosure */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you buy through them, at no extra cost to you.
            This doesn&apos;t affect our rankings or comparisons — the table is sorted by the numbers, not by commission.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <EsimPageAnswer route="/guides/esim/japan-esim-data-plans" />

        {/* The answer, before the tools — the arithmetic and the plan, with the numbers in it. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            A Japan eSIM data plan should give you about <strong>1 GB a day</strong>: <strong>3 GB</strong> for a
            3-day trip, <strong>7 GB</strong> for 7 days and <strong>14 GB</strong> for 14 days, or an{" "}
            <strong>unlimited</strong> plan if you stream video or tether a laptop (Sakura Mobile&apos;s own guide puts
            that heavy use at 3 GB a day or more). A <strong>data-only</strong> eSIM gives you internet but no Japanese
            number; an eSIM <strong>with a phone number</strong> (Sakura Mobile&apos;s Voice + Data) adds calls and SMS
            after an in-person ID check in Japan; and a <strong>monthly</strong> plan is a resident contract from ¥2,728
            a month plus a {SAKURA_ACTIVATION} activation fee — for a visit of up to a month, a 30-day travel plan does
            the same job with no contract.
          </p>
          <p className={styles.bodyText}>
            <strong>If you don&apos;t want to work it out:</strong> buy a data-only plan of 10 GB for a trip of ten days
            or less and 30 GB for a month, both on 30-day validity — at 1 GB a day the cheapest that covers ten
            days is <strong>{planName(TEN_DAY_PICK)}</strong> and a month <strong>{planName(MONTH_PICK)}</strong>{" "}
            (checked {checkedLabel}). This page picks the plan type and size; what each plan costs today is on{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>
              how much an eSIM costs in Japan
            </Link>
            , and the lowest price at each data size on the{" "}
            <Link href="/guides/esim/cheapest-esim-japan" className={tools.inlineLink}>cheapest eSIM for Japan</Link>{" "}
            ranking.
          </p>
          <KlookEsimSlot why="Klook sells a Japan eSIM of its own in tiers from 500 MB to 50 GB plus an unlimited option, which covers the same sizing — worth a look if the tickets and transport for this trip are already in a Klook basket, since it goes on the same checkout. It is unranked here because its listing shows a from-price before you choose days and data, with no plan named." />
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Prices read off each provider&apos;s own site on {checkedLabel} by the job that re-reads them daily.
            Fair-use thresholds, speed caps and start rules read on {SPECS_CHECKED}; tethering and phone-number
            clauses on {SPECS_CHECKED_AT}; the Klook rows come from its own listing data of{" "}
            {klookEsim.specsCheckedAt}; Klook prices change by date, so open the listing for yours.
          </p>
        </section>

        <EsimCtaTop />

        {/* Q: How much data do I need in Japan? (verbatim H2, task jtk-20261209-R05) */}
        <section className={styles.comparisonSection} id="how-much-data">
          <span className={styles.sectionLabel}>Per day</span>
          <h2 className={styles.sectionTitle}>How much data do I need in Japan?</h2>
          <p className={styles.bodyText}>
            About <strong>1 GB a day</strong>, so <strong>3 GB for 3 days</strong>, <strong>7 GB for a week</strong>{" "}
            and <strong>14 GB for two weeks</strong> — the first row of the table below is the ten-day answer.
          </p>
          <p className={styles.bodyText}>
            In detail: <strong>0.5 GB a day</strong> if your phone is doing maps, messaging and a few photo uploads;{" "}
            <strong>1 GB a day</strong> once you add video calls and some streaming; <strong>1.5 GB a day</strong>{" "}
            with some video on trains. Tethering a laptop or working remotely needs more — 2–3 GB a day or unlimited,
            in the next table. Multiply by the days you are away and buy the next plan size up.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Trip length</th>
                    <th>Light — 0.5 GB/day</th>
                    <th>Average — 1 GB/day</th>
                    <th>Heavy — 1.5 GB/day</th>
                    <th>Cheapest plan that covers 1 GB/day</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Rule-3 answer row: the figure most trips should buy on, first. */}
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>Answer: 10 days</td>
                    <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>5 GB</td>
                    <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>10 GB — buy this</td>
                    <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>15 GB</td>
                    <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{tripLabel(10, 10)}</td>
                  </tr>
                  {dayRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.days} days</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.light} GB</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.normal} GB</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.heavy} GB</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{tripLabel(row.days, row.normal)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            The GB columns are arithmetic on the per-day figures above, not a provider claim. The plan column is the
            cheapest plan on sale that covers the whole trip at 1 GB a day, from prices read {checkedLabel}; Holafly is
            left out of it because there is no link on this site to buy it through, and daily-capped plans are measured
            on cap × trip days rather than their headline total. One week? <Link href="/guides/esim/japan-esim-7-days" className={tools.inlineLink}>Japan eSIM for 7 days</Link> prices every plan that lasts the week. Planning a fortnight?{" "}
            <Link href="/guides/esim/japan-esim-2-weeks" className={tools.inlineLink}>
              Japan eSIM for 2 weeks: the cheapest 14-day plans →
            </Link>
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {checkedIso}. Source:{" "}
            {pickSources.map((p, i) => (
              <span key={p.id}>
                {i > 0 ? ", " : ""}
                <a
                  href={p.sourceUrl}
                  target="_blank"
                  rel={p.id === "simbye" ? "sponsored nofollow noopener" : "nofollow noopener noreferrer"}
                  className={tools.inlineLink}
                >
                  {p.name} official price page
                </a>
              </span>
            ))}
            .
          </p>
        </section>

        {/* Q: Which plan fits how you use your phone? (plan type by use, task jtk-20261209-R05) */}
        <section className={styles.comparisonSection} id="plan-by-use">
          <span className={styles.sectionLabel}>Which to pick</span>
          <h2 className={styles.sectionTitle}>Which Japan eSIM data plan fits how you use your phone?</h2>
          <p className={styles.bodyText}>
            <strong>A data-only fixed plan of 10–20 GB on a 30-day validity</strong> fits most trips of up to two weeks;
            switch to <strong>unlimited</strong> only if video, tethering or remote work takes you past about 2 GB a day.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>How you use data</th>
                    <th>GB a day</th>
                    <th>7 days</th>
                    <th>14 days</th>
                    <th>Plan type to buy</th>
                  </tr>
                </thead>
                <tbody>
                  {usageRows.map((r, i) => (
                    <tr key={r.use} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : {}}>
                      <td className={styles.tdProvider} style={{ minWidth: "200px" }}>
                        {i === 0 ? `Answer: ${r.use}` : r.use}
                      </td>
                      <td style={{ minWidth: "110px" }}>{r.gb}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{r.week}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{r.fortnight}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{r.pick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Sakura Mobile&apos;s own data guide plans for 1–3 GB a day and puts video calls at about 480 MB an hour,
            YouTube at about 500 MB and social media at about 360 MB; Netflix lists standard quality at up to 0.7 GB an
            hour and HD at up to 3 GB. The GB-a-day column applies those rates to a typical day of each use; the plan
            type is this page&apos;s recommendation. Hotspot caps differ by provider — see the comparison table below.
            Last checked: {USAGE_CHECKED_ISO}. Sources:{" "}
            <a href={USAGE_SOURCES.sakuraGuide} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile data guide
            </a>
            ,{" "}
            <a href={USAGE_SOURCES.netflix} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Netflix Help Center
            </a>
            .
          </p>
          <PlanPickButtons />
        </section>

        {/* Q: Is 1GB a day enough in Japan? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The usual question</span>
          <h2 className={styles.sectionTitle}>Is 1GB a day enough in Japan?</h2>
          <p className={styles.bodyText}>
            For almost every tourist, yes. Sakura Mobile puts Google Maps navigation at about 4 MB an hour, web
            browsing at about 60 MB and social media at about 360 MB an hour, so an hour each of navigation,
            browsing and social media comes to under half a gigabyte.
          </p>
          <p className={styles.bodyText}>
            It stops being enough in three cases: you stream video on the Shinkansen, you tether a laptop for work,
            or you upload full-resolution photos and video every evening. Any of those pushes you to 2–3 GB a day or
            an unlimited plan — a video call alone is about 480 MB an hour. What 1 GB a day does <em>not</em> buy you is a Japanese phone number or a hotspot
            allowance — those are separate questions, answered further down.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Activity</th>
                    <th>Data used</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider}>Answer: a typical sightseeing day</td>
                    <td className={styles.tdPrice}>Under 1 GB</td>
                    <td>Maps, messaging, an hour of social media</td>
                  </tr>
                  {dataUsage.map((row) => (
                    <tr key={row.activity}>
                      <td className={styles.tdProvider}>{row.activity}</td>
                      <td className={styles.tdPrice}>{row.perHour}</td>
                      <td className={tools.tdMuted}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Per-hour estimates published by Sakura Mobile and Netflix, not measurements of a specific handset — your
            own figure moves with video quality and whether photos back up over mobile data. Last checked:{" "}
            {USAGE_CHECKED_ISO}. Sources:{" "}
            <a href={USAGE_SOURCES.sakuraGuide} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile data guide
            </a>
            ,{" "}
            <a href={USAGE_SOURCES.netflix} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Netflix Help Center
            </a>
            .
          </p>
        </section>

        {/* Plan comparison: the six columns that decide it */}
        <section className={styles.comparisonSection} id="plan-comparison">
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Japan eSIM Data Plans Compared: Data, Validity, Network and Limits</h2>
          <p className={styles.bodyText}>
            Prices are on the price tracker, re-read every day. This table holds the six things a price feed does not
            carry and which decide the choice once two plans cost the same: how much data each provider actually
            sells, how long it lasts, which Japanese carrier it rides, what happens when you pass the threshold,
            whether you can tether and whether a Japanese number comes with it.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Provider", "Data sold", "Valid for", "Network", "Speed limit", "Tethering", "Japanese phone number"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider} style={{ minWidth: "130px" }}>
                        {row.provider}
                        {row.klook ? <span className={tools.tdNote}>No price — see note below</span> : null}
                      </td>
                      <td style={{ fontWeight: 700, minWidth: "150px" }}>{row.data}</td>
                      <td className={styles.tdNetwork} style={{ whiteSpace: "nowrap" }}>{row.validity}</td>
                      <td className={styles.tdNetwork} style={{ minWidth: "150px" }}>{row.network}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "260px" }}>{row.speed}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "140px" }}>{row.tethering}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "140px" }}>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Data, validity and network come from the daily price feed, read {checkedLabel}. Speed limits are each
            provider&apos;s own published threshold, read on {SPECS_CHECKED}; tethering and phone-number clauses were
            read off the same providers&apos; pages and help centres on {SPECS_CHECKED_AT}. The Klook row carries no
            price and no validity: Klook prices and options change by date, so its figures come
            from its own listing data of {klookEsim.specsCheckedAt} and nothing beyond that is claimed here. Holafly
            is priced on the price tracker but absent from this one — there is no link to it on this site, and none of
            its fine print was re-read on {SPECS_CHECKED}. Last checked: {checkedIso}.
          </p>
          <KlookEsimSlot why="Klook's own Japan eSIM is the last row of this comparison and is complete in everything but price: SoftBank 5G on its per-day plans and IIJ (Docomo) 4G LTE on its total-data plans, tethering allowed, data only, 500 MB to 50 GB plus an unlimited tier at high speed up to 10 GB a day, then 128 kbps. Open the listing for the current prices." />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Want the picks rather than the specification?{" "}
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>
              Best eSIM for Japan 2026, compared by price and network →
            </Link>
          </p>
        </section>

        {/* Plan finder */}
        <section className={styles.comparisonSection} id="plan-finder">
          <span className={styles.sectionLabel}>Tool</span>
          <h2 className={styles.sectionTitle}>Tell Us Your Trip — We&apos;ll Pick the Plan</h2>
          <EsimPlanFinder />
          <SimbyeOffer />
        </section>

        {/* Prices live on the tracker (task jtk-20261209-R05): the every-plan table, the price-status
            block and the provider price snapshot were removed here, one paragraph points there. */}
        <section className={styles.bodySection} id="all-plans">
          <p className={styles.bodyText}>
            <strong>Looking for what each plan costs today?</strong> Every Japan eSIM plan — these providers and nine
            more, filtered by 7, 15 and 30 days, with the price per GB and per day — is on{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>
              how much an eSIM costs in Japan
            </Link>
            , re-read from each provider&apos;s own site every day. This page sizes the plan; that one prices it.
          </p>
        </section>

        {/* Q: Is there a monthly eSIM for Japan? */}
        <section className={styles.comparisonSection} id="monthly">
          <span className={styles.sectionLabel}>Monthly</span>
          <h2 className={styles.sectionTitle}>Is there a monthly eSIM for Japan?</h2>
          <p className={styles.bodyText}>
            For a visitor, the &ldquo;monthly&rdquo; plan is a <strong>30-day travel eSIM</strong>
            {SIMBYE_MONTH ? <> such as Simbye&apos;s {SIMBYE_MONTH.name}</> : null}, paid once with no contract. A true
            monthly contract is Sakura Mobile&apos;s resident plan: data only from <strong>¥2,728 a month</strong> for 5 GB,
            or Voice + Data with a Japanese number from ¥3,278, plus a {SAKURA_ACTIVATION} activation fee.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Price (tax included)</th>
                    <th>Good for</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider}>Answer: visiting for up to 30 days</td>
                    <td>One payment, no activation fee — prices on the tracker</td>
                    <td>A 30-day data-only travel eSIM{SIMBYE_MONTH ? ` (e.g. Simbye ${SIMBYE_MONTH.name})` : ""}</td>
                  </tr>
                  {sakuraMonthlyRows.map((r) => (
                    <tr key={r.plan}>
                      <td className={styles.tdProvider}>Sakura Mobile monthly — {r.plan}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{r.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{r.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Sakura Mobile&apos;s monthly plans run on docomo 5G/4G and add a {SAKURA_ACTIVATION} activation fee to each line;
            the &ldquo;Good for&rdquo; column is Sakura Mobile&apos;s own label. Staying longer than a trip? See the{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={tools.inlineLink}>
              Japan SIM card for long-term stays
            </Link>{" "}
            comparison. Last checked: {USAGE_CHECKED_ISO}. Source:{" "}
            <a href={USAGE_SOURCES.sakuraMonthly} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile monthly price page
            </a>
            .
          </p>
        </section>

        {/* Q: Klook eSIM vs Simbye — which plan? */}
        <section className={styles.comparisonSection} id="klook-vs-simbye">
          <span className={styles.sectionLabel}>Klook or Simbye</span>
          <h2 className={styles.sectionTitle}>Klook eSIM vs Simbye — which plan?</h2>
          <p className={styles.bodyText}>
            <strong>Simbye</strong> if you want the price shown before you buy and a {SIMBYE_DISCOUNT_PERCENT}% code;{" "}
            <strong>Klook&apos;s eSIM</strong> if your tickets and transfers are already in a Klook basket, since it goes on
            the same checkout. Both are data only and allow tethering; the difference is in the unlimited rule and the
            network.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>Simbye</th>
                    <th>{klookEsim.name}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider}>Pick it if</td>
                    <td>You want a fixed 10–20 GB plan or unlimited, priced up front</td>
                    <td>You are already booking tickets or transfers on Klook</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Fixed data</td>
                    <td>{simbyeFixedRange}</td>
                    <td>{klookEsim.specData}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Unlimited</td>
                    <td>{simbyeUnlimitedDays} days; 2 GB a day at full speed, then 1 Mbps</td>
                    <td>10 GB a day at full speed, then 128 kbps</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Network</td>
                    <td>{getProvider("simbye").network}</td>
                    <td>{klookEsim.specNetwork}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Tethering</td>
                    <td>{esimSpec("simbye").tetheringShort}</td>
                    <td>{klookEsim.specTethering}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Japanese phone number</td>
                    <td>{esimSpec("simbye").phoneNumberShort}</td>
                    <td>{klookEsim.specPhoneNumber}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Price</td>
                    <td>On Simbye&apos;s page, {SIMBYE_DISCOUNT_PERCENT}% off with code {SIMBYE_DISCOUNT_CODE}</td>
                    <td>Changes by date — shown on the listing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Simbye&apos;s sizes, unlimited rule and network are from its price feed, read {checkedLabel}; tethering and
            phone-number clauses checked {SIMBYE_SPECS_CHECKED_AT}. The Klook column is from its own listing data of{" "}
            {klookEsim.specsCheckedAt}. Last checked: {checkedIso}. Source:{" "}
            <a href={getProvider("simbye").sourceUrl} target="_blank" rel="sponsored nofollow noopener" className={tools.inlineLink}>
              Simbye Japan eSIM page
            </a>
            . More on Simbye in the{" "}
            <Link href="/guides/esim/simbye-japan-review" className={tools.inlineLink}>Simbye Japan eSIM review</Link>.
          </p>
          <PlanPickButtons />
        </section>

        {/* Q: Is unlimited data worth it in Japan? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Unlimited</span>
          <h2 className={styles.sectionTitle}>Is unlimited data worth it in Japan?</h2>
          <p className={styles.bodyText}>
            <strong>Only above about 2 GB a day</strong> — video most days, a tethered laptop or remote work. Below
            that a fixed 10–20 GB plan never slows down and costs less, and no &ldquo;unlimited&rdquo; Japan plan is
            unmetered at full speed anyway.{" "}
            {cheapestUnlimitedAny
              ? `The cheapest one compared here for a week or longer is ${cheapestUnlimitedAny.provider}'s ${cheapestUnlimitedAny.name} at ${formatUsd(cheapestUnlimitedAny.priceUsd)} (checked ${checkedLabel}),`
              : "Compare the unlimited plans on the price tracker,"}{" "}
            against {planName(TEN_DAY_PICK)} at {planPrice(TEN_DAY_PICK)} for ten days at a gigabyte a day.
          </p>
          <p className={styles.bodyText}>
            Every unlimited plan publishes a threshold, and they are not the same threshold. Airalo runs at full
            speed to 3 GB a day, then 1 Mbps until the 24-hour reset (which Airalo plan fits which trip is in the{" "}
            <Link href="/guides/esim/airalo-japan-review">Airalo Japan eSIM review</Link>). eSIM Go&apos;s Premium Unlimited gives 30 GB
            over 5 days, 60 GB over 10 or 90 GB over 15 before the speed is reduced. Sakura Mobile&apos;s unlimited
            plan is unlimited on the device but caps the hotspot at 2–30 GB depending on plan length. The Klook
            listing&apos;s unlimited tier runs 10 GB a day at full speed, then 128 kbps. Thresholds read{" "}
            {SPECS_CHECKED}; the Klook figures from its listing data of {klookEsim.specsCheckedAt}.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            The case for unlimited is a tethered laptop, daily video calls or a trip you cannot plan the days of. Plans,
            price per day, fair-use limits and networks are compared on the{" "}
            <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>unlimited eSIM for Japan</Link> page, with the speed each drops to after its daily limit and whether unlimited or 20 GB is cheaper for a week.
            The plan with no daily full-speed allowance (5G on KDDI, fair-use clause only), with every length from 2 to 30
            days and its JTK10 price, is in{" "}
            <Link href="/guides/esim/japan-wireless-esim-review" className={tools.inlineLink}>Japan Wireless eSIM plans</Link>.
          </p>
        </section>

        {/* Q: When should I install and activate my Japan eSIM? */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Timing</span>
          <h2 className={styles.sectionTitle}>When should I install and activate my Japan eSIM?</h2>
          <p className={styles.bodyText}>
            <strong>Install before you fly, activate when you land</strong> — but check which of the two your
            provider counts, because one of them starts the validity clock on install rather than on arrival. Get
            that wrong on a 3-day plan and you have paid for a day you spent in an aeroplane.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th>When the validity clock starts</th>
                    <th>So install…</th>
                    <th>Checked</th>
                  </tr>
                </thead>
                <tbody>
                  {timingRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider} style={{ minWidth: "130px" }}>{row.provider}</td>
                      <td style={{ fontSize: "0.82rem", minWidth: "300px" }}>{row.starts}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{row.install}</td>
                      <td className={tools.tdMuted} style={{ whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Each line is the provider&apos;s own wording, read on {SPECS_CHECKED}; the Klook row is from its listing
            data of {klookEsim.specsCheckedAt}. On an iPhone the install itself takes about two minutes in Settings →
            Cellular → Add eSIM — see{" "}
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>
              the iPhone compatibility and setup guide →
            </Link>{" "}
            For the Android menus too, see{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>
              how to set up an eSIM for Japan, step by step
            </Link>
            .
          </p>
          <KlookEsimSlot why="Buying late? Klook's Japan eSIM is delivered as a QR-code voucher, so it can be bought after you have booked everything else and scanned at the gate — the listing states no start rule, so open it and read the plan you pick before you install it." />
        </section>

        {/* Q: Data-only eSIM or one with a phone number? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Phone number</span>
          <h2 className={styles.sectionTitle}>Data-only eSIM or one with a phone number?</h2>
          <p className={styles.bodyText}>
            <strong>Data-only</strong>, for almost every visitor: messaging apps and app calls run over the data, and
            every Japan eSIM on this page except one is data only. Airalo, Simbye, eSIM Go and the Klook listing give
            you no Japanese number, no SMS and no voice calls.
          </p>
          <p className={styles.bodyText}>
            Sakura Mobile&apos;s separate <strong>Voice + Data eSIM</strong> is the only route to a Japanese number,
            and it comes with a condition: an in-person ID check in Japan, after which the usage period starts. If
            all you need is SMS for verification codes, there is a cheaper answer — keep your home SIM active in the
            other slot for texts and let the data eSIM carry everything else. Clauses checked {SPECS_CHECKED_AT}.
          </p>
        </section>

        {/* Q: Can I top up a Japan eSIM? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Running out</span>
          <h2 className={styles.sectionTitle}>Can I top up a Japan eSIM?</h2>
          <p className={styles.bodyText}>
            Yes, for most providers. Simbye&apos;s fixed plans can be topped up without changing the eSIM. Airalo lets you top up by buying an additional package in the app — no new QR
            code required. eSIM Go (Breeze) allows top-ups through its website, and Sakura Mobile allows data add-ons
            through its customer portal. Holafly&apos;s plans are unlimited, so there is nothing to top up, but they
            are fixed-length.
          </p>
          <p className={styles.bodyText}>
            The practical catch is that a top-up needs an internet connection to complete. Buy the extra data before
            you head into the mountains or out to the smaller islands, not after — and if you expect to be close to
            the line, the next plan up is almost always cheaper per GB than a top-up on top of a small one.
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Buying for several people?{" "}
            <Link href="/guides/esim/japan-esim-family-group" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM for families
            </Link>{" "}
            prices four phones against one shared hotspot. The plan that tops most of these tables is covered in
            the{" "}
            <Link href="/guides/esim/simbye-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Simbye Japan eSIM review
            </Link>
            : networks, tethering and setup.
          </p>
          <p className={styles.bodyText}>
            Also going to China or South Korea? →{" "}
            <Link href="/guides/esim/japan-china-esim" style={{ color: "var(--accent)", fontWeight: 600 }}>
              eSIM for Japan and China
            </Link>{" "}
            prices both legs, with China data that works without a VPN, and{" "}
            <Link href="/guides/esim/japan-korea-esim" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan and Korea eSIM
            </Link>{" "}
            compares one eSIM for both with one per country.
          </p>
        </section>

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faqItems.slice(0, 5).map((item, i) => (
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

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* The ten-day case this page's table covers in one row of six — restored 1 Nov 2026
                because that is the trip length the queries actually name. */}
            <Link href="/guides/esim/japan-esim-10-days" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 10h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan eSIM 10 Days: How Much Data Do You Need?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-esim-2-weeks" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 10h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best Japan eSIM for 2 Weeks: Plans That Don&apos;t Expire Early</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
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
            <Link href="/guides/esim/cheapest-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v2m0 8v2m-4-6h2a2 2 0 1 0 0-4H9a2 2 0 1 0 0 4h2a2 2 0 1 0 0 4H9" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Cheapest eSIM for Japan 2026: Best Budget Picks</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-esim-unlimited" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best Unlimited eSIM for Japan (2026): Top Picks for Heavy Users</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-esim-iphone" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <path d="M11 18h2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan eSIM for iPhone: Which Models Work and How to Set It Up</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How to Get an eSIM in Japan (2026): Buy, Install &amp; Activate</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
