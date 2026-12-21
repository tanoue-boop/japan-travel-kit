import Head from "next/head";
import Link from "next/link";
import { hreflangLinks } from "../../../components/Hreflang";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../lib/inbound-partners";
import { FactTable, InboundCta, InboundGuideShell, ext, note, type Faq, type Related } from "../../../components/InboundGuide";
import HotelStayBlock from "../../../components/HotelStayBlock";
import {
  TK_FARES_CHECKED,
  TokyoKyotoBuyButtons,
  TokyoKyotoPeakDates,
  TokyoKyotoSeatFares,
} from "../../../components/TokyoKyotoShinkansenFares";

/**
 * Tokyo to Kyoto shinkansen ticket booking — added 11 Dec 2026 (task jtk-20261211-A48).
 *
 * The task's slug was tokyo-to-kyoto-shinkansen-ticket, with the instruction to change it if a
 * Tokyo–Kyoto page already exists. Two do: tokyo-to-kyoto (which train, how long, cheapest
 * way — the journey) and kyoto-to-tokyo-shinkansen (the eastbound leg). This page takes the
 * other intent, "ticket booking": where and when to buy the ticket, what it costs through each
 * channel and how it is collected, and sends the journey questions to tokyo-to-kyoto.
 *
 * Read on 11 Dec 2026:
 *  - smartEX reserved and child price lists ("As of April 1, 2025"): Tokyo–Kyoto Nozomi
 *    ¥13,970 / child ¥6,980, Hikari ¥13,650 / child ¥6,820.
 *  - japan-bullettrain.com/tokyo-to-kyoto (Playwright, client-rendered): fare from ¥16,550,
 *    first 06:00, last 21:24, average 2 h 10 m, 154 trains a day, every 5–10 min.
 *  - Its terms and FAQ: see lib/inbound-partners.ts.
 * Carried from tokyo-to-kyoto (JR Central, read 7 Nov 2026): Mt. Fuji is on the right
 * going west, seat E in Standard and D in the Green Car.
 *
 * 21 Dec 2026 (jtk-20261221-R05, "tokyo to kyoto shinkansen price" / "booking"): this page now owns the fare and
 * booking question; tokyo-to-kyoto keeps the train / bus / flight comparison and links here for fares. Added the
 * seat × train table (non-reserved / reserved / Green / EX Hayatoku, Nozomi–Hikari–Kodama times), the New Year and
 * January–February table, the Japan Bullet Train vs smartEX line beside the buttons under the booking table, Kyoto
 * hotels and a Kyoto-plan section; FAQ reset to five. Sources and read dates: components/TokyoKyotoShinkansenFares.tsx.
 */

const ROUTE = "/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking";
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";

// 21 Dec 2026 (jtk-20261221-R05): title changed for the first time (was "Tokyo to Kyoto Shinkansen Ticket
// Booking | Japan Travel Kit") to carry "price" and the number; = H1 = og:title = headline = breadcrumb.
const TITLE = "Tokyo to Kyoto Shinkansen Price & Booking 2026: ¥13,970";
const DESCRIPTION =
  "Tokyo to Kyoto shinkansen price: ¥13,970 reserved, ¥13,320 non-reserved, ¥18,840 Green, 2h12m. Seats open 10:00 JST a month ahead; how to book in English.";
const FARES = checkedLabel(TK_FARES_CHECKED);

const faq: Faq[] = [
  {
    q: "How much is the bullet train from Tokyo to Kyoto?",
    a: `¥13,970 one way for a reserved Nozomi seat, ¥13,320 non-reserved and ¥18,840 in the Green Car on JR's smartEX (adult, regular season); the Hikari and Kodama are ¥13,650 reserved and ¥18,520 Green. A child (6–11) pays ¥6,980 for a reserved Nozomi seat. Reserved and Green seats are ¥200 more on peak dates and ¥400 more on the busiest dates; a station window adds ¥200. Japan Bullet Train's route page starts at ${JBT_TOKYO_KYOTO_FROM}, the JR fare plus a ${JBT_FEE} fee per person per one-way trip. Checked ${FARES}.`,
  },
  {
    q: "How do I book a shinkansen from Tokyo to Kyoto?",
    a: `Seats go on sale at 10:00 JST one month before the travel date. Book them yourself on JR's smartEX site or app (free to join, a card that passes 3-D Secure, no fee, QR ticket at the gate), or send the request to Japan Bullet Train up to 5 months ahead; it books the seat at 10:00 JST one month before and emails a QR code, for ${JBT_FEE} per person per one-way trip. With a JR Pass, reserve the Hikari at a JR ticket office or machine.`,
  },
  {
    q: "Is there a cheaper Tokyo to Kyoto shinkansen ticket?",
    a: `Yes, on smartEX if you book ahead: EX Hayatoku 21 is ¥12,430 for a Nozomi booked at least 21 days before, and EX Hayatoku 7 is ¥11,940 for a Hikari or Kodama booked at least 7 days before. Seats are limited, they are not sold on busy dates such as New Year, and EX Hayatoku 21 cannot be changed. Without booking ahead, a non-reserved seat at ¥13,320 is the cheapest shinkansen ticket. Checked ${FARES}.`,
  },
  {
    q: "Do I need to book the Tokyo to Kyoto shinkansen early over New Year?",
    a: "Yes. From 25 December 2026 to 5 January 2027 every Nozomi is reserved-only, so a non-reserved ticket only gets you standing room in the deck. Reserved seats cost ¥200 more on 25–28 and 31 December and 4 January and ¥400 more on 29–30 December and 2–3 January. JR Central's 9 December count showed the mornings of 26, 29 and 30 December leaving Tokyo as the crowded trains. In January and February most weekdays are ¥200 cheaper off-peak dates, and the Lunar New Year weekend of 6–7 February 2027 is regular season.",
  },
  {
    q: "Do I need a paper ticket for the Tokyo to Kyoto shinkansen?",
    a: "No. The Tokaido Shinkansen takes QR codes at gates marked with a QR symbol, so a smartEX or Japan Bullet Train booking is scanned at Tokyo or Shinagawa and again at Kyoto.",
  },
];

const related: Related[] = [
  { href: "/guides/transport/tokyo-to-kyoto", title: "Tokyo to Kyoto 2026: Shinkansen Price, Time and Cheapest Way" },
  { href: "/guides/transport/kyoto-to-tokyo-shinkansen", title: "Kyoto to Tokyo Shinkansen 2026: ¥13,970, 2h12m & JR Pass" },
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "Shinkansen Tickets: Book Online in 2026" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "Shinkansen Oversized Baggage Reservation: Seats & ¥1,000 Rule" },
  { href: "/guides/transport/tokyo-to-osaka-shinkansen", title: "Tokyo to Osaka Shinkansen 2026: Price, Time & Tickets" },
  { href: "/guides/transport/kyoto-transportation", title: "Kyoto Bus & Subway Fares 2026: Bus ¥230, Subway ¥220–¥360" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function TokyoKyotoTicketBookingPage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideShell
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Tokyo to Kyoto Shinkansen Price & Booking"
      h1={<>Tokyo to Kyoto Shinkansen Price &amp; Booking 2026: ¥13,970</>}
      subtitle="Every seat and train with its fare and time, where to buy, when seats open, the New Year dates, and what you show at the gate."
      badges={[`Fares checked ${FARES}`, "smartEX fares", "QR boarding"]}
      updated={updated}
      faq={faq}
      related={related}
    >
      {/* ko / zh-tw / zh-cn / th editions added 17 Dec 2026 (jtk-20261217-TR01). */}
      <Head>{hreflangLinks(ROUTE)}</Head>
      <div className={styles.verdictBox}>
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>Quick Answer</span>
        </div>
        <div className={styles.verdictBody}>
          <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>JR fare (smartEX)</p>
              <p className={styles.verdictStatValue}>¥13,970 Nozomi</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Non-reserved / Green</p>
              <p className={styles.verdictStatValue}>¥13,320 / ¥18,840</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Nozomi time</p>
              <p className={styles.verdictStatValue}>About 2h 12m</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            The <strong>Tokyo to Kyoto shinkansen price</strong> is <strong>¥13,970</strong> for a reserved Nozomi seat,{" "}
            <strong>¥13,320</strong> non-reserved and <strong>¥18,840</strong> in the Green Car (JR&apos;s smartEX, adult,
            one way, regular season), and the Nozomi takes <strong>about 2 hours 12 minutes</strong>. Reserved seats go on
            sale at <strong>10:00 JST one month before</strong> the travel date. The simplest way to book in English is
            JR&apos;s own smartEX if your card passes its 3-D Secure check (no fee); otherwise{" "}
            <strong>Japan Bullet Train</strong> takes the request up to 5 months ahead, books it for {JBT_FEE} on top and
            emails a QR code you scan at the gate. Fares checked {FARES}.
          </p>
        </div>
      </div>

      <InboundCta
        placement="a48-jbt-tokyokyoto-top"
        href={jbtUrls.tokyoKyoto}
        label="Book Tokyo → Kyoto on Japan Bullet Train →"
        heading="Tokyo → Kyoto in one order"
        more={[{ href: jbtUrls.home, label: "Other routes" }, { href: jbtUrls.faq, label: "FAQ" }]}
      >
        Nozomi, Hikari or Kodama from Tokyo or Shinagawa; add a Mt. Fuji side seat ({JBT_OPTION_FUJI}) or a seat with
        oversized baggage space ({JBT_OPTION_BAGGAGE}). Full refund if no seat is available.
      </InboundCta>

      <TokyoKyotoSeatFares />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>By channel</span>
        <h2 className={styles.sectionTitle}>What Does Each Booking Channel Charge for Tokyo to Kyoto?</h2>
        <p className={styles.bodyText}>
          <strong>¥13,970 for a reserved Nozomi seat at the JR fare.</strong> The Hikari is ¥320 less and about 27
          minutes slower. Through an agent, the JR fare is the same and a ticketing fee of {JBT_FEE} per person per
          one-way trip is added — the from-price on Japan Bullet Train&apos;s route page is {JBT_TOKYO_KYOTO_FROM}.
        </p>
        <FactTable
          head={["Ticket (adult, one way)", "smartEX (JR)", "Child (6–11)", "Japan Bullet Train"]}
          verdict={["¥13,970 Nozomi reserved", "¥6,980", `From ${JBT_TOKYO_KYOTO_FROM}`]}
          rows={[
            ["Nozomi, reserved seat", "¥13,970", "¥6,980", `JR fare + ${JBT_FEE}`],
            ["Hikari / Kodama, reserved seat", "¥13,650", "¥6,820", `JR fare + ${JBT_FEE}`],
            ["Mt. Fuji side seat", "Choose seat E yourself", "—", `${JBT_OPTION_FUJI} option`],
            ["Seat with oversized baggage area", "No extra charge", "—", `${JBT_OPTION_BAGGAGE} option`],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED} — {ext(SMARTEX_PDF, "smartEX reserved-seat price list")} (as of 1 April 2025,
          regular season); {ext(jbtSources.tokyoKyoto, "Japan Bullet Train, Tokyo to Kyoto")};{" "}
          {ext(jbtSources.terms, "Japan Bullet Train terms §2")}. Journey times, the night bus and JR Pass rules are in{" "}
          <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto: price, time and cheapest way</Link>.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>How and when</span>
        <h2 className={styles.sectionTitle}>How Do You Book a Shinkansen From Tokyo to Kyoto, and When?</h2>
        <p className={styles.bodyText}>
          <strong>A month ahead for New Year, Golden Week, cherry blossom and autumn leaves in Kyoto; a few days ahead
          otherwise.</strong> With 154 trains a day, a seat is usually there, but two seats together, the Mt. Fuji side
          and the baggage seats are what run out first. Japan Bullet Train&apos;s own site recommends booking early for
          the New Year holiday.
        </p>
        <FactTable
          head={["Step", "smartEX (JR)", "Japan Bullet Train"]}
          rows={[
            ["Request", "Pre-sale request from 5:30 one year ahead, confirmed after 8:00 one month ahead (not guaranteed)", "Up to 5 months ahead"],
            ["Booking made", "By you, from 10:00 JST one month ahead", "By the agent, from 10:00 JST one month ahead"],
            ["Confirmation", "Immediate", "QR code within 24 h of arranging (usually sooner)"],
            ["Same day", "Yes", "Orders 00:00–21:00 JST"],
            ["Cancellation", "JR refund rules", "Free before the QR code; then 20% of ticket + fee"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED} — {ext(jbtSources.faq, "Japan Bullet Train FAQ")};{" "}
          {ext(jbtSources.cancellation, "cancellation policy")};{" "}
          {ext("https://smart-ex.jp/en/product/plan/service/", "smartEX Service")} (pre-sale requests), read 2026-12-12.
        </p>
        <TokyoKyotoBuyButtons />
        <p className={styles.bodyText}>
          Booking it yourself on smartEX means registering first with a card that passes 3-D Secure; the sign-up, the
          cards that work and QR or IC card boarding are in our{" "}
          <Link href="/guides/transport/smartex-guide">smartEX guide for tourists</Link>, and{" "}
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online">how to book shinkansen tickets
          online</Link> compares every booking site on fees and ticket pickup.
        </p>
        <HotelStayBlock city="kyoto" as="h3" />
      </section>

      <TokyoKyotoPeakDates />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Boarding</span>
        <h2 className={styles.sectionTitle}>How Do You Board With a QR Code at Tokyo Station?</h2>
        <p className={styles.bodyText}>
          <strong>Scan it at a shinkansen gate marked with a QR symbol, and again at Kyoto.</strong> The Tokaido
          Shinkansen is one of the lines where Japan Bullet Train&apos;s QR code works as the ticket, so there is no
          paper to collect. Board at Tokyo or Shinagawa — both are on the Japan Bullet Train route list. A missed reserved train leaves you a
          non-reserved seat on a later train the same day.
        </p>
        <p className={styles.bodyText}>
          Going the other way? The <Link href="/guides/transport/kyoto-to-tokyo-shinkansen">Kyoto to Tokyo
          shinkansen</Link> guide covers the eastbound trip with the same fares. Still choosing between the train, the
          night bus and a flight? <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto: every way to travel
          compared</Link> sets them side by side.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>The Kyoto end</span>
        <h2 className={styles.sectionTitle}>Which Train Should You Book for Your Kyoto Plan?</h2>
        <p className={styles.bodyText}>
          <strong>A morning Nozomi for an overnight stay, the first train for a day trip.</strong> On JR Central&apos;s
          timetable for 21 December 2026, the 08:00 Nozomi reaches Kyoto at 10:15, leaving the afternoon for the first
          day of our <Link href="/guides/attractions/kyoto-2-day-itinerary">Kyoto 2-day itinerary</Link>. For a{" "}
          <Link href="/guides/attractions/kyoto-day-trip-from-tokyo">Kyoto day trip from Tokyo</Link>, the 06:00 Nozomi
          reaches Kyoto at 08:08, and two reserved seats make the round trip ¥27,940. On a week covering three cities, the{" "}
          <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary">Tokyo Kyoto Osaka 7-day itinerary</Link>{" "}
          puts this train on Day 4, as does the 9-day{" "}
          <Link href="/guides/attractions/japan-first-time-itinerary">first-time Japan itinerary</Link>. Pick the hotel
          area before the train: our{" "}
          <Link href="/guides/attractions/where-to-stay-in-kyoto">where to stay in Kyoto</Link> guide compares Kyoto
          Station, Shijo and Gion.
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-tokyokyoto-bottom"
        href={jbtUrls.tokyoKyoto}
        label="Check Tokyo → Kyoto trains on Japan Bullet Train →"
        heading="Book the Tokyo → Kyoto seat"
      >
        Choose the train and seat option now; the QR code arrives by email once your seat is secured.
      </InboundCta>
    </InboundGuideShell>
  );
}
