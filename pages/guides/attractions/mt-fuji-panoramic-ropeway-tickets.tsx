import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { fujiQHighlandAdmission, kawaguchikoYamanakakoBusTour, klookEsim } from "../../../lib/klook-links";
import { mtFujiPanoramicRopewayTicket, kawaguchikoMusicForestTicket, mtFujiMultiAttractionPass } from "../../../lib/klook-links-a35";

// Task jtk-20261204-A35 (day 8, run 28 Nov 2026) built the page from the ropeway's own site.
//
// Rank pass 8 Dec 2026 (task jtk-20261208-R06). Re-read by node fetch that day:
//   mtfujiropeway.jp/ (top)        notice: annual inspection and equipment renewal closure
//                                  7 Dec (Mon) – 17 Dec (Thu) 2026, planned, 11 days; the summit shop
//                                  Tanuki Chaya, Goriyaku Hiroba and the swing/lookout tower also
//                                  closed. Snow or ice can delay opening or close the day; wind and
//                                  lightning can stop it without notice. Swing/tower normally
//                                  9:30–16:00. The status iframe (fujikyu-railway.jp/ropeway_status/
//                                  web_status2.php) read "運休中" (not running) on 8 Dec.
//   mtfujiropeway.jp/guide/        fares from 1 Nov 2026: return ¥1,200 / ¥600, one way ¥800 / ¥400,
//                                  disability ¥600 / ¥300 return; Ropeway & Cruise set ¥1,700 / ¥850,
//                                  Kawaguchiko loop pass ¥3,300 / ¥1,650, Ropeway & Oishi Park shuttle
//                                  set ¥2,500 / ¥1,500 (online), Fujikyu Rail & Rope Coupon ¥2,700 /
//                                  ¥1,350 (online; ropeway return + Fujikyu Railway 2 days). Hours
//                                  "vary by season, see the top page" — no opening time is published.
//   mtfujiropeway.jp/faq/          Q12: normal season last ride up 17:00 / down 17:20; 1 Dec – 28 Feb
//                                  last up 16:20 / down 16:40. Q13: open all year incl. New Year, except
//                                  weather and inspections. Q4: every 5–10 minutes. Q6: no reservation.
//                                  Q7: winter has less precipitation, so better odds of seeing Mt. Fuji.
//   bus.fujikyu.co.jp/otoku/mtpass/ + /pdf/otoku/mt-fuji-pass.pdf (pdfjs): Mt. Fuji Pass ¥7,500 /
//                                  ¥10,200 / ¥12,400 adult for 1/2/3 days; the brochure's 20 numbered
//                                  facilities do not include the ropeway.
// The opening time printed by other sites (8:30 or 9:00) is not on the operator's site, so it is
// not printed here. No Klook price appears.
const ROUTE = "/guides/attractions/mt-fuji-panoramic-ropeway-tickets";
const CHECKED = checkedLabel("2026-12-08");
const OFFICIAL = "https://www.mtfujiropeway.jp/guide/index.html";
const TOP = "https://www.mtfujiropeway.jp/";
const FAQ = "https://www.mtfujiropeway.jp/faq/index.html";
const PASS = "https://bus.fujikyu.co.jp/otoku/mtpass/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

const bookCtas = [
  { href: kawaguchikoYamanakakoBusTour.url, label: "Kawaguchiko day tours from Tokyo on Klook →" },
  { href: mtFujiPanoramicRopewayTicket.url, label: "Ropeway return ticket on Klook →" },
  { href: mtFujiMultiAttractionPass.url, label: "Mt. Fuji Pass (buses & trains) on Klook →" },
  { href: klookEsim.url, label: "Japan eSIM on Klook →" },
];

export default function MtFujiPanoramicRopewayTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Mt. Fuji Panoramic Ropeway"
      title="Mt. Fuji Panoramic Ropeway 2026: Price, Hours & Closures"
      description="Mt. Fuji Panoramic Ropeway (Kachi Kachi): ¥1,200 return, ¥800 one way. Closed 7–17 Dec 2026; winter last ride up 16:20; not in the Mt. Fuji Pass."
      h1="Mt. Fuji Panoramic Ropeway 2026: Price, Hours & Closures"
      subtitle="The Kachi Kachi Yama ropeway on Lake Kawaguchi: fares from 1 November 2026, the December inspection closure, winter last rides and whether the Mt. Fuji Pass covers it."
      badges={[`Checked ${CHECKED}`, "Closed 7–17 Dec 2026", "Lake Kawaguchi"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The Mt. Fuji Panoramic Ropeway costs <strong>¥1,200 return and ¥800 one way for adults</strong> (¥600 and
            ¥400 for children) from 1 November 2026. It is <strong>closed for its annual inspection from 7 to 17
            December 2026</strong>, and from 1 December to 28 February the last ride up is 16:20 and the last ride down
            16:40.
          </p>
          <p className={styles.bodyText}>
            Outside the inspection it runs every day, New Year included, every 5–10 minutes; snow, ice or strong wind
            can delay or stop it. The ride takes 3 minutes to the 1,075 m deck on Mt. Tenjo (Kachi Kachi Yama). Checked{" "}
            {CHECKED} on the <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>official site</a>.
          </p>
        </>
      }
      main={{ href: mtFujiPanoramicRopewayTicket.url, label: "Check ropeway tickets on Klook →" }}
      stats={[
        { label: "Return (adult)", value: "¥1,200" },
        { label: "One way (adult)", value: "¥800" },
        { label: "Closed", value: "7–17 Dec 2026" },
        { label: "Winter last ride up", value: "16:20" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> from 18 December go on a clear day and be on a ride up by 16:20; the Mt. Fuji
          Pass does not include the ropeway, so buy the ¥1,200 return or a set ticket.
        </>
      }
      sections={[
        {
          label: "Closures",
          title: "Is the Mt. Fuji Panoramic Ropeway closed in December?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes, from 7 to 17 December 2026 (planned, 11 days) for its annual inspection and equipment renewal; the
              summit tea house and the swing are closed too. It reopens on 18 December and runs through New Year.
            </p>
          ),
          table: {
            head: ["Dates (winter 2026–27)", "Status", "Detail"],
            rows: [
              ["In short", "Closed 7–17 Dec 2026 only", "Open every other day, New Year included"],
              ["7 Dec (Mon) – 17 Dec (Thu) 2026", "Closed", "Annual inspection and equipment renewal; Tanuki Chaya, Goriyaku Hiroba and the swing also closed"],
              ["18 Dec 2026 – 28 Feb 2027", "Open", "Winter last rides: up 16:20, down 16:40"],
              ["31 Dec – 3 Jan", "Open", "No New Year closure"],
              ["Snow or ice days", "Late start or closed all day", "Snow clearing and de-icing come first"],
              ["Strong wind, lightning", "Stopped without notice", "You may have to walk down"],
            ],
            note: (
              <>
                Last checked: 2026-12-08.{" "}
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>Official notice (mtfujiropeway.jp)</a> and{" "}
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>official FAQ</a>. No other closure is
                announced for winter 2026–27.
              </>
            ),
          },
        },
        {
          label: "Hours",
          title: "What time does the ropeway close in winter?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              From 1 December to 28 February the last ride up is 16:20 and the last ride down 16:40; the rest of the
              year it is 17:00 and 17:20. The operator does not publish a fixed first ride, and bad weather can bring
              the last ride forward.
            </p>
          ),
          table: {
            head: ["Months", "Last ride up", "Last ride down"],
            rows: [
              ["In short: December – February", "16:20", "16:40"],
              ["December (except 7–17 Dec 2026)", "16:20", "16:40"],
              ["January – February", "16:20", "16:40"],
              ["March – November", "17:00", "17:20"],
            ],
            note: (
              <>
                Last checked: 2026-12-08.{" "}
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>Official FAQ (mtfujiropeway.jp/faq/)</a>.
                Gondolas run every 5–10 minutes; no reservation is needed. The opening time is posted on the{" "}
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>official top page</a>.
              </>
            ),
          },
        },
        {
          label: "Price",
          title: "How much is the Mt. Fuji Panoramic Ropeway?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥1,200 return for adults (junior high school and over) and ¥600 for elementary pupils, from 1 November
              2026. Set tickets with the lake boats, the loop buses or the Fujikyu Railway are valid for 2 days.
            </p>
          ),
          table: {
            head: ["Ticket", "Adult", "Child"],
            rows: [
              ["In short: return (most visitors)", "¥1,200", "¥600"],
              ["One way", "¥800", "¥400"],
              ["Return, disability discount", "¥600", "¥300"],
              ["Small or medium dog, return", "¥600", "—"],
              ["Ropeway & Cruise set (2 days)", "¥1,700", "¥850"],
              ["Ropeway & Oishi Park shuttle set (2 days, online)", "¥2,500", "¥1,500"],
              ["Fujikyu Rail & Rope Coupon (2 days, online)", "¥2,700", "¥1,350"],
              ["Kawaguchiko loop pass with buses (2 days)", "¥3,300", "¥1,650"],
            ],
            note: (
              <>
                Last checked: 2026-12-08.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>Official fares (mtfujiropeway.jp/guide/)</a>.
                Cards, transport IC cards and WeChat Pay are accepted at the ticket desk. Klook sells a return ticket at
                its own price.
              </>
            ),
          },
          ctas: bookCtas,
        },
        {
          label: "Views",
          title: "Can you see Mt. Fuji from the top in winter?",
          body: (
            <p className={styles.bodyText}>
              Winter is the better season: the operator&apos;s FAQ says there is less rain and snow in winter, so the
              chance of seeing Mt. Fuji goes up. The deck at 1,075 m looks over Mt. Fuji and the whole of Lake Kawaguchi,
              and on clear days the Southern Alps. The deck and steps can be icy after frost, and it is about 2–3°C colder
              than Tokyo. Before going up, check the{" "}
              <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>4K live camera on the official site</a>.
            </p>
          ),
        },
        {
          label: "Passes",
          title: "Is the ropeway included in the Fuji Pass?",
          body: (
            <>
              <p className={styles.bodyText}>
                No. The <Link href="/guides/transport/mt-fuji-pass" style={linkStyle}>Mt. Fuji Pass</Link> (¥7,500 for 1
                day, ¥10,200 for 2, ¥12,400 for 3, adults) covers Fujikyu buses and trains, and the 20 facilities in
                Fujikyu&apos;s brochure do not include the ropeway. The ropeway&apos;s own combination is the Fujikyu Rail
                &amp; Rope Coupon: ¥2,700 for the ropeway return plus 2 days on the Fujikyu Railway, sold online.
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                Last checked: 2026-12-08.{" "}
                <a href={PASS} target="_blank" rel="noopener" style={srcStyle}>Official Mt. Fuji Pass page</a> and its
                brochure; <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>ropeway set tickets</a>.
              </p>
            </>
          ),
        },
        {
          label: "Booking",
          title: "Should you book a tour, a ticket or a pass?",
          body: (
            <p className={styles.bodyText}>
              No booking is needed: you queue and buy at the base station. A ticket in advance only saves the desk;
              a day tour from Tokyo suits anyone who wants the bus and the lake sights in one booking; the Mt. Fuji
              Pass suits two or three days of buses around the five lakes. From Kawaguchiko Station the base station
              is about 15 minutes on foot or by the Kawaguchiko loop bus.
            </p>
          ),
          ctas: bookCtas,
        },
      ]}
      sameDay={{
        heading: "Same day: around Lake Kawaguchi",
        intro: "The music-box museum is on the Kawaguchiko loop bus route, and Fuji-Q Highland is also in the Fuji Five Lakes area.",
        tours: [kawaguchikoMusicForestTicket, fujiQHighlandAdmission, mtFujiMultiAttractionPass],
      }}
      links={
        <p className={styles.bodyText}>
          To plan the day, see the <Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>Kawaguchiko day trip from Tokyo</Link>,
          the <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" style={linkStyle}>Mt. Fuji day trip from Tokyo</Link> and the{" "}
          <Link href="/guides/transport/mt-fuji-pass" style={linkStyle}>Mt. Fuji Pass</Link>; staying the night, the{" "}
          <Link href="/guides/attractions/mt-fuji-2-day-itinerary" style={linkStyle}>Mt Fuji 2-day itinerary</Link> puts
          the ropeway on Day 1 with Oishi Park, and the{" "}
          <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" style={linkStyle}>Kawaguchiko ryokan with a Mt. Fuji view</Link>{" "}
          are a short walk or bus ride away. For rides nearby, see{" "}
          <Link href="/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>Fuji-Q Highland tickets</Link>.
          {" "}For another Fuji view, the <Link href="/guides/attractions/mishima-skywalk-tickets" style={linkStyle}>Mishima Skywalk</Link> costs from ¥1,100 for adults and opens every day.
        </p>
      }
      faq={[
        {
          q: "Is the Mt. Fuji Panoramic Ropeway closed in December?",
          a: `Only from 7 to 17 December 2026 (planned), for its annual inspection and equipment renewal. It reopens on 18 December and is open over New Year; from 1 December to 28 February the last ride up is 16:20. Checked ${CHECKED}.`,
        },
        {
          q: "How much is the Mt. Fuji Panoramic Ropeway?",
          a: `¥1,200 return and ¥800 one way for adults; ¥600 and ¥400 for children. These fares started on 1 November 2026. Checked ${CHECKED}.`,
        },
        {
          q: "What time does the ropeway close?",
          a: "From 1 December to 28 February the last ride up is 16:20 and the last ride down 16:40; from March to November, 17:00 and 17:20. Weather can bring the last ride forward.",
        },
        {
          q: "Can you see Mt. Fuji from the top in winter?",
          a: "Winter gives the best odds: the operator says there is less precipitation then, so Mt. Fuji is more often visible from the 1,075 m deck. The official site streams a live camera from the deck.",
        },
        {
          q: "Is the ropeway included in the Mt. Fuji Pass?",
          a: "No. The Mt. Fuji Pass covers Fujikyu buses and trains and does not list the ropeway. The Fujikyu Rail & Rope Coupon (¥2,700, online) adds a ropeway return to 2 days on the Fujikyu Railway.",
        },
      ]}
      related={[
        { href: "/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "Kawaguchiko Day Trip" },
        { href: "/guides/attractions/mt-fuji-2-day-itinerary", title: "Mt Fuji 2-Day Itinerary" },
        { href: "/guides/attractions/fuji-q-highland-tickets", title: "Fuji-Q Highland Tickets" },
        { href: "/guides/transport/mt-fuji-pass", title: "Mt. Fuji Pass" },
        { href: "/guides/attractions/kawaguchiko-music-forest-museum-tickets", title: "Kawaguchiko Music Forest Museum" },
      ]}
      banner={{
        title: "Mt. Fuji from Kachi Kachi Yama",
        desc: "Return ride on the Panoramic Ropeway.",
        label: "View ropeway tickets →",
      }}
    />
  );
}
