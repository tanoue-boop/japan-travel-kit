import Head from "next/head";
import Link from "next/link";
import EsimQuickLine from "../../../components/EsimQuickLine";
import BookingEsimCard from "../../../components/BookingEsimCard";
import KlookLink from "../../../components/KlookLink";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import Stay22Map from "../../../components/Stay22Map";
import { STAY22_KYOTO_MAPS } from "../../../lib/stay22";
import styles from "../../../styles/BestEsimJapan.module.css";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  amanohashidateAnswerCards,
  amanohashidateIneBayScenicTour,
  amanohashidateIneChionjiTour,
  amanohashidateIneFullDayTour,
  amanohashidateIneMiyamaKyotoTour,
  amanohashidateIneMiyamaTour,
  amanohashidateIneTwoDayPass,
  amanohashidateTripPrep,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Amanohashidate and Ine as a day out of Kyoto or Osaka. Added 6 Nov 2026, after
 * Klook recorded bookings of these tours on 4 and 5 November with no page here
 * to send them to.
 *
 * Every operator figure was read on 6 November 2026:
 *
 *   tankai.jp/trip/ineboat       Ine Bay boat fares, hours, stop conditions
 *   tankai.jp/trip/cable         Kasamatsu cable car and lift fares and seasons
 *   tankai.jp/highwaybus         highway bus times, fares, six daily round trips
 *   amanohashidate.jp            Viewland admission, seasons, lift suspensions
 *   uminokyoto.jp spid=85        Hashidate 2h14, Kounotori 2h28, reference fares
 *   ine-kankou.jp/access         Kyoto about 3 hours, Osaka about 3.5 by train and bus
 *   westjr.co.jp                 bus from Amanohashidate Station 60 minutes
 *
 * Two gaps are deliberate. Tankai's trip page says 30 minutes between
 * Amanohashidate and Ine while JR West says 60, and only 60 fits Ine's own
 * three-hour total, so the page plans on 60 and says why. The Ine bus timetable
 * could not be read automatically, so the page gives no frequency.
 *
 * Tour rows come from Klook listings as shown in the www.klook.com search index,
 * because Klook answers automated reads with HTTP 403. No Klook price appears.
 *
 * Re-read on 17 November 2026 (task-jtk-20261117-R02):
 *
 *   tankai.jp/highwaybus/kyotoline   revised 1 Oct 2026: Kyoto Station 07:20 → Amanohashidate
 *                                    Station 09:25; back 16:20 → 18:30, 17:10 → 19:20; six round
 *                                    trips; ¥3,400–¥3,900 adult by date, ¥1,800 child
 *   tankai.jp/highwaybus/osakaline   first bus Osaka (Hankyu Sanbangai) 09:30 → Amanohashidate
 *                                    12:18; last back 16:45; ¥3,400–¥3,900
 *   uminokyoto.jp news nid=1247      sightseeing express bus Amanohashidate Station → Ine 09:50,
 *                                    10:50, 12:50; Ine → 12:30, 14:30, 15:50; 1 Oct–20 Dec 2026
 *                                    daily; ¥1,200 one way, ¥1,500 one-day ticket for that bus
 *   uminokyoto.jp spid=85            Hashidate 2h14, ¥4,790 (unchanged); Kounotori 2h28, ¥5,680;
 *                                    bus from Amanohashidate Station to Ine about 1 hour
 *   tankai.jp/routebus/timetable     route bus Amanohashidate Station → Ine stop about 55–60 min
 *   tankai.jp/trip/ineboat           boat unchanged: ¥1,200, 9:00–16:00 every 30 min, ~25 min
 *   tankai.jp/trip/cable             cable car to 17:30 in November, 17:00 Dec–Jan; lift 10:00–
 *                                    16:00 from 1 Dec to 5 Jan; notice of a park closure on 18 Dec
 *   ine-kankou.jp/access             Kyoto about 3 hours, Osaka about 3.5 by train and bus
 *
 * Re-read on 15 December 2026 (task-jtk-20261215-R05), no fare changed:
 *
 *   uminokyoto.jp spid=85            Hashidate 2h14 ¥4,790 (child ¥2,400), no change; Maizuru via
 *                                    Nishi-Maizuru 3h01 ¥3,860, 1 change; Kinosaki via Fukuchiyama
 *                                    and Miyazu 2h53 ¥3,840, 2 changes (reference examples)
 *   tankai.jp/highwaybus/kyotoline   Kyoto 07:20 → Amanohashidate Station 09:25, six round trips,
 *                                    ¥3,400–¥3,900 by S/A/B date band (S = 25 Dec–5 Jan)
 *   tankai.jp/routebus               area-cap fares: Amanohashidate Station → Ine Bay / Hide ¥400
 *   tankai.jp/lp/ineex_jp            express bus Amanohashidate Station 09:50 → Hide 10:29, to 20 Dec
 *   tankai.jp/trip/cable             cable car 9:00–17:00 Dec–Jan, 17:30 Feb, every 15 min; lift
 *                                    10:00–16:00 1 Dec–5 Jan, then weekends/holidays only to end Feb
 *   amanohashidate.jp blog 20261201in  Kasamatsu Park closed all day 18 Dec 2026
 *   viewland.jp (+ lift_mono, 2027 notice)  9:00–16:30 16 Nov–15 Feb, last lift down 16:50;
 *                                    closed 15–17 Dec 2026, lift off 14 and 18 Dec (monorail only);
 *                                    lift off 20 Jan 15:00–21 Jan 11:00 and 17 Feb 15:00–18 Feb 11:00
 *   uminokyoto.jp spid=29            Kyoto crab season 6 Nov to about 20 Mar
 */

const OWN = checkedLabel("2026-11-06");
const NOW = checkedLabel("2026-12-15");
const LAST_CHECKED = "2026-12-15";

/** R05 (15 Dec 2026): Kyoto → Amanohashidate, one adult one way, conclusion first. */
const getThereRows = [
  {
    way: "Answer: limited express Hashidate (or a day tour if you want Ine too)",
    time: "2h14",
    fare: "¥4,790",
    changes: "0",
    ine: "Train to Amanohashidate only; Ine is +1 hour by bus",
  },
  {
    way: "Limited express Hashidate, Kyoto → Amanohashidate",
    time: "2 hours 14 minutes",
    fare: "¥4,790 reserved seat (child ¥2,400)",
    changes: "None",
    ine: "Route bus ¥400 (about 1 hour) or express bus ¥1,200 to 20 Dec 2026",
  },
  {
    way: "Tankai highway bus, Kyoto Station (C2) → Amanohashidate Station",
    time: "2 hours 5 minutes (07:20 → 09:25)",
    fare: "¥3,400–¥3,900 by date (child ¥1,800)",
    changes: "None",
    ine: "Same buses from Amanohashidate Station",
  },
  {
    way: "Limited express Maizuru, change at Nishi-Maizuru",
    time: "3 hours 1 minute",
    fare: "¥3,860 (child ¥1,930)",
    changes: "1",
    ine: "Same buses from Amanohashidate Station",
  },
  {
    way: "Limited express Kinosaki, change at Fukuchiyama and Miyazu",
    time: "2 hours 53 minutes",
    fare: "¥3,840 (child ¥1,920)",
    changes: "2",
    ine: "Same buses from Amanohashidate Station",
  },
  {
    way: "Amanohashidate & Ine day tour",
    time: "9–11 hours, Kyoto and back",
    fare: "Tour price on the listing for your date",
    changes: "None",
    ine: "Yes: Ine Funaya and, on most plans, the Ine Bay boat",
  },
];

/** R05: what runs in winter, from the operators' pages. */
const winterRows = [
  {
    place: "Answer: all three run all winter",
    hours: "Plan the viewpoints before 16:00 and the boat by its 16:00 last sailing",
    price: "¥2,000–¥2,200 adult for one viewpoint + the boat",
    off: "Avoid 15–18 Dec 2026",
  },
  {
    place: "Amanohashidate Viewland (lift and monorail)",
    hours: "9:00–16:30 from 16 Nov to 15 Feb; last lift up 16:30, last monorail up 16:20",
    price: "¥1,000 adult, ¥500 elementary (includes the ride up)",
    off: "Closed 15–17 Dec 2026; lift off all day 14 and 18 Dec (monorail only); lift off 20 Jan from 15:00 to 21 Jan 11:00 and 17 Feb from 15:00 to 18 Feb 11:00",
  },
  {
    place: "Kasamatsu Park cable car and lift",
    hours: "Cable car 9:00–17:00 Dec–Jan, to 17:30 in Feb, every 15 minutes. Lift 10:00–16:00, 1 Dec–5 Jan daily, then weekends and holidays only to the end of Feb",
    price: "¥800 adult, ¥400 child return (one ticket for either)",
    off: "Whole park closed 18 Dec 2026 (cable car, lift and Nariai-ji bus)",
  },
  {
    place: "Ine Bay sightseeing boat",
    hours: "9:00–16:00 every 30 minutes, about 25 minutes, open every day",
    price: "¥1,200 adult, ¥600 ages 6–12",
    off: "May not sail in rough weather",
  },
];

const tourRows = [
  {
    tour: amanohashidateIneFullDayTour,
    name: "Kyoto Amanohashidate & Ine Funaya",
    from: "Several cities; pick the departure time at checkout",
    time: "Listed 07:30–18:30",
    stops: "Chion-ji, Amanohashidate cable car, Ine boathouses",
    tickets: "Cable car or monorail and Ine boat are extra unless your package has them",
    lunch: "Not included; free time to buy your own",
  },
  {
    tour: amanohashidateIneBayScenicTour,
    name: "Amanohashidate, Ine Funaya & Ine Bay",
    from: "Osaka or Kyoto; you can board in one and leave in the other",
    time: "10–11 hours",
    stops: "Amanohashidate, Ine boathouses, Ine Bay boat",
    tickets: "One package includes both tickets; the other leaves them to buy from the guide",
    lunch: "Not shown as included",
  },
  {
    tour: amanohashidateIneChionjiTour,
    name: "Sea of Kyoto day trip with Chion-ji",
    from: "Osaka or Kyoto",
    time: "10.5 hours",
    stops: "Amanohashidate, Ine boathouses, Ine Bay boat, Chion-ji; Tango Sea Train optional",
    tickets: "Varies by plan; cable car fee refunded if both the cable car and lift are shut",
    lunch: "A local specialty meal on some plans",
  },
  {
    tour: amanohashidateIneMiyamaTour,
    name: "With Miyama thatched village",
    from: "Osaka or Kyoto",
    time: "9–10 hours",
    stops: "Amanohashidate, Ine boathouses, Miyama",
    tickets: "Read the listing for your date",
    lunch: "Read the listing for your date",
  },
  {
    tour: amanohashidateIneMiyamaKyotoTour,
    name: "With Miyama, from Kyoto",
    from: "Listed from Kyoto",
    time: "10 hours",
    stops: "Amanohashidate, Ine boathouses, Miyama",
    tickets: "Read the listing for your date",
    lunch: "Read the listing for your date",
  },
];

const officialRows = [
  {
    stop: "Ine Bay sightseeing boat",
    price: "¥1,200 adult, ¥600 ages 6–12; one under-6 free with each adult",
    hours: "9:00–16:00 on the hour and half-hour, all year; about 25 minutes",
    note: "Boards at Hide. May stop in wind of 10 m/s, waves of 0.8 m or visibility under 300 m",
    source: "tankai.jp",
  },
  {
    stop: "Kasamatsu Park cable car and lift",
    price: "¥800 adult, ¥400 child return",
    hours: "Cable car 9:00–18:00 March to October, to 17:30 in November and February, to 17:00 in December and January. Lift 9:00–16:00 March to November",
    note: "From 6 January to the end of February the lift runs weekends and holidays only, 10:00–16:00. The cable car takes about 4 minutes",
    source: "tankai.jp",
  },
  {
    stop: "Amanohashidate Viewland",
    price: "¥1,000 adult, ¥500 elementary",
    hours: "1 October to 15 November: from 9:00, last tickets 17:00, open to 17:30. 16 November to 15 February: 9:00–16:30. No regular closing day",
    note: "About 7 minutes on foot from Amanohashidate Station. Closed 15–17 December 2026; the lift is off on 14 and 18 December, when only the monorail runs",
    source: "viewland.jp",
  },
];

const routeRows = [
  {
    route: "Answer: Kyoto Station → Amanohashidate, limited express Hashidate",
    time: "2 hours 14 minutes, no change",
    fare: "¥4,790 adult, ¥2,400 child, reserved seat (reference example)",
    source: "uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "Kyoto Station → Amanohashidate, Tankai highway bus",
    time: "2 hours 5 minutes (07:20 → 09:25); six round trips a day",
    fare: "¥3,400–¥3,900 adult by date, ¥1,800 child",
    source: "tankai.jp",
    checked: NOW,
  },
  {
    route: "Amanohashidate Station → Ine, sightseeing express bus (1 Oct–20 Dec 2026)",
    time: "Leaves 09:50, 10:50, 12:50 (Hide pier 39 minutes later); back from Ine 12:30, 14:30, 15:50",
    fare: "¥1,200 one way (child half); ¥1,500 one-day ticket for this bus",
    source: "uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "Amanohashidate Station → Ine, Tankai route bus",
    time: "About 1 hour; board for Kamairi or Ine Yubinkyoku-mae",
    fare: "¥400 to Ine Bay / Hide (two fare areas at ¥200 each)",
    source: "tankai.jp, uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "Kyoto → Ine, door to door by train and bus",
    time: "About 3 hours (about 3.5 from Osaka)",
    fare: "Sum of the legs above",
    source: "ine-kankou.jp",
    checked: NOW,
  },
];

/** Table 1 (R02): tour against the two do-it-yourself routes, one adult, Kyoto return. */
const tourVsSelfRows = [
  {
    item: "Verdict",
    tour: "Best for one day: both places and the boat with no timetable to manage",
    bus: "Cheapest on your own, until 20 Dec 2026 while the express bus runs",
    train: "Most flexible on your own; best with a night in the area",
  },
  {
    item: "Kyoto → Ine",
    tour: "One coach, with Amanohashidate on the way",
    bus: "2h05 highway bus, then the 09:50 or 10:50 express bus",
    train: "2h14 limited express, then about 1 hour by route bus; about 3 hours in all",
  },
  {
    item: "Length of the day",
    tour: "9–11 hours on the listings (07:30 to about 17:30 for the Ine Bay tour)",
    bus: "07:20 to 18:30 or 19:20 back at Kyoto Station",
    train: "Set by the train you choose; about 6 hours of it is travel",
  },
  {
    item: "Transport cost, adult return",
    tour: "In the tour price — check the listing for your date",
    bus: "¥8,300–¥9,300 (bus ¥3,400–¥3,900 each way + ¥1,500 express-bus day ticket)",
    train: "¥10,380: ¥9,580 by train (¥4,790 each way) + ¥800 route bus to Ine and back",
  },
  {
    item: "Changes each way",
    tour: "None",
    bus: "1 (Amanohashidate Station)",
    train: "1 (Amanohashidate Station)",
  },
  {
    item: "Ine Bay boat (¥1,200)",
    tour: "Included on some packages; an add-on on others",
    bus: "Pay at Hide pier",
    train: "Pay at Hide pier",
  },
];

/** Table 2 (R02): one day, by the clock. */
const dayPlanRows = [
  {
    time: "Whole day",
    self: "07:20–18:30 from Kyoto Station, on the highway and express buses",
    tour: "07:30 to about 17:30 at Kyoto Station (about 18:30 at Dotonbori)",
  },
  {
    time: "07:20",
    self: "Highway bus leaves Kyoto Station (stop C2)",
    tour: "07:30 departure",
  },
  {
    time: "09:25",
    self: "Amanohashidate Station. Viewland is about 7 minutes on foot, Chion-ji about 5",
    tour: "Coach towards Amanohashidate",
  },
  {
    time: "10:50",
    self: "Sightseeing express bus to Ine (also 09:50 and 12:50)",
    tour: "Amanohashidate stop",
  },
  {
    time: "Midday",
    self: "Ine: boathouses, lunch, and the 25-minute Ine Bay boat from Hide (every 30 minutes, last 16:00)",
    tour: "Ine boathouses; Ine Bay boat around 13:30",
  },
  {
    time: "14:30",
    self: "Express bus back from Ine (last one 15:50)",
    tour: "Coach back",
  },
  {
    time: "16:20",
    self: "Highway bus from Amanohashidate Station, Kyoto Station 18:30 (next 17:10 → 19:20)",
    tour: "About 17:30 at Kyoto Station",
  },
];

/** Table 3 (R02): Kyoto or Osaka as the start. */
const fromCityRows = [
  {
    item: "Verdict",
    kyoto: "The easier start: a direct train and a 07:20 bus",
    osaka: "Take the train or a tour; the first bus arrives too late for Ine",
  },
  {
    item: "Limited express",
    kyoto: "Hashidate, 2h14, no change, ¥4,790",
    osaka: "Kounotori then Hashidate, 2h28, change at Fukuchiyama, ¥5,680",
  },
  {
    item: "Highway bus",
    kyoto: "2h05; 07:20 → 09:25; ¥3,400–¥3,900",
    osaka: "09:30 from Hankyu Sanbangai → 12:18; last bus back 16:45; ¥3,400–¥3,900",
  },
  {
    item: "To Ine by train and bus",
    kyoto: "About 3 hours",
    osaka: "About 3 hours 30 minutes",
  },
  {
    item: "Day tours",
    kyoto: "Kyoto departures listed",
    osaka: "Osaka departures listed; the Ine Bay tour lets you board in one city and leave in the other",
  },
];

const SOURCES = [
  "https://www.uminokyoto.jp/feature/detail.php?spid=85",
  "https://www.tankai.jp/highwaybus/kyotoline/",
  "https://www.tankai.jp/highwaybus/osakaline/",
  "https://www.uminokyoto.jp/news/detail.php?nid=1247",
  "https://www.tankai.jp/routebus/timetable/",
  "https://www.tankai.jp/trip/ineboat/",
  "https://www.ine-kankou.jp/access",
];

/** R05: the winter table's sources. */
const WINTER_SOURCES = [
  "https://www.viewland.jp/lift_mono/",
  "https://www.amanohashidate.jp/spot/viewland/",
  "https://www.tankai.jp/trip/cable/",
  "https://www.amanohashidate.jp/blog/20261201in/",
  "https://www.tankai.jp/trip/ineboat/",
];
const ROUTEBUS_SOURCE = "https://www.tankai.jp/routebus/";
const CRAB_SOURCE = "https://www.uminokyoto.jp/feature/detail.php?spid=29";

/** The five questions in FAQPage (R02). The rest stay on the page under "More questions". */
const faqItems = [
  {
    q: "How do I get to Amanohashidate from Kyoto?",
    a: `By the limited express Hashidate from Kyoto Station: 2 hours 14 minutes with no change, ¥4,790 one way for a reserved seat on the regional tourism site's reference example. The Tankai highway bus is cheaper and about as fast, 2 hours 5 minutes from Kyoto Station to Amanohashidate Station at ¥3,400 to ¥3,900 by date, with six round trips a day; the first leaves at 07:20 and arrives at 09:25. Cheaper trains with one or two changes take about 3 hours for ¥3,840 to ¥3,860. Ine is another hour by Tankai route bus (¥400), which is why an Amanohashidate and Ine day tour is the simpler way to see both in one day. Checked ${NOW}.`,
  },
  {
    q: "Can you do Amanohashidate and Ine in one day?",
    a: `Yes. A day tour does both, with the Ine Bay boat, in 9 to 11 hours from Kyoto or Osaka. On your own from Kyoto it is about 3 hours each way by train and bus. Until 20 December 2026 a sightseeing express bus leaves Amanohashidate Station for Ine at 09:50, 10:50 and 12:50 and returns at 12:30, 14:30 and 15:50 (¥1,200 one way), so the 07:20 highway bus from Kyoto and the 16:20 bus back make a full day. The last Ine boat is at 16:00. Checked ${NOW}.`,
  },
  {
    q: "Is an Amanohashidate day tour worth it?",
    a: `For a single day, yes, because Ine is the hard part: it has no railway, and on your own the day is built around a handful of bus departures. A tour covers Amanohashidate, the Ine Funaya boathouses and usually the Ine Bay boat with no changes, in 9 to 11 hours; tour prices change by date, so check the listing. Going on your own costs about ¥8,300 to ¥9,300 in transport by bus, before the ¥1,200 boat, and suits you if you want more time at either place or are staying the night.`,
  },
  {
    q: "How long is the Ine boat ride?",
    a: `About 25 minutes around Ine Bay. Boats leave Hide pier on the hour and half-hour from 9:00 to 16:00, every day of the year, and cost ¥1,200 for adults and ¥600 for ages 6 to 12, with one under-6 free per adult. No advance booking is needed for an individual visit. They can stop in wind of 10 m/s, waves of 0.8 m or visibility under 300 m. Checked ${NOW}.`,
  },
  {
    q: "What is open at Amanohashidate in winter?",
    a: `Both viewpoints and the Ine boat stay open, on shorter hours. Viewland runs 9:00 to 16:30 from 16 November to 15 February (¥1,000). The Kasamatsu cable car runs 9:00 to 17:00 in December and January (¥800 return); its lift runs 10:00 to 16:00 to 5 January, then only on weekends and holidays to the end of February. The Ine Bay boat sails every 30 minutes from 9:00 to 16:00 every day (¥1,200). Avoid 15 to 18 December 2026: Viewland is closed 15 to 17 December and Kasamatsu Park on 18 December. The express bus to Ine ends on 20 December 2026; after that the route bus (¥400) is the way to Ine on your own. Checked ${NOW}.`,
  },
];

const moreFaqItems = [
  {
    q: "Is Amanohashidate worth a day trip from Kyoto?",
    a: `Yes, if you add Ine and accept a long day. Amanohashidate on its own is a 3.6 km pine-covered sandbar, and JR West counts more than 5,000 pines on it. Paired with the roughly 230 boathouses at Ine, it gives you a side of Kyoto Prefecture that the city does not have. The cost is time: 2 hours 14 minutes each way on the limited express, or a tour day of 9 to 11 hours. With only two days in Kyoto, stay in the city. With three or more, this is a strong candidate for the spare day. Read ${OWN}.`,
  },
  {
    q: "How do I get from Amanohashidate to Ine?",
    a: `Until 20 December 2026, by the sightseeing express bus from Amanohashidate Station at 09:50, 10:50 or 12:50 (¥1,200 one way, or a ¥1,500 one-day ticket for that bus). At any time of year, by Tankai route bus for Kamairi or Ine Yubinkyoku-mae, about an hour on the regional tourism site and Tankai's timetable, for ¥400 to Ine Bay / Hide under Tankai's area-cap fares. Coming back, the express bus leaves Ine at 12:30, 14:30 and 15:50. Checked ${NOW}.`,
  },
  {
    q: "What is the best time to visit Amanohashidate?",
    a: `There is no single best month. JR West describes cherry blossom in spring, green pines in summer, autumn colour and snow in winter. The practical point is winter hours. The cable car runs all year but stops at 17:00 in December and January, Viewland closes at 16:30 from 16 November to 15 February, and from 6 January to the end of February the Kasamatsu lift runs only on weekends and holidays. Winter is also crab season on the Kyoto coast, from 6 November to about 20 March on the regional tourism site. Snow is not something you can book, so choose winter for the quiet and the crab rather than for a guaranteed white view. Checked ${NOW}.`,
  },
  {
    q: "What happens on a rainy day?",
    a: `Most of the day still runs, with less to see from the viewpoints. Rain alone is not one of the Ine boat's published stop conditions: those are wind of 10 m/s, waves of 0.8 m and visibility under 300 m. The Kasamatsu lift can stop for weather or maintenance, and the Viewland lift has its own published suspensions. Tour listings differ on refunds. One offers a rebooking or full refund if the operator cancels for extreme weather, and another says a part-cancelled tour is not refundable. Read the wording on the listing you book.`,
  },
  {
    q: "Can you do this day trip with children?",
    a: `Yes, but the length is the real issue. Expect 9 to 11 hours, much of it on a coach. The boat is ¥600 for ages 6 to 12 with one under-6 free per adult, and the cable car is ¥400 return for a child. Viewland is ¥500 at elementary age and has a Ferris wheel, which makes it the easier viewpoint with children. Check the tour's own rule first: the Kyoto Amanohashidate & Ine Funaya listing lets ages 0 to 2 ride free without a seat and charges the adult rate from age 2.`,
  },
  {
    q: "What is the cancellation policy on these tours?",
    a: `The listings show free cancellation with either 24 or 48 hours' notice before the activity date, depending on the tour. Some Miyama-route listings ask for 48. Late arrivals and no-shows are not refunded, and at least one Kyoto-departing listing cancels if it does not reach a minimum of 10 participants, offering a new time or a refund. These are the listings' own terms as read ${OWN}, so read the one shown for your date before you pay.`,
  },
  {
    q: "Does the Kansai WIDE Area Pass cover Amanohashidate?",
    a: `JR West names Amanohashidate as a destination for that pass (¥12,000 for 5 days), and its pass map, checked 3 Dec 2026, draws the Kyoto Tango Railway from Fukuchiyama and Nishi-Maizuru to Amanohashidate inside the valid area. The route bus to Ine is a separate fare.`,
  },
];

// C01 (4 Dec 2026): 9.4th, 523 impressions, 4 clicks (0.8%) in the 28 days to 1 Dec, on
// "amanohashidate day trip / day tour (from kyoto)". Google's top three for "amanohashidate
// day trip from kyoto" on 4 Dec were booking.com, AAA and Veltra tour listings ("One Day Trip
// from Kyoto"), so the title keeps that phrase first and adds the tour-or-DIY choice. The
// Klook tour price added on 27 Nov is removed: the site no longer prints Klook prices.
// Re-read on this date at uminokyoto.jp spid=85: limited express Hashidate, Kyoto →
// Amanohashidate, reserved seat, no change, 2h14, ¥4,790 (child ¥2,400) one way; and
// tankai.jp/highwaybus/kyotoline: ¥3,400–¥3,900 from 1 Oct 2026, first bus 07:20.
// R05 (15 Dec 2026): both fares re-read, unchanged.
const RAIL_ONE_WAY = "¥4,790";
const RAIL_RETURN = "¥9,580";

const TITLE = "Amanohashidate & Ine Day Trip from Kyoto: Tour vs DIY (2026)";
const H1_LINE = "Amanohashidate & Ine Day Trip from Kyoto:";
const DESCRIPTION =
  "Amanohashidate & Ine from Kyoto: 2h14 on the Hashidate express (¥4,790 one way, ¥9,580 return) or ¥3,400–3,900 by bus; tours take 9–11 hours.";

const ROUTE = "/guides/attractions/amanohashidate-ine-day-trip";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const relatedGuides = [
  { href: "/guides/attractions/kyoto-3-day-itinerary", title: "Kyoto 3 Day Itinerary (2026): Day by Day, and What to Book" },
  { href: "/guides/attractions/things-to-do-kyoto", title: "Things to Do in Kyoto (2026): Temples, Timing and What to Book" },
  { href: "/guides/attractions/where-to-stay-in-kyoto", title: "Where to Stay in Kyoto (2026): Best Areas, Compared by Line and Travel Time" },
  { href: "/guides/attractions/kansai-area-pass", title: "Kansai Area Pass (2026): Prices, What It Covers & Is It Worth It?" },
  { href: "/guides/attractions/himeji-castle-day-trip", title: "Himeji Castle Day Trip (2026): ¥2,500 Admission, and Times From Osaka & Kyoto" },
  { href: "/guides/attractions/arima-onsen-day-trip", title: "Arima Onsen Day Trip (2026): From Osaka or Kobe, and What the Baths Cost" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function AmanohashidateIneDayTripPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Amanohashidate Day Trip", item: URL },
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
          <span className={styles.breadCurrent}>Amanohashidate Day Trip</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />Tour vs DIY (2026), Train Fares &amp; the Ine Funaya Boathouses
          </h1>
          <p className={styles.heroSubtitle}>
            A pine sandbar and a bay of boathouses on the Sea of Japan. The hard part is the last hour of the
            journey, so that is what this guide is built around.
          </p>
          <div className={styles.heroBadges}>
            {["Official fares & hours, dated", "Tour vs train table", "Hour-by-hour day plan", "From Kyoto or Osaka"].map((t) => (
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
            {/* Answer-first: the first body paragraph of the article, not the hero line. */}
            <p className={styles.verdictText}>
              <strong>To get to Amanohashidate from Kyoto, take the limited express Hashidate from Kyoto Station:
              2 hours 14 minutes with no change, {RAIL_ONE_WAY} one way ({RAIL_RETURN} return) for a reserved
              seat.</strong> The Tankai highway bus takes 2 hours 5 minutes for <strong>¥3,400–¥3,900</strong>, and
              Ine is about another hour by route bus (<strong>¥400</strong>). For an Amanohashidate day trip from
              Kyoto that also takes in the Ine Funaya boathouses, an Amanohashidate &amp; Ine day tour does both in{" "}
              <strong>9 to 11 hours</strong> with no changes (Umi no Kyoto and Tankai, Last checked: {LAST_CHECKED}).
            </p>
            <p className={styles.verdictText}>
              Doing it yourself costs about ¥8,300–¥9,300 in transport by highway bus and express bus, or ¥10,380
              by train and route bus, before the 25-minute Ine Bay boat (<strong>¥1,200</strong>). In winter both
              viewpoints and the boat stay open on shorter hours; the express bus to Ine ends on 20 December 2026.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={amanohashidateIneFullDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Amanohashidate &amp; Ine Tour →
              </KlookLink>
              <KlookLink href={amanohashidateIneBayScenicTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Tour With Boat Tickets →
              </KlookLink>
            </div>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Train from Kyoto</p>
                <p className={styles.verdictStatValue}>2h14 to Amanohashidate</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Tour day</p>
                <p className={styles.verdictStatValue}>9–11 hours from Kyoto or Osaka</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Ine Bay boat</p>
                <p className={styles.verdictStatValue}>¥1,200, about 25 minutes</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Kyoto to Ine on your own</p>
                <p className={styles.verdictStatValue}>About 3 hours each way</p>
              </div>
            </div>
          </div>
        </div>

        {/* P01 (11 Dec 2026): Simbye-first eSIM line before the first heading; only a Klook eSIM card sat above it. */}
        <EsimQuickLine />

        {/* R05 (15 Dec 2026): "amanohashidate from kyoto" answered first, with every way there in one table. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do I Get to Amanohashidate From Kyoto?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Take the limited express Hashidate from Kyoto Station: 2 hours 14 minutes with no change, ¥4,790 one
            way. The Tankai highway bus is cheaper at ¥3,400–¥3,900 and takes 2 hours 5 minutes, but only an
            Amanohashidate and Ine day tour reaches the Ine Funaya boathouses without another hour on a local bus.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Kyoto → Amanohashidate", "Time", "One-way adult fare", "Changes", "Reaches Ine?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {getThereRows.map((row, i) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.way}</strong> : row.way}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.time}</strong> : row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.fare}</strong> : row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.changes}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.ine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED}. Official sources:{" "}
            {[SOURCES[0], SOURCES[1], ROUTEBUS_SOURCE, SOURCES[3]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            Train fares are the regional tourism site&apos;s reference examples for a reserved seat. Highway bus
            fares follow a date calendar; the top band applies from 25 December to 5 January. Tour length is
            the Klook listings as read {OWN}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={amanohashidateIneFullDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Amanohashidate &amp; Ine day tour from Kyoto →
            </KlookLink>
            <KlookLink href={amanohashidateIneMiyamaKyotoTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              With Miyama thatched village →
            </KlookLink>
          </div>
          {/* The 6.5% Kyoto Station hotel and the 20% eSIM, then the Stay22 map, under the tour buttons. */}
          <KlookSameDayCards heading="Book Around Your Amanohashidate Day" cards={amanohashidateAnswerCards} />
          <Stay22Map address={STAY22_KYOTO_MAPS["Kyoto Station"]} label="Kyoto Station" />
        </section>

        {/* R02 table 1: tour vs on your own, conclusion first. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Tour vs train</span>
          <h2 className={styles.sectionTitle}>Is an Amanohashidate Day Tour Worth It, or Should You Take the Train?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For one day, book the tour: it is the only way to see Amanohashidate, the Ine Funaya and the
            Ine Bay boat without a change or a bus timetable. Going on your own costs about ¥8,300 to ¥9,300
            in transport by bus and suits a slower day or a night in the area.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Day tour", "On your own: highway bus + express bus", "On your own: limited express + route bus"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourVsSelfRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.tour}</strong> : row.tour}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bus}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.train}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED}. Official sources:{" "}
            {SOURCES.slice(0, 2).concat(SOURCES[3], SOURCES[5]).map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            Tour lengths and inclusions are the Klook listings as read {OWN}; the price for your date is on the listing.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={amanohashidateIneFullDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the Amanohashidate day tour →
            </KlookLink>
            <KlookLink href={amanohashidateIneBayScenicTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tour with the Ine Bay boat →
            </KlookLink>
          </div>
        </section>

        {/* R02 table 2: the day by the clock. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Itinerary</span>
          <h2 className={styles.sectionTitle}>What Does a 1-Day Amanohashidate and Ine Itinerary Look Like?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            On your own, leave Kyoto Station on the 07:20 highway bus and be back at 18:30; a tour runs from
            about 07:30 to 17:30. Until 20 December 2026 the express bus to Ine makes the self-guided day work
            without a car.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "On your own (to 20 Dec 2026)", "Ine Bay day tour (listing)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dayPlanRows.map((row, i) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.time}</strong> : row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.self}</strong> : row.self}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tour}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED}. Bus times from{" "}
            <a href={SOURCES[1]} target="_blank" rel="noopener noreferrer">tankai.jp</a> (timetable revised 1 October
            2026) and the{" "}
            <a href={SOURCES[3]} target="_blank" rel="noopener noreferrer">Kyoto by the Sea DMO notice</a>; boat from{" "}
            <a href={SOURCES[5]} target="_blank" rel="noopener noreferrer">tankai.jp</a>. The tour column is the Ine
            Bay scenic tour listing as read {OWN}. After 20 December, use the route bus to Ine and check its
            weekday and holiday times on Tankai&apos;s timetable.
          </p>
        </section>

        <EsimCtaTop />

        {/* Worth it */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>Is Amanohashidate Worth a Day Trip From Kyoto?</h2>
          <p className={styles.bodyText}>
            Yes, if you have a spare day and pair it with Ine. Amanohashidate is a sandbar about{" "}
            <strong>3.6 km</strong> long with more than <strong>5,000 pines</strong>, and Ine has about{" "}
            <strong>230 boathouses</strong> along its bay, on JR West&apos;s figures. Neither looks like
            anything in Kyoto city, and that is the reason to go.
          </p>
          <p className={styles.bodyText}>
            The price is the distance. With two days in Kyoto, spend them in the city with our{" "}
            <Link href="/guides/attractions/kyoto-2-day-itinerary">Kyoto 2 day itinerary</Link>. With three or
            more, this can replace Nara or Uji on the spare day in our{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary">Kyoto 3 day itinerary</Link>.
          </p>
        </section>

        {/* Tours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare tours</span>
          <h2 className={styles.sectionTitle}>Which Amanohashidate and Ine Day Tour Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Start with the Kyoto Amanohashidate &amp; Ine Funaya tour if you want the plain version, and pick
            the Ine Bay scenic tour if you want the tickets settled in advance or need to finish in a different
            city. Choose a Miyama version only if the thatched village matters more to you than time at Ine.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Tour", "Departs from", "Length", "Stops", "Cable car & boat", "Lunch", "Checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <KlookLink href={row.tour.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tickets}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.lunch}</td>
                      <td style={{ fontSize: "0.82rem" }}>{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            These rows come from the listings as they appear in search results, so not every field is shown,
            and packages differ by date. Check the listing for your date: it shows the current price, meeting
            point and what your package includes.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={amanohashidateIneFullDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto Amanohashidate &amp; Ine tour →
            </KlookLink>
            <KlookLink href={amanohashidateIneChionjiTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tour with Chion-ji →
            </KlookLink>
            <KlookLink href={amanohashidateIneMiyamaTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tour with Miyama →
            </KlookLink>
          </div>
        </section>

        {/* One day */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The day</span>
          <h2 className={styles.sectionTitle}>Can You Do Amanohashidate and Ine in One Day?</h2>
          <p className={styles.bodyText}>
            Yes, and that is what these tours are for. The Ine Bay scenic tour lists a 7:30 departure, a boat
            around 13:30, and a return to Kyoto Station at about 17:30 or Dotonbori at about 18:30. On your own
            it is about 3 hours each way from Kyoto, so about 6 hours of the day goes on travel; the
            itinerary table above shows how the buses fit together.
          </p>
          <p className={styles.bodyText}>
            Three clock times shape the day: the last Ine boat at <strong>16:00</strong>, the Kasamatsu lift
            at <strong>16:00</strong>, and Viewland&apos;s last tickets at <strong>17:00</strong>, with a{" "}
            <strong>16:30</strong> close from 16 November. A tour handles these for you. On your own, plan the day backwards from them.
          </p>
        </section>

        {/* Tour or not */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do You Get From Amanohashidate to Ine?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            By Tankai route bus from Amanohashidate Station: about an hour, ¥400 to Ine Bay / Hide. Reaching
            Amanohashidate is easy; Ine is the difficult part. It has no railway, so you
            need the sightseeing express bus (to 20 December 2026) or a route bus for{" "}
            <strong>Kamairi</strong> or <strong>Ine Yubinkyoku-mae</strong>, as Ine&apos;s tourism association
            advises. On a rail pass, the{" "}
            <Link href="/guides/transport/kansai-wide-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai WIDE Area Pass</Link>{" "}
            (¥12,000 for 5 days) names Amanohashidate as a destination, and JR West&apos;s pass map draws the Kyoto Tango
            Railway to it inside the valid area. The 7-day{" "}
            <Link href="/guides/transport/jr-west-all-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>JR-WEST All Area Pass</Link>{" "}
            (¥26,000) map draws the same Kyoto Tango Railway line to Amanohashidate, and so does the map of the 7-day{" "}
            <Link href="/guides/transport/kansai-hokuriku-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai-Hokuriku Area Pass</Link>{" "}
            (¥19,000), which also reaches Kanazawa (JR West, checked 17 Dec 2026).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Journey time", "Fare", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}, {row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED}. Official sources:{" "}
            {[SOURCES[0], SOURCES[1], SOURCES[3], SOURCES[4], ROUTEBUS_SOURCE, SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            Is Amanohashidate Easier From Kyoto or From Osaka?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            From Kyoto. It has the direct limited express and a 07:20 highway bus; from Osaka the train needs a
            change at Fukuchiyama and the first highway bus reaches Amanohashidate at 12:18, too late to add Ine.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "From Kyoto", "From Osaka"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fromCityRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.kyoto}</strong> : row.kyoto}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.osaka}</strong> : row.osaka}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED}. Official sources:{" "}
            {[SOURCES[0], SOURCES[1], SOURCES[2], SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            Tour departure cities are the Klook listings as read {OWN}.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Going on your own makes sense if you want to stay past the point a coach leaves, or to spend a night
            in the area. The Klook 2-day pass suits that plan: it covers the Amanohashidate sightseeing boat, the
            Kasamatsu Park and Viewland viewpoints, the Ine Bay cruise and local buses. It does not appear to
            include the train from Kyoto.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={amanohashidateIneTwoDayPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Amanohashidate &amp; Ine 2-day pass →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Train fares are the regional tourism site&apos;s reference examples and it asks readers to treat
            them as a guide. For the route bus between Amanohashidate Station and Ine this guide uses about an
            hour, the figure on the regional tourism site and on Tankai&apos;s current timetable.
          </p>
        </section>

        <BookingEsimCard lead="Planning the Amanohashidate trip? Get mobile data before you land." />

        {/* Official fares */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Fares &amp; hours</span>
          <h2 className={styles.sectionTitle}>How Much Do the Boat and Viewpoints Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ¥800 or ¥1,000 for a viewpoint plus ¥1,200 for the boat, so ¥2,000 to ¥2,200 for an adult if your
            tour package does not include them. You only need one viewpoint: Kasamatsu Park or Viewland.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Stop", "Official price", "Hours", "Good to know", "Source & date checked"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {officialRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Kasamatsu Park or Viewland?</strong> Pick by the view you want and the coach you are on.
            Viewland is the one you can walk to from the station, on Mt. Monju south of the sandbar, and has a
            Ferris wheel and a monorail. Kasamatsu Park is across the bay, reached by the cable car. Some tours
            fix this for you, so read the listing. You do not need to book the boat or either viewpoint in
            advance for an individual visit; neither operator&apos;s page asks for it.
          </p>
        </section>

        {/* Season */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>When to go</span>
          <h2 className={styles.sectionTitle}>What Is Open at Amanohashidate in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Both viewpoints and the Ine Bay boat run all winter, on shorter hours: Viewland to 16:30, the
            Kasamatsu cable car to 17:00 and the boat to its 16:00 last sailing. The dates to avoid are 15 to 18
            December 2026, when Viewland and then Kasamatsu Park close for works.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Winter (Dec–Feb)", "Hours", "Adult fare", "Closed or not running"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {winterRows.map((row, i) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.place}</strong> : row.place}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.hours}</strong> : row.hours}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.off}</strong> : row.off}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED}. Official sources:{" "}
            {WINTER_SOURCES.map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            Both operators say a lift can stop for weather or maintenance outside these dates.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            What Should You Know Before a Winter Day Trip (December to February)?
          </h3>
          <ul className={styles.bodyText}>
            <li>
              <strong>Snow:</strong> JR West describes snow-covered views in winter, but snow cannot be booked.
              Check the forecast for northern Kyoto, not Kyoto city, and pick a tour listing with free
              cancellation if your date is flexible.
            </li>
            <li>
              <strong>Crab season:</strong> the Kyoto coast&apos;s snow crab season runs from 6 November to
              about 20 March on the{" "}
              <a href={CRAB_SOURCE} target="_blank" rel="noopener noreferrer">regional tourism site</a>, so winter is
              the time for a crab lunch at Ine or Amanohashidate; some tour plans include a local seafood meal.
            </li>
            <li>
              <strong>Ine Bay boat:</strong> it sails every day of the year, but Tankai says it may stop in rough
              weather, and the sea wind is colder on deck.
            </li>
            <li>
              <strong>Buses to Ine:</strong> the express bus ends on 20 December 2026. After that, the route
              bus (¥400, about an hour) is the way to Ine on your own, with weekday and holiday timetables.
            </li>
            <li>
              <strong>Short daylight:</strong> with the viewpoints closing by 16:30 to 17:00, see Amanohashidate
              first if you arrive on the 09:25 bus, or let a tour set the order.
            </li>
          </ul>
          <p className={styles.bodyText}>
            In other seasons, JR West describes cherry blossom in spring, green pines in summer and autumn colour,
            and hours run later: Viewland to 18:00 and the cable car to 18:00 in high summer.
          </p>
        </section>

        {/* Rain and kids */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Weather &amp; families</span>
          <h2 className={styles.sectionTitle}>What If It Rains, and Can You Bring Children?</h2>
          <p className={styles.bodyText}>
            <strong>In rain,</strong> the day usually continues. The Ine boat&apos;s published stop conditions
            are wind of 10 m/s, waves of 0.8 m and visibility under 300 m, and rain is not one of them. The
            cable car is the better choice than an open lift, and one listing says that if both are shut the
            cable car fee is refunded and the stop becomes a walk.
          </p>
          <p className={styles.bodyText}>
            <strong>With children,</strong> the fares are low but the day is long. The boat is ¥600 for ages 6
            to 12 with one under-6 free per adult, the cable car is ¥400 return, and Viewland is ¥500 at
            elementary age. Tour rules differ from these: the Kyoto Amanohashidate &amp; Ine Funaya listing
            charges the adult rate from age 2. All fares read {OWN}.
          </p>
        </section>

        {/* Cancellation */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>When Should You Book, and Can You Cancel?</h2>
          <p className={styles.bodyText}>
            Book once your Kyoto dates are fixed, and earlier for a weekend or a peak season. There is no fixed
            sell-out date, because availability is per tour and per day, so check your date now rather than the
            day before. These are join-in coach tours, and same-day booking is not something to rely on.
          </p>
          <p className={styles.bodyText}>
            The listings allow free cancellation with <strong>24 or 48 hours&apos; notice</strong>{" "}
            before the activity date, depending on the tour. Late arrivals and no-shows are not refunded, and
            at least one Kyoto-departing listing can cancel below a minimum of 10 participants. Weather wording
            varies too, so check it before you pay. Terms read {OWN}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={amanohashidateIneFullDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check your date on Klook →
            </KlookLink>
            <KlookLink href={amanohashidateIneMiyamaKyotoTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Miyama version from Kyoto →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Before you go"
          heading="What Should You Book Around an Amanohashidate Day?"
          intro="A 7:30 departure means the night before is part of the trip. These are the bookings around the tour itself. Open a listing for the price on your dates."
          items={amanohashidateTripPrep}
        />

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
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>More Questions</h3>
          <div className={styles.faqList}>
            {moreFaqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{faqItems.length + i + 1}. {item.q}</span>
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
          heading="Amanohashidate and Ine Tours on Klook"
          intro="The four listings most readers will choose between. Open one for the current price and the package options on your date."
          tours={[
            amanohashidateIneFullDayTour,
            amanohashidateIneBayScenicTour,
            amanohashidateIneChionjiTour,
            amanohashidateIneMiyamaTour,
          ]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {relatedGuides.map((guide) => (
              <Link key={guide.href} href={guide.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{guide.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>One day, one coach, and no bus timetable</h2>
            <p className={styles.ctaBannerDesc}>
              The sandbar and the boathouses are about an hour apart by bus. A tour turns that into a single
              booking from Kyoto or Osaka.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={amanohashidateIneFullDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Amanohashidate Tour →
              </KlookLink>
              <KlookLink href={amanohashidateIneBayScenicTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Ine Bay Tour →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
