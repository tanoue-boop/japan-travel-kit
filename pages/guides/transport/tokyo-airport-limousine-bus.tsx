import Head from "next/head";
import Link from "next/link";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";
import EsimQuickLine from "../../../components/EsimQuickLine";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  fujiHakoneDayTour,
  hanedaLimousineBus,
  klookEsim,
  limousineBusBookBeforeLand,
  limousineBusTripPrep,
  luggageDeliveryCards,
  naritaBusSubwayCombo,
  naritaHanedaLimousineBus,
  naritaLimousineBus,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
} from "../../../lib/klook-links";
import NextStepCards from "../../../components/NextStepCards";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import HotelStayBlock from "../../../components/HotelStayBlock";

/**
 * Tokyo Airport Limousine Bus — restored 22 Oct 2026.
 *
 * This guide was removed in the September 2026 merge and 301'd to
 * tokyo-airport-transfer. Search Console still showed 39 impressions at an average
 * position of 10.3 for the old URL over the preceding 28 days, so the redirect was
 * throwing away a page that ranks. The 301 has been dropped from lib/redirects.js.
 *
 * Division of labour, to keep the two pages off each other's search term:
 *   - /guides/transport/tokyo-airport-transfer compares every option — trains,
 *     bus, taxi — and settles "how do I get from the airport to Tokyo".
 *   - this page is the bus only: every fare, the stops, the baggage rule, the
 *     reservation rule and the late-night service.
 *
 * Every fare, time and rule below was read off the operator's own site,
 * limousinebus.co.jp, on 22 Oct 2026. The site answers automated reads with HTTP
 * 403, so the figures were taken from its indexed line and timetable pages — the
 * `/en/line/detail/` page for each route, `/en/guide/terms/baggage/`,
 * `/en/guide/ticket/reserve/`, `/en/guide/others/accessbus/` and
 * `/en/guide/others/ticket/subwaypass/`. Nothing here is first-hand. (Since late Nov 2026
 * the line and timetable pages answer node fetch with 200; the 4 Dec table was read that way.)
 *
 * Two things the old draft got wrong and are corrected here:
 *   - It printed a single "¥3,200 from Narita, ¥1,200 from Haneda". The operator
 *     does not have one fare per airport; it has one fare per route, and the
 *     Narita spread alone runs ¥2,900 to ¥3,600. The table is per route now.
 *   - It linked to /guides/transport/skyliner-vs-nex, which was then a 301 source.
 *     The train half of the decision points at tokyo-airport-transfer; the
 *     skyliner-vs-nex page was restored on 3 Nov 2026 and is linked from Keep Reading.
 */

/** Everything on this page was read off limousinebus.co.jp on this date. */
const CHECKED_ISO = "2026-10-22";
const CHECKED = checkedLabel(CHECKED_ISO);

/**
 * Re-read on 9 Nov 2026 (task-jtk-20261109-03), again from the operator's indexed
 * line and timetable pages on limousinebus.co.jp: the Narita fares to Shinjuku,
 * Tokyo Station, Ikebukuro/Mejiro, Ikebukuro (LCB), the Ginza area and the Disney
 * resort; the Haneda fares to Shinjuku/Nakano, Tokyo Station and the Disney resort;
 * the Narita → Shinjuku and Narita → Tokyo Station timetable pairs; the access-bus
 * fare and Terminal 3 departures; the child-fare rule and the end of the youth and
 * senior discounts. Anything not in that list keeps the 22 Oct date.
 */
const RECHECKED_ISO = "2026-11-09";
const RECHECKED = checkedLabel(RECHECKED_ISO);

/**
 * Re-read on 17 Nov 2026 (task-jtk-20261117-C01) from the operator's English
 * timetable pages (/en/timetable/detail/Narita-Shinjuku/, Narita-Tokyo,
 * Haneda-Shinjuku, Haneda-Tokyo): the four main adult/child fares, the T1 → Shinjuku
 * and T1 → Tokyo Station pairs from both airports, and the late-night access-bus
 * fare and Terminal 3 0:20 → 0:48 pair. Only those cells carry this date.
 */
const TODAY_ISO = "2026-11-17";
const TODAY = checkedLabel(TODAY_ISO);
/** 27 Nov 2026 (C02): the four main adult fares re-read on the official line pages. */
const FARES_ISO = "2026-11-27";
const LB_URL_NARITA_SHINJUKU = "https://www.limousinebus.co.jp/en/timetable/detail/Narita-Shinjuku/";
const LB_URL_NARITA_TOKYO = "https://www.limousinebus.co.jp/en/timetable/detail/Narita-Tokyo/";
const LB_URL_HANEDA_SHINJUKU = "https://www.limousinebus.co.jp/en/timetable/detail/Haneda-Shinjuku/";
const LB_URL_HANEDA_TOKYO = "https://www.limousinebus.co.jp/en/timetable/detail/Haneda-Tokyo/";

/**
 * 4 Dec 2026 (task-jtk-20261204-03): fares, first/last departures and the min–max
 * timetable time for each airport × stop pair, parsed off the operator's English
 * timetable pages (/en/timetable/detail/<Route>/, the day's timetable) by node fetch.
 * Narita times are from Terminal 1, Haneda times from Terminal 3 (the international
 * terminal). The Haneda–Shinjuku page carries the late-night access bus as a second table.
 *
 * 7 Dec 2026 (task-jtk-20261207-03): the same nine timetable pages re-read by node fetch.
 * Every fare, first/last departure, min–max time and the four late-night departures
 * (T3 0:20 / 1:00 / 1:40 / 2:20, ¥2,800) were unchanged, so DEC_ISO now carries 7 Dec.
 */
const DEC_ISO = "2026-12-07";
const LB_TT = "https://www.limousinebus.co.jp/en/timetable/detail/";
const timetableRows = [
  { airport: "Narita T1", dest: "Shinjuku Station / Keio Dept. Store", time: "1 h 20 – 1 h 45 min", fare: "¥3,600", firstLast: "7:15 / 23:05 (54 a day)" },
  { airport: "Narita T1", dest: "Tokyo Station (Yaesu North, Tekko Bldg)", time: "1 h 15 – 1 h 40 min", fare: "¥3,100", firstLast: "7:25 / 20:45" },
  { airport: "Narita T1", dest: "Ikebukuro (Sunshine City Bus Terminal)", time: "1 h 35 – 1 h 55 min", fare: "¥3,600", firstLast: "7:55 / 20:05 (8 a day)" },
  { airport: "Narita T1", dest: "T-CAT (Nihonbashi Hakozaki)", time: "55 – 80 min", fare: "¥3,100", firstLast: "7:25 / 23:05" },
  { airport: "Narita T1", dest: "Hotel stop: Keio Plaza Hotel (Shinjuku)", time: "1 h 40 – 2 h 10 min", fare: "¥3,600", firstLast: "7:45 / 20:40" },
  { airport: "Narita T1", dest: "Hotel stop: Imperial Hotel (Hibiya)", time: "1 h 30 – 1 h 55 min", fare: "¥3,600", firstLast: "7:25 / 20:45" },
  { airport: "Haneda T3", dest: "Shinjuku Station / Keio Dept. Store", time: "40 – 55 min", fare: "¥1,400", firstLast: "6:15 / 23:40 (67 a day)" },
  { airport: "Haneda T3", dest: "Tokyo Station (Yaesu North, Tekko Bldg)", time: "55 min", fare: "¥1,200", firstLast: "8:00 / 16:00 (6 a day)" },
  { airport: "Haneda T3", dest: "Ikebukuro Station West Exit", time: "50 – 70 min", fare: "¥1,400", firstLast: "8:30 / 22:40" },
  { airport: "Haneda T3", dest: "T-CAT (Nihonbashi Hakozaki)", time: "35 – 60 min", fare: "¥1,000", firstLast: "11:25 / 23:15" },
  { airport: "Haneda T3", dest: "Hotel stop: Keio Plaza Hotel (Shinjuku)", time: "53 – 70 min", fare: "¥1,400", firstLast: "6:45 / 22:20" },
  { airport: "Haneda T3", dest: "Late-night access bus → Shinjuku Station", time: "28 – 38 min", fare: "¥2,800", firstLast: "0:20 / 2:20 (4 a night)" },
];

/** The train figures come from the sister guides, with the dates they were read there. */
const TRAIN_CHECKED = checkedLabel("2026-11-03"); // skyliner-vs-nex: keisei.co.jp, jreast.co.jp
const HANEDA_TRAIN_CHECKED = checkedLabel("2026-10-25"); // tokyo-airport-transfer: Keikyu, Tokyo Monorail

/** Route-by-route summary: the answer to "how much and how long" in one table. */
const routeRows = [
  { route: "In short: Shinjuku ¥3,600 from Narita, ¥1,400 from Haneda", adult: "Narita ¥2,300–3,600; Haneda ¥1,000–1,400", child: "Half the adult fare", time: "Narita 1 h 15 – 1 h 45; Haneda 40 – 55 min", checked: checkedLabel(DEC_ISO) },
  { route: "Narita → Shinjuku Station / Keio Dept. Store", adult: "¥3,600", child: "¥1,800", time: "1 h 45 min (T1 10:35 → 12:20)", checked: TODAY },
  { route: "Narita → Shinjuku Tokyu Kabukicho Tower", adult: "¥3,600", child: "¥1,800", time: "1 h 40 – 1 h 55 min (T1 19:40 → 21:20, 10:20 → 12:15)", checked: RECHECKED },
  { route: "Narita → Tokyo Station (Yaesu North)", adult: "¥3,100", child: "¥1,550", time: "1 h 40 min (T1 7:25 → 9:05)", checked: TODAY },
  { route: "Narita → Shibuya", adult: "¥3,600", child: "¥1,800", time: "See the line timetable", checked: CHECKED },
  { route: "Narita → Ikebukuro / Mejiro", adult: "¥3,100–3,600", child: "¥1,550–1,800", time: "See the line timetable", checked: RECHECKED },
  { route: "Narita → Ikebukuro (LCB line)", adult: "¥2,300", child: "¥1,150", time: "See the line timetable", checked: RECHECKED },
  { route: "Narita → Ginza / Hibiya area", adult: "¥3,100–3,600", child: "¥1,550–1,800", time: "See the line timetable", checked: RECHECKED },
  { route: "Narita → Tokyo Disney Resort", adult: "¥2,900", child: "¥1,450", time: "About 1 h 05 min (T3 7:50 → Tokyo Disneyland 8:56)", checked: `Fare ${RECHECKED}; time ${CHECKED}` },
  { route: "Haneda → Shinjuku / Nakano area", adult: "¥1,400", child: "¥700", time: "40 min (T1 11:35 → Shinjuku Station 12:15)", checked: TODAY },
  { route: "Haneda → Tokyo Station (Yaesu North)", adult: "¥1,200", child: "¥600", time: "40 min (T1 8:15 → 8:55)", checked: TODAY },
  { route: "Haneda → Shibuya area", adult: "¥1,300", child: "¥650", time: "See the line timetable", checked: CHECKED },
  { route: "Haneda → Tokyo Disney Resort", adult: "¥1,300", child: "¥650", time: "See the line timetable", checked: RECHECKED },
  { route: "Haneda late-night access bus → Shinjuku / Ikebukuro", adult: "¥2,800", child: "¥1,400", time: "28 min to Shinjuku Station (T3 0:20 → 0:48)", checked: TODAY },
];

/** Bus against the airport trains — train figures reused from the sister guides. */
const compareRows = [
  { option: "In short", leg: "Narita / Haneda → central Tokyo", time: "Train faster to a station; bus door-to-door to a hotel stop", fare: "Bus ¥3,100–3,600 Narita, ¥1,200–1,400 Haneda", change: "Bus none; train often one", checked: "Rows below" },
  { option: "Airport Limousine Bus", leg: "Narita → Shinjuku", time: "1 h 20 – 1 h 45 min on the timetable", fare: "¥3,600", change: "None — hotel and station stops", checked: `limousinebus.co.jp, ${checkedLabel(DEC_ISO)}` },
  { option: "Airport Limousine Bus", leg: "Narita → Tokyo Station", time: "1 h 15 – 1 h 40 min on the timetable", fare: "¥3,100", change: "None", checked: `limousinebus.co.jp, ${checkedLabel(DEC_ISO)}` },
  { option: "Narita Express (N'EX)", leg: "Narita → Tokyo Station / Shinjuku", time: "From 53 min to Tokyo Station; no single Shinjuku time published", fare: "¥3,140 Tokyo; ¥3,330 Shinjuku", change: "None to its stops", checked: `jreast.co.jp, ${TODAY}` },
  { option: "Keisei Skyliner", leg: "Narita T2·3 → Nippori / Ueno", time: "36 min to Nippori, 41 to Ueno", fare: "¥2,580 (¥2,310 online)", change: "JR or subway change for the west side", checked: `keisei.co.jp, ${TRAIN_CHECKED}` },
  { option: "Airport Limousine Bus", leg: "Haneda T3 → Shinjuku", time: "40 – 55 min on the timetable", fare: "¥1,400", change: "None", checked: `limousinebus.co.jp, ${checkedLabel(DEC_ISO)}` },
  { option: "Keikyu Airport Line", leg: "Haneda T3 → Shinagawa / Shinjuku", time: "11 min to Shinagawa; 30 min to Shinjuku", fare: "¥330 to Shinagawa", change: "One change for Shinjuku", checked: `Keikyu, ${HANEDA_TRAIN_CHECKED}` },
  { option: "Tokyo Monorail", leg: "Haneda → Hamamatsucho", time: "13 min", fare: "¥520", change: "Change to the Yamanote Line", checked: `Tokyo Monorail, ${HANEDA_TRAIN_CHECKED}` },
];

const naritaRows = [
  {
    route: "Shinjuku area (station, Keio department store, the Shinjuku hotels)",
    adult: "¥3,600",
    child: "¥1,800",
    note: "The biggest route, with the most hotel stops of any",
  },
  {
    route: "Shibuya",
    adult: "¥3,600",
    child: "¥1,800",
    note: "Same fare as Shinjuku; a separate Shibuya (LCB) line also runs",
  },
  {
    route: "Ikebukuro / Mejiro",
    adult: "¥3,100–3,600",
    child: "¥1,550–1,800",
    note: "The fare depends on the stop — Sunshine City is at the top of the band",
  },
  {
    route: "Hibiya / Ginza area",
    adult: "¥3,100–3,600",
    child: "¥1,550–1,800",
    note: "Also stop-dependent",
  },
  {
    route: "Tokyo Station (Yaesu North exit, Tekko Building)",
    adult: "¥3,100",
    child: "¥1,550",
    note: "The cheapest central-Tokyo Narita fare",
  },
  {
    route: "Tokyo City Air Terminal (T-CAT), Tokyo Station, Nihonbashi",
    adult: "¥3,100",
    child: "¥1,550",
    note: "T-CAT is the Nihonbashi Hakozaki hub the network is built around",
  },
  {
    route: "Tokyo Disney Resort area",
    adult: "¥2,900",
    child: "¥1,450",
    note: "The cheapest Narita route of all, and the one with no realistic train rival",
  },
  {
    route: "Haneda Airport",
    adult: "¥3,600",
    child: "¥1,800",
    note: "Airport to airport, for a trip that lands at one and leaves from the other",
  },
];

const hanedaRows = [
  {
    route: "Shinjuku / Nakano area",
    adult: "¥1,400",
    child: "¥700",
    note: "Buses towards the airport do not call at the Shinjuku west exit — use Busta Shinjuku",
  },
  {
    route: "Shibuya area",
    adult: "¥1,300",
    child: "¥650",
    note: "No reservation for the airport-bound direction; pay into the farebox on boarding",
  },
  {
    route: "Tokyo Disney Resort area",
    adult: "¥1,300",
    child: "¥650",
    note: "Bookable on the reservation site",
  },
  {
    route: "Tokyo Station (Yaesu North exit, Tekko Building)",
    adult: "¥1,200",
    child: "¥600",
    note: "The shortest run into the middle of the city (child fare read on 9 Nov 2026)",
  },
  {
    route: "Tokyo City Air Terminal (T-CAT / Nihonbashi Hakozaki)",
    adult: "¥1,000–1,200",
    child: "¥500–600",
    note: "The band depends on the stop and the service",
  },
  {
    route: "Late-night / early-morning access bus",
    adult: "¥2,800",
    child: "¥1,400",
    note: "A separate product from the daytime bus, at exactly double the Shinjuku fare (child fare read on 9 Nov 2026)",
  },
];

const passRows = [
  { pass: "Narita: 1 one-way bus + Tokyo Subway 24-hour ticket", adult: "¥4,200", child: "¥2,100" },
  { pass: "Narita: 2 one-way buses + Tokyo Subway 48-hour ticket", adult: "¥7,500", child: "¥3,750" },
  { pass: "Narita: 2 one-way buses + Tokyo Subway 72-hour ticket", adult: "¥8,000", child: "¥4,000" },
  { pass: "Haneda: 1 one-way bus + Tokyo Subway 24-hour ticket", adult: "¥2,300", child: "¥1,150" },
  { pass: "Haneda: 2 one-way buses + Tokyo Subway 48-hour ticket", adult: "¥4,100", child: "¥2,050" },
  { pass: "Haneda: 2 one-way buses + Tokyo Subway 72-hour ticket", adult: "¥4,600", child: "¥2,300" },
];

const whoFor = [
  {
    title: "Take the bus if…",
    desc: `Your bags are the problem. Two checked pieces per person go in the hold, each up to 50 × 60 × 120 cm and 30 kg, and you do not touch them again until your stop. No Tokyo airport train offers that, and no Tokyo station makes it easy to do without. Baggage rule read off limousinebus.co.jp on ${CHECKED}.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="7" width="16" height="13" rx="2" />
        <path d="M9 7V4h6v3" />
        <path d="M9 11v5M15 11v5" />
      </svg>
    ),
  },
  {
    title: "Take the bus if…",
    desc: "Your hotel is a named stop. The Shinjuku, Ikebukuro, Ginza and Shibuya routes call at individual hotels rather than only at stations, so the ride ends at your door instead of at a concourse with a suitcase and a map. The operator's own route page lists every stop on the line.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Take the train instead if…",
    desc: "You are travelling light and the clock matters. The bus sits in the same expressway traffic as everyone else, and the Narita run is 90 minutes to two hours against a train that is far more predictable. Our Tokyo airport transfer guide puts the trains, the bus and a taxi side by side on time and price.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Find your stop before you compare fares",
    desc: `The limousine bus has no single fare per airport — it has a fare per route, and from Narita they run from ¥2,900 to the Disney resort up to ¥3,600 to Shinjuku, Shibuya or Haneda. Two Ikebukuro stops on the same line can differ by ¥500. Look up the stop nearest your hotel first; the number follows from that. Fares read on ${CHECKED}.`,
  },
  {
    title: "Check whether your route is reserved or unreserved",
    desc: "This is the step people skip. Some routes have reserved seating and some are unreserved, and the operator states that it can differ by direction on the same line — the Shibuya⇔Haneda line, for instance, takes no reservation towards the airport and you pay into the farebox as you board. Reserved routes are the ones worth booking.",
  },
  {
    title: "Book from one month out, up to five minutes before departure",
    desc: `Reservations on the operator's own Limousine Web open at midnight one month before your travel date and stay open until five minutes before the departure time. There is no sell-out cliff like a timed museum ticket, but a peak-season Shinjuku bus is a seat you would rather have than hope for. Read on ${CHECKED}.`,
  },
  {
    title: "Or buy a QR code and skip the counter entirely",
    desc: "On a reseller the ticket is a QR code on your phone, bought in English on a foreign card before you fly, and scanned as you board instead of exchanged for a paper ticket at the arrivals-floor counter. Klook's Narita and Haneda listings both work that way; check the cancellation window shown for your own date before you pay, because it is set per listing rather than by the bus company.",
  },
  {
    title: "If there is no bus left, look at the access bus, not a taxi",
    desc: `Haneda has a separate late-night and early-morning service at ¥2,800 — four departures from Terminal 3 at 0:20, 1:00, 1:40 and 2:20, and early buses the other way from Ikebukuro at 3:35, Higashi-Shinjuku at 3:50 and Busta Shinjuku at 4:00. It is double the daytime Shinjuku fare and a fraction of a night taxi. Times read on ${CHECKED}.`,
  },
];

const faqItems = [
  {
    q: "How much is the Limousine Bus from Narita / Haneda?",
    a: `There is no single fare — the Airport Limousine prices each route separately. From Narita an adult pays ¥3,600 to the Shinjuku area (child ¥1,800) and ¥3,100 to Tokyo Station (child ¥1,550); from Haneda it is ¥1,400 to Shinjuku (child ¥700) and ¥1,200 to Tokyo Station (child ¥600) — those four re-read on the operator's timetables on ${checkedLabel(DEC_ISO)}. Other Narita routes run from ¥2,900 to the Tokyo Disney Resort up to ¥3,600 to Shibuya or Haneda Airport, with ¥3,100–3,600 to Ikebukuro/Mejiro and Hibiya/Ginza depending on the stop; other Haneda routes are ¥1,300 to Shibuya or the Disney resort and ¥1,000–1,200 to T-CAT (read on ${CHECKED}). Child fares are half the adult fare on every route.`,
  },
  {
    q: "How long does the Airport Limousine Bus take from Narita and Haneda?",
    a: `On the operator's own timetables, read on ${checkedLabel(DEC_ISO)}: Narita Terminal 1 to Shinjuku Station is 1 hour 20 to 1 hour 45 minutes and to Tokyo Station Yaesu North 1 hour 15 to 1 hour 40; Haneda Terminal 3 to Shinjuku Station is 40 to 55 minutes and to Tokyo Station 55 minutes. Hotel stops take longer — 1 hour 40 to 2 hours 10 from Narita to the Keio Plaza Hotel. The operator calls these times estimates; allow longer in the 7–9am and 5–8pm expressway peaks.`,
  },
  {
    q: "Do you need to book the Limousine Bus in advance?",
    a: `Not always, but on a reserved route a booking is what guarantees the seat. On the operator's own Limousine Web, reserved routes open for booking at midnight one month before your travel date and close five minutes before departure (read on ${CHECKED}). At the airport, the counters and ticket machines take cash, credit cards and transport IC cards. A reseller such as Klook sells the Narita and Haneda buses in English with a foreign card and a QR code. Some routes are unreserved — there you buy a time-designated boarding pass on the day and queue at the stop — so check your route before you rely on a booking.`,
  },
  {
    q: "Limousine Bus or train — which is better from Narita and Haneda?",
    a: "The bus wins on luggage and on transfers; the train wins on time and predictability. From Narita the bus is 1 hour 15 to 1 hour 45 to Tokyo Station or Shinjuku on the timetable and ¥3,100–3,600, and it shares the expressway with rush hour; the Narita Express reaches Tokyo Station in as little as 53 minutes for ¥3,140 but leaves you at a station with your cases. The rule of thumb that holds up: if you can carry everything you brought up a flight of stairs without stopping, take the train. If you cannot, take the bus. Our Tokyo airport transfer guide compares all of them, including the taxi.",
  },
  {
    q: "How much luggage can you take on the limousine bus?",
    a: `Two pieces of checked baggage per person into the hold, each no larger than 50 × 60 × 120 cm and up to 30 kg, plus up to 10 kg of hand luggage in the cabin. Cash, precious metals, jewellery, securities, art and fragile items such as watches, cameras, laptops and glassware must not go in checked baggage, and explosives, flammables and corrosives are not carried at all. The operator can refuse baggage whose quantity or size would hold up the service, and handling can differ on jointly operated routes. Baggage rules read off limousinebus.co.jp on ${CHECKED}.`,
  },
  {
    q: "Where does the Tokyo airport limousine bus go?",
    a: `To hotels and hubs rather than only to stations — which is the whole point of it. From Narita there are lines to the Shinjuku area, Shibuya, Ikebukuro/Mejiro, the Hibiya/Ginza area, Tokyo Station's Yaesu North exit, the Tokyo City Air Terminal at Nihonbashi Hakozaki, the Shiba/Shiodome/Odaiba/Ariake side of the bay, Kichijoji, Shin-Urayasu, the Tokyo Disney Resort and Haneda Airport. Haneda adds Toyosu, Kichijoji, Shakujii-koen/Wakoshi, Takao/Hachioji/Hino and the Kameari/Koiwa/Ichinoe/Kasai line. Each line's own page lists every stop on it; routes read on ${CHECKED}.`,
  },
  {
    q: "Does the airport limousine bus run late at night?",
    a: `From Haneda, yes. The last daytime bus to Shinjuku leaves Terminal 3 at 23:40 (timetable for ${DEC_ISO}); after that Haneda has a dedicated late-night and early-morning access bus, which is a separate product from the daytime limousine. Four buses leave Terminal 3 at 0:20, 1:00, 1:40 and 2:20, reaching Shinjuku Station west exit at 0:48, 1:38, 2:18 and 2:58 and continuing to Busta Shinjuku, Higashi-Shinjuku and Ikebukuro east exit. In the other direction the early buses leave Ikebukuro east at 3:35, Higashi-Shinjuku at 3:50 and Busta Shinjuku at 4:00. The fare is ¥2,800, exactly double the ¥1,400 daytime Shinjuku fare — and still far below a night taxi. The operator publishes this service for Haneda only; there is no Narita equivalent on the limousine network, where the last Shinjuku bus left Terminal 1 at 23:05 on ${DEC_ISO}. Late-night departures re-read on ${DEC_ISO}; early buses read on ${CHECKED}.`,
  },
  {
    q: "Is the Limousine & Subway Pass worth it?",
    a: `From Narita, usually yes; from Haneda, barely. The Tokyo Subway Ticket costs ¥1,000, ¥1,500 and ¥2,000 for 24, 48 and 72 hours on its own. Two one-way Narita buses to Shinjuku are ¥7,200, so the ¥8,000 Narita bundle adds a 72-hour subway ticket for ¥800 and the ¥7,500 version adds a 48-hour one for ¥300 — both real discounts. From Haneda, ¥2,300 against a ¥1,400 Shinjuku bus leaves ¥900 for a ¥1,000 ticket, and the two-way Haneda bundles save about ¥200. Buy the Haneda version for the single checkout rather than the money. Pass prices read off limousinebus.co.jp on ${CHECKED}; subway prices are the official Tokyo Metro figures in our Tokyo Subway Ticket guide.`,
  },
  {
    q: "Can you take a child or a pushchair on the limousine bus?",
    a: "Yes. Every route publishes a child fare at half the adult fare, and Klook's Haneda listing states that children aged 0–5 travel free if they do not occupy a separate seat, with a child ticket required if they do. The same listing describes the vehicle as wheelchair-accessible and says a foldable wheelchair or pushchair may be brought along. With a pushchair and bags in the hold, the bus is usually the least painful arrival of the three options.",
  },
  {
    q: "What about the limousine bus from Haneda — is it better than the train there too?",
    a: "Haneda changes the question, because the trains are quick and cheap from there as well. The bus is ¥1,200–1,400 to central Tokyo and around forty minutes to Shinjuku on the timetable, so it is competing on comfort rather than on price. The case for it at Haneda is a hotel on the route, a pushchair, or an arrival too late for the trains — and the last of those has its own ¥2,800 access bus.",
  },
  {
    q: "Is there a limousine bus between Narita and Haneda?",
    a: `Yes. The Airport Limousine runs a direct Narita Airport ⇔ Haneda Airport line at ¥3,600 for an adult and ¥1,800 for a child, for a trip that lands at one Tokyo airport and leaves from the other (fare read off limousinebus.co.jp on ${CHECKED}). Klook sells the same airport-to-airport coach as a separate listing; check the listing for your date for the price and the cancellation window.`,
  },
  {
    q: "Is there a cheaper bus than the limousine from Narita to Ikebukuro?",
    a: `On the same operator's site, yes: the Ikebukuro (LCB) line from Narita is ¥2,300 for an adult and ¥1,150 for a child, against ¥3,100–3,600 on the regular Ikebukuro/Mejiro line, whose fare depends on the stop. The LCB line serves fewer stops, so check that it reaches the one you need. Fares read off limousinebus.co.jp on ${RECHECKED}.`,
  },
  {
    q: "Are there youth or senior discounts on the limousine bus?",
    a: `No longer. The operator's Narita–Shinjuku line page states that youth and senior discounts ended on 30 June 2022. What remains is the child fare — half the adult fare, for children aged 6 to under 12 — and a discounted fare for passengers with a disability certificate. A preschool child held on your lap rides free; one in their own seat needs a child ticket. Read on limousinebus.co.jp on ${RECHECKED}.`,
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated("/guides/transport/tokyo-airport-limousine-bus") },
});

// 27 Nov 2026 (C02): Bing's queries are "airport limousine bus", "airport limousine tokyo",
// "limousine bus tokyo" — the title opens with the exact phrase and the lowest published fare
// (¥1,000, Haneda ⇔ Toyosu / T-CAT). The four main fares were re-read on limousinebus.co.jp
// (line pages Narita-Shinjuku, Narita-Tokyo, Haneda-Shinjuku, Haneda-Tokyo) on FARES_ISO.
// 7 Dec 2026 (task-jtk-20261207-03): Bing "limousine bus tokyo" at 6.0 — title = H1 = og:title =
// headline = breadcrumb name, with Narita and Haneda in the title for the airport-qualified queries.
const TITLE = "Airport Limousine Bus Tokyo: Narita & Haneda Fares 2026";
const DESC =
  "Airport Limousine Bus Tokyo: Narita to Shinjuku ¥3,600 (1h20–1h45), Tokyo Station ¥3,100; Haneda to Shinjuku ¥1,400 (40–55 min). When to book ahead.";

export default function TokyoAirportLimousineBusPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/transport/tokyo-airport-limousine-bus" />
        {hreflangLinks("/guides/transport/tokyo-airport-limousine-bus")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/transport/tokyo-airport-limousine-bus" />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.slice(0, 5).map((item) => ({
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
            __html: articleJsonLd({
              route: "/guides/transport/tokyo-airport-limousine-bus",
              headline: TITLE,
              description: DESC,
              updated,
            }),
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
                { "@type": "ListItem", position: 3, name: "Transport", item: "https://www.japan-travel-kit.com/guides/transport" },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Airport Limousine Bus Tokyo",
                  item: "https://www.japan-travel-kit.com/guides/transport/tokyo-airport-limousine-bus",
                },
              ],
            }),
          }}
        />
      </Head>

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides/transport" className={styles.breadLink}>Transport</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Airport Limousine Bus Tokyo</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Airport Limousine Bus Tokyo: <br />Narita &amp; Haneda Fares 2026
          </h1>
          <p className={styles.heroSubtitle}>
            The bus that takes your suitcases off you and stops at the hotel door. Every
            route&apos;s fare, what the timetable says it takes, and the rules worth knowing
            before you book.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official fares, dated", "Every route listed"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Disclosure */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Answer first: the fare and time question, settled in one paragraph. */}
        <p className={styles.bodyText} style={{ fontSize: "1.05rem" }}>
          The <strong>Airport Limousine Bus</strong> from <strong>Narita</strong> costs{" "}
          <strong>¥3,600 and takes 1 h 20 – 1 h 45 to Shinjuku Station</strong>,{" "}
          <strong>¥3,100 and 1 h 15 – 1 h 40 to Tokyo Station</strong>, and ¥3,600 and 1 h 30 – 2 h 10 to
          hotel stops such as the Imperial Hotel or the Keio Plaza (adult, one way; children half). From{" "}
          <strong>Haneda</strong> the same bus costs <strong>¥1,400 and takes 40 – 55 minutes to Shinjuku</strong>,{" "}
          <strong>¥1,200 and 55 minutes to Tokyo Station</strong>, and ¥1,400 and 53 – 70 minutes to the Keio
          Plaza Hotel, on the operator&apos;s timetables at limousinebus.co.jp checked on {DEC_ISO}. A seat can be
          booked from one month ahead up to five minutes before departure — the first and last buses, the
          Haneda night bus and what to book before you land follow below.
        </p>

        {/* P01 (11 Dec 2026): Simbye-first eSIM line before the first heading; no eSIM link sat above it. */}
        <EsimQuickLine />
        {/* P01 (13 Dec 2026): arrival block (eSIM + airport transfer) before the first heading. */}
        <ArrivalQuickBlock airportTaxi />

        {/* 4 Dec 2026: airport × stop table, conclusion row first. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>At a glance</span>
          <h2 className={styles.sectionTitle}>How Much Is the Limousine Bus from Narita / Haneda?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>¥3,100–3,600 from Narita and ¥1,000–1,400 from Haneda for an adult, one way</strong>, depending
            on the stop; the run is 55 minutes to 2 hours 10 from Narita and 35 to 70 minutes from Haneda on the
            timetable. Route by route, with the first and last bus:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Airport", "To", "Timetable time", "Adult fare", "First / last bus"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}><strong>In short</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>Shinjuku or Tokyo Station</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>Narita 1 h 15 – 1 h 45; Haneda 40 – 55 min</strong></td>
                    <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}><strong>Narita ¥3,100–3,600; Haneda ¥1,200–1,400</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>Narita 7:15–23:05; Haneda 6:15–23:40, then night buses</strong></td>
                  </tr>
                  {timetableRows.map((row) => (
                    <tr key={`${row.airport}-${row.dest}`}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.dest}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.firstLast}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {DEC_ISO}</strong> — official site{" "}
            <a href="https://www.limousinebus.co.jp/en/" target="_blank" rel="noopener noreferrer">https://www.limousinebus.co.jp/en/</a>,
            timetables:{" "}
            <a href={`${LB_TT}Narita-Shinjuku/`} target="_blank" rel="noopener noreferrer">Narita–Shinjuku</a>,{" "}
            <a href={`${LB_TT}Narita-Tokyo/`} target="_blank" rel="noopener noreferrer">Narita–Tokyo Station</a>,{" "}
            <a href={`${LB_TT}Narita-Ikebukuro/`} target="_blank" rel="noopener noreferrer">Narita–Ikebukuro</a>,{" "}
            <a href={`${LB_TT}Narita-TCAT/`} target="_blank" rel="noopener noreferrer">Narita–T-CAT</a>,{" "}
            <a href={`${LB_TT}Narita-Ginza/`} target="_blank" rel="noopener noreferrer">Narita–Ginza/Hibiya</a>,{" "}
            <a href={`${LB_TT}Haneda-Shinjuku/`} target="_blank" rel="noopener noreferrer">Haneda–Shinjuku (with the late-night bus)</a>,{" "}
            <a href={`${LB_TT}Haneda-Tokyo/`} target="_blank" rel="noopener noreferrer">Haneda–Tokyo Station</a>,{" "}
            <a href={`${LB_TT}Haneda-Ikebukuro/`} target="_blank" rel="noopener noreferrer">Haneda–Ikebukuro</a>,{" "}
            <a href={`${LB_TT}Haneda-TCAT/`} target="_blank" rel="noopener noreferrer">Haneda–T-CAT</a> (limousinebus.co.jp).
            Times are the shortest and longest scheduled runs that day; the operator calls them estimates, and the
            expressway peaks can add more. Narita times are from Terminal 1 (Terminal 2 departures leave 5 minutes
            earlier), Haneda times from Terminal 3, the international terminal. First and last bus are departure times
            from that terminal on the timetable for {DEC_ISO}.
          </p>
        </section>

        <KlookTripPrep
          label="Book before you land"
          heading="Book Before You Land: Bus Seat, Train, Subway Pass, eSIM, Luggage"
          intro="The bus fare and time are settled above; these are the things to have on your phone before the plane lands — the bus as a QR code, the train if you would rather rail it, the subway days after, data at the kerb and a luggage service for the day the bus does not suit. Klook prices change by date, so check the listing for your date."
          items={[...limousineBusBookBeforeLand, luggageDeliveryCards.limousineBus]}
        />

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Narita fares</p>
                <p className={styles.verdictStatValue}>¥2,900–3,600 adult</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Haneda fares</p>
                <p className={styles.verdictStatValue}>¥1,000–1,400 adult</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Journey time</p>
                <p className={styles.verdictStatValue}>Narita 1h15–1h45, Haneda 40–55 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Luggage in the hold</p>
                <p className={styles.verdictStatValue}>2 bags, 30 kg each</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> the Tokyo airport limousine bus has a fare per route, not a
              fare per airport. From <strong>Narita</strong> an adult pays <strong>¥3,600</strong> to
              the Shinjuku area or Shibuya, <strong>¥3,100</strong> to Tokyo Station or the Tokyo City
              Air Terminal and <strong>¥2,900</strong> to the Tokyo Disney Resort; from{" "}
              <strong>Haneda</strong> the same network is <strong>¥1,200–1,400</strong> into central
              Tokyo. Children travel at half fare. The timetable books Narita Terminal 1 into Tokyo
              Station in <strong>1 hour 15 to 1 hour 40</strong> and Haneda Terminal 3 into Shinjuku in{" "}
              <strong>40 to 55 minutes</strong>, traffic permitting. You get{" "}
              <strong>two checked bags of up to 30 kg</strong> in the hold, which is the real reason
              to choose it over a train. Some routes need a reserved seat and some do not — check
              yours before you queue. Fares and times re-read on limousinebus.co.jp on {DEC_ISO}; the
              baggage rule on {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={naritaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check the Narita bus on Klook →
              </KlookLink>
              <KlookLink href={hanedaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                The Haneda bus →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What Is the Tokyo Airport Limousine Bus?</h2>
          <p className={styles.bodyText}>
            &quot;Limousine bus&quot; is a brand, not a vehicle class — it is the Airport Limousine
            network run by Airport Transport Service, and the bus is a normal coach with a luggage
            hold. What it sells is not speed. It is the two things a train cannot offer: your
            suitcases disappear into the hold at the terminal kerb and come back out at your stop,
            and on the big routes that stop is a named hotel rather than a station concourse.
          </p>
          <p className={styles.bodyText}>
            That makes this a decision about what you are carrying, not about minutes. This page
            covers the bus and only the bus — every route&apos;s fare, what the published timetable
            says the ride takes, the baggage limits, when a seat has to be reserved, and the separate
            late-night service at Haneda. If you have not yet decided between bus, train and taxi,
            start with our{" "}
            <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport transfer guide</Link>,
            which compares all of them including the Skyliner and the Narita Express.
          </p>
        </section>

        {/* Route-by-route fare and time */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Fares and times</span>
          <h2 className={styles.sectionTitle}>How Much Is the Airport Limousine Bus to Shinjuku?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>¥3,600 from Narita and ¥1,400 from Haneda for an adult (children ¥1,800 and ¥700),
            and the same fare whichever Shinjuku stop you get off at</strong> — Shinjuku Station, Busta
            Shinjuku or a hotel such as the Keio Plaza, Hilton Tokyo or Park Hyatt. After midnight the
            Haneda access bus to Shinjuku is ¥2,800. All re-read on the official timetables on {DEC_ISO}.
            Every main route, Shinjuku and the rest, from the operator&apos;s own line and timetable pages:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Adult", "Child", "Timetable time", "Checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.child}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.8rem", whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {FARES_ISO}</strong> for the four adult fares Narita → Shinjuku ¥3,600,
            Narita → Tokyo Station ¥3,100, Haneda → Shinjuku ¥1,400 and Haneda → Tokyo Station ¥1,200, on the
            official line pages (
            <a href="https://www.limousinebus.co.jp/en/line/detail/Haneda-Tokyo/" target="_blank" rel="noopener noreferrer">limousinebus.co.jp/en/line/detail/Haneda-Tokyo/</a>
            and the three sister pages). Times and the late-night row: {TODAY_ISO}, on the official timetables:{" "}
            <a href={LB_URL_NARITA_SHINJUKU} target="_blank" rel="noopener noreferrer">Narita–Shinjuku</a>,{" "}
            <a href={LB_URL_NARITA_TOKYO} target="_blank" rel="noopener noreferrer">Narita–Tokyo Station</a>,{" "}
            <a href={LB_URL_HANEDA_SHINJUKU} target="_blank" rel="noopener noreferrer">Haneda–Shinjuku</a>,{" "}
            <a href={LB_URL_HANEDA_TOKYO} target="_blank" rel="noopener noreferrer">Haneda–Tokyo Station</a>;
            other rows carry their own date. Source: limousinebus.co.jp line and timetable pages. The times are single scheduled
            departures, which the operator calls estimates for reference only — the same route can
            run longer in the morning and evening expressway peaks. &quot;See the line timetable&quot;
            means the official pages checked do not give one representative time for that route.
            Late-night service is Haneda only: four access buses leave Terminal 3 at 0:20, 1:00, 1:40
            and 2:20 ({RECHECKED}), and the early buses to the airport leave Ikebukuro east exit at
            3:35. The official sources checked do not show a late-night limousine from Narita. Going
            to the parks first? The{" "}
            <Link href="/guides/attractions/tokyo-disney-tickets">Tokyo Disney tickets guide</Link>{" "}
            covers the dated park tickets the Disney resort bus drops you next to, and our{" "}
            <Link href="/guides/attractions/tokyo-disney-hotels">Tokyo Disney hotels</Link> guide lists which
            Disney and Official Hotels are stops on the Haneda and Narita lines (MiraCosta, Disney Ambassador,
            Hilton Tokyo Bay and more).
          </p>
        </section>

        {/* Bus vs trains */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Bus vs train</span>
          <h2 className={styles.sectionTitle}>Limousine Bus or Train: Which Is Better from Narita and Haneda?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>To a station, the train; to a hotel that is a bus stop, often the bus.</strong> The
            N&apos;EX reaches Tokyo Station in as little as 53 minutes for ¥3,140 and the Skyliner Ueno in 41
            for ¥2,580, against the bus&apos;s 1 h 15 – 1 h 40 to Tokyo Station for ¥3,100. But the train
            stops at the station: add the walk or the change, plus a taxi or another line with your cases,
            and the bus&apos;s 1 h 40 – 2 h 10 from Narita Terminal 1 to the Keio Plaza Hotel door (bus times
            checked {DEC_ISO}) is no longer far behind. Off-peak and travelling light, the train wins;
            with two cases each and a hotel on the stop list, the bus does. Side by side:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Route", "Time", "Adult fare", "Change", "Source, checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={`${row.option}-${row.leg}`}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.option}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.change}</td>
                      <td style={{ fontSize: "0.8rem" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {DEC_ISO}</strong> for the bus rows (
            <a href={LB_URL_NARITA_SHINJUKU} target="_blank" rel="noopener noreferrer">https://www.limousinebus.co.jp/en/timetable/detail/Narita-Shinjuku/</a>
            and the sister timetables); {TODAY_ISO} for the N&apos;EX row (
            <a href="https://www.jreast.co.jp/en/multi/nex/tickets/" target="_blank" rel="noopener noreferrer">jreast.co.jp</a>);
            the other train rows keep the date in their last column.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The bus suits you if you have <strong>large luggage</strong> (two pieces of up to 30 kg
            each go in the hold), if your <strong>hotel is a named stop</strong> on the Shinjuku,
            Ikebukuro or Ginza routes, or if you want <strong>no change</strong> between the terminal
            and the door — with a pushchair, children or after a long-haul flight. A train suits you
            if you travel light and the arrival time matters, because it is not in road traffic. The{" "}
            <Link href="/guides/transport/skyliner-vs-nex">Skyliner vs N&apos;EX guide</Link> settles
            which train, and the{" "}
            <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport transfer guide</Link>{" "}
            adds the taxi and the door-to-door options. If you have not booked a room yet,{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo">where to stay in Tokyo</Link>{" "}
            compares the areas the bus serves.
          </p>
        </section>

        <KlookTripPrep
          label="Before you land"
          heading="Which Hotel and Subway Pass Go with the Bus?"
          intro="The bus seat, the subway pass for the days after, a hotel on a route that stops at its door, and data that works at the kerb. Klook prices change by date, so check the listing for your date."
          items={limousineBusTripPrep}
        />

        {/* Narita fares */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Narita fares</span>
          <h2 className={styles.sectionTitle}>What Does Each Narita Limousine Bus Route Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            There is no one Narita fare. The operator prices each line separately, and two stops on
            the same line can differ — which is why the single &quot;¥3,200 from Narita&quot; figure
            that circulates is wrong for most routes. Adult one-way fares, with the child fare at
            half:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route from Narita", "Adult", "Child", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {naritaRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.child}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Every fare above read off the operator&apos;s own line pages at limousinebus.co.jp on{" "}
            {CHECKED}, and subject to change — confirm when you book. Lines also run to Kichijoji,
            Shin-Urayasu and the Shiba/Shiodome/Odaiba/Ariake side of the bay; discounted fares for
            passengers with a disability certificate are published on each line page.
          </p>
        </section>

        {/* Haneda fares */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Haneda fares</span>
          <h2 className={styles.sectionTitle}>What Does Each Haneda Limousine Bus Route Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Haneda is close enough to the city that the whole network costs roughly a third of the
            Narita equivalent. That changes the argument: at Narita the bus is price-competitive with
            the trains, while at Haneda it is competing on comfort.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route from Haneda", "Adult", "Child", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hanedaRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.child}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Read off limousinebus.co.jp on {CHECKED}. A dash means the figure is not published on the
            line page checked, not that the fare does not exist. Haneda lines also serve Toyosu,
            Kichijoji, Shakujii-koen/Wakoshi, Takao/Hachioji/Hino and the
            Kameari/Koiwa/Ichinoe/Kasai route. For moving around once you are in town, our{" "}
            <Link href="/guides/transport/tokyo-transportation">getting around Tokyo guide</Link>{" "}
            covers the lines and the IC cards.
          </p>
        </section>

        {/* Journey time */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Journey time</span>
          <h2 className={styles.sectionTitle}>How Long Does the Airport Limousine Bus Take?</h2>
          <p className={styles.bodyText}>
            <strong>About 1 hour 40 minutes to 1 hour 55 minutes from Narita to Tokyo Station or
            Shinjuku, and about 40 minutes from Haneda to Shinjuku</strong>, on the published
            timetable and before traffic. On {RECHECKED} the Narita Terminal 1 timetable showed 10:35
            → Shinjuku Station 12:20 and 7:25 → Tokyo Station 9:05. Three pairs
            straight off the operator&apos;s published timetables, read on {CHECKED}:
            Narita Terminal 1 departing 7:25 is booked into Tokyo Station Yaesu North at{" "}
            <strong>9:05 — one hour forty</strong>. Narita Terminal 3 at 7:50 reaches Tokyo
            Disneyland at <strong>8:56, about an hour</strong>. Haneda Terminal 1 at 11:35 is into
            Shinjuku Station at <strong>12:15, about forty minutes</strong>.
          </p>
          <p className={styles.bodyText}>
            After the park stops, the Narita and Haneda Disney buses go on to 11 hotels in the resort; the
            minutes from Terminal 1 to each one are in our{" "}
            <Link href="/guides/attractions/tokyo-disney-hotels">Tokyo Disney hotels</Link> table, read on
            8 December 2026.
          </p>
          <p className={styles.bodyText}>
            Those are scheduled times on a coach that shares the Shuto Expressway with everyone else.
            The morning 7–9 and evening 5–8 peaks are where the margin goes, and a Narita departure
            in rush hour is the one case where the bus can lose badly to a train. If your flight is
            the last thing between you and a missed connection, the predictability argument wins; if
            you are arriving and the day is already gone, it does not matter much.
          </p>
          <p className={styles.bodyText}>
            One practical consequence for a trip that starts in Tokyo and ends elsewhere: if you are
            taking the shinkansen out the next morning, a bus to Tokyo Station at ¥3,100 puts you
            next to the platform you need. Our{" "}
            <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto guide</Link> and the{" "}
            <Link href="/guides/transport/shinkansen-guide">shinkansen guide</Link> cover what
            happens after that.
          </p>
        </section>

        {/* Who it is for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Bus or train</span>
          <h2 className={styles.sectionTitle}>Who Should Take the Bus Instead of the Train?</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.desc} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Luggage */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Luggage</span>
          <h2 className={styles.sectionTitle}>How Much Luggage Can You Bring?</h2>
          <p className={styles.bodyText}>
            This is the reason the bus exists, so the numbers matter. The operator accepts{" "}
            <strong>two pieces of checked baggage per person</strong> into the hold, each no larger
            than <strong>50 × 60 × 120 cm</strong> and up to <strong>30 kg</strong>, plus{" "}
            <strong>10 kg of hand luggage</strong> in the cabin with you. That covers a large
            suitcase and a second bag each for a couple, without anybody lifting anything.
          </p>
          <p className={styles.bodyText}>
            Three limits to know. Valuables — cash, precious metals, jewellery, securities, artwork —
            and fragile items such as watches, cameras, laptops and glassware must not go into
            checked baggage; keep them with you. Explosives, flammables and corrosives are not
            carried at all. And the operator reserves the right to refuse baggage whose quantity or
            size would interrupt the service, with handling that can differ on jointly operated
            routes. All read off limousinebus.co.jp on {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            If you are over that allowance, or you would rather take a fast train and have the cases
            follow, Japan&apos;s courier services will ship luggage from the airport to your hotel —
            the alternative worth pricing before you commit to either.
          </p>
        </section>

        {/* Booking */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>Do You Need to Book the Limousine Bus in Advance?</h2>
          <p className={styles.bodyText}>
            <strong>Not always — tickets are also sold at the airport counters and machines — but on a
            reserved route a booking is what guarantees the seat, and it matters at peak times.</strong> On {DEC_ISO}{" "}
            the Narita → Shinjuku timetable showed the afternoon departures open for reservations
            &quot;up to 5 mins before&quot;. Some
            routes are reserved and some are not, and it can differ by direction; reserved seats open
            one month ahead and can be booked up to five minutes before departure (read on{" "}
            {RECHECKED}). How to do it:
          </p>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={naritaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Narita limousine bus on Klook →
            </KlookLink>
            <KlookLink href={hanedaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Haneda limousine bus →
            </KlookLink>
            <KlookLink href={naritaHanedaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Airport to airport →
            </KlookLink>
          </div>
        </section>

        {/* Klook */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Klook</span>
          <h2 className={styles.sectionTitle}>Can You Buy Limousine Bus Tickets with Klook?</h2>
          <p className={styles.bodyText}>
            <strong>Yes — Klook sells the Narita and Haneda limousine buses as separate listings</strong>,
            plus the direct Narita ⇔ Haneda coach, each delivered as a QR code you show when you
            board. Times, the train alternative and connection planning for that airport-to-airport
            run are in our <Link href="/guides/transport/narita-to-haneda-transfer">Narita to Haneda transfer</Link> guide. That is the part that is worth settling before you fly: a seat on a named
            departure, an English checkout on a foreign card, and no queue at the arrivals counter
            after a long flight. Klook also lists a Narita bus sold together with either a Tokyo
            Subway 24-hour ticket or a{" "}
            <Link href="/guides/attractions/hakone-free-pass">Hakone Freepass</Link>. Prices and the cancellation window are set
            per listing, so check the listing for your date before you pay.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={naritaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Narita bus on Klook →
            </KlookLink>
            <KlookLink href={hanedaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Haneda bus on Klook →
            </KlookLink>
            <KlookLink href={naritaBusSubwayCombo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Narita bus + subway or Hakone pass →
            </KlookLink>
          </div>
        </section>

        {/* Late night */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Late arrivals</span>
          <h2 className={styles.sectionTitle}>Is There a Late-Night Bus from Haneda?</h2>
          <p className={styles.bodyText}>
            <strong>Yes — after the last daytime bus to Shinjuku (Terminal 3, 23:40), a separate access bus
            leaves Terminal 3 at 0:20, 1:00, 1:40 and 2:20 for Shinjuku and Ikebukuro at ¥2,800.</strong>{" "}
            Both re-read on the official{" "}
            <a href={`${LB_TT}Haneda-Shinjuku/`} target="_blank" rel="noopener noreferrer">Haneda–Shinjuku timetable</a>{" "}
            on {DEC_ISO}. Narita has no night bus on the limousine network; its last Shinjuku departure that day
            was 23:05 from Terminal 1, arriving 0:25.
          </p>
          <p className={styles.bodyText}>
            Haneda has a separate answer for this, and it is cheap enough to be worth planning
            around. The <strong>late-night and early-morning access bus</strong> is its own product at{" "}
            <strong>¥2,800</strong> for an adult — exactly double the ¥1,400 daytime Shinjuku fare,
            and a long way below what a taxi from Haneda to Shinjuku costs at 1am.
          </p>
          <p className={styles.bodyText}>
            Four buses leave <strong>Terminal 3 at 0:20, 1:00, 1:40 and 2:20</strong>, reaching
            Shinjuku Station west exit at 0:48, 1:38, 2:18 and 2:58 and going on to Busta Shinjuku,
            Higashi-Shinjuku and Ikebukuro east exit. Going the other way for an early departure, the
            buses leave <strong>Ikebukuro east at 3:35, Higashi-Shinjuku at 3:50 and Busta Shinjuku
            at 4:00</strong>. The operator publishes this service for Haneda only — there is no
            Narita equivalent on the limousine network. Times read on {CHECKED}.
          </p>
        </section>

        {/* Subway pass combo */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Bus + subway</span>
          <h2 className={styles.sectionTitle}>Is the Limousine &amp; Subway Pass Worth It?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The operator sells its bus ticket bundled with the Tokyo Subway Ticket, so the ride in and
            unlimited Tokyo Metro and Toei travel are settled in one purchase before you fly. A foreign
            contactless card does open the subway gates now — Tokyo Metro&apos;s{" "}
            <a href="https://www.tokyometro.jp/lang_en/ticket/types/tap-to-ride/index.html" target="_blank" rel="noopener noreferrer">Tap to Ride</a>{" "}
            runs on all its lines for Visa, Mastercard, JCB, American Express, Diners Club, Discover and
            UnionPay, and Toei is one of the eleven Kanto operators in the same scheme (checked {DEC_ISO}) —
            but each tap is charged as a normal adult single fare, so the pass only wins on a day with
            many rides. Our{" "}
            <Link href="/guides/money/contactless-payment-japan">contactless payment in Japan</Link> guide
            lists where a tap works. Official bundle prices:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Limousine & Subway Pass", "Adult", "Child"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.child}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Run the subtraction before you decide, because the two airports give very different
            answers. The Tokyo Subway Ticket on its own is ¥1,000 for 24 hours, ¥1,500 for 48 and
            ¥2,000 for 72 — the official Metro prices our{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket">Tokyo Subway Ticket guide</Link>{" "}
            works the break-even against. On the <strong>Narita</strong> side the bundle is a real
            discount: two one-way Shinjuku fares are ¥7,200, so the ¥8,000 pass adds a 72-hour
            subway ticket for ¥800 instead of ¥2,000, and the ¥7,500 48-hour version adds a ¥1,500
            ticket for ¥300. On the <strong>Haneda</strong> side it barely moves: ¥2,300 against a
            ¥1,400 Shinjuku bus leaves ¥900 for a ¥1,000 ticket, and the two-way versions save about
            ¥200 — a single purchase rather than a bargain. Either way,{" "}
            <Link href="/guides/transport/ic-cards-japan">IC cards in Japan</Link> explains what a
            Suica or Pasmo does that the subway ticket does not. Pass prices read off
            limousinebus.co.jp on {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            A short stay is where the 48-hour bundle fits best: the{" "}
            <Link href="/guides/attractions/tokyo-2-day-itinerary">2-day Tokyo itinerary</Link>{" "}
            routes both days on Metro and Toei lines, so the bus in and a 48-hour ticket cover
            almost all of it.
          </p>
        </section>

        <NextStepCards
          set={{
            heading: "Next step: data at the kerb, then the subway days",
            intro: "Departure times, your stop and the QR ticket all live on your phone, so data comes first.",
            cards: [
              {
                kind: "eSIM",
                title: "Klook Japan eSIM",
                why: "Installed before you fly, it works from the arrivals hall — for the bus timetable, the reservation QR and the map to the stop.",
                cta: "See Klook eSIM plans →",
                href: klookEsim.url,
              },
              {
                kind: "Subway pass",
                title: "Tokyo Subway Ticket (24 / 48 / 72 hours)",
                why: "The bus ends at your hotel; the days after are on Tokyo Metro and Toei lines.",
                cta: "Check the subway ticket →",
                href: tokyoSubwayTicket.url,
              },
            ],
          }}
        />

        <EsimCtaBottom />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="tokyo" areas={["shinjuku", "tokyoStation", "ginza", "ueno"]} />

        {/* FAQ */}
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

        <KlookTourPicks
          heading="For the Day After You Land"
          intro="Two Tokyo days booked on the same account as the bus ticket, for a first morning when the jet lag has not worn off and you would rather be driven. Klook prices change by date, so open a listing for the current figure and the pick-up point."
          tours={[tokyoSightseeingBusTour, fujiHakoneDayTour]}
        />

        {/* Booking block again at the end, for readers who skipped straight to the FAQ. */}
        <KlookTripPrep
          label="Before you land"
          heading="Ready to Book? What to Settle Before Your Flight"
          intro="The airport bus, the subway pass, the hotel and data, in the order you will need them. Klook prices change by date, so check the listing for your date."
          items={limousineBusTripPrep}
        />
        <BookingEsimCard lead="Bus departure times, your stop and the QR code are easiest to check on your phone at the airport." />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            No data when you reach the bus counter? Narita and Haneda both sell SIMs in the arrivals areas, from
            counters and vending machines; our{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Narita and Haneda airport SIM card
            </Link>{" "}
            guide lists each terminal&apos;s locations, hours and prices. On a late flight, Narita&apos;s SIM
            counters close at 21:00, so check what a{" "}
            <Link href="/guides/esim/japan-airport-sim-cards#after-9pm" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Narita airport SIM card
            </Link>{" "}
            means after 9 pm before you queue for the bus.
          </p>
        </section>

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 11 Dec 2026 (task jtk-20261211-A48): Japan Bullet Train / Airport Taxi guides. */}
            <Link href="/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M9 9h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Airport Taxi vs Limousine Bus vs Train in Tokyo</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/narita-airport-taxi-fixed-fare" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M9 9h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Narita Airport Taxi: Fixed Fares to Tokyo (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/haneda-airport-taxi-fixed-fare" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M9 9h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Haneda Airport Taxi: Fixed Fares to Tokyo (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/skyliner-vs-nex" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Skyliner or N&apos;EX: Which Is Faster and Cheaper? (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-airport-transfer" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Airport Transfer Guide (2026): Narita &amp; Haneda to the City</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How to Get Around Tokyo: Subway vs JR vs Pass, Cost per Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-subway-ticket" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Subway Ticket 2026: 24/48/72-Hour Prices ¥1,000–¥2,000</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/ic-cards-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <circle cx="8.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
                  <circle cx="15.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>IC Cards in Japan 2026: Suica, Pasmo &amp; How to Use Them</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-disney-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Disney Tickets (2026): Disneyland &amp; DisneySea — How to Buy</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="8" width="20" height="10" rx="2" />
                  <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
                  <circle cx="7" cy="17" r="1" fill="currentColor" stroke="none" />
                  <circle cx="17" cy="17" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Kyoto (2026): Cheapest &amp; Fastest Ways to Get There</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M3 15h18M9 3v18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>All Japan Transport Guides →</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Put the suitcases in the hold</h2>
            <p className={styles.ctaBannerDesc}>
              Two bags of up to 30 kg each go under the coach and come out at your stop. Booking
              ahead means a seat you know you have and a QR code to scan instead of a counter queue
              on the arrivals floor — check the cancellation window shown for your own date before
              you pay.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={naritaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Narita bus on Klook →
              </KlookLink>
              <KlookLink href={hanedaLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                View the Haneda bus →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
