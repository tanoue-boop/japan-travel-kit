import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import KlookLink from "../../../components/KlookLink";
import Stay22Map from "../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  hozugawaRiverBoatTicket,
  saganoHozugawaGuaranteedTour,
  saganoRomanticTrainTicket,
  arashiyamaRickshawTour,
  whereToStayKyotoAreas,
  klookEsim,
} from "../../../lib/klook-links";
import { toeiKyotoStudioParkTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261130-A35 (day 4, run 28 Nov 2026) built this page from the Hozugawa Yusen
// boat cooperative's own pages; 2 Dec 2026 (jtk-20261202-C01, CTR) re-read them.
// Title history: "Hozugawa River Boat Ride 2026: Tickets, Price & Times" (A35) →
// "Hozugawa River Boat Ride: ¥6,000, 2 Hours (Winter 2026)" (C01, 2 Dec) →
// "Hozugawa River Boat Ride Tickets 2026: ¥6,000, Winter Times" (R06, 16 Dec). That is the
// second change; do not retitle again.
//
// 16 Dec 2026 (task jtk-20261216-R06, rank). Every figure re-read by node fetch that day:
//   hozugawakudari.jp/tickets — regular shared boat, 24 seats: adult ¥6,000, child (preschool to
//     elementary) ¥4,500; 10% off at the window with a disability certificate (¥5,400 / ¥4,050),
//     online at the standard fare only; under 80 cm cannot board; groups 35–99 5% off, 100+ 10%;
//     private boat (17) ¥144,000, peak ¥162,000; winter boats from the second Monday of December
//     to 9 March, closed 29 Dec – 4 Jan, winter private boats Mon–Fri only; "今年の冬期は、船の囲いを
//     取ったオープン船で運航"; about 2 hours; canopy in rain, stops in storms and high water.
//   hozugawakudari.jp/service/timetable — 14 Dec 2026 – 9 Mar 2027: 10:00 / 11:30 / 13:00 / 14:30
//     (extra boats possible on weekends and holidays); 10 Mar – 12 Dec 2027: 9:00–15:00, weekdays
//     hourly, weekends and holidays as boats fill; closed 29 Dec – 4 Jan; inspection days 2027
//     1 Feb, 10 Feb, 1 Sep. (The fare page still prints 2026's inspection days; the timetable's
//     2027 dates are used.)
//   hozugawakudari.jp/tickets/reservation — 9 or fewer book online (LINKTIVITY,
//     ars-hozugawa.triplabo.jp) until the day before, 10 or more by phone; changes and
//     cancellations through the site booked with; partner sites LINKTIVITY and KKday; last boat's
//     check-in by its departure time (14:30 in winter).
//   hozugawakudari.jp/tickets/for_individual — reception from 7:30; torokko passengers arrive
//     around :40–:50 past each hour from 9:00.
//   hozugawakudari.jp/faq — same-day tickets at the pier window, form at the counter, then a
//     boarding call; waits on holidays and in November; online bookings refunded in full
//     automatically when boats are cancelled; about 100 min (60 high water, 110 low); "暖房設備は
//     ございません" in winter; no toilet on board (toilets in the waiting room); food allowed;
//     life jackets compulsory; no umbrellas; landing to JR Saga-Arashiyama 15–20 min on foot;
//     credit cards accepted.
//   hozugawakudari.jp/access — img_accessmap01.jpg (read as an image): JR Kyoto → Saga-Arashiyama
//     rapid 12 min → Kameoka 8 min, walk 8 min; Torokko Kameoka → pier by Keihan Kyoto Kotsu bus
//     15 min or horse carriage 25 min; Hankyu Katsura → pier bus 40 min. img_accessmap05.jpg: the
//     landing is on the north bank upstream of Togetsukyo.
//   sagano-kanko.co.jp/en/about (about 25 minutes, 7 km), /en/faq/ (3-4: same-day boat tickets at the
//     Hozugawa Kudari Corner in Torokko Saga Station), the Linktivity pricing API (¥880 / ¥440 for
//     17 and 29 Dec; no fares for 15 Jan 2027) and news/6056 PDF (current cars' last run
//     29 Dec 2026, new train from 1 Mar 2027).
// No Klook price is printed (Klook answers automated reads with 403).
const ROUTE = "/guides/attractions/hozugawa-river-boat-ride";
const CHECKED = checkedLabel("2026-12-16");
const LAST = "2026-12-16";
const OFFICIAL = "https://www.hozugawakudari.jp/tickets";
const TIMETABLE = "https://www.hozugawakudari.jp/service/timetable";
const RESERVE = "https://www.hozugawakudari.jp/tickets/reservation";
const FAQ_URL = "https://www.hozugawakudari.jp/faq";
const ACCESS = "https://www.hozugawakudari.jp/access";
const SAGANO_FAQ = "https://www.sagano-kanko.co.jp/en/faq/";
const SAGANO_ABOUT = "https://www.sagano-kanko.co.jp/en/about";
const SAGANO_LASTRUN = "https://www.sagano-kanko.co.jp/news/6056/";
const ARASHIYAMA_HOTELS = whereToStayKyotoAreas[3].url;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function HozugawaRiverBoatRidePage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Hozugawa River Boat Ride Tickets"
      title="Hozugawa River Boat Ride Tickets 2026: ¥6,000, Winter Times"
      description="Hozugawa River Boat Ride tickets: ¥6,000 for adults, about 2 hours, Kameoka to Arashiyama. Winter boats at 10:00, 11:30, 13:00, 14:30; none 29 Dec–4 Jan."
      h1={<>Hozugawa River Boat Ride Tickets 2026: <br />¥6,000, About 2 Hours — Winter Times</>}
      subtitle="Hozugawa Kudari, the boat down the gorge from Kameoka to Arashiyama: the fare, the winter timetable, how to book, and how it fits with the Sagano Romantic Train."
      badges={[`Checked ${CHECKED}`, "¥6,000 adult", "Winter: 4 boats a day"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            A Hozugawa River Boat Ride ticket costs <strong>¥6,000 for adults</strong> and ¥4,500 for children
            from preschool age to elementary school, and the trip from Kameoka down to Arashiyama takes{" "}
            <strong>about 2 hours</strong>. From 14 December 2026 to 9 March 2027 the winter timetable has{" "}
            <strong>four boats a day, at 10:00, 11:30, 13:00 and 14:30</strong>, and there are no boats from 29
            December to 4 January. Hozugawa Yusen,{" "}
            <a href={TIMETABLE} target="_blank" rel="noopener" style={linkStyle}>timetable</a> checked {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            The winter boats run open, with the enclosure removed, and have no heating, so dress warmly. Groups of
            up to nine can book online until the day before; on the day, buy at the window at the Kameoka pier.
            Passengers under 80 cm tall cannot board.
          </p>
        </>
      }
      main={{ href: hozugawaRiverBoatTicket.url, label: "Check Hozugawa boat tickets on Klook →" }}
      stats={[
        { label: "Adult / child", value: "¥6,000 / ¥4,500" },
        { label: "Time on the river", value: "About 2 hours" },
        { label: "14 Dec 2026 – 9 Mar 2027", value: "10:00 · 11:30 · 13:00 · 14:30" },
        { label: "No boats", value: "29 Dec – 4 Jan" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> with four boats a day in winter, book a time online rather than turning up at
          the pier, then spend the afternoon in Arashiyama, where the boat lands.
        </>
      }
      sections={[
        {
          label: "Booking",
          title: "How Do I Book Hozugawa River Boat Ride Tickets?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Book online by the day before, or buy a same-day ticket at the window at the Kameoka pier.</strong>{" "}
              Hozugawa Yusen takes online bookings for groups of nine or fewer through its booking site
              (LINKTIVITY), and phone bookings for ten or more. Same-day tickets usually mean no wait, but the
              operator warns of waits on holidays and in the November autumn-leaf season.
            </p>
          ),
          table: {
            head: ["How you book", "Price", "Cancel or change", "On the day"],
            rows: [
              [
                "Answer: book a time online by the day before; the pier window is the fallback",
                "¥6,000 adult / ¥4,500 child on the official site and at the window",
                "Online bookings are refunded in full automatically if the boats are cancelled",
                "Check in at the Kameoka pier before your boat",
              ],
              [
                "Official window at the Kameoka pier (same-day ticket)",
                "¥6,000 / ¥4,500; 10% off with a Japanese disability certificate; credit cards accepted",
                "Nothing booked in advance",
                "Reception from 7:30. Fill in the form at the counter, then wait for the boarding call. Last check-in by the last boat (14:30 in winter)",
              ],
              [
                "Official online booking (LINKTIVITY, linked from hozugawakudari.jp)",
                "Standard fare only — no disability discount",
                "Change or cancel through the booking site; full automatic refund if the boats are cancelled",
                "Up to 9 people per booking, until the day before. Booking help: helpcenter@linktivity.co.jp",
              ],
              [
                "Klook (dated e-ticket)",
                "Klook's own price — see the listing",
                "Klook's terms; the operator sends all changes and cancellations to the site you booked with",
                "Follow the voucher instructions on the Klook listing; the boat leaves from the same Kameoka pier",
              ],
            ],
            note: (
              <>
                Last checked: {LAST}. {src(RESERVE, "hozugawakudari.jp/tickets/reservation")},{" "}
                {src(FAQ_URL, "hozugawakudari.jp/faq")} and {src(OFFICIAL, "hozugawakudari.jp/tickets")}. The
                operator also names KKday as a partner site if LINKTIVITY is full; if both are full, use a same-day
                ticket. Ten or more people: phone 0771-22-5846 (8:00–17:00).
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={hozugawaRiverBoatTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                  Book the Hozugawa River Boat Ride on Klook →
                </KlookLink>
                <KlookLink href={saganoHozugawaGuaranteedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  Or the Sagano train + Hozugawa boat tour →
                </KlookLink>
              </div>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                The boat lands in Arashiyama in the afternoon, so a night there puts the bamboo grove and
                Togetsukyo on foot the next morning.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
                <KlookLink href={ARASHIYAMA_HOTELS} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  Arashiyama hotels on Klook →
                </KlookLink>
                <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  Japan eSIM for maps and your e-ticket →
                </KlookLink>
              </div>
              <Stay22Map address="Togetsukyo Bridge, Arashiyama, Kyoto, Japan" label="Arashiyama, where the boat lands" />
            </>
          ),
        },
        {
          label: "Price",
          title: "How much is the Hozugawa River Boat Ride?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>¥6,000 for an adult and ¥4,500 for a child, all year.</strong> The winter boats cost the same.
              The regular boats are shared, up to 24 people depending on the water level, and leave early once full.
            </p>
          ),
          table: {
            head: ["Ticket", "Price"],
            rows: [
              ["Answer: ¥6,000 adult, ¥4,500 child, winter included", "Tax included"],
              ["Adult", "¥6,000"],
              ["Child (preschool to elementary school)", "¥4,500"],
              ["Under 80 cm tall", "Cannot board, even on a lap"],
              ["Japanese disability certificate, at the window only", "¥5,400 adult / ¥4,050 child"],
              ["Groups of 35–99 / 100 or more", "5% off / 10% off"],
              ["Private boat (up to 17 people)", "¥144,000; ¥162,000 in peak periods; in winter Mon–Fri only"],
            ],
            note: (
              <>
                Last checked: {LAST}. {src(OFFICIAL, "hozugawakudari.jp/tickets")}. Klook sells the ticket at its own
                price.
              </>
            ),
          },
        },
        {
          label: "December",
          title: "Does the Hozugawa River Boat Ride run in December?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Yes, every day up to 28 December, then not again until 5 January.</strong> The winter timetable
              started on 14 December 2026: four boats a day, open-sided, and Hozugawa Yusen says the winter boats
              have no heating. The trip still takes about 2 hours.
            </p>
          ),
        },
        {
          label: "Winter",
          title: "Hozugawa River Boat Ride in December and Winter",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>There is no heated or covered boat this winter.</strong> The operator removed the enclosure and
              runs open boats from mid-December to 9 March; in rain a canopy goes up, and the boats stop in storms
              and when the river is high.
            </p>
          ),
          table: {
            head: ["Dates", "Departures", "Heated or covered boat?"],
            rows: [
              ["Answer: runs in December until 28 Dec; four boats a day", "10:00, 11:30, 13:00, 14:30", "No — open boats, no heating"],
              ["14 – 28 Dec 2026", "10:00, 11:30, 13:00, 14:30; extra boats possible on weekends and holidays", "No — enclosure removed, no heating"],
              ["29 Dec 2026 – 4 Jan 2027", "No boats", "—"],
              ["5 Jan – 9 Mar 2027", "10:00, 11:30, 13:00, 14:30", "No — enclosure removed, no heating"],
              ["1 Feb and 10 Feb 2027", "No boats (safety inspection)", "—"],
              ["10 Mar – 12 Dec 2027", "9:00–15:00: hourly on weekdays; weekends and holidays as each boat fills", "Regular season"],
            ],
            note: (
              <>
                Last checked: {LAST}. {src(TIMETABLE, "hozugawakudari.jp/service/timetable")},{" "}
                {src(OFFICIAL, "hozugawakudari.jp/tickets")} (open boats this winter) and{" "}
                {src(FAQ_URL, "hozugawakudari.jp/faq")} (no heating). Check the operator&apos;s service status on the
                day of the trip.
              </>
            ),
          },
          ctas: [{ href: hozugawaRiverBoatTicket.url, label: "Book a winter Hozugawa boat on Klook →" }],
        },
        {
          label: "On the day",
          title: "How do I get to the Hozugawa boat pier, and where does it land?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Take the JR Sagano Line to Kameoka and walk 8 minutes to the pier.</strong> The boat lands in
              Arashiyama just upstream of Togetsukyo bridge, 15–20 minutes on foot from JR Saga-Arashiyama. There
              is no toilet on the boat, so use the one in the waiting room.
            </p>
          ),
          table: {
            head: ["Step", "Time", "Detail"],
            rows: [
              ["Answer: JR to Kameoka, walk to the pier, about 2 hours on the river", "About 30 min from Kyoto Station to the pier", "Land near Togetsukyo in Arashiyama"],
              ["JR Kyoto → JR Kameoka (Sagano Line rapid)", "About 20 min (12 to Saga-Arashiyama + 8)", "Then walk 8 min to the pier"],
              ["Torokko Kameoka → pier", "Bus 15 min or horse carriage 25 min", "Keihan Kyoto Kotsu bus or the carriage"],
              ["Hankyu Katsura → pier", "Bus about 40 min", "Keihan Kyoto Kotsu bus"],
              ["Reception at the pier", "From 7:30", "Fill in the form, wait for the boarding call; life jackets compulsory, no umbrellas"],
              ["On the river", "About 2 hours (about 60 min at high water, 110 min at low)", "Food and drinks allowed; spray can reach the seats"],
              ["Landing → JR Saga-Arashiyama", "15–20 min on foot", "Bamboo grove and Tenryu-ji on the way"],
            ],
            note: (
              <>
                Last checked: {LAST}. {src(ACCESS, "hozugawakudari.jp/access")} (route map),{" "}
                {src(FAQ_URL, "hozugawakudari.jp/faq")} and{" "}
                {src("https://www.hozugawakudari.jp/tickets/for_individual", "hozugawakudari.jp/tickets/for_individual")}.
                Times are the operator&apos;s approximate figures.
              </>
            ),
          },
        },
        {
          label: "Sagano train",
          title: "Should I take the Sagano Romantic Train or the boat first?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>The train first, up to Kameoka, then the boat back down to Arashiyama.</strong> The boat only
              goes downstream, so boat-first leaves you in Arashiyama where the train starts. The Sagano Romantic
              Train takes about 25 minutes for its 7 km, and its current cars make their last run on 29 December 2026;
              there are no trains in January and February, and a new train starts on 1 March 2027. Same-day boat
              tickets are also sold at the Hozugawa Kudari Corner in Torokko Saga Station. See the{" "}
              <Link href="/guides/attractions/sagano-romantic-train-tickets" style={linkStyle}>Sagano Romantic Train tickets guide</Link>{" "}
              for seats and the winter closure.
            </p>
          ),
          table: {
            head: ["Plan", "Time", "When it works"],
            rows: [
              ["Answer: train up, boat down", "About 25 min train + 15 min bus + about 2 h boat", "Until 29 Dec 2026, and from 1 Mar 2027"],
              ["Sagano Romantic Train, Torokko Saga → Torokko Kameoka", "About 25 min; ¥880 adult / ¥440 child to 29 Dec 2026", "Torokko passengers reach the pier around :40–:50 past each hour, so arriving a little earlier means a shorter wait"],
              ["JR up, boat down", "About 20 min JR + 8 min walk + about 2 h boat", "Every boat day — the way to go from 5 January to the end of February"],
              ["Boat first, then the train", "—", "Not practical: the boat ends in Arashiyama, where the train starts"],
            ],
            note: (
              <>
                Last checked: {LAST}. {src(SAGANO_ABOUT, "Sagano Scenic Railway, about (25 min, 7 km)")};{" "}
                {src(SAGANO_FAQ, "Sagano FAQ 3-4 (boat tickets at Torokko Saga)")};{" "}
                {src(SAGANO_LASTRUN, "last-run release (29 Dec 2026; new train 1 Mar 2027)")};{" "}
                {src("https://www.hozugawakudari.jp/tickets/for_individual", "Hozugawa Yusen, individual guide")}. The
                Hozugawa operator notes the boat can be boarded even when the train is full.
              </>
            ),
          },
          ctas: [
            { href: saganoHozugawaGuaranteedTour.url, label: "Sagano train + Hozugawa boat tour on Klook →" },
            { href: hozugawaRiverBoatTicket.url, label: "Hozugawa boat ticket only →" },
          ],
        },
      ]}
      sameDay={{
        heading: "Same day: Arashiyama",
        intro: "The boat ends in Arashiyama. Until 29 December most people ride the Sagano Romantic Train up to Kameoka first and float back down.",
        tours: [saganoRomanticTrainTicket, arashiyamaRickshawTour, toeiKyotoStudioParkTicket],
      }}
      links={
        <p className={styles.bodyText}>
          The usual plan is train up, boat down: see the{" "}
          <Link href="/guides/attractions/sagano-romantic-train-tickets" style={linkStyle}>Sagano Romantic Train tickets guide</Link>{" "}
          for the train, and the{" "}
          <Link href="/guides/attractions/arashiyama-bamboo-forest-tour" style={linkStyle}>Arashiyama bamboo forest guide</Link>{" "}
          for the afternoon after the boat lands. To fit the boat into a longer stay, see the{" "}
          <Link href="/guides/attractions/kyoto-2-day-itinerary" style={linkStyle}>Kyoto 2-day itinerary</Link>, the{" "}
          <Link href="/guides/attractions/kyoto-3-day-itinerary" style={linkStyle}>Kyoto 3-day itinerary</Link> and{" "}
          <Link href="/guides/attractions/things-to-do-kyoto" style={linkStyle}>things to do in Kyoto</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is the Hozugawa River Boat Ride?",
          a: `¥6,000 for adults and ¥4,500 for children from preschool age to elementary school, the same in winter; under 80 cm cannot board. Hozugawa Yusen, checked ${CHECKED}.`,
        },
        {
          q: "Does the Hozugawa River Boat Ride run in December?",
          a: "Yes, until 28 December. From 14 December 2026 to 9 March 2027 there are four boats a day, at 10:00, 11:30, 13:00 and 14:30; there are no boats from 29 December to 4 January, or on the inspection days of 1 and 10 February 2027.",
        },
        {
          q: "Is there a heated boat in winter?",
          a: "No. Hozugawa Yusen runs the 2026–27 winter boats as open boats with the enclosure removed, and says they have no heating. Come in warm clothes.",
        },
        {
          q: "Should I take the Sagano Romantic Train or the boat first?",
          a: "The train first, up to Kameoka, then the boat down to Arashiyama — the boat only goes downstream. The train's last run before its winter break is 29 December 2026; in January and February take the JR Sagano Line to Kameoka instead and walk 8 minutes to the pier.",
        },
        {
          q: "How do I book Hozugawa River Boat Ride tickets?",
          a: "Groups of up to nine book on Hozugawa Yusen's online booking site until the day before (ten or more by phone), or buy a same-day ticket at the Kameoka pier window. Agency e-tickets such as Klook's are changed or cancelled through the agency.",
        },
      ]}
      related={[
        { href: "/guides/attractions/sagano-romantic-train-tickets", title: "Sagano Romantic Train Tickets" },
        { href: "/guides/attractions/arashiyama-bamboo-forest-tour", title: "Arashiyama Bamboo Forest" },
        { href: "/guides/attractions/things-to-do-kyoto", title: "Things to Do in Kyoto" },
        { href: "/guides/attractions/kyoto-3-day-itinerary", title: "Kyoto 3-Day Itinerary" },
      ]}
      banner={{
        title: "Down the gorge to Arashiyama",
        desc: "A dated e-ticket for the Hozugawa River Boat Ride from Kameoka — four boats a day in winter.",
        label: "View Hozugawa boat tickets →",
      }}
    />
  );
}
