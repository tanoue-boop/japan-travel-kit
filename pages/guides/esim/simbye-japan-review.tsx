import Head from "next/head";
import Link from "next/link";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import EsimAnswerTable from "../../../components/EsimAnswerTable";
import EsimRelatedCard from "../../../components/EsimRelatedCard";
import SimbyeOffer from "../../../components/SimbyeOffer";
import {
  cheapestAtLeastGb,
  cheapestPlan,
  cheapestUnlimited,
  formatDate,
  formatUsd,
  getProvider,
  plansFor,
  priceAtLeastLabel,
  unlimitedFromLabel,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { esimLink, SIMBYE_SPECS_CHECKED_AT } from "../../../lib/esim-specs";
import { simbyeLink, SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, SIMBYE_JAPAN_DISCOUNT_URL } from "../../../lib/simbye";
import { klookEsim } from "../../../lib/klook-links";
import KlookLink from "../../../components/KlookLink";
import JwCouponNote from "../../../components/JwCouponNote";
import { JW_ESIM_URL, JW_REL } from "../../../lib/japan-wireless";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { esimProductJsonLd } from "../../../lib/esim-picks";
import { EsimCtaTop } from "../../../components/EsimCta";

/**
 * Review written from published facts only, 5 Nov 2026. Nothing here is first-hand:
 * partner terms allow only what simbye.com and the price feed state, and this site has
 * no trip or speed test of its own to report.
 *
 * Prices, carriers, tethering, top-up and the unlimited throttle are read from
 * data/esim-prices.json, which scripts/fetch-esim-prices.mjs refreshes daily from
 * Simbye's feed. Validity start, install steps and the "no SMS" wording come from
 * simbye.com/products/esim-japan, the refund terms from /policies/refund-policy and the
 * phone numbers from /pages/mobile-number, all read on SIMBYE_SPECS_CHECKED_AT. The
 * virtual-number prices are in euros and outside the feed, so they are linked, not quoted.
 */
const provider = getProvider("simbye");
const pricesCheckedAt = formatDate(provider.fetchedAt);
const NETWORK = provider.network;
const plans = plansFor("simbye");
const ENTRY = cheapestPlan("simbye");
const TEN_GB = cheapestAtLeastGb("simbye", 10);
const UNLIMITED_WEEK = cheapestUnlimited("simbye", 7);
const FAIR_USE = UNLIMITED_WEEK?.note ?? "2 GB/day at full speed, then unlimited at 1 Mbps";
const NUMBERS_URL = simbyeLink("/pages/mobile-number");

const priceLabel = (p: EsimPlan | null) => (p ? formatUsd(p.priceUsd) : "—");
const codeLabel = (p: EsimPlan | null) => (p?.discountedUsd ? formatUsd(p.discountedUsd) : "—");
const saveLabel = (p: EsimPlan | null) =>
  p?.discountedUsd ? formatUsd(Math.round((p.priceUsd - p.discountedUsd) * 100) / 100) : "—";
const yesNo = (v?: boolean) => (v ? "Yes" : "No");
/** The feed's own read time, as YYYY-MM-DD, for the "Last checked" line under the price table. */
const PRICES_ISO = (provider.fetchedAt ?? provider.updatedAt ?? "").slice(0, 10);

/**
 * R02 (17 Dec 2026): the code's conditions, from Simbye's partner terms
 * (simbye.com/pages/partner-terms, section 2, read 17 Dec 2026): "a personal discount code that
 * gives customers 15% off eSIM plans", "the discount value is fixed", "Discount codes apply to eSIM
 * plans only and cannot be combined with other discounts. They do not apply to phone numbers or
 * account credit (wallet top-ups)." Simbye states nothing on new vs existing customers, uses per
 * account or an end date, so those rows say "Check at checkout" rather than guessing. Codes other
 * sites list for Simbye are deliberately not named here.
 */
const CODE_CHECKED_ISO = "2026-12-17";
const PARTNER_TERMS_URL = "https://simbye.com/pages/partner-terms";
const codeRows: { label: string; value: string }[] = [
  { label: "Simbye discount code", value: `${SIMBYE_DISCOUNT_CODE} — ${SIMBYE_DISCOUNT_PERCENT}% off every eSIM plan` },
  { label: "Discount", value: `${SIMBYE_DISCOUNT_PERCENT}%, a fixed value` },
  { label: "Applies to", value: "eSIM data plans on simbye.com, including every Japan plan below" },
  { label: "Does not apply to", value: "Phone numbers, and account credit (wallet top-ups)" },
  { label: "Combine with other discounts", value: "No — Simbye's terms say codes cannot be combined" },
  { label: "New customers only?", value: "Not stated by Simbye — check at checkout" },
  { label: "Once per account?", value: "Not stated by Simbye — check at checkout" },
  { label: "End date", value: "Not stated by Simbye — check at checkout" },
];

const applySteps = [
  {
    title: "Open Simbye through the code link",
    desc: `The button on this page opens simbye.com/discount/${SIMBYE_DISCOUNT_CODE}, the same link Simbye's own price feed gives for every Japan plan, and lands on the Japan eSIM page with the code already attached.`,
  },
  {
    title: "Pick the plan",
    desc: "Choose the data and the days. The Japan plans run from 1 GB / 7 days to 50 GB / 180 days, plus unlimited for 7, 15 or 30 days.",
  },
  {
    title: "Check the total before you pay",
    desc: `The order total should be ${SIMBYE_DISCOUNT_PERCENT}% below the list price — for 10 GB, ${codeLabel(TEN_GB)} instead of ${priceLabel(TEN_GB)}. If it is not, enter ${SIMBYE_DISCOUNT_CODE} as the discount code at checkout. Simbye's terms of service list card payment through Stripe, and PayPal.`,
  },
  {
    title: "Install from the email",
    desc: "Simbye's FAQ says the eSIM usually arrives by email within a few minutes of payment, and also appears in the Simbye app and on simbye.com under “My SIM”.",
  },
];

/** The cheapest plan a provider sells that covers a seven-day trip with 5 GB or more. */
const weekPlan = (id: EsimProviderId): EsimPlan | null =>
  plansFor(id).find((p) => p.days >= 7 && (p.unlimited || (p.gb ?? 0) >= 5)) ?? null;

// Title and H1 are one string, so the result has no second wording to pick from.
// Nov 21 C01: 0% CTR at position 9.3. The title now carries the entry price from the feed and
// the network count, the two facts a review snippet competes on.
// Dec 1 C01: 0% CTR at 9.5 with "simbye discount code" the main landing query (24 of 70
// impressions). The code is Simbye's own partner code: Simbye's price feed links every Japan plan
// to simbye.com/discount/ROEBHIOM and prints the discounted price, so the code name goes in the title.
// Dec 9 C01: still 0% at 9.3 (simbye 58, simbye discount code 24). The title now names the three
// things the landing queries ask about; the code itself stays in the description and the H2 below.
const TITLE = "Simbye Japan Review 2026: Prices, Discount Code & Speed";
const DESCRIPTION =
  `Simbye discount code ${SIMBYE_DISCOUNT_CODE}: ${SIMBYE_DISCOUNT_PERCENT}% off every Japan eSIM plan (10 GB ${priceLabel(TEN_GB)} → ${TEN_GB?.discountedUsd ? formatUsd(TEN_GB.discountedUsd) : ""}). ` +
  `Data only on docomo, au, SoftBank, Rakuten; no Japanese number.`;

const pros = [
  "Lowest list price compared here on fixed Japan plans",
  "Tethering allowed on every Japan plan in its feed",
  "A 50 GB plan valid for 180 days",
  "Fixed plans can be topped up without changing the eSIM",
];

const cons = [
  "Data only: no Japanese number, no calls, no SMS",
  "Unlimited means 2 GB a day at full speed, then 1 Mbps",
  "No top-up on unlimited plans",
  "Shortest plan is 7 days: there are no 1-day or 3-day plans",
];

const installSteps = [
  {
    title: "Check the phone first",
    desc: "Simbye's Japan page says only phones with a built-in eSIM chip work, and the phone must not be locked to one operator. It lists iPhone XS/XR and newer, Samsung Galaxy S20 and newer, and Google Pixel 3 and newer; other Android models vary, so check yours.",
  },
  {
    title: "Buy, then wait for the email",
    desc: "After checkout you get an email with an installation link or QR code.",
  },
  {
    title: "Install over Wi-Fi before you fly",
    desc: "Add the eSIM under Settings → Cellular → Add eSIM on an iPhone, or Settings → Connections → SIM Manager on a Samsung. Simbye says there is no access point to type in by hand.",
  },
  {
    title: "Switch on after landing",
    desc: "Turn on the new line, select it as your data line, and enable data roaming for it. Simbye says the plan only starts counting when the eSIM first connects at your destination.",
  },
];

const suitsRows = [
  {
    title: "Good fit",
    items: [
      "Trips of a week or more where data is all you need",
      "Anyone sharing a connection with a laptop or a partner's phone",
      "Long stays on a large allowance, with the 50 GB plan's 180-day validity",
      "Travellers who want the lowest list price and are happy to use messaging apps for calls",
    ],
  },
  {
    title: "Poor fit",
    items: [
      "Anyone who needs a Japanese phone number: look at Sakura Mobile instead",
      "A 1 to 3-day stay: its shortest plan is 7 days, though it is priced low",
      "Heavy users who need more than 2 GB a day at full speed on an unlimited plan",
      "Phones without eSIM, or locked to one operator",
    ],
  },
];

// R02 (17 Dec 2026): five questions, all in FAQPage. The network, tethering, install, unlimited,
// virtual-number and refund answers are in the body sections above the FAQ.
const faqItems = [
  {
    q: "What is the Simbye discount code?",
    a: `${SIMBYE_DISCOUNT_CODE}. It takes ${SIMBYE_DISCOUNT_PERCENT}% off every Simbye eSIM plan, so Simbye's 10 GB / 30-day Japan plan is ${codeLabel(TEN_GB)} instead of ${priceLabel(TEN_GB)}, and the 7-day unlimited plan ${codeLabel(UNLIMITED_WEEK)} instead of ${priceLabel(UNLIMITED_WEEK)} (Simbye's price feed, checked ${pricesCheckedAt}). The link on this page applies it before checkout.`,
  },
  {
    q: "What does the Simbye discount code not cover?",
    a: `Simbye's partner terms say discount codes apply to eSIM plans only, cannot be combined with other discounts, and do not apply to phone numbers or account credit (wallet top-ups). Simbye does not state whether a code is for new customers only, once per account, or has an end date, so check the total at checkout. Terms read ${CODE_CHECKED_ISO}.`,
  },
  {
    q: "How much is Simbye's Japan eSIM?",
    a: `From ${priceLabel(ENTRY)} for ${ENTRY?.name} (${codeLabel(ENTRY)} with the code). A 10 GB plan is ${priceAtLeastLabel("simbye", 10)}, and unlimited starts at ${unlimitedFromLabel("simbye", 7)}. List prices from Simbye's feed, checked ${pricesCheckedAt}; ${SIMBYE_DISCOUNT_CODE} takes ${SIMBYE_DISCOUNT_PERCENT}% off each.`,
  },
  {
    q: "Is Simbye good for Japan?",
    a: `Yes, if you only need data. Simbye has the lowest list prices compared here on fixed Japan plans — from ${priceLabel(ENTRY)} for ${ENTRY?.name} and ${priceLabel(TEN_GB)} for ${TEN_GB?.name} — on ${NETWORK}, with tethering allowed and validity that starts when the eSIM first connects in Japan. It is a poor fit if you need a Japanese phone number (it is data only) or more than 2 GB a day at full speed on unlimited. Prices checked ${pricesCheckedAt}; terms read ${SIMBYE_SPECS_CHECKED_AT}.`,
  },
  {
    q: "Does Simbye give you a Japanese phone number?",
    a: `No. The Japan eSIM is data only: its page says "Calls and texts: Not included" and that SMS verification codes will not reach it. Simbye does sell separate virtual numbers, but they are US, UK, Dutch and Australian numbers, not Japanese ones. If you need a Japanese number, Sakura Mobile's Voice + Data eSIM is the route among the providers compared here.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/esim/simbye-japan-review") } });

export default function SimbyeJapanReviewPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim/simbye-japan-review" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim/simbye-japan-review" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("simbye", "/guides/esim/simbye-japan-review", "Simbye Japan eSIM", "Data-only Japan eSIM on NTT docomo, KDDI/au, SoftBank and Rakuten Mobile."),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: "/guides/esim/simbye-japan-review",
              headline: TITLE,
              description: DESCRIPTION,
              updated,
            }),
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com/" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: TITLE, item: "https://www.japan-travel-kit.com/guides/esim/simbye-japan-review" },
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
          <Link href="/guides/esim" className={styles.breadLink}>eSIM</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Prices checked {pricesCheckedAt}</p>
          <h1 className={styles.heroTitle}>
            {TITLE}
          </h1>
          <p className={styles.heroSubtitle}>
            The lowest list prices in this comparison for a Japan eSIM, what they buy, and what they do not.
          </p>
          <div className={styles.heroBadges}>
            {[`Code ${SIMBYE_DISCOUNT_CODE}: ${SIMBYE_DISCOUNT_PERCENT}% off`, `From ${priceLabel(ENTRY)}`, "Prices checked daily", "Tethering allowed"].map((t) => (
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
            <strong>Affiliate disclosure:</strong> Simbye is an affiliate partner of this site. We earn a
            commission if you buy through the Simbye links on this page, at no extra cost to you. This
            review is written from Simbye&apos;s published plans and terms, not from a trip or a speed test
            of our own.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <EsimPageAnswer route="/guides/esim/simbye-japan-review" />

        {/* R02 (17 Dec 2026): "simbye discount code" is the main landing query, so the code, its
            conditions and the price with it come first, with the code button under the table. */}
        <section className={styles.bodySection} id="discount-code">
          <span className={styles.sectionLabel}>Discount code</span>
          <h2 className={styles.sectionTitle}>What is the Simbye discount code for Japan?</h2>
          <p className={styles.bodyText}>
            <strong>
              Simbye discount code: {SIMBYE_DISCOUNT_CODE} — {SIMBYE_DISCOUNT_PERCENT}% off every eSIM plan (not
              phone numbers).
            </strong>{" "}
            With it, Simbye&apos;s {TEN_GB?.name} Japan plan — enough for a week at over a gigabyte a day — is{" "}
            <strong>{codeLabel(TEN_GB)}</strong> instead of {priceLabel(TEN_GB)}, and the {UNLIMITED_WEEK?.name} plan
            is {codeLabel(UNLIMITED_WEEK)} instead of {priceLabel(UNLIMITED_WEEK)}. Those are the discounted prices
            Simbye&apos;s own price feed prints (checked {pricesCheckedAt}); the conditions below are from
            Simbye&apos;s partner terms, read {CODE_CHECKED_ISO}.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Condition</th>
                    <th>Simbye code {SIMBYE_DISCOUNT_CODE}</th>
                  </tr>
                </thead>
                <tbody>
                  {codeRows.map((row, i) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider}>{row.label}</td>
                      <td>{i === 0 ? <strong>{row.value}</strong> : row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.8rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {CODE_CHECKED_ISO}. Source:{" "}
            <a href={PARTNER_TERMS_URL} className={tools.inlineLink} target="_blank" rel="nofollow noopener noreferrer">
              simbye.com/pages/partner-terms
            </a>{" "}
            (section 2, &ldquo;Your link and discount code&rdquo;). As an affiliate we earn a commission on purchases
            that use the code or the link.
          </p>
          <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
            Get Simbye Japan with code {SIMBYE_DISCOUNT_CODE} — {SIMBYE_DISCOUNT_PERCENT}% off →
          </a>
        </section>

        <section className={styles.installSection} id="apply-code">
          <span className={styles.sectionLabel}>Checkout</span>
          <h2 className={styles.sectionTitle}>How do you apply the Simbye code at checkout?</h2>
          <p className={styles.bodyText}>
            <strong>Open Simbye through the code link and the code is already on the order;</strong> otherwise
            type {SIMBYE_DISCOUNT_CODE} as the discount code before paying, and check that the total is{" "}
            {SIMBYE_DISCOUNT_PERCENT}% below the list price.
          </p>
          <div className={styles.stepsList}>
            {applySteps.map((step, i) => (
              <div key={step.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.2rem" }}>
            <strong>In the Simbye app:</strong> Simbye&apos;s FAQ and terms do not say where the app takes a
            discount code, so check that the total shows {SIMBYE_DISCOUNT_PERCENT}% off before you pay. Buying on
            simbye.com through the link works the same for the app: the eSIM then appears in the app under
            &ldquo;My SIM&rdquo;. Checked {CODE_CHECKED_ISO}.
          </p>
        </section>

        <section className={styles.bodySection} id="code-exclusions">
          <span className={styles.sectionLabel}>Exclusions</span>
          <h2 className={styles.sectionTitle}>What does the code not cover?</h2>
          <p className={styles.bodyText}>
            <strong>Phone numbers and wallet top-ups.</strong> Simbye&apos;s partner terms say discount codes
            &ldquo;apply to eSIM plans only and cannot be combined with other discounts. They do not apply to phone
            numbers or account credit (wallet top-ups).&rdquo; So the code takes {SIMBYE_DISCOUNT_PERCENT}% off any
            Japan data plan, but not Simbye&apos;s US, UK, Dutch or Australian virtual numbers, and not money
            added to a Simbye account. It also does not stack with another discount on the same order.
          </p>
          <p className={styles.bodyText}>
            Simbye does not state whether the code is for new customers only, how many times one account can use
            it, or when it ends; the total at checkout is the check. Read {CODE_CHECKED_ISO} on{" "}
            <a href={PARTNER_TERMS_URL} className={tools.inlineLink} target="_blank" rel="nofollow noopener noreferrer">
              Simbye&apos;s partner terms
            </a>
            .
          </p>
        </section>

        {/* The searcher's question, verbatim, answered at once with the button under it. */}
        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>Is Simbye good for Japan?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, for a data-only trip:</strong> Simbye&apos;s Japan eSIM starts at {priceLabel(ENTRY)}{" "}
            ({ENTRY?.name}), 10 GB is {priceLabel(TEN_GB)}, and it runs on {NETWORK} with tethering
            allowed. Skip it if you need a Japanese phone number — it has no calls or SMS — and compare the{" "}
            <Link href="/guides/esim/sakura-mobile-review" className={tools.inlineLink}>Sakura Mobile review</Link>{" "}
            or the{" "}
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best Japan eSIM ranking</Link>{" "}
            instead. Prices checked {pricesCheckedAt}. How it compares with the other eSIMs travellers name on
            Reddit, by price per GB, is in{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>best eSIM for Japan Reddit picks</Link>.
          </p>
          <a href={esimLink("simbye")} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
            Get Simbye Japan — from {priceLabel(ENTRY)} →
          </a>
        </section>

        {/* Quick Verdict — the whole answer, first */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Verdict</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
              <strong>
                Buy it if you only need data and price decides this for you; buy Sakura Mobile instead
                if you need a Japanese phone number.
              </strong>{" "}
              Simbye has the lowest list prices compared here on fixed Japan plans: {priceLabel(ENTRY)} for{" "}
              {ENTRY?.name} and {priceLabel(TEN_GB)} for {TEN_GB?.name}, with tethering allowed. Its feed
              lists {NETWORK}. Unlimited starts at {unlimitedFromLabel("simbye", 7)} but is capped at 2 GB
              a day of full speed. It is data only, with no Japanese number, calls or SMS. Prices checked{" "}
              {pricesCheckedAt}; terms read on simbye.com on {SIMBYE_SPECS_CHECKED_AT}. Working from a
              tethered laptop? Our{" "}
              <Link href="/guides/esim/japan-esim-business">eSIM for a business trip to Japan</Link> guide
              sizes the plan for a working week.
            </p>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Price from</p>
                <p className={styles.verdictStatValue}>{priceLabel(ENTRY)} — {ENTRY?.name}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Tethering</p>
                <p className={styles.verdictStatValue}>Allowed</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Japanese number</p>
                <p className={styles.verdictStatValue}>No — data only</p>
              </div>
            </div>
            <a href={esimLink("simbye")} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye Japan — from {priceLabel(ENTRY)} →
            </a>
          </div>
        </div>

        <EsimCtaTop />

        {/* Plans table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>What Does Simbye Cost for Japan?</h2>
          <p className={styles.bodyText}>
            <strong>
              {TEN_GB?.name} is {priceLabel(TEN_GB)} list and {codeLabel(TEN_GB)} with code {SIMBYE_DISCOUNT_CODE};
              the cheapest plan, {ENTRY?.name}, is {priceLabel(ENTRY)} → {codeLabel(ENTRY)}.
            </strong>{" "}
            Every single-country Japan plan in Simbye&apos;s feed. &ldquo;With code&rdquo; is the feed&apos;s
            own discounted price, not our arithmetic.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Plan", "List price", `With code ${SIMBYE_DISCOUNT_CODE}`, "You save", "Price / GB", "Tethering", "Top-up", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}><strong>Answer: a one-week trip</strong></td>
                    <td colSpan={7}>
                      <strong>
                        {TEN_GB?.name}: {priceLabel(TEN_GB)} → {codeLabel(TEN_GB)} with the code (save {saveLabel(TEN_GB)});
                        unlimited for 7 days {priceLabel(UNLIMITED_WEEK)} → {codeLabel(UNLIMITED_WEEK)}
                      </strong>
                    </td>
                  </tr>
                  {plans.map((plan) => (
                    <tr key={plan.id}>
                      <td className={styles.tdProvider}>
                        {plan.name}
                        {plan.note && <span className={tools.tdNote}>{plan.note}</span>}
                      </td>
                      <td className={styles.tdPrice}>{formatUsd(plan.priceUsd)}</td>
                      <td className={styles.tdPrice}>{codeLabel(plan)}</td>
                      <td>{saveLabel(plan)}</td>
                      <td className={plan.perGb === null ? tools.tdMuted : undefined} style={{ whiteSpace: "nowrap" }}>
                        {plan.perGb === null ? "—" : `${formatUsd(plan.perGb)}/GB`}
                      </td>
                      <td>{yesNo(plan.tethering)}</td>
                      <td>{yesNo(plan.topUp)}</td>
                      <td>
                        <a href={plan.link ?? esimLink("simbye")} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
                          Buy →
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {PRICES_ISO}. USD prices from Simbye&apos;s own price feed (read daily); official page:{" "}
            <a href="https://simbye.com/products/esim-japan" className={tools.inlineLink} target="_blank" rel="nofollow noopener noreferrer">
              simbye.com/products/esim-japan
            </a>
            . The &ldquo;Buy&rdquo; links open Simbye&apos;s Japan page with the code applied, where you choose the plan.
          </p>
          <SimbyeOffer />
        </section>

        {/* Networks and terms */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Coverage</span>
          <h2 className={styles.sectionTitle}>How fast is Simbye in Japan, and which networks does it use?</h2>
          <p className={styles.bodyText}>
            <strong>Full 4G/5G speed on {NETWORK}</strong> on the fixed-GB plans until the data runs out; on
            unlimited, the feed states &ldquo;{FAIR_USE}&rdquo;. Simbye publishes no speed-test figure, so the
            networks and the throttle are the published facts on speed.
          </p>
          <p className={styles.bodyText}>
            <strong>Networks.</strong> The feed lists {NETWORK} for Japan, and marks the plans as
            5G-capable. Simbye&apos;s Japan page says &ldquo;You never pick a network by hand&rdquo; and
            that 5G applies where your phone supports it. The same page says the 50 GB plan runs on NTT
            Docomo only, so if the carrier matters, check that plan before you buy.
          </p>
          <p className={styles.bodyText}>
            <strong>Tethering.</strong> Marked true on every Japan plan in the feed. The Japan page says
            hotspot use is &ldquo;Allowed — for a laptop, tablet or a travel companion&rdquo;.
          </p>
          <p className={styles.bodyText}>
            <strong>Validity.</strong> Plans run from 7 to 180 days, and &ldquo;your plan only starts
            counting when the eSIM first connects at your destination.&rdquo; That makes installing at home
            safe.
          </p>
          <p className={styles.bodyText}>
            <strong>Unlimited.</strong> The feed states &ldquo;{FAIR_USE}&rdquo;. Simbye&apos;s FAQ adds that
            you stay connected past the threshold but high-resolution streaming will not work well. Unlimited
            plans cannot be topped up. How that 2 GB a day compares with the 1, 3 and 10 GB of other plans, and
            whether 20 GB is cheaper for a week, is in the{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM unlimited data
            </Link>{" "}
            comparison.
          </p>
          <p className={styles.bodyText}>
            <strong>Refunds.</strong> Simbye&apos;s refund policy gives a full refund if the eSIM was never
            installed or activated and no data was used, requested within 30 days of purchase. Refunds are
            generally not possible once data has been used, except for a verified network failure, and top-ups
            are non-refundable once applied. Read {SIMBYE_SPECS_CHECKED_AT}.
          </p>
        </section>

        {/* Setup */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Setup</span>
          <h2 className={styles.sectionTitle}>How Do You Set Up a Simbye eSIM?</h2>
          <div className={styles.stepsList}>
            {installSteps.map((step, i) => (
              <div key={step.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.2rem" }}>
            Steps as Simbye&apos;s Japan page gives them. More detail per phone:{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>
              how to set up an eSIM for Japan
            </Link>{" "}
            and{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" className={tools.inlineLink}>
              the compatibility checks
            </Link>
            ; the Pixel and Galaxy screens, and what to check if the line will not connect, are in{" "}
            <Link href="/guides/esim/japan-esim-android" className={tools.inlineLink}>
              Japan eSIM for Android
            </Link>
            , and the iPhone screens, with Data Roaming for the Simbye line, are in{" "}
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>
              Japan eSIM for iPhone
            </Link>
            .
          </p>
        </section>

        {/* Pros & Cons */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>Assessment</span>
          <h2 className={styles.sectionTitle}>What Are the Trade-offs?</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>Pros</p>
              <ul className={styles.pickList}>
                {pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>Cons</p>
              <ul className={styles.pickList}>
                {cons.map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Who is it for */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Fit</span>
          <h2 className={styles.sectionTitle}>Who Should Buy Simbye, and Who Shouldn&apos;t?</h2>
          <div className={styles.pickGrid}>
            {suitsRows.map((col, i) => (
              <div key={col.title} className={i === 0 ? styles.pickPros : styles.pickCons}>
                <p className={styles.pickListLabel}>{col.title}</p>
                <ul className={styles.pickList}>
                  {col.items.map((item) => (
                    <li key={item}>
                      <span className={i === 0 ? styles.proIcon : styles.conIcon}>{i === 0 ? "+" : "−"}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Phone numbers */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Phone numbers</span>
          <h2 className={styles.sectionTitle}>Does Simbye Sell a Phone Number for Japan?</h2>
          <p className={styles.bodyText}>
            <strong>Not a Japanese one.</strong> The Japan eSIM itself is data only: its page says
            &ldquo;Calls and texts: Not included&rdquo; and that SMS verification codes will not reach it.
          </p>
          <p className={styles.bodyText}>
            Separately, Simbye sells virtual numbers from the <strong>USA, UK, Netherlands and
            Australia</strong>, for receiving SMS and verification codes. They need no SIM or eSIM: codes
            appear in the Simbye app or on its site. Simbye says they are &ldquo;made for receiving: outgoing
            calls and SMS are not possible&rdquo;, and that compatibility may vary by service. They will not
            give you a Japanese number, so they do not help with a form that asks for one. Incoming calls are a
            paid add-on on the UK, Dutch and Australian numbers. The discount code does not apply to them.{" "}
            <a href={NUMBERS_URL} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">
              See Simbye&apos;s virtual numbers →
            </a>
          </p>
          <p className={styles.bodyText}>
            If you do need a Japanese number, see{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" className={tools.inlineLink}>
              how a foreigner gets a Japanese phone number
            </Link>{" "}
            and our{" "}
            <Link href="/guides/esim/sakura-mobile-review" className={tools.inlineLink}>
              Sakura Mobile review
            </Link>
            . Numbers read on {SIMBYE_SPECS_CHECKED_AT}.
          </p>
        </section>

        {/* The table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Side by side</span>
          <h2 className={styles.sectionTitle}>How Does Simbye Compare with the Other Four?</h2>
          <p className={styles.bodyText}>
            One week in Japan, 5 GB or more: the cheapest plan each provider sells that covers it, with the
            two clauses the price alone does not tell you.
          </p>
          <EsimAnswerTable
            pick={weekPlan}
            note="The cheapest plan each provider sells with at least 7 days' validity and 5 GB or more; Holafly sells unlimited only."
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>Full comparison, with a pick per trip →</Link>{" "}
            <Link href="/guides/esim/cheapest-esim-japan" className={tools.inlineLink}>Cheapest eSIMs for Japan →</Link>{" "}
            <Link href="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>Every plan by price per GB →</Link>
          </p>
          <p className={styles.bodyText}>
            Simbye against the Japan eSIMs Reddit threads name most — Airalo, Holafly, Ubigi, Saily, Jetpac and Nomad — on
            network, 7-day price, daily cap and tethering:{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>what eSIM Reddit recommends for Japan</Link>.
          </p>
          <p className={styles.bodyText}>
            On list price at 10 GB: Simbye {priceAtLeastLabel("simbye", 10)}, eSIM Go {priceAtLeastLabel("esimgo", 10)},
            Airalo {priceAtLeastLabel("airalo", 10)} (checked {pricesCheckedAt}). Want a different provider? Klook
            sells a SoftBank 5G / IIJ (docomo) Japan eSIM, and Japan Wireless sells a 5G unlimited eSIM, with the
            reader coupon below.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.8rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="simbye-review-compare">
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
            <a href={JW_ESIM_URL} className={styles.pickCta} target="_blank" rel={JW_REL}>
              Japan Wireless eSIM →
            </a>
          </div>
          <JwCouponNote product="esim" />
        </section>

        {/* C01 (8 Dec 2026): contextual link. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Staying for a semester or a language course? The <Link href="/guides/esim/japan-esim-students" style={{ color: "var(--red)", fontWeight: 600 }}>Japan eSIM for students (1–3 months)</Link> guide prices a study month and a 2-month stay.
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

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <EsimRelatedCard href="/guides/esim/best-esim-japan">
              Best eSIM for Japan 2026: Compared by Price &amp; Network
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/cheapest-esim-japan">
              Cheapest eSIM for Japan 2026: Best Budget Picks
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/esim-go-japan-review">
              eSIM Go Japan Review 2026: Prices, Networks and Tethering
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/airalo-japan-review">
              Airalo Japan Review 2026: Is It Worth It?
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-esim-unlimited">
              Japan eSIM Unlimited Data 2026: Price per Day &amp; Speed Caps
            </EsimRelatedCard>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Compare all Japan eSIM options</h2>
            <p className={styles.ctaBannerDesc}>
              See how Simbye stacks up against Airalo, eSIM Go, Holafly and Sakura Mobile on price, data
              and network.
            </p>
            <Link href="/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              View Full eSIM Comparison →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
