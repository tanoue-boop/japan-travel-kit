import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import KlookLink from "../../../components/KlookLink";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import {
  fujitenSnowFunOishiParkTour,
  kawaguchikoHotel,
  kawaguchikoPrivateDayTour,
  yetiSkiDayTrip,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import { fujitenLiftTicket, mtFujiPanoramicRopewayTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261207-A35 (day 11, run 28 Nov 2026). Every figure is from Fujiten Snow Resort's own page, read by node fetch on 28 Nov 2026:
// fujiten.net/charges/ (season mid-December 2026 to early April 2027; night skiing 26 Dec 2026-7 Mar 2027 on
// Saturdays, Sundays, holidays and 26-30 Dec, 2-3 Jan, not 31 Dec / 1 Jan; lifts 9:00-16:30, special days
// (9, 10 Jan, 11, 13, 20, 21, 23 Feb) 8:30-16:30, night lifts 16:00-21:00; window 1-day adult / junior / senior:
// weekday 5,800 / 4,000 / 5,000, weekend-holiday-New Year 6,800 / 5,500 / 6,300, special days 7,300 / 6,000 /
// 6,800; 4-hour 4,800 / 3,500 / 4,300, 5,800 / 5,000 / 5,300, 6,300 / 5,500 / 5,800; single ride 1,000; night
// 16:00-21:00 3,000; super 1-day with night 7,800 / 6,500 / 7,300 (special 8,300); super afternoon 13:00-21:00
// 6,800; 500 yen IC deposit on every ticket; junior 4 to elementary, senior 60+, 3 and under free; parking 1,000
// on weekends, holidays and 26 Dec-3 Jan, free on weekdays). No Klook price (403).
const ROUTE = "/guides/attractions/fujiten-lift-ticket";
// 5 Dec 2026 (task jtk-20261205-C01): prices re-read unchanged; the top page still says opening is planned for
// mid-December with no date (only the Mt. Fuji observation lift and deck opened early, 5 Dec). Shuttle from
// Kawaguchiko Station (Fujikyu travel page linked from fujiten.net/access/): 4,400 round trip, age 4 and up, no
// one-way tickets, 25 Dec 2026-28 Feb 2027, out 9:50 / 11:15, back 15:45 / 16:45; journey time not stated.
// 16 Dec 2026 (task jtk-20261216-C01, CTR): re-read on fujiten.net by node fetch. Lift prices unchanged. The top
// page now says the 2026-27 season is expected to open in late December (12月下旬) — the charges page still says
// mid-December; the top-page notice is the newer one. Only the Mt. Fuji observation lift and deck run (from 5 Dec),
// no skiing. Entrance fees (/slopeguide/childrenisland/): Chibikko Ai Land ¥1,400 per person, adults and children
// alike, 3 and under free, free until 16:30 with a 1-day / super 1-day / super afternoon / season ticket (not with
// the 4-hour or single-ride ticket); sled rental ¥1,000; 9:00-16:30. Observation lift (/slopeguide/observation/):
// ¥3,300 round trip, adults and children alike, 3 and under free; 9:00-16:30, tickets 8:30-15:30, last ride up
// 15:45; not on the seven special days; a normal lift ticket does not cover a round trip. The charges page lists no
// gate fee for the resort itself. Parking ¥1,000 on weekends / 26 Dec-3 Jan, free on weekdays and after 15:00.
// Title change 2 of 2 (was "Fujiten Snow Resort 2026-27: Lift Ticket Price & Opening", 5 Dec C01).
const CHECKED = checkedLabel("2026-12-16");
const OFFICIAL = "https://www.fujiten.net/charges/";
const TOP_URL = "https://www.fujiten.net/";
const KIDS_URL = "https://www.fujiten.net/slopeguide/childrenisland/";
const VIEW_LIFT_URL = "https://www.fujiten.net/slopeguide/observation/";
const HOURS = "https://www.fujiten.net/access/";
const BUS_URL = "https://www.fujikanko-travel.jp/fujiten_bus/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const mutedLink = { color: "var(--text-muted)" } as const;

/** Cards under the 2% lift ticket: the 6.5% snow-day tour, a private Kawaguchiko day and a lakeside hotel. */
const fujitenSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Tour",
    label: fujitenSnowFunOishiParkTour.title,
    why: "Coach from Tokyo, snow play at Fujiten and the Oishi Park view of Mt. Fuji in one booking — no car, no shuttle times.",
    ctaLabel: "Check the Fujiten snow day tour →",
    url: fujitenSnowFunOishiParkTour.url,
  },
  {
    kind: "Tour",
    label: kawaguchikoPrivateDayTour.title,
    why: "A private driver-guide for the lakes below, so the day can include Fujiten on your own timetable.",
    ctaLabel: "Check the private Kawaguchiko tour →",
    url: kawaguchikoPrivateDayTour.url,
  },
  {
    kind: "Hotel",
    label: kawaguchikoHotel.title,
    why: "Stay by Lake Kawaguchi and you are first on the slope; the Kawaguchiko Station shuttle leaves at 9:50.",
    ctaLabel: "Check the Kawaguchiko hotel →",
    url: kawaguchikoHotel.url,
  },
];

export default function FujitenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Fujiten Snow Resort 2026-27: Price, Entrance Fee & Opening"
      title="Fujiten Snow Resort 2026-27: Price, Entrance Fee & Opening"
      description="Fujiten Snow Resort 2026-27 price: 1-day lift ticket ¥5,800 weekdays, ¥6,800 weekends; entrance fee ¥1,400 for the kids' snow park; opens late December."
      h1={<>Fujiten Snow Resort 2026-27: <br />Price, Entrance Fee &amp; Opening</>}
      subtitle="What a day on the Mt. Fuji ski slope near Lake Kawaguchi costs in 2026-27, on weekdays, weekends and at night."
      badges={[`Checked ${CHECKED}`, "¥5,800 weekdays", "Opens late Dec"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The <strong>Fujiten Snow Resort price for 2026-27 is ¥5,800 for an adult one-day lift ticket on weekdays</strong>{" "}
            and ¥6,800 on weekends, holidays and over New Year (¥7,300 on seven special days), plus a ¥500 IC card
            deposit you get back. There is no gate fee for the resort itself; the two <strong>entrance fees</strong> are{" "}
            <strong>¥1,400</strong> for the Chibikko Ai Land snow play area (free with a one-day ticket) and ¥3,300 for a
            round trip on the Mt. Fuji observation lift. Fujiten said on 16 December 2026 that it expects to{" "}
            <strong>open for skiing in late December 2026</strong>, with the season running to early April 2027.
          </p>
          <p className={styles.bodyText}>
            Juniors (age 4 to elementary school) pay ¥4,000 and ¥5,500. Night skiing (4–9 p.m.) is ¥3,000 from 26
            December. The shuttle from Kawaguchiko Station is ¥4,400 round trip. Fujiten Snow Resort, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: fujitenSnowFunOishiParkTour.url, label: "Book the Fujiten snow day tour from Tokyo on Klook →" }}
      stats={[
        { label: "1 day, weekday", value: "¥5,800" },
        { label: "1 day, weekend", value: "¥6,800" },
        { label: "Kids' snow park", value: "¥1,400" },
        { label: "Opening", value: "Late Dec 2026" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> go on a weekday if you can: the day ticket is ¥1,000 cheaper and parking is free;
          on weekends parking is ¥1,000 a car.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "What is the Fujiten Snow Resort price for a lift ticket in 2026-27?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Window prices for 2026-27. Juniors are age 4 to elementary school; seniors are 60 and over; children 3
              and under ride free with a parent. Special days are 9 and 10 January and 11, 13, 20, 21 and 23 February.
            </p>
          ),
          table: {
            head: ["Ticket (adult)", "Weekday", "Weekend / New Year", "Special days"],
            rows: [
              ["Answer: adult 1 day", "¥5,800", "¥6,800", "¥7,300"],
              ["1 day (9:00–16:30)", "¥5,800", "¥6,800", "¥7,300"],
              ["4 hours", "¥4,800", "¥5,800", "¥6,300"],
              ["Super 1 day (with night)", "—", "¥7,800", "¥8,300"],
              ["Night (16:00–21:00)", "—", "¥3,000", "¥3,000"],
              ["1 day, junior", "¥4,000", "¥5,500", "¥6,000"],
              ["1 day, senior 60+", "¥5,000", "¥6,300", "¥6,800"],
            ],
            note: (
              <>
                Last checked: 2026-12-16.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>.{" "}
                A ¥500 IC card deposit is added to every ticket.
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={fujitenLiftTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  Check the Fujiten lift ticket on Klook →
                </KlookLink>
              </div>
              <KlookSameDayCards heading="Same day at Fujiten: tour, private day or lakeside hotel" cards={fujitenSameDayCards} />
            </>
          ),
        },
        {
          label: "Entrance fee",
          title: "What is the Fujiten Snow Resort entrance fee?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Fujiten&apos;s charges page lists no gate fee for the resort itself: you pay for the lift, the snow play area
              or the view lift you use. Chibikko Ai Land (sledding, snow play and a beginner slope for children) is ¥1,400
              per person and free until 4:30 p.m. with a one-day ticket; the Mt. Fuji observation lift is ¥3,300 round trip
              for visitors who do not ski.
            </p>
          ),
          table: {
            head: ["Entrance fee", "Price", "Notes"],
            rows: [
              ["Answer: Chibikko Ai Land snow play area", "¥1,400 per person", "Adults and children alike; 3 and under free; free with a 1-day, super 1-day, super afternoon or season ticket"],
              ["Mt. Fuji observation lift and deck", "¥3,300 round trip", "Adults and children alike; 3 and under free; tickets 8:30–15:30, last ride up 15:45; not on the 7 special days"],
              ["Sled rental (Chibikko Ai Land)", "¥1,000", "Your own sled is allowed; no metal or wooden sleds"],
              ["Parking", "¥1,000 a car", "Weekends, holidays and 26 Dec–3 Jan; free on weekdays and after 15:00"],
            ],
            note: (
              <>
                Last checked: 2026-12-16.{" "}
                <a href={KIDS_URL} target="_blank" rel="noopener" style={mutedLink}>{KIDS_URL}</a>,{" "}
                <a href={VIEW_LIFT_URL} target="_blank" rel="noopener" style={mutedLink}>{VIEW_LIFT_URL}</a>,{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>. The 4-hour and
                single-ride tickets do not include Chibikko Ai Land, and a normal lift ticket does not cover a round trip on
                the observation lift.
              </>
            ),
          },
          ctas: [{ href: fujitenSnowFunOishiParkTour.url, label: "Book the Fujiten snow day tour from Tokyo →" }],
        },
        {
          label: "Opening",
          title: "What is the Fujiten Snow Resort opening date for 2026-27?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Late December 2026: on {CHECKED} Fujiten&apos;s home page said it expects to open the 2026-27 season in late
              December, with no exact date yet, and to close in early April 2027. Until then only the Mt. Fuji
              observation lift and deck run (from 5 December, no skiing). Lifts run 9:00 a.m. to 4:30 p.m. (from 8:30 on
              special days).
            </p>
          ),
          table: {
            head: ["2026-27 season", "Dates", "Hours"],
            rows: [
              ["Answer: skiing opens", "Late December 2026 (expected, date not yet published)", "Lifts 9:00–16:30"],
              ["Observation lift and deck only", "From 5 Dec 2026", "9:00–16:30"],
              ["Night skiing", "26 Dec 2026–7 Mar 2027: Sat, Sun, holidays, 26–30 Dec and 2–3 Jan (not 31 Dec, 1 Jan)", "16:00–21:00"],
              ["Special days (8:30 start)", "9, 10 Jan; 11, 13, 20, 21, 23 Feb 2027", "Lifts 8:30–16:30"],
              ["Season ends", "Early April 2027", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-16.{" "}
                <a href={TOP_URL} target="_blank" rel="noopener" style={mutedLink}>{TOP_URL}</a>,{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>. The charges page
                still gives &quot;mid-December&quot;; the home page notice of late December is the newer one.
              </>
            ),
          },
        },
        {
          label: "Shuttle bus",
          title: "Is there a bus from Kawaguchiko Station to Fujiten?",
          stay22: "kawaguchikoStation",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes, a paid shuttle linked from Fujiten&apos;s{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>access page</a>: ¥4,400 round trip for
              everyone aged 4 and over, with no one-way tickets, from 25 December 2026 to 28 February 2027. Parking is
              free on weekdays and ¥1,000 a car on weekends, holidays and 26 December–3 January. The shuttle
              starts at Kawaguchiko Station, so a night at the lake puts you on the first run: our guide to the{" "}
              <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" style={linkStyle}>
                Kawaguchiko ryokan with a Mt Fuji view
              </Link>{" "}
              compares 11 inns, from ¥28,600 for two with dinner and breakfast.
            </p>
          ),
          table: {
            head: ["Kawaguchiko Station shuttle", "Fare", "Times"],
            rows: [
              ["Answer: round trip, age 4 and over", "¥4,400", "25 Dec 2026–28 Feb 2027"],
              ["Kawaguchiko Station → Fujiten", "Included", "9:50, 11:15"],
              ["Fujiten → Kawaguchiko Station", "Included", "15:45, 16:45"],
            ],
            note: (
              <>
                Last checked: 2026-12-16.{" "}
                <a href={BUS_URL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{BUS_URL}</a>.
                The operator does not state a journey time.
              </>
            ),
          },
          ctas: [{ href: fujitenLiftTicket.url, label: "Book the Fujiten lift ticket on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: more of Mt. Fuji",
        intro: "Fujiten is near the Fuji Five Lakes, so these fit the same trip.",
        tours: [yetiSkiDayTrip, mtFujiPanoramicRopewayTicket, kawaguchikoPrivateDayTour],
      }}
      links={
        <>
        <p className={styles.bodyText}>
          <strong>Before you go:</strong> many standard travel policies exclude snowboarding and skiing unless winter-sports
          cover is added, and some exclude riding off the marked courses, so check yours before a day on Mt. Fuji’s slopes — see our{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" style={linkStyle}>best travel insurance for snowboarding in Japan</Link>.
        </p>
        <p className={styles.bodyText}>
          For the lakes below, see the <Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>Lake Kawaguchi day trip from Tokyo</Link> and the{" "}
          <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" style={linkStyle}>Mt. Fuji day trip from Tokyo</Link>. For other ski days, see{" "}
          <Link href="/guides/attractions/tokyo-snow-day-trip" style={linkStyle}>snow day trips from Tokyo</Link>; for transport around the lakes, see the{" "}
          <Link href="/guides/transport/mt-fuji-pass" style={linkStyle}>Mt. Fuji Pass</Link>.
        </p>
        </>
      }
      faq={[
        {
          q: "What is the Fujiten Snow Resort price for 2026-27?",
          a: `A one-day adult lift ticket is ¥5,800 on weekdays and ¥6,800 on weekends, holidays and New Year in 2026-27, and ¥7,300 on seven special days, plus a ¥500 IC card deposit you get back. Checked ${CHECKED}.`,
        },
        {
          q: "Is there a Fujiten Snow Resort entrance fee?",
          a: `There is no gate fee for the resort itself. The Chibikko Ai Land snow play area is ¥1,400 per person (free with a one-day ticket, 3 and under free) and the Mt. Fuji observation lift is ¥3,300 round trip. Checked ${CHECKED}.`,
        },
        {
          q: "When is the Fujiten Snow Resort opening date for 2026-27?",
          a: "Fujiten expects to open for skiing in late December 2026 and to close in early April 2027; on 16 December 2026 no exact date had been published. The observation lift and deck have run since 5 December.",
        },
        {
          q: "Is the Fujiten shuttle bus free?",
          a: "No. The shuttle from Kawaguchiko Station is ¥4,400 round trip for everyone aged 4 and over, from 25 December 2026 to 28 February 2027. Checked 5 Dec 2026.",
        },
        {
          q: "Is there night skiing?",
          a: "Yes, 4–9 p.m. on weekends and holidays from 26 December 2026 to 7 March 2027, plus 26–30 December and 2–3 January. A night ticket is ¥3,000.",
        },
      ]}
      related={[
        { href: "/guides/attractions/tokyo-snow-day-trip", title: "Snow Day Trips from Tokyo" },
        { href: "/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "Lake Kawaguchi Day Trip" },
        { href: "/guides/attractions/mt-fuji-panoramic-ropeway-tickets", title: "Mt. Fuji Panoramic Ropeway" },
        { href: "/guides/attractions/karuizawa-prince-ski-lift-ticket", title: "Karuizawa Prince Lift Ticket" },
      ]}
      banner={{
        title: "Ski with Mt. Fuji in front of you",
        desc: "A day of snow at Fujiten with the coach from Tokyo and the Oishi Park view of Mt. Fuji.",
        label: "View the Fujiten snow day tour →",
      }}
    />
  );
}
