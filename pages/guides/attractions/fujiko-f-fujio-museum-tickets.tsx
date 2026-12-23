import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { sanrioPurolandTicket, klookEsim, type KlookSameDayCard } from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { fujikoMuseumTicket, yomiurilandTicket, ghibliMuseumTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261208-A35 (day 12, run 28 Nov 2026). Every figure is from the museum's own page, read by node fetch on 28 Nov 2026:
// fujiko-museum.com/ticket/ (hours 10:00-18:00; timed reservation only, no tickets sold at the museum; adult and
// university 1,000, high and junior high 700, child 4+ 500, 3 and under free; seven entry times 10:00-16:00, each
// with a one-hour entry window, not a time-limited session; official tickets can be cancelled up to 3 days before;
// no parking; shuttle bus from Noborito Station every 10-15 minutes, about 9 minutes, 220 yen adult, 110 child).
// No Klook price is printed (Klook answers 403).
// C01 (8 Dec 2026): re-read fujiko-museum.com/ticket/, /english.html and the official ticket site
// www.e-tix.jp/fujiko-museum/ — prices unchanged; tickets are sold only on e-tix ("当サイトからのみ予約可能",
// in Japanese, English, Chinese and Korean), not Lawson; QR ticket by card or d払い, or pay and print at
// 7-Eleven; 16th–end of month on sale on the 5th at 10:00, 1st–15th of next month on the 20th at 10:00;
// closed every Tuesday and over the New Year; up to 6 tickets per purchase. Title leads on "Doraemon
// Museum" (the GSC queries at 5.5–7.8) with the museum's own name in brackets.
// C01 (23 Dec 2026, second and last title change): GSC 24 Nov–21 Dec landed on "fujiko f fujio museum tickets"
// (51 impressions, 11.0) ahead of "doraemon museum tickets" (8), so the museum's own name leads and Doraemon
// Museum follows in brackets, with the adult price. fujiko-museum.com/ticket/ re-read by node fetch on 23 Dec:
// adult 1,000 / 700 / 500, timed reservation only, no tickets sold at the museum — unchanged.
const ROUTE = "/guides/attractions/fujiko-f-fujio-museum-tickets";
const CHECKED = checkedLabel("2026-12-08");
const PRICE_CHECKED = checkedLabel("2026-12-23");
const OFFICIAL = "https://fujiko-museum.com/ticket/";
const HOURS = "https://fujiko-museum.com/ticket/";
const ETIX = "https://www.e-tix.jp/fujiko-museum/";
const TITLE = "Fujiko F Fujio Museum Tickets (Doraemon Museum) 2026: ¥1,000";

// Same-day cards under the answer (no prices): nearby family day out, Ghibli Museum and the eSIM.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Same afternoon",
    label: yomiurilandTicket.title,
    why: "Yomiuriland is on the same Odakyu and Keio side of Kawasaki — pair it with an early museum entry slot.",
    ctaLabel: "Check Yomiuriland tickets →",
    url: yomiurilandTicket.url,
  },
  {
    kind: "Character museum",
    label: ghibliMuseumTicket.title,
    why: "The other character museum in western Tokyo that sells only dated tickets — book both before the trip.",
    ctaLabel: "Check Ghibli Museum tickets →",
    url: ghibliMuseumTicket.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "The museum's entry ticket is a QR code on your phone, so you need data at the door.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function FujikoFFujioMuseumTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb={TITLE}
      title={TITLE}
      description="Fujiko F. Fujio Museum (Doraemon Museum) tickets 2026: ¥1,000 adults, ¥700 teens, ¥500 age 4+. Timed entry sold only online on e-tix — none at the door."
      h1={<>Fujiko F Fujio Museum Tickets (Doraemon Museum) 2026: ¥1,000, <br />Timed Entry, No Door Sales</>}
      subtitle="What the Doraemon museum in Kawasaki costs, where the official tickets are sold, how the timed entry works, and how to get there from Shinjuku."
      badges={[`Checked ${PRICE_CHECKED}`, "Adults ¥1,000", "Timed entry"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Booked the museum? What else to book for the day" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            Fujiko F. Fujio Museum (Doraemon Museum) tickets are <strong>¥1,000 for adults</strong> and university
            students, and you must <strong>buy a dated, timed ticket online before you go — the museum sells none at
            the door</strong>. High and junior high school students pay ¥700 and children from age 4 ¥500; 3 and under
            are free. Tickets are sold only on the museum&apos;s official ticket site (e-tix.jp, in English too), not at
            Lawson; you pay by card or at a 7-Eleven. Prices re-read on the museum&apos;s ticket page {PRICE_CHECKED}.
          </p>
          <p className={styles.bodyText}>
            Tickets for the 16th to the end of a month go on sale on the 5th at 10:00, and for the 1st to 15th of the next
            month on the 20th. The museum is open 10 a.m. to 6 p.m. and closed every Tuesday and over the New Year, with
            seven entry times from 10 a.m. to 4 p.m.; once inside you can stay until closing. Klook also sells a timed
            ticket. Fujiko F. Fujio Museum and its ticket site, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: fujikoMuseumTicket.url, label: "Check the Fujiko F Fujio Museum ticket on Klook →" }}
      stats={[
        { label: "Adult", value: "¥1,000" },
        { label: "Junior/senior high", value: "¥700" },
        { label: "Age 4+", value: "¥500" },
        { label: "Entry times", value: "10:00–16:00" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy the ticket before you go, because the museum sells none at the door; pick an early
          entry time if you want the whole afternoon there.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How Much Is a Fujiko F. Fujio Museum Ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Prices include tax. Visitors with a disability certificate and one helper enter free but still need a ticket.
            </p>
          ),
          table: {
            head: ["Ticket", "Price"],
            rows: [
              ["Adult and university student", "¥1,000"],
              ["High and junior high school", "¥700"],
              ["Child (4 and over)", "¥500"],
              ["3 and under", "Free (no ticket)"],
            ],
            note: (
              <>
                Official prices, last checked {PRICE_CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.{" "}
                Official tickets can be cancelled up to 3 days before. Klook sells its ticket at its own price and terms.
              </>
            ),
          },
        },
        {
          label: "Booking",
          title: "Where do you buy Doraemon Museum tickets — Lawson or online?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Online only, on the museum&apos;s official ticket site at e-tix.jp, which the museum says is the only place it
              takes reservations; Lawson no longer appears anywhere on the official pages. Up to 6 tickets per purchase.
            </p>
          ),
          table: {
            head: ["Question", "Official answer"],
            rows: [
              ["Where to buy (answer)", "e-tix.jp/fujiko-museum only — Japanese, English, Chinese, Korean"],
              ["Lawson / Loppi", "Not a sales channel on the official pages"],
              ["Pay and receive", "QR ticket by credit card or d払い (no fee), or pay and print at 7-Eleven"],
              ["Sale dates", "16th–end of month: on sale the 5th, 10:00 · 1st–15th of next month: on sale the 20th, 10:00"],
              ["Door sales", "None"],
              ["Closed", "Every Tuesday, and the New Year holidays (some special openings)"],
              ["Cancel or change", "Cancel up to 3 days before; or move to the same weekday and time within a month"],
            ],
            note: (
              <>
                Last checked: 2026-12-08.{" "}
                <a href={ETIX} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official ticket site (e-tix.jp)</a>{" "}
                ·{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>fujiko-museum.com/ticket</a>.
              </>
            ),
          },
          ctas: [{ href: fujikoMuseumTicket.url, label: "Or book the Doraemon Museum ticket on Klook →" }],
        },
        {
          label: "Hours and access",
          title: "Entry times and getting there",
          body: (
            <p className={styles.bodyText}>
              The museum is open 10 a.m. to 6 p.m. Entry is in seven slots on the hour from 10 a.m. to 4 p.m.; each slot can enter
              within one hour, and you can stay until closing. There is no parking. A shuttle bus from Noborito Station
              (Odakyu Line and JR Nambu Line) runs every 10 to 15 minutes and takes about 9 minutes, ¥220 for adults.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>Official calendar</a>.
            </p>
          ),
          ctas: [{ href: fujikoMuseumTicket.url, label: "Book the Fujiko F Fujio Museum on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: more of western Tokyo",
        intro: "The museum is near Noborito, close to these family days out.",
        tours: [yomiurilandTicket, ghibliMuseumTicket, sanrioPurolandTicket],
      }}
      links={
        <p className={styles.bodyText}>
          For other character museums, see <Link href="/guides/attractions/ghibli-museum-tickets" style={linkStyle}>Ghibli Museum tickets</Link> and
          <Link href="/guides/attractions/sanrio-puroland-tickets" style={linkStyle}>Sanrio Puroland</Link>. Nearby is <Link href="/guides/attractions/yomiuriland-tickets" style={linkStyle}>Yomiuriland</Link>;
          for family plans, see <Link href="/guides/attractions/tokyo-itinerary-with-kids" style={linkStyle}>Tokyo with kids</Link>.
        </p>
      }
      faq={[
        {
          q: "How much are Fujiko F. Fujio Museum (Doraemon Museum) tickets?",
          a: `Adults and university students pay ¥1,000, high and junior high school students ¥700, and children from 4 ¥500. Children 3 and under are free. Checked ${PRICE_CHECKED}.`,
        },
        {
          q: "Can you buy Fujiko F. Fujio Museum tickets at the door?",
          a: `No. The museum sells no tickets on site; every visitor needs a ticket for a set date and entry time, bought in advance on the official e-tix.jp site (or as a Klook ticket). Checked ${PRICE_CHECKED}.`,
        },
        {
          q: "Are Doraemon Museum tickets sold only at Lawson?",
          a: `No. The official tickets are sold only online on the museum's ticket site, e-tix.jp, in English as well as Japanese; you pay by card or d払い for a QR ticket, or pay and print at a 7-Eleven. Lawson is not a sales channel on the official pages, and nothing is sold at the museum. Checked ${CHECKED}.`,
        },
        {
          q: "When do Doraemon Museum tickets go on sale?",
          a: "Tickets for the 16th to the end of a month go on sale on the 5th of that month at 10:00, and tickets for the 1st to 15th of the next month on the 20th at 10:00. The museum is closed every Tuesday and over the New Year.",
        },
        {
          q: "How do I get there?",
          a: "Take the Odakyu Line or JR Nambu Line to Noborito, then the shuttle bus (about 9 minutes, ¥220 for adults). There is no parking.",
        },
        {
          q: "What are the entry times?",
          a: "Seven a day, on the hour from 10:00 to 16:00, each with a one-hour window to enter.",
        },
      ]}
      related={[
        { href: "/guides/attractions/ghibli-museum-tickets", title: "Ghibli Museum Tickets" },
        { href: "/guides/attractions/yomiuriland-tickets", title: "Yomiuriland Tickets" },
        { href: "/guides/attractions/sanrio-puroland-tickets", title: "Sanrio Puroland Tickets" },
        { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "Tokyo Itinerary with Kids" },
      ]}
      banner={{
        title: "Doraemon day in Kawasaki",
        desc: "A timed ticket for the Fujiko F Fujio Museum.",
        label: "View the museum ticket →",
      }}
    />
  );
}
