import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { INBOUND_CHECKED, JBT_FEE, JBT_OPTION_BAGGAGE, jbtSources, jbtUrls } from "../../../lib/inbound-partners";
import { FactTable, InboundCta, InboundGuideShell, InboundLink, ext, note, type Faq, type Related } from "../../../components/InboundGuide";

/**
 * Shinkansen seats with an oversized baggage area — added 11 Dec 2026 (task jtk-20261211-A48)
 * for "shinkansen oversized baggage reservation". Main button: Japan Bullet Train, whose
 * ¥1,500 "Oversized baggage space" seat option is the product this page sells.
 *
 * Read on 11 Dec 2026:
 *  - smart-ex.jp/en/entraining/oversized-baggage/ (JR Central's Tokaido Sanyo Kyushu
 *    reservation service): 160–250 cm bags need a "seat with oversized baggage area"; a fee
 *    applies without one; such seats cannot be requested before sale — book on the sale date
 *    (1 month before); for a transfer the whole trip needs it; non-reserved seats have none;
 *    up to 5 people per reservation (4 in the Green Car), one car per reservation.
 *  - japan-bullettrain.com/articles/blog/shinkansen-luggage-size: ¥1,000 on board without a
 *    reservation; no extra JR charge when reserved; over 250 cm not allowed; 30 kg per bag;
 *    the area is behind the last row of each car; strollers, sports equipment and musical
 *    instruments are outside the rule.
 *  - japan-bullettrain.com terms §2: oversized baggage space option ¥1,500 per person, refunded
 *    and a standard seat booked if it cannot be secured; ticketing fee ¥1,830–¥3,430.
 */

const ROUTE = "/guides/transport/shinkansen-seat-reservation-luggage";
const CHECKED = checkedLabel(INBOUND_CHECKED);
const SMARTEX_BAGGAGE = "https://smart-ex.jp/en/entraining/oversized-baggage/";

const TITLE = "Shinkansen Oversized Baggage Reservation | Japan Travel Kit";
const DESCRIPTION =
  "Shinkansen oversized baggage reservation: bags of 160–250 cm need a seat with a baggage area on the Tokaido, Sanyo and Kyushu lines, or pay ¥1,000 aboard.";

const faq: Faq[] = [
  {
    q: "Do I need to reserve a seat for luggage on the shinkansen?",
    a: `Only for a bag whose length, width and height add up to more than 160 cm (and no more than 250 cm), and only on the Tokaido, Sanyo and Kyushu Shinkansen. There you book a "seat with oversized baggage area"; without one the conductor charges ¥1,000 and moves the bag. Bags up to 160 cm need nothing. Checked ${CHECKED}.`,
  },
  {
    q: "Does the oversized baggage seat cost extra?",
    a: `Not from JR: it is an ordinary reserved seat with the space behind it. Japan Bullet Train charges a ${JBT_OPTION_BAGGAGE} seat option per person for securing one for you, refunded if it cannot be found, on top of its ${JBT_FEE} ticketing fee.`,
  },
  {
    q: "When can I book a shinkansen seat with an oversized baggage area?",
    a: "From the day seats go on sale, one month before departure. smartEX says these seats cannot be booked through advance requests, so they go to whoever books at sale time; Japan Bullet Train takes your request earlier and starts arranging at 10:00 JST that day.",
  },
  {
    q: "What happens if I bring a large suitcase without a reservation?",
    a: "On the Tokaido, Sanyo and Kyushu Shinkansen you pay ¥1,000 on board and the conductor puts the bag where there is room. Bags over 250 cm are not allowed on any shinkansen.",
  },
  {
    q: "Are non-reserved cars allowed with oversized luggage?",
    a: "No seat with an oversized baggage area exists in non-reserved cars, so a 160 cm+ bag needs a reserved or Green Car seat. On a trip with a change, smartEX requires the baggage seat for every leg.",
  },
];

const related: Related[] = [
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "Book Shinkansen Tickets Online: JR Sites vs Japan Bullet Train" },
  { href: "/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "Tokyo to Kyoto Shinkansen Ticket Booking (2026)" },
  { href: "/guides/transport/japan-luggage-delivery", title: "Japan Luggage Delivery 2026: TA-Q-BIN from ¥1,600, Same-Day" },
  { href: "/guides/transport/shinkansen-guide", title: "Shinkansen Guide 2026: Tickets, Passes & Tips for First-Timers" },
  { href: "/guides/transport/tokyo-to-osaka-shinkansen", title: "Tokyo to Osaka Shinkansen 2026: Price, Time & Tickets" },
  { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "Airport Taxi vs Limousine Bus vs Train in Tokyo" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ShinkansenLuggageSeatPage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideShell
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Shinkansen Oversized Baggage"
      h1={<>Shinkansen Oversized Baggage Reservation: <br />The 160 cm Rule and How to Book the Seat</>}
      subtitle="Which bags need a seat with a baggage area, on which lines, what happens without one, and how to get one of the few seats at sale time."
      badges={[`Checked ${CHECKED}`, "JR Central's smartEX rules", "Tokaido · Sanyo · Kyushu"]}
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
              <p className={styles.verdictStatLabel}>Needs a reservation</p>
              <p className={styles.verdictStatValue}>160–250 cm total</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Without one</p>
              <p className={styles.verdictStatValue}>¥1,000 on board</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>On sale</p>
              <p className={styles.verdictStatValue}>1 month ahead</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            A <strong>shinkansen oversized baggage reservation</strong> is needed when a bag&apos;s length + width +
            height is over 160 cm and up to 250 cm, on the <strong>Tokaido, Sanyo and Kyushu Shinkansen</strong> (Tokyo
            – Kyoto – Osaka – Hiroshima – Hakata – Kagoshima). You book a &quot;seat with oversized baggage area&quot; —
            an ordinary reserved seat with the space behind the last row of the car — at no extra JR charge. Board
            without one and you pay ¥1,000 while the conductor moves the bag. These seats cannot be requested before
            sale on smartEX and go on the day they open, one month ahead. Checked {CHECKED}.
          </p>
        </div>
      </div>

      <InboundCta
        placement="a48-jbt-luggage-top"
        href={jbtUrls.home}
        label="Book a seat with baggage space on Japan Bullet Train →"
        heading="Let an agent book it at sale time"
        more={[{ href: jbtUrls.luggage, label: "Japan Bullet Train luggage guide" }]}
      >
        Add the &quot;Oversized baggage space&quot; option ({JBT_OPTION_BAGGAGE} per person) to your request. The agent
        starts booking at 10:00 JST one month before travel; if no baggage seat is left you get a standard seat and
        the option fee back.
      </InboundCta>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Rules</span>
        <h2 className={styles.sectionTitle}>Which Bags Need an Oversized Baggage Seat?</h2>
        <p className={styles.bodyText}>
          <strong>Add the three sides of the bag: up to 160 cm, nothing to book; 160–250 cm, book the seat; over 250 cm,
          not allowed.</strong> A carry-on (about 115 cm) and most medium suitcases (130–150 cm) fit the overhead rack. A
          large check-in case of 80–90 litres sits right on the line at 155–170 cm, so measure it.
        </p>
        <FactTable
          head={["Bag size (L + W + H)", "Tokaido / Sanyo / Kyushu", "Other shinkansen lines"]}
          verdict={["Measure anything over 80 L", "Book the baggage seat over 160 cm", "No reservation rule"]}
          rows={[
            ["Up to 160 cm", "No reservation", "No reservation"],
            ["160–250 cm", "Seat with oversized baggage area required; ¥1,000 on board without it", "No reservation required"],
            ["Over 250 cm (or over 2 m long)", "Not allowed", "Not allowed"],
            ["Weight", "Up to 30 kg per bag", "Up to 30 kg per bag"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED} — {ext(SMARTEX_BAGGAGE, "smartEX, taking baggage onboard")} (160–250 cm rule,
          booking limits); {ext(jbtSources.luggage, "Japan Bullet Train, shinkansen luggage rules")} (¥1,000 fee, line
          groups, 30 kg, sizes by suitcase type). Strollers, sports equipment and musical instruments fall outside the
          rule but can use the space if you reserve it.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Booking</span>
        <h2 className={styles.sectionTitle}>How Do You Book a Seat With Oversized Baggage Space?</h2>
        <p className={styles.bodyText}>
          <strong>On the day seats open, one month before, either yourself on smartEX or through an agent.</strong> On
          smartEX you pick &quot;Seat with Oversized Baggage Area&quot; as the seat type and check the seat map — the
          availability shown for the whole train is not the availability of baggage seats. One reservation holds up to
          5 people (4 in the Green Car) in one car; with a change of train, every leg needs a baggage seat.
        </p>
        <FactTable
          head={["Where", "Cost of the baggage seat", "When", "Notes"]}
          rows={[
            ["smartEX (JR)", "No extra charge — the reserved fare", "From sale day, 1 month ahead; no advance requests", "You book it yourself; account needed"],
            ["JR ticket office", "No extra charge", "From sale day", "Ask for the 特大荷物スペースつき座席 (oversized baggage seat)"],
            ["Japan Bullet Train", `${JBT_OPTION_BAGGAGE} option per person + ${JBT_FEE} ticketing fee`, "Request up to 5 months ahead; arranged from 10:00 JST sale day", "Option refunded if not secured; QR code by email"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          Last checked: {INBOUND_CHECKED} — {ext(SMARTEX_BAGGAGE, "smartEX")}; {ext(jbtSources.terms, "Japan Bullet Train terms §2")}.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <InboundLink href={jbtUrls.home}>Request a baggage seat on Japan Bullet Train →</InboundLink>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Peak dates</span>
        <h2 className={styles.sectionTitle}>Do Oversized Baggage Seats Sell Out?</h2>
        <p className={styles.bodyText}>
          <strong>Yes, first of all at New Year, Golden Week and cherry-blossom weeks.</strong> There is one row of them
          per car, and they cannot be held in advance on JR&apos;s own site, so on busy dates book at 10:00 JST on sale
          day. If you would rather not carry the case at all, send it ahead: a hotel-to-hotel delivery from Tokyo to
          Kyoto is in our <Link href="/guides/transport/japan-luggage-delivery">Japan luggage delivery</Link> guide.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Route</span>
        <h2 className={styles.sectionTitle}>Tokyo to Kyoto or Osaka With a Big Suitcase</h2>
        <p className={styles.bodyText}>
          <strong>Both are on the Tokaido Shinkansen, so the 160 cm rule applies.</strong> A reserved Nozomi seat from
          Tokyo to Kyoto is ¥13,970 on smartEX; with the baggage seat it costs the same. Booking the route through an
          agent is covered in <Link href="/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking">Tokyo to Kyoto
          shinkansen ticket booking</Link>, and the wider choice of sites in{" "}
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online">how to book shinkansen tickets online</Link>.
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-luggage-bottom"
        href={jbtUrls.home}
        label="Book with oversized baggage space →"
        heading="Travelling with a large suitcase?"
      >
        Request the train and the baggage seat in English now; you get a QR code once it is secured.
      </InboundCta>
    </InboundGuideShell>
  );
}
