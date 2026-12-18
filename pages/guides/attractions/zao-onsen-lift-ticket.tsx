import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { zaoGinzanDayTourFromSendai, zaoSnowMonsterIlluminationTour } from "../../../lib/klook-links";
import { zaoOnsenHotelsUrl } from "../../../lib/klook-links-tohoku";
import { zaoOnsenLiftTicket, zaoOnsenSkiRental } from "../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";

// Task jtk-20261207-A43 (day 1, run 8 Dec 2026). Every figure was read on 8 Dec 2026:
// zaomountainresort.com/chrage/ (rendered with Playwright; the price table is drawn by JS), 2026/27 all-mountain
//   ticket: 1 day adult 8,000 regular (19-25 Dec, 4-29 Jan, 1-14 Mar) / 9,000 peak (26 Dec-3 Jan, 30 Jan-28 Feb)
//   / 7,000 spring (15-31 Mar) / 4,800 open & final (opening day-18 Dec, 1 Apr-5 May max); child (junior high and
//   under) 4,000 / 4,500 / 3,500 / 2,400; senior 60+ 7,200 / 8,100 / 6,300; high school 7,200 / 8,100 / 6,300;
//   2 days adult 15,900 / 17,900 / 13,900; 3 days 23,800 / 26,800 / 20,800 (2- and 3-day consecutive);
//   4-hour adult 6,600 / 7,400 / 5,700; night (Uenodai, 17:00-21:00, 25 Dec-28 Feb daily and 6-7 Mar) adult 3,000,
//   child 1,500; 1-3 day tickets valid for night skiing; lifts 8:30-17:00; opening and ski-area opening planned
//   12 Dec 2026; Kids' Ski Day child 1,000; online sales via WAmazing (from 1 Nov) and asoview (from 18 Nov).
// travel.yamagatakotsu.jp/en/timetable/routebus-yamagata-zaoline.html: Yamagata Station - Zao Onsen 1,200 yen
//   adult / 600 child, 13 departures 6:50-18:55, rows 36-40 minutes (e.g. 9:20 -> 9:57), no reservation.
// yamagatakotsu.jp/blog/2026/11/2022-1224321.html: Sendai Station East Exit - Zao Onsen highway bus,
//   19 Dec 2026-14 Mar 2027, 2,800 yen adult / 1,400 child, reservation only (opens a month ahead).
const ROUTE = "/guides/attractions/zao-onsen-lift-ticket";
const CHECKED = checkedLabel("2026-12-08");
const OFFICIAL = "https://zaomountainresort.com/chrage/";
const YAMAGATA_BUS = "https://travel.yamagatakotsu.jp/en/timetable/routebus-yamagata-zaoline.html";
const SENDAI_BUS = "https://www.yamagatakotsu.jp/blog/2026/11/2022-1224321.html";
const TRIPCOM = tripcomHotelListUrl("yamagata", "zao-onsen-lift-ticket");

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function ZaoOnsenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Zao Onsen lift ticket"
      title="Zao Onsen Lift Ticket Price 2026-27: Peak & Night"
      description="Zao Onsen lift ticket 2026-27: ¥8,000 a day for adults, ¥9,000 at peak, ¥4,800 early and late season, night ¥3,000. Bus from Yamagata ¥1,200."
      h1={<>Zao Onsen Lift Ticket Price 2026-27: <br />Day, Peak &amp; Night Skiing</>}
      subtitle="What a day at Zao Onsen costs in 2026-27 by season, the night ticket, how to buy online, and the buses from Yamagata and Sendai."
      badges={[`Checked ${CHECKED}`, "From ¥8,000 a day", "Night skiing"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A <strong>Zao Onsen one-day ticket is ¥8,000 for adults</strong> in the regular season and ¥9,000 at peak
            (26 December-3 January and 30 January-28 February). Children up to junior high school pay ¥4,000 (¥4,500 at
            peak). From opening (planned 12 December 2026) to 18 December, and from 1 April, the day ticket is ¥4,800.
          </p>
          <p className={styles.bodyText}>
            One- to three-day tickets also work for night skiing at Uenodai (17:00-21:00). Lifts run 8:30-17:00. Buy at
            the ropeway and lift windows, online through the resort&apos;s partners, or on Klook, which sends a QR code
            for the kiosk at the base. Zao Onsen Ropeway Association, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: zaoOnsenLiftTicket.url, label: "Check the Zao Onsen ticket on Klook →" }}
      stats={[
        { label: "1 day, adult", value: "¥8,000" },
        { label: "Peak day", value: "¥9,000" },
        { label: "Open / final season", value: "¥4,800" },
        { label: "Night, adult", value: "¥3,000" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> ¥8,000 a day in the regular season, ¥9,000 over New Year and in February. Ski
          before 19 December or after 31 March and it is ¥4,800.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Zao Onsen lift ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              All-mountain prices for 2026-27. Regular: 19-25 Dec, 4-29 Jan and 1-14 Mar. Peak: 26 Dec-3 Jan and 30 Jan-28
              Feb. Spring: 15-31 Mar. Children are junior high school age and under; seniors are 60 and over with ID.
              Two- and three-day tickets run on consecutive days.
            </p>
          ),
          table: {
            head: ["Ticket", "Regular", "Peak", "Spring", "Open / final"],
            rows: [
              ["1 day, adult", "¥8,000", "¥9,000", "¥7,000", "¥4,800"],
              ["1 day, child", "¥4,000", "¥4,500", "¥3,500", "¥2,400"],
              ["1 day, senior 60+", "¥7,200", "¥8,100", "¥6,300", "—"],
              ["2 days, adult", "¥15,900", "¥17,900", "¥13,900", "—"],
              ["3 days, adult", "¥23,800", "¥26,800", "¥20,800", "—"],
              ["4 hours, adult", "¥6,600", "¥7,400", "¥5,700", "—"],
              ["Night (Uenodai), adult", "¥3,000", "—", "—", "—"],
            ],
            note: (
              <>
                Official prices, checked {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.{" "}
                Klook sells the lift ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Season and night",
          title: "When can I ski at Zao Onsen, and is there night skiing?",
          body: (
            <p className={styles.bodyText}>
              Opening is planned for 12 December 2026, snow permitting; the final season runs from 1 April to closing,
              5 May at the latest. Lifts run 8:30-17:00. Night skiing is at the Uenodai slope, 17:00-21:00, every day
              from 25 December to 28 February and on 6-7 March; a night ticket is ¥3,000 for adults and ¥1,500 for
              children, and 1- to 3-day tickets also cover it.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Official price and hours page</a>.
            </p>
          ),
          ctas: [{ href: zaoOnsenLiftTicket.url, label: "Book the Zao Onsen ticket on Klook →" }],
        },
        {
          label: "Access",
          title: "How do I get to Zao Onsen?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              From Tokyo, take the Yamagata Shinkansen to Yamagata, then the Yamagata Kotsu bus to Zao Onsen Bus Terminal.
              From Sendai, a winter highway bus goes direct. Rental gear can wait for you at the base. The Yamagata
              Shinkansen is inside the{" "}
              <Link href="/guides/transport/jr-east-pass#coverage">JR East Pass coverage</Link> (¥35,000 for 5 days,
              JR East, checked 2026-12-16); the Yamagata Kotsu bus is not.
            </p>
          ),
          table: {
            head: ["From", "Route", "Time", "Fare (adult)"],
            rows: [
              ["Yamagata Station (stop 1)", "Yamagata Kotsu bus to Zao Onsen, 13 a day, 6:50-18:55", "36-40 min", "¥1,200"],
              ["Sendai Station (East Exit 76)", "Highway bus to Zao Onsen, 19 Dec-14 Mar, reservation only", "Check the timetable", "¥2,800"],
              ["Tokyo", "Yamagata Shinkansen to Yamagata, then the bus above", "Check JR East", "Check JR East + ¥1,200"],
            ],
            note: (
              <>
                Checked {CHECKED}.{" "}
                <a href={YAMAGATA_BUS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Yamagata bus</a>{" · "}
                <a href={SENDAI_BUS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Sendai bus</a>.
              </>
            ),
          },
          ctas: [{ href: zaoOnsenSkiRental.url, label: "Reserve Zao ski rental on Klook →" }],
        },
        {
          label: "Where to stay",
          title: "Where should I stay for Zao Onsen?",
          stay22: "zao",
          body: (
            <>
              <p className={styles.bodyText}>
                Stay in Zao Onsen itself: the ryokan and hotels are a short walk from the ropeways and the bus terminal,
                and the hot springs are the reason to stay over. Yamagata City by the station suits a day trip.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={zaoOnsenHotelsUrl} {...kBtn} className={styles.verdictBtn}>
                  Zao Onsen hotels on Klook →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  Compare Yamagata & Zao on Trip.com →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: the snow monsters and Ginzan Onsen",
        intro: "The snow monsters are on the same mountain, reached by the Zao Ropeway from Zao Onsen.",
        tours: [zaoOnsenSkiRental, zaoSnowMonsterIlluminationTour, zaoGinzanDayTourFromSendai],
      }}
      links={
        <p className={styles.bodyText}>
          For the frozen trees on the same mountain, see the <Link href="/guides/attractions/zao-snow-monsters-tour" style={linkStyle}>Zao snow monsters guide</Link>. To build
          the trip, see the <Link href="/guides/attractions/tohoku-winter-itinerary" style={linkStyle}>Tohoku winter itinerary</Link> and the{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" style={linkStyle}>Japan ski trip itinerary</Link>. Before you go, see{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>ski travel insurance for Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Zao Onsen lift ticket?",
          a: `A one-day adult ticket is ¥8,000 in the regular season, ¥9,000 at peak, ¥7,000 in spring and ¥4,800 at the start and end of the season (2026-27). Checked ${CHECKED}.`,
        },
        {
          q: "Is there night skiing at Zao Onsen?",
          a: "Yes, at the Uenodai slope from 17:00 to 21:00, every day from 25 December to 28 February and on 6-7 March. A night ticket is ¥3,000 for adults; 1- to 3-day tickets also cover it.",
        },
        {
          q: "When does Zao Onsen open in 2026-27?",
          a: "Opening is planned for 12 December 2026, depending on snow. Until 18 December the day ticket is ¥4,800 for adults.",
        },
        {
          q: "How do I get from Yamagata Station to Zao Onsen?",
          a: "Take the Yamagata Kotsu bus from stop 1 at Yamagata Station. It takes 36-40 minutes, costs ¥1,200 one way and needs no reservation; there are 13 departures a day.",
        },
        {
          q: "Is there a bus from Sendai to Zao Onsen?",
          a: "Yes, from 19 December 2026 to 14 March 2027: a reservation-only highway bus from Sendai Station East Exit, ¥2,800 one way for adults.",
        },
      ]}
      related={[
        { href: "/guides/attractions/zao-snow-monsters-tour", title: "Zao Snow Monsters Tour" },
        { href: "/guides/attractions/tohoku-winter-itinerary", title: "Tohoku Winter Itinerary" },
        { href: "/guides/attractions/appi-kogen-lift-ticket", title: "APPI Kogen Lift Ticket Prices" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
      ]}
      banner={{
        title: "Ski Zao Onsen, under the snow monsters",
        desc: "An all-mountain ticket, QR code by email.",
        label: "View the Zao Onsen ticket →",
      }}
    />
  );
}
