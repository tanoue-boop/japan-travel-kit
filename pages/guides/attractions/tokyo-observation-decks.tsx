import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { observationDecksDayExtras, observationDecksSameDayCards, observationDecksSameDayPrep, skytreeAquariumCombo, subwayCityViewCombo, tokyoSubwayTicket } from "../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../components/GygCompare";
import { gygShibuyaSky, gygTokyoEntryTickets, gygTokyoSkytree, gygTokyoTower } from "../../../lib/gyg-links";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel, PRICES } from "../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

// CTA links — Klook affiliate redirects (tracking links, all three listings confirmed live
// 19 Oct 2026).
const SKYTREE_URL = "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1304894&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F41352-tokyo-skytree%2F";
const TOKYO_TOWER_URL = "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1304895&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F4911-tokyo-tower-main-observatory-ticket-tokyo%2F";
const SHIBUYA_SKY_URL = "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1299140&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F70672-shibuya-sky-tokyo%2F";

// Rebuilt 6 Nov 2026 for "best observation deck in tokyo" and "shibuya sky vs skytree"
// (Bing: 18 impressions, no clicks, position 6.72). Every figure was re-read that day:
//
//   Shibuya Sky     gotokyo.org/en/spot/1749 (Tokyo Metropolitan Government): adult prices,
//                   hours, 229 m, stay length, rooftop closure, sold-out rule. The operator's
//                   own /sky/ pages are client-rendered and return only navigation.
//   Skytree         en.tokyo-skytree.jp /ticket, /open-hours/day_hours, /inquiry/faq;
//                   gotokyo.org/en/spot/6 for walking minutes and the weekend opening.
//   Tokyo Tower     tokyotower.co.jp /fee, /access and the home page's hours notice.
//   Tocho           zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou; gotokyo.org/en/spot/74
//                   for Tochomae Station.
//   Tokyo City View art-view.roppongihills.com/en/info; tcv.roppongihills.com/en.
//   Azabudai Hills  azabudai-hills.com /access and /shop_list/2007.
//   Sunset          eco.mtk.nao.ac.jp/koyomi/dni/2026 (National Astronomical Observatory).
//
// Shibuya Sky's on-sale rule was not re-read (the release is an image-font PDF), so it keeps
// PRICES.shibuyaSky.checked. Headline figures still come from lib/attraction-prices.ts.
const CHECKED = checkedLabel(PRICES.tochoDeck.checked);

// Re-read 14 Nov 2026 for the comparison rebuild (task-jtk-20261114-R06): the search terms
// landing here are "vs", "instead of" and "alternatives", so the page now leads with the
// choice and leaves the buying detail to the three ticket guides. Read that day:
//   Skytree         en.tokyo-skytree.jp/ticket/ (from ¥1,800 / from ¥3,000, +¥500 at the
//                   counter, Floor 450 add-on ¥1,400), /open-hours/day_hours/ (9:00–22:00 on
//                   Sat 14 Nov), /inquiry/faq/ (cancellation fee inside 30 days).
//   SHIBUYA SKY     gotokyo.org/en/spot/1749 (229 m, ¥2,700 / ¥3,400 online, ¥3,000 / ¥3,700
//                   counter, 10:00–22:30, last 21:20, sold out online = sold out at counter).
//   Tokyo Tower     tokyotower.co.jp/fee/ (333 m tower, Main Deck 150 m ¥1,500, 9:00–23:00,
//                   last 22:30; Top Deck Tour 150 m + 250 m ¥3,300 web / ¥3,500 counter).
//   Tocho           zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou (202 m, free, hours,
//                   closing days, no advance or group reservations).
//   Ebisu           gardenplace.jp/special/sp/top_of_yebisu/ (free view space on the
//                   38th–39th-floor TOP of YEBISU level; no hours given on that page).
//   Bunkyo          city.bunkyo.lg.jp/b014/p003985.html (25th-floor lounge, about 105 m, free,
//                   closed for works since 1 Mar 2025, reopening planned early Dec 2026).
//   Tokyo City View art-view.roppongihills.com/en/info (10:00–22:00, last 21:30).
const RECHECKED = checkedLabel("2026-11-14");

// Re-read 21 Nov 2026 for the "vs" title rebuild (task-jtk-20261121-R01), each by a direct
// fetch of the official page that day:
//   Skytree         en.tokyo-skytree.jp/ticket/ — Floor 350 from JPY 1,800, combo from
//                   JPY 3,000, children from 900 / 1,500, +500 yen per ticket at the 4th-floor
//                   counter or machines, Floor 450 add-on JPY 1,400 (sale can be suspended).
//                   gotokyo.org/en/spot/6 — 10:00–22:00 weekdays, 9:00 Sat/Sun/holidays, last
//                   entry 60 min before closing; Tokyo Skytree / Oshiage stations 1 min on foot.
//   SHIBUYA SKY     gotokyo.org/en/spot/1749 — 229 m, ¥2,700 / ¥3,400 online, ¥3,000 / ¥3,700 at
//                   the counter, sold out online = unavailable at the counter, 10:00–22:30, last
//                   21:20, about 90 minutes, Mt. Fuji to the west on a clear day, best time just
//                   before sunset, directly connected to Shibuya Station.
//   Tokyo Tower     tokyotower.co.jp/fee/ — Main Deck 150 m ¥1,500 / ¥1,200 / ¥900 / ¥600,
//                   9:00–23:00, last 22:30 (can be earlier when crowded); Top Deck Tour 150 m +
//                   250 m ¥3,300 web / ¥3,500 counter; same-day tickets also sold on the web.
//                   tokyotower.co.jp/access/ — Akabanebashi 5, Onarimon 6, Kamiyacho 7 min.
//   Tocho           zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou — 202 m, free, South room
//                   entry 9:30–21:30, North 9:30–17:00, closing days, no advance or group
//                   reservations, a 20–30 minute queue to get in, Mt. Fuji most often Dec–Feb.
const TODAY = checkedLabel("2026-11-21");

// Re-read 5 Dec 2026 for the second "vs" rebuild (task-jtk-20261205-R01), each by a direct
// fetch that day (scripts in .r01-1205tmp):
//   SHIBUYA SKY     gotokyo.org/en/spot/1749 and the operator's /sky/ticket/ bundle — web ¥2,700
//                   to 14:59 / ¥3,400 from 15:00, counter ¥3,000 / ¥3,700, dates on sale two weeks
//                   ahead, sold out online = sold out at the counter; 10:00–22:30, last 21:20; the
//                   rooftop SKY STAGE closes for strong wind, rain, snow, thunder, photochemical
//                   smog or extreme heat; bags, tripods, selfie sticks, hats and earphones go in
//                   the 46th-floor lockers (phone and neck-strap or pocket cameras allowed).
//   Skytree         en.tokyo-skytree.jp/ticket/ (from ¥1,800 / ¥3,000, +¥500 at the counter,
//                   Floor 450 add-on ¥1,400), /open-hours/day_hours/ (Sat 5 Dec 9:00–22:00, last
//                   21:00), gotokyo.org/en/spot/6 (10:00 weekdays, 9:00 weekends); per-date adult
//                   prices from the official web-ticket calendar API (.r05-1129tmp/cal3.mjs):
//                   December Floor 350 ¥2,000 (Wed) / ¥2,200 weekdays, ¥2,800 weekends and 25 Dec,
//                   ¥2,600 on 23–24 Dec, ¥3,200 from 26 Dec to 3 Jan.
//   Tokyo Tower     tokyotower.co.jp/fee/ — Main Deck ¥1,500, 9:00–23:00, last 22:30 (earlier
//                   when crowded); Top Deck Tour ¥3,300 web / ¥3,500 counter, 9:00–22:45, last
//                   22:15; TOKYO DIAMOND TOUR ¥7,000, departures hourly 12:00–18:00.
//   Tocho           zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou — unchanged (202 m, free).
//   Tokyo City View art-view.roppongihills.com/en/info — 52F, indoor, ¥2,200 online / ¥2,400 on
//                   site, 10:00–22:00, last 21:30 (13 Nov 2026 – 14 Feb 2027).
//   Bunkyo          city.bunkyo.lg.jp/b014/p003985.html — reopened 30 Nov 2026, 9:00–20:30, free;
//                   closed 20 Dec 2026 and 29 Dec – 3 Jan.
//   Sunset          eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html — 16:28 from 1 to 13 Dec, 16:29
//                   on 14–16 Dec, 16:31 on 21 Dec, 16:37 on 30–31 Dec.
const DEC5 = checkedLabel("2026-12-05");
const SKYTREE_DEC = "¥2,000–¥3,200";

/** The comparison table (5 Dec 2026). Row order follows the verdict line above it. */
const compareRows = [
  {
    deck: "SHIBUYA SKY",
    pick: "Sunset, open-air",
    height: "229 m, open-air rooftop (SKY STAGE)",
    price: "¥2,700 online before 15:00 / ¥3,400 from 15:00 (counter ¥3,000 / ¥3,700, only if not sold out online)",
    hours: "10:00–22:30, last entry 21:20",
    sunset: "16:28–16:37 — enter about 15:30 (¥3,400 band)",
    open: "Yes — the rooftop closes for wind, rain, snow or thunder",
    book: "Yes. Dates open two weeks ahead at 00:00 JST; sold out online = sold out at the counter",
    url: SHIBUYA_SKY_URL,
    cta: "SHIBUYA SKY tickets →",
  },
  {
    deck: "Tokyo Skytree",
    pick: "Highest, rainy day",
    height: "350 m and 450 m, indoors",
    price: `From ¥1,800 (Floor 350); ${SKYTREE_DEC} on December dates; both floors from ¥3,000. +¥500 at the counter`,
    hours: "10:00–22:00 weekdays, 9:00 at weekends; last entry 21:00",
    sunset: "16:28–16:37 — indoors, so a cloudy sunset still has a view",
    open: "No — behind glass",
    book: "Advised: the counter adds ¥500; price varies by date",
    url: SKYTREE_URL,
    cta: "Skytree tickets →",
  },
  {
    deck: "Tokyo Tower",
    pick: "Cheapest paid, open latest",
    height: "Main Deck 150 m; Top Deck 250 m",
    price: "Main Deck ¥1,500 (same online or at the door); Top Deck Tour ¥3,300 online / ¥3,500",
    hours: "Main Deck 9:00–23:00, last entry 22:30",
    sunset: "16:28–16:37 — entry until 22:30, long after dark",
    open: "No — indoor decks",
    book: "Main Deck: no. Top Deck Tour: timed",
    url: TOKYO_TOWER_URL,
    cta: "Tokyo Tower tickets →",
  },
  {
    deck: "Tokyo Metropolitan Government Building (Tocho)",
    pick: "Free",
    height: "202 m, 45th floor",
    price: "Free",
    hours: "South room 9:30–22:00 (last 21:30); North 9:30–17:30 (last 17:00)",
    sunset: "16:28–16:37 — South room stays open after dark",
    open: "No — indoors",
    book: "Not possible — no reservations; a 20–30 minute queue",
    url: "",
    cta: "",
  },
  {
    deck: "Roppongi Hills Tokyo City View",
    pick: "Tokyo Tower up close",
    height: "52nd floor, indoors",
    price: "¥2,200 online / ¥2,400 on site (to 14 Feb 2027)",
    hours: "10:00–22:00, last entry 21:30",
    sunset: "16:28–16:37",
    open: "No — indoors",
    book: "Optional: the on-site counter sells same-day tickets",
    url: subwayCityViewCombo.url,
    cta: "City View + subway pass →",
  },
];

/** "Where to go instead of Shibuya Sky" — free or cheaper decks, each read off its own official page. */
const alternativeRows = [
  ["Tokyo Metropolitan Government Building (Shinjuku)", "202 m, 45th floor", "Free", "South room 9:30–22:00, last entry 21:30; closed 1st and 3rd Tuesday", "Skytree, Tokyo Bay and, on clear days, Mt. Fuji"],
  ["Ebisu Garden Place Tower — SKY LOUNGE (TOP of YEBISU)", "38th–39th floor", "Free", "Not stated on the official page", "Tokyo Tower, Skytree and Rainbow Bridge"],
  ["Bunkyo Civic Center observation lounge", "About 105 m, 25th floor", "Free", "9:00–20:30; reopened 30 Nov 2026 after works; closed 20 Dec 2026 and 29 Dec – 3 Jan", "Skytree to the east; Shinjuku and Mt. Fuji to the west"],
  ["Tokyo Tower Main Deck", "150 m", "¥1,500", "9:00–23:00, last entry 22:30", "The cheapest paid deck, and the latest entry"],
  ["Tokyo City View (Roppongi Hills, 52nd floor)", "52nd floor", "¥2,200 online / ¥2,400 on site (13 Nov 2026 – 14 Feb 2027)", "10:00–22:00, last entry 21:30", "Indoor; Tokyo Tower close by"],
];

/** Which deck for which kind of visit. */
const purposeRows = [
  { who: "First time in Tokyo", pick: "SHIBUYA SKY", why: "The open-air rooftop above the Scramble Crossing is the view most people come for. Book the date as soon as it opens.", url: SHIBUYA_SKY_URL, cta: "SHIBUYA SKY →" },
  { who: "Sunset", pick: "SHIBUYA SKY", why: "Enter 30 to 60 minutes before sunset (16:35 on 15 November). Sunset slots go first, so book on the day sales open.", url: SHIBUYA_SKY_URL, cta: "SHIBUYA SKY →" },
  { who: "Rainy or windy day", pick: "Tokyo Skytree", why: "Indoors, so the deck stays open; buying at the counter on the day (+¥500) keeps the decision open until you see the sky. No refund for poor visibility.", url: SKYTREE_URL, cta: "Skytree →" },
  { who: "With children", pick: "Tokyo Tower or Skytree", why: "Tokyo Tower's Main Deck is ¥900 for elementary and middle-school children and ¥600 from age 4; Skytree is from ¥900 for ages 6–14 and free for 5 and under.", url: TOKYO_TOWER_URL, cta: "Tokyo Tower →" },
  { who: "Mt. Fuji", pick: "Skytree or Tocho, December–February", why: "Clear, cold air gives the best odds; Tocho names December to February as the season with the most days. No deck can promise it.", url: SKYTREE_URL, cta: "Skytree →" },
  { who: "On a budget", pick: "Tocho", why: "Free, 202 m, with Skytree and Tokyo Tower both in view. Check which room is open on your date.", url: "", cta: "" },
  { who: "Late at night", pick: "Tokyo Tower", why: "Main Deck last entry is 22:30, against 21:20 at SHIBUYA SKY and 21:00 at Skytree.", url: TOKYO_TOWER_URL, cta: "Tokyo Tower →" },
];

const hoursRows = [
  { deck: "Shibuya Sky", hours: "10:00–22:30", last: "21:20", closed: "New Year's Day; temporary closures possible" },
  { deck: "Tokyo Skytree", hours: "10:00–22:00 weekdays; opens 9:00 at weekends and on holidays", last: "21:00", closed: "No closed day listed; hours change by date" },
  { deck: "Tokyo Tower Main Deck", hours: "9:00–23:00", last: "22:30", closed: "None listed" },
  { deck: "Tokyo Tower Top Deck Tour", hours: "9:00–22:45", last: "22:15", closed: "None listed" },
  { deck: "Tocho South room", hours: "9:30–22:00", last: "21:30", closed: "1st and 3rd Tuesday; 29–31 Dec, 2–3 Jan; inspection days" },
  { deck: "Tocho North room", hours: "9:30–17:30", last: "17:00", closed: "2nd and 4th Monday; 29–31 Dec, 2–3 Jan; inspection days" },
  { deck: "Tokyo City View", hours: "10:00–22:00", last: "21:30", closed: "None listed to 14 Feb 2027" },
  { deck: "Bunkyo Civic Center lounge (free)", hours: "9:00–20:30", last: "—", closed: "20 Dec 2026; 29 Dec – 3 Jan" },
];

const accessRows = [
  { deck: "Shibuya Sky", time: "About 90 minutes usually; no time limit", access: "Directly connected to Shibuya Station" },
  { deck: "Tokyo Skytree", time: "About 1 hour for Floor 350; 1 to 1.5 hours for both floors", access: "Tokyo Skytree Station or Oshiage Station, 1 min on foot" },
  { deck: "Tokyo Tower", time: "Not published", access: "Akabanebashi 5 min, Onarimon 6 min, Kamiyacho 7 min" },
  { deck: "Tocho", time: "Not published", access: "Tochomae Station Exit A4, about 1 min on foot" },
  { deck: "Tokyo City View", time: "Not published", access: "Roppongi Station (Hibiya Line) Exit 1C, 3 min on foot" },
];

const versusRows = [
  { what: "Height", shibuya: "229 m rooftop", skytree: "350 m and 450 m decks" },
  { what: "Setting", shibuya: "Open-air rooftop", skytree: "Indoors, behind glass" },
  { what: "Verdict", shibuya: "Sunset and open air", skytree: "Height, rain and a lower weekday price" },
  { what: "Adult ticket", shibuya: "¥2,700 / ¥3,400 online", skytree: "From ¥1,800 (Floor 350), from ¥3,000 (both)" },
  { what: "December, adult", shibuya: "¥2,700 before 15:00; ¥3,400 for a sunset slot", skytree: "Floor 350 ¥2,000–¥2,200 weekdays, ¥2,800 weekends, ¥3,200 from 26 Dec" },
  { what: "Last admission", shibuya: "21:20", skytree: "21:00" },
  { what: "Typical visit", shibuya: "About 90 minutes", skytree: "1 to 1.5 hours" },
  { what: "Mt. Fuji", shibuya: "To the west on a clear day", skytree: "Depends on visibility; best in cold, clear air" },
  { what: "Bad weather", shibuya: "Rooftop can close", skytree: "Views can white out; no refund for poor visibility" },
];

/** December 2026 in Tokyo, NAOJ table read 5 Dec 2026. */
const decemberSunsetRows = [
  { date: "1–13 December", sunset: "16:28", enter: "About 15:30–16:00" },
  { date: "14–16 December", sunset: "16:29", enter: "About 15:30–16:00" },
  { date: "21 December", sunset: "16:31", enter: "About 15:30–16:00" },
  { date: "25 December", sunset: "16:33", enter: "About 15:35–16:05" },
  { date: "31 December", sunset: "16:37", enter: "About 15:40–16:10" },
];

const sunsetRows = [
  { date: "15 March", sunset: "17:48", enter: "About 16:50–17:20" },
  { date: "15 June", sunset: "18:58", enter: "About 18:00–18:30" },
  { date: "15 September", sunset: "17:49", enter: "About 16:50–17:20" },
  { date: "15 November", sunset: "16:35", enter: "About 15:35–16:05" },
  { date: "15 December", sunset: "16:29", enter: "About 15:30–16:00" },
];

/** A dated table in the page's standard shell. */
function DeckTable({ head, rows }: { head: string[]; rows: string[][] }) {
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
            {rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, i) => (
                  <td key={i} className={i === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {cell}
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

const whoFor = [
  {
    title: "Choose Shibuya Sky if…",
    desc: "You want the single most iconic Tokyo view. The open-air rooftop sits directly above the Shibuya Scramble Crossing, so you get the postcard cityscape and that famous crossing shot in one place. It's the best one-and-done photo experience — just book the sunset slot early.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M5 21V8l7-4 7 4v13" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    title: "Choose Tokyo Skytree if…",
    desc: "You want the highest, furthest views and a glass floor. At 350 m and 450 m, the Skytree decks look out far beyond the city — on a clear day you can pick out Mt. Fuji. It's the choice for sheer altitude and the widest panorama, and it pairs naturally with an Asakusa day.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20" />
        <path d="M8 22h8" />
        <path d="M9 7l3-3 3 3" />
        <path d="M8 12h8" />
      </svg>
    ),
  },
  {
    title: "Choose Tokyo Tower if…",
    desc: `You want the classic retro landmark, and the Main Deck is enough. At ¥1,500 for an adult it is the cheapest paid deck of the three, and it is open until 23:00 with last entry at 22:30 — the latest of any of them. The Top Deck is a separate guided tour at ¥3,300 booked online or ¥3,500 at the counter — more than a daytime Shibuya Sky ticket, and just under a 15:00-or-later one. Checked ${CHECKED}.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 22L12 2l6 20" />
        <path d="M8 15h8" />
        <path d="M9.5 9h5" />
      </svg>
    ),
  },
  {
    title: "Choose Tocho (free) if…",
    desc: `You want to know whether a paid deck is worth it at all. The Tokyo Metropolitan Government Building's observation room in Shinjuku is on the 45th floor at 202 metres and costs nothing, with both the Skytree and Tokyo Tower in view. The South room runs 9:30–22:00, last entry 21:30, closed the first and third Tuesday of the month; the North runs 9:30–17:30, last entry 17:00, closed the second and fourth Monday. Go here first and spend the saved yen on something a view cannot give you. Checked ${CHECKED}.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="7" height="18" rx="1" />
        <rect x="13" y="3" width="7" height="18" rx="1" />
        <path d="M6.5 7h2M6.5 11h2M6.5 15h2M15.5 7h2M15.5 11h2M15.5 15h2" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Decide what you want most from the view",
    desc: "The iconic crossing shot points to Shibuya Sky; the highest and furthest views (plus a glass floor) point to Skytree; a classic retro landmark points to Tokyo Tower; and a free panorama points to Tocho in Shinjuku. Pick the priority first, then the deck follows.",
  },
  {
    title: "Book timed entry ahead for the popular decks",
    desc: `Shibuya Sky dates go on sale at 00:00 Japan time two weeks ahead (operator release, read ${checkedLabel(PRICES.shibuyaSky.checked)}), and an adult ticket sold out online is not available at the counter either. At Skytree the online price also avoids the ¥500 same-day fee. Tokyo Tower's Main Deck costs the same on the day.`,
  },
  {
    title: "Use a reseller if you have a foreign card",
    desc: "Some official ticketing sites reject foreign-issued cards. Klook accepts foreign cards, checks out in English, and issues a scannable e-ticket — a reliable workaround for Shibuya Sky, Skytree, and Tokyo Tower.",
  },
  {
    title: "Time it for clear weather and good light",
    desc: "Distant views depend on clear air, which Skytree and the Tocho deck both put in the cold months. For Shibuya Sky, aim for sunset; for Tokyo Tower and the Tocho South room, the city after dark is the highlight.",
  },
];

/** The five in FAQPage — the five question headings set by task-jtk-20261205-R01, answer first. */
const faqItems = [
  {
    q: "Shibuya Sky vs Tokyo Skytree — which is better?",
    a: `SHIBUYA SKY is better for an open-air view and sunset: a rooftop 229 m above the Scramble Crossing, ¥2,700 online before 15:00 or ¥3,400 from 15:00. Tokyo Skytree is better for height and for a rainy day: indoor decks at 350 m and 450 m, from ¥1,800 for Floor 350 (${SKYTREE_DEC} on December dates) or from ¥3,000 for both, plus ¥500 if you buy at the tower. SHIBUYA SKY's sunset slots sell out first, so book those the day the date opens, two weeks ahead. Checked ${DEC5}.`,
  },
  {
    q: "Tokyo Tower vs Skytree price — which is cheaper?",
    a: `Tokyo Tower. Its 150 m Main Deck is ¥1,500 for an adult on any day, online or at the door, while Tokyo Skytree's 350 m Floor 350 starts at ¥1,800 and costs ¥2,000–¥2,200 on December weekdays, ¥2,800 at weekends and ¥3,200 from 26 December to 3 January, plus ¥500 at the counter. For the higher decks, Tokyo Tower's Top Deck Tour (250 m) is ¥3,300 online and Skytree's Floors 350 + 450 start at ¥3,000. Checked ${DEC5}.`,
  },
  {
    q: "Which Tokyo observation deck is free?",
    a: `The Tokyo Metropolitan Government Building (Tocho) in Shinjuku: two 45th-floor observation rooms at 202 m, free, with no reservations taken and a queue the official site puts at 20–30 minutes. The South room admits 9:30–21:30 (closed the 1st and 3rd Tuesday); the North room 9:30–17:00 (closed the 2nd and 4th Monday). The Bunkyo Civic Center's 25th-floor lounge (about 105 m) reopened on 30 November 2026 and is free, 9:00–20:30. Checked ${DEC5}.`,
  },
  {
    q: "What time is sunset at Shibuya Sky in December?",
    a: `Sunset in Tokyo is at 16:28 from 1 to 13 December, 16:31 on 21 December and 16:37 on 31 December (National Astronomical Observatory of Japan). Enter SHIBUYA SKY around 15:30–16:00 to see daylight, sunset and the lights coming on; any entry from 15:00 is ¥3,400 online, and those slots go first once a date opens two weeks ahead. Checked ${DEC5}.`,
  },
  {
    q: "What are Tokyo Tower's opening hours?",
    a: `Tokyo Tower's Main Deck (150 m) is open 9:00–23:00 with last entry at 22:30, which can come earlier when it is crowded. The Top Deck Tour (250 m) runs 9:00–22:45 with last entry at 22:15 and can stop in bad weather. That makes it the latest-opening of Tokyo's main observation decks. Checked on tokyotower.co.jp ${DEC5}.`,
  },
];

/** Shown on the page under the five above, but not in FAQPage. */
const moreFaqItems = [
  {
    q: "How much is Tokyo Tower in 2026?",
    a: `The Main Deck (150 m) is ¥1,500 for an adult, ¥1,200 for a high-school student, ¥900 for elementary and middle-school children and ¥600 from age 4, the same online or at the counter. The Top Deck Tour (150 m and 250 m) is ¥3,300 online or ¥3,500 at the counter for an adult. The Main Deck is open 9:00–23:00 with last entry at 22:30. Checked on tokyotower.co.jp ${TODAY}.`,
  },
  {
    q: "Where to go instead of Shibuya Sky if it is sold out?",
    a: `If SHIBUYA SKY's adult tickets sell out online, the counter has none either, so go elsewhere: the Tokyo Metropolitan Government Building in Shinjuku is free and 202 m up, with the South room admitting until 21:30; Tokyo Tower's ¥1,500 Main Deck needs no booking and admits until 22:30; and Tokyo Skytree sells tickets on the day at the tower for your date's price plus ¥500. Checked ${TODAY}.`,
  },
  {
    q: "Which observation deck is best at sunset?",
    a: `SHIBUYA SKY: it is the only open-air rooftop of the four, Mt. Fuji is to the west on a clear day, and the Tokyo government's tourism site names just before sunset as the best time to go. Sunset falls around 16:30 in early December and about 19:00 in late June, and slots from 15:00 are in the ¥3,400 online band. The free alternative is Tocho, whose official page puts Mt. Fuji to the west and whose South room stays open after dark. Checked ${TODAY}.`,
  },
  {
    q: "Which is the best observation deck in Tokyo?",
    a: `It depends on what you want. Tokyo Skytree is the highest, with decks at 350 m and 450 m from ¥1,800; SHIBUYA SKY is the open-air rooftop at 229 m and the best for sunset, at ¥2,700 online before 15:00 or ¥3,400 from 15:00; Tokyo Tower's Main Deck is the cheapest paid deck at ¥1,500 and admits until 22:30; and the Tokyo Metropolitan Government Building in Shinjuku is free at 202 m. Checked ${TODAY}.`,
  },
  {
    q: "Tokyo Tower or Skytree: which should I visit?",
    a: `Choose Skytree for the higher view — its decks are at 350 m and 450 m, against Tokyo Tower's 150 m Main Deck and 250 m Top Deck. Choose Tokyo Tower for the lower price and a late visit: the Main Deck is ¥1,500 with last entry at 22:30, while Skytree starts at ¥1,800 and its last entry is 21:00. Checked ${TODAY}.`,
  },
  {
    q: "Which is the cheapest Tokyo observation deck?",
    a: `The free one — the Tokyo Metropolitan Government Building in Shinjuku, at 202 metres on the 45th floor, with no ticket involved. Among the paid decks, Tokyo Tower's Main Deck is the cheapest at ¥1,500 for an adult, then Tokyo Skytree's Floor 350 from ¥1,800, then Shibuya Sky at ¥2,700 booked online for an entry before 15:00. The dearest single ticket is now a 15:00-or-later Shibuya Sky entry at ¥3,400, just above Tokyo Tower's ¥3,300 Top Deck tour. Checked ${CHECKED}.`,
  },
  {
    q: "Which Tokyo observation deck is the highest?",
    a: "Tokyo Skytree, by a wide margin. The tower stands 634 m tall, with observation decks at 350 m (the Tembo Deck) and 450 m (the Tembo Galleria). That's well above Shibuya Sky's ~229 m rooftop and Tokyo Tower's decks at roughly 150 m and 250 m, so Skytree offers the highest and furthest-reaching views in Tokyo.",
  },
  {
    q: "Can you see Mt. Fuji from a Tokyo observation deck?",
    a: `On a clear day, yes. Skytree's own FAQ says the chance depends on visibility and is helped by cold-season air or an early-morning visit; the Tocho deck says December to February has the most days; and the Tokyo government's listing for Shibuya Sky puts Mt. Fuji to the west on a clear day. There is no guarantee on any date. Checked ${CHECKED}.`,
  },
  {
    q: "How long do you need at a Tokyo observation deck?",
    a: `Allow one to two hours. Shibuya Sky has no time limit and people usually spend about 90 minutes there; Skytree's own guide is about an hour for Floor 350 and one to one and a half hours for both floors. Tokyo Tower and Tocho publish no figure. Checked ${CHECKED}.`,
  },
  {
    q: "Can I get a refund if the weather is bad?",
    a: `Do not count on one. Shibuya Sky gives no refund after entry if the rooftop closes, and Skytree tickets are non-refundable after issue, with no refund or exchange for poor visibility. If the forecast looks doubtful, Skytree sells same-day tickets with a ¥500 fee, which keeps the decision open. A reseller sets its own terms, so read them at checkout. Checked ${CHECKED}.`,
  },
  {
    q: "Which Tokyo observation deck stays open latest?",
    a: `Tokyo Tower. Its Main Deck runs to 23:00 with last entry at 22:30, against Shibuya Sky at 22:30 with last admission at 21:20, and Skytree, Tocho's South room and Tokyo City View at 22:00. Hours change by date, so confirm yours. Checked ${CHECKED}.`,
  },
];

// R01 (21 Nov 2026): the landing terms are "shibuya sky vs tokyo skytree (price)", "tokyo
// tower prices" and "where to go instead of shibuya sky", so the title leads with the three
// names in the searched order. "Prices &" would push it past 60 characters, so the title keeps
// "Which to Pick" and the H1 (same word order) and the description carry the prices.
// Task jtk-20261127-C01: Bing ranks this page 4.55 with no clicks, and Bing rewards a
// short exact-match title (11/11), so the title is now the query itself; the "vs"
// wording moves to the second half of the H1.
// R01 (5 Dec 2026): the 11/21 "vs" rebuild moved the page from 19.7 to 13.1 on Google, and
// the landing terms are "shibuya sky observation deck", "shibuya sky vs tokyo skytree price"
// and "tokyo tower vs skytree price", so the title returns to the vs form with 2026 and all
// three names. "Decks … vs Tokyo Tower" runs to 67 characters, so the title uses the singular
// "Deck" and "Tower" (60); the H1 carries the full names.
const TITLE = "Tokyo Observation Deck 2026: Shibuya Sky vs Skytree vs Tower";
const H1 = "Tokyo Observation Decks 2026: Shibuya Sky vs Skytree vs Tokyo Tower";
const DESC =
  "Shibuya Sky vs Tokyo Skytree price: ¥2,700–¥3,400 vs from ¥1,800. Tokyo Tower vs Skytree price: ¥1,500 vs ¥1,800+. Tocho's 202 m deck is free.";

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/tokyo-observation-decks") } });

export default function TokyoObservationDecksPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/tokyo-observation-decks" />
        {hreflangLinks("/guides/attractions/tokyo-observation-decks")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/tokyo-observation-decks" />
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
              route: "/guides/attractions/tokyo-observation-decks",
              headline: H1,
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
                { "@type": "ListItem", position: 4, name: "Tokyo Observation Decks", item: "https://www.japan-travel-kit.com/guides/attractions/tokyo-observation-decks" },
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
          <span className={styles.breadCurrent}>Tokyo Observation Decks</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Tokyo observation decks side by side — prices online and at the door, height, open-air or not,
            how fast each sells out — plus the free observation deck and what to do if Shibuya Sky is sold out.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices", "Free alternatives"].map((t) => (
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

        {/* Lead: answers the query before anything else on the page. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The short answer</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky vs Skytree vs Tokyo Tower: which should you pick?</h2>
          <p className={styles.bodyText}>
            <strong>An adult pays ¥2,700–¥3,400 online for SHIBUYA SKY&apos;s 229 m open-air rooftop, from ¥1,800
            for Tokyo Skytree&apos;s 350 m deck ({SKYTREE_DEC} on December dates), ¥1,500 for Tokyo Tower&apos;s
            150 m Main Deck, and nothing for the Tokyo Metropolitan Government Building&apos;s 202 m deck in
            Shinjuku.</strong>{" "}
            <strong>For sunset pick Shibuya Sky, for the highest view pick Skytree (up to 450 m), and for free pick
            Tocho; Tokyo Tower is the cheapest paid deck and admits latest, until 22:30.</strong>{" "}
            Checked on each official site on {DEC5}.
          </p>
          <p className={styles.bodyText}>
            This page is for choosing. Once you have picked, the{" "}
            <Link href="/guides/attractions/tokyo-skytree-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo Skytree tickets
            </Link>{" "}
            guide, the{" "}
            <Link href="/guides/attractions/shibuya-sky-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              Shibuya Sky tickets
            </Link>{" "}
            guide (price bands, sunset slots, official vs Klook) and the{" "}
            <Link href="/guides/attractions/tokyo-tower-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo Tower tickets guide
            </Link>{" "}
            have every ticket tier and how to book each one. For the decks alongside the rest of the city — the
            five must-see sights, the five free ones and teamLab or Disney prices — see{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
              things to do in Tokyo
            </Link>
            .
          </p>
        </section>

        {/* Comparison table — the verdict is the first row. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Side by side</span>
          <h2 className={styles.sectionTitle}>How do Shibuya Sky, Skytree, Tokyo Tower and the free deck compare?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Deck", "Pick it for", "Height", "Adult price", "Hours", "December sunset", "Open-air deck?", "Book ahead?", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={9} style={{ fontSize: "0.9rem" }}>
                      <strong>Verdict:</strong> for sunset, SHIBUYA SKY (book the date the day it opens) · for the
                      highest view and a rainy day, Tokyo Skytree (indoors, 450 m) · for free, Tocho (202 m) ·
                      cheapest paid and latest entry, Tokyo Tower (¥1,500, last entry 22:30) · Tokyo Tower up close,
                      Tokyo City View (¥2,200 online).
                    </td>
                  </tr>
                  {compareRows.map((row) => (
                    <tr key={row.deck}>
                      <td className={styles.tdProvider}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.height}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "Free — no ticket"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-05 —{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="noopener noreferrer">SHIBUYA SKY tickets (operator)</a>,{" "}
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" target="_blank" rel="noopener noreferrer">SHIBUYA SKY (Tokyo government tourism site)</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="noopener noreferrer">Tokyo Skytree tickets</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/open-hours/day_hours/" target="_blank" rel="noopener noreferrer">Skytree hours by date</a>,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="noopener noreferrer">Tokyo Tower prices and hours</a>,{" "}
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" target="_blank" rel="noopener noreferrer">Tocho observation rooms</a>,{" "}
            <a href="https://art-view.roppongihills.com/en/info/index.html" target="_blank" rel="noopener noreferrer">Tokyo City View</a>,{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" target="_blank" rel="noopener noreferrer">December 2026 sunset in Tokyo (NAOJ)</a>.
            Skytree&apos;s December prices are from its official web-ticket calendar. Prices change by date;
            confirm at booking.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check SHIBUYA SKY slots on Klook →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Tokyo Skytree on Klook →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Tokyo Tower on Klook →
            </KlookLink>
          </div>
        </section>

        {/* jtk-20261204-04: same-day cards under the first Klook buttons — Tokyo night tour 6.5%,
            Tokyo Subway Ticket 5%, eSIM 20%. The list below keeps the three 6.5% hotel searches. */}
        <KlookSameDayCards heading="Book the Rest of Your Deck Day" cards={observationDecksSameDayCards} />

        {/* Same-day bookings, directly under the decision. The deck tickets pay the low
            bands, so the 6.5% night tour, the 5% subway ticket and the 20% eSIM lead, then
            the 6.5% hotels (order set 21 Nov 2026, R01). Since 4 Dec 2026 the first three are
            the cards above, so this list is the hotels. */}
        <KlookTripPrep
          label="Book for the same day"
          heading="What should I book for the same day as a Tokyo observation deck?"
          intro="A deck is one or two hours. The cards above cover the evening after it, the subway rides between decks and data for the e-ticket; these are a bed near the deck if your slot ends after dark."
          items={observationDecksSameDayPrep.filter(
            (item) => !observationDecksSameDayCards.some((c) => c.url === item.url)
          )}
        />

        <EsimCtaTop />

        {/* Alternatives — "where to go instead of Shibuya Sky" */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Alternatives</span>
          <h2 className={styles.sectionTitle}>Where to go instead of Shibuya Sky if it is sold out?</h2>
          <p className={styles.bodyText}>
            Go up the Tokyo Metropolitan Government Building in Shinjuku: it is free, 202 m up, takes no
            reservations, and the South room admits until 21:30. A SHIBUYA SKY adult ticket sold out online is not
            sold at the counter either, so there is no point queuing in Shibuya; Tokyo Tower&apos;s ¥1,500 Main Deck
            needs no booking, Ebisu Garden Place Tower&apos;s SKY LOUNGE is a second free option, facing Tokyo
            Tower, and the Bunkyo Civic Center&apos;s free 25th-floor lounge reopened on 30 November 2026. Checked{" "}
            {DEC5} (Ebisu {RECHECKED}).
          </p>
          <DeckTable
            head={["Alternative", "Height / floor", "Adult price", "Hours", "What you see"]}
            rows={alternativeRows}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-05 for Tocho, the Bunkyo lounge, Tokyo Tower and Tokyo City View; 2026-11-14 for
            Ebisu —{" "}
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" target="_blank" rel="noopener noreferrer">Tocho</a>,{" "}
            <a href="https://www.gotokyo.org/en/spot/74/index.html" target="_blank" rel="noopener noreferrer">Tocho on the Tokyo tourism site</a>,{" "}
            <a href="https://gardenplace.jp/special/sp/top_of_yebisu/" target="_blank" rel="noopener noreferrer">Ebisu Garden Place (TOP of YEBISU)</a>,{" "}
            <a href="https://www.city.bunkyo.lg.jp/b014/p003985.html" target="_blank" rel="noopener noreferrer">Bunkyo Civic Center lounge</a>,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="noopener noreferrer">Tokyo Tower</a>,{" "}
            <a href="https://art-view.roppongihills.com/en/info/index.html" target="_blank" rel="noopener noreferrer">Tokyo City View</a>.
            Only places whose own site says entry is free are listed as free. For how the decks compare with
            teamLab, Disney and USJ tickets, see{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices">Japan attraction ticket prices and what to book ahead</Link>.
          </p>
        </section>

        {/* Which for which trip */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By trip</span>
          <h2 className={styles.sectionTitle}>Which Tokyo observation deck should I choose for my trip?</h2>
          <p className={styles.bodyText}>
            First visit or sunset: SHIBUYA SKY. Rain, height or Mt. Fuji: Tokyo Skytree. Late night or a
            cheaper ticket: Tokyo Tower. No budget at all: Tocho. For the skyline from water level instead,
            a <Link href="/guides/attractions/tokyo-bay-cruise">Tokyo Bay cruise</Link> starts at ¥600, a dinner cruise at ¥13,000, on the
            Hinode Pier to Odaiba water bus. On the same side of the bay, <Link href="/guides/attractions/teamlab-planets-tickets">teamLab Planets tickets</Link> are sold by date and
            time slot only, so book that slot before you fix an evening deck.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["If you want…", "Go to", "Why", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {purposeRows.map((row) => (
                    <tr key={row.who}>
                      <td className={styles.tdProvider}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "Free"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-14 for prices, hours and child fares (official sites above). Sunset time is the
            National Astronomical Observatory of Japan&apos;s 2026 table; the Mt. Fuji season is from Tocho and
            Skytree, read on {CHECKED}.
          </p>
        </section>

        {/* Versus */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Head to head</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky vs Tokyo Skytree — which is better?</h2>
          <p className={styles.bodyText}>
            SHIBUYA SKY is better for an open-air view and sunset photos over the Scramble Crossing, at ¥2,700
            online before 15:00 or ¥3,400 from 15:00. Tokyo Skytree is better for height (350 m and 450 m), for a
            cheaper weekday ticket (¥2,000–¥2,200 for Floor 350 on December weekdays) and for a day when the weather
            is doubtful, because its decks are indoors. Checked {DEC5}.
          </p>
          <DeckTable
            head={["", "SHIBUYA SKY", "Tokyo Skytree"]}
            rows={versusRows.map((r) => [r.what, r.shibuya, r.skytree])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-05 for height, prices and hours (
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="noopener noreferrer">SHIBUYA SKY</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="noopener noreferrer">Tokyo Skytree</a>; December
            Skytree prices from its official web-ticket calendar); visit length, Mt. Fuji and refund rules read on {CHECKED}.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check SHIBUYA SKY dates on Klook →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Tokyo Skytree dates on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Tokyo Tower or Skytree */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tower vs tower</span>
          <h2 className={styles.sectionTitle}>Tokyo Tower vs Skytree price — which is cheaper?</h2>
          <p className={styles.bodyText}>
            Tokyo Tower is cheaper: its 150 m Main Deck is ¥1,500 for an adult on any day, while Skytree&apos;s
            350 m deck starts at ¥1,800 and costs {SKYTREE_DEC} on December dates. Pick Skytree for height — 350 m
            and 450 m against Tokyo Tower&apos;s 150 m and 250 m — and Tokyo Tower for price and a late evening, with
            last entry at 22:30 against Skytree&apos;s 21:00. Checked {DEC5}.
          </p>
          <DeckTable
            head={["Adult ticket", "Tokyo Tower", "Tokyo Skytree"]}
            rows={[
              ["Cheaper", "Tokyo Tower, by ¥300 to ¥1,700 on the lower deck", "—"],
              ["Lower deck", "Main Deck (150 m) ¥1,500, any day, online or at the door", "Floor 350 from ¥1,800 online; +¥500 at the counter"],
              ["December weekday", "¥1,500", "¥2,000 (Wednesdays) or ¥2,200"],
              ["December weekend", "¥1,500", "¥2,800"],
              ["26 Dec – 3 Jan", "¥1,500", "¥3,200"],
              ["Upper deck", "Top Deck Tour (150 m + 250 m) ¥3,300 online / ¥3,500 at the counter", "Floors 350 + 450 from ¥3,000 online"],
              ["Last entry", "22:30 (Main Deck)", "21:00"],
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-05 —{" "}
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="noopener noreferrer">tokyotower.co.jp/fee</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="noopener noreferrer">en.tokyo-skytree.jp/ticket</a>{" "}
            and Skytree&apos;s official web-ticket calendar for the December dates. Weekend and holiday Skytree prices
            are higher than weekday ones, so the gap depends on your date.
          </p>
          <p className={styles.bodyText}>
            Skytree, at 634 m, is the taller structure; Tokyo Tower is 333 m, and from Skytree&apos;s decks or
            Tocho it is one of the landmarks you are looking at. Skytree pairs with an Asakusa day, Tokyo
            Tower with Shiba Park and Roppongi. Both have a stop on the{" "}
            <Link href="/guides/attractions/tokyo-sightseeing-bus-tour">Tokyo hop-on hop-off bus</Link> (SKY HOP
            BUS): Skytree on the Red route, Tokyo Tower on the Blue and Green routes — the bus ticket does not
            include the decks.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SKYTREE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Tokyo Skytree tickets on Klook →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Tokyo Tower tickets on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Hours</span>
          <h2 className={styles.sectionTitle}>What time do Tokyo observation decks close, and when is last entry?</h2>
          <p className={styles.bodyText}>
            Tokyo Tower&apos;s Main Deck stays open latest, to 23:00 with last entry at 22:30. Shibuya Sky stops
            admitting at 21:20 and Skytree at 21:00, so a late plan needs to allow for those times.
          </p>
          <DeckTable
            head={["Deck", "Hours", "Last entry", "Closed"]}
            rows={hoursRows.map((r) => [r.deck, r.hours, r.last, r.closed])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Checked {CHECKED}. If a Tocho closing day falls on a holiday, the room closes on the next weekday
            instead. Tocho can also close at short notice in bad weather. Skytree&apos;s hours change by date, so
            check its calendar for yours.
          </p>
        </section>

        {/* Time and access */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Planning</span>
          <h2 className={styles.sectionTitle}>How long does each deck take, and how do you get there?</h2>
          <p className={styles.bodyText}>
            Plan on one to two hours. Shibuya Sky and Skytree are both a minute or less from their stations,
            which makes them easy to fit around the rest of a day.
          </p>
          <DeckTable
            head={["Deck", "Time needed", "Nearest stations"]}
            rows={accessRows.map((r) => [r.deck, r.time, r.access])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Checked {CHECKED}. &ldquo;Not published&rdquo; means the operator gives no figure, so none is
            estimated here. To fit a deck into a wider plan, see our{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo 3-day itinerary
            </Link>.
          </p>
        </section>

        {/* Shibuya Sky detail */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Shibuya Sky</span>
          <h2 className={styles.sectionTitle}>What is the Shibuya Sky observation deck like?</h2>
          <p className={styles.bodyText}>
            SHIBUYA SKY is an open-air rooftop deck, the SKY STAGE, 229 m above ground on top of Shibuya Scramble
            Square, directly connected to Shibuya Station; an adult pays ¥2,700 online for entry before 15:00 or
            ¥3,400 from 15:00. It is open 10:00–22:30 with last entry at 21:20, has no time limit, and most
            visitors stay about 90 minutes. Checked {DEC5}.
          </p>
          <DeckTable
            head={["SHIBUYA SKY deck", "What the official sites say"]}
            rows={[
              ["In one line", "The only open-air rooftop among Tokyo's main decks — book the sunset slot the day its date opens"],
              ["Levels", "Ticket counter on the 14th floor; indoor floors on the 45th and 46th; open-air SKY STAGE on the roof"],
              ["View", "Straight down onto the Scramble Crossing and Center-Gai; Tokyo Skytree and Tokyo Tower in view; Mt. Fuji to the west on a clear day"],
              ["Adult price", "Online ¥2,700 (to 14:59) / ¥3,400 (from 15:00); counter ¥3,000 / ¥3,700"],
              ["Booking", "Dates on sale two weeks ahead; adult tickets sold out online are sold out at the counter too"],
              ["Allowed on the roof", "A phone, and a camera or binoculars on a neck strap or small enough for a pocket"],
              ["Left in the 46th-floor lockers", "Bags, rucksacks and pouches; tripods, monopods and selfie sticks; earphones; hats and caps; food and drink"],
              ["When the roof closes", "Strong wind, rain, snow, approaching thunderclouds, photochemical smog or extreme heat; no refund after entry"],
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-05 —{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="noopener noreferrer">shibuya-scramble-square.com/sky/ticket</a>{" "}
            (prices, sale window, roof rules) and{" "}
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" target="_blank" rel="noopener noreferrer">gotokyo.org/en/spot/1749</a>{" "}
            (height, hours, visit length, view, refund).
          </p>
          <p className={styles.bodyText}>
            Hats are among the things left in the lockers, which matters on a December evening on an open roof.
            The operator&apos;s event pages point visitors to the indoor SKY GALLERY when the rooftop closes. This
            page compares the decks;
            for the booking itself — the exact sale time, each slot and what happens to a ticket in bad weather —
            see the{" "}
            <Link href="/guides/attractions/shibuya-sky-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              SHIBUYA SKY tickets
            </Link>{" "}
            guide.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check SHIBUYA SKY slots on Klook →
            </KlookLink>
            <KlookLink href={observationDecksSameDayPrep[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo night tour to the Shibuya crossing →
            </KlookLink>
          </div>
        </section>

        {/* Skytree detail */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tokyo Skytree</span>
          <h2 className={styles.sectionTitle}>Why go to Tokyo Skytree?</h2>
          <p className={styles.bodyText}>
            At 634 metres, Tokyo Skytree is the tallest tower in Japan, with two observation decks: the Tembo
            Deck at 350 m and the Tembo Galleria at 450 m. It&apos;s the choice for sheer altitude and
            far-reaching views — there is a glass-floor section for the brave, and on a clear day you can see
            all the way to Mt. Fuji. Floor 350 is from ¥1,800 for an adult and the Floor 350 + 450 combo is
            from ¥3,000 online; adding Floor 450 once you are inside costs ¥1,400 on top of a Floor 350
            ticket, which makes buying the combo up front the cheaper way to see both.
          </p>
          <p className={styles.bodyText}>
            Skytree sits in Oshiage, near Asakusa, so it pairs neatly with a day exploring old Tokyo. It is
            generally easier to book than Shibuya Sky, but the same-day counter adds a ¥500 service fee, so
            buying online still saves money as well as time. The official date calendar prices the 350 m deck at
            ¥2,200 on most weekdays and ¥2,800 at weekends in December 2026 and January 2027 — the{" "}
            <Link href="/guides/attractions/tokyo-skytree-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo Skytree tickets
            </Link>{" "}
            page has every date band and the 350 vs 450 comparison.
          </p>
        </section>

        {/* Tokyo Tower detail */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tokyo Tower</span>
          <h2 className={styles.sectionTitle}>How much is Tokyo Tower in 2026?</h2>
          <p className={styles.bodyText}>
            An adult pays ¥1,500 for the 150 m Main Deck, online or at the counter, and ¥3,300 online or ¥3,500
            at the counter for the Top Deck Tour to 250 m (checked {TODAY}). Whether it is worth it depends on
            which of the two you buy.
          </p>
          <p className={styles.bodyText}>
            Opened in 1958 and standing 333 metres tall by its operator&apos;s own figure, Tokyo Tower is the nostalgic icon of the skyline —
            an orange-and-white lattice that glows over central Tokyo at night. The Main Deck is ¥1,500 for an
            adult, ¥1,200 for a high-school student, ¥900 for elementary and middle-school children and ¥600
            for ages four and up, and it stays open until 23:00 with last entry at 22:30. The higher level is
            reached on the Top Deck tour, which is a separate guided experience at ¥3,300 booked online or
            ¥3,500 at the counter.
          </p>
          <p className={styles.bodyText}>
            That pricing is worth pausing on. The Top Deck tour costs more than a daytime Shibuya Sky ticket
            and puts you only about 20 metres higher, so it makes most sense if the tower itself is the draw.
            The Main Deck, on the other hand, is the cheapest paid deck in the city and the last one still letting
            people in late at night. Read off tokyotower.co.jp on {RECHECKED}.
          </p>
        </section>

        {/* Tokyo Tower hours — a landing term ("tokyo tower opening hours", 10.0). */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tokyo Tower hours</span>
          <h2 className={styles.sectionTitle}>What are Tokyo Tower&apos;s opening hours?</h2>
          <p className={styles.bodyText}>
            Tokyo Tower&apos;s Main Deck is open 9:00–23:00 every day, with last entry at 22:30 (earlier when it is
            crowded), and the Top Deck Tour runs 9:00–22:45 with last entry at 22:15. Checked {DEC5}.
          </p>
          <DeckTable
            head={["Tokyo Tower", "Hours", "Last entry", "Adult"]}
            rows={[
              ["Latest entry of Tokyo's main decks", "—", "22:30 (Main Deck)", "¥1,500"],
              ["Main Deck (150 m)", "9:00–23:00", "22:30, earlier when crowded", "¥1,500"],
              ["Top Deck Tour (150 m + 250 m)", "9:00–22:45", "22:15; can stop in bad weather", "¥3,300 online / ¥3,500 at the counter"],
              ["TOKYO DIAMOND TOUR (with lounge)", "Departures hourly 12:00–18:00", "18:00 departure", "¥7,000"],
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-05 —{" "}
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="noopener noreferrer">tokyotower.co.jp/fee</a>.
            Ticket tiers and booking are in the{" "}
            <Link href="/guides/attractions/tokyo-tower-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo Tower tickets
            </Link>{" "}
            guide.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Tokyo Tower tickets on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Tocho / free detail */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Free option</span>
          <h2 className={styles.sectionTitle}>Which Tokyo observation deck is free?</h2>
          <p className={styles.bodyText}>
            The Tokyo Metropolitan Government Building in Shinjuku is free and 202 m up, and the Bunkyo Civic
            Center&apos;s 25th-floor lounge (about 105 m, 9:00–20:30), which reopened on 30 November 2026, is free too
            (both checked {DEC5}), as is Ebisu Garden Place Tower&apos;s SKY LOUNGE (checked {RECHECKED}). Tocho takes no
            reservations, and its own page puts the wait to get in at 20 to 30 minutes. The Tokyo Metropolitan Government Building (Tocho) in Shinjuku has an observation room on the 45th
            floor at 202 metres, and admission is free. From it you can see both the Skytree and Tokyo Tower,
            which is the point: it gives you the whole skyline including the two things you might otherwise
            pay to stand on top of. The panorama over western Tokyo is good, and on clear days Mt. Fuji is in
            range.
          </p>
          <p className={styles.bodyText}>
            The catch is the opening pattern, and it does catch people. The South room runs 9:30–22:00 with
            last entry at 21:30 and closes on the first and third Tuesday of each month; the North room runs
            9:30–17:30 with last entry at 17:00 and closes on the second and fourth Monday. Check which room
            is open on your date before crossing town. Read off the Tokyo government&apos;s site on {CHECKED}.
          </p>
        </section>

        {/* Other decks */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Other decks</span>
          <h2 className={styles.sectionTitle}>Are there other observation decks in Tokyo?</h2>
          <p className={styles.bodyText}>
            Yes. <strong>Azabudai Hills</strong> has no confirmed ticketed deck. Its official listing
            shows the Hills House Sky Room Cafe &amp; Bar on the 34th floor of Mori JP Tower, open 9:00–21:00 with
            no reservations and a view of Tokyo Tower. Treat it as a cafe with a view. Kamiyacho Station Exit 5
            connects directly. Checked {CHECKED}. Tokyo City View, Ebisu and the Bunkyo Civic Center are in the
            alternatives table above. The ticketed sight at Azabudai Hills is teamLab Borderless, on B1 of Garden
            Plaza B — date-by-date prices and booking are in our{" "}
            <Link href="/guides/attractions/teamlab-borderless-tickets">teamLab Borderless tickets</Link> guide.
          </p>
        </section>

        {/* Who it's for / which to choose */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Which to choose</span>
          <h2 className={styles.sectionTitle}>Who is each Tokyo observation deck for?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Pick by what you want from the view, not by height alone. Here is how all four decks divide up.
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Once you have picked a deck, check your date:
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Shibuya Sky tickets on Klook →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Tokyo Skytree tickets on Klook →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Tokyo Tower tickets on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Sunset */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Sunset</span>
          <h2 className={styles.sectionTitle}>What time is sunset at Shibuya Sky in December?</h2>
          <p className={styles.bodyText}>
            Sunset in Tokyo is at 16:28 from 1 to 13 December and 16:37 by 31 December, so enter SHIBUYA SKY
            around 15:30–16:00; every entry from 15:00 is ¥3,400 online, and those slots go first once a date opens
            two weeks ahead. Checked {DEC5}.
          </p>
          <DeckTable
            head={["December 2026", "Sunset in Tokyo", "Enter SHIBUYA SKY around"]}
            rows={decemberSunsetRows.map((r) => [r.date, r.sunset, r.enter])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-05 —{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" target="_blank" rel="noopener noreferrer">National Astronomical Observatory of Japan, Tokyo, December 2026</a>.
            Entry times are a suggestion, not an operator rule.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>Which observation deck is best at sunset?</h3>
          <p className={styles.bodyText}>
            SHIBUYA SKY, the only open-air rooftop of the four, with Mt. Fuji to the west on a clear day. Enter
            30 to 60 minutes before sunset, so you get daylight, sunset and the city lighting up in one
            visit. Sunset in Tokyo moves by about two and a half hours through the year, so the time to book
            depends on your month, but it always falls in the ¥3,400 band.
          </p>
          <DeckTable
            head={["Date", "Sunset in Tokyo", "Enter around"]}
            rows={sunsetRows.map((r) => [r.date, r.sunset, r.enter])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Sunset times are the National Astronomical Observatory of Japan&apos;s 2026 tables, read on {CHECKED}.
            The earliest sunsets are about 16:28 in early December and the latest about 19:01 in late June.
            Entry times are our suggestion, not an operator rule. For slot-by-slot detail and when each date
            goes on sale, see our guide to{" "}
            <Link href="/guides/attractions/shibuya-sky-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              Shibuya Sky tickets
            </Link>.
          </p>
        </section>

        {/* Mt. Fuji */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Mt. Fuji</span>
          <h2 className={styles.sectionTitle}>Which Tokyo observation deck can you see Mt. Fuji from?</h2>
          <p className={styles.bodyText}>
            Skytree, Shibuya Sky and Tocho all list Mt. Fuji as visible on a clear day. Your best odds are in
            the cold months: Tocho says December to February has the most days, and Skytree says cold-season
            air or an early-morning visit helps.
          </p>
          <p className={styles.bodyText}>
            Skytree&apos;s two decks and the Tocho deck are named by Tokyo&apos;s official tourism site as Mt. Fuji
            viewpoints. Tokyo Tower&apos;s site does not mention the view, so it is not claimed here. No deck can
            promise it on a given date. Checked {CHECKED}.
          </p>
        </section>

        {/* Rain */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Bad weather</span>
          <h2 className={styles.sectionTitle}>What happens if it rains at Shibuya Sky?</h2>
          <p className={styles.bodyText}>
            The rooftop may close in bad weather and strong winds, and no refund is given after entry. The
            observation space as a whole may also close in adverse weather, so check the forecast before you
            leave.
          </p>
          <p className={styles.bodyText}>
            The operator&apos;s event pages say that visitors can use the indoor SKY GALLERY when the rooftop
            closes. Elsewhere, Skytree does not refund tickets once issued or for poor visibility, though it
            does sell same-day tickets at its 4th-floor counter for a ¥500 fee, which suits a doubtful
            forecast. At Tokyo Tower, the outdoor staircase stops in rain or storms. Tocho may close at short
            notice. Checked {CHECKED}.
          </p>
        </section>

        {/* How to plan / book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>Do I need to book Tokyo observation decks in advance?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For a Shibuya Sky sunset slot, yes: if adult tickets sell out online, the counter has none either.
            Skytree is worth booking to avoid the ¥500 same-day fee. Tokyo Tower&apos;s Main Deck and Tocho need no
            booking.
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Book a Shibuya Sky slot on Klook →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Book Tokyo Skytree on Klook →
            </KlookLink>
          </div>
        </section>

        {/* The rest of the day around a deck. The hotels, subway ticket and eSIM moved up
            under the comparison table (14 Nov 2026); the tours and transfer stay here. */}
        <KlookTripPrep
          label="The rest of the day"
          heading="What else fits around a Tokyo observation deck?"
          intro="A deck is one or two hours of one day. These three cover the daytime, the evening after a sunset slot, and the trip in from the airport."
          items={observationDecksDayExtras}
        />
        <p className={styles.bodyText}>
          Still choosing an area? Our{" "}
          <Link href="/guides/attractions/where-to-stay-in-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
            where to stay in Tokyo guide
          </Link>{" "}
          compares them.
        </p>

        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Tokyo observation decks: common questions</h2>
          <div className={styles.faqList}>
            {[...faqItems, ...moreFaqItems].map((item, i) => (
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
          heading="Combos and Passes Worth a Look"
          intro="Two bundles that pair a deck with something else, plus the subway ticket that gets you between them. Open a listing for the current price on your date."
          tours={[skytreeAquariumCombo, subwayCityViewCombo, tokyoSubwayTicket]}
        />

        {/* All three decks are sold on GetYourGuide as well. The Klook links above,
            and every height and price on this page, are unchanged. */}
        <GygCompare
          slug="tokyo-observation-decks"
          heading="The Same Three Decks on GetYourGuide"
          intro="Shibuya Sky is the one deck here where the slot you want genuinely sells out, and Skytree and Tokyo Tower both have an upgrade tier that is easier to compare side by side than in sequence. All three have their own GetYourGuide listing."
          listings={[gygShibuyaSky, gygTokyoSkytree, gygTokyoTower]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/attractions/tokyo-illumination-tours" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="10" r="4" />
                  <path d="M12 2v2M12 18v4M4 10H2M22 10h-2M5.6 3.6 7 5M18.4 3.6 17 5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Illuminations 2026: Dates, Hours and Which Ones Are Free</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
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
                  <path d="M3 21h18" />
                  <path d="M5 21V8l7-4 7 4v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Shibuya Sky Tickets (2026): Price, Best Time &amp; How to Book</p>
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
                <p className={styles.relatedTitle}>teamLab Tokyo Tickets (2026): Planets vs Borderless &amp; How to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/teamlab-borderless-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3-6 10-6 10 6 10 6-3 6-10 6-10-6-10-6z" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Borderless Tickets 2026: ¥3,400–¥5,800 & How to Book</p>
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
            <Link href="/guides/attractions/things-to-do-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Tokyo (2026): What to Book Ahead and What to Walk Into</p>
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
                <p className={styles.relatedTitle}>Tokyo Subway Ticket 2026: 24h ¥1,000, 48h ¥1,500, 72h ¥2,000</p>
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
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Book your Tokyo view</h2>
            <p className={styles.ctaBannerDesc}>
              Whether you want the iconic Shibuya rooftop, the highest views from Skytree, or the retro Tokyo
              Tower, booking online saves time at the entrance — and lets you lock in the best slots.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Shibuya Sky →
              </KlookLink>
              <KlookLink href={SKYTREE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Tokyo Skytree →
              </KlookLink>
              <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Tokyo Tower →
              </KlookLink>
              <GygCompareButton
                slug="tokyo-observation-decks"
                listing={gygTokyoEntryTickets}
                label="All three on GetYourGuide →"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
