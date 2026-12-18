import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { snowMonkeysZenkojiSakeNaganoTour } from "../../../lib/klook-links-winter-honshu";
import { nozawaOnsenLiftTicket, suginoharaLiftTicket } from "../../../lib/klook-links-a35";
import { lotteAraiLiftTicket, lotteAraiResortHotelUrl } from "../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";

// Task jtk-20261207-A43 (day 1, run 8 Dec 2026). Every figure was read on 8 Dec 2026:
// lottehotel.com/arai-resort/en/snow/ski-lift/economy-class (rendered with Playwright), Economy Class, peak season
//   12 Dec 2026 (Sat)-21 Mar 2027 (Sun): adult 19-49 / 50+ / child 7-18: 1 day 7,777 / 7,300 / 5,555;
//   PM (from 11:00) 6,800 / 6,300 / 5,000; Sanroku Pass (Sanroku No.1 and No.2 lifts) 5,500 / 5,000 / 4,500;
//   2 days 15,000 / 14,000 / 10,000; 3 days 22,000 / 20,500 / 14,500; 4 days 29,000 / 27,000 / 19,000;
//   5 days 36,000 / 33,500 / 23,500; tickets usable from 8:30; 6 and under free (ticket issued at the Ticket
//   Center with the child); 50+ must show ID; no refunds for personal reasons. Spring and night prices are on
//   other tabs of the same page and were not read.
// .../ski-lift/online-ticket: online is cheaper than at the resort; QR exchanged at machines (P1 arcade, ARAI
//   Building basement, Village Station 1F); return the card for an in-resort discount coupon.
// .../about/location: free shuttle bus (reservation) LOTTE ARAI RESORT <-> Joetsumyoko Station West Exit, for
//   hotel visitors and guests only.
const ROUTE = "/guides/attractions/lotte-arai-lift-ticket";
const CHECKED = checkedLabel("2026-12-08");
const OFFICIAL = "https://www.lottehotel.com/arai-resort/en/snow/ski-lift/economy-class";
const ONLINE = "https://www.lottehotel.com/arai-resort/en/snow/ski-lift/online-ticket";
const ACCESS = "https://www.lottehotel.com/arai-resort/en/about/location";
const TRIPCOM = tripcomHotelListUrl("myoko", "lotte-arai-lift-ticket");

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function LotteAraiLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Lotte Arai lift ticket"
      title="Lotte Arai Lift Ticket Price 2026-27: Day & Multi-Day"
      description="Lotte Arai lift ticket 2026-27: Economy ¥7,777 a day for adults, ¥5,555 for ages 7-18, under-7s free; 5 days ¥36,000. Free shuttle from Joetsumyoko."
      h1={<>Lotte Arai Lift Ticket Price 2026-27: <br />Day &amp; Multi-Day Passes</>}
      subtitle="What a day at Lotte Arai Resort in Myoko costs in the 2026-27 peak season, the multi-day passes, buying online, and the shuttle from the shinkansen."
      badges={[`Checked ${CHECKED}`, "¥7,777 a day", "Under 7 free"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A <strong>Lotte Arai one-day Economy ticket is ¥7,777 for adults</strong> (19-49) in the 2026-27 peak
            season, 12 December 2026 to 21 March 2027. Skiers aged 50 and over pay ¥7,300, ages 7-18 pay ¥5,555, and
            children 6 and under ride free. Tickets work from 8:30; a PM ticket from 11:00 is ¥6,800.
          </p>
          <p className={styles.bodyText}>
            The resort says buying online is cheaper than at the ticket centre; you exchange the QR code at a machine
            and go straight to the gondola. Klook sells the one-day Economy ticket. Lotte Arai Resort, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: lotteAraiLiftTicket.url, label: "Check the Lotte Arai ticket on Klook →" }}
      stats={[
        { label: "1 day, adult", value: "¥7,777" },
        { label: "1 day, 7-18", value: "¥5,555" },
        { label: "PM (from 11:00)", value: "¥6,800" },
        { label: "5 days, adult", value: "¥36,000" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> ¥7,777 a day in the peak season, and ¥36,000 for five days (¥7,200 a day). Buy
          online rather than at the counter.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Lotte Arai lift ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Economy Class prices for the peak season. Ages 50 and over must show ID. Free tickets for children 6 and
              under are issued at the Ticket Center with the child present. The Sanroku Pass covers only the two lower
              lifts. Spring and night-ski prices are listed separately on the resort&apos;s page.
            </p>
          ),
          table: {
            head: ["Ticket", "Adult 19-49", "50+", "Child 7-18"],
            rows: [
              ["1 day", "¥7,777", "¥7,300", "¥5,555"],
              ["PM (from 11:00)", "¥6,800", "¥6,300", "¥5,000"],
              ["2 days", "¥15,000", "¥14,000", "¥10,000"],
              ["3 days", "¥22,000", "¥20,500", "¥14,500"],
              ["5 days", "¥36,000", "¥33,500", "¥23,500"],
              ["Sanroku Pass (lower lifts)", "¥5,500", "¥5,000", "¥4,500"],
            ],
            note: (
              <>
                Official Economy Class prices, peak season, checked {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.{" "}
                Klook sells the one-day ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Season and buying",
          title: "When is peak season, and how do I buy online?",
          body: (
            <p className={styles.bodyText}>
              Peak-season prices apply from 12 December 2026 to 21 March 2027. Tickets bought online show a QR code that
              you exchange at machines in the P1 parking arcade, the ARAI Building basement or Village Station, then go
              to the gate. Return the card after use for a discount coupon at the resort&apos;s onsen and restaurants.
              Refunds are given only if every lift is closed all day.{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>Official online ticket page</a>.
            </p>
          ),
          ctas: [{ href: lotteAraiLiftTicket.url, label: "Book the Lotte Arai ticket on Klook →" }],
        },
        {
          label: "Access",
          title: "How do I get to Lotte Arai Resort?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Take the Hokuriku Shinkansen to Joetsumyoko. The resort runs a free shuttle from the station&apos;s West
              Exit, which it says is only for hotel visitors and guests; book it in advance.{" "}
              <a href={ACCESS} target="_blank" rel="noopener" style={linkStyle}>Official access page</a>.
            </p>
          ),
          table: {
            head: ["From", "Route", "Time", "Fare"],
            rows: [
              ["Tokyo", "Hokuriku Shinkansen to Joetsumyoko", "Check JR East", "Check JR East"],
              ["Joetsumyoko Station (West Exit)", "Lotte Arai free shuttle bus, reservation needed", "Shuttle timetable", "Free"],
              ["Joetsumyoko Station", "Taxi (Kubiki Taxi, IM Taxi)", "—", "Ask the taxi company"],
            ],
            note: <>Checked {CHECKED}. The shuttle is only for hotel visitors and guests.</>,
          },
        },
        {
          label: "Where to stay",
          title: "Where should I stay for Lotte Arai?",
          stay22: "lotteArai",
          body: (
            <>
              <p className={styles.bodyText}>
                Lotte Arai Resort has its own hotel at the base of the gondola. Other places to stay are around Arai
                Station and Akakura Onsen in Myoko, a drive away.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={lotteAraiResortHotelUrl} {...kBtn} className={styles.verdictBtn}>
                  Lotte Arai Resort on Klook →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  Compare Myoko on Trip.com →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: Myoko and Nagano",
        intro: "Myoko Suginohara is in the same city, and Nagano is one stop away on the Hokuriku Shinkansen.",
        tours: [suginoharaLiftTicket, nozawaOnsenLiftTicket, snowMonkeysZenkojiSakeNaganoTour],
      }}
      links={
        <p className={styles.bodyText}>
          For another Myoko resort, see <Link href="/guides/attractions/myoko-suginohara-lift-ticket" style={linkStyle}>Myoko Suginohara lift ticket prices</Link>. To
          plan the week, see the <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link> and{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" style={linkStyle}>Nozawa Onsen ski</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Lotte Arai lift ticket?",
          a: `A one-day Economy ticket is ¥7,777 for adults aged 19-49, ¥7,300 for 50 and over and ¥5,555 for ages 7-18 in the 2026-27 peak season. Checked ${CHECKED}.`,
        },
        {
          q: "Do children ski free at Lotte Arai?",
          a: "Children aged 6 and under ride free. Their tickets are issued at the Ticket Center, and the child must come to the counter.",
        },
        {
          q: "Is it cheaper to buy Lotte Arai tickets online?",
          a: "Yes. The resort says online tickets cost less than at the ski resort, and you skip the line by exchanging a QR code at a machine.",
        },
        {
          q: "When is the 2026-27 peak season?",
          a: "From 12 December 2026 to 21 March 2027. Spring prices apply after that.",
        },
        {
          q: "How do I get to Lotte Arai from Tokyo?",
          a: "Take the Hokuriku Shinkansen to Joetsumyoko, then the resort's free shuttle bus from the West Exit, which you need to book in advance.",
        },
      ]}
      related={[
        { href: "/guides/attractions/myoko-suginohara-lift-ticket", title: "Myoko Suginohara Lift Ticket" },
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "Nozawa Onsen Lift Ticket Prices" },
        { href: "/guides/attractions/shiga-kogen-lift-ticket", title: "Shiga Kogen Lift Ticket Prices" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
      ]}
      banner={{
        title: "Ski Lotte Arai in Myoko",
        desc: "A one-day Economy lift ticket.",
        label: "View the Lotte Arai ticket →",
      }}
    />
  );
}
