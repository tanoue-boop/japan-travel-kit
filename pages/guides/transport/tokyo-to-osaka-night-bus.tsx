import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import HotelStayBlock from "../../../components/HotelStayBlock";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import { shinkansenTokyoOsaka } from "../../../lib/klook-links";
import {
  disneyAreaOsakaNightBus,
  nightBusArrivalCards,
  nightBusSameDayCards,
  nightBusTripPrep,
  tokyoOsakaBusRoute,
  vipLinerNightBusTokyoOsaka,
} from "../../../lib/klook-links-p1204";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Tokyo to Osaka night bus, added 4 Dec 2026 (task-jtk-20261204-02).
 *
 * The cheap, overnight way between the two cities. Split from tokyo-to-osaka-shinkansen
 * (the train: fares, times, JR Pass) by "budget and overnight".
 *
 * Read on 4 Dec 2026:
 *   timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html (West JR Bus, current fares,
 *     Tokyo/Shinjuku ⇔ Osaka, adult one way): Seishun Eco Dream 4-row ¥3,300–12,500
 *     (super-saver ¥2,500–2,900, saver ¥2,800–12,000); Grand Dream 3-row ¥5,000–14,500;
 *     Dream Relier Advance ¥11,000–15,000, Precious (semi-private) ¥15,000–19,000. Fares
 *     vary by date. Tokyo/Shinjuku = Tokyo Station, Busta Shinjuku and others; Osaka =
 *     Osaka Station.
 *   jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf (JR Bus Kanto Dream timetable, the
 *     PDF on its site, 2025 revision; pdfjs): Tokyo Station Yaesu South 21:30 → Osaka
 *     Station JR Highway Bus Terminal 5:59, departures to 23:50; tickets on sale from one
 *     month and one day before at 10:00 on kousokubus.net; rest stops at Ayuzawa PA and
 *     Konan PA.
 *   nishinihonjrbus.co.jp/trans/express/guide/caution/ — hold: one piece per person,
 *     length + width + height within 1.5 m, large travel suitcases refused; on-board items
 *     within 1 m total.
 *   travel.willer.co.jp/en/bus_search/tokyo/all/osaka/all/ (rendered with Playwright):
 *     33 Tokyo → Osaka buses listed; December lowest fare per night ¥3,000–¥8,900; night
 *     buses from ¥3,000 (4-row, other operators) to ¥14,900 (WILLER's top 3-row seat);
 *     WILLER EXPRESS 4-row ¥4,800–8,600, 3-row ¥7,000–8,400, top 3-row ¥9,400–14,900;
 *     Kintetsu Bus 3-row with restroom ¥6,900–10,900; e.g. Shinjuku Station 24:55 → WBT
 *     Umeda 08:50; Disney resort stops 20:50–22:50; arrivals 5:00–9:05.
 *   willerexpress.com/st/3/en/pc/guide/departure.php — WILLER EXPRESS: up to two pieces
 *     in the hold, each H + W + L ≤ 155 cm; double-deckers have no trunk; carry-on under
 *     10 kg; other operators sold on WILLER: one piece; JAM JAM EXPRESS 120 cm and 10 kg.
 *   smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf (pdfjs):
 *     Tokyo–Shin-Osaka non-reserved ¥13,870 ("As of April 1, 2025").
 * Carried from tokyo-to-osaka-shinkansen (checked 30 Nov 2026): Nozomi ¥14,720 reserved at
 * the window, ¥14,520 on smartEX; median Nozomi 147 min. Klook VIP Liner listing (17274):
 * one suitcase up to 30 kg, seat and time assigned. No Klook price.
 *
 * Arrival morning, added 9 Dec 2026 (task-jtk-20261209-04; the page's one sale was a 2% bus
 * seat, so the 5%/6.5% arrival-day block sits under the first bus buttons). Read that day:
 *   vipliner.biz/bus-list/vip3/ — VIP Liner 3rd: Busta Shinjuku 4F 21:15 → Shin-Osaka 6:50,
 *     Umeda 7:10 (get off only), Namba 7:30.
 *   vipliner.biz/lounge/osaka/ — Osaka VIP Lounge (Umeda) 6:30–11:00 / 13:00–23:30, general
 *     use for a fee, "Naniwa plan" one hour + baggage custody ¥1,500.
 *   vipliner.biz/lounge/namba/ — VIP villa Namba 7:00–11:00 / 16:00–23:00.
 *   kuromon.com/jp/information-center/ — 9:00–18:00, open every day, free rest space and toilets.
 *   osakacastle.net/guide/ — 9:00–18:00 (entry to 17:30); no coin lockers inside, the ticket
 *     office keeps bags at ¥100 each, 9:00–17:30.
 *   Kuromon's earliest stall (Uomaru 6:00) carried from osaka-kuromon-market-tour (8 Dec).
 */

const CHECKED = checkedLabel("2026-12-04");

const ROUTE = "/guides/transport/tokyo-to-osaka-night-bus";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const JRBUS_FARE_URL = "https://timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html";
const JRBUS_TT_URL = "https://www.jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf";
const JRBUS_BAG_URL = "https://www.nishinihonjrbus.co.jp/trans/express/guide/caution/";
const WILLER_SEARCH_URL = "https://travel.willer.co.jp/en/bus_search/tokyo/all/osaka/all/";
const WILLER_BAG_URL = "https://willerexpress.com/st/3/en/pc/guide/departure.php";
const SMARTEX_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const VIP3_URL = "https://vipliner.biz/bus-list/vip3/?lang=ENG";
const VIP_OSAKA_URL = "https://vipliner.biz/lounge/osaka/?lang=ENG";
const VIP_NAMBA_URL = "https://vipliner.biz/lounge/namba/?lang=ENG";
const KUROMON_INFO_URL = "https://kuromon.com/jp/information-center/";
const OSAKA_CASTLE_URL = "https://www.osakacastle.net/guide/";

/** The first morning after the bus, in the order the places open. Read 9 Dec 2026 (see top). */
const morningRows: { place: string; open: string; why: string; cost: string }[] = [
  {
    place: "Bus arrives",
    open: "5:59 Osaka Station (JR Dream); 6:50 Shin-Osaka, 7:10 Umeda, 7:30 Namba (VIP Liner 3rd)",
    why: "Times are per bus — check yours on the operator's timetable",
    cost: "—",
  },
  {
    place: "Kuromon Market (Namba / Nippombashi)",
    open: "First fish stall 6:00 (closed Sun & holidays); most shops 8:30–10:00",
    why: "Breakfast of grilled seafood and fruit while the city wakes up",
    cost: "Pay per stall",
  },
  {
    place: "Osaka VIP Lounge (Umeda)",
    open: "6:30–11:00 (and 13:00–23:30)",
    why: "Wash, change and leave the case; open to non-VIP Liner passengers for a fee",
    cost: "Lounge 1 hour + bag-keeping plan ¥1,500",
  },
  {
    place: "VIP villa Namba",
    open: "7:00–11:00 (and 16:00–23:00)",
    why: "The same idea at the Namba stop",
    cost: "Paid; see the lounge page",
  },
  {
    place: "Kuromon Information Center",
    open: "9:00–18:00, every day",
    why: "Free rest space where you may eat, with toilets",
    cost: "Free",
  },
  {
    place: "Osaka Castle main tower",
    open: "9:00–18:00 (last entry 17:30); the park grounds are free",
    why: "The ticket office keeps bags, as there are no coin lockers inside",
    cost: "¥1,200 adult; bags ¥100 each (9:00–17:30)",
  },
];

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type Row = { company: string; seat: string; time: string; fare: string; stops: ReactNode; booking: string };

/** The comparison table. The verdict row is printed first, above these. */
const rows: Row[] = [
  {
    company: "JR Bus — Seishun Eco Dream",
    seat: "4 across",
    time: "About 8½ h (Tokyo Sta 21:30 → Osaka Sta 5:59)",
    fare: "¥3,300–¥12,500 by date (super-saver ¥2,500–¥2,900, limited seats)",
    stops: "Tokyo Station Yaesu South Exit, Busta Shinjuku → Osaka Station JR Highway Bus Terminal",
    booking: "kousokubus.net, from 1 month + 1 day before, 10:00",
  },
  {
    company: "JR Bus — Grand Dream",
    seat: "3 across, separate seats",
    time: "Overnight, as above",
    fare: "¥5,000–¥14,500 by date",
    stops: "Tokyo Station, Busta Shinjuku and other Tokyo stops → Osaka Station",
    booking: "kousokubus.net",
  },
  {
    company: "JR Bus — Dream Relier",
    seat: "Advance (3 across) or Precious (semi-private)",
    time: "Overnight",
    fare: "¥11,000–¥15,000 Advance; ¥15,000–¥19,000 Precious",
    stops: "Tokyo / Shinjuku → Osaka Station",
    booking: "kousokubus.net",
  },
  {
    company: "WILLER EXPRESS",
    seat: "4 across, 3 across, top 3-across seat",
    time: "About 8–10 h (e.g. Shinjuku 24:55 → Umeda 08:50)",
    fare: "¥4,800–¥8,600 4-row; ¥7,000–¥8,400 3-row; ¥9,400–¥14,900 top seat",
    stops: "Shinjuku Station, Ikebukuro, Tokyo Disneyland / DisneySea → WILLER Bus Terminal Umeda, Kyoto",
    booking: "WILLER TRAVEL (English)",
  },
  {
    company: "Kintetsu Bus with Nishi Tokyo Bus",
    seat: "3 across with restroom",
    time: "Overnight (Shinjuku 21:10 → Kyoto from 5:00)",
    fare: "¥6,900–¥10,900",
    stops: "Busta Shinjuku 4F, Tokyo → Kyoto Station Hachijo and on to Osaka",
    booking: "Sold on WILLER TRAVEL",
  },
  {
    company: "Low-cost operators (e.g. JAM JAM EXPRESS)",
    seat: "4 across",
    time: "Overnight (Disney resort 22:20 → Umeda from 6:45)",
    fare: "From ¥3,000",
    stops: "Bus Terminal Tokyo Yaesu, the Disney resort → Umeda, Namba",
    booking: "WILLER TRAVEL; hold limit 120 cm and 10 kg",
  },
];

const faqItems = [
  {
    q: "How much is the night bus from Tokyo to Osaka?",
    a: `From about ¥3,000 to ¥15,000 one way for a standard or 3-across seat, by date (up to ¥19,000 for a semi-private one). On WILLER TRAVEL's search the cheapest seat on each December night ran ¥3,000–¥8,900, and JR's 4-across Seishun Eco Dream is ¥3,300–¥12,500 by date, its 3-across Grand Dream ¥5,000–¥14,500. Weekend and holiday nights cost the most. Checked ${CHECKED}.`,
  },
  {
    q: "Where does the Tokyo–Osaka night bus leave from?",
    a: "Mostly Busta Shinjuku (the expressway bus terminal at Shinjuku Station's New South Exit) and Tokyo Station (JR buses from the Yaesu South Exit, others from Bus Terminal Tokyo Yaesu), with some buses from Ikebukuro and the Tokyo Disney resort. In Osaka they set down at Osaka Station, Umeda and Namba.",
  },
  {
    q: "Can I bring a suitcase on the night bus?",
    a: "One medium case, usually. JR buses take one piece each in the hold, with length + width + height within 1.5 m, and refuse large travel suitcases. WILLER EXPRESS takes up to two pieces of up to 155 cm each, but its double-deckers have no hold. Some low-cost operators stop at 120 cm and 10 kg.",
  },
  {
    q: "What time does the night bus arrive in Osaka?",
    a: "Between about 6:00 and 9:00. JR's first Dream from Tokyo Station at 21:30 reaches Osaka Station at 5:59; VIP Liner's 21:15 bus from Busta Shinjuku reaches Namba at 7:30; a WILLER bus leaving Shinjuku at 24:55 reaches Umeda at 08:50. Times are per bus, so check yours on the operator's timetable. Checked 9 December 2026.",
  },
  {
    q: "What can you do in Osaka early in the morning after a night bus?",
    a: "Leave the bag, eat, and start sightseeing at 9:00. The Osaka VIP Lounge in Umeda opens at 6:30 and sells a one-hour lounge and bag-keeping plan for ¥1,500; Kuromon Market's first fish stall opens at 6:00 and most shops by 10:00; Osaka Castle's tower opens at 9:00 and its ticket office keeps bags for ¥100 each. Checked 9 December 2026 on the lounge, market and castle sites.",
  },
];

// 40 characters + " | Japan Travel Kit" = 59. H1, Article headline and the breadcrumb use H1 verbatim.
const H1 = "Tokyo to Osaka Night Bus: Prices & Seats";
const TITLE = `${H1} | Japan Travel Kit`;
const DESCRIPTION =
  "Tokyo to Osaka night bus: 8–10 hours, ¥3,000–¥8,900 a seat on December nights vs ¥13,870 by shinkansen, in Osaka 6:00–7:30. Stops, bags, the first morning.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/tokyo-to-osaka-shinkansen", title: "Tokyo to Osaka Shinkansen 2026: Price, Time & Tickets" },
  { href: "/guides/transport/tokyo-to-kyoto", title: "Tokyo to Kyoto 2026: Shinkansen Price, Time and Cheapest Way" },
  { href: "/guides/transport/osaka-transportation", title: "Getting Around Osaka (2026): Subway, Trains & IC Cards Explained" },
  { href: "/guides/transport/japan-luggage-delivery", title: "Japan Luggage Delivery 2026: Takkyubin Prices & Deadlines" },
  { href: "/guides/transport/shinkansen-guide", title: "Shinkansen Guide 2026: Tickets, Passes & Tips for First-Timers" },
  { href: "/guides/attractions/where-to-stay-in-osaka", title: "Where to Stay in Osaka 2026: Namba vs Umeda vs Shin-Osaka" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

export default function TokyoToOsakaNightBusPage({ updated }: { updated: PageUpdated }) {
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
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESCRIPTION, updated }),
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
                { "@type": "ListItem", position: 3, name: "Transport & Getting Around", item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: H1, item: URL },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          {crumbSep}
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          {crumbSep}
          <Link href="/guides/transport" className={styles.breadLink}>Transport</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>{H1}</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            The cheapest way from Tokyo to Osaka is a seat on an overnight coach. What it costs on which night, which
            seat to book, and what happens to your suitcase.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Fares from JR Bus & WILLER", "Overnight, 8–10 hours"].map((t) => (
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

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Journey</p>
                <p className={styles.verdictStatValue}>About 8–10 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest seat, December</p>
                <p className={styles.verdictStatValue}>¥3,000–¥8,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Shinkansen instead</p>
                <p className={styles.verdictStatValue}>¥13,870, about 2½ h</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>Tokyo to Osaka night bus</strong> takes about 8 to 10 hours, leaving between about 20:30
              and 1:00 and reaching Osaka between about 6:00 and 9:00. The cheapest seat on each December night ran ¥3,000–¥8,900
              on WILLER TRAVEL&apos;s search, and JR&apos;s 4-across Seishun Eco Dream is ¥3,300–¥12,500 by date —
              against ¥13,870 for a non-reserved shinkansen seat, so the <strong>overnight bus</strong> saves about
              ¥5,000–¥10,900 and a hotel night. Operators&apos; figures, checked {CHECKED}.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.6rem" }}>
              <strong>Arrival:</strong> JR&apos;s Dream reaches Osaka Station at 5:59 and VIP Liner&apos;s 21:15 bus from
              Busta Shinjuku reaches Namba at 7:30 (check your own bus on the operator&apos;s timetable). Open that early:
              the Osaka VIP Lounge in Umeda from 6:30 (paid, with a bag-keeping plan), Kuromon Market&apos;s first fish
              stall from 6:00, and Osaka Castle&apos;s ticket office, which keeps bags for ¥100 each, from 9:00 —{" "}
              <a href="#osaka-early-morning">what to do on the first morning</a>.
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Tokyo to Osaka Night Bus Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>A 3-across seat if you want to sleep, a 4-across seat if price is everything.</strong> JR&apos;s
            Dream buses and WILLER EXPRESS are the two big names; the fare moves with the date far more than with the
            company, and Friday, holiday and year-end nights cost the most.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Company", "Seat type", "Journey", "Fare (adult, one way)", "From → to", "Booking"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>3 across for sleep; 4 across for price</strong></td>
                    <td style={cell}>8–10 h overnight</td>
                    <td style={cell}>From ¥3,000; cheapest seat ¥3,000–¥8,900 a night in December</td>
                    <td style={cell}>Busta Shinjuku or Tokyo Station → Osaka Station / Umeda</td>
                    <td style={cell}>Book weekends early; JR opens 1 month + 1 day ahead</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.company}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.company}</td>
                      <td style={cell}>{r.seat}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.fare}</td>
                      <td style={cell}>{r.stops}</td>
                      <td style={cell}>{r.booking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04. Sources: {ext(JRBUS_FARE_URL, "West JR Bus, Tokyo ⇔ Osaka fares")} (current
            fares by seat type); {ext(JRBUS_TT_URL, "JR Bus Kanto, Dream timetable (PDF)")} (Tokyo Sta 21:30 → Osaka Sta
            5:59; sale from 1 month + 1 day before); {ext(WILLER_SEARCH_URL, "WILLER TRAVEL, Tokyo → Osaka search")}{" "}
            (December calendar and the buses listed on 4 Dec, operators&apos; own fares). Fares change by date; open
            the booking page for yours.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={vipLinerNightBusTokyoOsaka.url} {...kBtn} className={styles.pickCta}>
              VIP Liner night bus on Klook →
            </KlookLink>
            <KlookLink href={tokyoOsakaBusRoute.url} {...kBtn} className={styles.pickCta}>
              Compare Tokyo → Osaka buses →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} id="osaka-early-morning">
          <span className={styles.sectionLabel}>First morning</span>
          <h2 className={styles.sectionTitle}>What Can You Do in Osaka Early in the Morning After a Night Bus?</h2>
          <p className={styles.bodyText}>
            <strong>Leave the bag first, then eat and walk until the sights open at 9:00.</strong> Night buses set down
            between 5:59 (JR at Osaka Station) and about 7:30 (VIP Liner at Namba), hours before an afternoon check-in, so
            the morning goes on a hotel or lounge that keeps your case, breakfast at Kuromon Market and the free Osaka
            Castle grounds — or straight to Universal Studios Japan.
          </p>
        </section>

        <KlookSameDayCards
          heading="Arriving in Osaka at 6–7am? Book these the day before"
          cards={nightBusArrivalCards}
          adPlacement="arrival-cards"
          footnote={
            <>
              Plans for the first morning:{" "}
              <Link href="/guides/attractions/osaka-kuromon-market-tour">Kuromon Market food tour and opening hours</Link>,{" "}
              <Link href="/guides/attractions/usj-hotels">hotels near Universal Studios Japan</Link> and the day-by-day{" "}
              <Link href="/guides/attractions/osaka-4-day-itinerary">Osaka 4-day itinerary</Link>.
            </>
          }
        />

        <section className={styles.bodySection}>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Place", "Open from", "Why go first", "Cost"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Bag at 6:30–7:00, sights from 9:00</strong></td>
                    <td style={cell}>Drop the case, eat, then the castle or USJ</td>
                    <td style={cell}>Book the hotel that will hold your bag the day before</td>
                  </tr>
                  {morningRows.map((r) => (
                    <tr key={r.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.place}</td>
                      <td style={cell}>{r.open}</td>
                      <td style={cell}>{r.why}</td>
                      <td style={cell}>{r.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-09 — {ext(VIP3_URL, "VIP Liner 3rd timetable")} (Busta Shinjuku 21:15 → Namba 7:30);{" "}
            {ext(VIP_OSAKA_URL, "Osaka VIP Lounge")}; {ext(VIP_NAMBA_URL, "VIP villa Namba")};{" "}
            {ext(KUROMON_INFO_URL, "Kuromon Information Center")}; {ext(OSAKA_CASTLE_URL, "Osaka Castle Museum guide")}{" "}
            (hours and bag-keeping); {ext(JRBUS_TT_URL, "JR Bus Kanto, Dream timetable")}. Year-end hours differ; the
            castle tower closes 28 Dec – 1 Jan.
          </p>
          <p className={styles.bodyText}>
            The rest of the stay — Namba, Umeda and day trips — is laid out in the{" "}
            <Link href="/guides/attractions/osaka-4-day-itinerary">Osaka 4-day itinerary</Link>; if the bus is
            your way into a park day, compare{" "}
            <Link href="/guides/attractions/usj-hotels">Universal Studios Japan hotels</Link> by the walk to the
            gates.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is the Night Bus from Tokyo to Osaka?</h2>
          <p className={styles.bodyText}>
            <strong>About ¥3,000 to ¥15,000 (¥19,000 semi-private), set by the night and the seat.</strong> On WILLER TRAVEL&apos;s December
            calendar the cheapest seat was ¥3,000 on midweek nights and ¥8,600–¥8,900 over the year-end; WILLER
            EXPRESS&apos;s own 4-across seats were ¥4,800–¥8,600 and its top 3-across seat up to ¥14,900. JR&apos;s
            fares are published as ranges: ¥3,300–¥12,500 for the 4-across Seishun Eco Dream, ¥5,000–¥14,500 for the
            3-across Grand Dream, and up to ¥19,000 for a semi-private Dream Relier seat. The cheapest way from Tokyo
            to Osaka is therefore a midweek 4-across seat booked early — JR&apos;s super-saver fares of ¥2,500–¥2,900
            are limited seats with no changes allowed.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(WILLER_SEARCH_URL, "WILLER TRAVEL, Tokyo → Osaka")};{" "}
            {ext(JRBUS_FARE_URL, "West JR Bus fare table")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Bus or train</span>
          <h2 className={styles.sectionTitle}>Is the Overnight Bus Worth It vs the Shinkansen?</h2>
          <p className={styles.bodyText}>
            <strong>For the money, yes; for the next day, it depends how well you sleep sitting up.</strong> The bus
            saves about ¥5,000–¥10,900 against a ¥13,870 non-reserved shinkansen seat, plus the hotel night, but it
            takes 8–10 hours and puts you in Osaka before the shops open. The Nozomi takes about 2½ hours and needs
            no booking in advance — the fares, times and JR Pass rules are in{" "}
            <Link href="/guides/transport/tokyo-to-osaka-shinkansen">Tokyo to Osaka by shinkansen</Link>.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Night bus", "Shinkansen (Nozomi)"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Saves ¥5,000–¥10,900 and a hotel night</strong></td>
                    <td style={cell}>Saves 5½–7½ hours and a night&apos;s sleep</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Fare</td>
                    <td style={cell}>¥3,000–¥8,900 cheapest seat per December night</td>
                    <td style={cell}>¥13,870 non-reserved; ¥14,720 reserved (¥14,520 on smartEX)</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Time</td>
                    <td style={cell}>About 8–10 h</td>
                    <td style={cell}>About 2½ h (2h27m median)</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Luggage</td>
                    <td style={cell}>One medium case in the hold (rules by company)</td>
                    <td style={cell}>Cases over 160 cm need a reserved oversized-baggage seat</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Booking</td>
                    <td style={cell}>Needed; cheap seats sell out on weekends</td>
                    <td style={cell}>Not needed for non-reserved cars</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(SMARTEX_URL, "smartEX non-reserved prices")} (Tokyo–Shin-Osaka ¥13,870);
            reserved fares, journey time and the baggage rule as checked on 30 Nov 2026 for our shinkansen guide;
            bus fares from {ext(WILLER_SEARCH_URL, "WILLER TRAVEL")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shinkansenTokyoOsaka.url} {...kBtn} className={styles.pickCta}>
              Tokyo → Osaka shinkansen tickets →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="Book with the trip to Osaka" cards={nightBusSameDayCards} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Departure</span>
          <h2 className={styles.sectionTitle}>Where Does the Tokyo–Osaka Night Bus Leave From?</h2>
          <p className={styles.bodyText}>
            <strong>Busta Shinjuku and Tokyo Station, mostly.</strong> JR&apos;s Dream buses leave from the Yaesu
            South Exit at Tokyo Station and from Busta Shinjuku, the expressway bus terminal at Shinjuku
            Station&apos;s New South Exit; WILLER EXPRESS boards at Shinjuku Station, Ikebukuro and the Tokyo
            Disneyland and DisneySea stops; some low-cost buses use Bus Terminal Tokyo Yaesu. In Osaka the JR buses
            end at the JR Highway Bus Terminal at Osaka Station, WILLER at its own Umeda terminal, and others at Namba.
            Getting from those to your hotel is in{" "}
            <Link href="/guides/transport/osaka-transportation">Osaka transportation</Link>. For Kyoto, many of the same
            buses stop at Kyoto Station first — see{" "}
            <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(JRBUS_TT_URL, "JR Bus Kanto, Dream timetable")};{" "}
            {ext(WILLER_SEARCH_URL, "WILLER TRAVEL, Tokyo → Osaka")} (boarding and alighting places per bus).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={disneyAreaOsakaNightBus.url} {...kBtn} className={styles.pickCta}>
              Night bus from the Disney area →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Luggage</span>
          <h2 className={styles.sectionTitle}>Can I Bring a Suitcase on the Night Bus?</h2>
          <p className={styles.bodyText}>
            <strong>One medium case, usually — check the company before you book.</strong> The hold is shared and the
            limits differ, and an oversized case can mean being refused at the door.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Company", "In the hold", "Size limit", "On board"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>One case each</strong></td>
                    <td style={cell}>Stay within 150 cm (L + W + H)</td>
                    <td style={cell}>A small bag only</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>JR Bus (Dream)</td>
                    <td style={cell}>1 piece</td>
                    <td style={cell}>Within 1.5 m total; large travel suitcases refused</td>
                    <td style={cell}>Within 1 m total</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>WILLER EXPRESS</td>
                    <td style={cell}>Up to 2 pieces; none on double-deckers (no hold)</td>
                    <td style={cell}>155 cm each</td>
                    <td style={cell}>Under 10 kg in total</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Other companies sold on WILLER</td>
                    <td style={cell}>1 piece</td>
                    <td style={cell}>JAM JAM EXPRESS: 120 cm and 10 kg</td>
                    <td style={cell}>By company</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(JRBUS_BAG_URL, "West JR Bus, notes for passengers")};{" "}
            {ext(WILLER_BAG_URL, "WILLER EXPRESS, luggage policy")}. Klook&apos;s VIP Liner listing allows one
            suitcase of up to 30 kg.
          </p>
          <p className={styles.bodyText}>
            A big case is easier sent ahead with Yamato&apos;s TA-Q-BIN — prices and hand-in deadlines are in our{" "}
            <Link href="/guides/transport/japan-luggage-delivery">Japan luggage delivery guide</Link>.
          </p>
        </section>

        <KlookTripPrep
          label="Book before you go"
          heading="What Should You Book for the Night Bus to Osaka?"
          intro="The bus itself sells out first on Friday, holiday and year-end nights. A bed to drop your bag at in the morning and data come next. Klook prices change by date, so open a listing for the figure on yours."
          items={nightBusTripPrep}
        />

        <HotelStayBlock city="osaka" areas={["umeda", "namba"]} />

        <EsimCtaBottom />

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

        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                    <path d="M9 9h6" />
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

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Tokyo to Osaka overnight</h2>
            <p className={styles.ctaBannerDesc}>
              The cheap seats go first on weekends — book the bus, then a hotel near where it sets down.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={vipLinerNightBusTokyoOsaka.url} {...kBtn} className={styles.ctaBannerBtn}>
                Night bus on Klook →
              </KlookLink>
              <KlookLink href={tokyoOsakaBusRoute.url} {...kBtn} className={styles.ctaBannerBtn}>
                All Tokyo → Osaka buses →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
