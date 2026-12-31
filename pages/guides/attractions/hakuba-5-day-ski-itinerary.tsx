import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import { hreflangLinks } from "../../../components/Hreflang";
import KlookTourPicks from "../../../components/KlookTourPicks";
import BookingEsimCard from "../../../components/BookingEsimCard";
import HotelStayBlock from "../../../components/HotelStayBlock";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  hakubaAirportShuttleBus,
  hakubaExpressBusTokyo,
  hakubaHotelsUrl,
  hakubaSkiSnowboardRental,
  klookEsim,
  naganoHakubaShuttleBus,
  tokyoHotelAirportLuggageDelivery,
} from "../../../lib/klook-links";
import { hakubaGoryu47LiftRental, tsugaikeLiftTicketRental } from "../../../lib/klook-links-a35";
import { iwatakeLiftTicketRental } from "../../../lib/klook-links-a43";
import { hakubaPrivateSkiLessons, snowMonkeyPrivateTourHakuba } from "../../../lib/klook-links-hakuba5";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Hakuba 5-day ski itinerary — task jtk-20261209-01 (9 Dec 2026). Written for the Australian
 * ski buyers who come to Hakuba; the site had the journey (tokyo-to-hakuba), the
 * bed (where-to-stay-in-hakuba), the bookings (hakuba-ski-tours) and the lift prices
 * (hakuba-*-lift-ticket) but no page that plans the days. Same shape as niseko-5-day-itinerary.
 * Split from the neighbours:
 *   japan-ski-trip-itinerary — nationwide 7/10-day trips with Tokyo nights (Hakuba is one base)
 *   nozawa-onsen-ski         — Nozawa Onsen, not the Hakuba valley
 *   hakuba-ski-tours         — what to book (packages, rental, transfers) and resort comparison
 * This page is five days based in Hakuba: arrive from Tokyo, three ski days on different
 * resorts, leave through Nagano with the snow monkeys on the way.
 *
 * Read by node fetch on 9 Dec 2026:
 *   hakubavalley.com/en/ticket_en/ — 2026-27 Hakuba Valley All-Mountain Day Pass, adult (13+) /
 *     child (6–12): 1 day ¥11,100 / ¥6,400; 2 days ¥21,800 / ¥12,500 (valid 4 days); 3 days
 *     ¥32,200 / ¥18,100 (valid 6 days); 4 days ¥42,800; 5 days ¥53,400. Valid at all 10 resorts,
 *     several on the same day; free Hakuba Valley Shuttle Bus on days you ski; not valid for
 *     night skiing or the night shuttle; online purchase non-refundable, ~30 min to register.
 *   happo-one.jp/en/ticket/ — early 1–18 Dec 2026 1-day ¥6,400; peak 19 Dec 2026 – 22 Mar 2027
 *     1-day ¥9,800, 2-day ¥19,600 (non-consecutive allowed); spring from 23 Mar ¥6,400. Adult 18–64.
 *   hakubaescal.com/winter-en/tickets/lift/ and hakuba47.co.jp/en/lift-tickets/ — Hakuba47 &
 *     Goryu window 1 day ¥10,000 adult 23–64 (incl. ¥500 card deposit), online ¥9,500; early
 *     before 15 Dec ¥9,000.
 *   hakubaescal.com/winter-en/gelande/nighter/ — "the only resort in Hakuba offering night skiing
 *     every single day": Toomi and Iimori slopes 18:00–21:30 (Iimori to 21:20), 19 Dec 2026 – mid
 *     to late Mar 2027, closed to the public 3 Mar 2027; night pass ¥6,500 adult (incl. ¥500
 *     deposit); ticket centre opens 17:30; Hakuba Valley passes not valid; Toomi ~1,000 m, gentle.
 *   iwatake-mountain-resort.com/winter/rates — season 18 Dec 2026 – 28 Mar 2027; 1-day ¥7,500
 *     adult; ¥1,000 card deposit on top.
 *   tsugaike.gr.jp/en/gelande/ — 10 courses, longest run 5,000 m; Kane-no-naruoka beginner slope
 *     over 1,200 m wide, 980 m long, 8° average; Kids Park 28 Dec – 22 Mar (closed Wed) ¥1,000.
 *   nagaden-net.co.jp/info/ticket/ — SNOW MONKEY PASS ¥5,100 adult / ¥2,550 child, 5 Dec 2026 –
 *     around mid-March 2027, day of purchase only: Nagaden line all day (limited-express free
 *     seats included), Yudanaka ⇔ Snow Monkey Park local bus round trip, park admission; not the
 *     express bus; ticket machines only.
 *   jigokudani-yaenkoen.co.jp/access/ — Tokyo → Nagano fastest 79 min; Nagaden limited express
 *     38 min to Yudanaka; bus 15 min; walk 35 min; or the Shiga Kogen express bus from Nagano 41 min.
 *   hakubavalley.com 26-27-New-Timetable.pdf — Last-Modified 30 Nov 2026, unchanged since
 *     where-to-stay-in-hakuba read it that day (Line V ¥1,000 adult, free with the Hakuba Valley
 *     pass on ski days, V2 23 Dec – 8 Mar; free resort shuttles between resort and lodging; Line H
 *     Happo loop 19 Dec – 28 Mar from 8:00; Line E Echoland → Iwatake 8:22; Line F/G 19 Dec – 31
 *     Mar; Line L Goryu–Hakuba47; après-ski shuttle Happo BT ⇔ Echoland 18 Dec – 28 Feb
 *     16:00–23:00, ¥500).
 * Carried from tokyo-to-hakuba (re-read 9 Dec 2026, task R08): Tokyo–Nagano ¥8,250 reserved,
 *   Kagayaki about 80 min; Alpico Nagano–Hakuba 70 min direct, ¥3,500 (¥3,800 Tsugaike),
 *   winter 12 Dec – 26 Mar all reservation, opens 2 months ahead at 4:00; Shinjuku bus 5 h 13 min,
 *   ¥6,400–¥7,800, peak days 25 Dec – 3 Jan, 11–14 Feb, 20–23 Feb, opens 1 month ahead; Nagano Snow
 *   Shuttle Haneda 10:15 → 16:00, Narita 9:30 → 16:10, 19 Dec – 7 Mar.
 * Carried from jigokudani-snow-monkey-tour: admission ¥1,000 adult from 1 Dec 2026 (web ¥880),
 *   November–March 9:00–16:00, web-ticket priority December–April (read 3 and 6 Nov 2026).
 *
 * Klook: 17960, 97862, 236446, 116262, 239041, 134921, 134928, 174971, 165192 and 27664 in the
 * www.klook.com index (174971 and 165192 searched 9 Dec 2026). No ad id was free (spare = 0),
 * so the links go out as ?aid=119070. No Klook prices. Nothing here is first-hand.
 */

const CHECKED_ISO = "2026-12-09";
const CHECKED = checkedLabel(CHECKED_ISO);

const ROUTE = "/guides/attractions/hakuba-5-day-ski-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const HV_TICKET_URL = "https://www.hakubavalley.com/en/ticket_en/";
const HV_TIMETABLE_URL = "https://www.hakubavalley.com/cms/wp-content/uploads/2026/11/26-27-New-Timetable.pdf";
const HAPPO_TICKET_URL = "https://www.happo-one.jp/en/ticket/";
const GORYU_TICKET_URL = "https://www.hakubaescal.com/winter-en/tickets/lift/";
const GORYU_NIGHT_URL = "https://hakubaescal.com/winter-en/gelande/nighter/";
const IWATAKE_URL = "https://iwatake-mountain-resort.com/winter/rates";
const TSUGAIKE_URL = "https://www.tsugaike.gr.jp/en/gelande/";
const NAGADEN_URL = "https://www.nagaden-net.co.jp/info/ticket/";
const MONKEY_ACCESS_URL = "https://jigokudani-yaenkoen.co.jp/access/";
const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";
const EKI_PRICE_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf";
const SNOW_SHUTTLE_URL = "https://naganonow.com/book-nagano-snow-shuttle/";

const TITLE = "Hakuba Ski Itinerary 2026-27: 5 Days from Tokyo";
const DESCRIPTION =
  "Hakuba ski itinerary for 5 days from Tokyo: shinkansen + bus in 2h50m, Happo-one, Goryu & Hakuba47 with night skiing, Iwatake or Tsugaike, snow monkeys.";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type DayRow = { time: string; place: string; move: string; book: string };

/** Day 1 — Tokyo to Hakuba. */
const day1: DayRow[] = [
  { time: "Arrival day — the answer", place: "Tokyo Station → Nagano → Hakuba", move: "Hokuriku Shinkansen about 80 min (¥8,250 reserved) + Alpico express bus 70 min direct (¥3,500; ¥3,800 to Tsugaike): from 2 h 50 min, allow 3–3.5 h with the change", book: "Yes — the bus is reservation-only from 12 Dec to 26 Mar and opens 2 months ahead at 4:00" },
  { time: "No change of vehicle", place: "Busta Shinjuku → Hakuba Goryu, Hakuba-cho, Happo Bus Terminal", move: "Direct highway bus 5 h 13 min (7:35 → 12:48); ¥6,400 Mon–Thu up to ¥7,800 on peak days", book: "Yes — opens one month ahead" },
  { time: "Straight from the plane", place: "Haneda or Narita → Hakuba Valley", move: "Nagano Snow Shuttle: Haneda 10:15 → 16:00, Narita 9:30 → 16:10 (19 Dec – 7 Mar)", book: "Yes" },
  { time: "Evening", place: "Happo or Echoland", move: "Collect rental gear; redeem the online lift pass QR at a SKIOSK machine or ticket window. Après-ski shuttle Happo ⇔ Echoland 16:00–23:00, ¥500 (18 Dec – 28 Feb)", book: "Rental" },
];

/** Day 2 — Happo-one. */
const day2: DayRow[] = [
  { time: "From 8:00", place: "Happo-one", move: "Free Line H Happo loop shuttle, hourly from 8:00 (19 Dec – 28 Mar), or the 5-min Sarukura bus from Hakuba Station", book: "1-day ticket ¥9,800 (peak, 19 Dec – 22 Mar)" },
  { time: "Day", place: "Happo-one", move: "A 2-day ticket (¥19,600) can be used on non-consecutive days if you want to come back", book: "Lesson, if any" },
  { time: "Evening", place: "Happo village → Echoland", move: "Après-ski shuttle about every 10 min, ¥500", book: "Dinner in holiday weeks" },
];

/** Day 3 — Goryu and Hakuba47, then night skiing. */
const day3: DayRow[] = [
  { time: "Morning", place: "Hakuba Goryu (Escal Plaza) or Hakuba47", move: "Free Line G (Goryu) or Line F (Hakuba47) from Happo, Echoland and Wadano, 19 Dec – 31 Mar; the Shinjuku and Nagano buses stop at Hakuba Goryu", book: "Goryu & Hakuba47 1 day ¥10,000 at the window, ¥9,500 online (adult 23–64, incl. ¥500 card deposit)" },
  { time: "Day", place: "Hakuba47 ⇔ Goryu", move: "Linked on one ticket; the Line L shuttle runs Escal Plaza → Iimori → Hakuba47", book: "—" },
  { time: "18:00–21:30", place: "Goryu night skiing (Toomi and Iimori slopes)", move: "Night pass ¥6,500 (incl. ¥500 deposit); ticket centre opens 17:30; 19 Dec – mid to late March", book: "Night pass on the day — Hakuba Valley passes not valid" },
];

/** Day 4 — Iwatake or Tsugaike. */
const day4: DayRow[] = [
  { time: "Option A", place: "Hakuba Iwatake", move: "Line E from Echoland 8:01 via Happo Nakiyama → Iwatake 8:22 (18 Dec – 28 Mar)", book: "1-day ¥7,500 (season 18 Dec – 28 Mar; ¥1,000 card deposit extra)" },
  { time: "Option B — beginners", place: "Tsugaike Mountain Resort", move: "Kane-no-naruoka slope: over 1,200 m wide, 8° average; 10 courses, longest run 5,000 m. Line V shuttle (¥1,000, free with the Hakuba Valley pass)", book: "Lift ticket; Kids Park ¥1,000 (28 Dec – 22 Mar, closed Wed)" },
  { time: "Evening", place: "Back at your lodging", move: "Return rental gear tonight if Day 5 is the snow monkeys", book: "—" },
];

/** Day 5 — Nagano and the snow monkeys, or straight back. */
const day5: DayRow[] = [
  { time: "Morning — the answer", place: "Hakuba → Nagano Station", move: "Alpico express bus, 70 min direct, ¥3,500", book: "Yes — the bus" },
  { time: "Late morning", place: "Nagano → Yudanaka → Snow Monkey Park", move: "Nagaden limited express 38 min + bus 15 min + walk 35 min; SNOW MONKEY PASS ¥5,100 covers train, bus and admission (5 Dec – mid-March). Or the Shiga Kogen express bus from Nagano, 41 min", book: "No — the pass is sold at Nagaden ticket machines on the day" },
  { time: "Until 16:00", place: "Jigokudani Snow Monkey Park", move: "Open 9:00–16:00 November–March; ¥1,000 adult (¥880 web ticket)", book: "Web-ticket holders get entry priority December–April" },
  { time: "Evening", place: "Nagano → Tokyo", move: "Hokuriku Shinkansen about 80 min, ¥8,250 reserved", book: "Seat" },
  { time: "Skipping the monkeys", place: "Hakuba → Shinjuku, Haneda or Narita", move: "Direct highway bus or Nagano Snow Shuttle, no change", book: "Yes" },
];

/** The pass question. First row is the verdict. */
const passRows = [
  { ticket: "This plan, one resort a day — buy day tickets", covers: "Happo-one ¥9,800 + Goryu & Hakuba47 ¥10,000 + Iwatake ¥7,500 (window prices)", adult: "¥27,300", note: "¥4,900 less than the 3-day Valley pass; Goryu's price includes a refundable ¥500 deposit" },
  { ticket: "Hakuba Valley pass, 3 days", covers: "All 10 resorts, several on the same day; free Hakuba Valley Shuttle Bus on ski days; valid 6 days from first use", adult: "¥32,200 (child ¥18,100)", note: "Worth it if you resort-hop in a day or ride Line V (¥1,000) often" },
  { ticket: "Hakuba Valley pass, 1 day", covers: "All 10 resorts", adult: "¥11,100 (child ¥6,400)", note: "For a day at two resorts" },
  { ticket: "Goryu night pass", covers: "Toomi and Iimori slopes 18:00–21:30", adult: "¥6,500", note: "Not covered by any Hakuba Valley pass" },
];

/** Crowds and dates. */
const crowdRows = [
  { when: "25 Dec 2026 – 3 Jan 2027 — busiest", what: "Alpico's peak-day fare (¥7,800) on the Shinjuku bus; Happo-one peak prices from 19 Dec; all Line V services from 23 Dec", plan: "Book the bus the day it opens: Nagano–Hakuba 2 months ahead, Shinjuku 1 month ahead, from 4:00" },
  { when: "Lunar New Year (6 Feb 2027) and 11–14, 20–23 Feb", what: "Japanese holiday weekends are Alpico peak-fare days; Lunar New Year falls in the same weeks", plan: "Book beds, lessons and buses with the flight" },
  { when: "1–18 Dec", what: "Happo-one early price ¥6,400; Goryu & Hakuba47 ¥9,000 before 15 Dec; most shuttles and Goryu night skiing start 18–19 Dec", plan: "Cheaper and quieter, with fewer buses and no night skiing" },
  { when: "From 23 Mar", what: "Happo-one spring price ¥6,400; Alpico winter bus timetable ends 26 Mar", plan: "Check spring bus times before booking" },
];

const faqItems = [
  {
    q: "How many days do you need in Hakuba?",
    a: `Five days gives three full ski days: Tokyo to Hakuba is 2 h 50 min at best by shinkansen and bus, so the arrival and departure days are mostly travel. Three ski days covers Happo-one, Goryu & Hakuba47 and Iwatake or Tsugaike, one resort a day. Checked ${CHECKED}.`,
  },
  {
    q: "How do you get from Tokyo to Hakuba?",
    a: "Hokuriku Shinkansen to Nagano (about 80 minutes, ¥8,250 reserved) and the Alpico express bus to Hakuba (70 minutes direct, ¥3,500, reservation-only in winter): from 2 hours 50 minutes. The direct bus from Busta Shinjuku takes 5 hours 13 minutes from ¥6,400. From Haneda or Narita, the Nagano Snow Shuttle runs straight to the Hakuba Valley (19 Dec – 7 Mar).",
  },
  {
    q: "Which Hakuba resort is best for beginners?",
    a: "Tsugaike: its Kane-no-naruoka slope is over 1,200 m wide with an 8° average gradient, and it has a Kids Park from 28 December. For an evening, Goryu's Toomi slope (about 1,000 m, gentle, groomed before night skiing at 18:00) is the night option.",
  },
  {
    q: "Should you buy the Hakuba Valley Pass?",
    a: `Not for one resort a day. The 3-day Hakuba Valley pass is ¥32,200 for adults; Happo-one (¥9,800), Goryu & Hakuba47 (¥10,000) and Iwatake (¥7,500) bought day by day come to ¥27,300. Buy the pass if you want two resorts in one day or the Line V shuttle (¥1,000) free on ski days. It does not cover night skiing. Prices read ${CHECKED}.`,
  },
  {
    q: "Can you visit the snow monkeys from Hakuba?",
    a: "Yes, on the way back to Tokyo: the Alpico bus to Nagano (70 minutes, ¥3,500), then the Nagaden limited express to Yudanaka (38 minutes), a 15-minute bus and a 35-minute walk. The ¥5,100 SNOW MONKEY PASS covers the Nagaden train, the bus and admission (5 Dec 2026 – mid-March 2027). The park is open 9:00–16:00 in winter.",
  },
];

const related = [
  { href: "/guides/transport/tokyo-to-hakuba", title: "Tokyo to Hakuba 2026-27: Bus vs Shinkansen vs Airport Bus" },
  { href: "/guides/attractions/where-to-stay-in-hakuba", title: "Where to Stay in Hakuba: Hakuba Accommodation 2026-27" },
  { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours (2026-27): Tokyo Access, Lifts & Resorts" },
  { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "Hakuba Happo-One Lift Pass 2026-27: ¥9,800/Day" },
  { href: "/guides/attractions/hakuba-goryu-47-lift-ticket", title: "Hakuba 47 & Goryu Lift Pass Prices 2026-27" },
  { href: "/guides/attractions/hakuba-iwatake-lift-ticket", title: "Hakuba Iwatake Lift Ticket Prices" },
  { href: "/guides/attractions/jigokudani-snow-monkey-tour", title: "Snow Monkey Tour from Tokyo: Jigokudani Park Guide 2027" },
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary: 7 & 10 Days, Hakuba to Niseko" },
  { href: "/guides/attractions/niseko-5-day-itinerary", title: "Niseko Itinerary 2026-27: 5 Days of Skiing from New Chitose" },
  { href: "/guides/money/japan-ski-travel-insurance", title: "Best Travel Insurance for Skiing in Japan (2026)" },
];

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
              {["Time", "Place", "Getting there / what runs", "Book ahead?"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.time + row.place}>
                <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>{row.time}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.place}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.move}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.book}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CtaRow({ children }: { children: ReactNode }) {
  return <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>{children}</div>;
}

function K({ href, children }: { href: string; children: ReactNode }) {
  return (
    <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
      {children}
    </KlookLink>
  );
}

export default function Hakuba5DaySkiItineraryPage({ updated }: { updated: PageUpdated }) {
  const sourceNote = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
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
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Tokyo to the Hakuba valley, three days on different resorts with a night session at Goryu, and
            a last day through Nagano — with the bus times, the shuttles and whether the Valley pass pays.
          </p>
          <div className={styles.heroBadges}>
            {["2026-27 lift prices, official", "Bus and shuttle times", "Night skiing hours", "Last checked 9 Dec 2026"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Day 1</p>
                <p className={styles.verdictStatValue}>Tokyo → Hakuba, about 3–3.5 h</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Days 2–4</p>
                <p className={styles.verdictStatValue}>Happo-one, Goryu/47, Iwatake or Tsugaike</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 5</p>
                <p className={styles.verdictStatValue}>Nagano and the snow monkeys → Tokyo</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Hakuba Valley pass, adult</p>
                <p className={styles.verdictStatValue}>¥11,100 a day; 3 days ¥32,200</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A 5-day <strong>Hakuba ski itinerary</strong> is <strong>Day 1 Tokyo to Hakuba by shinkansen to
              Nagano plus the Alpico bus (from 2 h 50 min, ¥11,750; allow 3–3.5 hours) or the direct Shinjuku
              bus, Days 2–4 skiing Happo-one, Goryu &amp; Hakuba47 and Iwatake or Tsugaike, and Day 5 back
              through Nagano with the Jigokudani snow monkeys on the way</strong>. The 2026-27 Hakuba Valley
              all-mountain pass is <strong>¥11,100 a day for adults and ¥32,200 for 3 days</strong>, valid at
              all 10 resorts with the shuttle bus free on ski days — prices on hakubavalley.com, read {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={hakubaExpressBusTokyo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Tokyo → Hakuba Bus →
              </KlookLink>
              <KlookLink href={hakubaHotelsUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Hakuba Hotels →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* How many days */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Trip length</span>
          <h2 className={styles.sectionTitle}>How Many Days Do You Need in Hakuba?</h2>
          <p className={styles.bodyText}>
            <strong>Five days, for three full ski days.</strong> Tokyo to Hakuba is 2 h 50 min at best and
            5 h 13 min on the direct bus, so Day 1 and Day 5 are mostly travel; three ski days is enough for one
            resort a day across Happo-one, Goryu &amp; Hakuba47 and Iwatake or Tsugaike. For a week or ten days
            with Tokyo nights on either side, see the{" "}
            <Link href="/guides/attractions/japan-ski-trip-itinerary">Japan ski trip itinerary</Link>; for
            Nozawa Onsen instead of Hakuba,{" "}
            <Link href="/guides/attractions/nozawa-onsen-ski">Nozawa Onsen ski</Link>. Hakuba against Niseko and 14 other
            resorts is in the <Link href="/guides/attractions/best-ski-resorts-japan">best ski resorts in Japan</Link> table.
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(HV_TICKET_URL, "hakubavalley.com/en/ticket_en/")}.
          </p>
        </section>

        {/* Day 1 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 1</span>
          <h2 className={styles.sectionTitle}>How Do You Get From Tokyo to Hakuba?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Fastest: the Hokuriku Shinkansen to Nagano (about 80 min, ¥8,250) and the Alpico bus to
            Hakuba (70 min direct, ¥3,500) — ¥11,750 from 2 h 50 min.</strong> The direct bus from Busta
            Shinjuku takes 5 h 13 min from ¥6,400, and from Haneda or Narita the Nagano Snow Shuttle runs to the
            valley with no change from 19 December to 7 March.
          </p>
          <DayTable rows={day1} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(EKI_PRICE_URL, "eki-net fare PDF")} (Tokyo–Nagano ¥8,250),{" "}
            {ext(ALPICO_NAGANO_URL, "alpico.co.jp Nagano–Hakuba")},{" "}
            {ext(ALPICO_SHINJUKU_URL, "alpico.co.jp Shinjuku–Hakuba")},{" "}
            {ext(SNOW_SHUTTLE_URL, "naganonow.com Nagano Snow Shuttle")} and{" "}
            {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle timetable PDF")}. Every option, with skis on each, is
            compared in <Link href="/guides/transport/tokyo-to-hakuba">Tokyo to Hakuba</Link>.
          </p>
          <CtaRow>
            <K href={hakubaExpressBusTokyo.url}>Tokyo ⇔ Hakuba express bus →</K>
            <K href={naganoHakubaShuttleBus.url}>Nagano ⇔ Hakuba bus →</K>
            <K href={hakubaAirportShuttleBus.url}>Narita / Haneda → Hakuba shuttle →</K>
          </CtaRow>
          <CtaRow>
            <K href={tokyoHotelAirportLuggageDelivery.url}>Send the city suitcase to the airport →</K>
            <K href={klookEsim.url}>Japan eSIM for the bus booking →</K>
          </CtaRow>
        </section>

        <HotelStayBlock city="hakuba" heading="Where to stay for a 5-day Hakuba ski itinerary" />

        {/* Day 2 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 2</span>
          <h2 className={styles.sectionTitle}>Day 2: Happo-one, on the Free Happo Loop Shuttle</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Ride the free Line H loop from 8:00 to the Happo-one gondola; a peak day ticket is ¥9,800
            from 19 December to 22 March.</strong> The early-season price to 18 December is ¥6,400, and the
            2-day ticket (¥19,600) can be split over non-consecutive days.
          </p>
          <DayTable rows={day2} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(HAPPO_TICKET_URL, "happo-one.jp/en/ticket/")} (prices, adult
            18–64); shuttle times from the {ext(HV_TIMETABLE_URL, "Hakuba Valley timetable")}. Every Happo-one
            ticket is on our <Link href="/guides/attractions/hakuba-happo-one-lift-ticket">Happo-one lift pass</Link>{" "}
            page.
          </p>
          <CtaRow>
            <K href={hakubaSkiSnowboardRental.url}>Hakuba rental, 1–7 days →</K>
            <K href={hakubaPrivateSkiLessons.url}>Private lesson at Happo-one →</K>
          </CtaRow>
        </section>

        {/* Day 3 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 3</span>
          <h2 className={styles.sectionTitle}>Day 3: Goryu &amp; Hakuba47, Then Night Skiing to 21:30</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Ski the linked Goryu and Hakuba47 areas on one ticket (¥10,000 at the window, ¥9,500
            online), then stay for night skiing, 18:00 to 21:30.</strong> Goryu says it is the only Hakuba resort
            with night skiing every day, from 19 December to mid or late March; the night pass is ¥6,500 and no
            Hakuba Valley pass covers it.
          </p>
          <DayTable rows={day3} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(GORYU_TICKET_URL, "hakubaescal.com lift tickets")} and{" "}
            {ext(GORYU_NIGHT_URL, "hakubaescal.com night skiing")} (hours, night pass, closed to the public on
            3 March 2027). Child, youth and senior prices are on{" "}
            <Link href="/guides/attractions/hakuba-goryu-47-lift-ticket">Hakuba47 &amp; Goryu lift tickets</Link>.
          </p>
          <CtaRow>
            <K href={hakubaGoryu47LiftRental.url}>Goryu & Hakuba47 lift ticket + rental →</K>
            <K href={hakubaHotelsUrl}>Hotels by the Goryu lifts →</K>
          </CtaRow>
        </section>

        {/* Day 4 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 4</span>
          <h2 className={styles.sectionTitle}>Day 4: Iwatake, or Tsugaike for Beginners</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Iwatake is ¥7,500 a day and open 18 December to 28 March; Tsugaike suits a mixed group, with
            a beginner slope over 1,200 m wide.</strong> The Line E shuttle reaches Iwatake from Echoland at 8:22;
            Tsugaike, at the north end of the valley, is on Line V or the ¥3,800 Alpico bus stop.
          </p>
          <DayTable rows={day4} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(IWATAKE_URL, "iwatake-mountain-resort.com/winter/rates")} and{" "}
            {ext(TSUGAIKE_URL, "tsugaike.gr.jp (slopes and Kids Park)")}. Iwatake&apos;s online and child prices:{" "}
            <Link href="/guides/attractions/hakuba-iwatake-lift-ticket">Hakuba Iwatake lift ticket</Link>.
          </p>
          <CtaRow>
            <K href={iwatakeLiftTicketRental.url}>Iwatake lift ticket + rental →</K>
            <K href={tsugaikeLiftTicketRental.url}>Tsugaike lift ticket + rental →</K>
            <K href={hakubaPrivateSkiLessons.url}>Book a Tsugaike lesson →</K>
          </CtaRow>
        </section>

        {/* Day 5 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 5</span>
          <h2 className={styles.sectionTitle}>Can You Visit the Snow Monkeys From Hakuba?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Yes, on Day 5: take the Alpico bus to Nagano (70 min, ¥3,500), then the Nagaden limited
            express to Yudanaka (38 min), a 15-minute bus and a 35-minute walk — the ¥5,100 SNOW MONKEY PASS
            covers the train, the bus and admission.</strong> The park closes at 16:00 in winter, and the
            shinkansen from Nagano to Tokyo is about 80 minutes.
          </p>
          <DayTable rows={day5} />
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(NAGADEN_URL, "nagaden-net.co.jp (SNOW MONKEY PASS, 5 Dec 2026 – mid-March 2027)")} and{" "}
            {ext(MONKEY_ACCESS_URL, "jigokudani-yaenkoen.co.jp/access/")}. Admission and winter hours from the
            park&apos;s own notices, read 3 and 6 November 2026; the walk, footwear and tours are in{" "}
            <Link href="/guides/attractions/jigokudani-snow-monkey-tour">our snow monkey guide</Link>.
          </p>
          <CtaRow>
            <K href={snowMonkeyPrivateTourHakuba.url}>Snow monkey private tour from Hakuba →</K>
            <K href={naganoHakubaShuttleBus.url}>Hakuba → Nagano bus →</K>
            <K href={hakubaAirportShuttleBus.url}>Hakuba → Narita / Haneda →</K>
          </CtaRow>
        </section>

        {/* Pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Lift pass</span>
          <h2 className={styles.sectionTitle}>Should You Buy the Hakuba Valley Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Not for one resort a day: the 3-day Hakuba Valley pass is ¥32,200, while Happo-one,
            Goryu &amp; Hakuba47 and Iwatake bought day by day come to ¥27,300.</strong> The pass pays when you
            ride two resorts in one day or use the Line V shuttle (¥1,000) often, and its 3 days can be used
            within 6.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Covers", "Adult", "When it fits"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>{row.ticket}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.covers}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.84rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(HV_TICKET_URL, "hakubavalley.com/en/ticket_en/")} (adult 13+, child
            6–12; online passes cannot be cancelled and take about 30 minutes to register at the gates),{" "}
            {ext(HAPPO_TICKET_URL, "happo-one.jp")}, {ext(GORYU_TICKET_URL, "hakubaescal.com")} and{" "}
            {ext(IWATAKE_URL, "iwatake-mountain-resort.com")}. The free resort shuttles between your lodging
            and its resort need no pass.
          </p>
          <CtaRow>
            <K href={hakubaGoryu47LiftRental.url}>Lift ticket + rental in one booking →</K>
            <K href={hakubaSkiSnowboardRental.url}>Multi-day rental →</K>
          </CtaRow>
        </section>

        {/* Beginners */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Beginners</span>
          <h2 className={styles.sectionTitle}>Which Hakuba Resort Is Best for Beginners?</h2>
          <p className={styles.bodyText}>
            <strong>Tsugaike: its Kane-no-naruoka slope at the base is over 1,200 m wide with an 8° average
            gradient, and its Kids Park opens 28 December.</strong> For the evening, Goryu&apos;s Toomi slope
            is a gentle, roughly 1,000 m run groomed before night skiing starts at 18:00. Which village to sleep
            in for each resort is in{" "}
            <Link href="/guides/attractions/where-to-stay-in-hakuba">where to stay in Hakuba</Link>, and packages
            with the bus from Tokyo are in <Link href="/guides/attractions/hakuba-ski-tours">Hakuba ski tours</Link>.
          </p>
          <CtaRow>
            <K href={hakubaPrivateSkiLessons.url}>English or Chinese private lesson →</K>
            <K href={tsugaikeLiftTicketRental.url}>Tsugaike ticket with gear →</K>
          </CtaRow>
        </section>

        {/* Crowds */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Dates</span>
          <h2 className={styles.sectionTitle}>When Is Hakuba Busiest — New Year and Lunar New Year?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>25 December to 3 January is the busiest stretch, then the February holiday weekends
            (11–14 and 20–23 February) around Lunar New Year on 6 February 2027.</strong> Alpico charges its
            peak fare on those days; its Nagano bus opens for booking two months ahead and the Shinjuku bus one
            month ahead.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["When", "What happens", "Plan"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {crowdRows.map((row) => (
                    <tr key={row.when}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.86rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.plan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            Last checked: {CHECKED} — {ext(ALPICO_SHINJUKU_URL, "alpico.co.jp")} (peak days, booking windows),{" "}
            {ext(HAPPO_TICKET_URL, "happo-one.jp")} and {ext(GORYU_TICKET_URL, "hakubaescal.com")} (price
            periods), {ext(HV_TIMETABLE_URL, "Hakuba Valley timetable")} (shuttle dates).
          </p>
          <CtaRow>
            <K href={hakubaHotelsUrl}>Check Hakuba hotels for your dates →</K>
            <K href={hakubaExpressBusTokyo.url}>Book the Hakuba bus →</K>
          </CtaRow>
        </section>

        <BookingEsimCard lead="Bus seats, shuttle times, lift holds for wind and the snow monkey park's closures all arrive on your phone — get mobile data before you leave Tokyo." />

        <section className={styles.bodySection}>
          <p className={styles.bodyText} style={{ fontSize: "0.9rem" }}>
            <strong>Ski insurance:</strong> many standard travel policies exclude snowsports or off-piste. Our{" "}
            <Link href="/guides/money/japan-ski-travel-insurance">travel insurance for skiing in Japan</Link> guide sets
            out what each policy covers.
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
          heading="Hakuba Bookings You Can Make Now"
          intro="The bus from Tokyo or the airport, rental for the week, a lift ticket with gear, a private lesson and a snow monkey day. Open a listing for the price, what is included and the cancellation terms on your date."
          tours={[hakubaExpressBusTokyo, hakubaAirportShuttleBus, hakubaSkiSnowboardRental, hakubaGoryu47LiftRental, hakubaPrivateSkiLessons, snowMonkeyPrivateTourHakuba]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 18l6-13 5 8 3-4 4 9z" />
                    <line x1="2" y1="21" x2="22" y2="21" />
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

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Book the bus and the bed first</h2>
            <p className={styles.ctaBannerDesc}>
              Winter buses to Hakuba are reservation-only and peak days fill over New Year; rental and lessons go next.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={hakubaExpressBusTokyo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Book the Hakuba Bus →
              </KlookLink>
              <KlookLink href={hakubaHotelsUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Check Hakuba Hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
