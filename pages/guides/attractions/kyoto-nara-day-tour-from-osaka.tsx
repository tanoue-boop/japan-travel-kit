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
  jrKansaiAreaPass3276,
} from "../../../lib/klook-links";
import HotelStayBlock from "../../../components/HotelStayBlock";
import GygCompare, { GygCompareButton } from "../../../components/GygCompare";
import { gygKyotoDayTrips, gygNaraFromOsaka } from "../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

// Tour contents and durations are as the Klook listings describe them, checked 19 Oct 2026.
// Todai-ji fees and Great Buddha Hall hours re-read on todaiji.or.jp/en/information/haikan/ on 29 Nov 2026
// (unchanged from 18 Nov; the page showed 8:00–17:00 for 29 Nov).
const CHECKED = "19 October 2026";
// Re-read again on 17 Dec 2026: unchanged (¥800 / ¥400, joint pass ¥1,200 / ¥600, 8:00–17:00 Nov–Mar).
const TODAIJI_CHECKED = "17 December 2026";
const TODAIJI_CHECKED_ISO = "2026-12-17";
const TODAIJI_URL = "https://www.todaiji.or.jp/en/information/haikan/";

// 17 Dec 2026 (jtk-20261217-R06), read by node fetch on the day:
//   - VELTRA 179119 (operated by Heisei Enterprise): veltra.com/en/asia/japan/kansai/a/179119 —
//     check-in VIP Villa Namba, 08:00 departure (check in 10 min before), Kinkaku-ji, Arashiyama,
//     Fushimi Inari, Nara Park; Kinkaku-ji admission included, Todai-ji not; Standard package no
//     lunch, second package adds Kobe beef shabu-shabu lunch; from USD 72.92 / USD 94.55; cancellation
//     20% 8–11 business days before … 100% after 17:00 the day before. No duration printed.
//   - VELTRA 190066 (operated by Tuyi Group Japan, "GOGODAY"): veltra.com/en/asia/japan/osaka/a/190066 —
//     Nihombashi Station Exit 2 at 08:40 (or Kyoto Station Hachijo exit), Kiyomizu-dera area 10:30,
//     Fushimi Inari 13:00, Nara Park 15:30; no meals, admissions paid on site; 50% 1–3 business days
//     before, 100% after; latecomers not refunded; 70+ sign a waiver.
//   - Headout 24255: headout.com/kyoto-day-tours/kyoto-and-nara-tour-from-osaka-or-kyoto-e-24255/ —
//     8 hrs 40 mins – 10 hrs; Namba/Shinsaibashi or Kyoto Station; Kiyomizu area, Fushimi Inari,
//     Nara Park (1.5 h), Shinsaibashi & Dotonbori (1 h); lunch and admissions excluded; free
//     cancellation to 24 h before; not wheelchair accessible; 70+ need a medical certificate;
//     late arrivals forfeit the booking; from ¥7,500 (shown as 25% off ¥10,000).
//   - Kinkaku-ji ¥500 adult (shokoku-ji.jp/kinkakuji/access/, 9:00–17:00); Todai-ji re-read.
//   - JR West "きっぷのルール" ebook p.40–41 (jr-odekake.net/ticket/guide/ebook/pages/pageindices/
//     index40.html, index41.html): 大阪–京都 ¥580, 京都–奈良 ¥720, JR難波–奈良 ¥580.
//   - Sunset in Kyoto, NAOJ (eco.mtk.nao.ac.jp/koyomi/dni/2026/s2712.html, 2027/s2701, s2702):
//     16:45 on 1 Dec, 16:55 on 31 Dec, 17:24 on 31 Jan, 17:51 on 28 Feb.
// Tour prices on this page are VELTRA's and Headout's own "from" figures. Klook prices are
// never printed (they change by date and Klook answers automated reads with 403).
const LAST_CHECKED = "2026-12-17";
const VELTRA_179119 = "https://www.veltra.com/en/asia/japan/kansai/a/179119";
const VELTRA_190066 = "https://www.veltra.com/en/asia/japan/osaka/a/190066";
const HEADOUT_24255 = "https://www.headout.com/kyoto-day-tours/kyoto-and-nara-tour-from-osaka-or-kyoto-e-24255/";
const KINKAKUJI_URL = "https://www.shokoku-ji.jp/kinkakuji/access/";
const JRWEST_FARES_URL = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index40.html";
const NAOJ_URL = "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s2712.html";

const compareHead = ["Tour (where sold)", "Where it goes", "Leaves from, time", "Length", "Lunch", "Entry fees", "Cancellation"];
const compareRows = [
  {
    tour: "Kinkaku-ji, Arashiyama, Fushimi Inari & Nara Park (VELTRA 179119)",
    url: VELTRA_179119,
    stops: "Kinkaku-ji, Arashiyama bamboo grove, Fushimi Inari, Nara Park; walk to Todai-ji on your own",
    from: "VIP Villa Namba, 08:00 (check in 10 min before); ends there",
    length: "Not printed on the listing",
    lunch: "Standard package: no (buy in Arashiyama). Second package: Kobe beef shabu-shabu lunch",
    fees: "Kinkaku-ji included; Todai-ji (¥800) paid by you",
    cancel: "20% from 8–11 business days before, rising to 100% after 17:00 the day before",
  },
  {
    tour: "Kiyomizu-dera, Gion, Fushimi Inari & Nara Park (VELTRA 190066)",
    url: VELTRA_190066,
    stops: "Kiyomizu-dera, Ninenzaka, Gion, Yasaka Shrine (10:30), Fushimi Inari (13:00), Nara Park and Todai-ji (15:30)",
    from: "Nihombashi Station Exit 2, Osaka, 08:40 (or Kyoto Station Hachijo exit); ends at Nihombashi",
    length: "Not printed; Nara stop starts 15:30",
    lunch: "No meals",
    fees: "None included; paid on site",
    cancel: "50% 1–3 business days before; 100% after that or no-show",
  },
  {
    tour: "Kyoto & Nara guided tour (Headout 24255)",
    url: HEADOUT_24255,
    stops: "Kiyomizu-dera area to Gion and Yasaka Shrine, Fushimi Inari, Nara Park (about 1.5 hours), then Shinsaibashi and Dotonbori (about 1 hour)",
    from: "Namba/Shinsaibashi area or Kyoto Station; time on the voucher",
    length: "8 hrs 40 mins – 10 hrs",
    lunch: "Not included",
    fees: "Not included",
    cancel: "Free up to 24 hours before",
  },
];

const costHead = ["Option (adult)", "Getting there and back", "Entry fees", "Total", "Time"];
const costRows = [
  {
    option: "Answer: by train is cheaper; a tour buys you the logistics",
    transport: "JR singles ¥1,880",
    fees: "Todai-ji ¥800",
    total: "¥2,680 by train vs USD 72.92+ or ¥7,500+ on a tour",
    time: "About 70 min of trains out, plus the ride back",
  },
  {
    option: "By train: Osaka → Kyoto → Nara → JR Namba",
    transport: "¥580 + ¥720 + ¥580 = ¥1,880",
    fees: "Todai-ji ¥800; Fushimi Inari and Nara Park free",
    total: "¥2,680",
    time: "Osaka–Kyoto about 29 min, Kyoto–Nara about 41 min",
  },
  {
    option: "By train with the JR Kansai Area Pass (1 day)",
    transport: "¥2,700, getting off at Inari included",
    fees: "Todai-ji ¥800",
    total: "¥3,500",
    time: "Same trains",
  },
  {
    option: "Add Kinkaku-ji to either train day",
    transport: "Plus the city bus from Kyoto Station",
    fees: "Kinkaku-ji ¥500 (9:00–17:00)",
    total: "+¥500 and the bus",
    time: "Adds a bus round trip across Kyoto",
  },
  {
    option: "Tour: VELTRA 179119, Standard package",
    transport: "From USD 72.92",
    fees: "Kinkaku-ji included; Todai-ji ¥800 extra",
    total: "From USD 72.92 + ¥800",
    time: "Full day from 08:00",
  },
  {
    option: "Tour: Headout 24255",
    transport: "From ¥7,500 (shown as 25% off ¥10,000)",
    fees: "All extra (Todai-ji ¥800 if you go in)",
    total: "From ¥7,500 + fees",
    time: "8 hrs 40 mins – 10 hrs",
  },
];

const sunsetRows = [
  { date: "1 December", sunset: "16:45" },
  { date: "31 December", sunset: "16:55" },
  { date: "31 January", sunset: "17:24" },
  { date: "28 February", sunset: "17:51" },
];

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
    q: "Which Kyoto and Nara tour from Osaka should I book?",
    a: "For a first visit, a Fushimi Inari plus Nara Park tour, then choose the Kyoto half: Kinkaku-ji and Arashiyama (VELTRA 179119 includes the Kinkaku-ji ticket and leaves VIP Villa Namba at 08:00) or Kiyomizu-dera and Gion (VELTRA 190066 leaves Nihombashi at 08:40; Headout's version adds an hour in Dotonbori). If plans may change, Headout's free cancellation up to 24 hours before is the most flexible of the three. Listings read on 17 December 2026.",
  },
  {
    q: "Can you do Kyoto and Nara in one day from Osaka?",
    a: "On a tour, yes — and that is largely what these tours exist for. Osaka sits between the two, so a coach can take in a slice of Kyoto and Nara Park in a single day of around nine hours. Doing it independently is harder than it looks: Kyoto and Nara are on different railway lines from Osaka, and you would be making two separate out-and-back trips with local buses at each end. What you cannot do in one day is see either city properly.",
  },
  {
    q: "How long is a Kyoto and Nara day tour from Osaka?",
    a: "About 9 to 10 hours. Headout's listing gives 8 hrs 40 mins to 10 hrs, the Klook Arashiyama, Kinkaku-ji and Todai-ji tour 8 hr 55 min to 9 hr 05 min, and the VELTRA tours leave Osaka at 08:00 or 08:40. Several also board at Kyoto Station, which saves the Osaka–Kyoto leg if you are staying in Kyoto. In winter Kyoto's sunset is 16:45–17:51 (NAOJ), so the Nara stop often ends near dusk.",
  },
  {
    q: "Is a tour cheaper than doing Kyoto and Nara by train?",
    a: "No. JR from Osaka to Kyoto (¥580), Kyoto to Nara (¥720) and Nara back to JR Namba (¥580) is ¥1,880, or ¥2,680 with Todai-ji's ¥800; the JR Kansai Area Pass (¥2,700 for a day) makes it ¥3,500 with stops included. Tours start from USD 72.92 (VELTRA) or ¥7,500 (Headout) before most entry fees. The tour buys you the coach between the sights, a guide and no planning. Fares read on JR West's official fare book on 17 December 2026.",
  },
  {
    q: "What is not included in a Kyoto and Nara tour price?",
    a: "Usually lunch, temple admissions and hotel pick-up. Of the three listings read on 17 December 2026, only VELTRA 179119 includes an admission (Kinkaku-ji) and a lunch package; Todai-ji's Great Buddha Hall (¥800 adult, 8:00–17:00 from November to March) is extra on all three. Fushimi Inari and Nara Park are free. Tours start from a fixed meeting point, not your hotel, and a late arrival forfeits the booking on VELTRA 190066 and Headout.",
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
                  name: TITLE,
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
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Kyoto and Nara tours from Osaka compared by route, meeting point, lunch, entry fees and cancellation,
            with the train-only cost alongside. Tour listings read on 17 December 2026.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Tours vs trains costed", "Official fares and temple fees"].map((t) => (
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

        {/* Opening answer (rewritten 17 Dec 2026, jtk-20261217-R06). */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>
              A Kyoto and Nara day tour from Osaka takes about 9 to 10 hours (8 hrs 40 mins to 10 hrs on
              Headout&apos;s listing) and leaves central Osaka between 08:00 and 08:40, from Namba or Nihombashi.
            </strong>{" "}
            The routes come in two main types, both with Fushimi Inari and the deer at Nara Park: Kinkaku-ji and
            Arashiyama, or Kiyomizu-dera and Gion; a third adds Uji. Most leave lunch and Todai-ji&apos;s ¥800
            Great Buddha Hall to you, and the same day by JR costs ¥1,880 in train fares.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Kyoto and Nara Tour from Osaka Should You Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For a first visit, the Fushimi Inari plus Nara Park type, then pick the Kyoto half you want:
            Kinkaku-ji and Arashiyama, or Kiyomizu-dera and Gion. The table sets three listings side by side as
            each operator&apos;s page showed them.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {compareHead.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>
                      <strong>Which to pick</strong>
                    </td>
                    <td style={{ fontSize: "0.88rem" }}>First visit: Fushimi Inari + Nara Park, plus Kinkaku-ji/Arashiyama or Kiyomizu-dera/Gion</td>
                    <td style={{ fontSize: "0.88rem" }}>Namba or Nihombashi, 08:00–08:40</td>
                    <td style={{ fontSize: "0.88rem" }}>9–10 hours</td>
                    <td style={{ fontSize: "0.88rem" }}>Budget for lunch unless you book a lunch package</td>
                    <td style={{ fontSize: "0.88rem" }}>Kinkaku-ji included only on VELTRA 179119; Todai-ji ¥800 extra on all</td>
                    <td style={{ fontSize: "0.88rem" }}>Most flexible: Headout, free to 24 hours before</td>
                  </tr>
                  {compareRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider}>
                        <a href={row.url} target="_blank" rel="noopener noreferrer nofollow" className={styles.tdLink}>
                          {row.tour}
                        </a>
                      </td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.length}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.lunch}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.fees}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cancel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong>. Listings:{" "}
            <a href={VELTRA_179119} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>VELTRA 179119</a>,{" "}
            <a href={VELTRA_190066} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>VELTRA 190066</a>,{" "}
            <a href={HEADOUT_24255} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>Headout 24255</a>.
            The Fushimi Inari stop can be dropped over New Year because of traffic restrictions (VELTRA 179119).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoNaraArashiyamaTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kyoto &amp; Nara day tours from Osaka on Klook →
            </KlookLink>
            <GygCompareButton slug="kyoto-nara-day-tour-from-osaka" listing={gygNaraFromOsaka} />
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Tour or train</span>
          <h2 className={styles.sectionTitle}>Is a Tour Cheaper Than Doing Kyoto and Nara by Train?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            No. The same Fushimi Inari and Nara day by JR is ¥1,880 in fares, or ¥2,680 with Todai-ji; tours
            start from USD 72.92 or ¥7,500 before most entry fees. What the tour buys is the coach between the
            sights, a guide and no planning.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {costHead.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((row, i) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.option}</strong> : row.option}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.transport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.fees}</td>
                      <td className={styles.tdPrice}>{row.total}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong>. Official pages:{" "}
            <a href={JRWEST_FARES_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>
              JR West fare book (Osaka–Kyoto ¥580, Kyoto–Nara ¥720, JR Namba–Nara ¥580)
            </a>
            ,{" "}
            <a href={TODAIJI_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>Todai-ji</a>,{" "}
            <a href={KINKAKUJI_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>Kinkaku-ji</a>.
            Tour prices are the operators&apos; own &ldquo;from&rdquo; figures on the listings above and change by
            date. On single tickets, getting off at Inari for Fushimi Inari splits the Kyoto–Nara fare into two
            shorter ones; the Kansai Area Pass covers the stop.
          </p>
          <HotelStayBlock
            city="kyoto"
            as="h3"
            heading="Staying in Kyoto instead of Osaka?"
            intro="Kyoto Station is where the JR Nara Line to Inari and Nara leaves, and where several of these tours also pick up."
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Doing it yourself by JR?{" "}
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Get the JR Kansai Area Pass on Klook →
            </KlookLink>{" "}
            (¥2,700 for 1 day on JR West&apos;s site; see our{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass guide</Link> for when it pays).
          </p>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>What Should You Know Before Joining?</h2>
          <p className={styles.bodyText}>
            Expect a lot of walking on uneven paths and a strict start. Headout&apos;s listing says the tour is not
            wheelchair or pram accessible, guests aged 70 and over need a medical certificate, and late
            arrivals forfeit the booking with no refund; VELTRA 190066 asks you to arrive 15 minutes early,
            refunds no latecomers and has guests aged 70 and over sign a waiver. Bring a photo ID with the
            voucher, money for lunch and entry fees, and shoes for the Fushimi Inari steps.
          </p>
          <p className={styles.bodyText}>
            In winter the light goes early: Kyoto&apos;s sunset is 16:45 on 1 December and 17:51 on 28 February,
            so a tour that reaches Nara Park at 15:30 (VELTRA 190066) has about an hour of daylight there.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Date (winter 2026–27)</th>
                    <th>Sunset in Kyoto</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}><strong>December to February</strong></td>
                    <td className={styles.tdPrice}>16:45–17:51</td>
                  </tr>
                  {sunsetRows.map((row) => (
                    <tr key={row.date}>
                      <td className={styles.tdProvider}>{row.date}</td>
                      <td className={styles.tdPrice}>{row.sunset}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}</strong>. Official source:{" "}
            <a href={NAOJ_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>
              National Astronomical Observatory of Japan, sunrise and sunset for Kyoto
            </a>
            .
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
            About 9 to 10 hours. Headout&apos;s listing gives 8 hrs 40 mins to 10 hrs (read {LAST_CHECKED}) and
            the Klook Arashiyama, Kinkaku-ji and Todai-ji tour 8 hr 55 min to 9 hr 05 min (as listed on{" "}
            {CHECKED}); the VELTRA tours leave Osaka at 08:00 and 08:40. From November to March, Todai-ji&apos;s Great Buddha Hall shuts at 17:00 rather than 17:30, so check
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
                <p className={styles.verdictStatValue}>9–10 hours</p>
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
          <h2 className={styles.sectionTitle}>Which Kyoto and Nara Tours Does Klook Sell from Osaka?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Four itineraries, and the Arashiyama, Kinkaku-ji and Todai-ji one is the only one of them that goes
            inside the Great Buddha Hall.
          </p>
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
          <h2 className={styles.sectionTitle}>What Is Not Included in the Price?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Usually lunch, temple admissions and hotel pick-up: of the three listings read on 17 December 2026,
            only VELTRA 179119 includes an admission (Kinkaku-ji, ¥500 at the gate) and offers a lunch package,
            and all three start from a fixed meeting point. Nara Park is free and the deer cost nothing to look
            at, but the Great Buddha is inside a building with a ticket desk. These are Todai-ji&apos;s own published rates. If Nara alone is enough, a{" "}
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
          Would rather go without a tour? Our <Link href="/guides/attractions/nara-day-trip">Osaka to Nara day trip</Link> guide covers the trains (37–38 minutes and ¥680 on the Kintetsu Rapid Express from Namba, or JR from Osaka Station), a timed day and what Todai-ji costs. Doing Osaka, Nara and Kyoto by train in one day is the trip where the <Link href="/guides/transport/kintetsu-rail-pass">Kintetsu Rail Pass</Link> pays for itself, and the <Link href="/guides/transport/kintetsu-rail-pass#map">Kintetsu Rail Pass map</Link> shows which lines and Nara buses each version covers.Staying the night in Kyoto instead? A <Link href="/guides/attractions/gion-night-walking-tour">Gion night walking tour</Link> fills the evening after the coach drops you. For a longer coach day south of Osaka, the <Link href="/guides/attractions/kumano-kodo-tour">Kumano Kodo tour</Link> guide compares the pilgrimage-road day trips.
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
