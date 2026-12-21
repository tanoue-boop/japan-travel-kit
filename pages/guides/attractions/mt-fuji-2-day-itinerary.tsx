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
import {
  fujiDayTour,
  fujikawaguchikoHotels,
  fujiPhotographyDayTour,
  kawaguchikoAsafuji,
  kawaguchikoMifujien,
  mtFuji2DayCards,
  mtFuji2DayTripPrep,
  mtFujiPass,
  tokyoMtFujiHighwayBus,
} from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import HotelStayBlock from "../../../components/HotelStayBlock";

/**
 * Mt Fuji 2-day itinerary, added 6 Dec 2026 (task-jtk-20261206-01).
 *
 * How it differs from its neighbours — this page is the one-night route at the lakes:
 *  - kawaguchiko-day-trip-from-tokyo and mt-fuji-day-trip-tokyo are the same area in one day
 *  - kawaguchiko-ryokan-mt-fuji-view is the choice of inn, room by room
 *  - mt-fuji-day-tour-from-tokyo compares the coach tours
 *  - mt-fuji-panoramic-ropeway-tickets is the ropeway ticket on its own
 *
 * Every figure below was read on the operator's own site on 6 Dec 2026:
 *  - highway bus Busta Shinjuku → Kawaguchiko Sta. approx. 1h45, ¥2,200 (¥2,000 online), child
 *    half, sales from one month ahead; timetable JSON: 06:45 → 08:30, 07:15 → 09:00, last
 *    departure back 20:15: bus.fujikyu.co.jp/en/highway/fujisan/shinjuku-kawaguchiko/
 *  - Fuji Excursion: Shinjuku → Kawaguchiko fastest 1h53, ¥4,200 (¥2,580 + ¥1,620); Shinjuku →
 *    Shimoyoshida ¥4,010; weekday down 7:30/8:30/9:30/10:30 → Kawaguchiko 9:28/10:26/11:28/12:24;
 *    up No. 36 Kawaguchiko 14:58, Fujisan 15:06, Shimoyoshida 15:12 → Shinjuku 16:59 (16:58
 *    weekends); seats on sale one month ahead from 10:00: fujikyu-railway.jp/fujikaiyuu/
 *  - Red / Green / Blue sightseeing buses: 1-day ¥1,500 / ¥750, 2-day ¥2,000 / ¥1,000, single
 *    ride from ¥180, no reservation, IC cards accepted; Red Line from Kawaguchiko Sta. every
 *    15 min 9:00–17:45, ropeway entrance +11 min, Kawaguchiko Shizen Seikatsukan (Oishi Park)
 *    +27 min, last from Oishi Park 18:27: bus.fujikyu.co.jp/en/fujitour/kawaguchiko/
 *  - Fujikko-go: 11 a day from Kawaguchiko Sta. (06:50–17:15); Fujisan Sta. 10:53 → Oshino Hakkai
 *    11:14; Oshino Hakkai 13:37 → Fujisan Sta. 14:04: bus.fujikyu.co.jp/en/fujitour/fujikko/
 *  - Kawaguchiko Sta. ⇄ Gotemba Premium Outlets bus ¥2,300 (¥2,200 online), reserved; Gotemba
 *    Sta. → Kawaguchiko approx. 55 min: bus.fujikyu.co.jp/en/highway/gotemba/; outlet hours
 *    Dec–Feb 10:00–19:00, closed 25 Feb 2027, direct bus to Shinjuku: premiumoutlets.co.jp
 *  - ropeway closed 7–17 Dec 2026 for annual inspection (11 days); round trip ¥1,200 / ¥600 from
 *    1 Nov 2026; snow or ice can delay opening or close it all day: mtfujiropeway.jp
 *  - Chureito Pagoda: 398 steps, 24 hours, approx. 25 min on foot from Shimoyoshida, December
 *    illumination 16:00–21:50: en.fujiyoshida.net/spot/index.php?p=12
 *  - Oshino Hakkai: ponds 24 hours; Sokonashi-ike in the Hannoki Bayashi museum, 9:00–17:00,
 *    ¥300 adult / ¥150 child: vill.oshino.lg.jp/page/1631.html
 *  - Fuji Subaru Line: December 9:00–16:00 (down by 17:00), January–February the same; closes
 *    for rain, wind, ice or snow, no toll refund: subaruline.jp/e/ and its eigyoinfo page
 *  - Yoshida Trail above the Fifth Station closed for winter from 1 Nov 2026: pref.yamanashi.jp
 *  - Kawaguchiko winter fireworks: Sat/Sun 23 Jan – 21 Feb 2027 and 23 Feb, 11 nights,
 *    20:00–20:20, Oike Park; lodging tax ¥200 per person per night from 1 Apr 2027:
 *    fujisan.ne.jp/news/6173/ and /news/6759/ (Fujikawaguchiko town tourism association)
 *  - JMA 1991–2020 normals for Kawaguchiko (station 47640): sunshine, cloud cover, precipitation
 *  - NAOJ sunrise/sunset for Kofu, Dec 2026 – Feb 2027
 *  - JNTO Lake Kawaguchi page: "Winter is the best time to see Mt. Fuji clearly."
 */
const CHECKED_ISO = "2026-12-06";
const CHECKED = checkedLabel(CHECKED_ISO);
const ROUTE = "/guides/attractions/mt-fuji-2-day-itinerary";

const BUS_URL = "https://bus.fujikyu.co.jp/en/highway/fujisan/shinjuku-kawaguchiko/";
const TRAIN_URL = "https://www.fujikyu-railway.jp/fujikaiyuu/";
const SIGHTSEEING_BUS_URL = "https://bus.fujikyu.co.jp/en/fujitour/kawaguchiko/";
const FUJIKKO_URL = "https://bus.fujikyu.co.jp/en/fujitour/fujikko/";
const GOTEMBA_BUS_URL = "https://bus.fujikyu.co.jp/en/highway/gotemba/";
const OUTLETS_URL = "https://www.premiumoutlets.co.jp/en/gotemba/";
const ROPEWAY_URL = "https://www.mtfujiropeway.jp/";
const CHUREITO_URL = "https://en.fujiyoshida.net/spot/index.php?p=12";
const OSHINO_URL = "https://www.vill.oshino.lg.jp/page/1631.html";
const SUBARU_URL = "https://tollgate.securesite.jp/wp/road/subaruline/eigyoinfo/";
const SUBARU_TOP_URL = "http://subaruline.jp/e/";
const TRAIL_URL = "https://www.pref.yamanashi.jp/ysd-kensetsu/doroiji/fujisan_heisa2010-10-1.html";
const FIREWORKS_URL = "https://fujisan.ne.jp/news/6173/";
const LODGING_TAX_URL = "https://fujisan.ne.jp/news/6759/";
const JMA_URL = "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=49&block_no=47640";
const NAOJ_URL = "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s2012.html";
const JNTO_URL = "https://www.japan.travel/en/spot/1329/";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

function K({ href, children }: { href: string; children: ReactNode }) {
  return (
    <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener">
      {children}
    </KlookLink>
  );
}

// (1) Day 1. Row 1 is the answer. Columns: time, where, getting there, book ahead, Klook.
const day1Rows: ReactNode[][] = [
  [
    "Day 1 in one line",
    "Bus from Shinjuku, the ropeway, Oishi Park at sunset, a night by the lake",
    "Red Line sightseeing bus, every 15 min",
    "Bus seat, the inn",
    "Hotel 6.5%, bus 5%",
  ],
  [
    "07:15 → 09:00",
    "Highway bus, Busta Shinjuku → Kawaguchiko Station (the 06:45 arrives 08:30)",
    "Approx. 1 hr 45 min; ¥2,200, or ¥2,000 paid online",
    "Yes: reserved seat, on sale one month ahead",
    <K key="b" href={tokyoMtFujiHighwayBus.url}>Tokyo – Mt. Fuji highway bus</K>,
  ],
  [
    "09:15",
    "Buy the 2-day sightseeing bus pass at the station counter (opens 6:30); leave bags at your inn if it holds them",
    "Pass ¥2,000 adult / ¥1,000 child for two days",
    "No",
    "—",
  ],
  [
    "09:30 → 09:41",
    "Mt. Fuji Panoramic Ropeway, up Mt. Tenjo (closed 7–17 Dec 2026)",
    "Red Line to the boat / ropeway entrance, 11 min; ropeway ¥1,200 return",
    "No: tickets at the lower station",
    <Link key="r" href="/guides/attractions/mt-fuji-panoramic-ropeway-tickets" style={linkStyle}>Mt. Fuji Panoramic Ropeway: price & hours</Link>,
  ],
  [
    "12:00",
    "Lunch by the lake, then the north shore",
    "Red Line onward to Oishi Park, 16 min from the ropeway stop",
    "No",
    "—",
  ],
  [
    "14:00–16:30",
    "Oishi Park: the lakeside view of Mt Fuji; sunset 16:33–16:55 in December and January",
    "Get off at Kawaguchiko Shizen Seikatsukan; last Red Line back 18:27",
    "No",
    "—",
  ],
  [
    "Evening",
    "Check in, onsen and dinner. On winter-fireworks nights (weekends, 23 Jan – 21 Feb 2027, and 23 Feb), 20:00–20:20 over Oike Park",
    "Red Line or the inn's shuttle from Kawaguchiko Station",
    "Yes: the room — weekend nights go first",
    <K key="h" href={fujikawaguchikoHotels.url}>Fujikawaguchiko hotels</K>,
  ],
];

// (2) Day 2.
const day2Rows: ReactNode[][] = [
  [
    "Day 2 in one line",
    "Sunrise at the lake, the Chureito Pagoda, Oshino Hakkai, the Fuji Excursion home",
    "Fujikyu train, then the Fujikko-go bus",
    "Train seat home",
    "Tour 6.5%, pass 5%",
  ],
  [
    "06:36–06:55",
    "Sunrise (December–January): Mt Fuji from your room or the lakeshore",
    "On foot",
    "No",
    "—",
  ],
  [
    "08:30",
    "Check out; Fujikyu Railway from Kawaguchiko a few stops to Shimoyoshida",
    "Local train, no reservation",
    "No",
    "—",
  ],
  [
    "09:00–10:30",
    "Chureito Pagoda in Arakurayama Sengen Park: 398 steps to the deck, free, open 24 hours",
    "About 25 min on foot from Shimoyoshida Station",
    "No",
    <K key="t" href={fujiPhotographyDayTour.url}>Or the viewpoints tour</K>,
  ],
  [
    "10:53 → 11:14",
    "Oshino Hakkai, the eight spring-fed ponds",
    "Fujikko-go bus from Fujisan (Mt. Fuji) Station, one stop up the line",
    "No",
    "—",
  ],
  [
    "11:14–13:37",
    "Ponds free, 24 hours; Sokonashi-ike ¥300 (9:00–17:00); lunch in the village",
    "Fujikko-go back at 13:37 → Fujisan Station 14:04",
    "No",
    "—",
  ],
  [
    "15:06 → 16:59",
    "Fuji Excursion 36, Fujisan 15:06 / Shimoyoshida 15:12 → Shinjuku (16:58 at weekends)",
    "¥4,010 from Shimoyoshida; ¥4,200 from Kawaguchiko (14:58)",
    "Yes: every seat reserved, on sale one month ahead from 10:00",
    "—",
  ],
  [
    "Instead: outlets",
    "Gotemba Premium Outlets, 10:00–19:00 December–February (closed 25 Feb 2027), with a direct bus to Shinjuku",
    "Fujikyu bus from Kawaguchiko Station, ¥2,300 (¥2,200 online)",
    "Yes: reserved seat",
    "—",
  ],
  [
    "Instead: rides",
    "Fuji-Q Highland, one stop before Kawaguchiko on the train and the Fujikko-go",
    "Same bus and train as above",
    "Ride pass",
    <Link key="q" href="/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>Fuji-Q tickets</Link>,
  ],
];

// (3) Tokyo ⇄ Kawaguchiko.
const routeRows: ReactNode[][] = [
  ["Answer: bus out, train back", "Bus ¥2,000–¥2,200 out, Fuji Excursion ¥4,010–¥4,200 back", "The bus is cheaper and more frequent; the train skips the road on the way home"],
  ["Highway bus, Busta Shinjuku → Kawaguchiko Station", "Approx. 1 hr 45 min; ¥2,200 adult, ¥2,000 online, child half", "First 06:45; last back from Kawaguchiko 20:15; reserved seats"],
  ["Fuji Excursion, Shinjuku → Kawaguchiko", "1 hr 53 min at fastest; ¥4,200 (fare ¥2,580 + limited express ¥1,620)", "Four a day each way on weekdays, plus a seasonal one; all seats reserved"],
  ["Fuji Excursion, Shinjuku → Shimoyoshida (for the pagoda)", "¥4,010 (fare ¥2,390 + limited express ¥1,620)", "Every Fuji Excursion stops at Shimoyoshida"],
  ["Winter extra trains", "No. 93/94 weekdays 22 Oct – 29 Dec and 12 Jan – 26 Feb; No. 81/78 weekends and holidays 24 Oct – 28 Feb", "93/94 do not run 4–8 January"],
];

// (4) When Mt Fuji is clearest — JMA normals for Kawaguchiko, 1991–2020.
const clearRows: ReactNode[][] = [
  ["Answer: December to February", "190.7–212.3 hours of sun a month, cloud cover 3.9–4.6 out of 10", "The sunniest, least cloudy months of the year"],
  ["January", "212.3 h sun · cloud 3.9 · 60.9 mm rain", "Sunrise 6:55, sunset 16:43–17:08 (Kofu)"],
  ["February", "190.7 h · cloud 4.6 · 55.4 mm", "Sunrise 6:46–6:18, sunset 17:13–17:39"],
  ["December", "199.9 h · cloud 4.0 · 49.8 mm", "Sunrise 6:36–6:54, sunset 16:33–16:40"],
  ["November", "165.8 h · cloud 5.1 · 76.0 mm", "Autumn leaves; more cloud than winter"],
  ["March–May", "181.0–185.7 h · cloud 6.1–7.4", "Cherry blossom and moss phlox season"],
  ["June–October", "122.5–165.2 h · cloud 6.5–8.5 · up to 264.7 mm (September)", "The cloudiest, wettest months"],
];

// (5) Winter: what is open and what is not.
const winterRows: ReactNode[][] = [
  ["Answer", "The Fifth Station road opens 9:00–16:00 in winter when the weather allows; the summit trail is closed", "Treat the Fifth Station as a bonus, not the plan"],
  ["Fuji Subaru Line (toll road to the Fifth Station)", "December–February 9:00–16:00, down by 17:00; closes for rain, wind, ice or snow, with no toll refund", "Yamanashi Road Public Corporation"],
  ["Yoshida Trail above the Fifth Station", "Closed for winter from 1 November 2026", "Yamanashi Prefecture"],
  ["Mt. Fuji Panoramic Ropeway", "Closed 7–17 December 2026 for inspection; snow or ice can delay opening or close it for the day; stops in strong wind", "mtfujiropeway.jp"],
  ["Red Line sightseeing bus", "Every 15 minutes, Kawaguchiko Station 9:00–17:45; special timetables over New Year", "Fujikyu Bus"],
  ["Highway bus", "Snow, ice or traffic can delay arrival, with no refund for a late arrival", "Fujikyu Bus"],
  ["Winter fireworks", "Weekends 23 Jan – 21 Feb 2027 and 23 Feb, 20:00–20:20, Oike Park; traffic restrictions on the night", "Fujikawaguchiko town tourism association"],
  ["Lodging tax", "¥200 per person per night in Fujikawaguchiko from 1 April 2027", "Fujikawaguchiko town tourism association"],
];

const faqItems = [
  {
    q: "Is 2 days enough for Mt Fuji?",
    a: `Yes, for the Kawaguchiko side. Day 1 fits the Mt. Fuji Panoramic Ropeway and Oishi Park after the 1 hour 45 minute bus from Shinjuku, and Day 2 the Chureito Pagoda and Oshino Hakkai before the Fuji Excursion home at about 15:00. Two days also gives you two mornings at the mountain, which matters because it is often in cloud. Checked ${CHECKED}.`,
  },
  {
    q: "Where to stay near Mt Fuji?",
    a: "Kawaguchiko, on the north shore of Lake Kawaguchi. The highway bus and the Fuji Excursion both end at Kawaguchiko Station, the Red Line sightseeing bus starts there, and lakeside inns face Mt Fuji across the water. Check that the room type, not just the hotel, has the view. From 1 April 2027 Fujikawaguchiko adds a lodging tax of ¥200 per person per night.",
  },
  {
    q: "How to get from Tokyo to Kawaguchiko?",
    a: `By highway bus from Busta Shinjuku, approximately 1 hour 45 minutes and ¥2,200 (¥2,000 paid online), or by the Fuji Excursion train from Shinjuku, 1 hour 53 minutes at fastest and ¥4,200. Both are reserved-seat only and go on sale one month ahead. Buses run from 06:45, and the last one back leaves at 20:15. Checked ${CHECKED}.`,
  },
  {
    q: "When can you see Mt Fuji most clearly?",
    a: `In winter. Japan Meteorological Agency normals for Kawaguchiko (1991–2020) give December to February 190.7–212.3 hours of sunshine a month and the lowest cloud cover of the year, 3.9–4.6 out of 10, against 8.5 in June. JNTO also names winter as the best time to see Mt Fuji clearly. The JMA figures are monthly, so no source gives an hourly visibility rate; sunrise is about 6:36–6:55 from December to January.`,
  },
  {
    q: "Can you visit Mt Fuji 5th Station in winter?",
    a: `Sometimes, by road only. The Fuji Subaru Line is open 9:00–16:00 from December to February but closes for snow, ice, wind or rain, with no toll refund, and the trail above the Fifth Station has been closed since 1 November 2026. Plan the two days around the lakes and treat the Fifth Station as a bonus. Checked ${CHECKED}.`,
  },
];

const TITLE = "Mt Fuji 2-Day Itinerary 2026: Kawaguchiko & Lake View Ryokan";
const DESCRIPTION =
  "Mt Fuji 2-day itinerary from Tokyo: the ¥2,200 Shinjuku bus to Kawaguchiko, a lake view ryokan night, Chureito Pagoda and the Fuji Five Lakes in winter.";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? (r === 0 ? { fontWeight: 700 } : undefined) : { fontSize: "0.88rem", fontWeight: r === 0 ? 700 : undefined }}
                  >
                    {cell}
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

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function MtFuji2DayItineraryPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`https://www.japan-travel-kit.com${ROUTE}`} />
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
                { "@type": "ListItem", position: 4, name: "Mt Fuji 2-Day Itinerary", item: `https://www.japan-travel-kit.com${ROUTE}` },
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
          <span className={styles.breadCurrent}>Mt Fuji 2-Day Itinerary</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Mt Fuji 2-Day Itinerary (2026): <br />Kawaguchiko, Lake View Ryokan &amp; Fuji Five Lakes
          </h1>
          <p className={styles.heroSubtitle}>
            One night at Lake Kawaguchi from Tokyo, timed from the operators&apos; own timetables: what to see on each
            day, what to book, where to sleep, and what winter changes.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official bus and train times", "Winter closures 2026–27"].map((t) => (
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

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            The highway bus from Busta Shinjuku to Kawaguchiko Station takes <strong>about 1 hour 45 minutes for
            ¥2,200</strong> (¥2,000 paid online), and the Fuji Excursion train from Shinjuku takes{" "}
            <strong>1 hour 53 minutes for ¥4,200</strong>. A <strong>Mt Fuji 2-day itinerary</strong> spends{" "}
            <strong>Day 1</strong> at Kawaguchiko — the{" "}
            <Link href="/guides/attractions/mt-fuji-panoramic-ropeway-tickets" style={linkStyle}>Mt. Fuji Panoramic Ropeway</Link>{" "}
            (¥1,200 return; last ride up 16:20 in winter), Oishi Park at
            sunset and a night at a lakeside inn — and <strong>Day 2</strong> at the Chureito Pagoda (398 steps,
            free) and Oshino Hakkai, then Gotemba Premium Outlets or Fuji-Q Highland, with the 15:12 Fuji Excursion
            from Shimoyoshida back to Shinjuku at 16:59. Fares and times checked on Fujikyu Bus and Fujikyu
            Railway on {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            This page is the one-night route. If one day is all you have, the{" "}
            <Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>
              Tokyo to Kawaguchiko day trip
            </Link>{" "}
            and the{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" style={linkStyle}>
              Mt. Fuji day trip from Tokyo
            </Link>{" "}
            fit the same area into a single day; the inn itself is compared room by room in{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" style={linkStyle}>
              Kawaguchiko ryokan with a Mt Fuji view
            </Link>
            .
          </p>
        </section>

        <KlookSameDayCards
          heading="Book the two days: the night, the bus seat, a guided Day 2 and data"
          cards={mtFuji2DayCards}
          footnote={
            <>
              Coach tours with the Fifth Station are compared in our{" "}
              <Link href="/guides/attractions/mt-fuji-day-tour-from-tokyo">Mt. Fuji day tour from Tokyo</Link> guide.
            </>
          }
        />

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Shinjuku → Kawaguchiko, bus</p>
                <p className={styles.verdictStatValue}>~1 hr 45 min, ¥2,200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Fuji Excursion train</p>
                <p className={styles.verdictStatValue}>1 hr 53 min, ¥4,200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Sightseeing bus, 2 days</p>
                <p className={styles.verdictStatValue}>¥2,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Clearest months (JMA)</p>
                <p className={styles.verdictStatValue}>December–February</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              Book the lakeside room first, then the bus out and the train back. Ride the ropeway on Day 1 and keep
              the pagoda for the Day 2 morning, so a cloudy afternoon still leaves you a second try.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={fujikawaguchikoHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                Check Kawaguchiko hotels on Klook →
              </KlookLink>
              <KlookLink href={tokyoMtFujiHighwayBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                Tokyo – Mt. Fuji bus seat →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* (1) Day 1 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 1</span>
          <h2 className={styles.sectionTitle}>What Do You Do on Day 1 of a Mt Fuji 2-Day Itinerary?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Take the morning bus to Kawaguchiko, ride the ropeway up Mt. Tenjo, and end the day at Oishi Park on the
            north shore before checking in by the lake. The Red Line sightseeing bus links all three every 15
            minutes, with no reservation.
          </p>
          <Table head={["Time (weekday)", "Where", "Getting there", "Book ahead?", "Klook"]} rows={day1Rows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={BUS_URL}>Fujikyu Bus, Shinjuku–Kawaguchiko</Source>,{" "}
            <Source href={SIGHTSEEING_BUS_URL}>Fujikyu Bus, Kawaguchiko sightseeing buses (timetable and passes)</Source>,{" "}
            <Source href={ROPEWAY_URL}>Mt. Fuji Panoramic Ropeway</Source>,{" "}
            <Source href={FIREWORKS_URL}>Fujikawaguchiko tourism, winter fireworks</Source>,{" "}
            <Source href={NAOJ_URL}>NAOJ sunset for Kofu</Source>. Clock times are an example built on the published
            timetables; the Red Line runs a special timetable over New Year.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoMtFujiHighwayBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Book the Shinjuku–Kawaguchiko bus →
            </KlookLink>
            <KlookLink href={fujikawaguchikoHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              The night: Fujikawaguchiko hotels →
            </KlookLink>
          </div>
        </section>

        {/* (2) Day 2 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 2</span>
          <h2 className={styles.sectionTitle}>What Do You Do on Day 2?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Catch the sunrise at the lake, take the train to the Chureito Pagoda, the Fujikko-go bus to Oshino
            Hakkai, and the 15:06 Fuji Excursion from Fujisan Station back to Shinjuku at 16:59. Gotemba Premium
            Outlets or Fuji-Q Highland can replace Oshino Hakkai.
          </p>
          <Table head={["Time (weekday)", "Where", "Getting there", "Book ahead?", "Klook"]} rows={day2Rows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={TRAIN_URL}>Fujikyu Railway, Fuji Excursion fares and timetable</Source>,{" "}
            <Source href={CHUREITO_URL}>Fujiyoshida tourism, Chureito Pagoda</Source>,{" "}
            <Source href={FUJIKKO_URL}>Fujikyu Bus, Fujikko-go timetable</Source>,{" "}
            <Source href={OSHINO_URL}>Oshino Village, Oshino Hakkai hours</Source>,{" "}
            <Source href={GOTEMBA_BUS_URL}>Fujikyu Bus, Kawaguchiko–Gotemba Premium Outlets</Source>,{" "}
            <Source href={OUTLETS_URL}>Gotemba Premium Outlets</Source>. Fuji Excursion times are from the timetable
            in force since 14 March 2026.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={fujiPhotographyDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Day 2 as a guided tour →
            </KlookLink>
            <KlookLink href={mtFujiPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Mt. Fuji Pass for both days →
            </KlookLink>
          </div>
        </section>

        {/* Is 2 days enough */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>How long</span>
          <h2 className={styles.sectionTitle}>Is 2 Days Enough for Mt Fuji?</h2>
          <p className={styles.bodyText}>
            Yes, for the Kawaguchiko side of the mountain. Two days hold the ropeway, Oishi Park, the Chureito
            Pagoda and Oshino Hakkai at a walking pace, where a day trip holds two or three of them. The bigger gain
            is two mornings: Mt Fuji is often in cloud, and a night at the lake gives you a second chance at it.
          </p>
          <p className={styles.bodyText}>
            If Fuji is one stop on a week in Japan, our{" "}
            <Link href="/guides/attractions/tokyo-7-day-itinerary" style={linkStyle}>
              Tokyo 7 day itinerary
            </Link>{" "}
            shows where a Kawaguchiko day fits. The other overnight from Shinjuku is the{" "}
            <Link href="/guides/attractions/hakone-2-day-itinerary" style={linkStyle}>
              Hakone 2 day itinerary
            </Link>
            , on the far side of the mountain.
          </p>
        </section>

        {/* (3) Getting there */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How to Get From Tokyo to Kawaguchiko?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            By highway bus from Busta Shinjuku, about 1 hour 45 minutes and ¥2,200, or by the Fuji Excursion train,
            1 hour 53 minutes and ¥4,200. On a two-day trip, the bus out and the train back works well: the
            train stops at Shimoyoshida, below the pagoda, and stays off the road on the way home.
          </p>
          <Table head={["Route", "Time and fare (adult)", "Worth knowing"]} rows={routeRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={BUS_URL}>Fujikyu Bus</Source>,{" "}
            <Source href={TRAIN_URL}>Fujikyu Railway</Source>. The Fujikyu Railway is a private line: a Japan Rail
            Pass stops at Otsuki, while the{" "}
            <Link href="/guides/transport/tokyo-wide-pass" style={linkStyle}>
              JR Tokyo Wide Pass
            </Link>{" "}
            covers the Fuji Excursion through to Kawaguchiko.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoMtFujiHighwayBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Tokyo – Mt. Fuji highway bus on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Where to stay */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The night</span>
          <h2 className={styles.sectionTitle}>Where to Stay Near Mt Fuji?</h2>
          <p className={styles.bodyText}>
            At Kawaguchiko, on the north shore of Lake Kawaguchi. Both the bus and the Fuji Excursion end at
            Kawaguchiko Station, the Red Line starts there, and the lakeside inns look across the water at the
            mountain. A Fuji view is usually a room type rather than a hotel feature, so check the room you book.
            From 1 April 2027, Fujikawaguchiko charges a lodging tax of ¥200 per person per night, paid at the inn.
          </p>
          <p className={styles.bodyText}>
            Two inns from our{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" style={linkStyle}>
              Kawaguchiko ryokan with a Mt Fuji view
            </Link>{" "}
            guide: {kawaguchikoAsafuji.title}, a 13-room hot spring inn whose own site says every room faces the
            mountain and the lake, and {kawaguchikoMifujien.title}, which lists a Fuji and lake view for every room
            type. That guide compares 11 inns on the view, the bath and the station shuttle: 5 face Mt Fuji from
            every room, two with dinner and breakfast pay from ¥28,600, and Mifujien&apos;s lakeside bath takes
            day visitors for ¥1,200.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={fujikawaguchikoHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Compare Kawaguchiko hotels for your dates →
            </KlookLink>
            <KlookLink href={kawaguchikoAsafuji.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              {kawaguchikoAsafuji.title} →
            </KlookLink>
            <KlookLink href={kawaguchikoMifujien.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              {kawaguchikoMifujien.title} →
            </KlookLink>
          </div>
        </section>

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="kawaguchiko" />

        {/* (4) When is Fuji clearest */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Visibility</span>
          <h2 className={styles.sectionTitle}>When Can You See Mt Fuji Most Clearly?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            From December to February. The Japan Meteorological Agency&apos;s 1991–2020 normals for Kawaguchiko give
            those months 190.7–212.3 hours of sunshine and cloud cover of 3.9–4.6 out of 10, the clearest of the
            year, against 8.5 in June. JMA publishes monthly figures, not an hourly visibility rate, so the table
            adds sunrise and sunset rather than a &ldquo;best hour&rdquo;.
          </p>
          <Table head={["Month", "Kawaguchiko normals (JMA)", "Daylight / note"]} rows={clearRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={JMA_URL}>JMA normals, Kawaguchiko (1991–2020; cloud cover is a
            1991–2003 reference value)</Source>, <Source href={NAOJ_URL}>NAOJ sunrise and sunset, Kofu</Source>,{" "}
            <Source href={JNTO_URL}>JNTO, Lake Kawaguchi</Source> (&ldquo;Winter is the best time to see Mt. Fuji
            clearly&rdquo;). Kofu is the nearest city in the NAOJ tables; the lake is a few minutes different.
          </p>
        </section>

        {/* (5) Winter */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>Can You Visit Mt Fuji 5th Station in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Sometimes, by road only: the Fuji Subaru Line opens 9:00–16:00 from December to February but closes for
            snow, ice, wind or rain, and the trail above the Fifth Station has been closed since 1 November 2026.
            Build the two days around the lakes, which stay open all winter.
          </p>
          <Table head={["", "Winter 2026–27", "Source"]} rows={winterRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} — <Source href={SUBARU_URL}>Fuji Subaru Line hours</Source>,{" "}
            <Source href={SUBARU_TOP_URL}>Fuji Subaru Line notices</Source>,{" "}
            <Source href={TRAIL_URL}>Yamanashi Prefecture, Yoshida Trail winter closure</Source>,{" "}
            <Source href={ROPEWAY_URL}>Mt. Fuji Panoramic Ropeway</Source>,{" "}
            <Source href={SIGHTSEEING_BUS_URL}>Fujikyu Bus</Source>,{" "}
            <Source href={FIREWORKS_URL}>winter fireworks</Source>,{" "}
            <Source href={LODGING_TAX_URL}>lodging tax</Source>. For snow rather than views, Fujiten on the north
            slope is covered in our{" "}
            <Link href="/guides/attractions/fujiten-lift-ticket" style={linkStyle}>
              Fujiten lift ticket
            </Link>{" "}
            guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={fujiDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Fifth Station coach tour on Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Book on the same trip"
          heading="What Should You Book Before a Night at Kawaguchiko?"
          intro="The room, the coach tour that tries for the Fifth Station, the pass for both days, and data. Klook prices change by date, so open a listing for the figure on your days."
          items={mtFuji2DayTripPrep}
        />

        <BookingEsimCard lead="The ropeway can stop for wind without notice — check its site and the Red Line timetable on your phone before you leave the inn." />

        <KlookTourPicks
          heading="Bookings for the Two Days"
          intro="The night, the bus seat, the pass, and the guided versions of Day 2 and of the Fifth Station. Open a listing for the current price on your dates."
          tours={[fujikawaguchikoHotels, tokyoMtFujiHighwayBus, mtFujiPass, fujiPhotographyDayTour, fujiDayTour]}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Staying a third day? Compare Fujikyu&apos;s <Link href="/guides/transport/mt-fuji-pass" style={linkStyle}>Mt. Fuji Pass</Link> with
            Odakyu&apos;s <Link href="/guides/transport/fuji-hakone-pass" style={linkStyle}>Fuji Hakone Pass</Link>, which adds Hakone from Shinjuku.
          </p>
        </section>
        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Mt Fuji 2-Day Itinerary FAQ</h2>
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

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              ["/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", "Kawaguchiko Ryokan with Mt Fuji View 2026: 6 Inns, ¥28,600+"],
              ["/guides/attractions/kawaguchiko-day-trip-from-tokyo", "Tokyo to Kawaguchiko Day Trip 2026: Bus, Train or Tour?"],
              ["/guides/attractions/mt-fuji-panoramic-ropeway-tickets", "Mt. Fuji Panoramic Ropeway 2026: Price, Hours & Closures"],
              ["/guides/attractions/fuji-q-highland-tickets", "Fuji-Q Highland Tickets 2026: Free Pass, Toku-Q Pack & Price"],
              ["/guides/attractions/mt-fuji-day-trip-tokyo", "Mt. Fuji Day Trip From Tokyo (2026): Doing It Yourself"],
              ["/guides/attractions/mt-fuji-day-tour-from-tokyo", "Mt. Fuji Day Tour From Tokyo (2026): Which Tour, and What You Actually See"],
              ["/guides/attractions/tokyo-7-day-itinerary", "Tokyo 7 Day Itinerary (2026): Day Trips, Passes & Bookings"],
              ["/guides/attractions/hakone-2-day-itinerary", "Hakone 2 Day Itinerary (2026): Loop, Ryokan Night & Museums"],
            ].map(([href, title]) => (
              <Link key={href} href={href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 18l6-13 5 8 3-4 4 9z" />
                    <line x1="2" y1="21" x2="22" y2="21" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Book the night, then the seats</h2>
            <p className={styles.ctaBannerDesc}>
              The lakeside room is the part of a Mt Fuji 2-day itinerary that fills up; the bus out and the Fuji
              Excursion home both go on sale one month ahead.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={fujikawaguchikoHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View Kawaguchiko hotels →
              </KlookLink>
              <KlookLink href={tokyoMtFujiHighwayBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Fuji highway bus →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
