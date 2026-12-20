import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  arimaTaikoNoYuSpa,
  klookEsim,
  kobeBeefHarbourKitanoDayTour,
  kobeNadaSakeHalfDayTour,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { kobeAnimalKingdomTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261130-A35 (day 4, run 28 Nov 2026). Every figure is from Kobe Animal
// Kingdom's own pages, read by node fetch on 28 Nov 2026: kobe-oukoku.com/information/fees
// (adult = junior high and up 2,400 yen, senior 65+ 1,900, elementary 1,200, ages 4-5 500,
// tax included; annual "Kingdom Pass" 8,500 / 6,700 / 4,000 / 1,700; advance web tickets,
// convenience-store tickets and Port Liner set tickets) and /information/calendar
// (November 2026: 10:00-17:00, closed on Thursdays 5, 12, 19 and 26 Nov). Address
// 7-1-9 Minatojima-minamimachi, Chuo-ku, Kobe. No Klook price is printed (403).
// jtk-20261220-C01 (20 Dec 2026): the landed words are "kobe animal kingdom opening hours", so they lead the
// title. Re-read by node fetch on 20 Dec: /information/fees (2,400 / 65+ 1,900 / elementary 1,200 / ages 4–5
// 500, unchanged) and /information/calendar (December 2026: 10:00–17:00 every open day, weekdays and weekends
// alike; closed Thursdays 3, 10 and 17 Dec; open on Thursdays 24 and 31 Dec and every day 18–31 Dec). The
// calendar page only rendered December, so later months are sent to the calendar. First title change.
const ROUTE = "/guides/attractions/kobe-animal-kingdom-tickets";
const CHECKED = checkedLabel("2026-12-20");

// Same-day cards under the answer: the Kobe day tour with Kobe beef and the Nada sake walk (6.5%), Arima's Taiko
// no Yu (5%) and the Klook eSIM (20%). No prices.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Day tour",
    label: kobeBeefHarbourKitanoDayTour.title,
    why: "The rest of Kobe in one booking, with the Kobe beef meal already in it.",
    ctaLabel: "Check the Kobe day tour →",
    url: kobeBeefHarbourKitanoDayTour.url,
  },
  {
    kind: "Half day",
    label: kobeNadaSakeHalfDayTour.title,
    why: "The park closes at 17:00, so a morning visit leaves the afternoon for the sake breweries.",
    ctaLabel: "Check the sake walk →",
    url: kobeNadaSakeHalfDayTour.url,
  },
  {
    kind: "Onsen",
    label: arimaTaikoNoYuSpa.title,
    why: "Arima Onsen is the evening option above Kobe after an indoor-and-outdoor animal park day.",
    ctaLabel: "Check the Arima spa →",
    url: arimaTaikoNoYuSpa.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "The opening calendar changes by month — check it on your phone before the Port Liner.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];
const OFFICIAL = "https://www.kobe-oukoku.com/information/fees";
const CALENDAR = "https://www.kobe-oukoku.com/information/calendar";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KobeAnimalKingdomTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Kobe Animal Kingdom Opening Hours & Tickets 2026"
      title="Kobe Animal Kingdom Opening Hours & Tickets 2026: ¥2,400"
      description="Kobe Animal Kingdom opening hours: 10:00–17:00 on weekdays and weekends in December 2026, closed some Thursdays. Tickets ¥2,400 adults, ¥1,200 pupils."
      h1={<>Kobe Animal Kingdom Opening Hours &amp; Tickets 2026: <br />¥2,400, Closed Days</>}
      subtitle="The animal and flower park on Port Island, Kobe: admission by age, the opening calendar and how to book."
      badges={[`Checked ${CHECKED}`, "¥2,400 adult", "Kobe"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="What else to book for a Kobe day" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            Kobe Animal Kingdom opening hours are <strong>10:00–17:00</strong> on weekdays and weekends alike in
            December 2026, and admission is <strong>¥2,400 for adults</strong> (junior high school and up), ¥1,200 for
            elementary school pupils and ¥500 for children aged 4 and 5. It closed on Thursdays 3, 10 and 17
            December, but is <strong>open every day from 18 to 31 December</strong>, Thursdays included.
          </p>
          <p className={styles.bodyText}>
            Seniors 65 and over pay ¥1,900. The park is on Port Island in Chuo-ku, Kobe, on the Port Liner from
            Sannomiya; hours and closed days for later months are on the{" "}
            <a href={CALENDAR} target="_blank" rel="noopener" style={linkStyle}>operating calendar</a>. Klook sells
            the admission ticket. Kobe Animal Kingdom, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: kobeAnimalKingdomTicket.url, label: "Check Kobe Animal Kingdom tickets on Klook →" }}
      stats={[
        { label: "Adult (junior high+)", value: "¥2,400" },
        { label: "Elementary / age 4–5", value: "¥1,200 / ¥500" },
        { label: "December hours", value: "10:00–17:00" },
        { label: "Closed in December", value: "Thu 3, 10, 17" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> an easy half day from Kobe or Osaka. Check the calendar first — the park
          closes on some Thursdays.
        </>
      }
      sections={[
        {
          label: "Hours",
          title: "What are Kobe Animal Kingdom's opening hours?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              10:00–17:00 every open day in December 2026, with no separate weekend hours; the closed days are Thursdays
              early in the month.
            </p>
          ),
          table: {
            head: ["December 2026", "Opening hours"],
            rows: [
              ["Answer: weekdays and weekends", "10:00–17:00"],
              ["Thursday 3, 10 and 17 Dec", "Closed"],
              ["18–31 Dec, including Thursdays 24 and 31", "10:00–17:00"],
            ],
            note: (
              <>
                Last checked: 2026-12-20. Kobe Animal Kingdom operating calendar:{" "}
                <a href={CALENDAR} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{CALENDAR}</a>.
              </>
            ),
          },
        },
        {
          label: "Price",
          title: "How much is Kobe Animal Kingdom?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Seniors show official proof of age at the gate. Groups of 15 or more get a group rate if they book at
              least 3 days ahead.
            </p>
          ),
          table: {
            head: ["Ticket", "Admission", "Annual pass"],
            rows: [
              ["Answer: adult (junior high school and up)", "¥2,400", "¥8,500"],
              ["Senior (65 and over)", "¥1,900", "¥6,700"],
              ["Elementary school", "¥1,200", "¥4,000"],
              ["Child (age 4 and 5)", "¥500", "¥1,700"],
            ],
            note: (
              <>
                Last checked: 2026-12-20. Kobe Animal Kingdom prices, tax included:{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>.
                Klook sells the ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Getting there",
          title: "How do you get to Kobe Animal Kingdom?",
          body: (
            <p className={styles.bodyText}>
              The park is on Port Island (7-1-9 Minatojima-minamimachi), on the Port Liner from Sannomiya. Parking is
              limited, and the park itself recommends the train. It also sells set tickets that bundle admission with
              the Port Liner (and with the Hanshin line).
            </p>
          ),
          ctas: [{ href: kobeAnimalKingdomTicket.url, label: "Book Kobe Animal Kingdom on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: Kobe",
        intro: "Port Island is minutes from central Kobe. These cover the rest of the day.",
        tours: [kobeBeefHarbourKitanoDayTour, kobeNadaSakeHalfDayTour, arimaTaikoNoYuSpa],
      }}
      links={
        <p className={styles.bodyText}>
          To build the day, see the{" "}
          <Link href="/guides/attractions/kobe-day-trip-from-osaka" style={linkStyle}>Kobe day trip from Osaka</Link>{" "}
          and, for dinner, the{" "}
          <Link href="/guides/attractions/kobe-beef-dinner" style={linkStyle}>Kobe beef dinner guide</Link>. For an onsen
          afternoon, see the{" "}
          <Link href="/guides/attractions/arima-onsen-day-trip" style={linkStyle}>Arima Onsen day trip</Link>, and for
          the wider trip, the{" "}
          <Link href="/guides/attractions/osaka-3-day-itinerary" style={linkStyle}>Osaka 3-day itinerary</Link>.
          {" "}Another Kobe ticket: the <Link href="/guides/attractions/kobe-nunobiki-herb-gardens-ropeway" style={{ color: "var(--red)", fontWeight: 600 }}>Nunobiki Herb Gardens & Ropeway</Link> above Shin-Kobe (¥2,500 round trip for adults).
          {" "}For orcas, <Link href="/guides/attractions/kobe-suma-seaworld-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kobe Suma Sea World</Link> costs ¥2,900–3,700 for adults by season and ¥1,700–1,800 for children.
          {" "}For a drive-through safari, <Link href="/guides/attractions/himeji-central-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Himeji Central Park</Link> near Himeji is ¥4,200–4,600 for adults, ¥7,000–7,400 with unlimited rides.
        </p>
      }
      faq={[
        {
          q: "How much is Kobe Animal Kingdom?",
          a: `¥2,400 for adults (junior high school and up), ¥1,900 for seniors 65+, ¥1,200 for elementary pupils and ¥500 for children aged 4–5. Kobe Animal Kingdom, checked ${CHECKED}.`,
        },
        {
          q: "What are Kobe Animal Kingdom's opening hours?",
          a: "10:00–17:00 in December 2026, the same on weekdays and weekends. Check the operating calendar for other months.",
        },
        {
          q: "Is Kobe Animal Kingdom closed on Thursdays?",
          a: "On some: in December 2026 it closed on Thursday 3, 10 and 17 December and opens on 24 and 31 December. Check the calendar for the month you are visiting.",
        },
        {
          q: "Is there an annual pass?",
          a: "Yes, the Kingdom Pass: ¥8,500 for adults, ¥6,700 for seniors, ¥4,000 for elementary pupils and ¥1,700 for ages 4–5, sold online only.",
        },
        {
          q: "Can I buy Kobe Animal Kingdom tickets on Klook?",
          a: "Yes. Klook sells a Kobe Animal Kingdom admission ticket; the park also sells web tickets and set tickets with the Port Liner.",
        },
      ]}
      related={[
        { href: "/guides/attractions/kobe-day-trip-from-osaka", title: "Kobe Day Trip from Osaka" },
        { href: "/guides/attractions/kobe-beef-dinner", title: "Kobe Beef Dinner" },
        { href: "/guides/attractions/arima-onsen-day-trip", title: "Arima Onsen Day Trip" },
        { href: "/guides/attractions/osaka-3-day-itinerary", title: "Osaka 3-Day Itinerary" },
      ]}
      banner={{
        title: "A half day on Port Island",
        desc: "Admission to Kobe Animal Kingdom.",
        label: "View Kobe Animal Kingdom tickets →",
      }}
    />
  );
}
