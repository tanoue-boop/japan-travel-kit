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
  jrPassWholeJapan,
  naganoHakubaShuttleBus,
  shinkansenTokyoNagano,
  tokyoHakubaSameDayPrep,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import EsimQuickLine from "../../../components/EsimQuickLine";
import WinterSkiSameDayCards from "../../../components/WinterSkiSameDayCards";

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
 * Carried: JR EAST PASS ¥35,000 for 5 days (jr-east-pass, re-read 30 Nov); JAPAN RAIL
 * PASS 7-day ¥50,000 official / ¥53,000 via agencies since 1 Oct 2026 (jr-pass-guide).
 * Not printed: a Shinjuku–Hakuba Azusa fare. JR East's post-revision fare search has
 * closed and no Azusa price table for Hakuba was readable, so the page sends readers to
 * Eki-net for that price. No Klook price.
 */

const CHECKED = checkedLabel("2026-11-30");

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

const SHINKANSEN_FARE = "¥8,250";
const BUS_FARE = "¥3,500";
const TOTAL = "¥11,750";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type Row = { how: string; time: string; fare: string; book: ReactNode; skis: string };

/** The comparison table. First row is the answer. */
const rows: Row[] = [
  {
    how: "Hokuriku Shinkansen to Nagano + Alpico express bus",
    time: "About 80 min (Kagayaki) + 70 min direct bus; as little as 2 h 50 min in all",
    fare: `${SHINKANSEN_FARE} + ${BUS_FARE} = ${TOTAL} (reserved seat, regular season)`,
    book: (
      <>
        Train: Eki-net / e5489 or{" "}
        <KlookLink href={shinkansenTokyoNagano.url} {...kBtn}>Klook</KlookLink>; bus: reservation only (Highway Bus.com or{" "}
        <KlookLink href={naganoHakubaShuttleBus.url} {...kBtn}>Klook</KlookLink>)
      </>
    ),
    skis: "Yes. Shinkansen: free luggage space, no reservation, first come first served. Bus: in the trunk, with a cover",
  },
  {
    how: "Direct highway bus, Busta Shinjuku → Hakuba",
    time: "5 h 13 min daytime (7:35 → Happo 12:48); night bus 23:05 → 5:50",
    fare: "¥6,400 Mon–Thu, ¥6,800 Fri / pre-holiday, ¥7,200 weekends, ¥7,800 peak days; web fares from ¥6,600; night bus +¥2,000",
    book: (
      <>
        Reservation only, one month ahead (Highway Bus.com); Klook sells a{" "}
        <KlookLink href={hakubaExpressBusTokyo.url} {...kBtn}>Tokyo Station / Yokohama</KlookLink> express bus
      </>
    ),
    skis: "Daytime buses: yes, in the trunk with a cover. Night bus: skis and boards refused",
  },
  {
    how: "Limited express Azusa + JR Oito Line",
    time: "As little as 3 h 40 min; Azusa 83 runs Shinjuku 10:02 → Hakuba 14:10 with no change on 70 winter days",
    fare: "On Eki-net for your date (JR East prints no Shinjuku–Hakuba fare); covered by the JR Pass and JR EAST PASS",
    book: "Eki-net or a JR East ticket office; Azusa 83 is all reserved",
    skis: "Yes, JR East luggage rules: free space, first come first served; limited in ski season",
  },
  {
    how: "Airport coach from Narita / Haneda",
    time: "Times on the listing",
    fare: "On the listing for your date",
    book: <KlookLink href={hakubaAirportShuttleBus.url} {...kBtn}>Klook</KlookLink>,
    skis: "Yes: ski equipment and one piece of luggage per person included (Klook listing)",
  },
];

const faqItems = [
  {
    q: "How do I get from Tokyo to Hakuba?",
    a: `Take the Hokuriku Shinkansen from Tokyo to Nagano (about 80 minutes on the Kagayaki, ${SHINKANSEN_FARE} reserved in regular season), then the Alpico express bus from Nagano Station's east exit to Hakuba (70 minutes on the direct buses, ${BUS_FARE}, reservation required in winter): ${TOTAL} and as little as 2 hours 50 minutes in all. The direct bus from Busta Shinjuku takes 5 hours 13 minutes for ¥6,400–¥7,800, and the Azusa train from Shinjuku as little as 3 hours 40 minutes. Checked ${CHECKED}.`,
  },
  {
    q: "Is there a direct bus from Tokyo to Hakuba?",
    a: "Yes. The Alpico / Keio highway bus runs from Busta Shinjuku to Hakuba Goryu, Hakuba-cho, Snow Peak Land Station and Happo Bus Terminal in 5 hours 13 minutes, up to six times a day in winter (5 December 2026 – 31 March 2027). Winter fares are ¥6,400 Monday–Thursday, ¥6,800 Fridays, ¥7,200 at weekends and ¥7,800 on peak days, plus ¥2,000 on the 23:05 night bus, which does not take skis or snowboards. It is reservation-only and opens one month ahead.",
  },
  {
    q: "Can I use the JR Pass to get to Hakuba?",
    a: "Partly. The JAPAN RAIL PASS and the JR EAST PASS (¥35,000 for 5 days) cover the Hokuriku Shinkansen to Nagano and the Azusa and JR Oito Line all the way to Hakuba Station, but not the Alpico bus from Nagano (¥3,500) or the Shinjuku highway bus. A Tokyo–Nagano return is ¥16,500 on eTickets, so a pass only pays if the same days include other long JR trips.",
  },
  {
    q: "How do I get from Narita or Haneda to Hakuba?",
    a: "Either through Tokyo Station — Narita Express about 1 hour from Narita, or the monorail and JR from Haneda in about 20 minutes, then the shinkansen to Nagano and the Alpico bus — or on a booked airport coach from Narita or Haneda straight to the Hakuba resorts, with ski equipment and one bag per person included. On a landing day the coach saves two changes with a ski bag.",
  },
];

// 55 characters; the brand does not fit inside 60.
const TITLE = "Tokyo to Hakuba 2026-27: Shinkansen, Bus or Azusa Train";
const DESCRIPTION =
  "Tokyo to Hakuba: shinkansen to Nagano (about 80 min, ¥8,250) plus the 70-min ¥3,500 Alpico bus, or the 5h13m direct bus from Shinjuku, and ski rules.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/attractions/where-to-stay-in-hakuba", title: "Where to Stay in Hakuba 2026-27: Happo, Echoland or Goryu" },
  { href: "/guides/attractions/hakuba-ski-tours", title: "Hakuba Ski Tours (2026-27): Tokyo Access, Lifts & Resorts" },
  { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "Hakuba Happo-One Lift Pass Price 2026-27 (+ Early Bird)" },
  { href: "/guides/attractions/hakuba-goryu-47-lift-ticket", title: "Hakuba47 & Goryu Lift Ticket Prices" },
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
            Tokyo to Hakuba 2026-27: <br />Shinkansen, Direct Bus or Azusa Train
          </h1>
          <p className={styles.heroSubtitle}>
            Every way from Tokyo to the Hakuba valley in winter, with the operators&apos; own times and fares, and what
            each one does with a ski bag.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Fares from JR East & Alpico", "Ski bag rules"].map((t) => (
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
                <p className={styles.verdictStatValue}>Shinkansen + bus, from 2 h 50 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>One way, adult</p>
                <p className={styles.verdictStatValue}>{TOTAL}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Cheapest</p>
                <p className={styles.verdictStatValue}>Shinjuku bus, from ¥6,400</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              <strong>Tokyo to Hakuba</strong> is fastest by the <strong>Hokuriku Shinkansen to Nagano</strong> (about 80
              minutes on the Kagayaki, {SHINKANSEN_FARE} reserved) plus the <strong>Alpico express bus</strong> to Hakuba
              (70 minutes direct, {BUS_FARE}, reservation required in winter): {TOTAL} and as little as 2 hours 50
              minutes in all. The <strong>direct bus from Busta Shinjuku</strong> takes 5 hours 13 minutes for ¥6,400–¥7,800
              in winter, and the <strong>limited express Azusa</strong> from Shinjuku as little as 3 hours 40 minutes,
              with the Azusa 83 running through to Hakuba on 70 days from 19 December. Operators&apos; figures, checked{" "}
              {CHECKED}.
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
          <h2 className={styles.sectionTitle}>How Do I Get from Tokyo to Hakuba?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Shinkansen to Nagano, then the Alpico bus — unless the budget or a JR pass decides.</strong> The
            first row is the answer; the direct bus is ¥3,950–¥5,350 cheaper and about 2 hours 20 minutes slower, and
            the Azusa is the all-JR route.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Way", "Time", "Fare (adult, one way)", "Book on", "Skis & big bags"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={{ fontSize: "0.86rem" }}><strong>Fastest → shinkansen + bus</strong></td>
                    <td style={{ fontSize: "0.86rem" }}>Cheapest → Shinjuku day bus</td>
                    <td style={{ fontSize: "0.86rem" }}>JR Pass → Azusa</td>
                    <td style={{ fontSize: "0.86rem" }}>Landing day → airport coach</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.how}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.how}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{r.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.book}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.skis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30. Sources: {ext(EKI_PRICE_URL, "JR East, Shinkansen eTicket prices (Hokuriku)")}{" "}
            (Tokyo–Nagano ¥8,250 reserved, regular season, purchases from 14 March 2026);{" "}
            {ext(JRE_TIME_URL, "JR East, Tokyo to Nagano")} (Kagayaki about 80 min, Hakutaka about 90, Asama about 105);{" "}
            {ext(ALPICO_NAGANO_URL, "Alpico, Nagano–Hakuba")} (winter 12 Dec 2026 – 26 Mar 2027, reservation; 8:15 →
            Happo 9:25); {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba")} (winter 5 Dec 2026 – 31 Mar 2027);{" "}
            {ext(JRE_AZUSA_URL, "JR East, winter extra trains")} (Azusa 83 &ldquo;Hakuba Express&rdquo;);{" "}
            {ext(HV_ACCESS_URL, "Hakuba Valley, access")} (2 h 50 min and 3 h 40 min);{" "}
            {ext(JRE_LUGGAGE_URL, "JR East, oversized luggage")}; {ext(ALPICO_BAGS_URL, "Alpico, luggage and skis")}.
          </p>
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
            suggests sending them ahead. Seats open one month before, from 4:00 on the web.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(ALPICO_SHINJUKU_URL, "Alpico, Shinjuku–Hakuba highway bus")} and{" "}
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
          <h2 className={styles.sectionTitle}>Can I Use the JR Pass to Get to Hakuba?</h2>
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
            Last checked: 2026-11-30 — {ext(EKI_PRICE_URL, "JR East eTicket prices")};{" "}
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
          <h2 className={styles.sectionTitle}>How Do I Get from Narita or Haneda to Hakuba?</h2>
          <p className={styles.bodyText}>
            <strong>Through Tokyo Station, or on a booked airport coach.</strong> Happo-one&apos;s own route from Narita
            is the Narita Express to Tokyo (about 1 hour), the shinkansen to Nagano and the express bus; from Haneda it is
            the monorail to Hamamatsucho (15 minutes) and JR to Tokyo (5 minutes) first. That is two changes with a ski
            bag on the day you land. The alternative is a coach booked from Narita or Haneda straight to the main Hakuba
            resorts, with ski equipment and one piece of luggage per person included — or a night in Tokyo, with the
            city suitcase sent to the airport for the flight home (see{" "}
            <Link href="/guides/transport/japan-luggage-delivery">luggage delivery in Japan</Link>: hand it in two days
            before you fly).
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(HAPPO_TRAIN_URL, "Happo-one, access by train")}; coach details from the
            Klook listing.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakubaAirportShuttleBus.url} {...kBtn} className={styles.pickCta}>
              Narita / Haneda → Hakuba coach →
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
            hours 5 minutes, with no toilet on board. The fare is {BUS_FARE} to Hakuba Goryu, Hakuba Station, Happo or
            Iwatake and ¥3,800 to Tsugaike. Which stop to book depends on the bed — see{" "}
            <Link href="/guides/attractions/where-to-stay-in-hakuba">where to stay in Hakuba</Link>; lift tickets and
            packages are in <Link href="/guides/attractions/hakuba-ski-tours">Hakuba ski tours</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: 2026-11-30 — {ext(ALPICO_NAGANO_URL, "Alpico, Nagano–Hakuba")} (winter timetable and fare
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
