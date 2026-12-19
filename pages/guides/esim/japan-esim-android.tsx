import Head from "next/head";
import Link from "next/link";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import EsimDaysTable from "../../../components/EsimDaysTable";
import KlookLink from "../../../components/KlookLink";
import SimbyeOffer from "../../../components/SimbyeOffer";
import styles from "../../../styles/BestEsimJapan.module.css";
import EsimRelatedCard from "../../../components/EsimRelatedCard";
import {
  formatUsd,
  getProvider,
  plansFor,
  pricesCheckedLabel,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import esimData from "../../../data/esim-prices.json";
import { klookEsim } from "../../../lib/klook-links";
import { SIMBYE_JAPAN_DISCOUNT_URL } from "../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";

// Written 28 Oct 2026 for the "japan esim android" searches; re-cut 1 Dec 2026 (R06) around
// the Pixel and Galaxy menus and the not-working checks.
// 11 Dec 2026 (jtk-20261211-R06, round 2): GSC 11/11–12/08 had the page at 14.7 on average but
// "japan esim android" at 43.7 and "esim japan android" at 45.7. The top results (techradar,
// gizmodo, bestforandroid, talkandroid, cybernews, japan-wireless) lead with a per-model
// compatibility check (Pixel / Galaxy / Xperia) and a provider table, so this round adds both:
// a phone-series table and a provider × network × data × tethering × Android-app table, plus
// "Does a Galaxy bought in Japan support foreign eSIMs?" for the Xperia/Galaxy-bought-here query.
// The iPhone page keeps iOS; this page keeps Android. Neither targets the other's query.
//
// Sources read 11 Dec 2026 (CHECKED):
//   Google  answer/7086887 — Pixel 4 and later all take eSIM; Pixel 3a bought in Japan or with
//           Verizon, Pixel 3 bought in Japan/Australia/Taiwan or from most US/CA carriers do not
//   Google  answer/9449293 — Settings > Network & internet > SIMs > Add SIM > Set up an eSIM;
//           Pixel 7 and later can hold two eSIMs; US Pixel 10 / 10 Pro / 10 Pro XL are eSIM-only
//   Samsung AU esim-compatibility + UK carriers page — S20 and later, Note20, Z Fold2/Z Flip and
//           later, A36/A55/A56; "depending on the country of origin, eSIM may not be supported"
//   Samsung UK how-to — Connections > SIM card manager > Add mobile plan > QR / activation code;
//           EID under Settings > About phone > Status
//   Sony    sony.jp/xperia/spec/simfree.html — SIM-free Xperia 1 V–1 VIII, 5 V, 10 V, 10 VI,
//           10 VIII: no SIM lock, nanoSIM + eSIM
//   OPPO    Find X8 / X9 / X9 Pro / X9 Ultra / X10 / X10 Pro Max spec pages list eSIM
//   docomo  english/support/procedure/simcard/unlock_dcm — no SIM lock on models released on or
//           after 27 Aug 2021; unlocking without conditions from 1 Oct 2023
//   Klook FAQ 14428 (APN plus.4g / vmobile.jp), Sakura Mobile travel-eSIM setup page (Android APN
//           entry, 3GB/day plan starts at install), Ubigi Android help (Ubigi app from Google
//           Play), Google Play listings for Simbye and Airalo
// The install / not-working rows below were read 1 Dec 2026 and re-read for Google, Samsung and
// Klook on 11 Dec. Prices come from data/esim-prices.json (refreshed daily; generatedAt 10 Dec).
const CHECKED = "2026-12-11";
const pricesCheckedAt = pricesCheckedLabel();

const ROUTE = "/guides/esim/japan-esim-android";

/** The cheapest plan covering 7 days or more with 10 GB or more (fixed data). */
const week10 = (id: EsimProviderId): EsimPlan | null =>
  plansFor(id).find((p) => !p.unlimited && p.days >= 7 && (p.gb ?? 0) >= 10) ?? null;
/** The cheapest unlimited plan covering 7 days or more. */
const week7Unlimited = (id: EsimProviderId): EsimPlan | null =>
  plansFor(id).find((p) => p.unlimited && p.days >= 7) ?? null;

const SIMBYE_10 = week10("simbye");
const AIRALO_10 = week10("airalo");
const SAKURA_UNL = week7Unlimited("sakura");
const SAKURA_URL = getProvider("sakura").affiliateUrl;

/** Ubigi is read by hand into the price-tracker block of the same file (not the daily feed). */
type TrackerPlan = { gb: number | null; days: number; price: number; unlimited: boolean };
type TrackerProvider = { id: string; checkedOn: string; currency: string; plans: TrackerPlan[] };
const ubigi = (esimData as unknown as { tracker: { providers: TrackerProvider[] } }).tracker.providers.find(
  (p) => p.id === "ubigi",
);
const UBIGI_10 =
  ubigi?.plans
    .filter((p) => !p.unlimited && p.days >= 7 && (p.gb ?? 0) >= 10)
    .sort((a, b) => a.price - b.price)[0] ?? null;

const planPrice = (p: EsimPlan | null) => (p ? `${p.name}: ${formatUsd(p.priceUsd)}` : "—");
const simbyeShort = SIMBYE_10 ? `${formatUsd(SIMBYE_10.priceUsd)}` : "—";

// One string each, so <title>, og/twitter, the Article headline, H1 and breadcrumb keep one word order.
const HEADLINE = "Japan eSIM Android 2026: Pixel & Galaxy";
const TITLE = `${HEADLINE} | Japan Travel Kit`;
const BREADCRUMB = "Japan eSIM Android";
const DESCRIPTION =
  `Japan eSIM Android: an unlocked Pixel 4+, Galaxy S20+ or Xperia 1 V+ takes one. ` +
  `Install by QR in 5 steps, roaming on for the eSIM; 10 GB from ${simbyeShort}.`;

/** Table 1: phone series × eSIM × what to watch for (Japan, China and US carrier versions). */
const deviceRows: { series: string; esim: string; watch: string }[] = [
  {
    series: "Any Android phone — the quick test",
    esim: "Yes if an EID shows: dial *#06#, or Settings → About phone (Galaxy: About phone → Status)",
    watch: "No EID means no eSIM. An EID on a carrier-locked phone still needs the lock removed first.",
  },
  {
    series: "Google Pixel 4 and later (Pixel 4 → Pixel 10)",
    esim: "Yes, every unit (Google). Pixel 7 and later can hold two eSIMs at once.",
    watch: "US Pixel 10, 10 Pro and 10 Pro XL have no SIM tray — eSIM only. Pixel 3a bought in Japan or with Verizon, and Pixel 3 bought in Japan, Australia, Taiwan or from most US/Canadian carriers, have no eSIM.",
  },
  {
    series: "Samsung Galaxy S20 and later, Note20, Z Fold2 / Z Flip and later, A36 / A55 / A56",
    esim: "Yes, on Samsung's model list (S20 to S26, FE models, every Z Fold and Z Flip)",
    watch: "Samsung: depending on the country of origin, eSIM may not be supported even on a listed model — check for the EID. A US-carrier Galaxy must be unlocked by that carrier.",
  },
  {
    series: "Sony Xperia (SIM-free) 1 V–1 VIII, 5 V, 10 V, 10 VI, 10 VIII",
    esim: "Yes — Sony lists nanoSIM + eSIM dual SIM on each",
    watch: "Sony's Japanese SIM-free models carry no SIM lock. Carrier versions (docomo SO-xx etc.) follow the carrier's lock rule — next row.",
  },
  {
    series: "Android bought from docomo in Japan",
    esim: "Depends on the model — look for the EID",
    watch: "docomo: models released on or after 27 Aug 2021 have no SIM lock; older ones can be unlocked without conditions since 1 Oct 2023.",
  },
  {
    series: "OPPO Find X8, X9, X9 Pro, X9 Ultra, X10, X10 Pro Max",
    esim: "Yes, on OPPO's spec pages (Nano-SIM + eSIM)",
    watch: "Spec pages differ by region (CPH model numbers); check the page for your country's model. Other OPPO, Xiaomi and OnePlus phones: the EID test.",
  },
];

/** Install steps: what to do × where it is on a Pixel × where it is on a Galaxy. */
const installRows: { step: string; pixel: string; galaxy: string }[] = [
  {
    step: "1. Add the eSIM (at home, on Wi-Fi)",
    pixel: "Settings → Network & internet → SIMs → Add SIM → Set up an eSIM",
    galaxy: "Settings → Connections → SIM card manager → Add mobile plan",
  },
  {
    step: "2. Scan the QR code (or type the code) — or install from the provider's app",
    pixel: "Scan the code from the provider's email; there is a manual-code option on the same screen",
    galaxy: "Add using QR code, or Add using activation code",
  },
  {
    step: "3. In Japan: turn the eSIM line on",
    pixel: "Network & internet → SIMs → tap the eSIM → Use SIM",
    galaxy: "Connections → SIM card manager → switch the eSIM on",
  },
  {
    step: "4. Make it the mobile-data SIM",
    pixel: "Network & internet → SIMs → Mobile data → choose the eSIM",
    galaxy: "Connections → SIM card manager → Mobile data → choose the eSIM",
  },
  {
    step: "5. Turn on data roaming for the eSIM only",
    pixel: "Network & internet → SIMs → tap the eSIM → Roaming",
    galaxy: "Connections → Mobile networks → Data roaming",
  },
  {
    step: "Only if there is still no data: APN",
    pixel: "Network & internet → SIMs → tap the eSIM → Access Point Names",
    galaxy: "Connections → Mobile networks → Access Point Names",
  },
];

/** "Not working" checks, in the order the providers' own help pages give them. */
const fixRows: { check: string; what: string; source: string }[] = [
  {
    check: "Data roaming is on for the eSIM",
    what: "The most common cause. Klook, Holafly and Simbye all say to switch roaming on for the travel eSIM; Holafly says this adds no charge. Leave roaming off on your home SIM.",
    source: "Klook, Holafly, Simbye",
  },
  {
    check: "The eSIM is the mobile-data SIM",
    what: "Two lines installed does not tell the phone which one carries data. Set Mobile data to the eSIM; Airalo calls this the only setting its eSIM needs.",
    source: "Google, Airalo, Holafly",
  },
  {
    check: "The eSIM line is switched on",
    what: "Use SIM (Pixel) or the eSIM toggle in SIM card manager (Galaxy). Klook's Android steps: Use eSIM on, Mobile data on, Roaming on.",
    source: "Google, Klook",
  },
  {
    check: "APN matches the plan",
    what: "Simbye and Airalo set it automatically (Airalo's fallback: globalapn). Klook: plus.4g (type default,ia) on per-day SoftBank plans, vmobile.jp on total-data IIJ/docomo plans. Sakura Mobile on Android: uad5gn.au-net.ne.jp (Unlimited) or vmobile.jp (3GB/day), typed in by hand.",
    source: "Each provider's help page",
  },
  {
    check: "Airplane mode 10–30 seconds, or restart",
    what: "Forces the phone to register on a Japanese network again. Klook says 10 seconds, Simbye 30.",
    source: "Klook, Simbye, Holafly",
  },
  {
    check: "Pick the network by hand, or reset mobile network settings",
    what: "Holafly's last steps: turn off Select automatically under Network operators, or reset mobile network settings (Galaxy: General management → Reset).",
    source: "Holafly",
  },
];

/** Table 2: provider × Japanese network × data × tethering × Android app × APN. */
type ProviderRow = {
  provider: string;
  network: string;
  data: string;
  tethering: string;
  app: string;
  apn: string;
  url: string;
  label: string;
};

const providerRows: ProviderRow[] = [
  {
    provider: "Simbye — best for most Android phones",
    network: "docomo, KDDI (au), SoftBank, Rakuten",
    data: SIMBYE_10?.discountedUsd
      ? `1–50 GB or unlimited; ${planPrice(SIMBYE_10)} (${formatUsd(SIMBYE_10.discountedUsd)} with the code below)`
      : `1–50 GB or unlimited; ${planPrice(SIMBYE_10)}`,
    tethering: "Yes, every Japan plan",
    app: "Yes — Simbye on Google Play (install in the app, by QR or by code)",
    apn: "Automatic",
    url: "https://simbye.com/pages/faq",
    label: "Simbye FAQ",
  },
  {
    provider: "Klook eSIM",
    network: "SoftBank 5G (per-day plans) / IIJ on docomo 4G (total-data plans)",
    data: "500 MB to 50 GB, per-day and unlimited (10 GB/day at high speed)",
    tethering: "Yes",
    app: "Klook app — QR code or in-app activation",
    apn: "plus.4g or vmobile.jp, by plan, if not set",
    url: "https://www.klook.com/en-US/faq/category-142-question-14428/",
    label: "Klook eSIM APN FAQ",
  },
  {
    provider: "Sakura Mobile",
    network: "KDDI (au) for Unlimited, docomo for 3GB/day",
    data: `Unlimited or 3 GB a day; ${SAKURA_UNL ? planPrice(SAKURA_UNL) : "—"}`,
    tethering: "Yes, allowance by plan length",
    app: "No app — QR code issued on Sakura's site",
    apn: "Typed by hand on Android",
    url: "https://www.sakuramobile.jp/info/setting/travel-esim/",
    label: "Sakura Mobile setup",
  },
  {
    provider: "Airalo",
    network: "SoftBank and 2 other networks",
    data: `1–50 GB or unlimited; ${planPrice(AIRALO_10)}`,
    tethering: "Yes, where the device allows",
    app: "Yes — Airalo on Google Play",
    apn: "Automatic; fallback globalapn",
    url: "https://www.airalo.com/help/getting-started-with-airalo/",
    label: "Airalo help",
  },
  {
    provider: "Ubigi",
    network: "KDDI, docomo, SoftBank",
    data: UBIGI_10
      ? `1–50 GB or unlimited; ${UBIGI_10.gb} GB / ${UBIGI_10.days} days: ${formatUsd(UBIGI_10.price)} (read ${ubigi?.checkedOn})`
      : "1–50 GB or unlimited",
    tethering: "Yes (\"Data sharing allowed\")",
    app: "Yes — Ubigi asks Android users to install its Google Play app",
    apn: "Not stated on the help page",
    url: "https://cellulardata.ubigi.com/android/install-esim-app/",
    label: "Ubigi Android help",
  },
];

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const smallNote = { fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 } as const;
const ext = { target: "_blank", rel: "noopener noreferrer", style: { color: "var(--accent)" } } as const;

const faqItems = [
  {
    q: "Which Android phones support a Japan eSIM?",
    a: "Any carrier-unlocked Android phone that shows an EID (dial *#06# or open Settings → About phone). Google says every Pixel 4 and later takes an eSIM, Samsung lists the Galaxy S20 and later plus every Z Fold and Z Flip, and Sony lists the SIM-free Xperia 1 V to 1 VIII, 5 V and 10 V, 10 VI and 10 VIII. A Pixel 3a or Pixel 3 bought in Japan has no eSIM.",
  },
  {
    q: "Does a Galaxy bought in Japan support foreign eSIMs?",
    a: "Yes, if it has an EID and no SIM lock. docomo says its models released on or after 27 Aug 2021 carry no SIM lock and older ones can be unlocked without conditions since 1 Oct 2023; Sony's Japanese SIM-free Xperia models carry no lock at all. Install the travel eSIM like any other and turn data roaming on for it.",
  },
  {
    q: "Do I need to turn on data roaming for a Japan eSIM?",
    a: "Yes, for the eSIM line only. Klook, Holafly and Simbye all tell Android users to switch data roaming on for the travel eSIM after landing, and Holafly says it adds no charge. Keep roaming off on your home SIM so it cannot pick up data by accident.",
  },
  {
    q: "Which Japan eSIMs have an Android app?",
    a: "Simbye, Airalo and Ubigi have Google Play apps that install the eSIM, and Klook eSIM can be activated in the Klook app. Sakura Mobile has no app: the QR code is issued on its site and the APN is typed in by hand on Android.",
  },
  {
    q: "Why is my Japan eSIM not working on Android?",
    a: "Check four things in order: data roaming on for the eSIM, the eSIM set as the mobile-data SIM, the eSIM line switched on, and the APN (Airalo globalapn, Klook plus.4g or vmobile.jp by plan, Sakura uad5gn.au-net.ne.jp or vmobile.jp; Simbye needs none). Then turn airplane mode on for 10–30 seconds or restart the phone.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanEsimAndroidPage({ updated }: { updated: PageUpdated }) {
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
              route: ROUTE,
              headline: HEADLINE,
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com/" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: BREADCRUMB, item: `https://www.japan-travel-kit.com${ROUTE}` },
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
          <span className={styles.breadCurrent}>{BREADCRUMB}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{HEADLINE}</h1>
          <p className={styles.heroSubtitle}>
            Which Pixel, Galaxy and Xperia models take a Japan eSIM, which providers have an Android
            app, where to add the eSIM, and what to check when it shows signal but no data — from
            Google, Samsung, Sony and the eSIM companies&apos; own pages.
          </p>
          <div className={styles.heroBadges}>
            {["Phone model table", "Provider table", "Not-working checklist"].map((t) => (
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
            This doesn&apos;t affect our recommendations.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <p className={styles.bodyText}>
          <strong>
            A Japan eSIM works on an Android phone that is carrier-unlocked and shows an EID — every
            Pixel 4 and later, the Galaxy S20 and later, and the SIM-free Xperia 1 V and later.
          </strong>{" "}
          On a Pixel or a Galaxy the install is one QR scan over Wi-Fi plus 5 settings steps
          (add, switch on, set as mobile data, data roaming on), and the cheapest 10 GB plan lasting a
          week or more is Simbye&apos;s{" "}
          {SIMBYE_10 ? `${SIMBYE_10.name} at ${formatUsd(SIMBYE_10.priceUsd)}` : "10 GB plan"} (prices
          checked {pricesCheckedAt}). Turn data roaming on for the eSIM only, and leave it off on your
          home SIM.
        </p>

        <EsimPageAnswer route={ROUTE} />

        {/* Table 1: phones */}
        <section className={styles.comparisonSection} id="phones">
          <span className={styles.sectionLabel}>Pixel, Galaxy, Xperia, OPPO</span>
          <h2 className={styles.sectionTitle}>Which Android Phones Support a Japan eSIM?</h2>
          <p className={styles.bodyText}>
            Pixel 4 and later, Galaxy S20 and later, and the SIM-free Xperia 1 V and later all do, as
            long as the phone is not carrier-locked. Where the phone was bought matters more than the
            model on older Pixels and on some Galaxy markets.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Phone series", "eSIM?", "What to watch for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {deviceRows.map((row, i) => (
                    <tr key={row.series} style={i === 0 ? { background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.series}</strong> : row.series}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.esim}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.watch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={smallNote}>
            Last checked: {CHECKED}. Official pages:{" "}
            <a href="https://support.google.com/pixelphone/answer/7086887" {...ext}>Google: Pixel eSIM models</a>
            {" · "}
            <a href="https://www.samsung.com/au/support/mobile-devices/esim-compatibility/" {...ext}>Samsung: Galaxy eSIM models</a>
            {" · "}
            <a href="https://www.sony.jp/xperia/spec/simfree.html" {...ext}>Sony: SIM-free Xperia SIM specs (Japanese)</a>
            {" · "}
            <a href="https://www.oppo.com/en/smartphones/series-find-x/find-x9-pro/specs/" {...ext}>OPPO: Find X9 Pro specs</a>
            {" · "}
            <a href="https://www.docomo.ne.jp/english/support/procedure/simcard/unlock_dcm" {...ext}>docomo: SIM lock</a>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Bands and the iPhone model list are in{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>does eSIM work in Japan</Link>
            ; on an iPhone, the steps are in{" "}
            <Link href="/guides/esim/japan-esim-iphone" style={linkStyle}>Japan eSIM for iPhone</Link>.
          </p>
        </section>

        {/* Table 2: providers + booking */}
        <section className={styles.comparisonSection} id="compare">
          <span className={styles.sectionLabel}>Side by side</span>
          <h2 className={styles.sectionTitle}>Which Japan eSIM Is Best for Android?</h2>
          <p className={styles.bodyText}>
            Simbye, for the lowest 10 GB price, every Japanese network, an Android app and no APN to
            type. Every eSIM here installs on Android by QR code; what differs is the network, whether
            hotspot is allowed, and whether you may have to enter an APN. For the full ranking across
            phones, see the{" "}
            <Link href="/guides/esim/best-esim-japan" style={linkStyle}>best eSIM for Japan 2026</Link> comparison (network, daily cap, tethering and phone number side by side), and what each plan
            costs per GB and per day in{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={linkStyle}>how much is an eSIM in Japan</Link>.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["eSIM", "Network in Japan", "Data (cheapest 7+ days, 10 GB+)", "Tethering", "Android app", "APN"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {providerRows.map((row, i) => (
                    <tr key={row.provider} style={i === 0 ? { background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.provider}</strong> : row.provider}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.network}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.data}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.tethering}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.app}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.apn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={smallNote}>
            Last checked: {CHECKED} (network, tethering, app and APN, from each provider&apos;s own
            page); prices from the providers&apos; own sites, {pricesCheckedAt}. Klook prices are on
            Klook. Official pages:{" "}
            {providerRows.map((row, i) => (
              <span key={row.url}>
                {i > 0 && " · "}
                {row.url.includes("klook.com") ? (
                  <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)" }}>
                    {row.label}
                  </KlookLink>
                ) : (
                  <a href={row.url} {...ext}>{row.label}</a>
                )}
              </span>
            ))}
            . Sakura Mobile&apos;s 3GB/day plan starts the moment it is installed, so install that one
            in Japan; its Unlimited plan starts on first signal in Japan.
          </p>

          {/* Booking block directly under the table: Simbye 25%, Klook eSIM 20%, Sakura 10%. */}
          <SimbyeOffer />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye eSIM — 10 GB from {simbyeShort} →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
            <a href={SAKURA_URL} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Get Sakura Mobile eSIM →
            </a>
          </div>
        </section>

        {/* Install steps */}
        <section className={styles.comparisonSection} id="install">
          <span className={styles.sectionLabel}>Pixel &amp; Galaxy</span>
          <h2 className={styles.sectionTitle}>How Do I Install a Japan eSIM on Android?</h2>
          <p className={styles.bodyText}>
            Add it at home over Wi-Fi with the QR code from the provider&apos;s email (or straight from the
            Simbye, Airalo, Ubigi or Klook app), leave the line off, then do steps 3–5 after landing.
            The menus are the same idea on a Pixel and a Galaxy; only the names differ.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Step", "Google Pixel", "Samsung Galaxy"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {installRows.map((row) => (
                    <tr key={row.step}>
                      <td className={styles.tdProvider}>{row.step}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pixel}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.galaxy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={smallNote}>
            Last checked: {CHECKED}. Labels shift a little between Android and One UI versions. With an
            app, the app adds the eSIM for you; steps 3–5 stay the same. Official pages:{" "}
            <a href="https://support.google.com/pixelphone/answer/9449293" {...ext}>Google: dual SIMs on Pixel</a>
            {" · "}
            <a href="https://www.samsung.com/uk/support/mobile-devices/how-to-use-an-esim-with-your-galaxy-phone/" {...ext}>Samsung: eSIM on a Galaxy phone</a>
            {" · "}
            <KlookLink href="https://www.klook.com/en-US/faq/category-142-question-14411/" target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)" }}>Klook: connecting after arrival</KlookLink>
            {" · "}
            <a href="https://cellulardata.ubigi.com/android/install-esim-app/" {...ext}>Ubigi: install via the app</a>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The whole flow on any phone — buy, install, switch on — is in{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>
              how to get an eSIM for Japan
            </Link>
            .
          </p>
        </section>

        {/* Not working */}
        <section className={styles.comparisonSection} id="not-working">
          <span className={styles.sectionLabel}>If it doesn&apos;t work</span>
          <h2 className={styles.sectionTitle}>Why Is My eSIM Not Working in Japan on Android?</h2>
          <p className={styles.bodyText}>
            Signal bars but no data is almost always a setting, not a faulty eSIM: data roaming off on
            the eSIM, the home SIM still set for mobile data, or a missing APN. Work down this list in order.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Check", "What to do", "Who says so"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fixRows.map((row) => (
                    <tr key={row.check}>
                      <td className={styles.tdProvider}>{row.check}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.8rem", whiteSpace: "nowrap" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={smallNote}>
            Last checked: {CHECKED}. Official help pages:{" "}
            <KlookLink href="https://www.klook.com/en-US/faq/category-142-question-14428/" target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)" }}>Klook: can&apos;t connect with the Japan eSIM (APN)</KlookLink>
            {" · "}
            <a href="https://esim.holafly.com/faq/connection-or-qr-issues/why-data-not-working-android/" {...ext}>Holafly: data not working on Android</a>
            {" · "}
            <a href="https://simbye.com/pages/faq" {...ext}>Simbye FAQ</a>
            {" · "}
            <a href="https://www.sakuramobile.jp/info/setting/travel-esim/" {...ext}>Sakura Mobile APN</a>
            {" · "}
            <a href="https://www.airalo.com/help/getting-started-with-airalo/" {...ext}>Airalo help (APN)</a>
          </p>
        </section>

        <EsimDaysTable />

        {/* Question H2s */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Bought in Japan</span>
          <h2 className={styles.sectionTitle}>Does a Galaxy Bought in Japan Support Foreign eSIMs?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, if it shows an EID and has no SIM lock — and docomo phones released since
            27 Aug 2021 have none.</strong>{" "}
            docomo says older models can be unlocked without conditions since 1 Oct 2023; for an au or
            SoftBank phone, check with the carrier. Samsung lists docomo, KDDI, SoftBank,
            Rakuten Mobile, UQ Mobile and Y!mobile as Galaxy eSIM carriers in Japan. Sony&apos;s Japanese
            SIM-free Xperia 1 V–1 VIII, 5 V and 10 V, 10 VI and 10 VIII have no SIM lock and take a
            nanoSIM plus an eSIM, so any travel eSIM in the table above installs on them; turn data
            roaming on for it. The exception is Google&apos;s: a Pixel 3 or Pixel 3a bought in Japan has
            no eSIM at all.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>
            Where Do I Add an eSIM on a Samsung Galaxy?
          </h2>
          <p className={styles.bodyText}>
            <strong>Settings → Connections → SIM card manager → Add mobile plan, then Add using QR
            code.</strong>{" "}
            In Japan, set Mobile data to the eSIM on the same screen and turn on Data roaming under
            Connections → Mobile networks. Samsung puts the EID under Settings → About phone → Status.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>
            Do I Need to Turn On Data Roaming for a Japan eSIM?
          </h2>
          <p className={styles.bodyText}>
            <strong>Yes — on the eSIM line only.</strong>{" "}
            Klook, Holafly and Simbye all tell Android users to turn data roaming on for the travel eSIM
            once in Japan, and Holafly says this adds no charge. Keep roaming off on your home SIM, which
            stays on for calls and texts.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>
            Can I Install the eSIM Before I Fly?
          </h2>
          <p className={styles.bodyText}>
            <strong>Yes for most plans: install at home over Wi-Fi a day or two before, and leave the line
            off.</strong>{" "}
            Simbye, Holafly and Breeze (eSIM Go) say the plan starts on the first connection in Japan,
            not at install; Airalo says the same for most plans and shows any exception under Package
            details → Activation Policy. Sakura Mobile&apos;s 3GB/day plan is the exception: it starts at
            install, so Sakura says to install it after arriving.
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
              Best eSIM for Japan 2026: 7 Plans by Price &amp; Network
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-esim-iphone">
              Best eSIM for Japan on iPhone (2026): Setup in 5 Steps
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/how-to-set-up-esim-japan">
              How to Get an eSIM in Japan (2026): Buy, Install &amp; Activate
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/simbye-japan-review">
              Simbye Japan eSIM Review
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/does-esim-work-in-japan">
              Does eSIM Work in Japan? Networks, Bands &amp; Phones
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/sakura-mobile-review">
              Sakura Mobile Review 2026: Prices, Plans &amp; Is It Worth It?
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-sim-card-vs-esim-2026">
              eSIM vs SIM Card in Japan 2026: Budget Plans Compared
            </EsimRelatedCard>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Compare all Japan eSIM options</h2>
            <p className={styles.ctaBannerDesc}>
              Simbye, Klook eSIM, eSIM Go, Airalo, Holafly and Sakura Mobile on price, data, network
              and support — prices checked daily.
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
