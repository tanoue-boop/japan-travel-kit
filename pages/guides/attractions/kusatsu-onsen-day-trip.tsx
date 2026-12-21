import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTripPrep from "../../../components/KlookTripPrep";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import { gygLink, GYG_REL } from "../../../lib/gyg-links";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../lib/agoda-links";
import {
  jrTokyoWidePass,
  klookEsim,
  kusatsuDayBusTourTokyo,
  kusatsuHotels,
  kusatsuOvernightBusTour,
  kusatsuStayAreas,
  kusatsuTripPrep,
  kusatsuYoshinoyaKlook,
} from "../../../lib/klook-links";
import { EsimCtaBottom } from "../../../components/EsimCta";

/**
 * Kusatsu Onsen from Tokyo — getting there, the day trip, skiing and a night in town.
 * Added 18 Nov 2026 (task-jtk-20261118-02); rebuilt around "kusatsu onsen from tokyo"
 * on 19 Dec 2026 (task jtk-20261219-R04).
 *
 * Next to its neighbours: hakone-day-trip-from-tokyo is the 90-minute loop by train;
 * ginzan-onsen-tour is the Yamagata gas-lamp street, a shinkansen plus a bus away;
 * kinosaki-onsen-day-trip is the walk between baths out of Osaka. This page is the
 * Yubatake town from Tokyo — four hours by highway bus, so the question is day or night.
 * No other page on the site targets "Kusatsu Onsen from Tokyo"; tokyo-snow-day-trip and
 * japan-winter-itinerary only mention it and link here.
 *
 * Official reads on 19 Dec 2026:
 *   time.jrbuskanto.co.jp/bk03010.html  Joshu Yumeguri / Tokyo Yumeguri, timetable revised
 *                                       1 Dec 2026: 9 buses a day to Kusatsu Onsen BT —
 *                                       Basta Shinjuku 8:05 → 12:08, 9:05 → 13:10,
 *                                       10:05, 11:05, 12:05, 16:05, 18:05; Tokyo Station
 *                                       Yaesu South 8:00 → 12:02, 9:10 → 13:12, 10:20; Ueno
 *                                       Iriyaguchi 7:25. Back: 6:00 (specific days), 10:00,
 *                                       11:30, 12:30, 13:30, 14:00, 14:30, 15:00, 16:00,
 *                                       17:30 → Shinjuku 21:35 / Tokyo Nihonbashi exit 22:00.
 *                                       Distance 199 km from Tokyo Station, 185 km from
 *                                       Shinjuku. Fares to Kusatsu Onsen BT from 1 Dec 2026:
 *                                       C ¥3,700, B ¥3,800, A ¥4,000, S ¥4,300 (¥3,520–¥4,090
 *                                       on Kosoku Bus Net), on board ¥4,500, Tokuwari
 *                                       ¥2,800–¥3,900; child half. All seats reserved, on sale
 *                                       one month and one day ahead from 10:00.
 *   jrbuskanto.co.jp 202701_fare_yumeguri.pdf  January 2027 fare calendar: the 8:05 down and
 *                                       17:30 up are S on weekends/holidays, A on weekdays
 *   kusatsu-onsen.ne.jp ef69498f….pdf   December 2026 Ueno ⇄ Kusatsu timetable: Kusatsu-Shima
 *                                       daily Ueno 10:00 → Naganohara-Kusatsuguchi 12:18 (bus
 *                                       12:31 → 12:53) and 12:10 → 14:34; back 13:07 and 15:43
 *                                       (→ Ueno 18:09; express bus 14:40 → 15:02 connects);
 *                                       extra trains on weekends and set dates. Fares: Ueno –
 *                                       Naganohara-Kusatsuguchi Kusatsu-Shima ¥5,480 (fare +
 *                                       reserved express, seasonal), local via Takasaki ¥3,190,
 *                                       JR bus ¥900
 *   kusatsu-onsen.ne.jp fb1de85e….pdf   Tokyo ⇄ Karuizawa ⇄ Kusatsu from 1 Oct 2026: Asama 601
 *                                       Tokyo 6:52 → Karuizawa 8:05, Kusakaru 8:40 → 10:05;
 *                                       back Kusakaru express 16:40 → Karuizawa 17:58,
 *                                       Hakutaka 572 18:57 → Tokyo 20:00. Shinkansen ¥5,600
 *                                       non-reserved / ¥6,130 reserved; bus ¥2,240
 *   kusatsu-onsen.ne.jp/access/train.php Kusatsu-Shima about 2h33m; local trains Ueno–Takasaki
 *                                       1h45m + Takasaki–Naganohara 1h30m; JR bus 25 min
 *   932-onsen.com/winter/ryokin/         Kusatsu Onsen Ski Resort 2026-27: adult 1-day ¥6,000,
 *                                       junior ¥2,000, senior/teen ¥5,200; 4-hour ¥5,300; night
 *                                       ¥2,000 (16:30–20:00); 18–25 Dec and 23 Mar – 4 Apr
 *                                       1-day ¥3,500; web-only rental set with 1-day ticket
 *                                       ¥14,300
 *   932-onsen.com/winter/news/840.php    16 Dec 2026: the 18 Dec slope opening is postponed
 *                                       for lack of snow; gondola, centre house and shuttle run
 *   932-onsen.com/winter/news/310.php    Free shuttle bus terminal ⇄ centre house 18 Dec 2026 –
 *                                       4 Apr 2027
 *   932-onsen.com/winter/news/515.php    Shiga-Kusatsu road (Route 292) closed 11 Nov 2026
 *                                       13:00 – 21 Apr 2027 10:00
 * Read on 18 Nov 2026 and unchanged in the 19 Dec reads above: bath prices and winter hours
 * (kusatsu-onsen.ne.jp/kankou, onsen-kusatsu.com), yumomi show, Yubatake illumination
 * 21 Nov 2026 – 23 Feb 2027.
 *
 * Trip.com city 35713 and Agoda kusatsu-jp checked 19 Dec 2026 (see lib/tripcom-links.ts and
 * lib/agoda-links.ts). GetYourGuide's Kusatsu location page (l152475) was confirmed in its
 * search index on 19 Dec 2026; no price from it. Not printed: any Klook price.
 */

const ROUTE = "/guides/attractions/kusatsu-onsen-day-trip";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const SLUG = "kusatsu-onsen-day-trip";

const OWN = checkedLabel("2026-11-18");
const CHECKED = "2026-12-19";

const BUS_FROM = "¥3,700";
const SAINO = "¥800";
const OTAKI = "¥1,200";
const GOZA = "¥900";
const TEGATA = "¥2,100";
const LOCAL_BUS = "¥900";
const KS_FARE = "¥5,480";
const TRAIN_BUS = "¥6,380";
const KARUIZAWA_TOTAL = "¥7,840";

const TRIPCOM = tripcomHotelListUrl("kusatsu", SLUG);
const AGODA = agodaCityUrl("kusatsu", "en", SLUG);
const GYG_KUSATSU = gygLink("https://www.getyourguide.com/kusatsu-l152475/", SLUG);

/** Table 1: Tokyo → Kusatsu by route — the first row is the answer. */
const accessRows = [
  {
    route: "Best for most: JR highway bus (Joshu Yumeguri) — Basta Shinjuku or Tokyo Station → Kusatsu Onsen Bus Terminal",
    time: "About 4 hours (Shinjuku 8:05 → 12:08; Tokyo Station 8:00 → 12:02)",
    fare: `${BUS_FROM}–¥4,300 by date and bus (¥3,520–¥4,090 booked on Kosoku Bus Net); ¥4,500 paid on board; child half`,
    runs: "9 a day: 7 from Shinjuku (8:05–18:05), 3 from Tokyo Station (8:00, 9:10, 10:20, one via Shinjuku), 1 from Ueno (7:25)",
    booking: "All seats reserved; on sale one month and one day ahead from 10:00",
    winter: "No change of vehicle. Rest stops and times can change with traffic and road conditions",
  },
  {
    route: "Train + bus: Ltd. Exp. Kusatsu-Shima, Ueno → Naganohara-Kusatsuguchi, then JR bus",
    time: "About 2h53m (Ueno 10:00 → 12:18; bus 12:31 → 12:53)",
    fare: `${TRAIN_BUS}: ${KS_FARE} train (fare + reserved seat, regular season) + ${LOCAL_BUS} bus`,
    runs: "2 a day each way in December 2026 (Ueno 10:00, 12:10; back 13:07, 15:43), more on weekends and set dates",
    booking: "Train all-reserved — book the seat; the connecting JR bus is a local route bus",
    winter: "Fastest on the rails, but the last limited express back (15:43) leaves little time in town",
  },
  {
    route: "Shinkansen + bus: Hokuriku Shinkansen to Karuizawa, then Kusakaru / Seibu bus",
    time: "About 3h15m (Tokyo 6:52 → Karuizawa 8:05; bus 8:40 → 10:05)",
    fare: `${KARUIZAWA_TOTAL}: ¥5,600 non-reserved shinkansen + ¥2,240 bus (¥8,370 with a reserved seat)`,
    runs: "About 10 buses a day each way between Karuizawa and Kusatsu; one Seibu bus weekdays only",
    booking: "Shinkansen reserved or non-reserved; bus times on the tourism association's timetable",
    winter: "The timetable from 1 Oct 2026 runs through winter; latest useful bus back 16:40",
  },
  {
    route: "Cheapest by rail: local trains via Takasaki, then JR bus",
    time: "About 3h40m plus changes (1h45m to Takasaki + 1h30m on the Agatsuma Line + 25 min bus)",
    fare: "¥4,090: ¥3,190 train + ¥900 bus",
    runs: "Local trains through the day; change at Takasaki or Shin-Maebashi",
    booking: "No reservation",
    winter: "Two changes; check the bus connection at Naganohara-Kusatsuguchi",
  },
  {
    route: "Join-in coach tour from Ikebukuro (Klook)",
    time: "Full day, as listed",
    fare: "On the listing — bath ticket included",
    runs: "Dates on the listing",
    booking: "One booking for the bus both ways and a bath",
    winter: "Check the snow and cancellation terms on the listing",
  },
];

/** Table 2: the same day by each route. */
const dayCompareRows = [
  {
    route: "JR highway bus (best day trip)",
    leave: "Shinjuku 8:05",
    arrive: "12:08",
    back: "17:30 → Shinjuku 21:35",
    stay: "About 5h20m",
    cost: "¥8,000 weekdays / ¥8,600 weekends in January 2027 (A / S fares on these two buses)",
  },
  {
    route: "Shinkansen + Karuizawa bus",
    leave: "Tokyo 6:52",
    arrive: "10:05",
    back: "16:40 → Tokyo 20:00",
    stay: "About 6h35m",
    cost: "¥15,680 (non-reserved shinkansen both ways)",
  },
  {
    route: "Kusatsu-Shima + JR bus",
    leave: "Ueno 10:00",
    arrive: "12:53",
    back: "Bus 14:40, train 15:43 → Ueno 18:09",
    stay: "About 1h45m",
    cost: "¥12,760",
  },
];

/** Table 3: a timed day trip on the highway bus. */
const dayRows = [
  { time: "8:05", what: "Joshu Yumeguri leaves Basta Shinjuku (seat reserved)", note: "Rest stop at Kamisato SA on the way" },
  { time: "12:08", what: "Arrive at Kusatsu Onsen Bus Terminal; walk down to Yubatake", note: "Lunch in the streets around the square" },
  { time: "13:00", what: `Goza-no-yu, on Yubatake (${GOZA})`, note: "Rebuilt Edo–Meiji-style bathhouse; 8:00–21:00 in winter" },
  { time: "14:00", what: `Sainokawara Park and the open-air bath (${SAINO})`, note: "On foot from Yubatake; 9:00–20:00 in winter" },
  { time: "15:30", what: "Yumomi show at Netsu-no-yu (¥700)", note: "Shows at 15:30, 16:00 and 16:30; tickets sold 30 min before, cash or PayPay" },
  { time: "16:30", what: "Yubatake at dusk — the illumination is lit from 17:00", note: "21 Nov 2026 – 23 Feb 2027" },
  { time: "17:30", what: "Joshu Yumeguri 18 leaves the Bus Terminal", note: "Basta Shinjuku 21:35, Tokyo Station (Nihonbashi exit) 22:00" },
];

/** Table 4: the day-use baths. */
const bathRows = [
  { bath: "Three-bath pass (Chotto Santo-meguri tegata)", hours: "Each bath's own hours", price: `${TEGATA} adult, ¥1,050 child`, note: "One entry each to Otaki-no-yu, Goza-no-yu and Sainokawara; no expiry; sold at all three" },
  { bath: "Sainokawara open-air bath", hours: "9:00–20:00 (1 Dec – 31 Mar), last entry 19:30", price: `${SAINO} / ¥400`, note: "Closes 17:00 on the 2nd Wednesday (13 Jan, 10 Feb, 10 Mar)" },
  { bath: "Otaki-no-yu", hours: "9:00–21:00, last entry 20:00", price: `${OTAKI} / ¥600`, note: "Restaurant, café and rest rooms; private baths by reservation" },
  { bath: "Goza-no-yu", hours: "8:00–21:00 (1 Dec – 31 Mar), last entry 20:30", price: `${GOZA} / ¥450`, note: "On Yubatake" },
  { bath: "Shirahata-no-yu", hours: "8:00–23:00", price: "Free", note: "Free public bath; closed for cleaning at times, mostly mornings" },
  { bath: "Chiyo-no-yu", hours: "6:00–23:00", price: "Free", note: "Free public bath; cleaning times mostly mornings" },
  { bath: "Jizo-no-yu", hours: "8:00–22:00", price: "Free", note: "Free public bath in the Ura-Kusatsu area; cleaning times mostly mornings" },
];

/** Table 5: skiing at Kusatsu, 2026–27 — the first row is the answer. */
const skiRows = [
  {
    item: "Can you ski? (Kusatsu Onsen Ski Resort)",
    detail: "Yes, once the slopes open — the season runs to 4 April 2027, but the 18 December opening was postponed for lack of snow (notice of 16 December 2026). The Pulse Gondola Tengu, centre house and shuttle are running meanwhile",
  },
  { item: "1-day lift ticket", detail: "¥6,000 adult, ¥5,200 senior (60+) and junior-high/high-school, ¥2,000 junior (4 to primary school); under 4 free" },
  { item: "4-hour ticket", detail: "¥5,300 adult, valid 4 hours from purchase — fits a bus day trip (arrive 12:08, bus back 17:30)" },
  { item: "Discount days", detail: "¥3,500 adult 1-day on 18–25 Dec 2026 and 23 Mar – 4 Apr 2027" },
  { item: "Night skiing", detail: "16:30–20:00, ¥2,000 adult; Saturdays 29 Dec – 21 Mar, plus 29 Dec – 3 Jan, 10 Jan and 21 Mar" },
  { item: "Hands-free set", detail: "1-day ticket + ski or board + wear + gloves/goggles/hat, ¥14,300 adult (web booking only)" },
  { item: "Getting to the slopes", detail: "Free shuttle bus from Kusatsu Onsen Bus Terminal to the centre house, 18 Dec 2026 – 4 Apr 2027" },
];

const faqItems = [
  {
    q: "How do you get from Tokyo to Kusatsu Onsen?",
    a: `The JR highway bus is the direct way: about 4 hours from Basta Shinjuku (8:05 → 12:08) or Tokyo Station to Kusatsu Onsen Bus Terminal, ${BUS_FROM}–¥4,300. By rail, the Limited Express Kusatsu-Shima from Ueno and a 25-minute JR bus take about 2 hours 53 minutes for ${TRAIN_BUS}. The Hokuriku Shinkansen to Karuizawa and a bus take about 3 hours 15 minutes for ${KARUIZAWA_TOTAL}. Checked on the official timetables ${CHECKED}.`,
  },
  {
    q: "How far is Kusatsu Onsen from Tokyo?",
    a: "199 km by road from Tokyo Station and 185 km from Shinjuku, on JR Bus Kanto's timetable — about 4 hours on the highway bus. By train it is about 2 hours 20 minutes from Ueno to Naganohara-Kusatsuguchi, then 25 minutes by bus.",
  },
  {
    q: "Can you do Kusatsu Onsen as a day trip from Tokyo?",
    a: "Yes. The 8:05 bus from Shinjuku arrives at 12:08 and the 17:30 bus back reaches Shinjuku at 21:35 — about 5 hours 20 minutes in town, enough for two baths, Yubatake and the yumomi show. Via Karuizawa you get about 6 hours 35 minutes (Tokyo 6:52 to Tokyo 20:00) for more money. On the limited express, the stay is under 2 hours.",
  },
  {
    q: "Can you ski at Kusatsu Onsen in winter?",
    a: "Yes, at Kusatsu Onsen Ski Resort above the town, reached by a free shuttle from the bus terminal. A 1-day ticket is ¥6,000 for adults and a 4-hour ticket ¥5,300 in 2026–27. The 18 December 2026 opening was postponed for lack of snow, so check the resort's site for the opening date.",
  },
  {
    q: "How much are the baths in Kusatsu?",
    a: `Sainokawara open-air bath is ${SAINO}, Goza-no-yu ${GOZA} and Otaki-no-yu ${OTAKI} for adults. The three-bath pass is ${TEGATA} with no expiry. Shirahata-no-yu, Chiyo-no-yu and Jizo-no-yu are free public baths.`,
  },
];

const TITLE = "Kusatsu Onsen from Tokyo: Bus, Train, Day Trip & Skiing";
const H1_LEAD = "Kusatsu Onsen from Tokyo";
const DESCRIPTION =
  "Kusatsu Onsen from Tokyo: the JR bus takes about 4 hours from ¥3,700, the train and bus about 3 hours for ¥6,380. Day trip times, skiing and where to stay.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KusatsuOnsenDayTripPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: H1_LEAD, item: URL },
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
          <span className={styles.breadCurrent}>{H1_LEAD}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            {H1_LEAD} (2026–27): <br />Bus, Train, Day Trip and Skiing
          </h1>
          <p className={styles.heroSubtitle}>
            The hot-spring town built around Yubatake, the steaming field of spring water in its main square —
            four hours from Shinjuku by bus, so the real question is a long day or one night.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Every route with official fares", "Day trip timings", "Winter skiing"].map((t) => (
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
                <p className={styles.verdictStatLabel}>JR highway bus from Shinjuku</p>
                <p className={styles.verdictStatValue}>About 4 hours, {BUS_FROM}–¥4,300</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Train + bus from Ueno</p>
                <p className={styles.verdictStatValue}>About 2h53m, {TRAIN_BUS}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Time in town on a bus day trip</p>
                <p className={styles.verdictStatValue}>About 5h20m (12:08–17:30)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Ski lift 1-day ticket</p>
                <p className={styles.verdictStatValue}>¥6,000 adult</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              <strong>Kusatsu Onsen from Tokyo</strong> is about <strong>4 hours by JR highway bus</strong> (Basta
              Shinjuku 8:05 → Kusatsu Onsen Bus Terminal 12:08) for <strong>{BUS_FROM}–¥4,300</strong>, or about{" "}
              <strong>2 hours 53 minutes by train and bus</strong> — the Limited Express Kusatsu-Shima from Ueno to
              Naganohara-Kusatsuguchi plus a 25-minute JR bus — for <strong>{TRAIN_BUS}</strong> ({KS_FARE} + {LOCAL_BUS}).
              A day trip on the bus gives about <strong>5 hours 20 minutes in town</strong>: the 17:30 bus back reaches
              Shinjuku at 21:35. Read on JR Bus Kanto&apos;s timetable and the Kusatsu tourism association&apos;s
              December 2026 timetable on {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={kusatsuDayBusTourTokyo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Kusatsu Day Bus Tour →
              </KlookLink>
              <KlookLink href={kusatsuHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Kusatsu Onsen Ryokan →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Access */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do You Get From Tokyo to Kusatsu Onsen?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Take the JR highway bus: it runs from Basta Shinjuku and Tokyo Station straight to the bus terminal in
            the middle of town in about four hours, with no change. The train is faster but needs a bus at the end
            and runs only a few times a day; the shinkansen via Karuizawa costs the most but gives the longest day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Time", "One-way fare (adult)", "Departures", "Booking", "Winter / notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={thStyle}>{row.route}</td>
                      <td style={thStyle}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.runs}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.booking}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.winter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}.{" "}
            <a href="http://time.jrbuskanto.co.jp/bk03010.html" target="_blank" rel="noopener">JR Bus Kanto timetable and fares</a>{" "}
            (revised 1 December 2026),{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/ef69498f6741149544c867be64fd805656481386.pdf" target="_blank" rel="noopener">Ueno ⇄ Kusatsu timetable and fares, December 2026</a>{" "}
            and{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/fb1de85ead5bdfe14a59b5bdb2121a996b39740d.pdf" target="_blank" rel="noopener">Tokyo ⇄ Karuizawa ⇄ Kusatsu timetable</a>{" "}
            (Kusatsu Onsen Tourism Association),{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/access/train.php" target="_blank" rel="noopener">kusatsu-onsen.ne.jp/access</a>,{" "}
            <a href="https://www.jreast.co.jp/en/multi/traininformation/kusatsu_shima/" target="_blank" rel="noopener">JR East Kusatsu-Shima</a>.
            The limited express charge is seasonal, so {KS_FARE} is the regular-season figure. Highway bus fares (C to S)
            change by date and departure; the fare calendar is on JR Bus Kanto&apos;s page.
          </p>

          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Booking the bus.</strong> Seats on the Joshu Yumeguri go on sale one month and one day before
            travel, from 10:00, on JR Bus&apos;s Kosoku Bus Net (about 5% cheaper than the window fare), at Basta
            Shinjuku and JR Bus Tokyo Station, or at Lawson and Ministop. The 8:05 and 17:30 buses are the ones a day
            trip needs. If you would rather book the bus and a bath in one go, the Ikebukuro coach tour does both;
            GetYourGuide lists private day tours to Kusatsu from Tokyo.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kusatsuDayBusTourTokyo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Tokyo–Kusatsu day bus tour (Klook) →
            </KlookLink>
            <a href={GYG_KUSATSU} target="_blank" rel={GYG_REL} className={styles.verdictBtn}>
              Kusatsu tours from Tokyo (GetYourGuide) →
            </a>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            How Far Is Kusatsu Onsen From Tokyo?
          </h3>
          <p className={styles.bodyText}>
            199 km by road from Tokyo Station and 185 km from Shinjuku, on JR Bus Kanto&apos;s timetable. From Tokyo
            Station the bus leaves Yaesu South Exit at 8:00 and reaches Kusatsu at 12:02; it comes back to the
            Nihonbashi Exit (the 17:30 from Kusatsu arrives at 22:00).
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            Does the JR TOKYO Wide Pass Help?
          </h3>
          <p className={styles.bodyText}>
            Only on the train legs, and only if Kusatsu is one of several JR days. JR East sells the pass at
            ¥16,000 for three days, and the{" "}
            <Link href="/guides/transport/tokyo-wide-pass" style={linkStyle}>
              Tokyo Wide Pass map
            </Link>{" "}
            runs out along the Agatsuma Line to Ōmae, so the Limited Express Kusatsu-Shima to Naganohara-Kusatsuguchi
            is inside the area, as is the Hokuriku Shinkansen to Karuizawa. The last leg is not: JR East&apos;s terms
            exclude JR buses, the bus from Karuizawa is not JR, and the highway bus is not covered at all (JR East
            pass page and terms, checked 2026-12-15). Which other day trips make up the difference is worked out in
            our{" "}
            <Link href="/guides/transport/tokyo-wide-pass" style={linkStyle}>
              JR Tokyo Wide Pass
            </Link>{" "}
            guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrTokyoWidePass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the JR TOKYO Wide Pass →
            </KlookLink>
          </div>
        </section>

        {/* Day trip */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day or night</span>
          <h2 className={styles.sectionTitle}>Is a Kusatsu Onsen Day Trip From Tokyo Worth It?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes, if two baths, Yubatake and the yumomi show are enough: the bus gives about 5 hours 20 minutes in town
            for eight hours on the road. The shinkansen via Karuizawa stretches the stay to about 6½ hours for roughly
            twice the fare; the limited express leaves under two hours, so it suits an overnight trip better.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Leave Tokyo", "Arrive Kusatsu", "Last useful return", "Time in Kusatsu", "Round trip (adult)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dayCompareRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={thStyle}>{row.route}</td>
                      <td style={thStyle}>{row.leave}</td>
                      <td style={thStyle}>{row.arrive}</td>
                      <td style={thStyle}>{row.back}</td>
                      <td style={thStyle}>{row.stay}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}.{" "}
            <a href="http://time.jrbuskanto.co.jp/bk03010.html" target="_blank" rel="noopener">JR Bus Kanto</a>{" "}
            (times; January 2027 fare calendar),{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/fb1de85ead5bdfe14a59b5bdb2121a996b39740d.pdf" target="_blank" rel="noopener">Karuizawa route timetable</a>,{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/ef69498f6741149544c867be64fd805656481386.pdf" target="_blank" rel="noopener">Ueno route timetable</a>.
            Time in Kusatsu is arrival to the last useful departure, worked out from these timetables.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            A Timed Day Trip on the Bus
          </h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "What", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dayRows.map((row) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={thStyle}>{row.time}</td>
                      <td style={thStyle}>{row.what}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Bus times from JR Bus Kanto ({CHECKED}); bath hours from{" "}
            <a href="https://onsen-kusatsu.com/sainokawara/guide/" target="_blank" rel="noopener">onsen-kusatsu.com</a>{" "}
            and{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/kankou/1090.php" target="_blank" rel="noopener">kusatsu-onsen.ne.jp</a>;
            show times from{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/netsunoyu/show.html" target="_blank" rel="noopener">Netsu-no-yu</a> ({OWN}).
            The clock times between arrival and the bus home are a plan, not an official schedule.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kusatsuDayBusTourTokyo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Day bus tour with bath ticket →
            </KlookLink>
            <KlookLink href={kusatsuOvernightBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Bus tour with one night →
            </KlookLink>
          </div>
        </section>

        {/* Baths */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The baths</span>
          <h2 className={styles.sectionTitle}>How Much Are the Baths in Kusatsu Onsen?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The three big day-use baths cost {SAINO} (Sainokawara open-air bath), {GOZA} (Goza-no-yu) and {OTAKI}{" "}
            (Otaki-no-yu) for adults; the three-bath pass is <strong>{TEGATA}</strong> and never expires. The town&apos;s
            public baths — Shirahata-no-yu, Chiyo-no-yu and Jizo-no-yu — are free.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Bath", "Hours (winter)", "Price (adult / child)", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bathRows.map((row) => (
                    <tr key={row.bath}>
                      <td className={styles.tdProvider} style={thStyle}>{row.bath}</td>
                      <td style={thStyle}>{row.hours}</td>
                      <td className={styles.tdPrice} style={thStyle}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked {OWN}:{" "}
            <a href="https://onsen-kusatsu.com/sainokawara/guide/" target="_blank" rel="noopener">onsen-kusatsu.com (Sainokawara)</a>,{" "}
            <a href="https://onsen-kusatsu.com/tickets/" target="_blank" rel="noopener">onsen-kusatsu.com (pass)</a>,{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/kankou/1092.php" target="_blank" rel="noopener">Otaki-no-yu</a>,{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/kankou/1090.php" target="_blank" rel="noopener">Goza-no-yu</a>,{" "}
            <a href="https://www.kusatsu-onsen.ne.jp/kankou/1097.php" target="_blank" rel="noopener">Shirahata-no-yu</a>.
            Child prices apply from age 3 to primary school. From 1 April the Sainokawara and Goza-no-yu open at 7:00.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            Is the Three-Bath Pass Worth It?
          </h3>
          <p className={styles.bodyText}>
            Only if you will use all three: it saves ¥800 against paying ¥2,900 separately. On a five-hour day trip, two
            of the three plus a free bath is the more realistic plan — and the pass has no expiry, so the third can wait
            for a night in town.
          </p>
        </section>

        {/* Winter and skiing */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>Can You Ski at Kusatsu in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes — Kusatsu Onsen Ski Resort sits just above the town, with a free shuttle from the bus terminal and a
            1-day ticket of ¥6,000 for adults in 2026–27. The planned 18 December opening was put back for lack of
            snow, so check the resort&apos;s site for the first ski day before you book around it.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Kusatsu Onsen Ski Resort 2026–27", "Details"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {skiRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={thStyle}>{row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}.{" "}
            <a href="https://www.932-onsen.com/winter/ryokin/" target="_blank" rel="noopener">932-onsen.com (tickets and rental)</a>,{" "}
            <a href="https://www.932-onsen.com/winter/news/840.php" target="_blank" rel="noopener">opening postponed, 16 Dec 2026</a>,{" "}
            <a href="https://www.932-onsen.com/winter/news/310.php" target="_blank" rel="noopener">free shuttle bus</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>The rest of winter in Kusatsu.</strong> Yubatake has a tree and illumination from{" "}
            <strong>21 November 2026 to 23 February 2027</strong>, lit 17:00 to midnight, so a day visitor on the
            17:30 bus sees only the first half hour. From 1 December the baths open later (Sainokawara 9:00,
            Goza-no-yu 8:00), and the morning yumomi shows move to 10:00, 10:30 and 11:00 (¥700; the 15:30, 16:00
            and 16:30 shows run all year). The
            Shiga-Kusatsu road (Route 292) over to Shiga Kogen is closed from 11 November 2026 to 21 April 2027
            (Kusatsu Onsen Ski Resort notice), so Kusatsu cannot be combined with Shiga Kogen by road. Bring layers
            you can take off fast and shoes with grip — the walks between baths are outdoors in the snow.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            More snow days within reach of Tokyo are in our{" "}
            <Link href="/guides/attractions/tokyo-snow-day-trip" style={linkStyle}>snow day trips from Tokyo</Link>{" "}
            guide; for a ski week, see the{" "}
            <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link>.
          </p>
        </section>

        {/* Ryokan */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Where to stay</span>
          <h2 className={styles.sectionTitle}>Where Should You Stay Overnight in Kusatsu?</h2>
          <p className={styles.bodyText}>
            Stay around Yubatake, within walking distance of the bus terminal, Goza-no-yu and the lit square. A night
            takes eight hours of bus off a single day and adds the illumination (to midnight), an evening at the baths
            (open to 20:00–21:00, the free ones later), the morning yumomi show and, once it opens, a full ski day.
            Fix the room first, then the bus seat for the same dates. Hotel prices change by date, so open a listing
            for the figure on yours.
          </p>
        </section>

        <KlookStayAreas
          heading="Kusatsu Onsen Ryokan on Klook"
          intro="The town-wide hotel search, a small ryokan, and a bus tour that includes the night."
          areas={kusatsuStayAreas}
          mapPlace="kusatsu"
        />

        {/* Trip.com and Agoda beside Klook (plain links, the same attributes as components/HotelStayBlock.tsx). */}
        <section className={styles.bodySection} data-placement="hotel-compare" data-product-type="hotel">
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>Compare the Same Dates on Trip.com and Agoda</h3>
          <p className={styles.bodyText}>
            Both list the Kusatsu Onsen ryokan around Yubatake. Prices are each site&apos;s own and change by date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
              Compare Kusatsu ryokan on Trip.com →
            </a>
            <a href={AGODA} target="_blank" rel="sponsored nofollow noopener" data-partner="agoda" className={styles.verdictBtn}>
              Compare Kusatsu hotels on Agoda →
            </a>
          </div>
        </section>

        <KlookTripPrep
          label="Book on the same trip"
          heading="What to Book for Kusatsu Onsen"
          intro="The day tour or the ryokan, a pass if Kusatsu is one of several JR days, and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={kusatsuTripPrep}
        />

        {/* Which onsen */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Which onsen</span>
          <h2 className={styles.sectionTitle}>Kusatsu, Hakone or Ginzan Onsen From Tokyo?</h2>
          <p className={styles.bodyText}>
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo">Hakone</Link> is the easy day trip — about 80
            minutes from Shinjuku by Romancecar, with ropeways and a lake cruise. Kusatsu is the onsen town itself: Yubatake, free public
            baths and the yumomi show, at four hours each way.{" "}
            <Link href="/guides/attractions/ginzan-onsen-tour">Ginzan Onsen</Link> is the snow-and-gas-lamp street in
            Yamagata, further still. From Osaka, the equivalent walk between baths is{" "}
            <Link href="/guides/attractions/kinosaki-onsen-day-trip">Kinosaki Onsen</Link>. If you want Mt Fuji from
            the bath instead, our guide to the{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view">Kawaguchiko ryokan with a Mt Fuji view</Link>{" "}
            lists the inns and the lakeside baths that take day visitors, from ¥1,000.
          </p>
        </section>

        {/* Kids */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Families</span>
          <h2 className={styles.sectionTitle}>Is Kusatsu OK With Kids?</h2>
          <p className={styles.bodyText}>
            Yes at the big baths, which all sell child tickets (ages 3 to primary school): ¥400 at Sainokawara, ¥450 at
            Goza-no-yu, ¥600 at Otaki-no-yu. Check each ryokan&apos;s age
            rules — the Yoshinoya listing on Klook, for one, does not accept children. Highway bus fares for children are
            half, and the ski resort&apos;s junior 1-day ticket is ¥2,000.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Bus QR tickets, return times and snow notices all reach you on your phone.{" "}
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              See Klook eSIM options →
            </KlookLink>{" "}
            Our <Link href="/guides/esim/best-esim-japan">best eSIM for Japan guide</Link> compares the alternatives.
          </p>
        </section>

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
          heading="Kusatsu Tours and Ryokan on Klook"
          intro="A day coach from Ikebukuro, the same with one night, and a small ryokan. Times, inclusions and room details are on each listing."
          tours={[kusatsuDayBusTourTokyo, kusatsuOvernightBusTour, kusatsuYoshinoyaKlook, kusatsuHotels]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "Hakone Day Trip From Tokyo (2026): Timed Itinerary, Cost and Tours" },
              { href: "/guides/attractions/ginzan-onsen-tour", title: "Ginzan Onsen Tour (2026–27): Day Trip, Winter and Gas Lamps" },
              { href: "/guides/attractions/kinosaki-onsen-day-trip", title: "Kinosaki Onsen Day Trip: From Osaka, Bath Pass & Ryokan" },
              { href: "/guides/attractions/jigokudani-snow-monkey-tour", title: "Jigokudani Snow Monkey Tour" },
              { href: "/guides/attractions/japan-winter-itinerary", title: "Japan Winter Itinerary" },
              { href: "/guides/attractions", title: "More Things to Do in Japan →" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                    <path d="M9 21v-6h6v6" />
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

        <EsimCtaBottom />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>A long day at Yubatake, or a night of baths</h2>
            <p className={styles.ctaBannerDesc}>
              Book the coach day with its bath ticket — or a ryokan, and see the square lit after dark.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={kusatsuDayBusTourTokyo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Day Tour →
              </KlookLink>
              <KlookLink href={kusatsuHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Kusatsu Ryokan →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
