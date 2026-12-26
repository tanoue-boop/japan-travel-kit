import Head from "next/head";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookTripPrep from "../../../components/KlookTripPrep";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import { japanTravelInsuranceTripPrep } from "../../../lib/klook-links";
import EsimPriceCtas from "../../../components/EsimPriceCtas";
import { hreflangLinks } from "../../../components/Hreflang";

// The same SafetyWing ambassador link the other insurance guides use (components/EsimCta.tsx). Kept
// local: lib/safetywing-links.ts is not in git yet, and the Vercel build fails on untracked imports.
const SAFETYWING_URL = "https://safetywing.com/nomad-insurance?referenceID=26614156&utm_source=26614156&utm_medium=Ambassador";

const SPONSORED_REL = "sponsored nofollow noopener noreferrer";
const PLAIN_REL = "noopener noreferrer nofollow";

/**
 * Restored 13 Nov 2026 (task-jtk-20261113-03). This URL was a 301 to best-travel-insurance-japan
 * from the September 2026 merge, but GSC for 10/14–11/10 still showed 332 impressions at 42.1 for
 * it, against 1,642 at 43.1 for the merge target, on the same queries. The intents are split:
 *   this page                      do you need it, is it mandatory, what care costs, what to cover
 *   best-travel-insurance-japan    which policy to buy (compare, pick)
 *
 * Read on 13 Nov 2026:
 *   mofa.go.jp/j_info/visit/visa/short/novisa.html  visa exemption for 74 countries and regions;
 *                                       no insurance requirement listed.
 *   mofa.go.jp/ca/fna/page22e_000738.html  Long Stay for sightseeing and recreation: documents
 *                                       include proof of private medical travel insurance covering
 *                                       death, injury and illness during the stay.
 *   mofa.go.jp/ca/fna/pagewe_000001_00046.html  Digital Nomad (and spouse/child): insurance with
 *                                       medical cover of JPY 10 million or more.
 *   mhlw.go.jp/stf/newpage_46516.html  "strongly recommend" private health insurance; unpaid fees
 *                                       may mean stricter immigration procedures next time.
 *   jnto.go.jp/emergency/eng/mi_guide.html  without overseas travel insurance "you may be charged
 *                                       the full amount"; cards only at major hospitals, clinics
 *                                       generally cash only; ¥7.5m and ¥10m cases; insurance can be
 *                                       bought after entering Japan; travel insurance does not cover
 *                                       perinatal care; unpaid bills may mean denied entry; hotline.
 *   hokeniryo.metro.tokyo.lg.jp (medical_info_eng/insurance)  enrolled residents pay 30%; foreigners
 *                                       staying more than three months must enrol.
 *   safetywing.com/nomad-insurance      US$62.72 / 4 weeks at 10–39 (Essential); US$250,000 limit;
 *                                       evacuation US$100,000 lifetime; luggage US$500 per item,
 *                                       US$3,000 per plan; trip interruption US$5,000; Essential
 *                                       excludes pre-existing conditions and maternity care;
 *                                       Complete lists trip cancellation US$300 per trip.
 *   safetywing.com/nomad-insurance/faq  buy any time, already abroad or not; pay and claim, direct
 *                                       billing on request; skiing not covered off-piste; cannot
 *                                       guarantee it meets visa requirements.
 * The 14-day fixed-date price (US$31.36 at 10–39) was read off SafetyWing's calculator on 9 Nov 2026.
 *
 * Re-read 21 Nov 2026 (task-jtk-20261121-R02): every line above unchanged, plus
 *   mlit.go.jp/kankocho/en/shisaku/kokusai/traveltojapan.html  Japan Tourism Agency, last update
 *                                       2026/10/27: medical expenses "can be very high", recommends
 *                                       private medical insurance with sufficient coverage; unpaid
 *                                       bills may mean refused entry. The JNTO guide is a JTA page.
 *   mlit.go.jp/kankocho/news08_00002.html  JTA survey, Oct 2023–Feb 2024, 3,069 visitors at five
 *                                       airports: about 4% fell ill or were injured (6 in 10 cold or
 *                                       fever); about 73% had bought private medical insurance.
 *   jnto.go.jp/emergency/eng/mi_guide.html  the after-arrival policy JNTO promotes covers up to
 *                                       ¥10 million in medical costs.
 * The "suggested amount" column of the cover table uses only these published figures: ¥10 million
 * (MOFA Digital Nomad minimum, JNTO case, JNTO's after-arrival policy). No amount is given where no
 * official figure exists. Title/H1 set to "Is It Required & What It Should Cover" for the
 * requirements queries; best-travel-insurance-japan keeps "which policy to buy".
 *
 * Rebuilt 29 Nov 2026 (task-jtk-20261129-R04): R02 left the page at 42.6 (327 impressions, 0 clicks),
 * so the title/H1 now ask the question the top results answer ("Do you need travel insurance for
 * Japan?") and the page is ordered mandatory? → what happens if you get sick → how much → what to
 * cover. Re-read on 29 Nov 2026:
 *   jnto.go.jp/emergency/eng/mi_guide.html  unchanged: ask for an estimate at reception; pay after
 *                                       each treatment; cards only at major hospitals, clinics
 *                                       generally cash only; without overseas travel insurance "you
 *                                       may be charged the full amount"; pharmacy charged separately;
 *                                       ¥7.5m / ¥10m cases; unpaid bills may mean denied entry.
 *   japan.travel/en/plan/travel-insurance-in-japan/  JNTO: "It is strongly recommended that all
 *                                       travelers to Japan get travel insurance"; JTA survey "one in
 *                                       twenty"; some insurers "require you to pay upfront".
 *   mofa.go.jp/j_info/visit/visa/pdfs/guide_living_en.pdf (p5)  "Ambulance services in Japan are free
 *                                       of charge" (119).
 *   us.emb-japan.go.jp/itpr_ja/travel.insurance.html (search index; the site returns 403)  not
 *                                       mandatory but highly recommended, as treatment in Japan can be
 *                                       very expensive; hospital referral, interpretation, cashless.
 *   mhlw.go.jp, mlit.go.jp (JTA, last update 2026/10/27), mofa novisa (74), Tokyo (30% / 100%,
 *                                       three months) and safetywing.com (US$62.72 / 4 weeks at 10–39,
 *                                       US$250,000, US$100,000, 5–364 days, off-piste) unchanged.
 *   MOFA Digital Nomad / Long Stay pages return 403; the search index still shows ¥10 million and the
 *                                       private medical travel insurance condition.
 * The 7- and 14-day prices are SafetyWing calculator figures read on 9 Nov 2026 (the calculator is
 * rendered client-side and cannot be re-read by fetch); the 4-week price was re-read on 29 Nov.
 * No official source found says Japanese hospitals ask visitors for proof of insurance, so the page
 * does not say so.
 *
 * Checked 7 Dec 2026 (task-jtk-20261207-I01): GSC 11/07–12/04 showed no impressions for this URL.
 * It is not a 301 (lib/redirects.js has no entry; production answers 200 with a self canonical,
 * index,follow, and the URL is in sitemap.xml), so the page stays and is narrowed to the one question
 * "Do you need travel insurance for Japan?". Title = H1 = og:title = headline; the best page dropped
 * "Do You Need It" from its title and H1 so the two stop sharing that query. Re-read on 7 Dec:
 * jnto mi_guide (full amount, cash-only clinics, ¥7.5m / ¥10m, ¥10m after-arrival policy),
 * japan.travel ("strongly recommended", "one in twenty"), mofa novisa (74), MOFA Long Stay (private
 * medical travel insurance) and Digital Nomad (medical cover JPY 10 million or more), MHLW ("strongly
 * recommend", stricter immigration procedures), JTA (very high, refused entry), JTA survey (3,069,
 * about 4%, about 73%), Tokyo (30%, more than three months), safetywing.com (US$62.72 / 4 weeks,
 * US$250,000, US$100,000) and its FAQ (364 days, off-piste, direct billing) — all unchanged.
 *
 * Checked 11 Dec 2026 (task jtk-20261211-I01): still 0 impressions in GSC 11/11–12/08. URL Inspection
 * says "Page with redirect", last crawled 3 Nov 2026 (when this URL was still a 301) with Google's
 * chosen canonical = best-travel-insurance-japan; indexing requested on 11 Dec. Production answers 200,
 * self canonical, index,follow, no x-robots-tag, in sitemap.xml; lib/redirects.js has no entry for it
 * (only comments), vercel.json has none and there is no middleware. So this is a stale crawl, not a
 * live redirect. The five money pages that discuss insurance now link here with the anchor "do you
 * need travel insurance for Japan". Re-read on 11 Dec: safetywing.com (US$62.72, US$250,000,
 * US$100,000) and FAQ (364 days, off-piste), jnto mi_guide (full amount, ¥7.5m / ¥10m, cash),
 * japan.travel ("strongly recommended", "one in twenty"), mofa novisa (74), MHLW ("strongly
 * recommend"), JTA ("very high") — all unchanged.
 *
 * Rank pass 22 Dec 2026 (task jtk-20261222-R03): GSC 11/23–12/20 1,063 impressions at 13.2 for
 * "do i need travel insurance for japan" and "how much is travel insurance for 2 weeks". Title not
 * changed (already changed three times: 21 Nov, 29 Nov, 7 Dec; current title is the asked-for form).
 * New H2s answer "How much does a hospital visit cost for tourists in Japan?", "How much is travel
 * insurance for 2 weeks in Japan?" and "Can foreigners buy travel insurance after arriving in Japan?".
 * Read on 22 Dec 2026:
 *   mhlw.go.jp/content/10800000/001747450.pdf  FY2025 survey of hospitals treating foreign patients
 *                                       (published March 2026): over 90% price self-pay care from the
 *                                       fee schedule as "1 point = X yen"; of 5,461 hospitals, 84.9%
 *                                       charge ¥10 or less a point; over 20% of the 801 prefecture-
 *                                       designated hospitals and about 70% of the 76 JMIP/JIH certified
 *                                       hospitals charge more than ¥10; Sept 2025: 469 of 2,980 hospitals
 *                                       (15.7%) had unpaid bills from foreign patients (residents and
 *                                       visitors), median ¥15,000 per patient, 70.9% ¥50,000 or less,
 *                                       largest ¥17,766,433.
 *   mhlw.go.jp/content/12400000/001745822.pdf  FY2026 fee revision summary: first-visit fee 291 points.
 *                                       ¥2,910 is 291 × ¥10, the rate 84.9% of hospitals use or stay under.
 *   SafetyWing calculator (Playwright; the page's own price request), Essential, fixed dates
 *                                       10–23 Jan 2027, no add-ons: 14 days US$31.36 (10–39), US$51.38
 *                                       (40–49), US$80.64 (50–59), US$109.48 (60–69); 7 days US$15.68,
 *                                       10 days US$22.40, 21 days US$47.04, 28 days US$62.72 (10–39);
 *                                       US$2.24 a day at 10–39. Same figures as 9 Nov.
 *   jnto mi_guide, japan.travel, safetywing.com plan page and FAQ, JTA page (last update 2026/10/27)
 *                                       — unchanged from 11 Dec.
 */
const CHECKED = checkedLabel("2026-12-22");
const CALC_CHECKED = checkedLabel("2026-12-22");
const LAST_CHECKED = "2026-12-22";

// "How much does a hospital visit cost for tourists in Japan?" First row is the conclusion. Only
// MHLW's published figures; the ¥ amounts per visit are 291 points × the yen-per-point rate.
const visitRows = [
  {
    what: "Bottom line",
    cost: "No fixed tourist price. Most hospitals bill uninsured visitors from the national fee schedule at ¥10 a point or less, so the first-visit fee alone is about ¥2,910; tests, scans and medicine are added on top",
    source: "MHLW (2025 survey, 2026 fee schedule)",
  },
  {
    what: "First-visit fee (shoshinryo)",
    cost: "291 points: ¥2,910 at ¥10 a point, ¥5,820 at ¥20 a point",
    source: "MHLW, FY2026 fee revision",
  },
  {
    what: "How hospitals price self-pay care",
    cost: "Over 90% use the fee schedule as \"1 point = X yen\"; 84.9% of 5,461 hospitals charge ¥10 a point or less",
    source: "MHLW survey (Sept 2025 data)",
  },
  {
    what: "Hospitals set up for foreign patients",
    cost: "Charge more: over 20% of prefecture-designated hospitals and about 70% of JMIP/JIH certified hospitals charge more than ¥10 a point",
    source: "MHLW survey",
  },
  {
    what: "Unpaid bills by foreign patients",
    cost: "Median ¥15,000 per patient; 70.9% were ¥50,000 or less; the largest was ¥17,766,433 (469 of 2,980 hospitals, September 2025)",
    source: "MHLW survey",
  },
  {
    what: "Hospital stay, surgery and the flight home",
    cost: "¥7.5 million and ¥10 million in JNTO's two published cases",
    source: "JNTO",
  },
];

const requiredRows = [
  {
    who: "Visa-free tourist (up to 90 days for most)",
    answer: "Not required for entry. Strongly recommended",
    detail: "MOFA's visa-exemption list (74 countries and regions) sets no insurance condition. The health ministry strongly recommends private health insurance.",
    source: "MOFA, MHLW",
  },
  {
    who: "Long Stay for sightseeing and recreation visa",
    answer: "Required",
    detail: "The application needs proof of private medical travel insurance covering death, injury and illness during the stay, for the applicant and an accompanying spouse.",
    source: "MOFA",
  },
  {
    who: "Digital Nomad visa (and spouse or child)",
    answer: "Required, ¥10 million medical minimum",
    detail: "Proof of insurance against death, injury or illness, with medical cover of JPY 10 million or more.",
    source: "MOFA",
  },
  {
    who: "Staying more than three months as a resident",
    answer: "Japanese health insurance instead",
    detail: "Foreigners who stay more than three months must enrol in Japan's health insurance; enrolled patients pay 30% at the counter.",
    source: "Tokyo Metropolitan Government",
  },
  {
    who: "Relying on credit card travel cover",
    answer: "Allowed, but check the limits",
    detail: "No rule stops you. Check the card's medical limit and evacuation cover against JNTO's ¥10 million case, and whether the trip has to be paid on that card.",
    source: "JNTO (case figure)",
  },
];

// "What happens if you get sick in Japan without insurance?" First row is the conclusion.
const sickRows = [
  {
    what: "Bottom line",
    uninsured: "You pay 100% of the bill yourself, on the day; with cash-free travel insurance, nothing is due at the counter",
    source: "JNTO, Tokyo Metropolitan Government",
  },
  {
    what: "Ambulance (dial 119)",
    uninsured: "Free of charge. You cannot choose which hospital it takes you to",
    source: "MOFA, JNTO",
  },
  {
    what: "At reception",
    uninsured: "Ask for a general estimate of the treatment cost before you are seen",
    source: "JNTO",
  },
  {
    what: "Clinic or outpatient visit",
    uninsured: "You may be charged the full amount, paid after each treatment. Residents enrolled in Japan's health insurance pay 30%, and 100% without their card",
    source: "JNTO, Tokyo Metropolitan Government",
  },
  {
    what: "How you pay",
    uninsured: "Credit cards only at major hospitals; clinics generally take cash only. Medicine is paid separately at the pharmacy",
    source: "JNTO",
  },
  {
    what: "Hospital stay, surgery and the flight home",
    uninsured: "¥7.5 million (bicycle collision, 19 days in hospital) and ¥10 million (heart attack, 45 days), each with a doctor escort and a business-class flight home",
    source: "JNTO (Tokio Marine International Assistance cases)",
  },
  {
    what: "Pregnancy and childbirth",
    uninsured: "Travel insurance does not cover perinatal care, which can be expensive",
    source: "JNTO",
  },
  {
    what: "Leaving the bill unpaid",
    uninsured: "You may be denied entry to Japan in future (JNTO); stricter immigration procedures on your next visit (MHLW)",
    source: "JNTO, MHLW",
  },
];

// "How much is travel insurance for 2 weeks in Japan?" SafetyWing Essential calculator, fixed dates
// 10–23 Jan 2027 (and shorter/longer from 10 Jan), in US dollars, no add-ons, no US cover, quoted
// 22 Dec 2026. First row is the conclusion.
const priceRows = [
  { trip: "Bottom line: 2 weeks, ages 10–39", price: "US$31.36", basis: "US$2.24 a day, paid upfront" },
  { trip: "2 weeks, ages 40–49", price: "US$51.38", basis: "US$3.67 a day" },
  { trip: "2 weeks, ages 50–59", price: "US$80.64", basis: "US$5.76 a day" },
  { trip: "2 weeks, ages 60–69", price: "US$109.48", basis: "US$7.82 a day; Essential is sold up to age 69" },
  { trip: "1 week, ages 10–39", price: "US$15.68", basis: "Fixed dates, paid upfront" },
  { trip: "10 days, ages 10–39", price: "US$22.40", basis: "Fixed dates, paid upfront" },
  { trip: "3 weeks, ages 10–39", price: "US$47.04", basis: "Fixed dates, paid upfront" },
  { trip: "4 weeks, ages 10–39", price: "US$62.72", basis: "Same as the published 4-week price" },
  { trip: "Shortest and longest policy", price: "5 days to 364 days", basis: "SafetyWing FAQ" },
];

// First row is the conclusion. "amount" only uses published official figures; where none exists
// the cell says what to match instead of inventing a number.
const coverRows = [
  {
    item: "Medical treatment and hospital stays (the must-have)",
    amount: "¥10 million or more",
    basis: "MOFA's Digital Nomad visa minimum is ¥10 million; JNTO's heart-attack case came to ¥10 million; the after-arrival policy JNTO promotes covers up to ¥10 million.",
    sw: "US$250,000 limit (Essential)",
  },
  {
    item: "Emergency evacuation and the flight home",
    amount: "Its own line, on top of medical",
    basis: "Both JNTO cases (¥7.5 million and ¥10 million) include a doctor escort and a business-class flight home inside the total.",
    sw: "US$100,000 lifetime",
  },
  {
    item: "Paying the hospital",
    amount: "Cash-free service or direct billing",
    basis: "JNTO: cards only at major hospitals, clinics generally cash only; with cash-free insurance no payment is needed on the day.",
    sw: "Pay and claim; direct billing on request",
  },
  {
    item: "Trip cancellation",
    amount: "What you have prepaid and cannot get back",
    basis: "No official figure. Match the limit to your non-refundable hotels, tours and rail passes.",
    sw: "Not listed on Essential; US$300 per trip on Complete",
  },
  {
    item: "Lost luggage and belongings",
    amount: "Per-item limit above your most valuable item",
    basis: "No official figure. Check the per-item cap against your phone or camera, not just the total.",
    sw: "US$500 per item, US$3,000 per plan",
  },
  {
    item: "Skiing and snowboarding",
    amount: "On-piste plus search and rescue in writing",
    basis: "No official figure. Off-piste and heli-skiing are where many policies stop; SafetyWing excludes off-piste.",
    sw: "Covered on piste; not off-piste",
  },
  {
    item: "Pre-existing conditions and pregnancy",
    amount: "Ask the insurer in writing",
    basis: "JNTO notes travel insurance does not cover perinatal care, which can be expensive.",
    sw: "Not covered (pre-existing conditions, maternity care)",
  },
];

const faqItems = [
  {
    q: "Do you need travel insurance for Japan?",
    a: `Not to enter as a tourist: MOFA's visa exemption for 74 countries and regions sets no insurance condition. You should still buy it. JNTO says it is strongly recommended that all travelers to Japan get travel insurance, a visitor without it may be charged the full hospital bill, and JNTO lists cases of ¥7.5 million and ¥10 million. Read on ${CHECKED}.`,
  },
  {
    q: "Is travel insurance mandatory for Japan?",
    a: `No, not for visa-free tourists. It is mandatory only for some visas: MOFA lists proof of private medical travel insurance for the Long Stay for sightseeing and recreation visa, and medical cover of ¥10 million or more for the Digital Nomad visa. For any other visa, follow the document list of the embassy you apply to. Read on ${CHECKED}.`,
  },
  {
    q: "How much does a hospital visit cost for tourists in Japan?",
    a: `There is no fixed tourist price. In MHLW's 2025 survey, 84.9% of hospitals billed self-pay patients at ¥10 a point or less on the national fee schedule, so the first-visit fee alone (291 points) is about ¥2,910 before tests and medicine; hospitals certified for foreign patients often charge more than ¥10 a point. JNTO's hospital-stay cases came to ¥7.5 million and ¥10 million. Read on ${CHECKED}.`,
  },
  {
    q: "How much is travel insurance for 2 weeks in Japan?",
    a: `SafetyWing Essential quoted US$31.36 for 14 days at ages 10–39, US$51.38 at 40–49, US$80.64 at 50–59 and US$109.48 at 60–69, for fixed dates 10–23 January 2027 with no add-ons, on ${CALC_CHECKED}. One week was US$15.68 and four weeks US$62.72 at 10–39.`,
  },
  {
    q: "Can foreigners buy travel insurance after arriving in Japan?",
    a: `Yes. JNTO says private medical insurance bought after entering Japan gives sufficient cover during the stay, with policies of up to ¥10 million in medical costs, and SafetyWing can be bought whether or not you have already left home. Anything that started before the policy began is not covered. Read on ${CHECKED}.`,
  },
];

const TITLE = "Do You Need Travel Insurance for Japan? 2026 Rules & Cost";
const H1 = TITLE;
const DESCRIPTION =
  "Do you need travel insurance for Japan? Not to enter as a tourist, but JNTO strongly recommends it: uninsured visitors pay the full bill, up to ¥10m.";
const ROUTE = "/guides/money/japan-travel-insurance";
const PAGE_URL = `https://www.japan-travel-kit.com${ROUTE}`;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SafetyWingButton({ label, className, placement }: { label: string; className: string; placement: string }) {
  return (
    <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} className={className} data-placement={placement}>
      {label}
    </a>
  );
}

const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function JapanTravelInsurancePage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={PAGE_URL} />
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
          dangerouslySetInnerHTML={{ __html: articleJsonLd({ route: ROUTE, headline: TITLE, updated }) }}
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
                { "@type": "ListItem", position: 3, name: "Money & Payment", item: "https://www.japan-travel-kit.com/guides/money" },
                { "@type": "ListItem", position: 4, name: "Do You Need Travel Insurance for Japan?", item: PAGE_URL },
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
          <Link href="/guides/money" className={styles.breadLink}>Money &amp; Payment</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Do You Need Travel Insurance for Japan?</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Whether Japan requires it, what a hospital bill can reach without it, and the cover to check before
            you buy, from the government&apos;s own pages.
          </p>
          <div className={styles.heroBadges}>
            {["MOFA, MHLW, JTA and JNTO sources", "Requirements, cost and cover"].map((t) => (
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
            <strong>Not insurance or immigration advice.</strong> This is general information; check the policy
            wording and your own visa conditions. SafetyWing and Klook links are affiliate links; we may earn a
            commission at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* The answer first: the opening paragraph of the body. */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>No — travel insurance is not mandatory for a short visa-free trip to Japan</strong>: MOFA&apos;s
              visa exemption for 74 countries and regions sets no insurance condition. But JNTO says it is strongly
              recommended that all travelers to Japan get travel insurance, and Japan&apos;s embassies call it highly
              recommended, because an uninsured visitor pays the full bill — <strong>¥7.5 million</strong> and{" "}
              <strong>¥10 million</strong> in JNTO&apos;s two hospital cases. Two weeks of cover costs about{" "}
              <strong>US$31</strong> (SafetyWing Essential, US$31.36 at ages 10–39, US$51.38 at 40–49, quoted on{" "}
              {CALC_CHECKED}).
            </p>
            <SafetyWingButton label="Check SafetyWing for your dates →" className={styles.verdictBtn} placement="insurance-answer" />
            <p className={styles.bodyText} style={{ marginTop: "0.9rem", marginBottom: 0 }}>
              <strong>Ready to pick a policy?</strong> Compare the{" "}
              <Link href="/guides/money/best-travel-insurance-japan" style={{ color: "var(--red)", fontWeight: 700 }}>
                best travel insurance for Japan →
              </Link>{" "}
              by trip type, price and medical limit.
            </p>
          </div>
        </div>

        <KlookTripPrep
          label="Before you fly"
          heading="Before You Fly: Data and the Airport Train"
          intro="Insurance covers the trip going wrong. These cover arrival day: data on your phone for the assistance line and JNTO's hospital search, and a reserved train from the airport."
          items={japanTravelInsuranceTripPrep}
        />

        {/* 1. Mandatory or not. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Requirements</span>
          <h2 className={styles.sectionTitle}>Is Travel Insurance Mandatory for Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            No, not for visa-free tourists: Japan does not check insurance at entry. It is mandatory for two visa
            types, the Long Stay for sightseeing and recreation visa and the Digital Nomad visa, which sets a ¥10
            million medical minimum. Japan&apos;s embassies describe travel insurance as not mandatory but highly
            recommended, because treatment in Japan can be very expensive. In the Japan Tourism Agency&apos;s airport
            survey of 3,069 visitors (October 2023 to February 2024), about 73% had bought private medical
            insurance and about 4% fell ill or were injured during the trip.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Your situation", "Required?", "What the official source says", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {requiredRows.map((row) => (
                    <tr key={row.who}>
                      <td className={styles.tdProvider}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.answer}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {LAST_CHECKED}. Sources:{" "}
            <a href="https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html" target="_blank" rel={PLAIN_REL}>MOFA, visa exemption</a>,{" "}
            <a href="https://www.mofa.go.jp/ca/fna/page22e_000738.html" target="_blank" rel={PLAIN_REL}>MOFA, Long Stay for sightseeing and recreation</a>,{" "}
            <a href="https://www.mofa.go.jp/ca/fna/pagewe_000001_00046.html" target="_blank" rel={PLAIN_REL}>MOFA, Digital Nomad</a>,{" "}
            <a href="https://www.us.emb-japan.go.jp/itpr_ja/travel.insurance.html" target="_blank" rel={PLAIN_REL}>Embassy of Japan in the USA, travel insurance</a>,{" "}
            <a href="https://www.mhlw.go.jp/stf/newpage_46516.html" target="_blank" rel={PLAIN_REL}>MHLW</a>,{" "}
            <a href="https://www.mlit.go.jp/kankocho/en/shisaku/kokusai/traveltojapan.html" target="_blank" rel={PLAIN_REL}>Japan Tourism Agency</a>,{" "}
            <a href="https://www.mlit.go.jp/kankocho/news08_00002.html" target="_blank" rel={PLAIN_REL}>JTA visitor medical survey (2024)</a> and{" "}
            <a href="https://www.hokeniryo.metro.tokyo.lg.jp/iryo/iryo_hoken/medical_info_eng/insurance" target="_blank" rel={PLAIN_REL}>Tokyo Metropolitan Government</a>.
            Applying for a visa that requires cover? SafetyWing&apos;s FAQ says it cannot guarantee its plans meet a
            given visa&apos;s requirements, so check the wording against the consulate&apos;s list.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <SafetyWingButton label="Not required, but recommended: check SafetyWing →" className={styles.verdictBtn} placement="insurance-mandatory" />
          </div>
        </section>

        {/* Visa as its own question. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Visas</span>
          <h2 className={styles.sectionTitle}>Is Travel Insurance Required for a Japan Visa?</h2>
          <p className={styles.bodyText}>
            Only for some visas. MOFA lists proof of private medical travel insurance for the Long Stay for
            sightseeing and recreation visa, and medical cover of ¥10 million or more for the Digital Nomad visa. A
            visa-free tourist needs none. For any other visa, the embassy&apos;s own document list is the one to
            follow.
          </p>
          <p className={styles.bodyText}>
            Credit card cover counts as insurance if its limits are high enough. Card benefits differ from card to
            card, so read your own card&apos;s medical limit, evacuation line and whether the fare has to be paid on
            that card before relying on it.
          </p>
        </section>

        {/* Hospital visit cost (jtk-20261222-R03): MHLW figures only. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Hospital bills</span>
          <h2 className={styles.sectionTitle}>How Much Does a Hospital Visit Cost for Tourists in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            There is no set tourist price: each hospital decides, and most bill uninsured visitors from the national
            fee schedule at ¥10 a point or less. At that rate the first-visit fee alone is about ¥2,910, before tests,
            scans and medicine, while hospitals certified for foreign patients often charge more than ¥10 a point.
            A hospital stay is another scale: JNTO&apos;s two cases came to ¥7.5 million and ¥10 million.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["What", "Cost or rule", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visitRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {LAST_CHECKED}. Sources:{" "}
            <a href="https://www.mhlw.go.jp/content/10800000/001747450.pdf" target="_blank" rel={PLAIN_REL}>MHLW, survey of hospitals receiving foreign patients (FY2025, published March 2026; Japanese)</a>,{" "}
            <a href="https://www.mhlw.go.jp/content/12400000/001745822.pdf" target="_blank" rel={PLAIN_REL}>MHLW, FY2026 medical fee revision (first-visit fee 291 points; Japanese)</a> and{" "}
            <a href="https://www.jnto.go.jp/emergency/eng/mi_guide.html" target="_blank" rel={PLAIN_REL}>JNTO, guide for when you are feeling ill</a>.
            The yen amounts per visit are 291 points multiplied by the rate per point; the unpaid-bill figures cover
            all foreign patients, residents included.
          </p>
        </section>

        {/* 2. Sick without insurance. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Cost of care</span>
          <h2 className={styles.sectionTitle}>What Happens If You Get Sick in Japan Without Insurance?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            You pay the whole bill yourself. The ambulance is free, but a visitor without overseas travel insurance
            may be charged the full amount after each treatment, and JNTO&apos;s two published hospital cases came
            to ¥7.5 million and ¥10 million. Residents in Japan&apos;s health insurance pay 30% at the counter.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Step", "Without travel insurance", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sickRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.uninsured}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {LAST_CHECKED}. Sources:{" "}
            <a href="https://www.jnto.go.jp/emergency/eng/mi_guide.html" target="_blank" rel={PLAIN_REL}>JNTO, Guide for when you are feeling ill</a>,{" "}
            <a href="https://www.japan.travel/en/plan/travel-insurance-in-japan/" target="_blank" rel={PLAIN_REL}>JNTO, Travel Insurance in Japan</a>,{" "}
            <a href="https://www.mofa.go.jp/j_info/visit/visa/pdfs/guide_living_en.pdf" target="_blank" rel={PLAIN_REL}>MOFA, Guide to living in Japan (ambulance)</a>,{" "}
            <a href="https://www.hokeniryo.metro.tokyo.lg.jp/iryo/iryo_hoken/medical_info_eng/insurance" target="_blank" rel={PLAIN_REL}>Tokyo Metropolitan Government, medical insurance</a>{" "}
            and <a href="https://www.mhlw.go.jp/stf/newpage_46516.html" target="_blank" rel={PLAIN_REL}>MHLW</a>.
            If you may have to pay first and claim later, carry some yen (
            <Link href="/guides/money/how-much-yen-to-bring-japan">how much yen to bring to Japan</Link>) and a card
            that works at Japanese ATMs (<Link href="/guides/money/atms-in-japan">ATMs in Japan</Link>).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <SafetyWingButton label="Get a SafetyWing quote for Japan →" className={styles.verdictBtn} placement="insurance-required" />
          </div>
        </section>

        {/* 3. Price. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is Travel Insurance for 2 Weeks in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            About US$31 for two weeks at ages 10–39: SafetyWing Essential quoted US$31.36 for 14 days, rising to
            US$51.38 at 40–49 and US$109.48 at 60–69. These are SafetyWing calculator quotes for fixed dates 10–23
            January 2027, in US dollars, with no add-ons and no US cover; the price is per day, so shorter and longer
            trips scale with it.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Trip length and age", "SafetyWing Essential", "Basis"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider}>{row.trip}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.price}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <SafetyWingButton label="Get your price from SafetyWing →" className={styles.verdictBtn} placement="insurance-price" />
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {LAST_CHECKED} (SafetyWing&apos;s pricing calculator, Essential, &quot;pay in full for
            specific dates&quot;). Sources:{" "}
            <a href="https://safetywing.com/nomad-insurance" target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a> and{" "}
            <a href="https://safetywing.com/nomad-insurance/faq" target="_blank" rel={PLAIN_REL}>SafetyWing&apos;s FAQ</a>.
            Your quote depends on your dates and age.
          </p>
          <p className={styles.bodyText}>
            Price is only half of it. Which policy fits a family, a long stay, a ski week or a trip with lots of
            prepaid bookings is on our page comparing the{" "}
            <Link href="/guides/money/best-travel-insurance-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              best travel insurance for Japan
            </Link>
            , and the two insurers most readers end up choosing between are set side by side in{" "}
            <Link href="/guides/money/safetywing-vs-heymondo-japan">SafetyWing vs Heymondo for Japan</Link>.
          </p>
        </section>

        {/* 4. What to cover. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Checklist</span>
          <h2 className={styles.sectionTitle}>What Should Japan Travel Insurance Cover?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            At least ¥10 million in medical cover, with emergency evacuation home as its own line. That is the
            figure MOFA sets for the Digital Nomad visa and the size of JNTO&apos;s heart-attack case. Then
            cancellation if you have prepaid a lot, and ski wording if you are going to the mountains. Amounts are
            given only where an official source publishes one; the last column is SafetyWing Essential&apos;s own
            published line, for comparison.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Cover", "Suggested amount", "Basis (official sources)", "SafetyWing Essential"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coverRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.amount}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.basis}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sw}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {LAST_CHECKED}. Sources:{" "}
            <a href="https://www.mofa.go.jp/ca/fna/pagewe_000001_00046.html" target="_blank" rel={PLAIN_REL}>MOFA, Digital Nomad</a>,{" "}
            <a href="https://www.jnto.go.jp/emergency/eng/mi_guide.html" target="_blank" rel={PLAIN_REL}>JNTO, guide for when you are feeling ill</a>,{" "}
            <a href="https://www.mlit.go.jp/kankocho/en/shisaku/kokusai/traveltojapan.html" target="_blank" rel={PLAIN_REL}>Japan Tourism Agency</a>,{" "}
            <a href="https://safetywing.com/nomad-insurance" target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a> and{" "}
            <a href="https://safetywing.com/nomad-insurance/faq" target="_blank" rel={PLAIN_REL}>SafetyWing&apos;s FAQ</a>.
            Skiing or snowboarding? The on-piste, off-piste and rescue wording of each insurer is in our{" "}
            <Link href="/guides/money/japan-ski-travel-insurance">Japan ski travel insurance</Link> guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <SafetyWingButton label="Check SafetyWing medical cover →" className={styles.verdictBtn} placement="insurance-cover" />
          </div>
        </section>

        {/* Hospitals and foreigners. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>In hospital</span>
          <h2 className={styles.sectionTitle}>Does Travel Insurance Cover Foreigners in Japan&apos;s Hospitals?</h2>
          <p className={styles.bodyText}>
            Yes. Japanese hospitals and clinics treat foreign visitors, and a private travel policy pays either
            through a cash-free service, so nothing is due on the day, or by refunding you after you pay. JNTO notes
            that some insurers require you to pay upfront; SafetyWing works on pay and claim, with direct billing
            set up on request.
          </p>
          <p className={styles.bodyText}>
            JNTO&apos;s{" "}
            <a href="https://www.jnto.go.jp/emergency/eng/mi_guide.html" target="_blank" rel={PLAIN_REL}>medical institution search</a>{" "}
            filters hospitals by language and by the cards they take, and the Japan Visitor Hotline, 050-3816-2787,
            answers 24 hours a day, 365 days a year in English, Chinese and Korean. For an ambulance, call 119. Read
            on {CHECKED}.
          </p>
        </section>

        {/* Skiing, as its own question. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Ski trips</span>
          <h2 className={styles.sectionTitle}>Does Japan Travel Insurance Cover Skiing?</h2>
          <p className={styles.bodyText}>
            Often on piste only. SafetyWing&apos;s FAQ covers skiing and snowboarding, but not off-piste or against
            the advice of the local ski school or local authority. Before a ski trip, read three lines in any
            policy: on-piste, off-piste and search and rescue. Read on {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            Going to Niseko, Hakuba or Nozawa? Our{" "}
            <Link href="/guides/money/japan-ski-travel-insurance">Japan ski travel insurance</Link> guide compares
            that wording insurer by insurer.
          </p>
        </section>

        {/* When to buy: what an AI summary will not settle. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Timing</span>
          <h2 className={styles.sectionTitle}>Can Foreigners Buy Travel Insurance After Arriving in Japan?</h2>
          <p className={styles.bodyText}>
            Yes. JNTO says private medical insurance bought after entering Japan gives sufficient cover during your
            stay, with policies covering up to ¥10 million in medical costs, and SafetyWing can be bought whether or
            not you are already abroad. Anything that started before the policy did will not be covered. Read on{" "}
            {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            If you want cancellation cover, buy when you book the hotels and tours, because cover only applies to
            things that happen after the policy starts. Otherwise buy before you fly, so the flight and arrival day
            are covered too.
          </p>
        </section>

        {/* Last: data for the assistance line and JNTO's hospital search (Simbye, Klook, Japan Wireless + JTK10). */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Before you fly</span>
          <h2 className={styles.sectionTitle}>Do You Need Mobile Data for Your Insurer&apos;s Assistance Line?</h2>
          <p className={styles.bodyText}>
            Yes, it helps: SafetyWing&apos;s support runs through live chat and claims are filed online, and
            JNTO&apos;s medical institution search is a web page. An eSIM set up before you land keeps both working from the airport.
          </p>
          <EsimPriceCtas placement="insurance-esim" lead="Japan eSIM for the trip:" />
        </section>

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Japan Travel Insurance FAQ</h2>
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

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/money/best-travel-insurance-japan", title: "Best Travel Insurance for Japan 2026: Compared" },
              { href: "/guides/money/safetywing-vs-heymondo-japan", title: "SafetyWing vs Heymondo for Japan (2026)" },
              { href: "/guides/money/japan-ski-travel-insurance", title: "Travel Insurance for Skiing & Snowboarding in Japan" },
              { href: "/guides/money/japan-travel-budget", title: "Japan Travel Budget 2026: Cost per Day" },
              { href: "/guides/money", title: "All Japan Money & Payment Guides →" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className={styles.relatedCard}>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{item.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
