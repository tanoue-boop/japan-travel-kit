import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  ikebukuroHotels,
  klookEsim,
  kusatsuDayBusTourTokyo,
  seibuKawagoePass,
  tokyoSubwayTicket,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { sunshineAquariumTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261130-A35 (day 4, run 28 Nov 2026). Every figure is from Sunshine City's
// own aquarium pages, read by node fetch on 28 Nov 2026: sunshinecity.jp/aquarium/ticket/
// (adult = high school and up 2,600-3,200 yen depending on the date, child = elementary
// and junior high 1,300, infant age 4+ 800; date price calendar; last entry 30 minutes
// before closing; entry may be limited on weekends, holidays and B/C/D days, so a dated
// time slot is recommended; advance tickets at FamilyMart still need a web numbered
// ticket) and sunshinecity.jp/aquarium/ (closed 14 Jan 2027). The daily hours are loaded
// by script and were not readable, so no hours are printed. No Klook price is printed.
// jtk-20261220-C01 (20 Dec 2026): prices re-read on sunshinecity.jp/aquarium/ticket/ and /en/aquarium/ticket/
// (adult 2,600–3,200 by date, child 1,300, age 4+ 800). The daily hours come from the JSON the ticket page
// loads (sunshinecity.jp/aquarium/json/openinghours/schedule.json + pattern.json), read by node fetch:
// 1 Nov 2026 – 31 Mar 2027 weekdays 10:00–18:00 and weekends/holidays 9:30–18:00; 24–25 Dec 10:00–20:00;
// 28 Dec – 1 Jan 9:30–18:00; closed 14 Jan 2027; last entry 30 min before closing. Title leads with the
// landed words ("sunshine aquarium ... ticket price", "ikebukuro sunshine aquarium ticket"); "Ikebukuro" is
// in it because the English words also match SEA LIFE Sunshine Coast. First title change for this page.
const ROUTE = "/guides/attractions/sunshine-aquarium-tickets";
const CHECKED = checkedLabel("2026-12-20");
const OFFICIAL = "https://sunshinecity.jp/aquarium/ticket/";
const OFFICIAL_EN = "https://sunshinecity.jp/en/aquarium/ticket/";

// Same-day cards under the answer: Ikebukuro hotels and the Kusatsu bus day from Ikebukuro (6.5%), the
// Tokyo Subway Ticket (5%) and the Klook eSIM (20%). No prices.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Hotel",
    label: ikebukuroHotels.title,
    why: "Sunshine City is a walk from Ikebukuro Station, so a hotel there makes a 9:30 weekend opening easy.",
    ctaLabel: "Check Ikebukuro hotels on Klook →",
    url: ikebukuroHotels.url,
  },
  {
    kind: "Subway pass",
    label: tokyoSubwayTicket.title,
    why: "Unlimited Tokyo Metro and Toei rides for 24, 48 or 72 hours, for the rest of the city after the aquarium.",
    ctaLabel: "Check the subway ticket →",
    url: tokyoSubwayTicket.url,
  },
  {
    kind: "Day tour",
    label: kusatsuDayBusTourTokyo.title,
    why: "A bus day out of Ikebukuro for another day of the trip, with the bath ticket included.",
    ctaLabel: "Check the Kusatsu bus day →",
    url: kusatsuDayBusTourTokyo.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "Weekend and busy-day entry may be limited, and the dated time-slot ticket is bought and shown on your phone.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function SunshineAquariumTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Sunshine Aquarium Ikebukuro Ticket Price 2026"
      title="Sunshine Aquarium Ikebukuro Ticket Price 2026: ¥2,600–¥3,200"
      description="Sunshine Aquarium Ikebukuro ticket price 2026: ¥2,600–¥3,200 adults by date, ¥1,300 children, ¥800 ages 4+. Winter hours 10:00–18:00, weekends from 9:30."
      h1={<>Sunshine Aquarium Ikebukuro Ticket Price 2026: <br />¥2,600–¥3,200, Hours &amp; Booking</>}
      subtitle="The aquarium in Sunshine City, Ikebukuro, Tokyo (not SEA LIFE Sunshine Coast): date-based prices, opening hours, busy days and the timed-entry booking."
      badges={[`Checked ${CHECKED}`, "From ¥2,600", "Tokyo"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="What else to book for an Ikebukuro day" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            The Sunshine Aquarium ticket price in Ikebukuro, Tokyo is <strong>¥2,600–¥3,200 for adults</strong> (high
            school age and up) depending on the date, ¥1,300 for elementary and junior high school pupils and ¥800 for
            children aged 4 and up. From November to March it opens <strong>10:00–18:00 on weekdays and 9:30–18:00 at
            weekends and on holidays</strong>, with last entry 30 minutes before closing.
          </p>
          <p className={styles.bodyText}>
            Over the holidays it stays open to 20:00 on 24–25 December and runs 9:30–18:00 from 28 December to 1
            January; it is closed on 14 January 2027. On weekends, holidays and other busy days entry may be limited,
            so the aquarium recommends booking a date and time on the{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>official page</a>. Klook sells the
            ticket. Sunshine Aquarium, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: sunshineAquariumTicket.url, label: "Check Sunshine Aquarium tickets on Klook →" }}
      stats={[
        { label: "Adult (high school+)", value: "¥2,600–¥3,200" },
        { label: "Elementary / junior high", value: "¥1,300" },
        { label: "Child (age 4+)", value: "¥800" },
        { label: "Winter hours", value: "10:00–18:00 (weekends 9:30)" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> check the price calendar for your date before you buy, and on weekends and
          holidays book a time slot rather than queueing.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is Sunshine Aquarium?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The adult price depends on the date (A to D days on the aquarium&apos;s price calendar); the child and
              infant prices do not change.
            </p>
          ),
          table: {
            head: ["Ticket", "Price"],
            rows: [
              ["Answer: adult (high school age and up)", "¥2,600–¥3,200 by date"],
              ["Child (elementary and junior high school)", "¥1,300"],
              ["Infant (age 4 and up)", "¥800"],
            ],
            note: (
              <>
                Last checked: 2026-12-20. Sunshine Aquarium prices:{" "}
                <a href={OFFICIAL_EN} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL_EN}</a>{" "}
                (with the price calendar). Klook sells the ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Hours",
          title: "What are Sunshine Aquarium's opening hours?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              10:00–18:00 on weekdays and 9:30–18:00 at weekends and on holidays through the winter, with last entry 30
              minutes before closing.
            </p>
          ),
          table: {
            head: ["Dates", "Opening hours", "Last entry"],
            rows: [
              ["Answer: Nov 2026 – Mar 2027, weekdays", "10:00–18:00", "17:30"],
              ["Nov 2026 – Mar 2027, weekends and holidays", "9:30–18:00", "17:30"],
              ["24–25 Dec 2026", "10:00–20:00", "19:30"],
              ["28 Dec 2026 – 1 Jan 2027", "9:30–18:00", "17:30"],
              ["14 Jan 2027", "Closed", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-20. Sunshine Aquarium opening-hours calendar:{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>. Hours can change; check your date.
              </>
            ),
          },
        },
        {
          label: "Booking",
          title: "Do you need to book Sunshine Aquarium in advance?",
          body: (
            <p className={styles.bodyText}>
              Not always, but on weekends, holidays and the busier B, C and D price days the aquarium may limit
              entry, and it recommends a dated, timed booking. Advance tickets bought at FamilyMart convenience
              stores still need a free web numbered ticket for entry.
            </p>
          ),
          ctas: [{ href: sunshineAquariumTicket.url, label: "Book Sunshine Aquarium on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: from Ikebukuro",
        intro: "Ikebukuro is the starting point for Seibu trains to Kawagoe and for some bus tours out of Tokyo.",
        tours: [seibuKawagoePass, kusatsuDayBusTourTokyo],
      }}
      links={
        <p className={styles.bodyText}>
          From Ikebukuro, see the{" "}
          <Link href="/guides/attractions/kawagoe-day-trip" style={linkStyle}>Kawagoe day trip guide</Link>. With
          children, the{" "}
          <Link href="/guides/attractions/tokyo-itinerary-with-kids" style={linkStyle}>Tokyo itinerary with kids</Link>{" "}
          has more ideas, and{" "}
          <Link href="/guides/attractions/where-to-stay-in-tokyo" style={linkStyle}>where to stay in Tokyo</Link> covers
          Ikebukuro as a base. The other big aquarium in the city is{" "}
          <Link href="/guides/attractions/sumida-aquarium-tickets" style={linkStyle}>Sumida Aquarium at the Skytree</Link>.
          {" "}Another aquarium inside the city: <Link href="/guides/attractions/maxell-aqua-park-shinagawa-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Maxell Aqua Park Shinagawa</Link>, 2 minutes from Shinagawa Station (¥2,800 for adults).
          {" "}Another Tokyo aquarium: <Link href="/guides/attractions/shinagawa-aquarium-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Shinagawa Aquarium</Link> in Katsushima (¥1,350 for adults, entry until 16:30).
        </p>
      }
      faq={[
        {
          q: "How much is a Sunshine Aquarium ticket in Ikebukuro?",
          a: `¥2,600–¥3,200 for adults depending on the date, ¥1,300 for elementary and junior high pupils and ¥800 for children aged 4 and up. Sunshine Aquarium, checked ${CHECKED}.`,
        },
        {
          q: "Do I need to book Sunshine Aquarium?",
          a: "On weekends, holidays and busy days entry may be limited, and the aquarium recommends booking a date and time in advance.",
        },
        {
          q: "What are Sunshine Aquarium's opening hours?",
          a: "From November 2026 to March 2027, 10:00–18:00 on weekdays and 9:30–18:00 at weekends and on holidays, last entry 30 minutes before closing; 10:00–20:00 on 24–25 December; closed 14 January 2027.",
        },
        {
          q: "Can I buy Sunshine Aquarium tickets on Klook?",
          a: "Yes. Klook sells a Sunshine Aquarium ticket; the aquarium also sells its own tickets online.",
        },
      ]}
      related={[
        { href: "/guides/attractions/sumida-aquarium-tickets", title: "Sumida Aquarium Tickets" },
        { href: "/guides/attractions/kawagoe-day-trip", title: "Kawagoe Day Trip" },
        { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "Tokyo Itinerary with Kids" },
        { href: "/guides/attractions/where-to-stay-in-tokyo", title: "Where to Stay in Tokyo" },
      ]}
      banner={{
        title: "An aquarium in Ikebukuro",
        desc: "Admission to Sunshine Aquarium in Sunshine City.",
        label: "View Sunshine Aquarium tickets →",
      }}
    />
  );
}
