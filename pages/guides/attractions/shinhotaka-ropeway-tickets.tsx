import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { takayamaShirakawagoOneDayBusTour, shirakawagoLineBusTicket } from "../../../lib/klook-links";
import { shinhotakaRopewayTicket, jrTakayamaHokurikuAreaPass } from "../../../lib/klook-links-a35";

// Task jtk-20261207-A35 (day 11, run 28 Nov 2026). Every figure is from Shin-Hotaka Ropeway's own page, read by node fetch on 28 Nov 2026:
// shinhotaka-ropeway.jp/price/ (open all year, may stop for bad weather or inspections; No. 1 ropeway departs at :00
// and :30, No. 2 at :15 and :45, extra cars when busy; fares adult / child (elementary): No. 1 + No. 2 (Shin-Hotaka
// Onsen to Nishi-Hotakaguchi) return 3,800 / 1,900, one way 2,400 / 1,200; No. 1 only return 700 / 350, one way
// 500 / 250; No. 2 only (Shirakabadaira to Nishi-Hotakaguchi) return 3,700 / 1,850, one way 2,300 / 1,150; luggage
// over 6 kg 1,000 return / 500 one way; skis and snowboards cannot be carried; up ticket valid on the day of issue,
// down within 3 days including that day; junior high and older pay adult; preschool children free with an adult).
// No Klook price (403).
// Task jtk-20261203-C01 (3 Dec 2026, CTR): title / description / H1 / answer / FAQ only. Re-read on 3 Dec 2026: fares
// above unchanged (node fetch); the season timetable on /price/ is an outlined SVG (boarding-service-schedule.svg),
// rendered in Playwright: winter 1 Dec-31 Mar, first/last up from Shin-Hotaka Onsen 9:00 / 15:30, from Shirakabadaira
// 9:15 / 15:45; down from Nishi-Hotakaguchi 9:15 / 16:15, from Nabedaira Kogen 9:00 / 16:30.
// Task jtk-20261211-C02 (11 Dec 2026, CTR): /price/ re-read (fares unchanged) and the boarding-service-schedule.svg
// rendered again in Playwright: winter 12/1-3/31 up from Shin-Hotaka Onsen 9:00 / 15:30, Shirakabadaira 9:15 / 15:45;
// down from Nishi-Hotakaguchi 9:15 / 16:15, Nabedaira Kogen 9:00 / 16:30; green season (4/1-11/30) 8:30-16:00 up.
// "通年営業"; FY2026 maintenance closures were 6/15-6/26 and 11/24-11/27, none announced for Dec-Mar.
const ROUTE = "/guides/attractions/shinhotaka-ropeway-tickets";
const CHECKED = checkedLabel("2026-12-11");
const OFFICIAL = "https://shinhotaka-ropeway.jp/price/";
const HOURS = "https://shinhotaka-ropeway.jp/price/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ShinhotakaRopewayTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Shinhotaka Ropeway"
      title="Shinhotaka Ropeway 2026: ¥3,800 Price & Winter Hours"
      description="Shinhotaka Ropeway price: ¥3,800 return for adults. Open in December: winter hours (1 Dec–31 Mar) first car up 9:00, last up 15:30, last down 16:15."
      h1={<>Shinhotaka Ropeway 2026: <br />¥3,800 Price &amp; Winter Hours</>}
      subtitle="What the two ropeways into the Northern Alps cost, whether they run in December, and the winter first and last cars."
      badges={[`Checked ${CHECKED}`, "¥3,800 return", "Open all year"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A <strong>Shinhotaka Ropeway return ticket on both ropeways, from Shin-Hotaka Onsen to Nishi-Hotakaguchi, is
            ¥3,800 for adults</strong> and ¥1,900 for elementary school children; one way is ¥2,400. <strong>Yes, it is
            open in December:</strong> on the winter timetable (1 December to 31 March) the first car up leaves
            Shin-Hotaka Onsen at 9:00, the last at 15:30, and the last car down leaves Nishi-Hotakaguchi at 16:15.
          </p>
          <p className={styles.bodyText}>
            The ropeway runs all year and stops only for bad weather or scheduled inspections (none announced for
            December to March): the No. 1 ropeway leaves at :00 and :30 past each hour and the No. 2 at :15 and :45.
            Junior high school students and older pay the adult fare, preschool children ride free with an adult, and
            skis and snowboards cannot be carried. Klook sells the return ticket on both ropeways. Last checked:
            2026-12-11 (Shin-Hotaka Ropeway official fare and timetable page).
          </p>
          <p className={styles.bodyText}>
            From Takayama, the ropeway is Day 3 of our{" "}
            <Link href="/guides/attractions/takayama-3-day-itinerary" style={linkStyle}>Takayama itinerary (3 days)</Link>.
          </p>
        </>
      }
      main={{ href: shinhotakaRopewayTicket.url, label: "Check the Shinhotaka Ropeway ticket on Klook →" }}
      stats={[
        { label: "Return, adult", value: "¥3,800" },
        { label: "Return, child", value: "¥1,900" },
        { label: "One way, adult", value: "¥2,400" },
        { label: "Departures", value: "Every 30 min" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy the return on both ropeways; the No. 2 ropeway alone is ¥3,700 return, so the
          short No. 1 section from the onsen adds only ¥100.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Shinhotaka Ropeway?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Regular fares. Children are elementary school age. The up ticket is valid on the day of issue, and the
              down ticket for three days including that day. Luggage over 6 kg needs a luggage ticket.
            </p>
          ),
          table: {
            head: ["Section", "Adult return", "Adult one way", "Child return"],
            rows: [
              ["No. 1 + No. 2 (Shin-Hotaka Onsen – Nishi-Hotakaguchi)", "¥3,800", "¥2,400", "¥1,900"],
              ["No. 2 only (Shirakabadaira – Nishi-Hotakaguchi)", "¥3,700", "¥2,300", "¥1,850"],
              ["No. 1 only (Shin-Hotaka Onsen – Nabedaira Kogen)", "¥700", "¥500", "¥350"],
              ["Luggage over 6 kg (both ropeways)", "¥1,000", "¥500", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-11.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>shinhotaka-ropeway.jp/price/</a>.{" "}
                Klook sells the return on both ropeways; boarding from the middle station is not allowed on that ticket.
              </>
            ),
          },
        },
        {
          label: "Winter hours",
          title: "Is Shinhotaka Ropeway open in December?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes. It runs all year, and from 1 December to 31 March it keeps the winter timetable: up from 9:00 to
              15:30, last car down at 16:15. It can stop for strong wind, heavy snow or an inspection on the day.
            </p>
          ),
          table: {
            head: ["Winter, 1 Dec – 31 Mar", "First car", "Last car"],
            rows: [
              ["Answer: up from Shin-Hotaka Onsen", "9:00", "15:30"],
              ["Up from Shirakabadaira (No. 2)", "9:15", "15:45"],
              ["Down from Nishi-Hotakaguchi (top)", "9:15", "16:15"],
              ["Down from Nabedaira Kogen", "9:00", "16:30"],
              ["For comparison: green season, up from Shin-Hotaka Onsen", "8:30", "16:00"],
            ],
            note: (
              <>
                Last checked: 2026-12-11.{" "}
                <a href={HOURS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>shinhotaka-ropeway.jp/price/</a>{" "}
                (season timetable). Green season is 1 April – 30 November.
              </>
            ),
          },
        },
        {
          label: "Hours and access",
          title: "How often does the ropeway run?",
          body: (
            <p className={styles.bodyText}>
              The No. 1 ropeway leaves Shin-Hotaka Onsen at :00 and :30 past the hour and the No. 2 ropeway leaves
              Shirakabadaira at :15 and :45, with extra cars when it is busy. The 2026 maintenance closures were
              15–26 June and 24–27 November; none is announced for the winter. Before the ropeway, see the{" "}
              <Link href="/guides/attractions/takayama-3-day-itinerary" style={linkStyle}>Takayama 3-day itinerary</Link>{" "}
              for the Nohi Bus times from Takayama.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>Official calendar</a>.
            </p>
          ),
          ctas: [{ href: shinhotakaRopewayTicket.url, label: "Book the Shinhotaka Ropeway on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: Takayama and Shirakawa-go",
        intro: "Takayama is the usual base for the ropeway and for these.",
        tours: [takayamaShirakawagoOneDayBusTour, shirakawagoLineBusTicket, jrTakayamaHokurikuAreaPass],
      }}
      links={
        <p className={styles.bodyText}>
          For the base town and the villages nearby, see the <Link href="/guides/attractions/takayama-shirakawago-tour" style={linkStyle}>Takayama and Shirakawa-go tour</Link> and the
          <Link href="/guides/transport/shirakawa-go-bus" style={linkStyle}>Shirakawa-go bus</Link>. In winter, add the
          <Link href="/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>Shirakawa-go winter light-up</Link>; for trains, see the
          <Link href="/guides/transport/takayama-hokuriku-area-pass" style={linkStyle}>Takayama-Hokuriku Area Pass</Link>.
          {" "}The ropeway is Day 3 of our <Link href="/guides/attractions/takayama-3-day-itinerary" style={linkStyle}>Takayama itinerary (3 days)</Link>: the 7:40 Nohi Bus from Takayama reaches the ropeway at 9:16, with the bus to Kanazawa in the afternoon.
        </p>
      }
      faq={[
        {
          q: "How much is the Shinhotaka Ropeway?",
          a: `A return on both ropeways is ¥3,800 for adults and ¥1,900 for elementary school children; one way is ¥2,400 for adults. Checked ${CHECKED}.`,
        },
        {
          q: "Is Shinhotaka Ropeway open in December?",
          a: `Yes. It runs all year, including December, but it can stop for bad weather or scheduled inspections. On the winter timetable (1 December to 31 March) the first car up leaves Shin-Hotaka Onsen at 9:00 and the last at 15:30, and the last car down leaves Nishi-Hotakaguchi at 16:15. Checked ${CHECKED}.`,
        },
        {
          q: "How often does it run?",
          a: "The No. 1 ropeway leaves at :00 and :30 past each hour and the No. 2 at :15 and :45, with extra cars when busy.",
        },
        {
          q: "Can I take skis or a snowboard?",
          a: "No. Skis, snowboards and uncovered ice axes cannot be carried. Luggage over 6 kg needs a luggage ticket.",
        },
        {
          q: "How long is the ticket valid?",
          a: "The up ticket is valid on the day of issue; the down ticket is valid for three days including that day.",
        },
      ]}
      related={[
        { href: "/guides/attractions/takayama-shirakawago-tour", title: "Takayama & Shirakawa-go Tour" },
        { href: "/guides/transport/shirakawa-go-bus", title: "Shirakawa-go Bus" },
        { href: "/guides/attractions/shirakawago-winter-light-up", title: "Shirakawa-go Winter Light-Up" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "Takayama-Hokuriku Area Pass" },
      ]}
      banner={{
        title: "Ride up into the Northern Alps",
        desc: "The return ticket on both Shin-Hotaka ropeways.",
        label: "View the ropeway ticket →",
      }}
    />
  );
}
