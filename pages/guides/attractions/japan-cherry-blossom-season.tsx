import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import { hreflangLinks } from "../../../components/Hreflang";
import KlookLink from "../../../components/KlookLink";
import Stay22Button from "../../../components/Stay22Button";
import Stay22Map from "../../../components/Stay22Map";
import EsimPriceCtas from "../../../components/EsimPriceCtas";
import { GygCompareButton } from "../../../components/GygCompare";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import type { GygListing } from "../../../lib/gyg-links";
import {
  fujiCherryBlossomHakoneTour,
  fujiKawaguchikoFlowerTour,
  jrPassWholeJapan,
  kyotoCherryBlossomTour,
  kyotoNightCherryBlossomTour,
  kyotoStayAreas,
  tokyoStayAreas,
  yoshinoCherryBlossomTour,
} from "../../../lib/klook-links";

/**
 * Japan cherry blossom season — task jtk-20261222-01 (22 Dec 2026). Built for the season
 * words Bing shows demand for ("cherry blossom season japan", "japan cherry blossom",
 * "sakura japan"); "japan cherry blossom tour" had no Bing data, so tours sit in the booking
 * sections rather than the title. Itinerary pages keep the day plans; this page answers
 * "when" and "where".
 *
 * Sources, all read 22 Dec 2026:
 * - JMA normals (1991–2020) and 2021–2026 dates: data.jma.go.jp/sakura/data/sakura003_07.html
 *   (first bloom) and sakura004_07.html (full bloom). Somei-yoshino except where noted.
 * - 2027 forecast: Japan Meteorological Corporation (n-kishou.com), first forecast published
 *   17 Dec 2026, next due 5 Jan 2027; Kawazu-zakura original tree from 27 Jan, full mid–late Feb.
 *   Weathernews and the Japan Weather Association had not published a 2027 mainland forecast on
 *   22 Dec (Weathernews' first 2026 forecast came on 8 Jan 2026).
 * - Shinjuku Gyoen (Ministry of the Environment): ¥500, 9:00–18:00 from 15 Mar, open daily
 *   25 Mar–24 Apr, possible advance reservation on busy days; about 900 trees of about 70
 *   varieties, about 300 Somei-yoshino.
 * - Ueno Park: tokyo-park.or.jp — free, open at all times, 2 min from JR Ueno.
 * - Meguro River: city.meguro.tokyo.jp — about 800 trees along the river.
 * - Maruyama Park light-up: ja.kyoto.travel event 4081 — 2026: 24 Mar–8 Apr, 18:00–22:00.
 * - Arashiyama: ja.kyoto.travel flower page — usual best time early April, free.
 * - Nishinomaru Garden: osaka-info.jp — about 300 trees, admission to 20:00 in blossom season;
 *   fee ¥300 as on our osaka-castle-tickets page (pass operator's list, 3 Dec 2026).
 * - Yoshino: town.yoshino.nara.jp — "said to be 30,000" mostly Shiro-yamazakura, early to
 *   mid April; 2026 full bloom 1 Apr (Shimo-senbon) to 9 Apr (Oku-senbon).
 * - Hirosaki: hirosakipark.jp — about 2,600 trees, festival 16 Apr–5 May 2027, Honmaru ¥320,
 *   paid 9:00–21:00 during the festival; the festival site advises booking rooms early.
 * - Himeji Castle: himejicastle.jp/en — adults ¥2,500; Nishinomaru evening opening as carried
 *   on himeji-castle-day-trip (2026: 27 Mar–5 Apr, ¥600; 2027 not announced).
 * - Fuji-Kawaguchiko Sakura Festival: fujisan.ne.jp/news/5698 — north-shore walking trail,
 *   free, lit sunset–21:00; 2026 edition ended, 2027 dates not yet listed.
 * No Klook prices. Klook links go out as ?aid=119070 (no ad id free, spare = 0). Nothing here
 * is first-hand.
 */

const CHECKED_ISO = "2026-12-22";
const CHECKED = checkedLabel(CHECKED_ISO);

const ROUTE = "/guides/attractions/japan-cherry-blossom-season";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const SLUG = "japan-cherry-blossom-season";

const TITLE = "Japan Cherry Blossom Season 2027: Dates, Best Spots & Tours";
const DESCRIPTION =
  "Japan cherry blossom season 2027: normal bloom and full-bloom dates for 8 cities, the first forecast (Tokyo about 19 March), 11 spots with fees and tours.";

const SRC = {
  jmaBloom: "https://www.data.jma.go.jp/sakura/data/sakura003_07.html",
  jmaFull: "https://www.data.jma.go.jp/sakura/data/sakura004_07.html",
  jmc: "https://n-kishou.com/corp/news-contents/sakura/",
  gyoen: "https://policies.env.go.jp/national-garden/shinjukugyoen/english/guide/information/",
  gyoenSakura: "https://policies.env.go.jp/national-garden/shinjukugyoen/highlights/sakura/",
  ueno: "https://www.tokyo-park.or.jp/park/ueno/",
  meguro: "https://www.city.meguro.tokyo.jp/meguroplus/20230322.html",
  maruyama: "https://ja.kyoto.travel/event/single.php?event_id=4081",
  arashiyama: "https://ja.kyoto.travel/flower/sakura/single.php?flower_id=1122",
  nishinomaru: "https://osaka-info.jp/en/spot/osaka-castle-nishinomaru-garden/",
  yoshino: "https://www.town.yoshino.nara.jp/promotion/kankojoho/yoshinoyama/ohanamijoho/1413.html",
  hirosaki: "https://www.hirosakipark.jp/price.html",
  hirosakiFest: "https://www.hirosakipark.jp/sakura/",
  himeji: "https://www.himejicastle.jp/en/",
  kawaguchiko: "https://fujisan.ne.jp/news/5698/",
};

/** GetYourGuide's Japan cherry blossom category (search index, 22 Dec 2026). */
const gygJapanCherryBlossom: GygListing = {
  title: "Cherry blossom experiences in Japan",
  what: "GetYourGuide's Japan cherry blossom category: guided hanami walks, Shinjuku Gyoen and Meguro River strolls and seasonal cruises",
  url: "https://www.getyourguide.com/japan-l169034/cherry-blossom-experiences-tc2507/",
};

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type CityRow = { city: string; bloom: string; full: string; f2027: string; y2026: string };

/** JMA normals (1991–2020), JMC's 17 Dec 2026 forecast, JMA's 2026 observations. First row is the answer. */
const cityRows: CityRow[] = [
  {
    city: "Tokyo, Kyoto, Osaka — the answer",
    bloom: "24–27 March",
    full: "31 March – 4 April",
    f2027: "Bloom about 19–24 March, full bloom about 27 March – 1 April",
    y2026: "Full bloom 28 Mar – 3 Apr",
  },
  { city: "Sapporo", bloom: "1 May", full: "6 May", f2027: "About 20 Apr / about 23 Apr", y2026: "18 Apr / 24 Apr" },
  { city: "Sendai", bloom: "8 April", full: "13 April", f2027: "About 31 Mar / about 5 Apr", y2026: "31 Mar / 4 Apr" },
  { city: "Tokyo", bloom: "24 March", full: "31 March", f2027: "About 19 Mar / about 27 Mar", y2026: "19 Mar / 28 Mar" },
  { city: "Nagoya", bloom: "24 March", full: "2 April", f2027: "About 20 Mar / about 30 Mar", y2026: "17 Mar / 30 Mar" },
  { city: "Kyoto", bloom: "26 March", full: "4 April", f2027: "About 24 Mar / about 1 Apr", y2026: "23 Mar / 30 Mar" },
  { city: "Osaka", bloom: "27 March", full: "4 April", f2027: "About 24 Mar / about 31 Mar", y2026: "26 Mar / 3 Apr" },
  { city: "Hiroshima", bloom: "25 March", full: "3 April", f2027: "About 21 Mar / about 31 Mar", y2026: "19 Mar / 30 Mar" },
  { city: "Fukuoka", bloom: "22 March", full: "31 March", f2027: "About 22 Mar / about 31 Mar", y2026: "24 Mar / 3 Apr" },
];

type SpotRow = { spot: string; when: string; fee: string; night: string; note: string };

const spotRows: SpotRow[] = [
  {
    spot: "Short answer",
    when: "Tokyo late March, Kyoto and Osaka about a week later",
    fee: "Most spots are free; Shinjuku Gyoen ¥500",
    night: "Kyoto's Maruyama Park and Osaka's Nishinomaru Garden",
    note: "Tokyo: Shinjuku Gyoen or Ueno. Kyoto: Maruyama Park at night, the Philosopher's Path by day. Day trips: Yoshino, Himeji, Lake Kawaguchi",
  },
  {
    spot: "Ueno Park (Tokyo)",
    when: "With Tokyo's full bloom (normal 31 Mar)",
    fee: "Free (some facilities paid)",
    night: "The park is open at all hours",
    note: "2 min on foot from JR Ueno; the Tokyo National Museum and Shinobazu Pond are in the same park",
  },
  {
    spot: "Meguro River, Nakameguro (Tokyo)",
    when: "With Tokyo's full bloom",
    fee: "Free (a public riverside)",
    night: "2027 plans not yet published by Meguro City",
    note: "About 800 trees lining the river, branches over the water",
  },
  {
    spot: "Shinjuku Gyoen (Tokyo)",
    when: "Somei-yoshino late March – early April; double-flowered trees mid to late April",
    fee: "¥500 adults, ¥250 students 16+ and 65+, free 15 and under",
    night: "No — 9:00–18:00 from 15 March (last entry 17:30)",
    note: "About 900 trees of about 70 varieties; open every day 25 Mar – 24 Apr; busy days may need an advance reservation",
  },
  {
    spot: "Philosopher's Path (Kyoto)",
    when: "With Kyoto's full bloom (normal 4 Apr)",
    fee: "Free (a public canal-side path)",
    night: "No official light-up listed",
    note: "A canal-side walk on the east side of the city, towards Ginkaku-ji",
  },
  {
    spot: "Maruyama Park (Kyoto)",
    when: "Late March – early April (the 2026 light-up ran 24 Mar – 8 Apr)",
    fee: "Free",
    night: "Yes — 2026: 24 Mar – 8 Apr, 18:00–22:00, with bonfires to 1 Apr",
    note: "The Gion weeping cherry, a second-generation tree, beside Yasaka Shrine",
  },
  {
    spot: "Arashiyama (Kyoto)",
    when: "Usually early April (Kyoto City Tourism Association)",
    fee: "Free",
    night: "No light-up listed for spring",
    note: "The view across Togetsukyo Bridge; JR Saga-Arashiyama or Randen Arashiyama",
  },
  {
    spot: "Osaka Castle — Nishinomaru Garden",
    when: "With Osaka's full bloom (normal 4 Apr)",
    fee: "Garden ¥300; the park around it is free",
    night: "Yes — admission until 20:00 in blossom season",
    note: "About 300 trees, mostly Somei-yoshino, below the keep",
  },
  {
    spot: "Mt. Yoshino (Nara)",
    when: "Early to mid April, from the lower slopes up; 2026 full bloom 1 Apr (Shimo-senbon) to 9 Apr (Oku-senbon)",
    fee: "Free",
    night: "Not confirmed on the town's page",
    note: "Said to be 30,000 trees, mostly Shiro-yamazakura; Kintetsu Yoshino Station at the foot",
  },
  {
    spot: "Hirosaki Castle (Aomori)",
    when: "Late April; Hirosaki Cherry Blossom Festival 16 Apr – 5 May 2027",
    fee: "Honmaru and Kita-no-kuruwa ¥320 adults; the rest of the park free",
    night: "Yes — paid area open 9:00–21:00 and lit during the festival",
    note: "About 2,600 trees; the late-season pick (Aomori's normal full bloom is 26 Apr)",
  },
  {
    spot: "Himeji Castle (Hyogo)",
    when: "Late March – early April",
    fee: "¥2,500 adults 18+ (castle); Nishinomaru evening opening ¥600 in 2026",
    night: "Yes — 2026: 27 Mar – 5 Apr, 18:30–21:00; 2027 dates not announced",
    note: "Himeji City warns of crowds from before opening until closing in blossom season",
  },
  {
    spot: "Lake Kawaguchi (Yamanashi)",
    when: "Fuji-Kawaguchiko Sakura Festival — 2027 dates not yet listed",
    fee: "Free",
    night: "Yes — lit from sunset to 21:00",
    note: "On the north-shore walking trail by Kawaguchiko Enkei Hall, with Mt. Fuji across the water",
  },
];

const missRows = [
  {
    when: "Too late for Honshu — the answer: go north",
    where: "Hirosaki (festival to 5 May 2027), Hakodate (normal full bloom 2 May), Sapporo (6 May)",
    note: "For 2027 the forecast moves Sapporo's full bloom to about 23 April",
  },
  {
    when: "Too early (January – February)",
    where: "Kawazu-zakura in Kawazu, Izu; Okinawa's hikan-zakura (Naha's normal first bloom 16 Jan)",
    note: "Kawazu's original tree is forecast to start about 27 Jan 2027, full bloom mid to late February",
  },
  {
    when: "Just after the Somei-yoshino in Tokyo",
    where: "Shinjuku Gyoen's double-flowered trees",
    note: "Ichiyo early to mid April, Kanzan mid to late April (Shinjuku Gyoen)",
  },
  {
    when: "Just after in Nara",
    where: "Mt. Yoshino's upper slopes",
    note: "In 2026 Oku-senbon reached full bloom eight days after Shimo-senbon",
  },
];

const faqItems = [
  {
    q: "When is cherry blossom season in Japan in 2027?",
    a: "For Tokyo, Kyoto and Osaka, late March to early April. The Japan Meteorological Agency's normals put full bloom at 31 March in Tokyo and 4 April in Kyoto and Osaka. The first 2027 forecast (Japan Meteorological Corporation, 17 December 2026) has Tokyo blooming about 19 March and in full bloom about 27 March, earlier than normal; the next update is due 5 January 2027.",
  },
  {
    q: "What is the best week to see cherry blossoms in Tokyo and Kyoto?",
    a: "Aim for full bloom: around 31 March in Tokyo and 4 April in Kyoto in a normal year, and about 27 March and 1 April on the first 2027 forecast. A trip covering roughly 25 March to 5 April catches both cities in most years; in 2026 Tokyo reached full bloom on 28 March and Kyoto on 30 March.",
  },
  {
    q: "Where is the best place to see cherry blossoms in Japan?",
    a: "In Tokyo, Shinjuku Gyoen (¥500, about 900 trees of about 70 varieties) or Ueno Park (free). In Kyoto, Maruyama Park's lit weeping cherry at night and the Philosopher's Path by day. As day trips, Mt. Yoshino (said to be 30,000 trees), Himeji Castle and Lake Kawaguchi with Mt. Fuji. Late in the season, Hirosaki Castle in Aomori.",
  },
  {
    q: "Is it too late to see cherry blossoms in Japan in mid-April?",
    a: "Not if you go north or uphill. Hirosaki's festival runs 16 April to 5 May 2027, Sapporo's normal full bloom is 6 May, Mt. Yoshino's upper slopes bloom later than its lower ones, and Shinjuku Gyoen's double-flowered Kanzan trees flower mid to late April.",
  },
  {
    q: "Do you need to book for cherry blossom season in Japan?",
    a: "Book hotels once your dates are fixed, with free cancellation, because the 2027 forecast will still move. Shinjuku Gyoen may require an advance reservation on busy days in the season, and Hirosaki's festival site advises booking festival-period rooms early. Most parks and riversides need no ticket.",
  },
];

const related = [
  { href: "/guides/attractions/japan-first-time-itinerary", title: "Japan First Time Itinerary: Tokyo, Kyoto & Osaka" },
  { href: "/guides/attractions/japan-10-day-itinerary", title: "Japan 10 Day Itinerary" },
  { href: "/guides/attractions/japan-14-day-itinerary", title: "Japan 14 Day Itinerary" },
  { href: "/guides/attractions/kyoto-3-day-itinerary", title: "Kyoto 3 Day Itinerary" },
  { href: "/guides/attractions/where-to-stay-in-kyoto", title: "Where to Stay in Kyoto" },
  { href: "/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "Kawaguchiko Day Trip from Tokyo" },
  { href: "/guides/attractions/himeji-castle-day-trip", title: "Himeji Castle Day Trip from Osaka" },
  { href: "/guides/attractions/kansai-area-pass", title: "Kansai Area Pass" },
  { href: "/guides/transport/tokyo-wide-pass", title: "JR Tokyo Wide Pass" },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

function CtaRow({ children }: { children: ReactNode }) {
  return <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>{children}</div>;
}

function K({ href, children }: { href: string; children: ReactNode }) {
  return (
    <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
      {children}
    </KlookLink>
  );
}

function SimpleTable({ head, rows }: { head: string[]; rows: string[][] }) {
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
            {rows.map((row, r) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={i} className={i === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.84rem" }}>
                    {r === 0 && i === 0 ? <strong>{cell}</strong> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function JapanCherryBlossomSeasonPage({ updated }: { updated: PageUpdated }) {
  const sourceNote = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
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
                { "@type": "ListItem", position: 4, name: TITLE, item: URL },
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
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            When the cherry blossoms open in eight Japanese cities, where to see them in Tokyo, Kyoto, Osaka and
            beyond, and what to book before the forecast settles.
          </p>
          <div className={styles.heroBadges}>
            {["JMA normals for 8 cities", "First 2027 forecast (17 Dec)", "11 spots: fees and night viewing", "Last checked 22 Dec 2026"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Quick Answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Tokyo full bloom (normal)</p>
                <p className={styles.verdictStatValue}>31 March</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Kyoto & Osaka full bloom (normal)</p>
                <p className={styles.verdictStatValue}>4 April</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2027 first forecast, Tokyo</p>
                <p className={styles.verdictStatValue}>Bloom ~19 Mar, full ~27 Mar</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Sapporo full bloom (normal)</p>
                <p className={styles.verdictStatValue}>6 May</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              Cherry blossom season in Japan reaches Tokyo, Kyoto and Osaka from late March to early April: the
              Japan Meteorological Agency&apos;s 1991–2020 normals put the first blossoms at <strong>24 March in
              Tokyo and 26 March in Kyoto</strong>, and full bloom at <strong>31 March in Tokyo and 4 April in
              Kyoto and Osaka</strong>, with Sapporo a month later (full bloom 6 May). For 2027, the first published
              forecast — Japan Meteorological Corporation, 17 December 2026 — has Tokyo blooming{" "}
              <strong>about 19 March</strong> with full bloom about 27 March, five and four days earlier than
              normal; its next update is due 5 January 2027. Weathernews and the Japan Weather Association had not
              yet published a 2027 forecast on {CHECKED}.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.6rem", marginTop: "1rem" }}>
              <Stay22Button place="ueno" />
              <Stay22Button place="gion" />
            </div>
          </div>
        </div>

        {/* 1. When */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Dates</span>
          <h2 className={styles.sectionTitle}>When Is Cherry Blossom Season in Japan in 2027?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Late March to early April in Tokyo, Kyoto, Osaka, Nagoya, Hiroshima and Fukuoka; mid-April
            in Sendai; late April to early May in Sapporo.</strong> First bloom is the day five or six flowers
            open on the sample tree, full bloom the day about 80% of the buds are open — aim your trip at full
            bloom. In 2026 the gap between the two was 4 days in Sendai and up to 13 in Nagoya. The dates also
            move by up to two weeks from year to year: from 2021 to 2026, Tokyo&apos;s full bloom fell between 22
            March (2021 and 2023) and 4 April (2024), and Kyoto&apos;s between 24 March (2023) and 5 April (2024
            and 2025). The Japan Meteorological Agency records the dates; the forecasts come from private
            weather companies.
          </p>
          <SimpleTable
            head={["City", "Normal first bloom", "Normal full bloom", "2027 forecast: bloom / full (17 Dec 2026)", "2026 actual: bloom / full"]}
            rows={cityRows.map((r) => [r.city, r.bloom, r.full, r.f2027, r.y2026])}
          />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — normals (1991–2020 averages, Somei-yoshino) and 2026 dates from the Japan
            Meteorological Agency: {ext(SRC.jmaBloom, "first bloom")} and {ext(SRC.jmaFull, "full bloom")}{" "}
            (data.jma.go.jp/sakura/data/). 2027 forecast: Japan Meteorological Corporation&apos;s first forecast,{" "}
            {ext(SRC.jmc, "n-kishou.com/corp/news-contents/sakura/")}, published 17 December 2026; forecasts are
            revised through the winter, so treat them as a guide until March.
          </p>
        </section>

        {/* 2. Where */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Spots</span>
          <h2 className={styles.sectionTitle}>Where Are the Best Places to See Cherry Blossoms in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Shinjuku Gyoen or Ueno Park in Tokyo, Maruyama Park and the Philosopher&apos;s Path in Kyoto,
            Osaka Castle&apos;s Nishinomaru Garden, and Mt. Yoshino, Himeji Castle or Lake Kawaguchi as day
            trips.</strong> Most are free; the paid ones are Shinjuku Gyoen (¥500), the Nishinomaru Garden (¥300),
            Hirosaki&apos;s castle grounds (¥320) and Himeji Castle itself (¥2,500).
          </p>
          <SimpleTable
            head={["Spot", "When to go", "Admission", "Night viewing", "Good to know"]}
            rows={spotRows.map((r) => [r.spot, r.when, r.fee, r.night, r.note])}
          />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(SRC.gyoen, "Shinjuku Gyoen admission")} and{" "}
            {ext(SRC.gyoenSakura, "its cherry page")} (Ministry of the Environment); {ext(SRC.ueno, "Ueno Park")}{" "}
            (Tokyo Metropolitan Park Association); {ext(SRC.meguro, "Meguro City")}; {ext(SRC.maruyama, "Maruyama Park light-up")}{" "}
            and {ext(SRC.arashiyama, "Arashiyama")} (Kyoto City Tourism Association); {ext(SRC.nishinomaru, "Nishinomaru Garden")}{" "}
            (OSAKA-INFO; the ¥300 fee as on our <Link href="/guides/attractions/osaka-castle-tickets">Osaka Castle tickets</Link>{" "}
            page); {ext(SRC.yoshino, "Yoshino Town")}; {ext(SRC.hirosaki, "Hirosaki Park fees")} and{" "}
            {ext(SRC.hirosakiFest, "festival dates")}; {ext(SRC.himeji, "Himeji Castle")} (the evening opening from
            our <Link href="/guides/attractions/himeji-castle-day-trip">Himeji Castle day trip</Link> page);{" "}
            {ext(SRC.kawaguchiko, "Fuji-Kawaguchiko Sakura Festival")}. 2027 light-up dates were not yet
            published for Maruyama Park, Himeji or Lake Kawaguchi.
          </p>
        </section>

        {/* 3. Hotels */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Book first</span>
          <h2 className={styles.sectionTitle}>Do You Need to Book Hotels Early for Sakura Season?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Book as soon as your dates are fixed, on a free-cancellation rate: no city publishes a date
            by which rooms run out, but the blossom weeks are fixed by the weather, not by you.</strong> Hirosaki&apos;s
            own festival site tells visitors to book festival-period rooms early, and Shinjuku Gyoen warns that
            busy days in the season may need an advance entry reservation. A room near Ueno puts Ueno Park and
            Yanaka on foot; one in Gion puts Maruyama Park&apos;s light-up a short walk away.
          </p>
          <Stay22Map place="ueno" withButton />
          <Stay22Map place="gion" withButton />
          <CtaRow>
            <K href={tokyoStayAreas[2].url}>Ueno / Asakusa hotels on Klook →</K>
            <K href={kyotoStayAreas[2].url}>Gion / Higashiyama hotels on Klook →</K>
            <K href={kyotoStayAreas[0].url}>Kyoto Station hotels on Klook →</K>
          </CtaRow>
          <p className={styles.bodyText} style={sourceNote}>
            Areas compared in <Link href="/guides/attractions/where-to-stay-in-kyoto">where to stay in Kyoto</Link>.
            Nightly rates are not quoted here: they change by date, and the map and Klook show live prices.
          </p>
        </section>

        {/* 4. Tours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Tours</span>
          <h2 className={styles.sectionTitle}>Are Cherry Blossom Tours Worth It?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>For Mt. Yoshino and the Fuji lakes, yes — they are long public-transport days with several
            stops, and a coach joins them up; in Tokyo and Kyoto the main spots are free and a train ride apart,
            so a tour mostly adds a guide.</strong> Before you book, read how the listing handles an early or
            late bloom: tours are sold for the season, not for full bloom.
          </p>
          <SimpleTable
            head={["Tour", "What it covers", "Departs"]}
            rows={[
              [fujiCherryBlossomHakoneTour.title, fujiCherryBlossomHakoneTour.desc, "Tokyo"],
              [fujiKawaguchikoFlowerTour.title, fujiKawaguchikoFlowerTour.desc, "Tokyo"],
              [yoshinoCherryBlossomTour.title, yoshinoCherryBlossomTour.desc, "Osaka"],
              [kyotoCherryBlossomTour.title, kyotoCherryBlossomTour.desc, "Kyoto"],
              [kyotoNightCherryBlossomTour.title, kyotoNightCherryBlossomTour.desc, "Kyoto (evening)"],
            ]}
          />
          <CtaRow>
            <K href={fujiCherryBlossomHakoneTour.url}>Mt. Fuji cherry blossom tour →</K>
            <K href={yoshinoCherryBlossomTour.url}>Yoshino cherry blossom tour →</K>
            <K href={kyotoCherryBlossomTour.url}>Kyoto cherry blossom tour →</K>
          </CtaRow>
          <CtaRow>
            <K href={kyotoNightCherryBlossomTour.url}>Kyoto night blossom tour →</K>
            <K href={fujiKawaguchikoFlowerTour.url}>Fuji lakes flower day tour →</K>
            <GygCompareButton slug={SLUG} listing={gygJapanCherryBlossom} />
          </CtaRow>
          <p className={styles.bodyText} style={sourceNote}>
            Listings confirmed in Klook&apos;s and GetYourGuide&apos;s search indexes on {CHECKED}; stops are as each
            listing names them. Prices and 2027 dates are on the listings. Doing it yourself:{" "}
            <Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo">Kawaguchiko day trip from Tokyo</Link>{" "}
            and <Link href="/guides/attractions/himeji-castle-day-trip">Himeji Castle day trip</Link>.
          </p>
        </section>

        {/* 5. Rail passes */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Getting around</span>
          <h2 className={styles.sectionTitle}>Which Rail Pass Works for a Cherry Blossom Trip?</h2>
          <p className={styles.bodyText}>
            <strong>Follow the blossom from Tokyo to Kyoto and Osaka on a nationwide JR Pass only if your
            route adds long rides beyond that; around Kansai (Himeji, Nara, Kyoto) the{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link> is the regional option, and
            from Tokyo the <Link href="/guides/transport/tokyo-wide-pass">JR Tokyo Wide Pass</Link> covers the
            Fuji lakes run.</strong> Whether the whole-country pass pays is worked through in our{" "}
            <Link href="/guides/transport/jr-pass-guide">JR Pass guide</Link>.
          </p>
          <CtaRow>
            <K href={jrPassWholeJapan.url}>Check the JR Pass on Klook →</K>
          </CtaRow>
        </section>

        {/* 6. Missed it */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Plan B</span>
          <h2 className={styles.sectionTitle}>What If You Miss the Cherry Blossoms?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Go north or uphill if you are late — Hirosaki, Hakodate and Sapporo bloom from mid-April
            into May — and go to Kawazu or Okinawa if you are early.</strong> Later-flowering varieties also
            stretch the season in the cities.
          </p>
          <SimpleTable head={["If you are…", "Where", "Dates"]} rows={missRows.map((r) => [r.when, r.where, r.note])} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — Hakodate, Sapporo, Aomori and Naha normals from the Japan Meteorological
            Agency (Naha observes hikan-zakura); Kawazu-zakura from {ext(SRC.jmc, "Japan Meteorological Corporation")};{" "}
            {ext(SRC.hirosakiFest, "Hirosaki festival")}; {ext(SRC.gyoenSakura, "Shinjuku Gyoen")};{" "}
            {ext(SRC.yoshino, "Yoshino Town")}.
          </p>
        </section>

        <EsimPriceCtas
          placement="cherry-blossom-esim"
          lead="Bloom reports, forecast updates and light-up notices are all online — mobile data for the trip:"
        />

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

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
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

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Hold the room, then watch the forecast</h2>
            <p className={styles.ctaBannerDesc}>
              A free-cancellation booking in Tokyo and Kyoto now; the next forecast update is due 5 January 2027.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.6rem" }}>
              <Stay22Button place="ueno" />
              <Stay22Button place="gion" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
