import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { suzukaCircuitParkTicket, nagashimaSpaLandTicket, nabanaNoSatoIlluminationTicket, tobaAquariumTicket } from "../../../lib/klook-links-a35";
import { klookEsim, nagoyaParkStayAreas, type KlookSameDayCard } from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";

// Task jtk-20261208-A35 (day 12, run 28 Nov 2026). Every figure is from Suzuka Circuit's own page, read by node fetch on 28 Nov 2026:
// suzukacircuit.jp/park/fee/ (as of 23 Nov 2026; prices change by date; web tickets 500 yen less than the gate;
// calendar shows advance adult prices of admission 2,000-2,400 and park passport 4,800-5,800 for Nov 2026-Feb 2027;
// base table: park passport web 4,800 / 3,400 / 2,200, gate 5,300 / 3,900 / 2,700 (adult high school+, child
// elementary and junior high, infant 3 to preschool); admission only web 2,000 / 1,000 / 800, gate 2,500 / 1,500 /
// 1,300; birthday passport web 4,500 / 3,100 / 2,000; hours on the calendar mostly 10:00-17:00, 9:30-17:30 on some
// days). No Klook price is printed (Klook answers 403).
//
// C01 (4 Dec 2026): 7.7th, 65 impressions, 0 clicks ("suzuka circuit park", "... opening hours").
// Google's top results for "suzuka circuit park tickets" on 4 Dec were suzukacircuit.jp event
// ticket pages and KKday's park ticket, so the title leads with the park name + "Tickets 2026"
// and adds the hours and winter closures that searchers ask about. Re-read on
// suzukacircuit.jp/park/fee/ on 4 Dec 2026 (calendar shows the advance adult price per day):
// passport web 4,800 / 3,400 / 2,200 and gate 5,300 / 3,900 / 2,700 unchanged, admission web
// 2,000; December–February daily hours 10:00–16:30 on weekdays and 10:00–17:00 on weekends,
// holidays and 28 Dec–5 Jan (9:30–17:00 on 10 Jan); park closed 12–21 Jan and 26–29 Jan 2027;
// no closed day in December or February.
//
// C01 (20 Dec 2026): landed words "suzuka circuit park" and "suzuka circuit park opening hours", so both lead
// the title. Re-read the day calendar on suzukacircuit.jp/park/fee/ by node fetch on 20 Dec: weekdays
// 10:00–16:30 (admission 2,000 / passport 4,800 online), weekends 10:00–17:00 (2,200 / 5,300), 26 Dec – 5 Jan
// 10:00–17:00 every day, 10 Jan 9:30–17:00 (2,400 / 5,800); closed 12–21 and 26–29 Jan 2027; February open
// every day. Second and last title change for this page (first: 4 Dec C01).
const ROUTE = "/guides/attractions/suzuka-circuit-park-tickets";
const CHECKED = checkedLabel("2026-12-20");
const CHECKED_ISO = "2026-12-20";

// Same-day cards under the answer: Nagoya Station hotels (6.5%), Nabana no Sato's illumination ticket and the
// Klook eSIM (20%). No prices.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Hotel",
    label: "Hotels around Nagoya Station",
    why: "Nagoya is the usual base for Suzuka: the park closes at 16:30–17:00 in winter, which leaves the evening in the city.",
    ctaLabel: "Check Nagoya hotels on Klook →",
    url: nagoyaParkStayAreas[0].url,
  },
  {
    kind: "Evening",
    label: nabanaNoSatoIlluminationTicket.title,
    why: "Nabana no Sato's winter illumination is lit after dark, on the same side of Nagoya as Suzuka.",
    ctaLabel: "Check Nabana no Sato →",
    url: nabanaNoSatoIlluminationTicket.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "Online park tickets are for one date and save ¥500 a person, and the calendar shows each day's hours.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];
const OFFICIAL = "https://www.suzukacircuit.jp/park/fee/";
const HOURS = "https://www.suzukacircuit.jp/park/fee/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function SuzukaCircuitParkTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Suzuka Circuit Park 2026: Opening Hours & Tickets"
      title="Suzuka Circuit Park 2026: Opening Hours, Tickets ¥2,000+"
      description="Suzuka Circuit Park opening hours 2026-27: 10:00–16:30 weekdays, 10:00–17:00 weekends; closed 12–21 and 26–29 Jan. Tickets from ¥2,000, passport ¥4,800."
      h1={<>Suzuka Circuit Park 2026: <br />Opening Hours, Tickets ¥2,000+ &amp; Closed Days</>}
      subtitle="What the park passport and admission-only tickets cost at the motor theme park in Mie, when it opens, and which winter days it is shut."
      badges={[`Checked ${CHECKED}`, "Passport from ¥4,800", "Closed 12–21 & 26–29 Jan"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="What else to book for a Suzuka day" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            Suzuka Circuit Park opening hours in winter are <strong>10:00–16:30 on weekdays and 10:00–17:00 at
            weekends</strong> (every day 10:00–17:00 from 26 December to 5 January), and the park is <strong>closed 12–21
            January and 26–29 January 2027</strong>. Tickets bought online start at <strong>¥2,000</strong> for admission
            only and <strong>¥4,800 to ¥5,800</strong> for the adult park passport with unlimited rides, depending on the
            date; at the gate each costs ¥500 more. Suzuka Circuit official calendar, Last checked: {CHECKED_ISO}.
          </p>
          <p className={styles.bodyText}>
            On a standard day the online passport is ¥3,400 for children and ¥2,200 for infants (3 to preschool). Online
            tickets are for one date. Klook sells the passport, admission-only and fast-ride tickets.
          </p>
        </>
      }
      main={{ href: suzukaCircuitParkTicket.url, label: "Check the Suzuka Circuit Park ticket on Klook →" }}
      stats={[
        { label: "Passport, adult (online)", value: "from ¥4,800" },
        { label: "Passport, child (online)", value: "from ¥3,400" },
        { label: "Admission only", value: "from ¥2,000" },
        { label: "Gate price", value: "+¥500" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> with children who ride, the passport is the ticket to buy; adults who only watch can
          take the admission-only ticket. Buying online saves ¥500 a person.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is a Suzuka Circuit Park ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The table shows a standard-price day. On busier days the adult online prices rise to ¥2,200–2,400 for admission
              and ¥5,300–5,800 for the passport; the official calendar shows each date.
            </p>
          ),
          table: {
            head: ["Ticket (standard day)", "Adult (high school+)", "Child (6–15)", "Infant (3 to preschool)"],
            rows: [
              ["Answer: park passport, online", "¥4,800", "¥3,400", "¥2,200"],
              ["Park passport, gate", "¥5,300", "¥3,900", "¥2,700"],
              ["Admission only, online", "¥2,000", "¥1,000", "¥800"],
              ["Admission only, gate", "¥2,500", "¥1,500", "¥1,300"],
            ],
            note: (
              <>
                Last checked: 2026-12-20. Official prices:{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>.{" "}
                Online tickets are for a set date. Klook sells its tickets at its own price.
              </>
            ),
          },
        },
        {
          label: "Hours and access",
          title: "What are Suzuka Circuit Park's opening hours?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              10:00–16:30 on winter weekdays and 10:00–17:00 at weekends, on holidays and from 26 December to 5 January;
              closed 12–21 and 26–29 January 2027. The official calendar also shows the price of each day.
            </p>
          ),
          table: {
            head: ["Dates (winter 2026-27)", "Opening hours", "Online adult price (entry / passport)"],
            rows: [
              ["Answer: weekdays, Dec–Feb", "10:00–16:30", "¥2,000 / ¥4,800"],
              ["Weekends and holidays; every day 26 Dec – 5 Jan", "10:00–17:00", "¥2,200 / ¥5,300"],
              ["10 Jan 2027", "9:30–17:00", "¥2,400 / ¥5,800"],
              ["12–21 Jan and 26–29 Jan 2027", "Closed", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-20. Suzuka Circuit day calendar:{" "}
                <a href={HOURS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{HOURS}</a>.
              </>
            ),
          },
          ctas: [{ href: suzukaCircuitParkTicket.url, label: "Book Suzuka Circuit Park on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: more of Mie and Nagoya",
        intro: "Suzuka is between Nagoya and Ise, so it pairs with these.",
        tours: [nagashimaSpaLandTicket, nabanaNoSatoIlluminationTicket, tobaAquariumTicket],
      }}
      links={
        <p className={styles.bodyText}>
          For a trip around it, see the <Link href="/guides/attractions/nagoya-2-day-itinerary" style={linkStyle}>Nagoya 2-day itinerary</Link>. Nearby parks:
          <Link href="/guides/attractions/nagashima-spa-land-tickets" style={linkStyle}>Nagashima Spa Land</Link>, <Link href="/guides/attractions/nabana-no-sato-illumination-tickets" style={linkStyle}>Nabana no Sato</Link>
          and <Link href="/guides/attractions/legoland-japan-tickets" style={linkStyle}>LEGOLAND Japan</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is a Suzuka Circuit Park ticket?",
          a: `The park passport with unlimited rides is ¥4,800 to ¥5,800 online for adults depending on the date, and ¥500 more at the gate. Admission only starts at ¥2,000 online. Checked ${CHECKED}.`,
        },
        {
          q: "What does the park passport include?",
          a: "Park entry and unlimited rides on the attractions. The admission-only ticket does not include rides.",
        },
        {
          q: "Is it cheaper online?",
          a: "Yes. Suzuka Circuit says web tickets are ¥500 cheaper than buying at the gate on the day.",
        },
        {
          q: "What are Suzuka Circuit Park's opening hours?",
          a: `From December to February, 10:00 to 16:30 on weekdays and 10:00 to 17:00 on weekends, holidays and 26 December to 5 January. Check the date on the official calendar. Checked ${CHECKED}.`,
        },
        {
          q: "Is Suzuka Circuit Park open in winter?",
          a: `Yes, every day in December and February, but it is closed 12–21 January and 26–29 January 2027 on the official calendar. Checked ${CHECKED}.`,
        },
      ]}
      related={[
        { href: "/guides/attractions/nagashima-spa-land-tickets", title: "Nagashima Spa Land Tickets" },
        { href: "/guides/attractions/nabana-no-sato-illumination-tickets", title: "Nabana no Sato Illumination" },
        { href: "/guides/attractions/legoland-japan-tickets", title: "LEGOLAND Japan Tickets" },
        { href: "/guides/attractions/nagoya-2-day-itinerary", title: "Nagoya 2-Day Itinerary" },
      ]}
      banner={{
        title: "Rides at the home of Japanese racing",
        desc: "A Suzuka Circuit Park passport for one date.",
        label: "View the Suzuka ticket →",
      }}
    />
  );
}
