import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { jrKyushuRailPass, nagasakiSmallGroupDayTour } from "../../../lib/klook-links";
import { huisTenBoschTicket, gunkanjimaCruiseTour } from "../../../lib/klook-links-a35";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { huisTenBoschSameDayCards } from "../../../lib/klook-links-c1224";

// Task jtk-20261129-A35 (day 3, run 28 Nov 2026). Every figure is from Huis Ten
// Bosch's own English ticket page, read by node fetch on 28 Nov 2026:
// english.huistenbosch.co.jp/ticket/ (1 DAY Passport adult 7,600 / youth 6,600 /
// child 5,000 / preschool 3,800 / senior 5,900 yen "~"; After 3 Passport from 15:00
// 5,900 / 5,100 / 3,900 / 3,000 / 4,700; 1.5 DAY and 2 DAYs Passports on site only;
// prices change on specific days; age bands; web tickets enter by smartphone; the
// JR round-trip + passport "Enjoy! Huis Ten Bosch" ticket). Opening hours are set by
// month on english.huistenbosch.co.jp/opentime/, so no hours are printed. No Klook
// price is printed (Klook answers automated reads with 403).
const ROUTE = "/guides/attractions/huis-ten-bosch-tickets";
// Re-read 9 Dec 2026 (task jtk-20261209-C01): /ticket/ same "from" prices; /event/illumination/ (Japanese
// text): The Starlight Million illumination 6 Nov 2026 – 25 Feb 2027, renewed as "Crystal Stella" with a
// new lighting show "Light of Wish" from 26 Dec 2026 (18:00); European Holy Christmas 6 Nov – 25 Dec.
// C01 (24 Dec 2026, task jtk-20261224-C01): /ticket/ re-read — same "from" prices (1 DAY adult 7,600~,
// After 3 5,900~), "Prices change on designated dates"; /access/train: Hakata → JR Huis Ten Bosch Station
// by the Huis Ten Bosch limited express about 1 h 45 min, station about 7 min on foot from the Welcome
// Gate. 12/9 C01 swapped the words without a click, so this time the price goes into the title (2nd and
// last title change).
const TITLE = "Huis Ten Bosch Ticket Price 2026: 1 DAY Passport from ¥7,600";
const CHECKED = checkedLabel("2026-12-24");
const OFFICIAL = "https://english.huistenbosch.co.jp/ticket/";
const ILLUMINATION = "https://english.huistenbosch.co.jp/event/illumination/";
const HOURS = "https://english.huistenbosch.co.jp/opentime/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function HuisTenBoschTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Huis Ten Bosch Tickets"
      title={TITLE}
      description="Huis Ten Bosch ticket price 2026: 1 DAY Passport from ¥7,600 (higher on set dates), After 3 from ¥5,900. About 1h45m from Hakata by limited express."
      h1={<>Huis Ten Bosch Ticket Price 2026: <br />1 DAY Passport from ¥7,600</>}
      subtitle="The Dutch-town theme park in Sasebo, Nagasaki: what each passport costs, the dates when prices change, the train from Hakata and the winter illumination."
      badges={[`Checked ${CHECKED}`, "1 DAY from ¥7,600", "Hakata 1h45m"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Going to Huis Ten Bosch? What else to book" cards={huisTenBoschSameDayCards} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>Huis Ten Bosch&apos;s entrance fee is from ¥7,600 for an adult 1 DAY Passport, or from ¥5,900 for
            the After 3 Passport (from 15:00), and the park is about 1h45m from Hakata on the Huis Ten Bosch limited
            express</strong> to JR Huis Ten Bosch Station, a 7-minute walk from the Welcome Gate. Prices are
            &quot;from&quot; figures because the park raises them on designated dates.
          </p>
          <p className={styles.bodyText}>
            The 1 DAY Passport is from ¥6,600 for
            youth (junior high and high school), from ¥5,000 for children (elementary school), from ¥3,800 for
            preschoolers aged 4+ and from ¥5,900 for seniors 65+. Children 3 and under are free. The winter
            illumination, <strong>The Starlight Million, runs from 6 November 2026 to 25 February 2027</strong>, with
            a new lighting show from 26 December; both passports include it. Opening hours are set month by month on
            the park&apos;s{" "}
            <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>business hours page</a>. Buy a web ticket
            and you enter with your smartphone; Klook sells the ticket too. Huis Ten Bosch ticket and train access
            pages, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: huisTenBoschTicket.url, label: "Check Huis Ten Bosch tickets on Klook →" }}
      deals={["code-yearendjpatt5"]}
      stats={[
        { label: "1 DAY Passport (adult)", value: "from ¥7,600" },
        { label: "After 3 Passport (adult)", value: "from ¥5,900" },
        { label: "Children 3 and under", value: "Free" },
        { label: "Hours", value: "Set by month (official page)" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> the 1 DAY Passport is the ticket for a full day; the After 3 Passport suits an
          arrival from Fukuoka in the afternoon and the evening lights. Check the date first, because the price
          changes on event days.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Huis Ten Bosch ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Every figure on the official page is a starting price. Youth means junior high and high school
              students; child means elementary school; preschool means age 4 up to elementary school.
            </p>
          ),
          table: {
            head: ["Passport", "Adult", "Youth", "Child", "Preschool", "Senior"],
            rows: [
              ["1 DAY Passport", "¥7,600~", "¥6,600~", "¥5,000~", "¥3,800~", "¥5,900~"],
              ["After 3 Passport (15:00 to close)", "¥5,900~", "¥5,100~", "¥3,900~", "¥3,000~", "¥4,700~"],
              ["1.5 DAY Passport (on site only)", "¥11,200~", "¥10,000~", "¥7,700~", "¥6,100~", "¥9,200~"],
              ["2 DAYs Passport", "¥13,400~", "¥11,600~", "¥8,900~", "¥6,800~", "¥10,500~"],
            ],
            note: (
              <>
                Last checked: 2026-12-24. Huis Ten Bosch ticket page.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.
                Prices change on specific days. Klook sells the ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Which ticket",
          title: "Which Huis Ten Bosch passport should I buy?",
          body: null,
          table: {
            head: ["If you…", "Buy"],
            rows: [
              ["Arrive in the morning and stay all day", "1 DAY Passport"],
              ["Arrive in the afternoon for the evening", "After 3 Passport (entry from 15:00)"],
              ["Stay overnight and arrive on the first afternoon", "1.5 DAY Passport (sold at the park only)"],
              ["Want two full days", "2 DAYs Passport"],
              ["Come by JR", "A round-trip JR ticket with a 1 DAY Passport voucher is also sold"],
            ],
            note: <>Huis Ten Bosch ticket page, checked {CHECKED}.</>,
          },
          ctas: [{ href: huisTenBoschTicket.url, label: "Book the 1 DAY Passport on Klook →" }],
        },
        {
          label: "Illumination",
          title: "When is the Huis Ten Bosch winter illumination?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              From 6 November 2026 to 25 February 2027. The lights are inside the park, so an After 3 Passport
              (from 15:00) is the cheaper way to see them if you only come for the evening.
            </p>
          ),
          table: {
            head: ["Event", "Dates"],
            rows: [
              ["The Starlight Million illumination (answer)", "6 Nov 2026 – 25 Feb 2027"],
              ["European Holy Christmas", "6 Nov – 25 Dec 2026"],
              ["Crystal Stella version + Light of Wish lighting show (18:00)", "26 Dec 2026 – 25 Feb 2027"],
            ],
            note: (
              <>
                Last checked: 2026-12-09.{" "}
                <a href={ILLUMINATION} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Huis Ten Bosch illumination page</a>.
                Opening hours are set by month on the business hours page.
              </>
            ),
          },
          ctas: [{ href: huisTenBoschTicket.url, label: "Check Huis Ten Bosch tickets on Klook →" }],
        },
        {
          label: "Before you go",
          title: "What should I check before buying?",
          body: (
            <p className={styles.bodyText}>
              Check the date&apos;s price and hours on the official site. The park lists the price change on
              specific days (fireworks and countdown nights among them) and sets opening hours by month. Web
              tickets are scanned from your phone at the gate, so you do not queue at the ticket windows.
            </p>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: Nagasaki",
        intro: "Huis Ten Bosch is in Sasebo, Nagasaki Prefecture. These are the other Nagasaki and Kyushu bookings for the same trip.",
        tours: [gunkanjimaCruiseTour, jrKyushuRailPass, nagasakiSmallGroupDayTour],
      }}
      links={
        <p className={styles.bodyText}>
          Huis Ten Bosch fits a northern Kyushu trip from Fukuoka: see the{" "}
          <Link href="/guides/attractions/kyushu-5-day-itinerary" style={linkStyle}>Kyushu 5 day itinerary</Link>, the{" "}
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" style={linkStyle}>Fukuoka 2 day itinerary</Link>{" "}
          and the{" "}
          <Link href="/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass guide</Link>. In
          Nagasaki itself, the{" "}
          <Link href="/guides/attractions/gunkanjima-tour" style={linkStyle}>Gunkanjima (Battleship Island) tour</Link>{" "}
          is the other ticket to book ahead.
          {" "}In Nagasaki city, <Link href="/guides/attractions/glover-garden-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Glover Garden</Link> costs ¥1,300 for adults and ¥650 for school-age children.
        </p>
      }
      faq={[
        {
          q: "What is the Huis Ten Bosch ticket price?",
          a: `The 1 DAY Passport is from ¥7,600 for adults, ¥6,600 for youth, ¥5,000 for children, ¥3,800 for preschoolers and ¥5,900 for seniors; the After 3 Passport is from ¥5,900 for adults. Prices change on designated dates. Huis Ten Bosch, checked ${CHECKED}.`,
        },
        {
          q: "How do I get to Huis Ten Bosch from Hakata?",
          a: `Take the Huis Ten Bosch limited express from JR Hakata Station to JR Huis Ten Bosch Station, about 1 hour 45 minutes, then walk about 7 minutes to the Welcome Gate. Huis Ten Bosch train access page, checked ${CHECKED}.`,
        },
        {
          q: "Is there a cheaper afternoon ticket?",
          a: "Yes. The After 3 Passport is valid from 15:00 until closing, from ¥5,900 for adults.",
        },
        {
          q: "Do young children need a ticket?",
          a: "Children aged 3 and under are free. Preschoolers from age 4 pay the preschool price.",
        },
        {
          q: "What time does Huis Ten Bosch open?",
          a: "Hours are set month by month and change on event days; the park's business hours page has the calendar.",
        },
        {
          q: "When is the Huis Ten Bosch illumination in winter 2026-27?",
          a: `The Starlight Million illumination runs from 6 November 2026 to 25 February 2027 inside the park, so a 1 DAY or After 3 Passport covers it. From 26 December 2026 it is renewed as "Crystal Stella" with a new lighting show, Light of Wish, at 18:00; European Holy Christmas runs until 25 December. Huis Ten Bosch illumination page, checked ${checkedLabel("2026-12-09")}.`,
        },
      ]}
      related={[
        { href: "/guides/attractions/gunkanjima-tour", title: "Gunkanjima Tour" },
        { href: "/guides/attractions/kyushu-5-day-itinerary", title: "Kyushu 5 Day Itinerary" },
        { href: "/guides/transport/jr-kyushu-rail-pass", title: "JR Kyushu Rail Pass" },
        { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "Fukuoka 2 Day Itinerary" },
      ]}
      banner={{
        title: "Huis Ten Bosch, one passport",
        desc: "Admission and the park's attractions for the day in Nagasaki.",
        label: "View Huis Ten Bosch tickets →",
      }}
    />
  );
}
