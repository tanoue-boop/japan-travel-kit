import Head from "next/head";
import Link from "next/link";
import EsimQuickLine from "../../../components/EsimQuickLine";
import KlookLink from "../../../components/KlookLink";
import SimbyeOffer from "../../../components/SimbyeOffer";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import { allEsimPlans, getProvider, plansFor, pricesCheckedLabel, siteCheapestFrom, type EsimPlanRow } from "../../../lib/esim-prices";
import esimRaw from "../../../data/esim-prices.json";
import { formatUsd } from "../../../lib/esim-prices";
import { jrHarukaUrl, keiseiSkylinerUrl, klookAirportPickupSim, klookEsim, nankaiRapitUrl, naritaExpressRoundTripUrl } from "../../../lib/klook-links";
import { pocketWifi } from "../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../lib/structured-data";
import { EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Restored 6 Nov 2026 (jtk-20261106-A20); rebuilt 13 Nov 2026 (jtk-20261113-R05) for
 * "esim japan airport" / "sim card japan airport" (411 impressions, position 21 in the 28 days
 * to 12 Nov). This page answers "buy or collect at the airport"; best-esim-japan is the
 * all-provider comparison and is linked, not repeated.
 *
 * Every counter, vending machine, floor and hour below is from the airport's own listing:
 *   narita-airport.jp/en/service/internet/rental/                carries no update date
 *   tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html
 *   kansai-airport.or.jp/en/service/internet/rental-wifi-sim
 * Sakura Mobile's prices are off sakuramobile.jp/travel/, its pickup counters and hours off
 * sakuramobile.jp/travel/pickup-return/. Free WiFi: tokyo-haneda.com wireless_lan.html and
 * kansai-airport.or.jp/en/service/internet/free-wifi (Narita's English site has no WiFi page
 * at a stable URL, so Narita is not named for it). All checked 13 Nov 2026.
 *
 * Changes from the 6 Nov reading: Haneda now lists AnyFone JAPAN SIM vending machines in
 * Terminals 1 and 2 (05:00–24:00); its Terminal 3 Mobile Center 2F opens 06:30, not 06:00.
 * Vending-machine prices are published on none of the airport pages, so none is printed.
 *
 * Re-read 20 Nov 2026 (jtk-20261120-R05) for "sim card at Narita / Haneda airport" and
 * "eSIM at Japan airports". Narita T1 now also lists JAL ABC on North Wing 1F (06:30 to 1 hour
 * after the last international arrival); Kansai T1 lists a fifth GLOBAL WiFi SIM machine at its
 * pickup lockers and a North counter opening 06:30. Added New Chitose and Fukuoka from:
 *   hokkaido-airports.com/en/new-chitose/service/internet-fax-copy/sim-card/  (no prices; no floors)
 *   fukuoka-airport.jp/en/service/{globalwifi-sim-intl,globalsim-for-japan-intl,journey-sim,
 *     og-wifi-intl,telecomsquare-intl}.html
 * The Global WiFi machine page at Fukuoka says "24/7" in its text but lists 05:00～22:40 as its
 * hours; the listed hours are used. Sakura Mobile prices (SIM ¥3,850, eSIM ¥1,375 tax incl.) and
 * pickup counters unchanged on 20 Nov.
 *
 * Re-read 28 Nov 2026 (jtk-20261128-R05). Narita's listing now also names departure-floor
 * counters: T1 4F (XCom Global, J WiFi & Mobile, Telecomsquare, JAL ABC, North and South Wings)
 * and T2 3F (J WiFi & Mobile, Telecomsquare, JAL ABC), all 07:00–21:00; T3's J WiFi & Mobile adds
 * "smart pickup" 06:00–20:30. Haneda and Kansai unchanged. Sakura Mobile unchanged (SIM ¥3,850,
 * eSIM ¥1,375). Airport-side prices for the size-for-size table come from AnyFone JAPAN's own
 * price list for its airport stores and vending machines, tax included:
 *   anyfone.jp/en/pages/japan-physical-sim  (not sold online; Narita T1/T2, Haneda T1/T2/T3,
 *   Chubu, New Chitose). eSIM side: data/esim-prices.json, converted at its tracker ECB rate.
 *
 * Re-read 6 Dec 2026 (jtk-20261206-R03, "narita airport sim card" / "haneda airport sim card").
 * Narita and Kansai listings unchanged. Haneda now lists "eSIM GATE / eSIM vending machine at
 * Haneda Airport Terminal 3", 2F Arrival Lobby, 24 hours (no price on the listing), so T3 is no
 * longer "no machine" and Haneda joins New Chitose and Fukuoka as an airport that names an eSIM
 * sale. Sakura Mobile (SIM ¥3,850, eSIM ¥1,375, pickup counters) and AnyFone JAPAN (from ¥3,300)
 * unchanged. The airport table now leads the page, one row per terminal with a yes/no machine
 * column; the Klook airport-pickup SIM (activity 28305) sits under it next to the eSIM buttons.
 */
const CHECKED = "6 Dec 2026";
const CHECKED_ISO = "2026-12-06";
const ANYFONE_URL = "https://anyfone.jp/en/pages/japan-physical-sim";
const ROUTE = "/guides/esim/japan-airport-sim-cards";
const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";

const pricesCheckedAt = pricesCheckedLabel();
const ESIM_FROM = siteCheapestFrom();
const SIMBYE_URL = getProvider("simbye").affiliateUrl;
const SIMBYE_FIXED = plansFor("simbye").filter((p) => !p.unlimited);
const WIFI = pocketWifi("ninja-wifi");

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const SOURCES = [
  { label: "Narita", href: "https://www.narita-airport.jp/en/service/internet/rental/" },
  { label: "Haneda", href: "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html" },
  { label: "Kansai", href: "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim" },
];

type AirportRow = { airport: string; terminal: string; vending: string; counters: string; hours: string };

const airportRows: AirportRow[] = [
  {
    airport: "Narita (NRT)",
    terminal: "Terminal 1",
    vending: "Yes: GPA SIM machines, 1F Central Building and 1F South Wing (no hours listed)",
    counters: "AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile, XCom Global, Telecomsquare (1F Central Building); JAL ABC (1F North Wing and South Wing); Rakuten Mobile (4F Central); XCom Global, J WiFi & Mobile, Telecomsquare, JAL ABC (4F departures, North and South Wings)",
    hours: "Most 07:00–21:00; Rakuten Mobile 08:00–20:00; JAL ABC 1F 06:30 to 1 hour after the last international arrival",
  },
  {
    airport: "Narita (NRT)",
    terminal: "Terminal 2",
    vending: "Yes: 6 GPA SIM machines, 2 on 1F Main Building and 4 on 2F before customs",
    counters: "AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile, JAL ABC (1F); XCom Global, Telecomsquare (B1F); J WiFi & Mobile, Telecomsquare, JAL ABC (3F departures)",
    hours: "Most 07:00–21:00; JAL ABC 1F 06:30 to 1 hour after the last international arrival",
  },
  {
    airport: "Narita (NRT)",
    terminal: "Terminal 3",
    vending: "Yes: GPA SIM machine, 1F",
    counters: "J WiFi & Mobile, 1F",
    hours: "07:00–21:00 (smart pickup 06:00–20:30)",
  },
  {
    airport: "Haneda (HND)",
    terminal: "Terminal 1",
    vending: "Yes: AnyFone JAPAN SIM machine, B1F Marketplace (North)",
    counters: "None selling SIMs listed (WiFiBOX router rental, 2F)",
    hours: "Vending 05:00–24:00",
  },
  {
    airport: "Haneda (HND)",
    terminal: "Terminal 2",
    vending: "Yes: AnyFone JAPAN SIM machine, B1F Terminal Lobby (North)",
    counters: "J WiFi & Mobile / GLOBAL WiFi (2F international arrivals); Mobile Center (3F international departures)",
    hours: "Vending 05:00–24:00; GLOBAL WiFi 05:45–23:00; Mobile Center 07:00–22:00",
  },
  {
    airport: "Haneda (HND)",
    terminal: "Terminal 3 (international)",
    vending: "eSIM only: eSIM GATE eSIM vending machine, 2F Arrival Lobby (no SIM-card machine listed)",
    counters: "AnyFone JAPAN (2F arrivals, prepaid SIM); Mobile Center (2F arrivals, 3F departures); XCom Global (3F)",
    hours: "eSIM GATE 24 hours; AnyFone prepaid SIM 06:00–23:00; Mobile Center 06:30–23:00; XCom 06:30–22:30",
  },
  {
    airport: "Kansai (KIX)",
    terminal: "Terminal 1",
    vending: "Yes: 5 SIM machines on 1F; GLOBAL WiFi North and JTB open 24 hours, plus GLOBAL WiFi Central, South and pickup-locker machines",
    counters: "Sakura Mobile, Telecom Square, GLOBAL WiFi Central and North (1F)",
    hours: "Vending 24 hours (North, JTB); Sakura Mobile, Telecom Square, GLOBAL WiFi Central 06:00–23:00; GLOBAL WiFi North 06:30–23:00",
  },
  {
    airport: "Kansai (KIX)",
    terminal: "Terminal 2",
    vending: "Yes: GLOBAL WiFi SIM machine, 1F (no hours listed)",
    counters: "GLOBAL WiFi departure gate counter, 1F",
    hours: "07:00–21:30",
  },
];

type CompareRow = { label: string; airport: string; pickup: string; esim: string };

const compareRows: CompareRow[] = [
  {
    label: "Bottom line",
    airport: "Fine if you land in counter hours and your phone cannot take an eSIM",
    pickup: "Best for a physical SIM: the order is waiting for you",
    esim: "Least effort: connected when you switch off flight mode",
  },
  {
    label: "Published price",
    airport: "The airport listings print none; AnyFone JAPAN's airport-store list starts at ¥3,300 (1 GB, 4 days)",
    pickup: "Sakura Mobile Travel SIM from ¥3,850; Travel eSIM from ¥1,375 (tax incl.)",
    esim: `From ${ESIM_FROM} in this site's eSIM price check (checked ${pricesCheckedAt})`,
  },
  {
    label: "When you can get it",
    airport: "Counters 06:00–23:00 at best (most of Narita 07:00–21:00); some machines 24 hours (KIX T1 SIM, Haneda T3 eSIM) or 05:00–24:00 (Haneda T1, T2)",
    pickup: "Sakura Mobile counters: KIX T1 06:00–23:00; Haneda T2 07:00–22:00; Haneda T3 closed 01:00–04:00; Narita T1/T2 06:30 to 1 hour after the last international arrival; Fukuoka international 07:00–21:00",
    esim: "Any time, from home; install over home WiFi",
  },
  {
    label: "What you do on arrival",
    airport: "Find the counter or machine, choose a plan, swap the SIM",
    pickup: "Show your passport, collect the SIM (or an eSIM QR code), swap or scan",
    esim: "Turn the eSIM line on after landing",
  },
  {
    label: "Japanese phone number",
    airport: "Assume data only unless the pack says otherwise",
    pickup: "Travel SIM is data only, no number (Sakura Mobile's own page)",
    esim: "Data-only plans have no number; check the plan",
  },
  {
    label: "Phone needed",
    airport: "Unlocked, with a SIM slot",
    pickup: "Unlocked, with a SIM slot (or eSIM for the QR code)",
    esim: "Unlocked and eSIM-compatible",
  },
];

/** Table 3: the five airports a traveller is most likely to land at, on one row each. */
type FiveRow = { airport: string; vending: string; esim: string; sakura: string };

const fiveAirportRows: FiveRow[] = [
  {
    airport: "Narita (NRT)",
    vending: "Yes: GPA machines in T1 (Central, South Wing 1F), T2 (1F, and 4 on 2F before customs), T3 1F; no hours listed",
    esim: "Not on the airport's listing",
    sakura: "JAL ABC counter, T1 South Wing 1F and T2 1F, 06:30 to 1 hour after the last international arrival (T3: collect at T2)",
  },
  {
    airport: "Haneda (HND)",
    vending: "Yes: AnyFone JAPAN, T1 B1F and T2 B1F, 05:00–24:00; no SIM-card machine listed in T3",
    esim: "Yes: eSIM GATE eSIM vending machine, T3 2F Arrival Lobby, 24 hours",
    sakura: "T2 Mobile Center 3F, 07:00–22:00; T3 JAL ABC counter 2F, closed 01:00–04:00",
  },
  {
    airport: "Kansai (KIX)",
    vending: "Yes: GLOBAL WiFi and JTB machines in T1 1F (North and JTB 24 hours); GLOBAL WiFi machine in T2 1F",
    esim: "Not on the airport's listing",
    sakura: "Sakura Mobile counter, T1 1F, 06:00–23:00 (T2: collect at T1)",
  },
  {
    airport: "New Chitose (CTS)",
    vending: "Yes: prepaid SIM vending machines in the Domestic and International terminal buildings",
    esim: "Yes: the machines list eSIM plans (JOURNEY SIM, AnyFone JAPAN and a Japan/world data eSIM)",
    sakura: "Post office pickup only: New Chitose Airport Post Office, Domestic Terminal Center Plaza 2F, 09:00–17:00",
  },
  {
    airport: "Fukuoka (FUK)",
    vending: "Yes: Global WiFi and GLOBAL SIM For JAPAN machines, International Terminal 1F, 05:00–22:40",
    esim: "Yes: JOURNEY SIM / eSIM (physical SIM and eSIM), International Terminal 1F, 05:00–22:40",
    sakura: "Sakura Mobile counter, International Terminal arrival lobby 1F, 07:00–21:00",
  },
];

const FIVE_SOURCES: string[] = [
  "https://www.narita-airport.jp/en/service/internet/rental/",
  "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html",
  "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim",
  "https://www.hokkaido-airports.com/en/new-chitose/service/internet-fax-copy/sim-card/",
  "https://www.fukuoka-airport.jp/en/service/journey-sim.html",
  "https://www.fukuoka-airport.jp/en/service/globalwifi-sim-intl.html",
  "https://www.fukuoka-airport.jp/en/service/globalsim-for-japan-intl.html",
  "https://www.sakuramobile.jp/travel/pickup-return/",
];

/**
 * Table 4: the same allowance bought at the airport (AnyFone JAPAN's airport-store price list,
 * tax included, read 28 Nov 2026) against the cheapest eSIM in this site's price check that
 * gives at least the same data for at least as many days.
 */
const JPY_PER_USD = (esimRaw as { tracker: { fx: { perUsd: { JPY: number }; date: string } } }).tracker.fx.perUsd.JPY;
const FX_DATE = (esimRaw as { tracker: { fx: { date: string } } }).tracker.fx.date;
const yen = (n: number) => `¥${Math.round(n).toLocaleString("en-US")}`;

type SizeRow = { label: string; airportYen: number; airportPlan: string; gb: number | null; days: number };

const SIZE_ROWS: SizeRow[] = [
  { label: "3 GB", airportYen: 3960, airportPlan: "Physical SIM, 3 GB, 5 days", gb: 3, days: 5 },
  { label: "10 GB", airportYen: 6600, airportPlan: "Physical SIM or eSIM, 10 GB, 20 days", gb: 10, days: 20 },
  { label: "15 GB", airportYen: 6930, airportPlan: "Physical SIM or eSIM, 15 GB, 30 days", gb: 15, days: 30 },
  { label: "Unlimited, 7 days", airportYen: 7150, airportPlan: "Physical SIM, unlimited (slows after 50 GB), 7 days", gb: null, days: 7 },
  { label: "Unlimited, 14–15 days", airportYen: 7920, airportPlan: "Physical SIM, unlimited (slows after 50 GB), 14 days", gb: null, days: 14 },
];

function cheapestEsimFor(row: SizeRow): EsimPlanRow | null {
  const fits = allEsimPlans.filter((p) =>
    row.gb === null ? p.unlimited && p.days >= row.days : !p.unlimited && !p.dailyCapGb && (p.gb ?? 0) >= row.gb && p.days >= row.days
  );
  return fits.length ? fits.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null;
}

const sizeRows = SIZE_ROWS.map((row) => {
  const esim = cheapestEsimFor(row);
  const esimYen = esim ? esim.priceUsd * JPY_PER_USD : null;
  return { ...row, esim, esimYen, saving: esimYen === null ? null : row.airportYen - esimYen };
});
const ESIM_CHEAPER_ALL = sizeRows.every((r) => r.saving !== null && r.saving > 0);
const SIZE_10 = sizeRows[1];
const SIZE_10_TEXT = SIZE_10.esim
  ? `AnyFone JAPAN's airport stores charge ¥6,600 for 10 GB over 20 days, while the cheapest 10 GB eSIM in this site's price check is ${SIZE_10.esim.provider} at ${formatUsd(SIZE_10.esim.priceUsd)} (about ${yen(SIZE_10.esimYen ?? 0)})`
  : "AnyFone JAPAN's airport stores charge ¥6,600 for 10 GB over 20 days";

const FAQ_Q_NARITA = "Where can I buy a SIM card at Narita Airport?";
const FAQ_Q_HANEDA = "Where can I buy a SIM card at Haneda Airport?";
const FAQ_Q_VENDING = "Is there a SIM card vending machine at the airport?";
const FAQ_Q_CHEAPER = "Airport SIM or eSIM — which is cheaper?";
const FAQ_Q_WHICH = "Which Japan airports sell eSIMs?";
const FAQ_Q_LATE = "What if I land after the SIM counters close?";

const faqItems = [
  {
    q: FAQ_Q_NARITA,
    a: `In all three terminals, before passport control. Narita lists GPA SIM vending machines in Terminal 1 (Central Building and South Wing 1F), Terminal 2 (two on 1F and four on 2F before customs) and Terminal 3 (1F), and counters such as AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile and Telecomsquare, most open 07:00–21:00. AnyFone JAPAN's airport-store price list starts at ¥3,300 for 1 GB over 4 days, tax included. Checked ${CHECKED}.`,
  },
  {
    q: FAQ_Q_HANEDA,
    a: `In all three terminals. Haneda lists AnyFone JAPAN SIM vending machines on B1F of Terminal 1 (Marketplace North) and Terminal 2 (Terminal Lobby North), open 05:00–24:00. In international Terminal 3, AnyFone JAPAN's counter in the 2F arrival lobby sells prepaid SIMs 06:00–23:00, Mobile Center (2F arrivals) opens 06:30–23:00, and an eSIM GATE eSIM vending machine in the same lobby is open 24 hours. Checked ${CHECKED}.`,
  },
  {
    q: FAQ_Q_VENDING,
    a: `Yes. Narita has GPA SIM vending machines in all 3 terminals (6 in Terminal 2, 4 of them before customs), Haneda has AnyFone JAPAN machines in Terminals 1 and 2 (05:00–24:00) and a 24-hour eSIM machine in Terminal 3, and Kansai Terminal 1 has 5 machines, 2 of them open 24 hours. None of the airports publishes the machine prices. Checked ${CHECKED}.`,
  },
  {
    q: FAQ_Q_CHEAPER,
    a: `The eSIM bought before you fly. ${SIZE_10_TEXT}; checked ${CHECKED} and ${pricesCheckedAt}. Sakura Mobile, which sells both, lists its Travel eSIM from ¥1,375 against ¥3,850 for its Travel SIM card, tax included. An eSIM installed at home connects when you switch off flight mode, with no counter hours or queue.`,
  },
  {
    q: FAQ_Q_WHICH,
    a: `Of Narita, Haneda, Kansai, New Chitose and Fukuoka, three name an eSIM sale on the airport's own listing, all from machines: Haneda's eSIM GATE machine (Terminal 3, 2F Arrival Lobby, 24 hours), New Chitose's prepaid SIM vending machines (JOURNEY SIM, AnyFone JAPAN and a Japan/world data eSIM) and Fukuoka's JOURNEY SIM / eSIM point in International Terminal 1F, 05:00–22:40. AnyFone JAPAN's own price list for its airport stores and machines (Narita, Haneda, New Chitose, Chubu) also includes eSIM plans, from ¥5,610. Sakura Mobile hands over an eSIM QR code at its airport counters if you order ahead. Checked ${CHECKED}.`,
  },
];

// P01 (5 Dec 2026): in the 28 days to 2 Dec the queries were "narita airport sim card" (63),
// "haneda airport sim card" (55), "sim card japan airport" (47) and "japan sim card haneda
// airport" (46), all at 0 clicks, so the title now opens with the airport names.
// R03 (6 Dec 2026): "Where to Buy" replaces "Prices vs eSIM" — the top results are the
// airports' own where-to-buy listings.
const TITLE = "Narita & Haneda Airport SIM Card 2026: Where to Buy & Prices";
const DESCRIPTION =
  "Narita airport SIM card and Haneda airport SIM card: counters, vending machines and hours by terminal, prices from ¥3,300, and the cheaper eSIM option.";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceNote() {
  return (
    <p className={styles.bodyText} style={noteStyle}>
      Last checked: {CHECKED_ISO}. Sources:{" "}
      {SOURCES.map((s, i) => (
        <span key={s.href}>
          {i > 0 && ", "}
          <a href={s.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{s.href}</a>
        </span>
      ))}
      .
    </p>
  );
}

export default function JapanAirportSimCardsPage({ updated }: { updated: PageUpdated }) {
  const url = `https://www.japan-travel-kit.com${ROUTE}`;
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={url} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={url} />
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
          dangerouslySetInnerHTML={{ __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESCRIPTION, updated }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "Simbye Japan eSIM",
              description: "Data-only Japan eSIM to install before you fly, instead of buying a SIM at the airport.",
              brand: "Simbye",
              currency: "USD",
              lowPrice: Math.min(...SIMBYE_FIXED.map((p) => p.priceUsd)),
              highPrice: Math.max(...SIMBYE_FIXED.map((p) => p.priceUsd)),
              offerCount: SIMBYE_FIXED.length,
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
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: "Airport SIM Cards", item: url },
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
          <Link href="/guides/esim" className={styles.breadLink}>eSIM &amp; SIM Cards</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Airport SIM Cards</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Narita &amp; Haneda Airport SIM Card 2026: <br />Where to Buy, by Terminal
          </h1>
          <p className={styles.heroSubtitle}>
            Every SIM counter and vending machine at Narita, Haneda and Kansai airports, terminal by terminal, with
            floors and hours from each airport&apos;s own listing, and what an eSIM bought first saves.
          </p>
          <div className={styles.heroBadges}>
            {[`Checked ${CHECKED}`, "From airport listings", "Narita, Haneda, KIX, New Chitose, Fukuoka"].map((t) => (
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
            We may earn a small commission if you buy through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            A <strong>Narita airport SIM card</strong> is sold in all 3 terminals before passport control, from GPA
            vending machines and from counters such as AnyFone JAPAN and JAL ABC that are mostly open 07:00–21:00; a{" "}
            <strong>Haneda airport SIM card</strong> comes from AnyFone JAPAN machines in Terminals 1 and 2
            (05:00–24:00) or its Terminal 3 counter (06:00–23:00), and Haneda Terminal 3 adds a 24-hour eSIM machine,
            while Kansai Terminal 1 has counters open 06:00–23:00 and 2 SIM machines open 24 hours. An{" "}
            <strong>eSIM installed before you fly means no queue at all</strong>, and it is cheaper: {SIZE_10_TEXT}.
            Airport listings and AnyFone JAPAN prices checked {CHECKED}; eSIM prices checked {pricesCheckedAt}.
          </p>
        </section>

        {/* P01 (11 Dec 2026): Simbye-first eSIM line before the first heading; no eSIM link sat above it. */}
        <EsimQuickLine />

        {/* The airport table, straight after the answer. */}
        <section className={styles.comparisonSection} id="by-terminal">
          <span className={styles.sectionLabel}>By terminal</span>
          <h2 className={styles.sectionTitle}>Which Terminal Has SIM Counters and Vending Machines?</h2>
          <p className={styles.bodyText}>
            All of them at Narita and Kansai, and Terminals 1–3 at Haneda (Terminal 3 by counter or eSIM machine).
            Everything is in the public area before passport control: Narita states that its SIM and rental counters
            are only before departure passport control, and Kansai that rental services are not available beyond the
            security checkpoint.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Airport", "Terminal", "Vending machine?", "Shops and counters (floor)", "Hours"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={4}>
                      <strong>
                        Every terminal below sells a SIM by machine or counter, but most counters close 21:00–23:00
                        and only KIX T1 (SIM) and Haneda T3 (eSIM) list 24-hour machines; an eSIM installed before
                        you fly needs neither
                      </strong>
                    </td>
                  </tr>
                  {airportRows.map((row) => (
                    <tr key={`${row.airport}-${row.terminal}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.terminal}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>{row.vending}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{row.counters}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "150px" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote />
          <p className={styles.bodyText} style={noteStyle}>
            Narita&apos;s page carries no update date and lists no hours for its vending machines. Not every counter
            sells a SIM as well as renting routers and phones, so check before you queue. Haneda lists no price for
            the eSIM GATE machine.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Staying in Tokyo?</strong> Plans for 3, 5, 7 and 10 days, the free Wi-Fi network names at both
            airports and how the signal holds in the subway are in the{" "}
            <Link href="/guides/esim/japan-esim-tokyo" style={{ color: "var(--accent)", fontWeight: 600 }}>eSIM for Tokyo</Link>{" "}
            guide.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }} id="kansai">
            <strong>Landing at Kansai (KIX) or Itami?</strong> Neither airport lists an eSIM for sale, only SIM cards
            and routers; the plans for Osaka, Kyoto and Nara by trip length, and KDDI&apos;s povo Osaka eSIM, are in
            the{" "}
            <Link href="/guides/esim/japan-esim-osaka" style={{ color: "var(--accent)", fontWeight: 600 }}>eSIM for Osaka</Link>{" "}
            guide.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Skip the counter:</strong> install an eSIM before you fly, or, if your phone needs a physical SIM,
            book one on Klook to collect at the airport counter.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Get Simbye eSIM before you fly →
            </a>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              {klookEsim.ctaLabel}
            </KlookLink>
            <KlookLink href={klookAirportPickupSim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              {klookAirportPickupSim.ctaLabel}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Buying before you fly takes 4 steps — check the phone, buy, install from the QR code, switch it on after
            landing — set out in{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>how to get an eSIM in Japan</Link>.
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Phone takes an eSIM</p>
                <p className={styles.verdictStatValue}>Buy before you fly, from {ESIM_FROM}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Phone cannot</p>
                <p className={styles.verdictStatValue}>Pre-order a SIM for pickup, or use the counter</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Late landing</p>
                <p className={styles.verdictStatValue}>Vending machine, or an eSIM</p>
              </div>
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Get Simbye eSIM before you fly →
              </a>
              <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCtaInternal}>
                {klookEsim.ctaLabel}
              </KlookLink>
            </div>
          </div>
        </div>

        <BookingEsimCard lead="Landing in Japan? Skip the airport SIM queue." />

        <SimbyeOffer />

        {/* Physical SIM for airport pickup, then the train into the city. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Phone cannot take an eSIM? Pre-order a Sakura Mobile Travel SIM and collect it at Narita, Haneda, Kansai
            or Fukuoka (pickup counters and hours are in the five-airport table below) instead of hoping a counter is
            still open when you land.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Pre-order Sakura Mobile for airport pickup →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Once you are connected, the airport train is the next queue. Tickets for the main airport trains can be
            booked ahead:
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={keiseiSkylinerUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Narita: Keisei Skyliner →
            </KlookLink>
            <KlookLink href={naritaExpressRoundTripUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Narita: N&apos;EX round trip →
            </KlookLink>
            <KlookLink href={jrHarukaUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai: JR Haruka →
            </KlookLink>
            <KlookLink href={nankaiRapitUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai: Nankai to Namba →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Routes, journey times and which train suits your hotel:{" "}
            <Link href="/guides/transport/tokyo-airport-transfer" style={linkStyle}>Tokyo airport transfer</Link> and{" "}
            <Link href="/guides/transport/osaka-airport-transfer" style={linkStyle}>Osaka airport transfer</Link>.
          </p>
        </section>

        {/* Can you buy an eSIM at the airport? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>eSIM</span>
          <h2 className={styles.sectionTitle}>Can You Buy an eSIM at the Airport in Japan?</h2>
          <p className={styles.bodyText}>
            Yes, at some, but at a higher price than online: the Narita and Kansai listings cover physical SIM cards
            and router rentals, while Haneda (an eSIM GATE machine in Terminal 3, 24 hours), New Chitose and Fukuoka
            name eSIM sales, all from machines (see the five-airport table below). AnyFone JAPAN&apos;s own price list for its Narita and Haneda stores and
            machines includes eSIM plans from ¥5,610 (checked {CHECKED}). There are two other ways. Sakura Mobile hands over an eSIM QR code at
            its airport pickup counters if you order ahead (orders can be changed up to 3 days before pickup), and any
            travel eSIM can be bought online in the arrivals hall over the free WiFi that Haneda and Kansai list. Both
            take longer than installing it at home, where a QR code and your own WiFi are all it needs; which one to
            install is in the{" "}
            <Link href="/guides/esim/best-esim-japan" style={linkStyle}>best eSIM for Japan</Link> comparison of six
            providers. Our{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>how to get an eSIM in Japan</Link> guide walks through
            it, and{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>does eSIM work in Japan?</Link> covers
            which phones take one.
          </p>
        </section>

        <EsimCtaTop />

        {/* Narita and Haneda, one question each */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Narita</span>
          <h2 className={styles.sectionTitle} id="narita">Where Can I Buy a SIM Card at Narita Airport?</h2>
          <p className={styles.bodyText}>
            In all three terminals, before passport control: most counters are open 07:00–21:00, and every
            terminal has a GPA SIM vending machine. AnyFone JAPAN&apos;s airport-store price list starts at ¥3,300 for
            1 GB over 4 days (tax included).
          </p>
          <p className={styles.bodyText}>
            Terminal 1 has the most choice: AnyFone JAPAN, SoftBank Global Rental, J WiFi &amp; Mobile, XCom Global and
            Telecomsquare on 1F of the Central Building, JAL ABC on 1F of both wings (06:30 to 1 hour after the last
            international arrival), and more counters on the 4F departure floor. In Terminal 2, four of the six GPA
            machines are on 2F before customs, so you can buy while you wait for your bags. Terminal 3 has one GPA
            machine and a J WiFi &amp; Mobile counter on 1F (07:00–21:00). Narita lists no hours or prices for the
            machines. Checked {CHECKED}.
          </p>

          <span className={styles.sectionLabel}>Haneda</span>
          <h2 className={styles.sectionTitle} id="haneda">Where Can I Buy a SIM Card at Haneda Airport?</h2>
          <p className={styles.bodyText}>
            In all three terminals: AnyFone JAPAN vending machines on B1F of Terminals 1 and 2 sell SIMs 05:00–24:00,
            and in international Terminal 3 AnyFone JAPAN&apos;s 2F arrival-lobby counter sells prepaid SIMs
            06:00–23:00. Terminal 3 has no SIM-card machine, but its 2F Arrival Lobby has an eSIM GATE eSIM vending
            machine open 24 hours.
          </p>
          <p className={styles.bodyText}>
            Also in Terminal 3: Mobile Center on 2F arrivals and 3F departures (06:30–23:00), with a 24-hour unmanned
            WiFi rental in front of the 2F store, and XCom Global on 3F (06:30–22:30). Terminal 2 adds J WiFi &amp;
            Mobile / GLOBAL WiFi in the 2F international arrival lobby (05:45–23:00). Checked {CHECKED}.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO}. Sources:{" "}
            <a href={SOURCES[0].href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{SOURCES[0].href}</a>,{" "}
            <a href={SOURCES[1].href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{SOURCES[1].href}</a>,{" "}
            <a href={ANYFONE_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{ANYFONE_URL}</a>.
          </p>
        </section>

        {/* Airport vs before you fly */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Airport or online</span>
          <h2 className={styles.sectionTitle}>Should You Buy at the Airport or Get an eSIM Before You Fly?</h2>
          <p className={styles.bodyText}>
            Before you fly, if your phone takes an eSIM: there is no counter to find, no opening hours to beat, and
            the line is live when you switch off flight mode. A pre-ordered SIM for airport pickup is the next best
            thing for a phone that cannot.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Buy at the airport", "Pre-order, collect at the airport", "eSIM bought before you fly"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, i) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.label}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.airport}</strong> : row.airport}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.pickup}</strong> : row.pickup}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.esim}</strong> : row.esim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO}. Airport hours from the listings above; Sakura Mobile counters and hours from{" "}
            <a href="https://www.sakuramobile.jp/travel/pickup-return/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>
              https://www.sakuramobile.jp/travel/pickup-return/
            </a>
            . Sakura Mobile has no counter at Narita Terminal 3 or KIX Terminal 2 and sends those orders to Terminal 2
            and Terminal 1 respectively.
          </p>

          <BookingEsimCard lead="Decided on an eSIM? Install it before you fly." />

          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>Get Simbye eSIM →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Pre-order Sakura Mobile for airport pickup →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Comparing eSIM providers on data, network and price rather than where to collect? That is our{" "}
            <Link href="/guides/esim/best-esim-japan" style={linkStyle}>best eSIM for Japan guide</Link>; if you want
            no hard stop on data, the{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>unlimited data eSIM for Japan</Link>{" "}
            page compares each plan&apos;s daily speed cap, network and hotspot limit.
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>Airport SIM or eSIM — Which Is Cheaper?</h2>
          <p className={styles.bodyText}>
            {ESIM_CHEAPER_ALL ? "The eSIM bought before you fly, at every size below" : "The eSIM bought before you fly, at most sizes below"}: {SIZE_10_TEXT}. The airports publish no prices, so the airport column is
            AnyFone JAPAN&apos;s price list for its stores and vending machines at Narita and Haneda, which says those
            SIMs are not sold online.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Data", "Bought at the airport (AnyFone JAPAN)", "eSIM bought before you fly (cheapest checked)", "You save"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={3}>
                      <strong>
                        {ESIM_CHEAPER_ALL
                          ? "The eSIM bought before you fly costs less at every size, for at least as many days"
                          : "The eSIM bought before you fly costs less at most sizes; check each row"}
                      </strong>
                    </td>
                  </tr>
                  {sizeRows.map((row) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.label}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>
                        <strong>{yen(row.airportYen)}</strong> · {row.airportPlan}
                      </td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>
                        {row.esim ? (
                          <>
                            <strong>{formatUsd(row.esim.priceUsd)}</strong> (about {yen(row.esimYen ?? 0)}) · {row.esim.provider}, {row.esim.name}
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={styles.tdPrice}>{row.saving !== null && row.saving > 0 ? `about ${yen(row.saving)}` : "—"}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>Same seller</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile Travel SIM, from ¥3,850 (airport pickup)</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile Travel eSIM, from ¥1,375</td>
                    <td className={styles.tdPrice}>¥2,475</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO} (AnyFone JAPAN, Sakura Mobile, tax included); eSIM prices checked{" "}
            {pricesCheckedAt} on each provider&apos;s site and converted at the ECB rate of {FX_DATE} (1 USD ={" "}
            {JPY_PER_USD} JPY). Each eSIM row is the cheapest plan with at least that much data for at least as many
            days. Sources:{" "}
            <a href={ANYFONE_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{ANYFONE_URL}</a>,{" "}
            <a href="https://www.sakuramobile.jp/travel/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>
              https://www.sakuramobile.jp/travel/
            </a>
            . Every eSIM by price is in our{" "}
            <Link href="/guides/esim/cheapest-esim-japan" style={linkStyle}>cheapest eSIM ranking</Link>.
          </p>

          {/* Booking order: Klook eSIM first, then airport-pickup SIM. */}
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Book the eSIM before you fly:</strong> Klook&apos;s Japan eSIM runs on {klookEsim.specNetwork} and
            is delivered as a QR code to install at home.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              {klookEsim.ctaLabel}
            </KlookLink>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>Get Simbye eSIM →</a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Phone cannot take an eSIM? Pre-order a physical SIM and collect it at the airport counter instead of
            queueing for one.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Pre-order Sakura Mobile for airport pickup →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            For a group, a {WIFI.name} pocket WiFi from ${WIFI.fromUsdPerDay.toFixed(2)} a day (airport counter
            pickup) can cost less per head; see{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" style={linkStyle}>Japan WiFi rental prices and Narita, Haneda and Kansai counters</Link>.
            Choosing between the two counter brands? See{" "}
            <Link href="/guides/esim/japan-wireless-vs-ninja-wifi" style={linkStyle}>Japan Wireless vs Ninja WiFi: price, data and airport pickup</Link>.
          </p>
        </section>

        {/* Vending, late landing and the phone that cannot take an eSIM */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Vending machines</span>
          <h2 className={styles.sectionTitle}>Is There a SIM Card Vending Machine at the Airport?</h2>
          <p className={styles.bodyText}>
            Yes, at all five airports in the table below. Narita lists GPA SIM vending machines in Terminals 1, 2 and
            3, including four on Terminal 2&apos;s 2F before customs, so you can buy one while you wait for your bags.
            Kansai lists five in Terminal 1, the GLOBAL WiFi North and JTB machines open 24 hours, and one in Terminal
            2. Haneda lists AnyFone JAPAN machines on B1F of Terminals 1 and 2 (05:00–24:00) and an eSIM GATE eSIM
            machine in Terminal 3&apos;s 2F Arrival Lobby (24 hours). None of the airports
            publishes the machine prices; New Chitose&apos;s page says to check the price at the machine, and AnyFone
            JAPAN&apos;s own list for its stores and machines starts at ¥3,300. Checked {CHECKED}.
          </p>
        </section>

        {/* Five airports: vending, eSIM, Sakura Mobile pickup */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Five airports</span>
          <h2 className={styles.sectionTitle}>{FAQ_Q_WHICH}</h2>
          <p className={styles.bodyText}>
            Haneda, New Chitose and Fukuoka, of the five below: each lists a machine that sells eSIM plans. Every one of the
            five lists SIM vending machines, and Sakura Mobile has a pickup point at each, a post office in New
            Chitose&apos;s case.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Airport", "SIM vending machines", "eSIM sold at the airport", "Sakura Mobile pickup"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>All five</td>
                    <td style={{ fontSize: "0.85rem" }}><strong>Yes, at every one</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>Haneda T3, New Chitose and Fukuoka list it</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>At all five; order ahead</strong></td>
                  </tr>
                  {fiveAirportRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{row.vending}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "170px" }}>{row.esim}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{row.sakura}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED_ISO}. Sources:{" "}
            {FIVE_SOURCES.map((href, i) => (
              <span key={href}>
                {i > 0 && ", "}
                <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{href}</a>
              </span>
            ))}
            . New Chitose&apos;s page names no floors for its machines. Sakura Mobile&apos;s New Chitose and Chubu
            Centrair pickups are post-office counters (weekdays only at Centrair).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>Get Simbye eSIM before you land →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Sakura Mobile airport pickup →
            </a>
          </div>
        </section>

        <section className={styles.bodySection}>

          <h2 className={styles.sectionTitle}>{FAQ_Q_LATE}</h2>
          <p className={styles.bodyText}>
            Your options narrow to a machine. Kansai Terminal 1&apos;s two 24-hour machines are the only round-the-clock
            SIM-card sales on these listings, and Haneda Terminal 3&apos;s eSIM GATE machine sells eSIMs 24 hours;
            Haneda&apos;s Terminal 1 and 2 SIM machines run until 24:00 and its Terminal 3 counters close at 23:00,
            with a 24-hour unmanned WiFi rental in front of Mobile Center on 2F. Narita&apos;s
            counters mostly close at 21:00, and its listing gives no hours for the vending machines. An eSIM installed
            before you fly avoids the question.
          </p>

          <h2 className={styles.sectionTitle}>What If Your Phone Cannot Take an eSIM?</h2>
          <p className={styles.bodyText}>
            Then a physical SIM or a router is the right purchase, and pre-ordering beats hoping a counter is open.{" "}
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>
              Sakura Mobile
            </a>{" "}
            offers airport pickup at Narita, Haneda, Kansai and Fukuoka counters and at post offices at New Chitose
            and Chubu Centrair. If several people need data, a pocket WiFi rental may cost less overall
            — airport pickup counters and per-day prices are in{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" style={linkStyle}>pocket WiFi in Japan</Link>{" "}
            — and our{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={linkStyle}>SIM card vs eSIM guide</Link>{" "}
            goes through the choice.
          </p>
          <p className={styles.bodyText}>
            None of the data-only cards gives you a number: the{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" style={linkStyle}>
              Japan phone number for foreigners
            </Link>{" "}
            guide covers the voice eSIM sold at airport counters. Arriving to study? The{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" style={linkStyle}>
              Japan SIM card for international students
            </Link>{" "}
            guide lists what you need for a monthly plan once your residence card has an address.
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

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Skip the airport counter</h2>
            <p className={styles.ctaBannerDesc}>
              Install a Japan eSIM at home and it is working when you land, from {ESIM_FROM}.
            </p>
            <div className={styles.pickCtaRow}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Get Simbye eSIM →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
