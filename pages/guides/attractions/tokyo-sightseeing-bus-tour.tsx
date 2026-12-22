import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  hatoBusAfternoonTour,
  hatoBusMorningTour,
  klookEsim,
  skyhopBusDayTicket,
  skyhopHopOnHopOffBus,
  tokyoBusTourTripPrep,
  tokyoOpenTopBusSightseeing,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
} from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { GygCompareButton } from "../../../components/GygCompare";
import { hreflangLinks } from "../../../components/Hreflang";
import type { GygListing } from "../../../lib/gyg-links";

/**
 * ---------------------------------------------------------------------------
 * /guides/attractions/tokyo-sightseeing-bus-tour — written 15 Nov 2026
 * (task-jtk-20261115-02)
 *
 * Next to its neighbours:
 *  - things-to-do-tokyo answers "what to see"; tokyo-2-day-itinerary answers "in what order";
 *  - tokyo-subway-ticket answers "how to get around on your own";
 *  - tokyo-illumination-tours covers the evening light drives (Hato Bus's night open-top
 *    runs are linked there, not ranked here);
 *  - this page answers "which bus to see Tokyo from": the hop-on hop-off (SKY HOP BUS)
 *    against Hato Bus's guided tours.
 *
 * Rank pass 2, 5 Dec 2026 (task-jtk-20261205-R06). The 27 Nov pass slid from 13.8 to 17.9,
 * so this one leads with "Tokyo hop-on hop-off bus" / SKY HOP BUS the way the top results do,
 * adds a route table and a Hato Bus price band, and uses question H2s for the four
 * questions the results answer (price, Hato Bus vs SKY HOP BUS, winter, start point).
 *
 * Sourcing, read on 5 December 2026:
 *
 *   - skyhopbus.com (home, /courses?bus_line=1–3, /faq, /bus_introduction), node fetch:
 *     1 Day Ticket ¥4,800 / children ¥2,400, valid on the boarding day only (not 24 h);
 *     2 Day Ticket ¥7,000 / ¥3,500, two consecutive days (not 48 h). Three routes, 19 stops:
 *     Blue B1–B6 (Marunouchi Mitsubishi Building, Tokyo Tower, Tokyo Prince Hotel/Zojo-ji,
 *     Fuji Television, Tokyo Teleport Station, Tsukiji/Ginza); Red R1–R10 (Marunouchi,
 *     Kodenmacho, Ryogoku/Edo-Tokyo Museum, Tokyo Skytree Station, Asakusa Hanakawado,
 *     Asakusa Tawaramachi, Ueno Station, Ueno Matsuzakaya, Akihabara (Suehirocho),
 *     Shin-Nihonbashi Station); Green (Marunouchi, Shibuya City Hall, Shinjuku-gyoemmae
 *     Station, Shinjuku Station South Exit, Shinjuku Mitsui Building, Tokyo Tower G6).
 *     FAQ: tickets at the Marunouchi counter or on board, online advised; under-6s free on a
 *     lap; audio guide in 7 languages; no toilets, 5–45 min at each stop; possible snow
 *     January–March; some buses have a roof and heating. /bus_introduction: Full-Open (most
 *     buses), Half-Open (covered, heated front seats), Cabriolet (hood), Crystal (glass roof,
 *     air-conditioned); the bus type cannot be chosen. The route timetable widget carries
 *     no times in the page source, so loop times come from Klook (below).
 *   - hatobus.co.jp course search ("英語ツアー") and course pages AE301 / AE302 / AE305 /
 *     AE308, node fetch (hatobus.com, the English site, refuses automated connections):
 *     AE301 TOKYO MORNING ¥6,300 (child ¥4,300), Shinjuku 08:20 / Tokyo 09:00 → Tokyo about
 *     13:00; AE302 TOKYO AFTERNOON ¥6,300, Tokyo 14:00 → about 18:00; both Imperial Palace
 *     Plaza, Tokyo Tower Main Deck, Senso-ji and Nakamise, no meal, no runs on Tuesdays and
 *     Fridays 1–29 Dec 2026, same price in the January 2027 edition. AE308 PANORAMIC TOKYO
 *     ¥13,000 (child ¥7,500), 08:20 → about 18:00 with lunch, Meiji Jingu, Imperial Palace
 *     Plaza, Odaiba, Asakusa, Skytree Tembo Deck, to 28 Dec 2026 with listed days off.
 *     AE305 DYNAMIC TOKYO ¥15,000 (child ¥11,000), 08:00/08:40 → about 17:20 with lunch and a
 *     Tokyo Bay cruise, Mon/Wed/Fri to 16 Dec 2026, back from March 2027. Walk-ins only if
 *     seats are left. /feature/opentopbus: A1301 TOKYO Panorama Drive open-top, about 1 hour,
 *     no getting off, ¥2,200–¥2,400, every 30 min 9:00–16:30 from Tokyo Station, to 14 Mar 2027.
 *   - Klook 87165 (Skyhop Bus) itinerary via the www.klook.com search index, 5 Dec 2026:
 *     Red about 1 h 30 min, Blue about 1 h, Green about 1 h 40 min per loop.
 *   - tokyometro.jp, read 8 Nov 2026: Tokyo Subway Ticket ¥1,000 / ¥1,500 / ¥2,000.
 *
 * Rank pass 3, 14 Dec 2026 (task-jtk-20261214-R06). Title and meta unchanged (5 past
 * changes). Adds what the top results have and the page lacked, from the operators only:
 *
 *   - SKY HOP BUS digital brochure "2026, Jun 1 ～" (skyhopbus.com/other_services/p/
 *     digital%20brochure, timetable image tinymce_assets/180/cdb5dcb3….png, read 14 Dec):
 *     Red 12 departures from R1 Marunouchi 09:15 10:20 10:50 11:30 11:55 12:35 13:10 13:35
 *     14:15 14:50 15:50 16:30, every loop 1 h 30 min (back 10:45 … 18:00), last at R5 Asakusa
 *     Hanakawado 17:08. Blue 8 departures 09:15 09:50 11:20 12:20 13:50 15:20 16:55 18:10,
 *     loop 1 h 16–1 h 22 (back 10:31 … 19:26), runs 01 and 08 skip B4 Fuji Television, last at
 *     B2 Tokyo Tower 18:30. Green 7 departures 09:15 09:45 11:55 13:40 14:55 15:55 16:45, loop
 *     1 h 30 min (runs 01, 02, 07 skip G6 Tokyo Tower; 07 is 1 h 48) to 1 h 58 via Tokyo Tower
 *     (back 10:46 … 18:33), last at G3 Shinjuku South Exit 17:22. Brochure: same-day ticket
 *     ¥4,800 / child ¥2,400, 2-day ¥7,000 / ¥3,500; transfers at Marunouchi; may stop for heavy
 *     rain, strong wind or JMA warnings; a roofed regular bus may run in rain. The site lists no
 *     winter timetable or winter days off (news: only detour notices, e.g. 17/18/29/30 Jan 2026).
 *     The loop times replace the Klook figures used on 5 Dec.
 *   - Hato Bus, re-read 14 Dec: AE301 / AE302 ¥6,300 to 30 Dec 2026 (no runs Tue and Fri,
 *     1–29 Dec); the 2027 editions (/course/2027/winter-early-spring/) run 3 Jan–30 Apr at the
 *     same price with days off 4, 7, 11, 14, 19, 22, 26, 28, 31 Jan and Mon/Thu 1–25 Feb.
 *     AE308 ¥13,000 to 28 Dec, then 5 Jan–30 Apr 2027 (off 12 and 31 Jan, 7 Mar). AE305
 *     ¥15,000, next edition from 2 March. A1301 open-top ¥2,200–¥2,400, departures 09:00–16:30
 *     (no 13:00), to 14 Mar 2027.
 *   - GetYourGuide: the Tokyo hop-on hop-off category (tc9) is a live search-indexed page
 *     (14 Dec); no GetYourGuide price is printed.
 *
 * Klook facts (617, 87165, 5672, 89277, Hato Bus 102622 / 101129) are as the listings
 * describe them. No Klook price appears, and nothing here is first-hand.
 * ---------------------------------------------------------------------------
 */

const CHECKED_ISO = "2026-12-14";
const CHECKED = checkedLabel(CHECKED_ISO);
const HATO_EN_URL = "https://www.hatobus.com/v01/en/course";
const HATO_AE301_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE301";
const HATO_AE302_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE302";
const HATO_AE305_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE305";
const HATO_AE308_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE308";
const HATO_AE301_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE301";
const HATO_AE308_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE308";
const SKYHOP_BROCHURE_URL = "https://skyhopbus.com/other_services/p/digital%20brochure";
const SKYHOP_NEWS_URL = "https://skyhopbus.com/news";

/** GetYourGuide's own Tokyo hop-on hop-off category (live in the search index, 14 Dec 2026). */
const gygTokyoHopOnHopOff: GygListing = {
  title: "Tokyo hop-on hop-off and bus tours",
  what: "GetYourGuide's Tokyo hop-on hop-off category, SKY HOP BUS tickets and open-top loops in one list",
  url: "https://www.getyourguide.com/tokyo-l193/hop-on-hop-off-tours-tc9/",
};
const GYG_SLUG = "tokyo-sightseeing-bus-tour";
const HATO_OPENTOP_URL = "https://www.hatobus.co.jp/feature/opentopbus";
const SKYHOP_URL = "https://skyhopbus.com/";
const SKYHOP_FAQ_URL = "https://skyhopbus.com/faq/";
const SKYHOP_BUSES_URL = "https://skyhopbus.com/bus_introduction";
const METRO_URL = "https://www.tokyometro.jp/en/ticket/travel/index.html";

const TITLE = "Tokyo Bus Tours 2026: Hop-On Hop-Off SKY HOP BUS vs Hato Bus";
const DESCRIPTION =
  "Tokyo bus tours: the Tokyo hop-on hop-off bus (SKY HOP BUS) is ¥4,800 for 1 day or ¥7,000 for 2 on 3 routes; Hato Bus English tours run ¥6,300–¥15,000.";

/** Table 1 — every bus option. First row is the verdict. */
const busRows = [
  {
    name: "Verdict: get off where you like → SKY HOP BUS 1-day ticket; a live English guide → Hato Bus TOKYO MORNING or AFTERNOON",
    price: "¥4,800 / ¥6,300",
    time: "The whole boarding day / about 4 hours",
    route: "3 routes, 19 stops / fixed loop: Imperial Palace, Tokyo Tower, Asakusa",
    lang: "Audio guide, 7 languages / live English guide",
    book: "Not required / advised",
    verdict: true,
  },
  {
    name: "SKY HOP BUS 1-day ticket (hop-on hop-off)",
    price: "¥4,800 (child ¥2,400)",
    time: "Valid on the boarding day only, not 24 hours",
    route: "Red, Blue and Green routes, 19 stops, change routes freely",
    lang: "Audio guide: English, Spanish, French, German, Chinese, Korean, Japanese",
    book: "No: buy at the Marunouchi counter or on the bus; online is advised",
  },
  {
    name: "SKY HOP BUS 2-day ticket",
    price: "¥7,000 (child ¥3,500)",
    time: "Two consecutive days, not 48 hours",
    route: "Same 3 routes",
    lang: "Same audio guide",
    book: "No; online tickets usable within 3 months of purchase",
  },
  {
    name: "Hato Bus TOKYO MORNING (AE301)",
    price: "¥6,300 (child ¥4,300)",
    time: "Shinjuku 08:20 or Tokyo Station 09:00, back about 13:00",
    route: "Imperial Palace Plaza, Tokyo Tower Main Deck, Senso-ji and Nakamise",
    lang: "Live English-speaking guide",
    book: "Advised; walk-ins only if seats are left. No runs on Tue and Fri, 1–29 Dec",
  },
  {
    name: "Hato Bus TOKYO AFTERNOON (AE302)",
    price: "¥6,300 (child ¥4,300)",
    time: "Tokyo Station 14:00, back about 18:00",
    route: "Same three sights",
    lang: "Live English-speaking guide",
    book: "Advised. No runs on Tue and Fri, 1–29 Dec",
  },
  {
    name: "Hato Bus PANORAMIC TOKYO (AE308), full day with lunch",
    price: "¥13,000 (child ¥7,500)",
    time: "Tokyo Station 08:20, back about 18:00",
    route: "Meiji Jingu, Imperial Palace Plaza, Odaiba, Asakusa, Skytree Tembo Deck",
    lang: "Live English-speaking guide",
    book: "Advised; runs to 28 Dec 2026 with listed days off",
  },
  {
    name: "Hato Bus DYNAMIC TOKYO (AE305), full day with lunch and a bay cruise",
    price: "¥15,000 (child ¥11,000)",
    time: "Shinjuku 08:00 or Tokyo Station 08:40, back about 17:20",
    route: "Imperial Palace Plaza, Asakusa, matcha, Odaiba, Tokyo Bay cruise, Tokyo Tower",
    lang: "Live English-speaking guide",
    book: "Advised; Mon, Wed, Fri to 16 Dec 2026, then from March 2027",
  },
  {
    name: "Hato Bus TOKYO Panorama Drive (open-top, no stops)",
    price: "¥2,200–¥2,400",
    time: "About 1 hour, every 30 min 09:00–16:30",
    route: "Loop from Tokyo Station; you stay on the bus",
    lang: "Multilingual guide system on board",
    book: "Advised; runs to 14 Mar 2027",
  },
  {
    name: "Other Klook bus tours: Tokyo 1-day bus tour (Imperial Palace gardens, Asakusa, Skytree)",
    price: "See the listing",
    time: "A full day",
    route: "Fixed route set in the listing",
    lang: "English-speaking guide",
    book: "Yes, by date",
  },
  {
    name: "Other Klook bus tours: 70-minute open-top loop",
    price: "See the listing",
    time: "70 minutes, no stops",
    route: "Tokyo Station, Akasaka, Roppongi, Tokyo Tower, Ginza",
    lang: "Recorded multilingual guidance",
    book: "Yes, by date",
  },
];

/** Table 2 — SKY HOP BUS routes, from the operator's timetable (edition of 1 June 2026). */
const routeRows = [
  {
    route: "Red — Asakusa & Tokyo Skytree (R1–R10)",
    stops:
      "Kodenmacho, Ryogoku (Edo-Tokyo Museum), Tokyo Skytree Station, Asakusa Hanakawado, Asakusa Tawaramachi, Ueno Station, Ueno Matsuzakaya, Akihabara (Suehirocho), Shin-Nihonbashi",
    loop: "1 h 30 min",
    deps: "12 a day: 09:15 first, 16:30 last",
    gap: "25–65 min",
    last: "Back 18:00; last bus at Asakusa Hanakawado 17:08, Skytree 17:00",
  },
  {
    route: "Blue — Tokyo Tower, Odaiba, Tsukiji & Ginza (B1–B6)",
    stops:
      "Tokyo Tower, Tokyo Prince Hotel (Zojo-ji), Fuji Television (Odaiba; skipped by the first and last runs), Tokyo Teleport Station, Tsukiji / Ginza",
    loop: "1 h 16 min–1 h 22 min",
    deps: "8 a day: 09:15 first, 18:10 last",
    gap: "35–95 min",
    last: "Back 19:26 — the after-dark loop; last bus at Tokyo Tower 18:30",
  },
  {
    route: "Green — Shinjuku & Shibuya (G1–G6)",
    stops:
      "Shinjuku-gyoemmae Station, Shinjuku Station South Exit, Shinjuku Mitsui Building (Nishi-Shinjuku), Shibuya City Hall (for Harajuku), Tokyo Tower (4 of 7 runs)",
    loop: "1 h 30–1 h 48 min; 1 h 52–1 h 58 min via Tokyo Tower",
    deps: "7 a day: 09:15 first, 16:45 last",
    gap: "30 min–2 h 10 min (none 09:45–11:55)",
    last: "Back 18:33; last bus at Shinjuku South Exit 17:22, Shibuya 17:50",
  },
];

/** Table 3 — what the 1-day and 2-day tickets cost per loop ridden. */
const ticketRows = [
  {
    ticket: "Verdict: ride 2 loops or more in a day, or ride anything on day two",
    price: "¥4,800 / ¥7,000",
    valid: "Boarding day / 2 consecutive days",
    perLoop: "2 loops = ¥2,400 each; 3 loops = ¥1,600 each",
    pays: "The 2-day ticket is ¥2,600 less than two 1-day tickets",
    verdict: true,
  },
  {
    ticket: "SKY HOP BUS 1 Day Ticket",
    price: "¥4,800 (child ¥2,400)",
    valid: "The calendar day you board, not 24 hours; last bus back at Marunouchi 19:26",
    perLoop: "1 loop ¥4,800 · 2 loops ¥2,400 · 3 loops ¥1,600",
    pays: "At 2 loops: ¥2,400 a loop, the top of Hato Bus's ¥2,200–¥2,400 no-stops open-top drive, with getting off included",
  },
  {
    ticket: "SKY HOP BUS 2 Day Ticket",
    price: "¥7,000 (child ¥3,500)",
    valid: "Two consecutive days from first boarding, not 48 hours",
    perLoop: "¥3,500 a day; 4 loops over 2 days = ¥1,750 each",
    pays: "Day two costs ¥2,200 more than a 1-day ticket; two 1-day tickets cost ¥9,600",
  },
  {
    ticket: "Benchmark: Hato Bus TOKYO Panorama Drive (A1301, open-top)",
    price: "¥2,200–¥2,400 (child ¥1,100–¥1,200)",
    valid: "One 1-hour drive from Tokyo Station; you do not get off",
    perLoop: "¥2,200–¥2,400 for its one loop",
    pays: "Cheaper if you only want one ride past Tokyo Tower, the Rainbow Bridge and Ginza",
  },
];

/** Table 4 — Hato Bus's English half-day and full-day courses, with their December–February days. */
const hatoRows = [
  {
    course: "Verdict: first morning in Tokyo → TOKYO MORNING; a whole day with lunch → PANORAMIC TOKYO",
    length: "About 4 h / about 9 h 40 min",
    price: "¥6,300 / ¥13,000",
    times: "Tokyo Station 09:00 → about 13:00 / 08:20 → about 18:00",
    winter: "Check the course calendar for days off",
    verdict: true,
  },
  {
    course: "TOKYO MORNING (AE301), half day",
    length: "About 4 h (4 h 40 min from Shinjuku)",
    price: "¥6,300 (child ¥4,300)",
    times: "Shinjuku 08:20 or Tokyo Station 09:00 → Tokyo Station about 13:00",
    winter: "To 30 Dec, not Tue or Fri 1–29 Dec; 2027 from 3 Jan, off 4, 7, 11, 14, 19, 22, 26, 28, 31 Jan and Mon/Thu 1–25 Feb",
  },
  {
    course: "TOKYO AFTERNOON (AE302), half day",
    length: "About 4 h",
    price: "¥6,300 (child ¥4,300)",
    times: "Tokyo Station 14:00 → about 18:00",
    winter: "Same days as TOKYO MORNING",
  },
  {
    course: "PANORAMIC TOKYO (AE308), full day with lunch",
    length: "About 9 h 40 min",
    price: "¥13,000 (child ¥7,500)",
    times: "Tokyo Station 08:20 or Shinjuku 08:50 → Tokyo Station about 18:00",
    winter: "To 28 Dec; 2027 from 5 Jan, off 12 and 31 Jan",
  },
  {
    course: "DYNAMIC TOKYO (AE305), full day with lunch and a Tokyo Bay cruise",
    length: "About 8 h 40 min",
    price: "¥15,000 (child ¥11,000)",
    times: "Shinjuku 08:00 or Tokyo Station 08:40 → about 17:20",
    winter: "Mon, Wed, Fri to 16 Dec; next edition from 2 March",
  },
  {
    course: "TOKYO Panorama Drive (A1301), open-top, no stops",
    length: "About 1 h",
    price: "¥2,200–¥2,400",
    times: "From Tokyo Station every 30 min, 09:00–16:30 (no 13:00)",
    winter: "Daily to 14 Mar 2027 (off 7 Mar); some dates and times cancelled, shown when booking",
  },
];

/** Table 3 — bus vs subway vs guide. */
const compareRows = [
  {
    way: "Guided bus tour (Hato Bus English half-day)",
    cost: "¥6,300 for half a day",
    freedom: "Low: fixed route and times",
    best: "A first day, jet lag, older travellers, or anyone who wants an English explanation",
  },
  {
    way: "Hop-on hop-off (SKY HOP BUS)",
    cost: "¥4,800 for the day",
    freedom: "Medium: three loops, get off where you like",
    best: "Several districts without planning transfers; best on a dry day",
  },
  {
    way: "Tokyo Subway Ticket",
    cost: "¥1,000 / ¥1,500 / ¥2,000 for 24 / 48 / 72 hours",
    freedom: "High: every Tokyo Metro and Toei line (not JR), your own pace",
    best: "Second and later days, or anyone happy reading a metro map",
  },
  {
    way: "Private guide",
    cost: "Set by each guide, per group",
    freedom: "Highest: your route, your pace",
    best: "Families or groups who can split the cost and want a custom day",
  },
];

const faqItems = [
  {
    q: "Is the SKY HOP BUS 1-day ticket valid for 24 hours?",
    a: "No. SKY HOP BUS states the ¥4,800 1-day ticket is valid only on the day of boarding, not for 24 hours, and the ¥7,000 2-day ticket for two consecutive days from the first boarding, not 48 hours. Start in the morning to get the most from it.",
  },
  {
    q: "Do I need to book a Tokyo bus tour in advance?",
    a: "For SKY HOP BUS, no: tickets are sold at the Marunouchi counter and on the bus, though the operator advises buying online, and online tickets can be used within 3 months. For Hato Bus, yes in practice: walk-ins are taken only if seats are left, and in December 2026 the English half-days do not run on Tuesdays or Fridays.",
  },
  {
    q: "How long does each Tokyo hop-on hop-off route take?",
    a: "On SKY HOP BUS's timetable from 1 June 2026, one loop from Marunouchi takes 1 h 30 min on the Red route (Asakusa, Skytree), 1 h 16–1 h 22 min on the Blue route (Tokyo Tower, Odaiba, Ginza) and 1 h 30 min to just under 2 hours on the Green route (Shinjuku, Shibuya), longer on the runs via Tokyo Tower. First buses leave at 09:15; the last loop back is the Blue route at 19:26. SKY HOP BUS runs in the rain with ponchos and may stop in heavy rain or strong wind.",
  },
  {
    q: "Can children ride the Tokyo hop-on hop-off bus?",
    a: "Yes. Under-6s ride SKY HOP BUS free on a guardian's lap, and a child who needs a seat pays ¥2,400 for one day. There are no toilets on board and no space for luggage other than the trunk while the bus is moving. Hato Bus's English half-day is ¥4,300 for children aged 6 to 11.",
  },
  {
    q: "Where can I book hop-on hop-off bus tickets in Tokyo?",
    a: "Three places: online on skyhopbus.com (online tickets can be used within 3 months), at the SKYBUS ticket counter in the Marunouchi Mitsubishi Building by Tokyo Station, or on the bus at any of the 19 stops. Resellers such as Klook and GetYourGuide sell the same SKY HOP BUS ticket. Seats are not reserved, so a full bus means waiting for the next one.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/tokyo-sightseeing-bus-tour") } });

export default function TokyoSightseeingBusTourPage({ updated }: { updated: PageUpdated }) {
  const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
  const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
  const bodyLink = { color: "var(--red)", fontWeight: 600 } as const;
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/tokyo-sightseeing-bus-tour" />
        {hreflangLinks("/guides/attractions/tokyo-sightseeing-bus-tour")}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/tokyo-sightseeing-bus-tour" />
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
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Tokyo Bus Tours",
                  item: "https://www.japan-travel-kit.com/guides/attractions/tokyo-sightseeing-bus-tour",
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: "/guides/attractions/tokyo-sightseeing-bus-tour",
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
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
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
          <span className={styles.breadCurrent}>Tokyo Bus Tours</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Tokyo Bus Tours 2026: <br />Tokyo Hop-On Hop-Off Bus (SKY HOP BUS) vs Hato Bus
          </h1>
          <p className={styles.heroSubtitle}>
            The open-top hop-on hop-off and Hato Bus&apos;s English-guided tours, compared on price, time, routes,
            language and booking — with the route map in a table and the winter answer.
          </p>
          <div className={styles.heroBadges}>
            {[`Prices and timetable checked ${CHECKED}`, "Operators' own figures", "3 routes, 19 stops"].map((t) => (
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

        {/* Quick Answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>SKY HOP BUS 1 day / 2 days</p>
                <p className={styles.verdictStatValue}>¥4,800 / ¥7,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>SKY HOP BUS routes</p>
                <p className={styles.verdictStatValue}>3 routes, 19 stops</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Hato Bus English tours</p>
                <p className={styles.verdictStatValue}>¥6,300–¥15,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Start</p>
                <p className={styles.verdictStatValue}>Marunouchi, Tokyo Station</p>
              </div>
            </div>
            {/* Answer-first: this is the article's first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>Tokyo hop-on hop-off bus</strong>, SKY HOP BUS, costs{" "}
              <strong>¥4,800 for a 1-day ticket and ¥7,000 for a 2-day ticket</strong> (adults) on 3 routes from the
              Marunouchi Mitsubishi Building by Tokyo Station: Red (Asakusa, Skytree) takes{" "}
              <strong>1 h 30 min</strong> a loop, Blue (Tokyo Tower, Odaiba, Ginza) <strong>about 1 h 20 min</strong>{" "}
              and Green (Shinjuku, Shibuya) <strong>1 h 30 min to just under 2 hours</strong>, with first buses at
              09:15. A Hato Bus tour is the other kind of <strong>Tokyo bus tour</strong>: a fixed route with a live
              English guide, <strong>¥6,300</strong> for the 4-hour TOKYO MORNING or AFTERNOON and{" "}
              <strong>¥13,000–¥15,000</strong> for a full day with lunch. Both operators&apos; sites, checked{" "}
              {CHECKED}.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink
                href={skyhopBusDayTicket.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
                style={{ flex: "1 1 200px" }}
              >
                SKY HOP BUS 1-day / 2-day ticket →
              </KlookLink>
              <KlookLink
                href={hatoBusMorningTour.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
                style={{ flex: "1 1 200px" }}
              >
                Hato Bus English half-day →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Compare */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Tokyo Bus Tour Should You Take?</h2>
          <p className={styles.bodyText}>
            SKY HOP BUS if you want to choose your own stops; Hato Bus if you want a live English guide. The table
            puts every option side by side: price, time, route, language and whether to book.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Tour", "Price (adult)", "Duration", "Route", "Language", "Book ahead?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {busRows.map((row) => (
                    <tr key={row.name} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.lang}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED}. Sources:{" "}
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={sourceLink}>
              skyhopbus.com
            </a>{" "}
            and its{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={sourceLink}>
              FAQ
            </a>
            ; Hato Bus course pages for{" "}
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={sourceLink}>
              TOKYO MORNING
            </a>
            ,{" "}
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={sourceLink}>
              PANORAMIC TOKYO
            </a>{" "}
            and the{" "}
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={sourceLink}>
              open-top buses
            </a>{" "}
            (hatobus.co.jp; the English list is at{" "}
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={sourceLink}>
              hatobus.com
            </a>
            ). The two Klook tours are described as their listings describe them; open a listing for the price on
            your date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopBusDayTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              SKY HOP BUS ticket →
            </KlookLink>
            <KlookLink href={hatoBusMorningTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hato Bus morning tour →
            </KlookLink>
            <KlookLink href={tokyoSightseeingBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Tokyo 1-day bus tour →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            For the other days:{" "}
            <KlookLink href={tokyoSubwayTicket.url} target="_blank" rel="sponsored nofollow noopener" style={bodyLink}>
              Tokyo Subway Ticket (24 / 48 / 72 hours) →
            </KlookLink>{" "}
            ·{" "}
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" style={bodyLink}>
              Japan eSIM for maps and the audio guide →
            </KlookLink>
          </p>
        </section>

        {/* Price */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is the Tokyo Hop-On Hop-Off Bus?</h2>
          <p className={styles.bodyText}>
            <strong>¥4,800 for the 1 Day Ticket</strong> (children ¥2,400) and <strong>¥7,000 for the 2 Day
            Ticket</strong> (¥3,500), each covering all three SKY HOP BUS routes. Under-6s ride free on a
            guardian&apos;s lap. Groups of 15 or more get 10% off, and so do holders of a disability certificate
            with one carer.
          </p>
          <p className={styles.bodyText}>
            The 1-day ticket runs to the end of the calendar day, <strong>not for 24 hours</strong>, so start in
            the morning; the 2-day ticket covers two consecutive days, so ¥7,000 works out at ¥3,500 a day. Seats
            are not reserved, and a full bus means waiting for the next one. There is no toilet on board — the
            bus waits 5 to 45 minutes at a stop — and luggage only rides in the trunk while the bus is moving.
            For one district only, the subway is cheaper.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            1-day or 2-day ticket: how many routes make it pay?
          </h3>
          <p className={styles.bodyText}>
            Two loops in a day. At two loops the 1-day ticket is ¥2,400 a loop, the top of what Hato Bus charges
            for one hour on its open-top bus without getting off; at three it is ¥1,600. The 2-day ticket costs
            ¥2,200 more than one day and ¥2,600 less than two 1-day tickets, so buy it once you know you will ride
            on the second day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Price (adult)", "Valid", "Cost per loop ridden", "When it pays"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.perLoop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED}. Sources:{" "}
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={sourceLink}>
              skyhopbus.com
            </a>
            , its{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={sourceLink}>
              FAQ
            </a>{" "}
            and{" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={sourceLink}>
              digital brochure (edition of 1 June 2026)
            </a>
            ; Hato Bus{" "}
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={sourceLink}>
              open-top buses
            </a>
            . Per-loop figures are the ticket price divided by loops ridden.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopBusDayTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              SKY HOP BUS 1-day / 2-day ticket →
            </KlookLink>
            <KlookLink href={skyhopHopOnHopOffBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Other SKY HOP BUS listing →
            </KlookLink>
          </div>
        </section>

        {/* Routes */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Routes</span>
          <h2 className={styles.sectionTitle}>How Long Does Each Tokyo Hop-On Hop-Off Route Take?</h2>
          <p className={styles.bodyText}>
            <strong>Red</strong> (Asakusa, Skytree, Ueno, Akihabara) takes 1 h 30 min a loop, <strong>Blue</strong>{" "}
            (Tokyo Tower, Odaiba, Ginza) 1 h 16–1 h 22 min and <strong>Green</strong> (Shinjuku, Shibuya) 1 h 30 min
            to just under 2 hours, on SKY HOP BUS&apos;s own timetable. All three leave the Marunouchi Mitsubishi
            Building at 09:15; Red runs 12 times a day, Blue 8 and Green 7, so the gap between buses is 25 minutes
            to over 2 hours. One ticket covers all three, and you change routes at Marunouchi.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route", "Main stops after Marunouchi", "One loop", "Departures from Marunouchi", "Gap between buses", "Last buses"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 600 }}>
                    <td className={styles.tdProvider}>
                      Verdict: one day → Red at 09:15, Blue at 11:20, Green at 13:40 (all three, staying on board), or two
                      routes with stops
                    </td>
                    <td style={{ fontSize: "0.85rem" }}>19 stops in total; all three routes start and end at Marunouchi</td>
                    <td style={{ fontSize: "0.85rem" }}>About 1 h 16 min to 2 h</td>
                    <td style={{ fontSize: "0.85rem" }}>27 a day, 09:15–18:10</td>
                    <td style={{ fontSize: "0.85rem" }}>25 min to 2 h 10 min</td>
                    <td style={{ fontSize: "0.85rem" }}>Last loop back 19:26 (Blue)</td>
                  </tr>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.loop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.deps}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.gap}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED}. Times from the timetable in SKY HOP BUS&apos;s{" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={sourceLink}>
              digital brochure (edition of 1 June 2026)
            </a>
            ; stops from{" "}
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={sourceLink}>
              skyhopbus.com
            </a>
            . Loop times are the timetable&apos;s departure-to-return times; traffic, full buses and detours change
            them, and SKY HOP BUS posts detours under{" "}
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={sourceLink}>
              Information
            </a>
            .
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopBusDayTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              SKY HOP BUS 1-day / 2-day ticket →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} label="Tokyo bus tours on GetYourGuide →" />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            Rather have a guide than a timetable?{" "}
            <KlookLink href={tokyoSightseeingBusTour.url} target="_blank" rel="sponsored nofollow noopener" style={bodyLink}>
              Tokyo 1-day sightseeing bus tour (Imperial Palace gardens, Asakusa, Skytree) →
            </KlookLink>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The bus does not include the decks — what Skytree, Tokyo Tower and SHIBUYA SKY cost to go up is in{" "}
            <Link href="/guides/attractions/tokyo-observation-decks">Tokyo observation decks</Link>, and Skytree on
            its own in <Link href="/guides/attractions/tokyo-skytree-tickets">Tokyo Skytree tickets</Link>. For a wet
            hour at the Odaiba stop, see{" "}
            <Link href="/guides/attractions/tokyo-joypolis-tickets">Tokyo Joypolis tickets</Link>.
          </p>
        </section>

        {/* Hato Bus vs SKY HOP BUS */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Hato Bus</span>
          <h2 className={styles.sectionTitle}>Hato Bus vs SKY HOP BUS — Which Is Better?</h2>
          <p className={styles.bodyText}>
            Hato Bus is better for a first half-day with a live English guide (¥6,300, about 4 hours, entry to Tokyo
            Tower&apos;s Main Deck included); SKY HOP BUS is better for a whole day at your own pace (¥4,800, three
            routes, recorded commentary). Hato Bus runs an enclosed coach on a fixed loop; SKY HOP BUS is an
            open-top double-decker you leave and rejoin.
          </p>
          <p className={styles.bodyText}>
            Hato Bus&apos;s English courses: <strong>TOKYO MORNING (AE301)</strong> leaves Shinjuku Station East
            Exit at 08:20 or Tokyo Station Marunouchi South Exit at 09:00 and is back about 13:00;{" "}
            <strong>TOKYO AFTERNOON (AE302)</strong> leaves Tokyo Station at 14:00 and is back about 18:00. Both
            stop at the Imperial Palace Plaza (40 min), Tokyo Tower&apos;s Main Deck (40 min) and Senso-ji with
            Nakamise (60 min). The full days — <strong>PANORAMIC TOKYO</strong> at ¥13,000 with Meiji Jingu, Odaiba
            and the Skytree Tembo Deck, and <strong>DYNAMIC TOKYO</strong> at ¥15,000 with a Tokyo Bay cruise —
            include lunch. In December 2026 the half-days do not run on Tuesdays or Fridays, and the 2027 editions
            keep the ¥6,300 price.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            Hato Bus half-day or full day: price and hours side by side
          </h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Hato Bus course (English)", "Length", "Price (adult)", "Leaves → back", "December–February"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hatoRows.map((row) => (
                    <tr key={row.course} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.course}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.length}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.times}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.winter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText}>
            <strong>Before you book:</strong> Klook&apos;s Hato Bus listing states late arrivals and no-shows are
            not refunded, so allow time to find the Marunouchi South Exit — Tokyo Station is large.
          </p>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED} on the Hato Bus course pages (
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={sourceLink}>
              AE301
            </a>
            ,{" "}
            <a href={HATO_AE302_URL} target="_blank" rel="noopener" style={sourceLink}>
              AE302
            </a>
            ,{" "}
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={sourceLink}>
              AE308
            </a>
            ,{" "}
            <a href={HATO_AE305_URL} target="_blank" rel="noopener" style={sourceLink}>
              AE305
            </a>
            , the 2027 editions of{" "}
            <a href={HATO_AE301_2027_URL} target="_blank" rel="noopener" style={sourceLink}>
              AE301
            </a>{" "}
            and{" "}
            <a href={HATO_AE308_2027_URL} target="_blank" rel="noopener" style={sourceLink}>
              AE308
            </a>
            , and the{" "}
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={sourceLink}>
              open-top buses
            </a>
            ). Lengths are from Tokyo Station departure to the scheduled return.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hatoBusMorningTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hato Bus morning tour →
            </KlookLink>
            <KlookLink href={hatoBusAfternoonTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hato Bus afternoon tour →
            </KlookLink>
            <KlookLink href={tokyoOpenTopBusSightseeing.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              70-minute open-top loop →
            </KlookLink>
          </div>
        </section>

        {/* Winter */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>Is the Tokyo Hop-On Hop-Off Bus Worth It in Winter?</h2>
          <p className={styles.bodyText}>
            Yes on a dry, clear day if you dress for wind on an open upper deck; on a cold, wet day take Hato Bus&apos;s
            enclosed coach instead. SKY HOP BUS tells riders that warm clothing is necessary in winter and that snow
            is possible from January to March.
          </p>
          <p className={styles.bodyText}>
            <strong>Does it run in December to February?</strong> Yes. SKY HOP BUS publishes no winter timetable or
            winter days off: the timetable in its brochure dated 1 June 2026 is the current one, its news page lists
            only one-off detours (such as the Red route on 17, 18, 29 and 30 January 2026), and buses stop only for
            heavy rain, strong wind or Japan Meteorological Agency warnings. In winter the Blue route&apos;s 18:10
            loop, back at 19:26, runs after dark past Tokyo Tower and the Rainbow Bridge. Hato Bus does change: its
            English half-days skip Tuesdays and Fridays to 29 December and stop after 30 December, resume on 3 January
            2027 with listed days off, and skip Mondays and Thursdays from 1 to 25 February; the dates are in the
            Hato Bus table above.
          </p>
          <p className={styles.bodyText}>
            Most SKY HOP BUS buses are fully open. Some are Half-Open, with covered and heated seats at the front of
            the upper deck, and the glass-roofed Crystal bus is air-conditioned — but the operator runs different
            buses each day and cannot assign one. It runs in the rain with ponchos and may pause for lightning or a
            sudden downpour. Children under 6 ride free on a lap; with small children in winter, see our{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" style={bodyLink}>
              Tokyo itinerary with kids
            </Link>
            . For December evenings, the light drives are in{" "}
            <Link href="/guides/attractions/tokyo-illumination-tours" style={bodyLink}>
              Tokyo illumination tours
            </Link>
            .
          </p>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED}.{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={sourceLink}>
              SKY HOP BUS FAQ
            </a>{" "}
            (weather),{" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={sourceLink}>
              brochure
            </a>
            ,{" "}
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={sourceLink}>
              news
            </a>{" "}
            and{" "}
            <a href={SKYHOP_BUSES_URL} target="_blank" rel="noopener" style={sourceLink}>
              types of buses
            </a>
            .
          </p>
        </section>

        <KlookTripPrep
          label="Book on the same trip"
          heading="What to Book With a Tokyo Bus Tour"
          intro="A bed near the departure point, the pass for the other days, and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={tokyoBusTourTripPrep}
        />

        {/* Booking */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>Where Can I Book Hop-On Hop-Off Bus Tickets in Tokyo?</h2>
          <p className={styles.bodyText}>
            Online on skyhopbus.com, at the SKYBUS ticket counter in the Marunouchi Mitsubishi Building, or on the bus
            itself at any of the 19 stops. SKY HOP BUS advises buying online, and an online ticket can be used any day
            within 3 months of purchase; Klook and GetYourGuide resell the same ticket.
          </p>
          <p className={styles.bodyText}>
            Booking does not reserve a seat: buses fill on a first-come basis, and a full bus means waiting for the
            next one — up to 1 h 35 min on the Blue route and over 2 hours on the Green route&apos;s late morning.
            Hato Bus is the opposite: book a date and seat, at hatobus.com in English or through Klook, because
            walk-ins are taken only if seats are left.
          </p>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED}.{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={sourceLink}>
              SKY HOP BUS FAQ
            </a>
            ,{" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={sourceLink}>
              brochure timetable
            </a>{" "}
            and{" "}
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={sourceLink}>
              hatobus.com
            </a>
            .
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopBusDayTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Book SKY HOP BUS on Klook →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} />
            <KlookLink href={hatoBusMorningTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hato Bus morning tour →
            </KlookLink>
          </div>
        </section>

        {/* Departure */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Where to go</span>
          <h2 className={styles.sectionTitle}>Where Does the Tokyo Hop-On Hop-Off Bus Start?</h2>
          <p className={styles.bodyText}>
            At the <strong>Marunouchi Mitsubishi Building</strong> (2-5 Marunouchi, Chiyoda-ku), the first stop of
            all three routes, about a 6-minute walk from Tokyo Station on the Marunouchi side. The SKYBUS Marunouchi
            ticket counter there sells tickets, and you can also board at any of the other 18 stops and pay on the
            bus. Staying in Shinjuku or Shibuya? Start on the Green route there.
          </p>
          <p className={styles.bodyText}>
            Hato Bus&apos;s English tours leave from the Tokyo Station Marunouchi South Exit (the morning and
            full-day courses also from Shinjuku Station East Exit), so both operators start within walking distance
            of each other.
          </p>
        </section>

        {/* Bus vs subway */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Bus or subway</span>
          <h2 className={styles.sectionTitle}>Is a Bus Tour Better Than the Subway or a Private Guide?</h2>
          <p className={styles.bodyText}>
            For one day, often yes; for a whole trip, no. A bus buys you an English explanation or a ready-made loop.
            The subway is far cheaper per day and goes everywhere, and a private guide gives you both freedom and
            explanation at a higher price per group.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Way to see Tokyo", "Cost (adult)", "Freedom", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider}>{row.way}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.freedom}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked {CHECKED} for the buses; Tokyo Subway Ticket prices read on{" "}
            <a href={METRO_URL} target="_blank" rel="noopener" style={sourceLink}>
              tokyometro.jp
            </a>{" "}
            on 8 November 2026. Private guides set their own rates, so no figure is given here.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            A common split: the bus on day one, then the{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket" style={bodyLink}>
              Tokyo Subway Ticket
            </Link>{" "}
            for the rest. For what to do with those days, see{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" style={bodyLink}>
              things to do in Tokyo
            </Link>
            , the{" "}
            <Link href="/guides/attractions/tokyo-1-day-itinerary" style={bodyLink}>
              Tokyo 1-day itinerary
            </Link>{" "}
            and the{" "}
            <Link href="/guides/attractions/tokyo-2-day-itinerary" style={bodyLink}>
              Tokyo 2-day itinerary
            </Link>
            . To see the Imperial Palace, Akasaka and Shibuya at street level instead, a{" "}
            <Link href="/guides/attractions/tokyo-bike-tour" style={bodyLink}>
              Tokyo bike tour
            </Link>{" "}
            covers them in 3 hours; for a licensed driver, the street kart in{" "}
            <Link href="/guides/attractions/tokyo-go-kart" style={bodyLink}>
              Tokyo go-kart
            </Link>{" "}
            needs an International Driving Permit.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoSubwayTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Tokyo Subway Ticket →
            </KlookLink>
          </div>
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
          heading="Tokyo Bus Tours on Klook"
          intro="The hop-on hop-off ticket, the guided half-day and the full-day coach. Open a listing for the current price on your dates."
          tours={[skyhopBusDayTicket, hatoBusAfternoonTour, tokyoSightseeingBusTour]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/things-to-do-tokyo", title: "Things to Do in Tokyo 2026: Must-See Attractions & Prices" },
              { href: "/guides/attractions/tokyo-observation-decks", title: "Tokyo Observation Decks" },
              { href: "/guides/attractions/tokyo-1-day-itinerary", title: "Tokyo 1 Day Itinerary" },
              { href: "/guides/attractions/tokyo-2-day-itinerary", title: "Tokyo 2 Day Itinerary" },
              { href: "/guides/attractions/tokyo-christmas-itinerary", title: "Tokyo Christmas Itinerary" },
              { href: "/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket" },
              { href: "/guides/attractions/tokyo-bike-tour", title: "Tokyo Bike Tour (2026): E-Bike, Night Rides & Bike Rules" },
              { href: "/guides/attractions/where-to-stay-in-tokyo", title: "Where to Stay in Tokyo" },
              { href: "/guides/attractions", title: "More Things to Do →" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                    <path d="M12 7v10" />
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

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Your own stops, or a guide who explains them</h2>
            <p className={styles.ctaBannerDesc}>
              SKY HOP BUS is ¥4,800 for the day on 3 routes. Hato Bus&apos;s English half-day is ¥6,300 from Tokyo
              Station.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={skyhopBusDayTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View SKY HOP BUS →
              </KlookLink>
              <KlookLink href={hatoBusAfternoonTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Hato Bus tour →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
