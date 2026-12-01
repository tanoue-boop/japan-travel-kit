import Head from "next/head";
import Link from "next/link";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import StarRating from "../../../components/StarRating";
import styles from "../../../styles/BestEsimJapan.module.css";
import cardStyles from "../../../styles/SIMCardCard.module.css";
import KlookLink from "../../../components/KlookLink";
import { getProvider, priceFrom, pricesCheckedLabel, siteCheapestFrom } from "../../../lib/esim-prices";
import { cheapestPerDay, pocketWifi, pocketWifis, ratesCheckedAt, specsCheckedAt } from "../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaTop } from "../../../components/EsimCta";

// eSIM prices on this page are read from data/esim-prices.json (refreshed daily);
// the Pocket WiFi rentals come from lib/pocket-wifi.ts. The two rental comparison
// cards below moved here from /wifi-pocket when that page was merged in (2026-10-09).
// Which of the two routers to book is best-pocket-wifi-japan's job, not this page's —
// this one only decides router-or-eSIM, so the cards here link onwards rather than
// re-arguing the choice.
const pricesCheckedAt = pricesCheckedLabel();
const ESIM_FROM = siteCheapestFrom();
const AIRALO_FROM = priceFrom("airalo");
const ESIMGO_FROM = priceFrom("esimgo");
const WIFI_FROM = cheapestPerDay();
const WIFI_AIRPORT = pocketWifi("ninja-wifi");

const badgeColorMap: Record<string, string> = {
  "bg-blue-500": cardStyles.badgeBlue,
  "bg-green-500": cardStyles.badgeGreen,
  "bg-orange-500": cardStyles.badgeOrange,
};

const faqItems = [
  {
    q: "Is eSIM cheaper than Pocket WiFi in Japan?",
    a: `For solo travellers, yes. Japan eSIM plans start from ${ESIM_FROM} (checked ${pricesCheckedAt}), while the rentals we list start at $${WIFI_FROM.fromUsdPerDay.toFixed(2)} per day — so a week's router costs more than a week's eSIM. For groups of 3 or more the router is a flat charge however many of you share it, which is where it wins.`,
  },
  {
    q: "Can I use Pocket WiFi and eSIM together?",
    a: "Yes. Some travellers use a Pocket WiFi for their laptop and tablet, and an eSIM on their phone for convenience. There's no technical barrier to using both simultaneously.",
  },
  {
    q: "Does Pocket WiFi work on the Shinkansen?",
    a: "Generally yes, though signal can drop briefly in tunnels. Major Pocket WiFi providers in Japan run on NTT Docomo or SoftBank networks, which have good Shinkansen coverage between major cities.",
  },
  {
    q: "Which is better for a family trip to Japan?",
    a: `For families with multiple devices — phones, tablets, kids' devices — Pocket WiFi is usually more cost-effective since one unit can connect up to ${WIFI_FROM.maxDevices} devices at a flat daily rate. For couples or solo travellers, eSIM is simpler and cheaper. Our family and group guide works the break-even point out in detail.`,
  },
  {
    q: "How many devices can connect to pocket WiFi?",
    a: `It varies more than the marketing suggests, so check the listing rather than assuming ten. Of the two rentals here, ${WIFI_AIRPORT.name} states up to ${WIFI_AIRPORT.maxDevices} connected devices and the hotel-delivery rental states up to ${WIFI_FROM.maxDevices}. Count devices rather than people — a couple with two phones, a tablet and a laptop is already at four. Connection speed can dip with several devices active at once, but for maps, messaging and light browsing it is rarely noticeable.`,
  },
  {
    q: "How long does a pocket WiFi battery last in Japan?",
    a: `Both rentals here are rated at ${WIFI_FROM.batteryHours}, and a rated figure is a best case — a router being used as a hotspot by several phones will not reach it. Both listings include a power bank, which is what makes a full day of sightseeing workable; carry it and a cable, because the router going flat takes every device on it offline at once.`,
  },
  {
    q: "Where do I pick up and return pocket WiFi in Japan?",
    a: `That is the main practical difference between rentals. ${WIFI_AIRPORT.name} is collected and returned at an airport counter and its listing covers all of Japan's international airports. The hotel-delivery rental is sent to your hotel instead — Tokyo, Osaka, Nagoya, Fukuoka and Hokkaido only — and goes back in a prepaid envelope through any Japan Post box, so there is no counter to find on departure. Book before you fly either way: the advertised rate is the advance-booking rate, and a delivery has to arrive before you do.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/esim/pocket-wifi-vs-esim-japan") } });

export default function PocketWifiVsEsimPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>Pocket WiFi vs eSIM for Japan 2026: Which Is Better?</title>
        <meta
          name="description"
          content="Pocket WiFi or eSIM for Japan? We compare price, convenience, and coverage to help you choose the best option for your trip."
        />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim/pocket-wifi-vs-esim-japan" />
        <meta property="og:title" content="Pocket WiFi vs eSIM for Japan 2026: Which Is Better?" />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim/pocket-wifi-vs-esim-japan" />
        <meta property="og:description" content="Pocket WiFi or eSIM for Japan? We compare price, convenience, and coverage to help you choose the best option for your trip." />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pocket WiFi vs eSIM for Japan 2026: Which Is Better?" />
        <meta name="twitter:description" content="Pocket WiFi or eSIM for Japan? We compare price, convenience, and coverage to help you choose the best option for your trip." />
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
              route: "/guides/esim/pocket-wifi-vs-esim-japan",
              headline: "Pocket WiFi vs eSIM for Japan 2026: Which Is Better?",
              updated,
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
          <Link href="/guides/esim" className={styles.breadLink}>eSIM</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Pocket WiFi vs eSIM</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Prices checked {pricesCheckedAt}
          </p>
          <h1 className={styles.heroTitle}>
            Pocket WiFi vs eSIM for Japan (2026): <br />Which Is Better?
          </h1>
          <p className={styles.heroSubtitle}>
            Both keep you connected in Japan.<br />
            But one is cheaper, simpler, and requires no extra hardware to carry.<br />
            Here&apos;s how to choose.
          </p>
          <div className={styles.heroBadges}>
            {["Prices checked daily", "Honest Comparison", "All Device Types"].map((t) => (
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

        <EsimPageAnswer route="/guides/esim/pocket-wifi-vs-esim-japan" />

        <EsimCtaTop />

        {/* Quick Answer */}
        <section className={styles.choiceSection}>
          <span className={styles.sectionLabel}>Quick Answer</span>
          <h2 className={styles.sectionTitle}>Which Should You Choose?</h2>
          <div className={styles.choiceGrid}>
            <div className={styles.choiceCard}>
              <div className={`${styles.choiceCardHeader} ${styles.choiceCardHeaderEsim}`}>
                <div className={styles.choiceCardIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <div>
                  <p className={styles.choiceCardTitle}>Choose eSIM if…</p>
                  <p className={styles.choiceCardSubtitle}>Best for solo travellers</p>
                </div>
              </div>
              <div className={styles.choiceCardBody}>
                <ul className={styles.choiceList}>
                  <li><span className={styles.choiceCheck}>✓</span> Solo traveller</li>
                  <li><span className={styles.choiceCheck}>✓</span> Budget traveller (from {ESIM_FROM})</li>
                  <li><span className={styles.choiceCheck}>✓</span> Short stay (under 2 weeks)</li>
                  <li><span className={styles.choiceCheck}>✓</span> eSIM-compatible phone</li>
                </ul>
              </div>
            </div>
            <div className={styles.choiceCard}>
              <div className={`${styles.choiceCardHeader} ${styles.choiceCardHeaderSim}`}>
                <div className={styles.choiceCardIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="6" width="18" height="12" rx="2" />
                    <path d="M19 9h2v6h-2" />
                  </svg>
                </div>
                <div>
                  <p className={styles.choiceCardTitle}>Choose Pocket WiFi if…</p>
                  <p className={styles.choiceCardSubtitle}>Best for groups &amp; families</p>
                </div>
              </div>
              <div className={styles.choiceCardBody}>
                <ul className={styles.choiceList}>
                  <li><span className={styles.choiceCheck}>✓</span> Group of 2 or more</li>
                  <li><span className={styles.choiceCheck}>✓</span> No eSIM-compatible phone</li>
                  <li><span className={styles.choiceCheck}>✓</span> Need laptop / tablet data</li>
                  <li><span className={styles.choiceCheck}>✓</span> Want unlimited data</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* What's the Difference */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Comparison</span>
          <h2 className={styles.sectionTitle}>What&apos;s the Difference?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Feature", "eSIM", "Pocket WiFi"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Setup", "QR code scan", "Pick up at airport"],
                    ["Devices", "1 phone", `Up to ${WIFI_FROM.maxDevices} devices`],
                    ["Battery needed", "No", `Yes — ${WIFI_FROM.batteryHours}`],
                    ["Price", `From ${ESIM_FROM}`, `From $${WIFI_FROM.fromUsdPerDay.toFixed(2)}/day`],
                    ["Best for", "Solo travel", "Groups & families"],
                    ["Data limit", "Capped or unlimited", "Unlimited on both rentals here"],
                  ].map(([feature, esim, wifi]) => (
                    <tr key={feature}>
                      <td className={styles.tdProvider}>{feature}</td>
                      <td style={{ color: "var(--sumi)", fontWeight: 600 }}>{esim}</td>
                      <td className={styles.tdNetwork}>{wifi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* eSIM Pros & Cons */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>eSIM</span>
          <h2 className={styles.sectionTitle}>eSIM: Pros &amp; Cons</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>Pros</p>
              <ul className={styles.pickList}>
                {[
                  "No extra device to carry",
                  "Instant activation before landing",
                  "Cheaper for solo travellers",
                  "Works on one phone seamlessly",
                ].map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>Cons</p>
              <ul className={styles.pickList}>
                {[
                  "Requires eSIM-compatible phone",
                  "Data-only (most plans)",
                  "Can't share with travel companions",
                ].map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Pocket WiFi Pros & Cons */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>Pocket WiFi</span>
          <h2 className={styles.sectionTitle}>Pocket WiFi: Pros &amp; Cons</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>Pros</p>
              <ul className={styles.pickList}>
                {[
                  `Share with up to ${WIFI_FROM.maxDevices} devices`,
                  "Works on any device (laptop, tablet)",
                  "No phone compatibility issues",
                  "Unlimited data on both rentals here",
                ].map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>Cons</p>
              <ul className={styles.pickList}>
                {[
                  "Extra device to carry and charge",
                  "Must be collected and returned",
                  "Can be lost or forgotten",
                  "More expensive for solo use",
                ].map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Which Should You Choose - scenarios */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Scenarios</span>
          <h2 className={styles.sectionTitle}>Which Should You Choose?</h2>
          <div className={styles.stepsList}>
            {[
              { scenario: "Solo traveller", rec: "eSIM", desc: "Simpler, cheaper, no extra hardware. Activate before landing and go." },
              { scenario: "Group of 2 or more", rec: "Pocket WiFi", desc: "Sharing one device is more cost-effective. Everyone stays connected." },
              { scenario: "No eSIM-compatible phone", rec: "Pocket WiFi", desc: "If your phone doesn't support eSIM, Pocket WiFi is the practical choice." },
              { scenario: "Need laptop data too", rec: "Pocket WiFi", desc: "Connect multiple devices including laptops, tablets, and cameras." },
              { scenario: "Short stay (under 1 week)", rec: "eSIM Go or Airalo", desc: `Budget eSIM plans start from ${ESIM_FROM} — hard to beat for a short trip.` },
            ].map((item, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{item.scenario} → {item.rec}</p>
                  <p className={styles.stepDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pocket WiFi rentals — moved here from /wifi-pocket */}
        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>Pocket WiFi rentals</span>
          <h2 className={styles.sectionTitle}>The Two Rentals Worth Booking</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.5rem" }}>
            If the comparison above points you at a router, these are the two we recommend. Both
            give unlimited data on {WIFI_FROM.network}; what separates them is the device limit
            ({WIFI_AIRPORT.maxDevices} against {WIFI_FROM.maxDevices}) and where the router meets
            you — an airport counter, or your hotel. Rates are the advertised cheapest booking on
            Klook as of {ratesCheckedAt} and are a floor rather than a quote; the rest was read off
            the listings {specsCheckedAt}. Our{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              pocket WiFi Japan
            </Link>{" "}
            guide compares rental prices per day, company by company, with the total for 5, 7 and 14 days, and
            our{" "}
            <Link href="/guides/esim/japan-esim-data-plans" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM data plans
            </Link>{" "}
            guide works out how many GB a day the eSIM side needs. Sharing the connection with a work laptop? The{" "}
            <Link href="/guides/esim/japan-esim-business" style={{ color: "var(--accent)", fontWeight: 600 }}>
              eSIM for a business trip to Japan
            </Link>{" "}
            guide compares the tethering terms.
          </p>
          <div className={styles.picksList}>
            {pocketWifis.map((item) => {
              const badgeCls = badgeColorMap[item.badgeColor] ?? cardStyles.badgeBlue;
              return (
                <article key={item.id} id={item.id} className={cardStyles.card}>
                  <div className={cardStyles.header}>
                    <div className={cardStyles.nameBlock}>
                      <div className={cardStyles.badgeRow}>
                        <span className={`${cardStyles.badge} ${badgeCls}`}>{item.badge}</span>
                      </div>
                      <h3 className={cardStyles.name}>{item.name}</h3>
                      <StarRating rating={item.rating} />
                    </div>
                    <div className={cardStyles.priceBlock}>
                      <p className={cardStyles.priceFrom}>From</p>
                      <p className={cardStyles.price}>${item.fromUsdPerDay.toFixed(2)}</p>
                      <p className={cardStyles.priceCurrency}>USD / day · checked {ratesCheckedAt}</p>
                    </div>
                  </div>

                  <div className={cardStyles.specs}>
                    <div>
                      <p className={cardStyles.specLabel}>Network</p>
                      <p className={cardStyles.specValue}>{item.network}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>Devices</p>
                      <p className={cardStyles.specValue}>Up to {item.maxDevices}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>Battery</p>
                      <p className={cardStyles.specValue}>{item.batteryHours}</p>
                    </div>
                  </div>

                  <div className={cardStyles.proscons}>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.prosLabel}`}>✓ Pros</p>
                      <ul className={cardStyles.pcList}>
                        {item.pros.map((p) => (
                          <li key={p} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconPro}>+</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.consLabel}`}>✗ Cons</p>
                      <ul className={cardStyles.pcList}>
                        {item.cons.map((c) => (
                          <li key={c} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconCon}>−</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={cardStyles.cta}>
                    <KlookLink
                      href={item.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className={cardStyles.ctaBtn}
                    >
                      {item.ctaText}
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </KlookLink>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Our Recommendations */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Our picks</span>
          <h2 className={styles.sectionTitle}>Our Recommendations</h2>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>Best eSIM: Airalo</p>
              <p className={styles.whoForDesc}>Largest eSIM marketplace. Japan plans from {AIRALO_FROM}. Runs on {getProvider("airalo").network}.</p>
              <a href={getProvider("airalo").affiliateUrl} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow" style={{ marginTop: "0.75rem", display: "inline-flex" }}>
                Get Airalo →
              </a>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v2m0 8v2m-4-6h2a2 2 0 1 0 0-4H9a2 2 0 1 0 0 4h2a2 2 0 1 0 0 4H9" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>Best Budget eSIM: eSIM Go</p>
              <p className={styles.whoForDesc}>Japan plans from {ESIMGO_FROM}. Great value on {getProvider("esimgo").network}.</p>
              <a href={getProvider("esimgo").affiliateUrl} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow" style={{ marginTop: "0.75rem", display: "inline-flex" }}>
                Get eSIM Go →
              </a>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="18" height="12" rx="2" />
                  <path d="M19 9h2v6h-2" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>Best Pocket WiFi: {WIFI_AIRPORT.name}</p>
              <p className={styles.whoForDesc}>
                Unlimited data on {WIFI_AIRPORT.network} for up to {WIFI_AIRPORT.maxDevices} devices
                from ${WIFI_AIRPORT.fromUsdPerDay.toFixed(2)}/day, collected and returned at an
                airport counter. Need more devices, or a hotel delivery?{" "}
                <Link href="/guides/esim/best-pocket-wifi-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
                  Compare both rentals →
                </Link>
              </p>
              <KlookLink href={WIFI_AIRPORT.affiliateUrl} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow" style={{ marginTop: "0.75rem", display: "inline-flex" }}>
                {WIFI_AIRPORT.ctaText} →
              </KlookLink>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Weighing a physical SIM as the third option? The{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan SIM card vs eSIM
            </Link>{" "}
            guide compares price, pickup and phone numbers. For one phone on a ten-day trip,{" "}
            <Link href="/guides/esim/japan-esim-10-days" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan eSIM for 10 days
            </Link>{" "}
            sizes the data and names the cheapest plan that lasts.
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
            <Link href="/guides/esim/best-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                  <line x1="9" y1="16" x2="13" y2="16" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan 2026: Top 4 Picks Compared</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/cheapest-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v2m0 8v2m-4-6h2a2 2 0 1 0 0-4H9a2 2 0 1 0 0 4h2a2 2 0 1 0 0 4H9" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Cheapest eSIM for Japan 2026: Best Budget Picks</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-esim-family-group" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="18" height="12" rx="2" />
                  <path d="M19 9h2v6h-2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan eSIM for Family &amp; Group Travel: Where the Break-Even Falls</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/best-pocket-wifi-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                  <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                  <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                  <line x1="12" y1="20" x2="12.01" y2="20" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Pocket WiFi Japan 2026: Rental Prices Compared (Per Day)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Ready to choose your Japan eSIM?</h2>
            <p className={styles.ctaBannerDesc}>
              Compare Airalo, Holafly, eSIM Go, and Sakura Mobile on price, coverage, and features.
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
