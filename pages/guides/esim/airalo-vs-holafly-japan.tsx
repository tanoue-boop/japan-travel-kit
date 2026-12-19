import Head from "next/head";
import Link from "next/link";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import {
  formatUsd,
  getProvider,
  priceAtLeastLabel,
  priceFromLabel,
  pricesCheckedLabel,
  plansFor,
  unlimitedFromLabel,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { EsimCtaTop } from "../../../components/EsimCta";

// Every price on this page is read from data/esim-prices.json (refreshed daily).
const pricesCheckedAt = pricesCheckedLabel();
const AIRALO_FROM = priceFromLabel("airalo");
const HOLAFLY_FROM = priceFromLabel("holafly");
const AIRALO_5 = priceAtLeastLabel("airalo", 5);
const AIRALO_10 = priceAtLeastLabel("airalo", 10);
const HOLAFLY_7 = unlimitedFromLabel("holafly", 7);
const HOLAFLY_10 = unlimitedFromLabel("holafly", 10);
const HOLAFLY_30 = unlimitedFromLabel("holafly", 30);
// Holafly runs no affiliate programme we can join (impact: Airalo only — checked 9 Oct 2026).
// The secondary Holafly buttons therefore link to our review, next to the Airalo affiliate CTA.
const HOLAFLY_REVIEW = "/guides/esim/holafly-japan-review";

// 2026-11-15 (task-jtk-20261115-R02): this page keeps only the "Airalo vs Holafly" comparison
// intent. Holafly review / price / "does it work" queries belong to holafly-japan-review, which
// the old holafly-vs-esim-go-japan URL now 301s to. Title and H1 share the same word order.
const TITLE = "Airalo vs Holafly Japan 2026: Which eSIM Is Better?";
// 2026-12-19 (jtk-20261219-C01): title kept (changed twice already); H1 and description now
// lead with the price per GB, the question behind "airalo esim for japan" / "holafly japan".
const H1 = "Airalo vs Holafly Japan 2026: Which eSIM Is Better? Price per GB Compared";
const weekUsd = (id: EsimProviderId) => {
  const p = plansFor(id).find((x) => x.unlimited && x.days >= 7);
  return p ? formatUsd(p.priceUsd) : "—";
};
const airalo7 = (gb: number) => plansFor("airalo").find((x) => !x.unlimited && x.days === 7 && x.gb === gb) ?? null;
const AIRALO_7D_5GB = airalo7(5);
const AIRALO_7D_10GB = airalo7(10);
const perGb = (p: EsimPlan | null) => (p && p.gb ? formatUsd(p.priceUsd / p.gb) : "—");
// Meta description: the answer, then where the buttons are. 120–155 characters.
const DESC = `Airalo vs Holafly Japan eSIM: Airalo 10 GB for 7 days is ${AIRALO_7D_10GB ? formatUsd(AIRALO_7D_10GB.priceUsd) : "—"} (${perGb(AIRALO_7D_10GB)}/GB), unlimited ${weekUsd("airalo")}; Holafly 7 days unlimited is ${weekUsd("holafly")}, hotspot 1 GB/day.`;

// Cheapest plan that covers each scenario (enough data AND enough days), and who wins on price.
const cheapestCovering = (id: EsimProviderId, gb: number | null, days: number): EsimPlan | null =>
  plansFor(id).find((p) => p.days >= days && (gb === null ? p.unlimited : p.unlimited || (p.gb ?? 0) >= gb)) ?? null;
const scenario = (usage: string, gb: number | null, days: number) => {
  const aOk = cheapestCovering("airalo", gb, days);
  const h = cheapestCovering("holafly", gb, days);
  const fmt = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} (${p.name})` : "N/A");
  const winner = aOk && h ? (aOk.priceUsd <= h.priceUsd ? "Airalo" : "Holafly") : aOk ? "Airalo" : "Holafly";
  return { usage, airalo: fmt(aOk), holafly: fmt(h), winner };
};

const comparisonRows = [
  { feature: "Price (7 days)", airalo: priceAtLeastLabel("airalo", 3), holafly: HOLAFLY_7 },
  { feature: "Data", airalo: "1GB–20GB, or unlimited", holafly: "Unlimited" },
  { feature: "Network", airalo: getProvider("airalo").network, holafly: getProvider("holafly").network },
  { feature: "Speed throttling", airalo: "Unlimited plan: full speed to 3 GB a day", holafly: "Fair Usage Policy, up to 1 day" },
  { feature: "Hotspot", airalo: "Allowed", holafly: "1 GB a day" },
  { feature: "Voice calls", airalo: "No", holafly: "No" },
  { feature: "App quality", airalo: "Excellent", holafly: "Good" },
  { feature: "Customer support", airalo: "24/7 live chat", holafly: "24/7 support" },
  { feature: "Countries", airalo: "190+", holafly: "200+" },
  { feature: "Best for", airalo: "Budget & short trips", holafly: "Heavy users" },
];

const priceRows = [
  scenario("1 GB / 7 days", 1, 7),
  scenario("5 GB / 7 days", 5, 7),
  scenario("10 GB / 10 days", 10, 10),
  scenario("Unlimited / 10 days", null, 10),
  scenario("Unlimited / 30 days", null, 30),
];

const faqItems = [
  {
    q: "Is Airalo or Holafly better for Japan?",
    a: "For most travellers, Airalo offers better value. If you use 1–10 GB during your trip, Airalo's data plans cost significantly less than Holafly's unlimited plans. Holafly is the better choice only if you're a heavy data user who streams video, uses a hotspot constantly, or simply doesn't want to think about data limits.",
  },
  {
    q: "How much is the Airalo eSIM for Japan?",
    a: `Airalo's Japan eSIM starts at ${AIRALO_FROM}. For a week it is ${AIRALO_7D_5GB ? formatUsd(AIRALO_7D_5GB.priceUsd) : "—"} for 5 GB (${perGb(AIRALO_7D_5GB)} per GB), ${AIRALO_7D_10GB ? formatUsd(AIRALO_7D_10GB.priceUsd) : "—"} for 10 GB (${perGb(AIRALO_7D_10GB)} per GB) or ${weekUsd("airalo")} for 7 days unlimited, on airalo.com/japan-esim (checked ${pricesCheckedAt}).`,
  },
  {
    q: "How much is the Holafly eSIM for Japan?",
    a: `Holafly sells only unlimited data for Japan: ${weekUsd("holafly")} for 7 days, ${HOLAFLY_10} for 10 days and ${HOLAFLY_30} for 30 days on esim.holafly.com/esim-japan (checked ${pricesCheckedAt}). Hotspot sharing is limited to 1 GB a day.`,
  },
  {
    q: "Is Holafly worth the extra cost in Japan?",
    a: "Holafly is worth the extra cost if you genuinely need unlimited data — for example, if you stream Netflix, upload lots of video, or share your connection with others. For light to moderate usage (maps, social media, messaging), the extra cost rarely justifies itself. Airalo's 3GB or 10GB plans cover most typical tourist usage at a fraction of the price.",
  },
  {
    q: "Which has better coverage, Airalo or Holafly?",
    a: "Neither can be called better on the providers' own pages. Airalo's Japan page lists SoftBank as the primary network, with KDDI and Rakuten as the other two (checked 15 December 2026); Holafly's Japan page lists KDDI and SoftBank (checked 15 November 2026). Both cover major cities, tourist routes, and popular areas well.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/esim/airalo-vs-holafly-japan") } });

export default function AiraloVsHolaflyJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta
          name="description"
          content={DESC}
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim/airalo-vs-holafly-japan" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim/airalo-vs-holafly-japan" />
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com/" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: "Airalo vs Holafly Japan", item: "https://www.japan-travel-kit.com/guides/esim/airalo-vs-holafly-japan" },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: "/guides/esim/airalo-vs-holafly-japan",
              headline: H1,
              description: DESC,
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
          <Link href="/guides/esim" className={styles.breadLink}>eSIM &amp; SIM Cards</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Airalo vs Holafly Japan</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Prices checked {pricesCheckedAt}
          </p>
          <h1 className={styles.heroTitle}>
            {H1}
          </h1>
          <p className={styles.heroSubtitle}>
            Both are popular Japan eSIMs — but they suit very different travellers.
            Here&apos;s the honest comparison.
          </p>
          <div className={styles.heroBadges}>
            {["Prices checked daily", "Head-to-Head", "Honest Verdict"].map((t) => (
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
            This doesn&apos;t affect our review or verdict.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <EsimPageAnswer route="/guides/esim/airalo-vs-holafly-japan" />

        {/* Quick Verdict Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Verdict</span>
            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>Head-to-Head</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Choose Airalo if</p>
                <p className={styles.verdictStatValue}>Budget-conscious, 1–2 weeks, light–moderate data user</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Choose Holafly if</p>
                <p className={styles.verdictStatValue}>Heavy data user, worry-free travel, 10+ days</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Price Difference</p>
                <p className={styles.verdictStatValue}>Airalo from {AIRALO_FROM} vs Holafly from {HOLAFLY_FROM}</p>
              </div>
            </div>
            <div className={styles.pickCtaRow}>
              <a
                href="https://airalo.pxf.io/c/7213504/1268485/15608"
                className={styles.verdictBtn}
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                Get Airalo →
              </a>
              <Link href={HOLAFLY_REVIEW} className={styles.pickCtaInternal}>
                Holafly Japan review →
              </Link>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Side-by-Side Comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Comparison</span>
          <h2 className={styles.sectionTitle}>How Much Is Airalo vs Holafly for 7 Days in Japan?</h2>
          <p className={styles.bodyText}>
            Airalo&apos;s Japan eSIM is {AIRALO_7D_5GB ? formatUsd(AIRALO_7D_5GB.priceUsd) : "—"} for 5 GB over 7 days
            ({perGb(AIRALO_7D_5GB)} per GB), {AIRALO_7D_10GB ? formatUsd(AIRALO_7D_10GB.priceUsd) : "—"} for 10 GB
            ({perGb(AIRALO_7D_10GB)} per GB) and {weekUsd("airalo")} for 7 days unlimited; Holafly sells only
            unlimited, at {weekUsd("holafly")} for 7 days.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Airalo</th>
                    <th>Holafly</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td className={styles.ftEsim}>{row.airalo}</td>
                      <td className={styles.ftSim}>{row.holafly}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
            Last checked: 2026-12-19 on{" "}
            <a href="https://www.airalo.com/japan-esim" target="_blank" rel="noopener noreferrer">airalo.com/japan-esim</a>{" "}
            and{" "}
            <a href="https://esim.holafly.com/esim-japan/" target="_blank" rel="noopener noreferrer">esim.holafly.com/esim-japan</a>{" "}
            (USD list prices).
          </p>
        </section>

        {/* Airalo Key Strengths */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Provider Deep Dive</span>
          <h2 className={styles.sectionTitle}>Airalo for Japan: Key Strengths</h2>
          <div className={styles.choiceGrid}>
            <div className={styles.choiceCard}>
              <div className={`${styles.choiceCardHeader} ${styles.choiceCardHeaderEsim}`}>
                <div className={styles.choiceCardIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div>
                  <p className={styles.choiceCardTitle}>Airalo Japan</p>
                  <p className={styles.choiceCardSubtitle}>From {AIRALO_FROM}</p>
                </div>
              </div>
              <div className={styles.choiceCardBody}>
                <ul className={styles.choiceList}>
                  <li><span className={styles.choiceCheck}>✓</span> Low entry cost — from {AIRALO_FROM}</li>
                  <li><span className={styles.choiceCheck}>✓</span> Granular plans: 1, 3, 5, 10, 20 GB or unlimited</li>
                  <li><span className={styles.choiceCheck}>✓</span> SoftBank primary network, plus two others shown on its Japan page</li>
                  <li><span className={styles.choiceCheck}>✓</span> Industry-leading app experience</li>
                  <li><span className={styles.choiceCheck}>✓</span> 24/7 live chat support</li>
                </ul>
              </div>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Airalo&apos;s biggest advantage is value. From {AIRALO_FROM}, it&apos;s one of the cheapest
            eSIM options for Japan. The tiered data plans let you buy only what you need, so
            you&apos;re never paying for unused data. Its Japan page shows SoftBank as the primary network,
            with KDDI and Rakuten as the other two (checked 15 December 2026). How the{" "}
            <Link href="/guides/esim/airalo-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Airalo Japan eSIM
            </Link>{" "}
            prices up against Klook eSIM and Simbye for the same days and data is in the review.
          </p>
          <Link href="/guides/esim/airalo-japan-review" className={styles.pickCtaInternal} style={{ marginTop: "0.5rem", display: "inline-flex" }}>
            Full Airalo Japan Review →
          </Link>
        </section>

        {/* Holafly Key Strengths */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Provider Deep Dive</span>
          <h2 className={styles.sectionTitle}>Holafly for Japan: Key Strengths</h2>
          <div className={styles.choiceGrid}>
            <div className={styles.choiceCard}>
              <div className={`${styles.choiceCardHeader} ${styles.choiceCardHeaderSim}`}>
                <div className={styles.choiceCardIcon}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <div>
                  <p className={styles.choiceCardTitle}>Holafly Japan</p>
                  <p className={styles.choiceCardSubtitle}>From {HOLAFLY_FROM} / Unlimited</p>
                </div>
              </div>
              <div className={styles.choiceCardBody}>
                <ul className={styles.choiceList}>
                  <li><span className={styles.choiceCheck}>✓</span> True unlimited data — no data cap to worry about</li>
                  <li><span className={styles.choiceCheck}>✓</span> Comfortable for streaming &amp; video calls</li>
                  <li><span className={styles.choiceCheck}>✓</span> 10-day plan at {HOLAFLY_10} suits heavy users</li>
                  <li><span className={styles.choiceCheck}>✓</span> Simple pricing — one plan, no decisions</li>
                  <li><span className={styles.choiceCheck}>✓</span> Live chat customer support</li>
                </ul>
              </div>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Holafly&apos;s core appeal is peace of mind. There&apos;s no data counter to watch, no
            choosing between Google Maps and Instagram. If you stream video, share your hotspot,
            or simply don&apos;t want to track your usage — Holafly removes that friction entirely.
            The 10-day unlimited plan at {HOLAFLY_10} is competitive for heavy users.
          </p>
          <Link href="/guides/esim/holafly-japan-review" className={styles.pickCtaInternal} style={{ marginTop: "0.5rem", display: "inline-flex" }}>
            Full Holafly Japan Review →
          </Link>
        </section>

        {/* Price Comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Value Analysis</span>
          <h2 className={styles.sectionTitle}>Price Comparison: When Does Holafly Win?</h2>
          <p className={styles.bodyText}>
            The real question is whether Holafly&apos;s unlimited plan is worth the premium over
            Airalo&apos;s data-capped plans. Here&apos;s the breakdown by actual usage scenario:
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Usage Scenario</th>
                    <th>Airalo Cost</th>
                    <th>Holafly Cost</th>
                    <th>Winner</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.usage}>
                      <td className={styles.ftFeature}>{row.usage}</td>
                      <td className={styles.ftEsim}>{row.airalo}</td>
                      <td className={styles.ftSim}>{row.holafly}</td>
                      <td>
                        <span className={row.winner === "Airalo" ? styles.ftWinnerEsim : styles.ftWinnerSim} style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", fontSize: "0.72rem", fontWeight: 700, padding: "0.15rem 0.55rem", borderRadius: "var(--radius-sm)" }}>
                          {row.winner}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Bottom line:</strong> Airalo wins on price for virtually every usage scenario
            up to 10GB. Holafly only makes financial sense if you genuinely need unlimited data —
            i.e., you&apos;re streaming video daily or tethering a laptop.
          </p>
        </section>

        {/* Which Should You Choose */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Decision Guide</span>
          <h2 className={styles.sectionTitle}>Which Should You Choose?</h2>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>1 week, normal use</p>
              <p className={styles.whoForDesc}>
                Airalo 5 GB ({AIRALO_5}). Maps, social media, messaging — 5 GB is more than enough for a week.
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" /><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>2 weeks, normal use</p>
              <p className={styles.whoForDesc}>
                Airalo 10 GB ({AIRALO_10}). A comfortable buffer for two weeks without video streaming.
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>Heavy user / video</p>
              <p className={styles.whoForDesc}>
                Holafly. Stream, upload, and share your hotspot without a data counter in your head.
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><path d="M12 6v2m0 8v2m-4-6h2a2 2 0 1 0 0-4H9a2 2 0 1 0 0 4h2a2 2 0 1 0 0 4H9" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>Budget traveller</p>
              <p className={styles.whoForDesc}>
                Airalo from {AIRALO_FROM}. Use offline maps and WiFi at cafes. The cheapest option by far.
              </p>
            </div>
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <a
              href="https://airalo.pxf.io/c/7213504/1268485/15608"
              className={styles.pickCta}
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              Get Airalo Japan eSIM →
            </a>
            <Link href={HOLAFLY_REVIEW} className={styles.pickCtaInternal}>
              Holafly Japan review →
            </Link>
          </div>
        </section>

        {/* Verdict */}
        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>Bottom Line</span>
          <h2 className={styles.sectionTitle}>Our Verdict</h2>
          <p className={styles.verdictText}>
            For most travellers, <strong>Airalo offers better value</strong>. The combination of
            affordable data plans, tiered data caps, and a best-in-class app makes it the default
            recommendation for anyone visiting Japan for 1–4 weeks on a typical tourist itinerary.
          </p>
          <p className={styles.verdictText}>
            Choose Holafly only if you genuinely need unlimited data — heavy streamers, digital
            nomads, or anyone sharing their phone&apos;s hotspot throughout the day (Holafly&apos;s hotspot is 1 GB per
            day purchased — prices by trip length and the networks are in the{" "}
            <Link href={HOLAFLY_REVIEW}>Holafly Japan review</Link>). For everyone else,
            Airalo&apos;s 3GB or 10GB plan will cover the trip at a fraction of Holafly&apos;s price. Which Airalo eSIM to
            buy — Moshi Moshi for Japan only or Asialink for several Asian countries — is in the{" "}
            <Link href="/guides/esim/airalo-japan-review">Airalo Japan eSIM review</Link>.
          </p>
          <p className={styles.verdictText}>
            The price difference is meaningful: Airalo&apos;s 10 GB plan at {AIRALO_10} versus Holafly&apos;s
            {" "}{HOLAFLY_10}. Unless you reliably hit 10GB+, Airalo wins on value every time.
          </p>
          <p className={styles.verdictText}>
            Neither is the lowest price for 10 GB over a week: the{" "}
            <Link href="/guides/esim/best-esim-japan">best eSIM for Japan</Link> comparison sets Airalo and
            Holafly against Simbye, Klook eSIM, eSIM Go and Sakura Mobile at the same size, with network,
            tethering and phone number. Not sure you need unlimited at all? Our{" "}
            <Link href="/guides/esim/japan-esim-data-plans">Japan eSIM data plans</Link> guide sizes the GB per
            day for a 7, 10 or 14-day trip, and the{" "}
            <Link href="/guides/esim/japan-esim-10-days">Japan eSIM for 10 days</Link> guide prices the cheapest
            plans that stay valid all ten days.
          </p>
          <div className={styles.pickCtaRow}>
            <a
              href="https://airalo.pxf.io/c/7213504/1268485/15608"
              className={styles.pickCta}
              target="_blank"
              rel="noopener noreferrer nofollow"
            >
              Get Airalo Japan eSIM →
            </a>
            <Link href={HOLAFLY_REVIEW} className={styles.pickCtaInternal}>
              Holafly Japan review →
            </Link>
          </div>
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

        {/* Related Articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related Guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/esim/airalo-japan-review" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Airalo Japan Review 2026: Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read review →</span>
              </div>
            </Link>
            <Link href="/guides/esim/holafly-japan-review" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Holafly Japan eSIM Review 2026</p>
                <span className={styles.relatedArrow}>Read review →</span>
              </div>
            </Link>
            <Link href="/guides/esim/best-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" /><line x1="9" y1="12" x2="15" y2="12" /><line x1="9" y1="16" x2="13" y2="16" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan 2026: Top 4 Picks</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/best-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Compare All Japan SIM Options</p>
                <span className={styles.relatedArrow}>View comparison →</span>
              </div>
            </Link>
            <Link href="/guides/esim/best-esim-japan-reddit" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan (Reddit Picks, 2026): 1 GB Prices</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Ready to get connected in Japan?</h2>
            <p className={styles.ctaBannerDesc}>
              Compare all Japan eSIM options — Airalo, Holafly, eSIM Go, and Sakura Mobile —
              on price, coverage, and features.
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
