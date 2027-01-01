import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../components/BookingEsimCard";
import HotelStayBlock from "../../../components/HotelStayBlock";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import { jrKansaiAreaPass3276, kyotoNaraArashiyamaTour } from "../../../lib/klook-links";
import { kansaiRailwayPass, osakaToKyotoSameDayCards, osakaToKyotoTripPrep } from "../../../lib/klook-links-p1202";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Osaka to Kyoto, added 2 Dec 2026 (task-jtk-20261202-02).
 *
 * The leg between the two cities and nothing else: four direct trains, their fares,
 * times and arrival stations. Split by "section" from kansai-area-pass (which pass),
 * kyoto-transportation (moving around inside Kyoto) and osaka-transportation (inside
 * Osaka).
 *
 * Read on 2 Dec 2026 (node fetch unless noted):
 *   westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf, 別紙4 (pdfjs) —
 *     JR special fare Osaka–Kyoto ¥580 (in force from 1 Apr 2025).
 *   keihan.co.jp/traffic/station/assets/pdf/fare/010.pdf (pdfjs) — from Yodoyabashi,
 *     fares from 1 Oct 2025: Gion-Shijo ¥490 (48.6 km), Sanjo ¥490, Demachiyanagi ¥550.
 *   enjoy-osaka-kyoto-kobe.com/article/a/ticket-osaka-to-kyoto/ (Hankyu's own visitor
 *     site) — Hankyu Osaka-umeda → Kyoto-kawaramachi adult ¥410, about 43 min by Limited
 *     Express, 6 trains an hour; JR Osaka → Kyoto ¥580, about 29 min by Special Rapid
 *     ("Rapid Service"), 4 an hour, 5:00–24:00; Keihan → Gion-Shijo ¥490, about 49 min,
 *     5 an hour; PRiVACE / Premium Car +¥500.
 *   kyoto.travel/en/info/transportation/index.html — JR Special Rapid approx. 30 min;
 *     Hankyu approx. 45 min to Karasuma / Kyoto-Kawaramachi; Keihan from Yodoyabashi
 *     approx. 48 min by Limited Express to Gion-Shijo / Sanjo; "An additional fee is
 *     required when riding the Nozomi bullet train with a JAPAN RAIL PASS."
 *   traininfo.jr-central.co.jp departure_info_15_1.json + train_info (all 152 eastbound
 *     departures from Shin-Osaka that day) — Shin-Osaka → Kyoto 13–15 min (Nozomi 105
 *     trains, median 13; Hikari 30, median 13; Kodama 17, median 15), first 06:00, last
 *     22:30.
 *   smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf (pdfjs) —
 *     smartEX non-reserved Kyoto–Shin-Osaka ¥1,450 (as of 1 Apr 2025).
 *   westjr.co.jp/global/en/ticket/westqr/kansaiarea/ — WEST QR Kansai Area Pass 1 day
 *     ¥2,700 adult, Special Rapid yes, "You cannot use the Shinkansen."
 *   hankyu.co.jp/kyotrain-garaku/en/service/ — Kyo-train Garaku weekends and holidays,
 *     Osaka-umeda 9:32 → Kyoto-kawaramachi 10:15, no extra charge.
 * Carried from kyoto-transportation (re-read there in Nov): JR Kyoto → Inari about 5 min,
 * Keihan Gion-Shijo → Fushimi-Inari ¥240. KANSAI ONE PASS wind-down from kansai-area-pass.
 * No Klook price.
 */

const CHECKED = checkedLabel("2026-12-02");

const ROUTE = "/guides/transport/osaka-to-kyoto";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const JR_FARE_URL = "https://www.westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf";
const KEIHAN_FARE_URL = "https://www.keihan.co.jp/traffic/station/assets/pdf/fare/010.pdf";
const HANKYU_URL = "https://enjoy-osaka-kyoto-kobe.com/article/a/ticket-osaka-to-kyoto/";
const GARAKU_URL = "https://www.hankyu.co.jp/kyotrain-garaku/en/service/";
const KYOTO_TRAVEL_URL = "https://kyoto.travel/en/info/transportation/index.html";
const JRC_URL = "https://traininfo.jr-central.co.jp/shinkansen/pc/ja/index.html";
const SMARTEX_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const KANSAI_PASS_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type Row = { line: string; from: string; to: string; time: string; fare: string; ic: string; forWho: ReactNode };

/** The comparison table. The verdict row is printed first, above these. */
const rows: Row[] = [
  {
    line: "Hankyu Kyoto Line (Limited Express)",
    from: "Osaka-umeda",
    to: "Kyoto-kawaramachi (Shijo)",
    time: "About 43 min; 6 trains an hour",
    fare: "¥410",
    ic: "Yes (ICOCA, Suica etc.)",
    forWho: "The cheapest ticket; hotels in Umeda; days that start in Gion, Nishiki Market or at Hankyu Arashiyama",
  },
  {
    line: "JR Kyoto Line (Special Rapid)",
    from: "Osaka (Umeda)",
    to: "Kyoto Station",
    time: "About 29 min; 4 trains an hour, 5:00–24:00",
    fare: "¥580",
    ic: "Yes",
    forWho: "Kansai Area Pass and JR Pass holders; Fushimi Inari, Arashiyama by JR, or the bus from Kyoto Station",
  },
  {
    line: "Keihan Main Line (Limited Express)",
    from: "Yodoyabashi (or Kyobashi)",
    to: "Gion-Shijo / Sanjo",
    time: "About 48–49 min; 5 trains an hour",
    fare: "¥490",
    ic: "Yes",
    forWho: "Hotels by Yodoyabashi or Kyobashi; Gion, Yasaka Shrine and the walk to Kiyomizu-dera",
  },
  {
    line: "Tokaido Shinkansen",
    from: "Shin-Osaka",
    to: "Kyoto Station",
    time: "13–15 min; 152 trains a day eastbound",
    fare: "¥1,450 non-reserved on smartEX",
    ic: "With smartEX, not a plain tap",
    forWho: "Hotels by Shin-Osaka; JR Pass holders on a Hikari or Kodama; anyone with luggage going on to Tokyo",
  },
];

const faqItems = [
  {
    q: "How do I get from Osaka to Kyoto?",
    a: `By one of four direct trains, none of which needs a reservation: Hankyu from Osaka-umeda to Kyoto-kawaramachi (¥410, about 43 minutes), the JR Special Rapid from Osaka Station to Kyoto Station (¥580, about 29 minutes), Keihan from Yodoyabashi to Gion-Shijo (¥490, about 49 minutes), or the shinkansen from Shin-Osaka to Kyoto (13–15 minutes, ¥1,450 non-reserved on smartEX). Pick by the station nearest your hotel and the part of Kyoto you are going to. Operators' figures, checked ${CHECKED}.`,
  },
  {
    q: "What is the cheapest way from Osaka to Kyoto?",
    a: "Hankyu: ¥410 for an adult from Osaka-umeda to Kyoto-kawaramachi, about 43 minutes on a Limited Express, with an ICOCA or Suica tap. Keihan to Gion-Shijo is ¥490 and JR to Kyoto Station ¥580. A return by Hankyu is ¥820, so a day pass only helps if you ride more than the two legs.",
  },
  {
    q: "Is the JR Pass valid from Osaka to Kyoto?",
    a: "Yes on JR, no on Hankyu or Keihan. The nationwide JAPAN RAIL PASS covers the JR Special Rapid from Osaka and the Hikari and Kodama from Shin-Osaka; the Nozomi needs an extra fee. The WEST QR Kansai Area Pass (¥2,700 for one day) covers the Special Rapid but not the shinkansen.",
  },
  {
    q: "Which station in Kyoto should I arrive at?",
    a: "Kyoto Station for Fushimi Inari (about 5 minutes on the JR Nara Line), Arashiyama by JR and the city buses; Kyoto-kawaramachi (Hankyu) for Nishiki Market, Pontocho and the west end of Gion; Gion-Shijo (Keihan) for Gion, Yasaka Shrine and the walk up to Kiyomizu-dera.",
  },
  {
    q: "How early should I leave Osaka for a Kyoto day trip?",
    a: "By about 7:30 to 8:00. JR runs between Osaka and Kyoto from 5:00 to midnight and the Special Rapid takes about 29 minutes, so an 8:00 departure puts you at Kyoto Station by about 8:30 and at Fushimi Inari, about 5 minutes further on the JR Nara Line, before 9:00. Trains run back until close to midnight.",
  },
];

// 40 characters + " | Japan Travel Kit" = 59.
const TITLE = "Osaka to Kyoto Train: Cheapest & Fastest | Japan Travel Kit";
const DESCRIPTION =
  "How to get from Osaka to Kyoto by train: Hankyu ¥410 in 43 min, JR Special Rapid ¥580 in 29 min, Keihan ¥490 to Gion, or the shinkansen in 13–15 min.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: Price (1-4 Days), Map & Worth It" },
  { href: "/guides/transport/kyoto-transportation", title: "Kyoto Bus & Subway Fares 2026: Bus ¥230, Subway ¥220–¥360" },
  { href: "/guides/transport/osaka-transportation", title: "Getting Around Osaka (2026): Subway, Trains & IC Cards Explained" },
  { href: "/guides/attractions/kyoto-1-day-itinerary", title: "One Day in Kyoto: 1 Day Itinerary, 3 Routes & Costs" },
  { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "Osaka Kyoto 3 Day Itinerary (2026): Day by Day & Bookings" },
  { href: "/guides/attractions/kansai-5-day-itinerary", title: "Kansai 5 Day Itinerary (2026): Osaka, Kyoto, Nara & Kobe" },
  { href: "/guides/transport/kansai-airport-to-kyoto", title: "Kansai Airport to Kyoto (2026): HARUKA vs Bus, Fares & Time" },
  { href: "/guides/attractions/where-to-stay-in-kyoto", title: "Where to Stay in Kyoto (2026): Best Areas, Compared by Line and Travel Time" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

export default function OsakaToKyotoPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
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
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESCRIPTION, updated }),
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
                { "@type": "ListItem", position: 3, name: "Transport & Getting Around", item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: "Osaka to Kyoto", item: URL },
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
          <Link href="/guides/transport" className={styles.breadLink}>Transport</Link>
          {crumbSep}
          <span className={styles.breadCurrent}>Osaka to Kyoto</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Osaka to Kyoto by Train: <br />Cheapest, Fastest and No-Change Options
          </h1>
          <p className={styles.heroSubtitle}>
            Four direct trains link the two cities. The right one depends on the station nearest your hotel and the
            part of Kyoto you are heading for.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Fares from JR, Hankyu & Keihan", "No booking needed"].map((t) => (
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
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest</p>
                <p className={styles.verdictStatValue}>Hankyu, ¥410</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Fastest</p>
                <p className={styles.verdictStatValue}>Shinkansen, 13–15 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>From Osaka Station</p>
                <p className={styles.verdictStatValue}>JR, ¥580, 29 min</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              <strong>Osaka to Kyoto</strong> is cheapest on <strong>Hankyu</strong>: ¥410 from Osaka-umeda to
              Kyoto-kawaramachi in about 43 minutes. The fastest train is the <strong>shinkansen</strong> from Shin-Osaka
              to Kyoto in 13–15 minutes (¥1,450 non-reserved on smartEX), and from Osaka Station the{" "}
              <strong>JR Special Rapid</strong> takes about 29 minutes for ¥580. All four lines, including{" "}
              <strong>Keihan</strong> from Yodoyabashi to Gion-Shijo (¥490, about 49 minutes), run straight through with
              no change and need no reservation. Operators&apos; figures, checked {CHECKED}.
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which Train Should You Take from Osaka to Kyoto?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>The one that leaves from the station nearest your hotel.</strong> Each line runs from a different
            Osaka station and arrives at a different part of Kyoto, so the fare gap matters less than the walk at each
            end.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Line", "From", "To", "Time", "Fare (adult, one way)", "IC card", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Cheapest → Hankyu</strong></td>
                    <td style={cell}>Fastest → shinkansen</td>
                    <td style={cell}>From Osaka Station → JR</td>
                    <td style={cell}>Gion → Keihan</td>
                    <td style={cell}>ICOCA on all but the shinkansen (smartEX there)</td>
                    <td style={cell}>No change, no booking on any of them</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.line}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.line}</td>
                      <td style={cell}>{r.from}</td>
                      <td style={cell}>{r.to}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.fare}</td>
                      <td style={cell}>{r.ic}</td>
                      <td style={cell}>{r.forWho}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02. Sources: {ext(HANKYU_URL, "Hankyu, How to Go to Kyoto from Osaka")} (Hankyu ¥410,
            about 43 min, 6 an hour; JR ¥580, about 29 min, 4 an hour, 5:00–24:00; Keihan ¥490, about 49 min, 5 an hour);{" "}
            {ext(JR_FARE_URL, "JR West, Keihanshin fares (annex 4: Osaka–Kyoto ¥580)")};{" "}
            {ext(KEIHAN_FARE_URL, "Keihan, fares from Yodoyabashi (Gion-Shijo ¥490, from 1 Oct 2025)")};{" "}
            {ext(KYOTO_TRAVEL_URL, "Kyoto City Tourism, Getting to Kyoto")} (JR approx. 30 min, Hankyu approx. 45,
            Keihan approx. 48); {ext(JRC_URL, "JR Central train information")} (Shin-Osaka → Kyoto 13–15 min across all
            152 eastbound trains on 2 Dec); {ext(SMARTEX_URL, "smartEX non-reserved prices")} (Kyoto–Shin-Osaka ¥1,450).
          </p>
        </section>

        <KlookSameDayCards heading="Book with the trip to Kyoto" cards={osakaToKyotoSameDayCards} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Cheapest</span>
          <h2 className={styles.sectionTitle}>What Is the Cheapest Way from Osaka to Kyoto?</h2>
          <p className={styles.bodyText}>
            <strong>Hankyu, at ¥410 one way.</strong> Limited Express trains leave Osaka-umeda six times an hour and reach
            Kyoto-kawaramachi in about 43 minutes, stopping at Karasuma on the way; tap an ICOCA or Suica at the gate.{" "}
            {/* R02 (31 Dec 2026): link to the ICOCA section of the IC card guide. */}
            An{" "}
            <Link href="/guides/transport/ic-cards-japan#icoca" style={{ color: "var(--accent)", fontWeight: 600 }}>
              ICOCA card
            </Link>{" "}
            costs ¥2,000 at JR West stations, including a ¥500 deposit you get back (checked 31 December 2026). On
            weekends and holidays the Kyo-train Garaku runs on the same line at no extra charge (9:32 from Osaka-umeda,
            10:15 at Kyoto-kawaramachi), and the PRiVACE reserved car costs ¥500 on top. Keihan is next at ¥490, and JR at
            ¥580. A Hankyu return is ¥820, so the{" "}
            <KlookLink href={kansaiRailwayPass.url} {...kBtn}>Kansai Railway Pass</KlookLink> only pays if the same days
            include Kobe, Nara or the airport on the private lines. The KANSAI ONE PASS is an IC card that pays fare by
            fare, not a discount pass, and its sales are being wound down. For the JR side, the{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link> is still on sale as a WEST QR
            ticket (only the paper version ended, on 30 September 2026) and is compared below.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — {ext(HANKYU_URL, "Hankyu, Osaka to Kyoto")};{" "}
            {ext(GARAKU_URL, "Hankyu, Kyo-train Garaku timetable")}; {ext(KEIHAN_FARE_URL, "Keihan fare table")};{" "}
            {ext(JR_FARE_URL, "JR West fares")}.
          </p>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Rail passes</span>
          <h2 className={styles.sectionTitle}>Is the JR Pass Valid from Osaka to Kyoto?</h2>
          <p className={styles.bodyText}>
            <strong>On JR, yes; on Hankyu and Keihan, no.</strong> The nationwide JAPAN RAIL PASS covers the Special Rapid
            from Osaka Station and the Hikari and Kodama from Shin-Osaka; Kyoto City Tourism notes that the Nozomi needs
            an additional fee with the pass. The{" "}
            <Link href="/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> (WEST QR, ¥2,700 for one day, ¥4,700
            for two) covers the Special Rapid but &ldquo;cannot be used on the Shinkansen&rdquo;. One Osaka–Kyoto return
            on JR is ¥1,160, so the one-day pass needs the HARUKA from Kansai Airport or a Nara or Himeji leg the same day
            to pay. Neither JR pass covers Kintetsu (Osaka-Namba to Kyoto via Yamato-Saidaiji, ¥1,140); the{" "}
            <Link href="/guides/transport/kintetsu-rail-pass">Kintetsu Rail Pass</Link> 1day (¥1,900) pays on an
            Osaka–Nara–Kyoto day. If you would rather not plan the trains, a{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka">Kyoto and Nara tour from Osaka</Link>{" "}
            does both cities by coach in about 9 to 10 hours.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "JR Special Rapid", "Shinkansen", "Hankyu / Keihan"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Any JR pass</strong></td>
                    <td style={cell}>JR Pass only (no Nozomi)</td>
                    <td style={cell}>Pay the fare or a private-railway pass</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>JAPAN RAIL PASS</td>
                    <td style={cell}>Yes</td>
                    <td style={cell}>Hikari / Kodama yes; Nozomi extra fee</td>
                    <td style={cell}>No</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>WEST QR Kansai Area Pass (¥2,700 / day)</td>
                    <td style={cell}>Yes</td>
                    <td style={cell}>No</td>
                    <td style={cell}>No</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Single tickets / ICOCA</td>
                    <td style={cell}>¥580</td>
                    <td style={cell}>¥1,450 non-reserved (smartEX)</td>
                    <td style={cell}>¥410 / ¥490</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — {ext(KANSAI_PASS_URL, "JR West, WEST QR Kansai Area Pass")};{" "}
            {ext(KYOTO_TRAVEL_URL, "Kyoto City Tourism, Getting to Kyoto")} (Nozomi fee with the JR Pass);{" "}
            {ext(SMARTEX_URL, "smartEX prices")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKansaiAreaPass3276.url} {...kBtn} className={styles.pickCta}>
              JR West Kansai Area Pass →
            </KlookLink>
            <KlookLink href={kansaiRailwayPass.url} {...kBtn} className={styles.pickCta}>
              Kansai Railway Pass (Hankyu, Keihan) →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Arrival</span>
          <h2 className={styles.sectionTitle}>Which Station in Kyoto Should You Arrive At?</h2>
          <p className={styles.bodyText}>
            <strong>Kyoto Station for the south and west, Kawaramachi or Gion-Shijo for the centre and east.</strong> JR and
            the shinkansen stop at Kyoto Station, where Fushimi Inari is about 5 minutes away on the JR Nara Line,
            Arashiyama is on the JR Sagano Line (the stop for{" "}
            <Link href="/guides/attractions/sagano-romantic-train-tickets">Sagano Romantic Train tickets</Link>, closed
            30 December 2026 to 28 February 2027) and the main city buses start. Hankyu ends at Kyoto-kawaramachi under
            Shijo-dori, a short walk from Nishiki Market and Pontocho. Keihan runs up the east bank of the Kamo River to
            Gion-Shijo and Sanjo, for Gion, Yasaka Shrine and the walk to Kiyomizu-dera; Keihan also reaches
            Fushimi-Inari from Gion-Shijo for ¥240. Routes from each station to each sight are in{" "}
            <Link href="/guides/transport/kyoto-transportation">Kyoto transportation</Link>; getting to these lines from
            your Osaka hotel is in <Link href="/guides/transport/osaka-transportation">Osaka transportation</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — {ext(KYOTO_TRAVEL_URL, "Kyoto City Tourism, Getting to Kyoto")}; JR Inari and
            Keihan fares as read for our Kyoto transportation guide.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day trip</span>
          <h2 className={styles.sectionTitle}>Osaka to Kyoto Day Trip: How Early Should You Leave?</h2>
          <p className={styles.bodyText}>
            <strong>By about 7:30 to 8:00.</strong> The JR line runs from 5:00 to midnight and the Special Rapid takes
            about 29 minutes, so an 8:00 train puts you at Kyoto Station by about 8:30 and at Fushimi Inari before
            9:00. From Umeda, Hankyu&apos;s Limited Express adds about a quarter of an hour but saves the
            change if the day starts in Gion. Coming back, trains run until close to midnight, so a Gion dinner does not
            need a hotel. A full one-day route is in our{" "}
            <Link href="/guides/attractions/kyoto-1-day-itinerary">Kyoto 1-day itinerary</Link>; with three days in all,
            see <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary">Osaka and Kyoto in 3 days</Link>.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Leave Osaka", "Line", "Arrive Kyoto", "First stop"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}><strong>Leave by 8:00</strong></td>
                    <td style={cell}>Kyoto Station by about 8:30</td>
                    <td style={cell}>Fushimi Inari before 9:00</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>8:00, Osaka Station</td>
                    <td style={cell}>JR Special Rapid (about 29 min)</td>
                    <td style={cell}>About 8:30, Kyoto Station</td>
                    <td style={cell}>JR Nara Line to Inari, about 5 min</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>8:00, Osaka-umeda</td>
                    <td style={cell}>Hankyu Limited Express (about 43 min)</td>
                    <td style={cell}>About 8:45, Kyoto-kawaramachi</td>
                    <td style={cell}>Nishiki Market, Gion on foot</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>8:00, Yodoyabashi</td>
                    <td style={cell}>Keihan Limited Express (about 49 min)</td>
                    <td style={cell}>About 8:50, Gion-Shijo</td>
                    <td style={cell}>Yasaka Shrine, then Kiyomizu-dera on foot</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-02 — journey times and JR operating hours from {ext(HANKYU_URL, "Hankyu, Osaka to Kyoto")};
            arrival times are departure plus the stated journey time, not a timetable.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={kyotoNaraArashiyamaTour.url} {...kBtn} className={styles.pickCta}>
              Kyoto day tour from Osaka →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Book before you go"
          heading="What Should You Book for a Day in Kyoto?"
          intro="The train needs no booking. These are the parts of a Kyoto day that do sell out or need a date: a guided day, a bed for a second day, a pass if it pays, and data. Klook prices change by date, so open a listing for the figure on yours."
          items={osakaToKyotoTripPrep}
        />

        <HotelStayBlock city="kyoto" />

        <EsimCtaBottom />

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
            {related.map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                    <path d="M9 9h6" />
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

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Half an hour to Kyoto</h2>
            <p className={styles.ctaBannerDesc}>
              The train needs no booking — the guided day and the hotel for a second Kyoto day do.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={kyotoNaraArashiyamaTour.url} {...kBtn} className={styles.ctaBannerBtn}>
                Kyoto day tour from Osaka →
              </KlookLink>
              <KlookLink href={jrKansaiAreaPass3276.url} {...kBtn} className={styles.ctaBannerBtn}>
                Kansai Area Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
