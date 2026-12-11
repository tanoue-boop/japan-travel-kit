import Head from "next/head";
import Link from "next/link";
import EsimBrandCompare from "../../../components/EsimBrandCompare";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import ProviderPlanTable from "../../../components/ProviderPlanTable";
import KlookLink from "../../../components/KlookLink";
import { klookEsim } from "../../../lib/klook-links";
import { esimLink } from "../../../lib/esim-specs";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../lib/simbye";
import {
  formatUsd,
  getProvider,
  plansFor,
  priceAtLeastLabel,
  priceFromLabel,
  pricesCheckedLabel,
  unlimitedFromLabel,
} from "../../../lib/esim-prices";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { esimProductJsonLd } from "../../../lib/esim-picks";
import { EsimCtaTop } from "../../../components/EsimCta";
import EsimVerdictBox from "../../../components/EsimVerdictBox";
import { VERDICT_CHECKED, verdictPrices } from "../../../lib/esim-verdict";
import { hreflangLinks } from "../../../components/Hreflang";

// Two sources, two dates, deliberately.
//
// Every USD figure on this page comes from data/esim-prices.json, which
// scripts/fetch-esim-prices.mjs refreshes daily from Sakura Mobile's own
// comparison post; `pricesCheckedAt` is that date.
//
// OFFICIAL_CHECKED is the day the rest of it — networks, the 3 GB/day throttle,
// hotspot allowances, the Voice+Data plan, when the days start counting, device
// compatibility, the install steps and the SIM pickup options — was read off
// www.sakuramobile.jp itself: /travel/esim/, /travel/sim/, /travel/price/ and
// /info/setting/travel-esim/. Nothing on this page is a figure we could not find
// on one of those pages.
const pricesCheckedAt = pricesCheckedLabel();
const OFFICIAL_CHECKED = "25 October 2026";
// The yen price table (and the summary box at the top) was re-read on this date,
// against the comparison post and the /travel/esim/ price table, which agree on
// every length both of them list (7, 10 and 30 days).
const YEN_PRICES_CHECKED = "9 November 2026";
// The 7, 10, 14 and 30-day tax-included prices in the opening were re-read on
// /travel/esim/ on this date (¥4,620 / ¥5,775 for 7 days, ¥9,900 / ¥14,575 for 30).
const OPENING_PRICES_CHECKED = "11 November 2026";
const OPENING_PRICES_CHECKED_ISO = "2026-11-11";
const SAKURA_ESIM_URL = "https://www.sakuramobile.jp/travel/esim/";
// Trustpilot's own page for sakuramobile.jp, read 2026-11-11: TrustScore 4.8, 1,586 reviews.
const TRUSTPILOT_URL = "https://www.trustpilot.com/review/sakuramobile.jp";
const TRUSTPILOT_CHECKED = "11 November 2026";

// Task jtk-20261127-C01: the unlimited conditions (au, no daily limit, hotspot
// capped at up to 30 GB, sold 1–31 days), the 3 GB/day 200 kbps throttle and the
// "from 1,375 JPY tax incl." headline were re-read on /travel/esim/ on this date.
const CTR_CHECKED = "27 November 2026";
const CTR_CHECKED_ISO = "2026-11-27";

const SAKURA_AFFILIATE ="https://p.sakuramobile.jp/idevaffiliate.php?id=486";

// Task jtk-20261118-R01: the plan-by-product table, the application-steps table,
// the opening answer and the five FAQ answers were read on this date off
// /travel/esim/, /travel/sim/, /travel/wifi/, /monthly/price/, /monthly/voice/
// and /monthly/home-internet/. The travel eSIM 7/14/30-day prices above were
// unchanged on it. The travel Voice+Data eSIM prices are not quoted: the
// /travel/esim/ table prints pre-tax and tax-included figures for it that do not
// reconcile at 10% (e.g. 18,050 JPY shown as 18,855 tax incl.), so the page
// sends readers to the official table for that one product.
const PLANS_CHECKED = "18 November 2026";
const PLANS_CHECKED_ISO = "2026-11-18";
const SAKURA_MONTHLY_PRICE_URL = "https://www.sakuramobile.jp/monthly/price/";
const SAKURA_SIM_URL = "https://www.sakuramobile.jp/travel/sim/";
const SAKURA_WIFI_URL = "https://www.sakuramobile.jp/travel/wifi/";
const SAKURA_VOICE_URL = "https://www.sakuramobile.jp/monthly/voice/";

// Every Sakura row is tax included, as printed on the official pages on PLANS_CHECKED.
const productRows = [
  { product: "Travel eSIM — 3 GB/day (docomo)", length: "1–90 days", data: "3 GB a day, then 200 kbps", price: "¥4,620 / 7 days · ¥9,900 / 30 days", calls: "No — data only" },
  { product: "Travel eSIM — Unlimited (au)", length: "1–31 days", data: "Unlimited on the phone", price: "¥5,775 / 7 days · ¥14,575 / 30 days", calls: "No — data only" },
  { product: "Travel Voice+Data eSIM (au)", length: "Up to 90 days", data: "3 GB a day", price: "See the official table", calls: "Yes — Japanese number, up to 480 min domestic calls; in-person ID check" },
  { product: "Travel SIM card", length: "4–93 days", data: "3 GB/day or unlimited", price: "From ¥3,850", calls: "No — data only" },
  { product: "Travel pocket WiFi rental", length: "Per day", data: "Shared WiFi for any device", price: "From ¥329 a day", calls: "No" },
  { product: "Monthly Voice+Data SIM / eSIM (docomo)", length: "Month to month", data: "5–100 GB a month", price: "¥3,278–¥12,078 a month + ¥5,500 activation", calls: "Yes — 070/080/090 number; calls 16.5 JPY per 30 sec" },
  { product: "Monthly Data Only SIM / eSIM (docomo)", length: "Month to month", data: "5–100 GB a month", price: "¥2,728–¥11,528 a month + ¥5,500 activation", calls: "No" },
  { product: "Monthly pocket WiFi (SoftBank)", length: "Month to month", data: "100 GB or 200 GB", price: "¥5,478 or ¥7,128 a month + ¥5,500 activation", calls: "No" },
  { product: "Home WiFi / fibre", length: "No annual contract", data: "Unlimited", price: "¥7,678 a month (Home WiFi, 1 Gbps fibre) · ¥10,428 (10 Gbps)", calls: "No" },
];

// Sakura Mobile against the three data-only eSIMs this site earns most from.
// Sakura and Klook cells are from their own pages; Simbye and Airalo prices from
// the daily tracker; the phone-number cells from lib/esim-specs and klookEsim.
const SIMBYE_FROM = priceFromLabel("simbye");
const SIMBYE_UNLIMITED_7 = unlimitedFromLabel("simbye", 7);
const AIRALO_UNLIMITED_7 = unlimitedFromLabel("airalo", 7);

// From order to connection, product by product — all read on PLANS_CHECKED.
const orderRows = [
  {
    product: "Travel eSIM (data)",
    order: "Order online, any time before you fly",
    receive: "Email with a link to your eSIM page; you issue the QR code there — no pickup",
    starts: "3 GB/day: the day you install it. Unlimited: the day the phone connects in Japan",
  },
  {
    product: "Travel Voice+Data eSIM",
    order: "Order online",
    receive: "In-person pickup at a counter for the ID check; the eSIM is not emailed",
    starts: "The day the QR code is issued after the ID check",
  },
  {
    product: "Travel SIM card",
    order: "Order at least 3 days before the pickup date",
    receive: "Narita, Haneda, Kansai or Fukuoka airport counter, the Shinjuku office, a hotel, a post office or a residential address",
    starts: "Insert, set the APN; no return — dispose of the SIM after use",
  },
  {
    product: "Pocket WiFi rental",
    order: "Order online",
    receive: "Narita, Haneda, Kansai, Fukuoka or New Chitose airport, a post office, or your accommodation",
    starts: "Return in the prepaid envelope via any Japan Post mailbox",
  },
  {
    product: "Monthly SIM / eSIM",
    order: "Apply online in English; no Japanese bank account needed",
    receive: "With a residence card or My Number card: online ID check, then eSIM QR by email or SIM by post. Passport only: pick up at an airport counter or the Shinjuku office",
    starts: "Month to month, no lock-in",
  },
];

const FROM = priceFromLabel("sakura");
const THIRTY_DAY = priceAtLeastLabel("sakura", 90);
const UNLIMITED_30 = unlimitedFromLabel("sakura", 30);
const AIRALO_FROM = priceFromLabel("airalo");

// Yen prices as Sakura Mobile's own comparison post prints them, read on
// OFFICIAL_CHECKED. The USD column is not hard-coded here — it is looked up from
// the daily tracker so the two can never disagree about which plan costs what.
const sakuraPlans = plansFor("sakura");
function usdFor(days: number, unlimited: boolean): string {
  const plan = sakuraPlans.find((p) => p.days === days && p.unlimited === unlimited);
  return plan ? formatUsd(plan.priceUsd) : "—";
}

const priceRows = [
  { days: 3, capJpy: "¥2,750", unlimitedJpy: "¥3,245" },
  { days: 5, capJpy: "¥3,850", unlimitedJpy: "¥4,565" },
  { days: 7, capJpy: "¥4,620", unlimitedJpy: "¥5,775" },
  { days: 10, capJpy: "¥5,610", unlimitedJpy: "¥7,370" },
  { days: 15, capJpy: "¥7,165", unlimitedJpy: "¥9,680" },
  { days: 30, capJpy: "¥9,900", unlimitedJpy: "¥14,575" },
];

// The difference the product pages actually draw between the two data plans.
// Both wordings in the "After the daily allowance" row are Sakura Mobile's own,
// and they differ by product: the eSIM page says 200 Kbps, the SIM card page
// says 1 Mbps, for the same 3 GB/day plan.
const planDiffRows = [
  { feature: "Network", unlimited: "5G on au (KDDI)", cap: "5G on docomo" },
  { feature: "High-speed data", unlimited: "Unlimited on the phone itself", cap: "Up to 3 GB per day" },
  {
    feature: "After the daily allowance",
    unlimited: "No daily allowance to run out of",
    cap: "Not cut off, but limited to 200 kbps on the eSIM, or 1 Mbps on the physical SIM card",
  },
  {
    feature: "When it resets",
    unlimited: "—",
    cap: "Next day — Sakura Mobile's plan guide describes the allowance as resetting at midnight",
  },
  {
    feature: "Hotspot / tethering",
    unlimited: "Available, with one allowance for the whole trip: 2 GB on 1–3 day plans, 6 GB on 7 days, 15 GB on 15 days, 30 GB on 27–31 days",
    cap: "Available",
  },
  {
    feature: "Japanese phone number",
    unlimited: "No — data only",
    cap: "No — data only on this plan; the separate Voice+Data eSIM adds one",
  },
  {
    feature: "When you can install it",
    unlimited: "Before you fly — you can install it in your home country",
    cap: "Only on the day you want it to start",
  },
  {
    feature: "When the days start counting",
    unlimited: "Once you arrive in Japan",
    cap: "Once you install the eSIM",
  },
];

// Physical SIM against eSIM, same provider. Every row is a difference the
// product pages state, not a general eSIM-vs-SIM argument.
const simVsEsimRows = [
  {
    feature: "How you get it",
    esim: "QR code, issued to you — nothing ships",
    sim: "Collected or delivered inside Japan",
  },
  { feature: "Plan lengths sold", esim: "1 to 90 days", sim: "4, 7, 10, 12, 15, 21, 31, 46, 62 and 93 days" },
  {
    feature: "Networks",
    esim: "au (Unlimited) or docomo (3 GB/day)",
    sim: "au (Unlimited) or docomo (3 GB/day)",
  },
  { feature: "Speed once 3 GB is used in a day", esim: "200 kbps", sim: "1 Mbps" },
  {
    feature: "Japanese phone number",
    esim: "Data only — the Voice+Data eSIM is a separate product",
    sim: "No — data only",
  },
  {
    feature: "Device requirement",
    esim: "SIM-free and eSIM-capable; the China, Hong Kong and Macau versions of iPhones and Apple Watches are not compatible",
    sim: "SIM-free (unlocked)",
  },
  { feature: "Lead time", esim: "None — it is issued to you, not posted", sim: "Order at least 3 days before your pickup date" },
  { feature: "Giving it back", esim: "Nothing to return", sim: "No return needed" },
];

// Where a physical SIM can reach you. All four options are named on /travel/sim/.
const pickupRows = [
  {
    where: "Airport counter",
    detail: "Narita, Haneda, Kansai or Fukuoka International Airport",
    note: "The usual choice — you land, collect, and you are online before the train",
  },
  {
    where: "Your hotel",
    detail: "Sakura Mobile ships to any hotel in Japan",
    note: "Receive it at check-in; good if you land late or at an airport with no counter",
  },
  {
    where: "A local post office",
    detail: "Available nationwide",
    note: "Sakura Mobile suggests this for Airbnb stays, where deliveries are awkward",
  },
  {
    where: "A residential address",
    detail: "Pickup is available across Japan, including residential addresses",
    note: "For stays with friends, family or a long-term rental",
  },
];

const pros = [
  "English site, English checkout and an English help centre",
  "eSIM, physical SIM card or pocket WiFi — three ways in, same company",
  "Unlimited 5G on au, or 3 GB a day on docomo",
  "A Japanese phone number is available at all, via the Voice+Data eSIM",
  "Collect at Narita, Haneda, Kansai or Fukuoka, or have it sent to your hotel",
];

const cons = [
  "Several times the price of a data-only travel eSIM",
  "The main eSIM and SIM card plans carry no phone number",
  "Voice+Data needs an in-person ID check after you land",
  "China, Hong Kong and Macau iPhones cannot use the eSIM at all",
  "Hotspot data on the Unlimited plan has a trip allowance, unlike the on-device data",
];

const whoFor = [
  {
    title: "Long-stay travellers",
    desc: "The eSIM is sold for up to 90 days and the physical SIM for up to 93, in single-day steps — so a six-week stay is one purchase rather than a chain of short plans.",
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
    title: "Travellers who need a Japanese number",
    desc: "Almost every travel eSIM for Japan is data only. Sakura Mobile's Voice+Data eSIM is the exception: a Japanese number, SMS and domestic calls, in exchange for an in-person ID check once you are in the country.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: "Rural & countryside explorers",
    desc: "Docomo has the widest rural coverage of any Japanese carrier, and the 3 GB/day plan is the one that rides it. If you are heading to Tohoku, Shikoku or rural Kyushu, that is the plan to pick — the Unlimited plan runs on au instead.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Anyone whose phone cannot take an eSIM",
    desc: "A locked handset, an older phone, or a China, Hong Kong or Macau iPhone rules out most travel eSIMs. Sakura Mobile still has a physical SIM card and a pocket WiFi rental to fall back on.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

// The install flow as Sakura Mobile's own setup guide writes it.
const setupSteps = [
  {
    title: "Turn off every other eSIM and SIM on the phone",
    desc: "Sakura Mobile's setup guide opens with this: switch off any other eSIM or physical SIM besides theirs before you start, so the install does not land on the wrong line.",
  },
  {
    title: "Get on stable WiFi",
    desc: "The profile downloads over the internet, so you need a connection that will not drop halfway — hotel or home WiFi, not an airport hotspot you are walking away from.",
  },
  {
    title: "Issue the QR code, then scan or long-press it",
    desc: "Sakura Mobile issues the eSIM as a QR code. Display it, then scan it with the phone you want it on — or long-press it if the code is already on that screen. There is no manual SM-DP+ entry step in the guide.",
  },
  {
    title: "On Android, finish the APN settings",
    desc: "Android needs one more step that iPhone does not: name sakuramobile, APN vmobile.jp, username sakura@sakuramobile.jp, password sakura, auth type PAP or CHAP — all in lower case.",
  },
  {
    title: "Install at the right moment for your plan",
    desc: "Unlimited can be installed before you fly: the usage period starts once you arrive in Japan. The 3 GB/day plan starts the moment you install it, so install that one only after you land. Voice+Data cannot be activated before you arrive at all.",
  },
];

// The five questions the brand searcher actually types, answered only from
// sakuramobile.jp (read PLANS_CHECKED) and Trustpilot's own page (TRUSTPILOT_CHECKED).
const faqItems = [
  {
    q: "Is Sakura Mobile legit?",
    a: `Yes. Sakura Mobile is run by Og inc., a company in Nishishinjuku, Shinjuku-ku, Tokyo, and has served travellers and residents in Japan since 2014 — more than 500,000 customers by its own count — with English sign-up, English support, plans on docomo and au, and airport counters at Narita, Haneda, Kansai and Fukuoka (sakuramobile.jp/about-us, read 4 December 2026). On Trustpilot it held a 4.8 TrustScore from 1,586 reviews when read on ${TRUSTPILOT_CHECKED}. For a one- or two-week data-only trip it is not the cheap option: a 7-day travel eSIM is ¥4,620 (3 GB/day) or ¥5,775 (unlimited), tax included.`,
  },
  {
    q: "How much does Sakura Mobile cost?",
    a: `Tax included, as printed on sakuramobile.jp on ${PLANS_CHECKED}: the monthly Voice+Data SIM or eSIM with a Japanese number is ¥3,278 a month for 5 GB up to ¥12,078 for 100 GB, and Data Only is ¥2,728 to ¥11,528, each plus a ¥5,500 activation fee. The travel eSIM is ¥4,620 for 7 days or ¥9,900 for 30 days on 3 GB/day, and ¥5,775 or ¥14,575 unlimited. The travel SIM card starts at ¥3,850, pocket WiFi rental at ¥329 a day, and Home WiFi at ¥7,678 a month.`,
  },
  {
    q: "Is Sakura Mobile really unlimited?",
    a: `On the phone itself, yes: the Unlimited eSIM runs on au (KDDI) 5G with no daily limit, sold for 1 to 31 days (¥5,775 for 7 days, tax included). The limit is on hotspot use, which is capped at up to 30 GB depending on plan length. The cheaper 3 GB/day plan on docomo is not unlimited — after 3 GB in a day the eSIM slows to 200 kbps until the next day. Read on sakuramobile.jp/travel/esim/ on ${CTR_CHECKED}.`,
  },
  {
    q: "Sakura Mobile eSIM vs SIM card — which to choose?",
    a: `The eSIM for most travellers: it arrives by email, nothing ships, and the travel eSIM starts from ¥1,375 tax included. Take the SIM card (from ¥3,850, ordered at least 3 days before pickup at Narita, Haneda, Kansai or Fukuoka airport, a hotel or a post office) if your phone cannot take an eSIM — including the China, Hong Kong and Macau iPhones — or if you want the gentler throttle: after 3 GB in a day the SIM card drops to 1 Mbps, the eSIM to 200 kbps. Read on sakuramobile.jp on ${CTR_CHECKED}.`,
  },
  {
    q: "Does Sakura Mobile give you a Japanese phone number?",
    a: `Only on its Voice+Data plans. The monthly Voice+Data SIM or eSIM gives a normal 070, 080 or 090 number, which Sakura Mobile says can be used to open a bank account and rent an apartment; domestic calls are 16.5 JPY per 30 seconds. The travel 3 GB/day Voice+Data eSIM adds a number and up to 480 minutes of domestic calls on the longest plans, but needs an in-person ID check at a counter before it starts. The travel data eSIMs and SIM cards are data only. Read on sakuramobile.jp on ${PLANS_CHECKED}.`,
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/esim/sakura-mobile-review") } });

// A31 (27 Nov 2026): "sakura mobile" brand searches are most of this page's 3,395 impressions
// at 8.8th (CTR 0.4%), so the title answers the brand searcher's three questions — price,
// plans, how to sign up — and the page opens with the sign-up button.
//
// P01 (2 Dec 2026): GSC 28 days to 28 Nov had "sakura mobile" 1,246 impressions at 8.2,
// "sakura esim" 162, "sakura sim card" 124 and "sakura mobile sim card" 113 — all landing
// here, all 0 clicks. The title now leads with the product names they type (eSIM / SIM),
// and the opening gives the price, the plan length and the three ways to receive it.
//
// C01 (4 Dec 2026): 8.7th, 4,561 impressions, 11 clicks (0.2%) in the 28 days to 1 Dec. The
// brand query itself ("sakura mobile", 1,575 impressions) goes to the official site, so the
// title now leads with what the official site does not answer — review, prices and whether
// it is legit — and the opening states who runs it. Google's top three for "sakura mobile
// review" on 4 Dec were Trustpilot, Cybernews and mybestsim ("Is it reliable?"), all leading
// with "Review" and a trust question.
//
// P01 (5 Dec 2026): in the 28 days to 2 Dec, the product-word queries landing here were
// "sakura esim" (216), "sakura sim card" (124), "sakura mobile sim card" (112) and "sakura sim"
// (99), all at 0 clicks. The title now says "SIM Card" and the description names "Sakura eSIM"
// and "Sakura SIM card" in those words; the figures are the ones already on the page.
const TITLE = "Sakura Mobile Review 2026: eSIM & SIM Card Prices, Legit?";
// Travel SIM card "from 3,500 JPY (3,850 JPY, tax incl.)"; travel eSIM "from 1,250 JPY
// (1,375 JPY, tax incl.)"; 7 days ¥4,620 / ¥5,775; and /about-us/: "Serving Japan Since
// 2014", "500,000+ Customers", "Rated 4.8★ on Trustpilot with 1,500+ reviews", "operated by
// Og inc." at Nishishinjuku, Shinjuku-ku, Tokyo — all re-read on sakuramobile.jp on this date.
const OPENING_CHECKED = "4 December 2026";
const OPENING_CHECKED_ISO = "2026-12-04";
const SAKURA_ABOUT_URL = "https://www.sakuramobile.jp/about-us/";
const SIM_CARD_FROM = "¥3,850";
const DESCRIPTION = `Sakura Mobile review: Sakura eSIM from ${verdictPrices.sakuraTravelFrom}; 7 days ${verdictPrices.sakuraTravel7Days3Gb} (3 GB/day) or ${verdictPrices.sakuraTravel7DaysUnlimited} unlimited; Sakura SIM card from ${SIM_CARD_FROM}. Tokyo firm since 2014.`;

export default function SakuraMobileReviewPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim/sakura-mobile-review" />
        {hreflangLinks("/guides/esim/sakura-mobile-review")}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim/sakura-mobile-review" />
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
            __html: esimProductJsonLd("sakura", "/guides/esim/sakura-mobile-review", "Sakura Mobile Travel eSIM", "Japan-based travel eSIM with 3 GB/day and unlimited data plans."),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: "/guides/esim/sakura-mobile-review",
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
          <Link href="/guides/esim" className={styles.breadLink}>eSIM</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Sakura Mobile Review</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Prices checked {pricesCheckedAt}
          </p>
          <h1 className={styles.heroTitle}>
            Sakura Mobile Review 2026: <br />eSIM &amp; SIM Prices, Is It Legit?
          </h1>
          <p className={styles.heroSubtitle}>
            Sakura Mobile&apos;s travel eSIM costs from {verdictPrices.sakuraTravelFrom}, and 7 days is{" "}
            {verdictPrices.sakuraTravel7Days3Gb} on 3 GB/day (docomo) or {verdictPrices.sakuraTravel7DaysUnlimited} on
            Unlimited (au); the SIM card is from {SIM_CARD_FROM}, tax included. It is a Japanese company for visitors —
            run by Og inc. in Shinjuku, Tokyo, serving travellers since 2014 — with pickup counters at Narita, Haneda,
            Kansai and Fukuoka airports (sakuramobile.jp, Last checked: {OPENING_CHECKED_ISO}).
          </p>
          <div className={styles.heroBadges}>
            {["Prices checked daily", "Independently Reviewed", "Physical SIM & eSIM"].map((t) => (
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
            We may earn a small commission if you buy through them, at no extra cost to you.
            This doesn&apos;t affect our review or verdict.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* P01: the sign-up button straight under the opening, before anything else, with one
            line for the reader who is only comparing prices. Same links as before the move. */}
        <div className={styles.pickCtaRow} style={{ marginBottom: "0.6rem" }}>
          <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            Get Sakura Mobile →
          </a>
          <a href={esimLink("simbye")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            Short trip: Simbye eSIM →
          </a>
          <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            Short trip: Klook eSIM →
          </KlookLink>
        </div>
        <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", margin: "0 0 1.5rem", lineHeight: 1.6 }}>
          Comparing on price? Simbye&apos;s Japan eSIM starts at {SIMBYE_FROM}, and its code{" "}
          <strong>{SIMBYE_DISCOUNT_CODE}</strong> takes {SIMBYE_DISCOUNT_PERCENT}% off (price feed checked{" "}
          {pricesCheckedAt}).{" "}
          <a href={esimLink("simbye")} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">
            See Simbye&apos;s Japan plans →
          </a>{" "}
          No Klook price is shown — it changes by date.
        </p>

        {/* P01: the three things the "sakura mobile sim card / esim" searcher asks, answered
            in the first screen. The full tables are further down the page. */}
        <section className={styles.bodySection} style={{ marginBottom: "1.5rem" }}>
          <h2 className={styles.sectionTitle}>Is Sakura Mobile legit?</h2>
          <p className={styles.bodyText}>
            Yes. Sakura Mobile is operated by Og inc., a company in Nishishinjuku, Shinjuku-ku, Tokyo, and says it has
            served more than 500,000 travellers and residents since 2014, entirely in English. It sells on docomo and au,
            two of Japan&apos;s largest networks, has staffed counters at four airports, and its own About page quotes a
            4.8★ Trustpilot rating from 1,500+ reviews (
            <a href={SAKURA_ABOUT_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              sakuramobile.jp/about-us
            </a>
            , read {OPENING_CHECKED}). The catch is price, not trust: for a one- or two-week data-only trip it costs
            more than a data-only eSIM.
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile eSIM vs SIM card — which to choose?</h2>
          <p className={styles.bodyText}>
            Same networks and plans (3 GB/day on docomo or Unlimited on au), different delivery: the eSIM is a QR
            code sent by email, sold for 1–90 days, while the SIM card is a physical card sold for 4–93 days that you
            collect in Japan. Take the SIM card if your phone cannot take an eSIM, including China, Hong Kong and
            Macau iPhones; after 3 GB in a day it slows to 1 Mbps rather than the eSIM&apos;s 200 kbps.
          </p>
          <h2 className={styles.sectionTitle}>How much is Sakura Mobile?</h2>
          <p className={styles.bodyText}>
            The travel eSIM is from {verdictPrices.sakuraTravelFrom}; 7 days is {verdictPrices.sakuraTravel7Days3Gb}{" "}
            (3 GB/day) or {verdictPrices.sakuraTravel7DaysUnlimited} (Unlimited), and the SIM card is from{" "}
            {SIM_CARD_FROM}, tax included. The monthly plan with a Japanese number is {verdictPrices.sakuraMonthly5Gb}{" "}
            a month plus {verdictPrices.sakuraActivation} activation.
          </p>
          <h2 className={styles.sectionTitle}>Can you pick up a Sakura Mobile SIM card at the airport?</h2>
          <p className={styles.bodyText}>
            Yes — at counters in 4 airports: Narita, Haneda, Kansai and Fukuoka, if you order at least 3 days
            before the pickup date. It can also be sent to your hotel or a post office; the data eSIM needs no
            pickup at all.
          </p>
        </section>

        {/* The one conclusion box (A31): the brand searcher's sign-up button first, then the
            three-row pick by use. Replaces the old "Quick Verdict" box further down. */}
        <EsimVerdictBox
          route="/guides/esim/sakura-mobile-review"
          label="Sakura Mobile in one line"
          top="sakura"
          lead={
            <>
              <strong>Sakura Mobile&apos;s travel eSIM starts from {verdictPrices.sakuraTravelFrom}</strong> —{" "}
              {verdictPrices.sakuraTravel7Days3Gb} for 7 days on 3 GB/day or {verdictPrices.sakuraTravel7DaysUnlimited} on
              Unlimited — and <strong>its monthly Voice + Data plan with a Japanese number from{" "}
              {verdictPrices.sakuraMonthly5Gb} a month</strong> plus {verdictPrices.sakuraActivation} activation, tax
              included (sakuramobile.jp, read {VERDICT_CHECKED}). You sign up on its own site; for a one- or two-week,
              data-only trip, the Klook eSIM in the table is the simpler buy.
            </>
          }
        />

        {/* Answer first: what it is, what it costs, who it is for — in the first body paragraph. */}
        <p className={styles.bodyText}>
          <strong>Sakura Mobile suits travellers staying a few weeks to a month and long-stay residents better
          than a one-week trip:</strong> its travel eSIM starts from <strong>¥1,375</strong>, but 7 days costs{" "}
          <strong>¥4,620</strong> on 3 GB/day (docomo, 200 kbps after 3 GB) or <strong>¥5,775</strong> on
          Unlimited (au, no daily cap, hotspot capped at up to 30 GB, sold for 1–31 days), tax included. For a
          stay of three months or more, its monthly SIM or eSIM with a Japanese number is the better buy (read
          on sakuramobile.jp, {CTR_CHECKED}).
        </p>
        <p className={styles.bodyText}>
          <strong>Sakura Mobile</strong> is a Japanese provider that sells both short-term travel plans — a{" "}
          <strong>Sakura Mobile eSIM</strong> from <strong>¥4,620 for 7 days</strong> or a SIM card from ¥3,850 —
          and month-to-month resident plans, where a <strong>Sakura Mobile SIM card</strong> or eSIM with a
          070/080/090 Japanese number costs from <strong>¥3,278 a month</strong> on docomo plus a ¥5,500
          activation fee (tax included, sakuramobile.jp, {PLANS_CHECKED}). Take the monthly plan if you are
          staying three months or more — study, a working holiday or a job — and the travel eSIM for a few weeks
          to a month; for one or two weeks of data only, a data-only eSIM such as Simbye or Klook&apos;s costs less.
        </p>

        <EsimBrandCompare brand="sakura" />

        <EsimCtaTop />

        {/* Every plan, one table. The first row is the decision; the rest is the price list. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Plans &amp; prices</span>
          <h2 className={styles.sectionTitle}>What does Sakura Mobile sell, and how much does each plan cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Two families of products: travel plans you buy by the day, and monthly plans for people who
            live in Japan. The monthly Voice+Data SIM or eSIM starts at <strong>¥3,278 a month</strong> with a
            Japanese number; a week on the travel eSIM is <strong>¥4,620</strong>. All prices tax included.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Length</th>
                    <th>Data</th>
                    <th>Price (tax incl.)</th>
                    <th>Phone number &amp; calls</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>Which one?</td>
                    <td className={styles.ftEsim} colSpan={4}>
                      <strong>In Japan for a month or more → the monthly SIM or eSIM. Two weeks or less, data only →
                      compare a data-only eSIM first.</strong> Between the two, the travel eSIM.
                    </td>
                  </tr>
                  {productRows.map((row) => (
                    <tr key={row.product}>
                      <td className={styles.ftFeature}>{row.product}</td>
                      <td className={styles.ftSim}>{row.length}</td>
                      <td className={styles.ftSim}>{row.data}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td className={styles.ftSim}>{row.calls}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {PLANS_CHECKED_ISO} —{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>travel eSIM</a>,{" "}
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>travel SIM card</a>,{" "}
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>pocket WiFi rental</a>{" "}
            and{" "}
            <a href={SAKURA_MONTHLY_PRICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>monthly price list</a>{" "}
            on sakuramobile.jp. Fibre also carries an initial fee of ¥3,300–¥25,300 depending on the building;
            Home WiFi&apos;s is ¥5,500. Students get ¥1,100 off the monthly activation fee with the code
            &ldquo;studentdiscount&rdquo;. Which monthly tier fits a long stay is covered in{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={tools.inlineLink}>Japan SIM card for a long-term stay</Link>,{" "}
            the residence-card order of things in{" "}
            <Link href="/guides/esim/japan-sim-card-working-holiday" className={tools.inlineLink}>the working holiday SIM guide</Link>,{" "}
            and the home line in{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" className={tools.inlineLink}>home internet for foreigners</Link>.
          </p>
        </section>

        {/* What is Sakura Mobile */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Overview</span>
          <h2 className={styles.sectionTitle}>What is Sakura Mobile?</h2>
          <p className={styles.bodyText}>
            Sakura Mobile is a Japan-focused SIM and eSIM provider built for foreign visitors. Unlike global
            eSIM marketplaces such as Airalo, it is a Japan specialist: the plans, the airport counters, the
            compatibility checker and the help centre all exist for people arriving in Japan with a foreign
            handset, and all of it is in English.
          </p>
          <p className={styles.bodyText}>
            It sells three products. The <strong>travel eSIM</strong> is issued as a QR code and runs 1 to 90
            days. The <strong>travel SIM card</strong> is a physical SIM you collect at an airport or have
            posted to a hotel, sold in fixed lengths up to 93 days. The <strong>pocket WiFi</strong> rental is
            the fallback for a phone that can take neither — Sakura Mobile lists it from 299 JPY/day
            (329 JPY/day, tax incl.), read on {OFFICIAL_CHECKED}. How that rental compares with the other
            Japan pocket WiFi companies is in our{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>best pocket WiFi for Japan</Link>{" "}
            guide.
          </p>
          <p className={styles.bodyText}>
            Its unlimited travel eSIM runs on au (KDDI) 5G and is sold with no daily speed cap, but the hotspot has
            an allowance set by plan length, from 2 GB on a 1–3 day plan to 30 GB on a 27–31 day plan (read
            2026-11-11). How that compares with Simbye, Airalo, eSIM Go and Holafly on price and fair-use limits is in
            our{" "}
            <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>unlimited eSIM Japan comparison</Link>.
          </p>
          <p className={styles.bodyText}>
            The thing worth knowing before you compare it to anything else: the standard eSIM and SIM plans are
            data only. Sakura Mobile marks them &ldquo;No phone number, data only&rdquo;, the same as Airalo or
            Holafly. What it has that they do not is a separate <strong>Voice+Data eSIM</strong>, which does
            come with a Japanese number — at the cost of an in-person ID check once you are in the country.
          </p>
        </section>

        {/* Unlimited vs 3 GB/day */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Plan types</span>
          <h2 className={styles.sectionTitle}>Unlimited or 3 GB/day: which Sakura Mobile plan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            These are two different products on two different carriers, not two sizes of the same thing. The
            Unlimited plan is au (KDDI) and has no daily cap on the phone itself; the 3 GB/day plan is docomo,
            throttles once you pass 3 GB in a day, and comes back to full speed the next day. Everything below
            was read from Sakura Mobile&apos;s own plan pages on {OFFICIAL_CHECKED}.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>Unlimited data</th>
                    <th>3 GB/day data</th>
                  </tr>
                </thead>
                <tbody>
                  {planDiffRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td className={styles.ftEsim}>{row.unlimited}</td>
                      <td className={styles.ftSim}>{row.cap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            In practice: take <strong>3 GB/day</strong> if you are going rural, or if 3 GB a day is plainly
            enough and you would rather have docomo. Take <strong>Unlimited</strong> if you stream, navigate
            and video-call all day, or if you want to install the eSIM at home rather than fumble with it at
            the airport — but check the hotspot allowance first if other people will be sharing the connection.
          </p>
        </section>

        {/* Pricing */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Pricing</span>
          <h2 className={styles.sectionTitle}>How much does Sakura Mobile cost?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            A week costs <strong>¥4,620</strong> on 3 GB/day or <strong>¥5,775</strong> unlimited; a month is{" "}
            <strong>¥9,900</strong> and <strong>¥14,575</strong>. The yen figures below are Sakura Mobile&apos;s
            own, from the comparison table it publishes, re-read on {YEN_PRICES_CHECKED} and matching the
            tax-included figures on its eSIM plan page for 7, 10 and 30 days; the USD column is the same
            plan in our daily tracker, last refreshed {pricesCheckedAt}. Buying two or more eSIMs or SIM cards
            in one order takes 10% off automatically.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Trip length</th>
                    <th>3 GB/day (docomo)</th>
                    <th>Unlimited (au)</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.ftFeature}>{row.days} days</td>
                      <td className={styles.tdPrice}>
                        {row.capJpy}
                        <span className={tools.tdNote}>{usdFor(row.days, false)}</span>
                      </td>
                      <td className={styles.tdPrice}>
                        {row.unlimitedJpy}
                        <span className={tools.tdNote}>{usdFor(row.days, true)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {CTR_CHECKED_ISO} (7, 10 and 30 days; also 14 days at ¥6,930 on 3 GB/day
            and ¥9,240 unlimited) —{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile travel eSIM page
            </a>
            . The 3, 5 and 15-day rows are from Sakura Mobile&apos;s comparison post, read {YEN_PRICES_CHECKED}.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            On tax:Sakura Mobile&apos;s comparison table prints one yen figure per plan with no tax label,
            while its product pages quote their headline prices both ways — the travel eSIM as
            &ldquo;from 1,250 JPY (1,375 JPY, tax incl.)&rdquo;, the travel SIM card as
            &ldquo;from 3,500 JPY (3,850 JPY, tax incl.)&rdquo;. The 7, 10 and 30-day figures match the
            eSIM plan page&apos;s tax-included prices exactly (¥4,200, ¥5,100 and ¥9,000 before tax), so read
            the table as totals and confirm yours at checkout. The 15-day 3 GB/day figure is printed as
            &ldquo;7,1650&rdquo; in the comparison post on {YEN_PRICES_CHECKED} — shown here as ¥7,165, but
            check it at checkout. Sakura Mobile also notes that payment is processed in yen only and
            prices shown in other currencies are for reference.
          </p>
          <div style={{ marginTop: "1.75rem" }}>
            <ProviderPlanTable providerId="sakura" />
          </div>
        </section>

        {/* Unlimited, really? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>The fine print</span>
          <h2 className={styles.sectionTitle}>Is Sakura Mobile unlimited really unlimited?</h2>
          <p className={styles.bodyText}>
            On the phone itself, yes. Sakura Mobile describes the Unlimited plan as &ldquo;High speed:
            unlimited&rdquo; with no fair-use throttle quoted against the data you use on the handset — which
            is unusual, because most &ldquo;unlimited&rdquo; Japan eSIMs are a daily allowance with a slow lane
            behind it.
          </p>
          <p className={styles.bodyText}>
            The limit is on the <strong>hotspot</strong>. Tethering is available on the Unlimited plan, but it
            draws on a separate allowance sized by plan length and spent across the whole trip, not reset each
            day: 2 GB on 1–3 day plans, 3 GB on 4 days, 6 GB on 7 days, 9 GB on 10 days, 15 GB on 15 days and
            30 GB on 27–31 day plans. If you are the one sharing a connection with a travelling partner or a
            laptop, that number — not the word &ldquo;unlimited&rdquo; — is the one to size your plan against.
            Read on {OFFICIAL_CHECKED}.
          </p>
          <p className={styles.bodyText}>
            The 3 GB/day plan is explicit about its own limit: past 3 GB in a day you are not disconnected, but
            the speed drops to 200 kbps on the eSIM, or 1 Mbps on the physical SIM card, until the allowance
            comes back the next day.
          </p>
        </section>

        {/* Phone number */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Calls &amp; SMS</span>
          <h2 className={styles.sectionTitle}>Does Sakura Mobile give you a Japanese phone number?</h2>
          <p className={styles.bodyText}>
            Yes, on two products: the monthly <strong>Voice+Data SIM or eSIM</strong> for residents, and the
            travel <strong>3 GB/day Voice+Data eSIM</strong> for visitors. The monthly plan gives a normal
            070, 080 or 090 number — Sakura Mobile says it can be used to open a bank account and rent an
            apartment — from ¥3,278 a month, with domestic calls at 16.5 JPY per 30 seconds and incoming calls
            free in Japan (read {PLANS_CHECKED}). How it compares with the other ways to get a number is in{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" className={tools.inlineLink}>Japan phone number for foreigners</Link>.
          </p>
          <p className={styles.bodyText}>
            On the travel side, the Unlimited and 3 GB/day data plans — eSIM and physical SIM alike — are marked
            &ldquo;No phone number, data only&rdquo;. The travel plan that does give you a number is the{" "}
            <strong>3 GB/day Voice+Data eSIM</strong>, which runs on au 5G and adds a Japanese number, SMS and
            domestic calling on top of the same 3 GB a day.
          </p>
          <p className={styles.bodyText}>
            Calling time is capped by plan length: up to <strong>120 minutes</strong> of domestic calls on
            plans of 10 days or less, <strong>240 minutes</strong> from 11 to 30 days,{" "}
            <strong>360 minutes</strong> from 31 to 60 days and <strong>480 minutes</strong> from 61 to 90 days.
          </p>
          <p className={styles.bodyText}>
            Two conditions come with it, and both are Sakura Mobile&apos;s own wording. Under Japanese law the
            Voice+Data eSIM requires <strong>in-person ID verification</strong> before the service starts, and
            the eSIM <strong>cannot be activated before you arrive in Japan</strong> — the usage period begins
            after you land and complete that check. So it is a plan you commit to in advance and switch on
            after the border, not something you can set up the night before. Read on {OFFICIAL_CHECKED}.
          </p>
        </section>

        {/* Setup */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Setup guide</span>
          <h2 className={styles.sectionTitle}>How do I set up the Sakura Mobile eSIM?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            You scan a QR code — Sakura Mobile&apos;s setup guide offers no manual SM-DP+ entry — after turning
            off your other lines and getting on stable WiFi. Android then needs the APN filling in by hand;
            iPhone does not. The whole thing is five steps, and the only one that catches people out is{" "}
            <em>when</em> to do it.
          </p>
          <div className={styles.stepsList}>
            {setupSteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Steps and APN values read from Sakura Mobile&apos;s travel eSIM setting guide on {OFFICIAL_CHECKED}.{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>
              Our general Japan eSIM setup walkthrough →
            </Link>
          </p>
        </section>

        {/* Device compatibility */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Compatibility</span>
          <h2 className={styles.sectionTitle}>Which phones work with Sakura Mobile?</h2>
          <p className={styles.bodyText}>
            Two conditions, and one exception that trips up more travellers than it should. The phone has to be{" "}
            <strong>SIM-free (unlocked)</strong> — Sakura Mobile advises checking that before you buy anything —
            and for the eSIM it also has to support eSIM at all.
          </p>
          <p className={styles.bodyText}>
            The exception is Apple hardware sold in greater China. Sakura Mobile states plainly that{" "}
            <strong>the China, Hong Kong and Macau versions of iPhones and Apple Watches are not compatible
            with eSIM</strong>. Those models were built without eSIM, so no provider can work round it. If that
            is your phone, the physical travel SIM card is the answer, or a pocket WiFi if the handset is locked
            as well. Sakura Mobile runs a device compatibility checker on its own site; use it before you pay.
            Read on {OFFICIAL_CHECKED}.
          </p>
          <p className={styles.bodyText}>
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>
              Which iPhones can run a Japan eSIM →
            </Link>
          </p>
        </section>

        {/* SIM card or eSIM */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>SIM vs eSIM</span>
          <h2 className={styles.sectionTitle}>Is the Sakura Mobile SIM card or eSIM better?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            The eSIM for almost everyone: nothing ships, there is no lead time, and you can have it on the phone
            before you leave home. The <strong>Sakura Mobile SIM card</strong> wins in three cases — your phone
            cannot take an eSIM, your phone is a China, Hong Kong or Macau iPhone, or you want the gentler
            throttle, because the physical SIM drops to 1 Mbps after 3 GB in a day where the eSIM drops to
            200 kbps.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>Travel eSIM</th>
                    <th>Travel SIM card</th>
                  </tr>
                </thead>
                <tbody>
                  {simVsEsimRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td className={styles.ftEsim}>{row.esim}</td>
                      <td className={styles.ftSim}>{row.sim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Read from Sakura Mobile&apos;s eSIM and SIM card pages on {OFFICIAL_CHECKED}.{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" className={tools.inlineLink}>
              SIM card vs eSIM for Japan, across all providers →
            </Link>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.6rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            The Voice + Data product is the reason Sakura Mobile appears on the three pages where a
            Japanese number is the deciding factor:{" "}
            <Link href="/guides/esim/japan-esim-students" className={tools.inlineLink}>students and long study stays</Link>,{" "}
            <Link href="/guides/esim/japan-esim-business" className={tools.inlineLink}>business travel</Link>{" "}
            and{" "}
            <Link href="/guides/esim/japan-esim-android" className={tools.inlineLink}>Android handsets</Link>, where
            its plan is also the one that needs an APN entered by hand.
          </p>
        </section>

        {/* Order to connection */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>How to order</span>
          <h2 className={styles.sectionTitle}>How do you sign up for Sakura Mobile, and how does it reach you?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Online, in English, for every product. The data eSIM arrives by email with nothing to collect; the
            physical SIM card needs ordering at least 3 days before pickup; anything with a Japanese number needs
            an ID check — online if you already have a residence card with a registered address, in person at a
            counter if you only have a passport.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Ordering</th>
                    <th>How you receive it</th>
                    <th>When it starts / returning it</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>Fastest route</td>
                    <td className={styles.ftEsim} colSpan={3}>
                      <strong>Data-only travel eSIM: order, open the email, issue the QR code — no pickup and no ID check.</strong>
                    </td>
                  </tr>
                  {orderRows.map((row) => (
                    <tr key={row.product}>
                      <td className={styles.ftFeature}>{row.product}</td>
                      <td className={styles.ftSim}>{row.order}</td>
                      <td className={styles.ftSim}>{row.receive}</td>
                      <td className={styles.ftSim}>{row.starts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {PLANS_CHECKED_ISO} —{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>travel eSIM</a>,{" "}
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>travel SIM card</a>,{" "}
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>pocket WiFi rental</a>{" "}
            and{" "}
            <a href={SAKURA_VOICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>monthly Voice+Data</a>{" "}
            pages. Students arriving on a study visa: the{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" className={tools.inlineLink}>Japan SIM card for students</Link>{" "}
            guide sets the residence-card timing against term dates.
          </p>
        </section>

        {/* Pickup */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Collection</span>
          <h2 className={styles.sectionTitle}>Where do I pick up a Sakura Mobile SIM card?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            At an airport counter at <strong>Narita, Haneda, Kansai or Fukuoka</strong>, at your hotel, at a
            local post office, or at a residential address — Sakura Mobile delivers across Japan. Order at
            least <strong>3 days before your pickup date</strong>, and nothing needs posting back at the end.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Where</th>
                    <th>What Sakura Mobile offers</th>
                    <th>When it suits</th>
                  </tr>
                </thead>
                <tbody>
                  {pickupRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.ftFeature}>{row.where}</td>
                      <td className={styles.ftEsim}>{row.detail}</td>
                      <td className={styles.ftSim}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Pickup options read from Sakura Mobile&apos;s SIM card page on {OFFICIAL_CHECKED}. Pocket WiFi is
            collected and returned the same ways.
          </p>
        </section>

        {/* Pros & Cons */}
        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>Assessment</span>
          <h2 className={styles.sectionTitle}>Pros &amp; Cons</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>Pros</p>
              <ul className={styles.pickList}>
                {pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>Cons</p>
              <ul className={styles.pickList}>
                {cons.map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Third-party reputation, from the review site itself. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Reputation</span>
          <h2 className={styles.sectionTitle}>What do Sakura Mobile reviews say?</h2>
          <p className={styles.bodyText}>
            Sakura Mobile has a TrustScore of 4.8 out of 5 from 1,586 reviews on Trustpilot, read on{" "}
            {TRUSTPILOT_CHECKED}. The score rates the service; it does not change the price gap against
            data-only eSIMs shown in the comparison below, which is the main reason to look elsewhere.{" "}
            <a href={TRUSTPILOT_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Read the Trustpilot reviews →
            </a>
          </p>
        </section>

        {/* Who is it for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>Fit</span>
          <h2 className={styles.sectionTitle}>Is Sakura Mobile worth it, and who should skip it?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Sakura Mobile is worth it for the four travellers below, because each needs something a data-only
            eSIM marketplace does not sell. Skip it if your trip is a week or two in the big cities, your
            phone takes an eSIM and you only need data: the{" "}
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best Japan eSIM comparison</Link>{" "}
            and the{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>Reddit eSIM advice check</Link>{" "}
            both list cheaper options for that trip, and the{" "}
            <Link href="/guides/esim" className={tools.inlineLink}>Japan eSIM guide</Link> shows how to get an eSIM in
            Japan before you fly.
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sakura Mobile vs Airalo vs Klook eSIM — the "which do I buy" table, with both
            checkouts directly underneath it, because this is where the decision gets made. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Comparison</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile vs Klook eSIM, Simbye and Airalo: which should you buy?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            For a short, data-only trip, one of the three eSIMs: Simbye starts at {SIMBYE_FROM} and Airalo at{" "}
            {AIRALO_FROM}, against Sakura Mobile&apos;s {FROM}. Sakura Mobile is the one of the four with a physical SIM card, airport counters, English
            in-person help in Japan and a Japanese phone number — which is what the price buys. A month of
            Airalo data starts at {priceAtLeastLabel("airalo", 5)} against Sakura Mobile&apos;s {THIRTY_DAY}.
            Klook prices change by date, so none is quoted here.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>Sakura Mobile</th>
                    <th>{klookEsim.name}</th>
                    <th>Simbye</th>
                    <th>Airalo</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>Pick it if</td>
                    <td className={styles.ftEsim}>A month or more, a Japanese number, or a phone that needs a SIM card</td>
                    <td className={styles.ftSim}>You are already booking Japan tickets on Klook</td>
                    <td className={styles.ftSim}>A short data-only trip, with a {SIMBYE_DISCOUNT_PERCENT}% code</td>
                    <td className={styles.ftSim}>A short trip and you already use the Airalo app</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Cheapest plan</td>
                    <td className={styles.ftEsim}>{FROM}</td>
                    <td className={tools.tdMuted}>{klookEsim.priceUnknownLabel}</td>
                    <td className={styles.ftSim}>{SIMBYE_FROM}</td>
                    <td className={styles.ftSim}>{AIRALO_FROM}</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Unlimited, 7 days</td>
                    <td className={styles.ftEsim}>¥5,775 ({usdFor(7, true)})</td>
                    <td className={tools.tdMuted}>{klookEsim.priceUnknownLabel}</td>
                    <td className={styles.ftSim}>{SIMBYE_UNLIMITED_7}</td>
                    <td className={styles.ftSim}>{AIRALO_UNLIMITED_7}</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Japanese phone number</td>
                    <td className={styles.ftEsim}>Yes on Voice+Data (travel or monthly); data plans have none</td>
                    <td className={styles.ftSim}>{klookEsim.specPhoneNumber}</td>
                    <td className={styles.ftSim}>No — data only</td>
                    <td className={styles.ftSim}>No — data only</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>How you get it</td>
                    <td className={styles.ftEsim}>eSIM by email link, or SIM card at an airport, hotel or post office</td>
                    <td className={styles.ftSim}>eSIM by QR code voucher</td>
                    <td className={styles.ftSim}>eSIM only</td>
                    <td className={styles.ftSim}>eSIM only</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Network</td>
                    <td className={styles.ftEsim}>docomo (3 GB/day, monthly) or au (Unlimited)</td>
                    <td className={styles.ftSim}>{klookEsim.specNetwork}</td>
                    <td className={styles.ftSim}>{getProvider("simbye").network}</td>
                    <td className={styles.ftSim}>{getProvider("airalo").network}</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Support</td>
                    <td className={styles.ftEsim}>English team in Japan, plus in-person help at airport counters and the Shinjuku office</td>
                    <td className={styles.ftSim}>Online, through Klook</td>
                    <td className={styles.ftSim}>Online</td>
                    <td className={styles.ftSim}>Online, in the app</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {PLANS_CHECKED_ISO} for the Sakura Mobile column (
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>sakuramobile.jp/travel/esim/</a>
            ). USD prices from the daily tracker, checked {pricesCheckedAt}; Klook listing specs read{" "}
            {klookEsim.specsCheckedAt}. The general ranking of every Japan eSIM is in{" "}
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>the best eSIM for Japan comparison</Link>.
          </p>

          {/* Checkouts, highest commission first for the short-trip reader. */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <a href={esimLink("simbye")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              Check Simbye eSIM →
            </a>
            <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              {klookEsim.ctaLabel}
            </KlookLink>
            <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
              Get Sakura Mobile →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>Short trip, data only?</strong> Open the Klook eSIM — one checkout alongside whatever
            tickets and transport you are already booking there, and nothing to collect on arrival.{" "}
            <strong>Need a Japanese phone number, a physical SIM, or a month or more in Japan?</strong> That is
            Sakura Mobile, and the premium buys something Klook and Airalo do not sell. No Klook price appears
            here: Klook prices change by date (listing checked {klookEsim.checkedAt}), so compare it against
            the figures above on the listing itself.
          </p>
        </section>

        {/* Verdict */}
        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>Bottom line</span>
          <h2 className={styles.sectionTitle}>Verdict</h2>
          <p className={styles.verdictText}>
            Sakura Mobile sells something the eSIM marketplaces do not: a Japanese carrier reseller with an
            English front door, three ways to get connected, and the only realistic route to a Japanese phone
            number as a short-term visitor. If you are staying a month or longer, heading well beyond the big
            cities, or carrying a phone that cannot take an eSIM, it is the one to open.
          </p>
          <p className={styles.verdictText}>
            The premium is real — from {FROM} (checked {pricesCheckedAt}), several times Airalo&apos;s
            entry-level plan ({AIRALO_FROM}). What it buys is docomo or au 5G, an airport counter, a help
            centre that answers in English, and the option of a number. For the right traveller that is worth
            paying for; for a week of data in Tokyo it plainly is not.
          </p>
          <p className={styles.verdictText}>
            Two things to get right before you buy. Pick the <strong>plan</strong> as carefully as the
            provider: Unlimited is au and installs before you fly, 3 GB/day is docomo and starts the moment you
            install it. And if anyone will be tethering off your phone, size the trip against the hotspot
            allowance, not the word unlimited.
          </p>
          <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            Get Sakura Mobile →
          </a>
        </section>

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
            <Link href="/guides/esim/japan-phone-number-for-foreigners" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan Phone Number for Foreigners: 070/080/090 Plans</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-sim-card-for-students" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-5 9 5-9 5-9-5z" />
                  <path d="M7 11v5c0 1 2 2 5 2s5-1 5-2v-5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan SIM Card for Students: Plans &amp; Residence Card</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-sim-card-working-holiday" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan SIM Card for Working Holiday: Plans &amp; Rules</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-home-internet-for-foreigners" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 10l9-7 9 7" />
                  <path d="M5 9v11h14V9" />
                  <path d="M10 20v-5h4v5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan Home Internet for Foreigners: Prices &amp; Setup</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <path d="M11 18h2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan SIM Card for Long Term Stay: 90+ Day Plans</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/best-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                  <line x1="9" y1="16" x2="13" y2="16" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan 2026: Top 4 Picks Compared</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/airalo-japan-review" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Airalo Japan Review 2026: Is It Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="6" width="20" height="12" rx="2" />
                  <line x1="12" y1="6" x2="12" y2="18" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan SIM Card vs eSIM 2026: Which Should You Buy?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="9" height="14" rx="1" />
                  <rect x="13" y="5" width="9" height="14" rx="1" />
                  <line x1="11" y1="12" x2="13" y2="12" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Pocket WiFi vs eSIM for Japan (2026): Which Is Better?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/esim-go-japan-review" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <path d="M15 2v4a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>eSIM Go Japan Review 2026: Best Budget eSIM?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Compare all Japan eSIM options</h2>
            <p className={styles.ctaBannerDesc}>
              See how Sakura Mobile stacks up against Airalo, Holafly, and eSIM Go on price,
              coverage, and features.
            </p>
            <Link href="/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              View Full eSIM Comparison →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
