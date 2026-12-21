import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  kyotoNaraArashiyamaTour,
  arashiyamaNaraTodaijiTour,
  naraDayTourUrl,
  osakaAmazingPass,
  kyotoUjiNaraDayTour,
  kintetsuRailPass,
  jrKansaiAreaPass3276,
  klookEsim,
} from "../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../components/GygCompare";
import { gygNara, gygNaraFromOsaka } from "../../../lib/gyg-links";
import { checkedLabel, PRICES } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";

// CTA link — Klook affiliate redirect (tracking link, listing confirmed live 19 Oct 2026).
const NARA_TOUR_URL = naraDayTourUrl;

// Todai-ji admissions and hours read off todaiji.or.jp on 19 Oct 2026 — the same figures our
// Kyoto-and-Nara tour guide uses. No tour price is quoted: Klook answers automated reads of
// its product pages with HTTP 403.
//
// The Daibutsuden adult and child admissions and the check date are owned by
// lib/attraction-prices.ts, shared with the ticket price table.
const P = PRICES.todaiji;
const CHECKED = checkedLabel(P.checked);

// Positioning (10 Nov 2026): this page is the do-it-yourself guide — trains, times,
// walking order. The coach-tour comparison is /guides/attractions/kyoto-nara-day-tour-from-osaka;
// keep the two titles and openings apart so they do not compete for the same query.
// 16 Nov 2026 (C01): the title leads with the query the page already ranks first for
// ("nara day trip from kyoto or osaka"); H1 opens with the same words. Still the DIY page.
// 3 Dec 2026 (R04): title reworded to "Route, Times & Costs" (60 characters, no site suffix);
// added the half-day / full-day plan tables, the pass question and the Kofuku-ji and Kasuga
// Taisha admissions. Positioning unchanged: the guided-tour comparison stays on
// /guides/attractions/kyoto-nara-day-tour-from-osaka, which targets "kyoto and nara day tour".
const TITLE = "Nara Day Trip from Kyoto or Osaka: Route, Times & Costs 2026";
const H1_LINE = "Nara Day Trip from Kyoto or Osaka:";
const DESC =
  "Nara day trip from Kyoto or Osaka: 34 min by Kintetsu (¥680 from Namba) or 41 min by JR from Kyoto (¥720). Half-day and full-day plans; Todai-ji ¥800.";

// The five questions carried into FAQPage; the visible list keeps them all.
const FAQ_SCHEMA_QS = new Set([
  "How do I get to Nara from Kyoto or Osaka?",
  "Should you go to Nara from Kyoto or Osaka?",
  "Is a half day enough for Nara?",
  "Do you need a pass for a Nara day trip?",
  "How much does a Nara day trip cost?",
]);

// Sourcing, re-read on 3 December 2026 (task jtk-20261203-R04), by node fetch:
//   - Kintetsu: kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf (fare table in force
//     from 14 Mar 2026, by pdfjs) — 31–35 km ¥680 (Osaka-Namba–Kintetsu-Nara), 36–40 km
//     ¥760 (Kyoto–Kintetsu-Nara); the ¥520 limited express charge is the Nov 27 reading of
//     kintetsu.co.jp/senden/aoniyoshi/ (see kintetsu-rail-pass). KINTETSU RAIL PASS 1day
//     ¥1,900 off kintetsu.co.jp/foreign/english/ticket/.
//   - JR West: "きっぷのルール" Dec 2026 issue, p.41 (jr-odekake.net/ticket/guide/ebook/
//     pages/pageindices/index41.html) — fixed fares Kyoto–Nara ¥720, JR Namba–Nara ¥580,
//     Tennoji–Nara ¥510; same as 別紙4 of the 2024-05-15 Keihanshin fare press PDF. Osaka
//     Station–Nara is not a fixed fare in either, so no figure is printed for that row.
//     WEST QR Kansai Area Pass 1-day ¥2,700 off westjr.co.jp/global/en/ticket/westqr/kansaiarea/.
//   - Todai-ji: todaiji.or.jp/information/haikan/ — Daibutsuden ¥800 / elementary ¥400,
//     museum set ¥1,200 / ¥600; hall 7:30–17:30 Apr–Oct, 8:00–17:00 Nov–Mar; museum
//     9:30–17:30 (last 17:00) / 9:30–17:00 (last 16:30). information/access/: 20 min on
//     foot from Kintetsu-Nara.
//   - Kofuku-ji: kohfukuji.com/info/info-guide/ — National Treasure Museum ¥900 adult and
//     university, ¥800 high/junior high, ¥500 elementary; 9:00–17:00, last entry 16:45, open
//     daily; three-site ticket (Chukondo, Tokondo, museum) ¥1,600, sold 9:00–16:00.
//     (The site's certificate chain is incomplete; read with verification off.)
//   - Kasuga Taisha: kasugataisha.or.jp/en/about_en/basic/ — Special Worship of Main
//     Sanctuary ¥700 adult, 9:00–16:00 (morning closures on listed dates); outer grounds
//     6:30–17:30 Mar–Oct, 7:00–17:00 Nov–Feb.
// Journey times: Nara Prefecture's official travel guide (visitnara.jp), read 26 Oct 2026 —
// its getting-around page no longer lists the Kyoto/Osaka legs, so those keep their date.
const TIMES_CHECKED = checkedLabel("2026-10-26");
const FARES_CHECKED = checkedLabel("2026-12-03");
const R04_CHECKED = checkedLabel("2026-12-03");
const LAST_CHECKED = "2026-12-03";
const KINTETSU_FARES_URL = "https://www.kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf";
const JR_FARES_URL = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index41.html";
const TODAIJI_URL = "https://www.todaiji.or.jp/information/haikan/";
const KOFUKUJI_URL = "https://www.kohfukuji.com/info/info-guide/";
const KASUGA_URL = "https://www.kasugataisha.or.jp/en/about_en/basic/";
const KINTETSU_PASS_URL = "https://www.kintetsu.co.jp/foreign/english/ticket/";
const KANSAI_PASS_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";

const trainRows = [
  { from: "Best pick: Osaka-Namba", train: "Kintetsu Express (no reserved seat)", to: "Kintetsu-Nara, closest to the park", time: "Approx. 34 min", fare: "¥680" },
  { from: "Kyoto", train: "JR Nara Line Rapid", to: "JR Nara", time: "Approx. 41 min", fare: "¥720 (JR Pass and Kansai Area Pass valid)" },
  { from: "Kyoto", train: "Kintetsu Limited Express", to: "Kintetsu-Nara", time: "Approx. 34 min", fare: "¥760 + ¥520 limited express ticket" },
  { from: "Tennoji (Osaka)", train: "JR Yamatoji Line Rapid", to: "JR Nara", time: "Approx. 36 min", fare: "¥510 (JR Pass and Kansai Area Pass valid)" },
  { from: "Osaka Station", train: "JR Yamatoji Rapid, via the Loop Line", to: "JR Nara", time: "Approx. 52 min", fare: "Distance fare, not a fixed fare — tap an IC card (passes valid)" },
];

// Model days. "Time there" is a suggested pace, not an official figure; prices are adult.
const halfDayRows = [
  { time: "Total", stop: "Osaka-Namba → Kofuku-ji → Nara Park → Todai-ji → Namba", stay: "About 4 hours", cost: "¥3,060 (trains ¥1,360 + admissions ¥1,700)" },
  { time: "9:00", stop: "Kintetsu Express, Osaka-Namba → Kintetsu-Nara", stay: "34 min", cost: "¥680" },
  { time: "9:40", stop: "Kofuku-ji National Treasure Museum (9:00–17:00, last entry 16:45)", stay: "45 min", cost: "¥900" },
  { time: "10:30", stop: "Nara Park and the deer", stay: "30 min", cost: "Free" },
  { time: "11:00", stop: "Todai-ji Great Buddha Hall (8:00–17:00 Nov–Mar, 7:30–17:30 Apr–Oct)", stay: "45 min", cost: "¥800" },
  { time: "12:00", stop: "Walk back to Kintetsu-Nara (about 20 min), train to Namba", stay: "34 min", cost: "¥680" },
];

const fullDayRows = [
  { time: "Total", stop: "Kyoto → Kofuku-ji → Todai-ji → Nara Park → Kasuga Taisha → Kyoto", stay: "About 8½ hours", cost: "¥4,240 (trains ¥1,440 + admissions ¥2,800)" },
  { time: "8:30", stop: "JR Nara Line Rapid, Kyoto → JR Nara", stay: "41 min", cost: "¥720" },
  { time: "9:30", stop: "Kofuku-ji National Treasure Museum", stay: "45 min", cost: "¥900" },
  { time: "10:30", stop: "Todai-ji Great Buddha Hall + Todaiji Museum (museum from 9:30)", stay: "1 hr 30 min", cost: "¥1,200 set ticket" },
  { time: "12:00", stop: "Lunch, then Nara Park and the deer", stay: "1 hr 45 min", cost: "Free (lunch extra)" },
  { time: "14:00", stop: "Kasuga Taisha, Special Worship of Main Sanctuary (9:00–16:00)", stay: "1 hr", cost: "¥700" },
  { time: "15:00", stop: "Walk back through Nara Park to JR Nara, 16:15 train to Kyoto", stay: "41 min on the train", cost: "¥720" },
];

const passRows = [
  { trip: "Verdict: Nara alone, from Osaka or Kyoto", singles: "¥1,360–¥1,440 return", pass: "¥1,900–¥2,700", result: "✗ No pass — buy singles or tap an IC card" },
  { trip: "Osaka-Namba ↔ Kintetsu-Nara", singles: "¥680 × 2 = ¥1,360", pass: "Kintetsu Rail Pass 1day ¥1,900", result: "✗ Singles ¥540 cheaper" },
  { trip: "Kyoto ↔ JR Nara", singles: "¥720 × 2 = ¥1,440", pass: "Kansai Area Pass 1-day ¥2,700", result: "✗ Singles ¥1,260 cheaper" },
  { trip: "Kyoto ↔ Kintetsu-Nara, Limited Express both ways", singles: "(¥760 + ¥520) × 2 = ¥2,560", pass: "Kintetsu Rail Pass 1day ¥1,900 + ¥1,040 limited express", result: "✗ Pass ¥380 dearer — the ¥520 charge is extra on the pass" },
  { trip: "Kansai Airport → Kyoto, then Kyoto ↔ Nara the same day", singles: "¥2,700 HARUKA One-way + ¥1,440 = ¥4,140", pass: "Kansai Area Pass 1-day ¥2,700", result: "✓ Pass saves ¥1,440" },
];

const compareRows = [
  {
    option: "DIY by train",
    cost: "Local and express fares only, and an IC card covers them",
    flexibility: "Total — go when and where you like",
    effort: "Low — one easy train, then walk",
  },
  {
    option: "Guided day tour",
    cost: "One booking, usually pairing Nara with half of Kyoto",
    flexibility: "Fixed route & timings",
    effort: "Very low — transport and guide sorted",
  },
];

const admissionRows = [
  { ticket: "Half-day total: Kofuku-ji museum + Todai-ji, adult", price: "¥1,700", hours: "Both open at 9:00 or earlier" },
  { ticket: "Todai-ji Daibutsuden (Great Buddha Hall), adult", price: P.adult, hours: "7:30–17:30 Apr–Oct; 8:00–17:00 Nov–Mar" },
  { ticket: `Todai-ji Daibutsuden, ${P.childAges}`, price: P.child, hours: "Same" },
  { ticket: "Daibutsuden + Todaiji Museum, adult / ages 6–12", price: "¥1,200 / ¥600", hours: "Museum 9:30–17:00 (last entry 16:30) Nov–Mar; to 17:30 Apr–Oct" },
  { ticket: "Kofuku-ji National Treasure Museum, adult", price: "¥900", hours: "9:00–17:00, last entry 16:45, daily" },
  { ticket: "Kofuku-ji museum, high/junior high school / elementary", price: "¥800 / ¥500", hours: "Same" },
  { ticket: "Kofuku-ji three-site ticket (Chukondo, Tokondo, museum), adult", price: "¥1,600", hours: "Sold 9:00–16:00" },
  { ticket: "Kasuga Taisha, Special Worship of Main Sanctuary, adult", price: "¥700", hours: "9:00–16:00; closed until noon on some dates" },
  { ticket: "Nara Park and the deer", price: "Free", hours: "Always open" },
];

const whoFor = [
  {
    title: "Do it yourself if…",
    desc: "You want the cheapest, simplest version. Nara is barely an hour from Kyoto or Osaka, the main sights cluster around one walkable park, and you can set your own pace — lingering with the deer or leaving early as you like.",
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
    desc: "You'd rather cover more in one day. Many Nara tours pair it with Kyoto highlights like Arashiyama, Fushimi Inari, or Uji, with transport and an English-speaking guide handling the logistics — efficient if your days are limited.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Go half-day if…",
    desc: "You're short on time. The deer park and Todai-ji can be seen in a focused half-day, leaving the afternoon for Kyoto or Osaka. A full day lets you add Kasuga Taisha and a slower wander through the old streets.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Pick your base — Kyoto or Osaka",
    desc: "Both are under an hour from Nara with no change of train. From Osaka-Namba, take the Kintetsu Express to Kintetsu-Nara (approx. 34 min); from Tennoji, the JR Yamatoji Line Rapid to JR Nara (approx. 36 min). From Kyoto, the Kintetsu Limited Express (approx. 34 min) or the JR Nara Line Rapid (approx. 41 min). Kintetsu-Nara is the closer of the two stations to the park.",
  },
  {
    title: "Start at Kofuku-ji, the first temple out of Kintetsu-Nara",
    desc: "Kofuku-ji is the first temple on the walk east from Kintetsu-Nara. Its National Treasure Museum is ¥900 for an adult and opens 9:00–17:00 (last entry 16:45) every day; a three-site ticket adding the Chukondo and Tokondo halls is ¥1,600 and is sold until 16:00. Read off Kofuku-ji's site on 3 Dec 2026.",
  },
  {
    title: "Head straight for Nara Park and the deer",
    desc: "The park is free to walk through and full of free-roaming deer, many of which bow for the crackers (shika senbei) sold by licensed vendors. They are wild animals, so keep food out of sight until you are ready and watch bags and maps — they will nibble paper.",
  },
  {
    title: "See Todai-ji's Great Buddha — this is the part that costs money",
    desc: `Todai-ji's Daibutsuden, one of the world's largest wooden buildings, houses a monumental bronze Great Buddha, and it is the one ticket on a standard Nara day. Admission is ¥800 for an adult and ¥400 for ages 6 to 12; a combined ticket with the Todaiji Museum is ¥1,200 and ¥600. The hall closes at 17:30 from April to October and 17:00 from November to March. Read off Todai-ji's official site on ${CHECKED}.`,
  },
  {
    title: "Add Kasuga Taisha on a full day",
    desc: "Kasuga Taisha, the atmospheric shrine lined with stone and bronze lanterns, sits a wooded walk beyond Todai-ji. The outer grounds are free; the Special Worship of the Main Sanctuary is ¥700 for an adult and runs 9:00–16:00. It is the natural extra stop on a full day and an easy thing to drop if you are keeping the trip short.",
  },
];

const faqItems = [
  {
    q: "How do I get to Nara from Kyoto or Osaka?",
    a: "By a direct train, with nothing to reserve. From Osaka-Namba the Kintetsu Express reaches Kintetsu-Nara in approx. 34 minutes for ¥680; from Tennoji the JR Yamatoji Line Rapid reaches JR Nara in approx. 36 minutes for ¥510, and from Osaka Station it is approx. 52 minutes. From Kyoto, the JR Nara Line Rapid takes approx. 41 minutes for ¥720, and the Kintetsu Limited Express approx. 34 (¥760 fare plus a ¥520 limited express ticket). Kintetsu-Nara is the closer station to Nara Park; the JR trains are the ones a JR Pass or Kansai Area Pass covers. Times from Nara Prefecture's official travel guide, read 26 Oct 2026; fares from Kintetsu's and JR West's fare tables, read 3 Dec 2026.",
  },
  {
    q: "Should you go to Nara from Kyoto or Osaka?",
    a: "Either works, and the trip is under an hour from both. From Osaka, Kintetsu from Osaka-Namba is the cheapest and simplest: ¥680 and approx. 34 minutes to Kintetsu-Nara, the station nearest the park. From Kyoto, the JR Nara Line Rapid (¥720, approx. 41 minutes) is the pick if you hold a JR Pass or Kansai Area Pass and stops at Inari for Fushimi Inari on the way; the Kintetsu Limited Express is faster (approx. 34 minutes) but costs ¥1,280 with its ¥520 limited express ticket. Fares read 3 Dec 2026.",
  },
  {
    q: "Is a half day enough for Nara?",
    a: "Yes, for the three big sights near Kintetsu-Nara: Kofuku-ji's National Treasure Museum (¥900, from 9:00), the deer of Nara Park (free) and Todai-ji's Great Buddha Hall (¥800). Leaving Osaka-Namba at 9:00 gets you back around 13:00 for ¥3,060 in trains and admissions. A full day adds the Todaiji Museum and Kasuga Taisha's inner sanctuary (¥700, open 9:00–16:00). Admissions read off each temple's and shrine's site on 3 Dec 2026.",
  },
  {
    q: "Do you need a pass for a Nara day trip?",
    a: "Not for Nara alone. A Namba–Nara return by Kintetsu is ¥1,360, against ¥1,900 for the Kintetsu Rail Pass 1day, and a Kyoto–Nara return by JR is ¥1,440, against ¥2,700 for the Kansai Area Pass 1-day. The Kansai Area Pass pays only when the same day also includes a long JR ride, such as arriving at Kansai Airport and taking the HARUKA to Kyoto (¥2,700 one-way). Pass prices read off Kintetsu's and JR West's sites on 3 Dec 2026.",
  },
  {
    q: "Is Nara worth a day trip?",
    a: "For most visitors, yes. In a compact, walkable area you get the free-roaming deer of Nara Park, the Great Buddha at Todai-ji, and the lantern-lined Kasuga Taisha shrine. It's easy to reach from Kyoto or Osaka, works as a half-day or full day, and offers a calmer counterpoint to the bigger cities.",
  },
  {
    q: "Should I do Nara by train or on a guided tour?",
    a: "Going by train is the cheapest and simplest option — Nara is close, the sights cluster around one park, and you control your own pace. A guided tour costs more but often bundles Nara with Kyoto highlights such as Arashiyama, Fushimi Inari, or Uji, with transport and a guide sorted. Choose DIY for budget and flexibility, a tour for convenience and coverage.",
  },
  {
    q: "Are the Nara deer safe, and can I feed them?",
    a: "The deer are wild animals that roam freely, and you can feed them special crackers (shika senbei) sold by licensed vendors around the park. Many will bow for food. Keep crackers hidden until you're ready, feed one at a time, and watch loose paper, maps, and bags — they're known to nibble. Supervise young children, as the deer can get pushy at feeding time.",
  },
  {
    q: "How much does a Nara day trip cost?",
    a: `About ¥3,000 for a half-day from Osaka: the Kintetsu Express from Osaka-Namba is ¥680 each way, Kofuku-ji's National Treasure Museum ¥900 and Todai-ji's Great Buddha Hall ¥800, so ¥3,060 in all. From Kyoto the JR Nara Line is ¥720 each way, or ¥760 plus a ¥520 limited express ticket on the Kintetsu. A full day adds the Todaiji Museum (the set ticket is ¥1,200 instead of ¥800) and Kasuga Taisha's Special Worship of the Main Sanctuary (¥700). Children aged 6 to 12 pay ¥400 at the Great Buddha Hall and elementary pupils ¥500 at Kofuku-ji's museum. Nara Park and the deer are free. Fares and admissions read off the operators' and temples' sites on 3 Dec 2026 and subject to change.`,
  },
  {
    q: "What are Todai-ji's opening hours?",
    a: `The Great Buddha Hall is open 7:30–17:30 from April to October and 8:00–17:00 from November to March. The Todaiji Museum runs 9:30–17:30 with last admission at 17:00 in the April–October period, and 9:30–17:00 with last admission at 16:30 from November to March. This matters on short winter days, and especially on a guided tour whose timings you do not control — a late-running itinerary can reach the hall after the doors have shut. Checked ${CHECKED}.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/nara-day-trip") } });

export default function NaraDayTripPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/nara-day-trip" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/nara-day-trip" />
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
              mainEntity: faqItems.filter((item) => FAQ_SCHEMA_QS.has(item.q)).map((item) => ({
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
              route: "/guides/attractions/nara-day-trip",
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
                { "@type": "ListItem", position: 4, name: "Nara Day Trip", item: "https://www.japan-travel-kit.com/guides/attractions/nara-day-trip" },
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
          <span className={styles.breadCurrent}>Nara Day Trip</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />Route, Times and Costs (2026)
          </h1>
          <p className={styles.heroSubtitle}>
            How to do Nara on your own from Osaka or Kyoto: which train to take, how long the ride is, and a
            half-day and full-day plan with the hours and admissions of Todai-ji, Kofuku-ji and Kasuga Taisha.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Trains and Times", "Half or Full Day"].map((t) => (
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

        {/* Lead paragraph: the whole answer, in the body rather than the hero (16 Nov 2026, C01; 3 Dec 2026, R04). */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            A <strong>Nara day trip from Kyoto or Osaka</strong> is a direct train of under an hour: the Kintetsu
            Express from Osaka-Namba takes <strong>about 34 minutes for ¥680</strong> one way, and the JR Nara Line
            Rapid from Kyoto <strong>about 41 minutes for ¥720</strong> (the Kintetsu Limited Express from Kyoto is
            34 minutes, ¥760 plus a ¥520 ticket). A half-day covers three sights within walking distance of
            Kintetsu-Nara — Kofuku-ji&apos;s National Treasure Museum (¥900), the deer of Nara Park (free) and
            Todai-ji&apos;s Great Buddha Hall (¥800) — for about ¥3,060 with the Namba return. A full day adds Kasuga
            Taisha&apos;s inner sanctuary (¥700, 9:00–16:00). Times from Nara Prefecture&apos;s travel guide
            ({TIMES_CHECKED}); fares and admissions from Kintetsu, JR West and each temple and shrine ({R04_CHECKED}).
          </p>
          <p className={styles.bodyText}>
            Would rather have a guide at Todai-ji and Kasuga Taisha? Our{" "}
            <Link href="/guides/attractions/nara-deer-park-tour">Nara deer park tour</Link> comparison sets the
            English-guided afternoon coach from Kyoto or Osaka against the half-day bus that starts at JR Nara.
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
                <p className={styles.verdictStatLabel}>From Kyoto / Osaka</p>
                <p className={styles.verdictStatValue}>34–41 min, ¥680–¥720</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Main draws</p>
                <p className={styles.verdictStatValue}>Deer, Todai-ji, Kasuga Taisha</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Todai-ji hall</p>
                <p className={styles.verdictStatValue}>¥800 adult</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Nara Park</p>
                <p className={styles.verdictStatValue}>Free</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> Nara is the cheapest good day out in Kansai. It is under an hour by
              train from either Kyoto or Osaka, the park and the deer cost nothing, and the Great Buddha Hall
              at Todai-ji is ¥800 for an adult. A half-day covers Kofuku-ji, the park and Todai-ji; a full
              day adds Kasuga Taisha and a slower wander. Take
              a guided tour only if you want half of Kyoto bolted onto the same day, and check whether the
              ¥800 is in the price, because some itineraries stop at the park.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Browse Nara Day Tours →
              </KlookLink>
              <GygCompareButton slug="nara-day-trip" listing={gygNara} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>Why Nara Makes Such an Easy Day Trip</h2>
          <p className={styles.bodyText}>
            Nara was Japan&apos;s capital long before Kyoto, and it has held onto a quiet, historic feel that
            makes it a refreshing break from the bigger cities. The reason it works so well as a day trip is
            simple geography: it sits roughly an hour by train from both Kyoto and Osaka, and its headline sights
            are clustered around a single large park you can cross on foot.
          </p>
          <p className={styles.bodyText}>
            That compactness means you don&apos;t have to choose between Nara and everything else — many visitors
            fold it into a Kansai itinerary as a half-day, or give it a full day to slow right down. Below are
            the trains from each city and how long they take, what it costs once you arrive, and the order to
            walk the sights in.
          </p>
        </section>

        {/* Trains */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Getting there</span>
          <h2 className={styles.sectionTitle}>Which Train Goes to Nara from Kyoto or Osaka, and How Long Does It Take?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>From Osaka, Kintetsu from Namba (34 min, ¥680); from Kyoto, the JR Nara Line (41 min, ¥720).</strong> Every
            train below runs direct, so there is no change to make, and only the Kintetsu Limited Express from
            Kyoto asks for an extra ticket. Arrive at Kintetsu-Nara if you can: Todai-ji is about 20 minutes on
            foot from there, and JR Nara is further out.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["From", "Train", "Arrives", "Time", "Adult fare"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {trainRows.map((row) => (
                    <tr key={`${row.from}-${row.train}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.train}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.to}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Journey times from Nara Prefecture&apos;s official travel guide, read {TIMES_CHECKED}; Kintetsu fares
            from Kintetsu&apos;s fare table and JR fares from JR West&apos;s fixed-fare list, read {FARES_CHECKED}.
            Osaka Station–Nara is not one of JR West&apos;s fixed fares, so it is charged by distance; tapping an
            ICOCA or other IC card pays it without working it out. Kintetsu is a private railway, so the{" "}
            <Link href="/guides/transport/jr-pass-guide">JR Pass</Link> does not cover it — whether the Kintetsu Rail Pass ever pays for a Nara-only trip is worked out in
            our <Link href="/guides/transport/kintetsu-rail-pass">Kintetsu Rail Pass</Link> guide. Choosing a
            base for this and the Kyoto day trips is covered in{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka">where to stay in Osaka</Link>; Nara as Day 4 of a
            longer trip, after Arashiyama in the morning, is in the <Link href="/guides/attractions/kansai-5-day-itinerary">Kansai 5 day itinerary</Link>. For
            an older pilgrimage route further south, the{" "}
            <Link href="/guides/attractions/kumano-kodo-tour">Kumano Kodo tour</Link> guide covers the guided days
            from Osaka.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED} (fares; journey times 2026-10-26) · {KINTETSU_FARES_URL} · {JR_FARES_URL} ·
            https://www.visitnara.jp/
          </p>
          <Stay22Map place="kyotoStation" />
        </section>

        {/* Kyoto or Osaka (R04) */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Kyoto or Osaka</span>
          <h2 className={styles.sectionTitle}>Should You Go to Nara from Kyoto or Osaka?</h2>
          <p className={styles.bodyText}>
            <strong>Go from whichever city you are sleeping in: the cost gap is ¥40 each way.</strong> From Osaka,
            the Kintetsu from Osaka-Namba (¥680, about 34 minutes) is the easy answer, because it stops at
            Kintetsu-Nara on the edge of the park. From Kyoto, the JR Nara Line Rapid (¥720, about 41 minutes)
            is the one to take on a JR Pass or Kansai Area Pass, and it stops at Inari, so Fushimi Inari fits in
            on the way out; the Kintetsu Limited Express saves about 7 minutes but costs ¥1,280 with its
            limited express ticket. The JR Pass does not cover that Kintetsu train either; our{" "}
            <Link href="/guides/transport/kintetsu-rail-pass#jr-pass">Kintetsu Rail Pass</Link> guide sets the JR and
            Kintetsu routes to Nara and Ise side by side.
          </p>
          <p className={styles.bodyText}>
            If Nara is one of several Kansai days, the{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary">Kyoto 3 day itinerary</Link>,{" "}
            <Link href="/guides/attractions/osaka-3-day-itinerary">Osaka 3 day itinerary</Link> and{" "}
            <Link href="/guides/attractions/kansai-5-day-itinerary">Kansai 5 day itinerary</Link> each place it on
            a day of its own.
          </p>
        </section>

        {/* Half-day and full-day plans (R04) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Model days</span>
          <h2 className={styles.sectionTitle}>Is a Half Day Enough for Nara?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Yes for the three main sights: about 4 hours and ¥3,060 from Osaka-Namba.</strong> Kofuku-ji,
            the deer and Todai-ji sit in a line east of Kintetsu-Nara; a full day adds the Todaiji Museum and
            Kasuga Taisha, whose inner sanctuary closes at 16:00.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>Half day from Osaka-Namba</h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "Where", "Time there", "Adult cost"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {halfDayRows.map((row) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>Full day from Kyoto</h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Time", "Where", "Time there", "Adult cost"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fullDayRows.map((row) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.stay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            &quot;Time there&quot; is a suggested pace, not an official figure. Opening hours and admissions read off
            Todai-ji&apos;s, Kofuku-ji&apos;s and Kasuga Taisha&apos;s own sites on {R04_CHECKED}; the Great Buddha Hall
            opens at 7:30 from April to October and 8:00 from November to March. Kasuga Taisha&apos;s inner
            sanctuary is closed until noon on set dates (the 1st, 11th and 21st of each month among them).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED} · {TODAIJI_URL} · {KOFUKUJI_URL} · {KASUGA_URL}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoUjiNaraDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Guided Todai-ji, Kasuga &amp; Nara Park day on Klook →
            </KlookLink>
            <KlookLink href={NARA_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kyoto &amp; Nara day tour on Klook →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Japan eSIM for maps on the day →
            </KlookLink>
          </div>
        </section>

        {/* Pass question (R04) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Passes</span>
          <h2 className={styles.sectionTitle}>Do You Need a Pass for a Nara Day Trip?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>No, not for Nara alone: a return is ¥1,360 from Namba or ¥1,440 from Kyoto, below every pass.</strong>{" "}
            The Kintetsu Rail Pass 1day is ¥1,900 and the{" "}
            <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> 1-day ¥2,700 (the WEST QR
            version sold since the paper pass ended on 30 September 2026; it reaches JR Nara, not Kintetsu-Nara);
            the second pays only on a day that also includes a long JR ride, such as the HARUKA from Kansai Airport.
            Landing at Kansai Airport, the HARUKA to Kyoto (¥2,700) plus a Kyoto–Nara return (¥1,440) is ¥4,140 in
            singles against ¥2,700 on the 1-day{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link>.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Trip", "Single tickets", "Pass", "Result"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider}>{row.trip}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.singles}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Adult prices. Kintetsu Rail Pass off Kintetsu&apos;s site and WEST QR Kansai Area Pass off JR West&apos;s
            site, read {R04_CHECKED}; the ¥520 Kintetsu limited express charge and the ¥2,700 HARUKA One-way
            Ticket are as read on 27 Nov 2026 for our{" "}
            <Link href="/guides/transport/kintetsu-rail-pass">Kintetsu Rail Pass</Link> and{" "}
            <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> guides, which work through
            the multi-day cases.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED} · {KINTETSU_PASS_URL} · {KANSAI_PASS_URL}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kintetsuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kintetsu Rail Pass on Klook →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kansai Area Pass on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Comparison table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Train vs tour</span>
          <h2 className={styles.sectionTitle}>Should You Go to Nara by Train or on a Guided Tour?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>By train, unless you want half of Kyoto in the same day.</strong> Nara on its own is one
            direct train and a walk; the coach tours earn their place by adding Fushimi Inari, Arashiyama or Uji.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Cost", "Flexibility", "Effort"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.option}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.flexibility}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.effort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Most guided options pair Nara with Kyoto highlights such as Arashiyama, Fushimi Inari or Uji — our{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kyoto and Nara day tour comparison
            </Link>{" "}
            puts four of those itineraries side by side. No tour prices are quoted here, because Klook
            prices change by date — open a listing for the figure on your date.
          </p>
        </section>

        {/* Admissions */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>What it costs</span>
          <h2 className={styles.sectionTitle}>What Do Todai-ji, Kofuku-ji and Kasuga Taisha Cost, and When Are They Open?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>¥800, ¥900 and ¥700 for an adult, and all three are open by 9:00.</strong> The deer park — the
            thing most people come for — costs nothing, so a half-day with Kofuku-ji&apos;s museum and the Great
            Buddha Hall is ¥1,700 in admissions.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Price", "Hours"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {admissionRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Read off Todai-ji&apos;s, Kofuku-ji&apos;s and Kasuga Taisha&apos;s official sites on {R04_CHECKED}. Todai-ji
            takes cash only, and groups pay less at all three. Subject to change — confirm before you go.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED} · {TODAIJI_URL} · {KOFUKUJI_URL} · {KASUGA_URL}
          </p>
        </section>

        {/* Who is it for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Which suits you</span>
          <h2 className={styles.sectionTitle}>How Should You Do Nara?</h2>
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

        {/* Route / steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>What Order Should You See Nara In?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            West to east from the station: Kofuku-ji, then the deer lawns, then Todai-ji, with Kasuga Taisha last
            on a full day.
          </p>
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
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Further along the Kintetsu line, the <Link href="/guides/attractions/iga-ninja-museum-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Iga Ninja Museum</Link> is ¥1,000 for adults; change at Iga-Kambe for the Iga Railway.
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

        <KlookTourPicks
          heading="Nara With Kyoto, in One Day"
          intro="The guided itineraries that fold Nara Park and Todai-ji into a Kyoto day out of Osaka, plus the Osaka pass if you are basing yourself there. Open a listing for the current price on your date."
          tours={[
            {
              title: "Kyoto & Nara day trip: Kiyomizu-dera, Fushimi Inari & Nara Park",
              desc: "The temple-and-shrine version of the day, departing from either Osaka or Kyoto",
              url: NARA_TOUR_URL,
            },
            kyotoNaraArashiyamaTour,
            arashiyamaNaraTodaijiTour,
            osakaAmazingPass,
          ]}
        />

        {/* Tours only. The train advice above — which is what this page actually
            recommends — has no affiliate link on either platform and gains none here. */}
        <GygCompare
          slug="nara-day-trip"
          heading="Nara Tours on GetYourGuide"
          intro="Going by train stays the cheap, easy answer and needs no booking at all. But if you want a guide at Todai-ji, or Nara folded into a Kyoto day, GetYourGuide carries its own guided walks and day trips — including half-day versions, which Nara suits better than a full one."
          listings={[gygNara, gygNaraFromOsaka]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 6 Nov 2026: three nights in Kyoto, with a day trip. */}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto 3 Day Itinerary (2026): Day by Day, and What to Book</p>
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
            <Link href="/guides/attractions/japan-matcha-experiences" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10h13v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
                  <path d="M17 11h2a2 2 0 0 1 0 4h-2" />
                  <path d="M6 6c0-1 1-1.5 1-2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Matcha Experiences in Japan (2026): Uji, Kyoto and Tokyo Tea Houses Compared</p>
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
                <p className={styles.relatedTitle}>Osaka Amazing Pass 2026: Price, Free Attractions &amp; Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18l6-13 5 8 3-4 4 9z" />
                  <line x1="2" y1="21" x2="22" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto and Nara Day Tour From Osaka (2026): Which Itinerary to Book</p>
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
                <p className={styles.relatedTitle}>Things to Do in Kyoto (2026): Temples, Timing and What to Book</p>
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
            <Link href="/guides/transport/haruka-vs-nankai-rapit" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Haruka vs Nankai Rapi:t (2026): Kansai Airport to Osaka &amp; Kyoto</p>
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
            <h2 className={styles.ctaBannerTitle}>Plan your Nara day</h2>
            <p className={styles.ctaBannerDesc}>
              Going independently by train is cheap and easy. If you&apos;d rather pack more into one day, a
              guided tour can pair Nara with Kyoto highlights and sort the transport for you.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Browse Nara Day Tours →
              </KlookLink>
              <GygCompareButton slug="nara-day-trip" listing={gygNara} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
