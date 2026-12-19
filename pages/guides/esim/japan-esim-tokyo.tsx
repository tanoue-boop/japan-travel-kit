import JwCouponNote from "../../../components/JwCouponNote";
import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import SimbyeOffer from "../../../components/SimbyeOffer";
import BookingEsimCard from "../../../components/BookingEsimCard";
import EsimRelatedCard from "../../../components/EsimRelatedCard";
import { InboundCta } from "../../../components/InboundGuide";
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
import {
  hanedaLimousineBus,
  klookEsim,
  naritaLimousineBus,
  tokyoSubwayTicket,
  type KlookSameDayCard,
} from "../../../lib/klook-links";
import { pocketWifi } from "../../../lib/pocket-wifi";
import { SIMBYE_JAPAN_DISCOUNT_URL } from "../../../lib/simbye";
import { JW_ESIM_PLANS_URL, JW_ESIM_SRC, JW_REL, jwEsim5g, jwEsimLabel } from "../../../lib/japan-wireless";
import { AT_HANEDA_FROM, AT_NARITA_FROM, airportTaxiUrls } from "../../../lib/inbound-partners";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import JwPocketWifiLine from "../../../components/JwPocketWifiLine";

/**
 * Tokyo eSIM, added 13 Dec 2026 (task jtk-20261213-01).
 *
 * "esim tokyo" (21 impressions, 46th in GSC's 28 days to 10 Dec) and "東京 esim" (34, 20.6th)
 * had no page of their own and landed on the hub. This page owns Tokyo and its two airports:
 * the plan by trip length (3, 5, 7, 10 days), the subway signal, setup after landing at Haneda
 * or Narita, and how much data a Tokyo day uses. Split: best-esim-japan = all of Japan,
 * japan-esim-osaka = Osaka/Kyoto/KIX, this page = Tokyo/HND/NRT.
 *
 * Read on 13 Dec 2026 (node fetch; scripts in .e1213tmp/):
 *   narita-airport.jp/en/service/internet/power-outlet/ — free Wi-Fi "FreeWiFi-NARITA" in every
 *     terminal and on the terminal shuttle buses; select it, accept the terms on the screen.
 *   tokyo-haneda.com/en/service/facilities/wireless_lan.html — "HANEDA-FREE-WIFI" in T1, T2 and
 *     T3; open the browser and follow the screen; not in shops (except lounges).
 *   tokyometro.jp/en/tips/freewifi/ — "[Notice] The service is currently suspended due to
 *     equipment upgrades" (Metro_Free_Wi-Fi, 61 stations, 3 hours per login). Tokyo Metro's
 *     notice (tokyometro.jp/info/files/wifi_service.pdf, search index) dates it from 1 Jul 2026.
 *   wifi-tokyo.jp — TOKYO FREE Wi-Fi (SSID TOKYO_FREE_Wi-Fi, OpenRoaming): one-time sign-up with
 *     a Google account, Apple ID or LINE ID, then automatic connection at green-sticker spots;
 *     START_TOKYO_Wi-Fi opens the sign-up without data; FREE_Wi-Fi_and_TOKYO is the older SSID.
 *   network.mobile.rakuten.co.jp/area/subway-network-boost/ — Rakuten Mobile is still upgrading
 *     Tokyo Metro / Toei stations in phases (lists for Mar 2026, Apr–Jul 2026, Aug 2026 onward).
 *   sakuramobile.jp/travel/esim/ — cards JSON: unlimited (au 5G) hotspot allowance 2 GB for 3
 *     days, 4 GB for 5, 6 GB for 7, 9 GB for 10; 3 GB/day plan on docomo, hotspot available.
 *   povo.jp/osaka-esim/en/ — plan image price_add_en_202510.png unchanged (prices as read for
 *     japan-esim-osaka on 12 Dec); "Service is only available in Japan"; no calls or SMS.
 * Search index (13 Dec 2026): Tokyo Metro / KDDI / docomo / SoftBank press releases — mobile
 *   service on all Tokyo Metro lines from 21 Mar 2013 and all Toei Subway sections from 27 Mar 2013.
 * Kept from japan-airport-sim-cards (6 Dec 2026): Haneda T3 eSIM GATE machine (2F arrivals, 24 h),
 *   Narita GPA SIM machines, Sakura Mobile pickup counters.
 * Data per hour: Sakura Mobile's data guide and Netflix help, as read for japan-esim-data-plans
 *   (9 Dec 2026).
 * Klook prices are not printed (Klook listing facts only).
 */
const FACTS_CHECKED = "2026-12-13";
const AIRPORTS_CHECKED = "2026-12-06";
const USAGE_CHECKED = "2026-12-09";
const pricesCheckedAt = pricesCheckedLabel();
const PRICES_ISO = (latestCheckedAt() ?? "").slice(0, 10);

const ROUTE = "/guides/esim/japan-esim-tokyo";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const POVO_URL = "https://povo.jp/osaka-esim/en/";
const NRT_WIFI_URL = "https://www.narita-airport.jp/en/service/internet/power-outlet/";
const NRT_SIM_URL = "https://www.narita-airport.jp/en/service/internet/rental/";
const HND_WIFI_URL = "https://tokyo-haneda.com/en/service/facilities/wireless_lan.html";
const HND_SIM_URL = "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html";
const METRO_WIFI_URL = "https://www.tokyometro.jp/en/tips/freewifi/index.html";
const METRO_MOBILE_PDF = "https://www.tokyometro.jp/news/2013/pdf/metroNes20130318_mobile.pdf";
const TOEI_MOBILE_URL = "https://www.docomo.ne.jp/info/news_release/2013/03/26_00.html";
const RAKUTEN_SUBWAY_URL = "https://network.mobile.rakuten.co.jp/area/subway-network-boost/";
const TOKYO_WIFI_URL = "https://www.wifi-tokyo.jp/en/";
const SAKURA_ESIM_URL = "https://www.sakuramobile.jp/travel/esim/";
const SAKURA_DATA_GUIDE = "https://www.sakuramobile.jp/blog/japan-sim/how-much-data-do-you-need-during-your-trip-to-japan/";
const NETFLIX_URL = "https://help.netflix.com/en/node/87";
const SAKURA_AFF = getProvider("sakura").affiliateUrl;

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
const JW7 = jwEsim5g(7);
const jwUsd = (days: number) => {
  const p = jwEsim5g(days);
  return p ? `US$${p.usd.toFixed(2)}` : "—";
};
const WIFI = pocketWifi("ninja-wifi");
const WIFI_HOTEL = pocketWifi("hotel-delivery");

/** Sakura Mobile unlimited (au 5G) hotspot allowance for the whole plan, from its eSIM page's plan cards. */
const SAKURA_HOTSPOT: Record<number, string> = { 3: "2 GB", 5: "4 GB", 7: "6 GB", 10: "9 GB" };

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>{label}</a>
);

/* ---------------------------------------------------------------- Table 1: by trip length */
type DaysRow = { days: number; simbye: string; klook: string; jw: string; sakura: string; povo: string };

const daysRows: DaysRow[] = [3, 5, 7, 10].map((d) => ({
  days: d,
  simbye: `${planLabel(simFixed(d))}; unlimited ${planLabel(unlimitedFor("simbye", d))}`,
  klook: "Price by date on Klook; unlimited plans 10 GB a day at full speed",
  jw: `${jwEsimLabel(jwEsim5g(d))}, 5G Unlimited`,
  sakura: `Unlimited ${planLabel(unlimitedFor("sakura", d))}, hotspot up to ${SAKURA_HOTSPOT[d]}`,
  povo:
    d === 3
      ? "Unlimited 3 days ¥1,540"
      : d === 10
        ? "15 GB / 15 days ¥2,630, or 30 GB / 30 days ¥4,170"
        : "15 GB / 15 days ¥2,630 (unlimited only up to 3 days)",
}));

const networkRow = {
  simbye: "docomo, au (KDDI), SoftBank, Rakuten Mobile",
  klook: "SoftBank 5G (per-day plans) / IIJ on docomo (total-data plans)",
  jw: "au (KDDI) 5G",
  sakura: "au (KDDI) 5G unlimited; docomo on the 3 GB-a-day plan",
  povo: "au (KDDI)",
};
const tetherRow = {
  simbye: "Allowed on every Japan plan",
  klook: "Allowed (per the listing)",
  jw: "1 GB a day",
  sakura: "Unlimited plan: 2 GB (3 days) to 9 GB (10 days) for the trip",
  povo: "Not stated on its page",
};

/* ---------------------------------------------------------------- Table 2: airports */
type AirportRow = { what: string; nrt: string; hnd: string };

const airportRows: AirportRow[] = [
  {
    what: "Bottom line",
    nrt: "Install at home; after landing switch the eSIM line on — or install it on FreeWiFi-NARITA",
    hnd: "Same; or buy and install on HANEDA-FREE-WIFI, or from the 24-hour eSIM machine in T3",
  },
  {
    what: "1. Before you land (at home, or on in-flight Wi-Fi)",
    nrt: "Buy the plan, scan its QR code over Wi-Fi, leave the new line switched off",
    hnd: "Same",
  },
  {
    what: "2. After landing",
    nrt: "Turn the eSIM line on, make it the mobile-data line, turn data roaming on for it only",
    hnd: "Same",
  },
  {
    what: "3. Free Wi-Fi to install on arrival (network name)",
    nrt: "“FreeWiFi-NARITA” in every terminal and on the terminal shuttle buses; accept the terms on the screen",
    hnd: "“HANEDA-FREE-WIFI” in T1, T2 and T3; open the browser and follow the screen (not inside shops)",
  },
  {
    what: "eSIM sold at the airport",
    nrt: "Not on the airport's listing (GPA SIM-card machines in T1, T2 and T3)",
    hnd: "eSIM GATE eSIM vending machine, T3 2F Arrival Lobby, 24 hours",
  },
  {
    what: "Pre-ordered Sakura Mobile eSIM QR code",
    nrt: "JAL ABC counter, T1 South Wing 1F and T2 1F, 06:30 to 1 hour after the last international arrival",
    hnd: "T3 JAL ABC counter 2F (closed 01:00–04:00); T2 Mobile Center 3F, 07:00–22:00",
  },
];

/* ---------------------------------------------------------------- Table 3: data by use */
type UseRow = { use: string; perHour: string; tokyo: string };
const useRows: UseRow[] = [
  {
    use: "Bottom line",
    perHour: "About 1 GB a day covers a normal Tokyo day",
    tokyo: "3 days → 3 GB · 5 days → 5 GB · a week → 7–10 GB · tethering or video every day → unlimited",
  },
  { use: "Maps and train routes (Google Maps navigation)", perHour: "~4 MB an hour", tokyo: "Almost nothing, even with the subway app open all day" },
  { use: "Web, translation and look-ups", perHour: "~60 MB an hour", tokyo: "A few hundred MB a day" },
  { use: "Social media (Instagram, TikTok)", perHour: "~360 MB an hour", tokyo: "The item that turns 1 GB a day into 2 GB" },
  { use: "Video calls home", perHour: "~480 MB an hour", tokyo: "One call a night adds about 0.5 GB a day" },
  { use: "Netflix, HD", perHour: "up to 3 GB an hour", tokyo: "Unlimited plan, or keep it to hotel Wi-Fi" },
  { use: "Tethering a laptop or a second phone", perHour: "Depends on the device", tokyo: "Check the hotspot cap: Japan Wireless 1 GB a day, Sakura 2–9 GB a trip" },
];

/* ---------------------------------------------------------------- Same-day cards */
const tokyoEsimSameDayCards: KlookSameDayCard[] = [
  {
    label: naritaLimousineBus.title,
    kind: "Airport bus",
    ctaLabel: "Check the Narita limousine bus →",
    url: naritaLimousineBus.url,
    why: "From all three Narita terminals to Tokyo hotels and stations, boarded with a QR code on the phone the eSIM just connected.",
  },
  {
    label: hanedaLimousineBus.title,
    kind: "Airport bus",
    ctaLabel: "Check the Haneda limousine bus →",
    url: hanedaLimousineBus.url,
    why: "The same operator from Haneda's three terminals, with Shinjuku and Ikebukuro among the stops.",
  },
  {
    label: tokyoSubwayTicket.title,
    kind: "City pass",
    ctaLabel: "Check the Tokyo Subway Ticket →",
    url: tokyoSubwayTicket.url,
    why: "Unlimited Tokyo Metro and Toei rides for 24, 48 or 72 hours — the lines where the eSIM keeps its signal underground.",
  },
];

/* ---------------------------------------------------------------- FAQ */
const faqItems = [
  {
    q: "What is the best eSIM for Tokyo?",
    a: `Simbye for the lowest price: ${S3 ? `${formatUsd(S3.priceUsd)} for ${S3.name}` : "its 3 GB plan"} covers 3 days and ${S7 ? `${formatUsd(S7.priceUsd)} for ${S7.name}` : "its 10 GB plan"} a week (prices checked ${pricesCheckedAt}), on docomo, au, SoftBank and Rakuten Mobile. Japan Wireless 5G Unlimited (${jwUsd(3)} for 3 days, ${jwUsd(7)} for 7) has no daily cutoff, and Sakura Mobile sells unlimited plans with a set hotspot allowance. All run on Japan's national networks, so none is better in Tokyo than elsewhere.`,
  },
  {
    q: "Does an eSIM work in the Tokyo subway?",
    a: "Yes. Mobile service has covered all Tokyo Metro lines since 21 March 2013 and every Toei Subway section since 27 March 2013, in stations and tunnels, on docomo, au (KDDI) and SoftBank, which carry the travel eSIMs. Rakuten Mobile is still upgrading individual subway stations in 2026. Tokyo Metro's own free Wi-Fi (Metro_Free_Wi-Fi) is suspended for equipment upgrades, so the eSIM is the way to stay online underground.",
  },
  {
    q: "How much data do you need for Tokyo?",
    a: "About 1 GB a day: 3 GB for 3 days, 5 GB for 5 and 7–10 GB for a week covers maps, train routes, translation and social media. Google Maps navigation uses about 4 MB an hour and social media about 360 MB an hour (Sakura Mobile's figures); daily video, video calls or tethering a laptop are what call for an unlimited plan.",
  },
  {
    q: "Can you set up an eSIM after landing at Haneda or Narita?",
    a: "Yes. Both airports have free Wi-Fi in every terminal — \"FreeWiFi-NARITA\" (also on the terminal shuttle buses) and \"HANEDA-FREE-WIFI\" — so you can buy and install an eSIM at the gate or baggage claim. Haneda Terminal 3 also has an eSIM GATE eSIM vending machine in the 2F arrival lobby, open 24 hours. Installing at home before you fly means data the moment you switch off flight mode.",
  },
  {
    q: "eSIM or pocket WiFi for Tokyo?",
    a: "An eSIM for one or two travellers: nothing to collect or return, and it works in the subway. A pocket WiFi suits a group sharing one connection or a phone that cannot take an eSIM, but it is one more device to charge and hand back at the airport.",
  },
];

// 13 Dec 2026 (jtk-20261213-01): "eSIM Tokyo" first; title = H1 = headline; breadcrumb "eSIM Tokyo". 55 characters.
const TITLE = "eSIM Tokyo 2026: Best Plans, Haneda/Narita Setup & Data";
const H1 = TITLE;
const CRUMB = "eSIM Tokyo";
const DESCRIPTION = `eSIM Tokyo for 3–10 days: Simbye 3 GB ${usd(S3)}, 10 GB ${usd(S7)}; Japan Wireless unlimited ${jwUsd(3)}. Subway signal, Haneda/Narita setup on free Wi-Fi, GB by use.`;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const providers = ["Simbye", "Klook eSIM", "Japan Wireless eSIM", "Sakura Mobile", "povo eSIM (KDDI)"];

export default function JapanEsimTokyoPage({ updated }: { updated: PageUpdated }) {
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
            What 3, 5, 7 or 10 days of data cost in Tokyo, whether it works in the subway, and how to get online
            when you land at Haneda or Narita.
          </p>
          <div className={styles.heroBadges}>
            {[`Prices checked ${pricesCheckedAt}`, "Haneda & Narita Wi-Fi read", "Subway coverage checked"].map((t) => (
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
              For 3–7 days in Tokyo, about 1 GB a day (3–10 GB in total) covers maps, train routes and translation for
              most people, and the cheapest is Simbye at {S3 ? `${formatUsd(S3.priceUsd)} for ${S3.name}` : "3 GB"} or{" "}
              {S7 ? `${formatUsd(S7.priceUsd)} for ${S7.name}` : "10 GB"} (prices checked {pricesCheckedAt}).
            </strong>{" "}
            Every Tokyo Metro line has had docomo, au and SoftBank signal in its tunnels since March 2013 and every Toei
            Subway section since the same month, so the eSIM keeps working underground. If you did not install it at
            home, Haneda (&ldquo;HANEDA-FREE-WIFI&rdquo;) and Narita (&ldquo;FreeWiFi-NARITA&rdquo;) both have free
            Wi-Fi in every terminal, enough to buy and install one before you reach the train.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By trip length</span>
          <h2 className={styles.sectionTitle}>What Is the Best eSIM for Tokyo?</h2>
          <p className={styles.bodyText}>
            <strong>Simbye has the lowest listed price for every length below; Japan Wireless is the unlimited plan with no
            daily cutoff; Sakura Mobile is the unlimited plan with a set hotspot allowance.</strong> Each cell is the
            cheapest plan that lasts the trip with at least 1 GB a day.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Days in Tokyo", ...providers].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={5} style={{ fontSize: "0.86rem", fontWeight: 600 }}>
                      3–5 days → Simbye {usd(S3)}–{usd(S5)}; a week → Simbye {usd(S7)} for 10 GB or {usd(S_UNL)} unlimited;
                      no daily cap → Japan Wireless from {jwUsd(3)}; hotspot for a laptop → Sakura Mobile unlimited
                    </td>
                  </tr>
                  {daysRows.map((r) => (
                    <tr key={r.days}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{r.days} days</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "190px" }}>{r.simbye}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "150px" }}>{r.klook}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "160px" }}>{r.jw}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "170px" }}>{r.sakura}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "160px" }}>{r.povo}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider}>Network</td>
                    <td style={{ fontSize: "0.84rem" }}>{networkRow.simbye}</td>
                    <td style={{ fontSize: "0.84rem" }}>{networkRow.klook}</td>
                    <td style={{ fontSize: "0.84rem" }}>{networkRow.jw}</td>
                    <td style={{ fontSize: "0.84rem" }}>{networkRow.sakura}</td>
                    <td style={{ fontSize: "0.84rem" }}>{networkRow.povo}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Tethering</td>
                    <td style={{ fontSize: "0.84rem" }}>{tetherRow.simbye}</td>
                    <td style={{ fontSize: "0.84rem" }}>{tetherRow.klook}</td>
                    <td style={{ fontSize: "0.84rem" }}>{tetherRow.jw}</td>
                    <td style={{ fontSize: "0.84rem" }}>{tetherRow.sakura}</td>
                    <td style={{ fontSize: "0.84rem" }}>{tetherRow.povo}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Unlimited, no daily cutoff</td>
                    <td colSpan={5} style={{ fontSize: "0.84rem" }}>
                      Japan Wireless 5G Unlimited — {jwEsimLabel(JW3)} for 3 days, {jwEsimLabel(JW7)} for 7 (fair-usage
                      policy for extreme use).{" "}
                      <a href={JW_ESIM_PLANS_URL} target="_blank" rel={JW_REL} style={linkStyle}>
                        See Japan Wireless unlimited eSIM plans →
                      </a>
                      <JwCouponNote product="esim" inline />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED}. Simbye and Sakura Mobile prices tracked daily (latest {PRICES_ISO}; Simbye
            list prices, 15% less with the code below; Sakura in US$ from its yen price); Japan Wireless prices as its plan
            page lists them; povo in yen, tax included (its eSIM is sold as the Osaka eSIM and works anywhere in Japan);
            Klook prices change by date. Official pages: {ext("https://simbye.com/products/esim-japan", "Simbye Japan")} ·{" "}
            {ext(JW_ESIM_SRC, "Japan Wireless eSIM plans")} · {ext(SAKURA_ESIM_URL, "Sakura Mobile eSIM")} ·{" "}
            {ext(POVO_URL, "povo eSIM")}. What the{" "}
            <Link href="/guides/esim/simbye-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>Simbye discount code</Link>{" "}
            covers, and what it does not, is in the Simbye review.
          </p>

          <SimbyeOffer />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="tokyo-days-table">
            <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              Get Simbye — 3 GB from {usd(S3)} →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
            <a href={SAKURA_AFF} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Sakura Mobile eSIM →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Haneda & Narita</span>
          <h2 className={styles.sectionTitle}>Can You Set Up an eSIM After Landing at Haneda or Narita?</h2>
          <p className={styles.bodyText}>
            <strong>Yes: Narita (&ldquo;FreeWiFi-NARITA&rdquo;) and Haneda (&ldquo;HANEDA-FREE-WIFI&rdquo;) have free Wi-Fi
            in every terminal, so you can buy and install an eSIM before you reach the train.</strong> Haneda Terminal 3
            also sells eSIMs from a machine in the 2F arrival lobby, open 24 hours; Narita&apos;s machines sell physical
            SIM cards only. Installing at home is still the quickest: the line connects when you switch off flight mode.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Step", "Narita (NRT)", "Haneda (HND)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {airportRows.map((r, i) => (
                    <tr key={r.what}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{r.what}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "220px" }}>{i === 0 ? <strong>{r.nrt}</strong> : r.nrt}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "220px" }}>{i === 0 ? <strong>{r.hnd}</strong> : r.hnd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED} (free Wi-Fi); machines and counters {AIRPORTS_CHECKED}. Official pages:{" "}
            {ext(NRT_WIFI_URL, "Narita, Wi-Fi")} · {ext(NRT_SIM_URL, "Narita, SIM card sales")} ·{" "}
            {ext(HND_WIFI_URL, "Haneda, wireless LAN")} · {ext(HND_SIM_URL, "Haneda, SIM and Wi-Fi rental")}. Screen by
            screen, the setup is in <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>how to set up an eSIM for Japan</Link>;
            every counter by terminal is in <Link href="/guides/esim/japan-airport-sim-cards" style={linkStyle}>Narita &amp; Haneda airport SIM cards</Link>.
            Landing at Haneda late? The <Link href="/guides/esim/japan-airport-sim-cards#by-terminal" style={linkStyle}>Haneda airport SIM card</Link>{" "}
            table shows the Terminal 1 and 2 SIM machines open until 24:00 and Terminal 3&apos;s 24-hour eSIM machine.
          </p>

          <InboundCta
            placement="tokyo-esim-airport-taxi"
            href={airportTaxiUrls.home}
            label="Book a flat-rate airport taxi (Airport Taxi) →"
            heading="Online at the gate — now the ride into Tokyo"
            more={[
              { href: airportTaxiUrls.fromNarita, label: `From Narita, from ${AT_NARITA_FROM}` },
              { href: airportTaxiUrls.fromHaneda, label: `From Haneda, from ${AT_HANEDA_FROM}` },
            ]}
          >
            One price per car by Tokyo ward zone, tolls included — from {AT_HANEDA_FROM} (Haneda) / {AT_NARITA_FROM}{" "}
            (Narita) — for families, big bags and late landings.
          </InboundCta>

          <KlookSameDayCards
            heading="Book the Rest of Your Tokyo Arrival"
            cards={tokyoEsimSameDayCards}
            footnote={
              <>
                Every train and bus from both airports, with fares, is in{" "}
                <Link href="/guides/transport/tokyo-airport-transfer" style={linkStyle}>Tokyo airport transfer</Link>; the
                subway and JR in <Link href="/guides/transport/tokyo-transportation" style={linkStyle}>Tokyo transportation</Link>.
              </>
            }
          />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Underground</span>
          <h2 className={styles.sectionTitle}>Does an eSIM Work in the Tokyo Subway?</h2>
          <p className={styles.bodyText}>
            <strong>Yes: mobile service has covered all Tokyo Metro lines since 21 March 2013 and every Toei Subway section
            since 27 March 2013, in stations and in the tunnels, on docomo, au (KDDI) and SoftBank.</strong> Those are the
            networks the travel eSIMs above use. Rakuten Mobile, the fourth carrier, publishes a station-by-station upgrade
            plan for both subways through 2026, so an eSIM that lists several networks (Simbye) is the hedge. Tokyo
            Metro&apos;s own free Wi-Fi, Metro_Free_Wi-Fi, is &ldquo;currently suspended due to equipment upgrades&rdquo;:
            underground, the eSIM is the connection.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED}. Official pages: {ext(METRO_MOBILE_PDF, "Tokyo Metro and carriers, all lines (2013)")} ·{" "}
            {ext(TOEI_MOBILE_URL, "docomo, all Toei Subway sections (2013)")} · {ext(RAKUTEN_SUBWAY_URL, "Rakuten Mobile, subway upgrade plan")} ·{" "}
            {ext(METRO_WIFI_URL, "Tokyo Metro, free Wi-Fi")}.
          </p>
        </section>

        <BookingEsimCard lead="Landing in Tokyo? Have the eSIM installed before you fly:" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Data</span>
          <h2 className={styles.sectionTitle}>How Much Data Do You Need for Tokyo?</h2>
          <p className={styles.bodyText}>
            <strong>About 1 GB a day: 3 GB for 3 days, 5 GB for 5 and 7–10 GB for a week.</strong> Maps and train routes
            barely register; social media and video calls are what use the data, and only daily video or a tethered
            laptop calls for unlimited.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Use in Tokyo", "Data per hour", "What it means for the plan"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {useRows.map((r, i) => (
                    <tr key={r.use}>
                      <td className={styles.tdProvider} style={{ minWidth: "170px" }}>{r.use}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "130px" }}>{i === 0 ? <strong>{r.perHour}</strong> : r.perHour}</td>
                      <td style={{ fontSize: "0.84rem", minWidth: "220px" }}>{i === 0 ? <strong>{r.tokyo}</strong> : r.tokyo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {USAGE_CHECKED} (data per hour); hotspot caps {FACTS_CHECKED}. Sources:{" "}
            {ext(SAKURA_DATA_GUIDE, "Sakura Mobile, how much data")} · {ext(NETFLIX_URL, "Netflix, data use")} ·{" "}
            {ext(SAKURA_ESIM_URL, "Sakura Mobile eSIM")}. Plan sizes by trip length are in{" "}
            <Link href="/guides/esim/japan-esim-data-plans" style={linkStyle}>Japan eSIM data plans</Link>.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Free Wi-Fi</span>
          <h2 className={styles.sectionTitle}>Is Free Wi-Fi in Tokyo Enough?</h2>
          <p className={styles.bodyText}>
            <strong>No: it works at marked spots, not on the trains and streets between them.</strong> The Tokyo
            Metropolitan Government&apos;s TOKYO FREE Wi-Fi (network TOKYO_FREE_Wi-Fi) needs a one-time sign-up with a
            Google account, Apple ID or LINE ID, then connects automatically wherever the green sticker is; the older
            FREE_Wi-Fi_and_TOKYO network is still listed. Tokyo Metro&apos;s station Wi-Fi is suspended. Use the free
            networks to save data, with the eSIM for everything in between.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {FACTS_CHECKED} — {ext(TOKYO_WIFI_URL, "TOKYO FREE Wi-Fi")} · {ext(METRO_WIFI_URL, "Tokyo Metro, free Wi-Fi")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Router or eSIM</span>
          <h2 className={styles.sectionTitle}>eSIM or Pocket WiFi for Tokyo?</h2>
          <p className={styles.bodyText}>
            <strong>An eSIM for one or two travellers; a pocket WiFi for a group sharing one connection.</strong> The eSIM
            has nothing to collect or return. On Klook, {WIFI.name} gives unlimited data on {WIFI.network} for up to{" "}
            {WIFI.maxDevices} devices and is {WIFI.logistics}; a hotel-delivery router takes up to {WIFI_HOTEL.maxDevices}{" "}
            devices and is {WIFI_HOTEL.logistics}. Rental prices change by date, so open the listing for yours.
          </p>
          <p className={styles.bodyText} style={note}>
            Router facts from the Klook listings, read 19 Oct 2026. The full comparison is in{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={linkStyle}>pocket WiFi vs eSIM for Japan</Link>, and
            the per-day rates and Narita and Haneda pickup counters for each{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" style={linkStyle}>Japan pocket WiFi rental</Link> are compared
            company by company.
          </p>
          <JwPocketWifiLine placement="r05-jw-line-esim-tokyo" />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", flexWrap: "wrap", gap: "0.6rem" }}>
            <KlookLink href={WIFI.klookUrl} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {WIFI.ctaText} →
            </KlookLink>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Other cities</span>
          <h2 className={styles.sectionTitle}>Does a Tokyo eSIM Work in Osaka, Kyoto and Mt Fuji?</h2>
          <p className={styles.bodyText}>
            <strong>Yes: there is no city-only eSIM; the same Japan plan covers Tokyo, the shinkansen, Kyoto, Osaka and
            the Fuji Five Lakes.</strong> Arriving through Kansai instead? The KIX setup and Osaka&apos;s free Wi-Fi are in{" "}
            <Link href="/guides/esim/japan-esim-osaka" style={linkStyle}>eSIM Osaka</Link>; every provider at the same
            sizes is in the <Link href="/guides/esim/best-esim-japan" style={linkStyle}>best eSIM for Japan 2026</Link> comparison.
          </p>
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
            <EsimRelatedCard href="/guides/esim/best-esim-japan">Best eSIM for Japan 2026: 7 Plans by Price &amp; Network</EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-airport-sim-cards">Narita &amp; Haneda Airport SIM Card 2026: Where to Buy &amp; Prices</EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-esim-osaka">eSIM Osaka 2026: Best Plans for KIX, USJ &amp; Kyoto</EsimRelatedCard>
            <EsimRelatedCard href="/guides/esim/japan-esim-unlimited">Unlimited Data eSIM for Japan 2026</EsimRelatedCard>
            <EsimRelatedCard href="/guides/transport/tokyo-airport-transfer">Tokyo Airport Transfer</EsimRelatedCard>
            <EsimRelatedCard href="/guides/attractions/tokyo-3-day-itinerary">Tokyo 3-Day Itinerary</EsimRelatedCard>
          </div>
        </section>

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Land in Tokyo already online</h2>
            <p className={styles.ctaBannerDesc}>
              Install the eSIM at home, switch it on at Haneda or Narita — it keeps working in the subway.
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
