import Head from "next/head";
import NextStepCards from "../../../components/NextStepCards";
import Link from "next/link";
import BookingEsimCard from "../../../components/BookingEsimCard";
import styles from "../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../components/KlookLink";
import KlookTripPrep from "../../../components/KlookTripPrep";
import {
  icCardsPayBeforeLand,
  jrPassWholeJapan,
  klookEsim,
  osakaAmazingPass,
  osakaMetroDayPass,
  tokyoSubwayTicket,
  naritaExpressRoundTripUrl,
  keiseiSkylinerUrl,
  jrHarukaUrl,
  nankaiRapitUrl,
} from "../../../lib/klook-links";
import { checkedLabel } from "../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import { hreflangLinks } from "../../../components/Hreflang";
import ArrivalQuickBlock from "../../../components/ArrivalQuickBlock";

/**
 * Answer-first pass, 28 Oct 2026.
 *
 * Why. "ic cards", "ic card", "what is ic card", "suica card japan" are
 * definition queries: an AI answer finishes them without anyone opening a page.
 * Over the 28 days to 27 October this page took 26 impressions at position 69 for
 * "ic cards", 12 at 71 for "ic card", and single-figure impressions for the long
 * tail, while Bing showed it 16 times at an average position of 6.81 for no clicks
 * at all. A page that only explains what an IC card is has nothing left to earn.
 *
 * So the first paragraph answers the definition outright, and the sections after it
 * are the parts an assistant cannot finish for the reader: which of the six cards to
 * buy, what each one costs to get and to give back, and whether a pass beats tapping.
 * The Klook routes sit at those two decisions — the pass question and the JR Pass
 * question — plus the airport pick-up section, rather than at the top of the page.
 *
 * Everything with a number against it was read off the operator's own page or press
 * release on the date in the constant below. Where nobody publishes a figure, the
 * cell says so. Three things the previous draft asserted turned out to be wrong or
 * out of date and are corrected here:
 *
 *   1. "Pasmo: Android only" for the mobile version. Apple Pay PASMO exists, and
 *      Apple's own documentation lists Suica, PASMO, ICOCA and TOICA in Wallet;
 *      meanwhile Mobile PASMO for Android needs a FeliCa handset bought in Japan,
 *      which is the restriction that actually matters to a visitor.
 *   2. PASMO PASSPORT, which PASMO sold out and discontinued. Its replacement,
 *      TOURIST PASMO, launched in May 2026 and is a different product with
 *      different prices.
 *   3. The ¥2,000-in-the-machine instruction, which is JR West's published ICOCA
 *      example rather than a universal rule — Suica, PASMO and the visitor cards
 *      are each sold in their own denominations.
 */

/*
 * Rank-fix pass, 11 Nov 2026 (task-jtk-20261111-R02).
 *
 * Google, 28 days to 8 Nov: 159 impressions, 0 clicks, position 41.5, spread over
 * "ic cards", "ic card", "travel cards japan" and "contactless ic card" at 59–71.
 * Bing showed it at 6.70 with one click; its words were "new ic card in japan" and
 * "pasmo card japan". "travel cards japan" also lands on best-travel-card-japan, so
 * this page now says in its title and opening that it is about transit IC cards
 * (Suica, PASMO, ICOCA) and hands credit and debit cards to that page.
 *
 * Re-read on 11 Nov 2026: TOURIST PASMO (pasmo.co.jp/tourist-pasmo — Narita sells
 * ¥2,000 at the Skyliner & Keisei Information Centers, Haneda ¥1,000–¥10,000 from
 * Keikyu machines, 28 days, no deposit, no refund), PASMO's visitor page (the
 * PASMO PASSPORT rules abolished 4 Oct 2024; Android handsets bought abroad
 * generally not supported), JR West's English ICOCA page (¥2,000 including ¥500 at
 * the Kansai-Airport office, ICOCA on Apple Pay) and the App Store listing for
 * Welcome Suica Mobile (iPhone, iOS 17.2+, 180 days, no deposit, no refund). JR
 * East's own pages refused the fetch that day, so the Welcome Suica card figures
 * keep their 28 Oct reading and say so.
 */

/*
 * Rank pass, 18 Nov 2026 (task-jtk-20261118-R08).
 *
 * After the 11 Nov pass Google had the page at 20.9 (332 impressions, 28 days to
 * 15 Nov), but the head term "ic card" sat at 50.4 and the comparison queries
 * ("icoca vs pasmo vs suica vs toica" in four word orders) had no TOICA to land on.
 * So: title and H1 open with "IC Card Japan" and carry "Suica vs PASMO vs ICOCA";
 * the card table gains a bottom-line row and a TOICA row; a Visa-tap table splits
 * this page from contactless-payment-japan (that page is payment in general, this
 * one is the transit IC card); the FAQ is cut to the five questions the ranking pages
 * answer.
 *
 * Re-read on 18 Nov 2026: JR East's Suica and Welcome Suica pages (prices,
 * deposit, 28 days, no refund, ¥220 fee, the ten-year rule), PASMO's TOURIST PASMO
 * and visitor pages, JR West's English ICOCA and ICOCA-on-Apple-Pay pages, JR
 * Central's TOICA purchase, refund and mobile pages, Tokyo Metro's Tap to Ride
 * announcement and Sumitomo Mitsui Card's stera transit operator list.
 */

/*
 * Rank pass, 27 Nov 2026 (task-jtk-20261127-R04).
 *
 * Google, 28 days to 23 Nov: 13.8 (664 impressions, 4 clicks), up from 20.9 at R08.
 * The vs queries sit at 7–10, the short ones ("ic card" 37.2, "japan ic card" 28.6) in
 * the 30s. Title and H1 now lead with "Japan IC Cards"; the opening says in three
 * sentences what a visitor can buy in 2026 and which to pick; the card table gains an
 * issuer column and a PASMO PASSPORT row (no longer sold); the H2s and the FAQPage are
 * the five questions in the task; a "Pay before you land" block sits under the answer.
 *
 * Re-read on 27 Nov 2026 on the operators' own pages: JR East Suica (¥1,000–¥10,000
 * with ¥500 deposit, ¥220 fee, refund examples) and Welcome Suica (sale points, 28
 * days, no refund); PASMO's TOURIST PASMO (Narita ¥2,000, Haneda ¥1,000–¥10,000, no
 * deposit, no refund, 28 days) and visitor page (Android bought abroad generally not
 * compatible; PASMO PASSPORT rules abolished 4 Oct 2024); JR West ICOCA (¥2,000 incl.
 * ¥500 at Kansai-airport, one per person on a foreign passport) and ICOCA on Apple Pay
 * (iPhone 8 / iOS 16.0+, no refund through Wallet); JR Central TOICA purchase (¥2,000,
 * ¥1,500 to spend), refund (balance − ¥220 + ¥500) and iPhone page.
 */

/*
 * Rank pass, 4 Dec 2026 (task-jtk-20261204-R06).
 *
 * Google, 28 days: 12.0 (1,210 impressions, 6 clicks), up from 13.5 at R04. The four-card
 * comparison queries ("icoca vs pasmo vs suica vs toica" in every word order, "toica vs
 * icoca") sit at 7–9; "ic card" and "ic cards" at 32–33. So the title and H1 now lead with
 * the four-card string "Suica vs PASMO vs ICOCA vs TOICA", the description carries "IC card
 * Japan", the opening says in two sentences that all four work everywhere and which one a
 * tourist buys, and a four-row comparison table (home area, visitor version, deposit,
 * refund, iPhone / Android) sits under "Is there any difference". The question H2s and the
 * FAQPage are the four in the task plus the deposit question.
 *
 * Split with contactless-payment-japan: that page is paying by card or phone in shops and
 * at gates in general; this one is the transit IC card. No 301 — different intent.
 *
 * Re-read on 4 Dec 2026: JR East Suica (¥500 deposit, ¥220 fee, cash-only top-up of the
 * plastic card) and Welcome Suica purchase (¥1,000–¥10,000, no deposit, no refund, 28 days);
 * the Welcome Suica Mobile App Store listing and JR East page (top up "through the credit
 * card registered to Apple Pay", 180 days, no refund); TOURIST PASMO; JR West ICOCA (visitor
 * design, ¥2,000 incl. ¥500, foreign passport, 1 per person); JR Central TOICA purchase and
 * refund. Neither JR East nor Apple names the foreign card brands accepted for top-up.
 */

/*
 * ICOCA pass, 31 Dec 2026 (task-jtk-20261231-R02).
 *
 * GSC 28 days to 29 Dec: the comparison queries sit on page one ("icoca vs pasmo vs suica vs
 * toica" 6.6, "toica vs icoca" 4.3), but the ICOCA-only group does not — "icoca card" 29.0,
 * "icoca" 14.8. The top results (JR West's ICOCA guide, trip.com, Klook's blog, Wikipedia) answer
 * "what is an ICOCA card" with price, where to buy, top-up limit, refund, Apple Pay and the
 * ICOCA & HARUKA / KANSAI ONE PASS question. So: one sentence on ICOCA's price and sale points in
 * the opening, a "What Is an ICOCA Card?" section (id="icoca") with a dated table, and "How much is
 * an ICOCA card?" in the FAQ in place of the Suica-on-iPhone question (which keeps its body H2).
 * Title, description, H1 and the comparison tables are unchanged.
 *
 * Read on 31 Dec 2026: westjr.co.jp/global/en/howto/icoca/ (visitor design, ¥2,000 incl. ¥500,
 * Kansai-airport Station Midori-no-madoguchi, foreign passport + Temporary Visitor, 1 per person,
 * charge up to ¥20,000) and /applepay/ (iPhone 8 / iOS 16.0+, Watch Series 3 / watchOS 8.7.1+,
 * top-up from Visa, Mastercard, JCB or Amex cards in Wallet, no refund through Wallet);
 * jr-odekake.net/icoca/purchase/icoca.html (¥2,000 incl. ¥500; some machines ¥1,000–¥10,000; not
 * by credit card), /icoca/guide/refund.html (balance − ¥220 + ¥500; ¥500 only at ¥220 or less;
 * no deposit on Mobile / Apple Pay ICOCA; not 0:50–5:00), /icoca/mobileicoca/ (Osaifu-Keitai app);
 * JR West's 26 Jul 2023 release (ICOCA & HARUKA sales ended 30 Sep 2023); WEST QR HARUKA One-way
 * Ticket (Kyoto ¥2,700, Osaka ¥1,900, Tennoji ¥1,600, not sold by travel agencies in Japan);
 * kansaionepass.com (¥3,000 incl. ¥500, new issue ended) and the 23 Dec 2024 joint notice.
 */

/** The day the ICOCA section's figures were read (R02). */
const ICOCA_CHECKED_ISO = "2026-12-31";
const ICOCA_CHECKED = checkedLabel(ICOCA_CHECKED_ISO);

/** The day the figures were last read, ISO for the "Last checked" lines. */
const LAST_CHECKED_ISO = "2026-12-04";
const TODAY = checkedLabel(LAST_CHECKED_ISO);

/** Official pages read on LAST_CHECKED_ISO. */
const SOURCES = {
  suica: "https://www.jreast.co.jp/multi/en/pass/suica.html",
  welcomeSuica: "https://www.jreast.co.jp/multi/en/welcomesuica/welcomesuica.html",
  welcomeSuicaBuy: "https://www.jreast.co.jp/multi/en/welcomesuica/purchase.html",
  touristPasmo: "https://www.pasmo.co.jp/en/tourist-pasmo/",
  pasmoVisitors: "https://www.pasmo.co.jp/visitors/en/",
  icoca: "https://www.westjr.co.jp/global/en/howto/icoca/",
  icocaApplePay: "https://www.westjr.co.jp/global/en/howto/icoca/applepay/",
  toicaBuy: "https://toica.jr-central.co.jp/purchase/window.html",
  toicaRefund: "https://toica.jr-central.co.jp/howto/various-settings/refund.html",
  toicaIos: "https://toica.jr-central.co.jp/ic/applepay/index.html",
  welcomeSuicaMobile: "https://www.jreast.co.jp/en/multi/welcomesuicamobile/",
  welcomeSuicaMobileApp: "https://apps.apple.com/us/app/id6738336566",
  tokyoMetroTap: "https://www.tokyometro.jp/lang_en/news/223896.html",
  stera: "https://www.smbc-card.com/kamei/stera/transit/index.jsp",
  icocaBuy: "https://www.jr-odekake.net/icoca/purchase/icoca.html",
  icocaRefund: "https://www.jr-odekake.net/icoca/guide/refund.html",
  mobileIcoca: "https://www.jr-odekake.net/icoca/mobileicoca/",
  icocaHarukaEnd: "https://www.westjr.co.jp/global/en/pdf/press_20230726.pdf",
  harukaOneWay: "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/",
  kansaiOnePass: "https://kansaionepass.com/index_en.html",
  kansaiOnePassEnd: "https://www.hanshin.co.jp/press/docs/20241223-toshikotsu-wanpasssyuryo2.pdf",
} as const;

/**
 * ICOCA on its own (31 Dec 2026, R02) — the "icoca card" / "icoca" queries. Every row read on
 * ICOCA_CHECKED_ISO on the source named in it.
 */
const icocaRows: { item: string; value: string; source: string; conclusion?: boolean }[] = [
  {
    item: "Bottom line",
    value:
      "JR West's rechargeable IC card: ¥2,000 including a ¥500 deposit, paid in cash at JR West stations in the ICOCA area; visitors buy the visitor-design card at Kansai-airport Station. It taps on trains, buses and IC-mark shops all over Japan",
    source: "JR West",
    conclusion: true,
  },
  {
    item: "Price",
    value:
      "¥2,000, of which ¥500 is the deposit, so ¥1,500 to spend. Some ticket machines also sell ¥1,000, ¥3,000, ¥5,000 and ¥10,000 cards, deposit included",
    source: "JR West ICOCA purchase page",
  },
  {
    item: "Where to buy",
    value:
      "Midori-no-madoguchi ticket offices at ICOCA-area stations (most of them) and ticket machines with the ICOCA mark (adult cards only); some other railways sell it too. Not with a credit card",
    source: "JR West ICOCA purchase page",
  },
  {
    item: "Visitor-design ICOCA",
    value:
      "JR Ticket Office (Midori-no-madoguchi) at Kansai-airport Station: ¥2,000 including the ¥500 deposit, 1 per person, for a passport issued outside Japan on Temporary Visitor status",
    source: "JR West ICOCA (English)",
  },
  {
    item: "Top-up limit",
    value: "Up to ¥20,000 on the card. Cash top-up at ticket machines, fare-adjustment machines, charge machines and shops",
    source: "JR West ICOCA (English) and top-up page",
  },
  {
    item: "Refund",
    value:
      "Balance less a ¥220 fee, plus the ¥500 deposit, at a JR West station in the ICOCA area; with ¥220 or less on the card, the ¥500 only. Not handled 0:50–5:00",
    source: "JR West ICOCA refund page",
  },
  {
    item: "iPhone / Apple Watch",
    value:
      "ICOCA on Apple Pay: iPhone 8 or later on iOS 16.0+, Apple Watch Series 3 or later on watchOS 8.7.1+. Top up from a Visa, Mastercard, JCB or American Express card in Wallet; no deposit; “cannot be refunded through Apple Wallet”",
    source: "ICOCA on Apple Pay",
  },
  {
    item: "Android",
    value: "Mobile ICOCA runs through the Osaifu-Keitai app; JR West's English ICOCA pages cover iPhone only",
    source: "JR West Mobile ICOCA (Japanese)",
  },
  {
    item: "ICOCA & HARUKA",
    value:
      "No longer sold: JR West ended sales on 30 September 2023. The visitor Haruka discount is now the WEST QR HARUKA One-way Ticket (adult, Kansai-airport to Kyoto ¥2,700, Osaka or Shin-Osaka ¥1,900, Tennoji ¥1,600), sold through travel agencies outside Japan; the ICOCA is a separate purchase",
    source: "JR West release, 26 July 2023; HARUKA One-way Ticket page",
  },
  {
    item: "KANSAI ONE PASS",
    value:
      "An ICOCA-type visitor card, ¥3,000 including the ¥500 deposit, Temporary Visitor passports only. New issue has ended and sale points stop as stock runs out (all by the end of March 2027), when the shop and sight perks also end; existing cards keep working as IC cards",
    source: "kansaionepass.com; joint notice, 23 December 2024",
  },
];

/** Klook's Suica listing — the link already in the Quick Answer box, URL unchanged. */
const SUICA_KLOOK_URL =
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F";

/** The day every operator figure on this page was first read. */
const CHECKED_ISO = "2026-10-28";
const CHECKED = checkedLabel(CHECKED_ISO);

/** The figures re-read on 11 Nov 2026 (TOURIST PASMO, ICOCA, Welcome Suica Mobile, PASMO mobile). */
const RECHECKED = checkedLabel("2026-11-11");

/** Kyoto fares and pass price, from our Kyoto subway and bus pass guide. */
const KYOTO_NOTE = "Kyoto fares from our Kyoto pass guide";

/**
 * JR Pass prices come from our own JR Pass guide, which read the JR Group's price
 * table on this date. A second constant rather than a re-stamp: those figures did
 * not get a fresh check today and should not claim one.
 */
const PASS_CHECKED = checkedLabel("2026-10-26");

/** Osaka Metro and Osaka Amazing Pass prices, from our Osaka pass guide. */
const OSAKA_CHECKED = checkedLabel("2026-10-20");

/**
 * The card-by-card table — the one an assistant can lift whole, which is why every
 * row carries the operator that publishes it.
 *
 * Sources, all read on 28 October 2026: JR East's Suica pages (deposit, the ¥220
 * refund fee, the ten-year rule); the PASMO agreement and visitor pages (the ¥1,000
 * sale price including the ¥500 deposit, the ¥220 handling fee, the ¥20,000 cap);
 * JR West's ICOCA page (¥2,000 including the ¥500 deposit, the ¥220 commission, the
 * ¥20,000 cap); JR East's Welcome Suica pages (no deposit, 28 days, no refund); and
 * the PASMO Committee's 17 April 2026 press release for TOURIST PASMO. The Apple
 * Wallet lines are Apple's own support documentation. Re-read on 11 November 2026:
 * the TOURIST PASMO, ICOCA, Welcome Suica Mobile and Mobile PASMO cells, each of
 * which says which date it carries.
 */
type CardRow = {
  card: string;
  sub: string;
  /** The company that issues the card (column added 27 Nov 2026). */
  issuer: string;
  buy: string;
  deposit: string;
  refund: string;
  valid: string;
  phone: string;
  conclusion?: boolean;
};

const cardRows: CardRow[] = [
  {
    card: "Bottom line",
    sub: "Same national network for all of them",
    issuer: "JR East, PASMO, JR West, JR Central — any one works everywhere",
    buy: "iPhone: add Suica, PASMO or ICOCA in Apple Wallet. Plastic, landing at Narita or Haneda: Welcome Suica or TOURIST PASMO. Kansai Airport or a return trip: ICOCA",
    deposit: "¥500 on Suica, PASMO, ICOCA and TOICA cards; none on the visitor cards or in Wallet",
    refund: "Deposit cards: ¥500 back, balance less ¥220. Visitor cards: nothing back",
    valid: "Visitor cards 28 days (the app 180 days); deposit cards do not expire with use",
    phone: "iPhone, yes. Android bought abroad, generally no",
    conclusion: true,
  },
  {
    card: "Welcome Suica",
    sub: "Visitors only — plastic card",
    issuer: "JR East",
    buy: "Welcome Suica vending machines at Narita Terminal 1, Narita Terminal 2·3 and Haneda Terminal 3 (Tokyo Monorail) stations, and JR EAST Travel Service Centers, JAPAN RAIL CAFÉ TOKYO and the TAKANAWA GATEWAY Travel Service Center; one per person. ¥1,000, ¥2,000, ¥3,000, ¥4,000, ¥5,000 or ¥10,000. Read 4 December 2026",
    deposit: "None — “No need to deposit money to purchase the card”",
    refund: "None — “No refunds are available, regardless of the validity period status or remaining balance”, faulty cards aside",
    valid: "28 days including the day you buy it; invalid on the 29th day",
    phone: "Plastic card only — the phone version is the separate Welcome Suica Mobile app",
  },
  {
    card: "Welcome Suica Mobile",
    sub: "App, visitors only",
    issuer: "JR East",
    buy: "Download the app from the App Store and issue the Suica in it, then top up in the app; no machine involved. Read 11 November 2026",
    deposit: "None — “No deposit or issuance fee is required”",
    refund: "None — “Refunds are not available”, so spend the balance before you leave",
    valid: "180 days from issue; a new one can be issued in the same app",
    phone: "iPhone on iOS 17.2 or later, Apple Watch Series 3 or later. No Android yet: JR East's 21 April 2026 release plans Samsung Galaxy phones sold overseas for the first half of 2027",
  },
  {
    card: "TOURIST PASMO",
    sub: "Visitors only — replaced PASMO PASSPORT",
    issuer: "PASMO (sold by Keisei and Keikyu)",
    buy: "Narita: ¥2,000 at the SKYLINER & KEISEI INFORMATION CENTER in Terminal 1 and Terminal 2 stations. Haneda: ¥1,000, ¥2,000, ¥3,000, ¥4,000, ¥5,000 or ¥10,000 from Keikyu ticket machines at Terminal 1·2 and Terminal 3, credit cards accepted. Read 4 December 2026",
    deposit: "None — the price you pay is the value on the card",
    refund: "None — “Value added to TOURIST PASMO will not be refunded”",
    valid: "28 days from the date of purchase",
    phone: "Plastic card only",
  },
  {
    card: "PASMO PASSPORT",
    sub: "The old visitor PASMO",
    issuer: "PASMO",
    buy: "No longer sold — PASMO lists its rules as abolished on 4 October 2024; TOURIST PASMO is the visitor card now. Read 27 November 2026",
    deposit: "—",
    refund: "—",
    valid: "—",
    phone: "—",
  },
  {
    card: "ICOCA",
    sub: "Osaka, Kyoto, Kansai Airport",
    issuer: "JR West",
    buy: "JR West ticket machines with the ICOCA mark (cash only) and Midori-no-madoguchi offices; JR West names the Kansai-Airport Station office for arrivals, where a visitor-design ICOCA is sold one per person on a foreign passport, ¥2,000. Read 4 December 2026",
    deposit: "¥500, inside a ¥2,000 purchase that leaves ¥1,500 to spend",
    refund: "¥500 back at a JR ticket office in the area, plus any balance less a ¥220 commission (read 28 October 2026). ICOCA in Apple Wallet “cannot be refunded through Apple Wallet”",
    valid: "No expiry published on the pages read",
    phone: "ICOCA on Apple Pay: iPhone 8 or later on iOS 16.0+, Apple Watch Series 3 or later. Read 27 November 2026",
  },
  {
    card: "Suica",
    sub: "Tokyo and eastern Japan",
    issuer: "JR East",
    buy: "Cash at ticket machines in the Suica area; ¥1,000 to ¥10,000 including the deposit. Unregistered cards back on sale since 1 March 2025 after the chip shortage. Read 4 December 2026",
    deposit: "¥500, inside the purchase price",
    refund: "Deposit back plus the balance less a ¥220 handling fee at a JR East station; with under ¥220 left you still get the ¥500",
    valid: "No expiry date, but a card unused for 10 years becomes invalid",
    phone: "iPhone and Apple Watch: add a new Suica in Apple Wallet, no deposit",
  },
  {
    card: "TOICA",
    sub: "Nagoya, Shizuoka",
    issuer: "JR Central",
    buy: "TOICA-marked ticket machines and TOICA counters; one type only, ¥2,000, cash only. Read 4 December 2026",
    deposit: "¥500, inside the ¥2,000 — ¥1,500 to spend",
    refund: "Balance less ¥220, plus the ¥500 deposit; ¥220 or less on the card returns the ¥500 only",
    valid: "No expiry published on the pages read",
    phone: "Since 17 March 2026: TOICA in Apple Wallet, or the Mobile ICOCA app on Android, issues an “ICOCA (TOICA model)” run by JR West",
  },
  {
    card: "PASMO",
    sub: "Tokyo Metro, Toei, private rail and bus",
    issuer: "PASMO operators (Tokyo Metro, Toei, private railways)",
    buy: "Ticket machines and counters of PASMO operators; ¥1,000 including the deposit. Read 28 October 2026",
    deposit: "¥500 — inside the ¥1,000 sale price",
    refund: "¥220 handling fee (or the balance, if smaller), and the ¥500 deposit back",
    valid: "No expiry published on the pages read",
    phone: "iPhone and Apple Watch in Wallet; Android only on phones bought in Japan — PASMO says handsets bought abroad are generally not supported. Read 11 November 2026",
  },
];

/**
 * The four-card comparison (4 Dec 2026, R06) — the table the "suica vs pasmo vs icoca vs
 * toica" queries ask for. Every cell is on the operator pages re-read on LAST_CHECKED_ISO,
 * except the ICOCA iPhone line (ICOCA on Apple Pay, 27 Nov) and the PASMO Android line
 * (PASMO for visitors, 11 Nov).
 */
const vsRows = [
  {
    card: "Bottom line",
    area: "All four work in every IC area of Japan — ten cards in mutual use since 23 March 2013",
    visitor: "Tokyo arrival: Welcome Suica or TOURIST PASMO. Kansai arrival: the visitor-design ICOCA",
    deposit: "¥500 on regular cards; none on the visitor cards or in Apple Wallet",
    refund: "Regular cards: ¥500 back plus the balance less ¥220. Visitor cards: nothing back",
    phone: "iPhone: all four in Apple Wallet. Android bought abroad: PASMO says generally not supported",
    conclusion: true,
  },
  {
    card: "Suica",
    area: "Tokyo and eastern Japan — JR East",
    visitor: "Yes: Welcome Suica (plastic, ¥1,000–¥10,000, 28 days) and Welcome Suica Mobile (iPhone app, 180 days)",
    deposit: "¥500 inside the price; none on Welcome Suica",
    refund: "Balance less ¥220, plus ¥500, at JR East stations; Welcome Suica none",
    phone: "iPhone 7 or later in Wallet; Welcome Suica Mobile on iOS 17.2+. Android: JR East plans Galaxy phones sold overseas for the first half of 2027",
  },
  {
    card: "PASMO",
    area: "Tokyo — Tokyo Metro, Toei, private railways and buses",
    visitor: "Yes: TOURIST PASMO (¥2,000 at Narita, ¥1,000–¥10,000 at Haneda, 28 days)",
    deposit: "¥500 inside ¥1,000; none on TOURIST PASMO",
    refund: "Balance less ¥220, plus ¥500; TOURIST PASMO none",
    phone: "iPhone in Wallet; Android only on phones bought in Japan",
  },
  {
    card: "ICOCA",
    area: "Osaka, Kyoto, Kansai Airport — JR West",
    visitor: "Visitor-design ICOCA at Kansai-Airport Station: ¥2,000 including the ¥500 deposit, non-Japanese passport, 1 per person",
    deposit: "¥500 inside ¥2,000 (¥1,500 to spend)",
    refund: "Balance less ¥220, plus ¥500, at a JR West ticket office; not through Apple Wallet",
    phone: "ICOCA on Apple Pay: iPhone 8 or later, iOS 16.0+. JR West's English page covers iPhone only",
  },
  {
    card: "TOICA",
    area: "Nagoya and Shizuoka — JR Central",
    visitor: "No visitor version",
    deposit: "¥500 inside ¥2,000, cash only (¥1,500 to spend)",
    refund: "Balance less ¥220, plus ¥500; ¥220 or less on the card returns the ¥500 only",
    phone: "In Apple Wallet since 17 March 2026, issued by JR West as an “ICOCA (TOICA model)”",
  },
];

/** The pass-or-card buttons (R06): Tokyo Subway Ticket and Osaka Metro pass at 5%, the Klook eSIM at 20%. */
const passOrCardButtons: { label: string; url: string }[] = [
  { label: "Tokyo Subway Ticket on Klook →", url: tokyoSubwayTicket.url },
  { label: "Osaka Metro Pass on Klook →", url: osakaMetroDayPass.url },
  { label: "Klook Japan eSIM →", url: klookEsim.url },
];

/**
 * Tap-and-go against a pass, with the arithmetic shown. Tokyo Metro's adult fares
 * and the Tokyo Subway Ticket prices were read on tokyometro.jp on 28 Oct 2026; the
 * Osaka figures come from our Osaka pass guide, which read subway.osakametro.co.jp
 * and osp.osaka-info.jp on 20 Oct 2026.
 */
const passRows = [
  {
    option: "IC card, pay as you go",
    price: "Tokyo Metro adult IC fares: ¥178 (1–6 km) to ¥324 (28–40 km)",
    breakeven: "Nothing to break even on — you pay for what you ride",
    note: "The only option that also covers JR, private rail, buses and shops",
  },
  {
    option: "Tokyo Subway Ticket, 24 hours",
    price: "¥1,000 adult / ¥500 child",
    breakeven: "About 5–6 Metro rides inside one 24-hour window",
    note: "Tokyo Metro and Toei only — not JR, so not the Yamanote Line. Visitors only",
  },
  {
    option: "Tokyo Subway Ticket, 48 hours",
    price: "¥1,500 adult / ¥750 child",
    breakeven: "About 4 rides a day",
    note: "Same coverage; the clock runs from first use, not by calendar day",
  },
  {
    option: "Tokyo Subway Ticket, 72 hours",
    price: "¥2,000 adult / ¥1,000 child",
    breakeven: "About 4 rides a day",
    note: "The tier most three-day visitors come out ahead on",
  },
  {
    option: "Tokyo Metro 24-hour Ticket",
    price: "¥700 adult / ¥350 child",
    breakeven: "About 4 Metro rides in 24 hours",
    note: "Tokyo Metro lines only — no Toei. Anyone can buy it, at any Metro machine",
  },
  {
    option: "Osaka Enjoy Eco Card, 1 day",
    price: "¥820 weekday, ¥620 at weekends, ¥310 child any day",
    breakeven: "3–4 rides at the ¥240 two-zone fare",
    note: "Osaka Metro and city buses. Checked " + OSAKA_CHECKED,
  },
  {
    option: "Osaka Amazing Pass, 1 day",
    price: "¥3,500 (2-day ¥5,000)",
    breakeven: "Not on rides alone — it needs three or more paid sights",
    note: "Travel plus about 40 free admissions. Price checked 9 November 2026 on osaka-amazing-pass.com",
  },
];

/**
 * What a day of moving around costs on the card, against the pass that competes with
 * it. Pure arithmetic on the fares in passRows above and the Kyoto pass guide: no
 * figure here that is not already sourced on this page or the guide it links to.
 */
const dayRows = [
  {
    day: "Tokyo, light day — 3 short Metro rides",
    ic: "¥534 at ¥178 a ride (1–6 km)",
    pass: "Tokyo Subway Ticket 24 h, ¥1,000",
    winner: "IC card, by about ¥466",
  },
  {
    day: "Tokyo, busy day — 6 Metro rides",
    ic: "¥1,068 at ¥178 a ride; more on longer rides (up to ¥324)",
    pass: "Tokyo Subway Ticket 24 h, ¥1,000",
    winner: "Pass, narrowly — and more so on longer rides",
  },
  {
    day: "Tokyo, 3 days × 4 Metro rides",
    ic: "¥2,136 at ¥178 a ride",
    pass: "Tokyo Subway Ticket 72 h, ¥2,000",
    winner: "Pass, by ¥136 or more",
  },
  {
    day: "Osaka, weekday — 4 rides at the ¥240 fare",
    ic: "¥960",
    pass: "Enjoy Eco Card, ¥820 weekday (¥620 weekend)",
    winner: "Pass, by ¥140 (¥340 at the weekend)",
  },
  {
    day: "Osaka, 2 rides",
    ic: "¥480",
    pass: "Enjoy Eco Card, ¥620–¥820",
    winner: "IC card",
  },
  {
    day: "Kyoto, temple day — 5 city-bus rides at ¥230",
    ic: "¥1,150",
    pass: "Subway & Bus 1-Day Pass, ¥1,100",
    winner: "Pass, by ¥50 — IC card below five rides",
  },
];

/** Where a tap works, with the operator page behind each row. The first row is the answer. */
const whereRows = [
  {
    place: "Bottom line",
    works: "Almost everywhere you move",
    note: "Trains, subways and buses in every IC area, plus shops, vending machines and coin lockers showing the IC mark. Not across two IC areas in one journey, and not for a reserved or limited-express seat",
  },
  {
    place: "Trains and subways",
    works: "Yes",
    note: "JR, Tokyo Metro, Toei, Osaka Metro, Kyoto subway and the private railways, across the areas of the ten mutually usable cards (Kitaca, PASMO, Suica, TOICA, manaca, ICOCA, PiTaPa, SUGOCA, nimoca, Hayakaken) since 23 March 2013",
  },
  {
    place: "Buses",
    works: "Yes, in IC areas",
    note: "City buses in Tokyo, Osaka and Kyoto; a top-up made on a bus stops at ¥10,001",
  },
  {
    place: "Convenience stores",
    works: "Yes",
    note: "7-Eleven lists transit IC money alongside credit, debit and the code-payment apps",
  },
  {
    place: "Vending machines",
    works: "Where the IC mark is shown",
    note: "Coca-Cola's multi-money machines list all ten cards; what one machine takes differs machine by machine",
  },
  {
    place: "Coin lockers",
    works: "Yes, where the IC mark is shown",
    note: "JR East: the card both pays for the locker and works as its key; no part-payment in cash",
  },
  {
    place: "Taxis",
    works: "Many, in big cities",
    note: "km Taxi in Tokyo lists Suica, PASMO, ICOCA and seven more",
  },
  {
    place: "Shinkansen and reserved expresses",
    works: "Fare only",
    note: "The limited-express or seat ticket is a separate purchase, so a bare tap does not buy a seat",
  },
];

/**
 * IC card against a contactless Visa at the gate — the split from
 * contactless-payment-japan, which covers paying in general. Kanto row from Tokyo
 * Metro's announcement and the operator list from stera transit, both read on
 * LAST_CHECKED_ISO; the Osaka Metro, Nankai and Fukuoka details are the operator
 * figures our contactless payment guide read on 12 Nov 2026.
 */
const tapRows = [
  {
    where: "Bottom line",
    ic: "Works on every IC-area operator, JR included",
    visa: "Works on a growing list of subways and private lines, not JR East",
    note: "Carry an IC card; treat the Visa tap as a back-up, not a replacement",
    conclusion: true,
  },
  {
    where: "Tokyo Metro, Toei and 9 other Kanto private lines",
    ic: "Yes",
    visa: "Yes — 11 operators, 54 lines, 729 stations in mutual use since 25 March 2026",
    note: "Tokyo Metro: lines and stations covered vary by operator, more to be added",
  },
  {
    where: "JR East — Yamanote Line, Narita Express, JR lines in Tokyo",
    ic: "Yes",
    visa: "Not in Tokyo Metro's list of eleven, nor in the stera transit operator list",
    note: "The gap that keeps an IC card necessary in Tokyo",
  },
  {
    where: "Osaka Metro",
    ic: "Yes",
    visa: "Yes — listed in stera transit; all stations since 29 October 2024 (Osaka Metro, read 12 November 2026)",
    note: "Mastercard added from 4 March 2025",
  },
  {
    where: "Nankai (Namba – Kansai Airport)",
    ic: "Yes",
    visa: "Yes — listed in stera transit; 97 of 105 stations (Nankai, read 12 November 2026)",
    note: "The Rapi:t seat is still a separate ticket",
  },
  {
    where: "JR West — Kyoto, Osaka JR lines, Haruka",
    ic: "Yes (ICOCA area)",
    visa: "Not in the stera transit operator list",
    note: "Tap an IC card; buy the Haruka seat separately",
  },
  {
    where: "Fukuoka City Subway",
    ic: "Yes",
    visa: "Yes — listed in stera transit; daily cap ¥640 (Fukuoka City Subway, read 12 November 2026)",
    note: "The cap makes a Visa tap behave like a day pass",
  },
  {
    where: "Convenience stores",
    ic: "Yes",
    visa: "Yes",
    note: "7-Eleven lists both transit IC money and Visa, Mastercard, JCB and Amex",
  },
];

const doesNotWork = [
  "One journey that crosses from one IC area into another — the mutual-use rules do not allow it, commuter-pass exceptions aside",
  "A shinkansen seat: the limited-express ticket is a separate purchase from the fare, so a bare tap at the gate will not board one",
  "Temples, shrines and most market stalls, where no operator publishes card acceptance at all",
  "A balance above ¥20,000 — both PASMO and JR West cap the card there",
  "PiTaPa shopping: PASMO's own page notes PiTaPa sits outside the electronic-money side of the mutual-use scheme",
];

const steps = [
  {
    title: "Decide between a deposit card and a visitor card first",
    desc: `A Suica, PASMO or ICOCA costs ¥500 in deposit that you can get back; a Welcome Suica or a TOURIST PASMO costs no deposit and expires after 28 days with no refund of what is left on it. The deposit card is the better buy if you expect to come back, because the balance does not expire. Checked ${CHECKED}.`,
  },
  {
    title: "At a station machine: buy a Suica or a PASMO",
    desc: `Suica comes from a JR East ticket machine inside the Suica area, PASMO from the machines and counters of the PASMO Committee operators — Tokyo Metro, Toei, the private railways and the bus companies, whose sale points differ by operator. Both unregistered and registered versions have been on sale again since 1 March 2025, after the semiconductor shortage that stopped them in 2023. PASMO's own sale price is ¥1,000 including the ¥500 deposit. Checked ${CHECKED}.`,
  },
  {
    title: "At Kansai Airport: buy an ICOCA at the ticket office",
    desc: `JR West names the Midori-no-madoguchi at Kansai-Airport Station and prices a new ICOCA at ¥2,000 including the ¥500 deposit, which leaves ¥1,500 to spend. The card can then be topped up to ¥20,000 and used, in JR West's words, “all across Japan on railways and buses, and at stores displaying the IC or ICOCA mark”. Checked ${CHECKED}.`,
  },
  {
    title: "On an iPhone: make one in the Wallet app, with no card at all",
    desc: `Apple's own instructions are Add → Transit Card → pick Suica, PASMO, ICOCA or TOICA → Add New Card → choose an amount. There is no ¥500 deposit, because there is no plastic to hand back, and no queue at a machine. Express Mode — tapping without unlocking the phone — is switched on automatically for your first transit card and can only be on for one card at a time. Checked ${CHECKED}.`,
  },
  {
    title: "Top up at a machine, or in the app",
    desc: `Any ticket machine marked チャージ takes cash and updates the balance instantly, and the JR East machines in the Suica area let you switch the display language before you start. The ceiling is ¥20,000 on PASMO and ICOCA alike, and ¥10,001 when you top up on a bus. Checked ${CHECKED}.`,
  },
];

const mobileSections = [
  {
    title: "iPhone and Apple Watch",
    desc: "Apple lists Suica, PASMO, ICOCA and TOICA for Wallet. You need an iPhone 8 or 8 Plus or later — iPhone 7 or later for Suica specifically — or an Apple Watch Series 3 or later, Series 2 or later if it was bought in Japan, plus an Apple Account with two-factor authentication and an eligible payment card already in Wallet.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Android: check where the phone was bought",
    desc: "Mobile PASMO needs a FeliCa-equipped Android phone running Android 6.0 or later with the Osaifu-Keitai app, and PASMO states that Android handsets bought outside Japan are generally not supported and that the service is in Japanese only. A phone bought abroad is usually a plastic card or an iPhone decision, not an Android one.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="9" y1="14" x2="9" y2="14" />
        <line x1="12" y1="14" x2="12" y2="14" />
        <line x1="15" y1="14" x2="15" y2="14" />
      </svg>
    ),
  },
  {
    title: "Welcome Suica Mobile, for visitors",
    desc: "JR East released an iOS-only app for overseas visitors on 6 March 2025 that issues and tops up a Suica, valid for 180 days from issue, with no deposit or issuance fee and no refund of the balance, and sells ticketless express seats on the Narita Express and other limited expresses. It needs iOS 17.2 or later; JR East's 21 April 2026 release plans a version for Samsung Galaxy phones sold overseas in the first half of 2027. Some countries' rules mean you may not be able to set it up until you have landed.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.18 12 19.79 19.79 0 0 1 1.07 3.4 2 2 0 0 1 3.07 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z" />
      </svg>
    ),
  },
];

/**
 * The Klook routes. Three slots, each behind an answer that leaves a decision open:
 * the pass question (5% band), the JR Pass question (5%), and the airport pick-up
 * section (5% transport plus the 20% eSIM). The existing Suica CTA in the Quick
 * Answer box is untouched.
 */
type KlookPath = { label: string; why: string; cta: string; url: string };

const passPaths: KlookPath[] = [
  {
    label: "Tokyo Subway Ticket (24 / 48 / 72 hour)",
    why: "The pass the arithmetic above is about. It is sold to visitors only, so booking it is the version that does not involve finding the right counter on arrival.",
    cta: "Check the subway ticket →",
    url: tokyoSubwayTicket.url,
  },
  {
    label: "Osaka Amazing Pass (1-day / 2-day)",
    why: "Osaka's answer bundles the Metro and the city buses with more than 40 admissions — the half of the value an IC card cannot price against at all.",
    cta: "Check the Osaka pass →",
    url: osakaAmazingPass.url,
  },
];

/**
 * The buttons straight after the cost tables (11 Nov 2026): the two city passes and
 * the two airport trains at 5%, and the Klook eSIM at 20%. Existing constants only —
 * no new links or ad ids.
 */
const costButtons: { label: string; url: string }[] = [
  { label: "Tokyo Subway Ticket on Klook →", url: tokyoSubwayTicket.url },
  { label: "Osaka Amazing Pass on Klook →", url: osakaAmazingPass.url },
  { label: "Narita Express round trip →", url: naritaExpressRoundTripUrl },
  { label: "JR Haruka from Kansai Airport →", url: jrHarukaUrl },
  { label: "Klook Japan eSIM →", url: klookEsim.url },
];

const jrPassPaths: KlookPath[] = [
  {
    label: "JAPAN RAIL PASS (7, 14 or 21 day)",
    why: "Worth pricing against your own route before you commit, because it covers JR and nothing else — the subway, the private lines and the buses stay on the IC card either way.",
    cta: "Check the JR Pass →",
    url: jrPassWholeJapan.url,
  },
];

const airportPaths: KlookPath[] = [
  {
    label: "Narita Express (N'EX) round-trip ticket",
    why: "A reserved seat rather than a fare, so no tap at a gate produces one — and it is the train that leaves from the station where the Welcome Suica machines are.",
    cta: "Check the N'EX round trip →",
    url: naritaExpressRoundTripUrl,
  },
  {
    label: "Keisei Skyliner ticket",
    why: "Same point on the Keisei side: the Skyliner seat is a separate purchase from the fare, and Keisei-Ueno puts you where a PASMO is easy to top up.",
    cta: "Check the Skyliner ticket →",
    url: keiseiSkylinerUrl,
  },
  {
    label: "JR Haruka airport express ticket",
    why: "The Kansai Airport train, from the station whose Midori-no-madoguchi is where JR West tells arrivals to buy an ICOCA.",
    cta: "Check the Haruka ticket →",
    url: jrHarukaUrl,
  },
  {
    label: "Nankai Limited Express Rapi:t ticket",
    why: "The Nankai alternative into Namba — again a reserved seat, which the IC card beside it cannot buy.",
    cta: "Check the Rapi:t ticket →",
    url: nankaiRapitUrl,
  },
  {
    label: "Klook Japan eSIM",
    why: "An IC card balance is read from a screen, and the station app that tells you which line to tap onto needs data before you have found the Wi-Fi.",
    cta: "See eSIM options on Klook →",
    url: klookEsim.url,
  },
];

/**
 * The five questions in task-jtk-20261127-R04 (27 Nov 2026), each also a body H2, and
 * the only ones in the FAQPage markup. "Suica vs PASMO vs ICOCA" and "Is there a new IC
 * card" keep their own question headings in the body.
 */
/* 4 Dec 2026 (R06): the four questions in task-jtk-20261204-R06 plus the deposit one. */
const faqItems = [
  {
    q: "Is there any difference between Suica, PASMO, ICOCA and TOICA?",
    a: `Not in where they work: all four are among the ten IC cards in mutual use since 23 March 2013, so each pays trains, subways, buses and IC-mark shops across Japan. The differences are the issuer and home area — Suica (JR East, Tokyo), PASMO (Tokyo's subway and private railways), ICOCA (JR West, Osaka and Kyoto), TOICA (JR Central, Nagoya) — the start price (PASMO ¥1,000; ICOCA and TOICA ¥2,000; each including a ¥500 deposit) and the visitor versions: Welcome Suica and TOURIST PASMO take no deposit, last 28 days and refund nothing, and TOICA has no visitor version. Checked ${TODAY}.`,
  },
  /* 31 Dec 2026 (R02): the ICOCA price question in place of "Can I add Suica to iPhone with a foreign card?" (body H2 kept). */
  {
    q: "How much is an ICOCA card?",
    a: `¥2,000, which includes a ¥500 deposit, so ¥1,500 is on the card to spend; some JR West ticket machines also sell ¥1,000, ¥3,000, ¥5,000 and ¥10,000 cards with the deposit included. JR West sells it at Midori-no-madoguchi offices and ICOCA-mark machines in the ICOCA area, for cash only, and sells a visitor-design ICOCA at ¥2,000 at the Kansai-airport Station ticket office to Temporary Visitor passport holders, 1 per person. Top it up to ¥20,000. Handing it back returns the balance less ¥220 plus the ¥500. ICOCA in Apple Wallet has no deposit. Checked ${ICOCA_CHECKED}.`,
  },
  {
    q: "Can I use ICOCA in Tokyo?",
    a: `Yes. ICOCA is one of the ten mutually usable IC cards, so an ICOCA bought at Kansai Airport taps through JR East, Tokyo Metro, Toei and Tokyo's buses, and a Suica or PASMO works the same way in Osaka and Kyoto. The limits: one journey cannot cross from one IC area into another, so Tokyo to Osaka is a shinkansen ticket rather than a tap, and an ICOCA card is refunded at JR West ticket offices, so hand it back before you leave Kansai if you want the ¥500. Checked ${CHECKED}; ICOCA ${TODAY}.`,
  },
  {
    q: "Which IC card should tourists buy in 2026?",
    a: `On an iPhone, add a Suica, PASMO or ICOCA in Apple Wallet — no plastic, no deposit. With a plastic card and a trip of under four weeks, buy a Welcome Suica (Narita and Haneda Terminal 3 stations, ¥1,000–¥10,000) or a TOURIST PASMO (¥2,000 at Narita, ¥1,000–¥10,000 at Haneda): no deposit, valid 28 days, the leftover balance not refunded. Arriving at Kansai Airport, or coming back to Japan later, buy an ICOCA at ¥2,000 including a ¥500 deposit you get back. PASMO PASSPORT is no longer sold. All of them work on the same national network. Checked ${TODAY}.`,
  },
  {
    q: "Can I get my IC card deposit back?",
    a: `Yes, on Suica, PASMO, ICOCA and TOICA cards. Hand the card back at the issuing company's station: you get the ¥500 deposit plus the balance, less a ¥220 handling fee taken from the balance — JR East's example is ¥1,000 on the card refunding ¥1,280, and an empty card still refunding ¥500. A Suica can only go back to JR East stations. Welcome Suica, Welcome Suica Mobile and TOURIST PASMO take no deposit and refund nothing, and ICOCA in Apple Wallet cannot be refunded through Wallet. Checked ${TODAY}; PASMO's fee ${CHECKED}.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/transport/ic-cards-japan") } });

/**
 * The search terms stay verbatim in the title, the H1 and the description. "IC Card
 * Japan" leads (18 Nov 2026: the head term "ic card" and "ic card japan"), then the
 * Suica vs PASMO vs ICOCA comparison the ranking pages use. 56 characters, inside the
 * 60 the en budget allows. "Transit IC card" in the
 * opening keeps "travel cards japan" readers who want a credit card heading to
 * best-travel-card-japan instead (11 Nov 2026).
 */
/*
 * 27 Nov 2026 (task-jtk-20261127-R04): "Japan IC Cards" leads, then the vs string and
 * "(Which to Get)". The comparison queries already sit at 7–10; the short ones
 * ("ic card", "ic card japan", "japan ic card") at 28–38, so the head words move to
 * the front. 59 characters, so the brand stays off.
 */
/*
 * 4 Dec 2026 (R06): the four-card string the vs queries use leads, then "Which IC Card in
 * Japan?". 57 characters, so the brand stays off; the year is in the H1. "IC card Japan"
 * opens the description.
 */
const TITLE = "Suica vs PASMO vs ICOCA vs TOICA: Which IC Card in Japan?";
const DESCRIPTION =
  "IC card Japan 2026: Suica vs PASMO vs ICOCA vs TOICA all work nationwide. Which tourists should buy, Welcome Suica and TOURIST PASMO, ¥500 deposit, iPhone.";

/** One Klook slot — same shape as components/KlookTripPrep.tsx, inline so it can sit behind a specific answer. */
function KlookPicks({ items }: { items: KlookPath[] }) {
  return (
    <ul className={styles.pickList} style={{ marginTop: "1rem" }}>
      {items.map((item) => (
        <li key={item.url}>
          <span className={styles.proIcon}>▸</span>
          <span>
            <strong>{item.label}</strong> — {item.why}{" "}
            <KlookLink
              href={item.url}
              target="_blank"
              rel="sponsored nofollow noopener"
              style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}
            >
              {item.cta}
            </KlookLink>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function IcCardsJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/transport/ic-cards-japan" />
        {hreflangLinks("/guides/transport/ic-cards-japan")}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/transport/ic-cards-japan" />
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
              route: "/guides/transport/ic-cards-japan",
              headline: TITLE,
              description: DESCRIPTION,
              updated,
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
          <span className={styles.breadCurrent}>IC Cards: Suica vs PASMO vs ICOCA vs TOICA</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated {updated.label}
          </p>
          <h1 className={styles.heroTitle}>
            Suica vs PASMO vs ICOCA vs TOICA (2026): <br />Which IC Card in Japan?
          </h1>
          <p className={styles.heroSubtitle}>
            Transit IC cards for tourists: Welcome Suica, Welcome Suica Mobile, TOURIST PASMO, ICOCA, TOICA and the
            regular cards — where to buy each, the deposit, the expiry and the refund.
          </p>
          <div className={styles.heroBadges}>
            {[`Checked ${TODAY}`, "Operator prices only", "Seven cards compared"].map((t) => (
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

        {/* The answer, in the first paragraph */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>
              Suica, PASMO, ICOCA and TOICA all work on the same national network — trains, subways, buses and
              IC-mark shops in every one of the ten mutual-use IC areas — so a tourist simply adds one to Apple Wallet
              on an iPhone (no deposit), or buys a Welcome Suica or TOURIST PASMO on landing at Narita or Haneda, or
              an ICOCA at Kansai Airport.
            </strong>{" "}
            <strong>
              The two visitor cards cost ¥1,000–¥10,000 (TOURIST PASMO ¥2,000 at Narita) with no deposit, last 28
              days and refund nothing, while a regular Suica, PASMO, ICOCA or TOICA holds a ¥500 deposit that comes
              back with the balance less a ¥220 fee (ICOCA and TOICA cost ¥2,000 including it).
            </strong>{" "}
            {/* R02 (31 Dec 2026): the ICOCA price and sale points in one sentence. */}
            An <a href="#icoca" style={{ color: "var(--accent)", fontWeight: 600 }}>ICOCA card</a> is ¥2,000 in cash
            (¥1,500 to spend) at JR West ticket offices and ICOCA-mark machines in Kansai, and visitors buy a
            visitor-design one at the Kansai-airport Station ticket office — checked on JR West&apos;s pages{" "}
            {ICOCA_CHECKED}. JR East&apos;s Welcome Suica Mobile app gives iPhone users a 180-day Suica, an Android phone bought outside
            Japan is generally not supported, and PASMO PASSPORT is no longer sold. Read on JR East&apos;s,
            PASMO&apos;s, JR West&apos;s and JR Central&apos;s own pages {TODAY}.
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Which card</p>
                <p className={styles.verdictStatValue}>Suica, PASMO or ICOCA — same network</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Deposit</p>
                <p className={styles.verdictStatValue}>¥500, refundable (¥220 fee on the balance)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>No-deposit visitor cards</p>
                <p className={styles.verdictStatValue}>Welcome Suica &amp; TOURIST PASMO, 28 days</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>On an iPhone</p>
                <p className={styles.verdictStatValue}>Suica, PASMO, ICOCA or TOICA in Wallet</p>
              </div>
            </div>
            <KlookLink href={SUICA_KLOOK_URL} className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
              Get Suica on Klook →
            </KlookLink>
          </div>
        </div>

        {/* The card-by-card table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>At a glance</span>
          <h2 className={styles.sectionTitle}>Is There Any Difference Between Suica, PASMO, ICOCA and TOICA?</h2>
          <p className={styles.bodyText}>
            Not on the train: Suica, PASMO, ICOCA and TOICA all tap through the same national network, and the regular
            cards share the ¥500 deposit and the ¥220 refund fee. What differs is the issuer and home area, the start
            price (PASMO ¥1,000; ICOCA and TOICA ¥2,000) and whether there is a no-deposit visitor version — Suica and
            PASMO have one, ICOCA has a visitor design with the deposit, TOICA has none.
          </p>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="transport-esim-h2" lead="Data for maps and train apps from the moment you land:" />
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Card</th>
                    <th>Home area — issuer</th>
                    <th>Visitor version</th>
                    <th>Deposit</th>
                    <th>Refund</th>
                    <th>iPhone / Android</th>
                  </tr>
                </thead>
                <tbody>
                  {vsRows.map((row) => (
                    <tr key={row.card} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "110px" }}>{row.card}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "160px" }}>{row.area}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.visitor}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "140px" }}>{row.deposit}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "180px" }}>{row.refund}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED_ISO}.{" "}
            <a href={SOURCES.suica} target="_blank" rel="noopener">JR East Suica</a>,{" "}
            <a href={SOURCES.welcomeSuicaBuy} target="_blank" rel="noopener">Welcome Suica</a>,{" "}
            <a href={SOURCES.welcomeSuicaMobile} target="_blank" rel="noopener">Welcome Suica Mobile</a>,{" "}
            <a href={SOURCES.touristPasmo} target="_blank" rel="noopener">TOURIST PASMO</a>,{" "}
            <a href={SOURCES.icoca} target="_blank" rel="noopener">JR West ICOCA</a>,{" "}
            <a href={SOURCES.toicaBuy} target="_blank" rel="noopener">JR Central TOICA</a> and{" "}
            <a href={SOURCES.toicaRefund} target="_blank" rel="noopener">TOICA refund</a>. ICOCA on iPhone read 27
            November 2026; PASMO on Android 11 November 2026.
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>
            Every card, including the visitor versions, side by side
          </h3>
          <p className={styles.bodyText}>
            Where each is sold, what it costs to start, whether it expires, and whether it lives on your phone — the
            eight products below, with the operator&apos;s own wording and the date it was read; where nobody publishes
            a figure, the cell says so.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Card</th>
                    <th>Issued by</th>
                    <th>Where to buy</th>
                    <th>Deposit</th>
                    <th>Refund</th>
                    <th>Valid for</th>
                    <th>iPhone / Android</th>
                  </tr>
                </thead>
                <tbody>
                  {cardRows.map((row) => (
                    <tr key={row.card} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>
                        {row.card}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{row.sub}</span>
                      </td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "120px" }}>{row.issuer}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "220px" }}>{row.buy}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)" }}>{row.deposit}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.refund}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)" }}>{row.valid}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED_ISO}. Sources:{" "}
            <a href={SOURCES.suica} target="_blank" rel="noopener">JR East Suica</a>,{" "}
            <a href={SOURCES.welcomeSuicaBuy} target="_blank" rel="noopener">JR East Welcome Suica</a>,{" "}
            <a href={SOURCES.touristPasmo} target="_blank" rel="noopener">TOURIST PASMO</a>,{" "}
            <a href={SOURCES.pasmoVisitors} target="_blank" rel="noopener">PASMO for visitors</a>,{" "}
            <a href={SOURCES.icoca} target="_blank" rel="noopener">JR West ICOCA</a>,{" "}
            <a href={SOURCES.icocaApplePay} target="_blank" rel="noopener">ICOCA on Apple Pay</a>,{" "}
            <a href={SOURCES.toicaBuy} target="_blank" rel="noopener">JR Central TOICA purchase</a>,{" "}
            <a href={SOURCES.toicaRefund} target="_blank" rel="noopener">TOICA refund</a> and{" "}
            <a href={SOURCES.toicaIos} target="_blank" rel="noopener">TOICA on iPhone</a>. PASMO&apos;s card price and
            ¥220 fee and the ICOCA card refund were read {CHECKED}; Welcome Suica Mobile from its App Store listing by
            East Japan Railway Company, {RECHECKED}.
          </p>
        </section>

        {/* A29 (27 Nov 2026): the next step right under the answer — this page sent 0 affiliate_click
            in GA4 for 20–26 Nov. Cards per path in lib/next-step.ts. */}
        <NextStepCards />

        {/* Q: What is an IC card in Japan? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The short answer</span>
          <h2 className={styles.sectionTitle}>What is an IC card in Japan?</h2>
          <p className={styles.bodyText}>
            It is a prepaid contactless smart card for transport fares that also works as electronic money. You load it
            with cash, touch it to the reader at the gate on the way in and the way out, and the fare is deducted — no
            fare table to read, no ticket to buy, no coins to find.
          </p>
          <p className={styles.bodyText}>
            The part that matters more than the definition is that there is not really a choice of network. Ten cards —
            Kitaca, PASMO, Suica, TOICA, manaca, ICOCA, PiTaPa, SUGOCA, nimoca and Hayakaken — have been mutually usable
            since 23 March 2013, so a Suica bought at Narita opens a gate in Fukuoka and an ICOCA bought at Kansai Airport
            opens one in Tokyo. The choice is between the <em>cards</em>: a ¥500-deposit card you can hand back, a 28-day
            visitor card you cannot, or a card that only exists on your phone.
          </p>
          <p className={styles.bodyText}>
            Beyond the gates, the cards pay at shops showing the IC mark. 7-Eleven lists transit IC money alongside credit
            and code payments, Coca-Cola&apos;s multi-money vending machines list all ten cards, and km Taxi in Tokyo lists
            ten IC brands of its own — though the company is clear that what a given machine accepts differs machine by
            machine. Where a credit card does the same job, and where it does not, is in our guide to whether you can{" "}
            <Link href="/guides/money/contactless-payment-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              tap to pay in Japan
            </Link>
            , place by place.
          </p>
        </section>

        {/* Q: What is an ICOCA card? (31 Dec 2026, R02 — "icoca card" 29.0, "icoca" 14.8). Internal links point at #icoca. */}
        <section id="icoca" className={styles.comparisonSection} style={{ scrollMarginTop: "80px" }}>
          <span className={styles.sectionLabel}>ICOCA</span>
          <h2 className={styles.sectionTitle}>What Is an ICOCA Card?</h2>
          <p className={styles.bodyText}>
            ICOCA is JR West&apos;s rechargeable IC card for Osaka, Kyoto and the rest of Kansai: ¥2,000 including a
            ¥500 deposit (¥1,500 to spend), bought for cash at JR West ticket offices and ICOCA-mark machines, and
            usable on trains, buses and IC-mark shops all over Japan. Visitors on a foreign passport buy the
            visitor-design ICOCA at the Kansai-airport Station ticket office, and an iPhone can carry one in Apple
            Wallet with no deposit. Checked {ICOCA_CHECKED}.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ICOCA</th>
                    <th>What JR West publishes</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  {icocaRows.map((row) => (
                    <tr key={row.item} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "130px" }}>{row.item}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "280px" }}>{row.value}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)", minWidth: "140px" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {ICOCA_CHECKED_ISO}.{" "}
            <a href={SOURCES.icoca} target="_blank" rel="noopener">JR West ICOCA</a>,{" "}
            <a href={SOURCES.icocaApplePay} target="_blank" rel="noopener">ICOCA on Apple Pay</a>,{" "}
            <a href={SOURCES.icocaBuy} target="_blank" rel="noopener">ICOCA purchase</a>,{" "}
            <a href={SOURCES.icocaRefund} target="_blank" rel="noopener">ICOCA refund</a>,{" "}
            <a href={SOURCES.mobileIcoca} target="_blank" rel="noopener">Mobile ICOCA</a>,{" "}
            <a href={SOURCES.icocaHarukaEnd} target="_blank" rel="noopener">JR West release of 26 July 2023</a>,{" "}
            <a href={SOURCES.harukaOneWay} target="_blank" rel="noopener">WEST QR HARUKA One-way Ticket</a>,{" "}
            <a href={SOURCES.kansaiOnePass} target="_blank" rel="noopener">KANSAI ONE PASS</a> and its{" "}
            <a href={SOURCES.kansaiOnePassEnd} target="_blank" rel="noopener">sales-end notice</a>.
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>Is ICOCA &amp; HARUKA still sold?</h3>
          <p className={styles.bodyText}>
            No. JR West stopped selling the ICOCA &amp; HARUKA set on 30 September 2023, saying that more customers
            now hold an ICOCA. Today the two are bought separately: the ICOCA at Kansai-airport Station, and the Haruka
            as the WEST QR HARUKA One-way Ticket — ¥2,700 to Kyoto, ¥1,900 to Osaka or Shin-Osaka, ¥1,600 to Tennoji
            for an adult — which JR West sells through travel agencies outside Japan, not at its stations. KANSAI ONE
            PASS, the ¥3,000 ICOCA-type visitor card, is being run down the same way: no new cards are issued, and the
            perks end with March 2027. Checked {ICOCA_CHECKED}.
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>How do I return an ICOCA for a refund?</h3>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>
              Take the card to a JR West station in the ICOCA area — a Midori-no-madoguchi ticket office, or the pink
              ticket machine for an unregistered ICOCA when the refund is under ¥10,000. Not between 0:50 and 5:00.
            </li>
            <li>
              You get the balance less a ¥220 handling fee, plus the ¥500 deposit: ¥1,000 on the card returns ¥1,280,
              and ¥220 or less returns the ¥500 only.
            </li>
            <li>
              ICOCA in Apple Wallet took no deposit and cannot be refunded through Wallet, so spend it down instead.
            </li>
          </ol>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Checked {ICOCA_CHECKED} on JR West&apos;s ICOCA refund page.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.75rem" }}>
            <KlookLink href={jrHarukaUrl} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
              JR Haruka ticket on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Q: Suica or PASMO */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The comparison</span>
          <h2 className={styles.sectionTitle}>Which IC Card Should Tourists Buy in 2026?</h2>
          <p className={styles.bodyText}>
            On an iPhone, a Suica, PASMO or ICOCA in Apple Wallet (no deposit); otherwise a Welcome Suica or TOURIST
            PASMO for one trip through Narita or Haneda, or an ICOCA at ¥2,000 including a ¥500 deposit through Kansai
            Airport or if you will come back. Checked {TODAY}.
          </p>
          <p className={styles.bodyText}>
            Decide first between a card that expires and a card you hand back. Under four weeks in Tokyo and no plans to
            return: a no-deposit <strong>Welcome Suica</strong> or <strong>TOURIST PASMO</strong> (28 days, nothing
            refunded), or on an iPhone the <strong>Welcome Suica Mobile</strong> app (180 days). Arriving in Kansai,
            staying longer, or coming back: an <strong>ICOCA</strong>, <strong>Suica</strong> or <strong>PASMO</strong>{" "}
            with the ¥500 deposit, whose balance does not expire. Between Suica and PASMO, buy whichever the machine in
            front of you sells.
          </p>
          <p className={styles.bodyText}> On the operators&apos; own terms the two are the same product:
            a ¥500 deposit inside the purchase price, a ¥220 handling fee deducted from the balance on refund with the
            ¥500 returned regardless, a ¥20,000 ceiling on the balance, and the same national acceptance. PASMO prices a
            new card at ¥1,000 including the deposit; Suica is sold the same way at JR East machines.
          </p>
          <p className={styles.bodyText}>
            The real differences are about where you are standing. <strong>Suica</strong> comes from JR East ticket
            machines inside the Suica area, so it is the card you get if you arrive on a JR line.{" "}
            <strong>PASMO</strong> comes from the PASMO Committee operators — Tokyo Metro, Toei, the private railways and
            the bus companies — and the sale points differ from operator to operator, which is why PASMO&apos;s own site
            tells you to check the operator&apos;s page. <strong>ICOCA</strong> is the JR West version, and the one JR West
            points Kansai Airport arrivals at.
          </p>
        </section>

        {/* Q: Is there a new IC card in Japan? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>What changed</span>
          <h2 className={styles.sectionTitle}>Is There a New IC Card in Japan?</h2>
          <p className={styles.bodyText}>
            Yes — <strong>TOURIST PASMO</strong>, which replaced PASMO PASSPORT: ¥2,000 at the Skyliner &amp; Keisei
            Information Centers in Narita&apos;s Terminal 1 and Terminal 2 stations, ¥1,000 to ¥10,000 from Keikyu
            ticket machines at Haneda, no deposit, valid 28 days, no refund. PASMO lists the PASMO PASSPORT rules as
            abolished on 4 October 2024, and its 17 April 2026 notice announced the new card. Checked {TODAY}.
          </p>
          <p className={styles.bodyText}>
            Two phone changes matter as much. JR East&apos;s <strong>Welcome Suica Mobile</strong> app issues a Suica
            on an iPhone for 180 days with no deposit (read {RECHECKED}), and since 17 March 2026 a{" "}
            <strong>TOICA</strong> can be put on an iPhone or an Android phone, where JR West issues it as an
            &ldquo;ICOCA (TOICA model)&rdquo; (JR Central, read {TODAY}). And the regular cards are back: unregistered
            Suica and PASMO cards were suspended in June 2023 and registered ones in July 2023 in a semiconductor
            shortage; registered cards returned on 1 September 2024 and unregistered ones on 1 March 2025, so a
            walk-up purchase is possible again.
          </p>
        </section>

        {/* Q: Can I use Suica in Osaka and Kyoto? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Outside Tokyo</span>
          <h2 className={styles.sectionTitle}>Can I Use ICOCA in Tokyo?</h2>
          <p className={styles.bodyText}>
            Yes. ICOCA, Suica, PASMO and TOICA are four of the ten cards in the mutual-use scheme that began on 23 March
            2013, so an ICOCA bought at Kansai Airport taps through JR East, Tokyo Metro, Toei and Tokyo&apos;s buses,
            and a Suica bought at Narita does the same on Osaka Metro, the Kyoto subway, Kyoto city buses and JR West.
            Checked {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            Two limits. A single journey may not cross from one IC area into another, so Tokyo to Osaka is a shinkansen
            ticket rather than a tap. And a card goes back to its own issuer for the ¥500 deposit — an ICOCA to a JR
            West ticket office, a Suica to JR East stations only — so return an ICOCA before you leave Kansai if you
            want the deposit, or keep it for the next trip. Checked {TODAY}.
          </p>
          <p className={styles.bodyText}>
            In Kyoto the card is often the cheaper way round: a city-bus ride is ¥230 and the Subway &amp; Bus 1-Day Pass
            is ¥1,100, so the pass only pays from the fifth ride — our{" "}
            <Link href="/guides/transport/kyoto-subway-bus-pass" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Kyoto subway and bus pass guide
            </Link>{" "}
            works through a temple day. For Osaka, the{" "}
            <Link href="/guides/transport/osaka-metro-pass" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Osaka Metro pass guide
            </Link>{" "}
            does the same against the ¥240 fare.
          </p>
        </section>

        {/* Q: ICOCA vs TOICA (27 Nov 2026: "toica vs icoca" at 10.4) */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ICOCA vs TOICA</span>
          <h2 className={styles.sectionTitle}>What Is the Difference Between ICOCA and TOICA?</h2>
          <p className={styles.bodyText}>
            Only the issuer and the home area: ICOCA is JR West&apos;s card (Osaka, Kyoto, Kansai Airport) and TOICA is
            JR Central&apos;s (Nagoya, Shizuoka), both ¥2,000 including a ¥500 deposit and both usable in every IC area
            of Japan. Checked {TODAY}.
          </p>
          <p className={styles.bodyText}>
            The terms match almost line for line. JR Central sells one type of TOICA for ¥2,000, of which ¥500 is the
            deposit, so ¥1,500 is on the card; JR West sells the visitor-design ICOCA at the Kansai-airport Station
            ticket office for ¥2,000 including the ¥500, one per person on a non-Japanese passport. A TOICA refund is
            the balance less ¥220 plus the ¥500 deposit (with ¥220 or less on the card, the ¥500 only), the same
            formula as ICOCA. On a phone the two have merged: since 17 March 2026 a TOICA added to Apple Wallet, or
            issued in the Mobile ICOCA app, becomes an &ldquo;ICOCA (TOICA model)&rdquo; run by JR West, and ICOCA in
            Apple Wallet cannot be refunded through Wallet. Buy whichever the airport or station in front of you sells
            — ICOCA if you land at Kansai, TOICA if you start in Nagoya.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED_ISO}.{" "}
            <a href={SOURCES.icoca} target="_blank" rel="noopener">JR West ICOCA</a>,{" "}
            <a href={SOURCES.icocaApplePay} target="_blank" rel="noopener">ICOCA on Apple Pay</a>,{" "}
            <a href={SOURCES.toicaBuy} target="_blank" rel="noopener">JR Central TOICA purchase</a>,{" "}
            <a href={SOURCES.toicaRefund} target="_blank" rel="noopener">TOICA refund</a>,{" "}
            <a href={SOURCES.toicaIos} target="_blank" rel="noopener">TOICA on iPhone</a>.
          </p>
        </section>

        {/* Q: Can I use Suica on my iPhone? */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Phones</span>
          <h2 className={styles.sectionTitle}>Can I Add Suica to iPhone With a Foreign Card?</h2>
          <p className={styles.bodyText}>
            Yes: an iPhone 7 or later adds a new Suica in Apple Wallet with no ¥500 deposit and tops it up from a
            payment card in Apple Pay, and JR East&apos;s Welcome Suica Mobile app (iOS 17.2 or later, 180 days, no
            refund) tops up &ldquo;through the credit card registered to Apple Pay&rdquo;. Neither JR East nor Apple
            lists which foreign card brands are accepted, so bring some yen as a back-up — a plastic Suica tops up with
            cash only. On an Android phone bought outside Japan, generally no: PASMO says such handsets are not
            compatible with Mobile PASMO, and Welcome Suica Mobile is iPhone-only. Checked {TODAY}.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED_ISO}.{" "}
            <a href={SOURCES.welcomeSuicaMobile} target="_blank" rel="noopener">JR East Welcome Suica Mobile</a>,{" "}
            <a href={SOURCES.welcomeSuicaMobileApp} target="_blank" rel="noopener">Welcome Suica Mobile on the App Store</a>,{" "}
            <a href={SOURCES.suica} target="_blank" rel="noopener">JR East Suica (cash-only top-up)</a>,{" "}
            <a href={SOURCES.pasmoVisitors} target="_blank" rel="noopener">PASMO for visitors</a>.
          </p>
          <p className={styles.bodyText}>
            On the iPhone you can create a brand-new card in the Wallet app without owning a plastic one. Apple&apos;s own
            instructions are Add → Transit Card → pick <strong>Suica, PASMO, ICOCA or TOICA</strong> → Add New Card →
            choose an amount. There is no ¥500 deposit, because there is no card to hand back, and Express Mode — tapping
            through a gate without unlocking the phone — is turned on automatically for your first transit card, one card
            at a time. Welcome Suica Mobile stays iPhone-only until the Samsung Galaxy version JR East plans for the
            first half of 2027. Checked {RECHECKED}.
          </p>
          <p className={styles.bodyText}>
            The app is also the way round the cash-only rule for plastic cards: a phone Suica is topped up from the
            payment card in Wallet. If that card is a Wise card, our{" "}
            <Link href="/guides/money/wise-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Wise card in Japan guide
            </Link>{" "}
            covers the conversion fee and free ATM allowance that apply.
          </p>
          <div className={styles.whoForGrid}>
            {mobileSections.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <EsimCtaTop />

        {/* Q: Do I need an IC card if I have a JR Pass? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>With a pass</span>
          <h2 className={styles.sectionTitle}>Do I need an IC card if I have a JR Pass?</h2>
          <p className={styles.bodyText}>
            Yes. A JAPAN RAIL PASS buys JR travel and only JR travel, so Tokyo Metro, Toei Subway, every private railway
            and almost every city bus sit outside it — as do convenience stores, vending machines and taxis. In Tokyo that
            is most of the moving you will do on a sightseeing day, and there is no way to spend any part of the pass on
            it.
          </p>
          <p className={styles.bodyText}>
            The arithmetic is lopsided enough to settle the question. The nationwide Ordinary pass is ¥50,000 for 7 days
            bought online, or ¥53,000 as an Exchange Order from an overseas agency, read {PASS_CHECKED}; the IC card
            beside it costs ¥500 in deposit you get back. Our{" "}
            <Link href="/guides/transport/jr-pass-guide" style={{ color: "var(--accent)", fontWeight: 600 }}>
              JR Pass guide
            </Link>{" "}
            prices a pass against the legs you actually plan to ride.
          </p>
          <KlookPicks items={jrPassPaths} />
        </section>

        {/* Pay before you land (task jtk-20261127-R04): moved below the JR Pass answer by F03 (25 Dec 2026). The card
            cannot buy a reserved seat or a pass, so these are the three things to settle at home. */}
        <KlookTripPrep
          label="Pay before you land"
          heading="What Should You Book Before You Land, Besides the IC Card?"
          intro="An IC card pays fares as you go; it does not buy a subway pass, an airport-express seat or mobile data. These are all on Klook before you fly — pick the airport line for the airport you land at:"
          items={icCardsPayBeforeLand}
          headingLevel={3}
        />

        {/* Q: Is an IC card cheaper than a subway pass? */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The maths</span>
          <h2 className={styles.sectionTitle}>IC Card or Subway Pass: Which Is Cheaper?</h2>
          <p className={styles.bodyText}>
            For most days the IC card — and the exception is specific enough to name. Tokyo Metro&apos;s adult IC fares
            run from ¥178 for 1–6 km to ¥324 for 28–40 km, so three or four short hops cost roughly ¥550–¥700 on a
            tapped card. A pass only wins once the ride count passes its break-even, which is about five or six rides in
            a day for the ¥1,000 24-hour ticket, and about four rides a day for the ¥2,000 72-hour one. Use both: the
            pass on the heavy subway days, the IC card for JR, buses and everything else.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.75rem" }}>
            {passOrCardButtons.map((b) => (
              <KlookLink
                key={b.url}
                href={b.url}
                className={styles.verdictBtn}
                target="_blank"
                rel="sponsored nofollow noopener"
              >
                {b.label}
              </KlookLink>
            ))}
          </div>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>What a day costs on the card, against the pass</h3>
          <div className={styles.tableWrap} style={{ marginTop: "0.75rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>On an IC card</th>
                    <th>The pass</th>
                    <th>Cheaper</th>
                  </tr>
                </thead>
                <tbody>
                  {dayRows.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ minWidth: "200px" }}>{row.day}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "160px" }}>{row.ic}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "180px" }}>{row.pass}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)" }}>{row.winner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Tokyo fares {CHECKED}; Osaka {OSAKA_CHECKED}; {KYOTO_NOTE}. The arithmetic assumes the shortest fare band, so
            longer rides tip each row further toward the pass.
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>Every pass against tapping</h3>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Option</th>
                    <th>Price</th>
                    <th>Break-even</th>
                    <th>What it covers</th>
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.option}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "180px" }}>{row.price}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)" }}>{row.breakeven}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "200px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1rem" }}>
            {costButtons.map((b) => (
              <KlookLink
                key={b.url}
                href={b.url}
                className={styles.verdictBtn}
                target="_blank"
                rel="sponsored nofollow noopener"
              >
                {b.label}
              </KlookLink>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Two catches the price alone does not show. The Tokyo Subway Ticket covers Tokyo Metro and Toei but{" "}
            <strong>not JR</strong>, so the Yamanote Line is not on it and an IC card is still needed; and it is sold to
            overseas visitors and to domestic visitors from outside the Tokyo region, with a passport check if you buy it
            in Japan. Our{" "}
            <Link href="/guides/attractions/tokyo-subway-ticket" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Tokyo Subway Ticket
            </Link>{" "}
            guide and{" "}
            <Link href="/guides/transport/osaka-metro-pass" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Osaka Metro Pass guide
            </Link>{" "}
            do the break-even in full; the{" "}
            <Link href="/guides/transport/tokyo-transportation" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Tokyo transportation guide
            </Link>{" "}
            prices a day of Metro, Toei and JR rides on an IC card and when a bus or taxi fits, and{" "}
            the{" "}
            <Link href="/guides/transport" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Japan transportation guide
            </Link>{" "}
            prices the rail passes and airport trains that an IC card does not replace.
          </p>
          <KlookPicks items={passPaths} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Tokyo Metro fares and Tokyo Subway Ticket prices read on tokyometro.jp, {CHECKED}; the Osaka figures on
            subway.osakametro.co.jp and osp.osaka-info.jp, {OSAKA_CHECKED}. Klook&apos;s own prices are not quoted here —
            they change by date, so check the listing.
          </p>
        </section>

        {/* Airport pick-up */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>On arrival</span>
          <h2 className={styles.sectionTitle}>Where do I buy an IC card at the airport?</h2>
          <p className={styles.bodyText}>
            <strong>Narita and Haneda.</strong> JR East sells the Welcome Suica from dedicated vending machines at Narita
            Terminal 1, Narita Terminal 2·3 and Haneda Terminal 3 stations, and over a counter at the JR EAST Travel
            Service Centers there and at Tokyo, Shibuya, Shinjuku, Ikebukuro, Ueno, Yokohama and Sendai, plus JAPAN RAIL
            CAFÉ TOKYO and the TAKANAWA GATEWAY Travel Service Center. On the PASMO side, TOURIST PASMO is ¥2,000 at the SKYLINER
            &amp; KEISEI INFORMATION CENTER in Narita&apos;s Terminal 1 and Terminal 2 stations, and ¥1,000 to ¥10,000
            from Keikyu ticket machines at Haneda Terminal 1·2 and Terminal 3, where credit cards are accepted (read{" "}
            {RECHECKED}). Neither takes a deposit; neither refunds what is left.
          </p>
          <p className={styles.bodyText}>
            <strong>Kansai.</strong> JR West points arrivals at the Midori-no-madoguchi at Kansai-Airport Station, where a
            new ICOCA is ¥2,000 including the ¥500 deposit, leaving ¥1,500 on the card. That is the one of the three
            airports where the card you buy is a deposit card rather than an expiring one.
          </p>
          <p className={styles.bodyText}>
            The airport train is the thing the card cannot buy for you. Every express below sells a reserved seat
            separately from the fare, so no tap at a gate produces one — which is exactly why they are worth having before
            you land, next to{" "}
            <Link href="/guides/transport/tokyo-airport-transfer" style={{ color: "var(--accent)", fontWeight: 600 }}>
              the Tokyo airport-transfer comparison
            </Link>{" "}
            and{" "}
            <Link href="/guides/transport/haruka-vs-nankai-rapit" style={{ color: "var(--accent)", fontWeight: 600 }}>
              the Haruka vs Rapi:t one
            </Link>{" "}
            for Kansai.
          </p>
          <KlookPicks items={airportPaths} />
        </section>

        <BookingEsimCard lead="Need maps and IC card top-ups on the go?" />

        {/* How to Get an IC Card */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Step-by-step</span>
          <h2 className={styles.sectionTitle}>How to get an IC card, in order</h2>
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
        </section>

        {/* Where Can I Use an IC Card? */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>Coverage</span>
          <h2 className={styles.sectionTitle}>Where can I use an IC card?</h2>
          <p className={styles.bodyText}>
            On trains, subways and buses in every IC area of Japan, and at convenience stores, vending machines and coin
            lockers that show the IC mark. JR East says a Welcome Suica works on trains and buses, in shops and in
            vending machines nationwide wherever the mutual-use logo appears — except in shops in the PiTaPa areas.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Where</th>
                    <th>IC card?</th>
                    <th>Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {whereRows.map((row) => (
                    <tr key={row.place} style={row.place === "Bottom line" ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{row.place}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "120px" }}>{row.works}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "260px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.pickGrid} style={{ marginTop: "1rem", gridTemplateColumns: "1fr" }}>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>Does not work for</p>
              <ul className={styles.pickList}>
                {doesNotWork.map((item) => (
                  <li key={item}><span className={styles.conIcon}>✗</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED_ISO} for the network, bus, coin-locker and area rules —{" "}
            <a href={SOURCES.welcomeSuica} target="_blank" rel="noopener">JR East Welcome Suica</a>,{" "}
            <a href={SOURCES.suica} target="_blank" rel="noopener">JR East Suica</a>,{" "}
            <a href={SOURCES.pasmoVisitors} target="_blank" rel="noopener">PASMO for visitors</a> and{" "}
            <a href={SOURCES.touristPasmo} target="_blank" rel="noopener">TOURIST PASMO</a> (the ¥10,001 bus top-up
            ceiling). The shop, vending-machine and taxi rows are the lists checked for the{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              cash vs card guide
            </Link>{" "}
            on 27 October 2026.
          </p>
        </section>

        {/* Q: IC card or Visa tap? */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>IC card vs credit card</span>
          <h2 className={styles.sectionTitle}>Do I Still Need an IC Card If My Visa Card Has Tap?</h2>
          <p className={styles.bodyText}>
            Yes, in Tokyo at least. A contactless Visa now opens the gates of Tokyo Metro, Toei and nine other Kanto
            railways (54 lines, 729 stations since 25 March 2026), plus Osaka Metro, Nankai and the Fukuoka City
            Subway — but JR East is in neither official list, so the Yamanote Line and the Narita Express still need
            an IC card or a ticket. For paying in shops, restaurants and hotels, see the{" "}
            <Link href="/guides/money/contactless-payment-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              contactless payment guide
            </Link>
            ; this table is about the ticket gate.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Where</th>
                    <th>IC card (Suica, PASMO, ICOCA)</th>
                    <th>Contactless Visa tap</th>
                    <th>Note</th>
                  </tr>
                </thead>
                <tbody>
                  {tapRows.map((row) => (
                    <tr key={row.where} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.where}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "140px" }}>{row.ic}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "220px" }}>{row.visa}</td>
                      <td style={{ fontSize: "0.84rem", color: "var(--text)", minWidth: "180px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {LAST_CHECKED_ISO}.{" "}
            <a href={SOURCES.tokyoMetroTap} target="_blank" rel="noopener">Tokyo Metro: Tap to Ride on 11 Kanto operators</a>{" "}
            and Sumitomo Mitsui Card&apos;s{" "}
            <a href={SOURCES.stera} target="_blank" rel="noopener">stera transit operator list</a> (237 announced schemes
            in 46 prefectures at the end of October 2026). The Osaka Metro, Nankai and Fukuoka details are the operator
            figures in our contactless payment guide, read 12 November 2026.
          </p>
          <p className={styles.bodyText}>
            This page is about <strong>transit IC cards</strong> (Suica, PASMO, ICOCA). For the credit or debit card to
            bring for shops, hotels and ATMs, see{" "}
            <Link href="/guides/money/best-travel-card-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              the best travel card for Japan
            </Link>
            ; for the cash to top a card up at a machine, see{" "}
            <Link href="/guides/money/atms-in-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              which ATMs in Japan accept foreign cards
            </Link>
            .
          </p>
        </section>

        {/* Returning Your IC Card */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Before you leave</span>
          <h2 className={styles.sectionTitle}>Can I Get My IC Card Deposit Back?</h2>
          <p className={styles.bodyText}>
            Yes on a Suica, PASMO, ICOCA or TOICA card — ¥500 back plus the balance less ¥220 — and no on Welcome Suica
            and TOURIST PASMO, which take no deposit and refund nothing. Checked {TODAY}.
          </p>
          <p className={styles.bodyText}>
            Hand a Suica back at a JR East ticket office, an ICOCA at a JR West Midori-no-madoguchi inside the ICOCA area,
            or a PASMO at a PASMO operator&apos;s counter. You get the ¥500 deposit plus whatever is on the card, less a
            ¥220 handling fee taken out of the balance. JR East is explicit that the ¥500 comes back whether or not the
            balance covers that fee: ¥1,000 on the card refunds ¥1,280, ¥100 on the card refunds ¥500, and an empty card
            still refunds ¥500. A JR East Suica goes back to JR East stations only, and a TOICA to a TOICA counter on
            the same terms (balance less ¥220, plus ¥500). Checked {TODAY}.
          </p>
          <p className={styles.bodyText}>
            A Welcome Suica, a Welcome Suica Mobile or a TOURIST PASMO has nothing to hand back — no deposit was taken,
            and none of them refunds the remaining value. The two plastic ones expire 28 days after purchase (the app
            version after 180 days), so anything you load on day 27 is money you have
            decided to spend. That is the trade for not queuing at a refund counter on your last morning.
          </p>
          <p className={styles.bodyText}>
            Keeping a deposit card is usually the better call if you expect to return: the balance does not expire, though
            JR East invalidates a Suica that has gone 10 years without use — at which point you can move the balance to a
            new card or take a refund of the balance less the fee, with the ¥500 on top. Checked {CHECKED}.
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

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            <Link href="/guides/money/contactless-payment-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="22" height="13" rx="2" />
                  <path d="M6 12h4M14 10c1.5 1.3 1.5 2.7 0 4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Can You Use Contactless Cards in Japan? Subway, JR &amp; Shops</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/tokyo-transportation" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4" />
                  <path d="M17 21l-2-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How to Get Around Tokyo: Subway vs JR vs Pass, Cost per Day</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/attractions/tokyo-subway-ticket" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M2 11h20" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Tokyo Subway Ticket 2026: 24/48/72-Hour Prices ¥1,000–¥2,000</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/osaka-metro-pass" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12h8M12 8v8" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Osaka Metro Pass 2026: Price, 1-Day vs 2-Day &amp; Enjoy Eco Card</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/jr-pass-guide" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <path d="M7 21l2-4" />
                  <path d="M17 21l-2-4" />
                  <line x1="7" y1="21" x2="17" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>JR Pass Guide 2026: Is It Worth It for Your Japan Trip?</p>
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
            <h2 className={styles.ctaBannerTitle}>Don&apos;t forget your eSIM</h2>
            <p className={styles.ctaBannerDesc}>
              An IC card handles your transport payments — a Japan eSIM handles your connectivity.
              Get set up before you fly.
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
