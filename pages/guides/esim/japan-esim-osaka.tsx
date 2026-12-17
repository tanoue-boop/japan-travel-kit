import JwCouponNote from "../../../components/JwCouponNote";
import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import SimbyeOffer from "../../../components/SimbyeOffer";
import BookingEsimCard from "../../../components/BookingEsimCard";
import EsimRelatedCard from "../../../components/EsimRelatedCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import {
  formatUsd,
  getProvider,
  plansFor,
  pricesCheckedLabel,
  latestCheckedAt,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { jrHarukaUrl, klookEsim, osakaAmazingPass, type KlookSameDayCard } from "../../../lib/klook-links";
import { pocketWifi } from "../../../lib/pocket-wifi";
import { SIMBYE_JAPAN_DISCOUNT_URL } from "../../../lib/simbye";
import { JW_ESIM_PLANS_URL, JW_ESIM_SRC, JW_REL, jwEsim5g, jwEsimLabel } from "../../../lib/japan-wireless";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";

/**
 * Osaka eSIM, added 1 Dec 2026 (task-jtk-20261201-02); rebuilt 12 Dec 2026 (task jtk-20261212-R03).
 *
 * "esim osaka" (129 impressions, 23rd in GSC's 28 days) lands on the /guides/esim hub, not here.
 * This page owns the city query: the plan by trip length (3, 5, 7, 10 days), the Kansai (KIX)
 * and Itami (ITM) arrival, Kyoto and Nara, Osaka's free Wi-Fi and data for USJ. The hub keeps
 * Osaka to one table row and one link line (no Osaka heading there).
 *
 * Read on 12 Dec 2026 (node fetch, scripts in .r03tmp/):
 *   Simbye partner feed — Japan 3 GB / 15 days US$4.99, 5 GB / 30 days US$6.99, 10 GB / 30 days
 *     US$11.99, Unlimited 7 days US$19.99 and 15 days US$34.99 (list prices; 15% less with the
 *     code); unlimited 2 GB a day at full speed then 1 Mbps; NTT docomo, KDDI/au, SoftBank,
 *     Rakuten Mobile. Same as data/esim-prices.json, which the page reads.
 *   japan-wireless.com/esim/choosePlan — 5G Unlimited (KDDI) 3 days US$16.63, 5 days US$22.45,
 *     7 days US$28.28, 10 days US$36.60: unchanged from lib/japan-wireless.ts (10–11 Dec).
 *   povo.jp/osaka-esim/en/ — plan image price_add_en_202510.png unchanged (Unlimited 3 days
 *     ¥1,540, 24 hours ¥660, 6 hours ¥260, 2 hours ¥190; 15 GB / 15 days ¥2,630; 30 GB / 30 days
 *     ¥4,170); "Unlimited data … subject to throttling during network congestion"; promo code
 *     OSAKA2025 gives 24 hours of free data (promotion from 13 Apr 2025, end TBD, povo2.0 Data
 *     Only sign-ups). Its "Free Wi-Fi OpenRoaming" section points to ofw-oer.com.
 *   ofw-oer.com (Osaka Free Wi-Fi) — SSID Osaka_Free_Wi-Fi_OpenRoaming: no connection interval,
 *     no usage limit, one-time registration with a Google account, Apple ID or LINE ID and a
 *     profile download, then automatic connection; Osaka_Free_Wi-Fi / _New: connection resets
 *     every hour, no usage limit, email or SNS sign-in; spots mainly at sightseeing spots,
 *     stations and shopping facilities, still expanding.
 *   usj.co.jp (search index; the site is client-rendered) — from 5 Jan 2026 the official app is
 *     required to get Area Timed Entry Tickets and Standby Entry Tickets; the Studio Pass is
 *     registered in the app first.
 *   docomo.ne.jp/area, au.com/mobile/area, softbank.jp/mobile/network/area-map — coverage maps
 *     only; none publishes a speed for USJ, Dotonbori or Osaka Castle crowds.
 * Kept from 1 Dec 2026: Kansai and Itami SIM / free Wi-Fi listings (kansai-airport.or.jp,
 *   osaka-airport.co.jp), povo terms (data only, 18+, SMS-capable home number, 90 days).
 * Klook prices are not printed (Klook listing facts only, lib/klook-esim-facts.ts).
 */
const FACTS_CHECKED = "2026-12-12";
const AIRPORTS_CHECKED = "2026-12-01";
const pricesCheckedAt = pricesCheckedLabel();
const PRICES_ISO = (latestCheckedAt() ?? "").slice(0, 10);

const ROUTE = "/guides/esim/japan-esim-osaka";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const POVO_URL = "https://povo.jp/osaka-esim/en/";
const OFW_URL = "https://ofw-oer.com/";
const OFW_OR_URL = "https://ofw-oer.com/openroaming-general/";
const USJ_APP_URL = "https://www.usj.co.jp/web/en/us/enjoy/numbered-ticket/timed-entry-ticket";
const KIX_SIM_URL = "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim";
const KIX_WIFI_URL = "https://www.kansai-airport.or.jp/en/service/internet/free-wifi";
const ITM_SIM_URL = "https://www.osaka-airport.co.jp/en/service/internet/rental-wifi-sim";
const ITM_WIFI_URL = "https://www.osaka-airport.co.jp/en/service/internet/free-wifi";

/** Cheapest Simbye fixed-data plan lasting `days` with at least 1 GB a day. */
const simFixed = (days: number): EsimPlan | null =>
  plansFor("simbye").find((p) => !p.unlimited && p.days >= days && (p.gb ?? 0) >= days) ?? null;
/** Cheapest unlimited plan lasting `days` or more. */
const unlimitedFor = (id: EsimProviderId, days: number): EsimPlan | null =>
  plansFor(id).find((p) => p.unlimited && p.days >= days) ?? null;

const usd = (p: EsimPlan | null) => (p ? formatUsd(p.priceUsd) : "—");
const planLabel = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} (${p.name})` : "Not sold");

const S3 = simFixed(3);
const S5 = simFixed(5);
const S7 = simFixed(7);
const S_UNL = unlimitedFor("simbye", 7);
const JW3 = jwEsim5g(3);
const JW5 = jwEsim5g(5);
const jwUsd = (days: number) => {
  const p = jwEsim5g(days);
  return p ? `US$${p.usd.toFixed(2)}` : "—";
};
const WIFI = pocketWifi("ninja-wifi");
const WIFI_HOTEL = pocketWifi("hotel-delivery");

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>{label}</a>
);

/* ---------------------------------------------------------------- Table 1: by trip length */
type DaysRow = { days: number; simbye: string; klook: string; jw: string; povo: string };

const POVO_15 = "15 GB / 15 days ¥2,630 (unlimited only up to 3 days)";
const daysRows: DaysRow[] = [3, 5, 7, 10].map((d) => ({
  days: d,
  simbye: `${planLabel(simFixed(d))}; unlimited ${planLabel(unlimitedFor("simbye", d))}`,
  klook: "Price by date on Klook; unlimited plans 10 GB a day at full speed",
  jw: `${jwEsimLabel(jwEsim5g(d))}, 5G Unlimited`,
  povo:
    d === 3
      ? "Unlimited 3 days ¥1,540"
      : d === 10
        ? "15 GB / 15 days ¥2,630, or 30 GB / 30 days ¥4,170"
        : POVO_15,
}));

/* ---------------------------------------------------------------- Table 2: networks */
type Row = { name: string; allowance: string; network: string; number: string };

const rows: Row[] = [
  {
    name: "Simbye",
    allowance: "Fixed GB at full speed; unlimited plans 2 GB a day, then 1 Mbps",
    network: "docomo, au (KDDI), SoftBank, Rakuten Mobile",
    number: "No — data only",
  },
  {
    name: "Klook eSIM",
    allowance: "Unlimited plans 10 GB a day at full speed, then 128 kbps",
    network: "SoftBank 5G (per-day plans) / IIJ on docomo (total-data plans)",
    number: "No — data only",
  },
  {
    name: "Japan Wireless eSIM",
    allowance: "5G Unlimited: no daily cutoff (fair-usage policy for extreme use); hotspot 1 GB a day",
    network: "au (KDDI) for 5G; docomo for 4G LTE",
    number: "No — data only",
  },
  {
    name: "povo Osaka eSIM (KDDI)",
    allowance: "Unlimited toppings 2 hours to 3 days; throttling possible in congestion",
    network: "au (KDDI)",
    number: "No — no calls or SMS",
  },
  {
    name: "Airalo",
    allowance: `${planLabel(unlimitedFor("airalo", 7))} unlimited; 3 GB a day, then 1 Mbps`,
    network: getProvider("airalo").network,
    number: "No — data only",
  },
  {
    name: "Sakura Mobile",
    allowance: `${planLabel(unlimitedFor("sakura", 7))} unlimited (¥5,775 on its own site)`,
    network: "au (KDDI) unlimited; docomo 3 GB a day",
    number: "Yes, on its Voice + Data eSIM only",
  },
];

/* ---------------------------------------------------------------- Free Wi-Fi */
type WifiRow = { what: string; limit: string; how: string };
const wifiRows: WifiRow[] = [
  {
    what: "Bottom line",
    limit: "Useful at stations, sights and shops, not on trains, streets or USJ queues",
    how: "Keep an eSIM for the gaps; add OpenRoaming once for automatic hotspots",
  },
  {
    what: "Osaka_Free_Wi-Fi_OpenRoaming",
    limit: "No reconnection interval, no usage limit",
    how: "Register once (Google account, Apple ID or LINE ID) and download the profile; then it connects automatically",
  },
  {
    what: "Osaka_Free_Wi-Fi / Osaka_Free_Wi-Fi_New",
    limit: "Connection resets every hour; no usage limit",
    how: "Pick the network, accept the terms, sign in by email or SNS",
  },
  {
    what: "#AirportFreeWiFi-Kansai / -OsakaItami",
    limit: "Free in the terminals",
    how: "Enough to buy and install an eSIM on arrival",
  },
];

/* ---------------------------------------------------------------- Airports */
type AirportRow = { what: string; kix: string; itm: string };

const airportRows: AirportRow[] = [
  {
    what: "Bottom line",
    kix: "Install the eSIM at home; on landing turn the line on and data roaming for it",
    itm: "Same: nothing to collect at Itami",
  },
  {
    what: "Free Wi-Fi to buy or install an eSIM on arrival",
    kix: "Yes: “#AirportFreeWiFi-Kansai”",
    itm: "Yes, in all terminal areas: “#AirportFreeWiFi-OsakaItami”",
  },
  {
    what: "eSIM sold at the airport",
    kix: "None on the airport's listing (SIM cards and routers only)",
    itm: "None on the airport's listing",
  },
  {
    what: "SIM card vending machines (physical SIM)",
    kix: "T1 1F: GLOBAL WiFi North and JTB machines open 24 hours, plus Central and South; T2 1F: one GLOBAL WiFi machine",
    itm: "1F North and South terminals, open 24 hours",
  },
  {
    what: "Staffed counters",
    kix: "T1 1F: Sakura Mobile, Telecom Square, GLOBAL WiFi 06:00–23:00 (North 06:30–23:00); T2 1F: GLOBAL WiFi 07:00–21:30",
    itm: "GLOBAL WiFi Itami counter, 1F South, 10:00–19:00",
  },
  {
    what: "Pre-ordered Sakura Mobile eSIM QR code",
    kix: "Sakura Mobile counter, T1 1F, 06:00–23:00",
    itm: "No Sakura Mobile counter listed",
  },
];

/* ---------------------------------------------------------------- Same-day cards */
const osakaEsimSameDayCards: KlookSameDayCard[] = [
  {
    label: "JR HARUKA airport express ticket",
    kind: "Airport train",
    ctaLabel: "Check the HARUKA ticket →",
    url: jrHarukaUrl,
    why: "Kansai Airport to Tennoji, Shin-Osaka and Kyoto with no change — the first ride the eSIM's map will plan for you.",
  },
  {
    label: osakaAmazingPass.title,
    kind: "City pass",
    ctaLabel: "Check the Osaka Amazing Pass →",
    url: osakaAmazingPass.url,
    why: "Unlimited Osaka Metro and city buses plus entry to more than 40 sights, kept as a digital pass on the same phone.",
  },
];

/* ---------------------------------------------------------------- FAQ */
const faqItems = [
  {
    q: "What is the best eSIM for Osaka?",
    a: `Simbye for the lowest price: ${S3 ? `${formatUsd(S3.priceUsd)} for ${S3.name}` : "its 3 GB plan"} covers 3 days and ${S5 ? `${formatUsd(S5.priceUsd)} for ${S5.name}` : "its 5 GB plan"} covers 5 (prices checked ${pricesCheckedAt}). Japan Wireless 5G Unlimited (${jwUsd(3)} for 3 days, ${jwUsd(5)} for 5) has no daily cutoff, and KDDI's povo Osaka eSIM sells unlimited data for ¥1,540 for 3 days. Every one runs on Japan's national networks, so none is better in Osaka than elsewhere.`,
  },
  {
    q: "Can you buy an eSIM at Kansai Airport?",
    a: "Not from a machine or counter: Kansai Airport's listing sells physical SIM cards (Terminal 1 has SIM vending machines open 24 hours) and rental routers, not eSIMs. You can still buy one online on arrival over the free \"#AirportFreeWiFi-Kansai\" network, or collect a pre-ordered Sakura Mobile eSIM QR code at its Terminal 1 counter (06:00–23:00). Installing at home before you fly means data the moment you land.",
  },
  {
    q: "Does an Osaka eSIM work in Kyoto and Nara?",
    a: "Yes. A Japan eSIM runs on the national networks (docomo, au/KDDI, SoftBank), not a city network, so one plan covers Osaka, Kyoto, Nara, Kobe and the trains between them. povo's Osaka eSIM is an au line, and povo's terms limit the service to Japan, not to Osaka.",
  },
  {
    q: "Is free Wi-Fi in Osaka enough?",
    a: "Not on its own. Osaka Free Wi-Fi covers mainly sightseeing spots, stations and shopping facilities; its OpenRoaming network (Osaka_Free_Wi-Fi_OpenRoaming) has no time or usage limit after a one-time profile download, while the older Osaka_Free_Wi-Fi resets every hour. Between hotspots — on trains, in the street, in USJ queues — you need an eSIM.",
  },
  {
    q: "How much data do you need for USJ?",
    a: "Enough to keep the official USJ app online all day: from 5 January 2026 USJ requires the app to get Area Timed Entry Tickets (Super Nintendo World) and Standby Entry Tickets, after registering your Studio Pass in it. USJ publishes no data figure; a plan with about 1 GB a day, or povo's 24-hour unlimited topping at ¥660, covers a park day.",
  },
];

// 12 Dec 2026 (jtk-20261212-R03): "eSIM Osaka" first; title = H1 = article headline; breadcrumb "eSIM Osaka". 48 characters.
const TITLE = "eSIM Osaka 2026: Best Plans for KIX, USJ & Kyoto";
const H1 = TITLE;
const CRUMB = "eSIM Osaka";
const DESCRIPTION = `eSIM Osaka for 3–10 days: Simbye 3 GB ${usd(S3)}, Japan Wireless unlimited ${jwUsd(3)}, povo Osaka eSIM ¥1,540 for 3 days. KIX setup, Kyoto, free Wi-Fi, USJ.`;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

export default function JapanEsimOsakaPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={URL} />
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
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESCRIPTION, updated }),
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
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: CRUMB, item: URL },
              ],
            }),
          }}
        />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          {crumbSep}
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          {crumbSep}
          <Link href="/guides/esim" className={styles.breadLink}>eSIM &amp; SIM Cards</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>{CRUMB}</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            What 3, 5, 7 or 10 days of data cost in Osaka, how to be online when you land at Kansai or Itami, and
            whether free Wi-Fi and one plan cover USJ, Kyoto and Nara.
          </p>
          <div className={styles.heroBadges}>
            {[`Prices checked ${pricesCheckedAt}`, "KIX & Itami listings read", "Kyoto and Nara covered"].map((t) => (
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
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you buy through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Answer-first: the first body paragraph, not the hero line. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>
              For 3–5 days in Osaka, 3–5 GB covers maps, train apps and the USJ app: Simbye sells{" "}
              {S3 ? `${S3.name} for ${formatUsd(S3.priceUsd)}` : "3 GB"} and {S5 ? `${S5.name} for ${formatUsd(S5.priceUsd)}` : "5 GB"},
              KDDI&apos;s povo Osaka eSIM gives unlimited data for 3 days at ¥1,540, and Japan Wireless 5G Unlimited
              costs {jwEsimLabel(JW3)} for 3 days or {jwEsimLabel(JW5)} for 5 (each provider&apos;s own price, checked{" "}
              {FACTS_CHECKED}).
            </strong>{" "}
            Install the eSIM at home before you fly into Kansai (KIX) or Itami and it connects as soon as you switch off
            flight mode on landing — no airport counter, nothing to collect.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By trip length</span>
          <h2 className={styles.sectionTitle}>What Is the Best eSIM for Osaka?</h2>
          <p className={styles.bodyText}>
            <strong>Simbye has the lowest listed price for every length below; Japan Wireless is the unlimited plan with no daily
            cutoff; povo wins for a 3-day burst.</strong> Each cell is the cheapest plan that lasts the trip with at
            least 1 GB a day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Days in Osaka", "Simbye", "Klook eSIM", "Japan Wireless eSIM (unlimited)", "povo Osaka eSIM"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={4} style={{ fontSize: "0.86rem", fontWeight: 600 }}>
                      3–5 days → Simbye {usd(S3)}–{usd(S5)} or povo ¥1,540 (3 days unlimited); a week → Simbye{" "}
                      {usd(S7)} for 10 GB or {usd(S_UNL)} unlimited; no daily cap → Japan Wireless from {jwUsd(3)}
                    </td>
                  </tr>
                  {daysRows.map((r) => (
                    <tr key={r.days}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{r.days} days</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "190px" }}>{r.simbye}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "150px" }}>{r.klook}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "160px" }}>{r.jw}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "170px" }}>{r.povo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED}. Simbye list prices (15% less with the code below; tracked daily, latest{" "}
            {PRICES_ISO}); Japan Wireless prices in US$ and ¥ as its plan page lists them; povo in yen, tax included;
            Klook prices change by date. Official pages: {ext("https://simbye.com/products/esim-japan", "Simbye Japan")} ·{" "}
            {ext(JW_ESIM_SRC, "Japan Wireless eSIM plans")} · {ext(POVO_URL, "povo Osaka eSIM")}. What the{" "}
            <Link href="/guides/esim/simbye-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>Simbye discount code</Link>{" "}
            covers, and what it does not, is in the Simbye review.
          </p>

          <SimbyeOffer />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="osaka-days-table">
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye — 3 GB from {usd(S3)} →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
            <a href={JW_ESIM_PLANS_URL} className={styles.pickCta} target="_blank" rel={JW_REL}>
              Japan Wireless unlimited eSIM →
            </a>
          </div>
          <JwCouponNote product="esim" />

          <KlookSameDayCards
            heading="Book the Rest of Your Osaka Arrival"
            cards={osakaEsimSameDayCards}
            footnote={
              <>
                Planning the park day too? Tickets and Express Pass options are in{" "}
                <Link href="/guides/attractions/usj-tickets-express-pass" style={linkStyle}>USJ tickets and Express Pass</Link>,
                and the airport trains and buses in{" "}
                <Link href="/guides/transport/osaka-airport-transfer" style={linkStyle}>Kansai Airport to Osaka</Link>.
              </>
            }
          />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Networks</span>
          <h2 className={styles.sectionTitle}>Is docomo, au or SoftBank Better at USJ and Dotonbori?</h2>
          <p className={styles.bodyText}>
            <strong>No carrier publishes a figure that says so: docomo, au (KDDI) and SoftBank each publish a coverage
            map, not speeds in crowds at USJ, Dotonbori or Osaka Castle.</strong> povo itself warns that its unlimited
            data may be throttled during network congestion. An eSIM that lists several networks, such as Simbye, is
            the hedge; the daily full-speed allowance below matters more than the city.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["eSIM", "Daily allowance", "Network", "Japanese number"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={3} style={{ fontSize: "0.86rem", fontWeight: 600 }}>
                      Most networks → Simbye; no daily cutoff → Japan Wireless 5G; a Japanese phone number → Sakura Mobile
                    </td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.name}>
                      <td className={styles.tdProvider} style={{ minWidth: "140px" }}>{r.name}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "200px" }}>{r.allowance}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "150px" }}>{r.network}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "110px" }}>{r.number}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED} (Simbye, Japan Wireless, povo); Airalo and Sakura Mobile prices from their
            own sites, {PRICES_ISO}; Klook listing read {klookEsim.specsCheckedAt}. Coverage maps:{" "}
            {ext("https://www.docomo.ne.jp/area/", "docomo")} · {ext("https://www.au.com/mobile/area/", "au")} ·{" "}
            {ext("https://www.softbank.jp/mobile/network/area-map/", "SoftBank")}. Every provider at the same sizes is
            in the <Link href="/guides/esim/best-esim-japan" style={linkStyle}>best eSIM for Japan</Link> comparison;
            daily limits in <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>unlimited data eSIM for Japan</Link>;
            price per GB and per day for every plan in{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={linkStyle}>Japan eSIM cost</Link>.
          </p>
        </section>

        <BookingEsimCard lead="Landing in Osaka? Have the eSIM installed before you fly:" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>KIX & Itami</span>
          <h2 className={styles.sectionTitle}>Can You Buy an eSIM at Kansai Airport?</h2>
          <p className={styles.bodyText}>
            <strong>Not over a counter: Kansai Airport sells physical SIM cards and rental routers, not eSIMs.</strong>{" "}
            Terminal 1 has SIM vending machines on 1F (the GLOBAL WiFi North and JTB machines run 24 hours) and
            counters from 06:00 to 23:00; Itami has SIM machines in both terminals, open 24 hours. An eSIM can still be
            bought online on arrival over either airport&apos;s free Wi-Fi, but installing it at home means data the
            moment you switch off flight mode.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Kansai (KIX)", "Itami (ITM)"].map((h) => (
                      <th key={h || "what"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {airportRows.map((r, i) => (
                    <tr key={r.what}>
                      <td className={styles.tdProvider} style={{ minWidth: "150px" }}>{r.what}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "220px" }}>{i === 0 ? <strong>{r.kix}</strong> : r.kix}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "180px" }}>{i === 0 ? <strong>{r.itm}</strong> : r.itm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {AIRPORTS_CHECKED}. Official pages: {ext(KIX_SIM_URL, "Kansai Airport, Wi-Fi rental / SIM")} ·{" "}
            {ext(KIX_WIFI_URL, "Kansai Airport, free Wi-Fi")} · {ext(ITM_SIM_URL, "Itami Airport, WiFi router / SIM cards")} ·{" "}
            {ext(ITM_WIFI_URL, "Itami Airport, free Wi-Fi")}.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Setting it up so it works the moment you land:</strong>
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>At home, buy the plan and scan its QR code on Wi-Fi; leave the new line switched off.</li>
            <li>After landing at KIX or Itami, switch the eSIM line on and make it the mobile-data line.</li>
            <li>Turn on data roaming for the eSIM only, and leave your home line&apos;s roaming off.</li>
            <li>No signal? Join #AirportFreeWiFi-Kansai or #AirportFreeWiFi-OsakaItami and restart the phone.</li>
          </ol>
          <p className={styles.bodyText}>
            Screen by screen, that is in{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>how to set up an eSIM for Japan</Link>;
            every airport counter by terminal is in{" "}
            <Link href="/guides/esim/japan-airport-sim-cards#kansai" style={linkStyle}>Japan airport SIM cards</Link>.
          </p>
        </section>

        <section className={styles.bodySection} id="esim-kyoto">
          <span className={styles.sectionLabel}>eSIM Kyoto & Nara</span>
          <h2 className={styles.sectionTitle}>Does an Osaka eSIM Work in Kyoto and Nara?</h2>
          <p className={styles.bodyText}>
            <strong>Yes: the same plan covers Kyoto, Osaka, Nara, Kobe and the trains between them, so there is no
            separate &ldquo;Kyoto eSIM&rdquo; to buy.</strong> Travel eSIMs run on Japan&apos;s national networks
            (docomo, au/KDDI and SoftBank), not a city network, and povo&apos;s terms limit its Osaka eSIM to Japan,
            not to Osaka. Going on from the airport? The fares and times are in{" "}
            <Link href="/guides/transport/kansai-airport-to-kyoto" style={linkStyle}>Kansai Airport to Kyoto</Link>; a
            day-by-day plan is in the <Link href="/guides/attractions/kansai-5-day-itinerary" style={linkStyle}>Kansai 5-day itinerary</Link>.
            Flying into Haneda or Narita first? The same plan works there; the airport setup is in{" "}
            <Link href="/guides/esim/japan-esim-tokyo" style={linkStyle}>eSIM for Tokyo</Link>.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Free Wi-Fi</span>
          <h2 className={styles.sectionTitle}>Is Free Wi-Fi in Osaka Enough?</h2>
          <p className={styles.bodyText}>
            <strong>Not on its own: Osaka Free Wi-Fi covers mainly sightseeing spots, stations and shopping
            facilities, not the trains and streets between them.</strong> Its OpenRoaming network has no time or usage
            limit and reconnects automatically after a one-time profile download; KDDI&apos;s own Osaka eSIM page
            suggests using it alongside an eSIM rather than instead of one.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Network (SSID)", "Limits", "How to connect"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {wifiRows.map((r, i) => (
                    <tr key={r.what}>
                      <td className={styles.tdProvider} style={{ minWidth: "170px" }}>{r.what}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "170px" }}>{i === 0 ? <strong>{r.limit}</strong> : r.limit}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "220px" }}>{i === 0 ? <strong>{r.how}</strong> : r.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED}. Official pages: {ext(OFW_URL, "Osaka Free Wi-Fi")} ·{" "}
            {ext(OFW_OR_URL, "Osaka Free Wi-Fi OpenRoaming")} · {ext(POVO_URL, "povo Osaka eSIM")} (airport Wi-Fi: links
            in the Kansai Airport section above).
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Park day</span>
          <h2 className={styles.sectionTitle}>How Much Data Do You Need for USJ?</h2>
          <p className={styles.bodyText}>
            <strong>Enough to keep the official USJ app online all day: from 5 January 2026, USJ requires the app to get
            Area Timed Entry Tickets (Super Nintendo World) and Standby Entry Tickets.</strong> You register your Studio
            Pass in the app first, then book the area time inside the park. USJ publishes no data figure; a plan with
            about 1 GB a day, or povo&apos;s 24-hour unlimited topping at ¥660, covers a park day.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED} — {ext(USJ_APP_URL, "USJ, Area Timed Entry Tickets")}. The whole Osaka plan,
            USJ day included, is in the <Link href="/guides/attractions/osaka-3-day-itinerary" style={linkStyle}>Osaka 3-day itinerary</Link>;
            where to sleep near the park or Namba is in{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>where to stay in Osaka</Link>.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>KDDI&apos;s own</span>
          <h2 className={styles.sectionTitle}>Is povo&apos;s Osaka eSIM Worth It?</h2>
          <p className={styles.bodyText}>
            <strong>For a short, heavy-use stay, yes: unlimited data for ¥1,540 for 3 days or ¥660 for 24 hours.</strong>{" "}
            KDDI also sells 15 GB for 15 days at ¥2,630 and 30 GB for 30 days at ¥4,170 (tax included), on the au
            network, and the promo code OSAKA2025 adds 24 hours of free data for new povo2.0 Data Only sign-ups
            (promotion from 13 April 2025, end date to be announced). It has no calls or SMS, is for ages 18 and over,
            needs a home phone number that can receive SMS to sign up, and is not open to some countries, including
            mainland China; the account closes 90 days after activation, and without a data topping speed drops to
            128 kbps.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED} — {ext(POVO_URL, "povo, Osaka eSIM")} (plan table, promotion and terms) and{" "}
            {ext("https://povo.jp/osaka-esim/en/contractable-area/", "contractable area")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Router or eSIM</span>
          <h2 className={styles.sectionTitle}>Pocket WiFi or eSIM for Osaka?</h2>
          <p className={styles.bodyText}>
            <strong>An eSIM for one or two travellers; a pocket WiFi for a group sharing one connection.</strong> The
            eSIM has nothing to collect or return. On Klook, {WIFI.name} gives unlimited data on {WIFI.network} for up to{" "}
            {WIFI.maxDevices} devices and is {WIFI.logistics}; a hotel-delivery router takes up to{" "}
            {WIFI_HOTEL.maxDevices} devices and is {WIFI_HOTEL.logistics}, with Osaka in its delivery area. Kansai
            Airport also lists GLOBAL WiFi router pickup lockers in Terminal 1, and Itami a GLOBAL WiFi counter
            (10:00–19:00) and pickup lockers. Rental prices change by date, so open the listing for yours.
          </p>
          <p className={styles.bodyText} style={note}>
            Router facts from the Klook listings, read 19 Oct 2026; airport lockers and counters checked{" "}
            {AIRPORTS_CHECKED}. The full comparison is in{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={linkStyle}>pocket WiFi vs eSIM for Japan</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", flexWrap: "wrap", gap: "0.6rem" }}>
            <KlookLink href={WIFI.klookUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {WIFI.ctaText} →
            </KlookLink>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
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

        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <EsimRelatedCard href="/guides/esim/best-esim-japan">Best eSIM for Japan 2026: 6 Japan eSIMs Compared by Price</EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-airport-sim-cards">Narita &amp; Haneda Airport SIM Card 2026: Where to Buy &amp; Prices</EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-esim-unlimited">Unlimited Data eSIM for Japan 2026</EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/pocket-wifi-vs-esim-japan">Pocket WiFi vs eSIM for Japan (2026)</EsimRelatedCard>
            <EsimRelatedCard href="/guides/transport/osaka-airport-transfer">Kansai Airport to Osaka</EsimRelatedCard>
            <EsimRelatedCard href="/guides/attractions/osaka-3-day-itinerary">Osaka 3-Day Itinerary</EsimRelatedCard>
          </div>
        </section>

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Land in Osaka already online</h2>
            <p className={styles.ctaBannerDesc}>
              Install the eSIM at home, switch it on at KIX or Itami — the same plan works in Kyoto and Nara.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.ctaBannerBtn} target="_blank" rel="sponsored nofollow noopener">
                Get Simbye eSIM →
              </a>
              <KlookLink href={klookEsim.url} className={styles.ctaBannerBtn} target="_blank" rel="sponsored nofollow noopener">
                {klookEsim.ctaLabel}
              </KlookLink>
              <a href={JW_ESIM_PLANS_URL} className={styles.ctaBannerBtn} target="_blank" rel={JW_REL}>
                Japan Wireless eSIM →
              </a>
            </div>
            <JwCouponNote product="esim" />
          </div>
        </div>
      </div>
    </>
  );
}
