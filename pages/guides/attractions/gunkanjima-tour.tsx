import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { jrKyushuRailPass, nagasakiInasayamaDayTour } from "../../../lib/klook-links";
import { gunkanjimaCruiseTour, huisTenBoschTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261129-A35 (day 3, run 28 Nov 2026). Every figure is from the operator
// Gunkanjima Concierge's own site, read by node fetch on 28 Nov 2026:
// gunkanjima-concierge.com (Standard weekday adult 5,500 / junior+senior high 4,500 /
// elementary 3,000 / preschool 2,000 yen; weekends, holidays and school holidays
// 6,000 / 5,000 / 3,500 / 2,500; Premium from 9,000 / 8,000 / 6,000; Super Premium
// from 11,000 / 10,000 / 8,000; all plans include the Gunkanjima Digital Museum; the
// island's own landing fee is charged separately; under-3s cannot board; check-in at
// the Digital Museum 9:00-10:10 / 12:00-13:20, sailing from Tokiwa pier about 10:30 /
// 13:40, landing 11:35-12:20 / 14:40-15:25, back about 13:05 / 16:10; free museum
// re-entry after the tour). The Klook listing 127726 checks in at the same museum
// with the same sailing times in the search index. No Klook price is printed.
// Task jtk-20261206-C01, re-read 6 Dec 2026 by node fetch: same fares; landing fee
// adult ¥650, junior high to elementary ¥320, preschool free (plan_joriku/premium.html,
// visible block; the ¥310 block on the top page is inside an HTML comment); no-landing
// refund table on plan_joriku/notes.html (weekday adult ¥6,150 → circuit ¥4,500, refund
// ¥1,650); museum visit about 1 hour (top page); landing record on /uw/achievement/
// (to March 2020: sailed 91.9%, landed 94.0%; since April 2020 Nagasaki City's rule of
// 0.5 m on the Iojima wave gauge, "about 60%" for every operator).
const ROUTE = "/guides/attractions/gunkanjima-tour";
const CHECKED = checkedLabel("2026-12-06");
const OFFICIAL = "https://www.gunkanjima-concierge.com/";
const NOTES_URL = "https://www.gunkanjima-concierge.com/plan_joriku/notes.html";
const RATE_URL = "https://www.gunkanjima-concierge.com/uw/achievement/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function GunkanjimaTourPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Gunkanjima Tour"
      title="Gunkanjima Tour 2026: Battleship Island Cruise & Landing"
      description="Gunkanjima tour from Nagasaki: the Battleship Island landing cruise is ¥5,500 on weekdays plus a ¥650 landing fee, about 4 hours in all. About 60% land."
      h1={<>Gunkanjima Tour 2026: <br />Battleship Island Cruise Prices &amp; Landing</>}
      subtitle="The landing cruise to Hashima (Battleship Island) from Nagasaki: what each plan costs, when the boats sail and how often they land."
      badges={[`Checked ${CHECKED}`, "From ¥5,500 + ¥650", "2 sailings a day"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A Gunkanjima landing tour with Gunkanjima Concierge costs <strong>¥5,500 for adults on weekdays and ¥6,000
            on weekends and holidays, plus the island&apos;s ¥650 landing fee</strong> (¥6,150 in total on a weekday).
            It takes <strong>about 4 hours</strong>: about an hour in the Gunkanjima Digital Museum, then a cruise
            from Tokiwa pier at about 10:30 or 13:40 with roughly 45 minutes on the island, back about 13:05 or 16:10.
            The operator puts the landing rate at <strong>about 60% for every company since April 2020</strong>, when
            Nagasaki City began closing the pier whenever its wave gauge reads over 0.5 m.
          </p>
          <p className={styles.bodyText}>
            If the boat sails but cannot land, the tour becomes a round-the-island cruise and the difference is
            refunded (¥1,650 for a weekday adult); if it does not sail, the whole fare is refunded. Children under 3
            cannot board. Operator site, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: gunkanjimaCruiseTour.url, label: "Check the Battleship Island cruise on Klook →" }}
      stats={[
        { label: "Standard, weekday (adult)", value: "¥5,500 + ¥650 landing fee" },
        { label: "Standard, weekend/holiday", value: "¥6,000 + ¥650" },
        { label: "Time, check-in to return", value: "about 4 hours" },
        { label: "Landing rate (since 2020)", value: "about 60%" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> book a sailing, not just a day — there are only two, and you must check in at
          the museum before you walk to the pier. With about four tours in ten unable to land, book an early day of your
          Nagasaki stay so a cancelled landing can be retried.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Gunkanjima tour?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The Standard plan is ¥5,500 for an adult on a weekday, and every plan adds the island&apos;s landing fee
              (¥650 adult, ¥320 for junior high and elementary, preschool free). The three plans differ only in where
              you sit on the boat; all include the Digital Museum.
            </p>
          ),
          table: {
            head: ["Plan", "Seat", "Adult", "Junior/senior high", "Elementary"],
            rows: [
              ["Cheapest: Standard weekday + landing fee", "1st floor, unreserved", "¥6,150 in total", "¥4,820", "¥3,320"],
              ["Standard (weekday)", "1st floor, unreserved", "¥5,500", "¥4,500", "¥3,000"],
              ["Standard (weekend, holiday, school holiday)", "1st floor, unreserved", "¥6,000", "¥5,000", "¥3,500"],
              ["Premium", "2nd floor, reserved centre", "from ¥9,000", "from ¥8,000", "from ¥6,000"],
              ["Super Premium", "2nd floor, reserved window", "from ¥11,000", "from ¥10,000", "from ¥8,000"],
              ["Landing fee (all plans)", "—", "¥650", "¥320", "¥320"],
            ],
            note: (
              <>
                Last checked: 2026-12-06.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Gunkanjima Concierge (Japanese)</a>.
                Prices include tax; weekend rates also apply on holidays and school holidays. Klook sells the tour at its own price.
              </>
            ),
          },
        },
        {
          label: "Landing",
          title: "What are the chances of landing on Gunkanjima?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              About 60%. Since April 2020 the pier has been closed whenever Nagasaki City&apos;s wave gauge off Iojima
              reads over 0.5 m, whatever the sea looks like at the island, and the operator says every company now
              lands at roughly that rate.
            </p>
          ),
          table: {
            head: ["What happens", "Rate or refund"],
            rows: [
              ["Landing rate since April 2020 (all operators)", "about 60%"],
              ["Gunkanjima Concierge to March 2020", "sailed 91.9%, landed 94.0%"],
              ["Sails but cannot land", "Round-the-island cruise; weekday adult refund ¥1,650 (¥6,150 → ¥4,500)"],
              ["Cancelled for weather", "Full refund; the Digital Museum is half price that day"],
            ],
            note: (
              <>
                Last checked: 2026-12-06.{" "}
                <a href={RATE_URL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Landing record</a>
                {" · "}
                <a href={NOTES_URL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Refund rules</a> (Gunkanjima Concierge, Japanese).
              </>
            ),
          },
          ctas: [{ href: gunkanjimaCruiseTour.url, label: "Pick a Battleship Island sailing on Klook →" }],
        },
        {
          label: "Times",
          title: "What time does the Battleship Island tour leave?",
          stay22: "nagasaki",
          body: null,
          table: {
            head: ["Step", "Morning", "Afternoon"],
            rows: [
              ["Check in at the Gunkanjima Digital Museum", "9:00–10:10", "12:00–13:20"],
              ["Sail from Tokiwa pier", "about 10:30", "about 13:40"],
              ["On the island", "11:35–12:20", "14:40–15:25"],
              ["Back at Tokiwa", "about 13:05", "about 16:10"],
            ],
            note: (
              <>
                Times are a guide and change with the day&apos;s sailing conditions. Last checked: 2026-12-06.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Gunkanjima Concierge (Japanese)</a>.
              </>
            ),
          },
          ctas: [{ href: gunkanjimaCruiseTour.url, label: "Book the Gunkanjima cruise on Klook →" }],
        },
        {
          label: "If you can't land",
          title: "What if the boat cannot land?",
          body: (
            <p className={styles.bodyText}>
              Landing depends on the sea. The operator gives an earlier return when the boat cannot land (about
              12:15 for the morning sailing, 15:30 for the afternoon). Before landing, the boat circles the island
              so you can photograph the west side. After the tour you can go back into the Digital Museum free (last entry 16:30).
            </p>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: Nagasaki",
        intro: "The tour takes half a day. These are the other Nagasaki bookings for the trip.",
        tours: [huisTenBoschTicket, nagasakiInasayamaDayTour, jrKyushuRailPass],
      }}
      links={
        <p className={styles.bodyText}>
          Nagasaki is usually a day or two of a Kyushu trip: see the{" "}
          <Link href="/guides/attractions/kyushu-5-day-itinerary" style={linkStyle}>Kyushu 5 day itinerary</Link>, the{" "}
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" style={linkStyle}>Fukuoka 2 day itinerary</Link>{" "}
          and the{" "}
          <Link href="/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass guide</Link>. The
          other big Nagasaki ticket is{" "}
          <Link href="/guides/attractions/huis-ten-bosch-tickets" style={linkStyle}>Huis Ten Bosch 1-Day Passport and illumination</Link>.
          {" "}Up the hill from the harbour, <Link href="/guides/attractions/glover-garden-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Glover Garden</Link> is ¥1,300 for adults since April 2026, open 8:00–18:00.
        </p>
      }
      faq={[
        {
          q: "How much is the Gunkanjima tour?",
          a: `Gunkanjima Concierge's Standard plan is ¥5,500 for adults on weekdays and ¥6,000 on weekends, holidays and school holidays, plus the island's ¥650 landing fee (¥6,150 on a weekday). Premium seats start at ¥9,000 and Super Premium at ¥11,000. Checked ${CHECKED}.`,
        },
        {
          q: "How often do Gunkanjima tours actually land?",
          a: "About 60% of the time. The operator says every company has landed at roughly that rate since April 2020, when Nagasaki City began closing the pier if its wave gauge off Iojima reads over 0.5 m. If the boat cannot land, it circles the island and the difference is refunded.",
        },
        {
          q: "How long is the Gunkanjima tour?",
          a: "About 4 hours from check-in to return: about an hour in the Gunkanjima Digital Museum, then roughly 2.5 hours on the cruise with about 45 minutes on the island when the boat can land.",
        },
        {
          q: "What time does the Battleship Island boat leave?",
          a: "About 10:30 and 13:40 from Tokiwa pier in Nagasaki, after check-in at the Gunkanjima Digital Museum (9:00–10:10 or 12:00–13:20).",
        },
        {
          q: "Can small children join?",
          a: "Children under 3 cannot board on any plan, for safety reasons. Preschoolers from 3 pay the preschool fare and no landing fee.",
        },
      ]}
      related={[
        { href: "/guides/attractions/huis-ten-bosch-tickets", title: "Huis Ten Bosch Tickets" },
        { href: "/guides/attractions/kyushu-5-day-itinerary", title: "Kyushu 5 Day Itinerary" },
        { href: "/guides/transport/jr-kyushu-rail-pass", title: "JR Kyushu Rail Pass" },
        { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "Fukuoka 2 Day Itinerary" },
      ]}
      banner={{
        title: "Land on Battleship Island",
        desc: "The landing cruise from Nagasaki with the Digital Museum.",
        label: "View the Gunkanjima cruise →",
      }}
    />
  );
}
