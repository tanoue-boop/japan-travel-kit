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
  kuromonDoguyasujiFoodTour,
  kuromonDotonboriSmallGroupTour,
  kuromonMarketFoodTour,
  kuromonTakoyakiClassTour,
  kuromonWagyuSennichimaeFoodTour,
  osakaStayAreas,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Kuromon Market food tour — entry page for "Kuromon Market food tour", "Kuromon Market
 * hours" and "Kuromon Market tour". Added 8 Dec 2026 (task jtk-20261208-02), on the
 * kyoto-nishiki-market-food-tour layout.
 *
 * How it differs from its neighbours:
 *  - osaka-food-tour compares the Dotonbori and Shinsekai night food tours; this page is
 *    the Kuromon Ichiba market only — its hours, its rules and the tours built around it;
 *  - osaka-3/4-day-itinerary put Kuromon in a day plan; this page is when to go and which
 *    guided market walk to book.
 *
 * Sources:
 *  - kuromon.com (node fetch, 8 Dec 2026): /en/ — about 580 m of covered arcade, about
 *    150 shops, hamo (pike conger) in summer and fugu in winter, about 10% of the fish
 *    shops specialise in fugu and hamo; tabe-aruki menu named as seafood skewers, fresh
 *    fruit juice and matcha soft serve. The shop list on the same page gives each shop's
 *    own hours (Uomaru 6:00–16:30, most 8:30–10:00 to 16:00–18:00, Kirindo drugstore to
 *    21:00) and its own closing day (Sundays and holidays for several, Wednesday or Monday
 *    for others). /jp/information-center/ — free rest space where food may be eaten,
 *    toilets, paid luggage storage, 9:00–18:00 every day; the market's rules on rubbish,
 *    standing in the street, smoking and bicycles. /jp/access/ — Osaka Metro Sennichimae
 *    Line Nippombashi Station exit 10, about 5 minutes on foot.
 *  - Nishiki comparison: kyoto-nishiki.or.jp as read for kyoto-nishiki-market-food-tour
 *    on 7 Dec 2026 (390 m, no eating while walking, many shops shut on Wednesdays).
 *  - Tours: Klook listings as shown in the www.klook.com search index on 8 Dec 2026 (the
 *    product pages return 403 to automated reads). No Klook price is printed.
 */

const TODAY = checkedLabel("2026-12-08");
const KUROMON_EN_URL = "https://kuromon.com/en/";
const KUROMON_INFO_URL = "https://kuromon.com/jp/information-center/";
const KUROMON_ACCESS_URL = "https://kuromon.com/jp/access/";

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

/** Hours — the market's own shop list and information centre. Row 1 is the answer. */
const hoursRows: ReactNode[][] = [
  ["Answer", "Go between about 9:00 and noon, Monday to Saturday", "Each shop sets its own hours; most open by 10:00 and close by 18:00"],
  ["Earliest shop on the list", "Uomaru (fish): 6:00–16:30", "Closed Sundays and public holidays"],
  ["Typical fish, meat and fruit shops", "Open 8:30–10:00, close 16:00–19:00", "Kawasaki 9:00–18:00, Uokazu 9:00–19:00, Kuromon Ichiba MARU 10:00–17:30"],
  ["Early closers", "Yasojima 8:30–14:30, Uofuku 9:30–16:00", "Some seafood counters finish by mid-afternoon"],
  ["Closing days", "Shop by shop", "Several close on Sundays and holidays; Uofuku on Wednesdays, Uokazu on Mondays"],
  ["Kuromon Information Center", "9:00–18:00, open every day", "Free rest space where you may eat, toilets, paid luggage storage"],
  ["Latest on the list", "Kirindo drugstore to 21:00", "The food stalls are shut well before this"],
];

/** Rules — from the market's information-centre page. Row 1 is the answer. */
const rulesRows: ReactNode[][] = [
  ["Answer", "Eating as you stroll is part of Kuromon; the rules are about rubbish and space", "Take the rubbish back to the shop that sold the food"],
  ["Rubbish", "Return it to the shop where you bought the food", "Or sort it into the bins at the Information Center: burnable, plastic, cans, PET bottles"],
  ["Other people's bins", "Never use them", "Bins not set out by market shops belong to residents; bins by vending machines take cans and PET bottles only"],
  ["Stopping to eat", "Step to the side of the street", "Standing in the middle blocks the arcade and is dangerous when crowded"],
  ["Smoking", "Please do not smoke in the market", "Crowded, with many small children"],
  ["Bicycles and scooters", "Get off and push", "The arcade is pedestrian-only"],
  ["Where to sit down", "Kuromon Information Center (free) or a shop's own eat-in counter", "The Information Center rest space allows eating, 9:00–18:00"],
];

const tourRows = [
  {
    tour: kuromonWagyuSennichimaeFoodTour,
    name: "Kuromon & Sennichimae food tour with wagyu",
    length: "2 hours",
    tastings: "Wagyu, mochi, a seafood cracker, takoyaki, gyoza",
    route: "Kuromon, Sennichimae, Dotonbori; meets at Kintetsu Nipponbashi exit 10",
    format: "Small group or private",
  },
  {
    tour: kuromonDotonboriSmallGroupTour,
    name: "Kuromon & Dotonbori small-group food tour",
    length: "2 hours",
    tastings: "Check what the price includes on the listing",
    route: "Kuromon Market and Dotonbori",
    format: "Up to 12 people; 10:00 or 13:00; English or Chinese",
  },
  {
    tour: kuromonMarketFoodTour,
    name: "Kuromon Market half-day food walk",
    length: "Half day",
    tastings: "Takoyaki and market stalls",
    route: "Kuromon Ichiba covered market",
    format: "Small-group join-in",
  },
  {
    tour: kuromonDoguyasujiFoodTour,
    name: "Kuromon & Sennichimae Doguyasuji food tour",
    length: "3.5 hours",
    tastings: "Check the listing",
    route: "Kuromon plus the Doguyasuji kitchenware street",
    format: "Guided walk",
  },
  {
    tour: kuromonTakoyakiClassTour,
    name: "Kuromon walk + takoyaki-making class",
    length: "Check the listing",
    tastings: "The takoyaki you make",
    route: "Kuromon Market, then a class",
    format: "Private",
  },
];

const sameDayCards: KlookSameDayCard[] = [
  {
    label: "Hotels around Namba, Osaka",
    kind: "Hotel",
    ctaLabel: "Check Namba hotels on Klook →",
    url: osakaStayAreas[1].url,
    why: "Kuromon is about 5 minutes on foot from Nippombashi, one stop from Namba, so a 9:00 market breakfast starts at your door.",
  },
  {
    label: jrKansaiAreaPass3276.title,
    kind: "Pass",
    ctaLabel: "Check the Kansai Area Pass →",
    url: jrKansaiAreaPass3276.url,
    why: "If the market is one morning of an Osaka–Kyoto–Nara trip: the pass covers JR between the three and the HARUKA from Kansai Airport.",
  },
  {
    label: "Klook Japan eSIM",
    kind: "eSIM",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "The meeting point at Nipponbashi, the guide's messages and translating a shop sign are all on your phone.",
  },
];

const faqItems = [
  {
    q: "What time does Kuromon Market open?",
    a: `There is no single opening time: each of the roughly 150 shops sets its own. On the market's own shop list the earliest fish shop opens at 6:00, most shops open between 8:30 and 10:00 and close between 16:00 and 18:00, and several close on Sundays and public holidays. The Kuromon Information Center is open 9:00–18:00 every day. Checked ${TODAY} on kuromon.com.`,
  },
  {
    q: "How long is a Kuromon Market food tour?",
    a: `2 to 3.5 hours. The wagyu tour from Kintetsu Nipponbashi and the small-group Kuromon & Dotonbori tour are 2 hours each; the tour that adds the Doguyasuji kitchenware street is 3.5 hours. Listings read ${TODAY}.`,
  },
  {
    q: "Is Kuromon Market worth it?",
    a: "Yes, if you go in the morning and eat seafood on the spot: it is a 580 m covered market of about 150 shops, known for fugu in winter and hamo (pike conger) in summer, and the market itself promotes eating as you stroll. It is less worth it after mid-afternoon, when many shops have closed, or on a Sunday, when several are shut.",
  },
  {
    q: "Can you eat while walking in Kuromon Market?",
    a: "Yes. Unlike Nishiki Market in Kyoto, Kuromon describes itself as a place for tabe-aruki, eating as you stroll. Its rules are to step to the side of the street to eat, take your rubbish back to the shop that sold the food (or sort it at the Information Center), and not to smoke.",
  },
  {
    q: "Kuromon vs Nishiki Market: which is better?",
    a: "Kuromon for seafood eaten on the spot and fugu in winter; Nishiki for Kyoto pickles, yuba and wagashi. Kuromon is about 580 m with about 150 shops and allows eating as you stroll; Nishiki is about 390 m and asks you not to eat while walking, and many of its shops close on Wednesdays.",
  },
];

const TITLE = "Kuromon Market Food Tour Osaka 2026: Hours & What to Eat";
const DESCRIPTION =
  "Kuromon Market food tour in Osaka: most of its 150 shops open 8:30–10:00 and close by 18:00, tours run 2 to 3.5 hours, and fugu is the winter speciality.";

const ROUTE = "/guides/attractions/osaka-kuromon-market-tour";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const relatedGuides = [
  { href: "/guides/attractions/osaka-food-tour", title: "Osaka Food Tour (2026): Which One to Book, Times and What You Eat" },
  { href: "/guides/attractions/kyoto-nishiki-market-food-tour", title: "Nishiki Market Food Tour Kyoto 2026: Hours & What to Eat" },
  { href: "/guides/attractions/osaka-3-day-itinerary", title: "Osaka 3 Day Itinerary (2026): Day by Day, and What to Book" },
  { href: "/guides/attractions/osaka-4-day-itinerary", title: "Osaka 4-Day Itinerary 2026: USJ, Kyoto, Nara & Kobe" },
  { href: "/guides/attractions/dotonbori-river-cruise", title: "Dotonbori Boat Ride Price 2026: Tombori River Cruise ¥2,000" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function OsakaKuromonMarketTourPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Kuromon Market Food Tour Osaka", item: URL },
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
          <span className={styles.breadCurrent}>Kuromon Market Food Tour Osaka</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            When the stalls of Osaka&apos;s kitchen are actually open, what the market is known for, its rules on
            rubbish and space, and five guided market walks compared.
          </p>
          <div className={styles.heroBadges}>
            {["Shop hours from the market", "Official market rules", "Five tours compared"].map((t) => (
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
              <strong>Kuromon Market</strong> has no single opening time: on the market&apos;s own shop list most of
              its <strong>about 150 shops</strong> open between <strong>8:30 and 10:00</strong> and close between{" "}
              <strong>16:00 and 18:00</strong>, and several close on Sundays and holidays (kuromon.com, {TODAY}).
              It is known for <strong>fugu in winter</strong> and <strong>hamo in summer</strong>, eaten on the spot
              along a 580 m covered arcade. A guided <strong>Kuromon Market food tour</strong> on Klook takes{" "}
              <strong>2 to 3.5 hours</strong>; the 2-hour wagyu tour lists five tastings.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={kuromonWagyuSennichimaeFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                2-hour wagyu food tour →
              </KlookLink>
              <KlookLink href={kuromonDotonboriSmallGroupTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Kuromon &amp; Dotonbori tour →
              </KlookLink>
            </div>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Most shops</p>
                <p className={styles.verdictStatValue}>~9:00 to 18:00</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Tour length</p>
                <p className={styles.verdictStatValue}>2 to 3.5 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Known for</p>
                <p className={styles.verdictStatValue}>Fugu (winter), hamo (summer)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Nearest station</p>
                <p className={styles.verdictStatValue}>Nippombashi exit 10, 5 min</p>
              </div>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Hours</span>
          <h2 className={styles.sectionTitle}>What Time Does Kuromon Market Open?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Most shops open between 8:30 and 10:00 and close between 16:00 and 18:00; there is no market-wide
            time. Several shops close on Sundays and public holidays, so a weekday morning sees the most stalls open.
          </p>
          <SimpleTable head={["", "Hours on the market's list", "What it means for you"]} rows={hoursRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: {TODAY} ({ext(KUROMON_EN_URL, "kuromon.com shop list")},{" "}
            {ext(KUROMON_INFO_URL, "Kuromon Information Center")}). The first row is our reading of those hours,
            not an official market time.
          </p>
          <p className={styles.bodyText}>
            The early stalls suit an early arrival: the{" "}
            <Link href="/guides/transport/tokyo-to-osaka-night-bus">Tokyo to Osaka night bus</Link> sets down in
            Namba around 7:30, a short walk from the market.
          </p>
        </section>

        {/* Compare tours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare tours</span>
          <h2 className={styles.sectionTitle}>Which Kuromon Market Food Tour Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Book the 2-hour wagyu tour if you want the tastings named in advance; book the 3.5-hour Doguyasuji tour
            if you also want Osaka&apos;s kitchenware street. The table shows only what each listing states.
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
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>Answer: the 2-hour wagyu tour for most visitors</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>2 hours</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>5 named on the listing</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>Kuromon + Dotonbori</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>3.5 hours if you want the kitchenware street too</td>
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
            <KlookLink href={kuromonWagyuSennichimaeFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kuromon + wagyu, 2 hours →
            </KlookLink>
            <KlookLink href={kuromonDotonboriSmallGroupTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kuromon + Dotonbori, 2 hours →
            </KlookLink>
            <KlookLink href={kuromonDoguyasujiFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kuromon + Doguyasuji, 3.5 hours →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="Book these with your Kuromon Market tour" cards={sameDayCards} />

        {/* What to eat */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>What to eat</span>
          <h2 className={styles.sectionTitle}>What Should You Eat at Kuromon Market?</h2>
          <p className={styles.bodyText}>
            Fugu (blowfish) in winter and hamo (pike conger) in summer: the market says about one in ten of its fish
            shops specialises in the two. For eating on the spot, it names seafood skewers grilled at the fish shops,
            fresh fruit juice from the fruit shops and matcha soft serve from the tea shop.
          </p>
          <p className={styles.bodyText}>
            The 2-hour wagyu tour lists wagyu, mochi, a seafood cracker, takoyaki and gyoza across Kuromon,
            Sennichimae and Dotonbori. The market&apos;s own site also tags shops with vegetarian, vegan and halal
            options, which is worth checking before a tour if you have a diet to keep.
          </p>
        </section>

        {/* Rules */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Etiquette</span>
          <h2 className={styles.sectionTitle}>Can You Eat While Walking in Kuromon Market?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes: Kuromon calls itself a place for tabe-aruki, eating as you stroll. Its rules are to step to the side
            to eat, take your rubbish back to the shop that sold it, and not to smoke.
          </p>
          <SimpleTable head={["", "The market's rule", "Detail"]} rows={rulesRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: {TODAY} ({ext(KUROMON_INFO_URL, "kuromon.com Information Center rules")},{" "}
            {ext(KUROMON_EN_URL, "about the market")}).
          </p>
        </section>

        {/* Worth it */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Worth it?</span>
          <h2 className={styles.sectionTitle}>Is Kuromon Market Worth It?</h2>
          <p className={styles.bodyText}>
            Yes, in the morning and for seafood eaten on the spot; less so after mid-afternoon, when many shops have
            closed. The market is free to walk, so a tour is worth it mainly if you want the stalls chosen and the
            food explained. For Osaka&apos;s evening food streets instead, see our{" "}
            <Link href="/guides/attractions/osaka-food-tour">Osaka food tour</Link> guide to Dotonbori and Shinsekai.
          </p>
        </section>

        {/* Kuromon vs Nishiki */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare markets</span>
          <h2 className={styles.sectionTitle}>Kuromon vs Nishiki Market: Which Is Better?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Kuromon for seafood and fugu eaten on the spot; Nishiki for Kyoto pickles, yuba and sweets. The bigger
            practical difference is the eating rule: Kuromon allows eating as you stroll, Nishiki does not.
          </p>
          <SimpleTable
            head={["", "Kuromon Market (Osaka)", "Nishiki Market (Kyoto)"]}
            rows={[
              ["Answer", "Seafood and fugu, eaten as you stroll", "Kyoto food to taste at each shop"],
              ["Length", "About 580 m, about 150 shops", "About 390 m"],
              ["Known for", "Fugu (winter), hamo (summer), seafood skewers", "Pickles, yuba, fu, tofu, wagashi"],
              ["Eating while walking", "Allowed; step to the side, return rubbish", "Not allowed; eat at the shop"],
              ["Days to avoid", "Sundays and holidays (several shops shut)", "Wednesdays and 1–3 January"],
              ["Nearest station", "Nippombashi exit 10, about 5 min", "Shijo / Karasuma, about 3 min"],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: {TODAY} for Kuromon ({ext(KUROMON_EN_URL, "kuromon.com")}); Nishiki from
            kyoto-nishiki.or.jp, read 7 December 2026. For Kyoto, see our{" "}
            <Link href="/guides/attractions/kyoto-nishiki-market-food-tour">Nishiki Market food tour</Link> guide.
          </p>
        </section>

        {/* Getting there */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do You Get to Kuromon Market?</h2>
          <p className={styles.bodyText}>
            About 5 minutes on foot from exit 10 of Nippombashi Station on the Osaka Metro Sennichimae Line, which
            is one stop from Namba. Tour meeting points differ (the wagyu tour meets at Kintetsu Nipponbashi exit
            10), so use the one on your booking. Checked {TODAY} on the market&apos;s{" "}
            {ext(KUROMON_ACCESS_URL, "access page")}. To fit the market into a trip, see the{" "}
            <Link href="/guides/attractions/osaka-3-day-itinerary">Osaka 3-day itinerary</Link> or the{" "}
            <Link href="/guides/attractions/osaka-4-day-itinerary">Osaka 4-day itinerary</Link>.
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
          heading="Kuromon Market Food Tours on Klook"
          intro="Three tours that cover most readers: a 2-hour tasting walk with wagyu, a small-group Kuromon and Dotonbori morning or afternoon, and a longer walk with the kitchenware street. Open one for the price and times on your date."
          tours={[kuromonWagyuSennichimaeFoodTour, kuromonDotonboriSmallGroupTour, kuromonDoguyasujiFoodTour]}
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
            <h2 className={styles.ctaBannerTitle}>Two hours of Osaka&apos;s kitchen, with the stalls chosen for you</h2>
            <p className={styles.ctaBannerDesc}>
              Pick a weekday morning, choose the length, then check your date.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={kuromonWagyuSennichimaeFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the 2-hour tour →
              </KlookLink>
              <KlookLink href={kuromonDoguyasujiFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the 3.5-hour tour →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
