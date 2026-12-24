import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel, priceById } from "../../../lib/attraction-prices";
import {
  akibaKartOsakaGoKart,
  dotonboriDaytimeFoodTour,
  dotonboriNaniwaSightseeingBoat,
  jrHarukaUrl,
  nankaiRapitUrl,
  osakaAmazingPass,
  osakaAquariumKaiyukanTicket,
  osakaCastleTicket,
  osakaCastleUmedaTonboriDayTour,
  osakaMetroDayPass,
  osakaOneDaySameDayCards,
  osakaOneDayTripPrep,
  osakaWalkingFoodTour,
  shinsekaiNightFoodTour,
  umedaSkyBuildingTicket,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

/**
 * One day in Osaka, added 29 Nov 2026 (task-jtk-20261129-01).
 *
 * Next to its neighbours:
 *  - osaka-2-day / osaka-3-day / osaka-kyoto-3-day are two or more days with nights in the city;
 *  - things-to-do-osaka is the list of sights, not a clock;
 *  - usj-tickets-express-pass is the Universal Studios day;
 *  - this page is one Osaka day without USJ: two timed routes (south and north), whether the
 *    Amazing Pass pays for them, and what still fits when you land at Kansai Airport.
 *
 * Official reads on 29 Nov 2026 (node fetch):
 *   osaka-amazing-pass.com/en/info.html          1 day ¥3,500, 2 day ¥5,000 (on sale 25 Mar 2026 –
 *                                                31 Mar 2027), ITM ¥3,800 / ¥5,400, KIX 28-hour
 *                                                ¥5,300 with one Nankai ride Kansai Airport → Namba.
 *   osaka-amazing-pass.com/en/service_free.html  Osaka Castle Museum 9:00–18:00 (last 17:30) ¥1,200;
 *                                                Gozabune 10:00–16:30 ¥1,800; Umeda Sky 9:30–22:30,
 *                                                free with the pass until 15:00, ¥2,000; HEP FIVE wheel
 *                                                11:00–23:00 (last 22:45) ¥1,000; Tombori River Cruise
 *                                                every 30 min 11:00–21:00 ¥2,000; Tsutenkaku 9:00–21:45
 *                                                (last 21:15) ¥1,500, time slot booked at the tower;
 *                                                Osaka Museum of Housing and Living closed 1 Sep 2026 –
 *                                                5 Jan 2027.
 *   subway.osakametro.co.jp enjoy-eco.php        Enjoy Eco Card ¥820 weekdays, ¥620 weekends and
 *                                                holidays, child ¥310; Osaka Metro and city buses.
 *   skybldg.co.jp/en/                            9:30–22:30, last admission 22:00; adult ¥2,000.
 *   westjr.co.jp HARUKA One-way Ticket           Kansai Airport → Tennoji ¥1,600, Osaka / Shin-Osaka
 *                                                ¥1,900, Kyoto ¥2,700 (adult).
 *   nankai.co.jp/en_railway/ticket/rapit         Rapi:t Digital Ticket ¥1,410 Regular / ¥1,590 Super.
 *   nankai.co.jp/en_railway/rapit                Kansai Airport ↔ Namba in a minimum of 34 minutes.
 *   kansai-airport.or.jp/en/explorekansai/osaka/21536 (search index; the site refuses automated
 *                                                reads) HARUKA about 30 min to Tennoji, 45 to Osaka.
 * Carried with their dates: Osaka Metro single fares ¥190 (1-ku) and ¥240 for Namba–Tanimachi
 * 4-chome and Tanimachi 4-chome–Higashi-Umeda (osaka-metro-pass, 20 Nov); Kaiyukan ¥2,700–¥3,200
 * and the Tsutenkaku year-end ¥1,800 from data/attraction-prices.json.
 *
 * The Amazing Pass table uses the same figures as osaka-attractions-pass (¥2,680 rule, ¥7,520
 * official route, ¥6,020 castle + Umeda + Tombori, castle-only ¥2,020). Layover hours are
 * planning allowances (1 h from landing to the train, 2 h back before departure); no
 * minimum is printed anywhere official. No Klook price on the page. No Klook ad id: spare is
 * empty, so links use ?aid=119070.
 */

const ROUTE = "/guides/attractions/osaka-1-day-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const TODAY = checkedLabel("2026-11-29");
const FARES = checkedLabel("2026-11-20");
const KAIYUKAN = priceById("kaiyukan");
const KAIYUKAN_CHECKED = checkedLabel(KAIYUKAN.checked);

const PASS = "¥3,500";
const ECO = "¥820";
const ECO_WEEKEND = "¥620";

const PASS_INFO_URL = "https://osaka-amazing-pass.com/en/info.html";
const PASS_LIST_URL = "https://osaka-amazing-pass.com/en/service_free.html";
const PASS_ROUTE_URL = "https://osaka-amazing-pass.com/en/modelcourse.html";
const ECO_URL = "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php";
const SKY_URL = "https://www.skybldg.co.jp/en/";
const HARUKA_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const RAPIT_URL = "https://www.nankai.co.jp/en_railway/rapit";
const RAPIT_TICKET_URL = "https://www.nankai.co.jp/en_railway/ticket/rapit";
const KIX_URL = "https://www.kansai-airport.or.jp/en/explorekansai/osaka/21536";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Stop = { time: string; place: string; move: string; book: string };

/** South route: Osaka Castle → Dotonbori → Shinsekai and Tsutenkaku. */
const southRoute: Stop[] = [
  { time: "9:00", place: "Osaka Castle main tower (9:00–18:00, last entry 17:30; ¥1,200 adult)", move: "Midosuji / Chuo or Tanimachi Line to Tanimachi 4-chome, then about 15 min on foot through the park", book: "No — gate, Klook or the Amazing Pass" },
  { time: "11:00", place: "Dotonbori: lunch on the canal (takoyaki, okonomiyaki, kushikatsu)", move: "Tanimachi 4-chome → Namba (¥240)", book: "Only a food walk (Klook lists one at 11:00–14:00)" },
  { time: "14:00", place: "Tombori River Cruise past the Glico sign (every 30 min, 11:00–21:00; ¥2,000)", move: "On foot along the canal", book: "Exchange the pass or buy a slot in the daytime — evening boats sell out" },
  { time: "15:30", place: "Kuromon Market or Shinsaibashi-suji arcade", move: "On foot from Dotonbori", book: "No" },
  { time: "16:30", place: "Tsutenkaku Tower observation deck (9:00–21:45, last entry 21:15; ¥1,500)", move: "Midosuji Line Namba → Dobutsuen-mae, 2 stops, or Sakaisuji Line to Ebisucho", book: "A time slot, taken at the tower on the day" },
  { time: "17:30", place: "Shinsekai: kushikatsu dinner under the tower", move: "On foot", book: "Only a guided night food tour (17:30–20:30)" },
];

/** North route: Umeda Sky Building → Tenma → Osaka Castle, back to Umeda for the evening. */
const northRoute: Stop[] = [
  { time: "9:30", place: "Umeda Sky Building Kuchu Teien Observatory (9:30–22:30; ¥2,000, free with the pass until 15:00)", move: "On foot from Osaka / Umeda Station", book: "No" },
  { time: "11:30", place: "Tenjinbashisuji shopping street and Osaka Tenmangu shrine (free)", move: "Tanimachi Line Higashi-Umeda → Minami-morimachi, 1 stop", book: "No" },
  { time: "12:30", place: "Lunch in Tenma's standing bars and sushi counters", move: "On foot", book: "No" },
  { time: "14:00", place: "Osaka Castle main tower (last entry 17:30; ¥1,200)", move: "Tanimachi Line Minami-morimachi → Tanimachi 4-chome, 2 stops", book: "No" },
  { time: "15:30", place: "Gozabune boat round the castle moat (10:00–16:30; ¥1,800)", move: "On foot inside the park", book: "Exchange for a boarding time at the counter" },
  { time: "18:00", place: "Back in Umeda: HEP FIVE Ferris wheel (11:00–23:00, last 22:45; ¥1,000) and dinner", move: "Tanimachi 4-chome → Higashi-Umeda (¥240)", book: "No" },
];

type PassRow = { day: string; sums: string; admissions: string; without: string; verdict: string };

/** Same figures as osaka-attractions-pass: admissions + a weekday Enjoy Eco Card (¥820) against ¥3,500. */
const passRows: PassRow[] = [
  { day: "Rule of thumb", sums: "Admissions over ¥2,680", admissions: "¥2,680+", without: "¥3,500+", verdict: "The pass pays on any day with more than ¥2,680 of admissions" },
  { day: "North route (Umeda Sky before 15:00, castle, Gozabune, HEP FIVE)", sums: "¥2,000 + ¥1,200 + ¥1,800 + ¥1,000", admissions: "¥6,000", without: "¥6,820", verdict: "Pass ahead by ¥3,320" },
  { day: "South route (castle, Tombori cruise, Tsutenkaku)", sums: "¥1,200 + ¥2,000 + ¥1,500", admissions: "¥4,700", without: "¥5,520", verdict: "Pass ahead by ¥2,020" },
  { day: "Official 1-day route (Umeda Sky, castle, Tsutenkaku, Tombori)", sums: "¥2,000 + ¥1,200 + ¥1,500 + ¥2,000", admissions: "¥6,700", without: "¥7,520", verdict: "Pass ahead by ¥4,020" },
  { day: "Castle, Umeda Sky (before 15:00), Tombori cruise", sums: "¥1,200 + ¥2,000 + ¥2,000", admissions: "¥5,200", without: "¥6,020", verdict: "Pass ahead by ¥2,520" },
  { day: "Evening only: Tombori cruise + Tsutenkaku", sums: "¥2,000 + ¥1,500", admissions: "¥3,500", without: "¥4,320", verdict: "Pass ahead by ¥820" },
  { day: "Castle keep only, then shopping", sums: "¥1,200", admissions: "¥1,200", without: "¥2,020", verdict: "Skip the pass: ¥1,480 dearer" },
];

type ArrivalRow = { land: string; train: string; fits: string };

const arrivalRows: ArrivalRow[] = [
  { land: "Before 8:00", train: "Rapi:t to Namba (from 34 min) or HARUKA to Osaka Station (about 45 min); in the city by about 9:30", fits: "Either route in full. The north route is the one to pick if you take the HARUKA to Osaka Station" },
  { land: "8:00–11:00", train: "In Namba or Umeda by about 10:00–12:30", fits: "The south route from Dotonbori: lunch, then the castle by its 17:30 last entry, Tsutenkaku and Shinsekai in the evening" },
  { land: "11:00–15:00", train: "In Namba by about 12:30–16:30", fits: "Dotonbori, the Tombori boat (last 21:00) and Shinsekai with Tsutenkaku (last entry 21:15); the castle only if you are at the gate by 17:30" },
  { land: "After 15:00", train: "In Namba in the evening", fits: "Dotonbori after dark and a Shinsekai dinner. The Amazing Pass no longer pays unless you fit both the Tombori boat and Tsutenkaku" },
];

type AccessRow = { leg: string; time: string; fare: string; checked: ReactNode };

const accessRows: AccessRow[] = [
  { leg: "Kansai Airport → Namba, Nankai Rapi:t", time: "From 34 min, all seats reserved", fare: "¥1,410 Regular Seat (¥1,590 Super Seat), Digital Ticket", checked: <>{ext(RAPIT_URL, "nankai.co.jp")}, {TODAY}</> },
  { leg: "Kansai Airport → Tennoji, JR HARUKA", time: "About 30 min", fare: "¥1,600 HARUKA One-way Ticket (visitors)", checked: <>{ext(HARUKA_URL, "westjr.co.jp")}; time {ext(KIX_URL, "kansai-airport.or.jp")}, {TODAY}</> },
  { leg: "Kansai Airport → Osaka Station, JR HARUKA", time: "About 45 min", fare: "¥1,900 HARUKA One-way Ticket (visitors)", checked: <>{ext(HARUKA_URL, "westjr.co.jp")}; time {ext(KIX_URL, "kansai-airport.or.jp")}, {TODAY}</> },
  { leg: "Amazing Pass, Kansai Airport version", time: "28 hours from first use", fare: "¥5,300, includes one Nankai ride Kansai Airport → Namba", checked: <>{ext(PASS_INFO_URL, "osaka-amazing-pass.com")}, {TODAY}</> },
];

type LayoverRow = { length: string; plan: string };

const layoverRows: LayoverRow[] = [
  { length: "Under 6 hours", plan: "Stay at the airport. Namba is 34 minutes away at best each way, and an hour to clear arrivals plus two hours back before departure leave less than two hours in the city" },
  { length: "6–8 hours", plan: "Rapi:t to Namba, Dotonbori lunch and the Tombori boat, Rapi:t back. No castle" },
  { length: "8–12 hours", plan: "The south route cut short: Osaka Castle or Tsutenkaku, plus Dotonbori" },
  { length: "Overnight, or 12 hours and more", plan: "Either route in full, with a night in Namba so the Rapi:t back leaves from under the hotel" },
];

const faqItems = [
  {
    q: "Is one day enough in Osaka?",
    a: "Enough for one side of the city. The south route covers Osaka Castle, Dotonbori and Shinsekai with Tsutenkaku; the north route covers the Umeda Sky Building, Tenma and Osaka Castle. Universal Studios Japan, the Kaiyukan aquarium in the bay and a day trip to Kyoto or Nara each need a day of their own.",
  },
  {
    q: "What is the best one-day route in Osaka?",
    a: "Osaka Castle at 9:00, Dotonbori for lunch and the Tombori River Cruise, then Tsutenkaku and a kushikatsu dinner in Shinsekai. It is three subway rides, the castle and Tsutenkaku stay open late enough (last entry 17:30 and 21:15) to absorb a slow start, and its admissions come to ¥4,700.",
  },
  {
    q: "Is the Osaka Amazing Pass worth it for one day?",
    a: `Yes, on a day with more than ¥2,680 of admissions. The 1-day pass is ${PASS}; the south route is ¥4,700 of admissions plus a ${ECO} Enjoy Eco Card, ¥5,520 in all, and the north route ¥6,820. On a day with only Osaka Castle (¥1,200), the pass costs ¥1,480 more than paying at the gate. Prices from osaka-amazing-pass.com and Osaka Metro, read 29 November 2026.`,
  },
  {
    q: "What can you do in Osaka on a layover?",
    a: "With 6 hours or more at Kansai Airport, take the Nankai Rapi:t to Namba (from 34 minutes, ¥1,410) for Dotonbori and a river cruise; with 8 to 12 hours, add Osaka Castle or Tsutenkaku. Under 6 hours, stay at the airport: arrivals and the trip back before departure take most of it.",
  },
  {
    q: "Which train should I take from Kansai Airport for one day in Osaka?",
    a: "The Nankai Rapi:t for Namba and the south route (from 34 minutes, ¥1,410 Regular Seat); the JR HARUKA for Tennoji (about 30 minutes, ¥1,600) or Osaka Station and the north route (about 45 minutes, ¥1,900 on the HARUKA One-way Ticket).",
  },
];

const TITLE = "One Day in Osaka: 1 Day Itinerary, 2 Routes & Costs";
const DESCRIPTION =
  "One day in Osaka without USJ: two timed routes (castle–Dotonbori–Shinsekai, Umeda–Tenma–castle), ¥820 metro pass, ¥3,500 Amazing Pass maths, KIX trains.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/osaka-2-day-itinerary", title: "Osaka 2 Day Itinerary" },
  { href: "/guides/attractions/osaka-3-day-itinerary", title: "Osaka 3 Day Itinerary" },
  { href: "/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass 2026: Price, Free Attractions & Is It Worth It?" },
  { href: "/guides/transport/osaka-metro-pass", title: "Osaka Metro Pass: Enjoy Eco Card vs Amazing Pass" },
  { href: "/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA vs Rapi:t from Kansai Airport" },
  { href: "/guides/attractions/things-to-do-osaka", title: "Things to Do in Osaka" },
  { href: "/guides/attractions/where-to-stay-in-osaka", title: "Where to Stay in Osaka" },
  { href: "/guides/attractions", title: "More Things to Do in Japan →" },
];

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
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const h3 = { fontSize: "1.1rem", marginTop: "1.5rem" } as const;
const stopHead = ["Time", "Where", "Getting there", "Book ahead?"];
const stopRows = (stops: Stop[]) => stops.map((s) => [s.time, s.place, s.move, s.book]);

export default function Osaka1DayItineraryPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Osaka 1 Day Itinerary", item: URL },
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
          <span className={styles.breadCurrent}>Osaka 1 Day Itinerary</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            One Day in Osaka (2026): <br />Two 1 Day Itineraries, without USJ
          </h1>
          <p className={styles.heroSubtitle}>
            South or north of the city, followed by the clock — whether the Amazing Pass pays for it, and what still
            fits after you land at Kansai Airport.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices & hours, dated", "Kansai Airport arrival table"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Subway day pass</p>
                <p className={styles.verdictStatValue}>{ECO} weekdays, {ECO_WEEKEND} weekends</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Osaka Amazing Pass</p>
                <p className={styles.verdictStatValue}>{PASS} for 1 day</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Kansai Airport → Namba</p>
                <p className={styles.verdictStatValue}>Rapi:t from 34 min</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              <strong>One day in Osaka</strong> fits one of two routes of about 9:00 to 20:00: the{" "}
              <strong>south route</strong> (Osaka Castle → Dotonbori → Shinsekai and Tsutenkaku, three subway rides and
              ¥4,700 of admissions) or the <strong>north route</strong> (Umeda Sky Building → Tenma → Osaka Castle, ¥6,000
              of admissions with the castle boat and the HEP FIVE wheel). The Osaka Metro <strong>Enjoy Eco Card</strong>{" "}
              costs <strong>{ECO}</strong> on weekdays and <strong>{ECO_WEEKEND}</strong> at weekends, and the{" "}
              <strong>Osaka Amazing Pass</strong> costs <strong>{PASS}</strong> for one day with those admissions free, so
              the pass saves ¥2,020 on the south route and ¥3,320 on the north (osaka-amazing-pass.com and Osaka Metro,{" "}
              {TODAY}). From Kansai Airport the Nankai Rapi:t reaches Namba in a minimum of 34 minutes and the JR HARUKA
              reaches Osaka Station in about 45.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              This is the Osaka day without Universal Studios — for the park, see{" "}
              <Link href="/guides/attractions/usj-tickets-express-pass">USJ tickets and Express Pass</Link>, and for a
              room by the gates, the <Link href="/guides/attractions/usj-hotels">USJ hotels</Link> guide. With a night
              or two more, use the <Link href="/guides/attractions/osaka-2-day-itinerary">Osaka 2 day itinerary</Link> or
              the <Link href="/guides/attractions/osaka-3-day-itinerary">Osaka 3 day itinerary</Link>. Coming in from
              Tokyo for the day? The{" "}
              <Link href="/guides/transport/tokyo-to-osaka-shinkansen">Tokyo to Osaka Shinkansen</Link> guide has the
              Nozomi fares and times; an early train puts you in Umeda, two Midosuji Line stops from Shin-Osaka, for
              the start of either route.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={dotonboriDaytimeFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Dotonbori food walk →
              </KlookLink>
              <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Osaka Amazing Pass →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="Book these before the day"
          heading="What Should You Book for One Day in Osaka?"
          intro="A food walk, a Dotonbori boat or a street kart, the Amazing Pass, the airport train and data. Klook prices change by date, so open a listing for the figure on your day."
          items={osakaOneDayTripPrep}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>South route</span>
          <h2 className={styles.sectionTitle}>What Is the Best One-Day Route in Osaka? Osaka Castle, Dotonbori and Shinsekai</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The south route is the best single day: Osaka Castle when it opens at 9:00, Dotonbori for lunch and the river,
            then Tsutenkaku and kushikatsu in Shinsekai after dark. It is three subway rides, and the two towers stay open
            late enough (castle last entry 17:30, Tsutenkaku 21:15) to absorb a late start. The keep&apos;s ¥1,200 fee,
            its no-reservation entry and the paid garden and boat beside it are in{" "}
            <Link href="/guides/attractions/osaka-castle-tickets">Osaka Castle tickets</Link>. Our{" "}
            <Link href="/guides/attractions/osaka-food-tour">Osaka food tour</Link> guide compares the guided walks for
            the lunch and dinner slots. Drivers with a 1949 Geneva International Driving Permit can swap the boat for an{" "}
            <Link href="/guides/attractions/osaka-go-kart">Osaka go kart</Link> tour: about an hour through Amerikamura,
            Shinsaibashi, Dotonbori and Namba from ¥7,000, with starts until 21:00 in December.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(southRoute)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — hours, fees and booking rules from the Amazing Pass attraction list,{" "}
            {ext(PASS_LIST_URL, "osaka-amazing-pass.com/en/service_free.html")} (Osaka Castle Museum closed 28 December –
            1 January; Tsutenkaku ¥1,800 from 30 December to 3 January). Subway fares from Osaka Metro&apos;s fare search
            as in our <Link href="/guides/transport/osaka-metro-pass">Osaka Metro pass guide</Link> ({FARES}). Times are a
            planning guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={dotonboriNaniwaSightseeingBoat.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Dotonbori river boat →
            </KlookLink>
            <KlookLink href={shinsekaiNightFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Shinsekai night food tour →
            </KlookLink>
            <KlookLink href={akibaKartOsakaGoKart.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka street kart →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Which boat to take is in our <Link href="/guides/attractions/dotonbori-river-cruise">Dotonbori river cruise</Link>{" "}
            guide: the Tombori boat is the one the Amazing Pass covers. A street kart past Dotonbori needs an International
            Driving Permit — see the <Link href="/guides/attractions/osaka-go-kart">Osaka go-kart</Link> guide.
          </p>

          <h3 className={styles.sectionTitle} style={h3}>North route: Umeda Sky Building, Tenma and Osaka Castle</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The route for a hotel in Umeda or a HARUKA to Osaka Station. The Umeda Sky deck goes first because the
            Amazing Pass covers it only until 15:00 (after that, 10% off); then the covered Tenjinbashisuji arcade for
            lunch, and the castle with its moat boat in the afternoon. Our{" "}
            <Link href="/guides/attractions/umeda-sky-building-tickets">Umeda Sky Building tickets</Link> guide has the
            deck&apos;s hours and the sunset question, and{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link> compares an Umeda
            hotel with Namba and Shin-Osaka.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(northRoute)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — Umeda Sky 9:30–22:30 (last admission 22:00), ¥2,000 adult, pass free 9:30–15:00 on{" "}
            {ext(SKY_URL, "skybldg.co.jp")}; castle, Gozabune (closed 28 December – 3 January) and HEP FIVE on{" "}
            {ext(PASS_LIST_URL, "osaka-amazing-pass.com")}. The Osaka Museum of Housing and Living near Tenjinbashisuji is
            closed until 5 January 2027. Tanimachi 4-chome–Higashi-Umeda ¥240 ({FARES}).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaCastleUmedaTonboriDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Castle, Umeda Sky &amp; river cruise day tour →
            </KlookLink>
            <KlookLink href={osakaWalkingFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka walking &amp; food tour →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Passes</span>
          <h2 className={styles.sectionTitle}>Is the Osaka Amazing Pass Worth It for One Day?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes on either route on this page: the {PASS} pass beats paying at the gate plus a {ECO} Enjoy Eco Card once a
            day has more than ¥2,680 of admissions. A day with only the castle does not reach that.
          </p>
          <SimpleTable
            head={["Day", "Admissions", "Total", "Without the pass", "Verdict"]}
            rows={passRows.map((r) => [r.day, r.sums, r.admissions, r.without, r.verdict])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — pass prices on {ext(PASS_INFO_URL, "osaka-amazing-pass.com/en/info.html")} (1 day{" "}
            {PASS}, 2 day ¥5,000, on sale to 31 March 2027); regular adult fees on{" "}
            {ext(PASS_LIST_URL, "service_free.html")}; official route on {ext(PASS_ROUTE_URL, "modelcourse.html")}; Enjoy
            Eco Card {ECO} weekdays and {ECO_WEEKEND} weekends and holidays (child ¥310) on{" "}
            {ext(ECO_URL, "subway.osakametro.co.jp")}. &ldquo;Without the pass&rdquo; uses the weekday card; at weekends
            each figure is ¥200 lower. The same table, the{" "}
            <Link href="/guides/attractions/osaka-attractions-pass">Osaka Amazing Pass free attractions</Link> list with
            regular fees, and a Kita day (¥8,020) and a Minami day (¥6,620) priced side by side are in our pass guide.
          </p>
          <h3 className={styles.sectionTitle} style={h3}>Enjoy Eco Card or pay per ride?</h3>
          <p className={styles.bodyText}>
            On a day without paid admissions, the Enjoy Eco Card is the cheaper ticket: most central hops are ¥240, so it
            pays from the fourth ride on a weekday ({ECO}) and the third at the weekend ({ECO_WEEKEND}). It covers Osaka
            Metro and city buses, not JR or the private railways. The south route is three rides from Namba, two of them
            at ¥240, so on a weekday the card pays only once you add the ride back to Namba; the{" "}
            <Link href="/guides/transport/osaka-metro-pass">Osaka Metro pass</Link> guide has the fare table.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka Amazing Pass →
            </KlookLink>
            <KlookLink href={osakaMetroDayPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka Metro 1-day pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Arriving</span>
          <h2 className={styles.sectionTitle}>Which Route Fits Your Kansai Airport Arrival Time?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Land before 8:00 and either route fits in full; land by 11:00 and the south route still works from Dotonbori
            onward. The hours below allow about an hour from landing to the train.
          </p>
          <SimpleTable
            head={["You land at Kansai Airport", "Train and arrival in the city", "What still fits"]}
            rows={arrivalRows.map((r) => [r.land, r.train, r.fits])}
          />
          <h3 className={styles.sectionTitle} style={h3}>How long are the trains from Kansai Airport?</h3>
          <SimpleTable
            head={["Leg", "Time", "Adult fare", "Checked"]}
            rows={accessRows.map((r) => [r.leg, r.time, r.fare, r.checked])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — Rapi:t time on {ext(RAPIT_URL, "nankai.co.jp/en_railway/rapit")} and fares on{" "}
            {ext(RAPIT_TICKET_URL, "the Rapi:t Digital Ticket page")}; HARUKA fares on {ext(HARUKA_URL, "westjr.co.jp")};
            HARUKA times from Kansai Airport&apos;s own access guide, {ext(KIX_URL, "kansai-airport.or.jp")} (read through
            the search index; the site refuses automated reads). The comparison is in our{" "}
            <Link href="/guides/transport/haruka-vs-nankai-rapit">HARUKA vs Rapi:t</Link> guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nankaiRapitUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Rapi:t to Namba →
            </KlookLink>
            <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              HARUKA to Osaka &amp; Tennoji →
            </KlookLink>
          </div>
          <Stay22Map place="namba" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Layover</span>
          <h2 className={styles.sectionTitle}>What Can You Do in Osaka on a Layover?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            With 6 hours or more between flights, Dotonbori: the Rapi:t reaches Namba in a minimum of 34 minutes each way.
            With under 6 hours, stay at the airport.
          </p>
          <SimpleTable
            head={["Time between flights", "What fits"]}
            rows={layoverRows.map((r) => [r.length, r.plan])}
          />
          <p className={styles.bodyText} style={note}>
            Planning allowances, not an official minimum: about 1 hour from landing to the train and 2 hours back at the
            airport before an international departure. Rapi:t time on {ext(RAPIT_URL, "nankai.co.jp")}, {TODAY}. The{" "}
            Amazing Pass&apos;s Kansai Airport version (¥5,300, 28 hours) includes one Nankai ride from the airport to
            Namba but not the ride back ({ext(PASS_INFO_URL, "osaka-amazing-pass.com")}, {TODAY}). For a night near the
            terminal, see <Link href="/guides/transport/osaka-airport-transfer">Osaka airport transfer</Link>; the
            bus and private-car options for{" "}
            <Link href="/guides/transport/osaka-airport-transfer#by-destination">KIX to Osaka</Link> after the last
            train are in the same guide.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tickets</span>
          <h2 className={styles.sectionTitle}>Do You Need to Book Osaka Castle, Umeda Sky or the Kaiyukan?</h2>
          <p className={styles.bodyText}>
            No. Osaka Castle (¥1,200) and the Umeda Sky deck (¥2,000) sell at the gate and are free with the Amazing Pass;
            a Klook ticket only saves the queue at the window. The Kaiyukan aquarium is the rainy-day swap — it is in the
            bay, not on either route, not on the pass, and its price is set by date ({KAIYUKAN.adult},{" "}
            {KAIYUKAN_CHECKED}); see <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets">Kaiyukan tickets</Link>{" "}
            and <Link href="/guides/attractions/osaka-castle-tickets">Osaka Castle tickets</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaCastleTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Osaka Castle ticket →
            </KlookLink>
            <KlookLink href={umedaSkyBuildingTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Umeda Sky Building ticket →
            </KlookLink>
            <KlookLink href={osakaAquariumKaiyukanTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kaiyukan ticket →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="Book on the same day as the ticket" cards={osakaOneDaySameDayCards} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Length</span>
          <h2 className={styles.sectionTitle}>Is One Day Enough in Osaka?</h2>
          <p className={styles.bodyText}>
            Enough for the city itself on one route. Universal Studios Japan, the Kaiyukan in the bay and a day trip to
            Kyoto or Nara each take a day of their own (or one long coach day: a{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka">Kyoto and Nara tour from Osaka</Link> fits
            both into about 9 to 10 hours; on your own, an{" "}
            <Link href="/guides/attractions/nara-day-trip">Osaka to Nara day trip</Link> is the Kintetsu Rapid Express
            from Namba, 37–38 minutes for ¥680) — the{" "}
            <Link href="/guides/attractions/osaka-2-day-itinerary">2 days in Osaka</Link> plan adds one of them, and the{" "}
            <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary">Osaka and Kyoto 3 day itinerary</Link> splits the
            time between both cities. For the full list of sights, see{" "}
            <Link href="/guides/attractions/things-to-do-osaka">things to do in Osaka</Link>; for which area to sleep in,{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link>.
          </p>
        </section>

        <BookingEsimCard lead="The Amazing Pass QR, the Tsutenkaku time slot and the Rapi:t seat are all on your phone — get mobile data before you land." />

        <KlookTourPicks
          heading="Guided Options for One Day in Osaka"
          intro="A castle-Umeda-cruise day, a Dotonbori lunch walk, a Shinsekai evening and a street kart. Klook prices and running dates change by date, so open a listing for your day."
          tours={[osakaCastleUmedaTonboriDayTour, dotonboriDaytimeFoodTour, shinsekaiNightFoodTour, akibaKartOsakaGoKart]}
        />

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
            <h2 className={styles.ctaBannerTitle}>One side of Osaka, one day</h2>
            <p className={styles.ctaBannerDesc}>
              Pick the route that fits your landing time, then book only the food walk, the boat or the pass you want.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={dotonboriDaytimeFoodTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Dotonbori food walk →
              </KlookLink>
              <KlookLink href={osakaAmazingPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Osaka Amazing Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
