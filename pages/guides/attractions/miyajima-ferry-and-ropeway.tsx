import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import styles from "../../../styles/BestEsimJapan.module.css";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  hiroshimaMiyajimaFerryDayTour,
  hiroshimaMiyajimaJoinDayTour,
  jrKansaiHiroshimaAreaPass,
  klookEsim,
  miyajimaHotels,
  osakaHiroshimaMiyajimaPrivateDayTour,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Miyajima ferry and ropeway — entry page for "Miyajima ferry", "Miyajima ferry JR Pass",
 * "Miyajima ropeway price" and "Miyajima visitor tax". Added 8 Dec 2026 (task
 * jtk-20261208-02), on the kyoto-nishiki-market-food-tour layout.
 *
 * How it differs from its neighbours:
 *  - hiroshima-miyajima-day-trip is the day plan (Peace Park + island, tour or DIY);
 *    this page is the tickets: the two ferries, the visitor tax and the ropeway;
 *  - hiroshima-2-day-itinerary is the overnight plan; kansai-hiroshima-area-pass is the
 *    pass. Both link here for the crossing itself.
 *
 * Sources (all node fetch, 8 Dec 2026):
 *  - jr-miyajimaferry.co.jp/en/fare/ — adult ¥200 one way (¥400 return), child 6–12 ¥100
 *    (fare image fare_2023@2x.png; the image's alt text still says ¥180 and is stale);
 *    "You can use your Japan Rail-Pass & JR-WEST Rail-Pass"; visitor tax ¥100 charged
 *    separately; IC cards accepted. /en/timetable/ — regular timetable, first from
 *    Miyajimaguchi 6:25, last 22:42; first from Miyajima 5:45, last 22:14; about 10 min;
 *    departures from Miyajimaguchi 9:10–16:10 are the Great Torii route.
 *  - miyajima-matsudai.co.jp/en/price.html — adult ¥200 one way / ¥400 return, child ¥100
 *    / ¥200; visitor tax ¥100 on the way in; cash, IC cards, contactless credit cards.
 *    /en/schedule.html — normal schedule first from Miyajima-guchi 7:15, last 20:35;
 *    first from Miyajima 7:00, last 20:15. Top page — 10-minute crossing, Hiroden
 *    Miyajima-guchi 1 minute on foot.
 *  - city.hatsukaichi.hiroshima.jp/soshiki/110/59551.html — Miyajima Visitor Tax since 1
 *    Oct 2023: ¥100 per entry or ¥500 for a year; added to the boat fare by the operator;
 *    exempt: preschool children, school trips, holders of disability certificates.
 *  - miyajima-ropeway.info/english/fare/ and the Japanese top page — adult ¥2,000 return /
 *    ¥1,100 one way, child (6–12) ¥1,000 / ¥550, 65+ ¥1,800 / ¥1,000; up 9:00–16:00,
 *    last down 16:30; no reservation days in Dec–Feb; closed for inspection 18 Jan – 1 Mar
 *    2027 (43 days, notice of 24 Nov 2026); Momijidani Line about 10 min, Shishiiwa Line
 *    about 4 min; free shuttle bus to Momijidani Station about every 20 min from 9:50;
 *    cashless only at Momijidani.
 *  - Tours/passes: Klook listings from the 28 Oct 2026 Hiroshima set in lib/klook-links.ts.
 *    No Klook price is printed.
 */

const TODAY = checkedLabel("2026-12-08");
const JR_FARE_URL = "https://jr-miyajimaferry.co.jp/en/fare/";
const JR_TIMETABLE_URL = "https://jr-miyajimaferry.co.jp/en/timetable/";
const MATSUDAI_FARE_URL = "https://www.miyajima-matsudai.co.jp/en/price.html";
const MATSUDAI_TIMETABLE_URL = "https://www.miyajima-matsudai.co.jp/en/schedule.html";
const TAX_URL = "https://www.city.hatsukaichi.hiroshima.jp/soshiki/110/59551.html";
const ROPEWAY_FARE_URL = "https://miyajima-ropeway.info/english/fare/";
const ROPEWAY_TOP_URL = "https://miyajima-ropeway.info/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} style={{ fontSize: "0.86rem", fontWeight: i === 0 ? 600 : undefined }}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** The two ferries side by side. Row 1 is the answer. */
const ferryRows: ReactNode[][] = [
  ["Answer", "JR if you hold a JR Pass or want the torii route; otherwise either", "¥200 each way on both, plus the ¥100 tax going in"],
  ["Adult fare", "¥200 one way, ¥400 return", "¥200 one way, ¥400 return"],
  ["Child fare (elementary school)", "¥100 one way, ¥200 return", "¥100 one way, ¥200 return"],
  ["Crossing time", "About 10 minutes", "About 10 minutes"],
  ["Japan Rail Pass / JR-WEST pass", "Valid", "Not valid (not a JR service)"],
  ["First / last from Miyajimaguchi", "6:25 / 22:42", "7:15 / 20:35"],
  ["First / last from Miyajima", "5:45 / 22:14", "7:00 / 20:15"],
  ["Daytime frequency", "Every 15 min (8:10–17:55)", "About every 15 min"],
  ["Great Torii route", "Departures from Miyajimaguchi 9:10–16:10", "—"],
  ["Payment", "Cash, IC cards", "Cash, IC cards, contactless credit cards"],
];

/** Visitor tax. Row 1 is the answer. */
const taxRows: ReactNode[][] = [
  ["Answer", "¥100 per person each time you land on Miyajima", "Collected with your ferry ticket on the way in"],
  ["Annual option", "¥500 for a year", "Paid in advance at Hatsukaichi City offices"],
  ["JR Pass holders", "Still pay the ¥100", "The pass covers the JR fare, not the tax"],
  ["Exempt", "Preschool children; school trips; holders of a disability certificate", "Show the certificate when buying the ticket"],
  ["Since", "1 October 2023", "A Hatsukaichi City tax"],
];

/** Ropeway. Row 1 is the answer. */
const ropewayRows: ReactNode[][] = [
  ["Answer", "¥2,000 return for an adult", "Last ride up 16:00, last ride down 16:30"],
  ["Adult (12+)", "¥2,000 return", "¥1,100 one way"],
  ["Child (6–12)", "¥1,000 return", "¥550 one way"],
  ["Senior (65+, with ID)", "¥1,800 return", "¥1,000 one way"],
  ["Preschool child", "Free (one per adult)", "Child fare from the second child"],
  ["Hours (December)", "Up 9:00–16:00", "Down 9:20–16:30"],
  ["Closed for inspection", "18 January – 1 March 2027", "43 days; walk up Mt. Misen or skip it"],
  ["Ride", "Momijidani Line about 10 min, then Shishiiwa Line about 4 min", "Free shuttle bus to Momijidani Station about every 20 min from 9:50"],
];

const sameDayCards: KlookSameDayCard[] = [
  {
    label: jrKansaiHiroshimaAreaPass.title,
    kind: "Pass",
    ctaLabel: "Check the Kansai-Hiroshima pass →",
    url: jrKansaiHiroshimaAreaPass.url,
    why: "Coming from Osaka or Kyoto: covers the Sanyo Shinkansen to Hiroshima, the JR train to Miyajimaguchi and the JR ferry. The ¥100 visitor tax is still extra.",
  },
  {
    label: hiroshimaMiyajimaFerryDayTour.title,
    kind: "Day tour",
    ctaLabel: "Check the Miyajima day tour →",
    url: hiroshimaMiyajimaFerryDayTour.url,
    why: "The guided day that puts the ferry crossing inside the booking, with the Peace Park on the same day.",
  },
  {
    label: miyajimaHotels.title,
    kind: "Hotel",
    ctaLabel: "Check Miyajima hotels on Klook →",
    url: miyajimaHotels.url,
    why: "The JR ferry runs until 22:42 from the mainland, but a night on the island lets you ride the ropeway at 9:00 before the day crowds.",
  },
  {
    label: "Klook Japan eSIM",
    kind: "eSIM",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "The ropeway posts reservation days and wind closures on its site on the day; check them from the pier.",
  },
];

const faqItems = [
  {
    q: "Is the Miyajima ferry covered by the JR Pass?",
    a: `Yes, the JR West Miyajima Ferry is: its official fare page says you can use the Japan Rail Pass and the JR-WEST Rail Pass. The other ferry, Miyajima Matsudai Kisen, is not a JR service. Either way you still pay the ¥100 Miyajima Visitor Tax. Checked ${TODAY}.`,
  },
  {
    q: "How much is the Miyajima ferry?",
    a: `¥200 one way or ¥400 return for an adult on both the JR ferry and Matsudai, and ¥100 one way for an elementary-school child. Add the ¥100 visitor tax when you land. The crossing takes about 10 minutes. Checked ${TODAY} on both operators' fare pages.`,
  },
  {
    q: "How much is the Miyajima Ropeway?",
    a: `¥2,000 return or ¥1,100 one way for an adult, ¥1,000 return for a child aged 6 to 12, and ¥1,800 return for 65 and over. In December it runs up 9:00–16:00, with the last ride down at 16:30, and it is closed for inspection from 18 January to 1 March 2027. Checked ${TODAY} on miyajima-ropeway.info.`,
  },
  {
    q: "What is the Miyajima visitor tax?",
    a: `A ¥100 tax per person each time you enter Miyajima, charged since 1 October 2023 by Hatsukaichi City and collected by the ferry company with your ticket. A year's payment of ¥500 is an alternative. Preschool children, school trips and holders of a disability certificate are exempt. Checked ${TODAY}.`,
  },
  {
    q: "What time is the last ferry from Miyajima?",
    a: `22:14 on the JR ferry and 20:15 on Matsudai on their regular timetables. The JR ferry's first boat from Miyajimaguchi is 6:25 and Matsudai's is 7:15. Holiday and New Year timetables differ. Checked ${TODAY}.`,
  },
];

const TITLE = "Miyajima Ferry & Ropeway 2026: Price, Times & JR Pass";
const DESCRIPTION =
  "Miyajima ferry: ¥200 each way on JR (JR Pass valid) or Matsudai, 10 minutes, plus a ¥100 visitor tax. The ropeway is ¥2,000 return, last up 16:00.";

const ROUTE = "/guides/attractions/miyajima-ferry-and-ropeway";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const relatedGuides = [
  { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "Hiroshima and Miyajima Day Trip (2026): Is One Day Enough?" },
  { href: "/guides/attractions/hiroshima-2-day-itinerary", title: "Hiroshima & Miyajima 2-Day Itinerary 2026 (1 Night)" },
  { href: "/guides/attractions/hiroshima-peace-memorial-tours", title: "Hiroshima Peace Memorial Tour: Guides, Museum & Tickets" },
  { href: "/guides/transport/kansai-hiroshima-area-pass", title: "JR West Kansai-Hiroshima Area Pass 2026: ¥17,000 Worth It?" },
  { href: "/guides/attractions/hiroshima-okonomiyaki-class", title: "Hiroshima Okonomiyaki Class 2026: Prices" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function MiyajimaFerryAndRopewayPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL} />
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
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESCRIPTION, updated }),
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
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                { "@type": "ListItem", position: 4, name: "Miyajima Ferry & Ropeway", item: URL },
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
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Miyajima Ferry &amp; Ropeway</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            The two ferries compared on fare, first and last boat and the JR Pass, the ¥100 visitor tax, and the
            Mt. Misen ropeway&apos;s fares, hours and 2027 inspection closure.
          </p>
          <div className={styles.heroBadges}>
            {["Fares from both operators", "First and last ferries", "Ropeway winter closure"].map((t) => (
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
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            {/* Answer-first: the first body paragraph of the article, not the hero line. */}
            <p className={styles.verdictText}>
              Both <strong>Miyajima ferries</strong>, the JR West Miyajima Ferry and Miyajima Matsudai Kisen, cost{" "}
              <strong>¥200 one way (¥400 return)</strong> for an adult and take <strong>about 10 minutes</strong>,
              and only the <strong>JR ferry is covered by the Japan Rail Pass</strong> and the JR-WEST passes. Everyone
              entering the island also pays the <strong>¥100 Miyajima Visitor Tax</strong>, collected with the ferry
              ticket. The <strong>Miyajima Ropeway</strong> is <strong>¥2,000 return</strong> for an adult, runs up
              9:00–16:00 in winter with the last ride down at 16:30, and is closed for inspection from{" "}
              <strong>18 January to 1 March 2027</strong> (operators&apos; and city sites, {TODAY}).
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Pass that covers the JR ferry →
              </KlookLink>
              <KlookLink href={hiroshimaMiyajimaFerryDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Day tour with the ferry →
              </KlookLink>
            </div>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Ferry (either)</p>
                <p className={styles.verdictStatValue}>¥200 one way, 10 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Visitor tax</p>
                <p className={styles.verdictStatValue}>¥100 per entry</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Ropeway</p>
                <p className={styles.verdictStatValue}>¥2,000 return</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Adult total, no pass</p>
                <p className={styles.verdictStatValue}>¥2,500 with the ropeway</p>
              </div>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Ferries */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Ferries</span>
          <h2 className={styles.sectionTitle}>JR Ferry or Matsudai: Which Miyajima Ferry Should You Take?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Take the JR ferry if you hold a JR Pass, want the Great Torii route or need a boat after 20:35; otherwise
            the two are the same fare and the same 10 minutes. Both leave from Miyajimaguchi. Coming from Osaka or
            Kyoto, the 5-day{" "}
            <Link href="/guides/transport/kansai-hiroshima-area-pass">Kansai-Hiroshima Area Pass</Link>{" "}
            (¥17,000) covers the JR ferry, the JR train to Miyajimaguchi and the NOZOMI from Shin-Osaka.
          </p>
          <SimpleTable head={["", "JR West Miyajima Ferry", "Miyajima Matsudai Kisen"]} rows={ferryRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: {TODAY} ({ext(JR_FARE_URL, "JR ferry fares")}, {ext(JR_TIMETABLE_URL, "JR timetable")},{" "}
            {ext(MATSUDAI_FARE_URL, "Matsudai fares")}, {ext(MATSUDAI_TIMETABLE_URL, "Matsudai timetable")}). Regular
            timetables; busy-day, New Year and festival timetables differ. The first row is our reading.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai-Hiroshima Area Pass →
            </KlookLink>
            <KlookLink href={hiroshimaMiyajimaFerryDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hiroshima &amp; Miyajima day with the ferry →
            </KlookLink>
          </div>
        </section>

        {/* JR Pass */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>Is the Miyajima Ferry Covered by the JR Pass?</h2>
          <p className={styles.bodyText}>
            Yes, the JR West Miyajima Ferry is: its fare page says the Japan Rail Pass and the JR-WEST Rail Pass can be
            used. Matsudai is a separate company, so a pass holder pays its ¥200. The ¥100 visitor tax is charged on
            top either way. The regional passes that include the JR ferry are compared on our{" "}
            <Link href="/guides/transport/kansai-hiroshima-area-pass">Kansai Hiroshima Area Pass</Link> page; for a
            week that runs on to Kanazawa or Hakata, the{" "}
            <Link href="/guides/transport/jr-west-all-area-pass">JR-WEST All Area Pass</Link> (¥26,000, 7 days)
            includes the same ferry.
          </p>
          <p className={styles.bodyText}>
            The JR ferry&apos;s departures from Miyajimaguchi between 9:10 and 16:10 take the Great Torii route, which
            runs closer to the torii with the same 10-minute crossing time.
          </p>
        </section>

        {/* Tax */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Visitor tax</span>
          <h2 className={styles.sectionTitle}>What Is the Miyajima Visitor Tax?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ¥100 per person each time you land on Miyajima, added to your ferry ticket on the way in. Hatsukaichi
            City has charged it since 1 October 2023; preschool children are exempt.
          </p>
          <SimpleTable head={["", "Rule", "Detail"]} rows={taxRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: {TODAY} ({ext(TAX_URL, "Hatsukaichi City: Miyajima Visitor Tax")}, {ext(JR_FARE_URL, "JR ferry fare page")}).
          </p>
        </section>

        {/* Ropeway */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Ropeway</span>
          <h2 className={styles.sectionTitle}>How Much Is the Miyajima Ropeway?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ¥2,000 return or ¥1,100 one way for an adult, half for a child aged 6 to 12. In December the last ride up
            is 16:00, and the ropeway is closed for its periodic inspection from 18 January to 1 March 2027.
          </p>
          <SimpleTable head={["", "Fare / time", "Detail"]} rows={ropewayRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: {TODAY} ({ext(ROPEWAY_FARE_URL, "Miyajima Ropeway fares and hours")},{" "}
            {ext(ROPEWAY_TOP_URL, "operating notice and inspection closure")}). The ropeway also stops for strong wind
            and thunder; reservation-only days are posted three months ahead (none in December–February).
          </p>
        </section>

        {/* Total */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Total cost</span>
          <h2 className={styles.sectionTitle}>How Much Does the Miyajima Crossing and Ropeway Cost in Total?</h2>
          <p className={styles.bodyText}>
            ¥2,500 for an adult without a pass: ¥400 return on either ferry, ¥100 visitor tax and ¥2,000 for the
            ropeway return. With a JR Pass on the JR ferry it is ¥2,100. Itsukushima Shrine&apos;s ¥300 admission and
            the rest of the day are on our{" "}
            <Link href="/guides/attractions/hiroshima-miyajima-day-trip">Hiroshima and Miyajima day trip</Link> guide.
          </p>
        </section>

        <KlookSameDayCards heading="Book these with your Miyajima crossing" cards={sameDayCards} />

        {/* Plan */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Plan the day</span>
          <h2 className={styles.sectionTitle}>When Should You Take the Ferry to Ride the Ropeway?</h2>
          <p className={styles.bodyText}>
            Land by about 14:30: the free shuttle bus to Momijidani Station runs about every 20 minutes from 9:50, and
            the last ride up is 16:00. The two ropeway lines take about 14 minutes together. With a night on the
            island, the{" "}
            <Link href="/guides/attractions/hiroshima-2-day-itinerary">Hiroshima &amp; Miyajima 2-day itinerary</Link>{" "}
            puts the ropeway first thing in the morning; to do the Peace Park the same day, see the{" "}
            <Link href="/guides/attractions/hiroshima-peace-memorial-tours">Hiroshima Peace Memorial tours</Link>{" "}
            compared.
          </p>
        </section>

        <EsimCtaBottom />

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

        <KlookTourPicks
          heading="Hiroshima & Miyajima Tours on Klook"
          intro="If you would rather not plan the ferries at all: a guided day with the crossing included, a join-in day with both UNESCO sites, and a private day from Osaka built around Mt. Misen. Open one for the price and what it includes."
          tours={[hiroshimaMiyajimaFerryDayTour, hiroshimaMiyajimaJoinDayTour, osakaHiroshimaMiyajimaPrivateDayTour]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {relatedGuides.map((guide) => (
              <Link key={guide.href} href={guide.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{guide.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>¥200 across, ¥100 tax, ¥2,000 up Mt. Misen</h2>
            <p className={styles.ctaBannerDesc}>
              Ride the JR ferry on a pass, or let a guided day handle the crossing.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={jrKansaiHiroshimaAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the pass →
              </KlookLink>
              <KlookLink href={hiroshimaMiyajimaFerryDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the day tour →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
