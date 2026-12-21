import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTripPrep from "../../../components/KlookTripPrep";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { priceById, checkedLabel } from "../../../lib/attraction-prices";
import {
  jrKansaiAreaPass3276,
  klookEsim,
  kyotoFushimiInariWalkingTour,
  kyotoGionNightWalkingTour,
  kyotoHighlightBusTour,
  kyotoKimonoAiwafukuKiyomizu,
  kyotoKimonoOokiniArashiyama,
  kyotoKimonoYumeyakata,
  kyotoTwoDayStayAreas,
  kyotoTwoDayTripPrep,
  saganoHozugawaGuaranteedTour,
  saganoRomanticTrainTicket,
  shinkansenTokyoKyoto,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Two days in Kyoto, written as a timed plan: a time, a place, the ride and its
 * fare, how long to allow, and whether anything needs booking, for every stop.
 * Added 29 Oct 2026; restructured 2 Dec 2026 (Rank R05) to the shape the AI-mode
 * request "plan a 2-day, 1-night kyoto itinerary ... with times for each stop"
 * asks for: Day 1 Higashiyama (Kiyomizu-dera, Yasaka Shrine, Gion), Day 2
 * Fushimi Inari at first light then Arashiyama, both days from Kyoto Station.
 *
 * Why it exists next to the other Kyoto plans:
 *  - kyoto-1-day-itinerary: one day or a day trip from Osaka, routed by half-day;
 *  - kyoto-3-day-itinerary: three nights, with a day trip (Nara / Uji) added;
 *  - osaka-kyoto-3-day-itinerary: both cities from one hotel;
 *  - this page: two days and one or two nights in Kyoto only, timed per stop.
 * None of them is merged: the day counts are the searches, and each page links
 * the others with day-count anchors.
 *
 * Figures, each from the operator's own page (read 2 Dec 2026 unless dated):
 *   westjr.co.jp keihanshin fare press PDF (240515)  revised km-band fares from
 *     1 Apr 2025: 1–3 km ¥150, 4–6 ¥180, 7–10 ¥200, 11–15 ¥240 (both columns)
 *   city.kyoto.lg.jp JR connecting commuter table   puts Inari in the 1–3 km band
 *     (jrkyoto202304.pdf) and Saga-Arashiyama in the 11–15 km band — so
 *     Kyoto–Inari ¥150 and Kyoto–Saga-Arashiyama ¥240
 *   westjr.co.jp Kyoto City Travel Map PDF            Kyoto–Inari 5 min; bus 100/206
 *     to Gojozaka 15 min; Emmachi → Kinkakuji-michi by bus 204/205 9 min
 *   www2.city.kyoto.lg.jp fare_bus.html              city bus ¥230 flat, EX bus ¥500
 *   city.kyoto.lg.jp/kotsu/page/0000240757.html      subway ¥220 / 260 / 290 / 330 / 360
 *   kiyomizudera.or.jp/news/open-hour.php            6:00–18:00 (18:30 Jul–Aug)
 *   nijo-jocastle.city.kyoto.lg.jp                   8:45–16:00 (close 17:00), Ninomaru
 *     reception to 16:10; ¥800 / ¥1,300; closed 29–31 Dec; Ninomaru-goten closed
 *     Tuesdays in Jan, Jul, Aug, Dec and 26–28 Dec, 1–3 Jan
 *   shokoku-ji.jp                                    Kinkaku-ji 9:00–17:00
 *   plus.kyoto.travel                                Randen ¥250 adult flat
 *   eco.mtk.nao.ac.jp/koyomi (NAOJ, Kyoto)           Dec–Feb sunrise / sunset
 * Carried with their original dates: Kyoto City Tourism Association travel times
 * and the Okoshi Bus (29 Oct), the ¥1,100 Subway & Bus 1-Day Pass (26 Oct), the
 * torokko fare and winter closure (7 Nov, our Sagano guide).
 *
 * The "time to allow" column is a planning allowance, labelled as such. No Klook
 * price appears anywhere: Klook prices change by date.
 */

/** Figures read off the official sites for this page. */
const OWN_ISO = "2026-10-29";
const OWN = checkedLabel(OWN_ISO);
/** The 2 Dec 2026 re-check: fares, hours and the winter table. */
const CHECKED_ISO = "2026-12-02";

/** Dates carried over from our own Kyoto guides. */
const KYOTO_CITY_CHECKED = checkedLabel("2026-10-26");
const SAGANO_CHECKED = checkedLabel("2026-11-07");

const KIYOMIZU_ADULT = "¥500";
const NIJO_ADULT = "¥1,300";
/** Official adult price, from data/attraction-prices.json (ginkakuji). */
const GINKAKU_ADULT = priceById("ginkakuji").adult;
const PASS_ADULT = "¥1,100";
const BUS_FARE = "¥230";
const JR_INARI = "¥150";
const JR_SAGA = "¥240";
const DAY1_FARES = "¥900–¥980";
const DAY2_FARES = "¥780";
const TWO_DAY_FARES = "about ¥1,700";

type Stop = {
  time: string;
  place: string;
  /** Ride and official fare. */
  getting: string;
  /** Our planning allowance, not an operator figure. */
  allow: string;
  booking: string;
};

/** Row 0 of each day is the summary (conclusion) row. */
const day1: Stop[] = [
  {
    time: "Day 1 in one line",
    place: "Kiyomizu-dera → Sannenzaka → Yasaka Shrine → Nishiki Market → Nijo Castle → Gion",
    getting: `One bus out, two subway rides, one bus home: ${DAY1_FARES} for an adult, about 1 hour of riding`,
    allow: "7:30 to about 21:00",
    booking: "Nothing required",
  },
  {
    time: "7:30",
    place: "Leave Kyoto Station",
    getting: `City Bus 100 or 206 to Gojozaka, ${BUS_FARE} flat — about 15 minutes, then about 10 minutes uphill on foot`,
    allow: "25–30 min",
    booking: "No. At weekends the EX100 limited express bus is ¥500",
  },
  {
    time: "8:00",
    place: "Kiyomizu-dera (open from 6:00)",
    getting: "On foot",
    allow: "1 hour",
    booking: `No — ${KIYOMIZU_ADULT} adult at the gate`,
  },
  {
    time: "9:00",
    place: "Sannenzaka and Ninenzaka lanes",
    getting: "On foot, downhill from the temple gate",
    allow: "45 min–1 hour",
    booking: "No (a kimono dressing slot, if you want one)",
  },
  {
    time: "10:15",
    place: "Yasaka Shrine and Maruyama Park",
    getting: "On foot, north along the lanes",
    allow: "45 min",
    booking: "No",
  },
  {
    time: "11:30",
    place: "Lunch at Nishiki Market",
    getting: "On foot, west along Shijo-dori over the Kamo river",
    allow: "1–1.5 hours",
    booking: "No",
  },
  {
    time: "13:15",
    place: "Nijo Castle and the Ninomaru-goten Palace",
    getting: "Subway from Shijo: Karasuma Line to Karasuma Oike, Tozai Line to Nijojo-mae — ¥220–¥260 by zone",
    allow: "1.5–2 hours (last entry 16:00, palace reception to 16:10)",
    booking: `No — ${NIJO_ADULT} with the palace at the gate; Honmaru-goten by advance web ticket only`,
  },
  {
    time: "15:45",
    place: "Back east to Gion",
    getting: "Tozai Line Nijojo-mae → Higashiyama or Sanjo Keihan, ¥220–¥260",
    allow: "15 min",
    booking: "No",
  },
  {
    time: "16:00–21:00",
    place: "Hanamikoji and the Shirakawa lanes, then dinner in Pontocho",
    getting: `On foot; ${BUS_FARE} bus or the subway back to the hotel`,
    allow: "3–5 hours",
    booking: "Only if you want a guided Gion walk",
  },
];

const day2: Stop[] = [
  {
    time: "Day 2 in one line",
    place: "Fushimi Inari at 7:00 → Arashiyama bamboo grove → Togetsukyo → Sagano Romantic Train or Kinkaku-ji",
    getting: `JR only: ${JR_INARI} + ${JR_INARI} + ${JR_SAGA} + ${JR_SAGA} = ${DAY2_FARES} via Kyoto Station, about 40 minutes of riding`,
    allow: "6:50 to about 17:00",
    booking: "Only the Sagano Romantic Train seat",
  },
  {
    time: "6:50",
    place: "Leave Kyoto Station",
    getting: `JR Nara Line to Inari, ${JR_INARI}, about 5 minutes — local, Regional Rapid and Miyakoji Rapid trains all stop`,
    allow: "10 min",
    booking: "No",
  },
  {
    time: "7:00",
    place: "Fushimi Inari Taisha — the Senbon Torii and the lower gates",
    getting: "JR Inari station faces the shrine gate",
    allow: "1.5 hours to Yotsutsuji and back; 2–3 hours for the summit",
    booking: "No — free, and the gate paths are open before the shrine office",
  },
  {
    time: "8:45",
    place: "Inari → Kyoto → Saga-Arashiyama",
    getting: `JR Nara Line back to Kyoto (${JR_INARI}), then JR Sagano Line Rapid, about 11 minutes (${JR_SAGA}); board from the back of the platform`,
    allow: "35–40 min with the change",
    booking: "No",
  },
  {
    time: "9:30",
    place: "Arashiyama bamboo grove and Tenryu-ji",
    getting: "On foot from Saga-Arashiyama",
    allow: "1.5 hours",
    booking: "No — the grove is a public path",
  },
  {
    time: "11:00",
    place: "Togetsukyo bridge, then lunch on Arashiyama's main street",
    getting: "On foot — about 8 minutes from the station on the city's own figure",
    allow: "1.5 hours",
    booking: "No",
  },
  {
    time: "13:00",
    place: "Sagano Romantic Train (runs to 29 Dec 2026, then from 1 Mar 2027) — or Kinkaku-ji",
    getting: `Torokko Saga is beside JR Saga-Arashiyama, a 25-minute run. For Kinkaku-ji: JR to Emmachi, then City Bus 204 or 205 to Kinkakuji-michi, about 9 minutes (${BUS_FARE})`,
    allow: "2–3 hours",
    booking: "Torokko: reserved seat, ¥880 adult one way. Kinkaku-ji: no booking, closes 17:00",
  },
  {
    time: "16:30",
    place: "Back to Kyoto Station",
    getting: `JR Sagano Line, ${JR_SAGA}, about 11 minutes — or bus 205 from Kinkaku-ji`,
    allow: "Evening free",
    booking: "No",
  },
];

/** Kyoto sunrise and sunset, NAOJ, for the winter section. Row 0 is the summary. */
const winterRows = [
  { date: "December to February, in one line", sunrise: "6:29–7:05", sunset: "16:45–17:51", note: "Earliest sunset 16:45 in early December — the Day 1 Gion evening is dark from about 17:00, and first light at Fushimi Inari is about 7:00, not 6:00" },
  { date: "1 Dec 2026", sunrise: "6:46", sunset: "16:45", note: "Kinkaku-ji closes 17:00 — a quarter of an hour after sunset" },
  { date: "15 Dec 2026", sunrise: "6:57", sunset: "16:47", note: "Ninomaru-goten closed on Tuesdays all December" },
  { date: "31 Dec 2026", sunrise: "7:05", sunset: "16:55", note: "Nijo Castle closed 29–31 Dec; torokko not running from 30 Dec" },
  { date: "15 Jan 2027", sunrise: "7:05", sunset: "17:08", note: "Latest sunrise of the winter — a 7:00 Fushimi Inari start is at first light" },
  { date: "1 Feb 2027", sunrise: "6:56", sunset: "17:25", note: "Okoshi Bus Kiyomizu-dera Line has ended (last scheduled day 29 Jan 2027)" },
  { date: "28 Feb 2027", sunrise: "6:29", sunset: "17:51", note: "Last day before the torokko reopens on 1 March 2027" },
];

/** Admissions and hours, each against the operator's own site with the date read. */
const ticketRows = [
  {
    stop: "Both days, in one line",
    price: `¥1,800 of admissions on Day 1 (Kiyomizu-dera ${KIYOMIZU_ADULT} + Nijo Castle ${NIJO_ADULT}); Day 2 is free unless you add the torokko or Kinkaku-ji`,
    hours: "The two hard edges: Nijo Castle last entry 16:00 on Day 1, Kinkaku-ji 17:00 on Day 2",
    booking: "Only the torokko seat",
    note: `Transport on top: ${DAY1_FARES} on Day 1 and ${DAY2_FARES} of JR on Day 2`,
    source: "Rows below",
  },
  {
    stop: "Fushimi Inari Taisha (Day 2)",
    price: "No admission charge",
    hours: "The gate paths are open and unstaffed outside shrine-office hours, which is why the dawn slot works",
    booking: "Not needed",
    note: "The one stop in two days where timing is the entire decision — the Senbon Torii fills from mid-morning and empties again after dark",
    source: `Kyoto City's own access page, ${OWN}`,
  },
  {
    stop: "Kiyomizu-dera (Day 1)",
    price: `${KIYOMIZU_ADULT} adult, ¥200 elementary and junior high`,
    hours: "6:00 open, 18:00 close (18:30 in July and August); 21:00 reception cut-off during the spring, summer and autumn night viewings",
    booking: "Not needed",
    note: "A 6:00 opening is the earliest of any major Kyoto temple, which is why Day 1 can start here at 8:00 ahead of the tour groups",
    source: `kiyomizudera.or.jp — hours ${checkedLabel(CHECKED_ISO)}, admission ${OWN}`,
  },
  {
    stop: "Nijo Castle (Day 1)",
    price: `¥800 castle only, ${NIJO_ADULT} with Ninomaru-goten Palace; ¥400 junior and senior high, ¥300 elementary, free below`,
    hours: "8:45–16:00, closing 17:00 (palace reception to 16:10); closed 29–31 December; Ninomaru-goten closed every Tuesday in January, July, August and December, and 26–28 December and 1–3 January",
    booking: "Only for Honmaru-goten",
    note: "Castle admission drops to ¥700 with a same-day Subway & Bus 1-Day Pass, and Honmaru-goten is by advance web reservation only",
    source: `nijo-jocastle.city.kyoto.lg.jp, ${checkedLabel(CHECKED_ISO)}`,
  },
  {
    stop: "Arashiyama bamboo grove and Togetsukyo (Day 2)",
    price: "No admission charge for either",
    hours: "Open paths; Tenryu-ji beside the grove charges its own separate admission",
    booking: "Not needed",
    note: "The grove is a public path, which is exactly why it is unbearable at 11:00 and quiet at 8:00",
    source: `Kyoto City's own access page, ${OWN}`,
  },
  {
    stop: "Sagano Romantic Train (Day 2)",
    price: "¥880 adult, ¥440 child one way to 29 Dec 2026; ¥1,500 and ¥750 with a seat from 1 Mar 2027",
    hours: "A 7.3 km, 25-minute run; closed 30 Dec 2026 – 28 Feb 2027",
    booking: "Reserved car and seat",
    note: "The only reserved-seat ride in these two days. Our Sagano guide covers the season, the 2027 changes and what happens when the train is not running",
    source: `the operator's own fare, ${SAGANO_CHECKED}`,
  },
  {
    stop: "Kinkaku-ji (Day 2 afternoon option)",
    price: "Published on the temple's own site; no figure is quoted here — see the note",
    hours: "9:00–17:00",
    booking: "Not needed",
    note: "The temple has an admission revision notice posted on shokoku-ji.jp and the amount on it is an image, so no figure is printed here. Confirm at the gate",
    source: `shokoku-ji.jp, ${checkedLabel(CHECKED_ISO)}`,
  },
  {
    stop: "Ginkaku-ji (alternative)",
    price: `${GINKAKU_ADULT} adult from 1 April 2026, ¥500 elementary and junior high, preschool free`,
    hours: "Published on the temple's own site",
    booking: "Not needed",
    note: "The one Kyoto admission that doubled this year — the temple's own revision notice took the adult rate from ¥500 to ¥1,000 on 1 April 2026",
    source: `shokoku-ji.jp revision notice, ${OWN}`,
  },
  {
    stop: "JR fares for Day 2",
    price: `Kyoto–Inari ${JR_INARI}, Kyoto–Saga-Arashiyama ${JR_SAGA} adult, each way`,
    hours: "Inari about 5 minutes, Saga-Arashiyama about 11 minutes by Rapid",
    booking: "Not needed",
    note: `JR West's km-band fares since 1 April 2025 (1–3 km ¥150, 11–15 km ¥240). Neither city pass covers JR, which is why Day 2 is pay-as-you-go: ${DAY2_FARES} for the four rides`,
    source: `westjr.co.jp fare revision PDF and Kyoto City's JR connecting-fare table, ${checkedLabel(CHECKED_ISO)}`,
  },
  {
    stop: "City bus and subway fares for Day 1",
    price: `${BUS_FARE} flat city bus; subway ¥220 / ¥260 / ¥290 / ¥330 / ¥360 by zone`,
    hours: "—",
    booking: "Not needed",
    note: `Day 1 is two ${BUS_FARE} bus rides and two short subway rides: ${DAY1_FARES}`,
    source: `Kyoto City Transportation Bureau, ${checkedLabel(CHECKED_ISO)}`,
  },
  {
    stop: "Subway & Bus 1-Day Pass",
    price: `${PASS_ADULT} adult, ¥550 child (Subway 1-Day Pass ¥800 and ¥400)`,
    hours: "One calendar day",
    booking: "Not needed",
    note: `Flat city-bus fare is ${BUS_FARE} a ride, so about five rides break even — and the pass also knocks ¥100 off Nijo Castle admission`,
    source: `Kyoto City Transportation Bureau, ${KYOTO_CITY_CHECKED}`,
  },
  {
    stop: "Okoshi Bus “Kiyomizu-dera Line” (Day 1 alternative)",
    price: "¥1,500 adult, ¥1,000 child — one ride with a guide, Kiyomizu-dera admission included",
    hours: "1 July 2026 to 29 January 2027 (scheduled), weekdays only; not on weekends, public holidays, 13–14 August, 29–31 December or 4 January",
    booking: "Advance reservation and prepayment required",
    note: "Keihan Bus runs it between Kyoto Station, Keihan Shichijo-mae, Gojo-zaka and Nishi Hongwan-ji-mae — the one direct route from the station to the temple gate on a weekday",
    source: `kyoto.travel, ${OWN}`,
  },
  {
    stop: "Limited express bus EX100 / EX101 (Day 1 alternative)",
    price: "¥500 a ride",
    hours: "Weekends and public holidays",
    booking: "Not needed",
    note: `The weekend counterpart to the Okoshi route, and more than twice the flat ${BUS_FARE} fare — worth it precisely on the days the ordinary 100 and 206 buses are full`,
    source: `kyoto.travel, ${OWN}`,
  },
];

/** Where to stay for two days, with the condition each area carries. */
const stayRows = [
  {
    area: "Kyoto Station",
    door: "Tokaido Shinkansen, every Haruka from Kansai Airport, the Karasuma subway line, the JR Nara and Sagano lines, and the terminus of the 100 and 101 sightseeing buses",
    sights: "Fushimi Inari 10 min, Saga/Arashiyama 25 min, Higashiyama 35 min, Kinkaku-ji 40 min — the base all four are measured from",
    snag: "The evenings are the weakest of the four: Pontocho and Gion are a ride away rather than a walk",
    pick: "The default for one or two nights. Day 1 starts on the 100 or 206 bus from the station and Day 2 is all JR from the same concourse, and the arrival and departure cost you nothing.",
  },
  {
    area: "Karasuma Oike / Shijo",
    door: "The one crossing of the Karasuma and Tozai subway lines, plus Hankyu Kyoto-Kawaramachi and Keihan Sanjo for Osaka",
    sights: "Both subway lines from the door, so the Day 1 Nijo Castle afternoon and the Gion evening are a short ride or a walk",
    snag: "Not on the JR network, so Day 2 starts with the Karasuma Line down to Kyoto Station for Fushimi Inari",
    pick: "If you want the Gion and Pontocho evening on foot — which on a two-day trip is most people.",
  },
  {
    area: "Gion / Higashiyama",
    door: "The 100 bus from Kyoto Station, the Tozai line at Higashiyama and Sanjo-Keihan, and Keihan at Gion-Shijo",
    sights: "Kiyomizu-dera from its 6:00 opening on foot, and the Sannenzaka lanes before any coach arrives",
    snag: "The furthest of the four from the shinkansen platforms, with a bus or two changes at each end",
    pick: "If an empty Kiyomizu-dera at dawn is the picture you came for. Nothing else buys that.",
  },
  {
    area: "Arashiyama",
    door: "JR Sagano Line and the Keifuku Randen — neither the city buses nor the two subway lines reach it",
    sights: "The bamboo grove and Togetsukyo on foot, before the day-trippers; everything else is a journey",
    snag: "Kyoto City puts Saga/Arashiyama 25 minutes from Kyoto Station, which is a long way to carry cases for two nights",
    pick: "Three nights or more. On two, it costs you more in crossings than the empty grove is worth.",
  },
];

/** Long-distance and airport access, operators' and official bodies' own figures. */
const accessRows = [
  {
    route: "Tokyo → Kyoto, Tokaido Shinkansen",
    time: "Approx. 130 min on Nozomi, 170 min on Hikari",
    fare: "By date and seat class — non-reserved, reserved and Green Car",
    note: `The official Kyoto travel guide's own figures, read ${OWN}. Nozomi is not covered by the nationwide JR Pass, which is the single fact that decides whether a pass helps you here.`,
  },
  {
    route: "Osaka Station → Kyoto Station, JR Special Rapid",
    time: "Approx. 30 min",
    fare: "Ordinary fare, nothing reserved",
    note: `kyoto.travel's own figure, read ${OWN}. The cheapest way in from an Osaka base, with nothing to book and no reason to buy a pass for the hop alone.`,
  },
  {
    route: "Osaka-umeda → Kyoto-Kawaramachi, Hankyu",
    time: "Approx. 45 min",
    fare: "Ordinary fare",
    note: `Also kyoto.travel, read ${OWN}. Lands you at Shijo rather than at Kyoto Station, which is the better end of the city if your base is central.`,
  },
  {
    route: "Kansai Airport → Kyoto, JR Haruka",
    time: "Direct, no transfer",
    fare: "JR West's discounted one-way for foreign passport holders entering as temporary visitors goes ¥2,200 → ¥2,700 from 1 November 2026",
    note: "JR West's own published increase, read 27 October 2026 for our Osaka itinerary. If your trip straddles that date, the inbound and outbound tickets are not the same price.",
  },
  {
    route: "Kyoto Station → JR Inari (Fushimi Inari)",
    time: "About 5 minutes on JR West's map (kyoto.travel: about 9)",
    fare: `${JR_INARI} adult`,
    note: `All Miyakoji Rapid, Regional Rapid and local trains stop at JR Inari. Kyoto City's own guide advises against City Bus South No. 5 for this trip — it records timing variations of more than 24 minutes. Read ${OWN}.`,
  },
  {
    route: "Kyoto Station → Saga-Arashiyama, JR Sagano Line",
    time: "About 11 minutes by Rapid",
    fare: `${JR_SAGA} adult`,
    note: `Both Rapid and local trains stop. The city's advice: the Sagano platform is a walk from the main concourse, the front cars fill first so board from the back, and it is about 8 minutes on foot from the station to Togetsukyo. Read ${OWN}.`,
  },
];

const bookingWindow = [
  {
    title: "Weeks ahead — the Sagano Romantic Train, if Day 2 includes it",
    desc: "The only reserved-seat ride in these two days: a specific car and seat on a line that is closed from 30 December 2026 to 28 February 2027 and gets a new train and a seat fee on 1 March 2027. It is also the one thing a rained-off morning cannot be moved around, so check the season before you build the day on it.",
  },
  {
    title: "A week or two ahead — a kimono dressing slot and a tea ceremony",
    desc: "These are appointments, not tickets. Kyoto's kimono shops take a dressing time and hand the outfit back on a deadline — the Yumeyakata listing asks for a same-day return by 17:30 — which means the kimono day has to be the day with no evening train in it.",
  },
  {
    title: "The night before — the Okoshi Bus Kiyomizu-dera Line, on a weekday",
    desc: "Keihan Bus's direct Kyoto Station to Gojo-zaka route needs advance reservation and prepayment, and it does not run at weekends or on public holidays. On a weekend the ¥500 EX100 and EX101 limited express buses need nothing at all.",
  },
  {
    title: "Nothing at all — Fushimi Inari, Kiyomizu-dera, Nijo Castle, Arashiyama, Kinkaku-ji",
    desc: "Five of the six headline stops in these two days are walk-up, and one of them charges nothing. That is the real difference between planning Kyoto and planning Tokyo: here the scarce resource is the early hour, not the ticket.",
  },
];

const faqItems = [
  {
    q: "Is 2 days enough for Kyoto?",
    a: `Enough for the five sights most people come for — Kiyomizu-dera, Gion, Nijo Castle, Fushimi Inari and Arashiyama — and not enough for a day trip as well. Kyoto City's own travel times from Kyoto Station are Fushimi Inari 10 minutes, Saga/Arashiyama 25, Higashiyama 35 and Kinkaku-ji 40, so two days work only if each day takes neighbouring districts: Higashiyama and central Kyoto on Day 1, Fushimi Inari and Arashiyama on Day 2. Nara, Uji or Ohara need a third day — see the 3-day Kyoto itinerary.`,
  },
  {
    q: "What is the best order for 2 days in Kyoto?",
    a: `Higashiyama on Day 1, Fushimi Inari then Arashiyama on Day 2. Day 1 starts at Kiyomizu-dera at 8:00 (it opens at 6:00) and walks downhill through Sannenzaka to Yasaka Shrine and Gion. Day 2 is all JR from Kyoto Station: Inari in about 5 minutes for the gates at 7:00, back through Kyoto and out to Saga-Arashiyama in about 11 minutes, so both sights are done before the midday crowds. Kinkaku-ji fits on the Day 2 afternoon before its 17:00 close if you skip the Sagano train.`,
  },
  {
    q: "How much does transport cost for 2 days in Kyoto?",
    a: `About ¥1,700 for an adult on official fares. Day 1 is ${DAY1_FARES}: two ${BUS_FARE} city-bus rides and two short subway rides at ¥220–¥260. Day 2 is ${DAY2_FARES} of JR: Kyoto–Inari ${JR_INARI} each way and Kyoto–Saga-Arashiyama ${JR_SAGA} each way on JR West's fares since 1 April 2025. The ${PASS_ADULT} Subway & Bus 1-Day Pass covers neither JR nor the Randen, so it only nearly pays on Day 1 (it also takes ¥100 off Nijo Castle). Fares checked 2 December 2026.`,
  },
  {
    q: "Where should I stay in Kyoto for 2 days?",
    a: `Kyoto Station for one or two nights, Karasuma Oike or Shijo if you want the Gion and Pontocho evening on foot. Kyoto Station is where the shinkansen and the Haruka arrive, where the 100 and 206 buses to Kiyomizu-dera start, and where every Day 2 train leaves from. Gion suits someone who wants Kiyomizu-dera at 6:00; Arashiyama is 25 minutes out and better for three nights or more. Kyoto's lodging tax has been banded since 1 March 2026, from ¥200 a person a night.`,
  },
  {
    q: "Does a 2-day Kyoto itinerary change in winter?",
    a: `Three things change from December to February. Sunset in Kyoto is 16:45–16:55 through December on the National Astronomical Observatory's table, so Gion is dark by about 17:00 and Kinkaku-ji's 17:00 close comes after sunset. Sunrise is about 7:00, so a 7:00 start at Fushimi Inari is first light, not after it. And the Sagano Romantic Train does not run from 30 December 2026 to 28 February 2027, Nijo Castle is closed 29–31 December, and the Ninomaru-goten Palace is closed on Tuesdays in December and January and on 26–28 December and 1–3 January. Checked 2 December 2026.`,
  },
];

const TITLE = "Kyoto 2-Day Itinerary (2026): Times per Stop + Where to Stay";
const DESCRIPTION =
  "Kyoto 2 day itinerary with times for each stop: Day 1 Kiyomizu-dera, Yasaka and Gion; Day 2 Fushimi Inari at 7:00, Arashiyama. ¥1,700 fares, where to stay.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated("/guides/attractions/kyoto-2-day-itinerary") },
});

export default function Kyoto2DayItineraryPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/kyoto-2-day-itinerary" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/kyoto-2-day-itinerary" />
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
            __html: articleJsonLd({
              route: "/guides/attractions/kyoto-2-day-itinerary",
              headline: TITLE,
              description: DESCRIPTION,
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
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Kyoto 2 Day Itinerary",
                  item: "https://www.japan-travel-kit.com/guides/attractions/kyoto-2-day-itinerary",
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
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Kyoto 2 Day Itinerary</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            2 Days in Kyoto: <br />A Kyoto 2-Day Itinerary With Times for Each Stop
          </h1>
          <p className={styles.heroSubtitle}>
            Higashiyama on Day 1, Fushimi Inari and Arashiyama on Day 2 — every stop with a time, the ride,
            the official fare and whether it needs booking.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official fares & hours, dated", "A timed table for each day", "Winter sunset times"].map((t) => (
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

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 1</p>
                <p className={styles.verdictStatValue}>Kiyomizu-dera 8:00, Yasaka, Nijo, Gion</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day 2</p>
                <p className={styles.verdictStatValue}>Fushimi Inari 7:00, then Arashiyama</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Transport, 2 days</p>
                <p className={styles.verdictStatValue}>About ¥1,700 adult, under 2 hours riding</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Must book ahead</p>
                <p className={styles.verdictStatValue}>Only the Sagano torokko seat</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph of the article, not the hero line. */}
            <p className={styles.verdictText}>
              This <strong>Kyoto 2 day itinerary</strong> spends <strong>Day 1 in Higashiyama</strong> —
              Kiyomizu-dera at <strong>8:00</strong>, the Sannenzaka lanes, Yasaka Shrine and Gion, with Nijo
              Castle in the afternoon — and <strong>Day 2 at Fushimi Inari at 7:00, then Arashiyama</strong>.
              Public transport for both days comes to <strong>{TWO_DAY_FARES}</strong> per adult on official
              fares — <strong>{DAY1_FARES}</strong> of city bus and subway on Day 1 and <strong>{DAY2_FARES}</strong>{" "}
              of JR on Day 2 — and <strong>under 2 hours</strong> of riding in total. The only booking is the
              Sagano Romantic Train seat, which does not run from 30 December 2026 to 28 February 2027.
            </p>
            <p className={styles.verdictText}>
              Admissions on Day 1 are {KIYOMIZU_ADULT} for Kiyomizu-dera and {NIJO_ADULT} for Nijo Castle with the
              palace; Fushimi Inari, the bamboo grove and Togetsukyo are free. Fares and hours checked 2 December 2026.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={kyotoHighlightBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Both Days as One Guided Day →
              </KlookLink>
              <KlookLink href={saganoHozugawaGuaranteedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Sagano Train &amp; River Boat →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Overview */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>How Should You Split Two Days in Kyoto?</h2>
          <p className={styles.bodyText}>
            Higashiyama and central Kyoto on Day 1, Fushimi Inari and Arashiyama on Day 2. The Kyoto City
            Tourism Association&apos;s own travel times from Kyoto Station put{" "}
            <strong>Fushimi Inari 10 minutes</strong> to the south, <strong>Saga/Arashiyama 25</strong> to the
            west, <strong>Higashiyama 35</strong> to the east and <strong>Kinkaku-ji 40</strong> to the
            north-west. Fushimi Inari and Arashiyama are both on JR lines out of the same station, so they pair
            into one morning; Kiyomizu-dera, Yasaka Shrine and Gion are one continuous walk, so they make the
            other day.
          </p>
          <p className={styles.bodyText}>
            The two early starts are the plan. <strong>Kiyomizu-dera opens at 6:00</strong> and{" "}
            <strong>Fushimi Inari&apos;s gate paths are free and open before the shrine office</strong>, and both
            are crowded from mid-morning. Putting them first on separate days gets both done before 10:00 without
            a 6:00 start on either day.
          </p>
          <p className={styles.bodyText}>
            This page is the two-day, one-or-two-night plan, timed by the stop. With one day — or a day trip from
            Osaka — use the <Link href="/guides/attractions/kyoto-1-day-itinerary">Kyoto 1-day itinerary</Link>;
            with three nights and a day trip to Nara or Uji, the{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary">3-day Kyoto itinerary</Link>; and for both
            cities from one hotel, the{" "}
            <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary">Osaka and Kyoto 3-day itinerary</Link>. Based
            in Osaka with a single day for both Kyoto and Nara, a{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka">Kyoto and Nara tour from Osaka</Link> is
            the coach version.
            The <Link href="/guides/attractions/things-to-do-kyoto">things to do in Kyoto guide</Link> is the
            city-wide list, and the <Link href="/guides/transport/kyoto-transportation">Kyoto transportation
            guide</Link> covers every bus and line by sight.
          </p>
        </section>

        {/* Day 1 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 1</span>
          <h2 className={styles.sectionTitle}>What Do You Do on Day 1? Kiyomizu-dera, Yasaka Shrine, Nijo Castle and Gion</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Leave Kyoto Station at 7:30 on the 100 or 206 bus, reach Kiyomizu-dera by 8:00 and walk downhill
            through Higashiyama to Gion by late morning. Day 1 costs {DAY1_FARES} in fares and about an hour of
            riding; the hard edge is Nijo Castle&apos;s 16:00 last entry.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "Where", "Getting there (adult fare)", "Time to allow", "Booking needed?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {day1.map((row, i) => (
                    <tr key={row.time} style={i === 0 ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.getting}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-02. Bus fare:{" "}
            <a href="https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/fare/fare_bus.html" target="_blank" rel="noopener noreferrer">Kyoto City Bus fares</a>;
            subway zones:{" "}
            <a href="https://www.city.kyoto.lg.jp/kotsu/page/0000240757.html" target="_blank" rel="noopener noreferrer">Kyoto City Subway fares</a>;
            hours:{" "}
            <a href="https://www.kiyomizudera.or.jp/news/open-hour.php" target="_blank" rel="noopener noreferrer">Kiyomizu-dera</a> and{" "}
            <a href="https://nijo-jocastle.city.kyoto.lg.jp/guide/annai/" target="_blank" rel="noopener noreferrer">Nijo Castle</a>.
            Ride times: JR West&apos;s Kyoto City Travel Map. &ldquo;Time to allow&rdquo; is a planning allowance.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>What to book for Day 1.</strong> Nothing is required, but two things are worth holding. A{" "}
            <strong>kimono dressing slot</strong> suits Day 1, because the Higashiyama-and-Gion loop comes back
            past the same streets before a shop&apos;s same-day return deadline. And the{" "}
            <strong>Gion evening</strong>, if you would rather be walked through it: the private lanes around
            Hanamikoji carry photography restrictions, and a guide keeps you on the right side of them. The{" "}
            <Link href="/guides/attractions/kyoto-kimono-rental">kimono rental in Kyoto</Link> comparison puts
            eight shops side by side — base plans from ¥2,980 before tax and the 17:30 return — and the{" "}
            <Link href="/guides/attractions/kyoto-tea-ceremony">Kyoto tea ceremony guide</Link> lists the
            Higashiyama and Gion rooms with their official prices. If the Nishiki Market stop is the part you
            want explained, a guided{" "}
            <Link href="/guides/attractions/kyoto-nishiki-market-food-tour">Nishiki Market food tour</Link> runs 2
            to 3 hours; avoid Wednesdays, when many of its shops close.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoGionNightWalkingTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Guided Gion night walk →
            </KlookLink>
            <KlookLink href={kyotoKimonoAiwafukuKiyomizu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kimono rental by Kiyomizu-dera →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR West Kansai Area Pass →
            </KlookLink>
          </div>
        </section>

        {/* Day 2 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day 2</span>
          <h2 className={styles.sectionTitle}>What Do You Do on Day 2? Fushimi Inari at 7:00, Then Arashiyama</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Take the 6:50 JR Nara Line to Inari, walk the Senbon Torii at first light, and be in the Arashiyama
            bamboo grove by 9:30. Day 2 is all JR from Kyoto Station — {DAY2_FARES} for four rides and about 40
            minutes on trains — with the afternoon for the Sagano Romantic Train or Kinkaku-ji (closes 17:00).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "Where", "Getting there (adult fare)", "Time to allow", "Booking needed?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {day2.map((row, i) => (
                    <tr key={row.time} style={i === 0 ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.getting}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-02. JR fares:{" "}
            <a href="https://www.westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf" target="_blank" rel="noopener noreferrer">JR West fare revision (km bands)</a>{" "}
            and{" "}
            <a href="https://www.city.kyoto.lg.jp/kotsu/cmsfiles/contents/0000240/240762/jrkyoto202304.pdf" target="_blank" rel="noopener noreferrer">Kyoto City&apos;s JR connecting-fare table</a>;
            Kinkaku-ji hours:{" "}
            <a href="https://www.shokoku-ji.jp/en/kinkakuji/" target="_blank" rel="noopener noreferrer">shokoku-ji.jp</a>;
            torokko fare and season: our Sagano guide, {SAGANO_CHECKED}. &ldquo;Time to allow&rdquo; is a planning allowance.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>What to book for Day 2.</strong> The <strong>Sagano Romantic Train</strong>, and only that.
            It is a reserved car and seat at ¥880 adult and ¥440 child one way (¥1,500 and ¥750 with a seat from
            1 March 2027), and it does not run from 30 December 2026 to 28 February 2027. The torokko one way
            with the Hozugawa river boat back is sold as a single guaranteed-departure day. If the Fushimi Inari
            start is more likely to happen with a guide waiting, a morning walking tour does the same route. Details
            in the <Link href="/guides/attractions/sagano-romantic-train-tickets">Sagano Romantic Train guide</Link>{" "}
            and the <Link href="/guides/attractions/fushimi-inari-tour">Fushimi Inari tour guide</Link>. To see the
            grove without walking it, an{" "}
            <Link href="/guides/attractions/arashiyama-rickshaw-tour">Arashiyama rickshaw tour</Link> from Togetsukyo
            needs no booking and runs from ¥10,000 for two for 30 minutes. To dress for the grove, four shops in
            the{" "}
            <Link href="/guides/attractions/kyoto-kimono-rental">kimono rental in Kyoto</Link> comparison have Arashiyama stores,
            from ¥2,980 plus tax at Okamoto or ¥3,680 plus tax with hair at Waraku.
          </p>
          <p className={styles.bodyText}>
            If the Day 2 evening ends back at Kyoto Station, teamLab Biovortex Kyoto is seven minutes&apos; walk
            from the Hachijo East Gate and takes its last entry at 19:30 — adult tickets from ¥3,800, ¥200
            cheaper online than at the door. Slots, hours and closed days are in our{" "}
            <Link href="/guides/attractions/teamlab-kyoto-tickets">teamLab Biovortex Kyoto tickets</Link> guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoFushimiInariWalkingTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Guided Fushimi Inari walk →
            </KlookLink>
            <KlookLink href={saganoHozugawaGuaranteedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Sagano train &amp; river boat day →
            </KlookLink>
            <KlookLink href={kyotoKimonoOokiniArashiyama.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kimono rental in Arashiyama →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR West Kansai Area Pass →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            The torokko ticket alone is also on Klook:{" "}
            <KlookLink href={saganoRomanticTrainTicket.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Sagano Romantic Train ticket →
            </KlookLink>
          </p>
        </section>

        {/* Prices and hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Prices &amp; hours</span>
          <h2 className={styles.sectionTitle}>What Does a Kyoto 2 Day Itinerary Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            About ¥3,500 for one adult before food and the hotel: ¥1,800 of admissions on Day 1 and{" "}
            {TWO_DAY_FARES} of transport over both days, with Fushimi Inari, the bamboo grove and Togetsukyo free. That is the real difference between Kyoto and the other two big cities on this site: the
            money goes on transport rather than on gates. Every figure below is the operator&apos;s own
            published price, with the site it came from and the date it was read.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Stop", "Official price", "Hours", "Booking", "Source & date checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <strong>{row.booking}</strong> — {row.note}
                      </td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-02 for the fares, Kiyomizu-dera&apos;s hours, Nijo Castle and Kinkaku-ji (
            <a href="https://nijo-jocastle.city.kyoto.lg.jp/admission/fee/" target="_blank" rel="noopener noreferrer">nijo-jocastle.city.kyoto.lg.jp</a>,{" "}
            <a href="https://www.kiyomizudera.or.jp/news/open-hour.php" target="_blank" rel="noopener noreferrer">kiyomizudera.or.jp</a>,{" "}
            <a href="https://www.shokoku-ji.jp/en/kinkakuji/" target="_blank" rel="noopener noreferrer">shokoku-ji.jp</a>); other rows
            carry the date shown in the last column. Subject to change — confirm at the gate. The same temple and pass figures appear with the same dates in the{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              Japan attraction ticket prices table
            </Link>{" "}
            where that table carries them. No Klook price appears anywhere on this page: Klook prices
            change by date, so open a listing for the figure on yours.
          </p>
        </section>

        {/* Booking window */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Booking window</span>
          <h2 className={styles.sectionTitle}>Should You Book Tours in Kyoto in Advance?</h2>
          <p className={styles.bodyText}>
            Three things, and none of them is a temple. Here is the whole itinerary sorted by how far ahead
            each thing has to be bought — which, after planning Tokyo, is a surprisingly short list.
          </p>
          <div className={styles.whoForGrid}>
            {bookingWindow.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Cancellation matters more on two days than on a week, because there is no spare day to move a
            rained-off torokko or a missed dressing slot into. Check the cancellation window on whichever
            route you book the Sagano train and the kimono appointment, since those are the two with a date
            and a time locked into them — and note that the Okoshi Bus route is prepaid. Everything else here
            is walk-up and carries no risk at all. On the operator&apos;s own site, a torokko seat cancels
            free until 23:59 the day before; our{" "}
            <Link href="/guides/attractions/sagano-romantic-train-tickets">Sagano Romantic Train tickets</Link>{" "}
            guide shows when each date goes on sale and the November and December running days.
          </p>
          <p className={styles.bodyText}>
            If a third day turns up, the furthest trip that still fits in one from a Kyoto hotel is the Sea
            of Japan coast: our{" "}
            <Link href="/guides/attractions/amanohashidate-ine-day-trip">Amanohashidate and Ine day tour</Link> guide
            sets a 9 to 11-hour tour with the Ine boathouses against the limited express and the bus.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={saganoHozugawaGuaranteedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Sagano day on Klook →
            </KlookLink>
            <KlookLink href={kyotoKimonoYumeyakata.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kimono dressing slot →
            </KlookLink>
            <KlookLink href={kyotoHighlightBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Guided four-sight day →
            </KlookLink>
          </div>
        </section>

        {/* Getting around */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Getting around</span>
          <h2 className={styles.sectionTitle}>How Do You Get Around Kyoto in 2 Days?</h2>
          <p className={styles.bodyText}>
            By bus and subway on Day 1 and by JR on Day 2 — bus versus train is decided by the district, not
            by preference. Kyoto City&apos;s own access pages name <strong>JR for Fushimi Inari</strong> — the
            Nara Line to JR Inari ({JR_INARI}), with every Miyakoji Rapid, Regional Rapid and local train
            stopping — and <strong>JR for Arashiyama</strong>, about 11 minutes by Sagano Line Rapid to
            Saga-Arashiyama ({JR_SAGA}). Higashiyama has no station at Kiyomizu-dera, so Day 1 starts on the
            100 or 206 bus ({BUS_FARE}) and uses the Tozai subway line for Nijo Castle. For
            Kinkaku-ji it names the <strong>Karasuma subway to Kitaoji</strong>, about 15 minutes, then City
            Bus 204 or 205, and calls that the less-crowded route. For the same choice made sight by sight —
            train, bus, ride time and fare from Kyoto Station — see{" "}
            <Link href="/guides/transport/kyoto-transportation">how to get around Kyoto</Link>.
          </p>
          <p className={styles.bodyText}>
            More useful still is what it tells you to avoid. The city&apos;s Fushimi page advises against{" "}
            <strong>City Bus South No. 5</strong>, noting timing variations of more than 24 minutes, and its
            Arashiyama page discourages the bus from Kyoto Station altogether as crowded and time-consuming.
            It also offers two paid shortcuts to the Kiyomizu-dera end of town that most itineraries miss:
            the <strong>EX100 and EX101 limited express buses</strong> at ¥500 a ride on weekends and public
            holidays, and Keihan Bus&apos;s <strong>Okoshi Bus &ldquo;Kiyomizu-dera Line&rdquo;</strong>,
            running weekdays only from 1 July 2026 to 29 January 2027 as scheduled, at ¥1,500 for an adult
            with the temple admission included and advance prepayment required.
          </p>
          <p className={styles.bodyText}>
            That changes the pass arithmetic. The Kyoto City Transportation Bureau&apos;s{" "}
            <strong>Subway &amp; Bus 1-Day Pass is {PASS_ADULT}</strong> for an adult and ¥550 for a child,
            with a Subway 1-Day Pass at ¥800 and ¥400, against a flat city-bus fare of{" "}
            <strong>{BUS_FARE}</strong> — so roughly five rides break even, and the pass also takes ¥100 off
            Nijo Castle admission. Day 1&apos;s four rides come to {DAY1_FARES}, so the pass only nearly pays
            there, and Day 2 uses no city buses at all: neither pass covers JR or the Keifuku Randen, which is
            a flat ¥250 for an adult. Pass figures read {KYOTO_CITY_CHECKED}; fares re-checked 2 December 2026;
            routing advice read {OWN}. Our{" "}
            <Link href="/guides/transport/kyoto-subway-bus-pass">Kyoto subway and bus pass</Link> guide{" "}
            works the break-even through ride by ride.
          </p>
        </section>

        {/* Where to stay */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Where to stay</span>
          <h2 className={styles.sectionTitle}>Where to Stay for 2 Days in Kyoto?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Stay by Kyoto Station for one or two nights: the Day 1 bus to Kiyomizu-dera and every Day 2 train
            leave from it. Pick Karasuma Oike or Shijo instead if you want to walk home from Gion and Pontocho.
            The four areas this itinerary touches are below; the full comparison, with the lodging-tax bands,
            is in the <Link href="/guides/attractions/where-to-stay-in-kyoto">where to stay in Kyoto</Link> guide.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Area", "Lines at the door", "What it does for the four sights", "The catch", "When to pick it"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stayRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider}>{row.area}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.door}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sights}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.snag}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.pick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            No room rates are published here, because none can be verified — availability and price are per-hotel and
            per-date. The travel times are the Kyoto City Tourism Association&apos;s own, read on {OWN}. One
            thing to budget for that is not the room: Kyoto&apos;s lodging tax has been banded since{" "}
            <strong>1 March 2026</strong>, from ¥200 a person a night under ¥6,000 to ¥10,000 at ¥100,000 and
            over. Our{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto" style={{ color: "var(--text)", fontWeight: 600 }}>
              where to stay in Kyoto guide
            </Link>{" "}
            carries the full band table and compares the same four areas on the airport routes.
          </p>
        </section>

        <KlookStayAreas
          heading="Hotel Searches for the Four Areas Above"
          intro="Which rooms are left and at what price is a per-date question, so each area links into Klook's own hotel search for it. On two days the thing to compare is not the nightly rate but how many city crossings the location saves you — which is what the why line on each one is about."
          areas={kyotoTwoDayStayAreas}
          mapPlace="kyotoStation"
        />

        {/* Winter */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>Kyoto 2 Days in Winter: What Changes From December to February?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Sunset in Kyoto is as early as <strong>16:45</strong> in early December and sunrise as late as{" "}
            <strong>7:05</strong> in January, so the 7:00 Fushimi Inari start is first light and the Gion
            evening begins in the dark. The Sagano Romantic Train does not run from 30 December 2026 to
            28 February 2027, so a winter Day 2 afternoon is Kinkaku-ji instead.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Date", "Sunrise", "Sunset", "What it changes in this itinerary"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {winterRows.map((row, i) => (
                    <tr key={row.date} style={i === 0 ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.date}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sunrise}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-02. Sunrise and sunset for Kyoto:{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s2712.html" target="_blank" rel="noopener noreferrer">National Astronomical Observatory of Japan</a>;
            closures:{" "}
            <a href="https://nijo-jocastle.city.kyoto.lg.jp/guide/annai/" target="_blank" rel="noopener noreferrer">Nijo Castle</a>;
            torokko season: our Sagano guide, {SAGANO_CHECKED}; Okoshi Bus: kyoto.travel, {OWN}.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Three winter adjustments follow from that table. Swap the torokko for <strong>Kinkaku-ji</strong>{" "}
            (9:00–17:00) on a Day 2 between 30 December and 28 February. Avoid putting Day 1 on{" "}
            <strong>29–31 December</strong>, when Nijo Castle is closed, or on a <strong>Tuesday in December
            or January</strong>, when the Ninomaru-goten Palace is closed (it is also closed 26–28 December and
            1–3 January). And plan the Gion evening as a night walk: on a December Day 1 the lanes are dark from
            about 17:00, which is when a guided walk starts to earn its fee. The{" "}
            <Link href="/guides/attractions/japan-new-year-itinerary">New Year in Japan itinerary</Link> covers
            the 31 December–3 January opening hours.
          </p>
        </section>

        {/* Getting to Kyoto */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do You Get to Kyoto From Tokyo, Osaka or Kansai Airport?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Two days in Kyoto is almost always two days inside a longer trip, so the arrival is usually a
            shinkansen from Tokyo, a half-hour hop from Osaka, or the Haruka from Kansai. Every figure below
            is the operator&apos;s or the official tourism body&apos;s own published number.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Journey time", "Fare", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Two things on this table are date-sensitive rather than fixed. The <strong>Haruka</strong>{" "}
            discounted one-way to Kyoto rises from ¥2,200 to ¥2,700 on{" "}
            <strong>1 November 2026</strong> on JR West&apos;s own announcement, so a trip straddling that
            date pays two different prices for the same journey — and from then on the Kyoto single costs
            the same as a 1-day JR West{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link>, which includes the
            Haruka. The limousine bus, the shared shuttle and the last trains after a late landing are in
            <Link href="/guides/transport/kansai-airport-to-kyoto">Kansai Airport to Kyoto</Link>.
            And the nationwide{" "}
            <strong>JR Pass does not cover Nozomi</strong>, which is the fast Tokyo–Kyoto service — on a
            two-day Kyoto stop inside a wider trip, that is usually the fact that decides whether a pass is
            worth it at all. Our{" "}
            <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto guide</Link> compares the trains and
            the bus, the{" "}
            <Link href="/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking">Tokyo to Kyoto shinkansen price and booking</Link> guide gives every seat&apos;s fare
            (¥13,970 reserved Nozomi) and how to book it, the{" "}
            <Link href="/guides/transport/kyoto-to-tokyo-shinkansen">Kyoto to Tokyo train</Link> guide covers
            the way back after day two — Nozomi times, fares and the large-luggage seats — and our{" "}
            <Link href="/guides/transport/jr-pass-guide">JR Pass guide</Link> runs the break-even against
            point-to-point tickets.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shinkansenTokyoKyoto.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo → Kyoto shinkansen →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR West Kansai Area Pass →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            One more arrival-day booking that is not transport: data. Kyoto&apos;s buses are flat-fare and
            pay-on-exit, the city itself tells you to avoid two specific routes, and every &ldquo;getting
            there&rdquo; column above assumes you can open a map and a timetable.{" "}
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              See Klook eSIM options →
            </KlookLink>{" "}
            Our{" "}
            <Link href="/guides/esim/best-esim-japan">best eSIM for Japan guide</Link> compares it against
            the alternatives.
          </p>
        </section>

        {/* Trip prep: the bookings outside the two days */}
        <KlookTripPrep
          label="Before you go"
          heading="What Should You Book Before a Two-Day Kyoto Stop?"
          intro="Five bookings sit outside the two days themselves: how you arrive, the regional pass to price against your route, the one experience that is an appointment rather than a ticket, the reserved-seat ride on Day 2, and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={kyotoTwoDayTripPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            On the Arashiyama day, <Link href="/guides/attractions/toei-kyoto-studio-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Toei Kyoto Studio Park</Link> sells set tickets with the Sagano Romantic Train and the Randen.
            {" "}To come back into Arashiyama by river, the <Link href="/guides/attractions/hozugawa-river-boat-ride" style={{ color: "var(--red)", fontWeight: 600 }}>Hozugawa River Boat Ride</Link> is ¥6,000 for adults and about 2 hours from Kameoka; in winter it runs as an open boat from 14 December.
            {" "}Temple gates on this route mostly want coins: <Link href="/guides/money/cash-vs-card-japan" style={{ color: "var(--red)", fontWeight: 600 }}>can you rely on cards in Japan</Link> lists where cash is still needed.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For a rainy morning by the station, <Link href="/guides/attractions/kyoto-aquarium-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kyoto Aquarium</Link> and the <Link href="/guides/attractions/kyoto-railway-museum-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kyoto Railway Museum</Link> share Umekoji Park, one stop away on the JR Sagano Line.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Indoors and central, the <Link href="/guides/attractions/kyoto-international-manga-museum-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kyoto International Manga Museum</Link> is ¥1,200 for adults, 2 minutes from Karasuma-Oike Station.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            In central Kyoto, <Link href="/guides/attractions/nijo-castle-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nijo Castle</Link> is ¥1,300 for adults with the Ninomaru Palace; last entry is at 16:00.
          </p>
        </section>
        <EsimCtaBottom />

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

        {/* Klook tours in the same city */}
        <KlookTourPicks
          heading="If You Would Rather Not Route Either Day Yourself"
          intro="The first listing is the closest thing to this whole guide in one booking — Kiyomizu-dera, Kinkaku-ji, Fushimi Inari and the Arashiyama bamboo grove in a single guided day, which is exactly the four-compass-points problem solved by a coach. The other three are the hours this itinerary singles out: the dawn gates, the Gion evening, and the torokko with the river boat."
          tours={[kyotoHighlightBusTour, kyotoFushimiInariWalkingTour, kyotoGionNightWalkingTour, saganoHozugawaGuaranteedTour]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 6 Nov 2026: the grove, the walk and who needs a guide. */}
            <Link href="/guides/attractions/arashiyama-bamboo-forest-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Arashiyama Bamboo Forest Tour (2026): Best Time, Tours and Routes From Kyoto</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 6 Nov 2026: three nights in Kyoto, with a day trip. */}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto 3 Day Itinerary (2026): Day by Day, and What to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 6 Nov 2026: the sandbar and the Ine boathouses as a day out. */}
            <Link href="/guides/attractions/amanohashidate-ine-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Amanohashidate &amp; Ine Day Trip from Kyoto: Tour vs DIY (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 5 Nov 2026: the shrine as a guided walk, with the hike time and trains. */}
            <Link href="/guides/attractions/fushimi-inari-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h16M6 11h12M8 7v14M16 7v14" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Fushimi Inari Tour 2026: Hike Time, Hours &amp; Best Time</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 14 Nov 2026: Fushimi's sake breweries, next to the Day 1 shrine. */}
            <Link href="/guides/attractions/japan-sake-tasting-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sake Tasting Tour Japan 2026: Kyoto, Kobe &amp; Tokyo Breweries</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 5 Nov 2026: the one-day version, from Tokyo. */}
            <Link href="/guides/attractions/kyoto-day-trip-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Day Trip from Tokyo: Train, Cost &amp; Plan (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 4 Nov 2026: the Gion evening as a booked tour. */}
            <Link href="/guides/attractions/gion-night-walking-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Gion Night Walking Tour 2026: Times, Types &amp; Photo Rules</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 30 Oct 2026: the three-day Osaka-and-Kyoto plan, for a trip based on the Osaka side. */}
            <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Kyoto 3 Day Itinerary (2026): Day by Day &amp; Bookings</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Kyoto (2026): Temples, Timing and What to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/where-to-stay-in-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Where to Stay in Kyoto (2026): Best Areas, Compared by Line and Travel Time</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/kyoto-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Transportation (2026): Routes to Each Sight &amp; Fares</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/sagano-romantic-train-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sagano Romantic Train Tickets: Winter Closure Dec 30–Feb 28</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kyoto-kimono-rental" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3l4 3 4-3 2 5-3 2v11H9V10L6 8z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kimono Rental Kyoto 2026: 8 Shops, Prices &amp; Kyoto Station</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/teamlab-kyoto-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13.5" cy="6.5" r="1.5" />
                  <circle cx="17.5" cy="10.5" r="1.5" />
                  <circle cx="8.5" cy="7.5" r="1.5" />
                  <circle cx="6.5" cy="12.5" r="1.5" />
                  <path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-1.4-1-1.9-1-3a2 2 0 0 1 2-2h2a4 4 0 0 0 4-4 9 9 0 0 0-9-9z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Kyoto Tickets: Prices, Hours &amp; Booking</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-2-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka 2 Day Itinerary (2026): Day by Day, and What to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Kyoto Osaka Itinerary (2026): 7 Days in Japan, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/nara-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 10V7a2 2 0 0 1 4 0M14 7a2 2 0 0 1 4 0v3" />
                  <path d="M5 13a7 7 0 0 0 14 0z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Nara Day Trip (2026): From Kyoto or Osaka, and What Fits in a Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Kyoto (2026): Shinkansen Times, Fares and Which Train</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>More Things to Do in Japan →</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Two days, four compass points, one early alarm</h2>
            <p className={styles.ctaBannerDesc}>
              Book the torokko seat, set the alarm for Fushimi Inari, and leave everything else walk-up. If
              you would rather hand the routing to a guide, Kiyomizu-dera, Kinkaku-ji, Fushimi Inari and the
              bamboo grove are sold as one day.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={kyotoHighlightBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Guided Kyoto Day →
              </KlookLink>
              <KlookLink href={saganoHozugawaGuaranteedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Sagano Train Day →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
