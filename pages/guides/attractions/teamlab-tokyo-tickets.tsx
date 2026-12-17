import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import NextBookingBlock from "../../../components/NextBookingBlock";
import {
  fujiDayTour,
  klookEsim,
  teamlabBorderlessTicketUrl,
  teamlabPlanetsTicketUrl,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  type KlookTour,
} from "../../../lib/klook-links";
import { PRICES } from "../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import HotelStayBlock from "../../../components/HotelStayBlock";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { teamlabSameDayCards } from "../../../lib/teamlab-same-day-cards";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";

// Same-day cards under the main CTA (task-jtk-20261115-P01).
const SAME_DAY = teamlabSameDayCards("tokyo", "en");

// Since 6 Nov 2026 (task jtk-20261106-A24) this URL answers one question: which of Tokyo's
// two teamLab museums to book. Planets tickets, hours and access have their own page at
// /guides/attractions/teamlab-planets-tickets, so this page does not repeat them. It targets
// "teamlab tokyo tickets", "teamlab tickets" and "planets vs borderless".
//
// 11 Nov (R05), 15 Nov (21), 20 Nov (R01) and 23 Nov 2026 (21): answer-first rewrites, because
// GSC kept showing "teamlab planets tickets" landing here in the 20s instead of on the Planets
// page (6–8th).
//
// 28 Nov 2026 (task jtk-20261128-R01): still the site's most-shown URL (3,551 impressions,
// 13.2 average position in 28 days) with most impressions on Planets-only terms. Title and H1
// lead with "teamLab Tokyo Tickets … Planets vs Borderless", the opening paragraph gives both
// price floors, the visit length and the booking rule in three sentences, the comparison table
// now has location, price, time, what to wear, when booking opens and tickets on the day, the
// H2s are the four questions people ask, and the two Klook buttons plus a same-day block (Tokyo
// day tour, Subway Ticket, Klook eSIM) sit straight under the table. Every official figure was
// re-read on 28 Nov 2026 from the __NEXT_DATA__ of teamlab.art/e/planets,
// teamlab.art/e/borderless-azabudai and teamlab.art/faq/Tokyo, and from
// teamlabplanets.dmm.com/en/ticket (the official Planets ticket store).
//
// 6 Dec 2026 (task jtk-20261206-R01, third Rank pass): 13.7 average position on 3,126
// impressions with Planets-only terms still landing here, so this pass is about ending the
// overlap with /guides/attractions/teamlab-planets-tickets. Title and H1 are "Planets vs
// Borderless — Which to Book"; each museum is one column of the comparison table plus an
// exact-match link ("teamLab Planets tickets" / "teamLab Borderless tickets") to its own page,
// and no Planets-only detail (disability tier, Premium Pass, slot-by-slot prices) is repeated
// here. Both single-museum pages link back with the anchor "Planets vs Borderless"; every URL
// keeps its own canonical. The H2s are the four questions in the task. Prices re-read on
// 6 Dec 2026: teamlab.art __NEXT_DATA__ (unchanged) and the Planets store calendar, whose
// adult slots run ¥3,600–¥5,800 from 6 Dec 2026 to 31 Jan 2027 with every date from 7 Dec to
// 4 Jan marked as few tickets left.
const ROUTE = "/guides/attractions/teamlab-tokyo-tickets";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const TITLE = "teamLab Tokyo Tickets: Planets vs Borderless — Which to Book";
const H1_A = "teamLab Tokyo Tickets 2026:";
const H1_B = "Planets vs Borderless — Which to Book";
const DESC =
  "teamLab Tokyo tickets, Planets vs Borderless: Planets in Toyosu (barefoot, in water) is ¥3,600–¥5,800 an adult by date; Borderless in Azabudai from ¥3,400.";

const P = PRICES.teamlabPlanets;
const B = PRICES.teamlabBorderless;
/** The day every official figure on this page was re-read. */
const CHECKED_ISO = "2026-12-06";
const CHECKED = "6 December 2026";
/** Planets adult range on the official store calendar, 6 Dec 2026 – 31 Jan 2027. */
const P_RANGE = "¥3,600–¥5,800";

const PLANETS_PAGE = "/guides/attractions/teamlab-planets-tickets";
const BORDERLESS_PAGE = "/guides/attractions/teamlab-borderless-tickets";

// Row one is the verdict; the rest are the facts that decide it. The last row sends each
// museum to its own ticket page, so the single-museum detail lives there and not here.
const compareRows = [
  { factor: "Book it if", planets: "You want to wade barefoot through water (the pick with children)", borderless: "You want to roam all day, shoes on, with no fixed route and no time limit inside" },
  { factor: "Where", planets: "Toyosu, Koto ward", borderless: "Azabudai Hills, Minato ward" },
  { factor: "Nearest station", planets: "Shin-Toyosu (Yurikamome), 3 min from Exit 1A", borderless: "Kamiyacho (Hibiya Line), 2 min from Exit 5" },
  { factor: "Adult (18+)", planets: `${P_RANGE} by date and time (Dec 2026–Jan 2027)`, borderless: `${B.adult}; rises on busier dates and times` },
  { factor: "Ages 13–17 / 4–12", planets: `¥2,800 / ${P.child}; 3 and under free`, borderless: `¥2,800 / ${B.child}; 3 and under free` },
  { factor: "Time to allow", planets: "teamLab publishes none; plan 1.5–2 hours", borderless: "About 1.5–2 hours (official FAQ), no time limit inside" },
  { factor: "What to wear", planets: "Barefoot; water up to adult knee height; free rental shorts", borderless: "Shoes on; no water" },
  { factor: "Book ahead?", planets: "Yes: timed tickets, sold online only", borderless: "Yes for a set slot: sales open around the 1st, two months ahead" },
  { factor: "Tickets on the day", planets: "Not sold on site", borderless: "Online if not sold out, or on site at ¥200 more" },
  { factor: "Opening hours", planets: "08:00–22:00 (08:00–20:30 on 31 Dec–2 Jan)", borderless: "08:30–21:00, some dates differ" },
  { factor: "Run", planets: "Until the end of 2027", borderless: "Permanent" },
];

// Ticket-by-ticket cost of one museum or both. The "Both" column is plain addition of the
// official floors, so it is a floor too.
const costRows = [
  { who: "Cheapest option", planets: "One museum only", borderless: "Lower adult floor of the two", both: "Only with two free half-days" },
  { who: "Adult (18+)", planets: P_RANGE, borderless: B.adult, both: "from ¥7,000" },
  { who: "Ages 13–17", planets: "¥2,800", borderless: "¥2,800", both: "¥5,600" },
  { who: "Child (ages 4–12)", planets: P.child ?? "—", borderless: B.child ?? "—", both: "¥3,000" },
  { who: "3 and under", planets: "Free", borderless: "Free", both: "Free" },
  { who: "Buying at the door", planets: "Not sold on site", borderless: "+¥200 adult", both: "—" },
];

const faqItems = [
  {
    q: "teamLab Planets vs Borderless — which is better?",
    a: "Neither is better overall. Planets is the one to book for wading barefoot through water up to adult knee height, which makes it the choice with children; Borderless is the one to book for roaming art all day with shoes on, with no map, no fixed route and no time limit inside.",
  },
  {
    q: "How much are teamLab tickets in Tokyo?",
    a: `An adult pays ${P_RANGE} at teamLab Planets depending on the date and time slot (official ticket store, December 2026 to January 2027) and ${B.adult} at teamLab Borderless, which also rises on busier dates (read on ${CHECKED}). Ages 13–17 pay ¥2,800, children aged 4–12 pay ${P.child} at either museum, and children 3 and under are free. Seeing both costs from ¥7,000 for an adult.`,
  },
  {
    q: "Can you do both teamLab museums in one day?",
    a: "Yes, because each ticket is for its own date and time, but the museums are in different parts of the city — Toyosu and Azabudai Hills — and teamLab puts a Borderless visit at about 1.5–2 hours. Leave a gap of at least that plus the journey between the two slots, or use two separate half-days.",
  },
  {
    q: "Do teamLab tickets sell out?",
    a: "They can. On 6 December 2026 the official Planets store marked every date from 7 December to 4 January as having few tickets left, and teamLab warns that Borderless tickets, which go on sale around the 1st of the month two months ahead, may sell out. Planets sells no tickets at the door, so a sold-out Planets slot cannot be bought on arrival.",
  },
  {
    q: "Can you buy teamLab tickets on the day?",
    a: "Only for Borderless. teamLab Borderless sells tickets on the day through the official ticket site if they are not sold out, and on site at ¥200 more for an adult. teamLab Planets sells no tickets on site, so a Planets visit has to be bought online before you go.",
  },
];

// Same-day bookings under the comparison table: a 6.5% Tokyo day tour, the 5% Subway Ticket
// and the 20% Klook eSIM. Klook prices move by date, so no prices here.
const esimTour: KlookTour = {
  title: "Klook Japan eSIM",
  desc: "Both museums scan a phone ticket at the gate, so set up data before the day",
  url: klookEsim.url,
};
const sameDayBookings: KlookTour[] = [tokyoSightseeingBusTour, tokyoSubwayTicket, esimTour];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const BTN_LINK = { color: "var(--text)", fontWeight: 600 } as const;
const SOURCE_NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function TeamLabTokyoTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL} />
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
          dangerouslySetInnerHTML={{ __html: articleJsonLd({ route: ROUTE, headline: TITLE, updated }) }}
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
                { "@type": "ListItem", position: 4, name: "teamLab Tokyo Tickets", item: URL },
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
          <span className={styles.breadCurrent}>teamLab Tokyo Tickets</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            {H1_A} <br />{H1_B}
          </h1>
          <p className={styles.heroSubtitle}>
            Tokyo has two permanent teamLab museums, and each sells its own ticket. This page sets them side by
            side and tells you which one to book.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices", "Side by side"].map((t) => (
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
            <p className={styles.verdictText}>
              Tokyo&apos;s two permanent <strong>teamLab</strong> museums cost an adult <strong>{P_RANGE}</strong> at
              teamLab Planets in Toyosu (by date and time, December 2026–January 2027) and{" "}
              <strong>{B.adult}</strong> at teamLab Borderless in Azabudai Hills, and each
              takes about 1.5–2 hours (official prices, read on {CHECKED}). Book <strong>Planets</strong> if you want
              to wade barefoot through water, and <strong>Borderless</strong> if you want to roam all day, shoes on,
              with no time limit inside.
            </p>
            <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0 }}>
              Both sell timed tickets online, and only Borderless also sells at the door, at ¥200 more. Prices by
              date and booking steps for one museum have their own guides:{" "}
              <Link href={PLANETS_PAGE} style={BTN_LINK}>teamLab Planets tickets</Link> and{" "}
              <Link href={BORDERLESS_PAGE} style={BTN_LINK}>teamLab Borderless tickets</Link>.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={teamlabPlanetsTicketUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Planets dates &amp; prices on Klook →
              </KlookLink>
              <KlookLink href={teamlabBorderlessTicketUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Borderless dates &amp; prices on Klook →
              </KlookLink>
            </div>
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            <NextBookingBlock region="tokyo" />
          </div>
        </div>

        {/* P01 (4 Dec 2026): Simbye-first eSIM row directly under the ticket CTA, before the first H2. */}
        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Side by side</span>
          <h2 className={styles.sectionTitle}>teamLab Planets vs Borderless — which is better?</h2>
          <p className={styles.bodyText}>
            Planets is better for wading through water, which makes it the pick with children; Borderless is better
            for roaming the art all day with shoes on, in a museum inside Azabudai Hills. The table sets out the rest.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "teamLab Planets", "teamLab Borderless"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.factor}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.factor}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.planets}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.borderless}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>Full ticket guide</td>
                    <td style={{ fontSize: "0.88rem" }}><Link href={PLANETS_PAGE} style={BTN_LINK}>teamLab Planets tickets</Link></td>
                    <td style={{ fontSize: "0.88rem" }}><Link href={BORDERLESS_PAGE} style={BTN_LINK}>teamLab Borderless tickets</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            Last checked: {CHECKED_ISO}. Sources:{" "}
            <a href="https://www.teamlab.art/e/planets/" target="_blank" rel="noopener noreferrer">teamlab.art/e/planets</a>,{" "}
            <a href="https://teamlabplanets.dmm.com/en/ticket" target="_blank" rel="noopener noreferrer">teamlabplanets.dmm.com/en/ticket</a>,{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>{" "}
            and the Borderless FAQ at{" "}
            <a href="https://www.teamlab.art/faq/Tokyo/" target="_blank" rel="noopener noreferrer">teamlab.art/faq/Tokyo</a>.
            Both museums use dynamic pricing for adult tickets; the Planets range is every adult slot on the
            official store calendar from 6 December 2026 to 31 January 2027, and Borderless publishes only its
            lowest price, so confirm the figure for your own date. The Planets visit length is a planning figure;
            teamLab publishes none.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={teamlabPlanetsTicketUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check Planets tickets for your date →
            </KlookLink>
            <KlookLink href={teamlabBorderlessTicketUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check Borderless tickets for your date →
            </KlookLink>
          </div>
        </section>

        {/* jtk-20261217-P01 (17 Dec 2026): Japan Wireless eSIM (JTK10) at the end of the first H2 section, below the Klook CTA. */}
        <ArrivalQuickBlock placement="attraction-esim-h2" lead="Tickets on your phone need data at the gate:" />

        <KlookTourPicks
          heading="Book the same day with your teamLab ticket"
          intro="A guided Tokyo day, the subway pass and data for the phone ticket. The Subway Ticket covers Kamiyacho for Borderless; for Planets it reaches Toyosu Station on the Yurakucho Line, 10 minutes' walk away, but not the Yurikamome to Shin-Toyosu. Klook prices change by date, so open a listing for the price on your own date."
          tours={sameDayBookings}
        />

        {/* 22 Nov 2026 (task-jtk-20261122-04): same-day cards near the first Klook buttons. */}
        <KlookSameDayCards heading={SAME_DAY.heading} cards={SAME_DAY.cards} />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="tokyo" areas={["ginza", "odaiba", "roppongi", "tokyoStation"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Cost</span>
          <h2 className={styles.sectionTitle}>How much are teamLab tickets in Tokyo?</h2>
          <p className={styles.bodyText}>
            An adult pays {P_RANGE} at Planets and {B.adult} at Borderless, and seeing both costs from ¥7,000 for an
            adult and ¥3,000 for a child aged 4–12, because each museum needs its own ticket.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "teamLab Planets", "teamLab Borderless", "Both museums"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((row) => (
                    <tr key={row.who}>
                      <td className={styles.tdProvider}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.planets}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.borderless}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.both}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            Last checked: {CHECKED_ISO} on{" "}
            <a href="https://teamlabplanets.dmm.com/en/ticket" target="_blank" rel="noopener noreferrer">teamlabplanets.dmm.com/en/ticket</a>{" "}
            and{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>.
            The &quot;Both museums&quot; column adds the two lowest adult prices together. Price by date, the
            Premium Pass and disability tickets are on the{" "}
            <Link href={PLANETS_PAGE} style={BTN_LINK}>teamLab Planets tickets</Link> and{" "}
            <Link href={BORDERLESS_PAGE} style={BTN_LINK}>teamLab Borderless tickets</Link> pages.
          </p>
          <p className={styles.bodyText}>
            Outside Tokyo, the cheapest permanent teamLab is in Fukuoka:{" "}
            <Link href="/guides/attractions/teamlab-fukuoka-tickets" style={BTN_LINK}>teamLab Forest Fukuoka tickets</Link>{" "}
            are from ¥2,400 for an adult and ¥1,000 for ages 4–15, for about an hour inside (teamlab.art and
            e-zofukuoka.com, checked 2026-12-02).
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Selling out</span>
          <h2 className={styles.sectionTitle}>Do teamLab tickets sell out?</h2>
          <p className={styles.bodyText}>
            They can: on {CHECKED} the official Planets store marked every date from 7 December to 4 January as
            having few tickets left, and teamLab warns that Borderless tickets may sell out. Book the holiday weeks
            as soon as you have dates.
          </p>
          <p className={styles.bodyText}>
            Borderless tickets go on sale around the 1st of the month, two months before the visit, and on the day
            it still sells online if a slot is left, or at the door at ¥200 more for an adult. Planets sells no
            tickets on site, so a sold-out Planets slot cannot be bought on arrival; its store calendar on {CHECKED}{" "}
            already listed dates to the end of February 2027.
          </p>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            Last checked: {CHECKED_ISO} on{" "}
            <a href="https://teamlabplanets.dmm.com/en/ticket" target="_blank" rel="noopener noreferrer">teamlabplanets.dmm.com/en/ticket</a>{" "}
            and{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Both museums</span>
          <h2 className={styles.sectionTitle}>Can you do both teamLab museums in one day?</h2>
          <p className={styles.bodyText}>
            Yes, with two timed tickets and a gap between them: allow 1.5–2 hours inside each museum plus the trip
            between Toyosu and Azabudai Hills, or split them across two half-days. For the Borderless side on its
            own — the adult price for each date, cancel and change rules, and sold-out days — see{" "}
            <Link href={BORDERLESS_PAGE} style={BTN_LINK}>teamLab Borderless tickets</Link>.
          </p>
          <p className={styles.bodyText}>
            Both together cost from ¥7,000 for an adult. Kamiyacho, for Borderless, is on the Tokyo Metro Hibiya
            Line; for Planets, Toyosu Station on the Yurakucho Line is 10 minutes&apos; walk and Shin-Toyosu on the
            Yurikamome is 3 minutes. Building the rest of the day? See{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" style={BTN_LINK}>things to do in Tokyo</Link>, the{" "}
            <Link href="/guides/attractions/tokyo-1-day-itinerary" style={BTN_LINK}>Tokyo 1-day itinerary</Link> and the{" "}
            <Link href="/guides/attractions/tokyo-2-day-itinerary" style={BTN_LINK}>Tokyo 2-day itinerary</Link>. Tokyo
            Disney tickets are dated too — see the{" "}
            <Link href="/guides/attractions/tokyo-disney-tickets" style={BTN_LINK}>Tokyo Disneyland tickets guide</Link>.
          </p>
        </section>

        <BookingEsimCard />

        <EsimCtaBottom />

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>teamLab Tokyo tickets: common questions</h2>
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
          heading="A day trip out of Tokyo"
          intro="Either museum fills part of a Tokyo day. For a full day out of the city, this tour covers Mt. Fuji. Klook prices change by date, so open the listing for the price on your own date."
          tours={[fujiDayTour]}
        />

        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets Tickets 2026: ¥3,600–¥5,800 Price by Date" },
              { href: "/guides/attractions/teamlab-borderless-tickets", title: "teamLab Borderless Tickets 2026: ¥3,400–¥5,800 & How to Book" },
              { href: "/guides/attractions", title: "Japan Attraction Tickets 2026: What to Book in Advance, When" },
              { href: "/guides/attractions/teamlab-kyoto-tickets", title: "teamLab Kyoto Tickets: Prices, Hours & Booking" },
              { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab Forest Fukuoka Tickets 2026: Price & How Long" },
              { href: "/guides/transport/tokyo-transportation", title: "How to Get Around Tokyo: Subway vs JR vs Pass, Cost per Day" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className={styles.relatedCard}>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{item.title}</p>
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
