import { Fragment } from "react";
import Head from "next/head";
import NextStepCards from "../../../components/NextStepCards";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import KlookLink from "../../../components/KlookLink";
import BookingEsimCard from "../../../components/BookingEsimCard";
import { hreflangLinks } from "../../../components/Hreflang";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { ORGANIZATION_ID, SITE_NAME, SITE_URL, articleJsonLd } from "../../../lib/structured-data";
import {
  attractionPrices,
  checkedLabel,
  priceRows,
  priceSummary,
  PRICE_CSV_PATH,
  PRICE_GROUP_LABELS,
  PRICE_TABLE_ROUTE,
  PRICE_UPDATE_POLICY,
  PRICES,
  unpricedAttractions,
  type AttractionPrice,
  type PriceGroup,
} from "../../../lib/attraction-prices";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import {
  attractionPricesSameTripPrep,
  attractionsHubSameTripPrep,
  fujiHakoneDayTour,
  ghibliParkTicket,
  shibuyaSkyTicketUrl,
  skytreeTicket,
  teamlabBorderlessTicketUrl,
  teamlabPlanetsTicketUrl,
  tokyoDisneyOneDayPassport,
  tokyoTowerTicket,
  usjStudioPassUrl,
  type KlookSameDayCard,
  hakoneFreepass,
  hakoneLoopBusTour,
  hiroshimaMiyajimaMultiCityDayTour,
  jrKansaiAreaPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  kyotoStayAreas,
  nikkoCulturalDayTourUrl,
  osakaAmazingPass,
  osakaStayAreas,
  tokyoSharedAirportTransfer,
  tokyoSubwayTicket,
  whereToStayTokyoAreas,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { ghibliMuseumTicket } from "../../../lib/klook-links-a35";
import { A35_TICKET_ROUTES } from "../../../lib/a35-ticket-pages";
import { attractionArticles } from "../../../lib/guides-attractions";
import { transportArticles } from "../../../lib/guides-transport";

/**
 * Japan attraction ticket prices — the site's official-price database, laid out to be
 * cited. Every number on this page is computed from data/attraction-prices.json through
 * lib/attraction-prices.ts and lib/attraction-prices-core.js; the same core writes
 * public/data/japan-attraction-prices.csv in prebuild, and the home page and the guides
 * read the same records. The monthly update edits the JSON only.
 */

const ROUTE = PRICE_TABLE_ROUTE;
const PAGE_URL = `${SITE_URL}${ROUTE}`;
const S = priceSummary;
const GROUP_ORDER: PriceGroup[] = ["views", "museums", "parks", "heritage", "passes"];

const yen = (n: number | null) => (n === null ? "—" : `¥${n.toLocaleString("en-US")}`);
const d = (iso: string | null) => (iso ? checkedLabel(iso) : "—");
const names = (list: { name: string }[]) => list.map((p) => p.name).join(", ");

const ROW_COUNT = S.count;
const FRESH = attractionPrices.filter((p) => p.checked === S.lastChecked).length;
const REVISED_2026 = S.revisedIn(2026).sort((a, b) => (a.revisedOn! < b.revisedOn! ? -1 : 1));
const WITH_HISTORY = priceRows.filter((r) => r.previousChecked);
const AS_OF = d(S.lastChecked);

// R03 (29 Nov 2026): count, year and "Compared" up front for "japan attraction ticket prices";
// the ranking pages for that query are reseller "from" lists, so the official figure and the
// book-ahead call per city are what this page answers that they do not.
const TICKET_COUNT_ROUNDED = `${Math.floor(ROW_COUNT / 10) * 10}+`;
const TITLE = `Japan Attraction Ticket Prices 2026: ${TICKET_COUNT_ROUNDED} Tickets Compared`;
const H1 = `Japan Attraction Ticket Prices 2026: ${ROW_COUNT} Tickets Compared by City`;
const DESC =
  "Japan attraction ticket prices 2026: Tokyo Tower ¥1,500, Shibuya Sky ¥2,700, teamLab from ¥3,400, USJ ¥8,400+, Disney ¥8,900+ — and which to book ahead.";

/**
 * The headline tickets, added 18 Nov 2026 (task-jtk-20261118-03) for the question
 * "how much are attraction tickets in Japan", which an AI answer can close on its own:
 * the price is answered here in one table, and the part an AI answer does not carry —
 * which ones sell out, when each date opens and whether the gate sells anything — sits
 * in the same row, next to the booking link.
 *
 * Every figure is the operator's own. Read on 18 Nov 2026: Tokyo Disney Resort's price
 * calendar (tokyodisneyresort.jp, ¥8,900 lowest and ¥12,400 highest adult 1-Day Passport
 * for 18 Nov 2026 – 6 Feb 2027, the same values as the Tokyo Disney guide), teamLab's
 * Borderless and Planets pages (teamlab.art), Tokyo Skytree (tokyo-skytree.jp), Tokyo
 * Tower (tokyotower.co.jp), Ghibli Park (ghibli-park.jp), Shibuya Sky's ticket page
 * (through the shibuya-scramble-square.com search index, the live page being
 * client-rendered) and USJ's ticket page, whose 1-Day Studio Pass price is left blank
 * because USJ prices by date. Sale-opening times are from the guides that read them:
 * Disney 18 Nov, Ghibli Park 26 Oct, Ghibli Museum 11 Nov, USJ 27 Oct, teamLab
 * Borderless and Shibuya Sky in their own guides.
 *
 * Re-read 29 Nov 2026 (task-jtk-20261129-R03) by node fetch on the operators' own pages:
 * tokyotower.co.jp/fee/ (Main Deck ¥1,500), en.tokyo-skytree.jp/ticket/ (Floor 350 from
 * JPY 1,800), teamlab.art/e/planets/ (from JPY 3,800) and /e/borderless-azabudai/ (JPY 3,400,
 * +200 yen on site), ghibli-park.jp/en/ticket/ (3,300 / 3,800 yen) and
 * ghibli-museum.jp/en/tickets/ (JPY 1,000); Shibuya Sky's ¥2,700 / ¥3,400 web and ¥3,000 /
 * ¥3,700 counter through the shibuya-scramble-square.com search index; the Disney range is
 * the one the ko Disney guide read off the official calendar the same day (af3807e).
 */
/*
 * Re-read 9 Dec 2026 (task-jtk-20261208-03; the reads ran past midnight JST, so the date is the 9th) on the
 * operators' own pages: the Tokyo Disney Resort calendar's ticketPopup data for 9 Dec 2026 – 6 Mar 2027
 * (1-Day Passport adult ¥8,900 on 6–8 Jan 2027 up to ¥12,400 on 12, 19, 25 and 26 Dec 2026); the USJ
 * WEB Ticket Store calendar for the 1-Day Studio Pass, 9 Dec 2026 – 9 Feb 2027 (¥8,400 on 7 Jan 2027 up
 * to ¥11,900 on 11–12 and 25–30 Dec 2026); teamlab.art Planets (JPY 3,800, "not sold on-site") and
 * Borderless (JPY 3,400, "+200 yen if purchased on site"); Shibuya Sky's ticket-page bundle (¥2,700 /
 * ¥3,400 web, counter ¥3,000 / ¥3,700, child counter-only ¥1,200, two weeks ahead); en.tokyo-skytree.jp
 * (Floor 350 from JPY 1,800, +¥500 at the 4th-floor counter); tokyotower.co.jp/fee/ (Main Deck ¥1,500
 * web and counter; Top Deck Tour ¥3,300 web / ¥3,500 counter). Ghibli rows keep their earlier reads.
 */
const MAJOR_CHECKED = "2026-12-09";
type MajorRow = {
  name: string;
  href: string;
  ticket: string;
  adult: string;
  bookAhead: string;
  sellsOut: string;
  sameDay: string;
  klookUrl: string;
  klookLabel: string;
};
const MAJOR_ROWS: MajorRow[] = [
  {
    name: "Tokyo Disneyland / DisneySea",
    href: "/guides/attractions/tokyo-disney-tickets",
    ticket: "1-Day Passport, one park",
    adult: "¥8,900–¥12,400 by date",
    bookAhead: "Yes — dates open 2 months ahead at 14:00 JST",
    sellsOut: "Can — popular dates sell out; the ¥12,400 top price is on 12, 19, 25 and 26 Dec 2026",
    sameDay: "No — no gate sales",
    klookUrl: tokyoDisneyOneDayPassport.url,
    klookLabel: "Disney 1-Day Passport",
  },
  {
    name: "Universal Studios Japan",
    href: "/guides/attractions/usj-tickets-express-pass",
    ticket: "1-Day Studio Pass",
    adult: "¥8,400–¥11,900 by date",
    bookAhead: "Yes — date-specified tickets only, about 2 months ahead",
    sellsOut: "¥11,900 on 11–12 and 25–30 Dec 2026; Express Passes sell out first",
    sameDay: "No — date-specified tickets only",
    klookUrl: usjStudioPassUrl,
    klookLabel: "USJ Studio Pass",
  },
  {
    name: "Ghibli Park",
    href: "/guides/attractions/ghibli-park-tickets",
    ticket: "O-Sanpo Day Pass Standard",
    adult: "¥3,300 weekday / ¥3,800 weekend",
    bookAhead: "Yes — each month opens on the 10th at 14:00 JST, two months ahead",
    sellsOut: "Yes — dates sell out after each release",
    sameDay: "No — nothing sold in the park",
    klookUrl: ghibliParkTicket.url,
    klookLabel: "Ghibli Park ticket",
  },
  {
    name: "Ghibli Museum, Mitaka",
    href: "/guides/attractions/ghibli-museum-tickets",
    ticket: "Date and entry-time ticket",
    adult: "¥1,000",
    bookAhead: "Yes — Lawson Ticket, next month opens on the 10th at 10:00 JST",
    sellsOut: "Yes",
    sameDay: "No — nothing sold at the museum",
    klookUrl: ghibliMuseumTicket.url,
    klookLabel: "Ghibli Museum ticket",
  },
  {
    name: "teamLab Planets TOKYO",
    href: "/guides/attractions/teamlab-planets-tickets",
    ticket: "Date and time slot",
    adult: "from ¥3,800 (dynamic)",
    bookAhead: "Yes — once your dates are fixed",
    sellsOut: "Can — teamLab says slots may sell out",
    sameDay: "Online only, while slots last — not sold on site",
    klookUrl: teamlabPlanetsTicketUrl,
    klookLabel: "teamLab Planets ticket",
  },
  {
    name: "teamLab Borderless",
    href: "/guides/attractions/teamlab-borderless-tickets",
    ticket: "Date and time slot",
    adult: "from ¥3,400 (dynamic)",
    bookAhead: "Yes — once your dates are fixed",
    sellsOut: "Can — teamLab says slots may sell out",
    sameDay: "Yes if not sold out — ¥200 more on site",
    klookUrl: teamlabBorderlessTicketUrl,
    klookLabel: "teamLab Borderless ticket",
  },
  {
    name: "Shibuya Sky",
    href: "/guides/attractions/shibuya-sky-tickets",
    ticket: "20-minute entry slot",
    adult: "¥2,700 before 15:00 / ¥3,400 from 15:00 online",
    bookAhead: "For sunset — each date opens at 00:00 JST two weeks ahead",
    sellsOut: "Sunset slots, first; the rest of the day usually not",
    sameDay: "Counter ¥3,000 / ¥3,700 — none once online is sold out",
    klookUrl: shibuyaSkyTicketUrl,
    klookLabel: "Shibuya Sky ticket",
  },
  {
    name: "Tokyo Skytree",
    href: "/guides/attractions/tokyo-skytree-tickets",
    ticket: "Floor 350 deck",
    adult: "from ¥1,800",
    bookAhead: "Optional — online avoids the ¥500 counter fee",
    sellsOut: "Rarely",
    sameDay: "Yes — the 4th-floor counter adds ¥500",
    klookUrl: skytreeTicket.url,
    klookLabel: "Skytree ticket",
  },
  {
    name: "Tokyo Tower",
    href: "/guides/attractions/tokyo-tower-tickets",
    ticket: "Main Deck (150 m)",
    adult: "¥1,500 (Top Deck Tour ¥3,300 web / ¥3,500 counter)",
    bookAhead: "No — walk up, open to 23:00",
    sellsOut: "No",
    sameDay: "Yes — Main Deck the same ¥1,500 at the door",
    klookUrl: tokyoTowerTicket.url,
    klookLabel: "Tokyo Tower ticket",
  },
];

/** "Book before you go" — directly under the 2% ticket table: tour 6.5%, passes 5%, Klook eSIM 20%. */
const BOOK_BEFORE_CARDS: KlookSameDayCard[] = [
  {
    label: fujiHakoneDayTour.title,
    kind: "Day tour · from Tokyo",
    ctaLabel: "Check the Fuji & Hakone day →",
    url: fujiHakoneDayTour.url,
    why: "Sold by date like Disney and teamLab, so it goes into the same booking session as the dated tickets above.",
  },
  {
    label: tokyoSubwayTicket.title,
    kind: "Pass · Tokyo subway",
    ctaLabel: "Check the Tokyo Subway Ticket →",
    url: tokyoSubwayTicket.url,
    why: "Shibuya Sky, Skytree, Tokyo Tower and both teamLab museums are Tokyo Metro or Toei rides apart; the pass covers every line.",
  },
  {
    label: osakaAmazingPass.title,
    kind: "Pass · Osaka",
    ctaLabel: "Check the Osaka Amazing Pass →",
    url: osakaAmazingPass.url,
    why: "Osaka Castle, the Umeda Sky Building and the river cruises are on it with the subway — USJ is not, so it fills the other Osaka day.",
  },
  {
    label: klookEsim.name,
    kind: "Data",
    ctaLabel: "See eSIM options on Klook →",
    url: klookEsim.url,
    why: "Disney, USJ, Ghibli Park and teamLab tickets open as QR codes on your phone at the gate, so data has to work from the day you land.",
  },
];

/**
 * "Is it cheaper to buy attraction tickets online?" — the online and counter prices each operator publishes,
 * read 9 Dec 2026 on the pages listed under the ticket table. First row is the conclusion.
 */
const ONLINE_VS_GATE = [
  { name: "Shibuya Sky (adult)", online: "¥2,700 / ¥3,400", gate: "¥3,000 / ¥3,700", diff: "¥300 cheaper online (before / from 15:00)" },
  { name: "Tokyo Skytree (Floor 350)", online: "from ¥1,800", gate: "online price + ¥500", diff: "¥500 cheaper online" },
  { name: "teamLab Borderless", online: "from ¥3,400", gate: "online price + ¥200", diff: "¥200 cheaper online" },
  { name: "Tokyo Tower Top Deck Tour", online: "¥3,300", gate: "¥3,500", diff: "¥200 cheaper online" },
  { name: "Tokyo Tower Main Deck", online: "¥1,500", gate: "¥1,500", diff: "Same price" },
  { name: "Tokyo Disney, USJ, Ghibli Park, teamLab Planets", online: "Date-specified tickets", gate: "None sold at the gate", diff: "Online is the only way in" },
];

const MAJOR_SOURCES = [
  { label: "tokyodisneyresort.jp", url: "https://www.tokyodisneyresort.jp/en/ticket/index.html" },
  { label: "store.usj.co.jp (price calendar)", url: "https://store.usj.co.jp/ja/jp/c/ticket" },
  { label: "ghibli-park.jp", url: "https://ghibli-park.jp/en/ticket/" },
  { label: "ghibli-museum.jp", url: "https://www.ghibli-museum.jp/en/tickets/" },
  { label: "teamlab.art (Planets)", url: "https://www.teamlab.art/e/planets/" },
  { label: "teamlab.art (Borderless)", url: "https://www.teamlab.art/e/borderless-azabudai/" },
  { label: "shibuya-scramble-square.com", url: "https://www.shibuya-scramble-square.com/sky/ticket/" },
  { label: "tokyo-skytree.jp", url: "https://en.tokyo-skytree.jp/ticket/" },
  { label: "tokyotower.co.jp", url: "https://www.tokyotower.co.jp/fee/" },
];

/** "Do I need to book in advance?" — one line per answer, first row the conclusion. */
const PREBOOK_ROWS = [
  {
    answer: "Yes, before you fly",
    which: "Tokyo Disneyland and DisneySea, Universal Studios Japan, Ghibli Park, the Ghibli Museum, teamLab Planets",
    why: "No gate sales, or date-specified tickets only — without a ticket for the day you do not get in.",
  },
  {
    answer: "Yes, for the slot you want",
    which: "Shibuya Sky at sunset, teamLab Borderless, teamLab Biovortex Kyoto",
    why: "Timed slots the operators say can sell out — Kyoto's especially on weekends and holidays. Same-day tickets exist only while slots are left.",
  },
  {
    answer: "Optional — online is cheaper",
    which: "Tokyo Skytree (¥500 counter fee), Shibuya Sky (¥300 less online)",
    why: "Same-day tickets exist, but cost more at the counter.",
  },
  {
    answer: "No — walk up",
    which: "Tokyo Tower Main Deck, and most temples, castles, gardens and museums in the tables below",
    why: "Same price at the door and no entry slot.",
  },
];

/** The answer-first sentence, also the short form under "Cite this data". */
const ANSWER = `The official admission prices of ${ROW_COUNT} Japanese attractions were checked on each operator's own website (${FRESH} of them on ${AS_OF}). Across the ${S.paidCount} that charge, the median lowest adult ticket is ${yen(S.medianAdultYen)}; ${S.mustBook.length} must be booked before you arrive and ${S.freeCount} are free.`;
const CITE = `${SITE_NAME}, "Japan Attraction Ticket Prices 2026", ${PAGE_URL} (official prices checked ${d(S.firstChecked)}–${AS_OF}).`;

/**
 * The four passes in the table above, set against the single tickets — added
 * 28 Oct 2026, because the pass rows carry a price but not the arithmetic that
 * decides the purchase, which is the thing a reader comparing tickets actually
 * needs. `breakEven` is where each pass stops being more expensive than paying
 * per ride or per gate.
 *
 * Every figure is the operator's own with the date it was read, carried over from
 * the guide on this site that read it — the Metro fare table and the pass prices
 * from tokyometro.jp and osp.osaka-info.jp (19 Oct 2026), the castle and deck
 * admissions from osakacastle.net and Osaka's official tourism site (23 Oct 2026),
 * the Hakone prices and leg fares from odakyu-global.com and hakonenavi.jp, and the
 * Kansai pass prices and the HARUKA single from westjr.co.jp (both 25 Oct 2026).
 *
 * No Klook price appears anywhere here: Klook answers automated reads of its
 * product pages with HTTP 403, so none could be verified.
 */
const PASS_ROWS = [
  {
    pass: "Tokyo Subway Ticket",
    href: "/guides/attractions/tokyo-subway-ticket",
    covers:
      "Unlimited rides on every Tokyo Metro and Toei Subway line from first use. No JR at all, so the Yamanote Line is not on it.",
    breakEven:
      "Tokyo Metro adult fares run ¥178–¥324 a ride, so the 24-hour tier needs five or six rides inside one window. The 72-hour tier is about ¥667 a day, which four short rides already beat.",
    price: "¥1,000 / ¥1,500 / ¥2,000 adult for 24 / 48 / 72 hours",
    source: "tokyometro.jp, read 19 October 2026",
    url: tokyoSubwayTicket.url,
    cta: "Check the subway ticket →",
  },
  {
    pass: "Osaka Amazing Pass",
    href: "/guides/attractions/osaka-attractions-pass",
    covers:
      "Unlimited Osaka Metro, city buses and the private railways within Osaka city, plus free admission to about 40 facilities — Osaka Castle, the Umeda Sky Building observatory, Tsutenkaku, the HEP FIVE wheel and the river cruises. Universal Studios Japan and the Kaiyukan are not on it.",
    breakEven:
      "Three paid facilities do it. Osaka Castle (¥1,200), the Umeda Sky Building before 15:00 (¥2,000) and the Tombori River Cruise (¥2,000) are ¥5,200 at the gate against a ¥3,500 pass. Two cheap ones, such as the castle keep and the Gozabune boat (¥3,000), fall just short until the subway rides are counted.",
    price: "¥3,500 (1 day) / ¥5,000 (2 day), one price for all ages",
    source: "osaka-amazing-pass.com/en, read 9 November 2026",
    url: osakaAmazingPass.url,
    cta: "Check the Osaka pass →",
  },
  {
    pass: "Hakone Freepass",
    href: "/guides/attractions/hakone-free-pass",
    covers:
      "The Odakyu Line out and back plus the eight transport modes around the loop — Tozan train, cable car, ropeway, the Lake Ashi cruise and the designated buses. The Romancecar reserved seat is ¥1,200 extra, and there is no 1-day version.",
    breakEven:
      "Ride the whole loop and it clears easily: the ropeway alone is ¥2,000 and the lake cruise ¥1,200, and Odakyu's own published comparison puts the same Hakone route at ¥9,200 via JR against ¥7,100 with the pass. Two short legs do not come close.",
    price: "¥7,100 (2-day) / ¥7,500 (3-day) from Shinjuku; ¥6,000 / ¥6,400 from Odawara",
    source: "odakyu-global.com and hakonenavi.jp, read 25 October 2026",
    url: hakoneFreepass.url,
    cta: "Check the Hakone Freepass →",
  },
  {
    pass: "WEST QR Kansai Area Pass",
    href: "/guides/attractions/kansai-area-pass",
    covers:
      "JR West local, rapid and special rapid trains around Osaka, Kyoto, Kobe, Nara and Himeji, plus unlimited non-reserved HARUKA from Kansai Airport and two reserved HARUKA seats. No subway, no city bus, no private railway and no shinkansen.",
    breakEven:
      "The airport run does most of the work: from 1 November 2026 the discounted HARUKA one-way ticket to Kyoto is ¥2,700 — exactly the price of a 1-day pass, with every other JR ride that day on top of it.",
    price: "¥2,700 (1 day) to ¥6,700 (4 days) adult, children half",
    source: "westjr.co.jp, read 25 October 2026",
    url: jrKansaiAreaPass.url,
    cta: "Check the Kansai pass →",
  },
];

/**
 * Day tours against the day-trip admissions in the table above — added
 * 28 Oct 2026. The comparison is deliberately not a price one: the admissions
 * here are a few hundred yen to ¥2,500 and a guided day never undercuts them, so what each
 * line states instead is the transport and the entries the listing itself covers.
 * Nothing below is first-hand, and no tour price appears — Klook's product pages
 * answer automated reads with HTTP 403.
 */
const TOUR_ROWS = [
  {
    title: fujiHakoneDayTour.title,
    covers:
      "The Fuji Fifth Station paired with the Hakone volcanic area and Lake Ashi in one day out of Tokyo. There is no admission to the Fifth Station — what the booking buys is the coach, which is the part a train and mountain bus day makes hardest.",
    url: fujiHakoneDayTour.url,
    cta: "Check the Fuji & Hakone day →",
  },
  {
    title: hakoneLoopBusTour.title,
    covers:
      "The guided version of the Hakone loop, with the ropeway and the pirate-ship cruise inside the booking — the two legs that are ¥2,000 and ¥1,200 on their own, and the reason the Hakone Freepass exists.",
    url: hakoneLoopBusTour.url,
    cta: "Check the Hakone loop day →",
  },
  {
    title: kyotoNaraKiyomizuTour.title,
    covers:
      "Kiyomizu-dera, Fushimi Inari and Nara Park on one coach day from Osaka or Kyoto. Nara Park and the deer are free either way; the ¥800 Great Buddha Hall fee at Todai-ji is the one in the Osaka table above that listings differ on, so read the inclusions before you book.",
    url: kyotoNaraKiyomizuTour.url,
    cta: "Check the Kyoto–Nara day →",
  },
  {
    title: hiroshimaMiyajimaMultiCityDayTour.title,
    covers:
      "Itsukushima Shrine and the Peace Memorial Park as a guided day, sold out of Hiroshima, Kyoto or Osaka. The admissions themselves are small — ¥300 for the shrine and ¥200 for the museum — so the long rail legs and the Miyajima crossing are what you are actually buying.",
    url: hiroshimaMiyajimaMultiCityDayTour.url,
    cta: "Check the Miyajima day →",
  },
  {
    title: "Nikko cultural day tour from Tokyo",
    covers:
      "Toshogu Shrine, Kegon Falls and Lake Chuzenji in a single day. Toshogu's own ¥1,600 adult admission is in the Tokyo table above; the Irohazaka bus climb is the part a tour removes.",
    url: nikkoCulturalDayTourUrl,
    cta: "Check the Nikko day →",
  },
];

/**
 * The three things worth settling before a ticket, each with the guide on this
 * site that answers it. Added 28 Oct 2026: a reader on this page is pricing a
 * trip, not just a ticket, and timed entries are the one purchase where where you
 * sleep and whether your phone works decide whether the slot is usable.
 */
const BEFORE_BOOKING = [
  {
    title: "Pick the area before the slot",
    body:
      "A timed entry is only as good as the journey to it — the teamLab museums sell a 30-minute window and Shibuya Sky's sunset slots are the ones that sell out. Our area guides compare the bases by the lines that reach them:",
    links: [
      { href: "/guides/attractions/where-to-stay-in-tokyo", label: "Where to stay in Tokyo" },
      { href: "/guides/attractions/where-to-stay-in-osaka", label: "Osaka" },
      { href: "/guides/attractions/where-to-stay-in-kyoto", label: "Kyoto" },
    ],
    klook: [
      { label: "Shinjuku hotels", url: whereToStayTokyoAreas[0].url },
      { label: "Namba hotels", url: osakaStayAreas[1].url },
      { label: "Kyoto Station hotels", url: kyotoStayAreas[0].url },
    ],
  },
  {
    title: "Know how you get in from the airport",
    body:
      "Arrival day is the one most often wasted on a ticket bought for it. Which train or coach suits your landing time is the whole of our",
    links: [{ href: "/guides/transport/tokyo-airport-transfer", label: "Tokyo airport transfer guide" }],
    klook: [{ label: tokyoSharedAirportTransfer.title, url: tokyoSharedAirportTransfer.url }],
  },
  {
    title: "Have data before you need the QR code",
    body:
      "Almost every ticket on this page is now a QR code on a phone, and the two teamLab museums sell nothing at the door at all. That makes mobile data part of the ticket rather than a convenience.",
    links: [{ href: "/guides/esim/best-esim-japan", label: "Best eSIM for Japan" }],
    klook: [{ label: klookEsim.name, url: klookEsim.url }],
  },
];

/**
 * The full table by city (R03, 29 Nov 2026) instead of by type: a reader prices the city they are
 * in. Rows come from data/attraction-prices.json by its `area`; under each city sit the
 * one-product ticket pages published 27–28 Nov (lib/a35-ticket-pages.ts), by the city their hub
 * entry carries.
 */
type CityKey = "tokyo" | "osaka" | "kyoto" | "other";
const CITY_TABLES: { key: CityKey; label: string; h2: string; areas: string[] | null }[] = [
  {
    key: "tokyo",
    label: "Tokyo",
    h2: "Tokyo attraction ticket prices (with Hakone, Kamakura, Nikko and Fuji)",
    areas: ["Tokyo", "Chiba", "Kanagawa", "Tochigi", "Yamanashi", "Yamanashi / Shizuoka"],
  },
  { key: "osaka", label: "Osaka", h2: "Osaka attraction ticket prices (with Kobe, Himeji and Nara)", areas: ["Osaka", "Hyogo", "Nara"] },
  { key: "kyoto", label: "Kyoto", h2: "Kyoto attraction ticket prices", areas: ["Kyoto"] },
  { key: "other", label: "Rest of Japan", h2: "Attraction ticket prices in the rest of Japan", areas: null },
];
const NAMED_AREAS = CITY_TABLES.flatMap((c) => c.areas ?? []);
const BOOKING_ORDER: Record<string, number> = { Required: 0, Advised: 1, "Not needed": 2 };

function cityRows(city: (typeof CITY_TABLES)[number]): AttractionPrice[] {
  return attractionPrices
    .filter((p) => (city.areas ? city.areas.includes(p.area) : !NAMED_AREAS.includes(p.area)))
    .sort(
      (a, b) =>
        (BOOKING_ORDER[a.booking] ?? 3) - (BOOKING_ORDER[b.booking] ?? 3) ||
        GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
    );
}

/** The one-product page for a row whose own link goes to an itinerary or day-trip guide. */
const ROW_TICKET_PAGE: Record<string, string> = {
  ghibliMuseum: "/guides/attractions/ghibli-museum-tickets",
  sunshineAquarium: "/guides/attractions/sunshine-aquarium-tickets",
  sumidaAquarium: "/guides/attractions/sumida-aquarium-tickets",
  tokyoNationalMuseum: "/guides/attractions/tokyo-national-museum-tickets",
  hakoneOpenAirMuseum: "/guides/attractions/hakone-open-air-museum-tickets",
  kyotoRailwayMuseum: "/guides/attractions/kyoto-railway-museum-tickets",
  toeiKyotoStudioPark: "/guides/attractions/toei-kyoto-studio-park-tickets",
  shiroiKoibitoPark: "/guides/attractions/shiroi-koibito-park-tickets",
  nijoCastle: "/guides/attractions/nijo-castle-tickets",
  kenrokuen: "/guides/attractions/kenrokuen-garden-tickets",
  kumamotoCastle: "/guides/attractions/kumamoto-castle-tickets",
  asahiyamaZoo: "/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
  mtFujiPass: "/guides/transport/mt-fuji-pass",
};
const rowGuide = (p: AttractionPrice) => ROW_TICKET_PAGE[p.id] ?? p.href;

const A35_ARTICLES = (() => {
  const byHref = new Map([...attractionArticles, ...transportArticles].map((a) => [a.href, a]));
  return A35_TICKET_ROUTES.map((href) => byHref.get(href)).filter((a): a is NonNullable<typeof a> => Boolean(a));
})();
const LINKED_FROM_ROWS = new Set(attractionPrices.map(rowGuide).filter(Boolean));
const shortTitle = (title: string) => title.split(/ 20\d\d|:| \(/)[0].trim();
function a35ForCity(key: CityKey) {
  return A35_ARTICLES.filter((a) => (key === "other" ? !["tokyo", "osaka", "kyoto"].includes(a.city) : a.city === key)).filter(
    (a) => !LINKED_FROM_ROWS.has(a.href),
  );
}
const A35_EXTRA_COUNT = CITY_TABLES.reduce((n, c) => n + a35ForCity(c.key).length, 0);

/**
 * "How much does a day of sightseeing in Tokyo cost?" — admissions plus a 24-hour subway ticket,
 * from the rows of the Tokyo table. Tokyo Tower, Skytree, teamLab, Shibuya Sky and Disney were
 * re-read 29 Nov 2026; the others carry the date in their table row. Food, hotel and the train to
 * Maihama are left out on purpose: none of them is an admission.
 */
const TOKYO_DAYS = [
  {
    day: "Free-leaning day",
    plan: "Tokyo Metropolitan Government deck (free), Shinjuku Gyoen ¥500, Tokyo National Museum ¥1,000, 24-hour Tokyo Subway Ticket ¥1,000",
    total: "¥2,500",
  },
  {
    day: "Towers and aquarium",
    plan: "Tokyo Skytree from ¥1,800, Sumida Aquarium ¥2,700, Tokyo Tower ¥1,500, 24-hour subway ¥1,000",
    total: "from ¥7,000",
  },
  {
    day: "teamLab and Shibuya Sky",
    plan: "teamLab Planets from ¥3,800, Shibuya Sky ¥2,700 before 15:00 (¥3,400 for a sunset slot), 24-hour subway ¥1,000",
    total: "from ¥7,500 (¥8,200 with sunset)",
  },
  {
    day: "Tokyo Disney day",
    plan: "1-Day Passport for Tokyo Disneyland or DisneySea, priced by date",
    total: "¥8,900–¥12,400 (ticket only)",
  },
];

/** "¥300–¥1,000 (median ¥500)" for one table group, from the lowest adult price of each paid row. */
function groupRange(group: PriceGroup): string {
  const mins = priceRows.filter((r) => r.group === group && r.adultMinYen).map((r) => r.adultMinYen as number);
  if (!mins.length) return "free";
  const sorted = [...mins].sort((a, b) => a - b);
  const mid = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : Math.round((sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2);
  return `${yen(sorted[0])}–${yen(sorted[sorted.length - 1])} (median ${yen(mid)})`;
}

const faqItems = [
  {
    q: "How much do attractions cost in Japan in 2026?",
    a: `The headline tickets run from ¥1,500 to ¥12,400 for an adult: Tokyo Tower ¥1,500, Tokyo Skytree from ¥1,800, Shibuya Sky ¥2,700 online before 15:00, Ghibli Park ¥3,300 on a weekday, teamLab Borderless from ¥3,400 and teamLab Planets from ¥3,800, a Universal Studios Japan 1-Day Studio Pass ¥8,400–¥11,900 by date and a Tokyo Disneyland or DisneySea 1-Day Passport ¥8,900–¥12,400 by date (official sites, checked ${checkedLabel(MAJOR_CHECKED)}). Across the ${S.paidCount} paid attractions in the full table on this page, the median lowest adult ticket is ${yen(S.medianAdultYen)}, read off each operator's own site (most recently on ${AS_OF}). The cheapest is ${names(S.cheapestPaid)} at ${yen(S.minPaidYen)}; the highest starting price is ${names(S.dearest)} at ${yen(S.maxPaidYen)}${S.dearest[0]?.pricing === "variable" ? " and up, priced by date" : ""}. By type: ${GROUP_ORDER.map((g) => `${PRICE_GROUP_LABELS[g].label.toLowerCase()} ${groupRange(g)}`).join("; ")}. ${S.freeCount} attractions here charge nothing at all, and many public museums, zoos, gardens and castles let children in free.`,
  },
  {
    q: "Which Japan attractions need advance booking?",
    a: "Five of the best-known need a ticket bought before you arrive: Tokyo Disneyland and DisneySea (dates open two months ahead at 14:00 JST), Universal Studios Japan, Ghibli Park (each month opens on the 10th at 14:00 JST), the Ghibli Museum and teamLab Planets, which sell date- or time-specified tickets only and nothing at the gate. teamLab Borderless is worth booking once your dates are fixed — tickets bought on site cost ¥200 more — and Shibuya Sky needs booking only for a sunset slot, two weeks ahead; Tokyo Skytree is ¥500 cheaper booked ahead. Tokyo Tower, and most temples, castles, gardens and museums, are walk-up at the same price.",
  },
  {
    q: "How much does a day of sightseeing in Tokyo cost?",
    a: "Admissions plus a ¥1,000 24-hour Tokyo Subway Ticket come to about ¥2,500 for a free-leaning day (the Tokyo Metropolitan Government deck, Shinjuku Gyoen ¥500, the Tokyo National Museum ¥1,000) and from ¥7,000 to ¥8,200 for a day with paid highlights such as teamLab Planets (from ¥3,800) and Shibuya Sky (¥2,700, or ¥3,400 for sunset). A Tokyo Disney day is ¥8,900–¥12,400 for the 1-Day Passport alone. Food, hotel and the train to Maihama are not included.",
  },
  {
    q: "Which Japan attractions sell out?",
    a: "Three kinds: Shibuya Sky's sunset slots, which go first after each date opens at 00:00 JST two weeks ahead; teamLab's timed slots, which teamLab itself says can sell out — Biovortex Kyoto especially on weekends and holidays; and the Ghibli tickets, where Ghibli Park opens a whole month of dates on the 10th at 14:00 JST two months ahead and the Ghibli Museum sells nothing at the door. Tokyo Disney and Universal Studios Japan sell date-specified tickets only, with no gate sales at Disney, so a ticket for your date is the entry itself. Tokyo Tower and Tokyo Skytree sell same-day tickets.",
  },
  {
    q: "Do I need to book Japan attraction tickets in advance?",
    a: `For the big ones, yes: Tokyo Disneyland and DisneySea, Universal Studios Japan, Ghibli Park, the Ghibli Museum and teamLab Planets sell only date-specified tickets or nothing at the gate, so book them before you fly. Shibuya Sky needs booking only for a sunset slot, and Tokyo Skytree is ¥500 cheaper booked ahead. ${S.mustBook.length} of the ${ROW_COUNT} here sell only a date- or time-specified ticket that has to be bought before you arrive: ${names(S.mustBook)}. ${S.noSameDay.length ? `${names(S.noSameDay)} sell no same-day tickets at the gate at all. ` : ""}Another ${attractionPrices.filter((p) => p.booking === "Advised").length} are worth booking — slots sell out or online is cheaper — and the other ${S.noBooking.length} are walk-up. Universal Studios Japan also sells date-specified Studio Passes only, at ¥8,400–¥11,900 by date in its official store calendar.`,
  },
  {
    q: "Which Japanese attractions raised prices in 2026?",
    a: `${REVISED_2026.length} in this table have a 2026 fee revision announced on their own official site: ${REVISED_2026.map((r) => `${r.name} (${r.revisionNote}, from ${d(r.revisedOn)})`).join("; ")}. The table lists only revisions the operator itself publishes.`,
  },
  {
    q: "Is it cheaper to buy attraction tickets online?",
    a: `Sometimes, by ¥100 to ¥500 a ticket. Shibuya Sky is ${PRICES.shibuyaSky.adult} online against ${PRICES.shibuyaSky.atDoor} at the counter (before / from 15:00), Tokyo Skytree's counter adds a ¥500 fee, and teamLab Borderless and Tokyo Tower's Top Deck Tour are ¥200 more on site; the Hakone Open-Air Museum is ¥200 cheaper online and Matsumoto Castle's e-ticket ¥100 below paper. Tokyo Tower's Main Deck is ${PRICES.tokyoTower.adult} either way, and most temple and museum admissions have no online price at all. For Tokyo Disney, USJ, Ghibli Park and teamLab Planets, online is not cheaper — it is the only way in.`,
  },
  {
    q: "Is it cheaper to buy a pass or individual attraction tickets in Japan?",
    a: "It depends on the pass, and the four in the pass comparison have a clear break-even. The Tokyo Subway Ticket is transport only — against Tokyo Metro fares of ¥178 to ¥324 a ride, the ¥1,000 24-hour tier needs five or six rides in one window. The ¥3,500 Osaka Amazing Pass competes with admissions directly: Osaka Castle (¥1,200), the Umeda Sky Building (¥2,000) and the Tombori River Cruise (¥2,000) are ¥5,200 at the gate, though Universal Studios Japan and the Kaiyukan are not included. The ¥7,100 two-day Hakone Freepass pays for itself if you ride the whole loop, where the ropeway alone is ¥2,000 one way. The WEST QR Kansai Area Pass is decided by the airport run. A pass bought for a light day almost never adds up.",
  },
  {
    q: "Why does the same Japanese ticket show different prices?",
    a: `Because ${S.variable.length} of the ${ROW_COUNT} attractions here price by date or time of day rather than at a flat rate — the table publishes a range or a "from" price for those. A Sanrio Puroland Day Passport is ${PRICES.sanrioPuroland.adult}, LEGOLAND Japan and Fuji-Q Highland move by thousands of yen across their calendars, and Shibuya Sky costs more from 15:00. On those tickets, moving your visit by a day saves more than shopping around between sellers.`,
  },
  {
    q: "Do Japanese attractions charge a child price?",
    a: "Almost all of them, but the age bands differ by venue — the table's child column names the band for each one. Temples and museums typically use elementary and junior high school age, observation decks start charging around age 4 to 6, and theme parks treat teenagers as juniors. Many public sites are free for children of junior high age and younger — Shinjuku Gyoen, the Edo-Tokyo Museum, the Peace Memorial Museum, Nagoya Castle and Asahiyama Zoo among them — and the Tokyo National Museum and, since March 2026, Himeji Castle are free for everyone under 18. The Osaka Amazing Pass sells no child pass at all.",
  },
  {
    q: "How current are the prices on this page, and can I reuse them?",
    a: `Every row carries the date its figures were read and a link to the official page. ${FRESH} of ${ROW_COUNT} were read on ${AS_OF}; the rest keep their last official reading because the operator's page could not be read that day, and say so. ${PRICE_UPDATE_POLICY} The full table is a free CSV under CC BY 4.0 — cite the page URL and check date.`,
  },
];

/** FAQPage carries the five questions this page is built to answer; the visible list keeps all of them. */
const FAQ_SCHEMA_QS = new Set([
  "How much do attractions cost in Japan in 2026?",
  "Which Japan attractions need advance booking?",
  "Is it cheaper to buy attraction tickets online?",
  "Which Japan attractions sell out?",
  "How much does a day of sightseeing in Tokyo cost?",
]);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const muted = { display: "block", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 400 } as const;

/** One table row. Null fields print as a blank cell — never a guess. */
function PriceRow({ price }: { price: AttractionPrice }) {
  const row = priceRows.find((r) => r.id === price.id)!;
  const guide = rowGuide(price);
  return (
    <tr>
      <td className={styles.tdProvider}>
        {guide ? (
          <Link href={guide} style={{ color: "var(--text)", fontWeight: 600 }}>
            {price.name}
          </Link>
        ) : (
          <strong>{price.name}</strong>
        )}
        <span style={{ ...muted, fontSize: "0.78rem" }}>
          {price.ticket} · {price.area}
        </span>
      </td>
      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>
        {price.adult}
        {price.atDoor && <span style={muted}>{price.atDoor} at the door</span>}
        {price.pricing === "variable" && <span style={muted}>priced by date/time</span>}
      </td>
      <td className={styles.tdPrice} style={{ fontWeight: 500 }}>
        {price.child ?? ""}
        {price.childAges && <span style={muted}>{price.childAges}</span>}
      </td>
      <td style={{ fontSize: "0.86rem" }}>
        {price.sameDay ? <strong>{price.sameDay}</strong> : <span style={{ color: "var(--text-muted)" }}>Not published</span>}
      </td>
      <td style={{ fontSize: "0.86rem" }}>
        <strong>{price.booking}</strong>
        {price.bookingNote && <span style={{ ...muted, fontSize: "0.78rem" }}>{price.bookingNote}</span>}
      </td>
      <td style={{ fontSize: "0.8rem" }}>{price.hours ?? ""}</td>
      <td style={{ fontSize: "0.8rem" }}>
        <span style={{ whiteSpace: "nowrap" }}>{d(price.checked)}</span>
        <a href={price.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" style={{ ...muted, textDecoration: "underline" }}>
          {price.source}
        </a>
        {price.revised && (
          <span style={{ ...muted, color: "var(--accent)" }}>
            Fee revised {d(price.revised.date)}: {price.revised.note}
          </span>
        )}
        {row.changedOn && (
          <span style={{ ...muted, color: "var(--accent)" }}>
            Changed since {d(row.previousChecked)} ({row.previousAdult})
          </span>
        )}
        {price.note && <span style={muted}>{price.note}</span>}
      </td>
      <td style={{ fontSize: "0.8rem" }}>
        {guide && (
          <Link href={guide} style={{ color: "var(--text)", fontWeight: 600, display: "block" }}>
            Our guide →
          </Link>
        )}
        {price.klook && (
          <KlookLink
            href={price.klook.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            style={{ color: "var(--accent)", fontWeight: 600, display: "block", marginTop: "0.3rem" }}
          >
            {price.klook.label} →
          </KlookLink>
        )}
      </td>
    </tr>
  );
}

/**
 * The pass-versus-single-tickets question, directly under the pass table whose
 * rows it is about. Prices are the operators' own and dated; the Klook CTA on each
 * row is the pass itself, not a reseller's price.
 */
function PassComparison() {
  return (
    <section id="pass-or-single-tickets" className={styles.comparisonSection}>
      <span className={styles.sectionLabel}>Pass or single tickets</span>
      <h2 className={styles.sectionTitle}>Should I buy a city pass instead of single tickets?</h2>
      <p className={styles.bodyText}>
        Only when the pass replaces things you were going to pay for anyway — and for three of the four below, two
        admissions or five short subway rides in one day is the whole of the test. A pass bought for a light day, or
        for a day built around something it does not cover, costs more than the tickets it replaced.
      </p>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["Pass", "What it covers", "Where it breaks even", "Official price", "Buy"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PASS_ROWS.map((row) => (
                <tr key={row.pass}>
                  <td className={styles.tdProvider}>
                    <Link href={row.href} style={{ color: "var(--text)", fontWeight: 600 }}>
                      {row.pass}
                    </Link>
                  </td>
                  <td style={{ fontSize: "0.86rem" }}>{row.covers}</td>
                  <td style={{ fontSize: "0.86rem" }}>{row.breakEven}</td>
                  <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>
                    {row.price}
                    <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 400 }}>
                      {row.source}
                    </span>
                  </td>
                  <td style={{ fontSize: "0.82rem" }}>
                    <KlookLink
                      href={row.url}
                      target="_blank"
                      rel="sponsored nofollow noopener"
                      style={{ color: "var(--accent)", fontWeight: 600 }}
                    >
                      {row.cta}
                    </KlookLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
        Pass prices and the fares they are measured against are the operators&apos; own, with the date each was read
        in the price column. The Buy column goes to Klook, which pays us a commission at no extra cost to you — no
        Klook price is quoted, because Klook prices change by date.
      </p>
    </section>
  );
}

/**
 * The day-tour question, under the temple, shrine and castle table. Deliberately not a
 * price comparison — see the TOUR_ROWS comment.
 */
function DayTours() {
  return (
    <section className={styles.bodySection}>
      <span className={styles.sectionLabel}>Tour or tickets</span>
      <h2 className={styles.sectionTitle}>Is a day tour cheaper than buying tickets yourself?</h2>
      <p className={styles.bodyText}>
        On the admissions alone, no — and that is the wrong comparison. The temple, shrine and castle gate fees in the city tables above run from ¥300 to
        ¥2,500, so no guided day undercuts them. What a day tour replaces is everything around them: the coach seat
        out of Tokyo, the ferry or the mountain bus, and the ordering of a day that otherwise needs four changes and
        a timetable.
      </p>
      <p className={styles.bodyText}>
        So the thing to read on a listing is its inclusions, not its price. Tours differ on whether a temple
        admission is inside the booking or collected on the day — the ¥800 Great Buddha Hall fee at Todai-ji is the
        clearest example in the city tables above — and on whether the paid legs of a route, like the ¥2,000 Hakone
        ropeway and the ¥1,200 Lake Ashi cruise, are covered. A tour that includes those is doing more than driving
        you there.
      </p>
      <ul className={styles.pickList}>
        {TOUR_ROWS.map((tour) => (
          <li key={tour.url}>
            <span className={styles.proIcon}>▸</span>
            <span>
              <strong>{tour.title}</strong> — {tour.covers}{" "}
              <KlookLink
                href={tour.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}
              >
                {tour.cta}
              </KlookLink>
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
        These go to Klook, which pays us a commission at no extra cost to you. What each line states is what the
        listing itself covers; prices and availability are Klook&apos;s, so check the listing for your
        date.
      </p>
    </section>
  );
}

const MUST_BOOK_NAMES = names(S.mustBook);

export default function JapanAttractionTicketPricesPage({ updated }: { updated: PageUpdated }) {
  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Japan Attraction Ticket Prices 2026",
    description: `Official admission prices of ${ROW_COUNT} Japanese attractions — observation decks, museums, aquariums, theme parks, temples, shrines, castles, gardens, passes and ropeways — read from each operator's own website, with adult and child price, child age band, price at the door, fixed or date-based pricing, advance-booking rule, same-day ticket sales, opening hours, announced fee revisions, the previous reading, check date and source URL for every row.`,
    url: PAGE_URL,
    keywords: ["Japan attraction prices", "admission fees", "ticket prices", "Japan travel", "official prices", "price increases 2026"],
    dateModified: S.lastChecked,
    temporalCoverage: `${S.firstChecked}/${S.lastChecked}`,
    spatialCoverage: { "@type": "Place", name: "Japan" },
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    creator: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": ORGANIZATION_ID },
    variableMeasured: [
      "adult_price", "adult_min_jpy", "adult_max_jpy", "child_price", "child_ages", "price_at_door", "pricing",
      "advance_booking", "same_day_tickets", "hours", "price_revised_on", "price_revision", "previous_adult_price",
      "checked_on", "source_url",
    ],
    distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}${PRICE_CSV_PATH}` }],
  };

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={PAGE_URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated }),
          }}
        />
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
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Things to Do",
                  item: "https://www.japan-travel-kit.com/guides/attractions",
                },
                { "@type": "ListItem", position: 4, name: "Attraction Ticket Prices", item: PAGE_URL },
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
          <span className={styles.breadCurrent}>Attraction Ticket Prices</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>{ANSWER}</p>
          <div className={styles.heroBadges}>
            {[`${ROW_COUNT} attractions`, "Official prices only", `Checked to ${AS_OF}`, "Free CSV"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Answer first (task-jtk-20261118-03, R03 29 Nov): price range, then what must be booked ahead, in the first paragraph. */}
        <p className={styles.bodyText} style={{ fontSize: "1.02rem" }}>
          Japan&apos;s best-known attraction tickets cost ¥1,500 to ¥12,400 for an adult in 2026, from Tokyo Tower
          (¥1,500) to a Tokyo Disneyland or DisneySea 1-Day Passport (¥8,900–¥12,400 by date), on each operator&apos;s
          own site on {checkedLabel(MAJOR_CHECKED)}. Tokyo Skytree is from ¥1,800, Shibuya Sky ¥2,700 (¥3,400 from 15:00),
          Ghibli Park ¥3,300 on a weekday, teamLab Borderless from ¥3,400, teamLab Planets from ¥3,800 and a Universal
          Studios Japan 1-Day Studio Pass ¥8,400–¥11,900 by date. Tokyo Disney, USJ, Ghibli Park, the Ghibli Museum and
          teamLab Planets must be booked before you fly, because all five sell date-specified tickets only; teamLab
          Borderless and Shibuya Sky&apos;s sunset slots are worth booking as soon as your dates are fixed, and Tokyo
          Tower and Skytree can be bought on the day. The{" "}
          {ROW_COUNT} official prices are compared by city below — Tokyo, Osaka, Kyoto and the rest of Japan — with{" "}
          {A35_EXTRA_COUNT} more single-ticket pages linked under each city. For what these add up to across a whole trip, see the{" "}
          <Link href="/guides/money/japan-travel-budget" className={tools.inlineLink}>Japan travel budget</Link> and{" "}
          <Link href="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>Tokyo trip cost</Link> guides.
        </p>

        {/* Disclosure */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> The Klook links on this page — the last column of the tables, and
            the passes, tours and hotels in the sections around them — are affiliate links. We may earn a small
            commission if you book through them, at no extra cost to you. Every price on this page is the
            operator&apos;s own, not a reseller&apos;s.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Headline tickets (task-jtk-20261118-03) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The big tickets</span>
          <h2 className={styles.sectionTitle}>How much do attractions cost in Japan in 2026?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ¥1,500 for Tokyo Tower up to ¥8,400–¥11,900 for a USJ Studio Pass and ¥8,900–¥12,400 for a Tokyo Disney
            1-Day Passport, with the deck and teamLab tickets in between at ¥1,800–¥3,800. The price is the easy part;
            what decides your plans is the three booking columns — whether to book ahead, whether it sells out, and
            whether the gate sells anything on the day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Attraction", "Adult (official)", "Book ahead?", "Sells out?", "Same-day ticket?", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} style={{ fontSize: "0.9rem", background: "var(--paper-alt, #f6f5f2)" }}>
                      <strong>
                        Bottom line — what most people should book in advance: Tokyo Disney, Universal Studios Japan,
                        Ghibli Park, the Ghibli Museum and teamLab Planets.
                      </strong>{" "}
                      None of the five sells a ticket at the gate. Book teamLab Borderless and a Shibuya Sky sunset slot
                      once your dates are fixed; buy Tokyo Tower and Skytree on the day.
                    </td>
                  </tr>
                  {MAJOR_ROWS.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>
                        <Link href={row.href} style={{ color: "var(--text)", fontWeight: 600 }}>
                          {row.name}
                        </Link>
                        <span style={muted}>{row.ticket}</span>
                      </td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.9rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bookAhead}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.sellsOut}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.sameDay}</td>
                      <td style={{ fontSize: "0.82rem" }}>
                        {row.klookUrl ? (
                          <KlookLink
                            href={row.klookUrl}
                            target="_blank"
                            rel="sponsored nofollow noopener"
                            style={{ color: "var(--accent)", fontWeight: 600 }}
                          >
                            {row.klookLabel} on Klook →
                          </KlookLink>
                        ) : (
                          <span style={{ color: "var(--text-muted)" }}>Official channel only</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {MAJOR_CHECKED}</strong> (Ghibli Park and Ghibli Museum: release rules as read on
            2026-11-29 and 2026-11-11). Disney range for 9 Dec 2026 – 6 Mar 2027 and USJ range for 9 Dec 2026 – 9 Feb
            2027, from each park&apos;s own price calendar. Official pages:{" "}
            {MAJOR_SOURCES.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " · "}
                <a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                  {s.label}
                </a>
              </span>
            ))}
            . Prices are the operators&apos; own; the Book column goes to Klook, which pays us a commission at no extra
            cost to you, and no Klook price is quoted because it changes by date. Which reseller to use for these
            tickets is set out in{" "}
            <Link href="/guides/attractions/klook-vs-kkday-japan" className={tools.inlineLink}>Klook vs KKday</Link>
            . Every other attraction is in the full tables below and on the{" "}
            <Link href="/guides/attractions" className={tools.inlineLink}>what to book in advance hub</Link>.
          </p>
        </section>

        {/* F (task-jtk-20261208-03): directly under the 2% ticket table — the Fuji day tour (6.5%), the Tokyo
            subway and Osaka passes (5%) and Klook eSIM (20%), as compact same-day cards. The longer hotel list
            (attractionPricesSameTripPrep) moved below the advance-booking table. */}
        <KlookSameDayCards
          heading="Book before you go: the rest of the days your tickets fix"
          cards={BOOK_BEFORE_CARDS}
          footnote={
            <>
              The passes against single tickets are worked out in{" "}
              <a href="#pass-or-single-tickets" className={tools.inlineLink}>Should I buy a city pass instead of single tickets?</a>{" "}
              below, and the subway pass itself in the{" "}
              <Link href="/guides/attractions/tokyo-subway-ticket" className={tools.inlineLink}>Tokyo Subway Ticket guide</Link>.
            </>
          }
        />

        {/* A29 (27 Nov 2026): the next step right under the answer — this page sent 0 affiliate_click
            in GA4 for 20–26 Nov. Cards per path in lib/next-step.ts. */}
        <NextStepCards />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Book ahead or not</span>
          <h2 className={styles.sectionTitle}>Which Japan attractions need advance booking?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Tokyo Disney, Universal Studios Japan, Ghibli Park, the Ghibli Museum and teamLab Planets do — book them
            before you fly. For the observation decks it is only for a sunset slot or to skip a counter fee, and most
            temples, castles and museums are walk-up.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Book in advance?", "Which attractions", "Why"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PREBOOK_ROWS.map((row, i) => (
                    <tr key={row.answer}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.answer}</strong> : row.answer}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.which}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {MAJOR_CHECKED}</strong>, on the same official pages as the table above (teamLab
            Biovortex Kyoto:{" "}
            <a href="https://art.team-lab.cn/en/e/kyoto" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              teamLab&apos;s Kyoto page
            </a>
            , 2026-11-11). Sale dates for each ticket are in its own guide —{" "}
            <Link href="/guides/attractions/shibuya-sky-tickets" className={tools.inlineLink}>Shibuya Sky</Link>,{" "}
            <Link href="/guides/attractions/ghibli-park-tickets" className={tools.inlineLink}>Ghibli Park</Link>,{" "}
            <Link href="/guides/attractions/tokyo-disney-tickets" className={tools.inlineLink}>Tokyo Disney</Link> and{" "}
            <Link href="/guides/attractions/usj-tickets-express-pass" className={tools.inlineLink}>USJ</Link>. The
            Warner Bros. studio tour in Nerima sells dated, timed slots only up to a published end date, so check{" "}
            <Link href="/guides/attractions/warner-bros-studio-tour-tokyo-tickets" className={tools.inlineLink}>Harry Potter Studio Tour Tokyo tickets</Link>{" "}
            before you fix that day.
          </p>
        </section>

        {/* F (task-jtk-20261208-03): the online-vs-counter question as its own H2, official prices read 9 Dec 2026. */}
        <section id="online-vs-gate" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Online or at the gate</span>
          <h2 className={styles.sectionTitle}>Is it cheaper to buy attraction tickets online?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Sometimes, by ¥200 to ¥500 a ticket: Tokyo Skytree&apos;s counter adds ¥500, Shibuya Sky is ¥300 more at
            the counter, and teamLab Borderless and Tokyo Tower&apos;s Top Deck Tour are ¥200 more on site. For Tokyo
            Disney, USJ, Ghibli Park and teamLab Planets online is not the cheaper option but the only one, and Tokyo
            Tower&apos;s Main Deck is ¥1,500 either way.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Online (official)", "At the counter", "Difference"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={{ fontSize: "0.9rem", background: "var(--paper-alt, #f6f5f2)" }}>
                      <strong>Bottom line: buying online saves ¥200–¥500 at most; it is booking the slot that matters.</strong>
                    </td>
                  </tr>
                  {ONLINE_VS_GATE.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.online}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.gate}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {MAJOR_CHECKED}</strong> on{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              shibuya-scramble-square.com
            </a>
            ,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyo-skytree.jp
            </a>
            ,{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              teamlab.art
            </a>{" "}
            and{" "}
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyotower.co.jp
            </a>
            . The full tables below carry the at-the-door price for every other attraction that publishes one.
          </p>
        </section>

        <KlookTripPrep
          label="Book on the same day"
          heading="What to Book on the Same Day as Your Tickets"
          intro="The tickets above fix your dates. These are the other parts of the same days that can be booked online before you fly:"
          items={attractionPricesSameTripPrep}
          headingLevel={3}
        />

        {/* R03 (29 Nov 2026): the Tokyo day-cost question, from rows of the Tokyo table below. */}
        <section id="tokyo-sightseeing-day-cost" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>A day in Tokyo</span>
          <h2 className={styles.sectionTitle}>How much does a day of sightseeing in Tokyo cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            About ¥2,500 to ¥8,200 a person in admissions and a 24-hour subway ticket, depending on how many paid
            highlights you fit in; a Tokyo Disney day is ¥8,900–¥12,400 for the 1-Day Passport alone. Food and the hotel
            come on top — the{" "}
            <Link href="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>Tokyo trip cost</Link> guide adds them up.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Day", "Tickets (adult, official)", "Admissions + subway"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={{ fontSize: "0.9rem", background: "var(--paper-alt, #f6f5f2)" }}>
                      <strong>Bottom line: budget ¥2,500 for a free-leaning day and ¥7,000–¥8,200 for a day of paid highlights.</strong>{" "}
                      The 24-hour Tokyo Subway Ticket (¥1,000) covers every Tokyo Metro and Toei line between them.
                    </td>
                  </tr>
                  {TOKYO_DAYS.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider}>{row.day}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.plan}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.9rem" }}>{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {MAJOR_CHECKED}</strong> for Tokyo Tower, Tokyo Skytree, teamLab, Shibuya Sky and Tokyo
            Disney (official pages linked under the ticket table above); the Tokyo Metropolitan Government deck, Shinjuku
            Gyoen, the Tokyo National Museum, Sumida Aquarium and the Tokyo Subway Ticket carry their own check date and
            official link in the Tokyo table below. For the whole trip, see the{" "}
            <Link href="/guides/money/japan-travel-budget" className={tools.inlineLink}>Japan travel budget</Link>.{" "}
            <KlookLink
              href={tokyoSubwayTicket.url}
              target="_blank"
              rel="sponsored nofollow noopener"
              style={{ color: "var(--accent)", fontWeight: 600 }}
            >
              Tokyo Subway Ticket on Klook →
            </KlookLink>
          </p>
        </section>

        {/* Quick answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Official prices checked</p>
                <p className={styles.verdictStatValue}>{ROW_COUNT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Median adult ticket ({S.paidCount} paid)</p>
                <p className={styles.verdictStatValue}>{yen(S.medianAdultYen)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Must be booked ahead</p>
                <p className={styles.verdictStatValue}>{S.mustBook.length}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Official fee rises in 2026</p>
                <p className={styles.verdictStatValue}>{REVISED_2026.length}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>The short version:</strong> most of Japan is walk-up. Only {S.mustBook.length} of the {ROW_COUNT}{" "}
              attractions below sell nothing but a date- or time-specified ticket bought in advance — {MUST_BOOK_NAMES}.{" "}
              {S.variable.length} price by date or time of day, so the figure here is a floor or a range. The cheapest
              paid ticket is {names(S.cheapestPaid)} at {yen(S.minPaidYen)}; the highest starting price is{" "}
              {names(S.dearest)} at {yen(S.maxPaidYen)}. The date and hour each of those goes on sale is in{" "}
              <Link href="/guides/attractions" style={{ color: "var(--text)", fontWeight: 600 }}>
                Japan attraction tickets: what to book in advance
              </Link>.
            </p>
          </div>
        </div>

        {/* Bookings next to the answer (task jtk-20261118-P01): day tours 6.5%, Osaka Amazing Pass 5%, Klook eSIM 20%. */}
        <KlookTripPrep
          label="Book on the same trip"
          heading="Tours, Passes and Data to Book With Your Tickets"
          intro="If you are booking the advance-only tickets in the answer above, these are the other parts of the same trip that can be booked online before you fly:"
          items={attractionsHubSameTripPrep}
          headingLevel={3}
        />

        <EsimCtaTop />

        {/* 2026 increases */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price changes</span>
          <h2 className={styles.sectionTitle}>Japan Attraction Price Increases in 2026</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {REVISED_2026.length} attractions in this table have a 2026 fee revision announced on their own official
            site. Only revisions the operator publishes are listed — where the notice gives no old figure, the row says
            so rather than reconstructing it. Dates after {AS_OF} are announced but not yet in force.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Attraction", "From", "What changed", "Adult now", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {REVISED_2026.map((r) => (
                    <tr key={r.id}>
                      <td className={styles.tdProvider}>
                        {r.href ? (
                          <Link href={r.href} style={{ color: "var(--text)", fontWeight: 600 }}>{r.name}</Link>
                        ) : (
                          <strong>{r.name}</strong>
                        )}
                        <span style={muted}>{r.area}</span>
                      </td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>
                        {d(r.revisedOn)}
                        {r.revisedOn! > S.lastChecked! && <span style={muted}>announced, not yet in force</span>}
                      </td>
                      <td style={{ fontSize: "0.85rem" }}>{r.revisionNote}</td>
                      <td className={styles.tdPrice}>{r.adult}</td>
                      <td style={{ fontSize: "0.8rem" }}>
                        <a href={r.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                          {r.source}
                        </a>
                        <span style={muted}>checked {d(r.checked)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem" }}>
            Against our previous readings: {WITH_HISTORY.length} rows have an earlier check on this site, and{" "}
            {S.changed.length === 0
              ? `none of them changed by the ${AS_OF} check — the increases above were already in our guides or take effect later.`
              : `${S.changed.length} changed (${names(S.changed)}) — marked "Changed since" in the tables.`}{" "}
            Revisions from earlier years that the operators still publish (Hakone Ropeway October 2025, Osaka Castle and
            Matsumoto Castle April 2025, Kasuga Taisha October 2024) are shown on their rows below.
          </p>
        </section>

        {/* Before you book — the trip decisions a ticket depends on */}
        <div className={styles.verdictBox} style={{ marginTop: "1.5rem" }}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Before you book tickets</span>
          </div>
          <div className={styles.verdictBody}>
            <ul className={styles.pickList}>
              {BEFORE_BOOKING.map((item) => (
                <li key={item.title}>
                  <span className={styles.proIcon}>▸</span>
                  <span>
                    <strong>{item.title}</strong> — {item.body}{" "}
                    {item.links.map((link, i) => (
                      <span key={link.href}>
                        {i > 0 && " · "}
                        <Link href={link.href} style={{ color: "var(--text)", fontWeight: 600 }}>
                          {link.label} →
                        </Link>
                      </span>
                    ))}
                    {". "}
                    {item.klook.map((product, i) => (
                      <span key={product.url}>
                        {i > 0 && " · "}
                        <KlookLink
                          href={product.url}
                          target="_blank"
                          rel="sponsored nofollow noopener"
                          style={{ color: "var(--accent)", fontWeight: 600 }}
                        >
                          {product.label} →
                        </KlookLink>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: "0.75rem 0 0" }}>
              The Klook links here are affiliate links and pay us a commission at no extra cost to you. No price is
              quoted for them: Klook prices change by date, so check the listing for yours.
            </p>
          </div>
        </div>

        {/* How to read */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>How to read this</span>
          <h2 className={styles.sectionTitle}>Official Prices, and the Date Each Was Read</h2>
          <p className={styles.bodyText}>
            Every figure is the operator&apos;s own, read off its official website — the venue, the temple or shrine,
            the city or prefecture that runs a public site — never a reseller&apos;s. Every row states the date it was
            read and links the exact page. Where an operator publishes nothing, or its page could not be read, the cell
            is left blank instead of guessed; {ROW_COUNT - FRESH} rows whose page could not be re-read on {AS_OF} keep
            their last official reading and say so.
          </p>
          <p className={styles.bodyText}>
            &quot;Adult&quot; is the standard adult admission. For the {S.variable.length} date-priced attractions it is
            the range or the &quot;from&quot; figure the operator publishes; the median above uses the lowest adult price
            of each paid row. &quot;Must be booked&quot; means the operator sells only date- or time-specified tickets in
            advance; &quot;Advised&quot; means slots can sell out or the online price is lower.
          </p>
        </section>

        {/* The table, by city (R03, 29 Nov 2026) */}
        {CITY_TABLES.map((city) => {
          const rows = cityRows(city);
          if (!rows.length) return null;
          const paid = rows.filter((r) => r.adultMinYen).map((r) => r.adultMinYen as number);
          const must = rows.filter((r) => r.booking === "Required");
          const free = rows.filter((r) => r.adultMinYen === 0 || r.adult === "Free");
          const more = a35ForCity(city.key);
          const mustList = must.map((p) => p.name).join("; ");
          const cheapest = rows.filter((r) => r.adultMinYen === Math.min(...paid));
          const walkUp = rows.filter((r) => r.sameDay === "Yes").length;
          return (
            <Fragment key={city.key}>
              <section id={`${city.key}-ticket-prices`} className={styles.comparisonSection}>
                <span className={styles.sectionLabel}>{city.label} · {rows.length} tickets</span>
                <h2 className={styles.sectionTitle}>{city.h2}</h2>
                <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
                  {rows.length} official prices{paid.length ? `, from ${yen(Math.min(...paid))} to ${yen(Math.max(...paid))} for the lowest adult ticket` : ""}
                  {free.length ? `, ${free.length} free` : ""}.{" "}
                  {must.length
                    ? `Book ${mustList} before you arrive — ${must.length === 1 ? "it sells" : "they sell"} date- or time-specified tickets only.`
                    : "Nothing here has to be booked before you arrive."}
                  {city.key === "osaka" && " Universal Studios Japan, which prices by date and sells date-specified tickets only, is in the ticket table at the top of the page."}
                </p>
                <div className={styles.tableWrap}>
                  <div className={styles.tableScroll}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          {["Attraction", "Adult (official)", "Child", "Ticket on the day?", "Book ahead?", "Hours", "Checked / source", "Links"].map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td colSpan={8} style={{ fontSize: "0.9rem", background: "var(--paper-alt, #f6f5f2)" }}>
                            <strong>
                              Bottom line for {city.label}:{" "}
                              {must.length ? `${must.length} must be booked ahead` : "nothing must be booked ahead"}, {walkUp} sell
                              same-day tickets
                            </strong>
                            {cheapest.length > 0 && `; the cheapest paid entry is ${names(cheapest)} at ${yen(cheapest[0].adultMinYen)}`}.
                            Must-book rows come first.
                          </td>
                        </tr>
                        {rows.map((price) => (
                          <PriceRow key={price.id} price={price} />
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {more.length > 0 && (
                  <>
                    <p className={styles.bodyText} style={{ margin: "1.25rem 0 0.5rem", fontWeight: 600 }}>
                      More {city.key === "other" ? "tickets and passes around Japan" : `${city.label} tickets and passes`}, each with its own page:
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "0.5rem 1.25rem",
                        fontSize: "0.84rem",
                      }}
                    >
                      {more.map((a) => (
                        <li key={a.href}>
                          <Link href={a.href} style={{ color: "var(--text)", fontWeight: 600 }}>
                            {shortTitle(a.title)}
                          </Link>
                          <span style={muted}>{a.desc}</span>
                        </li>
                      ))}
                    </ul>
                    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      Prices on these pages were read on each operator&apos;s own site on 27–28 November 2026; every page
                      links its official source.
                    </p>
                  </>
                )}
              </section>
            </Fragment>
          );
        })}

        <PassComparison />
        <DayTours />

        <p className={styles.bodyText} style={{ fontSize: "0.85rem" }}>
          <strong>Last checked: {AS_OF}.</strong> {PRICE_UPDATE_POLICY} When an operator changes a price between checks,
          its site is right and this table is out of date — the date and link on every row are there so you can tell.
        </p>

        <BookingEsimCard lead="Tickets booked? Get mobile data before you land." />

        {/* What is not here */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Not in the table</span>
          <h2 className={styles.sectionTitle}>Checked, but No Official Price to Record</h2>
          <p className={styles.bodyText}>
            These were checked on their official sites on {AS_OF} and left out of the table rather than filled with a
            figure from somewhere else.
          </p>
          <div className={styles.stepsList}>
            {unpricedAttractions.map((item, i) => (
              <div key={item.id} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>
                    {item.href ? (
                      <Link href={item.href} style={{ color: "var(--text)" }}>{item.name} →</Link>
                    ) : (
                      item.name
                    )}{" "}
                    <span style={{ fontWeight: 400, color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      ({item.area}, {item.status === "closed" ? "closed" : "page unreadable"})
                    </span>
                  </p>
                  <p className={styles.stepDesc}>
                    {item.reason}{" "}
                    <a href={item.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                      Official page
                    </a>
                  </p>
                </div>
              </div>
            ))}
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>{unpricedAttractions.length + 1}</span>
              <div className={styles.stepBody}>
                <p className={styles.stepTitle}>
                  <Link href="/guides/attractions/sumo-tokyo-tickets" style={{ color: "var(--text)" }}>
                    Grand Sumo tournament tickets →
                  </Link>
                </p>
                <p className={styles.stepDesc}>
                  Seat prices vary by tier and by tournament day, and the official sale opens on a schedule rather than
                  at a fixed price, so there is no single admission to list. The guide covers the tiers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Data */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Data</span>
          <h2 className={styles.sectionTitle}>Download and Cite This Data</h2>
          <p className={styles.bodyText}>
            The full table — every attraction, adult and child price, age band, door price, pricing type, booking
            rule, same-day sales, hours, announced revisions, previous reading, check date and source URL — is a free
            CSV:{" "}
            <a href={PRICE_CSV_PATH} className={tools.inlineLink} download>
              japan-attraction-prices.csv
            </a>{" "}
            ({ROW_COUNT} rows). You may reuse it under{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={tools.inlineLink}>
              CC BY 4.0
            </a>{" "}
            with a link back to this page.
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "0.4rem" }}>
            <strong>Cite this data</strong>
          </p>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              background: "var(--paper-alt, #f6f5f2)",
              border: "1px solid var(--rule)",
              borderRadius: "var(--radius-sm)",
              padding: "0.8rem 1rem",
              fontSize: "0.85rem",
              userSelect: "all",
            }}
          >
            {CITE}
          </pre>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Short form: {ANSWER}
          </p>
          <p className={styles.bodyText}>
            <strong>Last checked: {AS_OF}.</strong> {PRICE_UPDATE_POLICY} Rows whose figures move get the old reading
            kept as history, so the CSV&apos;s previous_adult_price and changed_since_previous_check columns show what
            changed and when. For mobile data prices on the same terms, see our{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>Japan eSIM price tracker</Link>.
          </p>
        </section>

        <p className={styles.bodyText}>
          Fuji-Q Highland is priced by date and its entry is free; the 1-Day Pass against paying ¥2,000 per big coaster, the Toku-Q Pack bus bundle and the full pass table are in our <Link href="/guides/attractions/fuji-q-highland-tickets">Fuji-Q Highland tickets guide</Link>.
        </p>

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

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions", title: "Japan Attraction Tickets 2026: What to Book in Advance, When" },
              {
                href: "/guides/attractions/himeji-castle-day-trip",
                title: "Himeji Castle Day Trip (2026): ¥2,500 Admission, and Times From Osaka & Kyoto",
              },
              {
                href: "/guides/attractions/okinawa-churaumi-aquarium-tickets",
                title: "Okinawa Churaumi Aquarium Tickets 2026: Price, Hours, Access",
              },
              {
                href: "/guides/attractions/things-to-do-tokyo",
                title: "Things to Do in Tokyo (2026): What to Book Ahead and What to Walk Into",
              },
              {
                href: "/guides/attractions/tokyo-observation-decks",
                title: "Tokyo Observation Decks (2026): Shibuya Sky vs Skytree vs Tokyo Tower",
              },
              {
                href: "/guides/attractions/tokyo-disney-tickets",
                title: "Tokyo Disneyland Tickets 2026-27: Price by Date & How to Buy",
              },
              {
                href: "/guides/attractions/osaka-attractions-pass",
                title: "Osaka Amazing Pass 2026: ¥3,500, Worth It? + 1-Day Plan",
              },
              { href: "/about", title: "How we check the prices on this site" },
            ].map((link) => (
              <Link key={link.href} href={link.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                    <path d="M13 6v2M13 11v2M13 16v2" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{link.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
