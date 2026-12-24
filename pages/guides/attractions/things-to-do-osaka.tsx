import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import CityGuideIndex from "../../../components/CityGuideIndex";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { osakaAmazingPass, kyotoNaraArashiyamaTour } from "../../../lib/klook-links";
import GygCompare from "../../../components/GygCompare";
import { gygNaraFromOsaka, gygOsaka } from "../../../lib/gyg-links";
import { articleJsonLd } from "../../../lib/structured-data";
import { priceById } from "../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

// Osaka Amazing Pass prices read off the official site, osp.osaka-info.jp, on 19 Oct 2026.
// Individual attraction admissions are deliberately absent — most of the included venues
// price by date, so a fixed figure would be wrong as often as right.
// Osaka Amazing Pass prices: re-read 9 Nov 2026 on osaka-amazing-pass.com/en (¥3,500 / ¥5,000).
const CHECKED = "9 November 2026";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const faqItems = [
  {
    q: "Is the Osaka Amazing Pass worth it?",
    a: `For a day of city sightseeing, usually yes. The pass is ¥3,500 for one day and ¥5,000 for two, with unlimited city trains and buses and free entry to about 40 facilities; three paid stops such as Osaka Castle (¥1,200), the Umeda deck before 15:00 (¥2,000) and the Tombori cruise (¥2,000) clear it. Prices read off the official site on ${CHECKED}; the timed itineraries and the full list are in our Osaka Amazing Pass guide.`,
  },
  {
    q: "What does the Osaka Amazing Pass not cover?",
    a: "The two attractions most visitors assume it does: Universal Studios Japan and the Osaka Aquarium Kaiyukan. Neither is included, and both are among the most expensive things to do in the city, so a trip built around them gets no help from the pass at all. That is the single most useful thing to know before buying — see our Osaka Amazing Pass guide for the full inclusion list.",
  },
  {
    q: "How many days do I need in Osaka?",
    a: "Two, and they divide cleanly. One day for the city — Osaka Castle, Dotonbori, Shinsekai and the markets — which is the day the Amazing Pass earns its price. One day for a big single attraction: Universal Studios Japan or the Kaiyukan, neither of which the pass covers, so leave it unused that day rather than buying a 2-day version you half-waste. Add a third for Nara if the deer appeal.",
  },
  {
    q: "What should I eat in Osaka?",
    a: "Osaka is Japan's street-food capital, and Dotonbori is where to graze: takoyaki and okonomiyaki are the local icons, with kushikatsu skewers the speciality of Shinsekai. The Kuromon Ichiba market and the streets around Namba are the places to work through it at your own pace. None of this needs booking — it is the opposite of a timed-entry city.",
  },
  {
    q: "Is Osaka a good base for the rest of Kansai?",
    a: "It is the best one, mainly because of what is reachable in under an hour. Nara is a short train ride for the deer park and Todai-ji; Kyoto is close enough that most guided Kyoto day tours offer an Osaka departure; Hiroshima and Miyajima are about 90 minutes by shinkansen. Hotel rates in Osaka also tend to compare well with Kyoto in peak season.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/things-to-do-osaka") } });

export default function ThingsToDoOsakaPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>Things to Do in Osaka (2026): Where the Pass Pays</title>
        <meta
          name="description"
          content="Things to do in Osaka in 2026: the ¥3,500-a-day Amazing Pass covers Osaka Castle, the Umeda Sky deck and the river cruise — but not USJ or the Kaiyukan."
        />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/things-to-do-osaka" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Things to Do in Osaka (2026): Where the Pass Pays" />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/things-to-do-osaka" />
        <meta property="og:description" content="Things to do in Osaka in 2026: the ¥3,500-a-day Amazing Pass covers Osaka Castle, the Umeda Sky deck and the river cruise — but not USJ or the Kaiyukan." />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Things to Do in Osaka (2026): Where the Pass Pays" />
        <meta name="twitter:description" content="Things to do in Osaka in 2026: the ¥3,500-a-day Amazing Pass covers Osaka Castle, the Umeda Sky deck and the river cruise — but not USJ or the Kaiyukan." />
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
              route: "/guides/attractions/things-to-do-osaka",
              headline: "Things to Do in Osaka (2026): Where the Pass Pays",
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
                { "@type": "ListItem", position: 4, name: "Things to Do in Osaka", item: "https://www.japan-travel-kit.com/guides/attractions/things-to-do-osaka" },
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
          <span className={styles.breadCurrent}>Things to Do in Osaka</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Things to Do in Osaka (2026): <br />Where the Pass Pays &amp; Where It Doesn&apos;t
          </h1>
          <p className={styles.heroSubtitle}>
            Osaka is the one Japanese city where a sightseeing pass genuinely pays — with two large
            exceptions that happen to be the reasons most people come.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official pass prices", "What's excluded"].map((t) => (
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
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>Osaka Is a Pass City, With One Big Exception</h2>
          <p className={styles.bodyText}>
            Osaka is unusual among Japanese cities in that a sightseeing pass genuinely pays. Its attractions
            are individually cheap, there are a lot of them, and they are scattered across a subway network
            you will ride all day — which is exactly the shape the{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" style={linkStyle}>Osaka Amazing Pass</Link> is built for. At ¥3,500
            for one day (¥5,000 for two) it covers the transport plus free entry to about 40 facilities, and
            three paid stops gets you there. Prices checked {CHECKED} on the official site. Which sights are on
            it, and what a day in Kita or Minami saves, is in the{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" style={linkStyle}>Osaka Amazing Pass free attractions</Link>{" "}
            table: ¥8,020 of admissions and subway rides around Umeda and the castle, ¥6,620 around Tennoji and Namba,
            for the ¥3,500 pass (official list, 6 December 2026).
          </p>
          <p className={styles.bodyText}>
            The exception is the reason most people come. Universal Studios Japan is not on the pass, and
            neither is the Kaiyukan aquarium — the two most expensive things in the city. So the sensible shape
            for an Osaka trip is one pass day for the city and one unpassed day for whichever blockbuster you
            came for. With only <Link href="/guides/attractions/osaka-1-day-itinerary" style={linkStyle}>one day in Osaka</Link>,
            the pass day is the one to keep: the castle, Dotonbori and Shinsekai on a timed route.
          </p>
        </section>

        {/* Castle & Dotonbori */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The icons</span>
          <h2 className={styles.sectionTitle}>Osaka Castle &amp; Dotonbori</h2>
          <p className={styles.bodyText}>
            <strong>Osaka Castle</strong> is the city&apos;s landmark — a reconstructed keep in a moated park,
            with a museum inside and city views from the top — and it is one of the headline inclusions on the
            <Link href="/guides/attractions/osaka-attractions-pass" style={linkStyle}>Osaka Amazing Pass</Link>{" "}
            (¥3,500 a day, 41 free attractions), so on a pass day it costs you nothing extra. Without the pass the main tower is
            ¥1,200 at the window, with no reservations or time slots — the hours, the year-end closure and
            the other paid facilities inside the walls are in our guide to{" "}
            <Link href="/guides/attractions/osaka-castle-tickets" style={linkStyle}>Osaka Castle tickets</Link>.
            After dark, head to{" "}
            <strong>Dotonbori</strong>, the neon-soaked canal district famous for the running Glico sign and
            wall-to-wall street food. The Tombori River Cruise that runs through it is on the pass too, which
            is the kind of thing that quietly makes the maths work: without a pass it is ¥2,000 for about 20
            minutes, with boats every half hour from 11:00 to 21:00 — fares, the pier and the cheaper rival
            boat are in our{" "}
            <Link href="/guides/attractions/dotonbori-river-cruise" style={linkStyle}>Dotonbori River Cruise guide</Link>.
          </p>
          <p className={styles.bodyText}>
            Dotonbori can also be seen from the road: street go-kart tours from Street Kart Osaka, Akiba Kart,
            Monkey Kart and Future Kart drive past the Glico sign and through Namba, starting from ¥7,000 per person
            for about an hour, and every driver needs a 1949 Geneva International Driving Permit. The four companies
            are compared by start point, route and licence rules in the{" "}
            <Link href="/guides/attractions/osaka-go-kart" style={linkStyle}>Osaka go kart</Link> guide.
          </p>
        </section>

        {/* USJ & Kaiyukan */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Big attractions</span>
          <h2 className={styles.sectionTitle}>Universal Studios Japan &amp; the Kaiyukan</h2>
          <p className={styles.bodyText}>
            <strong>Universal Studios Japan</strong> is the region&apos;s blockbuster theme park, home to Super
            Nintendo World and a roster of major rides — it needs online tickets and, for some areas, timed entry,
            so plan ahead with our{" "}
            <Link href="/guides/attractions/usj-tickets-express-pass" style={linkStyle}>Universal Studios Japan Express Pass guide</Link>.
            For a night by the gates, our guide to{" "}
            <Link href="/guides/attractions/usj-hotels" style={linkStyle}>hotels near Universal Studios Japan</Link>{" "}
            compares the seven official hotels, from The Park Front Hotel at the main gate to the Minion rooms at
            Hotel Universal Port. On the waterfront, the <strong>Kaiyukan</strong> is one of the world&apos;s great aquariums, built
            around a giant central tank with whale sharks — a superb option for families or a rainy day. Both
            of these are the attractions the Amazing Pass excludes, and both sell their own tickets, so treat
            whichever you choose as its own day and its own budget line. The price by age, the best time to go
            and the Tempozan pairings are in our{" "}
            <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={linkStyle}>Kaiyukan tickets</Link>{" "}
            guide.
          </p>
          <p className={styles.bodyText}>
            For the budget line itself: the Kaiyukan&apos;s own site prices an adult at {priceById("kaiyukan").adult}{" "}
            depending on the date, against {priceById("osakaCastle").adult} for Osaka Castle&apos;s main tower and{" "}
            {priceById("abenoHarukas").adult} for the Harukas 300 deck booked online. Those and the rest of Kansai —
            Himeji Castle, Nara, Kobe — are in our{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>Japan attraction ticket prices</Link> table,
            each with the date it was read, and the{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices#osaka-ticket-prices" style={linkStyle}>Osaka attraction ticket prices</Link>{" "}
            table there says which can be bought on the day and which must be booked ahead; the{" "}
            <Link href="/guides/attractions/himeji-castle-day-trip" style={linkStyle}>Himeji Castle day trip from Osaka</Link>{" "}
            is about an hour each way on the JR Special Rapid, for ¥2,500 admission. When Universal Studios Japan and the other timed tickets go on sale is
            in{" "}
            <Link href="/guides/attractions" style={linkStyle}>Japan attraction tickets to book in advance</Link>.
            For a hot-spring day out of Osaka, the{" "}
            <Link href="/guides/attractions/arima-onsen-day-trip" style={linkStyle}>Arima Onsen day trip guide</Link>{" "}
            covers the coach from Osaka or Sannomiya and the Kin no Yu and Gin no Yu bath prices, and the{" "}
            <Link href="/guides/attractions/kobe-beef-dinner" style={linkStyle}>Kobe beef dinner guide</Link> has
            restaurant prices and booking rules for the meal most Kobe days are built around. For the Sea of Japan
            coast, the{" "}
            <Link href="/guides/attractions/amanohashidate-ine-day-trip" style={linkStyle}>Amanohashidate day trip</Link>{" "}
            guide covers the 9–11 hour tours from Osaka or Kyoto and the Ine Funaya boathouses.
          </p>
        </section>

        {/* Umeda & Shinsekai */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Views &amp; old Osaka</span>
          <h2 className={styles.sectionTitle}>Umeda Sky Building &amp; Shinsekai</h2>
          <p className={styles.bodyText}>
            For the view, the <strong>Umeda Sky Building</strong>&apos;s Floating Garden Observatory links two
            towers with an open-air rooftop ring high above the north of the city — our{" "}
            <Link href="/guides/attractions/umeda-sky-building-tickets">Umeda Sky Building tickets guide</Link>{" "}
            has the entrance fee, the hours and the winter sunset times. For a complete change of mood,
            <strong> Shinsekai</strong> is a retro, slightly ramshackle quarter around the <strong>Tsutenkaku</strong>{" "}
            tower, packed with kushikatsu (deep-fried skewer) joints and a nostalgic, mid-century atmosphere. Round
            it off at the <strong>Kuromon Ichiba</strong> market and the buzzing streets of Namba — the reason
            our{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>where to stay in Osaka</Link>{" "}
            guide puts a first trip there rather than in Umeda. For an
            evening further south on the Midosuji Line, our{" "}
            <Link href="/guides/attractions/teamlab-botanical-garden-osaka-tickets" style={linkStyle}>teamLab Botanical Garden Osaka tickets</Link>{" "}
            guide has the ¥1,800 adult price and the 18:00–21:30 winter hours of the outdoor night exhibition
            in Nagai Botanical Garden.
          </p>
          <Stay22Map place="namba" />
        </section>

        {/* Passes & day trips */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Plan smarter</span>
          <h2 className={styles.sectionTitle}>The Pass, and Three Days Out</h2>
          <p className={styles.bodyText}>
            Our{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" style={linkStyle}>Osaka Amazing Pass</Link> price and break-even guide
            works through the ¥3,500 and ¥5,000 prices against what the inclusions are individually
            worth, and lists the exclusions in full. If the pass does not suit your days, our{" "}
            <Link href="/guides/transport/osaka-metro-pass" style={linkStyle}>Osaka Metro pass guide</Link>{" "}
            covers the transport-only options and{" "}
            <Link href="/guides/transport/osaka-transportation" style={linkStyle}>getting around Osaka</Link>{" "}
            covers the Midosuji Line and IC cards. Most of these sights sit along that one line, so the base
            matters less than you might think — our guide to{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>where to stay in Osaka</Link>{" "}
            compares Namba, Shinsaibashi and Umeda by the train to Kansai Airport and Shin-Osaka. On a day of free
            sights such as Dotonbori, Shinsekai and Kuromon Market, the{" "}
            <Link href="/guides/transport/osaka-metro-pass" style={linkStyle}>Osaka subway pass</Link>{" "}
            at ¥820 (¥620 at weekends) pays off from the fourth ¥240 ride. A Namba or Shinsaibashi base also
            puts you within walking distance of the main{" "}
            <Link href="/guides/attractions/osaka-go-kart" style={linkStyle}>Osaka go kart</Link> shop in
            Minami-Horie, 4 minutes from Yotsubashi Station.
          </p>
          <p className={styles.bodyText}>
            Osaka is the best base in Kansai for days out.{" "}
            An{" "}
            <Link href="/guides/attractions/nara-day-trip" style={linkStyle}>Osaka to Nara day trip</Link> is 37–38
            minutes on the Kintetsu Rapid Express from Namba (¥680), for the free deer park and Todai-ji&apos;s ¥800
            Great Buddha Hall. Most guided{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" style={linkStyle}>Kyoto and Nara day tours from Osaka</Link>{" "}
            (about 9 hours) depart from here, which saves the Kyoto hotel premium in peak season. And{" "}
            <Link href="/guides/attractions/hiroshima-miyajima-day-trip" style={linkStyle}>Hiroshima and Miyajima</Link>{" "}
            is about 90 minutes by shinkansen — a long day, but a single one. Doing the Kyoto, Nara and
            Himeji days yourself on JR, the{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link>{" "}
            (¥2,700 for 1 day, JR West) pays on a Himeji round trip from Osaka alone (¥1,460 each way), but
            not on a single Osaka–Kyoto return (¥580 each way).
          </p>
        </section>

        <BookingEsimCard lead="Osaka pass booked? Get mobile data before you land." />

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
          heading="The Osaka Day, Booked"
          intro="The pass that covers the city day, and the guided Kyoto-and-Nara day most visitors take from here. Open a listing for the current price on your date."
          tours={[osakaAmazingPass, kyotoNaraArashiyamaTour]}
        />

        {/* A second catalogue for the same city. The Amazing Pass prices above, read off
            the official site, are unchanged. */}
        <GygCompare
          slug="things-to-do-osaka"
          heading="A Second Catalogue for the Same City"
          intro="Two things on an Osaka trip genuinely sell out: a USJ date, and a seat on the Kyoto-and-Nara coach. GetYourGuide carries both, along with the Dotonbori cruises and the city walking tours — worth searching if a date above has gone. The Amazing Pass is an official city product and stays where it is."
          listings={[gygOsaka, gygNaraFromOsaka]}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For Mt. Koya as a day trip or overnight, the <Link href="/guides/transport/koyasan-world-heritage-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>Koyasan World Heritage Ticket</Link> guide covers Nankai&apos;s train-and-bus ticket from Namba.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For anime fans, <Link href="/guides/attractions/nijigen-no-mori-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nijigen no Mori</Link> on Awaji Island sells a ticket per attraction — NARUTO from ¥3,300.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Two more tickets: <Link href="/guides/attractions/spa-world-osaka-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Spa World Osaka tickets</Link> by Shinsekai (onsen ¥1,500, baths 10:00 to 8:45 next morning; no tattoos) and <Link href="/guides/attractions/nifrel-osaka-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>NIFREL</Link> at Expocity (¥2,400 for adults, 10:00–18:00 on December weekdays).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            With children, <Link href="/guides/attractions/kids-plaza-osaka-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kids Plaza Osaka</Link> at Ogimachi is ¥1,500 for adults, and <Link href="/guides/attractions/hirakata-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Hirakata Park</Link> on the Keihan line is ¥5,300 with the Free Pass.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For an onsen evening by Osaka Bay, <Link href="/guides/attractions/solaniwa-onsen-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Solaniwa Onsen</Link> is ¥2,310–3,630 for adults depending on the date, open to 11 p.m.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            With children, <Link href="/guides/attractions/legoland-discovery-center-osaka-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>LEGOLAND Discovery Center Osaka</Link> at Tempozan is ¥2,900–3,300 online per person aged 3 and over; adults need a child with them.
          </p>
        </section>
        <EsimCtaBottom />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 10 Nov 2026: three days in Osaka, with USJ and a Nara or Kobe day. */}
            <Link href="/guides/attractions/osaka-3-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka 3 Day Itinerary (2026): Day by Day, and What to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 6 Nov 2026: the Kii Mountains pilgrimage road, as a day from Osaka or a two-day walk. */}
            <Link href="/guides/attractions/kumano-kodo-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kumano Kodo Tour (2026): Day Trips, the Nakahechi and How Far You Walk</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 4 Nov 2026: the rail pass guide for this route. */}
            <Link href="/guides/transport/kintetsu-rail-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kintetsu Rail Pass 2026: 1, 2, 5-Day Prices & Is It Worth It</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M9 9h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka to Hiroshima Shinkansen (2026): Time and Price</p>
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
            <Link href="/guides/attractions/osaka-food-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3v8a6 6 0 0 0 12 0V3" />
                  <path d="M12 17v4M9 21h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Food Tour (2026): Which One to Book, Times and What You Eat</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-2-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka 2 Day Itinerary (2026): Day by Day, and What to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kobe-day-trip-from-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kobe Day Trip from Osaka (2026): Routes, the Beef and What Fits in a Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/where-to-stay-in-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Where to Stay in Osaka 2026: Namba vs Umeda vs Shin-Osaka</p>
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
            <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Kyoto Osaka Itinerary (2026): 7 Days in Japan, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-go-kart" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12h2l1-3h12l1 3h2" />
                  <path d="M5 12v5h14v-5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Go Kart 2026: 4 Companies, Price, License &amp; Route</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/dotonbori-river-cruise" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18l-2 4H5z" />
                  <path d="M5 17V9h14v8" />
                  <path d="M12 3v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Dotonbori River Cruise (2026): Price, Times, Pier and the Pass</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-castle-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 21V9l2-2 2 2V5l4-3 4 3v4l2-2 2 2v12z" />
                  <path d="M10 21v-5h4v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Castle Tickets (2026): Prices, Hours and What the Pass Covers</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/umeda-sky-building-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="6" width="5" height="15" />
                  <rect x="15" y="6" width="5" height="15" />
                  <path d="M4 6h16" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Umeda Sky Building Tickets (2026): Prices, Hours and the Best Time to Go</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12c3-4 7-6 11-6 3 0 5 1 7 3-2 2-4 3-7 3-4 0-8-2-11 0z" />
                  <circle cx="15" cy="9" r="0.8" fill="currentColor" stroke="none" />
                  <path d="M3 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kaiyukan Tickets: Adult ¥2,700–3,500, Child ¥1,400–1,800</p>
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
            <Link href="/guides/attractions/usj-tickets-express-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3a9 9 0 0 0 0 18M3 12h18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Universal Studios Japan Tickets &amp; Express Pass (2026): What to Buy</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-attractions-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h16M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2M4 7v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7" />
                  <path d="M9 11h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Amazing Pass 2026: Price, Free Attractions & Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/nara-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Nara Day Trip from Kyoto or Osaka: Route, Times & Costs 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/hiroshima-miyajima-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20h16" />
                  <path d="M7 20V9h10v11" />
                  <path d="M5 9h14" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hiroshima and Miyajima Day Trip (2026): Is One Day Enough?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Kyoto (2026): Temples, Timing &amp; What to Book</p>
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
                <p className={styles.relatedTitle}>Getting Around Osaka (2026): Metro, IC Cards &amp; Passes</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Every guide for this city, generated from the `city` field in lib/guides-*.ts. */}
        <CityGuideIndex city="osaka" exclude="/guides/attractions/things-to-do-osaka" />
      </div>
    </>
  );
}
