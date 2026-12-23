import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { nikkoWorldHeritageDayTour, klookEsim, type KlookSameDayCard } from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { tobuWorldSquareTicket, edoWonderlandTicket, nikkoPassTobu } from "../../../lib/klook-links-a35";

// Task jtk-20261202-A35 (day 6, run 28 Nov 2026). Every figure is from Tobu World
// Square's own Japanese pages, read by node fetch on 28 Nov 2026: tobuws.co.jp/ticket/
// (same-day ticket adult junior-high and up 2,800 yen, child 4+ 1,400; disability 1,400 /
// 800), /information/ (November 2026 9:00-16:00 to 9:00-17:00 by date; December 2026
// 9:30-16:00 every day; January 2027 9:30-16:00 or 16:30, closed 18-24 January 2027; entry
// until one hour before closing), /park-guide/ (102 buildings from 22 countries and
// regions), /park-guide/exhibit/ (1:25 scale) and /access/ (Tobu World Square Station;
// about 2 hours by limited express from Asakusa; bus about 5 min from Kinugawa-Onsen
// Station stop 3). No Klook price is printed (Klook answers with 403).
// C01 (23 Dec 2026, first title change): GSC 24 Nov–21 Dec landed on "tobu world square tickets" and
// "ticket price". tobuws.co.jp/ticket/ and /information/ re-read by node fetch on 23 Dec: same-day ticket
// adult 2,800 / child 1,400 unchanged; the page lists advance-ticket sellers (KKday, NIKKO MaaS, TOBU MALL,
// Kinugawa hotels, Kinugawa-Onsen and Tobu-Nikko tourist centres, Seven Ticket, Lawson Ticket, JTB leisure
// ticket, Tobu Top Tours) but prints no separate advance price; December 9:30–16:00 daily, entry until one
// hour before closing, closed 18–24 Jan 2027.
const ROUTE = "/guides/attractions/tobu-world-square-tickets";
const CHECKED = checkedLabel("2026-12-23");
const TITLE = "Tobu World Square Tickets 2026: ¥2,800 & Where to Buy Ahead";

// Same-day cards under the answer (no prices): Edo Wonderland, the NIKKO PASS and the eSIM.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Same day in Kinugawa",
    label: edoWonderlandTicket.title,
    why: "Edo Wonderland is in the same Kinugawa area — the park closes at 16:00 in winter, so pair it with an early start.",
    ctaLabel: "Check Edo Wonderland tickets →",
    url: edoWonderlandTicket.url,
  },
  {
    kind: "Train from Tokyo",
    label: nikkoPassTobu.title,
    why: "The Tobu line from Asakusa runs through Kinugawa to Nikko; the pass covers the round trip.",
    ctaLabel: "Check the NIKKO PASS →",
    url: nikkoPassTobu.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "For the Kinugawa bus and Tobu train times on the way back after the 16:00 close.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];
const OFFICIAL = "https://www.tobuws.co.jp/ticket/";
const HOURS = "https://www.tobuws.co.jp/information/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function TobuWorldSquareTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Tobu World Square Tickets"
      title={TITLE}
      description="Tobu World Square tickets 2026: ¥2,800 adults, ¥1,400 children; no lower advance price listed. Open 9:30–16:00 in December, by bus from Kinugawa-Onsen."
      h1={<>Tobu World Square Tickets 2026: ¥2,800 &amp; Where to Buy Ahead <br />(Hours, Access)</>}
      subtitle="The park of miniature world landmarks in Kinugawa, Nikko: prices, winter hours, the January closure and the train from Tokyo."
      badges={[`Checked ${CHECKED}`, "¥2,800 adult", "Kinugawa"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Going to Kinugawa? What else to book for the day" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            A Tobu World Square ticket is <strong>¥2,800 for adults</strong> (junior high school and up) and ¥1,400
            for children aged 4 and over; in December 2026 the park is open <strong>9:30–16:00</strong> (entry until
            15:00), and it is about 5 minutes by bus from stop 3 at Kinugawa-Onsen Station; the park also has its own
            Tobu line station, Tobu World Square.
          </p>
          <p className={styles.bodyText}>
            <strong>Buying ahead does not lower the price</strong>: the official ticket page shows only the ¥2,800
            same-day price and lists the advance sellers (Kinugawa hotels, the Kinugawa-Onsen and Tobu-Nikko tourist
            centres, Seven Ticket, Lawson Ticket, JTB and others) without a separate advance price. The park shows 102
            buildings from 22 countries and regions at 1:25 scale and closes from 18 to 24 January 2027. Klook sells the
            ticket too. Tobu World Square, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: tobuWorldSquareTicket.url, label: "Check Tobu World Square tickets on Klook →" }}
      stats={[
        { label: "Adult", value: "¥2,800" },
        { label: "Child (4+)", value: "¥1,400" },
        { label: "December hours", value: "9:30–16:00" },
        { label: "Closed", value: "18–24 Jan 2027" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> in winter, arrive by 15:00 — entry ends an hour before the 16:00 close. Pair it
          with Edo Wonderland or the Kinugawa onsen town on the same line.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How Much Is a Tobu World Square Ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Adult covers junior high school and up; children are 4 and over. With a disability certificate the
              ticket is ¥1,400 (adult) or ¥800 (child).
            </p>
          ),
          table: {
            head: ["Ticket", "Adult (junior high +)", "Child (4+)"],
            rows: [
              ["Same-day ticket", "¥2,800", "¥1,400"],
              ["Disability rate", "¥1,400", "¥800"],
            ],
            note: (
              <>
                Tobu World Square prices, checked {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.
                Klook sells the ticket at its own price; show the Klook QR code at the counter for a paper ticket.
              </>
            ),
          },
        },
        {
          label: "Hours and access",
          title: "When is it open and how do you get there?",
          body: (
            <p className={styles.bodyText}>
              December 2026: 9:30–16:00 daily. January 2027: 9:30–16:00 or 16:30 depending on the date, closed 18–24
              January. Take the Tobu line to Tobu World Square Station (about 2 hours by limited express from
              Asakusa), or the bus from stop 3 at Kinugawa-Onsen Station, about 5 minutes.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>Daily calendar</a>.
            </p>
          ),
          ctas: [{ href: tobuWorldSquareTicket.url, label: "Book Tobu World Square on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: Kinugawa and Nikko",
        intro: "Edo Wonderland is in the same Kinugawa area, and the Tobu line continues to Nikko.",
        tours: [edoWonderlandTicket, nikkoPassTobu, nikkoWorldHeritageDayTour],
      }}
      links={
        <p className={styles.bodyText}>
          For the rest of the trip, see the{" "}
          <Link href="/guides/attractions/nikko-day-trip" style={linkStyle}>Nikko day trip from Tokyo</Link> (the same Tobu line from Asakusa, ¥3,050 one way to Tobu-Nikko by limited express),{" "}
          <Link href="/guides/attractions/edo-wonderland-tickets" style={linkStyle}>Edo Wonderland tickets</Link> and the{" "}
          <Link href="/guides/transport/nikko-pass" style={linkStyle}>Nikko Pass</Link> guide. Further north in
          Tochigi,{" "}
          <Link href="/guides/attractions/nasu-safari-park-tickets" style={linkStyle}>Nasu Safari Park</Link> is a
          drive-through safari.
          {" "}For a family day in Nasu, <Link href="/guides/attractions/nasu-highland-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nasu Highland Park</Link> and <Link href="/guides/attractions/rindo-lake-family-ranch-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Rindo Lake Family Ranch</Link> each charge ¥1,600 for adult entry.
        </p>
      }
      faq={[
        {
          q: "How much is a Tobu World Square ticket?",
          a: `¥2,800 for adults (junior high and up) and ¥1,400 for children aged 4 and over. Checked ${CHECKED}.`,
        },
        {
          q: "Are Tobu World Square advance tickets cheaper?",
          a: `Not on the official ticket page, which shows one price (¥2,800 adult, ¥1,400 child) and lists where advance tickets are sold — Kinugawa hotels, the Kinugawa-Onsen and Tobu-Nikko tourist centres, Seven Ticket, Lawson Ticket and JTB — without a lower advance price. Checked ${CHECKED}.`,
        },
        {
          q: "What are the opening hours in winter?",
          a: "9:30–16:00 every day in December 2026, and 9:30–16:00 or 16:30 in January 2027. Entry ends one hour before closing.",
        },
        {
          q: "Is Tobu World Square closed in January?",
          a: "Yes, from 18 to 24 January 2027.",
        },
        {
          q: "How do I get there from Tokyo?",
          a: "Take the Tobu line from Asakusa to Tobu World Square Station, about 2 hours by limited express, or a 5-minute bus from Kinugawa-Onsen Station.",
        },
        {
          q: "Can I buy Tobu World Square tickets on Klook?",
          a: "Yes. Klook sells an admission ticket; show the QR code at the counter to receive a paper ticket.",
        },
      ]}
      related={[
        { href: "/guides/attractions/nikko-day-trip", title: "Nikko Day Trip" },
        { href: "/guides/attractions/edo-wonderland-tickets", title: "Edo Wonderland Tickets" },
        { href: "/guides/transport/nikko-pass", title: "Nikko Pass" },
        { href: "/guides/attractions/nasu-safari-park-tickets", title: "Nasu Safari Park Tickets" },
      ]}
      banner={{
        title: "The world at 1:25 scale",
        desc: "Admission to Tobu World Square in Kinugawa.",
        label: "View Tobu World Square tickets →",
      }}
    />
  );
}
