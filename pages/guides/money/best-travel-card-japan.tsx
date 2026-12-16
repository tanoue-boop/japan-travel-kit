import Head from "next/head";
import NextStepCards from "../../../components/NextStepCards";
import Link from "next/link";
import BookingEsimCard from "../../../components/BookingEsimCard";
import KlookTripPrep from "../../../components/KlookTripPrep";
import styles from "../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { bestTravelCardTripPrep } from "../../../lib/klook-links";
import { wiseLink, WISE_REL, WISE_PRICING_URL, WISE_CARD_URL } from "../../../lib/wise-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import EsimQuickLine from "../../../components/EsimQuickLine";
import { hreflangLinks } from "../../../components/Hreflang";

const WISE_FEES_URL = wiseLink("best-travel-card-japan", WISE_PRICING_URL);
const WISE_CARD_CTA = wiseLink("best-travel-card-japan", WISE_CARD_URL);

/**
 * Every fee, allowance, limit and annual fee in the tables below was read off the
 * company's or the bank's own site on this date — Wise's seven country card-fee
 * pages (us, gb, de, au, ca, sg, my) and its UK pricing page, Monzo's travel-fees
 * help page, Starling's current-account and travel pages, Seven Bank's and Japan
 * Post Bank's overseas-card pages, and the three US issuers' own card pages.
 * Revolut, Charles Schwab and AEON Bank answer an automated read with HTTP 403, so
 * no figure for any of them appears in a table or in the prose.
 * Re-read in full on 10 Nov 2026 (task-jtk-20261110-R02).
 *
 * 22 Nov 2026 (task-jtk-20261122-C01): wise.com/jp/pricing/card-fees and wise.com/jp/card/ read
 * for the Japan-resident questions (expats, students, freelancers living in Japan): card
 * 1,200 JPY with no subscription, no 海外事務手数料, ATM free to 25,000 JPY a month, then
 * 100 JPY + 1.75% of the excess; a separate Wise business account (法人アカウント) exists.
 */
const CHECKED = "10 November 2026";
const JP_CHECKED = "22 November 2026";

/**
 * The Japan-resident Wise card (wise.com/jp/pricing/card-fees, read JP_CHECKED). Answers the
 * AI-mode questions "top-rated multi-currency cards for expats / students / freelancers in
 * Japan?", which are about a card issued to someone living in Japan rather than to a visitor.
 */
/**
 * 30 Nov 2026 (task-jtk-20261130-C01): Revolut's Japan Standard plan added next to Wise. revolut.com
 * answers an automated read with a challenge page (HTTP 403), so its figures were read from Revolut's
 * own pages in the search index: revolut.com/en-JP/legal/standard-fees/ (ATM ¥25,000 a month free,
 * then 2%) and help.revolut.com/en-JP (exchange 0.5% above ¥300,000 a rolling month, 1% at weekends).
 * The Wise column was re-read on wise.com/jp/pricing/card-fees the same day (unchanged).
 */
const japanResidentRows = [
  { item: "Answer: the card to open with a Japan address", wise: "Wise: 1,200 JPY to order, no subscription", revolut: "Revolut Standard: free plan" },
  { item: "Paying abroad or in another currency", wise: "No overseas transaction fee (海外事務手数料); a conversion fee applies", revolut: "No extra fee up to 300,000 JPY of exchanges a rolling month, 0.5% above; 1% at weekends" },
  { item: "Free ATM cash a month", wise: "25,000 JPY", revolut: "25,000 JPY" },
  { item: "ATM cash above the free amount", wise: "100 JPY + 1.75% of the excess", revolut: "2% of the amount withdrawn" },
  { item: "The ATM operator’s own fee", wise: "May apply on top", revolut: "May apply on top" },
];
const REVOLUT_JP_FEES_URL = "https://www.revolut.com/en-JP/legal/standard-fees/";

/** "2026-11-10" -> "10 November 2026": a full visible date, matching dateModified. */
function fullDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/**
 * Requirement (1) of the rewrite: the type-by-type table the pages ranking above
 * this one lead with. One row per kind of card rather than one row per brand,
 * because the first decision a reader makes is debit vs prepaid vs credit — and
 * every cell is either a quote or a figure from the issuer's own page.
 */
const cardTypeRows = [
  {
    type: "Multi-currency debit card",
    example: "Wise",
    cost: "One-off card fee: 9 USD, 7 GBP, 7 EUR, 10 AUD, or free in Canada. No monthly or annual fee.",
    purchase: "No fee just for using the card abroad. A conversion fee applies when money changes currency — Wise headlines it as “From 0.24%”.",
    rate: "The mid-market rate. Wise: “We only use the mid-market rate — the one you can check on Google”.",
    atm: "Free to your account country’s monthly allowance, then 2.69% of the excess (1.95 USD + 1.95% per withdrawal on a US card). The Japanese machine’s own fee is separate.",
  },
  {
    type: "App bank debit card (UK)",
    example: "Monzo",
    cost: "No card fee on the free current account.",
    purchase: "“You can pay anywhere in any currency using your Monzo card, fee-free.”",
    rate: "“We pass Mastercard’s exchange rate directly onto you”.",
    atm: "Outside the EEA: “£200 fee-free every 30 days (3% afterwards)”. The Japanese operator’s own fee still applies.",
  },
  {
    type: "App bank debit card (UK)",
    example: "Starling",
    cost: "No card fee on the personal current account.",
    purchase: "“Spend and withdraw abroad with no fees from us”.",
    rate: "“We use Mastercard’s exchange rate”.",
    atm: "No Starling fee, up to a daily withdrawal limit of £300 in the local-currency equivalent. The Japanese operator’s own fee still applies.",
  },
  {
    type: "Prepaid travel-money card",
    example: "Loaded before you fly",
    cost: "Set by the issuer.",
    purchase: "Set by the issuer.",
    rate: "Fixed at the moment you load the card, not at the moment you spend — so the rate you accept is the one on sale that day, whatever happens to the yen afterwards.",
    atm: "Set by the issuer, plus the Japanese operator’s fee.",
  },
  {
    type: "No-foreign-transaction-fee credit card",
    example: "US issuers, below",
    cost: "0 USD to 95 USD a year on the three cards checked below.",
    purchase: "No foreign transaction fee, in each issuer’s own words.",
    rate: "The card network’s rate. The issuer adds no conversion fee of its own when it states there is no foreign transaction fee.",
    atm: "A cash withdrawal on a credit card is a cash advance: a cash-advance fee and interest from day one are normal. Use a debit card for yen instead.",
  },
  {
    type: "Standard high-street bank card",
    example: "Your everyday card",
    cost: "Usually none.",
    purchase: "Check your own card’s terms — a foreign transaction fee is the default on most, not the exception.",
    rate: "Check your own card’s terms.",
    atm: "Check your own card’s terms, plus the Japanese operator’s fee.",
  },
];

/**
 * Requirement (3), the numbers half: Wise's allowance is set by the country your
 * account is registered in, not the country you are standing in, and the spread
 * between them is wide enough to change the advice — 400 AUD against 100 CAD.
 * Sources: wise.com/{us,gb,de,au,ca,sg,my}/pricing/card-fees, read on CHECKED.
 */
const wiseByCountry = [
  { country: "United States", card: "9 USD", free: "250 USD per month", over: "1.95 USD + 1.95% on each withdrawal past 250 USD" },
  { country: "United Kingdom", card: "7 GBP", free: "250 GBP per month", over: "2.69% of the amount over 250 GBP" },
  { country: "Eurozone", card: "7 EUR", free: "250 EUR per month", over: "2.69% of the amount over 250 EUR" },
  { country: "Australia", card: "10 AUD", free: "400 AUD per month", over: "2.69% of the amount over 400 AUD" },
  { country: "Canada", card: "Free", free: "100 CAD per month", over: "2.69 CAD + 2.69% of the amount over 100 CAD" },
  { country: "Singapore", card: "8.50 SGD", free: "100 SGD per month", over: "1.75% of the amount over 100 SGD" },
  { country: "Malaysia", card: "13.70 MYR", free: "2 withdrawals a month, up to 1,000 MYR", over: "5 MYR per withdrawal after the second; 1.75% of the amount over 1,000 MYR" },
];

/** Requirement (3), the advice half: which card to reach for first, by where you bank. */
const countryPicks = [
  {
    country: "United States",
    first: "Wise",
    why: "250 USD of fee-free withdrawals a month at the mid-market rate, for a one-off 9 USD card.",
    second: "A no-foreign-transaction-fee Visa or Mastercard credit card for hotels and large bookings.",
  },
  {
    country: "United Kingdom",
    first: "Monzo or Starling",
    why: "Monzo states card payments abroad are fee-free and cash outside the EEA is free to £200 every 30 days (3% after); Starling states no fees of its own on spending or withdrawing abroad, up to £300 a day in cash.",
    second: "Wise, for the 250 GBP monthly ATM allowance on top of the app bank’s.",
  },
  {
    country: "Australia",
    first: "Wise",
    why: "The most generous of the five allowances: 400 AUD a month free, 2.69% above it, card 10 AUD.",
    second: "An Australian credit card with no international transaction fee — check your own card’s terms.",
  },
  {
    country: "Canada",
    first: "Wise, but withdraw carefully",
    why: "The card is free, but the Canadian allowance is the tightest of the five: 100 CAD a month, then 2.69 CAD + 2.69%.",
    second: "A Canadian no-FX-fee credit card for everything you can pay for by card, so the cash allowance lasts.",
  },
  {
    country: "Eurozone",
    first: "Wise",
    why: "250 EUR a month free, 2.69% above it, card 7 EUR.",
    second: "A second card on the other network — a Visa and a Mastercard rather than two of one.",
  },
  {
    country: "Singapore",
    first: "Wise, for card payments more than cash",
    why: "Card 8.50 SGD; cash is free only to 100 SGD a month, then 1.75% of the excess.",
    second: "A Singapore card with no foreign-currency fee for large bookings — check your own card’s terms.",
  },
  {
    country: "Malaysia",
    first: "Wise, with two large withdrawals",
    why: "Card 13.70 MYR; 2 free withdrawals a month up to 1,000 MYR, then 5 MYR each — so fewer, larger withdrawals suit it best.",
    second: "A second card on the other network as a spare.",
  },
];

/**
 * Requirement (2). Three cards, three issuer pages, nothing from a comparison site.
 * No sign-up bonus or points valuation appears here: those move monthly and are not
 * what decides whether a card is worth carrying through a yen terminal.
 */
const usCreditCards = [
  {
    card: "Capital One VentureOne Rewards",
    fee: "$0",
    fx: "“You won’t pay a transaction fee when making purchases outside of the United States.”",
  },
  {
    card: "Capital One Venture Rewards",
    fee: "$95",
    fx: "“No foreign transaction fees”.",
  },
  {
    card: "Chase Sapphire Preferred",
    fee: "$95 annual fee",
    fx: "“You will pay no foreign transaction fees when you use your card for purchases made outside the United States.”",
  },
];

/**
 * Requirement (5). Only the two operators that publish something readable appear
 * with figures. Seven Bank prints its limits and hours but says of the fee only
 * that it varies by brand, and that gap is stated rather than filled in.
 */
const japanAtmRows = [
  {
    atm: "Seven Bank — inside 7-Eleven stores",
    takes: "Visa (incl. PLUS), Mastercard (incl. Maestro and Cirrus), UnionPay, American Express, JCB, Discover, Diners Club",
    fee: "No figure published. Seven Bank states only that “Fees for cards issued overseas vary by the card brand”, charged per transaction.",
    limit: "¥100,000 per withdrawal, or ¥30,000 if the machine reads the magnetic stripe rather than the chip",
    hours: "00:00–24:00 for Visa and Mastercard; 00:10–23:50 for UnionPay, JCB and Discover; 00:05–23:50 for American Express",
  },
  {
    atm: "Japan Post Bank — post offices, branches, some FamilyMart stores",
    takes: "VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China UnionPay, DISCOVER",
    fee: "“When using certain cards issued abroad, an ATM usage fee (¥220 (tax included) per use) may apply.”",
    limit: "¥50,000 per transaction",
    hours: "Post offices and branches Mon–Sat 7:00–23:00, Sundays and holidays 7:00–21:00; FamilyMart machines 0:05–23:55",
  },
];

const whatToLookFor = [
  {
    rank: 1,
    name: "No foreign transaction fee",
    desc: "A standard card can add a percentage to every purchase made in yen. Check your own card’s terms for the words “foreign transaction fee” before you fly; the cards in the tables on this page state that they charge none, or publish the conversion fee they do charge.",
  },
  {
    rank: 2,
    name: "The mid-market or card-network rate",
    desc: "Wise converts at the mid-market rate; Monzo and Starling pass on Mastercard’s rate. A card that adds its own margin on top of the network rate costs more on every yen, even with no fee line on the statement.",
  },
  {
    rank: 3,
    name: "A free ATM allowance that fits your trip",
    desc: "Japan still runs on cash in small restaurants, shrines and rural buses. Look at your card’s free monthly ATM allowance in your own currency, then at the Japanese machine’s own per-use fee, which is separate.",
  },
  {
    rank: 4,
    name: "Chip, PIN and a second network",
    desc: "Seven Bank limits a magnetic-stripe withdrawal to ¥30,000 against ¥100,000 by chip, so a chip card matters. Carry a Visa and a Mastercard rather than two of one network, so one decline does not leave you without a card.",
  },
];

/**
 * The six cards the title counts. Rewritten 10 Nov 2026 from a "best overall /
 * our verdict" pros-and-cons layout to a who-it-suits layout: every figure here is
 * from the tables above (issuer's own pages, read CHECKED); Revolut and Charles
 * Schwab carry no figures because their own pages refuse an automated read.
 */
const sixCards = [
  {
    name: "Wise",
    q: "Does the Wise card work in Japan?",
    suits: "Most visitors, especially from the US, Eurozone and Australia",
    a: "Yes — at Seven Bank and Japan Post Bank ATMs and at shop terminals that take card payments. It converts at the mid-market rate with a conversion fee from 0.24%, and ATM withdrawals are free up to your account country’s allowance: 250 USD, 250 GBP or 250 EUR a month, 400 AUD in Australia, 100 CAD in Canada, 100 SGD in Singapore.",
    link: { href: "/guides/money/wise-card-japan", text: "Wise card in Japan: ATM fees and free limits" },
  },
  {
    name: "Revolut",
    q: "Does Revolut work in Japan?",
    suits: "Travellers who already hold a Revolut plan and know its allowance",
    a: "Yes, as a debit card at ATMs and terminals that accept its network. Its free ATM allowance and exchange fair-usage limits depend on the plan and the account country, so no figure is given here — the plan screen in the app, or revolut.com, shows yours.",
    link: { href: "/guides/money/revolut-card-japan", text: "Revolut card in Japan: plans, weekends and ATMs" },
  },
  {
    name: "Monzo",
    q: "Does Monzo work in Japan?",
    suits: "UK residents who want fee-free card payments",
    a: "Yes. Monzo states that you can pay “in any currency using your Monzo card, fee-free” at Mastercard’s rate. Cash outside the EEA is free to £200 every 30 days, then 3%.",
    link: null,
  },
  {
    name: "Starling",
    q: "Starling Bank in Japan: who is it for?",
    suits: "UK residents who want fee-free cash as well as card payments",
    a: "Yes. Starling states “no fees from us” on spending and withdrawing abroad and uses Mastercard’s exchange rate. Cash withdrawals are capped at £300 a day in the local-currency equivalent; the Japanese ATM’s own fee is separate.",
    link: null,
  },
  {
    name: "Charles Schwab Investor Checking",
    q: "Does Charles Schwab work in Japan?",
    suits: "US residents who already bank with Schwab",
    a: "It is a US debit card; match the network logo on the card against the brands Seven Bank and Japan Post Bank list in the ATM table below. Its ATM-fee terms are not quoted here — confirm them on schwab.com before relying on them abroad.",
    link: null,
  },
  {
    name: "A US credit card with no foreign transaction fee",
    q: "Which US credit card works best in Japan?",
    suits: "US visitors paying for hotels, rail passes and large bookings",
    a: "Capital One VentureOne ($0 annual fee), Capital One Venture ($95) and Chase Sapphire Preferred ($95) all state no foreign transaction fee on purchases outside the United States. Use one for purchases, not cash: an ATM withdrawal on a credit card is a cash advance.",
    link: null,
  },
];

const cardsToAvoid = [
  { card: "A card with a foreign transaction fee", reason: "The fee applies to every yen purchase and often to ATM cash too. Fine as a backup, not as the card you use every day." },
  { card: "Prepaid travel-money cards", reason: "The rate is fixed when you load the card, not when you spend, and fees are set by each issuer — compare against a mid-market-rate card before buying." },
  { card: "Paying in your home currency (DCC)", reason: "Not a card, but the most common avoidable cost: the terminal’s or ATM’s rate replaces your card’s. Always choose yen." },
];

const howToUseSteps = [
  {
    title: "Set up and fund your card before you fly",
    desc: "App-based cards arrive by post, so order well before departure and add money to it before you leave. Wise lets you hold yen in the account and convert at the mid-market rate in advance.",
  },
  {
    title: "Always pay in Japanese yen (JPY)",
    desc: "At payment terminals and ATMs you may be offered a choice between yen and your home currency (Dynamic Currency Conversion). Always choose yen: the DCC rate is set by the merchant or ATM operator, not your card.",
  },
  {
    title: "Use 7-Eleven or Japan Post ATMs for cash",
    desc: "Seven Bank ATMs inside 7-Eleven stores run 24 hours for Visa and Mastercard and allow ¥100,000 per withdrawal by chip. Japan Post Bank ATMs run Mon–Sat 7:00–23:00 at post offices and allow ¥50,000 per transaction.",
  },
  {
    title: "Keep a backup card and some emergency cash",
    desc: "Carry a second card from a different network (a Visa and a Mastercard), plus some yen in cash for places where cards are not accepted.",
  },
];

const faqItems = [
  {
    q: "What is the best travel card for Japan in 2026?",
    a: "Wise, for most visitors: it converts at the mid-market rate and its ATM cash is free up to 400 AUD a month on an Australian account, 250 GBP in the UK and 250 USD in the US. From the UK, Starling charges no fee of its own on spending or withdrawing abroad (cash up to £300 a day); from the US, add a no-foreign-transaction-fee credit card for hotels and rail passes. Pay in yen at every terminal; the Japanese ATM's own fee (¥220 per use at Japan Post Bank for certain overseas cards) is separate. Re-read on wise.com, starlingbank.com and jp-bank.japanpost.jp, 7 December 2026.",
  },
  {
    q: "What is the best travel card for Japan from Australia?",
    a: "Wise: an Australian account gets 400 AUD of free ATM cash a month, the largest allowance Wise publishes, then 2.69% of the excess, and the card costs 10 AUD one-off. Carry an Australian card with no international transaction fee on the other network as a backup, and pay in yen rather than AUD at every terminal. Read on wise.com/au/pricing/card-fees, 7 December 2026.",
  },
  {
    q: "What are the top-rated multi-currency cards for expats in Japan?",
    a: "For someone with a Japanese address, Wise and Revolut both publish Japan-resident fees and both give 25,000 JPY of free ATM cash a month. Wise's Japanese card costs 1,200 JPY with no overseas transaction fee and charges 100 JPY + 1.75% above the allowance; Revolut's free Standard plan charges 2% above it and 0.5% on exchanges over 300,000 JPY a month (1% at weekends). Read on wise.com/jp and revolut.com/en-JP, 30 November 2026; Revolut's ¥25,000 and 2% re-checked 7 December 2026.",
  },
  {
    q: "What are the top-rated multi-currency cards for expats and students in Japan?",
    a: "For someone with a Japanese address, Wise and Revolut both publish Japan-resident fees and both give 25,000 JPY of free ATM cash a month. Wise's Japanese card costs 1,200 JPY with no overseas transaction fee and charges 100 JPY + 1.75% above the allowance; Revolut's free Standard plan charges 2% above it and 0.5% on exchanges over 300,000 JPY a month (1% at weekends). Read on wise.com/jp and revolut.com/en-JP, 30 November 2026.",
  },
  {
    q: "Can I use a credit card in Japan?",
    a: "Yes — credit cards are accepted at most hotels, department stores, convenience stores, chain restaurants, and tourist-facing businesses. However, many smaller restaurants, local cafes, temples, and market vendors are cash only. Always carry ¥10,000–¥20,000 in cash as a backup, even if you plan to pay by card wherever possible.",
  },
  {
    q: "Which is better for Japan — Wise or Revolut?",
    a: "It depends on which allowance you will use more. Wise publishes its free ATM allowance and fees by account country (250 USD, 250 GBP or 250 EUR a month, 400 AUD, 100 CAD, 100 SGD) and converts at the mid-market rate; Revolut's allowance and exchange limits depend on the plan you pay for. The side-by-side, with each company's own figures, is in the Wise vs Revolut for Japan guide on this site.",
  },
  {
    q: "Do I need to notify my bank before travelling to Japan?",
    a: "Check your own bank's app or terms. App-based cards such as Wise, Revolut, Starling and Monzo are built for use abroad and show each payment in the app as it happens; some standard bank cards can block an unexpected overseas payment until you confirm it, so a second card on another network is the simplest safeguard.",
  },
  {
    q: "Is it safe to use contactless cards in Japan?",
    a: "Yes. Contactless terminals are increasingly common at convenience stores (7-Eleven, Lawson, FamilyMart), major chain restaurants, and transport hubs. However, chip-and-PIN remains the dominant method at supermarkets, smaller shops, and restaurants. Ensure your card supports both.",
  },
  {
    q: "How much yen should I withdraw at a Japanese ATM?",
    a: "Fewer, larger withdrawals keep per-use ATM fees down, within the per-withdrawal limits the operators publish: ¥100,000 at Seven Bank by chip (¥30,000 by magnetic stripe) and ¥50,000 per transaction at Japan Post Bank. How much cash a trip needs depends on how and where you travel — the How Much Yen to Bring guide on this site works through it by trip length.",
  },
  {
    q: "How much does a Japanese ATM charge a foreign card?",
    a: "It depends on the machine, and only one of the two main operators publishes a number. Japan Post Bank states that “when using certain cards issued abroad, an ATM usage fee (¥220 (tax included) per use) may apply”, with a ¥50,000 limit per transaction. Seven Bank, inside 7-Eleven stores, says only that “fees for cards issued overseas vary by the card brand” and charges per transaction; its limit is ¥100,000 per withdrawal, or ¥30,000 if the machine has to read a magnetic stripe. Whatever the machine charges is separate from anything your own card charges. Checked " + CHECKED + ".",
  },
  {
    q: "Does Wise charge for ATM withdrawals in Japan?",
    a: "Nothing up to your monthly allowance, and the allowance is set by the country your account is registered in rather than the country you are standing in: 250 USD on a US account, 250 GBP in the UK, 250 EUR in the Eurozone, 400 AUD in Australia and 100 CAD in Canada and 100 SGD in Singapore. Above that, Wise charges 2.69% of the excess in the UK, the Eurozone and Australia; 1.95 USD + 1.95% on each withdrawal on a US account; 2.69 CAD + 2.69% on a Canadian one; and 1.75% of the excess in Singapore. The Japanese ATM operator may add a fee of its own on top. Read off Wise’s own country card-fee pages on " + CHECKED + ".",
  },
  {
    q: "Is there a US credit card with no foreign transaction fee worth taking to Japan?",
    a: "Several, and the fee-free part is stated by the issuers themselves. Capital One’s VentureOne Rewards card carries a $0 annual fee and states “you won’t pay a transaction fee when making purchases outside of the United States”; Capital One Venture Rewards and Chase Sapphire Preferred both carry a $95 annual fee and both state no foreign transaction fees. Use a card like this for hotels, rail passes and large bookings, and a debit card for cash: taking yen out of an ATM on a credit card is a cash advance, which normally means a fee and interest from day one. Annual fees and fee wording checked on the issuers’ own pages, " + CHECKED + ".",
  },
  {
    q: "Does Starling work in Japan?",
    a: "Yes. Starling Bank states “spend and withdraw abroad with no fees from us” on its personal current account and uses Mastercard’s exchange rate, with cash withdrawals capped at a daily limit of £300 in the local-currency equivalent. The Japanese ATM can still charge its own fee — Japan Post Bank publishes ¥220 including tax per use for certain overseas cards — and you should choose yen, not pounds, when the terminal asks. Checked on starlingbank.com, " + CHECKED + ".",
  },
  {
    q: "Does Monzo work in Japan?",
    a: "Yes. Monzo states that card payments abroad are fee-free at Mastercard’s exchange rate. Cash outside the EEA, which includes Japan, is free up to £200 every 30 days, then 3%. If you will take out more than that, a second card with its own allowance (Starling or Wise) keeps the cash side free. Checked on Monzo’s travel-fees help page, " + CHECKED + ".",
  },
  {
    q: "What is the best forex card for Japan?",
    a: "If by forex card you mean a card that holds or converts foreign currency, the useful test is when the rate is set. A multi-currency card such as Wise converts at the mid-market rate when you pay or when you choose to convert, and can hold yen in advance; a prepaid forex card fixes its rate on the day you load it, whatever the yen does afterwards. Either way, compare the free ATM allowance in your own currency with the Japanese machine’s own per-use fee, and pay in yen at every terminal.",
  },
];

/**
 * FAQ cut to five on 22 Nov 2026 (task-jtk-20261122-C01), visible list and FAQPage alike. The
 * Monzo, US credit card, forex card, ATM-amount, notify-bank and contactless answers live in
 * the sections above; the five kept are the ones the search terms ask.
 */
// 7 Dec 2026 (C01): re-cut to the search terms — "best travel card for japan", "... from australia",
// "top-rated multi-currency cards for expats in japan?" — plus Starling and the Japanese ATM fee.
const FAQ_KEEP = [
  "What is the best travel card for Japan in 2026?",
  "What is the best travel card for Japan from Australia?",
  "What are the top-rated multi-currency cards for expats in Japan?",
  "Does Starling work in Japan?",
  "How much does a Japanese ATM charge a foreign card?",
];
const faqShown = FAQ_KEEP.map((q) => {
  const item = faqItems.find((f) => f.q === q);
  if (!item) throw new Error(`best-travel-card FAQ missing: ${q}`);
  return item;
});

// 22 Nov 2026 (C01): "Wise vs Revolut vs Starling" — the three brand names the page's
// queries carry (best travel card for japan / starling bank in japan) — lead after the year.
// 30 Nov 2026 (C01): "0% FX Cards Compared" leads — the top results are credit-card roundups
// (FinanceBuzz, WalletHub, ShopBack); this page's angle is the fee-free debit cards by country.
// 7 Dec 2026 (C01, 3rd CTR pass, 1,826 impressions at 7.3, CTR 0.9%): the question form of the
// main query as title = H1 = og:title = headline, with the three countries the queries name
// ("best travel card for japan from australia") in the title. The top 3 (FinanceBuzz, ShopBack,
// WalletHub) are all US credit-card roundups; the country answer is what this page has that they lack.
const TITLE = "What Is the Best Travel Card for Japan in 2026? AU, UK, US";
const META =
  "Best travel card for Japan 2026: Wise for most (free ATM cash 400 AUD, 250 GBP or 250 USD a month), Starling from the UK, a no-FX credit card from the US.";

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/money/best-travel-card-japan") } });

export default function BestTravelCardJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={META} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/money/best-travel-card-japan" />
        {hreflangLinks("/guides/money/best-travel-card-japan")}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/money/best-travel-card-japan" />
        <meta property="og:description" content={META} />
        <meta property="og:type" content="article" />
        <meta property="article:modified_time" content={updated.iso} />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={META} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqShown.map((item) => ({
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
              route: "/guides/money/best-travel-card-japan",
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
                { "@type": "ListItem", position: 3, name: "Money & Payment", item: "https://www.japan-travel-kit.com/guides/money" },
                { "@type": "ListItem", position: 4, name: "Best Travel Card for Japan", item: "https://www.japan-travel-kit.com/guides/money/best-travel-card-japan" },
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
          <Link href="/guides/money" className={styles.breadLink}>Money &amp; Payment</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Best Travel Card</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Updated <time dateTime={updated.iso}>{fullDate(updated.iso)}</time>
          </p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            Japan still runs partly on cash — so the card that suits a trip here is the one with the
            real exchange rate and a free ATM allowance that fits. Every fee below is from
            the issuer&apos;s or the bank&apos;s own page, checked {CHECKED}.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${fullDate(updated.iso)}`, "US · UK · AU · CA · SG · MY", "AU · UK · US answer checked 7 December 2026"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>
      <div className={styles.content}>
        {/* Disclaimer */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Not financial advice.</strong> This guide is general information only. Card fees and free ATM/FX
            allowances are current as of 2026, can change, and depend on the country where your account is registered
            (Wise revised its ATM fee structure on 1 May 2026). Always confirm the latest on the official{" "}
            <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a>{" "}
            and{" "}
            <a href="https://www.revolut.com/" target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a>{" "}
            fees pages before you rely on them.
          </p>
        </div>

        {/* Answer first — the paragraph the search result is asking for, before anything else. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>
              The best travel card for Japan in 2026 is Wise for most visitors: it converts at the mid-market
              rate, and its ATM cash is free up to 400 AUD a month on an Australian account, 250 GBP in the UK
              and 250 USD in the US. From the UK, Starling charges no fee of its own on spending or withdrawing
              abroad (cash up to £300 a day); from the US, carry Wise plus a no-foreign-transaction-fee credit
              card such as Chase Sapphire Preferred ($95 a year) for hotels and rail passes.
            </strong>{" "}
            At every terminal and ATM, pay in yen (JPY): the Japanese machine&apos;s own fee — ¥220 per use at
            Japan Post Bank for certain overseas cards — is separate from your card&apos;s. Wise, Starling and
            Japan Post Bank figures re-read 7 December 2026. For the detail on one card, see the{" "}
            <Link href="/guides/money/wise-card-japan" style={{ color: "var(--red)", fontWeight: 600 }}>Wise card in Japan</Link>{" "}
            and{" "}
            <Link href="/guides/money/revolut-card-japan" style={{ color: "var(--red)", fontWeight: 600 }}>Revolut in Japan</Link>{" "}
            guides (the Revolut one sets out the free ATM allowance on each plan), or{" "}
            <Link href="/guides/money/wise-vs-revolut-japan" style={{ color: "var(--red)", fontWeight: 600 }}>Wise vs Revolut in Japan</Link>{" "}
            for the two side by side. For the transit IC cards that pay train and bus fares (Suica, PASMO, ICOCA), see{" "}
            <Link href="/guides/transport/ic-cards-japan" style={{ color: "var(--red)", fontWeight: 600 }}>IC cards in Japan</Link>.
            How the card sits next to cash, ATMs and tax-free shopping is set out in our{" "}
            <Link href="/guides/money" style={{ color: "var(--red)", fontWeight: 600 }}>money in Japan</Link> guide.
          </p>
          {/* 30 Nov 2026 (C01): one row per country the queries name (from Australia / UK / US). */}
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Travelling from", "Card to take first", "Free ATM cash", "Card cost"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { from: "Answer: anywhere", card: "Wise first, a second card on the other network (Visa + Mastercard)", atm: "Free to your account country's allowance; the Japanese ATM's own fee is extra", cost: "Pay in yen (JPY) at every terminal" },
                    { from: "Australia", card: "Wise", atm: "400 AUD a month, then 2.69% of the excess", cost: "10 AUD one-off" },
                    { from: "United Kingdom", card: "Starling or Monzo (Wise as a second card)", atm: "Starling: no Starling fee, up to £300 a day; Wise: 250 GBP a month, then 2.69%", cost: "Starling: free · Wise: 7 GBP" },
                    { from: "United States", card: "Wise + a no-foreign-transaction-fee credit card", atm: "Wise: 250 USD a month, then 1.95 USD + 1.95% per withdrawal", cost: "Wise: 9 USD one-off" },
                  ].map((r, i) => (
                    <tr key={r.from} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider}>{r.from}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.card}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.atm}</td>
                      <td style={{ fontSize: "0.86rem" }}>{r.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-07 · https://wise.com/au/pricing/card-fees · https://wise.com/gb/pricing/card-fees ·
            https://wise.com/us/pricing/card-fees · https://www.starlingbank.com/travel/ ·
            https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html. The Japanese ATM operator&apos;s own fee is
            separate in every row.
          </p>
          <a href={WISE_CARD_CTA} className={styles.verdictBtn} target="_blank" rel={WISE_REL}>
            Get a Wise card before you fly →
          </a>
        </section>

        {/* P01 (1 Dec 2026): one eSIM line under the answer table; the first eSIM link was ~2,500 px down. */}
        <EsimQuickLine />

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Suits most visitors</p>
                <p className={styles.verdictStatValue}>Wise</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>From the US</p>
                <p className={styles.verdictStatValue}>Wise + no-FX credit card</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>From the UK</p>
                <p className={styles.verdictStatValue}>Monzo / Starling</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>Key rule:</strong> Always pay in <strong>Japanese yen (JPY)</strong> at terminals —
              never accept Dynamic Currency Conversion (DCC). And always carry some cash:
              many restaurants, temples, and local shops are still cash only.
            </p>
          </div>
        </div>
        <EsimCtaTop />

        {/* Q1 — the comparison table the pages ranking above this one lead with. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Types compared</span>
          <h2 className={styles.sectionTitle}>Debit, prepaid or credit: which type of travel card is best for Japan?</h2>
          <p className={styles.bodyText}>
            A multi-currency debit card — Wise for most people, Monzo or Starling if you bank in the UK —
            because those are the cards that combine the mid-market rate with a free ATM allowance, and Japan
            is a country where you will still be taking cash out. A no-foreign-transaction-fee credit card is
            the right second card, not the first: a cash withdrawal on it is a cash advance.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Type of card", "Card cost", "Paying in a shop", "Exchange rate", "At a Japanese ATM"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cardTypeRows.map((row) => (
                    <tr key={`${row.type}-${row.example}`}>
                      <td className={styles.tdProvider}>
                        {row.type}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{row.example}</span>
                      </td>
                      <td style={{ fontSize: "0.84rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.purchase}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.rate}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.atm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Sources, all read {CHECKED}: Wise&apos;s US, UK, Eurozone, Australian and Canadian card-fee pages and its
            UK pricing page; Monzo&apos;s fee information; Starling&apos;s current-account page; the three US issuers&apos;
            own card pages. No figure for Revolut or Charles Schwab appears in this table — check revolut.com and
            schwab.com before you rely on either.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-10 · https://wise.com/gb/pricing/card-fees · https://www.starlingbank.com/current-account/
            · monzo.com
          </p>
          <a href={WISE_CARD_CTA} className={styles.verdictBtn} target="_blank" rel={WISE_REL} style={{ marginTop: "1.25rem" }}>
            Open a Wise account →
          </a>
        </section>

        {/* A29 (27 Nov 2026): the next step right under the answer — this page sent 0 affiliate_click
            in GA4 for 20–26 Nov. Cards per path in lib/next-step.ts. */}
        <NextStepCards />

        {/* eSIM card next to the answer (task jtk-20261118-P01): Simbye 25%, Klook eSIM 20%. */}
        <BookingEsimCard lead="Card chosen? Get mobile data before you land." />

        {/* What to Look For */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Criteria</span>
          <h2 className={styles.sectionTitle}>What to Look For in a Japan Travel Card</h2>
          <div className={styles.stepsList}>
            {whatToLookFor.map((item) => (
              <div key={item.rank} className={styles.stepCard}>
                <span className={styles.stepNum}>{item.rank}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{item.name}</p>
                  <p className={styles.stepDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* The six cards — one short answer per brand, the shape "Does Starling work in Japan?" already ranks with. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>6 cards compared</span>
          <h2 className={styles.sectionTitle}>Which travel cards work in Japan, and who does each one suit?</h2>
          <p className={styles.bodyText}>
            All six work in Japan; what separates them is the condition each one suits. Figures are from each
            issuer&apos;s own page, read {CHECKED}.
          </p>
          {sixCards.map((card) => (
            <div key={card.name} className={styles.providerBlock}>
              <div className={styles.providerHeader}>
                <h3 className={styles.providerName}>{card.q}</h3>
                <span className={styles.providerBadge} style={{ background: "var(--sumi)" }}>
                  {card.name}
                </span>
              </div>
              <p className={styles.bodyText}>{card.a}</p>
              <p className={styles.bodyText} style={{ fontSize: "0.88rem" }}>
                <strong>Suits:</strong> {card.suits}.
                {card.link ? (
                  <>
                    {" "}More:{" "}
                    <Link href={card.link.href} style={{ color: "var(--red)", fontWeight: 600 }}>{card.link.text}</Link>.
                  </>
                ) : null}
              </p>
            </div>
          ))}
        </section>

        {/* "does starling work in japan" / "starling bank in japan", as a verbatim H2 (22 Nov 2026). */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Starling</span>
          <h2 className={styles.sectionTitle}>Does Starling work in Japan?</h2>
          <p className={styles.bodyText}>
            Yes. Starling Bank states &ldquo;spend and withdraw abroad with no fees from us&rdquo; on its personal
            current account and uses Mastercard&apos;s exchange rate, with cash capped at a daily limit of £300 in the local-currency equivalent.
          </p>
          <p className={styles.bodyText}>
            The Japanese machine can still add a fee of its own — Japan Post Bank publishes ¥220 including tax per
            use for certain overseas cards — and you should press the yen button, not pounds, when a terminal or
            ATM offers both. Against Wise, Starling suits UK residents who already hold the account; Wise suits
            anyone who wants yen held in advance or a published monthly ATM allowance. Checked on
            starlingbank.com, {CHECKED}.
          </p>
        </section>

        {/* The AI-mode questions about a card for someone living in Japan (22 Nov 2026). */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Living in Japan</span>
          <h2 className={styles.sectionTitle}>Top-rated multi-currency cards for expats in Japan?</h2>
          <p className={styles.bodyText}>
            For an expat with a Japanese address, the two multi-currency cards with published Japan-resident fees are
            Wise and Revolut, and both give 25,000 JPY of free ATM cash a month. Wise&apos;s Japanese card costs 1,200
            JPY with no overseas transaction fee and charges 100 JPY + 1.75% above the allowance; Revolut&apos;s free
            Standard plan charges 2% above it, and 0.5% on exchanges over 300,000 JPY a month (1% at weekends).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Japan-resident account", "Wise (Japan)", "Revolut Standard (Japan)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {japanResidentRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.wise}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.revolut}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: 2026-11-30 · https://wise.com/jp/pricing/card-fees · {REVOLUT_JP_FEES_URL} ·
            help.revolut.com/en-JP. The 25,000 JPY allowances are the Japan accounts&apos;; a card registered in
            another country keeps that country&apos;s allowance from the table further down. No ranking site or
            rating is used here — &ldquo;top-rated&rdquo; is the search wording, and the answer is the two cards
            whose Japan fees are published.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2.5rem" }}>Top-rated multi-currency cards for students in Japan?</h2>
          <p className={styles.bodyText}>
            A student enrolled in Japan with a Japanese address can hold the same Wise Japan card (1,200 JPY, 25,000
            JPY of free ATM cash a month) or Revolut&apos;s free Standard plan (25,000 JPY free, then 2%); a student
            on a short exchange who keeps a home bank account should use the home-country card from the country
            table below, such as Wise at 250 USD, 250 GBP or 250 EUR a month.
          </p>
          <p className={styles.bodyText}>
            Students who also need a phone line set up in Japan will find the SIM side in{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" style={{ color: "var(--red)", fontWeight: 600 }}>Japan SIM cards for students</Link>.
          </p>

          <h2 className={styles.sectionTitle} style={{ marginTop: "2.5rem" }}>Top-rated multi-currency cards for freelancers in Japan?</h2>
          <p className={styles.bodyText}>
            A freelancer living in Japan gets the same Wise Japan card terms as an expat — 25,000 JPY of free ATM cash a
            month, then 100 JPY + 1.75% — and Wise runs a separate business account for companies. Check
            wise.com/jp for which account type fits how you invoice before you open one.
          </p>
        </section>

        {/* Q2 — country picks, the question asked as "best travel card for Japan from the US / UK". */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By country</span>
          <h2 className={styles.sectionTitle}>What is the best travel card for Japan from Australia, the UK or the US?</h2>
          <p className={styles.bodyText}>
            From Australia and the US, Wise — its free ATM cash is 400 AUD and 250 USD a month respectively, and
            the Australian one is the largest Wise publishes. From the UK the answer is a UK app bank first,
            Monzo or Starling, with Wise as a second card, because Monzo states card payments abroad are
            fee-free and Starling states no fees of its own on spending or withdrawing abroad.
          </p>
          <p className={styles.bodyText}>
            The reason the answer changes with the country is that Wise&apos;s free ATM allowance follows the
            country your account is registered in, not the country you are standing in. A Canadian account gets
            100 CAD a month; an Australian one gets four times that. Singapore accounts get 100 SGD, and a
            Malaysian account counts withdrawals rather than only the amount: 2 free a month up to 1,000 MYR.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Where your account is", "Wise card cost", "Free ATM withdrawals", "Above that"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {wiseByCountry.map((row) => (
                    <tr key={row.country}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.country}</td>
                      <td className={styles.tdPrice}>{row.card}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.free}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.over}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            wise.com/us, /gb, /de, /au, /ca, /sg and /my pricing/card-fees, read {CHECKED}. The Japanese ATM operator&apos;s
            fee is separate from every figure above.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "2.5rem" }}>
            Which card to reach for first, by where you bank
          </h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Country", "First card", "Why", "Second card to carry"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {countryPicks.map((row) => (
                    <tr key={row.country}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.country}</td>
                      <td className={styles.tdProvider}>{row.first}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.84rem" }}>{row.second}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "2.5rem" }}>
            US credit cards with no foreign transaction fee
          </h3>
          <p className={styles.bodyText}>
            Only three are listed here, and only with what the issuer itself publishes: the annual fee and the
            foreign-transaction-fee wording. Sign-up bonuses and points valuations move month to month and are
            not what decides whether a card is worth carrying through a yen terminal.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Card", "Annual fee", "What the issuer says about foreign transaction fees"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {usCreditCards.map((row) => (
                    <tr key={row.card}>
                      <td className={styles.tdProvider}>{row.card}</td>
                      <td className={styles.tdPrice}>{row.fee}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.fx}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            capitalone.com and creditcards.chase.com card pages, read {CHECKED}. Annual fees and terms change —
            confirm on the issuer&apos;s page before you apply.
          </p>
        </section>

        {/* Klook: the costs that can be settled before the card ever sees a yen terminal */}
        <KlookTripPrep
          heading="What Can You Book With Your Card Before You Fly?"
          intro="Anything with a fixed yen price and a date: data, transport passes, airport trains, day tours. Every one of them you prepay in your own currency is one fewer conversion on the trip — and one fewer chance to be handed a dynamic-currency-conversion prompt at a counter."
          items={bestTravelCardTripPrep}
        />

        {/* Q3 — the "visa vs mastercard in japan" query, answered from the ATM operators' own brand lists. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Networks</span>
          <h2 className={styles.sectionTitle}>Is Visa or Mastercard better in Japan?</h2>
          <p className={styles.bodyText}>
            Neither has a clear edge, and the two Japanese ATM networks a visitor actually uses list both.
            Carry one of each rather than two of the same brand — that is the version of this decision that
            changes anything on the trip.
          </p>
          <p className={styles.bodyText}>
            Seven Bank states that its ATMs serve cards issued overseas on Visa (including PLUS), Mastercard
            (including Maestro and Cirrus), UnionPay, American Express, JCB, Discover and Diners Club. Japan
            Post Bank lists VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China UnionPay and DISCOVER. JCB is
            Japan&apos;s own network, which is why it appears on both lists and on terminals everywhere here;
            American Express is on Seven Bank&apos;s list but not on Japan Post Bank&apos;s, which is a concrete
            reason not to arrive with an Amex as your only card. Both lists read {CHECKED}.
          </p>
        </section>

        {/* Q4 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Debit or credit</span>
          <h2 className={styles.sectionTitle}>Should I use a debit or credit card in Japan?</h2>
          <p className={styles.bodyText}>
            Both, for different jobs: a multi-currency debit card for cash and day-to-day spending, a
            no-foreign-transaction-fee credit card for hotels, rail passes and anything large enough that you
            would want the purchase protection. What you should not do is take yen out of an ATM on a credit
            card — that is a cash advance, and a cash-advance fee plus interest from day one is the normal
            treatment.
          </p>
          <p className={styles.bodyText}>
            Prepaid travel-money cards sit awkwardly between the two. The rate is fixed at the moment you load
            the card rather than the moment you spend, so you are accepting whatever was on sale that day for
            the whole trip — and you cannot undo it if the yen moves.
          </p>
          <p className={styles.bodyText}>
            Counting on a credit card&apos;s travel insurance? Many card-linked policies are pay-and-claim, so a
            Japanese hospital asks for the full bill first; check the card&apos;s medical limit, or compare the{" "}
            <Link href="/guides/money/best-travel-insurance-japan">best travel insurance for Japan</Link> before you
            fly.
          </p>
        </section>

        {/* Cards to Avoid */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Watch out</span>
          <h2 className={styles.sectionTitle}>Cards and Options to Avoid</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Card / Method", "Why to Avoid"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cardsToAvoid.map((row) => (
                    <tr key={row.card}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.card}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Q5 — the long-tail query "i'm travelling to japan. what card should i use to minimise fees?" */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Minimising fees</span>
          <h2 className={styles.sectionTitle}>What card should I use in Japan to minimise fees?</h2>
          <p className={styles.bodyText}>
            A card that converts at the mid-market rate and gives you a free monthly ATM allowance — Wise, or a
            UK app bank if you have one — used with two habits: always pay in yen, and withdraw cash in large
            amounts rather than small ones.
          </p>
          <p className={styles.bodyText}>
            The arithmetic behind the second habit is that there are two fees on a withdrawal and they behave
            differently. Your card&apos;s fee is a percentage of the amount above a monthly allowance, so it
            does not care how many withdrawals you make. The Japanese machine&apos;s fee is per transaction —
            Japan Post Bank publishes ¥220 including tax per use — so it cares about nothing else. Seven Bank
            allows ¥100,000 in a single withdrawal, which is the cheapest way to hold a week of cash.
          </p>
          <ul className={styles.bodyList}>
            <li>Use a card with no foreign transaction fee, on Visa or Mastercard, and carry a second on the other network</li>
            <li>Pay in yen at every terminal — see the DCC section below</li>
            <li>Make few, large ATM withdrawals, and keep the total inside your monthly free allowance</li>
            <li>Prepay what you can in your own currency before you fly, so it never becomes a yen conversion at all</li>
          </ul>
          <p className={styles.bodyText}>
            To size those withdrawals, the{" "}
            <Link href="/guides/money/how-much-yen-to-bring-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              how much yen to bring to Japan
            </Link>{" "}
            guide works out a cash budget by trip length, so you can plan the number of ATM visits against
            your card&apos;s free allowance.
          </p>
        </section>

        {/* Q6 — Japanese-side ATM fees, the half of the question most card pages leave out. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Japanese ATMs</span>
          <h2 className={styles.sectionTitle}>Do Japanese ATMs charge foreign cards?</h2>
          <p className={styles.bodyText}>
            They can, and it is separate from anything your own card charges. Japan Post Bank publishes a figure
            — ¥220 including tax per use — while Seven Bank says only that the fee varies by card brand and does
            not print an amount on its overseas-card pages, so no number for it appears below.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ATM", "Cards it states it takes", "Its own fee", "Per withdrawal", "Hours"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {japanAtmRows.map((row) => (
                    <tr key={row.atm}>
                      <td className={styles.tdProvider}>{row.atm}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.takes}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.fee}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.limit}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            sevenbank.co.jp and jp-bank.japanpost.jp overseas-card pages, read {CHECKED}. AEON Bank&apos;s ATMs
            in AEON malls are a third network, not listed in this table. For the full picture
            of where the machines are, see the{" "}
            <Link href="/guides/money/atms-in-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              ATMs in Japan guide
            </Link>; for how an ATM withdrawal compares with the airport and city exchange counters, see{" "}
            <Link href="/guides/money/currency-exchange-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              currency exchange in Japan
            </Link>.
          </p>
        </section>

        {/* Q7 — DCC, requirement (6). */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Pay in yen</span>
          <h2 className={styles.sectionTitle}>Should I pay in yen or my home currency?</h2>
          <p className={styles.bodyText}>
            Always yen. When a Japanese terminal or ATM offers to bill you in your own currency instead, that is
            Dynamic Currency Conversion, and the rate is set by the merchant or the ATM operator rather than by
            your card — so you are swapping a rate you chose for one you did not.
          </p>
          <p className={styles.bodyText}>
            In practice the prompt appears as two buttons on the keypad, one showing a yen figure and one showing
            a figure in dollars, pounds or euros. Choose the yen one. The same choice appears on the ATM screen
            before it dispenses: decline the conversion, take the yen, and let your card do the converting at the
            rate you picked the card for in the first place.
          </p>
          <p className={styles.bodyText}>
            <strong>A worked example (illustrative numbers, not a quoted rate):</strong> a ¥10,000 bill. The yen
            button charges ¥10,000, and your card converts it at its own rate — the mid-market rate on Wise,
            Mastercard&apos;s rate on Monzo or Starling. The home-currency button shows a fixed amount, say 70.00
            in dollars or pounds, converted at a rate the terminal&apos;s operator chose. If your card app would
            have converted the same ¥10,000 to 67.00, the 3.00 difference — about 4.5% — is what accepting
            the conversion costs. You cannot see your card&apos;s figure at the till, so the safe rule is the
            same every time: press the yen button. The same applies to tapping a card at a contactless
            terminal — see{" "}
            <Link href="/guides/money/contactless-payment-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              tap to pay in Japan
            </Link>{" "}
            for where tapping works, trains included.
          </p>
          <p className={styles.bodyText}>
            Paying in yen matters more on a shopping day from 1 November 2026, because{" "}
            <Link href="/guides/money/tax-free-shopping-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              Japan tax free shopping is now a refund
            </Link>
            : you pay the 10% consumption tax up front at the register and get it back only after a customs
            check at departure — by a refund to the card you paid with, if that is the method the shop offers.
          </p>
        </section>

        {/* How to Use */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Practical tips</span>
          <h2 className={styles.sectionTitle}>How to Use Your Travel Card in Japan</h2>
          <div className={styles.stepsList}>
            {howToUseSteps.map((step, i) => (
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

        {/* Do I Still Need Cash? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Cash vs card</span>
          <h2 className={styles.sectionTitle}>Do I Still Need Cash in Japan?</h2>
          <p className={styles.bodyText}>
            Yes — even in 2026. Japan has made significant progress toward a cashless society,
            but cash remains essential for many situations:
          </p>
          <ul className={styles.bodyList}>
            <li>Most small restaurants, ramen shops, and izakayas are cash only</li>
            <li>Temple entrance fees, shrine offerings, and vending machines require coins and notes</li>
            <li>Many rural areas and smaller towns have limited card acceptance</li>
            <li>Some budget accommodation and guesthouses still prefer cash</li>
          </ul>
          <p className={styles.bodyText}>
            A practical approach: withdraw ¥20,000–¥30,000 at a 7-Eleven or Japan Post ATM on arrival
            and keep it as a running cash reserve. Top up as needed. Your travel card handles hotels,
            chain restaurants, and convenience stores; cash covers everything else.
          </p>
          <p className={styles.bodyText}>
            For a full breakdown of where cards work and where they don&apos;t, see our{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              Cash vs Card in Japan guide
            </Link>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            A travel card does not cover the rest of the pre-trip list. For data, start with our <Link href="/guides/esim/best-esim-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>best eSIM for Japan</Link> picks, or a{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>pocket WiFi rental</Link> if several of you are sharing. For the tickets to put on the card first, see{" "}
            <Link href="/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--accent)", fontWeight: 600 }}>teamLab Planets tickets</Link> in Tokyo and the <Link href="/guides/attractions/usj-tickets-express-pass" style={{ color: "var(--accent)", fontWeight: 600 }}>USJ Express Pass</Link> in Osaka.
          </p>
        </section>

        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faqShown.map((item, i) => (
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
            <Link href="/guides/money/wise-vs-revolut-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Wise vs Revolut Japan (2026): Which Travel Card Wins?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/best-travel-insurance-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a10 10 0 0 1 8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6a10 10 0 0 1 8-4z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best Travel Insurance for Japan 2026: Cover and Cost</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/wise-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Wise Card in Japan (2026): ATM Fees, Free Limits &amp; Which ATMs Take It</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/cash-vs-card-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                  <line x1="7" y1="15" x2="12" y2="15" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Cash vs Card in Japan (2026): Where Cards Work and Where You Need Yen</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/atms-in-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" />
                  <line x1="8" y1="7" x2="16" y2="7" />
                  <line x1="8" y1="11" x2="16" y2="11" />
                  <line x1="8" y1="15" x2="12" y2="15" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>ATMs in Japan: Foreign Cards &amp; Fees 2026</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/transport/ic-cards-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="3" width="16" height="14" rx="3" />
                  <line x1="4" y1="10" x2="20" y2="10" />
                  <line x1="9" y1="3" x2="9" y2="10" />
                  <line x1="15" y1="3" x2="15" y2="10" />
                  <circle cx="8.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
                  <circle cx="15.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
                  <path d="M7 21l2-4" />
                  <path d="M17 21l-2-4" />
                  <line x1="7" y1="21" x2="17" y2="21" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>IC Cards in Japan 2026: Suica, Pasmo &amp; How to Use Them</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M3 15h18M9 3v18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>All Japan Money &amp; Payment Guides →</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/money/contactless-payment-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="6" width="22" height="13" rx="2" />
                  <circle cx="12" cy="12.5" r="2.5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Can You Use Contactless Cards in Japan? Subway, JR &amp; Shops</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
