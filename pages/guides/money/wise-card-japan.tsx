import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookLink from "../../../components/KlookLink";
import { klookEsim, naritaExpressRoundTripUrl, tokyoSubwayTicket, wiseCardPayBeforeLand, wiseCardTripPrep } from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { wiseLink, WISE_REL, WISE_PRICING_URL } from "../../../lib/wise-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";
import { hreflangLinks } from "../../../components/Hreflang";

// Tracked Wise links. pubref is this article's slug; the fees-page link deep-links
// to Wise's own pricing page, the CTAs land on the localised home page.
const WISE_URL = wiseLink("wise-card-japan");
const WISE_FEES_URL = wiseLink("wise-card-japan", WISE_PRICING_URL);

/**
 * Every Wise figure on this page was read off Wise's own country card-fee pages on
 * this date, and every Japanese figure off the ATM operator's own site. Nothing here
 * is inferred or estimated, which matters more on this page than on most: Wise
 * changed the ATM structure in May 2026, and the allowance is set by the country
 * your card was issued in rather than by the country you are standing in.
 */
const CHECKED = "26 October 2026";

/**
 * Re-read on this date: the five country card-fee pages behind atmAllowances
 * (wise.com/{us,gb,de,au,jp}/pricing/card-fees) and the two Japanese ATM operators'
 * overseas-card pages behind japanAtms (limits, fee wording, Visa/Mastercard hours).
 */
const LAST_CHECKED = "2026-11-30";
const SEVEN_BANK_URL = "https://www.sevenbank.co.jp/intlcard/service.html";
const JAPAN_POST_URL = "https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html";
const WISE_CARD_FEES_GB_URL = "https://wise.com/gb/pricing/card-fees";
const WISE_CONVERT_GB_JPY_URL = "https://wise.com/gb/pricing/send-money?source=GBP&target=JPY";
const WISE_SUICA_GUIDE_URL = "https://wise.com/sg/blog/suica-card-japan";
const JR_EAST_SUICA_URL = "https://www.jreast.co.jp/multi/en/pass/suica.html";
const SEVEN_ELEVEN_PAYMENT_URL = "https://www.sej.co.jp/in/en/payment/";
const REVOLUT_ABROAD_URL = "https://www.revolut.com/blog/post/using-revolut-abroad/";

/**
 * Table (1): Wise's fees for a trip to Japan, row 1 the verdict. Conversion figures are
 * the balance-to-balance price Wise's own calculator returns for 1,000 units of each
 * currency into JPY on 2026-11-30, unchanged from 2026-11-19 (GBP 3.99 = 0.40%, USD 3.59 = 0.36%, EUR 5.08 = 0.51%,
 * AUD 3.79 = 0.38%); the rest is the card-fees page for each country, same date.
 */
const japanFeeTable = [
  {
    item: "The answer",
    wise: "Cheap for card spending, free for the first 250 GBP / EUR / USD (400 AUD) of ATM cash a month",
    note: "The Japanese ATM operator may add its own per-withdrawal fee on top",
  },
  {
    item: "Converting to yen",
    wise: "About 0.40% from GBP, 0.36% from USD, 0.51% from EUR, 0.38% from AUD",
    note: "Mid-market rate; Wise prices conversions per currency (UK pricing page: \"From 0.24%\")",
  },
  {
    item: "Spending a yen balance",
    wise: "Free",
    note: "Wise: free to spend a currency you already hold",
  },
  {
    item: "Free ATM cash a month",
    wise: "250 GBP · 250 EUR · 250 USD · 400 AUD · 25,000 JPY",
    note: "Set by where the card was issued, not where you withdraw",
  },
  {
    item: "Above the allowance",
    wise: "2.69% of the excess (UK, Eurozone, Australia)",
    note: "US card: 1.95 USD + 1.95% per withdrawal; Japan card: 100 JPY + 1.75%",
  },
  {
    item: "Japanese ATM operator fee",
    wise: "Not a Wise fee",
    note: "Japan Post Bank: ¥220 including tax per use; Seven Bank publishes no amount",
  },
  {
    item: "Card fee",
    wise: "7 GBP · 7 EUR · 9 USD · 10 AUD · 1,200 JPY, one-off",
    note: "No subscription fee; digital card free",
  },
];

/**
 * Table (2): where the card works and what it costs, by situation (task jtk-20261130-03:
 * convenience store, Suica top-up, Seven Bank and Japan Post Bank ATMs, transport, hotels).
 * Row 1 is the verdict. "Card payment" fee = Wise's conversion fee from the balance you pay
 * from (calculator, 1,000 units into JPY, 2026-11-30: GBP 0.40%, USD 0.36%, EUR 0.51%), or
 * free from a JPY balance. Each row cites the page it rests on.
 */
const CARD_PAYMENT_FEE = "Free from a yen balance; otherwise about 0.40% from GBP (0.36% USD, 0.51% EUR) at the mid-market rate";
const whereItWorks = [
  {
    place: "The answer",
    works: "Yes, wherever Visa is taken, plus Seven Bank and Japan Post Bank ATMs",
    fee: "Card payments: about 0.4% or free from yen. ATM: free to 250 GBP/EUR/USD a month, then 2.69%",
    note: "Physical Suica top-ups are the one common gap: JR East takes cash only",
  },
  {
    place: "Convenience stores (7-Eleven)",
    works: "Yes",
    fee: CARD_PAYMENT_FEE,
    note: "7-Eleven lists Visa and Mastercard (and Apple Pay, Google Pay) among accepted payments",
  },
  {
    place: "Suica top-up",
    works: "Physical Suica: no (cash only). Welcome Suica app on iPhone: yes, via Apple Pay",
    fee: `App top-up: ${CARD_PAYMENT_FEE.charAt(0).toLowerCase()}${CARD_PAYMENT_FEE.slice(1)}`,
    note: "JR East: top-ups \"can only be made using cash\". Wise's Suica guide walks through topping up the app with a Wise card in Apple Wallet",
  },
  {
    place: "ATM: Seven Bank (7-Eleven)",
    works: "Yes, up to ¥100,000 a withdrawal (¥30,000 on a magnetic-stripe read)",
    fee: "Wise: free to 250 GBP/EUR/USD (400 AUD) a month, then 2.69% (US card: 1.95 USD + 1.95%)",
    note: "Seven Bank charges per transaction where a fee applies but publishes no amount; Visa and Mastercard 00:00–24:00",
  },
  {
    place: "ATM: Japan Post Bank (Yucho)",
    works: "Yes, up to ¥50,000 a withdrawal",
    fee: "Same Wise allowance, plus ¥220 including tax per use from Japan Post Bank",
    note: "Post-office machines 07:00–23:00 Mon–Sat, 07:00–21:00 Sundays and holidays",
  },
  {
    place: "Trains and subway",
    works: "Through the Welcome Suica app (Apple Pay top-up) or passes paid ahead online",
    fee: CARD_PAYMENT_FEE,
    note: "A physical Suica still needs cash at the machine; see the Suica row",
  },
  {
    place: "Hotels",
    works: "Yes, where the hotel takes Visa",
    fee: CARD_PAYMENT_FEE,
    note: "If the terminal offers your home currency, choose yen: that rate is the merchant's, not Wise's",
  },
];

/**
 * Table (3): Wise vs Revolut vs cash. Revolut figures are its UK Standard plan as it
 * prints them on revolut.com; the Japanese and other plan figures live on
 * wise-vs-revolut-japan.
 */
const wiseRevolutCash = [
  {
    item: "Best for",
    wise: "Most visitors: one published fee, no weekend surcharge",
    revolut: "Heavy cash users on a paid plan",
    cash: "Small restaurants, temples and anywhere card-free",
  },
  {
    item: "Free ATM cash a month",
    wise: "250 GBP",
    revolut: "£200 or 5 withdrawals, whichever comes first",
    cash: "—",
  },
  {
    item: "Above the allowance",
    wise: "2.69% of the excess",
    revolut: "2% (minimum £1)",
    cash: "—",
  },
  {
    item: "Converting to yen",
    wise: "About 0.40% from GBP, any day",
    revolut: "No extra fee Mon–Fri to £1,000 a month; 1% at weekends",
    cash: "The exchange counter's own rate",
  },
  {
    item: "Physical Suica top-up",
    wise: "No (cash only)",
    revolut: "No (cash only)",
    cash: "Yes",
  },
];

/**
 * The table this page exists for. There is no single answer to "how much does Wise
 * charge at a Japanese ATM" — the allowance follows the country where your latest
 * card was issued. Each row is that country's own Wise card-fees page, read on
 * CHECKED: wise.com/{us,gb,de,au}/pricing/card-fees and wise.com/en-jp/pricing/card-fees.
 */
const atmAllowances = [
  {
    country: "United Kingdom",
    free: "250 GBP per month",
    over: "2.69% of the amount over 250 GBP",
    card: "7 GBP",
  },
  {
    country: "Eurozone",
    free: "250 EUR per month",
    over: "2.69% of the amount over 250 EUR",
    card: "7 EUR",
  },
  {
    country: "United States",
    free: "250 USD per month",
    over: "1.95 USD + 1.95% on each withdrawal once you pass 250 USD in the month",
    card: "9 USD",
  },
  {
    country: "Australia",
    free: "400 AUD per month",
    over: "2.69% of the amount over 400 AUD",
    card: "10 AUD",
  },
  {
    country: "Japan",
    free: "25,000 JPY per month",
    over: "100 JPY + 1.75% of the amount over 25,000 JPY",
    card: "1,200 JPY",
  },
];

/**
 * The Japanese side of the same withdrawal. Only two operators are named here with
 * figures, because only two publish them where they can be read: Japan Post Bank
 * prints its fee, and Seven Bank prints its limits and hours but says of the fee
 * only that it varies by card brand. The third row exists so the page does not
 * imply a guarantee it cannot source.
 */
const japanAtms = [
  {
    atm: "Seven Bank — inside 7-Eleven stores (recommended)",
    takes: "Yes: Visa, Mastercard (incl. Maestro and Cirrus), UnionPay, American Express, JCB, Discover, Diners Club",
    limit: "¥100,000 per withdrawal, or ¥30,000 if the machine reads the magnetic stripe rather than the chip",
    fee: "Not published as a figure — Seven Bank states only that the fee differs by card brand and is charged per transaction",
  },
  {
    atm: "Japan Post Bank — post offices, and some FamilyMart stores",
    takes: "Yes: Visa, PLUS, Mastercard, Maestro, Cirrus, JCB, China UnionPay, DISCOVER",
    limit: "¥50,000 per withdrawal",
    fee: "¥220 including tax per use, in Japan Post Bank's own words",
  },
  {
    atm: "AEON Bank, Lawson, E-net and other convenience-store machines",
    takes: "No claim made here",
    limit: "—",
    fee: "Not published in the official sources checked",
  },
];

const howToSteps = [
  {
    title: "Order and fund the card before you fly",
    desc: "The Wise card is posted to you, so order well ahead of your trip. Add money to your account and, if you like, convert it to yen in advance to lock in the mid-market rate before you travel.",
  },
  {
    title: "Hold yen or let it auto-convert",
    desc: "You can convert money to JPY and hold it in your Wise account, or simply spend from another currency and let Wise convert at the time of payment. Wise's UK card page states that if you do not hold the currency, \"we'll auto-convert at our best rate\" — holding yen just lets you fix your rate ahead of time.",
  },
  {
    title: "Always choose to pay in yen (JPY)",
    desc: "At terminals and ATMs you may be offered your home currency instead of yen — this is Dynamic Currency Conversion (DCC), and the rate is set by the merchant rather than by Wise. Decline it and pay in JPY so Wise handles the conversion at the mid-market rate.",
  },
  {
    title: "Withdraw in large amounts, not small ones",
    desc: "Seven Bank states that an overseas-issued card can take out ¥100,000 per withdrawal (¥30,000 if the machine has to read a magnetic stripe), and Japan Post Bank ¥50,000. Because the Japanese operator fee is charged per transaction, one big withdrawal costs less than three small ones — and your Wise allowance is monthly, so a long trip and a short one share the same free limit.",
  },
];

const pros = [
  "Mid-market exchange rate — \"the one you can check on Google\", in Wise's own words",
  "No monthly or annual fee, just a one-off card cost (9 USD / 7 GBP / 7 EUR / 10 AUD)",
  "Free ATM withdrawals up to 250 USD, GBP or EUR, or 400 AUD, every month",
  "Spending a yen balance you already hold is listed as free",
  "Works at Seven Bank and Japan Post Bank ATMs — the two Wise names itself for Japan",
  "Adds to Apple Pay and Google Pay on US, UK, EEA, Australian and other listed cards",
];

const cons = [
  "The Japanese machine adds its own fee — Japan Post Bank publishes ¥220 including tax per use",
  "2.69% above the monthly allowance, or 1.95 USD + 1.95% per withdrawal on a US card",
  "The allowance is monthly, not per trip — a two-week trip gets the same 250 as a weekend",
  "Not a credit card, so no purchase protection and no rewards points",
  "Google Pay is not available if your Wise card was issued in Japan",
  "Requires the smartphone app to set up and manage",
];

/** The five questions in FAQPage (task jtk-20261119-03). */
const faqItems = [
  {
    q: "Does the Wise card work in Japan?",
    a: "Yes. The Wise card works wherever Visa is accepted, and it withdraws yen at Seven Bank ATMs inside 7-Eleven and at Japan Post Bank ATMs, free up to 250 GBP, EUR or USD a month (400 AUD) and 2.69% of the excess after that. Card payments convert at the mid-market rate for about 0.40% from GBP, or nothing from a yen balance. The common gap is a physical Suica card, which JR East says can only be topped up with cash. Checked 30 November 2026.",
  },
  {
    q: "What are Wise ATM fees in Japan?",
    a: "Wise charges nothing up to a monthly allowance set by the country your card was issued in: 250 GBP on a UK card, 250 EUR in the Eurozone, 250 USD on a US card, 400 AUD in Australia and 25,000 JPY on a Japan-issued card. Above that it is 2.69% of the excess (UK, Eurozone, Australia), 1.95 USD + 1.95% per withdrawal on a US card, or 100 JPY + 1.75% on a Japanese card. The ATM operator can add its own fee: Japan Post Bank publishes ¥220 including tax per use. Wise card-fee pages checked 30 November 2026.",
  },
  {
    // C01 (8 Dec 2026): replaces "Should I hold yen…" (moved to moreFaqItems).
    q: "Can you use Wise at 7-Eleven (Seven Bank) ATMs?",
    a: "Yes. Seven Bank ATMs inside 7-Eleven accept overseas Visa and Mastercard cards, including Wise, 00:00–24:00, up to ¥100,000 per withdrawal (¥30,000 on a magnetic-stripe read). Wise charges nothing up to 250 GBP, EUR or USD a month (400 AUD) and 2.69% of the excess on UK, Eurozone and Australian cards. Seven Bank may charge its own per-transaction fee but publishes no amount, and it offers to bill in your home currency: decline and pay in yen. Checked 8 December 2026.",
  },
  {
    q: "Can I top up Suica with a Wise card?",
    a: "Not a physical Suica: JR East states that Suica top-ups can only be made using cash. The Welcome Suica app on iPhone is different: Wise's own Suica guide describes adding the Wise card to Apple Wallet and topping up the app with Apple Pay. Checked 30 November 2026.",
  },
  {
    q: "Wise vs Revolut in Japan: which is better?",
    a: "For most short trips, Wise: Wise charges about 0.40% to convert GBP to yen on any day and gives 250 GBP of free ATM cash a month. Revolut's UK Standard plan adds 1% to weekend exchanges and gives £200 or 5 free withdrawals, but charges 2% above that against Wise's 2.69%, so heavy cash users can come out ahead on Revolut. Wise figures checked 30 November 2026, Revolut's 29 November 2026; the full comparison is on our Wise vs Revolut for Japan page.",
  },
];

/** Earlier questions, still shown on the page but outside FAQPage. */
const moreFaqItems = [
  {
    q: "Should I hold yen or my home currency on Wise in Japan?",
    a: "Either works. Spending a yen balance is free, and converting pounds to yen in the account cost about 0.40% on Wise's calculator on 30 November 2026 (0.36% from USD, 0.51% from EUR). If you do not hold yen, Wise converts at the time of payment. Holding yen fixes your rate before the trip; it does not avoid the conversion fee, which is paid when you convert.",
  },
  {
    q: "Which ATMs in Japan work with the Wise card?",
    a: "Use a Seven Bank ATM inside 7-Eleven first. Seven Bank lists Visa, Mastercard (including Maestro and Cirrus), UnionPay, American Express, JCB, Discover and Diners Club for cards issued abroad, allows ¥100,000 per withdrawal (¥30,000 on a magnetic-stripe read) and runs Visa and Mastercard withdrawals 00:00–24:00. Japan Post Bank ATMs at post offices also take Visa and Mastercard cards issued abroad, up to ¥50,000 per withdrawal. Checked 11 November 2026.",
  },
  {
    q: "Do Japanese ATMs add their own fee on top of Wise?",
    a: "They can, and it is separate from anything Wise charges. Japan Post Bank states an ATM usage fee of ¥220 including tax per use may apply to cards issued abroad. Seven Bank says a fee is charged per transaction where one applies, but does not publish the amount on its overseas-card page, so no figure for it appears on this page. Wise's own Japan guide confirms the principle: if you see an operator fee, \"it's charged by the ATM owner, not Wise\". Operator pages checked 11 November 2026.",
  },
  {
    q: "How do I avoid fees with Wise at Japanese ATMs?",
    a: "Two habits. First, always choose to pay in yen rather than your home currency — declining Dynamic Currency Conversion keeps the conversion with Wise at the mid-market rate. Second, withdraw larger amounts less often: that keeps you inside the monthly free allowance (250 GBP, EUR or USD, or 400 AUD) and spreads the Japanese operator's per-transaction fee across more cash. Seven Bank allows up to ¥100,000 in one withdrawal.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/money/wise-card-japan") } });

// Title and description (task jtk-20261130-03); no brand suffix, which would pass 60 characters.
// C01 (8 Dec 2026): 7-Eleven (Seven Bank) and the free limit lead — the one landing query GSC
// shows is "セブン銀行は？", and 7-Eleven is where the card is used for cash.
const TITLE = "Wise Card in Japan 2026: ATM Fees, 7-Eleven & Free Limit";
const DESCRIPTION =
  "Wise card in Japan: 7-Eleven (Seven Bank) ATMs take it, ¥100,000 a time. Free to 250 GBP/EUR/USD a month, then 2.69%; Seven Bank may add its own fee.";
const SEVEN_BANK_EN_URL = "https://www.sevenbank.co.jp/intlcard/service2.html";

export default function WiseCardJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/money/wise-card-japan" />
        {hreflangLinks("/guides/money/wise-card-japan")}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/money/wise-card-japan" />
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
                { "@type": "ListItem", position: 1, name: "Home",            item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides",          item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Money & Payment", item: "https://www.japan-travel-kit.com/guides/money" },
                { "@type": "ListItem", position: 4, name: TITLE, item: "https://www.japan-travel-kit.com/guides/money/wise-card-japan" },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: "/guides/money/wise-card-japan",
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
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            {TITLE}
          </h1>
          <p className={styles.heroSubtitle}>
            Free withdrawals to 250 USD, GBP or EUR a month, 2.69% above that, and a separate fee from the
            Japanese machine. Every figure below comes from Wise or the ATM operator itself.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Free to 250/mo", `Fees checked ${LAST_CHECKED}`].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Disclaimer */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Not financial advice.</strong> This guide is general information only. Fees and limits change,
            and they depend on the country where your Wise account is registered — always confirm the latest on the
            official{" "}
            <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise fees page</a>{" "}
            before you rely on them. Some links on this page are affiliate links and we may earn a commission at no
            extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <EsimCtaTop />

        {/* Answer first — the paragraph that has to settle the search before the reader scrolls */}
        <section className={styles.bodySection} style={{ marginBottom: "2.5rem" }}>
          <h2 className={styles.sectionTitle}>Does Wise Work in Japan?</h2>
          <p className={styles.bodyText}>
            <strong>
              Yes — the Wise card works in Japan: free ATM withdrawals up to 250 GBP, EUR or USD a month (400 AUD
              on an Australian card), then 2.69% of the excess (1.95 USD + 1.95% per withdrawal on a US card); card
              payments convert at the mid-market rate with a fee of about 0.40% from GBP (0.36% from USD, 0.51%
              from EUR), or nothing if you already hold yen.
            </strong>{" "}
            The Wise card works at the Seven Bank ATM in every 7-Eleven, up to ¥100,000 a withdrawal and 24 hours
            a day for Visa; Seven Bank may add its own per-withdrawal fee but publishes no amount, and Wise&apos;s
            free limit is the same 250 a month whichever machine you use (checked 8 Dec 2026). Japan Post Bank
            ATMs take it too (up to ¥50,000), where Japan Post Bank adds its own ¥220 including tax per
            withdrawal, per Wise&apos;s and the operators&apos; own pages checked {LAST_CHECKED}. A physical Suica card can only be
            topped up with cash, according to JR East, but Wise&apos;s own Suica guide shows the Welcome Suica app
            topped up with a Wise card through Apple Pay.
          </p>
          <a href={WISE_URL} className={styles.verdictBtn} target="_blank" rel={WISE_REL} style={{ display: "inline-block", marginTop: "0.5rem" }}>
            Order a Wise card →
          </a>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="money-esim-h2" lead="After cash and cards, the next thing you need is mobile data:" />
        </section>

        {/* C01 (8 Dec 2026): the 7-Eleven / Seven Bank question as its own H2, answer first. */}
        <section className={styles.comparisonSection} id="seven-eleven">
          <span className={styles.sectionLabel}>7-Eleven</span>
          <h2 className={styles.sectionTitle}>Can you use Wise at 7-Eleven (Seven Bank) ATMs?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes. Seven Bank, the ATM inside every 7-Eleven, accepts overseas Visa and Mastercard cards such as
            Wise 24 hours a day and pays out up to ¥100,000 per withdrawal; Wise charges nothing up to 250 GBP,
            EUR or USD a month and 2.69% of the excess (UK and Eurozone cards). Choose to be charged in yen when
            the machine offers your home currency.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["At a 7-Eleven ATM", "With a Wise card", "Source"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td className={styles.tdProvider}>The answer</td>
                    <td>Works; take larger amounts less often and pay in yen</td>
                    <td>Seven Bank · Wise</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Per withdrawal</td>
                    <td>Up to ¥100,000 (¥30,000 if the stripe is read instead of the chip)</td>
                    <td>Seven Bank</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Hours</td>
                    <td>Visa and Mastercard 00:00–24:00</td>
                    <td>Seven Bank</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Seven Bank&apos;s own fee</td>
                    <td>Charged per transaction where one applies; no amount published</td>
                    <td>Seven Bank</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Wise free limit</td>
                    <td>250 GBP / EUR / USD a month (400 AUD, 25,000 JPY), then 2.69% (UK, EU, AU)</td>
                    <td>Wise card-fees pages</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Currency offer on screen</td>
                    <td>Seven Bank offers to bill Visa and Mastercard in your home currency; decline and pay in yen</td>
                    <td>Seven Bank</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-08 ·{" "}
            <a href={SEVEN_BANK_EN_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Seven Bank: withdrawing cash with a foreign card</a>{" "}
            ·{" "}
            <a href={WISE_CARD_FEES_GB_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Wise card fees (UK)</a>.
            Other ATMs and their limits are compared in{" "}
            <Link href="/guides/money/atms-in-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>ATMs in Japan for foreign cards</Link>.
          </p>
          <a href={WISE_URL} className={styles.verdictBtn} target="_blank" rel={WISE_REL} style={{ display: "inline-block", marginTop: "0.75rem" }}>
            Get the Wise card for 7-Eleven ATMs →
          </a>
        </section>

        {/* Pay before you land (task jtk-20261119-03): directly under the answer and the Wise CTA. */}
        <KlookTripPrep
          label="Pay before you land"
          heading="What Can You Pay for on the Card Before You Land?"
          intro="Every booking settled at home is one less arrival-day cost drawing on your free ATM allowance or on the Japanese machine's per-withdrawal fee. These six are all bookable on Klook before you fly; choose the airport line for the airport you land at:"
          items={wiseCardPayBeforeLand}
        />

        {/* Table (2): where it works and what it costs, by situation — moved up under the answer (task jtk-20261130-03) */}
        <section className={styles.comparisonSection} id="where-it-works">
          <span className={styles.sectionLabel}>Where it works</span>
          <h2 className={styles.sectionTitle}>Where Can You Use the Wise Card in Japan, and What Does Each Use Cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            Anywhere that takes Visa, which includes 7-Eleven and hotels, plus the Seven Bank and Japan Post Bank
            ATMs. The one everyday gap is a physical Suica card, which JR East tops up with cash only.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where", "Does the Wise card work?", "Fee", "Detail"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {whereItWorks.map((row, i) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.place}</strong> : row.place}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.works}</strong> : row.works}</td>
                      <td style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.fee}</strong> : row.fee}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}.</strong> Sources:{" "}
            <a href={WISE_CARD_FEES_GB_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>wise.com/gb/pricing/card-fees</a>{" "}
            (and the /us, /de, /au versions),{" "}
            <a href={WISE_CONVERT_GB_JPY_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Wise&apos;s GBP to JPY calculator</a>,{" "}
            <a href={SEVEN_ELEVEN_PAYMENT_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>7-Eleven in-store payment</a>,{" "}
            <a href={JR_EAST_SUICA_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>JR East Suica</a>,{" "}
            <a href={WISE_SUICA_GUIDE_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Wise&apos;s Suica guide</a>,{" "}
            <a href={SEVEN_BANK_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Seven Bank</a>{" "}
            and{" "}
            <a href={JAPAN_POST_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Japan Post Bank</a>.
            At any terminal or ATM that offers your home currency, choose yen: the rate on the other option is set
            by the merchant, not Wise. For tickets, passes and IC cards city by city, see our{" "}
            <Link href="/guides/transport/tokyo-transportation" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Tokyo transportation guide
            </Link>.
          </p>
        </section>

        <section className={styles.bodySection} style={{ marginBottom: "2.5rem" }}>
          <p className={styles.bodyText}>
            That makes it a strong card for a visitor who wants the mid-market rate on card payments and two or
            three large cash withdrawals, and a poor one for anyone planning to take out ¥10,000 at a time. To size
            those withdrawals, see{" "}
            <Link href="/guides/money/how-much-yen-to-bring-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              how much yen to bring to Japan
            </Link>
            ; to compare Wise with the other cards, see our{" "}
            <Link href="/guides/money/best-travel-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              best travel card for Japan
            </Link>{" "}
            ranking or the full{" "}
            <Link href="/guides/money" style={{ color: "var(--accent)", fontWeight: 600 }}>Japan money guides</Link>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            The ATM allowances and the Japanese ATM limits and fees were re-read on Wise&apos;s and the operators&apos; own
            pages on {LAST_CHECKED}, along with the conversion fees and the Suica top-up rules; the phone-wallet
            country lists were read on {CHECKED}. Where an operator does not publish a
            number, this page says so rather than guessing one.{" "}
            <a href="#wise-fees-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>Jump to the fee table ↓</a>
          </p>
        </section>

        {/* Quick Answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Works in Japan?</p>
                <p className={styles.verdictStatValue}>Yes</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Free ATM allowance</p>
                <p className={styles.verdictStatValue}>250 USD/GBP/EUR a month</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Above the allowance</p>
                <p className={styles.verdictStatValue}>2.69%</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> Wise is one of the best-value ways to spend in Japan — the mid-market rate,
              no monthly cost, and a free monthly ATM allowance. Two rules make it work: always{" "}
              <strong>pay in yen</strong> (decline DCC), and take out <strong>fewer, larger</strong> withdrawals,
              because the Japanese operator fee is charged per transaction.
            </p>
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              Weighing it against Revolut? See our{" "}
              <Link href="/guides/money/wise-vs-revolut-japan" style={{ fontWeight: 600 }}>Wise vs Revolut in Japan</Link>{" "}
              comparison.
            </p>
          </div>
        </div>

        {/* Moved up from after "How to Use Wise in Japan" (task jtk-20261118-P01): Simbye 25%, Klook eSIM 20%. */}
        <BookingEsimCard lead="Card sorted? Get mobile data before you land." />

        {/* Table (1): Wise's fees in Japan, verdict first */}
        <section className={styles.comparisonSection} id="wise-fees-japan">
          <span className={styles.sectionLabel}>Fees</span>
          <h2 className={styles.sectionTitle}>How Much Does the Wise Card Cost in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            About 0.4% to convert to yen, nothing on the first 250 GBP, EUR or USD of ATM cash a month, and a one-off
            card fee. There is no monthly fee; the only Japanese charge is the ATM operator&apos;s own.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Fee", "Wise", "Detail"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {japanFeeTable.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.wise}</strong> : row.wise}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}.</strong> Sources:{" "}
            <a href={WISE_CARD_FEES_GB_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>wise.com/gb/pricing/card-fees</a>{" "}
            (and the /us, /de, /au and /jp versions), and Wise&apos;s{" "}
            <a href={WISE_CONVERT_GB_JPY_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>GBP to JPY calculator</a>{" "}
            for 1,000 units converted between balances. Wise prices conversions per currency, with volume discounts on large
            amounts, and the app shows the exact fee before you confirm. Operator fee:{" "}
            <a href={JAPAN_POST_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Japan Post Bank</a>.
            For how this compares with changing cash at an airport counter, see our{" "}
            <Link href="/guides/money/currency-exchange-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              currency exchange in Japan
            </Link>{" "}
            guide.
          </p>
        </section>

        {/* The allowance table — the part a one-line AI answer cannot get right */}
        <section className={styles.comparisonSection} id="atm-fees">
          <span className={styles.sectionLabel}>Country by country</span>
          <h2 className={styles.sectionTitle}>What Are Wise ATM Fees in Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            Nothing up to your monthly allowance — 250 GBP, EUR or USD, or 400 AUD — then 2.69% of the excess
            (1.95 USD + 1.95% per withdrawal on a US card), with any Japanese operator fee on top. The catch is that the allowance
            is not a Japanese figure at all — Wise sets it by the country your latest card was issued in, so two
            travellers standing at the same 7-Eleven machine can be on different terms. Which card to take first
            from each country, Starling and Monzo included, is in{" "}
            <Link href="/guides/money/best-travel-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              what is the best travel card for Japan
            </Link>.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Card issued in", "Free ATM withdrawals", "Fee above the allowance", "One-off card fee"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {atmAllowances.map((row) => (
                    <tr key={row.country}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.country}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.free}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.over}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.card}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}.</strong> Source: Wise&apos;s own card-fees page for each country
            (wise.com/gb, /de, /us, /au and /jp, under pricing/card-fees). Wise revised this structure on
            1 May 2026 and ties it to where your latest card was issued, which is normally the registered address
            on your account — so an older guide quoting a flat 1.75% or a ¥30,000 allowance is describing the
            previous scheme. The allowance resets monthly, not per trip.{" "}
            <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              Check the current figures on Wise →
            </a>
          </p>
        </section>

        {/* Which ATMs */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ATM by ATM</span>
          <h2 className={styles.sectionTitle}>Which ATMs in Japan Accept the Wise Card?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            Seven Bank and Japan Post Bank, which are the two Wise names in its own Japan guide. Seven Bank is the
            easier of the pair to find — one inside almost every 7-Eleven — and it lets you take out twice as much
            in a single transaction.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ATM", "Takes an overseas-issued card?", "Maximum per withdrawal", "The operator's own fee"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {japanAtms.map((row) => (
                    <tr key={row.atm}>
                      <td className={styles.tdProvider}>{row.atm}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.takes}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.limit}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}.</strong> Sources:{" "}
            <a href={SEVEN_BANK_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Seven Bank overseas cards</a>{" "}
            and{" "}
            <a href={JAPAN_POST_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Japan Post Bank overseas cards</a>.
            Hours differ too. Seven Bank runs its Visa and Mastercard service 00:00–24:00. Japan Post Bank machines
            run 07:00–23:00 Monday to Saturday and 07:00–21:00 on Sundays and holidays, while its machines in
            FamilyMart stores run 00:05–23:55. For the wider picture — which machines are
            where, and what to do when one rejects a card — see{" "}
            <Link href="/guides/money/atms-in-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>which ATMs in Japan accept foreign cards</Link>,
            with AEON Bank and Lawson Bank alongside these two.
          </p>
        </section>

        {/* The Japanese side of the fee */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The other fee</span>
          <h2 className={styles.sectionTitle}>Do Japanese ATMs Add Their Own Fee?</h2>
          <p className={styles.bodyText}>
            Yes, and it is charged by the machine rather than by Wise — which is why staying inside your Wise
            allowance does not make a withdrawal free. Japan Post Bank states an ATM usage fee of{" "}
            <strong>¥220 including tax per use</strong> for overseas-issued cards. Seven Bank says its fee differs
            by card brand and is charged per transaction, but does not publish the amount on its overseas-card
            page, so no figure for it appears here. Wise puts the principle plainly in its own Japan guide: if you
            see an operator fee, &ldquo;it&apos;s charged by the ATM owner, not Wise&rdquo;.
          </p>
          <p className={styles.bodyText}>
            Because that charge is per transaction rather than per yen, the arithmetic favours fewer and larger
            withdrawals. Taking ¥100,000 once at a Seven Bank machine costs one operator fee; taking ¥20,000 five
            times costs five.
          </p>
          <p className={styles.bodyText}>
            It also favours needing less cash in the first place — and two of the things people queue at an
            arrivals-hall ATM for do not need yen at all, because they can be paid for on the card before you
            leave home. A{" "}
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM
            </KlookLink>{" "}
            means your data is live the moment you land rather than something to buy at a counter, and a{" "}
            <KlookLink href={tokyoSubwayTicket.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Tokyo Subway Ticket
            </KlookLink>{" "}
            covers Tokyo Metro and Toei travel without an IC card balance to top up in cash. Both go to Klook,
            which pays us a commission at no extra cost to you; prices are Klook&apos;s and are not quoted
            here, because Klook prices change by date.
          </p>
          <a href={WISE_URL} className={styles.pickCta} target="_blank" rel={WISE_REL} style={{ marginTop: "0.5rem", display: "inline-block" }}>
            Visit Wise →
          </a>
        </section>


        {/* Wallets */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Phone payments</span>
          <h2 className={styles.sectionTitle}>Can You Use the Wise Card with Apple Pay or Google Pay in Japan?</h2>
          <p className={styles.bodyText}>
            Yes, on most cards — Suica is a different question, answered below. Wise&apos;s help centre states you can add
            the card to <strong>Apple Pay</strong> if it was issued in Australia, Brazil, Canada, an EEA country
            where it is supported, Israel, Japan, Malaysia, New Zealand, Singapore, the US or the UK.{" "}
            <strong>Google Pay</strong> covers a similar list — the UK, the US, Australia, Canada, Brazil, Israel,
            Singapore and most of the EEA among others — with one exception Wise spells out: it &ldquo;is not
            currently available if your card was issued in Japan&rdquo;. Wise&apos;s UK card page also lists paying by
            QR code alongside Apple and Google Pay.
          </p>
        </section>

        <section className={styles.bodySection} id="suica">
          <span className={styles.sectionLabel}>Suica</span>
          <h2 className={styles.sectionTitle}>Can I Top Up Suica with a Wise Card?</h2>
          <p className={styles.bodyText}>
            Not a physical Suica card: JR East states that Suica top-ups &ldquo;can only be made using cash&rdquo; and
            that Suica &ldquo;cannot be topped up using a credit card&rdquo;. The Welcome Suica app on iPhone is the
            exception — Wise&apos;s own{" "}
            <a href={WISE_SUICA_GUIDE_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Suica guide</a>{" "}
            walks through adding the Wise card to Apple Wallet and tapping &ldquo;Top Up with Apple Pay&rdquo; in the
            app. Checked {LAST_CHECKED}. Our{" "}
            <Link href="/guides/transport/ic-cards-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              IC cards in Japan guide
            </Link>{" "}
            covers the deposits, refunds and top-up mechanics, and our{" "}
            <Link href="/guides/money/contactless-payment-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              contactless payment guide
            </Link>{" "}
            covers which gates a plain card tap now opens.
          </p>
        </section>

        {/* Wise or Revolut */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Head to head</span>
          <h2 className={styles.sectionTitle}>Wise vs Revolut in Japan?</h2>
          <p className={styles.bodyText}>
            Wise for card payments and weekend spending, Revolut for heavy ATM use on a paid plan — both fee tables
            side by side, plan by plan, are on our{" "}
            <Link href="/guides/money/wise-vs-revolut-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Wise vs Revolut in Japan
            </Link>{" "}
            page.
          </p>
          <p className={styles.bodyText}>
            Wise if you want one rate and one published fee with nothing to manage; Revolut if you are willing to
            work around a plan structure to get a larger free ATM allowance. The two differ most in how they
            package it — Wise charges the same conversion fee whatever day of the week it is, while Revolut&apos;s
            allowances and weekend rate depend on the tier you are on. Each Revolut plan&apos;s free ATM cash and
            weekend markup are tabled in our{" "}
            <Link href="/guides/money/revolut-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Revolut in Japan
            </Link>{" "}
            guide.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1.25rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Wise (UK card)", "Revolut Standard (UK)", "Cash"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {wiseRevolutCash.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.wise}</strong> : row.wise}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.revolut}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cash}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            <strong>Last checked: {LAST_CHECKED}.</strong> Sources:{" "}
            <a href={WISE_CARD_FEES_GB_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Wise UK card fees</a>,{" "}
            <a href={REVOLUT_ABROAD_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>Revolut: using Revolut abroad</a>{" "}
            and{" "}
            <a href={JR_EAST_SUICA_URL} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)", fontWeight: 600 }}>JR East Suica</a>.
            Revolut&apos;s weekend fee does not apply to spending from yen you exchanged on a weekday.
          </p>
          <p className={styles.bodyText}>
            The comparison is long enough to deserve its own page, with both fee tables side by side:{" "}
            <Link href="/guides/money/wise-vs-revolut-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Wise vs Revolut for Japan
            </Link>. If you would rather see where both sit against the wider field, including the cards that
            charge nothing abroad at all, start with our{" "}
            <Link href="/guides/money/best-travel-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              best travel card for Japan guide
            </Link>.
          </p>
        </section>

        {/* What is Wise */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What Is the Wise Card?</h2>
          <p className={styles.bodyText}>
            Wise (formerly TransferWise) is a multi-currency account with a linked debit card. Rather than marking
            up the exchange rate like a traditional bank, Wise converts at the mid-market rate — in its own words,
            &ldquo;the one you can check on Google&rdquo; — and charges a stated fee on top. How far the airport and
            city counters&apos; posted yen rates sit from that mid-market rate is covered in our guide to{" "}
            <Link href="/guides/money/currency-exchange-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              currency exchange in Japan
            </Link>.
          </p>
          <p className={styles.bodyText}>
            You can hold dozens of currencies in one account, including Japanese yen. That means you can convert to
            yen before your trip and spend from your JPY balance, or hold your home currency and let Wise convert
            as you spend. It&apos;s a debit product, not a credit card, so you spend money you&apos;ve loaded.
          </p>
        </section>

        {/* How to use */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>How to use it</span>
          <h2 className={styles.sectionTitle}>How to Use Wise in Japan</h2>
          <div className={styles.stepsList}>
            {howToSteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <a href={WISE_URL} className={styles.pickCta} target="_blank" rel={WISE_REL} style={{ marginTop: "1.5rem", display: "inline-block" }}>
            Visit Wise →
          </a>
        </section>

        {/* Pros & Cons */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>Assessment</span>
          <h2 className={styles.sectionTitle}>Wise Pros &amp; Cons for Japan</h2>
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

        {/* Cash reminder */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Don&apos;t forget cash</span>
          <h2 className={styles.sectionTitle}>You&apos;ll Still Need Some Cash</h2>
          <p className={styles.bodyText}>
            Even with a good card, Japan still runs on cash in plenty of places — small restaurants, izakayas,
            temples, shrines and market stalls are often cash only (the places, one by one:{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={{ color: "var(--red)", fontWeight: 600 }}>can you rely on cards instead of cash in Japan</Link>
            ). One larger withdrawal on arrival, held as a
            running reserve, costs you less in operator fees than topping up every other day.
          </p>
          <p className={styles.bodyText}>
            The one thing worth settling before you need that reserve is the ride out of the airport, because it is
            among the few Japanese transport fares you can pay by card well in advance:{" "}
            <KlookLink href={naritaExpressRoundTripUrl} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              the Narita Express round trip
            </KlookLink>{" "}
            is bookable on Klook before you fly, which leaves the arrivals-hall ATM as something you choose rather
            than something you need. The link is an affiliate one and the price is Klook&apos;s.
          </p>
          <p className={styles.bodyText}>
            For which machines accept foreign cards and how to handle a rejected card, see our{" "}
            <Link href="/guides/money/atms-in-japan" style={{ color: "var(--red)", fontWeight: 600 }}>ATMs in Japan guide</Link>,
            and for where cards work at all, our{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={{ color: "var(--red)", fontWeight: 600 }}>cash vs card guide</Link>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Yen-priced passes are where the card&apos;s rate shows up first: the <Link href="/guides/attractions/hakone-free-pass" style={{ color: "var(--accent)", fontWeight: 600 }}>Hakone Free Pass</Link> from Shinjuku
            and the <Link href="/guides/attractions/kansai-area-pass" style={{ color: "var(--accent)", fontWeight: 600 }}>JR Kansai Area Pass</Link> are both priced in yen. You will also want data on your phone to reach the Wise
            app abroad, and our <Link href="/guides/esim/cheapest-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>cheapest eSIM for Japan</Link> ranking lists the lowest price at each size. Medical cover is a separate
            purchase: see our <Link href="/guides/money/best-travel-insurance-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>best travel insurance for Japan</Link> guide.
          </p>
        </section>

        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Wise Card in Japan: Common Questions</h2>
          <div className={styles.faqList}>
            {[...faqItems, ...moreFaqItems].map((item, i) => (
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

        {/* Klook: the rest of the pre-trip setup */}
        <KlookTripPrep
          heading="The Rest of the Pre-Trip Setup"
          intro="Once the card is ordered, three other bookings are worth making while you are still at a desk rather than in an arrivals hall:"
          items={wiseCardTripPrep}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/money/how-much-yen-to-bring-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="6" width="20" height="12" rx="2" />
                  <circle cx="12" cy="12" r="2.5" />
                  <path d="M6 12h.01M18 12h.01" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How Much Yen to Bring to Japan: ¥3,000–¥5,000 per Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/wise-vs-revolut-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Wise vs Revolut Japan (2026): Which Travel Card Wins?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/best-travel-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                  <line x1="7" y1="15" x2="12" y2="15" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>What Is the Best Travel Card for Japan in 2026? AU, UK, US</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/atms-in-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" />
                  <line x1="8" y1="7" x2="16" y2="7" />
                  <line x1="8" y1="11" x2="16" y2="11" />
                  <line x1="8" y1="15" x2="12" y2="15" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>ATMs in Japan: Foreign Cards &amp; Fees 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/cash-vs-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                  <line x1="7" y1="15" x2="12" y2="15" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Cash vs Card in Japan (2026): Where Cards Work and Where You Need Yen</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/revolut-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="22" height="13" rx="2" />
                  <circle cx="12" cy="12.5" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Can I Use Revolut in Japan? Yes — Fees &amp; ATMs 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Get your Wise card before you go</h2>
            <p className={styles.ctaBannerDesc}>
              The card is posted to you, so order ahead. Land in Japan ready to spend at the mid-market rate and skip
              the airport exchange counters.
            </p>
            <a href={WISE_URL} className={styles.ctaBannerBtn} target="_blank" rel={WISE_REL}>
              Visit Wise →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
