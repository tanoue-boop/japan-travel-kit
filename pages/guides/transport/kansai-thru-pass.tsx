import Head from "next/head";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import EsimQuickLine from "../../../components/EsimQuickLine";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { kansaiRailwayPass } from "../../../lib/klook-links-p1202";
import { klookEsim } from "../../../lib/klook-links";
import { kansaiThruPassCards, kansaiThruPassTripPrep } from "../../../lib/klook-links-kansai-thru";

/**
 * ---------------------------------------------------------------------------
 * /guides/transport/kansai-thru-pass — written 5 Dec 2026 (task jtk-20261205-05)
 *
 * Search gap: "kansai thru pass price 2026" and "kansai one pass discontinued" were landing
 * on kansai-area-pass, a JR pass page. This page answers the Thru Pass question and sends
 * JR readers back there; kansai-area-pass keeps a short Thru Pass H2 that links here.
 *
 * Sourcing, all read on 5 December 2026 by node fetch (PDFs by pdfjs):
 *   - surutto.com/newsrelease/release/s240222_2.pdf — "KANSAI THRU PASS は 2023 年度の発売を
 *     もって終了" (22 Feb 2024), and the first KANSAI RAILWAY PASS: ¥5,600 / ¥7,000 adult,
 *     any 2 or 3 days, foreign visitors only, sold 1 Apr 2024 – 31 Mar 2025.
 *   - surutto.com/newsrelease/release/s250220.pdf — the 2025 edition, same prices, sold
 *     1 Apr 2025 – 31 Mar 2026, valid to 31 May 2026.
 *   - surutto.com/kansai_rwpl/en/krp.html — KANSAI RAILWAY PASS LITE: 2DAY ¥5,200 / 3DAY
 *     ¥6,500 adult, sold 1 Oct 2026 – 31 Mar 2027, consecutive days, start by 31 Mar 2027,
 *     online sales only, no screenshots; not JR, Kyoto City Subway, Keihan Otsu lines (Keishin
 *     and Ishiyama-Sakamoto), Randen or buses; express reserved seats on Kintetsu, Nankai,
 *     Keihan and Hankyu extra; a day runs 3:00 a.m. to 2:59 a.m.
 *   - surutto.com top page — news list: no release for a 2026 KANSAI RAILWAY PASS; the LITE
 *     is "海外からの観光客向け". The 1 Dec 2026 release (s261201.pdf) is a data-access notice
 *     about the Surutto QRtto platform (6 members, no card data) — sales are not suspended.
 *   - web.archive.org id_ copy of surutto.com/tickets/kansai_thru_english.html (14 Mar 2024) —
 *     the last (2023) edition: overseas ¥4,380 / ¥5,400, in Japan ¥4,480 / ¥5,600 adult;
 *     any days within validity; sold 1 Apr – 31 Mar, valid to 31 May of the following year;
 *     JR excluded. The live page is 404.
 *   - hanshin.co.jp/press/docs/20241223-toshikotsu-wanpasssyuryo2.pdf — KANSAI ONE PASS:
 *     sales end operator by operator from 1 Nov 2025 as stock runs out, all by the end of
 *     fiscal 2026; perks end with fiscal 2026; cards keep working as an IC card.
 *   - osaka-amazing-pass.com/en/howto_about_1day.html — 1day ¥3,500, 2day ¥5,000 (same price
 *     for adults and children), sold 25 Mar 2026 – 31 Mar 2027; KIX 28-hour ¥5,300 (sold
 *     1 Oct 2026 – 31 Mar 2027); Itami version ¥3,800 / ¥5,400.
 *   - kintetsu.co.jp/foreign/english/ticket/ — ¥1,900 / ¥3,700 / ¥4,900 / ¥6,700, online.
 *   - westjr.co.jp/global/en/ticket/westqr/kansaiarea/ — ¥2,700 / ¥4,700 / ¥5,500 / ¥6,700.
 *   - westjr.co.jp kansai_wide — 5 days ¥12,000.
 *   - subway.osakametro.co.jp/en/guide/page/enjoy-eco.php — Enjoy Eco Card ¥820 / ¥620.
 * No Klook price appears. Klook listings: lib/klook-links-kansai-thru.ts.
 * ---------------------------------------------------------------------------
 */

const ROUTE = "/guides/transport/kansai-thru-pass";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const CHECKED = checkedLabel("2026-12-05");
const LAST_CHECKED = "2026-12-05";

const THRU_END_URL = "https://www.surutto.com/newsrelease/release/s240222_2.pdf";
const KRP_2025_URL = "https://www.surutto.com/newsrelease/release/s250220.pdf";
const KRP_LITE_URL = "https://www.surutto.com/kansai_rwpl/en/krp.html";
const THRU_ARCHIVE_URL = "https://web.archive.org/web/20240314053021/https://www.surutto.com/tickets/kansai_thru_english.html";
const KOP_NOTICE_URL = "https://www.hanshin.co.jp/press/docs/20241223-toshikotsu-wanpasssyuryo2.pdf";
const AMAZING_URL = "https://osaka-amazing-pass.com/en/howto_about_1day.html";
const KINTETSU_URL = "https://www.kintetsu.co.jp/foreign/english/ticket/";
const WESTQR_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const WIDE_URL = "https://www.westjr.co.jp/global/en/ticket/pass/kansai_wide/";

const TITLE = "Kansai Thru Pass Price 2026: Discontinued | Japan Travel Kit";
const HEADLINE = "Kansai Thru Pass Price 2026: Discontinued — What Replaced It";
const DESCRIPTION =
  "Kansai Thru Pass: sales ended March 2024. Its successor, Kansai Railway Pass LITE, is ¥5,200 for 2 days, ¥6,500 for 3; Kansai One Pass is discontinued.";

const link = { color: "var(--red)", fontWeight: 600 } as const;
const smallNote = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

// The comparison table. First row is the verdict, by purpose.
const passRows = [
  {
    pass: "KANSAI THRU PASS",
    range: "Private railways, subways and buses across Kansai; no JR",
    price: "No longer sold. Last edition (2023): ¥4,480 (2 days) / ¥5,600 (3 days) in Japan, ¥4,380 / ¥5,400 overseas",
    days: "Any 2 or 3 days",
    buy: "— (sales ended with fiscal 2023; last passes valid to 31 May 2024)",
  },
  {
    pass: "KANSAI RAILWAY PASS LITE",
    range: "Osaka Metro and private railways (Hankyu, Hanshin, Keihan, Kintetsu, Nankai…) to Kyoto, Nara, Kobe, Himeji, Wakayama and Koyasan; no JR, Kyoto City Subway, Randen, Keihan Otsu lines or buses",
    price: "¥5,200 (2 days) · ¥6,500 (3 days), adult",
    days: "2 or 3 consecutive days; start by 31 Mar 2027",
    buy: "Online only, for visitors from overseas; on sale 1 Oct 2026 – 31 Mar 2027",
  },
  {
    pass: "OSAKA AMAZING PASS",
    range: "Osaka Metro, Osaka City Bus and the private lines inside Osaka City, plus about 40 attractions",
    price: "¥3,500 (1 day) · ¥5,000 (2 days), same price for adults and children; ¥5,300 for the 28-hour Kansai Airport version",
    days: "1 day, or 2 consecutive days",
    buy: "Online (Surutto QRtto digital ticket); on sale to 31 Mar 2027",
  },
  {
    pass: "KINTETSU RAIL PASS",
    range: "Kintetsu only: Osaka-Namba, Nara and Kyoto; the 5-day versions add Ise-Shima and Nagoya",
    price: "¥1,900 (1 day) · ¥3,700 (2) · ¥4,900 (5) · ¥6,700 (5day plus), adult",
    days: "1, 2 or 5 consecutive days",
    buy: "Online, 24 hours a day (QR code at the gate)",
  },
  {
    pass: "JR Kansai Area Pass (WEST QR)",
    range: "JR West trains around Osaka, Kyoto, Nara, Kobe, Himeji and Wakayama, plus the HARUKA from Kansai Airport; no private railway or subway",
    price: "¥2,700 (1 day) · ¥4,700 (2) · ¥5,500 (3) · ¥6,700 (4), adult",
    days: "1–4 consecutive days",
    buy: "Overseas travel agencies only (voucher, then QR); the paper version ended 30 Sep 2026",
  },
  {
    pass: "JR Kansai WIDE Area Pass",
    range: "The Area Pass region plus Okayama, Kinosaki Onsen, Amanohashidate, Shirahama and the Sanyo Shinkansen Shin-Osaka–Okayama",
    price: "¥12,000, adult",
    days: "5 consecutive days",
    buy: "Overseas agencies or JR-WEST online reservation",
  },
  {
    pass: "KANSAI ONE PASS",
    range: "Not a pass — a rechargeable IC card that pays each fare on JR, subways, private railways and buses",
    price: "No unlimited-ride price",
    days: "—",
    buy: "Being withdrawn: sales end operator by operator from 1 Nov 2025, all by March 2027",
  },
];

// Thru Pass vs its successors, side by side.
const historyRows = [
  {
    item: "Bottom line",
    thru: "The LITE is the Thru Pass's direct successor, but it costs ¥720–¥900 more, runs on consecutive days and drops buses and the Kyoto City Subway",
    krp: "",
    lite: "",
  },
  { item: "Sold", thru: "Until 31 Mar 2024 (2023 edition)", krp: "1 Apr 2024 – 31 Mar 2026 (two editions)", lite: "1 Oct 2026 – 31 Mar 2027" },
  { item: "2 days, adult", thru: "¥4,480 in Japan (¥4,380 overseas)", krp: "¥5,600", lite: "¥5,200" },
  { item: "3 days, adult", thru: "¥5,600 in Japan (¥5,400 overseas)", krp: "¥7,000", lite: "¥6,500" },
  { item: "Which days", thru: "Any days within the validity", krp: "Any days within the validity", lite: "Consecutive days only" },
  { item: "Buses", thru: "Included", krp: "Not included", lite: "Not included" },
  { item: "JR", thru: "Not included", krp: "Not included", lite: "Not included" },
  { item: "Where sold", thru: "Overseas agencies and counters in Japan", krp: "Overseas agencies and counters in Japan", lite: "Online only" },
];

// Which pass for which plan. First row is the verdict.
const pickRows = [
  {
    plan: "Bottom line",
    pass: "Match the pass to the operator you will ride most: private lines → LITE; Osaka only → Amazing Pass; Nara on Kintetsu → Kintetsu Rail Pass; JR and the HARUKA → JR Kansai Area Pass",
    why: "",
  },
  {
    plan: "2–3 days hopping Osaka, Kyoto (Gion, Arashiyama on Hankyu), Nara and Kobe on private lines",
    pass: "KANSAI RAILWAY PASS LITE — ¥5,200 / ¥6,500",
    why: "The only current pass that covers Hankyu, Keihan, Kintetsu, Hanshin, Nankai and the Osaka Metro together — the Thru Pass's old job",
  },
  {
    plan: "Osaka sightseeing days with paid attractions",
    pass: "OSAKA AMAZING PASS — ¥3,500 / ¥5,000",
    why: "Rides inside Osaka City plus about 40 admissions; it does not reach Kyoto, Nara or Kobe",
  },
  {
    plan: "Osaka to Nara Park, or on to Ise-Shima",
    pass: "KINTETSU RAIL PASS — from ¥1,900",
    why: "Kintetsu runs from Osaka-Namba to Kintetsu-Nara beside the deer park; the limited express is extra",
  },
  {
    plan: "Landing at Kansai Airport and heading to Kyoto, Himeji or Nara by JR",
    pass: "JR Kansai Area Pass — from ¥2,700",
    why: "The private-railway passes do not cover JR or the HARUKA; the HARUKA single to Kyoto alone is ¥2,700",
  },
  {
    plan: "Riding only the Osaka Metro for a day",
    pass: "Enjoy Eco Card — ¥820 (¥620 weekends)",
    why: "Osaka Metro's own day pass; cheaper than any regional pass for subway-only days",
  },
];

const faqItems = [
  {
    q: "Is the Kansai Thru Pass still available in 2026?",
    a: `No. Surutto KANSAI announced on 22 February 2024 that the KANSAI THRU PASS ended with its fiscal 2023 sales, so the last passes were sold by 31 March 2024 and valid to 31 May 2024. In 2026 the private-railway pass on sale is the KANSAI RAILWAY PASS LITE: ¥5,200 for 2 days and ¥6,500 for 3 consecutive days (adult), online only, sold 1 October 2026 to 31 March 2027. Checked ${CHECKED} on surutto.com.`,
  },
  {
    q: "How much was the Kansai Thru Pass?",
    a: "The last (2023) edition cost ¥4,480 for 2 days and ¥5,600 for 3 days for an adult bought in Japan, or ¥4,380 and ¥5,400 bought overseas, with children half. It could be used on any days within its validity and included buses. No 2026 price exists because the pass is no longer sold; its successor, the KANSAI RAILWAY PASS LITE, is ¥5,200 and ¥6,500.",
  },
  {
    q: "What replaced the Kansai Thru Pass?",
    a: "The KANSAI RAILWAY PASS (¥5,600 for 2 days, ¥7,000 for 3, sold April 2024 to March 2026) and now the KANSAI RAILWAY PASS LITE (¥5,200 / ¥6,500, sold from 1 October 2026). Both cover the Osaka Metro and Kansai's private railways but not JR or buses, and the LITE also drops the Kyoto City Subway, Randen and the Keihan Otsu lines and must be used on consecutive days.",
  },
  {
    q: "Kansai One Pass vs Thru Pass: is the Kansai One Pass discontinued?",
    a: "Yes, it is being withdrawn, and it was never the same product. The KANSAI ONE PASS is a rechargeable IC card that pays each fare; the Thru Pass was a fixed-price unlimited-ride pass. Ten operators including JR West, Hankyu, Kintetsu, Keihan, Nankai, Hanshin and Osaka Metro said on 23 December 2024 that sales would stop operator by operator from 1 November 2025 as stock ran out, all by the end of fiscal 2026 (March 2027). Cards already bought keep working as an IC card.",
  },
  {
    q: "Which Kansai pass should I buy?",
    a: "The one that matches the operator you will ride most. Private railways and the Osaka Metro across Kansai: the KANSAI RAILWAY PASS LITE (¥5,200 / ¥6,500). Osaka only with attractions: the OSAKA AMAZING PASS (¥3,500 / ¥5,000). Nara or Ise on Kintetsu: the KINTETSU RAIL PASS (from ¥1,900). JR and the HARUKA from Kansai Airport: the JR Kansai Area Pass (¥2,700 to ¥6,700 for 1 to 4 days).",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KansaiThruPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={HEADLINE} />
        <meta property="og:url" content={URL} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={HEADLINE} />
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
                { "@type": "ListItem", position: 4, name: "Kansai Thru Pass", item: URL },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: HEADLINE, description: DESCRIPTION, updated }),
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
          <span className={styles.breadCurrent}>Kansai Thru Pass</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Kansai Thru Pass Price 2026: Discontinued <br />— What Replaced It
          </h1>
          <p className={styles.heroSubtitle}>
            The Thru Pass&apos;s last price, the passes that replaced it, the end of the KANSAI ONE PASS, and which
            Kansai pass to buy now.
          </p>
          <div className={styles.heroBadges}>
            {[`Checked ${CHECKED}`, "Official Surutto KANSAI, JR West and Kintetsu figures", "Pass-by-plan picker"].map((t) => (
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

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            The <strong>KANSAI THRU PASS (Surutto KANSAI) is no longer sold</strong>: its sales ended with fiscal 2023
            (March 2024), and its direct successor in 2026 is the <strong>KANSAI RAILWAY PASS LITE at ¥5,200 for 2
            days and ¥6,500 for 3 days</strong> (adult, online only, on sale 1 October 2026 to 31 March 2027), checked
            on surutto.com on {CHECKED}. The other ways to ride Kansai&apos;s railways in 2026 are the OSAKA AMAZING
            PASS (¥3,500 for 1 day, Osaka City only), the KINTETSU RAIL PASS (from ¥1,900) and, for JR and the HARUKA,
            the JR Kansai Area Pass (¥2,700 to ¥6,700); the <strong>KANSAI ONE PASS is discontinued</strong> too, with
            all sales ending by March 2027.
          </p>
          <p className={styles.bodyText}>
            The Thru Pass&apos;s last price was ¥4,480 for 2 days and ¥5,600 for 3 days (bought in Japan), so the LITE
            costs ¥720 and ¥900 more, has to be used on consecutive days and no longer covers buses or the Kyoto City
            Subway.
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
                <p className={styles.verdictStatLabel}>Kansai Thru Pass</p>
                <p className={styles.verdictStatValue}>Ended (2024)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Successor (LITE)</p>
                <p className={styles.verdictStatValue}>¥5,200 / ¥6,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Kansai One Pass</p>
                <p className={styles.verdictStatValue}>Discontinued</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR included?</p>
                <p className={styles.verdictStatValue}>No — JR pass separate</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              For private railways and the Osaka Metro, buy the <strong>KANSAI RAILWAY PASS LITE</strong>; for JR and
              the HARUKA from Kansai Airport, the{" "}
              <Link href="/guides/attractions/kansai-area-pass" style={link}>JR Kansai Area Pass</Link>. Nothing sold in
              2026 covers both, and nothing covers buses across Kansai the way the Thru Pass did.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={kansaiRailwayPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                Kansai Railway Pass LITE on Klook →
              </KlookLink>
              <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                {klookEsim.ctaLabel}
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimQuickLine />

        {/* Comparison table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>How much does each Kansai pass cost in 2026?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            From ¥1,900 (Kintetsu, 1 day) to ¥12,000 (JR Kansai WIDE, 5 days). The KANSAI RAILWAY PASS LITE at ¥5,200
            and ¥6,500 is the only one with the Thru Pass&apos;s spread of private railways.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Range", "Price (official)", "Days", "Where to buy"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={4} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>
                      Private railways across Kansai → LITE · Osaka only → Amazing Pass · Nara or Ise → Kintetsu Rail
                      Pass · JR and the HARUKA → JR Kansai Area Pass · beyond Himeji → Kansai WIDE
                    </td>
                  </tr>
                  {passRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.range}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.days}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.buy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={smallNote}>
            Last checked: {LAST_CHECKED} — official sources:{" "}
            <a href={KRP_LITE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>Surutto KANSAI, KANSAI RAILWAY PASS LITE</a>,{" "}
            <a href={THRU_END_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>Surutto KANSAI release, 22 Feb 2024 (Thru Pass sales end)</a>,{" "}
            <a href={THRU_ARCHIVE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>archived Thru Pass page (2023 edition prices)</a>,{" "}
            <a href={AMAZING_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>OSAKA AMAZING PASS</a>,{" "}
            <a href={KINTETSU_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>Kintetsu, KINTETSU RAIL PASS</a>,{" "}
            <a href={WESTQR_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>JR West, WEST QR Kansai Area Pass</a>,{" "}
            <a href={WIDE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>JR West, Kansai WIDE Area Pass</a> and{" "}
            <a href={KOP_NOTICE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>KANSAI ONE PASS joint notice, 23 Dec 2024</a>.
            Adult prices; children are half on the LITE, Kintetsu and JR passes, while the Amazing Pass has one price
            for all ages.
          </p>
        </section>

        {/* Directly under the table: one Klook button per pass (5%), then the eSIM (20%). */}
        <KlookSameDayCards heading="Book the Kansai pass that fits your plan" cards={kansaiThruPassCards} />

        {/* Q1 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Status</span>
          <h2 className={styles.sectionTitle}>Is the Kansai Thru Pass still available in 2026?</h2>
          <p className={styles.bodyText}>
            No. Surutto KANSAI&apos;s release of 22 February 2024 says the KANSAI THRU PASS ended with its fiscal 2023
            sales, so the last passes were sold by 31 March 2024 and could be used until 31 May 2024. The old English
            page on surutto.com now returns an error, and any 2026 listing still called &quot;Kansai Thru Pass&quot;
            is selling a successor under the old name.
          </p>
          <p className={styles.bodyText}>
            In its last edition the pass cost <strong>¥4,480 for 2 days and ¥5,600 for 3 days</strong> for an adult
            bought in Japan (¥4,380 and ¥5,400 bought overseas, children half). It could be used on any days within its
            validity — Monday, Wednesday and Friday on a 3-day pass, for example — on private railways, subways and
            buses, but never on JR.
          </p>
          <p className={styles.bodyText} style={smallNote}>
            Last checked: {LAST_CHECKED} —{" "}
            <a href={THRU_END_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>Surutto KANSAI release, 22 Feb 2024</a> and the{" "}
            <a href={THRU_ARCHIVE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>archived surutto.com Thru Pass page (14 Mar 2024)</a>.
          </p>
        </section>

        {/* Q2 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Successor</span>
          <h2 className={styles.sectionTitle}>What replaced the Kansai Thru Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            First the KANSAI RAILWAY PASS (¥5,600 / ¥7,000, April 2024 to March 2026), and since 1 October 2026 the
            KANSAI RAILWAY PASS LITE at ¥5,200 for 2 days and ¥6,500 for 3. The LITE covers the Osaka Metro and the
            private railways — Hankyu, Hanshin, Keihan, Kintetsu, Nankai and others — out to Kyoto, Nara, Kobe, Himeji,
            Wakayama and Koyasan.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "KANSAI THRU PASS", "KANSAI RAILWAY PASS", "KANSAI RAILWAY PASS LITE"].map((h) => (
                      <th key={h || "item"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {historyRows.map((row, i) =>
                    i === 0 ? (
                      <tr key={row.item}>
                        <td className={styles.tdProvider}>{row.item}</td>
                        <td colSpan={3} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.thru}</td>
                      </tr>
                    ) : (
                      <tr key={row.item}>
                        <td className={styles.tdProvider}>{row.item}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.thru}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.krp}</td>
                        <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.lite}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={smallNote}>
            Last checked: {LAST_CHECKED} —{" "}
            <a href={KRP_LITE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>KANSAI RAILWAY PASS LITE</a>,{" "}
            <a href={KRP_2025_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>KANSAI RAILWAY PASS 2025 release</a> and{" "}
            <a href={THRU_END_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>2024 release</a> (surutto.com).
          </p>
          <p className={styles.bodyText}>
            Four rules on the LITE catch people who knew the Thru Pass. It is <strong>sold online only</strong>, as a
            QR code on your phone, and screenshots are refused. Its days are <strong>consecutive</strong>, and each one
            runs from 3:00 a.m. to 2:59 a.m. the next morning, so press &quot;Start Using&quot; after 3:00 a.m. It
            does not cover <strong>JR, the Kyoto City Subway, the Keihan Keishin and Ishiyama-Sakamoto lines, Randen
            (the Arashiyama tram) or any bus</strong>. And reserved-seat expresses on Kintetsu, Nankai, Keihan and
            Hankyu cost extra.
          </p>
          <p className={styles.bodyText}>
            In Kyoto that means Arashiyama by Hankyu and Fushimi Inari by Keihan are on the pass, but the city buses
            to Kinkaku-ji and the subway are not. Each Osaka–Kyoto line is compared in our{" "}
            <Link href="/guides/transport/osaka-to-kyoto" style={link}>Osaka to Kyoto guide</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kansaiRailwayPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kansai Railway Pass LITE on Klook →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        {/* Q3 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Not the same product</span>
          <h2 className={styles.sectionTitle}>Kansai One Pass vs Thru Pass: is the Kansai One Pass discontinued?</h2>
          <p className={styles.bodyText}>
            Yes — the KANSAI ONE PASS is being withdrawn, and it was never a replacement for the Thru Pass. It is a
            rechargeable IC card that deducts each fare; the Thru Pass was a fixed price for unlimited rides. In a joint
            notice dated 23 December 2024, JR West, Hankyu, Kintetsu, Keihan, Nankai, Hanshin, Osaka Metro, Osaka City
            Bus and the Kyoto and Kobe municipal transport bureaus said sales would stop operator by operator from
            1 November 2025 as stock ran out, with all sales ending by the end of fiscal 2026 (March 2027).
          </p>
          <p className={styles.bodyText}>
            Cards already bought keep working as a rechargeable IC card; the shop and attraction perks end with fiscal
            2026. The notice names no replacement card. For pay-as-you-go, an ICOCA or any other IC card does the same
            job, and the Osaka Metro&apos;s Enjoy Eco Card (¥820, ¥620 at weekends) is the subway-only day pass — see
            the <Link href="/guides/transport/osaka-metro-pass" style={link}>Osaka Metro pass guide</Link>.
          </p>
          <p className={styles.bodyText} style={smallNote}>
            Last checked: {LAST_CHECKED} —{" "}
            <a href={KOP_NOTICE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              joint notice of 23 December 2024, on hanshin.co.jp
            </a>
            .
          </p>
        </section>

        {/* Q4 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Choose</span>
          <h2 className={styles.sectionTitle}>Which Kansai pass should I buy?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The one that matches the operator you will ride most: the LITE for private railways across Kansai, the
            Amazing Pass for Osaka days with attractions, the{" "}
            <Link href="/guides/transport/kintetsu-rail-pass" style={link}>Kintetsu Rail Pass</Link> for Nara and Ise
            (its 2day and 5day plus add Nara Kotsu buses), and the JR Kansai Area Pass
            for JR and the HARUKA. The JR pass is still sold — only its paper version ended, on 30 September 2026.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Your plan", "Pass (adult)", "Why"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pickRows.map((row, i) =>
                    i === 0 ? (
                      <tr key={row.plan}>
                        <td className={styles.tdProvider}>{row.plan}</td>
                        <td colSpan={2} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                      </tr>
                    ) : (
                      <tr key={row.plan}>
                        <td className={styles.tdProvider}>{row.plan}</td>
                        <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={smallNote}>
            Last checked: {LAST_CHECKED} —{" "}
            <a href={KRP_LITE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>surutto.com</a>,{" "}
            <a href={AMAZING_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>osaka-amazing-pass.com</a>,{" "}
            <a href={KINTETSU_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>kintetsu.co.jp</a>,{" "}
            <a href={WESTQR_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>westjr.co.jp</a> and{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener" style={{ color: "var(--text)" }}>subway.osakametro.co.jp</a>.
          </p>
          <p className={styles.bodyText}>
            Each pass has its own guide with the break-even sums: the{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={link}>JR Kansai Area Pass</Link> (airport run and
            JR day trips), the <Link href="/guides/transport/kansai-wide-area-pass" style={link}>Kansai WIDE Area
            Pass</Link> (Okayama, Kinosaki, Amanohashidate), the{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" style={link}>Osaka Amazing Pass</Link> (which
            attractions pay it back), the <Link href="/guides/transport/kintetsu-rail-pass" style={link}>Kintetsu Rail
            Pass</Link> (Nara and Ise) and the{" "}
            <Link href="/guides/transport/osaka-metro-pass" style={link}>Osaka Metro pass</Link>. For a route that uses
            several of them day by day, see the{" "}
            <Link href="/guides/attractions/kansai-5-day-itinerary" style={link}>Kansai 5-day itinerary</Link>.
          </p>
        </section>

        <KlookSameDayCards
          heading="Book alongside the pass"
          cards={kansaiThruPassTripPrep}
          adPlacement="trip-prep"
        />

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

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: Price (1-4 Days), Map & Worth It" },
              { href: "/guides/transport/kansai-wide-area-pass", title: "Kansai WIDE Area Pass" },
              { href: "/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass" },
              { href: "/guides/transport/kintetsu-rail-pass", title: "Kintetsu Rail Pass 2026: 1, 2, 5-Day Prices & Is It Worth It" },
              { href: "/guides/transport/osaka-metro-pass", title: "Osaka Metro Pass 2026" },
              { href: "/guides/attractions/kansai-5-day-itinerary", title: "Kansai 5-Day Itinerary" },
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
            <h2 className={styles.ctaBannerTitle}>The Thru Pass is gone — the LITE does its job</h2>
            <p className={styles.ctaBannerDesc}>
              ¥5,200 for 2 days or ¥6,500 for 3 on Kansai&apos;s private railways and the Osaka Metro. Add the JR
              Kansai Area Pass only if the HARUKA or JR day trips are in the plan.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={kansaiRailwayPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Kansai Railway Pass LITE →
              </KlookLink>
              <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                {klookEsim.ctaLabel}
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
