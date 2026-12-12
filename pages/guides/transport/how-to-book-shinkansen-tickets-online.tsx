import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_OPTION_WINDOW,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../lib/inbound-partners";
import { FactTable, InboundCta, InboundGuideShell, InboundLink, ext, note, type Faq, type Related } from "../../../components/InboundGuide";

/**
 * How to book shinkansen tickets online — added 11 Dec 2026 (task jtk-20261211-A48) for
 * "book shinkansen tickets online". The main button is Japan Bullet Train (Inbound Platform
 * Corp., an official agent contracted with JR East, Central, West and Kyushu); JR's own sites
 * are named as the cheaper route, because they are.
 *
 * Read on 11 Dec 2026:
 *  - japan-bullettrain.com terms §2 (ticketing fee ¥1,830–¥3,430 per person per one-way,
 *    seat options ¥700 / ¥1,000 / ¥1,500, overseas payment fee), FAQ and home page (5-month
 *    requests, arranging from 10:00 JST one month ahead, QR within 24 h of arranging, up to 4
 *    legs, 8 languages, no rail account, payment methods, 8:00–23:00 JST support, 20%
 *    cancellation fee after the QR code), /tokyo-to-kyoto (from ¥16,550). See
 *    lib/inbound-partners.ts.
 *  - smart-ex.jp reserved-seat price list PDF ("As of April 1, 2025"): Tokyo–Kyoto Nozomi
 *    ¥13,970, Hikari ¥13,650 (adult, regular season).
 *  - smart-ex.jp/en/entraining/oversized-baggage/: oversized-baggage seats cannot be
 *    requested before sale and are booked on the sale date, one month before departure.
 * Not stated: the overseas payment fee (no amount published) and any JR site's account rules
 * beyond "you need one" (Japan Bullet Train advertises "no rail account required").
 */

const ROUTE = "/guides/transport/how-to-book-shinkansen-tickets-online";
const CHECKED = checkedLabel(INBOUND_CHECKED);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const SMARTEX_BAGGAGE = "https://smart-ex.jp/en/entraining/oversized-baggage/";

const TITLE = "Book Shinkansen Tickets Online (2026) | Japan Travel Kit";
const DESCRIPTION =
  "How to book shinkansen tickets online: JR's own sites (smartEX ¥13,970 Tokyo–Kyoto) or Japan Bullet Train, an agent adding a ¥1,830–¥3,430 fee per person.";

const faq: Faq[] = [
  {
    q: "Can I book shinkansen tickets online before I arrive in Japan?",
    a: `Yes. JR's own sites (smartEX for the Tokaido, Sanyo and Kyushu Shinkansen, JR-EAST Train Reservation and JR-WEST ONLINE TRAIN RESERVATION for their lines) open seats one month before departure. Japan Bullet Train, an official agent, takes requests up to 5 months ahead and starts booking at 10:00 JST one month before your travel date. Checked ${CHECKED}.`,
  },
  {
    q: "Is Japan Bullet Train legit?",
    a: `It is run by Inbound Platform Corp. and describes itself as an official shinkansen ticket agent directly contracted with JR East, JR Central, JR West and JR Kyushu, booking through JR's own systems. It is independent of JR, so it charges a ticketing fee of ${JBT_FEE} per person per one-way journey on top of the JR fare. If no seats are available it refunds in full.`,
  },
  {
    q: "Is it cheaper to book on the official JR site?",
    a: `Yes. On smartEX a reserved Nozomi seat from Tokyo to Kyoto is ¥13,970 (regular season, adult). Japan Bullet Train's Tokyo–Kyoto page shows fares from ${JBT_TOKYO_KYOTO_FROM}, and its terms add a ${JBT_FEE} ticketing fee per person per one-way trip. You pay the agent for English support, one order across JR companies and a booking made for you at 10:00 on sale day.`,
  },
  {
    q: "How do I get the ticket after booking online?",
    a: "On the Tokaido, Sanyo and Kyushu Shinkansen a QR code is scanned at the ticket gate. On other lines (routes booked through Eki-net or e5489) the QR code is exchanged for paper tickets at a JR reserved-seat ticket machine or ticket office before boarding.",
  },
  {
    q: "Can I cancel a shinkansen ticket booked through Japan Bullet Train?",
    a: "Free before the QR code is issued. After that, Tokaido, Sanyo and Kyushu bookings can be cancelled up to 1 hour before departure and paper-ticket routes up to 2 days before, with a 20% fee on the ticket price plus ticketing fee; seat-option fees and the overseas payment fee are not refunded.",
  },
];

const related: Related[] = [
  { href: "/guides/transport/smartex-guide", title: "smartEX Guide 2026: Register, Book, Board" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "Shinkansen Oversized Baggage Reservation: Seats & ¥1,000 Rule" },
  { href: "/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "Tokyo to Kyoto Shinkansen Ticket Booking (2026)" },
  { href: "/guides/transport/shinkansen-guide", title: "Shinkansen Guide 2026: Tickets, Passes & Tips for First-Timers" },
  { href: "/guides/transport/tokyo-to-kyoto", title: "Tokyo to Kyoto 2026: Shinkansen Price, Time and Cheapest Way" },
  { href: "/guides/transport/tokyo-to-osaka-shinkansen", title: "Tokyo to Osaka Shinkansen 2026: Price, Time & Tickets" },
  { href: "/guides/transport/jr-pass-guide", title: "JR Pass Price 2026: New Prices from Oct 1 (¥53,000 7-Day)" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function HowToBookShinkansenOnlinePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideShell
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Book Shinkansen Online"
      h1={<>How to Book Shinkansen Tickets Online: <br />JR Sites vs Japan Bullet Train</>}
      subtitle="Where to book, what each option costs, when seats open, and how the ticket reaches you — so you can reserve before you fly."
      badges={[`Checked ${CHECKED}`, "JR fares from smartEX", "Agent fees from its own terms"]}
      updated={updated}
      faq={faq}
      related={related}
    >
      <div className={styles.verdictBox}>
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>Quick Answer</span>
        </div>
        <div className={styles.verdictBody}>
          <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Seats go on sale</p>
              <p className={styles.verdictStatValue}>1 month ahead, 10:00 JST</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Cheapest online</p>
              <p className={styles.verdictStatValue}>JR&apos;s own sites</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Easiest in English</p>
              <p className={styles.verdictStatValue}>Agent, +{JBT_FEE}</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            You can <strong>book shinkansen tickets online</strong> in two ways. JR&apos;s own sites — smartEX for the
            Tokaido, Sanyo and Kyushu lines, JR-EAST Train Reservation and JR-WEST ONLINE TRAIN RESERVATION for the
            rest — sell at the JR fare (¥13,970 for a reserved Nozomi seat from Tokyo to Kyoto on smartEX), but you need
            an account on each and you book the seat yourself on sale day. <strong>Japan Bullet Train</strong>, an
            official ticket agent contracted with JR East, Central, West and Kyushu, takes your request up to 5 months
            ahead in 8 languages, books it from 10:00 JST one month before, and emails a QR code; it adds a ticketing
            fee of {JBT_FEE} per person per one-way journey. Checked {CHECKED}.
          </p>
        </div>
      </div>

      <InboundCta
        placement="a48-jbt-online-top"
        href={jbtUrls.home}
        label="Search shinkansen tickets on Japan Bullet Train →"
        heading="Book in English, get a QR code"
        more={[
          { href: jbtUrls.tokyoKyoto, label: "Tokyo → Kyoto" },
          { href: jbtUrls.tokyoOsaka, label: "Tokyo → Osaka" },
          { href: jbtUrls.booking, label: "How booking works" },
        ]}
      >
        One order covers up to 4 connecting trains across JR companies, with no rail account. Pay by Visa,
        Mastercard, AmEx, JCB, Diners, Apple Pay, Google Pay, Alipay or WeChat Pay; if no seat can be secured you
        get a full refund. Support answers 8:00–23:00 Japan time.
      </InboundCta>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Compare</span>
        <h2 className={styles.sectionTitle}>Where Can You Book Shinkansen Tickets Online?</h2>
        <p className={styles.bodyText}>
          <strong>On the JR company&apos;s own site for the cheapest fare, or through an official agent for one order in
          English.</strong> Each JR site sells its own lines, so a Tokyo → Kyoto → Kanazawa trip touches two of them.
          The agent books through the same JR systems and charges a fee for doing it.
        </p>
        <FactTable
          head={["Option", "What it sells", "Price", "When you can book", "Ticket"]}
          verdict={["JR sites cheapest; agent simplest", "Same JR fare underneath", "Opens 1 month ahead", "QR code either way on Tokaido"]}
          rows={[
            ["smartEX (JR Central / West / Kyushu)", "Tokaido, Sanyo, Kyushu Shinkansen", "JR fare — Tokyo–Kyoto Nozomi ¥13,970 reserved", "From 1 month before", "Ticketless boarding, or collect a paper ticket"],
            ["JR-EAST Train Reservation / JR-WEST ONLINE", "Each company's own lines", "JR fare for its routes", "From 1 month before", "Collect at a JR machine or office"],
            ["Japan Bullet Train (agent)", "Shinkansen and limited express on JR East, Central, West and Kyushu", `JR fare + ${JBT_FEE} per person per one-way; Tokyo–Kyoto from ${JBT_TOKYO_KYOTO_FROM}`, "Request up to 5 months ahead; booked from 10:00 JST 1 month before", "QR at the gate (Tokaido / Sanyo / Kyushu) or exchanged for paper tickets"],
            ["Station ticket machine / office", "Everything, on the day or ahead", "JR fare (window price)", "From 1 month before", "Paper ticket"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED}. Sources: {ext(SMARTEX_PDF, "smartEX reserved-seat price list")} (as of 1 April
          2025; Tokyo–Kyoto Nozomi ¥13,970, Hikari ¥13,650); {ext(jbtSources.terms, "Japan Bullet Train terms, section 2")}{" "}
          (fees); {ext(jbtSources.faq, "Japan Bullet Train FAQ")} (booking window, ticket types);{" "}
          {ext(jbtSources.tokyoKyoto, "Japan Bullet Train, Tokyo to Kyoto")} (from {JBT_TOKYO_KYOTO_FROM}).
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Official JR</span>
        <h2 className={styles.sectionTitle}>Is the Official JR Site Cheaper Than an Agent?</h2>
        <p className={styles.bodyText}>
          <strong>Yes — the JR sites charge the JR fare and nothing else.</strong> smartEX lists a reserved Nozomi seat
          from Tokyo to Kyoto at ¥13,970 and a Hikari at ¥13,650 for an adult in the regular season. Japan Bullet
          Train&apos;s own Tokyo–Kyoto page shows fares from {JBT_TOKYO_KYOTO_FROM}, about ¥2,580 more than the smartEX
          Nozomi figure; its terms put the ticketing fee at {JBT_FEE} per person per one-way trip, depending on the
          language version of the site you book on. For two people on a return trip that fee is paid four times.
        </p>
        <p className={styles.bodyText}>
          What the JR sites ask of you: an account on each one, booking at sale time yourself (seats open one month
          ahead, and smartEX will not take an oversized-baggage seat as an advance request — see{" "}
          {ext(SMARTEX_BAGGAGE, "smartEX, taking baggage onboard")}), and working out which company sells which leg.
          If that is fine, book direct. The fares and trains for the main routes are in our{" "}
          <Link href="/guides/transport/shinkansen-guide">shinkansen guide</Link>.
        </p>
        <p className={styles.bodyText}>
          For the Tokaido, Sanyo and Kyushu lines that JR site is smartEX: free to join with a Visa, Mastercard, JCB,
          AmEx, Diners or Discover card that passes 3-D Secure, boarding by QR code or IC card, and paper ticket pickup
          ending on 31 March 2027. Registration, card problems and boarding step by step are in our{" "}
          <Link href="/guides/transport/smartex-guide">smartEX guide for tourists</Link>.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Agent</span>
        <h2 className={styles.sectionTitle}>What Do You Get for the Japan Bullet Train Fee?</h2>
        <p className={styles.bodyText}>
          <strong>A person books the seat for you, in your language, the moment it goes on sale.</strong> You send the
          request up to 5 months ahead; the agent starts arranging at 10:00 JST on the day one month before travel
          and emails a QR code once seats are secured (within 24 hours of starting, usually sooner). If the train is
          full, it contacts you to reschedule or refunds in full.
        </p>
        <FactTable
          head={["Feature", "Japan Bullet Train", "Source"]}
          rows={[
            ["Ticketing fee", `${JBT_FEE} per person, per one-way journey (tax included)`, "Terms §2"],
            ["Seat options", `Window or aisle ${JBT_OPTION_WINDOW}; Mt. Fuji side ${JBT_OPTION_FUJI}; oversized baggage space ${JBT_OPTION_BAGGAGE} (per person; refunded if not secured)`, "Terms §2"],
            ["Overseas payment fee", "Charged on top; amount not published", "Terms §2"],
            ["Booking window", "Request up to 5 months ahead; arranged from 10:00 JST one month before", "FAQ"],
            ["Same-day trains", "Orders 00:00–21:00 JST, subject to seats", "FAQ"],
            ["One order", "Up to 4 connecting trains; no rail account; 8 languages", "Home page"],
            ["Cancellation", "Free before the QR code; then 20% of ticket + fee; options not refunded", "FAQ, terms"],
            ["JR Pass", "Not sold — single tickets only", "FAQ"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED} — {ext(jbtSources.terms, "terms and conditions")},{" "}
          {ext(jbtSources.faq, "FAQ")}, {ext(jbtSources.cancellation, "cancellation policy")}.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <InboundLink href={jbtUrls.booking}>See how Japan Bullet Train booking works →</InboundLink>
        </div>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Timing</span>
        <h2 className={styles.sectionTitle}>When Should You Book Shinkansen Tickets?</h2>
        <p className={styles.bodyText}>
          <strong>On the day seats open, one month before, for New Year, Golden Week, cherry-blossom weeks and any
          trip with a big suitcase.</strong> Outside those weeks a seat on the Tokaido line is usually there a few days
          ahead, and Japan Bullet Train takes same-day orders from 00:00 to 21:00 JST. Bags of 160–250 cm need a
          seat with an oversized baggage area on the Tokaido, Sanyo and Kyushu lines — those seats are few, so they go
          first; our <Link href="/guides/transport/shinkansen-seat-reservation-luggage">shinkansen oversized baggage
          reservation</Link> guide covers them.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Tickets</span>
        <h2 className={styles.sectionTitle}>How Do You Board With an Online Ticket?</h2>
        <p className={styles.bodyText}>
          <strong>Scan the QR code at the gate on the Tokaido, Sanyo and Kyushu Shinkansen; exchange it for paper
          tickets everywhere else.</strong> Routes booked through Eki-net or e5489 (JR East and JR West lines, and
          limited express trains) need the QR code turned into paper tickets at a JR reserved-seat ticket machine or a
          ticket office before you board, and not every station can do it — the order page lists where. A missed
          reserved train leaves you a non-reserved seat on a later train that day.
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-online-bottom"
        href={jbtUrls.home}
        label="Book shinkansen tickets on Japan Bullet Train →"
        heading="Ready to book?"
      >
        Send the request now; seats are booked from 10:00 JST one month before your train, and you get a full
        refund if none can be secured.
      </InboundCta>
    </InboundGuideShell>
  );
}
