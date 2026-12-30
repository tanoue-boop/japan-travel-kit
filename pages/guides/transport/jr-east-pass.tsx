import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  galaNaebaSkiDayTripTokyo,
  jrEastPass,
  jrTokyoWidePass,
  karuizawaShinkansenDayTrip,
  klookEsim,
} from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";
import JrEastPassExtras from "../../../components/JrEastPassExtras";
import Stay22Map from "../../../components/Stay22Map";

/**
 * ---------------------------------------------------------------------------
 * /guides/transport/jr-east-pass — written 3 Nov 2026
 *
 * The one fact that shapes this page: JR East stopped selling the JR EAST PASS
 * (Tohoku area) and the JR EAST PASS (Nagano, Niigata area) on 13 March 2026 and
 * replaced both, from 14 March 2026, with a single JR EAST PASS for 5 or 10
 * consecutive days. Readers still search for the two area passes, so the page
 * answers that question directly rather than describing products that are gone.
 *
 * Sourcing, read on 3 November 2026. jreast.co.jp answers automated reads with
 * HTTP 403, so its pages were read through a jreast.co.jp-restricted search
 * index — the same fallback tokyo-wide-pass.tsx documents:
 *   - /en/multi/pass/eastpass.html: ¥35,000 (child ¥17,500) for 5 days and
 *     ¥50,000 (child ¥25,000) for 10 days, consecutive days from the day you
 *     choose; JR East lines including BRT, Tokyo Monorail, Aoimori Railway, IGR
 *     Iwate Galaxy Railway, Sendai Airport Transit, Sanriku Railway, Hokuetsu
 *     Express and Echigo Tokimeki Railway (Naoetsu–Arai).
 *   - /e/press/pdf/0128_pass_en.pdf (28 Jan 2026): the new pass from 14 March
 *     2026, reserved seats in ordinary cars of limited express (shinkansen
 *     included), express and local trains, non-Japanese passport holders, and the
 *     end of sales of both area passes on 13 March 2026.
 *   - JR East's own worked example on its pass page: Narita Express plus the
 *     Tohoku Shinkansen to Aomori via Sendai in reserved ordinary seats at about
 *     ¥52,000 bought separately, against the ¥35,000 5-day pass.
 * The Hokuriku Shinkansen limit at Joetsumyoko (the end of the JR East-operated
 * section) is stated by japan-guide, KKday and NAVITIME's pass guides as well
 * as JR East's 2020 pass release for the same section; the official map could
 * not be opened, so the page frames it as "the JR East section".
 *
 * Carried from our own pages with their dates: the JR TOKYO Wide Pass ¥16,000
 * and the N'EX ¥3,140 single (tokyo-wide-pass, 30 Oct 2026), the Hokuriku Arch
 * Pass ¥35,000 (tokyo-to-kanazawa, 26 Oct 2026) and the JAPAN RAIL PASS
 * ¥53,000 / ¥84,000 / ¥105,000 after 1 Oct 2026 (jr-pass-guide).
 *
 * Deliberately absent: Tokyo–Sendai, Tokyo–Nagano and Tokyo–Echigo-Yuzawa
 * single fares. JR East publishes no readable English fare table for them, so
 * the arithmetic uses JR East's own worked example instead of a guessed fare.
 * No Klook price appears; Klook's listing 1418 was confirmed through the
 * www.klook.com search index on 3 Nov 2026.
 * ---------------------------------------------------------------------------
 */

// 7 Dec 2026 (task-jtk-20261207-R05), read with node fetch / pdfjs:
//   - jreast.co.jp/e/press/pdf/0128_pass_en.pdf (now readable directly): ¥35,000 / ¥17,500 (5 days),
//     ¥50,000 / ¥25,000 (10 days), consecutive; non-Japanese passport, no "temporary visitor" check;
//     JR East (incl. BRT), Tokyo Monorail, Aoimori, IGR, Sendai Airport Transit, Sanriku, Hokuetsu
//     Express, Echigo TOKImeki (Naoetsu–Arai), JR/Tobu "Nikko", "SPACIA Nikko", "Kinugawa",
//     "SPACIA Kinugawa" and some JR bus routes; sold on JR-EAST Train Reservation, at JR EAST TRAVEL
//     SERVICE CENTERS in the area, some stations and participating overseas travel agencies; area
//     passes bought by 13 March 2026 stay valid to their expiry.
//   - web.archive.org id_ copies of the old pass pages (eastpass_t.html 2 Feb 2026, eastpass_n.html
//     5 Jan 2026): Tohoku area ¥30,000 (5 days) / ¥48,000 (10 days), Nagano-Niigata area ¥27,000
//     (5 days), both "five consecutive days from the day of your choice" — so the old passes were not
//     flexible either; the 'any 5 days in 14' line this page carried until 30 Nov was wrong.
//   - eki-net.com/top/e-ticket/pdf/pr_tohoku_hokkaido_hayabusa_normal.pdf (purchases from 14 Mar 2026,
//     regular season, reserved, fare + charge): Tokyo–Sendai ¥11,430, Sendai–Shin-Aomori ¥11,440,
//     Tokyo–Shin-Aomori ¥17,910.
// 16 Dec 2026 (task-jtk-20261216-R02), node fetch: JR East's pass page, its travel terms and its area map
// (map_available-area_en.png) now open directly. Prices unchanged; the Tobu through trains are now listed as
// Nikko, Kinugawa and SPACIA Kinugawa (SPACIA Nikko is no longer named), the Hokuriku Shinkansen ends at
// Jōetsumyōkō on the official map, highway buses are excluded from the JR buses, one pass at a time, and pass
// holders get 10% off JR Rent-A-Car. eki-net Hayabusa fares re-read (unchanged). New coverage, break-even
// and JR East-South Hokkaido tables live in components/JrEastPassExtras.tsx, shared with ko/zh-tw/zh-cn/th.
// Title unchanged: 3 past TITLE changes (cap is 2).
// 30 Dec 2026 (task-jtk-20261230-R01, for "jr east pass price / cost"): eastpass.html re-read (prices, under-6
// rule and no youth/student fare now from JR East, not Klook); eki-net tables re-read (unchanged). The price
// section moved to the top as JrEastPassExtras part="price" (per-day cost + returns that pay for the pass);
// the pass comparison gained Days and child-price columns and the JR East-South Hokkaido row, all read on
// official pages that day. Before the first H2 only the JR East Pass button remains (Tokyo Wide button
// dropped, EsimCtaTop moved below the seat-reservation section). Title, description and H1 unchanged.
const CHECKED_ISO = "2026-12-16";
const CHECKED = checkedLabel(CHECKED_ISO);
// The ¥52,000 worked example and the partner-railway list were first read on 3 Nov 2026.
const FIRST_READ = checkedLabel("2026-11-03");
const WIDE_CHECKED = checkedLabel("2026-10-30");
const ARCH_CHECKED = checkedLabel("2026-10-26");

const PASS_5 = "¥35,000";
const PASS_10 = "¥50,000";
const MODEL_ROUTE = "¥52,000";
const OLD_TOHOKU = "¥30,000";
const OLD_NAGANO = "¥27,000";
const TOKYO_SENDAI = "¥11,430";
const SENDAI_AOMORI = "¥11,440";
const AOMORI_TOKYO = "¥17,910";
const LOOP_TOTAL = "¥40,780";
const LOOP_SAVING = "¥5,780";
const NEX = "¥3,140";
const LOOP_NEX_TOTAL = "¥47,060";
const LOOP_NEX_SAVING = "¥12,060";

const PRESS_URL = "https://www.jreast.co.jp/e/press/pdf/0128_pass_en.pdf";
const PASS_URL = "https://www.jreast.co.jp/en/multi/pass/eastpass.html";
const EKI_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_tohoku_hokkaido_hayabusa_normal.pdf";

// R05 (7 Dec 2026): the 2026 change is the subject — one new pass, a new price — as japan.travel, pelago and
// jrpass.com frame it; "Area Map" answers the "jr east pass map" searches.
const TITLE = "JR East Pass 2026: New ¥35,000 Price, Area Map & Worth It?";
const DESCRIPTION =
  "JR East Pass 2026: the new pass is ¥35,000 for 5 days or ¥50,000 for 10, replacing the Tohoku and Nagano-Niigata passes. Area map, Hayabusa, worth it.";

/** The withdrawn passes against the current one — conclusion row first. */
const areaRows = [
  {
    pass: "New JR EAST PASS (from 14 March 2026)",
    price: `${PASS_5} (5 days) / ${PASS_10} (10 days)`,
    covered: "Every JR East line — both former areas in one pass — plus the partner railways, the JR/Tobu Nikko trains and some JR buses",
    status: "✓ On sale",
  },
  {
    pass: "JR EAST PASS (Tohoku area)",
    price: `${OLD_TOHOKU} (5 days) / ¥48,000 (10 days)`,
    covered: "Tohoku, Akita, Yamagata shinkansen and JR East's northern lines",
    status: "✗ Sales ended 13 March 2026",
  },
  {
    pass: "JR EAST PASS (Nagano, Niigata area)",
    price: `${OLD_NAGANO} (5 days)`,
    covered: "Joetsu Shinkansen, Hokuriku Shinkansen to Joetsumyoko, Nagano and Niigata lines",
    status: "✗ Sales ended 13 March 2026",
  },
  {
    pass: "What changed",
    price: `+¥5,000 on the old Tohoku 5-day, +¥8,000 on the old Nagano-Niigata pass`,
    covered: "One pass now does what needed two; a Tohoku + Niigata/Nagano trip in 5 days costs less than both old passes together (¥57,000)",
    status: "Both old and new run on consecutive days",
  },
];

/** Shinkansen lines on the pass, end to end — the area map in table form. */
const mapRows = [
  { line: "Tohoku Shinkansen (Hayabusa, Yamabiko, Nasuno)", ends: "Tokyo – Sendai – Morioka – Shin-Aomori", on: "✓ Whole JR East line" },
  { line: "Akita Shinkansen (Komachi)", ends: "Morioka – Kakunodate – Akita", on: "✓ Whole line" },
  { line: "Yamagata Shinkansen (Tsubasa)", ends: "Fukushima – Yamagata – Shinjo", on: "✓ Whole line" },
  { line: "Joetsu Shinkansen (Toki, Tanigawa)", ends: "Tokyo – Echigo-Yuzawa (GALA Yuzawa in season) – Niigata", on: "✓ Whole line" },
  { line: "Hokuriku Shinkansen (Kagayaki, Hakutaka, Asama)", ends: "Tokyo – Karuizawa – Nagano – Joetsumyoko", on: "✓ To Joetsumyoko only — not Toyama or Kanazawa" },
  { line: "Hokkaido Shinkansen", ends: "Shin-Aomori – Shin-Hakodate-Hokuto", on: "✗ JR Hokkaido" },
  { line: "Tokaido Shinkansen", ends: "Tokyo – Kyoto – Osaka", on: "✗ JR Central" },
];

const coverageRows = [
  {
    service: "Hayabusa and Komachi (Tohoku and Akita shinkansen)",
    allowed: "✓ Included, Tokyo – Shin-Aomori",
    note: "All-reserved trains, so take a seat ticket before boarding. Past Shin-Aomori the Hayabusa runs on JR Hokkaido track, which is not covered.",
  },
  {
    service: "Tohoku, Akita, Yamagata and Joetsu shinkansen",
    allowed: "✓ Included",
    note: "Reserved or non-reserved ordinary-car seats on JR East's shinkansen, so Sendai, Morioka, Aomori, Akita, Yamagata and Niigata are all on the pass.",
  },
  {
    service: "JR/Tobu limited expresses Nikko, Kinugawa, SPACIA Kinugawa",
    allowed: "✓ Included",
    note: "Reserved ordinary-car seats on the through trains from JR to Nikko and Kinugawa Onsen, plus Tobu local trains from Shimo-imaichi to Tōbu-nikkō and Kinugawa-onsen. Tobu-only expresses from Asakusa are not covered. JR buses in the area are covered, highway buses are not.",
  },
  {
    service: "Hokuriku Shinkansen, Tokyo – Joetsumyoko",
    allowed: "✓ JR East section only",
    note: "Karuizawa and Nagano are covered. Beyond Joetsumyoko the line is operated by JR West, so Toyama and Kanazawa are not.",
  },
  {
    service: "JR East limited express, express, rapid and local trains (including BRT)",
    allowed: "✓ Included",
    note: "Including the Narita Express from Narita Airport.",
  },
  {
    service: "Tokyo Monorail, Aoimori, IGR Iwate Galaxy, Sendai Airport Transit, Sanriku, Hokuetsu Express, Echigo Tokimeki (Naoetsu–Arai)",
    allowed: "✓ Included",
    note: "The partner railways JR East lists for this pass.",
  },
  {
    service: "Hokkaido Shinkansen (Shin-Aomori – Shin-Hakodate-Hokuto)",
    allowed: "✗ Not covered",
    note: "Operated by JR Hokkaido. The separate JR East–South Hokkaido Rail Pass (¥40,000, 6 days) covers it.",
  },
  {
    service: "Tokaido Shinkansen (Tokyo – Kyoto – Osaka)",
    allowed: "✗ Not covered",
    note: "Operated by JR Central. No JR East pass covers it.",
  },
  {
    service: "Green Car and GranClass",
    allowed: "✗ Extra charge",
    note: "The pass covers ordinary cars only; Green Car, GranClass and sleeper fees are paid on top.",
  },
  {
    service: "Tokyo Metro, Toei subway, city buses",
    allowed: "✗ Not covered",
    note: "Use an IC card for city travel.",
  },
];

/** Break-even on official single fares (reserved ordinary seat, regular season) — conclusion row first. */
const fareRows = [
  {
    journey: "Tokyo → Sendai → Shin-Aomori → Tokyo in 5 days",
    fare: LOOP_TOTAL,
    pass: PASS_5,
    note: `✓ The 5-day pass saves ${LOOP_SAVING}`,
  },
  { journey: "Tokyo → Sendai (Hayabusa)", fare: TOKYO_SENDAI, pass: "—", note: "Fare ¥6,270 + reserved express charge ¥5,160" },
  { journey: "Sendai → Shin-Aomori (Hayabusa)", fare: SENDAI_AOMORI, pass: "—", note: "Fare ¥6,600 + charge ¥4,840" },
  { journey: "Shin-Aomori → Tokyo (Hayabusa)", fare: AOMORI_TOKYO, pass: "—", note: "Fare ¥10,780 + charge ¥7,130" },
  {
    journey: "Same loop plus the Narita Express both ways",
    fare: LOOP_NEX_TOTAL,
    pass: PASS_5,
    note: `✓ Saves ${LOOP_NEX_SAVING} (N'EX ${NEX} each way, read ${WIDE_CHECKED})`,
  },
  {
    journey: "Tokyo ⇄ Sendai return only",
    fare: "¥22,860",
    pass: PASS_5,
    note: "✗ The pass loses ¥12,140 — buy single tickets",
  },
  {
    journey: "JR East's own example: N'EX + Tohoku Shinkansen to Aomori via Sendai",
    fare: `About ${MODEL_ROUTE}`,
    pass: PASS_5,
    note: `JR East's figure, read ${FIRST_READ}`,
  },
];

const worthRows = [
  {
    plan: "Tokyo → Sendai → Aomori and back over 5 days",
    verdict: "✓ Buy it",
    why: `The three Hayabusa legs cost ${LOOP_TOTAL} on single tickets against ${PASS_5}; add the N'EX both ways and it is ${LOOP_NEX_TOTAL}.`,
  },
  {
    plan: "Tokyo ⇄ Sendai only",
    verdict: "✗ Single tickets",
    why: `A return is ${TOKYO_SENDAI} × 2 = ¥22,860, well under ${PASS_5}.`,
  },
  {
    plan: "Tokyo plus a Tohoku loop and a Niigata or Nagano leg in 10 days",
    verdict: "✓ Buy the 10-day",
    why: `${PASS_10} covers both former areas; before March 2026 this needed two separate passes.`,
  },
  {
    plan: "Tokyo with day trips to Nikko, Karuizawa or GALA Yuzawa only",
    verdict: "✗ Wrong pass",
    why: "The ¥16,000 3-day JR TOKYO Wide Pass covers those day trips for less than half the price.",
  },
  {
    plan: "Tokyo to Kanazawa",
    verdict: "✗ Wrong pass",
    why: "The pass stops at Joetsumyoko. The Hokuriku Arch Pass (¥35,000) covers Tokyo–Kanazawa–Osaka.",
  },
  {
    plan: "Tokyo plus Kyoto and Osaka",
    verdict: "✗ Wrong pass",
    why: "The Tokaido Shinkansen is not on it. Price the nationwide JR Pass or buy that leg separately.",
  },
];

// R01 (30 Dec 2026): price (adult / child), days and area in separate columns, each read on the official page
// that day — JR East eastpass.html, tokyowidepass.html, easthokkaido.html, hokurikuarch.html and
// japanrailpass.net/en/purchase/price/.
const COMPARE_CHECKED_ISO = "2026-12-30";
const WIDE_URL = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";
const HOKKAIDO_URL = "https://www.jreast.co.jp/en/multi/pass/easthokkaido.html";
const ARCH_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const JRP_URL = "https://japanrailpass.net/en/purchase/price/";

const passRows = [
  {
    pass: "JR EAST PASS",
    price: `${PASS_5} / ${PASS_10} (child ¥17,500 / ¥25,000)`,
    days: "5 or 10 consecutive",
    covers: "All JR East lines incl. Tohoku, Joetsu, Akita, Yamagata shinkansen and Hokuriku to Joetsumyoko",
    pick: "Tohoku, Niigata or Nagano beyond a day trip from Tokyo",
  },
  {
    pass: "JR TOKYO Wide Pass",
    price: "¥16,000 (child ¥8,000)",
    days: "3 consecutive",
    covers: "JR East around Kanto, plus Fujikyu to Kawaguchiko, Karuizawa and GALA Yuzawa",
    pick: "A Tokyo base with two or three day trips",
  },
  {
    pass: "JR East-South Hokkaido Rail Pass",
    price: "¥40,000 (child ¥20,000)",
    days: "6 consecutive",
    covers: "JR East plus the Hokkaido Shinkansen and JR Hokkaido to Hakodate, Sapporo and Otaru",
    pick: "Tohoku and on to Hakodate or Sapporo",
  },
  {
    pass: "Hokuriku Arch Pass",
    price: "¥35,000 (child ¥17,500)",
    days: "7 consecutive",
    covers: "Tokyo–Kanazawa–Osaka via the Hokuriku Shinkansen",
    pick: "Tokyo to Kanazawa and on to Kansai",
  },
  {
    pass: "JAPAN RAIL PASS (nationwide)",
    price: "¥50,000 / ¥80,000 / ¥100,000 online (child ¥25,000 / ¥40,000 / ¥50,000)",
    days: "7, 14 or 21 consecutive",
    covers: "JR nationwide incl. Tokaido and Hokkaido shinkansen (not Nozomi/Mizuho without supplement)",
    pick: "A trip that covers both eastern and western Japan",
  },
];

const buySteps = [
  {
    title: "Buy online before you fly, or in Japan",
    desc: `JR East sells it on JR-EAST Train Reservation, at JR EAST TRAVEL SERVICE CENTERS in the pass area, at some stations and through participating overseas travel agencies (press release, read ${CHECKED}). Resellers such as Klook issue a voucher that is exchanged at a major JR East station.`,
  },
  {
    title: "Bring a non-Japanese passport — residents too",
    desc: "Any holder of a non-Japanese passport can buy it; JR East does not check for 'temporary visitor' status, unlike the Hokuriku Arch Pass. Collect it with the original passport at a Travel Service Center or a reserved-seat ticket machine with a passport reader. A photocopy is not accepted.",
  },
  {
    title: "Pick consecutive days",
    desc: "The 5 or 10 days run back to back from the start date. The old area passes ran on consecutive days too, so there is no flexible version to look for.",
  },
  {
    title: "Reserve seats before boarding",
    desc: "Reserved ordinary-car seats are included. Get the seat ticket at a machine or JR ticket office before you board, especially for all-reserved trains such as the Hayabusa.",
  },
];

const faqItems = [
  {
    q: "What does the JR East Pass cover?",
    a: "Every JR East train in ordinary cars, reserved or non-reserved: the Tohoku (to Shin-Aomori, Hayabusa included), Akita, Yamagata, Joetsu and Hokuriku (to Jōetsumyōkō) shinkansen, the Narita Express and every JR East limited express and local train, plus Tokyo Monorail, Aoimori, IGR, Sendai Airport Transit, Sanriku, Hokuetsu Express, Echigo Tokimeki (Naoetsu–Arai), the JR–Tobu Nikko / Kinugawa / SPACIA Kinugawa expresses and JR buses in the area. Not covered: the Tokaido and Hokkaido shinkansen, Izu Kyuko, Fujikyu, subways and highway buses; Green Car and GranClass cost extra. Checked 16 December 2026.",
  },
  {
    q: "How much does the JR East Pass cost in 2026?",
    a: "The JR EAST PASS costs ¥35,000 for 5 consecutive days (¥7,000 a day; child 6–11 ¥17,500) or ¥50,000 for 10 consecutive days (¥5,000 a day; child ¥25,000). Under-sixes who do not need a reserved seat need no pass, and there is no student price. One Tokyo ⇄ Shin-Aomori or Akita shinkansen return, or two to Sendai or Niigata, costs more than the 5-day pass. It replaced the Tohoku-area pass (¥30,000 for 5 days) and the Nagano-Niigata-area pass (¥27,000), whose sales ended on 13 March 2026. Checked 30 December 2026.",
  },
  {
    q: "Is the JR East Pass worth it for Tokyo to Aomori?",
    a: "Just. A Tokyo ⇄ Shin-Aomori return by Hayabusa is ¥35,820 on single tickets (¥17,910 each way), ¥820 more than the ¥35,000 5-day pass. Stop in Sendai on the way and tickets reach ¥40,780, so the pass saves ¥5,780 (¥12,060 with the Narita Express both ways). A Tokyo ⇄ Sendai (¥22,860), Niigata (¥21,560) or Nagano (¥16,500) return alone does not pay. The JR Pass only makes sense once Kyoto or Osaka is on the route.",
  },
  {
    q: "Which is better, the JR East Pass or the JR East-South Hokkaido Rail Pass?",
    a: "If the trip crosses to Hakodate or Sapporo, the JR East-South Hokkaido Rail Pass (¥40,000, 6 consecutive days): a Tokyo ⇄ Shin-Hakodate-Hokuto return alone is ¥48,000 on tickets, and the JR East Pass stops at Shin-Aomori. If the trip stays on Honshu, the JR East Pass is ¥5,000 cheaper and also covers the Sanriku Railway, Hokuetsu Express and Echigo Tokimeki.",
  },
  {
    q: "Where can I buy the JR East Pass?",
    a: "On JR East's JR-EAST Train Reservation site, at JR EAST TRAVEL SERVICE CENTERS in the pass area, at some stations, or through participating overseas travel agencies and resellers such as Klook. Any holder of a non-Japanese passport can buy it, including foreign residents; collect it with the original passport.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/transport/jr-east-pass") } });

export default function JrEastPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/transport/jr-east-pass" />
        {hreflangLinks("/guides/transport/jr-east-pass")}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/transport/jr-east-pass" />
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Transport", item: "https://www.japan-travel-kit.com/guides/transport" },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "JR East Pass",
                  item: "https://www.japan-travel-kit.com/guides/transport/jr-east-pass",
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: "/guides/transport/jr-east-pass",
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
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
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
          <span className={styles.breadCurrent}>JR East Pass</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            JR East Pass 2026: <br />New ¥35,000 Price, Area Map &amp; Worth It?
          </h1>
          <p className={styles.heroSubtitle}>
            One pass for all of eastern Japan since March 2026 — what JR East charges, where it stops, and when the
            Tokyo Wide Pass or JR Pass is the better buy.
          </p>
          <div className={styles.heroBadges}>
            {[`Prices checked ${checkedLabel(COMPARE_CHECKED_ISO)}`,"Official JR East fares", "Old vs new pass"].map((t) => (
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
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Quick Answer */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>5 days (adult)</p>
                <p className={styles.verdictStatValue}>{PASS_5}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>10 days (adult)</p>
                <p className={styles.verdictStatValue}>{PASS_10}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Days</p>
                <p className={styles.verdictStatValue}>Consecutive</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Kanazawa</p>
                <p className={styles.verdictStatValue}>Not covered</p>
              </div>
            </div>
            {/* Answer-first: this is the article's first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>JR East Pass</strong> costs <strong>{PASS_5}</strong> for 5 consecutive days (¥7,000 a
              day) or <strong>{PASS_10}</strong> for 10 (¥5,000 a day); children 6–11 pay ¥17,500 / ¥25,000 and
              under-sixes without a reserved seat ride free. One Tokyo ⇄ Shin-Aomori return (¥35,820 on tickets) or
              a Tokyo → Sendai → Shin-Aomori loop ({LOOP_TOTAL}) already costs more than the 5-day pass; a single
              Tokyo ⇄ Sendai (¥22,860) or Tokyo ⇄ Nagano (¥16,500) return does not. It covers every JR East train in
              ordinary cars, out to <strong>Shin-Aomori, Akita, Shinjō, Niigata and Jōetsumyōkō</strong> by
              shinkansen (Karuizawa and Nagano included), Nikko and Kinugawa-Onsen on the JR–Tobu expresses, and
              Matsumoto, Itō and Chōshi at the edges of the map. It does <strong>not</strong> cover the Tokaido or
              Hokkaido shinkansen, Izu Kyuko, Fujikyu, subways or highway buses, and Green Car seats cost extra.
              Checked {checkedLabel(COMPARE_CHECKED_ISO)}.
            </p>
            <p className={styles.verdictText}>
              Since 14 March 2026 it is one pass for the whole JR East area: it replaced the{" "}
              <strong>Tohoku-area pass ({OLD_TOHOKU}) and the Nagano-Niigata-area pass ({OLD_NAGANO})</strong>,
              whose sales ended on 13 March 2026. The Narita Express and Tokyo Monorail are on it (our{" "}
              <Link href="/guides/transport/tokyo-airport-transfer" style={{ color: "var(--text)", fontWeight: 600 }}>
                Tokyo airport transfer guide
              </Link>{" "}
              has the Narita to Tokyo and Haneda to Tokyo fares without a pass). This pass is the one for Tohoku and
              the long distances; for three days of Kanto day trips from Tokyo, the ¥16,000{" "}
              <Link href="/guides/transport/tokyo-wide-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
                JR Tokyo Wide Pass
              </Link>{" "}
              is cheaper; for a Japan-wide trip, the ¥53,000 7-day JR Pass.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink
                href={jrEastPass.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
                style={{ flex: "1 1 200px" }}
              >
                JR East Pass on Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Price (per day, under-6, returns that pay for it), coverage (○ / × / extra) and break-even —
            shared with the translations. R01 (30 Dec 2026): price first, for the "price" / "cost" searches. */}
        <JrEastPassExtras locale="en" part="price" />
        <JrEastPassExtras locale="en" part="cover" />
        <JrEastPassExtras locale="en" part="worth" />

        {/* Area passes */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Old vs new</span>
          <h2 className={styles.sectionTitle}>What Changed in 2026: Tohoku and Nagano-Niigata Passes vs the New Pass</h2>
          <p className={styles.bodyText}>
            The two area passes are gone. JR East ended their sales on 13 March 2026 and replaced them the next day
            with one JR EAST PASS that covers both former areas — {PASS_5} for 5 days, against {OLD_TOHOKU} and{" "}
            {OLD_NAGANO} for the old 5-day area passes. Passes bought by 13 March stay valid until they expire.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Price (adult)", "Area", "Status"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {areaRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.covered}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} — new pass and end of sales from JR East&apos;s{" "}
            <a href={PRESS_URL} target="_blank" rel="noopener noreferrer">28 January 2026 press release</a>; old
            prices from JR East&apos;s former pass pages (jreast.co.jp/en/multi/pass/eastpass_t.html and
            eastpass_n.html, archived copies of January–February 2026).
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            Which JR East Pass should I buy, Tohoku or Nagano-Niigata?
          </h3>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Neither — the real choice now is <strong>5 or 10 days</strong>. Take the 5-day pass for one region (a Tohoku loop, or
            Niigata and Nagano). Take the 10-day pass if you want both, or a slower trip — it is only ¥15,000 more.
            A short loop may not need either: the 4-day{" "}
            <Link href="/guides/attractions/tohoku-winter-itinerary">Tohoku winter itinerary</Link> (Sendai, Zao,
            Ginzan Onsen) uses ¥25,820 of JR tickets.
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Area map</span>
          <h2 className={styles.sectionTitle}>JR East Pass Area Map: Which Shinkansen Lines Are Covered?</h2>
          <p className={styles.bodyText}>
            Every JR East shinkansen line is on the pass end to end, except the Hokuriku Shinkansen, which stops at
            Joetsumyoko. Read the table as the map: the two lines that are not on it belong to other JR companies.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Shinkansen line", "Stations, end to end", "On the pass?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mapRows.map((row) => (
                    <tr key={row.line}>
                      <td className={styles.tdProvider}>{row.line}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.ends}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.on}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} — coverage as JR East lists it on{" "}
            <a href={PASS_URL} target="_blank" rel="noopener noreferrer">its JR EAST PASS page</a> (official area map
            there) and in the{" "}
            <a href={PRESS_URL} target="_blank" rel="noopener noreferrer">28 January 2026 press release</a>.
          </p>
        </section>

        {/* Hayabusa / N'EX */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Trains</span>
          <h2 className={styles.sectionTitle}>Does the JR East Pass Cover the Hayabusa and the Narita Express?</h2>
          <p className={styles.bodyText}>
            Yes to both. The Hayabusa and Komachi are covered between Tokyo and Shin-Aomori in ordinary-car reserved
            seats, and the Narita Express from Narita Airport is a JR East limited express on the pass. What is not
            covered: the Hokkaido Shinkansen past Shin-Aomori, Green Car and GranClass, and the Tokaido Shinkansen.
            The Keisei Skyliner is a private railway and is not on the pass; whether it or the N&apos;EX suits your
            hotel is set out in{" "}
            <Link href="/guides/transport/skyliner-vs-nex" style={{ color: "var(--red)", fontWeight: 600 }}>
              Skyliner or N&apos;EX: which is faster and cheaper
            </Link>
            .
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Service", "On the pass?", "What that means"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coverageRows.map((row) => (
                    <tr key={row.service}>
                      <td className={styles.tdProvider}>{row.service}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} — lines, partner railways and the Nikko trains as JR East lists them in its{" "}
            <a href={PRESS_URL} target="_blank" rel="noopener noreferrer">press release</a>. Check the boundary
            stations on JR East&apos;s official map if your trip goes near the edge.
          </p>
        </section>

        {/* Hokuriku */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Kanazawa</span>
          <h2 className={styles.sectionTitle}>Does the JR East Pass Cover the Hokuriku Shinkansen to Kanazawa?</h2>
          <p className={styles.bodyText}>
            Only part of the way. JR East operates the Hokuriku Shinkansen from Tokyo to <strong>Joetsumyoko</strong>,
            and that is the section on the pass — enough for <strong>Karuizawa</strong> and <strong>Nagano</strong>.
            From Joetsumyoko on to Toyama and <strong>Kanazawa</strong> the line belongs to JR West and is not covered.
            For the ski valley beyond Nagano, <Link href="/guides/transport/tokyo-to-hakuba">Tokyo to Hakuba</Link>{" "}
            shows what the pass covers (the shinkansen to Nagano, or the Azusa to Hakuba Station) and what it does not
            (the Alpico bus).
          </p>
          <p className={styles.bodyText}>
            For Kanazawa, the{" "}
            <Link href="/guides/transport/hokuriku-arch-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Hokuriku Arch Pass
            </Link>{" "}
            (¥35,000, read {ARCH_CHECKED}) covers Tokyo–Kanazawa–Osaka. Our{" "}
            <Link href="/guides/transport/tokyo-to-kanazawa" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo to Kanazawa shinkansen guide
            </Link>{" "}
            compares it with single tickets and the JR Pass. A{" "}
            <Link href="/guides/transport/hokuriku-arch-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR Hokuriku Arch Pass
            </Link>{" "}
            is collected the same way, with the original passport, at Narita, Haneda Terminal 3 or Tokyo Station
            (JR West&apos;s pick-up list, read 14 Dec 2026).
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Break-even</span>
          <h2 className={styles.sectionTitle}>Is the JR East Pass Worth It vs the JR Pass?</h2>
          <p className={styles.bodyText}>
            On a trip as far as Aomori, yes: Tokyo → Sendai → Shin-Aomori and back costs {LOOP_TOTAL} on single
            tickets against {PASS_5} for the 5-day pass, a saving of {LOOP_SAVING}. The 7-day JR Pass (¥50,000 online,
            ¥53,000 through an agency) only beats it once Kyoto or Osaka is on the route, because the JR East Pass does
            not cover the Tokaido Shinkansen. Every length, Green Car and child price is in our{" "}
            <Link href="/guides/transport/jr-pass-guide">JR Pass price</Link> table, old against new.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Journey", "Single tickets", "Pass", "Result"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map((row) => (
                    <tr key={row.journey}>
                      <td className={styles.tdProvider}>{row.journey}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} — one-way fare + reserved express charge, adult, regular season, from JR
            East&apos;s eki-net price table for purchases from 14 March 2026 (
            <a href={EKI_URL} target="_blank" rel="noopener noreferrer">pr_tohoku_hokkaido_hayabusa_normal.pdf</a>).
            Peak-season charges are ¥200–¥400 higher per leg, which makes the pass slightly better value.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrEastPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Book the JR East Pass on Klook →
            </KlookLink>
          </div>
          <div className={styles.tableWrap} style={{ marginTop: "1.5rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Your trip", "Verdict", "Why"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {worthRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Two things to check on the listing before you pay: the <strong>cancellation terms</strong>, and{" "}
            <strong>which station exchanges the voucher</strong>. Ski-season shinkansen and autumn-foliage weekends in
            Tohoku fill early, so reserve seats as soon as you have the pass.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrEastPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check the JR East Pass →
            </KlookLink>
            <KlookLink href={jrTokyoWidePass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Compare the Tokyo Wide Pass →
            </KlookLink>
          </div>
        </section>

        {/* Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>JR East Pass vs Tokyo Wide Pass vs the JR Pass</h2>
          <p className={styles.bodyText}>
            On price, days and area: the JR East Pass ({PASS_5}, 5 days) costs more than twice the ¥16,000 3-day Tokyo
            Wide Pass and ¥15,000 less than the ¥50,000 7-day JR Pass bought online. The split is the map. The{" "}
            <Link href="/guides/transport/tokyo-wide-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              Tokyo Wide Pass map
            </Link>{" "}
            stops at GALA Yuzawa, Sakudaira and Nasushiobara on the shinkansen (JR East area map, checked
            2026-12-15); anything further north or west — Sendai, Niigata, Nagano — needs the JR EAST PASS.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Price (adult / child)", "Days", "What it covers", "When to pick it"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.days}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {COMPARE_CHECKED_ISO} — official pages for the{" "}
            <a href={PASS_URL} target="_blank" rel="noopener noreferrer">JR EAST PASS</a>,{" "}
            <a href={WIDE_URL} target="_blank" rel="noopener noreferrer">JR TOKYO Wide Pass</a>,{" "}
            <a href={HOKKAIDO_URL} target="_blank" rel="noopener noreferrer">JR East-South Hokkaido Rail Pass</a>,{" "}
            <a href={ARCH_URL} target="_blank" rel="noopener noreferrer">Hokuriku Arch Pass</a> and{" "}
            <a href={JRP_URL} target="_blank" rel="noopener noreferrer">JAPAN RAIL PASS</a> (¥53,000 / ¥84,000 /
            ¥105,000 through overseas agencies). Maps and day trips in our{" "}
            <Link href="/guides/transport/tokyo-wide-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              JR Tokyo Wide Pass price and coverage map
            </Link>{" "}
            and{" "}
            <Link href="/guides/transport/jr-pass-guide" style={{ color: "var(--text)", fontWeight: 600 }}>
              JR Pass price 2026
            </Link>{" "}
            guides.
          </p>
        </section>

        <JrEastPassExtras locale="en" part="hokkaido" />

        {/* Buying */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Buying it</span>
          <h2 className={styles.sectionTitle}>Where Can I Buy the JR East Pass?</h2>
          <p className={styles.bodyText}>
            Online on JR-EAST Train Reservation or a reseller before you fly, or in Japan at a JR EAST TRAVEL SERVICE
            CENTER in the pass area and some stations. You need a non-Japanese passport — foreign residents qualify —
            and the original passport to collect it.
          </p>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrEastPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              View the JR East Pass →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              {klookEsim.ctaLabel}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Seat reservations and the voucher are on your phone, so working data from landing matters. See our{" "}
            <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--text)", fontWeight: 600 }}>
              best eSIM for Japan
            </Link>{" "}
            comparison.
          </p>
        </section>

        {/* Seats */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Reservations</span>
          <h2 className={styles.sectionTitle}>Can I Reserve Seats With the JR East Pass?</h2>
          <p className={styles.bodyText}>
            Yes. Reserved seats in ordinary cars are part of the pass at no extra charge. Get the seat ticket at a
            reserved-seat ticket machine or a JR ticket office before boarding. Green Car and GranClass need a
            separate fee.
          </p>
        </section>

        {/* R01 (30 Dec 2026): moved here from above the first H2 (one affiliate element before the first H2). */}
        <EsimCtaTop />

        {/* Day trips */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Day trips</span>
          <h2 className={styles.sectionTitle}>Pass or Tour for GALA Yuzawa and Karuizawa?</h2>
          <p className={styles.bodyText}>
            Both are on the JR East Pass, but if they are your only trips out of Tokyo, the ¥16,000{" "}
            <Link href="/guides/transport/tokyo-wide-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR Tokyo Wide Pass
            </Link>{" "}
            (3 days; Karuizawa ¥11,860 and GALA Yuzawa ¥14,260 return without it) or a booked day tour costs less. Our{" "}
            <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
              GALA Yuzawa from Tokyo
            </Link>
            ,{" "}
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
              Karuizawa day trip
            </Link>{" "}
            and{" "}
            <Link href="/guides/attractions/nikko-day-trip" style={{ color: "var(--red)", fontWeight: 600 }}>
              Nikko day trip from Tokyo
            </Link>{" "}
            guides compare the options.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={galaNaebaSkiDayTripTokyo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              GALA Yuzawa Ski Day Trip →
            </KlookLink>
            <KlookLink href={karuizawaShinkansenDayTrip.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Karuizawa Shinkansen Day Trip →
            </KlookLink>
          </div>
          <Stay22Map place="yuzawa" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            On the Tohoku side, <Link href="/guides/attractions/nasu-safari-park-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Nasu Safari Park</Link> is a bus ride from Nasushiobara or Kuroiso Station (¥3,200 for adults, safari bus extra).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            In Iwate, a day of skiing at <Link href="/guides/attractions/appi-kogen-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>APPI Kogen</Link> is ¥9,500 for adults from 19 December, and at <Link href="/guides/attractions/shizukuishi-lift-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>Shizukuishi</Link> ¥6,800.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            In Sendai, the <Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Sendai Umino-Mori Aquarium</Link> is ¥2,400 for adults, open 10:00–17:00 until 19 March.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            In Omiya, the <Link href="/guides/attractions/railway-museum-saitama-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Railway Museum in Saitama</Link> is ¥1,500 for adults if bought by the day before, ¥1,600 on the day.
          </p>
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

        <KlookTourPicks
          heading="What a JR East Trip Books Next"
          intro="The pass covers the trains; these listings cover the days at the other end. Open a listing for the current price on your dates."
          tours={[jrEastPass, galaNaebaSkiDayTripTokyo, karuizawaShinkansenDayTrip]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 10 Nov 2026: Ginzan Onsen's snow and gas lamps, on the Yamagata Shinkansen. */}
            <Link href="/guides/attractions/ginzan-onsen-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Ginzan Onsen Tour (2026–27): Day Trip, Winter and Gas Lamps</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 9 Nov 2026: the snow monsters at Zao, on the Yamagata Shinkansen. */}
            <Link href="/guides/attractions/zao-snow-monsters-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Zao Snow Monsters Tour (2026–27): Season, Ropeway and Tours</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 4 Nov 2026: the rail pass guide for this route. */}
            <Link href="/guides/transport/hokuriku-arch-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Hokuriku Arch Pass 2026: Price, Coverage, Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {[
              { href: "/guides/transport/tokyo-wide-pass", title: "JR Tokyo Wide Pass 2026: ¥16,000 Price, Map & Worth It?" },
              { href: "/guides/transport/jr-pass-guide", title: "JR Pass Price 2026: New Prices from Oct 1 (¥53,000 7-Day)" },
              { href: "/guides/transport/tokyo-to-kanazawa", title: "Tokyo to Kanazawa Shinkansen (2026): Time, Price, Passes" },
              { href: "/guides/transport/hokkaido-rail-pass", title: "JR Hokkaido Rail Pass 2026: ¥22,000 Price & Worth It?" },
              { href: "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "Tokyo to GALA Yuzawa 2026-27: Direct Shinkansen, Time & Fare" },
              { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "Karuizawa Day Trip From Tokyo" },
              { href: "/guides/attractions/jigokudani-snow-monkey-tour", title: "Snow Monkey Tour from Tokyo: Jigokudani Guide" },
              { href: "/guides/attractions/nikko-day-trip", title: "Nikko Day Trip From Tokyo" },
              { href: "/guides/transport", title: "More Transport Guides →" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                    <path d="M12 7v10" />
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
            <h2 className={styles.ctaBannerTitle}>One pass for Tohoku, Niigata and Nagano</h2>
            <p className={styles.ctaBannerDesc}>
              {PASS_5} for 5 days or {PASS_10} for 10, shinkansen seats included. Only doing day trips from Tokyo? The{" "}
              <Link href="/guides/transport/tokyo-wide-pass" style={{ color: "inherit", fontWeight: 700 }}>
                JR Tokyo Wide Pass
              </Link>{" "}
              is less than half the price.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={jrEastPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the JR East Pass →
              </KlookLink>
              <KlookLink href={jrTokyoWidePass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Tokyo Wide Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
