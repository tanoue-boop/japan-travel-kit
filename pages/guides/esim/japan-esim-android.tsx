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
  plansFor,
  pricesCheckedLabel,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { klookEsim } from "../../../lib/klook-links";
import { SIMBYE_JAPAN_DISCOUNT_URL } from "../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";

// Written 28 Oct 2026 for the "japan esim android" searches; re-cut 1 Dec 2026 (R06) around
// what the top results answer: the Pixel and Galaxy menus, and what to check when the line
// will not connect (data roaming, data SIM, APN, restart).
//
// Sources, all read 1 Dec 2026 (SETUP_CHECKED):
//   Google  "How to use dual SIMs on your Google Pixel phone" (answer/9449293) — menu labels,
//           Pixel 3a and later dual SIM, Pixel 7 and later two eSIMs, Pixel 3a bought in Japan
//   Samsung UK "How to use an eSIM with your Galaxy phone" — Connections > SIM card manager >
//           Add mobile plan > Add using QR code / activation code
//   Klook FAQ 14411 (after arrival: Use eSIM, Mobile data, Roaming on) and 14428 (APN by plan)
//   Airalo help (Android install, Samsung data SIM, APN automatic / "globalapn", validity)
//   Holafly FAQ (roaming on at no extra charge, Samsung paths, Pixel APN "Global", validity)
//   Simbye FAQ (roaming on for the travel eSIM only, validity, install 1–2 days before)
//   breezesim.com home (eSIM Go's consumer brand: plan starts on first connection abroad)
// Prices come from data/esim-prices.json, refreshed daily from each provider's own site.
const SETUP_CHECKED = "2026-12-01";
const pricesCheckedAt = pricesCheckedLabel();

const ROUTE = "/guides/esim/japan-esim-android";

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
const simbyeShort = SIMBYE_10 ? `${formatUsd(SIMBYE_10.priceUsd)}` : "—";

// 53 characters; " | Japan Travel Kit" would take it past 60, so the brand is left off.
const TITLE = "Japan eSIM on Android (2026): Setup on Pixel & Galaxy";
const DESCRIPTION =
  `Japan eSIM on Android: add it under Network & internet > SIMs (Pixel) or SIM card manager (Galaxy), ` +
  `turn on roaming for it. 10 GB for a week from ${simbyeShort}.`;

/** Install steps: what to do × where it is on a Pixel × where it is on a Galaxy. */
const installRows: { step: string; pixel: string; galaxy: string }[] = [
  {
    step: "1. Add the eSIM (at home, on Wi-Fi)",
    pixel: "Settings → Network & internet → SIMs → Add SIM → set up an eSIM",
    galaxy: "Settings → Connections → SIM card manager (SIM manager) → Add mobile plan / Add eSIM",
  },
  {
    step: "2. Scan the QR code (or type the code)",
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
    step: "6. Only if there is still no data: APN",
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
    what: "Simbye and Airalo set it automatically (Airalo's fallback: globalapn). Holafly: Global. Klook: plus.4g (type default,ia) on per-day SoftBank plans, vmobile.jp on total-data IIJ/docomo plans.",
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
    install: "QR code, or paste the whole LPA:1$ code in one field",
    apn: "Automatic — no APN to type",
    price: SIMBYE_10?.discountedUsd
      ? `${planPrice(SIMBYE_10)}; ${formatUsd(SIMBYE_10.discountedUsd)} with the code below`
      : planPrice(SIMBYE_10),
    url: "https://simbye.com/pages/faq",
  },
  {
    provider: "Klook eSIM",
    install: "QR code or in-app activation",
    apn: "plus.4g (per-day SoftBank) or vmobile.jp (total-data IIJ/docomo) if not set",
    price: `Check on Klook — the listing shows from US$1.05 before you pick days and data (read ${klookEsim.specsCheckedAt})`,
    url: "https://www.klook.com/en-US/faq/category-142-question-14428/",
  },
  {
    provider: "eSIM Go (Breeze)",
    install: "QR code, at home on Wi-Fi",
    apn: "Not stated on breezesim.com",
    price: planPrice(ESIMGO_10),
    url: "https://breezesim.com/",
  },
  {
    provider: "Airalo",
    install: "QR code or manual code",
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

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const smallNote = { fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 } as const;

const faqItems = [
  {
    q: "Which Android phones support eSIM in Japan?",
    a: "Any carrier-unlocked Android phone with eSIM hardware. Google says a Pixel 3a or later can run one eSIM next to a physical SIM, a Pixel 7 or later can run two eSIMs, and a Pixel 3a bought in Japan cannot have two SIMs; Samsung's eSIM phones start at the Galaxy S20. On any other model, look for an EID under Settings → About phone (Status on a Galaxy).",
  },
  {
    q: "Do I need to turn on data roaming for a Japan eSIM?",
    a: "Yes, for the eSIM line only. Klook, Holafly and Simbye all tell Android users to switch data roaming on for the travel eSIM after landing, and Holafly says it adds no charge. Keep roaming off on your home SIM so it cannot pick up data by accident.",
  },
  {
    q: "Can I install the eSIM before I fly?",
    a: "Yes, and the providers recommend it: install at home on Wi-Fi, leave the line off, and switch it on in Japan. Simbye, Holafly and Breeze (eSIM Go) say the plan starts on the first connection in Japan, not at install; Airalo says the same for most plans and shows the exception under Package details → Activation Policy.",
  },
  {
    q: "Where do I add an eSIM on a Samsung Galaxy?",
    a: "Settings → Connections → SIM card manager (SIM manager on some versions) → Add mobile plan or Add eSIM, then Add using QR code. In Japan, set Mobile data to the eSIM in the same screen and turn on Data roaming under Connections → Mobile networks.",
  },
  {
    q: "Why is my Japan eSIM not working on Android?",
    a: "Check four things in order: data roaming on for the eSIM, the eSIM set as the mobile-data SIM, the eSIM line switched on, and the APN (Airalo globalapn, Holafly Global, Klook plus.4g or vmobile.jp by plan; Simbye needs none). Then turn airplane mode on for 10–30 seconds or restart the phone.",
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
              headline: TITLE,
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
                { "@type": "ListItem", position: 4, name: "Japan eSIM on Android", item: `https://www.japan-travel-kit.com${ROUTE}` },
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
          <span className={styles.breadCurrent}>Japan eSIM on Android</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            eSIM Japan Android Setup (2026): Pixel &amp; Galaxy Steps and Fixes
          </h1>
          <p className={styles.heroSubtitle}>
            Where to add a Japan eSIM on a Pixel or a Galaxy, the switches to flip after landing,
            and what to check when it shows signal but no data — from Google, Samsung and the
            eSIM companies&apos; own help pages.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Pixel & Galaxy menus", "Not-working checklist"].map((t) => (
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
            A Japan eSIM works on any carrier-unlocked Android phone with eSIM hardware — Google
            lists the Pixel 3a and later, Samsung the Galaxy S20 and later — and you add it under
            Settings → Network &amp; internet → SIMs on a Pixel or Settings → Connections → SIM card
            manager on a Galaxy.
          </strong>{" "}
          The cheapest plan with 10 GB for a 7-day trip is Simbye&apos;s{" "}
          {SIMBYE_10 ? `${SIMBYE_10.name} at ${formatUsd(SIMBYE_10.priceUsd)}` : "10 GB plan"}, against
          eSIM Go&apos;s {ESIMGO_10 ? `${ESIMGO_10.name} at ${formatUsd(ESIMGO_10.priceUsd)}` : "—"} and
          Airalo&apos;s {AIRALO_10 ? `${AIRALO_10.name} at ${formatUsd(AIRALO_10.priceUsd)}` : "—"}, prices
          checked {pricesCheckedAt}. After landing, switch the eSIM on, set it as the mobile-data SIM and turn
          data roaming on for that line only.
        </p>

        <EsimPageAnswer route={ROUTE} />

        {/* Install steps */}
        <section className={styles.comparisonSection} id="install">
          <span className={styles.sectionLabel}>Pixel &amp; Galaxy</span>
          <h2 className={styles.sectionTitle}>How Do You Install a Japan eSIM on Android?</h2>
          <p className={styles.bodyText}>
            Add it at home over Wi-Fi with the QR code from the provider&apos;s email, leave the line off,
            then do steps 3–5 after landing. The menus are the same idea on both phones; only the names
            differ.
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
            Last checked: {SETUP_CHECKED}. Labels shift a little between Android and One UI versions.
            Official pages:{" "}
            <a href="https://support.google.com/pixelphone/answer/9449293" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Google: dual SIMs on Pixel</a>
            {" · "}
            <a href="https://www.samsung.com/uk/support/mobile-devices/how-to-use-an-esim-with-your-galaxy-phone/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Samsung: eSIM on a Galaxy phone</a>
            {" · "}
            <KlookLink href="https://www.klook.com/en-US/faq/category-142-question-14411/" target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)" }}>Klook: connecting after arrival</KlookLink>
            {" · "}
            <a href="https://esim.holafly.com/faq/connection-or-qr-issues/why-data-not-working-android/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Holafly: data not working on Android</a>
            {" · "}
            <a href="https://www.airalo.com/help/getting-started-with-airalo/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Airalo help</a>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            The whole flow on any phone — buy, install, switch on — is in{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>
              how to get an eSIM for Japan
            </Link>
            ; on an iPhone, see{" "}
            <Link href="/guides/esim/japan-esim-iphone" style={linkStyle}>
              Japan eSIM for iPhone
            </Link>
            .
          </p>
        </section>

        {/* Not working */}
        <section className={styles.comparisonSection} id="not-working">
          <span className={styles.sectionLabel}>If it doesn&apos;t work</span>
          <h2 className={styles.sectionTitle}>eSIM Not Working in Japan on Android?</h2>
          <p className={styles.bodyText}>
            Signal bars but no data is almost always a setting, not a faulty eSIM: data roaming off on
            the eSIM, or the home SIM still set for mobile data. Work down this list in order.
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
            Last checked: {SETUP_CHECKED}. Official help pages:{" "}
            <KlookLink href="https://www.klook.com/en-US/faq/category-142-question-14428/" target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)" }}>Klook: can&apos;t connect with the Japan eSIM (APN)</KlookLink>
            {" · "}
            <a href="https://esim.holafly.com/faq/esim-setup-guide/google-pixel-apn-settings/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Holafly: Pixel APN</a>
            {" · "}
            <a href="https://simbye.com/pages/faq" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Simbye FAQ</a>
            {" · "}
            <a href="https://www.airalo.com/help/getting-started-with-airalo/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Airalo help (APN)</a>
          </p>
        </section>

        {/* Comparison + booking */}
        <section className={styles.comparisonSection} id="compare">
          <span className={styles.sectionLabel}>Side by side</span>
          <h2 className={styles.sectionTitle}>Which Japan eSIM Is Best for Android?</h2>
          <p className={styles.bodyText}>
            Simbye, for the lowest 10 GB price and no APN to set. Every eSIM here installs on Android by
            QR code; what differs is the price and whether you may have to type an APN. Whichever you pick,{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>how to set up an eSIM for Japan</Link>{" "}
            puts buying, installing and switching it on in order.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["eSIM", "Android install", "APN", "Cheapest 7+ days, 10 GB+"].map((h) => (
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
            Last checked: {SETUP_CHECKED} (install and APN, from each provider&apos;s help page); prices
            from the providers&apos; own sites, {pricesCheckedAt}. Official pages:{" "}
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
        </section>

        <EsimDaysTable />

        {/* Question H2s */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Compatibility</span>
          <h2 className={styles.sectionTitle}>Which Android Phones Support eSIM in Japan?</h2>
          <p className={styles.bodyText}>
            <strong>Any carrier-unlocked Android phone with eSIM hardware: Pixel 3a and later, and Galaxy
            S20 and later.</strong>{" "}
            Google says a Pixel 3a or later runs one eSIM beside a physical SIM, a Pixel 7 or later can
            hold two eSIMs, and a Pixel 3a bought in Japan cannot have two SIMs. For any other model,
            look for an EID under Settings → About phone (Status on a Galaxy): no EID, no eSIM. A phone
            bought on contract may also be carrier-locked, so ask the carrier that sold it before you buy
            a plan. A Wi-Fi-only tablet has no modem and cannot take an eSIM; the{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>
              does eSIM work in Japan
            </Link>{" "}
            guide has the model lists and the network bands.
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
            <strong>Yes: install it at home over Wi-Fi a day or two before, and leave the line off.</strong>{" "}
            Simbye, Holafly and Breeze (eSIM Go) say the plan starts on the first connection in Japan,
            not at install; Airalo says the same for most plans and shows any exception under Package
            details → Activation Policy. Holafly suggests installing at least a day ahead, Simbye one to
            two days.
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
              Best eSIM for Japan 2026: Top 4 Picks Compared
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-esim-iphone">
              Best eSIM for Japan on iPhone (2026): Setup in 5 Steps
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/how-to-set-up-esim-japan">
              How to Get an eSIM for Japan: Buy, Install &amp; Activate in 5 Steps
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/simbye-japan-review">
              Simbye Japan eSIM Review
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/does-esim-work-in-japan">
              Does eSIM Work in Japan? Networks, Bands &amp; Phones
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-sim-card-vs-esim-2026">
              eSIM vs SIM Card in Japan 2026: Budget Plans Compared
            </EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-esim-family-group">
              Japan eSIM for Family &amp; Group Travel (2026): Cost Per Head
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
