import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import styles from "../../../styles/BestEsimJapan.module.css";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  jrKansaiAreaPass3276,
  klookEsim,
  kyotoEatLikeLocalPrivateTour,
  kyotoGionFoodieNightTour,
  kyotoStayAreas,
  nishikiDepachikaFoodTour,
  nishikiGionMorningFoodTour,
  nishikiTeramachiTour,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Nishiki Market food tour — entry page for "Nishiki Market food tour" and "Nishiki
 * Market tour". Added 7 Dec 2026 (task jtk-20261207-02).
 *
 * How it differs from its neighbours:
 *  - kyoto-cooking-class is a class you cook in; this page is a guided walk that eats
 *    its way along the market;
 *  - kyoto-1/2/3-day-itinerary put Nishiki in a day plan; this page is which guided
 *    market tour to book, how long it runs and what it includes.
 *
 * Sources:
 *  - kyoto-nishiki.or.jp (node fetch, 7 Dec 2026): /en/contact/ FAQ — no market-wide
 *    closing day, each shop sets its own days and hours, many shops close on Wednesdays,
 *    most open at the year end but many are shut 1–3 Jan; the association office is
 *    closed Sundays, holidays and 30 Dec–4 Jan. /en/access/ — 3 min on foot from Shijo
 *    (Karasuma subway) and Karasuma (Hankyu), 4 min from Kyoto-Kawaramachi, 10 min from
 *    the Keihan line; City Bus 5 from Kyoto Station to Shijo Takakura, 2 min on foot.
 *    /about/ — the arcade is about 390 m east–west, the street 3.3–5 m wide, and the
 *    market dates its fish-wholesaler licence to 1615. Every page footer asks visitors
 *    not to eat while walking, but in front of or inside the shop that sold the food.
 *    The contact page lists the association-office restroom as 10:00–17:00.
 *  - Tours: en-US Klook listings as shown in the www.klook.com search index on 7 Dec
 *    2026 (the product pages return 403 to automated reads). No Klook price is printed.
 */

const TODAY = checkedLabel("2026-12-07");
const NISHIKI_FAQ_URL = "https://www.kyoto-nishiki.or.jp/en/contact/";
const NISHIKI_ACCESS_URL = "https://www.kyoto-nishiki.or.jp/en/access/";
const NISHIKI_ABOUT_URL = "https://www.kyoto-nishiki.or.jp/about/";

const NOT_SHOWN = "Check the listing";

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

/** Market facts — official site only. Row 1 is the answer. */
const marketRows: ReactNode[][] = [
  ["Answer", "Book a day that is not a Wednesday or 1–3 January", "No market-wide hours or closing day: each shop sets its own"],
  ["Closing day", "None for the market as a whole", "Many shops close on Wednesdays"],
  ["New Year", "Most shops open at the year end", "Many shops are closed 1–3 January"],
  ["Opening hours", "Set by each shop", "The market publishes no common hours; ask the shop"],
  ["Eating", "Eat in front of, or inside, the shop that sold it", "The market asks visitors not to eat while walking"],
  ["Length", "About 390 m east–west, 3.3–5 m wide", "A covered arcade, walkable on rainy days"],
  ["Nearest stations", "Shijo (Karasuma subway) or Karasuma (Hankyu): about 3 min on foot", "Kyoto-Kawaramachi (Hankyu) 4 min; City Bus 5 to Shijo Takakura, 2 min"],
];

const tourRows = [
  {
    tour: nishikiDepachikaFoodTour,
    name: "Nishiki Market & Depachika small-group food tour",
    length: "2 hours",
    tastings: "3 items listed: yuba sashimi with a soy-milk doughnut, Nishiki gyoza, tempura hamo",
    route: "Nishiki Market, a depachika food hall, ends at Nishiki Tenmangu",
    format: "Small group, English-speaking guide, several start times",
  },
  {
    tour: nishikiGionMorningFoodTour,
    name: "Nishiki Market half-day morning food tour",
    length: "3 hours",
    tastings: "Breakfast through the market (count not shown in the listing)",
    route: "Gion walk first, then Nishiki Market",
    format: "Join-in, English or Japanese; no vegan or gluten-free requests",
  },
  {
    tour: kyotoEatLikeLocalPrivateTour,
    name: "Eat like a local private walking tour",
    length: "3 hours",
    tastings: "Chosen with your host, street food to a sit-down meal",
    route: "Nishiki Market and nearby eateries",
    format: "Private; the host orders and translates",
  },
  {
    tour: nishikiTeramachiTour,
    name: "Kyoto Nishiki Market tour (Nishiki & Teramachi)",
    length: NOT_SHOWN,
    tastings: NOT_SHOWN,
    route: "Nishiki Market and the Teramachi arcade next to it",
    format: NOT_SHOWN,
  },
];

const sameDayCards: KlookSameDayCard[] = [
  {
    label: "Hotels around Karasuma / Shijo, Kyoto",
    kind: "Hotel",
    ctaLabel: "Check Shijo hotels on Klook →",
    url: kyotoStayAreas[1].url,
    why: "Nishiki Market is about 3 minutes on foot from Shijo and Karasuma stations, so a morning tour starts at your door.",
  },
  {
    label: jrKansaiAreaPass3276.title,
    kind: "Pass",
    ctaLabel: "Check the Kansai Area Pass →",
    url: jrKansaiAreaPass3276.url,
    why: "If the food tour is one day of an Osaka–Kyoto–Nara trip: the pass covers JR between the three and the HARUKA from Kansai Airport.",
  },
  {
    label: "Klook Japan eSIM",
    kind: "eSIM",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "The meeting point, the guide's messages and the map back to your hotel are all on your phone.",
  },
];

const faqItems = [
  {
    q: "What are Nishiki Market's opening hours?",
    a: `There are no common hours: each shop on the 390 m street sets its own, and the market tells visitors to ask the shop. There is no market-wide closing day either, but many shops close on Wednesdays and many are shut 1–3 January. From the market's official FAQ, ${TODAY}.`,
  },
  {
    q: "How long is a Nishiki Market food tour?",
    a: `2 to 3 hours. The small-group Nishiki Market & Depachika tour is 2 hours and lists 3 tasting items; the half-day morning tour and the private "eat like a local" tour are 3 hours each. Listings read ${TODAY}.`,
  },
  {
    q: "Is a Nishiki Market food tour worth it?",
    a: "It is worth it if you do not read Japanese or want the stalls chosen for you: the guide picks the shops, explains what each food is and orders it. If you are happy pointing at things, the market is free to walk and you can eat your way along it unguided, standing at each shop as the market asks.",
  },
  {
    q: "Can you eat while walking in Nishiki Market?",
    a: "No. The market asks visitors not to eat while walking, because it causes trouble in a narrow, crowded street. Eat in front of, or inside, the shop that sold you the food. A guided tour builds those stops in.",
  },
  {
    q: "What day should you avoid for a Nishiki Market tour?",
    a: `Wednesday and 1–3 January. The market has no common closing day, but its FAQ says many shops close on Wednesdays and many are shut on the first three days of January. Checked ${TODAY}.`,
  },
];

const TITLE = "Nishiki Market Food Tour Kyoto 2026: Hours & What to Eat";
const DESCRIPTION =
  "Nishiki Market food tour in Kyoto: guided tours run 2 to 3 hours with 3+ tastings. No market-wide closing day, but many shops shut Wednesdays and 1–3 Jan.";

const ROUTE = "/guides/attractions/kyoto-nishiki-market-food-tour";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const relatedGuides = [
  { href: "/guides/attractions/kyoto-cooking-class", title: "Kyoto Cooking Class (2026): Sushi, Ramen, Wagashi Compared" },
  { href: "/guides/attractions/kyoto-1-day-itinerary", title: "One Day in Kyoto: 1 Day Itinerary, 3 Routes & Costs" },
  { href: "/guides/attractions/kyoto-2-day-itinerary", title: "Kyoto 2 Day Itinerary (2026): Day by Day, and What to Book" },
  { href: "/guides/attractions/things-to-do-kyoto", title: "Things to Do in Kyoto (2026): Temples, Timing and What to Book" },
  { href: "/guides/attractions/where-to-stay-in-kyoto", title: "Where to Stay in Kyoto (2026): Best Areas, Compared by Line and Travel Time" },
  { href: "/guides/attractions/nara-deer-park-tour", title: "Nara Deer Park Tour 2026: Guided Tours from Kyoto & Osaka" },
  { href: "/guides/attractions/osaka-kuromon-market-tour", title: "Kuromon Market Food Tour Osaka 2026: Hours & What to Eat" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KyotoNishikiMarketFoodTourPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Nishiki Market Food Tour Kyoto", item: URL },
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
          <span className={styles.breadCurrent}>Nishiki Market Food Tour Kyoto</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Four guided market walks compared on length, tastings and route, with the market&apos;s own rules on
            closing days and eating, so you book a day when the stalls are open.
          </p>
          <div className={styles.heroBadges}>
            {["Four tours compared", "Official closing-day rules", "Where to eat in the market"].map((t) => (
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
              <strong>Nishiki Market</strong> has no market-wide opening hours or closing day: each shop on its
              390 m street sets its own, many close on <strong>Wednesdays</strong>, and many are shut on{" "}
              <strong>1–3 January</strong> (official FAQ, {TODAY}). A guided <strong>Nishiki Market food tour</strong>{" "}
              on Klook takes <strong>2 to 3 hours</strong>: the 2-hour small-group tour lists <strong>3 tasting
              items</strong> (yuba with a soy-milk doughnut, gyoza and tempura hamo), and the 3-hour morning tour
              walks Gion first and then eats breakfast through the market.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={nishikiDepachikaFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                2-hour Nishiki food tour →
              </KlookLink>
              <KlookLink href={nishikiGionMorningFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                3-hour morning tour →
              </KlookLink>
            </div>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Tour length</p>
                <p className={styles.verdictStatValue}>2 to 3 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Tastings</p>
                <p className={styles.verdictStatValue}>3 listed on the 2-hour tour</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Avoid</p>
                <p className={styles.verdictStatValue}>Wednesdays, 1–3 January</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Nearest station</p>
                <p className={styles.verdictStatValue}>Shijo / Karasuma, 3 min</p>
              </div>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Compare tours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare tours</span>
          <h2 className={styles.sectionTitle}>Which Nishiki Market Food Tour Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Book the 2-hour Nishiki Market &amp; Depachika tour if you want a short tasting walk with the food named
            in advance; book the 3-hour morning tour if you also want Gion. The private tour is the one for a
            family or a diet that needs a host to order for you. The table shows only what each listing states.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Tour", "Length", "Tastings", "Route", "Format"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>Answer: the 2-hour small-group tour for most visitors</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>2 hours</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>3 items named on the listing</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>Market + food hall</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>3-hour tours if you want Gion or a private host</td>
                  </tr>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <KlookLink href={row.tour.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.length}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tastings}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.format}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {TODAY}. Tour rows come from the Klook listings as shown in search results; open the
            listing for the price, start time and meeting point on your date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nishikiDepachikaFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Nishiki &amp; Depachika, 2 hours →
            </KlookLink>
            <KlookLink href={nishikiGionMorningFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Gion + Nishiki morning, 3 hours →
            </KlookLink>
            <KlookLink href={kyotoEatLikeLocalPrivateTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Private food walk, 3 hours →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="Book these with your Nishiki Market tour" cards={sameDayCards} />

        {/* Hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Hours</span>
          <h2 className={styles.sectionTitle}>When Is Nishiki Market Open, and When Is It Closed?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Each shop sets its own hours and days off; the market itself never closes. Many shops close on
            Wednesdays and many are shut 1–3 January, so a tour on either is a tour past shutters.
          </p>
          <SimpleTable head={["", "What the market says", "What it means for a tour"]} rows={marketRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: {TODAY} ({ext(NISHIKI_FAQ_URL, "kyoto-nishiki.or.jp FAQ")},{" "}
            {ext(NISHIKI_ACCESS_URL, "access")}, {ext(NISHIKI_ABOUT_URL, "about the market")}). The first row is our
            reading of those rules, not an official time.
          </p>
        </section>

        {/* What to eat */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>What to eat</span>
          <h2 className={styles.sectionTitle}>What Do You Eat on a Nishiki Market Food Tour?</h2>
          <p className={styles.bodyText}>
            The 2-hour small-group tour names three tastings: <strong>yuba sashimi</strong> (fresh tofu skin) with a
            soy-milk doughnut, <strong>Nishiki gyoza</strong>, and <strong>tempura hamo</strong> (pike conger), then a depachika food hall and Nishiki Tenmangu shrine at the east end.
            The 3-hour morning tour makes the market its breakfast after a Gion walk.
          </p>
          <p className={styles.bodyText}>
            The market sells what Kyoto cooks with: the official site lists fresh and river fish, Kyoto pickles,
            yuba, fu and tofu, dashi-rolled omelette, wagashi and kitchen knives and chopsticks among its shop
            types. A guide is most use at the pickle and yuba shops, where the difference between products is hard
            to read without Japanese.
          </p>
        </section>

        {/* Eating rule */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Etiquette</span>
          <h2 className={styles.sectionTitle}>Can You Eat While Walking in Nishiki Market?</h2>
          <p className={styles.bodyText}>
            No. The market asks visitors not to eat while walking and to eat in front of, or inside, the shop that
            sold the food. The street is 3.3 to 5 m wide and crowded, which is why. A guided tour plans its stops
            around this, which is one reason a first visit goes smoother with a guide.
          </p>
        </section>

        {/* Worth it */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Worth it?</span>
          <h2 className={styles.sectionTitle}>Is a Nishiki Market Food Tour Worth It?</h2>
          <p className={styles.bodyText}>
            Yes, if you do not read Japanese or want someone to pick the stalls: the guide chooses the shops,
            explains each food and orders it. If you are happy pointing at what looks good, the market is free to
            walk. To cook rather than taste, see our{" "}
            <Link href="/guides/attractions/kyoto-cooking-class">Kyoto cooking class</Link> guide; to fit the market
            into a day, see the <Link href="/guides/attractions/kyoto-1-day-itinerary">Kyoto 1-day itinerary</Link>.
          </p>
          <p className={styles.bodyText}>
            For an evening instead of a morning, Klook also lists a{" "}
            <KlookLink href={kyotoGionFoodieNightTour.url} target="_blank" rel="sponsored nofollow noopener">
              Gion night foodie tour
            </KlookLink>{" "}
            with nine-plus dishes and three sake tastings, which does not centre on Nishiki.
          </p>
          <p className={styles.bodyText}>
            Going on to Osaka? Its market is bigger and has the opposite rule on eating as you walk: see our{" "}
            <Link href="/guides/attractions/osaka-kuromon-market-tour">Kuromon Market food tour</Link> guide for the
            shop hours and the Kuromon vs Nishiki comparison.
          </p>
        </section>

        {/* Getting there */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do You Get to Nishiki Market?</h2>
          <p className={styles.bodyText}>
            About 3 minutes on foot from Shijo Station (Karasuma subway) or Karasuma Station (Hankyu), and 4
            minutes from Kyoto-Kawaramachi. From Kyoto Station, City Bus 5 to Shijo Takakura leaves you 2 minutes
            away. Tour meeting points differ, so use the one on your booking. Checked {TODAY} on the market&apos;s{" "}
            {ext(NISHIKI_ACCESS_URL, "access page")}.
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
          heading="Nishiki Market Food Tours on Klook"
          intro="The three tours that cover most readers: a short tasting walk, a morning with Gion, and a private host. Open one for the price and times on your date."
          tours={[nishikiDepachikaFoodTour, nishikiGionMorningFoodTour, kyotoEatLikeLocalPrivateTour]}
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
            <h2 className={styles.ctaBannerTitle}>Two hours, three tastings, no guesswork at the stalls</h2>
            <p className={styles.ctaBannerDesc}>
              Pick a day that is not a Wednesday, choose the length, then check your date.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={nishikiDepachikaFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the 2-hour tour →
              </KlookLink>
              <KlookLink href={nishikiGionMorningFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the morning tour →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
