import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { shurijoCastleTicket, okinawaWorldTicket, dmmKariyushiAquariumTicket, ryukyuMuraTicket } from "../../../lib/klook-links-a35";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import {
  klookEsim,
  kokusaiStreetHotelsUrl,
  nahaAirportLimousineBus,
  shuriCastlePeaceWalkingTour,
  type KlookSameDayCard,
} from "../../../lib/klook-links";

// Task jtk-20261210-A35 (day 14, run 28 Nov 2026). Every figure is from the park's own pages, read by node fetch on 28 Nov 2026:
// oki-park.jp/shurijo/info/14 (new fees from 23 Nov 2026 with the start of public viewing inside the Seiden: individual
// adult 1,000, high school 760, elementary and junior high 370, under 6 free; groups of 20+ 800 / 610 / 300; one price with
// or without Seiden viewing; old fee 400 until 21 Nov), /shurijo/ticket_guide/ (Seiden viewing needs the dated
// 'admission with Seiden reservation' ticket at no extra charge; sales open at 13:00 on the 1st of the month two months
// ahead, February 2027 from 1 Dec 2026; the 23 Nov slots sold out; visit takes about 90-120 minutes; same-day web sales
// up to 15 minutes before a slot if free; with-Seiden tickets change until the day before, refund until 2 days before;
// without-Seiden tickets change or refund until the day) and /shurijo/info/15/ (paid area December-March 8:30-18:00,
// last entry 17:30; April-November 8:30-19:00, last entry 18:30; park 8:00-18:30 / 8:00-19:30).
// Whether the Klook voucher carries a Seiden slot is not known, so the page says so.
// jtk-20261219-C01 (19 Dec 2026): re-read by node fetch on 19 Dec — info/14 (¥1,000 / ¥760 / ¥370, from 23 Nov), info/15/
// (December–March 8:30–18:00, last entry 17:30) and ticket_guide/ (same-day with-Seiden tickets on the web up to 15 minutes
// before a slot and at the Kofukumon ticket office if slots are left; without-Seiden tickets from one month ahead to the day,
// web or window; busiest 8:30–11:00, quieter 12:00–14:00 and after 17:00; Nov 2026–Jan 2027 on sale, Feb 2027 from 1 Dec
// 13:00). Title leads with the landed words ("shuri castle tickets", "shurijo castle park ticket", "entrance fee"); first
// title change for this page.
const ROUTE = "/guides/attractions/shuri-castle-tickets";
const CHECKED = checkedLabel("2026-12-19");
const OFFICIAL = "https://oki-park.jp/shurijo/info/14";
const HOURS = "https://oki-park.jp/shurijo/info/15/";
const TICKET_GUIDE = "https://oki-park.jp/shurijo/ticket_guide/";

// Same-day cards under the first answer: a 6.5% tour and hotel search, the 5% airport bus and the 20% eSIM. No prices.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Tour",
    label: shuriCastlePeaceWalkingTour.title,
    why: "About 4 hours on foot with a local guide around Shurijo Castle and Tamaudun, both World Heritage sites — the listing says whether the castle admission is included.",
    ctaLabel: "Check the Shuri walking tour →",
    url: shuriCastlePeaceWalkingTour.url,
  },
  {
    kind: "Hotel",
    label: "Hotels on Kokusai Street, Naha",
    why: "Kokusai Street sits on the Yui Rail line that also serves Shuri Station, the nearest station to the castle — an easy base for an 8:30 start.",
    ctaLabel: "Check Kokusai Street hotels →",
    url: kokusaiStreetHotelsUrl,
  },
  {
    kind: "Airport bus",
    label: nahaAirportLimousineBus.title,
    why: "The airport coach to hotel zones from Naha out to the west-coast resorts, with the bus and time chosen at checkout.",
    ctaLabel: "Check the Naha airport bus →",
    url: nahaAirportLimousineBus.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "Official Seiden tickets are QR codes bought on the web and shown at the Hoshinmon gate; same-day slots are sold online until 15 minutes before they start.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ShuriCastleTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Shuri Castle Tickets 2026"
      title="Shuri Castle Tickets 2026: Shurijo Entrance Fee & Seiden"
      description="Shuri Castle tickets: Shurijo Castle Park entrance fee is ¥1,000 for adults from 23 Nov 2026. Seiden entry needs a free dated booking; winter 8:30–18:00."
      h1={<>Shuri Castle Tickets 2026: <br />Shurijo Entrance Fee &amp; Seiden</>}
      subtitle="The Shurijo Castle Park entrance fee since the rebuilt main hall opened, how the timed Seiden reservation works, and the winter hours."
      badges={[`Checked ${CHECKED}`, "Adults ¥1,000", "Seiden open"]}
      updated={updated}
      underMainCta={
        <KlookSameDayCards heading="What else to book for a Shuri Castle day" cards={SAME_DAY_CARDS} />
      }
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>The Shurijo Castle Park entrance fee is ¥1,000 for adults</strong> from 23 November 2026 (¥760 high
            school, ¥370 elementary and junior high, free under 6), the same with or without the Seiden. To see inside the
            rebuilt Seiden (main hall) you need a <strong>dated Seiden reservation</strong>, at no extra charge, released at
            13:00 on the 1st of the month two months ahead. Without it you can still buy entry to the rest of the paid area
            on the day at the Kofukumon ticket office.
          </p>
          <p className={styles.bodyText}>
            From December to March the paid area is open <strong>8:30 a.m. to 6 p.m.</strong> (last entry 5:30 p.m.); same-day
            Seiden slots, if any are left, are sold online up to 15 minutes before they start and at the window. Klook sells a
            paid-area admission; check on Klook whether it includes a Seiden time slot. Shurijo Castle Park, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: shurijoCastleTicket.url, label: "Check the Shuri Castle ticket on Klook →" }}
      stats={[
        { label: "Adult", value: "¥1,000" },
        { label: "High school", value: "¥760" },
        { label: "Elementary / junior high", value: "¥370" },
        { label: "Winter hours", value: "8:30–18:00" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> if seeing the new Seiden inside is the point, book the official timed ticket as soon
          as your month goes on sale; if the walls, gates and views are enough, any paid-area admission will do.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Shuri Castle entrance fee?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The Shurijo Castle Park entrance fee is ¥1,000 for adults, ¥760 for high school students and ¥370 for
              elementary and junior high school students; the castle grounds outside the paid area are free. Until 21 November 2026 adult entry was ¥400; the new prices came with the opening of the Seiden. Group tickets
              (20 or more) are sold only at the window, and showing a Yui Rail one- or two-day pass at the ticket window gets
              the group price. A one-year pass is ¥2,000 for adults.
            </p>
          ),
          table: {
            head: ["Ticket", "Adult", "High school", "Elementary / junior high", "Under 6"],
            rows: [
              ["Individual", "¥1,000", "¥760", "¥370", "Free"],
              ["Group (20 or more)", "¥800", "¥610", "¥300", "Free"],
              ["One-year pass", "¥2,000", "¥1,520", "¥740", "—"],
            ],
            note: (
              <>
                Official prices, checked {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>Official source</a>.{" "}
                Seiden viewing needs the dated ticket with a Seiden reservation, at no extra charge. Klook sells its admission at its own price.
              </>
            ),
          },
        },
        {
          label: "Hours and access",
          title: "Do you need a reservation for Shuri Castle?",
          body: (
            <p className={styles.bodyText}>
              Only to go inside the Seiden: that needs the dated admission with a Seiden reservation, while entry to the rest of
              the paid area can be bought on the day at the Kofukumon ticket office or online from one month ahead. The park
              lists 8:30–11:00 as the busiest time and 12:00–14:00 and after 17:00 as quieter.{" "}
              <a href={TICKET_GUIDE} target="_blank" rel="noopener" style={linkStyle}>Official ticket guide</a>, checked {CHECKED}.
              From December to March the paid area is open 8:30 a.m. to 6 p.m. (last entry 5:30 p.m.); from April to November
              8:30 a.m. to 7 p.m. (last entry 6:30 p.m.). The park around it opens from 8 a.m. Seiden tickets go on sale at 1
              p.m. on the first day of the month two months ahead: February 2027 from 1 December 2026. Allow 90 to 120 minutes
              from the Suimui-kan visitor centre.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>Official calendar</a>.
            </p>
          ),
          ctas: [{ href: shurijoCastleTicket.url, label: "Book Shuri Castle on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same trip: more of southern Okinawa",
        intro: "Shuri is in Naha, so it pairs with these south and central Okinawa tickets.",
        tours: [okinawaWorldTicket, dmmKariyushiAquariumTicket, ryukyuMuraTicket],
      }}
      links={
        <p className={styles.bodyText}>
          For a full plan, see the <Link href="/guides/attractions/okinawa-3-day-itinerary" style={linkStyle}>Okinawa 3-day itinerary</Link>. In the south,
          <Link href="/guides/attractions/okinawa-world-tickets" style={linkStyle}>Okinawa World</Link> has the Gyokusendo cave, and for Ryukyu culture there is
          <Link href="/guides/attractions/ryukyu-mura-tickets" style={linkStyle}>Ryukyu Mura</Link>; see also the <Link href="/guides/attractions/okinawa-day-tours" style={linkStyle}>Okinawa day tours</Link>.
        </p>
      }
      faq={[
        {
          q: "How much is the Shuri Castle entrance fee?",
          a: `From 23 November 2026 the Shurijo Castle Park paid area is ¥1,000 for adults, ¥760 for high school students and ¥370 for elementary and junior high school students; under 6 is free. Checked ${CHECKED}.`,
        },
        {
          q: "Do you need a reservation for Shuri Castle?",
          a: "Only for the inside of the Seiden, which needs the dated admission with a Seiden reservation at no extra charge. Entry to the rest of the paid area can be bought on the day at the Kofukumon ticket office.",
        },
        {
          q: "When do Seiden tickets go on sale?",
          a: "At 13:00 on the first day of the month two months ahead. February 2027 goes on sale on 1 December 2026, March 2027 on 1 January 2027.",
        },
        {
          q: "What are the opening hours in winter?",
          a: "From December to March the paid area is open 8:30 to 18:00 with last entry at 17:30.",
        },
        {
          q: "Can I cancel?",
          a: "Official tickets with a Seiden slot can be changed until the day before and refunded until two days before. Tickets without a slot can be changed or refunded until the day of the visit. Klook tickets follow Klook terms.",
        },
      ]}
      related={[
        { href: "/guides/attractions/okinawa-3-day-itinerary", title: "Okinawa 3-Day Itinerary" },
        { href: "/guides/attractions/okinawa-world-tickets", title: "Okinawa World Tickets" },
        { href: "/guides/attractions/ryukyu-mura-tickets", title: "Ryukyu Mura Tickets" },
        { href: "/guides/attractions/okinawa-day-tours", title: "Okinawa Day Tours" },
      ]}
      banner={{
        title: "The Ryukyu kings’ castle, rebuilt",
        desc: "Admission to the paid area of Shurijo Castle Park.",
        label: "View the Shuri Castle ticket →",
      }}
    />
  );
}
