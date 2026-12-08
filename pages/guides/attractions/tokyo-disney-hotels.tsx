import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import Stay22Map from "../../../components/Stay22Map";
import styles from "../../../styles/BestEsimJapan.module.css";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  disneyAmbassadorHotelKlook,
  hanedaLimousineBus,
  hiltonTokyoBayKlook,
  klookEsim,
  luggageDeliveryCards,
  naritaLimousineBus,
  sheratonGrandeTokyoBayKlook,
  tokyoDisneyCelebrationHotelKlook,
  tokyoDisneyHotelsTripPrep,
  tokyoDisneylandHotelKlook,
  tokyoDisneyOneDayPassport,
  tokyoDisneyResortHotels,
  tokyoDisneySameDayCards,
  tokyoDisneySeaHotels,
  tokyoDisneySeaMiraCostaKlook,
  tokyoDisneyStayAreas,
  tokyoStayAreas,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Where to sleep for a Tokyo Disney day. Added 12 Nov 2026 (task-jtk-20261112-02) as the
 * hotel half of tokyo-disney-tickets, whose only Klook product is the 2% park ticket.
 * Restructured 30 Nov 2026 (task-jtk-20261130-R08) around the resort's own groups:
 * Disney vs Official vs Partner Hotels, plus the Haneda limousine bus stops.
 *
 * Re-read on 30 November 2026 (node fetch):
 *
 *   tokyodisneyresort.jp/en/hotel/guide.html        seven categories; 6 Disney Hotels (Luxury,
 *                                        Deluxe, Moderate, Value types), 6 Official Hotels
 *                                        inside the resort (shuttle to Bayside Station), 4 Partner
 *                                        Hotels in Shin-Urayasu (shuttle about 15 min), 9 Good
 *                                        Neighbor Hotels. Vacation Packages include park tickets
 *   /en/hotel/hotel_privilege.html       Official / Partner / Good Neighbor benefits, shuttles,
 *                                        ticket purchase, baggage delivery (¥800 per item)
 *   /en/hotel/topics/info/happy_entry.html  15 min at Disneyland (all six), 5 to 15 min at
 *                                        DisneySea (MiraCosta, Fantasy Springs). Not available at
 *                                        Disneyland to MiraCosta, Fantasy Chateau and Celebration
 *                                        guests on 12 Jan 2027; DisneySea every date to April 2027
 *                                        (as of 24 Nov 2026)
 *   /en/hotel/dh/privilege_dh.html       Disney Hotel guests can buy park tickets for the stay
 *   /en/hotel/topics/info/operation/reservation.html  rooms open 11:00 four months ahead
 *   /en/tdr/access/bus.html              Haneda about 55 to 60 min, Narita 65 to 90 min by bus
 *   limousinebus.co.jp/en/line/detail/Haneda-TDR/ and /en/timetable/detail/Haneda-TDR/
 *                                        ¥1,300 adult / ¥650 child; 13 resort stops; the 30 Nov
 *                                        timetable (52 departures, first 7:35 from Terminal 3)
 *
 * The park ticket price is the value tokyo-disney-tickets shows, with that page's date. No
 * Klook price appears. Nothing here is first-hand.
 *
 * Re-cut 8 Dec 2026 (task-jtk-20261208-R03) from a type comparison into a list of all 16
 * hotels (the rank had not moved after the 30 Nov body additions, and the results above it
 * are hotel lists). Re-read on 8 December 2026 (node fetch), all unchanged from 30 Nov
 * unless noted:
 *
 *   /en/hotel/guide.html                 same 6 / 6 / 4 / 9 hotels and access lines
 *   /en/hotel/topics/info/happy_entry.html  same text, still "as of November 24, 2026"
 *   /en/hotel/topics/info/operation/reservation.html  same 11:00, four months ahead
 *   /en/tdr/resortline/index.html        Disney Resort Line single ticket ¥300 adult / ¥150 child
 *                                        (new on this page)
 *   limousinebus.co.jp/en/line/detail/Narita-TDR/ and /en/timetable/detail/Narita-TDR/
 *                                        (new) ¥2,900 / ¥1,450; the same 13 stops as Haneda;
 *                                        8 Dec timetable 22 departures, first 7:50 from Terminal 3;
 *                                        minutes below are from the 9:40 Terminal 1 bus
 *   Haneda-TDR timetable for 8 Dec       52 departures, first 7:35; the 11:05 Terminal 1 bus
 *                                        has the same stop times as on 30 Nov
 */

const CHECKED_ISO = "2026-12-08";
const OWN = checkedLabel(CHECKED_ISO);
const TICKET_DATE = checkedLabel("2026-12-04");

const HANEDA_LINE_URL = "https://www.limousinebus.co.jp/en/line/detail/Haneda-TDR/";
const HANEDA_TIMETABLE_URL = "https://www.limousinebus.co.jp/en/timetable/detail/Haneda-TDR/";
const NARITA_LINE_URL = "https://www.limousinebus.co.jp/en/line/detail/Narita-TDR/";
const NARITA_TIMETABLE_URL = "https://www.limousinebus.co.jp/en/timetable/detail/Narita-TDR/";
const RESORT_LINE_URL = "https://www.tokyodisneyresort.jp/en/tdr/resortline/index.html";

/**
 * Every hotel in the resort's three nearest groups, in the order the resort lists them.
 * Bus minutes: Haneda from the 11:05 Terminal 1 bus, Narita from the 9:40 Terminal 1 bus,
 * both on the 8 Dec 2026 timetables.
 */
const allHotels = [
  {
    hotel: "Tokyo DisneySea Fantasy Springs Hotel",
    type: "Disney Hotel (Luxury: Grand Chateau; Deluxe: Fantasy Chateau)",
    parks: "On foot: inside Tokyo DisneySea",
    haneda: "Yes, 48 min",
    narita: "Yes, 78 min",
    perks: "Happy Entry: Disneyland 15 min, DisneySea 5–15 min early",
  },
  {
    hotel: "Tokyo Disneyland Hotel",
    type: "Disney Hotel (Deluxe)",
    parks: "On foot: the closest hotel to the Disneyland entrance",
    haneda: "Yes, 38 min",
    narita: "Yes, 68 min",
    perks: "Happy Entry: Disneyland 15 min early",
  },
  {
    hotel: "Disney Ambassador Hotel",
    type: "Disney Hotel (Deluxe)",
    parks: "Free non-stop Disney Resort Cruiser shuttle to both parks",
    haneda: "Yes, 28 min (first hotel stop)",
    narita: "Yes, 58 min",
    perks: "Happy Entry: Disneyland 15 min early",
  },
  {
    hotel: "Tokyo DisneySea Hotel MiraCosta",
    type: "Disney Hotel (Deluxe)",
    parks: "On foot: inside Tokyo DisneySea",
    haneda: "Yes, 33 min",
    narita: "Yes, 63 min",
    perks: "Happy Entry: Disneyland 15 min, DisneySea 5–15 min early",
  },
  {
    hotel: "Tokyo Disney Resort Toy Story Hotel",
    type: "Disney Hotel (Moderate)",
    parks: "Disney Resort Line from Bayside Station (¥300)",
    haneda: "Yes, 53 min",
    narita: "Yes, 83 min",
    perks: "Happy Entry: Disneyland 15 min early",
  },
  {
    hotel: "Tokyo Disney Celebration Hotel",
    type: "Disney Hotel (Value)",
    parks: "Free shuttle, about 20 min",
    haneda: "No",
    narita: "No",
    perks: "Happy Entry: Disneyland 15 min early",
  },
  {
    hotel: "Sheraton Grande Tokyo Bay Hotel",
    type: "Official Hotel",
    parks: "Free shuttle to Bayside Station, then Disney Resort Line (¥300)",
    haneda: "Yes, 51 min",
    narita: "Yes, 81 min",
    perks: "Park tickets at the hotel if you ask ahead; no Happy Entry",
  },
  {
    hotel: "Hilton Tokyo Bay",
    type: "Official Hotel",
    parks: "Free shuttle to Bayside Station, then Disney Resort Line (¥300)",
    haneda: "Yes, 55 min",
    narita: "Yes, 85 min",
    perks: "Park tickets at the hotel if you ask ahead; no Happy Entry",
  },
  {
    hotel: "MAIHAMA VIEW HOTEL",
    type: "Official Hotel",
    parks: "Free shuttle to Bayside Station, then Disney Resort Line (¥300)",
    haneda: "Yes, 43 min",
    narita: "Yes, 73 min",
    perks: "Park tickets at the hotel if you ask ahead; no Happy Entry",
  },
  {
    hotel: "Grand Nikko Tokyo Bay Maihama",
    type: "Official Hotel",
    parks: "Free shuttle to Bayside Station, then Disney Resort Line (¥300)",
    haneda: "Yes, 45 min",
    narita: "Yes, 75 min",
    perks: "Park tickets at the hotel if you ask ahead; no Happy Entry",
  },
  {
    hotel: "Hotel Okura Tokyo Bay",
    type: "Official Hotel",
    parks: "Free shuttle to Bayside Station, then Disney Resort Line (¥300)",
    haneda: "Yes, 52 min",
    narita: "Yes, 82 min",
    perks: "Park tickets at the hotel if you ask ahead; no Happy Entry",
  },
  {
    hotel: "Tokyo Bay Maihama Hotel First Resort",
    type: "Official Hotel",
    parks: "Free shuttle to Bayside Station, then Disney Resort Line (¥300)",
    haneda: "Yes, 42 min",
    narita: "Yes, 72 min",
    perks: "Park tickets at the hotel if you ask ahead; no Happy Entry",
  },
  ...["Urayasu Brighton Hotel Tokyo Bay", "Hotel Emion Tokyo Bay", "Oriental Hotel Tokyo Bay", "Mitsui Garden Hotel Prana Tokyo Bay"].map(
    (hotel) => ({
      hotel,
      type: "Partner Hotel (Shin-Urayasu)",
      parks: "Free direct shuttle to both parks, about 15 min",
      haneda: "No",
      narita: "No",
      perks: "Park tickets only in a package plan; no Happy Entry",
    }),
  ),
];

/** Haneda / Narita → resort stops, in loop order, from the 8 Dec 2026 timetables. */
const airportStops = [
  { stop: "Tokyo Disneyland (park)", type: "Park bus stop", haneda: "25 min", narita: "56 min" },
  { stop: "Disney Ambassador Hotel", type: "Disney Hotel", haneda: "28 min", narita: "58 min" },
  { stop: "Tokyo DisneySea (park)", type: "Park bus stop", haneda: "31 min", narita: "61 min" },
  { stop: "Tokyo DisneySea Hotel MiraCosta", type: "Disney Hotel, inside DisneySea", haneda: "33 min", narita: "63 min" },
  { stop: "Tokyo Disneyland Hotel", type: "Disney Hotel", haneda: "38 min", narita: "68 min" },
  { stop: "Tokyo Bay Maihama Hotel First Resort", type: "Official Hotel", haneda: "42 min", narita: "72 min" },
  { stop: "MAIHAMA VIEW HOTEL", type: "Official Hotel", haneda: "43 min", narita: "73 min" },
  { stop: "Grand Nikko Tokyo Bay Maihama", type: "Official Hotel", haneda: "45 min", narita: "75 min" },
  { stop: "Tokyo DisneySea Fantasy Springs Hotel", type: "Disney Hotel, inside DisneySea", haneda: "48 min", narita: "78 min" },
  { stop: "Sheraton Grande Tokyo Bay", type: "Official Hotel", haneda: "51 min", narita: "81 min" },
  { stop: "Hotel Okura Tokyo Bay", type: "Official Hotel", haneda: "52 min", narita: "82 min" },
  { stop: "Tokyo Disney Resort Toy Story Hotel", type: "Disney Hotel", haneda: "53 min", narita: "83 min" },
  { stop: "Hilton Tokyo Bay", type: "Official Hotel", haneda: "55 min", narita: "85 min" },
];

const klookHotels = [
  { hotel: tokyoDisneylandHotelKlook, category: "Disney Hotel", getting: "Closest hotel to the Disneyland entrance" },
  { hotel: tokyoDisneySeaMiraCostaKlook, category: "Disney Hotel", getting: "Inside Tokyo DisneySea" },
  { hotel: disneyAmbassadorHotelKlook, category: "Disney Hotel", getting: "Free non-stop shuttle to both parks" },
  { hotel: tokyoDisneyCelebrationHotelKlook, category: "Disney Hotel (Value type)", getting: "About 20 minutes by free shuttle" },
  { hotel: hiltonTokyoBayKlook, category: "Official Hotel", getting: "Free shuttle to Bayside Station, then the Disney Resort Line" },
  { hotel: sheratonGrandeTokyoBayKlook, category: "Official Hotel", getting: "Free shuttle to Bayside Station, then the Disney Resort Line" },
];

const bookingRows = [
  {
    what: "In short",
    when: "Disney Hotel room first, 4 months ahead at 11:00 JST; park ticket 2 months ahead",
    note: "Official and Partner Hotels set their own dates, so book them once your dates are fixed",
  },
  {
    what: "Disney Hotel room (room only, official site)",
    when: "From 11:00 Japan time, on the same date four months before your night",
    note: "No such date that month: from 11:00 on the 1st of the next month (a 31 October night opens 1 July). Up to 5 nights and 3 rooms",
  },
  {
    what: "Happy Entry dates",
    when: "Dates it is not available are set about four months ahead",
    note: "As of 24 Nov 2026: at Disneyland it is not available to MiraCosta, Fantasy Chateau and Celebration Hotel guests on 12 Jan 2027. At DisneySea it is available on every date until April 2027",
  },
  {
    what: "Park ticket (1-Day Passport)",
    when: "From 14:00 Japan time, on the same date two months before your visit",
    note: "From ¥8,900 for an adult, priced by date. A room-only booking does not include it",
  },
  {
    what: "Official, Partner and Good Neighbor Hotels",
    when: "Set by each hotel",
    note: "The resort publishes no opening date for these. Book once your dates are fixed",
  },
];

const faqItems = [
  {
    q: "How many Tokyo Disney hotels are there?",
    a: `16 near the parks: Tokyo Disney Resort lists 6 Disney Hotels, 6 Official Hotels inside the resort and 4 Partner Hotels in Shin-Urayasu, plus 9 Good Neighbor Hotels further out in Tokyo and Chiba. Only the 6 Disney Hotels get Happy Entry. Read on tokyodisneyresort.jp, ${OWN}.`,
  },
  {
    q: "Which Tokyo Disney hotel is closest to DisneySea?",
    a: `Tokyo DisneySea Hotel MiraCosta and Tokyo DisneySea Fantasy Springs Hotel, the two hotels built inside the park. Their guests also enter DisneySea 5 to 15 minutes before other guests with Happy Entry, as well as Tokyo Disneyland 15 minutes early. Read on tokyodisneyresort.jp, ${OWN}.`,
  },
  {
    q: "Which Disney hotel is most convenient from Haneda Airport?",
    a: `Disney Ambassador Hotel is the first hotel stop on the Haneda–Tokyo Disney Resort limousine bus (¥1,300 adult), 28 minutes from Terminal 1 on the 11:05 bus; MiraCosta, the best for DisneySea, is 33 minutes. 11 of the 16 hotels are stops on this bus and on the ¥2,900 Narita bus; Celebration Hotel and the 4 Partner Hotels are not. Read on limousinebus.co.jp, ${OWN}.`,
  },
  {
    q: "Are Disney hotels worth it vs Partner Hotels?",
    a: "Yes, if early entry and walking back to the room matter: only Disney Hotel guests get Happy Entry, and three of the six are inside or right beside a park. A Partner Hotel in Shin-Urayasu has no early entry but runs a free direct shuttle of about 15 minutes to both parks, and buys a park ticket only as part of a package plan.",
  },
  {
    q: "How far ahead should you book a Tokyo Disney hotel?",
    a: "Book a Disney Hotel the day your date opens: rooms go on sale at 11:00 Japan time four months ahead, for up to 5 nights and 3 rooms. Park tickets open two months ahead at 14:00, so book the room first. Official and Partner Hotels set their own booking windows.",
  },
];

const TITLE = "Tokyo Disney Hotels 2026: 16 Disney, Official & Partner";
const H1 = TITLE;
const DESCRIPTION =
  "Tokyo Disney hotels 2026: all 16 Disney, Official and Partner Hotels by walk, monorail or shuttle, Happy Entry, and which are Haneda and Narita bus stops.";

const ROUTE = "/guides/attractions/tokyo-disney-hotels";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const relatedGuides = [
  { href: "/guides/attractions/tokyo-disney-tickets", title: "Tokyo Disneyland Tickets 2026-27: Price by Date & How to Buy" },
  { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "Tokyo Itinerary with Kids: 5 Days, Day by Day (2026)" },
  { href: "/guides/attractions/where-to-stay-in-tokyo", title: "Where to Stay in Tokyo (2026): Best Areas, Compared by Line and Airport" },
  { href: "/guides/transport/tokyo-airport-limousine-bus", title: "Airport Limousine Bus Tokyo: Narita & Haneda Fares 2026" },
];

const small = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const ctaRow = { marginTop: "1rem" } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function TokyoDisneyHotelsPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            All 16 hotels in the resort&apos;s three nearest groups, one row each: how you reach the gates,
            who gets early entry, and which are stops on the Haneda and Narita airport buses.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Hotel groups from the official site", "Haneda & Narita bus stops", "Booking dates"].map((t) => (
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

        {/* Lead paragraph: the whole answer, in the body rather than the hero. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            There are 16 <strong>Tokyo Disney hotels</strong> near the parks: Tokyo Disney Resort lists 6 Disney
            Hotels, 6 Official Hotels inside the resort and 4 Partner Hotels in Shin-Urayasu, plus 9 Good
            Neighbor Hotels further out in Tokyo and Chiba. Only the 6 Disney Hotels get Happy Entry, which lets
            guests into Tokyo Disneyland 15 minutes before other guests (DisneySea 5 to 15 minutes early from
            MiraCosta and Fantasy Springs Hotel); Official Hotel guests get park tickets at the hotel instead,
            and Partner Hotel guests a free 15-minute shuttle. 11 of the 16 are stops on the ¥1,300 Haneda and
            ¥2,900 Narita limousine buses. Read on tokyodisneyresort.jp and limousinebus.co.jp, {OWN}.
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Best overall</p>
                <p className={styles.verdictStatValue}>A Disney Hotel</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Inside the resort for less</p>
                <p className={styles.verdictStatValue}>An Official Hotel</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>DisneySea + Haneda</p>
                <p className={styles.verdictStatValue}>MiraCosta</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Disney Hotel rooms open</p>
                <p className={styles.verdictStatValue}>4 months ahead, 11:00 JST</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> a Disney Hotel for small children and early entry, an Official Hotel to
              sleep inside the resort for less, and Celebration, Shin-Urayasu or Tokyo Station when the budget
              comes first.
            </p>
            <div className={styles.pickCtaRow} style={ctaRow}>
              <KlookLink href={tokyoDisneyResortHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Compare Disney-area hotels on Klook →
              </KlookLink>
              <KlookLink href={tokyoDisneylandHotelKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Tokyo Disneyland Hotel →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* All hotels */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>All 16 hotels</span>
          <h2 className={styles.sectionTitle}>Which Tokyo Disney Hotels Are There? All 16 Compared</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Six Disney Hotels, six Official Hotels and four Partner Hotels, in the order the resort lists them.
            The bus columns are minutes from Terminal 1 to the hotel&apos;s own stop on the limousine bus, with
            no change. The first row is the answer if you are unsure.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Hotel", "Type", "To the parks", "Haneda bus", "Narita bus", "Benefit"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>If unsure</td>
                    <td style={{ fontSize: "0.86rem" }}>Pick by type</td>
                    <td style={{ fontSize: "0.86rem" }}>
                      MiraCosta for DisneySea, Tokyo Disneyland Hotel for Disneyland; an Official Hotel to sleep
                      inside the resort for less; a Partner Hotel for a direct shuttle on a budget
                    </td>
                    <td style={{ fontSize: "0.86rem" }}>Disney and Official Hotels, except Celebration</td>
                    <td style={{ fontSize: "0.86rem" }}>Same 11 hotels</td>
                    <td style={{ fontSize: "0.86rem" }}>Only Disney Hotels get Happy Entry</td>
                  </tr>
                  {allHotels.map((row) => (
                    <tr key={row.hotel}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.hotel}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.type}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.parks}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.haneda}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.narita}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.perks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={small}>
            <strong>Last checked: {CHECKED_ISO}</strong> · Sources: https://www.tokyodisneyresort.jp/en/hotel/guide.html,
            https://www.tokyodisneyresort.jp/en/hotel/hotel_privilege.html,
            https://www.tokyodisneyresort.jp/en/hotel/topics/info/happy_entry.html, {RESORT_LINE_URL},{" "}
            {HANEDA_TIMETABLE_URL}, {NARITA_TIMETABLE_URL}. Bus minutes are from the 11:05 Haneda and 9:40 Narita
            Terminal 1 buses on 8 December 2026; the operator calls them estimates. ¥300 is the adult single
            fare on the Disney Resort Line (child ¥150). Shuttle times change with traffic.
          </p>
        </section>

        {/* Categories */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Disney vs Official vs Partner</span>
          <h2 className={styles.sectionTitle}>What Is the Difference Between Disney, Official and Partner Hotels?</h2>
          <p className={styles.bodyText}>
            Distance and benefits: Disney Hotels are in or beside the parks and get early entry, Official Hotels
            are inside the resort on a free shuttle plus the monorail, and Partner Hotels are 15 minutes away in
            Shin-Urayasu on a direct shuttle.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            Disney Hotels (6): Is Early Entry Worth Paying For?
          </h3>
          <p className={styles.bodyText}>
            Yes, if you want the first minutes in the park: all six give Happy Entry to Tokyo Disneyland 15
            minutes early, and MiraCosta and Fantasy Springs Hotel add DisneySea 5 to 15 minutes early. Guests
            can also buy park tickets for their stay at the hotel, even when the official site is sold out.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={tokyoDisneySeaMiraCostaKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Disney Hotel: MiraCosta →
            </KlookLink>
            <KlookLink href={tokyoDisneylandHotelKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Disney Hotel: Tokyo Disneyland Hotel →
            </KlookLink>
            <KlookLink href={hanedaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Haneda limousine bus →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Japan eSIM for the Disney app →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            Official Hotels (6): Inside the Resort for Less?
          </h3>
          <p className={styles.bodyText}>
            They are inside the resort but with no early entry: a free Disney Resort Cruiser shuttle runs to
            Bayside Station, then the Disney Resort Line (¥300 adult) stops in front of each park. All six are
            stops on both the Haneda and the Narita limousine bus.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={hiltonTokyoBayKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Official Hotel: Hilton Tokyo Bay →
            </KlookLink>
            <KlookLink href={sheratonGrandeTokyoBayKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Official Hotel: Sheraton Grande →
            </KlookLink>
            <KlookLink href={naritaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Narita limousine bus →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Japan eSIM →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            Partner Hotels (4): How Far Is Shin-Urayasu?
          </h3>
          <p className={styles.bodyText}>
            About 15 minutes by a free shuttle that goes straight to both parks&apos; bus terminals, with no
            reservation and no monorail change. There is no Happy Entry, and a park ticket comes from the hotel
            only in a package plan. The limousine buses do not stop here, so from the airport ride to the park
            stop or to JR Maihama and send bags on for ¥800 an item.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={tokyoDisneyStayAreas[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Partner Hotels: Shin-Urayasu →
            </KlookLink>
            <KlookLink href={hanedaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Haneda limousine bus →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Japan eSIM →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={small}>
            <strong>Last checked: {CHECKED_ISO}</strong> · Sources: https://www.tokyodisneyresort.jp/en/hotel/guide.html,
            https://www.tokyodisneyresort.jp/en/hotel/hotel_privilege.html,
            https://www.tokyodisneyresort.jp/en/hotel/dh/privilege_dh.html, {RESORT_LINE_URL}. The 9 Good Neighbor
            Hotels in Shinjuku, Koto/Sumida, Daiba/Ariake and Chiba/Makuhari run a free shuttle with seats
            reserved at the hotel.
          </p>
        </section>

        {/* Closest */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>DisneySea</span>
          <h2 className={styles.sectionTitle}>Which Tokyo Disney Hotel Is Closest to DisneySea?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            MiraCosta and Fantasy Springs Hotel, the two hotels built inside Tokyo DisneySea; for Tokyo
            Disneyland it is Tokyo Disneyland Hotel, the closest hotel to that entrance. The six hotels below
            are on Klook in English, and prices move by date, so open Klook for yours. The park ticket itself,
            date by date, is in{" "}
            <Link href="/guides/attractions/tokyo-disneysea-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              Tokyo DisneySea tickets
            </Link>
            .
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Hotel", "Type", "Getting to the parks"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Closest to DisneySea</td>
                    <td style={{ fontSize: "0.86rem" }}>Disney Hotel</td>
                    <td style={{ fontSize: "0.86rem" }}>MiraCosta (on Klook) or Fantasy Springs Hotel (resort&apos;s site): both inside the park</td>
                  </tr>
                  {klookHotels.map((row) => (
                    <tr key={row.hotel.title}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <KlookLink href={row.hotel.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.hotel.title}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.category}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.getting}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={small}>
            <strong>Last checked: {CHECKED_ISO}</strong> · Source: https://www.tokyodisneyresort.jp/en/hotel/guide.html.
            The Toy Story Hotel and Fantasy Springs Hotel are not in this table because no English Klook page
            for them is listed here. Book those on the resort&apos;s own site.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={tokyoDisneylandHotelKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo Disneyland Hotel →
            </KlookLink>
            <KlookLink href={disneyAmbassadorHotelKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Disney Ambassador Hotel →
            </KlookLink>
            <KlookLink href={tokyoDisneySeaHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hotels near DisneySea →
            </KlookLink>
          </div>
          <Stay22Map address="Tokyo Disney Resort, Urayasu, Japan" label="Tokyo Disney Resort" />
        </section>

        {/* Haneda */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Haneda and Narita</span>
          <h2 className={styles.sectionTitle}>Which Disney Hotel Is Most Convenient From Haneda Airport?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Disney Ambassador Hotel is the first hotel stop on the Haneda–Tokyo Disney Resort limousine bus, 28
            minutes from Terminal 1; for DisneySea, MiraCosta is 33 minutes and inside the park. The bus is
            ¥1,300 for an adult (child ¥650) and loops past 5 Disney Hotels and all 6 Official Hotels; the
            Narita bus (¥2,900, child ¥1,450) calls at the same stops in the same order.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Stop (in order)", "Type", "From Haneda T1", "From Narita T1"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Most convenient</td>
                    <td style={{ fontSize: "0.86rem" }}>Disney Hotel</td>
                    <td style={{ fontSize: "0.86rem" }}>Ambassador 28 min; MiraCosta 33 min for DisneySea</td>
                    <td style={{ fontSize: "0.86rem" }}>Ambassador 58 min; MiraCosta 63 min</td>
                  </tr>
                  {airportStops.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.type}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.haneda}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.narita}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={small}>
            <strong>Last checked: {CHECKED_ISO}</strong> · Sources: {HANEDA_LINE_URL}, {HANEDA_TIMETABLE_URL},{" "}
            {NARITA_LINE_URL}, {NARITA_TIMETABLE_URL}, https://www.tokyodisneyresort.jp/en/tdr/access/bus.html.
            Times are from the 8 December 2026 timetables: the 11:05 Haneda bus leaves Terminal 3 at 10:50, and
            the 9:40 Narita bus leaves Terminal 3 at 9:30. That day Haneda had 52 departures from 7:35 and
            Narita 22 from 7:50, and some buses call at the two park stops only. The operator calls the times
            estimates; the resort gives about 55 to 60 minutes from Haneda and 65 to 90 minutes from Narita.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Going back to Haneda, book a seat on the Limousine Bus Reservations site before you board at a
            hotel; at the two park stops you can also pay cash on the bus if seats are left. Our{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus">Airport Limousine Bus Tokyo guide</Link>{" "}
            has the Narita fares (¥2,900 to the resort) and the other routes.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={tokyoDisneySeaMiraCostaKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              MiraCosta on Klook →
            </KlookLink>
            <KlookLink href={disneyAmbassadorHotelKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Disney Ambassador Hotel →
            </KlookLink>
            <KlookLink href={hanedaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Haneda limousine bus →
            </KlookLink>
            <KlookLink href={naritaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Narita limousine bus →
            </KlookLink>
          </div>
        </section>

        {/* Worth it */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Disney vs Partner</span>
          <h2 className={styles.sectionTitle}>Are Disney Hotels Worth It vs Partner Hotels?</h2>
          <p className={styles.bodyText}>
            Yes, if early entry and walking back to the room matter; a Partner Hotel wins when the direct
            15-minute shuttle is enough. Partner Hotels get no Happy Entry, are not limousine bus stops and sell
            park tickets only in a package plan, but their shuttle goes straight to both parks with no monorail
            change.
          </p>
          <p className={styles.bodyText}>
            The Disney Hotel case is strongest for small children and for anyone who wants the first hour in
            the park: all six Disney Hotels
            give Happy Entry to Tokyo Disneyland 15 minutes before other guests, and MiraCosta and Fantasy
            Springs Hotel add DisneySea 5 to 15 minutes early. It works every day of the stay, including
            check-out day, but not on check-in day. Each guest aged 4 or over, including a child sharing a
            bed, gets a pass, and a park ticket is still needed. The resort notes that it does not guarantee 15
            minutes in the park, because attractions start when the park opens to everyone. The Tokyo
            Disneyland ticket price for each December and January date, and how far the date can be changed,
            are in our{" "}
            <Link href="/guides/attractions/tokyo-disney-tickets">Tokyo Disneyland tickets</Link> guide. For a
            family day plan, see our{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids">Tokyo itinerary with kids</Link>. Read{" "}
            {OWN}.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={tokyoDisneylandHotelKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo Disneyland Hotel →
            </KlookLink>
            <KlookLink href={tokyoDisneySeaMiraCostaKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              MiraCosta →
            </KlookLink>
          </div>
        </section>

        {/* Tickets */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Park tickets</span>
          <h2 className={styles.sectionTitle}>Do Tokyo Disney Hotels Include Park Tickets?</h2>
          <p className={styles.bodyText}>
            No, a room-only booking does not include a park ticket; the resort&apos;s Vacation Packages are the
            plans that do. What the hotel adds is the right to buy one: Disney Hotel guests can buy tickets for
            their stay at the hotel even when the official site is sold out, Official Hotel guests can if they
            contact the hotel ahead, and Partner and Good Neighbor guests only with a package plan that
            includes a ticket. The 1-Day Passport is from ¥8,900 for an adult, priced by date ({TICKET_DATE});
            see our <Link href="/guides/attractions/tokyo-disney-tickets">Tokyo Disneyland tickets</Link> guide
            for the prices by date.
          </p>
        </section>

        <KlookSameDayCards heading="Book With Your Tokyo Disney Hotel" cards={tokyoDisneySameDayCards} />

        <div className={styles.pickCtaRow} style={ctaRow}>
          <KlookLink href={tokyoDisneyOneDayPassport.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            1-Day Passport →
          </KlookLink>
        </div>

        <KlookTripPrep
          label="Book for the same day"
          heading="What Should You Book With a Tokyo Disney Hotel?"
          intro="The room is one booking; the ticket, the airport bus and the data on your phone are the rest of the park day. Open a listing for the price on your dates."
          items={[...tokyoDisneyHotelsTripPrep, luggageDeliveryCards.tokyoDisneyHotels]}
        />

        {/* Official hotels */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Official Hotels</span>
          <h2 className={styles.sectionTitle}>Are Tokyo Disney Official Hotels Worth It?</h2>
          <p className={styles.bodyText}>
            Yes, if you want to sleep inside the resort and do not need early entry. The six Official Hotels run
            a free Disney Resort Cruiser shuttle to Bayside Station, and from there the Disney Resort Line (a
            fare applies) stops in front of each park. Guests who contact the hotel ahead can buy park tickets
            for their stay there, even when the official website is sold out, and all six are stops on the
            Haneda limousine bus. If you arrive by train, the hotel&apos;s counter by JR Maihama Station can
            send your bags on to the hotel. Read {OWN}.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={hiltonTokyoBayKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hilton Tokyo Bay →
            </KlookLink>
            <KlookLink href={sheratonGrandeTokyoBayKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Sheraton Grande Tokyo Bay →
            </KlookLink>
          </div>
        </section>

        {/* Budget */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Budget</span>
          <h2 className={styles.sectionTitle}>What Is the Cheapest Hotel Near Tokyo Disneyland?</h2>
          <p className={styles.bodyText}>
            The resort publishes no single room rate, so compare three options on your dates. It calls Tokyo
            Disney Celebration Hotel its Value type Disney Hotel, &quot;a simple resort stay at an affordable
            price&quot;, about 20 minutes from the parks by free shuttle, and it still gets Happy Entry at
            Disneyland. The 4 Partner Hotels in Shin-Urayasu run a free shuttle of about 15 minutes, with no
            reservation needed, and bags can be sent from JR Maihama for ¥800 an item. A Tokyo Station hotel
            works too, if the rest of your trip is in the city.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={tokyoDisneyCelebrationHotelKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Celebration Hotel →
            </KlookLink>
            <KlookLink href={tokyoDisneyStayAreas[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Urayasu / Shin-Urayasu hotels →
            </KlookLink>
          </div>
          <Stay22Map address="Shin-Urayasu, Urayasu, Japan" label="Shin-Urayasu" />
        </section>

        {/* Tokyo Station */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>From central Tokyo</span>
          <h2 className={styles.sectionTitle}>Can I Stay in the Tokyo Station Area and Go to Disney?</h2>
          <p className={styles.bodyText}>
            Yes. The JR Keiyo Line runs from Tokyo Station to Maihama in about 15 minutes with no change, and
            Tokyo Disneyland is about 5 minutes on foot from Maihama. For DisneySea, walk about 2 minutes to
            Resort Gateway Station and ride the Disney Resort Line about 9 minutes. The trade-off is the ride
            back after the night show, and no Happy Entry. Source:
            https://www.tokyodisneyresort.jp/en/tdr/access/railway.html.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={tokyoStayAreas[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo Station hotels →
            </KlookLink>
          </div>
          <Stay22Map address="Tokyo Station, Tokyo, Japan" label="Tokyo Station" />
        </section>

        {/* Booking */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>How Far Ahead Should You Book a Tokyo Disney Hotel?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Book a Disney Hotel the day your date opens, four months ahead at 11:00 Japan time, and the park
            ticket when it opens two months ahead. The room comes first.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["What", "When it opens", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={small}>
            <strong>Last checked: {CHECKED_ISO}</strong> (hotel rows) and {TICKET_DATE} (ticket row) · Sources:
            https://www.tokyodisneyresort.jp/en/hotel/topics/info/operation/reservation.html,
            https://www.tokyodisneyresort.jp/en/hotel/topics/info/happy_entry.html,
            https://www.tokyodisneyresort.jp/en/ticket/index.html.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Cancellation terms depend on where you book, so read the terms shown for your room on Klook before
            you pay.
          </p>
          <div className={styles.pickCtaRow} style={ctaRow}>
            <KlookLink href={tokyoDisneyResortHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check your dates on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Airport */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>From the airport</span>
          <h2 className={styles.sectionTitle}>How Do I Get From the Airport to a Tokyo Disney Hotel?</h2>
          <p className={styles.bodyText}>
            By Airport Limousine Bus, or by train to Maihama. From Haneda the bus is ¥1,300 (child ¥650) and
            from Narita ¥2,900 (child ¥1,450), and both stop at the 11 hotels in the table above; the resort
            gives about 65 to 90 minutes from Narita by bus.
            By train, the resort gives about 80 minutes from Narita and about 50 minutes from Haneda to
            Maihama, changing at Tokyo Station. Partner Hotel guests can send bags from the counter in front of
            JR Maihama Station for ¥800 an item. See the{" "}
            <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport transfer guide</Link> for every
            train from Narita to Tokyo and Haneda to Tokyo.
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
          heading="Tokyo Disney Hotels on Klook"
          intro="The six hotels in the table. Open one for the current price and room types on your dates."
          tours={[
            tokyoDisneylandHotelKlook,
            tokyoDisneySeaMiraCostaKlook,
            disneyAmbassadorHotelKlook,
            tokyoDisneyCelebrationHotelKlook,
            hiltonTokyoBayKlook,
            sheratonGrandeTokyoBayKlook,
          ]}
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
            <h2 className={styles.ctaBannerTitle}>Book the room before the ticket</h2>
            <p className={styles.ctaBannerDesc}>
              Disney Hotel rooms open four months ahead, park tickets two. Check your dates first.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={tokyoDisneyResortHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Disney-Area Hotels →
              </KlookLink>
              <KlookLink href={tokyoDisneylandHotelKlook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Tokyo Disneyland Hotel →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
