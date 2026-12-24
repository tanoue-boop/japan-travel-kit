import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import NextStepCards from "../../../components/NextStepCards";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  iseFutamiBusTourOsaka,
  iseShrineOkageGuidedTour,
  jrKansaiAreaPass,
  kintetsuRailPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  naraHotels,
  osakaStayAreas,
} from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";
import { KintetsuJrTable, KintetsuMapLinks, KintetsuPassTable } from "../../../components/KintetsuJrFacts";
import Stay22Map from "../../../components/Stay22Map";

/**
 * ---------------------------------------------------------------------------
 * /guides/transport/kintetsu-rail-pass — written 4 Nov 2026
 *
 * Sourcing, all read on 4 November 2026:
 *
 *   - kintetsu.co.jp/foreign/english/ticket/ and its krp_1day, krp_2day, krp_5day,
 *     krp_5dayplus, get, conditions and eticket pages, plus /faq/ — prices, age
 *     rules, zones, buses, limited express rule, activation, 180-day start rule.
 *   - kintetsu.co.jp/railway/Dia/pdf/price_limited_express_{a,b,c,d,e}.pdf — basic
 *     fares and limited express charges between limited express stops. These PDFs
 *     were produced in 2023, so they were cross-checked against
 *     kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf, Kintetsu's fare table
 *     as of 14 March 2026. Its distance bands agree with the PDF fares we print
 *     (¥680 for 31–35 km, ¥760 for 36–40 km, ¥2,170 for 131–140 km), and no fare
 *     revision after 2023 could be found.
 *
 * Carried from our own pages with their dates: WEST QR Kansai Area Pass prices
 * (kansai-area-pass) and the Kyoto–Nara journey times (japan-first-time-itinerary).
 *
 * Deliberately absent: bus fares, which is why the 5day Plus has no break-even
 * row, and any JR single fare to Nara, which no operator page we read prints.
 * No Klook price appears.
 *
 * Re-read on 27 November 2026 (Nov 27 R07):
 *   - kintetsu.co.jp/foreign/english/ticket/ — the four pass prices, unchanged.
 *   - kintetsu.co.jp/senden/aoniyoshi/ and its fare image img_price202603.png —
 *     AONIYOSHI basic fare / limited express charge / special car charge per adult:
 *     Osaka-Namba–Kintetsu-Nara (680) 520 210, Kyoto–Kintetsu-Nara (760) 520 210,
 *     Osaka-Namba–Kyoto (1,140) 920 210. Runs daily except, in principle, Thursdays.
 *     The basic fares match the Nov 4 figures in the fare table.
 *   - kintetsu.co.jp/foreign/english/about/limited_express/type.html — AONIYOSHI is
 *     a limited express, so a Limited Express ticket is needed on top of the fare.
 *   - japanrailpass.net/en/use/conditions-for-use/ — the JR Pass covers JR Group
 *     trains and buses, the Tokyo Monorail and a few named non-JR sections, and
 *     lines run by other companies need a separate fare. Kintetsu is not named.
 *
 * Re-read on 4 December 2026 (Dec 4 R08): krp_1day / krp_2day / krp_5day /
 * krp_5dayplus — ¥1,900 / ¥3,700 / ¥4,900 / ¥6,700 adult, ¥950 / ¥1,850 / ¥2,450 /
 * ¥3,350 child, and "KINTETSU RAIL PASS alone does not allow you to board Limited
 * Express trains" on all four; japanrailpass.net conditions-for-use, separate fare on
 * lines operated by companies other than JR. Ise-Kumano-Wakayama Area Tourist Pass
 * ¥16,500 is carried from our ise-kumano-wakayama-area-pass page (touristpass.jp,
 * 28 Nov 2026). Last checked dates below on the pass and JR Pass rows moved to 12-04;
 * the fare rows keep their own dates.
 *
 * Dec 12 R04: the four pass pages re-read (prices unchanged), plus the purchase guidance (online
 * digital ticket or an agency outside Japan), the route map pages, japanrailpass.net's route page
 * (Rapid Mie: Ise Railway Kawarada–Tsu needs a separate fare), JR West's fixed fares (p.41) and Ise
 * City's access page. Sources and the shared tables are in components/KintetsuJrFacts.tsx. The old
 * "Does the JR Pass Cover Kintetsu?" section became the JR-vs-Kintetsu table section; the pass table
 * became the shared table B (buses and where to buy). Title unchanged on purpose.
 * ---------------------------------------------------------------------------
 */

const CHECKED = checkedLabel("2026-12-12");
const FARES_CHECKED = checkedLabel("2026-11-04");
const KANSAI_CHECKED = checkedLabel("2026-11-03");
const ISE_PASS_CHECKED = checkedLabel("2026-11-28");
const LAST_CHECKED = "2026-12-12";
const AONI_CHECKED = checkedLabel("2026-11-27");
const AONI_LAST_CHECKED = "2026-11-27";

const OFFICIAL_AONIYOSHI_URL = "https://www.kintetsu.co.jp/senden/aoniyoshi/";
const OFFICIAL_FARES_URL = "https://www.kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf";

const ROUTE = "/guides/transport/kintetsu-rail-pass";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const TITLE = "Kintetsu Rail Pass 2026: 1, 2, 5-Day Prices & Is It Worth It";
// Dec 19 C01: "kintetsu railway" (639 impressions, position 6) is the landing query, so the meta and
// the first paragraph now open with Kintetsu Railway itself. Title kept (changed twice already).
// Fare bands ¥680 (31–35 km) and ¥760 (36–40 km) re-read in kirotei_20260314.pdf on 19 Dec 2026.
const DESCRIPTION =
  "Kintetsu Railway 2026: Osaka-Namba–Nara ¥680 (about 34 min), Kyoto–Nara ¥760; no JR Pass. Kintetsu Rail Pass ¥1,900–¥6,700, limited express extra.";

const smallNote = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** Table 2 — coverage. */
const coverageRows = [
  {
    service: "The answer",
    allowed: "Kintetsu trains only",
    note: "Local and express trains in your zone, with no extra ticket. Limited express trains (AONIYOSHI, HINOTORI, Shimakaze and the rest) need a limited express ticket on top. No JR, Osaka Metro or airport trains.",
  },
  {
    service: "Kintetsu local and express trains",
    allowed: "✓ Inside your zone",
    note: "Kintetsu confirms EXPRESS and LOCAL types can be boarded on a pass or basic fare ticket alone. The zone depends on the pass.",
  },
  {
    service: "Limited Express trains",
    allowed: "✗ Separate ticket",
    note: "Kintetsu says the pass alone does not let you board. All seats are reserved, and you buy a Limited Express ticket on top. The pass replaces the basic fare only.",
  },
  {
    service: "Special seats on tourist trains",
    allowed: "✗ Extra charge",
    note: "Shimakaze, HINOTORI, Blue Symphony and AONIYOSHI are limited express types, so the same rule applies, and premium seats cost more again.",
  },
  {
    service: "Iga Tetsudo line",
    allowed: "✓ 5day and Plus",
    note: "Named on both 5-day pages. Show the mini ticket to staff rather than scanning.",
  },
  {
    service: "Cable cars",
    allowed: "✓ Where named",
    note: "Kintetsu's digital ticket guide explains boarding the cable car by showing the mini ticket to staff. The 1day zone names Toriimae–Ikomasanjo.",
  },
  {
    service: "Ropeways",
    allowed: "✗ Never",
    note: "Kintetsu says passes cannot be used on ropeways, so the Gozaisho Ropeway is not on the 5day Plus, even though its buses are.",
  },
  {
    service: "Buses",
    allowed: "◐ Depends on pass",
    note: "1day and 2day: Nara Kotsu only. 5day: none. 5day Plus: Nara Kotsu, Mie Kotsu and the Toba Kamome bus.",
  },
  {
    service: "Osaka Metro, Kyoto subway and Hanshin",
    allowed: "✗ Not covered",
    note: "If a through train leaves Kintetsu, stop at the last Kintetsu station (Nagata, Osaka-Namba or Takeda) or buy a regular ticket at your boarding station.",
  },
  {
    service: "JR lines and Kansai Airport trains",
    allowed: "✗ Not covered",
    note: "This is a Kintetsu product and it reaches neither airport train. Plan the airport run separately.",
  },
];

/** Table 3 — fares, adult, from Kintetsu's own fare tables. */
const fareRows = [
  { journey: "The answer", basic: "The pass covers this", express: "You always pay this", total: "Without a pass" },
  { journey: "Osaka-Namba → Kintetsu-Nara", basic: "¥680", express: "¥520", total: "¥1,200" },
  { journey: "Kyoto → Kintetsu-Nara", basic: "¥760", express: "¥520", total: "¥1,280" },
  { journey: "Osaka-Namba → Kyoto", basic: "¥1,140", express: "¥920", total: "¥2,060" },
  { journey: "Osaka-Namba → Ise-shi", basic: "¥2,170", express: "¥1,340", total: "¥3,510" },
  { journey: "Osaka-Namba → Kashikojima", basic: "¥2,770", express: "¥1,640", total: "¥4,410" },
  { journey: "Kyoto → Ise-shi", basic: "¥2,430", express: "¥1,640", total: "¥4,070" },
  { journey: "Kintetsu-Nagoya → Ise-shi", basic: "¥1,740", express: "¥1,340", total: "¥3,080" },
  { journey: "Kintetsu-Nagoya → Kashikojima", basic: "¥2,370", express: "¥1,640", total: "¥4,010" },
  { journey: "Osaka-Namba → Kintetsu-Nagoya", basic: "¥2,860", express: "¥1,930", total: "¥4,790" },
];

/** Table 4 — break-even on basic fares, since the pass never pays the express charge. */
const worthRows = [
  {
    plan: "The answer",
    sum: "One out-and-back rarely pays; two connected journeys usually do",
    pass: "Any",
    verdict: "Add up your basic fares",
  },
  {
    plan: "Osaka ⇄ Nara and back",
    sum: "¥680 × 2 = ¥1,360",
    pass: "1day ¥1,900",
    verdict: "✗ ¥540 short",
  },
  {
    plan: "Kyoto ⇄ Nara and back",
    sum: "¥760 × 2 = ¥1,520",
    pass: "1day ¥1,900",
    verdict: "✗ ¥380 short",
  },
  {
    plan: "Osaka → Nara → Kyoto → Osaka in one day",
    sum: "¥680 + ¥760 + ¥1,140 = ¥2,580",
    pass: "1day ¥1,900",
    verdict: "✓ ¥680 saved",
  },
  {
    plan: "That triangle plus another Nara return from Osaka the next day",
    sum: "¥2,580 + ¥1,360 = ¥3,940",
    pass: "2day ¥3,700",
    verdict: "✓ ¥240 saved",
  },
  {
    plan: "Kyoto → Ise-shi, then Ise-shi → Osaka-Namba",
    sum: "¥2,430 + ¥2,170 = ¥4,600",
    pass: "5day ¥4,900",
    verdict: "✗ ¥300 short",
  },
  {
    plan: "Kyoto → Ise-shi → Osaka-Namba, plus an Osaka ⇄ Nara return",
    sum: "¥4,600 + ¥1,360 = ¥5,960",
    pass: "5day ¥4,900",
    verdict: "✓ ¥1,060 saved",
  },
  {
    plan: "Osaka ⇄ Ise-shi return",
    sum: "¥2,170 × 2 = ¥4,340",
    pass: "5day ¥4,900",
    verdict: "✗ ¥560 short",
  },
  {
    plan: "Osaka ⇄ Kashikojima return",
    sum: "¥2,770 × 2 = ¥5,540",
    pass: "5day ¥4,900",
    verdict: "✓ ¥640 saved",
  },
  {
    plan: "Nagoya ⇄ Ise-shi return",
    sum: "¥1,740 × 2 = ¥3,480",
    pass: "5day ¥4,900",
    verdict: "✗ ¥1,420 short",
  },
  {
    plan: "Nagoya ⇄ Kashikojima return",
    sum: "¥2,370 × 2 = ¥4,740",
    pass: "5day ¥4,900",
    verdict: "✗ ¥160 short",
  },
  {
    plan: "Osaka → Ise-shi → Nagoya, plus an Osaka ⇄ Nara return",
    sum: "¥2,170 + ¥1,740 + ¥1,360 = ¥5,270",
    pass: "5day ¥4,900",
    verdict: "✓ ¥370 saved",
  },
];

/** Table 5 — Kintetsu or JR for Nara. */
const compareRows = [
  {
    item: "The answer",
    kintetsu: "A Namba hotel, Nara, Ise or Yoshino",
    jr: "A Kansai Airport arrival, or a trip mostly on JR",
  },
  {
    item: "Price",
    kintetsu: "¥1,900 for 1 day, or ¥680 single from Osaka-Namba",
    jr: `¥2,700 for 1 day to ¥6,700 for 4 days, read ${KANSAI_CHECKED}`,
  },
  {
    item: "Station in Nara",
    kintetsu: "Kintetsu-Nara, the closer of the two to Nara Park on foot",
    jr: "JR Nara, a little further from the park",
  },
  {
    item: "Nara from Kyoto",
    kintetsu: "About 34 minutes by limited express (a surcharge the pass does not cover)",
    jr: "About 41 minutes by JR Rapid",
  },
  {
    item: "Kansai Airport",
    kintetsu: "Not covered",
    jr: "The Haruka is on the pass",
  },
  {
    item: "Buses in Nara",
    kintetsu: "Nara Kotsu on the 1day, 2day and 5day Plus, not on the 5day",
    jr: "Not covered",
  },
  {
    item: "Ise Grand Shrine",
    kintetsu: "The 5day (¥4,900) and 5day Plus reach Ise-shi, Toba and Kashikojima",
    jr: `Not covered. JR's Ise-Kumano-Wakayama Area Tourist Pass is ¥16,500 for 5 days, read ${ISE_PASS_CHECKED}`,
  },
  {
    item: "Further reach",
    kintetsu: "Ise, Shima and Nagoya on the 5-day passes",
    jr: "Kobe, Himeji and the rest of JR West's Kansai area",
  },
];

/** Table 6 — AONIYOSHI, adult, per person when a twin seat is shared by two. */
const aoniyoshiRows = [
  {
    journey: "The answer",
    basic: "Covered by the pass",
    express: "Pay on top",
    special: "Pay on top",
    withPass: "¥730–¥1,130",
  },
  { journey: "Osaka-Namba ⇄ Kintetsu-Nara", basic: "¥680", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "Kyoto ⇄ Kintetsu-Nara", basic: "¥760", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "Osaka-Namba ⇄ Kyoto", basic: "¥1,140", express: "¥920", special: "¥210", withPass: "¥1,130" },
];

const buySteps = [
  {
    title: "Buy online, or through an agency abroad",
    desc: `Kintetsu sells the pass as a digital ticket online, 24 hours a day, and through overseas travel agencies, Klook among them. A reservation holds up to four tickets. Checked ${FARES_CHECKED}.`,
  },
  {
    title: "There is nothing to pick up",
    desc: "The pass is a live QR code on your phone, so there is no paper ticket to collect at a counter. Kintetsu's own version opens from your voucher in a browser, and Klook's blog describes activating in its app. Follow your voucher's instructions if the listing says otherwise.",
  },
  {
    title: "Start within 180 days, and activate on the day",
    desc: "Kintetsu says the pass must start within 180 days of purchase. Tap Activate Tickets on your first day. It cannot be undone, and activating one mini ticket activates them all.",
  },
  {
    title: "Scan a live screen at the gate",
    desc: "Screenshots do not work, since the QR code refreshes every 5 minutes, and you need an internet connection. Turn off browser auto-translate and dark mode. For a group on one phone, the others go through first and the phone holder last.",
  },
  {
    title: "Buy limited express seats separately",
    desc: "Book them on Kintetsu's site or at a limited express counter or machine. You can buy the limited express ticket alone and use the pass in place of the basic fare. Tickets bought through a site are changed through that site.",
  },
  {
    title: "Carry your passport",
    desc: "The pass is for foreign visitors with Temporary Visitor status, cannot be transferred, and Kintetsu asks you to carry your passport so you can show it. Klook's listing states it is not available to Japanese passport holders or residents.",
  },
  {
    title: "Know the refund rules before you pay",
    desc: "Kintetsu's conditions state refunds for passes bought online or through an agent cannot be given at a station ticket office, and none is given for delays. Activation cannot be cancelled. If you buy through Klook, its cancellation terms on the listing apply.",
  },
];

const faqItems = [
  {
    q: "How much is the Kintetsu Rail Pass?",
    a: `The Kintetsu Rail Pass costs ¥1,900 for the 1day, ¥3,700 for the 2day, ¥4,900 for the 5day and ¥6,700 for the 5day Plus, for an adult aged 12 or over. Children aged 6 to 11 pay ¥950, ¥1,850, ¥2,450 and ¥3,350, and under-6s ride free. Limited express tickets are extra on all four. Read off kintetsu.co.jp on ${CHECKED}.`,
  },
  {
    q: "Which Kintetsu pass is best for Nara and Kyoto?",
    a: `The 1day (¥1,900) for Osaka, Nara and Kyoto in one day, the 2day (¥3,700) if a second day adds Asuka, Yoshino or the Nara Kotsu buses, and no pass for a single return. An Osaka-Namba to Nara return is ¥1,360 and a Kyoto to Nara return ¥1,520, both below the ¥1,900 1day. It pays when you do Osaka, Nara and Kyoto as a triangle in one day (¥2,580 in basic fares, ¥680 saved). These sums use basic fares, because the pass never covers the limited express charge.`,
  },
  {
    q: "Can you use the JR Pass on the Kintetsu Railway?",
    a: "No. The JR Pass covers no Kintetsu train, limited express or not: Kintetsu is a separate private railway and is not among the few non-JR sections the pass names, and the JR Kansai Area Pass does not cover it either. JR Pass holders can ride JR instead: Kyoto to JR Nara on the JR Nara Line Rapid in about 41 minutes, or Nagoya to Ise-shi on the JR Rapid Mie in about 1 hour 20 minutes, paying only the Ise Railway section between Kawarada and Tsu.",
  },
  {
    q: "How much is the Kintetsu Railway from Osaka or Kyoto to Nara?",
    a: "¥680 from Osaka-Namba to Kintetsu-Nara and ¥760 from Kyoto to Kintetsu-Nara for an adult, from Kintetsu's fare table in force since 14 March 2026. A limited express adds ¥520 on either route and takes about 34 minutes; express and local trains need only the fare.",
  },
  {
    q: "Is the Kintetsu limited express included in the Kintetsu Rail Pass?",
    a: "No. All four passes cover only the basic fare, so you buy a limited express ticket on top: ¥520 from Osaka-Namba to Nara, ¥920 from Osaka-Namba to Kyoto and ¥1,340 to Ise-shi on a standard seat. The JR Pass covers neither. The AONIYOSHI sightseeing train also needs a special car ticket: ¥520 + ¥210 = ¥730 per adult between Osaka-Namba or Kyoto and Kintetsu-Nara, or ¥920 + ¥210 = ¥1,130 between Osaka-Namba and Kyoto, when two share a twin seat. It runs daily except, in principle, Thursdays.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KintetsuRailPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Transport", item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: "Kintetsu Rail Pass", item: URL },
              ],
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
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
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
          <Link href="/guides/transport" className={styles.breadLink}>Transport</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Kintetsu Rail Pass</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Kintetsu Rail Pass 2026: <br />1, 2, 5-Day Prices &amp; Is It Worth It
          </h1>
          <p className={styles.heroSubtitle}>
            Four digital passes for Kintetsu trains around Osaka, Nara, Kyoto, Nagoya and Ise-Shima. Here is what each
            one costs and the fares that show which trips pay it back.
          </p>
          <div className={styles.heroBadges}>
            {[`Prices checked ${CHECKED}`, "Official Kintetsu figures", "Break-even arithmetic"].map((t) => (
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

        {/* Quick Answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1day / 2day</p>
                <p className={styles.verdictStatValue}>¥1,900 / ¥3,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>5day / 5day Plus</p>
                <p className={styles.verdictStatValue}>¥4,900 / ¥6,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Children (6–11)</p>
                <p className={styles.verdictStatValue}>Half price</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Limited express</p>
                <p className={styles.verdictStatValue}>Extra ticket</p>
              </div>
            </div>
            {/* Answer-first: this is the article's first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>Kintetsu Railway</strong> runs from Osaka-Namba to Kintetsu-Nara for{" "}
              <strong>¥680</strong> (about 34 minutes by limited express, which adds ¥520) and from Kyoto to
              Kintetsu-Nara for <strong>¥760</strong>, and the <strong>JR Pass is not valid on it</strong>. Its{" "}
              <strong>Kintetsu Rail Pass</strong> costs <strong>¥1,900 for 1 day</strong>,{" "}
              <strong>¥3,700 for 2 days</strong>, <strong>¥4,900 for 5 days</strong> and <strong>¥6,700 for the 5day
              Plus</strong> per adult (children ¥950 to ¥3,350), read off kintetsu.co.jp on {CHECKED}; the limited
              express ticket is always extra.
            </p>
            <p className={styles.verdictText}>
              <strong>Can you use the JR Pass on the Kintetsu Railway? No.</strong> Kintetsu is a separate private railway, so the
              JR Pass covers none of its trains, and its limited express tickets are separate too. With a JR Pass,
              ride JR instead: Kyoto to JR Nara takes about 41 minutes (¥720 without a pass), and Nagoya to Ise-shi
              on the JR Rapid Mie about 1 hour 20 minutes, where the pass still leaves the Ise Railway section
              between Kawarada and Tsu to pay.
            </p>
            <p className={styles.verdictText}>
              The 1day and 2day cover Kintetsu lines around Osaka, Nara and Kyoto, while both 5-day passes reach Nagoya
              and Ise-Shima. The pass pays on two connected journeys, such as Osaka, Nara and Kyoto in one day (¥2,580 in
              fares), not on a plain Nara return (¥1,360).
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink
                href={kintetsuRailPass.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
                style={{ flex: "1 1 200px" }}
              >
                Kintetsu Rail Pass on Klook →
              </KlookLink>
              <KlookLink
                href={kyotoNaraKiyomizuTour.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
                style={{ flex: "1 1 200px" }}
              >
                Or a Guided Nara Day →
              </KlookLink>
              <KlookLink
                href={klookEsim.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
                style={{ flex: "1 1 200px" }}
              >
                {klookEsim.ctaLabel}
              </KlookLink>
            </div>
          </div>
        </div>

        <NextStepCards
          set={{
            heading: "Next step: data for the QR pass, then the pass itself",
            intro: "The pass is a live QR code that refreshes every 5 minutes, so the gate needs your phone online.",
            cards: [
              {
                kind: "eSIM",
                title: "Klook Japan eSIM",
                why: "Screenshots are refused at the gate, so keep data on for the whole trip.",
                cta: "See Klook eSIM plans →",
                href: klookEsim.url,
              },
              {
                kind: "Rail pass",
                title: "Kintetsu Rail Pass (1, 2 or 5 days)",
                why: "Osaka, Nara and Kyoto on the 1day and 2day; Nagoya and Ise-Shima on the 5-day passes.",
                cta: "Check the Kintetsu Rail Pass →",
                href: kintetsuRailPass.url,
              },
              {
                kind: "Hotel",
                title: "Hotels in Namba",
                why: "Osaka-Namba is where the Kintetsu trains to Nara start.",
                cta: "See hotels on Klook →",
                href: osakaStayAreas[1].url,
              },
            ],
          }}
        />

        <EsimCtaTop />

        {/* JR Pass vs Kintetsu (Dec 12 R04) */}
        <section className={styles.comparisonSection} id="jr-pass">
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>Can You Use the JR Pass on the Kintetsu Railway?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            No: the JR Pass covers no Kintetsu train, limited express or not, because Kintetsu is not a JR company and
            is not among the few non-JR sections the pass names. On the four trips visitors ask about, the JR Pass
            route and the Kintetsu route compare like this. The JR Kansai Area Pass does not cover Kintetsu either.
          </p>
          <KintetsuJrTable locale="en" />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            So with a{" "}
            <Link href="/guides/transport/jr-pass-guide" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR Pass
            </Link>
            , Nara from Kyoto is an easy JR day, and Ise from Nagoya works on the Rapid Mie with the Ise Railway
            fare on top. From Osaka to Ise there is no direct JR line, which is where Kintetsu&apos;s 1 hour 45 minute
            limited express, and a Kintetsu Rail Pass, come in.
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>How Much Is the Kintetsu Rail Pass?</h2>
          <p className={styles.bodyText}>
            The Kintetsu Rail Pass costs ¥1,900 (1day), ¥3,700 (2day), ¥4,900 (5day) or ¥6,700 (5day plus) per adult,
            and children aged 6 to 11 pay half. The difference is mostly how far each reaches and which buses come
            with it: the 1day and 2day stay around Osaka, Nara and Kyoto, the 5-day passes reach Nagoya, Ise and Shima,
            and only the 5day plus adds the Ise-Shima buses.
          </p>
          <KintetsuPassTable locale="en" />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Each pass also carries benefits at about 40 facilities (1day and 2day) or about 70 (5-day passes), one use
            per facility. Limited express charges (¥520 Namba–Nara, ¥920 Namba–Kyoto, ¥1,340 to Ise-shi on a standard
            seat) are in the fare table further down.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kintetsuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Book the Kintetsu Rail Pass (1, 2 or 5 days) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Would rather have a guide? The Kyoto and Nara tour takes care of the day from Osaka or Kyoto, and the Ise
            tour covers the shrines once you arrive in Ise:
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={kyotoNaraKiyomizuTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kyoto and Nara Day Tour →
            </KlookLink>
            <KlookLink href={iseShrineOkageGuidedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Ise Jingu Guided Tour →
            </KlookLink>
          </div>
        </section>

        {/* Coverage */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>What it covers</span>
          <h2 className={styles.sectionTitle}>What Does the Kintetsu Rail Pass Cover?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Service", "On the pass?", "What that means"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coverageRows.map((row) => (
                    <tr key={row.service}>
                      <td className={styles.tdProvider}>{row.service}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Read off Kintetsu&apos;s pass, conditions, digital ticket and FAQ pages on {FARES_CHECKED}; prices and the
            limited express rule read again on {CHECKED}.
          </p>
        </section>

        {/* Map (Dec 12 R04) */}
        <section className={styles.bodySection} id="map">
          <span className={styles.sectionLabel}>Map</span>
          <h2 className={styles.sectionTitle}>Kintetsu Rail Pass Map: Where Can You Ride?</h2>
          <p className={styles.bodyText}>
            On the 1day, Osaka-Namba to Kintetsu-Nara, Kyoto to Tsutsui, Nagata to Ikoma and the Ikoma cable car
            (Toriimae–Ikomasanjo); on the 2day, every
            Kintetsu line in Osaka, Nara and Kyoto prefectures; on both 5-day passes, every Kintetsu line from
            Osaka-Namba, Kyoto and Kintetsu-Nagoya to Ise-shi, Toba and Kashikojima, plus the Iga Tetsudo line. The
            5day plus also covers Nara Kotsu buses and four Mie bus areas.
          </p>
          <KintetsuMapLinks locale="en" />
        </section>

        {/* Limited express */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Limited express</span>
          <h2 className={styles.sectionTitle}>Is the Kintetsu Limited Express Included in the Kintetsu Rail Pass?</h2>
          <p className={styles.bodyText}>
            No: neither the Kintetsu Rail Pass nor the JR Pass includes the Kintetsu limited express, so you buy a
            limited express ticket (¥520 Osaka-Namba–Nara, ¥920 Osaka-Namba–Kyoto, ¥1,340 to Ise-shi). Kintetsu says the
            pass alone does not let you board one, and all limited express seats are reserved. In
            practice the pass replaces the basic fare, and you add the charge in the third column of the table below.
            Express and local trains need nothing extra. So the choice on any trip is whether the time saved is worth
            the charge, not whether the pass allows it.
          </p>
          <p className={styles.bodyText}>
            You can buy a Limited Express-only ticket online, choosing your seat, or at a station counter or machine.
            The online ticket allows up to three free train changes. A ticket otherwise changes once, before departure.
            Refunds are only before the train leaves, less a handling charge.
          </p>
        </section>

        {/* AONIYOSHI */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>AONIYOSHI</span>
          <h2 className={styles.sectionTitle}>Can I Ride the AONIYOSHI With the Kintetsu Rail Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes, but you pay ¥730 to ¥1,130 on top per adult. The AONIYOSHI is a sightseeing limited express between
            Osaka-Namba, Kintetsu-Nara and Kyoto, so the pass covers the basic fare and you buy the limited express
            ticket and the special car ticket. It runs daily except, in principle, Thursdays, and Kintetsu does not sell
            connecting limited express tickets with it.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Journey", "Basic fare", "Limited express", "Special car", "You pay with the pass"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {aoniyoshiRows.map((row) => (
                    <tr key={row.journey}>
                      <td className={styles.tdProvider}>{row.journey}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.basic}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.special}</td>
                      <td className={styles.tdPrice}>{row.withPass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={smallNote}>
            Adult, per person, when two share a twin seat or three or four share a salon seat; children pay half,
            rounded up to ¥10. One person alone in a twin seat also buys a child limited express and special car
            ticket. From Kintetsu&apos;s AONIYOSHI page, read {AONI_CHECKED}.
          </p>
          <p className={styles.bodyText} style={smallNote}>
            Last checked: {AONI_LAST_CHECKED} · {OFFICIAL_AONIYOSHI_URL}
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Break-even</span>
          <h2 className={styles.sectionTitle}>Which Kintetsu Pass Is Best for Nara and Kyoto?</h2>
          <p className={styles.bodyText}>
            The 1day (¥1,900) if you do Osaka, Nara and Kyoto in one day; the 2day (¥3,700) if you add Asuka, Yoshino or
            the Nara Kotsu buses to Horyuji on a second day; and no pass at all for a single Nara return. It pays only
            with two connected journeys: a plain Osaka–Nara return (¥1,360) or Kyoto–Nara return (¥1,520) costs
            less than the ¥1,900 1day, while Osaka, Nara and Kyoto in one day (¥2,580) saves ¥680. Add up the basic fares for your own days. The limited express charge does not belong in this sum, because
            you pay it with or without a pass. All fares below are adult, one way, from Kintetsu&apos;s own tables. Half
            the adult fare, rounded up to the nearest ¥10, gives the child fare.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Journey (one way)", "Basic fare", "Limited express charge", "Both"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map((row) => (
                    <tr key={row.journey}>
                      <td className={styles.tdProvider}>{row.journey}</td>
                      <td className={styles.tdPrice}>{row.basic}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            From Kintetsu&apos;s limited express fare tables, cross-checked on {FARES_CHECKED} against its fare table as
            of 14 March 2026. The Osaka-Namba, Kyoto and Nara rows were read again on {AONI_CHECKED} from Kintetsu&apos;s
            AONIYOSHI fare table and are unchanged. The limited express figures are the standard charge, and premium
            seats cost more.
          </p>
          <p className={styles.bodyText} style={smallNote}>
            Last checked: {AONI_LAST_CHECKED} (Osaka, Kyoto and Nara fares) and 2026-11-04 (Ise and Nagoya fares) ·{" "}
            {OFFICIAL_AONIYOSHI_URL} · {OFFICIAL_FARES_URL}
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1.5rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Your trip", "Basic fares", "Pass", "Verdict"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {worthRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>The pattern:</strong> one out-and-back rarely pays, and two connected journeys usually do. Facility
            benefits and buses can tip a close call, but the bus fares are not confirmed here, so they are not in these sums.
            That also means the <strong>5day Plus</strong> has no row here. Its ¥1,800 on top of the 5day is worth paying
            only if you will ride the Ise, Toba and Shima buses several times, so price your bus days first.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kintetsuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check the Kintetsu Rail Pass →
            </KlookLink>
          </div>
        </section>

        {/* Kintetsu or JR */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Kintetsu Rail Pass vs KANSAI Area Passes: Which for Nara and Ise?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For Ise, the Kintetsu Rail Pass 5day (¥4,900): the JR Kansai Area Pass does not reach Ise, and JR&apos;s{" "}
            <Link href="/guides/transport/ise-kumano-wakayama-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Ise-Kumano-Wakayama Area Tourist Pass
            </Link>{" "}
            (¥16,500) is built for a full Kii Peninsula loop. For a Nara day alone, neither: buy two singles. Once a pass
            makes sense, choose by where you sleep and how you
            land. A Namba hotel favours Kintetsu, while an arrival at Kansai Airport favours JR, because the{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kansai Area Pass
            </Link>{" "}
            includes the Haruka. The private-railway pass that once covered Kintetsu with Hankyu and Keihan, the{" "}
            <Link href="/guides/transport/kansai-thru-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kansai Thru Pass
            </Link>
            , is no longer sold; its successor is the KANSAI RAILWAY PASS LITE (¥5,200 for 2 days).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Kintetsu Rail Pass", "JR Kansai Area Pass"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.kintetsu}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.jr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Kyoto–Nara journey times are from Nara&apos;s official travel guide, as used in the{" "}
            <Link href="/guides/attractions/japan-first-time-itinerary" style={{ color: "var(--text)", fontWeight: 600 }}>
              first-time Japan itinerary
            </Link>
            . See{" "}
            <Link href="/guides/attractions/nara-day-trip" style={{ color: "var(--text)", fontWeight: 600 }}>
              our Nara day trip from Kyoto or Osaka
            </Link>{" "}
            guide for the half-day and full-day plans once you arrive. For a Nara-only{" "}
            <Link href="/guides/attractions/nara-day-trip" style={{ color: "var(--text)", fontWeight: 600 }}>
              Osaka to Nara day trip
            </Link>
            , two ¥680 singles on the Rapid Express (37–38 minutes from Osaka-Namba, read 24 Dec 2026) come to
            less than the 1day pass.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kintetsuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              View the Kintetsu Rail Pass →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              View the Kansai Area Pass →
            </KlookLink>
          </div>
        </section>

        {/* Ise */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Ise-Shima</span>
          <h2 className={styles.sectionTitle}>Is the Kintetsu Rail Pass Worth It for Ise?</h2>
          <p className={styles.bodyText}>
            Only if Ise is part of a longer trip: the 5day (¥4,900) costs more than a plain Osaka-Namba–Ise-shi return
            (¥4,340 in basic fares) but less than a run to Kashikojima and back (¥5,540). Either 5-day pass reaches Ise;
            the 1day and 2day do not. From Osaka-Namba the basic fare to Ise-shi is
            ¥2,170 each way and from Kintetsu-Nagoya ¥1,740, with a ¥1,340 limited express charge on top if you want the
            fast train. A plain return does not repay the ¥4,900 pass, but a run through to Kashikojima does, as does
            carrying on from Ise to Nagoya with a Nara day added.
          </p>
          <p className={styles.bodyText}>
            If you would rather not plan the day, a guided visit covers Ise itself, and a coach tour replaces the train
            altogether. Note that the coach tour below is listed as Japanese-language, with a translator device and a
            20-person minimum.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={iseShrineOkageGuidedTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Ise Guided Tour →
            </KlookLink>
            <KlookLink href={iseFutamiBusTourOsaka.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Ise Bus Tour From Osaka →
            </KlookLink>
          </div>
        </section>

        {/* Buying */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Buying it</span>
          <h2 className={styles.sectionTitle}>Where Do I Pick Up the Kintetsu Rail Pass?</h2>
          <p className={styles.bodyText}>You do not pick it up. Here is how buying and using it works.</p>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kintetsuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              View the Kintetsu Rail Pass →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Data matters on this pass more than most, because the gate reads a live screen and screenshots are refused.
            Our{" "}
            <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--text)", fontWeight: 600 }}>
              best eSIM for Japan
            </Link>{" "}
            comparison ranks the alternatives.
          </p>
        </section>

        {/* Stay */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Where to stay</span>
          <h2 className={styles.sectionTitle}>Where Should I Stay to Use the Kintetsu Rail Pass?</h2>
          <p className={styles.bodyText}>
            Namba, since the Osaka-Namba terminus is where the Nara trains start and Kintetsu&apos;s line meets the Osaka
            Metro. If you want an early start at the temples, a night in Nara works too. Our{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={{ color: "var(--red)", fontWeight: 600 }}>
              Osaka area guide
            </Link>{" "}
            compares the neighbourhoods.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={osakaStayAreas[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hotels in Namba →
            </KlookLink>
            <KlookLink href={naraHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hotels in Nara →
            </KlookLink>
          </div>
          <Stay22Map place="namba" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Two theme parks on the Kintetsu side of Mie: <Link href="/guides/attractions/shima-spain-village-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Shima Spain Village</Link> (Kintetsu to Ugata, then bus) and <Link href="/guides/attractions/nagashima-spa-land-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nagashima Spa Land</Link>.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Near Toba Station on the Kintetsu line, <Link href="/guides/attractions/toba-aquarium-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Toba Aquarium</Link> is ¥2,800 for adults and opens every day 9:30–17:00.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Two tickets along the line: <Link href="/guides/attractions/mikimoto-pearl-island-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Mikimoto Pearl Island</Link> by Toba Station (¥1,650) and the <Link href="/guides/attractions/iga-ninja-museum-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Iga Ninja Museum</Link> near Uenoshi Station (¥1,000).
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
          heading="What to Book Around the Pass"
          intro="The pass covers the trains. These listings cover the days at the other end. Open a listing for the current price on your dates."
          tours={[kintetsuRailPass, kyotoNaraKiyomizuTour, iseShrineOkageGuidedTour]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/nara-day-trip", title: "Nara Day Trip (2026)" },
              { href: "/guides/attractions/kansai-area-pass", title: "Kansai Area Pass (2026): Prices, What It Covers & Is It Worth It?" },
              { href: "/guides/transport/kansai-thru-pass", title: "Kansai Thru Pass 2026: Discontinued — What Replaced It" },
              { href: "/guides/attractions/osaka-2-day-itinerary", title: "Osaka 2-Day Itinerary" },
              { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "Osaka and Kyoto 3-Day Itinerary" },
              { href: "/guides/transport/osaka-transportation", title: "Getting Around Osaka" },
              { href: "/guides/transport/hokuriku-arch-pass", title: "JR Hokuriku Arch Pass 2026: ¥35,000 Price, Route & Worth It?" },
              { href: "/guides/transport", title: "More Transport Guides →" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                    <path d="M12 7v10" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{item.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Two connected journeys, and the pass starts to pay</h2>
            <p className={styles.ctaBannerDesc}>
              ¥1,900 a day around Osaka, Nara and Kyoto, or ¥4,900 for five days out to Ise and Nagoya. For one Nara
              return, buy two singles.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={kintetsuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Kintetsu Rail Pass →
              </KlookLink>
              <KlookLink href={kyotoNaraKiyomizuTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View a Guided Nara Day →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
