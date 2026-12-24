import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import styles from "../../../styles/BestEsimJapan.module.css";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  arashiyamaNaraTodaijiTour,
  jrKansaiAreaPass3276,
  kintetsuRailPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  naraAfternoonGuidedTour,
  naraHalfDayBusTourOsaka,
  naraHalfDayBusTourWakakusa,
  naraHotels,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Nara deer park tour — entry page for "Nara deer park tour" and "Nara Park guided tour".
 * Added 7 Dec 2026 (task jtk-20261207-02).
 *
 * How it differs from its neighbours:
 *  - nara-day-trip is Nara on your own: trains, fares and a self-guided route;
 *  - kyoto-nara-day-tour-from-osaka compares coach days that do Kyoto AND Nara from Osaka;
 *  - this page compares guided tours centred on Nara Park and Todai-ji, from Kyoto, Osaka
 *    or Nara itself, and says which to book.
 *
 * Sources:
 *  - Todai-ji (todaiji.or.jp/information/haikan/, node fetch 7 Dec 2026): Daibutsuden
 *    7:30–17:30 Apr–Oct, 8:00–17:00 Nov–Mar; adult ¥800, elementary ¥400; cash only;
 *    open daily barring special events; audio guide ¥500, lent 10:00–16:30 Nov–Mar.
 *    20 min on foot from Kintetsu-Nara (information/access/, read 3 Dec for nara-day-trip).
 *  - Nara Deer Preservation Foundation (naradeer.com, node fetch 7 Dec 2026):
 *    learning/number.html — 1,687 deer counted on 15–16 Jul 2026 (411 stags, 990 does,
 *    286 fawns); learning/keihatsu.html — the deer are wild, can butt or knock people
 *    down, bow when they see senbei: give the cracker promptly, never tease; children are
 *    at more risk because they are at the deer's eye level.
 *  - Kasuga Taisha Special Worship ¥700, 9:00–16:00 (kasugataisha.or.jp, 3 Dec 2026).
 *  - Train times/fares as on nara-day-trip: Kintetsu Osaka-Namba–Kintetsu-Nara about 34 min
 *    ¥680; Kyoto–Kintetsu-Nara by limited express about 34 min (¥760 + ¥520); JR Kyoto–Nara
 *    about 41 min ¥720. Times from visitnara.jp (26 Oct 2026), fares from Kintetsu and JR
 *    West (3 Dec 2026).
 *  - Tours: Klook listings as shown in the www.klook.com search index on 7 Dec 2026 (the
 *    product pages return 403 to automated reads). No Klook price is printed.
 */

const TODAY = checkedLabel("2026-12-07");
const FARES_CHECKED = checkedLabel("2026-12-03");
const TIMES_CHECKED = checkedLabel("2026-10-26");

const TODAIJI_URL = "https://www.todaiji.or.jp/information/haikan/";
const DEER_COUNT_URL = "https://naradeer.com/learning/number.html";
const DEER_SAFETY_URL = "https://naradeer.com/learning/keihatsu.html";
const KASUGA_URL = "https://www.kasugataisha.or.jp/en/about_en/basic/";
const KINTETSU_FARES_URL = "https://www.kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf";
const JR_FARES_URL = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index41.html";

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

/** Getting to Nara Park on your own — the yardstick for a tour's travel time. */
const travelRows: ReactNode[][] = [
  ["Answer: about 34–41 min by train, then 20 min on foot", "Osaka-Namba or Kyoto", "Kintetsu-Nara is the closer station", "—"],
  ["Osaka-Namba → Kintetsu-Nara", "Kintetsu Rapid Express", "37–38 min", "¥680"],
  ["Kyoto → Kintetsu-Nara", "Kintetsu Limited Express", "About 34 min", "¥760 + ¥520 limited express ticket"],
  ["Kyoto → JR Nara", "JR Nara Line Rapid", "About 41 min", "¥720"],
  ["Kintetsu-Nara → Todai-ji", "On foot through Nara Park", "About 20 min", "Free"],
];

/** Admissions and hours inside the park — official sites only. */
const siteRows: ReactNode[][] = [
  ["Answer: only Todai-ji's hall and Kasuga's inner sanctuary charge", "Nara Park itself is free and always open", "—"],
  ["Todai-ji Great Buddha Hall", "8:00–17:00 Nov–Mar; 7:30–17:30 Apr–Oct; open daily", "¥800 adult, ¥400 elementary — cash only"],
  ["Todai-ji audio guide", "Lent 10:00–16:30 Nov–Mar, 10:00–17:00 Apr–Oct; English among 9 languages", "¥500"],
  ["Kasuga Taisha, Special Worship of the Main Sanctuary", "9:00–16:00", "¥700 adult"],
  ["Deer in Nara Park", "1,687 counted in July 2026", "Free; crackers from park vendors"],
];

const tourRows = [
  {
    tour: naraAfternoonGuidedTour,
    name: "Nara afternoon tour from Kyoto & Osaka",
    from: "Kyoto Station (Kyoto Avanti B1F) or Hotel Granvia Osaka",
    length: "5 h 40 min",
    stops: "Todai-ji, Nara Park, Kasuga Taisha",
    guide: "Licensed English-speaking guide, coach",
  },
  {
    tour: naraHalfDayBusTourWakakusa,
    name: "Nara half-day bus tour (Mt. Wakakusa optional)",
    from: "JR Nara bus information center",
    length: "3 h 15 min – 4 h 10 min",
    stops: "Todai-ji, Kasuga Taisha, Kofuku-ji; Mt. Wakakusa optional",
    guide: "Japanese-speaking guide; free English or Chinese audio guide",
  },
  {
    tour: naraHalfDayBusTourOsaka,
    name: "Todai-ji, Nara Park & Kasuga half-day bus tour from Osaka",
    from: "Osaka",
    length: "4 h 40 min",
    stops: "Todai-ji, Nara Park, Kasuga Taisha",
    guide: "Guided group bus; 10 people minimum per booking",
  },
  {
    tour: kyotoNaraKiyomizuTour,
    name: "Kyoto & Nara day: Kiyomizu-dera, Fushimi Inari & Nara Park",
    from: "Osaka or Kyoto",
    length: NOT_SHOWN,
    stops: "Nara Park plus Kiyomizu-dera and Fushimi Inari",
    guide: NOT_SHOWN,
  },
];

const sameDayCards: KlookSameDayCard[] = [
  {
    label: naraHotels.title,
    kind: "Hotel",
    ctaLabel: "Check Nara hotels on Klook →",
    url: naraHotels.url,
    why: "Stay over and walk to Todai-ji for the 8:00 opening before the tour coaches arrive, or take the Nara-start half-day bus the next morning.",
  },
  {
    label: kintetsuRailPass.title,
    kind: "Pass",
    ctaLabel: "Check the Kintetsu Rail Pass →",
    url: kintetsuRailPass.url,
    why: "For the Nara-start tour: Kintetsu runs from Osaka-Namba and Kyoto to Kintetsu-Nara. Price it against the ¥680 Namba single first.",
  },
  {
    label: "Klook Japan eSIM",
    kind: "eSIM",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "Meeting points at Kyoto Avanti, Hotel Granvia Osaka or the JR Nara bus centre are easier to find with a map on your phone.",
  },
];

const faqItems = [
  {
    q: "How far is Nara deer park from Kyoto and Osaka?",
    a: `37–38 minutes by Kintetsu Rapid Express from Osaka-Namba (¥680, timetable read 24 Dec 2026), about 34 by Kintetsu from Kyoto (limited express, ¥760 + ¥520), or 41 minutes by JR from Kyoto (¥720), then about 20 minutes on foot from Kintetsu-Nara to Todai-ji. A guided coach tour from Kyoto or Osaka runs 5 h 40 min in total. Fares checked ${FARES_CHECKED}.`,
  },
  {
    q: "What is the best Nara deer park tour?",
    a: `For most visitors, the Nara afternoon tour from Kyoto or Osaka: a licensed English-speaking guide, a coach, and Todai-ji, Nara Park and Kasuga Taisha in 5 h 40 min. The Nara-start half-day bus tour is shorter, but its live guide speaks Japanese, with an English audio guide. Listings read ${TODAY}.`,
  },
  {
    q: "Do Nara tours include Todai-ji admission?",
    a: `It depends on the listing, so check what is included before you book. Todai-ji's Great Buddha Hall is ¥800 for an adult and ¥400 for elementary pupils, cash only, and opens 8:00–17:00 from November to March (official site, ${TODAY}).`,
  },
  {
    q: "Is it safe to feed the deer in Nara Park?",
    a: `Yes, with care. The Nara Deer Preservation Foundation says the 1,687 deer are wild and can butt or knock people over. When a deer bows at your crackers, hand them over promptly; never pretend to have food or hold it back. Children are at more risk because they are at a deer's eye level. Checked ${TODAY}.`,
  },
  {
    q: "Should you take a tour or visit Nara on your own?",
    a: "On your own if you are comfortable with trains: it is one train and a walk, and the park is free. Take a tour for an English-speaking guide at Todai-ji and Kasuga Taisha, or if you would rather not plan the day; take a Kyoto + Nara tour if you also want Fushimi Inari and Kiyomizu-dera.",
  },
];

const TITLE = "Nara Deer Park Tour 2026: Guided Tours from Kyoto & Osaka";
const DESCRIPTION =
  "Nara deer park tour compared: guided tours from Kyoto and Osaka run 3 to 6 hours with Todai-ji and Kasuga Taisha. On your own, Nara is 34–41 min by train.";

const ROUTE = "/guides/attractions/nara-deer-park-tour";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const relatedGuides = [
  { href: "/guides/attractions/nara-day-trip", title: "Nara Day Trip from Kyoto or Osaka: Route, Times & Costs 2026" },
  { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "Kyoto and Nara Day Tour From Osaka (2026): Which Itinerary to Book" },
  { href: "/guides/attractions/osaka-3-day-itinerary", title: "Osaka 3 Day Itinerary (2026): Day by Day, and What to Book" },
  { href: "/guides/attractions/kansai-5-day-itinerary", title: "Kansai 5 Day Itinerary (2026): Osaka, Kyoto, Nara & Kobe" },
  { href: "/guides/attractions/fushimi-inari-tour", title: "Fushimi Inari Tour 2026: Hike Time, Hours & Best Time" },
  { href: "/guides/attractions/kyoto-nishiki-market-food-tour", title: "Nishiki Market Food Tour Kyoto 2026: Hours & What to Eat" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function NaraDeerParkTourPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Nara Deer Park Tour", item: URL },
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
          <span className={styles.breadCurrent}>Nara Deer Park Tour</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Guided Nara Park and Todai-ji tours compared on where they start, how long they run and who does the
            talking, against the cost of going on your own.
          </p>
          <div className={styles.heroBadges}>
            {["Four tours compared", "Todai-ji hours re-read", "Deer safety rules"].map((t) => (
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
              <strong>Nara Park</strong> is <strong>37–38 minutes</strong> by Kintetsu Rapid Express from Osaka-Namba
              (about 34 by Kintetsu or 41 by JR from Kyoto), then about 20 minutes on foot to Todai-ji. The best{" "}
              <strong>Nara deer park tour</strong> for most visitors is the <strong>Nara afternoon tour from Kyoto
              or Osaka</strong>: 5 h 40 min with a licensed English-speaking guide, a coach, and Todai-ji, Nara Park
              and Kasuga Taisha; the 3–4 hour Nara-start bus tour has a Japanese guide with an English audio guide.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={naraAfternoonGuidedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Nara afternoon tour →
              </KlookLink>
              <KlookLink href={kyotoNaraKiyomizuTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Kyoto + Nara day →
              </KlookLink>
            </div>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>By train</p>
                <p className={styles.verdictStatValue}>34–41 min from Kyoto / Osaka</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Guided tour</p>
                <p className={styles.verdictStatValue}>3 h 15 min to 5 h 40 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Todai-ji (Nov–Mar)</p>
                <p className={styles.verdictStatValue}>8:00–17:00, ¥800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Deer</p>
                <p className={styles.verdictStatValue}>1,687 (July 2026 count)</p>
              </div>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Compare tours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare tours</span>
          <h2 className={styles.sectionTitle}>Which Nara Deer Park Tour Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The afternoon tour from Kyoto or Osaka, if you want a live English-speaking guide and no trains. The
            Nara-start half-day bus is the short option if you are already in Nara and an audio guide will do;
            the Kyoto + Nara day is for adding Fushimi Inari and Kiyomizu-dera. The table shows only what each
            listing states.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Tour", "Starts from", "Length", "Stops", "Guide"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>Answer: the afternoon tour for most visitors</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>Kyoto or Osaka</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>5 h 40 min</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>Todai-ji, the deer, Kasuga Taisha</td>
                    <td style={{ fontSize: "0.86rem", fontWeight: 600 }}>Live English guide</td>
                  </tr>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <KlookLink href={row.tour.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.length}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.guide}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {TODAY}. Tour rows come from the Klook listings as shown in search results; open the
            listing for the price, start time and whether Todai-ji admission is included on your date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={naraAfternoonGuidedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Afternoon tour, Kyoto or Osaka →
            </KlookLink>
            <KlookLink href={naraHalfDayBusTourWakakusa.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Half-day bus from JR Nara →
            </KlookLink>
            <KlookLink href={arashiyamaNaraTodaijiTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Arashiyama + Todai-ji day →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="Book these with your Nara tour" cards={sameDayCards} />

        {/* How far */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Far Is Nara Deer Park from Kyoto and Osaka?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            37–38 minutes by Kintetsu Rapid Express from Osaka-Namba, about 34 by Kintetsu or 41 by JR from Kyoto, plus about 20
            minutes on foot from Kintetsu-Nara to Todai-ji. That is the yardstick for a tour: what a guided tour
            adds is the guide and the planning rather than speed.
          </p>
          <SimpleTable head={["Route", "Train", "Time", "Adult fare"]} rows={travelRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: fares {FARES_CHECKED} ({ext(KINTETSU_FARES_URL, "Kintetsu fare table")},{" "}
            {ext(JR_FARES_URL, "JR West")}); Kyoto times {TIMES_CHECKED} (visitnara.jp), Osaka-Namba time 24 Dec 2026
            (Kintetsu&apos;s timetable). Going without a tour, the{" "}
            <Link href="/guides/attractions/nara-day-trip">Osaka to Nara day trip</Link> guide sets Kintetsu against JR
            and times a full day on your own.
          </p>
        </section>

        {/* Admissions */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Hours &amp; admission</span>
          <h2 className={styles.sectionTitle}>Do Nara Tours Include Todai-ji Admission?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            It depends on the listing, so read what is included. If it is not, the Great Buddha Hall is ¥800 for an
            adult, paid in cash, and closes at 17:00 from November to March — a late afternoon tour should reach it
            before then.
          </p>
          <SimpleTable head={["", "Hours", "Adult price"]} rows={siteRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: Todai-ji {TODAY} ({ext(TODAIJI_URL, "todaiji.or.jp")}); deer count {TODAY} ({ext(DEER_COUNT_URL, "naradeer.com")});
            Kasuga Taisha {FARES_CHECKED} ({ext(KASUGA_URL, "kasugataisha.or.jp")}).
          </p>
        </section>

        {/* Deer safety */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The deer</span>
          <h2 className={styles.sectionTitle}>Is It Safe to Feed the Deer in Nara Park?</h2>
          <p className={styles.bodyText}>
            Yes, if you follow the foundation that looks after them. The Nara Deer Preservation Foundation counted{" "}
            <strong>1,687 deer</strong> in July 2026 and stresses that they are wild: they can butt with their
            antlers or knock people over. When a deer bows at your crackers, hand them over promptly; teasing, or
            pretending to hold food, makes them aggressive. Keep an eye on children, who are at a deer&apos;s eye
            level. Checked {TODAY} on {ext(DEER_SAFETY_URL, "naradeer.com")}.
          </p>
        </section>

        {/* Tour or not */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tour or not?</span>
          <h2 className={styles.sectionTitle}>Should You Take a Nara Tour or Go on Your Own?</h2>
          <p className={styles.bodyText}>
            Go on your own if you are comfortable with trains: it is one train and a walk, and the park is free.
            Take a tour for an English-speaking guide at Todai-ji and Kasuga Taisha, or if you would rather not plan
            the day. If Nara is one stop of a bigger day, compare the coach days in our{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka">Kyoto and Nara day tour from Osaka</Link>{" "}
            guide instead.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoNaraKiyomizuTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto + Nara day →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR Kansai Area Pass →
            </KlookLink>
          </div>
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
          heading="Nara Park Tours on Klook"
          intro="An English-guided afternoon from Kyoto or Osaka, a short bus tour from JR Nara, and a Kyoto + Nara day. Open one for the price and times on your date."
          tours={[naraAfternoonGuidedTour, naraHalfDayBusTourWakakusa, kyotoNaraKiyomizuTour]}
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
            <h2 className={styles.ctaBannerTitle}>The Great Buddha, the deer and Kasuga in one afternoon</h2>
            <p className={styles.ctaBannerDesc}>
              Pick the start city, check whether Todai-ji admission is included, then check your date.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={naraAfternoonGuidedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the afternoon tour →
              </KlookLink>
              <KlookLink href={kyotoNaraKiyomizuTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Kyoto + Nara day →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
