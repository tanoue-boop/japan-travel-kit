import Head from "next/head";
import Link from "next/link";
import EsimPageAnswer from "../../../components/EsimPageAnswer";
import StarRating from "../../../components/StarRating";
import styles from "../../../styles/BestEsimJapan.module.css";
import cardStyles from "../../../styles/SIMCardCard.module.css";
import KlookLink from "../../../components/KlookLink";
import { cheapestUnlimited, formatUsd, getProvider, priceFrom, pricesCheckedLabel } from "../../../lib/esim-prices";
import { pocketWifi, pocketWifis, specsCheckedAt } from "../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaTop } from "../../../components/EsimCta";
import { klookEsim } from "../../../lib/klook-links";
import { ESIM_PLACEMENT, pageTag } from "../../../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, simbyeTrackedUrl } from "../../../lib/simbye";
import esimPriceData from "../../../data/esim-prices.json";

// Owns "esim vs pocket wifi japan" (router or eSIM, cost per person). Which router to rent
// is best-pocket-wifi-japan's job ("pocket wifi japan", rental prices per company); SIM
// card or eSIM is japan-sim-card-vs-esim-2026's. Both link here with the "eSIM vs pocket
// WiFi" anchor, as do best-esim-japan and japan-esim-family-group (Dec 2 R06).
//
// Prices, Dec 2 R06:
// - eSIM: data/esim-prices.json, refreshed daily from each provider's own site. The like-for-
//   like plan is the cheapest 7-day unlimited plan, because every router compared is unlimited.
// - Router: Sakura Mobile's official price simulator (sakuramobile.jp/travel/wifi/, script
//   pricing3.1.js, key unlimitedDay7Col4Row1), read 2026-12-02: 7 days ¥7,780 before tax,
//   ¥8,558 tax included (regular ¥9,900, long-term discount 21%). Same page: up to 15
//   connections, 20-hour battery, pickup at Narita, Haneda, Kansai or Fukuoka or hotel
//   delivery, return in any postbox. Its unlimited-data FAQ guarantees 10GB a day at high speed.
// - Klook rental prices are not printed (site rule since 2026-11); the Klook rentals' specs
//   come from lib/pocket-wifi.ts.
// - USD conversion: the ECB reference rate stored in data/esim-prices.json (tracker.fx).
const ROUTE = "/guides/esim/pocket-wifi-vs-esim-japan";
const TAG = pageTag(ROUTE);
const URL_ = `https://www.japan-travel-kit.com${ROUTE}`;
const CHECKED = "2026-12-02";
const pricesCheckedAt = pricesCheckedLabel();

const SAKURA_SRC = "https://www.sakuramobile.jp/travel/wifi/";
const SAKURA_FUP_SRC =
  "https://support.sakuramobile.jp/hc/en-us/articles/29139634752921--Travel-Pocket-WiFi-I-am-confused-about-unlimited-data-What-does-unlimited-data-service-mean";
const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const SPONSORED_REL = "sponsored noopener noreferrer nofollow";
const ROUTER_JPY = 8558;
const ROUTER_DAYS = 7;

const FX = esimPriceData.tracker.fx;
const JPY_PER_USD = FX.perUsd.JPY;
const ROUTER_USD = ROUTER_JPY / JPY_PER_USD;

/** Simbye's cheapest 7-day unlimited plan; the code price is what the button sells. */
const SIMBYE_WEEK = cheapestUnlimited("simbye", ROUTER_DAYS);
const ESIM_EACH = SIMBYE_WEEK ? SIMBYE_WEEK.discountedUsd ?? SIMBYE_WEEK.priceUsd : 0;
const ESIM_LIST = SIMBYE_WEEK?.priceUsd ?? 0;
const ESIMGO_WEEK = cheapestUnlimited("esimgo", ROUTER_DAYS);
const AIRALO_WEEK = cheapestUnlimited("airalo", ROUTER_DAYS);

const usd = (n: number) => formatUsd(Math.round(n * 100) / 100);
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const routerEach = (people: number) => ROUTER_USD / people;
/** Smallest group at which one shared router costs less per head than an unlimited eSIM each. */
const BREAK_EVEN = (() => {
  for (let n = 1; n <= 15; n++) if (routerEach(n) < ESIM_EACH) return n;
  return 15;
})();

const AIRPORT = pocketWifi("ninja-wifi");
const HOTEL = pocketWifi("hotel-delivery");
const SIMBYE_URL = simbyeTrackedUrl(ESIM_PLACEMENT.brandCompare, TAG);

const TITLE = "eSIM vs Pocket WiFi in Japan (2026): Cost per Day Compared";
const DESCRIPTION =
  `eSIM vs pocket WiFi in Japan: for 1–2 people an eSIM is cheaper (${usd(ESIM_EACH)} a week, unlimited). ` +
  `A ${yen(ROUTER_JPY)} router wins from ${BREAK_EVEN} sharing. Cost per day table.`;

const badgeColorMap: Record<string, string> = {
  "bg-blue-500": cardStyles.badgeBlue,
  "bg-green-500": cardStyles.badgeGreen,
  "bg-orange-500": cardStyles.badgeOrange,
};

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" } as const;
const btnRow = { display: "flex", flexWrap: "wrap" as const, gap: "0.75rem", marginTop: "1rem" };

/** Cost table rows: people sharing one router vs an eSIM each, 7 days of unlimited data. */
const costRows = [1, 2, 3, 4].map((n) => {
  const router = routerEach(n);
  const cheaper = Math.abs(router - ESIM_EACH) < 1.5 ? "About even" : router < ESIM_EACH ? "Pocket WiFi" : "eSIM";
  return { n, router, cheaper };
});

const faqItems = [
  {
    q: "Is eSIM or pocket WiFi better in Japan?",
    a: `An eSIM is better for one or two people: Simbye's ${ROUTER_DAYS}-day unlimited eSIM is ${usd(ESIM_EACH)} per phone with code ${SIMBYE_DISCOUNT_CODE} (checked ${pricesCheckedAt}), against ${yen(ROUTER_JPY)} (about ${usd(ROUTER_USD)}) for Sakura Mobile's ${ROUTER_DAYS}-day unlimited router (sakuramobile.jp, ${CHECKED}). A pocket WiFi is better from ${BREAK_EVEN} people sharing — ${usd(routerEach(4))} each for four — or when a phone cannot take an eSIM.`,
  },
  {
    q: "What if my phone doesn't support eSIM?",
    a: `Rent a pocket WiFi or buy a physical SIM card. A phone takes an eSIM if Settings → About shows an EID and it is carrier-unlocked; if not, a router connects any phone over WiFi — Sakura Mobile's allows up to 15 connections, ${AIRPORT.name} on Klook up to ${AIRPORT.maxDevices} — and a physical travel SIM fits the phone's SIM tray (from ${priceFrom("sakura")} on Sakura Mobile, checked ${pricesCheckedAt}).`,
  },
  {
    q: "Can 4 people share one pocket WiFi?",
    a: `Yes. Four people with two devices each is eight connections, inside Sakura Mobile's 15 and the hotel-delivery rental's ${HOTEL.maxDevices}, though above ${AIRPORT.name}'s ${AIRPORT.maxDevices}. Shared four ways, Sakura Mobile's ${yen(ROUTER_JPY)} week is about ${usd(routerEach(4))} each (${usd(routerEach(4) / ROUTER_DAYS)} a day), less than an unlimited eSIM each at ${usd(ESIM_EACH)}. The catch: Sakura Mobile guarantees 10GB a day at high speed for the whole router, and everyone has to stay near whoever carries it.`,
  },
  {
    q: "How long does a pocket WiFi battery last in Japan?",
    a: `Sakura Mobile rates its router at 20 hours (sakuramobile.jp, ${CHECKED}); both Klook rentals are rated at ${AIRPORT.batteryHours} and include a power bank (listings read ${specsCheckedAt}). A router feeding several phones will not reach its rating, and when it goes flat every device on it goes offline. An eSIM runs on the phone's own battery, with nothing extra to charge.`,
  },
  {
    q: "Where do I pick up and return pocket WiFi in Japan?",
    a: `Sakura Mobile hands routers over at Narita, Haneda, Kansai or Fukuoka airport, or delivers to your hotel, and you return it in any Japan Post box (sakuramobile.jp, ${CHECKED}). ${AIRPORT.name} on Klook is ${AIRPORT.logistics}; the hotel-delivery rental is ${HOTEL.logistics}, in Tokyo, Osaka, Nagoya, Fukuoka and Hokkaido only. An eSIM arrives as a QR code by email, and there is nothing to return.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function PocketWifiVsEsimPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL_} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL_} />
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
          <span className={styles.breadCurrent}>eSIM vs Pocket WiFi</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Prices checked {pricesCheckedAt}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            One eSIM per phone, or one router for the whole group: the cost per person for a week,
            pickup and return, battery and data limits, side by side.
          </p>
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

        {/* Lead answer, in numbers */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For one or two people in Japan an eSIM is cheaper than a pocket WiFi: Simbye&apos;s {ROUTER_DAYS}-day
            unlimited eSIM costs {usd(ESIM_EACH)} per phone with code {SIMBYE_DISCOUNT_CODE}, while Sakura
            Mobile&apos;s {ROUTER_DAYS}-day unlimited router costs {yen(ROUTER_JPY)} tax included (about{" "}
            {usd(ROUTER_USD)}), or {usd(routerEach(2))} each for two. Three people sharing the router pay about{" "}
            {usd(routerEach(3))} each, roughly level with an eSIM each. From {BREAK_EVEN} people the pocket WiFi is
            cheaper per person: {usd(routerEach(4))} each for a week, or {usd(routerEach(4) / ROUTER_DAYS)} a day.
          </p>
        </section>

        <EsimPageAnswer route={ROUTE} />

        {/* Cost table — first row is the conclusion */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Cost per person</span>
          <h2 className={styles.sectionTitle}>How Much Do eSIM and Pocket WiFi Cost per Person for 7 Days?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            An eSIM costs the same per person whatever the group size; a router is one price split by the
            people sharing it, so it gets cheaper per head as the group grows. Both columns are unlimited data
            for {ROUTER_DAYS} days.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["People", "eSIM: per person (7 days)", "eSIM: per day", "Pocket WiFi: total", "Pocket WiFi: per person", "Pocket WiFi: per person per day", "Cheaper"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Verdict</td>
                    <td colSpan={5} style={{ fontWeight: 600 }}>
                      1–2 people: eSIM. 3 people: about even. {BREAK_EVEN}+ people: Pocket WiFi.
                    </td>
                    <td style={{ fontWeight: 600 }}>Depends on group size</td>
                  </tr>
                  {costRows.map((row) => (
                    <tr key={row.n}>
                      <td className={styles.tdProvider}>{row.n}</td>
                      <td>{usd(ESIM_EACH)}</td>
                      <td>{usd(ESIM_EACH / ROUTER_DAYS)}</td>
                      <td>{yen(ROUTER_JPY)} ({usd(ROUTER_USD)})</td>
                      <td>{usd(row.router)}</td>
                      <td>{usd(row.router / ROUTER_DAYS)}</td>
                      <td style={{ fontWeight: 600 }}>{row.cheaper}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}. eSIM: Simbye {SIMBYE_WEEK?.name ?? "Unlimited / 7 days"}, {usd(ESIM_LIST)} list
            price, {usd(ESIM_EACH)} with code {SIMBYE_DISCOUNT_CODE} (Simbye&apos;s own site, price check {pricesCheckedAt});
            the next cheapest {ROUTER_DAYS}-day unlimited eSIMs are eSIM Go at {ESIMGO_WEEK ? usd(ESIMGO_WEEK.priceUsd) : "—"} and
            Airalo at {AIRALO_WEEK ? usd(AIRALO_WEEK.priceUsd) : "—"}. Pocket WiFi: Sakura Mobile, {ROUTER_DAYS} days, tax
            included, from its{" "}
            <a href={SAKURA_SRC} target="_blank" rel="noopener noreferrer nofollow">official price simulator</a>{" "}
            (long-term discount applied). Dollars at ¥{JPY_PER_USD} = $1 (ECB reference rate, {FX.date}); Sakura Mobile
            charges in yen only. Ninja WiFi and Japan Wireless day rates and their Narita, Haneda and Kansai counters
            are compared on the{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" style={linkStyle}>Japan WiFi rental prices</Link> page.
          </p>
          <div style={btnRow}>
            <a href={SIMBYE_URL} target="_blank" rel={SPONSORED_REL} className={styles.pickCta}>
              Get Simbye eSIM ({usd(ESIM_EACH)} a week) →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
              Check Klook eSIM →
            </KlookLink>
            <KlookLink href={AIRPORT.affiliateUrl} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
              Book Klook pocket WiFi →
            </KlookLink>
          </div>
        </section>

        {/* Logistics table — first row is the conclusion */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pickup, battery, data</span>
          <h2 className={styles.sectionTitle}>What Else Differs Besides the Price?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            An eSIM has nothing to collect, charge or return; a pocket WiFi has to be picked up, kept charged
            and sent back, but it connects up to 15 devices of any kind.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "eSIM", "Pocket WiFi"].map((h, i) => (
                      <th key={h || `c${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Verdict", "Less to manage: 1–2 people", `Cheaper per head: ${BREAK_EVEN}+ people, or phones without eSIM`],
                    ["Pickup", "QR code by email, installed before you fly", "Airport counter (Narita, Haneda, Kansai, Fukuoka) or hotel delivery"],
                    ["Return", "Nothing to return", "Prepaid envelope in any Japan Post box, or the airport counter"],
                    ["Battery", "Uses the phone's own battery", `Sakura Mobile 20 hours; Klook rentals ${AIRPORT.batteryHours} + power bank`],
                    ["Data at full speed", "Simbye: 2GB a day, then 1 Mbps · Klook eSIM: up to 10GB a day", "Sakura Mobile: 10GB a day guaranteed, shared by everyone on it"],
                    ["Network", `Simbye: ${getProvider("simbye").network}`, `Sakura Mobile: docomo 4G/LTE · Klook rentals: ${AIRPORT.network}`],
                    ["Devices", "1 phone (hotspot allowed)", `Up to 15 (Sakura Mobile); ${AIRPORT.maxDevices} or ${HOTEL.maxDevices} on Klook`],
                  ].map(([label, esim, wifi]) => (
                    <tr key={label}>
                      <td className={styles.tdProvider}>{label}</td>
                      <td style={label === "Verdict" ? { fontWeight: 600 } : undefined}>{esim}</td>
                      <td style={label === "Verdict" ? { fontWeight: 600 } : undefined}>{wifi}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: {CHECKED}. Sources:{" "}
            <a href={SAKURA_SRC} target="_blank" rel="noopener noreferrer nofollow">Sakura Mobile pocket WiFi</a> (pickup,
            return, 15 connections, 20-hour battery) and{" "}
            <a href={SAKURA_FUP_SRC} target="_blank" rel="noopener noreferrer nofollow">its unlimited-data FAQ</a>;{" "}
            <a href={SIMBYE_URL} target="_blank" rel={SPONSORED_REL}>Simbye Japan eSIM</a>; the Klook eSIM and Klook WiFi
            listings (Klook WiFi specs read {specsCheckedAt}).
          </p>
          <div style={btnRow}>
            <a href={SIMBYE_URL} target="_blank" rel={SPONSORED_REL} className={styles.pickCta}>
              Get Simbye eSIM →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
              Check Klook eSIM →
            </KlookLink>
            <KlookLink href={HOTEL.affiliateUrl} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
              Klook pocket WiFi: hotel delivery →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        {/* Question H2s */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The short answer</span>
          <h2 className={styles.sectionTitle}>Is eSIM or Pocket WiFi Better in Japan?</h2>
          <p className={styles.bodyText}>
            An eSIM is better for one or two travellers, and a pocket WiFi for a group of {BREAK_EVEN} or more
            that stays together. Per person for a week of unlimited data, an eSIM is {usd(ESIM_EACH)} against{" "}
            {usd(routerEach(1))} for a router used alone and {usd(routerEach(4))} for a router shared by four.
            Price is not the only point: a router is one more device to charge, and whoever carries it carries
            everyone&apos;s connection, so a group that splits up for the afternoon leaves the others offline.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>No eSIM support</span>
          <h2 className={styles.sectionTitle}>What If My Phone Doesn&apos;t Support eSIM?</h2>
          <p className={styles.bodyText}>
            Then rent a pocket WiFi or buy a physical SIM card. A phone can take an eSIM if Settings → About
            shows an EID and the phone is carrier-unlocked; a router works with any phone over WiFi, and a
            physical travel SIM goes in the SIM tray, from {priceFrom("sakura")} on Sakura Mobile (checked{" "}
            {pricesCheckedAt}). If one person in a group has an older phone, that person can join the router
            while the others stay on eSIMs. The{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={linkStyle}>Japan SIM card vs eSIM</Link>{" "}
            guide compares the physical SIM route, and{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>does eSIM work in Japan</Link>{" "}
            covers the unlock check.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Groups</span>
          <h2 className={styles.sectionTitle}>Can 4 People Share One Pocket WiFi?</h2>
          <p className={styles.bodyText}>
            Yes, and four is where the router clearly wins: Sakura Mobile&apos;s {yen(ROUTER_JPY)} week split
            four ways is about {usd(routerEach(4))} each, against {usd(ESIM_EACH)} for an unlimited eSIM each.
            Count devices, not people: four people with a phone and a tablet each is eight connections, inside
            Sakura Mobile&apos;s 15 and the Klook hotel-delivery rental&apos;s {HOTEL.maxDevices}, but over{" "}
            {AIRPORT.name}&apos;s {AIRPORT.maxDevices}. Sakura Mobile guarantees 10GB a day at high speed for the
            router as a whole, so four people streaming video will reach it sooner than four people on maps. The{" "}
            <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>Japan eSIM for families</Link>{" "}
            guide also prices a phone hotspot shared from one eSIM.
          </p>
        </section>

        {/* Which page answers what */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            This page decides router or eSIM. To choose which router to rent, company by company with the
            total for 5, 7 and 14 days, see{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" style={linkStyle}>pocket WiFi rental prices in Japan</Link>;
            for the eSIM plans themselves, the{" "}
            <Link href="/guides/esim/best-esim-japan" style={linkStyle}>best eSIM for Japan</Link> comparison; and for
            how many GB a day the eSIM side needs,{" "}
            <Link href="/guides/esim/japan-esim-data-plans" style={linkStyle}>Japan eSIM data plans</Link>. Sharing the
            connection with a work laptop? The{" "}
            <Link href="/guides/esim/japan-esim-business" style={linkStyle}>eSIM for a business trip to Japan</Link>{" "}
            guide compares the tethering terms.
          </p>
        </section>

        {/* Klook pocket WiFi rentals (specs only; Klook prices are on the listings) */}
        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>Pocket WiFi on Klook</span>
          <h2 className={styles.sectionTitle}>Which Klook Pocket WiFi Should a Group Book?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.5rem" }}>
            Book {AIRPORT.name} to have data from arrivals, or the hotel-delivery router for more devices.
            Both give unlimited data on {AIRPORT.network}; what separates them is the device limit
            ({AIRPORT.maxDevices} against {HOTEL.maxDevices}) and where the router meets you. Specs are what each
            Klook listing states (read {specsCheckedAt}); prices change by date and currency, so check them on
            the listing.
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
                      <p className={cardStyles.priceFrom}>Data</p>
                      <p className={cardStyles.price}>{item.data}</p>
                      <p className={cardStyles.priceCurrency}>{item.collect}</p>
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
          <div style={btnRow}>
            <a href={SAKURA_URL} target="_blank" rel={SPONSORED_REL} className={styles.pickCta}>
              Check Sakura Mobile pocket WiFi →
            </a>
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

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/esim/best-pocket-wifi-japan", title: "Pocket WiFi Japan 2026: WiFi Rental from ¥830/Day (+ eSIM)" },
              { href: "/guides/esim/japan-sim-card-vs-esim-2026", title: "Japan SIM Card vs eSIM (2026)" },
              { href: "/guides/esim/best-esim-japan", title: "Best eSIM for Japan 2026" },
              { href: "/guides/esim/japan-esim-family-group", title: "Japan eSIM for Families: Shared Data vs One eSIM Each" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                    <line x1="12" y1="20" x2="12.01" y2="20" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{r.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Travelling alone or as a couple?</h2>
            <p className={styles.ctaBannerDesc}>
              Compare Simbye, Klook eSIM, Airalo and eSIM Go on price, data and networks.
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
