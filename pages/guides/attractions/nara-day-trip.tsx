import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  kyotoNaraArashiyamaTour,
  arashiyamaNaraTodaijiTour,
  naraDayTourUrl,
  osakaAmazingPass,
  kyotoUjiNaraDayTour,
  kintetsuRailPass,
  jrKansaiAreaPass3276,
  klookEsim,
} from "../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../components/GygCompare";
import { gygNara, gygNaraFromOsaka } from "../../../lib/gyg-links";
import { checkedLabel, PRICES } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

// CTA link — Klook affiliate redirect (tracking link, listing confirmed live 19 Oct 2026).
const NARA_TOUR_URL = naraDayTourUrl;

// Todai-ji admissions and hours read off todaiji.or.jp on 19 Oct 2026 — the same figures our
// Kyoto-and-Nara tour guide uses. No tour price is quoted: Klook answers automated reads of
// its product pages with HTTP 403.
//
// The Daibutsuden adult and child admissions and the check date are owned by
// lib/attraction-prices.ts, shared with the ticket price table.
const P = PRICES.todaiji;
const CHECKED = checkedLabel(P.checked);

// Positioning (10 Nov 2026): this page is the do-it-yourself guide — trains, times,
// walking order. The coach-tour comparison is /guides/attractions/kyoto-nara-day-tour-from-osaka;
// keep the two titles and openings apart so they do not compete for the same query.
// 16 Nov 2026 (C01): the title leads with the query the page already ranks first for
// ("nara day trip from kyoto or osaka"); H1 opens with the same words. Still the DIY page.
// 3 Dec 2026 (R04): title reworded to "Route, Times & Costs" (60 characters, no site suffix);
// added the half-day / full-day plan tables, the pass question and the Kofuku-ji and Kasuga
// Taisha admissions. Positioning unchanged: the guided-tour comparison stays on
// /guides/attractions/kyoto-nara-day-tour-from-osaka, which targets "kyoto and nara day tour".
const TITLE = "Nara Day Trip from Kyoto or Osaka: Route, Times & Costs 2026";
const H1_LINE = "Nara Day Trip from Kyoto or Osaka:";
const DESC =
  "Nara day trip from Kyoto or Osaka: 34 min by Kintetsu (¥680 from Namba) or 41 min by JR from Kyoto (¥720). Half-day and full-day plans; Todai-ji ¥800.";

// 24 Dec 2026 (R06): "osaka to nara day trip" (25th) and "osaka to nara" (17th) are the target.
// Title, H1 and meta are NOT changed — git log counts four title changes on this page
// (28 Oct, 10 Nov, 16 Nov, 3 Dec), over the two-change limit. The body now answers Osaka
// first: the lead, an Osaka → Nara table (Kintetsu vs JR), a timed Osaka full day with winter
// closing times, and question H2s. Kyoto stays in the H1, the lead and its own section.
// Split with the tour pages: kyoto-nara-day-tour-from-osaka and nara-deer-park-tour own
// "tour"; this page owns going on your own (trains, times, walking order).

// The five questions carried into FAQPage; the visible list keeps them all.
const FAQ_SCHEMA_QS = new Set([
  "How do you get from Osaka to Nara for a day trip?",
  "Is Kintetsu or JR better from Osaka to Nara?",
  "Is it better to go to Nara from Osaka or Kyoto?",
  "Is a half day enough for Nara?",
  "Do you need a pass for a Nara day trip?",
]);

// Sourcing, re-read on 3 December 2026 (task jtk-20261203-R04), by node fetch:
//   - Kintetsu: kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf (fare table in force
//     from 14 Mar 2026, by pdfjs) — 31–35 km ¥680 (Osaka-Namba–Kintetsu-Nara), 36–40 km
//     ¥760 (Kyoto–Kintetsu-Nara); the ¥520 limited express charge is the Nov 27 reading of
//     kintetsu.co.jp/senden/aoniyoshi/ (see kintetsu-rail-pass). KINTETSU RAIL PASS 1day
//     ¥1,900 off kintetsu.co.jp/foreign/english/ticket/.
//   - JR West: "きっぷのルール" Dec 2026 issue, p.41 (jr-odekake.net/ticket/guide/ebook/
//     pages/pageindices/index41.html) — fixed fares Kyoto–Nara ¥720, JR Namba–Nara ¥580,
//     Tennoji–Nara ¥510; same as 別紙4 of the 2024-05-15 Keihanshin fare press PDF. Osaka
//     Station–Nara is not a fixed fare in either, so no figure is printed for that row.
//     WEST QR Kansai Area Pass 1-day ¥2,700 off westjr.co.jp/global/en/ticket/westqr/kansaiarea/.
//   - Todai-ji: todaiji.or.jp/information/haikan/ — Daibutsuden ¥800 / elementary ¥400,
//     museum set ¥1,200 / ¥600; hall 7:30–17:30 Apr–Oct, 8:00–17:00 Nov–Mar; museum
//     9:30–17:30 (last 17:00) / 9:30–17:00 (last 16:30). information/access/: 20 min on
//     foot from Kintetsu-Nara.
//   - Kofuku-ji: kohfukuji.com/info/info-guide/ — National Treasure Museum ¥900 adult and
//     university, ¥800 high/junior high, ¥500 elementary; 9:00–17:00, last entry 16:45, open
//     daily; three-site ticket (Chukondo, Tokondo, museum) ¥1,600, sold 9:00–16:00.
//     (The site's certificate chain is incomplete; read with verification off.)
//   - Kasuga Taisha: kasugataisha.or.jp/en/about_en/basic/ — Special Worship of Main
//     Sanctuary ¥700 adult, 9:00–16:00 (morning closures on listed dates); outer grounds
//     6:30–17:30 Mar–Oct, 7:00–17:00 Nov–Feb.
// Journey times: Nara Prefecture's official travel guide (visitnara.jp), read 26 Oct 2026 —
// its getting-around page no longer lists the Kyoto/Osaka legs, so those keep their date.
//
// Re-read on 24 December 2026 (task jtk-20261224-R06), by node fetch:
//   - Kintetsu route search (eki.kintetsu.co.jp/english/N2), weekday 24 Dec: Osaka-Namba 08:43
//     → Kintetsu-Nara 09:21 and 09:01 → 09:38 Rapid Express (37–38 min, ¥680, no transfer);
//     returns 12:16 → 12:56, 12:36 → 13:16, 15:34 → 16:16, 16:31 → 17:09 Rapid Express and
//     17:05 → 17:46 Express (41 min). AONIYOSHI 09:10 → 09:45 is ¥680 + ¥730.
//   - Kintetsu recommended_spots page: Nara Park approx. 5 min on foot from Kintetsu-Nara,
//     Todai-ji approx. 20 min, Kasuga Taisha approx. 25 min; the area "about 40 minutes by train
//     from Osaka-Namba". Todai-ji's access page: Osaka-Namba–Nara about 40 min; from JR Nara or
//     Kintetsu-Nara, loop bus to 東大寺大仏殿・春日大社前 then 5 min on foot.
//   - JR West timetable (timetable.jr-odekake.net, train 3346K Q大和路快速, 24 Dec, runs daily):
//     Osaka 10:43 → Tennoji 11:00 → Nara 11:33, i.e. 50 min from Osaka, 33 from Tennoji.
//   - JR West きっぷのルール Dec 2026 p.14 (Mahoroba table): Osaka–Nara fare ¥840, Tennoji–Nara
//     ¥510 (p.41 fixed fare, same figure).
//   - Todai-ji haikan (hall 8:00–17:00 Nov–Mar, ¥800; museum last entry 16:30 Nov–Mar; set
//     ¥1,200), Kofuku-ji info-guide (museum ¥900, 9:00–17:00, last entry 16:45), Kasuga Taisha
//     basic (grounds 7:00–17:00 Nov–Feb; Special Worship 9:00–16:00, closed 20 Dec – 7 Jan
//     and mornings of the 1st, 11th and 21st) — all unchanged from 3 Dec apart from the
//     Kasuga winter closure, now shown.
const TIMES_CHECKED = checkedLabel("2026-10-26");
const FARES_CHECKED = checkedLabel("2026-12-03");
const R04_CHECKED = checkedLabel("2026-12-24");
const LAST_CHECKED = "2026-12-03";
const OSAKA_CHECKED = checkedLabel("2026-12-24");
const OSAKA_LAST_CHECKED = "2026-12-24";
const KINTETSU_SEARCH_URL = "https://eki.kintetsu.co.jp/english/N1";
const KINTETSU_SPOTS_URL = "https://www.kintetsu.co.jp/foreign/english/recommended_spots/index.html";
const JR_TIMETABLE_URL = "https://timetable.jr-odekake.net/line-timetable/2298";
const JR_OSAKA_FARE_URL = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index14.html";
const TODAIJI_ACCESS_URL = "https://www.todaiji.or.jp/information/access/";
const KINTETSU_FARES_URL = "https://www.kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf";
const JR_FARES_URL = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index41.html";
const TODAIJI_URL = "https://www.todaiji.or.jp/information/haikan/";
const KOFUKUJI_URL = "https://www.kohfukuji.com/info/info-guide/";
const KASUGA_URL = "https://www.kasugataisha.or.jp/en/about_en/basic/";
const KINTETSU_PASS_URL = "https://www.kintetsu.co.jp/foreign/english/ticket/";
const KANSAI_PASS_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";

// Osaka → Nara (R06, 24 Dec 2026). First row is the verdict.
const osakaRows = [
  { route: "Best pick: Osaka-Namba → Kintetsu-Nara", train: "Kintetsu Rapid Express (no reservation, no transfer)", time: "37–38 min", fare: "¥680", walk: "Nara Park about 5 min; Todai-ji about 20 min" },
  { route: "Osaka-Namba → Kintetsu-Nara", train: "Kintetsu Express", time: "About 41 min", fare: "¥680", walk: "Same station" },
  { route: "Osaka Station (Umeda) → JR Nara", train: "JR Yamatoji Rapid (round the Loop Line, then via Tennoji)", time: "About 50 min", fare: "¥840 (JR Pass and Kansai Area Pass valid)", walk: "Loop bus to Todaiji Daibutsuden/Kasugataisha-mae, then 5 min" },
  { route: "Tennoji → JR Nara", train: "JR Yamatoji Rapid", time: "About 33 min", fare: "¥510 (JR Pass and Kansai Area Pass valid)", walk: "Same as above" },
];

const trainRows = [
  { from: "Best pick: Kyoto", train: "JR Nara Line Rapid", to: "JR Nara", time: "Approx. 41 min", fare: "¥720 (JR Pass and Kansai Area Pass valid)" },
  { from: "Kyoto", train: "Kintetsu Limited Express", to: "Kintetsu-Nara, closest to the park", time: "Approx. 34 min", fare: "¥760 + ¥520 limited express ticket" },
];

// Model days. "Time there" is a suggested pace, not an official figure; prices are adult.
// Train times are the weekday Kintetsu timetable read 24 Dec 2026.
const osakaFullDayRows = [
  { time: "Total", stop: "Osaka-Namba → Kofuku-ji → Nara Park → Todai-ji → Kasuga Taisha → Namba", stay: "About 8 hours", cost: "¥4,160 (trains ¥1,360 + admissions ¥2,800)" },
  { time: "9:01", stop: "Kintetsu Rapid Express, Osaka-Namba → Kintetsu-Nara (arr. 9:38)", stay: "37 min", cost: "¥680" },
  { time: "9:45", stop: "Kofuku-ji National Treasure Museum (9:00–17:00, last entry 16:45)", stay: "45 min", cost: "¥900" },
  { time: "10:40", stop: "Nara Park and the deer, on the way east", stay: "30 min", cost: "Free" },
  { time: "11:15", stop: "Todai-ji Great Buddha Hall + Todaiji Museum (hall 8:00–17:00 Nov–Mar; museum last entry 16:30)", stay: "1 hr 30 min", cost: "¥1,200 set ticket" },
  { time: "12:45", stop: "Lunch near Todai-ji or Higashimuki", stay: "1 hr", cost: "Lunch extra" },
  { time: "14:00", stop: "Kasuga Taisha (grounds 7:00–17:00 Nov–Feb; Special Worship 9:00–16:00, none 20 Dec – 7 Jan)", stay: "1 hr", cost: "¥700 (grounds free)" },
  { time: "15:30", stop: "Walk back to Kintetsu-Nara (about 25 min from Kasuga Taisha)", stay: "Browse until the train", cost: "Free" },
  { time: "16:31", stop: "Kintetsu Rapid Express, Kintetsu-Nara → Osaka-Namba (arr. 17:09)", stay: "38 min", cost: "¥680" },
];

const halfDayRows = [
  { time: "Total", stop: "Osaka-Namba → Kofuku-ji → Nara Park → Todai-ji → Namba", stay: "About 4 hours", cost: "¥3,060 (trains ¥1,360 + admissions ¥1,700)" },
  { time: "9:01", stop: "Kintetsu Rapid Express, Osaka-Namba → Kintetsu-Nara (arr. 9:38)", stay: "37 min", cost: "¥680" },
  { time: "9:45", stop: "Kofuku-ji National Treasure Museum (9:00–17:00, last entry 16:45)", stay: "45 min", cost: "¥900" },
  { time: "10:35", stop: "Nara Park and the deer", stay: "30 min", cost: "Free" },
  { time: "11:05", stop: "Todai-ji Great Buddha Hall (8:00–17:00 Nov–Mar, 7:30–17:30 Apr–Oct)", stay: "45 min", cost: "¥800" },
  { time: "12:36", stop: "Walk back to Kintetsu-Nara (about 20 min), Rapid Express to Namba (arr. 13:16)", stay: "40 min", cost: "¥680" },
];

const fullDayRows = [
  { time: "Total", stop: "Kyoto → Kofuku-ji → Todai-ji → Nara Park → Kasuga Taisha → Kyoto", stay: "About 8½ hours", cost: "¥4,240 (trains ¥1,440 + admissions ¥2,800)" },
  { time: "8:30", stop: "JR Nara Line Rapid, Kyoto → JR Nara", stay: "41 min", cost: "¥720" },
  { time: "9:30", stop: "Kofuku-ji National Treasure Museum", stay: "45 min", cost: "¥900" },
  { time: "10:30", stop: "Todai-ji Great Buddha Hall + Todaiji Museum (museum from 9:30)", stay: "1 hr 30 min", cost: "¥1,200 set ticket" },
  { time: "12:00", stop: "Lunch, then Nara Park and the deer", stay: "1 hr 45 min", cost: "Free (lunch extra)" },
  { time: "14:00", stop: "Kasuga Taisha, Special Worship of Main Sanctuary (9:00–16:00)", stay: "1 hr", cost: "¥700" },
  { time: "15:00", stop: "Walk back through Nara Park to JR Nara, 16:15 train to Kyoto", stay: "41 min on the train", cost: "¥720" },
];

const passRows = [
  { trip: "Verdict: Nara alone, from Osaka or Kyoto", singles: "¥1,360–¥1,440 return", pass: "¥1,900–¥2,700", result: "✗ No pass — buy singles or tap an IC card" },
  { trip: "Osaka-Namba ↔ Kintetsu-Nara", singles: "¥680 × 2 = ¥1,360", pass: "Kintetsu Rail Pass 1day ¥1,900", result: "✗ Singles ¥540 cheaper" },
  { trip: "Kyoto ↔ JR Nara", singles: "¥720 × 2 = ¥1,440", pass: "Kansai Area Pass 1-day ¥2,700", result: "✗ Singles ¥1,260 cheaper" },
  { trip: "Kyoto ↔ Kintetsu-Nara, Limited Express both ways", singles: "(¥760 + ¥520) × 2 = ¥2,560", pass: "Kintetsu Rail Pass 1day ¥1,900 + ¥1,040 limited express", result: "✗ Pass ¥380 dearer — the ¥520 charge is extra on the pass" },
  { trip: "Kansai Airport → Kyoto, then Kyoto ↔ Nara the same day", singles: "¥2,700 HARUKA One-way + ¥1,440 = ¥4,140", pass: "Kansai Area Pass 1-day ¥2,700", result: "✓ Pass saves ¥1,440" },
];

const compareRows = [
  {
    option: "DIY by train",
    cost: "Local and express fares only, and an IC card covers them",
    flexibility: "Total — go when and where you like",
    effort: "Low — one easy train, then walk",
  },
  {
    option: "Guided day tour",
    cost: "One booking, usually pairing Nara with half of Kyoto",
    flexibility: "Fixed route & timings",
    effort: "Very low — transport and guide sorted",
  },
];

const admissionRows = [
  { ticket: "Half-day total: Kofuku-ji museum + Todai-ji, adult", price: "¥1,700", hours: "Both open at 9:00 or earlier" },
  { ticket: "Todai-ji Daibutsuden (Great Buddha Hall), adult", price: P.adult, hours: "7:30–17:30 Apr–Oct; 8:00–17:00 Nov–Mar" },
  { ticket: `Todai-ji Daibutsuden, ${P.childAges}`, price: P.child, hours: "Same" },
  { ticket: "Daibutsuden + Todaiji Museum, adult / ages 6–12", price: "¥1,200 / ¥600", hours: "Museum 9:30–17:00 (last entry 16:30) Nov–Mar; to 17:30 Apr–Oct" },
  { ticket: "Kofuku-ji National Treasure Museum, adult", price: "¥900", hours: "9:00–17:00, last entry 16:45, daily" },
  { ticket: "Kofuku-ji museum, high/junior high school / elementary", price: "¥800 / ¥500", hours: "Same" },
  { ticket: "Kofuku-ji three-site ticket (Chukondo, Tokondo, museum), adult", price: "¥1,600", hours: "Sold 9:00–16:00" },
  { ticket: "Kasuga Taisha, Special Worship of Main Sanctuary, adult", price: "¥700", hours: "9:00–16:00; closed 20 Dec – 7 Jan and until noon on some dates" },
  { ticket: "Kasuga Taisha grounds", price: "Free", hours: "7:00–17:00 Nov–Feb; 6:30–17:30 Mar–Oct" },
  { ticket: "Nara Park and the deer", price: "Free", hours: "Always open" },
];

const whoFor = [
  {
    title: "Do it yourself if…",
    desc: "You want the cheapest, simplest version. Nara is barely an hour from Kyoto or Osaka, the main sights cluster around one walkable park, and you can set your own pace — lingering with the deer or leaving early as you like.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
  {
    title: "Take a guided tour if…",
    desc: "You'd rather cover more in one day. Many Nara tours pair it with Kyoto highlights like Arashiyama, Fushimi Inari, or Uji, with transport and an English-speaking guide handling the logistics — efficient if your days are limited.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Go half-day if…",
    desc: "You're short on time. The deer park and Todai-ji can be seen in a focused half-day, leaving the afternoon for Kyoto or Osaka. A full day lets you add Kasuga Taisha and a slower wander through the old streets.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Pick your base — Kyoto or Osaka",
    desc: "Both are under an hour from Nara with no change of train. From Osaka-Namba, take the Kintetsu Rapid Express to Kintetsu-Nara (37–38 min); from Osaka Station, the JR Yamatoji Rapid to JR Nara (about 50 min), or about 33 min from Tennoji. From Kyoto, the Kintetsu Limited Express (approx. 34 min) or the JR Nara Line Rapid (approx. 41 min). Kintetsu-Nara is the closer of the two stations to the park: Nara Park is about 5 minutes on foot.",
  },
  {
    title: "Start at Kofuku-ji, the first temple out of Kintetsu-Nara",
    desc: "Kofuku-ji is the first temple on the walk east from Kintetsu-Nara. Its National Treasure Museum is ¥900 for an adult and opens 9:00–17:00 (last entry 16:45) every day; a three-site ticket adding the Chukondo and Tokondo halls is ¥1,600 and is sold until 16:00. Read off Kofuku-ji's site on 3 Dec 2026.",
  },
  {
    title: "Head straight for Nara Park and the deer",
    desc: "The park is free to walk through and full of free-roaming deer, many of which bow for the crackers (shika senbei) sold by licensed vendors. They are wild animals, so keep food out of sight until you are ready and watch bags and maps — they will nibble paper.",
  },
  {
    title: "See Todai-ji's Great Buddha — this is the part that costs money",
    desc: `Todai-ji's Daibutsuden, one of the world's largest wooden buildings, houses a monumental bronze Great Buddha, and it is the one ticket on a standard Nara day. Admission is ¥800 for an adult and ¥400 for ages 6 to 12; a combined ticket with the Todaiji Museum is ¥1,200 and ¥600. The hall closes at 17:30 from April to October and 17:00 from November to March. Read off Todai-ji's official site on ${CHECKED}.`,
  },
  {
    title: "Add Kasuga Taisha on a full day",
    desc: "Kasuga Taisha, the atmospheric shrine lined with stone and bronze lanterns, sits a wooded walk beyond Todai-ji. The outer grounds are free (7:00–17:00 from November to February); the Special Worship of the Main Sanctuary is ¥700 for an adult and runs 9:00–16:00, but not from 20 December to 7 January. It is the natural extra stop on a full day and an easy thing to drop if you are keeping the trip short.",
  },
];

const faqItems = [
  {
    q: "How do you get from Osaka to Nara for a day trip?",
    a: "Take the Kintetsu Rapid Express from Osaka-Namba to Kintetsu-Nara: 37–38 minutes for ¥680, no reservation and no change, and Nara Park is about 5 minutes on foot from the station. From Osaka Station (Umeda), the JR Yamatoji Rapid reaches JR Nara in about 50 minutes for ¥840, or about 33 minutes for ¥510 from Tennoji; from JR Nara, a loop bus to Todaiji Daibutsuden/Kasugataisha-mae saves the walk. Timetables and fares read on Kintetsu's and JR West's official sites on 24 Dec 2026.",
  },
  {
    q: "Is Kintetsu or JR better from Osaka to Nara?",
    a: "Kintetsu, unless you hold a JR Pass or Kansai Area Pass. Kintetsu from Osaka-Namba is ¥680 and 37–38 minutes and stops about 5 minutes from Nara Park; JR from Osaka Station is ¥840 and about 50 minutes and stops at JR Nara, further from the park. The passes cover only the JR train, and JR is also the simpler start if you are staying around Umeda. Read 24 Dec 2026.",
  },
  {
    q: "Is it better to go to Nara from Osaka or Kyoto?",
    a: "Go from wherever you are staying: the two are within ¥40 and a few minutes of each other. From Osaka, Kintetsu from Osaka-Namba is ¥680 and 37–38 minutes to Kintetsu-Nara, the station nearest the park. From Kyoto, the JR Nara Line Rapid is ¥720 and approx. 41 minutes, and it stops at Inari, so Fushimi Inari fits on the way; the Kintetsu Limited Express from Kyoto is approx. 34 minutes but costs ¥1,280 with its ¥520 limited express ticket. Osaka fares and times read 24 Dec 2026; Kyoto fares 3 Dec 2026.",
  },
  {
    q: "How do I get to Nara from Kyoto?",
    a: "By a direct train, with nothing to reserve. The JR Nara Line Rapid takes approx. 41 minutes for ¥720 to JR Nara, and the Kintetsu Limited Express approx. 34 minutes to Kintetsu-Nara (¥760 fare plus a ¥520 limited express ticket). Kintetsu-Nara is the closer station to Nara Park; the JR trains are the ones a JR Pass or Kansai Area Pass covers. Times from Nara Prefecture's official travel guide, read 26 Oct 2026; fares from Kintetsu's and JR West's fare tables, read 3 Dec 2026.",
  },
  {
    q: "Is a half day enough for Nara?",
    a: "Yes, for the three big sights near Kintetsu-Nara: Kofuku-ji's National Treasure Museum (¥900, from 9:00), the deer of Nara Park (free) and Todai-ji's Great Buddha Hall (¥800). The 9:01 Rapid Express from Osaka-Namba arrives at 9:38, and the 12:36 back is in Namba at 13:16, for ¥3,060 in trains and admissions. A full day adds the Todaiji Museum and Kasuga Taisha's inner sanctuary (¥700, 9:00–16:00, closed 20 Dec – 7 Jan). Weekday timetable and admissions read on 24 Dec 2026.",
  },
  {
    q: "Do you need a pass for a Nara day trip?",
    a: "Not for Nara alone. A Namba–Nara return by Kintetsu is ¥1,360, against ¥1,900 for the Kintetsu Rail Pass 1day, and a Kyoto–Nara return by JR is ¥1,440, against ¥2,700 for the Kansai Area Pass 1-day. The Kansai Area Pass pays only when the same day also includes a long JR ride, such as arriving at Kansai Airport and taking the HARUKA to Kyoto (¥2,700 one-way). Pass prices read off Kintetsu's and JR West's sites on 3 Dec 2026.",
  },
  {
    q: "Is Nara worth a day trip?",
    a: "For most visitors, yes. In a compact, walkable area you get the free-roaming deer of Nara Park, the Great Buddha at Todai-ji, and the lantern-lined Kasuga Taisha shrine. It's easy to reach from Kyoto or Osaka, works as a half-day or full day, and offers a calmer counterpoint to the bigger cities.",
  },
  {
    q: "Should I do Nara by train or on a guided tour?",
    a: "Going by train is the cheapest and simplest option — Nara is close, the sights cluster around one park, and you control your own pace. A guided tour costs more but often bundles Nara with Kyoto highlights such as Arashiyama, Fushimi Inari, or Uji, with transport and a guide sorted. Choose DIY for budget and flexibility, a tour for convenience and coverage.",
  },
  {
    q: "Are the Nara deer safe, and can I feed them?",
    a: "The deer are wild animals that roam freely, and you can feed them special crackers (shika senbei) sold by licensed vendors around the park. Many will bow for food. Keep crackers hidden until you're ready, feed one at a time, and watch loose paper, maps, and bags — they're known to nibble. Supervise young children, as the deer can get pushy at feeding time.",
  },
  {
    q: "How much does a Nara day trip cost?",
    a: `About ¥3,000 for a half-day from Osaka: the Kintetsu Rapid Express from Osaka-Namba is ¥680 each way, Kofuku-ji's National Treasure Museum ¥900 and Todai-ji's Great Buddha Hall ¥800, so ¥3,060 in all. From Kyoto the JR Nara Line is ¥720 each way, or ¥760 plus a ¥520 limited express ticket on the Kintetsu. A full day adds the Todaiji Museum (the set ticket is ¥1,200 instead of ¥800) and Kasuga Taisha's Special Worship of the Main Sanctuary (¥700). Children aged 6 to 12 pay ¥400 at the Great Buddha Hall and elementary pupils ¥500 at Kofuku-ji's museum. Nara Park and the deer are free. A full day from Osaka with all of these comes to ¥4,160. Fares and admissions read off the operators' and temples' sites on 3 and 24 Dec 2026 and subject to change.`,
  },
  {
    q: "What are Todai-ji's opening hours?",
    a: `The Great Buddha Hall is open 7:30–17:30 from April to October and 8:00–17:00 from November to March. The Todaiji Museum runs 9:30–17:30 with last admission at 17:00 in the April–October period, and 9:30–17:00 with last admission at 16:30 from November to March. This matters on short winter days, and especially on a guided tour whose timings you do not control — a late-running itinerary can reach the hall after the doors have shut. Checked ${CHECKED}.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/nara-day-trip") } });

export default function NaraDayTripPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/nara-day-trip" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/nara-day-trip" />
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
              mainEntity: faqItems.filter((item) => FAQ_SCHEMA_QS.has(item.q)).map((item) => ({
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
              route: "/guides/attractions/nara-day-trip",
              headline: TITLE,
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
                { "@type": "ListItem", position: 4, name: "Nara Day Trip", item: "https://www.japan-travel-kit.com/guides/attractions/nara-day-trip" },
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
          <span className={styles.breadCurrent}>Nara Day Trip</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />Route, Times and Costs (2026)
          </h1>
          <p className={styles.heroSubtitle}>
            How to do Nara on your own from Osaka or Kyoto: which train to take, how long the ride is, and a
            half-day and full-day plan with the hours and admissions of Todai-ji, Kofuku-ji and Kasuga Taisha.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Trains and Times", "Half or Full Day"].map((t) => (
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

        {/* Lead paragraph: the whole answer, in the body rather than the hero (16 Nov 2026, C01; 3 Dec 2026, R04;
            24 Dec 2026, R06 — Osaka first). */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            An <strong>Osaka to Nara day trip</strong> is one direct train: the Kintetsu Rapid Express from
            Osaka-Namba reaches Kintetsu-Nara in <strong>37–38 minutes for ¥680</strong>, and the JR Yamatoji Rapid
            from Osaka Station reaches JR Nara in <strong>about 50 minutes for ¥840</strong> (33 minutes and ¥510
            from Tennoji). Nara Park is about 5 minutes on foot from Kintetsu-Nara, so a half-day (Kofuku-ji, the
            deer, Todai-ji&apos;s Great Buddha) fits between the 9:01 from Namba and being back in Namba at 13:16, for
            ¥3,060 in trains and admissions; a full day adding Kasuga Taisha is ¥4,160, back at 17:09. Going from Osaka or Kyoto makes little
            difference: the JR Nara Line Rapid from Kyoto is about 41 minutes for ¥720, so start from wherever you
            are staying. Osaka timetables and fares from Kintetsu and JR West ({OSAKA_CHECKED}); Kyoto times from Nara
            Prefecture&apos;s travel guide ({TIMES_CHECKED}) and fares ({FARES_CHECKED}).
          </p>
          <p className={styles.bodyText}>
            Would rather have a guide at Todai-ji and Kasuga Taisha? Our{" "}
            <Link href="/guides/attractions/nara-deer-park-tour">Nara deer park tour</Link> comparison sets the
            English-guided afternoon coach from Kyoto or Osaka against the half-day bus that starts at JR Nara.
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>From Osaka (Kintetsu / JR)</p>
                <p className={styles.verdictStatValue}>37 min ¥680 / 50 min ¥840</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Main draws</p>
                <p className={styles.verdictStatValue}>Deer, Todai-ji, Kasuga Taisha</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Todai-ji hall</p>
                <p className={styles.verdictStatValue}>¥800 adult</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Nara Park</p>
                <p className={styles.verdictStatValue}>Free</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> Nara is the cheapest good day out in Kansai. It is under an hour by
              train from either Kyoto or Osaka, the park and the deer cost nothing, and the Great Buddha Hall
              at Todai-ji is ¥800 for an adult. A half-day covers Kofuku-ji, the park and Todai-ji; a full
              day adds Kasuga Taisha and a slower wander. Take
              a guided tour only if you want half of Kyoto bolted onto the same day, and check whether the
              ¥800 is in the price, because some itineraries stop at the park.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Browse Nara Day Tours →
              </KlookLink>
              <GygCompareButton slug="nara-day-trip" listing={gygNara} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>Why Nara Makes Such an Easy Day Trip</h2>
          <p className={styles.bodyText}>
            Nara was Japan&apos;s capital long before Kyoto, and it has held onto a quiet, historic feel that
            makes it a refreshing break from the bigger cities. The reason it works so well as a day trip is
            simple geography: it sits roughly an hour by train from both Kyoto and Osaka, and its headline sights
            are clustered around a single large park you can cross on foot.
          </p>
          <p className={styles.bodyText}>
            That compactness means you don&apos;t have to choose between Nara and everything else — many visitors
            fold it into a Kansai itinerary as a half-day, or give it a full day to slow right down. Below are
            the trains from each city and how long they take, what it costs once you arrive, and the order to
            walk the sights in.
          </p>
        </section>

        {/* Osaka → Nara (R06, 24 Dec 2026) */}
        <section className={styles.comparisonSection} id="osaka-to-nara">
          <span className={styles.sectionLabel}>From Osaka</span>
          <h2 className={styles.sectionTitle}>How Do You Get from Osaka to Nara for a Day Trip?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Take the Kintetsu Rapid Express from Osaka-Namba: 37–38 minutes, ¥680, no reservation.</strong> If
            you are staying around Umeda or hold a JR Pass, the JR Yamatoji Rapid from Osaka Station is the other
            direct train, about 50 minutes for ¥840.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Train", "Time", "Adult fare", "To Nara Park / Todai-ji"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {osakaRows.map((row) => (
                    <tr key={`${row.route}-${row.train}`}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.train}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.walk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Kintetsu times and fares from Kintetsu&apos;s route search (weekday timetable, e.g. the 9:01 from
            Osaka-Namba arrives at 9:38); JR times from JR West&apos;s timetable (Osaka 10:43 → Tennoji 11:00 → Nara
            11:33 on a daily Yamatoji Rapid) and fares from JR West&apos;s fare guide; walking times from Kintetsu&apos;s
            and Todai-ji&apos;s sites. Weekend times differ slightly, and an ICOCA or other IC card pays either fare at
            the gate. The Kintetsu Limited Express (AONIYOSHI included) adds a seat charge and saves only a few
            minutes on this route.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {OSAKA_LAST_CHECKED} · {KINTETSU_SEARCH_URL} · {KINTETSU_SPOTS_URL} · {JR_TIMETABLE_URL} ·{" "}
            {JR_OSAKA_FARE_URL} · {TODAIJI_ACCESS_URL}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Rather not plan the trains? A guided day from Osaka covers the transport, and some add Kyoto the same
            day; the <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka">Kyoto and Nara day tour from
            Osaka</Link> comparison sets the itineraries side by side. A Kintetsu Rail Pass is only worth it if the
            same day goes further than Nara (worked out below).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NARA_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Nara day tours from Osaka on Klook →
            </KlookLink>
            <GygCompareButton slug="nara-day-trip" listing={gygNaraFromOsaka} />
            <KlookLink href={kintetsuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kintetsu Rail Pass on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Kintetsu vs JR (R06) */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Kintetsu or JR</span>
          <h2 className={styles.sectionTitle}>Is Kintetsu or JR Better from Osaka to Nara?</h2>
          <p className={styles.bodyText}>
            <strong>Kintetsu, unless a JR Pass or Kansai Area Pass is already in your pocket.</strong> From
            Osaka-Namba it is ¥160 cheaper and about 12 minutes quicker than JR from Osaka Station, and it stops
            at Kintetsu-Nara, about 5 minutes from the deer of Nara Park and about 20 from Todai-ji. JR stops at
            JR Nara, further west, and Todai-ji&apos;s own access page points JR arrivals to the city loop bus
            (Todaiji Daibutsuden/Kasugataisha-mae stop, then 5 minutes on foot). The JR
            Pass and the{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link> cover only the JR train;
            Kintetsu is a private railway that neither covers, which is why the{" "}
            <Link href="/guides/transport/kintetsu-rail-pass#jr-pass">Kintetsu Rail Pass</Link> guide sets the two
            routes side by side. JR is also the easier start from Umeda hotels, and from Tennoji it is only 33
            minutes for ¥510.
          </p>
        </section>

        {/* Kyoto → Nara */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>From Kyoto</span>
          <h2 className={styles.sectionTitle}>How Do You Get to Nara from Kyoto?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>The JR Nara Line Rapid: about 41 minutes for ¥720, and covered by the JR Pass.</strong> Both
            trains below run direct; only the Kintetsu Limited Express asks for an extra ticket, and it arrives at
            Kintetsu-Nara, the station closer to the park.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["From", "Train", "Arrives", "Time", "Adult fare"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {trainRows.map((row) => (
                    <tr key={`${row.from}-${row.train}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.train}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.to}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Journey times from Nara Prefecture&apos;s official travel guide, read {TIMES_CHECKED}; Kintetsu fares
            from Kintetsu&apos;s fare table and JR fares from JR West&apos;s fixed-fare list, read {FARES_CHECKED}.
            The Osaka routes are in the table above. Kintetsu is a private railway, so the{" "}
            <Link href="/guides/transport/jr-pass-guide">JR Pass</Link> does not cover it — whether the Kintetsu Rail Pass ever pays for a Nara-only trip is worked out in
            our <Link href="/guides/transport/kintetsu-rail-pass">Kintetsu Rail Pass</Link> guide. Choosing a
            base for this and the Kyoto day trips is covered in{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link>; Nara as Day 4 of a
            longer trip, after Arashiyama in the morning, is in the <Link href="/guides/attractions/kansai-5-day-itinerary">Kansai 5 day itinerary</Link>. For
            an older pilgrimage route further south, the{" "}
            <Link href="/guides/attractions/kumano-kodo-tour">Kumano Kodo tour</Link> guide covers the guided days
            from Osaka.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED} (fares; journey times 2026-10-26) · {KINTETSU_FARES_URL} · {JR_FARES_URL} ·
            https://www.visitnara.jp/
          </p>
          <Stay22Map place="kyotoStation" />
        </section>

        {/* Kyoto or Osaka (R04) */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Kyoto or Osaka</span>
          <h2 className={styles.sectionTitle}>Is It Better to Go to Nara from Osaka or Kyoto?</h2>
          <p className={styles.bodyText}>
            <strong>Go from whichever city you are sleeping in: the cost gap is ¥40 each way.</strong> From Osaka,
            the Kintetsu from Osaka-Namba (¥680, 37–38 minutes) is the easy answer, because it stops at
            Kintetsu-Nara on the edge of the park. From Kyoto, the JR Nara Line Rapid (¥720, about 41 minutes)
            is the one to take on a JR Pass or Kansai Area Pass, and it stops at Inari, so Fushimi Inari fits in
            on the way out; the Kintetsu Limited Express saves about 7 minutes but costs ¥1,280 with its
            limited express ticket. The JR Pass does not cover that Kintetsu train either; our{" "}
            <Link href="/guides/transport/kintetsu-rail-pass#jr-pass">Kintetsu Rail Pass</Link> guide sets the JR and
            Kintetsu routes to Nara and Ise side by side.
          </p>
          <p className={styles.bodyText}>
            If Nara is one of several Kansai days, the{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary">Kyoto 3 day itinerary</Link>,{" "}
            <Link href="/guides/attractions/osaka-3-day-itinerary">Osaka 3 day itinerary</Link> and{" "}
            <Link href="/guides/attractions/kansai-5-day-itinerary">Kansai 5 day itinerary</Link> each place it on
            a day of its own.
          </p>
        </section>

        {/* Half-day and full-day plans (R04) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Model days</span>
          <h2 className={styles.sectionTitle}>What Can You See in Nara in One Day from Osaka?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Kofuku-ji, the deer of Nara Park, Todai-ji&apos;s Great Buddha and Kasuga Taisha: 9:01 from
            Namba, back at 17:09, ¥4,160.</strong> The four sit in a line east of Kintetsu-Nara, so the day is one
            walk out and one walk back. In winter, plan around the closing times: Todai-ji&apos;s Great Buddha Hall
            shuts at 17:00 from November to March (the Todaiji Museum takes its last visitors at 16:30),
            Kofuku-ji&apos;s National Treasure Museum at 17:00 (last entry 16:45), and Kasuga Taisha&apos;s grounds at
            17:00 from November to February, with the inner sanctuary open only 9:00–16:00 and not at all from 20
            December to 7 January.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>Full day from Osaka-Namba</h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "Where", "Time there", "Adult cost"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {osakaFullDayRows.map((row) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>Is a half day enough for Nara?</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes for the three main sights: about 4 hours and ¥3,060 from Osaka-Namba, leaving Kasuga Taisha and
            the Todaiji Museum for a full day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "Where", "Time there", "Adult cost"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {halfDayRows.map((row) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>Full day from Kyoto</h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "Where", "Time there", "Adult cost"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fullDayRows.map((row) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            &quot;Time there&quot; is a suggested pace, not an official figure. Train times are Kintetsu&apos;s weekday
            timetable read {OSAKA_CHECKED} (the return options also include 12:16 → 12:56 and 15:34 → 16:16).
            Opening hours and admissions read off Todai-ji&apos;s, Kofuku-ji&apos;s and Kasuga Taisha&apos;s own sites on{" "}
            {R04_CHECKED}; the Great Buddha Hall opens at 7:30 from April to October and 8:00 from November to
            March. Kasuga Taisha&apos;s inner sanctuary is closed from 20 December to 7 January and until noon on set
            dates (the 1st, 11th and 21st of each month among them).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {OSAKA_LAST_CHECKED} · {KINTETSU_SEARCH_URL} · {TODAIJI_URL} · {KOFUKUJI_URL} · {KASUGA_URL}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoUjiNaraDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Guided Todai-ji, Kasuga &amp; Nara Park day on Klook →
            </KlookLink>
            <KlookLink href={NARA_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kyoto &amp; Nara day tour on Klook →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Japan eSIM for maps on the day →
            </KlookLink>
          </div>
        </section>

        {/* Pass question (R04) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Passes</span>
          <h2 className={styles.sectionTitle}>Do You Need a Pass for a Nara Day Trip?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>No, not for Nara alone: a return is ¥1,360 from Namba or ¥1,440 from Kyoto, below every pass.</strong>{" "}
            The Kintetsu Rail Pass 1day is ¥1,900 and the{" "}
            <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> 1-day ¥2,700 (the WEST QR
            version sold since the paper pass ended on 30 September 2026; it reaches JR Nara, not Kintetsu-Nara);
            the second pays only on a day that also includes a long JR ride, such as the HARUKA from Kansai Airport.
            Landing at Kansai Airport, the HARUKA to Kyoto (¥2,700) plus a Kyoto–Nara return (¥1,440) is ¥4,140 in
            singles against ¥2,700 on the 1-day{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link>.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Trip", "Single tickets", "Pass", "Result"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider}>{row.trip}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.singles}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Adult prices. Kintetsu Rail Pass off Kintetsu&apos;s site and WEST QR Kansai Area Pass off JR West&apos;s
            site, read {FARES_CHECKED}; the ¥520 Kintetsu limited express charge and the ¥2,700 HARUKA One-way
            Ticket are as read on 27 Nov 2026 for our{" "}
            <Link href="/guides/transport/kintetsu-rail-pass">Kintetsu Rail Pass</Link> and{" "}
            <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> guides, which work through
            the multi-day cases.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED} · {KINTETSU_PASS_URL} · {KANSAI_PASS_URL}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kintetsuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kintetsu Rail Pass on Klook →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kansai Area Pass on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Comparison table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Train vs tour</span>
          <h2 className={styles.sectionTitle}>Should You Go to Nara by Train or on a Guided Tour?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>By train, unless you want half of Kyoto in the same day.</strong> Nara on its own is one
            direct train and a walk; the coach tours earn their place by adding Fushimi Inari, Arashiyama or Uji.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Cost", "Flexibility", "Effort"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.option}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.flexibility}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.effort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Most guided options pair Nara with Kyoto highlights such as Arashiyama, Fushimi Inari or Uji — our{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kyoto and Nara day tour comparison
            </Link>{" "}
            puts four of those itineraries side by side. No tour prices are quoted here, because Klook
            prices change by date — open a listing for the figure on your date.
          </p>
        </section>

        {/* Admissions */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>What it costs</span>
          <h2 className={styles.sectionTitle}>What Do Todai-ji, Kofuku-ji and Kasuga Taisha Cost, and When Are They Open?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>¥800, ¥900 and ¥700 for an adult, and all three are open by 9:00.</strong> The deer park — the
            thing most people come for — costs nothing, so a half-day with Kofuku-ji&apos;s museum and the Great
            Buddha Hall is ¥1,700 in admissions.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Price", "Hours"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {admissionRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Read off Todai-ji&apos;s, Kofuku-ji&apos;s and Kasuga Taisha&apos;s official sites on {R04_CHECKED}. Todai-ji
            takes cash only, and groups pay less at all three. Subject to change — confirm before you go.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {OSAKA_LAST_CHECKED} · {TODAIJI_URL} · {KOFUKUJI_URL} · {KASUGA_URL}
          </p>
        </section>

        {/* Who is it for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Which suits you</span>
          <h2 className={styles.sectionTitle}>How Should You Do Nara?</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Route / steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>What Order Should You See Nara In?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            West to east from the station: Kofuku-ji, then the deer lawns, then Todai-ji, with Kasuga Taisha last
            on a full day.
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
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Further along the Kintetsu line, the <Link href="/guides/attractions/iga-ninja-museum-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Iga Ninja Museum</Link> is ¥1,000 for adults; change at Iga-Kambe for the Iga Railway.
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

        <KlookTourPicks
          heading="Nara With Kyoto, in One Day"
          intro="The guided itineraries that fold Nara Park and Todai-ji into a Kyoto day out of Osaka, plus the Osaka pass if you are basing yourself there. Open a listing for the current price on your date."
          tours={[
            {
              title: "Kyoto & Nara day trip: Kiyomizu-dera, Fushimi Inari & Nara Park",
              desc: "The temple-and-shrine version of the day, departing from either Osaka or Kyoto",
              url: NARA_TOUR_URL,
            },
            kyotoNaraArashiyamaTour,
            arashiyamaNaraTodaijiTour,
            osakaAmazingPass,
          ]}
        />

        {/* Tours only. The train advice above — which is what this page actually
            recommends — has no affiliate link on either platform and gains none here. */}
        <GygCompare
          slug="nara-day-trip"
          heading="Nara Tours on GetYourGuide"
          intro="Going by train stays the cheap, easy answer and needs no booking at all. But if you want a guide at Todai-ji, or Nara folded into a Kyoto day, GetYourGuide carries its own guided walks and day trips — including half-day versions, which Nara suits better than a full one."
          listings={[gygNara, gygNaraFromOsaka]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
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
            {/* Added 4 Nov 2026: the rail pass guide for this route. */}
            <Link href="/guides/transport/kintetsu-rail-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kintetsu Rail Pass 2026: 1, 2, 5-Day Prices & Is It Worth It</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-matcha-experiences" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10h13v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
                  <path d="M17 11h2a2 2 0 0 1 0 4h-2" />
                  <path d="M6 6c0-1 1-1.5 1-2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Matcha Experiences in Japan (2026): Uji, Kyoto and Tokyo Tea Houses Compared</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-attractions-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h16M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2M4 7v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7" />
                  <path d="M9 11h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Amazing Pass 2026: Price, Free Attractions &amp; Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18l6-13 5 8 3-4 4 9z" />
                  <line x1="2" y1="21" x2="22" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto and Nara Day Tour From Osaka (2026): Which Itinerary to Book</p>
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
            <Link href="/guides/transport/osaka-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Getting Around Osaka (2026): Metro, IC Cards &amp; Passes</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/haruka-vs-nankai-rapit" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Haruka vs Nankai Rapi:t (2026): Kansai Airport to Osaka &amp; Kyoto</p>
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
            <h2 className={styles.ctaBannerTitle}>Plan your Nara day</h2>
            <p className={styles.ctaBannerDesc}>
              Going independently by train is cheap and easy. If you&apos;d rather pack more into one day, a
              guided tour can pair Nara with Kyoto highlights and sort the transport for you.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Browse Nara Day Tours →
              </KlookLink>
              <GygCompareButton slug="nara-day-trip" listing={gygNara} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
