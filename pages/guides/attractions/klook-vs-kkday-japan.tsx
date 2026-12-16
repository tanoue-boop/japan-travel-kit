import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { jrPassWholeJapanCurrent } from "../../../lib/klook-links-winter-hub";
import {
  fujiDayTour,
  klookEsim,
  klookVsKkdaySameDayCards,
  shibuyaSkyTicketUrl,
  tokyoDisneyOneDayPassport,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";

/**
 * Klook vs KKday for Japan, added 6 Dec 2026 (task-jtk-20261206-02).
 *
 * Filed under /guides/attractions rather than /guides/esim: the comparison is about the two
 * resellers of tickets, passes, transfers and tours, with the eSIM as one row — the same call as
 * japan-attraction-ticket-prices, which is the page about where those tickets come from. GSC (28
 * days to 3 Dec 2026): "買日本 esim，kkday 和 klook 哪個方案比較划算？" 7 impressions at 4.0, "klook
 * 網卡" 10 impressions. No page on the site targeted either platform name before this one.
 *
 * Only facts on each company's own pages, read on 6 Dec 2026:
 *  Klook  - FAQ 926: no additional handling fee for booking an activity; banks may charge an
 *           international transaction fee when not paying in the card's currency; PayPal may add fees.
 *         - FAQ 9768: some products carry a booking fee, fully refunded if sold out or cancelled.
 *         - FAQ 919: 39 display/payment currencies, switched in the top bar or app settings.
 *         - FAQ 920: Visa, Mastercard, JCB, Amex, UnionPay, Apple Pay, Google Pay, PayPal (USD),
 *           Alipay, PayPay and more, depending on currency, location, total and product.
 *         - FAQ 934: free cancellation / conditional / no cancellation, set per activity.
 *         - FAQ 916 / 933: refund to the original payment method, initiated within 24 hours of
 *           approval; cards and Apple/Google Pay 7–14 business days.
 *         - FAQ 948 / 17145 / 950: 100 KlookCash = US$1; earn 0.10%–4% of the amount paid by tier
 *           (rates as of 12 Mar 2026); KlookCash expires 365 days after it is earned.
 *         - klook.com/price (search index; the page renders in JavaScript): best price guarantee —
 *           report a lower price for the same activity in the same currency within 48 hours of
 *           booking, difference refunded in KlookCash; transfers and multi-day tours excluded.
 *         - App Store listing (Klook Travel Technology Limited): tickets and e-vouchers can be
 *           downloaded for offline access.
 *  KKday  - Terms and Conditions v6.1 (effective 25 Sep 2025): fees may be payable to suppliers
 *           (2.2); orders in a specified currency (7.1); payments non-refundable unless otherwise
 *           provided (7.4); refunds go back the way you paid and may differ from the amount paid
 *           because of exchange rates and administration fees (7.7).
 *         - kkday.com/static/en/about/points.html: 1 KKday Point per US$1 spent after discounts;
 *           every 50 points = US$0.25 off; minimum 50 points; points expire after 12 months.
 *         - App Store listing (Kkday.com International Company Limited): first app purchase code.
 *         - KKday's help centre answers automated reads with 403; its payment-method list and refund
 *           timing are therefore not stated here.
 *  Japan products: listings on both sites found in each site's own search index on 6 Dec 2026
 *  (JR Pass, Tokyo Disney Resort, USJ and Express Pass, SHIBUYA SKY, teamLab, Shinkansen, Narita/
 *  Haneda/Kansai airport buses, Skyliner, Haruka, eSIM, hotels). No price of either platform appears.
 *  KKday is not a partner of this site: one nofollow link to its home page, no product links.
 */
/*
 * 16 Dec 2026 (task jtk-20261216-C01, CTR): GSC 16 Nov-13 Dec 259 impressions, 2 clicks, position 7.6
 * ("kkday vs klook" 56 at 8.1, "klook vs kkday" 16 at 9.1). Title change 1 (was "Klook vs KKday Japan 2026:
 * Prices, Refunds & Which to Use"). Re-read on 16 Dec by node fetch: Klook FAQ 926 (no handling fee) and
 * 17145 (0.10%-4%; Explorer 0.10%-0.80%, Gold 0.28%-2.40%, Platinum 0.48%-4%, rates of 12 Mar 2026);
 * KKday Points page (1 point per US$1, 50 points = US$0.25, 12 months) and Terms v6.1 unchanged. Neither
 * platform publishes a count of its Japan listings (KKday's Japan page answers 403).
 */
const ROUTE = "/guides/attractions/klook-vs-kkday-japan";
const LAST_CHECKED = "2026-12-16";
const KKDAY_HOME = "https://www.kkday.com/";
const KKDAY_TERMS = "https://www.kkday.com/static/en/about/TermsAndConditions.html";
const KKDAY_POINTS = "https://www.kkday.com/static/en/about/points.html";
const KLOOK_FEES = "https://www.klook.com/en-US/faq/category-56-question-926/";
const KLOOK_CURRENCY = "https://www.klook.com/en-US/faq/category-56-question-919/";
const KLOOK_PAYMENT = "https://www.klook.com/faq/category-56-question-920/";
const KLOOK_CANCEL = "https://www.klook.com/faq/category-61-question-934/";
const KLOOK_REFUND = "https://www.klook.com/faq/category-61-question-933/";
const KLOOK_CASH = "https://www.klook.com/en-US/faq/category-62-question-17145/";
const KLOOK_PRICE = "https://www.klook.com/price/";
const TDR_VALIDITY = "https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** By use — first row is the answer. */
const useRows: ReactNode[][] = [
  ["Answer: compare the same listing on both, then book where the terms are better", "Klook: published best price guarantee, 39 currencies, offline vouchers", "KKday: worth a second look when its listing is cheaper or cancels more freely"],
  ["JR Pass, Shinkansen, airport buses and trains", "Sold", "Sold"],
  ["Tokyo Disney Resort, USJ and Express Pass", "Sold", "Sold"],
  ["SHIBUYA SKY, teamLab", "Sold", "Sold"],
  ["Japan eSIM", "Sold (Klook's own Japan eSIM listing)", "Sold"],
  ["Hotels", "Sold", "Sold"],
  ["Rewards", "KlookCash: 0.10%–4% of the amount paid, by tier (new members 0.10%–0.80%)", "KKday Points: 1 point per US$1; 50 points = US$0.25 (0.5%)"],
  ["Number of Japan listings", "Not published", "Not published"],
];

/** Fees, currency and payment — first row is the answer. */
const feeRows: ReactNode[][] = [
  ["Answer: no platform-wide booking fee on either; your card's foreign transaction fee is the cost to watch", "—", "—"],
  ["Booking fee", "None for booking an activity; some products add a booking fee, refunded in full if sold out or cancelled", "No general booking fee in the Terms; fees payable to the supplier can apply to a listing"],
  ["Payment currency", "Choose from 39 currencies in the top bar or the app's settings", "Each order is placed in a specified currency"],
  ["Foreign transaction fee", "Your bank may charge one if you do not pay in your card's own currency", "Refunds can differ from the amount paid because of exchange rates and fees"],
  ["Payment methods", "Cards (Visa, Mastercard, JCB, Amex, UnionPay and more), Apple Pay, Google Pay, PayPal (USD), Alipay, PayPay — by currency and product", "Shown at checkout; no current list in the Terms"],
];

/** Cancellation and refunds — first row is the answer. */
const cancelRows: ReactNode[][] = [
  ["Answer: the listing decides — read its cancellation line before paying, on either platform", "Per product", "Per product"],
  ["Types", "Free cancellation (within the period), conditional, or no cancellation", "Non-refundable unless the product's terms provide otherwise"],
  ["Where the refund goes", "The original payment method", "Back the way you paid"],
  ["How long", "Initiated within 24 hours of approval; cards and Apple/Google Pay 7–14 business days", "Not stated in the Terms; set out per product"],
  ["Price guarantee", "Report a lower price for the same activity in the same currency within 48 hours of booking; difference refunded in KlookCash (transfers and multi-day tours excluded)", "None published; the Terms reserve the right to change prices"],
];

/** App and support — first row is the answer. */
const appRows: ReactNode[][] = [
  ["Answer: both run on an iOS and Android app; Klook states offline vouchers", "Klook app", "KKday app"],
  ["Vouchers", "Tickets and e-vouchers can be downloaded for offline access", "Vouchers in the app; offline use not stated"],
  ["App offer", "Mobile-only prices on some listings", "A discount code for the first app purchase"],
  ["Reward points expire", "365 days after they are earned", "12 months"],
  ["Support", "Chat from your booking or the help centre", "In-app customer service and a call option from My Orders"],
];

const faqItems = [
  {
    q: "Klook vs KKday: which is cheaper for Japan?",
    a: `Neither is cheaper across the board: both resell the same Japan tickets, passes and transfers at prices set per listing and per date, so the only fair test is the same product, on the same date, in the same currency. Klook publishes a best price guarantee (report a lower price within 48 hours of booking, difference back in KlookCash) and returns 0.10%–4% in KlookCash; KKday returns 1 point per US$1 spent, worth 0.5%. Last checked: ${LAST_CHECKED}.`,
  },
  {
    q: "Do Klook and KKday charge booking fees?",
    a: `Not as a rule. Klook's FAQ says it charges no additional handling fee for booking an activity, though some products carry a booking fee that is refunded if you cancel; KKday's Terms set no general booking fee, though a listing can carry supplier fees. On both, the cost to watch is your bank's foreign transaction fee when you pay in a currency other than your card's. Last checked: ${LAST_CHECKED}.`,
  },
  {
    q: "Can I cancel a Klook or KKday booking for Japan?",
    a: `Only if the listing allows it. Klook sorts activities into free cancellation, conditional and no cancellation, refunds to the original payment method, and starts the refund within 24 hours of approval (7–14 business days to a card). KKday's Terms make payments non-refundable unless the product's terms say otherwise, and refunds go back the way you paid, possibly less exchange-rate differences. Last checked: ${LAST_CHECKED}.`,
  },
  {
    q: "Klook or KKday for a Japan eSIM?",
    a: `Both sell Japan eSIMs from third-party networks, so the plan matters more than the platform: check the carrier, the daily data before speed limits, and whether tethering is allowed. Klook's own Japan eSIM listing names ${klookEsim.specNetwork} and allows tethering (listing data of ${klookEsim.specsCheckedAt}). Platform terms last checked: ${LAST_CHECKED}.`,
  },
  {
    q: "Are Tokyo Disney tickets from Klook or KKday valid?",
    a: `Yes, as an online travel agency purchase: Tokyo Disney Resort's FAQ lists online travel agencies outside Japan as a place to buy park tickets, valid until the same date one month after the admission date — shorter than the one year of a ticket bought on the official site, and changed through the seller rather than the resort. Last checked: ${LAST_CHECKED}.`,
  },
];

const TITLE = "Klook vs KKday Japan 2026: Which Is Cheaper? Fees & Points";
const DESCRIPTION =
  "Klook vs KKday (or KKday vs Klook) for Japan: same JR Pass, Disney, USJ and eSIM listings, no booking fee on either; Klook pays 0.10–4% back, KKday 0.5%.";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? (r === 0 ? { fontWeight: 700 } : undefined) : { fontSize: "0.88rem", fontWeight: r === 0 ? 700 : undefined }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="nofollow noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600 }}>
      {children}
    </a>
  );
}

export default function KlookVsKkdayJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`https://www.japan-travel-kit.com${ROUTE}`} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={`https://www.japan-travel-kit.com${ROUTE}`} />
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
                { "@type": "ListItem", position: 4, name: "Klook vs KKday Japan 2026", item: `https://www.japan-travel-kit.com${ROUTE}` },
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
          <span className={styles.breadCurrent}>Klook vs KKday Japan 2026</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Klook vs KKday Japan 2026: <br />Which Is Cheaper? Fees &amp; Points
          </h1>
          <p className={styles.heroSubtitle}>
            The two booking platforms side by side for a Japan trip — fees, payment currency, cancellations, rewards and
            the Japan tickets each one sells — from their own help pages and terms.
          </p>
          <div className={styles.heroBadges}>
            {["From each platform's own terms", "Japan products compared", "No prices quoted"].map((t) => (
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
            <strong>Affiliate disclosure:</strong> This site is a Klook affiliate and earns a commission on Klook bookings
            through its links, at no extra cost to you. It has no partnership with KKday, and the only KKday link on this
            page goes to its home page.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>Klook vs KKday for Japan</strong> — or KKday vs Klook, as many search it — has no across-the-board
            winner on price: both sell the same Japan products (the JR Pass and Shinkansen, Tokyo Disney and USJ tickets,
            SHIBUYA SKY, teamLab, airport trains, eSIMs and hotels), neither publishes how many Japan listings it has, and{" "}
            <strong>neither adds a platform-wide booking fee (¥0 on both)</strong>, so the same ticket on the same date
            in the same currency is the only fair test. The money difference is in what comes back: <strong>Klook returns
            0.10%–4% in KlookCash</strong> (0.10%–0.80% for new members) and refunds the difference if you report a lower
            price within 48 hours of booking, while <strong>KKday returns 0.5%</strong> in points (1 point per US$1, 50
            points = US$0.25) and publishes no price guarantee.
          </p>
          <p className={styles.bodyText}>
            <strong>Use Klook</strong> when you want to pay in your own currency (39 to choose from) and keep vouchers
            offline; <strong>check KKday</strong> when its listing for the same product is cheaper or cancels more freely.
            Terms checked on both platforms&apos; own pages on {LAST_CHECKED}.
          </p>
          <p className={styles.bodyText}>
            For the official price behind each ticket — the figure both platforms resell — see our{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              Japan attraction ticket prices
            </Link>{" "}
            table; for the eSIM itself, the{" "}
            <Link href="/guides/esim/best-esim-japan" style={linkStyle}>
              best eSIM for Japan
            </Link>{" "}
            comparison; and for the whole budget, the{" "}
            <Link href="/guides/money/tokyo-trip-cost" style={linkStyle}>
              Tokyo trip cost
            </Link>{" "}
            breakdown.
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
                <p className={styles.verdictStatLabel}>Booking fee</p>
                <p className={styles.verdictStatValue}>No general fee on either</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cancellation</p>
                <p className={styles.verdictStatValue}>Set per listing on both</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Rewards</p>
                <p className={styles.verdictStatValue}>KlookCash 0.10–4% · KKday 0.5%</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Price guarantee</p>
                <p className={styles.verdictStatValue}>Klook: 48 h · KKday: none</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> open the same product on both, compare in the same currency, and book where the
              price and the cancellation line are better. Klook is the default here for its currency choice, offline
              vouchers and price guarantee.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={jrPassWholeJapanCurrent.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                JR Pass on Klook →
              </KlookLink>
              <KlookLink href={fujiDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                Mt. Fuji day tour on Klook →
              </KlookLink>
              <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                Klook Japan eSIM →
              </KlookLink>
              <a href={KKDAY_HOME} target="_blank" rel="nofollow noopener noreferrer" className={styles.pickCta}>
                KKday home page
              </a>
            </div>
            <KlookSameDayCards
              heading="Book the Trip Basics on Klook: Hotel, Airport Train, eSIM"
              cards={klookVsKkdaySameDayCards}
              footnote={
                <>
                  Every Tokyo airport route is compared in the{" "}
                  <Link href="/guides/transport/tokyo-airport-transfer">Tokyo airport transfer guide</Link>.
                </>
              }
            />
          </div>
        </div>

        <EsimCtaTop />

        {/* Q1 — which to use */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Which to use</span>
          <h2 className={styles.sectionTitle}>KKday vs Klook: Which Is Better for Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Neither is better for every product: both list the same Japan tickets, passes and transfers, and each price
            is set per listing and per date. Klook publishes more of the safety net — a best price guarantee, offline
            vouchers and a wider choice of payment currency — so it is the one to start with; KKday is the second check.
          </p>
          <Table head={["Japan booking", "Klook", "KKday"]} rows={useRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Product rows: each platform&apos;s own listings in its
            search index. Rewards: <Source href={KLOOK_CASH}>Klook — KlookCash earn rates</Source> and{" "}
            KKday — KKday Points ({KKDAY_POINTS}). No prices are quoted, because both platforms
            change them by date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrPassWholeJapanCurrent.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the JR Pass on Klook →
            </KlookLink>
            <KlookLink href={fujiDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the Mt. Fuji day tour on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Q2 — fees and currency */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Fees &amp; currency</span>
          <h2 className={styles.sectionTitle}>Do Klook and KKday Charge Fees, and Which Currency Do You Pay In?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Neither charges a general booking fee: Klook&apos;s FAQ says no additional handling fee for booking an activity,
            and KKday&apos;s Terms set none. The cost to watch is your card&apos;s foreign transaction fee — Klook lets you pick
            from 39 currencies, so paying in your card&apos;s own currency avoids it.
          </p>
          <Table head={["", "Klook", "KKday"]} rows={feeRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sources: <Source href={KLOOK_FEES}>Klook — booking fees</Source>,{" "}
            <Source href={KLOOK_CURRENCY}>Klook — currencies</Source>, <Source href={KLOOK_PAYMENT}>Klook — payment
            methods</Source> and KKday Terms and Conditions ({KKDAY_TERMS}) (v6.1, sections 2.2, 7.1
            and 7.7).
          </p>
        </section>

        {/* Q3 — cancellation */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Refunds</span>
          <h2 className={styles.sectionTitle}>What Happens If You Cancel a Klook or KKday Booking?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            It depends on the listing, on both platforms. Klook labels each activity free cancellation, conditional or no
            cancellation and refunds to the original payment method; KKday&apos;s Terms make a payment non-refundable unless
            the product&apos;s own terms say otherwise. Many Japan tickets — Tokyo Disney among them — cannot be refunded at
            the source either, so read the line before you pay.
          </p>
          <Table head={["", "Klook", "KKday"]} rows={cancelRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sources: <Source href={KLOOK_CANCEL}>Klook — cancellation
            types</Source>, <Source href={KLOOK_REFUND}>Klook — refund times</Source>,{" "}
            <Source href={KLOOK_PRICE}>Klook — best price guarantee</Source> and{" "}
            KKday Terms and Conditions ({KKDAY_TERMS}) (sections 7.2, 7.4 and 7.7).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={tokyoDisneyOneDayPassport.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo Disney tickets on Klook →
            </KlookLink>
            <KlookLink href={shibuyaSkyTicketUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              SHIBUYA SKY on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Q4 — app, rewards, support */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>App &amp; support</span>
          <h2 className={styles.sectionTitle}>How Do the Klook and KKday Apps, Rewards and Support Compare?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Both run the trip from an iOS and Android app with vouchers and in-app support; Klook&apos;s listing states the
            vouchers can be downloaded for offline use. KlookCash pays back 0.10%–4% of what you pay and lasts 365 days;
            KKday Points pay back 0.5% and last 12 months.
          </p>
          <Table head={["", "Klook", "KKday"]} rows={appRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>Last checked: {LAST_CHECKED}</strong> · Sources: each company&apos;s App Store listing,{" "}
            <Source href={KLOOK_CASH}>Klook — KlookCash</Source> and KKday — KKday Points ({KKDAY_POINTS}).
          </p>
        </section>

        <BookingEsimCard lead="Both platforms put vouchers and QR codes in an app — data from the arrivals hall is what makes either usable." />

        {/* Q5 — eSIM */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>eSIM</span>
          <h2 className={styles.sectionTitle}>Klook or KKday for a Japan eSIM?</h2>
          <p className={styles.bodyText}>
            Whichever sells the plan you want: both list Japan eSIMs that run on Japanese networks through third-party
            providers, so the carrier, the daily data before speed limits and tethering decide it, not the platform.
            Klook&apos;s own Japan eSIM listing names {klookEsim.specNetwork} (listing data of {klookEsim.specsCheckedAt}).
            Against eSIM-only providers, the plans are compared line by line in{" "}
            <Link href="/guides/esim/best-esim-japan" style={linkStyle}>best eSIM for Japan</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              See Klook Japan eSIM plans →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            A ticket from either platform counts as an online travel agency purchase. For Tokyo Disney, the resort&apos;s{" "}
            <Source href={TDR_VALIDITY}>validity FAQ</Source> makes it valid until one month after the admission date —
            the date rules are in our{" "}
            <Link href="/guides/attractions/tokyo-disneysea-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              Tokyo DisneySea tickets
            </Link>{" "}
            guide.
          </p>
        </section>

        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Klook vs KKday FAQ</h2>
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
              ["/guides/attractions/japan-attraction-ticket-prices", "Japan Attraction Ticket Prices 2026"],
              ["/guides/esim/best-esim-japan", "Best eSIM for Japan 2026"],
              ["/guides/money/tokyo-trip-cost", "Tokyo Trip Cost"],
              ["/guides/attractions/tokyo-disneysea-tickets", "Tokyo DisneySea Tickets 2026"],
              ["/guides/attractions/shibuya-sky-tickets", "SHIBUYA SKY Tickets 2026"],
              ["/guides/transport/tokyo-airport-transfer", "Tokyo Airport Transfer"],
            ].map(([href, title]) => (
              <Link key={href} href={href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Start with data and the airport leg</h2>
            <p className={styles.ctaBannerDesc}>
              Whichever platform you use for tickets, an eSIM and the ride from the airport are the first two bookings of a
              Japan trip.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Klook Japan eSIM →
              </KlookLink>
              <KlookLink href={klookVsKkdaySameDayCards[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Skyliner ticket →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
