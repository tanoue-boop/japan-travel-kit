import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { legolandJapanTicket } from "../../../lib/klook-links";
import { higashiyamaZooTicket, scmaglevRailwayParkTicket, portOfNagoyaAquariumTicket } from "../../../lib/klook-links-a35";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { higashiyamaSameDayCards } from "../../../lib/klook-links-c1224";

// Task jtk-20261209-A35 (day 13, run 28 Nov 2026) built this page from higashiyama.city.nagoya.jp/english/.
// C01 (24 Dec 2026, task jtk-20261224-C01): both official fee pages re-read by node fetch —
// higashiyama.city.nagoya.jp/english/ and the Japanese /01_annai/01_01kaien/ — and the fees have gone up
// from the 28 Nov figures: adult (high school and up) 800 yen; groups of 30+ 720, 100+ 640; annual pass
// 3,200; "Garden and Sky Tower Ticket" (スカイタワー共通券) 880; junior high and younger free; with a
// same-day Nagoya subway 1-day / Donichi Eco / 24-hour ticket, adults pay 640; parking 1,000 a car.
// Hours 9:00-16:50, tickets until 16:30; closed Mondays (the next non-holiday weekday when Monday is a
// holiday) and 29 Dec - 1 Jan. Access (28 Nov): 3 min from exit 3 of Higashiyama Koen Station.
// The landing query is the official name "Higashiyama Zoo and Botanical Gardens", which now leads the
// title (1st title change). No Klook price is printed (Klook answers 403).
const ROUTE = "/guides/attractions/higashiyama-zoo-tickets";
const TITLE = "Higashiyama Zoo and Botanical Gardens Tickets 2026: ¥800";
const CHECKED = checkedLabel("2026-12-24");
const ACCESS_CHECKED = checkedLabel("2026-11-28");
const OFFICIAL = "https://www.higashiyama.city.nagoya.jp/english/";
const OFFICIAL_JA = "https://www.higashiyama.city.nagoya.jp/01_annai/01_01kaien/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function HigashiyamaZooTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Higashiyama Zoo tickets"
      title={TITLE}
      description="Higashiyama Zoo and Botanical Gardens tickets 2026: ¥800 adults, free for junior high and younger, ¥880 with Sky Tower. 9:00–16:50, closed Mondays."
      h1={<>Higashiyama Zoo and Botanical Gardens Tickets 2026: <br />¥800, Junior High Free &amp; Sky Tower ¥880</>}
      subtitle="What Nagoya’s zoo and botanical gardens cost, when they open, and the combined ticket with the Sky Tower."
      badges={[`Checked ${CHECKED}`, "Adults ¥800", "Junior high free"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="Going to Higashiyama? What else to book in Nagoya" cards={higashiyamaSameDayCards} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>Higashiyama Zoo and Botanical Gardens tickets are ¥800 for adults</strong> (high school and older),{" "}
            <strong>free for junior high school students and younger</strong>, and ¥880 for the Garden and Sky Tower
            ticket, which adds the Higashiyama Sky Tower. One ticket covers both the zoo and the botanical gardens.
          </p>
          <p className={styles.bodyText}>
            Show a same-day Nagoya subway 1-day ticket, Donichi Eco Kippu or 24-hour ticket at the gate and adults pay
            ¥640. It is open 9 a.m. to 4:50 p.m. (tickets until 4:30 p.m.) and closed on Mondays, or the next weekday when
            Monday is a holiday, and from 29 December to 1 January. Klook sells entry and Sky Tower tickets. Higashiyama Zoo
            and Botanical Gardens fee pages, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: higashiyamaZooTicket.url, label: "Check the Higashiyama Zoo ticket on Klook →" }}
      stats={[
        { label: "Adult", value: "¥800" },
        { label: "Junior high and younger", value: "Free" },
        { label: "With Sky Tower", value: "¥880" },
        { label: "Hours", value: "9:00–16:50" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> children up to junior high go free, so a family pays only for the adults; arrive
          early, because some animals go back to their houses from about 4 p.m.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much are Higashiyama Zoo and Botanical Gardens tickets?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The same ticket covers the zoo and the botanical gardens. Groups of 30 or more pay ¥720 per adult, groups of 100
              or more ¥640. The annual pass is ¥3,200.
            </p>
          ),
          table: {
            head: ["Ticket", "Price"],
            rows: [
              ["Adult (high school and older)", "¥800"],
              ["Junior high school and younger", "Free"],
              ["Garden and Sky Tower ticket", "¥880"],
              ["Adult with a same-day Nagoya subway day ticket", "¥640"],
              ["Group of 30+ (per adult)", "¥720"],
              ["Annual pass", "¥3,200"],
            ],
            note: (
              <>
                Last checked: 2026-12-24.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official English page</a>{" "}
                ·{" "}
                <a href={OFFICIAL_JA} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Japanese fee page</a>.{" "}
                Parking is ¥1,000 a car. Klook sells its ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Hours and access",
          title: "When is Higashiyama Zoo open?",
          body: (
            <p className={styles.bodyText}>
              From 9 a.m. to 4:50 p.m.; tickets are sold until 4:30 p.m., and some animals go back inside from about 4 p.m.
              It is closed on Mondays (the next weekday when Monday is a holiday) and from 29 December to 1 January. Exit 3 of
              Higashiyama Koen Station on the Higashiyama subway line is a three-minute walk (checked {ACCESS_CHECKED}).{" "}
              <a href={OFFICIAL_JA} target="_blank" rel="noopener" style={linkStyle}>Official calendar</a>.
            </p>
          ),
          ctas: [{ href: higashiyamaZooTicket.url, label: "Book Higashiyama Zoo on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: more of Nagoya",
        intro: "Higashiyama is on the subway from Nagoya Station, so the zoo pairs with these.",
        tours: [scmaglevRailwayParkTicket, portOfNagoyaAquariumTicket, legolandJapanTicket],
      }}
      links={
        <p className={styles.bodyText}>
          For the rest of the trip, see the <Link href="/guides/attractions/nagoya-2-day-itinerary" style={linkStyle}>Nagoya 2-day itinerary</Link> and
          <Link href="/guides/attractions/nagoya-castle-tickets" style={linkStyle}>Nagoya Castle</Link>. For another day with children, see the
          <Link href="/guides/attractions/port-of-nagoya-aquarium-tickets" style={linkStyle}>Port of Nagoya Aquarium</Link> or the
          <Link href="/guides/attractions/scmaglev-railway-park-tickets" style={linkStyle}>SCMAGLEV and Railway Park</Link>.
        </p>
      }
      faq={[
        {
          q: "How much are Higashiyama Zoo and Botanical Gardens tickets?",
          a: `¥800 for adults (high school and older); junior high school students and younger are free. With a same-day Nagoya subway day ticket, adults pay ¥640. Checked ${CHECKED}.`,
        },
        {
          q: "How much is the Sky Tower ticket?",
          a: `The Garden and Sky Tower ticket, for the zoo, botanical gardens and Higashiyama Sky Tower, is ¥880. Checked ${CHECKED}.`,
        },
        {
          q: "What are the opening hours?",
          a: "9:00 to 16:50, with tickets sold until 16:30.",
        },
        {
          q: "Which day is it closed?",
          a: "Mondays (or the next weekday when Monday is a public holiday) and 29 December to 1 January.",
        },
        {
          q: "How do I get there?",
          a: "Three minutes on foot from exit 3 of Higashiyama Koen Station on the Higashiyama subway line; Hoshigaoka Station is closer to the botanical gardens.",
        },
      ]}
      related={[
        { href: "/guides/attractions/nagoya-2-day-itinerary", title: "Nagoya 2-Day Itinerary" },
        { href: "/guides/attractions/nagoya-castle-tickets", title: "Nagoya Castle Tickets" },
        { href: "/guides/attractions/port-of-nagoya-aquarium-tickets", title: "Port of Nagoya Aquarium" },
        { href: "/guides/attractions/scmaglev-railway-park-tickets", title: "SCMAGLEV and Railway Park" },
      ]}
      banner={{
        title: "Nagoya’s zoo and gardens for ¥800",
        desc: "Entry or Sky Tower tickets for Higashiyama.",
        label: "View the Higashiyama Zoo ticket →",
      }}
    />
  );
}
