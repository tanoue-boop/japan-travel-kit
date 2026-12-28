import Head from "next/head";
import Link from "next/link";
import EsimQuickLine from "../../../components/EsimQuickLine";
import BookingEsimCard from "../../../components/BookingEsimCard";
import KlookStayAreas from "../../../components/KlookStayAreas";
import KlookTripPrep from "../../../components/KlookTripPrep";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { jrKansaiAreaPass, kyotoStayAreas, kyotoTransportTripPrep, kyotoTransportationArrivalPrep } from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Sources for this page, read on 5 November 2026 unless a date is given. Every
 * fare and time in a table comes from one of these; nothing here is first-hand,
 * and no Klook price appears (Klook answers automated reads with HTTP 403).
 *
 *   city.kyoto.lg.jp/kotsu         page 0000204850 (fares and passes, dated 14 May
 *                                  2026), 0000324695 (how to ride, 1 Dec 2024),
 *                                  0000351261 (resident-priority fare, 3 Jun 2026),
 *                                  0000358942 (EX buses and the pass, 9 Oct 2026),
 *                                  0000359584 (autumn 2026 crowd measures),
 *                                  0000028337 (the withdrawn Bus 1-Day Pass)
 *   www2.city.kyoto.lg.jp/kotsu    webguide fare_bus (¥230 / ¥120), fare_tika
 *                                  (subway ¥220–¥360, from 1 Oct 2025),
 *                                  limited_express (EX100 / EX101 stops, times,
 *                                  front-door boarding), howtoride_bus, and the
 *                                  busdia pages for routes 100, 101 and 205
 *   keihan.co.jp                   the Gion-Shijo fare table, revised 1 Oct 2025
 *   keifuku.co.jp                  Randen ¥250 / ¥120 and IC cards. Its 3 March
 *                                  2023 notice gives the same ¥250; older pages
 *                                  on randen.keifuku.co.jp were not reachable
 *   jr-odekake.net                 Inari about 5 minutes from platforms 8–10;
 *                                  Emmachi 7–11 minutes then bus 204 or 205 for
 *                                  about 9; Tofukuji and Keihan to Kiyomizu-dera
 *   kyoto.travel                   JR to Saga-Arashiyama about 11 minutes by Rapid;
 *                                  Karasuma line to Kitaoji about 15 minutes plus
 *                                  bus about 15; commuting peaks 7:00–9:00 and
 *                                  18:00–19:00
 *   hankyu.co.jp                   timetable: Limited Express Osaka-umeda to
 *                                  Kyoto-kawaramachi about 43 minutes
 *
 * Deliberately absent: JR and Hankyu fares. Neither was readable on the operator's
 * own site and the transit-search figures are not an official source, so the
 * tables say that instead of printing them. Taxi and bicycle figures went for the
 * same reason. A claimed tourist-peak window on Higashioji-dori was also dropped:
 * the city publishes its measures, not an hour-by-hour crowd figure.
 *
 * Re-read on 21 November 2026 by node fetch (task-jtk-20261121-03), worded to match
 * kyoto-subway-bus-pass (15 Nov):
 *   city.kyoto.lg.jp/kotsu/page/0000028337  Bus 1-Day Pass: sales ended 30 Sep 2023
 *                                            (R5.9.30), use ended 31 Mar 2024 (R6.3.31)
 *   city.kyoto.lg.jp/kotsu/page/0000028378  Subway & Bus 1-Day Pass ¥1,100 / ¥550
 *   city.kyoto.lg.jp/kotsu/page/0000351261  resident-priority fare, page dated 11 Nov
 *                                            2026: flat-fare area within FY2027 (R9),
 *                                            residents ¥200, others about ¥350–¥400,
 *                                            national approval first; day pass
 *                                            "under consideration"
 *   city.kyoto.lg.jp/kotsu/page/0000324695  IC cards: touch about 1 s; ICOCA / Suica
 *                                            shortfall in cash; PiTaPa postpay only
 *   www2.city.kyoto.lg.jp/kotsu/webguide    fare_bus ¥230 / ¥120, EX ¥500 / ¥250
 *   westjr.co.jp/global/en/ticket/westqr/kansaiarea/  WEST QR Kansai Area Pass
 *                                            ¥2,700 / ¥4,700 / ¥5,500 / ¥6,700 (1–4
 *                                            days); overseas travel agencies only, not
 *                                            sold by travel agencies in Japan
 *   westjr.co.jp/global/en/ticket/westqr/haruka/      WEST QR HARUKA One-way, Kansai
 *                                            Airport–Kyoto ¥2,700 / ¥1,350; same rule
 *   westjr.co.jp/global/en/howto/icoca/     visitor ICOCA ¥2,000 incl. ¥500 deposit,
 *                                            JR ticket office at Kansai-airport Station
 * The route table (ride times and fares) keeps its 5 Nov date.
 */
const CHECKED = checkedLabel("2026-11-05");
const LAST_CHECKED = "2026-11-21";
const PASS_CHECKED = checkedLabel(LAST_CHECKED);
/**
 * Re-read on 1 December 2026 by node fetch (task jtk-20261201-I01), all unchanged:
 *   www2.city.kyoto.lg.jp/kotsu/webguide  fare_bus ¥230 / ¥120, EX ¥500 / ¥250; fare_tika
 *                                         ¥220–¥360 (3–7 km ¥260), from 1 Oct 2025;
 *                                         limited_express: Kyoto Station to Gojo-zaka 12 min,
 *                                         Gion 17 min, Ginkakuji-mae 30 min
 *   city.kyoto.lg.jp/kotsu/page/0000028378 Subway & Bus 1-Day Pass ¥1,100 / ¥550, all city
 *                                         buses incl. EX buses, both subway lines
 *   city.kyoto.lg.jp/kotsu/page/0000351261 resident-priority fare within FY2027 (R9),
 *                                         non-residents ¥350–¥400 程度, national approval first
 *   inari.jp/access                       JR Nara Line, Inari Station, 5 min from Kyoto Station
 *   kiyomizudera.or.jp/access             city bus 206 or 100 from Kyoto Station to Gojo-zaka,
 *                                         then 10 min on foot
 * JR Sagano Line / Emmachi times and the Tofukuji–Keihan route keep their 5 Nov reading.
 * Page re-cut the same day around "how to get to each sight": the pass tables now live in
 * kyoto-subway-bus-pass and the arrival routes in tokyo-to-kyoto / kansai-airport-to-kyoto.
 */
/*
 * Task jtk-20261211-C02 (11 Dec 2026, CTR: 0% at 9.8, landing on "the cost?" / "can I pay using cash?"):
 *   city.kyoto.lg.jp/kotsu/page/0000240682  bus ¥230 / ¥120 (flat-fare area)
 *   city.kyoto.lg.jp/kotsu/page/0000240757  subway ¥220–¥360 / ¥110–¥180
 *   city.kyoto.lg.jp/kotsu/page/0000028378  Subway & Bus 1-Day Pass ¥1,100 / ¥550
 *   www2.city.kyoto.lg.jp/kotsu/webguide/en/bus/howtoride_bus_1_0.html  coins or ¥1,000 note, "Change will be
 *     given"; ¥2,000 / ¥5,000 / ¥10,000 notes cannot be used
 *   city.kyoto.lg.jp/kotsu/page/0000214550  IC cards (ICOCA, Suica, PiTaPa, TOICA and the other national cards)
 *   city.kyoto.lg.jp/kotsu/page/0000351261  resident-priority fare (page of 11 Nov 2026): within FY2027, residents
 *     ¥200, others about ¥350–¥400, needs national approval and a city ordinance; cash excluded from the resident fare
 *   kotsu_plan_honpen.pdf (draft plan 2027–2036, comments to 18 Dec 2026) p26/p51: contactless credit card
 *     touch payment to be introduced by FY2027 — not available yet
 * Previous title: "Kyoto Transportation (2026): Routes to Each Sight & Fares".
 */
const RECHECKED = "2026-12-11";
const RECHECKED_LABEL = checkedLabel(RECHECKED);
const TITLE = "Kyoto Bus & Subway Fares 2026: Bus ¥230, Subway ¥220–¥360";
const H1_TEXT = TITLE;
const DESCRIPTION =
  "Kyoto bus & subway fares 2026: bus ¥230 flat, subway ¥220–¥360, day pass ¥1,100. Pay cash (change given) or ICOCA/Suica; no visitor surcharge yet.";
const KOTSU = "https://www.city.kyoto.lg.jp/kotsu/page/";
const OFFICIAL_REL = "noopener noreferrer";

const PASS_URL =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1266287&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F118071-kyoto-city-subway-and-bus-ticket%2F";

const fareRows = [
  { mode: "City Bus (flat-fare area)",            useFor: "The last stretch to a temple",               adult: "¥230",        child: "¥120",        ic: "Yes" },
  { mode: "Sightseeing Express EX100 / EX101",    useFor: "Kyoto Station to Kiyomizu-dera, Gion and Ginkaku-ji, Saturdays, Sundays and holidays", adult: "¥500", child: "¥250", ic: "Yes" },
  { mode: "Subway (Karasuma and Tozai lines)",    useFor: "Fast north–south and east–west trunk rides", adult: "¥220–¥360 by distance", child: "¥110–¥180", ic: "Yes" },
  { mode: "Keihan: Gion-Shijo to Fushimi-Inari",  useFor: "Downtown to the shrine without a bus",       adult: "¥240",        child: "Not checked", ic: "Yes" },
  { mode: "Keihan: Gion-Shijo to Kiyomizu-Gojo",  useFor: "The Kiyomizu-dera walk from the river",      adult: "¥180",        child: "Not checked", ic: "Yes" },
  { mode: "Randen (Keifuku), whole line",         useFor: "Shijo-Omiya or the Tozai Line to Arashiyama", adult: "¥250 flat",  child: "¥120",        ic: "Yes" },
  { mode: "JR local trains and Hankyu",           useFor: "Fushimi Inari, Arashiyama, Osaka",           adult: "By distance: see the operator", child: "By distance", ic: "Yes" },
];

const routeRows = [
  { to: "Kiyomizu-dera",  route: "EX100 or EX101 to Gojo-zaka, Saturdays, Sundays and holidays, then about 10 minutes on foot",     time: "About 12 min + 10 min walk",        fare: "¥500" },
  { to: "Kiyomizu-dera (city bus)", route: "City bus 206 or 100 from Kyoto Station to Gojo-zaka, then about 10 minutes on foot",   time: "Not published",                     fare: "¥230" },
  { to: "Kiyomizu-dera (any day)", route: "JR Nara Line to Tofukuji, Keihan to Kiyomizu-Gojo, then about 20 minutes on foot",     time: "About 25 min plus the transfer",    fare: "JR + Keihan fare" },
  { to: "Kinkaku-ji",     route: "Karasuma subway to Kitaoji, then bus 205 or 204 to Kinkakuji-michi",                             time: "About 15 + 15 min",                 fare: "¥260 + ¥230" },
  { to: "Kinkaku-ji (by JR)", route: "JR Sagano Line to Emmachi, then bus 204 or 205 to Kinkakuji-michi",                          time: "About 7–11 + 9 min",                fare: "JR fare + ¥230" },
  { to: "Fushimi Inari",  route: "JR Nara Line, platforms 8–10, to Inari. The shrine is in front of the exit",                     time: "About 5 min",                       fare: "JR fare" },
  { to: "Arashiyama",     route: "JR Sagano Line Rapid to Saga-Arashiyama, then about 8 minutes on foot to Togetsu-kyo",           time: "About 11 min by Rapid",             fare: "JR fare" },
  { to: "Gion",           route: "EX100 to Gion, Saturdays, Sundays and holidays",                                                 time: "About 17 min",                      fare: "¥500" },
  { to: "Ginkaku-ji",     route: "EX100 to Ginkakuji-mae, Saturdays, Sundays and holidays",                                        time: "About 30 min",                      fare: "¥500" },
  { to: "Ginkaku-ji (any day)", route: "Karasuma subway to Imadegawa, then city bus. This is the city's own advice for avoiding the direct bus", time: "Not published", fare: "Subway + ¥230" },
];

const busTips = [
  {
    title: "Most buses: board at the rear, pay at the front when you exit",
    desc: "Kyoto City Bus's own guide says to board through the rear door, press the stop button, and pay at the front as you get off. On a flat-fare bus you touch your IC card on the fare box for about a second, once, on the way out.",
  },
  {
    title: "EX100 and EX101 work the other way round",
    desc: "On the Sightseeing Express buses you board at the front, pay or show your pass there, and leave by the rear door. Do not assume every Kyoto bus works like the last one you rode.",
  },
  {
    title: "Paying cash",
    desc: "Fare boxes give change, and 500-yen coins and 1,000-yen notes can go straight in. Change 2,000-, 5,000- and 10,000-yen notes before you board. Tell the driver first if you are paying for two or more people.",
  },
  {
    title: "Routes 100, 101 and 205 are the ones to know",
    desc: "Route 100 links Kyoto Station with Gojo-zaka, Kiyomizu-michi, Gion, Okazaki and Ginkaku-ji. Route 101 runs between Kyoto Station and Gojo-zaka. Route 205 is a loop through Kyoto Station, Shijo-Kawaramachi and Kinkakuji-michi.",
  },
];

const crowdTips = [
  {
    title: "Ride the train first and the bus last",
    desc: "Kyoto City's advice for autumn 2026 is the same shape as this page: from Kyoto Station, take the subway to Kitaoji and a bus to Kinkaku-ji, the subway to Imadegawa and a bus to Ginkaku-ji, and the subway to Kujo and a bus toward Higashiyama.",
  },
  {
    title: "Use the EX bus if it is a Saturday, Sunday or holiday",
    desc: "EX100 and EX101 stop only at the main sights. Morning departures from Kyoto Station run roughly every 7 to 8 minutes, from about 9:00 to about 12:30 in the current timetable. Check the timetable for your date.",
  },
  {
    title: "In autumn, switch to the subway in the late afternoon",
    desc: "Between 31 October and 29 November 2026, on Saturdays, Sundays and holidays, the city offers a free bus-to-subway transfer at Higashiyama-Sanjo (15:45–19:20) and from Kinkakuji-michi to Kitaoji (15:00–17:30). Those windows show when it is working hardest to thin out the buses.",
  },
  {
    title: "Avoid the commuter peaks and watch the app",
    desc: "The city's tourism site names 7:00–9:00 and 18:00–19:00 as the commuting peaks, on top of cherry-blossom and autumn-leaf season. Kyoto City Bus's Pocket Loca plus+ app shows where a bus is and how full it is.",
  },
  {
    title: "Leave big suitcases out of it",
    desc: "The city asks visitors not to bring large luggage on to buses. Use same-day hotel delivery or storage at the station, or take a train or taxi for that leg.",
  },
];

const subwayLines = [
  {
    title: "Karasuma Line (north–south)",
    desc: "Runs from Kokusaikaikan in the north through Kyoto Station to Takeda in the south. Key stops: Kyoto Station, Kujo (buses toward Higashiyama), Shijo, Karasuma Oike, Imadegawa (buses to Ginkaku-ji) and Kitaoji (buses to Kinkaku-ji).",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4" /><path d="M17 21l-2-4" />
        <line x1="7" y1="21" x2="17" y2="21" />
      </svg>
    ),
  },
  {
    title: "Tozai Line (east–west)",
    desc: "Runs from Rokujizo in the southeast to Uzumasa Tenjingawa in the west. Key stops: Sanjo Keihan, Higashiyama, Nijojo-mae and Uzumasa Tenjingawa, where you change to the Randen for Arashiyama.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4" /><path d="M17 21l-2-4" />
        <line x1="7" y1="21" x2="17" y2="21" />
      </svg>
    ),
  },
  {
    title: "Transfer at Karasuma Oike",
    desc: "The two lines intersect at Karasuma Oike — Kyoto's main transfer hub. From here you can reach anywhere on the subway network, and connecting bus routes extend coverage to areas without a direct subway stop.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
];

const tips = [
  {
    title: "Sort out your IC card before you arrive",
    desc: "A card already on your phone, or one bought at the airport, means one less machine to find at Kyoto Station on the busiest day of your trip.",
  },
  {
    title: "Walk between nearby sights — Kyoto rewards it",
    desc: "The Higashiyama area stretches from Kiyomizudera to Nanzenji and is walkable end-to-end in under an hour. Side streets and quiet shrines that buses skip are the best part.",
  },
  {
    title: "Avoid taxis in narrow tourist areas",
    desc: "Central Kyoto streets are tight and traffic around Gion and Higashiyama moves slowly in season. On a short hop, walking is usually the better call.",
  },
  {
    title: "Check the live bus position before you wait",
    desc: "Kyoto City Bus's Pocket Loca plus+ app shows how close a bus is and how crowded it is, which is the fastest way to decide between waiting and walking to a station.",
  },
];

// Cut from ten questions to five on 21 Nov 2026 (rule: 3–5 in FAQPage). The dropped
// ones (EX buses, Arashiyama, Kinkaku-ji, which pass, the subway in English) are
// answered in the body sections above the FAQ.
const faqItems = [
  {
    q: "Is the bus free in Kyoto?",
    a: "No. Kyoto city buses are not free for visitors. The flat fare is ¥230 for adults and ¥120 for children, and the EX100 and EX101 Sightseeing Express buses are ¥500 and ¥250. Riders with a Subway & Bus 1-Day Pass pay nothing extra.",
  },
  {
    q: "Can I pay with cash on Kyoto buses?",
    a: "Yes. Pay as you get off with coins or a ¥1,000 note; the fare box gives change, but ¥2,000, ¥5,000 and ¥10,000 notes cannot be used, so break them before you board. ICOCA, Suica and the other transport IC cards work on buses and the subway; contactless credit cards are not accepted yet (Kyoto City plans them by March 2028).",
  },
  {
    q: "Is there a Kyoto bus day pass in 2026?",
    a: "Not a bus-only one. Kyoto City stopped selling the ¥700 Bus 1-Day Pass on 30 September 2023, and it could not be used after 31 March 2024. The day ticket that covers city buses now is the Subway & Bus 1-Day Pass at ¥1,100 (¥550 for children), which pays from the fifth ride. It does not cover JR trains or the Randen.",
  },
  {
    q: "Is ICOCA accepted on Kyoto buses?",
    a: "Yes. Kyoto City Bus accepts ICOCA, Suica and other transport IC cards: touch the fare box reader for about a second as you get off, and pay any shortfall in cash. The card does not lower the ¥230 fare and cannot hold the day pass, which is a separate ticket.",
  },
  {
    q: "Will tourists pay more for Kyoto buses?",
    a: "Possibly, but not yet. Kyoto City plans a resident-priority fare within fiscal 2027: ¥200 for residents and about ¥350–¥400 for everyone else, subject to national approval, with the day pass under consideration. As of 11 December 2026 the only fare in force is the ¥230 flat fare, for residents and visitors alike.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/transport/kyoto-transportation") } });

export default function KyotoTransportationPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/transport/kyoto-transportation" />
        {hreflangLinks("/guides/transport/kyoto-transportation")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/transport/kyoto-transportation" />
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
              route: "/guides/transport/kyoto-transportation",
              headline: H1_TEXT,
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
                { "@type": "ListItem", position: 1, name: "Home",                        item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides",                      item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Transport & Getting Around",  item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: "Kyoto Bus & Subway Fares",    item: "https://www.japan-travel-kit.com/guides/transport/kyoto-transportation" },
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
          <Link href="/guides/transport" className={styles.breadLink}>Transport</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Kyoto Bus &amp; Subway Fares</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Kyoto Bus &amp; Subway Fares 2026: <br />Bus ¥230, Subway ¥220–¥360
          </h1>
          <p className={styles.heroSubtitle}>
            Kyoto transportation in one page: what each ride costs, how to pay in cash or by IC card, and the fastest bus, subway or train from Kyoto Station to each major sight.
          </p>
          <div className={styles.heroBadges}>
            {[`Checked ${RECHECKED_LABEL}`, "Route by Sight", "Official Fares"].map((t) => (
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
            We may earn a small commission if you buy through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Answer-first opening paragraph — fares and payment first (11 Dec 2026, C02). */}
        <p className={styles.bodyText}>
          <strong>
            A Kyoto city bus ride is a flat ¥230 for adults (¥120 for children) and the subway ¥220–¥360 by distance,
            and you can pay both in cash or with an IC card such as ICOCA or Suica.
          </strong>{" "}
          On the bus you pay as you get off, with coins or a ¥1,000 note — the fare box gives change, but ¥2,000,
          ¥5,000 and ¥10,000 notes are not accepted, and contactless credit cards are not accepted yet. The planned
          dual fare (¥200 for residents, about ¥350–¥400 for visitors) is set for fiscal 2027 at the earliest and is not
          in force on {RECHECKED_LABEL}, so visitors pay ¥230 like everyone else.
        </p>
        <div className={styles.tableWrap}>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>How to pay</th>
                  <th>City bus</th>
                  <th>Subway</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={styles.tdProvider}>Answer: cash or IC card, ¥230 bus / ¥220–¥360 subway</td>
                  <td>Pay when you get off</td>
                  <td>Ticket machine or tap at the gate</td>
                </tr>
                <tr>
                  <td className={styles.tdProvider}>Cash</td>
                  <td>Coins or ¥1,000 note, change given; no ¥2,000–¥10,000 notes</td>
                  <td>Ticket machines at every station</td>
                </tr>
                <tr>
                  <td className={styles.tdProvider}>IC card (ICOCA, Suica, PASMO, PiTaPa…)</td>
                  <td>Yes — touch once on the way out</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td className={styles.tdProvider}>Contactless credit card</td>
                  <td>Not yet (planned by March 2028)</td>
                  <td>Not yet (planned by March 2028)</td>
                </tr>
                <tr>
                  <td className={styles.tdProvider}>Subway &amp; Bus 1-Day Pass</td>
                  <td>¥1,100 (child ¥550), unlimited</td>
                  <td>Included</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
          Last checked: 2026-12-11.{" "}
          <a href={`${KOTSU}0000240682.html`} target="_blank" rel={OFFICIAL_REL}>Kyoto City Bus fares</a>,{" "}
          <a href={`${KOTSU}0000240757.html`} target="_blank" rel={OFFICIAL_REL}>subway fares</a>,{" "}
          <a href="https://www2.city.kyoto.lg.jp/kotsu/webguide/en/bus/howtoride_bus_1_0.html" target="_blank" rel={OFFICIAL_REL}>how to ride the bus</a>{" "}
          and <a href={`${KOTSU}0000351261.html`} target="_blank" rel={OFFICIAL_REL}>resident-priority fare plan</a> (Kyoto City Transportation Bureau).
        </p>
        <p className={styles.bodyText}>
          <strong>
            From Kyoto Station, Fushimi Inari is 5 minutes on the JR Nara Line, Kiyomizu-dera is 12 minutes on the
            ¥500 EX100 or EX101 bus to Gojo-zaka (Saturdays, Sundays and holidays) plus a 10-minute walk, and
            Kinkaku-ji is the Karasuma subway to Kitaoji (¥260) and a ¥230 bus 205 or 204.
          </strong>{" "}
          Gion is 17 minutes and Ginkaku-ji 30 minutes on the EX100, and Arashiyama about 11 minutes by JR Rapid to
          Saga-Arashiyama. A city bus ride is a flat ¥230 and not free, the subway ¥220–¥360, and the ¥1,100 Subway
          &amp; Bus 1-Day Pass pays from the fifth ride; Kyoto City&apos;s planned non-resident bus fare of about
          ¥350–¥400 is not in force on {RECHECKED_LABEL}. Every route is in the{" "}
          <a href="#routes" style={{ color: "var(--text)", fontWeight: 600 }}>route table ↓</a>
        </p>
        <KlookTripPrep
          label="Book before you land"
          heading="What to Book Before You Land in Kyoto"
          headingLevel={3}
          intro="Buses, the subway and the day pass are all bought in Kyoto on the day. These four are not: guided tours sell by date, and JR West sells the WEST QR Kansai Area Pass and the HARUKA One-way Ticket only through overseas travel agencies, not inside Japan. Check your date, the cancellation terms on each listing, and that your phone has data before you fly."
          items={kyotoTransportationArrivalPrep}
        />
        <p className={styles.bodyText}>
          Getting to Kyoto in the first place — the shinkansen from Tokyo, the Haruka from Kansai Airport, and whether a
          JR pass pays — is priced in the{" "}
          <Link href="/guides/transport" style={{ color: "var(--text)", fontWeight: 600 }}>Japan transportation guide</Link>.
          Landing at Kansai Airport, the HARUKA, the limousine bus to Kyoto Station and the shared shuttle to your hotel are
          compared in{" "}
          <Link href="/guides/transport/kansai-airport-to-kyoto" style={{ color: "var(--text)", fontWeight: 600 }}>Kansai Airport to Kyoto</Link>.
          This page is the route to each sight once you are in the city; whether the ¥1,100 day ticket pays for your
          own day, ride by ride, is worked out in the{" "}
          <Link href="/guides/transport/kyoto-subway-bus-pass" style={{ color: "var(--text)", fontWeight: 600 }}>Kyoto subway and bus pass: is it worth it?</Link>{" "}
          guide.
        </p>

        {/* P01 (11 Dec 2026): Simbye-first eSIM line before the first heading; only a Klook eSIM card sat above it. */}
        <EsimQuickLine />

        {/* Fastest routes */}
        <section className={styles.comparisonSection} id="routes">
          <span className={styles.sectionLabel}>Routes</span>
          <h2 className={styles.sectionTitle}>How Do You Get From Kyoto Station to Each Sight?</h2>
          <p className={styles.bodyText}>
            JR for Fushimi Inari and Arashiyama, the Karasuma subway plus a bus for Kinkaku-ji, and the EX bus for
            Kiyomizu-dera, Gion and Ginkaku-ji on a Saturday, Sunday or holiday (a ¥230 city bus on other days). Ride
            times are the operators&apos; own and leave out waiting.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", padding: "0.6rem 0.75rem", fontSize: "0.82rem", textAlign: "left", color: "var(--text-muted)" }}>
                  City bus, EX bus and subway fares and times, Fushimi Inari and Kiyomizu-dera access confirmed{" "}
                  {RECHECKED_LABEL}; JR Sagano Line, Emmachi and Tofukuji routes {CHECKED} (JR West&apos;s JR Odekake,
                  kyoto.travel). The subway fare is the 3–7 km band.
                </caption>
                <thead>
                  <tr>
                    {["To", "Route", "Ride time", "Adult fare"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={{ fontWeight: 700, color: "var(--sumi)" }}>
                      Verdict: JR for Fushimi Inari (5 min) and Arashiyama (about 11 min), the subway plus a ¥230 bus
                      for Kinkaku-ji, and the ¥500 EX bus for Kiyomizu-dera, Gion and Ginkaku-ji on Saturdays, Sundays
                      and holidays.
                    </td>
                  </tr>
                  {routeRows.map((row) => (
                    <tr key={row.to}>
                      <td className={styles.tdProvider}>{row.to}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.fare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED} (city bus, EX bus, subway, Fushimi Inari and Kiyomizu-dera rows; JR Sagano Line and
            Emmachi rows 2026-11-05). Sources:{" "}
            <a href="https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/fare/fare_bus.html" target="_blank" rel={OFFICIAL_REL}>Kyoto City Bus fares</a>,{" "}
            <a href="https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/fare/fare_tika.html" target="_blank" rel={OFFICIAL_REL}>Kyoto subway fares</a>,{" "}
            <a href="https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/bus/limited_express.html" target="_blank" rel={OFFICIAL_REL}>EX100 / EX101 Sightseeing Express</a>,{" "}
            <a href="https://www.jr-odekake.net/" target="_blank" rel={OFFICIAL_REL}>JR West Odekake</a>,{" "}
            <a href="https://kyoto.travel/en/" target="_blank" rel={OFFICIAL_REL}>kyoto.travel</a>,{" "}
            <a href="https://inari.jp/en/access/" target="_blank" rel={OFFICIAL_REL}>Fushimi Inari Taisha access</a>,{" "}
            <a href="https://www.kiyomizudera.or.jp/access/" target="_blank" rel={OFFICIAL_REL}>Kiyomizu-dera access</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            For where these rides fit into a real day, see{" "}
            <Link href="/guides/attractions/things-to-do-kyoto" style={{ fontWeight: 600 }}>
              the best things to do in Kyoto
            </Link>
            , or follow them in order in the{" "}
            <Link href="/guides/attractions/kyoto-1-day-itinerary" style={{ fontWeight: 600 }}>Kyoto 1 day itinerary</Link>, the{" "}
            <Link href="/guides/attractions/kyoto-2-day-itinerary" style={{ fontWeight: 600 }}>2-day Kyoto itinerary</Link>{" "}
            and the{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" style={{ fontWeight: 600 }}>Kyoto 3-day itinerary</Link>.
            The JR ride to Inari is also where the{" "}
            <Link href="/guides/attractions/fushimi-inari-tour" style={{ fontWeight: 600 }}>Fushimi Inari tour guide</Link>{" "}
            starts its hike times. In Arashiyama, the{" "}
            <Link href="/guides/attractions/sagano-romantic-train-tickets" style={{ fontWeight: 600 }}>
              Sagano Romantic Train
            </Link>{" "}
            starts a short walk from Saga-Arashiyama Station.
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Best for most visitors</p>
                <p className={styles.verdictStatValue}>Subway + JR, bus last</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Subway &amp; Bus pass</p>
                <p className={styles.verdictStatValue}>¥1,100 (adult)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>IC card works on</p>
                <p className={styles.verdictStatValue}>Buses, subway, JR, Randen</p>
              </div>
            </div>
            <KlookLink
              href="https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F"
              className={styles.verdictBtn}
              target="_blank"
              rel="sponsored nofollow noopener"
            >
              Get Suica IC Card on Klook →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        {/* Fare table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>How Much Do Kyoto Buses, the Subway and Trains Cost?</h2>
          <p className={styles.bodyText}>
            A city bus is a flat ¥230, the EX100 and EX101 ¥500, the subway ¥220–¥360 by distance and the Randen ¥250
            flat. Ride the train or subway for the long part of each trip and the bus for the last stretch; each line
            charges its own fare.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", padding: "0.6rem 0.75rem", fontSize: "0.82rem", textAlign: "left", color: "var(--text-muted)" }}>
                  One-way fares: city bus, EX bus and subway confirmed {RECHECKED_LABEL} with Kyoto City Transportation
                  Bureau; Keihan and Keifuku Electric Railway {CHECKED}.
                </caption>
                <thead>
                  <tr>
                    {["Mode", "Use it for", "Adult", "Child", "IC card"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map((row) => (
                    <tr key={row.mode}>
                      <td className={styles.tdProvider}>{row.mode}</td>
                      <td className={styles.tdBestFor}>{row.useFor}</td>
                      <td className={styles.tdPrice}>{row.adult}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.child}</td>
                      <td style={{ fontSize: "0.85rem", color: "var(--text)" }}>{row.ic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED} (Kyoto City Transportation Bureau rows). The official sources checked do not give a JR or Hankyu fare for these trips, so none is printed. Use the operator&apos;s fare
            search before you travel. Taxis and rental bikes are left out for the same reason. The train between the
            cities — JR, Hankyu, Keihan and the shinkansen, with their fares — is in{" "}
            <Link href="/guides/transport/osaka-to-kyoto">Osaka to Kyoto</Link>.
          </p>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.75rem", marginBottom: "0.5rem" }}>
            Is Kyoto easy to get around without a car?
          </h3>
          <p className={styles.bodyText}>
            Yes. You do not need a car in Kyoto: every sight on this page has a train or bus route from Kyoto Station, and
            driving puts you in the same traffic as the buses. The harder part is getting the order right, which is why
            the route table above starts with the train. One major ticketed sight needs no transport at all: teamLab
            Biovortex Kyoto is a 7-minute walk from the Hachijo East Gate of Kyoto Station on teamLab&apos;s own figure,
            and our <Link href="/guides/attractions/teamlab-kyoto-tickets">teamLab Kyoto tickets and hours guide</Link>{" "}
            covers booking it.
          </p>
        </section>

        {/* Is the bus free */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Bus fares</span>
          <h2 className={styles.sectionTitle}>Is the Bus Free in Kyoto?</h2>
          <p className={styles.bodyText}>
            No. Kyoto city buses are not free: the flat fare is <strong>¥230 for adults and ¥120 for children</strong>,
            confirmed {RECHECKED_LABEL}. The only way to ride without paying each time is to hold the ¥1,100 Subway &amp;
            Bus 1-Day Pass.
          </p>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.75rem", marginBottom: "0.5rem" }}>
            How much is the bus in Kyoto?
          </h3>
          <p className={styles.bodyText}>
            ¥230 a ride for an adult anywhere in the flat-fare area. The EX100 and
            EX101 Sightseeing Express buses cost ¥500 (¥250 for children). Outside the flat-fare area, on numbered-ticket
            buses, the fare depends on where you board and get off, so take a ticket as you board.
          </p>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.75rem", marginBottom: "0.5rem" }}>
            Will Kyoto bus fares go up for tourists?
          </h3>
          <p className={styles.bodyText}>
            Planned, not yet decided. Kyoto City&apos;s plan, last updated on 11 November 2026, is a resident-priority fare
            in the flat-fare area within fiscal 2027 (April 2027 to March 2028): <strong>¥200 for residents</strong> and{" "}
            <strong>about ¥350–¥400 for everyone else</strong>. It still needs a city ordinance change and national
            approval, and what happens to the Subway &amp; Bus 1-Day Pass is listed as &quot;under consideration&quot;. On{" "}
            {RECHECKED_LABEL} the only fare in force is ¥230, and the pass is ¥1,100. Source:{" "}
            <a href={`${KOTSU}0000351261.html`} target="_blank" rel={OFFICIAL_REL}>Kyoto City Transportation Bureau, resident-priority fare outline</a>.
          </p>
        </section>

        {/* City Bus section */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>City bus</span>
          <h2 className={styles.sectionTitle}>How do Kyoto city buses work?</h2>
          <p className={styles.bodyText}>
            On most buses you board at the rear and pay at the front as you get off. EX100 and EX101 reverse that: you
            board at the front and pay as you get on. That difference has been in place since the EX buses began on
            1 June 2024.
          </p>
          <div className={styles.stepsList}>
            {busTips.map((tip, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{tip.title}</p>
                  <p className={styles.stepDesc}>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Crowds */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Crowds</span>
          <h2 className={styles.sectionTitle}>How do I avoid crowded buses in Kyoto?</h2>
          <p className={styles.bodyText}>
            Ride the subway or a train as far as you can, then take the bus for the last stop or two. Kyoto City&apos;s own
            crowd plan for autumn 2026 says exactly that. The Higashiyama side is where it concentrates its measures.
          </p>
          <div className={styles.stepsList}>
            {crowdTips.map((tip, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{tip.title}</p>
                  <p className={styles.stepDesc}>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Subway section */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Fast option</span>
          <h2 className={styles.sectionTitle}>How does the Kyoto subway work?</h2>
          <p className={styles.bodyText}>
            Kyoto&apos;s municipal subway has just two lines, and they cross at Karasuma Oike. Fares run from ¥220 to ¥360 by
            distance (child ¥110 to ¥180) and IC cards work on both lines. When buses are stuck in tourist traffic, the
            subway keeps moving.
          </p>
          <div className={styles.whoForGrid}>
            {subwayLines.map((line) => (
              <div key={line.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{line.icon}</div>
                <p className={styles.whoForTitle}>{line.title}</p>
                <p className={styles.whoForDesc}>{line.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* IC Card section */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Essential tool</span>
          <h2 className={styles.sectionTitle}>Is ICOCA Accepted on Kyoto Buses?</h2>
          <p className={styles.bodyText}>
            Yes. Kyoto City Bus accepts ICOCA, Suica and PASMO: on a flat-fare bus you touch the fare box reader for about
            a second as you get off, and if the balance falls short you pay the rest in cash. The same card works on both
            subway lines, JR local trains and the Randen, but it cannot hold the day pass, which is a separate ticket.
            Checked {PASS_CHECKED}:{" "}
            <a href={`${KOTSU}0000324695.html`} target="_blank" rel={OFFICIAL_REL}>Kyoto City Bus, how to ride</a>.
          </p>
          <p className={styles.bodyText}>
            For the ways to get a card, including Apple Wallet and which Android phones do and do not work, see our{" "}
            <Link href="/guides/transport/ic-cards-japan" style={{ fontWeight: 600 }}>IC card Japan guide (Suica vs PASMO vs ICOCA)</Link>. An IC card does
            not lower the fare: it saves you handling coins at every stop.
          </p>
          <KlookLink
            href="https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F"
            className={styles.pickCta}
            target="_blank"
            rel="sponsored nofollow noopener"
          >
            Get Suica IC Card on Klook →
          </KlookLink>
        </section>

        {/* Day Pass table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Day passes</span>
          <h2 className={styles.sectionTitle}>Is There a Kyoto Bus Day Pass in 2026?</h2>
          <p className={styles.bodyText}>
            Not a bus-only one: the ¥700 Bus 1-Day Pass went off sale on 30 September 2023 and could not be used after
            31 March 2024, so the day ticket for city buses is the <strong>¥1,100 Subway &amp; Bus 1-Day Pass</strong>{" "}
            (¥550 for children), which covers both subway lines and every city bus including the EX100 and EX101, but
            not JR or the Randen. Four ¥230 bus rides come to ¥920 and five to ¥1,150, so it pays from the fifth ride.
            The ride-by-ride break-even table, the ¥800 Subway 1-Day Pass and where to buy each ticket are in the{" "}
            <Link href="/guides/transport/kyoto-subway-bus-pass" style={{ fontWeight: 600 }}>Kyoto subway and bus pass</Link>{" "}
            guide.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED}. Sources:{" "}
            <a href={`${KOTSU}0000028378.html`} target="_blank" rel={OFFICIAL_REL}>Subway &amp; Bus 1-Day Pass</a>,{" "}
            <a href={`${KOTSU}0000028337.html`} target="_blank" rel={OFFICIAL_REL}>Bus 1-Day Pass (withdrawn)</a>,{" "}
            <a href="https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/fare/fare_bus.html" target="_blank" rel={OFFICIAL_REL}>city bus fares</a>{" "}
            (Kyoto City Transportation Bureau).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            You can also buy a voucher online via Klook in advance and exchange it for the pass after you arrive. If your
            trip also takes in Osaka, Nara or Kobe, compare the JR-only{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>Kansai Area Pass</Link> instead:
            it covers the JR lines to Inari and Saga-Arashiyama, which the Kyoto passes do not.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={PASS_URL} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Book Kyoto Bus &amp; Subway Day Pass on Klook →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass.url} className={styles.pickCtaInternal} target="_blank" rel="sponsored nofollow noopener">
              Check the Kansai Area Pass on Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Book with the pass"
          heading="What to Book for the Same Day"
          intro="The pass and your IC card sort out the rides inside the city. These are the bookings the rest of the trip needs: a guided day if you would rather skip the routing, a bed on a train line, the shinkansen, and data for live bus positions."
          items={kyotoTransportTripPrep}
        />

        {/* Where to stay for easy transport */}
        <KlookStayAreas
          heading="Where to Stay So Getting Around Is Easy"
          intro="Kyoto's sights are spread out and the buses that reach them crawl in peak season, so a hotel near a subway line or a bus terminus saves real time. Stay where the 100 and 101 bus routes or the two subway lines pass, and most temple days start with a short walk rather than a transfer."
          areas={kyotoStayAreas}
          mapPlace="kyotoStation"
        />

        {/* Getting to/from Kyoto */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Getting here</span>
          <h2 className={styles.sectionTitle}>How Do You Get to Kyoto From Tokyo or Kansai Airport?</h2>
          <p className={styles.bodyText}>
            By shinkansen from Tokyo, about 2 hours 15 minutes on the Nozomi, and by the JR HARUKA from Kansai Airport,
            about 75 minutes to Kyoto Station on ¥2,700 with JR West&apos;s WEST QR HARUKA One-way Ticket (checked{" "}
            {PASS_CHECKED}). Fares and timetables for each are in{" "}
            <Link href="/guides/transport/tokyo-to-kyoto" style={{ fontWeight: 600 }}>Tokyo to Kyoto</Link>, the HARUKA
            against the limousine bus and the shuttle in{" "}
            <Link href="/guides/transport/kansai-airport-to-kyoto" style={{ fontWeight: 600 }}>Kansai Airport to Kyoto</Link>,
            and Itami in the{" "}
            <Link href="/guides/transport/osaka-airport-transfer" style={{ fontWeight: 600 }}>Osaka airport transfer guide</Link>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink
              href="https://affiliate.klook.com/redirect?aid=119070&aff_adid=1265372&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F18400-jr-haruka-airport-express-train-tickets-osaka%2F"
              className={styles.pickCta}
              target="_blank"
              rel="sponsored nofollow noopener"
            >
              Book Haruka Airport Express on Klook →
            </KlookLink>
            <KlookLink
              href="https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F"
              className={styles.pickCtaInternal}
              target="_blank"
              rel="sponsored nofollow noopener"
            >
              Book JR Pass on Klook →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="Need maps and bus routes on the go?" />

        {/* Tips */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Practical tips</span>
          <h2 className={styles.sectionTitle}>What Else Makes Getting Around Kyoto Easier?</h2>
          <div className={styles.whoForGrid}>
            {tips.map((tip) => (
              <div key={tip.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <p className={styles.whoForTitle}>{tip.title}</p>
                <p className={styles.whoForDesc}>{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <EsimCtaBottom />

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
            {/* Added 6 Nov 2026: the grove, the walk and who needs a guide. */}
            <Link href="/guides/attractions/arashiyama-bamboo-forest-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Arashiyama Bamboo Forest Tour (2026): Best Time, Tours and Routes From Kyoto</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 6 Nov 2026: three nights in Kyoto, with a day trip. */}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto 3 Day Itinerary (2026): Day by Day, and What to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-6 7 6v11" />
                  <path d="M9 21v-5h6v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best Things to Do in Kyoto</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/sagano-romantic-train-tickets" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4" /><path d="M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sagano Romantic Train Tickets</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 5 Nov 2026: the shrine as a guided walk, with the hike time and trains. */}
            <Link href="/guides/attractions/fushimi-inari-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h16M6 11h12M8 7v14M16 7v14" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Fushimi Inari Tour 2026: Hike Time, Hours &amp; Best Time</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 29 Oct 2026: the two-day plan is where the bus-versus-train
                question on this page actually gets decided, route by route. */}
            <Link href="/guides/attractions/kyoto-2-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto 2-Day Itinerary (2026): Times per Stop + Where to Stay</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/where-to-stay-in-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V8l7-5 7 5v13" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Where to Stay in Kyoto (2026): Best Areas, Compared by Line and Travel Time</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kansai-area-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kansai Area Pass (2026): Prices, What It Covers &amp; Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/kyoto-subway-bus-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="13" rx="2" />
                  <path d="M3 11h18M7 17v2M17 17v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Is the Kyoto Subway &amp; Bus 1-Day Pass Worth It? (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/ic-cards-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="22" height="13" rx="2" />
                  <circle cx="12" cy="12.5" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>IC Cards in Japan 2026: Suica, Pasmo &amp; How to Use Them</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/jr-pass-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4" /><path d="M17 21l-2-4" />
                  <line x1="7" y1="21" x2="17" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Pass Guide 2026: Is It Worth It for Your Japan Trip?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/osaka-airport-transfer" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Airport Transfer 2026: KIX to Namba, Umeda &amp; Kyoto</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M3 15h18M9 3v18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>All Japan Transport Guides →</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Don&apos;t forget your eSIM</h2>
            <p className={styles.ctaBannerDesc}>
              Google Maps and real-time bus trackers need mobile data. A Japan eSIM means you&apos;re connected before you leave the airport — no SIM swap, no roaming fees.
            </p>
            <Link href="/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              Find the Best eSIM for Japan →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
