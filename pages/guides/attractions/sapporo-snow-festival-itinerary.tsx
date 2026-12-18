import Head from "next/head";
import Link from "next/link";
import { hreflangLinks } from "../../../components/Hreflang";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookStayAreas from "../../../components/KlookStayAreas";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import {
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoSnowFestivalStayAreas,
  sapporoJozankeiBuddhaDayTour,
  teineAllInclusiveSkiDayTrip,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Sapporo Snow Festival itinerary — three days built around the festival week,
 * written for the reader searching "Sapporo Snow Festival itinerary". Added
 * 5 Dec 2026 (task jtk-20261205-01), because the rooms and day tours for
 * February are booked in December and January.
 *
 * How it differs from its neighbours:
 *   sapporo-snow-festival-tours  the event itself (free entry, the three sites,
 *                                which day tours exist) — the "tickets / tours" query.
 *   sapporo-3-day-itinerary      three days in Sapporo in any winter week, with
 *                                Asahiyama Zoo on Day 3.
 *   this page                    the three days inside 4–11 February 2027 only:
 *                                Day 2 has to fall on 6–11 Feb for Otaru's Snow
 *                                Light Path, and Day 3 is Tsudome (open only in
 *                                festival week) or a ski day.
 *
 * The task brief called 2027 the 78th festival. The committee's own notice titles it
 * 「2027さっぽろ雪まつり（第77回）」, so this page says 77th.
 *
 * Sources, all read on 5 December 2026:
 *   snowfes.com/news/948.html   第77回, 2027年2月4日（木）から11日（木・祝）の8日間;
 *                               大通 西1〜西11丁目, つどーむ, すすきの 南4条〜南6条の駅前通;
 *                               大雪像 at 4・5・7・8・10丁目, 国際雪像コンクール at 11丁目,
 *                               札幌国際芸術祭2027 at 2丁目; Snow Sports Park 12–14 Feb 2027.
 *   snowfes.com/faq/            全会場無料 (the 3丁目 skating rink and some Tsudome
 *                               attractions charge); 大通 lit to 22:00; すすきの lit to
 *                               23:00 (22:00 final day); つどーむ 10:00–16:00; Tsudome by
 *                               shuttle bus from 栄町 or about 15 min on foot; shoe grips
 *                               about ¥1,000 at the official shop, convenience stores and
 *                               station kiosks, walking sticks lent free at the official shop.
 *   sapporo.travel/en/event/    Sapporo Tourism Association: February 4 – 11, 2027.
 *     event-list/sapporo-snow-festival/
 *   otaru.gr.jp/event/          小樽雪あかりの路 2月6日～13日; 小樽運河, 旧国鉄手宮線,
 *     yukiakari2027               小樽芸術村, おたるポートスクエア; details to follow
 *                               (no 2027 hours published).
 *   jrhokkaido.co.jp/airport/   特別快速 fastest 33 min, 快速 37 min, six an hour 9:00–16:00.
 *   jrhokkaido.co.jp/global/english/ticket/regular/   New Chitose–Sapporo ¥1,230
 *                               (reserved ¥2,230); Sapporo–Otaru ¥800 (reserved ¥1,800).
 *   jrhokkaido.co.jp/global/english/travel/model/winter03.html   Sapporo → Otaru 35 min.
 *   jrhokkaido.co.jp/global/english/ticket/railpass/   Sapporo-Furano Area Pass ¥11,000
 *                               pre-purchase (¥12,000 at a station); Sapporo-Noboribetsu
 *                               ¥10,000 / ¥11,000.
 *   tv-tower.co.jp/pricetime.html   deck ¥1,200 adult, ¥600 child; 9:00–22:00, last
 *                               entry 21:50; hours can change for events.
 *   hitsujigaoka.jp             ¥1,000 adult, ¥500 child; Oct–May 9:00–17:00 (last
 *                               entry 16:45); the Snow Festival Museum is on site; closed
 *                               for renewal from 1 April 2027; Fukuzumi station + bus about
 *                               10 min.
 * JMA 1991–2020 normals for Sapporo (February): mean daily max 0.4°C, min −6.2°C,
 * snowfall 116 cm — carried from japan-winter-itinerary.
 *
 * Klook: products confirmed by a www.klook.com-only search on 5 Dec 2026. No Klook
 * price appears in the body. The page has no ad id of its own yet (spare pool empty),
 * so its links use ?aid=119070.
 */

const CHECKED = "2026-12-05";
const AIRPORT_FARE = "¥1,230";
const OTARU_FARE = "¥800";
const SUBWAY_FARE = "¥210";

type DayRow = { time: string; place: string; move: string; book: string; klook?: { label: string; url: string } };

const day1: DayRow[] = [
  {
    time: "Morning",
    place: "New Chitose Airport → Sapporo Station, drop bags at the hotel",
    move: `JR Rapid Airport, 33 min (Special Rapid) or 37 min, ${AIRPORT_FARE}; six trains an hour in the daytime`,
    book: "Nothing for the train. A door-to-door transfer is the one to book before you fly",
    klook: { label: "New Chitose transfer", url: newChitoseAirportTransfers.url },
  },
  {
    time: "13:00–16:00",
    place: "Odori site in daylight, West 1 → West 11 (large snow sculptures at West 4, 5, 7, 8 and 10; international contest at West 11)",
    move: `Subway to Odori Station, ${SUBWAY_FARE} — or walk from Sapporo Station, much of it underground`,
    book: "Nothing — free",
    klook: { label: "Japan eSIM", url: klookEsim.url },
  },
  {
    time: "16:30–17:30",
    place: "Sapporo TV Tower deck, at the West 1 end of the Odori site",
    move: "On foot inside the site",
    book: "No — tickets at the 3rd-floor counter, ¥1,200 adult; open to 22:00 (last entry 21:50)",
  },
  {
    time: "17:30–20:00",
    place: "Odori site lit (until 22:00) and dinner",
    move: "On foot",
    book: "Nothing",
  },
  {
    time: "20:00–22:00",
    place: "Susukino site: ice sculptures on Ekimae-dori, South 4–6",
    move: `One stop on the Namboku line (${SUBWAY_FARE}) or a few blocks on foot`,
    book: "Nothing — lit until 23:00 (22:00 on 11 Feb)",
  },
];

const day2: DayRow[] = [
  {
    time: "Morning",
    place: "Sapporo → Otaru (Day 2 must fall on 6–11 Feb for the Snow Light Path)",
    move: `JR Rapid Airport, about 35 min, ${OTARU_FARE} each way`,
    book: "Nothing for the train — or take the guided day instead",
    klook: { label: "Otaru & snow park day tour", url: otaruSnowParkDayTour.url },
  },
  {
    time: "11:00–16:00",
    place: "Otaru Canal, Sakaimachi street and lunch",
    move: "On foot from Otaru Station",
    book: "Nothing",
  },
  {
    time: "Dusk",
    place: "Otaru Snow Light Path: Otaru Canal and the old Temiya line (also Otaru Art Base and Otaru Port Square)",
    move: "On foot — the canal and the Temiya line are a walk from the station",
    book: "Nothing — 2027 lighting hours not yet published",
  },
  {
    time: "Evening",
    place: "Back to Sapporo",
    move: `JR, about 35 min, ${OTARU_FARE}`,
    book: "Nothing",
  },
];

const day3: DayRow[] = [
  {
    time: "10:00–13:00",
    place: "Option A: Tsudome site — snow slides and hands-on snow play (open 10:00–16:00)",
    move: "Toho line to Sakaemachi, then the shuttle bus or about 15 min on foot",
    book: "Nothing to enter; some attractions charge",
  },
  {
    time: "14:00–16:45",
    place: "Option A: Hitsujigaoka Observation Hill — the Clark statue and the Snow Festival Museum",
    move: "Toho line to Fukuzumi, then about 10 min by bus",
    book: "No — ¥1,000 adult at the gate; last entry 16:45",
  },
  {
    time: "Full day",
    place: "Option B: a ski day at Sapporo Teine",
    move: "Tour coach from central Sapporo",
    book: "Yes — book the tour with gear and lift ticket included",
    klook: { label: "Teine all-inclusive ski day", url: teineAllInclusiveSkiDayTrip.url },
  },
  {
    time: "Evening",
    place: "Last look at Odori lit, or fly out",
    move: `JR to New Chitose, ${AIRPORT_FARE}`,
    book: "If the trip goes on to Furano or Noboribetsu, price an area pass",
    klook: { label: "Sapporo–Furano Area Pass", url: sapporoFuranoAreaPass.url },
  },
];

const siteRows = [
  {
    site: "All three sites",
    dates: "4 (Thu) – 11 (Thu, holiday) Feb 2027",
    hours: "Odori and Susukino at any hour; Tsudome 10:00–16:00",
    where: "Central Sapporo, plus Tsudome in Higashi-ku",
    entry: "Free",
  },
  {
    site: "Odori site",
    dates: "4–11 Feb 2027",
    hours: "Any time; lit until 22:00",
    where: "Odori Park, West 1 to West 11 — Odori Station",
    entry: "Free (the West 3 skating rink charges)",
  },
  {
    site: "Susukino site",
    dates: "4–11 Feb 2027",
    hours: "Any time; lit until 23:00 (22:00 on the final day)",
    where: "Ekimae-dori, South 4 to South 6 — Susukino Station",
    entry: "Free",
  },
  {
    site: "Tsudome site",
    dates: "4–11 Feb 2027",
    hours: "10:00–16:00; attraction reception can close early when busy",
    where: "Sapporo Community Dome Tsudome — Sakaemachi Station + shuttle or 15 min walk",
    entry: "Free; some attractions charge",
  },
];

const bookRows = [
  {
    when: "Now (December)",
    what: "The hotel for your festival nights",
    why: "Eight fixed dates in one city: rooms near Odori, Susukino and Sapporo Station are the booking with no fallback. Rates are per date, so compare your festival nights against the week after to see what festival week adds.",
  },
  {
    when: "By about 31 December",
    what: "Day tours (Otaru, ski day)",
    why: "February departures in Hokkaido can be cancelled for snow, so hold one early while you can still read and use its cancellation window.",
  },
  {
    when: "Before you fly",
    what: "eSIM and, with luggage or a late landing, an airport transfer",
    why: `The train is ${AIRPORT_FARE} and needs no booking; a road transfer and data do.`,
  },
  {
    when: "On the day",
    what: "TV Tower, Hitsujigaoka, JR tickets",
    why: "All sold at the door or the station: ¥1,200, ¥1,000 and the fare.",
  },
];

const gearRows = [
  {
    item: "Boots with grip, or slip-on shoe grips",
    why: "Packed snow and ice underfoot all week",
    where: "Grips about ¥1,000 at the festival's official shop in the Odori site, convenience stores and station kiosks; walking sticks are lent free at the official shop",
  },
  {
    item: "Hat, gloves, neck warmer",
    why: "February's mean daily minimum is −6.2°C, and the sculptures are lit after dark",
    where: "Bring from home; convenience stores in Sapporo sell basics",
  },
  {
    item: "Layers you can take off",
    why: "Mean daily maximum 0.4°C outside, but subways, the underground concourse and shops are heated",
    where: "Bring from home",
  },
  {
    item: "Waterproof outer layer",
    why: "116 cm of snow falls in an average February",
    where: "Bring from home",
  },
  {
    item: "Phone data",
    why: "Maps, train times and the festival's own notices on the go",
    where: "eSIM before you fly",
  },
];

const faqItems = [
  {
    q: "When is the Sapporo Snow Festival 2027?",
    a: "4 (Thu) to 11 (Thu, holiday) February 2027, eight days, at all three sites — Odori, Susukino and Tsudome — on the organising committee's own notice for the 77th festival and on the Sapporo Tourism Association's event page. Entry is free. Checked 2026-12-05.",
  },
  {
    q: "How many days do you need for the Sapporo Snow Festival?",
    a: "Three days covers it: one for Odori and the TV Tower by day and Susukino lit at night, one for Otaru and its Snow Light Path (6–13 Feb 2027), and one for the Tsudome site with Hitsujigaoka or a ski day. Odori is lit until 22:00 and Susukino until 23:00, so the city sites fit in an afternoon and an evening.",
  },
  {
    q: "Where to stay during the Snow Festival?",
    a: "Odori, Susukino or Sapporo Station. Odori is the main site itself; Susukino puts the ice sculptures, lit until 23:00, outside the door; Sapporo Station is where the airport train arrives, one subway stop from Odori with much of the walk underground. Book as soon as your dates are fixed — festival-week rooms are the one booking with no fallback.",
  },
  {
    q: "Is it worth combining with Otaru Snow Light Path?",
    a: "Yes, if one of your days falls on 6–11 February 2027, when the two events overlap. Otaru is about 35 minutes from Sapporo on the JR Rapid Airport for ¥800 each way, and the Snow Light Path lights Otaru Canal and the old Temiya line. Its 2027 hours are not yet published.",
  },
  {
    q: "How to get from New Chitose Airport to the Snow Festival?",
    a: "Take the JR Rapid Airport to Sapporo Station: 33 minutes on the fastest Special Rapid or 37 on the Rapid, ¥1,230, six trains an hour in the daytime. From Sapporo Station, Odori is one subway stop (¥210) and Susukino two.",
  },
];

const TITLE = "Sapporo Snow Festival Itinerary 2027: 3 Days & Otaru";
const DESCRIPTION =
  "Sapporo Snow Festival itinerary for 4–11 Feb 2027: Odori, the TV Tower and Susukino ice, Otaru's Snow Light Path, then Tsudome or a ski day. Free entry.";
const ROUTE = "/guides/attractions/sapporo-snow-festival-itinerary";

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
              {["Time", "Where", "Getting there", "Book ahead?", "Klook"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.time + row.place}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.move}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.book}</td>
                <td style={{ fontSize: "0.86rem" }}>
                  {row.klook ? (
                    <KlookLink href={row.klook.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                      {row.klook.label} →
                    </KlookLink>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const sourceNote = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function SapporoSnowFestivalItineraryPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`https://www.japan-travel-kit.com${ROUTE}`} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={`https://www.japan-travel-kit.com${ROUTE}`} />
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
                { "@type": "ListItem", position: 4, name: "Sapporo Snow Festival Itinerary", item: `https://www.japan-travel-kit.com${ROUTE}` },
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
          <span className={styles.breadCurrent}>Sapporo Snow Festival Itinerary</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Sapporo Snow Festival Itinerary 2027: <br />3 Days in Sapporo &amp; Otaru
          </h1>
          <p className={styles.heroSubtitle}>
            Three days inside festival week — the city sites by day and lit, Otaru&apos;s Snow Light Path on the
            evening the two events overlap, and Tsudome or the slopes to finish.
          </p>
          <div className={styles.heroBadges}>
            {["2027 dates from the committee", "Times, fares and hours dated", "What to book and when"].map((t) => (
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

        {/* Answer first */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            The <strong>Sapporo Snow Festival 2027</strong> runs <strong>4 to 11 February 2027</strong> (8 days) at
            three sites — <strong>Odori</strong> (lit until 22:00), <strong>Susukino</strong> (lit until 23:00) and{" "}
            <strong>Tsudome</strong> (10:00–16:00) — and <strong>entry is free at all three</strong>. This{" "}
            <strong>Sapporo Snow Festival itinerary</strong> takes 3 days: <strong>Day 1</strong> Odori, the TV Tower
            (¥1,200) and the Susukino ice sculptures at night; <strong>Day 2</strong> Otaru Canal and the Otaru Snow
            Light Path (6–13 Feb 2027), 35 minutes away by JR for {OTARU_FARE}; <strong>Day 3</strong> the Tsudome site
            and Hitsujigaoka (¥1,000), or a ski day near Sapporo.
          </p>
          <p className={styles.bodyText}>
            Book the hotel now and any day tour by about 31 December; the festival itself needs no ticket. Plan Day 2
            for 6–11 February, the six days the two festivals overlap.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={sapporoSnowFestivalStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Sapporo hotels for 4–11 Feb →
            </KlookLink>
            <KlookLink href={otaruSnowParkDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Otaru day tour →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Japan eSIM →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        {/* Day 1 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 1</span>
          <h2 className={styles.sectionTitle}>What to Do on Day 1? Odori, the TV Tower and Susukino at Night</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Land, take the {AIRPORT_FARE} train into Sapporo and spend the afternoon and evening on the two city sites.
            See Odori&apos;s eleven blocks in daylight, go up the TV Tower at West 1 as the lights come on, and walk
            to Susukino, lit an hour later than Odori.
          </p>
          <DayTable rows={day1} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED}. Official sources:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com (2027 outline)</a>,{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">JR Hokkaido (Rapid Airport)</a>,{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">Sapporo TV Tower</a>.
          </p>
        </section>

        {/* Day 2 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 2</span>
          <h2 className={styles.sectionTitle}>What to Do on Day 2? Otaru Canal and the Snow Light Path</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Otaru is 35 minutes west on the JR Rapid Airport for {OTARU_FARE} each way. Go in the late morning, walk
            the canal and Sakaimachi street, and stay for dusk, when the Snow Light Path lights the canal and the old
            Temiya line. Our <Link href="/guides/attractions/otaru-day-trip-from-sapporo">Otaru day trip from Sapporo</Link>{" "}
            has the full walking route.
          </p>
          <DayTable rows={day2} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED}. Official sources:{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp (2027 Snow Light Path)</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">JR Hokkaido fares</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener noreferrer">JR Hokkaido winter model route</a>.
          </p>
        </section>

        {/* Day 3 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 3</span>
          <h2 className={styles.sectionTitle}>What to Do on Day 3? Tsudome and Hitsujigaoka, or a Ski Day</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Option A stays on the Toho subway line: Tsudome, the family site with snow slides, at the north end, then
            Hitsujigaoka Observation Hill and its Snow Festival Museum at the south end — note Hitsujigaoka closes for
            renewal from 1 April 2027. Option B is a day on the slopes; our{" "}
            <Link href="/guides/attractions/sapporo-ski-day-trip">Sapporo ski day trip guide</Link> compares Teine,
            Kiroro and Rusutsu.
          </p>
          <DayTable rows={day3} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED}. Official sources:{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ (Tsudome)</a>,{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/railpass/" target="_blank" rel="noopener noreferrer">JR Hokkaido rail passes</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Do you need a rail pass?</strong> Not for these three days. The JR legs — airport return and an
            Otaru return — come to ¥4,060 in fares, against ¥11,000 for the 4-day Sapporo-Furano Area Pass bought
            before arrival. The pass starts to pay when the trip adds Asahikawa, Biei or Furano, as in our{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary">5-day Hokkaido winter itinerary</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={teineAllInclusiveSkiDayTrip.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Teine ski day from Sapporo →
            </KlookLink>
            <KlookLink href={sapporoFuranoAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Sapporo-Furano Area Pass →
            </KlookLink>
            <KlookLink href={jrHokkaidoRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR Hokkaido Rail Pass →
            </KlookLink>
          </div>
        </section>

        {/* When */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Dates &amp; sites</span>
          <h2 className={styles.sectionTitle}>When Is the Sapporo Snow Festival 2027?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>4 to 11 February 2027</strong>, eight days, at all three sites, on the organising committee&apos;s
            notice for the 77th festival; the Sapporo Tourism Association gives the same dates. Entry is free
            everywhere except the Odori skating rink and some Tsudome attractions.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Site", "2027 dates", "Hours / lighting", "Where", "Entry"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {siteRows.map((row) => (
                    <tr key={row.site}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.site}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dates}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.entry}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED}. Official sources:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com (2027 outline)</a>,{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ</a>,{" "}
            <a href="https://www.sapporo.travel/en/event/event-list/sapporo-snow-festival/" target="_blank" rel="noopener noreferrer">sapporo.travel</a>.
            What the festival is and which tours run around it:{" "}
            <Link href="/guides/attractions/sapporo-snow-festival-tours">Sapporo Snow Festival tickets and tours</Link>.
          </p>
        </section>

        {/* How many days */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Trip length</span>
          <h2 className={styles.sectionTitle}>How Many Days Do You Need for the Sapporo Snow Festival?</h2>
          <p className={styles.bodyText}>
            Three days. The two city sites take one afternoon and evening, Otaru takes a second day, and the third goes
            to Tsudome — open only 10:00–16:00 — or a ski day. With two days, drop Day 3; with four or five, add
            Asahiyama Zoo or Niseko from our{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary">Hokkaido winter itinerary</Link>. For a
            winter trip outside festival week, the{" "}
            <Link href="/guides/attractions/sapporo-3-day-itinerary">Sapporo 3-day itinerary</Link> swaps the festival
            sites for Nijo Market and Asahiyama Zoo. To fit the festival into a whole-country trip — Tokyo first,
            then Sapporo and Otaru in 7 days, or Kanazawa and Kyoto instead — use our{" "}
            <Link href="/guides/attractions/japan-winter-itinerary">Japan winter itinerary</Link>.
          </p>
        </section>

        {/* Where to stay */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Where to stay</span>
          <h2 className={styles.sectionTitle}>Where to Stay During the Snow Festival?</h2>
          <p className={styles.bodyText}>
            Odori, Susukino or Sapporo Station — book as soon as your dates are fixed. Odori is the main site itself;
            Susukino puts the ice sculptures, lit until 23:00, outside the door; Sapporo Station is where the airport
            train stops and is one subway stop from Odori with much of the walk underground. Our{" "}
            <Link href="/guides/attractions/where-to-stay-in-sapporo">where to stay in Sapporo</Link> guide compares
            the areas.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["When", "What to book", "Why"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookRows.map((row) => (
                    <tr key={row.when}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED}. Official sources:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com (2027 dates)</a>,{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">Sapporo TV Tower</a>,{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a>. Hotel
            prices vary by date, so none is quoted here.
          </p>
        </section>

        <KlookStayAreas
          heading="Hotels for Festival Week, by Area"
          intro="Room prices and availability are per date, so each area links to Klook's hotel search for it."
          areas={sapporoSnowFestivalStayAreas}
          mapPlace="odori"
        />

        {/* Otaru */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Otaru</span>
          <h2 className={styles.sectionTitle}>Is It Worth Combining With Otaru Snow Light Path?</h2>
          <p className={styles.bodyText}>
            Yes, if one day of your trip falls on <strong>6–11 February 2027</strong>, when the two events overlap. The
            Otaru Snow Light Path runs 6–13 February 2027 on the Otaru Tourism Association&apos;s notice, lighting
            Otaru Canal and the old Temiya line, with a large slide and a soup food fair at Otaru Port Square. It is 35
            minutes from Sapporo by JR for {OTARU_FARE}. The 2027 lighting hours are not yet published.
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED}. Official source:{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp</a>.
          </p>
        </section>

        {/* Airport */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Arrival</span>
          <h2 className={styles.sectionTitle}>How to Get From New Chitose Airport?</h2>
          <p className={styles.bodyText}>
            By JR Rapid Airport to Sapporo Station: <strong>33 minutes</strong> on the fastest Special Rapid or 37 on
            the Rapid, <strong>{AIRPORT_FARE}</strong>, six trains an hour from 9:00 to 16:00. The reserved seat in car
            4 is {"¥2,230"} in total. From Sapporo Station, Odori is one subway stop ({SUBWAY_FARE}). With ski bags
            or a late landing, a booked car to the hotel door is the alternative.
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED}. Official sources:{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">jrhokkaido.co.jp/airport</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">JR Hokkaido fares</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={newChitoseAirportTransfers.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              New Chitose airport transfer →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Japan eSIM →
            </KlookLink>
          </div>
        </section>

        {/* Gear */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>What to wear</span>
          <h2 className={styles.sectionTitle}>What Should You Wear to the Snow Festival?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Grip first, warmth second. Sapporo&apos;s February averages a daily maximum of 0.4°C and a minimum of
            −6.2°C on the Japan Meteorological Agency&apos;s 1991–2020 normals, and the streets are packed snow and ice.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Item", "Why", "Where to get it"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gearRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED}. Official sources:{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ (shoe grips, stick loan)</a>,{" "}
            <a href="https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=14&block_no=47412" target="_blank" rel="noopener noreferrer">JMA normals for Sapporo</a>.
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
          heading="Day Tours for Festival Week"
          intro="Guided days out of Sapporo that fit Day 2 or Day 3. Prices change by date, so open the listing for yours."
          tours={[otaruSnowParkDayTour, teineAllInclusiveSkiDayTrip, sapporoJozankeiBuddhaDayTour]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/sapporo-snow-festival-tours", title: "Sapporo Snow Festival Tickets 2027: Free? Dates & Tours" },
              { href: "/guides/attractions/sapporo-3-day-itinerary", title: "Sapporo 3 Day Itinerary (2027): Winter, Otaru & Asahiyama" },
              { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "Otaru Day Trip from Sapporo (2027): ¥800, 33 Min by JR" },
              { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "5-Day Hokkaido Winter Itinerary (2026-27): 2 Routes & Costs" },
              { href: "/guides/attractions/where-to-stay-in-sapporo", title: "Where to Stay in Sapporo: Odori vs Station vs Susukino" },
              { href: "/guides/attractions/sapporo-ski-day-trip", title: "Sapporo Ski Day Trip 2026-27: Teine 40 Min, Kiroro, Rusutsu" },
            ].map((r) => (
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
            <h2 className={styles.ctaBannerTitle}>Three days, 4–11 February 2027</h2>
            <p className={styles.ctaBannerDesc}>
              The festival is free. The room for festival week and the day tours are what to book now.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={sapporoSnowFestivalStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Check Sapporo Hotels →
              </KlookLink>
              <KlookLink href={otaruSnowParkDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Otaru Day Tour →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
