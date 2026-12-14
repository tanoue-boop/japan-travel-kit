import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import { naritaHanedaLimousineBus, tokyoHotelAirportLuggageDelivery, tokyoPrivateAirportTransfer } from "../../../lib/klook-links";
import { naritaHanedaSameDayCards, naritaHanedaTripPrep } from "../../../lib/klook-links-p1204";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import JwPocketWifiLine from "../../../components/JwPocketWifiLine";

/**
 * Narita to Haneda transfer, added 4 Dec 2026 (task-jtk-20261204-02).
 *
 * The airport-to-airport leg only. Split from tokyo-airport-transfer (each airport into the
 * city), tokyo-airport-limousine-bus (every limousine route and fare) and skyliner-vs-nex
 * (Narita into Tokyo by rail) by "connecting between the two airports".
 *
 * Read on 4 Dec 2026 (node fetch):
 *   limousinebus.co.jp/en/line/detail/Narita-Haneda/ — adult ¥3,600, child ¥1,800; to Narita
 *     book on the Limousine Bus Reservations Web or buy on the day; from Narita buy a
 *     time-designated boarding pass on the day (counter or machine) or online; cash, cards
 *     and IC cards at the counter.
 *   limousinebus.co.jp/en/timetable/detail/Narita-Haneda/ (timetable for 4 Dec) — 30 buses,
 *     Narita T3 6:50 → last T1 20:35; Narita T1 → Haneda T2 65–85 min (85 before 9:30,
 *     70 most of the day, 65 in the evening); to Haneda T3 80–100 min. Largest gap 60 min.
 *     "Reservations up to 5 mins before".
 *   limousinebus.co.jp/en/timetable/detail/Haneda-Narita/ — 28 buses, Haneda T3 6:40 →
 *     20:20; Haneda T3 → Narita T1 75–95 min.
 *   keisei.co.jp/keisei/tetudou/skyliner/us/directions/haneda.php — Narita Airport T2·3 →
 *     Haneda Airport Domestic Terminal 89 min, ¥1,800 one-way adult (¥1,787 by IC card),
 *     Access Express, no transfer time included.
 *   haneda-tokyo-access.com/en/haneda-airport/haneda-narita.html (Keikyu) — through trains
 *     without a change exist but "there are a limited number"; Haneda is in Ota-ku.
 *   tokyo-haneda.com/en/access/narita/index.html (Haneda terminal company) — train 90–115
 *     min, ¥1,760–¥3,080 (IC ¥1,746–¥3,066); airport bus from the International Terminal
 *     65–85 min, ¥3,600.
 *   narita-airport.jp/en/access/taxi/ — fixed-fare taxis by Tokyo zone, no reservation
 *     needed; Zone D (incl. Ota-ku) ¥31,500 via Keiyo Road / ¥32,500 via Bayshore Freeway,
 *     tolls extra, 22:00–5:00 surcharge.
 *   narita-airport.jp/en/airportguide/connect/ — for Haneda it only points to a route
 *     search; neither airport publishes a minimum connection time between the two.
 * Carried: limousine bus baggage (two pieces up to 30 kg, 50 × 60 × 120 cm) from
 * tokyo-airport-limousine-bus and the Klook 167353 listing; Yamato Airport TA-Q-BIN two-day
 * hand-in rule from japan-luggage-delivery. No Klook price.
 */

const CHECKED = checkedLabel("2026-12-04");

const ROUTE = "/guides/transport/narita-to-haneda-transfer";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const LIMO_LINE_URL = "https://www.limousinebus.co.jp/en/line/detail/Narita-Haneda/";
const LIMO_TT_URL = "https://www.limousinebus.co.jp/en/timetable/detail/Narita-Haneda/";
const LIMO_TT_BACK_URL = "https://www.limousinebus.co.jp/en/timetable/detail/Haneda-Narita/";
const KEISEI_URL = "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/directions/haneda.php";
const KEIKYU_URL = "https://www.haneda-tokyo-access.com/en/haneda-airport/haneda-narita.html";
const HANEDA_URL = "https://tokyo-haneda.com/en/access/narita/index.html";
const NRT_TAXI_URL = "https://www.narita-airport.jp/en/access/taxi/";
const NRT_CONNECT_URL = "https://www.narita-airport.jp/en/airportguide/connect/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type Row = { mode: string; time: string; fare: string; freq: string; bags: ReactNode; booking: string };

/** The comparison table. The verdict row is printed first, above these. */
const rows: Row[] = [
  {
    mode: "Airport Limousine Bus (direct)",
    time: "65–85 min Narita T1 → Haneda T2; 75–95 min Haneda T3 → Narita T1",
    fare: "¥3,600 (child ¥1,800)",
    freq: "30 a day from Narita (6:50–20:35); 28 from Haneda (6:40–20:20)",
    bags: "Two pieces each in the hold, up to 30 kg",
    booking: "Not required; a seat can be booked online up to 5 min before",
  },
  {
    mode: "Train: Keisei Access Express through to Keikyu",
    time: "89 min Narita T2·3 → Haneda T1/T2 on a through train; 90–115 min in Haneda's figures",
    fare: "¥1,800 (¥1,787 by IC card)",
    freq: "Some trains run through; others need a change",
    bags: "Carried yourself, in commuter trains",
    booking: "No — tap Suica / PASMO",
  },
  {
    mode: "Fixed-fare taxi from Narita",
    time: "Not published (road)",
    fare: "¥31,500 via Keiyo Road or ¥32,500 via Bayshore Freeway, plus tolls",
    freq: "At the taxi stand, any time",
    bags: "Whatever fits in the car",
    booking: "Not required",
  },
  {
    mode: "Private transfer (booked car)",
    time: "Road, as the taxi",
    fare: "Per vehicle, on the listing",
    freq: "Your time, booked ahead",
    bags: "By vehicle size (7- and 10-seaters listed)",
    booking: "Yes, in advance",
  },
];

const faqItems = [
  {
    q: "How do I get from Narita to Haneda?",
    a: `By the direct Airport Limousine Bus (¥3,600, 65–85 minutes from Narita Terminal 1 to Haneda Terminal 2, 30 buses a day) or by train: the Keisei Access Express runs through onto the Keikyu Line, 89 minutes and ¥1,800 from Narita T2·3 to Haneda T1/T2 on a through train. A fixed-fare taxi is ¥31,500–¥32,500 plus tolls. Operators' figures, checked ${CHECKED}.`,
  },
  {
    q: "How long does the transfer from Narita to Haneda take?",
    a: "65–85 minutes by bus to Haneda Terminal 2 (about 80–100 to Terminal 3), and 89 minutes by a through train; Haneda Airport's own page gives 90–115 minutes by rail with changes. Add the wait for the next bus — up to an hour at midday — and the time to get from the arrival gate to the bus stop or station.",
  },
  {
    q: "Is 4 hours enough to connect Narita to Haneda?",
    a: "It can be, on paper, but neither airport publishes a minimum connection time between them. The bus ride (up to 85 minutes) plus the longest wait for the next bus (60 minutes) uses about 2½ hours of the four, leaving about 1½ hours for landing, immigration, baggage claim and your airline's check-in deadline at Haneda. With a late inbound flight or a big queue, book the next departure rather than gamble.",
  },
  {
    q: "Can I send my luggage from Narita to Haneda?",
    a: "Not on the same day. Yamato's Airport TA-Q-BIN needs the bag two days before your flight, so on a connection the bags travel with you: the limousine bus takes two pieces each of up to 30 kg in the hold. With a night in Tokyo between flights, a hotel-to-airport delivery service can carry the case for you.",
  },
  {
    q: "Is there a direct bus from Haneda to Narita?",
    a: "Yes: the same Airport Limousine line runs the other way, 28 buses a day from Haneda Terminal 3 (6:40 to 20:20), 75–95 minutes to Narita Terminal 1, ¥3,600 for an adult. Klook sells it as a QR-code ticket.",
  },
];

// 38 characters + " | Japan Travel Kit" = 57.
const TITLE = "Narita to Haneda Transfer: Bus & Train | Japan Travel Kit";
const DESCRIPTION =
  "Narita to Haneda transfer: the Narita to Haneda bus takes 65–85 min for ¥3,600, a through train 89 min for ¥1,800. Taxi, luggage and 4-hour connections.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/tokyo-airport-transfer", title: "Tokyo Airport Transfer Guide (2026): Narita & Haneda to the City" },
  { href: "/guides/transport/tokyo-airport-limousine-bus", title: "Airport Limousine Bus Tokyo: Narita & Haneda Fares 2026" },
  { href: "/guides/transport/skyliner-vs-nex", title: "Skyliner or N'EX: Which Is Faster and Cheaper? (2026)" },
  { href: "/guides/transport/japan-luggage-delivery", title: "Japan Luggage Delivery 2026: Takkyubin Prices & Deadlines" },
  { href: "/guides/transport/ic-cards-japan", title: "Suica vs PASMO vs ICOCA vs TOICA: Which IC Card in Japan?" },
  { href: "/guides/transport/tokyo-transportation", title: "How to Get Around Tokyo: Subway vs JR vs Pass, Cost per Day" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

export default function NaritaToHanedaTransferPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 3, name: "Transport & Getting Around", item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: "Narita to Haneda", item: URL },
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
          <span className={styles.breadCurrent}>Narita to Haneda</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Narita to Haneda Transfer: <br />Bus, Train and How Long It Takes
          </h1>
          <p className={styles.heroSubtitle}>
            Landing at one Tokyo airport and flying out of the other: the direct bus, the through train, a taxi or
            a booked car, and how much time the connection needs.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Bus and rail operators' figures", "Both directions"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Direct bus</p>
                <p className={styles.verdictStatValue}>¥3,600, 65–85 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest</p>
                <p className={styles.verdictStatValue}>Train, ¥1,800, 89 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Taxi (fixed fare)</p>
                <p className={styles.verdictStatValue}>¥31,500+ tolls</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>Narita to Haneda bus</strong> (Airport Limousine) runs direct in 65–85 minutes from Narita
              Terminal 1 to Haneda Terminal 2 for ¥3,600, with 30 departures a day between 6:50 and 20:35. By train,
              the <strong>Keisei Access Express</strong> runs through onto the Keikyu Line to Haneda in 89 minutes for
              ¥1,800 (¥1,787 by IC card), though only some trains go through without a change. Neither airport
              publishes a minimum connection time, so count the ride, up to an hour&apos;s wait for the next bus, and
              your airline&apos;s check-in deadline. Operators&apos; figures, checked {CHECKED}.
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>How Do I Get from Narita to Haneda?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>By the direct limousine bus if you have suitcases, by train if you travel light.</strong> The bus
            goes terminal to terminal with your bags in the hold; the train is half the price but runs through
            commuter lines across Tokyo.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Time", "Fare (adult, one way)", "How often", "Luggage", "Booking"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Bus 65–85 min; train 89 min</strong></td>
                    <td style={cell}>Train ¥1,800 is cheapest; bus ¥3,600</td>
                    <td style={cell}>Bus every 10–60 min, 6:50–20:35</td>
                    <td style={cell}>Bus for two big bags each</td>
                    <td style={cell}>Taxi or booked car after the last bus</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.mode}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.mode}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.fare}</td>
                      <td style={cell}>{r.freq}</td>
                      <td style={cell}>{r.bags}</td>
                      <td style={cell}>{r.booking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04. Sources: {ext(LIMO_LINE_URL, "Airport Limousine, Haneda ⇔ Narita line")} (¥3,600,
            how to buy); {ext(LIMO_TT_URL, "Narita → Haneda timetable")} and{" "}
            {ext(LIMO_TT_BACK_URL, "Haneda → Narita timetable")} (timetables for 4 Dec 2026);{" "}
            {ext(KEISEI_URL, "Keisei, Narita Airport to Haneda Airport")} (89 min, ¥1,800, IC ¥1,787);{" "}
            {ext(KEIKYU_URL, "Keikyu, Haneda ⇔ Narita")} (limited through trains);{" "}
            {ext(HANEDA_URL, "Haneda Airport, From Haneda to Narita")} (train 90–115 min, ¥1,760–¥3,080; bus 65–85 min);{" "}
            {ext(NRT_TAXI_URL, "Narita Airport, Taxi")} (Zone D, which includes Ota-ku, where Haneda is).
          </p>
        </section>

        <KlookSameDayCards heading="Book the airport-to-airport leg" cards={naritaHanedaSameDayCards} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Bus</span>
          <h2 className={styles.sectionTitle}>Is There a Direct Bus from Narita to Haneda?</h2>
          <p className={styles.bodyText}>
            <strong>Yes — the Airport Limousine runs terminal to terminal, ¥3,600 for an adult and ¥1,800 for a
            child.</strong> From Narita it calls at Terminals 3, 2 and 1, then Haneda Terminals 2, 1 and 3; the
            international Terminal 3 at Haneda is the last stop, about 15 minutes after Terminal 2. On the
            timetable for 4 December there were 30 buses from Narita and 28 from Haneda. Leaving Narita you buy a
            time-designated boarding pass on the day at the counter or ticket machine, or book online; towards
            Narita a seat can be booked on the operator&apos;s site up to 5 minutes before departure. Klook sells
            the same{" "}
            <KlookLink href={naritaHanedaLimousineBus.url} {...kBtn}>limousine bus between Haneda and Narita</KlookLink>{" "}
            as a QR code. Fares for every other limousine route are in our{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus">limousine bus Tokyo fares from Narita and Haneda</Link> guide, with the
            first and last buses from each airport.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Direction", "Buses a day", "First / last", "Ride time"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>About 30 each way</strong></td>
                    <td style={cell}>Nothing after about 20:30</td>
                    <td style={cell}>Allow 1½ hours terminal to terminal</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Narita → Haneda</td>
                    <td style={cell}>30</td>
                    <td style={cell}>6:50 (T3) / 20:35 (T1)</td>
                    <td style={cell}>T1 → Haneda T2 65–85 min; → T3 80–100 min</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Haneda → Narita</td>
                    <td style={cell}>28</td>
                    <td style={cell}>6:40 / 20:20 (T3)</td>
                    <td style={cell}>Haneda T3 → Narita T1 75–95 min</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(LIMO_TT_URL, "Airport Limousine, Narita → Haneda timetable")};{" "}
            {ext(LIMO_TT_BACK_URL, "Haneda → Narita timetable")}. Times are the operator&apos;s estimates and vary with
            traffic; the timetable shows up to two months ahead.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={naritaHanedaLimousineBus.url} {...kBtn} className={styles.pickCta}>
              Narita ⇄ Haneda limousine bus →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Train</span>
          <h2 className={styles.sectionTitle}>Can You Take the Train from Narita to Haneda?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, for ¥1,800 in about 89 minutes on a through train.</strong> The Keisei Access Express leaves
            Narita Airport Terminal 1 and Terminal 2·3 stations and runs onto the Toei Asakusa and Keikyu lines to
            Haneda; Keikyu notes that only a limited number of trains run all the way without a change. With a
            change, Haneda Airport puts the trip at 90–115 minutes and ¥1,760–¥3,080, the top of that range being a
            Skyliner leg. Tap a Suica or PASMO at the gate (¥1,787 for the through fare). The Skyliner and N&apos;EX
            themselves go to central Tokyo rather than Haneda — compare them in{" "}
            <Link href="/guides/transport/skyliner-vs-nex">Skyliner vs N&apos;EX</Link>, and see{" "}
            <Link href="/guides/transport/ic-cards-japan">IC cards in Japan</Link> for the card.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(KEISEI_URL, "Keisei, Narita Airport to Haneda Airport")};{" "}
            {ext(KEIKYU_URL, "Keikyu, Haneda ⇔ Narita")}; {ext(HANEDA_URL, "Haneda Airport, From Haneda to Narita")}.
          </p>
        </section>

        <BookingEsimCard />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Timing</span>
          <h2 className={styles.sectionTitle}>How Long Does the Transfer from Narita to Haneda Take?</h2>
          <p className={styles.bodyText}>
            <strong>65–85 minutes on the bus, 89 minutes on a through train, plus the wait and the walk.</strong> The
            bus is slowest in the morning (85 minutes from Terminal 1 to Haneda Terminal 2 before about 9:30) and
            quickest in the evening (65 minutes), and Haneda&apos;s international Terminal 3 is 15 minutes further.
            The biggest gap between buses from Narita on 4 December was 60 minutes, around midday.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(LIMO_TT_URL, "Airport Limousine timetable")};{" "}
            {ext(KEISEI_URL, "Keisei")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Connections</span>
          <h2 className={styles.sectionTitle}>Is 4 Hours Enough to Connect Narita to Haneda?</h2>
          <p className={styles.bodyText}>
            <strong>It can be, but it is not much spare.</strong> Neither airport publishes a minimum connection
            time between them — Narita&apos;s connecting-flights page simply points to a route search. Counting only
            published times, the ride and the worst wait take about 2½ hours of the four, which leaves about 1½
            hours for landing, immigration, baggage claim and your airline&apos;s check-in deadline at Haneda.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Step", "Time", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>About 1½ hours left in a 4-hour gap</strong></td>
                    <td style={cell}>For arrival formalities and the check-in deadline</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Wait for the next bus</td>
                    <td style={cell}>Up to 60 min</td>
                    <td style={cell}>Airport Limousine timetable, 4 Dec</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Bus ride, Narita T1 → Haneda T2 / T3</td>
                    <td style={cell}>65–85 min / 80–100 min</td>
                    <td style={cell}>Airport Limousine timetable, 4 Dec</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Landing, immigration, baggage, check-in</td>
                    <td style={cell}>Not published; set by the day&apos;s queues and your airline</td>
                    <td style={cell}>Check the airline&apos;s check-in closing time</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(NRT_CONNECT_URL, "Narita Airport, Connecting Flights")};{" "}
            {ext(LIMO_TT_URL, "Airport Limousine timetable")}. After the last bus (20:35 from Narita) the options
            are the train, a taxi or a booked car.
          </p>
          <p className={styles.bodyText} style={note}>
            Need data for the ride? Every Narita terminal has a SIM vending machine before passport control: the{" "}
            <Link href="/guides/esim/japan-airport-sim-cards#narita">Narita airport SIM card</Link> table lists each
            counter and its hours, and the{" "}
            <Link href="/guides/esim/japan-airport-sim-cards#haneda">Haneda airport SIM card</Link> section covers
            Haneda&apos;s terminals. Reaching Haneda late? Its SIM machines in Terminals 1 and 2 run until 24:00
            and Terminal 3 has a 24-hour eSIM machine, floor by floor in the{" "}
            <Link href="/guides/esim/japan-airport-sim-cards#by-terminal">Haneda airport SIM card</Link> table. A
            group sharing one connection can pick up a rented router at a Narita or Haneda
            counter instead — rates and counters for{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan">pocket WiFi in Japan</Link> are compared company by
            company.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoPrivateAirportTransfer.url} {...kBtn} className={styles.pickCta}>
              Private transfer between the airports →
            </KlookLink>
          </div>
          <JwPocketWifiLine placement="r05-jw-line-narita-haneda" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Luggage</span>
          <h2 className={styles.sectionTitle}>Can I Store Luggage or Send It Between Airports?</h2>
          <p className={styles.bodyText}>
            <strong>Not on the same day — on a connection the bags go with you.</strong> Yamato&apos;s Airport
            TA-Q-BIN needs the case two days before your flight, so it suits a stopover with nights in Tokyo, not a
            same-day connection. The limousine bus takes two checked pieces each, up to 30 kg and 50 × 60 × 120 cm,
            in the hold; on the train you carry everything through Tokyo&apos;s commuter lines. With a night in the
            city between flights, a{" "}
            <KlookLink href={tokyoHotelAirportLuggageDelivery.url} {...kBtn}>hotel-to-airport luggage delivery</KlookLink>{" "}
            carries the case to the departure airport. Prices and pick-up counters are in our{" "}
            <Link href="/guides/transport/japan-luggage-delivery">Japan luggage delivery guide</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — baggage rule from {ext(LIMO_LINE_URL, "Airport Limousine")} as read for our
            limousine bus guide; Yamato hand-in rule as read for our luggage delivery guide.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Taxi</span>
          <h2 className={styles.sectionTitle}>How Much Is a Taxi from Narita to Haneda?</h2>
          <p className={styles.bodyText}>
            <strong>¥31,500 via Keiyo Road or ¥32,500 via the Bayshore Freeway, plus tolls.</strong> Narita&apos;s
            fixed-fare taxis charge by Tokyo zone, and Haneda is in Ota-ku, which is Zone D. No booking is needed —
            ask the driver at the stand — and a surcharge applies from 22:00 to 5:00. For a family the fixed fare
            can be split; a{" "}
            <KlookLink href={tokyoPrivateAirportTransfer.url} {...kBtn}>private transfer</KlookLink> is priced per
            vehicle on the listing and is booked ahead with the driver tracking your flight. The other ways into
            Tokyo from either airport are in our{" "}
            <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport transfer guide</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(NRT_TAXI_URL, "Narita Airport, Taxi (fixed fares by zone)")}.
          </p>
        </section>

        <KlookTripPrep
          label="Book before you fly"
          heading="What Should You Book for a Narita–Haneda Connection?"
          intro="The train needs no booking. A bus seat, a car for a late landing and data do. Klook prices change by date, so open a listing for the figure on yours."
          items={naritaHanedaTripPrep}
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
                    <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                    <path d="M9 9h6" />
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
            <h2 className={styles.ctaBannerTitle}>One airport to the other in 1½ hours</h2>
            <p className={styles.ctaBannerDesc}>
              The bus seat and a car for a late landing are worth booking once your flight times are fixed.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={naritaHanedaLimousineBus.url} {...kBtn} className={styles.ctaBannerBtn}>
                Narita ⇄ Haneda bus →
              </KlookLink>
              <KlookLink href={tokyoPrivateAirportTransfer.url} {...kBtn} className={styles.ctaBannerBtn}>
                Private transfer →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
