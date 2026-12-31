import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import HotelStayBlock from "../../../components/HotelStayBlock";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../lib/agoda-links";
import Stay22Map from "../../../components/Stay22Map";
import {
  hakubaAirportShuttleBus,
  hakubaHotelsUrl,
  hakubaSkiSnowboardRental,
  naganoHakubaShuttleBus,
  whereToStayHakubaTripPrep,
} from "../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../lib/klook-links-a35";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import EsimQuickLine from "../../../components/EsimQuickLine";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Where to Stay in Hakuba, added 30 Nov 2026 (task-jtk-20261130-02).
 *
 * The where-to-stay-in-niseko shape for the Hakuba valley: Happo, Wadano, Echoland and
 * the Goryu / Hakuba47 side, compared on the free resort shuttles, the buses in from
 * Nagano and Tokyo and the evenings. Split from hakuba-ski-tours (transfers, rental,
 * tours), the A35 lift-ticket pages (prices) and tokyo-to-hakuba (getting there). No
 * hotel names as recommendations, no rates.
 *
 * Read on 30 Nov 2026 (node fetch unless noted):
 *   hakubavalley.com/cms/wp-content/uploads/2026/11/26-27-New-Timetable.pdf (the
 *     2026–27 shuttle timetable, read as a PDF):
 *     - Line V, all resorts: adults ¥1,000 / children ¥500, online or tap to pay, no
 *       cash; free with a Hakuba Valley all-mountain pass on ski days; V2 all services
 *       23 Dec 2026 – 8 Mar 2027.
 *     - Free resort shuttles: "basically" only between the ski resort and the
 *       accommodation you stay at, no transfers.
 *     - Line H, Happo-One loop, 19 Dec 2026 – 28 Mar 2027, hourly 8:00–16:00 plus
 *       16:30 from Happo Bus Terminal (10 a day each way): Happo BT → Nakiyama 8:06 →
 *       Gondola 8:11 → Kokusai Evergreen → Mominoki / Tokyu (Wadano) → Gakuto Villas →
 *       SPICY Wadano → Sakka Slope → Happo BT 8:27.
 *     - Line E, Echoland → Happo-One & Iwatake, 18 Dec – 28 Mar: Echoland Main Str.
 *       8:01 / 9:01 / 10:01 → Happo Nakiyama 8:09 / 9:09 / 10:09 → Iwatake 8:22.
 *     - Line F (Hakuba47) and Line G (Goryu), 19 Dec – 31 Mar, four runs each way from
 *       Misorano / Echoland / Happo / Wadano; G7 from the Goryu area; G1 via JR Kamishiro.
 *     - Line L, Hakuba47 & Goryu triangle shuttle, 19 Dec – 31 Mar: Escal Plaza →
 *       Iimori 5 min → Hakuba47 10 min, 11 runs north 8:40–16:00, 12 south.
 *     - Line HAS, Hakuba Après-ski Shuttle, Happo Bus Terminal ⇔ Echoland (SPICY),
 *       18 Dec 2026 – 28 Feb 2027, 16:00–23:00, about every 10 min (2 minibuses, no
 *       timetable), ¥500 adults and children.
 *   happo-one.jp/en/association/accommodation/ — Happo-one's own lodging list, by
 *     district: Happo, Happo foothills, Wadano, Happo-guchi, Mizuho / Echoland,
 *     Misorano, Donguri-mura.
 *   happo-one.jp/en/access/by-train/ — Hakuba Station → Happo-one 5 min by the
 *     Sarukura line bus.
 *   alpico.co.jp/traffic/express/nagano_hakuba/ + winter timetable and fare PDFs —
 *     winter 12 Dec 2026 – 26 Mar 2027, all reservation; direct Nagano Sta. East exit
 *     8:15 → Happo BT 9:25 (70 min); 7:55 → Hakuba Goryu 9:00 → Hakuba Sta. 9:05 →
 *     Happo BT 9:10; ¥3,500 to Goryu / Hakuba Sta. / Happo / Iwatake, ¥3,800 to
 *     Tsugaike; booking opens 2 months ahead at 4:00.
 *   alpico.co.jp/traffic/express/hakuba_shinjuku/ — winter 5 Dec 2026 – 31 Mar 2027;
 *     winter stops Hakuba Goryu, Hakuba-cho, Snow Peak Land Station, Happo BT (Goryu
 *     Escal Plaza during its night operation, 19 Dec – 19 Mar); booking opens 1 month
 *     ahead; peak days 25 Dec – 3 Jan, 11–14 Feb, 20–23 Feb.
 * Carried: Happo-one peak 19 Dec 2026 – 22 Mar 2027 and ¥9,800 a day, Hakuba Valley
 * ticket ¥11,100 (hakuba-happo-one-lift-ticket, 28 Nov); Goryu & Hakuba47 ¥9,500 online
 * (hakuba-goryu-47-lift-ticket, 28 Nov).
 * No official or Klook price band by area could be confirmed: Klook's hotel search shows
 * rates only for a chosen date, so the table points to the search instead of a range.
 *
 * Rank pass, 18 Dec 2026 (task jtk-20261218-R05): "hakuba accommodation 2026" / "where to
 * stay in hakuba". Title changed once (first change since creation). Read on 18 Dec:
 *   happo-one.jp/en/ticket/ — 2026-27 seasons: early 1–18 Dec 2026, peak 19 Dec 2026 –
 *     22 Mar 2027 (¥9,800), spring 23 Mar – 5 May 2027.
 *   happo-one.jp/en/news/40159/ (17 Dec) — reopening 19 Dec after a pause for lack of
 *     snow (grand opening was 22 Nov); shuttles from 18 Dec; Lines E-1–E-3 call at Happo
 *     Gondola Station instead of Nakiyama, H-3 stops at the gondola.
 *   happo-one.jp/en/association/accommodation/ — 121 lodgings by district, counted by
 *     name: Happo 51, Happo foothills 8, Happo-guchi 8, Wadano 20, Mizuho 5, Echoland 7,
 *     Misorano 18, Donguri-mura 2, other 2. Goryu, Iwatake and Hakuba Station lodgings
 *     are not on this list, so no count is given for them.
 *   hakubavalley.com/en/ski_resort_info_en/ — Goryu: Alps-daira open until the end of
 *     Golden Week; Toomi and Iimori "ideal for beginners, kids and families"; Hakuba's
 *     largest night-skiing area. Hakuba47 linked to Goryu on one pass.
 *   26-27 timetable PDF (re-read) — Line V starts at JR Hakuba Sta. and calls at Happo
 *     Bus Terminal; Line I (Iwatake) 18 Dec 2026 – 28 Mar 2027.
 *
 * Rank pass, 29 Dec 2026 (task jtk-20261229-R02): "hakuba accommodation 2026" (40 impr.,
 * 23.1). Title, description and H1 unchanged. Read on 29 Dec 2026:
 *   trip.com/hotels/list?cityId=35707 (Hakuba, 2 adults, 1 room), rendered in Chromium and
 *     read from the server-rendered list, sorted "Lowest price (incl. tax)" with Trip.com's
 *     own property-type filters. Prices are Trip.com's headline "per room per night,
 *     excl. taxes & fees". Bookable listings sort ahead of "Sold out" ones, so where fewer
 *     than 10 bookable listings show, that is the whole bookable count for the type.
 *     3 nights 21–24 Jan / 2–5 Feb / 11–14 Feb 2027; 1 night Wed 3 Feb 2027 (lodges:
 *     9 sold out, 1 "stay at least 2 consecutive nights"; Courtyard by Marriott Hakuba
 *     ¥97,500, Hakuba Tokyu Hotel ¥98,820). Area = Trip.com's own location label.
 *   hakubavalley.com/en/access_en/shuttlebus_en/ — the stop list names lodgings as stops
 *     (Wadano: Hotel Keyakino-ki, Hakuba Tokyu Hotel, Hakuba Mominoki Hotel; Happo/Sanroku:
 *     Hotel Ogiya, Panorama Hotel; Happoguchi/Hakuba Sta.: Hakuba Highland Hotel;
 *     Echoland/Misorano/Mizuho: Courtyard By Marriott Hakuba, Hotel Oak Forest, Traumerei;
 *     Goryu: Hotel St. Malte, Pals Inn Raicho; Iwatake: Sierra Resort Hotel Hakuba).
 *     Resort shuttles: journeys start or end at a ski resort, no transfers; except H1, H2,
 *     L1 and some others, to the resorts in the morning only and back in the afternoon
 *     only; a full bus cannot be boarded.
 *   happo-one.jp/en/association/accommodation/ and the Hakuba Valley pages: no lodging is
 *     labelled ski-in / ski-out, so the page gives the shuttle check instead.
 */

const CHECKED = checkedLabel("2026-11-30");
const PRIOR = checkedLabel("2026-11-28");
const NOW = checkedLabel("2026-12-18");
const PRICE_READ = checkedLabel("2026-12-29");

const ROUTE = "/guides/attractions/where-to-stay-in-hakuba";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const HV_TIMETABLE_URL = "https://www.hakubavalley.com/cms/wp-content/uploads/2026/11/26-27-New-Timetable.pdf";
const HV_SHUTTLE_URL = "https://www.hakubavalley.com/en/access_en/shuttlebus_en/";
const HAPPO_STAY_URL = "https://www.happo-one.jp/en/association/accommodation/";
const HAPPO_TRAIN_URL = "https://www.happo-one.jp/en/access/by-train/";
const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";
const HAPPO_TICKET_URL = "https://www.happo-one.jp/en/ticket/";
const HAPPO_REOPEN_URL = "https://www.happo-one.jp/en/news/40159/";
const HV_RESORTS_URL = "https://www.hakubavalley.com/en/ski_resort_info_en/";
const TRIPCOM = tripcomHotelListUrl("hakuba", "where-to-stay-in-hakuba");
// Agoda city page beside Trip.com (task jtk-20261218-R05); sid = page slug.
const AGODA = agodaCityUrl("hakuba", "en", "where-to-stay-in-hakuba");

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type AreaRow = { area: string; who: string; lifts: string; arrive: string; book: ReactNode };

const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

/** The comparison table. First row is the answer. */
const areaRows: AreaRow[] = [
  {
    area: "Happo (around Happo Bus Terminal)",
    who: "A first trip without a car: every bus in ends here, and the evening shuttle to Echoland leaves from here",
    lifts: "Free Line H loop bus from Happo Bus Terminal to the Happo-one base, hourly 8:00–16:30 (Gondola 11 min); Hakuba Station to Happo-one is 5 min by local bus",
    arrive: "Where the buses end: Nagano direct bus 70 min (¥3,500), Shinjuku bus 5 h 13 min",
    book: <KlookLink href={hakubaHotelsUrl} {...kBtn}>Klook (Hakuba search)</KlookLink>,
  },
  {
    area: "Wadano (Happo-one's Sakka / Kokusai side)",
    who: "Ski-first trips on Happo-one's Sakka and Kokusai slopes, away from the bus terminal",
    lifts: "On the same free Line H loop: Wadano hotel stops, SPICY Wadano and the Sakka Slope stop; Line F and G to Hakuba47 and Goryu also start here",
    arrive: "Get off at Happo Bus Terminal, then the loop bus or a taxi",
    book: <KlookLink href={hakubaHotelsUrl} {...kBtn}>Klook (Hakuba search)</KlookLink>,
  },
  {
    area: "Echoland (with Mizuho and Misorano)",
    who: "Groups who go out in the evening and ski several resorts: the most free resort lines pass through",
    lifts: "No lifts. Free Line E to Happo Nakiyama in 8 min (3 morning runs; from 18 Dec it calls at Happo Gondola Station instead while snow is thin) and on to Iwatake; free lines to Tsugaike, Hakuba47 and Goryu also stop here",
    arrive: "Happo Bus Terminal, then the shuttle; the paid après-ski shuttle links it with Happo 16:00–23:00",
    book: <KlookLink href={hakubaHotelsUrl} {...kBtn}>Klook (Hakuba search)</KlookLink>,
  },
  {
    area: "Goryu / Hakuba47 (Kamishiro side)",
    who: "Two linked resorts on one ticket, and evenings at Goryu's Escal Plaza (night operation 19 Dec – 19 Mar)",
    lifts: "Free Line L triangle shuttle: Escal Plaza → Iimori 5 min → Hakuba47 10 min, 11–12 runs a day; Line G7 from Goryu-area lodgings",
    arrive: "First stop of the Nagano bus (Hakuba Goryu, 65 min, ¥3,500); the Shinjuku bus stops at Hakuba Goryu too",
    book: <KlookLink href={hakubaGoryu47LiftRental.url} {...kBtn}>Klook (Goryu & 47 ticket)</KlookLink>,
  },
];

/** "Which type of stay" table (R05): lodging counts from Happo-one's own list, by name. */
type TypeRow = { area: string; stays: string; slopes: string; evenings: string; who: string };

const typeRows: TypeRow[] = [
  {
    area: "Happo (with Happo foothills and Happo-guchi)",
    stays: "67 of the 121 lodgings on Happo-one's list (Happo 51, foothills 8, Happo-guchi 8). By name, mostly hotels and ryokan / minshuku inns, plus lodges",
    slopes: "Shuttle, not ski-in: free Line H from Happo Bus Terminal, Gondola stop 11 min; JR Hakuba Station → Happo-one 5 min by local bus",
    evenings: "The bus terminal; the ¥500 après-ski shuttle to Echoland starts here, 16:00–23:00",
    who: "First trip, arriving by bus, most choice of rooms",
  },
  {
    area: "Wadano",
    stays: "20 listed: hotels (6 by name, incl. large resort hotels), villas, chalets and log cottages, lodges, 2 pensions, a guesthouse",
    slopes: "Shuttle: Line H stops at the Wadano hotels, SPICY Wadano and Sakka Slope; Lines F, G and I to Hakuba47, Goryu and Iwatake start here",
    evenings: "On the Line H loop, which runs in the daytime only (last 16:30 from the terminal)",
    who: "Ski-first stays on Happo-one's Sakka and Kokusai side",
  },
  {
    area: "Echoland, Mizuho and Misorano",
    stays: "30 listed (Echoland 7, Misorano 18, Mizuho 5): pensions (9 by name), petit hotels and hotels, cottages and chalets",
    slopes: "No lifts; free shuttles: Line E to Happo-one in 8 min and on to Iwatake, plus lines to Tsugaike, Hakuba47 and Goryu",
    evenings: "The other end of the ¥500 après-ski shuttle, about every 10 min until 23:00 (18 Dec – 28 Feb)",
    who: "Groups skiing several resorts and going out in the evening; smaller pension-type stays",
  },
  {
    area: "Goryu / Hakuba47 (Kamishiro)",
    stays: "Not on Happo-one's list; use the map below",
    slopes: "Free Line L triangle shuttle: Escal Plaza → Iimori 5 min → Hakuba47 10 min; Line G7 from Goryu-area lodgings",
    evenings: "Night skiing at Goryu, Hakuba's largest night-skiing area (19 Dec – 19 Mar)",
    who: "Families and beginners: Hakuba Valley calls Goryu's Toomi and Iimori slopes ideal for beginners, kids and families",
  },
  {
    area: "Iwatake",
    stays: "Not on Happo-one's list; use the map below",
    slopes: "Free Line I shuttle, 18 Dec 2026 – 28 Mar 2027, from Happo, Wadano and Iwatake-area lodgings; Line E from Echoland",
    evenings: "Away from the après-ski shuttle route",
    who: "Iwatake skiing: a gondola to the top, wide gentle runs and a snow park",
  },
  {
    area: "Around JR Hakuba Station",
    stays: "Not on Happo-one's list; use the map below",
    slopes: "Happo-one 5 min by local bus; the paid Line V valley bus starts here and calls at Happo Bus Terminal",
    evenings: "Off the après-ski shuttle route (Happo ⇔ Echoland)",
    who: "Arriving by train via Matsumoto; the Nagano bus also stops here (Nagano 7:55 → Hakuba Sta. 9:05)",
  },
];

const faqItems = [
  {
    q: "Where is the best area to stay in Hakuba?",
    a: `Happo, around Happo Bus Terminal, for a first trip without a car: the Nagano bus (70 minutes direct, ¥3,500) and the Shinjuku bus both end there, the free Line H shuttle reaches the Happo-one gondola in 11 minutes, and the evening shuttle to Echoland leaves from it. Wadano suits a Happo-one stay on the Sakka and Kokusai side, Echoland a group that goes out in the evening and skis several resorts (8 minutes to Happo-one by free shuttle), and Goryu / Hakuba47 families and two linked resorts on one ticket (5 to 10 minutes apart on the free Line L). Checked ${NOW}.`,
  },
  {
    q: "How much is Hakuba accommodation in 2026-27?",
    a: "About ¥17,000 to ¥57,000 a night for a room for two at the cheapest end. On Trip.com for 2–5 February 2027 (3 nights, per room per night before taxes and fees), the 10 cheapest bookable hotels ran ¥21,151–¥56,854 and the 10 cheapest ryokan, pensions and guesthouses ¥17,474–¥37,796; chalets, villas and apartments ran ¥25,886–¥157,379, the 3 bookable lodges ¥28,636–¥41,012 and the 2 bookable hostels or inns ¥24,357–¥26,588. Large hotels with their own shuttle stop cost more: Courtyard by Marriott Hakuba showed ¥97,500 and Hakuba Tokyu Hotel ¥98,820 for Wednesday 3 February. Read 29 December 2026; prices change daily.",
  },
  {
    q: "Is there ski-in/ski-out accommodation in Hakuba?",
    a: "Neither Happo-one's accommodation list nor Hakuba Valley labels any lodging ski-in/ski-out, so check the shuttle instead. Hakuba Valley's stop list names hotels as stops — Hakuba Tokyu Hotel, Hakuba Mominoki Hotel and Hotel Keyakino-ki in Wadano, Courtyard by Marriott Hakuba and Hotel Oak Forest in Echoland and Misorano, Hakuba Highland Hotel near the station. Resort shuttles are free, run to the slopes in the morning and back in the afternoon only (except lines such as H1, H2 and L1), allow no transfers, and a full bus cannot be boarded. You do not need a car: between resorts the Line V bus is ¥1,000 (free on ski days with a Hakuba Valley ticket).",
  },
  {
    q: "Is it better to stay in Echoland or Happo?",
    a: "Happo if you will ski Happo-one most days or arrive by bus: you are on the free loop bus and at the bus terminal. Echoland if evenings and a mix of resorts matter more: it has no lifts, but free resort shuttles to Happo-one (8 minutes), Iwatake, Tsugaike, Hakuba47 and Goryu stop there, and the ¥500 après-ski shuttle runs between Echoland and Happo Bus Terminal from 16:00 to 23:00, about every 10 minutes (18 December 2026 – 28 February 2027).",
  },
  {
    q: "How far in advance should I book Hakuba accommodation?",
    a: "Now, for late January and February. On 29 December 2026, Trip.com showed only 2 of 30 Hakuba lodges and 1 of 11 hostels and inns bookable for 21–24 January 2027, and 9 of 81 ryokan, pensions and guesthouses for 11–14 February; hotels still had 10 or more bookable on all three dates checked. No official lead time is published; the calendar is: Happo-one's peak season 19 December 2026 – 22 March 2027, Alpico's peak bus days 25 December – 3 January, 11–14 February and 20–23 February, and the reservation-only Nagano–Hakuba buses open two months ahead (the Shinjuku bus one month ahead). Room first, then the seats.",
  },
];

/** Trip.com price bands (R02): 10 cheapest bookable per type, per room per night, excl. taxes & fees. */
type PriceRow = { type: string; listed: number; jan: string; feb: string; peak: string };

const priceRows: PriceRow[] = [
  { type: "Hotels and resorts", listed: 90, jan: "¥21,151–¥63,667 (10+ bookable)", feb: "¥21,151–¥56,854 (10+)", peak: "¥21,151–¥63,498 (10+)" },
  { type: "Ryokan, pensions, guesthouses, B&Bs", listed: 81, jan: "¥18,496–¥48,424 (10+)", feb: "¥17,474–¥37,796 (10+)", peak: "¥18,182–¥43,985 (only 9 bookable)" },
  { type: "Lodges", listed: 30, jan: "¥38,300 and ¥203,539 (only 2)", feb: "¥28,636–¥41,012 (only 3)", peak: "¥38,300–¥42,746 (only 2)" },
  { type: "Chalets, villas, apartments, homes", listed: 278, jan: "¥15,222–¥598,818 (only 9)", feb: "¥25,886–¥157,379 (10+)", peak: "¥14,612–¥183,370 (10+)" },
  { type: "Hostels and inns", listed: 11, jan: "¥21,603 (only 1)", feb: "¥24,357–¥26,588 (only 2)", peak: "¥8,260–¥26,588 (only 2)" },
];

/** Cheapest bookable per Trip.com location label, 2–5 Feb 2027 (R02). */
type AreaPriceRow = { area: string; hotel: string; inn: string; lodge: string; chalet: string };

const areaPriceRows: AreaPriceRow[] = [
  { area: "Near Hakuba Happo-One Snow Resort", hotel: "¥25,213", inn: "None among the 10 cheapest (¥17,474–¥37,796)", lodge: "¥41,012", chalet: "¥25,886" },
  { area: "Near Hakuba Goryu / Kamishiro / Iimori", hotel: "¥29,396", inn: "¥22,760", lodge: "¥38,300", chalet: "¥51,598" },
  { area: "Near Hakuba Station", hotel: "¥52,727", inn: "¥37,796", lodge: "¥28,636", chalet: "None among the 10 cheapest (¥25,886–¥157,379)" },
  { area: "Near Shinano-Moriue / Iwatake", hotel: "¥56,854", inn: "¥17,474", lodge: "None bookable", chalet: "¥64,151" },
];

/** Ski-in or shuttle: what to check before booking (R02). */
const skiCheckRows: ReactNode[][] = [
  [
    "Verdict",
    <strong key="v">Pick a lodging that is itself a shuttle stop, or a short walk from one</strong>,
    "The resorts label no lodging ski-in/ski-out; the shuttle stop list is the official check",
  ],
  [
    "Is the lodging a stop?",
    "Hakuba Valley shuttle stop list (by area)",
    "Hotels are stops by name: Hakuba Tokyu Hotel, Hakuba Mominoki Hotel, Hotel Keyakino-ki (Wadano); Hotel Ogiya, Panorama Hotel (Happo); Courtyard by Marriott Hakuba, Hotel Oak Forest, Traumerei (Echoland / Misorano); Hakuba Highland Hotel (station); Hotel St. Malte, Pals Inn Raicho (Goryu); Sierra Resort Hotel Hakuba (Iwatake)",
  ],
  [
    "Which resort does the stop serve?",
    "The timetable for that stop (PDF)",
    "Free resort shuttles only run between lodging stops and their own resort; no transfers",
  ],
  [
    "When does it run?",
    "Same timetable",
    "To the slopes in the morning, back in the afternoon only (H1, H2, L1 and a few others run both ways); Line H hourly 8:00–16:30 from Happo Bus Terminal",
  ],
  [
    "Peak-day risk",
    "Hakuba Valley shuttle page",
    "A full bus cannot be boarded; the late-afternoon buses, especially the last one, are the crowded ones",
  ],
  [
    "Between resorts",
    "Line V valley bus",
    "¥1,000 adults / ¥500 children, online or tap only; free on ski days with a Hakuba Valley ticket",
  ],
];

// 53 characters; the brand does not fit inside 60. First title change (R05, 18 Dec 2026).
const TITLE = "Where to Stay in Hakuba: Hakuba Accommodation 2026-27";
const DESCRIPTION =
  "Where to stay in Hakuba for 2026-27: Hakuba accommodation by area (Happo, Wadano, Echoland, Goryu/47, Iwatake), shuttle minutes, a map and when to book.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/tokyo-to-hakuba", title: "Tokyo to Hakuba 2026-27: Bus vs Shinkansen vs Airport Bus" },
  { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours (2026-27): Tokyo Access, Lifts & Resorts" },
  { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "Hakuba Happo-One Lift Pass 2026-27: ¥9,800/Day" },
  { href: "/guides/attractions/hakuba-goryu-47-lift-ticket", title: "Hakuba 47 & Goryu Lift Pass Prices 2026-27" },
  { href: "/guides/attractions/tsugaike-kogen-lift-ticket", title: "Tsugaike Lift Ticket Prices" },
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
  { href: "/guides/attractions/where-to-stay-in-niseko", title: "Where to Stay in Niseko" },
  { href: "/guides/money/japan-ski-travel-insurance", title: "Best Travel Insurance for Skiing in Japan (2026)" },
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
                    {c}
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

export default function WhereToStayInHakubaPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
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
                { "@type": "ListItem", position: 4, name: "Where to Stay in Hakuba", item: URL },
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
          <span className={styles.breadCurrent}>Where to Stay in Hakuba</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Where to Stay in Hakuba: <br />Hakuba Accommodation 2026-27
          </h1>
          <p className={styles.heroSubtitle}>
            The places to sleep in the Hakuba valley, compared on the type of stay, the free resort shuttles, the
            buses in from Nagano and Tokyo, and the evenings.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "6 areas compared", "Hotel map", "2026–27 season dates"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Hotel, 2–5 Feb 2027</p>
                <p className={styles.verdictStatValue}>From ¥21,151 a night</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Pension / ryokan</p>
                <p className={styles.verdictStatValue}>From ¥17,474 a night</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>First trip, no car</p>
                <p className={styles.verdictStatValue}>Happo — gondola 11 min by free bus</p>
              </div>
            </div>
            {/* Answer-first (R02): price, availability, then the area. */}
            <p className={styles.verdictText}>
              <strong>Hakuba accommodation for 2026-27 starts at about ¥17,000–¥21,000 a night for a room for two</strong>:
              on Trip.com for 2–5 February 2027, the 10 cheapest bookable hotels ran ¥21,151–¥56,854 and the 10
              cheapest ryokan and pensions ¥17,474–¥37,796 a night before taxes, while chalets and villas ran to
              ¥157,379. Lodges and hostels go first — only 3 of 30 lodges and 2 of 11 hostels and inns could still be
              booked for those nights (read {PRICE_READ}). <strong>Where to stay in Hakuba</strong> on a first trip
              without a car: <strong>Happo</strong>, where the Nagano bus (70 minutes, ¥3,500) ends and the free Line H
              shuttle reaches the Happo-one gondola in 11 minutes; <strong>Goryu / Hakuba47</strong> for families
              (resorts 5–10 minutes apart by free shuttle), <strong>Echoland</strong> for pensions and evenings out
              (8 minutes to Happo-one).
            </p>
            {/* The one affiliate-led element above the first H2 is the jump to the Stay22 map (R02). */}
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <a href="#hakuba-map" className={styles.verdictBtn}>
                See Hakuba rooms and prices on the map ↓
              </a>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Prices</span>
          <h2 className={styles.sectionTitle}>How Much Is Hakuba Accommodation in 2026-27?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Hotels from ¥21,151 and pensions from ¥17,474 a night in late January and February; lodges and
            hostels are nearly full.</strong> Each cell is the range of the 10 cheapest listings Trip.com could still book
            for a 3-night stay, per room per night for 2 adults before taxes and fees. Bookable listings sort ahead of
            sold-out ones, so &quot;only 2&quot; means only 2 of that type could be booked at all.
          </p>
          <SimpleTable
            head={["Type (Trip.com filter)", "Listed", "21–24 Jan 2027", "2–5 Feb 2027", "11–14 Feb 2027 (peak bus days)"]}
            rows={[
              [
                "Verdict",
                "514 in all",
                <strong key="v">Hotel from ¥21,151</strong>,
                <strong key="v2">Pension from ¥17,474</strong>,
                "Lodges: 2 of 30 bookable",
              ],
              ...priceRows.map((r) => [r.type, String(r.listed), r.jan, r.feb, r.peak]),
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", marginBottom: "1rem" }}>
            <strong>By area, the Goryu side and the Iwatake / Shinano-Moriue side are cheapest for inns; Happo-One is
            cheapest for hotels and chalets.</strong> The cheapest bookable listing for 2–5 February 2027 under each of
            Trip.com&apos;s own location labels:
          </p>
          <SimpleTable
            head={["Area (Trip.com label)", "Hotel", "Ryokan / pension", "Lodge", "Chalet / apartment"]}
            rows={areaPriceRows.map((r) => [r.area, r.hotel, r.inn, r.lodge, r.chalet])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-29. Source: {ext(TRIPCOM, "Trip.com, hotels in Hakuba")} (city list, 2 adults, 1
            room, sorted by lowest price incl. tax, with its property-type filters; 1-night check for Wednesday 3
            February 2027: no lodge bookable — 9 sold out, 1 with a 2-night minimum; Courtyard by Marriott Hakuba
            ¥97,500 and Hakuba Tokyu Hotel ¥98,820). Chalet, villa and apartment listings range from one room to a whole house for 11, which is why that
            range is so wide. Prices change daily; the map below shows live rates for your dates.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="hakuba-price-table" data-product-type="hotel">
            <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.pickCta}>
              Hakuba prices on Trip.com →
            </a>
            <KlookLink href={hakubaHotelsUrl} adPlacement="hakuba-price-table" {...kBtn} className={styles.pickCta}>
              Hakuba hotels on Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Where Should You Stay in Hakuba in 2026-27?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Happo, unless you want Happo-one&apos;s far side, a night out or two linked resorts.</strong> Hakuba is a valley
            of separate villages, so the area decides which free shuttle passes your door. The first row is the answer;
            the free resort shuttles run from mid-December to late March and only carry you between your lodging and
            that resort.
          </p>
          <SimpleTable
            head={["Area", "Best for", "To the lifts", "Arriving by bus", "Book on"]}
            rows={[
              [
                "Verdict",
                <strong key="v">First trip → Happo</strong>,
                "Happo-one's Sakka side → Wadano",
                "Evenings → Echoland",
                "Two resorts → Goryu / Hakuba47",
              ],
              ...areaRows.map((r) => [r.area, r.who, r.lifts, r.arrive, r.book]),
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30. Sources: {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle bus timetable 2026–27")}{" "}
            (Line H 19 Dec 2026 – 28 Mar 2027; Line E Echoland Main Str. 8:01 → Happo Nakiyama 8:09; Line L Escal Plaza →
            Iimori 5 min → Hakuba47 10 min; Line HAS 16:00–23:00, ¥500);{" "}
            {ext(HAPPO_STAY_URL, "Happo-one, accommodation by district")} (Happo, Wadano, Mizuho / Echoland, Misorano);{" "}
            {ext(HAPPO_TRAIN_URL, "Happo-one, access by train")} (Hakuba Station → Happo-one 5 min);{" "}
            {ext(ALPICO_NAGANO_URL, "Alpico, Nagano–Hakuba express bus")} (winter 12 Dec 2026 – 26 Mar 2027,
            reservation; ¥3,500); {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba highway bus")}. Room prices by
            type and area are in the price table above (Trip.com, read 29 December 2026).
            Shuttle change from 18 December 2026: {ext(HAPPO_REOPEN_URL, "Happo-one reopening notice")} (Lines E-1 to
            E-3 call at Happo Gondola Station instead of Nakiyama while snow is thin; checked {NOW}).
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Type of stay</span>
          <h2 className={styles.sectionTitle}>Hakuba Accommodation by Area: Which Type of Stay?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Happo has the most rooms and the widest mix; Echoland and Misorano are mostly pensions and
            cottages; none of the villages is ski-in, so the free shuttle decides your morning.</strong> The counts
            are from Happo-one&apos;s own accommodation list of 121 lodgings, grouped by its districts and by the
            word in each name (hotel, ryokan, pension, lodge, chalet); Goryu, Iwatake and Hakuba Station lodgings are
            not on that list.
          </p>
          <SimpleTable
            head={["Area", "Type of stay", "To the slopes", "Evenings", "Best for"]}
            rows={[
              [
                "Verdict",
                <strong key="v">Most choice → Happo (67 of 121)</strong>,
                "All by free shuttle; Happo gondola 11 min",
                "Après-ski shuttle Happo ⇔ Echoland, 16:00–23:00",
                "Families → Goryu / 47",
              ],
              ...typeRows.map((r) => [r.area, r.stays, r.slopes, r.evenings, r.who]),
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-18. Sources: {ext(HAPPO_STAY_URL, "Happo-one, accommodation by district")} (121
            lodgings, counted by name); {ext(HV_RESORTS_URL, "Hakuba Valley, ski resort info")} (Goryu&apos;s Toomi and
            Iimori slopes for beginners, kids and families; largest night-skiing area; Iwatake gondola and snow park);{" "}
            {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle bus timetable 2026–27")} (Lines H, E, I, L, V and HAS);{" "}
            {ext(HAPPO_TRAIN_URL, "Happo-one, access by train")}.
          </p>
          {/* Main CTA under the area tables: Klook hotels 6.5%, Trip.com and Agoda beside it (R05). */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="hakuba-area-table" data-product-type="hotel">
            <KlookLink href={hakubaHotelsUrl} adPlacement="hakuba-area-table" {...kBtn} className={styles.pickCta}>
              Hakuba hotels on Klook →
            </KlookLink>
            <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.pickCta}>
              Compare on Trip.com →
            </a>
            <a href={AGODA} target="_blank" rel="sponsored nofollow noopener" data-partner="agoda" className={styles.pickCta}>
              Compare on Agoda →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Ski-in or shuttle</span>
          <h2 className={styles.sectionTitle}>Is Hakuba Accommodation Ski-In/Ski-Out, or Do You Need the Shuttle?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Plan on the shuttle: neither Happo-one&apos;s accommodation list nor Hakuba Valley labels any lodging
            ski-in/ski-out, but many hotels are shuttle stops by name.</strong> So the test before you book is whether
            your lodging, or a stop a short walk away, is on the Hakuba Valley stop list for the resort you will ski.
            You do not need a car.
          </p>
          <SimpleTable head={["Check", "Where", "What it tells you"]} rows={skiCheckRows} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-29. Sources: {ext(HV_SHUTTLE_URL, "Hakuba Valley shuttle bus guide")} (stop list by
            area; no transfers; morning-to-resort and afternoon-from-resort rule; full buses; Line V fares);{" "}
            {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle bus timetable 2026–27")} (Line H, read {CHECKED});{" "}
            {ext(HAPPO_STAY_URL, "Happo-one, accommodation by district")}.
          </p>
        </section>

        <section className={styles.bodySection} id="hakuba-map">
          <span className={styles.sectionLabel}>Map</span>
          <h2 className={styles.sectionTitle}>Where Are the Hakuba Hotels on a Map?</h2>
          <p className={styles.bodyText}>
            <strong>Along the valley floor below the resorts: Happo and Wadano at the foot of Happo-one, Echoland and
            Misorano between Happo and Hakuba47, and Goryu&apos;s Kamishiro side to the south.</strong>{" "}
            The map shows rooms with live prices for your dates; zoom to the area you picked in the tables above,
            and check that the nearest free shuttle stop is on the{" "}
            {ext(HV_TIMETABLE_URL, "Hakuba Valley 2026–27 timetable")}.
          </p>
          <Stay22Map address="Hakuba, Nagano, Japan" label="Hakuba" />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>After the room: the lift ticket.</strong> Happo-one is ¥9,800 a day in peak season (19 December
            2026 – 22 March 2027) and the Hakuba Valley ticket ¥11,100, which also makes the Line V bus free on ski
            days; Goryu &amp; Hakuba47 is ¥9,500 online (read {PRIOR}). Details are in{" "}
            <Link href="/guides/attractions/hakuba-happo-one-lift-ticket">Hakuba Happo-one lift ticket</Link> and{" "}
            <Link href="/guides/attractions/hakuba-goryu-47-lift-ticket">Hakuba Goryu &amp; 47 lift ticket</Link>.
          </p>
          {/* Klook lift ticket, shuttle and rental cards after the lift-ticket paragraph (moved from the top, R02). */}
          <WinterSkiSameDayCards page="hakuba" />
        </section>

        <HotelStayBlock
          city="hakuba"
          heading="Hakuba Hotels: the Valley Search and Nagano"
          intro="Klook's Hakuba search covers the whole valley, Happo to Goryu; Nagano city is the base for a trip that mixes Hakuba with other Nagano resorts."
          mapArea={false}
        />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Head to head</span>
          <h2 className={styles.sectionTitle}>Is It Better to Stay in Echoland or Happo?</h2>
          <p className={styles.bodyText}>
            <strong>Happo if you will ski Happo-one most days or arrive by bus; Echoland if evenings and a mix of
            resorts matter more.</strong> Happo puts you at the bus terminal where the Nagano and Shinjuku buses end and
            on the free Line H loop, which leaves Happo Bus Terminal every hour from 8:00 to 16:00 (plus 16:30), calls at
            the Nakiyama slope after 6 minutes and the gondola after 11, and comes back via Wadano in 27 minutes.
            Echoland has no lifts, but more of the free resort lines pass through it: Line E reaches Happo Nakiyama in 8
            minutes and goes on to Iwatake, and the Tsugaike, Hakuba47 and Goryu lines stop at Echoland or neighbouring
            Misorano. Between the two, the Hakuba Après-ski Shuttle runs Happo Bus Terminal ⇔ Echoland from 16:00 to
            23:00, about every 10 minutes, for ¥500 (18 December 2026 to 28 February 2027).
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle bus timetable 2026–27")} (Lines H,
            E, T, F, G and HAS).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.pickCta}>
              Check Hakuba hotels →
            </KlookLink>
            <KlookLink href={hakubaSkiSnowboardRental.url} {...kBtn} className={styles.pickCta}>
              Hakuba rental (1–7 days) →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Goryu side</span>
          <h2 className={styles.sectionTitle}>Should You Stay Near Goryu and Hakuba47?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, if those two resorts are the trip.</strong> They are linked and share a lift ticket (¥9,500 a
            day online on the{" "}
            <Link href="/guides/attractions/hakuba-goryu-47-lift-ticket">Hakuba47 and Goryu lift ticket</Link> page,
            read {PRIOR}), and the free Line L triangle shuttle runs Escal Plaza → Iimori → Hakuba47 in 10 minutes, 11
            times a day northbound from 8:40 and 12 times southbound until 17:10 (19 December 2026 to 31 March 2027).
            The Nagano bus reaches Hakuba Goryu first, in about 65 minutes, and the Shinjuku bus stops there too. For
            Happo-one days you need the paid Line V valley bus (¥1,000, free on ski days with a Hakuba Valley ticket) or
            the free Goryu-bound lines in reverse.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(HV_TIMETABLE_URL, "Hakuba Valley timetable")} (Lines L, G, V) and{" "}
            {ext(ALPICO_NAGANO_URL, "Alpico winter timetable")} (Nagano 7:55 → Hakuba Goryu 9:00).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakubaGoryu47LiftRental.url} {...kBtn} className={styles.pickCta}>
              Goryu &amp; Hakuba47 ticket + rental →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>When Should You Book Hakuba Accommodation for 2026-27?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Now, for late January and February: on 29 December 2026 only 2 of 30 lodges could still be booked
            for 21–24 January, and only 9 of 81 ryokan and pensions for 11–14 February.</strong> Neither Happo-one nor
            Alpico publishes how far ahead rooms sell out; the first table is what Trip.com could still book, the
            second the 2026-27 calendar.
          </p>
          <SimpleTable
            head={["Stay (3 nights)", "Hotels (90)", "Ryokan / pensions (81)", "Lodges (30)", "Chalets / apartments (278)", "Hostels / inns (11)"]}
            rows={[
              ["Verdict", <strong key="v">Hotels still open</strong>, "Thinning at the peak", <strong key="v2">Nearly full</strong>, "Open from 2 Feb", <strong key="v3">Nearly full</strong>],
              ["21–24 Jan 2027 (Thu–Sun)", "10+ bookable", "10+", "2", "9", "1"],
              ["2–5 Feb 2027 (Tue–Fri)", "10+", "10+", "3", "10+", "2"],
              ["11–14 Feb 2027 (Alpico peak days)", "10+", "9", "2", "10+", "2"],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-29 — {ext(TRIPCOM, "Trip.com, hotels in Hakuba")} (listings that showed a bookable
            price, sorted by lowest price; &quot;10+&quot; means the first page of 10 was all bookable). For one night,
            Wednesday 3 February 2027, no lodge was bookable: 9 were sold out and 1 needed at least 2 nights.
          </p>
          <SimpleTable
            head={["Period", "Dates (2026-27)", "What happens", "When to book"]}
            rows={[
              [
                "Verdict",
                <strong key="v">25 Dec – 3 Jan, 11–14 Feb, 20–23 Feb</strong>,
                "Alpico's peak bus days inside Happo-one's peak season",
                "Room first, then the bus when it opens (2 months ahead from Nagano)",
              ],
              [
                "Early season",
                "Ended 25 Dec 2026",
                "Happo-one's extended first-ski rate (¥6,400) ran to 25 Dec",
                "—",
              ],
              [
                "Christmas and New Year",
                "25 Dec 2026 – 3 Jan 2027",
                "Alpico peak days; all Line V valley buses from 23 Dec",
                "First: as soon as dates are fixed",
              ],
              [
                "January",
                "4 – 31 Jan 2027",
                "Peak lift price (¥9,800); free resort shuttles running",
                "Outside Alpico's peak bus days",
              ],
              [
                "February",
                "11–14 Feb and 20–23 Feb 2027",
                "Alpico peak days; the après-ski shuttle runs to 28 Feb",
                "First, with New Year",
              ],
              [
                "March",
                "1 – 22 Mar 2027 peak; free shuttles end 28–31 Mar",
                "Line V all services end 8 Mar; Happo-one spring rates from 23 Mar",
                "Check the free shuttle end dates for your stay",
              ],
              [
                "Spring",
                "23 Mar – 5 May 2027",
                "Happo-one spring rates (¥6,400); Goryu's Alps-daira open to the end of Golden Week",
                "Golden Week dates only",
              ],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-18. Sources: {ext(HAPPO_TICKET_URL, "Happo-one, tickets and seasons 2026-27")};{" "}
            {ext(HAPPO_REOPEN_URL, "Happo-one, reopening from 19 December")};{" "}
            {ext(HV_TIMETABLE_URL, "Hakuba Valley shuttle timetable 2026–27")};{" "}
            {ext(HV_RESORTS_URL, "Hakuba Valley, ski resort info")};{" "}
            {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba")} (peak days).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>As soon as your dates are fixed, and before the buses.</strong> Happo-one&apos;s peak season runs from 19
            December 2026 to 22 March 2027 (¥9,800 a day, see{" "}
            <Link href="/guides/attractions/hakuba-happo-one-lift-ticket">Happo-one lift ticket</Link>). Alpico&apos;s
            peak bus days are 25 December – 3 January, 11–14 February and 20–23 February. The Nagano–Hakuba express buses
            are reservation-only from 12 December and open two months ahead at 4:00; the Shinjuku bus opens one month
            ahead. So: room first, then the seats, then the rental. How to get there, with every fare, is in{" "}
            <Link href="/guides/transport/tokyo-to-hakuba">Tokyo to Hakuba</Link>; transfers, rental and tours are in{" "}
            <Link href="/guides/attractions/hakuba-ski-tours">Hakuba ski tours</Link>; which resort to ski on
            which day from your base is in the 5-day{" "}
            <Link href="/guides/attractions/hakuba-5-day-ski-itinerary">Hakuba ski itinerary</Link>. Not sure Hakuba is the
            right valley? Compare the <Link href="/guides/attractions/best-ski-resorts-japan">best ski resorts in Japan</Link> first.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(ALPICO_NAGANO_URL, "Alpico, Nagano–Hakuba")} and{" "}
            {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba")}; Happo-one season read {PRIOR}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.pickCta}>
              Hakuba hotels →
            </KlookLink>
            <KlookLink href={naganoHakubaShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Nagano → Hakuba bus →
            </KlookLink>
            <KlookLink href={hakubaAirportShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Airport → Hakuba coach →
            </KlookLink>
          </div>
        </section>

        {/* eSIM line after the bus-booking section (moved from the top, R02). */}
        <EsimQuickLine />

        <KlookTripPrep
          label="Book before you fly"
          heading="What Should You Book with a Hakuba Room?"
          intro="The bed decides the shuttle, so book the room first, then the bus and the gear. Klook prices change by date, so open a listing for the figure on yours."
          items={whereToStayHakubaTripPrep}
        />

        <BookingEsimCard lead="Bus bookings, lift status and the shuttle times — get mobile data before you land for Hakuba." />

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
                    <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                    <path d="M9 21v-6h6v6" />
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
            <h2 className={styles.ctaBannerTitle}>Book the room, then the bus</h2>
            <p className={styles.ctaBannerDesc}>
              Happo for most first trips; the shuttle, the bus seat and the rental follow from where you sleep.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.ctaBannerBtn}>
                Hakuba hotels →
              </KlookLink>
              <KlookLink href={naganoHakubaShuttleBus.url} {...kBtn} className={styles.ctaBannerBtn}>
                Nagano → Hakuba bus →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
