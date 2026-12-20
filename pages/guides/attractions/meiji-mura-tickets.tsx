import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  inuyamaMeijiMuraMeitetsuPass,
  klookEsim,
  legolandJapanTicket,
  nagoyaParkStayAreas,
  nagoyaSamuraiInuyamaDayTour,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { meijiMuraTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261202-A35 (day 6, run 28 Nov 2026). meijimura.com answers automated reads
// with 403, so every figure is from the museum's own pages as shown in the search index
// restricted to meijimura.com on 28 Nov 2026: /guide/price/ (admission adult 2,500 yen,
// high school 1,500, junior high and elementary 700; preschoolers free; donation ticket
// 3,000; groups of 20+ 2,200 / 1,200 / 500; annual "resident registration" 7,500 / 4,500 /
// 2,100), /guide/open/ (November 9:30-16:00, December-February 10:00-16:00, entry until 30
// min before closing, weekend and holiday extensions noted on the calendar; closed 14-18
// and 31 December 2026). No Klook price is printed (Klook answers with 403).
// jtk-20261220-C01 (20 Dec 2026): meijimura.com still answers node fetch with 403, so the figures were re-read in
// the search index restricted to meijimura.com on 20 Dec: /guide/price/ (adult 2,500 yen) and /guide/open/
// (December–February 10:00–16:00; closed 14–18 and 31 December 2026). The index also lists a 11 Dec notice on
// the December–February closed days, but its January dates were not consistent between two searches, so only
// the December closures are printed and January is sent to the official calendar. "When is it next open?" and
// "why is it closed" are the questions searchers ask, so the next closed day leads. First title change.
const ROUTE = "/guides/attractions/meiji-mura-tickets";
const CHECKED = checkedLabel("2026-12-20");

// Same-day cards under the answer: the Inuyama Castle + Meiji Mura + Meitetsu day pass set (5%), the Inuyama day
// tour from Nagoya (6.5%), Nagoya Station hotels (6.5%) and the Klook eSIM (20%). No prices.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Pass",
    label: inuyamaMeijiMuraMeitetsuPass.title,
    why: "Meiji Mura and Inuyama Castle on one Meitetsu day pass, the train from Nagoya included.",
    ctaLabel: "Check the Inuyama + Meiji Mura pass →",
    url: inuyamaMeijiMuraMeitetsuPass.url,
  },
  {
    kind: "Day tour",
    label: nagoyaSamuraiInuyamaDayTour.title,
    why: "Inuyama with a guide from Nagoya, if you would rather not plan the buses.",
    ctaLabel: "Check the Inuyama day tour →",
    url: nagoyaSamuraiInuyamaDayTour.url,
  },
  {
    kind: "Hotel",
    label: "Hotels around Nagoya Station",
    why: "Meitetsu trains to Inuyama leave from Nagoya, and with a 16:00 winter closing you are back for dinner.",
    ctaLabel: "Check Nagoya hotels on Klook →",
    url: nagoyaParkStayAreas[0].url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "Meiji Mura can close with no notice in bad weather, so check its site on the morning you go.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];
const OFFICIAL = "https://www.meijimura.com/guide/price/";
const HOURS = "https://www.meijimura.com/guide/open/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function MeijiMuraTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Meiji Mura Tickets 2026"
      title="Meiji Mura Tickets 2026: ¥2,500, Hours & Closed Days"
      description="Meiji Mura tickets 2026: ¥2,500 adults, ¥700 pupils, open 10:00–16:00 Dec–Feb. Closed 14–18 and 31 December 2026; next closed day 31 Dec. Inuyama combo."
      h1={<>Meiji Mura Tickets 2026: <br />¥2,500, Hours &amp; Closed Days</>}
      subtitle="The open-air museum of Meiji-era buildings north of Nagoya: prices by age, winter hours and closed days."
      badges={[`Checked ${CHECKED}`, "¥2,500 adult", "Aichi"]}
      updated={updated}
      underMainCta={<KlookSameDayCards heading="What else to book for Meiji Mura and Inuyama" cards={SAME_DAY_CARDS} />}
      answer={
        <>
          <p className={styles.bodyText}>
            A Meiji Mura ticket is <strong>¥2,500 for adults</strong> (¥1,500 high school, ¥700 junior high and
            elementary, preschool free), and from December to February it is open <strong>10:00–16:00</strong>, entry
            until 15:30. The next closed day is <strong>31 December 2026</strong>; it was also closed 14–18 December.
          </p>
          <p className={styles.bodyText}>
            Meiji Mura can also close early or for the day in bad weather without notice, and its January closed
            days are on the official calendar. Klook sells the
            admission and a set with Inuyama Castle and a Meitetsu day pass. Meiji Mura, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: meijiMuraTicket.url, label: "Check Meiji Mura tickets on Klook →" }}
      stats={[
        { label: "Adult", value: "¥2,500" },
        { label: "High school", value: "¥1,500" },
        { label: "Junior high / elementary", value: "¥700" },
        { label: "Winter hours", value: "10:00–16:00" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> with winter closing at 16:00, arrive by late morning, and check the December closures
          before you go.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is Meiji Mura?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              A ¥3,000 admission with a donation towards the buildings is also sold. Groups of 20 or more pay less.
            </p>
          ),
          table: {
            head: ["Ticket", "Admission", "Group (20+)", "Annual pass"],
            rows: [
              ["Answer: adult", "¥2,500", "¥2,200", "¥7,500"],
              ["High school", "¥1,500", "¥1,200", "¥4,500"],
              ["Junior high and elementary", "¥700", "¥500", "¥2,100"],
              ["Preschool", "Free", "Free", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-20. Meiji Mura prices:{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{OFFICIAL}</a>.
                Klook sells the ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "Hours",
          title: "When is Meiji Mura closed?",
          body: (
            <p className={styles.bodyText}>
              On 31 December 2026 next; it was also closed 14–18 December. December to February it opens 10:00–16:00, with
              last entry 30 minutes before closing, and the official calendar shows the January closed days and any later
              weekend closing times.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>Hours and closed days</a> (last checked
              2026-12-20).
            </p>
          ),
          ctas: [{ href: meijiMuraTicket.url, label: "Book Meiji Mura on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: Inuyama",
        intro: "Inuyama Castle is in the same area. These Klook products cover the castle and the train from Nagoya.",
        tours: [inuyamaMeijiMuraMeitetsuPass, nagoyaSamuraiInuyamaDayTour, legolandJapanTicket],
      }}
      links={
        <p className={styles.bodyText}>
          To plan the rest of the trip, see the{" "}
          <Link href="/guides/attractions/nagoya-2-day-itinerary" style={linkStyle}>Nagoya 2-day itinerary</Link> and{" "}
          <Link href="/guides/attractions/nagoya-castle-tickets" style={linkStyle}>Nagoya Castle tickets</Link>. With
          children,{" "}
          <Link href="/guides/attractions/legoland-japan-tickets" style={linkStyle}>LEGOLAND Japan</Link> and{" "}
          <Link href="/guides/attractions/ghibli-park-tickets" style={linkStyle}>Ghibli Park</Link> are other Aichi
          days.
        </p>
      }
      faq={[
        {
          q: "How much is Meiji Mura?",
          a: `¥2,500 for adults, ¥1,500 for high school students and ¥700 for junior high and elementary pupils; preschoolers are free. Checked ${CHECKED}.`,
        },
        {
          q: "What are Meiji Mura's opening hours?",
          a: "10:00–16:00 from December to February, with entry until 30 minutes before closing. Some weekends and holidays close later.",
        },
        {
          q: "When is Meiji Mura closed?",
          a: "Next on 31 December 2026; it was also closed 14 to 18 December. January closed days are on the official calendar, and it can close without notice in bad weather.",
        },
        {
          q: "Is there a ticket with Inuyama Castle?",
          a: "Yes. Klook sells a set with Inuyama Castle, Meiji Mura and a one-day Meitetsu pass; it is not sold to Japanese passport holders.",
        },
        {
          q: "Can I buy Meiji Mura tickets on Klook?",
          a: "Yes. Klook sells a Meiji Mura admission ticket.",
        },
      ]}
      related={[
        { href: "/guides/attractions/nagoya-2-day-itinerary", title: "Nagoya 2-Day Itinerary" },
        { href: "/guides/attractions/nagoya-castle-tickets", title: "Nagoya Castle Tickets" },
        { href: "/guides/attractions/legoland-japan-tickets", title: "LEGOLAND Japan Tickets" },
        { href: "/guides/attractions/ghibli-park-tickets", title: "Ghibli Park Tickets" },
      ]}
      banner={{
        title: "Meiji-era Japan in one village",
        desc: "Admission to Meiji Mura near Inuyama.",
        label: "View Meiji Mura tickets →",
      }}
    />
  );
}
