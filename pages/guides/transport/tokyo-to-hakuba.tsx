import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTripPrep from "../../../components/KlookTripPrep";
import BookingEsimCard from "../../../components/BookingEsimCard";
import HotelStayBlock from "../../../components/HotelStayBlock";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  hakubaAirportShuttleBus,
  hakubaExpressBusTokyo,
  hakubaHotelsUrl,
  jrEastPass,
  hakubaSkiSnowboardRental,
  jrPassWholeJapan,
  klookEsim,
  luggageDeliveryCards,
  naganoHakubaShuttleBus,
  shinkansenTokyoNagano,
  tokyoHakubaSameDayPrep,
} from "../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../lib/klook-links-a35";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import EsimQuickLine from "../../../components/EsimQuickLine";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Tokyo to Hakuba, added 30 Nov 2026 (task-jtk-20261130-02).
 *
 * The transport page for the Hakuba valley: shinkansen + bus, the direct highway bus,
 * the Azusa train and the airport coach, with fares, times and what each does with a ski
 * bag. Split from hakuba-ski-tours (packages, rental, resorts) and
 * where-to-stay-in-hakuba (the bed and the resort shuttles).
 *
 * Read on 30 Nov 2026 (node fetch unless noted):
 *   eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf — Shinkansen eTicket, regular
 *     season, reserved, for purchases from 14 Mar 2026: Tokyo–Nagano ¥8,250 adult,
 *     ¥4,120 child.
 *   media.jreast.co.jp/articles/6416 — Tokyo → Nagano: Kagayaki about 80 min, Hakutaka
 *     about 90, Asama about 105; Kagayaki all reserved.
 *   jreast.co.jp/en/multi/luggage-area/ — skis and oversized luggage: on the Hokuriku
 *     Shinkansen (and Tohoku, Joetsu…) no reservation for luggage storage; first come,
 *     first served; space limited in ski season; some trains have extra storage for skis.
 *   alpico.co.jp/traffic/express/nagano_hakuba/ + winter timetable / fare PDFs —
 *     12 Dec 2026 – 26 Mar 2027, every bus reservation; direct Nagano Sta. East exit
 *     8:15 → Happo Bus Terminal 9:25 (70 min); route 1 h 10 – 2 h 05; ¥3,500 to Hakuba
 *     Goryu / Hakuba Sta. / Happo / Iwatake, ¥3,800 to Tsugaike, Norikura, Cortina;
 *     booking opens two months ahead at 4:00; no toilet on board.
 *   alpico.co.jp/traffic/express/hakuba_shinjuku/ — Busta Shinjuku ⇔ Hakuba, Alpico
 *     and Keio; daytime 5 h 13 min (7:35 → Happo BT 12:48); winter 5 Dec 2026 – 31 Mar
 *     2027, up to six departures a day incl. the 23:05 night bus (Happo 5:50); winter
 *     fixed fares Shinjuku ⇔ Hakuba ¥6,400 Mon–Thu / ¥6,800 Fri & before holidays /
 *     ¥7,200 Sat, Sun & holidays / ¥7,800 peak days (25 Dec – 3 Jan, 11–14 Feb,
 *     20–23 Feb); web variable fares from ¥6,600; night bus +¥2,000; reservation, one
 *     month ahead (web from 4:00).
 *   alpico.co.jp/traffic/caution/ — skis and snowboards go in the trunk on route,
 *     limited-express and daytime highway buses (cover required); refused on night
 *     highway buses except Osaka/Kyoto–Hakuba; trunk luggage free.
 *   hakubavalley.com/en/access_en/ — from Tokyo by Hokuriku Shinkansen and express bus
 *     "in as little as 2 hours 50 minutes"; from Shinjuku by limited express Azusa "in
 *     as little as 3 hours 40 minutes".
 *   jreast.co.jp/press/2026/20261022_ho.pdf p.5 and the attached list — Azusa 83
 *     (Hakuba Express), Shinjuku 10:02 → Hakuba 14:10, all reserved, 19–27 & 30–31 Dec,
 *     1 & 4–31 Jan, 1–28 Feb (70 days).
 *   happo-one.jp/en/access/by-train/ and /by-bus/ — Narita → Tokyo by N'EX 1 h; Haneda
 *     → Hamamatsucho 15 min + JR to Tokyo 5 min; Hakuba Station → Happo-one 5 min by
 *     the Sarukura line bus.
 *
 * Rank pass, 9 Dec 2026 (task jtk-20261209-R08) — re-read the same day (node fetch / pdfjs):
 *   eki-net pr_hokuriku_normal.pdf — Tokyo–Nagano still ¥8,250 adult.
 *   alpico nagano_hakuba winter fare PDF (…/2026/11/12/89b93b….pdf) — Nagano Sta. East exit to
 *     Goryu Escal Plaza, Hakuba Goryu, Hakuba Sta., Snow Peak, Happo BT, Iwatake Shinden and
 *     Hakuba Iwatake Mountain Resort ¥3,500; Ochikura, Tsugaike, Norikura, Cortina ¥3,800.
 *     Winter timetable 12 Dec 2026 – 26 Mar 2027, every bus reservation-only.
 *   alpico hakuba_shinjuku — winter (5 Dec 2026 – 31 Mar 2027) stops: Goryu Escal Plaza (some
 *     buses), Hakuba Goryu, Hakuba-cho, Snow Peak, Happo BT. Hakuba Iwatake and Tsugaike are
 *     only on the spring–autumn timetable. 7:35 → Happo 12:48; fares unchanged.
 *   alpico caution — skis/boards in the trunk with a cover on route, limited-express and
 *     daytime highway buses; refused on night buses except Osaka/Kyoto–Hakuba.
 *   naganonow.com/book-nagano-snow-shuttle/ (Nagano Snow Shuttle booking page) — Haneda 10:15 →
 *     Hakuba Valley 16:00, ¥12,900 excl. tax (19 Dec – 7 Mar; 7:45/8:00 from 26 Dec, 21:15 from
 *     9 Jan); Narita 9:30 → 16:10, ¥13,400 excl. tax (19 Dec – 7 Mar); central Tokyo 10:40 →
 *     16:25 is listed from Hakuba only; "usually 5.5–6.5 hours", no toilet, comfort stops.
 * Carried: JR EAST PASS ¥35,000 for 5 days (jr-east-pass, re-read 30 Nov); JAPAN RAIL
 * PASS 7-day ¥50,000 official / ¥53,000 via agencies since 1 Oct 2026 (jr-pass-guide).
 * Not printed: a Shinjuku–Hakuba Azusa fare. JR East's post-revision fare search has
 * closed and no Azusa price table for Hakuba was readable, so the page sends readers to
 * Eki-net for that price. No Klook price.
 */

const CHECKED = checkedLabel("2026-12-09");

const ROUTE = "/guides/transport/tokyo-to-hakuba";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const EKI_PRICE_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf";
const JRE_TIME_URL = "https://media.jreast.co.jp/articles/6416";
const JRE_LUGGAGE_URL = "https://www.jreast.co.jp/en/multi/luggage-area/";
const JRE_AZUSA_URL = "https://www.jreast.co.jp/press/2026/20261022_ho.pdf";
const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";
const ALPICO_BAGS_URL = "https://www.alpico.co.jp/traffic/caution/";
const HV_ACCESS_URL = "https://www.hakubavalley.com/en/access_en/";
const HAPPO_TRAIN_URL = "https://www.happo-one.jp/en/access/by-train/";
const SNOW_SHUTTLE_URL = "https://naganonow.com/book-nagano-snow-shuttle/";
const ALPICO_WINTER_FARE_URL =
  "https://www.alpico.co.jp/traffic/datas/files/2026/11/12/89b93bedcc9c552023565774d2c5f783fdf495ce.pdf";

const LIFT = {
  happo: "/guides/attractions/hakuba-happo-one-lift-ticket",
  goryu: "/guides/attractions/hakuba-goryu-47-lift-ticket",
  iwatake: "/guides/attractions/hakuba-iwatake-lift-ticket",
};

const SHINKANSEN_FARE = "¥8,250";
const BUS_FARE = "¥3,500";
const TOTAL = "¥11,750";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type Row = { how: string; time: string; fare: string; changes: string; skis: string; stops: ReactNode };

const lk = (href: string, label: string) => <Link href={href}>{label}</Link>;

/** The comparison table. The verdict row is rendered first, then these. */
const rows: Row[] = [
  {
    how: "Hokuriku Shinkansen to Nagano + Alpico express bus",
    time: "From 2 h 50 min: about 80 min (Kagayaki) + 70 min direct bus",
    fare: `${SHINKANSEN_FARE} + ${BUS_FARE} = ${TOTAL} (reserved seat, regular season; bus ¥3,800 to Tsugaike)`,
    changes: "1 (Nagano Station, East exit bus stop). Train and bus are separate tickets",
    skis: "Yes. Shinkansen: free luggage space, first come first served. Bus: in the trunk with a cover",
    stops: (
      <>
        Hakuba Goryu ({lk(LIFT.goryu, "Goryu lift ticket")}), Hakuba Sta., Happo Bus Terminal (
        {lk(LIFT.happo, "Happo-one lift ticket")}), Hakuba Iwatake Mountain Resort (
        {lk(LIFT.iwatake, "Iwatake lift ticket")}), Tsugaike
      </>
    ),
  },
  {
    how: "Direct highway bus, Busta Shinjuku → Hakuba",
    time: "5 h 13 min (7:35 → Happo 12:48); night bus 23:05 → 5:50",
    fare: "¥6,400 Mon–Thu, ¥6,800 Fri / pre-holiday, ¥7,200 weekends, ¥7,800 peak days; web fares from ¥6,600; night bus +¥2,000",
    changes: "None",
    skis: "Daytime buses: yes, in the trunk with a cover. Night bus: refused",
    stops: (
      <>
        Hakuba Goryu ({lk(LIFT.goryu, "Goryu")}), Hakuba-cho, Snow Peak Land Station, Happo Bus Terminal (
        {lk(LIFT.happo, "Happo-one")}). No Iwatake or Tsugaike stop in winter
      </>
    ),
  },
  {
    how: "Limited express Azusa + JR Oito Line",
    time: "From 3 h 40 min; Azusa 83 Shinjuku 10:02 → Hakuba 14:10 on 70 winter days",
    fare: "On Eki-net for your date (JR East prints no Shinjuku–Hakuba fare); covered by the JR Pass and JR EAST PASS",
    changes: "None on Azusa 83; otherwise 1, onto the Oito Line",
    skis: "Yes, JR East luggage rules: free space, first come first served",
    stops: <>Hakuba Station; Happo-one is 5 min on by local bus</>,
  },
  {
    how: "Airport coach (Nagano Snow Shuttle) from Haneda / Narita",
    time: "Haneda 10:15 → 16:00 (5 h 45 min); Narita 9:30 → 16:10 (6 h 40 min)",
    fare: "Haneda ¥12,900, Narita ¥13,400, both plus tax (operator's page)",
    changes: "None",
    skis: "Yes: ski equipment and one piece of luggage per person (Klook listing)",
    stops: <>Hakuba Valley drop-offs set at booking</>,
  },
];

const faqItems = [
  {
    q: "How do you get from Tokyo to Hakuba?",
    a: `The fastest way is the Hokuriku Shinkansen from Tokyo to Nagano (about 80 minutes on the Kagayaki, ${SHINKANSEN_FARE} reserved) plus the Alpico express bus from Nagano Station's east exit (70 minutes direct, ${BUS_FARE}, reservation-only in winter): ${TOTAL} and as little as 2 hours 50 minutes. The cheapest is the direct bus from Busta Shinjuku, 5 hours 13 minutes from ¥6,400. From Haneda or Narita, the Nagano Snow Shuttle coach goes straight to Hakuba in about 5 hours 45 minutes to 6 hours 40 minutes for ¥12,900–¥13,400 plus tax. Checked ${CHECKED}.`,
  },
  {
    q: "Is there a direct bus from Tokyo to Hakuba?",
    a: "Yes. The Alpico / Keio highway bus runs from Busta Shinjuku to Hakuba Goryu, Hakuba-cho, Snow Peak Land Station and Happo Bus Terminal in 5 hours 13 minutes, up to six times a day in winter (5 December 2026 – 31 March 2027). Winter fares are ¥6,400 Monday–Thursday, ¥6,800 Fridays, ¥7,200 at weekends and ¥7,800 on peak days, plus ¥2,000 on the 23:05 night bus, which does not take skis or snowboards. It is reservation-only and opens one month ahead. In winter it does not stop at Hakuba Iwatake or Tsugaike.",
  },
  {
    q: "Can you take the bullet train to Hakuba?",
    a: "Not all the way. The Hokuriku Shinkansen stops at Nagano (about 80 minutes from Tokyo, ¥8,250 reserved); Hakuba has no shinkansen station, so the last 70 minutes are the Alpico bus (¥3,500). The JAPAN RAIL PASS and the JR EAST PASS (¥35,000 for 5 days) cover the shinkansen and the Azusa and Oito Line to Hakuba Station, but not the bus.",
  },
  {
    q: "How do you get from Narita or Haneda to Hakuba?",
    a: "On the Nagano Snow Shuttle coach: Haneda 10:15 → Hakuba 16:00 for ¥12,900 plus tax, or Narita 9:30 → 16:10 for ¥13,400 plus tax, from 19 December to 7 March, with no changes. By rail it is the Narita Express to Tokyo (about 1 hour) or the monorail and JR from Haneda (about 20 minutes), then the shinkansen and the Alpico bus.",
  },
  {
    q: "Can you bring skis on the bus to Hakuba?",
    a: "Yes on the daytime buses, no on the night bus. Alpico takes skis and snowboards in the trunk free of charge on its route, limited-express and daytime highway buses, with a cover required, but refuses them on night highway buses (the Shinjuku 23:05 included) and suggests sending them ahead by courier.",
  },
];

// 57 characters; the brand does not fit inside 60.
const TITLE = "Tokyo to Hakuba 2026-27: Bus vs Shinkansen vs Airport Bus";
const DESCRIPTION =
  "Tokyo to Hakuba by bus or bullet train: shinkansen + Alpico bus ¥11,750 in 2h50m, the direct Shinjuku bus 5h13m from ¥6,400, airport shuttles and skis.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/where-to-stay-in-hakuba", title: "Where to Stay in Hakuba: Hakuba Accommodation 2026-27" },
  { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours (2026-27): Tokyo Access, Lifts & Resorts" },
  { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "Hakuba Happo-One Lift Pass 2026-27: ¥9,800/Day" },
  { href: "/guides/attractions/hakuba-goryu-47-lift-ticket", title: "Hakuba 47 & Goryu Lift Pass Prices 2026-27" },
  { href: "/guides/attractions/hakuba-iwatake-lift-ticket", title: "Hakuba Iwatake Lift Ticket Prices" },
  { href: "/guides/transport/jr-east-pass", title: "JR East Pass 2026: New ¥35,000 Price, Area Map & Worth It?" },
  { href: "/guides/transport/japan-luggage-delivery", title: "Japan Luggage Delivery" },
  { href: "/guides/attractions/nozawa-onsen-ski", title: "Nozawa Onsen Ski (2026-27): Tokyo Access, Lifts & Onsen" },
  { href: "/guides/attractions/japan-ski-trip-itinerary", title: "Japan Ski Trip Itinerary" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function TokyoToHakubaPage({ updated }: { updated: PageUpdated }) {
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
                { "@type": "ListItem", position: 4, name: "Tokyo to Hakuba", item: URL },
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
          <span className={styles.breadCurrent}>Tokyo to Hakuba</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            Tokyo to Hakuba 2026-27: <br />Bus vs Shinkansen vs Airport Bus
          </h1>
          <p className={styles.heroSubtitle}>
            Every way from Tokyo and its airports to the Hakuba valley in winter, with the operators&apos; own times and
            fares, the stop for each resort, and what each one does with a ski bag.
          </p>
          <div className={styles.heroBadges}>
            {["Fares from JR East & Alpico", "Winter timetables", "Ski bag rules"].map((t) => (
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

        {/* One Simbye-first eSIM line on the first screen (task jtk-20261208-P01). */}
        <EsimQuickLine />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Fastest</p>
                <p className={styles.verdictStatValue}>Shinkansen + bus, 2 h 50 min, {TOTAL}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest</p>
                <p className={styles.verdictStatValue}>Shinjuku bus, 5 h 13 min, from ¥6,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>From the airport</p>
                <p className={styles.verdictStatValue}>Haneda coach, 5 h 45 min, ¥12,900 + tax</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The fastest way from <strong>Tokyo to Hakuba</strong> is the <strong>Hokuriku Shinkansen to Nagano</strong>{" "}
              plus the <strong>Alpico express bus</strong>: as little as 2 hours 50 minutes and {TOTAL} one way (
              {SHINKANSEN_FARE} reserved + {BUS_FARE}, the bus reservation-only from 12 December). The cheapest is the{" "}
              <strong>direct bus from Busta Shinjuku</strong>: 5 hours 13 minutes for ¥6,400 Monday to Thursday (¥7,800 on
              peak days) with no change. From the airports, the <strong>Nagano Snow Shuttle</strong> coach runs Haneda →
              Hakuba in 5 hours 45 minutes for ¥12,900 plus tax and Narita → Hakuba in 6 hours 40 minutes for ¥13,400 plus
              tax (19 December – 7 March). Operators&apos; figures, checked {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={shinkansenTokyoNagano.url} {...kBtn} className={styles.verdictBtn}>
                Tokyo → Nagano shinkansen →
              </KlookLink>
              <KlookLink href={naganoHakubaShuttleBus.url} {...kBtn} className={styles.verdictBtn}>
                Nagano → Hakuba bus →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Ski cards under the main CTA (task jtk-20261208-P01). */}
        <WinterSkiSameDayCards page="hakuba" />

        <KlookTripPrep
          headingLevel={3}
          label="Book the same day"
          heading="What to Book the Same Day as Your Seat"
          intro="The shinkansen ends at Nagano, not Hakuba. The bus, the bed it drops you at, the case you do not want to carry and the data to check it all are the parts to settle while the train is open in the next tab."
          items={tokyoHakubaSameDayPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>How Do You Get from Tokyo to Hakuba?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Shinkansen to Nagano, then the Alpico bus — unless the budget, a JR pass or a landing day decides.</strong>{" "}
            The direct Shinjuku bus is ¥3,950–¥5,350 cheaper and about 2 hours 20 minutes slower; the Azusa is the
            all-JR route; the airport coach is the one with no change after the flight. The shinkansen and the bus are
            two separate bookings.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Way", "Time", "Fare (adult, one way)", "Changes", "Skis", "Hakuba stops"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={{ fontSize: "0.86rem" }}><strong>Fastest → shinkansen + bus (2 h 50 min)</strong></td>
                    <td style={{ fontSize: "0.86rem" }}>Cheapest → Shinjuku day bus (from ¥6,400)</td>
                    <td style={{ fontSize: "0.86rem" }}>No change → Shinjuku bus or airport coach</td>
                    <td style={{ fontSize: "0.86rem" }}>Skis go free on all daytime options</td>
                    <td style={{ fontSize: "0.86rem" }}>Iwatake in winter → Nagano bus only</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.how}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.how}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{r.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.changes}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.skis}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.stops}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-09. Sources: {ext(EKI_PRICE_URL, "JR East, Shinkansen eTicket prices (Hokuriku)")}{" "}
            (Tokyo–Nagano ¥8,250 reserved, regular season, purchases from 14 March 2026);{" "}
            {ext(JRE_TIME_URL, "JR East, Tokyo to Nagano")} (Kagayaki about 80 min);{" "}
            {ext(ALPICO_NAGANO_URL, "Alpico, Nagano–Hakuba")} and its{" "}
            {ext(ALPICO_WINTER_FARE_URL, "winter fare table")} (¥3,500 to Goryu, Hakuba Sta., Happo and Hakuba Iwatake
            Mountain Resort; ¥3,800 to Tsugaike); {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba")} (winter
            stops and fares); {ext(JRE_AZUSA_URL, "JR East, winter extra trains")} (Azusa 83);{" "}
            {ext(HV_ACCESS_URL, "Hakuba Valley, access")} (2 h 50 min and 3 h 40 min);{" "}
            {ext(SNOW_SHUTTLE_URL, "Nagano Snow Shuttle, schedules and fares")};{" "}
            {ext(JRE_LUGGAGE_URL, "JR East, oversized luggage")}; {ext(ALPICO_BAGS_URL, "Alpico, luggage and skis")}.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            Winter timetables (December to March)
          </h3>
          <ul className={styles.bodyText}>
            <li>Shinjuku–Hakuba bus: winter timetable 5 December 2026 – 31 March 2027; peak fare (¥7,800) on 25 December –
              3 January, 11–14 February and 20–23 February.</li>
            <li>Nagano–Hakuba bus: 12 December 2026 – 26 March 2027, every bus reservation-only, booking from two months
              ahead at 4:00; no toilet on board.</li>
            <li>Azusa 83 through to Hakuba: 19–27 and 30–31 December, 1 and 4–31 January, 1–28 February.</li>
            <li>Nagano Snow Shuttle from the airports: 19 December – 7 March (some departures from 26 December or 9
              January).</li>
          </ul>

          {/* Booking buttons under the comparison (bus / shuttle / luggage 5%, lift & rental 6.5%, eSIM 20%). */}
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Book the legs that sell out first:</strong> the bus seat, the airport coach on a landing day, then
            the lift ticket and rental, and data for the bus app and shuttle times.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem", flexWrap: "wrap" }}>
            <KlookLink href={hakubaExpressBusTokyo.url} {...kBtn} className={styles.pickCta}>
              Tokyo → Hakuba express bus →
            </KlookLink>
            <KlookLink href={naganoHakubaShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Nagano → Hakuba bus →
            </KlookLink>
            <KlookLink href={hakubaAirportShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Narita / Haneda → Hakuba shuttle →
            </KlookLink>
            <KlookLink href={luggageDeliveryCards.hakuba.url} {...kBtn} className={styles.pickCta}>
              Send the city suitcase to the airport →
            </KlookLink>
            <KlookLink href={hakubaGoryu47LiftRental.url} {...kBtn} className={styles.pickCta}>
              Goryu & Hakuba47 lift + rental →
            </KlookLink>
            <KlookLink href={hakubaSkiSnowboardRental.url} {...kBtn} className={styles.pickCta}>
              Hakuba ski rental →
            </KlookLink>
            <KlookLink href={klookEsim.url} {...kBtn} className={styles.pickCta}>
              Japan eSIM →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Direct bus</span>
          <h2 className={styles.sectionTitle}>Is There a Direct Bus from Tokyo to Hakuba?</h2>
          <p className={styles.bodyText}>
            <strong>Yes — from Busta Shinjuku, in 5 hours 13 minutes.</strong> The Alpico / Keio highway bus runs up to
            six times a day in winter (5 December 2026 to 31 March 2027), calling at Hakuba Goryu, Hakuba-cho, Snow Peak
            Land Station and Happo Bus Terminal; the 7:35 reaches Happo at 12:48. Winter fares at the counter are ¥6,400
            Monday to Thursday, ¥6,800 on Fridays and before holidays, ¥7,200 at weekends and ¥7,800 on peak days (25
            December – 3 January, 11–14 February, 20–23 February); booked on the web they vary from ¥6,600. The 23:05
            night bus (Happo 5:50) costs ¥2,000 more and <strong>does not take skis or snowboards</strong> — Alpico
            suggests sending them ahead. Seats open one month before, from 4:00 on the web. In winter the bus does not
            go on to Hakuba Iwatake or Tsugaike (those stops are on the spring–autumn timetable only): for{" "}
            <Link href={LIFT.iwatake}>Hakuba Iwatake</Link> in winter, the Nagano bus stops at Hakuba Iwatake Mountain
            Resort; from Happo, the valley shuttles are in{" "}
            <Link href="/guides/attractions/where-to-stay-in-hakuba">where to stay in Hakuba</Link>. What a room costs at the end of the bus, by type and
            area, is in <Link href="/guides/attractions/where-to-stay-in-hakuba">Hakuba accommodation prices for 2026-27</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-09 — {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba highway bus")} and{" "}
            {ext(ALPICO_BAGS_URL, "Alpico, skis and snowboards")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakubaExpressBusTokyo.url} {...kBtn} className={styles.pickCta}>
              Tokyo / Yokohama → Hakuba express bus →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Rail passes</span>
          <h2 className={styles.sectionTitle}>Can You Take the Bullet Train to Hakuba?</h2>
          <p className={styles.bodyText}>
            <strong>Only as far as Nagano.</strong> Hakuba has no shinkansen station: the Hokuriku Shinkansen takes
            about 80 minutes from Tokyo to Nagano ({SHINKANSEN_FARE} reserved), and the last 70 minutes are the Alpico
            bus ({BUS_FARE}). The JR line into the valley (the Oito Line) comes from Matsumoto, not Nagano, which is why
            the bus is the link from the bullet train.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            Does the JR Pass cover the trip to Hakuba?
          </h3>
          <p className={styles.bodyText}>
            <strong>For the train, yes; for the bus, no.</strong> The JAPAN RAIL PASS and the{" "}
            <Link href="/guides/transport/jr-east-pass">JR EAST PASS</Link> (¥35,000 for 5 consecutive days) both cover
            the Hokuriku Shinkansen to Nagano and the Azusa and JR Oito Line all the way to Hakuba Station, from which
            Happo-one is 5 minutes by local bus. Neither covers the Alpico bus from Nagano ({BUS_FARE}) or the Shinjuku
            highway bus. A Tokyo–Nagano return is ¥16,500 on eTickets, so on its own the trip does not pay for a pass;
            it pays when the same days include{" "}
            <Link href="/guides/attractions/nozawa-onsen-ski">Nozawa Onsen</Link>, GALA Yuzawa or a Tohoku leg. With a
            pass, the all-JR Azusa route avoids the bus fare; without one, shinkansen and bus is faster.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-09 — {ext(EKI_PRICE_URL, "JR East eTicket prices")};{" "}
            {ext(HAPPO_TRAIN_URL, "Happo-one, access by train")}; JR EAST PASS price re-read for our{" "}
            <Link href="/guides/transport/jr-east-pass">JR East Pass guide</Link> the same day.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrEastPass.url} {...kBtn} className={styles.pickCta}>
              JR EAST PASS (5 or 10 days) →
            </KlookLink>
            <KlookLink href={jrPassWholeJapan.url} {...kBtn} className={styles.pickCta}>
              JAPAN RAIL PASS →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>From the airport</span>
          <h2 className={styles.sectionTitle}>How Do You Get from Narita or Haneda to Hakuba?</h2>
          <p className={styles.bodyText}>
            <strong>On the airport coach with no change, or by train through Tokyo Station.</strong> The Nagano Snow
            Shuttle runs Haneda 10:15 → Hakuba Valley 16:00 for ¥12,900 plus tax (19 December – 7 March; extra 7:45
            and 8:00 departures from 26 December and a 21:15 from 9 January) and Narita 9:30 → 16:10 for ¥13,400 plus
            tax; the operator puts the ride at 5.5–6.5 hours, with comfort stops and no toilet on board, and asks for 60–85
            minutes between landing and departure. By train, Happo-one&apos;s own route from Narita is the Narita Express
            to Tokyo (about 1 hour), then the shinkansen to Nagano and the express bus; from Haneda it is the monorail to
            Hamamatsucho (15 minutes) and JR to Tokyo (5 minutes) first — two changes with a ski bag on the day you land.
            With a night in Tokyo first, the city suitcase can be sent to the airport for the flight home (see{" "}
            <Link href="/guides/transport/japan-luggage-delivery">luggage delivery in Japan</Link>).
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-09 — {ext(SNOW_SHUTTLE_URL, "Nagano Snow Shuttle, Narita and Haneda schedules")};{" "}
            {ext(HAPPO_TRAIN_URL, "Happo-one, access by train")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakubaAirportShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Narita / Haneda → Hakuba coach →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Ski bags</span>
          <h2 className={styles.sectionTitle}>Can You Bring Skis on the Bus?</h2>
          <p className={styles.bodyText}>
            <strong>Yes on the daytime buses, no on the night bus.</strong> Alpico carries skis and snowboards in the
            trunk at no charge on its route, limited-express and daytime highway buses — so both the Nagano–Hakuba bus
            and the Shinjuku day buses — and asks for a cover on every board and pair of skis. The night highway buses
            (the Shinjuku 23:05 included) refuse them for lack of trunk space; Alpico suggests sending them ahead by
            courier. On the shinkansen and the Azusa, JR East has no reservation for oversized luggage: space is first
            come, first served and limited in ski season.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-09 — {ext(ALPICO_BAGS_URL, "Alpico, luggage, skis and snowboards")};{" "}
            {ext(JRE_LUGGAGE_URL, "JR East, oversized luggage")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={luggageDeliveryCards.hakuba.url} {...kBtn} className={styles.pickCta}>
              Luggage delivery (Tokyo hotel ⇔ airport) →
            </KlookLink>
            <KlookLink href={hakubaSkiSnowboardRental.url} {...kBtn} className={styles.pickCta}>
              Rent skis in Hakuba instead →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>Do You Need to Book the Nagano–Hakuba Bus?</h2>
          <p className={styles.bodyText}>
            <strong>Yes, in winter.</strong> From 12 December 2026 to 26 March 2027 every Alpico bus between Nagano and
            Hakuba is reservation-only, and Alpico warns you may not board without one. Booking opens two months ahead
            at 4:00 and closes 30 minutes before the first stop; the direct buses take 70 minutes, the others up to 2
            hours 5 minutes, with no toilet on board. The fare is {BUS_FARE} to Hakuba Goryu, Hakuba Station, Happo Bus
            Terminal or Hakuba Iwatake Mountain Resort and ¥3,800 to Tsugaike. Which stop to book depends on the bed — see{" "}
            <Link href="/guides/attractions/where-to-stay-in-hakuba">where to stay in Hakuba</Link>; lift tickets and
            packages are in <Link href="/guides/attractions/hakuba-ski-tours">Hakuba ski tours</Link>; what to do once
            you arrive, day by day, is in the 5-day{" "}
            <Link href="/guides/attractions/hakuba-5-day-ski-itinerary">Hakuba ski itinerary</Link>. Resorts closer to Tokyo
            than Hakuba, such as GALA Yuzawa and Naeba, are compared in our <Link href="/guides/attractions/best-ski-resorts-japan">best ski resorts in Japan</Link> table.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-12-09 — {ext(ALPICO_NAGANO_URL, "Alpico, Nagano–Hakuba")} (winter timetable and fare
            PDFs).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={naganoHakubaShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Book the Nagano → Hakuba bus →
            </KlookLink>
            <KlookLink href={hakubaHotelsUrl} {...kBtn} className={styles.pickCta}>
              Hakuba hotels →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="hakuba" />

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
            <h2 className={styles.ctaBannerTitle}>Train to Nagano, bus to the snow</h2>
            <p className={styles.ctaBannerDesc}>
              Book the bus as soon as the train is fixed — every winter seat from Nagano is reservation-only.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={shinkansenTokyoNagano.url} {...kBtn} className={styles.ctaBannerBtn}>
                Tokyo → Nagano tickets →
              </KlookLink>
              <KlookLink href={naganoHakubaShuttleBus.url} {...kBtn} className={styles.ctaBannerBtn}>
                Nagano → Hakuba bus →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
