import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import KlookDeals from "../../../components/KlookDeals";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { priceById, checkedLabel, PRICES } from "../../../lib/attraction-prices";
import {
  dotonboriCityCruise,
  jrHarukaUrl,
  kobeFerrisKitanoArimaRokkoDayTour,
  kuromonMarketFoodTour,
  kyotoNaraKiyomizuTour,
  nankaiRapitUrl,
  osakaAmazingPass,
  osakaAmazingPassKaiyukanCombo,
  osakaAquariumKaiyukanTicket,
  osakaCastleTicket,
  osakaThreeDayStayAreas,
  osakaThreeDayTripPrep,
  osakaWalkingFoodTour,
  usjExpressPassUrl,
  usjStudioPassUrl,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Three days in Osaka, added 10 Nov 2026.
 *
 * How it differs from its neighbours:
 *  - osaka-2-day-itinerary is two days with no USJ day and no day trip;
 *  - osaka-kyoto-3-day-itinerary splits three days across two cities;
 *  - this page keeps all three days in Osaka, puts Universal Studios Japan in the
 *    middle, and makes Day 3 a choice between the bay, Nara and Kobe.
 *
 * Sources and dates:
 *  - Osaka Amazing Pass ¥3,500 / ¥5,000, sales period and the 3:00–2:59 pass day,
 *    read on osaka-amazing-pass.com/en/info.html on 10 Nov 2026;
 *  - the castle, garden, cruise, Kaiyukan, Umeda deck and Enjoy Eco Card figures
 *    carry the dates on which the site's own guides read them off the operators;
 *  - Todai-ji from lib/attraction-prices.ts; Kintetsu, Hanshin and the Nara and
 *    Kobe journey times from the Nara and Kobe day-trip guides, with their dates.
 * USJ is date-tiered, so no gate price is printed. No Klook price appears.
 */

const PASS_ISO = "2026-11-10";
const PASS_CHECKED = checkedLabel(PASS_ISO);
const PASS_1_DAY = PRICES.osakaAmazingPass.adult; // ¥3,500, re-read 10 Nov 2026
const PASS_2_DAY = "¥5,000";

const CASTLE_CHECKED = checkedLabel("2026-10-23");
const KAIYUKAN_CHECKED = checkedLabel("2026-10-22");
const OSAKA_OWN = checkedLabel("2026-10-27");
const TODAIJI_CHECKED = checkedLabel(PRICES.todaiji.checked);
// Kintetsu route search (eki.kintetsu.co.jp), weekday 24 Dec 2026: Osaka-Namba → Kintetsu-Nara
// Rapid Express 37–38 min (re-read for nara-day-trip R06; the old 34-min figure was visitnara's).
const NARA_TIMES = checkedLabel("2026-12-24");
const KINTETSU_FARES = checkedLabel("2026-11-04");
const RAPIT_CHECKED = checkedLabel("2026-10-26");

/** Official adult price, from data/attraction-prices.json (osakaCastle). */
const CASTLE_ADULT = priceById("osakaCastle").adult;
const GARDEN_ADULT = "¥300";
const CRUISE_ADULT = "¥2,000";
/** Official adult price, from data/attraction-prices.json (umedaSky). */
const UMEDA_ADULT = priceById("umedaSky").adult;
const ECO_WEEKDAY = "¥820";
const ECO_WEEKEND = "¥620";
const TODAIJI_ADULT = PRICES.todaiji.adult;
const KINTETSU_NARA = "¥680";
const HANSHIN_KOBE = "¥600";

const ROUTE = "/guides/attractions/osaka-3-day-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

type Stop = {
  time: string;
  place: string;
  /** Planning allowance, not an operator figure. */
  allow: string;
  getting: string;
  booking: string;
};

const day1: Stop[] = [
  {
    time: "9:00, at opening",
    place: "Osaka Castle main tower, then the Nishinomaru Garden",
    allow: "1.5–2 hours",
    getting: "Osaka Metro to Tanimachi 4-chome, or JR Osakajokoen — about 15–20 minutes on foot to the tower",
    booking: "No slot. Free on the Amazing Pass",
  },
  {
    time: "Lunch",
    place: "Kuromon Ichiba Market, Nipponbashi",
    allow: "1–1.5 hours",
    getting: "Tanimachi Line or Sakaisuji Line to Nipponbashi",
    booking: "Only for a guided food walk",
  },
  {
    time: "Afternoon",
    place: "Shinsaibashi-suji arcade, then the Tombori River Cruise",
    allow: "1.5 hours, plus about 40 minutes for the boat",
    getting: "On foot from Kuromon, under cover most of the way",
    booking: "Timed boat ticket; on the pass, exchange it at the desk during the day for an evening slot",
  },
  {
    time: "Early evening",
    place: "Dotonbori, the Glico sign and Hozenji Yokocho",
    allow: "2 hours",
    getting: "On foot from the pier",
    booking: "No",
  },
  {
    time: "Evening",
    place: "Shinsekai and Tsutenkaku for kushikatsu",
    allow: "2 hours",
    getting: "Midosuji Line from Namba to Dobutsuen-mae (on the pass)",
    booking: "No",
  },
];

const day2: Stop[] = [
  {
    time: "Before opening",
    place: "Universal Studios Japan",
    allow: "The whole day",
    getting: "JR from Osaka Station on the Yumesaki Line, usually with a change at Nishikujo — about 20 minutes on the Osaka Convention & Tourism Bureau's figure",
    booking: "Yes — a date-specified Studio Pass, sold online",
  },
  {
    time: "On arrival in the park",
    place: "Super Nintendo World area timed entry",
    allow: "Depends on the time you are given",
    getting: "Through the park's own app, on the day",
    booking: "Free in the park's app on the day",
  },
  {
    time: "Evening",
    place: "Back to your base for dinner — Dotonbori from Namba, or the Umeda food halls",
    allow: "2 hours",
    getting: "JR back to Osaka Station; the Midosuji Line on to Namba",
    booking: "No",
  },
];

const day3Bay: Stop[] = [
  {
    time: "From opening",
    place: "Osaka Aquarium Kaiyukan, Tempozan",
    allow: "2–2.5 hours in one visit",
    getting: "Osaka Metro Chuo Line to Osakako, about 5 minutes on foot",
    booking: "Yes in practice — a 15-minute entry slot; not on the Amazing Pass",
  },
  {
    time: "Lunch",
    place: "Tempozan Marketplace and the Giant Ferris Wheel",
    allow: "1–1.5 hours",
    getting: "Next door to the aquarium",
    booking: "No",
  },
  {
    time: "Afternoon to evening",
    place: "Umeda Sky Building, Kuchu Teien Observatory, then Umeda",
    allow: "1–1.5 hours on the deck",
    getting: "Chuo Line to Hommachi, Midosuji Line to Umeda, about 7 minutes on foot",
    booking: "No — the counter sells same-day tickets until 22:00",
  },
];

const day3Nara: Stop[] = [
  {
    time: "Morning",
    place: "Kintetsu Rapid Express, Osaka-Namba → Kintetsu-Nara",
    allow: "37–38 minutes",
    getting: `${KINTETSU_NARA} adult, no reserved seat`,
    booking: "No",
  },
  {
    time: "Late morning",
    place: "Nara Park and the deer, then Todai-ji's Great Buddha Hall",
    allow: "2–3 hours",
    getting: "On foot from Kintetsu-Nara",
    booking: `No — ${TODAIJI_ADULT} at the gate; the park is free`,
  },
  {
    time: "Afternoon",
    place: "Kasuga Taisha and Naramachi, then the train back",
    allow: "2 hours",
    getting: "On foot, then Kintetsu back to Namba",
    booking: "No",
  },
];

const priceRows = [
  {
    item: "Osaka Amazing Pass",
    price: `${PASS_1_DAY} 1 day, ${PASS_2_DAY} 2 consecutive days (one price for all ages)`,
    note: "A pass day runs 3:00 to 2:59; each facility once. On sale 25 March 2026 – 31 March 2027. Not USJ, not the Kaiyukan",
    source: `osaka-amazing-pass.com/en, ${PASS_CHECKED}`,
  },
  {
    item: "Osaka Castle main tower (Day 1)",
    price: `${CASTLE_ADULT} adult, ¥600 university and high-school students with ID, free below that`,
    note: "9:00–18:00, last admission 17:30; free on the pass",
    source: `osakacastle.net, ${CASTLE_CHECKED}`,
  },
  {
    item: "Nishinomaru Garden (Day 1)",
    price: `${GARDEN_ADULT} (¥350 in cherry-blossom season)`,
    note: "Closed Mondays; free on the pass",
    source: `Osaka Amazing Pass facility list, ${CASTLE_CHECKED}`,
  },
  {
    item: "Tombori River Cruise (Day 1)",
    price: `${CRUISE_ADULT} adult, ¥500 elementary-school child`,
    note: "About 20 minutes; departures 11:00–21:00; free on the pass",
    source: `Osaka's official tourism site and the pass facility list, ${CASTLE_CHECKED}`,
  },
  {
    item: "Universal Studios Japan 1-Day Studio Pass (Day 2)",
    price: "Changes by date — check the official date-by-date price",
    note: "Online only; Super Nintendo World area timed entry through the park's app",
    source: "usj.co.jp (date-tiered, so no single figure)",
  },
  {
    item: "Osaka Aquarium Kaiyukan (Day 3, bay option)",
    price: "¥2,700–3,200 adult by date, ¥700–800 aged 3 and over",
    note: "15-minute slots, e-tickets from about 30 days ahead, no re-entry since 15 June 2026",
    source: `kaiyukan.com, ${KAIYUKAN_CHECKED}`,
  },
  {
    item: "Umeda Sky Building, Kuchu Teien (Day 3, bay option)",
    price: `${UMEDA_ADULT} adult, ¥500 aged 4–12`,
    note: "9:30–22:30, last admission 22:00",
    source: `skybldg.co.jp, ${OSAKA_OWN}`,
  },
  {
    item: "Enjoy Eco Card (Day 3 transport)",
    price: `${ECO_WEEKDAY} weekday, ${ECO_WEEKEND} weekend or holiday, ¥310 child`,
    note: "Unlimited Osaka Metro and city buses for one day, no admissions",
    source: `subway.osakametro.co.jp, ${OSAKA_OWN}`,
  },
  {
    item: "Todai-ji Great Buddha Hall (Day 3, Nara option)",
    price: `${TODAIJI_ADULT} adult, ${PRICES.todaiji.child} ages 6–12`,
    note: "Nara Park and the deer are free",
    source: `todaiji.or.jp, ${TODAIJI_CHECKED}`,
  },
  {
    item: "Kintetsu Osaka-Namba → Kintetsu-Nara",
    price: `${KINTETSU_NARA} adult, one way`,
    note: `37–38 minutes on the Kintetsu Rapid Express (Kintetsu's timetable, ${NARA_TIMES})`,
    source: `kintetsu.co.jp, ${KINTETSU_FARES}`,
  },
  {
    item: "Hanshin Osaka-Namba → Kobe-Sannomiya (Kobe option)",
    price: `${HANSHIN_KOBE} adult, ¥300 child, one way`,
    note: "Direct on the Hanshin Namba Line through service; Umeda → Sannomiya is about 30 minutes by JR, Hankyu or Hanshin (VISIT KOBE)",
    source: `hanshin.co.jp and feel-kobe.jp, ${OSAKA_OWN}`,
  },
];

const passRows = [
  {
    day: "Day 1 — castle, Kuromon, Dotonbori, Shinsekai",
    paid: `Castle ${CASTLE_ADULT} + garden ${GARDEN_ADULT} + cruise ${CRUISE_ADULT} = ¥3,500, plus 3–4 subway rides`,
    pass: "Yes — 1-day pass",
    why: "Three paid stops on the pass equal its price before the rides are counted",
  },
  {
    day: "Day 2 — Universal Studios Japan",
    paid: "Studio Pass (date-tiered) and the JR ride",
    pass: "No",
    why: "The park is not on the pass, and JR is not one of its lines",
  },
  {
    day: "Day 3 — Kaiyukan and Umeda",
    paid: `Kaiyukan ¥2,700–3,200 + Umeda deck ${UMEDA_ADULT}`,
    pass: "Usually no",
    why: `The Kaiyukan is not on the pass and the Umeda deck is free only before 15:00. An ${ECO_WEEKDAY} Enjoy Eco Card covers the subway`,
  },
  {
    day: "Day 3 — Nara",
    paid: `Kintetsu ${KINTETSU_NARA} each way + Todai-ji ${TODAIJI_ADULT}`,
    pass: "No",
    why: "The pass ends at the Osaka city limits",
  },
  {
    day: "Day 3 — Kobe",
    paid: `Hanshin ${HANSHIN_KOBE} each way from Namba + Kobe admissions`,
    pass: "No",
    why: "Kobe is outside the pass area",
  },
];

const stayRows = [
  {
    area: "Namba",
    good: "Dotonbori and Kuromon on foot; Kintetsu to Nara and Hanshin to Kobe from Osaka-Namba; Nankai Rapi:t to Kansai Airport",
    catch: "Loud late at night; the USJ day starts with the Midosuji Line up to Umeda and then JR",
    pick: "The default for three days, especially if Day 3 is Nara",
  },
  {
    area: "Umeda / Osaka Station",
    good: "JR to Universal City starts here; JR, Hankyu and Hanshin to Kobe; Shin-Osaka two stops up the Midosuji Line",
    catch: "About 20 minutes of Midosuji Line from the Day 1 evening in Minami",
    pick: "Arriving or leaving by shinkansen, or Day 3 is Kobe",
  },
  {
    area: "Universal City (USJ)",
    good: "Walk to the park gates before opening",
    catch: "JR Yumesaki Line only — no Osaka Metro station, so Day 1 and Day 3 both start with a change",
    pick: "Only if the park is the main reason for the trip",
  },
];

const faqItems = [
  {
    q: "Is 3 days in Osaka enough?",
    a: `Yes, for the city plus one of Universal Studios Japan or a day trip, and just about for both. Day 1 covers the castle and Minami, Day 2 is the park, and Day 3 is either the Kaiyukan and Umeda or a day in Nara or Kobe. What three days does not hold is USJ, the bay and a day trip all together — pick two of the three. For two days, see the Osaka 2 day itinerary; for a trip that also takes in Kyoto, see the Osaka Kyoto 3 day itinerary.`,
  },
  {
    q: "Which day should I use the Osaka Amazing Pass?",
    a: `Day 1. The 1-day pass is ${PASS_1_DAY} (${PASS_2_DAY} for two consecutive days), read on osaka-amazing-pass.com on ${PASS_CHECKED}. Day 1's castle tower (${CASTLE_ADULT}), Nishinomaru Garden (${GARDEN_ADULT}) and Tombori cruise (${CRUISE_ADULT}) add up to ¥3,500, so the subway rides are the saving. Do not use it on the USJ day: the park is not on the pass and the JR ride there is not covered. On Day 3 the Kaiyukan is not a pass facility either, and Nara and Kobe are outside the pass area.`,
  },
  {
    q: "Should I go to Nara or Kobe on day 3?",
    a: `Nara if you want the classic sights: the Kintetsu Rapid Express from Osaka-Namba takes 37–38 minutes for ${KINTETSU_NARA}, the deer park is free, and Todai-ji's Great Buddha Hall is ${TODAIJI_ADULT}. Kobe if you want the harbour, the Kitano streets and a Kobe beef meal: about 30 minutes from Umeda, or ${HANSHIN_KOBE} direct from Namba on the Hanshin line. Neither needs a booking unless you want a guided day or a reserved Kobe beef table.`,
  },
  {
    q: "Where should I stay for 3 days in Osaka?",
    a: "Namba for most trips. Dotonbori is on foot for the Day 1 evening, and Kintetsu to Nara, Hanshin to Kobe and the Nankai train to Kansai Airport all leave from Osaka-Namba. Pick Umeda if you arrive by shinkansen or Day 3 is Kobe. Stay at Universal City only if the park is the main reason for the trip, because it is on the JR Yumesaki Line and has no subway station.",
  },
  {
    q: "What should I book before going to Osaka for 3 days?",
    a: "The USJ Studio Pass first: it is date-specified and sold online, and the Express Passes are limited per day. Then the Kaiyukan if Day 3 is the bay: entry is a 15-minute slot, e-tickets go on sale about 30 days ahead, and the counter sells same-day only. The Amazing Pass, the castle, Dotonbori, Kuromon, Nara and Kobe need no advance booking. Check the cancellation policy on the listing for your date before you buy the USJ and Kaiyukan tickets.",
  },
  {
    q: "How much does a 3 day Osaka itinerary cost in admissions?",
    a: `Day 1 is ¥3,500 of admissions, or just the ${PASS_1_DAY} pass. Day 2 is the Studio Pass, whose price changes by date on the park's official site. Day 3 is ¥2,700–3,200 for the Kaiyukan plus ${UMEDA_ADULT} for the Umeda deck, or about ${TODAIJI_ADULT} for Todai-ji plus ${KINTETSU_NARA} each way on Kintetsu for Nara. Sources and check dates are in the price table on this page.`,
  },
  {
    q: "Does this itinerary work with kids or in the rain?",
    a: "Yes. With children, USJ and the Kaiyukan are the two strongest days, and Kaiyukan is ¥700–800 from age 3. In rain, the Shinsaibashi arcade and Kuromon Market are covered, and the castle tower and the Kaiyukan are indoors. Rain mainly affects the open-top Tombori boat and Nara Park, so swap Day 3 to the bay if the forecast is wet.",
  },
];

const TITLE = "Osaka 3 Day Itinerary (2026): Day by Day, and What to Book";
const DESCRIPTION =
  "Osaka 3 day itinerary: the castle and Dotonbori, then USJ, then the Kaiyukan, Nara or Kobe. 3 days in Osaka with the Amazing Pass day, costs and hotels.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

function StopTable({ rows }: { rows: Stop[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {["Time", "Where", "Time to allow", "Getting there", "Booking needed?"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.place}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.getting}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/osaka-2-day-itinerary", title: "Osaka 2 Day Itinerary (2026): Day by Day, and What to Book" },
  { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "Osaka Kyoto 3 Day Itinerary (2026): Day by Day & Bookings" },
  { href: "/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass 2026: Price, Free Attractions & Is It Worth It?" },
  { href: "/guides/attractions/usj-tickets-express-pass", title: "USJ Express Pass 2026: Types, Prices & Which to Buy" },
  { href: "/guides/attractions/usj-hotels", title: "USJ Hotels Osaka: 7 Official Universal Studios Japan Hotels" },
  { href: "/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "Osaka Aquarium Kaiyukan Tickets" },
  { href: "/guides/attractions/osaka-castle-tickets", title: "Osaka Castle Tickets" },
  { href: "/guides/attractions/nara-day-trip", title: "Nara Day Trip from Kyoto or Osaka: Route, Times & Costs 2026" },
  { href: "/guides/attractions/kobe-day-trip-from-osaka", title: "Kobe Day Trip from Osaka (2026)" },
  { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "Kyoto and Nara Day Tour from Osaka" },
  { href: "/guides/attractions/where-to-stay-in-osaka", title: "Where to Stay in Osaka 2026: Namba vs Umeda vs Shin-Osaka" },
  { href: "/guides/attractions/things-to-do-osaka", title: "Things to Do in Osaka (2026)" },
  { href: "/guides/attractions/osaka-go-kart", title: "Osaka Go Kart 2026: 4 Companies, Price, License & Route" },
  { href: "/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA vs Nankai Rapi:t: Kansai Airport to Osaka" },
  { href: "/guides/attractions", title: "More Things to Do in Japan →" },
];

export default function Osaka3DayItineraryPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Osaka 3 Day Itinerary", item: URL },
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
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>Osaka 3 Day Itinerary</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Osaka 3 Day Itinerary (2026): <br />Minami, USJ and a Day Trip
          </h1>
          <p className={styles.heroSubtitle}>
            One pass day, one park day and one choice for the last day — with a table for each, the
            official prices and the bookings that have a date on them.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices, dated", "A table for each day"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Day 1 (pass day)</p>
                <p className={styles.verdictStatValue}>Castle, Kuromon, Dotonbori, Shinsekai</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 2</p>
                <p className={styles.verdictStatValue}>Universal Studios Japan</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 3</p>
                <p className={styles.verdictStatValue}>Kaiyukan + Umeda, or Nara, or Kobe</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              For an <strong>Osaka 3 day itinerary</strong>, spend <strong>Day 1</strong> on Osaka Castle
              and Minami (Kuromon Market, the Tombori cruise, Dotonbori, Shinsekai and Tsutenkaku),{" "}
              <strong>Day 2</strong> at <strong>Universal Studios Japan</strong>, and <strong>Day 3</strong>{" "}
              at the Kaiyukan and Umeda — or on a day trip to <strong>Nara</strong> or{" "}
              <strong>Kobe</strong>. Use the{" "}
              <Link href="/guides/attractions/osaka-attractions-pass"><strong>Osaka Amazing Pass</strong></Link> ({PASS_1_DAY} for 1 day,
              official price checked {PASS_CHECKED}) on Day 1 only, when three paid stops are on it; do not
              use it on the USJ day. Stay in <strong>Namba</strong> or <strong>Umeda</strong>. Book the USJ
              ticket first and the Kaiyukan slot second; nothing else needs booking ahead.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Only two days? See the{" "}
              <Link href="/guides/attractions/osaka-2-day-itinerary">Osaka 2 day itinerary</Link>; only one, the{" "}
              <Link href="/guides/attractions/osaka-1-day-itinerary">Osaka 1 day itinerary</Link>. Want Kyoto
              in the same three days? See the{" "}
              <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary">Osaka Kyoto 3 day itinerary</Link>.
              Five days with Nara or Himeji and Kobe? See the <Link href="/guides/attractions/kansai-5-day-itinerary">Kansai 5 day itinerary</Link>.
              Still choosing a base? See{" "}
              <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link>: Namba for Day 1 in Minami, Universal City
              for the USJ day.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Osaka Amazing Pass for Day 1 →
              </KlookLink>
              <KlookLink href={osakaThreeDayStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Hotels in Namba →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>How Should I Spend 3 Days in Osaka?</h2>
          <p className={styles.bodyText}>
            The simplest Osaka itinerary for 3 days gives each day one area. Minami (Namba, Dotonbori, Kuromon) and the castle sit close together
            on the subway, Universal Studios Japan is a separate JR ride and takes a whole day, and the bay,
            Nara and Kobe are each a day of their own. Mixing them costs you cross-city rides.
          </p>
          <p className={styles.bodyText}>
            The order matters for two reasons. Day 1 is the day the Amazing Pass pays for itself, so it
            should be a day full of pass facilities — the timed 1-day route in our{" "}
            <Link href="/guides/attractions/osaka-attractions-pass">Osaka Amazing Pass itinerary</Link> adds up to
            ¥7,520 of admissions and rides for the ¥3,500 pass. And USJ goes in the middle so that Day 3 can be
            switched — to the bay if it rains, to Nara or Kobe if it is fine.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 1</span>
          <h2 className={styles.sectionTitle}>Day 1 — Osaka Castle, Kuromon Market and Dotonbori</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The pass day. Start at the castle at opening, walk the covered arcades south, take the Tombori
            boat, and finish in Dotonbori and Shinsekai after dark.
          </p>
          <StopTable rows={day1} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>What to book for Day 1:</strong> the Amazing Pass, if you are using it. The castle
            ticket and the cruise are only worth buying separately if you are not on the pass. The keep&apos;s
            entrance fee, hours and year-end closure are under{" "}
            <Link href="/guides/attractions/osaka-castle-tickets">Osaka Castle tickets</Link>{" "}
            and the cruise is in the <Link href="/guides/attractions/dotonbori-river-cruise">Dotonbori river cruise guide</Link>.
            Kuromon&apos;s shops mostly close by 18:00, so eat there at lunch; the shop hours and guided walks are in
            our <Link href="/guides/attractions/osaka-kuromon-market-tour">Kuromon Market food tour</Link> guide.
            Drivers with a 1949 Geneva International Driving Permit can add an{" "}
            <Link href="/guides/attractions/osaka-go-kart">Osaka go kart</Link> tour after dark: about an hour
            past the Dotonbori signs and through Namba, from ¥7,000 per person. From November to January
            the other after-dark choice is teamLab&apos;s outdoor night exhibition at Nagai, straight down the
            Midosuji Line from Namba and open 18:00–21:30 to 31 January 2027 (¥1,800 for an adult): see{" "}
            <Link href="/guides/attractions/teamlab-botanical-garden-osaka-tickets">teamLab Botanical Garden Osaka tickets</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka Amazing Pass →
            </KlookLink>
            <KlookLink href={osakaCastleTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka Castle ticket →
            </KlookLink>
            <KlookLink href={dotonboriCityCruise.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Dotonbori cruise →
            </KlookLink>
            <KlookLink href={kuromonMarketFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kuromon Market food walk →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 2</span>
          <h2 className={styles.sectionTitle}>Day 2 — Universal Studios Japan</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            A full day in the park. Get there before opening, sort out Super Nintendo World entry in the
            park&apos;s app as soon as you are inside, and come back to your base for dinner.
          </p>
          <StopTable rows={day2} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>What to book for Day 2:</strong> the Studio Pass, which is date-specified and sold
            online. The price changes by date, so check the official date-by-date price for your day. An
            Express Pass is optional and limited per day; it does not include park admission. The full
            breakdown is in the{" "}
            <Link href="/guides/attractions/usj-tickets-express-pass">Universal Studios Japan Express Pass guide</Link>.
            To sleep by the gates the night before, our{" "}
            <Link href="/guides/attractions/usj-hotels">USJ hotels guide</Link> compares the official hotels. The
            closest of the{" "}
            <Link href="/guides/attractions/usj-hotels#official-hotels">hotels near Universal Studios Japan</Link> is The
            Park Front Hotel, right outside the main gate.
          </p>
          {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
          <KlookDeals ids={["usj-b1g1"]} />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={usjStudioPassUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              USJ Studio Pass on Klook →
            </KlookLink>
            <KlookLink href={usjExpressPassUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              USJ Express Pass on Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Book these with your USJ ticket"
          heading="Book These on the Same Day as Your USJ Ticket"
          intro="The pass for Day 1, the hotel, a Day 3 tour, the airport train and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={osakaThreeDayTripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 3</span>
          <h2 className={styles.sectionTitle}>Day 3 — the Kaiyukan and Umeda, or a Day Trip</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Option A: the bay and Umeda.</strong> The better choice in rain or with children. The
            Kaiyukan has no re-entry, so have lunch at Tempozan after the visit; the price by date and the
            quieter entry times are in our{" "}
            <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets">Kaiyukan tickets</Link> guide.
            For the deck at the end
            of the day, the{" "}
            <Link href="/guides/attractions/umeda-sky-building-tickets">Umeda Sky Building tickets guide</Link>{" "}
            lists the sunset time by month and the 15:00 pass cut-off.
          </p>
          <StopTable rows={day3Bay} />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaAquariumKaiyukanTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kaiyukan ticket →
            </KlookLink>
            <KlookLink href={osakaWalkingFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka walking &amp; food tour →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem", marginBottom: "1rem" }}>
            <strong>Option B: Nara.</strong> The classic day trip, with no booking needed. For an English-speaking
            guide at Todai-ji and Kasuga Taisha, compare the afternoon coaches from Osaka in the{" "}
            <Link href="/guides/attractions/nara-deer-park-tour">Nara deer park tour</Link> guide.
          </p>
          <StopTable rows={day3Nara} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Option C: Kobe.</strong> About 30 minutes from Umeda by JR, Hankyu or Hanshin, or{" "}
            {HANSHIN_KOBE} direct from Namba on the Hanshin line. The day covers the harbour, the Kitano
            streets and a Kobe beef meal; see the{" "}
            <Link href="/guides/attractions/kobe-day-trip-from-osaka">Kobe day trip guide</Link>. For a
            hot-spring day instead, Arima Onsen is about 30 minutes by coach from Sannomiya; the{" "}
            <Link href="/guides/attractions/arima-onsen-day-trip">Arima Onsen day trip guide</Link> has the
            access from Osaka and the Kin no Yu and Gin no Yu prices.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Further afield: Hiroshima.</strong> From Shin-Osaka the fastest Sanyo Shinkansen
            reaches Hiroshima in about 1 hour 20 minutes with no change, so the Peace Memorial Park
            works as a long Day 3 rather than an overnight trip. The fares, the trains a JR Pass
            covers and the JR West pass that fits this trip are in the{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen">Osaka to Hiroshima Shinkansen guide</Link>.
            Northwards, the sandbar and the Ine boathouses on the Sea of Japan are a 9 to 11-hour coach day,
            and some tours leave from Osaka; the{" "}
            <Link href="/guides/attractions/amanohashidate-ine-day-trip">Amanohashidate day trip</Link> guide
            compares the tour with the train from Osaka.
            Southwards, Mt. Koya is a Nankai train and cable car ride from Namba; the{" "}
            <Link href="/guides/transport/koyasan-world-heritage-ticket">Koyasan World Heritage Ticket</Link>{" "}
            guide has the ¥3,980 round trip with two days of Koyasan buses, and when it beats single fares.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoNaraKiyomizuTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto &amp; Nara day tour from Osaka →
            </KlookLink>
            <KlookLink href={kobeFerrisKitanoArimaRokkoDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kobe day tour from Osaka →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            The &ldquo;time to allow&rdquo; column in every day table is a planning allowance, not an
            operator figure. Prices and hours are in the dated table below.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Nara or Kobe</span>
          <h2 className={styles.sectionTitle}>Should I Go to Nara or Kobe on Day 3?</h2>
          <p className={styles.bodyText}>
            Nara for temples and the deer; Kobe for the harbour, the old foreign quarter and a Kobe beef
            meal. Nara is 37–38 minutes from Osaka-Namba on the Kintetsu Rapid Express for {KINTETSU_NARA}
            (Kintetsu&apos;s timetable, read 24 Dec 2026), and the only
            admission on a standard visit is Todai-ji at {TODAIJI_ADULT}. Kobe is about 30 minutes from
            Umeda. Whether the{" "}
            <Link href="/guides/transport/kintetsu-rail-pass">Kintetsu Rail Pass</Link> beats two singles to Nara
            depends on adding a second journey, such as Kyoto, the same day. A JR Pass does not cover Kintetsu at all,
            so the{" "}
            <Link href="/guides/transport/kintetsu-rail-pass#jr-pass">Kintetsu Rail Pass or the JR Nara Line</Link> is
            the choice to make for this day. If you would rather add Kyoto as well, a guided Kyoto and Nara day from Osaka covers
            both — see the{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka">Kyoto and Nara day tour guide</Link>{" "}
            and the <Link href="/guides/attractions/nara-day-trip">Osaka to Nara day trip</Link> guide, with Kintetsu and JR side by side and timed half-day and full-day plans from Namba.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Costs</span>
          <h2 className={styles.sectionTitle}>How Much Do 3 Days in Osaka Cost in Tickets?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Official prices only, each with its source and the date it was checked.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Official price", "Notes", "Source & date checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Subject to change — confirm at booking. Klook prices change by date and are not listed here, so
            open a listing for the figure on yours. More figures are in the{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              Japan attraction ticket prices table
            </Link>.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The pass</span>
          <h2 className={styles.sectionTitle}>Which Day Should I Use the Osaka Amazing Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Day 1 only, on the 1-day pass. The 2-day pass ({PASS_2_DAY}) has to be two consecutive days,
            and with USJ on Day 2 the second day would be wasted. Day 3 runs on the{" "}
            <Link href="/guides/transport/osaka-metro-pass">Osaka Metro pass</Link> (the ¥820 weekday / ¥620 weekend
            Enjoy Eco Card) instead; our{" "}
            <Link href="/guides/transport/osaka-metro-pass">Osaka Metro day pass</Link> guide shows how many rides it
            takes to pay off.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Day", "Paid stops (official prices)", "Use the pass?", "Why"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.day}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.paid}</td>
                      <td style={{ fontSize: "0.88rem" }}><strong>{row.pass}</strong></td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Pass price from osaka-amazing-pass.com, checked {PASS_CHECKED}. If you do want the pass and
            the Kaiyukan in one checkout, Klook sells a combo. The full break-even, with the 41 free attractions and a
            Kita and a Minami day priced stop by stop, is in the{" "}
            <Link href="/guides/attractions/osaka-attractions-pass">is the Osaka Amazing Pass worth it</Link> guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the Amazing Pass →
            </KlookLink>
            <KlookLink href={osakaAmazingPassKaiyukanCombo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Amazing Pass + Kaiyukan combo →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Where to stay</span>
          <h2 className={styles.sectionTitle}>Where Should I Stay for 3 Days in Osaka?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Namba for most trips, Umeda for shinkansen arrivals, Universal City only for a park-first trip.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Area", "What is close", "The catch", "When to pick it"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stayRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider}>{row.area}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.good}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.catch}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.pick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Room rates change by hotel and date, so none are listed. The{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={{ color: "var(--text)", fontWeight: 600 }}>
              where to stay in Osaka guide
            </Link>{" "}
            compares more areas.
          </p>
        </section>

        <KlookStayAreas
          heading="Hotel Searches for the Three Areas"
          intro="Availability and price are per date, so each area links to Klook's hotel search for it."
          areas={osakaThreeDayStayAreas}
          mapPlace="namba"
        />

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>What Should I Book Before I Go?</h2>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>First — the USJ Studio Pass</p>
              <p className={styles.whoForDesc}>Date-specified and sold online. Express Passes are limited per day, so busy dates go first.</p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>About 30 days ahead — the Kaiyukan</p>
              <p className={styles.whoForDesc}>E-tickets open about 30 days before your date, entry is a 15-minute slot, and the counter sells same-day only.</p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>Any time — the Amazing Pass</p>
              <p className={styles.whoForDesc}>Not date-specified: activate it on the day, within three months of purchase and by 31 March 2027.</p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>No booking — the rest</p>
              <p className={styles.whoForDesc}>The castle, Kuromon, Dotonbori, Shinsekai, the Umeda deck, Nara and Kobe are all walk-up.</p>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Before buying the USJ and Kaiyukan tickets, check the cancellation policy on the listing for your
            date — they are the two tickets with a date fixed in them.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do I Get From Kansai Airport to My Hotel?</h2>
          <p className={styles.bodyText}>
            To Namba, take the Nankai Rapi:t: a minimum of 34 minutes with no transfer, and a ¥700
            limited express ticket on top of the fare (Nankai, checked {RAPIT_CHECKED}). To Tennoji, Osaka
            or Shin-Osaka, take the JR HARUKA; the discounted one-way for foreign visitors is ¥1,600 to
            Tennoji and ¥1,900 to Osaka or Shin-Osaka from 1 November 2026 (JR West, checked {OSAKA_OWN}).
            Neither is on the Amazing Pass. See{" "}
            <Link href="/guides/transport/haruka-vs-nankai-rapit">HARUKA vs Nankai Rapi:t</Link>. If Day 3
            is Kobe or Himeji by JR, a JR West{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link> covers the HARUKA and
            those JR hops on the same days. For the bus, the cheaper JR rapid and Itami arrivals, see the{" "}
            <Link href="/guides/transport/osaka-airport-transfer">Osaka airport transfer</Link> comparison;
            which of those stations to pick a hotel near is in{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link>. Travelling as
            three or four with bags? The{" "}
            <Link href="/guides/transport/osaka-airport-transfer#door-to-door">Osaka airport transfer by private car, taxi or shuttle</Link>{" "}
            table sets a car priced per vehicle against the metered taxi (about ¥23,320 to Namba with tolls), and the{" "}
            <Link href="/guides/transport/osaka-airport-transfer#taxi-worth-it">Kansai Airport transfer</Link> cost for 1 to 5 people puts MK&apos;s flat
            rate at about ¥4,665 each for four.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nankaiRapitUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Nankai Rapi:t ticket →
            </KlookLink>
            <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR HARUKA ticket →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Is it enough?</span>
          <h2 className={styles.sectionTitle}>Is 3 Days in Osaka Enough?</h2>
          <p className={styles.bodyText}>
            Yes for the city plus USJ or a day trip. Three days fit the castle and Minami, a full park day
            and one more day, but not USJ, the bay and a day trip together. With four days, follow the{" "}
            <Link href="/guides/attractions/osaka-4-day-itinerary">Osaka 4-day itinerary</Link>: the same
            Minami pass day and USJ day, then Kyoto or Nara and Kobe or Himeji as two day trips.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>What if it rains, or I have kids?</h3>
          <p className={styles.bodyText}>
            Rain: take Option A on Day 3 — the Kaiyukan, the castle tower and the arcades are indoors or
            covered; the Tombori boat is open-top. Kids: USJ and the Kaiyukan are the two strongest days,
            and the Kaiyukan is ¥700–800 from age 3.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>What is the best time for Dotonbori and the Umeda deck?</h3>
          <p className={styles.bodyText}>
            Both after dark. The Tombori boats in the evening go first, so pass holders should exchange the
            pass at the desk during the day; the{" "}
            <Link href="/guides/attractions/dotonbori-river-cruise">Dotonbori boat ride price and times</Link>{" "}
            (¥2,000, about 20 minutes, 11:00–21:00) are in our cruise guide. The Umeda deck is open until 22:30, with last admission at 22:00.
          </p>
        </section>

        <BookingEsimCard lead="Using QR tickets and the USJ app for three days? Get mobile data before you land." />
        <p className={styles.bodyText} style={{ fontSize: "0.86rem", margin: "-1rem 0 2rem" }}>
          Which plan covers three days in Osaka, what Kansai Airport sells and KDDI&apos;s 3-day unlimited povo plan
          are compared in our{" "}
          <Link href="/guides/esim/japan-esim-osaka" style={{ color: "var(--accent)", fontWeight: 600 }}>
            eSIM for Osaka
          </Link>{" "}
          guide.
        </p>

        <KlookTourPicks
          heading="If You Would Rather Have a Guide for a Day"
          intro="A food walk for Day 1 or Day 3, and guided versions of the Nara and Kobe days. Klook prices change by date, so open a listing for the figure on your dates."
          tours={[kuromonMarketFoodTour, osakaWalkingFoodTour, kyotoNaraKiyomizuTour, kobeFerrisKitanoArimaRokkoDayTour]}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            With children on the Kobe day, see <Link href="/guides/attractions/kobe-animal-kingdom-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kobe Animal Kingdom tickets</Link> for prices and closed days.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For a morning in the north of the city, <Link href="/guides/attractions/nifrel-osaka-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>NIFREL</Link> is by Bampaku-kinen-koen Station on the Osaka Monorail (¥2,400 for adults).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For a day of rides outside the centre, <Link href="/guides/attractions/hirakata-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Hirakata Park</Link> is ¥5,300 with the Free Pass; check its December closed days.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            To end a day with a bath, <Link href="/guides/attractions/solaniwa-onsen-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Solaniwa Onsen</Link> costs ¥1,980 for adults after 5 p.m. on its A and B dates, yukata included.
          </p>
        </section>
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
                    <rect x="3" y="4" width="18" height="17" rx="2" />
                    <path d="M3 9h18M8 2v4M16 2v4" />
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
            <h2 className={styles.ctaBannerTitle}>Three days: one pass day, one park day, one choice</h2>
            <p className={styles.ctaBannerDesc}>
              Book the USJ date first, the Kaiyukan slot if Day 3 is the bay, and use the Amazing Pass on
              Day 1.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Amazing Pass →
              </KlookLink>
              <KlookLink href={usjStudioPassUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the USJ Studio Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
