import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  klookEsim,
  legolandJapanTicket,
  nagoyaCastleAfterHoursTour,
  nagoyaParkStayAreas,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { scmaglevRailwayParkTicket, portOfNagoyaAquariumTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261201-A35 (day 5, run 28 Nov 2026). Every figure is from JR Central's own
// English pages, read by node fetch on 28 Nov 2026: museum.jr-central.co.jp/en/facilities/
// (10:00-17:30, last admission 30 min before closing; closed Tuesdays (open on a holiday
// Tuesday, closed the next day) and 28 Dec - 1 Jan; adult 1,200 yen, school child 500,
// child 3+ 200, groups of 20+ 1,000 / 400 / 100; Shinkansen driving simulator 500 yen,
// conventional crew simulator 500 yen, conventional driving simulator 100 yen, first come
// first served with the day's admission ticket; free audio guide in 8 languages over the
// museum Wi-Fi), /en/ (39 rolling stock on display, maglev and conventional) and /en/access/
// (about 2 minutes on foot from Kinjofuto Station; Aonami Line from Nagoya about 24 min; no
// parking). An older English page still shows 1,000 yen; the current facilities page and the
// Japanese page both show 1,200. No Klook price is printed (Klook answers with 403).
const ROUTE = "/guides/attractions/scmaglev-railway-park-tickets";
// Re-read 5 Dec 2026 (task jtk-20261205-C01); first read 28 Nov 2026.
// jtk-20261220-C01 (20 Dec 2026): re-read museum.jr-central.co.jp/en/facilities/, /en/ and the Japanese
// /facilities/ by node fetch — adult 1,200 yen (groups of 20+ 1,000, which is the "1,000 yen" some sites
// print), school child 500, child 3+ 200; 10:00–17:30, closed Tuesdays (next day when a Tuesday is a holiday)
// and 28 Dec – 1 Jan; shinkansen simulator 500 yen, conventional crew simulator 500, conventional driving
// simulator 100; 39 rolling stock on display including maglev cars. No page offers a maglev ride, so the
// "maglev train ticket price" question is answered with that. First title change for this page (the 5 Dec
// C01 changed the description only).
const CHECKED = checkedLabel("2026-12-20");
const OFFICIAL = "https://museum.jr-central.co.jp/en/facilities/";
const ACCESS = "https://museum.jr-central.co.jp/en/access/";
const ROLLING_STOCK = "https://museum.jr-central.co.jp/en/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

// Same-day cards directly under the answer: Nagoya Station hotels (6.5%), the Nagoya Castle evening tour
// (6.5%) and the Klook eSIM (20%). No prices.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Hotel",
    label: "Hotels around Nagoya Station",
    why: "The Aonami Line to Kinjofuto leaves from Nagoya Station, about 24 minutes to the museum, and the shinkansen arrives in the same building.",
    ctaLabel: "Check Nagoya hotels on Klook →",
    url: nagoyaParkStayAreas[0].url,
  },
  {
    kind: "Evening tour",
    label: nagoyaCastleAfterHoursTour.title,
    why: "The museum closes at 17:30, which leaves the evening for Nagoya Castle after the day visitors have gone.",
    ctaLabel: "Check the Nagoya Castle evening →",
    url: nagoyaCastleAfterHoursTour.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "The museum's free audio guide plays on your own phone over its Wi-Fi, and the online admission ticket is a QR code.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];

export default function ScmaglevRailwayParkTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="SCMAGLEV and Railway Park Tickets 2026"
      title="SCMAGLEV and Railway Park Tickets 2026: ¥1,200 & Hours"
      description="SCMAGLEV and Railway Park tickets 2026: ¥1,200 adults, ¥500 school children, 10:00–17:30, closed Tuesdays and 28 Dec–1 Jan. No maglev ride; simulator ¥500."
      h1={<>SCMAGLEV and Railway Park Tickets 2026: <br />¥1,200, Hours &amp; Closed Days</>}
      subtitle="JR Central's railway museum at Kinjofuto, Nagoya: admission, whether you can ride the maglev, the simulator fees, the Tuesday closing day and the Aonami Line."
      badges={[`Checked ${CHECKED}`, "¥1,200 adult", "Nagoya"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="What else to book for a Kinjofuto day" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            A SCMAGLEV and Railway Park ticket is <strong>¥1,200 for adults</strong>, ¥500 for school children and
            ¥200 for children aged 3 and up, and the museum is open <strong>10:00–17:30, closed on Tuesdays</strong> and
            from 28 December to 1 January. You cannot ride a maglev there: the maglev cars are on display, and the
            paid rides are simulators — ¥500 for the shinkansen driving simulator, first come, first served on the day.
          </p>
          <p className={styles.bodyText}>
            Last admission is 17:00. When a public holiday falls on a Tuesday the museum opens and closes the next
            day instead. The ¥1,000 price some sites show is the rate for groups of 20 or more. The museum is 2 minutes
            on foot from Kinjofuto Station, about 24 minutes from Nagoya on the Aonami Line. Klook sells the ticket. JR
            Central, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: scmaglevRailwayParkTicket.url, label: "Check SCMAGLEV and Railway Park tickets on Klook →" }}
      stats={[
        { label: "Adult", value: "¥1,200" },
        { label: "School child", value: "¥500" },
        { label: "Hours", value: "10:00–17:30" },
        { label: "Closed", value: "Tuesdays" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> go early if you want the shinkansen simulator — tickets are sold first come,
          first served and only one go per person. LEGOLAND Japan is at the same station.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the SCMAGLEV and Railway Park?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Simulator tickets need that day&apos;s admission ticket and are sold at the Information Booth (shinkansen)
              or a vending machine (conventional). The audio guide is free on your phone through the museum Wi-Fi.
            </p>
          ),
          table: {
            head: ["Ticket", "Price", "Group of 20+"],
            rows: [
              ["Answer: adult admission", "¥1,200 (10:00–17:30, closed Tuesdays and 28 Dec–1 Jan)", "¥1,000"],
              ["School child", "¥500", "¥400"],
              ["Child (age 3 and up)", "¥200", "¥100"],
              ["Shinkansen driving simulator", "¥500", "—"],
              ["Conventional train crew simulator", "¥500", "—"],
              ["Conventional train driving simulator", "¥100", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-20. JR Central prices:{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>.
                Klook sells the admission ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Maglev",
          title: "Can you ride the maglev at SCMAGLEV and Railway Park?",
          body: (
            <p className={styles.bodyText}>
              No. The maglev is an exhibit, not a ride: JR Central lists 39 rolling stock on display, maglev and
              conventional, which you can see and step inside, and the only paid extras are the simulators (shinkansen
              ¥500, conventional crew ¥500, conventional driving ¥100). So a &ldquo;maglev ticket&rdquo; here is the
              ¥1,200 admission. Last checked: 2026-12-20,{" "}
              <a href={ROLLING_STOCK} target="_blank" rel="noopener" style={linkStyle}>JR Central rolling stock page</a>.
            </p>
          ),
        },
        {
          label: "Getting there",
          title: "How do I get to the SCMAGLEV and Railway Park from Nagoya Station?",
          body: (
            <p className={styles.bodyText}>
              Take the Aonami Line from Nagoya Station to Kinjofuto (about 24 minutes); the museum is
              about 2 minutes on foot. From Chubu Centrair Airport, ride the Meitetsu line to Nagoya and change. There
              is no parking at the museum. See the{" "}
              <a href={ACCESS} target="_blank" rel="noopener" style={linkStyle}>access page</a>.
            </p>
          ),
          ctas: [{ href: scmaglevRailwayParkTicket.url, label: "Book the SCMAGLEV and Railway Park on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day in Nagoya",
        intro: "LEGOLAND Japan is at Kinjofuto too; the aquarium and the castle fill the rest of a Nagoya day.",
        tours: [legolandJapanTicket, portOfNagoyaAquariumTicket, nagoyaCastleAfterHoursTour],
      }}
      links={
        <p className={styles.bodyText}>
          Next door, see{" "}
          <Link href="/guides/attractions/legoland-japan-tickets" style={linkStyle}>LEGOLAND Japan tickets</Link>. The{" "}
          <Link href="/guides/attractions/nagoya-2-day-itinerary" style={linkStyle}>Nagoya 2-day itinerary</Link> fits
          the museum into a short stay,{" "}
          <Link href="/guides/attractions/port-of-nagoya-aquarium-tickets" style={linkStyle}>Port of Nagoya Public Aquarium</Link>{" "}
          is the other big family stop by the port, and the{" "}
          <Link href="/guides/attractions/nagoya-castle-tickets" style={linkStyle}>Nagoya Castle tickets</Link> guide
          covers the city centre. Coming from Tokyo, the{" "}
          <Link href="/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>Tokyo to Nagoya Shinkansen</Link>{" "}
          is 93 minutes at the fastest on a Nozomi.
          {" "}In the Tokyo area, the <Link href="/guides/attractions/railway-museum-saitama-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Railway Museum in Saitama</Link> is ¥1,500 in advance or ¥1,600 on the day for adults.
        </p>
      }
      faq={[
        {
          q: "How much is the SCMAGLEV and Railway Park?",
          a: `¥1,200 for adults, ¥500 for school children and ¥200 for children aged 3 and up (¥1,000 / ¥400 / ¥100 in groups of 20 or more). The shinkansen simulator is ¥500 extra. Checked ${CHECKED}.`,
        },
        {
          q: "Can you ride the maglev at SCMAGLEV and Railway Park?",
          a: "No. The maglev cars are on display among the museum's 39 rolling stock; the paid extras are the shinkansen simulator (¥500) and two conventional-train simulators (¥500 and ¥100).",
        },
        {
          q: "Is the SCMAGLEV and Railway Park closed on Tuesdays?",
          a: "Yes. When a public holiday falls on a Tuesday it opens that day and closes the next day. It also closes from 28 December to 1 January.",
        },
        {
          q: "What are the opening hours?",
          a: "10:00 to 17:30, with last admission 30 minutes before closing.",
        },
        {
          q: "How do I get there from Nagoya Station?",
          a: "Take the Aonami Line to Kinjofuto, about 24 minutes, then walk about 2 minutes. Klook sells the admission ticket; simulator tickets are bought at the museum on the day.",
        },
      ]}
      related={[
        { href: "/guides/attractions/legoland-japan-tickets", title: "LEGOLAND Japan Tickets" },
        { href: "/guides/attractions/nagoya-2-day-itinerary", title: "Nagoya 2-Day Itinerary" },
        { href: "/guides/attractions/port-of-nagoya-aquarium-tickets", title: "Port of Nagoya Aquarium Tickets" },
        { href: "/guides/attractions/nagoya-castle-tickets", title: "Nagoya Castle Tickets" },
      ]}
      banner={{
        title: "39 trains, from maglev to shinkansen",
        desc: "Admission to JR Central's SCMAGLEV and Railway Park.",
        label: "View SCMAGLEV and Railway Park tickets →",
      }}
    />
  );
}
