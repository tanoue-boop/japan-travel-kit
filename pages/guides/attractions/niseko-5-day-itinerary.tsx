import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import { hreflangLinks } from "../../../components/Hreflang";
import KlookTourPicks from "../../../components/KlookTourPicks";
import BookingEsimCard from "../../../components/BookingEsimCard";
import HotelStayBlock from "../../../components/HotelStayBlock";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  japanWinterStayAreas,
  klookEsim,
  nisekoHirafuEnglishSkiLesson,
  nisekoLiftTicketGearDelivery,
  nisekoResortShuttleBus,
  nisekoSkiSnowboardRental,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Niseko 5-day itinerary — task jtk-20261208-01 (8 Dec 2026). A booking from Hong Kong on
 * 7 Dec for the New Chitose ⇔ Niseko shuttle (82391, 5%, travel 17 Jan 2027) had no page
 * that plans the days at Niseko itself. Split from the neighbours:
 *   niseko-ski-tours            — what to book at Niseko (tours, lessons, transfers compared)
 *   niseko-lift-ticket          — every pass and price
 *   sapporo-to-niseko-transfer  — only the journey
 *   japan-ski-trip-itinerary    — nationwide 7/10-day ski trips (Niseko is one 10-day option)
 *   hokkaido-5-day-winter-itinerary — five days from a Sapporo hotel, two of them at Niseko
 * This page is five days based at Niseko: arrive, three ski days, leave via Otaru and Sapporo.
 *
 * Read by node fetch on 8 Dec 2026:
 *   niseko.ne.jp/en/lift/ — 2026-27 All Mountain Pass, counter prices. Peak 24 Dec 2026 –
 *     28 Feb 2027: adult 1 day ¥13,500, 3 days ¥39,500. Regular 12–23 Dec 2026 and 1–22 Mar
 *     2027: 1 day ¥12,600, 3 days ¥36,800. Night ski 12 Dec 2026 – 22 Mar 2027; day tickets
 *     valid to the end of night skiing on their last day; multi-day consecutive only.
 *     Areas: Annupuri and Hirafu 28 Nov – 5 May, Village to 4 Apr, Hanazono to 11 Apr 2027.
 *   grand-hirafu.jp/snow/tickets/ — online prices: All Mountain 3 days ¥37,500 peak, ¥34,900
 *     regular; Hirafu + Hanazono 3 days ¥36,500 counter peak; night 16:00–19:00; keycard
 *     ¥500 on the first online purchase.
 *   en.grand-hirafu.jp/snow/activities/sightseeing-gondola/ — Ace Gondola 12 Dec 2026 – 22 Mar
 *     2027 8:30 AM – 6:45 PM (last descent 7:00 PM); otherwise 8:30 AM – 4:15 PM.
 *   en.grand-hirafu.jp (events) — New Year's Eve Countdown Night 31 Dec 2026; ski slope
 *     fireworks every Friday 25 Dec 2026 – 19 Mar 2027.
 *   annupuri.info/en/lift-tickets/ — peak and regular hours 8:30 – 19:30, night 16:30 – 19:30.
 *   niseko.ne.jp/en/niseko/getting-to-niseko/ — New Chitose direct bus 2.5 hrs ¥6,000 booking
 *     required; train + local bus 3 hrs ¥6,200; direct flights to New Chitose: Seoul 2h 15m,
 *     Taipei 4h, Hong Kong 4h 30m, Bangkok 7h 30m; "+ about 2.5–3 hrs by road".
 *   niseko.ne.jp/en/niseko/getting-to-niseko3/ — Niseko United Shuttle: riders with a valid
 *     All Mountain / hourly / season pass ride on it (scanning a day pass activates a day).
 *   nisekobus.co.jp/timetable/ — United Shuttle 28 Nov 2026 – 4 Apr 2027; Sapporo/Chitose ski
 *     bus 12 Dec 2026 – 22 Mar 2027.
 *   access-n.jp/winter2026/skibus/detail/101chitose_rusutsu_niseko.html — airport → Niseko
 *     ¥6,000, daily 1 Dec 2026 – 30 Mar 2027 (return 2 Dec – 31 Mar), about 2 h 30 min to the
 *     Hirafu 1st car park when direct; flight-to-bus 45 min domestic / 90 international.
 *   niseko.ne.jp/en/news/which-month-in-winter-is-best-to-visit-niseko/ — Lunar New Year: busy
 *     streets, celebrations and fireworks, popular restaurants fill, book in advance.
 * Carried from sister pages with their own dates: ski bus times (nisekobus.co.jp PDF, read
 *   28 Nov, season re-read 8 Dec) and JR Otaru / Rapid Airport fares (jrhokkaido.co.jp, read
 *   30 Nov) — sapporo-to-niseko-transfer and hokkaido-5-day-winter-itinerary. Lesson peak and
 *   the full-day rule (hanazononiseko.com, read 6 Nov) and Hirafu's terrain figures
 *   (grand-hirafu.jp, read 1 Nov) — niseko-ski-tours.
 *
 * Klook: 82391, 126937, 116117 and 131157 live in the www.klook.com index on 8 Dec 2026. No
 * ad id was free (spare = 0), so the links go out as ?aid=119070. No Klook prices.
 * Nothing here is first-hand.
 */

const CHECKED_ISO = "2026-12-08";
const CHECKED = checkedLabel(CHECKED_ISO);

const ROUTE = "/guides/attractions/niseko-5-day-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const LIFT_URL = "https://www.niseko.ne.jp/en/lift/";
const HIRAFU_TICKETS_URL = "https://www.grand-hirafu.jp/snow/tickets/";
const GONDOLA_URL = "https://en.grand-hirafu.jp/snow/activities/sightseeing-gondola/";
const ANNUPURI_URL = "https://annupuri.info/en/lift-tickets/";
const ACCESS_URL = "https://www.niseko.ne.jp/en/niseko/getting-to-niseko/";
const SHUTTLE_URL = "https://www.niseko.ne.jp/en/niseko/getting-to-niseko3/";
const NISEKOBUS_URL = "https://www.nisekobus.co.jp/timetable/";
const LINER_URL = "https://www.access-n.jp/winter2026/skibus/detail/101chitose_rusutsu_niseko.html";
const MONTH_URL = "https://www.niseko.ne.jp/en/news/which-month-in-winter-is-best-to-visit-niseko/";
const HIRAFU_EVENTS_URL = "https://en.grand-hirafu.jp/";
const JR_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html";

const nisekoHotelsUrl = japanWinterStayAreas[7].url;
const sapporoHotelsUrl = japanWinterStayAreas[6].url;

const TITLE = "Niseko Itinerary 2026-27: 5 Days of Skiing from New Chitose";
const DESCRIPTION =
  "Niseko itinerary for 5 days: New Chitose to Niseko by 2.5-hour ski bus, 3 ski days across Hirafu, Hanazono, Village and Annupuri, then Otaru and Sapporo.";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type DayRow = { time: string; place: string; move: string; book: string };

/** Day 1 — arrive at New Chitose, coach to Niseko. */
const day1: DayRow[] = [
  { time: "Arrival day — the answer", place: "New Chitose Airport → Niseko (Grand Hirafu)", move: "Booked ski bus or Resort Liner, ¥6,000 one way, about 2.5–3 hours", book: "Yes — the coach (booking required), the bed" },
  { time: "Before the coach", place: "New Chitose arrivals", move: "Allow 90 min after an international flight (45 after a domestic one) before the coach leaves", book: "—" },
  { time: "Ski bus departures", place: "New Chitose domestic terminal", move: "10:00, 13:40, 14:40, 15:30 → Hirafu Welcome Center 13:33, 17:13, 18:13, 19:03 (12 Dec – 22 Mar)", book: "Yes" },
  { time: "Evening", place: "Hirafu village", move: "Collect rental gear (or have it delivered), buy or collect the lift pass", book: "Rental; lift pass online" },
];

/** Day 2 — Grand Hirafu and the night session. */
const day2: DayRow[] = [
  { time: "8:30", place: "Grand Hirafu — Ace Gondola", move: "Walk from Hirafu village to the base", book: "3-day All Mountain Pass (starts today)" },
  { time: "Day", place: "Grand Hirafu, the largest of the four areas", move: "22 courses: 9 beginner, 6 intermediate, 7 advanced", book: "Lesson, if any" },
  { time: "16:00–19:00", place: "Grand Hirafu night skiing", move: "Ace Gondola runs to 18:45, last descent 19:00 (12 Dec – 22 Mar)", book: "Included in the day pass" },
];

/** Day 3 — Hanazono and Niseko Village. */
const day3: DayRow[] = [
  { time: "Morning", place: "Hanazono", move: "Linked to Hirafu at the top, or by shuttle", book: "—" },
  { time: "Afternoon", place: "Niseko Village", move: "Niseko United Shuttle between the areas (pass holders ride on the All Mountain Pass)", book: "—" },
  { time: "Evening", place: "Back to Hirafu", move: "Shuttle, or a night run home if you are on the Hirafu side", book: "Dinner, in holiday weeks" },
];

/** Day 4 — Annupuri. */
const day4: DayRow[] = [
  { time: "8:30", place: "Annupuri", move: "Niseko United Shuttle from Hirafu or Village", book: "—" },
  { time: "Day", place: "Annupuri, the widest and gentlest terrain of the four", move: "A good day for a lesson or a slower group", book: "Lesson, if any" },
  { time: "16:30–19:30", place: "Annupuri night skiing", move: "Hours 8:30–19:30 in peak and regular season", book: "Last day of the 3-day pass" },
];

/** Day 5 — leave via Otaru and Sapporo. */
const day5: DayRow[] = [
  { time: "Evening flight — the answer", place: "Niseko → Otaru → Sapporo → New Chitose", move: "JR local to Otaru about 90 min; Otaru–Sapporo 32 min ¥800; Rapid Airport 33–43 min ¥1,230", book: "No — but buy a paper JR ticket: IC cards do not work beyond Otaru" },
  { time: "Midday flight", place: "Hirafu → New Chitose", move: "Ski bus 8:00, 9:00, 10:00 → airport 11:28, 12:28, 13:28 (¥6,000)", book: "Yes — the coach" },
  { time: "A night in Sapporo", place: "Hirafu → Sapporo Station", move: "Ski bus 14:39 or 15:59 → 17:45 or 19:05; or Chuo Bus Kosoku Niseko-go, no booking, ¥2,320 from Kutchan", book: "Ski bus yes; Chuo Bus no" },
];

/** The pass question in one table. */
const passRows = [
  { ticket: "All Mountain Pass, 3 days — buy this one", areas: "Hirafu, Hanazono, Niseko Village, Annupuri + Niseko United Shuttle", peak: "¥39,500 (online ¥37,500)", regular: "¥36,800 (online ¥34,900)" },
  { ticket: "Hirafu + Hanazono, 3 days", areas: "Grand Hirafu and Hanazono only", peak: "¥36,500", regular: "¥33,800" },
  { ticket: "All Mountain Pass, 1 day", areas: "All four areas", peak: "¥13,500", regular: "¥12,600" },
];

/** Crowds and dates. */
const crowdRows = [
  { when: "24 Dec 2026 – 3 Jan 2027 — busiest stretch", what: "Peak lift prices from 24 Dec; airport coach seats fill late December to early January; New Year's Eve countdown night with fireworks at Hirafu on 31 Dec", plan: "Book the coach, rental and lessons when you book the flight" },
  { when: "Lunar New Year (6 Feb 2027)", what: "Niseko United: busy streets, celebrations and fireworks; popular restaurants fill", plan: "Book dinners ahead; the resort school's own peak is 6–12 Feb" },
  { when: "Fridays, 25 Dec – 19 Mar", what: "Ski slope fireworks at Grand Hirafu", plan: "Put a Friday on Day 2 if you can" },
  { when: "12–23 Dec and 1–22 Mar", what: "Regular season: ¥12,600 a day, night skiing running", plan: "The quieter weeks with night skiing" },
];

const faqItems = [
  {
    q: "How many days do you need in Niseko?",
    a: `Five days gives three full ski days: the airport coach takes about 2.5 to 3 hours each way, so the arrival and departure days are mostly travel. Three days is also when the 3-day All Mountain Pass (¥39,500 at peak, ¥36,800 regular, for adults at the counter) covers all four areas. Prices read on niseko.ne.jp ${CHECKED}.`,
  },
  {
    q: "How do you get from New Chitose Airport to Niseko?",
    a: "By booked coach: the ski bus or the Hokkaido Resort Liner, ¥6,000 one way and about 2.5 to 3 hours, with skis and one bag per person. Ski bus departures from the domestic terminal are 10:00, 13:40, 14:40 and 15:30 (12 Dec 2026 – 22 Mar 2027). Allow 90 minutes after an international arrival. Train plus local bus is 3 hours and ¥6,200 with no booking.",
  },
  {
    q: "Should you buy the Niseko United All Mountain Pass?",
    a: `For a 5-day trip, yes. The 3-day All Mountain Pass is ¥39,500 at peak against ¥36,500 for the Hirafu + Hanazono ticket — ¥3,000 more for Niseko Village, Annupuri and rides on the Niseko United Shuttle between the areas. Online it is about 5% cheaper (¥37,500 at peak). Read ${CHECKED}.`,
  },
  {
    q: "Where should you stay in Niseko, Hirafu or Village?",
    a: "Grand Hirafu for a first trip: the ski bus stops at the Hirafu Welcome Center, the gondola and night skiing start in the village, and dinner is a walk. Niseko Village suits a hotel stay with the lifts at the door and quiet evenings; it closes earliest, on 4 April 2027.",
  },
  {
    q: "Can beginners ski in Niseko?",
    a: "Yes. 9 of Grand Hirafu's 22 courses are graded beginner, and Annupuri has the widest, gentlest terrain of the four areas. Book lessons early: in the resort school's own peak (14 Dec – 3 Jan and 6–12 Feb) only full-day lessons can be booked in advance.",
  },
];

const related = [
  { href: "/guides/transport/sapporo-to-niseko-transfer", title: "Sapporo to Niseko Bus vs Train vs Shuttle (2026-27 Fares)" },
  { href: "/guides/attractions/niseko-lift-ticket", title: "Niseko Lift Pass 2026-27: All Mountain, One Resort & Night" },
  { href: "/guides/attractions/niseko-ski-tours", title: "Niseko Ski Tours (2027): Transfers, Lessons & 4 Areas" },
  { href: "/guides/attractions/where-to-stay-in-niseko", title: "Where to Stay in Niseko 2026-27: Hirafu, Village or Kutchan" },
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary: 7 & 10 Days, Hakuba to Niseko" },
  { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "5-Day Hokkaido Winter Itinerary (2026-27): 2 Routes & Costs" },
  { href: "/guides/transport/new-chitose-airport-to-sapporo", title: "New Chitose Airport to Sapporo" },
  { href: "/guides/money/japan-ski-travel-insurance", title: "Best Travel Insurance for Skiing in Japan (2026)" },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

function DayTable({ rows }: { rows: DayRow[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {["Time", "Place", "Getting there / what runs", "Book ahead?"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.time + row.place}>
                <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>{row.time}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.place}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.move}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.book}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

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

export default function Niseko5DayItineraryPage({ updated }: { updated: PageUpdated }) {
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
            Arrive, three days on the four linked areas, and a last day through Otaru and Sapporo — with
            the coach times, the pass to buy and what to book before you fly.
          </p>
          <div className={styles.heroBadges}>
            {["2026-27 lift prices, official", "Coach and gondola times", "Night skiing hours", "Last checked 8 Dec 2026"].map((t) => (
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

        {/* Quick Answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 1</p>
                <p className={styles.verdictStatValue}>New Chitose → Niseko, about 2.5–3 h</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Days 2–4</p>
                <p className={styles.verdictStatValue}>Hirafu, Hanazono + Village, Annupuri</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 5</p>
                <p className={styles.verdictStatValue}>Otaru and Sapporo → New Chitose</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>All Mountain Pass, adult</p>
                <p className={styles.verdictStatValue}>¥13,500 a day; 3 days ¥39,500 (peak)</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A 5-day <strong>Niseko itinerary</strong> is <strong>Day 1 New Chitose Airport to Niseko by booked
              shuttle (about 2.5–3 hours, ¥6,000), Days 2–4 skiing Grand Hirafu, Hanazono with Niseko Village,
              and Annupuri, and Day 5 back to New Chitose through Otaru and Sapporo</strong>. The Niseko United
              All Mountain Pass for 2026-27 is <strong>¥13,500 a day for adults at peak (24 Dec – 28 Feb) and
              ¥12,600 in regular season</strong>, and the 3-day pass for Days 2–4 is ¥39,500 at peak (¥37,500
              online). Night skiing runs 12 December 2026 to 22 March 2027 and is included in the day pass —
              prices and dates on niseko.ne.jp, read {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={nisekoResortShuttleBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                New Chitose → Niseko Shuttle →
              </KlookLink>
              <KlookLink href={nisekoHotelsUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Niseko Hotels →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* How many days */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Trip length</span>
          <h2 className={styles.sectionTitle}>How Many Days Do You Need in Niseko?</h2>
          <p className={styles.bodyText}>
            <strong>Five days, for three full ski days.</strong> The airport coach is about 2.5 to 3 hours each
            way, so Day 1 and Day 5 are mostly travel, and three ski days is enough to ride all four linked
            areas once on a 3-day All Mountain Pass. Direct flights to New Chitose take 4 h 30 min from Hong
            Kong, 4 h from Taipei and 2 h 15 min from Seoul on Niseko United&apos;s own figures; from Tokyo,
            the connecting flight is about 1 h 35 min from Haneda. For a longer trip with Tokyo or Nagano
            resorts as well, see the{" "}
            <Link href="/guides/attractions/japan-ski-trip-itinerary">Japan ski trip itinerary</Link>; for five
            days with only two at Niseko and the rest in Sapporo, the{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary">5-day Hokkaido winter itinerary</Link>.
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(ACCESS_URL, "niseko.ne.jp/en/niseko/getting-to-niseko/")}.
          </p>
        </section>

        {/* Day 1 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 1</span>
          <h2 className={styles.sectionTitle}>How Do You Get From New Chitose Airport to Niseko?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>By booked coach: ¥6,000 one way and about 2.5 to 3 hours, with skis and one bag per
            person.</strong> The ski bus leaves the domestic terminal at 10:00, 13:40, 14:40 and 15:30 from 12
            December to 22 March; the Hokkaido Resort Liner runs daily from 1 December 2026 to 30 March 2027 and
            reaches the Hirafu 1st car park in about 2 h 30 min when it runs direct.
          </p>
          <DayTable rows={day1} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(ACCESS_URL, "niseko.ne.jp")} (2.5 hrs, ¥6,000, booking required; train +
            local bus 3 hrs, ¥6,200), {ext(LINER_URL, "access-n.jp Resort Liner")} (dates, fare, connection times)
            and {ext(NISEKOBUS_URL, "nisekobus.co.jp")} (ski bus season 12 Dec – 22 Mar). Ski bus departure and
            arrival times from the operator&apos;s timetable PDF, read 28 November 2026. Every option, including the
            no-booking train via Otaru, is compared in{" "}
            <Link href="/guides/transport/sapporo-to-niseko-transfer">Sapporo to Niseko bus vs train</Link>.
          </p>
          <CtaRow>
            <K href={nisekoResortShuttleBus.url}>Book the New Chitose → Niseko shuttle →</K>
            <K href={klookEsim.url}>Japan eSIM for the coach ride →</K>
            <K href={nisekoHotelsUrl}>Niseko hotels →</K>
          </CtaRow>
        </section>

        <HotelStayBlock city="niseko" heading="Where to stay for a 5-day Niseko itinerary" />

        {/* Day 2 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 2</span>
          <h2 className={styles.sectionTitle}>Day 2: Grand Hirafu, Then Night Skiing Under the Lights</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Start on the Ace Gondola at 8:30 and stay for night skiing, 16:00 to 19:00.</strong> From
            12 December to 22 March the gondola runs to 18:45 with the last descent at 19:00, and the day pass
            covers the night session.
          </p>
          <DayTable rows={day2} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(GONDOLA_URL, "en.grand-hirafu.jp (Ace Gondola hours)")},{" "}
            {ext(HIRAFU_TICKETS_URL, "grand-hirafu.jp/snow/tickets/ (night 16:00–19:00)")},{" "}
            {ext(LIFT_URL, "niseko.ne.jp/en/lift/")} (day tickets valid to the end of night skiing). Course count
            from Grand Hirafu, read 1 November 2026.
          </p>
          <CtaRow>
            <K href={nisekoLiftTicketGearDelivery.url}>Niseko lift ticket + gear delivered →</K>
            <K href={nisekoSkiSnowboardRental.url}>Reserve Hirafu rental →</K>
          </CtaRow>
        </section>

        {/* Day 3 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 3</span>
          <h2 className={styles.sectionTitle}>Day 3: Hanazono in the Morning, Niseko Village After Lunch</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Ski across to Hanazono, then move to Niseko Village on the Niseko United Shuttle.</strong>{" "}
            The four areas link at the top, and the shuttle between them takes riders with a valid All Mountain
            Pass; it runs 28 November 2026 to 4 April 2027.
          </p>
          <DayTable rows={day3} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(SHUTTLE_URL, "niseko.ne.jp (Niseko United Shuttle Bus)")} and{" "}
            {ext(NISEKOBUS_URL, "nisekobus.co.jp")} (season). Scanning a day pass when you get off the shuttle
            starts a day of use; without a pass you pay the fare shown on the bus.
          </p>
          <CtaRow>
            <K href={nisekoHirafuEnglishSkiLesson.url}>English ski lesson at Hirafu →</K>
            <K href={nisekoHotelsUrl}>Hotels by the lifts →</K>
          </CtaRow>
        </section>

        {/* Day 4 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 4</span>
          <h2 className={styles.sectionTitle}>Day 4: Annupuri, With Night Skiing to 19:30</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Spend the last ski day at Annupuri, open 8:30 to 19:30 with night skiing from 16:30.</strong>{" "}
            It has the widest, gentlest runs of the four, which suits a tired third day or a lesson. Without an All
            Mountain day pass, Annupuri&apos;s night-only ticket is ¥3,700; the other night tickets and the 6-day prices
            are in the <Link href="/guides/attractions/niseko-lift-ticket">Niseko lift pass 2026-27</Link> table.
          </p>
          <DayTable rows={day4} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(ANNUPURI_URL, "annupuri.info/en/lift-tickets/")} (hours in peak and
            regular season).
          </p>
          <CtaRow>
            <K href={nisekoSkiSnowboardRental.url}>Niseko rental, collected in Hirafu →</K>
            <K href={nisekoHirafuEnglishSkiLesson.url}>Book a private lesson →</K>
          </CtaRow>
        </section>

        {/* Day 5 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 5</span>
          <h2 className={styles.sectionTitle}>Day 5: Otaru and Sapporo on the Way to New Chitose</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>For an evening flight, take JR to Otaru (about 90 minutes), then Otaru to Sapporo (32 min,
            ¥800) and the Rapid Airport to New Chitose (33–43 min, ¥1,230).</strong> For a midday flight, the ski
            bus leaves Hirafu at 8:00, 9:00 and 10:00 and reaches the airport at 11:28, 12:28 and 13:28.
          </p>
          <DayTable rows={day5} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: Otaru–Niseko train time and &quot;train services are limited&quot; on niseko.ne.jp (read 3
            December 2026); JR fares on {ext(JR_FARE_URL, "jrhokkaido.co.jp")} (read 30 November 2026); ski bus
            and Chuo Bus times from nisekobus.co.jp and chuo-bus.co.jp (read 28 November and 3 December 2026),
            season re-read {CHECKED}. A night in Sapporo before flying:{" "}
            <Link href="/guides/transport/new-chitose-airport-to-sapporo">New Chitose Airport to Sapporo</Link>.
          </p>
          <CtaRow>
            <K href={nisekoResortShuttleBus.url}>Niseko → New Chitose shuttle →</K>
            <K href={sapporoHotelsUrl}>Sapporo Station hotels →</K>
          </CtaRow>
        </section>

        {/* Pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Lift pass</span>
          <h2 className={styles.sectionTitle}>Should You Buy the Niseko United All Mountain Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Yes, for this plan: the 3-day All Mountain Pass is ¥39,500 at peak, ¥3,000 more than
            Hirafu + Hanazono, and it adds Niseko Village, Annupuri and the shuttle between the areas.</strong>{" "}
            Multi-day passes run on consecutive days, and the purchaser and the user must be the same person.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket (adult)", "Covers", "Peak 24 Dec – 28 Feb", "Regular 12–23 Dec, 1–22 Mar"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>{row.ticket}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.areas}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.84rem" }}>{row.peak}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.84rem" }}>{row.regular}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(LIFT_URL, "niseko.ne.jp/en/lift/")} (counter prices) and{" "}
            {ext(HIRAFU_TICKETS_URL, "grand-hirafu.jp/snow/tickets/")} (online prices, Hirafu + Hanazono). A ¥500
            keycard is added to the first online purchase. Every ticket, child and senior price is on our{" "}
            <Link href="/guides/attractions/niseko-lift-ticket">Niseko lift pass</Link> page.
          </p>
          <CtaRow>
            <K href={nisekoLiftTicketGearDelivery.url}>Lift ticket + rental in one booking →</K>
          </CtaRow>
        </section>

        {/* Where to stay */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Where to stay</span>
          <h2 className={styles.sectionTitle}>Where to Stay in Niseko: Hirafu or Village?</h2>
          <p className={styles.bodyText}>
            <strong>Grand Hirafu for a first trip; Niseko Village for a hotel stay with the lifts at the
            door.</strong> In Hirafu the ski bus stops at the Welcome Center, the Ace Gondola and night skiing
            start in the village, and restaurants are a walk. Niseko Village is hotel-led and quieter in the
            evening, and it closes first, on 4 April 2027 (Hirafu and Annupuri run to 5 May). Hanazono, Annupuri
            and Kutchan town are compared in{" "}
            <Link href="/guides/attractions/where-to-stay-in-niseko">where to stay in Niseko</Link>.
          </p>
          <CtaRow>
            <K href={nisekoHotelsUrl}>Check Niseko hotels →</K>
          </CtaRow>
        </section>

        {/* Crowds */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Dates</span>
          <h2 className={styles.sectionTitle}>When Is Niseko Busiest — New Year and Lunar New Year?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Christmas to early January and Lunar New Year (6 February 2027) are the busiest
            weeks.</strong> Niseko United says airport coach seats fill from late December to early January and
            asks for booking at least three days ahead; at Lunar New Year it expects busy streets and full
            restaurants.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["When", "What happens", "Plan"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {crowdRows.map((row) => (
                    <tr key={row.when}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.plan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(MONTH_URL, "niseko.ne.jp month guide")} (Lunar New Year),{" "}
            {ext(HIRAFU_EVENTS_URL, "en.grand-hirafu.jp events")} (countdown night, Friday fireworks),{" "}
            {ext(LIFT_URL, "niseko.ne.jp/en/lift/")} (price periods). Coach seats and the 3-day advice:
            niseko.ne.jp/en/getting-to-niseko2/, read 3 December 2026. Resort school peak: hanazononiseko.com,
            read 6 November 2026.
          </p>
        </section>

        {/* Beginners */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Beginners</span>
          <h2 className={styles.sectionTitle}>Can Beginners Ski in Niseko?</h2>
          <p className={styles.bodyText}>
            <strong>Yes: 9 of Grand Hirafu&apos;s 22 courses are graded beginner, and Annupuri has the widest,
            gentlest terrain of the four.</strong> Book lessons with the flight: in the resort school&apos;s own
            peak (14 December – 3 January and 6–12 February) only full-day lessons can be booked in advance.
            Lesson options, and the ski day from Sapporo for a group that is not staying at the resort, are in{" "}
            <Link href="/guides/attractions/niseko-ski-tours">Niseko ski tours</Link>.
          </p>
          <CtaRow>
            <K href={nisekoHirafuEnglishSkiLesson.url}>English or Chinese private lesson →</K>
            <K href={nisekoSkiSnowboardRental.url}>Rental with ski wear →</K>
          </CtaRow>
        </section>

        <BookingEsimCard lead="Coach changes for snow, lift holds for wind and the shuttle times all arrive on your phone — get mobile data before you land at New Chitose." />

        <section className={styles.bodySection}>
          <p className={styles.bodyText} style={{ fontSize: "0.9rem" }}>
            <strong>Ski insurance:</strong> many standard travel policies exclude snowsports or off-piste. Our{" "}
            <Link href="/guides/money/japan-ski-travel-insurance">travel insurance for skiing in Japan</Link> guide sets
            out what each policy covers.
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
          heading="Niseko Bookings You Can Make Now"
          intro="The airport coach, rental collected in Hirafu, a lift ticket with gear delivered, and a private lesson. Open a listing for the price, what is included and the cancellation terms on your date."
          tours={[nisekoResortShuttleBus, nisekoSkiSnowboardRental, nisekoLiftTicketGearDelivery, nisekoHirafuEnglishSkiLesson]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 18l6-13 5 8 3-4 4 9z" />
                    <line x1="2" y1="21" x2="22" y2="21" />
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
            <h2 className={styles.ctaBannerTitle}>Book the coach and the bed first</h2>
            <p className={styles.ctaBannerDesc}>
              The airport coach needs a booking and its seats fill over New Year; rental and lessons go next.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={nisekoResortShuttleBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Book the Niseko Shuttle →
              </KlookLink>
              <KlookLink href={nisekoHotelsUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Check Niseko Hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
