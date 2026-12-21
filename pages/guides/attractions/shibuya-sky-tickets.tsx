import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { GygCompareButton } from "../../../components/GygCompare";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import KlookDeals from "../../../components/KlookDeals";
import NextBookingBlock from "../../../components/NextBookingBlock";
import {
  fujiHakoneDayTour,
  klookEsim,
  shibuyaAnnexGoKartTour,
  shibuyaFoodCultureWalkingTour,
  shibuyaSkyAnswerCards,
  shibuyaSkyDayTripPrep,
  shibuyaSkySameDayPrep,
  shibuyaSkyTicketUrl,
  tokyoSightseeingBusTour,
  type KlookTripPrepItem,
} from "../../../lib/klook-links";
import { gygShibuyaSky } from "../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import { PRICES, checkedLabel } from "../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import HotelStayBlock from "../../../components/HotelStayBlock";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";

// CTA link — Klook affiliate redirect, shared with the ticket price table.
const SHIBUYA_SKY_URL = shibuyaSkyTicketUrl;

// R01 (17 Nov 2026): the cards under the answer are now the Shibuya hotel search (6.5%), the
// Tokyo Subway Ticket (5%) and the Klook eSIM (20%), so the two lower blocks drop those rather
// than repeat them. The Shibuya go-kart, which was a top card from 14 Nov, moves into the
// "rest of the day" block below with its link unchanged.
// R10 (27 Nov 2026): the hotel card became the Shibuya night tour (6.5%), since HotelStayBlock
// directly under the cards already carries the hotels; the hotel search moves back into the
// "rest of the day" block through the same filter.
const inTopCards = (url: string) => shibuyaSkyAnswerCards.some((c) => c.url === url);
const sameDayPrep = shibuyaSkySameDayPrep.filter((item) => !inTopCards(item.url));
const goKartItem: KlookTripPrepItem = {
  label: shibuyaAnnexGoKartTour.title,
  ctaLabel: "Check the Shibuya go-kart →",
  url: shibuyaAnnexGoKartTour.url,
  why: "About an hour on public roads from the Shibuya Annex shop through Shibuya Crossing. It needs your home licence plus a 1949 Geneva IDP.",
};
// R05 (4 Dec 2026): the Shibuya food tour (6.5%) and the Klook eSIM (20%) sit directly under
// the "when do tickets go on sale" answer, so the food tour leaves the lower block.
const bookingPrep: KlookTripPrepItem[] = [
  {
    label: "Shibuya food and culture half-day walking tour",
    ctaLabel: "Check the Shibuya food walk →",
    url: shibuyaFoodCultureWalkingTour.url,
    why: "A daytime slot leaves the afternoon free in the streets under the deck: a half-day guided walk around Shibuya 109, Nonbei Yokocho and Miyashita Park, open to all ages.",
  },
  {
    label: "Klook Japan eSIM",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "The ticket is an e-ticket for a 20-minute entry window, and the rooftop's open or closed status is posted online on the day — data from the airport onwards keeps both on your phone.",
  },
];
const dayTripPrep = [
  ...shibuyaSkyDayTripPrep.filter((item) => !inTopCards(item.url) && item.url !== shibuyaFoodCultureWalkingTour.url),
  goKartItem,
];

// The headline figures below are owned by lib/attraction-prices.ts, which is also what
// /guides/attractions/japan-attraction-ticket-prices reads — one set of prices, two pages.
const P = PRICES.shibuyaSky;

/**
 * Rewritten 28 Oct 2026 for the exact phrase "shibuya sky tickets", which this page
 * ranked 4.6th for on Bing while sitting 32.8th on Google with 465 impressions and no
 * clicks over 28 days. The lead, the three tables below, the eight question headings and
 * the ten FAQ entries are all new; the Klook and GetYourGuide CTAs are unchanged.
 *
 * The rewrite also corrected the price. Every figure on this page is an official one,
 * read on 28 Oct 2026, and sourced per row:
 *
 *   shibuya-scramble-square.com   the operator's own release of 27 Feb 2025,           28 Oct 2026
 *     /assets/pdf/about/          "SHIBUYA SKY 入場チケットの改定について": for admission
 *     20250227scsq.pdf            from 1 April 2025, web tickets are ¥2,700 for a
 *                                 10:00–14:59 entry and ¥3,400 for 15:00–21:20, counter
 *                                 tickets ¥3,000 and ¥3,700; sales for a date open at
 *                                 00:00 two weeks before it; free cancellation up to the
 *                                 admission day.
 *   shibuya-scramble-square.com   the ticket page's own child rule — ¥1,200 for ages     28 Oct 2026
 *     /sky/ticket/                6–12 including 12-year-olds still in elementary
 *                                 school, sold at the 14th-floor counter only, and free
 *                                 admission for preschool children.
 *   gotokyo.org/en/spot/1749      the Tokyo Metropolitan Government's official tourism   28 Oct 2026
 *   gotokyo.org/jp/spot/1749      site, in both languages: "Open 10:00 to 22:30 (last
 *                                 admission is 21:20)", the same two-band prices, and
 *                                 "SHIBUYA SKY closes on New Year's Day, and it may
 *                                 temporarily close or have reduced hours on other days".
 *
 * The operator's own /sky/ticket/ page is client-rendered — an automated read returns the
 * navigation and nothing else — which is why the price rows cite the release that set
 * them and the government listing that still carries them, rather than the ticket page.
 * Nothing here is first-hand, and no Klook price appears anywhere.
 *
 * 11 Nov 2026 (task R09): answer-first lead, "Last checked" + source under every table,
 * the stay-length rule and a month-by-month sunset table. Re-read that day:
 *   shibuya-scramble-square.com/en/   "10:00-22:30 (Final admission: 21:20)"
 *   gotokyo.org/en/spot/1749          the same two-band prices, "There is no time limit, you
 *                                     can stay as long as you like", "People usually spend
 *                                     90 minutes", "directly connected to Shibuya Station",
 *                                     "No refunds will be given after entry"
 *   eco.mtk.nao.ac.jp/koyomi (NAOJ)   Tokyo sunset on the 15th of each month of 2026
 *
 * 17 Nov 2026 (task R01): title and H1 to "Shibuya Sky Tickets 2026: Price, Sunset Slots &
 * How to Book", an official-vs-Klook table, FAQPage cut to five questions (the rest stay on
 * the page without schema), and the cards under the answer changed to hotel / subway / eSIM.
 * Re-read that day:
 *   shibuya-scramble-square.com …/20250227scsq.pdf  adults are 12+; 6–11 ¥1,200 counter only;
 *                                     5 and under free; entry in 20-minute slots; sale from
 *                                     00:00 JST two weeks before; web tickets cancel free
 *                                     until the day before the visit, free on the day if the
 *                                     rooftop is closed at the slot; counter tickets cannot be
 *                                     cancelled. (The page used to say "up to the admission day".)
 *   gotokyo.org/en/spot/1749          the same prices, and "If adults' tickets are sold out
 *                                     online, they're also unavailable at the counter"
 *   klook.com/en-US/activity/70672    (search index) free cancellation before 23:59 JST the
 *                                     day before; rooftop-closure refund if claimed by 23:59
 *                                     JST that day; from 19 Nov 2026 the original passport of
 *                                     everyone in the booking, matching the details entered
 * The "official site rejects many foreign cards since July 2024" line could not be re-read
 * on an official page that day, so it is no longer stated as fact here.
 *
 * 27 Nov 2026 (task R10): question H2s for sunset sell-outs, same-day tickets and rooftop
 * weather closures; a Web / counter / Klook table; what a "slot" is, with a slot-by-slot
 * table. Re-read that day:
 *   …/20250227scsq.pdf                the same prices and sale rule; the rooftop and 46F outdoor
 *                                     area can close for rain, lightning, strong wind or heat;
 *                                     web tickets then cancel free on the day before entry, but
 *                                     not once a set time past the slot has gone; the 46F indoor
 *                                     gallery stays open; no re-entry after leaving
 *   shibuya-scramble-square.com/en/   "10:00 - 22:30 (Final admission: 21:20)"
 *   gotokyo.org/en/spot/1749          the same prices; sunset "is usually a popular time, make
 *                                     sure to leave some extra time for the queue"
 *   klook.com …/activity/70672        (search index) free cancellation before 23:59 JST the day
 *                                     before; date and time cannot be changed; passport at entry
 * Neither the operator nor Klook publishes how far ahead sunset slots sell out, so the page
 * states only the earliest moment they can be bought.
 *
 * 4 Dec 2026 (task R05): title to "SHIBUYA SKY Tickets 2026: Price, Booking Time & Sunset
 * Slots", question H2s for the sale time, same-day tickets, the December sunset slot and
 * weather closures, and a December sunset table. Re-read that day:
 *   …/20250227scsq.pdf                sale from 00:00 JST two weeks before the date; web tickets
 *                                     cancel free until the day before; rooftop-closure free
 *                                     cancellation on the day up to entry; counter tickets none
 *   shibuya-scramble-square.com/sky/ticket/ (JS bundle)  web ¥2,700 / ¥3,400, counter ¥3,000 /
 *                                     ¥3,700, child ¥1,200 counter only; "2週間先の日付まで販売";
 *                                     adult tickets sold out online = sold out at the counter, but
 *                                     cancelled tickets can reopen a sold-out slot; children's
 *                                     tickets are sold at the counter even when sold out; the
 *                                     rooftop can close for strong wind, rain, snow, approaching
 *                                     thunderclouds, photochemical smog or extreme heat
 *   eco.mtk.nao.ac.jp/koyomi (NAOJ)   Tokyo sunset, December 2026: 16:28 (1–13 Dec) to 16:37 (30–31)
 */
const CHECKED = checkedLabel(P.checked);
const LAST_CHECKED = "2026-12-04";
const OFFICIAL_URL = "https://www.shibuya-scramble-square.com/sky/ticket/";
const RELEASE_URL = "https://www.shibuya-scramble-square.com/assets/pdf/about/20250227scsq.pdf";
const GOTOKYO_URL = "https://www.gotokyo.org/en/spot/1749/index.html";
const NAOJ_URL = "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1311.html";
const NAOJ_DEC_URL = "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html";

/** R05: Tokyo sunset in December 2026 (NAOJ, daily table) and the entry window 30–60 min before it. */
const decemberRows = [
  { dates: "1–13 December", sunset: "16:28", entry: "15:30–16:00" },
  { dates: "14–19 December", sunset: "16:29–16:30", entry: "15:30–16:00" },
  { dates: "20–25 December (Christmas)", sunset: "16:31–16:33", entry: "15:35–16:00" },
  { dates: "26–31 December", sunset: "16:34–16:37", entry: "15:40–16:05" },
];
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;

/** Tokyo sunset on the 15th of each month, 2026 (NAOJ). Every one falls in the ¥3,400 band. */
const sunsetRows = [
  { month: "January", sunset: "16:50" },
  { month: "February", sunset: "17:22" },
  { month: "March", sunset: "17:48" },
  { month: "April", sunset: "18:14" },
  { month: "May", sunset: "18:39" },
  { month: "June", sunset: "18:58" },
  { month: "July", sunset: "18:57" },
  { month: "August", sunset: "18:31" },
  { month: "September", sunset: "17:49" },
  { month: "October", sunset: "17:06" },
  { month: "November", sunset: "16:35" },
  { month: "December", sunset: "16:29" },
];

/** What each ticket costs, by entry time and by where you buy it. */
const priceRows = [
  { ticket: "Adult & junior/senior high school (12+), entering 10:00–14:59", online: "¥2,700", counter: "¥3,000" },
  { ticket: "Adult & junior/senior high school (12+), entering 15:00–21:20 — every sunset slot", online: "¥3,400", counter: "¥3,700" },
  {
    ticket: "Elementary school, ages 6–11 (including 12-year-olds still in elementary school)",
    online: "Not sold online",
    counter: "¥1,200",
  },
  { ticket: "Age 5 and under (including 6-year-olds not yet in school)", online: "Free", counter: "Free" },
];

/** Official site vs Klook, as each one publishes it. No Klook price, for the usual reason. */
const sellerRows = [
  {
    what: "Adult price",
    official: "¥2,700 (10:00–14:59) / ¥3,400 (15:00–21:20); the counter is ¥300 more",
    klook: "Shown in your own currency at checkout — not quoted here",
  },
  {
    what: "Language",
    official: "English version of the operator's site",
    klook: "English listing, checkout and e-ticket on your Klook account",
  },
  {
    what: "Payment",
    official: "Card on the operator's ticket site",
    klook: "Payment methods Klook offers at checkout — a second route if a card or slot fails on the official site",
  },
  {
    what: "When a date opens",
    official: "00:00 JST, two weeks before the date, in 20-minute entry slots",
    klook: "The listing states the same: each date released at 00:00 JST two weeks ahead",
  },
  {
    what: "Sunset slots",
    official: "First to sell out; if adult tickets are sold out online, the counter has none either",
    klook: "Shows its own availability per slot — check both when a sunset slot has gone on one",
  },
  {
    what: "Free cancellation",
    official: "Web tickets until the day before the visit; on the day too if the rooftop is closed at your slot. Counter tickets: none",
    klook: "Until 23:59 JST the day before; refund if the rooftop is closed at your slot and you claim by 23:59 JST that day",
  },
  {
    what: "ID at entry",
    official: "A ticket for a set date and entry time; resale is prohibited",
    klook: "From 19 Nov 2026: the original passport of everyone in the booking, matching the details entered",
  },
];

/** Hours, last admission and closures — the part that decides which band you pay. */
const hoursRows = [
  { what: "Opening hours", detail: "10:00–22:30" },
  { what: "Last admission", detail: "21:20" },
  { what: "Time limit", detail: "None — stay as long as you like; most visitors spend about 90 minutes" },
  { what: "Getting there", detail: "Directly connected to Shibuya Station" },
  { what: "Cheaper band", detail: "Entry from 10:00 to 14:59" },
  { what: "Dearer band", detail: "Entry from 15:00 to 21:20 — the band every sunset slot falls in" },
  {
    what: "Closed",
    detail: "New Year's Day. Temporary closures and shortened hours are possible on other days",
  },
];

/** The booking window, the counter and the cancellation terms. */
const bookingRows = [
  {
    q: "When does a date go on sale?",
    a: "At 00:00 Japan time, two weeks before the admission date. The 27 February 2025 release moved it to that moment specifically to make the window predictable.",
  },
  {
    q: "Can I cancel?",
    a: "Web tickets cancel free until the day before your visit, and on the day itself if the rooftop is closed at your entry time. Counter tickets cannot be cancelled. A reseller sets its own terms — Klook's listing states free cancellation until 23:59 JST the day before.",
  },
  {
    q: "Is there a ticket at the door?",
    a: "Yes, while slots last — the 14th-floor counter sells at ¥3,000 for an entry before 15:00 and ¥3,700 from 15:00. But if adult tickets are sold out online, the counter has none either, so it is a fallback rather than a plan.",
  },
  {
    q: "What is counter-only?",
    a: "Child tickets. Ages 6–11 (and 12-year-olds still in elementary school) are ¥1,200 and are sold at the 14th-floor counter on the day, not online — so a family booking online buys adult tickets and pays for the children on arrival.",
  },
];

/** R10: the three ways to buy, as one row each — price, when it opens, cancellation. */
const ticketTypeRows = [
  {
    type: "Web ticket (official site)",
    price: "¥2,700 (10:00–14:59) / ¥3,400 (15:00–21:20)",
    opens: "00:00 JST, two weeks before the date",
    cancel: "Free until the day before; on the day, up to entry, if the rooftop is closed at your slot",
  },
  {
    type: "14F counter (on the day)",
    price: "¥3,000 / ¥3,700; ages 6–11 ¥1,200 (counter only)",
    opens: "On the day, only for slots still unsold — none if adult tickets are sold out online",
    cancel: "Cannot be cancelled",
  },
  {
    type: "Klook (activity 70672)",
    price: "Shown in your own currency at checkout",
    opens: "The listing states 00:00 JST, two weeks ahead",
    cancel: "Free before 23:59 JST the day before; rooftop-closure refund if claimed by 23:59 JST that day",
  },
];

/** R10: the three parts of the day a slot can fall in. Demand is relative, not a count. */
const slotRows = [
  {
    slot: "Daytime (10:00–14:59)",
    price: "¥2,700",
    demand: "The lower-demand band; the easiest to get at short notice",
    pick: "Price, and the clearest long view (Mt. Fuji on a dry, clear day)",
  },
  {
    slot: "Sunset (entry 30–60 min before sunset)",
    price: "¥3,400",
    demand: "The popular slot — leave extra time for the queue at entry",
    pick: "Daylight, golden hour and the city lights in one visit — book at release",
  },
  {
    slot: "Night (after sunset, last entry 21:20)",
    price: "¥3,400",
    demand: "Lower demand than sunset, same price band",
    pick: "The lit-up crossing and skyline; the fallback when sunset has gone",
  },
];

const deckRows = [
  {
    deck: "Shibuya Sky",
    height: "~229 m (rooftop)",
    highlight: "Open-air rooftop directly above the Scramble Crossing — the iconic Tokyo shot",
    price: `${P.adult} online (${P.atDoor} counter)`,
    area: "Shibuya Station",
  },
  {
    deck: "Tokyo Skytree",
    height: "350 m & 450 m decks (634 m tower)",
    highlight: "Highest views, glass-floor section; Mt. Fuji visible on clear days",
    price: `${PRICES.tokyoSkytree.adult} (Floor 350)`,
    area: "Oshiage, near Asakusa",
  },
  {
    deck: "Tokyo Tower",
    height: "~150 m & ~250 m decks (332 m tower)",
    highlight: "Retro 1958 landmark; Top Deck tour for the higher level",
    price: `${PRICES.tokyoTower.adult} Main Deck`,
    area: "Shiba-koen / Akabanebashi",
  },
  {
    deck: "Tokyo Metropolitan Gov. Building (Tocho)",
    height: "~202 m",
    highlight: "Free admission; great-value city panorama with no ticket",
    price: PRICES.tochoDeck.adult,
    area: "Shinjuku",
  },
];

const whoFor = [
  {
    title: "Go for sunset if…",
    desc: "You want the iconic shot and you can plan ahead. Sunset falls inside the ¥3,400 band whichever month you visit, so the only thing you are trading is availability — and these are the slots that go first. Aim to enter 30–60 minutes before sunset to catch daylight, golden hour and the city lighting up in one visit.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 18a5 5 0 0 0-10 0" />
        <line x1="12" y1="2" x2="12" y2="9" />
        <line x1="4.2" y1="10.2" x2="5.6" y2="11.6" />
        <line x1="1" y1="18" x2="3" y2="18" />
        <line x1="21" y1="18" x2="23" y2="18" />
        <line x1="18.4" y1="11.6" x2="19.8" y2="10.2" />
        <line x1="2" y1="22" x2="22" y2="22" />
      </svg>
    ),
  },
  {
    title: "Go before 15:00 if…",
    desc: "Price matters more than the light. An entry from 10:00 to 14:59 is ¥2,700 against ¥3,400 — ¥700 less for the same rooftop — and the earlier bands are the easiest to get at short notice. On a clear, dry day the daytime view reaches furthest, Mt. Fuji included.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    ),
  },
  {
    title: "Go late if…",
    desc: "You are after the neon cityscape and sunset has gone. Late slots sit in the same ¥3,400 band as sunset but are usually the last to sell, and last admission is 21:20 with the deck open until 22:30 — a solid rescue when your date opened two weeks ago and the golden hour is already taken.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
];

/**
 * Rooftop rules, from the operator's own ticket FAQ as carried in its search index on
 * 6 Nov 2026: the live page renders client-side and an automated read returns nothing.
 * No locker fee is printed because that source gives none.
 */
const RULES_CHECKED = "6 Nov 2026";
const ruleRows = [
  { item: "Not allowed on the rooftop", detail: "Bags, rucksacks, umbrellas and selfie sticks. Store them in the lockers on 46F before you go up." },
  { item: "Allowed", detail: "Phones and pocketable cameras." },
  { item: "Tripods and monopods", detail: "Indoors on 46F only, and staff may ask you to stop at busy times. They are prohibited on the rooftop and on other floors." },
  { item: "Bad weather", detail: "The rooftop can close without notice when the weather turns, while the indoor floors stay open. Check the terms on your own ticket before you book." },
];

const steps = [
  {
    title: "Count back two weeks from your date",
    desc: "A date goes on sale at 00:00 Japan time exactly two weeks ahead. Put that moment in your calendar in your own time zone before you do anything else — it is the single thing that decides whether sunset is available to you at all.",
  },
  {
    title: "Decide your band before you look at slots",
    desc: "Entry before 15:00 is ¥2,700, entry from 15:00 is ¥3,400. Sunset and night are both in the dearer band, so there is no cheap sunset — pick the light you want, then the time.",
  },
  {
    title: "Book online rather than at the counter",
    desc: "Online is ¥300 less than the 14th-floor counter at either band, and it is the only way to hold a slot in advance. Child tickets are the exception: ages 6–12 are sold at the counter on the day.",
  },
  {
    title: "Keep Klook as the second checkout",
    desc: "If the official checkout declines your card or your slot has gone there, Klook sells the same timed ticket in English and states free cancellation until 23:59 JST the day before. For visits from 19 Nov 2026 its listing asks everyone in the booking to bring the original passport whose details were entered.",
  },
  {
    title: "Arrive 30–60 minutes before your slot if it is sunset",
    desc: "Give yourself time to clear the entrance, store loose items in the lockers (the rooftop is open-air and windy) and get into position before the light turns.",
  },
];

/** The five questions in the FAQPage schema (R01, 17 Nov 2026; R10, 27 Nov 2026; R05, 4 Dec 2026). */
const faqItems = [
  {
    q: "How much are SHIBUYA SKY tickets?",
    a: `An adult ticket (age 12 and over) is ¥2,700 online or ¥3,000 at the 14th-floor counter for an entry between 10:00 and 14:59, and ¥3,400 online or ¥3,700 at the counter for an entry from 15:00 to 21:20 — booking online saves ¥300 either way. Ages 6–11 are ¥1,200 at the counter only, and children aged 5 and under enter free. Those prices have applied since 1 April 2025 under Shibuya Scramble Square's own ticket revision, re-checked on ${LAST_CHECKED}.`,
  },
  {
    q: "When do SHIBUYA SKY tickets go on sale?",
    a: `At 00:00 Japan time exactly two weeks before the admission date, in 20-minute entry slots, under the operator's own release (re-checked ${LAST_CHECKED}). That is 15:00 the previous day in London (GMT) and 10:00 the previous morning in New York (EST). Sunset slots are the ones in demand, so be at the checkout at that moment; Klook's listing states the same release time.`,
  },
  {
    q: "Can I buy SHIBUYA SKY tickets on the day?",
    a: `Yes, while slots last: the 14th-floor counter sells adult tickets at ¥3,000 before 15:00 and ¥3,700 from 15:00, and any slot still unsold online can be booked on the day for ¥300 less. But if adult tickets are sold out online, the counter is sold out too — a sold-out slot reopens only if someone cancels — and counter tickets cannot be cancelled. Children's tickets are still sold at the counter on a sold-out day. Re-checked ${LAST_CHECKED} on the official ticket page.`,
  },
  {
    q: "What time is the SHIBUYA SKY sunset slot in December?",
    a: `Tokyo's sunset in December 2026 is between 16:28 (1–13 December) and 16:37 (30–31 December), per the National Astronomical Observatory of Japan, so the sunset slot is an entry around 15:30–16:00 — 30 to 60 minutes before sunset, in the ¥3,400 band. Around Christmas (20–25 December) sunset is 16:31–16:33. SHIBUYA SKY is closed on 1 January. Checked ${LAST_CHECKED}.`,
  },
  {
    q: "Is the SHIBUYA SKY rooftop closed in bad weather, and what happens to my ticket?",
    a: `It can be: the operator closes the open-air rooftop for strong wind, rain, snow, approaching thunderclouds, photochemical smog or extreme heat, while the 46F indoor gallery stays open. If the rooftop is closed at your entry time, an official web ticket can be cancelled free on the day, up to entry — not once a set time past your slot has gone; counter tickets cannot be cancelled. Klook refunds a rooftop closure if you claim by 23:59 JST that day. Re-checked ${LAST_CHECKED}.`,
  },
];

/** Further questions, shown on the page but kept out of the FAQPage schema. */
const moreFaqItems = [
  {
    q: "When do Shibuya Sky sunset slots sell out?",
    a: `Shibuya Scramble Square does not publish a sell-out time, but no slot can be bought earlier than 00:00 Japan time exactly two weeks before the date, and sunset is the slot in demand — so book it at that moment. Every sunset entry is in the ¥3,400 band, from 16:29 sunset in mid-December to 18:58 in mid-June (NAOJ 2026). If the slot has gone on the official site, check Klook, which shows its own availability. Re-checked ${LAST_CHECKED}.`,
  },
  {
    q: "Is Shibuya Sky worth it?",
    a: "If you want the open-air rooftop 229 m above the Scramble Crossing, yes — no other Tokyo deck looks straight down on it. It costs ¥2,700 before 15:00 or ¥3,400 from 15:00 online, with no time limit inside. If the budget matters more than the crossing, the Tokyo Metropolitan Government Building decks in Shinjuku are free, and Tokyo Skytree is the pick for sheer height.",
  },
  {
    q: "What time is Shibuya Sky open, and when is last admission?",
    a: `Shibuya Sky is open 10:00 to 22:30 with last admission at 21:20, on the Tokyo Metropolitan Government's official tourism listing read on ${CHECKED}. It closes on New Year's Day and may close temporarily or run shortened hours on other days. The hours matter for the price as well as the plan: the ¥2,700 band ends at 14:59 and everything from 15:00 to the 21:20 cut-off is ¥3,400.`,
  },
  {
    q: "How long can you stay at Shibuya Sky?",
    a: `As long as you like: Shibuya Sky has no time limit once you are inside, and most visitors spend about 90 minutes there, according to the Tokyo Metropolitan Government's official tourism listing read on ${LAST_CHECKED}. Your ticket fixes only the time you enter, and the deck closes at 22:30. No refund is given after entry, and the open-air rooftop can close in bad weather.`,
  },
  {
    q: "Do you need to book Shibuya Sky in advance?",
    a: "For sunset, yes — treat it as the whole decision. For a daytime or late slot, usually not, but booking still saves ¥300 a head against the counter and removes the risk that your preferred time has gone. The counter on the 14th floor does sell on the day, so a visit is not impossible without a booking; what you cannot do on the day is choose when you go up.",
  },
  {
    q: "Which Shibuya Sky time slot sells out first?",
    a: "Sunset, and by a wide margin — it is the one slot that delivers daylight, golden hour and the night cityscape in a single visit, and in Tokyo it moves from 16:29 in mid-December to 18:58 in mid-June (NAOJ, 2026), so the slot in demand changes month by month. Daytime bands are the most relaxed. Late evening is the usual fallback: same ¥3,400 band, far less competition, and the city lit up instead of the horizon.",
  },
  {
    q: "Can I cancel or change a Shibuya Sky ticket?",
    a: `Web tickets bought from the operator cancel free until the day before your visit, and on the day if the rooftop is closed at your entry time; counter tickets cannot be cancelled, and the date and time cannot be changed — you cancel and rebook. Klook's listing states free cancellation until 23:59 JST the day before. Both re-checked ${LAST_CHECKED}.`,
  },
  {
    q: "Can I buy Shibuya Sky tickets with a foreign credit card?",
    a: "Try the official site first; if the checkout declines your card, Klook sells the same timed ticket with an English checkout and e-ticket and states free cancellation until 23:59 JST the day before. For visits from 19 Nov 2026, Klook's listing asks everyone in the booking to bring the original passport whose details were entered.",
  },
  {
    q: "How high is Shibuya Sky and what will you see?",
    a: "Shibuya Sky is a rooftop observation deck about 229 metres above Shibuya, across open-air and indoor areas. From the top you get a 360-degree view over the Shibuya Scramble Crossing, Tokyo's skyline and — on clear days — Mt. Fuji. The open-air rooftop is the highlight, so dress for wind and check the weather before you go.",
  },
  {
    q: "Shibuya Sky vs Skytree — which should you pick?",
    a: `Shibuya Sky is the experience and the photo: an open-air rooftop ~229 m above the Scramble Crossing, best at sunset, at ¥2,700 before 15:00 or ¥3,400 after. Tokyo Skytree is altitude and reach: decks at 350 m and 450 m, a glass-floor section and far-distance views, from ${PRICES.tokyoSkytree.adult} for Floor 350. Choose Shibuya Sky for the crossing shot and the atmosphere, Skytree for the highest, widest panorama.`,
  },
  {
    q: "Are there any free observation decks in Tokyo?",
    a: `Yes. The Tokyo Metropolitan Government Building (Tocho) in Shinjuku has decks at about 202 m that are free to enter — the best no-cost city view in Tokyo, and a sensible swap if ¥3,400 at sunset is not where you want the budget to go. Hours and deck availability vary, so confirm before you go.`,
  },
  {
    q: "Can I take a bag up to the Shibuya Sky rooftop?",
    a: `No. Bags, rucksacks, umbrellas and selfie sticks are not allowed on the rooftop and go in the lockers on 46F first; phones and pocketable cameras are fine. Tripods and monopods can be used indoors on 46F only, and staff may stop that at busy times. From the operator's ticket FAQ as indexed on ${RULES_CHECKED}.`,
  },
  {
    q: "Can you see Mt. Fuji from Shibuya Sky?",
    a: "On a clear day, yes — though Tokyo Skytree offers the better chance thanks to its height. Visibility is weather-dependent and tends to be best in the cooler, drier months and early in the day, which is an argument for the ¥2,700 daytime band if Fuji is the reason you are going up. There is never a guarantee on any given day.",
  },
];

const TITLE = "SHIBUYA SKY Tickets 2026: Price, Booking Time & Sunset Slots";
const DESCRIPTION =
  "SHIBUYA SKY tickets: ¥2,700 online before 15:00, ¥3,400 from 15:00 (+¥300 at the counter). Booking opens 00:00 JST 2 weeks ahead; sunset slots go first.";

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/shibuya-sky-tickets") } });

export default function ShibuyaSkyTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/shibuya-sky-tickets" />
        {hreflangLinks("/guides/attractions/shibuya-sky-tickets")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/shibuya-sky-tickets" />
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
              route: "/guides/attractions/shibuya-sky-tickets",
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
                { "@type": "ListItem", position: 4, name: "Shibuya Sky Tickets", item: "https://www.japan-travel-kit.com/guides/attractions/shibuya-sky-tickets" },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: "/guides/attractions/shibuya-sky-tickets",
              name: "SHIBUYA SKY admission ticket",
              description: DESCRIPTION,
              brand: "SHIBUYA SKY",
              currency: "JPY",
              lowPrice: 1200,
              highPrice: 3700,
              offerCount: 5,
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
          <span className={styles.breadCurrent}>Shibuya Sky Tickets</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            SHIBUYA SKY Tickets 2026: <br />Price, Booking Time &amp; Sunset Slots
          </h1>
          <p className={styles.heroSubtitle}>
            Tokyo&apos;s best rooftop view — 229 metres above the Scramble Crossing. Two price bands, a
            two-week booking window, and one slot that actually sells out.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices, checked", "Sunset booking window", "vs Skytree & Tokyo Tower"].map((t) => (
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

        {/* Lead paragraph — the whole answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>SHIBUYA SKY tickets cost an adult ¥2,700 online or ¥3,000 at the 14th-floor counter for an
            entry from 10:00 to 14:59, and ¥3,400 online or ¥3,700 at the counter from 15:00 to 21:20.</strong>{" "}
            <strong>Booking for each date opens at 00:00 Japan time exactly two weeks before it</strong>, in
            20-minute entry slots; sunset is the slot in demand, and once adult tickets are sold out online the
            counter has none either, so a sunset entry is booked the moment its date opens. Klook sells the same
            timed ticket in English with free cancellation until 23:59 JST the day before, against the official
            web ticket&apos;s free cancellation until the day before the visit — both checked on {LAST_CHECKED}.
          </p>
          <p className={styles.bodyText}>
            Ages 6–11 are ¥1,200 at the counter only, and children aged 5 and under enter free. Shibuya Sky
            is open 10:00–22:30 (last admission 21:20), has no time limit inside, and most visitors spend about
            90 minutes. Prices are Shibuya Scramble Square&apos;s own ticket revision of 27 February 2025;
            prices, the sale window and cancellation terms were re-checked on {LAST_CHECKED} against that
            release, the Tokyo Metropolitan Government&apos;s tourism listing and Klook&apos;s SHIBUYA SKY
            listing.
          </p>
          <p className={styles.bodyText}>
            Still deciding between decks? The{" "}
            <Link href="/guides/attractions/tokyo-observation-decks" style={{ color: "var(--red)", fontWeight: 600 }}>
              Shibuya Sky vs Skytree
            </Link>{" "}
            comparison puts SHIBUYA SKY, Tokyo Skytree, Tokyo Tower and the free Tokyo Metropolitan Government
            Building side by side, with what to do if your slot is sold out.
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
                <p className={styles.verdictStatLabel}>Price (online)</p>
                <p className={styles.verdictStatValue}>¥2,700 / ¥3,400 adult</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Hours</p>
                <p className={styles.verdictStatValue}>10:00–22:30, last entry 21:20</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>On sale</p>
                <p className={styles.verdictStatValue}>00:00 JST, 2 weeks ahead</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Sells out</p>
                <p className={styles.verdictStatValue}>Sunset slots, first</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> book online (¥300 under the counter at both bands) and, if you want
              sunset, book it the minute your date opens two weeks out — on the official site or on Klook,
              which checks out in English and states free cancellation until 23:59 JST the day before.
            </p>
            {/* The Klook CTA is unchanged; GetYourGuide sells the same rooftop and sits beside it. */}
            {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
            <KlookDeals ids={["code-yearendjpatt5"]} />
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.verdictBtn}>
                Check Shibuya Sky Tickets →
              </KlookLink>
              <GygCompareButton slug="shibuya-sky-tickets" listing={gygShibuyaSky} />
            </div>
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            <NextBookingBlock region="tokyo" />
          </div>
        </div>

        {/* R01: the 6.5% / 5% / 20% bookings of the same day, directly under the 2% ticket CTA.
            P01 (6 Dec 2026): first card is now TOKYO SKYTREE (5%), the same view-ticket search. */}
        <KlookSameDayCards
          heading="Book the Rest of Your Shibuya Day"
          cards={shibuyaSkyAnswerCards}
          footnote={
            <>
              For the bed, see{" "}
              <Link href="/guides/attractions/where-to-stay-in-tokyo" style={{ color: "var(--text)", fontWeight: 600 }}>
                where to stay in Tokyo
              </Link>
              ; whether the pass pays off is worked out in the{" "}
              <Link href="/guides/attractions/tokyo-subway-ticket" style={{ color: "var(--text)", fontWeight: 600 }}>
                Tokyo Subway Ticket guide
              </Link>
              .
            </>
          }
        />

        {/* P01 (4 Dec 2026): Simbye-first eSIM row before the first H2 (the hotel block's), the same slot as BookingEsimCard on ko/zh-tw/zh-cn/th. */}
        <EsimCtaTop />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="tokyo" areas={["shibuya", "shinjuku", "tokyoStation", "ueno"]} />

        {/* jtk-20261217-P01 (17 Dec 2026): Japan Wireless eSIM (JTK10) at the end of the first H2 section, below the Klook CTA. */}
        <ArrivalQuickBlock placement="attraction-esim-h2" lead="Tickets on your phone need data at the gate:" />

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Are Shibuya Sky Tickets?</h2>
          <p className={styles.bodyText}>
            ¥2,700 for an adult entering before 15:00, ¥3,400 from 15:00 — and ¥300 more on each if you buy at
            the counter instead of online. That two-band structure is the thing most guides still get wrong:
            there has been no single Shibuya Sky price since 1 April 2025, when Shibuya Scramble Square split
            admission by entry time.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Web (advance)", "14F counter"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={{ fontSize: "0.9rem" }}>
                      <strong>Bottom line: book sunset slots at 00:00 JST two weeks ahead, on the official site or Klook.</strong>{" "}
                      Online is ¥300 under the counter at both bands.
                    </td>
                  </tr>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.online}</td>
                      <td className={styles.tdPrice}>{row.counter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            In force for admission from 1 April 2025 under Shibuya Scramble Square&apos;s own release,
            &ldquo;SHIBUYA SKY 入場チケットの改定について&rdquo; of 27 February 2025, which also sets the age bands and the
            counter-only child ticket. Confirm at booking — these figures sit alongside every other attraction
            in our{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              Japan attraction ticket prices table
            </Link>
            , which carries the check date for each one.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sources:{" "}
            <a href={RELEASE_URL} target="_blank" rel="noopener" style={sourceLink}>Shibuya Scramble Square release (PDF)</a>
            {" "}and{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>shibuya-scramble-square.com/sky/ticket/</a>
            {" "}(operator), and{" "}
            <a href={GOTOKYO_URL} target="_blank" rel="noopener" style={sourceLink}>gotokyo.org</a>
            {" "}(Tokyo Metropolitan Government), which carries the same prices.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Check Shibuya Sky ticket slots →
            </KlookLink>
          </div>
        </section>

        {/* R01: official site vs Klook — the choice an AI answer does not make for the reader. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Where to buy</span>
          <h2 className={styles.sectionTitle}>Should You Buy Shibuya Sky Tickets Online, at the Counter or on Klook?</h2>
          <p className={styles.bodyText}>
            Online, on the official site or Klook: both sell the same 20-minute timed entry from 00:00 JST two weeks
            ahead and both cancel free until the day before, while the counter costs ¥300 more and cannot be
            cancelled. The official site gives you the published ¥2,700 / ¥3,400 price; Klook is the English
            checkout to fall back on when a card or a sunset slot fails on the official site.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket type", "Adult price", "On sale", "Cancellation"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={{ fontSize: "0.9rem" }}>
                      <strong>Bottom line: buy online (official site or Klook) at 00:00 JST two weeks ahead — the counter is ¥300 more, sells only what is left and cannot be cancelled.</strong>
                    </td>
                  </tr>
                  {ticketTypeRows.map((row) => (
                    <tr key={row.type}>
                      <td className={styles.tdProvider}>{row.type}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.opens}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cancel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Web and counter rows:{" "}
            <a href={RELEASE_URL} target="_blank" rel="noopener" style={sourceLink}>Shibuya Scramble Square release (PDF)</a>
            {" "}and{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>shibuya-scramble-square.com/sky/ticket/</a>
            ; the counter sell-out rule from{" "}
            <a href={GOTOKYO_URL} target="_blank" rel="noopener" style={sourceLink}>gotokyo.org</a>
            . Klook row: Klook&apos;s own SHIBUYA SKY listing.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Side by side, point by point:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Official site", "Klook"].map((h) => (
                      <th key={h || "blank"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={{ fontSize: "0.9rem" }}>
                      <strong>Bottom line: try the official site at 00:00 JST two weeks ahead; if the sunset slot or your card fails, check Klook.</strong>
                    </td>
                  </tr>
                  {sellerRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.official}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.klook}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Official column:{" "}
            <a href={RELEASE_URL} target="_blank" rel="noopener" style={sourceLink}>Shibuya Scramble Square release (PDF)</a>
            {" "}and{" "}
            <a href={GOTOKYO_URL} target="_blank" rel="noopener" style={sourceLink}>gotokyo.org</a>
            ; official ticket page:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>shibuya-scramble-square.com/sky/ticket/</a>
            . Klook column: Klook&apos;s own SHIBUYA SKY listing (activity 70672). Child tickets (ages 6–11) are
            sold at the 14th-floor counter only, whichever way the adults book.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Check Shibuya Sky tickets on Klook →
            </KlookLink>
            <GygCompareButton slug="shibuya-sky-tickets" listing={gygShibuyaSky} />
          </div>
        </section>

        {/* Klook, directly under the price table: what the same day needs booking. The
            Shibuya Sky ticket CTAs are unchanged — this adds the 5 / 6.5 / 20% bands. */}
        <KlookTripPrep
          label="Book for the same day"
          heading="What to Book Alongside Your Shibuya Sky Ticket"
          intro="A Shibuya Sky slot is about an hour of one day. These four are what that same day usually needs as well — the daytime before it, the rides in between, data on your phone and the trip in from the airport."
          items={sameDayPrep}
        />

        {/* Q2 — hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Hours</span>
          <h2 className={styles.sectionTitle}>What Time Is Shibuya Sky Open, and When Is Last Admission?</h2>
          <p className={styles.bodyText}>
            10:00 to 22:30, with last admission at 21:20. The hours are also the price: 14:59 is the last entry
            in the ¥2,700 band, and everything from 15:00 to the cut-off is ¥3,400 — so the question
            &ldquo;what time shall we go?&rdquo; is a ¥700 question before it is a daylight one.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Shibuya Sky"].map((h) => (
                      <th key={h || "blank"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Hours and last admission:{" "}
            <a href="https://www.shibuya-scramble-square.com/en/" target="_blank" rel="noopener" style={sourceLink}>shibuya-scramble-square.com</a>
            {" "}(operator). Time limit, typical stay, access and the New Year&apos;s Day closure:{" "}
            <a href={GOTOKYO_URL} target="_blank" rel="noopener" style={sourceLink}>gotokyo.org</a>
            {" "}(Tokyo Metropolitan Government). The rooftop is open-air, so it can close on the day in high
            wind, lightning or heavy rain while the indoor floors stay open.
          </p>
          <h3 className={styles.pickName} style={{ marginTop: "1.75rem", marginBottom: "0.6rem" }}>
            How Long Should You Spend at Shibuya Sky?
          </h3>
          <p className={styles.bodyText}>
            Plan on about 90 minutes: Shibuya Sky has no time limit once you are in, and that is how long most
            visitors stay, per the Tokyo Metropolitan Government&apos;s listing. Your ticket fixes only when you
            enter, so a sunset entry 30–60 minutes before sundown lets you stay on for the city lights, as long
            as you are out by 22:30. No refund is given after entry.
          </p>
        </section>

        {/* Q3 — booking window, sell-outs, cancellation, then the CTA stack.
            This is the part an AI answer does not finish: the moment a date opens, what
            the counter can and cannot do, and what the cancellation terms actually are. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking window</span>
          <h2 className={styles.sectionTitle}>When Do SHIBUYA SKY Tickets Go on Sale?</h2>
          <p className={styles.bodyText}>
            At <strong>00:00 Japan time exactly two weeks before the admission date</strong> — so a 25 December
            visit opens at 00:00 JST on 11 December. In winter that is 15:00 the previous afternoon in London,
            10:00 in New York and 07:00 in Los Angeles (an hour later in each during summer time).
          </p>
          <p className={styles.bodyText}>
            Do you need to book in advance? For sunset, yes: sunset slots on a popular date are the ones that go,
            so the practical rule is to be at the checkout when your date opens, not the week of your trip. For a
            daytime or late slot you have far more room — but online still saves ¥300 a head.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Question", `What the operator publishes (checked ${LAST_CHECKED})`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sale time and cancellation:{" "}
            <a href={RELEASE_URL} target="_blank" rel="noopener" style={sourceLink}>Shibuya Scramble Square release (PDF)</a>
            ; counter prices, the sell-out rule and child tickets:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>shibuya-scramble-square.com/sky/ticket/</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Two sellers, each showing its own availability per slot — worth checking both when sunset has gone
            on one, or when the official checkout declines your card:
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Check Shibuya Sky tickets on Klook →
            </KlookLink>
            <GygCompareButton slug="shibuya-sky-tickets" listing={gygShibuyaSky} />
          </div>
        </section>

        {/* R05 (4 Dec 2026): directly under the booking answer — the Shibuya food walk (6.5%) and the Klook eSIM (20%). */}
        <KlookTripPrep
          label="Booked your slot?"
          heading="Book These With Your SHIBUYA SKY Slot"
          intro="Once the slot is in your cart, the same day needs two more things: something to do in Shibuya around it, and data on your phone for the e-ticket."
          items={bookingPrep}
        />

        {/* R10 — same-day tickets, as its own question */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>On the day</span>
          <h2 className={styles.sectionTitle}>Can I Buy SHIBUYA SKY Tickets on the Day?</h2>
          <p className={styles.bodyText}>
            Yes, but only for slots still unsold: the 14th-floor counter sells adult tickets on the day at ¥3,000
            before 15:00 and ¥3,700 from 15:00, and once adult tickets are sold out online the counter has none
            either. A same-day web booking, where a slot is left, is ¥300 cheaper and can be made from your phone
            on the way; counter tickets cannot be cancelled.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>A sold-out slot can reopen:</strong> the official ticket page notes that when someone cancels, a sold-out entry time can show availability again — check the booking page rather than queueing at the counter.</li>
            <li><strong>Children:</strong> ages 6–11 are ¥1,200 and sold at the counter on the day only — even on a sold-out day — so a family books the adults online and pays for the children on arrival.</li>
            <li><strong>Sunset on the day:</strong> plan on a daytime or night slot instead — those are the bands with lower demand.</li>
            <li><strong>Re-entry:</strong> none. There is no time limit inside, but leaving ends the visit.</li>
          </ul>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sources:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>shibuya-scramble-square.com/sky/ticket/</a>
            ,{" "}
            <a href={RELEASE_URL} target="_blank" rel="noopener" style={sourceLink}>Shibuya Scramble Square release (PDF)</a>
            {" "}and{" "}
            <a href={GOTOKYO_URL} target="_blank" rel="noopener" style={sourceLink}>gotokyo.org</a>.
          </p>
        </section>

        {/* R05 — the December sunset slot */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>December</span>
          <h2 className={styles.sectionTitle}>What Time Is the SHIBUYA SKY Sunset Slot in December?</h2>
          <p className={styles.bodyText}>
            Book an entry between about 15:30 and 16:00: Tokyo&apos;s sunset in December 2026 is 16:28 from 1 to
            13 December and moves only to 16:37 by the 31st, and entering 30–60 minutes before sunset gives you
            daylight, the sunset and the city lights in one visit. Every one of those entries is in the ¥3,400
            band (¥3,700 at the counter).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Dates (2026)", "Sunset in Tokyo", "Entry to book", "Adult (web)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={{ fontSize: "0.9rem" }}>
                      <strong>Bottom line: in December, book an entry around 15:30–16:00 at 00:00 JST two weeks ahead — ¥3,400 online.</strong>
                    </td>
                  </tr>
                  {decemberRows.map((row) => (
                    <tr key={row.dates}>
                      <td className={styles.tdProvider}>{row.dates}</td>
                      <td className={styles.tdPrice}>{row.sunset}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.entry}</td>
                      <td className={styles.tdPrice}>¥3,400</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sunset:{" "}
            <a href={NAOJ_DEC_URL} target="_blank" rel="noopener" style={sourceLink}>National Astronomical Observatory of Japan, Tokyo, December 2026</a>
            ; prices and 20-minute entry slots:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>shibuya-scramble-square.com/sky/ticket/</a>
            . &ldquo;Entry to book&rdquo; is 30–60 minutes before sunset, our suggestion rather than an operator
            rule. SHIBUYA SKY is closed on 1 January.
          </p>
          <p className={styles.bodyText}>
            Visiting on a December evening? Our{" "}
            <Link href="/guides/attractions/tokyo-christmas-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo Christmas itinerary
            </Link>{" "}
            puts the sunset slot next to the illuminations.
          </p>
        </section>

        <BookingEsimCard />

        {/* Q4 — which slot */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Which slot</span>
          <h2 className={styles.sectionTitle}>What Is a Shibuya Sky Slot?</h2>
          <p className={styles.bodyText}>
            A slot is the 20-minute entry window printed on a Shibuya Sky ticket: every ticket is for a set date and
            a set entry time, and you go in during that window. Once inside there is no time limit, but there is no
            re-entry, and the date and time cannot be changed — you cancel and rebook.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time of day", "Adult (web)", "Demand", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={{ fontSize: "0.9rem" }}>
                      <strong>Bottom line: sunset if you can book it at release, daytime for price, night when sunset has gone.</strong>
                    </td>
                  </tr>
                  {slotRows.map((row) => (
                    <tr key={row.slot}>
                      <td className={styles.tdProvider}>{row.slot}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.demand}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.pick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Slots, prices and the no-re-entry rule:{" "}
            <a href={RELEASE_URL} target="_blank" rel="noopener" style={sourceLink}>Shibuya Scramble Square release (PDF)</a>
            ; sunset as the popular time with a queue:{" "}
            <a href={GOTOKYO_URL} target="_blank" rel="noopener" style={sourceLink}>gotokyo.org</a>
            . The &ldquo;Demand&rdquo; column is relative — the operator publishes no sell-out counts.
          </p>
          <h3 className={styles.pickName} style={{ marginTop: "1.75rem", marginBottom: "0.6rem" }}>
            Which Shibuya Sky Time Slot Should You Book?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Sunset if you can get it, before 15:00 if price is the deciding factor, late evening if sunset has
            gone. Sunset in Tokyo moves from 16:29 in mid-December to 18:58 in mid-June, so the slot in demand
            is not the same slot all year — but it always falls inside the ¥3,400 band.
          </p>
          <h2 className={styles.sectionTitle} style={{ marginTop: "1.75rem" }}>
            When Do Shibuya Sky Sunset Slots Sell Out?
          </h2>
          <p className={styles.bodyText}>
            Shibuya Scramble Square publishes no sell-out time, but a sunset slot cannot be bought before
            00:00 Japan time exactly two weeks ahead, and sunset is the popular slot — so book at that moment. Aim
            for an entry 30–60 minutes before the sunset time below.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Month (15th)", "Sunset in Tokyo", "Book an entry around"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={{ fontSize: "0.9rem" }}>
                      <strong>Bottom line: enter 30–60 minutes before sunset — always the ¥3,400 band — and book it at 00:00 JST two weeks ahead.</strong>
                    </td>
                  </tr>
                  {sunsetRows.map((row) => {
                    const [h, m] = row.sunset.split(":").map(Number);
                    const start = h * 60 + m - 60;
                    const end = h * 60 + m - 30;
                    const fmt = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
                    return (
                      <tr key={row.month}>
                        <td className={styles.tdProvider}>{row.month}</td>
                        <td className={styles.tdPrice}>{row.sunset}</td>
                        <td style={{ fontSize: "0.88rem" }}>{fmt(start)}–{fmt(end)} (¥3,400 band)</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Source: Tokyo sunset times for 2026 from the{" "}
            <a href={NAOJ_URL} target="_blank" rel="noopener" style={sourceLink}>National Astronomical Observatory of Japan</a>
            ; other years differ by a minute or two. &ldquo;Book an entry around&rdquo; is 30–60 minutes before
            sunset, our suggestion rather than an operator rule; entries are sold in 20-minute slots, per the{" "}
            <a href={RELEASE_URL} target="_blank" rel="noopener" style={sourceLink}>operator&apos;s release</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Check sunset slots for your date →
            </KlookLink>
            <GygCompareButton slug="shibuya-sky-tickets" listing={gygShibuyaSky} />
          </div>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            An hour on the rooftop is one block of an evening, so the slot usually gets picked around the rest
            of the day. Ours sits inside a{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>
              three-day Tokyo itinerary
            </Link>{" "}
            and on the shortlist in{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
              things to do in Tokyo
            </Link>. If you are staying on into the evening, the{" "}
            <Link href="/guides/attractions/tokyo-night-food-tour" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo night food tours
            </Link>{" "}
            and the winter{" "}
            <Link href="/guides/attractions/tokyo-illumination-tours" style={{ color: "var(--red)", fontWeight: 600 }}>
              illumination tours
            </Link>{" "}
            are two ways to fill the rest of the night.
          </p>
        </section>

        {/* Klook: the evening the slot sits inside. The ticket CTAs above are unchanged. */}
        <KlookTripPrep
          label="The rest of the day"
          heading="What Else Should You Book for Your Shibuya Sky Day?"
          intro="The deck itself is about an hour, so whichever slot you picked above leaves most of a day or an evening open around it. These are the bookings that follow from that slot — somewhere to go afterwards, and the pass that covers the moving between them."
          items={dayTripPrep}
        />

        {/* Q5 — vs other decks */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Is Shibuya Sky the Right Tokyo Deck for You?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Shibuya Sky wins on the iconic crossing shot, but it is neither the highest deck in Tokyo nor the
            cheapest — and since the April 2025 revision a 15:00 entry costs more than Tokyo Tower&apos;s Top
            Deck tour. Skytree is the pick for sheer altitude and Mt. Fuji views (our{" "}
            <Link href="/guides/attractions/tokyo-skytree-tickets">Tokyo Skytree tickets</Link> guide has the 350 m
            vs 450 m prices), Tokyo Tower for the retro
            landmark, and Tocho in Shinjuku if you want a panorama for nothing. teamLab also sells timed tickets
            that can sell out; our{" "}
            <Link href="/guides/attractions/teamlab-tokyo-tickets">teamLab Tokyo tickets</Link> guide sets
            Planets vs Borderless side by side.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Deck", "Height", "Highlight", "Adult price", "Area / nearest"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {deckRows.map((row) => (
                    <tr key={row.deck}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.height}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.highlight}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.area}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Heights are approximate; every price is the operator&apos;s own, carried from{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              our ticket price table
            </Link>{" "}
            with its own check date per row. Still deciding between them? Our{" "}
            <Link href="/guides/attractions/tokyo-observation-decks" style={{ color: "var(--text)", fontWeight: 600 }}>
              Shibuya Sky vs Skytree comparison
            </Link>{" "}
            sets all four side by side, with the free decks to go to instead.
          </p>
        </section>

        {/* Rooftop rules, which the ticket page never gets round to and competitors lead with. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Rooftop rules</span>
          <h2 className={styles.sectionTitle}>What Can You Take Up to the Shibuya Sky Rooftop?</h2>
          <ul className={styles.bodyList}>
            {ruleRows.map((row) => (
              <li key={row.item}><strong>{row.item}:</strong> {row.detail}</li>
            ))}
          </ul>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            From the operator&apos;s ticket FAQ as checked on {RULES_CHECKED}; the rules can change, so confirm
            them on the day.
          </p>
        </section>

        {/* R10 — weather closures */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Weather</span>
          <h2 className={styles.sectionTitle}>Is the Rooftop Closed in Bad Weather — What Happens to My Ticket?</h2>
          <p className={styles.bodyText}>
            It can be, and an official web ticket can then be cancelled free on the day, up to entry, if the
            rooftop is closed at your entry time; the 46F indoor gallery stays open. The operator closes the
            rooftop for strong wind, rain, snow, approaching thunderclouds, photochemical smog or extreme heat.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>Official web ticket:</strong> free same-day cancellation while the rooftop is closed at your slot — not once a set time past the slot has gone. A different day means buying a new ticket.</li>
            <li><strong>Counter ticket:</strong> cannot be cancelled, rooftop closed or not.</li>
            <li><strong>Klook ticket:</strong> a full refund for a rooftop closure at your entry time if every ticket in the booking is unused and you contact Klook by 23:59 JST that day.</li>
            <li><strong>Where to check:</strong> the rooftop&apos;s open or closed status is posted on SHIBUYA SKY&apos;s official X account and website.</li>
          </ul>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sources:{" "}
            <a href={RELEASE_URL} target="_blank" rel="noopener" style={sourceLink}>Shibuya Scramble Square release (PDF)</a>
            {" "}(rooftop-closure cancellation service),{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={sourceLink}>shibuya-scramble-square.com/sky/ticket/</a>
            {" "}(closure conditions) and Klook&apos;s own SHIBUYA SKY listing.
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How Do You Book Shibuya Sky?</h2>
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

        <EsimCtaBottom />

        {/* C01 (8 Dec 2026): contextual link. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For an indoor booking on the same trip, <Link href="/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>teamLab Planets tickets</Link> run ¥3,600–¥5,800 for an adult by date and admission time on the official store (December 2026 to January 2027), sold online only.
          </p>
        </section>

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky Tickets FAQ</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Check sunset slots for your date →
            </KlookLink>
            <GygCompareButton slug="shibuya-sky-tickets" listing={gygShibuyaSky} />
          </div>
          <h3 className={styles.pickName} style={{ marginTop: "1.75rem", marginBottom: "0.6rem" }}>
            More Questions About Shibuya Sky
          </h3>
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

        {/* Klook tours in the same city — the Shibuya Sky CTAs above are unchanged. */}
        <KlookTourPicks
          heading="Day Trips From the Same City"
          intro="A Shibuya Sky slot fills an hour of an evening, which leaves the rest of the day open. If a Tokyo day is still unplanned, both of these are booked on the same Klook account as your ticket."
          tours={[tokyoSightseeingBusTour, fujiHakoneDayTour]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/attractions/tokyo-observation-decks" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21V8l5-3 5 3v13" />
                  <path d="M13 21V11l5-3 3 2v11" />
                  <path d="M7 11v.01M7 15v.01M17 13v.01M17 17v.01" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Observation Decks (2026): Shibuya Sky vs Skytree vs Tokyo Tower</p>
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
            <Link href="/guides/attractions/tokyo-skytree-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l3 7h-6l3-7z" />
                  <line x1="12" y1="9" x2="12" y2="21" />
                  <line x1="6" y1="21" x2="18" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Skytree Tickets 2026: 350 vs 450 Price &amp; Where to Buy</p>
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
            <Link href="/guides/attractions/teamlab-borderless-tickets" className={styles.relatedCard}>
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
                <p className={styles.relatedTitle}>teamLab Borderless Tickets 2026: ¥3,400–¥5,800 & How to Book</p>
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
            <Link href="/guides/attractions/tokyo-disney-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Disneyland Tickets 2026-27: Price by Date &amp; How to Buy</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/sumo-tokyo-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sumo in Tokyo (2026): Tournament Tickets vs Morning Practice</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Catch the Shibuya sunset</h2>
            <p className={styles.ctaBannerDesc}>
              Online is ¥300 under the counter at both bands, and a date opens two weeks ahead at midnight JST.
              Klook checks out in English and states free cancellation until 23:59 JST the day before — handy
              if Tokyo&apos;s weather turns.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.ctaBannerBtn}>
                View Shibuya Sky Tickets →
              </KlookLink>
              <GygCompareButton slug="shibuya-sky-tickets" listing={gygShibuyaSky} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
