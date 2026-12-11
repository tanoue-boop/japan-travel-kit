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
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";
import {
  hakubaAirportShuttleBus,
  hakubaHotelsUrl,
  hakubaSkiSnowboardRental,
  naganoHakubaShuttleBus,
  whereToStayHakubaTripPrep,
} from "../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../lib/klook-links-a35";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import EsimQuickLine from "../../../components/EsimQuickLine";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";

/**
 * Where to Stay in Hakuba, added 30 Nov 2026 (task-jtk-20261130-02).
 *
 * The where-to-stay-in-niseko shape for the Hakuba valley: Happo, Wadano, Echoland and
 * the Goryu / Hakuba47 side, compared on the free resort shuttles, the buses in from
 * Nagano and Tokyo and the evenings. Split from hakuba-ski-tours (transfers, rental,
 * tours), the A35 lift-ticket pages (prices) and tokyo-to-hakuba (getting there). No
 * hotel names as recommendations, no rates.
 *
 * Read on 30 Nov 2026 (node fetch unless noted):
 *   hakubavalley.com/cms/wp-content/uploads/2026/11/26-27-New-Timetable.pdf (the
 *     2026–27 shuttle timetable, read as a PDF):
 *     - Line V, all resorts: adults ¥1,000 / children ¥500, online or tap to pay, no
 *       cash; free with a Hakuba Valley all-mountain pass on ski days; V2 all services
 *       23 Dec 2026 – 8 Mar 2027.
 *     - Free resort shuttles: "basically" only between the ski resort and the
 *       accommodation you stay at, no transfers.
 *     - Line H, Happo-One loop, 19 Dec 2026 – 28 Mar 2027, hourly 8:00–16:00 plus
 *       16:30 from Happo Bus Terminal (10 a day each way): Happo BT → Nakiyama 8:06 →
 *       Gondola 8:11 → Kokusai Evergreen → Mominoki / Tokyu (Wadano) → Gakuto Villas →
 *       SPICY Wadano → Sakka Slope → Happo BT 8:27.
 *     - Line E, Echoland → Happo-One & Iwatake, 18 Dec – 28 Mar: Echoland Main Str.
 *       8:01 / 9:01 / 10:01 → Happo Nakiyama 8:09 / 9:09 / 10:09 → Iwatake 8:22.
 *     - Line F (Hakuba47) and Line G (Goryu), 19 Dec – 31 Mar, four runs each way from
 *       Misorano / Echoland / Happo / Wadano; G7 from the Goryu area; G1 via JR Kamishiro.
 *     - Line L, Hakuba47 & Goryu triangle shuttle, 19 Dec – 31 Mar: Escal Plaza →
 *       Iimori 5 min → Hakuba47 10 min, 11 runs north 8:40–16:00, 12 south.
 *     - Line HAS, Hakuba Après-ski Shuttle, Happo Bus Terminal ⇔ Echoland (SPICY),
 *       18 Dec 2026 – 28 Feb 2027, 16:00–23:00, about every 10 min (2 minibuses, no
 *       timetable), ¥500 adults and children.
 *   happo-one.jp/en/association/accommodation/ — Happo-one's own lodging list, by
 *     district: Happo, Happo foothills, Wadano, Happo-guchi, Mizuho / Echoland,
 *     Misorano, Donguri-mura.
 *   happo-one.jp/en/access/by-train/ — Hakuba Station → Happo-one 5 min by the
 *     Sarukura line bus.
 *   alpico.co.jp/traffic/express/nagano_hakuba/ + winter timetable and fare PDFs —
 *     winter 12 Dec 2026 – 26 Mar 2027, all reservation; direct Nagano Sta. East exit
 *     8:15 → Happo BT 9:25 (70 min); 7:55 → Hakuba Goryu 9:00 → Hakuba Sta. 9:05 →
 *     Happo BT 9:10; ¥3,500 to Goryu / Hakuba Sta. / Happo / Iwatake, ¥3,800 to
 *     Tsugaike; booking opens 2 months ahead at 4:00.
 *   alpico.co.jp/traffic/express/hakuba_shinjuku/ — winter 5 Dec 2026 – 31 Mar 2027;
 *     winter stops Hakuba Goryu, Hakuba-cho, Snow Peak Land Station, Happo BT (Goryu
 *     Escal Plaza during its night operation, 19 Dec – 19 Mar); booking opens 1 month
 *     ahead; peak days 25 Dec – 3 Jan, 11–14 Feb, 20–23 Feb.
 * Carried: Happo-one peak 19 Dec 2026 – 22 Mar 2027 and ¥9,800 a day, Hakuba Valley
 * ticket ¥11,100 (hakuba-happo-one-lift-ticket, 28 Nov); Goryu & Hakuba47 ¥9,500 online
 * (hakuba-goryu-47-lift-ticket, 28 Nov).
 * No official or Klook price band by area could be confirmed: Klook's hotel search shows
 * rates only for a chosen date, so the table points to the search instead of a range.
 */

const CHECKED = checkedLabel("2026-11-30");
const PRIOR = checkedLabel("2026-11-28");

const ROUTE = "/guides/attractions/where-to-stay-in-hakuba";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const HV_TIMETABLE_URL = "https://www.hakubavalley.com/cms/wp-content/uploads/2026/11/26-27-New-Timetable.pdf";
const HV_SHUTTLE_URL = "https://www.hakubavalley.com/en/access_en/shuttlebus_en/";
const HAPPO_STAY_URL = "https://www.happo-one.jp/en/association/accommodation/";
const HAPPO_TRAIN_URL = "https://www.happo-one.jp/en/access/by-train/";
const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";

const TRIPCOM = tripcomHotelListUrl("hakuba", "where-to-stay-in-hakuba");

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type AreaRow = { area: string; who: string; lifts: string; arrive: string; book: ReactNode };

const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

/** The comparison table. First row is the answer. */
const areaRows: AreaRow[] = [
  {
    area: "Happo (around Happo Bus Terminal)",
    who: "A first trip without a car: every bus in ends here, and the evening shuttle to Echoland leaves from here",
    lifts: "Free Line H loop bus from Happo Bus Terminal to the Happo-one base, hourly 8:00–16:30 (Gondola 11 min); Hakuba Station to Happo-one is 5 min by local bus",
    arrive: "Where the buses end: Nagano direct bus 70 min (¥3,500), Shinjuku bus 5 h 13 min",
    book: <KlookLink href={hakubaHotelsUrl} {...kBtn}>Klook (Hakuba search)</KlookLink>,
  },
  {
    area: "Wadano (Happo-one's Sakka / Kokusai side)",
    who: "Ski-first trips on Happo-one's Sakka and Kokusai slopes, away from the bus terminal",
    lifts: "On the same free Line H loop: Wadano hotel stops, SPICY Wadano and the Sakka Slope stop; Line F and G to Hakuba47 and Goryu also start here",
    arrive: "Get off at Happo Bus Terminal, then the loop bus or a taxi",
    book: <KlookLink href={hakubaHotelsUrl} {...kBtn}>Klook (Hakuba search)</KlookLink>,
  },
  {
    area: "Echoland (with Mizuho and Misorano)",
    who: "Groups who go out in the evening and ski several resorts: the most free resort lines pass through",
    lifts: "No lifts. Free Line E to Happo Nakiyama in 8 min (3 morning runs) and on to Iwatake; free lines to Tsugaike, Hakuba47 and Goryu also stop here",
    arrive: "Happo Bus Terminal, then the shuttle; the paid après-ski shuttle links it with Happo 16:00–23:00",
    book: <KlookLink href={hakubaHotelsUrl} {...kBtn}>Klook (Hakuba search)</KlookLink>,
  },
  {
    area: "Goryu / Hakuba47 (Kamishiro side)",
    who: "Two linked resorts on one ticket, and evenings at Goryu's Escal Plaza (night operation 19 Dec – 19 Mar)",
    lifts: "Free Line L triangle shuttle: Escal Plaza → Iimori 5 min → Hakuba47 10 min, 11–12 runs a day; Line G7 from Goryu-area lodgings",
    arrive: "First stop of the Nagano bus (Hakuba Goryu, 65 min, ¥3,500); the Shinjuku bus stops at Hakuba Goryu too",
    book: <KlookLink href={hakubaGoryu47LiftRental.url} {...kBtn}>Klook (Goryu & 47 ticket)</KlookLink>,
  },
];

const faqItems = [
  {
    q: "Where is the best area to stay in Hakuba?",
    a: `Happo, around Happo Bus Terminal, for a first trip without a car: the Nagano bus (70 minutes direct, ¥3,500) and the Shinjuku bus both end there, the free Line H shuttle runs from it to the Happo-one base every hour from 8:00, and the evening shuttle to Echoland leaves from it. Wadano suits a Happo-one stay on the Sakka and Kokusai side, Echoland a group that goes out in the evening and skis several resorts, and Goryu / Hakuba47 two linked resorts on one ticket. Checked ${CHECKED}.`,
  },
  {
    q: "Is it better to stay in Echoland or Happo?",
    a: "Happo if you will ski Happo-one most days or arrive by bus: you are on the free loop bus and at the bus terminal. Echoland if evenings and a mix of resorts matter more: it has no lifts, but free resort shuttles to Happo-one (8 minutes), Iwatake, Tsugaike, Hakuba47 and Goryu stop there, and the ¥500 après-ski shuttle runs between Echoland and Happo Bus Terminal from 16:00 to 23:00, about every 10 minutes (18 December 2026 – 28 February 2027).",
  },
  {
    q: "How far in advance should I book Hakuba accommodation?",
    a: "As soon as your dates are fixed, and before the buses. No official lead time is published; what is published is the calendar: Happo-one's peak season runs 19 December 2026 to 22 March 2027, Alpico's peak bus days are 25 December – 3 January, 11–14 February and 20–23 February, and the reservation-only Nagano–Hakuba buses open two months ahead (the Shinjuku bus one month ahead). Book the room first, then the seats.",
  },
  {
    q: "Do you need a car in Hakuba?",
    a: "No. Free resort shuttles run from the lodging areas to Happo-one, Iwatake, Tsugaike, Hakuba47 and Goryu from mid-December, but they only carry you between your lodging and that resort, with no transfers. To move between resorts, the Hakuba Valley Line V bus is ¥1,000 for adults (free on ski days with a Hakuba Valley all-mountain ticket), and the Line L shuttle links Goryu and Hakuba47.",
  },
];

// 57 characters; the brand does not fit inside 60.
const TITLE = "Where to Stay in Hakuba 2026-27: Happo, Echoland or Goryu";
const DESCRIPTION =
  "Where to stay in Hakuba: Happo for the buses and the free Happo-one loop, Wadano for the Sakka side, Echoland for evenings, Goryu/47 for one lift ticket.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/tokyo-to-hakuba", title: "Tokyo to Hakuba 2026-27: Bus vs Shinkansen vs Airport Bus" },
  { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours (2026-27): Tokyo Access, Lifts & Resorts" },
  { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "Hakuba Happo-One Lift Pass 2026-27: ¥9,800/Day & Early Bird" },
  { href: "/guides/attractions/hakuba-goryu-47-lift-ticket", title: "Hakuba Goryu & 47 Lift Pass 2026-27" },
  { href: "/guides/attractions/tsugaike-kogen-lift-ticket", title: "Tsugaike Lift Ticket Prices" },
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
  { href: "/guides/attractions/where-to-stay-in-niseko", title: "Where to Stay in Niseko" },
  { href: "/guides/money/japan-ski-travel-insurance", title: "Best Travel Insurance for Skiing in Japan (2026)" },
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

export default function WhereToStayInHakubaPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Where to Stay in Hakuba", item: URL },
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
          <span className={styles.breadCurrent}>Where to Stay in Hakuba</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Where to Stay in Hakuba 2026-27: <br />Happo, Wadano, Echoland or Goryu
          </h1>
          <p className={styles.heroSubtitle}>
            The four places to sleep in the Hakuba valley, compared on the free resort shuttles, the buses in from
            Nagano and Tokyo, and the evenings.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "4 areas compared", "2026–27 shuttle timetable"].map((t) => (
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
                <p className={styles.verdictStatLabel}>First trip, no car</p>
                <p className={styles.verdictStatValue}>Happo</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Evenings out</p>
                <p className={styles.verdictStatValue}>Echoland — 8 min shuttle to Happo-one</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Two resorts, one ticket</p>
                <p className={styles.verdictStatValue}>Goryu / Hakuba47</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              <strong>Where to stay in Hakuba</strong>: <strong>Happo</strong> for a first trip without a car — the
              Nagano bus (70 minutes direct, ¥3,500) ends at Happo Bus Terminal, and the free Line H shuttle runs from
              there to the Happo-one base every hour from 8:00, reaching the gondola in 11 minutes. <strong>Wadano</strong>{" "}
              sits on the same loop on Happo-one&apos;s Sakka and Kokusai side, <strong>Echoland</strong> has no lifts
              but an 8-minute free shuttle to Happo-one and a ¥500 evening shuttle to Happo (16:00–23:00), and{" "}
              <strong>Goryu / Hakuba47</strong> share a free shuttle between two linked resorts, 5 to 10 minutes apart.
              Shuttle times are the Hakuba Valley 2026–27 timetable, checked {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.verdictBtn}>
                Hakuba hotels on Klook →
              </KlookLink>
              <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                Compare Hakuba on Trip.com →
              </a>
            </div>
          </div>
        </div>

        {/* Ski cards under the main CTA (task jtk-20261208-P01). */}
        <WinterSkiSameDayCards page="hakuba" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Where Is the Best Area to Stay in Hakuba?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Happo, unless you want Happo-one&apos;s far side, a night out or two linked resorts.</strong> Hakuba is a valley
            of separate villages, so the area decides which free shuttle passes your door. The first row is the answer;
            the free resort shuttles run from mid-December to late March and only carry you between your lodging and
            that resort.
          </p>
          <SimpleTable
            head={["Area", "Best for", "To the lifts", "Arriving by bus", "Book on"]}
            rows={[
              [
                "Verdict",
                <strong key="v">First trip → Happo</strong>,
                "Happo-one's Sakka side → Wadano",
                "Evenings → Echoland",
                "Two resorts → Goryu / Hakuba47",
              ],
              ...areaRows.map((r) => [r.area, r.who, r.lifts, r.arrive, r.book]),
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30. Sources: {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle bus timetable 2026–27")}{" "}
            (Line H 19 Dec 2026 – 28 Mar 2027; Line E Echoland Main Str. 8:01 → Happo Nakiyama 8:09; Line L Escal Plaza →
            Iimori 5 min → Hakuba47 10 min; Line HAS 16:00–23:00, ¥500);{" "}
            {ext(HAPPO_STAY_URL, "Happo-one, accommodation by district")} (Happo, Wadano, Mizuho / Echoland, Misorano);{" "}
            {ext(HAPPO_TRAIN_URL, "Happo-one, access by train")} (Hakuba Station → Happo-one 5 min);{" "}
            {ext(ALPICO_NAGANO_URL, "Alpico, Nagano–Hakuba express bus")} (winter 12 Dec 2026 – 26 Mar 2027,
            reservation; ¥3,500); {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba highway bus")}. Room prices:
            neither the resorts nor Klook publish a range by area, so open the Klook or Trip.com search for your dates.
          </p>
        </section>

        <HotelStayBlock
          city="hakuba"
          heading="Hakuba Hotels: the Valley Search and Nagano"
          intro="Klook's Hakuba search covers the whole valley, Happo to Goryu; Nagano city is the base for a trip that mixes Hakuba with other Nagano resorts."
          mapArea="hakuba"
        />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Head to head</span>
          <h2 className={styles.sectionTitle}>Is It Better to Stay in Echoland or Happo?</h2>
          <p className={styles.bodyText}>
            <strong>Happo if you will ski Happo-one most days or arrive by bus; Echoland if evenings and a mix of
            resorts matter more.</strong> Happo puts you at the bus terminal where the Nagano and Shinjuku buses end and
            on the free Line H loop, which leaves Happo Bus Terminal every hour from 8:00 to 16:00 (plus 16:30), calls at
            the Nakiyama slope after 6 minutes and the gondola after 11, and comes back via Wadano in 27 minutes.
            Echoland has no lifts, but more of the free resort lines pass through it: Line E reaches Happo Nakiyama in 8
            minutes and goes on to Iwatake, and the Tsugaike, Hakuba47 and Goryu lines stop at Echoland or neighbouring
            Misorano. Between the two, the Hakuba Après-ski Shuttle runs Happo Bus Terminal ⇔ Echoland from 16:00 to
            23:00, about every 10 minutes, for ¥500 (18 December 2026 to 28 February 2027).
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle bus timetable 2026–27")} (Lines H,
            E, T, F, G and HAS).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.pickCta}>
              Check Hakuba hotels →
            </KlookLink>
            <KlookLink href={hakubaSkiSnowboardRental.url} {...kBtn} className={styles.pickCta}>
              Hakuba rental (1–7 days) →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Goryu side</span>
          <h2 className={styles.sectionTitle}>Should You Stay Near Goryu and Hakuba47?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, if those two resorts are the trip.</strong> They are linked and share a lift ticket (¥9,500 a
            day online on the{" "}
            <Link href="/guides/attractions/hakuba-goryu-47-lift-ticket">Hakuba47 and Goryu lift ticket</Link> page,
            read {PRIOR}), and the free Line L triangle shuttle runs Escal Plaza → Iimori → Hakuba47 in 10 minutes, 11
            times a day northbound from 8:40 and 12 times southbound until 17:10 (19 December 2026 to 31 March 2027).
            The Nagano bus reaches Hakuba Goryu first, in about 65 minutes, and the Shinjuku bus stops there too. For
            Happo-one days you need the paid Line V valley bus (¥1,000, free on ski days with a Hakuba Valley ticket) or
            the free Goryu-bound lines in reverse.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(HV_TIMETABLE_URL, "Hakuba Valley timetable")} (Lines L, G, V) and{" "}
            {ext(ALPICO_NAGANO_URL, "Alpico winter timetable")} (Nagano 7:55 → Hakuba Goryu 9:00).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakubaGoryu47LiftRental.url} {...kBtn} className={styles.pickCta}>
              Goryu &amp; Hakuba47 ticket + rental →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>How Far in Advance Should I Book Hakuba Accommodation?</h2>
          <p className={styles.bodyText}>
            <strong>As soon as your dates are fixed, and before the buses.</strong> Neither the resorts nor Hakuba
            Valley publish a lead time; what is published is the calendar. Happo-one&apos;s peak season runs from 19
            December 2026 to 22 March 2027 (¥9,800 a day, see{" "}
            <Link href="/guides/attractions/hakuba-happo-one-lift-ticket">Happo-one lift ticket</Link>). Alpico&apos;s
            peak bus days are 25 December – 3 January, 11–14 February and 20–23 February. The Nagano–Hakuba express buses
            are reservation-only from 12 December and open two months ahead at 4:00; the Shinjuku bus opens one month
            ahead. So: room first, then the seats, then the rental. How to get there, with every fare, is in{" "}
            <Link href="/guides/transport/tokyo-to-hakuba">Tokyo to Hakuba</Link>; transfers, rental and tours are in{" "}
            <Link href="/guides/attractions/hakuba-ski-tours">Hakuba ski tours</Link>; which resort to ski on
            which day from your base is in the 5-day{" "}
            <Link href="/guides/attractions/hakuba-5-day-ski-itinerary">Hakuba ski itinerary</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(ALPICO_NAGANO_URL, "Alpico, Nagano–Hakuba")} and{" "}
            {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba")}; Happo-one season read {PRIOR}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.pickCta}>
              Hakuba hotels →
            </KlookLink>
            <KlookLink href={naganoHakubaShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Nagano → Hakuba bus →
            </KlookLink>
            <KlookLink href={hakubaAirportShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Airport → Hakuba coach →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Getting around</span>
          <h2 className={styles.sectionTitle}>Do You Need a Car in Hakuba?</h2>
          <p className={styles.bodyText}>
            <strong>No.</strong> The free resort shuttles cover Happo-one, Iwatake, Tsugaike, Hakuba47 and Goryu from the
            lodging areas, but Hakuba Valley states they carry you only between your lodging and that resort, with no
            transfers. Between resorts, the Line V valley bus is ¥1,000 for adults and ¥500 for children, paid online or
            by tap (no cash), and free on ski days with a Hakuba Valley all-mountain ticket. Buses in the late afternoon,
            especially the last one, are the crowded ones.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(HV_TIMETABLE_URL, "Hakuba Valley timetable 2026–27")} and{" "}
            {ext(HV_SHUTTLE_URL, "Hakuba Valley shuttle bus page")}.
          </p>
        </section>

        <KlookTripPrep
          label="Book before you fly"
          heading="What Should You Book with a Hakuba Room?"
          intro="The bed decides the shuttle, so book the room first, then the bus and the gear. Klook prices change by date, so open a listing for the figure on yours."
          items={whereToStayHakubaTripPrep}
        />

        <BookingEsimCard lead="Bus bookings, lift status and the shuttle times — get mobile data before you land for Hakuba." />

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
              Happo for most first trips; the shuttle, the bus seat and the rental follow from where you sleep.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.ctaBannerBtn}>
                Hakuba hotels →
              </KlookLink>
              <KlookLink href={naganoHakubaShuttleBus.url} {...kBtn} className={styles.ctaBannerBtn}>
                Nagano → Hakuba bus →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
