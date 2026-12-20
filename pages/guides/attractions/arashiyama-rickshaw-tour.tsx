import Head from "next/head";
import Link from "next/link";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import HotelStayBlock from "../../../components/HotelStayBlock";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  arashiyamaRickshawTour,
  kyotoKimonoOokiniArashiyama,
  saganoRomanticTrainTicket,
  type KlookTour,
} from "../../../lib/klook-links";
import {
  arashiyamaRickshawSameDayCards,
  ebisuyaKyotoCharter,
  higashiyamaRickshawTour,
} from "../../../lib/klook-links-p1205";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Arashiyama rickshaw tour, added 5 Dec 2026 (task-jtk-20261205-02).
 *
 * Same shape as asakusa-rickshaw-tour: the operator's own fares by course, the Klook
 * listings for booking, whether the route goes through the bamboo, booking, rain, children.
 *
 * Rides: only listings found in the www.klook.com search index on 5 Dec 2026 (1031 Ebisuya
 * Arashiyama, 226141 Ebisuya Kyoto charter with 30/45/70-min Arashiyama courses, 1032
 * Higashiyama). No Klook price is printed.
 *
 * Operator prices and rules, read 5 Dec 2026 by node fetch:
 *   ebisuya.com/branch/arashiyama/ and /en/branch/arashiyama/ — per rickshaw, tax incl.: 12 min
 *     ¥5,000 for 2 / ¥4,000 for 1; 30 min ¥10,000 / ¥9,000; 45 min ¥15,000 / ¥13,000; 60 min
 *     ¥20,000 / ¥16,000; +¥3,000 / +¥2,500 per 10 min after 60; 180 min ¥60,000 / ¥50,000
 *     with temple admissions and one drink at the Rickshaw Café. Options ¥1,000 each per
 *     rickshaw: language, named puller, pet; pick-up / drop-off from ¥1,000. Stand at the north
 *     end of Togetsukyo Bridge; 9:30 until sunset (last ride by season), open every day; cash,
 *     cards, Apple Pay, Google Pay, WeChat Pay, Alipay.
 *   /branch/arashiyama/course/arashiyama-45min/ — "Arashiyama and bamboo", 45 min, Togetsukyo
 *     north → bamboo grove → Rakushisha → back; highlights bamboo, Nonomiya Shrine, Rakushisha.
 *   /branch/arashiyama/course/arashiyama-70min/ — "Sagano scenic", 70 min ¥23,000 / ¥18,500,
 *     bamboo then one temple visited inside (e.g. Nison-in, Jojakko-ji, Hokyo-in).
 *     Also listed: 60 min "Sagano bamboo" ¥20,000 / ¥16,000; 130 min ¥41,000 / ¥33,500.
 *     Notes: 10 min late without contact = cancelled; seat width 74 cm; pregnancy from 17 weeks.
 *   /sameday/arashiyama/ — no booking needed, rides taken all day at the stand, most riders
 *     sign up on the day.
 *   /question/ — rain hood and cover, may stop for typhoons or snow; 2 adults + 2 children 5
 *     and under; no child fare; one carry-on suitcase or stroller per rickshaw; cancellation on
 *     Ebisuya's site free to 16:00 the day before, then 100% (named-puller bookings stricter);
 *     other sites' bookings follow those sites' rules.
 */

const CHECKED = checkedLabel("2026-12-05");

const ROUTE = "/guides/attractions/arashiyama-rickshaw-tour";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const EBISUYA_URL = "https://www.ebisuya.com/en/branch/arashiyama/";
const EBISUYA_JA_URL = "https://www.ebisuya.com/branch/arashiyama/";
const EBISUYA_45_URL = "https://www.ebisuya.com/branch/arashiyama/course/arashiyama-45min/";
const EBISUYA_70_URL = "https://www.ebisuya.com/branch/arashiyama/course/arashiyama-70min/";
const EBISUYA_SAMEDAY_URL = "https://www.ebisuya.com/sameday/arashiyama/";
const EBISUYA_FAQ_URL = "https://www.ebisuya.com/question/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type CourseRow = { name: string; route: string; time: string; two: string; one: string; tour: KlookTour; book: string };

/** Ebisuya Arashiyama's own courses, 5 Dec 2026. The verdict row is printed above these. */
const courseRows: CourseRow[] = [
  {
    name: "Plan on the day (Ebisuya's recommended way to book)",
    route: "Agreed with the puller at the stand: bamboo, Togetsukyo, Sagano temples",
    time: "30 min or longer",
    two: "from ¥10,000",
    one: "from ¥9,000",
    tour: arashiyamaRickshawTour,
    book: "Klook: 30 min – 2 hr",
  },
  {
    name: "Arashiyama and bamboo",
    route: "Togetsukyo → bamboo grove → Rakushisha → Togetsukyo (Nonomiya Shrine on the way)",
    time: "45 min",
    two: "¥15,000",
    one: "¥13,000",
    tour: ebisuyaKyotoCharter,
    book: "Klook: 45-min Arashiyama course",
  },
  {
    name: "Sagano bamboo",
    route: "The Sagano bamboo groves at length",
    time: "60 min",
    two: "¥20,000",
    one: "¥16,000",
    tour: arashiyamaRickshawTour,
    book: "Klook: 30 min – 2 hr",
  },
  {
    name: "Sagano scenic views",
    route: "Bamboo, then one temple visited inside (e.g. Nison-in, Jojakko-ji, Hokyo-in), Rakushisha",
    time: "70 min",
    two: "¥23,000",
    one: "¥18,500",
    tour: ebisuyaKyotoCharter,
    book: "Klook: 70-min Arashiyama course",
  },
  {
    name: "Full Sagano",
    route: "The season's highlights across the Sagano area",
    time: "130 min",
    two: "¥41,000",
    one: "¥33,500",
    tour: arashiyamaRickshawTour,
    book: "Klook: up to 2 hr",
  },
];

const priceRows = [
  { time: "12 min", two: "¥5,000", one: "¥4,000" },
  { time: "30 min", two: "¥10,000", one: "¥9,000" },
  { time: "45 min", two: "¥15,000", one: "¥13,000" },
  { time: "60 min", two: "¥20,000", one: "¥16,000" },
  { time: "Each 10 min after 60", two: "+¥3,000", one: "+¥2,500" },
  { time: "180 min (temple admissions + 1 drink)", two: "¥60,000", one: "¥50,000" },
];

const faqItems = [
  {
    q: "How much is a rickshaw ride in Arashiyama?",
    a: `At Ebisuya's own Arashiyama rates, ¥10,000 per rickshaw for two people for 30 minutes (¥9,000 for one), ¥15,000 for the 45-minute Arashiyama and bamboo route and ¥20,000 for 60 minutes, tax included. The price is per rickshaw, so two people pay ¥5,000 each for 30 minutes. An English-speaking puller is ¥1,000 extra per rickshaw. Checked ${CHECKED}.`,
  },
  {
    q: "Does the Arashiyama rickshaw go through the bamboo forest?",
    a: "Yes. Ebisuya's 45-, 60- and 70-minute Arashiyama routes all run through the bamboo grove from the stand at the north end of Togetsukyo Bridge; the 45-minute route continues past Nonomiya Shrine to Rakushisha and back. On a 30-minute ride the puller agrees the route with you at the start.",
  },
  {
    q: "Do you need to book a rickshaw in Arashiyama?",
    a: "No. Ebisuya takes riders all day at its Togetsukyo stand from 9:30 and says most of its riders sign up on the day; if no rickshaw is free, staff give an estimated wait. Book ahead only to fix a time. On Ebisuya's own site cancellation is free until 16:00 the day before, and a booking through Klook follows Klook's terms.",
  },
  {
    q: "How many people fit in one rickshaw?",
    a: "Two adults, plus up to two children aged 5 or under on their laps. Three adults, or two adults and a school-age child, need two rickshaws. There is no child fare, and one lap child per adult rides free. One carry-on-size suitcase or a stroller can ride along per rickshaw.",
  },
  {
    q: "Do Arashiyama rickshaws run in the rain?",
    a: "Yes. Ebisuya runs in any weather and fits a hood and a rain cover, so passengers stay dry; it can stop for typhoons or snow when the ride would not be safe, and refunds in full when it cancels for that reason.",
  },
];

// 41 characters + " | Japan Travel Kit" = 60.
const TITLE = "Arashiyama Rickshaw Tour: Prices & Routes | Japan Travel Kit";
const DESCRIPTION =
  "Arashiyama rickshaw tour prices: ¥10,000 for two for 30 min at Ebisuya and ¥15,000 for the 45-min bamboo route from Togetsukyo. Routes, booking and rain.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/arashiyama-bamboo-forest-tour", title: "Arashiyama Bamboo Forest Tour (2026): Best Time, Tours and Routes From Kyoto" },
  { href: "/guides/attractions/sagano-romantic-train-tickets", title: "Sagano Romantic Train Tickets: Winter Closure Dec 30–Feb 28" },
  { href: "/guides/attractions/kyoto-2-day-itinerary", title: "Kyoto 2 Day Itinerary (2026): Day by Day, and What to Book" },
  { href: "/guides/attractions/kyoto-3-day-itinerary", title: "Kyoto 3 Day Itinerary (2026): Day by Day, and What to Book" },
  { href: "/guides/attractions/asakusa-rickshaw-tour", title: "Asakusa Rickshaw Tour Price 2026: ¥10,000 / 30 Min for 2" },
  { href: "/guides/attractions/kyoto-kimono-rental", title: "Kimono Rental Kyoto 2026: 8 Shops, Prices & Kyoto Station" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

export default function ArashiyamaRickshawTourPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL} />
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
                { "@type": "ListItem", position: 4, name: "Arashiyama Rickshaw Tour", item: URL },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          {crumbSep}
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          {crumbSep}
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>Arashiyama Rickshaw Tour</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Arashiyama Rickshaw Tour 2026: <br />Prices, Routes &amp; How to Book
          </h1>
          <p className={styles.heroSubtitle}>
            The rickshaw operator&apos;s own Arashiyama fares and routes, which ones go through the bamboo, when you
            need to book, and what happens in rain and with children.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Operator fares", "Listings checked on Klook"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>30 min, 2 people</p>
                <p className={styles.verdictStatValue}>¥10,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>45 min bamboo route</p>
                <p className={styles.verdictStatValue}>¥15,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Starts</p>
                <p className={styles.verdictStatValue}>Togetsukyo Bridge</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              An <strong>Arashiyama rickshaw tour</strong> costs <strong>¥10,000 per rickshaw for two people for 30
              minutes</strong> at Ebisuya&apos;s own rates (¥9,000 for one), and its 45-minute route through the bamboo
              grove is ¥15,000, tax included. Booking is not required: Ebisuya takes riders all day from 9:30 at its
              stand at the north end of Togetsukyo Bridge and says most riders sign up on the day, so book ahead only to
              fix a time. One rickshaw seats two adults plus up to two children aged 5 or under. Klook&apos;s prices
              change by date and are on each listing. Checked {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={arashiyamaRickshawTour.url} {...kBtn} className={styles.verdictBtn}>
                Arashiyama rickshaw, 30 min – 2 hr →
              </KlookLink>
              <KlookLink href={ebisuyaKyotoCharter.url} {...kBtn} className={styles.verdictBtn}>
                Fixed 30/45/70-min courses →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Arashiyama Rickshaw Route Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>The 45-minute Arashiyama and bamboo route for a first ride; 70 minutes to add a temple.</strong>{" "}
            These are Ebisuya&apos;s own Arashiyama courses with its fares per rickshaw, and the Klook listing that
            sells each length. Every course leaves from the north end of Togetsukyo Bridge, and the puller guides in
            Japanese unless you ask for another language (¥1,000 per rickshaw).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Course", "Route", "Length", "2 people", "1 person", "Language", "Start", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Bamboo + Rakushisha: the 45-min route</strong></td>
                    <td style={cell}>45 min</td>
                    <td style={cell}><strong>¥15,000</strong></td>
                    <td style={cell}>¥13,000</td>
                    <td style={cell}>English +¥1,000</td>
                    <td style={cell}>Togetsukyo, north end</td>
                    <td style={cell}>
                      <KlookLink href={ebisuyaKyotoCharter.url} {...kBtn}>Klook</KlookLink>
                    </td>
                  </tr>
                  {courseRows.map((r) => (
                    <tr key={r.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.name}</td>
                      <td style={cell}>{r.route}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.two}</td>
                      <td className={styles.tdPrice} style={cell}>{r.one}</td>
                      <td style={cell}>Japanese; English +¥1,000</td>
                      <td style={cell}>Togetsukyo, north end</td>
                      <td style={cell}>
                        <KlookLink href={r.tour.url} {...kBtn}>{r.book}</KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(EBISUYA_JA_URL, "Ebisuya Kyoto Arashiyama, plans (Japanese)")},{" "}
            {ext(EBISUYA_45_URL, "45-min route")} and {ext(EBISUYA_70_URL, "70-min route")}. Prices per rickshaw, tax
            included. Klook listings 1031 and 226141 as shown in Klook&apos;s own search index; no Klook price is
            printed, so open a listing for the price on your date.
          </p>
        </section>

        <KlookSameDayCards heading="Book with the ride" cards={arashiyamaRickshawSameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is a Rickshaw Ride in Arashiyama?</h2>
          <p className={styles.bodyText}>
            <strong>¥10,000 for two people for 30 minutes, or ¥5,000 each.</strong> Ebisuya prices its Arashiyama
            rides per rickshaw, tax included, and charges less for a single passenger. Rides of more than 60 minutes
            add ¥3,000 per 10 minutes for two, and the 180-minute plan includes temple admissions and a drink at the
            Rickshaw Café. Options cost ¥1,000 per rickshaw each: a puller who speaks your language, a named puller,
            a pet, or a pick-up or drop-off away from the stand (from ¥1,000, by distance). Ebisuya takes cash, cards,
            Apple Pay, Google Pay, WeChat Pay and Alipay.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ride length", "2 people (per rickshaw)", "1 person (per rickshaw)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>45 min at ¥15,000 covers the bamboo properly</strong></td>
                    <td style={cell}>¥13,000 alone for the same 45 minutes</td>
                  </tr>
                  {priceRows.map((r) => (
                    <tr key={r.time}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.two}</td>
                      <td className={styles.tdPrice} style={cell}>{r.one}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(EBISUYA_URL, "Ebisuya Kyoto Arashiyama, pricing (English)")}. Tax
            included. Other operators set their own fares.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={arashiyamaRickshawTour.url} {...kBtn} className={styles.pickCta}>
              Check your date for the Arashiyama rickshaw →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Bamboo</span>
          <h2 className={styles.sectionTitle}>Does the Rickshaw Go Through the Bamboo Forest?</h2>
          <p className={styles.bodyText}>
            <strong>Yes — the 45-, 60- and 70-minute routes all run through the bamboo grove.</strong> Ebisuya&apos;s
            45-minute model route goes from Togetsukyo Bridge through the bamboo, past Nonomiya Shrine to Rakushisha
            and back; the 70-minute route adds one Sagano temple visited inside, such as Nison-in, Jojakko-ji or
            Hokyo-in, chosen for the season. On a 30-minute ride the route is agreed with the puller at the start, and
            on every course the route and the drop-off point can be changed. The grove itself is free to walk; the
            times to go before the crowds are in our{" "}
            <Link href="/guides/attractions/arashiyama-bamboo-forest-tour">Arashiyama bamboo forest tour</Link> guide.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(EBISUYA_45_URL, "Ebisuya, Arashiyama and bamboo (45 min)")} and{" "}
            {ext(EBISUYA_70_URL, "Sagano scenic views (70 min)")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ebisuyaKyotoCharter.url} {...kBtn} className={styles.pickCta}>
              Book the 45-min bamboo course →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>Do You Need to Book an Arashiyama Rickshaw?</h2>
          <p className={styles.bodyText}>
            <strong>No — walk up to the stand, or book ahead to fix a time.</strong> Ebisuya takes riders all day at
            the north end of Togetsukyo Bridge, from 9:30 until sunset (the last ride changes with the season), every
            day of the year, and says most of its riders sign up on the day. If no rickshaw is free, staff give an
            estimated wait. A booking with a time is held for 10 minutes: arrive later without calling and it is
            treated as cancelled.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["How you book", "When", "Cancellation"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Book ahead for a set time; walk up if flexible</strong></td>
                    <td style={cell}>Read the terms before paying</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Walk-in at the stand</td>
                    <td style={cell}>9:30 to sunset; wait depends on the day</td>
                    <td style={cell}>Pay on the day</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Ebisuya website or phone</td>
                    <td style={cell}>Ahead or on the day</td>
                    <td style={cell}>Free until 16:00 the day before; 100% after (stricter with a named puller)</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Klook</td>
                    <td style={cell}>Shown on each listing</td>
                    <td style={cell}>Klook&apos;s terms on each listing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(EBISUYA_SAMEDAY_URL, "Ebisuya Arashiyama, same-day rides")} and{" "}
            {ext(EBISUYA_FAQ_URL, "Ebisuya, FAQ (cancellation)")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={arashiyamaRickshawTour.url} {...kBtn} className={styles.pickCta}>
              Book a set time on Klook →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Weather &amp; family</span>
          <h2 className={styles.sectionTitle}>Can You Ride in the Rain, or With Children?</h2>
          <p className={styles.bodyText}>
            <strong>Yes to both, within Ebisuya&apos;s limits.</strong> Rickshaws run in any weather with a hood and a
            rain cover, but can stop for typhoons or snow, with a full refund when Ebisuya cancels. Each rickshaw seats
            two adults plus up to two children aged 5 or under on their laps, free; anyone older needs a seat, so two
            adults and a school-age child take two rickshaws. The seat is 74 cm wide, one carry-on-size suitcase or a
            stroller can ride along, and riders who are pregnant can ride from 17 weeks.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(EBISUYA_FAQ_URL, "Ebisuya, FAQ (weather, seats, children, luggage)")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Plan the day</span>
          <h2 className={styles.sectionTitle}>How Do You Get There, and What Pairs With It?</h2>
          <p className={styles.bodyText}>
            <strong>Randen Arashiyama Station is 4 minutes on foot from the stand.</strong> Hankyu Arashiyama is 8
            minutes, JR Saga-Arashiyama 12 minutes, and Kyoto City Bus 28 from Kyoto Station stops at Arashiyama
            Tenryuji-mae, 3 minutes away. The ride fits a morning with the{" "}
            <Link href="/guides/attractions/sagano-romantic-train-tickets">Sagano Romantic Train</Link> on the same
            side of town or the{" "}
            <Link href="/guides/attractions/hozugawa-river-boat-ride">Hozugawa River Boat Ride</Link>, which lands
            just upstream of Togetsukyo after about 2 hours from Kameoka, and it slots into Day 2 — Fushimi Inari at dawn, then Arashiyama — of both our{" "}
            <Link href="/guides/attractions/kyoto-2-day-itinerary">Kyoto 2-day itinerary</Link> and the{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary">Kyoto 3-day itinerary</Link>. Ebisuya runs the
            same rate card in Tokyo — see the{" "}
            <Link href="/guides/attractions/asakusa-rickshaw-tour">Asakusa rickshaw tour</Link> from Kaminarimon — and
            in Kyoto&apos;s Higashiyama, near Kiyomizu-dera.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-05 — {ext(EBISUYA_URL, "Ebisuya Kyoto Arashiyama, access")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={saganoRomanticTrainTicket.url} {...kBtn} className={styles.pickCta}>
              Sagano Romantic Train →
            </KlookLink>
            <KlookLink href={kyotoKimonoOokiniArashiyama.url} {...kBtn} className={styles.pickCta}>
              Arashiyama kimono rental →
            </KlookLink>
            <KlookLink href={higashiyamaRickshawTour.url} {...kBtn} className={styles.pickCta}>
              Higashiyama rickshaw →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="kyoto" />

        <EsimCtaBottom />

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

        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="7" cy="17" r="3" />
                    <path d="M10 17h6l3-9H9" />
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

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Through the bamboo, from the seat of a rickshaw</h2>
            <p className={styles.ctaBannerDesc}>
              Pick the route first, then the time — and book ahead only when the time matters.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={arashiyamaRickshawTour.url} {...kBtn} className={styles.ctaBannerBtn}>
                Arashiyama rickshaw →
              </KlookLink>
              <KlookLink href={ebisuyaKyotoCharter.url} {...kBtn} className={styles.ctaBannerBtn}>
                30/45/70-min courses →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
