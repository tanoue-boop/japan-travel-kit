import Head from "next/head";
import Link from "next/link";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import HotelStayBlock from "../../../components/HotelStayBlock";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  jrKyushuRailPass,
  yufuinBeppuNoMoriTour,
  yufuinHotelsUrl,
  yufuinNoMoriSameDayPrep,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Yufuin no Mori train, added 1 Dec 2026 (task-jtk-20261201-02).
 *
 * The page for the train itself: time, fare, seats, passes and booking. Split from
 * jr-kyushu-rail-pass (which pass, and does it beat tickets) and
 * yufuin-beppu-tour-from-fukuoka (a coach day against the train).
 *
 * Read on 1 Dec 2026 (node fetch):
 *   jrkyushu.co.jp/trains/yufuinnomori/ — timetable of 14 Mar 2026: Hakata 9:17 → Yufuin
 *     11:31 (No. 1), 10:11 → 12:32 (No. 3, on to Oita 13:20 and Beppu 13:31), 14:38 → 16:50
 *     (No. 5); back Yufuin 12:01 → Hakata 14:19 (No. 2), 15:56 → 18:10 (No. 4, from Beppu
 *     14:36), 17:17 → 19:27 (No. 6). Hita 10:37 / 11:33 / 15:56. 通常のきっぷ 博多〜由布院
 *     6,130円, 博多〜日田 4,160円 (adult one way, 普通運賃＋指定席特急料金; the charge varies by
 *     travel date); 九州ネットきっぷ 5,600円 / 3,030円. All cars reserved; seats cannot be
 *     reserved on board. Web booking needs a free JR Kyushu Web membership and opens at
 *     10:00 one month before travel. Calendar images cal_202612/202701/202702 (as of
 *     22 Oct 2026): every train runs every day from 5 Dec 2026 to 28 Feb 2027 except
 *     1–4 Dec and 13–15, 18–21 Jan, when Nos. 3 and 4 run as the limited express Yufu at the
 *     same times. Dates from March 2027 announced around mid-January 2027.
 *   jrkyushu.co.jp/english/train/yufuin_no_mori.html — "seats consistently fully booked day
 *     after day"; JR Kyushu suggests the route via Kokura and Oita. Box seats (and wheelchair
 *     seats on Nos. 1, 2, 5, 6) cannot be booked online.
 *   jrkyushu.co.jp/english/faq/tr.html — JR-KYUSHU Train Reservation: from 10:00 one month
 *     before boarding until 6 min before departure, accepted 5:30–23:30 JST; pick up at a JR
 *     Kyushu (or JR West) ticket office or reserved-seat machine with the payment card and
 *     the reservation and identification numbers; cannot be combined with a rail pass.
 *   jrkyushu.co.jp/english/faq/rp.html — no extra charge to reserve the Yufuin no Mori inside
 *     the pass area; seats pre-booked on JR KYUSHU RAIL PASS Online Booking are charged.
 *   japanrailpass.net/en/about_jrp/route/ and /vehicle/ — the JAPAN RAIL PASS covers all JR
 *     limited express trains and ordinary-car reserved seats without extra fees (Nozomi and
 *     Mizuho excepted).
 *   nishitetsu.jp/bus/highwaybus/rosen/yufuin.html — Fukuoka (Tenjin) – Yufuin Station about
 *     2 h 25 min, every 60–120 min, reserved seats only; ¥3,250 adult one way, WEB 早割7
 *     ¥2,880; booking from 8:00 on the same date the month before.
 * Carried from jr-kyushu-rail-pass (railpass.html re-read 1 Dec 2026): Northern Kyushu 3 days
 * ¥15,000, All Kyushu 3 days ¥22,000; free reservations unlimited on All Kyushu, up to 6 on
 * Northern, Southern does not cover the train; Kyushu de Aou pass (to 24 Dec 2026) cannot be
 * used alone on all-reserved trains.
 * Not printed: the fare and the reserved-seat charge separately (JR Kyushu prints only the
 * total), a Hakata–Beppu fare via Yufuin, any Klook price.
 */

const CHECKED_ISO = "2026-12-01";
const CHECKED = checkedLabel(CHECKED_ISO);

const ROUTE = "/guides/transport/yufuin-no-mori-train";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const JRK_TRAIN_URL = "https://www.jrkyushu.co.jp/trains/yufuinnomori/";
const JRK_EN_URL = "https://www.jrkyushu.co.jp/english/train/yufuin_no_mori.html";
const JRK_BOOK_URL = "https://train.yoyaku.jrkyushu.co.jp/inbound/";
const JRK_BOOK_FAQ = "https://www.jrkyushu.co.jp/english/faq/tr.html";
const JRK_PASS_FAQ = "https://www.jrkyushu.co.jp/english/faq/rp.html";
const JRK_PASS_URL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const JRP_ROUTE_URL = "https://japanrailpass.net/en/about_jrp/route/";
const BUS_URL = "https://www.nishitetsu.jp/bus/highwaybus/rosen/yufuin.html";

const FARE = "¥6,130";
const NET_FARE = "¥5,600";
const RETURN = "¥12,260";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type Row = { leg: string; time: string; fare: string; trains: string };

/** The answer table. Verdict row first, then the train legs, then the bus for comparison. */
const rows: Row[] = [
  {
    leg: "Hakata → Yufuin (Yufuin no Mori 1, 3, 5)",
    time: "2 h 12 – 2 h 21 min",
    fare: `${FARE} (${NET_FARE} as the online Kyushu Net Kippu)`,
    trains: "3 a day: 9:17, 10:11, 14:38",
  },
  {
    leg: "Yufuin → Hakata (Yufuin no Mori 2, 4, 6)",
    time: "2 h 10 – 2 h 18 min",
    fare: `${FARE} (${NET_FARE} online)`,
    trains: "3 a day: 12:01, 15:56, 17:17",
  },
  {
    leg: "Hakata → Hita",
    time: "1 h 18 – 1 h 22 min",
    fare: "¥4,160 (¥3,030 online)",
    trains: "3 a day, same trains",
  },
  {
    leg: "Hakata → Beppu (Yufuin no Mori 3 only)",
    time: "3 h 20 min (10:11 → 13:31); No. 4 leaves Beppu 14:36",
    fare: "Not printed on JR Kyushu's train page",
    trains: "1 a day each way",
  },
  {
    leg: "For comparison: highway bus, Fukuoka (Tenjin) → Yufuin Station",
    time: "About 2 h 25 min",
    fare: "¥3,250 (web early fare ¥2,880)",
    trains: "Every 60–120 min, reserved seats only",
  },
];

const faqItems = [
  {
    q: "How much is the Yufuin no Mori train?",
    a: `${FARE} one way for an adult from Hakata to Yufuin, which is JR Kyushu's fare plus the reserved-seat limited express charge (the charge varies by travel date), so ${RETURN} return. Bought online as a Kyushu Net Kippu it is ${NET_FARE}. Hakata to Hita is ¥4,160. Checked on JR Kyushu's Yufuin no Mori page, ${CHECKED}.`,
  },
  {
    q: "Can you use the JR Pass on the Yufuin no Mori?",
    a: "Yes. The JAPAN RAIL PASS covers all JR limited express trains, reserved seats included, and the All Kyushu and Northern Kyushu Rail Passes cover the Yufuin no Mori too: unlimited free seat reservations on All Kyushu, up to 6 on Northern. The Southern Kyushu pass does not cover it, and the Kyushu de Aou pass (to 24 December 2026) cannot be used alone on an all-reserved train. Every seat must be reserved before boarding.",
  },
  {
    q: "How do you book Yufuin no Mori seats?",
    a: "On JR-KYUSHU Train Reservation (English) from 10:00 JST one month before the travel date, then collect the ticket at a JR Kyushu ticket office or reserved-seat machine with the card you paid with and the reservation numbers. With a rail pass, reserve free at a station or machine after you arrive, or pre-book online for a charge. JR Kyushu says the train is fully booked day after day, so book on the day sales open.",
  },
  {
    q: "Is the bus or the Yufuin no Mori better from Fukuoka?",
    a: "The bus is cheaper and the train is the experience. The Nishitetsu / Kamenoi highway bus takes about 2 hours 25 minutes from Tenjin for ¥3,250 (¥2,880 web early fare) and runs every 60–120 minutes; the Yufuin no Mori takes 2 hours 12–21 minutes from Hakata for ¥6,130 and runs 3 times a day. Both are reserved-seat only.",
  },
  {
    q: "Does the Yufuin no Mori run every day?",
    a: "From 5 December 2026 to 28 February 2027, yes, all three trains each way, on JR Kyushu's calendar (as of 22 October 2026). On 1–4 December and 13–15 and 18–21 January, Nos. 3 and 4 run as the limited express Yufu at the same times, without the cabin crew or on-board sales. Dates from March 2027 will be published around mid-January.",
  },
];

// 51 characters; the brand fits only without the year, so it is left off.
const TITLE = "Yufuin no Mori Train 2026: Price, JR Pass & Booking";
const DESCRIPTION =
  "Yufuin no Mori train: Hakata to Yufuin in 2h12–2h21 for ¥6,130 one way, all seats reserved, 3 trains a day. JR Pass and Kyushu Pass rules, booking and bus.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/jr-kyushu-rail-pass", title: "JR Kyushu Rail Pass 2026: All, Northern & Southern Prices" },
  { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "Yufuin and Beppu Tour from Fukuoka (2026): Tours, Trains and Onsen Time" },
  { href: "/guides/attractions/beppu-hells-tickets", title: "Hells of Beppu Tickets 2026: Price, Hours & 7 Hells Pass" },
  { href: "/guides/attractions/kyushu-5-day-itinerary", title: "Kyushu 5 Day Itinerary (2026): Fukuoka, Beppu, Kumamoto and Takachiho" },
  { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "Fukuoka 2 Day Itinerary (2026): Dazaifu, Yanagawa or Yufuin" },
  { href: "/guides/transport/sunq-pass", title: "SUNQ Pass 2026: Kyushu Bus Pass Price & Coverage" },
  { href: "/guides/attractions/harmonyland-tickets", title: "Harmonyland Tickets 2026: Price, Hours & Closed Days" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;

export default function YufuinNoMoriTrainPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Yufuin no Mori Train", item: URL },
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
          <span className={styles.breadCurrent}>Yufuin no Mori Train</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Yufuin no Mori Train (2026): <br />Price, JR Pass and How to Book
          </h1>
          <p className={styles.heroSubtitle}>
            JR Kyushu&apos;s resort express from Hakata to Yufuin: the timetable, the fare with the reserved seat, which
            rail passes cover it, and how to get a seat on a train that sells out.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Times and fares from JR Kyushu", "Calendar to Feb 2027"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Hakata → Yufuin</p>
                <p className={styles.verdictStatValue}>2 h 12 – 2 h 21 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>One way, adult, seat included</p>
                <p className={styles.verdictStatValue}>{FARE}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Trains a day</p>
                <p className={styles.verdictStatValue}>3 each way, all reserved</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>Yufuin no Mori</strong> takes 2 hours 12 to 21 minutes from Hakata to Yufuin and costs{" "}
              <strong>{FARE} one way</strong> for an adult, fare and reserved-seat charge together ({NET_FARE} as JR
              Kyushu&apos;s online Kyushu Net Kippu). Every seat is reserved, three trains run each way a day (Hakata
              9:17, 10:11 and 14:38), and seats go on sale at 10:00 JST one month before the travel date. The{" "}
              <strong>JAPAN RAIL PASS</strong> and the <strong>All Kyushu or Northern Kyushu Rail Pass</strong> cover
              it with the seat included; the Southern Kyushu pass does not. JR Kyushu&apos;s figures, checked {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={jrKyushuRailPass.url} {...kBtn} className={styles.verdictBtn}>
                JR Kyushu Rail Pass →
              </KlookLink>
              <KlookLink href={yufuinHotelsUrl} {...kBtn} className={styles.verdictBtn}>
                Yufuin hotels →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="Book the same day"
          heading="What to Book the Same Day as Your Seat"
          intro="The seat is booked on JR Kyushu's own site. The pass that can include it, the night in Yufuin, a fallback if the train is full and the data to collect the ticket are the parts to settle while that tab is open."
          items={yufuinNoMoriSameDayPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price & timetable</span>
          <h2 className={styles.sectionTitle}>How Much Is the Yufuin no Mori Train?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>{FARE} one way from Hakata to Yufuin, {RETURN} return.</strong> JR Kyushu prints the fare and the
            reserved-seat limited express charge as one total and notes the charge varies by travel date; the online
            Kyushu Net Kippu is {NET_FARE}.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Leg", "Time", "Fare + reserved seat (adult, one way)", "Trains a day"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={{ fontSize: "0.86rem" }}><strong>Day trip → No. 1 or 3 out, No. 4 or 6 back</strong></td>
                    <td style={{ fontSize: "0.86rem" }}><strong>{FARE}</strong>; free with a JR Pass or North / All Kyushu pass</td>
                    <td style={{ fontSize: "0.86rem" }}>3 each way; book at 10:00 JST, one month ahead</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.leg}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{r.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.trains}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED_ISO}. Sources: {ext(JRK_TRAIN_URL, "JR Kyushu, Yufuin no Mori")} (timetable of 14
            March 2026, fares, operating calendar to February 2027); {ext(BUS_URL, "Nishitetsu, Fukuoka–Yufuin highway bus")}{" "}
            (time, frequency, fares).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Operating days:</strong> on JR Kyushu&apos;s calendar (as of 22 October 2026) all three trains run
            each way every day from 5 December 2026 to 28 February 2027. On 1–4 December and 13–15 and 18–21 January,
            Nos. 3 and 4 run as the limited express <em>Yufu</em> at the same times, with no cabin crew or on-board
            sales; Nos. 1, 2, 5 and 6 still run. Dates from March 2027 will be published around mid-January.
          </p>
        </section>

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Rail passes</span>
          <h2 className={styles.sectionTitle}>Can You Use the JR Pass on the Yufuin no Mori?</h2>
          <p className={styles.bodyText}>
            <strong>Yes — the JAPAN RAIL PASS and the All Kyushu and Northern Kyushu Rail Passes all cover it, seat
            included.</strong> The JAPAN RAIL PASS covers every JR limited express train and ordinary-car reserved
            seats without extra fees. On the JR Kyushu Rail Pass, the All Kyushu pass (¥22,000 for 3 days) has
            unlimited free seat reservations and the{" "}
            <Link href="/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass Northern Kyushu pass</Link>{" "}
            (¥15,000 for 3 days) up to six, each Yufuin
            no Mori seat using one; JR Kyushu says there is no extra charge to reserve it inside the pass area. The
            Southern Kyushu pass does not cover the line, and the Kyushu de Aou pass (valid to 24 December 2026)
            cannot be used alone on an all-reserved train. With a pass, the seat still has to be reserved before you
            board: free at a JR Kyushu ticket office or reserved-seat machine after you arrive, or pre-booked on JR
            KYUSHU RAIL PASS Online Booking for a charge.
          </p>
          <p className={styles.bodyText}>
            Against single tickets, a Hakata–Yufuin return is {RETURN}, so the Northern pass at ¥15,000 pays once the
            same three days add Beppu or Nagasaki; which pass suits which route is worked out in the{" "}
            <Link href="/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass</Link> guide.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED_ISO} — {ext(JRP_ROUTE_URL, "JAPAN RAIL PASS, scope of validity")};{" "}
            {ext(JRK_PASS_URL, "JR Kyushu Rail Pass")}; {ext(JRK_PASS_FAQ, "JR Kyushu Rail Pass FAQ")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKyushuRailPass.url} {...kBtn} className={styles.pickCta}>
              JR Kyushu Rail Pass (North, South or All) →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>How Do You Book Yufuin no Mori Seats?</h2>
          <p className={styles.bodyText}>
            <strong>Online on JR-KYUSHU Train Reservation, from 10:00 JST one month before the travel date.</strong>{" "}
            The English site takes bookings until 6 minutes before departure, between 5:30 and 23:30 JST, for up to
            seven people at a time; collect the ticket at a JR Kyushu (or JR West) ticket office or reserved-seat
            machine with the card you paid with and the reservation and identification numbers. These tickets cannot
            be combined with a rail pass. Box seats for 3–4 people, and wheelchair seats on Nos. 1, 2, 5 and 6, are
            sold only at station ticket offices, and seats cannot be reserved on board.
          </p>
          <p className={styles.bodyText}>
            Book on the day sales open: JR Kyushu&apos;s English page says the Yufuin no Mori and the Yufu are
            &ldquo;fully booked day after day&rdquo; and suggests travelling to Yufuin via Kokura and Oita instead.
            For a day trip, No. 1 (9:17) or No. 3 (10:11) out and No. 4 (15:56) or No. 6 (17:17) back give between
            3 h 24 min and 5 h 46 min in Yufuin.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED_ISO} — {ext(JRK_BOOK_FAQ, "JR-KYUSHU Train Reservation FAQ")};{" "}
            {ext(JRK_EN_URL, "JR Kyushu, Yufuin no Mori (English)")}; {ext(JRK_TRAIN_URL, "JR Kyushu, timetable")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={JRK_BOOK_URL} target="_blank" rel="noopener noreferrer" className={styles.pickCta}>
              JR-KYUSHU Train Reservation (official) →
            </a>
            <KlookLink href={yufuinHotelsUrl} {...kBtn} className={styles.pickCta}>
              Yufuin hotels →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Train or bus</span>
          <h2 className={styles.sectionTitle}>Yufuin no Mori vs Bus from Fukuoka: Which Is Better?</h2>
          <p className={styles.bodyText}>
            <strong>The bus is cheaper and more frequent; the train is the ride itself.</strong> The highway bus from
            Tenjin to Yufuin Station takes about 2 hours 25 minutes for ¥3,250 (¥2,880 as a web early fare) and runs
            every 60 to 120 minutes, also calling at Hakata Bus Terminal; it is reserved-seat only and opens at 8:00 on
            the same date the month before. The Yufuin no Mori takes 2 hours 12 to 21 minutes from Hakata for {FARE},
            three times a day, with a buffet car and large windows. With a JR or Kyushu rail pass the train costs
            nothing extra, which settles it; without one, the bus saves ¥2,880 each way. If you would rather see
            Yufuin and the Beppu hells in one day, a coach tour does both — compared in{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" style={linkStyle}>
              Yufuin and Beppu tours from Fukuoka
            </Link>
            , with the hells themselves in{" "}
            <Link href="/guides/attractions/beppu-hells-tickets" style={linkStyle}>Beppu hells tickets</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED_ISO} — {ext(BUS_URL, "Nishitetsu, Fukuoka–Yufuin highway bus")};{" "}
            {ext(JRK_TRAIN_URL, "JR Kyushu, Yufuin no Mori")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={yufuinBeppuNoMoriTour.url} {...kBtn} className={styles.pickCta}>
              Yufuin &amp; Beppu day tour from Fukuoka →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="beppu-yufuin" />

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
            <h2 className={styles.ctaBannerTitle}>Book the seat the day sales open</h2>
            <p className={styles.ctaBannerDesc}>
              Seats open at 10:00 JST one month ahead and sell out — settle the pass and the night in Yufuin first.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={jrKyushuRailPass.url} {...kBtn} className={styles.ctaBannerBtn}>
                JR Kyushu Rail Pass →
              </KlookLink>
              <KlookLink href={yufuinHotelsUrl} {...kBtn} className={styles.ctaBannerBtn}>
                Yufuin hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
