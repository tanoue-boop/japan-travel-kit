import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  kanazawaHotels,
  shirakawagoLightUpTakayamaDayTour,
  shirakawagoLineBusTicket,
  takayamaHotelsUrl,
  takayamaShirakawagoGokayamaUnescoTour,
  takayamaShirakawagoOneDayBusTour,
} from "../../../lib/klook-links";
import { jrTakayamaHokurikuAreaPass, shinhotakaRopewayTicket } from "../../../lib/klook-links-a35";
import { takayama3DaySameDayCards, takayama3DayTripPrep } from "../../../lib/klook-links-takayama";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

/**
 * Three days based in Takayama, added 2 Dec 2026 (task-jtk-20261202-01).
 *
 * Next to its neighbours:
 *  - takayama-shirakawago-tour compares the guided day tours (from Nagoya, Kanazawa, Takayama);
 *  - shirakawago-winter-light-up is the four January evenings;
 *  - kanazawa-2-day-itinerary is based in Kanazawa with Shirakawa-go as a day trip;
 *  - this page is three self-planned days with two nights in Takayama: the old town and the Jinya,
 *    Shirakawa-go by route bus, then the Shinhotaka Ropeway and Kanazawa (Route A) or Gero Onsen and
 *    back to Nagoya (Route B).
 *
 * Official reads on 2 Dec 2026 (node fetch unless noted):
 *   nouhibus.co.jp/route_bus/shirakawago_en/ — live timetable from 1 Dec 2026 (the "valid through
 *       30 Nov" table is commented out in the HTML): Takayama → Shirakawa-go about 50 min, 16 round
 *       trips; 8:50 → 9:40 (non-reserved), 9:50 → 10:40 (R), 10:50 → 11:40 (non-reserved); back
 *       14:00 → 14:50 (R), 15:15 → 16:05 (non-reserved); Takayama → Kanazawa 12:50 → 15:05 and
 *       16:30 → 18:45 (R), → Toyama 13:10 → 15:30 (R). Fares from 1 Dec 2026: Takayama–Shirakawa-go
 *       ¥2,900, –Kanazawa ¥4,400, –Toyama ¥3,900; Shirakawa-go–Kanazawa ¥2,900. "Delays of two hours
 *       or more can occur due to ... heavy snowfall, or expressway closures."
 *   nouhibus.co.jp/route_bus/shinhotaka-line-en/ — Takayama 7:40 → Hirayu Onsen 8:38/8:40 →
 *       Shinhotaka Ropeway 9:16; back 11:55 → Takayama 13:31; fare Takayama–Shinhotaka Ropeway ¥2,200;
 *       buy the ticket before boarding at Takayama; heavy-snow delays; ropeway about 25 min to
 *       Nishi-Hotakaguchi (2,156 m).
 *   shinhotaka-ropeway.jp/price/ — open all year, may stop for weather or inspections; No. 1 + No. 2
 *       return ¥3,800 / child ¥1,900; skis and snowboards not carried; winter (1 Dec – 31 Mar) first
 *       car up from Shin-Hotaka Onsen 9:00, last 15:30, last down from Nishi-Hotakaguchi 16:15 (the
 *       season table is an outlined SVG, rendered with Playwright and read).
 *   global.jr-central.co.jp/en/goldenroute/area/hida-takayama/ — Nagoya–Takayama about 2 hr 20 min by
 *       the Hida; .../itineraries/takayama-gero-craftsmanship-onsen/ — 08:43 from Nagoya, Takayama to
 *       Gero 45–60 min, Funsenchi and free foot baths; .../travel_story/005/ — Jinya 10 min and Gero
 *       Onsen 5 min on foot from the stations.
 *   railway.jr-central.co.jp/ticketless/ — Hida ticketless reserved charge Nagoya–Takayama ¥2,730,
 *       Nagoya–Gero ¥2,390, Gero–Takayama ¥1,290 (charges only; the basic fare is extra).
 *   touristpass.jp/en/takayama_hokuriku/ — ¥19,800 / 5 days; Hida all-reserved 25 Dec 2026 – 5 Jan 2027.
 *   jinya.gifu.jp/guide/info/ and /guide/access/ — ¥500 (high school and under free); 1 Nov – 31 Mar
 *       8:45–16:30, last entry 16:00; closed over the New Year; about 30 min; no heating and no winter
 *       slippers; 10 min on foot from the station and the Nohi Bus Center.
 *   hida.jp (Miyagawa and Jinya-mae morning markets) — December–March 8:00 to noon, open all year;
 *       stalls can fall to about 10 in winter; 15 / 10 min on foot from the station.
 *   shirakawa-go.gr.jp/events/441/ — light-up 11, 17, 24, 31 Jan 2027 17:30–19:30, complete advance
 *       reservation + entry tickets, none sold on the day; gate from 15:30, so day visitors by route bus
 *       must arrive by 15:20; last route buses leave 16:00–17:00s; studless tyres required; −10°C to
 *       0°C, frozen roads; may be cancelled for a nationwide cold wave.
 *   nouhibus.co.jp/shirakawa_lightup_2027/ — courses from Takayama A ¥13,000 (15:40 → 20:20), B ¥16,000
 *       with the deck (15:10 → 20:45), C ¥14,000 (14:40 → 20:20); web only; ¥100 fee to cancel.
 *   hokutetsu.co.jp/highway-bus/shirakawa — Kanazawa–Shirakawa-go 1 hr 15 min, ¥2,800 on Hokutetsu's
 *       page (Nohi Bus lists ¥2,900 from 1 Dec); Shirakawa-go–Meitetsu Bus Center (Nagoya) 2 hr 40 min,
 *       ¥3,600–¥4,700; reserved seating, sales one month ahead.
 *   shirakawa-go.gr.jp/en/ and the Nohi Bus page — Wada house 1 min, observation deck 5 min by paid
 *       shuttle, Gassho-zukuri Minkaen 15 min on foot from the bus terminal.
 *
 * Not printed: the Nagoya–Takayama basic fare (JR Central publishes no readable fare page — same call
 * as japan-10-day-itinerary), a Gero–Nagoya journey time, and any chain-control rule (no official page
 * found). No Klook price. No Klook ad id (spare is empty), so links use ?aid=119070.
 */

const ROUTE = "/guides/attractions/takayama-3-day-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const TODAY = checkedLabel("2026-12-02");

const HIDA = "¥2,730";
const BUS_SHIRAKAWA = "¥2,900";
const BUS_KANAZAWA = "¥4,400";
const BUS_SHINHOTAKA = "¥2,200";
const ROPEWAY = "¥3,800";
const JINYA = "¥500";
const PASS = "¥19,800";

const NOHI_URL = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const NOHI_SHINHOTAKA_URL = "https://www.nouhibus.co.jp/route_bus/shinhotaka-line-en/";
const NOHI_LIGHTUP_URL = "https://www.nouhibus.co.jp/shirakawa_lightup_2027/";
const HOKUTETSU_URL = "https://www.hokutetsu.co.jp/highway-bus/shirakawa";
const ROPEWAY_URL = "https://shinhotaka-ropeway.jp/price/";
const JRC_AREA_URL = "https://global.jr-central.co.jp/en/goldenroute/area/hida-takayama/";
const JRC_GERO_URL = "https://global.jr-central.co.jp/en/goldenroute/itineraries/takayama-gero-craftsmanship-onsen/";
const JRC_STORY_URL = "https://global.jr-central.co.jp/en/goldenroute/travel_story/005/";
const TICKETLESS_URL = "https://railway.jr-central.co.jp/ticketless/";
const PASS_URL = "https://touristpass.jp/en/takayama_hokuriku/";
const JINYA_URL = "https://jinya.gifu.jp/guide/info/";
const MARKET_URL = "https://www.hida.jp/english/touristattractions/takayamacity/historyandculture/4001635.html";
const MIYAGAWA_URL = "https://www.hida.jp/english/touristattractions/takayamacity/historyandculture/4000162.html";
const LIGHTUP_URL = "https://www.shirakawa-go.gr.jp/events/441/";
const SHIRAKAWA_URL = "https://www.shirakawa-go.gr.jp/en/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Stop = { day: string; time: string; place: string; move: string; book: string };

/** Day 1, both routes: Nagoya to Takayama, the old town and the Jinya. */
const day1: Stop[] = [
  { day: "Day 1 in short", time: "8:43 – evening", place: "Hida in, the old town, Takayama Jinya before 16:00", move: "Train, then on foot", book: "Hida seat and two Takayama nights" },
  { day: "Day 1", time: "8:43 → about 11:05", place: "Nagoya → Takayama", move: `Ltd. Exp. Hida, about 2 hr 20 min; ${HIDA} ticketless reserved charge + the fare`, book: "Yes — a reserved seat (all reserved 25 Dec – 5 Jan)" },
  { day: "Day 1", time: "11:15–13:00", place: "Sanmachi old town: merchant houses and lunch", move: "On foot, about 10 min from the station", book: "No" },
  { day: "Day 1", time: "13:15–14:00", place: `Takayama Jinya (${JINYA}; Nov–Mar 8:45–16:30, last entry 16:00; about 30 min)`, move: "On foot, 10 min from the station", book: "No — bring thick socks: no heating, no slippers in winter" },
  { day: "Day 1", time: "Afternoon", place: "Takayama Nohi Bus Center: Day 2 bus seat", move: "On foot, 10 min from the Jinya", book: "Book the R-marked bus, or buy a non-reserved ticket" },
  { day: "Day 1", time: "Night", place: "Hotel near Takayama Station", move: "—", book: "Hotel: yes" },
];

/** Day 2, both routes: morning market, Shirakawa-go by route bus, back to Takayama. */
const day2: Stop[] = [
  { day: "Day 2 in short", time: "8:00 – 16:05", place: "Morning market, then Shirakawa-go by route bus and back", move: `Nohi Bus, ${BUS_SHIRAKAWA} each way`, book: "R-marked buses only" },
  { day: "Day 2", time: "8:00–9:30", place: "Jinya-mae and Miyagawa morning markets (Dec–Mar 8:00 to noon)", move: "On foot, 10 and 15 min from the station", book: "No" },
  { day: "Day 2", time: "9:50 → 10:40", place: "Takayama Nohi Bus Center → Shirakawa-go (Ogimachi)", move: `Nohi Bus, about 50 min, ${BUS_SHIRAKAWA}`, book: "Yes — R-marked (or the non-reserved 10:50 → 11:40)" },
  { day: "Day 2", time: "10:40–14:00", place: "Ogimachi: Wada house, Kanda house, the observation deck, lunch", move: "On foot; the deck is 5 min by paid shuttle", book: "No" },
  { day: "Day 2", time: "14:00 → 14:50", place: "Shirakawa-go → Takayama", move: `Bus, ${BUS_SHIRAKAWA} (non-reserved 15:15 → 16:05)`, book: "Yes for the 14:00 (R)" },
  { day: "Day 2", time: "Night", place: "Takayama (second night)", move: "—", book: "Hotel: yes" },
];

/** Route A, Day 3: the Shinhotaka Ropeway, then the bus to Kanazawa. */
const day3Kanazawa: Stop[] = [
  { day: "Route A in short", time: "7:40 – 18:45", place: "Shinhotaka Ropeway in the morning, Kanazawa by evening", move: `Bus ${BUS_SHINHOTAKA} × 2, ropeway ${ROPEWAY}, bus ${BUS_KANAZAWA}`, book: "The Kanazawa bus" },
  { day: "Day 3", time: "7:40 → 9:16", place: "Takayama → Shinhotaka Ropeway (via Hirayu Onsen)", move: `Nohi Bus, 1 hr 36 min, ${BUS_SHINHOTAKA}`, book: "Ticket from the window or machine before boarding" },
  { day: "Day 3", time: "9:30–11:45", place: `Up to Nishi-Hotakaguchi, 2,156 m (${ROPEWAY} return; winter first car 9:00, last up 15:30)`, move: "Two ropeways, about 25 min each way", book: "Ticket optional ahead; may stop in bad weather" },
  { day: "Day 3", time: "11:55 → 13:31", place: "Shinhotaka Ropeway → Takayama", move: `Nohi Bus, ${BUS_SHINHOTAKA}`, book: "Ticket before boarding" },
  { day: "Day 3", time: "16:30 → 18:45", place: "Takayama → Kanazawa Station (via Shirakawa-go)", move: `Bus, 2 hr 15 min, ${BUS_KANAZAWA}`, book: "Yes — reservation required" },
];

/** Route B, Day 3: Gero Onsen on the way back to Nagoya. */
const day3Gero: Stop[] = [
  { day: "Route B in short", time: "Morning – evening", place: "Takayama morning, Gero Onsen afternoon, Nagoya at night", move: "Ltd. Exp. Hida twice", book: "Two Hida seats" },
  { day: "Day 3", time: "Morning", place: "Takayama: the markets again or the old town before the crowds", move: "On foot", book: "No" },
  { day: "Day 3", time: "Late morning", place: "Takayama → Gero", move: "Ltd. Exp. Hida, 45–60 min; ¥1,290 ticketless reserved charge + the fare", book: "Yes — a reserved seat" },
  { day: "Day 3", time: "Midday–afternoon", place: "Gero Onsen: the Funsenchi open-air pond and free foot baths by the river", move: "On foot, about 5 min from Gero Station", book: "No" },
  { day: "Day 3", time: "Afternoon", place: "Gero → Nagoya", move: "Ltd. Exp. Hida; ¥2,390 ticketless reserved charge + the fare", book: "Yes — a reserved seat" },
];

const transferRows: ReactNode[][] = [
  ["Nagoya → Takayama (the usual way in)", "Ltd. Exp. Hida (JR)", "About 2 hr 20 min", `${HIDA} reserved charge + fare`, "Reserved seat; all reserved 25 Dec – 5 Jan"],
  ["Takayama ⇄ Shirakawa-go", "Nohi Bus and partners", "About 50 min", BUS_SHIRAKAWA, "16 round trips; R-marked buses need a booking"],
  ["Shirakawa-go → Kanazawa", "Hokutetsu / Nohi Bus", "1 hr 15 min", `${BUS_SHIRAKAWA} (Nohi; Hokutetsu's page shows ¥2,800)`, "Reserved seating, sold one month ahead"],
  ["Takayama → Kanazawa", "Bus via Shirakawa-go", "2 hr 15 min (12:50 → 15:05, 16:30 → 18:45)", BUS_KANAZAWA, "Reservation required"],
  ["Takayama → Toyama", "Bus via Shirakawa-go", "2 hr 20 min (13:10 → 15:30)", "¥3,900", "Reservation required"],
  ["Takayama → Shinhotaka Ropeway", "Nohi Bus via Hirayu Onsen", "1 hr 36 min", BUS_SHINHOTAKA, "Ticket before boarding at Takayama"],
  ["Takayama → Gero", "Ltd. Exp. Hida (JR)", "45–60 min", "¥1,290 reserved charge + fare", "Reserved seat"],
  ["Nagoya (Meitetsu Bus Center) ⇄ Shirakawa-go", "Hokutetsu / Meitetsu bus", "2 hr 40 min", "¥3,600–¥4,700", "Reserved seating"],
];

type PassRow = { trip: string; normal: string; pass: string; verdict: string };

const passRows: PassRow[] = [
  { trip: "Verdict for 3 days", normal: "—", pass: "—", verdict: "Single tickets, unless the trip goes on to Kyoto, Osaka or Kansai Airport within the 5 days" },
  { trip: "Route A, covered legs: Hida Nagoya → Takayama, Shirakawa-go bus return, Takayama → Kanazawa bus", normal: `${HIDA} + ¥5,800 + ${BUS_KANAZAWA} = ¥12,930 + the Nagoya–Takayama fare`, pass: `Area pass 5 days ${PASS}`, verdict: "Pays only if that fare is over ¥6,870" },
  { trip: "Route B, covered legs: Hida both ways via Gero, Shirakawa-go bus return", normal: `${HIDA} + ¥1,290 + ¥2,390 + ¥5,800 = ¥12,210 + two basic fares`, pass: `Area pass 5 days ${PASS}`, verdict: "Pays only if the two fares together are over ¥7,590" },
  { trip: "Shinhotaka bus and ropeway", normal: `${BUS_SHINHOTAKA} × 2 + ${ROPEWAY} = ¥8,200`, pass: "Not covered by the pass", verdict: "Paid on top either way" },
];

type WinterRow = { what: string; detail: string; source: ReactNode };

const winterRows: WinterRow[] = [
  { what: "Bus delays", detail: "Nohi Bus warns of delays of two hours or more on the Shirakawa-go line from heavy snow, expressway closures or queues for parking at Shirakawa-go, and of heavy-snow delays on the Shinhotaka line. Leave slack before a train or a reserved bus", source: <>{ext(NOHI_URL, "Shirakawa-go line")}, {ext(NOHI_SHINHOTAKA_URL, "Shinhotaka line")}</> },
  { what: "Reserved buses", detail: "R-marked Shirakawa-go buses and every Kanazawa–Shirakawa-go seat must be booked; Hokutetsu sells seats from one month before the day", source: <>{ext(NOHI_URL, "nouhibus.co.jp")}, {ext(HOKUTETSU_URL, "hokutetsu.co.jp")}</> },
  { what: "Light-up evenings (11, 17, 24, 31 Jan 2027)", detail: "Reservation only, no tickets on the day. A gate closes the village from 15:30, so day visitors must arrive on a bus reaching Shirakawa-go by 15:20; the last route buses leave in the 16:00–17:00s; cars must have studless tyres; −10°C to 0°C with frozen roads; may be cancelled in a nationwide cold wave", source: ext(LIGHTUP_URL, "shirakawa-go.gr.jp") },
  { what: "The ropeway in winter", detail: "1 Dec – 31 Mar: first car up 9:00, last up 15:30, last down 16:15; open all year but may stop for bad weather; skis and snowboards cannot be carried", source: ext(ROPEWAY_URL, "shinhotaka-ropeway.jp") },
  { what: "Year-end and New Year", detail: "Every Hida seat is reserved-only 25 Dec 2026 – 5 Jan 2027; Takayama Jinya closes over the New Year holidays", source: <>{ext(PASS_URL, "touristpass.jp")}, {ext(JINYA_URL, "jinya.gifu.jp")}</> },
  { what: "Morning markets", detail: "8:00 to noon from December to March (7:00 in the rest of the year); in winter the stalls can drop to about 10", source: ext(MARKET_URL, "hida.jp") },
];

const faqItems = [
  {
    q: "Is 3 days enough for Takayama and Shirakawa-go?",
    a: "Yes. Day 1 covers the Takayama old town and Takayama Jinya (¥500) after the 2 hr 20 min Hida from Nagoya; Day 2 is the morning market from 8:00 and Shirakawa-go, about 50 minutes away by Nohi Bus (¥2,900 one way from 1 December 2026); Day 3 is the Shinhotaka Ropeway and the bus to Kanazawa, or Gero Onsen on the way back to Nagoya.",
  },
  {
    q: "How do you get from Nagoya to Takayama?",
    a: "By the Limited Express Hida, about 2 hours 20 minutes from Nagoya Station (JR Central). The ticketless reserved-seat charge is ¥2,730, plus the basic fare. Every seat is reserved-only from 25 December 2026 to 5 January 2027.",
  },
  {
    q: "Can you do Takayama, Shirakawa-go and Kanazawa in 3 days?",
    a: "Yes, on route buses. Takayama to Shirakawa-go is about 50 minutes (¥2,900), Shirakawa-go to Kanazawa 1 hour 15 minutes (¥2,900 on Nohi Bus's table), and the through bus from Takayama to Kanazawa takes 2 hours 15 minutes (¥4,400). Buses to Kanazawa need a reservation.",
  },
  {
    q: "Is the Takayama-Hokuriku Area Pass worth it for 3 days?",
    a: "Usually not on its own. The pass is ¥19,800 for 5 days; the Hida charge, two Shirakawa-go buses and the Takayama–Kanazawa bus come to ¥12,930 before the Nagoya–Takayama basic fare, so it pays only if that fare is over ¥6,870 — or if you go on to Kyoto, Osaka or Kansai Airport within the 5 days.",
  },
  {
    q: "Can you see the Shirakawa-go light-up on this itinerary?",
    a: "Only on 11, 17, 24 or 31 January 2027, 17:30–19:30, and only with a reservation — no entry tickets are sold on the day. From Takayama, Nohi Bus sells three web-only light-up buses at ¥13,000, ¥14,000 and ¥16,000 (the last includes the observation deck); no route bus returns to Takayama after the event.",
  },
];

const TITLE = "Takayama Itinerary 3 Days: Shirakawa-go, Kanazawa & Nagoya";
const DESCRIPTION =
  "Takayama itinerary 3 days: Nagoya to Takayama in 2h20, Shirakawa-go by the ¥2,900 bus, then Shinhotaka and Kanazawa or Gero Onsen. A Japan Alps itinerary.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/takayama-shirakawago-tour", title: "Shirakawa-go & Takayama Day Tour 2026: 3 Departures & Fares" },
  { href: "/guides/attractions/shirakawago-winter-light-up", title: "Shirakawa-go Winter Light-Up 2027: Jan 11, 17, 24 & 31 Dates" },
  { href: "/guides/transport/shirakawa-go-bus", title: "Shirakawa-go Bus 2026: Kanazawa & Takayama Timetable & Fare" },
  { href: "/guides/transport/takayama-hokuriku-area-pass", title: "Takayama-Hokuriku Area Pass" },
  { href: "/guides/attractions/shinhotaka-ropeway-tickets", title: "Shinhotaka Ropeway Tickets" },
  { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "Kanazawa 2 Day Itinerary (2026): Kanazawa and Shirakawa-go" },
  { href: "/guides/attractions/nagoya-2-day-itinerary", title: "Nagoya 2 Day Itinerary" },
  { href: "/guides/attractions/japan-winter-itinerary", title: "Japan Winter Itinerary" },
];

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {i === 0 && rows.length > 1 && j === 0 ? <strong>{c}</strong> : c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const h3 = { fontSize: "1.1rem", marginTop: "1.5rem" } as const;
const stopHead = ["Day", "Time", "Where", "Getting there", "Book ahead?"];
const stopRows = (stops: Stop[]) => stops.map((s) => [s.day, s.time, s.place, s.move, s.book]);
const btn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function Takayama3DayItineraryPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESCRIPTION, updated }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                { "@type": "ListItem", position: 4, name: "Takayama 3-Day Itinerary", item: URL },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          {crumbSep}
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          {crumbSep}
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>Takayama 3-Day Itinerary</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Takayama Itinerary 3 Days: <br />Takayama, Shirakawa-go &amp; Kanazawa — a Japan Alps Itinerary
          </h1>
          <p className={styles.heroSubtitle}>
            Two nights in Takayama and three days on your own — the old town, the gassho village and the mountains — timed
            on Nohi Bus&apos;s winter timetable and JR Central&apos;s Hida.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official fares & times, dated", "Bus fares from 1 Dec 2026"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Nagoya → Takayama</p>
                <p className={styles.verdictStatValue}>Hida, about 2 hr 20 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Takayama → Shirakawa-go</p>
                <p className={styles.verdictStatValue}>Bus 50 min, {BUS_SHIRAKAWA}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Takayama → Kanazawa</p>
                <p className={styles.verdictStatValue}>Bus 2 hr 15 min, {BUS_KANAZAWA}</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A <strong>3-day Takayama itinerary</strong> starts with the Limited Express Hida from Nagoya,{" "}
              <strong>about 2 hours 20 minutes</strong>, for the old town and Takayama Jinya ({JINYA}) on{" "}
              <strong>Day 1</strong>. On <strong>Day 2</strong>, the morning markets open at 8:00 and the Nohi Bus reaches{" "}
              <strong>Shirakawa-go in about 50 minutes for {BUS_SHIRAKAWA}</strong> one way (from 1 December 2026). On{" "}
              <strong>Day 3</strong>, ride the Shinhotaka Ropeway ({ROPEWAY} return) and take the{" "}
              <strong>2 hr 15 min bus to Kanazawa ({BUS_KANAZAWA})</strong> — or stop at Gero Onsen, 45–60 minutes down the
              Hida line, on the way back to Nagoya (operators&apos; sites, {TODAY}).
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Rather have a guide for the village? The{" "}
              <Link href="/guides/attractions/takayama-shirakawago-tour">Takayama and Shirakawa-go tour</Link> guide compares
              the day tours. Based in Kanazawa instead? See the{" "}
              <Link href="/guides/attractions/kanazawa-2-day-itinerary">Kanazawa 2-day itinerary</Link>.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={takayamaHotelsUrl} {...btn} className={styles.verdictBtn}>
                Takayama hotels →
              </KlookLink>
              <KlookLink href={takayamaShirakawagoOneDayBusTour.url} {...btn} className={styles.verdictBtn}>
                Shirakawa-go day from Takayama →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="Book before you go"
          heading="What Should You Book for 3 Days in Takayama?"
          intro="Two nights in Takayama, the Shirakawa-go bus, the ropeway, the pass if it pays, and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={takayama3DayTripPrep}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day by day</span>
          <h2 className={styles.sectionTitle}>What Does a 3-Day Takayama Itinerary Look Like?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Two nights in Takayama, the first two days the same on both routes: the Hida in on Day 1, Shirakawa-go by route
            bus on Day 2. Day 3 splits by where you go next.
          </p>
          <h3 className={styles.sectionTitle} style={h3}>Day 1: How Do You Spend the First Day in Takayama?</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Arrive by late morning on the Hida and walk the old town, then Takayama Jinya before its 16:00 last entry in
            winter.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(day1)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — the 8:43 departure and 2 hr 20 min on{" "}
            {ext(JRC_GERO_URL, "JR Central's Takayama–Gero itinerary")} and {ext(JRC_AREA_URL, "Hida Takayama page")};
            the {HIDA} charge on {ext(TICKETLESS_URL, "railway.jr-central.co.jp/ticketless/")}; Jinya prices and hours on{" "}
            {ext(JINYA_URL, "jinya.gifu.jp/guide/info/")}, the walk on {ext(JRC_STORY_URL, "JR Central's Jinya story")}.
            JR Central publishes no readable page for the basic fare, so it is not added here. Times of day are a guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={takayamaHotelsUrl} {...btn} className={styles.pickCta}>
              Hotels near Takayama Station →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 2: How Do You Visit Shirakawa-go From Takayama?</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            By Nohi Bus, about 50 minutes and {BUS_SHIRAKAWA} each way, after the morning market. The 9:50 is
            reservation-only; the 8:50 and 10:50 are non-reserved.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(day2)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — bus times, R marks and fares on {ext(NOHI_URL, "nouhibus.co.jp")} (timetable from
            1 Dec 2026); market hours on {ext(MARKET_URL, "hida.jp (Jinya-mae)")} and{" "}
            {ext(MIYAGAWA_URL, "hida.jp (Miyagawa)")}; walking times in the village on{" "}
            {ext(SHIRAKAWA_URL, "shirakawa-go.gr.jp")} and the Nohi Bus page. Every fare is on our{" "}
            <Link href="/guides/transport/shirakawa-go-bus">Shirakawa-go bus</Link> page.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shirakawagoLineBusTicket.url} {...btn} className={styles.pickCta}>
              Takayama ⇄ Shirakawa-go bus ticket →
            </KlookLink>
            <KlookLink href={takayamaShirakawagoGokayamaUnescoTour.url} {...btn} className={styles.pickCta}>
              Shirakawa-go &amp; Gokayama day tour →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 3, Route A: Shinhotaka Ropeway, Then Kanazawa</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The mountain morning: the 7:40 bus reaches the ropeway at 9:16, you are back in Takayama at 13:31, and the
            reserved 16:30 bus is in Kanazawa at 18:45. Without the ropeway, the 12:50 bus arrives at 15:05.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(day3Kanazawa)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — bus times and the {BUS_SHINHOTAKA} fare on{" "}
            {ext(NOHI_SHINHOTAKA_URL, "Nohi Bus's Shinhotaka line")}; ropeway fares and the winter timetable (1 Dec –
            31 Mar) on {ext(ROPEWAY_URL, "shinhotaka-ropeway.jp/price/")}; the Kanazawa bus on {ext(NOHI_URL, "nouhibus.co.jp")}.
            Tickets and the ropeway&apos;s rules are on our{" "}
            <Link href="/guides/attractions/shinhotaka-ropeway-tickets">Shinhotaka Ropeway tickets</Link> page.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shinhotakaRopewayTicket.url} {...btn} className={styles.pickCta}>
              Shinhotaka Ropeway ticket →
            </KlookLink>
            <KlookLink href={kanazawaHotels.url} {...btn} className={styles.pickCta}>
              Kanazawa hotels →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 3, Route B: Gero Onsen, Then Nagoya</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The onsen afternoon: Gero is 45–60 minutes down the Hida line, the hot-spring streets are about 5 minutes
            from the station, and the same Hida line continues to Nagoya.
          </p>
          <SimpleTable head={stopHead} rows={stopRows(day3Gero)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — Takayama–Gero time, the foot baths and Funsenchi on{" "}
            {ext(JRC_GERO_URL, "JR Central's Takayama–Gero itinerary")}; the 5-minute walk on{" "}
            {ext(JRC_STORY_URL, "JR Central's Gero story")}; the ¥1,290 and ¥2,390 charges on{" "}
            {ext(TICKETLESS_URL, "railway.jr-central.co.jp/ticketless/")}. JR Central gives no Gero–Nagoya journey time
            on these pages, so none is printed.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting around</span>
          <h2 className={styles.sectionTitle}>How Do You Get Between Takayama, Shirakawa-go and Kanazawa?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            By the Hida train from Nagoya and by highway bus for everything else. Starting from Kanazawa or Toyama, run
            the same route backwards: the buses below go both ways.
          </p>
          <SimpleTable head={["Leg", "How", "Time", "Adult one way", "Booking"]} rows={transferRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — {ext(JRC_AREA_URL, "JR Central (Hida time)")},{" "}
            {ext(TICKETLESS_URL, "JR Central ticketless charges")}, {ext(NOHI_URL, "Nohi Bus Shirakawa-go line")} (fares
            from 1 Dec 2026), {ext(NOHI_SHINHOTAKA_URL, "Nohi Bus Shinhotaka line")},{" "}
            {ext(HOKUTETSU_URL, "Hokutetsu (Kanazawa and Nagoya buses)")}, {ext(JRC_GERO_URL, "JR Central (Gero)")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shirakawagoLineBusTicket.url} {...btn} className={styles.pickCta}>
              Shirakawa-go bus ticket →
            </KlookLink>
          </div>
          <Stay22Map place="takayama" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Passes</span>
          <h2 className={styles.sectionTitle}>Is the Takayama-Hokuriku Area Pass Worth It for 3 Days?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Usually not for three days alone: the {PASS} pass needs the Nagoya–Takayama basic fare to top ¥6,870 on Route
            A — it pays clearly once the trip carries on to Kyoto, Osaka or Kansai Airport. The full coverage is on our{" "}
            <Link href="/guides/transport/takayama-hokuriku-area-pass">Takayama-Hokuriku Area Pass</Link> page.
          </p>
          <SimpleTable
            head={["Trip", "Single tickets", "With the pass", "Verdict"]}
            rows={passRows.map((r) => [r.trip, r.normal, r.pass, r.verdict])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — {PASS} for 5 days and the Shirakawa-go buses it covers on{" "}
            {ext(PASS_URL, "touristpass.jp")}; charges and bus fares as in the tables above. The basic fare is not
            published on a readable JR Central page, so the verdict says what it would have to exceed.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrTakayamaHokurikuAreaPass.url} {...btn} className={styles.pickCta}>
              Takayama-Hokuriku Area Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Light-up</span>
          <h2 className={styles.sectionTitle}>Can You See the Shirakawa-go Light-Up on This Itinerary?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Only on 11, 17, 24 or 31 January 2027, 17:30–19:30, and only with a reservation. On those dates, move the
            old town to Day 2&apos;s daytime and take one of Nohi Bus&apos;s web-only light-up buses from Takayama in the
            afternoon.
          </p>
          <SimpleTable
            head={["Nohi Bus light-up bus from Takayama", "Times", "Adult", "Observation deck"]}
            rows={[
              ["Course B (the one with the deck)", "15:10 → 20:45", "¥16,000", "Yes"],
              ["Course A (with the Minkaen museum light-up)", "15:40 → 20:20", "¥13,000", "No"],
              ["Course C (with Hirase Onsen bath ticket)", "14:40 → 20:20", "¥14,000", "No"],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — dates and rules on {ext(LIGHTUP_URL, "shirakawa-go.gr.jp/events/441/")}; buses on{" "}
            {ext(NOHI_LIGHTUP_URL, "nouhibus.co.jp/shirakawa_lightup_2027/")} (web only, up to 6 per booking, ¥100 fee to
            cancel before departure). The other four ways in are on our{" "}
            <Link href="/guides/attractions/shirakawago-winter-light-up">Shirakawa-go winter light-up</Link> page.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shirakawagoLightUpTakayamaDayTour.url} {...btn} className={styles.pickCta}>
              Light-up tour from Takayama →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="Book with the bus and the hotel" cards={takayama3DaySameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>What Should You Know About Takayama and Shirakawa-go in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Snow delays and reserved seats are the limits from December to March: Nohi Bus warns of delays of two hours or
            more, and the buses to Kanazawa run on bookings only.
          </p>
          <SimpleTable
            head={["Winter check", "What the official source says", "Source"]}
            rows={winterRows.map((r) => [r.what, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02. No operator on this route publishes a chain-control rule for bus passengers; the
            studless-tyre requirement above is the Shirakawa-go Tourist Association&apos;s for cars on light-up days.
            Check Nohi Bus&apos;s operation notices on the morning of travel.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Length</span>
          <h2 className={styles.sectionTitle}>Is 3 Days Enough for Takayama and Shirakawa-go?</h2>
          <p className={styles.bodyText}>
            Yes — the old town and the Jinya fill an afternoon, Shirakawa-go a morning and early afternoon, and the third
            day is either the mountains or an onsen. With only one day, a guided{" "}
            <Link href="/guides/attractions/takayama-shirakawago-tour">Takayama and Shirakawa-go tour</Link> does both
            from Nagoya; starting the trip in Nagoya, the{" "}
            <Link href="/guides/attractions/nagoya-2-day-itinerary">Nagoya 2-day itinerary</Link> covers the city first,
            and the <Link href="/guides/attractions/japan-winter-itinerary">Japan winter itinerary</Link> fits this
            route into a longer trip.
          </p>
        </section>

        <BookingEsimCard lead="Bus seat bookings, Nohi Bus's delay notices and the ropeway's live camera all work on your phone — get mobile data before the Hida leaves Nagoya." />

        <KlookTourPicks
          heading="Takayama and Shirakawa-go Tours"
          intro="The village and the old town from Takayama, the Gokayama day, and the January light-up evening. Klook prices and running dates change by date, so open a listing for your day."
          tours={[takayamaShirakawagoOneDayBusTour, takayamaShirakawagoGokayamaUnescoTour, shirakawagoLightUpTakayamaDayTour, shinhotakaRopewayTicket]}
        />

        <EsimCtaBottom />

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="17" rx="2" />
                    <path d="M3 9h18M8 2v4M16 2v4" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{r.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Three days: the old town, the gassho village, and the Alps or an onsen</h2>
            <p className={styles.ctaBannerDesc}>
              Book the two Takayama nights and the reserved buses first; the Shirakawa-go seats to Kanazawa open a month
              ahead.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={takayamaHotelsUrl} {...btn} className={styles.ctaBannerBtn}>
                Takayama hotels →
              </KlookLink>
              <KlookLink href={shirakawagoLineBusTicket.url} {...btn} className={styles.ctaBannerBtn}>
                Shirakawa-go bus →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
