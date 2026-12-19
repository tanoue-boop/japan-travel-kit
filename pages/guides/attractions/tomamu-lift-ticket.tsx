import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { lakeShikotsuTomamuIceVillageDayTour } from "../../../lib/klook-links-winter-hokkaido";
import { furanoSkiBusLiftTicket, rusutsuLiftPassBusSapporo } from "../../../lib/klook-links-a35";
import { tomamuSkiBusLiftTicket, tomamuHotelsUrl } from "../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";

// Task jtk-20261207-A43 (day 1, run 8 Dec 2026). Every figure was read on 8 Dec 2026:
// snowtomamu.jp/winter/ski/ticket/ (rendered with Playwright; the window table is a hidden tab), 2026-27:
//   WEB: 1 day adult (12+) 9,200 / child (7-11) 7,200; early season 1 day (1-20 Dec 2026) 5,000 / 2,500;
//   spring 1 day (29 Mar-5 Apr 2027) 5,000 / 2,500; 4-hour 7,200 / 5,400 (21 Dec-28 Mar); no refunds or changes,
//   web price does not change so buying on the day is recommended.
//   Window: 1 day adult (12-59) 9,500 / child 7,500 / senior 60+ 9,000; 2+ days issued at the window, price = 1 day
//   x days; hotel guests (The Tower, RISONARE) 500 yen off (9,000 / 7,000 / 8,500); 4-hour 7,500 / 5,700 / 7,000;
//   After 15 (15:00-18:00, 26 Dec-28 Mar) 5,500 / 4,000 / 5,000; gondola round trip 2,500 / 1,600.
//   Age 6 and under free; no IC-card deposit; 1-5 Apr only some lifts run. Ticket desks: The Tower Adventure
//   Base 3F 8:30-16:00 (1-25 Dec), 8:30-18:00 (26 Dec-31 Mar).
// snowtomamu.jp/winter/access/: trains at Tomamu are all reserved, no ticket office at the station (buy on
//   JR East Train Reservation, at a staffed station or the machine in The Tower); free pick-up bus from Tomamu
//   Station: about 5 min to The Tower, about 10 min to RISONARE. Tomamu has limited expresses only.
// jrhokkaido.co.jp/global/english/ticket/regular/: Sapporo-Tomamu, Ltd. Exp. Tokachi / Ozora, 5,880 yen.
// Task jtk-20261219-C01 (19 Dec 2026): snowtomamu.jp/winter/en/ski/ticket/ rendered with Playwright that day;
//   every lift price above unchanged (online 1 day 9,200 / 7,200; counter 9,500 / 7,500 / 9,000; hotel guest
//   9,000 / 7,000 / 8,500). Online tickets are sold on asoview (asoview.com/channel/tickets/vaERmpDu22/).
//   Counters: The Tower Adventure Base 3F (12/1-12/25 8:30-16:00, 12/26-3/31 8:30-18:00, 4/1-4/5
//   8:30-15:30) and the Resort Center (12/1-4/5 8:30-16:00).
const ROUTE = "/guides/attractions/tomamu-lift-ticket";
const CHECKED = checkedLabel("2026-12-19");
const TITLE = "Tomamu Lift Ticket Price 2026-27: ¥9,500 / ¥9,200 Online";
const OFFICIAL = "https://www.snowtomamu.jp/winter/en/ski/ticket/";
const ACCESS = "https://www.snowtomamu.jp/winter/access/";
const JR = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html";
const TRIPCOM = tripcomHotelListUrl("shimukappu", "tomamu-lift-ticket");

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function TomamuLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb={TITLE}
      title={TITLE}
      description="Tomamu lift ticket price 2026-27: ¥9,500 a day at the window or ¥9,200 online for adults, ¥9,000 for hotel guests, ¥5,000 early and spring, under-7s free."
      h1={<>Tomamu Lift Ticket Price 2026-27: <br />¥9,500 / ¥9,200 Online</>}
      subtitle="What a day at Hoshino Resorts Tomamu costs in 2026-27, the web and hotel-guest prices, where to buy, and how to get there by train or bus."
      badges={[`Checked ${CHECKED}`, "¥9,500 window", "¥9,200 online", "Under 7 free"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A <strong>Tomamu one-day lift ticket is ¥9,500 for adults at the window and ¥9,200 online</strong> in
            2026-27. Children aged 7-11 pay ¥7,500 at the window (¥7,200 online), seniors 60+ pay ¥9,000, and children 6
            and under ski free. Guests at Tomamu The Tower or RISONARE Tomamu pay ¥9,000 at the window, ¥500 off.
          </p>
          <p className={styles.bodyText}>
            The early-season (1-20 December 2026) and spring (29 March-5 April 2027) day tickets are ¥5,000 for adults.
            Online tickets are sold on asoview and cannot be refunded or changed; the window is on the 3rd floor of The
            Tower&apos;s Adventure Base. Klook sells a Sapporo ski bus with the lift ticket included. Hoshino Resorts
            Tomamu, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: tomamuSkiBusLiftTicket.url, label: "Check the Tomamu bus + lift ticket on Klook →" }}
      stats={[
        { label: "1 day, adult (window)", value: "¥9,500" },
        { label: "1 day, adult (web)", value: "¥9,200" },
        { label: "Early / spring", value: "¥5,000" },
        { label: "Train from Sapporo", value: "¥5,880" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy online to save ¥300 a day, or stay at the resort and save ¥500 at the window.
          From Sapporo without a car, the ski bus with the ticket included is the simplest day.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Tomamu lift ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Window and web prices for 2026-27. Tickets for two days or more are issued at the window at the day price
              times the number of days. There is no IC-card deposit. Children 6 and under are free; bring them to the
              ticket desk.
            </p>
          ),
          table: {
            head: ["Ticket", "Adult", "Child (7-11)", "Senior 60+"],
            rows: [
              ["Cheapest without a resort stay: 1 day, web", "¥9,200", "¥7,200", "—"],
              ["1 day, window", "¥9,500", "¥7,500", "¥9,000"],
              ["1 day, hotel guest (window)", "¥9,000", "¥7,000", "¥8,500"],
              ["4 hours, window (21 Dec-28 Mar)", "¥7,500", "¥5,700", "¥7,000"],
              ["After 15:00 (26 Dec-28 Mar)", "¥5,500", "¥4,000", "¥5,000"],
              ["1 day, early season / spring", "¥5,000", "¥2,500", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-19. Web adult is 12 and over.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source (snowtomamu.jp)</a>.{" "}
                Klook sells the bus and lift package at its own price.
              </>
            ),
          },
        },
        {
          label: "Season",
          title: "When is the Tomamu ski season?",
          body: (
            <p className={styles.bodyText}>
              The 2026-27 tickets run from 1 December 2026 to 5 April 2027. The early-season rate covers 1-20 December
              and the spring rate 29 March-5 April; from 1 to 5 April only some lifts run. The After 15 ticket covers
              15:00-18:00 from 26 December to 28 March. The ticket desk in The Tower is open 8:30-16:00 to 25 December
              and 8:30-18:00 from 26 December.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official ticket page</a>.
            </p>
          ),
          ctas: [{ href: tomamuSkiBusLiftTicket.url, label: "Book the Sapporo bus + lift ticket on Klook →" }],
        },
        {
          label: "Access",
          title: "How do I get to Tomamu?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR Tomamu Station is on the limited express line between Sapporo and Obihiro / Kushiro. Every seat on these
              trains is reserved, and Tomamu Station has no ticket office, so buy your return ticket in advance or at the
              ticket machine in The Tower. A free resort bus meets the trains.
            </p>
          ),
          table: {
            head: ["From", "Route", "Time", "Fare (adult)"],
            rows: [
              ["Sapporo", "Ltd. Exp. Tokachi or Ozora to Tomamu", "Check JR Hokkaido", "¥5,880"],
              ["Tomamu Station", "Free resort bus to The Tower / RISONARE", "About 5 / 10 min", "Free"],
              ["Sapporo", "Ski bus with the lift ticket (Klook)", "Day trip", "Package price"],
            ],
            note: (
              <>
                Checked 8 December 2026.{" "}
                <a href={JR} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>JR Hokkaido fares</a>{" · "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Tomamu access</a>.
              </>
            ),
          },
        },
        {
          label: "Where to stay",
          title: "Where should I stay for Tomamu?",
          stay22: "tomamu",
          body: (
            <>
              <p className={styles.bodyText}>
                The resort has two hotels at the slopes, Tomamu The Tower and RISONARE Tomamu, and their guests save ¥500
                a day on lift tickets. A few smaller inns and Club Med are in the same village of Shimukappu.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={tomamuHotelsUrl} {...kBtn} className={styles.verdictBtn}>
                  Tomamu hotels on Klook →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  Compare Tomamu on Trip.com →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: the Ice Village and other Hokkaido resorts",
        intro: "Tomamu's Ice Village opens in winter, and Furano and Rusutsu also run ski buses from Sapporo.",
        tours: [lakeShikotsuTomamuIceVillageDayTour, furanoSkiBusLiftTicket, rusutsuLiftPassBusSapporo],
      }}
      links={
        <p className={styles.bodyText}>
          After the slopes, the{" "}
          <Link href="/guides/attractions/tomamu-ice-village" style={linkStyle}>Tomamu Ice Village</Link> opens at
          17:00 (20 December 2026 – 10 March 2027; free for resort hotel guests, ¥600 for day visitors). For more
          Hokkaido snow, see <Link href="/guides/attractions/furano-lift-ticket" style={linkStyle}>Furano lift ticket prices</Link>, the{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" style={linkStyle}>Hokkaido winter tours</Link> and the{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Tomamu lift ticket in 2026-27?",
          a: `A one-day adult ticket is ¥9,500 at the window and ¥9,200 online; children aged 7-11 pay ¥7,500 at the window (¥7,200 online) and seniors 60+ ¥9,000. Checked ${CHECKED}.`,
        },
        {
          q: "Is it cheaper to buy Tomamu lift tickets online?",
          a: "Yes, by ¥300 a day for adults (¥9,200 against ¥9,500), on Tomamu's asoview shop. Online tickets cannot be refunded or changed, and Tomamu says the web price does not change, so it suggests buying on the day.",
        },
        {
          q: "Do children ski free at Tomamu?",
          a: "Children aged 6 and under ski free. Bring them to the ticket desk to get their ticket.",
        },
        {
          q: "How do I get to Tomamu from Sapporo?",
          a: "Take the limited express Tokachi or Ozora to Tomamu (¥5,880 on JR Hokkaido's price list), then the free resort bus, about 5 minutes to The Tower. All seats are reserved and Tomamu Station has no ticket office.",
        },
        {
          q: "Is there a discount for hotel guests?",
          a: "Yes. Guests of Tomamu The Tower and RISONARE Tomamu pay ¥500 less at the window: ¥9,000 for adults.",
        },
      ]}
      related={[
        { href: "/guides/attractions/furano-lift-ticket", title: "Furano Lift Ticket Prices" },
        { href: "/guides/attractions/rusutsu-lift-ticket", title: "Rusutsu Lift Ticket Prices" },
        { href: "/guides/attractions/hokkaido-winter-tours", title: "Hokkaido Winter Tours" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
      ]}
      banner={{
        title: "Ski Tomamu from Sapporo",
        desc: "The ski bus with the lift ticket included.",
        label: "View the Tomamu bus + lift →",
      }}
    />
  );
}
