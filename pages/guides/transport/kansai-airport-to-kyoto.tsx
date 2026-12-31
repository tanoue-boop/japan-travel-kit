import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  jrHarukaUrl,
  jrKansaiAreaPass3276,
  kansaiAirportKyotoSameDayCards,
  kansaiAirportKyotoTripPrep,
  kansaiAirportLimousineBus,
  kyotoPrivateKixTransfer,
  kyotoStayAreas,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import JwPocketWifiLine from "../../../components/JwPocketWifiLine";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Kansai Airport to Kyoto, added 23 Nov 2026 (task-jtk-20261123-02).
 *
 * How it differs from its neighbours: haruka-vs-nankai-rapit compares the two airport
 * trains, osaka-airport-transfer is KIX/Itami into Osaka; this page is every way from
 * Kansai Airport to Kyoto, and what to do after the last train.
 *
 * Read on 23 Nov 2026:
 *   westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/  HARUKA One-way
 *     Ticket Kansai-airport → Kyoto ¥2,700 adult, ¥1,350 child (price notice for tickets
 *     sold on or after 1 Nov 2026; the Kyoto figure is the one shown).
 *   westjr.co.jp/global/en/timetable/pdf/haruka_timetable.pdf  last HARUKA 22:16 from
 *     Kansai-airport, Kyoto 23:32.
 *   kansai-airport.or.jp/en/explorekansai/osaka/21536  first HARUKA 6:31 weekdays, 6:40
 *     weekends and holidays; last 22:16, Kyoto 23:32; every 30–40 min 9:00–20:00,
 *     hourly outside; 1 hr 15 min to Kyoto.
 *   kansai-airport.or.jp/en/access/from-airport/train  HARUKA about 75 min to Kyoto.
 *   kate.co.jp/en/timetable/detail/KY  limousine bus Kansai Airport T1 → Kyoto Sta.
 *     Hachijo Exit: 1 hr 25–30 min; ¥2,800 / child ¥1,400; return ¥5,100 (14 days);
 *     first 6:45, last 23:20 from T1 (arr. 0:45); T2 stops first, about 15 min earlier;
 *     reservations only towards the airport.
 *   kansai-airport.or.jp/en/access/from-airport/taxi  Yasaka shared shuttle ¥4,300 per
 *     person, book by 12:00 two days before; MK flat-rate taxi from ¥23,800 per car to
 *     Kyoto Station Hachijo Exit plus tolls, reservation required; metered taxi to JR
 *     Kyoto Sta. about 100 min, ¥43,150 with tolls; +20% 22:00–5:00.
 *   westjr.co.jp/global/en/pdf/press_20230726.pdf  ICOCA & HARUKA sales ended
 *     30 Sep 2023.
 * Kansai Area Pass 1-day ¥2,700 is the figure on kansai-area-pass (westjr.co.jp,
 * 20 Nov 2026). No Klook price appears on the page.
 *
 * Re-cut 1 Dec 2026 (task-jtk-20261201-R05): title and H1 lead with "Kansai Airport
 * to Kyoto", one comparison table with the verdict row first, question H2s, FAQ cut
 * to 5. Every official page above re-read on 1 Dec 2026 with the same figures, plus:
 *   kate.co.jp/en/timetable/detail/KY  48 departures a day from Terminal 1 (6:45 to
 *     23:20); round trip ¥5,100 within 14 days.
 *   kansai-airport.or.jp/en/access/from-airport/bus  Kyoto bus stop No. 8 outside
 *     Terminal 1 1F, No. 2 at Terminal 2; tickets from the windows and machines by the
 *     stops.
 *   westjr.co.jp/global/en/ticket/westqr/kansaiarea/  Kansai Area Pass 1-day ¥2,700.
 *   HARUKA timetable PDF  weekend first 6:40 matches Kansai Airport's page; the weekday
 *     first train reads 6:30 in the PDF and 6:31 on the airport page, so the page says
 *     "about 6:30".
 * MK's shared airport shuttle has no fare on an official page reachable on 1 Dec (the
 * airport's taxi page lists only MK's flat-rate taxi), so MK appears as the taxi.
 */

const CHECKED = "2026-12-01";
const CHECKED_LONG = checkedLabel("2026-12-01");

const ROUTE = "/guides/transport/kansai-airport-to-kyoto";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const HARUKA_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const HARUKA_TT_URL = "https://www.westjr.co.jp/global/en/timetable/pdf/haruka_timetable.pdf";
const KIX_HARUKA_URL = "https://www.kansai-airport.or.jp/en/explorekansai/osaka/21536";
const KIX_TRAIN_URL = "https://www.kansai-airport.or.jp/en/access/from-airport/train";
const BUS_URL = "https://www.kate.co.jp/en/timetable/detail/KY";
const KIX_TAXI_URL = "https://www.kansai-airport.or.jp/en/access/from-airport/taxi";
const KIX_BUS_URL = "https://www.kansai-airport.or.jp/en/access/from-airport/bus";
const ICOCA_PRESS_URL = "https://www.westjr.co.jp/global/en/pdf/press_20230726.pdf";
const PASS_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";

const K = ({ href, children }: { href: string; children: ReactNode }) => (
  <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener">{children}</KlookLink>
);
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type ModeRow = { mode: ReactNode; fare: string; time: string; service: string; bags: string; book: string };

const modeRows: ModeRow[] = [
  {
    mode: <strong>Verdict: HARUKA — fastest and cheapest; bus after 22:16 or with heavy bags</strong>,
    fare: "¥2,700 (bus ¥2,800)",
    time: "About 75 min (bus 1 hr 25–30 min)",
    service: "Last HARUKA 22:16, last bus 23:20",
    bags: "Bus if you cannot lift your cases",
    book: "HARUKA ticket before you fly; bus on the day",
  },
  {
    mode: "JR HARUKA limited express",
    fare: "¥2,700 HARUKA One-way Ticket (child ¥1,350)",
    time: "About 75 min, to Kyoto Station",
    service: "From about 6:30 weekdays, 6:40 weekends; last 22:16 (Kyoto 23:32). Every 30–40 min 9:00–20:00, hourly outside",
    bags: "Racks in the car; you carry them to and from the platform",
    book: "Visitor ticket sold outside Japan only; non-reserved cars need no seat booking",
  },
  {
    mode: "Airport limousine bus",
    fare: "¥2,800 (child ¥1,400); ¥5,100 return within 14 days",
    time: "About 1 hr 25–30 min, to Kyoto Station Hachijo Exit",
    service: "48 a day from Terminal 1: first 6:45, last 23:20 (Kyoto 0:45)",
    bags: "In the hold; every passenger seated",
    book: "No — buy at the stop; reservations only towards the airport",
  },
  {
    mode: "Yasaka shared shuttle",
    fare: "¥4,300 per person",
    time: "Door to door; depends on the other drop-offs",
    service: "By booking",
    bags: "To your hotel's door",
    book: "Yes — by 12:00 two days before",
  },
  {
    mode: "MK flat-rate taxi",
    fare: "From ¥23,800 per car to Kyoto Station Hachijo Exit, plus tolls",
    time: "Door to door",
    service: "By booking; vans for groups",
    bags: "To your door; pick the car size for the cases",
    book: "Yes — advance reservation",
  },
  {
    mode: "Metered taxi",
    fare: "About ¥43,150 with tolls to JR Kyoto Station; +20% 22:00–5:00",
    time: "About 100 min",
    service: "Taxi rank, any hour",
    bags: "To your door",
    book: "No",
  },
];

type PickRow = { you: string; pick: string; why: string };

const pickRows: PickRow[] = [
  { you: "Hotel near Kyoto Station, landing before 22:00", pick: "HARUKA", why: "The fastest, about 75 minutes, ¥100 under the bus" },
  { you: "Two big cases each, or a wheelchair or pushchair", pick: "Limousine bus", why: "Cases go in the hold and you stay seated to Kyoto Station" },
  { you: "Landing 22:00–23:00", pick: "Limousine bus", why: "Last bus 23:20 from Terminal 1; the last HARUKA leaves at 22:16" },
  { you: "Hotel in Gion or Arashiyama, travelling alone or as two", pick: "Yasaka shared shuttle", why: "¥4,300 each to the hotel door, without a second leg from the station" },
  { you: "Three or four people with luggage", pick: "MK flat-rate or a private car", why: "Priced per car — from ¥23,800 plus tolls — and door to door" },
  { you: "Landing after the last bus", pick: "Taxi, or a night near the airport", why: "About ¥43,150 to Kyoto before the 20% night surcharge" },
];

const faqItems = [
  {
    q: "What is the cheapest way from Kansai Airport to Kyoto?",
    a: `The JR HARUKA on the HARUKA One-way Ticket, ¥2,700 to Kyoto Station (child ¥1,350), which is also the fastest at about 75 minutes. The limousine bus is ¥2,800, and the JR Kansai Area Pass 1-day is also ¥2,700 and covers the HARUKA's non-reserved seats plus JR for the rest of that day. Checked ${CHECKED_LONG}.`,
  },
  {
    q: "Is the bus or HARUKA better from Kansai Airport to Kyoto?",
    a: "The HARUKA if you can lift your bags: about 75 minutes for ¥2,700. The limousine bus if you cannot, or if you land after 22:00: about 1 hour 25 to 30 minutes for ¥2,800 to Kyoto Station's Hachijo Exit, with cases in the hold and buses until 23:20 from Terminal 1.",
  },
  {
    q: "Where do you catch the limousine bus to Kyoto at Kansai Airport?",
    a: "At bus stop No. 8 outside the 1st floor of Terminal 1, or stop No. 2 outside Terminal 2. Buy the ¥2,800 ticket at the ticket windows or machines next to the stops; no reservation is taken from the airport. The bus calls at Terminal 2 first, about 15 minutes before the Terminal 1 times.",
  },
  {
    q: "What time is the last train from Kansai Airport to Kyoto?",
    a: `The last HARUKA leaves Kansai-airport at 22:16 and reaches Kyoto at 23:32. After it, the last limousine bus leaves Terminal 1 at 23:20 and reaches Kyoto Station at 0:45; after that it is a taxi — about ¥43,150 with tolls, plus 20% between 22:00 and 5:00 — or a night by the airport. Checked ${CHECKED_LONG}.`,
  },
  {
    q: "Is the ICOCA & HARUKA still sold?",
    a: "No. JR West stopped selling ICOCA & HARUKA on 30 September 2023. Its replacement for visitors is the HARUKA One-way Ticket, ¥2,700 to Kyoto, sold to Temporary Visitor passport holders and not inside Japan. Buy an ICOCA card separately at Kansai-airport Station if you want one for Kyoto's buses and subway.",
  },
];

const TITLE = "Kansai Airport to Kyoto (2026): HARUKA vs Bus, Fares & Time";
const H1 = "Kansai Airport to Kyoto: HARUKA, Limousine Bus or Shuttle?";
const DESCRIPTION =
  "Kansai Airport to Kyoto: HARUKA 75 min for ¥2,700 (fastest, cheapest), limousine bus 85–90 min for ¥2,800 until 23:20, Yasaka shuttle ¥4,300 to your door.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA vs Nankai Rapi:t 2026: Fares, Time & Which to Take" },
  { href: "/guides/transport/osaka-airport-transfer", title: "Osaka Airport Transfer 2026: KIX to Namba, Umeda & Kyoto" },
  { href: "/guides/transport/kyoto-transportation", title: "Kyoto Bus & Subway Fares 2026: Bus ¥230, Subway ¥220–¥360" },
  { href: "/guides/attractions/where-to-stay-in-kyoto", title: "Where to Stay in Kyoto" },
  { href: "/guides/transport/japan-luggage-delivery", title: "Japan Luggage Delivery" },
  { href: "/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass" },
  { href: "/guides/attractions/kyoto-3-day-itinerary", title: "Kyoto 3 Day Itinerary" },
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

export default function KansaiAirportToKyotoPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Kansai Airport to Kyoto", item: URL },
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
          <span className={styles.breadCurrent}>Kansai Airport to Kyoto</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Every way from Kansai Airport to Kyoto — the HARUKA, the limousine bus, the shared shuttle and a car —
            in one table with fares, times, last departures and whether to book.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Fares from JR West, the bus operator and Kansai Airport", "No Klook prices — check per date"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Fastest</p>
                <p className={styles.verdictStatValue}>HARUKA, ~75 min, ¥2,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Heavy luggage</p>
                <p className={styles.verdictStatValue}>Bus, ~1 hr 25 min, ¥2,800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Last departure</p>
                <p className={styles.verdictStatValue}>Bus 23:20 (train 22:16)</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              From <strong>Kansai Airport to Kyoto</strong>, the <strong>JR HARUKA</strong> is both the fastest and
              the cheapest direct ride: about <strong>75 minutes</strong> to Kyoto Station for <strong>¥2,700</strong>{" "}
              on JR West&apos;s HARUKA One-way Ticket, from about 6:30 to the last train at <strong>22:16</strong>. The{" "}
              <strong>airport limousine bus</strong> takes about <strong>1 hour 25–30 minutes</strong> for{" "}
              <strong>¥2,800</strong>, with 48 departures a day from Terminal 1 until <strong>23:20</strong> and your
              cases in the hold. To a hotel door, Yasaka&apos;s shared shuttle is <strong>¥4,300</strong> per person
              and MK&apos;s flat-rate taxi from ¥23,800 per car plus tolls. The old ICOCA &amp; HARUKA set has not been
              sold since September 2023. JR West, Kansai Airport and Kansai Airport Transportation, last checked{" "}
              {CHECKED}.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Going to Osaka instead? See the{" "}
              <Link href="/guides/transport/osaka-airport-transfer">Osaka airport transfer</Link> guide, where{" "}
              <Link href="/guides/transport/osaka-airport-transfer#by-destination">KIX to Osaka</Link> is set out by
              destination (Namba, Umeda, Shin-Osaka, USJ) and by train, bus or car; the two airport trains head to head
              are in{" "}
              <Link href="/guides/transport/haruka-vs-nankai-rapit">HARUKA vs Nankai Rapi:t fares and times</Link>. For a
              group, the <Link href="/guides/transport/osaka-airport-transfer#taxi-worth-it">Kansai Airport transfer</Link> table prices four HARUKA tickets
              (¥10,800) against MK&apos;s flat-rate car to Kyoto Station (from ¥23,800 plus tolls).
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                HARUKA ticket →
              </KlookLink>
              <KlookLink href={kansaiAirportLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Limousine bus →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* P01 (12 Dec 2026): 5% / 6.5% same-day cards directly under the main CTA, before the first H2. */}
        <KlookSameDayCards heading="Book With Your Kansai Airport to Kyoto Ride" cards={kansaiAirportKyotoSameDayCards} />

        {/* P01 (13 Dec 2026): arrival block (eSIM + airport transfer) before the first heading. */}
        <ArrivalQuickBlock simbye />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Every option</span>
          <h2 className={styles.sectionTitle}>How Do You Get from Kansai Airport to Kyoto?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            By the HARUKA in about 75 minutes for ¥2,700 with no change, or by the limousine bus in about 1 hour 25–30
            minutes for ¥2,800. The bus runs an hour later; the shuttle and the cars go to your door. One row per way of
            getting there, adult one-way fares.
          </p>
          <SimpleTable
            head={["Option", "Adult fare", "Time", "First–last / frequency", "Luggage", "Book ahead?"]}
            rows={modeRows.map((r) => [r.mode, r.fare, r.time, r.service, r.bags, r.book])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED}. {ext(HARUKA_URL, "HARUKA One-way Ticket (westjr.co.jp)")};{" "}
            {ext(HARUKA_TT_URL, "HARUKA timetable (JR West)")}; {ext(KIX_HARUKA_URL, "Kansai Airport's HARUKA page")} and{" "}
            {ext(KIX_TRAIN_URL, "train times")}; {ext(BUS_URL, "Kansai Airport Transportation, Kyoto route")};{" "}
            {ext(KIX_BUS_URL, "Kansai Airport bus stops")};{" "}
            {ext(KIX_TAXI_URL, "Kansai Airport taxi, shuttle and flat-rate fares")}. Times are planning figures; the bus
            runs longer in traffic, and Terminal 2 buses leave about 15 minutes before the Terminal 1 times.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              HARUKA ticket on Klook →
            </KlookLink>
            <KlookLink href={kansaiAirportLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Limousine bus on Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Same day"
          heading="What Should You Book for the Same Day in Kyoto?"
          intro="The rest of the arrival day: a room by Kyoto Station, a first Kyoto tour, data, and the bags for the flight home. Klook prices change by date, so open a listing for the figure on yours."
          items={kansaiAirportKyotoTripPrep.filter((item) => item.url !== kyotoStayAreas[0].url)}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Cheapest</span>
          <h2 className={styles.sectionTitle}>What Is the Cheapest Way from Kansai Airport to Kyoto?</h2>
          <p className={styles.bodyText}>
            The HARUKA One-way Ticket at ¥2,700 is the cheapest direct ride, ¥100 under the ¥2,800 limousine bus. The{" "}
            <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> 1-day costs the same ¥2,700
            and covers the HARUKA&apos;s non-reserved seats, so it is level on the airport leg and ahead the moment you
            ride JR again that day — to Fushimi Inari, Arashiyama or Nara. If you also fly home from Kansai Airport,
            the bus return ticket is ¥5,100 within 14 days against ¥5,600 for two singles. On a same-day KIX–Kyoto
            round trip the HARUKA singles come to ¥5,400 against ¥2,700 on the 1-day{" "}
            <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link>; flying home the next day,
            the 2-day pass (¥4,700) is ¥700 under two singles. Starting five days that go on to Okayama, Kinosaki Onsen
            or Amanohashidate? The{" "}
            <Link href="/guides/transport/kansai-wide-area-pass">Kansai Wide Area Pass</Link> (¥12,000) includes the
            HARUKA&apos;s reserved seats, so the airport ride is day 1 of the pass. Pass price{" "}
            {ext(PASS_URL, "westjr.co.jp")}, {CHECKED_LONG}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              HARUKA One-way Ticket →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai Area Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Train or bus</span>
          <h2 className={styles.sectionTitle}>Is the Bus or HARUKA Better from Kansai Airport to Kyoto?</h2>
          <p className={styles.bodyText}>
            The HARUKA if you can lift your bags onto a rack: it is about 75 minutes against the bus&apos;s 1 hour 25 to
            30, it costs ¥100 less, and it does not sit in traffic. The bus if you have more than you can carry through
            Kyoto Station: the driver loads the cases into the hold, every passenger has a seat, and it stops at the
            Hachijo Exit, the shinkansen side of the station. The bus also wins after 22:16, when the last HARUKA has
            gone. Neither needs a reservation from the airport — the bus is first come, first served, and the
            HARUKA&apos;s non-reserved cars take the One-way Ticket. On the{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link> — still sold as the WEST QR
            version since the paper pass ended on 30 September 2026 — two HARUKA reserved seats are included, booked
            online from 30 days before boarding.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              HARUKA ticket →
            </KlookLink>
            <KlookLink href={kansaiAirportLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Limousine bus ticket →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Bus stop</span>
          <h2 className={styles.sectionTitle}>Where Do You Catch the Limousine Bus to Kyoto at KIX?</h2>
          <p className={styles.bodyText}>
            At <strong>bus stop No. 8</strong> outside the 1st floor of Terminal 1, or <strong>stop No. 2</strong>{" "}
            outside Terminal 2. Tickets (¥2,800, child ¥1,400) are sold at the ticket windows by the bus and taxi stops
            outside Terminal 1, in front of each limousine bus stop at Terminal 2, and from the machines beside them;
            no reservation is taken from the airport, so you buy and board. The Kyoto bus calls at Terminal 2 first and
            reaches Terminal 1 about 15 minutes later, so a Terminal 2 arrival boards earlier than the Terminal 1
            times in the table. It ends at Kyoto Station&apos;s Hachijo Exit, the shinkansen side of the station.
            Stops from {ext(KIX_BUS_URL, "Kansai Airport's bus page")} and times from{" "}
            {ext(BUS_URL, "Kansai Airport Transportation")}, last checked {CHECKED}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kansaiAirportLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Limousine bus ticket →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Late arrivals</span>
          <h2 className={styles.sectionTitle}>What Time Is the Last Train from Kansai Airport to Kyoto?</h2>
          <p className={styles.bodyText}>
            The last HARUKA leaves Kansai-airport at <strong>22:16</strong> and reaches Kyoto at 23:32. The last
            limousine bus to Kyoto leaves Terminal 1 an hour later, at <strong>23:20</strong>, and reaches Kyoto
            Station at 0:45. Immigration, baggage and customs commonly take an hour after landing, so a flight due after
            about 22:00 should plan on the bus, and one due after about 22:30 on a car or a night by the airport. A
            metered taxi to JR Kyoto Station is about ¥43,150 with tolls, and Kansai Airport adds 20% to the fare
            between 22:00 and 5:00. A car booked ahead is priced per vehicle instead: MK&apos;s flat-rate taxi is from
            ¥23,800 to Kyoto Station plus tolls, and a{" "}
            <K href={kyotoPrivateKixTransfer.url}>private Kyoto transfer on Klook</K> asks for the booking a day ahead.
            The first HARUKA the next morning is at about 6:30 on weekdays and 6:40 at weekends. If you are thinking
            of the old ICOCA &amp; HARUKA discount, JR West stopped selling it on 30 September 2023
            ({ext(ICOCA_PRESS_URL, "JR West news release")}); the HARUKA One-way Ticket replaced it and is sold
            outside Japan only, so buy it before you fly. The{" "}
            {/* R02 (31 Dec 2026): link to the ICOCA section of the IC card guide. */}
            <Link href="/guides/transport/ic-cards-japan#icoca" style={{ color: "var(--accent)", fontWeight: 600 }}>
              ICOCA card
            </Link>{" "}
            for Kyoto&apos;s buses and subway is ¥2,000 at the Kansai-airport Station ticket office, ¥500 of it a
            refundable deposit (checked 31 December 2026).
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>Which one fits your arrival?</h3>
          <SimpleTable head={["If you…", "Take", "Why"]} rows={pickRows.map((r) => [r.you, r.pick, r.why])} />
          <p className={styles.bodyText} style={note}>
            Times and fares as in the table above, checked {CHECKED}. The one-hour allowance for arrival formalities is
            planning advice, not an airport figure.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoPrivateKixTransfer.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Private transfer to Kyoto →
            </KlookLink>
            <KlookLink href={kansaiAirportLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Limousine bus →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Door to door</span>
          <h2 className={styles.sectionTitle}>Is a Shared Shuttle or a Private Transfer Better to a Kyoto Hotel?</h2>
          <p className={styles.bodyText}>
            Shared for one or two people, private for three or more. Yasaka&apos;s shared shuttle charges ¥4,300 per
            person to a hotel or home in Kyoto City, and Kansai Airport&apos;s page asks for the booking by 12:00 two days
            before; the ride takes as long as the other passengers&apos; drop-offs. A private car is priced per vehicle —
            MK&apos;s flat-rate taxi from ¥23,800 to Kyoto Station plus tolls, with vans for groups and English-speaking
            drivers on request. Split four ways that is about ¥6,000 a head before tolls against ¥4,300 on the shuttle,
            for a car that waits for nobody else. Both beat the train when your hotel is in Gion, Higashiyama or Arashiyama rather than
            by Kyoto Station, because there is no second leg with the cases. If you do take the train, the hotel areas
            and the bus routes on from the station are in{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto">where to stay in Kyoto</Link> and{" "}
            <Link href="/guides/transport/kyoto-transportation">how to get around Kyoto</Link>; sending the cases ahead
            instead is covered in <Link href="/guides/transport/japan-luggage-delivery">Japan luggage delivery</Link>.
            Landing in the afternoon with a Gion hotel? A{" "}
            <Link href="/guides/attractions/gion-night-walking-tour">Gion night walking tour</Link> is a first
            evening that needs no planning.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoPrivateKixTransfer.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Private Kyoto transfer →
            </KlookLink>
          </div>
        </section>

        <KlookStayAreas
          heading="Where Should You Stay in Kyoto After Flying into Kansai?"
          intro="The HARUKA and the airport bus both end at Kyoto Station, which makes it the easy first night. Availability and price change by date, so each area links to Klook's hotel search."
          areas={kyotoStayAreas}
          mapPlace="kyotoStation"
        />

        <BookingEsimCard lead="Platform numbers, the bus stand and your hotel map — get mobile data before you land at Kansai." />
        <p className={styles.bodyText} style={{ fontSize: "0.86rem", margin: "-1rem 0 2rem" }}>
          One plan covers Kansai Airport, Osaka and Kyoto; what KIX sells on arrival and which plan is cheapest are in
          our{" "}
          <Link href="/guides/esim/japan-esim-osaka" style={{ color: "var(--accent)", fontWeight: 600 }}>
            eSIM for Osaka
          </Link>{" "}
          guide. A family or group sharing one connection can instead collect a rented router at Kansai Airport
          Terminal 1; the rates and counters for{" "}
          <Link href="/guides/esim/best-pocket-wifi-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
            pocket WiFi in Japan
          </Link>{" "}
          are compared company by company.
        </p>
        <JwPocketWifiLine placement="r05-jw-line-kix-kyoto" />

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
            <h2 className={styles.ctaBannerTitle}>Kansai Airport to Kyoto in one ride</h2>
            <p className={styles.ctaBannerDesc}>
              Buy the HARUKA ticket before you fly, or take the bus with heavy bags — and book the first night by Kyoto Station.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                HARUKA ticket →
              </KlookLink>
              <KlookLink href={kyotoStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Kyoto Station hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
