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
  hokurikuArchPass,
  jigokudaniZenkojiSukiyakiTour,
  kanazawaHotels,
  kanazawaKenrokuenHigashiChayaDayTour,
  shinkansenTokyoKanazawa,
  shinkansenTokyoNagano,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoTakayamaKanazawaDayTour,
} from "../../../lib/klook-links";
import { snowMonkeysZenkojiSakeNaganoTour } from "../../../lib/klook-links-winter-honshu";
import {
  hokurikuWinterSameDayCards,
  hokurikuWinterTripPrep,
  kyotoStationHotelsUrl,
  naganoStationHotelsUrl,
} from "../../../lib/klook-links-hokuriku";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

/**
 * Five winter days from Tokyo to Osaka by way of Hokuriku, added 4 Dec 2026 (task-jtk-20261204-01).
 *
 * Next to its neighbours:
 *  - kanazawa-2-day-itinerary is two days based in Kanazawa; nagano-2-day-itinerary is two days out
 *    of Tokyo and back; takayama-3-day-itinerary is based in Takayama; japan-winter-itinerary is the
 *    whole country in winter;
 *  - this page is one-way, Tokyo → Osaka over 5 days by the Hokuriku Shinkansen instead of the
 *    Tokaido: Nagano (snow monkeys), Kanazawa, Shirakawa-go, Kyoto, Osaka.
 *
 * Official reads on 4 Dec 2026 (node fetch):
 *   hokutetsu.co.jp/highway-bus/takayama and /highway-bus/shirakawa (timetable "2025年4月1日 改正") —
 *       Kanazawa Station West Exit (stop 4) → Shirakawa-go 8:10 → 9:25, 8:40 → 10:05, 9:10 → 10:35,
 *       9:40 → 11:05, 11:10 → 12:25 …; Shirakawa-go → Kanazawa 12:20 → 13:25, 13:50 → 15:05,
 *       15:10 → 16:35, 15:55 → 17:20, 17:30 → 18:45; every run "予約制" (reservation); about 1 h 15 min;
 *       adult ¥2,800 (child ¥1,400). Nohi Bus, which shares the line, printed ¥2,900 from 1 Dec 2026
 *       (nouhibus.co.jp, read 28 Nov 2026 for shirakawa-go-bus) — the page shows both.
 *   hokutetsu.co.jp/news/shirakawago-lightup2027 (2 Sep 2026) — light-up bus on 11, 17, 24, 31 Jan
 *       2027; Kanazawa Sta. West Exit 14:30 → Shirakawa-go 16:30–19:50 → Kanazawa 21:50; adult ¥18,500,
 *       child ¥16,500, return bus + observation-deck ticket; sales opened 13 Oct – 2 Nov 2026 by date;
 *       web (card only) and phone; up to 4 per booking; light-up planned 17:30–19:30; delays possible.
 * Carried with their own dates:
 *   nagano-2-day-itinerary (read 1 Dec 2026): eki-net Tokyo–Nagano ¥8,250 reserved, 79–90 min; Nagaden
 *       express bus Nagano Sta. East Exit → Snow Monkey Park 50 min ¥3,000 (5 Dec 2026 – 5 Apr 2027),
 *       back 55 min; park ¥1,000 (web ¥880), November–March 9:00–16:00; 35 min walk, unpaved and snowy;
 *       rubber or snow boots, simple crampons recommended; web-ticket priority entry December–April.
 *   kanazawa-2-day-itinerary (read 13 Nov 2026): Kenroku-en ¥320, 8:00–17:00 (last entry 16:30)
 *       16 Oct – end Feb, free early entry from 6:00 Nov–Feb; loop bus ¥220 a ride, day pass ¥800.
 *   shirakawago-winter-light-up (shirakawa-go.gr.jp events/441, 459): 11, 17, 24, 31 Jan 2027,
 *       17:30–19:30, complete advance reservation with entry tickets, none on the day, gate from
 *       15:30; village stays allocated by lottery (closed).
 *   hokuriku-arch-pass (JR West / JR East, re-read 30 Nov 2026): ¥35,000 / ¥17,500, 7 days; e5489
 *       Kanazawa–Nagano ¥8,970; HOKURIKU One-way Ticket Kanazawa–Kyoto city ¥6,500 (visitor ticket).
 *   osaka-to-kyoto (read 2 Dec 2026): JR Kyoto–Osaka ¥580, Special Rapid about 29 min.
 *   fushimi-inari-tour (read 5 Nov 2026): grounds free, open 24 hours; JR Kyoto → Inari about 5 min.
 * Rail, read 4 Dec 2026 (PDFs with pdfjs):
 *   eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf (purchases from 14 Mar 2026) — Tokyo–Nagano
 *       ¥8,250, Nagano–Kanazawa ¥8,970 (fare ¥4,120 + charge ¥4,850), Kanazawa–Tsuruga ¥5,280,
 *       reserved, regular season (busiest +¥400, busy +¥200, quiet −¥200).
 *   jreast.co.jp/press/2025/nagano/20251212_na01.pdf (14 Mar 2026 timetable) — Kagayaki 503 / 505 / 507:
 *       Nagano 8:39 / 9:40 / 10:46 → Kanazawa 9:44 / 10:45 / 11:52 (65–66 min) → Tsuruga 10:26 / 11:26 /
 *       12:42 (41–50 min from Kanazawa).
 *   westjr.co.jp/press/article/items/231215_00_press_daiyakaisei_hokuriku.pdf — Thunderbird + Tsurugi
 *       connect at Tsuruga, standard transfer 8 min; Osaka–Kanazawa fastest 2 h 09 min.
 *   westjr.co.jp/global/en/with-expo2025/fukui/ — Kyoto Station → Tsuruga by Thunderbird about 55 min.
 *   tickets.jr-odekake.net e5489 北陸・関西チケットレス (from 1 Dec 2026) — Kanazawa → Kyoto ¥5,340
 *       (shinkansen fare + charge, Thunderbird charge only; the conventional-line fare is extra).
 *   westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/ — HOKURIKU One-way Ticket,
 *       Kyoto City – Kanazawa ¥6,500 adult (foreign passport, Temporary Visitor; "current as of
 *       February 5, 2025").
 *   The regular Tsuruga–Kyoto fare could not be read cleanly (the JR West rule-book table is jumbled),
 *   so no regular Kanazawa–Kyoto total is printed; the sums use the ¥6,500 visitor ticket.
 *
 * Not printed: any Higashi Chaya teahouse price, Shirakawa-go house admissions, a Kanazawa → Kyoto
 * peak-season fare, and any Klook price. No Klook ad id (spare is empty), so links use ?aid=119070.
 */

const ROUTE = "/guides/attractions/hokuriku-winter-itinerary";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const TODAY = checkedLabel("2026-12-04");

const TOKYO_NAGANO = "¥8,250";
const NAGANO_KANAZAWA = "¥8,970";
const SKG_BUS = "¥2,800";
const KANAZAWA_KYOTO = "¥6,500";
const KK_TICKETLESS = "¥5,340";
const KANAZAWA_KYOTO_TIME = "about 1 hr 45–55 min";
const NAGANO_KANAZAWA_TIME = "65–66 min (Kagayaki)";
const KYOTO_OSAKA = "¥580";
const EXPRESS_BUS = "¥3,000";
const PARK = "¥1,000";
const PARK_WEB = "¥880";
const KENROKUEN = "¥320";
const ARCH = "¥35,000";
const JR_TOTAL = "¥24,300";
const ROUTE_TOTAL = "¥35,900";

const EKI_HOKURIKU_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf";
const PARK_FEE_URL = "https://jigokudani-yaenkoen.co.jp/guide/";
const PARK_ACCESS_URL = "https://jigokudani-yaenkoen.co.jp/access/";
const PARK_CAUTION_URL = "https://en.jigokudani-yaenkoen.co.jp/caution/";
const EXPRESS_URL = "https://www.nagadenbus.co.jp/express/winter/shigakogen-monkeypark/";
const NAGANO_PRESS_URL = "https://www.jreast.co.jp/press/2025/nagano/20251212_na01.pdf";
const KENROKUEN_URL = "https://www.shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html";
const LOOP_URL = "https://www.hokutetsu.co.jp/tourism-bus/castle-town/";
const SKG_BUS_URL = "https://www.hokutetsu.co.jp/highway-bus/takayama";
const NOHI_URL = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const LIGHTUP_BUS_URL = "https://www.hokutetsu.co.jp/news/shirakawago-lightup2027";
const LIGHTUP_URL = "https://shirakawa-go.gr.jp/events/441/";
const TICKETLESS_URL = "https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?staticShnId=100022865";
const TSURUGA_PRESS_URL = "https://www.westjr.co.jp/press/article/items/231215_00_press_daiyakaisei_hokuriku.pdf";
const THUNDERBIRD_URL = "https://www.westjr.co.jp/global/en/with-expo2025/fukui/";
const HOKURIKU_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const KEIHANSHIN_URL = "https://www.westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf";
const INARI_URL = "https://www.inari.jp/en/access/";
const ARCH_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const JRW_STATUS_URL = "https://trafficinfo.westjr.co.jp/";
const JRE_STATUS_URL = "https://traininfo.jreast.co.jp/train_info/e/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Stop = { day: string; time: string; place: string; move: string; book: string };

const day1: Stop[] = [
  { day: "Day 1", time: "About 8:30", place: "Tokyo Station → Nagano", move: `Hokuriku Shinkansen (Kagayaki / Hakutaka), 79–90 min, ${TOKYO_NAGANO} reserved`, book: "Yes — a reserved seat" },
  { day: "Day 1", time: "10:00 → 10:50", place: "Nagano Sta. East Exit → Snow Monkey Park stop", move: `Nagaden express bus, 50 min, ${EXPRESS_BUS}`, book: "Yes — seats are limited; a web set ticket (bus + admission) is sold" },
  { day: "Day 1", time: "11:25–13:00", place: `Jigokudani Yaen-koen, the snow monkeys (${PARK}, web ${PARK_WEB}; winter 9:00–16:00)`, move: "35 min on foot, unpaved and snowy", book: "Web ticket — priority entry December–April" },
  { day: "Day 1", time: "13:30 → 14:25", place: "Snow Monkey Park stop → Nagano Sta. East Exit", move: `Express bus, 55 min, ${EXPRESS_BUS}`, book: "Ticket machine at the park stop" },
  { day: "Day 1", time: "Night", place: "Hotel by Nagano Station (or Zenko-ji, 15 min by bus, before dark)", move: "—", book: "Hotel: yes" },
];

const day2: Stop[] = [
  { day: "Day 2", time: "9:40 → 10:45", place: "Nagano → Kanazawa", move: `Hokuriku Shinkansen Kagayaki 505, 65 min, ${NAGANO_KANAZAWA} reserved`, book: "Yes — the Kagayaki is all-reserved" },
  { day: "Day 2", time: "Late morning", place: "Hotel by Kanazawa Station (bags) → Higashi Chaya district", move: "Loop bus from the East Exit (stop 7), ¥220 a ride, ¥800 day pass", book: "No" },
  { day: "Day 2", time: "Early afternoon", place: "Higashi Chaya teahouse streets (free to walk)", move: "On foot", book: "No" },
  { day: "Day 2", time: "14:30–16:30", place: `Kenroku-en (${KENROKUEN}; 8:00–17:00, last entry 16:30 until end Feb) and Kanazawa Castle Park (free)`, move: "Loop bus, then on foot between the two", book: "No" },
  { day: "Day 2", time: "Night", place: "Kanazawa (2 nights)", move: "Loop bus back to the station", book: "Hotel: yes" },
];

const day3: Stop[] = [
  { day: "Day 3", time: "8:40 → 10:05", place: "Kanazawa Sta. West Exit (stop 4) → Shirakawa-go", move: `Hokutetsu / Nohi Bus highway bus, about 1 hr 15 min, ${SKG_BUS}`, book: "Yes — every run is reservation-only" },
  { day: "Day 3", time: "10:05–13:50", place: "Ogimachi gassho-zukuri village and the observation deck", move: "On foot; icy paths in January", book: "No" },
  { day: "Day 3", time: "13:50 → 15:05", place: "Shirakawa-go → Kanazawa Sta. West Exit", move: `Highway bus, ${SKG_BUS}`, book: "Yes — reservation-only" },
  { day: "Day 3", time: "Light-up nights only", place: "11, 17, 24 or 31 Jan 2027: Hokutetsu light-up bus, Kanazawa 14:30 → village 16:30–19:50 → Kanazawa 21:50 (¥18,500)", move: "Instead of the day bus", book: "Yes — complete advance reservation; no tickets on the day" },
  { day: "Day 3", time: "Night", place: "Kanazawa", move: "—", book: "Hotel: yes" },
];

const day4: Stop[] = [
  { day: "Day 4", time: "Early", place: "Kenroku-en free early entry (from 6:00, last entry 7:30, Nov–Feb) or Omicho Market", move: "Loop bus / on foot", book: "No" },
  { day: "Day 4", time: "10:45 → about 12:30", place: "Kanazawa → Tsuruga → Kyoto", move: `Kagayaki 505 to Tsuruga (11:26, 41 min), 8-min standard change, Thunderbird about 55 min; ${KANAZAWA_KYOTO} with the visitor HOKURIKU One-way Ticket`, book: "Yes — reserved seats on both trains" },
  { day: "Day 4", time: "Afternoon", place: "Kyoto: Gion and Higashiyama on foot", move: "City bus or taxi from Kyoto Station", book: "No" },
  { day: "Day 4", time: "Night", place: "Hotel by Kyoto Station", move: "—", book: "Hotel: yes" },
];

const day5: Stop[] = [
  { day: "Day 5", time: "From 7:30", place: "Fushimi Inari Taisha (grounds free, open 24 hours)", move: "JR Nara Line, Kyoto → Inari about 5 min", book: "No" },
  { day: "Day 5", time: "Midday", place: "Kyoto → Osaka", move: `JR Special Rapid, about 29 min, ${KYOTO_OSAKA}`, book: "No — unreserved" },
  { day: "Day 5", time: "Evening", place: "Osaka: Dotonbori", move: "Subway from Osaka / Umeda", book: "No" },
];

type LegRow = { leg: string; how: string; time: string; fare: string; book: string };

const legRows: LegRow[] = [
  { leg: "The whole route", how: "3 shinkansen legs (1 with the Thunderbird), 1 local train, 2 bus round trips", time: "Tokyo to Osaka in 5 days", fare: `${ROUTE_TOTAL} (JR ${JR_TOTAL} + buses ¥11,600)`, book: "Reserve the JR seats, the Shirakawa-go buses and the snow monkey bus" },
  { leg: "Tokyo → Nagano", how: "Hokuriku Shinkansen (Kagayaki / Hakutaka)", time: "79–90 min", fare: TOKYO_NAGANO, book: "Reserved seat" },
  { leg: "Nagano ⇄ Snow Monkey Park", how: "Nagaden express bus (5 Dec 2026 – 5 Apr 2027)", time: "50–55 min", fare: `${EXPRESS_BUS} each way`, book: "Seats limited — web set ticket" },
  { leg: "Nagano → Kanazawa", how: "Hokuriku Shinkansen", time: NAGANO_KANAZAWA_TIME, fare: NAGANO_KANAZAWA, book: "Reserved seat (Kagayaki all-reserved)" },
  { leg: "Kanazawa ⇄ Shirakawa-go", how: "Hokutetsu / Nohi Bus highway bus", time: "About 1 hr 15 min", fare: `${SKG_BUS} each way (Nohi Bus lists ¥2,900 from 1 Dec)`, book: "Reservation-only" },
  { leg: "Kanazawa → Kyoto", how: "Hokuriku Shinkansen to Tsuruga (41–50 min) + Limited Express Thunderbird (about 55 min)", time: `${KANAZAWA_KYOTO_TIME} with the 8-min change`, fare: `${KANAZAWA_KYOTO} visitor ticket; or ${KK_TICKETLESS} e5489 ticketless + the Tsuruga–Kyoto fare`, book: "Reserved seats" },
  { leg: "Kyoto → Osaka", how: "JR Special Rapid", time: "About 29 min", fare: KYOTO_OSAKA, book: "No" },
];

type PassRow = { trip: string; normal: string; pass: string; verdict: string };

const passRows: PassRow[] = [
  { trip: "Verdict for these 5 days", normal: JR_TOTAL, pass: ARCH, verdict: "Single tickets — the pass loses ¥10,700" },
  { trip: "JR legs: Tokyo–Nagano + Nagano–Kanazawa + Kanazawa–Kyoto (visitor ticket) + Kyoto–Osaka", normal: `${TOKYO_NAGANO} + ${NAGANO_KANAZAWA} + ${KANAZAWA_KYOTO} + ${KYOTO_OSAKA} = ${JR_TOTAL}`, pass: `Hokuriku Arch Pass, 7 days, ${ARCH}`, verdict: "Pass loses ¥10,700" },
  { trip: "Kanazawa–Kyoto on the e5489 ticketless instead", normal: `¥23,140 + the Tsuruga–Kyoto fare`, pass: ARCH, verdict: "Pass still loses unless that fare tops ¥11,860" },
  { trip: "Arrive at Narita (N'EX ¥3,140) and leave from Kansai Airport (Haruka ¥1,900)", normal: "¥29,340", pass: ARCH, verdict: "Pass loses ¥5,660" },
  { trip: "Buses (snow monkeys, Shirakawa-go)", normal: `${EXPRESS_BUS} × 2 + ${SKG_BUS} × 2 = ¥11,600`, pass: "Not covered", verdict: "Paid on top either way" },
];

type WinterRow = { what: string; detail: string; source: ReactNode };

const winterRows: WinterRow[] = [
  { what: "Shirakawa-go light-up 2027", detail: "11, 17, 24 and 31 January 2027, 17:30–19:30. Complete advance reservation with entry tickets; none sold on the day, and a gate keeps people without one out from 15:30. Village stays were allocated by lottery (closed)", source: ext(LIGHTUP_URL, "shirakawa-go.gr.jp") },
  { what: "Light-up bus from Kanazawa", detail: "Hokutetsu, same four dates: Kanazawa 14:30 → village 16:30–19:50 → Kanazawa 21:50; adult ¥18,500, child ¥16,500 with the observation-deck ticket. Sales opened in October–November by date; web (card only) or phone, up to 4 people per booking; delays possible on snow", source: ext(LIGHTUP_BUS_URL, "hokutetsu.co.jp") },
  { what: "Shirakawa-go day buses", detail: "Every Kanazawa ⇄ Shirakawa-go run is marked reservation-only; the last bus back to Kanazawa leaves at 17:30 (arrives 18:45) — before the light-up ends", source: ext(SKG_BUS_URL, "hokutetsu.co.jp timetable") },
  { what: "Snow monkey path", detail: "35 minutes on foot from the bus stop on an unpaved path that is snowy in winter; rubber or snow boots, simple crampons recommended. Winter hours 9:00–16:00 — arrive 30 min before closing. The Shibu Onsen forest road is closed in winter", source: <>{ext(PARK_ACCESS_URL, "jigokudani-yaenkoen.co.jp/access")}, {ext(PARK_CAUTION_URL, "caution")}</> },
  { what: "Snow monkey bus", detail: "Nagaden's winter express runs daily 5 Dec 2026 – 5 Apr 2027, departures from Nagano 8:00–13:30; seats are limited", source: ext(EXPRESS_URL, "nagadenbus.co.jp") },
  { what: "Trains and buses in snow", detail: "Same-day delays and suspensions on the Hokuriku Shinkansen and the Thunderbird are posted on JR West's and JR East's train-status pages. Hokutetsu warns that its light-up bus runs in the snowfall season and may be delayed by road conditions", source: <>{ext(JRW_STATUS_URL, "JR West status")}, {ext(JRE_STATUS_URL, "JR East status")}, {ext(LIGHTUP_BUS_URL, "Hokutetsu")}</> },
  { what: "Kenroku-en in winter", detail: "8:00–17:00 (last entry 16:30) until the end of February; free early entry from 6:00 (last entry 7:30) November–February, through two gates only", source: ext(KENROKUEN_URL, "Ishikawa Prefecture") },
];

const faqItems = [
  {
    q: "Is 5 days enough for a Hokuriku winter itinerary from Tokyo to Osaka?",
    a: "Yes, with one night in Nagano, two in Kanazawa and one in Kyoto. Tokyo to Nagano is 79–90 minutes on the Hokuriku Shinkansen (¥8,250 reserved), Nagano to Kanazawa 65–66 minutes on the Kagayaki (¥8,970), Kanazawa to Shirakawa-go about 1 hour 15 minutes by bus (¥2,800), Kanazawa to Kyoto about 1 hour 45–55 minutes with a change at Tsuruga, and Kyoto to Osaka about 29 minutes (¥580).",
  },
  {
    q: "How do you get from Kanazawa to Shirakawa-go in winter?",
    a: "By the Hokutetsu / Nohi Bus highway bus from Kanazawa Station West Exit: about 1 hour 15 minutes, ¥2,800 one way on Hokutetsu's fare table (Nohi Bus lists ¥2,900 from 1 December 2026). Every run is reservation-only, and the last bus back leaves Shirakawa-go at 17:30.",
  },
  {
    q: "Can you see the Shirakawa-go light-up on this itinerary?",
    a: "Only on 11, 17, 24 or 31 January 2027, and only with a reservation: entry is by complete advance reservation and no tickets are sold on the day. From Kanazawa, Hokutetsu's light-up bus (¥18,500 adult, observation deck included) leaves at 14:30 and is back at 21:50; it replaces the Day 3 day bus.",
  },
  {
    q: "How long does Kanazawa to Kyoto take now?",
    a: "About 1 hour 45–55 minutes. The Hokuriku Shinkansen runs Kanazawa to Tsuruga in 41–50 minutes, JR West's standard change at Tsuruga is 8 minutes, and the Thunderbird takes about 55 minutes from Tsuruga to Kyoto. Visitors on a foreign passport can buy JR West's HOKURIKU One-way Ticket for ¥6,500; otherwise the e5489 ticketless fare is ¥5,340 plus the Tsuruga–Kyoto fare.",
  },
  {
    q: "Is the Hokuriku Arch Pass worth it for this route?",
    a: "No, not one way from Tokyo to Osaka. The four JR legs cost ¥24,300 with the ¥6,500 visitor ticket for Kanazawa–Kyoto, against ¥35,000 for the 7-day pass, so it loses ¥10,700. Arriving at Narita and leaving from Kansai Airport adds ¥5,040 of airport trains and the pass still loses ¥5,660. It does not cover the snow monkey or Shirakawa-go buses.",
  },
];

const TITLE = "Hokuriku Winter Itinerary: Tokyo to Osaka via Kanazawa";
const DESCRIPTION =
  "Hokuriku winter itinerary, 5 days from Tokyo to Osaka via Kanazawa: snow monkeys, Kenroku-en, Shirakawa-go by bus, with fares and pass maths.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/hokuriku-arch-pass", title: "JR Hokuriku Arch Pass 2026: ¥35,000 Price, Route & Worth It?" },
  { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "Kanazawa 2 Day Itinerary: Kanazawa and Shirakawa-go" },
  { href: "/guides/attractions/nagano-2-day-itinerary", title: "2-Day Nagano Itinerary in Winter" },
  { href: "/guides/attractions/jigokudani-snow-monkey-tour", title: "Jigokudani Snow Monkey Park: Tour or DIY" },
  { href: "/guides/transport/tokyo-to-kanazawa", title: "Tokyo to Kanazawa by Shinkansen" },
  { href: "/guides/transport/shirakawa-go-bus", title: "Shirakawa-go Bus 2026: Kanazawa & Takayama Timetable & Fare" },
  { href: "/guides/attractions/shirakawago-winter-light-up", title: "Shirakawa-go Light-Up 2027" },
  { href: "/guides/attractions/takayama-3-day-itinerary", title: "Takayama Itinerary 3 Days" },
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

export default function HokurikuWinterItineraryPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Hokuriku Winter Itinerary", item: URL },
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
          <span className={styles.breadCurrent}>Hokuriku Winter Itinerary</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Hokuriku Winter Itinerary: <br />5 Days From Tokyo to Osaka via Kanazawa &amp; Shirakawa-go
          </h1>
          <p className={styles.heroSubtitle}>
            The long way round between December and February — snow monkeys, a garden under snow ropes, a gassho-zukuri
            village — on the Hokuriku Shinkansen instead of the Tokaido, timed on the operators&apos; own tables.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official fares & times, dated", "Light-up: 4 nights in Jan"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Tokyo → Nagano</p>
                <p className={styles.verdictStatValue}>79–90 min, {TOKYO_NAGANO}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Kanazawa → Shirakawa-go bus</p>
                <p className={styles.verdictStatValue}>1 hr 15 min, {SKG_BUS}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Kanazawa → Kyoto</p>
                <p className={styles.verdictStatValue}>{KANAZAWA_KYOTO_TIME}, {KANAZAWA_KYOTO}</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              A <strong>Hokuriku winter itinerary</strong> from Tokyo to Osaka fits in <strong>5 days</strong>: the
              Hokuriku Shinkansen to Nagano in <strong>79–90 minutes for {TOKYO_NAGANO}</strong> and the snow monkeys
              (Day 1), the Kagayaki to Kanazawa in <strong>65–66 minutes for {NAGANO_KANAZAWA}</strong> (Day 2),
              Shirakawa-go by the reservation-only bus, <strong>about 1 hour 15 minutes and {SKG_BUS}</strong> each way
              (Day 3), Kanazawa to Kyoto with a change at Tsuruga in <strong>{KANAZAWA_KYOTO_TIME}</strong> (Day 4) and
              Osaka on Day 5. The JR legs come to <strong>{JR_TOTAL}</strong> with JR West&apos;s {KANAZAWA_KYOTO} visitor
              ticket for Kanazawa–Kyoto — <strong>¥10,700 less than the {ARCH} Hokuriku Arch Pass</strong> — and
              Shirakawa-go&apos;s light-up is on <strong>11, 17, 24 and 31 January 2027</strong>, by advance reservation
              only (JR East, JR West, Hokutetsu, {TODAY}).
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              Staying put in one city instead? The <Link href="/guides/attractions/kanazawa-2-day-itinerary">Kanazawa
              2-day itinerary</Link> and the <Link href="/guides/attractions/nagano-2-day-itinerary">2-day Nagano
              itinerary</Link> are based in one hotel each; for Takayama as the base, see the{" "}
              <Link href="/guides/attractions/takayama-3-day-itinerary">Takayama 3-day itinerary</Link>.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={kanazawaHotels.url} {...btn} className={styles.verdictBtn}>
                Kanazawa hotels →
              </KlookLink>
              <KlookLink href={shirakawagoGokayamaKanazawaBusTour.url} {...btn} className={styles.verdictBtn}>
                Shirakawa-go tour from Kanazawa →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="Book before you go"
          heading="What Should You Book for 5 Days in Hokuriku in Winter?"
          intro="Four nights, the JR seats and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={hokurikuWinterTripPrep}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day by day</span>
          <h2 className={styles.sectionTitle}>What Does a 5-Day Hokuriku Winter Itinerary Look Like?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Nagano on Day 1, Kanazawa on Day 2, Shirakawa-go on Day 3, Kyoto on Day 4 and Osaka on Day 5 — always moving
            west, so no leg is ridden twice except the Shirakawa-go bus.
          </p>

          <h3 className={styles.sectionTitle} style={h3}>Day 1: Tokyo to Nagano and the snow monkeys</h3>
          <SimpleTable head={stopHead} rows={stopRows(day1)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — fare on {ext(EKI_HOKURIKU_URL, "JR East eki-net (Hokuriku, regular season)")};
            bus on {ext(EXPRESS_URL, "Nagaden Bus (winter express)")}; park fee and hours on{" "}
            {ext(PARK_FEE_URL, "jigokudani-yaenkoen.co.jp/guide/")}, path on {ext(PARK_ACCESS_URL, "/access/")} (read 1
            Dec 2026 for our Nagano pages). Times of day are a planning guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={snowMonkeysZenkojiSakeNaganoTour.url} {...btn} className={styles.pickCta}>
              Snow monkey day from Nagano →
            </KlookLink>
            <KlookLink href={naganoStationHotelsUrl} {...btn} className={styles.pickCta}>
              Nagano Station hotels →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 2: Nagano to Kanazawa — Higashi Chaya and Kenroku-en</h3>
          <SimpleTable head={stopHead} rows={stopRows(day2)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — fare on {ext(EKI_HOKURIKU_URL, "eki-net (Hokuriku, regular season)")}; times
            in {ext(NAGANO_PRESS_URL, "JR East Nagano's timetable release (from 14 March 2026)")}; Kenroku-en on {ext(KENROKUEN_URL, "Ishikawa Prefecture's garden page")} and the loop bus
            on {ext(LOOP_URL, "hokutetsu.co.jp")} (read 13 Nov 2026).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kanazawaHotels.url} {...btn} className={styles.pickCta}>
              Kanazawa hotels →
            </KlookLink>
            <KlookLink href={kanazawaKenrokuenHigashiChayaDayTour.url} {...btn} className={styles.pickCta}>
              Kenroku-en &amp; Higashi Chaya tour →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 3: Shirakawa-go by bus from Kanazawa</h3>
          <SimpleTable head={stopHead} rows={stopRows(day3)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — timetable and fare on {ext(SKG_BUS_URL, "Hokutetsu's Shirakawa-go line page")}{" "}
            (Nohi Bus prints ¥2,900 from 1 December 2026 on {ext(NOHI_URL, "nouhibus.co.jp")}); light-up on{" "}
            {ext(LIGHTUP_URL, "shirakawa-go.gr.jp")} and {ext(LIGHTUP_BUS_URL, "Hokutetsu's light-up bus notice")}.
            All 11 daily departures each way, how to book them and the Takayama leg are on the{" "}
            <Link href="/guides/transport/shirakawa-go-bus">Kanazawa to Shirakawa-go bus</Link> timetable page.
            Going on to Takayama instead of back to Kanazawa, the{" "}
            <Link href="/guides/transport/takayama-hokuriku-area-pass">Takayama-Hokuriku Area Pass</Link> (¥19,800, 5
            days) includes these buses and the JR line from Takayama to Nagoya.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shirakawagoGokayamaKanazawaBusTour.url} {...btn} className={styles.pickCta}>
              Shirakawa-go tour from Kanazawa →
            </KlookLink>
            <KlookLink href={shirakawagoTakayamaKanazawaDayTour.url} {...btn} className={styles.pickCta}>
              Shirakawa-go &amp; Takayama day →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 4: Kanazawa to Kyoto (change at Tsuruga)</h3>
          <SimpleTable head={stopHead} rows={stopRows(day4)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — Kagayaki times in {ext(NAGANO_PRESS_URL, "JR East Nagano's timetable release")};
            the 8-minute Tsuruga change in {ext(TSURUGA_PRESS_URL, "JR West's Tsuruga timetable release")}; Thunderbird
            Tsuruga–Kyoto about 55 min on {ext(THUNDERBIRD_URL, "JR West's Fukui page")}; ¥6,500 on{" "}
            {ext(HOKURIKU_ONEWAY_URL, "the HOKURIKU One-way Ticket page")} (foreign passport, Temporary Visitor) and
            ¥5,340 + the Tsuruga–Kyoto fare on {ext(TICKETLESS_URL, "JR West's e5489 Hokuriku–Kansai ticketless page")}.
            The 12:30 arrival adds those parts; check the exact Thunderbird on the day.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoStationHotelsUrl} {...btn} className={styles.pickCta}>
              Kyoto Station hotels →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={h3}>Day 5: Fushimi Inari, then Osaka</h3>
          <SimpleTable head={stopHead} rows={stopRows(day5)} />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — JR Kyoto–Osaka special fare in {ext(KEIHANSHIN_URL, "JR West's fare release")}{" "}
            (read 2 Dec 2026); Fushimi Inari access on {ext(INARI_URL, "inari.jp")} (read 5 Nov 2026).
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting around</span>
          <h2 className={styles.sectionTitle}>How Do You Get From Tokyo to Osaka via Kanazawa?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            On the Hokuriku Shinkansen to Kanazawa, then the shinkansen to Tsuruga and the Thunderbird to Kyoto, with
            buses out to the snow monkeys and Shirakawa-go: {ROUTE_TOTAL} of trains and buses, one way. The Shirakawa-go
            buses and the Kagayaki seats must be reserved.
          </p>
          <SimpleTable
            head={["Leg", "How", "Time", "One way", "Book ahead?"]}
            rows={legRows.map((r) => [r.leg, r.how, r.time, r.fare, r.book])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — {ext(EKI_HOKURIKU_URL, "eki-net (Tokyo–Nagano)")},{" "}
            {ext(NAGANO_PRESS_URL, "JR East (Kagayaki times)")}, {ext(HOKURIKU_ONEWAY_URL, "JR West HOKURIKU One-way")},{" "}
            {ext(TICKETLESS_URL, "e5489 ticketless")},{" "}
            {ext(KEIHANSHIN_URL, "JR West (Kyoto–Osaka)")}; buses on {ext(EXPRESS_URL, "Nagaden Bus")} and{" "}
            {ext(SKG_BUS_URL, "Hokutetsu")}. Regular-season reserved seats; the total adds the legs used in the day tables.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shinkansenTokyoNagano.url} {...btn} className={styles.pickCta}>
              Tokyo → Nagano shinkansen →
            </KlookLink>
            <KlookLink href={shinkansenTokyoKanazawa.url} {...btn} className={styles.pickCta}>
              Tokyo → Kanazawa shinkansen →
            </KlookLink>
          </div>
          <Stay22Map place="kanazawa" />
        </section>

        <KlookSameDayCards heading="Book with the shinkansen" cards={hokurikuWinterSameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Passes</span>
          <h2 className={styles.sectionTitle}>Is the Hokuriku Arch Pass Worth It for This Route?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            No: the JR legs of this one-way route cost {JR_TOTAL}, and the Hokuriku Arch Pass is {ARCH} for 7 days, so
            it loses ¥10,700. It starts paying only with much more riding — a return to Tokyo, or side trips on top of
            the airport trains — as worked through in the{" "}
            <Link href="/guides/transport/hokuriku-arch-pass">Hokuriku Arch Pass</Link> guide. A plain Tokyo ⇄ Osaka
            round trip through Kanazawa both ways is ¥42,960 on single tickets, and there the 7-day{" "}
            <Link href="/guides/transport/hokuriku-arch-pass">JR Hokuriku Arch Pass</Link> saves ¥7,960. Doing the
            Kanazawa and Shirakawa-go days as a loop from Osaka or Kyoto instead, without Tokyo? That is the{" "}
            <Link href="/guides/transport/kansai-hokuriku-area-pass">Kansai-Hokuriku Area Pass</Link> (¥19,000, 7
            days; THUNDERBIRD and Hokuriku Shinkansen, not the Shirakawa-go bus).
          </p>
          <SimpleTable
            head={["Trip", "Single tickets", "With the pass", "Verdict"]}
            rows={passRows.map((r) => [r.trip, r.normal, r.pass, r.verdict])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04 — fares as in the table above; Hokuriku Arch Pass {ARCH} (7 days) on{" "}
            {ext(ARCH_URL, "westjr.co.jp")} and the HOKURIKU One-way Ticket on {ext(HOKURIKU_ONEWAY_URL, "westjr.co.jp")}{" "}
            (re-read 30 Nov 2026); N&apos;EX and Haruka fares as on our{" "}
            <Link href="/guides/transport/hokuriku-arch-pass">Hokuriku Arch Pass</Link> page.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hokurikuArchPass.url} {...btn} className={styles.pickCta}>
              Hokuriku Arch Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>What Changes on This Route From December to February?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Footwear and bookings: the walk to the snow monkeys is 35 minutes on snow, and Shirakawa-go&apos;s light-up
            is four January evenings by advance reservation only. Everything else on the route runs all winter.
          </p>
          <SimpleTable
            head={["Winter check", "What the official source says", "Source"]}
            rows={winterRows.map((r) => [r.what, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-04. Light-up rules from the Shirakawa-go Tourist Association and Hokutetsu; park rules
            from Jigokudani Yaen-koen (read 1 Dec 2026); Kenroku-en hours from Ishikawa Prefecture (read 13 Nov 2026).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={shirakawagoGokayamaKanazawaBusTour.url} {...btn} className={styles.pickCta}>
              Shirakawa-go tour from Kanazawa →
            </KlookLink>
            <KlookLink href={jigokudaniZenkojiSukiyakiTour.url} {...btn} className={styles.pickCta}>
              Snow monkeys + Zenko-ji tour →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Shorter or longer</span>
          <h2 className={styles.sectionTitle}>Can You Do This Route in Fewer or More Days?</h2>
          <p className={styles.bodyText}>
            In 4 days, drop Day 5 and take the JR Special Rapid to Osaka on the evening of Day 4. With 7 days, add a
            second night in Nagano for Zenko-ji and Matsumoto (see the{" "}
            <Link href="/guides/attractions/nagano-2-day-itinerary">Nagano 2-day itinerary</Link>) or go to Shirakawa-go
            from Takayama instead (the <Link href="/guides/attractions/takayama-3-day-itinerary">Takayama 3-day
            itinerary</Link>). For ski days or other regions, the{" "}
            <Link href="/guides/attractions/japan-winter-itinerary">Japan winter itinerary</Link> and the{" "}
            <Link href="/guides/attractions/tohoku-winter-itinerary">Tohoku winter itinerary</Link> cover the rest of the
            snow country.
          </p>
        </section>

        <BookingEsimCard lead="The snow monkey bus seats, the Shirakawa-go bus booking and any snow delay at Tsuruga all live on your phone — get mobile data before the shinkansen leaves Tokyo." />

        <KlookTourPicks
          heading="Snow Monkey and Shirakawa-go Tours"
          intro="Guided days from Nagano and Kanazawa for the two days that depend most on bus timing. Klook prices and running dates change by date, so open a listing for your day."
          tours={[snowMonkeysZenkojiSakeNaganoTour, jigokudaniZenkojiSukiyakiTour, shirakawagoGokayamaKanazawaBusTour, shirakawagoTakayamaKanazawaDayTour]}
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
            <h2 className={styles.ctaBannerTitle}>Five winter days: snow monkeys, Kanazawa and Shirakawa-go</h2>
            <p className={styles.ctaBannerDesc}>
              Book the two Kanazawa nights and the Shirakawa-go bus seats first — they are the part of the route that sells
              out — then the shinkansen seats.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={kanazawaHotels.url} {...btn} className={styles.ctaBannerBtn}>
                Kanazawa hotels →
              </KlookLink>
              <KlookLink href={shirakawagoGokayamaKanazawaBusTour.url} {...btn} className={styles.ctaBannerBtn}>
                Shirakawa-go tour →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
