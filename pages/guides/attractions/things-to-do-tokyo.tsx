import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import CityGuideIndex from "../../../components/CityGuideIndex";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import KlookLink from "../../../components/KlookLink";
import {
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  skytreeTicket,
  fujiHakoneDayTour,
  klookEsim,
  klookPassGreaterTokyo,
  hanedaLimousineBus,
  naritaLimousineBus,
  shibuyaAnnexGoKartTour,
  shinjukuNightFoodWalkingTour,
  tokyoDisneyOneDayPassport,
  tokyoJoypolisPassport,
  tokyoStayAreas,
} from "../../../lib/klook-links";
import GygCompare from "../../../components/GygCompare";
import { gygTokyo, gygTokyoEntryTickets } from "../../../lib/gyg-links";
import { PRICES, TOKYO_GUIDE_PRICES, checkedLabel } from "../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

// Every yen figure on this page comes from lib/attraction-prices.ts, so it cannot drift from
// the guide that verified it. (It did once: until 1 Nov 2026 this page still printed Shibuya
// Sky's pre-April-2025 flat ¥2,500 / ¥3,000.) Row dates are the records' own `checked` dates.
//
// Same-day and change terms were read on the operators' pages. Shibuya Sky: release of
// 27 Feb 2025. teamLab Planets: official store Help, 6 Nov 2026. Borderless: teamlab.art,
// 9 Oct 2026. Disney: official FAQ, 28 Oct 2026. Warner Bros.: wbstudiotour.jp/en/tickets,
// Skytree: en.tokyo-skytree.jp/ticket and /ticket/cancel, Sanrio: puroland.jp/ticket, all
// 7 Nov 2026. Go-kart: Street Kart's own pages, 7 Nov 2026. Tokyo Tower's fee page and
// Joypolis publish no terms we could read, so those cells say so rather than guess.
// Dec 3 R06: GSC 11.6 avg; queries "what are the must-see attractions in Tokyo for first-time visitors",
// "tokyo new attractions", Tokyo itinerary lengths and "free and paid attractions". Title carries
// "things to do in Tokyo" + "must-see attractions"; the H1 adds the free spots.
const TITLE = "Things to Do in Tokyo 2026: Must-See Attractions & Prices";
const DESC =
  "Things to do in Tokyo: the 5 must-see attractions for first-timers, 5 free spots and official prices from Tokyo Tower ¥1,500 to Tokyo Disney ¥8,900.";

// Re-read on the operators' own pages on this date (task jtk-20261203-R06): Tokyo Tower fee page,
// Skytree ticket page, Shibuya Sky ticket bundle (¥2,700 / ¥3,400 web, ¥3,000 / ¥3,700 counter,
// sold two weeks ahead), teamLab Planets and Borderless, Tokyo Disney ticket page, Tocho deck,
// Meiji Jingu "How to visit", Kunaicho East Gardens, Senso-ji main hall hours, and for the 2026
// openings the Yomiuriland PokéPark KANTO release (5 Feb), MoN Takanawa's opening release
// (28 Mar) and the Edo-Tokyo Museum's news list (reopened 31 Mar; permanent exhibition ¥800).
const RECHECKED_ISO = "2026-12-03";
const SKY = PRICES.shibuyaSky;
// "¥2,700 / ¥3,400" -> entry 10:00–14:59, entry 15:00–21:20 (see the record's own comment).
const [SKY_ONLINE_DAY, SKY_ONLINE_LATE] = SKY.adult.split(" / ");
const [SKY_DOOR_DAY, SKY_DOOR_LATE] = (SKY.atDoor ?? "").split(" / ");
const SKY_CHECKED = checkedLabel(SKY.checked);
const SUBWAY_CHECKED = checkedLabel(PRICES.tokyoSubwayTicket.checked);
const WB_FROM = `from ${PRICES.wbStudioTour.adult.replace("~", "")}`;

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

/** Adult official prices, Tokyo only. The nationwide list is japan-attraction-ticket-prices. */
const priceRows = [
  {
    name: "Shibuya Sky",
    adult: `${SKY_ONLINE_DAY} before 15:00, ${SKY_ONLINE_LATE} from 15:00 (online)`,
    book: "Advised: sunset slots sell out",
    sameDay: `Yes, 14th-floor counter: ${SKY_DOOR_DAY} / ${SKY_DOOR_LATE}`,
    change: "Official web tickets: free cancellation up to the admission day",
    checked: SKY.checked,
    href: SKY.href,
    klook: SKY.klook.url,
  },
  {
    name: "Tokyo Disney (1-Day Passport)",
    adult: `${TOKYO_GUIDE_PRICES.tokyoDisney.adult}, by date`,
    book: "Required",
    sameDay: "No gate sales. Official site or app only, while tickets remain",
    change: "No refunds. Date can be changed online at the new date's price",
    checked: TOKYO_GUIDE_PRICES.tokyoDisney.checked,
    href: "/guides/attractions/tokyo-disney-tickets",
    klook: tokyoDisneyOneDayPassport.url,
  },
  {
    name: "teamLab Planets",
    adult: `${PRICES.teamlabPlanets.adult}, by date`,
    book: "Required",
    sameDay: "No on-site sales",
    change: "No refunds. Up to 3 changes, until 2 hours before entry",
    checked: PRICES.teamlabPlanets.checked,
    href: PRICES.teamlabPlanets.href,
    klook: PRICES.teamlabPlanets.klook.url,
  },
  {
    name: "teamLab Borderless",
    adult: `${PRICES.teamlabBorderless.adult}, by date`,
    book: "Required",
    sameDay: "On site while slots remain, ¥200 more",
    change: "Official tickets: date can be changed up to 3 times",
    checked: PRICES.teamlabBorderless.checked,
    href: PRICES.teamlabBorderless.href,
    klook: PRICES.teamlabBorderless.klook.url,
  },
  {
    name: "Warner Bros. Studio Tour Tokyo",
    adult: PRICES.wbStudioTour.adult,
    book: "Required",
    sameDay: "On-site ticket office, but dates and times can sell out",
    change: "Non-refundable. ¥1,500 per date or time change",
    checked: PRICES.wbStudioTour.checked,
    href: PRICES.wbStudioTour.href,
    klook: PRICES.wbStudioTour.klook.url,
  },
  {
    name: "Sanrio Puroland (1-day passport)",
    adult: PRICES.sanrioPuroland.adult,
    book: "Required: a visit reservation as well as the ticket",
    sameDay: "Ticket window, but you still need the visit reservation",
    change: "No refund if refused entry without a reservation",
    checked: PRICES.sanrioPuroland.checked,
    href: PRICES.sanrioPuroland.href,
    klook: PRICES.sanrioPuroland.klook.url,
  },
  {
    name: "Tokyo Skytree (Floor 350)",
    adult: PRICES.tokyoSkytree.adult,
    book: "Advised: cheaper than the counter",
    sameDay: "Yes, ¥500 fee per ticket at the counter",
    change: "Official web tickets: free 31+ days out, then 20%. No date changes",
    checked: PRICES.tokyoSkytree.checked,
    href: PRICES.tokyoSkytree.href,
    klook: PRICES.tokyoSkytree.klook.url,
  },
  {
    name: "Tokyo Tower (Main Deck)",
    adult: PRICES.tokyoTower.adult,
    book: "Not needed",
    sameDay: "Yes, same price",
    change: "Not stated on the fee page",
    checked: PRICES.tokyoTower.checked,
    href: PRICES.tokyoTower.href,
    klook: PRICES.tokyoTower.klook.url,
  },
  {
    name: "Tokyo Joypolis (Passport)",
    adult: TOKYO_GUIDE_PRICES.tokyoJoypolis.adult,
    book: "Not needed",
    sameDay: "Yes, sold at the door",
    change: "Check your seller's terms",
    checked: TOKYO_GUIDE_PRICES.tokyoJoypolis.checked,
    href: "/guides/attractions/tokyo-joypolis-tickets",
    klook: tokyoJoypolisPassport.url,
  },
  {
    name: "Tokyo street go kart",
    adult: `${TOKYO_GUIDE_PRICES.tokyoGoKart.adult}, by course`,
    book: "Advised, and you need an IDP before you fly",
    sameDay: "Not stated by the operator",
    change: "Free up to 7 days before. No refund if your documents are missing",
    checked: TOKYO_GUIDE_PRICES.tokyoGoKart.checked,
    href: "/guides/attractions/tokyo-go-kart",
    klook: shibuyaAnnexGoKartTour.url,
  },
  {
    name: "Tokyo Metropolitan Government Building deck",
    adult: "Free",
    book: "Not needed",
    sameDay: "No ticket exists",
    change: "—",
    checked: PRICES.tochoDeck.checked,
    href: PRICES.tochoDeck.href,
    klook: null,
  },
];

/**
 * Free vs paid, adult prices. Paid prices are the same PRICES records the single-attraction guides
 * print, so they cannot drift from them. Times to allow: Shibuya Sky ~90 min (Tokyo's official
 * tourism listing, as on shibuya-sky-tickets), Skytree ~1 hour for Floor 350 (Skytree's own guide),
 * Borderless 1.5–2 hours (teamLab); the Planets figure is a planning figure, teamLab publishes none.
 */
const freePaidRows = [
  {
    place: "Senso-ji, Asakusa",
    href: "/guides/attractions/asakusa-kimono-rental",
    price: "Free",
    time: "Main hall 6:00–17:00 (from 6:30, October–March)",
    book: "No",
  },
  {
    place: "Meiji Jingu, Harajuku",
    href: null,
    price: "Free",
    time: "Every day, sunrise to sunset",
    book: "No",
  },
  {
    place: "Shibuya Scramble Crossing",
    href: "/guides/attractions/shibuya-sky-tickets",
    price: "Free",
    time: "A public street: any time",
    book: "No",
  },
  {
    place: "Tokyo Metropolitan Government Building deck (202 m)",
    href: "/guides/attractions/tokyo-observation-decks",
    price: "Free",
    time: "South room 9:30–22:00, North 9:30–17:30; a 20–30 minute queue is possible",
    book: "No",
  },
  {
    place: "Imperial Palace East Gardens",
    href: null,
    price: "Free",
    time: "9:00–16:00 November–February; closed Mondays and Fridays",
    book: "No",
  },
  {
    place: "Tokyo Tower (Main Deck)",
    href: "/guides/attractions/tokyo-tower-tickets",
    price: PRICES.tokyoTower.adult,
    time: "Open 9:00–23:00",
    book: "No",
  },
  {
    place: "Tokyo Skytree (Floor 350)",
    href: "/guides/attractions/tokyo-skytree-tickets",
    price: `${PRICES.tokyoSkytree.adult}, by date`,
    time: "About 1 hour",
    book: "Advised: ¥500 more at the counter",
  },
  {
    place: "Shibuya Sky",
    href: "/guides/attractions/shibuya-sky-tickets",
    price: `${SKY_ONLINE_DAY} before 15:00, ${SKY_ONLINE_LATE} from 15:00 (online)`,
    time: "About 90 minutes",
    book: "Advised for sunset; web tickets go on sale two weeks ahead",
  },
  {
    place: "teamLab Borderless",
    href: "/guides/attractions/teamlab-borderless-tickets",
    price: `${PRICES.teamlabBorderless.adult}, by date`,
    time: "About 1.5–2 hours",
    book: "Advised: ¥200 more on site",
  },
  {
    place: "teamLab Planets",
    href: "/guides/attractions/teamlab-planets-tickets",
    price: `${PRICES.teamlabPlanets.adult}, by date`,
    time: "About 1.5 hours",
    book: "Yes: no on-site sales",
  },
  {
    place: "Tokyo Disneyland or DisneySea (1-Day Passport)",
    href: "/guides/attractions/tokyo-disney-tickets",
    price: `${TOKYO_GUIDE_PRICES.tokyoDisney.adult}, by date`,
    time: "A full day",
    book: "Yes: no gate sales",
  },
];
const FREE_COUNT = freePaidRows.filter((r) => r.price === "Free").length;

/** Openings in 2026 whose date the operator itself published. */
const newRows = [
  {
    place: "PokéPark KANTO",
    opened: "5 February 2026",
    where: "Inside Yomiuriland, Inagi (western Tokyo)",
    ticket: "Date-specified, from the official web ticket store by lottery or first-come sale",
  },
  {
    place: "MoN Takanawa: The Museum of Narratives",
    opened: "28 March 2026",
    where: "Takanawa Gateway City, linked to Takanawa Gateway Station",
    ticket: "Priced by programme; building open 10:00–21:00, closed 8 Dec and 28 Dec–1 Jan",
  },
  {
    place: "Edo-Tokyo Museum (reopened after renovation)",
    opened: "31 March 2026",
    where: "Ryogoku, Sumida",
    ticket: "Permanent exhibition ¥800 for adults, no booking needed",
  },
];

// Same-day bookings under the ticket table: a 6.5% guided Tokyo day, the 5% Subway Ticket and
// the 20% Klook eSIM. Klook prices move by date, so none are printed.
const sameDayBookings = [
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  {
    title: klookEsim.name,
    desc: "Data from the moment you land, for maps, train times and tickets bought on your phone",
    url: klookEsim.url,
  },
];

/** The Tokyo bookings block. The first four cards are the page's original four. */
const bookingPicks = [
  tokyoSubwayTicket,
  skytreeTicket,
  tokyoSightseeingBusTour,
  fujiHakoneDayTour,
  shinjukuNightFoodWalkingTour,
  ...tokyoStayAreas.slice(0, 2).map((stay) => ({ title: `Hotels in ${stay.area}`, desc: stay.why, url: stay.url })),
  naritaLimousineBus,
  hanedaLimousineBus,
  klookPassGreaterTokyo,
  {
    title: klookEsim.name,
    desc: "Data from the moment you land, in the same checkout as your tickets",
    url: klookEsim.url,
  },
];

const bookingRows = [
  {
    thing: "Tokyo Disneyland / DisneySea",
    when: "Weeks ahead",
    why: "Date-specified tickets, no gate sales at all",
  },
  {
    thing: "teamLab Planets / Borderless",
    when: "Days to weeks ahead",
    why: "30-minute timed entry slots that sell out",
  },
  {
    thing: "Shibuya Sky",
    when: "Days ahead for sunset",
    why: "The sunset slots go first; other slots are easier",
  },
  {
    thing: "Warner Bros. Studio Tour",
    when: "Weeks ahead",
    why: "Timed entry, no re-entry, and a four-hour visit",
  },
  {
    thing: "Sumo tournament",
    when: "The day tickets go on sale",
    why: "Only January, May and September in Tokyo",
  },
  {
    thing: "Go-karting",
    when: "Before you leave home",
    why: "Not the booking — the International Driving Permit",
  },
  {
    thing: "Tokyo Skytree, Tokyo Tower",
    when: "Same day is fine",
    why: "Advance online saves a little; capacity is rarely the issue",
  },
  {
    thing: "Tocho free deck, shrines, neighbourhoods",
    when: "Just turn up",
    why: "No ticket exists to book",
  },
];

// The five question H2s, in page order; FAQPage carries the same five.
const faqItems = [
  {
    q: "What are the must-see attractions in Tokyo for first-time visitors?",
    a: `Five: Senso-ji in Asakusa, Shibuya Crossing with Shibuya Sky above it, Meiji Jingu, Tokyo Skytree (or Tokyo Tower) and teamLab Planets. Senso-ji, Meiji Jingu and the crossing are free; Tokyo Tower is ${PRICES.tokyoTower.adult}, Skytree ${PRICES.tokyoSkytree.adult}, Shibuya Sky ${SKY_ONLINE_DAY} online before 15:00 and teamLab Planets ${PRICES.teamlabPlanets.adult} for an adult (official prices, checked ${checkedLabel(RECHECKED_ISO)}).`,
  },
  {
    q: "Which Tokyo attractions are free?",
    a: "Senso-ji, Meiji Jingu, Shibuya Scramble Crossing, the Imperial Palace East Gardens and the Tokyo Metropolitan Government Building's observation rooms at 202 metres all cost nothing to enter. Meiji Jingu is open every day from sunrise to sunset; the East Gardens close on Mondays and Fridays, and the Tocho South room is open 9:30–22:00.",
  },
  {
    q: "What needs to be booked in advance in Tokyo?",
    a: "Tokyo Disney (date-specified tickets, no gate sales), teamLab Planets (no on-site sales), the Warner Bros. Studio Tour and Sanrio Puroland, which needs a visit reservation on top of its ticket. Shibuya Sky only needs booking for a sunset slot, and its web tickets go on sale two weeks ahead. Skytree, Tokyo Tower, shrines and the free Tocho deck can be decided on the day.",
  },
  {
    q: "How many days do you need in Tokyo?",
    a: "Three days covers the must-see sights with one ticketed day such as Disney or teamLab, and five leaves room for two day trips, such as Kamakura and Hakone or Mt. Fuji. With one day, cover one side of the city: Asakusa and Skytree, or Shibuya and Harajuku.",
  },
  {
    q: "What is new in Tokyo for 2026?",
    a: "PokéPark KANTO opened inside Yomiuriland on 5 February 2026, MoN Takanawa: The Museum of Narratives opened at Takanawa Gateway City on 28 March 2026, and the Edo-Tokyo Museum in Ryogoku reopened after renovation on 31 March 2026, with the permanent exhibition at ¥800 for adults. Dates are from each operator's own announcement.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/things-to-do-tokyo") } });

export default function ThingsToDoTokyoPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta
          name="description"
          content={DESC}
        />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/things-to-do-tokyo" />
        {hreflangLinks("/guides/attractions/things-to-do-tokyo")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/things-to-do-tokyo" />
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
              route: "/guides/attractions/things-to-do-tokyo",
              headline: TITLE,
              description: DESC,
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
                { "@type": "ListItem", position: 4, name: "Things to Do in Tokyo", item: "https://www.japan-travel-kit.com/guides/attractions/things-to-do-tokyo" },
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
          <span className={styles.breadCurrent}>Things to Do in Tokyo</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Things to Do in Tokyo 2026: <br />Must-See Attractions, Prices &amp; Free Spots
          </h1>
          <p className={styles.heroSubtitle}>
            The five must-see attractions for a first visit, the five free ones, official ticket prices, what to
            book ahead and what opened in 2026.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices", "Free and paid compared"].map((t) => (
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

        <EsimCtaTop />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Must-see</span>
          <h2 className={styles.sectionTitle}>What are the must-see attractions in Tokyo for first-time visitors?</h2>
          <p className={styles.bodyText}>
            The five must-see things to do in Tokyo on a first visit are Senso-ji in Asakusa, Shibuya Crossing with
            Shibuya Sky above it, Meiji Jingu, Tokyo Skytree (or Tokyo Tower) and teamLab Planets. {FREE_COUNT} of
            the places in the table below are free — Senso-ji, Meiji Jingu, the Scramble Crossing, the 202-metre
            Tokyo Metropolitan Government Building deck and the Imperial Palace East Gardens. Paid adult tickets
            run from {PRICES.tokyoTower.adult} at Tokyo Tower and {PRICES.tokyoSkytree.adult} at Skytree to{" "}
            {SKY_ONLINE_DAY} at Shibuya Sky, {PRICES.teamlabPlanets.adult} at teamLab Planets and{" "}
            {TOKYO_GUIDE_PRICES.tokyoDisney.adult} at Tokyo Disney (official prices, checked {checkedLabel(RECHECKED_ISO)}).
          </p>
          <ol className={styles.bodyList}>
            <li><strong>Senso-ji, Asakusa</strong> — the oldest temple in Tokyo, free; the main hall opens at 6:00 (6:30 from October to March). It pairs with <Link href="/guides/attractions/tokyo-skytree-tickets" style={linkStyle}>Tokyo Skytree tickets</Link> on the same side of the city.</li>
            <li><strong>Shibuya Crossing and Shibuya Sky</strong> — the crossing is free; the rooftop above it is {SKY_ONLINE_DAY} before 15:00 and {SKY_ONLINE_LATE} from 15:00 online (<Link href="/guides/attractions/shibuya-sky-tickets" style={linkStyle}>Shibuya Sky tickets</Link>).</li>
            <li><strong>Meiji Jingu, Harajuku</strong> — a forest shrine, free, open sunrise to sunset every day.</li>
            <li><strong>Tokyo Skytree or Tokyo Tower</strong> — Skytree {PRICES.tokyoSkytree.adult} for Floor 350; <Link href="/guides/attractions/tokyo-tower-tickets" style={linkStyle}>Tokyo Tower</Link> {PRICES.tokyoTower.adult} with no booking.</li>
            <li><strong>teamLab Planets, Toyosu</strong> — {PRICES.teamlabPlanets.adult}, timed entry only, no tickets at the door (<Link href="/guides/attractions/teamlab-tokyo-tickets" style={linkStyle}>Planets vs Borderless</Link>).</li>
          </ol>
          <p className={styles.bodyText}>
            The Warner Bros. Studio Tour ({WB_FROM}) and{" "}
            <Link href="/guides/attractions/sanrio-puroland-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              Sanrio Puroland tickets
            </Link>{" "}
            are the other two big ticketed days, and both need booking ahead.
          </p>
          <p className={styles.bodyText}>
            This page covers Tokyo only. For Kyoto, Osaka and child rates, our{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              Japan attraction ticket prices
            </Link>{" "}
            table lists the official figures nationwide — its{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices#tokyo-ticket-prices" style={linkStyle}>
              Tokyo attraction ticket prices
            </Link>{" "}
            table adds the aquariums, museums and Hakone and Kamakura day-trip gates with their own ticket pages — and{" "}
            <Link href="/guides/attractions" style={linkStyle}>Japan attraction tickets: what to book in advance</Link>{" "}
            gives the date each timed ticket goes on sale, Tokyo Disney and the Ghibli Museum included. To pick one, see{" "}
            <Link href="/guides/attractions/tokyo-observation-decks" style={linkStyle}>Tokyo observation decks: Shibuya Sky vs Skytree vs Tokyo Tower</Link>.
          </p>
        </section>

        {/* Free vs paid (Dec 3 R06) */}
        <section className={styles.comparisonSection} id="free-vs-paid">
          <span className={styles.sectionLabel}>Free vs paid</span>
          <h2 className={styles.sectionTitle}>Which Tokyo attractions are free?</h2>
          <p className={styles.bodyText}>
            {FREE_COUNT} of Tokyo&apos;s headline sights are free: Senso-ji, Meiji Jingu, Shibuya Crossing, the
            Tokyo Metropolitan Government Building deck and the Imperial Palace East Gardens. The paid ones start at{" "}
            {PRICES.tokyoTower.adult} (Tokyo Tower), and only teamLab Planets and Tokyo Disney cannot be bought at
            the door.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Place", "Adult price", "Hours or time to allow", "Book ahead?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td style={{ fontSize: "0.88rem" }}>
                      <strong>{FREE_COUNT} free</strong>; paid from {PRICES.tokyoTower.adult} to{" "}
                      {TOKYO_GUIDE_PRICES.tokyoDisney.adult}
                    </td>
                    <td style={{ fontSize: "0.88rem" }}>A deck or teamLab takes 1–2 hours</td>
                    <td style={{ fontSize: "0.88rem" }}>
                      <strong>Only teamLab Planets and Disney must be booked</strong>; Shibuya Sky for sunset
                    </td>
                  </tr>
                  {freePaidRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>
                        {row.href ? <Link href={row.href} style={linkStyle}>{row.place}</Link> : row.place}
                      </td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO}. Official sources:{" "}
            <a href="https://www.senso-ji.jp/guide/guide02.html" target="_blank" rel="noopener noreferrer">senso-ji.jp</a>,{" "}
            <a href="https://www.meijijingu.or.jp/en/visit/" target="_blank" rel="noopener noreferrer">meijijingu.or.jp</a>,{" "}
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" target="_blank" rel="noopener noreferrer">metro.tokyo.lg.jp</a>,{" "}
            <a href="https://www.kunaicho.go.jp/en/visit/event/higashigyoen/index.html" target="_blank" rel="noopener noreferrer">kunaicho.go.jp</a>,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="noopener noreferrer">tokyotower.co.jp/fee</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="noopener noreferrer">en.tokyo-skytree.jp/ticket</a>,{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="noopener noreferrer">shibuya-scramble-square.com/sky/ticket</a>,{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>,{" "}
            <a href="https://www.teamlab.art/e/planets/" target="_blank" rel="noopener noreferrer">teamlab.art/e/planets</a> and{" "}
            <a href="https://www.tokyodisneyresort.jp/en/ticket/index.html" target="_blank" rel="noopener noreferrer">tokyodisneyresort.jp/en/ticket</a>.
            Skytree, teamLab and Disney price adult tickets by date and publish the lowest. The Planets visit length is a planning figure, and the
            Tokyo Tower and Tocho rows give opening hours because neither publishes a visit length. In winter some{" "}
            <Link href="/guides/attractions/tokyo-illumination-tours" style={linkStyle}>Tokyo illuminations</Link> are free as well.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SKY.klook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Shibuya Sky on Klook →
            </KlookLink>
            <KlookLink href={PRICES.teamlabPlanets.klook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              teamLab Planets on Klook →
            </KlookLink>
            <KlookLink href={tokyoDisneyOneDayPassport.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo Disney on Klook →
            </KlookLink>
            <KlookLink href={PRICES.tokyoSkytree.klook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo Skytree on Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTourPicks
          heading="Book the same day as your Tokyo tickets"
          intro="A guided Tokyo day, the subway pass between the sights and data for your phone. Klook prices change by date, so open a listing for the price on your own date."
          tours={sameDayBookings}
        />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Ticket prices</span>
          <h2 className={styles.sectionTitle}>How much do Tokyo attractions cost?</h2>
          <p className={styles.bodyText}>
            For an adult, an observation deck or teamLab museum starts at ¥1,500 to ¥3,800, and a theme park or
            studio day starts at ¥3,900 to ¥8,900. Several of these change with the date, so a &quot;from&quot;
            price is the published minimum. Sanrio Puroland&apos;s adult Day Passport is ¥3,900 at the gate on its
            cheapest dates, and its official e-Passport is ¥100 below the gate price (our{" "}
            <Link href="/guides/attractions/sanrio-puroland-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              Sanrio Puroland tickets
            </Link>{" "}
            guide has the online vs gate table and the opening hours).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Attraction", "Adult price", "Book ahead?", "Same-day tickets", "Cancel or change", "Checked", "Details"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sameDay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
                      <td style={{ fontSize: "0.88rem" }}>{checkedLabel(row.checked)}</td>
                      <td style={{ fontSize: "0.88rem" }}>
                        <Link href={row.href} style={linkStyle}>Guide</Link>
                        {row.klook && (
                          <>
                            {" · "}
                            <KlookLink href={row.klook} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
                              Klook
                            </KlookLink>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Official adult prices and terms, read on the operator&apos;s site on the date shown. Klook sets its
            own price and cancellation terms, so open the listing for your date. Go kart prices are per person
            across Street Kart&apos;s own price tables. Borderless dates go on sale around the 1st of the month,
            two months ahead; the{" "}
            <Link href="/guides/attractions/teamlab-borderless-tickets" style={linkStyle}>teamLab Borderless tickets</Link>{" "}
            guide walks through booking a timed entry on the official site or Klook, step by step.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PRICES.teamlabBorderless.klook.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              teamLab Borderless on Klook →
            </KlookLink>
            <KlookLink href={tokyoSightseeingBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo day tour on Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTourPicks
          heading="Tokyo bookings worth having in place"
          intro="The transport pass, a day tour, a night food tour, somewhere to stay, the airport run, a multi-attraction pass and data for your phone, plus the deck ticket and the Fuji coach. Open a listing for the current price on your date."
          tours={bookingPicks}
        />

        {/* Top picks */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Top picks</span>
          <h2 className={styles.sectionTitle}>What are the top things to do in Tokyo?</h2>
          <p className={styles.bodyText}>
            The top things to do in Tokyo are a deck at sunset, a teamLab museum, one park day and an evening of
            small bars and food. Add a shrine, a garden and a day trip, and you have a full first visit.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>A view from above:</strong> SHIBUYA SKY at sunset (<Link href="/guides/attractions/shibuya-sky-tickets" style={linkStyle}>SHIBUYA SKY tickets</Link> open at 00:00 JST two weeks ahead), or <Link href="/guides/attractions/tokyo-tower-tickets" style={linkStyle}>Tokyo Tower</Link> with no booking.</li>
            <li><strong>Digital art:</strong> <Link href="/guides/attractions/teamlab-planets-tickets" style={linkStyle}>teamLab Planets tickets</Link> or <Link href="/guides/attractions/teamlab-borderless-tickets" style={linkStyle}>teamLab Borderless tickets</Link>.</li>
            <li><strong>A park day:</strong> <Link href="/guides/attractions/tokyo-disney-tickets" style={linkStyle}>Tokyo Disney</Link>, Sanrio Puroland (<Link href="/guides/attractions/sanrio-puroland-tickets" style={linkStyle}>Sanrio Puroland tickets</Link>: priced by date, adults from ¥3,900, 30 minutes from Shinjuku) or indoor Joypolis in Odaiba (<Link href="/guides/attractions/tokyo-joypolis-tickets" style={linkStyle}>Tokyo Joypolis tickets</Link>: the all-ride Passport pays off from about the 5th ride).</li>
            <li><strong>Studio Ghibli:</strong> the Ghibli Museum in Mitaka is in Tokyo — <Link href="/guides/attractions/ghibli-museum-tickets" style={linkStyle}>Ghibli Museum tickets</Link> (¥1,000) go on sale at 10:00 JST on the 10th for the next month; the much larger <Link href="/guides/attractions/ghibli-park-tickets" style={linkStyle}>Ghibli Park tickets</Link> are for a park near Nagoya, sold two months ahead on the 10th.</li>
            <li><strong>An evening out:</strong> a <Link href="/guides/attractions/tokyo-night-food-tour" style={linkStyle}>night food tour</Link> through Omoide Yokocho and Golden Gai.</li>
            <li><strong>Something hands-on:</strong> a <Link href="/guides/attractions/tokyo-go-kart" style={linkStyle}>Tokyo go kart</Link> tour if you hold the right permit, or a <Link href="/guides/attractions/samurai-ninja-experience-tokyo" style={linkStyle}>samurai and ninja experience in Tokyo</Link> — about an hour at the Asakusa museum, indoors and open to children from 3.</li>
          </ul>
        </section>

        {/* Booking urgency */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Book or walk in</span>
          <h2 className={styles.sectionTitle}>What needs to be booked in advance?</h2>
          <p className={styles.bodyText}>
            Four things: Tokyo Disney, teamLab Planets, the Warner Bros. Studio Tour and Sanrio Puroland&apos;s visit
            reservation — plus Shibuya Sky if you want sunset. Skytree, Tokyo Tower and every free sight can be
            decided on the day. For Puroland, the official e-Passport includes that reservation, and our{" "}
            <Link href="/guides/attractions/sanrio-puroland-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              Sanrio Puroland tickets
            </Link>{" "}
            guide says when the ¥1,500 skip-the-line PUROPASS is worth adding.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Attraction", "Book by", "Why"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td style={{ fontSize: "0.88rem" }}><strong>Before you fly</strong> for Disney, teamLab Planets and the studio tour</td>
                    <td style={{ fontSize: "0.88rem" }}>They sell date- or time-specified tickets only; everything else has walk-up tickets or none at all</td>
                  </tr>
                  {bookingRows.map((row) => (
                    <tr key={row.thing}>
                      <td className={styles.tdProvider}>{row.thing}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            With the timed tickets fixed, the rest of a Tokyo day is a guided tour or the subway between walk-in
            sights. A guided day and the Fuji–Hakone coach are the two bookings that save the most planning.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoSightseeingBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo day tour on Klook →
            </KlookLink>
            <KlookLink href={fujiHakoneDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Mt. Fuji &amp; Hakone tour on Klook →
            </KlookLink>
            <KlookLink href={tokyoSubwayTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo Subway Ticket on Klook →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook Japan eSIM →
            </KlookLink>
          </div>
        </section>

        {/* New in 2026 (Dec 3 R06): only openings whose date the operator published. */}
        <section className={styles.comparisonSection} id="new-in-tokyo-2026">
          <span className={styles.sectionLabel}>New in Tokyo for 2026</span>
          <h2 className={styles.sectionTitle}>What is new in Tokyo for 2026?</h2>
          <p className={styles.bodyText}>
            Three openings in 2026 have dates confirmed by their operators: PokéPark KANTO on 5 February, MoN
            Takanawa on 28 March and the renovated Edo-Tokyo Museum on 31 March. PokéPark KANTO sells
            date-specified tickets ahead, by lottery or first-come sale; the Edo-Tokyo Museum&apos;s permanent exhibition is ¥800.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Place", "Opened", "Where", "Ticket"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td style={{ fontSize: "0.88rem" }}><strong>3 openings</strong>, February–March 2026</td>
                    <td style={{ fontSize: "0.88rem" }}>Inagi, Takanawa and Ryogoku</td>
                    <td style={{ fontSize: "0.88rem" }}>Book PokéPark KANTO ahead; MoN is priced by programme, Edo-Tokyo ¥800</td>
                  </tr>
                  {newRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.opened}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ticket}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO}. Official sources:{" "}
            <a href="https://yomiuriland.co.jp/news/wp-content/uploads/2026/02/release_260205pp.pdf" target="_blank" rel="noopener noreferrer">Yomiuriland release of 5 Feb 2026</a> and{" "}
            <a href="https://www.pokepark-kanto.co.jp/" target="_blank" rel="noopener noreferrer">pokepark-kanto.co.jp</a>;{" "}
            <a href="https://montakanawa.jp/wp-content/uploads/2026/03/260326_press_montakanawa_open.pdf" target="_blank" rel="noopener noreferrer">MoN Takanawa opening release</a> and{" "}
            <a href="https://montakanawa.jp/visit/" target="_blank" rel="noopener noreferrer">montakanawa.jp/visit</a>;{" "}
            <a href="https://www.edo-tokyo-museum.or.jp/en/news/" target="_blank" rel="noopener noreferrer">Edo-Tokyo Museum news</a> and{" "}
            <a href="https://www.edo-tokyo-museum.or.jp/en/information/guide/" target="_blank" rel="noopener noreferrer">admission guide</a>.
            PokéPark KANTO is inside the Yomiuriland amusement park; for the park itself, see{" "}
            <Link href="/guides/attractions/yomiuriland-tickets" style={linkStyle}>Yomiuriland tickets</Link>.
          </p>
        </section>

        {/* Subway ticket */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Getting around</span>
          <h2 className={styles.sectionTitle}>Is the Tokyo Subway Ticket worth it?</h2>
          <p className={styles.bodyText}>
            Usually yes for the 72-hour ticket, and only on a busy day for the 24-hour one. At{" "}
            {PRICES.tokyoSubwayTicket.adult} for 24 hours, ¥1,500 for 48 and ¥2,000 for 72, the longest ticket
            works out to about ¥667 a day, which roughly four short rides cover at ¥178 to ¥324 a ride on an IC
            card. The 24-hour ticket needs five or six.
          </p>
          <p className={styles.bodyText}>
            It covers Tokyo Metro and Toei lines but not JR, so the Yamanote Line is not included. Our{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket" style={linkStyle}>Tokyo Subway Ticket guide</Link>{" "}
            has the full break-even. Prices and fares read off tokyometro.jp on {SUBWAY_CHECKED}. To skip
            the route planning for one day, the{" "}
            <Link href="/guides/attractions/tokyo-sightseeing-bus-tour" style={linkStyle}>Tokyo hop-on hop-off bus</Link>{" "}
            links Asakusa, Tokyo Tower, Odaiba, Shibuya and Shinjuku on three open-top routes. With only one day,
            our <Link href="/guides/attractions/tokyo-1-day-itinerary" style={linkStyle}>one day in Tokyo</Link>{" "}
            itinerary puts these sights into three timed routes on the 24-hour ticket. For a live English
            guide instead, a{" "}
            <Link href="/guides/attractions/tokyo-sightseeing-bus-tour" style={linkStyle}>Tokyo bus tour</Link>{" "}
            with Hato Bus takes in the Imperial Palace Plaza, Tokyo Tower and Senso-ji in about 4 hours for ¥6,300.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoSubwayTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo Subway Ticket on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Days */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Planning</span>
          <h2 className={styles.sectionTitle}>How many days do you need in Tokyo?</h2>
          <p className={styles.bodyText}>
            Three days covers the five must-see sights plus one ticketed day such as Disney or teamLab, and five
            leaves room for two day trips out of the city. Fix the timed entries first, then fill the gaps with
            walk-in sightseeing. Our <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>Tokyo 3-day itinerary</Link>{" "}
            and <Link href="/guides/attractions/tokyo-5-day-itinerary" style={linkStyle}>Tokyo 5-day itinerary</Link>{" "}
            lay out each day; with a single day, the{" "}
            <Link href="/guides/attractions/tokyo-1-day-itinerary" style={linkStyle}>Tokyo 1-day itinerary</Link>{" "}
            keeps to one side of the city.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoSightseeingBusTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo day tour on Klook →
            </KlookLink>
            <KlookLink href={shinjukuNightFoodWalkingTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Night food tour on Klook →
            </KlookLink>
            <KlookLink href={tokyoStayAreas[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Shinjuku hotels on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Views from above */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Views from above</span>
          <h2 className={styles.sectionTitle}>Which Tokyo observation deck should you pick?</h2>
          <p className={styles.bodyText}>
            <strong>Shibuya Sky</strong> is the open-air rooftop above the Shibuya Scramble Crossing and the
            one deck where the slot matters. An adult booked online pays {SKY_ONLINE_DAY} to enter before 15:00
            and {SKY_ONLINE_LATE} from 15:00; the 14th-floor counter charges {SKY_DOOR_DAY} and {SKY_DOOR_LATE}{" "}
            (official prices, checked {SKY_CHECKED}). Sunset always falls in the later band, and those slots
            are what sell out. See our guide to{" "}
            <Link href="/guides/attractions/shibuya-sky-tickets" style={linkStyle}>Shibuya Sky tickets</Link>.{" "}
            <strong>Tokyo Skytree</strong> is the altitude option, {PRICES.tokyoSkytree.adult} for Floor 350 on the
            ticket page and ¥2,200 on most weekdays and ¥2,800 at weekends on the official date calendar for December and
            January. The{" "}
            <Link href="/guides/attractions/tokyo-skytree-tickets" style={linkStyle}>Tokyo Skytree tickets</Link>{" "}
            guide explains why adding Floor 450 up front is cheaper than adding it on site.
          </p>
          <p className={styles.bodyText}>
            Before paying for any of them, read our{" "}
            <Link href="/guides/attractions/tokyo-observation-decks" style={linkStyle}>Skytree vs Shibuya Sky comparison</Link>,
            which puts all four side by side — including the Tokyo Metropolitan Government Building in
            Shinjuku, whose 202-metre deck is free.
          </p>
        </section>

        {/* teamLab */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Digital art</span>
          <h2 className={styles.sectionTitle}>Which teamLab museum should you book?</h2>
          <p className={styles.bodyText}>
            Tokyo has two teamLab digital-art museums — Planets in Toyosu and Borderless in Azabudai — both
            immersive, walk-through experiences that use timed entry and sell out fast. Our{" "}
            <Link href="/guides/attractions/teamlab-tokyo-tickets" style={linkStyle}>teamLab Tokyo tickets</Link> comparison{" "}
            sets the two side by side on price, hours and who each suits, then sends you to the{" "}
            <Link href="/guides/attractions/teamlab-planets-tickets" style={linkStyle}>teamLab Planets tickets</Link> or{" "}
            <Link href="/guides/attractions/teamlab-borderless-tickets" style={linkStyle}>teamLab Borderless tickets</Link> guide
            to book before they&apos;re gone.
          </p>
        </section>

        {/* Theme parks */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Theme parks</span>
          <h2 className={styles.sectionTitle}>Should you book Tokyo Disney or the Warner Bros. Studio Tour?</h2>
          <p className={styles.bodyText}>
            <strong>Tokyo Disney</strong> (Disneyland and DisneySea) uses date-specified tickets that sell out
            weeks ahead, with no gate sales — and the official site can block foreign cards. Our{" "}
            <Link href="/guides/attractions/tokyo-disney-tickets" style={linkStyle}>Tokyo Disneyland tickets</Link>{" "}
            guide explains how to buy and how to choose between the two parks. For Harry Potter fans, the{" "}
            <strong>Warner Bros. Studio Tour Tokyo</strong> is the Harry Potter studio tour in Nerima, with
            timed entry, no re-entry and about four hours to allow — how to get{" "}
            <Link href="/guides/attractions/warner-bros-studio-tour-tokyo-tickets" style={linkStyle}>Harry Potter Studio Tour Tokyo tickets</Link>,
            when they go on sale and what to do if your slot is sold out are in our guide.
          </p>
        </section>

        {/* Experiences */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Experiences</span>
          <h2 className={styles.sectionTitle}>Which hands-on experiences are worth booking in Tokyo?</h2>
          <p className={styles.bodyText}>
            The hands-on things are mostly easy to book late, with one exception.{" "}
            <strong>Street go-karting</strong> lets you drive Tokyo&apos;s public roads in costume, but it
            needs an International Driving Permit, and an IDP has to be issued in your own country before you
            fly — our <Link href="/guides/attractions/tokyo-go-kart" style={linkStyle}>Tokyo go kart guide</Link>{" "}
            covers the price, the IDP rules and which tour to book. To see the national sport, our{" "}
            <Link href="/guides/attractions/sumo-tokyo-tickets" style={linkStyle}>sumo in Tokyo guide</Link>{" "}
            explains tournament tickets, which Tokyo only sells in January, May and September, against the
            year-round morning practice tours.
          </p>
          <p className={styles.bodyText}>
            For the quieter end,{" "}
            <Link href="/guides/attractions/kimono-rental-japan" style={linkStyle}>kimono rental</Link> in
            Asakusa is a half-day commitment with a fixed return time rather than a costume hire, a{" "}
            <Link href="/guides/attractions/tea-ceremony-japan" style={linkStyle}>tea ceremony in Tokyo</Link> takes 40
            to 60 minutes on its own or about 90 with a kimono in Asakusa, costs ¥3,500 at Chazen and ¥5,000 at The
            Okura Tokyo, and is booked by time slot (a bowl at the Hama-rikyu garden tea house needs only the ¥300
            admission plus the tea set), and a{" "}
            <Link href="/guides/attractions/samurai-ninja-experience-tokyo" style={linkStyle}>samurai and ninja experience</Link>{" "}
            covers three fairly different things sold under one name. For the shop prices, opening hours
            and return times in one table, see our{" "}
            <Link href="/guides/attractions/asakusa-kimono-rental" style={linkStyle}>Asakusa kimono rental prices</Link>{" "}
            guide.
          </p>
        </section>

        {/* Food */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Eating</span>
          <h2 className={styles.sectionTitle}>Is a food tour in Tokyo worth booking?</h2>
          <p className={styles.bodyText}>
            Tokyo is a city where the best food is often behind a door you would not push open on your own —
            the six-seat izakaya counters of Omoide Yokocho, the bars of Golden Gai. That is the actual
            argument for a <Link href="/guides/attractions/tokyo-night-food-tour" style={linkStyle}>guided night food tour</Link>:
            not the food, which you could find, but the rooms. By day, a{" "}
            <Link href="/guides/attractions/tokyo-food-tour" style={linkStyle}>Tokyo food tour</Link> of Tsukiji
            Outer Market or Asakusa takes about 2 to 3 hours and suits all ages. If you would rather take something home, a{" "}
            <Link href="/guides/attractions/tokyo-cooking-class" style={linkStyle}>Tokyo cooking class for beginners</Link> runs
            1.5 to 3 hours in English and sends you away able to repeat the dish; for sushi alone, a{" "}
            <Link href="/guides/attractions/tokyo-sushi-making-class" style={linkStyle}>sushi making class in Tokyo</Link> runs
            1 to 3 hours in Tsukiji, Asakusa or Shinbashi. For ramen alone, a{" "}
            <Link href="/guides/attractions/tokyo-ramen-tour" style={linkStyle}>Tokyo ramen tour</Link> visits 2 or 3
            shops in Shinjuku or Shibuya in 2 to 4 hours. In Asakusa, an{" "}
            <Link href="/guides/attractions/asakusa-rickshaw-tour" style={linkStyle}>Asakusa rickshaw tour</Link> from
            Kaminarimon is ¥10,000 for two people for 30 minutes at the operator&apos;s own rates.
          </p>
        </section>

        {/* Day trips */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Beyond the city</span>
          <h2 className={styles.sectionTitle}>What are the best day trips from Tokyo?</h2>
          <p className={styles.bodyText}>
            <Link href="/guides/attractions/kamakura-day-trip" style={linkStyle}>Kamakura</Link> is the one to
            take if you only have a spare morning&apos;s worth of planning in you: under an hour on a single
            JR line that a rail pass already covers, with the open-air Great Buddha and Hase-dera a few
            minutes apart. Adding Enoshima from Shinjuku, Odakyu&apos;s{" "}
            <Link href="/guides/attractions/enoshima-kamakura-pass" style={linkStyle}>Enoshima-Kamakura Freepass</Link>{" "}
            (¥1,640) covers the train there and back and every Enoden ride.{" "}
            A <Link href="/guides/attractions/nikko-day-trip" style={linkStyle}>Nikko day trip from Tokyo</Link> is
            about 1 hour 50 minutes north from Asakusa (¥3,050 one way by Tobu limited express) for a UNESCO shrine and a
            mountain waterfall, and the buses between them are the part to plan.{" "}
            {/* Added 22 Nov 2026. */}
            For a hike without leaving the Keio Line, the{" "}
            <Link href="/guides/attractions/mt-takao-day-trip" style={linkStyle}>Mt Takao day trip</Link> is ¥430
            from Shinjuku to the foot of the mountain, with a paved trail and a cable car over the steep lower half.
          </p>
          <p className={styles.bodyText}>
            For Mt. Fuji there are two separate questions. If you want the Lake Kawaguchi viewpoints, our{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" style={linkStyle}>Mt. Fuji day trip guide</Link>{" "}
            covers the direct train and the Mt. Fuji Pass; if you want the Subaru Line Fifth Station on the
            mountain, that needs a coach, and our{" "}
            <Link href="/guides/attractions/mt-fuji-day-tour-from-tokyo" style={linkStyle}>tour comparison</Link>{" "}
            sorts the itineraries. For roller coasters at the foot of the mountain, our{" "}
            <Link href="/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>Fuji-Q Highland tickets guide</Link>{" "}
            explains the free entry and the 1-Day Pass priced by date.{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" style={linkStyle}>Hakone</Link> is the
            hot-spring alternative, where one pass covers the entire loop — what the{" "}
            <Link href="/guides/attractions/hakone-free-pass" style={linkStyle}>Hakone Free Pass</Link> includes is
            in its own guide.
          </p>
          <Stay22Map place="shinjuku" />
        </section>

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

        {/* A round-up recommends a week, not a product, so this is a second catalogue
            rather than a second checkout. Nothing above is changed. */}
        <GygCompare
          slug="things-to-do-tokyo"
          heading="A Second Catalogue for the Same City"
          intro="Nothing on this page depends on one seller. If you are filling in dates and something above is sold out — a Shibuya Sky slot, a Fuji coach, a teamLab entry — GetYourGuide's Tokyo catalogue is the other place to search by date, and it carries operators Klook does not."
          listings={[gygTokyo, gygTokyoEntryTickets]}
        />

        <p className={styles.bodyText}>
          Visiting between December and March? A <Link href="/guides/attractions/tokyo-snow-day-trip">Tokyo snow day trip</Link> to Yeti or Fujiten on Mt. Fuji gives you sledding and snow play without a ski holiday.
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            One Tokyo sight that sells out by date is the Ghibli Museum in Mitaka: our <Link href="/guides/attractions/ghibli-museum-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Ghibli Museum tickets guide</Link> has the monthly release time.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For a day in Nikko, Tobu&apos;s <Link href="/guides/transport/nikko-pass" style={{ color: "var(--red)", fontWeight: 600 }}>NIKKO PASS</Link> includes the round trip from Asakusa and the local buses.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Amusement parks within reach of the city: <Link href="/guides/attractions/yomiuriland-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Yomiuriland</Link> in Inagi, <Link href="/guides/attractions/hakkeijima-sea-paradise-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Hakkeijima Sea Paradise</Link> in Yokohama, and <Link href="/guides/attractions/edo-wonderland-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Edo Wonderland</Link> in Nikko.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            With children, <Link href="/guides/attractions/legoland-discovery-center-tokyo-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>LEGOLAND Discovery Center Tokyo</Link> in Odaiba is ¥2,350–¥3,300 online, and <Link href="/guides/attractions/tobu-zoo-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Tobu Zoo</Link> in Saitama combines a zoo with rides.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For a soak in the city, <Link href="/guides/attractions/spa-laqua-tokyo-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Spa LaQua</Link> at Tokyo Dome City is ¥3,500–4,700 (no tattoos) and <Link href="/guides/attractions/manyo-club-toyosu-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Manyo Club Toyosu</Link> by Toyosu Market ¥3,850; for rides, <Link href="/guides/attractions/tokyo-dome-city-attractions-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Tokyo Dome City Attractions</Link> is free to enter.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For Japanese art, the <Link href="/guides/attractions/tokyo-national-museum-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Tokyo National Museum</Link> in Ueno Park is ¥1,000 for adults, open to 20:00 on Fridays and Saturdays.
          </p>
        </section>
        <EsimCtaBottom />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 19 Nov 2026: the central sights by bicycle, and Japan's bike rules. */}
            <Link href="/guides/attractions/tokyo-bike-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="17" r="3.5" />
                  <circle cx="18" cy="17" r="3.5" />
                  <path d="M6 17l4-8h5l3 8M10 9l2 8h-6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Bike Tour (2026): E-Bike, Night Rides &amp; Bike Rules</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 19 Nov 2026: a photographer for Shibuya, Asakusa or Shinjuku at night. */}
            <Link href="/guides/attractions/tokyo-photoshoot" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="6" width="18" height="14" rx="2" />
                  <circle cx="12" cy="13" r="3.5" />
                  <path d="M8 6l2-2h4l2 2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Photoshoot (2026): Spots, Kimono Shoots &amp; How to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 15 Nov 2026: the same sights from a bus, guided or hop-on hop-off. */}
            <Link href="/guides/attractions/tokyo-sightseeing-bus-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Bus Tours 2026: Hop-On Hop-Off SKY HOP BUS vs Hato Bus</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 9 Nov 2026: the top picks arranged into two days. */}
            <Link href="/guides/attractions/tokyo-2-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo 2 Day Itinerary (2026): Day by Day, and What to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 1 Nov 2026: the one Tokyo district where the free version of the day is the good one. */}
            <Link href="/guides/attractions/akihabara-anime-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Akihabara Anime Tour (2026): Guided Tours, Shop Hours &amp; How to Get There</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 1 Nov 2026: the winter day trip that leaves from Tokyo Station and needs no transfer. */}
            <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18l6-13 5 8 3-4 4 9z" />
                  <line x1="2" y1="21" x2="22" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to GALA Yuzawa 2026-27: Direct Shinkansen, Time & Fare</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-night-food-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 3h14l-1 9a6 6 0 0 1-12 0z" />
                  <path d="M12 21v-3M8 21h8" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Night Food Tour (2026): Omoide Yokocho, Golden Gai and the 20+ Rule</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/where-to-stay-in-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Where to Stay in Tokyo (2026): Best Areas, Compared by Line and Airport</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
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
            <Link href="/guides/attractions/teamlab-planets-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3-6 10-6 10 6 10 6-3 6-10 6-10-6-10-6z" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Planets Tickets (2026): Price, Hours and How to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/teamlab-borderless-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Borderless Tickets 2026: ¥3,400–¥5,800 & How to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-5-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo 5-Day Itinerary (2026): 5 Days in Tokyo, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-joypolis-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="12" rx="2" />
                  <circle cx="12" cy="10" r="2" />
                  <path d="M8 20h8M12 16v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Joypolis Tickets (2026): Passport Prices, Hours &amp; Height Limits</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-14-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan 14-Day Itinerary (2026): 2 Weeks in Japan, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/best-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <path d="M11 18h2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan 2026: Compared by Price &amp; Network</p>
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
            <Link href="/guides/attractions/tsukiji-market-food-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12c3-4 7-5 10-5s6 2 8 5c-2 3-5 5-8 5s-7-1-10-5z" />
                  <circle cx="16" cy="12" r="1" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tsukiji Market Food Tour (2026): Hours, What to Eat and Which Tour to Book</p>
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
                <p className={styles.relatedTitle}>Asakusa Kimono Rental 2026: Price, Hours &amp; Booking</p>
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
            <Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 17s2-3 5-3 4 3 7 3 4-3 4-3" />
                  <path d="M5 12l4-7 4 6 2-2 4 5z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kawaguchiko Day Trip From Tokyo (2026): Routes, Fares and What Fits in a Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/sanrio-puroland-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.4-7 10-7 10z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sanrio Puroland Tickets: Price, Skip-the-Line, Online/Gate</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/fuji-q-highland-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17c4 0 4-9 9-9s5 9 9 9" />
                  <path d="M3 21h18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Fuji-Q Highland Tickets (2026): Free Pass Prices, the Q Pack &amp; How to Get There</p>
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
            <Link href="/guides/attractions/tokyo-observation-decks" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l3 7h-6l3-7z" />
                  <line x1="12" y1="9" x2="12" y2="21" />
                  <line x1="6" y1="21" x2="18" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Observation Decks (2026): Shibuya Sky vs Skytree vs Tokyo Tower</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-food-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3v8a3 3 0 0 0 6 0V3" />
                  <path d="M9 11v10" />
                  <path d="M17 3c-1.5 2-2 4-2 6h4c0-2-.5-4-2-6z" />
                  <path d="M17 9v12" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Food Tour (2026): Which Neighbourhood, and What a Tour Adds</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-cooking-class" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12h16" />
                  <path d="M5 12a7 7 0 0 1 14 0" />
                  <path d="M6 16h12l-1 4H7z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Cooking Class (2026): Sushi, Ramen and What to Expect</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/samurai-ninja-experience-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21l9-9" />
                  <path d="M14 10l7-7" />
                  <path d="M12 12l5 5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Samurai and Ninja Experience in Tokyo (2026): Which Kind to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/nikko-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M6 21V9l6-4 6 4v12" />
                  <path d="M10 21v-5h4v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Nikko Day Trip From Tokyo (2026): Getting There, Costs &amp; Whether to Take a Tour</p>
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
                <p className={styles.relatedTitle}>All Things to Do in Japan: Tickets &amp; Experiences →</p>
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
          </div>
        </section>

        {/* Every guide for this city, generated from the `city` field in lib/guides-*.ts. */}
        <CityGuideIndex city="tokyo" exclude="/guides/attractions/things-to-do-tokyo" />
      </div>
    </>
  );
}
