import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { tokyoJoypolisTicket, skytreeTicket, klookEsim, type KlookSameDayCard } from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { tokyoDomeCityAttractionsTicket, spaLaquaTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261204-A35 (day 8, run 28 Nov 2026). Every figure is from Tokyo Dome City's own site, read by node fetch on 28 Nov 2026:
// tokyo-dome.co.jp/en/at-raku/schedule-price (free entry; One-day passport adult 18+ A 4,900 / B 5,300 / C 5,800
// yen; seniors 60+ and junior / senior high 4,300 / 4,700 / 5,200; elementary 3,600 / 4,000 / 4,500; age 3+
// 2,600 / 3,000 / 3,500; Night Discount Passport adult 3,900-4,800, sold from 17:00 when the park closes at 21:00
// or 22:00; Thunder Dolphin 1,800, Big-O 1,000; November hours 10:00-20:00 on most days) and /en/ticket, which
// links to this Klook activity. No Klook price is printed (Klook answers with 403).
//
// 7 Dec 2026 (task jtk-20261207-C01, CTR pass): same page re-read by node fetch. Prices unchanged. The December
// 2026 calendar (page "Updated on November 28, 2026"): weekdays 11:00-19:00 band A; Sat/Sun 5-6, 12-13, 19-20 Dec
// 10:00-20:00 band B; 24-25 Dec 10:00-21:00 C; 26-30 Dec 10:00-20:00 C; 31 Dec 10:00-19:00 C. Single rides: Thunder
// Dolphin 1,800, Haunted House 1,300, GODZILLA AR 1,300, XR MISSION 1,300, Big-O 1,000, Viking 1,000, BACK DAAAN
// 1,000. Tickets sold at machines and the Attractions Ticket Counter (opposite Gate 21 of Tokyo Dome); some online
// tickets need exchanging there. The official one-day passport price now leads the title.
const ROUTE = "/guides/attractions/tokyo-dome-city-attractions-tickets";
const CHECKED_ISO = "2026-12-22";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = "https://www.tokyo-dome.co.jp/en/at-raku/schedule-price";
const HOURS = "https://www.tokyo-dome.co.jp/en/schedule";

// 22 Dec 2026 (task jtk-20261222-C01, second title change): the landed words are "thunder dolphin tickets" and
// "tokyo dome roller coaster price", so the title names Tokyo Dome City first, then the passport and the Thunder
// Dolphin single-ride price. Re-read /en/at-raku/schedule-price by node fetch on 22 Dec 2026: One-Day Passport
// adult 4,900 / 5,300 / 5,800, Thunder Dolphin 1,800 (page "Updated on November 28, 2026"), unchanged.
const TITLE = "Tokyo Dome City Tickets: Pass ¥4,900, Thunder Dolphin ¥1,800";

// Same-day cards under the answer (no prices): Spa LaQua in the same complex, Tokyo Joypolis and the Klook eSIM.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Spa",
    label: spaLaquaTicket.title,
    why: "Spa LaQua is in the same Tokyo Dome City complex, so the baths follow the rides without another train.",
    ctaLabel: "Check Spa LaQua →",
    url: spaLaquaTicket.url,
  },
  {
    kind: "Indoor park",
    label: tokyoJoypolisTicket.title,
    why: "An indoor ride park in Odaiba for a rainy or cold day, when outdoor rides like the Thunder Dolphin can stop.",
    ctaLabel: "Check Tokyo Joypolis →",
    url: tokyoJoypolisTicket.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "Hours and the day's price band are on the park's online calendar — check it on your phone on the day.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const lastChecked = (
  <>
    Last checked: {CHECKED_ISO} ·{" "}
    <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>
  </>
);

export default function TokyoDomeCityAttractionsTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Tokyo Dome City Tickets"
      title={TITLE}
      description="Tokyo Dome City tickets: free entry, one-day pass ¥4,900–¥5,800 for adults by date, Thunder Dolphin roller coaster ¥1,800 a ride. December hours and FAQ."
      h1={<>Tokyo Dome City Tickets: <br />Pass ¥4,900, Thunder Dolphin ¥1,800</>}
      subtitle="The free-entry amusement park beside Tokyo Dome: one-day and night passports, single-ride prices and December opening hours, from the park's own price calendar."
      badges={[`Checked ${CHECKED}`, "Free entry", "Sold on the day"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>Tokyo Dome City tickets: entry is free, the one-day passport costs ¥4,900, ¥5,300 or ¥5,800 for
            adults (18+) by the date&apos;s price band A, B or C, and the Thunder Dolphin roller coaster is ¥1,800 a
            ride.</strong> In December 2026 weekdays are band A (¥4,900, open 11:00–19:00), weekends band B (¥5,300,
            10:00–20:00) and 24–31 December band C (¥5,800). The Big-O Ferris wheel is ¥1,000, and passports and ride
            tickets are sold on the day at the Attractions Ticket Counter and machines.
          </p>
          <p className={styles.bodyText}>
            Elementary pupils pay ¥3,600–4,500 and seniors (60+) and junior / senior high students ¥4,300–5,200. The
            park is next to Korakuen, Kasuga and JR Suidobashi stations. Klook sells a ride ticket, linked from the
            official site. Tokyo Dome City price calendar, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: tokyoDomeCityAttractionsTicket.url, label: "Check ride tickets on Klook →" }}
      underMainCta={<KlookSameDayCards heading="What else to book for a Tokyo Dome City day" cards={SAME_DAY_CARDS} />}
      stats={[
        { label: "Entry", value: "Free" },
        { label: "One-day passport (adult)", value: "¥4,900–5,800" },
        { label: "Thunder Dolphin", value: "¥1,800" },
        { label: "Hours (Dec weekdays)", value: "11:00–19:00" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> four or more of the bigger rides (¥1,000–1,800 each) cost more than the
          passport, so buy the passport for a day of rides and pay per ride for two or three.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Tokyo Dome City one-day passport?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥4,900 for an adult on a band-A date, ¥5,300 on band B and ¥5,800 on band C. Each date&apos;s band is on
              the park&apos;s price calendar; in December 2026 that means weekdays A, weekends B and 24–31 December C.
            </p>
          ),
          table: {
            head: ["One-day passport", "A", "B", "C"],
            rows: [
              ["Answer: adult (18+)", "¥4,900", "¥5,300", "¥5,800"],
              ["December 2026 dates", "Weekdays to 23 Dec", "Sat & Sun 5–20 Dec", "24–31 Dec"],
              ["Senior (60+) / junior & senior high", "¥4,300", "¥4,700", "¥5,200"],
              ["Elementary", "¥3,600", "¥4,000", "¥4,500"],
              ["Preschool (3+)", "¥2,600", "¥3,000", "¥3,500"],
              ["Night Discount Passport, adult", "¥3,900", "¥4,300", "¥4,800"],
            ],
            note: (
              <>
                {lastChecked}. The night passport is sold from 17:00 only on days the park closes at 21:00 or 22:00 —
                in December 2026, 24 and 25 December. Passports are valid on the day of issue.
              </>
            ),
          },
        },
        {
          label: "Single rides",
          title: "How much is the Thunder Dolphin?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥1,800 per ride on the Thunder Dolphin roller coaster, or included in the ¥4,900–5,800 one-day passport.
              The passport pays off from about four rides: the Thunder Dolphin, the Haunted House and GODZILLA AR
              together come to ¥4,400, still under the ¥4,900 band-A passport.
            </p>
          ),
          table: {
            head: ["Ride", "Single-ride price"],
            rows: [
              ["Answer: 4+ big rides → passport", "Passport ¥4,900–5,800"],
              ["Thunder Dolphin (roller coaster)", "¥1,800"],
              ["The Haunted House", "¥1,300"],
              ["GODZILLA AR Godzilla vs. Tokyo Dome", "¥1,300"],
              ["XR MISSION", "¥1,300"],
              ["Big-O (Ferris wheel)", "¥1,000"],
              ["Viking", "¥1,000"],
              ["BACK DAAAN", "¥1,000"],
            ],
            note: <>{lastChecked}. Single-ride tickets are sold at ticket machines and the Attractions Ticket Counter.</>,
          },
          ctas: [{ href: tokyoDomeCityAttractionsTicket.url, label: "Compare the Klook ride ticket →" }],
        },
        {
          label: "Hours",
          title: "What are the opening hours in December?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              11:00–19:00 on December 2026 weekdays and 10:00–20:00 at weekends, with the latest closing (21:00) on 24
              and 25 December. Hours change with the weather and events, so check the day on the{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>official calendar</a>.
            </p>
          ),
          table: {
            head: ["December 2026", "Hours", "Price band"],
            rows: [
              ["Answer: most days (weekdays)", "11:00–19:00", "A"],
              ["Sat & Sun 5–6, 12–13, 19–20 Dec", "10:00–20:00", "B"],
              ["24–25 Dec", "10:00–21:00", "C"],
              ["26–30 Dec", "10:00–20:00", "C"],
              ["31 Dec", "10:00–19:00", "C"],
            ],
            note: <>{lastChecked} (calendar updated by the park on 28 November 2026).</>,
          },
        },
        {
          label: "Buying",
          title: "Do you need to buy Tokyo Dome City tickets in advance?",
          body: (
            <p className={styles.bodyText}>
              No — entry is free, and passports and single-ride tickets are sold on the day at the Attractions Ticket
              Counter, opposite Gate 21 of Tokyo Dome, and at the machines in front of it. Some tickets bought online
              have to be exchanged at that counter first. Tokyo Dome City is reached from Korakuen Station (Tokyo
              Metro), Kasuga Station (Toei Subway) and JR Suidobashi Station. Checked {CHECKED}.
            </p>
          ),
          ctas: [{ href: tokyoDomeCityAttractionsTicket.url, label: "Book rides on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: Tokyo Dome City and beyond",
        intro: "Spa LaQua is in the same complex, and Odaiba and Oshiage are a short train ride away.",
        tours: [spaLaquaTicket, tokyoJoypolisTicket, skytreeTicket],
      }}
      links={
        <p className={styles.bodyText}>
          For a family day, see the <Link href="/guides/attractions/tokyo-itinerary-with-kids" style={linkStyle}>Tokyo itinerary with kids</Link>,
          <Link href="/guides/attractions/things-to-do-tokyo" style={linkStyle}>things to do in Tokyo</Link>,
          <Link href="/guides/attractions/spa-laqua-tokyo-tickets" style={linkStyle}>Spa LaQua tickets</Link>,
          <Link href="/guides/attractions/tokyo-joypolis-tickets" style={linkStyle}>Tokyo Joypolis tickets</Link> and
          <Link href="/guides/attractions/yomiuriland-tickets" style={linkStyle}>Yomiuriland tickets</Link>. The winter light-up
          across the site is in <Link href="/guides/attractions/tokyo-illumination-tours" style={linkStyle}>Tokyo illuminations</Link>.
        </p>
      }
      faq={[
        {
          q: "How much are Tokyo Dome City Attractions tickets?",
          a: `Entry is free. The one-day passport is ¥4,900, ¥5,300 or ¥5,800 for adults by the date's price band (¥3,600–4,500 for elementary pupils), and single rides are paid one by one — ¥1,800 on the Thunder Dolphin, ¥1,000 on the Big-O. Checked ${CHECKED} on tokyo-dome.co.jp.`,
        },
        {
          q: "Is Tokyo Dome City Attractions free to enter?",
          a: "Yes. There is no gate fee; you pay per ride or buy a one-day or night passport.",
        },
        {
          q: "How much is the Thunder Dolphin?",
          a: `¥1,800 per ride on the Thunder Dolphin roller coaster. The one-day passport (¥4,900–5,800 for adults by date) includes it. Checked ${CHECKED} on tokyo-dome.co.jp.`,
        },
        {
          q: "What are Tokyo Dome City Attractions' opening hours in December?",
          a: "In December 2026, 11:00–19:00 on weekdays and 10:00–20:00 at weekends; 10:00–21:00 on 24–25 December, 10:00–20:00 on 26–30 December and 10:00–19:00 on 31 December.",
        },
        {
          q: "Can you buy Tokyo Dome City tickets on the day?",
          a: "Yes. Passports and ride tickets are sold on the day at the Attractions Ticket Counter opposite Gate 21 of Tokyo Dome and at ticket machines.",
        },
      ]}
      related={[
        { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "Tokyo Itinerary with Kids" },
        { href: "/guides/attractions/spa-laqua-tokyo-tickets", title: "Spa LaQua Tokyo" },
        { href: "/guides/attractions/tokyo-joypolis-tickets", title: "Tokyo Joypolis Tickets" },
        { href: "/guides/attractions/yomiuriland-tickets", title: "Yomiuriland Tickets" },
      ]}
      banner={{
        title: "Rides beside Tokyo Dome",
        desc: "Ride tickets for Tokyo Dome City Attractions.",
        label: "View ride tickets →",
      }}
    />
  );
}
