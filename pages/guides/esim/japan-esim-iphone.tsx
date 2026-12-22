import Head from "next/head";
import Link from "next/link";
import NextStepCards from "../../../components/NextStepCards";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import EsimDaysTable from "../../../components/EsimDaysTable";
import EsimRelatedCard from "../../../components/EsimRelatedCard";
import KlookLink from "../../../components/KlookLink";
import SimbyeOffer from "../../../components/SimbyeOffer";
import styles from "../../../styles/BestEsimJapan.module.css";
import {
  formatUsd,
  getProvider,
  plansFor,
  pricesCheckedLabel,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { klookEsim } from "../../../lib/klook-links";
import { SIMBYE_JAPAN_DISCOUNT_URL } from "../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";

// Re-cut 2 Dec 2026 (R08) for "best esim for japan iphone" / "iphone esim japan setup", in the
// same shape as japan-esim-android (1 Dec R06): answer with the cheapest week of data, the
// Settings app path per step, a comparison with Simbye first, and a not-working checklist.
//
// Sources, all read 2 Dec 2026 (CHECKED):
//   Apple 118669 Set up eSIM on iPhone (Camera → Cellular Plan Detected; touch and hold on
//         iOS 17.4+ → Add eSIM; Enter Details Manually; Wi-Fi or hotspot to activate)
//   Apple 118227 Use eSIM while traveling internationally (Carrier Lock "No SIM Restrictions",
//         Turn On Travel eSIM on iOS 26+, Cellular → Cellular Data, returning home)
//   Apple 109317 Using Dual SIM with an eSIM (labels, default line, one data line at a time,
//         Allow Cellular Data Switching, iPhone 13 and later two eSIMs)
//   Apple 118569 SIM type by model; 109316 unlock; 102483 APN; 102478 can't set up an eSIM
//   Simbye FAQ + iPhone install guide (Data Roaming on for the travel line, no extra cost)
//   Klook FAQ 14411 (iOS after arrival) and 14428 (iOS sets APN automatically; check it if
//         there is no data; plus.4g / vmobile.jp by plan)
//   Airalo help (iOS app install; APN automatic, fallback globalapn), breezesim.com (eSIM Go)
// Holafly's APN ("Global") is from its FAQ as read on 1 Dec 2026 for the Android page.
// Prices come from data/esim-prices.json, refreshed daily from each provider's own site.
const CHECKED = "2026-12-02";
const pricesCheckedAt = pricesCheckedLabel();

const ROUTE = "/guides/esim/japan-esim-iphone";

/** The cheapest plan covering 7 days or more with 10 GB or more (fixed data). */
const week10 = (id: EsimProviderId): EsimPlan | null =>
  plansFor(id).find((p) => !p.unlimited && p.days >= 7 && (p.gb ?? 0) >= 10) ?? null;
/** The cheapest unlimited plan covering 7 days or more. */
const week7Unlimited = (id: EsimProviderId): EsimPlan | null =>
  plansFor(id).find((p) => p.unlimited && p.days >= 7) ?? null;

const SIMBYE_10 = week10("simbye");
const ESIMGO_10 = week10("esimgo");
const AIRALO_10 = week10("airalo");
const HOLAFLY_7 = week7Unlimited("holafly");

const planPrice = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} (${p.name})` : "—");
const simbyeShort = SIMBYE_10 ? formatUsd(SIMBYE_10.priceUsd) : "—";

// 54 characters; " | Japan Travel Kit" would take it past 60, so the brand is left off.
const TITLE = "Best eSIM for Japan on iPhone (2026): Setup in 5 Steps";
// 22 Dec 2026 (task jtk-20261222-C01): the title has changed eight times, so it stays. The H1, description and
// opening carry the cheapest 10 GB / 7-day price from data/esim-prices.json — the same daily figure the
// best-esim-japan and cheapest-esim-japan pages print — next to the 5-step count.
const H1 = `Best eSIM for Japan on iPhone (2026): Setup in 5 Steps, 10 GB a Week from ${simbyeShort}`;
const DESCRIPTION =
  `Best eSIM for Japan on iPhone (2026): 10 GB for 7 days from ${simbyeShort} (Simbye). Setup in 5 steps: ` +
  `install it on Wi-Fi, turn on Data Roaming on landing.`;

const APPLE = {
  setup: "https://support.apple.com/en-us/118669",
  travel: "https://support.apple.com/en-us/118227",
  dualSim: "https://support.apple.com/en-us/109317",
  models: "https://support.apple.com/en-us/118569",
  unlock: "https://support.apple.com/en-us/109316",
  apn: "https://support.apple.com/en-us/102483",
  cantSetUp: "https://support.apple.com/en-us/102478",
};

/** The five steps: what to do × where it is in the Settings app × what to watch for. */
const setupRows: { step: string; where: string; note: string }[] = [
  {
    step: "1. Check the iPhone is unlocked (at home)",
    where: "Settings → General → About → Carrier Lock",
    note: "“No SIM Restrictions” means unlocked. Anything else: only your home carrier can unlock it, and that can take a few days.",
  },
  {
    step: "2. Install the eSIM (at home, on Wi-Fi)",
    where: "Camera → scan the QR → Cellular Plan Detected; or touch and hold the QR in Mail → Add eSIM (iOS 17.4+); or Settings → Cellular → Add Cellular Plan → Enter Details Manually",
    note: "Apple requires Wi-Fi or a hotspot to activate, so do it before you leave. Tap Continue → Add Cellular Plan. An app (Airalo, Klook, Simbye) can install it too.",
  },
  {
    step: "3. Label the line and keep your home number as default",
    where: "Settings → Cellular → tap the new plan → Cellular Plan Label",
    note: "Name it “Japan”. Keep your home line as the default for calls and iMessage; leave the Japan line off until you land.",
  },
  {
    step: "4. After landing: turn the Japan line on and make it the data line",
    where: "“Turn On Travel eSIM” notification (iOS 26+), or Settings → Cellular → Japan line → Turn On This Line; then Cellular → Cellular Data → Japan",
    note: "Turn off Allow Cellular Data Switching, or iOS may fall back to your home line for data.",
  },
  {
    step: "5. Turn on Data Roaming — for the Japan line only",
    where: "Settings → Cellular → Japan line → Data Roaming",
    note: "Travel eSIMs connect as roaming and the plan is prepaid, so this costs nothing extra. Keep Data Roaming off on your home line.",
  },
];

/** "Not working" checks in order: Apple's troubleshooting page plus the providers' iOS help. */
const fixRows: { check: string; what: string; source: string }[] = [
  {
    check: "Data Roaming is on for the Japan line",
    what: "The step most often missed. Settings → Cellular → Japan line → Data Roaming. Klook and Simbye both list it for iPhone; Simbye says it costs nothing extra.",
    source: "Klook, Simbye",
  },
  {
    check: "The Japan line is on and is the Cellular Data line",
    what: "Settings → Cellular: Turn On This Line on the Japan plan, then Cellular Data → Japan. An iPhone uses one cellular data line at a time.",
    source: "Apple, Klook",
  },
  {
    check: "Allow Cellular Data Switching is off",
    what: "With it on, iOS may use your home line for data depending on coverage — and your home carrier's roaming rates.",
    source: "Apple, Simbye",
  },
  {
    check: "Airplane Mode on and off, then turn the line off and on",
    what: "Apple's first steps when the carrier does not appear in Control Center. Then restart the iPhone.",
    source: "Apple",
  },
  {
    check: "APN, only if there is still no data",
    what: "Settings → Cellular → Japan line → Cellular Data Network. iOS usually fills it in. Klook: plus.4g (per-day SoftBank plans) or vmobile.jp (total-data IIJ/docomo plans); Airalo: globalapn; Simbye: none to type.",
    source: "Apple, Klook, Airalo",
  },
  {
    check: "Carrier settings update, then contact the issuer",
    what: "Settings → General → About → eSIM → tap the version next to Carrier. Still nothing: contact the eSIM company with the error message and your EID (Settings → General → About).",
    source: "Apple",
  },
];

type CompareRow = {
  provider: string;
  install: string;
  apn: string;
  price: string;
  url: string;
};

const compareRows: CompareRow[] = [
  {
    provider: "Simbye — cheapest 10 GB week",
    install: "QR by email: scan it, or touch and hold it on iOS 17.4+ → Add eSIM; manual entry; iOS app",
    apn: "Automatic — no APN to type",
    price: SIMBYE_10?.discountedUsd
      ? `${planPrice(SIMBYE_10)}; ${formatUsd(SIMBYE_10.discountedUsd)} with the code below`
      : planPrice(SIMBYE_10),
    url: "https://simbye.com/blogs/blog/how-to-install-and-activate-esim-on-iphone-step-guide-2025",
  },
  {
    provider: "Klook eSIM",
    install: "In-app activation on iOS, or QR code",
    apn: "iOS sets it automatically; if no data, plus.4g or vmobile.jp by plan",
    price: `Check on Klook — the listing shows from US$1.05 before you pick days and data (read ${klookEsim.specsCheckedAt})`,
    url: "https://www.klook.com/en-US/faq/category-142-question-14428/",
  },
  {
    provider: "eSIM Go (Breeze)",
    install: "QR code, at home on Wi-Fi (no iOS app)",
    apn: "Not stated on breezesim.com",
    price: planPrice(ESIMGO_10),
    url: "https://breezesim.com/",
  },
  {
    provider: "Airalo",
    install: "Airalo iOS app installs it directly; QR or manual entry also offered",
    apn: "Automatic; fallback globalapn",
    price: planPrice(AIRALO_10),
    url: "https://www.airalo.com/help/getting-started-with-airalo/",
  },
  {
    provider: "Holafly",
    install: "QR code",
    apn: "Global, if the phone does not set one",
    price: `${planPrice(HOLAFLY_7)} — unlimited only`,
    url: "https://esim.holafly.com/faq/",
  },
];

/**
 * Apple's "Learn which type SIM your iPhone uses" list (118569), with the active-eSIM
 * count from "Using Dual SIM with an eSIM" (109317).
 */
const iphoneModels = [
  { model: "iPhone XS, XS Max, XR", esim: "Yes — eSIM + nano-SIM", lines: "1 eSIM (plus a physical SIM)" },
  { model: "iPhone 11 and 12 series; iPhone SE (3rd gen)", esim: "Yes — eSIM + nano-SIM", lines: "1 eSIM (plus a physical SIM)" },
  { model: "iPhone 13 series", esim: "Yes — eSIM + nano-SIM", lines: "2 eSIMs" },
  { model: "iPhone 14, 15, 16 series and 16e", esim: "Yes — eSIM only if bought in the US; eSIM + nano-SIM elsewhere", lines: "2 eSIMs" },
  {
    model: "iPhone 17, 17e, 17 Pro, 17 Pro Max, 18 Pro, 18 Pro Max",
    esim: "Yes — eSIM only if bought in the US, USVI, Canada, Mexico, Japan, Guam, UAE, Saudi Arabia, Bahrain, Kuwait, Qatar or Oman; eSIM + nano-SIM elsewhere",
    lines: "2 eSIMs",
  },
  { model: "iPhone Air, iPhone Duo", esim: "Yes — eSIM only", lines: "2 eSIMs" },
  { model: "iPhone X, 8, SE (2nd gen) and earlier", esim: "No — nano-SIM only", lines: "0 — use a physical SIM" },
];

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const smallNote = { fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 } as const;

const appleLink = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>{label}</a>
);

const faqItems = [
  {
    q: "What is the best eSIM for Japan on iPhone?",
    a: `For data only, Simbye: its cheapest plan with 10 GB for 7 days or more is ${planPrice(SIMBYE_10)}, against eSIM Go's ${planPrice(ESIMGO_10)} and Airalo's ${planPrice(AIRALO_10)} (prices checked ${pricesCheckedAt}), and it needs no APN. Klook eSIM suits a trip already booked on Klook, Airalo installs from its iOS app, and Holafly sells unlimited plans only. All of them install on any unlocked iPhone XS or later.`,
  },
  {
    q: "How do I set up an eSIM on iPhone for Japan?",
    a: "Five steps. At home: check Settings → General → About → Carrier Lock reads “No SIM Restrictions”, install the eSIM on Wi-Fi (scan the QR with the Camera, touch and hold it on iOS 17.4+, or use the provider's app), and label the line “Japan”. After landing: turn the Japan line on and set it under Cellular → Cellular Data, then turn Data Roaming on for the Japan line only.",
  },
  {
    q: "When should I install my Japan eSIM on iPhone?",
    a: "Before you fly, at home on Wi-Fi: Apple says the iPhone must be on Wi-Fi or a hotspot to activate an eSIM. Simbye suggests a day or two before you leave. Leave the line off until you land; on iOS 26 and later a “Turn On Travel eSIM” notification can switch it on for you.",
  },
  {
    q: "Do I need to turn on Data Roaming for a Japan eSIM on iPhone?",
    a: "Yes, on the Japan line only. Klook and Simbye both list it as an iPhone step after arrival, and Simbye says it costs nothing extra because the plan is prepaid. Keep Data Roaming off on your home line.",
  },
  {
    q: "Why is my Japan eSIM not working on iPhone?",
    a: "Check in order: Data Roaming on for the Japan line, the Japan line switched on and chosen under Cellular Data, Allow Cellular Data Switching off, Airplane Mode on and off, then restart. If there is still no data, look at Settings → Cellular → Japan line → Cellular Data Network for the APN (Klook plus.4g or vmobile.jp by plan, Airalo globalapn; Simbye needs none).",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanEsimIphonePage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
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
              headline: H1,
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
                { "@type": "ListItem", position: 4, name: "Japan eSIM on iPhone", item: `https://www.japan-travel-kit.com${ROUTE}` },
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
          <span className={styles.breadCurrent}>Japan eSIM on iPhone</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Which Japan eSIM to buy for an iPhone, the five Settings screens before you fly and after
            you land, and what to check when it shows signal but no data — from Apple Support and the
            eSIM companies&apos; own help pages.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "iOS Settings paths", "Not-working checklist"].map((t) => (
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
            The best eSIM for Japan on iPhone costs from {simbyeShort} for 10 GB over 7 days, and the setup is
            5 steps: on any iPhone XS, XR or later that is not carrier-locked, install it at home before you fly
            and turn on Data Roaming for it when you land.
          </strong>{" "}
          That cheapest plan with 10 GB for a 7-day trip is Simbye&apos;s{" "}
          {SIMBYE_10 ? `${SIMBYE_10.name} at ${formatUsd(SIMBYE_10.priceUsd)}` : "10 GB plan"}, against
          eSIM Go&apos;s {ESIMGO_10 ? `${ESIMGO_10.name} at ${formatUsd(ESIMGO_10.priceUsd)}` : "—"} and
          Airalo&apos;s {AIRALO_10 ? `${AIRALO_10.name} at ${formatUsd(AIRALO_10.priceUsd)}` : "—"}, prices
          checked {pricesCheckedAt}. Check the lock under Settings → General → About → Carrier Lock: it
          must read &ldquo;No SIM Restrictions&rdquo; (Apple Support, checked {CHECKED}).
        </p>

        <EsimPageAnswer route={ROUTE} />

        {/* Setup steps */}
        <section className={styles.comparisonSection} id="iphone-esim-setup">
          <span className={styles.sectionLabel}>iPhone setup</span>
          <h2 className={styles.sectionTitle}>How Do I Set Up an eSIM on iPhone for Japan?</h2>
          <p className={styles.bodyText}>
            Steps 1–3 at home on Wi-Fi, steps 4–5 after landing. Nothing needs doing on the plane: the
            profile is already on the iPhone.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Step", "Where in the Settings app", "Watch out for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Conclusion</td>
                    <td colSpan={2} style={{ fontWeight: 700, color: "var(--sumi)" }}>
                      Install before you fly (Wi-Fi needed). After landing: Japan line on, Cellular Data →
                      Japan, Data Roaming ON for the Japan line and OFF for your home line.
                    </td>
                  </tr>
                  {setupRows.map((row) => (
                    <tr key={row.step}>
                      <td className={styles.tdProvider}>{row.step}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={smallNote}>
            Last checked: {CHECKED}. Screen names as Apple Support words them; some regions say Mobile
            Data instead of Cellular. Back home, iOS 26 and later turns the travel eSIM off by itself in
            some countries; if not, turn your home line on under Settings → Cellular. Official pages:{" "}
            {appleLink(APPLE.setup, "Apple: Set up eSIM on iPhone")}
            {" · "}
            {appleLink(APPLE.travel, "Apple: Use eSIM while traveling internationally")}
            {" · "}
            {appleLink(APPLE.dualSim, "Apple: Using Dual SIM with an eSIM")}
            {" · "}
            {appleLink(APPLE.unlock, "Apple: unlock your iPhone")}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The whole flow on any phone — buy, install, switch on — is in{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>
              how to get an eSIM in Japan
            </Link>
            ; on a Pixel or Galaxy, see{" "}
            <Link href="/guides/esim/japan-esim-android" style={linkStyle}>
              Japan eSIM for Android
            </Link>
            .
          </p>
        </section>

        {/* A29 (27 Nov 2026): the next step right under the answer. Cards per path in lib/next-step.ts. */}
        <NextStepCards />

        {/* Comparison + booking */}
        <section className={styles.comparisonSection} id="best-esim-iphone">
          <span className={styles.sectionLabel}>Side by side</span>
          <h2 className={styles.sectionTitle}>Which eSIM Is Best for iPhone in Japan?</h2>
          <p className={styles.bodyText}>
            Simbye, for the lowest 10 GB price for a week and no APN to set. Every eSIM here installs on
            an iPhone by QR code; Airalo, Klook and Simbye can also install from their iOS apps. Whichever you
            pick,{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>how to get an eSIM for Japan</Link>{" "}
            puts buying, installing and switching it on in order.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["eSIM", "How it goes on an iPhone", "APN", "Cheapest 7+ days, 10 GB+"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, i) => (
                    <tr key={row.provider} style={i === 0 ? { background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.provider}</strong> : row.provider}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.install}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.apn}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={smallNote}>
            Last checked: {CHECKED} (iPhone install and APN, from each provider&apos;s help page; Holafly
            APN from its FAQ, 2026-12-01); prices from the providers&apos; own sites, {pricesCheckedAt}.
            Official pages:{" "}
            {compareRows.map((row, i) => (
              <span key={row.url}>
                {i > 0 && " · "}
                {row.url.includes("klook.com") ? (
                  <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)" }}>
                    {row.provider}
                  </KlookLink>
                ) : (
                  <a href={row.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>
                    {row.provider.replace(/ —.*$/, "")}
                  </a>
                )}
              </span>
            ))}
            . Holafly sells unlimited plans only.
          </p>

          {/* Booking block directly under the table: Simbye 25%, Klook eSIM 20%. */}
          <SimbyeOffer />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye eSIM — 10 GB from {simbyeShort} →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
            Need a Japanese phone number, or staying a month or more? Sakura Mobile&apos;s Voice + Data
            eSIM includes a number; it also sells a physical SIM for an iPhone without eSIM.{" "}
            <a href={getProvider("sakura").affiliateUrl} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>
              Get Sakura Mobile eSIM →
            </a>{" "}
            The full ranking for every phone is in{" "}
            <Link href="/guides/esim/best-esim-japan" style={linkStyle}>
              best eSIM for Japan 2026
            </Link>
            ; what Reddit threads recommend, price-checked, is in{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" style={linkStyle}>
              best eSIM for Japan on Reddit
            </Link>
            ; what each plan costs per GB and per day is in{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={linkStyle}>
              Japan eSIM cost
            </Link>
            .
          </p>
        </section>

        {/* Not working */}
        <section className={styles.comparisonSection} id="not-working">
          <span className={styles.sectionLabel}>If it doesn&apos;t work</span>
          <h2 className={styles.sectionTitle}>eSIM Not Working on iPhone in Japan?</h2>
          <p className={styles.bodyText}>
            Signal but no data is almost always a setting, not a faulty eSIM: Data Roaming off on the
            Japan line, or Cellular Data still on your home line. Work down this list in order.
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
            Last checked: {CHECKED}. Apple warns against editing the APN unless the provider tells you
            to. Official pages:{" "}
            {appleLink(APPLE.cantSetUp, "Apple: If you can't set up an eSIM")}
            {" · "}
            {appleLink(APPLE.apn, "Apple: View and edit your APN")}
            {" · "}
            <KlookLink href="https://www.klook.com/en-US/faq/category-142-question-14411/" target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)" }}>Klook: connecting after arrival</KlookLink>
            {" · "}
            <a href="https://simbye.com/pages/faq" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Simbye FAQ</a>
          </p>
        </section>

        <EsimDaysTable />

        {/* Compatibility — Apple's own list only. */}
        <section className={styles.comparisonSection} id="compatible-models">
          <span className={styles.sectionLabel}>Compatibility</span>
          <h2 className={styles.sectionTitle}>Is My iPhone eSIM Compatible in Japan?</h2>
          <p className={styles.bodyText}>
            <strong>Yes if it is an iPhone XS, XS Max, XR or later and not carrier-locked.</strong>{" "}
            The exceptions are about where the iPhone was bought: in China mainland Apple lists only
            iPhone Duo, 18 Pro, 18 Pro Max, 17e and Air with eSIM, and in China mainland, Hong Kong and
            Macao certain models use two nano-SIMs instead.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["iPhone model", "eSIM support", "eSIMs active at once"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Conclusion</td>
                    <td colSpan={2} style={{ fontWeight: 700, color: "var(--sumi)" }}>
                      iPhone XS / XR and later: yes, if unlocked. iPhone X, 8, SE (2nd gen) and earlier: no.
                    </td>
                  </tr>
                  {iphoneModels.map((row) => (
                    <tr key={row.model}>
                      <td className={styles.tdProvider}>{row.model}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.esim}</td>
                      <td style={{ color: "var(--accent)", fontWeight: 700 }}>{row.lines}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p style={smallNote}>
            Last checked: {CHECKED}. Quickest check on your own iPhone: Settings → General → About — if
            an EID is listed, it has eSIM hardware. Official pages:{" "}
            {appleLink(APPLE.models, "Apple: which SIM your iPhone uses")}
            {" · "}
            {appleLink(APPLE.dualSim, "Apple: Dual SIM with an eSIM")}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Networks and bands are in{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>
              does eSIM work in Japan
            </Link>
            ; the Pixel, Galaxy and Xperia model table is in{" "}
            <Link href="/guides/esim/japan-esim-android" style={linkStyle}>
              Japan eSIM for Android
            </Link>
            ; an iPhone without eSIM needs a{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={linkStyle}>
              Japan SIM card instead of an eSIM
            </Link>
            .
          </p>
        </section>

        {/* Question H2s */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Before you buy</span>
          <h2 className={styles.sectionTitle}>Do I Need to Unlock My iPhone for a Japan eSIM?</h2>
          <p className={styles.bodyText}>
            <strong>Yes — Apple says your iPhone cannot be locked to a carrier to use another carrier&apos;s
            travel eSIM.</strong>{" "}
            If Settings → General → About → Carrier Lock shows anything other than &ldquo;No SIM
            Restrictions&rdquo;, only your home carrier can unlock it, and Apple notes that can take a few
            days — so ask well before the trip.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>
            When Should I Install My Japan eSIM on iPhone?
          </h2>
          <p className={styles.bodyText}>
            <strong>At home on Wi-Fi, a day or two before you fly.</strong>{" "}
            Apple says the iPhone needs Wi-Fi or a hotspot to activate an eSIM, which you will not have
            between the aircraft and passport control. On iOS 26 and later a travel eSIM bought before
            leaving may ask whether it is for home or travel, and on arrival a &ldquo;Turn On Travel
            eSIM&rdquo; notification can switch it on for you.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>
            Can I Keep My Home Number on iPhone with a Japan eSIM?
          </h2>
          <p className={styles.bodyText}>
            <strong>Yes: keep the home line on for calls and texts and put data on the Japan line.</strong>{" "}
            Apple says an iPhone uses one cellular data line at a time, and that if you use only the travel
            eSIM, FaceTime and iMessage keep working on your home number. Keep Data Roaming off on the home
            line; Apple notes the home eSIM may still incur roaming fees if both lines are on. iPhone 13
            and later can have two eSIMs active at once.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>
            Can I Add Suica to Apple Wallet with a Foreign iPhone?
          </h2>
          <p className={styles.bodyText}>
            <strong>Yes, on an iPhone 8 or later with an Apple Account using two-factor authentication.</strong>{" "}
            In Wallet tap + → Transit Card → Suica, PASMO or ICOCA, load an amount from a card already
            in Wallet, and set Express Mode to tap through ticket gates without unlocking. Loading money
            needs a connection, one more reason to have the Japan eSIM working before the station (Apple
            Support, checked 2026-10-26).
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
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            Not sure what size of plan to install? The{" "}
            <Link href="/guides/esim/japan-esim-data-plans" style={linkStyle}>
              Japan eSIM data plans
            </Link>{" "}
            guide works out how much data you need for Japan — 0.5 to 1.5 GB a day — from 1 GB plans to
            unlimited.
          </p>
        </section>

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <EsimRelatedCard href="/guides/esim/best-esim-japan">
              Best eSIM for Japan 2026: 7 Plans by Price &amp; Network
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-esim-android">
              Japan eSIM Android 2026: Pixel &amp; Galaxy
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
            <EsimRelatedCard href="/guides/esim/airalo-japan-review">
              Airalo Japan Review 2026: Is It Worth It?
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/sakura-mobile-review">
              Sakura Mobile Review 2026: Prices, Plans &amp; Is It Worth It?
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
