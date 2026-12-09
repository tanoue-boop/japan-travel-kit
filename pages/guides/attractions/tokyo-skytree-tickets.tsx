import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { GygCompareButton } from "../../../components/GygCompare";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { hreflangLinks } from "../../../components/Hreflang";
import { gygTokyoSkytree } from "../../../lib/gyg-links";
import {
  skytreeTicket,
  skytreeFastTicket,
  skytreeAquariumCombo,
  fujiHakoneDayTour,
  tokyoSightseeingBusTour,
  skytreeTripPrep,
  skytreeSameDayCards,
} from "../../../lib/klook-links";
import {
  CROWD_HOURS,
  GALLERIA_ADD_ON,
  DEC_SUNSET,
  HOURS_ON_CHECK,
  LOWEST,
  NAOJ_DEC_SUNSET_URL,
  ON_SITE_FEE,
  PEAK,
  SHOULDER,
  SKYTREE_CONGESTION_URL,
  SKYTREE_FAQ_URL,
  SKYTREE_PRICES_CHECKED,
  SKYTREE_TIMELINE_URL,
  SKYTREE_WEB_TICKET_URL,
  WEEKDAY,
  WEEKDAY_LOW,
  WEEKEND,
  yen,
} from "../../../lib/skytree-prices";

// R05 (29 Nov 2026): same-day cards in the order kimono, rickshaw (6.5%), subway pass (5%),
// walking tour, cruise; the eSIM card (20%) follows directly. The array itself keeps its
// order because the translated pages read it by index.
// R01 (8 Dec 2026): the eSIM card (index 5, 20%) closes the block.
const sameDayCards = [1, 4, 2, 0, 3, 5].map((i) => skytreeSameDayCards[i]);

// P01 (14 Nov 2026): the subway ticket moved up into the same-day cards under the main CTA,
// so the Around-the-tower block drops it rather than list it twice.
const aroundTowerItems = skytreeTripPrep.filter((item) => !skytreeSameDayCards.some((c) => c.url === item.url));
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel, PRICES } from "../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

// Prices, tiers and hours below were read off tokyo-skytree.jp on 19 Oct 2026 and
// re-read on 10 Nov 2026 (prices unchanged; hours, cancellation and access added). The
// Floor 350 adult and child figures and that date are owned by lib/attraction-prices.ts,
// which also feeds /guides/attractions/japan-attraction-ticket-prices.
const P = PRICES.tokyoSkytree;
const CHECKED = checkedLabel(P.checked);

// R02 (19 Nov 2026): prices re-read on en.tokyo-skytree.jp/ticket/ and www.tokyo-skytree.jp/ticket/
// (unchanged: from ¥1,800 / ¥900, combo from ¥3,000 / ¥1,500, Tembo Galleria add-on ¥1,400 / ¥700,
// +¥500 per ticket at the 4F counter and machines). Neither page publishes a weekday / weekend
// table — both say the price for your date is shown on the web booking site — so the weekday
// and weekend columns below carry the same "from" figure and say so. Hours and sunset for
// 19 Nov 2026 from en.tokyo-skytree.jp/open-hours/day_hours/ (10:00–22:00, last 21:00, sunset
// 16:31). Tokyo Tower from tokyotower.co.jp/fee/ the same day.
const SKYTREE_TICKET_URL = "https://en.tokyo-skytree.jp/ticket/";
const SKYTREE_HOURS_URL = "https://en.tokyo-skytree.jp/open-hours/day_hours/";
const TOKYO_TOWER_FEE_URL = "https://www.tokyotower.co.jp/fee/";
const SHIBUYA_SKY_CHECKED = checkedLabel(PRICES.shibuyaSky.checked);

const SKYTREE_CANCEL_URL = "https://en.tokyo-skytree.jp/ticket/cancel/";
const plusFee = (n: number) => yen(n + ON_SITE_FEE);

// R01 (8 Dec 2026): ticket types side by side. Official prices from the web-ticket calendar,
// cancellation from /ticket/cancel/, Fast Skytree Ticket from /about/timeline/ and /inquiry/faq/,
// all read 8 Dec 2026. Reseller rows carry no price (house rule: no Klook prices in the copy).
const ticketTypeRows = [
  {
    ticket: "Bottom line: Tembo Deck (350 m), online, weekday",
    price: `${yen(WEEKDAY.deck)} (${yen(WEEKDAY_LOW.deck)} on a few dates)`,
    slot: "Date and entry time fixed when you book",
    cancel: "No changes; cancel free to 31 days out, 20% from 30 days",
    bestFor: "Most first visits: the full 360° view for the least money",
  },
  {
    ticket: "Combo: Tembo Deck + Tembo Galleria (350 m + 450 m), online",
    price: `${yen(WEEKDAY.combo)} weekday / ${yen(WEEKEND.combo)} weekend`,
    slot: "Date and entry time fixed",
    cancel: "Same official rules",
    bestFor: "Height as the point; 450 m costs +¥1,200 here against +¥1,400 added on the day",
  },
  {
    ticket: "Same-day ticket at the tower (4F counter, machines)",
    price: `Online price + ¥500 (${plusFee(WEEKDAY.deck)} / ${plusFee(WEEKEND.deck)} for 350 m)`,
    slot: "Whatever times are left that day; possible queue",
    cancel: "Bought for immediate entry",
    bestFor: "Deciding on the spot in clear weather",
  },
  {
    ticket: "Fast Skytree Ticket (priority entry)",
    price: "Not sold",
    slot: "—",
    cancel: "—",
    bestFor: "Discontinued; the official FAQ says there is no priority admission",
  },
  {
    ticket: "Reseller e-ticket (Klook and similar)",
    price: "Check the listing",
    slot: "Date and time chosen at checkout, as on the official site",
    cancel: "The seller's own terms, not the official 31-day rule",
    bestFor: "An English checkout on a foreign card",
  },
];

// R05 (29 Nov 2026): the official web-ticket calendar (lib/skytree-prices.ts) gives the price
// per date, so the weekday and weekend columns now carry real figures instead of "from".
const priceRows = [
  {
    ticket: "Bottom line: combo (350 m + 450 m) online, adult",
    weekday: `${yen(WEEKDAY.combo)} (${yen(WEEKDAY_LOW.combo)} on some dates)`,
    weekend: yen(WEEKEND.combo),
    sameDay: `${plusFee(WEEKDAY.combo)} weekday / ${plusFee(WEEKEND.combo)} weekend`,
  },
  {
    ticket: "Tembo Deck (350 m) — adult (15+)",
    weekday: `${yen(WEEKDAY.deck)} (${yen(WEEKDAY_LOW.deck)} on some dates)`,
    weekend: yen(WEEKEND.deck),
    sameDay: `${plusFee(WEEKDAY.deck)} weekday / ${plusFee(WEEKEND.deck)} weekend`,
  },
  {
    ticket: "Tembo Deck (350 m) — child (6–14)",
    weekday: `${yen(WEEKDAY.deckChild)} (${yen(WEEKDAY_LOW.deckChild)})`,
    weekend: yen(WEEKEND.deckChild),
    sameDay: `${plusFee(WEEKDAY.deckChild)} / ${plusFee(WEEKEND.deckChild)}`,
  },
  {
    ticket: "Combo, 350 m + 450 m — child (6–14)",
    weekday: `${yen(WEEKDAY.comboChild)} (${yen(WEEKDAY_LOW.comboChild)})`,
    weekend: yen(WEEKEND.comboChild),
    sameDay: `${plusFee(WEEKDAY.comboChild)} / ${plusFee(WEEKEND.comboChild)}`,
  },
  {
    ticket: "Peak dates (26 Dec – 3 Jan, 9–10 Jan) — adult",
    weekday: `${yen(PEAK.deck)} (350 m) / ${yen(PEAK.combo)} (combo)`,
    weekend: `${yen(PEAK.deck)} / ${yen(PEAK.combo)}`,
    sameDay: `${plusFee(PEAK.deck)} / ${plusFee(PEAK.combo)}`,
  },
  { ticket: "Tembo Galleria (450 m) added on site — adult", weekday: "Not sold on its own", weekend: "Not sold on its own", sameDay: `${yen(GALLERIA_ADD_ON.adult)} (no fee)` },
  { ticket: "Tembo Galleria (450 m) added on site — child", weekday: "Not sold on its own", weekend: "Not sold on its own", sameDay: `${yen(GALLERIA_ADD_ON.child)} (no fee)` },
  { ticket: "Age 5 and under", weekday: "Free", weekend: "Free", sameDay: "Free" },
];

// Date bands, 29 Nov 2026 – 31 Jan 2027, official web-ticket calendar read 29 Nov 2026.
const dateRows = [
  { dates: "Bottom line: cheapest is a weekday", deck: `${yen(WEEKDAY_LOW.deck)}–${yen(WEEKDAY.deck)}`, combo: `${yen(WEEKDAY_LOW.combo)}–${yen(WEEKDAY.combo)}` },
  { dates: "Most weekdays (Mon–Fri)", deck: yen(WEEKDAY.deck), combo: yen(WEEKDAY.combo) },
  { dates: "9 and 16 Dec, 7 and 12 Jan", deck: yen(WEEKDAY_LOW.deck), combo: yen(WEEKDAY_LOW.combo) },
  { dates: "Saturdays, Sundays, 25 Dec, 11 Jan", deck: yen(WEEKEND.deck), combo: yen(WEEKEND.combo) },
  { dates: "23–24 Dec, 4–6 Jan", deck: yen(SHOULDER.deck), combo: yen(SHOULDER.combo) },
  { dates: "26 Dec – 3 Jan, 9–10 Jan", deck: yen(PEAK.deck), combo: yen(PEAK.combo) },
  // R01: February went on sale between 29 Nov and 8 Dec.
  { dates: "February 2027 (3 Feb cheapest; Fridays and holidays higher)", deck: `${yen(LOWEST.deck)}–${yen(WEEKEND.deck)}`, combo: `${yen(LOWEST.combo)}–${yen(WEEKEND.combo)}` },
];

const floorRows = [
  { item: "Bottom line", deck: "Enough for the view", galleria: "Worth it if height is the point; buy it in the combo" },
  { item: "Height", deck: "Floors 340, 345 and 350", galleria: "Floors 445 and 450; highest point 451.2 m (Sorakara Point)" },
  { item: "How you get in", deck: "Included in every ticket", galleria: "Tembo Shuttle from Floor 350; needs a Tembo Deck ticket first" },
  {
    item: "Adult price (online)",
    deck: `${yen(WEEKDAY.deck)} weekday / ${yen(WEEKEND.deck)} weekend`,
    galleria: `+${yen(WEEKDAY.combo - WEEKDAY.deck)} in the combo (${yen(WEEKDAY.combo)} / ${yen(WEEKEND.combo)}), or +${yen(GALLERIA_ADD_ON.adult)} added on the day`,
  },
  { item: "View", deck: "360-degree glass deck over Tokyo", galleria: "A sloping glass tube from 445 m up to 450 m; re-entry not allowed" },
  { item: "Crowds and sell-outs", deck: "Busiest 17:00–19:00 every day per the official forecast", galleria: "On-day add-on sale can be paused for capacity; the combo holds your entry" },
  { item: "Fee on the day", deck: `+${yen(ON_SITE_FEE)} per ticket at the counter and machines`, galleria: "No fee on the add-on" },
];

// R05: Skytree vs Tokyo Tower, price for price. Tokyo Tower from tokyotower.co.jp/fee/, read
// 29 Nov 2026 (unchanged since 19 Nov: Main Deck ¥1,500, Top Deck Tour ¥3,300 web / ¥3,500
// counter) — the same figures as /guides/attractions/tokyo-tower-tickets and tokyo-observation-decks.
const vsTowerRows = [
  { item: "Bottom line", skytree: "Higher, dearer by ¥700 on a weekday", tower: "Cheaper, open later, no booking needed" },
  { item: "Lower deck, adult", skytree: `${yen(WEEKDAY.deck)} weekday / ${yen(WEEKEND.deck)} weekend (350 m)`, tower: "¥1,500 Main Deck (150 m), any day" },
  { item: "Both decks, adult", skytree: `${yen(WEEKDAY.combo)} / ${yen(WEEKEND.combo)} (350 m + 450 m)`, tower: "¥3,300 web / ¥3,500 counter Top Deck Tour (150 m + 250 m)" },
  { item: "Buying on the day", skytree: `+${yen(ON_SITE_FEE)} per ticket`, tower: "Main Deck the same price; Top Deck +¥200 at the counter" },
  { item: "Child", skytree: `${yen(WEEKDAY.deckChild)} / ${yen(WEEKEND.deckChild)} (6–14); 5 and under free`, tower: "¥1,200 high school; ¥900 elementary and junior high; ¥600 from age 4" },
  { item: "Last entry", skytree: `${HOURS_ON_CHECK.last} (29 Nov 2026; set per date)`, tower: "22:30 Main Deck, 22:15 Top Deck Tour" },
];

const towerRows = [
  {
    deck: "Bottom line",
    price: "Skytree for height, Shibuya Sky for the open-air sunset, Tokyo Tower for the cheapest and latest",
    hours: "",
    sunset: "",
  },
  {
    deck: "Tokyo Skytree (350 m / 450 m)",
    price: `${yen(WEEKDAY.deck)} / ${yen(WEEKEND.deck)} (350 m, weekday / weekend); ${yen(WEEKDAY.combo)} / ${yen(WEEKEND.combo)} (350 m + 450 m); +¥500 on the day`,
    hours: `${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close}, last admission ${HOURS_ON_CHECK.last} (29 Nov 2026; varies by date)`,
    sunset: `Indoors behind glass; sunset ${HOURS_ON_CHECK.sunset} on 29 Nov 2026`,
  },
  {
    deck: "SHIBUYA SKY (229 m rooftop)",
    price: `${PRICES.shibuyaSky.adult} online (before / from 15:00)`,
    hours: "10:00–22:30, last entry 21:20",
    sunset: "Open-air; sunset slots fall in the higher band",
  },
  {
    deck: "Tokyo Tower (150 m / 250 m)",
    price: "¥1,500 Main Deck; Top Deck Tour ¥3,300 web / ¥3,500 counter",
    hours: "Main Deck 9:00–23:00, last entry 22:30",
    sunset: "Indoor decks; open latest of the three",
  },
];

// Hours, change and cancellation rules and access, read off en.tokyo-skytree.jp
// (/, /open-hours/, /ticket/cancel/, /ticket/web-purchase/, /ticket/congestion/,
// /access/public-transport/, /floor/tembogalleria/) on 10 Nov 2026.
const visitRows = [
  { item: "Opening hours (29 Nov 2026)", detail: "9:00–22:00 (extended hours), last admission 21:00; 10:00–22:00 on 10 and 19 Nov. Hours are set per date and \"may change without prior notice\"; last admission is always one hour before closing." },
  { item: "Changing the date or time", detail: "Not possible. Cancel the ticket and buy a new one; the same applies to switching between the combo and the Tembo Deck ticket." },
  { item: "Cancellation fee (official online tickets)", detail: "0% up to 31 days before the visit, 20% from 30 days before until the entry time, 100% after it. No fee within 59 minutes of purchase." },
  { item: "Buying on the day", detail: "4th-floor counter and ticket machines, +¥500 per ticket. Availability of times \"depends on the day\" and there may be a queue." },
  { item: "Tembo Galleria (450 m)", detail: "445–450 m, highest point 451.2 m (Sorakara Point). Reached by the Tembo Shuttle from Floor 350; on-day add-on sale may be suspended for capacity." },
  { item: "Quieter and busier times", detail: "Quietest at 21:00 and, Tuesday to Thursday, at 10:00; busiest 17:00–19:00 every day, and at weekends from 11:00 — per the official crowd forecast page (29 Nov 2026)." },
  { item: "Nearest stations", detail: "Tokyo Skytree Station (Tobu Skytree Line) and Oshiage (Skytree-mae) Station (Hanzomon Line and others). About a 5-minute ride from Asakusa; about 20 minutes from Tokyo Station." },
];

const whoFor = [
  {
    title: "Floor 350 only is enough if…",
    desc: `You want the view and not the upsell. Floor 350 is the main three-storey observation deck and it already looks out over the whole Kanto plain. An adult pays ${yen(WEEKDAY.deck)} on most weekdays and ${yen(WEEKEND.deck)} at weekends, booked online.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3 7h-6l3-7z" />
        <line x1="12" y1="9" x2="12" y2="21" />
        <line x1="6" y1="21" x2="18" y2="21" />
      </svg>
    ),
  },
  {
    title: "Add Floor 450 if…",
    desc: `Height is the point of the trip. Floor 450 is the Tembo Galleria, a sloping glass skywalk that spirals up to the tower's highest accessible point. The combo is ${yen(WEEKDAY.combo)} on a weekday and ${yen(WEEKEND.combo)} at weekends online; added on the day it is ¥1,400 on top of a Floor 350 ticket.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l8-16 8 16" />
        <path d="M7.5 13h9" />
      </svg>
    ),
  },
  {
    title: "Go late if…",
    desc: "You would rather have the night panorama than the horizon. On 29 Nov 2026 the decks ran to 22:00 with last admission at 21:00, and the official crowd forecast rates the 21:00 hour as the quietest of the day on weekdays.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Decide Floor 350 or the combo before you book",
    desc: `Floor 450 costs ¥1,200 more inside the online combo (${yen(WEEKDAY.combo)} against ${yen(WEEKDAY.deck)} on a weekday) than the ¥1,400 it costs added on the day on top of a Floor 350 ticket. If there is any chance you will want the skywalk, buy the combo up front.`,
  },
  {
    title: "Book a date-specified ticket online",
    desc: `The official web-ticket site prices each date: ${yen(WEEKDAY.deck)} / ${yen(WEEKDAY.combo)} on most weekdays, ${yen(WEEKEND.deck)} / ${yen(WEEKEND.combo)} at weekends, ${yen(PEAK.deck)} / ${yen(PEAK.combo)} over New Year. Buying on the day at the 4th-floor counter or the ticket machines adds a ¥500 service fee per ticket — the single clearest reason to book ahead. Checked 8 Dec 2026.`,
  },
  {
    title: "Use a reseller if your card is issued abroad",
    desc: "Klook sells timed admission with an English checkout and an e-ticket, which avoids the card and language friction several visitors hit on Japanese attraction sites. The listing also carries the Floor 450 combo.",
  },
  {
    title: "Check the hours for your date, not the general ones",
    desc: `Skytree publishes a per-date calendar and says plainly that "opening hours may change without prior notice", with last admission one hour before closing. On 29 Nov 2026 the decks ran ${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close} (extended hours) with last admission at ${HOURS_ON_CHECK.last}.`,
  },
];

// The five questions in FAQPage (task-jtk-20261129-R05). The older answers stay on the page
// under "More questions" but are not in the structured data.
const faqItems = [
  {
    q: "How much are Tokyo Skytree tickets in 2026?",
    a: `An adult Tokyo Skytree ticket booked online costs ${yen(WEEKDAY.deck)} for the Tembo Deck (350 m) and ${yen(WEEKDAY.combo)} for the Tembo Deck + Tembo Galleria (450 m) combo on most weekdays, and ${yen(WEEKEND.deck)} / ${yen(WEEKEND.combo)} at weekends, per the official web-ticket calendar for December 2026 and January 2027. A few weekdays are ${yen(WEEKDAY_LOW.deck)} / ${yen(WEEKDAY_LOW.combo)}, and 26 Dec – 3 Jan is ${yen(PEAK.deck)} / ${yen(PEAK.combo)}. Children aged 6–14 pay half; 5 and under are free. Buying on the day at the tower adds ¥500 per ticket. Checked 8 Dec 2026.`,
  },
  {
    q: "Is the 450m Tembo Galleria worth it?",
    a: `Worth it if height itself is why you are going up: it adds a sloping glass skywalk at 445–450 m, with the highest point at 451.2 m, for ¥1,200 more than the Tembo Deck alone in the online combo (${yen(WEEKDAY.combo)} against ${yen(WEEKDAY.deck)} for an adult on a weekday). If the view is the point, the 350 m deck already covers it. If you are unsure, buy the combo: adding the 450 m on the day costs ¥1,400 and the official site says that sale can be paused for capacity. Checked 8 Dec 2026.`,
  },
  {
    q: "Should you buy Tokyo Skytree tickets online or at the door?",
    a: `Online. Buying on the day at the 4th-floor counter or the ticket machines adds a ¥500 service fee per ticket — ¥2,000 for a family of four — and the official site says the times available on the day depend on the day. A date- and time-specified ticket booked online skips both the fee and the counter queue. Note the change rule: official tickets cannot be changed, only cancelled, free up to 31 days before the visit and at 20% from 30 days before. Checked 8 Dec 2026.`,
  },
  {
    q: "What time is best for sunset at Tokyo Skytree in December?",
    a: `A weekday entry around 15:30–16:00. Sunset in Tokyo is ${DEC_SUNSET.early} from 1 to 13 December, ${DEC_SUNSET.mid} on the 20th and ${DEC_SUNSET.late} on the 31st (National Astronomical Observatory of Japan), and the official crowd forecast puts the daily peak at 17:00–19:00; on Fridays and weekends the 16:00 hour is already busy. The quietest hours are 21:00 and, Tuesday to Thursday, 10:00. On 8 Dec 2026 the decks were open 10:00–22:00 with last admission at 21:00; hours are set per date, so check yours.`,
  },
  {
    q: "Is there a Fast Skytree Ticket or priority entry?",
    a: `No. The official FAQ says "We do not offer priority admission", and the official timeline says the Fast Skytree Ticket — launched for foreign visitors on 19 February 2015 — is currently not available for purchase. Klook still lists a 350 m + 450 m ticket under the "Fast Ticket" name; treat it as a regular combo ticket. The way to skip the line is a timed ticket booked online, which avoids the 4th-floor ticket queue and the ¥500 fee. Checked 8 Dec 2026.`,
  },
];

const moreQuestions = [
  {
    q: "Tokyo Skytree or Shibuya Sky?",
    a: `Skytree for height and reach — 350 m and 450 m decks indoors behind glass, ${yen(WEEKDAY.deck)} for an adult on a weekday. SHIBUYA SKY for the open-air rooftop 229 m above the Scramble Crossing at sunset, at ${PRICES.shibuyaSky.adult} online depending on entry time. If you are picking one for a first visit with clear weather, Skytree gives the wider panorama; for the photo everyone recognises, Shibuya Sky. Skytree prices checked 8 Dec 2026; Shibuya Sky ${SHIBUYA_SKY_CHECKED}.`,
  },
  {
    q: "Is Tokyo Skytree more expensive than Tokyo Tower?",
    a: `Yes. Tokyo Tower's Main Deck (150 m) is ¥1,500 for an adult on any day; Skytree's Tembo Deck (350 m) is ${yen(WEEKDAY.deck)} on most weekdays and ${yen(WEEKEND.deck)} at weekends online. For both upper decks, Tokyo Tower's Top Deck Tour is ¥3,300 on the web and Skytree's combo is ${yen(WEEKDAY.combo)} / ${yen(WEEKEND.combo)}. Checked 8 Dec 2026.`,
  },
  {
    q: "What is the difference between Floor 350 and Floor 450?",
    a: "Floor 350 is the Tembo Deck, the main three-storey observation level and the one every ticket includes. Floor 450 is the Tembo Galleria, a sloping glass-walled skywalk that spirals up to the tower's highest accessible point. Floor 450 cannot be visited on its own: you need a Floor 350 ticket first, either as part of an online combo or by adding it on site for ¥1,400 (adult) at the ticket machines.",
  },
  {
    q: "Can I buy the Floor 450 ticket online?",
    a: `Not as a standalone ticket. The official site sells Floor 450 only as part of the combo ticket; if you arrive with a Floor 350 ticket and change your mind, you add Floor 450 at the on-site ticket machines for ¥1,400 (adult) or ¥700 (child 6–14). Buying the combo online is the cheaper route — ${yen(WEEKDAY.combo)} for an adult on a weekday against ${yen(WEEKDAY.deck)} plus ¥1,400 bought in two steps. Checked ${CHECKED}.`,
  },
  {
    q: "What are Tokyo Skytree's opening hours?",
    a: `Skytree runs a per-date calendar rather than one fixed timetable, and the official site notes that "opening hours may change without prior notice" and that the last admission is one hour before closing. On 29 Nov 2026 the observation decks were open 9:00–22:00 (extended hours) with last admission at 21:00. Check the calendar for your own date before you build an evening around it. Checked ${CHECKED}.`,
  },
  {
    q: "Can you see Mt. Fuji from Tokyo Skytree?",
    a: "On a clear day, yes — and Skytree has the best odds of any deck in the city thanks to its height. Visibility is entirely weather-dependent, and tends to be better in the cooler, drier months and earlier in the day. There is no guarantee on any given date, which is worth remembering before you pay the combo price specifically for the Fuji view.",
  },
  {
    q: "How do I get to Tokyo Skytree?",
    a: "The tower sits above Tokyo Skytree Station on the Tobu Skytree Line and Oshiage Station, which is served by the Tokyo Metro Hanzomon Line, the Toei Asakusa Line and the Keisei Oshiage Line. Oshiage is covered by the Tokyo Subway Ticket, so if you are already carrying that pass the trip there costs nothing extra. Asakusa is two stops away on the Asakusa Line, which makes the two easy to pair in one afternoon.",
  },
  {
    q: "Can I change the date or time of a Tokyo Skytree ticket?",
    a: `No. The official site says purchased admission tickets cannot be changed, so a new date, time or ticket type means cancelling and buying again. For tickets bought on the official online shop, cancelling is free up to 31 days before the visit, costs 20% from 30 days before until the entry time, and is not possible after it; there is no fee within 59 minutes of purchase. Tickets bought through a travel agency or reseller follow that seller's own terms. Checked ${CHECKED}.`,
  },
  {
    q: "What age counts as a child for Tokyo Skytree tickets?",
    a: `Child prices apply from age 6 to 14 — junior high school students and younger. From 15, which includes senior high school students, the adult price applies. Children aged 5 and under enter free. Checked ${CHECKED}.`,
  },
  {
    q: "Can the Tembo Galleria (450 m) sell out on the day?",
    a: `It can be paused. The Tembo Galleria add-on is sold at ticket machines inside the Tembo Deck on the day, and the official site warns that it may have to suspend that sale because of capacity limits. A combo ticket bought online holds the 450 m entry with your time slot instead. Checked ${CHECKED}.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/tokyo-skytree-tickets") } });

// R01 (8 Dec 2026): the page stops competing with the sales listings and becomes "which ticket to
// buy". 59 characters, so the brand name is left off (as since R05); H1, og:title and the
// Article headline use the same string.
const TITLE = "Tokyo Skytree Tickets 2026: 350 vs 450 Price & Where to Buy";
const DESC =
  "Tokyo Skytree ticket price 2026: 350 m ¥2,200 weekday / ¥2,800 weekend, 350+450 m ¥3,400 / ¥4,000 online, +¥500 at the door. Which ticket to buy.";

export default function TokyoSkytreeTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/tokyo-skytree-tickets" />
        {hreflangLinks("/guides/attractions/tokyo-skytree-tickets")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/tokyo-skytree-tickets" />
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
              route: "/guides/attractions/tokyo-skytree-tickets",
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
                { "@type": "ListItem", position: 4, name: "Tokyo Skytree Tickets", item: "https://www.japan-travel-kit.com/guides/attractions/tokyo-skytree-tickets" },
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
          <span className={styles.breadCurrent}>Tokyo Skytree Tickets</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Which ticket to buy, not where to click: the 350 m deck against the 350 m + 450 m combo, online
            against the door, the official site against a reseller e-ticket, and Skytree against Tokyo Tower
            and Shibuya Sky on price.
          </p>
          <div className={styles.heroBadges}>
            {["Official date prices", "Ticket-type comparison", "December sunset"].map((t) => (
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

        {/* R01 (8 Dec 2026): the answer in the first body paragraph, ahead of the boxes */}
        <p className={styles.bodyText}>
          A Tokyo Skytree ticket booked online with a date and time costs an adult (15 and over, high-school
          students included) {yen(WEEKDAY.deck)} on a weekday and {yen(WEEKEND.deck)} at weekends for the Tembo
          Deck (350 m), and {yen(WEEKDAY.combo)} / {yen(WEEKEND.combo)} for the Tembo Deck + Tembo Galleria (450 m)
          combo; a child aged 6–14 (elementary and junior-high) pays half — {yen(WEEKDAY.deckChild)} /{" "}
          {yen(WEEKEND.deckChild)} and {yen(WEEKDAY.comboChild)} / {yen(WEEKEND.comboChild)} — per the official
          web-ticket calendar read 8 Dec 2026. Bought on the day at the tower every ticket costs ¥500 more, and
          the Fast Skytree Ticket is no longer sold. For most visitors the right buy is the 350 m Tembo Deck,
          booked online for a weekday; take the combo only if standing at 450 m is the point.
        </p>

        {/* R01: the ticket-type comparison, bottom line first */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Which ticket</span>
          <h2 className={styles.sectionTitle}>Which Tokyo Skytree Ticket Should You Buy?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The Tembo Deck (350 m) booked online for a weekday — {yen(WEEKDAY.deck)} for an adult — suits most
            people; every other option costs more or adds nothing the official online ticket lacks.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Adult price (official)", "Date and time", "Change / cancel", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketTypeRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.slot}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cancel}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">official web-ticket calendar</a>,{" "}
            <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>,{" "}
            <a href={SKYTREE_CANCEL_URL} target="_blank" rel="noopener">{SKYTREE_CANCEL_URL}</a> and{" "}
            <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a>. The ticket
            page&apos;s &ldquo;from ¥1,800 / from ¥3,000&rdquo; is the cheapest date on the calendar (3 Feb 2027
            only); December weekdays are {yen(WEEKDAY_LOW.deck)}–{yen(WEEKDAY.deck)}.
          </p>
        </section>
        <p className={styles.bodyText}>
          Not sure Skytree is the right deck? The{" "}
          <Link href="/guides/attractions/tokyo-observation-decks">Shibuya Sky vs Skytree</Link> comparison sets
          it against SHIBUYA SKY&apos;s open-air rooftop, Tokyo Tower and the free deck in Shinjuku.
        </p>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>350 m, adult, weekday / weekend</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.deck)} / {yen(WEEKEND.deck)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>350 + 450 m combo</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.combo)} / {yen(WEEKEND.combo)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Buying on the day</p>
                <p className={styles.verdictStatValue}>+¥500 per ticket</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Priority / Fast ticket</p>
                <p className={styles.verdictStatValue}>Not offered</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> book a date-specified ticket online. Skytree charges a ¥500 service fee
              per ticket at the same-day counter, so advance booking is cheaper by a published amount rather
              than by luck. If you might want the Floor 450 skywalk, buy the combo up front — adding it on site
              afterwards costs ¥1,400 instead of ¥1,200. Prices from the official date calendar, read 8 Dec 2026.
              Against Shibuya Sky, teamLab and Disney — which of them sell out and which sell at the gate — see our{" "}
              <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
                Japan attraction ticket prices
              </Link>{" "}
              table. Pairing the tower with a digital-art museum? Our{" "}
              <Link href="/guides/attractions/teamlab-tokyo-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
                teamLab Tokyo tickets
              </Link>{" "}
              guide compares Planets vs Borderless on price, time and what to wear.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={skytreeTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Tokyo Skytree tickets on Klook →
              </KlookLink>
              <KlookLink href={skytreeFastTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Klook&apos;s 350 m + 450 m &ldquo;Fast Ticket&rdquo; listing →
              </KlookLink>
              <GygCompareButton slug="tokyo-skytree-tickets" listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>

        {/* R05: the 6.5% / 5% bookings of the same day, directly under the 2% ticket CTAs; the
            20% eSIM card follows. */}
        <KlookSameDayCards
          heading="Book These for the Same Day as Your Skytree Slot"
          cards={sameDayCards}
          footnote={
            <>
              Comparing kimono shops first? The{" "}
              <Link href="/guides/attractions/asakusa-kimono-rental" style={{ color: "var(--text)", fontWeight: 600 }}>
                Asakusa kimono rental guide
              </Link>{" "}
              sets the shops side by side, and the{" "}
              <Link href="/guides/attractions/tokyo-subway-ticket" style={{ color: "var(--text)", fontWeight: 600 }}>
                Tokyo Subway Ticket guide
              </Link>{" "}
              covers which pass length fits.
            </>
          }
        />

        <BookingEsimCard />

        <EsimCtaTop />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What Does a Tokyo Skytree Ticket Include?</h2>
          <p className={styles.bodyText}>
            This page covers Skytree tickets, prices and booking; if you are still deciding which tower to climb,
            our guide to <Link href="/guides/attractions/tokyo-observation-decks">Tokyo observation decks</Link>{" "}
            sets Skytree against Shibuya Sky, Tokyo Tower and the free Tocho deck. Tokyo Skytree sells admission
            to two separate levels. <strong>Floor 350</strong> is the Tembo Deck,
            a three-storey observation level and the one included in every ticket. <strong>Floor 450</strong> is
            the Tembo Galleria, a sloping glass-walled skywalk that spirals up to the tower&apos;s highest
            accessible point — and it cannot be visited on its own.
          </p>
          <p className={styles.bodyText}>
            That two-tier structure is where most of the confusion comes from, because the two levels are priced
            differently depending on whether you buy them together online or separately on the day. The section
            below sets both routes side by side.
          </p>
        </section>

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>How Much Are Tokyo Skytree Tickets in 2026?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            An adult pays {yen(WEEKDAY.deck)} on most weekdays and {yen(WEEKEND.deck)} at weekends for the Tembo
            Deck (350 m), and {yen(WEEKDAY.combo)} / {yen(WEEKEND.combo)} for the combo that adds the Tembo Galleria
            (450 m); a child aged 6–14 pays half. Buying at the tower adds ¥500 per ticket. For how this compares
            with every other major ticket in Japan, see the{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices">Japan attraction ticket prices table</Link>.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Online, weekday", "Online, weekend / holiday", "On the day at the tower"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.weekday}</td>
                      <td className={styles.tdPrice}>{row.weekend}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sameDay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">official web-ticket site (date calendar)</a>{" "}
            and <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>. Prices are
            for December 2026 and January 2027; the ticket page lists &ldquo;from ¥1,800 / from ¥3,000&rdquo;, which
            on the calendar read 8 Dec applies to 3 Feb 2027 only. The ¥500 on-site service fee applies per ticket at the
            4th-floor counter and the ticket machines; the Tembo Galleria add-on carries no fee.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            What does a Skytree ticket cost on your date (Dec 2026 – Feb 2027)?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            A weekday is the cheapest: {yen(WEEKDAY.deck)} for the 350 m deck on most of them and{" "}
            {yen(WEEKDAY_LOW.deck)} on four, against {yen(PEAK.deck)} from 26 December to 3 January.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Dates", "Tembo Deck (350 m), adult", "Combo 350 m + 450 m, adult"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dateRows.map((row, i) => (
                    <tr key={row.dates} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.dates}</td>
                      <td className={styles.tdPrice}>{row.deck}</td>
                      <td className={styles.tdPrice}>{row.combo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_WEB_TICKET_URL}</a>.
            Online, date- and time-specified; child (6–14) half the adult price. February 2027 went on sale after
            29 Nov; on 8 Dec it ran from {yen(LOWEST.deck)} on 3 Feb to {yen(WEEKEND.deck)} at weekends and on 11 and 23 Feb.
          </p>
        </section>

        {/* Which ticket */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Which ticket</span>
          <h2 className={styles.sectionTitle}>Is the 450m Tembo Galleria Worth It? (350 vs 450)</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Only if height itself is the point: the combo costs ¥1,200 more than the Tembo Deck alone for an adult
            on any date ({yen(WEEKDAY.combo)} against {yen(WEEKDAY.deck)} on a weekday) and lifts you from 350 m to a glass ramp running 445–450 m, with the
            highest point at 451.2 m. If you are unsure, buy the combo online — adding 450 m on the day costs
            ¥1,400 and the official site says that sale can be suspended for capacity.
          </p>
          <div className={styles.tableWrap} style={{ marginBottom: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Tembo Deck (350 m)", "Tembo Galleria (450 m)"].map((h) => (
                      <th key={h || "item"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {floorRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.galleria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginBottom: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>{" "}
            (add-on and capacity note), the official web-ticket calendar (prices), the official Tembo Galleria
            floor page (heights, re-entry) and <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>{" "}
            (crowds). The official site publishes no visit length for either deck.
          </p>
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

        {/* Booking CTA — directly after the price table and the which-ticket choice */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>Picked your ticket?</strong> Klook sells the TOKYO SKYTREE timed admission with the 350 m +
              450 m combo on the same listing, with an English checkout and an e-ticket. Check the listing for
              your date&apos;s price and slots.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
              <KlookLink href={skytreeTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check TOKYO SKYTREE tickets on Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* The rest of the afternoon — the Asakusa-side bookings around the ticket above.
            Sits directly after the price table, the ticket choice and the Skytree CTA, because
            that is where a reader has just decided which ticket to buy and has the rest of
            the day still open. */}
        <KlookTripPrep
          label="Around the tower"
          heading="What Else the Oshiage Side of the Day Needs Booked"
          intro="A deck slot takes an hour or two, and the ticket above is the only part of it that has to be timed. These are the bookings the rest of that afternoon runs on — all on the same side of the river as the tower, and all on the same account as the ticket."
          items={aroundTowerItems}
        />

        {/* At the door */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>On the day</span>
          <h2 className={styles.sectionTitle}>Should You Buy Skytree Tickets Online or at the Door?</h2>
          <p className={styles.bodyText}>
            Online: the same ticket costs ¥500 more at the tower — {plusFee(WEEKDAY.deck)} instead of{" "}
            {yen(WEEKDAY.deck)} for the 350 m deck on a weekday — and the official site says the times available
            on the day depend on the day, with a possible queue at the 4th-floor counter and the ticket machines.
            The Tembo Galleria add-on is sold at machines inside the Tembo Deck, with no fee, and its sale can be
            suspended when the galleria is at capacity.
          </p>
        </section>

        {/* R05: Fast Skytree Ticket */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Fast ticket</span>
          <h2 className={styles.sectionTitle}>Do You Need a Fast Skytree Ticket (Priority Entry)?</h2>
          <p className={styles.bodyText}>
            No — there is none to buy. The official FAQ answers &ldquo;Are priority admission options
            available?&rdquo; with &ldquo;We do not offer priority admission&rdquo;, and the official timeline
            notes that the Fast Skytree Ticket, sold to foreign visitors from 19 February 2015, is currently not
            available for purchase. Klook still sells a 350 m + 450 m ticket under its old &ldquo;Fast
            Ticket&rdquo; product name; read it as a combo ticket and check the listing for what it includes.
          </p>
          <p className={styles.bodyText}>
            What does save time is the timed ticket itself: booked online, it skips the queue to buy at the 4th
            floor and the ¥500 fee. What it cannot skip is the crowd upstairs, which the official forecast puts
            at its peak from 17:00 to 19:00 every day and, at weekends, from 15:00 — so the slot you pick matters
            more than the ticket type.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_FAQ_URL} target="_blank" rel="noopener">{SKYTREE_FAQ_URL}</a>{" "}
            and <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a>.
          </p>
        </section>

        {/* Best time */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Timing</span>
          <h2 className={styles.sectionTitle}>What Time Is Best at Tokyo Skytree (Sunset) in December?</h2>
          <p className={styles.bodyText}>
            Book an entry around 15:30–16:00 on a weekday: Tokyo&apos;s sunset is {DEC_SUNSET.early} from 1 to 13
            December, {DEC_SUNSET.mid} on the 20th and {DEC_SUNSET.late} on the 31st (National Astronomical
            Observatory of Japan), and the official crowd forecast only reaches its peak from 17:00. On Fridays
            and weekends the 16:00 hour is already at the second-highest level, so take the earlier slot or go
            after 20:00 for the night view instead.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={NAOJ_DEC_SUNSET_URL} target="_blank" rel="noopener">{NAOJ_DEC_SUNSET_URL}</a>{" "}
            (sunset, Tokyo) and <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>.
            On 8 Dec 2026 the decks opened 10:00–22:00, last admission 21:00, per the{" "}
            <a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">official day-hours page</a>.
          </p>
          <p className={styles.bodyText}>
            The quietest hours in the official crowd forecast are 21:00 and, Tuesday to Thursday, 10:00; the
            busiest are 17:00–19:00 every day, when the sunset and early-evening slots fill. A weekday 16:00
            slot catches the light change before the peak — sunset was {HOURS_ON_CHECK.sunset} on 29 Nov 2026 on
            the official day-hours page — and weekends run busier from 11:00. If Skytree is one stop in a short stay, the{" "}
            <Link href="/guides/attractions/tokyo-2-day-itinerary">Tokyo 2-day itinerary</Link> pairs it with
            Asakusa on the same day — where an{" "}
            <Link href="/guides/attractions/asakusa-rickshaw-tour">Asakusa rickshaw tour</Link> from Kaminarimon
            runs 30 to 60 minutes before an evening slot here — and{" "}
            <Link href="/guides/attractions/things-to-do-tokyo">things to do in Tokyo</Link> lists what else
            needs a timed ticket.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", fontSize: "0.8rem", color: "var(--text-muted)", paddingTop: "0.5rem" }}>
                  Official TOKYO SKYTREE site (en.tokyo-skytree.jp: hours, ticket cancellation, crowd forecast,
                  access and floor pages), checked {CHECKED}.
                </caption>
                <thead>
                  <tr>
                    {["Item", "Official detail"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visitRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            When is Tokyo Skytree busiest?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            From 17:00 to 19:00, every day: the official forecast gives those hours its top level on Friday to
            Sunday and the level below it Monday to Thursday.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Hour", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun / hol."].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700 }}>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={7} style={{ fontSize: "0.88rem" }}>
                      Quietest at 21:00 and 10:00 (Tue–Thu); busiest 17:00–19:00; weekends busy from 11:00
                    </td>
                  </tr>
                  {CROWD_HOURS.map((row) => (
                    <tr key={row.hour}>
                      <td className={styles.tdProvider}>{row.hour}</td>
                      {row.levels.map((lv, i) => (
                        <td key={i} style={{ fontSize: "0.88rem", fontWeight: lv >= 5 ? 700 : undefined }}>{lv}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>.
            The official scale runs 1 (recommended), 2, 3, 5, 7 (congested) and is built from past crowding; it
            also names New Year, Golden Week and spring break as busier periods.
          </p>
        </section>

        {/* R05: Skytree vs Tokyo Tower, price only */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price check</span>
          <h2 className={styles.sectionTitle}>Tokyo Tower vs Skytree Price: Which Is Cheaper?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Tokyo Tower: its ¥1,500 Main Deck is {yen(WEEKDAY.deck - 1500)} cheaper than Skytree&apos;s 350 m deck on a weekday
            ({yen(WEEKDAY.deck)}) and {yen(WEEKEND.deck - 1500)} cheaper at weekends ({yen(WEEKEND.deck)}). Skytree is more than
            twice as high — 350 m against 150 m.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Tokyo Skytree", "Tokyo Tower"].map((h) => (
                      <th key={h || "item"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vsTowerRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.skytree}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.tower}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">official Skytree web-ticket calendar</a>{" "}
            and <a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>. For the free
            Tocho deck and Shibuya Sky as well, see the{" "}
            <Link href="/guides/attractions/tokyo-observation-decks">Tokyo observation decks comparison</Link>; for
            Tokyo Tower&apos;s own tickets, the <Link href="/guides/attractions/tokyo-tower-tickets">Tokyo Tower tickets guide</Link>.
          </p>
        </section>

        {/* vs other decks */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky vs Skytree: Which Deck Should You Buy?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Skytree is the altitude pick, at {yen(WEEKDAY.deck)} for the 350 m deck on a weekday. If what you actually want is the
            open-air Scramble Crossing sunset,{" "}
            <Link href="/guides/attractions/shibuya-sky-tickets">Shibuya Sky tickets</Link> are the better buy; if you
            want the cheapest paid deck and the latest entry,{" "}
            <Link href="/guides/attractions/tokyo-tower-tickets">Tokyo Tower tickets</Link> start at ¥1,500. To see
            Skytree from the water instead, a <Link href="/guides/attractions/tokyo-bay-cruise">Tokyo Bay cruise</Link>{" "}
            from Asakusa to Hinode Pier is ¥1,000 on the Tokyo Cruise water bus.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Deck", "Adult price", "Hours", "Sunset and night"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {towerRows.map((row, i) =>
                    i === 0 ? (
                      <tr key={row.deck} style={{ fontWeight: 700 }}>
                        <td className={styles.tdProvider}>{row.deck}</td>
                        <td colSpan={3} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      </tr>
                    ) : (
                      <tr key={row.deck}>
                        <td className={styles.tdProvider}>{row.deck}</td>
                        <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: Skytree {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">{SKYTREE_HOURS_URL}</a>;
            Tokyo Tower {SKYTREE_PRICES_CHECKED} —<a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>;
            SHIBUYA SKY prices {PRICES.shibuyaSky.checked} —{" "}
            <a href={PRICES.shibuyaSky.sourceUrl} target="_blank" rel="noopener">{PRICES.shibuyaSky.sourceUrl}</a>{" "}
            (hours from gotokyo.org, 14 Nov 2026).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            Still choosing a tower? The{" "}
            <Link href="/guides/attractions/tokyo-observation-decks">Tokyo observation decks comparison</Link>{" "}
            sets all of them side by side, free decks included — this page stays on buying the Skytree ticket.
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How Do You Book Tokyo Skytree Tickets?</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Getting there is the easy part: the tower sits on top of Tokyo Skytree Station and Oshiage, and
            Oshiage is a subway stop — so it is covered by the{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket">Tokyo Subway Ticket</Link> if you are carrying
            one. Our <Link href="/guides/transport/tokyo-transportation">guide to getting around Tokyo</Link>{" "}
            covers how the Metro and Toei networks fit together.
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            In the same building, <Link href="/guides/attractions/sumida-aquarium-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Sumida Aquarium</Link> is on the 5th and 6th floors of Tokyo Solamachi (¥2,700 for adults).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            From Tokyo Skytree Station, the limited express Ryomo reaches <Link href="/guides/attractions/tobu-zoo-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Tobu Zoo</Link> in from 35 minutes (¥2,300 for adults; winter illumination to 20:00).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Back in Asakusa, <Link href="/guides/attractions/asakusa-hanayashiki-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Asakusa Hanayashiki</Link> is 5 minutes on foot from the Tsukuba Express station (entry ¥1,600).
          </p>
        </section>
        <EsimCtaBottom />

        {/* C01 (8 Dec 2026): contextual link. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Booking Toyosu as well? <Link href="/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>teamLab Planets tickets by date</Link> cost an adult ¥3,600–¥5,800 on the official calendar for December 2026 to January 2027, and nothing is sold at the door.
          </p>
        </section>

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Tokyo Skytree Tickets: Common Questions</h2>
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
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>More questions</h3>
          <div className={styles.faqList}>
            {moreQuestions.map((item, i) => (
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
          heading="Book It With the Rest of the Day"
          intro="A Skytree slot takes an hour or two. These listings sit on the same Klook account as the ticket, so the rest of the day books in the same checkout."
          tours={[skytreeAquariumCombo, tokyoSightseeingBusTour, fujiHakoneDayTour]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/attractions/tokyo-bay-cruise" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 18h20l-2 3H4z" />
                  <path d="M4 18V8h16v10" />
                  <path d="M12 8V4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Bay Cruise (2026): Yakatabune vs the Symphony, Times and Prices</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/asakusa-kimono-rental" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3l4 4 4-4" />
                  <path d="M6 21V8l2-5M18 21V8l-2-5" />
                  <path d="M6 14h12" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Asakusa Kimono Rental (2026): Return Times, Hair Sets and Where to Photograph</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-observation-decks" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Observation Decks (2026): Best Observation Deck in Tokyo, Shibuya Sky vs Skytree</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-3-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo 3 Day Itinerary (2026): What to Book, and in What Order</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-tower-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l4 10h-8l4-10z" />
                  <line x1="12" y1="12" x2="12" y2="21" />
                  <line x1="6" y1="21" x2="18" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Tower Tickets (2026): Prices, Main Deck vs Top Deck &amp; How to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/shibuya-sky-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Shibuya Sky Tickets (2026): Price, Best Time &amp; How to Book</p>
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
            <Link href="/guides/attractions/warner-bros-studio-tour-tokyo-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 4l-9 9 2 2 9-9z" />
                  <path d="M5 19l2-6 4 4-6 2z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Warner Bros. Studio Tour Tokyo Tickets (2026): Prices &amp; How to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/mt-fuji-day-tour-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18l6-13 5 8 3-4 4 9z" />
                  <line x1="2" y1="21" x2="22" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Mt. Fuji Day Tour From Tokyo (2026): Which Tour, and What You Actually See</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/teamlab-planets-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Planets Tickets 2026: ¥3,600–¥5,800 Price by Date</p>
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
            <h2 className={styles.ctaBannerTitle}>Book before the counter charges you more</h2>
            <p className={styles.ctaBannerDesc}>
              Same-day tickets carry a ¥500 service fee per person. A date-specified ticket booked online skips
              both the fee and the queue — and Klook checks out in English on a foreign card.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={skytreeTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View Tokyo Skytree tickets on Klook →
              </KlookLink>
              <GygCompareButton slug="tokyo-skytree-tickets" listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
