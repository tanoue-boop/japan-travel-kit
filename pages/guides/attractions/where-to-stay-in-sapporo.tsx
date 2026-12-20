import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import HotelStayBlock from "../../../components/HotelStayBlock";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../lib/hotel-stay";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";
import {
  newChitoseAirportTransfers,
  otaruSnowParkDayTour,
  sapporoSnowFestivalStayAreas,
  whereToStaySapporoTripPrep,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

/**
 * Where to Stay in Sapporo, added 29 Nov 2026 (task-jtk-20261129-02).
 *
 * The same shape as where-to-stay-in-tokyo / osaka / kyoto: areas compared on the
 * stations under them, no hotel names, no room impressions and no nightly rates.
 * It is the hotel page behind new-chitose-airport-to-sapporo, sapporo-3-day-itinerary
 * and sapporo-snow-festival-tours.
 *
 * Read on 29 Nov 2026 (node fetch unless noted):
 *   snowfes.com/  and /news/948.html (notice of 13 Jul 2026)  2027 Sapporo Snow Festival
 *     (77th) 4 Feb (Thu) – 11 Feb (Thu, holiday) 2027, 8 days; Odori site West 1 to West
 *     11 chome; Susukino site Ekimae-dori from South 4 to South 6; Tsudome.
 *   snowfes.com/faq/  Odori: Odori Station (Namboku, Tozai, Toho lines); Susukino:
 *     Susukino Station (Namboku); Tsudome: shuttle bus from Sakaemachi (Toho) or about
 *     15 min on foot; Odori lit to 22:00, Susukino to 23:00 (22:00 on the last day),
 *     Tsudome 10:00–16:00; all sites free; to New Chitose about 1 hr 10 min by bus from
 *     Odori Park and about 1 hr by JR from Sapporo Station.
 *   sapporo-chikamichi.jp/about/  Sapporo Ekimae-dori underground walkway (Chi-ka-ho)
 *     links the Sapporo Station area with Odori, about 520 m.
 *   sapporo.travel/en/info/about/transportation/  Rapid Airport 37 min (Special Rapid
 *     33 min), roughly every 12 min; airport buses every 10–15 min, about 70 min to
 *     central Sapporo.
 *   jrhokkaido.co.jp/global/english/ticket/regular/  New Chitose Airport–Sapporo ¥1,230,
 *     New Chitose Airport–Otaru ¥2,040, Sapporo–Otaru ¥800 (non-reserved).
 *   jrhokkaido.co.jp/global/english/travel/airport.html  "73 mins to Otaru (fastest)";
 *     some trains run through from the airport to Otaru.
 *   city.sapporo.jp/s373/193542.html (updated 1 Oct 2026)  Sapporo's anti-touting
 *     ordinance, in force from 1 Jul 2022: touting banned on public streets inside Kita
 *     8-jo, Nishi 7-chome, Minami 7-jo and Sosei-gawa-dori; south of Minami 3-jo even in
 *     front of the tout's own premises; fines up to ¥50,000 and published names.
 * Carried from new-chitose-airport-to-sapporo (28 Nov 2026): airport bus ¥1,500, stops
 * at Susukino and Odori; from 11 Dec 2026 a Susukino → airport direct of about 1 hr 2 min
 * (hokto.co.jp/information/49138/). Otaru 35 min by Rapid Airport and the Otaru Snow
 * Light Path 6–13 Feb 2027 are the figures sapporo-3-day-itinerary carries with their
 * dates (16 Nov and 6 Nov 2026).
 * No Klook price, no hotel name, no "book X weeks ahead" figure: none is published.
 */

const CHECKED = checkedLabel("2026-11-29");
const BUS_CHECKED = checkedLabel("2026-11-28");

const ROUTE = "/guides/attractions/where-to-stay-in-sapporo";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const SNOWFES_URL = "https://www.snowfes.com/news/948.html";
const SNOWFES_FAQ_URL = "https://www.snowfes.com/faq/";
const CHIKAHO_URL = "https://www.sapporo-chikamichi.jp/about/";
const TRAVEL_URL = "https://www.sapporo.travel/en/info/about/transportation/";
const JR_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JR_AIRPORT_URL = "https://www.jrhokkaido.co.jp/global/english/travel/airport.html";
const HOKUTO_URL = "https://www.hokto.co.jp/information/49138/";
const TOUT_URL = "https://www.city.sapporo.jp/s373/193542.html";

const TRIPCOM = tripcomHotelListUrl("sapporo", "where-to-stay-in-sapporo");
const ODORI_HOTELS = hotelAreaUrl(HOTEL_AREAS.odori, "en");
const STATION_HOTELS = hotelAreaUrl(HOTEL_AREAS.sapporoStation, "en");
const SUSUKINO_HOTELS = hotelAreaUrl(HOTEL_AREAS.susukino, "en");
const OTARU_HOTELS = sapporoSnowFestivalStayAreas[2].url;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type AreaRow = { area: string; who: string; station: string; airport: string; festival: string };

/** The comparison table. First row is the answer. */
const areaRows: AreaRow[] = [
  {
    area: "Odori",
    who: "First trips, winter and the Snow Festival — the centre of the subway map",
    station: "1 subway stop (Namboku or Toho Line), or about 520 m through the Chi-ka-ho underground walkway",
    airport: "Airport bus stops at Odori (about 70 min to central Sapporo, ¥1,500); or JR to Sapporo, 37 min, then 1 stop",
    festival: "On the Odori site (Odori Park, West 1–11); Susukino site 1 stop",
  },
  {
    area: "Sapporo Station",
    who: "First trips, day trips by JR, ski and tour pick-ups, early flights",
    station: "At the station",
    airport: "JR Rapid Airport 37 min (Special Rapid 33 min), ¥1,230; airport bus to Sapporo Station-mae",
    festival: "Odori site about 520 m underground, or 1 subway stop",
  },
  {
    area: "Susukino",
    who: "Dinner and nightlife on foot; the Susukino ice sculptures outside the door",
    station: "2 subway stops (Namboku Line)",
    airport: "Airport bus stops at Susukino; from 11 Dec 2026 a Susukino → airport direct of about 1 hr 2 min",
    festival: "On the Susukino site (Ekimae-dori, South 4–6); Odori site 1 stop",
  },
  {
    area: "Otaru (alternative)",
    who: "A quieter night by the canal, or when central Sapporo is full",
    station: "JR about 35 min, ¥800",
    airport: "Rapid Airport through to Otaru, 73 min at fastest, ¥2,040",
    festival: "JR back to Sapporo (about 35 min), then the subway",
  },
];

const faqItems = [
  {
    q: "Where is the best area to stay in Sapporo?",
    a: `Odori or Sapporo Station for a first trip, Susukino for nightlife. Odori Station is one subway stop from Sapporo Station, or about 520 m through the Chi-ka-ho underground walkway, and the JR Rapid Airport reaches Sapporo Station from New Chitose in 37 minutes for ¥1,230. Susukino is two stops south on the Namboku Line. Checked ${CHECKED}.`,
  },
  {
    q: "Where should I stay for the Sapporo Snow Festival?",
    a: `Odori. The 2027 Sapporo Snow Festival runs from 4 to 11 February 2027, and its main site is Odori Park itself, from West 1 to West 11 chome, lit until 22:00. Susukino is the second choice — the ice sculptures line Ekimae-dori from South 4 to South 6, lit until 23:00. Sapporo Station is the third, about 520 m from Odori underground. Festival week is when central hotels fill first, so check those dates earliest.`,
  },
  {
    q: "Is Susukino safe to stay in?",
    a: "Susukino is Sapporo's nightlife district, and hotels on its main streets are an ordinary base. The issue to know is touts: Sapporo's anti-touting ordinance, in force since 1 July 2022, bans touting on public streets across central Sapporo and, south of Minami 3-jo, even in front of a tout's own premises, with fines of up to ¥50,000. Do not follow anyone who approaches you on the street into a bar.",
  },
  {
    q: "Should I stay in Sapporo or Otaru?",
    a: "Sapporo for most trips, with Otaru as a day trip: JR runs Sapporo to Otaru in about 35 minutes for ¥800 each way, no booking needed. A night in Otaru pays off for the Snow Light Path in February or a quieter evening by the canal; the Rapid Airport runs through from New Chitose to Otaru in 73 minutes at fastest.",
  },
  {
    q: "How far is Sapporo Station from Odori?",
    a: "One subway stop, or about 520 m on foot through the Sapporo Ekimae-dori underground walkway (Chi-ka-ho), which keeps you out of the snow between the station and Odori. Susukino is one more stop south on the Namboku Line.",
  },
];

// 54 characters; the brand does not fit inside 60.
const TITLE = "Where to Stay in Sapporo: Odori vs Station vs Susukino";
const DESCRIPTION =
  "Where to stay in Sapporo: Odori or Sapporo Station for a first trip (37 min from New Chitose by JR), Susukino for nightlife, Odori for the Snow Festival.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/new-chitose-airport-to-sapporo", title: "New Chitose Airport to Sapporo: Train vs Bus" },
  { href: "/guides/attractions/sapporo-3-day-itinerary", title: "Sapporo 3 Day Itinerary" },
  { href: "/guides/attractions/sapporo-snow-festival-tours", title: "Sapporo Snow Festival 2027" },
  { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "Otaru Day Trip from Sapporo" },
  { href: "/guides/attractions/where-to-stay-in-niseko", title: "Where to Stay in Niseko" },
  { href: "/guides/attractions/hokkaido-winter-tours", title: "Hokkaido Winter Tours" },
  { href: "/guides/attractions/hokkaido-7-day-itinerary", title: "Hokkaido 7 Day Itinerary" },
  { href: "/guides/attractions/sapporo-ski-day-trip", title: "Sapporo Ski Day Trip" },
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
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function WhereToStayInSapporoPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Where to Stay in Sapporo", item: URL },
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
          <span className={styles.breadCurrent}>Where to Stay in Sapporo</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Where to Stay in Sapporo: <br />Odori vs Sapporo Station vs Susukino
          </h1>
          <p className={styles.heroSubtitle}>
            Three central areas, compared on the subway, the airport train and the Snow Festival sites — plus Otaru,
            for when the city is full.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "3 areas + Otaru", "2027 Snow Festival dates"].map((t) => (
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
                <p className={styles.verdictStatLabel}>First trip, winter</p>
                <p className={styles.verdictStatValue}>Odori or Sapporo Station</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Nightlife</p>
                <p className={styles.verdictStatValue}>Susukino, 2 stops south</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Snow Festival 4–11 Feb 2027</p>
                <p className={styles.verdictStatValue}>Odori — the main site</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              <strong>Where to stay in Sapporo</strong>: <strong>Odori</strong> or <strong>Sapporo Station</strong> for
              a first trip, and <strong>Susukino</strong> for nightlife. Sapporo Station is <strong>37 minutes</strong>{" "}
              from New Chitose Airport on the JR Rapid Airport for <strong>¥1,230</strong>, Odori is one subway stop
              (about 520 m underground) from the station, and Susukino is two stops south. The 2027 Sapporo Snow
              Festival runs from <strong>4 to 11 February 2027</strong> on Odori Park and in Susukino, and that is the
              week to book earliest, because central rooms go first. Checked {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={ODORI_HOTELS} {...kBtn} className={styles.verdictBtn}>
                Odori hotels on Klook →
              </KlookLink>
              <KlookLink href={STATION_HOTELS} {...kBtn} className={styles.verdictBtn}>
                Sapporo Station hotels →
              </KlookLink>
              <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                Compare Sapporo on Trip.com →
              </a>
            </div>
          </div>
        </div>

        {/* Stay22 hotel map and button right after the answer (task jtk-20261221-A50). */}
        <div className={styles.bodySection}>
          <Stay22Map place="odori" withButton />
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Where Is the Best Area to Stay in Sapporo?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Odori or Sapporo Station for a first trip or a winter trip; Susukino for nightlife.</strong> All
            three sit on one north–south line of the subway, so the choice is mostly about what is at your door. The
            first row is the answer.
          </p>
          <SimpleTable
            head={["Area", "Best for", "From Sapporo Station", "From New Chitose Airport", "Snow Festival sites"]}
            rows={[
              [
                "Verdict",
                <strong key="v">First trip and winter → Odori or Sapporo Station</strong>,
                "Nightlife → Susukino",
                "Early flight → Sapporo Station",
                "Snow Festival → Odori",
              ],
              ...areaRows.map((r) => [r.area, r.who, r.station, r.airport, r.festival]),
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29. Sources: {ext(SNOWFES_URL, "Sapporo Snow Festival, 2027 outline")} and{" "}
            {ext(SNOWFES_FAQ_URL, "FAQ")} (sites, stations, lighting); {ext(CHIKAHO_URL, "Chi-ka-ho, about 520 m")};{" "}
            {ext(TRAVEL_URL, "Sapporo Tourism Association, access")} (37 min, about 70 min by bus);{" "}
            {ext(JR_FARE_URL, "JR Hokkaido fares")} (¥1,230, ¥2,040, ¥800) and{" "}
            {ext(JR_AIRPORT_URL, "airport line")} (73 min to Otaru). Airport bus ¥1,500, its Susukino and Odori stops
            and the 11 Dec 2026 Susukino direct: {ext(HOKUTO_URL, "Hokuto Kotsu")}, read {BUS_CHECKED}.
          </p>
        </section>

        <HotelStayBlock
          city="sapporo"
          areas={["odori", "sapporoStation", "susukino"]}
          heading="Sapporo Hotels by Area: Odori, Sapporo Station, Susukino"
          intro="Which rooms are left, at what price, is a per-date question — open each area's search for your dates and compare two of them."
          mapArea={false}
        />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Snow Festival</span>
          <h2 className={styles.sectionTitle}>Where to Stay in Sapporo for the Snow Festival?</h2>
          <p className={styles.bodyText}>
            <strong>Odori, because the main site is Odori Park itself.</strong> The 2027 Sapporo Snow Festival (the
            77th) runs for eight days, from Thursday 4 February to Thursday 11 February 2027, across three sites:
            Odori Park from West 1 to West 11 chome, lit until 22:00; Ekimae-dori in Susukino from South 4 to South 6,
            the ice sculptures, lit until 23:00 (22:00 on the last night); and Tsudome, the family site with slides,
            open 10:00–16:00, reached by shuttle bus from Sakaemachi on the Toho Line or about 15 minutes on foot. All
            three are free. To plan the days from that hotel, the{" "}
            <Link href="/guides/attractions/sapporo-snow-festival-itinerary">Sapporo Snow Festival itinerary</Link>{" "}
            sets out three days with Otaru&apos;s Snow Light Path.
          </p>
          <p className={styles.bodyText}>
            A Susukino hotel puts the ice sculptures outside the door and Odori one stop away; a Sapporo Station hotel
            is about 520 m from the Odori site through the underground walkway, which is the warm way in. For flying
            home the same day, the festival&apos;s own FAQ gives about 1 hour 10 minutes to New Chitose by bus from
            Odori Park and about 1 hour by JR from Sapporo Station. No operator publishes how far ahead festival-week
            rooms sell out, so the practical step is to open the area searches for 4–11 February now. Tours and the
            other February events are in <Link href="/guides/attractions/sapporo-snow-festival-tours">Sapporo Snow
            Festival 2027</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — {ext(SNOWFES_URL, "snowfes.com, 2027 outline")} and{" "}
            {ext(SNOWFES_FAQ_URL, "snowfes.com FAQ")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ODORI_HOTELS} {...kBtn} className={styles.pickCta}>
              Check Odori hotels →
            </KlookLink>
            <KlookLink href={SUSUKINO_HOTELS} {...kBtn} className={styles.pickCta}>
              Check Susukino hotels →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Susukino</span>
          <h2 className={styles.sectionTitle}>Is Susukino Safe to Stay?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, with one thing to know: street touts.</strong> Susukino is Sapporo&apos;s nightlife district,
            two subway stops from Sapporo Station, and hotels on its main streets are an ordinary base. Sapporo&apos;s
            anti-touting ordinance, in force since 1 July 2022, bans touting on public streets inside the area bounded
            by Kita 8-jo, Nishi 7-chome, Minami 7-jo and Sosei-gawa-dori — and south of Minami 3-jo, which is
            Susukino, even in front of the tout&apos;s own premises. Breaking an order carries a fine of up to ¥50,000,
            and the city publishes the names; its page, updated 1 October 2026, lists cases from this year on the
            pavement at Minami 4 Nishi 3. Walk past anyone who approaches you to offer a bar, and choose the bar
            yourself.
          </p>
          <p className={styles.bodyText}>
            If you want the evenings without the late streets under your window, Odori is one stop north and quieter
            at night. The airport bus stops in Susukino, and from 11 December 2026 a Susukino → New Chitose direct runs
            in about 1 hour 2 minutes, airport-bound only.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — {ext(TOUT_URL, "City of Sapporo, anti-touting ordinance")}; bus:{" "}
            {ext(HOKUTO_URL, "Hokuto Kotsu")}, read {BUS_CHECKED}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Otaru</span>
          <h2 className={styles.sectionTitle}>Should You Stay in Sapporo or Otaru?</h2>
          <p className={styles.bodyText}>
            <strong>Sapporo for most trips, with Otaru as a day trip.</strong> JR runs Sapporo to Otaru in about 35
            minutes for ¥800 each way, with non-reserved seats on an IC card, so the canal and Sakaimachi fit in half a
            day without moving hotels — see the <Link href="/guides/attractions/otaru-day-trip-from-sapporo">Otaru day
            trip from Sapporo</Link>. A night in Otaru is worth it for the Snow Light Path (6–13 February 2027) or a
            quieter evening by the canal, and the Rapid Airport runs through from New Chitose to Otaru in 73 minutes at
            fastest for ¥2,040. What you give up is the subway: every Sapporo day, ski pick-up and festival evening
            starts with a 35-minute train.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — {ext(JR_FARE_URL, "JR Hokkaido fares")} and {ext(JR_AIRPORT_URL, "airport line")}.
            The 35-minute run is JR Hokkaido&apos;s winter model route and the Snow Light Path dates are the Otaru
            Tourism Association&apos;s, as carried on our <Link href="/guides/attractions/sapporo-3-day-itinerary">Sapporo
            3-day itinerary</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={OTARU_HOTELS} {...kBtn} className={styles.pickCta}>
              Check Otaru Station hotels →
            </KlookLink>
            <KlookLink href={otaruSnowParkDayTour.url} {...kBtn} className={styles.pickCta}>
              Otaru winter day tour →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Station base</span>
          <h2 className={styles.sectionTitle}>Is Sapporo Station a Good Place to Stay?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, if you will use JR or leave early.</strong> The Rapid Airport from New Chitose ends here in 37
            minutes (33 on the Special Rapid), the trains to Otaru and Asahikawa start here, and most ski and day-tour
            coaches pick up nearby — see <Link href="/guides/attractions/hokkaido-winter-tours">Hokkaido winter
            tours</Link> and the <Link href="/guides/attractions/sapporo-ski-day-trip">Sapporo ski day trip</Link>.
            Odori is one stop or about 520 m underground. For the whole airport run, see{" "}
            <Link href="/guides/transport/new-chitose-airport-to-sapporo">New Chitose Airport to Sapporo</Link>; for a
            ski week rather than city days, see <Link href="/guides/attractions/where-to-stay-in-niseko">where to stay
            in Niseko</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={newChitoseAirportTransfers.url} {...kBtn} className={styles.pickCta}>
              New Chitose transfers →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Book before you land"
          heading="What Should You Book with a Sapporo Hotel?"
          intro="The room first, then the winter days out of it. Klook prices change by date, so open a listing for the figure on yours."
          items={whereToStaySapporoTripPrep}
        />

        <BookingEsimCard lead="Subway exits, festival site maps and the hotel's check-in message — get mobile data before you land in Sapporo." />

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
                    <path d="M3 21h18M5 21V8l7-5 7 5v13" />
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

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Pick the area, then check your dates</h2>
            <p className={styles.ctaBannerDesc}>
              Odori or Sapporo Station for most trips; Susukino for the evenings. Festival week fills first.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={ODORI_HOTELS} {...kBtn} className={styles.ctaBannerBtn}>
                Odori hotels →
              </KlookLink>
              <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.ctaBannerBtn}>
                Compare on Trip.com →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
