import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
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
import { klookEsim } from "../../../lib/klook-links";
import { KLOOK_ESIM_FROM } from "../../../lib/klook-esim-facts";
import { pocketWifi } from "../../../lib/pocket-wifi";
import { SIMBYE_JAPAN_DISCOUNT_URL } from "../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";

/**
 * Osaka eSIM, added 1 Dec 2026 (task-jtk-20261201-02).
 *
 * "esim osaka" (and "esim kyoto") landed on the /guides/esim hub, which answers the
 * getting-one steps and ranks for neither the steps nor the city. This page owns the city
 * query: which eSIM for Osaka, what it costs, the Kansai (KIX) and Itami (ITM) arrival, and
 * whether the same plan works in Kyoto and Nara.
 *
 * Prices of Simbye, eSIM Go, Airalo, Holafly and Sakura Mobile come from
 * data/esim-prices.json (each provider's own site, refreshed daily). Terms carried from
 * japan-esim-unlimited (read 27 Nov 2026): Simbye unlimited 2 GB a day then 1 Mbps; Klook
 * unlimited 10 GB a day then 128 kbps on SoftBank 5G; eSIM Go on KDDI / NTT Docomo. Klook
 * listing facts (from-price, networks) from lib/klook-esim-facts.ts (read 6 Nov 2026).
 *
 * Read on 1 Dec 2026 (node fetch):
 *   povo.jp/osaka-esim/en/ and its plan image price_add_en_202510.png — "Osaka eSIM" by
 *     KDDI on povo2.0: Unlimited 3 days ¥1,540, 24 hours ¥660, 6 hours ¥260, 2 hours ¥190;
 *     15 GB / 15 days ¥2,630; 30 GB / 30 days ¥4,170 (tax incl.); toppings on sale from
 *     13 Apr 2025, end date TBD. Data only (no voice, SMS or MNP), eSIM only, 18 and over,
 *     needs a home phone number that can receive SMS for two-step verification; account
 *     ends 90 days after activation; without a topping, 128 kbps; service only in Japan.
 *     Contractable by country code of that phone number (contractable-area page); mainland
 *     China and nine other countries not accepted.
 *   kansai-airport.or.jp/en/service/internet/rental-wifi-sim — T1 1F: GLOBAL WiFi North and
 *     JTB SIM card vending machines open 24 hours, GLOBAL WiFi Central / South / pickup-locker
 *     machines; Sakura Mobile, Telecom Square and GLOBAL WiFi Central counters 06:00–23:00,
 *     GLOBAL WiFi North 06:30–23:00. T2 1F: GLOBAL WiFi SIM machine; departure gate counter
 *     07:00–21:30. SIM cards and routers are listed; no eSIM.
 *   kansai-airport.or.jp/en/service/internet/free-wifi — free, SSID "#AirportFreeWiFi-Kansai".
 *   osaka-airport.co.jp/en/service/internet/rental-wifi-sim — 1F North and South SIM card
 *     vending machines open 24 hours; GLOBAL WiFi Itami counter 1F South 10:00–19:00; router
 *     pickup lockers 1F South.
 *   osaka-airport.co.jp/en/service/internet/free-wifi — free in all terminal areas, SSID
 *     "#AirportFreeWiFi-OsakaItami".
 * No provider publishes a speed figure for crowds at Universal Studios Japan or Dotonbori, so
 * the table has no such column. Pocket WiFi facts are the Klook listings in lib/pocket-wifi.ts
 * (read 19 Oct 2026); no rental price is printed here.
 */
const FACTS_CHECKED = "2026-12-01";
const pricesCheckedAt = pricesCheckedLabel();
const PRICES_ISO = (latestCheckedAt() ?? "").slice(0, 10);

const ROUTE = "/guides/esim/japan-esim-osaka";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const POVO_URL = "https://povo.jp/osaka-esim/en/";
const KIX_SIM_URL = "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim";
const KIX_WIFI_URL = "https://www.kansai-airport.or.jp/en/service/internet/free-wifi";
const ITM_SIM_URL = "https://www.osaka-airport.co.jp/en/service/internet/rental-wifi-sim";
const ITM_WIFI_URL = "https://www.osaka-airport.co.jp/en/service/internet/free-wifi";

/** The cheapest plan covering 7 days or more with 10 GB or more (fixed data). */
const week10 = (id: EsimProviderId): EsimPlan | null =>
  plansFor(id).find((p) => !p.unlimited && p.days >= 7 && (p.gb ?? 0) >= 10) ?? null;
/** The cheapest unlimited plan covering 7 days or more. */
const week7Unlimited = (id: EsimProviderId): EsimPlan | null =>
  plansFor(id).find((p) => p.unlimited && p.days >= 7) ?? null;

const usd = (p: EsimPlan | null) => (p ? formatUsd(p.priceUsd) : "—");
const planLabel = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} (${p.name})` : "Not sold");

const S10 = week10("simbye");
const S_UNL = week7Unlimited("simbye");
const WIFI = pocketWifi("ninja-wifi");
const WIFI_HOTEL = pocketWifi("hotel-delivery");

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>{label}</a>
);

type Row = {
  name: string;
  week10: string;
  unlimited: string;
  network: string;
  number: string;
  buy: "simbye" | "klook" | "sakura" | "airalo" | "esimgo" | "povo" | null;
};

const rows: Row[] = [
  {
    name: "Simbye — cheapest for a week",
    week10: planLabel(S10),
    unlimited: `${planLabel(S_UNL)}; 2 GB a day at full speed, then 1 Mbps`,
    network: "docomo, au (KDDI), SoftBank, Rakuten Mobile",
    number: "No — data only",
    buy: "simbye",
  },
  {
    name: "Klook eSIM",
    week10: `From ${KLOOK_ESIM_FROM} before you pick days and data; price by date`,
    unlimited: "By date on Klook; 10 GB a day at full speed, then 128 kbps",
    network: "SoftBank 5G (per-day plans) / IIJ on docomo (total-data plans)",
    number: "No — data only",
    buy: "klook",
  },
  {
    name: "eSIM Go",
    week10: planLabel(week10("esimgo")),
    unlimited: `${planLabel(week7Unlimited("esimgo"))}; 1 GB per 24 h at full speed`,
    network: "au (KDDI) / docomo",
    number: "No — data only",
    buy: "esimgo",
  },
  {
    name: "Airalo",
    week10: planLabel(week10("airalo")),
    unlimited: `${planLabel(week7Unlimited("airalo"))}; 3 GB a day at full speed, then 1 Mbps`,
    network: getProvider("airalo").network,
    number: "No — data only",
    buy: "airalo",
  },
  {
    name: "povo Osaka eSIM (KDDI)",
    week10: "No 7-day plan: 15 GB / 15 days ¥2,630; 30 GB / 30 days ¥4,170",
    unlimited: "No 7-day plan: ¥1,540 for 3 days, ¥660 for 24 hours",
    network: "au (KDDI)",
    number: "No — no calls or SMS",
    buy: "povo",
  },
  {
    name: "Holafly",
    week10: "Unlimited plans only",
    unlimited: planLabel(week7Unlimited("holafly")),
    network: getProvider("holafly").network,
    number: "No — data only",
    buy: null,
  },
  {
    name: "Sakura Mobile",
    week10: "3 GB a day plans (docomo) instead",
    unlimited: `${planLabel(week7Unlimited("sakura"))} (¥5,775 on its own site); no daily cap on the phone`,
    network: "au (KDDI) unlimited; docomo 3 GB a day",
    number: "Yes, on its Voice + Data eSIM only",
    buy: "sakura",
  },
];

function BuyLink({ buy }: { buy: Row["buy"] }) {
  const rel = "sponsored nofollow noopener";
  if (buy === "simbye") return <a href={SIMBYE_JAPAN_DISCOUNT_URL} target="_blank" rel={rel} style={linkStyle}>Get Simbye →</a>;
  if (buy === "klook") return <KlookLink href={klookEsim.url} target="_blank" rel={rel} style={linkStyle}>Klook eSIM →</KlookLink>;
  if (buy === "sakura") return <a href={getProvider("sakura").affiliateUrl} target="_blank" rel={rel} style={linkStyle}>Sakura Mobile →</a>;
  if (buy === "airalo") return <a href={getProvider("airalo").affiliateUrl} target="_blank" rel={rel} style={linkStyle}>Get Airalo →</a>;
  if (buy === "esimgo") return <a href={getProvider("esimgo").affiliateUrl} target="_blank" rel={rel} style={linkStyle}>Get eSIM Go →</a>;
  if (buy === "povo") return <a href={POVO_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>povo site →</a>;
  return <span style={{ color: "var(--text-muted)" }}>No link</span>;
}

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

const faqItems = [
  {
    q: "Which eSIM is best for Osaka?",
    a: `Simbye for most trips: ${S10 ? `${formatUsd(S10.priceUsd)} for ${S10.name}` : "its 10 GB plan"} covers a week, and ${S_UNL ? `${formatUsd(S_UNL.priceUsd)} buys ${S_UNL.name}` : "its unlimited plan is the cheapest for 7 days"} (prices checked ${pricesCheckedAt}). Klook eSIM suits you if your Osaka tickets are on Klook, and KDDI's povo Osaka eSIM sells unlimited data for ¥1,540 for 3 days. All of them run on Japan's national networks, so no plan is better in Osaka than elsewhere.`,
  },
  {
    q: "Can I buy an eSIM at Kansai Airport?",
    a: "Not from a machine or counter: Kansai Airport's listing sells physical SIM cards (Terminal 1 has two SIM vending machines open 24 hours) and rental routers, not eSIMs. You can still buy an eSIM online on arrival over the free \"#AirportFreeWiFi-Kansai\" network, or collect a pre-ordered Sakura Mobile eSIM QR code at its Terminal 1 counter (06:00–23:00). Buying before you fly means data the moment you land.",
  },
  {
    q: "Which eSIM should I get for Kyoto? Does the Osaka one work there?",
    a: "The same one: a Japan eSIM runs on the national networks (docomo, au/KDDI, SoftBank), not a city network, so one plan covers Osaka, Kyoto, Nara and the trains between them. povo's Osaka eSIM is also an au line, and povo's terms limit the service to Japan, not to Osaka.",
  },
  {
    q: "Pocket WiFi or eSIM for Osaka?",
    a: `An eSIM for one or two people with eSIM-capable phones: nothing to collect or return. A pocket WiFi for a group sharing one connection: Klook's Ninja WiFi (unlimited, SoftBank, up to ${WIFI.maxDevices} devices) is collected and returned at an airport counter, and a hotel-delivery router (up to ${WIFI_HOTEL.maxDevices} devices) delivers in Osaka and goes back by post.`,
  },
  {
    q: "Is povo's Osaka eSIM worth it?",
    a: "For a short Osaka stay with heavy use, yes: unlimited data for ¥1,540 for 3 days or ¥660 for 24 hours, 15 GB for 15 days at ¥2,630, on au (KDDI). It has no calls or SMS, is for ages 18 and over, needs a home phone number that can receive SMS to sign up, and is not open to some countries, including mainland China. The account closes 90 days after activation.",
  },
];

// 5 Dec 2026 (jtk-20261205-R05): title starts with the query "eSIM Osaka" ("esim osaka" landed on the
// /guides/esim hub at 24th); "esim kyoto" is answered here too (#esim-kyoto). 52 characters.
const TITLE = "eSIM Osaka & Kyoto 2026: Cheapest Plans & KIX Setup";
const H1 = "eSIM Osaka & Kyoto (2026): Cheapest Plans and Kansai Airport Setup";
const DESCRIPTION = `eSIM Osaka: 10 GB for a week from ${usd(S10)}, unlimited from ${usd(S_UNL)}, povo Osaka eSIM ¥1,540 for 3 days. eSIM Kyoto: the same plan. KIX and Itami setup.`;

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
                { "@type": "ListItem", position: 4, name: "Osaka eSIM", item: URL },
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
          <span className={styles.breadCurrent}>Osaka eSIM</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            eSIM Osaka &amp; Kyoto (2026): <br />Cheapest Plans and Kansai Airport Setup
          </h1>
          <p className={styles.heroSubtitle}>
            Which travel eSIM to use in Osaka, what a week costs, KDDI&apos;s own Osaka eSIM, and what Kansai and Itami
            airports offer when you land.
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
              The cheapest eSIM for Osaka is Simbye: {S10 ? `${formatUsd(S10.priceUsd)} for ${S10.name}` : "its 10 GB plan"}{" "}
              covers a 7-day trip, and {S_UNL ? `${S_UNL.name} costs ${formatUsd(S_UNL.priceUsd)}` : "its 7-day unlimited plan is the cheapest"}.
            </strong>{" "}
            KDDI&apos;s own povo Osaka eSIM sells unlimited data for ¥1,540 for 3 days or 15 GB for 15 days at ¥2,630
            (prices checked {pricesCheckedAt}; povo read {FACTS_CHECKED}). For an eSIM in Kyoto, the same plan works:
            Japan eSIMs run on the national networks, so there is no separate Kyoto eSIM. Install the eSIM at home before you fly,
            then after landing at Kansai (KIX) or Itami (ITM) switch the line on and turn on data roaming for it; both
            airports have free Wi-Fi if you still need to buy one.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="osaka-answer">
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye — 10 GB a week from {usd(S10)} →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compared</span>
          <h2 className={styles.sectionTitle}>Which eSIM Is Best for Osaka?</h2>
          <p className={styles.bodyText}>
            <strong>Simbye for the lowest price, Klook eSIM if your Osaka tickets are on Klook.</strong> Every eSIM
            below runs on one or more of Japan&apos;s national networks, so the choice comes down to price, daily
            full-speed allowance and whether you need a phone number.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["eSIM", "7+ days, 10 GB+", "7 days unlimited", "Network", "Japanese number", "Buy"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} style={{ fontSize: "0.86rem", color: "var(--text)", fontWeight: 600 }}>
                      Bottom line: a week in Osaka → Simbye ({usd(S10)} for 10 GB, {usd(S_UNL)} unlimited); 3 days of
                      heavy use → povo Osaka eSIM (¥1,540 unlimited); a Japanese phone number → Sakura Mobile.
                    </td>
                  </tr>
                  {rows.map((r, i) => (
                    <tr key={r.name}>
                      <td className={styles.tdProvider} style={{ minWidth: "140px" }}>{i === 0 ? <strong>{r.name}</strong> : r.name}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "150px" }}>{r.week10}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "170px" }}>{r.unlimited}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "130px" }}>{r.network}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "110px" }}>{r.number}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "100px" }}><BuyLink buy={r.buy} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED} (povo Osaka eSIM prices and terms); prices of Simbye, eSIM Go, Airalo,
            Holafly and Sakura Mobile from each provider&apos;s own site, {PRICES_ISO}; daily allowances and networks
            as read 27 Nov 2026; Klook listing read {klookEsim.specsCheckedAt}. Official pages:{" "}
            {ext(POVO_URL, "povo Osaka eSIM")} · {ext("https://simbye.com/products/esim-japan", "Simbye Japan")} ·{" "}
            {ext(getProvider("esimgo").sourceUrl, "eSIM Go (Breeze) Japan")} ·{" "}
            {ext(getProvider("airalo").sourceUrl, "Airalo Japan")} ·{" "}
            {ext(getProvider("holafly").sourceUrl, "Holafly Japan")} ·{" "}
            {ext("https://www.sakuramobile.jp/travel/esim/", "Sakura Mobile travel eSIM")}. Holafly has no link on this
            site.
          </p>

          <SimbyeOffer />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", flexWrap: "wrap", gap: "0.6rem" }}>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye eSIM →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Every provider at the same sizes, with tethering and support, is in the{" "}
            <Link href="/guides/esim/best-esim-japan" style={linkStyle}>best eSIM for Japan</Link> comparison; the
            unlimited plans&apos; daily limits are in{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>unlimited data eSIM for Japan</Link>.
          </p>
        </section>

        <BookingEsimCard lead="Landing in Osaka? Have the eSIM installed before you fly:" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>KIX & Itami</span>
          <h2 className={styles.sectionTitle}>Can I Buy an eSIM at Kansai Airport?</h2>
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
            Last checked: {FACTS_CHECKED}. Official pages: {ext(KIX_SIM_URL, "Kansai Airport, Wi-Fi rental / SIM")} ·{" "}
            {ext(KIX_WIFI_URL, "Kansai Airport, free Wi-Fi")} · {ext(ITM_SIM_URL, "Itami Airport, WiFi router / SIM cards")} ·{" "}
            {ext(ITM_WIFI_URL, "Itami Airport, free Wi-Fi")}.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Setting it up before you land:</strong> buy the plan, scan the QR code at home on Wi-Fi and leave
            the line off. After landing at KIX or Itami, switch the eSIM on, make it the mobile-data line
            and turn on data roaming for it only. Screen by screen, that is in{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>how to set up an eSIM for Japan</Link>;
            every airport counter by terminal, Narita and Haneda included, is in{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" style={linkStyle}>Japan airport SIM cards</Link>. From
            the airport into the city, see{" "}
            <Link href="/guides/transport/osaka-airport-transfer" style={linkStyle}>Kansai Airport to Osaka</Link>.
          </p>
        </section>

        <section className={styles.bodySection} id="esim-kyoto">
          <span className={styles.sectionLabel}>eSIM Kyoto & Nara</span>
          <h2 className={styles.sectionTitle}>Which eSIM Should I Get for Kyoto? Does the Osaka Plan Work There?</h2>
          <p className={styles.bodyText}>
            <strong>The same one as for Osaka: Simbye at {usd(S10)} for 10 GB over a week covers Kyoto, Osaka, Nara and
            the trains between them.</strong> Travel eSIMs
            run on Japan&apos;s national networks (docomo, au/KDDI and SoftBank), not on a city network, so there is no
            separate &ldquo;Kyoto eSIM&rdquo; to buy. povo&apos;s Osaka eSIM is an au line too, and povo&apos;s terms
            limit the service to Japan, not to Osaka. Going on from Kansai Airport to Kyoto? The fares and
            times are in{" "}
            <Link href="/guides/transport/kansai-airport-to-kyoto" style={linkStyle}>Kansai Airport to Kyoto</Link>.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>KDDI&apos;s own</span>
          <h2 className={styles.sectionTitle}>Is povo&apos;s Osaka eSIM Worth It?</h2>
          <p className={styles.bodyText}>
            <strong>For a short, heavy-use stay, yes: unlimited data for ¥1,540 for 3 days or ¥660 for 24 hours.</strong>{" "}
            KDDI also sells 15 GB for 15 days at ¥2,630 and 30 GB for 30 days at ¥4,170 (tax included), on the au
            network. It has no calls or SMS, is for ages 18 and over, needs a home phone number that can receive SMS
            to sign up, and is not open to some countries, including mainland China; the account closes 90 days after
            activation, and without a data topping speed drops to 128 kbps. It sells no 7-day plan, so for a week
            compare its 15 GB price with the 10 GB and unlimited weeks in the table above.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED} — {ext(POVO_URL, "povo, Osaka eSIM")} (plan table and terms) and{" "}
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
            {FACTS_CHECKED}. The full comparison is in{" "}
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
