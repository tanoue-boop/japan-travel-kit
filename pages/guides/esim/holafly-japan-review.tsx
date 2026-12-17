import Head from "next/head";
import Link from "next/link";
import type { ReactNode } from "react";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import EsimBrandCompare from "../../../components/EsimBrandCompare";
import KlookLink from "../../../components/KlookLink";
import styles from "../../../styles/BestEsimJapan.module.css";
import {
  cheapestUnlimited,
  formatUsd,
  getProvider,
  latestCheckedAt,
  plansFor,
  priceFromLabel,
  pricesCheckedLabel,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { esimSpec } from "../../../lib/esim-specs";
import { klookEsim } from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, SIMBYE_JAPAN_DISCOUNT_URL } from "../../../lib/simbye";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaTop } from "../../../components/EsimCta";

const ROUTE = "/guides/esim/holafly-japan-review";

/**
 * 2026-11-15 (task-jtk-20261115-R02): this page is the one Holafly page. "Holafly review",
 * "does Holafly work in Japan", "Holafly unlimited" and "Holafly price" all land here;
 * /guides/esim/holafly-vs-esim-go-japan and /guides/esim/does-holafly-work-in-japan 301 here
 * (lib/redirects.js). airalo-vs-holafly-japan keeps only the "Airalo vs Holafly" comparison.
 *
 * Holafly runs no affiliate programme this site can join (impact: Airalo only, checked
 * 9 Oct 2026; Holafly not pursued, 23 Oct 2026). Holafly is described from its own Japan
 * page and never linked; the buttons are Simbye, Klook eSIM and Sakura Mobile.
 */
/*
 * 2026-11-22 (task-jtk-20261122-R06): title and H1 now lead with "Holafly Japan eSIM Review",
 * the form the top results use. The comparison table names Holafly vs Klook eSIM vs Simbye vs
 * Airalo (7 and 15 days, network, hotspot, phone number), with the Simbye/Klook card under it.
 * Holafly's page now words the hotspot as "1 GB of shareable data for each day purchased, with
 * no daily limits" (a 7-day plan = 7 GB to share), so "capped at 1 GB a day" was replaced.
 */
/*
 * 2026-11-30 (task-jtk-20261130-R06): first paragraph now opens "Holafly's Japan eSIM is unlimited
 * data from $11.90 for 3 days and $20.50 for 5 days on KDDI and SoftBank". The at-a-glance H2 carries
 * "Holafly's digital SIM card for Japan" (the top GSC query, also landing from German, Portuguese and
 * French searches; no translations, no hreflang) with every trip length as its own row. The
 * comparison is now "Holafly vs cheaper Japan eSIMs" at the same 7 and 15 days with eSIM Go added,
 * and the question H2s are Is Holafly good / Which network / Can you hotspot / Is it worth it.
 * Holafly's Japan page re-read 30 Nov 2026: prices unchanged ($11.90 3d … $73.90 30d), networks
 * "KDDI / Softbank", 1 GB of shareable data per day purchased, Fair Usage Policy max one day, no number.
 */
/*
 * 2026-12-08 (task-jtk-20261208-R05): title is "Holafly Japan eSIM Review 2026: Price per Day & Network"
 * (55 chars; "& Alternatives" would push it past 60). Holafly's Japan page re-read 8 Dec 2026: the plan
 * picker now sells any length from 1 to 90 days (USD and EUR read from the page's plan data), so a
 * price-per-day table with the official 1/3/5/7/10/15/30/90-day prices sits under the at-a-glance
 * table. The comparison is now the task's four: Holafly vs Klook eSIM vs Simbye vs Sakura Mobile at
 * 7 and 15 days, conclusion row first, with Simbye / Klook eSIM / Sakura Mobile buttons under it.
 * FAQ: Is Holafly good for Japan / Does Holafly work on Docomo, SoftBank or au / Is Holafly
 * unlimited really unlimited / hotspot / price per day.
 */
const TITLE = "Holafly Japan eSIM Review 2026: Price per Day & Network";
const H1 = "Holafly Japan eSIM Review 2026: Price per Day & Network";

/** Holafly's Japan page (esim.holafly.com/esim-japan/) re-read on this date; Simbye and Sakura Mobile terms 15 Nov. */
const FACTS_CHECKED = "2026-12-08";
const FACTS_CHECKED_LABEL = "8 Dec 2026";

/**
 * Holafly's own Japan prices by plan length, from the plan data on esim.holafly.com/esim-japan/
 * (USD and EUR fields), read 8 Dec 2026. Any whole number of days from 1 to 90 can be bought;
 * these are the lengths travellers search for. First table row is the conclusion.
 */
const HOLAFLY_DAY_PRICES = [
  { days: 1, usd: 3.9, eur: 3.79 },
  { days: 3, usd: 11.9, eur: 11.37 },
  { days: 5, usd: 20.5, eur: 18.5 },
  { days: 7, usd: 27.5, eur: 25.5 },
  { days: 10, usd: 36.5, eur: 33.9 },
  { days: 15, usd: 50.5, eur: 46.9 },
  { days: 30, usd: 73.9, eur: 68.9 },
  { days: 90, usd: 138.9, eur: 128.9 },
];
const eur = (n: number) => `€${n.toFixed(2)}`;
const HOLAFLY_OFFICIAL = "esim.holafly.com/esim-japan";
const HOTSPOT = "1 GB of hotspot data per day purchased (7 GB on a 7-day plan), shareable at any pace";

const pricesCheckedAt = pricesCheckedLabel();
const pricesCheckedIso = (latestCheckedAt() ?? "").slice(0, 10);
const usd = (p: EsimPlan | null | undefined) => (p ? formatUsd(p.priceUsd) : "—");

/** The unlimited plan of exactly `days` days, or null. */
const unlimitedFor = (id: EsimProviderId, days: number) =>
  plansFor(id).find((p) => p.unlimited && p.days === days) ?? null;

const holaflyPlans = plansFor("holafly");
const H_MIN = holaflyPlans[0] ?? null;
const H_MAX = holaflyPlans[holaflyPlans.length - 1] ?? null;
const H7 = unlimitedFor("holafly", 7);
const H15 = unlimitedFor("holafly", 15);
const H30 = unlimitedFor("holafly", 30);
const S7 = unlimitedFor("simbye", 7);
const S15 = unlimitedFor("simbye", 15);
const S_CHEAPEST_UNL = cheapestUnlimited("simbye", 7);
const sakura = getProvider("sakura");

const withCode = (p: EsimPlan | null) =>
  p?.discountedUsd ? ` (${formatUsd(p.discountedUsd)} with code ${SIMBYE_DISCOUNT_CODE})` : "";

// Meta description: answer + where the buttons are. 120–155 characters.
const DESC = `Holafly Japan eSIM review: unlimited data on KDDI/SoftBank (not docomo), $3.90 for 1 day, ${usd(H7)} for 7 days, 1 GB/day hotspot, no number. Cheaper picks.`;

const inline = { color: "var(--accent)", fontWeight: 600 } as const;
const muted = { marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.6 } as const;

// ---------------------------------------------------------------------------
// Buttons: existing affiliate constants only. Holafly gets no link.
// ---------------------------------------------------------------------------
type Cta = "simbye" | "klook" | "sakura" | "airalo" | "esimgo" | "none";

function CtaLink({ cta }: { cta: Cta }) {
  if (cta === "airalo") {
    return (
      <a href={getProvider("airalo").affiliateUrl} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
        Get Airalo →
      </a>
    );
  }
  if (cta === "esimgo") {
    return (
      <a href={getProvider("esimgo").affiliateUrl} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
        Get eSIM Go →
      </a>
    );
  }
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
  if (cta === "simbye") {
    return (
      <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
        Get Simbye eSIM →
      </a>
    );
  }
  return <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Not a partner — no link</span>;
}

/// (1) Holafly's digital SIM card for Japan at a glance. The first row is the conclusion (who it suits).
const glanceRows: { item: string; value: ReactNode }[] = [
  {
    item: "Who it suits",
    value: `One phone that streams or uploads all day and wants no daily full-speed threshold. For most trips Simbye's unlimited plan costs less (${usd(S7)} vs ${usd(H7)} for 7 days), and for a tethered laptop the 1 GB-a-day hotspot allowance is tight.`,
  },
  { item: "Price", value: `Any 1 to 90 days: $3.90 for 1 day, ${usd(H7)} for 7, ${usd(H15)} for 15, ${usd(H30)} for 30 (per-day table below)` },
  { item: "Data", value: "Unlimited only — Holafly sells no fixed-GB Japan plan" },
  { item: "Network", value: `KDDI (au) and SoftBank, not NTT docomo; 5G where available, otherwise 4G/LTE` },
  {
    item: "Fair usage",
    value: "No daily full-speed threshold published; a Fair Usage Policy can reduce speed for no more than one day, then it resets",
  },
  { item: "Hotspot / tethering", value: `Yes, ${HOTSPOT}` },
  { item: "Phone number", value: "No — data only, no Japanese number for calls or SMS (calls via WhatsApp and other apps)" },
  { item: "Plan starts", value: "When the eSIM first connects to a supported network in Japan; each day runs a full 24 hours" },
];

// (2) Holafly vs Klook eSIM vs Simbye vs Sakura Mobile, same 7 and 15 days. A conclusion row precedes these.
type AltRow = {
  name: string;
  d7: ReactNode;
  d15: ReactNode;
  data: string;
  network: string;
  hotspot: string;
  number: string;
  cta: Cta;
};
const A7 = unlimitedFor("airalo", 7);
const G7 = unlimitedFor("esimgo", 7);
const K7 = unlimitedFor("sakura", 7);
const K15 = unlimitedFor("sakura", 15);
const altRows: AltRow[] = [
  {
    name: "Simbye",
    d7: `${usd(S7)}${withCode(S7)}`,
    d15: `${usd(S15)}${withCode(S15)}`,
    data: "Unlimited: 2 GB a day at full speed, then 1 Mbps",
    network: "NTT docomo, KDDI (au), SoftBank, Rakuten Mobile",
    hotspot: "Allowed on every Japan plan",
    number: "No — data only",
    cta: "simbye",
  },
  {
    name: "Klook eSIM",
    d7: klookEsim.priceUnknownLabel,
    d15: klookEsim.priceUnknownLabel,
    data: "Unlimited plans: high speed up to 10 GB a day, then 128 kbps",
    network: klookEsim.specNetwork,
    hotspot: klookEsim.specTethering,
    number: klookEsim.specPhoneNumber,
    cta: "klook",
  },
  {
    name: "Sakura Mobile",
    d7: usd(K7),
    d15: usd(K15),
    data: "Unlimited on the phone (au plan)",
    network: "au (KDDI) on unlimited; docomo on 3 GB-a-day plans",
    hotspot: esimSpec("sakura").tetheringShort + " (6 GB on 7 days, 15 GB on 15)",
    number: "Only on the separate Voice + Data eSIM",
    cta: "sakura",
  },
  {
    name: "Holafly",
    d7: usd(H7),
    d15: usd(H15),
    data: "Unlimited; Fair Usage Policy can slow it for up to 1 day",
    network: "KDDI (au), SoftBank",
    hotspot: "1 GB per day purchased (7 GB on 7 days)",
    number: "No — data only",
    cta: "none",
  },
];

// Question headings: each answered in the first one or two sentences.
const HOLAFLY_DIGITAL_SIM = `Holafly's digital SIM card for Japan is its Japan eSIM: a SIM profile you install from a QR code or the Holafly app instead of a plastic card, with unlimited data on ${getProvider("holafly").network}, ${HOTSPOT}, and no Japanese phone number. It costs ${usd(H_MIN)} for ${H_MIN?.days ?? 3} days to ${usd(H_MAX)} for ${H_MAX?.days ?? 30} days (Holafly's Japan page, checked ${FACTS_CHECKED_LABEL}).`;
const HOLAFLY_GOOD = `Yes, for a phone that uses a lot of data: Holafly's Japan eSIM is unlimited, runs on ${getProvider("holafly").network} with 5G where available, and publishes no daily full-speed threshold. Its weak points are price (${usd(H7)} for 7 days against ${usd(S7)} on Simbye), 1 GB of hotspot data per day purchased and no phone number (Holafly's Japan page, checked ${FACTS_CHECKED_LABEL}).`;
const HOLAFLY_NETWORK = `Holafly works on SoftBank and au (KDDI) in Japan, not on NTT docomo — its Japan page lists "Networks: KDDI / Softbank", on 5G where available and 4G/LTE elsewhere (checked ${FACTS_CHECKED_LABEL}). Older reviews that name only SoftBank predate the KDDI listing; for docomo coverage, Simbye connects to docomo, au, SoftBank and Rakuten Mobile.`;
const HOLAFLY_PER_DAY = `Holafly costs $3.90 for 1 day, $27.50 for 7 days ($3.93 a day), $50.50 for 15 ($3.37 a day), $73.90 for 30 ($2.46 a day) and $138.90 for 90 ($1.54 a day), all unlimited (USD, Holafly's Japan page, checked ${FACTS_CHECKED_LABEL}). Any whole number of days from 1 to 90 can be bought, and the per-day price falls on longer plans.`;
const HOLAFLY_HOTSPOT = `Yes, but with a limit: Holafly gives 1 GB of shareable hotspot data for each day purchased, with no daily cap on how fast you use it, so a 7-day plan has 7 GB to share and a 15-day plan 15 GB (Holafly's Japan page, checked ${FACTS_CHECKED_LABEL}). Data used on the phone itself stays unlimited.`;
const HOLAFLY_UNLIMITED = `On the phone itself, yes, with two limits: hotspot sharing is ${HOTSPOT}, and Holafly's Japan page says a Fair Usage Policy can reduce speed for no more than one day before it resets (checked ${FACTS_CHECKED_LABEL}).`;
const HOLAFLY_WORTH = `Only if you want unlimited data with no daily full-speed threshold and will pay more for it: 7 days is ${usd(H7)} on Holafly against ${usd(S7)} on Simbye${withCode(S7)} and ${usd(G7)} on eSIM Go (prices checked ${pricesCheckedAt}). For maps, messaging and social media, a fixed-data plan covers most trips for less.`;

const faqItems = [
  { q: "Is Holafly good for Japan?", a: HOLAFLY_GOOD },
  { q: "Does Holafly work on Docomo, SoftBank or au?", a: HOLAFLY_NETWORK },
  { q: "Is Holafly unlimited really unlimited in Japan?", a: HOLAFLY_UNLIMITED },
  { q: "Can you hotspot with Holafly in Japan?", a: HOLAFLY_HOTSPOT },
  { q: "How much is Holafly per day in Japan?", a: HOLAFLY_PER_DAY },
];

const setupSteps = [
  {
    title: "Check your phone takes an eSIM and is carrier-unlocked",
    desc: "Holafly, like every eSIM here, needs an eSIM-compatible phone that is not locked to your home carrier.",
  },
  {
    title: "Buy and install before you fly",
    desc: "Holafly installs from the app or an emailed QR code: Settings → Cellular (or Mobile Data) → Add eSIM. Install on Wi-Fi at home.",
  },
  {
    title: "Turn it on when you land",
    desc: "Holafly's Japan page says the plan begins once you arrive and turn the eSIM on, and that data roaming must be enabled on the eSIM line.",
  },
  {
    title: "Keep your home SIM for calls only",
    desc: "Set the eSIM as the data line. Leaving your home SIM's data on can trigger roaming charges from your home carrier.",
  },
];

const commonIssues = [
  { problem: "No signal on arrival", fix: "Check data roaming is on for the eSIM line, then toggle airplane mode off and on to force it onto a network." },
  { problem: "Slow speed for a day", fix: "Holafly says a Fair Usage Policy can reduce speed for no more than one day; it resets the next day." },
  { problem: "Laptop hotspot stops working", fix: "Holafly's hotspot allowance is 1 GB per day purchased, so a 7-day plan has 7 GB to share in total. For a tethered laptop, a plan with a larger hotspot allowance fits better." },
  { problem: "Can't install", fix: "Your phone may be carrier-locked or not eSIM-compatible. Ask your home carrier to unlock it before you travel." },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const th = { textAlign: "left" } as const;

export default function HolaflyJapanReviewPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={`https://www.japan-travel-kit.com${ROUTE}`} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={`https://www.japan-travel-kit.com${ROUTE}`} />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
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
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated }),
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
          <span className={styles.breadCurrent}>Holafly Japan eSIM Review</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Prices checked {pricesCheckedAt}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            What Holafly&apos;s unlimited Japan eSIM includes, what it costs by trip length, and the cheaper plans for
            the same days.
          </p>
          <div className={styles.heroBadges}>
            {["Prices checked daily", "Official terms side by side", "Not a Holafly partner"].map((t) => (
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
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links (Simbye, Klook,
            Sakura Mobile, Airalo). This site may earn a commission at no extra cost to you. Holafly is not a partner
            and is not linked.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <EsimPageAnswer route={ROUTE} />

        <EsimCtaTop />

        {/* (1) At a glance */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>At a glance</span>
          <h2 className={styles.sectionTitle}>What is Holafly&apos;s digital SIM card for Japan? Price, network and limits</h2>
          <p className={styles.bodyText}>{HOLAFLY_DIGITAL_SIM}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th style={th}>Holafly Japan eSIM</th>
                    <th style={th}>What Holafly&apos;s Japan page says</th>
                  </tr>
                </thead>
                <tbody>
                  {glanceRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={muted}>
            <strong>Last checked: {FACTS_CHECKED}</strong> (terms and prices on Holafly&apos;s Japan page, USD; prices
            re-read daily, latest {pricesCheckedIso}). Official page: https://{HOLAFLY_OFFICIAL}/ (not linked — Holafly is
            not a partner of this site).
          </p>
        </section>

        {/* Price per day — Holafly's own prices, first row is the conclusion */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>How much is Holafly per day in Japan?</h2>
          <p className={styles.bodyText}>{HOLAFLY_PER_DAY}</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th style={th}>Holafly Japan plan (unlimited)</th>
                    <th>USD</th>
                    <th>EUR</th>
                    <th>Per day (USD)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Conclusion</td>
                    <td colSpan={3}>
                      A week is $27.50 ($3.93 a day); the per-day price only drops below $3.40 from 15 days, and 90 days
                      is the lowest at $1.54 a day.
                    </td>
                  </tr>
                  {HOLAFLY_DAY_PRICES.map((p) => (
                    <tr key={p.days}>
                      <td className={styles.tdProvider}>{p.days} {p.days === 1 ? "day" : "days"}</td>
                      <td className={styles.tdPrice}>{formatUsd(p.usd)}</td>
                      <td>{eur(p.eur)}</td>
                      <td>{formatUsd(p.usd / p.days)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={muted}>
            <strong>Last checked: {FACTS_CHECKED}</strong> (plan prices in USD and EUR on Holafly&apos;s Japan page; any
            length from 1 to 90 days can be chosen). Official page: https://{HOLAFLY_OFFICIAL}/
          </p>
        </section>

        {/* Holafly vs Klook eSIM vs Simbye vs Sakura Mobile, same days. Conclusion row first. */}
        <section className={styles.comparisonFeature}>
          <span className={styles.sectionLabel}>Alternatives</span>
          <h2 className={styles.sectionTitle}>Is there a cheaper alternative to Holafly for Japan?</h2>
          <p className={styles.bodyText}>
            Yes: Simbye&apos;s unlimited plan is {usd(S7)} for 7 days and {usd(S15)} for 15, against {usd(H7)} and{" "}
            {usd(H15)} on Holafly, on all four Japanese networks, and code {SIMBYE_DISCOUNT_CODE} takes{" "}
            {SIMBYE_DISCOUNT_PERCENT}% off. Sakura Mobile costs more but is the only one of the four with a Japanese
            number (Voice + Data eSIM); Klook eSIM fits if your tickets are already on Klook.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Holafly vs Klook eSIM vs Simbye vs Sakura Mobile</th>
                    <th>7 days</th>
                    <th>15 days</th>
                    <th>Data</th>
                    <th>Network</th>
                    <th>Hotspot / tethering</th>
                    <th>Phone number</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Conclusion</td>
                    <td colSpan={7}>
                      Simbye is the cheapest unlimited plan and the only one on docomo, au, SoftBank and Rakuten; Sakura
                      Mobile for a Japanese number; Holafly only if you want no daily full-speed threshold on one phone.
                    </td>
                  </tr>
                  {altRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice}>{row.d7}</td>
                      <td className={styles.tdPrice}>{row.d15}</td>
                      <td>{row.data}</td>
                      <td>{row.network}</td>
                      <td>{row.hotspot}</td>
                      <td>{row.number}</td>
                      <td><CtaLink cta={row.cta} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={muted}>
            <strong>Last checked: 2026-12-08</strong> (Holafly&apos;s Japan page; Simbye and Sakura Mobile terms on their
            Japan pages 15 Nov 2026); USD prices re-read daily from each provider&apos;s site, latest {pricesCheckedIso}.
            Klook eSIM terms from its listing &ldquo;{klookEsim.listingTitle}&rdquo;, read {klookEsim.specsCheckedAt};
            Klook prices change by plan and date, so open the listing for today&apos;s price. Official pages:
            https://{HOLAFLY_OFFICIAL}/ · https://simbye.com/products/esim-japan ·
            https://www.sakuramobile.jp/travel/esim/ ·
            https://www.klook.com/en-US/activity/109393-japan-esim-high-speed-internet-qr-code-voucher/. Affiliate links
            except Holafly. Saily, Ubigi and Japan Wireless eSIM sit beside Holafly in the{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" style={{ color: "var(--accent)", fontWeight: 600 }}>best eSIM for Japan Reddit picks</Link>,
            with each one&apos;s daily cap.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1rem" }}>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye ({SIMBYE_DISCOUNT_PERCENT}% off with {SIMBYE_DISCOUNT_CODE}) →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
            <a href={sakura.affiliateUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Get Sakura Mobile →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Outside these four, eSIM Go&apos;s week of unlimited is {usd(G7)} and Airalo&apos;s {usd(A7)}, with Airalo
            fixed-data plans from {priceFromLabel("airalo")} (Moshi Moshi or Asialink: see the{" "}
            <Link href="/guides/esim/airalo-japan-review" style={inline}>Airalo eSIM for Japan</Link> review). All six
            providers are ranked in the{" "}
            <Link href="/guides/esim/best-esim-japan" style={inline}>best eSIM for Japan</Link> guide.
          </p>
        </section>

        {/* Q1 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Review</span>
          <h2 className={styles.sectionTitle}>Is Holafly good for Japan?</h2>
          <p className={styles.bodyText}>{HOLAFLY_GOOD}</p>
          <p className={styles.bodyText}>
            It works across Japan without switching eSIMs; Holafly&apos;s own page notes coverage can be weaker in
            mountains, forests and outlying islands such as parts of the Yakushima hiking trails. If a common problem
            comes up, the fix is usually in the table below.
          </p>
          <h2 className={styles.sectionTitle} style={{ marginTop: "1.6rem" }}>Does Holafly work on Docomo, SoftBank or au?</h2>
          <p className={styles.bodyText}>{HOLAFLY_NETWORK}</p>
          <p className={styles.bodyText}>
            KDDI (au) and SoftBank cover the cities and the main tourist routes. Simbye adds NTT docomo and Rakuten
            Mobile to those two, which is the wider choice if your route leaves the main corridors; the networks are
            compared in{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={inline}>does an eSIM work in Japan</Link>.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1.2rem" }}>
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

        {/* Q2 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Hotspot</span>
          <h2 className={styles.sectionTitle}>Can you hotspot with Holafly in Japan?</h2>
          <p className={styles.bodyText}>{HOLAFLY_HOTSPOT}</p>
          <p className={styles.bodyText}>
            For a laptop tethered most of the day that runs out fast. Simbye allows hotspot use on every Japan plan,
            eSIM Go states tethering on every Japan plan at no extra cost, and Sakura Mobile&apos;s unlimited plans set
            one hotspot allowance for the trip (6 GB on 7 days, 15 GB on 15).
          </p>
          <h2 className={styles.sectionTitle} style={{ marginTop: "1.6rem" }}>Is Holafly unlimited really unlimited in Japan?</h2>
          <p className={styles.bodyText}>
            {HOLAFLY_UNLIMITED}
          </p>
          <p className={styles.bodyText}>
            So it suits one phone that streams a lot, not a laptop tethered all day. Simbye&apos;s unlimited plan gives
            2 GB a day at full speed and then 1 Mbps; Sakura Mobile&apos;s au plan lists high speed as unlimited with a
            hotspot allowance by plan length. Every unlimited plan&apos;s threshold is in the{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={inline}>unlimited data eSIM for Japan</Link> comparison.
          </p>
        </section>

        {/* Q4 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Verdict</span>
          <h2 className={styles.sectionTitle}>Is Holafly worth it for Japan?</h2>
          <p className={styles.bodyText}>
            {HOLAFLY_WORTH} See the{" "}
            <Link href="/guides/esim/cheapest-esim-japan" style={inline}>cheapest eSIM for Japan</Link>; Holafly&apos;s 7-day price
            against every other plan per GB and per day is in{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={inline}>how much is an eSIM in Japan</Link>.
          </p>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>In Holafly&apos;s favour</p>
              <ul className={styles.pickList}>
                <li><span className={styles.proIcon}>+</span>No daily full-speed threshold published for the phone</li>
                <li><span className={styles.proIcon}>+</span>Two networks: {getProvider("holafly").network}</li>
                <li><span className={styles.proIcon}>+</span>Plan starts when you turn it on in Japan</li>
                <li><span className={styles.proIcon}>+</span>24/7 customer support, per its Japan page</li>
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>Against it</p>
              <ul className={styles.pickList}>
                <li><span className={styles.conIcon}>−</span>Unlimited only, so no cheap small plan</li>
                <li><span className={styles.conIcon}>−</span>Hotspot limited to 1 GB per day purchased</li>
                <li><span className={styles.conIcon}>−</span>Fair Usage Policy can slow it for up to a day</li>
                <li><span className={styles.conIcon}>−</span>Data only, no Japanese phone number</li>
              </ul>
            </div>
          </div>
        </section>

        <EsimBrandCompare brand="holafly" />

        {/* Holafly vs Airalo, short — the head-to-head lives on its own page */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Comparison</span>
          <h2 className={styles.sectionTitle}>Holafly vs Airalo for Japan</h2>
          <p className={styles.bodyText}>
            Airalo&apos;s 7-day unlimited plan is {usd(unlimitedFor("airalo", 7))} against {usd(H7)} on Holafly, and
            Airalo also sells fixed-data plans from {priceFromLabel("airalo")}. The full head-to-head is in{" "}
            <Link href="/guides/esim/airalo-vs-holafly-japan" style={inline}>Airalo vs Holafly Japan</Link>.
          </p>
          <a href={getProvider("airalo").affiliateUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            Get Airalo unlimited eSIM →
          </a>
        </section>

        {/* Setup steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Setup guide</span>
          <h2 className={styles.sectionTitle}>How to set up a Holafly eSIM for Japan</h2>
          <div className={styles.stepsList}>
            {setupSteps.map((step, i) => (
              <div key={step.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p style={muted}>
            Step-by-step screenshots for any eSIM:{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={inline}>how to set up an eSIM for Japan</Link>.
          </p>
        </section>

        {/* Choose-and-book block */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Before you fly</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
              Buy and install the eSIM at home on Wi-Fi, then switch it on when you land. Unlimited for a week starts at{" "}
              {usd(S_CHEAPEST_UNL)} on Simbye{withCode(S_CHEAPEST_UNL)}.
            </p>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye unlimited →
            </a>
            <p style={muted}>
              Or{" "}
              <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" style={inline}>
                {klookEsim.ctaLabel}
              </KlookLink>{" "}
              ·{" "}
              <a href={sakura.affiliateUrl} target="_blank" rel="sponsored nofollow noopener" style={inline}>
                Get Sakura Mobile →
              </a>
              . Affiliate links.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Holafly Japan FAQ</h2>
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
            {[
              { href: "/guides/esim/best-esim-japan", title: "Best eSIM for Japan 2026" },
              { href: "/guides/esim/japan-esim-unlimited", title: "Japan eSIM with unlimited data, compared" },
              { href: "/guides/esim/airalo-vs-holafly-japan", title: "Airalo vs Holafly Japan" },
              { href: "/guides/esim/simbye-japan-review", title: "Simbye Japan Review 2026: Prices, Discount Code & Speed" },
              { href: "/guides/esim/sakura-mobile-review", title: "Sakura Mobile review" },
              { href: "/guides/esim", title: "Japan eSIM guide" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <path d="M15 2v4a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V2" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{r.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
