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
  jigokudaniStayAreas,
  jigokudaniZenkojiSukiyakiTour,
  jrEastPass,
  nozawaHotelsUrl,
  nozawaOnsenSkiRental,
  nozawaSnowMonkeyShibuOnsenTour,
  nozawaSnowMonkeyZenkojiTour,
  shinkansenTokyoNagano,
} from "../../../lib/klook-links";
import { nozawaOnsenLiftTicket } from "../../../lib/klook-links-a35";
import { snowMonkeySukiyakiTourTokyo, snowMonkeysZenkojiSakeNaganoTour } from "../../../lib/klook-links-winter-honshu";
import { nagano2DaySameDayCards, nagano2DayTripPrep } from "../../../lib/klook-links-nagano";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

/**
 * Two winter days in Nagano, added 1 Dec 2026 (task-jtk-20261201-01).
 *
 * Next to its neighbours:
 *  - jigokudani-snow-monkey-tour is the park alone, tour against DIY;
 *  - nozawa-onsen-ski, hakuba-ski-tours and tokyo-to-hakuba are ski trips;
 *  - this page is two days of Nagano sightseeing: the snow monkeys and Zenko-ji on Day 1, then
 *    Matsumoto Castle (Route A) or a ski night in Nozawa Onsen with the monkeys the next morning
 *    (Route B).
 *
 * Official reads on 1 Dec 2026 (node fetch; PDFs with pdfjs):
 *   eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf (purchases from 14 Mar 2026) — Tokyo–Nagano
 *       ¥8,250, Tokyo–Iiyama ¥8,690, reserved, regular season (busiest +¥400, busy +¥200, quiet −¥200).
 *   media.jreast.co.jp/articles/6416 — Tokyo → Nagano: Kagayaki about 80 min, Hakutaka about 90,
 *       Asama about 105.
 *   jigokudani-yaenkoen.co.jp/guide/ — adult ¥1,000 from 1 Dec 2026, web ticket ¥880; child ¥500 /
 *       ¥440; November–March 9:00–16:00, arrive 30 min before closing; may close without notice.
 *   jigokudani-yaenkoen.co.jp/access/ — Tokyo–Nagano fastest 79 min; Nagaden limited express 38 min;
 *       bus 15 min; express bus Nagano–Snow Monkey Park 41 min (the 2026-27 timetable below says 50);
 *       walk 35 min, unpaved; Shibu Onsen forest road closed in winter.
 *   en.jigokudani-yaenkoen.co.jp/ and /caution/ — web-ticket priority entry December–April; rubber or
 *       snow boots in winter, simple crampons recommended.
 *   nagaden-net.co.jp/info/ticket — SNOW MONKEY PASS ¥5,100 adult / ¥2,550 child, sold 5 Dec 2026 to
 *       about mid-March 2027, day of purchase only: Nagaden line unlimited (limited express non-reserved
 *       included), one Yudanaka–Snow Monkey Park local bus return, one park admission; not the express
 *       bus; ticket machines only; no refund if the park closes or the monkeys stay away. Limited
 *       express charge ¥100 on any trip.
 *   nagaden-net.co.jp/hubfs/N24_fare_20251201.pdf — Nagano–Yudanaka ¥1,660 (from 1 Dec 2025).
 *   nagadenbus.co.jp winter express PDF (snowmonkeypark-express2026_en.pdf) and route page — Ex24
 *       Nagano Sta. East Exit → Snow Monkey Park, 5 Dec 2026 – 5 Apr 2027 daily, 8:00–13:30 departures,
 *       50 min, fare 3000; return 11:00–17:00, 55 min; seats limited; web set ticket (admission + bus).
 *   nagadenbus.co.jp/express/winter/nozawa/ — Nozawa Onsen 9:48 → Snow Monkey Park 10:50, back 14:15 →
 *       15:15, ¥2,000 (Iiyama Sta. ¥1,400), daily 5 Dec 2026 – 5 Apr 2027.
 *   nagadenbus.co.jp/local/fare/fare.php?route=YDS02 — Yudanaka Sta. → Snow Monkey Park ¥390.
 *   timetables.jreast.co.jp (Dec 2026) — Shinano 12 Nagano 12:00 → Matsumoto 12:51; Shinano 1 / 3
 *       Matsumoto → Nagano 54–56 min; all seats reserved 25 Dec – 5 Jan.
 *   jreast.co.jp/press/2025/20260326_ho03.pdf — Shinano Matsumoto–Nagano reserved limited express
 *       charge ¥1,730 (regular season); jreast.co.jp/2026unchin-kaitei pamphlet — trunk-line fare 61–70 km
 *       ¥1,170 (Nagano–Matsumoto is 62.7 operating km) → ¥2,900.
 *   zenkoji.jp/en/guide/ and /access/ — grounds free all day; Naijin ticket ¥800; Hondo inner areas in
 *       December until 16:00; bus Nagano Sta. → Zenkoji Daimon 15 min, ¥190, then 5 min on foot.
 *   matsumoto-castle.jp/eng/info and /access — ¥1,300 paper / ¥1,200 timed e-ticket, child ¥400;
 *       8:30–17:00, last entry 16:30; closed 29–31 Dec; 1–3 Jan 10:00–15:30; 20 min walk from the
 *       station; Tokyo via Azusa about 2 hr 30 min.
 *   eco.mtk.nao.ac.jp/koyomi/dni (Nagano) — sunset 16:31–16:41 in Dec 2026, 16:42 (1 Jan) to 17:11
 *       (31 Jan), 17:40 on 28 Feb 2027.
 *   nozawaski.com/winter/lift_price/ — 1 day ¥7,800 (19 Dec 2026 – 28 Mar 2027);
 *       en.nozawaski.com transport guide — Tokyo–Iiyama direct about 1 hr 45 min, Nozawa Onsen Liner ¥600.
 * JR EAST PASS ¥35,000 (5 days) and the end of the Nagano/Niigata area pass on 13 Mar 2026: same
 * figures as jr-east-pass (JR East, re-read 30 Nov 2026).
 *
 * Not printed: an Azusa Matsumoto–Shinjuku fare, a Nozawa Onsen Liner journey time, and any list of
 * "most-suspended" lines — JR East and Nagaden publish no such ranking. No Klook price. No Klook ad
 * id (spare is empty), so links use ?aid=119070.
 */

const ROUTE = "/guides/attractions/nagano-2-day-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const TODAY = checkedLabel("2026-12-01");

const SHINKANSEN = "¥8,250";
const NAGADEN = "¥1,760";
const LOCAL_BUS = "¥390";
const EXPRESS_BUS = "¥3,000";
const ADMISSION = "¥1,000";
const WEB_TICKET = "¥880";
const SNOW_MONKEY_PASS = "¥5,100";
const SHINANO = "¥2,900";
const CASTLE = "¥1,300";
const EAST_PASS = "¥35,000";

const EKI_PRICE_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf";
const JRE_MEDIA_URL = "https://media.jreast.co.jp/articles/6416";
const PARK_FEE_URL = "https://jigokudani-yaenkoen.co.jp/guide/";
const PARK_ACCESS_URL = "https://jigokudani-yaenkoen.co.jp/access/";
const PARK_EN_URL = "https://en.jigokudani-yaenkoen.co.jp/";
const PARK_CAUTION_URL = "https://en.jigokudani-yaenkoen.co.jp/caution/";
const NAGADEN_TICKET_URL = "https://www.nagaden-net.co.jp/info/ticket";
const NAGADEN_FARE_URL = "https://www.nagaden-net.co.jp/hubfs/N24_fare_20251201.pdf";
const EXPRESS_URL = "https://www.nagadenbus.co.jp/express/winter/shigakogen-monkeypark/";
const EXPRESS_PDF_URL = "https://www.nagadenbus.co.jp/common/document/express/winter/snowmonkeypark-express2026_en.pdf";
const NOZAWA_SMP_URL = "https://www.nagadenbus.co.jp/express/winter/nozawa/";
const LOCAL_FARE_URL = "https://www.nagadenbus.co.jp/local/fare/fare.php?route=YDS02";
const SHINANO_TT_URL = "https://timetables.jreast.co.jp/2612/train/000/000301.html";
const SHINANO_CHARGE_URL = "https://www.jreast.co.jp/press/2025/20260326_ho03.pdf";
const JRE_FARE_URL = "https://www.jreast.co.jp/2026unchin-kaitei/assets/pdf/pamphlet.pdf";
const EAST_PASS_URL = "https://www.jreast.co.jp/en/multi/pass/eastpass.html";
const ZENKOJI_URL = "https://www.zenkoji.jp/en/guide/";
const ZENKOJI_ACCESS_URL = "https://www.zenkoji.jp/access/";
const CASTLE_URL = "https://www.matsumoto-castle.jp/eng/info";
const CASTLE_ACCESS_URL = "https://www.matsumoto-castle.jp/access";
const SUN_URL = "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s2112.html";
const NOZAWA_LIFT_URL = "https://nozawaski.com/winter/lift_price/";
const NOZAWA_ACCESS_URL = "https://en.nozawaski.com/access/transport-guide/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Stop = { day: string; time: string; place: string; move: string; book: string };

/** Day 1, both routes: Tokyo, the Snow Monkey Park by express bus, Zenko-ji. Night in Nagano. */
const day1: Stop[] = [
  { day: "Day 1", time: "About 8:30", place: "Tokyo Station → Nagano", move: `Hokuriku Shinkansen, 79–90 min (Kagayaki / Hakutaka), ${SHINKANSEN} reserved`, book: "Yes — a reserved seat" },
  { day: "Day 1", time: "10:00 → 10:50", place: "Nagano Sta. East Exit → Snow Monkey Park stop", move: `Nagaden express bus, 50 min, ${EXPRESS_BUS}`, book: "Yes — the web set ticket (admission + bus); seats are limited" },
  { day: "Day 1", time: "11:25–13:00", place: "Jigokudani Yaen-koen (winter 9:00–16:00)", move: "35 min on foot, unpaved and snowy", book: `Web ticket ${WEB_TICKET} — priority entry December–April` },
  { day: "Day 1", time: "13:30 → 14:25", place: "Snow Monkey Park stop → Nagano Sta. East Exit", move: `Express bus, 55 min, ${EXPRESS_BUS}`, book: "Ticket machine at the park stop" },
  { day: "Day 1", time: "14:45–16:00", place: "Zenko-ji: grounds free; Naijin and crypt passage ¥800 (December until 16:00)", move: "Bus to Zenkoji Daimon, 15 min, ¥190, then 5 min on foot", book: "No" },
  { day: "Day 1", time: "Night", place: "Hotel by Nagano Station (sunset 16:31–16:41 in December)", move: "Bus back, 15 min", book: "Hotel: yes" },
];

/** Route A, Day 2: Matsumoto Castle and home. */
const day2Castle: Stop[] = [
  { day: "Day 2", time: "9:00 → about 9:55", place: "Nagano → Matsumoto", move: `Ltd. Exp. Shinano, 51–56 min, ${SHINANO} reserved`, book: "Seat: yes — all reserved 25 Dec – 5 Jan" },
  { day: "Day 2", time: "10:30–12:00", place: `Matsumoto Castle (8:30–17:00, last entry 16:30; ${CASTLE}, timed e-ticket ¥1,200)`, move: "20 min on foot from Matsumoto Station, or 10 min by town bus", book: "E-ticket optional (timed). Closed 29–31 Dec" },
  { day: "Day 2", time: "Afternoon", place: "Back to Tokyo", move: `Shinano to Nagano + shinkansen (${SHINANO} + ${SHINKANSEN}), or the Azusa to Shinjuku, about 2 hr 30 min`, book: "Yes — reserved seats" },
];

/** Route B: a ski afternoon and night in Nozawa Onsen, the monkeys next morning. */
const routeSki: Stop[] = [
  { day: "Day 1", time: "Morning", place: "Tokyo → Iiyama → Nozawa Onsen", move: "Hokuriku Shinkansen direct, about 1 hr 45 min, ¥8,690; Nozawa Onsen Liner ¥600", book: "Seat, hotel, rental: yes" },
  { day: "Day 1", time: "Afternoon", place: "Nozawa Onsen Ski Resort (1 day ¥7,800, 19 Dec – 28 Mar)", move: "On foot from the village", book: "Lift ticket or rental ahead" },
  { day: "Day 2", time: "9:48 → 10:50", place: "Nozawa Onsen (Chuo Terminal) → Snow Monkey Park stop", move: "Nagaden express bus, ¥2,000", book: "Yes — one bus a day" },
  { day: "Day 2", time: "11:25–13:00", place: "Jigokudani Yaen-koen", move: "35 min on foot", book: `Web ticket ${WEB_TICKET}` },
  { day: "Day 2", time: "13:30 → 14:25", place: "Snow Monkey Park stop → Nagano; Zenko-ji until 16:00", move: `Express bus, ${EXPRESS_BUS}; city bus ¥190`, book: "No" },
  { day: "Day 2", time: "Evening", place: "Nagano → Tokyo", move: `Hokuriku Shinkansen, ${SHINKANSEN}`, book: "Yes — a reserved seat" },
];

type PassRow = { trip: string; normal: string; pass: string; verdict: string };

const passRows: PassRow[] = [
  { trip: "Verdict for 2 days", normal: "—", pass: "—", verdict: `Snow Monkey Pass for the park day (from 5 Dec); ordinary JR tickets, no JR EAST PASS` },
  { trip: "Park day by train: Nagano–Yudanaka return + local bus return + admission", normal: `${NAGADEN} × 2 + ${LOCAL_BUS} × 2 + ${ADMISSION} = ¥5,300`, pass: `Snow Monkey Pass ${SNOW_MONKEY_PASS}`, verdict: "Pass saves ¥200 and adds unlimited Nagaden rides" },
  { trip: "Same day with the park's web ticket", normal: `¥4,300 + ${WEB_TICKET} = ¥5,180`, pass: `Snow Monkey Pass ${SNOW_MONKEY_PASS}`, verdict: "Pass saves ¥80" },
  { trip: "Park day by express bus (Day 1 timetable)", normal: `${EXPRESS_BUS} × 2 + ${WEB_TICKET} = ¥6,880`, pass: "Snow Monkey Pass not valid on the express bus", verdict: "¥1,780 more, one seat from Nagano Station, no change at Yudanaka" },
  { trip: "Route A JR: Tokyo–Nagano return + Nagano–Matsumoto return", normal: `${SHINKANSEN} × 2 + ${SHINANO} × 2 = ¥22,300`, pass: `JR EAST PASS 5 days ${EAST_PASS}`, verdict: "Pass loses ¥12,700" },
  { trip: "Tokyo–Nagano return only", normal: "¥16,500", pass: `JR EAST PASS 5 days ${EAST_PASS}`, verdict: "Pass loses ¥18,500" },
  { trip: "JR EAST PASS (Nagano, Niigata area)", normal: "—", pass: "No longer sold since 13 March 2026", verdict: "Replaced by the single JR EAST PASS" },
];

type WinterRow = { what: string; detail: string; source: ReactNode };

const winterRows: WinterRow[] = [
  { what: "Sunset in Nagano", detail: "16:31–16:41 through December, 16:42 on 1 Jan, 17:11 on 31 Jan, 17:40 on 28 Feb. The park closes at 16:00 in winter; finish outdoor sights by about 16:00", source: ext(SUN_URL, "NAOJ (eco.mtk.nao.ac.jp)") },
  { what: "The park trail", detail: "35 min on an unpaved path with slopes and steps; rubber or snow boots in winter, simple crampons recommended; no wheelchairs or carts", source: <>{ext(PARK_ACCESS_URL, "jigokudani-yaenkoen.co.jp")}, {ext(PARK_CAUTION_URL, "caution page")}</> },
  { what: "Closures", detail: "The park may close without notice for weather or the monkeys' behaviour; the Snow Monkey Pass is not sold on those days and is not refunded if the monkeys stay away. The Shibu Onsen forest road to the Jigokudani car park is closed in winter", source: <>{ext(PARK_FEE_URL, "park hours")}, {ext(NAGADEN_TICKET_URL, "nagaden-net.co.jp")}</> },
  { what: "Express buses", detail: "Seats are limited — if a bus is full you wait for the next; road conditions can delay buses; the last bus leaves the park at 17:00", source: ext(EXPRESS_PDF_URL, "Nagaden Bus winter timetable") },
  { what: "Year-end and New Year", detail: "Matsumoto Castle closed 29–31 Dec, 10:00–15:30 on 1–3 Jan; the Shinano is all-reserved 25 Dec – 5 Jan; shinkansen busiest-season seats cost ¥400 more", source: <>{ext(CASTLE_URL, "matsumoto-castle.jp")}, {ext(SHINANO_TT_URL, "JR East timetable")}, {ext(EKI_PRICE_URL, "eki-net")}</> },
];

const faqItems = [
  {
    q: "Is 2 days enough for Nagano?",
    a: "Yes for the three big sights: the Jigokudani Snow Monkey Park and Zenko-ji on Day 1 (Tokyo to Nagano is 79–90 minutes on the Hokuriku Shinkansen), and Matsumoto Castle on Day 2, 51–56 minutes from Nagano on the Shinano. Add a third day for Hakuba, Nozawa Onsen or a slow onsen night in Yudanaka and Shibu.",
  },
  {
    q: "How do you get from Tokyo to the Snow Monkey Park in winter?",
    a: "Take the Hokuriku Shinkansen to Nagano (¥8,250 reserved, 79–90 minutes), then either the Nagaden express bus from the East Exit to the Snow Monkey Park stop (50 minutes, ¥3,000, 5 December 2026 to 5 April 2027) or the Nagaden train to Yudanaka (38 minutes, ¥1,760) and the local bus (15 minutes, ¥390). From the stop it is a 35-minute walk on a snowy trail; the park is open 9:00–16:00 in winter.",
  },
  {
    q: "Is the Snow Monkey Pass worth it?",
    a: "Yes, by a little, if you go by train. Nagaden's Snow Monkey Pass is ¥5,100 and covers the Nagaden line for the day, a Yudanaka–Snow Monkey Park bus return and park admission; the same trip costs ¥5,300 at normal fares. It is sold at Nagaden station ticket machines from 5 December 2026 to about mid-March 2027 and does not cover the express bus.",
  },
  {
    q: "Can you combine the Snow Monkeys and skiing in one trip?",
    a: "Yes. Stay in Nozawa Onsen: Nagaden's express bus leaves Nozawa Onsen at 9:48 and reaches the Snow Monkey Park stop at 10:50 (¥2,000), with a return at 14:15. A Nozawa Onsen one-day lift ticket is ¥7,800 in the main season (19 December 2026 to 28 March 2027).",
  },
  {
    q: "Does the JR EAST PASS pay for 2 days in Nagano?",
    a: "No. The JR EAST PASS is ¥35,000 for 5 days, while a Tokyo–Nagano return is ¥16,500 and adding a Nagano–Matsumoto return makes ¥22,300. The old JR EAST PASS (Nagano, Niigata area) has not been sold since 13 March 2026.",
  },
];

const TITLE = "2-Day Nagano Itinerary in Winter: Snow Monkeys & Matsumoto";
const DESCRIPTION =
  "2 days in Nagano in winter: Tokyo to Nagano in 80 min for ¥8,250, the Snow Monkey Park and Zenko-ji, then Matsumoto Castle or skiing. Fares and passes.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/jigokudani-snow-monkey-tour", title: "Jigokudani Snow Monkey Park: Tour or DIY" },
  { href: "/guides/attractions/nozawa-onsen-ski", title: "Nozawa Onsen Ski Trip" },
  { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "Nozawa Onsen Lift Ticket Prices 2026-27" },
  { href: "/guides/transport/tokyo-to-hakuba", title: "Tokyo to Hakuba" },
  { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours" },
  { href: "/guides/attractions/japan-winter-itinerary", title: "Japan Winter Itinerary" },
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
  { href: "/guides/transport/jr-east-pass", title: "JR East Pass 2026" },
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
                    {i === 0 && rows.length > 1 && head[0] === "Trip" ? <strong>{c}</strong> : c}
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

export default function Nagano2DayItineraryPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Nagano 2-Day Itinerary", item: URL },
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
          <span className={styles.breadCurrent}>Nagano 2-Day Itinerary</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            2-Day Nagano Itinerary in Winter: <br />Snow Monkeys, Zenko-ji &amp; Matsumoto Castle
          </h1>
          <p className={styles.heroSubtitle}>
            Two days out of Tokyo from December to March — the bathing monkeys and the temple on Day 1, a castle or a ski
            day on Day 2 — timed on the operators&apos; own winter timetables.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official fares & times, dated", "Snow Monkey Pass from 5 Dec"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Tokyo → Nagano</p>
                <p className={styles.verdictStatValue}>79–90 min, {SHINKANSEN}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Nagano → Snow Monkey Park</p>
                <p className={styles.verdictStatValue}>Bus 50 min, {EXPRESS_BUS}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Park admission</p>
                <p className={styles.verdictStatValue}>{ADMISSION}, web {WEB_TICKET}</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A <strong>2-day Nagano itinerary</strong> starts with the Hokuriku Shinkansen from Tokyo to Nagano,{" "}
              <strong>79–90 minutes and {SHINKANSEN} each way</strong> with a reserved seat (JR East). On{" "}
              <strong>Day 1</strong>, the Nagaden express bus runs from Nagano Station to the Snow Monkey Park stop in{" "}
              <strong>50 minutes for {EXPRESS_BUS}</strong> — or the Nagaden train to Yudanaka takes 38 minutes ({NAGADEN})
              and the local bus 15 minutes ({LOCAL_BUS}) — and Zenko-ji fills the afternoon back in Nagano. On{" "}
              <strong>Day 2</strong>, Matsumoto Castle is <strong>51–56 minutes away on the Shinano ({SHINANO})</strong>, or
              a night in Nozawa Onsen turns the trip into a ski day. Jigokudani Yaen-koen charges{" "}
              <strong>{ADMISSION} ({WEB_TICKET} by web ticket) from 1 December 2026</strong>, opens 9:00–16:00 in winter, and
              asks for snow boots and simple crampons on its 35-minute unpaved trail (operators&apos; sites, {TODAY}).
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Only seeing the monkeys? The <Link href="/guides/attractions/jigokudani-snow-monkey-tour">Jigokudani snow
              monkey tour</Link> guide compares a day tour with going alone. Going for the snow? See{" "}
              <Link href="/guides/attractions/nozawa-onsen-ski">Nozawa Onsen ski</Link> and{" "}
              <Link href="/guides/transport/tokyo-to-hakuba">Tokyo to Hakuba</Link>.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={snowMonkeysZenkojiSakeNaganoTour.url} {...btn} className={styles.verdictBtn}>
                Snow monkey day from Nagano →
              </KlookLink>
              <KlookLink href={jigokudaniStayAreas[3].url} {...btn} className={styles.verdictBtn}>
                Nagano Station hotels →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="Book before you go"
          heading="What Should You Book for 2 Days in Nagano?"
          intro="The snow monkey day tours, a bed in Nagano or Yudanaka, the ski day, the train and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={nagano2DayTripPrep}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day by day</span>
          <h2 className={styles.sectionTitle}>What Does a 2-Day Nagano Itinerary Look Like?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Day 1 is the same on both routes: the monkeys in the morning, when the park is open and the express buses leave
            Nagano every 20–30 minutes until 13:30, and Zenko-ji before its inner hall closes at 16:00. The night is at Nagano Station.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(day1)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-01 — shinkansen price on {ext(EKI_PRICE_URL, "JR East eki-net (Hokuriku, regular season)")}{" "}
            and times on {ext(JRE_MEDIA_URL, "JR East's Tokyo–Nagano guide")}; express bus times and fare on{" "}
            {ext(EXPRESS_URL, "nagadenbus.co.jp")} ({ext(EXPRESS_PDF_URL, "winter timetable PDF")}, 5 Dec 2026 – 5 Apr
            2027); park fees and hours on {ext(PARK_FEE_URL, "jigokudani-yaenkoen.co.jp/guide/")}, the walk on{" "}
            {ext(PARK_ACCESS_URL, "its access page")}; Zenko-ji on {ext(ZENKOJI_URL, "zenkoji.jp/en/guide/")} and{" "}
            {ext(ZENKOJI_ACCESS_URL, "its access page")}. Times of day are a planning guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jigokudaniZenkojiSukiyakiTour.url} {...btn} className={styles.pickCta}>
              Park + Zenko-ji day tour →
            </KlookLink>
            <KlookLink href={shinkansenTokyoNagano.url} {...btn} className={styles.pickCta}>
              Tokyo → Nagano tickets →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Route A, Day 2: Matsumoto Castle</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The castle day: a morning Shinano from Nagano, the black keep before the midday crowd, and home either back
            through Nagano or on the Azusa from Matsumoto to Shinjuku.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(day2Castle)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-01 — Shinano times on {ext(SHINANO_TT_URL, "JR East's December timetable")}; the{" "}
            {SHINANO} is the ¥1,170 fare for 61–70 km ({ext(JRE_FARE_URL, "JR East fare table")}) plus the ¥1,730 reserved
            limited express charge ({ext(SHINANO_CHARGE_URL, "JR East, 26 Mar 2026")}); castle prices and hours on{" "}
            {ext(CASTLE_URL, "matsumoto-castle.jp/eng/info")}, the walk and the Azusa time on{" "}
            {ext(CASTLE_ACCESS_URL, "its access page")}.
          </p>

          <h3 className={styles.sectionTitle} style={h3}>Route B: a ski night in Nozawa Onsen, the monkeys next morning</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For skiers: the shinkansen to Iiyama, an afternoon on the slopes, and Nagaden&apos;s once-a-day express bus
            from Nozawa Onsen to the Snow Monkey Park on Day 2, then Nagano and Zenko-ji on the way home.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(routeSki)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-01 — Tokyo–Iiyama ¥8,690 on {ext(EKI_PRICE_URL, "eki-net")}; the 1 hr 45 min and the
            ¥600 Nozawa Onsen Liner on {ext(NOZAWA_ACCESS_URL, "en.nozawaski.com")}; the lift price on{" "}
            {ext(NOZAWA_LIFT_URL, "nozawaski.com/winter/lift_price/")}; the Nozawa–Snow Monkey Park bus on{" "}
            {ext(NOZAWA_SMP_URL, "nagadenbus.co.jp/express/winter/nozawa/")}. Every lift ticket is on our{" "}
            <Link href="/guides/attractions/nozawa-onsen-lift-ticket">Nozawa Onsen lift ticket</Link> page.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nozawaOnsenLiftTicket.url} {...btn} className={styles.pickCta}>
              Nozawa lift ticket →
            </KlookLink>
            <KlookLink href={nozawaOnsenSkiRental.url} {...btn} className={styles.pickCta}>
              Nozawa ski rental →
            </KlookLink>
            <KlookLink href={nozawaHotelsUrl} {...btn} className={styles.pickCta}>
              Nozawa Onsen hotels →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do You Get From Tokyo to the Snow Monkey Park in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            By Hokuriku Shinkansen to Nagano ({SHINKANSEN}, 79–90 minutes), then one of two Nagaden connections and a
            35-minute walk. The express bus is one seat from Nagano Station; the train and local bus are cheaper with the
            Snow Monkey Pass.
          </p>
          <SimpleTable
            head={["Nagano → the park", "Time", "One way", "Winter notes"]}
            rows={[
              ["Express bus (best for a 2-day trip)", "50 min to the Snow Monkey Park stop", EXPRESS_BUS, "Every 20–30 min from 8:00 to 13:30; seats limited; 5 Dec 2026 – 5 Apr 2027"],
              ["Nagaden limited express + local bus", "38 min + 15 min, plus the change at Yudanaka", `${NAGADEN} + ${LOCAL_BUS}`, `Covered by the Snow Monkey Pass (${SNOW_MONKEY_PASS} with admission)`],
              ["Then on foot", "About 35 min", "—", "Unpaved, snowy; snow boots and simple crampons"],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-01 — {ext(EXPRESS_PDF_URL, "Nagaden Bus winter timetable")};{" "}
            {ext(NAGADEN_FARE_URL, "Nagaden fare table")} (Nagano–Yudanaka ¥1,660) plus the ¥100 limited express charge
            ({ext(NAGADEN_TICKET_URL, "nagaden-net.co.jp/info/ticket")}); the {LOCAL_BUS} bus on{" "}
            {ext(LOCAL_FARE_URL, "Nagaden Bus's fare table")}; times on {ext(PARK_ACCESS_URL, "the park's access page")}.
          </p>
          <Stay22Map place="nagano" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Passes</span>
          <h2 className={styles.sectionTitle}>Is the Snow Monkey Pass Worth It?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes, if you go by train: Nagaden&apos;s Snow Monkey Pass is {SNOW_MONKEY_PASS} against ¥5,300 at normal
            fares, and it adds a day of unlimited Nagaden rides. It is sold from 5 December 2026 to about mid-March 2027 at
            Nagaden station ticket machines only, and it does not cover the express bus. No JR pass pays on two days.
          </p>
          <SimpleTable
            head={["Trip", "Normal fares", "With a pass", "Verdict"]}
            rows={passRows.map((r) => [r.trip, r.normal, r.pass, r.verdict])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-01 — Snow Monkey Pass on {ext(NAGADEN_TICKET_URL, "nagaden-net.co.jp/info/ticket")}{" "}
            (adult {SNOW_MONKEY_PASS}, child ¥2,550, day of purchase only, no refund if the monkeys do not come); fares as in
            the tables above; JR EAST PASS {EAST_PASS} for 5 days on {ext(EAST_PASS_URL, "jreast.co.jp")} (re-read
            30 Nov 2026), whose coverage and the end of the area passes are in our{" "}
            <Link href="/guides/transport/jr-east-pass">JR East Pass</Link> guide. The old 5-day Nagano, Niigata area
            pass was ¥27,000; its replacement, the{" "}
            <Link href="/guides/transport/jr-east-pass">JR East Pass for Nagano and Niigata</Link>, is ¥35,000 and also
            covers Tohoku.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrEastPass.url} {...btn} className={styles.pickCta}>
              JR EAST PASS →
            </KlookLink>
            <KlookLink href={shinkansenTokyoNagano.url} {...btn} className={styles.pickCta}>
              Tokyo → Nagano shinkansen →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="Book with the train or the pass" cards={nagano2DaySameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Skiing</span>
          <h2 className={styles.sectionTitle}>Can You Combine the Snow Monkeys and Skiing in One Trip?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes — from Nozawa Onsen, Nagaden&apos;s express bus leaves at 9:48 and reaches the Snow Monkey Park stop at
            10:50 for ¥2,000, and comes back at 14:15. A Nozawa Onsen one-day lift ticket is ¥7,800 from 19 December 2026 to
            28 March 2027.
          </p>
          <SimpleTable
            head={["Ski base", "To the Snow Monkey Park", "Lift ticket", "Fits in 2 days?"]}
            rows={[
              ["Nozawa Onsen (Route B)", "Express bus 9:48 → 10:50, ¥2,000; back 14:15 → 15:15", "¥7,800 a day", "Yes — ski Day 1, monkeys Day 2"],
              ["Hakuba", "Via Nagano: Alpico bus to Nagano, then the park", "See our Hakuba pages", "Tight — a third day helps"],
              ["Day tour from Nozawa (Klook)", "Afternoon tour with the snow monkeys and Shibu Onsen", "—", "Yes — no bus timing"],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-01 — {ext(NOZAWA_SMP_URL, "Nagaden Bus, Nozawa Onsen–Snow Monkey Park")};{" "}
            {ext(NOZAWA_LIFT_URL, "Nozawa Onsen Ski Resort lift prices")}. For Hakuba, the bus from Nagano and its fares
            are in <Link href="/guides/transport/tokyo-to-hakuba">Tokyo to Hakuba</Link>, and the packages in{" "}
            <Link href="/guides/attractions/hakuba-ski-tours">Hakuba ski tours</Link>; for the village to sleep in, see{" "}
            <Link href="/guides/attractions/where-to-stay-in-hakuba">where to stay in Hakuba</Link>; the week-long version is the{" "}
            <Link href="/guides/attractions/japan-ski-trip-itinerary">Japan ski trip itinerary</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nozawaSnowMonkeyShibuOnsenTour.url} {...btn} className={styles.pickCta}>
              Snow monkeys from Nozawa →
            </KlookLink>
            <KlookLink href={nozawaSnowMonkeyZenkojiTour.url} {...btn} className={styles.pickCta}>
              Monkeys + Zenko-ji from Nozawa →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>What Should You Know About Nagano in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The short day and the trail are the limits: the sun sets in Nagano at about 16:30 in December, the park closes
            at 16:00, and the last 35 minutes to the monkeys are on foot in snow.
          </p>
          <SimpleTable
            head={["Winter check", "What the official source says", "Source"]}
            rows={winterRows.map((r) => [r.what, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-01. Sunset times are for Nagano from the National Astronomical Observatory of Japan
            (December 2026 to February 2027 tables). Neither JR East nor Nagaden publishes a list of the lines most often
            suspended; check their operation information on the morning of travel.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Length</span>
          <h2 className={styles.sectionTitle}>Is 2 Days Enough for Nagano?</h2>
          <p className={styles.bodyText}>
            Yes for the snow monkeys, Zenko-ji and Matsumoto Castle — each is under an hour from Nagano Station. A third
            day adds an onsen night in Yudanaka or Shibu (the park opens at 9:00 and the bus from Yudanaka takes 15
            minutes) or a full ski day. With Nagano as one stop of a longer winter route, see the{" "}
            <Link href="/guides/attractions/japan-winter-itinerary">Japan winter itinerary</Link>; for the hotels at the
            park&apos;s foot, the <Link href="/guides/attractions/jigokudani-snow-monkey-tour">snow monkey guide</Link>{" "}
            lists Kanbayashi, Shibu and Yudanaka. Continuing west instead of returning to Tokyo? The{" "}
            <Link href="/guides/attractions/hokuriku-winter-itinerary">Hokuriku winter itinerary</Link> goes on from
            Nagano to Kanazawa, Shirakawa-go, Kyoto and Osaka in 5 days.
          </p>
        </section>

        <BookingEsimCard lead="Express bus seats, the park's web ticket and its monkey-sighting updates all work on your phone — get mobile data before the shinkansen leaves Tokyo." />

        <KlookTourPicks
          heading="Snow Monkey Day Tours"
          intro="A coach day from Tokyo, a guided day from Nagano Station and the Zenko-ji pairing. Klook prices and running dates change by date, so open a listing for your day."
          tours={[snowMonkeySukiyakiTourTokyo, snowMonkeysZenkojiSakeNaganoTour, jigokudaniZenkojiSukiyakiTour, nozawaSnowMonkeyZenkojiTour]}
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
            <h2 className={styles.ctaBannerTitle}>Two winter days: the monkeys, the temple, and a castle or the slopes</h2>
            <p className={styles.ctaBannerDesc}>
              Book the Nagano bed and the shinkansen seat first; the Snow Monkey Pass is bought at the station on the day.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={jigokudaniStayAreas[3].url} {...btn} className={styles.ctaBannerBtn}>
                Nagano Station hotels →
              </KlookLink>
              <KlookLink href={jigokudaniStayAreas[2].url} {...btn} className={styles.ctaBannerBtn}>
                Yudanaka ryokan →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
