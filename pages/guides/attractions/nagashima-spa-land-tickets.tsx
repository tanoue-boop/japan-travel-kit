import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { kintetsuRailPass, shinkansenTokyoNagoya } from "../../../lib/klook-links";
import { nagashimaSpaLandTicket, nabanaNoSatoNagashimaTour } from "../../../lib/klook-links-a35";

// Task jtk-20261129-A35 (day 3, run 28 Nov 2026). Every figure is from Nagashima
// Resort's own ticket table, read by node fetch on 28 Nov 2026:
// nagashima-onsen.co.jp/resort/fee/ticket_list.html (Passport = park entry + ride
// passport: adult 6,000 / elementary 4,500 / age 2+ 2,800 yen, after 15:00 4,200 /
// 3,200 / 1,900; seniors 65+ 3,000 at the window only; entry only 1,800 / 1,100 / 600,
// after 15:00 1,500 / 1,000 / 500; ride passport added inside 5,200 / 3,900 / 2,500,
// after 15:00 3,600 / 2,800 / 1,700; Yuami-no-Shima onsen add-on 1,000; Wide Passport
// with the pool only in the summer pool season 8,000 / 5,900 / 3,600; parking car
// 1,000; tattoos refused at the pool and Yuami-no-Shima) and
// nagashima-onsen.co.jp/resort/fee/gain.html (advance tickets at FamilyMart and
// 7-Eleven, no exchange needed at the gate). Hours are on the park's daily calendar,
// so none are printed. No Klook price is printed (403).
//
// C01 (4 Dec 2026): 8.7th, 60 impressions, 0 clicks ("nagashima spa land tickets", "entrance
// fee", "ticket price"). Google's top results on 4 Dec were Kintetsu's English spot page and
// GLTJP, leading with the park name and price, so the title leads with "Tickets 2026: Price"
// and adds hours and the Nabana no Sato illumination in the same resort. Re-read on 4 Dec 2026:
// ticket_list.html (Passport 6,000 / 4,500 / 2,800, after 15:00 4,200 / 3,200 / 1,900; entry
// 1,800 — unchanged); spaland/attraction/status.html (today, 4 Dec: amusement park 9:30–16:30,
// last entry 15:30; hours vary by date); resort/info/kyuugyouoshirase.html (Spa Land closed
// for maintenance 12–14 Jan and 25–29 Jan 2027); nabana/illumination/fee/ (illumination
// 17 Oct 2026 – 31 May 2027, closed 6–7 Jan 2027; 3,200 yen at the gate, 3,000 at convenience
// stores, from 21 Nov to 22 Dec).
const ROUTE = "/guides/attractions/nagashima-spa-land-tickets";
const CHECKED = checkedLabel("2026-12-04");
const CHECKED_ISO = "2026-12-04";
const STATUS = "https://www.nagashima-onsen.co.jp/spaland/attraction/status.html";
const OFFICIAL = "https://www.nagashima-onsen.co.jp/resort/fee/ticket_list.html";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function NagashimaSpaLandTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Nagashima Spa Land Tickets"
      title="Nagashima Spa Land Tickets 2026: Price, Hours & Illumination"
      description="Nagashima Spa Land Passport (unlimited rides) is ¥6,000 for adults, ¥4,200 after 15:00; entry only ¥1,800. Winter hours, closed days and Nabana lights."
      h1={<>Nagashima Spa Land Tickets 2026: <br />Price, Hours &amp; Winter Illumination</>}
      subtitle="The roller-coaster park at Nagashima Resort, near Nagoya: what the ride passport costs, when it opens in winter, and the Nabana no Sato illumination in the same resort."
      badges={[`Checked ${CHECKED}`, "Passport ¥6,000", "Near Nagoya"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A Nagashima Spa Land <strong>Passport — park entry plus unlimited rides — is ¥6,000 for adults</strong>,
            ¥4,500 for elementary pupils and ¥2,800 for children from age 2. <strong>After 15:00 it drops to
            ¥4,200</strong> (¥3,200 / ¥1,900), and entry alone is ¥1,800. On 4 December the park opened{" "}
            <strong>9:30–16:30</strong> (hours vary by date), and it closes for maintenance{" "}
            <strong>12–14 and 25–29 January 2027</strong>. The <strong>Nabana no Sato illumination</strong>, about 10
            minutes north by car, runs to 31 May 2027 (closed 6–7 January), ¥3,200 at the gate. Nagashima Resort,
            Last checked: {CHECKED_ISO}.
          </p>
          <p className={styles.bodyText}>
            Seniors 65+ pay ¥3,000 at the ticket window. Advance tickets are sold at FamilyMart and 7-Eleven in Japan
            and go straight through the gate; Klook sells the Passport as well. Check the{" "}
            <a href={STATUS} target="_blank" rel="noopener" style={linkStyle}>park&apos;s daily information page</a>{" "}
            for the hours on your date.
          </p>
        </>
      }
      main={{ href: nagashimaSpaLandTicket.url, label: "Check the Nagashima Spa Land Passport on Klook →" }}
      stats={[
        { label: "Passport (adult)", value: "¥6,000" },
        { label: "Passport after 15:00 (adult)", value: "¥4,200" },
        { label: "Entry only (adult)", value: "¥1,800" },
        { label: "Parking (car)", value: "¥1,000" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> if you came for the coasters, buy the Passport — entry plus the ride passport
          bought separately costs ¥7,000. The after-15:00 Passport is the cheapest way to ride and stay for the
          evening.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is Nagashima Spa Land?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Children under 2 are not listed in the price table. Seniors buy at the window only.
            </p>
          ),
          table: {
            head: ["Ticket", "Adult", "Elementary", "Age 2+", "Senior 65+"],
            rows: [
              ["Passport (entry + unlimited rides)", "¥6,000", "¥4,500", "¥2,800", "¥3,000 (window)"],
              ["Passport after 15:00", "¥4,200", "¥3,200", "¥1,900", "¥3,000 (window)"],
              ["Entry only", "¥1,800", "¥1,100", "¥600", "—"],
              ["Entry only after 15:00", "¥1,500", "¥1,000", "¥500", "—"],
              ["Ride passport added inside the park", "¥5,200", "¥3,900", "¥2,500", "¥2,500"],
            ],
            note: (
              <>
                Nagashima Resort ticket table, checked {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source (Japanese)</a>.
                Klook sells the Passport at its own price.
              </>
            ),
          },
        },
        {
          label: "Add-ons",
          title: "What can I add to a Spa Land ticket?",
          body: null,
          table: {
            head: ["Add-on", "Adult", "Note"],
            rows: [
              ["Yuami-no-Shima hot spring", "¥1,000", "Bought at the Yuami-no-Shima entrance"],
              ["Jumbo Seawater Pool", "¥4,000", "Summer pool season only"],
              ["Wide Passport (entry + rides + pool)", "¥8,000", "Summer pool season only"],
            ],
            note: (
              <>
                Nagashima Resort ticket table, checked {CHECKED}. Guests with tattoos are refused at the pool and at
                Yuami-no-Shima.
              </>
            ),
          },
          ctas: [{ href: nagashimaSpaLandTicket.url, label: "Book the Spa Land Passport on Klook →" }],
        },
        {
          label: "Where to buy",
          title: "Where can I buy Nagashima Spa Land tickets?",
          body: (
            <p className={styles.bodyText}>
              At the park, at FamilyMart and 7-Eleven stores in Japan (no exchange at the gate — you walk straight
              in), or from Klook before you travel. Changes and refunds are not possible on the convenience-store
              advance tickets.
            </p>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: Nagoya and Mie",
        intro: "Nagashima Resort is in Kuwana, Mie Prefecture, on the Nagoya side. These fit the same days.",
        tours: [nabanaNoSatoNagashimaTour, kintetsuRailPass, shinkansenTokyoNagoya],
      }}
      links={
        <p className={styles.bodyText}>
          Spa Land is a day from Nagoya: see the{" "}
          <Link href="/guides/attractions/nagoya-2-day-itinerary" style={linkStyle}>Nagoya 2 day itinerary</Link>, the
          other big parks nearby —{" "}
          <Link href="/guides/attractions/ghibli-park-tickets" style={linkStyle}>Ghibli Park</Link> and{" "}
          <Link href="/guides/attractions/legoland-japan-tickets" style={linkStyle}>LEGOLAND Japan</Link> — and the{" "}
          <Link href="/guides/transport/kintetsu-rail-pass" style={linkStyle}>Kintetsu Rail Pass guide</Link>. Further
          into Mie,{" "}
          <Link href="/guides/attractions/shima-spain-village-tickets" style={linkStyle}>Shima Spain Village</Link>{" "}
          is the other theme park.
          {" "}In the same Nagashima Resort, the <Link href="/guides/attractions/nabana-no-sato-illumination-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nabana no Sato</Link> illumination is ¥3,200 at the gate (¥3,000 at convenience stores), 10:00–21:00 on December weekdays.
          {" "}For another ride park in Mie, the <Link href="/guides/attractions/suzuka-circuit-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Suzuka Circuit Park</Link> passport is from ¥4,800 online for adults, ¥500 more at the gate.
        </p>
      }
      faq={[
        {
          q: "How much is the Nagashima Spa Land Passport?",
          a: `¥6,000 for adults, ¥4,500 for elementary pupils and ¥2,800 for children from 2; after 15:00 ¥4,200, ¥3,200 and ¥1,900. Nagashima Resort, checked ${CHECKED}.`,
        },
        {
          q: "What does the Passport include?",
          a: "Entry to Nagashima Spa Land and unlimited rides. The hot spring and the summer pool cost extra.",
        },
        {
          q: "What are Nagashima Spa Land's hours in winter?",
          a: `They vary by date: on 4 December 2026 the amusement park opened 9:30–16:30, with last entry at 15:30. It closes for maintenance 12–14 January and 25–29 January 2027. Check the park's daily information page for your date. Nagashima Resort, checked ${CHECKED}.`,
        },
        {
          q: "Is the Nabana no Sato illumination on in winter?",
          a: `Yes. The illumination at Nabana no Sato, in the same Nagashima Resort about 10 minutes north by car, runs from 17 October 2026 to 31 May 2027, closed 6–7 January 2027. Entry is ¥3,200 at the gate or ¥3,000 at convenience stores until 22 December; 23–25 December need a ¥5,500 date-specified ticket. Checked ${CHECKED}.`,
        },
        {
          q: "Can I buy tickets at a convenience store?",
          a: "Yes, at FamilyMart and 7-Eleven in Japan. The ticket is used at the gate as it is, with no exchange.",
        },
      ]}
      related={[
        { href: "/guides/attractions/nagoya-2-day-itinerary", title: "Nagoya 2 Day Itinerary" },
        { href: "/guides/attractions/ghibli-park-tickets", title: "Ghibli Park Tickets" },
        { href: "/guides/attractions/legoland-japan-tickets", title: "LEGOLAND Japan Tickets" },
        { href: "/guides/attractions/shima-spain-village-tickets", title: "Shima Spain Village Tickets" },
      ]}
      banner={{
        title: "Coasters near Nagoya",
        desc: "Nagashima Spa Land entry with unlimited rides.",
        label: "View Spa Land tickets →",
      }}
    />
  );
}
