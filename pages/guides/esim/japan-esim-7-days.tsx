import JwCouponNote from "../../../components/JwCouponNote";
import Head from "next/head";
import Link from "next/link";
import EsimDaysTable from "../../../components/EsimDaysTable";
import styles from "../../../styles/BestEsimJapan.module.css";
import buyStyles from "../../../styles/EsimBuyBlocks.module.css";
import tools from "../../../styles/Tools.module.css";
import KlookLink from "../../../components/KlookLink";
import SimbyeOffer from "../../../components/SimbyeOffer";
import { klookEsim } from "../../../lib/klook-links";
import { esimSpec } from "../../../lib/esim-specs";
import { pageTag } from "../../../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../../../lib/simbye";
import { JW_ESIM_PLANS_URL, JW_ESIM_SRC, JW_REL, jwEsim5g } from "../../../lib/japan-wireless";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import JwPocketWifiLine from "../../../components/JwPocketWifiLine";
import {
  allEsimPlans,
  formatUsd,
  getProvider,
  type EsimPlanRow,
  type EsimProviderId,
} from "../../../lib/esim-prices";

/**
 * Japan eSIM for 7 days (task jtk-20261213-R01).
 *
 * Why it is back. The URL had 301'd to japan-esim-data-plans since the September
 * consolidation, yet GSC for 11/13–12/10 still showed the old URL at 15.6 with 148
 * impressions ("esim japan 7 days", "japan esim 7 days", "7 day esim japan", "esim japan
 * unlimited data 7_days"). japan-esim-10-days came back the same way on 1 Nov and climbed
 * to 8.2. Split: japan-esim-data-plans = how to size data in general, japan-esim-10-days =
 * ten days, this page = one week. "10 days" queries are sent to the 10-day page.
 *
 * Sources, all read 13 Dec 2026:
 *   - Simbye, Airalo, Sakura Mobile: data/esim-prices.json (daily job; a dry run of
 *     scripts/fetch-esim-prices.mjs on 13 Dec returned every plan unchanged).
 *   - Japan Wireless eSIM: www.japan-wireless.com/esim/choosePlan (plan data in the page):
 *     4G LTE 3 GB / 7 days US$7.70, 5 GB / 7 days US$10.30, 5G Unlimited 7 days US$28.28
 *     (¥4,868), 4G LTE Unlimited 7 days US$29.12.
 *   - Ubigi: cellulardata.ubigi.com plan pages: 5 GB / 15 days US$10, 10 GB / 7 days US$14,
 *     Unlimited / 8 days US$25 ("Full speed data up to 5GB daily", then 2 Mbps). Ubigi has no
 *     3 GB or 7-day unlimited plan for Japan (those URLs return 404).
 *   - Airalo unlimited: airalo.com help centre fair-usage page, "Full speed for the first 3 GB of
 *     data each day (up to 20 Mbps) — after that, lower speed (1 Mbps …)".
 *   - Klook: no price, as everywhere on the site (its product page refuses automated reads).
 * GB-per-day figures are the site's planning arithmetic, the same as japan-esim-10-days.
 * Nothing here is from use of the products.
 */
const ROUTE = "/guides/esim/japan-esim-7-days";
const TAG = pageTag(ROUTE);
const TRIP_DAYS = 7;
const CHECKED = "13 Dec 2026";
const CHECKED_ISO = "2026-12-13";

const TITLE = "Japan eSIM for 7 Days 2026: Best Plans & How Much Data";
const H1 = TITLE;

/** Cheapest plan from one provider valid for 7+ days whose allowance sits in [min, max]. */
function pick(id: EsimProviderId, min: number, max: number): EsimPlanRow | null {
  return (
    allEsimPlans
      .filter((p) => p.providerId === id && !p.unlimited && p.days >= TRIP_DAYS && p.days <= 30)
      .filter((p) => (p.gb ?? 0) >= min && (p.gb ?? 0) <= max)
      .sort((a, b) => a.priceUsd - b.priceUsd)[0] ?? null
  );
}
/** Cheapest unlimited plan from one provider that lasts the week. */
function pickUnl(id: EsimProviderId): EsimPlanRow | null {
  return (
    allEsimPlans
      .filter((p) => p.providerId === id && p.unlimited && p.days >= TRIP_DAYS)
      .sort((a, b) => a.days - b.days || a.priceUsd - b.priceUsd)[0] ?? null
  );
}

const s3 = pick("simbye", 3, 4);
const s5 = pick("simbye", 5, 9);
const s10 = pick("simbye", 10, 30);
const sUnl = pickUnl("simbye");
const a3 = pick("airalo", 3, 4);
const a5 = pick("airalo", 5, 9);
const a10 = pick("airalo", 10, 30);
const aUnl = pickUnl("airalo");
const k10 = pick("sakura", 10, 30);
const kUnl = pickUnl("sakura");

/** Japan Wireless eSIM, read 13 Dec 2026 on its plan page (lib/japan-wireless.ts has the 5G Unlimited list). */
const JW = {
  gb3: { label: "4G LTE 3 GB / 7 days", usd: 7.7 },
  gb5: { label: "4G LTE 5 GB / 7 days", usd: 10.3 },
  gb10: { label: "4G LTE 10 GB / 10 days", usd: 13.09 },
  unl: jwEsim5g(7),
};
/** Ubigi, read 13 Dec 2026 on cellulardata.ubigi.com. No affiliate link. */
const UBIGI = {
  gb5: { label: "5 GB / 15 days", usd: 10 },
  gb10: { label: "10 GB / 7 days", usd: 14 },
  unl: { label: "Unlimited / 8 days", usd: 25 },
  url: "https://cellulardata.ubigi.com/destinations/japan/",
};

const usd2 = (n: number) => `$${n.toFixed(2)}`;
const cell = (p: EsimPlanRow | null) => (p ? `${formatUsd(p.priceUsd)} (${p.name})` : "—");

/** The unlimited speed rules, each in the provider's own terms. */
const SPEED = {
  simbye: sUnl?.note ?? "2 GB/day at full speed, then unlimited at 1 Mbps",
  airalo: "3 GB a day at full speed (up to 20 Mbps), then 1 Mbps until the daily reset",
  jw: "5G on KDDI with no daily cap (fair-use management for extremely heavy use); hotspot 1 GB a day",
  ubigi: "5 GB a day at full speed, then 2 Mbps; resets every 24 hours",
  sakura: "Unlimited on the phone (au/KDDI); one hotspot allowance for the whole plan (6 GB on 7 days)",
};

type Row = {
  provider: string;
  gb3: string;
  gb5: string;
  gb10: string;
  unl: string;
  network: string;
  tethering: string;
  verdict?: boolean;
};

const rows: Row[] = [
  {
    provider: "Cheapest at each size",
    gb3: `Simbye ${cell(s3)}`,
    gb5: `Simbye ${cell(s5)}`,
    gb10: `Simbye ${cell(s10)}`,
    unl: `Simbye ${cell(sUnl)}`,
    network: "—",
    tethering: "—",
    verdict: true,
  },
  {
    provider: "Simbye",
    gb3: cell(s3),
    gb5: cell(s5),
    gb10: cell(s10),
    unl: cell(sUnl),
    network: getProvider("simbye").network,
    tethering: esimSpec("simbye").tetheringShort,
  },
  {
    provider: klookEsim.name,
    gb3: klookEsim.priceUnknownLabel,
    gb5: klookEsim.priceUnknownLabel,
    gb10: klookEsim.priceUnknownLabel,
    unl: klookEsim.priceUnknownLabel,
    network: klookEsim.specNetwork,
    tethering: klookEsim.specTethering,
  },
  {
    provider: "Japan Wireless eSIM",
    gb3: `${usd2(JW.gb3.usd)} (${JW.gb3.label})`,
    gb5: `${usd2(JW.gb5.usd)} (${JW.gb5.label})`,
    gb10: `${usd2(JW.gb10.usd)} (${JW.gb10.label})`,
    unl: JW.unl ? `${usd2(JW.unl.usd)} / ¥${JW.unl.yen.toLocaleString("en-US")} (5G Unlimited / 7 days)` : "—",
    network: "KDDI 5G, or NTT Docomo 4G LTE",
    tethering: "Unlimited: 1 GB/day hotspot",
  },
  {
    provider: "Airalo",
    gb3: cell(a3),
    gb5: cell(a5),
    gb10: cell(a10),
    unl: cell(aUnl),
    network: getProvider("airalo").network,
    tethering: esimSpec("airalo").tetheringShort,
  },
  {
    provider: "Ubigi",
    gb3: "—",
    gb5: `${usd2(UBIGI.gb5.usd)} (${UBIGI.gb5.label})`,
    gb10: `${usd2(UBIGI.gb10.usd)} (${UBIGI.gb10.label})`,
    unl: `${usd2(UBIGI.unl.usd)} (${UBIGI.unl.label})`,
    network: "KDDI, NTT Docomo, SoftBank",
    tethering: "Yes (data sharing allowed)",
  },
  {
    provider: "Sakura Mobile",
    gb3: "—",
    gb5: "—",
    gb10: k10 ? `${formatUsd(k10.priceUsd)} (${k10.name}, 3 GB/day)` : "—",
    unl: cell(kUnl),
    network: getProvider("sakura").network,
    tethering: esimSpec("sakura").tetheringShort,
  },
];

/** How much a week needs. Planning arithmetic, the same per-day figures as the 10-day page. */
const usage = [
  { use: "Maps, messaging, transit apps", perDay: "0.3–0.5 GB", week: "2–3.5 GB", buy: `3 GB — Simbye ${cell(s3)}` },
  { use: "Plus social media and photo uploads", perDay: "0.5–0.7 GB", week: "3.5–5 GB", buy: `5 GB — Simbye ${cell(s5)}` },
  { use: "Plus video calls or streaming on trains", perDay: "1–1.5 GB", week: "7–10.5 GB", buy: `10 GB — Simbye ${cell(s10)}` },
  { use: "Tethering a laptop, or daily HD video", perDay: "2 GB+", week: "14 GB+", buy: `Unlimited — Simbye ${cell(sUnl)} or Airalo ${cell(aUnl)}` },
];

const DESCRIPTION = `Japan eSIM for 7 days: 3–5 GB covers most one-week trips. Cheapest 5 GB: Simbye ${
  s5 ? formatUsd(s5.priceUsd) : "—"
}; unlimited from Simbye ${sUnl ? formatUsd(sUnl.priceUsd) : "—"}. Prices checked ${CHECKED}.`;

const faqItems = [
  {
    q: "How much data do you need for 7 days in Japan?",
    a: `3–5 GB for most one-week trips: maps, messaging and transit apps use about 0.3–0.5 GB a day (2–3.5 GB a week), and social media with photo uploads takes a week to about 5 GB. Video calls or streaming on trains push it to 7–10 GB, and a tethered laptop to 14 GB or more, which is where unlimited makes sense. The per-day figures are planning arithmetic, not a provider figure.`,
  },
  {
    q: "What is the cheapest 7-day eSIM for Japan?",
    a: `On ${CHECKED}, Simbye: ${cell(s3)} and ${cell(s5)}, both valid for longer than a week, and ${
      s5?.discountedUsd ? `${formatUsd(s5.discountedUsd)} for the 5 GB with code ${SIMBYE_DISCOUNT_CODE}` : `${SIMBYE_DISCOUNT_PERCENT}% less with code ${SIMBYE_DISCOUNT_CODE}`
    }. Airalo's 5 GB / 7 days is ${a5 ? formatUsd(a5.priceUsd) : "—"} and Japan Wireless's 4G LTE 5 GB / 7 days is ${usd2(JW.gb5.usd)}.`,
  },
  {
    q: "Is an unlimited eSIM worth it for one week?",
    a: `Only for heavy use. A week of unlimited costs ${sUnl ? formatUsd(sUnl.priceUsd) : "—"} at Simbye and ${aUnl ? formatUsd(aUnl.priceUsd) : "—"} at Airalo, against ${s10 ? formatUsd(s10.priceUsd) : "—"} for Simbye's 10 GB (${CHECKED}). None is full speed without limit: Simbye gives ${SPEED.simbye}; Airalo ${SPEED.airalo}; Ubigi ${SPEED.ubigi}. Japan Wireless's 5G Unlimited (${JW.unl ? usd2(JW.unl.usd) : "—"} for 7 days) states no daily cap.`,
  },
  {
    q: "7-day eSIM or pocket WiFi for a week in Japan?",
    a: "For one person with an eSIM-capable phone, an eSIM is cheaper and there is nothing to collect or return. A pocket WiFi makes sense for a group sharing one connection or for phones that cannot take an eSIM.",
  },
  {
    q: "Does a 7-day Japan eSIM include a phone number?",
    a: "No. Simbye, Airalo, Ubigi, Japan Wireless and the Klook eSIM are data only: no Japanese number, SMS or calls. Sakura Mobile sells a separate Voice + Data eSIM with a Japanese number.",
  },
];

const simbyeTop = simbyeTrackedUrl("r01-7day-table", TAG);
const simbyeBottom = simbyeTrackedUrl("r01-7day-bottom", TAG);

function BuyButtons({ placement, simbyeHref }: { placement: string; simbyeHref: string }) {
  return (
    <div className={buyStyles.buttons} data-placement={placement}>
      <a href={simbyeHref} className={buyStyles.buy} target="_blank" rel="sponsored nofollow noopener">
        Get Simbye for 7 days ({SIMBYE_DISCOUNT_PERCENT}% off with code) →
      </a>
      <KlookLink
        href={klookEsim.url}
        className={buyStyles.buySecondary}
        target="_blank"
        rel="sponsored nofollow noopener"
      >
        {klookEsim.ctaLabel}
      </KlookLink>
    </div>
  );
}

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanEsim7DaysPage({ updated }: { updated: PageUpdated }) {
  const sep = (
    <>
      <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
      <span className="sr-only"> / </span>
    </>
  );
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`https://www.japan-travel-kit.com${ROUTE}`} />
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com/" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: TITLE, item: `https://www.japan-travel-kit.com${ROUTE}` },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESCRIPTION, updated }),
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

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          {sep}
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          {sep}
          <Link href="/guides/esim" className={styles.breadLink}>eSIM &amp; SIM Cards</Link>
          {sep}
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Prices checked {CHECKED}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Every plan that lasts a one-week trip, by size and provider, and how many GB a week actually uses.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Valid for the whole week", "Unlimited speed rules from each provider"].map((t) => (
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
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links. We may earn a
            commission if you buy through them, at no extra cost to you. The table is ordered by the numbers, not by
            commission.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* The answer, first. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>
              Most people need 3–5 GB for a 7-day trip to Japan: maps and messaging use about 0.5 GB a day, so 3.5 GB
              a week, and photo uploads take it to about 5 GB.
            </strong>{" "}
            The cheapest Japan eSIM that lasts the week is Simbye: {cell(s3)}, or {cell(s5)}
            {s5?.discountedUsd ? ` (${formatUsd(s5.discountedUsd)} with code ${SIMBYE_DISCOUNT_CODE})` : ""}. For
            unlimited data, Simbye&apos;s {sUnl?.name ?? "Unlimited / 7 days"} is {sUnl ? formatUsd(sUnl.priceUsd) : "—"}{" "}
            and Airalo&apos;s is {aUnl ? formatUsd(aUnl.priceUsd) : "—"}; Airalo keeps full speed for 3 GB a day,
            Simbye for 2 GB (prices checked {CHECKED}).
          </p>
          <p className={styles.bodyText}>
            Going for longer? The{" "}
            <Link href="/guides/esim/japan-esim-10-days" className={tools.inlineLink}>Japan eSIM for 10 days</Link>{" "}
            and <Link href="/guides/esim/japan-esim-2-weeks" className={tools.inlineLink}>2 weeks</Link> pages filter
            plans by those lengths, and{" "}
            <Link href="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>Japan eSIM data plans</Link>{" "}
            compares every size by price per GB. For the network, daily speed cap, tethering and phone-number
            differences between providers, see the{" "}
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best eSIM for Japan 2026</Link>{" "}
            comparison. Ubigi, Saily, Jetpac and Nomad, which Reddit threads also name, are priced for 7 days on the{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>best eSIM for Japan on Reddit</Link>{" "}
            page.
          </p>
        </section>

        {/* Table 1 */}
        <section className={styles.bodySection} id="seven-day-plans">
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which 7-Day Japan eSIM Is Cheapest at Each Size?</h2>
          <p className={styles.bodyText}>
            Simbye is cheapest at every size on {CHECKED}, and its 3 GB, 5 GB and 10 GB plans run 15–30 days, so a
            late flight home does not cut them off.
          </p>
          <div className={styles.tableWrap} data-placement="r01-7day-table">
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th>3 GB</th>
                    <th>5 GB</th>
                    <th>10 GB or more</th>
                    <th>Unlimited (7+ days)</th>
                    <th>Network</th>
                    <th>Tethering</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.provider} style={r.verdict ? { fontWeight: 700 } : undefined}>
                      <td>{r.provider}</td>
                      <td>{r.gb3}</td>
                      <td>{r.gb5}</td>
                      <td>{r.gb10}</td>
                      <td>{r.unl}</td>
                      <td>{r.network}</td>
                      <td>{r.tethering}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
            Last checked: {CHECKED_ISO}. US dollars, each provider&apos;s list price; plans valid for at least 7 days.
            Sources:{" "}
            <a href={getProvider("simbye").sourceUrl} rel="nofollow noopener" target="_blank">simbye.com</a> (partner
            price feed), <a href={getProvider("airalo").sourceUrl} rel="nofollow noopener" target="_blank">airalo.com/japan-esim</a>,{" "}
            <a href={JW_ESIM_SRC} rel="nofollow noopener" target="_blank">japan-wireless.com/esim</a>,{" "}
            <a href={UBIGI.url} rel="nofollow noopener" target="_blank">cellulardata.ubigi.com</a>,{" "}
            <a href={getProvider("sakura").sourceUrl} rel="nofollow noopener" target="_blank">sakuramobile.jp</a>. Klook
            prices change by date, so open the listing for yours.
          </p>
          <BuyButtons placement="r01-7day-table" simbyeHref={simbyeTop} />
          <SimbyeOffer gb={5} />
          <p className={styles.bodyText} style={{ marginTop: "0.8rem" }}>
            How to apply the{" "}
            <Link href="/guides/esim/simbye-japan-review" className={tools.inlineLink}>Simbye discount code</Link>{" "}
            at checkout, and what it does not cover, is in the Simbye review.
          </p>
        </section>

        {/* Table 2 */}
        <section className={styles.bodySection} id="how-much-data">
          <span className={styles.sectionLabel}>Sizing</span>
          <h2 className={styles.sectionTitle}>How Much Data Do You Need for 7 Days in Japan?</h2>
          <p className={styles.bodyText}>
            3–5 GB for most travellers. Add video calls or streaming and a week needs 7–10 GB; tether a laptop and
            unlimited is the simpler buy.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>How you use your phone</th>
                    <th>Per day</th>
                    <th>7 days</th>
                    <th>Buy</th>
                  </tr>
                </thead>
                <tbody>
                  {usage.map((r) => (
                    <tr key={r.use}>
                      <td>{r.use}</td>
                      <td>{r.perDay}</td>
                      <td>{r.week}</td>
                      <td>{r.buy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
            Last checked: {CHECKED_ISO}. The per-day figures are planning arithmetic, not a provider figure; prices as
            in the table above. Most fixed plans can be topped up, so starting small is safe.
          </p>
        </section>

        <EsimDaysTable defaultDays={7} />

        {/* Unlimited */}
        <section className={styles.bodySection} id="unlimited">
          <span className={styles.sectionLabel}>Unlimited</span>
          <h2 className={styles.sectionTitle}>Is an Unlimited eSIM Worth It for One Week?</h2>
          <p className={styles.bodyText}>
            Only if you will use more than about 1.5 GB a day: a week of unlimited costs{" "}
            {sUnl ? formatUsd(sUnl.priceUsd) : "—"} (Simbye) against {s10 ? formatUsd(s10.priceUsd) : "—"} for 10 GB.
            &quot;Unlimited&quot; also means a daily full-speed allowance on most plans:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Price</th>
                    <th>Full speed, then</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700 }}>
                    <td>Cheapest: Simbye {sUnl?.name ?? ""}</td>
                    <td>{sUnl ? formatUsd(sUnl.priceUsd) : "—"}</td>
                    <td>{SPEED.simbye}</td>
                  </tr>
                  <tr>
                    <td>Airalo {aUnl?.name ?? ""}</td>
                    <td>{aUnl ? formatUsd(aUnl.priceUsd) : "—"}</td>
                    <td>{SPEED.airalo}</td>
                  </tr>
                  <tr>
                    <td>Ubigi {UBIGI.unl.label}</td>
                    <td>{usd2(UBIGI.unl.usd)}</td>
                    <td>{SPEED.ubigi}</td>
                  </tr>
                  <tr>
                    <td>Japan Wireless 5G Unlimited / 7 days</td>
                    <td>{JW.unl ? `${usd2(JW.unl.usd)} (¥${JW.unl.yen.toLocaleString("en-US")})` : "—"}</td>
                    <td>{SPEED.jw}</td>
                  </tr>
                  <tr>
                    <td>Sakura Mobile {kUnl?.name ?? ""}</td>
                    <td>{kUnl ? formatUsd(kUnl.priceUsd) : "—"}</td>
                    <td>{SPEED.sakura}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "0.75rem" }}>
            Last checked: {CHECKED_ISO}. Speed rules from each provider&apos;s own page: Simbye&apos;s plan feed,
            Airalo&apos;s fair-usage help page, Ubigi&apos;s Japan Unlimited 8 days page, Japan Wireless&apos;s plan
            page and Sakura Mobile&apos;s eSIM page.
          </p>
          <p className={styles.bodyText}>
            <strong>No daily cap on the phone itself:</strong> Japan Wireless&apos;s 5G Unlimited on KDDI is the one
            plan here without a daily full-speed allowance; its 7-day price with the JTK10 code and the 1 GB a day
            hotspot limit are in{" "}
            <Link href="/guides/esim/japan-wireless-esim-review" style={{ color: "var(--accent)" }}>Japan Wireless eSIM plans</Link>.{" "}
            <a href={JW_ESIM_PLANS_URL} target="_blank" rel={JW_REL} style={{ color: "var(--accent)", fontWeight: 600 }} data-placement="r01-7day-unlimited-jw">
              See Japan Wireless eSIM unlimited plans →
            </a>
            <JwCouponNote product="esim" inline />
          </p>
        </section>

        <section className={styles.bodySection} id="esim-or-pocket-wifi">
          <span className={styles.sectionLabel}>eSIM or WiFi</span>
          <h2 className={styles.sectionTitle}>7-Day eSIM or Pocket WiFi for a Week in Japan?</h2>
          <p className={styles.bodyText}>
            For one person with an eSIM-capable phone, the eSIM: {cell(s5)} for a week against a pocket WiFi rental
            you have to collect and post back. A pocket WiFi is the better buy for a family or group sharing one
            connection, or for a phone that cannot take an eSIM. The full comparison is in{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={tools.inlineLink}>pocket WiFi vs eSIM</Link>.
            If you decide to{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>rent a pocket WiFi</Link>, the
            7-day rates, device limits and airport pickup counters are compared company by company.
          </p>
          <JwPocketWifiLine placement="r05-jw-line-esim-7-days" />
        </section>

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

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>Ready for a Week in Japan?</h2>
          <p className={styles.bodyText}>
            {cell(s5)} covers a normal week; install it over Wi-Fi before you fly — Simbye&apos;s plan starts counting
            when it first connects in Japan. Setup steps:{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to set up an eSIM for Japan</Link>.
          </p>
          <BuyButtons placement="r01-7day-bottom" simbyeHref={simbyeBottom} />
        </section>

        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/esim/japan-esim-10-days", title: "Japan eSIM for 10 Days 2026: How Much Data (GB) You Need" },
              { href: "/guides/esim/japan-esim-2-weeks", title: "Japan eSIM for 2 Weeks (14 Days): Best Plans by Validity" },
              { href: "/guides/esim/japan-esim-data-plans", title: "Japan eSIM Data Plans Compared" },
              { href: "/guides/esim/cheapest-esim-japan", title: "Cheapest eSIM for Japan" },
              { href: "/guides/esim/japan-esim-unlimited", title: "Japan Unlimited eSIM" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{r.title}</p>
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
