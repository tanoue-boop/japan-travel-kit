import Head from "next/head";
import Link from "next/link";
import EsimQuickLine from "../../../components/EsimQuickLine";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import JrPassCalculator from "../../../components/JrPassCalculator";
import KlookTripPrep from "../../../components/KlookTripPrep";
import KlookLink from "../../../components/KlookLink";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  hokurikuArchPass,
  jrEastPass,
  klookEsim,
  jrTokyoWidePass,
  jrKansaiAreaPass3276,
  jrKansaiMiniPass,
  jrKansaiWideAreaPass,
  jrPassSameDayCards,
  jrPassTripPrep,
  jrPassWholeJapan,
  shinkansenTokyoKyoto,
} from "../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";

// Merged 2026-10-09 with /guides/transport/jr-pass-worth-it. Both pages answered "is the JR
// Pass worth it" — the same query, with the same break-even arithmetic — and both sat outside
// the top 100 for it. Where their numbers disagreed, the figures from jr-pass-worth-it win:
// they carry the October 2023 price rise and the scheduled October 2026 one, which the
// itinerary table here predated (it still showed Tokyo+Kyoto+Osaka+Hiroshima as a clear win).
// Rewritten 30 Oct 2026 for the October price revision. The USD pass table this page used
// to carry is gone: every figure in it was a conversion of a pre-revision yen price, and a
// conversion is a number we cannot date. Everything is in yen now, which is the currency JR
// sets the pass and the fares in.

/**
 * The regional-pass section and the hotel/eSIM block below were added 26 Oct 2026.
 * The existing JR Pass CTA is unchanged — a JR Pass is a 2% "special activity" in
 * Klook's bands and was this page's only Klook link, so what is new here is the 5%
 * regional passes the same reader should be pricing instead, the 6.5% hotel searches
 * at the stations a pass itinerary stops at, and the 20% eSIM.
 *
 * Every yen figure in the new section is a JR company's own published price, read on
 * the date below. Nothing else is quoted: the Hakone Freepass is Odakyu's and the
 * Osaka Amazing Pass is not a rail pass at all, so both are linked to the guides that
 * carry their operators' figures rather than priced here.
 *
 *   japanrailpass.net   the JAPAN RAIL PASS price table — the online prices and     26 Oct 2026
 *                       the higher Exchange Order prices at overseas agencies
 *   westjr.co.jp        WEST QR Kansai Area Pass prices and HARUKA allowance; the   26 Oct 2026
 *                       WEST QR Kansai Mini Pass price and its limited-express
 *                       rule; the Kansai WIDE Area Pass price and what it adds;
 *                       the end of sales of the earlier Kansai Area Pass
 *
 * JR East's pass pages answer automated reads with HTTP 403, so no JR East figure
 * appears here. No Klook price appears either, for the usual reason.
 */
const PASS_CHECKED = checkedLabel("2026-10-26");

/**
 * The October 2026 price revision, read 30 Oct 2026 and the reason this page was rewritten.
 *
 * Source of every JAPAN RAIL PASS figure below:
 *
 *   japanrailpass.net/en/purchase/price/   the JR Group's own price page. It carries two    30 Oct 2026
 *                                         tables, both headed "Prices of Exchange Orders"
 *                                         — one for buying online, one for buying at an
 *                                         overseas sales office — plus the note "Prices are
 *                                         subject to change. In that case, the price
 *                                         indicated as of purchasing online or issuing the
 *                                         Exchange Order will apply."
 *
 * What the official page shows, and what it does not:
 *
 *   - Overseas agency / Exchange Order:  Ordinary ¥53,000 / ¥84,000 / ¥105,000 (child
 *     ¥27,000 / ¥42,000 / ¥53,000); Green ¥74,000 / ¥116,000 / ¥147,000 (child ¥37,000 /
 *     ¥58,000 / ¥74,000). These are the revised, post-1-October figures.
 *   - Bought online on the official site:  Ordinary ¥50,000 / ¥80,000 / ¥100,000 (child
 *     ¥25,000 / ¥40,000 / ¥50,000); Green ¥70,000 / ¥110,000 / ¥140,000 (child ¥35,000 /
 *     ¥55,000 / ¥70,000). Still the pre-revision figures.
 *   - The page prints no revision notice, no "from 1 October 2026" date and no closing date
 *     for the online prices. So nothing here claims a deadline the JR Group has not published.
 *
 * JNTO (japan.travel) reports the revision as a single across-the-board rise — 7-day Ordinary
 * ¥50,000 → ¥53,000, 14-day ¥80,000 → ¥84,000, 21-day ¥100,000 → ¥105,000, Green ¥70,000 →
 * ¥74,000 / ¥110,000 → ¥116,000 / ¥140,000 → ¥147,000, child half-price throughout, effective
 * 1 October 2026 local time at the place of purchase — and adds that the official website keeps
 * the pre-October prices "for a limited time". Where JNTO and the JR Group disagree, the JR
 * Group's page wins: the revised prices below are shown as the agency channel's, and the
 * pre-revision prices as what the official website still charges. The "before" column is JNTO's
 * record of the announcement, labelled as such in the table footnote.
 */
// First read 30 Oct 2026; re-read unchanged on 12 Nov, 19 Nov (R04), 29 Nov (R07) and 8 Dec 2026 (R02), the date shown.
const PRICE_CHECKED = checkedLabel("2026-12-08");

/**
 * 12 Nov 2026 (task-jtk-20261112-R05, rank fix for "jr pass price" / "jr rail pass price").
 * Read on 12 November 2026:
 *   japanrailpass.net/en/purchase/price/        both price tables unchanged from 30 Oct: online
 *                                               ¥50,000 / ¥80,000 / ¥100,000 (Green ¥70,000 /
 *                                               ¥110,000 / ¥140,000); Exchange Order ¥53,000 /
 *                                               ¥84,000 / ¥105,000 (Green ¥74,000 / ¥116,000 /
 *                                               ¥147,000); "Prices are subject to change"
 *   japanrailpass.net/en/use/special-ticket/    NOZOMI MIZUHO Ticket: Tokyo–Nagoya ¥4,180,
 *                                               Tokyo–Kyoto ¥4,960, Tokyo–Shin-Osaka ¥4,960,
 *                                               Tokyo–Hiroshima ¥6,500, Shin-Osaka–Hakata ¥4,960;
 *                                               sold from one month before boarding at JR
 *                                               stations; seat limits; refund fee ¥340 / ¥220
 *   jr-group.jp/hikari-ryokin/                  Hikari/Kodama fares "as of October 2026", regular
 *                                               season, reserved: Tokyo–Kyoto ¥13,850, Tokyo–
 *                                               Shin-Osaka ¥14,400, Shin-Osaka–Hiroshima ¥10,420
 *   japan.travel (JNTO news, 2026 price rise)   the 1 October 2026 rise and the official site
 *                                               keeping the old prices "for a limited time"
 * Carried with their own dates: Tokyo–Hiroshima ¥19,560 (Nozomi, Smart EX, JR West, read
 * 28 Oct 2026 for our Tokyo to Hiroshima guide — JR publishes no Hikari/Sakura through fare
 * table for this pair) and Tokyo–Kanazawa ¥14,400 (Kagayaki e-ticket, JR West, read 11 Nov
 * 2026 for our Tokyo to Kanazawa guide).
 * data/jr-fares.json still carries 13970 for Tokyo–Kyoto (the smartEX Nozomi figure) and is
 * left alone because ten other pages read it; the calculator labels its fares as reference
 * values, and the break-even table below uses the operator figures instead.
 */
/**
 * 19 Nov 2026 (task-jtk-20261119-R04, rank fix after the page fell from 18.6th to 31.6th).
 * The page now leads with the change itself — the 1 October 2026 price revision — because the
 * results above it ("JR Pass price increase 2026", JNTO's notice) are all about that. Read on
 * 19 November 2026:
 *   japanrailpass.net/en/purchase/price/      both tables unchanged: online ¥50,000 / ¥80,000 /
 *                                             ¥100,000 (Green ¥70,000 / ¥110,000 / ¥140,000;
 *                                             child ¥25,000 / ¥40,000 / ¥50,000, Green ¥35,000 /
 *                                             ¥55,000 / ¥70,000); overseas Exchange Order ¥53,000 /
 *                                             ¥84,000 / ¥105,000 (Green ¥74,000 / ¥116,000 /
 *                                             ¥147,000; child ¥27,000 / ¥42,000 / ¥53,000, Green
 *                                             ¥37,000 / ¥58,000 / ¥74,000); local currency at the
 *                                             bank selling rate on the issue date; "the price
 *                                             indicated as of purchasing online or issuing the
 *                                             Exchange Order will apply"
 *   japanrailpass.net/en/purchase/online/     credit card in the purchaser's name, up to six
 *                                             companions, seats bookable online before arrival
 *   japanrailpass.net/en/purchase/overseas/   JTB, Nippon Travel Agency, KINTETSU INTERNATIONAL,
 *                                             Tobu Top Tours, Japan Airlines, ANA Sales Americas,
 *                                             JALPAK; Exchange Order turned in within three months
 *                                             of issue, from one month before the start date
 *   japanrailpass.net/en/exchange/            stations listed as pick-up and exchange points only
 *   japanrailpass.net/en/use/special-ticket/  NOZOMI MIZUHO Ticket prices unchanged
 *   japan.travel (JNTO, 20 Apr 2026)          JR Group release of 9 Apr 2026: new prices from
 *                                             1 Oct 2026 local time; official site keeps the
 *                                             pre-October prices "for a limited time"
 *   smart-ex.jp service_fares_reserved.pdf    "As of April 1, 2025", Hikari/Kodama/Sakura table,
 *                                             reserved, regular season: Tokyo–Kyoto ¥13,650,
 *                                             Tokyo–Shin-Osaka ¥14,200, Tokyo–Hiroshima ¥18,710
 * The break-even fares were switched to the smartEX figures. The ¥13,850 / ¥14,400 used since
 * 12 Nov came from jr-group.jp, which describes itself as a private site unconnected with any
 * railway, so they were not an operator's figures. data/jr-fares.json (13970 / 14400 / 19080,
 * "reference values") is still read by the calculator and ten other pages and is left alone.
 */
/**
 * 29 Nov 2026 (task-jtk-20261129-R07, rank fix 4: the page is now the price page only).
 * Title and H1 lead with the 7-day price; the first paragraph gives all twelve prices
 * (7/14/21 days × Ordinary/Green × adult/child) and the 1 October 2026 revision date; the
 * price table is the first table on the page, then the old-vs-new table, then "Where is the
 * JR Pass cheapest to buy?" as its own H2, then "Is the JR Pass worth it at the new price?"
 * as one-way fare sums along whole routes. Read on 29 November 2026:
 *   japanrailpass.net/en/purchase/price/      both tables unchanged from 19 Nov (figures above)
 *   japanrailpass.net/en/use/special-ticket/  NOZOMI MIZUHO Ticket prices unchanged
 *   japan.travel (JNTO, 20 Apr 2026)          1 Oct 2026 revision; official site keeps the old
 *                                             prices "for a limited time", details "to be announced"
 *   smart-ex.jp service_fares_reserved.pdf    "As of April 1, 2025", Hikari/Kodama/Sakura table,
 *                                             reserved, regular season: Tokyo–Kyoto ¥13,650,
 *                                             Tokyo–Shin-Osaka ¥14,200, Tokyo–Hiroshima ¥18,710,
 *                                             Kyoto–Hiroshima ¥11,100, Shin-Osaka–Hiroshima ¥10,220
 *   westjr.co.jp HOKURIKU One-way Ticket      Kyoto City – Kanazawa ¥6,500 (child ¥3,250)
 * Carried with their own dates: Tokyo–Kanazawa ¥14,400 (JR West e5489, 11 Nov) and Kyoto–Osaka
 * ¥580 on JR (JR West fare PDF, read 23 Nov for the 10-day itinerary).
 * data/jr-fares.json was compared with smartEX and left unchanged: its 14400 / 19080 / 10420 /
 * 11400 are the station-window Hikari/Sakura fares (smartEX is ¥200–¥370 less), a different
 * official channel rather than a wrong figure, and tokyo-kyoto 13970 is smartEX's own Nozomi
 * price. The table on this page uses smartEX throughout.
 */
/**
 * 8 Dec 2026 (task-jtk-20261208-R02, rank fix 5: the price change itself is the subject).
 * Title and H1 now lead with "New Prices from Oct 1"; the question H2s are the four the task set.
 * Read on 8 December 2026:
 *   japanrailpass.net/en/purchase/price/        both tables unchanged (online ¥50,000 / ¥80,000 /
 *                                               ¥100,000, overseas agency ¥53,000 / ¥84,000 / ¥105,000)
 *   global.jr-central.co.jp/en/news/_pdf/2026/0001.pdf
 *                                               the JR Group release of 9 April 2026 itself: current vs
 *                                               new price for all twelve passes, "for purchases made on
 *                                               or after October 1, 2026" (local time where bought), and
 *                                               online prices "will remain unchanged for a limited time";
 *                                               the end of that freeze "will be announced ... as soon as
 *                                               it is decided". Until now the page quoted JNTO for this.
 *   smart-ex.jp service_fares_reserved.pdf      unchanged ("As of April 1, 2025"): Tokyo–Kyoto ¥13,650,
 *                                               Tokyo–Shin-Osaka ¥14,200, Tokyo–Hiroshima ¥18,710,
 *                                               Kyoto–Hiroshima ¥11,100, Shin-Osaka–Hiroshima ¥10,220
 *   jreast.co.jp eastpass / hokurikuarch / tokyowidepass   ¥35,000 (5 days) / ¥50,000 (10 days);
 *                                               ¥35,000 (7 days); ¥16,000 (3 days); child half
 *   westjr.co.jp westqr/kansaiarea, pass/kansai_wide        ¥2,700 / ¥4,700 / ¥5,500 / ¥6,700
 *                                               (1–4 days); ¥12,000 (5 days)
 */
const TODAY_ISO = "2026-12-08";
const TODAY = checkedLabel(TODAY_ISO);
const RELEASE_URL = "https://global.jr-central.co.jp/en/news/_pdf/2026/0001.pdf";

/** "How much is a train pass in Japan?" — the JR companies' own prices, read TODAY. */
const trainPassRows = [
  { pass: "JAPAN RAIL PASS (nationwide), Ordinary", price: "¥53,000 (agency) / ¥50,000 (official site)", days: "7 days", href: "#jr-pass-price-table", where: "All JR lines and most shinkansen" },
  { pass: "JR EAST PASS", price: "¥35,000 / ¥50,000", days: "5 / 10 days", href: "/guides/transport/jr-east-pass", where: "Tohoku, Niigata, Nagano, Kanto" },
  { pass: "Hokuriku Arch Pass", price: "¥35,000", days: "7 days", href: "/guides/transport/hokuriku-arch-pass", where: "Tokyo → Kanazawa → Kyoto/Osaka" },
  { pass: "JR TOKYO Wide Pass", price: "¥16,000", days: "3 days", href: "/guides/transport/tokyo-wide-pass", where: "Kanto day trips (Nikko, Karuizawa, Kawaguchiko)" },
  { pass: "Kansai WIDE Area Pass", price: "¥12,000", days: "5 days", href: "/guides/transport/kansai-wide-area-pass", where: "Kansai plus Shin-Osaka–Okayama shinkansen" },
  { pass: "WEST QR Kansai Area Pass", price: "¥2,700 / ¥4,700 / ¥5,500 / ¥6,700", days: "1 / 2 / 3 / 4 days", href: "/guides/attractions/kansai-area-pass", where: "Kyoto, Osaka, Nara, Kobe, HARUKA" },
];

function LastChecked({ date = TODAY_ISO, sources }: { date?: string; sources: { label: string; href: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      Last checked: {date}. Official source{sources.length > 1 ? "s" : ""}:{" "}
      {sources.map((s, i) => (
        <span key={s.href}>
          {i > 0 ? "; " : ""}
          <a href={s.href} target="_blank" rel="noopener" style={{ color: "var(--text)", fontWeight: 600 }}>
            {s.label}
          </a>
        </span>
      ))}
      .
    </p>
  );
}

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const PASS_7 = 53000;

/**
 * Official one-way fares used in the break-even table: smartEX reserved Ordinary, Hikari/Kodama/
 * Sakura table, regular season (read TODAY), and JR West's Kagayaki e-ticket fare for Kanazawa.
 */
const F = {
  kyoto: 13650,
  osaka: 14200,
  hiroshima: 18710,
  kyotoHiroshima: 11100,
  osakaHiroshima: 10220,
  kanazawa: 14400,
  kanazawaKyoto: 6500,
  kyotoOsaka: 580,
};
const PASS_7_ONLINE = 50000;
const GOLDEN = F.kyoto + F.kyotoOsaka + F.osaka;

/** Whole routes in one week, one-way fares summed (29 Nov 2026, R07). */
const routeRows = [
  {
    trip: "Tokyo → Kyoto → Osaka → Tokyo (Golden Route)",
    calc: `${yen(F.kyoto)} + ${yen(F.kyotoOsaka)} + ${yen(F.osaka)}`,
    fares: GOLDEN,
  },
  {
    trip: "Tokyo → Kyoto → Osaka → Hiroshima → Tokyo",
    calc: `${yen(F.kyoto)} + ${yen(F.kyotoOsaka)} + ${yen(F.osakaHiroshima)} + ${yen(F.hiroshima)}`,
    fares: F.kyoto + F.kyotoOsaka + F.osakaHiroshima + F.hiroshima,
  },
  {
    trip: "Tokyo → Kanazawa → Kyoto → Tokyo",
    calc: `${yen(F.kanazawa)} + ${yen(F.kanazawaKyoto)} + ${yen(F.kyoto)}`,
    fares: F.kanazawa + F.kanazawaKyoto + F.kyoto,
  },
  {
    trip: "Tokyo → Kanazawa → Kyoto → Hiroshima → Tokyo",
    calc: `${yen(F.kanazawa)} + ${yen(F.kanazawaKyoto)} + ${yen(F.kyotoHiroshima)} + ${yen(F.hiroshima)}`,
    fares: F.kanazawa + F.kanazawaKyoto + F.kyotoHiroshima + F.hiroshima,
  },
  {
    trip: "Tokyo ⇄ Hiroshima and Tokyo ⇄ Kanazawa in one week",
    calc: `${yen(F.hiroshima)} × 2 + ${yen(F.kanazawa)} × 2`,
    fares: F.hiroshima * 2 + F.kanazawa * 2,
  },
].map((r) => {
  const diff = r.fares - PASS_7;
  const diffOnline = r.fares - PASS_7_ONLINE;
  return {
    ...r,
    vs: diff >= 0 ? `${yen(diff)} more than the pass` : `${yen(-diff)} less than the pass`,
    vsOnline: diffOnline >= 0 ? `${yen(diffOnline)} more` : `${yen(-diffOnline)} less`,
    verdict:
      diff >= 0
        ? "Buy the pass"
        : diffOnline >= 0
          ? `Pass only at the ${yen(PASS_7_ONLINE)} official-site price, by ${yen(diffOnline)}`
          : "Buy single tickets",
    win: diffOnline >= 0,
  };
});
const LOOP_HIROSHIMA = routeRows[1].fares;
const BIG_LOOP = routeRows[3].fares;

/** The two long returns that clear the pass, used in the answer text. */
const TWO_RETURNS = F.hiroshima * 2 + F.kanazawa * 2;

/** Where to buy — every row from the JR Group's own purchase pages, read TODAY. */
const buyRows = [
  {
    channel: "Official website (japanrailpass.net → JAPAN RAIL PASS Reservation)",
    price: "¥50,000 (pre-October price, no end date published)",
    how: "Pay in yen by credit card in your own name, for you and up to six companions. Reserve shinkansen seats online before you arrive; collect the pass at a JR office or a passport-reader ticket machine.",
  },
  {
    channel: "JR-designated sales office or agency abroad (JTB, Nippon Travel Agency, KINTETSU INTERNATIONAL, Tobu Top Tours, JAL, JALPAK)",
    price: "¥53,000 as an Exchange Order",
    how: "Charged in your local currency at the bank selling rate on the issue date. Exchange it for the pass in Japan within three months of issue, from one month before your start date.",
  },
  {
    channel: "Online reseller (such as Klook)",
    price: "The reseller's own price, by date and currency",
    how: "What you pay for is the basket — your currency, the reseller's support, regional passes and shinkansen seats alongside — so compare the total in yen with ¥50,000 on the official site first.",
  },
  {
    channel: "JR stations in Japan",
    price: "Not listed as a place to buy",
    how: "The JR Group lists stations as pick-up and exchange points only. Buy before you fly.",
  },
];

/** NOZOMI MIZUHO Ticket prices, japanrailpass.net, read TODAY. */
const nozomiRows = [
  { section: "Tokyo – Kyoto", price: "¥4,960" },
  { section: "Tokyo – Shin-Osaka", price: "¥4,960" },
  { section: "Tokyo – Hiroshima", price: "¥6,500" },
  { section: "Shin-Osaka – Hakata (Mizuho/Nozomi)", price: "¥4,960" },
  { section: "Tokyo – Nagoya", price: "¥4,180" },
];

/**
 * Before and after the 1 October 2026 revision. "Before" is the price both channels charged;
 * "after" is the Exchange Order price an overseas agency or reseller charges now. The third
 * column is what the official website is still charging, read the same day.
 */
const priceRevision = [
  { car: "Ordinary", days: "7 days",  before: "¥50,000 (child ¥25,000)",  after: "¥53,000 (child ¥27,000)",  online: "¥50,000 (child ¥25,000)" },
  { car: "Ordinary", days: "14 days", before: "¥80,000 (child ¥40,000)",  after: "¥84,000 (child ¥42,000)",  online: "¥80,000 (child ¥40,000)" },
  { car: "Ordinary", days: "21 days", before: "¥100,000 (child ¥50,000)", after: "¥105,000 (child ¥53,000)", online: "¥100,000 (child ¥50,000)" },
  { car: "Green",    days: "7 days",  before: "¥70,000 (child ¥35,000)",  after: "¥74,000 (child ¥37,000)",  online: "¥70,000 (child ¥35,000)" },
  { car: "Green",    days: "14 days", before: "¥110,000 (child ¥55,000)", after: "¥116,000 (child ¥58,000)", online: "¥110,000 (child ¥55,000)" },
  { car: "Green",    days: "21 days", before: "¥140,000 (child ¥70,000)", after: "¥147,000 (child ¥74,000)", online: "¥140,000 (child ¥70,000)" },
];

/**
 * JR-published prices only, adult unless stated. The JR Pass row is the yardstick
 * the other three are measured against, which is why it is first.
 */
const regionalPassRows = [
  {
    pass: "JAPAN RAIL PASS, Ordinary",
    operator: "JR Group",
    price: "¥53,000 / ¥84,000 / ¥105,000 as an Exchange Order from an overseas agency since 1 October 2026; still ¥50,000 / ¥80,000 / ¥100,000 bought on the official website",
    length: "7 / 14 / 21 days",
    adds: "Nationwide JR, most shinkansen (not Nozomi or Mizuho), JR buses and the Miyajima ferry",
  },
  {
    pass: "WEST QR Kansai Area Pass",
    operator: "JR West",
    price: "¥2,700 / ¥4,700 / ¥5,500 / ¥6,700",
    length: "1 / 2 / 3 / 4 consecutive days",
    adds: "JR West ordinary, rapid and special rapid trains around Kansai, plus unlimited HARUKA non-reserved seats and two reserved HARUKA seats. No shinkansen at any length",
  },
  {
    pass: "WEST QR Kansai Mini Pass",
    operator: "JR West",
    price: "¥3,000 (child ¥1,500)",
    length: "3 consecutive days",
    adds: "Ordinary, rapid and special rapid trains only. JR West states it cannot be used on any limited express, the HARUKA included",
  },
  {
    pass: "Kansai WIDE Area Pass",
    operator: "JR West",
    price: "¥12,000 (child ¥6,000)",
    length: "5 consecutive days",
    adds: "Everything above plus reserved Sanyo Shinkansen seats between Shin-Osaka and Okayama, and the runs to Kinosaki Onsen, Shirahama and Takamatsu",
  },
];

/** Adult and child in separate columns, both channels (19 Nov 2026). */
const priceGrid = [
  { pass: "Ordinary, 7 days", agencyA: "¥53,000", agencyC: "¥27,000", onlineA: "¥50,000", onlineC: "¥25,000" },
  { pass: "Ordinary, 14 days", agencyA: "¥84,000", agencyC: "¥42,000", onlineA: "¥80,000", onlineC: "¥40,000" },
  { pass: "Ordinary, 21 days", agencyA: "¥105,000", agencyC: "¥53,000", onlineA: "¥100,000", onlineC: "¥50,000" },
  { pass: "Green, 7 days", agencyA: "¥74,000", agencyC: "¥37,000", onlineA: "¥70,000", onlineC: "¥35,000" },
  { pass: "Green, 14 days", agencyA: "¥116,000", agencyC: "¥58,000", onlineA: "¥110,000", onlineC: "¥55,000" },
  { pass: "Green, 21 days", agencyA: "¥147,000", agencyC: "¥74,000", onlineA: "¥140,000", onlineC: "¥70,000" },
];

// The 30 Oct 2026 itinerary table (sums of data/jr-fares.json reference fares) was replaced
// on 12 Nov 2026 by breakEvenRows above, which uses operator fares only.

const buyIt = [
  "You're compressing several long-distance legs into one week (e.g. Tokyo–Hiroshima–Kanazawa)",
  "Your trip reaches far regions — Hokkaido, Tohoku, or Kyushu — by rail",
  "You'll backtrack a lot (out-and-back day trips on the Shinkansen)",
  "You value the flexibility of hopping on any covered train without buying tickets each time",
];

const skipIt = [
  "You're staying in Tokyo, or only in the Kansai region (Kyoto/Osaka/Nara)",
  "You're doing the classic Golden Route once (Tokyo–Kyoto–Osaka and back)",
  "You only make one or two intercity trips total",
  "Your longest hops are better flown (Tokyo–Sapporo, Tokyo–Fukuoka)",
];

const alternatives = [
  {
    name: "Individual Shinkansen tickets",
    bestFor: "1–2 intercity trips, including the Golden Route",
    desc: `Buy at station machines, ticket counters, or via smartEX/eki-net. A Tokyo–Kyoto round trip on the Hikari is ${yen(F.kyoto * 2)} on smartEX (${yen(F.kyoto)} each way, reserved, regular season), barely half the ¥53,000 a 7-day pass costs from an agency — and without a pass you can take the Nozomi on an ordinary ticket.`,
  },
  {
    name: "Regional JR passes",
    bestFor: "Travel concentrated in one area",
    desc: "Cheaper, area-limited passes often beat the national pass: the Kansai WIDE Area Pass (Kyoto/Osaka/Himeji/Okayama), the JR Kyushu Rail Pass, and the Hokuriku Arch Pass (Tokyo–Kanazawa–Osaka). If your trip stays in one region, price these first.",
  },
  {
    name: "Domestic flights",
    bestFor: "Very long hops",
    desc: "For Tokyo–Sapporo or Tokyo–Fukuoka, low-cost carriers (Peach, Jetstar, ANA/JAL specials) are usually cheaper and faster than rail. Book early for the best fares and factor in airport transfer time.",
  },
];

const covered = [
  "Most Shinkansen (Hikari, Sakura, Kodama — not Nozomi/Mizuho)",
  "All JR local and express trains nationwide",
  "JR bus lines",
  "Miyajima Ferry (Hiroshima)",
];

const notCovered = [
  "Nozomi and Mizuho Shinkansen (fastest services)",
  "Tokyo Metro and city subways",
  "Private railways (Kintetsu, Hankyu, etc.)",
];

const steps = [
  {
    title: "Decide which channel first — it is a ¥3,000 decision",
    desc: `Do this before you fly: the JR Group's purchase pages list two ways to buy, its own website and JR-designated agencies abroad, and list stations in Japan only as pick-up and exchange points. Since 1 October 2026 a designated agency charges ¥53,000 for the 7-day Ordinary pass; the JR Group's own site still charges ¥50,000 for the same pass, read on ${PRICE_CHECKED}. That ¥3,000 is the only saving the JR Group publishes, so buy direct unless you want a reseller's own checkout, currency or support.`,
  },
  {
    title: "Keep the booking number or the Exchange Order",
    desc: "Bought online, you get a booking number to collect the pass with. Bought from an agency, you get an Exchange Order — a voucher, not the pass — which must be turned in within three months of its issue date and no earlier than one month before your start date. A lost Exchange Order cannot be replaced with a pass.",
  },
  {
    title: "Collect the pass at a JR office or a passport-reader machine",
    desc: "The JR Group's list includes Narita Airport, Haneda Airport Terminal 3, Kansai Airport and the main stations from Sapporo to Kagoshima-Chuo. Bring the passport with the “Temporary Visitor” stamp or sticker — at an automated immigration gate you have to ask for one. Exchange Orders need a staffed counter; online bookings can also be collected at passport-reader machines in some JR East and JR West stations.",
  },
  {
    title: "Reserve seats and use the gates",
    desc: "Seat reservations on covered trains are included. Book them online before you arrive if you bought on the official site, or at a reserved-seat ticket machine or JR ticket office in Japan.",
  },
];

const tips = [
  {
    title: "Reserve seats — they're free",
    desc: "Seat reservations on covered shinkansen are included with the JR Pass. Reserve on the official site (if you bought there), at a reserved-seat ticket machine or at a JR ticket office to guarantee your seat on busy routes.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    title: "Take Hikari, not Nozomi",
    desc: "The Nozomi and Mizuho are not covered without a NOZOMI MIZUHO Ticket. Hikari and Sakura services are covered and run on the same tracks, a little slower: Kyoto to Tokyo is 2h39 on a Hikari against 2h11 on a Nozomi (JR West timetable, 11 Nov 2026).",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    ),
  },
  {
    title: "Pair with an IC card for city travel",
    desc: "The JR Pass only covers JR lines. Load a Suica or Pasmo with ¥3,000–5,000 for Tokyo Metro, the Osaka Metro, buses, and convenience stores.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
];

/** The five questions in the FAQPage markup, in the order the task set (19 Nov 2026). */
const faqItems: { q: string; a: string; links?: { href: string; label: string }[] }[] = [
  {
    q: "How much is the JR Pass in 2026?",
    a: `The adult Ordinary JR Pass costs ¥53,000 for 7 days, ¥84,000 for 14 days and ¥105,000 for 21 days from a JR-designated agency abroad, the prices in force since 1 October 2026 (up from ¥50,000, ¥80,000 and ¥100,000); the Green Car pass is ¥74,000, ¥116,000 and ¥147,000, and children aged 6 to 11 pay about half. The JR Group's own website still sells the same passes for ¥50,000, ¥80,000 and ¥100,000 (Green ¥70,000, ¥110,000 and ¥140,000) and publishes no end date for that. Read on japanrailpass.net, ${TODAY}.`,
  },
  {
    q: "Did the JR Pass price go up?",
    a: `Yes, on 1 October 2026 (local time where you buy), by ¥3,000 to ¥7,000, about 5 to 6 per cent: the 7-day Ordinary pass went from ¥50,000 to ¥53,000, 14 days from ¥80,000 to ¥84,000 and 21 days from ¥100,000 to ¥105,000; Green Car went from ¥70,000 / ¥110,000 / ¥140,000 to ¥74,000 / ¥116,000 / ¥147,000. The rise applies to passes bought from an overseas agency. The JR Group's release of 9 April 2026 says prices on its own online purchasing service "will remain unchanged for a limited time", and the end of that freeze will be announced when decided. Read ${TODAY}.`,
  },
  {
    q: "Is the JR Pass still worth it after the price increase?",
    a: `Not for the usual first trip. Tokyo → Kyoto → Osaka → Hiroshima → Tokyo costs ¥43,160 in one-way smartEX Hikari and Sakura fares plus the JR local fare Kyoto–Osaka, less than both the ¥53,000 agency price and the ¥50,000 official-site price of the 7-day pass. The pass pays when a week holds two long returns from Tokyo, such as Hiroshima and Kanazawa (¥66,220). Fares read on smart-ex.jp and westjr.co.jp, ${TODAY}.`,
  },
  {
    q: "What is cheaper than the JR Pass?",
    a: `Single shinkansen tickets for one or two long trips (Tokyo–Kyoto is ¥13,650 one way on smartEX's Hikari price), or a regional JR pass when the trip stays in one area: the JR EAST PASS ¥35,000 for 5 days, the Hokuriku Arch Pass ¥35,000 for 7 days, the JR TOKYO Wide Pass ¥16,000 for 3 days, the Kansai WIDE Area Pass ¥12,000 for 5 days and the WEST QR Kansai Area Pass from ¥2,700 for 1 day. Prices read on jreast.co.jp and westjr.co.jp, ${TODAY}.`,
    links: [
      { href: "/guides/transport/jr-east-pass", label: "JR East Pass" },
      { href: "/guides/transport/hokuriku-arch-pass", label: "Hokuriku Arch Pass" },
      { href: "/guides/transport/tokyo-wide-pass", label: "JR Tokyo Wide Pass" },
    ],
  },
  {
    q: "Where is the cheapest place to buy a JR Pass?",
    a: `The JR Group's own website, japanrailpass.net: ¥50,000 for the 7-day Ordinary pass against ¥53,000 as an Exchange Order from a JR-designated agency abroad, ¥3,000 to ¥7,000 less across the range. The JR Group lists no sales at stations in Japan, only pick-up and exchange. A reseller such as Klook sets its own price by date and currency, so compare its yen total with ¥50,000. Whichever you choose, the price is the one shown on the day you pay. Read ${TODAY}.`,
    links: [
      { href: "/guides/transport/tokyo-wide-pass", label: "JR Tokyo Wide Pass" },
      { href: "/guides/attractions/kansai-area-pass", label: "Kansai Area Pass" },
      { href: "/guides/transport/jr-east-pass", label: "JR East Pass" },
    ],
  },
];

const TITLE = "JR Pass Price 2026: New Prices from Oct 1 (¥53,000 7-Day)";
const DESC =
  "JR Pass price 2026: new prices from 1 Oct, ¥53,000 for 7 days (was ¥50,000), ¥84,000 for 14, ¥105,000 for 21. Green, child, old vs new and is it worth it.";

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/transport/jr-pass-guide") } });

export default function JrPassGuidePage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/transport/jr-pass-guide" />
        {hreflangLinks("/guides/transport/jr-pass-guide")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/transport/jr-pass-guide" />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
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
              route: "/guides/transport/jr-pass-guide",
              headline: TITLE,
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
                { "@type": "ListItem", position: 3, name: "Transport", item: "https://www.japan-travel-kit.com/guides/transport" },
                { "@type": "ListItem", position: 4, name: "JR Pass Price 2026", item: "https://www.japan-travel-kit.com/guides/transport/jr-pass-guide" },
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
          <span className={styles.breadCurrent}>JR Pass Price 2026</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            JR Pass Price 2026: New Prices from Oct 1 <br />(¥53,000 7-Day)
          </h1>
          <p className={styles.heroSubtitle}>
            Every JAPAN RAIL PASS price after the 1 October 2026 revision — 7, 14 and 21 days, Ordinary and
            Green, adult and child — and where the old price is still on sale.
          </p>
          <div className={styles.heroBadges}>
            {["Old vs New Prices", "Adult & Child", "Break-Even Routes"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/*
          Answer first (rewritten 29 Nov 2026, R07): the first sentence gives all twelve prices and
          the revision date; the second the official-site price; the third the route sum.
        */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>
              The JR Pass price went up on 1 October 2026: from a JR-designated agency the 7-, 14- and 21-day
              passes now cost ¥53,000, ¥84,000 and ¥105,000 in an Ordinary car (child ¥27,000, ¥42,000 and
              ¥53,000) and ¥74,000, ¥116,000 and ¥147,000 in the Green Car (child ¥37,000, ¥58,000 and ¥74,000).
            </strong>{" "}
            That is ¥3,000 to ¥7,000 more than the old ¥50,000, ¥80,000 and ¥100,000 (Green ¥70,000, ¥110,000
            and ¥140,000), while the JR Group&apos;s own website still sells every pass at the old price
            &ldquo;for a limited time&rdquo;, with no end date announced. A Tokyo → Kyoto → Osaka → Hiroshima →
            Tokyo loop costs {yen(LOOP_HIROSHIMA)} in smartEX Hikari and Sakura fares, so the 7-day pass does not
            pay for it at either price. Prices from japanrailpass.net, the JR Group&apos;s 9 April 2026 release and
            smart-ex.jp, checked {TODAY}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            {/* P01 (29 Nov 2026): the Kansai Area Pass (Klook 5% band) leads; the JR Pass and shinkansen buttons (2%) stay below it. */}
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai only? JR Kansai Area Pass →
            </KlookLink>
            <KlookLink href={jrPassWholeJapan.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR Pass on Klook →
            </KlookLink>
            <KlookLink href={shinkansenTokyoKyoto.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Pass not worth it? Tokyo → Kyoto tickets →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Klook links pay us a commission at no extra cost to you; Klook&apos;s own prices are not quoted
            here because they change by date and currency.
          </p>
          <p className={styles.bodyText}>
            The{" "}
            <Link href="/guides/transport" style={{ color: "var(--text)", fontWeight: 600 }}>Japan transportation guide</Link>{" "}
            sets the regional passes, subways, buses and airport trains beside the JR Pass; for the train-by-train version of the sum above, see the{" "}
            <Link href="/guides/transport/kyoto-to-tokyo-shinkansen" style={{ color: "var(--text)", fontWeight: 600 }}>Kyoto to Tokyo shinkansen</Link>{" "}
            and{" "}
            <Link href="/guides/transport/tokyo-to-osaka-shinkansen" style={{ color: "var(--text)", fontWeight: 600 }}>Tokyo to Osaka shinkansen</Link>{" "}
            guides.
          </p>
        </section>

        {/* Disclosure */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you buy through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/*
          The "Honest Answer" box was removed on 29 Nov 2026 (R07): the first paragraph now answers
          the price, and the price table below is the first table on the page.
        */}
        {/* P01 (11 Dec 2026): Simbye-first eSIM line before the first heading; no eSIM link sat above it. */}
        <EsimQuickLine />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The price</span>
          <h2 className={styles.sectionTitle}>How much is the JR Pass in 2026?</h2>
          <p className={styles.bodyText}>
            <strong>
              ¥53,000 for 7 days, ¥84,000 for 14 and ¥105,000 for 21, adult Ordinary car, bought as an
              Exchange Order from a JR-designated agency outside Japan.
            </strong>{" "}
            Green Car is ¥74,000, ¥116,000 and ¥147,000. Children aged 6 to 11 pay about half. Those are the
            prices in force since the revision on 1 October 2026, and they are what every reseller charges,
            because JR sets the figure and no seller can discount it. Between the two big resellers, what differs
            is the points back and the refund rules — compared in{" "}
            <Link href="/guides/attractions/klook-vs-kkday-japan" style={{ color: "var(--red)", fontWeight: 600 }}>Klook vs KKday for Japan</Link>.
          </p>
          <p className={styles.bodyText}>
            There is a second, cheaper price, and the JR Group publishes it on the same page: a pass bought on
            the official site is still <strong>¥50,000 / ¥80,000 / ¥100,000</strong> Ordinary and ¥70,000 /
            ¥110,000 / ¥140,000 Green — the pre-revision figures. Both tables were read on {TODAY}.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Adult, agency (since 1 Oct)", "Child, agency", "Adult, official site", "Child, official site"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Answer</td>
                    <td colSpan={4} style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>
                      JR Pass price: 7-day Ordinary, adult, ¥53,000 from an agency (child ¥27,000) — ¥50,000 on
                      the JR Group&apos;s official site.
                    </td>
                  </tr>
                  {priceGrid.map((p) => (
                    <tr key={p.pass}>
                      <td className={styles.tdProvider}>{p.pass}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{p.agencyA}</td>
                      <td style={{ fontSize: "0.88rem" }}>{p.agencyC}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--accent)" }}>{p.onlineA}</td>
                      <td style={{ fontSize: "0.88rem" }}>{p.onlineC}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            &ldquo;Child&rdquo; is 6 to 11 at the time of use, on the JR Group&apos;s definition (11 on the
            payment or issue date also counts). Agency prices are charged in local currency at the bank selling
            rate on the day the Exchange Order is issued; official-site prices are paid in yen.
          </p>
          <LastChecked
            sources={[
              { label: "JAPAN RAIL PASS prices (JR Group)", href: "https://japanrailpass.net/en/purchase/price/" },
              { label: "JR Group release, 9 April 2026 (PDF)", href: RELEASE_URL },
            ]}
          />

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            How much is a train pass in Japan?
          </h3>
          <p className={styles.bodyText}>
            <strong>A nationwide JR Pass is ¥53,000 for 7 days (¥50,000 on the official site); a regional JR pass
            costs ¥2,700 to ¥50,000</strong>, from a one-day Kansai Area Pass to a 10-day JR EAST PASS. The
            regional passes did not change on 1 October 2026, so the gap to the nationwide pass is wider than it
            was. Each pass has its own page with the coverage map and the worth-it sums.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass (adult, Ordinary)", "Price", "Length", "Where it goes"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Answer</td>
                    <td colSpan={3} style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>
                      Whole of Japan: ¥53,000 for 7 days. One region: ¥35,000 or less for the JR East, Hokuriku
                      Arch, Tokyo Wide and Kansai passes.
                    </td>
                  </tr>
                  {trainPassRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        {row.href.startsWith("#") ? row.pass : <Link href={row.href}>{row.pass}</Link>}
                      </td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.days}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Children aged 6 to 11 pay half on the five regional passes; JR Pass child prices are in the table
            above. Kansai Area Pass prices from 19 December
            2025 for the 1-, 2- and 4-day versions, as JR West lists them.
          </p>
          <LastChecked
            sources={[
              { label: "JR EAST PASS", href: "https://www.jreast.co.jp/en/multi/pass/eastpass.html" },
              { label: "Hokuriku Arch Pass", href: "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html" },
              { label: "JR TOKYO Wide Pass", href: "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html" },
              { label: "Kansai WIDE Area Pass", href: "https://www.westjr.co.jp/global/en/ticket/pass/kansai_wide/" },
              { label: "WEST QR Kansai Area Pass", href: "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/" },
            ]}
          />
          {/* R07 (29 Nov 2026): the regional passes (Klook 5%) beside the JR Pass (2%), directly under the price table. */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai only? JR Kansai Area Pass →
            </KlookLink>
            <KlookLink href={jrTokyoWidePass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo day trips? JR Tokyo Wide Pass →
            </KlookLink>
            <KlookLink href={jrPassWholeJapan.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JAPAN RAIL PASS on Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Klook sells the nationwide pass at its own price by date and currency, so compare its yen total
            with the table above. Klook links pay us a commission at no extra cost to you.
          </p>
          <KlookSameDayCards heading="Book With Your JR Pass" cards={jrPassSameDayCards} />

          <h2 className={styles.sectionTitle} style={{ marginTop: "2rem" }}>
            Did the JR Pass price go up?
          </h2>
          <p className={styles.bodyText}>
            <strong>Yes, by ¥3,000 to ¥7,000 — about 5 to 6 per cent across the range — on 1 October 2026,
            local time where you buy: the 7-day Ordinary pass went from ¥50,000 to ¥53,000.</strong> The JR
            Group announced it on 9 April 2026, the first revision since October 2023, and the same release says
            prices on its online purchasing service &ldquo;will remain unchanged for a limited time&rdquo;. The
            table below is the whole revision: what each pass cost until 30 September 2026, what an agency
            charges for it now, and what the official site is still charging.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Length", "Until 30 Sep 2026", "From 1 Oct 2026 (agency)", "Official site now"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Answer</td>
                    <td colSpan={4} style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>
                      7-day Ordinary went from ¥50,000 to ¥53,000 at agencies; the official site still charges ¥50,000.
                    </td>
                  </tr>
                  {priceRevision.map((row) => (
                    <tr key={`${row.car}-${row.days}`}>
                      <td className={styles.tdProvider}>{row.car}</td>
                      <td style={{ whiteSpace: "nowrap", fontSize: "0.88rem" }}>{row.days}</td>
                      <td style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{row.before}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{row.after}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--accent)" }}>{row.online}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Adult price first, child (6–11) in brackets. The last two columns are the JR Group&apos;s own two
            price tables on japanrailpass.net, read {PRICE_CHECKED} — one for an Exchange Order issued at an
            overseas sales office, one for buying online. The &ldquo;until 30 Sep 2026&rdquo; column is the
            &ldquo;current price&rdquo; column of the JR Group&apos;s release of 9 April 2026, since the official
            price page only ever shows today&apos;s price. The release promises to announce the end of the online
            price freeze &ldquo;as soon as it is decided&rdquo;; none had been announced on {TODAY}. The price
            page&apos;s only caveat is that &ldquo;prices are subject to change&rdquo;, in which case &ldquo;the price
            indicated as of purchasing online or issuing the Exchange Order will apply&rdquo;.
          </p>
          <LastChecked
            sources={[
              { label: "JR Group release: Price Changes for the Japan Rail Pass (PDF)", href: RELEASE_URL },
              { label: "JAPAN RAIL PASS prices (JR Group)", href: "https://japanrailpass.net/en/purchase/price/" },
              { label: "JNTO: 2026 price increase", href: "https://www.japan.travel/en/ca/news/price-increases-are-coming-to-the-nationwide-japan-rail-pass-2026/" },
            ]}
          />

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            What happens to a JR Pass bought before 1 October 2026?
          </h3>
          <p className={styles.bodyText}>
            <strong>It keeps the price you paid.</strong> The JR Group&apos;s price page says that when prices
            change, &ldquo;the price indicated as of purchasing online or issuing the Exchange Order will
            apply&rdquo;, so nobody is asked for the difference. The deadline still runs, though: an Exchange
            Order has to be turned in for the pass within three months of its issue date, so one issued on
            30 September 2026 has to be exchanged by 29 December 2026, and no earlier than one month before
            your start date (JR Group, {TODAY}).
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            Can I still buy the JR Pass at the old price?
          </h3>
          <p className={styles.bodyText}>
            <strong>On the JR Group&apos;s own site, yes — as things stand on {PRICE_CHECKED}.</strong> The
            online column above is the pre-revision price, and the JR Group has published no closing date for
            it; its own release of 9 April 2026 says online prices &ldquo;will remain unchanged for a limited
            time&rdquo; and that the end will be announced once decided. Treat it as exactly that. The price that applies is the one shown on the day
            you pay — the official page says so in as many words — so it is not a rate you can reserve and come
            back to. From an overseas agency the old price is already gone: that channel moved on 1 October,
            local time where you buy.
          </p>

        </section>

        {/* R07 (29 Nov 2026): official site vs agency vs reseller vs Japan, as its own H2. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Where to buy</span>
          <h2 className={styles.sectionTitle}>Where is the JR Pass cheapest to buy?</h2>
          <p className={styles.bodyText}>
            <strong>
              The JR Pass is cheapest on the JR Group&apos;s own website, japanrailpass.net, at ¥50,000 for the
              7-day Ordinary pass: ¥3,000 less than a JR-designated agency abroad, and up to ¥7,000 less on a
              21-day Green.
            </strong>{" "}
            A reseller such as Klook sets its own price, and stations in Japan are listed for pick-up and
            exchange only.{" "}
            Both prices are the JR Group&apos;s, published side by side on the same page. What a reseller sells
            you instead is its own checkout — your currency, your payment method, its support if something goes
            wrong, and in Klook&apos;s case the regional passes and the shinkansen seats in the same basket.
            That is worth something to some readers and nothing at all to others. If it is worth nothing to you,
            buy direct.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where to buy", "7-day Ordinary, adult", "How it works"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Answer</td>
                    <td colSpan={2} style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>
                      Cheapest: the official website at ¥50,000. Agencies abroad charge ¥53,000; stations in Japan
                      are listed for pick-up and exchange only.
                    </td>
                  </tr>
                  {buyRows.map((row) => (
                    <tr key={row.channel}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.channel}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{row.price}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <LastChecked
            sources={[
              { label: "Purchase online", href: "https://japanrailpass.net/en/purchase/online/" },
              { label: "Purchase at a travel agency overseas", href: "https://japanrailpass.net/en/purchase/overseas/" },
              { label: "Pick-up and exchange locations", href: "https://japanrailpass.net/en/exchange/" },
            ]}
          />
          <p className={styles.bodyText}>
            Three things no price table tells you. The official site&apos;s old price has no published end date
            and applies only on the day you pay, so it cannot be held. The Nozomi ticket a pass holder needs is
            sold only in Japan, from one month before the train, with a limited number of seats per train. And
            if your trip stays in one region, the cheaper pass is usually a regional one: the{" "}
            <Link href="/guides/attractions/kansai-area-pass">Kansai Area Pass</Link> for Kyoto, Osaka and Nara,
            the <Link href="/guides/transport/tokyo-wide-pass">JR Tokyo Wide Pass</Link> ({"¥16,000"}, 3 consecutive days) for Kanto day trips to Kawaguchiko, Nikko or Karuizawa, or
            the <Link href="/guides/transport/hokuriku-arch-pass">JR Hokuriku Arch Pass</Link> ({"¥35,000"}, 7 days) for a Tokyo → Kanazawa → Kyoto and Osaka loop, which
            skips the Tokaido Shinkansen, or the <Link href="/guides/transport/jr-east-pass">JR East Pass</Link>{" "}
            ({"¥35,000"} for 5 consecutive days, {"¥50,000"} for 10) for Tohoku, Niigata and Nagano.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrPassWholeJapan.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Price the JR Pass on Klook →
            </KlookLink>
            <KlookLink href={jrKansaiWideAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Or the Kansai WIDE pass →
            </KlookLink>
            <KlookLink href={jrTokyoWidePass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR Tokyo Wide Pass →
            </KlookLink>
            <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hokuriku Arch Pass →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Those links go to Klook, which pays us a commission at no extra cost to you. No Klook price
            appears on this page: Klook prices change by date, so every figure above is the JR
            Group&apos;s own.
          </p>
        </section>

        <EsimCtaTop />

        {/* Worth it — rebuilt 29 Nov 2026 (R07) as whole routes, one-way smartEX / JR West fares summed. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Worth it?</span>
          <h2 className={styles.sectionTitle}>Is the JR Pass still worth it after the price increase?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Not for the usual first trip: Tokyo → Kyoto → Osaka → Hiroshima → Tokyo costs{" "}
            {yen(LOOP_HIROSHIMA)} in one-way fares, {yen(PASS_7 - LOOP_HIROSHIMA)} less than the ¥53,000 7-day
            pass.</strong> A week pays off only with more long legs than that: the Tokyo → Kanazawa → Kyoto →
            Hiroshima → Tokyo loop ({yen(BIG_LOOP)}) clears the ¥50,000 official-site price but not ¥53,000, and
            two long returns from Tokyo, to Hiroshima and Kanazawa ({yen(TWO_RETURNS)}), clear both.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Route in one week", "One-way fares added up", "Against ¥53,000 (agency)", "Against ¥50,000 (official site)", "Verdict"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Answer</td>
                    <td colSpan={4} style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>
                      Tokyo, Kyoto, Osaka and Hiroshima in one direction: buy single tickets ({yen(LOOP_HIROSHIMA)}).
                      The 7-day pass pays only for two or more long returns in the week.
                    </td>
                  </tr>
                  {routeRows.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.trip}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>
                        {yen(row.fares)}
                        <span style={{ display: "block", fontWeight: 400, color: "var(--text-faint)", fontSize: "0.78rem" }}>
                          {row.calc}
                        </span>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.vs}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.vsOnline}</td>
                      <td style={{ fontSize: "0.86rem", fontWeight: 700, color: row.win ? "var(--accent)" : "var(--text)" }}>
                        {row.verdict}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <LastChecked
            sources={[
              { label: "smartEX reserved-seat prices (JR Central, PDF)", href: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf" },
              { label: "HOKURIKU One-way Ticket (JR West)", href: "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/" },
              { label: "JAPAN RAIL PASS prices", href: "https://japanrailpass.net/en/purchase/price/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            One adult, one way, regular season, reserved Ordinary seat. Tokyo–Kyoto {yen(F.kyoto)}, Tokyo–Shin-Osaka{" "}
            {yen(F.osaka)}, Tokyo–Hiroshima {yen(F.hiroshima)}, Kyoto–Hiroshima {yen(F.kyotoHiroshima)} and
            Shin-Osaka–Hiroshima {yen(F.osakaHiroshima)} are smartEX prices for a trip made only on Hikari,
            Kodama or Sakura trains (the list is dated &ldquo;As of April 1, 2025&rdquo; and was read {TODAY});
            smartEX adds ¥200 in the peak season and ¥400 in the super-peak season, double that on a trip that
            runs across from the Tokaido onto the Sanyo line, such as Tokyo–Hiroshima. Kanazawa → Kyoto{" "}
            {yen(F.kanazawaKyoto)} is JR West&apos;s HOKURIKU One-way Ticket for visitors (Hokuriku Shinkansen and
            Thunderbird via Tsuruga), read {TODAY}; both trains are also on the{" "}
            <Link href="/guides/transport/hokuriku-arch-pass">Hokuriku Arch Pass</Link>. Tokyo–Kanazawa {yen(F.kanazawa)} is JR West&apos;s Kagayaki
            e-ticket fare, read {checkedLabel("2026-11-11")} for our{" "}
            <Link href="/guides/transport/tokyo-to-kanazawa">Tokyo to Kanazawa guide</Link>, and Kyoto → Osaka{" "}
            {yen(F.kyotoOsaka)} is the JR local fare from JR West&apos;s fare table, read {checkedLabel("2026-11-23")}.
            Our <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen">Tokyo to Hiroshima shinkansen guide</Link>{" "}
            has the Nozomi fare for that trip. For ten days, our{" "}
            <Link href="/guides/attractions/japan-10-day-itinerary">10-day Japan itinerary</Link> adds those
            hops in: Tokyo, Kyoto and Osaka with a Hiroshima and Miyajima day trip come to ¥40,630 in JR
            fares, and the Kanazawa version to ¥23,380 &mdash; both short of the ¥53,000 7-day pass.
          </p>
          <p className={styles.bodyText}>
            The table answers the price question only. For how those legs fit into a real trip, day by day, see
            the <Link href="/guides/attractions/japan-10-day-itinerary">10-day Japan itinerary</Link>, the{" "}
            <Link href="/guides/attractions/japan-14-day-itinerary">14-day itinerary</Link> and the{" "}
            <Link href="/guides/attractions/japan-3-week-itinerary">3-week itinerary</Link>, each of which says
            whether its route earns the pass back; for a single Tokyo–Osaka trip, the{" "}
            <Link href="/guides/transport/tokyo-to-osaka-shinkansen">Tokyo to Osaka shinkansen guide</Link> has
            every fare and train. On a 14-day pass the bar is ¥84,000 and on a 21-day pass ¥105,000.
          </p>
          <p className={styles.bodyText}>
            If the sums say no, a regional pass is usually the answer, and each has its own worth-it page: the{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai Area Pass</Link>{" "}
            for Kyoto, Osaka and Nara, the{" "}
            <Link href="/guides/transport/tokyo-wide-pass" style={{ color: "var(--red)", fontWeight: 600 }}>JR Tokyo Wide Pass</Link>{" "}
            for Kanto day trips and the{" "}
            <Link href="/guides/transport/jr-east-pass" style={{ color: "var(--red)", fontWeight: 600 }}>JR East Pass</Link>{" "}
            for Tohoku, Niigata and Nagano. To try your own legs, use the{" "}
            <a href="#jr-pass-calculator" style={{ color: "var(--red)", fontWeight: 600 }}>JR Pass calculator</a> below.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrPassWholeJapan.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Route clears ¥53,000? JR Pass on Klook →
            </KlookLink>
          </div>
        </section>

        {/* What Is the JR Pass? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What Is the JR Pass?</h2>
          <p className={styles.bodyText}>
            The JR Pass (Japan Rail Pass) is a fixed-price rail pass available exclusively to foreign tourists visiting Japan on a temporary visitor visa. It covers unlimited travel on trains, buses, and some ferries operated by Japan Railways Group — the national rail operator.
          </p>
          <p className={styles.bodyText}>
            The pass covers most Shinkansen (bullet trains), all JR local and express trains, JR bus routes, and even the Miyajima Ferry in Hiroshima. One practical rule: <strong>buy it before you fly</strong>. The JR Group lists two ways to buy — its own website and JR-designated agencies abroad — and lists stations in Japan only as places to pick up or exchange the pass, on a passport stamped &ldquo;Temporary Visitor&rdquo;.
          </p>
          <p className={styles.bodyText}>
            The JR Pass was introduced in 1981 to attract foreign tourists. Today it remains one of the most popular travel products for visitors — but after the 2023 price rise and the smaller one on 1 October 2026, whether it saves you anything depends entirely on your itinerary.
          </p>
        </section>

        {/* Calculator */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Calculator</span>
          <h2 className={styles.sectionTitle}>Does the JR Pass Pay Off for Your Route?</h2>
          <p className={styles.bodyText}>
            Tick the long-distance JR legs you&apos;ll actually ride, choose a pass length, and the calculator compares the
            total of individual reserved-seat tickets against the pass price — instantly, no sign-up. Mark the legs you
            will travel in both directions as round trips, and leave out subways, private railways and city buses: the
            pass never covers them, so they can&apos;t count toward break-even. Kintetsu is the private railway
            that catches most visitors out, from Osaka-Namba to Nara and to Ise: it is not on the JR Pass, limited
            express or not, and the{" "}
            <Link href="/guides/transport/kintetsu-rail-pass#jr-pass">Kintetsu Rail Pass</Link> guide compares it with
            the JR routes.
          </p>
          <JrPassCalculator />
        </section>

        {/* Nozomi — the supplement the pass does not include. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Nozomi</span>
          <h2 className={styles.sectionTitle}>Can I use the JR Pass on the Nozomi?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>Only with a separate NOZOMI MIZUHO Ticket, ¥4,960 Tokyo–Kyoto or Tokyo–Shin-Osaka and ¥6,500
            Tokyo–Hiroshima, bought for every ride.</strong> The pass itself covers the Hikari, Kodama and Sakura,
            which take a little longer on the same line, so most pass holders simply ride those. If the week stays
            west of Kyoto, JR West&apos;s 7-day{" "}
            <Link href="/guides/transport/sanyo-sanin-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Sanyo-San&apos;in Area Pass</Link>{" "}
            (¥23,000) includes the Nozomi and Mizuho between Shin-Osaka and Hakata with no extra ticket.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Section (one way)", "NOZOMI MIZUHO Ticket"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Answer</td>
                    <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>
                      A Nozomi round trip Tokyo ⇄ Kyoto on a pass costs ¥9,920 extra; on the Hikari it costs nothing.
                    </td>
                  </tr>
                  {nozomiRows.map((row) => (
                    <tr key={row.section}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.section}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <LastChecked
            sources={[{ label: "japanrailpass.net NOZOMI MIZUHO Ticket", href: "https://japanrailpass.net/en/use/special-ticket/" }]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Same price for Green, reserved and non-reserved seats. It is sold only to pass holders, at JR ticket
            machines and offices in Japan, from one month before the day of travel; seats are limited per train,
            so it can sell out when the train itself still has space. Refunds before travel cost ¥340 (reserved
            or Green) or ¥220 (non-reserved), and a lost ticket is not refunded.
          </p>
        </section>

{/* Buy / Skip */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>The verdict</span>
          <h2 className={styles.sectionTitle}>When to Buy It — and When to Skip It</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>Buy the JR Pass if…</p>
              <ul className={styles.pickList}>
                {buyIt.map((item) => (
                  <li key={item}><span className={styles.proIcon}>✓</span>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>Skip it if…</p>
              <ul className={styles.pickList}>
                {skipIt.map((item) => (
                  <li key={item}><span className={styles.conIcon}>✗</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          {/* R02 (8 Dec 2026): the pass decision ends here, so the passes (Klook 5%) and the eSIM (20%) sit directly under it. */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={jrPassWholeJapan.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Buy-it list? JR Pass on Klook →
            </KlookLink>
            <KlookLink href={jrEastPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              North of Tokyo? JR East Pass →
            </KlookLink>
            <KlookLink href={hokurikuArchPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tokyo–Kanazawa–Osaka? Hokuriku Arch Pass →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai only? Kansai Area Pass →
            </KlookLink>
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Japan eSIM for seat bookings on the go →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Klook links pay us a commission at no extra cost to you. Klook&apos;s prices change by date and
            currency, so the only prices on this page are the JR companies&apos; own.
          </p>
        </section>

        {/* Alternatives */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>If you skip it</span>
          <h2 className={styles.sectionTitle}>What is cheaper than the JR Pass?</h2>
          <p className={styles.bodyText}>
            <strong>Single shinkansen tickets for one or two long trips, or a regional pass when the trip stays
            in one area</strong> — the{" "}
            <Link href="/guides/transport/tokyo-wide-pass" style={{ color: "var(--red)", fontWeight: 600 }}>JR Tokyo Wide Pass</Link>{" "}
            (¥16,000, 3 days) around Tokyo, the{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai Area Pass</Link>{" "}
            in Kyoto and Osaka, the{" "}
            Hokuriku Arch Pass (¥35,000, 7 days) for Tokyo → Kanazawa → Osaka, where our{" "}
            <Link href="/guides/transport/hokuriku-arch-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Hokuriku Arch Pass vs JR Pass</Link>{" "}
            sums show the regional pass is ¥15,000 cheaper than the official-site JR Pass, and the{" "}
            <Link href="/guides/transport/kansai-hokuriku-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai-Hokuriku Area Pass</Link>{" "}
            (¥19,000, 7 days) for a Kansai ⇄ Kanazawa week without Tokyo. How the{" "}
            <Link href="/guides/transport/kansai-hokuriku-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>JR West Kansai Hokuriku Area Pass</Link>{" "}
            differs from the JR Pass, and the ¥9,410 regular Osaka → Kanazawa fare it has to beat, is set out on its own page.
            If the pass doesn&apos;t pay off for your route, you
            have three options — often a mix is best:
          </p>
          <div className={styles.stepsList}>
            {alternatives.map((alt, i) => (
              <div key={alt.name} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{alt.name} <span style={{ fontWeight: 400, color: "var(--text-faint)" }}>— {alt.bestFor}</span></p>
                  <p className={styles.stepDesc}>{alt.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            If the sums say single tickets, the step-by-step on{" "}
            <Link href="/guides/transport/shinkansen-guide" style={{ color: "var(--red)", fontWeight: 600 }}>
              how to buy shinkansen tickets
            </Link>{" "}
            compares smartEX, the station and Klook, and our page on how to{" "}
            <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" style={{ color: "var(--red)", fontWeight: 600 }}>
              book Shinkansen tickets online
            </Link>{" "}
            lines up all four JR sites and two agents; to book without a JR Pass on JR&apos;s own site, follow our{" "}
            <Link href="/guides/transport/smartex-guide" style={{ color: "var(--red)", fontWeight: 600 }}>
              SmartEX in English guide
            </Link>
            . For a deeper look at using the Shinkansen, see our{" "}
            <Link href="/guides/transport/shinkansen-guide" style={{ color: "var(--red)", fontWeight: 600 }}>
              Shinkansen guide
            </Link>{" "}
            and our{" "}
            <Link href="/guides/transport/tokyo-to-kyoto" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo to Kyoto comparison
            </Link>; for the trip back, our{" "}
            <Link href="/guides/transport/kyoto-to-tokyo-shinkansen" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kyoto to Tokyo train guide
            </Link>{" "}
            shows which trains the pass covers leaving Kyoto and what the Nozomi ticket costs.
          </p>
          <p className={styles.bodyText}>
            The JR Pass alternative for a trip north of Tokyo is the{" "}
            <Link href="/guides/transport/jr-east-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR East Pass
            </Link>
            : since 14 March 2026 one pass at ¥35,000 for 5 consecutive days or ¥50,000 for 10 covers every JR East
            line, including the Tohoku, Akita, Yamagata and Joetsu shinkansen and the Hokuriku Shinkansen as far as
            Joetsumyoko. The old Tohoku-area and Nagano/Niigata-area passes stopped being sold on 13 March 2026. It does
            not cover the Tokaido Shinkansen, so it is the cheaper choice only when the trip stays in eastern Japan
            (JR East, checked 2026-12-07). Tokyo → Sendai → Shin-Aomori and back on single tickets is ¥40,780 in
            reserved seats, so the 5-day pass saves ¥5,780 — the{" "}
            <Link href="/guides/transport/jr-east-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR East Pass price and cost breakdown
            </Link>{" "}
            has the leg-by-leg fares and how many returns from Tokyo pay for the pass.
          </p>
          <p className={styles.bodyText}>
            In winter the JR Pass also covers a ski day out of Tokyo: the Joetsu Shinkansen runs direct
            from Tokyo Station to the seasonal GALA Yuzawa station inside the ski resort. Our{" "}
            <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={{ color: "var(--red)", fontWeight: 600 }}>
              Gala Yuzawa day trip from Tokyo
            </Link>{" "}
            guide has the train times, the 2026-27 dates and which cheaper JR East passes also cover it.
          </p>
        </section>

        {/* Regional passes — the 5% Klook band, against the 2% the JR Pass itself pays. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Regional passes</span>
          <h2 className={styles.sectionTitle}>Is a Regional Pass Cheaper Than the JR Pass?</h2>
          <p className={styles.bodyText}>
            <strong>Almost always, if your trip stays in one region — and by a wide margin.</strong> Every
            price below is the operator&apos;s own, read on {PASS_CHECKED}. A four-day JR West Kansai Area
            Pass is ¥6,700, which is roughly an eighth of the ¥53,000 a 7-day nationwide Ordinary pass now
            costs from an agency; the five-day Kansai WIDE Area Pass, the one that adds Sanyo Shinkansen seats,
            is ¥12,000. The October 2026 revision was the nationwide pass, so the gap between it and these
            three is wider than it was in September. The question is never &ldquo;which pass is cheaper&rdquo;
            but whether the cheaper pass reaches the places you are going. In Kyushu, the{" "}
            <Link href="/guides/transport/jr-kyushu-rail-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR Kyushu Rail Pass
            </Link>{" "}
            is ¥15,000 for 3 days of the{" "}
            <Link href="/guides/transport/jr-kyushu-rail-pass#northern-kyushu-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Northern Kyushu Pass
            </Link>{" "}
            or ¥22,000 for 3 days of All Kyushu, prices JR Kyushu has not
            changed in 2026; the 5- and 7-day prices and the break-even against Hakata–Kagoshima-Chuo and Nagasaki
            fares are in our{" "}
            <Link href="/guides/transport/jr-kyushu-rail-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR Kyushu Rail Pass prices
            </Link>{" "}
            table. In Hokkaido, the{" "}
            <Link href="/guides/transport/hokkaido-rail-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR Hokkaido Rail Pass
            </Link>{" "}
            is ¥22,000 for 5 days against ¥53,000 for the 7-day JR Pass, and breaks even on a Sapporo–Hakodate
            return plus the airport train; it does not cover the Hokkaido Shinkansen. In Shikoku, the{" "}
            <Link href="/guides/transport/all-shikoku-rail-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              ALL SHIKOKU Rail Pass
            </Link>{" "}
            is ¥15,000 for 3 days or ¥23,000 for 7 since 1 December 2026, with reserved seats, Kotoden and the
            Kochi trams included; Takamatsu → Kochi → Takamatsu → Matsuyama already costs ¥16,940 in tickets.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Pass", "Price (adult)", "Length", "What it covers"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {regionalPassRows.map((row) => (
                    <tr key={row.pass}>
                      <td className={styles.tdProvider}>
                        {row.pass}
                        <span style={{ display: "block", fontWeight: 400, color: "var(--text-faint)", fontSize: "0.8rem" }}>
                          {row.operator}
                        </span>
                      </td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--sumi)" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.length}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.adds}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            JAPAN RAIL PASS prices are from the JR Group&apos;s own price tables on japanrailpass.net, read on{" "}
            {PRICE_CHECKED}; the three JR West passes are from westjr.co.jp, read on {PASS_CHECKED}. Note the
            two JR Pass figures: buying online is ¥3,000 cheaper on the 7-day Ordinary pass than taking an
            Exchange Order from an overseas agency. One more change to know about — JR West ended sales of the earlier, non-QR
            Kansai Area Pass on 30 September 2026, at ¥2,800 to ¥7,000; passes bought by that date stay valid
            for their period, and the WEST QR version above is what is sold now, ¥100 to ¥300 less at every
            length.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Two things the table cannot show. First, the Kansai Mini Pass is the cheapest of the three but
            cannot carry you on the HARUKA, so it only beats the Area Pass if you are happy to do the airport
            run on the slow Kansai-Airport Rapid — our{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Kansai Area Pass
            </Link>{" "}
            guide{" "}
            works that break-even through, and if your hotel is in Namba rather than on JR, the{" "}
            <Link href="/guides/transport/haruka-vs-nankai-rapit" style={{ color: "var(--red)", fontWeight: 600 }}>
              Haruka vs Nankai Rapi:t comparison
            </Link>{" "}
            shows why the non-JR Rapi:t can be the better airport train. The Tokyo-side equivalent, JR East&apos;s three-day pass for Kanto
            day trips, has its own in our{" "}
            <Link href="/guides/transport/tokyo-wide-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              JR Tokyo Wide Pass guide
            </Link>
            . Second, the passes most tourists actually need in a city are not
            JR products at all, so no JR Pass ever covers them: the{" "}
            <Link href="/guides/attractions/hakone-free-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Hakone Freepass
            </Link>{" "}
            is Odakyu&apos;s, the{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" style={{ color: "var(--red)", fontWeight: 600 }}>
              Osaka Amazing Pass
            </Link>{" "}
            is a metro-and-admissions pass, and the{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket" style={{ color: "var(--red)", fontWeight: 600 }}>
              Tokyo Subway Ticket
            </Link>{" "}
            covers the two subway operators a JR Pass leaves out. Each of those guides carries its own
            operator&apos;s prices, which is why they are not reprinted here.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the Kansai Area Pass on Klook →
            </KlookLink>
            <KlookLink href={jrKansaiMiniPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the Kansai Mini Pass on Klook →
            </KlookLink>
            <KlookLink href={jrKansaiWideAreaPass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check the Kansai WIDE pass on Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Those three links go to Klook, which pays us a commission at no extra cost to you. The prices above are the
            JR companies&apos; own rather than Klook&apos;s, because Klook&apos;s prices
            change by date.
          </p>
        </section>

        {/* The "JR Pass Types & Prices" table moved into the price section on 12 Nov 2026. */}

{/* What Does the JR Pass Cover? */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>Coverage</span>
          <h2 className={styles.sectionTitle}>What Does the JR Pass Cover?</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>Covered</p>
              <ul className={styles.pickList}>
                {covered.map((item) => (
                  <li key={item}><span className={styles.proIcon}>✓</span>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>Not Covered</p>
              <ul className={styles.pickList}>
                {notCovered.map((item) => (
                  <li key={item}><span className={styles.conIcon}>✗</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            Because city transport is never covered, pair the pass with a{" "}
            <Link href="/guides/transport/ic-cards-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              Suica or Pasmo IC card
            </Link>{" "}
            for subways, buses and convenience stores.
          </p>
        </section>

        {/* How to Buy & Use the JR Pass */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How to Buy &amp; Use the JR Pass</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/*
            The second JR Pass CTA, by the collection steps — the point at which a reader who has
            decided yes wants a basket. Klook's pass listings are the 5% band; a single shinkansen
            seat is 2%, which is why the alternatives section below links our own guides instead.
          */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={jrPassWholeJapan.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Buy the JAPAN RAIL PASS on Klook →
            </KlookLink>
            <KlookLink href={jrKansaiAreaPass3276.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Or a Kansai Area Pass instead →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Klook sells the nationwide pass as a reseller, which is the agency column above rather than the
            official-site column — so decide which channel you want before you click. Klook&apos;s own
            figure is not quoted here: Klook prices change by date, so the only prices on this
            page are the JR companies&apos;. Both links pay us a commission at no extra cost to you.
          </p>
        </section>

        <BookingEsimCard lead="Pass sorted? Keep maps and train times on your phone." />

        {/* JR Pass Tips */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Pro tips</span>
          <h2 className={styles.sectionTitle}>JR Pass Tips</h2>
          <div className={styles.whoForGrid}>
            {tips.map((tip) => (
              <div key={tip.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{tip.icon}</div>
                <p className={styles.whoForTitle}>{tip.title}</p>
                <p className={styles.whoForDesc}>{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What the pass does not buy — hotels at 6.5%, the eSIM at 20%. */}
        <KlookTripPrep
          label="Booked alongside"
          heading="What Should You Book With Your JR Pass?"
          intro="A pass covers trains and nothing else, which makes the rest of a rail trip predictable: you need a bed at the station the shinkansen stops at, and you need data, because every reservation and delay notice lives on a web page."
          items={jrPassTripPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Each JR West regional pass now has its own page: the <Link href="/guides/transport/jr-west-all-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>JR West All Area Pass</Link> (Hakata and Kanazawa in one week), the <Link href="/guides/transport/sanyo-sanin-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Sanyo-San&apos;in Area Pass</Link> and the <Link href="/guides/transport/kansai-wide-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai WIDE Area Pass</Link>.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            More regional passes with their own pages: the <Link href="/guides/transport/okayama-hiroshima-yamaguchi-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Okayama-Hiroshima-Yamaguchi Area Pass</Link>, the <Link href="/guides/transport/all-shikoku-rail-pass" style={{ color: "var(--red)", fontWeight: 600 }}>ALL SHIKOKU Rail Pass</Link> (3 days ¥15,000 since 1 December 2026), JR Central&apos;s <Link href="/guides/transport/ise-kumano-wakayama-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Ise-Kumano-Wakayama Area Tourist Pass</Link> and the <Link href="/guides/transport/mt-fuji-shizuoka-area-pass" style={{ color: "var(--red)", fontWeight: 600 }}>Mt. Fuji-Shizuoka Area Tourist Pass Mini</Link>.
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
                <div className={styles.faqBody}>
                  {item.a}
                  {item.links && (
                    <span style={{ display: "block", marginTop: "0.5rem" }}>
                      {item.links.map((l, j) => (
                        <span key={l.href}>
                          {j > 0 ? " · " : ""}
                          <Link href={l.href} style={{ color: "var(--red)", fontWeight: 600 }}>{l.label}</Link>
                        </span>
                      ))}
                    </span>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Added 15 Nov 2026: the Kyushu-only pass for trips that stay south of Hakata. */}
            <Link href="/guides/transport/jr-kyushu-rail-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Kyushu Rail Pass 2026: All, Northern &amp; Southern Prices</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 5 Nov 2026: one return that does not pay for the pass. */}
            <Link href="/guides/attractions/kyoto-day-trip-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 9h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto Day Trip from Tokyo: Train, Cost &amp; Plan (2026)</p>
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
                <p className={styles.relatedTitle}>JR Hokuriku Arch Pass 2026: Price, Coverage & Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-first-time-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>First Time Japan Itinerary (2026): 9 Days, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-osaka-shinkansen" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Osaka Shinkansen: Times, Fares, JR Pass</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 3 Nov 2026: JR East's single regional pass, which beats this one on an eastern-Japan-only trip. */}
            <Link href="/guides/transport/jr-east-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR East Pass 2026: New ¥35,000 Price, Area Map & Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 3 Nov 2026: JR Hokkaido's island pass, the cheaper choice for a fly-in Hokkaido trip. */}
            <Link href="/guides/transport/hokkaido-rail-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Hokkaido Rail Pass 2026: ¥22,000 Price & Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* Added 30 Oct 2026: the regional pass that beats this one outright on a Tokyo-only trip. */}
            <Link href="/guides/transport/tokyo-wide-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Tokyo Wide Pass 2026: ¥16,000 Price, Map &amp; Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/kyoto-to-tokyo-shinkansen" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M12 5v12" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto to Tokyo Shinkansen: Times, Fares, JR Pass</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-nagoya-shinkansen" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M9 9h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Nagoya Shinkansen: Times, Fares, JR Pass</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M9 9h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Hiroshima Shinkansen 2026: Bullet Train Price, Time</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18M5 17V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8" />
                  <path d="M9 9h6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka to Hiroshima Shinkansen (2026): Time and Price</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-kanazawa" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Kanazawa (2026): Kagayaki Times, Seats and Whether a Pass Pays</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/takayama-shirakawago-tour" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18" />
                  <path d="M6 21V12l6-6 6 6v9" />
                  <path d="M10 21v-5h4v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Shirakawa-go & Takayama Day Tour 2026: 3 Departures & Fares</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-10-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan Itinerary 10 Days 2026: Tokyo, Kyoto, Osaka Day by Day</p>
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
            <Link href="/guides/attractions/hakone-free-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v6a3 3 0 0 0 0 6v2H4v-2a3 3 0 0 0 0-6z" />
                  <path d="M12 7v10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hakone Freepass Price 2026: Shinjuku, 2 vs 3 Days, Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-3-week-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan 3 Week Itinerary (2026): 21 Days, JR Pass &amp; Bookings</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/japan-14-day-itinerary" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan 14-Day Itinerary (2026): 2 Weeks in Japan, Day by Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 10h18M5 10V7l7-4 7 4v3" />
                  <path d="M6 10v10M18 10v10M3 20h18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Kyoto and Nara Day Tour From Osaka (2026): Which Itinerary to Book</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 17s2-3 5-3 4 3 7 3 4-3 4-3" />
                  <path d="M5 12l4-7 4 6 2-2 4 5z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Hakone Day Trip From Tokyo (2026): Timed Itinerary, Cost and Tours</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/shinkansen-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Shinkansen Guide 2026: Tickets, Passes &amp; Tips for First-Timers</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-to-kyoto" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="7" r="2" />
                  <circle cx="18" cy="17" r="2" />
                  <path d="M8 7h6a4 4 0 0 1 0 8H10a4 4 0 0 0 0 8" transform="translate(0 -4)" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo to Kyoto (2026): Cheapest &amp; Fastest Ways to Get There</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/ic-cards-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>IC Cards in Japan 2026: Suica, Pasmo &amp; How to Use Them</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/cash-vs-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="22" height="13" rx="2" />
                  <circle cx="12" cy="12.5" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Cash vs Card in Japan (2026): Where Cards Work and Where You Need Yen</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/best-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <path d="M15 2v4a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan 2026: Top 4 Picks Compared</p>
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
            <h2 className={styles.ctaBannerTitle}>Pass pays off for your route?</h2>
            <p className={styles.ctaBannerDesc}>
              If your itinerary clears ¥53,000 of covered JR fares in a week, the 7-, 14- or 21-day pass is
              the version to price — in Ordinary or Green, with the regional passes next to it.
            </p>
            {/*
              Switched 30 Oct 2026 from the bare affiliate URL to the shared constant, so this banner
              and the two CTAs above point at the same listing and pick up the page's ad id.
            */}
            <KlookLink
              href={jrPassWholeJapan.url}
              className={styles.ctaBannerBtn}
              target="_blank"
              rel="sponsored nofollow noopener"
            >
              View JR Pass Options →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
