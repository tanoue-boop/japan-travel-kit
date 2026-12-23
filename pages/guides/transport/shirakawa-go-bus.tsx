import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  hokurikuArchPass,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoLineBusTicket,
  shirakawagoLightUpTakayamaDayTour,
  takayamaShirakawagoOneDayBusTour,
} from "../../../lib/klook-links";
import { jrTakayamaHokurikuAreaPass, takayamaShirakawagoHighwayBusTicket } from "../../../lib/klook-links-a35";

// Task jtk-20261203-A35 (day 7, 28 Nov 2026) built the page from Nohi Bus's own page.
//
// Rank pass 8 Dec 2026 (task jtk-20261208-R08). Re-read by node fetch that day:
//   nouhibus.co.jp/route_bus/shirakawago_en/  Takayama Nohi Bus Center – Shirakawa-go about 50 min;
//       16 round trips a day, some reservation-only (R); mobile tickets for non-reserved buses only;
//       one-way fares Takayama – Shirakawa-go ¥2,900, – Toyama ¥3,900, – Kanazawa ¥4,400, – Takaoka
//       ¥3,400; Shirakawa-go – Toyama ¥2,400, – Kanazawa ¥2,900, – Takaoka ¥2,200; under-6s free
//       without a seat (one per passenger); delays of 2 hours or more from parking queues at
//       Shirakawa-go, snow or expressway closures; online booking via Japan Bus Online; phone
//       Nohi 0577-32-1688, Hokutetsu 076-234-0123.
//   nouhibus.co.jp fare notice (posted 1 Oct 2026): from 1 Dec 2026 Takayama – Shirakawa-go and
//       Shirakawa-go – Kanazawa ¥2,900 (from ¥2,800), Takayama – Kanazawa ¥4,400 (from ¥4,200).
//   nouhibus.co.jp/261020-2/ + its PDF: from 1 Dec 2026 a reservation-only Takayama → Shirakawa-go
//       run is restored, and a new Takayama – Kanazawa direct (9:10 → 11:10, 15:00 → 17:00) skips
//       Shirakawa-go. Last buses from the village: 17:30 to Kanazawa and to Takayama (arr. 18:35).
//   hokutetsu.co.jp/highway-bus/takayama/  Kanazawa – Shirakawa-go 1h15m (planned), seat-reserved,
//       sales from the same date one month ahead; Kanazawa departures 8:10, 8:40, 9:10, 9:40, 11:10,
//       13:00, 13:20, 14:00, 16:00 to the village (15:00 runs direct to Takayama); from the village
//       8:50, 10:25, 10:55, 11:25, 12:20, 13:50, 15:10, 15:55, 17:30. Its fare table still shows
//       ¥2,800 (2025 table), so the page prints Nohi Bus's ¥2,900 and says so.
//   hokutetsu.co.jp/highway-bus/shirakawa/  Kanazawa – Shirakawa-go – Nagoya, reserved: Kanazawa 8:00
//       and 15:50 → village 9:15 / 17:05; village → Kanazawa 12:40 and 17:55 (arr. 19:10).
//       Together: 11 buses a day each way between Kanazawa and Shirakawa-go.
//   nouhibus.co.jp/shirakawa_lightup_2027en/  light-up 11, 17, 24, 31 Jan 2027, lights 17:30–19:30;
//       "no fixed-bus services back to Takayama City after the Light-up"; Nohi light-up bus courses
//       A ¥13,000, B ¥16,000 (deck), C ¥14,000; online only, up to 6 per booking; sales opened
//       13 Oct – 2 Nov 2026 by date; no waiting list, cancellations go back on sale.
//   hokutetsu.co.jp/news/shirakawago-lightup2027/  Kanazawa 14:30 → village 16:30–19:50 → Kanazawa
//       21:50; ¥18,500 (child ¥16,500) with the deck ticket; web and phone, up to 4 per booking.
//   shirakawa-go.gr.jp/events/460/  on light-up days the event is complete advance reservation; day
//       visitors' car park closes to entries at 15:00; the deck walking route closes at 15:45.
//   japanrailpass.net/en/about_jrp/route/ (search index)  the JR Pass covers JR local buses only,
//       not highway buses; Nohi Bus and Hokutetsu are not JR companies.
// Klook 187732 (reserved highway bus) and 149343 (non-reserved Shirakawa-go Line ticket) were
// confirmed in the klook.com search index on 8 Dec 2026. No Klook price is printed.
const ROUTE = "/guides/transport/shirakawa-go-bus";
const CHECKED = checkedLabel("2026-12-08");
const OFFICIAL = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const HOKUTETSU = "https://www.hokutetsu.co.jp/highway-bus/takayama/";
const HOKUTETSU_NAGOYA = "https://www.hokutetsu.co.jp/highway-bus/shirakawa/";
const DEC_TIMETABLE = "https://www.nouhibus.co.jp/261020-2/";
const LIGHTUP_NOHI = "https://www.nouhibus.co.jp/shirakawa_lightup_2027en/";
const LIGHTUP_HOKUTETSU = "https://www.hokutetsu.co.jp/news/shirakawago-lightup2027/";
const JRPASS = "https://japanrailpass.net/en/about_jrp/route/";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

const bookCtas = [
  { href: takayamaShirakawagoHighwayBusTicket.url, label: "Reserved Takayama–Shirakawa-go bus on Klook →" },
  { href: shirakawagoLineBusTicket.url, label: "Non-reserved Shirakawa-go Line ticket on Klook →" },
  { href: shirakawagoGokayamaKanazawaBusTour.url, label: "Shirakawa-go tour from Kanazawa on Klook →" },
  { href: takayamaShirakawagoOneDayBusTour.url, label: "Shirakawa-go tour from Takayama on Klook →" },
  { href: jrTakayamaHokurikuAreaPass.url, label: "Takayama-Hokuriku Area Pass (bus included) →" },
  { href: hokurikuArchPass.url, label: "Hokuriku Arch Pass (Tokyo–Kanazawa trains) →" },
  { href: klookEsim.url, label: "Japan eSIM on Klook →" },
];

export default function ShirakawaGoBusPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Shirakawa-go Bus 2026: Kanazawa & Takayama Timetable & Fare"
      title="Shirakawa-go Bus 2026: Kanazawa & Takayama Timetable & Fare"
      description="Shirakawa-go bus from Kanazawa: ¥2,900, 75–85 min, 11 a day, all reserved. From Takayama: ¥2,900, about 50 min. Booking, JR Pass and light-up buses."
      h1="Shirakawa-go Bus 2026: Kanazawa & Takayama Timetable & Fare"
      subtitle="The highway buses from Kanazawa and Takayama to Shirakawa-go: fares from 1 December 2026, journey times, buses per day, how to book, and what changes on the January 2027 light-up evenings."
      badges={[`Checked ${CHECKED}`, "¥2,900 from Kanazawa or Takayama", "Kanazawa buses: reservation only"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            The Shirakawa-go bus from Kanazawa costs <strong>¥2,900 one way and takes 75–85 minutes</strong>, with 11
            buses a day, and every seat must be reserved in advance. From Takayama the bus is also{" "}
            <strong>¥2,900 and takes about 50 minutes</strong>, with 16 round trips a day; some runs need a
            reservation and the rest are non-reserved.
          </p>
          <p className={styles.bodyText}>
            In winter, snow and queues for the village car parks can delay buses by two hours or more. On the
            light-up evenings (11, 17, 24 and 31 January 2027) the last buses leave the village at 17:30–17:55, before
            the lights end at 19:30, so a light-up bus is the way back. Checked {CHECKED} on{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Nohi Bus</a> and{" "}
            <a href={HOKUTETSU} target="_blank" rel="noopener" style={linkStyle}>Hokutetsu</a>.
          </p>
        </>
      }
      main={{ href: takayamaShirakawagoHighwayBusTicket.url, label: "Check the Takayama–Shirakawa-go bus on Klook →" }}
      stats={[
        { label: "Kanazawa ⇄ Shirakawa-go", value: "¥2,900 · 75–85 min" },
        { label: "Takayama ⇄ Shirakawa-go", value: "¥2,900 · about 50 min" },
        { label: "Buses (Kanazawa)", value: "11 a day, all reserved" },
        { label: "Last bus from the village", value: "17:30 Takayama · 17:55 Kanazawa" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> from Kanazawa, book a seat up to one month ahead on Japan Bus Online or Hokutetsu;
          from Takayama, book a reserved run or catch a non-reserved one with a mobile ticket. For the light-up, book a
          light-up bus or tour instead.
        </>
      }
      sections={[
        {
          label: "Timetable & fares",
          title: "How do you get from Kanazawa to Shirakawa-go by bus?",
          stay22: "takayama",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Take the highway bus from Kanazawa Station West Exit (stop 4): ¥2,900 one way, 75–85 minutes, first
              departure 8:00 and last 16:00. Hokutetsu and Nohi Bus run 9 a day on the Takayama line and Hokutetsu and
              Meitetsu 2 more on the Nagoya line; all are reservation-only.
            </p>
          ),
          table: {
            head: ["Route (one way)", "Adult fare", "Time", "Buses a day", "How to book"],
            rows: [
              ["In short: Kanazawa or Takayama → Shirakawa-go", "¥2,900", "75–85 min / about 50 min", "11 / 16", "Kanazawa: reserve; Takayama: some runs reserved"],
              ["Kanazawa Sta. → Shirakawa-go", "¥2,900", "75–85 min", "11 (8:00–16:00)", "Reservation only: Japan Bus Online, Hokutetsu web or 076-234-0123"],
              ["Shirakawa-go → Kanazawa Sta.", "¥2,900", "75–85 min", "11 (last 17:55)", "Reservation only, from one month ahead"],
              ["Takayama Nohi Bus Center → Shirakawa-go", "¥2,900", "About 50 min", "16 round trips", "Reserved runs online; non-reserved runs with a Nohi mobile ticket or Klook"],
              ["Shirakawa-go → Takayama", "¥2,900", "About 50–70 min", "Last 17:30 (arr. 18:35)", "As above"],
              ["Takayama → Kanazawa (direct, new 1 Dec 2026)", "¥4,400", "2 hr (9:10 → 11:10)", "1 each way", "Reservation only; does not stop at Shirakawa-go"],
              ["Shirakawa-go → Toyama / Takaoka", "¥2,400 / ¥2,200", "See timetable", "3 / 5", "Mostly reservation only"],
            ],
            note: (
              <>
                Last checked: 2026-12-08.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>Nohi Bus timetable and fares</a>,{" "}
                <a href={DEC_TIMETABLE} target="_blank" rel="noopener" style={srcStyle}>Nohi Bus 1 December 2026 timetable change</a>,{" "}
                <a href={HOKUTETSU} target="_blank" rel="noopener" style={srcStyle}>Hokutetsu Shirakawa-go–Takayama line</a> and{" "}
                <a href={HOKUTETSU_NAGOYA} target="_blank" rel="noopener" style={srcStyle}>Hokutetsu Shirakawa-go–Nagoya line</a>.
                Nohi Bus raised Kanazawa – Shirakawa-go to ¥2,900 from 1 December 2026; Hokutetsu&apos;s fare table still
                shows ¥2,800. Children under 6 ride free without a seat (one per adult).
              </>
            ),
          },
        },
        {
          label: "Booking",
          title: "Do you need to book the Shirakawa-go bus?",
          body: (
            <>
              <p className={styles.bodyText}>
                From Kanazawa, yes: every bus between Kanazawa and Shirakawa-go is seat-reserved, and sales open on the
                same date one month before travel. Book on{" "}
                <a href="https://www.japanbusonline.com/" target="_blank" rel="noopener" style={linkStyle}>Japan Bus Online</a>{" "}
                (the English booking site Nohi Bus links to; Hokutetsu links the Japanese version, Hassha Orai Net) or by phone with Hokutetsu (076-234-0123,
                8:00–18:00). Unpaid bookings are cancelled automatically at the payment deadline.
              </p>
              <p className={styles.bodyText}>
                From Takayama, only the runs marked R in the timetable need a reservation; the others are first come,
                first served, and Nohi Bus sells mobile tickets for them. Klook sells both a reserved highway-bus seat
                and a non-reserved Shirakawa-go Line ticket. The Takayama-Hokuriku Area Pass covers these buses, but a
                reserved run still needs a seat booked.
              </p>
            </>
          ),
          ctas: bookCtas,
        },
        {
          label: "JR Pass",
          title: "Is the Takayama–Shirakawa-go bus covered by the JR Pass?",
          body: (
            <>
              <p className={styles.bodyText}>
                No. The nationwide JR Pass covers JR local bus lines only, not highway buses, and the Shirakawa-go buses
                are run by Nohi Bus, Hokutetsu and other non-JR companies, so you pay ¥2,900 each way. The Hokuriku Arch
                Pass covers trains only, and so does the{" "}
                <Link href="/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai-Hokuriku Area Pass</Link>,
                which gets you from Osaka or Kyoto to Kanazawa but not onto the bus. The pass that includes the bus is the{" "}
                <Link href="/guides/transport/takayama-hokuriku-area-pass" style={linkStyle}>Takayama-Hokuriku Area Pass</Link>{" "}
                (¥19,800 for 5 days), which covers the buses between Takayama, Shirakawa-go, Kanazawa and Toyama. The
                ¥7,000{" "}
                <Link href="/guides/transport/hokuriku-area-pass" style={linkStyle}>Hokuriku Area Pass</Link>{" "}
                covers JR trains around Kanazawa and Toyama but not this bus; which JR Hokuriku pass fits which route is
                compared on that page.
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                Last checked: 2026-12-08.{" "}
                <a href={JRPASS} target="_blank" rel="noopener" style={srcStyle}>JAPAN RAIL PASS scope of validity</a>.
              </p>
            </>
          ),
        },
        {
          label: "Light-up 2027",
          title: "Bus or tour for the winter light-up?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              A light-up bus or tour. The light-up on 11, 17, 24 and 31 January 2027 runs 17:30–19:30 and needs an
              advance entry ticket; no extra route buses are announced, and Nohi Bus says no route bus returns to
              Takayama after the event.
            </p>
          ),
          table: {
            head: ["Option (light-up evenings)", "Price", "Times", "Booking"],
            rows: [
              ["In short: book a light-up bus or tour", "From ¥13,000 (Takayama)", "Back the same night", "Online; seats are limited"],
              ["Nohi Bus light-up bus from Takayama (A / C / B with deck)", "¥13,000 / ¥14,000 / ¥16,000", "Leaves 14:40–15:40, back 20:20–20:45", "Website only, up to 6 per booking, no waiting list"],
              ["Hokutetsu light-up bus from Kanazawa (deck ticket)", "¥18,500 (child ¥16,500)", "14:30 → 21:50, 3 hr 20 min in the village", "Web or phone, up to 4 per booking"],
              ["Route bus (daytime visit only)", "¥2,900", "Last buses out 17:30 (Takayama) and 17:55 (Kanazawa)", "Leaves before the lights end; no event entry"],
            ],
            note: (
              <>
                Last checked: 2026-12-08.{" "}
                <a href={LIGHTUP_NOHI} target="_blank" rel="noopener" style={srcStyle}>Nohi Bus light-up bus 2027</a> and{" "}
                <a href={LIGHTUP_HOKUTETSU} target="_blank" rel="noopener" style={srcStyle}>Hokutetsu light-up bus 2027</a>.
                Sales opened between 13 October and 2 November 2026; cancelled seats go back on sale on the booking pages.
              </>
            ),
          },
          ctas: [
            { href: shirakawagoLightUpTakayamaDayTour.url, label: "Light-up bus tour from Takayama on Klook →" },
            { href: klookEsim.url, label: "Japan eSIM on Klook →" },
          ],
        },
        {
          label: "Winter",
          title: "Does the Shirakawa-go bus run in winter?",
          body: (
            <p className={styles.bodyText}>
              Yes, all winter, on the same timetable. Nohi Bus warns that snow, expressway closures and queues for the
              village car parks can delay both arrivals and departures by two hours or more, so leave a margin before a
              train or another bus. From 29 December to 3 January the buses run the weekend timetable, and the
              Gokayama Suganuma stop is served only from April to November.
            </p>
          ),
        },
      ]}
      sameDay={{
        heading: "Same trip: Takayama, Shirakawa-go and Kanazawa",
        intro: "A guided tour does the route in one booking; the light-up tour brings you back the same night.",
        tours: [takayamaShirakawagoOneDayBusTour, shirakawagoLightUpTakayamaDayTour, jrTakayamaHokurikuAreaPass],
      }}
      links={
        <p className={styles.bodyText}>
          For the rest of the trip, see the{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" style={linkStyle}>Takayama and Shirakawa-go
          tour</Link> guide, the{" "}
          <Link href="/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>Shirakawa-go light-up
          2027</Link> guide, the{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" style={linkStyle}>Kanazawa 2-day itinerary</Link>{" "}
          and the{" "}
          <Link href="/guides/transport/takayama-hokuriku-area-pass" style={linkStyle}>Takayama-Hokuriku Area
          Pass</Link>.
          {" "}To fit the bus into a <Link href="/guides/attractions/takayama-3-day-itinerary" style={linkStyle}>Takayama itinerary (3 days)</Link>, with Shirakawa-go on Day 2 and Kanazawa or Nagoya on Day 3, see the timed plan. Coming from Kanazawa in winter on the way from Tokyo to Osaka, the <Link href="/guides/attractions/hokuriku-winter-itinerary" style={linkStyle}>Kanazawa and Shirakawa-go winter itinerary (5 days)</Link> puts the bus on Day 3.
          {" "}For the Northern Alps on another day, the <Link href="/guides/attractions/shinhotaka-ropeway-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Shinhotaka Ropeway</Link> is ¥3,800 return for adults, with cars every 30 minutes.
        </p>
      }
      faq={[
        {
          q: "How do you get from Kanazawa to Shirakawa-go by bus?",
          a: `By the highway bus from Kanazawa Station West Exit: ¥2,900 one way (Nohi Bus fare from 1 December 2026), 75–85 minutes, 11 buses a day between 8:00 and 16:00. Every seat is reserved. Checked ${CHECKED}.`,
        },
        {
          q: "Do you need to book the Shirakawa-go bus?",
          a: "From Kanazawa, yes: all buses are reservation-only, with sales from one month ahead on Japan Bus Online or by phone with Hokutetsu. From Takayama, only the runs marked R need a reservation; the others are non-reserved.",
        },
        {
          q: "How much is the bus from Takayama to Shirakawa-go?",
          a: "¥2,900 one way from 1 December 2026, about 50 minutes, with 16 round trips a day. Takayama to Kanazawa is ¥4,400.",
        },
        {
          q: "Is the Takayama–Shirakawa-go bus covered by the JR Pass?",
          a: "No. The JR Pass covers JR local buses only, and the Shirakawa-go buses are run by Nohi Bus, Hokutetsu and other non-JR companies. The Takayama-Hokuriku Area Pass does include them.",
        },
        {
          q: "Can you take the regular bus to the Shirakawa-go light-up?",
          a: "Not for the evening. The last buses leave the village at 17:30 (Takayama) and 17:55 (Kanazawa), before the lights end at 19:30, and entry needs an advance ticket. Book a light-up bus from Takayama or Kanazawa, or a light-up tour.",
        },
      ]}
      related={[
        { href: "/guides/attractions/takayama-shirakawago-tour", title: "Takayama & Shirakawa-go Tour" },
        { href: "/guides/attractions/shirakawago-winter-light-up", title: "Shirakawa-go Winter Light-Up" },
        { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "Kanazawa 2-Day Itinerary" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "Takayama-Hokuriku Area Pass" },
      ]}
      banner={{
        title: "Takayama to Shirakawa-go",
        desc: "Reserved highway-bus seat, one way.",
        label: "View the Shirakawa-go bus ticket →",
      }}
    />
  );
}
