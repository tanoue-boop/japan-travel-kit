import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { jrHokkaidoRailPass, klookEsim } from "../../../lib/klook-links";
import { lakeShikotsuTomamuIceVillageDayTour } from "../../../lib/klook-links-winter-hokkaido";
import { tomamuHotelsUrl, tomamuSkiBusLiftTicket } from "../../../lib/klook-links-a43";
import { tomamuResortShuttleBus, tomamuTheTowerHotelUrl } from "../../../lib/klook-links-hokkaido-winter-2";

/**
 * Tomamu Ice Village, added 9 Dec 2026 (task jtk-20261209-02).
 *
 * The winter-night page for Hoshino Resorts Tomamu: Ice Village dates, hours, entry for
 * non-guests, what is inside, and the trip from Sapporo / New Chitose. Split from
 * tomamu-lift-ticket (the ski day): this page is the evening.
 *
 * Read on 9 Dec 2026 (node fetch):
 *   snowtomamu.jp/winter/en/icevillage/ — 20 Dec 2026 – 10 Mar 2027 (tentative), domes open in
 *     turn with the ice; 17:00–22:00, last admission 21:30; admission ¥600 (7 and over, tax
 *     incl.), free for Tomamu The Tower and RISONARE Tomamu guests (excluding certain plans);
 *     "Available for both guests staying overnight and those on a day trip". Ice Bar from
 *     20 Dec, drinks in ice glasses from ¥1,500, 17:00–22:00. Ice Hotel 20 Jan – 20 Feb 2027,
 *     ¥28,000 per person per night, viewing free 17:00–17:20 / 18:20–19:20 / 20:20–21:00.
 *     Ice Chapel 20 Jan – 14 Feb 2027, viewing 20:30–21:55; Ice Chapel Concert 20:00–20:15, free.
 *     Ice Afternoon Tea in the Ice Hotel 20 Jan – 20 Feb, ¥7,500, reservation. Ice Restaurant
 *     (Iceberg Bouillabaisse / Ice Cheese Fondue ¥1,500). Ice rink, skates ¥1,000. Ice slide,
 *     Ice Kids Dome, Ice Museum, Ice Post Office. Ice Sweets Shop, photo studio and boutique from
 *     30 Dec.
 *   snowtomamu.jp/winter/en/access/ — Tokachi / Ozora stop at Tomamu, all seats reserved; no
 *     ticket counter at Tomamu Station; free shuttle bus to the hotels meets every train, no
 *     booking; from New Chitose change at Minami-Chitose; by car 120 min from Sapporo-kita IC.
 *     (The page's own fare lines are inside an HTML comment and pre-date April 2025: not used.)
 *   hoshinoresorts.com/en/hotels/tomamuthetower/access/ — Sapporo → Tomamu about 100 min;
 *     New Chitose → Tomamu about 90 min via Minami-Chitose; shuttle about 5 min.
 *   jrhokkaido.co.jp/global/english/ticket/regular/ — Sapporo–Tomamu Tokachi / Ozora ¥5,880.
 *   jrhokkaido.co.jp/CM/Info/notice_en/pdf/tomamu_202504_en.pdf (1 Apr 2025, via the search
 *     index) — New Chitose Airport–Tomamu ¥2,550 fare + ¥1,680 reserved = ¥4,230.
 *   snowtomamu.jp/bus_26w/index_en.html — Resort Liner 1 Dec 2026 – 30 Mar 2027 daily: Sapporo
 *     (New Otani Inn) 7:50 → Tomamu Resort Center 10:50 / The Tower 10:55, ¥7,000; New Chitose
 *     10:00 → The Tower 12:05, ¥6,000; last bus back Tomamu 15:50 (7710) → Sapporo 19:55;
 *     booking by 18:00 the day before, a bus with no bookings 9 days ahead does not run. Powder
 *     Belt Liner Furano ⇔ Tomamu ¥5,500.
 *   jrhokkaido.co.jp/global/english/ticket/railpass/ — Hokkaido Rail Pass 5 days ¥22,000; the
 *     Sapporo-Furano Area Pass excludes Tomamu (sapporo-furano-area-pass).
 * No Klook price.
 */
const ROUTE = "/guides/attractions/tomamu-ice-village";
const CHECKED = checkedLabel("2026-12-09");
const OFFICIAL = "https://www.snowtomamu.jp/winter/en/icevillage/";
const ACCESS = "https://www.snowtomamu.jp/winter/en/access/";
const HOTEL_ACCESS = "https://hoshinoresorts.com/en/hotels/tomamuthetower/access/";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_TOMAMU_PDF = "https://www.jrhokkaido.co.jp/CM/Info/notice_en/pdf/tomamu_202504_en.pdf";
const BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function TomamuIceVillagePage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="Tomamu Ice Village"
      // 59 characters; the brand does not fit inside 60.
      title="Tomamu Ice Village 2026-27: Dates, Hours & How to Get There"
      description="Tomamu Ice Village 2026-27 runs 20 Dec to 10 Mar, 17:00–22:00, ¥600 for day visitors and free for resort hotel guests. JR from Sapporo takes 100 min."
      h1={<>Tomamu Ice Village 2026-27: <br />Dates, Hours &amp; How to Get There</>}
      subtitle="The town of ice domes that opens on winter nights at Hoshino Resorts Tomamu — when it is open, what non-guests pay, what is inside, and the train or bus from Sapporo and New Chitose."
      badges={[`Checked ${CHECKED}`, "20 Dec – 10 Mar", "¥600 · 17:00–22:00"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            The <strong>Tomamu Ice Village</strong> at Hoshino Resorts Tomamu is open from{" "}
            <strong>20 December 2026 to 10 March 2027</strong> (tentative), every evening{" "}
            <strong>17:00–22:00</strong> with last entry at 21:30. Day visitors are welcome and pay{" "}
            <strong>¥600</strong> (age 7 and over); guests of Tomamu The Tower and RISONARE Tomamu enter free, except on
            certain plans.
          </p>
          <p className={styles.bodyText}>
            From Sapporo, the limited express Tokachi or Ozora reaches Tomamu Station in <strong>about 100
            minutes</strong> (¥5,880, all seats reserved); from New Chitose Airport it is about 90 minutes with a change at
            Minami-Chitose (¥4,230). A free shuttle meets every train for the 5-minute ride to the hotels. Hoshino
            Resorts and JR Hokkaido, checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: lakeShikotsuTomamuIceVillageDayTour.url, label: "Ice Village day tour from Sapporo on Klook →" }}
      stats={[
        { label: "Open", value: "20 Dec 2026 – 10 Mar 2027" },
        { label: "Hours", value: "17:00–22:00 (last entry 21:30)" },
        { label: "Day visitors", value: "¥600 (7+)" },
        { label: "From Sapporo", value: "JR about 100 min, ¥5,880" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> stay the night if you can — hotel guests enter free and the last bus to Sapporo
          leaves Tomamu at 15:50, before the village opens. From Sapporo for one evening only, take the train both ways
          and buy the return before you go (Tomamu Station has no ticket office), or book the day tour that ends at
          the Ice Village.
        </>
      }
      sections={[
        {
          label: "Dates & hours",
          title: "When is the Tomamu Ice Village open?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>Every evening from 20 December 2026 to 10 March 2027, 17:00–22:00.</strong> The dates are
              tentative, and the domes open one by one as the ice sets, so the Ice Hotel and Ice Chapel only start on 20
              January. Hoshino Resorts asks visitors to check the day&apos;s operation with the front desk or the Tomamu
              Concierge.
            </p>
          ),
          table: {
            head: ["Item", "2026-27"],
            rows: [
              ["Answer", "20 Dec 2026 – 10 Mar 2027, 17:00–22:00, ¥600 (free for resort hotel guests)"],
              ["Season", "20 Dec 2026 – 10 Mar 2027 (tentative)"],
              ["Hours", "17:00–22:00, last admission 21:30"],
              ["Admission", "¥600, age 7 and over, tax included"],
              ["Hotel guests", "Free at Tomamu The Tower and RISONARE Tomamu (excluding certain plans)"],
              ["Ice Hotel / Ice Chapel", "From 20 Jan 2027 (to 20 Feb / 14 Feb)"],
            ],
            note: (
              <>
                Last checked: 2026-12-09. {src(OFFICIAL, "Hoshino Resorts Tomamu, Ice Village")}.
              </>
            ),
          },
          ctas: [
            { href: lakeShikotsuTomamuIceVillageDayTour.url, label: "Lake Shikotsu + Ice Village day tour →" },
          ],
        },
        {
          label: "Day visitors",
          title: "Can non-hotel guests visit the Tomamu Ice Village?",
          stay22: "tomamu",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>Yes, for ¥600 — Hoshino Resorts says the village is for overnight guests and day-trip visitors
                alike.</strong> Children under 7 enter free. Guests at Tomamu The Tower and RISONARE Tomamu pay nothing
                (some plans excepted), which makes a night at the resort the simplest way to see it: the village opens at
                17:00 and the last Resort Liner bus to Sapporo leaves at 15:50. A night here also puts the{" "}
                <Link href="/guides/attractions/tomamu-lift-ticket" style={linkStyle}>Tomamu lift ticket</Link> within
                walking distance the next morning, at ¥500 off for hotel guests.
              </p>
            </>
          ),
          ctas: [
            { href: tomamuTheTowerHotelUrl, label: "Tomamu The Tower on Klook →" },
            { href: tomamuHotelsUrl, label: "All Tomamu hotels on Klook →" },
          ],
        },
        {
          label: "Access",
          title: "How do you get to Tomamu from Sapporo or New Chitose?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>By the limited express Tokachi or Ozora: about 100 minutes from Sapporo, about 90 from the
              airport.</strong> Every seat is reserved and Tomamu Station has no ticket office, so buy the return before
              you set out (JR-EAST Train Reservation, a staffed station, or the cashless machine in Tomamu The Tower). The
              Resort Liner bus is the no-change option with luggage and skis, but it must be booked by 18:00 the day
              before, and a departure with no bookings 9 days ahead does not run.
            </p>
          ),
          table: {
            head: ["From", "Way", "Time", "Fare (adult, one way)"],
            rows: [
              ["Answer: Sapporo", "JR Tokachi / Ozora, direct", "About 100 min", "¥5,880 (reserved)"],
              ["New Chitose Airport", "JR, change at Minami-Chitose", "About 90 min", "¥4,230 (reserved)"],
              ["Sapporo (New Otani Inn)", "Resort Liner bus, booked", "7:50 → 10:50 / 10:55", "¥7,000"],
              ["New Chitose Airport", "Resort Liner bus, booked", "10:00 → 12:05", "¥6,000"],
              ["Furano", "Powder Belt Liner bus, booked", "Daily, 2 Dec – 30 Mar", "¥5,500"],
              ["Tomamu Station → hotels", "Free shuttle, meets every train", "About 5 min", "Free"],
            ],
            note: (
              <>
                Last checked: 2026-12-09. {src(HOTEL_ACCESS, "Tomamu The Tower, access")};{" "}
                {src(ACCESS, "Hoshino Resorts Tomamu, access")}; {src(JRH_FARE_URL, "JR Hokkaido, price list")} (Sapporo
                ¥5,880); {src(JRH_TOMAMU_PDF, "JR Hokkaido, Tomamu Station notice")} (airport ¥4,230);{" "}
                {src(BUS_URL, "2026-27 winter Resort Liner")}.
              </>
            ),
          },
          ctas: [
            { href: tomamuResortShuttleBus.url, label: "Sapporo ⇔ Tomamu shuttle bus →" },
            { href: jrHokkaidoRailPass.url, label: "Hokkaido Rail Pass (covers Tomamu) →" },
            { href: klookEsim.url, label: "Japan eSIM →" },
          ],
        },
        {
          label: "Inside",
          title: "What is inside the Ice Village (ice hotel, ice bar)?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>About a dozen ice domes and activities: an Ice Bar, an Ice Hotel you can sleep in, an Ice
              Chapel, an ice rink and an ice slide.</strong> Entry covers walking the village, the slide and looking
              into the Ice Hotel and Ice Chapel at set times; drinks, food, skates and the overnight stay are paid
              extras.
            </p>
          ),
          table: {
            head: ["Inside", "Dates (2026-27)", "Price / times"],
            rows: [
              ["Answer: Ice Bar and Ice Hotel are the two to plan for", "Bar from 20 Dec; hotel 20 Jan – 20 Feb", "Drinks from ¥1,500; hotel ¥28,000 per person per night"],
              ["Ice Bar", "From 20 Dec 2026", "Drinks in ice glasses from ¥1,500; 17:00–22:00"],
              ["Ice Hotel (stay)", "20 Jan – 20 Feb 2027", "¥28,000 per person; 21:40 – 8:00; viewing free 17:00–17:20, 18:20–19:20, 20:20–21:00"],
              ["Ice Afternoon Tea (in the Ice Hotel)", "20 Jan – 20 Feb 2027", "¥7,500 per person, reservation; 17:30 or 19:30"],
              ["Ice Chapel", "20 Jan – 14 Feb 2027", "Viewing 20:30–21:55; free concert 20:00–20:15"],
              ["Ice Restaurant", "From 20 Dec 2026", "Iceberg Bouillabaisse, Ice Cheese Fondue ¥1,500"],
              ["Ice rink", "Season", "Skate rental ¥1,000"],
              ["Ice slide, Ice Kids Dome, Ice Museum, Ice Post Office", "From 20 Dec 2026", "Included / postcards from ¥250"],
            ],
            note: (
              <>
                Last checked: 2026-12-09. {src(OFFICIAL, "Hoshino Resorts Tomamu, Ice Village")}. Ice Sweets Shop, photo
                studio and costume boutique open from 30 December.
              </>
            ),
          },
          ctas: [
            { href: tomamuHotelsUrl, label: "Stay at Tomamu (free entry) →" },
            { href: tomamuSkiBusLiftTicket.url, label: "Sapporo–Tomamu ski bus + lift ticket →" },
          ],
        },
      ]}
      sameDay={{
        heading: "Book with the Ice Village night",
        intro: "A day tour that ends at the village, the bus with skis, and the pass that covers the train.",
        tours: [lakeShikotsuTomamuIceVillageDayTour, tomamuSkiBusLiftTicket, jrHokkaidoRailPass],
      }}
      links={
        <p className={styles.bodyText}>
          Skiing the same trip? See{" "}
          <Link href="/guides/attractions/tomamu-lift-ticket" style={linkStyle}>Tomamu lift ticket prices</Link> (¥9,200
          online). For other winter nights and days out, the{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" style={linkStyle}>Hokkaido winter tours</Link> guide
          compares the coach days from Sapporo, the{" "}
          <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" style={linkStyle}>Hokkaido 5-day winter itinerary</Link>{" "}
          shows where a resort night fits, and the{" "}
          <Link href="/guides/attractions/japan-winter-itinerary" style={linkStyle}>Japan winter itinerary</Link> covers
          the whole trip. Coming from Furano? See{" "}
          <Link href="/guides/transport/sapporo-to-furano" style={linkStyle}>Sapporo to Furano</Link> and the Powder Belt
          Liner above.
        </p>
      }
      faq={[
        {
          q: "When is the Tomamu Ice Village open?",
          a: `From 20 December 2026 to 10 March 2027 (tentative), every evening 17:00–22:00 with last admission at 21:30. The Ice Hotel and Ice Chapel open from 20 January 2027. Checked ${CHECKED}.`,
        },
        {
          q: "Can non-hotel guests visit the Tomamu Ice Village?",
          a: "Yes. Day visitors pay ¥600 (age 7 and over, tax included). Guests of Tomamu The Tower and RISONARE Tomamu enter free, except on certain plans.",
        },
        {
          q: "How do you get to Tomamu from Sapporo?",
          a: "By the limited express Tokachi or Ozora, about 100 minutes and ¥5,880 with a reserved seat; all seats are reserved and Tomamu Station has no ticket office, so buy the return in advance. A free shuttle runs from the station to the hotels in about 5 minutes. The booked Resort Liner bus leaves Sapporo at 7:50 (¥7,000).",
        },
        {
          q: "Can you sleep in the Tomamu Ice Hotel?",
          a: "Yes, from 20 January to 20 February 2027, for ¥28,000 per person per night (21:40 to 8:00, cold-weather sleeping bags provided). Viewing the Ice Hotel is free at set times.",
        },
        {
          q: "Can you visit the Ice Village as a day trip from Sapporo?",
          a: "Yes, by train both ways or on a day tour. The last Resort Liner bus to Sapporo leaves Tomamu at 15:50, before the village opens at 17:00, so the bus does not work for an evening visit. Klook sells a day tour from Sapporo that pairs Lake Shikotsu with the Ice Village.",
        },
      ]}
      related={[
        { href: "/guides/attractions/tomamu-lift-ticket", title: "Tomamu Lift Ticket Price 2026-27: ¥9,500 / ¥9,200 Online" },
        { href: "/guides/attractions/hokkaido-winter-tours", title: "Hokkaido Winter Tours" },
        { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "Hokkaido 5-Day Winter Itinerary" },
        { href: "/guides/transport/sapporo-to-furano", title: "Sapporo to Furano: Bus, JR & Winter Tours (2026-27)" },
      ]}
      banner={{
        title: "A winter night at Tomamu",
        desc: "Stay at the resort and the Ice Village is free and a short walk away.",
        label: "View the Ice Village day tour →",
      }}
    />
  );
}
