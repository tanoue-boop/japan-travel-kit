import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  nikkoCulturalDayTourUrl,
  nikkoPrivateDayTour,
  nikkoWorldHeritageDayTour,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
} from "../../../lib/klook-links";
import { nikkoPassTobu } from "../../../lib/klook-links-a35";
import type { GygListing } from "../../../lib/gyg-links";
import { GygCompareButton } from "../../../components/GygCompare";
import Stay22Button from "../../../components/Stay22Button";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

// CTA link — Klook affiliate redirect (tracking link, listing confirmed live 19 Oct 2026).
// The URL itself now lives in lib/klook-links.ts, so the attraction ticket price
// table can link the same listing instead of minting a second link to it.
const NIKKO_TOUR_URL = nikkoCulturalDayTourUrl;

// Toshogu admission and hours read off toshogu.jp; NIKKO PASS prices and coverage off
// tobu.co.jp/en/ticket/nikko/all.html. Tour duration as the Klook listing describes it.
// All checked 19 Oct 2026 and re-read 23 Dec 2026 (R03, below). No tour price is quoted —
// Klook answers automated reads of its product pages with HTTP 403.
const CHECKED = "23 December 2026";

// ---------------------------------------------------------------------------
// R03 (23 Dec 2026): figures read by node fetch / pdfjs on 23 Dec 2026.
//   Tobu fares — tobu.co.jp/pdf/transit_fare/spacia_nikko.pdf (regular season), _busy.pdf and
//     _low.pdf: Asakusa–Tobu-Nikko fare ¥1,400; Kegon / Revaty limited express charge ¥1,650
//     regular, ¥1,850 peak, ¥1,450 off-peak (seasonal_calendar.pdf: ±¥200).
//   SPACIA X — tobu.co.jp/spaciax/guide/: regular-season fare table image, Asakusa–Tobu-Nikko
//     standard seat ¥1,940, premium seat ¥2,520; timetable down 7:50 / 9:00 / 10:00 / 15:00
//     reaching Tobu-Nikko (1h49–1h50), up 10:20 / 11:55 / 12:55 / 17:44 from Tobu-Nikko.
//   JR Shinjuku through train — tobu.co.jp/pdf/transit_fare/spacia_JR.pdf: JR Shinjuku–Tobu-Nikko
//     fare ¥2,040 + charge ¥2,100 (no seasonal change on JR through trains); Tobu's English access
//     page gives about 2 hours; JR East's media article (media.jreast.co.jp/articles/5389) names
//     SPACIA Nikko No. 1 leaving Shinjuku at 9:34.
//   JR via Utsunomiya — eki-net pr_tohoku_hokkaido_hayate_normal.pdf (purchases from 14 Mar 2026):
//     Tokyo–Utsunomiya e-ticket, reserved, regular season ¥4,930 (¥2,090 fare + ¥2,840 charge).
//   Tobu Bus — tobu-bus.com/pc/area/nikko/: from JR/Tobu Nikko Station, Shinkyo ¥220,
//     Nishisando Iriguchi ¥350, Chuzenji Onsen ¥1,250; winter timetable 1 Dec 2026–31 Mar 2027
//     (nikko_timetable_winter_en.pdf): station → Chuzenji-onsen 45 min, Chuzenji-onsen → station
//     36 min; e.g. 11:05 → 11:50 up, 13:35 → Nishisando 14:02 down.
//   NIKKO PASS — tobu.co.jp/en/ticket/nikko-pass/: World Heritage Area ¥3,000 (2 days), All Area
//     ¥8,000 (4 days), neither includes the limited express ticket or shrine admission.
//   Toshogu — toshogu.jp/pages/25/: adult ¥1,600; 9:00–16:00 from 1 Nov to 31 Mar, entry ends
//     30 minutes before closing.
//   Sunset — NAOJ koyomi, Utsunomiya, December 2026: 16:25–16:34.
// ---------------------------------------------------------------------------
const R03_CHECKED = "23 December 2026";
const TOBU_FARE_PDF = "https://www.tobu.co.jp/pdf/transit_fare/spacia_nikko.pdf";
const TOBU_SEASON_PDF = "https://www.tobu.co.jp/railway/special_express/transit_fare/seasonal_calendar.pdf";
const SPACIA_X_URL = "https://www.tobu.co.jp/spaciax/guide/";
const TOBU_JR_PDF = "https://www.tobu.co.jp/pdf/transit_fare/spacia_JR.pdf";
const EKINET_PDF = "https://www.eki-net.com/top/e-ticket/pdf/pr_tohoku_hokkaido_hayate_normal.pdf";
const TOBU_BUS_URL = "https://www.tobu-bus.com/pc/area/nikko/";
const TOBU_BUS_WINTER_PDF = "https://www.tobu-bus.com/pc/area/pdf/nikko_timetable_winter_en.pdf";
const NIKKO_PASS_URL = "https://www.tobu.co.jp/en/ticket/nikko-pass/";
const TOSHOGU_URL = "https://www.toshogu.jp/pages/25/";
const NAOJ_URL = "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s0912.html";

/** GetYourGuide: a Nikko day trip from Tokyo, confirmed as a live search-indexed product page on 23 Dec 2026. */
const gygNikkoDayTrip: GygListing = {
  title: "Nikko World Heritage & Nature Day Trip from Tokyo",
  what: "A GetYourGuide day trip from Tokyo to the Nikko shrines and the waterfalls",
  url: "https://www.getyourguide.com/nikko-l89510/nikko-heritage-nature-day-trip-from-tokyo-t605755/",
};

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** Tokyo → Nikko, one way, adult. First row is the answer. */
const routeRows = [
  {
    route: "Best for a day trip: Tobu limited express (Revaty or Kegon), Asakusa → Tobu-Nikko",
    time: "About 1 h 50 min",
    fare: "¥3,050 (¥1,400 fare + ¥1,650 charge)",
    trains: "Several a day; SPACIA X adds 4 more (below)",
    booking: "Reserved seats only — buy the limited express ticket online up to 1 month ahead or at the station",
  },
  {
    route: "Tobu SPACIA X, Asakusa → Tobu-Nikko",
    time: "1 h 49–50 min",
    fare: "¥3,340 standard seat (¥1,940 charge); ¥3,920 premium seat",
    trains: "4 a day to Tobu-Nikko: 7:50, 9:00, 10:00, 15:00; back 10:20, 11:55, 12:55, 17:44",
    booking: "Reserved seats only",
  },
  {
    route: "Tobu local and rapid trains, Asakusa → Tobu-Nikko",
    time: "Longer than the limited express",
    fare: "¥1,400",
    trains: "Check Tobu's route search for the day",
    booking: "No seat ticket; IC card (PASMO / Suica) accepted",
  },
  {
    route: "JR–Tobu through limited express SPACIA Nikko, JR Shinjuku → Tobu-Nikko",
    time: "About 2 h",
    fare: "¥4,140 (¥2,040 fare + ¥2,100 charge)",
    trains: "1 a day to Tobu-Nikko (Shinjuku 9:34)",
    booking: "Reserved; sold by JR (eki-net), not on Tobu's ticket site. Covered by the JR Tokyo Wide Pass",
  },
  {
    route: "JR: Tohoku Shinkansen to Utsunomiya, then the JR Nikko Line to Nikko",
    time: "Depends on the connection at Utsunomiya",
    fare: "¥4,930 to Utsunomiya (shinkansen e-ticket, reserved) + the Nikko Line fare",
    trains: "Shinkansen and Nikko Line run through the day",
    booking: "Covered by the Japan Rail Pass and JR East passes",
  },
  {
    route: "Guided day tour from Tokyo (coach or private car)",
    time: "About 10–12 h door to door",
    fare: "See the listing for your date",
    trains: "Departure days on the listing",
    booking: "Book ahead; hotel pickup or a meeting point in Tokyo, depending on the tour",
  },
];

/** Day-trip budget, one adult, regular season, Asakusa round trip. First row is the answer. */
const costRows = [
  {
    plan: "Cheapest for Toshogu + Lake Chuzenji in one day: single tickets",
    parts: "Limited express ¥6,100 return + Tobu Bus up to ¥2,500 + Toshogu ¥1,600",
    total: "Up to ¥10,200",
  },
  {
    plan: "Same day on the NIKKO PASS all area",
    parts: "Pass ¥8,000 + limited express charges ¥3,300 + Toshogu ¥1,600",
    total: "¥12,900",
  },
  {
    plan: "Toshogu only (no lake), single tickets",
    parts: "Limited express ¥6,100 return + bus to Nishisando ¥700 return + Toshogu ¥1,600",
    total: "¥8,400",
  },
  {
    plan: "Toshogu only, NIKKO PASS world heritage area",
    parts: "Pass ¥3,000 + limited express charges ¥3,300 + Toshogu ¥1,600",
    total: "¥7,900",
  },
  {
    plan: "Guided day tour from Tokyo",
    parts: "Transport from Tokyo, guide and the stops on the listing; check whether Toshogu entry is included",
    total: "See the listing",
  },
];

/** Winter one-day plan on official timetables (Tobu SPACIA X, Tobu Bus winter timetable). */
const planRows = [
  { time: "9:00", what: "SPACIA X No. 3 from Asakusa (Revaty / Kegon also run in the morning)", note: "Arrive Tobu-Nikko 10:50" },
  { time: "11:05", what: "Tobu Bus from Tobu-Nikko Station up the Irohazaka road", note: "Chuzenji-onsen 11:50 · ¥1,250" },
  { time: "11:50–13:30", what: "Kegon Falls (5 min walk from the bus stop), Lake Chuzenji, lunch", note: "Yuba (tofu skin) is the local dish" },
  { time: "13:35", what: "Bus down from Chuzenji-onsen", note: "Nishisando Iriguchi 14:02" },
  { time: "14:05–15:30", what: "Toshogu Shrine, then Rinnoji and Taiyuin if time allows", note: "Winter entry ends 15:30 · ¥1,600" },
  { time: "16:00", what: "Walk down past Shinkyo Bridge to the station, or take the bus (¥350)", note: "Sunset 16:25–16:34 in December" },
  { time: "17:44", what: "SPACIA X No. 12 from Tobu-Nikko (or an earlier Revaty / Kegon)", note: "Asakusa 19:35" },
];

const whoFor = [
  {
    title: "Do it yourself if…",
    desc: "You want flexibility and don't mind connecting from the train to local buses. The Tobu line runs direct from Asakusa to Nikko in about two hours, and from there buses climb the Irohazaka switchbacks up to Lake Chuzenji and Kegon Falls.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
  {
    title: "Take a guided tour if…",
    desc: "You'd rather see Toshogu Shrine, Kegon Falls and Lake Chuzenji in one efficient day without juggling timetables. Tours from Tokyo bundle the round-trip transport, an English-speaking guide and the mountain drive into a single booking.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Stay overnight if…",
    desc: "You want the hot springs and a slower trip. Nikko has its own onsen, and nearby Edo Wonderland recreates an Edo-period town. With a night in town you can pair the shrines and the falls with a relaxed soak instead of rushing both into one day.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 13c0-2 1.5-3 2.5-4.5C10.5 7 10 5 9 4c3 1 6 3 6 7a3 3 0 0 1-6 0" />
        <path d="M5 21h14" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Travel from Tokyo to Nikko",
    desc: `The classic route is the Tobu Nikko Line from Asakusa, with limited express trains reaching Tobu-Nikko Station in roughly two hours. JR also runs to Nikko via the Tohoku Shinkansen and a local connection, which is the route a Japan Rail Pass helps with — Tobu is a private railway and a rail pass buys nothing on it. A guided coach removes the planning entirely; the listing shown runs about 10 hours door to door. Checked ${CHECKED}.`,
  },
  {
    title: "Visit Toshogu Shrine — and budget for the ticket",
    desc: `Toshogu is the lavishly decorated mausoleum of Tokugawa Ieyasu, founder of the Edo shogunate, and a UNESCO World Heritage Site. Admission is ¥1,600 for an adult or high-school student and ¥550 for elementary and middle-school children, and no Tobu pass covers it. The gates open at 9:00, closing at 17:00 from April to October and 16:00 from November to March, with the ticket desk shutting 30 minutes earlier. Checked ${CHECKED}.`,
  },
  {
    title: "Cross the Shinkyo Bridge and head for the mountains",
    desc: "The vermilion Shinkyo Bridge marks the traditional entrance to Nikko's shrine area. From the town, buses climb the hairpin Irohazaka winding road up to the higher Oku-Nikko region — the road's curves are famous for autumn colour.",
  },
  {
    title: "See Kegon Falls and Lake Chuzenji",
    desc: "Kegon Falls drops about 97 metres and is counted among Japan's three most famous waterfalls. It is fed by Lake Chuzenji, which sits at the foot of Mt. Nantai. An elevator runs to a viewing platform near the base of the falls.",
  },
];

const faqItems = [
  {
    q: "How long is the train from Tokyo to Nikko?",
    a: `About 1 hour 50 minutes from Asakusa to Tobu-Nikko on a Tobu limited express (Revaty, Kegon or SPACIA X), and about 2 hours on the one daily SPACIA Nikko from JR Shinjuku. One way on Revaty or Kegon is ¥3,050 in the regular season (¥1,400 fare + ¥1,650 limited express charge); SPACIA X is ¥3,340. Tobu Railway fare tables, checked ${R03_CHECKED}.`,
  },
  {
    q: "How much does a Nikko day trip from Tokyo cost?",
    a: `Up to about ¥10,200 per adult for Toshogu and Lake Chuzenji on single tickets: ¥6,100 for the limited express both ways, up to ¥2,500 for the Tobu Bus to Chuzenji Onsen and back (¥1,250 each way from the station), and ¥1,600 for Toshogu. Skipping the lake brings it to about ¥8,400, or ¥7,900 with the NIKKO PASS world heritage area. Tobu Railway, Tobu Bus and Toshogu, checked ${R03_CHECKED}.`,
  },
  {
    q: "Is the NIKKO PASS worth it for a day trip?",
    a: `The ¥3,000 world heritage area pass saves about ¥500 on a shrines-only day (¥7,900 against ¥8,400). The ¥8,000 all area pass does not pay on one day: Toshogu and the lake cost about ¥12,900 with it against up to ¥10,200 on single tickets. It is valid 4 days, so it pays when you stay over and use the mountain buses again. Neither pass includes the limited express ticket or shrine admission. Checked ${R03_CHECKED}.`,
  },
  {
    q: "Can you see Toshogu and Lake Chuzenji in one day in winter?",
    a: `Yes, with a morning train. On the winter bus timetable (1 December 2026 to 31 March 2027) the 11:05 bus from Tobu-Nikko reaches Chuzenji-onsen at 11:50, and the 13:35 back reaches Nishisando Iriguchi at 14:02 — in time for Toshogu, whose entry ends at 15:30 from November to March. Sunset is about 16:30 in December. Tobu Bus, Toshogu and NAOJ, checked ${R03_CHECKED}.`,
  },
  {
    q: "Does the JR Pass cover the train to Nikko?",
    a: `Only the JR route: the Tohoku Shinkansen to Utsunomiya and the JR Nikko Line. The Tobu trains from Asakusa are a private railway and need a Tobu ticket or the NIKKO PASS. The JR Tokyo Wide Pass and JR East Pass also cover the SPACIA Nikko from JR Shinjuku through to Tobu-Nikko, seat included.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/nikko-day-trip") } });

export default function NikkoDayTripPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>Nikko Day Trip From Tokyo (2026): Costs and Tour or Not</title>
        <meta
          name="description"
          content="Nikko day trip from Tokyo in 2026: the Tobu route from Asakusa, Toshogu's official admission, what the NIKKO PASS covers, and when a coach tour wins."
        />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/nikko-day-trip" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Nikko Day Trip From Tokyo (2026): Costs and Tour or Not" />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/nikko-day-trip" />
        <meta property="og:description" content="Nikko day trip from Tokyo in 2026: the Tobu route from Asakusa, Toshogu's official admission, what the NIKKO PASS covers, and when a coach tour wins." />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nikko Day Trip From Tokyo (2026): Costs and Tour or Not" />
        <meta name="twitter:description" content="Nikko day trip from Tokyo in 2026: the Tobu route from Asakusa, Toshogu's official admission, what the NIKKO PASS covers, and when a coach tour wins." />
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
              route: "/guides/attractions/nikko-day-trip",
              headline: "Nikko Day Trip From Tokyo (2026): Costs and Tour or Not",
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
                { "@type": "ListItem", position: 4, name: "Nikko Day Trip", item: "https://www.japan-travel-kit.com/guides/attractions/nikko-day-trip" },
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
          <span className={styles.breadCurrent}>Nikko Day Trip</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Nikko Day Trip From Tokyo (2026): <br />Getting There, Costs and Whether to Take a Tour
          </h1>
          <p className={styles.heroSubtitle}>
            Two hours north of Tokyo for a UNESCO-listed shrine, a 97-metre waterfall and a mountain lake.
            The journey out is simple; the buses between them are the part worth planning.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official admissions", "Train or tour"].map((t) => (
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

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Asakusa → Tobu-Nikko</p>
                <p className={styles.verdictStatValue}>~1 h 50 min · ¥3,050</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Toshogu admission</p>
                <p className={styles.verdictStatValue}>¥1,600 adult</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Bus to Lake Chuzenji</p>
                <p className={styles.verdictStatValue}>¥1,250 · 45 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day total, DIY</p>
                <p className={styles.verdictStatValue}>Up to ¥10,200</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> a Nikko day trip from Tokyo starts at Asakusa, where a Tobu limited
              express reaches Tobu-Nikko in about 1 hour 50 minutes for ¥3,050 one way (¥1,400 fare + ¥1,650
              regular-season charge; SPACIA X ¥3,340). Arrive before 11:00 and one day covers Toshogu Shrine
              (¥1,600) and the bus up to Kegon Falls and Lake Chuzenji (¥1,250 each way, about 45 minutes). From
              December to March a tour is the easier way: Toshogu closes at 16:00, the sun sets around 16:30 and
              the mountain buses run a winter timetable, so a coach that does the timing for you saves the most
              there. Tobu Railway, Tobu Bus and Toshogu, checked {R03_CHECKED}.
            </p>
            <KlookLink href={NIKKO_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              Browse Nikko Day Tours →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        {/* Intro — R03: the first body paragraph answers "nikko day trip from tokyo" with numbers. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>Is Nikko a Good Day Trip From Tokyo?</h2>
          <p className={styles.bodyText}>
            Yes: a Tobu limited express from Asakusa reaches Tobu-Nikko in about 1 hour 50 minutes for ¥3,050 one
            way in the regular season (¥1,400 fare + ¥1,650 limited express charge), or ¥3,340 on SPACIA X. Leave
            Asakusa by 9:00 and one day covers Toshogu Shrine and the 45-minute bus up to Kegon Falls and Lake
            Chuzenji, for up to about ¥10,200 in fares and admission. From December to March a guided tour is the
            easier choice, because Toshogu shuts at 16:00, the sun sets around 16:30 and the mountain buses run a
            winter timetable (Tobu Railway, Tobu Bus and Toshogu, checked {R03_CHECKED}).
          </p>
          <p className={styles.bodyText}>
            Nikko, in Tochigi Prefecture north of Tokyo, packs two very different experiences into one trip: a
            forested cluster of historic shrines and temples around Toshogu, and a mountain landscape of
            waterfalls and a high lake above the town. The two anchors of any visit are Toshogu Shrine — the
            ornate mausoleum of Tokugawa Ieyasu, founder of the Edo shogunate — and Kegon Falls, a roughly
            97-metre cascade fed by Lake Chuzenji.
          </p>
        </section>

        {/* R03: Tokyo → Nikko transport table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>How Do You Get From Tokyo to Nikko for a Day Trip?</h2>
          <p className={styles.bodyText}>
            Take a Tobu limited express from Asakusa: about 1 hour 50 minutes to Tobu-Nikko, ¥3,050 one way on
            Revaty or Kegon and ¥3,340 on SPACIA X. JR is the route for rail-pass holders — one through train a
            day from Shinjuku, or the shinkansen to Utsunomiya and a change.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route (one way, adult)", "Journey", "Fare", "Trains", "Booking"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.trains}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.booking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {R03_CHECKED} —{" "}
            <a href={TOBU_FARE_PDF} target="_blank" rel="noopener">Tobu fare and limited express table (Tobu-Nikko line)</a>,{" "}
            <a href={TOBU_SEASON_PDF} target="_blank" rel="noopener">Tobu peak / off-peak calendar</a>,{" "}
            <a href={SPACIA_X_URL} target="_blank" rel="noopener">SPACIA X timetable and fares</a>,{" "}
            <a href={TOBU_JR_PDF} target="_blank" rel="noopener">Tobu JR Shinjuku through-train fares</a> and{" "}
            <a href={EKINET_PDF} target="_blank" rel="noopener">JR East eki-net Tohoku Shinkansen e-ticket fares</a>.
            Tobu limited express charges are ¥200 higher on peak days (¥1,850; for Nikko trains that includes
            weekends in December and 26 December–4 January) and ¥200 lower on off-peak days (¥1,450); SPACIA X
            follows the same calendar. The JR Shinjuku through train has no seasonal change. Children pay half.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The Tobu line from Asakusa is a private railway, so a Japan Rail Pass buys you nothing on it — our{" "}
            <Link href="/guides/transport/jr-pass-guide">JR Pass guide</Link> covers the break-even if you are
            weighing one for the rest of the trip, and{" "}
            <Link href="/guides/transport/tokyo-transportation">getting around Tokyo</Link> covers the IC card and
            the ride out to Asakusa. The one rail pass that does reach Tobu-Nikko is the{" "}
            <Link href="/guides/transport/tokyo-wide-pass">JR Tokyo Wide Pass</Link> (¥16,000 for three
            consecutive days, JR East): it covers the Nikko, Kinugawa and SPACIA Kinugawa limited expresses that run
            through from JR Shinjuku onto Tobu, reserved seat included, but not a limited express that starts at a
            Tobu station such as Asakusa. Whether it beats single tickets depends on a second day trip in the same three
            days — the{" "}
            <Link href="/guides/transport/tokyo-wide-pass">JR Tokyo Wide Pass price and coverage map</Link> guide
            works that out trip by trip. On the{" "}
            <Link href="/guides/transport/tokyo-wide-pass">Tokyo Wide Pass map</Link>, the Nikko end of the area is JR
            Nikko, Tobu-Nikko and Kinugawa-Onsen; from Shimo-imaichi, Tobu local and rapid trains to those two Tobu
            stations are included too (JR East pass page, checked 2026-12-15). The 5-day{" "}
            <Link href="/guides/transport/jr-east-pass">JR East Pass</Link> (¥35,000) covers the same through
            expresses and Tobu local trains, so Nikko fits into a longer Tohoku or Niigata trip at no extra fare
            (JR East pass page, checked 2026-12-16).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nikkoWorldHeritageDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Nikko day tour from Tokyo on Klook →
            </KlookLink>
            <KlookLink href={nikkoPassTobu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              NIKKO PASS (Tobu) on Klook →
            </KlookLink>
            <GygCompareButton slug="nikko-day-trip" listing={gygNikkoDayTrip} label="Nikko day trips on GetYourGuide →" />
          </div>
        </section>

        {/* R03: day-trip budget */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>What it costs</span>
          <h2 className={styles.sectionTitle}>How Much Does a Nikko Day Trip From Tokyo Cost?</h2>
          <p className={styles.bodyText}>
            Up to about ¥10,200 per adult for Toshogu and Lake Chuzenji on single tickets from Asakusa, or about
            ¥8,400 for the shrines only. The NIKKO PASS all area does not pay on one day; the world heritage area
            pass saves about ¥500 on a shrines-only day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Plan (one adult, regular season)", "What you pay for", "Total"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.plan}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.parts}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {R03_CHECKED} —{" "}
            <a href={TOBU_FARE_PDF} target="_blank" rel="noopener">Tobu fare table</a>,{" "}
            <a href={TOBU_BUS_URL} target="_blank" rel="noopener">Tobu Bus Nikko fares</a>,{" "}
            <a href={NIKKO_PASS_URL} target="_blank" rel="noopener">Tobu NIKKO PASS</a> and{" "}
            <a href={TOSHOGU_URL} target="_blank" rel="noopener">Toshogu admission</a>. Limited express = Revaty or
            Kegon both ways (¥3,050 each way); SPACIA X adds ¥290 each way. Tobu Bus fares from JR/Tobu Nikko
            Station: Shinkyo ¥220, Nishisando Iriguchi ¥350, Chuzenji Onsen ¥1,250. The NIKKO PASS world heritage
            area (¥3,000, 2 days) covers one Asakusa–Shimo-imaichi round trip, the Tobu trains around Nikko and the
            buses in the World Heritage area; the all area pass (¥8,000, 4 days) adds every Tobu Bus line in Nikko,
            including Lake Chuzenji. Neither includes the limited express ticket or shrine admission. Toshogu is ¥550
            for elementary and middle-school children.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NIKKO_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Nikko cultural day tour on Klook →
            </KlookLink>
            <KlookLink href={nikkoPassTobu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the NIKKO PASS on Klook →
            </KlookLink>
          </div>
        </section>

        {/* R03: tour or not */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Train vs tour</span>
          <h2 className={styles.sectionTitle}>Is a Nikko Day Tour From Tokyo Worth It?</h2>
          <p className={styles.bodyText}>
            Yes in winter, or if you want Toshogu, Kegon Falls and Lake Chuzenji in one day without working to the
            bus timetable. Going on your own costs up to about ¥10,200 and gives you the whole day; a tour trades
            that for one booking that covers the transport from Tokyo, a guide and the drive up the mountain road.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "On your own", "Guided day tour"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Best for", "Flexible days, April–October, a night in Nikko", "Winter days, first-time visitors, families"],
                    ["Transport from Tokyo", "Tobu from Asakusa, ¥3,050 each way", "Included (coach or private car)"],
                    ["Lake Chuzenji and Kegon Falls", "Tobu Bus, ¥1,250 each way, 45 min up", "Included on tours that list them"],
                    ["Toshogu entry", "¥1,600", "Check the listing"],
                    ["Length", "Your choice", "About 10–12 hours door to door"],
                  ].map((r) => (
                    <tr key={r[0]}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r[0]}</td>
                      <td style={{ fontSize: "0.85rem" }}>{r[1]}</td>
                      <td style={{ fontSize: "0.85rem" }}>{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {R03_CHECKED} (fares, Tobu Railway and Tobu Bus). Tour lengths as the Klook listings
            describe them — the Nikko World Heritage day tour meets in Shinjuku and runs about 12 hours, the
            cultural day tour about 10, the private tour 10. Tour prices change by date, so none is quoted here;
            open a listing for the figure on your date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nikkoWorldHeritageDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Nikko World Heritage day tour →
            </KlookLink>
            <KlookLink href={nikkoPrivateDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Private Nikko day tour →
            </KlookLink>
            <GygCompareButton slug="nikko-day-trip" listing={gygNikkoDayTrip} label="Compare on GetYourGuide →" />
          </div>
          <Stay22Map place="ueno" />
        </section>

        {/* Who is it for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Which suits you</span>
          <h2 className={styles.sectionTitle}>How Should You Do Nikko?</h2>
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

        {/* R03: one-day plan with times */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>One-day plan</span>
          <h2 className={styles.sectionTitle}>What Can You See in Nikko in One Day?</h2>
          <p className={styles.bodyText}>
            Toshogu Shrine, Shinkyo Bridge, Kegon Falls and Lake Chuzenji, if you are on a train that reaches
            Tobu-Nikko before 11:00. The plan below runs on this winter&apos;s official timetables, lake first so the
            shrine is not squeezed by its 15:30 last entry.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "Plan", "Good to know"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>In short</td>
                    <td style={{ fontSize: "0.85rem" }}>Asakusa 9:00 → Lake Chuzenji by 11:50 → Toshogu 14:05 → Asakusa 19:35</td>
                    <td style={{ fontSize: "0.85rem" }}>Fares and Toshogu: up to ¥10,200</td>
                  </tr>
                  {planRows.map((row) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {R03_CHECKED} —{" "}
            <a href={SPACIA_X_URL} target="_blank" rel="noopener">SPACIA X timetable</a>,{" "}
            <a href={TOBU_BUS_WINTER_PDF} target="_blank" rel="noopener">Tobu Bus Nikko winter timetable, 1 Dec 2026–31 Mar 2027</a>,{" "}
            <a href={TOSHOGU_URL} target="_blank" rel="noopener">Toshogu hours</a> and{" "}
            <a href={NAOJ_URL} target="_blank" rel="noopener">NAOJ sunrise and sunset, Utsunomiya</a>. From April
            to October Toshogu stays open to 17:00 (entry to 16:30), which leaves room to do the shrine first.
          </p>
          <div className={styles.stepsList} style={{ marginTop: "1.25rem" }}>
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
        </section>

        {/* R03: hotels in Nikko and Kinugawa, after the plan */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Staying over</span>
          <h2 className={styles.sectionTitle}>Where Should You Stay to Split Nikko Over Two Days?</h2>
          <p className={styles.bodyText}>
            Near Tobu-Nikko Station for the shrines and the first bus up to the lake, or in Kinugawa Onsen, 20
            minutes from Shimo-imaichi on the Tobu line, for a hot-spring night (Tobu access page, checked{" "}
            {R03_CHECKED}). A night in either turns the 4-day NIKKO PASS all area into a saving.
          </p>
          <Stay22Map place="nikko" withButton />
          <Stay22Button address="Kinugawa-Onsen Station, Nikko, Japan" label="Kinugawa-Onsen Station" style={{ marginTop: "0.75rem" }} />
        </section>

        {/* R03: winter */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Winter</span>
          <h2 className={styles.sectionTitle}>Is Nikko Worth Visiting in Winter?</h2>
          <p className={styles.bodyText}>
            Yes, with an earlier day. From 1 November to 31 March Toshogu is open 9:00–16:00 with last entry at
            15:30, the sun sets in Utsunomiya between 16:25 and 16:34 through December, and Tobu Bus runs its
            winter timetable from 1 December 2026 to 31 March 2027 (checked {R03_CHECKED}).
          </p>
          <p className={styles.bodyText}>
            The buses still climb the Irohazaka road to Lake Chuzenji through the winter — the 45-minute ride up
            runs from early morning, and the last bus down from Chuzenji-onsen leaves at 20:02 on the winter
            timetable — but the World Heritage loop bus changes part of its
            route on weekends and holidays, and the Akechidaira Ropeway is closed until 31 August 2027. The Lake
            Chuzenji cruise on the all area pass runs only from mid-April to 30 November. A coach tour handles the
            mountain road and the timing for you, which is why it is the easier way to do the lake and the shrine
            together between December and March.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {R03_CHECKED} —{" "}
            <a href={TOBU_BUS_URL} target="_blank" rel="noopener">Tobu Bus Nikko notices and winter timetable</a>,{" "}
            <a href={TOSHOGU_URL} target="_blank" rel="noopener">Toshogu</a>,{" "}
            <a href={NAOJ_URL} target="_blank" rel="noopener">NAOJ</a>; ropeway and cruise dates from Tobu&apos;s NIKKO
            PASS pages (checked 28 November 2026).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={nikkoWorldHeritageDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Winter Nikko day tour from Tokyo →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Tobu&apos;s two passes from Asakusa are compared in our <Link href="/guides/transport/nikko-pass" style={{ color: "var(--red)", fontWeight: 600 }}>NIKKO PASS guide</Link>: the World Heritage Area pass for two days, the All Area pass for four.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Edo Wonderland Nikko Edomura has its own guide: <Link href="/guides/attractions/edo-wonderland-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Edo Wonderland tickets, prices and hours</Link> (¥5,800 for adults, 9:30–16:00 in winter).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Near Kinugawa, <Link href="/guides/attractions/tobu-world-square-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Tobu World Square</Link> (¥2,800, 9:30–16:00 in December) has its own station; in the north of Tochigi, <Link href="/guides/attractions/nasu-safari-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nasu Safari Park</Link> is ¥3,200 plus ¥1,200 for the Lion Bus. On the way up the Tobu line, <Link href="/guides/attractions/tobu-zoo-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Tobu Zoo</Link> is 10 minutes from Tobu-Dobutsu-Koen Station.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Further north in Nasu, <Link href="/guides/attractions/nasu-highland-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nasu Highland Park</Link> and <Link href="/guides/attractions/rindo-lake-family-ranch-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Rindo Lake Family Ranch</Link> are ¥1,600 each for adult entry, with ride passes on top.
          </p>
        </section>
        <EsimCtaBottom />

        {/* C01 (8 Dec 2026): contextual link. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For a shorter ride out, a <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>Karuizawa day trip from Tokyo</Link> takes 61–64 minutes on a Hakutaka shinkansen (¥5,930 one way) and has an outlet mall and ski slopes at the station.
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
          heading="What Should You Book Before the Nikko Day?"
          intro="The guided coach that ties Toshogu, Kegon Falls and Lake Chuzenji together, plus the two Tokyo-end bookings worth having in place first. Open a listing for the current price on your date."
          tours={[
            {
              title: "Nikko Toshogu Shrine & Kegon Falls day tour from Tokyo",
              desc: "The guided coach version of this whole itinerary, listed at around 10 hours door to door",
              url: NIKKO_TOUR_URL,
            },
            tokyoSubwayTicket,
            tokyoSightseeingBusTour,
          ]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 12 Nov 2026: the week-long version, four city days and three day trips. */}
            <Link href="/guides/attractions/tokyo-7-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo 7 Day Itinerary (2026): Day Trips, Passes &amp; Bookings</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 22 Nov 2026: the shorter mountain day — Keio from Shinjuku, trails and cable car. */}
            <Link href="/guides/attractions/mt-takao-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Mt Takao Day Trip (2026): Trains, Trails &amp; Cable Car Fares</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 30 Oct 2026: the pass that covers the JR–Tobu through limited express to Tobu-Nikko. */}
            <Link href="/guides/transport/tokyo-wide-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Tokyo Wide Pass 2026: ¥16,000 Price, Map &amp; Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Karuizawa Day Trip from Tokyo: 61 Min, ¥5,930 &amp; Winter Plan</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Tokyo (2026): What to Book Ahead and What to Walk Into</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 20h18L14 7l-3 5-2-3z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Mt. Fuji Day Trip From Tokyo (2026): How to Get There Yourself</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kamakura-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kamakura Day Trip From Tokyo (2026): Great Buddha, Hase-dera &amp; the Fares</p>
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
            <Link href="/guides/transport/jr-pass-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9h18" />
                  <circle cx="8" cy="14.5" r="1.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Pass Guide 2026: Prices, Is It Worth It and How to Buy</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Plan your Nikko day</h2>
            <p className={styles.ctaBannerDesc}>
              Going independently by train is flexible, but the buses up to the falls take planning. If
              you&apos;d rather have Toshogu, Kegon Falls and Lake Chuzenji handled in one day, a guided tour
              from Tokyo does the route for you.
            </p>
            <KlookLink href={NIKKO_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
              Browse Nikko Day Tours →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
