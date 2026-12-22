import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  shinsekaiNightFoodTour,
  akibaKartShinsekaiGoKart,
  osakaWalkingFoodTour,
  klookEsim,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { spaWorldTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261203-A35 (day 7, run 28 Nov 2026). Every figure is from Spa World's own
// pages, read by node fetch on 28 Nov 2026: spaworld.co.jp/info/ryokin/ (Japanese price
// page: onsen only 1,500 yen junior high and up / 1,000 elementary and younger, every day;
// with pool 2,000 / 1,200 weekdays, 2,700 / 1,700 weekends and holidays; 0:00-5:00 entry,
// exit or stay adds a 1,300 yen late-night charge plus 150 yen bathing tax; stone saunas
// 800 yen weekdays / 1,000 yen weekends extra), /english/info/ryokin/ (tattoos not
// admitted; children of elementary age and younger must be with a guardian),
// /info/eigyo/ (baths 10:00 to 8:45 next morning; pool from 1 October weekdays
// 10:00-19:00, weekends and holidays 10:00-22:00) and /about/access.html (Dobutsuen-mae
// exit 5, JR Shin-Imamiya east exit). No Klook price is printed (Klook answers with 403).
//
// 7 Dec 2026 (task-jtk-20261207-C01): /info/ryokin/, /info/eigyo/ and /english/info/ryokin/ re-read by node
// fetch. Prices unchanged; new: the pool area is fully closed for maintenance 30 Nov–13 Dec 2026, the
// with-pool ticket is ¥2,700 / ¥1,700 every day 25 Dec–3 Jan, pool 10:00–22:00 every day 25 Dec–11 Jan,
// the late-night window is 24:00–5:00 and the ¥150 bathing tax applies to junior high and up only, and
// tickets bought in advance can be settled in the app at exit (no queue at the exit machines).
const ROUTE = "/guides/attractions/spa-world-osaka-tickets";
// 22 Dec 2026 (task jtk-20261222-C01, second title change): /info/ryokin/ and /info/eigyo/ re-read by node fetch.
// Onsen only 1,500 / 1,000 every day; with pool 2,000 / 1,200 weekdays, 2,700 / 1,700 weekends and holidays and
// 2,700 / 1,700 every day 25 Dec–3 Jan; baths 10:00 to 8:45 next morning. The pool maintenance closure
// (30 Nov–13 Dec) has ended. "spa world osaka price" is the landed query, so it leads the title.
const CHECKED = checkedLabel("2026-12-22");
const CHECKED_ISO = "2026-12-22";

// Same-day cards under the answer (no prices): Shinsekai food tour, Shinsekai kart and the Klook eSIM.
const SAME_DAY_CARDS: KlookSameDayCard[] = [
  {
    kind: "Food tour",
    label: shinsekaiNightFoodTour.title,
    why: "Spa World is at the edge of Shinsekai, so the evening food walk starts a few minutes from the baths.",
    ctaLabel: "Check the Shinsekai food tour →",
    url: shinsekaiNightFoodTour.url,
  },
  {
    kind: "Go-kart",
    label: akibaKartShinsekaiGoKart.title,
    why: "The Shinsekai shop starts at the Tsutenkaku end of the city, by Spa World; a driving permit is needed.",
    ctaLabel: "Check the Shinsekai kart →",
    url: akibaKartShinsekaiGoKart.url,
  },
  {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    why: "The pool hours change by date — check Spa World's calendar on your phone before you go.",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];
const OFFICIAL = "https://www.spaworld.co.jp/info/ryokin/";
const HOURS = "https://www.spaworld.co.jp/info/eigyo/";
// C01 (7 Dec 2026): "spa world osaka tickets" + the official price and hours lead; the Google top 3 are
// Headout / Klook listings titled "Spa World Osaka Tickets" / "Admission Ticket".
const TITLE = "Spa World Osaka Price 2026: ¥1,500 Onsen, ¥2,000–¥2,700 Pool";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function SpaWorldOsakaTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Spa World Osaka Price"
      title={TITLE}
      description="Spa World Osaka price 2026: ¥1,500 onsen day pass any day; with the pool ¥2,000 weekdays, ¥2,700 weekends. Baths 10:00 to 8:45 next day; no tattoos."
      h1={TITLE}
      subtitle="The 24-hour onsen and pool complex by Shinsekai: what each ticket covers, the late-night charge, opening hours and the tattoo ban."
      badges={[`Checked ${CHECKED}`, "From ¥1,500", "Shinsekai, Osaka"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>The Spa World Osaka price is ¥1,500 for the onsen only</strong> (junior high school and up;
            ¥1,000 for elementary age and younger) on any day, and the baths are open{" "}
            <strong>10:00 until 8:45 the next morning</strong>. With the pool it is ¥2,000 on weekdays and ¥2,700 on
            weekends and holidays, and ¥2,700 every day from 25 December to 3 January. You can buy the ticket at the
            counter on the day, and entering, leaving or staying between 24:00 and 5:00 adds ¥1,300 plus ¥150
            bathing tax.
          </p>
          <p className={styles.bodyText}>
            Towels and loungewear are included. People with tattoos, including tattoo stickers, are not admitted.
            Spa World says tickets bought in advance can be settled in its app when you leave, skipping the queue at
            the exit machines. Spa World, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: spaWorldTicket.url, label: "Check Spa World tickets on Klook →" }}
      underMainCta={<KlookSameDayCards heading="What else to book for a Shinsekai evening" cards={SAME_DAY_CARDS} />}
      stats={[
        { label: "Onsen only", value: "¥1,500" },
        { label: "With pool (weekday)", value: "¥2,000" },
        { label: "Baths", value: "10:00–8:45" },
        { label: "24:00–5:00", value: "+¥1,450" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy the onsen-only ticket unless you want the pool, and leave before midnight
          to avoid the late-night charge. With any tattoo, choose another bath.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much are Spa World Osaka tickets?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥1,500 for the onsen on any day is the ticket most visitors need; the pool ticket adds ¥500 on weekdays
              and ¥1,200 on weekends. Prices include tax. The stone saunas (ganban-yoku) cost extra: ¥800 on weekdays
              and ¥1,000 on weekends, holidays and special days. Water slides and swimsuit rental (¥650) are also extra.
            </p>
          ),
          table: {
            head: ["Ticket", "Junior high +", "Elementary and younger"],
            rows: [
              ["Answer: onsen only, any day", "¥1,500", "¥1,000"],
              ["With pool, weekdays", "¥2,000", "¥1,200"],
              ["With pool, weekends & holidays", "¥2,700", "¥1,700"],
              ["With pool, 25 Dec–3 Jan (every day)", "¥2,700", "¥1,700"],
              ["In the building 24:00–5:00", "+¥1,300 + ¥150 bathing tax", "+¥1,300"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO} —{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>spaworld.co.jp/info/ryokin/</a>.
                The pool area is closed 30 November–13 December 2026. Klook sells the ticket at its own price; exchange
                the voucher for a wristband at the counter.
              </>
            ),
          },
        },
        {
          label: "Hours",
          title: "What are Spa World's opening hours?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              The baths run 10:00 to 8:45 the next morning every day (closed 8:45–10:00 for checks; to 7:45 on the
              day the men&apos;s and women&apos;s floors swap, 5 January in January 2027). The pool keeps shorter,
              seasonal hours.
            </p>
          ),
          table: {
            head: ["Area", "Hours"],
            rows: [
              ["Answer: baths (onsen)", "10:00 to 8:45 the next morning"],
              ["Stone saunas", "10:00 to 5:00 (last entry 4:00)"],
              ["Pool, to 24 Dec", "Closed 30 Nov–13 Dec; then weekdays 10:00–19:00, weekends and holidays 10:00–22:00"],
              ["Pool, 25 Dec–11 Jan", "10:00–22:00 every day"],
              ["Pool, 12–31 Jan", "Weekdays 10:00–19:00, weekends and holidays 10:00–22:00"],
            ],
            note: (
              <>
                Last checked: {CHECKED_ISO} —{" "}
                <a href={HOURS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>spaworld.co.jp/info/eigyo/</a>.
                Water-slide last entry is one hour before the pool closes.
              </>
            ),
          },
          ctas: [{ href: spaWorldTicket.url, label: "Check Spa World tickets on Klook →" }],
        },
        {
          label: "Access",
          title: "How do you get to Spa World?",
          body: (
            <p className={styles.bodyText}>
              Spa World is right by exit 5 of Dobutsuen-mae Station (Midosuji and Sakaisuji lines) and the east exit
              of JR Shin-Imamiya Station.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>Hours page</a>. On a winter
              evening, the outdoor teamLab exhibition at Nagai is four stops south on the same Midosuji Line, open
              18:00–21:30 until 31 January 2027: see{" "}
              <Link href="/guides/attractions/teamlab-botanical-garden-osaka-tickets" style={linkStyle}>
                teamLab Botanical Garden Osaka tickets
              </Link>.
            </p>
          ),
          ctas: [{ href: spaWorldTicket.url, label: "Book Spa World on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Same day: Shinsekai and Namba",
        intro: "Spa World is at the edge of Shinsekai, so a food walk or a kart ride fits before or after the baths.",
        tours: [shinsekaiNightFoodTour, akibaKartShinsekaiGoKart, osakaWalkingFoodTour],
      }}
      links={
        <p className={styles.bodyText}>
          For the rest of the trip, see{" "}
          <Link href="/guides/attractions/things-to-do-osaka" style={linkStyle}>things to do in Osaka</Link>, the{" "}
          <Link href="/guides/attractions/osaka-food-tour" style={linkStyle}>Osaka food tour</Link> guide and the{" "}
          <Link href="/guides/attractions/osaka-2-day-itinerary" style={linkStyle}>Osaka 2-day itinerary</Link>. For an
          onsen town rather than a city spa, see the{" "}
          <Link href="/guides/attractions/arima-onsen-taiko-no-yu" style={linkStyle}>Taiko no Yu</Link> guide.
          {" "}If you hold a 1949 Geneva International Driving Permit, an{" "}
          <Link href="/guides/attractions/osaka-go-kart" style={linkStyle}>Osaka go kart</Link> tour (about an hour, from ¥7,000) drives
          through Namba and Dotonbori before the baths.
          {" "}For a family morning before the baths, <Link href="/guides/attractions/kids-plaza-osaka-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kids Plaza Osaka</Link> opens at 9:30 (¥1,500 for adults). For another indoor half-day in Osaka, the{" "}
          <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={linkStyle}>Kaiyukan tickets</Link>{" "}
          guide has the adult price by date (¥2,700–¥3,200 online, ¥3,500 on window-only peak dates).
          {" "}For a second bathhouse, <Link href="/guides/attractions/solaniwa-onsen-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Solaniwa Onsen</Link> at Osaka Bay Tower is ¥2,310–3,630 for adults by date, ¥1,980 after 5 p.m. on A and B days.
        </p>
      }
      faq={[
        {
          q: "How much is Spa World Osaka?",
          a: `¥1,500 for the onsen only (¥1,000 for elementary age and younger) on any day, or with the pool ¥2,000 on weekdays and ¥2,700 on weekends and holidays (¥2,700 every day 25 December–3 January). Checked on spaworld.co.jp, ${CHECKED}.`,
        },
        {
          q: "Is Spa World Osaka open 24 hours?",
          a: "Almost: the baths are open from 10:00 to 8:45 the next morning, closing 8:45–10:00 for checks. Entering, leaving or staying between 24:00 and 5:00 adds a ¥1,300 late-night charge and, for junior high and up, ¥150 bathing tax.",
        },
        {
          q: "Can you buy Spa World tickets at the door?",
          a: "Yes, admission is sold at the counter on the day. Spa World says tickets bought in advance can be settled in its app when you leave, which skips the queue at the exit machines on busy days; Klook's voucher is exchanged for a wristband at the counter.",
        },
        {
          q: "Is the Spa World pool open in December?",
          a: "Yes, again from 14 December 2026, after a maintenance closure from 30 November to 13 December. It runs 10:00–19:00 on weekdays and 10:00–22:00 on weekends and holidays, and 10:00–22:00 every day from 25 December to 11 January. The with-pool ticket is ¥2,000 on weekdays and ¥2,700 on weekends, holidays and 25 December–3 January.",
        },
        {
          q: "Does Spa World allow tattoos?",
          a: "No. Spa World's rules say people with tattoos, including tattoo ink and seals, are not admitted.",
        },
      ]}
      related={[
        { href: "/guides/attractions/things-to-do-osaka", title: "Things to Do in Osaka" },
        { href: "/guides/attractions/osaka-food-tour", title: "Osaka Food Tour" },
        { href: "/guides/attractions/osaka-go-kart", title: "Osaka Go-Kart" },
        { href: "/guides/attractions/arima-onsen-taiko-no-yu", title: "Arima Onsen Taiko no Yu" },
      ]}
      banner={{
        title: "Onsen and pool by Shinsekai",
        desc: "Admission to Spa World, Osaka.",
        label: "View Spa World tickets →",
      }}
    />
  );
}
