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
  ginzanOnsenRyokanMatsumoto,
  ginzanZaoFoxVillageTourFromSendai,
  jrEastPass,
  zaoGinzanDayTourFromSendai,
  zaoGinzanTwoDayOnsenTour,
  zaoSnowMonsterIlluminationTour,
} from "../../../lib/klook-links";
import {
  sendaiHotelsUrl,
  shinkansenTokyoSendai,
  tohokuWinterSameDayCards,
  tohokuWinterTripPrep,
  yamagataHotelsUrl,
  zaoOnsenHotelsUrl,
} from "../../../lib/klook-links-tohoku";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

/**
 * Four winter days in Tohoku, added 3 Dec 2026 (task-jtk-20261203-01).
 *
 * Next to its neighbours:
 *  - zao-snow-monsters-tour and ginzan-onsen-tour compare the packaged tours for one sight each;
 *  - japan-winter-itinerary is the whole country in winter;
 *  - this page is a self-planned 4 days based in Tohoku: Sendai, the Zao snow monsters, a night
 *    in Ginzan Onsen, and home on the Yamagata Shinkansen.
 *
 * Official reads on 3 Dec 2026 (node fetch; PDFs with pdfjs):
 *   eki-net.com/top/e-ticket/pdf/pr_tohoku_hokkaido_hayabusa_normal.pdf (purchases from 14 Mar 2026)
 *       — Tokyo–Sendai ¥11,430 (fare ¥6,270 + charge ¥5,160), reserved, regular season.
 *   eki-net.com/top/e-ticket/pdf/pr_yamagata_normal.pdf — Tokyo–Yamagata ¥11,470, Tokyo–Oishida
 *       ¥12,580, Yamagata–Oishida ¥1,810 (¥720 + ¥1,090); busiest +¥400, busy +¥200, quiet −¥200.
 *   timetables.jreast.co.jp/2612/timetable-v/003d1.html and 003u1.html (December 2026, weekdays) —
 *       Hayabusa Tokyo → Sendai 90–98 min; Tsubasa Yamagata → Oishida 29–40 min; Tsubasa Oishida →
 *       Tokyo 3 h 15 min – 3 h 25 min (9:31 → 12:48, 11:27 → 14:48, 13:33 → 16:48, 15:32 → 18:48).
 *   travel.yamagatakotsu.jp/en/timetable/ys.php — Yamagata–Sendai bus ¥1,100; Yamagata Station →
 *       Sendai Station 68 min in the timetable rows.
 *   travel.yamagatakotsu.jp/en/timetable/routebus-yamagata-zaoline.html — Yamagata Station No.1 →
 *       Zao Onsen ¥1,200, no reservation, 13 departures 6:50–18:55 (9:20 → 9:57); back from Zao Onsen
 *       7:00–19:50, last arriving 20:27; line up 20 min before.
 *   yamagatakotsu.jp/blog/2026/11/2022-1224321.html — Sendai Station East Exit (76) → Zao Onsen
 *       direct bus 19 Dec 2026 – 14 Mar 2027, 7:00 (weekends, holidays, 28 Dec – 5 Jan), 8:00,
 *       9:00, 10:00; back 10:30 (same days), 15:30, 16:30, 17:30; ¥2,800 adult; reservation only,
 *       from one month before. The English timetable page (8:00 → 9:25) still shows last season's fare.
 *   zaoropeway.co.jp/winter/guide.php — Zao Sanroku ⇄ Jizo Sancho round trip ¥4,600 adult / ¥2,300
 *       child (one way ¥2,300); Juhyo Kogen round trip ¥2,300; Sanroku line 8:30–17:00 (7 min),
 *       Sancho line 8:45–16:45 (10 min), "subject to change"; last upward departure for a round trip
 *       to Jizo Sancho 16:00; may stop for weather.
 *   zaoropeway.co.jp/winter/info_detail.php?q=4217 (light-up leaflet images, dated 4 Oct 2026) —
 *       26 Dec 2026 – 23 Feb 2027, 31 nights (26, 27, 30, 31 Dec; 1–3, 9–11, 16, 17, 22–24, 29–31 Jan;
 *       5–7, 10–14, 19–23 Feb), 17:00–21:00, last ride up from Zao Sanroku 19:45, round trip ¥4,600 /
 *       ¥2,300; no skis; cancelled in bad weather or if the rime collapses; about −10 °C at the top.
 *   zaoropeway.co.jp/winter/juhyo.php — rime forms Nov–Dec, grows in January, peaks in February,
 *       melts in March; Jan–Feb average −10 to −15 °C.
 *   ginzanonsen.jp/winter/2026/ (updated 28 Oct 2026) and /tours.html — 19 Dec 2026 – 7 Mar 2027 (may
 *       be extended; update in early Feb 2027); park and ride at Taisho Roman-kan; shuttle out 9:00–18:00
 *       at :00/:20/:40, back 9:10–19:30; round trip ¥1,000 / ¥700 / ¥1,200 advance (9–11, 11–14, 14–18)
 *       or ¥1,300 / ¥1,000 / ¥1,500 on the day; ¥165 fee per booking; card only; advance closes 17:00
 *       the day before; 14–18 slots for January on sale from 1 Dec 2026, February – 7 March from
 *       1 Jan 2027; priority return 90 min after the outbound time; numbers adjusted per slot for
 *       guests and day visitors alike; past evening waits of 3 hours; do not walk from Taisho
 *       Roman-kan; route-bus passengers without an entry reservation are planned to change to the
 *       shuttle at Taisho Roman-kan; pre-booked taxis of Tsubasa, Shinonome and Obanazawa Taxi from
 *       Oishida Station enter without a change.
 *   ginzanonsen.jp/access/ — Oishida Station – Ginzan Onsen by Hanagasa Bus about 40 min.
 *   city.obanazawa.yamagata.jp Ginzan-line fare table (PDF, image; file of July 2023) — Ginzan ⇄
 *       JR Oishida Station ¥1,000, 18.9 km.
 *   sendaihikape.jp/overview/ — SENDAI Pageant of Starlight 4–27 Dec 2026, Sun–Thu 18:00–21:00,
 *       Fri–Sat 18:00–22:00, 24 Dec 18:00–22:00, Jozenji-dori; /access/ Kotodai-koen Sta. 1 min.
 *   loople-sendai.jp/about/ — loop about 70 min, every 20 min weekdays / 15 min weekends, first
 *       9:00 and last 16:00 from Sendai Station (West Exit bus pool 16); ¥300 a ride, ¥700 day pass.
 *   zuihoden.com/info/ and top page — adult ¥570; winter hours 9:00–16:20 (last entry 16:00) from
 *       1 Dec 2026 to 31 Jan 2027; closed 31 Dec; Loople 15 min, then about 7 min on foot.
 * JR EAST PASS ¥35,000 (5 days) and the end of the Tohoku-area pass on 13 Mar 2026: same figures as
 * jr-east-pass (JR East, re-read 30 Nov 2026).
 *
 * Not printed: Senzan Line fares, Ginzan gas-lamp hours, any Hanagasa Bus departure times (the city's
 * timetable PDF is from 2022), bathing fees, and any Klook price. No Klook ad id (spare is empty), so
 * links use ?aid=119070.
 */

const ROUTE = "/guides/attractions/tohoku-winter-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const TODAY = checkedLabel("2026-12-03");

const TOKYO_SENDAI = "¥11,430";
const SENDAI_YAMAGATA_BUS = "¥1,100";
const SENDAI_ZAO_BUS = "¥2,800";
const ZAO_BUS = "¥1,200";
const ROPEWAY = "¥4,600";
const YAMAGATA_OISHIDA = "¥1,810";
const GINZAN_BUS = "¥1,000";
const OISHIDA_TOKYO = "¥12,580";
const EAST_PASS = "¥35,000";
const JR_TOTAL = "¥25,820";

const EKI_TOHOKU_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_tohoku_hokkaido_hayabusa_normal.pdf";
const EKI_YAMAGATA_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_yamagata_normal.pdf";
const JRE_DOWN_URL = "https://timetables.jreast.co.jp/2612/timetable-v/003d1.html";
const JRE_UP_URL = "https://timetables.jreast.co.jp/2612/timetable-v/003u1.html";
const YS_BUS_URL = "https://travel.yamagatakotsu.jp/en/timetable/ys.php";
const ZAO_BUS_URL = "https://travel.yamagatakotsu.jp/en/timetable/routebus-yamagata-zaoline.html";
const SENDAI_ZAO_URL = "https://www.yamagatakotsu.jp/blog/2026/11/2022-1224321.html";
const ROPEWAY_URL = "https://zaoropeway.co.jp/winter/guide.php";
const LIGHTUP_URL = "https://zaoropeway.co.jp/winter/info_detail.php?q=4217";
const JUHYO_URL = "https://zaoropeway.co.jp/winter/juhyo.php";
const GINZAN_WINTER_URL = "https://www.ginzanonsen.jp/winter/2026/";
const GINZAN_EN_URL = "https://www.ginzanonsen.jp/winter/2026/en/index.html";
const GINZAN_TOURS_URL = "https://www.ginzanonsen.jp/winter/2026/tours.html";
const GINZAN_ACCESS_URL = "https://www.ginzanonsen.jp/access/";
const GINZAN_FARE_URL = "https://www.city.obanazawa.yamagata.jp/kurashi/kotsu/rosen-bus-service/862";
const PAGEANT_URL = "https://sendaihikape.jp/overview/";
const LOOPLE_URL = "https://loople-sendai.jp/about/";
const ZUIHODEN_URL = "https://www.zuihoden.com/info/";
const EAST_PASS_URL = "https://www.jreast.co.jp/en/multi/pass/eastpass.html";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Stop = { day: string; time: string; place: string; move: string; book: string };

const day1: Stop[] = [
  { day: "Day 1", time: "Morning", place: "Tokyo Station → Sendai", move: `Tohoku Shinkansen (Hayabusa), 90–98 min, ${TOKYO_SENDAI} reserved`, book: "Yes — a reserved seat" },
  { day: "Day 1", time: "From 9:00, every 15–20 min", place: "Loople Sendai sightseeing bus (Sendai Station West Exit, stop 16)", move: "Loop about 70 min; ¥300 a ride, ¥700 day pass; last departure 16:00", book: "No" },
  { day: "Day 1", time: "Afternoon, by 16:00", place: "Zuihoden, Date Masamune's mausoleum (¥570; winter 9:00–16:20, last entry 16:00; closed 31 Dec)", move: "Loople 15 min from the station, then about 7 min on foot", book: "No" },
  { day: "Day 1", time: "18:00–21:00 / 22:00", place: "SENDAI Pageant of Starlight, Jozenji-dori (4–27 Dec 2026 only)", move: "Subway Namboku Line to Kotodai-koen, 1 min on foot", book: "No" },
  { day: "Day 1", time: "Night", place: "Hotel by Sendai Station", move: "—", book: "Hotel: yes" },
];

const day2: Stop[] = [
  { day: "Day 2", time: "About 8:00 → 9:10", place: "Sendai Station → Yamagata Station", move: `Yamagata Kotsu / Miyagi Kotsu highway bus, about 70 min, ${SENDAI_YAMAGATA_BUS}`, book: "No — buses every 10–20 min" },
  { day: "Day 2", time: "9:20 → 9:57", place: "Yamagata Station (stop 1) → Zao Onsen Bus Terminal", move: `Yamagata Kotsu bus, 37 min, ${ZAO_BUS}`, book: "No — line up 20 min early" },
  { day: "Day 2", time: "10:15–13:00", place: `Zao Ropeway to Jizo Sancho Station, 1,661 m — the snow monsters (${ROPEWAY} round trip)`, move: "10 min on foot to Zao Sanroku; Sanroku line 7 min + Sancho line 10 min", book: "No — tickets on the day; last ride up for a round trip 16:00" },
  { day: "Day 2", time: "Afternoon", place: "Zao Onsen village", move: "On foot", book: "No" },
  { day: "Day 2", time: "17:00–21:00 (light-up nights)", place: `Snow monster light-up — 31 nights, 26 Dec 2026 – 23 Feb 2027 (${ROPEWAY})`, move: "Ropeway; last ride up 19:45", book: "No — check the date is a light-up night" },
  { day: "Day 2", time: "Night", place: "Zao Onsen hotel — or the 19:50 bus to Yamagata (arrives 20:27)", move: "On foot / bus 37 min", book: "Hotel: yes" },
];

const day3: Stop[] = [
  { day: "Day 3", time: "10:20 → 11:05", place: "Zao Onsen → Yamagata Station", move: `Yamagata Kotsu bus, ${ZAO_BUS}`, book: "No" },
  { day: "Day 3", time: "11:48 → 12:17", place: "Yamagata → Oishida", move: `Yamagata Shinkansen Tsubasa, 29–40 min, ${YAMAGATA_OISHIDA} reserved`, book: "Yes — a reserved seat" },
  { day: "Day 3", time: "Early afternoon", place: "Oishida Station → Ginzan Onsen", move: `Hanagasa Bus, about 40 min, ${GINZAN_BUS}; in winter, riders without an entry reservation change to the shuttle at Taisho Roman-kan`, book: "Ask your ryokan how guests enter; or a pre-booked taxi (3 named firms) that enters without a change" },
  { day: "Day 3", time: "After dark", place: "Ginzan Onsen street under the gas lamps", move: "On foot — river side of the centre markers", book: "Ryokan: yes" },
];

const day4: Stop[] = [
  { day: "Day 4", time: "Morning", place: "Ginzan Onsen street before the first shuttle arrives (out from 9:00)", move: "On foot", book: "No" },
  { day: "Day 4", time: "Late morning", place: "Ginzan Onsen → Oishida Station", move: `Hanagasa Bus, about 40 min, ${GINZAN_BUS} — or a pre-booked taxi`, book: "Taxi: by phone" },
  { day: "Day 4", time: "13:33 → 16:48", place: "Oishida → Yamagata → Tokyo", move: `Tsubasa, 3 hr 15–25 min, ${OISHIDA_TOKYO} reserved`, book: "Yes — a reserved seat" },
];

type LegRow = { leg: string; how: string; time: string; fare: string; book: string };

const legRows: LegRow[] = [
  { leg: "The whole route", how: "2 shinkansen legs, 1 Tsubasa hop, 5 buses", time: "Tokyo back to Tokyo in 4 days", fare: "¥31,320 one way around (ropeway extra)", book: "Reserve the three JR seats and the hotels" },
  { leg: "Tokyo → Sendai", how: "Tohoku Shinkansen (Hayabusa)", time: "90–98 min", fare: TOKYO_SENDAI, book: "Reserved seat" },
  { leg: "Sendai → Yamagata", how: "Highway bus", time: "About 70 min", fare: SENDAI_YAMAGATA_BUS, book: "No" },
  { leg: "Sendai → Zao Onsen (direct, 19 Dec – 14 Mar)", how: "Winter highway bus from the East Exit (stop 76)", time: "8:00, 9:00, 10:00 (+7:00 on weekends)", fare: SENDAI_ZAO_BUS, book: "Reservation only, from 1 month before" },
  { leg: "Yamagata ⇄ Zao Onsen", how: "Yamagata Kotsu bus", time: "37–45 min", fare: ZAO_BUS, book: "No" },
  { leg: "Yamagata → Oishida", how: "Yamagata Shinkansen Tsubasa", time: "29–40 min", fare: YAMAGATA_OISHIDA, book: "Reserved seat" },
  { leg: "Oishida ⇄ Ginzan Onsen", how: "Hanagasa Bus (winter: shuttle change at Taisho Roman-kan)", time: "About 40 min", fare: GINZAN_BUS, book: "Ginzan entry rules apply" },
  { leg: "Oishida → Tokyo", how: "Yamagata Shinkansen Tsubasa", time: "3 hr 15–25 min", fare: OISHIDA_TOKYO, book: "Reserved seat" },
];

type PassRow = { trip: string; normal: string; pass: string; verdict: string };

const passRows: PassRow[] = [
  { trip: "Verdict for these 4 days", normal: "—", pass: "—", verdict: "Ordinary tickets; no JR EAST PASS" },
  { trip: "JR legs: Tokyo–Sendai + Yamagata–Oishida + Oishida–Tokyo", normal: `${TOKYO_SENDAI} + ${YAMAGATA_OISHIDA} + ${OISHIDA_TOKYO} = ${JR_TOTAL}`, pass: `JR EAST PASS 5 days ${EAST_PASS}`, verdict: "Pass loses ¥9,180" },
  { trip: "The buses (Sendai–Yamagata, Zao, Ginzan)", normal: "¥5,500", pass: "Not covered", verdict: "Paid on top either way" },
  { trip: "JR EAST PASS (Tohoku area)", normal: "—", pass: "No longer sold since 13 March 2026", verdict: "Replaced by the single JR EAST PASS" },
];

type WinterRow = { what: string; detail: string; source: ReactNode };

const winterRows: WinterRow[] = [
  { what: "Snow monster season", detail: "Rime starts forming in November–December, grows in January, peaks in February and melts in March. January–February averages −10 to −15 °C at the top", source: ext(JUHYO_URL, "zaoropeway.co.jp (juhyo)") },
  { what: "Light-up 2026–27", detail: "26 Dec 2026 – 23 Feb 2027 on 31 nights: 26, 27, 30, 31 Dec; 1–3, 9–11, 16, 17, 22–24, 29–31 Jan; 5–7, 10–14, 19–23 Feb. 17:00–21:00, last ride up 19:45, round trip ¥4,600 (child ¥2,300). Cancelled in bad weather or if the rime collapses; no skis", source: ext(LIGHTUP_URL, "Zao Ropeway leaflet") },
  { what: "Ropeway", detail: "Sanroku line 8:30–17:00, Sancho line 8:45–16:45 (subject to change); last ride up for a round trip to Jizo Sancho 16:00; stops for weather", source: ext(ROPEWAY_URL, "zaoropeway.co.jp") },
  { what: "Ginzan winter entry", detail: "19 Dec 2026 – 7 Mar 2027 (may be extended). Cars park at Taisho Roman-kan; shuttle every 20 min, out 9:00–18:00, back 9:10–19:30. Entry numbers are adjusted per slot for guests and day visitors alike; evening waits of 3 hours have happened. Do not walk from Taisho Roman-kan", source: ext(GINZAN_WINTER_URL, "ginzanonsen.jp/winter/2026/") },
  { what: "Ginzan shuttle tickets", detail: "Round trip ¥1,000 / ¥700 / ¥1,200 in advance for 9–11 / 11–14 / 14–18 departures (¥300 more on the day), plus ¥165 per booking, card only, closing 17:00 the day before. Afternoon slots: January on sale from 1 Dec 2026, February – 7 March from 1 Jan 2027. Priority return 90 min after your outbound time", source: ext(GINZAN_WINTER_URL, "ginzanonsen.jp") },
  { what: "Sendai in December", detail: "Pageant of Starlight 4–27 Dec 2026 only (Sun–Thu 18:00–21:00, Fri–Sat and 24 Dec to 22:00). Zuihoden closes at 16:20 (last entry 16:00) until 31 Jan and is shut on 31 Dec", source: <>{ext(PAGEANT_URL, "sendaihikape.jp")}, {ext(ZUIHODEN_URL, "zuihoden.com")}</> },
  { what: "Year-end and New Year", detail: "Shinkansen busiest-season seats cost ¥400 more; the 7:00 Sendai–Zao bus runs 28 Dec – 5 Jan as well as on weekends", source: <>{ext(EKI_YAMAGATA_URL, "eki-net")}, {ext(SENDAI_ZAO_URL, "Yamagata Kotsu")}</> },
];

const faqItems = [
  {
    q: "Is 4 days enough for a Tohoku winter itinerary?",
    a: "Yes for Sendai, the Zao snow monsters and a night in Ginzan Onsen. Tokyo to Sendai is 90–98 minutes on the Hayabusa (¥11,430 reserved); Sendai to Yamagata is about 70 minutes by bus, Zao Onsen 37 minutes beyond; Yamagata to Oishida 29–40 minutes on the Tsubasa, then about 40 minutes by bus to Ginzan; and Oishida back to Tokyo is 3 hours 15–25 minutes (¥12,580).",
  },
  {
    q: "When is the Zao snow monster light-up in 2026–27?",
    a: "On 31 nights from 26 December 2026 to 23 February 2027, mostly Fridays, weekends and holidays, from 17:00 to 21:00, with the last ride up at 19:45. The Zao Ropeway round trip to Jizo Sancho Station is ¥4,600 for adults and ¥2,300 for children. It is cancelled in bad weather.",
  },
  {
    q: "Can you visit Ginzan Onsen as a day trip in winter?",
    a: "Yes, but from 19 December 2026 to 7 March 2027 day visitors park or change at Taisho Roman-kan and ride a timed shuttle (round trip ¥700–1,200 booked by 17:00 the day before, ¥300 more on the day). Entry numbers are limited per slot and evening waits have reached 3 hours, which is why this itinerary stays the night.",
  },
  {
    q: "How do you get from Tokyo to Ginzan Onsen in winter?",
    a: "Take the Yamagata Shinkansen Tsubasa to Oishida (¥12,580 reserved from Tokyo), then the Hanagasa Bus, about 40 minutes and ¥1,000. In winter, riders without an entry reservation change to the shuttle at Taisho Roman-kan; pre-booked taxis from Tsubasa, Shinonome and Obanazawa Taxi enter without a change.",
  },
  {
    q: "Is the JR East Pass worth it for 4 days in Tohoku?",
    a: "Not on this route. The JR legs (Tokyo–Sendai, Yamagata–Oishida, Oishida–Tokyo) add up to ¥25,820, while the JR EAST PASS is ¥35,000 for 5 days. The Tohoku-area pass has not been sold since 13 March 2026.",
  },
];

const TITLE = "Tohoku Winter Itinerary (4 Days): Zao & Ginzan Onsen";
const DESCRIPTION =
  "Tohoku winter itinerary, 4 days from Tokyo: Sendai, the Zao snow monsters and a night in Ginzan Onsen, with shinkansen and bus fares and light-up dates.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/zao-snow-monsters-tour", title: "Zao Snow Monsters Tour" },
  { href: "/guides/attractions/ginzan-onsen-tour", title: "Ginzan Onsen Tour" },
  { href: "/guides/attractions/japan-winter-itinerary", title: "Japan Winter Itinerary" },
  { href: "/guides/transport/jr-east-pass", title: "JR East Pass 2026" },
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
  { href: "/guides/attractions/tokyo-snow-day-trip", title: "Snow Day Trip From Tokyo" },
  { href: "/guides/attractions/nagano-2-day-itinerary", title: "2-Day Nagano Itinerary in Winter" },
  { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "Hokkaido 5-Day Winter Itinerary" },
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
                    {i === 0 && rows.length > 1 && (head[0] === "Trip" || head[0] === "Leg") ? <strong>{c}</strong> : c}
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

export default function TohokuWinterItineraryPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Tohoku Winter Itinerary", item: URL },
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
          <span className={styles.breadCurrent}>Tohoku Winter Itinerary</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Tohoku Winter Itinerary: <br />4 Days of Sendai, Zao Snow Monsters &amp; Ginzan Onsen
          </h1>
          <p className={styles.heroSubtitle}>
            A self-planned loop from Tokyo between December and February — a city night, the frozen trees, a ryokan under
            the gas lamps — timed on the operators&apos; own winter timetables.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official fares & times, dated", "Light-up from 26 Dec"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Tokyo → Sendai</p>
                <p className={styles.verdictStatValue}>90–98 min, {TOKYO_SENDAI}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Zao Ropeway round trip</p>
                <p className={styles.verdictStatValue}>{ROPEWAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Oishida → Tokyo</p>
                <p className={styles.verdictStatValue}>3 hr 15–25 min, {OISHIDA_TOKYO}</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A <strong>Tohoku winter itinerary</strong> fits in <strong>4 days</strong>: Tokyo to Sendai on the Hayabusa
              in <strong>90–98 minutes for {TOKYO_SENDAI}</strong> (Day 1), the bus to Yamagata and Zao Onsen for the snow
              monsters on the <strong>{ROPEWAY} Zao Ropeway</strong> (Day 2), the Tsubasa to Oishida and a{" "}
              <strong>night in Ginzan Onsen</strong> (Day 3), and the Tsubasa from Oishida back to Tokyo in{" "}
              <strong>3 hours 15–25 minutes for {OISHIDA_TOKYO}</strong> (Day 4). Trains and buses come to{" "}
              <strong>about ¥31,320</strong> one way around, and the snow monsters are lit from 17:00 to 21:00 on{" "}
              <strong>31 nights between 26 December 2026 and 23 February 2027</strong> (JR East, Yamagata Kotsu and Zao
              Ropeway, {TODAY}).
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Only want one sight with a guide? The <Link href="/guides/attractions/zao-snow-monsters-tour">Zao snow
              monsters tour</Link> and <Link href="/guides/attractions/ginzan-onsen-tour">Ginzan Onsen tour</Link> guides
              compare the packaged days. Skiing at Zao too? See{" "}
              <Link href="/guides/attractions/zao-onsen-lift-ticket">Zao Onsen lift ticket prices</Link>. Planning all of Japan in winter? See the{" "}
              <Link href="/guides/attractions/japan-winter-itinerary">Japan winter itinerary</Link>.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={ginzanOnsenRyokanMatsumoto.url} {...btn} className={styles.verdictBtn}>
                Ginzan Onsen ryokan →
              </KlookLink>
              <KlookLink href={zaoOnsenHotelsUrl} {...btn} className={styles.verdictBtn}>
                Zao Onsen hotels →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="Book before you go"
          heading="What Should You Book for 4 Days in Tohoku in Winter?"
          intro="The three nights, the JR seats and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={tohokuWinterTripPrep}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day by day</span>
          <h2 className={styles.sectionTitle}>What Does a 4-Day Tohoku Winter Itinerary Look Like?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Sendai on Day 1, the Zao snow monsters on Day 2, Ginzan Onsen on Day 3 and Tokyo by evening on Day 4. Each
            day starts where the last one ended, so no bag goes back the way it came.
          </p>

          <h3 className={styles.sectionTitle} style={h3}>Day 1: Sendai</h3>
          <SimpleTable head={stopHead} rows={stopRows(day1)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03 — fare on {ext(EKI_TOHOKU_URL, "JR East eki-net (Hayabusa, regular season)")}, times
            on {ext(JRE_DOWN_URL, "JR East's December timetable")}; {ext(LOOPLE_URL, "loople-sendai.jp/about/")};{" "}
            {ext(ZUIHODEN_URL, "zuihoden.com/info/")}; {ext(PAGEANT_URL, "sendaihikape.jp/overview/")}. Times of day are a
            planning guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={sendaiHotelsUrl} {...btn} className={styles.pickCta}>
              Sendai hotels →
            </KlookLink>
            <KlookLink href={shinkansenTokyoSendai.url} {...btn} className={styles.pickCta}>
              Tokyo → Sendai tickets →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 2: the Zao snow monsters (via Yamagata)</h3>
          <SimpleTable head={stopHead} rows={stopRows(day2)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03 — {ext(YS_BUS_URL, "Yamagata Kotsu, Yamagata–Sendai line")};{" "}
            {ext(ZAO_BUS_URL, "Yamagata Kotsu, Yamagata–Zao line")}; ropeway fares and hours on{" "}
            {ext(ROPEWAY_URL, "zaoropeway.co.jp/winter/guide.php")}; light-up dates on{" "}
            {ext(LIGHTUP_URL, "the Zao Ropeway leaflet")}. From 19 December, a direct reserved bus also runs from Sendai
            Station to Zao Onsen ({SENDAI_ZAO_BUS}, {ext(SENDAI_ZAO_URL, "Yamagata Kotsu notice")}).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={zaoOnsenHotelsUrl} {...btn} className={styles.pickCta}>
              Zao Onsen hotels →
            </KlookLink>
            <KlookLink href={yamagataHotelsUrl} {...btn} className={styles.pickCta}>
              Yamagata hotels →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 3: Ginzan Onsen</h3>
          <SimpleTable head={stopHead} rows={stopRows(day3)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03 — Tsubasa fare on {ext(EKI_YAMAGATA_URL, "eki-net (Yamagata Shinkansen)")} and times
            on {ext(JRE_DOWN_URL, "JR East's December timetable")}; bus time on{" "}
            {ext(GINZAN_ACCESS_URL, "ginzanonsen.jp/access/")}, fare on{" "}
            {ext(GINZAN_FARE_URL, "Obanazawa City's Ginzan-line fare table")}; the winter entry rules and the taxi firms on{" "}
            {ext(GINZAN_WINTER_URL, "ginzanonsen.jp/winter/2026/")} and {ext(GINZAN_TOURS_URL, "its tours page")}. The
            Ginzan street has no official gas-lamp timetable; the lamps are the after-dark view.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ginzanOnsenRyokanMatsumoto.url} {...btn} className={styles.pickCta}>
              Ginzan Onsen ryokan →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 4: Yamagata to Tokyo</h3>
          <SimpleTable head={stopHead} rows={stopRows(day4)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03 — {ext(JRE_UP_URL, "JR East's December timetable (up trains)")}: Tsubasa from Oishida
            at 9:31, 11:27, 13:33 and 15:32 reach Tokyo in 3 hr 15–21 min; fare on {ext(EKI_YAMAGATA_URL, "eki-net")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting around</span>
          <h2 className={styles.sectionTitle}>How Do You Get Between Sendai, Zao and Ginzan Onsen?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            By three JR legs and five buses: the Tohoku Shinkansen to Sendai, buses through Yamagata to Zao, the Tsubasa
            to Oishida and the Hanagasa Bus to Ginzan. Only the JR seats need reserving; the Sendai–Zao direct bus is the
            one bus that is reservation-only.
          </p>
          <SimpleTable
            head={["Leg", "How", "Time", "One way", "Book ahead?"]}
            rows={legRows.map((r) => [r.leg, r.how, r.time, r.fare, r.book])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03 — JR fares on {ext(EKI_TOHOKU_URL, "eki-net (Tohoku)")} and{" "}
            {ext(EKI_YAMAGATA_URL, "eki-net (Yamagata)")}, regular-season reserved seats (busiest +¥400, busy +¥200, quiet
            −¥200); times on {ext(JRE_DOWN_URL, "JR East")}; buses on {ext(YS_BUS_URL, "Yamagata Kotsu")},{" "}
            {ext(ZAO_BUS_URL, "Yamagata–Zao")}, {ext(SENDAI_ZAO_URL, "Sendai–Zao (2026–27)")} and{" "}
            {ext(GINZAN_FARE_URL, "Obanazawa City")}. The total adds the eight legs used in the day tables.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shinkansenTokyoSendai.url} {...btn} className={styles.pickCta}>
              Tokyo → Sendai shinkansen →
            </KlookLink>
          </div>
          <Stay22Map place="sendai" />
        </section>

        <KlookSameDayCards heading="Book with the shinkansen" cards={tohokuWinterSameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Passes</span>
          <h2 className={styles.sectionTitle}>Is the JR East Pass Worth It for 4 Days in Tohoku?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            No: the JR legs of this route cost {JR_TOTAL}, and the JR EAST PASS is {EAST_PASS} for 5 days, so it loses
            ¥9,180. The Tohoku-area pass no longer exists; add Aomori, Akita or Morioka and the sums change — see the{" "}
            <Link href="/guides/transport/jr-east-pass">JR East Pass</Link> guide. Going on to Aomori, Tokyo →
            Sendai → Shin-Aomori and back is ¥40,780 in reserved seats (eki-net, 7 Dec 2026), and the{" "}
            <Link href="/guides/transport/jr-east-pass">JR East Pass for Tohoku</Link> saves ¥5,780 on that loop.
          </p>
          <SimpleTable
            head={["Trip", "Normal fares", "With a pass", "Verdict"]}
            rows={passRows.map((r) => [r.trip, r.normal, r.pass, r.verdict])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03 — fares as in the tables above; JR EAST PASS {EAST_PASS} for 5 days on{" "}
            {ext(EAST_PASS_URL, "jreast.co.jp")} (re-read 30 Nov 2026). Buses: ¥1,100 + ¥1,200 × 2 + ¥1,000 × 2 = ¥5,500.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrEastPass.url} {...btn} className={styles.pickCta}>
              JR EAST PASS →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>When Are the Zao Snow Monsters and Ginzan Onsen Best in Winter?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            February: the snow monsters peak then, and the light-up runs until 23 February. Ginzan&apos;s winter entry
            rules apply from 19 December 2026 to 7 March 2027, so book the ryokan — and any day-visit shuttle — early.
          </p>
          <SimpleTable
            head={["Winter check", "What the official source says", "Source"]}
            rows={winterRows.map((r) => [r.what, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03. The light-up dates are from the Zao Ropeway leaflet dated 4 October 2026; the Ginzan
            rules from the 2026–27 page updated 28 October 2026 and {ext(GINZAN_EN_URL, "its English version")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={zaoSnowMonsterIlluminationTour.url} {...btn} className={styles.pickCta}>
              Light-up tour from Sendai →
            </KlookLink>
            <KlookLink href={ginzanOnsenRyokanMatsumoto.url} {...btn} className={styles.pickCta}>
              Ginzan Onsen ryokan →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Shorter or longer</span>
          <h2 className={styles.sectionTitle}>Can You Do Zao and Ginzan Onsen in Fewer Days?</h2>
          <p className={styles.bodyText}>
            Yes, by tour: a coach day from Sendai covers the Zao Ropeway and Ginzan Onsen together, and two-day tours add
            an onsen-hotel night — compared in the <Link href="/guides/attractions/zao-snow-monsters-tour">Zao snow
            monsters</Link> and <Link href="/guides/attractions/ginzan-onsen-tour">Ginzan Onsen</Link> guides. For a ski
            week instead, see the <Link href="/guides/attractions/japan-ski-trip-itinerary">Japan ski trip itinerary</Link>;
            for one snowy day close to Tokyo, the <Link href="/guides/attractions/tokyo-snow-day-trip">snow day trip from
            Tokyo</Link>.
          </p>
        </section>

        <BookingEsimCard lead="The ropeway's wind status, the Ginzan shuttle ticket with its return time and the bus timetables all live on your phone — get mobile data before the shinkansen leaves Tokyo." />

        <KlookTourPicks
          heading="Zao and Ginzan Onsen Tours"
          intro="Coach days from Sendai, the light-up evening and the two-day onsen-hotel version. Klook prices and running dates change by date, so open a listing for your day."
          tours={[zaoGinzanDayTourFromSendai, zaoSnowMonsterIlluminationTour, zaoGinzanTwoDayOnsenTour, ginzanZaoFoxVillageTourFromSendai]}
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
            <h2 className={styles.ctaBannerTitle}>Four winter days: Sendai, the snow monsters and the gas lamps</h2>
            <p className={styles.ctaBannerDesc}>
              Book the Ginzan ryokan first — it is the night the whole route is built around — then the Zao bed and the seats.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={ginzanOnsenRyokanMatsumoto.url} {...btn} className={styles.ctaBannerBtn}>
                Ginzan Onsen ryokan →
              </KlookLink>
              <KlookLink href={zaoOnsenHotelsUrl} {...btn} className={styles.ctaBannerBtn}>
                Zao Onsen hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
