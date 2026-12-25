import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import {
  tokyoDisneyOneDayPassport,
  tokyoDisneySeaSameDayCards,
  tokyoDisneyTripPrep,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import HotelStayBlock from "../../../components/HotelStayBlock";
import { hreflangLinks } from "../../../components/Hreflang";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";

/**
 * Tokyo DisneySea tickets, added 6 Dec 2026 (task-jtk-20261206-02).
 *
 * Why a separate page: over 11 Nov – 3 Dec 2026 the DisneySea-only searches (디즈니씨 티켓,
 * 도쿄 디즈니씨 티켓, 디즈니씨 예약, 도쿄 디즈니씨 입장권) all landed on ko tokyo-disney-tickets at
 * 24th–26th. tokyo-disney-tickets stays the page for the ticket types and rules both parks share
 * (validity, date changes, dated vs open tickets); this page is DisneySea alone — its price by
 * date, its eight areas and Fantasy Springs, which dates are cheapest and what is closed, and
 * how the day runs on the app.
 *
 * Every figure is Tokyo Disney Resort's own, read on 6 Dec 2026:
 *  - /en/ticket/index/202612/ – /202703/ ("As of 2:20 p.m., December 6, 2026"): the ticketPopup
 *    JSON per date for tds. 1-Day Passport adult / junior / child: 8,900 / 7,400 / 5,300 (6–8 Jan),
 *    9,900 / 8,200 / 5,600 (Jan–Mar weekdays, 4–5 and 11 Jan), 10,900 / 9,000 / 5,600 (Dec weekdays,
 *    Jan–Mar weekends, 20–26 Mar), 11,900 / 9,800 / 5,900 (Dec Sundays, 24 and 27–31 Dec, 1–3 Jan,
 *    27 Mar – 3 Apr), 12,400 / 10,200 / 5,900 (12, 19, 25, 26 Dec). Dates from 7 Feb 2027 show a
 *    price but are not on sale yet. Hours 9:00–21:00, except 22 Jan, 5 Feb, 19 Feb, 5 Mar
 *    (9:00–18:30) and 28 Jan (9:00–19:00). Disneyland's calendar is the same price per date.
 *  - /en/ticket/index.html: sales daily from 2:00 p.m. for the same date two months later; sales
 *    can stop when the daily limit is reached; sold-out tickets may come back without notice.
 *  - faq-en answer/680ba03d01fdf7431bafb1d5 (validity) and /en/ticket/change/howto.html (no refunds
 *    for personal reasons; date changes free, not into a sold-out date).
 *  - /en/tds/attraction.html: the eight areas, each attraction's area, and "Temporary Closure of
 *    Park Facilities" (Journey to the Center of the Earth 8 Jan – 8 Mar 2027, etc.).
 *  - /en/tdr/guide/app_service/disneypremieraccess.html: DisneySea Premier Access prices per access.
 *  - faq-en answer/6838947bb5f9218ff51a969e (Fantasy Springs, updated 2026/08/31): any guest admitted
 *    to DisneySea can enter Fantasy Springs; anyone can ride by waiting in line; DPA also sold.
 *  - /en/tdr/guide/1day-tds.html: the 25th "Sparkling Jubilee" runs to 31 Mar 2027.
 * The resort publishes no crowd forecast, so "best days" here means the lowest-priced dates and
 * the closures, both of which it does publish. No Klook price appears anywhere.
 */
const ROUTE = "/guides/attractions/tokyo-disneysea-tickets";
const LAST_CHECKED = "2026-12-06";
// F03 (25 Dec 2026): price calendar (as of 11:20 a.m. / 11:35 a.m., 25 Dec 2026) and the closure list re-read.
const PRICE_CHECKED = "2026-12-25";
const CAL_URL = "https://www.tokyodisneyresort.jp/en/ticket/index.html";
const CAL_DEC_URL = "https://www.tokyodisneyresort.jp/en/ticket/index/202612/";
const ATTR_URL = "https://www.tokyodisneyresort.jp/en/tds/attraction.html";
const DPA_URL = "https://www.tokyodisneyresort.jp/en/tdr/guide/app_service/disneypremieraccess.html";
const FS_FAQ_URL = "https://faq-en.tokyodisneyresort.jp/answer/6838947bb5f9218ff51a969e/";
const VALIDITY_URL = "https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/";
const CHANGE_URL = "https://www.tokyodisneyresort.jp/en/ticket/change/howto.html";
const DISNEYSEA_TICKET_URL = tokyoDisneyOneDayPassport.url;

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** Price by date, adult / junior (12–17) / child (4–11). First row is the answer. */
const priceRows: ReactNode[][] = [
  ["Answer: any date, 25 Dec 2026 – 3 Apr 2027", "¥8,900–¥12,400", "¥7,400–¥10,200", "¥5,300–¥5,900", "Varies by date"],
  ["27–31 December 2026", "¥11,900", "¥9,800", "¥5,900", "On sale"],
  ["25 and 26 December (highest)", "¥12,400", "¥10,200", "¥5,900", "On sale"],
  ["1–3 January 2027", "¥11,900", "¥9,800", "¥5,900", "On sale"],
  ["6–8 January (lowest)", "¥8,900", "¥7,400", "¥5,300", "On sale"],
  ["January–March weekdays (and 4, 5, 11 Jan, 11 and 23 Feb)", "¥9,900", "¥8,200", "¥5,600", "On sale to 24 Feb; later dates open daily at 14:00 JST"],
  ["January–March weekends, and 20–26 March", "¥10,900", "¥9,000", "¥5,600", "On sale to 24 Feb; later dates open daily at 14:00 JST"],
  ["27 March – 3 April (spring holidays)", "¥11,900", "¥9,800", "¥5,900", "Not on sale yet"],
];

/** Where to buy. First row is the recommendation. */
const buyRows: ReactNode[][] = [
  [
    "Our pick: official website or app",
    "Daily from 14:00 JST, for the same date two months later",
    "Free online date change within validity; no refund for personal reasons",
    "Same date one year after purchase",
  ],
  [
    "Authorised overseas online travel agency (e.g. Klook)",
    "The dates the seller has released — English checkout, foreign cards",
    "Through the seller, on the seller's terms",
    "Same date one month after the admission date",
  ],
  ["At the DisneySea gate", "Not sold — no ticket, no entry", "—", "—"],
];

/** The eight areas and the headline rides in each, from the official attraction list. */
const areaRows: ReactNode[][] = [
  ["Fantasy Springs (newest area)", "Anna and Elsa's Frozen Journey, Rapunzel's Lantern Festival, Peter Pan's Never Land Adventure, Fairy Tinker Bell's Busy Buggies", "Any guest in the park can enter; ride by waiting in line or with Premier Access"],
  ["Mediterranean Harbor (by the entrance)", "Soaring: Fantastic Flight, Venetian Gondolas, the harbour shows", "Soaring is the park's other first-thing ride"],
  ["American Waterfront", "Toy Story Mania!, Tower of Terror (\"Level 13\" version 13 Jan – 31 Mar 2027)", "Both are on Premier Access"],
  ["Port Discovery", "Nemo & Friends SeaRider, DisneySea Electric Railway", "Electric Railway closed 8 Jan – 10 Feb 2027"],
  ["Lost River Delta", "Indiana Jones Adventure: Temple of the Crystal Skull, Raging Spirits", "Raging Spirits closed 17 Mar – 10 Apr 2027"],
  ["Arabian Coast", "Sindbad's Storybook Voyage, The Magic Lamp Theater", "Sindbad closed 17 Mar – 16 Apr 2027"],
  ["Mermaid Lagoon", "The Whirlpool, Blowfish Balloon Race, Ariel's Playground (indoor)", "The small-children area; Ariel's Playground closed 5 Jan – 15 Feb 2027"],
  ["Mysterious Island (inside the volcano)", "Journey to the Center of the Earth, 20,000 Leagues Under the Sea", "Journey closed 8 Jan – 8 Mar 2027"],
];

/** Disney Premier Access at DisneySea, per person per access. First row is the answer. */
const dpaRows: ReactNode[][] = [
  ["Answer: free Standby Pass / line first; pay only for the one ride you most want", "¥0–¥2,500", "Bought in the app; one at a time per park ticket"],
  ["Anna and Elsa's Frozen Journey", "¥2,500", "Fantasy Springs"],
  ["Soaring: Fantastic Flight", "¥2,500", "Mediterranean Harbor"],
  ["Rapunzel's Lantern Festival / Peter Pan's Never Land Adventure", "¥2,000 each", "Fantasy Springs"],
  ["Toy Story Mania! / Journey to the Center of the Earth", "¥2,000 each", "Journey closed 8 Jan – 8 Mar 2027"],
  ["Tower of Terror / Raging Spirits / Indiana Jones Adventure", "¥1,500 each", "—"],
  ["Shows: Believe! Sea of Dreams, Dance the Globe!, Dreams Take Flight", "¥2,500 each", "A numbered viewing spot"],
];

/** Closures that change a 2026–27 visit. First row is the answer. */
const closureRows: ReactNode[][] = [
  ["Answer: for every big ride, go before 8 Jan or after 8 Mar 2027", "Journey to the Center of the Earth is the only headline ride closed for weeks this winter"],
  ["Ariel's Playground", "5 January – 15 February 2027"],
  ["Journey to the Center of the Earth", "8 January – 8 March 2027"],
  ["DisneySea Electric Railway (both stations)", "8 January – 10 February 2027"],
  ["Raging Spirits", "17 March – 10 April 2027"],
  ["Sindbad's Storybook Voyage", "17 March – 16 April 2027"],
  ["Anna and Elsa's Frozen Journey", "7–30 April 2027"],
  ["Soaring: Fantastic Flight", "10–11 April 2027"],
  ["Shorter hours (9:00–18:30)", "22 January, 5 and 19 February, 5 March 2027 (28 January: to 19:00)"],
];

const faqItems = [
  {
    q: "How much is a Tokyo DisneySea ticket?",
    a: `An adult Tokyo DisneySea 1-Day Passport costs ¥8,900 to ¥12,400 depending on the date on Tokyo Disney Resort's official price calendar (25 December 2026 to 3 April 2027): ¥11,900 to ¥12,400 for 25–31 December 2026, ¥8,900 on 6–8 January 2027 and ¥9,900 on most weekdays from January to March. Juniors (12–17) pay ¥7,400 to ¥10,200, children (4–11) ¥5,300 to ¥5,900, and ages 3 and under are free. Last checked: ${PRICE_CHECKED}.`,
  },
  {
    q: "How do I book Tokyo DisneySea tickets?",
    a: `On the official Tokyo Disney Resort website or app, where each date goes on sale daily at 14:00 Japan time two months ahead, or from an authorised online travel agency such as Klook. No tickets are sold at the gate, and a sold-out date cannot be entered. Official-site tickets are valid until the same date one year after purchase and can be moved to another date online for free; tickets from an overseas online travel agency are valid until one month after the admission date. Last checked: ${LAST_CHECKED}.`,
  },
  {
    q: "Do you need a separate ticket for Fantasy Springs?",
    a: `No. Any guest admitted to Tokyo DisneySea can enter Fantasy Springs, and anyone can ride its attractions by waiting in line, according to Tokyo Disney Resort's FAQ. Disney Premier Access is also sold in the app: ¥2,500 for Anna and Elsa's Frozen Journey and ¥2,000 each for Rapunzel's Lantern Festival and Peter Pan's Never Land Adventure. Last checked: ${LAST_CHECKED}.`,
  },
  {
    q: "What is the cheapest day to visit Tokyo DisneySea?",
    a: `6, 7 and 8 January 2027, at ¥8,900 for an adult — the lowest price on the official calendar from late December 2026 to early April 2027. Most weekdays from 4 January to mid-March are ¥9,900, weekends ¥10,900, and 25 and 26 December the highest at ¥12,400. Journey to the Center of the Earth is closed from 8 January to 8 March 2027. Last checked: ${PRICE_CHECKED}.`,
  },
  {
    q: "Can you do Tokyo Disneyland and DisneySea in one day?",
    a: `Not on one ticket: every 1-Day Passport names one park and one date, and park and ticket type cannot be changed later, so two parks means two tickets — normally on two days. The two parks are priced the same on every date. Last checked: ${LAST_CHECKED}.`,
  },
];

const TITLE = "Tokyo DisneySea Tickets 2026: Price, How to Book & Best Days";
const DESCRIPTION =
  "Tokyo DisneySea tickets: adult 1-Day Passport ¥8,900–¥12,400 by date (official). How to book 2 months ahead, Fantasy Springs, cheapest days, closures.";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? (r === 0 ? { fontWeight: 700 } : undefined) : { fontSize: "0.88rem", fontWeight: r === 0 ? 700 : undefined }}
                  >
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

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600 }}>
      {children}
    </a>
  );
}

const sameDayPrep = tokyoDisneyTripPrep.filter((item) => !tokyoDisneySeaSameDayCards.some((c) => c.url === item.url));

export default function TokyoDisneySeaTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`https://www.japan-travel-kit.com${ROUTE}`} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={`https://www.japan-travel-kit.com${ROUTE}`} />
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
                { "@type": "ListItem", position: 4, name: "Tokyo DisneySea Tickets", item: `https://www.japan-travel-kit.com${ROUTE}` },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "Tokyo DisneySea 1-Day Passport",
              description: DESCRIPTION,
              brand: "Tokyo Disney Resort",
              currency: "JPY",
              lowPrice: 5300,
              highPrice: 12400,
              offerCount: 3,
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
          <span className={styles.breadCurrent}>Tokyo DisneySea Tickets</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Tokyo DisneySea Tickets 2026: <br />Price, How to Book &amp; Best Days
          </h1>
          <p className={styles.heroSubtitle}>
            The DisneySea 1-Day Passport price for every date to early April 2027, where to buy it, Fantasy Springs,
            and which days are cheapest — and what is closed on them.
          </p>
          <div className={styles.heroBadges}>
            {["Official price calendar", "Fantasy Springs rules", "2026–27 ride closures"].map((t) => (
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

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            A <strong>Tokyo DisneySea 1-Day Passport costs an adult ¥8,900 to ¥12,400</strong>, set per date on Tokyo
            Disney Resort&apos;s official calendar: ¥11,900 to ¥12,400 for 25–31 December 2026, ¥8,900 on 6–8 January 2027 and
            ¥9,900 on most weekdays from January to March (juniors ¥7,400–¥10,200, children ¥5,300–¥5,900).{" "}
            <strong>Tickets are sold only online</strong> — on the official website or app from 14:00 Japan time two
            months before the date, or through an authorised seller such as Klook — and none are sold at the gate.
            Fantasy Springs needs no extra ticket: any guest in the park can enter and ride by waiting in line, or pay
            ¥2,000–¥2,500 for Disney Premier Access. Prices re-checked on the resort&apos;s own calendar on {PRICE_CHECKED}; sale times and rules on{" "}
            {LAST_CHECKED}.
          </p>
          <p className={styles.bodyText}>
            This page is DisneySea on its own. The rules both parks share — ticket types, validity, date changes and
            dated versus open tickets — are in our{" "}
            <Link href="/guides/attractions/tokyo-disney-tickets" style={linkStyle}>
              Tokyo Disneyland tickets
            </Link>{" "}
            guide, and where to sleep for an early start is in{" "}
            <Link href="/guides/attractions/tokyo-disney-hotels" style={linkStyle}>
              Tokyo Disney hotels
            </Link>
            .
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
                <p className={styles.verdictStatLabel}>Adult 1-Day Passport</p>
                <p className={styles.verdictStatValue}>¥8,900–¥12,400 by date</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>On sale</p>
                <p className={styles.verdictStatValue}>14:00 JST, 2 months ahead</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Fantasy Springs</p>
                <p className={styles.verdictStatValue}>Included; line or ¥2,000–¥2,500 DPA</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest dates</p>
                <p className={styles.verdictStatValue}>6–8 Jan 2027, ¥8,900</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> pick the date first (the price and the closures both depend on it), buy when it
              opens two months out, and put the app on your phone before the day — Premier Access, the Standby Pass and
              Mobile Order all run in it. If the official site declines a foreign card, Klook is an authorised seller
              with an English checkout.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={DISNEYSEA_TICKET_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Tokyo DisneySea tickets on Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is a Tokyo DisneySea Ticket in 2026–27?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ¥8,900 to ¥12,400 for an adult 1-Day Passport, depending on the date — the resort uses variable pricing,
            and Tokyo Disneyland is priced the same on every date. The evening tickets are cheaper: the After 5 Passport
            (weekdays, from 17:00) is ¥6,000 for an adult on most January–February weekdays, and the After 3 Passport
            (weekends and holidays, from 15:00) ¥8,700 on January–February weekends.
          </p>
          <Table head={["Dates (Tokyo DisneySea)", "Adult (18+)", "Junior (12–17)", "Child (4–11)", "Sale status"]} rows={priceRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>Last checked: {PRICE_CHECKED}</strong> · Source: <Source href={CAL_URL}>tokyodisneyresort.jp/en/ticket/</Source>{" "}
            and the monthly calendars from <Source href={CAL_DEC_URL}>/en/ticket/index/202612/</Source> to 202703, as of
            11:20–11:35 a.m. on 25 December 2026. Ages 3 and under are free. Dates from 25 February 2027 show a price but open
            for sale one day at a time, at 14:00 JST two months before; prices are set by the resort and can change.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DISNEYSEA_TICKET_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Buy from an authorised seller: DisneySea 1-Day Passport on Klook →
            </KlookLink>
          </div>
        </section>

        {/* jtk-20261217-P01 (17 Dec 2026): Japan Wireless eSIM (JTK10) at the end of the first H2 section, below the Klook CTA. */}
        <ArrivalQuickBlock placement="attraction-esim-h2" lead="Tickets on your phone need data at the gate:" />

        {/* Q2 — how to book */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>How to book</span>
          <h2 className={styles.sectionTitle}>How Do You Book Tokyo DisneySea Tickets?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Online only: on the official website or app, where a date goes on sale daily at 14:00 Japan time two months
            ahead, or from an authorised online travel agency such as Klook. The gate sells nothing, and the resort
            states that a sold-out date cannot be entered — though sold-out tickets may come back on sale without notice.
            If you are choosing between the two big agencies, see{" "}
            <Link href="/guides/attractions/klook-vs-kkday-japan" style={linkStyle}>Klook vs KKday</Link> for their fees,
            reward points and refund rules.
          </p>
          <Table head={["Where to buy", "When / how", "Changes and refunds", "Valid until"]} rows={buyRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sources: <Source href={CAL_URL}>sales schedule</Source>,{" "}
            <Source href={VALIDITY_URL}>validity FAQ</Source> and <Source href={CHANGE_URL}>changing park tickets</Source>{" "}
            (tokyodisneyresort.jp). 14:00 in Tokyo is 05:00 in London and 13:00 the day before in Los Angeles. The full
            rules for both parks are in the{" "}
            <Link href="/guides/attractions/tokyo-disney-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              Tokyo Disney tickets guide
            </Link>
            .
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DISNEYSEA_TICKET_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check DisneySea dates on Klook →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="tokyo" areas={["disneyResort", "maihama", "tokyoStation"]} />

        {/* Q3 — areas and Fantasy Springs */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Areas</span>
          <h2 className={styles.sectionTitle}>What Is at Tokyo DisneySea, and Do You Need a Separate Ticket for Fantasy Springs?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Eight themed areas, and Fantasy Springs is one of them — no separate ticket. Tokyo Disney Resort&apos;s FAQ
            says any guest admitted to DisneySea can enter Fantasy Springs and anyone can ride its attractions by waiting
            in line; Disney Premier Access is sold for three of its four rides. The park is in its 25th anniversary
            &ldquo;Sparkling Jubilee&rdquo; until 31 March 2027.
          </p>
          <Table head={["Area", "Headline attractions", "Note for 2026–27"]} rows={areaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sources: <Source href={ATTR_URL}>Tokyo DisneySea attractions</Source>{" "}
            (areas, hours, temporary closures) and <Source href={FS_FAQ_URL}>Fantasy Springs FAQ</Source> (updated 31 August
            2026). Fantasy Springs&apos; three restaurants take orders through Disney Mobile Order only.
          </p>
        </section>

        {/* Same-day hotel, airport bus and eSIM cards; F03 (25 Dec 2026): moved from the opening. */}
        <KlookSameDayCards
          heading="Book the DisneySea Day Around the Ticket: Hotel, Airport Bus, eSIM"
          cards={tokyoDisneySeaSameDayCards}
          footnote={
            <>
              Disney Hotels, Official Hotels and which ones give early entry to DisneySea are compared in{" "}
              <Link href="/guides/attractions/tokyo-disney-hotels">Tokyo Disney hotels</Link>.
            </>
          }
        />

        {/* Q4 — best days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Best days</span>
          <h2 className={styles.sectionTitle}>What Are the Best Days to Visit Tokyo DisneySea in 2026–27?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            On price, 6–8 January 2027 (¥8,900) and then the ¥9,900 weekdays from January to mid-March; the resort
            publishes no crowd forecast, but its calendar charges the most on 25–26 December (¥12,400)
            and the New Year and spring holidays (¥11,900). Check the closures before you settle on a winter date: Journey
            to the Center of the Earth is shut from 8 January to 8 March 2027.
          </p>
          <Table head={["Closure or change", "Dates"]} rows={closureRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>Last checked: {PRICE_CHECKED}</strong> · Source: <Source href={ATTR_URL}>Tokyo DisneySea attractions —
            Temporary Closure of Park Facilities</Source>, and the hours per date on the{" "}
            <Source href={CAL_DEC_URL}>official ticket calendar</Source>. Normal hours are 9:00–21:00. Closures are set by
            the resort and can be added or moved.
          </p>
        </section>

        <KlookTripPrep
          label="Book for the same trip"
          heading="What Else to Book Before a DisneySea Day"
          intro="The cheaper hotel area one stop out, and the bus from Narita if that is where you land. Open a listing for the price on your dates."
          items={sameDayPrep}
        />

        {/* Q5 — the day itself */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>On the day</span>
          <h2 className={styles.sectionTitle}>How Much Is Disney Premier Access at DisneySea, and Is It Worth It?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ¥1,500 to ¥2,500 per person per ride, on top of the park ticket: ¥2,500 for Anna and Elsa&apos;s Frozen
            Journey and Soaring: Fantastic Flight, ¥2,000 for Rapunzel, Peter Pan, Toy Story Mania! and Journey to the
            Center of the Earth. It is bought in the Tokyo Disney Resort App, one at a time per park ticket (the next one
            60 minutes later or after your time slot, whichever comes first), is limited in number, and cannot be
            cancelled or changed once paid.
          </p>
          <Table head={["Disney Premier Access", "Price per access", "Area / note"]} rows={dpaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Source: <Source href={DPA_URL}>Disney Premier Access</Source>{" "}
            (tokyodisneyresort.jp). Children 3 and under ride free with an adult who has bought it. Guests without the app
            or a card can buy it at Guest Relations and other locations in the park.
          </p>
        </section>

        <BookingEsimCard lead="Premier Access, the Standby Pass and Mobile Order all run in the Tokyo Disney Resort App inside the park — the DisneySea day needs mobile data from the gate." />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Fitting DisneySea into a longer trip? It takes one full day of the{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>Tokyo 3-day itinerary</Link>, and
            families can weigh it against Disneyland in{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" style={linkStyle}>Tokyo with kids</Link>.
          </p>
        </section>

        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Tokyo DisneySea Tickets FAQ</h2>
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

        {/* F03 (25 Dec 2026): moved from the opening. */}
        <EsimCtaTop />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              ["/guides/attractions/tokyo-disney-tickets", "Tokyo Disneyland Tickets 2026-27: Price by Date & How to Buy"],
              ["/guides/attractions/tokyo-disney-hotels", "Tokyo Disney Hotels 2026: 16 Disney, Official & Partner"],
              ["/guides/attractions/tokyo-3-day-itinerary", "Tokyo 3-Day Itinerary"],
              ["/guides/attractions/tokyo-itinerary-with-kids", "Tokyo Itinerary with Kids"],
              ["/guides/attractions/japan-attraction-ticket-prices", "Japan Attraction Ticket Prices"],
              ["/guides/attractions/klook-vs-kkday-japan", "Klook vs KKday Japan 2026: Which Is Cheaper?"],
            ].map(([href, title]) => (
              <Link key={href} href={href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12h20" />
                    <path d="M5 12V7a7 7 0 0 1 14 0v5" />
                    <path d="M4 16c2 1.5 4-1.5 8 0s6-1.5 8 0" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Pick the date, then book the night</h2>
            <p className={styles.ctaBannerDesc}>
              Your DisneySea date opens two months ahead at 14:00 Japan time. A Maihama room turns the 9:00 opening into
              a short walk.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={DISNEYSEA_TICKET_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                DisneySea tickets →
              </KlookLink>
              <KlookLink href={tokyoDisneySeaSameDayCards[0].url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Maihama hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
