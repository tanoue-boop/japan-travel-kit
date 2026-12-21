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
import { agodaCityUrl } from "../../../lib/agoda-links";
import Stay22Map from "../../../components/Stay22Map";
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
 *
 * Rank pass, 18 Dec 2026 (task jtk-20261218-R05): "hakuba accommodation 2026" / "where to
 * stay in hakuba". Title changed once (first change since creation). Read on 18 Dec:
 *   happo-one.jp/en/ticket/ — 2026-27 seasons: early 1–18 Dec 2026, peak 19 Dec 2026 –
 *     22 Mar 2027 (¥9,800), spring 23 Mar – 5 May 2027.
 *   happo-one.jp/en/news/40159/ (17 Dec) — reopening 19 Dec after a pause for lack of
 *     snow (grand opening was 22 Nov); shuttles from 18 Dec; Lines E-1–E-3 call at Happo
 *     Gondola Station instead of Nakiyama, H-3 stops at the gondola.
 *   happo-one.jp/en/association/accommodation/ — 121 lodgings by district, counted by
 *     name: Happo 51, Happo foothills 8, Happo-guchi 8, Wadano 20, Mizuho 5, Echoland 7,
 *     Misorano 18, Donguri-mura 2, other 2. Goryu, Iwatake and Hakuba Station lodgings
 *     are not on this list, so no count is given for them.
 *   hakubavalley.com/en/ski_resort_info_en/ — Goryu: Alps-daira open until the end of
 *     Golden Week; Toomi and Iimori "ideal for beginners, kids and families"; Hakuba's
 *     largest night-skiing area. Hakuba47 linked to Goryu on one pass.
 *   26-27 timetable PDF (re-read) — Line V starts at JR Hakuba Sta. and calls at Happo
 *     Bus Terminal; Line I (Iwatake) 18 Dec 2026 – 28 Mar 2027.
 */

const CHECKED = checkedLabel("2026-11-30");
const PRIOR = checkedLabel("2026-11-28");
const NOW = checkedLabel("2026-12-18");

const ROUTE = "/guides/attractions/where-to-stay-in-hakuba";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const HV_TIMETABLE_URL = "https://www.hakubavalley.com/cms/wp-content/uploads/2026/11/26-27-New-Timetable.pdf";
const HV_SHUTTLE_URL = "https://www.hakubavalley.com/en/access_en/shuttlebus_en/";
const HAPPO_STAY_URL = "https://www.happo-one.jp/en/association/accommodation/";
const HAPPO_TRAIN_URL = "https://www.happo-one.jp/en/access/by-train/";
const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";
const HAPPO_TICKET_URL = "https://www.happo-one.jp/en/ticket/";
const HAPPO_REOPEN_URL = "https://www.happo-one.jp/en/news/40159/";
const HV_RESORTS_URL = "https://www.hakubavalley.com/en/ski_resort_info_en/";

const TRIPCOM = tripcomHotelListUrl("hakuba", "where-to-stay-in-hakuba");
// Agoda city page beside Trip.com (task jtk-20261218-R05); sid = page slug.
const AGODA = agodaCityUrl("hakuba", "en", "where-to-stay-in-hakuba");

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
    lifts: "No lifts. Free Line E to Happo Nakiyama in 8 min (3 morning runs; from 18 Dec it calls at Happo Gondola Station instead while snow is thin) and on to Iwatake; free lines to Tsugaike, Hakuba47 and Goryu also stop here",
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

/** "Which type of stay" table (R05): lodging counts from Happo-one's own list, by name. */
type TypeRow = { area: string; stays: string; slopes: string; evenings: string; who: string };

const typeRows: TypeRow[] = [
  {
    area: "Happo (with Happo foothills and Happo-guchi)",
    stays: "67 of the 121 lodgings on Happo-one's list (Happo 51, foothills 8, Happo-guchi 8). By name, mostly hotels and ryokan / minshuku inns, plus lodges",
    slopes: "Shuttle, not ski-in: free Line H from Happo Bus Terminal, Gondola stop 11 min; JR Hakuba Station → Happo-one 5 min by local bus",
    evenings: "The bus terminal; the ¥500 après-ski shuttle to Echoland starts here, 16:00–23:00",
    who: "First trip, arriving by bus, most choice of rooms",
  },
  {
    area: "Wadano",
    stays: "20 listed: hotels (6 by name, incl. large resort hotels), villas, chalets and log cottages, lodges, 2 pensions, a guesthouse",
    slopes: "Shuttle: Line H stops at the Wadano hotels, SPICY Wadano and Sakka Slope; Lines F, G and I to Hakuba47, Goryu and Iwatake start here",
    evenings: "On the Line H loop, which runs in the daytime only (last 16:30 from the terminal)",
    who: "Ski-first stays on Happo-one's Sakka and Kokusai side",
  },
  {
    area: "Echoland, Mizuho and Misorano",
    stays: "30 listed (Echoland 7, Misorano 18, Mizuho 5): pensions (9 by name), petit hotels and hotels, cottages and chalets",
    slopes: "No lifts; free shuttles: Line E to Happo-one in 8 min and on to Iwatake, plus lines to Tsugaike, Hakuba47 and Goryu",
    evenings: "The other end of the ¥500 après-ski shuttle, about every 10 min until 23:00 (18 Dec – 28 Feb)",
    who: "Groups skiing several resorts and going out in the evening; smaller pension-type stays",
  },
  {
    area: "Goryu / Hakuba47 (Kamishiro)",
    stays: "Not on Happo-one's list; use the map below",
    slopes: "Free Line L triangle shuttle: Escal Plaza → Iimori 5 min → Hakuba47 10 min; Line G7 from Goryu-area lodgings",
    evenings: "Night skiing at Goryu, Hakuba's largest night-skiing area (19 Dec – 19 Mar)",
    who: "Families and beginners: Hakuba Valley calls Goryu's Toomi and Iimori slopes ideal for beginners, kids and families",
  },
  {
    area: "Iwatake",
    stays: "Not on Happo-one's list; use the map below",
    slopes: "Free Line I shuttle, 18 Dec 2026 – 28 Mar 2027, from Happo, Wadano and Iwatake-area lodgings; Line E from Echoland",
    evenings: "Away from the après-ski shuttle route",
    who: "Iwatake skiing: a gondola to the top, wide gentle runs and a snow park",
  },
  {
    area: "Around JR Hakuba Station",
    stays: "Not on Happo-one's list; use the map below",
    slopes: "Happo-one 5 min by local bus; the paid Line V valley bus starts here and calls at Happo Bus Terminal",
    evenings: "Off the après-ski shuttle route (Happo ⇔ Echoland)",
    who: "Arriving by train via Matsumoto; the Nagano bus also stops here (Nagano 7:55 → Hakuba Sta. 9:05)",
  },
];

const faqItems = [
  {
    q: "Where is the best area to stay in Hakuba?",
    a: `Happo, around Happo Bus Terminal, for a first trip without a car: the Nagano bus (70 minutes direct, ¥3,500) and the Shinjuku bus both end there, the free Line H shuttle reaches the Happo-one gondola in 11 minutes, and the evening shuttle to Echoland leaves from it. Wadano suits a Happo-one stay on the Sakka and Kokusai side, Echoland a group that goes out in the evening and skis several resorts (8 minutes to Happo-one by free shuttle), and Goryu / Hakuba47 families and two linked resorts on one ticket (5 to 10 minutes apart on the free Line L). Checked ${NOW}.`,
  },
  {
    q: "Which Hakuba area has the most accommodation?",
    a: "Happo. Of the 121 lodgings on Happo-one's own accommodation list, 67 are in Happo, the Happo foothills and Happo-guchi, 20 in Wadano and 30 in Echoland, Mizuho and Misorano. By name, Happo is mostly hotels and ryokan or minshuku inns, Wadano mixes hotels with villas and chalets, and Echoland and Misorano are mostly pensions, petit hotels and cottages. Goryu, Iwatake and Hakuba Station lodgings are not on that list. Counted 18 December 2026.",
  },
  {
    q: "Is it better to stay in Echoland or Happo?",
    a: "Happo if you will ski Happo-one most days or arrive by bus: you are on the free loop bus and at the bus terminal. Echoland if evenings and a mix of resorts matter more: it has no lifts, but free resort shuttles to Happo-one (8 minutes), Iwatake, Tsugaike, Hakuba47 and Goryu stop there, and the ¥500 après-ski shuttle runs between Echoland and Happo Bus Terminal from 16:00 to 23:00, about every 10 minutes (18 December 2026 – 28 February 2027).",
  },
  {
    q: "How far in advance should I book Hakuba accommodation?",
    a: "As soon as your dates are fixed, and before the buses. No official lead time is published; what is published is the calendar: Happo-one's 2026-27 peak season runs 19 December 2026 to 22 March 2027 and spring skiing to 5 May 2027, Alpico's peak bus days are 25 December – 3 January, 11–14 February and 20–23 February, and the reservation-only Nagano–Hakuba buses open two months ahead (the Shinjuku bus one month ahead). Book the room first for New Year and those February dates, then the seats.",
  },
  {
    q: "Do you need a car in Hakuba?",
    a: "No. Free resort shuttles run from the lodging areas to Happo-one, Iwatake, Tsugaike, Hakuba47 and Goryu from mid-December, but they only carry you between your lodging and that resort, with no transfers. To move between resorts, the Hakuba Valley Line V bus is ¥1,000 for adults (free on ski days with a Hakuba Valley all-mountain ticket), and the Line L shuttle links Goryu and Hakuba47.",
  },
];

// 53 characters; the brand does not fit inside 60. First title change (R05, 18 Dec 2026).
const TITLE = "Where to Stay in Hakuba: Hakuba Accommodation 2026-27";
const DESCRIPTION =
  "Where to stay in Hakuba for 2026-27: Hakuba accommodation by area (Happo, Wadano, Echoland, Goryu/47, Iwatake), shuttle minutes, a map and when to book.";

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
  { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "Hakuba Happo-One Lift Pass 2026-27: ¥9,800/Day" },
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
            Where to Stay in Hakuba: <br />Hakuba Accommodation 2026-27
          </h1>
          <p className={styles.heroSubtitle}>
            The places to sleep in the Hakuba valley, compared on the type of stay, the free resort shuttles, the
            buses in from Nagano and Tokyo, and the evenings.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "6 areas compared", "Hotel map", "2026–27 season dates"].map((t) => (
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
                <p className={styles.verdictStatValue}>Happo — gondola 11 min by free bus</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Families, two resorts</p>
                <p className={styles.verdictStatValue}>Goryu / Hakuba47 — 5–10 min shuttle</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Pensions, evenings out</p>
                <p className={styles.verdictStatValue}>Echoland — 8 min to Happo-one</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              <strong>Where to stay in Hakuba</strong>: <strong>Happo</strong> for a first trip — it has 67 of the
              121 lodgings on Happo-one&apos;s own list, the Nagano bus (70 minutes, ¥3,500) ends at its bus terminal,
              and the free Line H shuttle reaches the Happo-one gondola in 11 minutes. <strong>Goryu / Hakuba47</strong>{" "}
              for families and intermediates: a free shuttle links the two resorts in 5 to 10 minutes, and Goryu&apos;s
              Toomi and Iimori slopes are the ones Hakuba Valley names for beginners and kids. <strong>Echoland</strong>{" "}
              for pensions and cottages away from the lifts: 8 minutes to Happo-one by free shuttle, with a ¥500 evening
              shuttle to Happo until 23:00. For 2026-27, Happo-one&apos;s peak season is 19 December 2026 to 22 March
              2027 with spring skiing to 5 May 2027; book New Year (25 December – 3 January) and 11–14 and 20–23
              February first, Alpico&apos;s peak bus days. Checked {NOW}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.verdictBtn}>
                Hakuba hotels on Klook →
              </KlookLink>
              <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                Compare Hakuba on Trip.com →
              </a>
              <a href={AGODA} target="_blank" rel="sponsored nofollow noopener" data-partner="agoda" className={styles.verdictBtn}>
                Hakuba on Agoda →
              </a>
            </div>
          </div>
        </div>

        {/* Ski cards under the main CTA (task jtk-20261208-P01). */}
        <WinterSkiSameDayCards page="hakuba" />

        {/* Stay22 hotel map and button right after the answer (task jtk-20261221-A50). */}
        <div className={styles.bodySection}>
          <Stay22Map address="Hakuba, Nagano, Japan" label="Hakuba" withButton />
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Where Should You Stay in Hakuba in 2026-27?</h2>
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
            Shuttle change from 18 December 2026: {ext(HAPPO_REOPEN_URL, "Happo-one reopening notice")} (Lines E-1 to
            E-3 call at Happo Gondola Station instead of Nakiyama while snow is thin; checked {NOW}).
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Type of stay</span>
          <h2 className={styles.sectionTitle}>Hakuba Accommodation by Area: Which Type of Stay?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Happo has the most rooms and the widest mix; Echoland and Misorano are mostly pensions and
            cottages; none of the villages is ski-in, so the free shuttle decides your morning.</strong> The counts
            are from Happo-one&apos;s own accommodation list of 121 lodgings, grouped by its districts and by the
            word in each name (hotel, ryokan, pension, lodge, chalet); Goryu, Iwatake and Hakuba Station lodgings are
            not on that list.
          </p>
          <SimpleTable
            head={["Area", "Type of stay", "To the slopes", "Evenings", "Best for"]}
            rows={[
              [
                "Verdict",
                <strong key="v">Most choice → Happo (67 of 121)</strong>,
                "All by free shuttle; Happo gondola 11 min",
                "Après-ski shuttle Happo ⇔ Echoland, 16:00–23:00",
                "Families → Goryu / 47",
              ],
              ...typeRows.map((r) => [r.area, r.stays, r.slopes, r.evenings, r.who]),
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-18. Sources: {ext(HAPPO_STAY_URL, "Happo-one, accommodation by district")} (121
            lodgings, counted by name); {ext(HV_RESORTS_URL, "Hakuba Valley, ski resort info")} (Goryu&apos;s Toomi and
            Iimori slopes for beginners, kids and families; largest night-skiing area; Iwatake gondola and snow park);{" "}
            {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle bus timetable 2026–27")} (Lines H, E, I, L, V and HAS);{" "}
            {ext(HAPPO_TRAIN_URL, "Happo-one, access by train")}.
          </p>
          {/* Main CTA under the area tables: Klook hotels 6.5%, Trip.com and Agoda beside it (R05). */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="hakuba-area-table" data-product-type="hotel">
            <KlookLink href={hakubaHotelsUrl} adPlacement="hakuba-area-table" {...kBtn} className={styles.pickCta}>
              Hakuba hotels on Klook →
            </KlookLink>
            <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.pickCta}>
              Compare on Trip.com →
            </a>
            <a href={AGODA} target="_blank" rel="sponsored nofollow noopener" data-partner="agoda" className={styles.pickCta}>
              Compare on Agoda →
            </a>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Map</span>
          <h2 className={styles.sectionTitle}>Where Are the Hakuba Hotels on a Map?</h2>
          <p className={styles.bodyText}>
            <strong>Along the valley floor below the resorts: Happo and Wadano at the foot of Happo-one, Echoland and
            Misorano between Happo and Hakuba47, and Goryu&apos;s Kamishiro side to the south.</strong>{" "}
            The map shows rooms with live prices for your dates; zoom to the area you picked in the tables above,
            and check that the nearest free shuttle stop is on the{" "}
            {ext(HV_TIMETABLE_URL, "Hakuba Valley 2026–27 timetable")}.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>After the room:</strong> the bus in, then the lift ticket. Prices for a day on Happo-one are in{" "}
            <Link href="/guides/attractions/hakuba-happo-one-lift-ticket">Hakuba Happo-one lift ticket</Link>, and
            for the Goryu side in{" "}
            <Link href="/guides/attractions/hakuba-goryu-47-lift-ticket">Hakuba Goryu &amp; 47 lift ticket</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={naganoHakubaShuttleBus.url} adPlacement="hakuba-after-room" {...kBtn} className={styles.pickCta}>
              Nagano → Hakuba bus →
            </KlookLink>
            <KlookLink href={hakubaAirportShuttleBus.url} adPlacement="hakuba-after-room" {...kBtn} className={styles.pickCta}>
              Airport → Hakuba coach →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock
          city="hakuba"
          heading="Hakuba Hotels: the Valley Search and Nagano"
          intro="Klook's Hakuba search covers the whole valley, Happo to Goryu; Nagano city is the base for a trip that mixes Hakuba with other Nagano resorts."
          mapArea={false}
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
          <h2 className={styles.sectionTitle}>When Should You Book Hakuba Accommodation for 2026-27?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Book New Year and the two February peak spells first, as soon as your dates are fixed; then the bus
            seats.</strong> The table is the 2026-27 calendar from Happo-one and Alpico; neither publishes how far
            ahead rooms sell out.
          </p>
          <SimpleTable
            head={["Period", "Dates (2026-27)", "What happens", "When to book"]}
            rows={[
              [
                "Verdict",
                <strong key="v">25 Dec – 3 Jan, 11–14 Feb, 20–23 Feb</strong>,
                "Alpico's peak bus days inside Happo-one's peak season",
                "Room first, then the bus when it opens (2 months ahead from Nagano)",
              ],
              [
                "Early season",
                "Happo-one to 25 Dec 2026 (first-ski rate extended)",
                "Lower lift price (¥6,400); from 21 Dec only the upper slopes are open, reached by gondola",
                "Check the snow report before you book",
              ],
              [
                "Christmas and New Year",
                "25 Dec 2026 – 3 Jan 2027",
                "Alpico peak days; all Line V valley buses from 23 Dec",
                "First: as soon as dates are fixed",
              ],
              [
                "January",
                "4 – 31 Jan 2027",
                "Peak lift price (¥9,800); free resort shuttles running",
                "Outside Alpico's peak bus days",
              ],
              [
                "February",
                "11–14 Feb and 20–23 Feb 2027",
                "Alpico peak days; the après-ski shuttle runs to 28 Feb",
                "First, with New Year",
              ],
              [
                "March",
                "1 – 22 Mar 2027 peak; free shuttles end 28–31 Mar",
                "Line V all services end 8 Mar; Happo-one spring rates from 23 Mar",
                "Check the free shuttle end dates for your stay",
              ],
              [
                "Spring",
                "23 Mar – 5 May 2027",
                "Happo-one spring rates (¥6,400); Goryu's Alps-daira open to the end of Golden Week",
                "Golden Week dates only",
              ],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-18. Sources: {ext(HAPPO_TICKET_URL, "Happo-one, tickets and seasons 2026-27")};{" "}
            {ext(HAPPO_REOPEN_URL, "Happo-one, reopening from 19 December")};{" "}
            {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle timetable 2026–27")};{" "}
            {ext(HV_RESORTS_URL, "Hakuba Valley, ski resort info")};{" "}
            {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba")} (peak days).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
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
            <Link href="/guides/attractions/hakuba-5-day-ski-itinerary">Hakuba ski itinerary</Link>. Not sure Hakuba is the
            right valley? Compare the <Link href="/guides/attractions/best-ski-resorts-japan">best ski resorts in Japan</Link> first.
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
