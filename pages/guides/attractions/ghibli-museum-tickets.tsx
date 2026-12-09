import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { ghibliMuseumJtbBusTour, ghibliMuseumInokashiraWalk } from "../../../lib/klook-links-a35";
import { shinjukuNightFoodWalkingTour, goldenGaiFoodTastingExperience, shinjukuBarHoppingNightTour } from "../../../lib/klook-links";

// Task jtk-20261127-A35, rewritten for rank in task jtk-20261209-R03. Every figure was
// re-read by node fetch on 9 Dec 2026:
//   - ghibli-museum.jp/en/tickets/ — prices by age, advance reservation only, nothing
//     sold at the museum, LAWSON TICKET at 10:00 JST on the 10th for the next month, the
//     Sunrise Tours JTB bus tour as the second overseas route, no resale, and the museum
//     calendar (closed days per month, read from the "close-dates" cells).
//   - ghibli-museum.jp/ticket/ (Japanese) — entry times 10:00–16:00 on the hour, enter
//     within one hour of the time on the ticket, last entry 16:00, closed every Tuesday,
//     under-4s free with no reservation, no group or advance discounts, e-ticket on a
//     phone or a paper ticket printed at a Lawson store.
//   - ghibli-museum.jp/news/014054/ (25 Mar 2026) — fake sites imitating the museum;
//     buy only from ghibli-museum.jp and l-tike.com/ghibli/.
//   - sunrise-tours.jp/en/ghibli/ — the bus tour spends 2.5 hours in the museum and also
//     visits the Edo-Tokyo Open Air Architectural Museum.
//   - ghibli-park.jp/en/ticket/ — Park prices, the 14:00 JST two-months-ahead release, and
//     "Ghibli Park tickets are not valid at Ghibli Museum, Mitaka, and vice versa".
// The museum publishes no sell-out figures, so the page makes no claim about how fast
// dates go. Klook's own prices are not printed (Klook answers automated reads with 403).
// The Klook admission ticket (activity 2843) is a ticket in Klook's 2% band rather than a
// 5%+ product, so per the task it is no longer placed here; the two tours are 6.5%.
const ROUTE = "/guides/attractions/ghibli-museum-tickets";
const CHECKED = checkedLabel("2026-12-09");
const LAST_CHECKED = "Last checked: 2026-12-09";
const TICKETS_URL = "https://www.ghibli-museum.jp/en/tickets/";
const TICKETS_JA_URL = "https://www.ghibli-museum.jp/ticket/";
const HOURS_URL = "https://www.ghibli-museum.jp/en/hours-and-directions/";
const PARK_URL = "https://ghibli-park.jp/en/ticket/";
const TITLE = "Ghibli Museum Tickets 2026: How to Buy & Release Dates";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

function Source({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" style={srcStyle}>
      {label}
    </a>
  );
}

export default function GhibliMuseumTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Things to Do", href: "/guides/attractions" }}
      crumb={TITLE}
      title={TITLE}
      description="Ghibli Museum tickets cost ¥1,000 for adults, sold only in advance on LAWSON TICKET at 10:00 JST on the 10th for the next month (January 2027: 10 Dec)."
      h1={TITLE}
      subtitle="The Ghibli Museum in Mitaka, Tokyo sells no tickets at the door. When each month goes on sale, what it costs, the two official ways to book from overseas and what to do if your date is gone."
      badges={[`Checked ${CHECKED}`, "Adults ¥1,000", "On sale the 10th, 10:00 JST"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Ghibli Museum tickets cost <strong>¥1,000 for adults (19 and over)</strong>, ¥700 for ages 13–18, ¥400
            for 7–12 and ¥100 for 4–6, and under-4s enter free. Tickets go on sale only on{" "}
            <strong>LAWSON TICKET at 10:00 JST on the 10th of each month for the following month</strong> —
            January 2027 dates on Thursday 10 December 2026 — and the museum sells nothing at the door; the only
            other route the museum names for overseas visitors is the Sunrise Tours JTB bus tour.
          </p>
          <p className={styles.bodyText}>
            Each ticket fixes a date and an entry time (10:00 to 16:00, on the hour) with no exit time, and the
            museum is closed on Tuesdays. The museum does not publish how fast dates sell; because each month goes
            on sale in a single release, 10:00 JST on the 10th is the earliest any date can be booked. Figures from
            ghibli-museum.jp, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: ghibliMuseumJtbBusTour.url, label: "See the JTB Ghibli Museum bus tour on Klook →" }}
      stats={[
        { label: "Adult (19+)", value: "¥1,000" },
        { label: "On sale", value: "10th of the month before, 10:00 JST (LAWSON TICKET)" },
        { label: "Entry times", value: "10:00–16:00 on the hour; open until 18:00" },
        { label: "At the door", value: "No tickets sold; closed Tuesdays" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> fix your Tokyo dates, convert 10:00 JST to your own time zone, and be on
          LAWSON TICKET when the month opens. If the date is gone, the Sunrise Tours JTB bus tour is the
          museum&apos;s own second route; it is also sold on Klook. Ghibli Park near Nagoya is a separate ticket.
        </>
      }
      sections={[
        {
          label: "How to buy",
          title: "How do you buy Ghibli Museum tickets?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Online, in advance, on LAWSON TICKET&apos;s English site — that is the museum&apos;s only ticket seller.
              The one other route it lists for visitors from overseas is a Sunrise Tours JTB bus tour with museum
              entry included. Nothing is sold at the museum, and resold tickets are refused at the door.
            </p>
          ),
          table: {
            head: ["Route", "What you get", "When"],
            rows: [
              ["LAWSON TICKET (official seller, English site)", "A dated, timed ticket at the museum price (¥1,000 adult); e-ticket on your phone or a paper ticket printed at a Lawson store", "From 10:00 JST on the 10th, for the next month"],
              ["Sunrise Tours JTB bus tour (official second route)", "A day tour from Shinjuku with 2.5 hours in the museum plus the Edo-Tokyo Open Air Architectural Museum; also sold on Klook", "Book on Sunrise Tours or Klook; read the listing for dates"],
              ["At the museum", "Nothing — no tickets or reservations at the door", "—"],
            ],
            note: (
              <>
                {LAST_CHECKED} · Official sources: <Source href={TICKETS_URL} label="ghibli-museum.jp/en/tickets/" />,{" "}
                <Source href={TICKETS_JA_URL} label="ghibli-museum.jp/ticket/" /> (ticket pickup),{" "}
                <Source href="https://www.sunrise-tours.jp/en/ghibli/" label="sunrise-tours.jp/en/ghibli/" />. On 25
                March 2026 the museum warned of fake sites copying its own; start from ghibli-museum.jp and its link
                to LAWSON TICKET.
              </>
            ),
          },
          ctas: [
            { href: ghibliMuseumJtbBusTour.url, label: "JTB Ghibli Museum bus tour on Klook →" },
            { href: ghibliMuseumInokashiraWalk.url, label: "Ghibli Museum & Inokashira Park walk →" },
          ],
        },
        {
          label: "Release dates",
          title: "When do Ghibli Museum tickets go on sale?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              At 10:00 JST on the 10th of each month, for every date of the following month — one release, not a
              lottery and not a rolling window. The next three releases, with the days the museum calendar marks
              closed:
            </p>
          ),
          table: {
            head: ["Visit month", "On sale (10:00 JST)", "Closed days that month"],
            rows: [
              ["January 2027", "Thursday 10 December 2026", "1, 2, 12, 19, 26 January"],
              ["February 2027", "Sunday 10 January 2027", "2, 9, 16 February"],
              ["March 2027", "Wednesday 10 February 2027", "2, 9, 16, 23, 30 March"],
            ],
            note: (
              <>
                {LAST_CHECKED} · Official source: <Source href={TICKETS_URL} label="ghibli-museum.jp/en/tickets/" />{" "}
                (the release rule and the museum calendar). The museum notes that opening days and times can change
                without notice.
              </>
            ),
          },
        },
        {
          label: "Time zones",
          title: "What time is 10:00 JST where I live?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Japan has no daylight saving time, so 10:00 JST is 01:00 GMT. For the December to February releases
              that means the evening of the 9th in the Americas and the morning of the 10th in Asia and Australia.
            </p>
          ),
          table: {
            head: ["Where you are", "Local time of the 10:00 JST release"],
            rows: [
              ["Tokyo (JST)", "10:00 on the 10th"],
              ["Seoul", "10:00 on the 10th"],
              ["Hong Kong, Taipei, Singapore", "09:00 on the 10th"],
              ["Bangkok", "08:00 on the 10th"],
              ["Sydney (summer time)", "12:00 on the 10th"],
              ["London", "01:00 on the 10th"],
              ["New York", "20:00 on the 9th"],
              ["Los Angeles", "17:00 on the 9th"],
            ],
            note: <>Standard offsets for December to February; the release time itself is from ghibli-museum.jp/en/tickets/, checked {CHECKED}.</>,
          },
        },
        {
          label: "Price",
          title: "How much are Ghibli Museum tickets?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥1,000 for an adult and ¥400 for a primary-school child, tax included. The museum runs no group,
              advance or other discounts, and under-4s need no reservation.
            </p>
          ),
          table: {
            head: ["Age", "Price (tax included)"],
            rows: [
              ["19 and over (adults, university students)", "¥1,000"],
              ["13 to 18", "¥700"],
              ["7 to 12", "¥400"],
              ["4 to 6", "¥100"],
              ["3 and under", "Free, no reservation needed"],
            ],
            note: (
              <>
                {LAST_CHECKED} · Official sources: <Source href={TICKETS_URL} label="ghibli-museum.jp/en/tickets/" />,{" "}
                <Source href={TICKETS_JA_URL} label="ghibli-museum.jp/ticket/" />. These are LAWSON TICKET&apos;s
                prices; a tour sets its own.
              </>
            ),
          },
        },
        {
          label: "Entry times",
          title: "What entry times can you book, and how long can you stay?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Seven entry times a day, 10:00 to 16:00 on the hour; enter within one hour of the time on your ticket
              and stay until closing at 18:00.
            </p>
          ),
          table: {
            head: ["Item", "Detail"],
            rows: [
              ["Entry times", "10:00, 11:00, 12:00, 13:00, 14:00, 15:00, 16:00 (last entry 16:00)"],
              ["Arrival window", "Within one hour of the time on the ticket"],
              ["Exit", "No set exit time; the museum closes at 18:00"],
              ["Closed", "Every Tuesday, plus other days on the museum calendar (27 Dec 2026 – 2 Jan 2027)"],
            ],
            note: (
              <>
                {LAST_CHECKED} · Official source: <Source href={TICKETS_JA_URL} label="ghibli-museum.jp/ticket/" />.
              </>
            ),
          },
        },
        {
          label: "Sold out",
          title: "What if Ghibli Museum tickets are sold out?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Book a tour that includes entry, try the next month&apos;s release, or go to Ghibli Park instead. The
              museum does not resell or release tickets at the door, and it refuses resold tickets, so a
              second-hand ticket is not an option.
            </p>
          ),
          table: {
            head: ["If your date is gone", "What to do"],
            rows: [
              ["Want the museum, any way", "The Sunrise Tours JTB bus tour — the museum's own second route, also on Klook"],
              ["Want a guide and the park walk", "A guided Inokashira Park walk to the museum on Klook; read the listing for the entry it includes"],
              ["Trip is two months out or more", "Diary the next 10:00 JST release on the 10th"],
              ["Travelling via Nagoya", "Ghibli Park (Aichi): a separate ticket, on sale two months ahead at 14:00 JST on the 10th"],
            ],
            note: (
              <>
                {LAST_CHECKED} · Official sources: <Source href={TICKETS_URL} label="ghibli-museum.jp/en/tickets/" />,{" "}
                <Source href={PARK_URL} label="ghibli-park.jp/en/ticket/" />.
              </>
            ),
          },
          ctas: [
            { href: ghibliMuseumJtbBusTour.url, label: "Check JTB bus tour dates on Klook →" },
            { href: ghibliMuseumInokashiraWalk.url, label: "Inokashira Park walking tour →" },
          ],
        },
        {
          label: "Museum vs park",
          title: "Ghibli Museum vs Ghibli Park — which one?",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                The Ghibli Museum if you are in Tokyo for a half day; Ghibli Park if you are passing Nagoya and want
                a full day in the film sets. They are separate places with separate tickets: Ghibli Park states that
                its tickets are not valid at the museum, and vice versa.
              </p>
            </>
          ),
          table: {
            head: ["", "Ghibli Museum (Mitaka, Tokyo)", "Ghibli Park (Aichi, near Nagoya)"],
            rows: [
              ["Adult price", "¥1,000", "Standard ¥3,300 weekday / ¥3,800 weekend; Premium ¥7,300 / ¥7,800"],
              ["On sale", "10:00 JST on the 10th, one month ahead", "14:00 JST on the 10th, two months ahead"],
              ["Next release", "January 2027: 10 Dec 2026", "February 2027: 10 Dec 2026"],
              ["Getting there", "JR Chuo Line to Mitaka, about 20 min from Shinjuku", "About 1 hour from Nagoya Station"],
            ],
            note: (
              <>
                {LAST_CHECKED} · Official sources: <Source href={TICKETS_URL} label="ghibli-museum.jp/en/tickets/" />,{" "}
                <Source href={PARK_URL} label="ghibli-park.jp/en/ticket/" />,{" "}
                <Source href="https://www.sunrise-tours.jp/en/ghibli/" label="sunrise-tours.jp/en/ghibli/" /> (travel time from Nagoya).
              </>
            ),
          },
        },
        {
          label: "Getting there",
          title: "How do you get to the Ghibli Museum?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Take the JR Chuo Line to Mitaka (about 20 minutes from Shinjuku), then walk 15 minutes from the south
              exit or take the community bus, which runs every 15 minutes during opening hours.
            </p>
          ),
          table: {
            head: ["Item", "Detail"],
            rows: [
              ["Address", "1-1-83 Shimorenjaku, Mitaka-shi, Tokyo 181-0013"],
              ["Hours", "10:00–18:00 (entry at the time on your ticket)"],
              ["Train", "JR Chuo Line to Mitaka, about 20 min from Shinjuku; 15 min on foot from the south exit"],
              ["Community bus", "From JR Mitaka Station every 15 min: adult ¥230 (cash or IC), child 7–12 ¥120 cash / ¥50 IC"],
              ["Now showing", "Short film “Treasure Hunting”, 19 November – 26 December 2026"],
              ["Exhibition", "“The Studio of Yuriko Yamawaki — Treasure from an Artist's Clutter”, from 19 November 2025"],
            ],
            note: (
              <>
                {LAST_CHECKED} · Official source: <Source href={HOURS_URL} label="ghibli-museum.jp/en/hours-and-directions/" />.
              </>
            ),
          },
        },
      ]}
      sameDay={{
        heading: "Shinjuku the same evening",
        intro: "Mitaka is about 20 minutes from Shinjuku on the Chuo Line, so the museum fits before a guided evening there.",
        tours: [shinjukuNightFoodWalkingTour, goldenGaiFoodTastingExperience, shinjukuBarHoppingNightTour],
      }}
      links={
        <p className={styles.bodyText}>
          Weighing the two Ghibli sites? Our{" "}
          <Link href="/guides/attractions/ghibli-park-tickets" style={linkStyle}>Ghibli Museum vs Ghibli Park tickets</Link> guide covers
          the park near Nagoya, its Standard and Premium passes and its own release dates. For the rest of the Tokyo
          days, see{" "}
          <Link href="/guides/attractions/things-to-do-tokyo" style={linkStyle}>things to do in Tokyo</Link>, the{" "}
          <Link href="/guides/attractions/tokyo-itinerary-with-kids" style={linkStyle}>Tokyo itinerary with kids</Link>{" "}
          and the{" "}
          <Link href="/guides/attractions/tokyo-4-day-itinerary" style={linkStyle}>Tokyo 4 day itinerary</Link>. Getting to Mitaka on
          the JR lines is covered in{" "}
          <Link href="/guides/transport/tokyo-transportation" style={linkStyle}>getting around Tokyo</Link>.
          {" "}Another storybook park near Tokyo: <Link href="/guides/attractions/moominvalley-park-tickets" style={linkStyle}>Moominvalley Park</Link> in Hanno (¥3,900 in advance for adults).
          {" "}For another character museum, the <Link href="/guides/attractions/fujiko-f-fujio-museum-tickets" style={linkStyle}>Doraemon Museum (Fujiko F. Fujio Museum) tickets</Link> in Kawasaki is ¥1,000 for adults, timed entry only.
        </p>
      }
      faq={[
        {
          q: "How do you buy Ghibli Museum tickets?",
          a: "Online in advance on LAWSON TICKET (English site), the museum's only ticket seller, or through the Sunrise Tours JTB bus tour that includes entry. No tickets are sold at the museum, and resold tickets are not accepted.",
        },
        {
          q: "When do Ghibli Museum tickets go on sale?",
          a: "At 10:00 JST on the 10th of each month, for the whole of the following month. January 2027 tickets go on sale on 10 December 2026, February 2027 on 10 January 2027 and March 2027 on 10 February 2027.",
        },
        {
          q: "How much are Ghibli Museum tickets?",
          a: `¥1,000 for ages 19 and over, ¥700 for 13 to 18, ¥400 for 7 to 12, ¥100 for 4 to 6, and free for 3 and under. There are no group or advance discounts. Ghibli Museum site, checked ${CHECKED}.`,
        },
        {
          q: "What if Ghibli Museum tickets are sold out?",
          a: "Book the Sunrise Tours JTB bus tour, the museum's own second route for overseas visitors, try the next monthly release on the 10th, or visit Ghibli Park near Nagoya on a separate ticket. Resold tickets are refused at the door.",
        },
        {
          q: "Is the Ghibli Museum the same as Ghibli Park?",
          a: "No. The Ghibli Museum is in Mitaka, western Tokyo, from ¥1,000. Ghibli Park is in Aichi near Nagoya, from ¥3,300, and goes on sale two months ahead. A ticket for one is not valid at the other.",
        },
      ]}
      related={[
        { href: "/guides/attractions/ghibli-park-tickets", title: "Ghibli Park Tickets 2026: Price & How to Buy from Overseas" },
        { href: "/guides/attractions/things-to-do-tokyo", title: "Things to Do in Tokyo" },
        { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "Tokyo Itinerary with Kids" },
        { href: "/guides/transport/tokyo-transportation", title: "Getting Around Tokyo" },
      ]}
      banner={{
        title: "Missed the 10th?",
        desc: "The Sunrise Tours JTB bus tour is the museum's own second route for overseas visitors, with entry included. Klook sells it at its own price.",
        label: "View the Ghibli Museum bus tour on Klook →",
      }}
    />
  );
}
