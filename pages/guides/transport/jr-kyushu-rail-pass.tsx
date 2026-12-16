import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  fukuokaStayAreas,
  klookEsim,
  jrKyushuPassTripPrep,
  jrKyushuRailPass,
  jrKyushuSameDayCards,
  yufuinBeppuNoMoriTour,
  nagasakiSmallGroupDayTour,
} from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";
import HotelStayBlock from "../../../components/HotelStayBlock";
import { agodaCityUrl } from "../../../lib/agoda-links";

/**
 * ---------------------------------------------------------------------------
 * /guides/transport/jr-kyushu-rail-pass — written 15 Nov 2026
 * (task-jtk-20261115-02)
 *
 * Next to its neighbours:
 *  - jr-pass-guide answers "is the nationwide pass worth it";
 *  - kyushu-5-day-itinerary and fukuoka-2-day-itinerary answer "what to do each day";
 *  - this page answers "which of the three Kyushu-only passes, and does it beat tickets".
 *
 * Sourcing, read on 15 November 2026:
 *
 *   - jrkyushu.co.jp/english/railpass/railpass.html — prices: All Kyushu 3/5/7 days
 *     ¥22,000 / ¥24,000 / ¥26,000 (child ¥11,000 / ¥12,000 / ¥13,000); Northern Kyushu
 *     3/5 days ¥15,000 / ¥17,000 (child ¥7,500 / ¥8,500); Southern Kyushu 3 days ¥12,000
 *     (child ¥6,000). Child 6–11. Consecutive days only. Kyushu Shinkansen: All Kyushu
 *     Hakata–Kagoshima-Chuo, Northern Hakata–Kumamoto only, Southern Kumamoto–
 *     Kagoshima-Chuo only. Nishi Kyushu Shinkansen (Kamome): All and Northern. Sanyo
 *     Shinkansen Hakata–Kokura: none. Free seat reservations: All unlimited, Northern and
 *     Southern up to 6 (online-booking reservations do not count). KRP Option Ticket
 *     ¥1,000 per section, ¥1,500 for D&S trains. Excluded: JR Kyushu buses, Seven Stars,
 *     Aru Ressha, Kanpachi/Ichiroku, subways, other companies. Refund before the first day
 *     with a 10% charge, none after. Eligibility: non-Japanese passport, temporary
 *     visitor, living outside Japan; purchaser only. The page notes different prices on
 *     JR Kyushu's own online booking site; those are not printed here.
 *   - jrkyushu.co.jp/railway/kaitei/pdf/241217_unchinkaitei_guidebook.pdf — JR Kyushu's
 *     guidebook to the 1 April 2025 fare revision. Each discount ticket is printed with
 *     its saving against the undiscounted fare plus reserved-seat charge (normal season),
 *     so the regular one-way fares are price + saving: Hakata–Kagoshima-Chuo ¥11,420 +
 *     ¥530 = ¥11,950 (also ¥11,200 + ¥750); Hakata–Nagasaki ¥4,500 + ¥1,990 = ¥6,490
 *     (also ¥3,850 + ¥2,640, ¥3,400 + ¥3,090); Hakata–Yufuin (Yufuin no Mori) ¥5,600 +
 *     ¥530 = ¥6,130; Hakata–Kumamoto ¥5,310 + ¥530 = ¥5,840 (also ¥3,900–¥4,800 with
 *     ¥1,940–¥1,040); Kumamoto–Kagoshima-Chuo ¥7,440 + ¥530 = ¥7,970.
 *
 * Re-read on 23 November 2026 (task-jtk-20261123-R06):
 *
 *   - railpass.html — same prices, area and seat rules as above; no 2026 revision notice.
 *     The newest revision linked from the page is english/pdf/price_revision2025.pdf
 *     (3 Feb 2025): from 1 April 2025 Northern 3/5 days ¥12,000/¥15,000 → ¥15,000/¥17,000,
 *     All Kyushu 3/5/7 days ¥20,000/¥22,500/¥25,000 → ¥22,000/¥24,000/¥26,000, Southern
 *     3 days ¥10,000 → ¥12,000. Kamome + relay limited express at Takeo-Onsen counts as one
 *     reservation. english/news lists no 2026 rail pass notice; no "20260409" price-revision
 *     PDF was found on jrkyushu.co.jp.
 *   - english/pdf/railpass_guidebook.pdf (dated 2026.4.1) — station/travel agency price vs
 *     JR KYUSHU RAIL PASS Online Booking price: All 3/5/7 days ¥22,000/¥21,000,
 *     ¥24,000/¥23,000, ¥26,000/¥25,000; Northern 3/5 days ¥15,000/¥14,000, ¥17,000/¥16,000;
 *     Southern 3 days ¥12,000/¥11,000. JR Kyushu Mobile Pass (Fukuoka and suburbs) 2 days
 *     ¥3,500. Hisatsu Line Yatsushiro–Yoshimatsu and Yoshimatsu–Hayato suspended (Apr 2026).
 *   - jrkyushu.co.jp/train/kyushu-de-ao/ and the 25 Sep 2026 news release — the 1 October
 *     2026 pass is a separate product, 旅して応援！「九州であおう」乗り放題パス: adult ¥23,000,
 *     child ¥3,000 (child only with an adult), 3 consecutive days, use 1 Oct – 24 Dec 2026
 *     (starts up to 22 Dec), sold 26 Sep – 21 Dec 2026 from 1 month ahead at 5:30 to the day
 *     before, only on JR九州インターネット列車予約. All JR Kyushu lines incl. Kyushu and Nishi
 *     Kyushu Shinkansen, ordinary-car unreserved seats only; all-reserved trains such as the
 *     Yufuin no Mori cannot be boarded on it alone; no Hakata–Kokura, no Hakata–Hakata-Minami.
 *     ¥1,000 per adult pass donated to Kumamoto Prefecture for earthquake recovery.
 *
 * Re-read on 1 December 2026 (task-jtk-20261201-R02):
 *
 *   - railpass.html — All 3/5/7 days ¥22,000/¥24,000/¥26,000 (child ¥11,000/¥12,000/¥13,000),
 *     Northern 3/5 days ¥15,000/¥17,000 (child ¥7,500/¥8,500), Southern 3 days ¥12,000
 *     (child ¥6,000); the only revision notice on the page is still 1 April 2025, and
 *     english/news has no 2026 rail pass item. railpass_guidebook.pdf (2026.4.1) still prints
 *     the online booking prices ¥1,000 lower.
 *   - jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/04/16/20260409_Price_revision_for_the_Japan_Rail_Pass.pdf
 *     — the "1 October 2026 price revision" that ranks for these queries is the JR Group's
 *     nationwide Japan Rail Pass, not the JR Kyushu Rail Pass: ordinary 7/14/21 days
 *     ¥50,000/¥80,000/¥100,000 → ¥53,000/¥84,000/¥105,000 for purchases from 1 Oct 2026
 *     (local time); the JAPAN RAIL PASS Reservation web sales keep the old prices for a while.
 *   - 241217_unchinkaitei_guidebook.pdf p.19 — 2枚きっぷ（指定席）福岡市内～別府・大分 ¥7,600
 *     (¥3,800 per ticket, saving ¥3,110 per ticket), so the regular reserved-seat one-way
 *     fare Hakata–Beppu is ¥6,910.
 *
 * Re-read on 9 December 2026 (task-jtk-20261209-R02):
 *
 *   - railpass.html — All 3/5/7 days ¥22,000/¥24,000/¥26,000 (child ¥11,000/¥12,000/¥13,000),
 *     Northern 3/5 days ¥15,000/¥17,000 (child ¥7,500/¥8,500), Southern 3 days ¥12,000 (child
 *     ¥6,000); revision notice still 1 April 2025. Passport needs the temporary-visitor stamp or seal.
 *   - railpass/howtopurchase_index.html — four ways to buy (Online Booking, overseas travel agency
 *     voucher, in Japan); every route ends at a designated JR Kyushu counter with the passport
 *     (no photo or copy); online buyers also bring the credit card and the QR exchange order;
 *     agency vouchers are valid 3 months from issue; in Japan pay by cash, card or Alipay.
 *   - railpass/how_to_purchase/reception_place.html — pick-up counters: Hakata 7:00–22:00 (counters
 *     2 and 3 by the Central Gate, foreign languages), Fukuoka Airport JR KYUSHU RAIL PASS Exchange
 *     Counter 9:00–17:00 (exchange of vouchers / online bookings only), Kokura, Saga, Nagasaki 7:00–21:00,
 *     Mojiko, Sasebo 7:30–19:00, Beppu 7:00–19:00 (All and Northern only); Oita, Kumamoto 7:00–21:00 (all
 *     three); Kagoshima-Chuo, Miyazaki 7:00–21:00 and Miyazaki Airport (All and Southern only).
 *   - 241217_unchinkaitei_guidebook.pdf — the same price + saving lines as above (Hakata–Kagoshima-Chuo
 *     ¥11,420 ▲¥530; Hakata–Nagasaki ¥4,500 ▲¥1,990; Hakata–Yufuin ¥5,600 ▲¥530).
 *
 * Re-read on 16 December 2026 (task-jtk-20261216-R01):
 *
 *   - railpass.html — same prices (All 3/5/7 days ¥22,000/¥24,000/¥26,000, child ¥11,000/¥12,000/
 *     ¥13,000; Northern 3/5 days ¥15,000/¥17,000, child ¥7,500/¥8,500; Southern 3 days ¥12,000, child
 *     ¥6,000), consecutive days. Northern: "Kumamoto/Misumi and the area north of Oita"; Southern:
 *     "Kumamoto and the area south of Oita"; All "including Shimonoseki". Shinkansen Kokura–Hakata not
 *     covered by any version. Free reservations at Midori-no-madoguchi or reserved-seat machines: All
 *     unlimited, Northern/Southern up to 6 times. KRP Option Ticket on Online Booking: ¥1,000 per section
 *     (Shinkansen, limited express, rapid), ¥1,500 (D&S trains), child half, not counted in the 6.
 *     Refunds: Online Booking purchases by 23:00 on the first day, 10% charge; passes issued at a JR
 *     Kyushu counter until the day before the first day, 10%; none from the first day; overseas agency
 *     vouchers via the agency. Option Ticket not yet received: online before departure, ¥340. Seat tickets
 *     at the counter: until 2 days before ¥340, from the previous day to departure 30% (min ¥340).
 *   - english/news — 2024.3.1 "Announcement: the Discontinuation of JR-KYUSHU RAIL PASS (FUKUOKA WIDE)":
 *     sales ended after 31 March 2024.
 *   - english/railpass/mobilepass.html — what is sold for that area now: JR KYUSHU MOBILE PASS, FUKUOKA
 *     WIDE Area, 2 days adult ¥3,500 / child ¥1,750, area "including Mojiko"; unreserved seats on local
 *     trains and limited expresses only (Sonic to Yukuhashi, Relay Kamome / Midori / Huis Ten Bosch /
 *     Kasasagi to Tosu, Yufu to Kurume); no Kyushu Shinkansen Hakata–Kurume, no Sanyo Shinkansen
 *     Kokura–Hakata; sold by LINKTIVITY and the my route app; refund before activation only, ¥440.
 *     (english/widepass/ now returns 404.)
 *   - english/pdf/260728_kumamotoearthquake.pdf — fee-free refunds for passes valid 28 Jul – 18 Sep 2026
 *     only; expired, so not printed.
 *
 * Nothing here is first-hand, and no Klook price appears.
 * ---------------------------------------------------------------------------
 */

const CHECKED_ISO = "2026-12-16";
const CHECKED = checkedLabel(CHECKED_ISO);
const OFFICIAL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const GUIDEBOOK = "https://www.jrkyushu.co.jp/english/pdf/railpass_guidebook.pdf";
const REVISION_2025 = "https://www.jrkyushu.co.jp/english/pdf/price_revision2025.pdf";
const AOU_PASS = "https://www.jrkyushu.co.jp/train/kyushu-de-ao/";
const FARE_SOURCE = "https://www.jrkyushu.co.jp/railway/kaitei/pdf/241217_unchinkaitei_guidebook.pdf";

const JR_PASS_REVISION = "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/04/16/20260409_Price_revision_for_the_Japan_Rail_Pass.pdf";

const TITLE = "JR Kyushu Rail Pass 2026: All, Northern & Southern Prices";
const DESCRIPTION =
  "JR Kyushu Rail Pass 2026: All Kyushu ¥22,000–¥26,000 for 3/5/7 days, Northern Kyushu pass ¥15,000/¥17,000, Southern ¥12,000. Which to buy, is it worth it?";

/**
 * Table 1 — type × 3 / 5 / 7 days × adult / child, JR Kyushu's own list. First row is the conclusion.
 * Cells are "adult / child"; "—" where JR Kyushu does not sell that length.
 */
const priceRows = [
  {
    pass: "Verdict: Hakata ⇄ Kagoshima-Chuo = All Kyushu; Fukuoka, Beppu, Yufuin, Nagasaki = Northern Kyushu pass",
    d3: "All ¥22,000 · Northern ¥15,000",
    d5: "All ¥24,000 · Northern ¥17,000",
    d7: "All ¥26,000",
    online: "¥1,000 less on JR Kyushu's online booking",
  },
  {
    pass: "All Kyushu Rail Pass",
    d3: "¥22,000 / ¥11,000",
    d5: "¥24,000 / ¥12,000",
    d7: "¥26,000 / ¥13,000",
    online: "¥21,000 / ¥23,000 / ¥25,000",
  },
  {
    pass: "Northern Kyushu Rail Pass",
    d3: "¥15,000 / ¥7,500",
    d5: "¥17,000 / ¥8,500",
    d7: "—",
    online: "¥14,000 / ¥16,000",
  },
  {
    pass: "Southern Kyushu Rail Pass",
    d3: "¥12,000 / ¥6,000",
    d5: "—",
    d7: "—",
    online: "¥11,000",
  },
];

/** Table 1b — what each pass's area is. */
const areaRows = [
  { pass: "All Kyushu", area: "Every JR Kyushu line, including Shimonoseki; the whole Kyushu Shinkansen Hakata–Kagoshima-Chuo and the Nishi-Kyushu Shinkansen to Nagasaki" },
  { pass: "Northern Kyushu", area: "Fukuoka, Saga, Nagasaki, Oita (Yufuin, Beppu) and Kumamoto; Kyushu Shinkansen Hakata–Kumamoto only, Nishi-Kyushu Shinkansen included" },
  { pass: "Southern Kyushu", area: "Kumamoto, Oita, Miyazaki and Kagoshima south of Kumamoto and Oita; Kyushu Shinkansen Kumamoto–Kagoshima-Chuo only" },
];

/** Table 1c — one-way regular fare × number of rides against the pass. First row is the conclusion. */
const breakEvenRows = [
  {
    trip: "Verdict: one long return pays only for All Kyushu (Kagoshima); the Northern pass needs two returns",
    fare: "—",
    rides: "—",
    total: "—",
    pass: "—",
    result: "Nagasaki + Yufuin returns: pass saves ¥10,240",
  },
  { trip: "Hakata ⇄ Kagoshima-Chuo (Kyushu Shinkansen)", fare: "¥11,950", rides: "× 2", total: "¥23,900", pass: "All Kyushu 3 days ¥22,000", result: "✓ Pass saves ¥1,900" },
  { trip: "Hakata ⇄ Nagasaki (Relay Kamome + Nishi-Kyushu Shinkansen)", fare: "¥6,490", rides: "× 2", total: "¥12,980", pass: "Northern 3 days ¥15,000", result: "✗ Tickets ¥2,020 cheaper" },
  { trip: "Hakata ⇄ Yufuin (Yufuin no Mori)", fare: "¥6,130", rides: "× 2", total: "¥12,260", pass: "Northern 3 days ¥15,000", result: "✗ Tickets ¥2,740 cheaper" },
  { trip: "Hakata ⇄ Nagasaki and Hakata ⇄ Yufuin", fare: "¥6,490 + ¥6,130", rides: "× 2 each", total: "¥25,240", pass: "Northern 3 days ¥15,000", result: "✓ Pass saves ¥10,240" },
];

/** Table — where the pass is exchanged or bought in Kyushu. First row is the conclusion. */
const exchangeRows = [
  { place: "Verdict: flying into Fukuoka, exchange at the airport or Hakata", all: "✓", north: "✓", south: "✗", hours: "Fukuoka Airport 9:00–17:00 · Hakata 7:00–22:00" },
  { place: "Hakata (counters 2 and 3 by the Central Gate, foreign languages)", all: "✓", north: "✓", south: "✗", hours: "7:00–22:00" },
  { place: "Fukuoka Airport JR KYUSHU RAIL PASS Exchange Counter (exchange only)", all: "✓", north: "✓", south: "✗", hours: "9:00–17:00" },
  { place: "Kokura, Saga, Nagasaki", all: "✓", north: "✓", south: "✗", hours: "7:00–21:00" },
  { place: "Mojiko, Sasebo", all: "✓", north: "✓", south: "✗", hours: "7:30–19:00" },
  { place: "Beppu", all: "✓", north: "✓", south: "✗", hours: "7:00–19:00" },
  { place: "Oita, Kumamoto", all: "✓", north: "✓", south: "✓", hours: "7:00–21:00" },
  { place: "Kagoshima-Chuo, Miyazaki", all: "✓", north: "✗", south: "✓", hours: "7:00–21:00" },
  { place: "Miyazaki Airport", all: "✓", north: "✗", south: "✓", hours: "10:00–12:10, 12:50–17:30" },
];

const RECEPTION = "https://www.jrkyushu.co.jp/english/railpass/how_to_purchase/reception_place.html";
const HOW_TO_BUY = "https://www.jrkyushu.co.jp/english/railpass/howtopurchase_index.html";

/** Table — what changed. First row is the conclusion. */
const changeRows = [
  { pass: "1 Oct 2026: JR Kyushu Rail Pass unchanged", before: "—", after: "Same prices since 1 April 2025", change: "Only the nationwide JR Pass rose (7 days ¥50,000 → ¥53,000)" },
  { pass: "Northern Kyushu 3 days", before: "¥12,000", after: "¥15,000", change: "+¥3,000" },
  { pass: "Northern Kyushu 5 days", before: "¥15,000", after: "¥17,000", change: "+¥2,000" },
  { pass: "All Kyushu 3 days", before: "¥20,000", after: "¥22,000", change: "+¥2,000" },
  { pass: "All Kyushu 5 days", before: "¥22,500", after: "¥24,000", change: "+¥1,500" },
  { pass: "All Kyushu 7 days", before: "¥25,000", after: "¥26,000", change: "+¥1,000" },
  { pass: "Southern Kyushu 3 days", before: "¥10,000", after: "¥12,000", change: "+¥2,000" },
];

/** Table — the 1 October 2026 pass against the 3-day All Kyushu pass. First row is the conclusion. */
const aouRows = [
  {
    item: "Verdict",
    aou: "Cheaper only with children: 1 adult + 1 child ¥26,000",
    krp: "Cheaper for adults (¥22,000 each), and the only one with free reserved seats; 1 adult + 1 child ¥33,000",
  },
  { item: "Adult / child", aou: "¥23,000 / ¥3,000 (child only with an adult)", krp: "¥22,000 / ¥11,000 (online booking ¥21,000)" },
  { item: "Days", aou: "3 consecutive days, used 1 Oct – 24 Dec 2026", krp: "3 consecutive days, all year" },
  { item: "Trains", aou: "All JR Kyushu lines incl. Kyushu and Nishi-Kyushu Shinkansen", krp: "All JR Kyushu lines incl. Kyushu and Nishi-Kyushu Shinkansen" },
  { item: "Seats", aou: "Unreserved ordinary cars only", krp: "Unreserved, plus unlimited free reserved seats" },
  { item: "Yufuin no Mori", aou: "✗ All-reserved train: needs a separate reserved-seat express ticket", krp: "✓ Free reserved seat" },
  { item: "Where sold", aou: "JR Kyushu Internet Train Reservation only, until 21 Dec 2026", krp: "Overseas agencies, JR Kyushu Rail Pass Online Booking, JR Kyushu stations" },
];

/** Table — free reserved seats. First row is the conclusion. */
const seatRows = [
  { pass: "All Kyushu", free: "Unlimited", after: "—", yufuin: "✓ Reserve as often as you like" },
  { pass: "Northern Kyushu", free: "Up to 6", after: "Express ticket per train", yufuin: "✓ Each Yufuin no Mori seat uses 1 of the 6" },
  { pass: "Southern Kyushu", free: "Up to 6", after: "Express ticket per train", yufuin: "✗ Not covered" },
  { pass: "Seats booked ahead on JR Kyushu Rail Pass Online Booking", free: "Not counted in the 6", after: "¥1,000 per section (¥1,500 on design & story trains)", yufuin: "Paid KRP Option Ticket" },
];

const MOBILE_PASS = "https://www.jrkyushu.co.jp/english/railpass/mobilepass.html";
const NEWS = "https://www.jrkyushu.co.jp/english/news/";

/** Table — which pass to buy, the four that rank for "kyushu rail pass". First row is the conclusion. */
const chooseRows = [
  {
    pass: "Verdict",
    price: "Northern ¥15,000 (3 days) for Fukuoka, Yufuin, Beppu, Nagasaki",
    days: "3 or 5",
    ends: "All Kyushu only if Kagoshima-Chuo or Miyazaki is on the route",
    seats: "6 free seats cover most 3-day trips",
    fits: "Fukuoka Wide is no longer sold; for 2 days round Fukuoka it is now the ¥3,500 Mobile Pass",
  },
  {
    pass: "All Kyushu Rail Pass",
    price: "¥22,000 / ¥24,000 / ¥26,000",
    days: "3 / 5 / 7 consecutive",
    ends: "Shimonoseki, Kagoshima-Chuo, Miyazaki, Nagasaki; Kyushu Shinkansen Hakata–Kagoshima-Chuo",
    seats: "Unlimited",
    fits: "Hakata ⇄ Kagoshima-Chuo, or a week round Kyushu",
  },
  {
    pass: "Northern Kyushu Rail Pass",
    price: "¥15,000 / ¥17,000",
    days: "3 / 5 consecutive",
    ends: "Kumamoto / Misumi in the south, Oita in the east, Nagasaki and Sasebo in the west; Kyushu Shinkansen Hakata–Kumamoto",
    seats: "Up to 6",
    fits: "Fukuoka with Nagasaki, Yufuin, Beppu or Kumamoto",
  },
  {
    pass: "Southern Kyushu Rail Pass",
    price: "¥12,000",
    days: "3 consecutive",
    ends: "Kumamoto and Oita in the north, Kagoshima-Chuo and Miyazaki; Kyushu Shinkansen Kumamoto–Kagoshima-Chuo",
    seats: "Up to 6",
    fits: "Kumamoto, Kagoshima and Miyazaki without Hakata",
  },
  {
    pass: "JR Kyushu Rail Pass (Fukuoka Wide) → JR Kyushu Mobile Pass, Fukuoka Wide Area",
    price: "Rail pass discontinued 31 Mar 2024; Mobile Pass ¥3,500",
    days: "2 consecutive",
    ends: "Mojiko; limited expresses as far as Yukuhashi, Tosu and Kurume; no shinkansen",
    seats: "None: unreserved seats only",
    fits: "Day trips round Fukuoka (Kokura, Mojiko) by local train or unreserved express",
  },
];

/** Table — seat reservations and refunds. First row is the conclusion. */
const seatRefundRows = [
  {
    item: "Verdict",
    where: "Reserve at a JR Kyushu ticket office or seat machine",
    cost: "Free",
    limit: "Refund the pass only before you start it: 10% charge",
  },
  {
    item: "Seat reservation in Kyushu",
    where: "Midori-no-madoguchi ticket office or reserved-seat ticket machine",
    cost: "Free",
    limit: "All Kyushu unlimited; Northern and Southern up to 6, then an express ticket per train",
  },
  {
    item: "Seat booked ahead online (KRP Option Ticket)",
    where: "JR KYUSHU RAIL PASS Online Booking",
    cost: "¥1,000 per section (shinkansen, limited express, rapid); ¥1,500 on D&S sightseeing trains; children half",
    limit: "Not counted in the 6; limited seats per train",
  },
  {
    item: "Pass bought on Online Booking",
    where: "Refund on Online Booking",
    cost: "10% of the price",
    limit: "By 23:00 on the first day of use",
  },
  {
    item: "Pass issued at a JR Kyushu counter",
    where: "The issuing counter",
    cost: "10% of the price",
    limit: "Until the day before the first day; no refund from the first day",
  },
  {
    item: "Overseas agency voucher (e.g. Klook)",
    where: "The agency you bought from",
    cost: "The agency's terms",
    limit: "JR Kyushu does not refund these",
  },
  {
    item: "Online seat not yet collected",
    where: "Online Booking",
    cost: "¥340",
    limit: "Before the train departs",
  },
  {
    item: "Seat ticket already collected",
    where: "Midori-no-madoguchi",
    cost: "¥340 until 2 days before; 30% (min ¥340) from the day before",
    limit: "Before the train departs",
  },
];

/** Table 2 — JR Kyushu's regular one-way fares, the pass's competition. */
const fareRows = [
  { route: "Hakata → Kagoshima-Chuo (Kyushu Shinkansen)", regular: "¥11,950", ret: "¥23,900", online: "¥11,200 (Kyushu Net Hayatoku 7)" },
  { route: "Hakata → Nagasaki (Relay Kamome + Kamome)", regular: "¥6,490", ret: "¥12,980", online: "¥3,400 (Watashitachi mo Kamome Hayatoku 7)" },
  { route: "Hakata → Yufuin (Yufuin no Mori)", regular: "¥6,130", ret: "¥12,260", online: "¥5,600 (Kyushu Net Kippu)" },
  { route: "Hakata → Beppu (Sonic)", regular: "¥6,910", ret: "¥13,820", online: "¥3,800 (2-mai Kippu, per ticket of a 2-ticket set)" },
  { route: "Hakata → Kumamoto (Kyushu Shinkansen)", regular: "¥5,840", ret: "¥11,680", online: "¥3,900–¥4,800 (Kyushu Net Hayatoku 7)" },
  { route: "Kumamoto → Kagoshima-Chuo (Kyushu Shinkansen)", regular: "¥7,970", ret: "¥15,940", online: "¥7,440 (Kyushu Net Kippu)" },
];

/** Table 3 — break-even on the trips people actually plan. First row is the conclusion. */
const worthRows = [
  {
    plan: "Verdict: Hakata → Yufuin → Beppu → Hakata plus a Nagasaki return, in 3 days",
    tickets: "¥26,020",
    pass: "Northern 3-day ¥15,000",
    verdict: "✓ Pass saves ¥11,020",
  },
  {
    plan: "Hakata → Yufuin (Yufuin no Mori), Beppu → Hakata (Sonic); Yufuin–Beppu by bus",
    tickets: "¥13,040",
    pass: "Northern 3-day ¥15,000",
    verdict: "✗ Tickets win by ¥1,960",
  },
  {
    plan: "Hakata ⇄ Nagasaki and Hakata ⇄ Yufuin within 3–5 days",
    tickets: "¥25,240",
    pass: "Northern 3-day ¥15,000 (5-day ¥17,000)",
    verdict: "✓ Pass saves ¥8,240 or more",
  },
  {
    plan: "Hakata ⇄ Kagoshima-Chuo return",
    tickets: "¥23,900",
    pass: "All Kyushu 3-day ¥22,000",
    verdict: "✓ Pass saves ¥1,900",
  },
  {
    plan: "A week: Nagasaki, Yufuin and Kagoshima returns from Hakata",
    tickets: "¥49,140",
    pass: "All Kyushu 7-day ¥26,000",
    verdict: "✓ Pass saves ¥23,140",
  },
  {
    plan: "Kumamoto ⇄ Kagoshima-Chuo return",
    tickets: "¥15,940",
    pass: "Southern 3-day ¥12,000",
    verdict: "✓ Pass saves ¥3,940",
  },
  {
    plan: "Hakata ⇄ Nagasaki return only",
    tickets: "¥12,980",
    pass: "Northern 3-day ¥15,000",
    verdict: "✗ Tickets win by ¥2,020",
  },
  {
    plan: "Hakata ⇄ Yufuin return only",
    tickets: "¥12,260",
    pass: "Northern 3-day ¥15,000",
    verdict: "✗ Tickets win by ¥2,740",
  },
];

/** Table 4 — what each pass covers, as JR Kyushu lists it. */
const coverageRows = [
  {
    service: "Kyushu Shinkansen (Mizuho, Sakura, Tsubame)",
    all: "✓ Hakata–Kagoshima-Chuo",
    north: "△ Hakata–Kumamoto only",
    south: "△ Kumamoto–Kagoshima-Chuo only",
  },
  { service: "Nishi Kyushu Shinkansen (Kamome, to Nagasaki)", all: "✓", north: "✓", south: "✗" },
  { service: "Yufuin no Mori, Sonic and most limited expresses", all: "✓", north: "✓", south: "✗ (only a few, e.g. Aso Boy!, A-Train, Kyushu Odan Tokkyu)" },
  { service: "Free reserved seats", all: "Unlimited", north: "Up to 6", south: "Up to 6" },
  { service: "Sanyo Shinkansen Hakata–Kokura", all: "✗", north: "✗", south: "✗" },
  { service: "36+3 sightseeing train", all: "Green Car, extra charge", north: "Green Car, extra charge", south: "Green Car, extra charge" },
  { service: "Seven Stars, Aru Ressha, Kanpachi/Ichiroku", all: "✗", north: "✗", south: "✗" },
  { service: "JR Kyushu buses, Fukuoka subway, other railways", all: "✗", north: "✗", south: "✗" },
];

const faqItems = [
  {
    q: "How much is the JR Kyushu Rail Pass in 2026?",
    a: "All Kyushu is ¥22,000 for 3 days, ¥24,000 for 5 and ¥26,000 for 7; the Northern Kyushu pass ¥15,000 for 3 days and ¥17,000 for 5; Southern Kyushu ¥12,000 for 3 days (JR Kyushu, checked 16 December 2026; children 6–11 half; the days run consecutively). These prices have applied since 1 April 2025 and did not change on 1 October 2026, when only the nationwide Japan Rail Pass rose; JR Kyushu's own Rail Pass Online Booking sells each one for ¥1,000 less.",
  },
  {
    q: "Is the JR Northern Kyushu Pass worth it?",
    a: "Yes for two long returns: Hakata ⇄ Nagasaki plus Hakata ⇄ Yufuin is ¥25,240 at JR Kyushu's regular fares against ¥15,000 for the 3-day Northern Kyushu pass (¥17,000 for 5 days). A single Nagasaki or Yufuin return (¥12,980 or ¥12,260) is cheaper on tickets. The pass covers Kumamoto / Misumi and everything north of Oita, the Kyushu Shinkansen Hakata–Kumamoto and the Nishi-Kyushu Shinkansen, with up to 6 free seat reservations.",
  },
  {
    q: "Does the JR Kyushu Rail Pass cover Hakata to Kokura?",
    a: "Not by shinkansen: the Hakata–Kokura stretch is JR West's Sanyo Shinkansen and no JR Kyushu Rail Pass covers it. The JR Kyushu line between Hakata and Kokura, including the Sonic limited express, is covered by the All Kyushu and Northern Kyushu passes.",
  },
  {
    q: "Can I get a refund on the JR Kyushu Rail Pass?",
    a: "Only before you start it, less 10%: a pass bought on JR KYUSHU RAIL PASS Online Booking can be refunded there until 23:00 on its first day, and a pass issued at a JR Kyushu counter at that counter until the day before its first day. Vouchers from overseas agencies are refunded by the agency. No refund applies once the pass is in use (JR Kyushu, checked 16 December 2026).",
  },
  {
    q: "Can you ride the Yufuin no Mori with the JR Kyushu Pass?",
    a: "Yes, with the All Kyushu or Northern Kyushu pass; the Southern pass does not cover it. Every seat on the Yufuin no Mori is reserved: the seat is free and unlimited on All Kyushu and uses one of the six free reservations on Northern Kyushu. Without a pass, Hakata to Yufuin costs ¥6,130 one way at JR Kyushu's regular reserved-seat fare.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/transport/jr-kyushu-rail-pass") } });

export default function JrKyushuRailPassPage({ updated }: { updated: PageUpdated }) {
  const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
  const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/transport/jr-kyushu-rail-pass" />
        {hreflangLinks("/guides/transport/jr-kyushu-rail-pass")}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/transport/jr-kyushu-rail-pass" />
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
                  name: TITLE,
                  item: "https://www.japan-travel-kit.com/guides/transport/jr-kyushu-rail-pass",
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: "/guides/transport/jr-kyushu-rail-pass",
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
          <span className={styles.breadCurrent}>{TITLE}</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            The three passes by 3, 5 and 7 days, which one fits your route, the break-even against JR Kyushu&apos;s
            own fares to Kagoshima, Nagasaki and Yufuin, and where to exchange the voucher.
          </p>
          <div className={styles.heroBadges}>
            {[`Prices checked ${CHECKED}`, "Official JR Kyushu figures", "Break-even on real routes"].map((t) => (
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
                <p className={styles.verdictStatLabel}>Northern Kyushu 3 / 5 days</p>
                <p className={styles.verdictStatValue}>¥15,000 / ¥17,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>All Kyushu 3 / 5 / 7 days</p>
                <p className={styles.verdictStatValue}>¥22,000–¥26,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Southern Kyushu 3 days</p>
                <p className={styles.verdictStatValue}>¥12,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Pays for itself</p>
                <p className={styles.verdictStatValue}>2+ long returns</p>
              </div>
            </div>
            {/* Answer-first: this is the article's first body paragraph, not the hero line. */}
            <p className={styles.verdictText}>
              The <strong>JR Kyushu Rail Pass</strong> costs <strong>¥22,000 / ¥24,000 / ¥26,000</strong> for 3 / 5 /
              7 days of All Kyushu, <strong>¥15,000 / ¥17,000</strong> for 3 / 5 days of the Northern Kyushu pass and{" "}
              <strong>¥12,000</strong> for 3 days of Southern Kyushu; the days run consecutively and children 6–11
              pay half (JR Kyushu, checked {CHECKED}). Buy <strong>All Kyushu</strong> if you ride Hakata ⇄ Kagoshima-Chuo and back
              (¥23,900 on tickets), and the <strong>Northern Kyushu pass</strong> for Fukuoka, Beppu, Yufuin and
              Nagasaki. The prices are unchanged since 1 April 2025 — the 1 October 2026 rise was the nationwide Japan
              Rail Pass only — and JR Kyushu&apos;s own online booking sells each pass for ¥1,000 less.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink
                href={jrKyushuRailPass.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
                style={{ flex: "1 1 200px" }}
              >
                JR Kyushu Rail Pass on Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Same-day cards under the pass button (26 Nov 2026, task-jtk-20261126-P01):
            Hakata hotels and two Fukuoka day tours 6.5%, Klook eSIM 20%. */}
        <KlookSameDayCards
          heading="Book with the pass: a Hakata bed, the day trips, data"
          cards={jrKyushuSameDayCards}
        />

        <EsimCtaTop />

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>How Much Is the JR Kyushu Rail Pass in 2026?</h2>
          <p className={styles.bodyText}>
            ¥12,000 to ¥26,000 for an adult, depending on the area and the number of days, with children 6–11 at half
            price. For Fukuoka, Yufuin and Beppu buy the <strong>Northern Kyushu Rail Pass</strong> (¥15,000 for 3
            days, ¥17,000 for 5); a Hakata ⇄ Kagoshima-Chuo shinkansen return needs <strong>All Kyushu</strong>, from
            ¥22,000.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "3 days (adult / child)", "5 days (adult / child)", "7 days (adult / child)", "Adult, JR Kyushu online booking"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td className={styles.tdPrice}>{row.d3}</td>
                      <td className={styles.tdPrice}>{row.d5}</td>
                      <td className={styles.tdPrice}>{row.d7}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.online}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} on{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s rail pass page
            </a>{" "}
            ({OFFICIAL}) and the online booking prices in{" "}
            <a href={GUIDEBOOK} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s rail pass guidebook
            </a>{" "}
            (dated 1 April 2026). Children are 6–11; the days run consecutively. JR Kyushu also sells a 2-day JR
            Kyushu Mobile Pass for Fukuoka and its suburbs at ¥3,500.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Area"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {areaRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.area}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            Does it pay for itself? One-way regular fare × the rides you take, against the cheapest pass that covers
            them:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Trip", "One-way regular fare", "Rides", "Tickets total", "Pass", "Result"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {breakEvenRows.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider}>{row.trip}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.rides}</td>
                      <td className={styles.tdPrice}>{row.total}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO}. Regular adult fares (ticket plus reserved seat, normal season) from{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s April 2025 fare revision guidebook
            </a>{" "}
            ({FARE_SOURCE}); pass prices from {OFFICIAL}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKyushuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              JR Kyushu Rail Pass on Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Book on the same day as the pass:</strong> a bed at Hakata Station, a Yufuin and Beppu coach day or
            a Nagasaki day tour from Hakata (each replaces one pass day), and a Japan eSIM for the train apps and seat
            bookings on the way.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={fukuokaStayAreas[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hotels at Hakata Station →
            </KlookLink>
            <KlookLink href={yufuinBeppuNoMoriTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Yufuin &amp; Beppu day tour from Fukuoka →
            </KlookLink>
            <KlookLink href={nagasakiSmallGroupDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Nagasaki day tour from Hakata →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook Japan eSIM →
            </KlookLink>
          </div>
        </section>

        {/* Which pass — the four that rank for "kyushu rail pass" (16 Dec 2026, task jtk-20261216-R01) */}
        <section className={styles.comparisonSection} id="which-pass">
          <span className={styles.sectionLabel}>Which pass</span>
          <h2 className={styles.sectionTitle}>Which JR Kyushu Rail Pass Should I Buy?</h2>
          <p className={styles.bodyText}>
            The <strong>Northern Kyushu Pass</strong> (¥15,000 for 3 days) for Fukuoka, Beppu, Yufuin and Nagasaki;{" "}
            <strong>All Kyushu</strong> (¥22,000 for 3 days) as soon as Kagoshima-Chuo or Miyazaki is on the route —
            a Hakata ⇄ Kagoshima-Chuo return alone is ¥23,900 on regular tickets. The old JR Kyushu Rail Pass
            (Fukuoka Wide) is no longer sold: JR Kyushu ended it on 31 March 2024, and the Fukuoka area is now a
            2-day ¥3,500 Mobile Pass for unreserved seats.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Adult price", "Days", "Where the area ends", "Free seat reservations", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chooseRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.days}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.ends}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.seats}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.fits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} on{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s rail pass page
            </a>{" "}
            ({OFFICIAL}),{" "}
            <a href={MOBILE_PASS} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu Mobile Pass
            </a>{" "}
            ({MOBILE_PASS}) and the 1 March 2024 discontinuation notice in{" "}
            <a href={NEWS} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu news
            </a>{" "}
            ({NEWS}). Children 6–11 pay half. The Mobile Pass is shown on a phone at a staffed gate and covers no
            shinkansen, including Hakata–Kurume.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKyushuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              JR Kyushu Rail Pass (All, Northern, Southern) on Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Where the nights fall:</strong> a JR Kyushu Rail Pass trip usually sleeps at Hakata, then Beppu
            on the Sonic or Yufuin no Mori line, and Kagoshima-Chuo at the end of the shinkansen on All Kyushu.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            {(
              [
                ["fukuoka", "Fukuoka hotels on Agoda →"],
                ["beppu", "Beppu hotels on Agoda →"],
                ["kagoshima", "Kagoshima hotels on Agoda →"],
              ] as const
            ).map(([city, label]) => (
              <a
                key={city}
                href={agodaCityUrl(city, "en", "jr-kyushu-rail-pass")}
                target="_blank"
                rel="sponsored nofollow noopener"
                data-partner="agoda"
                data-product-type="hotel"
                className={styles.pickCta}
              >
                {label}
              </a>
            ))}
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook Japan eSIM →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock
          city="fukuoka"
          areas={["hakata", "beppu", "kagoshima"]}
          heading="Where to stay with a JR Kyushu Rail Pass: Hakata, Beppu, Kagoshima"
          intro="One Klook hotel search per stop, with Trip.com's list for the same city beside it."
          mapArea="hakata"
        />

        {/* Northern Kyushu Pass */}
        <section className={styles.bodySection} id="northern-kyushu-pass">
          <span className={styles.sectionLabel}>Northern Kyushu Pass</span>
          <h2 className={styles.sectionTitle}>Is the JR Northern Kyushu Pass Worth It?</h2>
          <p className={styles.bodyText}>
            Yes for two long returns in 3 to 5 days: Hakata ⇄ Nagasaki plus Hakata ⇄ Yufuin is ¥25,240 at JR
            Kyushu&apos;s regular fares, against ¥15,000 for the 3-day <strong>Northern Kyushu Pass</strong> (¥17,000
            for 5 days). A single Nagasaki or Yufuin return (¥12,980 or ¥12,260) is cheaper on tickets.
          </p>
          <p className={styles.bodyText}>
            The pass covers JR Kyushu trains from Kumamoto / Misumi northwards and everything north of Oita: the
            Kyushu Shinkansen Hakata–Kumamoto, the Nishi-Kyushu Shinkansen to Nagasaki, the Sonic to Beppu and Oita
            and the Yufuin no Mori. It allows up to 6 free seat reservations; Kagoshima-Chuo, Miyazaki and the
            Nichirin, Ibusuki no Tamatebako, Umisachi Yamasachi and Kirishima expresses are outside it. Like every
            version it does not cover the shinkansen between Hakata and Kokura. The{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kyushu 5-day itinerary
            </Link>{" "}
            adds up a Northern pass trip day by day.
          </p>
        </section>

        {/* What changed */}
        <section className={styles.comparisonSection} id="oct-2026-pass">
          <span className={styles.sectionLabel}>2025 and 2026 changes</span>
          <h2 className={styles.sectionTitle}>Did the JR Kyushu Rail Pass Change on 1 October 2026?</h2>
          <p className={styles.bodyText}>
            No. The 1 October 2026 price revision, announced by the JR Group on 9 April 2026, is for the nationwide{" "}
            <strong>Japan Rail Pass</strong> (ordinary car 7 / 14 / 21 days ¥50,000 / ¥80,000 / ¥100,000 →
            ¥53,000 / ¥84,000 / ¥105,000). The JR Kyushu Rail Pass keeps the prices JR Kyushu set on{" "}
            <strong>1 April 2025</strong>, when every version rose by ¥1,000 to ¥3,000. Also new on 1 October 2026 is a
            separate domestic pass, <strong>&ldquo;Kyushu de Aou&rdquo; (九州であおう)</strong>: ¥23,000 for 3
            days on every JR Kyushu line, unreserved seats only, sold until 21 December 2026.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass (adult)", "Before 1 Apr 2025", "Now", "Change"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {changeRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.before}</td>
                      <td className={styles.tdPrice}>{row.after}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            The 1 October 2026 pass against the 3-day All Kyushu Rail Pass:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Kyushu de Aou pass (1 Oct – 24 Dec 2026)", "All Kyushu Rail Pass, 3 days"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {aouRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.aou}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.krp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} on{" "}
            <a href={REVISION_2025} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s notice of the April 2025 revision
            </a>{" "}
            ({REVISION_2025}), the{" "}
            <a href={JR_PASS_REVISION} target="_blank" rel="noopener" style={sourceLink}>
              JR Group&apos;s Japan Rail Pass price revision notice
            </a>{" "}
            on jrkyushu.co.jp (Japanese; the JAPAN RAIL PASS Reservation web sales keep the old prices for a limited
            time) and{" "}
            <a href={AOU_PASS} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s Kyushu de Aou page
            </a>{" "}
            ({AOU_PASS}, Japanese). The Kyushu de Aou pass goes on sale one month before the first day at 5:30 and
            can be started up to 22 December 2026; JR Kyushu donates ¥1,000 per adult pass to Kumamoto Prefecture
            for earthquake recovery. It does not cover the Sanyo Shinkansen Hakata–Kokura or the Hakata-Minami Line.
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Break-even</span>
          <h2 className={styles.sectionTitle}>Is the JR Kyushu Pass Worth It?</h2>
          <p className={styles.bodyText}>
            Yes for two long returns in 3 to 5 days; no for a single day trip or the Yufuin and Beppu loop alone. The
            table below adds up JR Kyushu&apos;s regular fares (ticket plus reserved seat, normal season) for the trips
            most visitors plan; the Yufuin–Beppu leg is usually a bus and is not counted.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Your trip", "Regular tickets", "Pass", "Verdict"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {worthRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider}>{row.plan}</td>
                      <td className={styles.tdPrice}>{row.tickets}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            The one-way fares behind those sums, from Hakata unless stated:
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Journey (one way)", "Regular fare", "Return", "JR Kyushu online fare"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fareRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td className={styles.tdPrice}>{row.regular}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.online}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} ({FARE_SOURCE}). Regular fares are worked from{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s guidebook to the April 2025 fare revision
            </a>
            , which prints each online ticket with its saving against the regular adult reserved-seat fare in the
            normal season. Online fares are limited in number and some must be booked 3 or 7 days ahead. Children
            pay half.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Before you pay,</strong> check two things that are not fares. JR Kyushu refunds a pass less 10%
            only before you start it (<a href="#refunds" style={sourceLink}>deadlines below</a>), and the days run
            consecutively from that start — so fix the dates of
            your long trips first. And if one leg is a single day trip, JR Kyushu&apos;s own online tickets (from
            ¥3,400 to Nagasaki) can beat the pass outright.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKyushuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Check the JR Kyushu Rail Pass →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="Book on the same trip"
          heading="What to Book With a JR Kyushu Rail Pass"
          intro="The pass, a bed at Hakata, the one tour that can replace a pass day, and data. Klook prices change by date, so open a listing for the figure on your dates."
          items={jrKyushuPassTripPrep}
        />

        {/* Coverage */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>What it covers</span>
          <h2 className={styles.sectionTitle}>Which Trains Can I Use With the JR Kyushu Pass?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            JR Kyushu trains inside the pass area, including shinkansen and limited expresses in ordinary cars. The
            exclusions — the Hakata–Kokura shinkansen, the luxury sightseeing trains and every non-JR line — are what
            catch people out.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Train or service", "All Kyushu", "Northern", "Southern"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coverageRows.map((row) => (
                    <tr key={row.service}>
                      <td className={styles.tdProvider}>{row.service}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.all}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.north}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.south}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} on{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>
              jrkyushu.co.jp
            </a>
            . JR Kyushu&apos;s April 2026 guidebook lists the Hisatsu Line between Yatsushiro and Yoshimatsu, and
            between Yoshimatsu and Hayato, as suspended after heavy rain. The Northern pass excludes the Nichirin, Ibusuki no Tamatebako, Umisachi Yamasachi and Kirishima limited
            expresses. Reservations made on JR Kyushu&apos;s rail pass online booking site do not count towards the
            six free ones; more cost ¥1,000 per section (¥1,500 on design and story trains).
          </p>
        </section>

        {/* Shinkansen */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Shinkansen</span>
          <h2 className={styles.sectionTitle}>Does the JR Kyushu Rail Pass Cover Hakata to Kokura?</h2>
          <p className={styles.bodyText}>
            Not by shinkansen. The Hakata–Kokura stretch is JR West&apos;s Sanyo Shinkansen and no JR Kyushu Rail
            Pass covers it; the JR Kyushu line between the two, including the Sonic limited express, is covered by
            the All Kyushu and Northern Kyushu passes, and Kokura station exchanges both.
          </p>
          <p className={styles.bodyText}>
            The Nishi-Kyushu Shinkansen is covered on the All Kyushu and Northern Kyushu passes: the Kamome from Takeo-Onsen to
            Nagasaki and the Relay Kamome limited express from Hakata to Takeo-Onsen are both covered, and a Relay
            Kamome plus Kamome booking counts as one seat reservation. The Southern pass does not cover it.
          </p>
          <p className={styles.bodyText}>
            On the Kyushu Shinkansen, All Kyushu covers Hakata to Kagoshima-Chuo end to end, Northern covers
            Hakata–Kumamoto and Southern covers Kumamoto–Kagoshima-Chuo only.
          </p>
          <p className={styles.bodyText}>
            Because the <strong>Sanyo Shinkansen between Hakata and Kokura</strong> belongs to JR West, arriving
            from Osaka or Hiroshima by shinkansen means a separate ticket as far as Hakata (the{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" style={{ color: "var(--red)", fontWeight: 600 }}>
              Osaka to Hiroshima shinkansen
            </Link>{" "}
            guide has the fares on that line). If most
            of your trip is on Honshu, compare the{" "}
            <Link href="/guides/transport/jr-pass-guide" style={{ color: "var(--red)", fontWeight: 600 }}>
              nationwide JR Pass
            </Link>
            , which starts at ¥53,000 for 7 days.
          </p>
        </section>

        {/* Reservations */}
        <section className={styles.comparisonSection} id="seats">
          <span className={styles.sectionLabel}>Yufuin no Mori &amp; seats</span>
          <h2 className={styles.sectionTitle}>Can You Ride the Yufuin no Mori With the JR Kyushu Pass?</h2>
          <p className={styles.bodyText}>
            Yes — the All Kyushu and Northern Kyushu passes cover the Yufuin no Mori, the Southern pass does not. Every
            seat on it is reserved, so book one: free and unlimited on All Kyushu, one of six free reservations on
            Northern Kyushu. Without a pass, the Yufuin no Mori from Hakata to Yufuin is ¥6,130 one way at the regular
            reserved-seat fare, or ¥5,600 as JR Kyushu&apos;s online Kyushu Net Kippu. The ¥23,000 Kyushu de Aou pass of October–December 2026 cannot be used on the Yufuin no
            Mori without a separate reserved-seat express ticket. Times, the operating calendar and how to book a seat
            are in our{" "}
            <Link href="/guides/transport/yufuin-no-mori-train" style={{ color: "var(--red)", fontWeight: 600 }}>
              Yufuin no Mori train
            </Link>{" "}
            guide.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Free reserved seats", "After the free ones", "Yufuin no Mori"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seatRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td className={styles.tdPrice}>{row.free}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.after}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.yufuin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} on{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s rail pass page
            </a>{" "}
            ({OFFICIAL}). Free reservations are made at a JR Kyushu ticket office (Midori-no-madoguchi) or a
            reserved-seat ticket machine in Kyushu. The Yufuin no Mori is the train to book first: JR Kyushu puts its
            seats on sale one month ahead at 10:00 (read on JR Kyushu&apos;s site on 7 November 2026 for our Kyushu
            itinerary).
          </p>
        </section>

        {/* Refunds and paid seats (16 Dec 2026, task jtk-20261216-R01) */}
        <section className={styles.comparisonSection} id="refunds">
          <span className={styles.sectionLabel}>Seats and refunds</span>
          <h2 className={styles.sectionTitle}>Can I Get a Refund on the JR Kyushu Rail Pass?</h2>
          <p className={styles.bodyText}>
            Only before you start it, less a 10% charge: a pass bought on JR KYUSHU RAIL PASS Online Booking until
            23:00 on its first day, a pass issued at a JR Kyushu counter until the day before its first day. Seat
            reservations are free at a JR Kyushu ticket office or machine; booked ahead online they cost ¥1,000 per
            section, or ¥1,500 on a sightseeing (D&amp;S) train.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>
                  Seat reservations and refunds
                </caption>
                <thead>
                  <tr>
                    {["", "Where", "Cost or fee", "Limit or deadline"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seatRefundRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.where}</td>
                      <td className={styles.tdPrice}>{row.cost}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} on{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s rail pass page
            </a>{" "}
            ({OFFICIAL}), sections &ldquo;Seat Reservations&rdquo; and &ldquo;Regarding Refunds&rdquo;. A full train
            is not a reason for a refund. The Fukuoka-area Mobile Pass refunds only before it is activated, for ¥440
            ({MOBILE_PASS}).
          </p>
        </section>

        {/* Buying */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Buying it</span>
          <h2 className={styles.sectionTitle}>Where Do You Buy and Exchange the JR Kyushu Rail Pass?</h2>
          <p className={styles.bodyText}>
            Buy it on JR Kyushu&apos;s rail pass online booking site (¥1,000 below the station price), as a voucher
            from overseas travel agencies — JR Kyushu names JTB, Nippon Travel Agency, JALPAK, KKday, Klook and Ctrip —
            or at a JR Kyushu counter after you arrive (cash, card or Alipay). Every version is then collected at a
            designated JR Kyushu counter: Hakata and the Fukuoka Airport exchange counter handle All Kyushu and
            Northern passes, Kagoshima-Chuo and Miyazaki handle All Kyushu and Southern.
          </p>
          <p className={styles.bodyText}>
            Bring the passport of everyone using a pass (a photo or copy is not accepted) with the temporary-visitor
            stamp or seal from arrival. Online buyers also bring the credit card used and the QR-code exchange
            order; agency vouchers are valid for three months from issue. The pass is for non-Japanese passport
            holders living outside Japan, and only the buyer can use it.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Exchange counter", "All Kyushu", "Northern", "Southern", "Hours (daily)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {exchangeRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.all}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.north}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.south}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} on{" "}
            <a href={RECEPTION} target="_blank" rel="noopener" style={sourceLink}>
              JR Kyushu&apos;s pass reception places
            </a>{" "}
            ({RECEPTION}) and{" "}
            <a href={HOW_TO_BUY} target="_blank" rel="noopener" style={sourceLink}>
              how to purchase
            </a>{" "}
            ({HOW_TO_BUY}). The Fukuoka Airport counter only exchanges passes bought from an agency or online, and
            issues seat tickets.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKyushuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              View the JR Kyushu Rail Pass →
            </KlookLink>
            <KlookLink href={fukuokaStayAreas[1].url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hotels at Hakata Station →
            </KlookLink>
          </div>
        </section>

        {/* Tour vs pass */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tour or pass</span>
          <h2 className={styles.sectionTitle}>Pass or Day Tour for Yufuin and Nagasaki?</h2>
          <p className={styles.bodyText}>
            If Yufuin and Beppu are your only day out of Fukuoka, a coach day covers both towns and the Beppu hells in
            one booking, without a pass. Our{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" style={{ color: "var(--red)", fontWeight: 600 }}>
              Yufuin Beppu day trip from Fukuoka guide
            </Link>{" "}
            compares the routes. For a longer trip, the{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>
              5-day Kyushu itinerary
            </Link>{" "}
            works the Northern pass sums day by day, and the{" "}
            <Link href="/guides/attractions/fukuoka-2-day-itinerary" style={{ color: "var(--red)", fontWeight: 600 }}>
              Fukuoka 2-day itinerary
            </Link>{" "}
            shows why two days in the city rarely need one. A rail pass does not cover the Fukuoka City Subway to
            Tojinmachi either, so for the museum by the dome see our{" "}
            <Link href="/guides/attractions/teamlab-fukuoka-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              teamLab Fukuoka tickets
            </Link>{" "}
            guide for the price, hours and the hour it takes.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={yufuinBeppuNoMoriTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Yufuin &amp; Beppu day tour →
            </KlookLink>
            <KlookLink href={nagasakiSmallGroupDayTour.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Nagasaki day tour →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            In Nagasaki Prefecture, the two tickets worth booking before you go are <Link href="/guides/attractions/huis-ten-bosch-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Huis Ten Bosch</Link> and the <Link href="/guides/attractions/gunkanjima-tour" style={{ color: "var(--red)", fontWeight: 600 }}>Battleship Island landing tour</Link>.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Travelling by bus instead? The <Link href="/guides/transport/sunq-pass" style={{ color: "var(--red)", fontWeight: 600 }}>SUNQ Pass</Link> covers expressway and local buses across Kyushu, from ¥8,500 for 3 days.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            From Hakata, the JR Kashii Line runs to Uminonakamichi for <Link href="/guides/attractions/marine-world-uminonakamichi-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Marine World Uminonakamichi</Link> (¥2,500 for adults).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Inside Fukuoka City, the <Link href="/guides/transport/fukuoka-tourist-city-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Fukuoka Tourist City Pass</Link> covers buses, trains, subway and ferries for a day (¥2,500).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            In Beppu, one <Link href="/guides/attractions/beppu-hells-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Hells of Beppu</Link> ticket (¥2,400 for adults) covers all seven hells for two days.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            At the stops, <Link href="/guides/attractions/kumamoto-castle-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Kumamoto Castle</Link> is ¥800 for adults and <Link href="/guides/attractions/glover-garden-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Glover Garden</Link> in Nagasaki ¥1,300.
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
          heading="What a Kyushu Rail Trip Books Next"
          intro="The pass covers the trains; these listings cover the days at the other end. Open a listing for the current price on your dates."
          tours={[jrKyushuRailPass, yufuinBeppuNoMoriTour, nagasakiSmallGroupDayTour]}
        />

        {/* Related */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {[
              { href: "/guides/attractions/kyushu-5-day-itinerary", title: "Kyushu 5-Day Itinerary 2026: Fukuoka, Beppu & Nagasaki by JR" },
              { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "Fukuoka 2 Day Itinerary (2026): Dazaifu, Yanagawa or Yufuin" },
              { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "Yufuin and Beppu Tour from Fukuoka (2026): Tours vs Train" },
              { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab Forest Fukuoka Tickets 2026: Price & How Long" },
              { href: "/guides/transport/jr-pass-guide", title: "JR Pass Price 2026: 7, 14 & 21-Day Costs and Is It Worth It?" },
              { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "Osaka to Hiroshima Shinkansen" },
              { href: "/guides/transport/hokkaido-rail-pass", title: "Hokkaido Rail Pass (2026): Price and Is It Worth It?" },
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
            <h2 className={styles.ctaBannerTitle}>Two long trips and the pass is ahead</h2>
            <p className={styles.ctaBannerDesc}>
              Nagasaki and Yufuin returns from Hakata are ¥25,240 on tickets — the Northern Kyushu Rail Pass is ¥15,000
              for 3 days.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={jrKyushuRailPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View the JR Kyushu Rail Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
