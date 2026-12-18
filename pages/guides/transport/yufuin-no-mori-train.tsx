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
  jrKyushuRailPass,
  yufuinBeppuNoMoriTour,
  yufuinHotelsUrl,
  yufuinNoMoriSameDayPrep,
  yufuinNoMoriSeatUrl,
} from "../../../lib/klook-links";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../lib/agoda-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Yufuin no Mori train, added 1 Dec 2026 (task-jtk-20261201-02); reworked 18 Dec 2026
 * (task-jtk-20261218-R01) around "yufuin no mori jr pass", "how to book yufuin no mori with
 * jr pass", "yufuin no mori train price" and "yufuin no mori timetable 2026": a per-train
 * timetable, a step table for booking with a pass and a fare table.
 *
 * The page for the train itself. jr-kyushu-rail-pass keeps the pass choice and the free
 * reservation counts (its seat section now points here for the train); yufuin-beppu-tour-from-
 * fukuoka keeps the coach day against the train.
 *
 * Re-read on 18 Dec 2026 (node fetch):
 *   jrkyushu.co.jp/trains/yufuinnomori/ — timetable of 14 Mar 2026 (unchanged since 1 Dec):
 *     down No. 1 Hakata 9:17 → Hita 10:37 → Yufuin arr 11:31; No. 3 10:11 → Hita 11:33 →
 *     Yufuin dep 12:32 → Oita 13:20 → Beppu arr 13:31; No. 5 14:38 → Hita 15:56 → Yufuin
 *     arr 16:50. Up No. 2 Yufuin 12:01 → Hita 13:01 → Hakata 14:19; No. 4 Beppu 14:36 →
 *     Oita 14:58 → Yufuin 15:56 → Hita 16:53 → Hakata 18:10; No. 6 Yufuin 17:17 → Hita
 *     18:12 → Hakata 19:27. 通常のきっぷ 博多〜由布院 6,130円 / 博多〜日田 4,160円 (adult one way,
 *     普通運賃＋指定席特急料金の合計; 指定席特急料金は乗車日により異なる). 九州ネットきっぷ
 *     5,600円 / 3,030円. 全車指定席; 列車内では座席の指定はできない (reserve at a station
 *     ticket office etc. before boarding). Calendar images cal_202612/202701/202702 (as of
 *     22 Oct 2026), read as images: all trains every day 5 Dec 2026 – 28 Feb 2027 except
 *     1–4 Dec (Nos. 1, 2, 5, 6 only; Nos. 3 and 4 run as the limited express Yufu at the same
 *     times) and 13–15, 18–21 Jan (the same, with Nos. 1, 2, 5, 6 on the first-generation
 *     train). Dates from March 2027 announced around mid-January 2027.
 *     The English page (english/train/yufuin_no_mori.html) still shows the timetable "until
 *     March 13, 2026" (e.g. No. 4 from Beppu 14:43), so the Japanese page is used.
 *   jrkyushu.co.jp/english/railpass/railpass.html — All Kyushu 3/5/7 days ¥22,000/24,000/
 *     26,000; Northern 3/5 days ¥15,000/17,000; YUFUIN NO MORI ✓ All, ✓ Northern, ✕ Southern.
 *     Free reservations in Kyushu at a Midori no Madoguchi or reserved-seat machine:
 *     All unlimited, Northern and Southern up to 6. Pre-booking on JR KYUSHU RAIL PASS Online
 *     Booking (KRP Option Ticket) is charged: ¥1,500 per section on Design & Story trains
 *     (half for children), not counted in the limit.
 *   jrkyushu.co.jp/english/faq/tr.html — JR-KYUSHU Train Reservation: from 10:00 one month
 *     before boarding until 6 min before departure, 5:30–23:30 JST; pick up also at JR West;
 *     cannot be combined with the JR Kyushu Rail Pass.
 *   jrkyushu.co.jp/english/train/yufuin_no_mori.html — seats "consistently fully booked day
 *     after day"; JR Kyushu suggests the route via Kokura and Oita.
 *   japanrailpass.net/en/about_jrp/route/ — all JR limited express trains (Nozomi and Mizuho
 *     excepted).
 *   nishitetsu.jp/bus/highwaybus/rosen/yufuin.html — about 2 h 25 min, ¥3,250, WEB ¥2,880.
 * Not printed by JR Kyushu: the fare and the reserved-seat charge separately, the per-date
 * busy-season amount for this train, a Hakata–Beppu fare via Yufuin, any Klook price.
 */

const CHECKED_ISO = "2026-12-18";
const CHECKED = checkedLabel(CHECKED_ISO);

const ROUTE = "/guides/transport/yufuin-no-mori-train";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;
const SLUG = "yufuin-no-mori-train";

const JRK_TRAIN_URL = "https://www.jrkyushu.co.jp/trains/yufuinnomori/";
const JRK_EN_URL = "https://www.jrkyushu.co.jp/english/train/yufuin_no_mori.html";
const JRK_BOOK_URL = "https://train.yoyaku.jrkyushu.co.jp/inbound/";
const JRK_BOOK_FAQ = "https://www.jrkyushu.co.jp/english/faq/tr.html";
const JRK_PASS_URL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const JRP_ROUTE_URL = "https://japanrailpass.net/en/about_jrp/route/";
const BUS_URL = "https://www.nishitetsu.jp/bus/highwaybus/rosen/yufuin.html";

const TRIPCOM_YUFUIN = tripcomHotelListUrl("yufu", SLUG);
const TRIPCOM_BEPPU = tripcomHotelListUrl("beppu", SLUG);
const AGODA_YUFUIN = agodaCityUrl("yufu", "en", SLUG);

const FARE = "¥6,130";
const NET_FARE = "¥5,600";
const RETURN = "¥12,260";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;
const pBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

type Train = { no: string; from: string; dep: string; hita: string; yufuin: string; end: string };

/** JR Kyushu timetable of 14 March 2026, read on the Japanese train page on 18 Dec 2026. */
const down: Train[] = [
  { no: "Yufuin no Mori 1", from: "Hakata", dep: "9:17", hita: "10:37", yufuin: "11:31 arr", end: "Ends at Yufuin" },
  { no: "Yufuin no Mori 3", from: "Hakata", dep: "10:11", hita: "11:33", yufuin: "12:32 dep", end: "On to Oita 13:20, Beppu 13:31 arr" },
  { no: "Yufuin no Mori 5", from: "Hakata", dep: "14:38", hita: "15:56", yufuin: "16:50 arr", end: "Ends at Yufuin" },
];
const up: Train[] = [
  { no: "Yufuin no Mori 2", from: "Yufuin", dep: "12:01", hita: "13:01", yufuin: "Hakata 14:19 arr", end: "Starts at Yufuin" },
  { no: "Yufuin no Mori 4", from: "Beppu", dep: "14:36", hita: "16:53", yufuin: "Hakata 18:10 arr", end: "Oita 14:58, Yufuin 15:56 dep" },
  { no: "Yufuin no Mori 6", from: "Yufuin", dep: "17:17", hita: "18:12", yufuin: "Hakata 19:27 arr", end: "Starts at Yufuin" },
];

type Step = { step: string; what: string; where: string };

/** Booking with a pass, from JR Kyushu's rail pass page and the train page (18 Dec 2026). */
const steps: Step[] = [
  {
    step: "1. Check the pass covers it",
    what: "JAPAN RAIL PASS: yes (all JR limited expresses). JR Kyushu Rail Pass: All Kyushu and Northern Kyushu yes, Southern Kyushu no.",
    where: "japanrailpass.net; JR Kyushu rail pass page",
  },
  {
    step: "2. Count your free reservations",
    what: "All Kyushu: unlimited. Northern Kyushu: up to 6 in total, and each Yufuin no Mori seat uses one (a return uses two).",
    where: "JR Kyushu rail pass page",
  },
  {
    step: "3. Pick the train",
    what: "Nos. 1, 3, 5 from Hakata (9:17, 10:11, 14:38); Nos. 2, 4, 6 back (Yufuin 12:01, 15:56, 17:17). Every car is reserved.",
    where: "Timetable above",
  },
  {
    step: "4. Reserve the seat before boarding",
    what: "Free at a JR Kyushu ticket office (Midori no Madoguchi) or reserved-seat ticket machine in Kyushu. Seats cannot be reserved on board.",
    where: "Hakata Station or any JR Kyushu station",
  },
  {
    step: "Or: pre-book before you arrive",
    what: "JR KYUSHU RAIL PASS Online Booking sells the seat for ¥1,500 per section on Design & Story trains like this one (half for children); it does not count toward the 6.",
    where: "JR KYUSHU RAIL PASS Online Booking",
  },
  {
    step: "5. Board",
    what: "Go through the gate on the pass and keep the seat ticket with it; JR Kyushu notes the seat ticket alone cannot pass the automatic gates.",
    where: "Hakata, Yufuin or Beppu",
  },
];

type Fare = { item: string; price: string; note: string };

const fares: Fare[] = [
  { item: "Hakata → Yufuin, regular ticket", price: FARE, note: `Fare + reserved-seat limited express charge, adult one way; ${RETURN} return` },
  { item: "Hakata → Yufuin, Kyushu Net Kippu (online only)", price: NET_FARE, note: "JR Kyushu's web-only discount ticket, reserved seat" },
  { item: "Hakata → Hita, regular ticket", price: "¥4,160", note: "¥3,030 as a Kyushu Net Kippu" },
  { item: "Busy and quiet days", price: "Varies", note: "JR Kyushu: the reserved-seat charge differs by travel date; the ¥6,130 above is its printed total" },
  { item: "Pass holder pre-booking a seat online", price: "¥1,500", note: "Per section on JR KYUSHU RAIL PASS Online Booking; free at a station in Kyushu" },
  { item: "For comparison: highway bus Fukuoka (Tenjin) → Yufuin", price: "¥3,250", note: "About 2 h 25 min; ¥2,880 web early fare" },
];

const faqItems = [
  {
    q: "Can you use the JR Pass on the Yufuin no Mori?",
    a: "Yes. The JAPAN RAIL PASS covers all JR limited express trains with a reserved seat, and the JR Kyushu Rail Pass covers it on the All Kyushu (unlimited free reservations) and Northern Kyushu (up to 6) passes. The Southern Kyushu pass does not. Every seat is reserved, so book one before boarding.",
  },
  {
    q: "How do you book the Yufuin no Mori with a JR Pass?",
    a: "Reserve the seat free at a JR Kyushu ticket office (Midori no Madoguchi) or reserved-seat ticket machine in Kyushu before boarding. Holders of a JR Kyushu Rail Pass can also pre-book on JR KYUSHU RAIL PASS Online Booking for ¥1,500 per section. Seats cannot be reserved on the train.",
  },
  {
    q: "How much is the Yufuin no Mori train without a pass?",
    a: `${FARE} one way for an adult from Hakata to Yufuin (fare plus the reserved-seat limited express charge, which varies by travel date), ${RETURN} return, or ${NET_FARE} as JR Kyushu's online Kyushu Net Kippu. Hakata to Hita is ¥4,160. Checked on JR Kyushu's train page on ${CHECKED}.`,
  },
  {
    q: "What time does the Yufuin no Mori leave Hakata?",
    a: "At 9:17 (No. 1), 10:11 (No. 3, which continues to Beppu at 13:31) and 14:38 (No. 5). Back from Yufuin at 12:01, 15:56 (No. 4, from Beppu 14:36) and 17:17, reaching Hakata at 14:19, 18:10 and 19:27. JR Kyushu timetable of 14 March 2026.",
  },
  {
    q: "Does the Yufuin no Mori run every day?",
    a: "All three trains each way run every day from 5 December 2026 to 28 February 2027 on JR Kyushu's calendar (as of 22 October 2026), except 13–15 and 18–21 January 2027, when Nos. 3 and 4 run as the limited express Yufu at the same times. Dates from March 2027 are due around mid-January.",
  },
];

// <title> carries the brand and fits 60 characters; H1, og:title, JSON-LD and the breadcrumb use HEAD.
const HEAD = "Yufuin no Mori JR Pass, Timetable, Price";
const TITLE = `${HEAD} | Japan Travel Kit`;
const DESCRIPTION =
  "Yufuin no Mori JR Pass booking, 2026 timetable and train price: Hakata to Yufuin in about 2h10–2h20, ¥6,130 one way, all seats reserved, free with a pass.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const crumbSep = (
  <><svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg><span className="sr-only"> / </span></>
);

const related = [
  { href: "/guides/transport/jr-kyushu-rail-pass", title: "JR Kyushu Rail Pass 2026: All, Northern & Southern Prices" },
  { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "Yufuin and Beppu Tour from Fukuoka (2026): Tours, Trains and Onsen Time" },
  { href: "/guides/attractions/beppu-hells-tickets", title: "Hells of Beppu Tickets 2026: Price, Hours & 7 Hells Pass" },
  { href: "/guides/attractions/kyushu-5-day-itinerary", title: "Kyushu 5 Day Itinerary (2026): Fukuoka, Beppu, Kumamoto and Takachiho" },
  { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "Fukuoka 2 Day Itinerary (2026): Dazaifu, Yanagawa or Yufuin" },
  { href: "/guides/transport/sunq-pass", title: "SUNQ Pass 2026: Kyushu Bus Pass Price & Coverage" },
  { href: "/guides/attractions/harmonyland-tickets", title: "Harmonyland Tickets 2026: Price, Hours & Closed Days" },
];

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const cell = { fontSize: "0.86rem" } as const;

function TrainTable({ caption, trains, toLabel }: { caption: string; trains: Train[]; toLabel: string }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>{caption}</caption>
          <thead>
            <tr>
              {["Train", "Departs", "Hita", toLabel, "Route"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {trains.map((t) => (
              <tr key={t.no}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{t.no}</td>
                <td style={cell}>{t.from} {t.dep}</td>
                <td style={cell}>{t.hita}</td>
                <td className={styles.tdPrice} style={cell}>{t.yufuin}</td>
                <td style={cell}>{t.end}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function YufuinNoMoriTrainPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={HEAD} />
        <meta property="og:url" content={URL} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={HEAD} />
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
            __html: articleJsonLd({ route: ROUTE, headline: HEAD, description: DESCRIPTION, updated }),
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
                { "@type": "ListItem", position: 4, name: HEAD, item: URL },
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
          <span className={styles.breadCurrent}>{HEAD}</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{HEAD}</h1>
          <p className={styles.heroSubtitle}>
            JR Kyushu&apos;s resort express from Hakata to Yufuin in 2026: every train&apos;s times, how to get the
            reserved seat with a JR Pass or JR Kyushu Rail Pass, and the price without one.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Times and fares from JR Kyushu", "Calendar to Feb 2027"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Hakata → Yufuin</p>
                <p className={styles.verdictStatValue}>About 2 h 10 – 2 h 20 min</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>With a JR Pass or North / All Kyushu pass</p>
                <p className={styles.verdictStatValue}>Seat at no extra charge</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Without a pass, adult one way</p>
                <p className={styles.verdictStatValue}>{FARE}</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              Every seat on the <strong>Yufuin no Mori</strong> is reserved, and the train takes about 2 hours 10 to 20
              minutes from Hakata to Yufuin, three times a day each way. The <strong>JAPAN RAIL PASS</strong> and the{" "}
              <strong>All Kyushu or Northern Kyushu Rail Pass</strong> cover it, and the seat is reserved free at a JR
              Kyushu ticket office or machine before boarding (Northern Kyushu allows 6 free reservations, All Kyushu no
              limit). Without a pass it costs <strong>{FARE} one way</strong> for an adult, fare and reserved-seat
              charge together ({NET_FARE} as JR Kyushu&apos;s online Kyushu Net Kippu). JR Kyushu&apos;s figures,
              checked {CHECKED}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={jrKyushuRailPass.url} {...kBtn} className={styles.verdictBtn}>
                JR Kyushu Rail Pass →
              </KlookLink>
              <KlookLink href={yufuinHotelsUrl} {...kBtn} className={styles.verdictBtn}>
                Yufuin hotels →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="Book the same day"
          heading="What to Book the Same Day as Your Seat"
          intro="The seat itself is reserved with JR Kyushu. The pass that can include it, the night in Yufuin, a fallback if the train is full and the data to collect the ticket are the parts to settle while that tab is open."
          items={yufuinNoMoriSameDayPrep}
        />

        <section className={styles.comparisonSection} id="timetable">
          <span className={styles.sectionLabel}>Timetable</span>
          <h2 className={styles.sectionTitle}>What Is the Yufuin no Mori Timetable in 2026?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Three trains each way: Hakata 9:17, 10:11 and 14:38, and back from Yufuin 12:01, 15:56 and
            17:17.</strong> No. 3 runs on past Yufuin to Oita and Beppu (13:31), and No. 4 starts at Beppu (14:36);
            the other four run between Hakata and Yufuin only. This is JR Kyushu&apos;s timetable of 14 March 2026,
            still current on {CHECKED}.
          </p>
          <TrainTable caption="Hakata → Yufuin / Beppu" trains={down} toLabel="Yufuin" />
          <TrainTable caption="Yufuin / Beppu → Hakata" trains={up} toLabel="Arrives" />
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED_ISO}. Source: {ext(JRK_TRAIN_URL, "JR Kyushu, Yufuin no Mori timetable (Japanese)")}{" "}
            ({JRK_TRAIN_URL}). All trains also stop at Tosu, Kurume, Amagase and Bungo-Mori. For No. 3, JR Kyushu
            prints the Yufuin departure (12:32), not the arrival. JR Kyushu&apos;s English page still shows the
            timetable valid until 13 March 2026.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Operating days:</strong> on JR Kyushu&apos;s calendar (as of 22 October 2026) all six trains run
            every day from 5 December 2026 to 28 February 2027, except 13–15 and 18–21 January 2027: on those days
            Nos. 3 and 4 run as the limited express <em>Yufu</em> at the same times and stops, without cabin crew or
            on-board sales, and Nos. 1, 2, 5 and 6 run on the older first-generation train. Dates from March 2027 are
            due around mid-January 2027.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={yufuinNoMoriSeatUrl} {...kBtn} className={styles.pickCta}>
              Yufuin no Mori seats on Klook →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection} id="jr-pass">
          <span className={styles.sectionLabel}>JR Pass booking</span>
          <h2 className={styles.sectionTitle}>How Do You Book Yufuin no Mori with a JR Pass?</h2>
          <p className={styles.bodyText}>
            <strong>Reserve the seat free at a JR Kyushu ticket office or reserved-seat ticket machine before you
            board.</strong> The JAPAN RAIL PASS and the All Kyushu and Northern Kyushu Rail Passes include the
            Yufuin no Mori with its reserved seat; the Southern Kyushu pass does not cover the line.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Step", "What to do", "Where"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td style={cell}>
                      <strong>JR Pass or North / All Kyushu pass → reserve free in Kyushu; Southern pass → buy a ticket</strong>
                    </td>
                    <td style={cell}>Book on the day seats open: JR Kyushu says the train is full day after day</td>
                  </tr>
                  {steps.map((s) => (
                    <tr key={s.step}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{s.step}</td>
                      <td style={cell}>{s.what}</td>
                      <td style={cell}>{s.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED_ISO}. Sources: {ext(JRK_PASS_URL, "JR Kyushu Rail Pass")} ({JRK_PASS_URL});{" "}
            {ext(JRP_ROUTE_URL, "JAPAN RAIL PASS, scope of validity")}; {ext(JRK_TRAIN_URL, "JR Kyushu, Yufuin no Mori")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKyushuRailPass.url} {...kBtn} className={styles.verdictBtn}>
              JR Kyushu Rail Pass (Northern or All Kyushu) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Without a pass</strong>, book on JR-KYUSHU Train Reservation (English) from 10:00 JST one month
            before the travel date until 6 minutes before departure, between 5:30 and 23:30 JST, then collect the
            ticket at a JR Kyushu or JR West ticket office or reserved-seat machine. Those tickets cannot be combined
            with the JR Kyushu Rail Pass. Which pass pays for your route is worked out in the{" "}
            <Link href="/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass</Link> guide; a
            Hakata–Yufuin return alone is {RETURN} against ¥15,000 for the 3-day Northern pass.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED_ISO} — {ext(JRK_BOOK_FAQ, "JR-KYUSHU Train Reservation FAQ")};{" "}
            {ext(JRK_EN_URL, "JR Kyushu, Yufuin no Mori (English)")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={JRK_BOOK_URL} target="_blank" rel="noopener noreferrer" className={styles.pickCta}>
              JR-KYUSHU Train Reservation (official) →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection} id="price">
          <span className={styles.sectionLabel}>Price</span>
          <h2 className={styles.sectionTitle}>How Much Is the Yufuin no Mori Without a Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>{FARE} one way from Hakata to Yufuin for an adult, {RETURN} return.</strong> JR Kyushu prints the
            fare and the reserved-seat limited express charge as one total and notes the charge varies by travel
            date; the online Kyushu Net Kippu is {NET_FARE}.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Ticket", "Price (adult, one way)", "Notes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Verdict</td>
                    <td className={styles.tdPrice} style={cell}><strong>{FARE}</strong></td>
                    <td style={cell}><strong>{NET_FARE} online; no extra charge with a JR Pass or North / All Kyushu pass</strong></td>
                  </tr>
                  {fares.map((f) => (
                    <tr key={f.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{f.item}</td>
                      <td className={styles.tdPrice} style={cell}>{f.price}</td>
                      <td style={cell}>{f.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED_ISO}. Sources: {ext(JRK_TRAIN_URL, "JR Kyushu, Yufuin no Mori fares")} ({JRK_TRAIN_URL});{" "}
            {ext(JRK_PASS_URL, "JR Kyushu Rail Pass, seat reservations")}; {ext(BUS_URL, "Nishitetsu, Fukuoka–Yufuin highway bus")}.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Train or bus</span>
          <h2 className={styles.sectionTitle}>Is the Bus Cheaper Than the Yufuin no Mori from Fukuoka?</h2>
          <p className={styles.bodyText}>
            <strong>Yes: ¥3,250 against {FARE}, for 5 to 15 minutes more.</strong> The highway bus from Tenjin to
            Yufuin Station takes about 2 hours 25 minutes (¥2,880 as a web early fare) and is reserved-seat only. The
            Yufuin no Mori runs three times a day with a buffet car and large windows. With a JR or Kyushu rail pass
            the train costs nothing extra, which settles it. If you would rather see Yufuin and the Beppu hells in one
            day, a coach tour does both — compared in{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" style={linkStyle}>
              Yufuin and Beppu tours from Fukuoka
            </Link>
            , with the hells themselves in{" "}
            <Link href="/guides/attractions/beppu-hells-tickets" style={linkStyle}>Beppu hells tickets</Link>.
          </p>
          <p className={styles.bodyText} style={note}>
            Last checked: {CHECKED_ISO} — {ext(BUS_URL, "Nishitetsu, Fukuoka–Yufuin highway bus")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={yufuinBeppuNoMoriTour.url} {...kBtn} className={styles.pickCta}>
              Yufuin &amp; Beppu day tour from Fukuoka →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Where to stay:</strong> the last train back leaves Yufuin at 17:17, so a night turns the trip into
            a full day —{" "}
            <KlookLink href={yufuinHotelsUrl} {...kBtn} style={linkStyle}>Yufuin hotels on Klook</KlookLink>,{" "}
            <a href={TRIPCOM_YUFUIN} {...pBtn} data-partner="tripcom" style={linkStyle}>Yufuin on Trip.com</a>,{" "}
            <a href={AGODA_YUFUIN} {...pBtn} data-partner="agoda" style={linkStyle}>Yufuin on Agoda</a> or{" "}
            <a href={TRIPCOM_BEPPU} {...pBtn} data-partner="tripcom" style={linkStyle}>Beppu on Trip.com</a> (No. 4
            leaves Beppu at 14:36).
          </p>
        </section>

        <HotelStayBlock city="beppu-yufuin" />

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
            <h2 className={styles.ctaBannerTitle}>Book the seat the day sales open</h2>
            <p className={styles.ctaBannerDesc}>
              JR Kyushu says the Yufuin no Mori is full day after day — settle the pass and the night in Yufuin first.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={jrKyushuRailPass.url} {...kBtn} className={styles.ctaBannerBtn}>
                JR Kyushu Rail Pass →
              </KlookLink>
              <KlookLink href={yufuinHotelsUrl} {...kBtn} className={styles.ctaBannerBtn}>
                Yufuin hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
