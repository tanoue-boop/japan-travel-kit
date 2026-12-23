import Head from "next/head";
import Link from "next/link";
import { hreflangLinks } from "../../../components/Hreflang";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import fares from "../../../data/jr-fares.json";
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
 * Shinkansen tickets: how to book online — added 11 Dec 2026 (task jtk-20261211-A48) for
 * "book shinkansen tickets online"; reworked 17 Dec 2026 (task jtk-20261217-R04) for
 * "shinkansen tickets" (1st title change). The main button is Japan Bullet Train (Inbound
 * Platform Corp., an official agent contracted with JR East, Central, West and Kyushu); JR's
 * own sites are named as the cheaper route, because they are.
 *
 * Read on 11 Dec 2026 (see lib/inbound-partners.ts): japan-bullettrain.com terms §2, FAQ, home
 * page and /tokyo-to-kyoto (from ¥16,550). The ¥1,830–¥3,430 ticketing fee in terms §2 was read
 * again on 17 Dec 2026 (unchanged).
 *
 * Read on 17 Dec 2026 (node fetch, .r04-1217tmp/):
 *  - smart-ex.jp reserved and non-reserved price list PDFs ("As of April 1, 2025"): Tokyo–Kyoto
 *    Nozomi ¥13,970, Hikari ¥13,650 reserved, ¥13,320 non-reserved (adult, regular season).
 *  - smart-ex.jp/en/entraining/oversized-baggage/: oversized-baggage seats cannot be requested
 *    before sale; book them on the sale date, one month before departure; none in non-reserved.
 *  - global.jr-central.co.jp/en/info/oversized-baggage/: 161–250 cm (three sides) needs a seat
 *    with an oversized baggage area on the Tokaido-Sanyo-Kyushu Shinkansen, no extra charge;
 *    ¥1,000 baggage fee without a reservation; over 250 cm not allowed; bookable on smartEX,
 *    JR-WEST ONLINE TRAIN RESERVATION, JR-KYUSHU Train Reservation, machines and ticket offices.
 *  - global.jr-central.co.jp/en/goldenroute/shinkansen/: non-reserved cars Nozomi 1–2, Hikari
 *    1–5, Kodama 1–6 & 13–16; a missed reserved train → non-reserved section of a later train
 *    the same day; Smart EX app only in some countries, website elsewhere; free membership.
 *  - westjr.co.jp/global/en/ticket/overview/ and /howto/train-reservation/receive/: booking from
 *    10:00 JST one month before, credit card, tickets collected at JR West / Shikoku / Kyushu
 *    stations and designated JR Central and JR East stations; physical card needed; discounted
 *    tickets at a machine need an IC-chip passport.
 *  - jrkyushu.co.jp/english/train_reservation/service/ and /english/faq/tr.html: 05:30–23:00 JST,
 *    from 10:00 one month before, credit card, regular-price tickets only, Kyushu / Nishi Kyushu /
 *    Sanyo / Tokaido Shinkansen and JR Kyushu / JR-West limited expresses, collected at JR Kyushu
 *    (or JR West) stations with the card, reservation no. and identification no.
 *  - jreast.co.jp/en/multi/ticket/guide.html: JR-EAST Train Reservation sells from Japan and
 *    abroad; pickup at reserved-seat ticket machines with passport readers or Travel Service
 *    Centers.
 *  - Klook: product pages answer 403 to automated reads; no fee rate or price is written here.
 * The fare table reads data/jr-fares.json (reference values; the train named in each row is the
 * one the figure belongs to).
 */

const ROUTE = "/guides/transport/how-to-book-shinkansen-tickets-online";
const CHECKED = checkedLabel(INBOUND_CHECKED);
const LAST_CHECKED = "2026-12-17";
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const SMARTEX_PDF_NR = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const SMARTEX_BAGGAGE = "https://smart-ex.jp/en/entraining/oversized-baggage/";
const JRC_BAGGAGE = "https://global.jr-central.co.jp/en/info/oversized-baggage/";
const JRC_GOLDEN = "https://global.jr-central.co.jp/en/goldenroute/shinkansen/";
const JRW_OVERVIEW = "https://www.westjr.co.jp/global/en/ticket/overview/";
const JRW_RECEIVE = "https://www.westjr.co.jp/global/en/howto/train-reservation/receive/";
const JRK_SERVICE = "https://www.jrkyushu.co.jp/english/train_reservation/service/";
const JRE_GUIDE = "https://www.jreast.co.jp/en/multi/ticket/guide.html";

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const seg = (id: string) => {
  const s = fares.segments.find((x) => x.id === id);
  if (!s) throw new Error(`jr-fares.json: missing segment ${id}`);
  return s;
};
const hm = (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`;
const TOKYO_KYOTO = seg("tokyo-kyoto");
const FARE_ROWS = [TOKYO_KYOTO, seg("tokyo-shin-osaka"), seg("tokyo-hiroshima")];
const TK = yen(TOKYO_KYOTO.fareYen);

const TITLE = "Shinkansen Tickets: Book Online in 2026 | Japan Travel Kit";
const NAME = "Shinkansen Tickets: Book Online in 2026";
const DESCRIPTION = `Shinkansen tickets go on sale 1 month ahead. Tokyo–Kyoto: ${TK} reserved. Book in English on smartEX, JR East, JR West, JR Kyushu or Japan Bullet Train.`;

const faq: Faq[] = [
  {
    q: "Can I book Shinkansen tickets online before I arrive in Japan?",
    a: `Yes. smartEX (Tokaido, Sanyo and Kyushu Shinkansen), JR-EAST Train Reservation, JR-WEST ONLINE TRAIN RESERVATION and JR-KYUSHU Train Reservation all work in English with an overseas credit card and open seats from 10:00 JST one month before departure. Japan Bullet Train, an official agent, takes requests up to 5 months ahead and books them on sale day. Checked ${LAST_CHECKED}.`,
  },
  {
    q: "How much is a Shinkansen ticket?",
    a: `A reserved ordinary-car seat from Tokyo to Kyoto on the Nozomi is ${TK} one way for an adult in the regular season, and a non-reserved seat is ¥13,320 (smartEX price lists, as of 1 April 2025). Tokyo–Shin-Osaka is ${yen(seg("tokyo-shin-osaka").fareYen)} on the Hikari and Tokyo–Hiroshima ${yen(seg("tokyo-hiroshima").fareYen)}. JR's own sites charge no booking fee.`,
  },
  {
    q: "Is Japan Bullet Train legit?",
    a: `It is run by Inbound Platform Corp. and describes itself as an official Shinkansen ticket agent directly contracted with JR East, JR Central, JR West and JR Kyushu, booking through JR's own systems. It is independent of JR, so it charges a ticketing fee of ${JBT_FEE} per person per one-way journey on top of the JR fare. If no seats are available it refunds in full.`,
  },
  {
    q: "Do I need to reserve a seat for a big suitcase on the Shinkansen?",
    a: "Yes, on the Tokaido, Sanyo and Kyushu Shinkansen, if the three sides add up to 161–250 cm: book a seat with an oversized baggage area (no extra charge). Without one you pay a ¥1,000 baggage fee on board, and bags over 250 cm are not allowed. On smartEX these seats can only be booked on sale day, one month before.",
  },
  {
    q: "Can I cancel a Shinkansen ticket booked through Japan Bullet Train?",
    a: "Free before the QR code is issued. After that, Tokaido, Sanyo and Kyushu bookings can be cancelled up to 1 hour before departure and paper-ticket routes up to 2 days before, with a 20% fee on the ticket price plus ticketing fee; seat-option fees and the overseas payment fee are not refunded.",
  },
];

const related: Related[] = [
  { href: "/guides/transport/smartex-guide", title: "SmartEX in English (2026): Foreign Cards" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "Shinkansen Luggage Rules 2026: 160–250 cm Needs a Seat" },
  { href: "/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "Tokyo to Kyoto Shinkansen Price & Booking 2026: ¥13,970" },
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
      crumb={NAME}
      h1={<>Shinkansen Tickets: <br />Book Online in 2026</>}
      subtitle="Six ways to book, what a ticket costs, reserved or non-reserved, and the big-suitcase rule — so you can reserve before you fly."
      badges={[`Checked ${LAST_CHECKED}`, "JR fares from smartEX", "Rules from JR's own sites"]}
      updated={updated}
      faq={faq}
      related={related}
    >
      {/* ko / zh-tw / zh-cn / th editions added 23 Dec 2026 (jtk-20261224-TR03). */}
      <Head>{hreflangLinks(ROUTE)}</Head>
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
              <p className={styles.verdictStatLabel}>Tokyo → Kyoto</p>
              <p className={styles.verdictStatValue}>{TK} reserved</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Easiest in English</p>
              <p className={styles.verdictStatValue}>Agent, +{JBT_FEE}</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>Shinkansen tickets</strong> go on sale online from 10:00 JST one month before the travel date, and a
            reserved Nozomi seat from Tokyo to Kyoto costs {TK} one way (adult, regular season) on JR&apos;s own smartEX.
            You can buy them in English before you reach Japan on four JR sites — smartEX, JR-EAST Train Reservation,
            JR-WEST ONLINE TRAIN RESERVATION and JR-KYUSHU Train Reservation — with no booking fee, or through{" "}
            <strong>Japan Bullet Train</strong>, an official agent that takes requests up to 5 months ahead and adds{" "}
            {JBT_FEE} per person per one-way trip. Checked {LAST_CHECKED}.
          </p>
        </div>
      </div>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Compare</span>
        <h2 className={styles.sectionTitle}>Where Can You Buy Shinkansen Tickets Online?</h2>
        <p className={styles.bodyText}>
          <strong>On the JR company&apos;s own site for the JR fare with no fee, or through an agent for one order in
          English.</strong> Each JR site sells its own lines, so a Tokyo → Kyoto → Kanazawa trip can touch two of them;
          the agents book through the same JR systems and charge for it.
        </p>
        <FactTable
          head={["Option", "Lines", "English", "Before arrival?", "Fee on top of fare", "How you get the ticket"]}
          verdict={[
            "Tokaido / Sanyo / Kyushu: smartEX; one order in English: Japan Bullet Train",
            "Each JR site sells its own area",
            "All six",
            "Yes, all six",
            "JR sites ¥0",
            "QR at the gate on Tokaido / Sanyo / Kyushu; paper elsewhere",
          ]}
          rows={[
            ["smartEX (JR Central / West / Kyushu)", "Tokaido, Sanyo, Kyushu Shinkansen", "Yes (app in some countries, website everywhere)", "Yes — free membership, overseas card; pre-sale requests from 1 year ahead", "None", "QR code at the gate; paper pickup ends 31 Mar 2027"],
            ["JR-EAST Train Reservation", "JR East Shinkansen and limited expresses", "Yes", "Yes — from Japan and abroad", "None", "Collect at reserved-seat machines with passport readers or Travel Service Centers"],
            ["JR-WEST ONLINE TRAIN RESERVATION", "JR West trains incl. Sanyo and Hokuriku Shinkansen", "Yes", "Yes — credit card", "None", "Collect at JR West, Shikoku, Kyushu and designated JR Central / East stations; bring the card you paid with"],
            ["JR-KYUSHU Train Reservation", "Kyushu, Nishi Kyushu, Sanyo, Tokaido Shinkansen; JR Kyushu / West limited expresses", "Yes", "Yes — bookable 05:30–23:00 JST, regular fares only", "None", "Collect at JR Kyushu (or JR West) stations with card + reservation no."],
            ["Japan Bullet Train (agent)", "Shinkansen and limited expresses of JR East, Central, West, Kyushu", "8 languages", "Yes — request up to 5 months ahead", `${JBT_FEE} per person per one-way`, "QR at the gate (Tokaido / Sanyo / Kyushu) or exchanged for paper"],
            ["Klook (agent)", "Shinkansen tickets on its Japan Rail pages", "Yes", "Yes", "Service fee shown at checkout", "As stated on the product page"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {LAST_CHECKED}. Sources: {ext(JRC_GOLDEN, "JR Central, Tokaido Shinkansen guide")} (smartEX);{" "}
          {ext(JRE_GUIDE, "JR East, ticket purchasing guide")}; {ext(JRW_OVERVIEW, "JR-WEST ONLINE TRAIN RESERVATION")}{" "}
          and {ext(JRW_RECEIVE, "receiving your ticket")}; {ext(JRK_SERVICE, "JR-KYUSHU Train Reservation")};{" "}
          {ext(jbtSources.terms, "Japan Bullet Train terms, section 2")} and {ext(jbtSources.faq, "FAQ")}.
        </p>

        <InboundCta
          placement="a48-jbt-online-top"
          href={jbtUrls.home}
          label="Search Shinkansen tickets on Japan Bullet Train →"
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

        <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
          Booking the Tokaido line yourself? Registration, card checks and QR boarding are in our{" "}
          <Link href="/guides/transport/smartex-guide">SmartEX in English</Link> guide. For Tokyo → Kyoto only — trains,
          seats and the Mt. Fuji side — see{" "}
          <Link href="/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking">Tokyo to Kyoto Shinkansen ticket booking</Link>.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Fares</span>
        <h2 className={styles.sectionTitle}>How Much Is a Shinkansen Ticket?</h2>
        <p className={styles.bodyText}>
          <strong>{TK} from Tokyo to Kyoto on a reserved Nozomi seat</strong>, one way, adult, regular season — the
          same JR fare on every JR site. Children aged 6–11 pay about half. The price is two parts — a basic fare ticket
          plus a Shinkansen (super express) ticket for a reserved or non-reserved seat — which is why a paper booking
          prints two tickets ({ext(JRE_GUIDE, "JR East ticket guide")}).
        </p>
        <FactTable
          head={["Route (one way)", "Train", "Reserved ordinary seat", "Time"]}
          verdict={["Tokyo → Kyoto", TOKYO_KYOTO.train, TK, hm(TOKYO_KYOTO.minutes)]}
          rows={FARE_ROWS.map((s) => [`${s.from} → ${s.to}`, s.train, yen(s.fareYen), hm(s.minutes)])}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {LAST_CHECKED}. Regular-season adult fares; source: {ext(SMARTEX_PDF, "smartEX reserved-seat price list")}{" "}
          (as of 1 April 2025). Busy-season trains cost a little more and quiet-season ones a little less.
        </p>
        <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
          Same fare, booked for you in English:{" "}
          <InboundLink href={jbtUrls.tokyoKyoto}>Tokyo → Kyoto on Japan Bullet Train (fare + {JBT_FEE} fee) →</InboundLink>
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Seats</span>
        <h2 className={styles.sectionTitle}>Reserved or Non-Reserved Seat?</h2>
        <p className={styles.bodyText}>
          <strong>Reserve if you travel at a busy time or carry a big suitcase; non-reserved saves ¥650 Tokyo → Kyoto
          but you may stand.</strong> Non-reserved seats are first come, first served, and only a few cars have them.
        </p>
        <FactTable
          head={["", "Reserved seat", "Non-reserved seat"]}
          verdict={["Tokyo → Kyoto fare", `${TK} (Nozomi), ¥13,650 (Hikari)`, "¥13,320"]}
          rows={[
            ["Which cars", "Your booked seat", "Nozomi cars 1–2; Hikari 1–5; Kodama 1–6 & 13–16"],
            ["Book online ahead?", "Yes, from 1 month before", "Ticket only, no seat"],
            ["Oversized baggage seat", "Yes, if booked", "Not available"],
            ["Missed your train", "Non-reserved section of a later train that day", "Any later train that day"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {LAST_CHECKED}. Sources: {ext(SMARTEX_PDF, "smartEX reserved")} and{" "}
          {ext(SMARTEX_PDF_NR, "non-reserved price lists")} (as of 1 April 2025);{" "}
          {ext(JRC_GOLDEN, "JR Central, Tokaido Shinkansen guide")} (car numbers, missed trains).
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Luggage</span>
        <h2 className={styles.sectionTitle}>Do You Need to Reserve Space for Big Luggage?</h2>
        <p className={styles.bodyText}>
          <strong>Yes, on the Tokaido, Sanyo and Kyushu Shinkansen, for any bag whose three sides add up to more than
          160 cm.</strong> Book a seat with an oversized baggage area — it costs nothing extra — or pay ¥1,000 on board.
        </p>
        <FactTable
          head={["Bag size (length + width + height)", "What to do", "Cost"]}
          verdict={["161–250 cm", "Reserve a seat with an oversized baggage area", "No extra charge (¥1,000 if not reserved)"]}
          rows={[
            ["Up to 160 cm", "Overhead rack, at your feet or the deck storage area", "Free, no reservation"],
            ["161–250 cm", "Seat with an oversized baggage area (last row of some cars)", "Same as a reserved seat"],
            ["Over 250 cm", "Not allowed on board", "—"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {LAST_CHECKED}. Sources: {ext(JRC_BAGGAGE, "JR Central, oversized baggage")};{" "}
          {ext(SMARTEX_BAGGAGE, "smartEX, taking baggage onboard")}.
        </p>
        <p className={styles.bodyText}>
          These seats are few and on smartEX they cannot be requested before sale day, so book them at 10:00 JST one
          month ahead. Japan Bullet Train sells an oversized baggage space option for {JBT_OPTION_BAGGAGE} per person
          (refunded if not secured). Seat maps and car-by-car details are in our{" "}
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage">Shinkansen oversized baggage
          reservation</Link> guide.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Official JR</span>
        <h2 className={styles.sectionTitle}>Is the Official JR Site Cheaper Than an Agent?</h2>
        <p className={styles.bodyText}>
          <strong>Yes — the JR sites charge the JR fare and nothing else.</strong> smartEX lists a reserved Nozomi seat
          from Tokyo to Kyoto at {TK} and a Hikari at ¥13,650. Japan Bullet Train&apos;s own Tokyo–Kyoto page showed
          fares from {JBT_TOKYO_KYOTO_FROM} ({CHECKED}), about ¥2,580 more than the smartEX Nozomi figure; its terms put
          the ticketing fee at {JBT_FEE} per person per one-way trip, depending on the language version of the site you
          book on. For two people on a return trip that fee is paid four times.
        </p>
        <p className={styles.bodyText}>
          What the JR sites ask of you: an account on each one, booking at sale time yourself, and working out which
          company sells which leg. If that is fine, book direct. The fares and trains for the main routes are in our{" "}
          <Link href="/guides/transport/shinkansen-guide">Shinkansen guide</Link>.
        </p>
      </section>

      <section className={styles.bodySection}>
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
          Last checked: {INBOUND_CHECKED} (fee re-read {LAST_CHECKED}) — {ext(jbtSources.terms, "terms and conditions")},{" "}
          {ext(jbtSources.faq, "FAQ")}, {ext(jbtSources.cancellation, "cancellation policy")}.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <InboundLink href={jbtUrls.booking}>See how Japan Bullet Train booking works →</InboundLink>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Timing</span>
        <h2 className={styles.sectionTitle}>When Should You Book Shinkansen Tickets?</h2>
        <p className={styles.bodyText}>
          <strong>On the day seats open, one month before, for New Year, Golden Week, cherry-blossom weeks and any
          trip with a big suitcase.</strong> Outside those weeks a seat on the Tokaido line is usually there a few days
          ahead, and Japan Bullet Train takes same-day orders from 00:00 to 21:00 JST.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Tickets</span>
        <h2 className={styles.sectionTitle}>How Do You Board With an Online Ticket?</h2>
        <p className={styles.bodyText}>
          <strong>Scan the QR code at the gate on the Tokaido, Sanyo and Kyushu Shinkansen; collect paper tickets
          everywhere else.</strong> Routes booked through JR-EAST Train Reservation, JR-WEST ONLINE TRAIN RESERVATION or
          JR-KYUSHU Train Reservation (and agent orders on those lines) need paper tickets from a JR reserved-seat
          ticket machine or a ticket office before you board, and not every station can issue them — each site lists
          where. A missed reserved train leaves you a non-reserved seat on a later train that day.
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-online-bottom"
        href={jbtUrls.home}
        label="Book Shinkansen tickets on Japan Bullet Train →"
        heading="Ready to book?"
      >
        Send the request now; seats are booked from 10:00 JST one month before your train, and you get a full
        refund if none can be secured.
      </InboundCta>
    </InboundGuideShell>
  );
}
