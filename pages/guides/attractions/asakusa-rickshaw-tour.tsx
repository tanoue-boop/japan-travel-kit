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
  asakusaKimonoAiwafukuNo1,
  asakusaRickshawTour,
  tokyoSubwayTicket,
  type KlookTour,
} from "../../../lib/klook-links";
import {
  asakusaRickshawCruise,
  asakusaRickshawDogs,
  asakusaRickshawTempura,
  rickshawSameDayCards,
} from "../../../lib/klook-links-p1203";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { GygCompareButton } from "../../../components/GygCompare";
import { gygTokyo } from "../../../lib/gyg-links";

/**
 * Asakusa rickshaw tour, added 3 Dec 2026 (task-jtk-20261203-02).
 *
 * Rickshaw (jinrikisha) rides from Kaminarimon: what they cost, which course and length to
 * book, how many fit, same-day rides, rain and snow, and pairing with kimono (the kimono
 * itself is asakusa-kimono-rental).
 *
 * Rides: only listings found in the www.klook.com search index on 3 Dec 2026 (1033 Ebisuya,
 * 96471 Tokyo Rickshaw, 153486 tempura + rickshaw, 94752 rickshaw + Daiba cruise). No Klook
 * price is printed.
 *
 * Operator prices and rules, read 3 Dec 2026 by node fetch:
 *   ebisuya.com/branch/asakusa/ and /en/branch/asakusa/ — per rickshaw, tax incl.: 12 min
 *     (no reservations) ¥5,000 for 2 / ¥4,000 for 1; 30 min ¥10,000 / ¥9,000; 45 min
 *     ¥15,000 / ¥13,000; 60 min ¥20,000 / ¥16,000; +¥3,000 / +¥2,500 per 10 min after 60;
 *     180 min ¥60,000 / ¥50,000 with a souvenir; 70-min power-spot plan ¥23,000 / ¥18,500.
 *     Options ¥1,000 per rickshaw each: language, named puller, pet; pick-up / drop-off from
 *     ¥1,000. Stand east of Kaminarimon; from 9:00, last ride varies by season.
 *   ebisuya.com/sameday/asakusa/ — same-day bookings and walk-ins welcome, web or phone.
 *   ebisuya.com/question/ — runs in rain and snow with hood and rain cover, may stop for
 *     typhoons or snow; max 2 adults + 2 children 5 and under per rickshaw; no child fare, one
 *     lap child free per adult; cancellation on its own site free to 16:00 the day before,
 *     then 100%; bookings through other sites follow those sites' rules.
 * Tokyo Rickshaw (96471) publishes no fare on an official site found on 3 Dec 2026, so only
 * Ebisuya's fares are printed.
 */

// jtk-20261220-C01 (20 Dec 2026): Ebisuya's fares re-read on ebisuya.com/branch/asakusa/ and /en/branch/asakusa/ by
// node fetch — unchanged (12 min ¥5,000 / ¥4,000; 30 min ¥10,000 / ¥9,000; 45 min ¥15,000 / ¥13,000; 60 min
// ¥20,000 / ¥16,000; per rickshaw, tax included). The landed searches ask the price ("japan rickshaw price",
// "how much they charge", "in peso / rupees"), so the title leads with "Asakusa Rickshaw Tour Price" and the
// 30-minute fare. First title change for this page.
const CHECKED = checkedLabel("2026-12-20");

const ROUTE = "/guides/attractions/asakusa-rickshaw-tour";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const EBISUYA_URL = "https://www.ebisuya.com/en/branch/asakusa/";
const EBISUYA_JA_URL = "https://www.ebisuya.com/branch/asakusa/";
const EBISUYA_SAMEDAY_URL = "https://www.ebisuya.com/sameday/asakusa/";
const EBISUYA_FAQ_URL = "https://www.ebisuya.com/question/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type RideRow = { tour: KlookTour; name: string; course: string; time: string; seats: string; start: string; bestFor: string };

/** Rickshaw listings confirmed on Klook on 3 Dec 2026. The verdict row is printed above these. */
const rideRows: RideRow[] = [
  {
    tour: asakusaRickshawTour,
    name: "Ebisuya Asakusa rickshaw tour",
    course: "Kaminarimon, Senso-ji, Nakamise and Tokyo Skytree, as listed",
    time: "30 min – 2 hr",
    seats: "2 adults + up to 2 children aged 5 or under (Ebisuya)",
    start: "Ebisuya stand, east of Kaminarimon",
    bestFor: "Couples and a first ride; private with a guide",
  },
  {
    tour: asakusaRickshawDogs,
    name: "Tokyo Rickshaw — four courses",
    course: "Edo-style downtown, Showa retro downtown, Tokyo Skytree, Matsuchiyama",
    time: "30 min – 1 hr",
    seats: "Check the listing",
    start: "In front of Kaminarimon",
    bestFor: "Choosing a route; travelling with a dog",
  },
  {
    tour: asakusaRickshawTempura,
    name: "Rickshaw + tempura course (private)",
    course: "Rickshaw before or after a tempura meal at Tempura Asakusa SAKURA",
    time: "3 hr in total",
    seats: "Check the listing",
    start: "Meets in Asakusa",
    bestFor: "Lunch and a ride in one booking; English-speaking staff",
  },
  {
    tour: asakusaRickshawCruise,
    name: "Rickshaw + Daiba cruise",
    course: "Rickshaw in Asakusa, then the river cruise to Odaiba (DiverCity coupon)",
    time: "Check the listing",
    seats: "Check the listing",
    start: "Asakusa 1-34-2",
    bestFor: "Carrying on to Odaiba the same day",
  },
];

const priceRows = [
  { time: "12 min (walk-in only)", two: "¥5,000", one: "¥4,000" },
  { time: "30 min", two: "¥10,000", one: "¥9,000" },
  { time: "45 min", two: "¥15,000", one: "¥13,000" },
  { time: "60 min", two: "¥20,000", one: "¥16,000" },
  { time: "Each 10 min after 60", two: "+¥3,000", one: "+¥2,500" },
  { time: "180 min (souvenir included)", two: "¥60,000", one: "¥50,000" },
];

const faqItems = [
  {
    q: "How much is a rickshaw ride in Asakusa?",
    a: `At Ebisuya's own rates, ¥10,000 per rickshaw for two people for 30 minutes (¥9,000 for one), ¥15,000 for 45 minutes and ¥20,000 for 60 minutes, tax included; a 12-minute ride is ¥5,000 and walk-in only. The price is per rickshaw, so two people pay ¥5,000 each for 30 minutes. Checked ${CHECKED}.`,
  },
  {
    q: "How long should you book an Asakusa rickshaw for?",
    a: "30 minutes covers Kaminarimon, the Senso-ji area and the photo stops, and it is the plan Ebisuya calls its most popular. Book 45 to 60 minutes for a route that also takes in Skytree views or the quieter backstreets; Ebisuya's power-spot plan runs 70 minutes.",
  },
  {
    q: "Can you book an Asakusa rickshaw on the same day?",
    a: "Yes. Ebisuya takes same-day bookings online or by phone and walk-ins at its stand east of Kaminarimon, from 9:00; if no rickshaw is free, the puller gives an estimated wait. The 12-minute ride cannot be reserved at all.",
  },
  {
    q: "How many people fit in an Asakusa rickshaw?",
    a: "Two adults, plus up to two children aged 5 or under on their laps, per Ebisuya rickshaw. A group of two adults and a primary-school child needs two rickshaws, which run one behind the other. There is no child fare, and one lap child per adult rides free.",
  },
  {
    q: "Do Asakusa rickshaws run in the rain?",
    a: "Yes. Ebisuya runs in any weather and fits a hood and rain cover so passengers stay dry, but it can stop for typhoons or snow when the ride would not be safe, and refunds in full if it cancels for that reason.",
  },
];

// 57 characters, no site suffix (the price would not fit with it).
const TITLE = "Asakusa Rickshaw Tour Price 2026: ¥10,000 / 30 Min for 2";
const DESCRIPTION =
  "Asakusa rickshaw tour price 2026: ¥10,000 for 2 people for 30 min (¥5,000 each), ¥5,000 for 12 min, ¥20,000 for 60 min at Ebisuya. 4 Klook courses, rain.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/asakusa-kimono-rental", title: "Asakusa Kimono Rental (2026): Return Times, Hair Sets and Where to Photograph" },
  { href: "/guides/attractions/tokyo-skytree-tickets", title: "Tokyo Skytree Tickets 2026: 350 vs 450 Price & Where to Buy" },
  { href: "/guides/attractions/tokyo-photoshoot", title: "Tokyo Photoshoot (2026): Spots, Kimono Shoots & How to Book" },
  { href: "/guides/attractions/tea-ceremony-japan", title: "Japanese Tea Ceremony Tokyo 2026: 10 Places & Prices" },
  { href: "/guides/attractions/things-to-do-tokyo", title: "Things to Do in Tokyo 2026: Must-See Attractions & Prices" },
  { href: "/guides/attractions/tokyo-1-day-itinerary", title: "One Day in Tokyo: 1 Day Itinerary, 3 Routes & Layover" },
  { href: "/guides/attractions/tokyo-4-day-itinerary", title: "Tokyo 4 Day Itinerary (2026): Day by Day, Day Trip & Costs" },
  { href: "/guides/attractions/arashiyama-rickshaw-tour", title: "Arashiyama Rickshaw Tour: Prices & Routes (Kyoto)" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

export default function AsakusaRickshawTourPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Asakusa Rickshaw Tour Price 2026", item: URL },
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
          <span className={styles.breadCurrent}>Asakusa Rickshaw Tour Price 2026</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Asakusa Rickshaw Tour Price 2026: <br />¥10,000 / 30 Min for 2, Courses and How Long to Book
          </h1>
          <p className={styles.heroSubtitle}>
            A rickshaw operator&apos;s own fares by length, four rides on Klook compared by course, seats and start
            point, and what happens in rain, on the day and with a kimono.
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
                <p className={styles.verdictStatLabel}>60 min, 2 people</p>
                <p className={styles.verdictStatValue}>¥20,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Starts</p>
                <p className={styles.verdictStatValue}>Kaminarimon</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>Asakusa rickshaw tour price</strong> (jinrikisha) is <strong>¥10,000 per rickshaw for two
              people for 30 minutes</strong> — ¥5,000 each — at Ebisuya&apos;s own rates (¥9,000 for one), ¥15,000 for
              45 minutes and ¥20,000 for 60 minutes, tax included; a 12-minute ride is ¥5,000 and walk-in only. Rides leave from beside
              Kaminarimon, one rickshaw seats two adults plus up to two children aged 5 or under, and the four rides on
              Klook run from 30 minutes to 3 hours. Klook&apos;s prices change by date and are on each listing. Checked{" "}
              {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={asakusaRickshawTour.url} {...kBtn} className={styles.verdictBtn}>
                Ebisuya rickshaw, 30 min – 2 hr →
              </KlookLink>
              <KlookLink href={asakusaRickshawDogs.url} {...kBtn} className={styles.verdictBtn}>
                Four-course rickshaw →
              </KlookLink>
              <GygCompareButton slug="asakusa-rickshaw-tour" listing={gygTokyo} label="Tokyo tours on GetYourGuide →" />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Asakusa Rickshaw Course Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Ebisuya for a plain ride by the length you choose; Tokyo Rickshaw to pick a route.</strong> These are
            the four Asakusa rickshaw rides found on Klook on 3 December 2026, with the course, length and start point
            each listing states; seats come from Ebisuya&apos;s own rules where the listing is Ebisuya&apos;s.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ride", "Course", "Length", "Seats per rickshaw", "Start", "Best for", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Route choice → Tokyo Rickshaw</strong></td>
                    <td style={cell}>Longest → Ebisuya, up to 2 hr</td>
                    <td style={cell}>Two adults per rickshaw</td>
                    <td style={cell}>All in Asakusa, by Kaminarimon</td>
                    <td style={cell}>With a meal → tempura combo</td>
                    <td style={cell}>All on Klook</td>
                  </tr>
                  {rideRows.map((r) => (
                    <tr key={r.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.name}</td>
                      <td style={cell}>{r.course}</td>
                      <td style={cell}>{r.time}</td>
                      <td style={cell}>{r.seats}</td>
                      <td style={cell}>{r.start}</td>
                      <td style={cell}>{r.bestFor}</td>
                      <td style={cell}>
                        <KlookLink href={r.tour.url} {...kBtn}>Klook</KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03. Sources: each ride&apos;s Klook listing as shown in Klook&apos;s own search index
            (Klook activities 1033, 96471, 153486 and 94752); seats from{" "}
            {ext(EBISUYA_FAQ_URL, "Ebisuya, FAQ")}. &ldquo;Check the listing&rdquo; means the listing did not state it.
            No Klook price is printed; open a listing for the price on your date.
          </p>
        </section>

        <KlookSameDayCards heading="Book with the ride" cards={rickshawSameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is a Rickshaw Ride in Asakusa?</h2>
          <p className={styles.bodyText}>
            <strong>¥10,000 for two people for 30 minutes, or ¥5,000 each.</strong> Ebisuya, which runs rickshaws from
            the stand east of Kaminarimon, publishes its Asakusa fares per rickshaw, tax included, and charges less for
            a single passenger. Rides of more than 60 minutes add ¥3,000 per 10 minutes for two. Its 70-minute
            power-spot plan is ¥23,000 for two (¥18,500 for one), and options cost ¥1,000 per rickshaw each: a puller
            who speaks your language, a named puller, a pet, or a pick-up away from the stand (from ¥1,000).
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
                    <td style={cell}><strong>30 min at ¥10,000 is the usual first ride</strong></td>
                    <td style={cell}>¥9,000 alone for the same 30 minutes</td>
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
            Last checked: 2026-12-20 — {ext(EBISUYA_URL, "Ebisuya Asakusa, pricing (English)")} and{" "}
            {ext(EBISUYA_JA_URL, "Ebisuya Asakusa, plans (Japanese)")}. Tax included. Other operators set their own
            fares.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaRickshawTour.url} {...kBtn} className={styles.pickCta}>
              Check your date for the Ebisuya rickshaw →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Length</span>
          <h2 className={styles.sectionTitle}>How Long Should You Book?</h2>
          <p className={styles.bodyText}>
            <strong>30 minutes for Kaminarimon and Senso-ji; 45 to 60 for Skytree views or the backstreets.</strong>{" "}
            Ebisuya calls its 30-minute Asakusa east–west downtown ride its most popular plan; the 12-minute ride is a
            taster that cannot be booked ahead. Tokyo Rickshaw&apos;s four courses — Edo-style downtown, Showa retro downtown, Tokyo
            Skytree and Matsuchiyama — fit into 30 minutes to 1 hour, so choose the course first and the length follows.
            Two hours or more turns the ride into the whole morning; for a fixed Skytree slot afterwards, the{" "}
            <Link href="/guides/attractions/tokyo-skytree-tickets">Tokyo Skytree tickets</Link> guide has the times.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaRickshawDogs.url} {...kBtn} className={styles.pickCta}>
              Pick a route: four courses →
            </KlookLink>
            <KlookLink href={tokyoSubwayTicket.url} {...kBtn} className={styles.pickCta}>
              Tokyo Subway Ticket →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>On the day</span>
          <h2 className={styles.sectionTitle}>Can You Book a Rickshaw on the Day?</h2>
          <p className={styles.bodyText}>
            <strong>Yes — or simply walk up.</strong> Ebisuya takes same-day bookings online or by phone and walk-ins at
            its stand east of Kaminarimon, from 9:00; the last ride of the day changes with the season. If no rickshaw
            is free, staff give an estimated wait. Booking ahead fixes the time: on Ebisuya&apos;s own site,
            cancellation is free until 16:00 (Japan time) the day before and 100% after that, and a booking made
            through another site follows that site&apos;s rules.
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
                    <td style={cell}>From 9:00, wait depends on the day</td>
                    <td style={cell}>Pay on the day</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Ebisuya website or phone</td>
                    <td style={cell}>Ahead or on the day</td>
                    <td style={cell}>Free until 16:00 the day before; 100% after</td>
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
            Last checked: 2026-12-03 — {ext(EBISUYA_SAMEDAY_URL, "Ebisuya, same-day rides")} and{" "}
            {ext(EBISUYA_FAQ_URL, "Ebisuya, FAQ (cancellation)")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaRickshawTour.url} {...kBtn} className={styles.pickCta}>
              Book a set time on Klook →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Weather</span>
          <h2 className={styles.sectionTitle}>Do Rickshaws Run in Rain or Winter?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, in any weather, except when typhoons or snow make it unsafe.</strong> Ebisuya fits a hood and a
            rain cover so passengers stay dry, and if it cancels a ride for a typhoon or snow it refunds in full. The
            seat is outdoors all year, so in winter dress as you would for a walk. With small children, two adults can
            each hold one child aged 5 or under on their lap, free. Ebisuya charges the same fares in Kyoto, where
            the <Link href="/guides/attractions/arashiyama-rickshaw-tour">Arashiyama rickshaw tour</Link> runs from
            Togetsukyo Bridge through the bamboo grove.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-03 — {ext(EBISUYA_FAQ_URL, "Ebisuya, FAQ (weather, seats, children)")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Kimono</span>
          <h2 className={styles.sectionTitle}>Rickshaw + Kimono: How to Combine?</h2>
          <p className={styles.bodyText}>
            <strong>Dress first, ride second, and keep both inside the kimono return time.</strong> The rental shops
            cluster around Kaminarimon, the same place the rickshaws leave from, and Aiwafuku puts the dressing and hair
            set at 45 to 60 minutes before you step outside. Aiwafuku wants the kimono back by 16:30 or 17:30, depending
            on when you arrived, so a morning fitting and a midday ride leave time for Senso-ji on foot. Ebisuya can collect you away from its stand for a pick-up fee
            from ¥1,000. Shop prices and return times are in our{" "}
            <Link href="/guides/attractions/asakusa-kimono-rental">Asakusa kimono rental</Link> guide; for edited
            photos in kimono instead of a puller&apos;s phone shots, see the{" "}
            <Link href="/guides/attractions/tokyo-photoshoot">Tokyo photoshoot</Link> options.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaKimonoAiwafukuNo1.url} {...kBtn} className={styles.pickCta}>
              Asakusa kimono rental →
            </KlookLink>
            <KlookLink href={asakusaRickshawTour.url} {...kBtn} className={styles.pickCta}>
              Rickshaw from Kaminarimon →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="tokyo" />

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
            <h2 className={styles.ctaBannerTitle}>Kaminarimon, from the seat of a rickshaw</h2>
            <p className={styles.ctaBannerDesc}>
              Pick the length first, then the time — and book ahead only when the time matters.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={asakusaRickshawTour.url} {...kBtn} className={styles.ctaBannerBtn}>
                Ebisuya rickshaw →
              </KlookLink>
              <KlookLink href={asakusaRickshawTempura.url} {...kBtn} className={styles.ctaBannerBtn}>
                Rickshaw + tempura →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
