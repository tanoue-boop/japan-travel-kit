import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import {
  kyotoNaraArashiyamaTour,
  arashiyamaNaraTodaijiTour,
  kyotoNaraKiyomizuTour,
  kyotoNaraUjiTour,
} from "../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../components/GygCompare";
import { gygKyotoDayTrips, gygNaraFromOsaka } from "../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

// Tour contents and durations are as the Klook listings describe them, checked 19 Oct 2026.
// Todai-ji fees and Great Buddha Hall hours re-read on todaiji.or.jp/en/information/haikan/ on 29 Nov 2026
// (unchanged from 18 Nov; the page showed 8:00–17:00 for 29 Nov).
const CHECKED = "19 October 2026";
const TODAIJI_CHECKED = "29 November 2026";
const TODAIJI_CHECKED_ISO = "2026-11-29";
const TODAIJI_URL = "https://www.todaiji.or.jp/en/information/haikan/";

const tourRows = [
  {
    tour: "Sagano railway, Nara Park & Fushimi Inari",
    covers: "Arashiyama with the Sagano scenic railway, the bamboo grove, Nara Park deer and the Fushimi Inari torii gates",
    length: "Full day from Osaka",
    best: "The scenic railway, which the other tours skip",
    url: kyotoNaraArashiyamaTour.url,
  },
  {
    tour: "Arashiyama, Kinkaku-ji & Nara Todai-ji",
    covers: "Arashiyama, the Golden Pavilion and the Great Buddha Hall at Todai-ji, with an English-speaking guide",
    length: "Listed at 8 hr 55 min – 9 hr 05 min",
    best: "The one that actually goes inside Todai-ji",
    url: arashiyamaNaraTodaijiTour.url,
  },
  {
    tour: "Kiyomizu-dera, Fushimi Inari & Nara Park",
    covers: "The eastern Kyoto temple district paired with Fushimi Inari and Nara Park",
    length: "Full day, departs Osaka or Kyoto",
    best: "Temples over gardens; flexible departure city",
    url: kyotoNaraKiyomizuTour.url,
  },
  {
    tour: "Kyoto, Nara & Uji world heritage",
    covers: "Adds Uji — Byodo-in and the matcha street — to Nara Park and Fushimi Inari",
    length: "Full day from Osaka",
    best: "Three cities in one day",
    url: kyotoNaraUjiTour.url,
  },
];

const todaijiRows = [
  { ticket: "What most tour guests need: Daibutsuden (Great Buddha Hall), adult", price: "¥800" },
  { ticket: "Daibutsuden, ages 6–12", price: "¥400" },
  { ticket: "Combined pass: Daibutsuden + Museum, adult", price: "¥1,200" },
  { ticket: "Combined pass, ages 6–12", price: "¥600" },
  { ticket: "Daibutsuden hours, April–October", price: "7:30–17:30" },
  { ticket: "Daibutsuden hours, November–March", price: "8:00–17:00" },
];

const whoFor = [
  {
    title: "Take the tour if…",
    desc: "You have one day and want Kyoto and Nara both in it. Doing that independently from Osaka means two separate rail trips on two different operators, plus local buses at each end. A coach tour removes all of that and the guiding comes with it.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="11" rx="2" />
        <circle cx="7.5" cy="18.5" r="1.5" />
        <circle cx="16.5" cy="18.5" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Go independently if…",
    desc: "You would rather do one city properly. Kyoto alone fills several days and Nara is a comfortable half-day from Osaka on the Kintetsu or JR Nara lines. Two cities in nine hours is a highlights reel, and it is honest to say so.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
  {
    title: "Check what the entry fees cover…",
    desc: "Tours differ on whether temple admissions are included. Todai-ji's Great Buddha Hall is ¥800 for an adult, and Kinkaku-ji and Kiyomizu-dera charge separately too. A cheaper tour that excludes them is not necessarily cheaper.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="12" rx="2" />
        <path d="M7 7V5a5 5 0 0 1 10 0v2" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Decide which Kyoto you want",
    desc: "The tours split roughly into an Arashiyama itinerary — bamboo grove, the Sagano scenic railway, sometimes Kinkaku-ji — and an eastern-Kyoto one around Kiyomizu-dera. Both usually finish at Fushimi Inari. Pick the half of Kyoto you would rather see, because you will not get both.",
  },
  {
    title: "Check whether the tour enters Todai-ji",
    desc: `Nara Park is free to walk through and the deer are the photograph most people come for, but the Great Buddha itself sits inside the Daibutsuden, which charges ¥800 for an adult and ¥400 for ages 6–12. Some tours include that admission, some stop at the park. Prices checked ${TODAIJI_CHECKED}.`,
  },
  {
    title: "Mind the Daibutsuden's closing time",
    desc: `The Great Buddha Hall closes at 17:30 from April to October and at 17:00 from November to March. A late-running tour on a short winter day can arrive after the doors shut, which is worth asking about if Todai-ji is your reason for going. Checked ${TODAIJI_CHECKED}.`,
  },
  {
    title: "Confirm the departure point and the length of the day",
    desc: "These are long days — one of the listings here runs 8 hr 55 min to 9 hr 05 min — and most depart from central Osaka in the morning. Several also allow a Kyoto departure, which is worth taking if you are already staying there.",
  },
  {
    title: "Book in English on a card that works",
    desc: "Klook checks out in English and takes foreign cards, and the listings carry the itinerary in full so you can see which stops and admissions are included before you pay.",
  },
];

const faqItems = [
  {
    q: "Can you do Kyoto and Nara in one day from Osaka?",
    a: "On a tour, yes — and that is largely what these tours exist for. Osaka sits between the two, so a coach can take in a slice of Kyoto and Nara Park in a single day of around nine hours. Doing it independently is harder than it looks: Kyoto and Nara are on different railway lines from Osaka, and you would be making two separate out-and-back trips with local buses at each end. What you cannot do in one day is see either city properly.",
  },
  {
    q: "How long is a Kyoto and Nara day tour from Osaka?",
    a: `Expect a full day. One of the listings here is given as 8 hr 55 min to 9 hr 05 min, and the others describe a full-day itinerary departing central Osaka in the morning. Several offer a Kyoto departure as an alternative, which saves an hour or so if you are already staying in Kyoto. Durations as listed on ${CHECKED}.`,
  },
  {
    q: "Which Kyoto and Nara tour package from Osaka should I pick?",
    a: "For most first-timers, the Arashiyama, Kinkaku-ji and Nara Todai-ji tour, because it is the one of the four that goes inside the Great Buddha Hall. If you want the Sagano scenic railway through the Hozugawa valley, take the Sagano railway tour; for eastern Kyoto around Kiyomizu-dera, take the Kiyomizu-dera tour; and to add Uji with Byodo-in, take the three-city tour at the cost of less time anywhere.",
  },
  {
    q: "How much is admission to Todai-ji in Nara?",
    a: `The Great Buddha Hall (Daibutsuden) is ¥800 for an adult and ¥400 for ages 6–12, open 7:30–17:30 from April to October and 8:00–17:00 from November to March. A combined pass covering the Daibutsuden and the Todaiji Museum is ¥1,200 for an adult and ¥600 for ages 6–12. Nara Park itself, including the deer, is free to walk through. Read off Todai-ji's official site on ${TODAIJI_CHECKED}.`,
  },
  {
    q: "Are temple entry fees included in these tours?",
    a: "It varies by listing, and it is the detail most worth checking before you compare prices. Fushimi Inari and Nara Park are free, so no tour charges for them. Todai-ji's Great Buddha Hall (¥800 adult), Kinkaku-ji and Kiyomizu-dera all have their own admissions, and some tours include them while others leave you to pay at the gate. Read the inclusions on the listing rather than assuming.",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated("/guides/attractions/kyoto-nara-day-tour-from-osaka") },
});

// Positioning (10 Nov 2026): this page compares guided tours. Doing Nara alone by train is
// /guides/attractions/nara-day-trip — keep the two titles and openings apart.
// 29 Nov 2026 (C01): the task asked for "Price & Route" in the title, but tour prices are not
// printed on this page (Klook answers automated reads with 403), so the title leads with the
// day length instead.
const TITLE = "Kyoto and Nara Day Tour from Osaka (2026): 9 Hours & Route";
const DESC =
  "Kyoto and Nara day tour from Osaka: about 9 hours via Arashiyama or Kiyomizu-dera, Nara Park and Fushimi Inari. Todai-ji is ¥800 (8:00–17:00 in winter).";

export default function KyotoNaraDayTourFromOsakaPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/kyoto-nara-day-tour-from-osaka" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/kyoto-nara-day-tour-from-osaka" />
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
              route: "/guides/attractions/kyoto-nara-day-tour-from-osaka",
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
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Kyoto and Nara Day Tour From Osaka",
                  item: "https://www.japan-travel-kit.com/guides/attractions/kyoto-nara-day-tour-from-osaka",
                },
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
          <span className={styles.breadCurrent}>Kyoto &amp; Nara Day Tour From Osaka</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Kyoto and Nara Day Tour from Osaka (2026): <br />9-Hour Route, Stops &amp; Entry Fees
          </h1>
          <p className={styles.heroSubtitle}>
            Four guided coach tours that do Kyoto and Nara in one day from Osaka, compared. A typical one leaves central Osaka in the morning, takes in Arashiyama or
            Kiyomizu-dera in Kyoto, the deer at Nara Park and usually finishes at Fushimi Inari. Expect a full
            day: one Klook listing gives 8 hr 55 min to 9 hr 05 min (as listed on {CHECKED}).
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Four itineraries compared", "Official Todai-ji prices"].map((t) => (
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

        {/* Opening answer (18 Nov 2026; route and winter hours added 29 Nov). */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>
              A Kyoto and Nara day tour from Osaka fits both cities into one day of about 9 hours: the Klook
              Arashiyama, Kinkaku-ji and Nara Todai-ji tour is listed at 8 hr 55 min to 9 hr 05 min, leaving
              central Osaka in the morning.
            </strong>{" "}
            The route runs Arashiyama or Kiyomizu-dera in Kyoto, the free deer park in Nara, and usually ends at
            Fushimi Inari. Todai-ji&apos;s Great Buddha Hall costs ¥800 for an adult if the tour goes inside and
            is open 8:00–17:00 from November to March. Tour prices change by date on Klook, so open a listing
            for the price on yours.
          </p>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>What Route Does a Kyoto and Nara Day Tour from Osaka Take?</h2>
          <p className={styles.bodyText}>
            Osaka in the morning, a Kyoto stop (Arashiyama and Kinkaku-ji, or Kiyomizu-dera), Nara Park and
            Todai-ji, then Fushimi Inari on the way back. Of the four tours compared here, the Arashiyama,
            Kinkaku-ji and Nara Todai-ji itinerary is the only one that goes inside the Great Buddha Hall; pick
            the Sagano railway or Uji tour only if those stops matter more to you.
          </p>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>Can You Do Kyoto and Nara in One Day from Osaka?</h2>
          <p className={styles.bodyText}>
            Yes on a tour: Osaka sits between the two, so a coach covers a slice of Kyoto and Nara Park in about 9
            hours. On your own it means two separate out-and-back rail trips on different railway lines,
            plus local buses at each end. Either
            way, each city gets a few hours rather than a full day.
          </p>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>How Long Is a Kyoto and Nara Day Tour from Osaka?</h2>
          <p className={styles.bodyText}>
            A full day. One of the four listings compared here is given as 8 hr 55 min to 9 hr 05 min, and the
            others describe a full-day itinerary leaving central Osaka in the morning (as listed on {CHECKED}).
            From November to March, Todai-ji&apos;s Great Buddha Hall shuts at 17:00 rather than 17:30, so check
            when a winter tour reaches Nara.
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
                <p className={styles.verdictStatLabel}>Day length</p>
                <p className={styles.verdictStatValue}>About 9 hours</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Usual finish</p>
                <p className={styles.verdictStatValue}>Fushimi Inari</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Todai-ji entry</p>
                <p className={styles.verdictStatValue}>¥800 adult</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Nara Park</p>
                <p className={styles.verdictStatValue}>Free</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> all four itineraries give you a slice of Kyoto plus Nara Park in about
              nine hours. Choose on which Kyoto you want — Arashiyama and the Sagano railway, or eastern Kyoto
              around Kiyomizu-dera — and on whether the tour actually goes inside Todai-ji, where the Great
              Buddha Hall charges ¥800 for an adult.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={kyotoNaraArashiyamaTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Kyoto &amp; Nara day tours on Klook →
              </KlookLink>
              <GygCompareButton slug="kyoto-nara-day-tour-from-osaka" listing={gygNaraFromOsaka} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>Why This Day Trip Works From Osaka</h2>
          <p className={styles.bodyText}>
            Osaka is the awkward middle of Kansai, and for once that is an advantage. Kyoto is about half an
            hour north and Nara about forty minutes east, on different railway lines — which means a day trip
            that visits both is two out-and-back journeys if you do it yourself, and one loop if a coach does
            it.
          </p>
          <p className={styles.bodyText}>
            That is the honest case for taking a tour here. The honest case against it is that neither city gets
            more than a few hours, and both deserve more. If you have the days, see them separately; if you have
            one day and want to have seen both, this is how.
          </p>
        </section>

        {/* Tour comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Four Kyoto &amp; Nara Itineraries</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Tour", "What it covers", "Length", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>Which to pick:</strong>{" "}
                      <KlookLink href={arashiyamaNaraTodaijiTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.tdLink}>
                        Arashiyama, Kinkaku-ji &amp; Nara Todai-ji
                      </KlookLink>
                    </td>
                    <td style={{ fontSize: "0.88rem" }}>The only one of the four that goes inside Todai-ji&apos;s Great Buddha Hall</td>
                    <td style={{ fontSize: "0.88rem" }}>8 hr 55 min – 9 hr 05 min</td>
                    <td style={{ fontSize: "0.88rem" }}>Most first-timers; choose the Sagano railway tour for scenery, the Uji tour for three cities</td>
                  </tr>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider}>
                        <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" className={styles.tdLink}>
                          {row.tour}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.length}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Contents and durations are as the Klook listings described them on {CHECKED}. No prices are quoted
            here: Klook prices change by date, so open a listing for the current price on your date.
          </p>
        </section>

        {/* Todai-ji admission */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Entry fees</span>
          <h2 className={styles.sectionTitle}>What Todai-ji Costs if the Tour Does Not Include It</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Nara Park is free and the deer cost nothing to look at, but the Great Buddha is inside a building
            with a ticket desk. These are Todai-ji&apos;s own published rates. If Nara alone is enough, a{" "}
            <Link href="/guides/attractions/nara-deer-park-tour">Nara deer park tour</Link> covers Todai-ji, the
            deer and Kasuga Taisha in an afternoon from Kyoto or Osaka.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket or hours", "Price / time"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {todaijiRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {TODAIJI_CHECKED_ISO}</strong>. Official page:{" "}
            <a href={TODAIJI_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>
              Todai-ji opening hours and admission fees (todaiji.or.jp)
            </a>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Hours matter as much as price on a tour day: the Great Buddha Hall closes at 17:30 from April to
            October and at 17:00 from November to March. On a short winter day, a tour that reaches Nara late
            can arrive after the doors have shut — worth asking about if Todai-ji is the reason you are going.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Read off Todai-ji&apos;s official site on {TODAIJI_CHECKED}. Subject to change — confirm before you go.
          </p>
        </section>

        {/* Who for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Tour or not</span>
          <h2 className={styles.sectionTitle}>Should You Take the Tour at All?</h2>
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
            If you decide to go under your own steam, our guides to{" "}
            <Link href="/guides/transport/osaka-transportation">getting around Osaka</Link> and{" "}
            <Link href="/guides/transport/kyoto-transportation">getting around Kyoto</Link> cover the lines and
            passes, and <Link href="/guides/transport/tokyo-to-kyoto">Tokyo to Kyoto</Link> handles the long leg
            if you are coming from further east. For the Osaka Metro rides at either end of the day, the{" "}
            <Link href="/guides/transport/osaka-metro-pass">Osaka Metro Pass price breakdown</Link> shows whether a
            day pass beats paying per ride.
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How to Pick and Book</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Weighing a rail pass for the wider trip? The{" "}
            <Link href="/guides/transport/jr-pass-guide">JR Pass guide</Link> works through the break-even, and
            notes that a Kansai-only itinerary rarely justifies one. For Kyoto and Nara by JR without a tour,
            the{" "}
            <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> is the regional
            option: ¥2,700 for 1 day, covering the JR lines Osaka–Kyoto, Kyoto–Nara and the HARUKA from
            Kansai Airport, but not the Kintetsu. It is still on sale as a WEST QR ticket on your phone; only the
            paper version ended, on 30 September 2026.
          </p>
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

        <KlookTourPicks
          heading="The Itineraries Compared Above"
          intro="All four depart Osaka and pair a slice of Kyoto with Nara Park. Open a listing to check the price, the departure point and which admissions are included."
          tours={[kyotoNaraArashiyamaTour, arashiyamaNaraTodaijiTour, kyotoNaraKiyomizuTour, kyotoNaraUjiTour]}
        />

        {/* A second set of operators for the same two cities. The four itineraries
            compared above, and the Todai-ji admission figure, are unchanged. */}
        <GygCompare
          slug="kyoto-nara-day-tour-from-osaka"
          heading="The Same Day Out on GetYourGuide"
          intro="This is a seat on a coach on a particular morning, which means the itinerary you picked above may simply be full on your date. GetYourGuide runs a different set of operators over the same ground — including private cars with a driver, if a fixed timetable is the part you did not want."
          listings={[gygNaraFromOsaka, gygKyotoDayTrips]}
        />

        <p className={styles.bodyText}>
          Would rather go without a tour? Our <Link href="/guides/attractions/nara-day-trip">Nara day trip from Kyoto or Osaka</Link> guide covers the trains, about 34 minutes on Kintetsu, and what Todai-ji costs. Doing Osaka, Nara and Kyoto by train in one day is the trip where the <Link href="/guides/transport/kintetsu-rail-pass">Kintetsu Rail Pass</Link> pays for itself, and the <Link href="/guides/transport/kintetsu-rail-pass#map">Kintetsu Rail Pass map</Link> shows which lines and Nara buses each version covers.Staying the night in Kyoto instead? A <Link href="/guides/attractions/gion-night-walking-tour">Gion night walking tour</Link> fills the evening after the coach drops you. For a longer coach day south of Osaka, the <Link href="/guides/attractions/kumano-kodo-tour">Kumano Kodo tour</Link> guide compares the pilgrimage-road day trips.
        </p>

        <EsimCtaBottom />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 5 Nov 2026: the shrine as a guided walk, with the hike time and trains. */}
            <Link href="/guides/attractions/fushimi-inari-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h16M6 11h12M8 7v14M16 7v14" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Fushimi Inari Tour 2026: Hike Time, Hours &amp; Best Time</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 3 Nov 2026 (jtk-20261103-06): the do-it-yourself alternative to a coach day — JR Osaka–Kyoto–Nara on one pass. */}
            <Link href="/guides/attractions/kansai-area-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Kansai Area Pass (2026): Price, Coverage &amp; Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/himeji-castle-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V9l3-2 4 2 4-2 3 2v12" />
                  <path d="M10 21v-5h4v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Himeji Castle Day Trip (2026): ¥2,500 Admission, and Times From Osaka &amp; Kyoto</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/sagano-romantic-train-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sagano Romantic Train Tickets: Winter Closure Dec 30–Feb 28</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/arima-onsen-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 14h14v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
                  <path d="M9 10c0-2 1.5-2.5 1.5-4.5M14 10c0-2 1.5-2.5 1.5-4.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Arima Onsen Day Trip (2026): From Osaka or Kobe, and What the Baths Cost</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/osaka-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Getting Around Osaka (2026): Subway, Trains &amp; IC Cards Explained</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/kyoto-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="11" rx="2" />
                  <circle cx="7.5" cy="18.5" r="1.5" />
                  <circle cx="16.5" cy="18.5" r="1.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Transportation (2026): Routes to Each Sight &amp; Fares</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/usj-tickets-express-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Universal Studios Japan Tickets &amp; Express Pass (2026): What to Buy</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 16V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <path d="M6 20l2-4M18 20l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Kyoto (2026): Cheapest &amp; Fastest Ways to Get There</p>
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
            <h2 className={styles.ctaBannerTitle}>Two cities, one coach, nine hours</h2>
            <p className={styles.ctaBannerDesc}>
              Pick the itinerary that covers the half of Kyoto you want, and check whether Todai-ji&apos;s ¥800
              admission is in the price. Klook checks out in English and takes foreign cards.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={kyotoNaraArashiyamaTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View Kyoto &amp; Nara day tours on Klook →
              </KlookLink>
              <GygCompareButton slug="kyoto-nara-day-tour-from-osaka" listing={gygNaraFromOsaka} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
