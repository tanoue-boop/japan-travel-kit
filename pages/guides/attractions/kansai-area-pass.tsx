import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import KlookTripPrep from "../../../components/KlookTripPrep";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import {
  jrHarukaUrl,
  jrKansaiAreaPass3276,
  jrKansaiMiniPass,
  kansaiAreaPassSameDayCards,
  kansaiAreaPassSameDayPrep,
} from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd, productOfferJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import EsimQuickLine from "../../../components/EsimQuickLine";
import BookingEsimCard from "../../../components/BookingEsimCard";
import { hreflangLinks } from "../../../components/Hreflang";
import HotelStayBlock from "../../../components/HotelStayBlock";

// CTA links — both in Klook's 5% passes-and-transport band. The pass listing (1107)
// is a new constant in lib/klook-links.ts, confirmed live through the www.klook.com
// search index on 25 Oct 2026; the Haruka link (18400) is the one
// /guides/transport/haruka-vs-nankai-rapit already uses, reused rather than re-minted.
// R18 (27 Nov 2026): the CTA moved from activity 1107 to 3276 — 1107 is the Hong Kong
// airport pick-up listing and showed "not currently available" in Klook's search index,
// while 3276 ("JR West Kansai Area Pass") is the listing the Kansai 5-day page already uses.
const KANSAI_PASS_URL = jrKansaiAreaPass3276.url;
const HARUKA_URL = jrHarukaUrl;
// Same-day cards sit under the main CTA; the lower block drops them so nothing repeats.
const lowerPrep = kansaiAreaPassSameDayPrep.filter((p) => !kansaiAreaPassSameDayCards.some((c) => c.url === p.url));

// Re-read on 3 November 2026 (task jtk-20261103-06):
//   - westjr.co.jp/global/en/ticket/westqr/kansaiarea/ — WEST QR prices, validity,
//     coverage, HARUKA reserved-seat rule, sales channel (overseas agencies only),
//     activation and eligibility.
//   - westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai/ —
//     the old pass: "Sales ended as of September 30, 2026" and its superseded prices.
//   - westjr.co.jp/global/en/ticket/westqr/kansaimini/ — Kansai Mini Pass.
//   - westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/ and
//     westjr.co.jp/global/en/ticket/westqr/haruka/ — HARUKA One-way Ticket fares.
//   - japanrailpass.net/en/purchase/price/ — nationwide JAPAN RAIL PASS after the
//     1 October 2026 revision.
//   - osaka-amazing-pass.com/en/ — Osaka Amazing Pass prices.
//   - the 23 Dec 2024 joint notice by JR West and nine other operators (hanshin.co.jp
//     press PDF) — KANSAI ONE PASS sales end.
// The Kansai WIDE Area Pass figure was read on 25 October 2026; JR West's page for it
// returned 404 on 3 November, so it carries its own date.
//
// Re-read on 13 November 2026 (task jtk-20261113-R04): the WEST QR Kansai Area Pass,
// old Kansai Area Pass, WEST QR HARUKA One-way Ticket and WEST QR Kansai Mini Pass
// pages on westjr.co.jp; westjr.co.jp/global/en/ticket/pass/kansai_hiroshima/
// (Kansai-Hiroshima Area Pass, 5 days ¥17,000 / ¥8,500); and
// kintetsu.co.jp/foreign/english/ticket/ (KINTETSU RAIL PASS ¥1,900 / ¥3,700 /
// ¥4,900 / ¥6,700). The nationwide JR Pass, OSAKA AMAZING PASS and KANSAI ONE PASS
// figures were not re-read and keep their 3 November date (PREV_CHECKED).
// Ordinary JR fares between Osaka and Kyoto / Nara / Himeji are deliberately not
// printed: no current official fare table for those pairs could be pinned down on
// 13 Nov, so the break-even table uses only the official HARUKA One-way fares.
//
// Re-read on 20 November 2026 (task jtk-20261120-R07), by node fetch: the WEST QR
// Kansai Area Pass page (prices, coverage, HARUKA reserved-seat rule, no shinkansen,
// overseas-agency-only sale), the WEST QR HARUKA One-way Ticket page (fares for
// tickets sold from 1 Nov 2026), the Kansai WIDE Area Pass page at
// westjr.co.jp/global/en/ticket/pass/kansai_wide/ (5 days ¥12,000 / ¥6,000; reserved
// Sanyo Shinkansen Shin-Osaka ⇔ Okayama; exchange order or JR-WEST ONLINE TRAIN
// RESERVATION) and JR West's ICOCA guide at westjr.co.jp/global/en/howto/icoca/
// (visitor-design ICOCA ¥2,000 including a ¥500 deposit, sold at the JR ticket office
// at Kansai-airport Station). Kansai Mini, Kansai-Hiroshima and Kintetsu keep their
// 13 Nov date (R04_CHECKED).
//
// Re-read on 27 November 2026 (task jtk-20261127-R18), by node fetch: the WEST QR Kansai
// Area Pass, WEST QR HARUKA One-way, Kansai WIDE Area Pass, ICOCA and WEST QR Kansai Mini
// Pass pages (all values unchanged); the 23 Dec 2024 KANSAI ONE PASS joint notice
// (hanshin.co.jp PDF) by pdfjs. Ordinary JR West fares, new this round, by pdfjs:
//   - westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf, 別紙4 (special
//     fares, in force from 1 Apr 2025): Osaka–Kyoto ¥580, Shin-Osaka–Kyoto ¥580,
//     Osaka–Sannomiya ¥420, Kyoto–Nara ¥720, Tennoji–Nara ¥510, JR Namba–Nara ¥580.
//   - westjr.co.jp/press/article/items/260225_00_press_JRWESTQR2daypass_1.pdf: "大阪～姫路駅間で
//     普通運賃（大人）の片道1,460円".
// Osaka Station–Nara is not a listed special fare, so the Nara rows start at Tennoji.
//
// Re-read on 4 December 2026 (task jtk-20261204-R04), by node fetch / pdfjs: WEST QR Kansai
// Area Pass (¥2,700 / ¥4,700 / ¥5,500 / ¥6,700, HARUKA twice reserved, no shinkansen), the
// pass's area-map image (img_kansaiarea.jpg: Himeji, Takarazuka, Kameoka, Saga-Arashiyama,
// Nagahama, Kizu, Nara, Takada, Wakayama, Universal-City, Kansai-airport), WEST QR HARUKA
// One-way, Kansai WIDE, Kansai Mini and Kansai-Hiroshima pages, and the 240515 fare PDF and
// 260225 Himeji PDF (all unchanged). New: Surutto KANSAI's 22 Feb 2024 release
// (surutto.com/newsrelease/release/s240222_2.pdf — "KANSAI THRU PASS は 2023 年度の発売をもって
// 終了") and the KANSAI RAILWAY PASS LITE page (surutto.com/kansai_rwpl/en/krp.html — 2DAY
// ¥5,200 / 3DAY ¥6,500 adult, sold 1 Oct 2026 – 31 Mar 2027, online only, no JR / Kyoto
// City Subway / Keihan Otsu lines / Randen / buses). Kintetsu keeps 13 Nov; the nationwide
// JR Pass and OSAKA AMAZING PASS keep 3 Nov.
//
// Re-read on 14 December 2026 (task jtk-20261214-R01), by node fetch / pdfjs: the WEST QR Kansai
// Area Pass page (¥2,700 / ¥4,700 / ¥5,500 / ¥6,700, children half; HARUKA non-reserved unlimited and
// reserved twice; no shinkansen; valid 4:00 on the start day to 24:00 on the last day), the Kansai
// WIDE Area Pass page (5 days ¥12,000 / ¥6,000; reserved HARUKA and Sanyo Shinkansen Shin-Osaka ⇔
// Okayama), the KANSAI RAILWAY PASS LITE page (¥5,200 / ¥6,500, sold 1 Oct 2026 – 31 Mar 2027, no JR)
// and the 23 Dec 2024 KANSAI ONE PASS notice (unchanged). The old paper pass page
// (travel-information/en/tickets-passes/jrwest-rail-pass/kansai/) now returns 404 and the pass is no
// longer on JR West's JR-WEST RAIL PASS list; its "Sales ended as of September 30, 2026" line was read
// there on 3 Nov, 13 Nov, 20 Nov and 4 Dec 2026.
//
// Re-read on 21 December 2026 (task jtk-20261221-22), by node fetch / pdfjs: WEST QR Kansai Area Pass
// (1 day ¥2,700 / 2 ¥4,700 / 3 ¥5,500 / 4 ¥6,700, children half; HARUKA non-reserved unlimited and an
// ordinary-car reserved seat twice; "You cannot use the Shinkansen"), WEST QR HARUKA One-way (Kyoto
// ¥2,700, Osaka / Shin-Osaka ¥1,900, Kobe ¥2,300, Nara ¥2,200, Tennoji ¥1,600), Kansai WIDE Area Pass
// (5 days ¥12,000 / ¥6,000), WEST QR Kansai Mini Pass (3 days ¥3,000 / ¥1,500; HARUKA needs a separate
// limited express ticket; no shinkansen), the Keihanshin fare PDF 別紙4 (大阪・京都 580, 大阪・三ノ宮
// 420, 京都・奈良 720, 天王寺・奈良 510, ＪＲ難波・奈良 580) and the 25 Feb 2026 Himeji PDF (大阪～姫路
// 1,460). All the same as the ko / zh-tw R01 of 19 Dec 2026. The English page now follows the same
// answer-first shape: price → HARUKA maths → HARUKA / shinkansen → Area vs WIDE vs Mini → where to buy.
const R21_ISO = "2026-12-21";
const R21_CHECKED = checkedLabel(R21_ISO);
const MINI_OFFICIAL_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaimini/";
const WIDE_ROUTE = "/guides/transport/kansai-wide-area-pass";
const R01_CHECKED = checkedLabel("2026-12-14");
const R01_ISO = "2026-12-14";
const WIDE_OFFICIAL_URL = "https://www.westjr.co.jp/global/en/ticket/pass/kansai_wide/";
const PASS_LIST_URL = "https://www.westjr.co.jp/global/en/ticket/pass/";
const CHECKED = checkedLabel("2026-12-04");
const R04_CHECKED = checkedLabel("2026-11-13");
const PREV_CHECKED = checkedLabel("2026-11-03");
const CHECKED_ISO = "2026-12-04";
const THRU_END_URL = "https://www.surutto.com/newsrelease/release/s240222_2.pdf";
const KRP_LITE_URL = "https://www.surutto.com/kansai_rwpl/en/krp.html";

// R04 (4 Dec 2026): Kansai Thru Pass status and what replaced it. First row is the verdict.
const thruRows = [
  {
    pass: "Bottom line",
    status: "No — the KANSAI THRU PASS ended with fiscal 2023 sales (to March 2024). For JR and the HARUKA buy the JR Kansai Area Pass; for private railways and the Osaka Metro, the KANSAI RAILWAY PASS LITE",
    price: "",
    covers: "",
  },
  {
    pass: "KANSAI THRU PASS (Surutto KANSAI)",
    status: "Sales ended with fiscal 2023",
    price: "No longer sold",
    covers: "Private railways, subways and buses (no JR)",
  },
  {
    pass: "KANSAI RAILWAY PASS LITE (Surutto KANSAI)",
    status: "On sale 1 Oct 2026 – 31 Mar 2027, online only",
    price: "¥5,200 (2 days) · ¥6,500 (3 days), adult",
    covers: "Osaka Metro and private railways (Hankyu, Hanshin, Keihan, Kintetsu, Nankai…); not JR, the Kyoto City Subway, the Keihan Otsu lines, Randen or buses",
  },
  {
    pass: "JR Kansai Area Pass (WEST QR)",
    status: "On sale (the paper version ended 30 Sep 2026)",
    price: "¥2,700 (1 day) – ¥6,700 (4 days), adult",
    covers: "JR West trains and the HARUKA from Kansai Airport; no subway or private railway",
  },
];

// R04: the pass's area as drawn on JR West's own map image. First row is the verdict.
const areaRows = [
  { edge: "Bottom line", stations: "Kansai Airport, Osaka, Kyoto, Nara, Kobe, Himeji and Wakayama are all inside; Okayama, Kinosaki Onsen and Amanohashidate are not", sights: "" },
  { edge: "HARUKA line (Kansai Airport express)", stations: "Kansai-airport – Tennoji – Shin-Osaka – Kyoto", sights: "Airport run to Osaka or straight to Kyoto" },
  { edge: "West (JR Kobe Line)", stations: "Osaka – Sannomiya – Hyogo – Himeji; Takarazuka branch", sights: "Kobe, Himeji Castle" },
  { edge: "North-west of Kyoto (Sagano Line)", stations: "Kyoto – Saga-Arashiyama – Kameoka", sights: "Arashiyama bamboo grove, Hozugawa boats" },
  { edge: "East (JR Biwako Line)", stations: "Kyoto – Nagahama", sights: "Lake Biwa side" },
  { edge: "South of Kyoto (JR Nara Line)", stations: "Kyoto – Inari – Uji – Kizu – Nara", sights: "Fushimi Inari, Uji, Nara Park" },
  { edge: "Osaka loop and branches", stations: "Osaka Loop Line, Nishikujo – Universal-City – Sakurajima, Tennoji – JR-Namba – Nara (Yamatoji Line)", sights: "Universal Studios Japan, Osaka Castle" },
  { edge: "South (Hanwa Line)", stations: "Tennoji – Hineno – Wakayama; Kansai-airport branch", sights: "Wakayama" },
];
const FARE_PDF_URL = "https://www.westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf";
const HIMEJI_FARE_URL = "https://www.westjr.co.jp/press/article/items/260225_00_press_JRWESTQR2daypass_1.pdf";
const KOP_NOTICE_URL = "https://www.hanshin.co.jp/press/docs/20241223-toshikotsu-wanpasssyuryo2.pdf";
const OFFICIAL_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const HARUKA_OFFICIAL_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/";
const ICOCA_OFFICIAL_URL = "https://www.westjr.co.jp/global/en/howto/icoca/";

// Task jtk-20261221-22: Area vs WIDE vs Mini in one table (the ko / zh-tw R01 shape of 19 Dec). The WIDE
// detail stays on /guides/transport/kansai-wide-area-pass (W21, jtk-20261207-21). The verdict row is
// rendered first in the JSX.
const vsWideRows = [
  {
    option: "JR Kansai Area Pass (WEST QR)",
    price: "¥2,700 (1 day) · ¥4,700 (2) · ¥5,500 (3) · ¥6,700 (4)",
    days: "1–4 consecutive days",
    area: "Kansai Airport, Osaka, Kyoto, Nara, Kobe, Himeji, Wakayama",
    haruka: "✓ Non-reserved unlimited, reserved seat twice",
    shinkansen: "✗",
    who: "1–4 days of Kyoto, Nara and Kobe by JR, in or out through Kansai Airport",
  },
  {
    option: "Kansai WIDE Area Pass",
    price: "¥12,000",
    days: "5 consecutive days",
    area: "The Area Pass region + Okayama, Kinosaki Onsen, Amanohashidate, Shirahama and more",
    haruka: "✓ Reserved seats",
    shinkansen: "✓ Sanyo Shinkansen Shin-Osaka ⇔ Okayama only",
    who: "Five days with a day trip beyond Himeji",
  },
  {
    option: "JR Kansai Mini Pass (WEST QR)",
    price: "¥3,000",
    days: "3 consecutive days",
    area: "JR Rapid and Local trains around Osaka, Kyoto, Kobe and Nara",
    haruka: "✗ Separate limited express ticket needed (the Kansai Airport Rapid is covered)",
    shinkansen: "✗",
    who: "Three days that use the slower Kansai Airport Rapid instead of the HARUKA",
  },
];

// R21: round trips from Osaka (and the KIX–Kyoto HARUKA round trip) against the 1-day pass, at JR West's
// own fares. Osaka Station–Nara is not a listed special fare, so the Nara row starts at Tennoji.
const osakaRoundRows = [
  { route: "Kansai Airport ↔ Kyoto (HARUKA One-way Ticket ×2)", single: "¥2,700", round: "¥5,400", verdict: "✓ Same-day round trip: the 1-day pass saves ¥2,700; flying out the next day, the 2-day pass (¥4,700) saves ¥700" },
  { route: "Osaka ↔ Himeji (JR Kobe Line Special Rapid)", single: "¥1,460", round: "¥2,920", verdict: "✓ 1-day pass saves ¥220" },
  { route: "Osaka ↔ Kyoto (JR Kyoto Line Special Rapid)", single: "¥580", round: "¥1,160", verdict: "✗ Singles ¥1,540 cheaper than the 1-day pass" },
  { route: "Tennoji ↔ Nara (JR Yamatoji Line)", single: "¥510", round: "¥1,020", verdict: "✗ Singles ¥1,680 cheaper" },
  { route: "Osaka ↔ Sannomiya, Kobe (JR Kobe Line)", single: "¥420", round: "¥840", verdict: "✗ Singles ¥1,860 cheaper" },
  { route: "Osaka → Kyoto → Nara → Tennoji (two cities in one day)", single: "¥580 + ¥720 + ¥510", round: "¥1,810", verdict: "✗ Singles ¥890 cheaper — without the airport run, even two cities a day do not reach ¥2,700" },
];

const QR_1_DAY = "¥2,700";
const QR_4_DAY = "¥6,700";

// R01 (14 Dec 2026): the four "Kansai pass" products searchers mix up. First row is the verdict.
const passPickRows = [
  {
    pass: "JR Kansai Area Pass (WEST QR)",
    covers: "JR West ordinary trains around Kansai Airport, Osaka, Kyoto, Nara, Kobe, Himeji and Wakayama",
    days: "1, 2, 3 or 4 consecutive days",
    price: `${QR_1_DAY} · ¥4,700 · ¥5,500 · ${QR_4_DAY}`,
    haruka: "✓ Non-reserved unlimited, reserved twice",
    buy: "Kansai-only trip on JR, arriving or leaving by Kansai Airport",
  },
  {
    pass: "KANSAI RAILWAY PASS LITE (replaced the Kansai Thru Pass)",
    covers: "Osaka Metro and private railways — Hankyu, Hanshin, Keihan, Kintetsu, Nankai; no JR",
    days: "2 or 3 consecutive days",
    price: "¥5,200 · ¥6,500 (sold to 31 Mar 2027, online only)",
    haruka: "✗ No JR at all",
    buy: "Nara by Kintetsu, Arashiyama by Hankyu, Namba by Nankai",
  },
  {
    pass: "KANSAI ONE PASS",
    covers: "Not a pass: a rechargeable IC card that pays each fare",
    days: "—",
    price: "Pay per ride; sales end by March 2027",
    haruka: "Not a HARUKA ticket",
    buy: "Skip — any ICOCA does the same job",
  },
];

const priceRows = [
  { days: "1 day", qrAdult: QR_1_DAY, qrChild: "¥1,350", perDay: "¥2,700", oldAdult: "¥2,800" },
  { days: "2 days", qrAdult: "¥4,700", qrChild: "¥2,350", perDay: "¥2,350", oldAdult: "¥4,800" },
  { days: "3 days", qrAdult: "¥5,500", qrChild: "¥2,750", perDay: "¥1,833", oldAdult: "¥5,800" },
  { days: "4 days", qrAdult: QR_4_DAY, qrChild: "¥3,350", perDay: "¥1,675", oldAdult: "¥7,000" },
];

// Break-even on JR West's own HARUKA One-way Ticket fares (tickets sold from
// 1 Nov 2026) against the WEST QR pass. Only officially published fares are used.
const breakEvenRows = [
  { trip: "Kansai Airport → Kyoto, 1 day", singles: "¥2,700", pass: `${QR_1_DAY} (1-day)`, result: "Same price — every other JR ride that day is free" },
  { trip: "Kansai Airport → Kobe, 1 day", singles: "¥2,300", pass: `${QR_1_DAY} (1-day)`, result: "Pass needs ¥400 of other JR rides that day" },
  { trip: "Kansai Airport → Nara, 1 day", singles: "¥2,200", pass: `${QR_1_DAY} (1-day)`, result: "Pass needs ¥500 of other JR rides that day" },
  { trip: "Kansai Airport → Osaka / Shin-Osaka, 1 day", singles: "¥1,900", pass: `${QR_1_DAY} (1-day)`, result: "Pass needs ¥800 of other JR rides that day" },
  { trip: "Kansai Airport → Tennoji only", singles: "¥1,600", pass: `${QR_1_DAY} (1-day)`, result: "Single is ¥1,100 cheaper — skip the pass" },
  { trip: "Kyoto in and Kyoto out, 2-day stay", singles: "¥2,700 + ¥2,700 = ¥5,400", pass: "¥4,700 (2-day)", result: "Pass is ¥700 cheaper before any other ride" },
  { trip: "Kyoto in, Osaka out, 3 days", singles: "¥2,700 + ¥1,900 = ¥4,600", pass: "¥5,500 (3-day)", result: "Pass needs ¥900 of other JR rides over 3 days" },
  { trip: "Kyoto in and Kyoto out, 4 days", singles: "¥2,700 + ¥2,700 = ¥5,400", pass: `${QR_4_DAY} (4-day)`, result: "Pass needs ¥1,300 of other JR rides over 4 days" },
];

// R18's single-fare table (fareRows) was folded into osakaRoundRows on 21 Dec 2026 (R21): every sum below
// is singles at JR West's special fares (Osaka–Kyoto ¥580, Kyoto–Nara ¥720, Tennoji–Nara ¥510,
// Osaka–Sannomiya ¥420, Osaka–Himeji ¥1,460) plus HARUKA One-way singles (Kyoto ¥2,700, Osaka ¥1,900).

// R18 / R21: model itineraries priced as singles vs the pass. The verdict row is rendered first.
// R21 adds the 1-day and 2-day models (KIX → Kyoto → Nara); the Osaka-only returns sit in osakaRoundRows.
const itineraryRows = [
  { plan: "1 day: Kansai Airport → Kyoto (HARUKA), then Kyoto ↔ Nara", singles: "¥2,700 + ¥720 + ¥720 = ¥4,140", pass: "¥2,700 (1-day)", result: "✓ Pass saves ¥1,440" },
  { plan: "1 day: Kansai Airport ↔ Kyoto, same-day round trip", singles: "¥2,700 × 2 = ¥5,400", pass: "¥2,700 (1-day)", result: "✓ Pass saves ¥2,700" },
  { plan: "2 days: KIX → Kyoto, Kyoto ↔ Nara; day 2 Kyoto → KIX", singles: "¥2,700 + ¥1,440 + ¥2,700 = ¥6,840", pass: "¥4,700 (2-day)", result: "✓ Pass saves ¥2,140" },
  { plan: "2 days: KIX → Kyoto; day 2 Kyoto → KIX, nothing else", singles: "¥2,700 × 2 = ¥5,400", pass: "¥4,700 (2-day)", result: "✓ Pass saves ¥700" },
  { plan: "3 days: KIX → Kyoto; Kyoto ↔ Nara; Kyoto → Osaka → KIX", singles: "¥2,700 + ¥1,440 + ¥580 + ¥1,900 = ¥6,620", pass: "¥5,500 (3-day)", result: "✓ Pass saves ¥1,120" },
  { plan: "4 days: the 3-day plan + Osaka ↔ Himeji on day 3", singles: "¥6,620 + ¥2,920 = ¥9,540", pass: `${QR_4_DAY} (4-day)`, result: "✓ Pass saves ¥2,840" },
  { plan: "2 days, Osaka only: KIX → Osaka, Osaka → KIX", singles: "¥1,900 × 2 = ¥3,800", pass: "¥4,700 (2-day)", result: "✗ Singles ¥900 cheaper" },
];

const lineRows = [
  {
    service: "Bottom line",
    allowed: "",
    note: "JR West ordinary trains plus the HARUKA. No shinkansen, no other limited express, no subway, bus or private railway.",
  },
  {
    service: "JR Kyoto Line / Kobe Line Special Rapid (Shinkaisoku)",
    allowed: "✓ Unlimited",
    note: "The fast JR trains Kyoto–Osaka–Sannomiya–Himeji, ordinary seats. The paid A-Seat car is extra.",
  },
  {
    service: "JR Nara Line and Yamatoji Line",
    allowed: "✓ Unlimited",
    note: "Kyoto–Inari (Fushimi Inari)–Nara on the Nara Line, and Tennoji/JR Namba–Nara on the Yamatoji Line.",
  },
  {
    service: "Kansai Airport Line Rapid",
    allowed: "✓ Unlimited",
    note: "The slower all-JR airport train via Tennoji to Osaka — the option when the HARUKA timing does not suit.",
  },
  {
    service: "Kansai-Airport Express HARUKA, non-reserved seats",
    allowed: "✓ Unlimited",
    note: "The airport train, from Kansai Airport to Tennoji, Shin-Osaka and Kyoto. This is the single biggest reason to hold the pass.",
  },
  {
    service: "Kansai-Airport Express HARUKA, ordinary-car reserved seat",
    allowed: "✓ Twice",
    note: "Two reserved seats are included at no extra charge. Book them on the WEST-QR website from 30 days before boarding — JR West states they cannot be booked on the train, at ticket machines or at ticket counters.",
  },
  {
    service: "HARUKA Green Car (first class)",
    allowed: "✗ Not covered",
    note: "Needs separate tickets. The pass covers ordinary cars only.",
  },
  {
    service: "JR West Special Rapid, Rapid and Local trains",
    allowed: "✓ Unlimited",
    note: "The ordinary network inside the valid area: Osaka–Kyoto, Osaka–Kobe, Osaka–Nara, Osaka–Himeji and the rest.",
  },
  {
    service: "Shinkansen (Tokaido and Sanyo)",
    allowed: "✗ Never",
    note: "Not on this pass at any length. Shin-Osaka to Kyoto by shinkansen is a separate ticket even on the day your pass is valid.",
  },
  {
    service: "Any other limited express",
    allowed: "✗ Not covered",
    note: "The HARUKA is the only limited express on the pass. Thunderbird, Kuroshio and the rest need their own tickets.",
  },
  {
    service: "Private railways — Hankyu, Keihan, Kintetsu, Nankai",
    allowed: "✗ Not covered",
    note: "The pass is a JR West ticket; JR West's old-pass page sells Keihan and Hankyu access only as separate vouchers. Kyoto's and Osaka's handiest lines for sightseeing are often these, not JR.",
  },
  {
    service: "Osaka Metro, Kyoto subway and city buses",
    allowed: "✗ Not covered",
    note: "No subway, no city bus. Inside either city you still need an IC card or a city pass on top.",
  },
  {
    service: "Paid seats on JR trains (A-Seat) and local Green Cars",
    allowed: "✗ Extra charge",
    note: "Ordinary seats on Special Rapid, Rapid and Local trains are covered; the paid A-Seat and Green Car upgrades are not.",
  },
];

const compareRows = [
  {
    option: "Bottom line",
    price: "—",
    covers: "Kansai-only trip on JR with the HARUKA → Kansai Area Pass. Nara on the Kintetsu → Kintetsu Rail Pass. Hiroshima on the same trip → Kansai-Hiroshima Area Pass",
    pick: "The KANSAI ONE PASS is an IC card, not an alternative pass",
  },
  {
    option: "WEST QR Kansai Area Pass",
    price: `${QR_1_DAY} (1 day) to ${QR_4_DAY} (4 days), adult`,
    covers: "JR West ordinary trains around Osaka, Kyoto, Kobe, Nara, Himeji, Wakayama, Otsu, Tsuruga and Iga-Ueno, plus unlimited HARUKA non-reserved and two reserved HARUKA seats",
    pick: "The default for a Kansai-only trip that starts or ends at Kansai Airport",
  },
  {
    option: "Kansai Mini Pass",
    price: "¥3,000 for 3 consecutive days, adult (¥1,500 child)",
    covers: "Rapid and local JR West trains plus the Kansai-Airport Rapid Service. The HARUKA needs a separate limited express ticket",
    pick: "Cheapest option if you will do the airport run on the slow Rapid rather than the HARUKA",
  },
  {
    option: "HARUKA One-way Ticket",
    price: "¥1,600 Tennoji, ¥1,900 Osaka / Shin-Osaka, ¥2,300 Kobe, ¥2,200 Nara, ¥2,700 Kyoto (from Kansai Airport)",
    covers: "One airport journey only — no travel between cities afterwards",
    pick: "Only if the airport run is the single JR ride of your whole trip",
  },
  {
    option: "KINTETSU RAIL PASS",
    price: "¥1,900 (1 day), ¥3,700 (2 days), ¥4,900 (5 days), ¥6,700 (5day plus)",
    covers: "Kintetsu lines only — Osaka-Namba to Kintetsu-Nara and Kyoto, and on the 5-day versions Ise-Shima and Nagoya. No JR, no HARUKA",
    pick: "If Nara Park is the main day trip and you are staying near Namba, where Kintetsu, not JR, runs to Nara",
  },
  {
    option: "Kansai-Hiroshima Area Pass",
    price: "¥17,000 for 5 consecutive days, adult (¥8,500 child)",
    covers: "JR West in Kansai plus reserved Sanyo Shinkansen seats Shin-Osaka ⇄ Hiroshima, limited expresses including the HARUKA, and the JR Miyajima Ferry",
    pick: "If Hiroshima and Miyajima are on the same trip — the Kansai Area Pass has no shinkansen at all",
  },
  {
    option: "KANSAI ONE PASS",
    price: "Not a pass price — a rechargeable IC card that pays each fare",
    covers: "Pay-as-you-go on JR, private railways, subways and buses; sales being wound down by March 2027",
    pick: "Not an alternative to the rail pass. For pay-as-you-go, any IC card such as ICOCA does the same job",
  },
  {
    option: "OSAKA AMAZING PASS",
    price: `¥3,500 for 1 day, ¥5,000 for 2 days (read ${PREV_CHECKED})`,
    covers: "Free rides on the buses and trains on its Osaka network map plus entry to its listed attractions — a city pass, not a regional rail pass",
    pick: "For a day spent inside Osaka. It does not replace the Kansai pass's airport run or the Kyoto and Nara hops",
  },
  {
    option: "JAPAN RAIL PASS (nationwide, after the 1 October 2026 revision)",
    price: `7 days, Ordinary Car: ¥50,000 on the official website, ¥53,000 as an Exchange Order from an overseas agency (read ${PREV_CHECKED})`,
    covers: "Nationwide JR including most shinkansen — far more than Kansai, at over seven times the 4-day Kansai price",
    pick: "Only once Tokyo is in the itinerary; see our JR Pass guide for the break-even",
  },
];

const worthRows = [
  {
    plan: "Flying into Kansai Airport and going straight to Kyoto",
    verdict: "✓ Buy the 1-day pass",
    why: `The discounted HARUKA One-way Ticket to Kyoto is ¥2,700 for tickets sold from 1 November 2026 — exactly the price of a 1-day pass. The pass costs nothing extra and every JR ride you take the same day is free on top.`,
  },
  {
    plan: "Three or four days of Osaka, Kyoto, Nara and Kobe with JR between them",
    verdict: "✓ Buy the 3- or 4-day pass",
    why: `${QR_4_DAY} over four days covers both airport runs and the intercity hops. The airport legs alone — ¥2,700 in to Kyoto and ¥1,900 out of Osaka on HARUKA singles — are ¥4,600 of the ¥6,700, leaving ¥2,100 to make up.`,
  },
  {
    plan: "Staying in one city and sightseeing on foot, subway and bus",
    verdict: "✗ Skip it",
    why: "The pass does not touch the Osaka Metro, the Kyoto subway or any city bus. If your days are spent inside one city, an IC card plus a city pass is the cheaper pair, and the pass just duplicates the airport run.",
  },
  {
    plan: "Kyoto temple-hopping with Hankyu, Keihan or Kintetsu",
    verdict: "✗ Wrong pass",
    why: "Fushimi Inari, Arashiyama and Nara are each served by JR and by private lines; the pass covers only the JR stations (Inari, Saga-Arashiyama, JR Nara). Check which operator serves the stops you actually want before buying a JR product.",
  },
  {
    plan: "Tokyo in the same trip, or a shinkansen leg",
    verdict: "✗ Not this one",
    why: "No shinkansen at any length, and the valid area stops well short of Tokyo. Either price a nationwide JAPAN RAIL PASS or buy the shinkansen leg separately and keep the Kansai pass for the Kansai days.",
  },
  {
    plan: "You hold a Japanese passport or live in Japan",
    verdict: "✗ Not eligible",
    why: "JR West sells it only to holders of a passport issued by a foreign government entering Japan as a Temporary Visitor. Japanese nationals cannot use it, and nor can foreign nationals with permanent residence in Japan.",
  },
];

const steps = [
  {
    title: "Check that your route is actually JR",
    desc: "Do this before the arithmetic. Osaka–Kyoto, Osaka–Kobe, Osaka–Nara and Osaka–Himeji are all JR West routes the pass covers, and so is JR Inari station for Fushimi Inari. The Keihan to Fushimi Inari, Arashiyama on the Hankyu or the Randen, and Nara on the Kintetsu are not. If most of your sightseeing stops sit on private lines, no amount of adding up makes a JR pass the right purchase.",
  },
  {
    title: "Count the days, not the rides",
    desc: `The pass is sold for 1, 2, 3 or 4 consecutive days, at ${QR_1_DAY}, ¥4,700, ¥5,500 and ${QR_4_DAY} for an adult, children half. Consecutive is the word that matters: a gap day in the middle is a day you have paid for. If your Kansai days are split either side of a Tokyo leg, buy two short passes or none. Prices checked ${CHECKED}.`,
  },
  {
    title: "Reserve your two HARUKA seats online before you board",
    desc: "The pass includes unlimited HARUKA non-reserved travel plus an ordinary-car reserved seat twice. JR West states the reserved seats are booked on the WEST-QR website from 30 days before boarding — not on the train, at ticket machines or at ticket counters. Worth it on the airport run with luggage, and worth saving for the two legs where you will have cases.",
  },
  {
    title: "Buy the voucher before you fly, then activate it on the day",
    desc: "JR West sells the WEST QR version only as a voucher through overseas travel agencies; it states the pass cannot be bought at travel agencies in Japan or through JR-WEST Online Train Reservation, and there is no station sale. You register the voucher on the WEST-QR site, then press the \"Use ticket\" button after 04:00 on your start day and scan the QR code at the gates. There is no paper pass and no exchange queue — but you do need a phone with internet access, which is its own argument for having data on arrival.",
  },
  {
    title: "Check you are eligible before you buy",
    desc: "Eligibility is a foreign-government passport with Temporary Visitor entry status. Japanese nationals — including those with permanent residence abroad — are not eligible at all, so check this before the voucher is issued.",
  },
];

// Five questions, matching the question headings in the body (FAQPage). R01 (14 Dec 2026):
// "discontinued?", "which pass in 2026?" and "HARUKA and Nara?" replace the Thru Pass and One Pass
// questions, which are now answered inside the "which pass" answer.
// R21 (21 Dec 2026): reset to the five question H2s at the top of the body, as on the ko / zh-tw pages.
// "Discontinued?" is answered inside the price answer; "which pass in 2026" inside the WIDE / Mini answer.
const faqItems = [
  {
    q: "How much is the JR Kansai Area Pass in 2026?",
    a: `${QR_1_DAY} for 1 day, ¥4,700 for 2 days, ¥5,500 for 3 days and ${QR_4_DAY} for 4 consecutive days for an adult; a child aged 6 to 11 pays half (¥1,350 / ¥2,350 / ¥2,750 / ¥3,350). These are the prices of JR West's WEST QR Kansai Area Pass, the QR-code version sold now; the paper pass (¥2,800–¥7,000) stopped selling on 30 September 2026, and paper passes bought before then stay valid. Read off westjr.co.jp on ${R21_CHECKED}.`,
  },
  {
    q: "Is the Kansai Area Pass worth it?",
    a: `Yes when the HARUKA from Kansai Airport is in it. The HARUKA One-way Ticket from Kansai Airport to Kyoto is ¥2,700, the same as the 1-day pass, so a same-day KIX–Kyoto round trip (¥5,400) saves ¥2,700 and flying out the next day the 2-day pass (¥4,700) saves ¥700. KIX → Kyoto plus a Kyoto–Nara return is ¥4,140 in singles against ¥2,700. Without the airport run it rarely pays: an Osaka–Kyoto return is ¥1,160, Osaka–Kobe ¥840, Tennoji–Nara ¥1,020; only Osaka–Himeji (¥2,920) beats the 1-day price. Fares from westjr.co.jp, checked ${R21_CHECKED}.`,
  },
  {
    q: "Can you ride the HARUKA or the shinkansen with the Kansai Area Pass?",
    a: `The HARUKA yes, the shinkansen no. The pass gives unlimited non-reserved rides on the HARUKA between Kansai Airport, Tennoji, Shin-Osaka and Kyoto plus an ordinary-car reserved seat twice, booked on the WEST-QR site from 30 days before boarding. JR West states it cannot be used on the shinkansen — including Shin-Osaka–Kyoto — or on any limited express other than the HARUKA. Checked ${R21_CHECKED}.`,
  },
  {
    q: "What is the difference between the Kansai Area Pass, Kansai WIDE and Kansai Mini?",
    a: `The Kansai Area Pass is ${QR_1_DAY}–${QR_4_DAY} for 1–4 days with the HARUKA and no shinkansen. The Kansai WIDE Area Pass is ¥12,000 for 5 days and adds the Sanyo Shinkansen Shin-Osaka–Okayama and the limited expresses to Kinosaki Onsen, Amanohashidate and Shirahama. The Kansai Mini Pass is ¥3,000 for 3 days on Rapid and Local trains only — the HARUKA needs a separate limited express ticket. For the private railways, the KANSAI RAILWAY PASS LITE (no JR) replaced the Kansai Thru Pass. Checked ${R21_CHECKED}.`,
  },
  {
    q: "Where do you buy and exchange the Kansai Area Pass?",
    a: `Buy it as a WEST QR voucher from an overseas travel agency before you fly; there is nothing to exchange in Japan. JR West states it is not sold at travel agencies in Japan or via JR-WEST ONLINE TRAIN RESERVATION. Register the voucher on the WEST-QR website, book the two HARUKA reserved seats there, then press "Use ticket" after 04:00 on day 1 and scan the QR code at the JR gate. A phone with internet is required. Checked ${R21_CHECKED}.`,
  },
];

const TITLE = "JR Kansai Area Pass 2026: Price (1-4 Days), Map & Worth It";
const DESCRIPTION =
  "JR Kansai Area Pass 2026: ¥2,700 (1 day) to ¥6,700 (4 days). The JR Kansai pass covers the HARUKA from Kansai Airport to Kyoto, not the shinkansen.";

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/attractions/kansai-area-pass") } });

export default function KansaiAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/attractions/kansai-area-pass" />
        {hreflangLinks("/guides/attractions/kansai-area-pass")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/attractions/kansai-area-pass" />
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
              route: "/guides/attractions/kansai-area-pass",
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
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                { "@type": "ListItem", position: 4, name: "Kansai Area Pass", item: "https://www.japan-travel-kit.com/guides/attractions/kansai-area-pass" },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: "/guides/attractions/kansai-area-pass",
              name: "WEST QR Kansai Area Pass",
              description: DESCRIPTION,
              brand: "JR West",
              currency: "JPY",
              lowPrice: 2700,
              highPrice: 6700,
              offerCount: 4,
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
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Kansai Area Pass</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>
            JR Kansai Area Pass 2026: <br />Price (1-4 Days), Map &amp; Worth It
          </h1>
          <p className={styles.heroSubtitle}>
            The 1- to 4-day price, the area map, what the HARUKA from Kansai Airport covers, and whether the
            Kansai Thru Pass or the KANSAI ONE PASS is the better buy.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "Official JR West prices", "Break-even by itinerary"].map((t) => (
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

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            The <strong>JR Kansai Area Pass</strong> (JR West&apos;s WEST QR Kansai Area Pass) costs{" "}
            <strong>{QR_1_DAY} for 1 day, ¥4,700 for 2, ¥5,500 for 3 and {QR_4_DAY} for 4 days</strong> in 2026
            for an adult, children 6–11 half (westjr.co.jp, checked {R21_CHECKED}), and includes{" "}
            <strong>unlimited non-reserved seats on the HARUKA</strong> from Kansai Airport plus a reserved seat
            twice — but not the shinkansen. The HARUKA One-way Ticket from Kansai Airport to Kyoto is also ¥2,700,
            so a <strong>same-day KIX–Kyoto round trip (¥5,400) costs ¥2,700 less on the 1-day pass</strong>, and
            if you fly out the next day the 2-day pass (¥4,700) still beats two singles by ¥700. Without the
            airport run it rarely pays: an Osaka–Kyoto return is only ¥1,160 at JR West&apos;s fare.
          </p>
          <p className={styles.bodyText}>
            Only the paper version ended (sales stopped on 30 September 2026); the pass on sale is the QR code on
            your phone. It does not cover the subway or the Kintetsu, Hankyu, Keihan and Nankai lines — the
            private-railway Kansai Thru Pass ended with fiscal 2023 sales, and its successor, the KANSAI RAILWAY
            PASS LITE (¥5,200 for 2 days, ¥6,500 for 3), has no JR and no HARUKA.
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1 day</p>
                <p className={styles.verdictStatValue}>{QR_1_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>4 days</p>
                <p className={styles.verdictStatValue}>{QR_4_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Haruka</p>
                <p className={styles.verdictStatValue}>Included (2 reserved)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Shinkansen</p>
                <p className={styles.verdictStatValue}>Not included</p>
              </div>
            </div>
            {/* Answer-first: the first body paragraph of the article, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>JR West Kansai Area Pass</strong> costs <strong>{QR_1_DAY} for 1 day</strong>, ¥4,700 for
              2, ¥5,500 for 3 and <strong>{QR_4_DAY} for 4 days</strong> (adult; children 6–11 half — JR
              West&apos;s WEST QR Kansai Area Pass, read off westjr.co.jp on {R21_CHECKED}). It gives unlimited
              non-reserved rides on the <strong>HARUKA between Kansai Airport and Tennoji, Shin-Osaka and
              Kyoto</strong> (plus two reserved seats) and on JR West Special Rapid, Rapid and Local trains
              around Osaka, Kyoto, Kobe, Nara and Himeji. It does <strong>not</strong> cover the shinkansen,
              any other limited express, the Osaka Metro or Kyoto subway, city buses, or the private railways
              — Hankyu, Keihan, Kintetsu and Nankai. It pays off when you <strong>land at Kansai Airport and
              head for Kyoto</strong>: the HARUKA single to Kyoto is also ¥2,700, so the 1-day pass costs the
              same and every other JR ride that day is free. The paper version stopped selling on 30 September
              2026. It gets you to Sannomiya for an{" "}
              <Link href="/guides/attractions/arima-onsen-day-trip">Arima Onsen day trip</Link>, but not the
              coach or the Kobe subway from there to the baths.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                Kansai Area Pass on Klook →
              </KlookLink>
              <KlookLink href={HARUKA_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                Single Haruka Ticket Instead →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* P01 (5 Dec 2026): Simbye-first eSIM line directly under the main CTA, before the first H2. */}
        <EsimQuickLine />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>How Much Is the JR Kansai Area Pass in 2026?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            {QR_1_DAY} for 1 day, ¥4,700 for 2, ¥5,500 for 3 and {QR_4_DAY} for 4 consecutive days for an adult,
            and exactly half for a child aged 6 to 11 — ¥100 to ¥300 less than the paper pass that stopped selling
            on 30 September 2026. JR West publishes one price list for the WEST QR pass and no separate price by
            sales channel.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Length", "Adult (WEST QR)", "Child 6–11", "Adult per day", "Old paper pass, adult"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td className={styles.tdPrice} colSpan={4} style={{ fontSize: "0.88rem" }}>
                      1 day ({QR_1_DAY}) costs the same as the HARUKA single to Kyoto; 4 days ({QR_4_DAY}) is the
                      cheapest per day at ¥1,675
                    </td>
                  </tr>
                  {priceRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider}>{row.days}</td>
                      <td className={styles.tdPrice}>{row.qrAdult}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.qrChild}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.perDay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.oldAdult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R21_ISO} — official source:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR Kansai Area Pass
            </a>
            . The old-pass column (JR West: &quot;Sales ended as of September 30, 2026&quot;; that page has since been
            removed) is there only so you can recognise a stale quote. Per-day figures are the adult price divided by the days. The pass is
            valid from 04:00 on the start day to 24:00 on the last day, Japan time, over consecutive days.
          </p>
          {/* R21: pass button with the HARUKA single beside it, directly under the price table. */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              JR Kansai Area Pass on Klook →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              HARUKA One-way Ticket →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.88rem" }}>
            Before you buy, check two things on the listing that no fare table answers: the redemption window
            of the voucher against your flight dates, and the agency&apos;s refund terms — JR West refunds
            nothing once &quot;Use ticket&quot; has been pressed.
          </p>
        </section>

        {/* R18: the 6.5% tour and hotel and the 20% eSIM, directly under the main pass CTA. */}
        <KlookSameDayCards heading="Book on the Same Day as the Kansai Area Pass" cards={kansaiAreaPassSameDayCards} />

        {/* R18 / R21: itinerary-by-itinerary break-even at JR West's ordinary fares, led by the KIX–Kyoto HARUKA maths. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pass vs singles</span>
          <h2 className={styles.sectionTitle}>Is the Kansai Area Pass Worth It? (KIX–Kyoto HARUKA math)</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Yes whenever the HARUKA from Kansai Airport is in the pass days. The HARUKA One-way Ticket to Kyoto is
            ¥2,700 — the 1-day pass price — so a same-day Kansai Airport–Kyoto round trip is ¥5,400 in singles
            against ¥2,700, and Kansai Airport → Kyoto plus a Kyoto–Nara return is ¥4,140 against ¥2,700. Over two
            days (in to Kyoto, Nara, out from Kyoto) singles come to ¥6,840 against ¥4,700 for the 2-day pass.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Itinerary", "Single tickets (adult)", "Pass", "Result"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={3} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>
                      Buy it for any day with the HARUKA to or from Kyoto, a Himeji day or 3–4 days of moving
                      between cities; skip it for a single Osaka–Kyoto or Osaka–Nara return
                    </td>
                  </tr>
                  {itineraryRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.singles}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            Is it worth it for a day trip from Osaka?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Only to Himeji. At JR West&apos;s fares an Osaka–Kyoto return is ¥1,160, Osaka–Kobe (Sannomiya) ¥840 and
            Tennoji–Nara ¥1,020, all well under the ¥2,700 1-day pass; Osaka–Himeji (¥2,920) is the one return that
            beats it, by ¥220.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Round trip (JR, adult)", "One way", "Round trip", "vs the 1-day pass (¥2,700)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={3} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>
                      From Osaka the pass pays only for Himeji or a day that includes the HARUKA to Kansai Airport;
                      Kyoto, Nara and Kobe returns are cheaper as single tickets
                    </td>
                  </tr>
                  {osakaRoundRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.single}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.round}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R21_ISO} — official sources:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR Kansai Area Pass
            </a>
            ,{" "}
            <a href={HARUKA_OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR HARUKA One-way Ticket
            </a>{" "}
            (fares for tickets sold from 1 November 2026),{" "}
            <a href={FARE_PDF_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, Keihanshin fare table (special fares, from 1 April 2025)
            </a>{" "}
            and{" "}
            <a href={HIMEJI_FARE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West press release, 25 February 2026 (Osaka–Himeji ¥1,460)
            </a>
            . Osaka Station–Nara is not a listed special fare, so the Nara rows start at Tennoji. Fares are
            ordinary adult paper-ticket fares, children half.
          </p>
        </section>

        {/* R21: hotels directly under the break-even tables — Stay22 first, Klook hotels (6.5%), Trip.com,
            and the Stay22 map of Kyoto Station (the HARUKA terminus). */}
        <HotelStayBlock
          city="kyoto"
          areas={["kyotoStation", "umeda"]}
          heading="Where should you stay with the Kansai Area Pass?"
          intro="By a HARUKA station: Kyoto Station is the HARUKA terminus and the start of the JR Nara Line; Osaka Station (Umeda) has the JR Special Rapids to Kyoto, Kobe and Himeji and is one stop from the HARUKA at Shin-Osaka."
          mapArea="kyotoStation"
        />

        {/* Lines table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Included vs not</span>
          <h2 className={styles.sectionTitle}>Can You Ride HARUKA or the Shinkansen With It?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The HARUKA yes, the shinkansen no: JR West states the pass &quot;cannot be used on the
            Shinkansen&quot;, not even Shin-Osaka–Kyoto. On the HARUKA you get unlimited non-reserved seats and an
            ordinary-car reserved seat twice. JR Nara
            Station is covered too, by the JR Nara Line from Kyoto (¥720 single) or the Yamatoji Line from Tennoji (¥510). It does
            not cover the Kintetsu into Kintetsu-Nara, the shinkansen or the subway — beyond the HARUKA it is JR
            Station, by the JR Nara Line from Kyoto (¥720 single) or the Yamatoji Line from Tennoji (¥510). It does
            not cover the Kintetsu into Kintetsu-Nara, the shinkansen or the subway — beyond the HARUKA it is JR
            West ordinary trains only (Special Rapid, Rapid and Local), with no other limited express, bus or
            private railway. The exclusions decide this purchase more often than the inclusions do.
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
                  {lineRows.map((row, i) =>
                    i === 0 ? (
                      <tr key={row.service}>
                        <td className={styles.tdProvider}>{row.service}</td>
                        <td colSpan={2} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.note}</td>
                      </tr>
                    ) : (
                      <tr key={row.service}>
                        <td className={styles.tdProvider}>{row.service}</td>
                        <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R21_ISO} — official source:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR Kansai Area Pass
            </a>{" "}
            (train accommodations table). For the city layer the pass leaves out, see{" "}
            <Link href="/guides/transport/osaka-transportation" style={{ color: "var(--text)", fontWeight: 600 }}>
              getting around Osaka
            </Link>{" "}
            and{" "}
            <Link href="/guides/transport/kyoto-transportation" style={{ color: "var(--text)", fontWeight: 600 }}>
              Kyoto transportation
            </Link>
            , both of which cover the subway, bus and{" "}
            <Link href="/guides/transport/ic-cards-japan" style={{ color: "var(--text)", fontWeight: 600 }}>
              IC card
            </Link>{" "}
            options you will still need on top. For fares outside the Kansai — the Tokyo subway, the shinkansen and
            the airport trains — see our{" "}
            <Link href="/guides/transport" style={{ color: "var(--text)", fontWeight: 600 }}>
              Japan transportation guide
            </Link>
            .
          </p>
        </section>

        {/* R21: Area vs WIDE vs Mini in one table (the ko / zh-tw R01 shape); WIDE detail lives on the WIDE page (W21). */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Area vs WIDE vs Mini</span>
          <h2 className={styles.sectionTitle}>Kansai Area Pass vs Kansai WIDE vs Kansai Mini: Which Should You Buy?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The Kansai Area Pass for 1–4 days of Kyoto, Osaka, Nara, Kobe and Himeji with the HARUKA ({QR_1_DAY}–
            {QR_4_DAY}). The 5-day pass at ¥12,000 only when a day goes on to Okayama by shinkansen or to Kinosaki
            Onsen, Amanohashidate or Shirahama — its area map and break-even are in the{" "}
            <Link href={WIDE_ROUTE} style={{ color: "var(--red)", fontWeight: 600 }}>
              Kansai WIDE Area Pass
            </Link>{" "}
            guide. The Kansai Mini Pass (¥3,000 for 3 days) is cheaper but leaves out the HARUKA.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Price (adult)", "Days", "Area", "HARUKA", "Shinkansen", "Buy it for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={6} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>
                      Kyoto, Osaka, Nara, Kobe, Himeji and Kansai Airport only → Kansai Area Pass. Okayama, Kinosaki
                      Onsen or Amanohashidate → WIDE. Three days without the HARUKA → Mini
                    </td>
                  </tr>
                  {vsWideRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.days}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.area}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.haruka}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.shinkansen}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R21_ISO} — official sources:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR Kansai Area Pass
            </a>
            ,{" "}
            <a href={WIDE_OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, Kansai WIDE Area Pass
            </a>{" "}
            and{" "}
            <a href={MINI_OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR Kansai Mini Pass
            </a>
            . Children 6–11 pay half on all three. The Area and Mini passes are QR codes with no exchange step;
            the WIDE pass is an exchange order or a JR-WEST ONLINE TRAIN RESERVATION pass collected at a station.
            None of the three is a city pass: for pay-as-you-go on the subway and buses, the visitor-design ICOCA
            (¥2,000 including a ¥500 deposit, JR ticket office at Kansai-airport Station, per{" "}
            <a href={ICOCA_OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West&apos;s ICOCA guide
            </a>
            ).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              JR Kansai Area Pass on Klook →
            </KlookLink>
            <KlookLink href={jrKansaiMiniPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kansai Mini Pass on Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.88rem" }}>
            Whichever you pick, a day trip is where the pass is paid back: the{" "}
            <Link href="/guides/attractions/himeji-castle-day-trip" style={{ color: "var(--text)", fontWeight: 600 }}>
              Himeji Castle day trip
            </Link>{" "}
            sits at the far edge of the Area Pass, and the{" "}
            <Link href="/guides/attractions/amanohashidate-ine-day-trip" style={{ color: "var(--text)", fontWeight: 600 }}>
              Amanohashidate day trip
            </Link>{" "}
            is one that lies outside it.
          </p>
        </section>

        {/* Where to buy — WEST QR has no exchange step */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Buying it</span>
          <h2 className={styles.sectionTitle}>Where Do You Buy and Exchange It? (WEST QR)</h2>
          <p className={styles.bodyText}>
            Buy the JR Kansai Area Pass as a WEST-QR voucher from an overseas travel agency before you fly; there
            is nothing to exchange in Japan. JR West states the pass cannot be bought at travel agencies in Japan or via
            JR-WEST ONLINE TRAIN RESERVATION, and lists no station sale.
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>Buy the voucher from an overseas travel agency (Klook is one).</li>
            <li>Register the voucher details on the WEST-QR usage website printed on it.</li>
            <li>Book your two HARUKA reserved seats there, from 30 days before boarding.</li>
            <li>On your first day, press &quot;Use ticket&quot; after 04:00 and scan the QR code at the gate.</li>
          </ol>
          <p className={styles.bodyText}>
            Changes and refunds before &quot;Use ticket&quot; go through the agency you bought from, which may
            charge its own fee; after &quot;Use ticket&quot; JR West gives no refund, including for delays or
            suspensions. A smartphone with internet is required (a companion&apos;s phone can display it).
            Eligibility is a passport issued by a foreign government and Temporary Visitor entry status —
            Japanese nationals cannot use it. The old paper pass, sold until 30 September 2026, was the one
            with an exchange order to swap at a JR West station. Checked {R21_CHECKED} on{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              westjr.co.jp
            </a>
            .
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Buy the Kansai Area Pass voucher →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        {/* R01 (14 Dec 2026): the "is it discontinued?" question searchers arrive with. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Still sold?</span>
          <h2 className={styles.sectionTitle}>Is the JR Kansai Area Pass discontinued?</h2>
          <p className={styles.bodyText}>
            No — only the paper version is. JR West stopped selling the paper Kansai Area Pass on 30 September
            2026, and the same 1-to-4-day pass is sold now as the WEST QR Kansai Area Pass at {QR_1_DAY} to{" "}
            {QR_4_DAY}, ¥100 to ¥300 less than the paper pass was.
          </p>
          <p className={styles.bodyText}>
            The difference is how you hold it: a QR code on your phone that you scan at the JR gate, bought as a
            voucher from an overseas travel agency, with nothing to exchange at a station. On {R01_CHECKED} the
            paper pass no longer appeared on{" "}
            <a href={PASS_LIST_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West&apos;s JR-WEST RAIL PASS list
            </a>
            , while the{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              WEST QR Kansai Area Pass page
            </a>{" "}
            listed the prices above. A paper pass bought before 30 September stays valid for its period.
          </p>
        </section>

        {/* R01 (14 Dec 2026), R21: the "Kansai pass" products searchers mix up; WIDE moved to the Area vs WIDE vs Mini table. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Which pass</span>
          <h2 className={styles.sectionTitle}>Is the Kansai Area Pass the same as the Kansai Thru Pass or KANSAI ONE PASS?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            No. The JR Kansai Area Pass ({QR_1_DAY} for 1 day to {QR_4_DAY} for 4) is the JR and HARUKA pass; the
            KANSAI RAILWAY PASS LITE, which replaced the Kansai Thru Pass, covers only the private railways and the
            Osaka Metro, and the KANSAI ONE PASS is a pay-as-you-go IC card, not a pass.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "What it covers", "Days", "Price (adult)", "HARUKA?", "Buy it if"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={5} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>
                      Kansai Airport + JR in Kyoto, Osaka and Nara → Kansai Area Pass. Private railways and the
                      Osaka Metro → KANSAI RAILWAY PASS LITE. The KANSAI ONE PASS is not a pass
                    </td>
                  </tr>
                  {passPickRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.days}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.haruka}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.buy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R21_ISO} — official sources:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR Kansai Area Pass
            </a>
            ,{" "}
            <a href={KRP_LITE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              Surutto KANSAI, KANSAI RAILWAY PASS LITE
            </a>{" "}
            and the{" "}
            <a href={KOP_NOTICE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              KANSAI ONE PASS sales-end notice (23 Dec 2024)
            </a>
            . Children 6–11 pay half on the JR passes.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              WEST QR Kansai Area Pass on Klook →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              HARUKA One-way Ticket →
            </KlookLink>
          </div>
        </section>

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What Is the Kansai Area Pass?</h2>
          <p className={styles.bodyText}>
            It is the smallest and cheapest of JR West&apos;s regional passes, and the one most first-time
            Kansai visitors actually need. For 1 to 4 consecutive days it gives unlimited rides on JR West
            ordinary trains — local, Rapid and Special Rapid — inside an area JR West describes as covering{" "}
            <strong>Osaka, Kyoto, Kobe, Nara, Himeji, Wakayama, Otsu, Tsuruga and Iga-Ueno</strong>, and it
            adds the one thing a plain IC card cannot: the Kansai-Airport Express HARUKA, unlimited in
            non-reserved seats and twice in an ordinary-car reserved seat.
          </p>
          <p className={styles.bodyText}>
            One change matters more than the price in 2026. JR West&apos;s own page now states that sales of
            the Kansai Area Pass <strong>ended as of 30 September 2026</strong>, with passes bought before
            that date still valid for their full period. The product has not gone away — it has become the{" "}
            <strong>WEST QR Kansai Area Pass</strong>, the same 1-to-4-day coverage sold as a QR code you
            register online and scan at the gate, at slightly lower prices. If you read an older guide
            quoting ¥2,800 for a day, that is the superseded figure.
          </p>
        </section>

        {/* R04 (4 Dec 2026): the area map, as a table of the lines on JR West's own map image. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Area map</span>
          <h2 className={styles.sectionTitle}>Where can you go on the JR Kansai Area Pass? (map)</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Kansai Airport, Osaka, Kyoto, Nara, Kobe, Himeji and Wakayama are all inside the area, and so are
            Arashiyama, Fushimi Inari, Uji and Universal City for USJ. JR West&apos;s map stops at Himeji in the
            west, Kameoka and Nagahama in the north and Wakayama in the south — Okayama, Kinosaki Onsen and
            Amanohashidate are outside it. From JR Kameoka, the pier for{" "}
            <Link href="/guides/attractions/hozugawa-river-boat-ride">Hozugawa river boat tickets</Link> is 8
            minutes on foot; the boat (¥6,000, not covered by the pass) floats back to Arashiyama in about 2 hours.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Direction / line", "Stations on JR West's map", "Sights it reaches"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {areaRows.map((row, i) =>
                    i === 0 ? (
                      <tr key={row.edge}>
                        <td className={styles.tdProvider}>{row.edge}</td>
                        <td colSpan={2} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.stations}</td>
                      </tr>
                    ) : (
                      <tr key={row.edge}>
                        <td className={styles.tdProvider}>{row.edge}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.stations}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.sights}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} — official source:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR Kansai Area Pass
            </a>{" "}
            (area map at the top of the page). Stations are the ones JR West marks on that simplified map; for a
            smaller station, check the line it sits on against the official map.
          </p>
        </section>

        {/* Airport use */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>From the airport</span>
          <h2 className={styles.sectionTitle}>How do you use the Kansai Area Pass on the Haruka from Kansai Airport?</h2>
          <p className={styles.bodyText}>
            Scan the QR code at the JR gate and board any HARUKA: non-reserved seats between Kansai Airport and
            Tennoji, Shin-Osaka and Kyoto are unlimited, and an ordinary-car reserved seat is included twice (the
            Green Car is extra).
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem" }}>What if you need the shinkansen?</h3>
          <p className={styles.bodyText}>
            No. JR West states the pass &quot;cannot be used on the Shinkansen, even if you pay an additional
            fare&quot;. Buy the shinkansen leg as a separate ticket.
          </p>
          <p className={styles.bodyText}>
            On arrival day, press &quot;Use ticket&quot; (after 04:00), scan the QR code at the JR gate at Kansai
            Airport and board the HARUKA to <strong>Tennoji</strong>, <strong>Shin-Osaka</strong> or{" "}
            <strong>Kyoto</strong>. Shin-Osaka to Kyoto by bullet train is a separate ticket even on a day the
            pass is valid (every way from{" "}
            <Link href="/guides/transport/osaka-to-kyoto" style={{ color: "var(--red)", fontWeight: 600 }}>Osaka to Kyoto</Link>,
            with fares, is compared separately); if a shinkansen leg to Hiroshima is in the plan, the{" "}
            <Link href="/guides/transport/kansai-hiroshima-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR Kansai-Hiroshima Area Pass
            </Link>{" "}
            (¥17,000, 5 days) is the one that includes it — the line between the two passes is Hiroshima.
          </p>
          <p className={styles.bodyText}>
            The two reserved seats are what you want on the day you are carrying cases. JR West states they are
            booked on the WEST-QR website from 30 days before boarding, and cannot be booked on the train, at
            ticket machines or at ticket counters — so book them before you fly. Checked {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            For Namba and the Dotonbori side of Osaka, the HARUKA does not help — that is the Nankai, which
            the pass does not cover. Our{" "}
            <Link href="/guides/transport/haruka-vs-nankai-rapit" style={{ color: "var(--red)", fontWeight: 600 }}>
              Haruka vs Nankai Rapi:t comparison
            </Link>{" "}
            sets the two routes against each other by destination rather than by fare, and the broader{" "}
            <Link href="/guides/transport/osaka-airport-transfer" style={{ color: "var(--red)", fontWeight: 600 }}>
              Osaka airport transfer guide
            </Link>{" "}
            covers Itami as well. In short: your hotel decides whether this pass is the right airport ticket
            at all.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Kansai Area Pass with the Haruka →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Haruka One-way Ticket →
            </KlookLink>
          </div>
        </section>

        {/* R04 (4 Dec 2026): Kansai Thru Pass status, read off Surutto KANSAI. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Kansai Thru Pass</span>
          <h2 className={styles.sectionTitle}>Is the Kansai Thru Pass still sold in 2026?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            No. Surutto KANSAI announced on 22 February 2024 that the KANSAI THRU PASS ended with its fiscal 2023
            sales; the private-railway pass on sale now is the KANSAI RAILWAY PASS LITE at ¥5,200 for 2 days and
            ¥6,500 for 3 days (adult, online only, sold 1 October 2026 to 31 March 2027). Neither covers JR, so
            for the HARUKA from Kansai Airport the JR Kansai Area Pass is the pass to buy — and it is still on
            sale: only its paper version ended, on 30 September 2026.
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The Thru Pass&apos;s last price (¥4,480 for 2 days), how the LITE differs and the private-railway
            alternatives are on our{" "}
            <Link href="/guides/transport/kansai-thru-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kansai Thru Pass
            </Link>{" "}
            page.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Sales status", "Price (adult)", "What it covers"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {thruRows.map((row, i) =>
                    i === 0 ? (
                      <tr key={row.pass}>
                        <td className={styles.tdProvider}>{row.pass}</td>
                        <td colSpan={3} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.status}</td>
                      </tr>
                    ) : (
                      <tr key={row.pass}>
                        <td className={styles.tdProvider}>{row.pass}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
                        <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} — official sources:{" "}
            <a href={THRU_END_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              Surutto KANSAI release, 22 February 2024 (KANSAI THRU PASS sales end)
            </a>
            ,{" "}
            <a href={KRP_LITE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              Surutto KANSAI, KANSAI RAILWAY PASS LITE
            </a>{" "}
            and{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR Kansai Area Pass
            </a>
            . The LITE pass runs on consecutive days and must be started by 31 March 2027.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              JR Kansai Area Pass on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Comparison table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare</span>
          <h2 className={styles.sectionTitle}>Which other Kansai pass could replace the Kansai Area Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For a Kansai-only trip that uses JR and the HARUKA, the Kansai Area Pass is the one to buy. The
            Kintetsu Rail Pass is for Nara on the Kintetsu, the Kansai-Hiroshima Area Pass is for a shinkansen
            leg west, and the KANSAI ONE PASS is an IC card, not a pass.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "Price (adult)", "What it covers", "When to pick it"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.pick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} for JR West&apos;s Kansai Area, HARUKA One-way, Kansai Mini and
            Kansai-Hiroshima Area Pass pages (westjr.co.jp) and the KANSAI ONE PASS notice;
            Kintetsu (kintetsu.co.jp/foreign/english/ticket/) on {R04_CHECKED}; the nationwide pass
            off japanrailpass.net and the OSAKA AMAZING PASS off its official site on {PREV_CHECKED}. If Nara is your main day out,
            our{" "}
            <Link href="/guides/transport/kintetsu-rail-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              Kintetsu Rail Pass guide
            </Link>{" "}
            works out when the Kintetsu pass beats singles; for a day inside Osaka, the{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              Osaka Amazing Pass
            </Link>{" "}
            guide covers the city pass the Kansai Area Pass does not replace. For Kinosaki Onsen, the Kansai Area
            Pass cannot be used on the Konotori limited express; our{" "}
            <Link href="/guides/attractions/kinosaki-onsen-day-trip" style={{ color: "var(--text)", fontWeight: 600 }}>
              Kinosaki Onsen day trip guide
            </Link>{" "}
            has the Konotori times from Osaka. The HARUKA One-way Ticket is the discounted single for foreign passport holders entering
            as temporary visitors; the fares shown apply to tickets sold from 1 November 2026, when JR West
            raised them — the Kyoto single now equals the 1-day pass. For the nationwide pass break-even, see
            our{" "}
            <Link href="/guides/transport/jr-pass-guide" style={{ color: "var(--text)", fontWeight: 600 }}>
              JR Pass guide
            </Link>
            ; for a loop that starts in Tokyo and reaches Kansai through Kanazawa, the 7-day{" "}
            <Link href="/guides/transport/hokuriku-arch-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              Hokuriku Arch Pass
            </Link>{" "}
            covers the Thunderbird and the HARUKA as well as the Hokuriku Shinkansen; for a week from Kansai up to
            Kanazawa and back, the{" "}
            <Link href="/guides/transport/kansai-hokuriku-area-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              Kansai-Hokuriku Area Pass
            </Link>{" "}
            (¥19,000, 7 days) adds the Thunderbird and the Hokuriku Shinkansen to the HARUKA; for Hiroshima, which no Kansai pass reaches, the{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" style={{ color: "var(--text)", fontWeight: 600 }}>
              Osaka to Hiroshima Shinkansen guide
            </Link>{" "}
            compares the JR West Kansai-Hiroshima Area Pass with single tickets. ICOCA &amp; HARUKA is left out: JR West&apos;s current English pages did not show a price for it
            on the check date.
          </p>
        </section>

        {/* Is the pass worth it — judgement table, with the CTA directly after */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Is the pass worth it?</span>
          <h2 className={styles.sectionTitle}>Which airport ticket is cheaper: the pass or the HARUKA One-way Ticket?</h2>
          <p className={styles.bodyText}>
            Yes if you fly into Kansai Airport and travel between Kyoto and Osaka by JR; no if you stay in one
            city on the subway. On the 1-day model (Kansai Airport to Kyoto) the HARUKA single is ¥2,700, the
            same as the 1-day pass; on the 3-day model (in to Kyoto, out of Osaka) the two singles come to
            ¥4,600 against ¥5,500 for the 3-day pass, so ¥900 of JR hops in between pays it back.
          </p>
          <div className={styles.tableWrap} style={{ marginBottom: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Trip", "HARUKA One-way singles", "Pass for the same days", "Result"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Bottom line</td>
                    <td colSpan={3} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>
                      Buy the pass for a Kyoto arrival or when both airport runs fall inside it; skip it if the
                      airport run to Tennoji or Osaka is your only JR ride
                    </td>
                  </tr>
                  {breakEvenRows.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider}>{row.trip}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.singles}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} — official sources:{" "}
            <a href={HARUKA_OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              JR West, WEST QR HARUKA One-way Ticket
            </a>{" "}
            (adult fares for tickets sold from 1 November 2026) and{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              WEST QR Kansai Area Pass
            </a>
            . The single is one-way, so a round trip is two singles, and the pass covers the return only if
            both airport runs fall inside its consecutive days. The ordinary fares for the Kyoto–Osaka,
            Kyoto–Nara and Osaka–Himeji hops that make up the rest are in the itinerary table near the top of
            this page.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              The pass pays — check the Kansai Area Pass →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              The single wins — check the Haruka ticket →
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
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Two things to settle on the listing rather than here, because neither is a published fare: which
            version of the pass is being sold for your travel date — the QR code or an exchange order you
            collect in Japan — and the cancellation terms, which matter because the pass is tied to
            consecutive dates you nominate. Vouchers are typically sold with a redemption window rather than a
            fixed date, so check that window against your flight before you buy.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check the Kansai Area Pass →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Compare a Single Haruka Ticket →
            </KlookLink>
          </div>
        </section>

        {/* Break-even itineraries */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Break-even</span>
          <h2 className={styles.sectionTitle}>Which Itineraries Pay the Pass Back?</h2>
          <p className={styles.bodyText}>
            The honest comparator for a visitor is not the standard fare but the discounted{" "}
            <strong>HARUKA One-way Ticket</strong>, which is the cheapest legitimate airport single JR West
            sells to foreign passport holders. For tickets sold from <strong>1 November 2026</strong> that is
            ¥1,600 to Tennoji, ¥1,900 to Osaka or Shin-Osaka, ¥2,700 to Kyoto, ¥2,300 to Kobe and ¥2,200 to
            Nara. Those are the numbers the pass has to beat.
          </p>
          <p className={styles.bodyText}>
            <strong>A Kyoto arrival, 1-day pass ({QR_1_DAY}).</strong> The Kyoto single is ¥2,700 — the pass
            price exactly. You pay nothing extra for the airport run and every JR ride that day, including a
            Kyoto–Nara or Kyoto–Osaka hop, rides free on top.
          </p>
          <p className={styles.bodyText}>
            <strong>Four days across Kansai, 4-day pass ({QR_4_DAY}).</strong> Fly into Kansai and out of it:
            Kyoto in at ¥2,700 and Osaka out at ¥1,900 is ¥4,600 of the {QR_4_DAY} spent on
            the two airport legs alone. The remaining ¥2,100 has to come from four days of intercity hops —
            Kyoto to Nara, Osaka to Kobe, Osaka to Himeji — which it comfortably does if you use JR for them.
            It does <em>not</em> if those days are spent inside one city on the subway, because none of that is
            on the pass. For an Osaka-only day, the{" "}
            <Link href="/guides/transport/osaka-metro-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              Osaka Metro Pass (the Enjoy Eco Card)
            </Link>{" "}
            covers the subway and city buses for one calendar day instead, and the ¥3,500{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              Osaka Amazing Pass
            </Link>{" "}
            adds about 40 free admissions once the day has more than ¥2,680 of them. On a five-day trip with one Osaka
            day, the 3-day pass for the last three days beats the 4-day one — the day-by-day sums are in the{" "}
            <Link href="/guides/attractions/kansai-5-day-itinerary">Kansai 5 day itinerary</Link>.
          </p>
          <p className={styles.bodyText}>
            <strong>Where it fails.</strong> A trip with a gap day in the middle of the pass window, or one
            that reaches Nara on the Kintetsu and Arashiyama on the Hankyu, or one that includes a shinkansen
            leg to Tokyo. In all three the arithmetic is lost before you start. Fares checked {CHECKED}.
            If you only want one day out, a{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka">Kyoto and Nara day tour from Osaka</Link>{" "}
            includes the coach, so no rail pass is needed for that day.
          </p>
        </section>

        {/* Kansai One Pass — a different product people search alongside this one */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Not the same product</span>
          <h2 className={styles.sectionTitle}>Kansai Area Pass vs Kansai One Pass: was the One Pass discontinued?</h2>
          <p className={styles.bodyText}>
            Yes — sales are being wound down, and it was never a JR rail pass like the Kansai Area Pass. KANSAI ONE PASS is a
            rechargeable transit IC card for visitors. In a joint notice dated 23 December 2024, JR West, Hankyu,
            Kintetsu, Keihan, Nankai, Hanshin, Osaka Metro, Osaka City Bus and the Kyoto and Kobe municipal
            transport bureaus said each operator would stop selling it from 1 November 2025 once its stock ran
            out, with all sales due to end by the end of fiscal 2026 (March 2027).
          </p>
          <p className={styles.bodyText}>
            The same notice says cards already bought keep working as a rechargeable IC card, while the shop and
            attraction perks end with fiscal 2026. It names no replacement card; the reason it gives is the spread
            of KANSAI MaaS e-tickets for visitors. The card was never a substitute for the Kansai Area Pass: an IC
            card pays each fare, the pass replaces them. For pay-as-you-go, an ICOCA does the same job. How it
            compares with the old Thru Pass is set out under{" "}
            <Link href="/guides/transport/kansai-thru-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kansai One Pass vs Thru Pass
            </Link>
            .
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CHECKED_ISO} — official source:{" "}
            <a href={KOP_NOTICE_URL} target="_blank" rel="noopener" style={{ color: "var(--text)" }}>
              joint notice of 23 December 2024 (JR West, Hankyu, Kintetsu, Keihan, Nankai, Hanshin, Osaka Metro and
              others), on hanshin.co.jp
            </a>
            .
          </p>
        </section>

        {/* R04 (4 Dec 2026): Next step after where-to-buy — the WEST QR pass needs a phone online
            at every gate, so data (Simbye 25% / Klook eSIM 20%) is the next booking. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Next step</span>
          <h2 className={styles.sectionTitle}>What should you book after the Kansai Area Pass?</h2>
          <p className={styles.bodyText}>
            Mobile data, before you land: JR West states a smartphone with an internet connection is required to
            use the WEST-QR ticket, and you press &quot;Use ticket&quot; and show the QR code at the gate at
            Kansai Airport.
          </p>
        </section>
        <BookingEsimCard lead="The WEST QR pass is shown on your phone at every JR gate, so set up data before the flight." />
        <KlookTripPrep
          label="Book on the same trip"
          heading="What to Book Alongside the Kansai Area Pass"
          intro="The pass moves you between cities; the rest of the trip is a bed near the JR lines it covers, a guided day to Nara or Himeji, and data for the QR code. No prices are quoted — open each listing for the current figure."
          items={lowerPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            For a week reaching Tottori and Matsue, the <Link href="/guides/transport/kansai-sanin-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai-San&apos;in Area Pass</Link> guide the seven-day pass to Tottori and Matsue.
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
          heading="The Two Kansai Rail Passes Side by Side"
          intro="Both listings are the JR West products described above, sold with an English checkout. The Area Pass includes the Haruka; the Mini Pass is cheaper and does not. Open a listing for the current price on your dates."
          tours={[jrKansaiAreaPass3276, jrKansaiMiniPass]}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 13 Nov 2026: the Sea of Japan onsen town, inside the WIDE pass. */}
            <Link href="/guides/attractions/kinosaki-onsen-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kinosaki Onsen Day Trip (2026): From Osaka, Bath Pass and Ryokan</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 6 Nov 2026: the Kii Mountains pilgrimage road, as a day from Osaka or a two-day walk. */}
            <Link href="/guides/attractions/kumano-kodo-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kumano Kodo Tour (2026): Day Trips, the Nakahechi and How Far You Walk</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 6 Nov 2026: the sandbar and the Ine boathouses as a day out. */}
            <Link href="/guides/attractions/amanohashidate-ine-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Amanohashidate &amp; Ine Day Trip from Kyoto: Tour vs DIY (2026)</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 5 Nov 2026: west of the pass area, for a longer loop. */}
            <Link href="/guides/attractions/hiroshima-peace-memorial-tours" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hiroshima Peace Memorial Tour: Guides, Museum &amp; Tickets</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 4 Nov 2026: the rail pass guide for this route. */}
            <Link href="/guides/transport/kintetsu-rail-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kintetsu Rail Pass 2026: 1, 2, 5-Day Prices & Is It Worth It</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 30 Oct 2026: the itinerary this pass is usually bought for, with the three-day break-even worked through. */}
            <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Kyoto 3 Day Itinerary (2026): Day by Day &amp; Bookings</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 3 Nov 2026 (jtk-20261103-06): two JR day trips the pass covers end to end. */}
            <Link href="/guides/attractions/himeji-castle-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V9l3-2 4 2 4-2 3 2v12" />
                  <path d="M10 21v-5h4v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Himeji Castle Day Trip (2026): ¥2,500 Admission and Times</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto and Nara Day Tour From Osaka (2026): Which to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kobe-day-trip-from-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kobe Day Trip from Osaka (2026): Routes, the Beef and What Fits in a Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/haruka-vs-nankai-rapit" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Haruka vs Nankai Rapi:t (2026): Best Train from Kansai Airport</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/osaka-airport-transfer" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 16l20-6-7 10-3-4z" />
                  <path d="M12 16l-1 5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Airport Transfer: KIX to Osaka &amp; Itami to City</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/kyoto-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="12" rx="2" />
                  <path d="M3 11h18M7 21l1.5-4M17 21l-1.5-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Transportation (2026): Routes to Each Sight &amp; Fares</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/osaka-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Getting Around Osaka (2026): Subway, Trains &amp; IC Cards Explained</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/jr-pass-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Pass Guide 2026: Prices, Is It Worth It and How to Buy</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/osaka-metro-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 9h18" />
                  <circle cx="8" cy="14.5" r="1.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Metro Pass vs Enjoy Eco Card (2026): Which to Buy?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/osaka-attractions-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Amazing Pass 2026: Price, Free Attractions & Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/nara-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Nara Day Trip from Kyoto or Osaka: Route, Times & Costs 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/hiroshima-miyajima-day-trip" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18h18M6 18V9l6-5 6 5v9" />
                  <path d="M9 18v-5h6v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hiroshima and Miyajima Day Trip (2026): Is One Day Enough?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/things-to-do-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Things to Do in Osaka (2026): Where the Pass Pays and Where It Doesn&apos;t</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                  <path d="M13 6v2M13 11v2M13 16v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>More Things to Do in Japan →</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Turn the airport run into the whole region</h2>
            <p className={styles.ctaBannerDesc}>
              One to four days of JR West trains around Osaka, Kyoto, Kobe, Nara and Himeji, with the Haruka
              from Kansai Airport included. If the airport run is your only JR ride, buy the single instead.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={KANSAI_PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the Kansai Area Pass →
              </KlookLink>
              <KlookLink href={HARUKA_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View Haruka Tickets →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
