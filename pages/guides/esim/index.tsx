import Head from "next/head";
import Link from "next/link";
import type { ReactNode } from "react";
import BookingEsimCard from "../../../components/BookingEsimCard";
import EsimVerdictBox from "../../../components/EsimVerdictBox";
import GuideHub from "../../../components/GuideHub";
import KlookLink from "../../../components/KlookLink";
import PartnerPick, { PartnerTextLink } from "../../../components/PartnerPick";
import {
  allEsimPlans,
  cheapestAtLeastGb,
  cheapestUnlimited,
  findPlansForTrip,
  formatUsd,
  getProvider,
  latestCheckedAt,
  plansFor,
  pricesCheckedLabel,
  siteCheapest,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { esimArticles, esimCategory } from "../../../lib/guides-esim";
import { klookEsim } from "../../../lib/klook-links";
import { articleDates, pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, SIMBYE_JAPAN_DISCOUNT_URL } from "../../../lib/simbye";
import { articleJsonLd, hubItemListJsonLd } from "../../../lib/structured-data";
import styles from "../../../styles/BestEsimJapan.module.css";

export const getStaticProps = () => ({
  props: { updated: pageUpdated("/guides/esim"), dates: articleDates(esimArticles.map((a) => a.href)) },
});

const ROUTE = "/guides/esim";
// Title and H1 share the same word order (title ≤ 60 characters, no site-name suffix).
// 22 Nov 2026 (jtk-20261122-R01): rebuilt around the "how to get an eSIM for Japan" step queries
// (80–90th in the 28 days to 19 Nov); the 15 Nov city-word version did not move. Setup screens
// live on how-to-set-up-esim-japan and the provider comparison on best-esim-japan; this page
// owns the getting-one flow (check, buy, install, switch on) and the airport-vs-pre-buy choice.
// 5 Dec 2026 (jtk-20261205-R05): the step queries did not move here (80th) and "esim osaka" landed
// on this hub instead of japan-esim-osaka. The hub now answers "Japan eSIM" itself (best pick, price
// band, pick by use); the step queries go to how-to-set-up-esim-japan and the city queries to
// japan-esim-osaka through the rows in the first table.
const TITLE = "Japan eSIM Guide 2026: Best Plans, Prices & How to Get One";
const H1 = "Japan eSIM Guide 2026: Best Plans, Prices & How to Get One";

/**
 * Facts read on the official pages on this date (15 Nov 2026): Sakura Mobile's travel eSIM
 * and pickup pages, Kansai Airport's Wi-Fi rental / SIM page, Holafly's and Simbye's Japan
 * eSIM pages (phone number terms). Airalo's and eSIM Go's data-only terms are the ones
 * best-esim-japan read on SPECS_CHECKED_OTHERS.
 */
const FACTS_CHECKED = "2026-11-15";
const SPECS_CHECKED_OTHERS = "2026-10-29";
/**
 * Read on sakuramobile.jp/travel/esim/ on this date (node fetch): "3GB/day Voice+Data eSIM"
 * 7 days ¥10,340, 90 days ¥38,390; "3GB/day Data eSIM" 90 days ¥26,400 (all tax incl.).
 * Voice + Data needs in-person ID verification at an airport counter or the Shinjuku office.
 * povo Osaka eSIM (¥1,540 for 3 days unlimited) as read for japan-esim-osaka on 1 Dec 2026.
 */
const TABLE_CHECKED = "2026-12-05";
const POVO_CHECKED = "2026-12-01";
/** Airport counters, vending machines and Sakura Mobile prices, as read for japan-airport-sim-cards. */
const AIRPORT_CHECKED = "2026-11-20";

const sakura = getProvider("sakura");
const pricesChecked = pricesCheckedLabel();
const pricesCheckedIso = (latestCheckedAt() ?? "").slice(0, 10);

const label = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} (${p.name})` : "—");
const tripPlan = (days: number, gb: number) => findPlansForTrip(days, gb)[0] ?? null;
const providerPlan = (p: (EsimPlan & { provider?: string }) | null) =>
  p ? `${formatUsd(p.priceUsd)} (${p.provider ? `${p.provider} ` : ""}${p.name})` : "—";

const WEEK = tripPlan(7, 5);
const CHEAPEST = siteCheapest();
const S10 = cheapestAtLeastGb("simbye", 10);
const S_UNL = cheapestUnlimited("simbye", 7);
const S_LONG = cheapestAtLeastGb("simbye", 50);

// Cheapest 7-day unlimited plan across the five providers, and what it comes to per day.
const UNL_WEEK =
  allEsimPlans
    .filter((p) => p.unlimited && p.days === 7)
    .reduce<(typeof allEsimPlans)[number] | null>((a, b) => (!a || b.priceUsd < a.priceUsd ? b : a), null);
const UNL_PER_DAY = UNL_WEEK ? formatUsd(Math.round((UNL_WEEK.priceUsd / 7) * 100) / 100) : null;
const UNL_MONTH =
  allEsimPlans
    .filter((p) => p.unlimited && p.days === 30)
    .reduce<(typeof allEsimPlans)[number] | null>((a, b) => (!a || b.priceUsd < a.priceUsd ? b : a), null);
const FROM = CHEAPEST ? formatUsd(CHEAPEST.priceUsd) : "a few dollars";
const SIMBYE_BAND = (() => {
  const prices = plansFor("simbye").map((p) => p.priceUsd);
  return prices.length ? `${formatUsd(Math.min(...prices))}–${formatUsd(Math.max(...prices))}` : "—";
})();

// Meta description: the answer plus where the buttons are. 120–155 characters.
const DESC = `Japan eSIM guide 2026: the best eSIM for Japan by use and price. Simbye from ${FROM} (${SIMBYE_DISCOUNT_PERCENT}% off code), unlimited, a phone number, and how to get one.`;

// ---------------------------------------------------------------------------
// Buttons: existing affiliate constants only (Simbye 25%, Klook eSIM 20%, Sakura Mobile).
// ---------------------------------------------------------------------------
type Cta = "simbye" | "klook" | "sakura";

function CtaLink({ cta }: { cta: Cta }) {
  if (cta === "klook") {
    return (
      <KlookLink href={klookEsim.url} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
        {klookEsim.ctaLabel}
      </KlookLink>
    );
  }
  if (cta === "sakura") {
    return (
      <a href={sakura.affiliateUrl} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
        Get Sakura Mobile →
      </a>
    );
  }
  return (
    <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
      Get Simbye eSIM →
    </a>
  );
}

const inline = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" } as const;

// (1) Pick by use — the first row is the "not sure" answer.
type UseRow = { use: string; pick: string; why: ReactNode; read: ReactNode; cta: Cta };
const useRows: UseRow[] = [
  {
    use: "Not sure? Start here",
    pick: "Simbye",
    why: `${label(S10)}, data on NTT docomo, KDDI/au, SoftBank and Rakuten Mobile; ${SIMBYE_DISCOUNT_CODE} takes ${SIMBYE_DISCOUNT_PERCENT}% off.`,
    read: <Link href="/guides/esim/best-esim-japan" style={inline}>Best eSIM for Japan</Link>,
    cta: "simbye",
  },
  {
    use: "Short sightseeing trip (up to 2 weeks)",
    pick: "Simbye, or Klook eSIM if your tickets are on Klook",
    why: `A week with 5 GB from ${providerPlan(WEEK)}; unlimited for a week from Simbye ${label(S_UNL)}.`,
    read: <Link href="/guides/esim/cheapest-esim-japan" style={inline}>Cheapest eSIM for Japan</Link>,
    cta: "klook",
  },
  {
    use: "Long stay, or you need a Japanese phone number",
    pick: "Sakura Mobile (number); Simbye (data only)",
    why: `Sakura Mobile's Voice + Data eSIM adds a Japanese phone number; its other eSIMs are data only. Data only for months: Simbye ${label(S_LONG)}.`,
    read: <Link href="/guides/esim/sakura-mobile-review" style={inline}>Sakura Mobile review</Link>,
    cta: "sakura",
  },
  {
    use: "Student on a study trip, exchange or language course (up to 3 months)",
    pick: "Simbye (data only); Sakura Mobile if you need a Japanese number",
    why: `A month on campus WiFi fits in 20 GB: Simbye ${label(cheapestAtLeastGb("simbye", 20))}. A whole term: Simbye ${label(S_LONG)}. Staying longer with a residence card moves you to a monthly SIM.`,
    read: <Link href="/guides/esim/japan-esim-students" style={inline}>Japan eSIM for students</Link>,
    cta: "simbye",
  },
  {
    use: "Family or group",
    pick: "One eSIM each (Klook keeps the family's bookings in one account) or a shared pocket WiFi",
    why: "Sakura Mobile takes 10% off when you buy 2 or more eSIMs; a pocket WiFi only pays off once several devices share it.",
    read: <Link href="/guides/esim/japan-esim-family-group" style={inline}>eSIM for families and groups</Link>,
    cta: "klook",
  },
];

// (2) Summary of the Japan eSIM comparison: five providers, price band, data, phone number.
type SummaryRow = { id: EsimProviderId; number: string; cta?: Cta };
const summaryRows: SummaryRow[] = [
  { id: "simbye", number: "No — data only", cta: "simbye" },
  { id: "esimgo", number: "No — data only" },
  { id: "airalo", number: "No — data only" },
  { id: "holafly", number: "No — data only" },
  { id: "sakura", number: "Yes — Voice + Data eSIM", cta: "sakura" },
];

function priceBand(id: EsimProviderId): string {
  const plans = plansFor(id);
  if (!plans.length) return "—";
  const prices = plans.map((p) => p.priceUsd);
  return `${formatUsd(Math.min(...prices))}–${formatUsd(Math.max(...prices))}`;
}

function dataRange(id: EsimProviderId): string {
  const plans = plansFor(id);
  const fixed = plans.filter((p) => !p.unlimited && p.gb).map((p) => p.gb as number);
  const hasUnlimited = plans.some((p) => p.unlimited);
  const parts: string[] = [];
  if (fixed.length) parts.push(`${Math.min(...fixed)}–${Math.max(...fixed)} GB`);
  if (hasUnlimited) parts.push("unlimited");
  return parts.join(" or ") || "—";
}

// (A) First table: what you need × the page that answers it × price band. First row is the conclusion.
// The Osaka and Kyoto rows send the city queries to japan-esim-osaka (no separate Kyoto page).
type GoalRow = { goal: ReactNode; pick: string; band: ReactNode; read: ReactNode; cta: Cta };
const goalRows: GoalRow[] = [
  {
    goal: "Bottom line: most trips",
    pick: "Simbye (data only)",
    band: `${SIMBYE_BAND} across its plans; code ${SIMBYE_DISCOUNT_CODE} takes ${SIMBYE_DISCOUNT_PERCENT}% off`,
    read: <Link href="/guides/esim/best-esim-japan" style={inline}>Best eSIM for Japan</Link>,
    cta: "simbye",
  },
  {
    goal: "Cheapest",
    pick: "Simbye",
    band: `From ${CHEAPEST ? providerPlan(CHEAPEST) : FROM}; 10 GB from ${label(S10)}`,
    read: <Link href="/guides/esim/cheapest-esim-japan" style={inline}>Cheapest eSIM for Japan</Link>,
    cta: "simbye",
  },
  {
    goal: "Unlimited data",
    pick: "Simbye, or Klook eSIM if your tickets are on Klook",
    band: `7 days from ${providerPlan(UNL_WEEK)}${UNL_PER_DAY ? `, about ${UNL_PER_DAY} a day` : ""}; 30 days from ${providerPlan(UNL_MONTH)}`,
    read: <Link href="/guides/esim/japan-esim-unlimited" style={inline}>Unlimited data eSIM for Japan</Link>,
    cta: "klook",
  },
  {
    goal: "With a Japanese phone number",
    pick: "Sakura Mobile Voice + Data eSIM",
    band: "¥10,340 for 7 days to ¥38,390 for 90 days (tax incl.); ID check in person at an airport counter or Shinjuku",
    read: <Link href="/guides/esim/japan-phone-number-for-foreigners" style={inline}>Japanese phone number for foreigners</Link>,
    cta: "sakura",
  },
  {
    goal: "Long stay (1–6 months)",
    pick: "Simbye (data only); Sakura Mobile for 90 days on docomo",
    band: `Simbye ${label(S_LONG)}; Sakura Mobile 3 GB a day for 90 days ¥26,400 (tax incl.)`,
    read: <Link href="/guides/esim/japan-sim-card-long-term-stay" style={inline}>Japan SIM card for a long stay</Link>,
    cta: "simbye",
  },
  {
    goal: <Link href="/guides/esim/japan-esim-tokyo" style={inline}>eSIM Tokyo</Link>,
    pick: "Any Japan eSIM: Simbye cheapest, Japan Wireless unlimited",
    band: `10 GB for a week from ${label(S10)}; works in the subway; set up on Haneda or Narita free Wi-Fi`,
    read: <Link href="/guides/esim/japan-esim-tokyo" style={inline}>eSIM Tokyo: plans, Haneda and Narita setup</Link>,
    cta: "simbye",
  },
  {
    goal: <Link href="/guides/esim/japan-esim-osaka" style={inline}>eSIM Osaka</Link>,
    pick: "Any Japan eSIM; KDDI's povo Osaka eSIM for 3 days",
    band: `10 GB for a week from ${label(S10)}; povo Osaka eSIM ¥1,540 for 3 days unlimited`,
    read: <Link href="/guides/esim/japan-esim-osaka" style={inline}>eSIM Osaka: plans and Kansai Airport</Link>,
    cta: "simbye",
  },
  {
    goal: <Link href="/guides/esim/japan-esim-osaka#esim-kyoto" style={inline}>eSIM for Kyoto</Link>,
    pick: "The same Japan eSIM: there is no Kyoto-only plan",
    band: `Same prices as anywhere in Japan: from ${FROM}`,
    read: <Link href="/guides/esim/japan-esim-osaka#esim-kyoto" style={inline}>eSIM Kyoto: same plan as Osaka</Link>,
    cta: "simbye",
  },
];

// (B) Buying after you land vs before you fly. Values as read for japan-airport-sim-cards.
type ArriveRow = { option: string; price: string; wait: string; hours: string; cta?: Cta };
const arriveRows: ArriveRow[] = [
  {
    option: "Bottom line: eSIM bought before you fly",
    price: `From ${FROM} in this site's price check (${pricesChecked})`,
    wait: "None: connected when you switch off flight mode",
    hours: "Any time, from home",
    cta: "simbye",
  },
  {
    option: "Airport SIM counter",
    price: "No counter price printed on the Narita, Haneda or Kansai airport listings",
    wait: "Queue at the counter in arrivals; physical SIM, phone needs a SIM slot",
    hours: "Most of Narita 07:00–21:00; Haneda T3 AnyFone 06:00–23:00; KIX T1 06:00–23:00",
  },
  {
    option: "Airport SIM vending machine",
    price: "No machine price printed on the airport listings",
    wait: "No counter: pay at the machine and swap the SIM yourself",
    hours: "KIX T1 (North, JTB) 24 hours; Haneda T1/T2 05:00–24:00; Narita lists no hours",
  },
  {
    option: "Long stay or a Japanese number: Sakura Mobile, pre-ordered",
    price: "Travel eSIM from ¥1,375; Travel SIM from ¥3,850 (tax incl.)",
    wait: "Order ahead, then show your passport and collect the SIM or eSIM QR code at the counter",
    hours: "KIX T1 06:00–23:00; Haneda T2 07:00–22:00; Narita T1/T2 06:30 to 1 hour after the last international arrival",
    cta: "sakura",
  },
];

const SAKURA_NUMBER_ANSWER = `Of the five compared here, only Sakura Mobile sells an eSIM with a Japanese phone number: its Voice + Data eSIM. Its data eSIMs, and Simbye's, Holafly's, Airalo's and eSIM Go's, have no phone number. If you only need messaging and calls through apps, a data eSIM is enough. Checked on sakuramobile.jp ${FACTS_CHECKED}.`;
const PHONE_ANSWER =
  "Yes, if it is carrier-unlocked and supports eSIM. Check both before you buy: an eSIM profile cannot be installed on a locked phone or one without eSIM. If yours cannot take an eSIM, buy a physical SIM instead, by post or at the airport.";

const BEST_ANSWER = `Simbye for most trips: its plans run ${SIMBYE_BAND} (prices checked ${pricesChecked}), the lowest list prices of the five compared here, and code ${SIMBYE_DISCOUNT_CODE} takes ${SIMBYE_DISCOUNT_PERCENT}% off. Klook eSIM suits you if your tickets are already on Klook, and Sakura Mobile is the one to pick if you need a Japanese phone number.`;
const COST_ANSWER = `From ${FROM} for a short data-only plan; a week with 5 GB from ${providerPlan(WEEK)}; unlimited data for a week from ${providerPlan(UNL_WEEK)}${UNL_PER_DAY ? ` (about ${UNL_PER_DAY} a day)` : ""}. With a Japanese phone number, Sakura Mobile's Voice + Data eSIM costs ¥10,340 for 7 days (tax incl., checked ${TABLE_CHECKED}).`;

const faqItems = [
  { q: "What is the best eSIM for Japan?", a: BEST_ANSWER },
  { q: "How much does an eSIM for Japan cost?", a: COST_ANSWER },
  {
    q: "Can I buy an eSIM after I arrive in Japan?",
    a: `Yes, if you have Wi-Fi: an eSIM is bought online, so it can be bought and installed on airport Wi-Fi (Haneda and Kansai Airport both list free Wi-Fi). The Narita, Haneda and Kansai airport listings sell physical SIM cards from counters and vending machines, not eSIMs, and print no prices; KIX Terminal 1 has SIM vending machines open 24 hours. Buying before you fly means you are online the moment you land. Airport listings checked ${AIRPORT_CHECKED}.`,
  },
  {
    q: "Will my phone work with a Japan eSIM?",
    a: PHONE_ANSWER,
  },
];

export default function GuidesEsimPage({ updated, dates }: { updated: PageUpdated; dates: Record<string, string> }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim" />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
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
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: hubItemListJsonLd(esimCategory, DESC) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated }) }}
        />
      </Head>

      <GuideHub
        category={esimCategory}
        heading={H1}
        heroDesc="Which Japan eSIM to buy — cheapest, unlimited, with a phone number or for a long stay — what each costs, how to get one before you fly, and every Japan eSIM guide on this site."
        dates={dates}
        lead={
          <>
            {/* The one conclusion box (A31), first under the H1; it replaces the EsimPageAnswer box that sat in the picks. */}
            <EsimVerdictBox route={ROUTE} />

            <section className={styles.bodySection} style={{ marginBottom: "2rem" }}>
              <p className={styles.bodyText}>
                <strong>The best Japan eSIM for most trips is Simbye: its plans cost {SIMBYE_BAND}, and code{" "}
                {SIMBYE_DISCOUNT_CODE} takes {SIMBYE_DISCOUNT_PERCENT}% off.</strong> A Japan eSIM costs from{" "}
                <strong>{FROM}</strong>
                {CHEAPEST ? ` (${CHEAPEST.provider} ${CHEAPEST.name})` : ""}, a week with 5 GB from{" "}
                <strong>{providerPlan(WEEK)}</strong>
                {UNL_WEEK && UNL_PER_DAY ? (
                  <>
                    {" "}and a week of unlimited data from <strong>{providerPlan(UNL_WEEK)}</strong>, about {UNL_PER_DAY} a day
                  </>
                ) : null}{" "}
                (prices checked {pricesChecked}). The only eSIM here with a Japanese phone number is{" "}
                <strong>Sakura Mobile&apos;s Voice + Data eSIM, ¥10,340 for 7 days</strong> (tax incl.).
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
                Klook prices change by date, so open its listing for yours. Buying, installing and switching it on, step
                by step for iPhone and Android, is in{" "}
                <Link href="/guides/esim/how-to-set-up-esim-japan" style={inline}>How to get an eSIM in Japan</Link>;
                every provider side by side is in the{" "}
                <Link href="/guides/esim/best-esim-japan" style={inline}>best eSIM for Japan</Link> comparison.
              </p>
            </section>

            {/* (A) First table: pick by what you need, with the page that answers it and the price band */}
            <section className={styles.comparisonSection} style={{ marginBottom: "2rem" }}>
              <span className={styles.sectionLabel}>Pick by need</span>
              <h2 className={styles.sectionTitle}>Which Japan eSIM should I buy, and what does it cost?</h2>
              <p className={styles.bodyText}>
                Simbye unless you need a Japanese phone number (Sakura Mobile) or already book on Klook. Each row links to
                the guide that answers that need; the Osaka and Kyoto rows go to the city guide, because one Japan eSIM
                covers both.
              </p>
              <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
                <div className={styles.tableScroll}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>You want</th>
                        <th>Pick</th>
                        <th>Price band</th>
                        <th>Read next</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {goalRows.map((row, i) => (
                        <tr key={i}>
                          <td className={styles.tdProvider} style={{ minWidth: "150px" }}>{row.goal}</td>
                          <td className={styles.tdBestFor} style={{ minWidth: "170px" }}>{i === 0 ? <strong>{row.pick}</strong> : row.pick}</td>
                          <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "230px" }}>{row.band}</td>
                          <td style={{ fontSize: "0.82rem", minWidth: "160px" }}>{row.read}</td>
                          <td><CtaLink cta={row.cta} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className={styles.bodyText} style={muted}>
                Last checked: {TABLE_CHECKED} (Sakura Mobile Voice + Data and 90-day prices); Simbye and the other
                providers&apos; prices from each provider&apos;s own site, {pricesCheckedIso}; povo Osaka eSIM{" "}
                {POVO_CHECKED}. Official pages:{" "}
                <a href="https://simbye.com/products/esim-japan" target="_blank" rel="noopener noreferrer">simbye.com/products/esim-japan</a> ·{" "}
                <a href="https://www.sakuramobile.jp/travel/esim/" target="_blank" rel="noopener noreferrer">sakuramobile.jp/travel/esim</a> ·{" "}
                <a href="https://povo.jp/osaka-esim/en/" target="_blank" rel="noopener noreferrer">povo.jp/osaka-esim/en</a>. Affiliate links.
              </p>
            </section>

            {/* Getting one: the steps live on how-to-set-up-esim-japan */}
            <section className={styles.bodySection} style={{ marginBottom: "1.5rem" }}>
              <h2 className={styles.sectionTitle}>Where are the steps to get one before I fly?</h2>
              <p className={styles.bodyText}>
                In <Link href="/guides/esim/how-to-set-up-esim-japan" style={inline}>how to get an eSIM for Japan</Link> (checklist, where to buy, 5 steps):
                buy it online before you fly, scan the QR code on Wi-Fi at home, then switch the line on and turn on data
                roaming for it when you land. Check first that your phone takes an eSIM and is carrier-unlocked; how
                much data your days need is in{" "}
                <Link href="/guides/esim/japan-esim-data-plans" style={inline}>Japan eSIM data plans</Link>.
              </p>
            </section>

            {/* Buy buttons: Klook eSIM 20%, Simbye 25% */}
            <BookingEsimCard lead="Buy your Japan eSIM before you fly" />
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", margin: "-1rem 0 2.5rem" }}>
              Need a Japanese phone number?{" "}
              <a href={sakura.affiliateUrl} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Sakura Mobile Voice + Data eSIM →
              </a>{" "}
              <span style={{ color: "var(--text-muted)" }}>(affiliate link)</span>
            </p>

            {/* (B) After you land vs before you fly */}
            <section className={styles.comparisonSection} style={{ marginBottom: "2rem" }}>
              <span className={styles.sectionLabel}>Airport or before you fly</span>
              <h2 className={styles.sectionTitle}>Can I buy an eSIM after I arrive in Japan?</h2>
              <p className={styles.bodyText}>{faqItems[2].a}</p>
              <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
                <div className={styles.tableScroll}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Option</th>
                        <th>Price</th>
                        <th>Wait on arrival</th>
                        <th>Hours</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {arriveRows.map((row) => (
                        <tr key={row.option}>
                          <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{row.option}</td>
                          <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "170px" }}>{row.price}</td>
                          <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "180px" }}>{row.wait}</td>
                          <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.hours}</td>
                          <td>{row.cta ? <CtaLink cta={row.cta} /> : null}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className={styles.bodyText} style={muted}>
                Last checked: {AIRPORT_CHECKED} (airport counters, machines and hours; Sakura Mobile prices and pickup
                counters); {pricesCheckedIso} (eSIM prices). Official pages: narita-airport.jp/en/service/internet/rental ·
                tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html ·
                kansai-airport.or.jp/en/service/internet/rental-wifi-sim · sakuramobile.jp/travel ·
                sakuramobile.jp/travel/pickup-return. Every counter by terminal, plus New Chitose and Fukuoka, is in{" "}
                <Link href="/guides/esim/japan-airport-sim-cards" style={inline}>Japan airport SIM cards</Link>; from KIX
                into the city, see <Link href="/guides/transport/osaka-airport-transfer" style={inline}>Kansai Airport to Osaka</Link>.
              </p>
            </section>

            {/* The city queries ("esim osaka", "esim kyoto") belong to japan-esim-osaka; this hub only routes them. */}
            <p className={styles.bodyText} style={{ fontSize: "0.86rem", marginBottom: "2rem" }}>
              Staying in Osaka, Kyoto or Nara, or landing at Kansai or Itami? One Japan eSIM covers all of it; prices
              for a week and what the two airports sell are in{" "}
              <Link href="/guides/esim/japan-esim-osaka" style={inline}>eSIM Osaka and Kyoto</Link>.
            </p>
          </>
        }
        picks={
          <>
          {/* (1) Pick by use */}
          <section className={styles.comparisonSection} style={{ marginTop: "2.5rem" }}>
            <span className={styles.sectionLabel}>Pick by trip</span>
            <h2 className={styles.sectionTitle}>Which Japan eSIM suits a short trip, a student or a family?</h2>
            <p className={styles.bodyText}>
              Simbye if you are not sure, because it has the lowest list prices compared here; Sakura Mobile if you need
              a Japanese phone number. Each row links to the guide that goes deeper, and the{" "}
              <Link href="/guides/esim/best-esim-japan" style={inline}>best eSIM for Japan</Link> page compares all six
              providers on 7-day and 15-day price, network, phone number and tethering in one table.
            </p>
            <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
              <div className={styles.tableScroll}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Your trip</th>
                      <th>Pick</th>
                      <th>Why (prices checked {pricesChecked})</th>
                      <th>Read next</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {useRows.map((row) => (
                      <tr key={row.use}>
                        <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{row.use}</td>
                        <td className={styles.tdBestFor} style={{ minWidth: "170px" }}>{row.pick}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "260px" }}>{row.why}</td>
                        <td style={{ fontSize: "0.82rem", minWidth: "150px" }}>{row.read}</td>
                        <td><CtaLink cta={row.cta} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className={styles.bodyText} style={muted}>
              Last checked: {pricesCheckedIso} (prices); {FACTS_CHECKED} (Sakura Mobile phone number, 2+ eSIM discount
              and KIX pickup; Kansai Airport SIM machines and counters). Official pages: simbye.com/products/esim-japan ·
              sakuramobile.jp/travel/esim · sakuramobile.jp/travel/pickup-return ·
              kansai-airport.or.jp/en/service/internet/rental-wifi-sim · the Klook listing &ldquo;{klookEsim.listingTitle}&rdquo;.
              Affiliate links.
            </p>
          </section>

          {/* (2) Summary of the comparison — the full one lives on best-esim-japan. */}
          <section className={styles.comparisonSection}>
            <span className={styles.sectionLabel}>Japan eSIM comparison</span>
            <h2 className={styles.sectionTitle}>Which Japan eSIM is cheapest in 2026?</h2>
            <p className={styles.bodyText}>
              Simbye: {CHEAPEST ? providerPlan(CHEAPEST) : "—"} is the cheapest plan of the five below, and its 10 GB
              plan is {label(S10)}. Only Sakura Mobile sells a phone number. Network, tethering and the pick for each
              kind of trip are in the{" "}
              <Link href="/guides/esim/best-esim-japan" style={inline}>Best eSIM for Japan</Link> comparison.
            </p>
            <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
              <div className={styles.tableScroll}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>eSIM</th>
                      <th>Price range</th>
                      <th>Data</th>
                      <th>Japanese phone number</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {summaryRows.map((row) => (
                      <tr key={row.id}>
                        <td className={styles.tdProvider} style={{ minWidth: "120px" }}>{getProvider(row.id).name}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "120px" }}>{priceBand(row.id)}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "140px" }}>{dataRange(row.id)}</td>
                        <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "160px" }}>{row.number}</td>
                        <td>
                          {row.cta ? (
                            <CtaLink cta={row.cta} />
                          ) : (
                            <Link href="/guides/esim/best-esim-japan" className={styles.tdLink}>Compare →</Link>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className={styles.bodyText} style={muted}>
              Last checked: {pricesCheckedIso} (prices); phone-number terms {FACTS_CHECKED} (Simbye, Holafly, Sakura
              Mobile) and {SPECS_CHECKED_OTHERS} (Airalo, eSIM Go). Official pages: simbye.com/products/esim-japan ·
              breezesim.com/products/esim-japan · airalo.com/japan-esim · esim.holafly.com/esim-japan ·
              sakuramobile.jp/travel/esim. Klook eSIM is left out because its from-price names no plan; see{" "}
              <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                the Klook listing
              </KlookLink>{" "}
              for your dates. Every plan in price order is in the{" "}
              <Link href="/guides/esim/cheapest-esim-japan" style={inline}>cheapest eSIM for Japan</Link> ranking, and
              the median <Link href="/guides/esim/japan-esim-price-tracker" style={inline}>Japan eSIM cost</Link> per GB
              and per day, updated daily, in the price tracker.
              Holafly is not a partner of this site; its unlimited terms and the cheaper plans for the same days are in
              the <Link href="/guides/esim/holafly-japan-review" style={inline}>Holafly Japan review</Link>.
            </p>
          </section>

          {/* Question sections, each answered in the first sentence */}
          <section className={styles.bodySection}>
            <h2 className={styles.sectionTitle}>Do I need Sakura Mobile for a phone number?</h2>
            <p className={styles.bodyText}>{SAKURA_NUMBER_ANSWER}</p>
          </section>
          <section className={styles.bodySection}>
            <h2 className={styles.sectionTitle}>Will my phone work with a Japan eSIM?</h2>
            <p className={styles.bodyText}>
              {PHONE_ANSWER} How to check, network by network, is in{" "}
              <Link href="/guides/esim/does-esim-work-in-japan" style={inline}>Does eSIM work in Japan?</Link>; on an
              iPhone, see <Link href="/guides/esim/japan-esim-iphone" style={inline}>Japan eSIM on iPhone</Link> for the setup steps and which eSIM to buy.
            </p>
          </section>

          <PartnerPick
            label="Booking other things on Klook?"
            heading="One checkout for your eSIM and tickets"
            cta={{ href: klookEsim.url, label: klookEsim.ctaLabel }}
          >
            If you are already booking tickets or transport on Klook, its{" "}
            <PartnerTextLink href={klookEsim.url}>{klookEsim.name}</PartnerTextLink> keeps everything in one account.
            We leave it out of our rankings because its from-price names no plan, so compare it with
            the prices in our{" "}
            <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--text)", fontWeight: 600 }}>best eSIM for Japan</Link>{" "}
            comparison (which one to pick for each kind of trip) or every provider&apos;s price per GB on{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={{ color: "var(--text)", fontWeight: 600 }}>how much an eSIM costs in Japan</Link>{" "}
            before you buy. Then pick by what matters most: the{" "}
            <Link href="/guides/esim/cheapest-esim-japan" style={{ color: "var(--text)", fontWeight: 600 }}>cheapest eSIM for Japan</Link>, an{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={{ color: "var(--text)", fontWeight: 600 }}>unlimited data eSIM for Japan</Link>{" "}
            (price per day and speed caps; Holafly&apos;s price by day and hotspot limit are in the{" "}
            <Link href="/guides/esim/holafly-japan-review" style={{ color: "var(--text)", fontWeight: 600 }}>Holafly Japan review</Link>), a{" "}
            pocket WiFi rental for a group (per-day prices in{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" style={{ color: "var(--text)", fontWeight: 600 }}>pocket WiFi Japan</Link>), or a{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" style={{ color: "var(--text)", fontWeight: 600 }}>SIM card at the airport</Link> if your
            phone cannot take an eSIM. Not sure it can?{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={{ color: "var(--text)", fontWeight: 600 }}>Does eSIM work in Japan?</Link>{" "}
            lists each carrier&apos;s bands, the phones that take an eSIM and how to check yours is unlocked. On an iPhone, the{" "}
            <Link href="/guides/esim/japan-esim-iphone" style={{ color: "var(--text)", fontWeight: 600 }}>Japan eSIM on iPhone</Link>{" "}
            guide has the iOS setup steps, Apple&apos;s model list and which plan to buy. On a Samsung or Pixel, the{" "}
            <Link href="/guides/esim/japan-esim-android" style={{ color: "var(--text)", fontWeight: 600 }}>Japan eSIM for Android guide</Link>{" "}
            lists which models take an eSIM (Pixel 4, Galaxy S20 and SIM-free Xperia 1 V onward) and the menu to install it from. Staying a month or more, or need a Japanese phone number? Read our{" "}
            <Link href="/guides/esim/sakura-mobile-review" style={{ color: "var(--text)", fontWeight: 600 }}>Sakura Mobile review</Link>.
            Read advice on a forum? The{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" style={{ color: "var(--text)", fontWeight: 600 }}>best eSIM for Japan reddit</Link>{" "}
            page tests common Japan eSIM advice against today&apos;s prices.
          </PartnerPick>

          <section className={styles.faqSection} style={{ marginTop: "3rem" }}>
            <span className={styles.sectionLabel}>FAQ</span>
            <h2 className={styles.sectionTitle}>Japan eSIM FAQ</h2>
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
          </>
        }
      />
    </>
  );
}
