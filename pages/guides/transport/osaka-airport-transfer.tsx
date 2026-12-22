import Head from "next/head";
import NextStepCards from "../../../components/NextStepCards";
import Link from "next/link";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";
import EsimQuickLine from "../../../components/EsimQuickLine";
import BookingEsimCard from "../../../components/BookingEsimCard";
import KlookStayAreas from "../../../components/KlookStayAreas";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import KlookTripPrep from "../../../components/KlookTripPrep";
import { jrHarukaUrl, klookEsim, klookLink, luggageDeliveryCards, nankaiRapitUrl, osakaAirportArrivalPrep, osakaAirportStayAreas, osakaStayAreas } from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { pocketWifi } from "../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { AT_NIGHT, INBOUND_REL, airportTaxiSources, airportTaxiUrls } from "../../../lib/inbound-partners";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Rebuilt 6 Nov 2026 around the answer (task jtk-20261106-05): the page lands on
 * how-do-I-get-there questions, so the first body paragraph answers them and every
 * heading is the question.
 *
 * Read on 6 November 2026:
 *   westjr.co.jp          HARUKA One-way Ticket: ¥1,600 Tennoji, ¥1,900 Osaka/Shin-Osaka,
 *                         ¥2,700 Kyoto, child half; foreign passport plus Temporary
 *                         Visitor status; cannot be bought inside Japan.
 *   nankai.co.jp          Rapi:t minimum 34 min, Airport Express about 45 min; express
 *                         ticket ¥700 / ¥350 (+¥300 onboard, -¥150 ticketless); Digital
 *                         Ticket ¥1,410 / ¥710, Super Seat ¥1,590 / ¥910.
 *   kate.co.jp            Kansai Airport limousine buses, timetables and the midnight
 *                         bus notice; the Nankai Namba midnight bus is suspended.
 *   osaka-monorail.co.jp  Osaka-Airport to Hotarugaike ¥200, about 3 min.
 *
 * Read through the search index on the same date, because the sites refuse automated
 * reads (HTTP 403 or a certificate error):
 *   kansai-airport.or.jp  Haruka times, first and last trains, taxi table, 20% surcharge.
 *   okkbus.co.jp          Itami to Umeda ¥650, 25–30 min; Itami to Shin-Osaka ¥510, 25 min.
 *   osaka-airport.co.jp   Itami stop 9 to Osaka Station, about 30 minutes.
 *
 * Not confirmed from an operator, so deliberately not stated: Nankai's ordinary fare,
 * Nankai's last train and the regular Haruka fare. Klook prices are never quoted.
 *
 * Re-read 23 Nov 2026 (task jtk-20261123-R05), the destination x mode table:
 *   westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/
 *     HARUKA One-way Ticket unchanged: Tennoji ¥1,600, Osaka / Shin-Osaka ¥1,900, Kyoto ¥2,700.
 *   nankai.co.jp/en_railway/ticket/rapit   Rapi:t Digital Ticket ¥1,410 / ¥1,590, unchanged.
 *   nankai.co.jp/en_railway/rapit          minimum 34 min KIX to Namba.
 *   nankai.co.jp/traffic/kix.html          Rapi:t about 38 min, Airport Express about 44 min.
 *   kansai-airport.or.jp/en/access/from-airport/train
 *     Haruka: Tennoji about 30, Shin-Osaka about 50, Kyoto about 75 min. Kansai Airport
 *     Rapid: Tennoji about 45, Osaka about 65 min. Airport Express to Namba about 43 min.
 *   kansai-airport.or.jp/explorekansai/osaka/21821 (Kansai Airport's own article)
 *     Kansai Airport Rapid to Osaka Station ¥1,210, about 65–70 min, no express ticket,
 *     an IC card is enough; Haruka 47 min to Osaka Station, last about 22:16.
 *   kate.co.jp/en/timetable/detail/{OC,UM,UH,KY,ITM}  bus fares, times and last buses
 *     unchanged (OCAT ¥1,400 / 50 min, Osaka Sta. ¥1,800 / 60 min, Kyoto ¥2,800, ITM ¥2,200).
 *   okkbus.co.jp/en/timetable/U/ and /N/ (search index; certificate error on fetch)
 *     Itami to Umeda ¥650, 25–30 min; Itami to Namba ¥650, about 30 min (stand 10).
 *   westjr.co.jp/global/en/howto/icoca/    ICOCA usable on railways and buses across Japan;
 *     visitor ICOCA ¥2,000 incl. ¥500 deposit at the JR ticket office, Kansai-airport Station.
 *   klook.com/activity/15418 (search index)  private KIX transfer, priced per car.
 * Nankai's ordinary fare still not stated: only a 2023 fare-search result was readable.
 *
 * Re-read 3 Dec 2026 (task jtk-20261203-R01), node fetch:
 *   westjr.co.jp HARUKA One-way Ticket   Tennoji ¥1,600, Osaka / Shin-Osaka ¥1,900, Kyoto ¥2,700, unchanged.
 *   nankai.co.jp/en_railway/ticket/rapit Regular ¥1,410 / ¥710, Super ¥1,590 / ¥910, unchanged.
 *   kate.co.jp/en/timetable/detail/UM    ¥1,800, about 60 min; last normal bus 23:45 and the
 *                                        cashless late-night bus 0:15 from Terminal 1 (arr. 1:13).
 *   kate.co.jp/en/timetable/detail/OC    ¥1,400, about 50 min; last bus 21:25 from Terminal 1.
 *   kate.co.jp/en/timetable/detail/NU    Universal Studios Japan ¥1,800 / ¥900, about 1 hr 10 min
 *                                        from Terminal 1, no reservations, last bus 17:10 from T1.
 *   greentomato-j.com/eng/shuttle/kix.php  shared door-to-door shuttle to Osaka hotels, ¥8,800
 *                                        per person one way, only for scheduled arrivals 5:00–20:30.
 * Search index the same day: Klook's KIX airport-transfer page lists its private cars as a
 * 24-hour service; Klook shared transfer 136895 is live (no price quoted, per site rule).
 * So "after midnight" points to the 0:15 bus, a pre-booked private car or a taxi — not a
 * shared shuttle, which stops taking arrivals at 20:30.
 *
 * Re-read 11 Dec 2026 (task jtk-20261211-R01: airport x destination table and the door-to-door
 * comparison), node fetch unless noted:
 *   nankai.co.jp/en_railway/ticket/rapit  ¥1,410 / ¥710 Regular, ¥1,590 / ¥910 Super, unchanged.
 *   nankai.co.jp/en_railway/rapit         minimum 34 min.
 *   kensaku.nankai.co.jp/pc/U2            Kansai Airport–Namba ordinary fare ¥970 (42.8 km), so the
 *                                         Airport Express (about 43 min) is the cheapest ride to Namba.
 *   westjr.co.jp HARUKA One-way Ticket    Tennoji ¥1,600, Osaka / Shin-Osaka ¥1,900, Kyoto ¥2,700, unchanged.
 *   kansai-airport.or.jp/en/access/from-airport/train  Rapi:t 34 (α) / 39 (β), Airport Express 43 min.
 *   kansai-airport.or.jp/en/access/from-airport/taxi   approx. totals with tolls: Kita-ku ¥24,400,
 *     Chuo-ku ¥23,320, Shin-Osaka ¥25,480, USJ ¥21,970, Itami ¥28,630; +20% 22:00–5:00;
 *     MK flat-rate taxi (reservation required, per car, tolls extra) from ¥16,400 to Osaka Umeda.
 *   kate.co.jp OC / UM / NU / KY          ¥1,400 / ¥1,800 / ¥1,800 / ¥2,800; last OCAT 21:25, Osaka Sta.
 *                                         23:45 and 0:15, Kyoto 23:20 (T1); unchanged.
 *   greentomato-j.com KIX shuttle         ¥8,800 per person, arrivals 5:00–20:30, unchanged.
 *   uber.com route page KIX → Osaka Namba (search index; 406 on fetch): average about ¥23,339 over
 *     the past 12 months, about 46 min, labelled as not fixed or guaranteed.
 * ICOCA & HARUKA is not linked: JR West ended that set in 2023; the HARUKA One-way Ticket replaced it.
 *
 * Re-read 22 Dec 2026 (task jtk-20261222-R05: the page leans to "which transfer to book" — every
 * mode in one table, the group-size break-even, late arrivals), node fetch:
 *   kansai-airport.or.jp/en/access/from-airport/taxi  metered totals unchanged (Chuo-ku ¥23,320, Kita-ku
 *     ¥24,400, JR Kyoto Sta. ¥43,150, Itami ¥28,630; access bridge + expressway tolls ¥2,260 to central
 *     Osaka, ¥4,360 to Kyoto); +20% 22:00–5:00; MK flat-rate examples (Umeda from ¥16,400, Kyoto Station
 *     Hachijo Exit from ¥23,800); Yasaka shared shuttle to Kyoto ¥4,300 per person, book by 12:00 two days
 *     ahead; "Ride App Pickup Uber, DiDi, GO" stands at Terminal 1 and Terminal 2; Uber counter at T1 1F.
 *   mk-group.co.jp/osaka/airport/  MK flat-rate table "as of 18 Dec 2026", one way per car, tolls extra:
 *     KIX ⇔ Kita-ku ¥16,400, Chuo-ku / Nishi-ku ¥15,400, Naniwa-ku ¥14,800 (standard car, 4+ seats;
 *     high-grade Alphard, 5 seats, +¥2,000; HiAce, 9 seats, +¥8,000); Itami ⇔ Kita-ku ¥5,700, Chuo-ku
 *     ¥6,100; airport pickup adds parking ¥1,000 at KIX, ¥300 at Itami; ¥500 for a timed standard car.
 *   airport-taxi.tokyo/en/rates  "kansai" block: every Osaka City ward ¥22,790, central Kyoto wards
 *     ¥32,860; "itami" block: Osaka City ¥22,790. Fixed rate, expressway tolls and gasoline surcharge
 *     included, per vehicle. Night / meet-and-greet extras as lib/inbound-partners.ts. Whether
 *     order?from=kansai preselects KIX could not be confirmed (same HTML for every value), so the
 *     button opens the rates page.
 *   kate.co.jp UM / OC / ITM, nankai rapit, westjr HARUKA, greentomato KIX: unchanged.
 * Uber's route-page average is no longer quoted: ride-app fares are not published by an operator.
 */
const CHECKED = checkedLabel("2026-11-23");
const TAXI_CHECKED = checkedLabel("2026-12-11");
/** Rapi:t, Haruka, Nankai's fare, the KIX limousine buses and the taxi table were re-read on this date. */
const RECHECKED = checkedLabel("2026-12-11");
/** Every mode table, the break-even table and the late-arrival table were re-read on this date. */
const R05_CHECKED = "2026-12-22";
const MK_URL = "https://www.mk-group.co.jp/osaka/airport/";

const ROUTE = "/guides/transport/osaka-airport-transfer";
const PAGE_URL = `https://www.japan-travel-kit.com${ROUTE}`;
const TITLE = "Osaka Airport Transfer 2026: KIX to Namba, Umeda & Kyoto";
const DESCRIPTION =
  "Osaka airport transfer 2026: KIX to Namba ¥970 (43 min) or Rapi:t ¥1,410 (34 min), Umeda by Haruka ¥1,900, Itami bus ¥650, and Uber vs taxi vs private car.";

const OFFICIAL_SOURCES = [
  { name: "JR West, HARUKA One-way Ticket", url: "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/" },
  { name: "Nankai, Rapi:t Digital Ticket", url: "https://www.nankai.co.jp/en_railway/ticket/rapit" },
  { name: "Kansai Airport, trains", url: "https://www.kansai-airport.or.jp/en/access/from-airport/train" },
  { name: "Kansai Airport Transportation, bus fares", url: "https://www.kate.co.jp/en/timetable/" },
  { name: "Osaka Airport Transport, Itami buses", url: "https://www.okkbus.co.jp/en/timetable/U/" },
  { name: "Kansai Airport Transportation, USJ bus", url: "https://www.kate.co.jp/en/timetable/detail/NU" },
  { name: "Green Tomato, KIX shared shuttle", url: "https://www.greentomato-j.com/eng/shuttle/kix.php" },
  { name: "Nankai, fare search", url: "https://kensaku.nankai.co.jp/pc/U1" },
  { name: "Kansai Airport, taxi fares", url: "https://www.kansai-airport.or.jp/en/access/from-airport/taxi" },
];

/** Klook's private KIX transfer (listing 15418), priced per car; the page's ad id is applied by KlookLink. */
const kixPrivateTransferUrl = klookLink("https://www.klook.com/en-US/activity/15418-private-kansai-international-airport-transfers-osaka/");
/** Klook's shared KIX → Osaka transfer (listing 136895, 5%), seen live in the search index on 3 Dec 2026. */
const kixSharedTransferUrl = klookLink("https://www.klook.com/en-US/activity/136895-shared-transfer-kansai-airport-to-osaka/");

/**
 * Table 1, airport x destination: the fastest ride, its time and fare, the cheapest ride, and
 * what still runs late. Row 0 is the verdict.
 */
const answerRows = [
  { route: "Verdict", fastest: "Namba: Rapi:t · Umeda, Shin-Osaka, Kyoto: Haruka · USJ: bus · from Itami: bus", time: "34–75 min", fare: "¥1,410–¥2,700", cheapest: "Namba: Nankai Airport Express ¥970 · Umeda: JR Rapid ¥1,210 · Itami: bus ¥650", late: "Only Osaka Station has a bus after midnight (0:15); otherwise a pre-booked car or a taxi" },
  { route: "KIX → Namba / Shinsaibashi",     fastest: "Nankai Rapi:t",          time: "From 34 min",   fare: "¥1,410 (Digital Ticket)", cheapest: "Nankai Airport Express, ¥970, about 43 min", late: "Last OCAT bus 21:25; no midnight bus (suspended); taxi about ¥23,320" },
  { route: "KIX → Umeda / Osaka Station",    fastest: "JR Haruka",              time: "About 45–50 min", fare: "¥1,900 (HARUKA One-way)", cheapest: "JR Kansai Airport Rapid, ¥1,210, about 65–70 min", late: "Yes: bus 23:45 (¥1,800) and 0:15 (¥2,700, cashless)" },
  { route: "KIX → Shin-Osaka",               fastest: "JR Haruka",              time: "About 50 min",  fare: "¥1,900 (HARUKA One-way)", cheapest: "JR Haruka, ¥1,900", late: "Last Haruka about 22:16; taxi about ¥25,480" },
  { route: "KIX → Universal Studios Japan",  fastest: "Limousine Bus",          time: "About 1 hr 10 min", fare: "¥1,800",              cheapest: "Limousine Bus, ¥1,800", late: "Last bus 17:10 from T1; taxi about ¥21,970" },
  { route: "KIX → Kyoto",                    fastest: "JR Haruka",              time: "About 75 min",  fare: "¥2,700 (HARUKA One-way)", cheapest: "JR Haruka, ¥2,700 (bus ¥2,800)", late: "Last Haruka about 22:16, last bus 23:20" },
  { route: "Itami → Umeda",                  fastest: "Limousine Bus",          time: "About 25–30 min", fare: "¥650",                  cheapest: "Limousine Bus, ¥650", late: "Domestic flights only; match the last bus to your flight" },
  { route: "Itami → Namba",                  fastest: "Limousine Bus",          time: "About 30 min",  fare: "¥650",                    cheapest: "Limousine Bus, ¥650", late: "Domestic flights only; match the last bus to your flight" },
  { route: "KIX → Itami",                    fastest: "Direct Limousine Bus",   time: "About 70–75 min", fare: "¥2,200",                cheapest: "Direct Limousine Bus, ¥2,200", late: "Last bus 19:10 from T1; taxi about ¥28,630" },
];

/**
 * Table 2 (R05, 22 Dec 2026), every transfer mode x destination: KIX → Namba / Umeda / Kyoto and
 * Itami → Umeda, with luggage and late-night columns. Row 0 is the verdict. Klook prices are never
 * quoted, and ride-app fares are not published by an operator, so neither has a figure.
 */
const transferRows = [
  { mode: "Verdict", namba: "Train ¥970–¥1,410", umeda: "Train ¥1,210–¥1,900", kyoto: "HARUKA ¥2,700", itami: "Bus ¥650", bags: "Big cases or 3+ people: a per-car transfer", late: "After 0:15: a car booked ahead or a taxi" },
  { mode: "Train (Nankai / JR)", namba: "Airport Express ¥970, 43 min · Rapi:t ¥1,410, 34 min", umeda: "JR Rapid ¥1,210, 65–70 min · Haruka ¥1,900, 47 min", kyoto: "Haruka ¥2,700, 75 min", itami: "Monorail ¥200 + Hankyu", bags: "You carry them; racks on Rapi:t and Haruka", late: "Last Haruka about 22:16" },
  { mode: "Limousine bus", namba: "¥1,400 to OCAT, 50 min", umeda: "¥1,800, 60 min", kyoto: "¥2,800, 85–90 min", itami: "¥650, 25–30 min", bags: "In the hold, no reservation", late: "Osaka Sta. 23:45 and 0:15 (¥2,700, cashless); Kyoto 23:20" },
  { mode: "Shared shuttle", namba: "Green Tomato ¥8,800 a head", umeda: "Green Tomato ¥8,800 a head", kyoto: "Yasaka ¥4,300 a head", itami: "—", bags: "Green Tomato: 2 bags a person", late: "Green Tomato arrivals 5:00–20:30; Yasaka by 12:00 two days ahead" },
  { mode: "Flat-rate taxi (MK)", namba: "¥15,400 Chuo-ku, ¥14,800 Naniwa-ku", umeda: "¥16,400 Kita-ku", kyoto: "From ¥23,800 (Hachijo Exit)", itami: "¥5,700 Kita-ku", bags: "Per car; Alphard (5 seats) +¥2,000, HiAce (9) +¥8,000", late: "Reservation required, 24-hour line; tolls and airport parking extra" },
  { mode: "Fixed-fare car (Airport Taxi)", namba: "¥22,790 (any Osaka City ward)", umeda: "¥22,790", kyoto: "¥32,860 (central wards)", itami: "¥22,790 (Osaka City)", bags: "Alphard: up to 5 people, 1–4 cases; no child seats", late: "24/7; +¥3,500 22:00–5:59; tolls included" },
  { mode: "Metered taxi", namba: "About ¥23,320 with tolls, 50 min", umeda: "About ¥24,400, 50 min", kyoto: "About ¥43,150, 100 min", itami: "—", bags: "Boot space of the car", late: "Taxi rank all night; +20% 22:00–5:00" },
  { mode: "Private transfer (Klook)", namba: "Check price on Klook", umeda: "Check price on Klook", kyoto: "Check price on Klook", itami: "Check price on Klook", bags: "Car size chosen when you book", late: "Listed as a 24-hour service" },
  { mode: "Uber, DiDi, GO (apps)", namba: "Fare shown in the app", umeda: "Fare shown in the app", kyoto: "Fare shown in the app", itami: "—", bags: "Depends on the car sent", late: "Ride-app pickup stands at T1 and T2" },
];

/**
 * Table 3 (R05), KIX → Namba (Chuo-ku) by group size, whole-group cost. MK = ¥15,400 flat rate +
 * ¥2,260 tolls (Kansai Airport's estimate to central Osaka) + ¥1,000 KIX parking; 5 people = the
 * Alphard (+¥2,000). Airport Taxi's Alphard seats 5 with tolls included. A metered taxi's group
 * size is not stated by Kansai Airport, so 5 is left blank.
 */
const groupRows = [
  { mode: "Verdict", p1: "Train", p2: "Train", p3: "Train", p4: "Train (car +¥3,255 each)", p5: "Train (car +¥2,722 each)" },
  { mode: "Nankai Airport Express (¥970 each)", p1: "¥970", p2: "¥1,940", p3: "¥2,910", p4: "¥3,880", p5: "¥4,850" },
  { mode: "Rapi:t (¥1,410 each)", p1: "¥1,410", p2: "¥2,820", p3: "¥4,230", p4: "¥5,640", p5: "¥7,050" },
  { mode: "MK flat-rate taxi, tolls + parking", p1: "¥18,660", p2: "¥18,660", p3: "¥18,660", p4: "¥18,660", p5: "¥20,660" },
  { mode: "— MK per person", p1: "¥18,660", p2: "¥9,330", p3: "¥6,220", p4: "¥4,665", p5: "¥4,132" },
  { mode: "Airport Taxi (fixed, tolls incl.)", p1: "¥22,790", p2: "¥22,790", p3: "¥22,790", p4: "¥22,790", p5: "¥22,790" },
  { mode: "Metered taxi (about)", p1: "¥23,320", p2: "¥23,320", p3: "¥23,320", p4: "¥23,320", p5: "—" },
];

const kixLimousineUrl =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1265375&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F18203-kansai-airport-one-way-transfer-osaka%2F";

const ninjaWifi = pocketWifi("ninja-wifi");

const arrivalPrep = [
  ...osakaAirportArrivalPrep.slice(0, 1),
  {
    label: "Pocket WiFi for airport pickup",
    why: "An alternative to the eSIM for a group or an older phone. It is collected and returned at an airport counter, and counter hours can bind an early or late flight.",
    ctaLabel: "Check the WiFi rental →",
    url: ninjaWifi.affiliateUrl,
  },
  ...osakaAirportArrivalPrep.slice(1),
  luggageDeliveryCards.osakaAirportTransfer,
];

const kixOptions = [
  { option: "Nankai Rapi:t to Namba",           time: "34–38 min",          price: "¥1,410 Digital Ticket",  bestFor: "Namba, Dotonbori" },
  { option: "Nankai Airport Express to Namba",  time: "About 43 min",       price: "¥970 ordinary fare",     bestFor: "Namba with no seat ticket" },
  { option: "JR Haruka to Tennoji",             time: "About 30 min",       price: "¥1,600 discounted",      bestFor: "Tennoji, Abeno" },
  { option: "JR Haruka to Osaka Station",       time: "About 45–50 min",    price: "¥1,900 discounted",      bestFor: "Umeda" },
  { option: "JR Kansai Airport Rapid to Osaka Station", time: "About 65–70 min", price: "¥1,210",           bestFor: "Umeda on a budget, ICOCA" },
  { option: "JR Haruka to Shin-Osaka",          time: "About 50 min",       price: "¥1,900 discounted",      bestFor: "Shinkansen connections" },
  { option: "Limousine Bus to Namba (OCAT)",    time: "About 50 min",       price: "¥1,400",                 bestFor: "Heavy luggage, Namba" },
  { option: "Limousine Bus to Osaka Station",   time: "About 60 min",       price: "¥1,800",                 bestFor: "Heavy luggage, Umeda" },
  { option: "Limousine Bus to Uehommachi",      time: "About 55 min",       price: "¥1,800",                 bestFor: "Uehommachi, Shinsaibashi" },
  { option: "Private transfer (Klook)",         time: "Door to door",       price: "Per car, see Klook",     bestFor: "Families, groups" },
  { option: "Metered taxi to Kita-ku, Osaka",   time: "About 50 min",       price: "About ¥24,400 with tolls", bestFor: "Groups, door to door" },
];

const fareRows = [
  { route: "Kansai Airport → Namba",           service: "Nankai Airport Express, ordinary fare or ICOCA", adult: "¥970", child: "—", source: "Nankai fare search, 2026-12-11" },
  { route: "Kansai Airport → Namba",           service: "Rapi:t Digital Ticket, Regular Seat",  adult: "¥1,410", child: "¥710",   source: "Nankai" },
  { route: "Kansai Airport → Namba",           service: "Rapi:t Digital Ticket, Super Seat",    adult: "¥1,590", child: "¥910",   source: "Nankai" },
  { route: "Kansai Airport → Osaka Station",   service: "JR Kansai Airport Rapid, ordinary ticket or ICOCA", adult: "¥1,210", child: "—", source: "Kansai Airport" },
  { route: "Kansai Airport → Tennoji",         service: "HARUKA One-way Ticket",                adult: "¥1,600", child: "¥800",   source: "JR West" },
  { route: "Kansai Airport → Osaka, Shin-Osaka", service: "HARUKA One-way Ticket",              adult: "¥1,900", child: "¥950",   source: "JR West" },
  { route: "Kansai Airport → Kyoto",           service: "HARUKA One-way Ticket",                adult: "¥2,700", child: "¥1,350", source: "JR West" },
];

const itamiBusRows = [
  { item: "One-way fare",            value: "¥2,200 adult, ¥1,100 child" },
  { item: "Round trip",              value: "¥4,000 adult, valid for 14 days" },
  { item: "Journey time",            value: "About 1 hr 10 min to 1 hr 15 min, Itami to Terminal 1" },
  { item: "From KIX Terminal 1",     value: "8 buses a day: 7:30, 8:50, 10:00, 11:00, 12:00, 14:50, 17:50, 19:10" },
  { item: "From Osaka (Itami) Airport", value: "9 buses a day: 7:00, 8:10, 10:40, 11:40, 12:40, 14:40, 15:40, 17:40, 20:20" },
  { item: "Reservations",            value: "None taken, first come first served" },
  { item: "Itami stand",             value: "Departs from stand 5" },
];

const itmOptions = [
  { option: "Limousine Bus to Umeda",        time: "About 25–30 min", price: "¥650",            bestFor: "Umeda hotels, Osaka Station" },
  { option: "Limousine Bus to Namba",        time: "About 30 min",    price: "¥650",            bestFor: "Namba, Dotonbori (stand 10)" },
  { option: "Limousine Bus to Shin-Osaka",   time: "About 25 min",    price: "¥510",            bestFor: "Shinkansen connections" },
  { option: "Monorail to Hotarugaike, then Hankyu", time: "About 3 min on the monorail", price: "¥200 monorail, Hankyu fare extra", bestFor: "Rail all the way to Umeda" },
];

const kyotoRows = [
  { option: "JR Haruka",              time: "About 75 min",               price: "¥2,700 discounted one-way", note: "Direct to Kyoto Station" },
  { option: "Limousine Bus",          time: "About 1 hr 25 min to 1 hr 30 min", price: "¥2,800",             note: "To Kyoto Station Hachijo Exit" },
];

const lateRows = [
  { option: "JR Haruka",                     last: "About 22:16 from KIX",   note: "Reaches Osaka Station at about 23:03." },
  { option: "Limousine Bus to Namba (OCAT)", last: "About 21:25, Terminal 1", note: "¥1,400." },
  { option: "Limousine Bus to Kyoto",        last: "About 23:20, Terminal 1", note: "¥2,800." },
  { option: "Limousine Bus to Osaka Station", last: "23:45, Terminal 1",     note: "¥1,800, the last bus at the normal fare." },
  { option: "Midnight bus to Osaka Station", last: "0:15, Terminal 1",       note: "Reaches Osaka Station at about 1:13. ¥2,700 adult, ¥1,350 child (checked 23 Nov). Cashless only, and no extra bus runs if it is full." },
  { option: "Private car (Klook)",           last: "Any hour, booked ahead", note: "Klook lists its KIX private transfers as a 24-hour service. Priced per car, booked before you fly." },
  { option: "Fixed-fare car (Airport Taxi)", last: "24/7, booked ahead",     note: "¥22,790 to any Osaka City ward, tolls included, +¥3,500 from 22:00 to 5:59. Bookings for 1:00–4:00 are free to cancel only until 18:00 two days before." },
  { option: "Flat-rate taxi (MK)",           last: "Booked ahead",           note: "¥15,400 to Chuo-ku (Namba), ¥16,400 to Kita-ku (Umeda), tolls and ¥1,000 KIX parking extra; reservation line open 24 hours." },
  { option: "Midnight bus to Nankai Namba",  last: "Suspended",              note: "Kansai Airport Transportation lists this route as not running." },
  { option: "Taxi",                          last: "All night",              note: "Kansai Airport's fare page adds 20% between 22:00 and 5:00, so about ¥27,530 to Namba (¥21,060 fare + 20%, plus ¥2,260 tolls)." },
  { option: "Uber, DiDi, GO",                last: "Subject to cars nearby", note: "Kansai Airport marks ride-app pickup stands at Terminal 1 and Terminal 2; the fare is shown in the app." },
];

const harukaVsRapitRows = [
  { feature: "Operator",           haruka: "JR West",                                   rapit: "Nankai (private rail)" },
  { feature: "One-way fare",       haruka: "¥1,900 Osaka or Shin-Osaka, ¥2,700 Kyoto (discounted)", rapit: "¥1,410 (Digital Ticket)" },
  { feature: "Journey time",       haruka: "Tennoji 30, Osaka 45–50, Shin-Osaka 50, Kyoto 75 min", rapit: "From 34 min to Namba" },
  { feature: "Covered by JR Pass", haruka: "Yes",                                       rapit: "No" },
  { feature: "Kansai Area Pass",   haruka: "Non-reserved seats covered",                rapit: "No" },
  { feature: "Direct to",          haruka: "Tennoji, Osaka, Shin-Osaka, Kyoto",         rapit: "Namba" },
  { feature: "Discount option",    haruka: "HARUKA One-way Ticket",                     rapit: "Rapi:t Digital Ticket" },
];

const destinationRows = [
  { dest: "Namba (Dotonbori, Shinsaibashi)", pick: "Nankai Rapi:t", note: "From 34 min direct, with no change of train." },
  { dest: "Umeda / Osaka Station", pick: "Haruka", note: "About 45 min direct. The limousine bus is about 60 min." },
  { dest: "Tennoji",        pick: "Haruka", note: "About 30 min direct on the JR Haruka." },
  { dest: "Shin-Osaka",     pick: "Haruka", note: "About 50 min direct, for a Shinkansen connection." },
  { dest: "Uehommachi",     pick: "Limousine Bus", note: "About 55 min with no train change, ¥1,800." },
  { dest: "Kyoto",          pick: "Haruka", note: "About 75 min direct, no transfer (¥2,700 discounted one-way, or covered by a JR Pass)." },
];

const harukaPoints = [
  {
    title: "Covered by the JR Pass",
    desc: "The Haruka is operated by JR West and is covered by the Japan Rail Pass. Pass holders can reserve a seat at the JR ticket office at Kansai-airport Station, which JR West lists as open from 5:30am to 11:00pm.",
  },
  {
    title: "Direct connections to Osaka, Kyoto and Shin-Osaka",
    desc: "The Haruka runs directly from Kansai Airport to Tennoji (about 30 min), Osaka Station (about 45–50 min), Shin-Osaka (about 50 min) and Kyoto (about 75 min). If you are continuing to Kyoto or boarding the Shinkansen at Shin-Osaka, you stay in one seat the whole way.",
  },
  {
    title: "A discounted one-way ticket for foreign visitors",
    desc: "JR West's HARUKA One-way Ticket is for holders of a foreign passport entering Japan as a Temporary Visitor. JR West says it cannot be bought inside Japan, so arrange it before you fly. An ICOCA card is a separate purchase from the ticket machines at the station.",
  },
  {
    title: "Runs every 30 to 40 minutes through the day",
    desc: "Kansai Airport lists one train every 30 to 40 minutes from 9am to 8pm and one an hour outside those hours. The first departure is about 6:31am on weekdays and 6:40am on weekends and holidays, and the last is about 10:16pm.",
  },
];

const rapiTPoints = [
  {
    title: "Fastest connection to Namba",
    desc: "Nankai states a minimum of 34 minutes between Kansai Airport and Namba. Namba is the station for Dotonbori and Shinsaibashi, and one of Osaka's two main hubs alongside Umeda.",
  },
  {
    title: "Not covered by the JR Pass",
    desc: "The Rapi:t runs on the Nankai private railway, not JR, so a JR Pass does not cover it. Nankai sells a Rapi:t Digital Ticket that combines the train fare and the express ticket for one chosen date, and it can be refunded in the app until five minutes before departure if unused.",
  },
  {
    title: "Two seat classes, one journey time",
    desc: "Every Rapi:t rider needs a limited express ticket on top of the train fare: ¥700 adult for a Regular Seat or ¥910 for a Super Seat, plus ¥300 if you buy onboard or ¥150 less through Nankai's ticketless service. Both classes are on the same train, so a Super Seat buys more room, not a faster trip.",
  },
];

const tips = [
  {
    title: "KIX is on an artificial island, so factor in extra time",
    desc: "Kansai International Airport is built on a reclaimed island off the Osaka coast, and every road and rail journey crosses the same bridge. Leave extra time when you return for a departing flight.",
  },
  {
    title: "Check which terminal you land at",
    desc: "Limousine buses stop at Terminal 2 first and then Terminal 1, about 15 minutes later. The times in this guide are Terminal 1 times, so a Terminal 2 arrival should board earlier.",
  },
  {
    title: "Buy an ICOCA at the station",
    desc: "ICOCA is the local Kansai IC card. JR West says it is sold from the ticket machines at Kansai-airport Station, and that credit cards cannot be used to buy one, so keep some cash for it.",
  },
  {
    title: "JR Pass users: take the Haruka",
    desc: "If you hold a JR Pass and are heading to Osaka, Kyoto or Shin-Osaka, the Haruka is covered. Reserve a seat at the JR office at the station on arrival, because a Rapi:t ticket is a separate cost for pass holders.",
  },
  {
    title: "ITM is much closer to the city than KIX",
    desc: "Itami Airport (ITM) handles domestic flights only and sits north of central Osaka. The limousine bus to Umeda takes about 25 to 30 minutes, so a connection from a domestic flight into the city is short.",
  },
];

const faqItems = [
  {
    q: "What is the best way to get from Kansai Airport to Osaka?",
    a: "By train for most hotels: the Nankai Rapi:t to Namba from 34 minutes for ¥1,410 (Rapi:t Digital Ticket), and the JR Haruka to Osaka Station (Umeda) or Shin-Osaka in about 45 to 50 minutes for ¥1,900 on the HARUKA One-way Ticket. The limousine bus is ¥1,400 to Namba (OCAT) and ¥1,800 to Osaka Station or Universal Studios Japan, with bags in the hold.",
  },
  {
    q: "What is the cheapest way from KIX to Namba?",
    a: "Nankai's Airport Express, at the ¥970 ordinary fare in about 43 minutes, with no seat ticket and ICOCA accepted. The Rapi:t is ¥440 more at ¥1,410 on the Digital Ticket and about 9 minutes faster; the limousine bus to OCAT is ¥1,400 in about 50 minutes.",
  },
  {
    q: "How much is a private airport transfer in Osaka?",
    a: "Priced per car, not per person: MK's flat-rate taxi from KIX is ¥15,400 to Chuo-ku (Namba) and ¥16,400 to Kita-ku (Umeda) plus tolls and ¥1,000 parking, about ¥18,660 in all to Namba; Airport Taxi's fixed fare is ¥22,790 to any Osaka City ward with tolls included; a metered taxi is about ¥23,320. For four people that is about ¥4,665 each by MK against ¥1,410 on the Rapi:t, so a car buys door-to-door comfort, not a saving.",
  },
  {
    q: "What if you land at KIX late at night?",
    a: "The last Haruka leaves at about 22:16 (Osaka Station about 23:03). After the trains, the limousine bus to Osaka Station runs at 23:45 (¥1,800) and a cashless late-night bus at 0:15 (¥2,700, about 1:13 arrival); the last bus to Kyoto is 23:20. After that it is a car booked before you fly (Airport Taxi adds ¥3,500 from 22:00 to 5:59) or a taxi, which costs 20% more from 22:00 to 5:00. Shared shuttles such as Green Tomato's take arrivals only up to 20:30.",
  },
  {
    q: "How do I get from KIX to Itami?",
    a: "Take the direct limousine bus: about 1 hour 10 to 15 minutes and ¥2,200 for an adult, 8 departures a day from KIX Terminal 1 (the last at 19:10) and no reservations. A taxi is about ¥28,630 with tolls. From Itami into the city, the bus to Umeda or Namba is ¥650 in about 30 minutes.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/transport/osaka-airport-transfer") } });

export default function OsakaAirportTransferPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={PAGE_URL} />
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Transport", item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: TITLE, item: "https://www.japan-travel-kit.com/guides/transport/osaka-airport-transfer" },
              ],
            }),
          }}
        />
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
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              updated,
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
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            {TITLE}
          </h1>
          <p className={styles.heroSubtitle}>
            The fastest ride from Kansai (KIX) and Itami to Namba, Umeda, Shin-Osaka, USJ and Kyoto in one table, then
            private transfers, flat-rate taxis, shuttles and ride apps side by side, with the cost for 1 to 5 people.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Airport × destination table", "Private transfer vs taxi vs train"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* The answer, in the first body paragraph */}
        <p className={styles.bodyText}>
          <strong>KIX to Namba is cheapest on Nankai&apos;s Airport Express, ¥970 in about 43 minutes, and fastest on
          the Rapi:t, from 34 minutes for ¥1,410</strong>; Umeda is ¥1,900 and about 47 minutes on the JR Haruka, and
          from Itami the bus to Umeda is ¥650. <strong>A pre-booked car is priced per car</strong>: MK&apos;s flat-rate
          taxi to Namba comes to about ¥18,660 with tolls and airport parking, and Airport Taxi&apos;s fixed fare is
          ¥22,790 to any Osaka City ward. <strong>So even for four people (about ¥4,665 each against ¥1,410 on the
          Rapi:t) the train stays cheaper; book the car for three or more with big cases, small children or a landing
          after 22:00.</strong>
        </p>
        <p className={styles.bodyText}>
          Landing late, the last Haruka leaves at about 22:16 and the last bus to Osaka Station at 0:15 (cashless);
          after that it is a car booked ahead or a taxi with 20% added. Fares from Nankai, JR West, Kansai Airport,
          Kansai Airport Transportation, MK and Airport Taxi re-checked {checkedLabel(R05_CHECKED)}; Itami buses{" "}
          {CHECKED}.
        </p>

        {/* P01 (11 Dec 2026): Simbye-first eSIM line before the first heading; no eSIM link sat above it. */}
        <EsimQuickLine />
        {/* P01 (13 Dec 2026): arrival block (eSIM + airport transfer) before the first heading. */}
        <ArrivalQuickBlock />

        {/* Destination x mode answer table */}
        <section className={styles.comparisonSection} id="by-destination">
          <span className={styles.sectionLabel}>Airport × destination</span>
          <h2 className={styles.sectionTitle}>What is the best way to get from Kansai Airport to Osaka?</h2>
          <p className={styles.bodyText}>
            Take the Rapi:t to Namba and the Haruka to Umeda, Shin-Osaka or Kyoto; take the limousine bus to USJ or with
            big suitcases, and a pre-booked car for a group with bags or a landing after midnight. Find your airport and hotel area below: the first row is the short answer, and the last
            column says what still runs after a late landing.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Airport → area", "Fastest", "Time", "Adult fare", "Cheapest", "Late arrival"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {answerRows.map((row, i) => (
                    <tr key={row.route} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td>{row.fastest}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.fare}</td>
                      <td>{row.cheapest}</td>
                      <td>{row.late}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-11 (Rapi:t, Nankai&apos;s ordinary fare, Haruka, KIX limousine buses and Kansai
            Airport&apos;s taxi table; JR Rapid and Itami buses 2026-11-23). Adult one-way fares; Haruka fares are JR
            West&apos;s HARUKA One-way Ticket for foreign passport holders on Temporary Visitor status, which cannot be
            bought inside Japan. Bus times are from Terminal 1 and run longer in traffic; taxi figures are Kansai
            Airport&apos;s approximate totals with tolls. Sources:{" "}
            {OFFICIAL_SOURCES.map((s, i) => (
              <span key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
                {i < OFFICIAL_SOURCES.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={kixSharedTransferUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Shared KIX transfer to Osaka on Klook →
            </KlookLink>
            <KlookLink href={kixPrivateTransferUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Private KIX car (any hour) on Klook →
            </KlookLink>
            <KlookLink href={jrHarukaUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              HARUKA ticket on Klook →
            </KlookLink>
            <KlookLink href={nankaiRapitUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Rapi:t ticket on Klook →
            </KlookLink>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Japan eSIM for the ride in →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            What should I book before I land?
          </h3>
          <p className={styles.bodyText}>
            The seat tickets and the phone data are the two things to sort at home: the HARUKA One-way Ticket is not sold
            inside Japan, and an eSIM installed before the flight is working at the bus stand. A private car is the
            option for a group or a late arrival. If the hotel is still open, pick it by the train first:{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link> sets Namba (Rapi:t)
            against Umeda and Shin-Osaka (HARUKA).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={osakaStayAreas[1].url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Namba hotels on Klook →
            </KlookLink>
            <KlookLink href={osakaAirportStayAreas[2].url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Umeda hotels on Klook →
            </KlookLink>
          </div>
        </section>

        {/* A29 (27 Nov 2026): the next step right under the answer — this page sent 0 affiliate_click
            in GA4 for 20–26 Nov. Cards per path in lib/next-step.ts. */}
        <NextStepCards />

        {/* Cheapest */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Cheapest</span>
          <h2 className={styles.sectionTitle}>What is the cheapest way from KIX to Namba?</h2>
          <p className={styles.bodyText}>
            Nankai&apos;s Airport Express is the cheapest, at the ¥970 ordinary fare in about 43 minutes, with no seat
            ticket and ICOCA accepted. The Rapi:t costs ¥440 more on the ¥1,410 Digital Ticket for a reserved seat and
            about 9 minutes saved, and the limousine bus to OCAT is ¥1,400 in about 50 minutes. For Umeda the cheapest is
            the JR Kansai Airport Rapid at ¥1,210, about 65 to 70 minutes, and a JR Pass holder pays nothing extra on the
            Haruka. Last checked: 2026-12-11 on{" "}
            <a href="https://kensaku.nankai.co.jp/pc/U1" target="_blank" rel="noopener noreferrer">Nankai&apos;s fare search</a>{" "}
            (Kansai Airport–Namba, 42.8 km) and{" "}
            <a href={OFFICIAL_SOURCES[2].url} target="_blank" rel="noopener noreferrer">Kansai Airport&apos;s train page</a>.
          </p>
          <p className={styles.bodyText}>
            The JR Rapid stops at many stations and fills up from Hineno and Tennoji, so with large cases the Haruka or
            the bus is the easier ride. Once in the city, our{" "}
            <Link href="/guides/transport/osaka-transportation">Osaka transportation guide</Link> covers the subway and
            day passes. No Osaka subway pass covers the airport train itself; the{" "}
            <Link href="/guides/transport/osaka-metro-pass">Osaka Metro pass</Link> (¥820 weekdays, ¥620 weekends)
            starts paying from your fourth city ride, so on an arrival day an ICOCA is usually cheaper.
          </p>
        </section>

        {/* R05 (22 Dec 2026): every transfer mode in one table, then the group-size break-even */}
        <section className={styles.comparisonSection} id="door-to-door">
          <span className={styles.sectionLabel}>Private transfer vs shuttle vs taxi vs train</span>
          <h2 className={styles.sectionTitle}>How much is a private airport transfer in Osaka?</h2>
          <p className={styles.bodyText}>
            A private car is priced per car: MK&apos;s flat-rate taxi from KIX is ¥15,400 to Chuo-ku (Namba) and ¥16,400
            to Kita-ku (Umeda) plus tolls, and Airport Taxi&apos;s fixed fare is ¥22,790 to any Osaka City ward with
            tolls included. Shared shuttles charge per person (¥8,800 to an Osaka hotel, ¥4,300 to Kyoto), and the
            train or bus is ¥650 to ¥2,800 a head.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Mode", "KIX → Namba", "KIX → Umeda", "KIX → Kyoto", "Itami → Umeda", "Luggage", "Late arrival"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transferRows.map((row, i) => (
                    <tr key={row.mode} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.mode}</td>
                      <td>{row.namba}</td>
                      <td>{row.umeda}</td>
                      <td>{row.kyoto}</td>
                      <td>{row.itami}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.bags}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.late}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Last checked: {R05_CHECKED} —{" "}
            <a href={OFFICIAL_SOURCES[8].url} target="_blank" rel="noopener noreferrer">Kansai Airport&apos;s taxi page</a>{" "}
            (metered totals with tolls, the 20% night rate, MK&apos;s Kyoto example, the Yasaka shuttle and the ride-app
            stands),{" "}
            <a href={MK_URL} target="_blank" rel="noopener noreferrer">MK&apos;s airport flat-rate table</a>{" "}
            (one way per car, tolls extra, ¥1,000 parking for a KIX pickup and ¥300 at Itami),{" "}
            <a href={airportTaxiSources.rates} target="_blank" rel="noopener noreferrer">Airport Taxi&apos;s rates</a>{" "}
            (per vehicle, tolls included),{" "}
            <a href={OFFICIAL_SOURCES[6].url} target="_blank" rel="noopener noreferrer">Green Tomato</a>,{" "}
            <a href={OFFICIAL_SOURCES[3].url} target="_blank" rel="noopener noreferrer">Kansai Airport Transportation</a>,{" "}
            <a href={OFFICIAL_SOURCES[1].url} target="_blank" rel="noopener noreferrer">Nankai</a> and{" "}
            <a href={OFFICIAL_SOURCES[0].url} target="_blank" rel="noopener noreferrer">JR West</a>. Klook prices change by
            date and car size, and ride-app fares are set in the app, so neither is quoted here.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-transfer-table">
            <KlookLink href={kixPrivateTransferUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Book a private KIX transfer on Klook →
            </KlookLink>
            <KlookLink href={kixSharedTransferUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Shared KIX transfer on Klook →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi: KIX to Osaka ¥22,790 per car →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.86rem", color: "var(--text-muted)" }}>
            Airport Taxi&apos;s Alphard takes up to 5 people and 1–4 suitcases; the driver waits 30 minutes free at the
            airport, cancellation is free until 18:00 JST the day before, and 22:00–5:59 adds {AT_NIGHT}. There are no
            child seats, so a family with a toddler should ask Klook&apos;s listing or MK. (Affiliate links.)
          </p>
          <p className={styles.bodyText}>
            Staying near the park? Our <Link href="/guides/attractions/usj-hotels">USJ hotels guide</Link> has the
            direct bus from Kansai Airport to Universal City, and the seven official{" "}
            <Link href="/guides/attractions/usj-hotels#official-hotels">hotels near Universal Studios Japan</Link> are
            all 1 to 4 minutes on foot from the gates.
          </p>
        </section>

        <section className={styles.comparisonSection} id="taxi-worth-it">
          <span className={styles.sectionLabel}>Group size</span>
          <h2 className={styles.sectionTitle}>Is a taxi from KIX to Namba worth it?</h2>
          <p className={styles.bodyText}>
            On price, no: the train is cheaper at every group size. With four people a flat-rate MK car to Namba is about
            ¥4,665 each (¥18,660 with tolls and parking) against ¥1,410 on the Rapi:t, so the car costs about ¥3,255
            more a head; it is worth that for big cases, small children, a hotel far from the station or a landing after
            22:00, when a taxi from the rank adds 20%.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["KIX → Namba, whole group", "1 person", "2 people", "3 people", "4 people", "5 people"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {groupRows.map((row, i) => (
                    <tr key={row.mode} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.mode}</td>
                      <td className={styles.tdPrice}>{row.p1}</td>
                      <td className={styles.tdPrice}>{row.p2}</td>
                      <td className={styles.tdPrice}>{row.p3}</td>
                      <td className={styles.tdPrice}>{row.p4}</td>
                      <td className={styles.tdPrice}>{row.p5}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Last checked: {R05_CHECKED}. Adult fares. MK = ¥15,400 flat rate to
            Chuo-ku + ¥2,260 tolls (Kansai Airport&apos;s estimate to central Osaka) + ¥1,000 KIX parking; 5 people =
            MK&apos;s Alphard (+¥2,000). Metered taxi = Kansai Airport&apos;s approximate total with tolls, by day.
            Sources:{" "}
            <a href={MK_URL} target="_blank" rel="noopener noreferrer">MK</a>,{" "}
            <a href={airportTaxiSources.rates} target="_blank" rel="noopener noreferrer">Airport Taxi</a>,{" "}
            <a href={OFFICIAL_SOURCES[8].url} target="_blank" rel="noopener noreferrer">Kansai Airport</a>,{" "}
            <a href="https://kensaku.nankai.co.jp/pc/U1" target="_blank" rel="noopener noreferrer">Nankai fare search</a>,{" "}
            <a href={OFFICIAL_SOURCES[1].url} target="_blank" rel="noopener noreferrer">Nankai Rapi:t</a>.
          </p>
          <p className={styles.bodyText}>
            To Kyoto the gap narrows: four HARUKA One-way Tickets are ¥10,800, four seats on the Yasaka shared shuttle
            ¥17,200, and MK&apos;s flat rate to Kyoto Station (Hachijo Exit) from ¥23,800 plus ¥4,360 tolls and ¥1,000
            parking, about ¥7,290 each. Itami is the one airport where a car is close to the bus: MK is ¥5,700 to Kita-ku
            (Umeda) plus tolls and ¥300 parking, against ¥650 a head on the bus. Sending the cases on instead is another
            way round it — see{" "}
            <Link href="/guides/transport/japan-luggage-delivery">luggage delivery in Japan</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-group-table">
            <KlookLink href={kixPrivateTransferUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Private KIX car for the family (Klook) →
            </KlookLink>
            <KlookLink href={nankaiRapitUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Rapi:t ticket on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>KIX to Namba</p>
                <p className={styles.verdictStatValue}>Rapi:t (from 34 min)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>KIX to Osaka Station</p>
                <p className={styles.verdictStatValue}>Haruka (about 45 min)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Itami to Umeda</p>
                <p className={styles.verdictStatValue}>Limousine Bus (¥650)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>KIX to Itami</p>
                <p className={styles.verdictStatValue}>Direct bus (¥2,200)</p>
              </div>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* KIX Options */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Kansai International Airport (KIX)</span>
          <h2 className={styles.sectionTitle}>What are all the options from Kansai Airport to Osaka?</h2>
          <p className={styles.bodyText}>
            Take the Nankai Rapi:t if you are staying in Namba and the JR Haruka if you are staying in Umeda, Tennoji
            or Shin-Osaka. The limousine bus suits heavy luggage, and a taxi is the costly door-to-door option.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Time", "Adult price", "Best For"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {kixOptions.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-23 (one-way adult figures from Nankai, JR West, Kansai Airport and Kansai Airport
            Transportation; Kansai Airport&apos;s taxi table {TAXI_CHECKED}). The discounted Haruka price is JR West&apos;s HARUKA One-way Ticket for eligible
            foreign visitors. Times can run longer in traffic.
          </p>
        </section>

        {/* By destination */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By destination</span>
          <h2 className={styles.sectionTitle}>Which airport train is best for my hotel area?</h2>
          <p className={styles.bodyText}>
            Pick the service that stops at your hotel&apos;s station, because a change of train with luggage costs more
            than a few minutes of journey time. Not booked yet? Our guide to{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link>{" "}
            compares the areas by the airport train under each one.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Destination", "Best pick", "Why"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td className={styles.tdPrice}>{row.pick}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={jrHarukaUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Check the Haruka ticket on Klook →
            </KlookLink>
            <KlookLink href={nankaiRapitUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Check the Rapi:t ticket on Klook →
            </KlookLink>
            <KlookLink href={kixLimousineUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Check the limousine bus on Klook →
            </KlookLink>
          </div>
        </section>

        {/* What to book before arrival */}
        <KlookTripPrep
          label="Before you land"
          heading="What should I book before I arrive in Osaka?"
          intro={"With the airport ride settled, these are the other things worth having in place. Our where-to-stay guide below compares the hotel areas by line and airport."}
          items={arrivalPrep}
        />
        <p className={styles.bodyText}>
          Still choosing a base? See{" "}
          <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link>, and plan the days
          around it with our <Link href="/guides/attractions/osaka-2-day-itinerary">2-day Osaka itinerary</Link> or{" "}
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary">3-day Osaka and Kyoto itinerary</Link>; for
          five days in and out of Kansai Airport, with Kobe on the way back, see the{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary">Kansai 5 day itinerary</Link>.
        </p>

        {/* Fares */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Fares</span>
          <h2 className={styles.sectionTitle}>How much is the train from KIX to Namba?</h2>
          <p className={styles.bodyText}>
            The Rapi:t from KIX to Namba is ¥1,410 for an adult (¥710 child) on Nankai&apos;s Rapi:t Digital Ticket,
            fare and Regular Seat together, or ¥1,590 for a Super Seat. To Osaka Station the JR Kansai Airport Rapid is
            ¥1,210 and the Haruka ¥1,900 on the HARUKA One-way Ticket.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Ticket", "Adult", "Child", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map((row) => (
                    <tr key={`${row.route}-${row.service}`}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td>{row.service}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{row.child}</td>
                      <td>{row.source.includes("2026-") ? row.source : `${row.source}, ${CHECKED}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            JR West&apos;s page notes that its prices changed for tickets sold on or after 1 November 2026. Without the
            Digital Ticket, the Rapi:t costs the ordinary train fare plus a ¥700 adult limited express ticket, and the
            Nankai Airport Express needs the ordinary fare alone (¥970, from Nankai&apos;s fare search on 2026-12-11), so
            a paper Rapi:t ticket comes to ¥1,670. The regular Haruka fare is left out because it could not be read from
            JR West on this date. Last checked: 2026-12-11 —{" "}
            <a href={OFFICIAL_SOURCES[1].url} target="_blank" rel="noopener noreferrer">Nankai</a>,{" "}
            <a href={OFFICIAL_SOURCES[0].url} target="_blank" rel="noopener noreferrer">JR West</a>,{" "}
            <a href={OFFICIAL_SOURCES[2].url} target="_blank" rel="noopener noreferrer">Kansai Airport</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nankaiRapitUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Check the Rapi:t ticket on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Haruka vs Rapi:t */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Head-to-head</span>
          <h2 className={styles.sectionTitle}>Haruka or Rapi:t: which train should I take?</h2>
          <p className={styles.bodyText}>
            Take the Rapi:t for Namba and the Haruka for everywhere else on this list. They do not share a city station,
            so your hotel decides, not the fare. See the full{" "}
            <Link href="/guides/transport/haruka-vs-nankai-rapit">HARUKA vs Nankai Rapi:t comparison</Link>.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "JR Haruka", "Nankai Rapi:t"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {harukaVsRapitRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.tdProvider}>{row.feature}</td>
                      <td>{row.haruka}</td>
                      <td>{row.rapit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            One-way adult fares from JR West and Nankai, checked {CHECKED}. Haruka times are from Kansai Airport.
          </p>
        </section>

        {/* Haruka discount */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Haruka discount</span>
          <h2 className={styles.sectionTitle}>Is the Haruka discount ticket worth it?</h2>
          <p className={styles.bodyText}>
            Yes, if you qualify and the Haruka is your train. JR West&apos;s HARUKA One-way Ticket is ¥1,900 to Osaka or
            Shin-Osaka and ¥2,700 to Kyoto, and it includes a reserved or non-reserved ordinary seat with no separate
            express ticket, checked {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            Three limits matter. You need a foreign passport and Temporary Visitor status. JR West says it cannot be
            bought inside Japan, so a plan to buy it at the airport will not work. And you cannot get off at an
            intermediate station, because doing so makes the ticket invalid. If you are riding JR on other trips the
            same day, price the <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> as well
            (¥2,700 for 1 day, ¥5,500 for 3 days), since it covers the Haruka&apos;s non-reserved seats and two
            reserved ones.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrHarukaUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Check the Haruka ticket on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Kyoto */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Kansai Airport to Kyoto</span>
          <h2 className={styles.sectionTitle}>Can I get from Kansai Airport to Kyoto directly?</h2>
          <p className={styles.bodyText}>
            Yes. The JR Haruka runs direct to Kyoto Station in about 75 minutes, and a limousine bus runs direct in about
            1 hour 25 to 30 minutes.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Time", "Adult price", "Arrives"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {kyotoRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td>{row.time}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            JR West, Kansai Airport and Kansai Airport Transportation, checked {CHECKED}. Only buses towards the airport
            require a reservation. First and last departures, the shared shuttle to a Kyoto hotel and what to do after a
            late landing are in{" "}
            <Link href="/guides/transport/kansai-airport-to-kyoto">Kansai Airport to Kyoto</Link>.
          </p>
          <p className={styles.bodyText}>
            Heading to Kyoto? The 1-day{" "}
            JR West <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link> costs the same ¥2,700 as the
            HARUKA One-way Ticket to Kyoto, and covers every other JR ride that day too. Flying out of Kansai Airport
            the next day, the 2-day{" "}
            <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> (¥4,700) is ¥700 under two
            HARUKA singles to and from Kyoto (¥5,400).
          </p>
        </section>

        {/* KIX to ITM */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Between the two airports</span>
          <h2 className={styles.sectionTitle}>How do I get from KIX to Itami?</h2>
          <p className={styles.bodyText}>
            Take the direct limousine bus: about 1 hour 10 to 15 minutes from Terminal 1 and ¥2,200 for an adult (last
            bus 19:10, rechecked {checkedLabel(R05_CHECKED)}). It is infrequent, with 8 departures a day from Terminal 1,
            so check the times against your flight first; a metered taxi between the airports is about ¥28,630 with
            tolls (Kansai Airport&apos;s taxi page).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["KIX to Itami bus", `Checked ${CHECKED}`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {itamiBusRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Kansai Airport Transportation timetable. Some trips are run by Hankyu Kanko Bus. There is no bus from Terminal
            1 between 12:00 and 14:50, so allow for gaps. Confirm the time on the operator&apos;s timetable before you travel.
          </p>
        </section>

        {/* ITM Options */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Itami Airport (ITM)</span>
          <h2 className={styles.sectionTitle}>How do I get from Itami Airport to Osaka?</h2>
          <p className={styles.bodyText}>
            Take the limousine bus: about 25 to 30 minutes to Umeda for ¥650, about 30 minutes to Namba for ¥650, or
            about 25 minutes to Shin-Osaka for ¥510.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Time", "Adult price", "Best For"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {itmOptions.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td>{row.time}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-23 for the Umeda and Namba buses, on{" "}
            <a href={OFFICIAL_SOURCES[4].url} target="_blank" rel="noopener noreferrer">Osaka Airport Transport</a>; the Shin-Osaka bus and Osaka Monorail figures were checked {checkedLabel("2026-11-06")}. Itami handles domestic flights
            only, so most international visitors arrive at KIX. The Umeda bus leaves from stop 9 and the Namba bus from
            stop 10.
          </p>
        </section>

        {/* ICOCA */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>IC card</span>
          <h2 className={styles.sectionTitle}>Can I use ICOCA from the airport?</h2>
          <p className={styles.bodyText}>
            Yes. ICOCA pays the fare on the JR Kansai Airport Rapid and on Nankai trains from the airport, and JR West
            says it works on railways and buses across Japan. The Haruka and the Rapi:t still need a seat ticket on top of
            the fare.
          </p>
          <p className={styles.bodyText}>
            JR West sells a visitor-design ICOCA for ¥2,000, including a ¥500 deposit, at the JR ticket office at
            Kansai-airport Station; it needs a foreign passport and Temporary Visitor status, one per person. Last
            checked: 2026-11-23 on{" "}
            <a href="https://www.westjr.co.jp/global/en/howto/icoca/" target="_blank" rel="noopener noreferrer">JR West&apos;s ICOCA page</a>.
            How to top up and where else it works is in our{" "}
            <Link href="/guides/transport/ic-cards-japan">IC cards guide</Link>.
          </p>
        </section>

        {/* Late night */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Late arrivals</span>
          <h2 className={styles.sectionTitle} id="late-night">What if you land at KIX late at night?</h2>
          <p className={styles.bodyText}>
            The last Haruka leaves Kansai Airport at about 22:16 (Osaka Station about 23:03); after it, the bus to Osaka
            Station runs at 23:45 and a cashless late-night bus at 0:15 from Terminal 1 (about 1:13 at Osaka Station).
            After 0:15 the way in is a car booked before you fly (Airport Taxi ¥22,790 + {AT_NIGHT} at night, or
            MK&apos;s flat rate) or a taxi from the rank with 20% added, and shared shuttles such as Green Tomato&apos;s
            take arrivals only up to 20:30.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Last departure", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {lateRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td>{row.last}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Last checked: {R05_CHECKED} for the Osaka Station and OCAT buses on{" "}
            <a href="https://www.kate.co.jp/en/timetable/detail/UM" target="_blank" rel="noopener noreferrer">Kansai Airport Transportation</a>,
            the taxi surcharge and ride-app stands on{" "}
            <a href={OFFICIAL_SOURCES[8].url} target="_blank" rel="noopener noreferrer">Kansai Airport&apos;s taxi page</a>,{" "}
            <a href={MK_URL} target="_blank" rel="noopener noreferrer">MK</a> and{" "}
            <a href={airportTaxiSources.home} target="_blank" rel="noopener noreferrer">Airport Taxi</a>; Haruka times{" "}
            {CHECKED}. Nankai&apos;s last train is not confirmed here from an operator page, so check Nankai&apos;s
            timetable search for your date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-late-night">
            <KlookLink href={kixPrivateTransferUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Book a late-night private KIX car on Klook →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi: fixed fare, 24/7 →
            </a>
          </div>
        </section>

        {/* Haruka Guide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Haruka Limited Express</span>
          <h2 className={styles.sectionTitle}>What should I know about the Haruka?</h2>
          <div className={styles.stepsList}>
            {harukaPoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <KlookLink
              href={jrHarukaUrl}
              className={styles.pickCta}
              target="_blank"
              rel="sponsored nofollow noopener"
            >
              Book Haruka Express Tickets on Klook →
            </KlookLink>
            <KlookLink
              href="https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F"
              className={styles.pickCta}
              target="_blank"
              rel="sponsored nofollow noopener"
            >
              Book JR Pass (includes Haruka) on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Rapi:t Guide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Nankai Rapi:t</span>
          <h2 className={styles.sectionTitle}>What should I know about the Rapi:t?</h2>
          <div className={styles.stepsList}>
            {rapiTPoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <KlookLink
            href={nankaiRapitUrl}
            className={styles.pickCta}
            target="_blank"
            rel="sponsored nofollow noopener"
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            Book Nankai Rapi:t Tickets on Klook →
          </KlookLink>
        </section>

        {/* Limousine Bus */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Airport Limousine Bus</span>
          <h2 className={styles.sectionTitle}>Should I take the limousine bus from Kansai Airport?</h2>
          <p className={styles.bodyText}>
            Take it if you have heavy luggage or a stop near your hotel. The Airport Limousine Bus serves both KIX and ITM,
            with direct routes to Osaka Station, Namba (OCAT), Uehommachi and Kyoto. Airport departures to the city take no
            reservations, so seats are first come, first served.
          </p>
          <p className={styles.bodyText}>
            Or leave the case out of the journey: an Osaka or Kyoto hotel can send it to Kansai Airport ahead of your
            flight, and you collect it on the Terminal 1 departure floor — the guide to{" "}
            <Link href="/guides/transport/japan-luggage-delivery" style={{ color: "var(--red)", fontWeight: 600 }}>
              luggage delivery in Japan
            </Link>{" "}
            has the deadlines, Yamato&apos;s rates and the counters.
          </p>
          <p className={styles.bodyText}>
            On the way back out, allow extra time if you shopped tax-free: from 1 November 2026{" "}
            <Link href="/guides/money/tax-free-shopping-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              Japan tax free shopping is a refund
            </Link>{" "}
            that needs a customs check at a terminal in the Kansai Airport departure lobby before you check your
            bags, with the goods still in your hand luggage.
          </p>
          <KlookLink
            href={kixLimousineUrl}
            className={styles.pickCta}
            target="_blank"
            rel="sponsored nofollow noopener"
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            Book Kansai Airport Limousine Bus on Klook →
          </KlookLink>
        </section>

        {/* Tips */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Tips</span>
          <h2 className={styles.sectionTitle}>What should I know before arriving at Kansai Airport?</h2>
          <div className={styles.stepsList}>
            {tips.map((tip, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{tip.title}</p>
                  <p className={styles.stepDesc}>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Need a SIM card at the airport before the train? Kansai Terminal 1 lists SIM vending machines on 1F, two of
            them open 24 hours, and SIM counters open 06:00–23:00; our{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" style={{ color: "var(--accent)", fontWeight: 600 }}>
              SIM card at the airport guide
            </Link>{" "}
            lists every counter and machine by terminal (checked 20 Nov 2026). Which plan to buy, KDDI&apos;s povo
            Osaka eSIM and the free Wi-Fi at KIX and Itami are in our{" "}
            <Link href="/guides/esim/japan-esim-osaka" style={{ color: "var(--accent)", fontWeight: 600 }}>
              eSIM for Osaka
            </Link>{" "}
            guide.
          </p>
        </section>

        <BookingEsimCard lead="Landing at Kansai? Get mobile data before you fly." />

        {/* Where to stay for easy airport access */}
        <KlookStayAreas
          heading="Where should I stay for an easy airport run?"
          intro="Kansai Airport splits neatly by hotel: the Rapi:t serves one side of Osaka and the Haruka the other, and whichever one stops near your hotel is usually the right answer. If the booking is still open, choosing one of these areas settles both the arrival and the trip back out."
          areas={osakaAirportStayAreas}
          mapPlace="namba"
        />

        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Osaka airport transfer FAQ</h2>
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

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/attractions/where-to-stay-in-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Where to Stay in Osaka 2026: Namba vs Umeda vs Shin-Osaka</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kansai-area-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kansai Area Pass (2026): Prices, What It Covers &amp; Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/haruka-vs-nankai-rapit" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="5" width="16" height="11" rx="2" />
                  <path d="M4 11h16M8 16l-1 3M16 16l1 3" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Haruka vs Nankai Rapi:t (2026): Best Train from Kansai Airport?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-2-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka 2-Day Itinerary</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka and Kyoto 3-Day Itinerary</p>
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
            <Link href="/guides/transport/jr-pass-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M2 10h20" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Pass Guide 2026: Is It Worth It for Your Japan Trip?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/ic-cards-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>IC Cards in Japan 2026: Suica, Pasmo &amp; How to Use Them</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Travelling across Japan by rail?</h2>
            <p className={styles.ctaBannerDesc}>
              A JR Pass covers the Haruka from Kansai Airport and all Shinkansen services between Osaka, Kyoto, and Tokyo. Find out if it&apos;s worth it for your itinerary.
            </p>
            <Link href="/guides/transport/jr-pass-guide" className={styles.ctaBannerBtn}>
              Read the JR Pass Guide →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
