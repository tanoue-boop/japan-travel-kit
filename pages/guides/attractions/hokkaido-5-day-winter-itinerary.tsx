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
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  asahiyamaWinterBluePondTour,
  asahiyamaZooWinterDayTour,
  hokkaidoWinterFiveDaySameDayCards,
  hokkaidoWinterFiveDayTripPrep,
  japanWinterStayAreas,
  jrHokkaidoRailPass,
  newChitoseAirportTransfers,
  nisekoHirafuLiftPassBusTour,
  nisekoLiftTicketGearDelivery,
  nisekoResortShuttleBus,
  nisekoSkiSnowboardRental,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import OtaruTenguyamaLine from "../../../components/OtaruTenguyamaLine";
import Stay22Map from "../../../components/Stay22Map";

/**
 * Five winter days in Hokkaido (December to February), added 30 Nov 2026
 * (task-jtk-20261130-01).
 *
 * Next to its neighbours:
 *  - hokkaido-7-day-itinerary is seven days, all year, with a Furano base;
 *  - sapporo-3-day-itinerary is three days from one Sapporo hotel;
 *  - japan-winter-itinerary is a national February route with Hokkaido as one leg;
 *  - this page is five winter days on the island, as two routes: A (Sapporo, Otaru,
 *    Asahikawa for Asahiyama Zoo and Biei) and B (Sapporo, Otaru, two nights in Niseko).
 *
 * Official reads on 30 Nov 2026 (node fetch):
 *   jrhokkaido.co.jp/global/english/ticket/railpass/   Sapporo-Furano Area Pass ¥11,000 ahead /
 *       ¥12,000 at a station, 4 consecutive days, New Chitose, Sapporo, Otaru, Furano, Biei,
 *       Asahikawa; JR Hokkaido's example Sapporo–Furano return via Asahikawa ¥13,520; Hokkaido
 *       Rail Pass 5 days ¥22,000 ahead (¥23,000 at a station); every limited express reserved-only.
 *   jrhokkaido.co.jp/global/english/ticket/regular/    New Chitose Airport–Sapporo ¥1,230,
 *       Sapporo–Otaru ¥800 (non-reserved; IC card OK), Sapporo–Asahikawa ¥5,440 (Lilac / Kamui),
 *       Asahikawa–Biei ¥680, Asahikawa–Furano ¥1,380.
 *   jrhokkaido.co.jp/global/english/travel/airport.html  33 min to Sapporo and 73 min to Otaru at
 *       fastest; six Airport trains an hour 9:00–16:00; IC cards not usable beyond Otaru.
 *   jrhokkaido.co.jp/global/english/travel/model/winter03.html  Sapporo–Asahikawa 1 hr 25 min on the
 *       Lilac / Kamui, Asahikawa Station–Asahiyama Zoo 40 min by bus.
 *   snowfes.com/news/948.html   2027 Sapporo Snow Festival, 4 (Thu) – 11 (Thu, holiday) Feb 2027,
 *       Odori W1–W11, Tsudome, Susukino.
 *   city.asahikawa.hokkaido.jp/asahiyamazoo/   adult ¥1,000 (d052849); winter opening
 *       11 Nov–29 Dec and 2 Jan–7 Apr 10:30–15:30, last entry 15:00; evening opening 5–7 Feb 2027
 *       to 20:30 (event.html calendar).
 *   eco.mtk.nao.ac.jp/koyomi/dni/  Sapporo sunset: 1 Dec 16:01, 3–15 Dec 16:00, 31 Dec 16:09,
 *       1 Jan 16:10, 31 Jan 16:45, 11 Feb 17:00, 28 Feb 17:22.
 *   niseko.ne.jp/en/getting-to-niseko2/   Niseko ski bus (Chuo Bus, booking required) 12 Dec 2026 –
 *       21 Mar 2027; Sapporo Sta. 7:50 / 9:20 → Hirafu 10:56 / 12:26; Hirafu 8:00 / 9:00 / 10:00 /
 *       15:30 → New Chitose 11:28 / 12:28 / 13:28 / 18:58; ¥6,000 one way, ¥10,000 return; Sapporo →
 *       Otaru 32 min, Otaru → Niseko local about 90 min, "train services are limited"; heavy snow may
 *       delay or cancel buses December–March.
 *   niseko.ne.jp/en/lift/   All Mountain Pass 1 day ¥13,500 peak (24 Dec – 28 Feb), ¥12,600 regular
 *       (12–23 Dec, 1–22 Mar); 2 days ¥26,500 / ¥24,700.
 *
 * Not printed: a JR Sapporo–Kutchan / Niseko fare (JR Hokkaido's English fare table does not list
 * it), an Asahikawa–Biei journey time, and any "most-suspended line" list — JR Hokkaido publishes no
 * such ranking. No Klook price. No Klook ad id (spare is empty), so links use ?aid=119070.
 */

const ROUTE = "/guides/attractions/hokkaido-5-day-winter-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const TODAY = checkedLabel("2026-11-30");

const AIRPORT = "¥1,230";
const OTARU = "¥800";
const ASAHIKAWA = "¥5,440";
const AREA_PASS = "¥11,000";
const RAIL_PASS_5 = "¥22,000";
const SKI_BUS = "¥6,000";

const PASS_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html";
const FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html";
const AIRPORT_URL = "https://www.jrhokkaido.co.jp/global/english/travel/airport.html";
const MODEL_URL = "https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html";
const SNOWFES_URL = "https://www.snowfes.com/news/948.html";
const ZOO_URL = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/event/event.html";
const ZOO_FEE_URL = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html";
const SUN_URL = "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s0012.html";
const NISEKO_ACCESS_URL = "https://www.niseko.ne.jp/en/getting-to-niseko2/";
const NISEKO_LIFT_URL = "https://www.niseko.ne.jp/en/lift/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Stop = { day: string; time: string; place: string; move: string; book: string };

/** Route A: Sapporo, Otaru, Asahikawa (Asahiyama Zoo) and Biei. 4 nights in Sapporo. */
const routeA: Stop[] = [
  { day: "Day 1", time: "Afternoon", place: "Land at New Chitose; check in near Sapporo Station; Odori and Susukino after dark", move: `Rapid Airport, 33–43 min, ${AIRPORT}`, book: "Hotel: yes. Train: no (IC card)" },
  { day: "Day 2", time: "9:00–21:00", place: "Sapporo: Odori Park, the TV Tower, Nijo Market; the Snow Festival sites on 4–11 Feb 2027", move: "Subway or on foot", book: "No — the festival is free" },
  { day: "Day 3", time: "10:00–19:00", place: "Otaru: the canal, Sakaimachi street, the canal lamps after dark", move: `JR Rapid, about 32 min, ${OTARU} each way`, book: "No (IC card), or a coach day tour" },
  { day: "Day 4", time: "8:00–19:30", place: "Asahiyama Zoo (10:30–15:30, last entry 15:00; ¥1,000), then Biei's Blue Pond light-up by tour", move: `Ltd. Exp. Lilac / Kamui, 1 hr 25 min, ${ASAHIKAWA} each way; bus 40 min to the zoo`, book: "Yes — a seat ticket (all reserved), or the tour" },
  { day: "Day 5", time: "Morning", place: "Sapporo, then New Chitose and out", move: `Rapid Airport, ${AIRPORT}`, book: "No" },
];

/** Route B: Sapporo, Otaru, then two nights in Niseko and out from Niseko to the airport. */
const routeB: Stop[] = [
  { day: "Day 1", time: "Afternoon", place: "Land at New Chitose; check in near Sapporo Station; Odori and Susukino after dark", move: `Rapid Airport, 33–43 min, ${AIRPORT}`, book: "Hotel: yes" },
  { day: "Day 2", time: "10:00–21:00", place: "Otaru by day, back for an evening in Sapporo (the Snow Festival sites on 4–11 Feb 2027)", move: `JR Rapid, about 32 min, ${OTARU} each way`, book: "No" },
  { day: "Day 3", time: "7:50–16:00", place: "Ski bus to Niseko Grand Hirafu (arr. 10:56), half a day on the slopes", move: `Niseko ski bus from Sapporo Sta. North Gate, ${SKI_BUS}`, book: "Yes — the bus (seats fill late Dec–early Jan), rental, Niseko hotel" },
  { day: "Day 4", time: "8:30–16:00", place: "A full day on the Niseko United slopes (Hirafu, Hanazono, Village, Annupuri)", move: "On skis; the resort shuttle between areas", book: "Lift pass (¥13,500 a day at peak)" },
  { day: "Day 5", time: "8:00–11:28", place: "Ski bus straight to New Chitose; fly out in the afternoon", move: `Hirafu 8:00 / 9:00 / 10:00 → airport 11:28 / 12:28 / 13:28, ${SKI_BUS}`, book: "Yes — the bus" },
];

type PassRow = { trip: string; normal: string; pass: string; verdict: string };

/** Same figures as hokkaido-rail-pass and sapporo-furano-area-pass. */
const passRows: PassRow[] = [
  { trip: "Route A, Days 1–4 (airport in, Otaru return, Asahikawa return)", normal: `${AIRPORT} + ¥1,600 + ¥10,880 = ¥13,710`, pass: `Sapporo-Furano Area Pass ${AREA_PASS}`, verdict: "Area pass saves ¥2,710 — buy it" },
  { trip: "Route A, all 5 days (add the ¥1,230 airport train out)", normal: "¥14,940", pass: `Hokkaido Rail Pass 5 days ${RAIL_PASS_5}`, verdict: "Rail Pass loses ¥7,060" },
  { trip: "Route A + Asahikawa–Biei return by local train", normal: "¥14,940 + ¥1,360 = ¥16,300", pass: `Area pass ${AREA_PASS} + ¥1,230 airport out = ¥12,230`, verdict: "Area pass saves ¥4,070" },
  { trip: "JR Hokkaido's own example: Sapporo–Furano return via Asahikawa", normal: "¥13,520", pass: `Sapporo-Furano Area Pass ${AREA_PASS}`, verdict: "Area pass saves ¥2,520" },
  { trip: "Route B (airport in, Otaru return; Niseko by bus)", normal: `${AIRPORT} + ¥1,600 = ¥2,830 of JR`, pass: `Area pass ${AREA_PASS}`, verdict: "No pass — the ski buses (2 × ¥6,000) are not JR" },
];

type WinterRow = { what: string; detail: string; source: ReactNode };

const winterRows: WinterRow[] = [
  { what: "Sunset in Sapporo", detail: "16:00–16:09 through December, 16:10 on 1 Jan, 16:45 on 31 Jan, 17:00 on 11 Feb, 17:22 on 28 Feb. Plan outdoor sights before about 15:30 in December", source: ext(SUN_URL, "NAOJ (eco.mtk.nao.ac.jp)") },
  { what: "Asahiyama Zoo winter hours", detail: "10:30–15:30, last entry 15:00; closed 30 Dec – 1 Jan; open to 20:30 on 5–7 Feb 2027", source: ext(ZOO_URL, "city.asahikawa.hokkaido.jp") },
  { what: "Niseko buses", detail: "Heavy snow may delay or cancel buses December to March. Book the ski bus at least 3 days ahead; seats fill late December to early January", source: ext(NISEKO_ACCESS_URL, "niseko.ne.jp") },
  { what: "Otaru → Niseko by train", detail: "About 90 min on a local train, and \"train services are limited\". IC cards do not work beyond Otaru — buy a paper ticket", source: <>{ext(NISEKO_ACCESS_URL, "niseko.ne.jp")}, {ext(AIRPORT_URL, "jrhokkaido.co.jp")}</> },
  { what: "Limited expresses (Lilac, Kamui)", detail: "All seats reserved; get the seat ticket before boarding — it cannot be assigned on the train", source: ext(PASS_URL, "jrhokkaido.co.jp") },
];

const faqItems = [
  {
    q: "Is 5 days enough for Hokkaido in winter?",
    a: "Enough for Sapporo, Otaru and one of Asahikawa (Asahiyama Zoo and Biei) or Niseko, not for both. Sapporo to Asahikawa is 1 hr 25 min by limited express and Sapporo to Niseko Grand Hirafu about 3 hours on the ski bus, and Sapporo's sun sets at about 16:00 in December, so each of those is a full day.",
  },
  {
    q: "What is the best 5-day Hokkaido winter itinerary?",
    a: "Without skiing: Sapporo (Day 1–2), Otaru (Day 3), Asahiyama Zoo and Biei (Day 4), out on Day 5, all from one Sapporo hotel, about ¥14,940 in JR fares or ¥12,230 with the Sapporo-Furano Area Pass. With skiing: Sapporo and Otaru (Day 1–2), the ski bus to Niseko on Day 3, a full ski day on Day 4, and the ski bus straight to New Chitose on Day 5.",
  },
  {
    q: "Do I need a rail pass for Hokkaido in winter?",
    a: "On the Asahiyama route, buy the 4-day Sapporo-Furano Area Pass (¥11,000 bought ahead): the airport train, the Otaru return and the Asahikawa return cost ¥13,710 at normal fares. The 5-day Hokkaido Rail Pass (¥22,000) does not pay on either route. On the Niseko route, skip passes: JR is only ¥2,830 and the ski buses are ¥6,000 each way. JR Hokkaido prices, checked 30 November 2026.",
  },
  {
    q: "Can I ski and sightsee in 5 days in Hokkaido?",
    a: "Yes. Spend Days 1–2 in Sapporo and Otaru, then take the Niseko ski bus from Sapporo Station at 7:50 (Grand Hirafu 10:56) on Day 3, ski Day 4, and ride the 8:00, 9:00 or 10:00 bus from Hirafu straight to New Chitose on Day 5. A one-day Niseko United pass is ¥13,500 at peak (24 Dec – 28 Feb).",
  },
  {
    q: "When is the Sapporo Snow Festival 2027?",
    a: "4 to 11 February 2027, at the Odori site (West 1 to West 11), Tsudome and Susukino, according to the festival committee. Entry to the sites is free; book Sapporo rooms for those dates first.",
  },
];

const TITLE = "5-Day Hokkaido Winter Itinerary (2026-27): 2 Routes & Costs";
const DESCRIPTION =
  "5 days in Hokkaido in winter: Sapporo, Otaru and Asahiyama Zoo, or Sapporo, Otaru and Niseko skiing. Timed days, JR fares, ¥11,000 pass maths, sunsets.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/hokkaido-7-day-itinerary", title: "Hokkaido 7 Day Itinerary, Winter 2026–27" },
  { href: "/guides/attractions/sapporo-3-day-itinerary", title: "Sapporo 3-Day Itinerary (Winter)" },
  { href: "/guides/attractions/japan-winter-itinerary", title: "Japan Winter Itinerary: 12 Days" },
  { href: "/guides/attractions/hokkaido-winter-tours", title: "Hokkaido Winter Tours From Sapporo" },
  { href: "/guides/transport/sapporo-furano-area-pass", title: "Sapporo-Furano Area Pass" },
  { href: "/guides/transport/sapporo-to-niseko-transfer", title: "Sapporo to Niseko: Bus vs Train vs Shuttle" },
  { href: "/guides/attractions/niseko-lift-ticket", title: "Niseko Lift Pass 2026-27: All Mountain, One Resort & Night" },
  { href: "/guides/attractions/sapporo-snow-festival-tours", title: "Sapporo Snow Festival 2027" },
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
const stopHead = ["Day", "Time", "Where", "Getting there", "Book ahead?"];
const stopRows = (stops: Stop[]) => stops.map((s) => [s.day, s.time, s.place, s.move, s.book]);
const btn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function Hokkaido5DayWinterItineraryPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Hokkaido 5-Day Winter Itinerary", item: URL },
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
          <span className={styles.breadCurrent}>Hokkaido 5-Day Winter Itinerary</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            5-Day Hokkaido Winter Itinerary: <br />Asahiyama Zoo or Niseko Skiing
          </h1>
          <p className={styles.heroSubtitle}>
            Five days from December to February, from one Sapporo hotel or with two nights on the slopes — timed day by
            day, with the rail-pass arithmetic on JR Hokkaido&apos;s own fares.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official fares & times, dated", "Snow Festival 4–11 Feb 2027"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Route A: zoo & Biei</p>
                <p className={styles.verdictStatValue}>¥14,940 JR, or ¥12,230 with the area pass</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Route B: Niseko ski</p>
                <p className={styles.verdictStatValue}>¥2,830 JR + 2 ski buses at {SKI_BUS}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Sapporo Snow Festival</p>
                <p className={styles.verdictStatValue}>4–11 Feb 2027, free</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A <strong>5-day Hokkaido winter itinerary</strong> fits one of two routes from a Sapporo hotel.{" "}
              <strong>Route A</strong> (Sapporo, Otaru, Asahikawa for Asahiyama Zoo and Biei) costs{" "}
              <strong>¥14,940 in JR fares</strong> — Sapporo to Asahikawa is <strong>1 hr 25 min and {ASAHIKAWA}</strong>{" "}
              each way — or <strong>¥12,230</strong> with the 4-day <strong>Sapporo-Furano Area Pass at {AREA_PASS}</strong>,
              while the 5-day <strong>Hokkaido Rail Pass at {RAIL_PASS_5}</strong> does not pay.{" "}
              <strong>Route B</strong> (Sapporo, Otaru, two nights in Niseko) uses the Niseko ski bus, about 3 hours and{" "}
              <strong>{SKI_BUS}</strong> each way, so no rail pass pays on it. The{" "}
              <strong>2027 Sapporo Snow Festival runs 4 to 11 February</strong> at Odori, Tsudome and Susukino (JR
              Hokkaido, niseko.ne.jp and snowfes.com, {TODAY}).
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              With a week, use the <Link href="/guides/attractions/hokkaido-7-day-itinerary">7-day Hokkaido itinerary</Link>{" "}
              (two nights in Furano); with three nights, the{" "}
              <Link href="/guides/attractions/sapporo-3-day-itinerary">Sapporo 3-day itinerary</Link>; with Hokkaido as one
              leg of a longer trip, the <Link href="/guides/attractions/japan-winter-itinerary">Japan winter itinerary</Link>.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={asahiyamaWinterBluePondTour.url} {...btn} className={styles.verdictBtn}>
                Asahiyama + Blue Pond tour →
              </KlookLink>
              <KlookLink href={japanWinterStayAreas[6].url} {...btn} className={styles.verdictBtn}>
                Sapporo Station hotels →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="Book before you fly"
          heading="What Should You Book for 5 Winter Days in Hokkaido?"
          intro="The winter day tours, the Niseko rental and rooms, data, the airport and ski-bus transfers and the area pass. Klook prices change by date, so open a listing for the figure on your dates."
          items={hokkaidoWinterFiveDayTripPrep}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Route A</span>
          <h2 className={styles.sectionTitle}>What Is the Best 5-Day Hokkaido Winter Itinerary?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Without skiing, Route A: four nights at Sapporo Station and day trips to Otaru and Asahikawa, ending at
            Asahiyama Zoo and Biei&apos;s Blue Pond after dark. Every leg is a JR train from the same station, and the
            zoo&apos;s 15:00 last entry is the one time on the route that cannot slip.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(routeA)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — fares on {ext(FARE_URL, "jrhokkaido.co.jp/global/english/ticket/regular/")}, airport
            times on {ext(AIRPORT_URL, "the JR Hokkaido airport page")}, Asahikawa 1 hr 25 min and the 40-minute zoo bus
            on {ext(MODEL_URL, "JR Hokkaido's winter model route")}; zoo hours on {ext(ZOO_URL, "the Asahiyama Zoo calendar")}{" "}
            and the ¥1,000 adult fee on {ext(ZOO_FEE_URL, "its fee page")}. Times of day are a planning guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asahiyamaZooWinterDayTour.url} {...btn} className={styles.pickCta}>
              Asahiyama winter day trip →
            </KlookLink>
            <KlookLink href={otaruSnowParkDayTour.url} {...btn} className={styles.pickCta}>
              Otaru winter day tour →
            </KlookLink>
            <KlookLink href={newChitoseAirportTransfers.url} {...btn} className={styles.pickCta}>
              New Chitose transfers →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Day 4 by train is the zoo only: the Blue Pond and the Biei hills are where a coach day earns its price. Our{" "}
            <Link href="/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">Asahiyama Zoo day trip</Link> guide compares
            the two, and the <Link href="/guides/attractions/otaru-day-trip-from-sapporo">Otaru day trip</Link> guide times
            Day 3. For the hotel, <Link href="/guides/attractions/where-to-stay-in-sapporo">where to stay in Sapporo</Link>{" "}
            compares Sapporo Station, Odori and Susukino.
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-otaru. */}
          <OtaruTenguyamaLine />

          <h3 className={styles.sectionTitle} style={h3}>Route B: Sapporo, Otaru and two nights in Niseko</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For a trip with skiing: two nights in Sapporo, then the Niseko ski bus from Sapporo Station and two nights
            at the slopes, and the ski bus from Hirafu straight to New Chitose on the last morning, so there is no return
            to Sapporo.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(routeB)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — ski bus times, the {SKI_BUS} one-way fare (¥10,000 return) and the 12 December 2026
            start on {ext(NISEKO_ACCESS_URL, "niseko.ne.jp/en/getting-to-niseko2/")}; lift prices on{" "}
            {ext(NISEKO_LIFT_URL, "niseko.ne.jp/en/lift/")}; JR fares on {ext(FARE_URL, "jrhokkaido.co.jp")}. Every
            bus, its stops and the other operators are in our{" "}
            <Link href="/guides/transport/sapporo-to-niseko-transfer">Sapporo to Niseko bus</Link> guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nisekoResortShuttleBus.url} {...btn} className={styles.pickCta}>
              Niseko shuttle bus →
            </KlookLink>
            <KlookLink href={nisekoSkiSnowboardRental.url} {...btn} className={styles.pickCta}>
              Niseko ski rental →
            </KlookLink>
            <KlookLink href={japanWinterStayAreas[7].url} {...btn} className={styles.pickCta}>
              Niseko hotels →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Which Niseko village to sleep in — Grand Hirafu, Niseko Village, Annupuri or Kutchan — is in{" "}
            <Link href="/guides/attractions/where-to-stay-in-niseko">where to stay in Niseko</Link>. To spend
            all five days on the snow instead — three ski days across the four areas — see the{" "}
            <Link href="/guides/attractions/niseko-5-day-itinerary">Niseko itinerary</Link>. For a resort night
            without Niseko, the <Link href="/guides/attractions/tomamu-ice-village">Tomamu Ice Village</Link> (20
            December – 10 March, 17:00–22:00, free for Tomamu hotel guests) is about 100 minutes from Sapporo on the
            limited express Tokachi or Ozora.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Passes</span>
          <h2 className={styles.sectionTitle}>Do I Need a Rail Pass for Hokkaido in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            On Route A, yes — the 4-day Sapporo-Furano Area Pass ({AREA_PASS} bought ahead, ¥12,000 at a station) saves
            ¥2,710 on Days 1–4. On Route B, no: the JR legs are only ¥2,830, and the 5-day Hokkaido Rail Pass ({RAIL_PASS_5})
            pays on neither route.
          </p>
          <SimpleTable
            head={["Trip", "Normal fares", "With a pass", "Verdict"]}
            rows={passRows.map((r) => [r.trip, r.normal, r.pass, r.verdict])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — pass prices and JR Hokkaido&apos;s ¥13,520 example on{" "}
            {ext(PASS_URL, "jrhokkaido.co.jp/global/english/ticket/railpass/")}; one-way fares (airport {AIRPORT}, Otaru{" "}
            {OTARU}, Asahikawa {ASAHIKAWA} reserved, Asahikawa–Biei ¥680) on {ext(FARE_URL, "the regular fare page")}. The
            area pass covers New Chitose, Sapporo, Otaru, Asahikawa, Biei and Furano for 4 consecutive days, not the
            Sapporo subway or JR Hokkaido buses. The same figures are in our{" "}
            <Link href="/guides/transport/sapporo-furano-area-pass">Sapporo-Furano Area Pass</Link> and{" "}
            <Link href="/guides/transport/hokkaido-rail-pass">Hokkaido Rail Pass</Link> guides.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={sapporoFuranoAreaPass.url} {...btn} className={styles.pickCta}>
              Sapporo-Furano Area Pass →
            </KlookLink>
            <KlookLink href={jrHokkaidoRailPass.url} {...btn} className={styles.pickCta}>
              JR Hokkaido Rail Pass →
            </KlookLink>
          </div>
          <Stay22Map place="sapporoStation" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Skiing</span>
          <h2 className={styles.sectionTitle}>Can I Ski and Sightsee in 5 Days?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes — Route B gives Sapporo and Otaru two days and Niseko a half day and a full day. A one-day Niseko United
            All Mountain Pass is ¥13,500 at peak (24 December – 28 February) and ¥12,600 in the regular season (12–23
            December, 1–22 March); two days are ¥26,500 and ¥24,700.
          </p>
          <SimpleTable
            head={["Ski option", "Time from Sapporo", "Cost", "Nights to move"]}
            rows={[
              ["Two nights in Niseko (Route B)", "Ski bus, Sapporo 7:50 → Hirafu 10:56", `${SKI_BUS} each way + ¥13,500 a day lift (peak)`, "One — Sapporo to Niseko"],
              ["Grand Hirafu day from Sapporo", "Ski bus 7:50 → 10:56, back 14:39 → 17:45", "¥10,000 bus return + lift", "None"],
              ["Lift pass + bus tour (Klook)", "Coach from central Sapporo, 6 hours on Hirafu", "One booking on Klook", "None"],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — lift prices on {ext(NISEKO_LIFT_URL, "niseko.ne.jp/en/lift/")}; ski bus times and
            fares on {ext(NISEKO_ACCESS_URL, "niseko.ne.jp/en/getting-to-niseko2/")}. All seasons and child rates are on our{" "}
            <Link href="/guides/attractions/niseko-lift-ticket">Niseko lift pass</Link> page; for a closer slope, see{" "}
            <Link href="/guides/attractions/sapporo-ski-day-trip">Sapporo ski day trip</Link> and{" "}
            <Link href="/guides/attractions/sapporo-teine-lift-ticket">Sapporo Teine lift tickets</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nisekoHirafuLiftPassBusTour.url} {...btn} className={styles.pickCta}>
              Hirafu lift pass + bus →
            </KlookLink>
            <KlookLink href={nisekoLiftTicketGearDelivery.url} {...btn} className={styles.pickCta}>
              Niseko lift ticket + gear delivery →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="Book with the pass or the lift ticket" cards={hokkaidoWinterFiveDaySameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>What Should You Know About Hokkaido in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The short day is the constraint: Sapporo&apos;s sun sets at about 16:00 in December and 16:45 at the end of
            January, so put the outdoor sights first and the lit canal, the festival and Susukino after dark.
          </p>
          <SimpleTable
            head={["Winter check", "What the official source says", "Source"]}
            rows={winterRows.map((r) => [r.what, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30. Sunset times are for Sapporo from the National Astronomical Observatory of Japan
            (December 2026 to February 2027 tables). JR Hokkaido does not publish a list of the lines most often suspended;
            check its operation information on the morning of a long journey.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Length</span>
          <h2 className={styles.sectionTitle}>Is 5 Days Enough for Hokkaido in Winter?</h2>
          <p className={styles.bodyText}>
            Enough for Sapporo, Otaru and one more place — Asahikawa or Niseko — not both: each is a full day out of
            Sapporo, and the December sun sets at 16:00. Furano and eastern Hokkaido need the{" "}
            <Link href="/guides/attractions/hokkaido-7-day-itinerary">7-day route</Link>. For the Snow Festival week
            (4–11 February 2027, {ext(SNOWFES_URL, "snowfes.com")}), book the Sapporo rooms first; our{" "}
            <Link href="/guides/attractions/sapporo-snow-festival-tours">Sapporo Snow Festival 2027</Link> guide has the dates, free sites
            and the night lighting, the{" "}
            <Link href="/guides/attractions/sapporo-snow-festival-itinerary">Sapporo Snow Festival itinerary</Link> fits the
            festival and Otaru&apos;s Snow Light Path into three days, and<Link href="/guides/attractions/hokkaido-winter-tours">Hokkaido winter tours</Link>{" "}
            compares the day tours from Sapporo. Arriving? See{" "}
            <Link href="/guides/transport/new-chitose-airport-to-sapporo">New Chitose Airport to Sapporo</Link>.
          </p>
        </section>

        <BookingEsimCard lead="Seat tickets, the ski-bus booking and the snow-delay notices all reach you on your phone — get mobile data before you land at New Chitose." />

        <KlookTourPicks
          heading="Winter Day Tours for the Five Days"
          intro="The Asahiyama days, an Otaru coach day and a Niseko ski day from Sapporo. Klook prices and running dates change by date, so open a listing for your day."
          tours={[asahiyamaWinterBluePondTour, asahiyamaZooWinterDayTour, otaruSnowParkDayTour, nisekoHirafuLiftPassBusTour]}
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
            <h2 className={styles.ctaBannerTitle}>Five winter days, one Sapporo hotel or two nights on the snow</h2>
            <p className={styles.ctaBannerDesc}>
              Book the rooms and the Asahiyama day or the Niseko bus first; the JR trains need only a seat ticket.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={japanWinterStayAreas[6].url} {...btn} className={styles.ctaBannerBtn}>
                Sapporo Station hotels →
              </KlookLink>
              <KlookLink href={japanWinterStayAreas[7].url} {...btn} className={styles.ctaBannerBtn}>
                Niseko hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
