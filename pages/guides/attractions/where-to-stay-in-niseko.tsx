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
  hokkaidoPrivateCarCharterNiseko,
  klookLink,
  nisekoHirafuLiftPassBusTour,
  nisekoResortShuttleBus,
  nisekoSkiSnowboardRental,
  whereToStayNisekoTripPrep,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";
import EsimQuickLine from "../../../components/EsimQuickLine";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";

/**
 * Where to Stay in Niseko, added 29 Nov 2026 (task-jtk-20261129-02).
 *
 * The where-to-stay-in-tokyo / osaka / kyoto shape for a ski resort: Grand Hirafu,
 * Niseko Village, Annupuri and the town of Kutchan, compared on the lifts, the
 * evenings and the airport ski bus. The hotel page behind sapporo-to-niseko-transfer,
 * niseko-ski-tours and niseko-lift-ticket. No hotel names as recommendations, no rates.
 *
 * Read on 29 Nov 2026 (node fetch unless noted):
 *   niseko.ne.jp/en/getting-to-niseko2/  Niseko Ski Bus (Chuo Bus, reservation required),
 *     12 Dec 2026 – 21 Mar 2027: New Chitose 10:00 / 13:40 / 14:40 / 15:30 → Niseko
 *     Annupuri 12:56 / 16:36 / 17:36 / 18:26 → Hilton Niseko Village 13:16 … → Niseko
 *     Hirafu 13:33 / 17:13 / 18:13 / 19:03; JR Sapporo North Gate 7:50 / 9:20 → Hirafu
 *     10:56 / 12:26 → Hilton Niseko Village 11:16 / 12:46 → Annupuri 11:31 / 13:01;
 *     ¥6,000 one way (child ¥3,000), ¥10,000 return; book at least 3 days ahead, seats
 *     fill late December to early January; New Chitose → Otaru approx. 72 min, Otaru →
 *     Niseko approx. 90 min, "train services are limited"; heavy snow may delay or
 *     cancel buses December–March. (nisekobus.co.jp's PDF, read 28 Nov, gives 22 Mar as
 *     the last day; Niseko United's page now says 21 Mar — the page prints Niseko
 *     United's date and says dates move with the snow.)
 *   niseko.ne.jp/en/niseko-accommodation/ (dated 8 Sep 2026)  AYA Niseko "metres from
 *     Hirafu's lifts", ski-in ski-out; Niseko Northern Resort An'nupuri ski-in / ski-out
 *     at the base of Annupuri; The Green Leaf, MOXY and Hinode Hills Niseko Village
 *     ski-in ski-out; Hilton Niseko Village adjacent to the ski resort.
 *   niseko.ne.jp/en/niseko-resort-dining/  Niseko Village: Niseko-yo, 15 restaurants;
 *     Annupuri: NOOK grill corner 17:00–20:00, 19 Dec – 28 Feb; Grand Hirafu: sansyoku
 *     at the base, après 15:00–19:00.
 *   niseko.ne.jp/en/news/first-time-in-niseko-…/ (29 Oct 2026)  four resorts; the All
 *     Mountain Pass includes the Niseko United Shuttle between the four; Niseko is
 *     several resort villages, so dinner elsewhere may need a shuttle, bus, taxi or car;
 *     taxis in high demand in busy periods; availability limited in peak periods.
 *   niseko.ne.jp/en/getting-to-niseko3/  Niseko United Shuttle: free to ride with a valid
 *     lift pass for the day (a day pass is activated when scanned); others pay the fare.
 *   nisekobus.co.jp/uploads/2026冬-俱知安線-1.pdf (pdfjs)  Kutchan line, Kutchan
 *     Station → Hirafu Welcome Center → Hilton Niseko Village; six from Kutchan Station
 *     (7:35, 9:55, 11:30, 12:45, 14:15, 15:40), 30 min end to end.
 *   klook.com/en-US/destination/p50340243-niseko/ (search index)  Klook's Niseko guide:
 *     Hirafu for lots of restaurants and nightlife, Niseko Village for a quieter stay.
 * Carried from sapporo-to-niseko-transfer and niseko-lift-ticket (28 Nov 2026): Hokkaido
 * Resort Liner about 2 hr 30 min to Hirafu, from 1 Dec 2026; Chuo Bus Kosoku Niseko-go
 * Sapporo → Kutchan 2 hr 39 min ¥2,320, Iroha ¥2,820, no booking; JR does not take IC
 * cards to Kutchan; All Mountain Pass ¥13,500 a day at peak, peak 24 Dec 2026 – 28 Feb 2027.
 * No Klook price.
 */

const CHECKED = checkedLabel("2026-11-29");
const PRIOR = checkedLabel("2026-11-28");

const ROUTE = "/guides/attractions/where-to-stay-in-niseko";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const NU_BUS_URL = "https://www.niseko.ne.jp/en/getting-to-niseko2/";
const NU_STAY_URL = "https://www.niseko.ne.jp/en/niseko-accommodation/";
const NU_DINING_URL = "https://www.niseko.ne.jp/en/niseko-resort-dining/";
const NU_FIRST_URL = "https://www.niseko.ne.jp/en/news/first-time-in-niseko-everything-you-need-to-know-before-you-go/";
const NU_SHUTTLE_URL = "https://www.niseko.ne.jp/en/getting-to-niseko3/";
const KUTCHAN_BUS_URL = "https://www.nisekobus.co.jp/timetable/";
const KLOOK_GUIDE_URL = klookLink("https://www.klook.com/en-US/destination/p50340243-niseko/");

const TRIPCOM = tripcomHotelListUrl("kutchan", "where-to-stay-in-niseko");
const HIRAFU_HOTELS = hotelAreaUrl(HOTEL_AREAS.hirafu, "en");
const NISEKO_HOTELS = hotelAreaUrl(HOTEL_AREAS.niseko, "en");

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type AreaRow = { area: string; lifts: string; evenings: string; airport: string; who: string };

/** The comparison table. First row is the answer. */
const areaRows: AreaRow[] = [
  {
    area: "Grand Hirafu (Hirafu)",
    lifts: "Ski-in ski-out lodgings metres from the Hirafu lifts",
    evenings: "The village Klook's Niseko guide names for restaurants and nightlife; après at the base",
    airport: "Ski bus 3 hr 33 min (¥6,000); Resort Liner about 2 hr 30 min direct; from Sapporo 3 hr 06 min",
    who: "First trips, groups, anyone who wants dinner on foot",
  },
  {
    area: "Niseko Village",
    lifts: "Ski-in ski-out hotels at the base of Niseko Village Ski Resort",
    evenings: "Niseko-yo's 15 restaurants plus the hotel restaurants; quieter than Hirafu",
    airport: "Ski bus 3 hr 16 min to Hilton Niseko Village; from Sapporo 3 hr 26 min",
    who: "Families and hotel-based stays",
  },
  {
    area: "Annupuri",
    lifts: "Ski-in ski-out at the Annupuri base",
    evenings: "Few: hotel restaurants and the NOOK grill (17:00–20:00, 19 Dec – 28 Feb)",
    airport: "Ski bus 2 hr 56 min — its first Niseko stop; from Sapporo 3 hr 41 min",
    who: "Quiet nights, onsen, the shortest airport ride",
  },
  {
    area: "Kutchan (town)",
    lifts: "No lifts: Kutchan line bus to Hirafu and Hilton Niseko Village, 30 min end to end, 6 a day",
    evenings: "A working town around JR Kutchan Station, not a ski village",
    airport: "No stop in the ski bus timetable; JR via Otaru (about 72 min, then a local train), or Chuo Bus from Sapporo 2 hr 39 min, ¥2,320",
    who: "Rail-pass and budget trips, drivers",
  },
];

const faqItems = [
  {
    q: "Where should I stay in Niseko?",
    a: `Grand Hirafu for a first trip: its lodgings are metres from the lifts, it is the village Klook's Niseko guide names for restaurants and nightlife, and the airport ski bus reaches it in 3 hours 33 minutes for ¥6,000. Niseko Village suits families who want a ski-in hotel, Annupuri a quiet base that the bus reaches first (2 hours 56 minutes), and Kutchan town a budget or rail-pass trip, 30 minutes by bus from the slopes. Checked ${CHECKED}.`,
  },
  {
    q: "Should I stay in Hirafu or Kutchan?",
    a: "Hirafu if you are skiing every day: you walk to the lifts and to dinner. Kutchan only if price or the train matters more — it has the JR station and the Chuo Bus from Sapporo (2 hours 39 minutes, ¥2,320, no booking), but no lifts, and the Kutchan line bus to Hirafu and Niseko Village runs six times a day.",
  },
  {
    q: "Can you stay in Sapporo and ski Niseko?",
    a: "Yes, as a day trip, but it is a long one: the ski bus from Sapporo Station takes 3 hours 6 minutes to Hirafu each way (¥6,000 one way, ¥10,000 return). For one day, a lift-pass-and-bus package from Sapporo is simpler; for two or more ski days, sleep in Niseko.",
  },
  {
    q: "When should I book Niseko accommodation?",
    a: "As soon as your dates are fixed. Niseko United reported on 31 March 2026 that properties had begun releasing 2026–27 winter availability, and warns that availability becomes limited in peak periods; peak lift-pass season runs from 24 December 2026 to 28 February 2027. Book the airport ski bus at least 3 days ahead, earlier for late December to early January.",
  },
  {
    q: "How do you get between the Niseko villages?",
    a: "On the Niseko United Shuttle, which links the four resort areas in winter and is free to ride with a valid lift pass for the day; others pay the bus fare. Taxis are in high demand in busy weeks, so plan dinners in another village ahead.",
  },
];

// 58 characters; the brand does not fit inside 60.
const TITLE = "Where to Stay in Niseko 2026-27: Hirafu, Village or Kutchan";
const DESCRIPTION =
  "Where to stay in Niseko: Grand Hirafu for lifts and dinner on foot (ski bus ¥6,000, 3.5 hr from the airport), Niseko Village, Annupuri or Kutchan town.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/sapporo-to-niseko-transfer", title: "Sapporo to Niseko: Bus vs Train vs Shuttle" },
  { href: "/guides/attractions/niseko-lift-ticket", title: "Niseko Lift Pass 2026-27: All Mountain, One Resort & Night" },
  { href: "/guides/attractions/niseko-ski-tours", title: "Niseko Ski Tours" },
  { href: "/guides/attractions/where-to-stay-in-sapporo", title: "Where to Stay in Sapporo" },
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
  { href: "/guides/money/japan-ski-travel-insurance", title: "Best Travel Insurance for Skiing in Japan (2026)" },
  { href: "/guides/attractions/rusutsu-lift-ticket", title: "Rusutsu Lift Ticket" },
  { href: "/guides/transport/new-chitose-airport-to-sapporo", title: "New Chitose Airport to Sapporo" },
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

export default function WhereToStayInNisekoPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Where to Stay in Niseko", item: URL },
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
          <span className={styles.breadCurrent}>Where to Stay in Niseko</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Where to Stay in Niseko 2026-27: <br />Hirafu, Niseko Village, Annupuri or Kutchan
          </h1>
          <p className={styles.heroSubtitle}>
            The four places to sleep for Niseko United, compared on the walk to the lifts, the evenings and the winter
            ski bus from New Chitose and Sapporo.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "4 areas compared", "2026–27 ski bus times"].map((t) => (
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

        {/* One Simbye-first eSIM line on the first screen (task jtk-20261208-P01). */}
        <EsimQuickLine />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>First trip</p>
                <p className={styles.verdictStatValue}>Grand Hirafu</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Families, quiet</p>
                <p className={styles.verdictStatValue}>Niseko Village or Annupuri</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Budget, by train</p>
                <p className={styles.verdictStatValue}>Kutchan — 30 min by bus</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              <strong>Where to stay in Niseko</strong>: <strong>Grand Hirafu</strong> for a first trip — lodgings metres
              from the lifts and the village for restaurants and nightlife — with <strong>Niseko Village</strong> for a
              ski-in hotel, <strong>Annupuri</strong> for quiet nights and <strong>Kutchan</strong> town for a budget or
              rail-pass trip, 30 minutes by bus from the slopes. The airport ski bus (¥6,000, booking required) runs
              from 12 December 2026 and reaches Hirafu in <strong>3 hours 33 minutes</strong>. The season runs December
              to March, and peak weeks from 24 December to 28 February fill first, so book the room as soon as your
              dates are fixed. Checked {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={HIRAFU_HOTELS} {...kBtn} className={styles.verdictBtn}>
                Grand Hirafu hotels on Klook →
              </KlookLink>
              <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                Compare Kutchan & Hirafu on Trip.com →
              </a>
            </div>
          </div>
        </div>

        {/* Ski cards under the main CTA (task jtk-20261208-P01). */}
        <WinterSkiSameDayCards page="niseko" />

        {/* Stay22 hotel map and button right after the answer (task jtk-20261221-A50). */}
        <div className={styles.bodySection}>
          <Stay22Map place="hirafu" withButton />
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Where Should You Stay in Niseko?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Grand Hirafu, unless you want a quiet hotel base or a cheap one.</strong> Niseko is several resort
            villages rather than one town, so the area decides whether dinner is a walk or a shuttle. The first row is
            the answer; airport times are the Niseko Ski Bus from New Chitose&apos;s domestic terminal.
          </p>
          <SimpleTable
            head={["Area", "To the lifts", "Food and evenings", "Airport ski bus", "Best for"]}
            rows={[
              [
                "Verdict",
                <strong key="v">First trip → Grand Hirafu</strong>,
                "Families → Niseko Village",
                "Shortest ride, quiet → Annupuri",
                "Budget, JR → Kutchan",
              ],
              ...areaRows.map((r) => [r.area, r.lifts, r.evenings, r.airport, r.who]),
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29. Sources: {ext(NU_BUS_URL, "Niseko United, Niseko Ski Bus 2026–27")} (12 Dec 2026 –
            21 Mar 2027; airport 10:00 → Annupuri 12:56, Hilton Niseko Village 13:16, Hirafu 13:33; Sapporo 7:50 →
            Hirafu 10:56, Village 11:16, Annupuri 11:31); {ext(NU_STAY_URL, "Niseko United, accommodation")}{" "}
            (ski-in ski-out); {ext(NU_DINING_URL, "Niseko United, resort dining")};{" "}
            {ext(KUTCHAN_BUS_URL, "Niseko Bus, Kutchan line winter timetable")}; <KlookLink href={KLOOK_GUIDE_URL} target="_blank" rel="sponsored nofollow noopener">Klook&apos;s Niseko guide</KlookLink>{" "}
            (Hirafu for restaurants and nightlife). Resort Liner and Chuo Bus figures from{" "}
            <Link href="/guides/transport/sapporo-to-niseko-transfer">Sapporo to Niseko transfer</Link>, read {PRIOR}.
          </p>
        </section>

        <HotelStayBlock
          city="niseko"
          areas={["hirafu", "niseko", "sapporoStation"]}
          heading="Niseko Hotels by Area: Grand Hirafu, All Niseko, Sapporo"
          intro="Grand Hirafu has its own search; the Niseko search covers Niseko Village, Annupuri and Hanazono too. Each Trip.com button opens the Kutchan list, which is where Trip.com files Hirafu."
          mapArea={false}
        />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Head to head</span>
          <h2 className={styles.sectionTitle}>Hirafu or Kutchan?</h2>
          <p className={styles.bodyText}>
            <strong>Hirafu if you ski every day; Kutchan only if price or the train matters more.</strong> In Hirafu you
            walk to the lifts and to dinner. Kutchan is the town around JR Kutchan Station: no lifts, and Niseko
            Bus&apos;s winter Kutchan line runs from Kutchan Station via the Hirafu Welcome Center to Hilton Niseko
            Village six times a day (first 7:35, last 15:40), 30 minutes end to end. What Kutchan does have is the
            connection: the Chuo Bus Kosoku Niseko-go from Sapporo in 2 hours 39 minutes for ¥2,320 with no booking,
            and JR via Otaru — which the <Link href="/guides/transport/hokkaido-rail-pass">Hokkaido Rail Pass</Link>{" "}
            covers, but which takes paper tickets only, not IC cards.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — {ext(KUTCHAN_BUS_URL, "Niseko Bus timetables")} (Kutchan line, 2026 winter).
            Chuo Bus and JR: <Link href="/guides/transport/sapporo-to-niseko-transfer">Sapporo to Niseko bus</Link>,
            read {PRIOR}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HIRAFU_HOTELS} {...kBtn} className={styles.pickCta}>
              Check Grand Hirafu hotels →
            </KlookLink>
            <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.pickCta}>
              Kutchan hotels on Trip.com →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>From Sapporo</span>
          <h2 className={styles.sectionTitle}>Can You Stay in Sapporo and Ski Niseko?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, for one day — but it is about 3 hours each way.</strong> The Niseko Ski Bus leaves Sapporo
            Station&apos;s North Gate at 7:50 and 9:20 and reaches Hirafu at 10:56 and 12:26; the last bus back leaves
            Hirafu at 15:59 and reaches Sapporo Station at 19:05. That is ¥6,000 one way or ¥10,000 return, booked
            ahead, for three and a half to five hours on the snow. For a single day a{" "}
            <KlookLink href={nisekoHirafuLiftPassBusTour.url} {...kBtn}>lift pass and bus package from Sapporo</KlookLink>{" "}
            is simpler; for two or more ski days, sleep in Niseko. Every way there, with times and fares, is in{" "}
            <Link href="/guides/transport/sapporo-to-niseko-transfer">Sapporo to Niseko transfer</Link>, and the city
            side is in <Link href="/guides/attractions/where-to-stay-in-sapporo">where to stay in Sapporo</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — {ext(NU_BUS_URL, "Niseko United, Niseko Ski Bus")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nisekoHirafuLiftPassBusTour.url} {...kBtn} className={styles.pickCta}>
              Hirafu lift pass + bus from Sapporo →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Between villages</span>
          <h2 className={styles.sectionTitle}>How Do You Get Between the Niseko Villages?</h2>
          <p className={styles.bodyText}>
            <strong>On the Niseko United Shuttle.</strong> It links the four resort areas in winter and is free to ride
            with a valid lift pass for the day — scanning a day pass on the bus activates that day — while everyone
            else pays the fare. The All Mountain Pass that covers all four areas is ¥13,500 a day for adults in peak
            season (24 December 2026 to 28 February 2027); see <Link href="/guides/attractions/niseko-lift-ticket">Niseko
            lift pass</Link> prices for the single-resort tickets too. Staying in Hirafu or Hanazono for a short trip, the
            shared Hirafu + Hanazono ticket is ¥12,500 a day at peak, ¥1,000 under the All Mountain Pass; the{" "}
            <Link href="/guides/attractions/niseko-lift-ticket">Niseko lift pass 2026-27</Link> guide sets the two side
            by side. Niseko United also warns that taxis are in high demand in busy weeks, so a dinner in
            another village is one to plan before you go.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-29 — {ext(NU_SHUTTLE_URL, "Niseko United, shuttle bus")} and{" "}
            {ext(NU_FIRST_URL, "first time in Niseko")}; pass price read {PRIOR}.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>When Should You Book Niseko Accommodation?</h2>
          <p className={styles.bodyText}>
            <strong>As soon as your dates are fixed.</strong> Niseko United reported on 31 March 2026 that hotels,
            apartments and chalets had begun releasing 2026–27 winter availability, and warns that availability
            becomes limited in peak periods. No one publishes a &ldquo;book X weeks ahead&rdquo; figure; what is
            published is the calendar — lifts from 28 November 2026, peak from 24 December to 28 February, the ski bus
            from 12 December 2026 to 21 March 2027 (dates move with the snow), booked at least 3 days ahead and earlier
            for late December to early January. After the room, the rental: Niseko United advises booking it ahead in
            peak periods, and the <Link href="/guides/attractions/niseko-ski-tours">Niseko ski tours</Link> guide
            compares lessons and rental. Before the lift pass, check your insurance: many standard travel policies
            exclude skiing and snowboarding unless winter-sports cover is added, and some exclude off-piste and backcountry
            terrain — see our guide to{" "}
            <Link href="/guides/money/japan-ski-travel-insurance">travel insurance for skiing and snowboarding in Japan</Link>.
            Niseko against Hakuba, Rusutsu and the other big resorts is in our <Link href="/guides/attractions/best-ski-resorts-japan">best ski resorts in Japan</Link> comparison.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NISEKO_HOTELS} {...kBtn} className={styles.pickCta}>
              All Niseko hotels →
            </KlookLink>
            <KlookLink href={nisekoSkiSnowboardRental.url} {...kBtn} className={styles.pickCta}>
              Niseko rental →
            </KlookLink>
            <KlookLink href={nisekoResortShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Niseko shuttle bus →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Book before you fly"
          heading="What Should You Book with a Niseko Room?"
          intro="The bed decides the bus stop, so book the room first, then the seat and the gear. Klook prices change by date, so open a listing for the figure on yours."
          items={whereToStayNisekoTripPrep}
        />

        <BookingEsimCard lead="Ski bus confirmations, lift status and the shuttle times — get mobile data before you land for Niseko." />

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
            <h2 className={styles.ctaBannerTitle}>Book the room, then the bus</h2>
            <p className={styles.ctaBannerDesc}>
              Grand Hirafu for most first trips; the ski bus and the rental follow from where you sleep.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={HIRAFU_HOTELS} {...kBtn} className={styles.ctaBannerBtn}>
                Grand Hirafu hotels →
              </KlookLink>
              <KlookLink href={hokkaidoPrivateCarCharterNiseko.url} {...kBtn} className={styles.ctaBannerBtn}>
                Private car to Niseko →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
