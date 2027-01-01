import Head from "next/head";
import NextStepCards from "../../../components/NextStepCards";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookLink from "../../../components/KlookLink";
import { contactlessTripPrep } from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import BookingEsimCard from "../../../components/BookingEsimCard";
import { wiseLink, WISE_CARD_URL, WISE_REL, WISE_VERIFIED } from "../../../lib/wise-links";
import { hreflangLinks } from "../../../components/Hreflang";

// Klook's Suica listing — the purchase that was already on this page, URL unchanged.
const SUICA_URL =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F";

/**
 * Every station count, cap and date on this page was read off the operator's own
 * site on this date. None of it is ours, and none of it is an estimate — which
 * matters here more than on most pages, because the answer changed in March 2026
 * and most of what is written about Japanese ticket gates is now out of date.
 */
const CHECKED = "23 October 2026";

/**
 * The second pass (12 Nov 2026, task F): the Tokyo Metro announcement, Welcome Suica,
 * TOURIST PASMO, 7-Eleven's in-store payment page, Sumitomo Mitsui Card's stera
 * transit operator list and JNTO's FAQ were re-read on this date. Shown as ISO in the
 * "Last checked" line under each table.
 */
const CHECKED_NOV = "12 November 2026";
const LAST_CHECKED_ISO = "2026-11-12";

/** Official sources for the payment table, all read on CHECKED_NOV. */
const SOURCES = {
  sevenEleven: "https://www.sej.co.jp/in/en/payment/",
  tokyoMetro: "https://www.tokyometro.jp/lang_en/news/223896.html",
  stera: "https://www.smbc-card.com/kamei/stera/transit/index.jsp",
  welcomeSuica: "https://www.jreast.co.jp/multi/en/welcomesuica/purchase.html",
  touristPasmo: "https://www.pasmo.co.jp/en/tourist-pasmo/",
  pasmoNotices: "https://www.pasmo.co.jp/visitors/en/",
  jntoFaq: "https://www.japan.travel/en/plan/faq/",
  jntoBudget: "https://www.japan.travel/en/plan/tips-for-budget-travels/",
  /** Tokyo Metro FAQ: a credit card at its ticket machines buys only railway passes. Read 19 Nov 2026. */
  tokyoMetroCardFaq: "https://ssl.tokyometro.jp/support/faq_answer?lang=en&faqno=OpenFAQ-001730",
  tokyoMetroTapToRide: "https://www.tokyometro.jp/lang_en/ticket/index.html",
} as const;

/**
 * 28 Nov 2026 (CTR pass): Tokyo Metro's 11-operator announcement (729 stations, 25 March 2026),
 * Visa Japan's tap-to-ride operator list (as of May 2026) and the stera transit count
 * (237 schemes, 46 prefectures, end of October 2026) were re-read on this date by node fetch.
 */
const TAP_CHECKED_ISO = "2026-11-28";
const VISA_TRANSIT_URL = "https://www.visa.co.jp/pay-with-visa/featured-technologies/contactless/merchants-transit.html";
/**
 * 7 Dec 2026 (task jtk-20261207-C01, third CTR pass): title = H1 = og:title = headline = the question
 * "Can You Use Contactless Cards in Japan?", answered Yes/No place by place in the first table. The
 * query with impressions is "can i purchase a subway ticket with a credit card in japan", so the
 * subway ticket-machine and gate rows sit in that table and in the FAQ word for word.
 */
const PAGE_TITLE = "Can You Use Contactless Cards in Japan? Subway, JR & Shops";
const PAGE_DESCRIPTION =
  "Can you use contactless cards in Japan? Yes: Visa, Mastercard, JCB and Amex tap at konbini and 729 Tokyo subway and rail gates, but not JR East gates.";

/**
 * Re-read 7 Dec 2026 by node fetch: Tokyo Metro's Tap to Ride page (all Tokyo Metro lines, not when
 * boarding at Nakano, adult fare only, ¥70 off a Tokyo Metro–Toei connection), its 11-operator
 * announcement (54 lines, 729 stations, 25 March 2026), 7-Eleven's in-store payment page (UnionPay
 * takes no contactless) and JNTO's credit-card page. Tokyo Metro's ticket-machine FAQ answers a
 * plain fetch with a certificate error, so it was read through the search index the same day.
 */
const SITUATION_CHECKED_ISO = "2026-12-07";
const TAP_TO_RIDE_URL = "https://www.tokyometro.jp/en/ticket/tap-to-ride/index.html";
const JNTO_CARDS_URL = "https://www.japan.travel/en/plan/credit-cards/";

/** "Can you use contactless cards in Japan?" — Yes/No by situation. The first row is the answer. */
const situationRows: { where: string; yes: string; detail: string; conclusion?: boolean }[] = [
  {
    where: "Answer",
    yes: "Yes, in shops and on most Tokyo subway gates",
    detail: "No at JR East gates, at subway ticket machines for a single ticket, and at most temples, stalls and local buses",
    conclusion: true,
  },
  { where: "Convenience stores (7-Eleven, Lawson, FamilyMart)", yes: "Yes", detail: "7-Eleven lists Visa, Mastercard, JCB, American Express, Diners Club and Discover, plus Apple Pay and Google Pay for contactless; UnionPay takes no contactless" },
  { where: "Tokyo Metro and Toei Subway ticket gates", yes: "Yes", detail: "Tap to Ride on every Tokyo Metro line (not when boarding at Nakano), adult fare only, one card per person; 11 Kanto operators, 729 stations since 25 March 2026" },
  { where: "Buying a subway ticket at a Tokyo Metro machine", yes: "No", detail: "A credit card buys only a railway pass there — not a regular ticket and not an IC card top-up. Tap the card at the gate instead" },
  { where: "JR East gates (Yamanote Line, Chuo Line, Narita Express)", yes: "No", detail: "JR East is not one of the 11 operators; use Suica, PASMO or a paper ticket" },
  { where: "Shinkansen and Narita Express tickets", yes: "Card, not a tap", detail: "JNTO: you can use cards to pay these fares — at a machine, counter or online, not at the gate" },
  { where: "Osaka Metro, Nankai, Fukuoka City Subway gates", yes: "Yes", detail: "Osaka Metro at all stations, Nankai at 97 of 105, Fukuoka at all 36 (operator figures, 23 Oct 2026)" },
  { where: "Department stores, chain restaurants, hotels", yes: "Usually", detail: "JNTO: international cards are generally accepted throughout the country" },
  { where: "Local buses", yes: "Mostly no", detail: "IC card or exact cash; tap only on the routes in the stera transit list" },
  { where: "Temples, shrines, street stalls, small restaurants", yes: "No — plan on yen", detail: "JNTO: smaller shops may accept only cash; most temple fees are a couple of hundred yen" },
];


/** Which way of paying for a subway ride takes a credit card. First row is the answer. */
const subwayCardRows = [
  { way: "Answer", card: "Tap the card itself at the gate", note: "On Tokyo Metro, Toei and 9 other Kanto operators (729 stations), Osaka Metro, most Nankai stations and Fukuoka City Subway — no ticket needed" },
  { way: "Paper single ticket from a Tokyo Metro machine", card: "No — coins or notes", note: "Tokyo Metro's FAQ: a credit card can be used only to buy a railway pass, not regular or discount tickets" },
  { way: "Topping up Suica / PASMO at a machine", card: "No — cash", note: "Tokyo Metro's FAQ excludes IC card top-ups; JR East says the same for Welcome Suica" },
  { way: "Railway pass at a pink multi-functional machine", card: "Yes", note: "The one case Tokyo Metro's FAQ allows a credit card at its machines" },
  { way: "Tokyo Subway Ticket (24/48/72 h)", card: "Yes, if bought online in advance", note: "Paid at booking, before you reach the station" },
];

/**
 * Payment method × place. The first row is the conclusion, so a reader (or a
 * summary) that stops after one line still leaves with the right answer. Every
 * other cell is either an official statement from SOURCES or says "check".
 */
const placeColumns = ["Convenience stores", "Chains & department stores", "Trains", "Buses", "Temples & shrines", "Street stalls & small restaurants"];

const paymentPlaces: { method: string; cells: string[]; conclusion?: boolean }[] = [
  {
    method: "Bottom line",
    conclusion: true,
    cells: [
      "Tap a card or IC card",
      "Tap a card",
      "IC card works on every operator; a card works on 11 Kanto operators, not JR East",
      "IC card; card only on some routes",
      "Carry yen",
      "Carry yen",
    ],
  },
  {
    method: "Contactless card (Visa, Mastercard, JCB, Amex) or Apple Pay / Google Pay with that card",
    cells: [
      "Yes — 7-Eleven lists Visa, Mastercard, JCB, Amex, Diners Club, Discover, Apple Pay and Google Pay",
      "Usually",
      "Tokyo Metro, Toei and 9 other Kanto operators (729 stations), Osaka Metro, Nankai, Fukuoka City Subway — not JR East",
      "Some routes — check the operator in the stera transit list",
      "Not a given — check at the gate",
      "Often not — JNTO: smaller shops may take only yen in cash",
    ],
  },
  {
    method: "IC card: Suica, PASMO, Welcome Suica, TOURIST PASMO (card or in Apple / Google Wallet)",
    cells: [
      "Yes — 7-Eleven lists Suica, PASMO and 7 other IC brands",
      "Where the IC mark is shown",
      "Yes, including JR East, across the nationwide IC network",
      "Yes, on IC-area buses",
      "Not a given — check at the gate",
      "Sometimes",
    ],
  },
  {
    method: "Cash (yen)",
    cells: ["Yes (not at fully self-service tills — 7-Eleven)", "Yes", "Yes, at ticket machines", "Yes", "Yes — fees are generally a couple of hundred yen (JNTO)", "Yes"],
  },
  {
    method: "QR / scan-to-pay (Alipay+, WeChat Pay, PayPay)",
    cells: ["Yes at 7-Eleven", "Varies by chain", "No", "No", "Not a given", "Varies"],
  },
];

/**
 * The table this page exists for: operator by operator, can you tap a credit card at
 * the gate. Every `detail` line is the operator's own published figure, read on
 * `CHECKED`. Nothing here is inferred except the JR East row, which is inferred from
 * an official list that does not contain it.
 */
const tapNetworks = [
  {
    network: "Tokyo Metro & Toei Subway",
    tap: "Yes",
    detail:
      "Both are among the eleven Kanto railway operators that began mutual use of the Tap to Ride service on Wednesday 25 March 2026, covering 54 lines at 729 stations. Tokyo Metro had separately announced the service for all of its own lines from spring 2026.",
  },
  {
    network: "Tokyu, Keio, Keikyu, Odakyu, Odakyu Hakone, Seibu, Tobu, Sotetsu, Yokohama Minatomirai",
    tap: "Yes",
    detail:
      "The rest of the same eleven. Tokyo Metro's announcement states that the lines and stations covered vary with the operator and that stations not covered at launch will be added later — so a tap is not yet guaranteed at every gate on every one of them.",
  },
  {
    network: "JR East — Yamanote, Chuo, Keihin-Tohoku, Narita Express",
    tap: "No",
    detail:
      "JR East is not one of the eleven operators named in that announcement. On JR East you still need an IC card, a paper ticket or a pass, which is why the rest of this page still spends time on Suica.",
  },
  {
    network: "Osaka Metro",
    tap: "Yes",
    detail:
      "Osaka Metro states it started the service at all of its stations on 29 October 2024, and added Mastercard to the accepted brands from the first train on 4 March 2025.",
  },
  {
    network: "Nankai — Namba to Kansai Airport, Koyasan, Wakayama",
    tap: "Nearly all stations",
    detail:
      "Nankai states tap-to-ride is usable at 97 of the 105 stations on its network, for Visa, Mastercard, JCB, American Express, Diners Club, Discover and UnionPay.",
  },
  {
    network: "Fukuoka City Subway",
    tap: "Yes, and capped",
    detail:
      "All three lines and all 36 stations. Fukuoka City Subway publishes a daily maximum of ¥640 (¥320 on child and disability fares) from 1 April 2024 and a monthly maximum of ¥12,570 from 1 October 2024 — so the tap behaves like a day pass without being one.",
  },
  {
    network: "JR Kyushu, Fukuoka area",
    tap: "Partly",
    detail:
      "JR Kyushu lists a Fukuoka Area total of 92 stations for its contactless service, rolled out from 1 April 2026, with the shinkansen and some main lines excluded.",
  },
  {
    network: "Local buses, trams and most regional lines",
    tap: "Usually not",
    detail:
      "Outside the city schemes above, buses and rural lines still expect an IC card or cash. This is the gap an IC card is still worth carrying for.",
  },
];

/**
 * What a tap cannot buy. The point of the column order is that the first column is
 * not "can you pay by card" — card payment is mostly solved — but whether the thing
 * is available at a gate or a door at all.
 */
const prepayRows = [
  {
    item: "Airport access: Keisei Skyliner, Narita Express, limousine bus, JR Haruka",
    tap: "Not for a reserved seat on an airport limited express — that is a ticket, not a gate fare",
    how: "Buy the ticket or seat online before you fly and collect or scan it on arrival. A tap at a gate settles a fare; it cannot reserve you a seat with luggage space.",
  },
  {
    item: "Subway passes: Tokyo Subway Ticket, Osaka Amazing Pass",
    tap: "You can tap instead — but you are then charged per journey",
    how: "Buy the 24 / 48 / 72-hour ticket or the 1 / 2-day pass in advance. Worth it above roughly four rides a day, and the Osaka pass also bundles admissions a tap cannot give you.",
  },
  {
    item: "Day tours out of the city (Fuji, Hakone, Nara, Nikko)",
    tap: "No",
    how: "A fixed-departure coach seat, sold online and often full in peak season. There is no counter to tap at.",
  },
  {
    item: "Popular attraction tickets (Skytree, teamLab, Shibuya Sky)",
    tap: "At the door, if a slot is left",
    how: "Most sell timed entry. The card terminal working is not the constraint — the time slot is, so book the slot ahead.",
  },
  {
    item: "Mobile data (eSIM)",
    tap: "No",
    how: "Install it before you fly. Airport SIM counters take cards but cost you a queue on the one day you least want one.",
  },
  {
    item: "Hotel room",
    tap: "Yes, on arrival",
    how: "Prepay at booking in your own currency instead. Tapping at a front desk works, but at whatever rate your card issuer applies that day.",
  },
];

const suicaSteps = [
  {
    title: "Get an IC card, or load one onto your phone",
    desc: "Add Suica or Pasmo to Apple Wallet or Google Pay before you fly, buy a Welcome Suica or TOURIST PASMO at the airport, or order a Suica via Klook and collect it on arrival.",
  },
  {
    title: "Load credit at a ticket machine",
    desc: "Top up with yen at a station ticket machine or a Seven Bank ATM. JR East states a Welcome Suica cannot be topped up with a credit card, and PASMO's TOURIST PASMO page lists cash top-ups at station machines.",
  },
  {
    title: "Tap to ride trains and buses",
    desc: "Touch your card to the IC reader on entry and on exit. The correct fare is deducted automatically — no need to select a destination.",
  },
  {
    title: "Pay at convenience stores and vending machines",
    desc: "At checkout, tell the cashier 'Suica' or hold your card near the reader. Works at 7-Eleven, Lawson, FamilyMart, and most vending machines across Japan.",
  },
];

const faqItems = [
  {
    q: "Can you use contactless cards in Japan?",
    a: `Yes. Convenience stores and large chains take contactless Visa, Mastercard, JCB and American Express — 7-Eleven's own payment page lists those four plus Diners Club and Discover, and Apple Pay and Google Pay for contactless. On trains, the same card opens the ticket gates at 729 stations of Tokyo Metro, Toei and nine other Kanto operators (since 25 March 2026), and Visa Japan's tap-to-ride list also names Osaka Metro, Nankai, JR Kyushu and Fukuoka City Subway — but not JR East. JNTO notes that smaller shops may accept only yen in cash. Shops checked ${CHECKED_NOV}; railway lists checked ${TAP_CHECKED_ISO}.`,
  },
  {
    q: "Which contactless card works best in Japan?",
    a: `Any card with the contactless mark and no foreign-transaction fee. The brand matters less than the fee: 7-Eleven's payment page lists Visa, Mastercard, JCB, American Express, Diners Club and Discover (checked ${CHECKED_NOV}), and Tokyo Metro's Tap to Ride takes a credit, debit or prepaid card, or a smartphone with one registered (checked ${TAP_CHECKED_ISO}). Every tap is charged in yen, so a card that adds a currency margin adds it on every ride.`,
  },
  {
    q: "Can I purchase a subway ticket with a credit card in Japan?",
    a: `Not a regular ticket from a Tokyo Metro machine: Tokyo Metro's FAQ says a credit card can be used at its ticket machines only to buy a railway pass, not regular or discount tickets or an IC card top-up. Instead, the contactless card itself is the ticket — tap it at the gate on every Tokyo Metro line (adult fare, same as a paper ticket), on Toei and 9 other Kanto railways (729 stations since 25 March 2026), on Osaka Metro and on Fukuoka City Subway. The Tokyo Subway Ticket (24/48/72 hours) can be paid by card when booked online in advance. Checked ${SITUATION_CHECKED_ISO}.`,
  },
  {
    q: "Can you tap a Visa card on Japanese trains?",
    a: `On the subway and most private railways, yes; on JR East, no. Tokyo Metro states that eleven Kanto operators — Tokyo Metro, Toei, Tokyu, Keio, Keikyu, Odakyu, Odakyu Hakone, Seibu, Tobu, Sotetsu and Yokohama Minatomirai — began mutual use of the Tap to Ride service on 25 March 2026 on 54 lines at 729 stations, with lines and stations varying by operator. JR East, which runs the Yamanote Line and the Narita Express, is not among them. Tobu publishes the conditions (read ${CHECKED}): both stations must support the service, adult fares only, one card per passenger. Tokyo Metro announcement checked ${CHECKED_NOV}. Outside Tokyo, Osaka Metro states it has taken contactless cards at all stations since 29 October 2024, Nankai at 97 of its 105 stations, Fukuoka City Subway at all 36 stations with a daily maximum of ¥640, and JR Kyushu at 92 stations in its Fukuoka area (operator figures read ${CHECKED}).`,
  },
  {
    q: "Do I still need a Suica card?",
    a: `For JR East trains and most buses, yes — an IC card is the only tap accepted on every operator. Visitors can buy a Welcome Suica (¥1,000–¥10,000, valid 28 days including the day of purchase, no refunds, and JR East states it cannot be topped up by credit card) or a TOURIST PASMO (¥1,000–¥10,000 at Haneda, ¥2,000 at Narita, valid 28 days, no deposit, no refunds), or add Suica or PASMO to Apple Wallet. PASMO PASSPORT is no longer sold: PASMO lists its rules as abolished on 4 October 2024. Checked ${CHECKED_NOV}.`,
  },
  // 19 Nov 2026 (C01): "Does a contactless card work on trains outside Tokyo?" was folded
  // into the Visa question above, to keep the FAQ at five. 28 Nov 2026: "Which payments do
  // temples and small restaurants accept?" left the FAQ (its H2 section still answers it) to
  // make room for "Which contactless card works best in Japan?".
];

const canonicalUrl = "https://www.japan-travel-kit.com/guides/money/contactless-payment-japan";

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/money/contactless-payment-japan") } });

export default function ContactlessPaymentJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        {hreflangLinks("/guides/money/contactless-payment-japan")}
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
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
              route: "/guides/money/contactless-payment-japan",
              headline: PAGE_TITLE,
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
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com/" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Money", item: "https://www.japan-travel-kit.com/guides/money" },
                { "@type": "ListItem", position: 4, name: "Can You Use Contactless Cards in Japan?", item: canonicalUrl },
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
          <Link href="/guides/money" className={styles.breadLink}>Money</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Can You Use Contactless Cards in Japan?</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>{PAGE_TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Visa, Mastercard, JCB, Amex and Suica — which tap works at the konbini, which ticket gates
            open to a credit card, and where you still need yen.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Operator by operator", "For Foreign Visitors"].map((t) => (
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
            We may earn a small commission if you buy through them, at no extra cost to you.
            This doesn&apos;t affect our editorial recommendations.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <EsimCtaTop />

        {/* Answer first */}
        <section className={styles.bodySection} style={{ marginBottom: "2.5rem" }}>
          <p className={styles.bodyText}>
            <strong>
              Yes — you can use contactless Visa, Mastercard, JCB and American Express cards in Japan at
              convenience stores and big chains, and since 25 March 2026 the same card opens the ticket gates at
              729 stations of 11 Kanto railways, including every Tokyo Metro line and Toei Subway. You cannot
              tap one at JR East gates (Yamanote Line, Narita Express), and a Tokyo Metro ticket machine will not
              sell you a regular ticket on a credit card — the card itself is the ticket at the gate.
            </strong>{" "}
            Temples, street stalls and most local buses still want yen or an IC card.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where", "Contactless card?", "What the operator states"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {situationRows.map((row) => (
                    <tr key={row.where} style={row.conclusion ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider}>{row.where}</td>
                      <td className={styles.tdPrice}>{row.yes}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {SITUATION_CHECKED_ISO} ·{" "}
            <a href={TAP_TO_RIDE_URL} target="_blank" rel="noopener">tokyometro.jp Tap to Ride</a> ·{" "}
            <a href={SOURCES.tokyoMetro} target="_blank" rel="noopener">Tokyo Metro (11 operators, 729 stations)</a> ·{" "}
            <a href={SOURCES.tokyoMetroCardFaq} target="_blank" rel="noopener">Tokyo Metro FAQ (ticket machines)</a> ·{" "}
            <a href={SOURCES.sevenEleven} target="_blank" rel="noopener">7-Eleven in-store payment</a> ·{" "}
            <a href={JNTO_CARDS_URL} target="_blank" rel="noopener">JNTO credit cards</a>. The Osaka, Nankai and
            Fukuoka rows carry the operators&apos; figures read {CHECKED}.
          </p>
          <KlookLink
            href={SUICA_URL}
            className={styles.pickCta}
            target="_blank"
            rel="sponsored nofollow noopener"
          >
            For JR East and buses: get Suica on Klook →
          </KlookLink>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>Which Payment Works Where in Japan?</h2>
          <p className={styles.bodyText}>
            A contactless card for shops and most of Tokyo&apos;s subway, an IC card for JR East and buses, and
            some yen for temples, stalls and small restaurants. Visa Japan&apos;s tap-to-ride list (May 2026) also
            names Osaka Metro, Nankai, JR Kyushu and Fukuoka City Subway. The table below sets
            it out by payment method, and the{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              cash vs card guide
            </Link>{" "}
            covers how much yen that means.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1.25rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Payment</th>
                    {placeColumns.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paymentPlaces.map((row) => (
                    <tr key={row.method}>
                      <td className={styles.tdProvider}>{row.conclusion ? <strong>{row.method}</strong> : row.method}</td>
                      {row.cells.map((c, i) => (
                        <td key={i} style={{ fontSize: "0.85rem" }}>
                          {row.conclusion ? <strong>{c}</strong> : c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED_ISO}. Sources:{" "}
            <a href={SOURCES.sevenEleven} target="_blank" rel="noopener">7-Eleven in-store payment</a>,{" "}
            <a href={SOURCES.tokyoMetro} target="_blank" rel="noopener">Tokyo Metro (Tap to Ride, 11 operators)</a>,{" "}
            <a href={SOURCES.stera} target="_blank" rel="noopener">stera transit operator list (Sumitomo Mitsui Card)</a>,{" "}
            <a href={SOURCES.welcomeSuica} target="_blank" rel="noopener">JR East Welcome Suica</a>,{" "}
            <a href={SOURCES.touristPasmo} target="_blank" rel="noopener">TOURIST PASMO</a>,{" "}
            <a href={SOURCES.jntoFaq} target="_blank" rel="noopener">JNTO FAQ</a>,{" "}
            <a href={SOURCES.jntoBudget} target="_blank" rel="noopener">JNTO budget tips</a>. Station counts for
            Osaka, Nankai and Fukuoka were read on {CHECKED}. The Tokyo Metro announcement and{" "}
            <a href={VISA_TRANSIT_URL} target="_blank" rel="noopener">Visa Japan&apos;s tap-to-ride list</a> were
            re-checked on {TAP_CHECKED_ISO}.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>Which Contactless Card Works Best in Japan?</h2>
          <p className={styles.bodyText}>
            <strong>
              Any card with the contactless mark and no foreign-transaction fee — the brand matters less than the
              fee, because Tokyo Metro&apos;s Tap to Ride takes credit, debit and prepaid cards that support tap
              payment, or a smartphone with one registered.
            </strong>{" "}
            Every tap is charged in yen, so a card that adds a currency margin adds it on every ride; the{" "}
            <Link href="/guides/money/best-travel-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              best travel card for Japan
            </Link>{" "}
            comparison lists the fees card by card.
          </p>
        </section>

        {/* A29 (27 Nov 2026): the next step right under the answer — this page sent 0 affiliate_click
            in GA4 for 20–26 Nov. Cards per path in lib/next-step.ts. */}
        <NextStepCards />

        {/* The two questions as searchers type them (19 Nov 2026, C01), each answered in its first line */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Subway tickets</span>
          <h2 className={styles.sectionTitle}>Can I Purchase a Subway Ticket With a Credit Card in Japan?</h2>
          <p className={styles.bodyText}>
            <strong>
              Not a regular ticket from a Tokyo Metro machine — but you rarely need one, because on 729 stations
              of 11 Kanto railways the contactless credit card itself is the ticket, charged the same adult fare
              as a paper ticket.
            </strong>{" "}
            Tokyo Metro&apos;s FAQ states that a credit card can be used at its ticket machines only to buy a
            railway pass, not regular or discount tickets and not an IC card top-up; tapping the card at the
            gate (Tap to Ride) is how you pay the fare with it. Tokyo Metro adds that child fares are not
            covered, that one card pays for one person, that ¥70 comes off when you connect between a Tokyo
            Metro and a Toei line, and that the service cannot be used when boarding at Nakano.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["How you pay for the ride", "Credit card accepted?", "What the operator states"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {subwayCardRows.map((row, i) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.way}</strong> : row.way}</td>
                      <td className={styles.tdPrice}>{i === 0 ? <strong>{row.card}</strong> : row.card}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SITUATION_CHECKED_ISO}. Sources:{" "}
            <a href={TAP_TO_RIDE_URL} target="_blank" rel="noopener">Tokyo Metro Tap to Ride (fares and conditions)</a>,{" "}
            <a href={SOURCES.tokyoMetroCardFaq} target="_blank" rel="noopener">Tokyo Metro FAQ (credit cards at ticket machines)</a>,{" "}
            <a href={SOURCES.tokyoMetroTapToRide} target="_blank" rel="noopener">Tokyo Metro tickets and Tap to Ride</a>,{" "}
            <a href={SOURCES.tokyoMetro} target="_blank" rel="noopener">Tokyo Metro (11 operators, 729 stations)</a>.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>Can You Tap a Visa Card on Japanese Trains?</h2>
          <p className={styles.bodyText}>
            <strong>
              Yes on Tokyo Metro, Toei and 9 other Kanto railways (729 stations), Osaka Metro (all stations),
              Nankai (97 of 105 stations) and Fukuoka City Subway (all 36 stations); no on JR East, which runs
              the Yamanote Line and the Narita Express.
            </strong>{" "}
            Only adult fares can be paid this way and one card covers one passenger, so a child still needs an
            IC card. For every other railway, bus and ferry that takes a Visa tap, Sumitomo Mitsui Card&apos;s
            stera transit list counts 237 schemes in 46 prefectures (end of October 2026). The operator-by-operator
            table further down has the detail; for the subway rides themselves, compare a tap per ride with the{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Tokyo Subway Ticket
            </Link>
            , and for the JR side see{" "}
            <Link href="/guides/transport/tokyo-transportation" style={{ color: "var(--accent)", fontWeight: 600 }}>
              getting around Tokyo
            </Link>
            .
          </p>
        </section>

        {/* Pre-arrival bookings — moved up under the first table (12 Nov 2026) */}
        <div id="before-you-land" />
        <KlookTripPrep
          heading="What Can I Pay For Before I Land?"
          intro="Contactless settles a fare or a shop bill on the day. It cannot hold a reserved seat, a timed entry slot or a coach seat on a day tour — and those are the things that sell out. Pay for these in your own currency before you fly: airport transfers for Narita, Haneda and Kansai, the Tokyo Subway Ticket, popular timed tickets and a day tour."
          items={contactlessTripPrep}
        />
        <BookingEsimCard lead="Tapping a phone to pay needs the phone online for maps, tickets and fare history. Get data before you land." />
        <p className={styles.bodyText} style={{ fontSize: "0.88rem" }}>
          Which to book first: the airport transfer, because it is the first ride of the trip; then any timed
          ticket on a date you cannot move, because those are the slots that go. Tokyo Subway Ticket or
          per-ride taps is a decision you can make on the{" "}
          <Link href="/guides/attractions/tokyo-subway-ticket" style={{ color: "var(--accent)", fontWeight: 600 }}>
            Tokyo Subway Ticket
          </Link>{" "}
          page once you know how many rides a day you will take.
        </p>

        {/* The operator table — the part an AI summary of "can you tap in Japan" leaves out */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Network by network</span>
          <h2 className={styles.sectionTitle}>Can I Tap My Credit Card on Tokyo Trains?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            On Tokyo Metro, Toei and nine other Kanto railways, yes — 54 lines at 729 stations from 25 March
            2026, on Tokyo Metro&apos;s figures; on JR East (Yamanote Line, Chuo Line, Narita Express), no. The
            split does not follow any rule you could guess from the station, so check which operator you are
            about to ride before you leave your IC card in the hotel.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Network", "Credit card at the gate?", "What the operator states"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tapNetworks.map((row) => (
                    <tr key={row.network}>
                      <td className={styles.tdProvider}>{row.network}</td>
                      <td className={styles.tdPrice}>{row.tap}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Three rules apply across the Kanto scheme, as Tobu — one of the eleven — publishes them: both your
            departure and arrival stations must support the service; only adult fares are available, so a child
            cannot travel this way; and one card cannot pay for more than one passenger. Operator pages checked{" "}
            {CHECKED}.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Last checked: {TAP_CHECKED_ISO} for the Kanto list (
            <a href={SOURCES.tokyoMetro} target="_blank" rel="noopener">Tokyo Metro announcement</a>). For every
            other railway, bus and ferry that takes a Visa tap, the official list is Sumitomo Mitsui Card&apos;s{" "}
            <a href={SOURCES.stera} target="_blank" rel="noopener">stera transit operator list</a> — 237
            announced schemes in 46 prefectures at the end of October 2026, checked {TAP_CHECKED_ISO} — and{" "}
            <a href={VISA_TRANSIT_URL} target="_blank" rel="noopener">Visa Japan&apos;s tap-to-ride list</a>.
          </p>
        </section>

        {/* IC Card section */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Method 1</span>
          <h2 className={styles.sectionTitle}>Do I Still Need a Suica Card?</h2>
          <p className={styles.bodyText}>
            Yes, if you will ride JR East or local buses — an IC card is the only tap every operator accepts.
            It does not have to be plastic: Suica or PASMO in Apple Wallet works the same way, while Apple Pay
            with an ordinary credit card is a card payment and is accepted in different places.
          </p>
          <p className={styles.bodyText}>
            Two details a quick answer leaves out. JR East&apos;s Welcome Suica (¥1,000–¥10,000, valid 28 days
            including the day of purchase) cannot be topped up with a credit card — only yen, at machines or
            Seven Bank ATMs — and it gives no refund of the balance. TOURIST PASMO (¥1,000–¥10,000 at Haneda,
            ¥2,000 at Narita, 28 days, no deposit) is also non-refundable. Both checked {CHECKED_NOV} on the{" "}
            <a href={SOURCES.welcomeSuica} target="_blank" rel="noopener">JR East</a> and{" "}
            <a href={SOURCES.touristPasmo} target="_blank" rel="noopener">PASMO</a> sites, so load only what you
            will spend.
          </p>
          <p className={styles.bodyText}>
            An IC card is a rechargeable contactless card that works as both a transit pass and a small-value
            payment card. Suica is issued by JR East; Pasmo by Tokyo Metro and private railways. Both are
            accepted interchangeably on all trains, buses, and at IC card payment terminals across Japan —
            including the JR East gates no credit card opens.
          </p>
          <p className={styles.bodyText}>
            They also work at every 7-Eleven, Lawson and FamilyMart, most vending machines, and an increasing
            number of taxis and restaurants. Adding Suica to Apple Wallet works on iPhone 7 and later; Android
            phones bought outside Japan are generally not supported, according to PASMO. For the deposit, refunds,
            top-ups card by card, see our{" "}
            <Link href="/guides/transport/ic-cards-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              IC card Japan guide: Suica vs PASMO vs ICOCA vs TOICA
            </Link>{" "}
            — transit IC cards only.
          </p>
          <KlookLink
            href={SUICA_URL}
            className={styles.pickCta}
            target="_blank"
            rel="sponsored nofollow noopener"
          >
            Get Suica on Klook →
          </KlookLink>
        </section>

        {/* Tap-to-pay section */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Method 2</span>
          <h2 className={styles.sectionTitle}>Where Does a Tap-to-Pay Credit Card Beat an IC Card?</h2>
          <p className={styles.bodyText}>
            On anything above a few thousand yen: department stores, hotels, restaurants and tax-free
            purchases, where an IC card&apos;s stored balance runs out and the top-up queue starts.
          </p>
          <p className={styles.bodyText}>
            Visa and Mastercard contactless are widely accepted at major retailers, department stores, hotels,
            and most restaurants in tourist areas. Look for the contactless symbol (four curved lines) at the
            payment terminal and tap your card or phone. Since March 2026 the same card also rides most of
            Tokyo&apos;s subway and private railway network, which removes the single biggest reason visitors
            used to need an IC card at all — everywhere except JR East.
          </p>
          <p className={styles.bodyText}>
            One brand note: American Express contactless is less widely accepted in Japanese shops than Visa or
            Mastercard, though it is on the accepted list for the rail schemes above. If your wallet has both,
            lead with Visa.
          </p>
          <p className={styles.bodyText}>
            The card you tap matters more than the terminal: every tap is a foreign-currency transaction, and
            your issuer&apos;s exchange margin repeats on each one. A multi-currency card such as{" "}
            <a href={wiseLink("contactless-payment-japan", WISE_CARD_URL)} target="_blank" rel={WISE_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              Wise
            </a>{" "}
            states it charges {WISE_VERIFIED.rateClaim} (read {WISE_VERIFIED.checkedAt}); the{" "}
            <Link href="/guides/money/best-travel-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              best travel card for Japan
            </Link>{" "}
            comparison sets the options side by side, and{" "}
            <Link href="/guides/money/atms-in-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              ATMs in Japan
            </Link>{" "}
            covers where the same card withdraws the yen you still need — cheaper than a counter, as the
            same-day airport and city rates in{" "}
            <Link href="/guides/money/currency-exchange-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              currency exchange in Japan
            </Link>{" "}
            show. For the Wise card on its own — its free
            ATM allowance, conversion fee and where it is accepted — see{" "}
            <Link href="/guides/money/wise-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Wise card in Japan: fees and where it works
            </Link>.
          </p>
        </section>

        {/* QR Pay section */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Method 3</span>
          <h2 className={styles.sectionTitle}>Should Tourists Bother With PayPay or QR Pay?</h2>
          <p className={styles.bodyText}>
            No. Full PayPay functionality still assumes a Japanese bank account or phone number, and a Suica
            plus a contactless card already covers nearly everything you will try to pay for.
          </p>
          <p className={styles.bodyText}>
            Japan&apos;s QR pay ecosystem — PayPay, LINE Pay, Rakuten Pay, au PAY — is enormous. Most small
            restaurants, markets, and local shops accept at least one of them. PayPay alone is accepted at over
            6 million locations.
          </p>
          <p className={styles.bodyText}>
            But the setup process is cumbersome compared to simply tapping a card, and the places that take QR
            pay and nothing else are rare. Unless you are on an extended stay, skip it.
          </p>
        </section>

        {/* Where contactless fails */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The gaps</span>
          <h2 className={styles.sectionTitle}>Which Payments Do Temples and Small Restaurants Accept?</h2>
          <p className={styles.bodyText}>
            Plan on yen. JNTO&apos;s FAQ says smaller shops and remote ryokan may accept only cash, and its
            budget page puts most temple and shrine fees, where one is charged, at a couple of hundred yen
            (both checked {CHECKED_NOV}).
          </p>
          <p className={styles.bodyText}>
            Some temples and small restaurants do take IC cards, cards or QR payment, but nothing official says
            which ones, so treat a card as a bonus there rather than the plan. Beyond those, the other places a
            contactless card will not get you through are JR East ticket gates and many local buses.
          </p>
          <p className={styles.bodyText}>
            Coin lockers are the one that catches people on arrival day with luggage. JR East states that
            lockers showing the IC option take a Welcome Suica as both payment and key, so an IC card covers
            those; a locker without that option needs cash.
          </p>
          <p className={styles.bodyText}>
            There is also a quieter gap inside the new rail schemes. Tobu publishes the conditions the whole
            Kanto scheme runs on: both ends of the journey must be at supported stations, only adult fares are
            available, and a single card cannot cover two passengers. JR Kyushu states the same adult-only rule
            and adds that if you enter with a contactless card you must exit at a station with a compatible
            gate (both checked {CHECKED}). So a family travelling together, or anyone riding out to a station
            at the edge of a network, still needs IC cards or paper tickets.
          </p>
          <p className={styles.bodyText}>
            The working combination for all of it: a contactless card for the large transactions, an IC card
            for transit and small purchases, and ¥10,000–¥20,000 in cash. How much cash exactly is answered in{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              cash vs card in Japan
            </Link>.
          </p>
        </section>

        {/* The prepay table — the part a yes/no answer can't cover */}
        <section className={styles.bodySection} id="prepay">
          <span className={styles.sectionLabel}>Buy ahead instead</span>
          <h2 className={styles.sectionTitle}>What Should You Prepay Instead of Tapping?</h2>
          <p className={styles.bodyText}>
            Anything that is a reserved seat, a timed slot or a multi-ride pass — because a tap at a gate
            settles a fare, and it cannot reserve you a seat, hold you an entry time, or stop the meter after
            four journeys.
          </p>
          <p className={styles.bodyText}>
            That is the useful half of the contactless question now that the payment half is mostly solved. The
            table below is ordered the way a trip is: airport first, then getting around, then the days
            themselves.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1.25rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Item", "Can you tap or use IC?", "How to buy it ahead"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {prepayRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.tap}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Two of those rows have guides of their own: the{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Tokyo airport limousine bus
            </Link>{" "}
            for the arrival-day run with luggage, and the{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Tokyo Subway Ticket
            </Link>{" "}
            for working out whether a pass beats tapping per journey on your own itinerary. The bookings
            themselves are in the{" "}
            <a href="#before-you-land" style={{ color: "var(--accent)", fontWeight: 600 }}>
              pay-before-you-land block near the top
            </a>.
          </p>
        </section>

        {/* How to get Suica steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Getting started</span>
          <h2 className={styles.sectionTitle}>How Do You Get and Top Up an IC Card?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            Either load Suica onto your phone before you fly, or buy a card on arrival — then top it up with
            yen at a station machine. Four steps, start to finish.
          </p>
          <div className={styles.stepsList}>
            {suicaSteps.map((step, i) => (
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
            Tapping your phone needs the phone to stay online for wallets, maps and tickets, so sort data before you land: our{" "}
            <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>best eSIM for Japan</Link> picks cover most trips, the <Link href="/guides/esim/japan-esim-unlimited" style={{ color: "var(--accent)", fontWeight: 600 }}>unlimited eSIM comparison</Link> covers heavy use, and our{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" style={{ color: "var(--accent)", fontWeight: 600 }}>airport SIM card guide</Link> covers a phone that cannot take an eSIM. Regional passes are a separate purchase: the{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={{ color: "var(--accent)", fontWeight: 600 }}>JR Kansai Area Pass</Link> is a QR ticket, not a tap-and-go fare.
          </p>
        </section>

        <EsimCtaBottom insurance />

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
            <Link href="/guides/money/atms-in-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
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
            <Link href="/guides/money/best-travel-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                  <line x1="6" y1="15" x2="10" y2="15" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>What Is the Best Travel Card for Japan in 2026? AU, UK, US</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/ic-cards-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M6 9h4M6 13h2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>IC Cards in Japan 2026: Suica, Pasmo &amp; How to Use Them</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-subway-ticket" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12h8M12 8v8" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Subway Ticket 2026: 24/48/72-Hour Prices ¥1,000–¥2,000</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-airport-limousine-bus" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="12" rx="2" />
                  <circle cx="7.5" cy="19" r="1.5" />
                  <circle cx="16.5" cy="19" r="1.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Airport Limousine Bus Tokyo: Narita &amp; Haneda Fares 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/cash-vs-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Cash vs Card in Japan (2026): Where Cards Work and Where You Need Yen</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/tax-free-shopping-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="22" height="13" rx="2" />
                  <circle cx="12" cy="12.5" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tax-Free Shopping in Japan 2026: How the New Refund Works</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M3 15h18M9 3v18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>All Japan Money &amp; Payment Guides →</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Don&apos;t forget your eSIM for Japan</h2>
            <p className={styles.ctaBannerDesc}>
              Have working data before you land — use Google Maps and translation apps from the airport without hunting for Wi-Fi.
            </p>
            <Link href="/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              Best eSIM for Japan →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
