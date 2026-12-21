import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import KlookDeals from "../../../components/KlookDeals";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { teamlabBorderlessTicketUrl, teamlabBorderlessTripPrep } from "../../../lib/klook-links";
import { borderlessSameDayCards } from "../../../lib/same-day-cards-1206";
import { GygCompareButton } from "../../../components/GygCompare";
import { gygTeamlabBorderless, GYG_CHECKED_AT } from "../../../lib/gyg-links";
import { checkedLabel, PRICES } from "../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { BorderlessPriceBands, BorderlessTicketRules } from "../../../components/BorderlessTicketFacts";

// CTA link — Klook affiliate redirect (teamLab Borderless admission ticket), shared with
// the ticket price table.
const BORDERLESS_URL = teamlabBorderlessTicketUrl;
const SAME_DAY_CARDS = borderlessSameDayCards("en", teamlabBorderlessTripPrep());

// The adult and child figures are owned by lib/attraction-prices.ts, which also feeds
// the ticket price table. On 20 November 2026 (task-jtk-20261120-R02) the ticket
// segments (adult ¥3,400 dynamic, 13–17 ¥2,800, 4–12 ¥1,500, under-4 free, disability
// ¥1,700 dynamic, Flexible Pass ¥12,000, +¥200 on site) and the purchase notes were
// re-read off the __NEXT_DATA__ of teamlab.art/e/borderless-azabudai/, and the sale
// window, same-day sales, payment, ticket delivery, queueing and stay rules off
// teamlab.art/faq/Tokyo/ — so the prices, the booking steps, the slot table and the FAQ
// carry that date. On 28 November 2026 (task-jtk-20261128-R02) the same __NEXT_DATA__ and
// the FAQ were read again: every segment, the hours (08:30–21:00, 17:00 on 26 Jan, 22:00
// on 26–30 Dec), the four closed days and the FAQ answers were unchanged, so every table
// on the page now carries 28 Nov 2026. On 7 December 2026 (task-jtk-20261207-R01) both were
// read again: the segments were unchanged; the hours now list 17:00 closes on 9 and 16 Feb
// (26 Jan is gone) and six closed days to 18 Feb; and teamlab.art no longer names Klook —
// the ticket notes say "the official website and online booking sites", so the page no
// longer calls Klook an official partner. Price bands and ticket rules: components/BorderlessTicketFacts.
const P = PRICES.teamlabBorderless;
const CHECKED_ISO = "2026-12-07";
const CHECKED = checkedLabel(CHECKED_ISO);
const HOURS_CHECKED_ISO = "2026-12-07";
const HOURS_CHECKED = checkedLabel(HOURS_CHECKED_ISO);
const OFFICIAL_URL = "https://www.teamlab.art/e/tokyo/";
const FAQ_URL = "https://www.teamlab.art/faq/tokyo/";

// The Planets column of the Borderless-vs-Planets table has its own record and its own
// date — that store is server-rendered and was re-read on 25 October 2026.
const PLANETS = PRICES.teamlabPlanets;
const PLANETS_CHECKED = checkedLabel(PLANETS.checked);

// The one thing that *was* confirmed first-hand on 26 October 2026: where the official
// ticket address now points. See the "official ticket site" section below.
const ADDRESS_CHECKED = checkedLabel("2026-10-26");

// The headline search term is "teamLab Borderless tickets", so it stays verbatim and
// first in the title, the H1 and the description; the landing query this page does
// best on is "how to book teamlab borderless timed entry tickets", so "timed entry"
// and "book" follow it (20 Nov 2026, R02). "Planets or Borderless?" belongs to
// teamlab-tokyo-tickets. 28 Nov 2026 (R02, third pass): the title is the H1 minus
// "& Price", because the full H1 runs to 64 characters and the 60-character limit
// keeps "How to Book Timed Entry" — the 86-impression query — over the price word,
// which the description carries instead.
// 7 Dec 2026 (R01, fourth pass): Google was showing the page under its slug ("teamlab
// borderless tickets") although the built <title> was correct and single, so the title and
// the H1 are now the same string, and it carries the adult price band read off the official
// ticket calendar (¥3,400–¥5,800 for 1 Dec 2026–28 Feb 2027). 60 characters; the site adds
// no " | Japan Travel Kit" suffix.
const TITLE = "teamLab Borderless Tickets 2026: ¥3,400–¥5,800 & How to Book";
const H1 = TITLE;
const DESC =
  "teamLab Borderless tickets 2026: adults ¥3,400–¥5,800 by date and time slot, ages 4–12 ¥1,500. Book timed entry ahead; same-day only if not sold out.";

// `varies` is the column that stops the ¥3,400 being read as a price: only the adult and
// disability tiers move with the date; the range per date is on the ticket calendar
// (components/BorderlessTicketFacts, 7 Dec 2026).
const priceRows = [
  {
    ticket: "Adult (18 and over)",
    price: P.adult,
    varies: "Yes — by date and admission slot",
    note: "¥3,400–¥5,800 on dates to 28 Feb 2027 (official calendar); check your own date before you pay",
  },
  { ticket: "Ages 13–17", price: "¥2,800", varies: "No — flat", note: "Bring ID if you look older" },
  { ticket: "Ages 4–12", price: P.child, varies: "No — flat", note: "Fixed whatever date you pick" },
  { ticket: "3 and under", price: "Free", varies: "No — free", note: "No ticket needed" },
  {
    ticket: "Visitor with a disability",
    price: "from ¥1,700",
    varies: "Yes — same calendar as the adult pass",
    note: "One accompanying person gets the same discounted rate; bring proof of eligibility",
  },
  {
    ticket: "Flexible Pass (no entry time)",
    price: "¥12,000",
    varies: "Listed as one adult / child price",
    note: "Valid all day on the date you pick, up to last entry",
  },
  {
    ticket: "Bought on site",
    price: "+¥200 adult",
    varies: "—",
    note: "Only while slots remain; the official page lists different on-site prices",
  },
];

// The sale window and what happens after you buy — every row is teamLab's own wording,
// read off the official FAQ, except the worked example, which is that rule applied.
const saleRows = [
  {
    item: "When tickets go on sale",
    detail: "Around the 1st of the month, two months before your admission date",
    source: "teamlab.art FAQ",
  },
  {
    item: "Worked example",
    detail: "Visiting in January 2027 → sales open around 1 November 2026; February 2027 → around 1 December 2026",
    source: "The FAQ rule applied",
  },
  {
    item: "March 2027 dates",
    detail: "On sale at 12:00 on 24 December 2026 (tentative), per the official ticket store on 7 December 2026",
    source: "Ticket store",
  },
  {
    item: "Do they sell out?",
    detail: "Yes — teamLab says tickets can sell out and recommends buying as soon as your dates are set",
    source: "teamlab.art FAQ",
  },
  {
    item: "Same-day tickets",
    detail: "On the official ticket site if not sold out; on site too, at a different price",
    source: "teamlab.art FAQ",
  },
  {
    item: "Cancellation",
    detail: "In general, tickets cannot be cancelled once purchased",
    source: "teamlab.art FAQ",
  },
  {
    item: "Changing the date",
    detail: "Official tickets only: up to 3 times, until 2 hours before your entry time (Flexible Pass: 2 hours before last entry)",
    source: "teamlab.art FAQ",
  },
  {
    item: "Bought on Klook or another booking site",
    detail: "The reseller's own terms apply — teamLab says to check them",
    source: "teamlab.art FAQ",
  },
];

// Hours, the calendar and the slot mechanics in one table, because these are the figures
// the rest of your day is built on. Every row carries the source it was read off and the
// date it was read — including the one row that is ours rather than teamLab's.
const hoursRows = [
  {
    item: "Time to allow",
    detail: "About 1.5–2 hours — teamLab gives an average of about an hour and a half, and \"about 2 hours\"; there is no time limit, and no re-entry",
    source: `teamlab.art FAQ, ${CHECKED}`,
  },
  { item: "Opening hours", detail: "Listed 08:30–21:00, varying by date", source: `teamlab.art, ${HOURS_CHECKED}` },
  { item: "Last entry", detail: "One hour before closing — a 21:00 close means in by 20:00", source: `teamlab.art, ${HOURS_CHECKED}` },
  {
    item: "Shorter and longer days",
    detail: "22:00 close on 26–30 December 2026; 17:00 close on 9 and 16 February 2027",
    source: `teamlab.art, ${HOURS_CHECKED}`,
  },
  {
    item: "Closed days",
    detail: "Tuesday 8 December 2026; Wednesday 13 January, Tuesday 19 January, Tuesday 2 February, and Wednesday 17–Thursday 18 February 2027",
    source: `teamlab.art, ${HOURS_CHECKED}`,
  },
  {
    item: "Entrance Pass",
    detail: "Specifies both a date and an admission time; the slot is the booking",
    source: `teamlab.art, ${CHECKED}`,
  },
  {
    item: "Flexible Pass",
    detail: "Valid on a chosen date with no designated entry time, at a premium",
    source: `teamlab.art, ${CHECKED}`,
  },
  {
    item: "Changing your date",
    detail: "Up to three times on a ticket bought direct from teamLab",
    source: `teamlab.art, ${CHECKED}`,
  },
  {
    item: "Buying on site",
    detail: "Sold at the museum while slots remain, at +¥200 for an adult",
    source: `teamlab.art, ${CHECKED}`,
  },
  {
    item: "Crowds and busy hours",
    detail: "Timed tickets mean that in most cases there is no queue, but in busy periods you may wait outside; teamLab publishes no busiest hours",
    source: `teamlab.art FAQ, ${CHECKED}`,
  },
];

// Borderless against Planets, from the Borderless side. The deep comparison of what the
// two museums *are* lives on the Planets guide; this table is the booking arithmetic.
const vsPlanetsRows = [
  {
    factor: "Where",
    borderless: "Azabudai Hills, Minato City — 2 min from Kamiyacho",
    planets: "Toyosu — 3 min from Shin-Toyosu",
  },
  { factor: "Adult ticket", borderless: `${P.adult}, by date and slot`, planets: `${PLANETS.adult}, by date and slot` },
  { factor: "Ages 4–12", borderless: P.child ?? "—", planets: PLANETS.child ?? "—" },
  {
    factor: "What you do",
    borderless: "Walk a map-less maze of about 70 artworks, shoes on",
    planets: "Barefoot, through water that reaches adult knee height",
  },
  {
    factor: "What to wear",
    borderless: "Anything; teamLab suggests white or bright solid colours for photos",
    planets: "Trousers that roll up above the knee — the water is knee-deep",
  },
  {
    factor: "Entry",
    borderless: "Date + admission time, or a Flexible Pass with no fixed time",
    planets: "Date + admission time only",
  },
  {
    factor: "At the door",
    borderless: "Sold while slots remain, +¥200 for an adult",
    planets: "Not sold on site at all — online in advance or not at all",
  },
  { factor: "Time to allow", borderless: "About 1.5–2 hours (official FAQ)", planets: "About 1.5–2 hours" },
  {
    factor: "Book it for",
    borderless: "Art, photography, adults, and a rainy afternoon in central Tokyo",
    planets: "Children, and the single biggest first-visit impression",
  },
];

/**
 * The `official`, `klook` and `door` cells are unchanged. The `gyg` column was
 * added on 21 Oct 2026, and it is deliberately the thinnest of the four:
 * GetYourGuide answers automated reads of its pages with HTTP 403, so the only
 * thing that could be confirmed is that the Borderless listing exists and what
 * it carries. Everything that would need the product page open — the price, the
 * cancellation window, the change terms — says so rather than guessing.
 */
const buyingRows = [
  {
    factor: "Price",
    official: "Base price, dynamic by date and slot",
    klook: "Same ticket, listed in your own currency",
    gyg: "Set per option; read it on the listing",
    door: "+¥200 adult; other on-site prices also differ",
  },
  {
    factor: "Checkout language",
    official: "English site available",
    klook: "English checkout, instant e-ticket",
    gyg: "English listing",
    door: "On site, at the museum",
  },
  {
    factor: "Foreign cards",
    official: "Usually fine, but no guarantee",
    klook: "Built for foreign cards and wallets",
    gyg: "Not verified — check at checkout",
    door: "Card accepted on site",
  },
  {
    factor: "Changing your date",
    official: "Date can be changed up to three times",
    klook: "Depends on the Klook option you pick — check before paying",
    gyg: "Not verified — varies by option, read before paying",
    door: "Not applicable",
  },
  {
    factor: "Risk of missing out",
    official: "Low if you book early",
    klook: "Low if you book early",
    gyg: "A second counter worth trying if your slot has gone on the first",
    door: "Higher — sold only while slots remain on the day",
  },
];

const whoFor = [
  {
    title: "Buy on the official site if…",
    desc: "You want the lowest base price and the most flexibility on dates. teamLab lets you change the date of an officially bought ticket up to three times, which is useful if your Tokyo itinerary is still moving around.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
  {
    title: "Buy on Klook if…",
    desc: "You'd rather check out in your own currency, in English, with a card issued outside Japan and an e-ticket in the app alongside your other bookings. teamLab's ticket notes say tickets are sold on its official website and on online booking sites, and Klook is one of those sites — check the option's own change terms before paying.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M14 6v12" strokeDasharray="2 2" />
        <path d="M6 10h4M6 14h4" />
      </svg>
    ),
  },
  {
    title: "Don't plan on buying at the door if…",
    desc: "You have one fixed day for Borderless. On-site tickets cost ¥200 more for an adult and only exist while slots remain, and teamLab itself warns that tickets can sell out.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    ),
  },
];

// How to book, as two numbered lists for the two official sales sites (teamLab names only
// its own ticket site and Klook) — 28 Nov 2026, R02 third pass, replacing the side-by-side
// table of 20 Nov. The official steps are teamLab's own FAQ and ticket notes (read
// 28 Nov 2026); the Klook steps describe only what any Klook order does and send the
// option-specific terms back to the listing.
const officialSteps = [
  {
    name: "Open the official ticket calendar",
    text: "Go to teamlab.art/e/tokyo and open the ticket calendar. Dates go on sale around the 1st of the month, two months before the visit.",
  },
  {
    name: "Pick your date and read its price",
    text: "The adult price moves with the date and slot, from ¥3,400; ages 13–17 pay ¥2,800, ages 4–12 ¥1,500, and under-4s are free.",
  },
  {
    name: "Choose the ticket and the admission time",
    text: "An Entrance Pass fixes a date and an entry time; the ¥12,000 Flexible Pass fixes only the date, up to last entry.",
  },
  {
    name: "Pay",
    text: "Pay by credit card or PayPay. Tickets cannot be cancelled, but an official ticket can be moved to another date up to 3 times.",
  },
  {
    name: "Show the ticket at the entrance",
    text: "Open the ticket from the URL in your confirmation email and show the screen at the entrance; a print button appears 24 hours before.",
  },
];

const klookSteps = [
  {
    name: "Open the teamLab Borderless listing on Klook",
    text: "teamLab says tickets are also sold on online booking sites, and Klook is one; use the button below these steps.",
  },
  {
    name: "Pick the date and the ticket option",
    text: "Choose the date and one of the ticket options shown on the listing; the price is shown in your own currency.",
  },
  {
    name: "Choose the time and read the terms",
    text: "Pick an admission time if the option asks for one, and read that option's change and cancellation terms before paying.",
  },
  {
    name: "Pay and keep the voucher",
    text: "Pay at checkout; the booking then sits in your Klook account — follow the entry instructions on the voucher.",
  },
];

// Time slots, queues and selling out — only what teamLab itself says. It publishes no
// busiest hours, no slot length and no "fills X days ahead" figure, and the last row says
// so rather than filling the gap.
const slotRows = [
  {
    item: "Bottom line",
    detail: "Any date and slot can sell out — teamLab recommends buying as soon as your dates are set",
    source: "Ticket notes + FAQ",
  },
  {
    item: "Same day",
    detail: "On the official ticket site if not sold out; on site while slots remain, at a different price (adult +¥200)",
    source: "FAQ + ticket notes",
  },
  {
    item: "Arriving for your slot",
    detail: "Come at the time on your ticket. Timed tickets mean that in most cases there is no queue, but in busy periods you may wait outside",
    source: "FAQ",
  },
  {
    item: "How long a slot lasts",
    detail: "There is no limit once inside, and you need not leave when the next slot starts; no re-entry",
    source: "FAQ",
  },
  {
    item: "Evenings",
    detail: "Usually open until 21:00 with last entry at 20:00 (hours vary by date); teamLab notes it is often chosen as part of an evening in Tokyo",
    source: "FAQ",
  },
  {
    item: "Flexible Pass",
    detail: "No entry time: come any time up to last entry and join the entry line",
    source: "Ticket notes",
  },
  {
    item: "Crowds inside",
    detail: "Certain artworks may not be available because of large crowds or maintenance",
    source: "Ticket notes",
  },
  {
    item: "Not published",
    detail: "Which hours are busiest, or how many days ahead a given slot fills",
    source: "—",
  },
];

// Five questions, matching the queries that land on this page in Search Console (28 days
// to 25 Nov 2026). Time needed, children and Klook vs official are answered in the body.
// 7 Dec 2026: the at-the-door answer moved into the sold-out one, and "Can I cancel or
// change…" took its place (official FAQ point; the body answers it in a table).
const faqItems = [
  {
    q: "How much do teamLab Borderless tickets cost?",
    a: `On the official ticket calendar, checked on ${CHECKED}: adults (18+) pay ¥3,400–¥5,800 depending on the date and admission time for dates from 1 December 2026 to 28 February 2027 — cheapest 25 January–7 February, dearest 26 December–2 January. Ages 13–17 pay ¥2,800, ages 4–12 ¥1,500 and children 3 and under are free on every date. The Flexible Pass is ¥12,000, and buying on site costs ¥200 more for an adult.`,
  },
  {
    q: "How do I book teamLab Borderless timed entry tickets?",
    a: `In five steps on the official site: open the ticket calendar at teamlab.art/e/tokyo, pick a date and read its adult price band, choose an Entrance Pass with an admission time (or the ¥12,000 Flexible Pass with none), pay by card or PayPay, and show the ticket from your confirmation email at the entrance. On Klook, one of the online booking sites teamLab says also sell tickets, it is four: open the listing, pick the date and option, pick the time and read the terms, then pay. Prices and rules as listed on the official site on ${CHECKED}.`,
  },
  {
    q: "When do teamLab Borderless tickets go on sale?",
    a: `Around the 1st of the month, two months before your admission date — February 2027 is on sale now, and the official ticket store says March 2027 goes on sale at 12:00 on 24 December 2026 (tentative). teamLab's FAQ, read on ${CHECKED}, says tickets can sell out and recommends buying as soon as your dates are set.`,
  },
  {
    q: "Can I cancel or change a teamLab Borderless ticket?",
    a: `Tickets cannot be cancelled. A ticket bought on the official site can be moved to another date and time up to 3 times — an Entrance Pass until 2 hours before its entry time, a Flexible Pass until 2 hours before last entry — but not to a sold-out date or another ticket type; if the new date's price differs, you pay the new price and the original is refunded. Re-entry is not permitted (teamLab FAQ, ${CHECKED}).`,
  },
  {
    q: "What if teamLab Borderless is sold out?",
    a: `Check the official calendar for another date or admission time, and check an online booking site such as Klook. Same-day tickets are sold on the official ticket site and at the door (adult +¥200) only if any remain. On ${CHECKED} no date from 7 December 2026 to 28 February 2027 was marked sold out on the official calendar, and 7 December showed "A few left".`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/teamlab-borderless-tickets") } });

export default function TeamLabBorderlessTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/teamlab-borderless-tickets" />
        {hreflangLinks("/guides/attractions/teamlab-borderless-tickets")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/teamlab-borderless-tickets" />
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
              route: "/guides/attractions/teamlab-borderless-tickets",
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
                { "@type": "ListItem", position: 4, name: "teamLab Borderless Tickets", item: "https://www.japan-travel-kit.com/guides/attractions/teamlab-borderless-tickets" },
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
          <span className={styles.breadCurrent}>teamLab Borderless Tickets</span>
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
            What a ticket to teamLab Borderless in Azabudai Hills costs, when each month&apos;s tickets go on
            sale, how the timed slots work, and whether to buy on the official site or through Klook.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices", "Timed entry explained"].map((t) => (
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

        {/* The answer, in one paragraph, before anything else in the body — the hero
            subtitle above describes the page, it does not answer the question. */}
        <p className={styles.bodyText}>
          An adult <strong>teamLab Borderless ticket costs ¥3,400–¥5,800</strong>, set by the date and admission
          time (official calendar for 1 December 2026–28 February 2027, checked {CHECKED}; confirm your date on
          teamlab.art). Tickets are <strong>date- and time-specified and bought online in advance</strong>, with
          sales opening around the 1st of the month two months ahead. <strong>Same-day tickets</strong> are sold
          online or at the door (adult +¥200) only if any remain; ages 13–17 pay ¥2,800, ages 4–12 ¥1,500 and
          under-4s enter free.
        </p>
        <p className={styles.bodyText}>
          Still choosing which museum to book? Our{" "}
          <Link href="/guides/attractions/teamlab-tokyo-tickets">Planets vs Borderless</Link>{" "}
          comparison answers that; this page is about booking Borderless itself.
        </p>

        {/* How to book — the landing query as a question, answered with two numbered lists
            (official site: 5 steps, Klook: 4 steps) straight under the answer paragraph. The
            Klook ticket button and the same-day bookings sit directly under it. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How do I book teamLab Borderless timed entry tickets?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Five steps on the official site, four on Klook: pick the date, read its price, choose an admission
            time, pay, and show the ticket on your phone. Only the date and the slot change what you pay.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "1.25rem" }}>
            On the official site (teamlab.art): 5 steps
          </h3>
          <ol className={styles.bodyList}>
            {officialSteps.map((s) => (
              <li key={s.name}><strong>{s.name}.</strong> {s.text}</li>
            ))}
          </ol>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "1.25rem" }}>
            On Klook: 4 steps
          </h3>
          <ol className={styles.bodyList}>
            {klookSteps.map((s) => (
              <li key={s.name}><strong>{s.name}.</strong> {s.text}</li>
            ))}
          </ol>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} —{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">teamlab.art/e/tokyo</a> (ticket
            types, prices, payment, where tickets are sold) and{" "}
            <a href={FAQ_URL} target="_blank" rel="noopener noreferrer">teamlab.art/faq/tokyo</a> (sale date,
            ticket delivery, printing, date changes). Use the official site for the base price and up to 3 date
            changes; use Klook for an own-currency checkout, where the option&apos;s own change terms apply.
          </p>
          {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
          <KlookDeals ids={["code-yearendjpatt5"]} />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={BORDERLESS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Book teamLab Borderless timed entry on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Directly under the booking steps and the Borderless CTA: what else to book for the same day.
            Cards since 6 Dec 2026 (task-jtk-20261206-04): night tour and Roppongi hotels 6.5%,
            Tokyo Subway Ticket 5%, eSIM 20%; GA4 placement "same-day-cards". */}
        <KlookSameDayCards heading="What else should you book for a teamLab Borderless day?" cards={SAME_DAY_CARDS} />

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Adult ticket</p>
                <p className={styles.verdictStatValue}>¥3,400–¥5,800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Entry</p>
                <p className={styles.verdictStatValue}>Date + time slot</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Time needed</p>
                <p className={styles.verdictStatValue}>About 1.5–2 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>On sale</p>
                <p className={styles.verdictStatValue}>~1st of the month, 2 months ahead</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> Adult admission starts from ¥3,400 and is dynamically priced, so your
              date and slot decide the final figure. Tickets are date- and time-specified, cannot be cancelled,
              and can sell out; buying on site costs ¥200 more for an adult and depends on slots being left. The
              museum is open roughly 08:30–21:00 with last entry an hour before closing. Allow 1.5–2 hours, and get there via Kamiyacho
              (Hibiya line, 2 minutes on foot) or Roppongi-itchome (Namboku line, 6 minutes) — both connect
              underground. Buy on the official site for the base price and up to three free date changes; buy
              through Klook for an English, own-currency checkout that accepts foreign cards.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={BORDERLESS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Book teamLab Borderless tickets →
              </KlookLink>
              <GygCompareButton slug="teamlab-borderless-tickets" listing={gygTeamlabBorderless} />
            </div>
            <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.82rem", color: "var(--text-muted)" }}>
              Prices and booking rules on this page were read from the official teamLab site on {CHECKED}; hours
              and closed dates on {HOURS_CHECKED}. Borderless uses dynamic pricing and a shifting calendar, so
              confirm both for your own date at checkout.
            </p>
          </div>
        </div>

        <BookingEsimCard />

        <EsimCtaTop />

        {/* Prices — the heading is the search query, and the first sentence is the answer. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>How much do teamLab Borderless tickets cost online?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Online, an adult pays <strong>from ¥3,400</strong>, a 13–17-year-old ¥2,800, a child aged 4–12
            ¥1,500, and under-4s nothing at all; the Flexible Pass is ¥12,000. Only the adult and disability tiers
            move: Borderless prices those two by date and admission slot, which is why the official figure
            carries a &ldquo;from&rdquo; and why the cheapest ticket on your trip is a question about the
            calendar rather than about the seller.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Price (from)", "Moves with the date?", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.varies}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} —{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">teamlab.art/e/tokyo</a>. Tickets
            bought on site cost ¥200 more for an adult. Discounted tickets need proof of eligibility, so bring ID.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            Do children under 4 need a ticket?
          </h3>
          <p className={styles.bodyText}>
            No. Children aged 3 and under enter free and there is no minimum age, but every child of
            elementary-school age or younger needs an adult aged 18 or over with them — one adult for every five
            children, free under-4s included. Strollers are not allowed inside and go in the luggage room
            (official FAQ, {CHECKED}).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>How far the adult price moves is on the official ticket calendar.</strong> It colours each
            date with one of seven bands, from ¥3,400–¥4,600 to ¥4,600–¥5,800 (checked {CHECKED}); the table
            below lists which dates fall in which band. Open the calendar for every date your trip could absorb
            and compare before you pay. Shifting the visit by a day is the lever here; shopping for a cheaper
            seller is not, because the date and the slot set the price.
          </p>
        </section>

        {/* 7 Dec 2026: the adult band for every date on sale, off the official ticket calendar,
            with the Klook button directly under it. */}
        <BorderlessPriceBands locale="en" />
        <div className={styles.pickCtaRow} style={{ marginTop: "-0.5rem", marginBottom: "2rem" }}>
          <KlookLink href={BORDERLESS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
            Check teamLab Borderless prices for your date →
          </KlookLink>
        </div>

        {/* Hours, the calendar and how long to allow — the table the rest of the day is
            built on, with each row's source and read date in its own column. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Before you book</span>
          <h2 className={styles.sectionTitle}>How long do you need at teamLab Borderless?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            About 1.5 to 2 hours: teamLab gives an average visit of about an hour and a half, there is no time
            limit, and you do not have to leave when the next slot begins — but there is no re-entry. The
            calendar catches people out more often than the clock does: the museum closes on scattered days and
            some dates shut early or late, so check the table before you pick a slot.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "What the official site says", "Source and date"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Last checked: {HOURS_CHECKED_ISO} (hours, closures) and {CHECKED_ISO} (passes, time to allow) —{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">teamlab.art/e/tokyo</a> and{" "}
            <a href={FAQ_URL} target="_blank" rel="noopener noreferrer">teamlab.art/faq/tokyo</a>. Hours and closures shift month to month, so open the official calendar for your own dates
            before you book the slot.
          </p>
        </section>

        {/* What it is */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>What you&apos;re buying</span>
          <h2 className={styles.sectionTitle}>What teamLab Borderless Actually Is</h2>
          <p className={styles.bodyText}>
            Borderless is a museum without a map. About 70 artworks occupy a connected warren of
            rooms, and the works themselves move — they wander out of one space and into another, respond to
            the people in the room, and change through the day. There is no suggested route and no numbered
            stops, so two visitors on the same ticket can have genuinely different visits.
          </p>
          <p className={styles.bodyText}>
            That design is why the ticket is worth planning around. A rushed hour will get you the famous
            rooms and little else; 1.5–2 hours lets you wander, double back, and find the works that only
            appear if you wait. It also means Borderless is the more adult, more photographic of Tokyo&apos;s
            two teamLab museums — see our{" "}
            <Link href="/guides/attractions/teamlab-planets-tickets">teamLab Planets tickets</Link> guide{" "}
            for the barefoot, walk-through-water one in Toyosu, and for what the Planets side of the decision
            looks like.
          </p>
        </section>

        {/* Worth it — a judgement on the published numbers, not on a visit we are claiming. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The decision</span>
          <h2 className={styles.sectionTitle}>Is teamLab Borderless worth it?</h2>
          <p className={styles.bodyText}>
            For anyone who likes art, photography or simply being somewhere that looks like nowhere else, yes —
            but it is a roughly two-hour attraction from ¥3,400 a head, so it is priced like an afternoon and
            consumed like a long lunch. Here is the arithmetic in front of you rather than a verdict behind it:
          </p>
          <ul className={styles.bodyList}>
            <li><strong>What you pay per hour is high.</strong> ¥3,400 for 1.5–2 hours is more than twice the ¥1,500 Tokyo Tower Main Deck and above Shibuya Sky&apos;s {PRICES.shibuyaSky.adult.split(" / ")[0]} daytime online ticket, both of which you can linger in — compare the figures on our <Link href="/guides/attractions/japan-attraction-ticket-prices">Japan attraction ticket prices</Link> table. You are paying for something you cannot see anywhere else, not for length.</li>
            <li><strong>The map-less design is the value, and the risk.</strong> About 70 artworks with no route and no numbered stops means a rushed hour gets you the famous rooms and little else. If you only have an hour, the ticket is poor value rather than a shortened good one.</li>
            <li><strong>It is the least physical of the two.</strong> Shoes stay on, there is no water to wade and no change of clothes to pack. If the Planets format sounds like an ordeal rather than an experience, this is the same collective without it.</li>
            <li><strong>It is weatherproof and central.</strong> Azabudai Hills is two minutes underground from Kamiyacho, so a wet afternoon costs you nothing in transit — which is more than can be said for most rainy-day plans in Tokyo.</li>
            <li><strong>Getting it wrong is survivable here.</strong> Unlike Planets, Borderless does sell at the door while slots remain, so a missed booking is a ¥200 surcharge and a worse time slot rather than a lost afternoon.</li>
          </ul>
          <p className={styles.bodyText}>
            Skip it if your Tokyo days are already tight, if you would only be able to give it an hour, or if
            you are travelling with small children and can only fit one teamLab museum in — Planets is the
            easier one with them. Those are the three reasons the ticket disappoints, and none of them is about
            the art.
          </p>
        </section>

        {/* The booking decision: when to buy, whether the door is an option, and what
            moving a ticket costs. The CTA sits directly after it, because this is the
            point at which a reader has something to look up rather than read. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Availability</span>
          <h2 className={styles.sectionTitle}>When do teamLab Borderless tickets go on sale?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Around the 1st of the month, two months before the admission date — so January 2027 dates open
            around 1 November 2026. teamLab says tickets can sell out and advises buying as soon as your dates are
            set, and an official ticket cannot be cancelled, only moved to another date.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "What teamLab says", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {saleRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} —{" "}
            <a href={FAQ_URL} target="_blank" rel="noopener noreferrer">teamlab.art/faq/tokyo</a>. teamLab
            publishes no figure for how many days ahead a given slot fills, so none is given here.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>Plan the purchase, not only the visit:</strong> if your trip is in a month whose sales open while you are still deciding, the release day is the date to put in your calendar.</li>
            <li><strong>Same-day is a fallback:</strong> online or on site only if any remain, and the on-site adult price is ¥200 higher.</li>
            <li><strong>If your date moves, change it rather than rebook:</strong> an official ticket can be moved up to three times, at least 2 hours before the booked entry time; if the new date costs more you pay the new price and the old one is refunded.</li>
            <li><strong>Reseller terms are their own:</strong> change and cancellation windows on Klook and GetYourGuide are set per option, so read them on the booking page before you pay rather than assuming teamLab&apos;s three changes carry over.</li>
          </ul>
          <p className={styles.bodyText}>
            The practical order, then: pick the date, read the price it carries, then pick the seller. Only the
            first two change what you pay.
          </p>
          {/* Existing Klook CTA, unchanged, with the GetYourGuide comparison beside it. */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={BORDERLESS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check teamLab Borderless dates and slots →
            </KlookLink>
            <GygCompareButton slug="teamlab-borderless-tickets" listing={gygTeamlabBorderless} />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            teamLab says tickets are sold on its official website and on online booking sites; Klook is one, and GetYourGuide is there as a second place to look when
            the slot you wanted has gone. Neither carries a price on this page — both price by date, so open the
            calendar rather than trusting a headline figure, including the one on this page.
          </p>
        </section>

        {/* Sold out — the second question searchers ask after the sale date (28 Nov 2026). Only
            what the FAQ supports: another date or slot, the other official counter, the door. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Sold out</span>
          <h2 className={styles.sectionTitle}>What if teamLab Borderless is sold out?</h2>
          <p className={styles.bodyText}>
            Check the official calendar for another date or admission time, and check an online booking site
            such as Klook; same-day tickets are sold online or at the door only if any remain. teamLab publishes no
            waitlist and no figure for when a slot fills (FAQ, {CHECKED}).
          </p>
          <ul className={styles.bodyList}>
            <li><strong>Move the time, not only the day:</strong> try another admission time on the same date, or the Flexible Pass (¥12,000), which has no entry time.</li>
            <li><strong>Watch the release day:</strong> the next block of dates goes on sale around the 1st of the month, two months ahead.</li>
            <li><strong>Holding a ticket already?</strong> A date change on an official ticket is not permitted when the new date or time is sold out.</li>
          </ul>
        </section>

        {/* 7 Dec 2026: the official FAQ's ticket rules — cancel, change, slot, re-entry, time,
            children, Planets — as one question and one table. */}
        <BorderlessTicketRules locale="en" />

        {/* Time slots, same-day sales and selling out — teamLab's own notes only. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Time slots</span>
          <h2 className={styles.sectionTitle}>Can I buy teamLab Borderless tickets at the door?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes, while slots remain: same-day tickets are sold on the official ticket site when a slot is not sold
            out, and on site at a different price (adult +¥200). teamLab does not say which
            hours sell out first — only that any date and slot can — so the table below is everything it does say
            about slots, queues and crowds.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "What teamLab says", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {slotRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} —{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">teamlab.art/e/tokyo</a> (ticket
            notes) and <a href={FAQ_URL} target="_blank" rel="noopener noreferrer">teamlab.art/faq/tokyo</a>. If
            the slot you want has gone on one official counter, check the other before settling for the door.
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Where to buy</span>
          <h2 className={styles.sectionTitle}>Is Klook or the official site better for teamLab Borderless?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Neither is cheaper by design: it is the same admission, priced by the same date-and-slot calendar.
            The official site wins on flexibility (up to three date changes); Klook wins on checkout (your own
            currency, foreign cards, one app). teamLab&apos;s ticket notes say tickets are sold on the official
            website and on online booking sites, so the admission is the same whichever counter you use. What differs is the checkout, the flexibility, and — if you leave it to the day — the price.
            GetYourGuide sells Borderless too, and the column below is thin on purpose: see the note under the
            table for what is and is not confirmed about it.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Official site", "Klook", "GetYourGuide", "On the day, on site"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {buyingRows.map((row) => (
                    <tr key={row.factor}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.factor}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.official}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.klook}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.gyg}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.door}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            On-site surcharge and date-change allowance as listed on the official teamLab site on {CHECKED}.
            Cancellation and change terms on resellers vary by option — read them on the booking page before paying.
            The GetYourGuide column is deliberately short: its Borderless listing was confirmed live on{" "}
            {GYG_CHECKED_AT}, but its price, its card handling and its change terms are not verified here, so
            check them on the listing. Those cells say so instead of guessing.
          </p>
        </section>

        {/* Which route suits you */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Which route suits you</span>
          <h2 className={styles.sectionTitle}>How Should You Buy?</h2>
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

        <p className={styles.bodyText}>
          Ready to lock a slot in?{" "}
          <KlookLink href={BORDERLESS_URL} target="_blank" rel="sponsored nofollow noopener">
            Check Borderless availability and prices on Klook →
          </KlookLink>
        </p>

        {/* The official-site question — asked often enough to deserve a heading, and the
            one claim on this page that could be confirmed first-hand on 26 Oct 2026. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Buying direct</span>
          <h2 className={styles.sectionTitle}>Where is the official teamLab Borderless ticket site?</h2>
          <p className={styles.bodyText}>
            The museum&apos;s own page is <strong>teamlab.art/e/tokyo</strong> — in English, with the Japanese
            edition at teamlab.art/jp/e/tokyo — and the ticket calendar and checkout open from there. If you
            have an older link saved, <strong>borderless.teamlab.art</strong> is no longer a separate store:
            both its English and Japanese addresses now redirect to the teamlab.art page above, as
            confirmed on {ADDRESS_CHECKED}.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>Why &ldquo;official&rdquo; matters here:</strong> the base price lives on teamLab&apos;s own calendar, and the three free date changes only exist on a ticket bought direct. A reseller sells the same admission under its own terms.</li>
            <li><strong>Who else is legitimate:</strong> teamLab&apos;s ticket notes say tickets are also sold on online booking sites; a Klook ticket is the same admission bought at a different counter, under Klook&apos;s own terms.</li>
            <li><strong>What direct does not buy you:</strong> a discount. The date and the slot set the adult figure, and that calendar is the same one behind every official channel.</li>
            <li><strong>What it can cost you:</strong> a refused card. A Japanese checkout is the usual reason visitors end up on a reseller, and an international checkout is a reasonable answer to that rather than a mistake.</li>
          </ul>
          <p className={styles.bodyText}>
            So: buy direct if your card works and you want the date flexibility; buy through Klook if you want
            the checkout in your own language and currency with the e-ticket alongside your other bookings.
          </p>
        </section>

        {/* Borderless vs Planets, from the Borderless side. The Planets guide carries the
            mirror of this section, and the two link to each other rather than repeating
            each other: this table is the booking arithmetic, that one is the experience. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Side by side</span>
          <h2 className={styles.sectionTitle}>teamLab Borderless vs Planets: which should I book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Book Borderless if you want to look at art; book Planets if you want to walk through
            it, or if you are bringing children.</strong> Tokyo has two teamLab museums and visitors routinely
            book the wrong one. They are separate venues with separate tickets in different parts of the city,
            and the figures below are the ones that decide it. For the Planets side in full — the barefoot
            rules, the lockers, the kids&apos; policies — see our{" "}
            <Link href="/guides/attractions/teamlab-planets-tickets">teamLab Planets tickets</Link> guide.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "teamLab Borderless", "teamLab Planets"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vsPlanetsRows.map((row) => (
                    <tr key={row.factor}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.factor}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.borderless}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.planets}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Borderless figures read from the official teamLab site on {CHECKED}; Planets figures from its own
            official ticket store on {PLANETS_CHECKED}. Both museums price adult admission by date and slot and
            both calendars change, so confirm for your own date. The Borderless time to allow is from the
            official FAQ; the Planets one is planning guidance, not an official figure.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            If you have time for both, do them on different days: four hours of digital art in one afternoon is
            the fastest way to stop seeing any of it, and the two venues are 30 minutes apart on opposite sides
            of the city. Still choosing between them? Our{" "}
            <Link href="/guides/attractions/teamlab-tokyo-tickets">Planets vs Borderless</Link> comparison sets out
            the cost of one museum or both, ticket by ticket.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Going on to Kyushu? Fukuoka has its own permanent museum, built around climbing and catching
            rather than walking through rooms: <Link href="/guides/attractions/teamlab-fukuoka-tickets">teamLab Forest Fukuoka tickets</Link>{" "}
            are from ¥2,400 for an adult and the operator puts a visit at about an hour (teamlab.art and
            e-zofukuoka.com, checked 2026-12-02).
          </p>
        </section>

        {/* Getting there */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>Where teamLab Borderless Is</h2>
          <p className={styles.bodyText}>
            The museum sits on level B1 of Azabudai Hills Garden Plaza B, in the Toranomon 5-chome area of
            Minato City. It is not the old Odaiba Borderless — that site closed — so ignore any route that
            points you at the waterfront.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>Kamiyacho Station</strong> (Tokyo Metro Hibiya line) — 2 minutes&apos; walk from Exit 5.</li>
            <li><strong>Roppongi-itchome Station</strong> (Tokyo Metro Namboku line) — 6 minutes&apos; walk from Exit 4.</li>
            <li>Both stations connect to Azabudai Hills by underground passage, so you can follow the signs the whole way without going up to street level.</li>
          </ul>
          <p className={styles.bodyText}>
            Tap in and out with a{" "}
            <Link href="/guides/transport/ic-cards-japan">Suica or Pasmo IC card</Link>{" "}
            and neither station needs any planning —{" "}
            <Link href="/guides/transport/tokyo-transportation">our Tokyo transport guide</Link>{" "}
            covers the lines in more detail.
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

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 29 Oct 2026: the fifth venue, and the one furthest from
                Tokyo in both geography and format. */}
            <Link href="/guides/attractions/teamlab-fukuoka-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21c0-6 3-9 7-10-1 5-3 8-7 10z" />
                  <path d="M12 21c0-6-3-9-7-10 1 5 3 8 7 10z" />
                  <path d="M12 21V11" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Forest Fukuoka Tickets 2026: Price &amp; How Long</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/teamlab-kyoto-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Kyoto Tickets: Prices, Hours &amp; Booking</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/teamlab-botanical-garden-osaka-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21c0-6 3-9 7-10-1 5-3 8-7 10z" />
                  <path d="M12 21c0-6-3-9-7-10 1 5 3 8 7 10z" />
                  <path d="M12 21V11" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How Much Is teamLab Botanical Garden Osaka? ¥1,800 Tickets</p>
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
            <Link href="/guides/attractions/teamlab-planets-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3-6 10-6 10 6 10 6-3 6-10 6-10-6-10-6z" />
                  <circle cx="12" cy="12" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>teamLab Planets Tickets 2026: ¥3,600–¥5,800 Price by Date</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/shibuya-sky-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18" />
                  <path d="M6 21V8l6-4 6 4v13" />
                  <path d="M10 21v-5h4v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Shibuya Sky Tickets (2026): Price, Best Time &amp; How to Book</p>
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
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Book your Borderless slot</h2>
            <p className={styles.ctaBannerDesc}>
              Timed entry means the slot you want is the one that sells out. Klook sells the same timed
              admission, with an English checkout in your own currency and an e-ticket on your phone.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={BORDERLESS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View teamLab Borderless Tickets →
              </KlookLink>
              <GygCompareButton slug="teamlab-borderless-tickets" listing={gygTeamlabBorderless} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
