import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  hokkaidoPrivateCarCharterNiseko,
  japanWinterStayAreas,
  nisekoResortShuttleBus,
  nisekoTransferTripPrep,
  sapporoNisekoSameDayCards,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";
import EsimQuickLine from "../../../components/EsimQuickLine";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";
import Stay22Map from "../../../components/Stay22Map";

/**
 * Sapporo / New Chitose Airport to Niseko, added 28 Nov 2026 (task-jtk-20261128-02).
 *
 * How it differs from niseko-ski-tours: that page compares what to book at Niseko
 * (lift-and-bus tours, lessons, rental); this one is only the journey — every way
 * from Sapporo or New Chitose to the Niseko resorts in winter, with times, fares,
 * booking rules and operating dates.
 *
 * Read on 28 Nov 2026:
 *   nisekobus.co.jp/timetable/ and /uploads/2026冬-スキーバス.pdf  Niseko ski bus
 *     (Niseko Bus / Chuo Bus, reservation required) 12 Dec 2026 – 22 Mar 2027.
 *     New Chitose domestic terminal 10:00, 13:40, 14:40, 15:30 → Niseko Hirafu
 *     Welcome Center 13:33, 17:13, 18:13, 19:03 (rest stop at Kinoko Okoku). Hirafu
 *     → airport 8:00, 9:00, 10:00, 15:30 → 11:28, 12:28, 13:28, 18:58. Sapporo
 *     Station North Exit 7:50, 9:20 → Hirafu 10:56, 12:26 → Iroha 11:35, 13:05;
 *     Hirafu → Sapporo 14:39, 15:59 → Sapporo Station 17:45, 19:05. Fares Chitose–
 *     Niseko and Sapporo–Niseko: ¥6,000 one way (child ¥3,000), ¥10,000 return
 *     (child ¥5,000). Booking: Chuo Bus Sapporo Terminal 0570-200-600.
 *   nisekobus.co.jp/uploads/2026冬-高速ニセコ号_Compress-1.pdf  Chuo Bus Kosoku
 *     Niseko-go, winter timetable from 11 Dec 2026, no reservation, IC cards and
 *     contactless cards: Sapporo Station-mae 8:35, 10:35, 13:35 → Kutchan Jujigai
 *     11:14, 13:14, 16:14 → Niseko Iroha 11:47, 13:47, 16:47; Niseko → Sapporo
 *     10:08, 13:18, 15:48 → 13:23 (13:18 weekends), 16:33, 19:03. Fares from
 *     Sapporo: Kutchan ¥2,320, Hon-dori ¥2,560, Iroha ¥2,820.
 *   chuo-bus.co.jp/highway/ (Kosoku Niseko-go)  about 3 hr 05 min, 123 km, toilet on
 *     board, large bags in the trunk.
 *   access-n.jp/winter2026/skibus/detail/101chitose_rusutsu_niseko.html  Hokkaido
 *     Resort Liner (Hokkaido Access Network), airport → Niseko ¥6,000 (child ¥5,000),
 *     1 Dec 2026 – 30 Mar 2027, return 2 Dec 2026 – 31 Mar 2027, daily; about 2 hr
 *     30 min to Hirafu 1st car park when it runs direct, about 10 min more via
 *     Rusutsu; booking required; flight-to-bus 45 min domestic / 90 international;
 *     ski equipment plus one bag; cancellation 30% (7–2 days), 40% (day before), 50%
 *     (on the day), 100% (no-show).
 *   access-n.jp/winter2026/skibus/detail/sapporo_rusutsu_niseko.html  Sapporo hotels
 *     → Niseko ¥6,000, 2 Dec 2026 – 31 Mar 2027, daily.
 *   niseko.ne.jp/en/getting-to-niseko/  from New Chitose: direct bus 2.5 hrs ¥6,000
 *     booking required; train + local bus 3 hrs ¥6,200 no booking; rental car 2 hrs
 *     from ¥8,000/day; private transfer 2 hrs from ¥25,000.
 *   niseko.ne.jp/en/getting-to-niseko2/  Sapporo → Otaru about 32 min, Otaru →
 *     Niseko local about 90 min, "train services are limited"; buses and taxis from
 *     Kutchan or Niseko stations to the resorts; heavy snow may delay or cancel
 *     buses December–March; book the airport bus at least 3 days ahead, seats fill
 *     late December to early January; ski bus 3–3.5 hrs, private/rental 2–2.5 hrs.
 *   jrhokkaido.co.jp (IC card notice)  IC cards cannot be used to Kutchan or Niseko;
 *     buy a paper ticket.
 * No JR Sapporo–Kutchan fare is printed: JR Hokkaido's English fare table does not
 * list it. No Klook price.
 *
 * Rank pass, 3 Dec 2026 (task jtk-20261203-R08) — re-read the same day:
 *   access-n.jp …/sapporo_rusutsu_niseko.html  unchanged: Sapporo hotels ⇔ Niseko
 *     ¥6,000 (child ¥5,000), daily 2 Dec 2026 – 31 Mar 2027; skis and boards must be
 *     in a bag or case; no ski boots on board; trunk takes ski gear plus one other bag;
 *     booked stops only.
 *   nisekobus.co.jp/timetable/  ski bus 12 Dec 2026 – 22 Mar 2027; Kosoku Niseko-go
 *     winter timetable 11 Dec 2026 – 31 Mar 2027.
 *   niseko.ne.jp/en/getting-to-niseko2/  ski bus Sapporo 7:50 / 9:20 (Makomanai 8:30 /
 *     10:00) → Hirafu 10:56 / 12:26, ¥6,000 one way, ¥10,000 return, reservation
 *     required (its own page prints the season as to 21 Mar; the operator's page says
 *     22 Mar, which is used here). Train Sapporo → Otaru ~32 min, Otaru → Niseko ~90
 *     min, "train services are limited".
 *   chuo-bus.co.jp/highway/ (Kosoku Niseko-go)  ¥2,320 Kutchan Jujigai, ¥2,820 Iroha;
 *     return ¥4,360 / ¥5,180; about 3 hr 05 min; toilet; large bags in the trunk; IC
 *     cards accepted; pay when getting off.
 *   jrhokkaido.co.jp/fare/pdf/01.pdf and 02.pdf  major-route fare tables — Kutchan and
 *     Niseko are not listed, so no JR fare is printed here.
 *   klook.com/en-US/activity/82391  live in Klook's search index on 3 Dec 2026, "Niseko
 *     Ski Resort - New Chitose Airport & Sapporo Shuttle Bus"; skis or board plus one
 *     bag. No price is printed.
 *
 * CTA check, 7 Dec 2026 (task-jtk-20261207-04): Klook returns 403 to scripts and to a headless
 * browser, so the links were checked in the www.klook.com search index: the shuttle 82391
 * (main button) and the private car 147120 are both live, nothing swapped. A same-day block
 * (lift ticket + gear delivery 131157, Niseko hotels, eSIM) sits under the main button.
 *
 * Rank pass 2, 11 Dec 2026 (task jtk-20261211-R07). Targets "sapporo to niseko bus" and "sapporo to
 * niseko train" (GSC 28 days: positions 57.9 and 64.9, while the question forms rank on page 1).
 * Read the same day:
 *   jrhokkaido.co.jp/fare/pdf/06.pdf  JR Hokkaido trunk-line fare table (current column, in force
 *     since the 1 Apr 2025 revision; 01.pdf shows Sapporo–Otaru ¥800 in the same column): 91–100 km
 *     ¥2,240, 101–120 km ¥2,530. Sapporo–Kutchan is 93.0 km on the Hakodate Line (Sapporo–Otaru 33.8 +
 *     Otaru–Kutchan 59.2), so ¥2,240; Sapporo–Niseko Station falls in the 101–120 km band, ¥2,530.
 *   jrhokkaidonorikae.com/vtime/vtime.php?s=2851 and s=2850  JR Hokkaido's own timetable (data from
 *     the December 2026 JR timetable): Otaru → Kutchan 12 trains a day; the one direct train is the
 *     Niseko Liner, Sapporo 17:50 → Otaru 18:43 → Kutchan 19:52. Otaru → Kutchan takes 1 hr 09 min to
 *     1 hr 31 min (most about 1 hr 15 min). Towards Sapporo, two trains run through: Kutchan 6:19 → Sapporo 8:18 and the Niseko
 *     Liner Kutchan 6:56 → Sapporo 8:50 (from Niseko 6:38).
 *   teikan.chuo-bus.co.jp/en/course/7768  ski bus 12 Dec 2026 – 22 Mar 2027, reservation required
 *     (unreserved seating), ¥6,000 / ¥10,000 return; Sapporo Station → Hirafu 3 hr 06 min; skis and
 *     boards in a case, no ski boots on board; Niseko All-Mountain Ski Bus Package ¥17,000 (return bus
 *     + a one-day All-Mountain pass), not bookable on the English form — book the return fare, then ask
 *     for the package when paying.
 *   chuo-bus.co.jp/highway/ (Kosoku Niseko-go) and access-n.jp (Resort Liner, both routes): fares and
 *     dates unchanged from 3 Dec.
 * AI-answer check (WebSearch, 11 Dec): answers lead with "no direct train, change at Otaru", the
 * Kosoku Niseko-go price and time, the booked winter ski bus/Resort Liner and "about 2 hours by car on
 * Route 230" — all of which the page now answers in its first paragraph and tables.
 */

const CHECKED = checkedLabel("2026-12-11");

const ROUTE = "/guides/transport/sapporo-to-niseko-transfer";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const SKIBUS_URL = "https://www.nisekobus.co.jp/timetable/";
const KOSOKU_URL = "https://www.chuo-bus.co.jp/highway/?t=26&ope=list&o=1";
const LINER_URL = "https://www.access-n.jp/winter2026/skibus/detail/101chitose_rusutsu_niseko.html";
const LINER_SAPPORO_URL = "https://www.access-n.jp/winter2026/skibus/detail/sapporo_rusutsu_niseko.html";
const NU_URL = "https://www.niseko.ne.jp/en/getting-to-niseko/";
const NU_SAPPORO_URL = "https://www.niseko.ne.jp/en/getting-to-niseko2/";
const JR_IC_URL = "https://www.jrhokkaido.co.jp/CM/Info/notice_en/pdf/ic_card_202408_en.pdf";
const JR_FARE_URL = "https://www.jrhokkaido.co.jp/fare/pdf/06.pdf";
const JR_DOWN_URL = "https://jrhokkaidonorikae.com/vtime/vtime.php?s=2851";
const JR_UP_URL = "https://jrhokkaidonorikae.com/vtime/vtime.php?s=2850";
const SKIBUS_EN_URL = "https://teikan.chuo-bus.co.jp/en/course/7768";

const K = ({ href, children }: { href: string; children: ReactNode }) => (
  <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener">{children}</KlookLink>
);
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type ModeRow = { mode: string; time: string; fare: string; runs: string; booking: string; skis: string };

/** Sapporo → Niseko, one row per way of going. First row is the answer for most skiers. */
const modeRows: ModeRow[] = [
  {
    mode: "Best with skis: Niseko ski bus (Chuo Bus, from Sapporo Station North Exit)",
    time: "3 hr 06 min to Hirafu; Village and Annupuri after",
    fare: "¥6,000 (¥10,000 return)",
    runs: "2 a day (7:50, 9:20), 12 Dec 2026 – 22 Mar 2027",
    booking: "Required",
    skis: "Yes — a ski bus to the hotel stops",
  },
  {
    mode: "Hokkaido Resort Liner (from Sapporo hotels)",
    time: "Set by your hotel pick-up time",
    fare: "¥6,000 (child ¥5,000)",
    runs: "Daily, 2 Dec 2026 – 31 Mar 2027",
    booking: "Required; stops only where booked",
    skis: "Ski gear + 1 other bag, skis in a bag or case; no ski boots on board",
  },
  {
    mode: "Cheapest with no change: Chuo Bus Kosoku Niseko-go (Sapporo Station-mae)",
    time: "2 hr 39 min to Kutchan, 3 hr 12 min to Iroha",
    fare: "¥2,320 to Kutchan, ¥2,820 to Iroha",
    runs: "3 a day (8:35, 10:35, 13:35), all year",
    booking: "Not taken; pay when you get off, IC cards OK",
    skis: "Large bags in the trunk; no Hirafu stop",
  },
  {
    mode: "Cheapest: JR train via Otaru (change), to Kutchan or Niseko Station",
    time: "About 2–2.5 hr to Kutchan with the change; Niseko Liner 2 hr 02 min",
    fare: "¥2,240 to Kutchan, ¥2,530 to Niseko Station; Hokkaido Rail Pass valid",
    runs: "12 a day Otaru → Kutchan, all year; 1 direct (Niseko Liner, Sapporo 17:50)",
    booking: "Not needed; paper ticket (no IC card to Kutchan / Niseko)",
    skis: "Carried by hand through the change; then a bus or taxi to the slopes",
  },
  {
    mode: "Fastest: private transfer",
    time: "About 2–2.5 hr; more on snowy roads",
    fare: "From ¥25,000 per vehicle (from the airport)",
    runs: "Your time",
    booking: "Required",
    skis: "Door to door",
  },
  {
    mode: "Rental car",
    time: "About 2–2.5 hr (Route 230, about 92 km to Hirafu)",
    fare: "From ¥8,000 a day, plus fuel",
    runs: "Your time",
    booking: "Required",
    skis: "Your own boot space",
  },
];

const sapporoBusRows = [
  ["Sapporo Station North Exit → Hirafu (ski bus, booked)", "7:50, 9:20 (Makomanai 8:30, 10:00)", "10:56, 12:26", "¥6,000"],
  ["Hirafu → Sapporo Station (ski bus, booked)", "14:39, 15:59", "17:45, 19:05", "¥6,000"],
  ["Sapporo Station-mae → Kutchan (Kosoku Niseko-go, no booking)", "8:35, 10:35, 13:35", "11:14, 13:14, 16:14 (Iroha 11:47, 13:47, 16:47)", "¥2,320 (¥2,820 to Iroha)"],
];

/** JR Hokkaido, Hakodate Line, December 2026 timetable. Sapporo → Otaru is about 32 min by Rapid Airport. */
const trainRows = [
  ["Sapporo → Kutchan, direct (rapid Niseko Liner)", "17:50", "19:52", "¥2,240"],
  ["Otaru → Kutchan (change at Otaru)", "6:13, 8:06, 9:36, 10:59, 12:24, 13:49, 15:36, 17:46, 18:43, 19:30, 21:35, 22:30", "7:44, 9:23, 10:52, 12:15, 13:51, 15:07, 16:50, 19:02, 19:52, 20:47, 22:49, 23:45", "¥2,240 from Sapporo"],
  ["Kutchan → Sapporo, direct", "6:19; Niseko Liner 6:56 (Niseko Station 6:38)", "8:18; 8:50", "¥2,240"],
  ["Kutchan → Otaru (change for Sapporo)", "5:19, 8:01, 9:34, 11:46, 12:55, 14:09, 16:21, 17:44, 18:32, 19:28, 21:40", "6:34, 9:17, 10:47, 13:01, 14:09, 15:26, 17:36, 19:02, 19:49, 20:44, 22:50", "¥2,240 to Sapporo"],
];

const airportBusRows = [
  ["New Chitose (domestic) → Hirafu", "10:00, 13:40, 14:40, 15:30", "13:33, 17:13, 18:13, 19:03", "¥6,000"],
  ["Hirafu → New Chitose (domestic)", "8:00, 9:00, 10:00, 15:30", "11:28, 12:28, 13:28, 18:58", "¥6,000"],
];

const faqItems = [
  {
    q: "How do I get from Sapporo to Niseko by bus?",
    a: `Two ways. The booked Niseko ski bus (Chuo Bus) leaves Sapporo Station's North Exit at 7:50 and 9:20 and reaches Hirafu in 3 hours 6 minutes for ¥6,000, from 12 December 2026 to 22 March 2027; the Hokkaido Resort Liner picks up at Sapporo hotels daily for ¥6,000. With no booking, Chuo Bus's Kosoku Niseko-go runs three times a day: 2 hours 39 minutes to Kutchan for ¥2,320, ¥2,820 to Iroha. Checked ${CHECKED}.`,
  },
  {
    q: "Is there a direct train from Sapporo to Niseko?",
    a: `One a day: the rapid Niseko Liner leaves Sapporo at 17:50 and reaches Kutchan at 19:52. Every other Sapporo to Niseko train changes at Otaru (about 32 minutes from Sapporo), where 12 trains a day run on to Kutchan in about 1 hour 15 minutes. The fare is ¥2,240 to Kutchan and ¥2,530 to Niseko Station; IC cards are not accepted, and the Hokkaido Rail Pass covers it. From either station it is a bus or taxi to the slopes. Checked ${CHECKED}.`,
  },
  {
    q: "Do you need to book the Sapporo–Niseko bus?",
    a: "For the winter ski bus and the Hokkaido Resort Liner, yes — both take bookings only, and Niseko United advises at least 3 days ahead, earlier for late December to early January. Chuo Bus's all-year Kosoku Niseko-go takes no bookings: board at Sapporo Station-mae and pay when you get off. Hokkaido Access Network charges 30% to cancel 7 to 2 days before, 40% the day before and 50% on the day.",
  },
  {
    q: "What is the best way from Sapporo to Niseko with ski bags?",
    a: "The booked ski bus or the Resort Liner: skis or a board in a case go in the trunk with one other bag per person, and the bus stops at the Hirafu and Niseko Village hotels. Ski boots cannot be worn on board. A group with board bags each is easier in a private car; the train means carrying everything through the change at Otaru and again from Kutchan Station.",
  },
  {
    q: "How do you get to Niseko from New Chitose Airport?",
    a: "By direct ski bus, in winter only, booked ahead: the Hokkaido Resort Liner (daily 1 December 2026 – 30 March 2027, about 2 hours 30 minutes to Hirafu when it runs direct) or the Niseko ski bus (12 December 2026 – 22 March 2027, four a day from the domestic terminal). Both are ¥6,000 one way. Leave 45 minutes after a domestic arrival and 90 after an international one.",
  },
];

const TITLE = "Sapporo to Niseko Bus vs Train vs Shuttle (2026-27 Fares)";
const DESCRIPTION =
  "Sapporo to Niseko bus or train? Ski bus ¥6,000 in 3 hr 6 min with skis; Chuo Bus ¥2,320 to Kutchan, no booking; JR via Otaru ¥2,240, about 2 hr.";
const CRUMB = "Sapporo to Niseko Bus vs Train vs Shuttle";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/niseko-lift-ticket", title: "Niseko Lift Pass 2026-27: All Mountain, One Resort & Night" },
  { href: "/guides/attractions/where-to-stay-in-niseko", title: "Where to Stay in Niseko" },
  { href: "/guides/attractions/niseko-ski-tours", title: "Niseko Ski Tours" },
  { href: "/guides/attractions/sapporo-ski-day-trip", title: "Sapporo Ski Day Trip" },
  { href: "/guides/transport/new-chitose-airport-to-sapporo", title: "New Chitose Airport to Sapporo: Train vs Bus" },
  { href: "/guides/money/japan-ski-travel-insurance", title: "Best Travel Insurance for Skiing in Japan (2026)" },
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
  { href: "/guides/attractions/rusutsu-lift-ticket", title: "Rusutsu Lift Ticket" },
  { href: "/guides/attractions/kiroro-lift-ticket", title: "Kiroro Lift Ticket" },
  { href: "/guides/transport", title: "More Transport Guides →" },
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

export default function SapporoToNisekoTransferPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 3, name: "Transport", item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: CRUMB, item: URL },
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
          <Link href="/guides/transport" className={styles.breadLink}>Transport</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>{CRUMB}</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Sapporo to Niseko Bus vs Train vs Shuttle <br />(2026-27 Fares)
          </h1>
          <p className={styles.heroSubtitle}>
            Every Sapporo to Niseko bus, the train via Otaru and the private shuttle — winter times, one-way fares,
            departures a day, booking rules and what each does with your skis.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Winter 2026–27 timetables from the operators", "JR fares from JR Hokkaido's table"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Fastest</p>
                <p className={styles.verdictStatValue}>Private car ~2–2.5 hr</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest</p>
                <p className={styles.verdictStatValue}>JR ¥2,240, ~2 hr via Otaru</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Lots of luggage</p>
                <p className={styles.verdictStatValue}>Ski bus ¥6,000, 3 hr 6 min</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>Sapporo to Niseko bus</strong> takes <strong>3 hours 6 minutes</strong> to Hirafu for{" "}
              <strong>¥6,000</strong> on the booked winter ski bus (Chuo Bus, 12 December 2026 – 22 March 2027) or the
              Hokkaido Resort Liner from Sapporo hotels, or <strong>2 hours 39 minutes</strong> to Kutchan for{" "}
              <strong>¥2,320</strong> on Chuo Bus&apos;s Kosoku Niseko-go, three a day with no booking. The{" "}
              <strong>Sapporo to Niseko train</strong> costs <strong>¥2,240</strong> to Kutchan and takes about{" "}
              <strong>2 to 2.5 hours</strong> with a change at Otaru (one direct Niseko Liner a day, at 17:50), and a
              private transfer is the fastest at about 2 to 2.5 hours door to door (Niseko United&apos;s guide price from
              New Chitose starts at ¥25,000 per vehicle). With skis
              and a suitcase, book the ski bus; Chuo Bus, Niseko Bus, Hokkaido Access Network, JR Hokkaido and Niseko
              United, checked {CHECKED}.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Comparing ski tours and lessons rather than the ride? See{" "}
              <Link href="/guides/attractions/niseko-ski-tours">Niseko ski tours</Link>; lift prices are in{" "}
              <Link href="/guides/attractions/niseko-lift-ticket">Niseko lift pass</Link>; which village to book is in{" "}
              <Link href="/guides/attractions/where-to-stay-in-niseko">where to stay in Niseko</Link>; what to do
              with the days once you arrive is the 5-day{" "}
              <Link href="/guides/attractions/niseko-5-day-itinerary">Niseko itinerary</Link>. Niseko against Rusutsu, Kiroro
              and Hakuba is in the <Link href="/guides/attractions/best-ski-resorts-japan">best ski resorts in Japan</Link> table.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={nisekoResortShuttleBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Niseko shuttle bus →
              </KlookLink>
              <KlookLink href={hokkaidoPrivateCarCharterNiseko.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Private car to Niseko →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Ski cards under the main CTA (task jtk-20261208-P01). */}
        <WinterSkiSameDayCards page="nisekoTransfer" />

        {/* Same-day cards directly under the shuttle CTA (task-jtk-20261207-04). */}
        <KlookSameDayCards
          heading="What Else Do You Book With the Niseko Bus?"
          cards={sapporoNisekoSameDayCards}
          footnote={
            <>
              Which village to sleep in is in{" "}
              <Link href="/guides/attractions/where-to-stay-in-niseko">where to stay in Niseko</Link>; day and
              multi-day prices for the mountain are in the{" "}
              <Link href="/guides/attractions/niseko-lift-ticket">Niseko United lift pass</Link> guide.
            </>
          }
        />

        {/* P01 (13 Dec 2026): arrival block (eSIM + airport transfer) before the first heading. */}
        <ArrivalQuickBlock />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Every option</span>
          <h2 className={styles.sectionTitle}>Which Is Best: Sapporo to Niseko Bus, Train or Shuttle?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The booked ski bus for most skiers: ¥6,000 from Sapporo Station to the Hirafu hotel stops with skis in the
            trunk. One row per option, adult one-way fares from Sapporo; the first row is the answer.
          </p>
          <SimpleTable
            head={["Option", "Time", "One-way fare", "Departures", "Booking", "Skis & bags"]}
            rows={modeRows.map((r) => [r.mode, r.time, r.fare, r.runs, r.booking, r.skis])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-11. Sources: {ext(KOSOKU_URL, "Hokkaido Chuo Bus, Kosoku Niseko-go")};{" "}
            {ext(SKIBUS_EN_URL, "Chuo Bus, Chitose / Sapporo ⇔ Niseko ski bus")}; {ext(SKIBUS_URL, "Niseko Bus winter timetables")};{" "}
            {ext(LINER_SAPPORO_URL, "Hokkaido Access Network, Sapporo ↔ Rusutsu/Niseko")};{" "}
            {ext(NU_SAPPORO_URL, "Niseko United, from New Chitose / Sapporo")} and {ext(NU_URL, "getting to Niseko")};{" "}
            {ext(JR_FARE_URL, "JR Hokkaido trunk-line fare table")} (Sapporo–Kutchan 93.0 km, the 91–100 km band);{" "}
            {ext(JR_DOWN_URL, "JR Hokkaido timetable, Otaru → Oshamambe")}; {ext(JR_IC_URL, "JR Hokkaido IC card notice")}.
            Child fares: ¥3,000 on the ski bus, ¥5,000 on the Resort Liner, half on JR. The private transfer and rental
            car figures are Niseko United&apos;s guide prices from New Chitose.
          </p>
          {/* jtk-20261211-R07: shuttle 5% (booked 7 Dec), lift + rental 6.5%, hotels 6.5%, luggage 5%, eSIM 20%. */}
          <WinterSkiSameDayCards page="nisekoTransferTable" />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hokkaidoPrivateCarCharterNiseko.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Private car to Niseko →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            The bus stop follows the bed: pick the village in{" "}
            <Link href="/guides/attractions/where-to-stay-in-niseko">where to stay in Niseko</Link>, then price the
            mountain in <Link href="/guides/attractions/niseko-lift-ticket">Niseko lift pass</Link>. The eSIM keeps the
            bus booking, snow notices and the hotel shuttle number on your phone from the moment you land.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>By bus</span>
          <h2 className={styles.sectionTitle}>How Do I Get from Sapporo to Niseko by Bus?</h2>
          <p className={styles.bodyText}>
            Book the ski bus for the hotel stops, or take Chuo Bus&apos;s Kosoku Niseko-go with no booking. The{" "}
            <strong>Niseko ski bus</strong> (run by Chuo Bus) leaves Sapporo Station&apos;s North Exit at 7:50 and 9:20,
            calls at Makomanai, and reaches Hirafu in 3 hours 6 minutes, then Hilton Niseko Village and Annupuri, for
            ¥6,000 one way or ¥10,000 return, from 12 December 2026 to 22 March 2027. The{" "}
            <strong>Hokkaido Resort Liner</strong> collects from Sapporo hotels daily from 2 December 2026 to 31 March
            2027, also ¥6,000, and stops only where a seat is booked. The <strong>Kosoku Niseko-go</strong> runs all year
            from Sapporo Station-mae, three a day, ¥2,320 to Kutchan and ¥2,820 to Iroha, paid when you get off (IC cards
            accepted) — it does not stop at Hirafu, so Hirafu guests change at Kutchan for a local bus or a taxi. Klook
            sells a booked seat as the <K href={nisekoResortShuttleBus.url}>Niseko shuttle bus</K>, from Sapporo hotels or
            the airport.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>Sapporo ⇔ Niseko bus times, winter 2026–27</h3>
          <SimpleTable head={["Route", "Departs", "Arrives", "Adult one way"]} rows={sapporoBusRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-11. Sources: {ext(SKIBUS_URL, "Niseko Bus, 2026–27 ski bus and Kosoku Niseko-go timetables")};{" "}
            {ext(SKIBUS_EN_URL, "Chuo Bus ski bus page")}; {ext(NU_SAPPORO_URL, "Niseko United")}. Ski bus booked through
            Chuo Bus Sapporo Terminal (0570-200-600); start and end dates move with the snow. Kosoku Niseko-go winter
            times from 11 Dec 2026; on weekends the first bus back reaches Sapporo at 13:18. Niseko United warns that
            heavy snow may delay or cancel buses from December to March.
          </p>
          <Stay22Map place="hirafu" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>Do You Need to Book the Sapporo–Niseko Bus?</h2>
          <p className={styles.bodyText}>
            Yes for the winter ski bus and the Resort Liner, no for the Kosoku Niseko-go. The ski bus takes bookings
            only (seats are unreserved once you are on), by phone at Chuo Bus Sapporo Terminal or on Chuo Bus&apos;s
            English form; the Resort Liner is booked with Hokkaido Access Network and stops only where a seat is
            booked. Niseko United advises booking at least 3 days ahead and earlier for late December to early
            January, when seats fill fastest. Cancelling a Resort Liner seat costs 30% from 7 to 2 days before, 40%
            the day before, 50% on the day and 100% for a no-show. If you will ski a day as well, Chuo Bus sells
            the <strong>Niseko All-Mountain Ski Bus Package</strong> — the return bus from Sapporo or New Chitose
            plus a one-day All-Mountain pass for ¥17,000 (adults, 12 December – 22 March); it cannot be booked on
            the English form, so book the return fare and ask for the package when you pay. The Kosoku Niseko-go
            needs nothing: board at Sapporo Station-mae and pay when you get off, by IC card or cash.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-11. Sources: {ext(SKIBUS_EN_URL, "Chuo Bus, Chitose / Sapporo ⇔ Niseko ski bus and packages")};{" "}
            {ext(LINER_URL, "Hokkaido Access Network, cancellation terms")}; {ext(NU_SAPPORO_URL, "Niseko United")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By train</span>
          <h2 className={styles.sectionTitle}>Is There a Direct Train from Sapporo to Niseko?</h2>
          <p className={styles.bodyText}>
            One a day: the rapid <strong>Niseko Liner</strong> leaves Sapporo at 17:50 and reaches Kutchan at 19:52.
            Every other <strong>Sapporo to Niseko train</strong> changes at Otaru — about 32 minutes from Sapporo on the
            Rapid Airport — where 12 trains a day run on to Kutchan in about 1 hour 15 minutes, so the whole trip is
            about 2 to 2.5 hours with the wait. The adult fare is ¥2,240 to Kutchan and ¥2,530 to Niseko Station, a
            little less than the bus, but from either station it is a local bus or a taxi to the slopes. JR Hokkaido
            does not accept IC cards for journeys to Kutchan or Niseko; buy a paper ticket, or ride on the{" "}
            <Link href="/guides/transport/hokkaido-rail-pass">Hokkaido Rail Pass</Link>. In heavy snow, check{" "}
            {ext("https://www3.jrhokkaido.co.jp/webunkou/", "JR Hokkaido's operation status")} before setting out.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>Sapporo ⇔ Kutchan train times, December 2026</h3>
          <SimpleTable head={["Train", "Departs", "Arrives", "Adult fare"]} rows={trainRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-11. Sources: {ext(JR_DOWN_URL, "JR Hokkaido timetable, Otaru → Oshamambe")};{" "}
            {ext(JR_UP_URL, "Oshamambe → Otaru")}; {ext(JR_FARE_URL, "JR Hokkaido trunk-line fare table")} (91–100 km
            ¥2,240, 101–120 km ¥2,530); {ext(JR_IC_URL, "JR Hokkaido IC card notice")}. Times follow the December 2026
            timetable and can change in heavy snow.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>From the airport</span>
          <h2 className={styles.sectionTitle}>How Do You Get to Niseko from New Chitose Airport?</h2>
          <p className={styles.bodyText}>
            Take a booked ski bus straight from the airport rather than going into Sapporo first. The{" "}
            <strong>Hokkaido Resort Liner</strong> runs daily from 1 December 2026 to 30 March 2027, ¥6,000 (child
            ¥5,000), about 2 hours 30 minutes to the Hirafu 1st car park when it goes direct and about 10 minutes longer
            via Rusutsu. The <strong>Niseko ski bus</strong> runs four a day from the domestic terminal (bus stop 8) from
            12 December 2026 to 22 March 2027, ¥6,000, with a rest stop on the way. Leave at least 45 minutes after a
            domestic landing and 90 after an international one — the Resort Liner says it will not wait. Staying a night
            in the city first? The airport-to-city leg is in{" "}
            <Link href="/guides/transport/new-chitose-airport-to-sapporo">New Chitose Airport to Sapporo</Link>.
          </p>
          <SimpleTable head={["Route", "Departs", "Arrives", "Adult one way"]} rows={airportBusRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-11. Sources: {ext(SKIBUS_URL, "Niseko Bus ski bus timetable")};{" "}
            {ext(LINER_URL, "Hokkaido Access Network, airport ↔ Rusutsu/Niseko")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nisekoResortShuttleBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Book the Niseko shuttle →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Book before you fly"
          heading="What Should You Book Before a Niseko Ski Trip?"
          intro="The bed decides the bus stop, so book the room, then the seat. Klook prices change by date, so open a listing for the figure on yours."
          items={nisekoTransferTripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Luggage</span>
          <h2 className={styles.sectionTitle}>What Is the Best Way from Sapporo to Niseko with Ski Bags?</h2>
          <p className={styles.bodyText}>
            The booked ski bus or Resort Liner: skis go in the trunk in a bag, and the bus stops at the Hirafu and
            Niseko Village hotels, so nothing is carried through a station. Hokkaido Access Network&apos;s Resort Liner takes ski
            equipment plus one other bag per person, asks for skis and boards to be in a ski bag or case, and does not let
            you board in ski boots. Klook&apos;s <K href={nisekoResortShuttleBus.url}>Niseko shuttle bus</K> listing
            carries the same allowance — skis or a board plus one bag. Chuo Bus&apos;s Kosoku Niseko-go puts large bags in
            the trunk but is a regular route bus, so with a board bag and a suitcase each, a group is easier in a{" "}
            <K href={hokkaidoPrivateCarCharterNiseko.url}>private car charter</K>, which leaves on your time; Niseko
            United&apos;s guide price for a private transfer from the airport starts at ¥25,000 per vehicle. On the train
            you carry everything yourself through the change at Otaru and again from Kutchan Station to a bus or taxi.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hokkaidoPrivateCarCharterNiseko.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Private car to Niseko →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>On the mountain</span>
          <h2 className={styles.sectionTitle}>What Should I Sort Out Before the Bus Arrives?</h2>
          <p className={styles.bodyText}>
            The lift pass, the rental and the insurance. Niseko United&apos;s day and multi-day prices are in{" "}
            <Link href="/guides/attractions/niseko-lift-ticket">Niseko lift pass</Link>; lessons, rental and
            lift-and-bus day tours from Sapporo are compared in{" "}
            <Link href="/guides/attractions/niseko-ski-tours">Niseko ski tours</Link>; and off-piste, rescue and
            equipment cover are in <Link href="/guides/money/japan-ski-travel-insurance">ski travel insurance for Japan</Link>.
            The same Resort Liner network also runs to Rusutsu — see{" "}
            <Link href="/guides/attractions/rusutsu-lift-ticket">Rusutsu lift ticket</Link> — and{" "}
            to <Link href="/guides/attractions/kiroro-lift-ticket">Kiroro</Link>, with its own winter ski bus from Sapporo.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={japanWinterStayAreas[7].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Niseko hotels →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="Bus confirmations, snow notices and the hotel shuttle — get mobile data before you land for Niseko." />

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
            <h2 className={styles.ctaBannerTitle}>Sapporo to Niseko, booked before the snow</h2>
            <p className={styles.ctaBannerDesc}>
              Book the ski bus seat or a private car, then the room — winter seats fill from late December.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={nisekoResortShuttleBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Niseko shuttle bus →
              </KlookLink>
              <KlookLink href={japanWinterStayAreas[7].url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Niseko hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
