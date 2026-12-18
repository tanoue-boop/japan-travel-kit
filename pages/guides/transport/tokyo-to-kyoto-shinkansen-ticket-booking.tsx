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
import Stay22Map from "../../../components/Stay22Map";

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
 */

const ROUTE = "/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking";
const CHECKED = checkedLabel(INBOUND_CHECKED);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";

const TITLE = "Tokyo to Kyoto Shinkansen Ticket Booking | Japan Travel Kit";
const DESCRIPTION =
  "Tokyo to Kyoto shinkansen ticket booking: ¥13,970 reserved on JR's smartEX, from ¥16,550 via Japan Bullet Train in English, when seats open, QR boarding.";

const faq: Faq[] = [
  {
    q: "How much is a Tokyo to Kyoto shinkansen ticket?",
    a: `¥13,970 for a reserved Nozomi seat and ¥13,650 for a Hikari on JR's smartEX (adult, regular season; child ¥6,980 / ¥6,820). Japan Bullet Train's Tokyo–Kyoto page shows fares from ${JBT_TOKYO_KYOTO_FROM}; its terms add a ${JBT_FEE} ticketing fee per person per one-way trip to the JR fare. Checked ${CHECKED}.`,
  },
  {
    q: "How far in advance can I book Tokyo to Kyoto shinkansen tickets?",
    a: "Seats go on sale one month before departure at 10:00 JST. Japan Bullet Train accepts requests up to 5 months ahead and starts booking them at that time; JR's own smartEX sells from the same day.",
  },
  {
    q: "Can I book a Tokyo to Kyoto shinkansen ticket on the day?",
    a: "Yes. Trains run from about 06:00 to 21:24 from Tokyo, 154 a day. Japan Bullet Train takes same-day orders between 00:00 and 21:00 JST for trains at least an hour later (from 11:00 if you order before 10:00), and station machines sell to the last train.",
  },
  {
    q: "Do I need a paper ticket for the Tokyo to Kyoto shinkansen?",
    a: "No. The Tokaido Shinkansen takes QR codes at gates marked with a QR symbol, so a Japan Bullet Train booking is scanned at Tokyo or Shinagawa and again at Kyoto.",
  },
  {
    q: "Which side is Mt. Fuji on from Tokyo to Kyoto?",
    a: `The right-hand side going west: seat E in a standard car, D in the Green Car. Japan Bullet Train sells a Mt. Fuji side seat option for ${JBT_OPTION_FUJI} per person.`,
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
      crumb="Tokyo–Kyoto Ticket Booking"
      h1={<>Tokyo to Kyoto Shinkansen Ticket Booking: <br />Price, When to Book and How to Board</>}
      subtitle="Where to buy the ticket, what each channel charges, when seats open, and what you show at the gate."
      badges={[`Checked ${CHECKED}`, "smartEX fares", "QR boarding"]}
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
              <p className={styles.verdictStatLabel}>Japan Bullet Train</p>
              <p className={styles.verdictStatValue}>From {JBT_TOKYO_KYOTO_FROM}</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Trains a day</p>
              <p className={styles.verdictStatValue}>154, 06:00–21:24</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            For <strong>Tokyo to Kyoto shinkansen ticket booking</strong>, JR&apos;s own smartEX sells a reserved Nozomi
            seat for ¥13,970 (Hikari ¥13,650) from one month before departure, and you book it yourself at 10:00 JST
            on sale day. <strong>Japan Bullet Train</strong> takes the request in English up to 5 months ahead, books it
            at that moment and emails a QR code you scan at the Tokyo and Kyoto gates; its route page starts at{" "}
            {JBT_TOKYO_KYOTO_FROM}. Pay the difference if you want the seat (Mt. Fuji side, baggage space) secured for
            you without opening a JR account. Checked {CHECKED}.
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

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Prices</span>
        <h2 className={styles.sectionTitle}>How Much Is a Tokyo to Kyoto Shinkansen Ticket?</h2>
        <p className={styles.bodyText}>
          <strong>¥13,970 for a reserved Nozomi seat at the JR fare.</strong> The Hikari is ¥320 less and about 25
          minutes slower. Through an agent, the JR fare is the same and a ticketing fee of {JBT_FEE} per person per
          one-way trip is added — the from-price on Japan Bullet Train&apos;s route page is {JBT_TOKYO_KYOTO_FROM}.
        </p>
        <FactTable
          head={["Ticket (adult, one way)", "smartEX (JR)", "Child (6–11)", "Japan Bullet Train"]}
          verdict={["Nozomi reserved", "¥13,970", "¥6,980", `From ${JBT_TOKYO_KYOTO_FROM}`]}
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
        <span className={styles.sectionLabel}>When</span>
        <h2 className={styles.sectionTitle}>When Should You Book Tokyo to Kyoto Tickets?</h2>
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
        <p className={styles.bodyText}>
          Booking it yourself on smartEX means registering first with a card that passes 3-D Secure; the sign-up, the
          cards that work and QR or IC card boarding are in our{" "}
          <Link href="/guides/transport/smartex-guide">smartEX guide for tourists</Link>.
        </p>
      </section>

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
          shinkansen</Link> guide covers the eastbound trip, and{" "}
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online">how to book shinkansen tickets
          online</Link> compares every booking site.
        </p>
        <Stay22Map place="kyotoStation" />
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
