import Head from "next/head";
import Link from "next/link";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookLink from "../../../components/KlookLink";
import { GygCompareButton } from "../../../components/GygCompare";
import styles from "../../../styles/BestEsimJapan.module.css";
import {
  churaumiAquariumTicket,
  churaumiKouriNorthernDayTour,
  churaumiSameDayPrep,
  klookEsim,
  nahaAirportCarRental,
  nahaAirportLimousineBus,
  okinawaChuraumiStayAreas,
  okinawaManzamoKouriChuraumiTour,
} from "../../../lib/klook-links";
import { gygChuraumiAquarium } from "../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import { checkedLabel } from "../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Okinawa Churaumi Aquarium tickets. Added 3 Nov 2026 (task jtk-20261103-01), the first
 * Okinawa page on this site; rank rewrite 22 Nov 2026 (task jtk-20261122-R08) after the
 * search result showed the slug in place of the old price-and-hours title.
 *
 * Re-read on 22 November 2026:
 *   churaumi.okinawa/en/guide/info/   Adult ¥2,180, high-school ¥1,440, elementary and
 *                                     junior-high ¥710, under 6 free; groups of 20+ ¥1,730 /
 *                                     ¥1,140 / ¥560, day of admission only; annual passport
 *                                     ¥4,360 / ¥2,880 / ¥1,420. The after-16:00 ticket
 *                                     (¥1,510 / ¥1,000 / ¥490) is marked as no longer sold,
 *                                     ended Friday 31 March 2023.
 *   churaumi.okinawa/en/guide/hour/   Off season 8:30–18:30, last entry 17:30; peak ① 8:30–20:00
 *                                     on 25 Apr – 6 May and 18 – 31 Jul 2026; peak ② 8:30–21:00
 *                                     in August 2026; year-end 8:30–18:30; no scheduled closing
 *                                     days until 31 Mar 2027 (typhoon closures possible).
 *   okinawa-hokubu.org (Japan Entertainment, the JUNGLIA operator) — the Churaumi Aquarium
 *                                     set with JUNGLIA's "Furatto Ticket": adult ¥5,150, high
 *                                     school ¥4,410, junior high ¥3,680, elementary ¥2,690,
 *                                     preschool ¥1,980; free park tram, priority-lane entry.
 *   prtimes.jp release 000000034.000148025 (Japan Entertainment, 30 Mar 2026) — the launch
 *                                     version with a JUNGLIA afternoon ticket: ¥6,800 / ¥6,060 /
 *                                     ¥5,330 / ¥4,010 / ¥3,300, sold on asoview, use within one
 *                                     month of purchase, the two can be on different days.
 *   junglia.jp/ticket/furatto-ticket  One standby attraction plus shows, about 3 hours; the
 *                                     stand-alone price is labelled as the Japan-resident price.
 *   yanbaru-expressbus.com timetable PDF 260109-time-d — Naha Airport to 記念公園前 / Royal View
 *                                     Hotel Churaumi (aquarium) ¥2,000; e.g. 10:10 → 12:27.
 *
 * Read on 3 November 2026 and not changed since: the access page (about two hours by car,
 * about three by express bus; Okinawa Airport Shuttle, Yanbaru Express, routes 111 and 117),
 * the feeding schedule, the Okichan Theater times, Emerald Beach and the backyard tour.
 *
 * Second rank pass 30 Nov 2026 (task jtk-20261130-R07). Re-read that day, unchanged:
 *   churaumi.okinawa/en/guide/info/   the prices above; after-16:00 ticket still marked as not
 *                                     sold; "WEB Ticket" banner links to asoview channel
 *                                     xHR9Ik1Kco (ja page: IjvonBes9q). The asoview pages are an
 *                                     app shell, so the web-ticket price is not quoted.
 *   churaumi.okinawa/en/guide/passport/ annual passport ¥4,360 / ¥2,880 / ¥1,420, one year from
 *                                     purchase, named holder, made at the counter in the
 *                                     entrance lobby (form, pay at the ticket centre, photo).
 *   churaumi.okinawa/en/guide/hour/   same hours and peak dates as 22 Nov.
 *   churaumi.okinawa/en/guide/access/ about 2 h by car, about 3 h by express bus; bus stop to
 *                                     aquarium about a 10-minute walk.
 *   yanbaru-expressbus.com time-d.pdf (the PDF linked from /timetable/) — Naha Airport 10:10 →
 *                                     Royal View Hotel Churaumi (Aquarium) 12:27, fare 2000.
 *   Klook 1421 returns 403 to fetch; the search index shows the listing's terms (QR at the
 *   gate, activate within 30 days). Klook's Naha Airport car-rental POI page exists (index).
 *
 * Third rank pass 8 Dec 2026 (task jtk-20261208-R04). Re-read that day:
 *   churaumi.okinawa/en/guide/info/ and /guide/info/ (ja)  prices unchanged; after-16:00 ticket
 *                                     still marked as not sold; the English page's "Special Evening
 *                                     Discount Ticket – Online Only from August 1 to 31" banner is
 *                                     commented out. The ja page adds a web-only set with the
 *                                     Okinawa International Orchid Show 2027 (use 23–31 Jan 2027).
 *   asoview ticket0000019316 (rendered with Playwright) — the official web ticket: ¥2,180 / ¥1,440 /
 *                                     ¥710, under 6 free; use within one month of purchase; no
 *                                     cancellation for the buyer's reasons; QR scanned at the gate;
 *                                     ticket holders may still queue when entry is restricted; card,
 *                                     Paidy or PayPay.
 *   asoview j8US6YeiFy/ticket0000059098 — orchid-show set ¥2,280 / ¥1,690 / ¥560 (listed as 22%,
 *                                     23%, 21% off ¥2,940 / ¥2,200 / ¥710); valid 23–31 Jan 2027;
 *                                     sold 1 Dec 2026 – 31 Jan 2027.
 *   web.archive.org id_ copy of churaumi.okinawa/en/topics/1751095639/ (10 Jul 2025, now 404) — the
 *                                     August 2025 online-only evening ticket: entry 17:00–20:00,
 *                                     ¥1,730 / ¥1,140 / ¥560, sold until the day before.
 *   churaumi.okinawa/faq/1694326222/  tickets at the aquarium desk or on asoview; group and annual
 *                                     passport at the desk only.
 *   hour/ page unchanged; yanbaru-expressbus time-d.pdf last modified 23 Jul 2026 (unchanged).
 *   Klook 134350 and the Naha Airport car-rental POI page confirmed in the search index.
 *
 * Nothing here is first-hand. No Klook price appears. The Klook JUNGLIA listing that bundles
 * the aquarium (141671) surfaced only without a locale, so it is not linked.
 */
const CHECKED = checkedLabel("2026-12-08");
const CHECKED_ISO = "2026-12-08";
const PROGRAMMES = checkedLabel("2026-11-03");
const ROUTE = "/guides/attractions/okinawa-churaumi-aquarium-tickets";
const SLUG = "okinawa-churaumi-aquarium-tickets";

const priceRows = [
  { ticket: "In short: the price most visitors pay", standard: "¥2,180 adult", after16: "No 4pm rate", group: "20+ only", annual: "2 visits' price" },
  { ticket: "Adult", standard: "¥2,180", after16: "Not sold", group: "¥1,730", annual: "¥4,360" },
  { ticket: "High-school student", standard: "¥1,440", after16: "Not sold", group: "¥1,140", annual: "¥2,880" },
  { ticket: "Elementary & junior-high student", standard: "¥710", after16: "Not sold", group: "¥560", annual: "¥1,420" },
  { ticket: "Preschool (under 6)", standard: "Free", after16: "Free", group: "Free", annual: "—" },
];

const ticketTypeRows = [
  {
    type: "Answer: door or web ticket — same price",
    price: "¥2,180 adult · ¥1,440 high school · ¥710 child · under 6 free",
    where: "Buy at the door on the day, or the web ticket if you want the QR on your phone",
    note: "No time slot either way; same-day re-entry with the ticket",
  },
  {
    type: "Ticket desk (on the day)",
    price: "¥2,180 adult · ¥1,440 high school · ¥710 child",
    where: "Aquarium ticket desk, by card or cash",
    note: "ID may be asked for student prices; the only place to buy group and annual-passport tickets",
  },
  {
    type: "Official web ticket (asoview)",
    price: "¥2,180 adult · ¥1,440 high school · ¥710 child — no online discount",
    where: "asoview, linked from the aquarium's fee page; card, Paidy or PayPay",
    note: "Use within 1 month of purchase; no refunds or changes; QR scanned at the gate; you may still queue when entry is restricted",
  },
  {
    type: "After-16:00 (4pm) ticket",
    price: "Not sold (was ¥1,510 adult)",
    where: "—",
    note: "Ended 31 March 2023, per the fee page",
  },
  {
    type: "Annual passport",
    price: "¥4,360 adult · ¥2,880 high school · ¥1,420 child",
    where: "Annual-passport counter in the entrance lobby only",
    note: "Price of two visits; named holder, photo taken on the spot, valid one year",
  },
  {
    type: "Orchid Show set (web only, 23–31 Jan 2027)",
    price: "¥2,280 adult · ¥1,690 high school · ¥560 child",
    where: "asoview only, on sale 1 Dec 2026 – 31 Jan 2027",
    note: "Aquarium + Okinawa International Orchid Show at the Tropical Dream Center; ¥660 less than the two adult tickets bought separately",
  },
  {
    type: "Klook e-ticket",
    price: "Shown in your currency on Klook",
    where: "Klook",
    note: "Mobile QR scanned at the gate; Klook's listing says activate within 30 days",
  },
];

const hoursRows = [
  { season: "In short: December to March, including New Year", hours: "8:30–18:30", last: "17:30" },
  { season: "Off season (most of the year)", hours: "8:30–18:30", last: "17:30" },
  { season: "Peak ① — 25 Apr – 6 May and 18 – 31 Jul 2026", hours: "8:30–20:00", last: "19:00" },
  { season: "Peak ② — 1 – 31 Aug 2026", hours: "8:30–21:00", last: "20:00" },
  { season: "Year-end and New Year", hours: "8:30–18:30", last: "17:30" },
  { season: "Closed", hours: "No scheduled closing days until 31 Mar 2027", last: "Typhoon closures possible" },
];

const accessRows = [
  {
    how: "In short: car if anyone drives, Yanbaru Express Bus if not",
    time: "About 2 h by car; 2 h 17 min on the 10:10 bus",
    fare: "Bus ¥2,000 adult; parking free",
    note: "No train or monorail reaches the aquarium.",
  },
  {
    how: "Rental car from Naha Airport (fastest)",
    time: "About 2 hours, via the Okinawa Expressway",
    fare: "Rental + fuel + expressway toll; parking free",
    note: "Ocean Expo Park's nine car parks are free. The only option that adds Kouri Island and Bise the same afternoon at your own pace.",
  },
  {
    how: "Yanbaru Express Bus (cheapest without driving)",
    time: "About 2 h 20 min — e.g. 10:10 Naha Airport → 12:27 at the aquarium stop",
    fare: "¥2,000 adult, Naha Airport to the aquarium",
    note: "No reservation; board at the stop. Stops: Kinen Koen-mae (Central Gate) and Royal View Hotel Churaumi (Aquarium). Expressway traffic can delay it.",
  },
  {
    how: "Okinawa Airport Shuttle, routes 111 / 117",
    time: "About 3 hours (the aquarium's figure for the express bus)",
    fare: "Check the operator's fare page",
    note: "Named on the aquarium's access page as the other bus options from Naha Airport.",
  },
  {
    how: "Day tour from Naha or Chatan",
    time: "A full day (Klook's northern tour runs about 10 hours)",
    fare: "Tour price on Klook; check whether the ticket is included",
    note: "Coach there and back with Kouri Island, Cape Manzamo and American Village; about 3 to 3.5 hours at the aquarium.",
  },
];

const comboRows = [
  {
    version: "Churaumi + JUNGLIA “Furatto Ticket” set (on sale now)",
    adult: "¥5,150",
    teen: "High school ¥4,410 · junior high ¥3,680",
    child: "Elementary ¥2,690 · preschool ¥1,980",
    what: "Aquarium admission + JUNGLIA Furatto Ticket (one standby attraction plus shows, about 3 hours); free park tram, priority-lane entry",
  },
  {
    version: "Launch version with a JUNGLIA afternoon ticket (30 Mar 2026)",
    adult: "¥6,800",
    teen: "High school ¥6,060 · 12+ to junior high ¥5,330",
    child: "Grade 1 to age 11 ¥4,010 · age 4 to preschool ¥3,300",
    what: "Aquarium admission + JUNGLIA afternoon ticket (entry from 13:00 or 14:00 by closing time); use within one month, different days allowed",
  },
];

const compareRows = [
  { factor: "In short", tour: "Pick the tour if nobody drives", self: "Pick the car for families or a night in Motobu" },
  { factor: "Who drives", tour: "Nobody in your group", self: "One of you, on the left, for about 2 hours each way" },
  { factor: "Time at the aquarium", tour: "Fixed — about 3 to 3.5 hours", self: "As long as you like, from 8:30" },
  { factor: "Kouri Island & Bise", tour: "Kouri Island and Cape Manzamo on the route", self: "Both, in the order you choose" },
  { factor: "Aquarium ticket", tour: "Check the option — some include it, some do not", self: "Buy separately (¥2,180 adult)" },
  { factor: "Paperwork", tour: "None", self: "Your licence plus an International Driving Permit, passport and a credit card" },];

const faqItems = [
  {
    q: "How much is Churaumi Aquarium in 2026?",
    a: `Churaumi Aquarium is ¥2,180 for an adult, ¥1,440 for a high-school student, ¥710 for elementary and junior-high students, and free under 6 — the aquarium's own prices, tax included, read on ${CHECKED}. Groups of 20 or more pay ¥1,730 / ¥1,140 / ¥560 on the day only, and an annual passport is ¥4,360 for an adult, the price of two visits.`,
  },
  {
    q: "Is it cheaper to buy Churaumi tickets online?",
    a: `No. The official web ticket on asoview is the same ¥2,180 adult, ¥1,440 high-school and ¥710 child price as the ticket desk, must be used within one month of purchase and cannot be refunded. The one online saving is the web-only Orchid Show set (¥2,280 adult, valid 23–31 January 2027), which adds the orchid show for ¥660 less than two separate adult tickets. Read ${CHECKED}.`,
  },
  {
    q: "What time is the 4pm discount at Churaumi Aquarium?",
    a: `There is no 4pm discount now. The after-16:00 ticket (¥1,510 adult, from 16:00 to last entry) stopped being sold after 31 March 2023, so ¥2,180 applies whatever time you arrive. The last evening offer was an online-only ticket for August 2025 (entry 17:00–20:00, ¥1,730 adult), and none is on the fee page for 2026–27. Read ${CHECKED}.`,
  },
  {
    q: "How do you get to Churaumi from Naha?",
    a: `By rental car in about 2 hours from Naha Airport, or on the Yanbaru Express Bus: the 10:10 from Naha Airport reaches the aquarium stop at 12:27 for ¥2,000 on its current timetable. A northern day tour from Naha runs about 10 hours and adds Kouri Island. Read ${CHECKED}.`,
  },
  {
    q: "What are Churaumi Aquarium's opening hours?",
    a: `Churaumi Aquarium is open 8:30–18:30 (last entry 17:30) for most of the year, 8:30–20:00 on 25 April – 6 May and 18 – 31 July 2026, and 8:30–21:00 in August 2026. There are no scheduled closing days until 31 March 2027, apart from typhoon closures. Read ${CHECKED}.`,
  },
];

const TITLE = "Churaumi Aquarium Tickets 2026: Price, 4pm Rate & Web Ticket";
const H1 = "Churaumi Aquarium Tickets 2026: Price, 4pm Discount & Web Ticket";
const DESCRIPTION =
  "Churaumi Aquarium tickets 2026: ¥2,180 adult, ¥1,440 high school, ¥710 child. The 4pm discount ended in 2023 and the web ticket costs the same. Hours, bus.";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const thStyle = { fontSize: "0.82rem" } as const;
const tdSmall = { fontSize: "0.88rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const linkStyle = { color: "var(--text)", textDecoration: "underline" } as const;

export default function OkinawaChuraumiAquariumTicketsPage({ updated }: { updated: PageUpdated }) {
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
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, updated }),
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
                { "@type": "ListItem", position: 4, name: "Churaumi Aquarium Tickets", item: `https://www.japan-travel-kit.com${ROUTE}` },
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
          <span className={styles.breadCurrent}>Churaumi Aquarium Tickets</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            {H1}
          </h1>
          <p className={styles.heroSubtitle}>
            Okinawa&apos;s whale shark aquarium, two hours north of Naha: the official ticket prices, what happened to
            the after-4pm ticket, the web ticket and annual passport, and the bus and car times from Naha.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official prices, checked", "Car vs bus vs tour", "Web ticket vs door"].map((t) => (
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

        {/* Lead */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>Okinawa Churaumi Aquarium tickets</strong> cost <strong>¥2,180</strong> for an adult,{" "}
            <strong>¥1,440</strong> for a high-school student, <strong>¥710</strong> for elementary and junior-high
            students and nothing for under-6s in 2026. The after-4pm ticket (<strong>¥1,510</strong> adult) stopped
            being sold on 31 March 2023, so the full price applies at any time of day. The official web ticket on
            asoview costs the same <strong>¥2,180</strong> as the ticket desk and must be used within one month of
            purchase.
          </p>
          <p className={styles.bodyText}>
            Churaumi Aquarium is open <strong>8:30–18:30</strong> (last entry 17:30) for most of the year, including
            New Year, and later over Golden Week, late July and August. It is <strong>about 2 hours by car</strong> from
            Naha Airport, or 2 hours 17 minutes on the Yanbaru Express Bus (10:10 → 12:27) for <strong>¥2,000</strong>.
            Prices, hours and the bus fare are the operators&apos; own, read on {CHECKED}.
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
                <p className={styles.verdictStatLabel}>Adult / child</p>
                <p className={styles.verdictStatValue}>¥2,180 / ¥710</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Hours</p>
                <p className={styles.verdictStatValue}>8:30–18:30, last entry 17:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>From Naha Airport</p>
                <p className={styles.verdictStatValue}>~2 h by car · ¥2,000 bus</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Web ticket vs door</p>
                <p className={styles.verdictStatValue}>Same ¥2,180 · no 4pm rate</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> the ticket costs the same at the door and online, so the decision is how you get
              there. Drive if you are a family or staying in Motobu; book a northern day tour from Naha if nobody wants
              to drive.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={churaumiKouriNorthernDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check the northern day tour →
              </KlookLink>
              <KlookLink href={nahaAirportCarRental.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                Naha Airport car rental →
              </KlookLink>
              <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                Japan eSIM for maps on the drive →
              </KlookLink>
              <KlookLink href={churaumiAquariumTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                Aquarium ticket on Klook →
              </KlookLink>
              <GygCompareButton slug={SLUG} listing={gygChuraumiAquarium} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is Churaumi Aquarium in 2026?</h2>
          <p className={styles.bodyText}>
            ¥2,180 for an adult, ¥1,440 for a high-school student and ¥710 for an elementary or junior-high child;
            under-6s are free. There is no after-16:00 rate any more, group rates need 20 or more people paying together
            on the day, and the annual passport costs the same as two visits.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Standard", "After 16:00", "Group (20+, day only)", "Annual passport"].map((h) => (
                      <th key={h} style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.standard}</td>
                      <td style={tdSmall}>{row.after16}</td>
                      <td className={styles.tdPrice}>{row.group}</td>
                      <td className={styles.tdPrice}>{row.annual}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} —{" "}
            <a href="https://churaumi.okinawa/en/guide/info/" target="_blank" rel="noopener" style={linkStyle}>churaumi.okinawa/en/guide/info/</a>.
            Tax included. The fee page states the after-16:00 ticket (¥1,510 adult) was sold until 31 March 2023 and
            is no longer available, so guides that still quote it are out of date.
          </p>
        </section>

        {/* After 4pm */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>After 4pm</span>
          <h2 className={styles.sectionTitle}>What Time Is the 4pm Discount at Churaumi Aquarium?</h2>
          <p className={styles.bodyText}>
            There is no 4pm discount now: the after-16:00 ticket (¥1,510 adult, ¥1,000 high school, ¥490 child, valid
            from 16:00 to last entry) was sold until 31 March 2023, and the fee page marks it as not for sale, so
            ¥2,180 applies whatever time you arrive.
          </p>
          <p className={styles.bodyText}>
            The last evening offer was a one-month, online-only &ldquo;Evening Discount Ticket&rdquo; for August 2025 —
            entry 17:00–20:00 for ¥1,730 adult, ¥1,140 high school and ¥560 child, bought by the day before. The fee
            page lists no evening ticket for 2026–27. A late start still works in practice: last entry is 17:30 for most
            of the year and 19:00–20:00 in the summer peak, and the whale shark feeding is at 15:00 and 17:00.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} —{" "}
            <a href="https://churaumi.okinawa/en/guide/info/" target="_blank" rel="noopener" style={linkStyle}>churaumi.okinawa/en/guide/info/</a>{" "}
            (after-16:00 ticket) and the aquarium&apos;s 10 July 2025 notice of the August 2025 evening ticket, now
            removed from its site and read in the Wayback Machine copy.
          </p>
        </section>

        {/* Ticket types and where to buy */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Where to buy</span>
          <h2 className={styles.sectionTitle}>Is It Cheaper to Buy Churaumi Tickets Online?</h2>
          <p className={styles.bodyText}>
            No — the official web ticket is ¥2,180 for an adult, the same as the ticket desk, and it cannot be refunded
            once bought. Buy online for the QR code on your phone or to pay in your own currency; the one online saving
            is the web-only Orchid Show set for 23–31 January 2027.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Price", "Where to buy", "What to know"].map((h) => (
                      <th key={h} style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketTypeRows.map((row) => (
                    <tr key={row.type}>
                      <td className={styles.tdProvider}>{row.type}</td>
                      <td style={tdSmall}>{row.price}</td>
                      <td style={tdSmall}>{row.where}</td>
                      <td style={tdSmall}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} —{" "}
            <a href="https://churaumi.okinawa/en/guide/info/" target="_blank" rel="noopener" style={linkStyle}>churaumi.okinawa/en/guide/info/</a>{" "}
            (prices, after-16:00 ticket, web-ticket link, same-day re-entry),{" "}
            <a href="https://churaumi.okinawa/guide/info/" target="_blank" rel="noopener" style={linkStyle}>churaumi.okinawa/guide/info/</a>{" "}
            (Japanese page: the Orchid Show set),{" "}
            <a href="https://churaumi.okinawa/en/guide/passport/" target="_blank" rel="noopener" style={linkStyle}>churaumi.okinawa/en/guide/passport/</a>{" "}
            (annual passport) and the aquarium&apos;s asoview ticket pages (web-ticket price, one-month validity, no
            refunds; Orchid Show set). The Klook price is set on Klook at checkout. What does need booking ahead is the
            paid Kuroshio Sea backyard tour, by advance reservation only from 1 November 2026, opening 30 days ahead at
            10:00.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={churaumiKouriNorthernDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Churaumi &amp; Kouri Island tour from Naha →
            </KlookLink>
            <KlookLink href={nahaAirportCarRental.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Naha Airport car rental →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Japan eSIM →
            </KlookLink>
            <KlookLink href={churaumiAquariumTicket.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Churaumi Aquarium ticket on Klook →
            </KlookLink>
            <GygCompareButton slug={SLUG} listing={gygChuraumiAquarium} />
          </div>
        </section>

        <KlookTripPrep
          label="Book for the same day"
          heading="What to Book Alongside Your Churaumi Ticket"
          intro="The ticket is one line of the day. Getting two hours north of Naha — and back — is the rest, and these are the bookings that settle it."
          items={churaumiSameDayPrep}
        />

        {/* Hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Hours</span>
          <h2 className={styles.sectionTitle}>What Are Churaumi Aquarium&apos;s Opening Hours?</h2>
          <p className={styles.bodyText}>
            8:30 to 18:30 for most of the year, with last entry an hour before closing. The aquarium stays open
            later over Golden Week, the second half of July and all of August.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Season", "Hours", "Last entry"].map((h) => (
                      <th key={h} style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.season}>
                      <td className={styles.tdProvider}>{row.season}</td>
                      <td style={tdSmall}>{row.hours}</td>
                      <td style={tdSmall}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} —{" "}
            <a href="https://churaumi.okinawa/en/guide/hour/" target="_blank" rel="noopener" style={linkStyle}>churaumi.okinawa/en/guide/hour/</a>.
            The 2027 peak-season dates had not been published.
          </p>
        </section>

        {/* Getting there */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do You Get to Churaumi from Naha?</h2>
          <p className={styles.bodyText}>
            Fastest by rental car, about 2 hours from Naha Airport; cheapest without driving on the Yanbaru Express
            Bus, ¥2,000 and about 2 hours 20 minutes. No train goes there — the Okinawa Monorail stays in the Naha
            area.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["How", "Time from Naha Airport", "Fare", "What to know"].map((h) => (
                      <th key={h} style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.how}>
                      <td className={styles.tdProvider}>{row.how}</td>
                      <td style={tdSmall}>{row.time}</td>
                      <td style={tdSmall}>{row.fare}</td>
                      <td style={tdSmall}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} —{" "}
            <a href="https://yanbaru-expressbus.com/" target="_blank" rel="noopener" style={linkStyle}>yanbaru-expressbus.com</a>{" "}
            (timetable dated 9 January 2026: fare and times) and{" "}
            <a href="https://churaumi.okinawa/en/guide/access/" target="_blank" rel="noopener" style={linkStyle}>churaumi.okinawa/en/guide/access/</a>{" "}
            (car and express-bus times, route names). Free parking is Ocean Expo Park&apos;s FAQ. Tour
            length and aquarium time are Klook&apos;s listing. The child bus fare is not shown here.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={nahaAirportCarRental.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Naha Airport car rental on Klook →
            </KlookLink>
            <KlookLink href={churaumiKouriNorthernDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Northern day tour from Naha →
            </KlookLink>
            <KlookLink href={nahaAirportLimousineBus.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Naha Airport transfer →
            </KlookLink>
          </div>
        </section>

        {/* JUNGLIA combo */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Combo ticket</span>
          <h2 className={styles.sectionTitle}>Is There a Churaumi and JUNGLIA Combo Ticket?</h2>
          <p className={styles.bodyText}>
            Yes — JUNGLIA&apos;s operator, Japan Entertainment, sells a set with the aquarium, from ¥5,150 for an adult
            with JUNGLIA&apos;s short &ldquo;Furatto Ticket&rdquo;. The two are about 30 minutes apart by car, so the
            usual plan is the aquarium at opening and JUNGLIA in the afternoon.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Set", "Adult", "Teen", "Child", "What's included"].map((h) => (
                      <th key={h} style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comboRows.map((row) => (
                    <tr key={row.version}>
                      <td className={styles.tdProvider}>{row.version}</td>
                      <td className={styles.tdPrice}>{row.adult}</td>
                      <td style={tdSmall}>{row.teen}</td>
                      <td style={tdSmall}>{row.child}</td>
                      <td style={tdSmall}>{row.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: 2026-11-22 —{" "}
            <a href="https://okinawa-hokubu.org/" target="_blank" rel="noopener" style={linkStyle}>okinawa-hokubu.org</a>{" "}
            (Japan Entertainment&apos;s northern Okinawa portal, current set) and its{" "}
            <a href="https://prtimes.jp/main/html/rd/p/000000034.000148025.html" target="_blank" rel="noopener" style={linkStyle}>30 March 2026 release</a>{" "}
            (launch version, sold on asoview). Tax included. JUNGLIA lists the stand-alone Furatto Ticket as a
            Japan-resident price, so check at checkout that the set is open to you before paying.
          </p>
          <p className={styles.bodyText}>
            Not set on JUNGLIA? A northern day tour from Naha covers the aquarium with Kouri Island and Cape Manzamo
            instead, and nobody has to drive.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={churaumiKouriNorthernDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Northern day tour from Naha →
            </KlookLink>
            <KlookLink href={nahaAirportCarRental.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Rent a car to do both →
            </KlookLink>
          </div>
        </section>

        {/* Tour vs car */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Tour or car</span>
          <h2 className={styles.sectionTitle}>Can You Do Churaumi as a Day Trip from Naha?</h2>
          <p className={styles.bodyText}>
            Yes — Churaumi Aquarium is about 2 hours each way by car, the 10:10 Yanbaru Express Bus from Naha Airport
            arrives at 12:27, and a northern day tour from Naha runs about 10 hours with Kouri Island added. Take the
            tour if nobody in your group drives; take a car if you are a family, want longer than three hours inside,
            or are staying a night on the Motobu Peninsula.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Day tour from Naha", "Rental car"].map((h) => (
                      <th key={h || "blank"} style={thStyle}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.factor}>
                      <td className={styles.tdProvider}>{row.factor}</td>
                      <td style={tdSmall}>{row.tour}</td>
                      <td style={tdSmall}>{row.self}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Klook&apos;s car-rental page states that non-residents need a passport, their own licence, an International
            Driving Permit and a credit card. Tour inclusions differ by option and date — check whether the aquarium
            ticket and an English-speaking guide are included before you book. More routes are compared in the{" "}
            <Link href="/guides/attractions/okinawa-day-tours" style={linkStyle}>Okinawa day tours</Link> guide.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={okinawaManzamoKouriChuraumiTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Churaumi &amp; Kouri Island tour from Naha →
            </KlookLink>
            <KlookLink href={nahaAirportCarRental.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Naha Airport car rental →
            </KlookLink>
          </div>
        </section>

        {/* Duration and feeding */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>On the day</span>
          <h2 className={styles.sectionTitle}>How Long Do You Need at Churaumi Aquarium?</h2>
          <p className={styles.bodyText}>
            Two to three and a half hours inside; day tours allot about 3 to 3.5. Arrive at 8:30 and you are ahead of
            the coaches that leave Naha after breakfast. For a full trip plan, the{" "}
            <Link href="/guides/attractions/okinawa-3-day-itinerary" style={linkStyle}>Okinawa 3-day itinerary</Link> puts
            the aquarium and Kouri Island on Day 2, by car or tour.
          </p>
          <h2 className={styles.sectionTitle} style={{ marginTop: "1.5rem" }}>What Time Is the Whale Shark Feeding?</h2>
          <p className={styles.bodyText}>
            The aquarium&apos;s schedule lists feeding in the Kuroshio Sea — the main tank, home to the whale sharks —
            at <strong>15:00 and 17:00</strong>, and the manta rays at <strong>9:30</strong>. Programmes can change
            or be cancelled without notice depending on the animals&apos; condition (read {PROGRAMMES}). If you are on a
            day tour, check that its aquarium window covers 15:00.
          </p>
        </section>

        {/* Nearby */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Nearby</span>
          <h2 className={styles.sectionTitle}>What Else Is There Around Churaumi Aquarium?</h2>
          <ul className={styles.pickList}>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Okichan Theater dolphin show</strong> — in Ocean Expo Park outside the aquarium, at 10:30,
                11:30, 13:00, 15:00 and 17:00 on the park&apos;s programme page, about 20 minutes. Dolphin shows are
                suspended 4–9 January 2027.
              </span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Emerald Beach</strong> — the park&apos;s own beach. Swimming is free from 1 April to 31 October
                (8:30–17:00 in 2026) at the designated beach only; outside that season it is a walk, not a swim.
              </span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Bise Fukugi tree road</strong> — the village lanes of Bise lined with fukugi trees, just
                north of Ocean Expo Park; a short stop for a self-drive afternoon or one of the longer tours.
              </span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Kouri Island</strong> — reached by bridge from the Motobu Peninsula; the stop most northern day
                tours pair with the aquarium, and an easy drive for a self-drive afternoon.
              </span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
                <strong>Whales in winter</strong> — humpback whale boats from Naha and the Kerama Islands run roughly
                December to April, per their Klook listings; see{" "}
                <Link href="/guides/attractions/okinawa-whale-watching" style={linkStyle}>Okinawa whale watching</Link>.
              </span>
            </li>
          </ul>
          <p className={styles.bodyText} style={noteStyle}>
            Show times from Ocean Expo Park&apos;s programme page and FAQ, swimming season from the park&apos;s own notice,
            the January suspension from the aquarium&apos;s site — all read {PROGRAMMES}.
          </p>
        </section>

        {/* Where to stay */}
        <KlookStayAreas
          heading="Where to Stay for Churaumi Aquarium"
          intro="Naha if the aquarium is one day of a longer Okinawa trip; the Motobu Peninsula if you want the 8:30 opening and the north to yourself the next morning."
          areas={okinawaChuraumiStayAreas}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Short on time? <Link href="/guides/attractions/dmm-kariyushi-aquarium-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>DMM Kariyushi Aquarium</Link> is about 20 minutes by car from Naha Airport.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Prices, the Premium Pass and hours for the park itself are in <Link href="/guides/attractions/junglia-okinawa-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>JUNGLIA Okinawa tickets</Link> (from ¥8,800 for adults).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <Link href="/guides/attractions/nago-pineapple-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nago Pineapple Park</Link> is 25–30 minutes away by car (¥1,500 for adults, 10:00–18:00 every day).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            On the drive north, <Link href="/guides/attractions/busena-marine-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Busena Marine Park</Link> in Nago is ¥2,100 for adults for the underwater observatory and glass-bottom boat.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            About 25 minutes away by car, the <Link href="/guides/attractions/kouri-ocean-tower-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kouri Ocean Tower</Link> is ¥1,000 for adults and open to 18:00 every day.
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

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/okinawa-day-tours", title: "Okinawa Day Tours from Naha: North vs South Compared (2026)" },
              { href: "/guides/attractions/okinawa-3-day-itinerary", title: "3 Days in Okinawa: Naha, Churaumi & Kouri Island Itinerary" },
              { href: "/guides/attractions/okinawa-whale-watching", title: "Okinawa Whale Watching 2027: Season, Kerama & Naha Tours" },
              { href: "/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "Osaka Aquarium Kaiyukan Tickets (2026): Prices, Hours and Time Slots" },
              { href: "/guides/attractions/japan-attraction-ticket-prices", title: "Japan Attraction Ticket Prices 2026: Official Prices and Booking Rules" },
              { href: "/guides/attractions/japan-14-day-itinerary", title: "Japan 14-Day Itinerary (2026): 2 Weeks in Japan, Day by Day" },
              { href: "/guides/attractions/japan-10-day-itinerary", title: "Japan Itinerary 10 Days 2026: Tokyo, Kyoto, Osaka Day by Day" },
              { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "Tokyo Itinerary with Kids: 5 Days, Day by Day (2026)" },
              { href: "/guides/attractions", title: "More Things to Do in Japan →" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                    <path d="M13 6v2M13 11v2M13 16v2" />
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

        {/* CTA banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Settle how you get north</h2>
            <p className={styles.ctaBannerDesc}>
              ¥2,180 at the gate is the easy part. A northern day tour from Naha does the driving; a car from Naha
              Airport does it on your schedule.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={churaumiKouriNorthernDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Northern day tour →
              </KlookLink>
              <KlookLink href={nahaAirportCarRental.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Naha Airport car rental →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
