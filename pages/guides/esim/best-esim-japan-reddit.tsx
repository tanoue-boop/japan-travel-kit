import Head from "next/head";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import KlookLink from "../../../components/KlookLink";
import EsimPriceCtas from "../../../components/EsimPriceCtas";
import { klookEsim } from "../../../lib/klook-links";
import { esimSpec } from "../../../lib/esim-specs";
import {
  cheapestUnlimited,
  cheapestWithGb,
  findPlansForTrip,
  formatUsd,
  getProvider,
  latestCheckedAt,
  pricesCheckedLabel,
  type EsimPlan,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd, itemListJsonLd } from "../../../lib/structured-data";
import EsimVerdictBox from "../../../components/EsimVerdictBox";
import {
  JW_ESIM_4G_FIXED,
  JW_ESIM_PLANS_URL,
  JW_ESIM_SRC,
  JW_MAX_DEVICES,
  JW_REL,
  jwEsim5g,
  jwOrderUrl,
  jwPocketWifiUrl,
  jwPrice,
} from "../../../lib/japan-wireless";
import { AIRALO_UNLIMITED_RULE, SIMBYE_UNLIMITED_RULE } from "../../../lib/a40-esim-snapshot";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../lib/simbye";
import { hreflangLinks } from "../../../components/Hreflang";

const ROUTE = "/guides/esim/best-esim-japan-reddit";

// Simbye, Airalo, Holafly, eSIM Go and Sakura Mobile prices are read from data/esim-prices.json
// (each provider's own Japan page, refreshed daily).
const link = (id: EsimProviderId) => getProvider(id).affiliateUrl;
const pricesCheckedAt = pricesCheckedLabel();
/** "2026-12-19" — the day the daily price feed was last read. */
const pricesCheckedIso = (latestCheckedAt() ?? "").slice(0, 10);

/**
 * R03 (20 Dec 2026). Every provider outside the daily feed was read on its own Japan page that
 * day (scripts in .r1220-03tmp/):
 * - Saily, saily.com/esim-japan/?currency=USD rendered in a browser: 1 GB / 7 days US$3.99,
 *   Unlimited 7 days US$26.99 (15 days US$48.99) — both unchanged from 12 Dec; "5GB/Day without a speed
 *   limit", then "Unlimited data at up to 1 Mbps"; operators "including KDDI and SoftBank", and the
 *   network list au 5G, Rakuten Mobile 5G, SoftBank 5G; plans "shareable"; the phone number it sells
 *   is a US number.
 * - Ubigi, cellulardata.ubigi.com plan pages (US$): 10 GB / 7 days US$14; Unlimited 8 days US$25
 *   (no 7-day unlimited), 5 GB a day at full speed then 2 Mbps; networks KDDI, NTT Docomo, Softbank;
 *   "Data sharing allowed".
 * - Jetpac, jetpacglobal.com/product-details/japan-esim rendered: 7-day packs from 3 GB US$7;
 *   Unlimited sold as 30 days only, US$65.99; "First 5 GB every 24 hours at standard network
 *   speeds. After 5 GB … up to 1 Mbps"; "unlimited tethering with no data cap"; no network named.
 * - Nomad, nomadesim.com/japan-esim (served in yen): 1 GB / 7 days ¥647, Unlimited 7 days ¥2,911;
 *   "Network for Japan: KDDI au / SoftBank"; tethering / hotspot supported; no daily cap stated.
 * - Japan Wireless eSIM, choosePlan?via=masaru: 5G Unlimited 7 days US$28.28, 4G LTE 1 GB / 7 days
 *   US$5.89, 4G LTE 30 GB / 7 days US$20.03 — unchanged from lib/japan-wireless.ts.
 * - Japan Wireless pocket WiFi, /api/booking-info: 7 days ¥9,960 with airport pickup and the ¥500
 *   delivery fee (unchanged). AnyFone JAPAN physical SIM, anyfone.jp/en/pages/japan-physical-sim:
 *   unlimited 7 days ¥7,150, slows after 50 GB (unchanged).
 * US$ equivalents of yen prices use Wise's mid-market rate that day, US$1 = ¥161.79.
 * Reddit refuses automated reads, so no post is quoted and no mention is counted.
 */
const CHECKED_ISO = "2026-12-20";
const JPY_PER_USD = 161.79;
const approxUsd = (yen: number) => `≈US$${(yen / JPY_PER_USD).toFixed(2)}`;
const usd2 = (n: number) => `$${n.toFixed(2)}`;
const yenText = (n: number) => `¥${n.toLocaleString("en-US")}`;

const SAILY = { url: "https://saily.com/esim-japan/", gb1d7: 3.99, unl7: 26.99 };
const UBIGI = {
  url: "https://cellulardata.ubigi.com/esim-japan/",
  unlUrl: "https://cellulardata.ubigi.com/rates-and-coverage/japan-data-plans/japan-unlimited-8-days/",
  gb10d7: 14,
  unl8: 25,
};
const JETPAC = { url: "https://www.jetpacglobal.com/product-details/japan-esim", gb3d7: 7, unl30: 65.99 };
const NOMAD = { url: "https://www.nomadesim.com/japan-esim", gb1d7Yen: 647, unl7Yen: 2911 };
const ANYFONE = { url: "https://anyfone.jp/en/pages/japan-physical-sim", unl7Yen: 7150 };

/** The cheapest plan of exactly `days` validity, allowance or unlimited. */
function planAt(id: EsimProviderId, days: number, unlimited: boolean): EsimPlan | null {
  const plans = getProvider(id).plans.filter((p) => p.days === days && p.unlimited === unlimited);
  return plans.length ? plans.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null;
}
const sizeOf = (p: EsimPlan) => p.name.replace(/ \/ \d+ days?$/, "");

/** "$1.99 (1 GB) · unlimited $19.99" for one provider over 7 days. */
function priceCell(id: EsimProviderId, days = 7): string {
  const small = planAt(id, days, false);
  const unl = planAt(id, days, true);
  const parts: string[] = [];
  if (small) parts.push(`${formatUsd(small.priceUsd)} (${sizeOf(small)})`);
  if (unl) parts.push(`unlimited ${formatUsd(unl.priceUsd)}`);
  return parts.length ? parts.join(" · ") : "—";
}

const PROVIDERS: EsimProviderId[] = ["simbye", "airalo", "holafly", "esimgo", "sakura"];
function cheapestUnlimitedAcross(days: number): { provider: string; plan: EsimPlan } | null {
  let best: { provider: string; plan: EsimPlan } | null = null;
  for (const id of PROVIDERS) {
    const plan = cheapestUnlimited(id, days);
    if (plan && (!best || plan.priceUsd < best.plan.priceUsd)) best = { provider: getProvider(id).name, plan };
  }
  return best;
}

const simbye7 = planAt("simbye", 7, false);
const simbye7Unl = planAt("simbye", 7, true);
const airalo7 = planAt("airalo", 7, false);
const airalo7Unl = planAt("airalo", 7, true);
const sakura30Unl = planAt("sakura", 30, true);
const withCode = (n: number) => usd2(Math.round(n * (100 - SIMBYE_DISCOUNT_PERCENT)) / 100);
const jw7 = jwEsim5g(7);
const jw4g1 = JW_ESIM_4G_FIXED.find((p) => p.days === 7 && p.gb === 1) ?? { gb: 1, days: 7, usd: 5.89, yen: 1019 };
const jw4g30 = JW_ESIM_4G_FIXED.find((p) => p.days === 7 && p.gb === 30);
const jwWifi7 = jwPrice(7);

type CompareRow = { name: string; network: string; price7: string; noPrice?: boolean; unlimited: string; tethering: string; phone: string };

/** Table 1: every Japan eSIM Reddit threads name, one row each. Row 0 is the conclusion row. */
const compareRows: CompareRow[] = [
  {
    name: "Simbye",
    network: getProvider("simbye").network,
    price7: `${priceCell("simbye")}${simbye7 ? ` — ${withCode(simbye7.priceUsd)} / ${simbye7Unl ? withCode(simbye7Unl.priceUsd) : ""} with code ${SIMBYE_DISCOUNT_CODE}` : ""}`,
    unlimited: `Yes: ${SIMBYE_UNLIMITED_RULE}`,
    tethering: esimSpec("simbye").tetheringShort,
    phone: esimSpec("simbye").phoneNumberShort,
  },
  {
    name: "Airalo",
    network: getProvider("airalo").network,
    price7: priceCell("airalo"),
    unlimited: `Yes: ${AIRALO_UNLIMITED_RULE}`,
    tethering: "Yes, where the device allows",
    phone: "No — data only",
  },
  {
    name: "Holafly",
    network: getProvider("holafly").network,
    price7: priceCell("holafly"),
    unlimited: "Unlimited only; no daily cap stated on the phone",
    tethering: "Capped at 1 GB a day",
    phone: "No — data only",
  },
  {
    name: "eSIM Go (Breeze)",
    network: getProvider("esimgo").network,
    price7: priceCell("esimgo"),
    unlimited: "Yes: Unlimited Essential slows after a daily high-speed allowance",
    tethering: "Yes, at no extra cost",
    phone: "No — data only",
  },
  {
    name: "Ubigi",
    network: "KDDI, NTT Docomo, SoftBank",
    price7: `${usd2(UBIGI.gb10d7)} (10 GB) · unlimited ${usd2(UBIGI.unl8)} for 8 days`,
    unlimited: "Yes (8 days and longer): 5 GB a day at full speed, then 2 Mbps",
    tethering: "Yes (“data sharing allowed”)",
    phone: "No — data only",
  },
  {
    name: "Saily",
    network: "au (KDDI), SoftBank, Rakuten Mobile",
    price7: `${usd2(SAILY.gb1d7)} (1 GB) · unlimited ${usd2(SAILY.unl7)}`,
    unlimited: "Yes: 5 GB a day at full speed, then up to 1 Mbps",
    tethering: "Yes (plans are “shareable”)",
    phone: "No Japanese number; its number add-on is a US number",
  },
  {
    name: "Jetpac",
    network: "Not named on its Japan page",
    price7: `${usd2(JETPAC.gb3d7)} (3 GB) · unlimited sold as 30 days only, ${usd2(JETPAC.unl30)}`,
    unlimited: "30 days only: 5 GB every 24 hours, then up to 1 Mbps",
    tethering: "Yes, no cap on tethering",
    phone: "No Japanese number; voice packs sold separately",
  },
  {
    name: "Nomad",
    network: "KDDI au, SoftBank",
    price7: `${yenText(NOMAD.gb1d7Yen)} (1 GB, ${approxUsd(NOMAD.gb1d7Yen)}) · unlimited ${yenText(NOMAD.unl7Yen)} (${approxUsd(NOMAD.unl7Yen)})`,
    unlimited: "Yes; no daily cap or slowdown speed stated on its Japan page",
    tethering: "Yes",
    phone: "Not stated for the Japan plans",
  },
  {
    name: "Japan Wireless eSIM",
    network: "KDDI (5G); NTT Docomo via IIJmio (4G)",
    price7: `${usd2(jw4g1.usd)} (4G 1 GB)${jw7 ? ` · 5G unlimited ${usd2(jw7.usd)}` : ""}`,
    unlimited: "5G Unlimited: no daily cap (fair-use management for extreme use); 4G: 3 GB a day, then 256 kbps",
    tethering: "5G Unlimited: 1 GB a day at high speed",
    phone: "No — calls through apps only, no SMS",
  },
  {
    name: "Sakura Mobile",
    network: getProvider("sakura").network,
    price7: priceCell("sakura"),
    unlimited: "Yes, on au; no daily cap stated",
    tethering: "6 GB for a 7-day unlimited plan",
    phone: "Yes — on its separate Voice + Data eSIM",
  },
  {
    name: "Klook eSIM",
    network: klookEsim.specNetwork,
    price7: "Changes by date — check on Klook",
    noPrice: true,
    unlimited: "Yes: 10 GB a day, then 128 kbps",
    tethering: klookEsim.specTethering,
    phone: klookEsim.specPhoneNumber,
  },
];

/** Table 2: one answer per kind of trip. */
const cheapest30Unl = cheapestUnlimitedAcross(30);
const useCaseRows = [
  {
    need: "Best overall",
    pick: "Simbye",
    why: `${simbye7 ? `${formatUsd(simbye7.priceUsd)} for ${simbye7.name}` : "Lowest entry price"}${simbye7Unl ? `, unlimited week ${formatUsd(simbye7Unl.priceUsd)}` : ""}; all four networks, tethering on every plan; ${SIMBYE_DISCOUNT_PERCENT}% off with code ${SIMBYE_DISCOUNT_CODE}.`,
    href: link("simbye"),
    cta: "Get Simbye →",
  },
  {
    need: "Cheapest per GB",
    pick: "Japan Wireless eSIM (4G LTE)",
    why: jw4g30
      ? `30 GB for 7 days at ${usd2(jw4g30.usd)} — about ${usd2(jw4g30.usd / jw4g30.gb)} a GB, on NTT Docomo. Ubigi's 10 GB / 7 days is ${usd2(UBIGI.gb10d7)} (${usd2(UBIGI.gb10d7 / 10)} a GB).`
      : "The lowest price per GB on a 7-day plan here, on NTT Docomo.",
    href: JW_ESIM_PLANS_URL,
    cta: "See Japan Wireless eSIM →",
    jw: true,
  },
  {
    need: "Unlimited with no daily cap",
    pick: "Japan Wireless eSIM (5G Unlimited)",
    why: `${jw7 ? `${usd2(jw7.usd)} for 7 days on KDDI` : "KDDI 5G"}; no daily full-speed cap (hotspot 1 GB a day). Every other unlimited plan here slows after 2–10 GB a day.`,
    href: JW_ESIM_PLANS_URL,
    cta: "See Japan Wireless eSIM →",
    jw: true,
  },
  {
    need: "Long stay or a Japanese number",
    pick: "Sakura Mobile",
    why: `The one here that sells a Japanese number (Voice + Data eSIM)${sakura30Unl ? `; data-only unlimited 30 days ${formatUsd(sakura30Unl.priceUsd)}` : ""}${cheapest30Unl ? ` (cheapest 30-day unlimited in the daily feed: ${cheapest30Unl.provider} ${formatUsd(cheapest30Unl.plan.priceUsd)})` : ""}.`,
    href: link("sakura"),
    cta: "Get Sakura Mobile →",
  },
  {
    need: "Family or group hotspot",
    pick: "Japan Wireless pocket WiFi",
    why: `One router for up to ${JW_MAX_DEVICES} devices, 7 days ${yenText(jwWifi7)} with airport pickup and delivery fee; no eSIM-compatible phone needed.`,
    href: jwPocketWifiUrl("en"),
    cta: "Rent Japan Wireless pocket WiFi →",
    jw: true,
  },
];

/** Table 3: the three ways to get online. */
const formatRows = [
  {
    format: "eSIM (data only)",
    price: `${simbye7 ? `From ${formatUsd(simbye7.priceUsd)} (Simbye ${simbye7.name})` : "From a few dollars"}; unlimited week from ${simbye7Unl ? formatUsd(simbye7Unl.priceUsd) : "—"}`,
    get: "Install before you fly; nothing to collect or return",
    devices: "One phone (plus tethering where allowed)",
    best: "Most solo travellers and couples with eSIM-capable, unlocked phones",
  },
  {
    format: "Physical SIM",
    price: `${yenText(ANYFONE.unl7Yen)} for unlimited 7 days (AnyFone JAPAN, slows after 50 GB)`,
    get: "Collect at an airport counter or vending machine; swap the SIM card",
    devices: "One phone with a SIM slot",
    best: "Phones without eSIM, or older handsets",
  },
  {
    format: "Pocket WiFi",
    price: `${yenText(jwWifi7)} for 7 days (Japan Wireless, airport pickup and delivery fee included)`,
    get: "Collect at the airport or hotel; post it back at the end",
    devices: `Up to ${JW_MAX_DEVICES} devices on one router`,
    best: "Families and groups, laptops, phones that take neither",
  },
];

/** Table 4: the daily full-speed figure on each unlimited plan. */
const unlimitedRows = [
  { name: "Japan Wireless eSIM (5G Unlimited)", daily: "No daily cutoff; fair-use management only for extremely heavy use", after: "—", hotspot: "1 GB/day at high speed", week: jw7 ? usd2(jw7.usd) : "—" },
  { name: "Holafly", daily: "No daily cap stated", after: "—", hotspot: "1 GB/day", week: planAt("holafly", 7, true) ? formatUsd(planAt("holafly", 7, true)!.priceUsd) : "—" },
  { name: "Sakura Mobile (unlimited, au)", daily: "No daily cap stated", after: "—", hotspot: "6 GB for the whole 7-day plan", week: planAt("sakura", 7, true) ? formatUsd(planAt("sakura", 7, true)!.priceUsd) : "—" },
  { name: "Nomad", daily: "Not stated on its Japan page", after: "Not stated", hotspot: "Yes", week: `${yenText(NOMAD.unl7Yen)} (${approxUsd(NOMAD.unl7Yen)})` },
  { name: "Klook eSIM", daily: "10 GB/day", after: "128 kbps", hotspot: "Allowed", week: klookEsim.priceUnknownLabel },
  { name: "Saily", daily: "5 GB/day", after: "Up to 1 Mbps", hotspot: "Shareable", week: usd2(SAILY.unl7) },
  { name: "Jetpac", daily: "5 GB every 24 hours", after: "Up to 1 Mbps", hotspot: "No tethering cap", week: `30 days only: ${usd2(JETPAC.unl30)}` },
  { name: "Ubigi", daily: "5 GB/day", after: "2 Mbps", hotspot: "Data sharing allowed", week: `${usd2(UBIGI.unl8)} (8 days)` },
  { name: "Airalo", daily: "3 GB/day", after: "1 Mbps", hotspot: "Where device and network allow", week: airalo7Unl ? formatUsd(airalo7Unl.priceUsd) : "—" },
  { name: "Simbye", daily: "2 GB/day", after: "1 Mbps", hotspot: "Yes", week: simbye7Unl ? formatUsd(simbye7Unl.priceUsd) : "—" },
];

/** Table 5: trip length. "Data to budget" is a rule of thumb (about 1 GB a day); prices are live. */
const TRIP_LENGTHS = [
  { days: 7, gb: 7, label: "7 days", use: "One week, one or two cities: maps, trains, messaging, some photos." },
  { days: 14, gb: 14, label: "14 days", use: "Two weeks, several cities: the length most itineraries land on." },
  { days: 30, gb: 30, label: "30 days", use: "A month, or a long stay: buy on per-GB price, or look at unlimited." },
];
const tripRows = TRIP_LENGTHS.map((t) => ({
  ...t,
  allowance: findPlansForTrip(t.days, t.gb).find((p) => !p.unlimited) ?? null,
  unlimited: cheapestUnlimitedAcross(t.days),
}));

/** Table 6: what goes wrong, and the fix. Each cause is a plan term the provider states. */
const problemRows = [
  {
    problem: "The data runs out mid-trip",
    cause: `The smallest plans are small: ${simbye7 ? `Simbye's 7-day entry plan is ${sizeOf(simbye7)}` : "entry plans start at 1 GB"}, Nomad's and Saily's 1 GB.`,
    fix: "Budget about 1 GB a day for maps, trains and messaging; buy the next size up, or unlimited if you tether or stream.",
  },
  {
    problem: "“Unlimited” slows down",
    cause: "Most unlimited plans carry a daily full-speed allowance: Klook 10 GB, Saily, Ubigi and Jetpac 5 GB, Airalo 3 GB, Simbye 2 GB.",
    fix: "Read the daily full-speed figure on the plan page, not the word unlimited (table above).",
  },
  {
    problem: "The hotspot stops sharing",
    cause: "Holafly and Japan Wireless 5G Unlimited allow 1 GB of hotspot a day; Sakura Mobile's 7-day unlimited carries 6 GB of hotspot for the whole plan.",
    fix: "If a laptop or a companion will share it, pick a plan that states tethering on every plan (Simbye, eSIM Go, Jetpac), or rent a pocket WiFi.",
  },
  {
    problem: "Weak signal outside the cities",
    cause: "Each eSIM resells docomo, au (KDDI), SoftBank or Rakuten; Airalo and Holafly lean on SoftBank, which is strongest in the cities.",
    fix: "For a rural route, pick a plan that names docomo: Simbye, Ubigi, eSIM Go, Japan Wireless 4G or Sakura Mobile's 3 GB/day plans.",
  },
  {
    problem: "It will not install, or the phone refuses it",
    cause: "Installing needs internet; a phone still locked to its home carrier, or one without eSIM hardware (no EID under Settings → General → About on iPhone), cannot take the profile.",
    fix: "Check the EID and the carrier lock at home, install on Wi-Fi before you fly, and switch the line on when you land.",
  },
];

/** Reddit searches a reader can open; Reddit refuses automated reads, so nothing is quoted. */
const redditSearches = [
  { label: "r/JapanTravelTips: top eSIM threads", href: "https://www.reddit.com/r/JapanTravelTips/search/?q=esim&restrict_sr=1&sort=top" },
  { label: "r/JapanTravel: top eSIM threads", href: "https://www.reddit.com/r/JapanTravel/search/?q=esim&restrict_sr=1&sort=top" },
  { label: "r/JapanTravel: pocket WiFi or eSIM", href: "https://www.reddit.com/r/JapanTravel/search/?q=pocket%20wifi%20esim&restrict_sr=1&sort=top" },
  { label: "r/eSIM: Japan threads", href: "https://www.reddit.com/r/eSIM/search/?q=japan&restrict_sr=1&sort=top" },
];

const faqItems = [
  {
    q: "What eSIM does Reddit recommend for Japan?",
    a: `Reddit has no official ranking. Japan eSIM threads often mention Airalo as the easy default, Holafly for unlimited, Ubigi for its NTT Docomo network and a pocket WiFi for groups. On each provider's own 7-day price (checked ${CHECKED_ISO}), Simbye is the cheapest small plan: ${simbye7 ? `${formatUsd(simbye7.priceUsd)} for ${simbye7.name}` : "from $1.99"}, ${simbye7 ? withCode(simbye7.priceUsd) : ""} with code ${SIMBYE_DISCOUNT_CODE}. Airalo costs${airalo7 ? ` ${formatUsd(airalo7.priceUsd)} for ${airalo7.name}` : ""}, and Japan Wireless eSIM${jw7 ? ` ${usd2(jw7.usd)} for 5G Unlimited 7 days with no daily cap` : ""}.`,
  },
  {
    q: "Klook eSIM or Airalo for Japan?",
    a: `Klook eSIM if the rest of your trip is already in a Klook basket; Airalo if you want a standalone app. Klook runs per-day plans on SoftBank 5G and total-data plans on IIJ (docomo), with unlimited at 10 GB a day before 128 kbps (listing checked ${klookEsim.specsCheckedAt}); its price changes by date. Airalo sells${airalo7 ? ` ${airalo7.name} for ${formatUsd(airalo7.priceUsd)}` : ""} on SoftBank, with unlimited slowing to 1 Mbps after 3 GB a day. Both are data only.`,
  },
  {
    q: "Which Japan eSIM is truly unlimited?",
    a: `Japan Wireless eSIM's 5G Unlimited${jw7 ? ` (${usd2(jw7.usd)} for 7 days)` : ""}, Holafly and Sakura Mobile state no daily cap on the phone, though each limits the hotspot. The others slow down after a daily full-speed allowance: Klook after 10 GB, Saily, Ubigi and Jetpac after 5 GB, Airalo after 3 GB and Simbye after 2 GB (each provider's own terms, checked ${CHECKED_ISO}). About 1 GB a day covers maps, trains and messaging, so most trips do not need unlimited.`,
  },
  {
    q: "Is an eSIM, a physical SIM or a pocket WiFi better for Japan?",
    a: `An eSIM for one phone: it installs before you fly and costs least (Simbye${simbye7 ? ` ${formatUsd(simbye7.priceUsd)} for ${simbye7.name}` : ""}). A physical SIM suits a phone without eSIM (AnyFone JAPAN unlimited 7 days ${yenText(ANYFONE.unl7Yen)}). A pocket WiFi suits a family or group: Japan Wireless rents one router for up to ${JW_MAX_DEVICES} devices, 7 days ${yenText(jwWifi7)} with airport pickup (checked ${CHECKED_ISO}).`,
  },
  {
    q: "Which network is best for an eSIM in Japan?",
    a: "docomo, if your route leaves the cities: it has the widest reach in rural areas. SoftBank and au (KDDI) are strong in the cities and along the main tourist corridors. Simbye, Ubigi, eSIM Go, Japan Wireless 4G, Sakura Mobile's 3 GB/day plans and Klook's total-data plans name docomo; Airalo names SoftBank as its primary network, Holafly KDDI / SoftBank and Nomad KDDI au / SoftBank.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

// Title and description are unchanged in R03 (20 Dec 2026): the title has been changed more than
// twice (A31, C01, P01), and the eSIM title work stopped on 14 Dec. R03 rebuilt the body instead.
const TITLE = "Best eSIM for Japan Reddit 2026: Airalo, Holafly or eSIM Go?";
const H1 = "Best eSIM for Japan Reddit 2026: What Travelers Pick";
// The meta description's 1 GB figures: each provider's cheapest 1 GB plan from the daily feed.
const ONE_GB = (["simbye", "esimgo", "airalo"] as EsimProviderId[])
  .map((id) => ({ name: getProvider(id).name, plan: cheapestWithGb(id, 1) }))
  .filter((x): x is { name: string; plan: EsimPlan } => x.plan !== null)
  .sort((a, b) => a.plan.priceUsd - b.plan.priceUsd);
const oneGbSentence = ONE_GB.map((x) => `${formatUsd(x.plan.priceUsd)} at ${x.name}`).join(", ");
const META_DESCRIPTION =
  `Best eSIM for Japan Reddit picks: Airalo, Holafly and eSIM Go, price-checked. 1 GB costs ${oneGbSentence}. ` +
  `Caps compared.`;

const muted = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>{label}</a>
);

export default function BestEsimJapanRedditPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={META_DESCRIPTION} />
        <link rel="canonical" href={`https://www.japan-travel-kit.com${ROUTE}`} />
        {hreflangLinks(ROUTE)}
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={`https://www.japan-travel-kit.com${ROUTE}`} />
        <meta property="og:description" content={META_DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={META_DESCRIPTION} />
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
          dangerouslySetInnerHTML={{ __html: articleJsonLd({ route: ROUTE, headline: TITLE, updated }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: itemListJsonLd({
              route: ROUTE,
              name: "Best eSIM for Japan by need",
              description: "Which Japan eSIM to buy for each kind of trip.",
              items: useCaseRows.map((r) => ({ href: r.href, title: `${r.need}: ${r.pick}` })),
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
          <span className={styles.breadCurrent}>Best eSIM for Japan Reddit</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Eleven Japan eSIMs that Reddit threads name — network, 7-day price, daily cap, tethering and phone
            number — each read on the provider&apos;s own page.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "11 eSIMs, official prices", `Last checked ${CHECKED_ISO}`].map((t) => (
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
            We may earn a small commission if you buy through them, at no extra cost to you.
            This doesn&apos;t influence which services we cover or how we check them.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* R03: the answer, with numbers, before anything else. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            The Japan eSIM that Reddit threads return to most is <strong>Airalo</strong>, on SoftBank
            {airalo7 ? ` (${airalo7.name} ${formatUsd(airalo7.priceUsd)}` : ""}
            {airalo7Unl ? `, unlimited week ${formatUsd(airalo7Unl.priceUsd)})` : airalo7 ? ")" : ""}, but on each
            provider&apos;s own price the cheapest is <strong>Simbye</strong>:{" "}
            {simbye7 ? `${simbye7.name} for ${formatUsd(simbye7.priceUsd)}, or ${withCode(simbye7.priceUsd)} with code ${SIMBYE_DISCOUNT_CODE} (${SIMBYE_DISCOUNT_PERCENT}% off)` : `from $1.99 with code ${SIMBYE_DISCOUNT_CODE}`},
            on docomo, au, SoftBank and Rakuten. For unlimited data with no daily cap,{" "}
            <strong>Japan Wireless eSIM</strong>&apos;s 5G Unlimited costs {jw7 ? usd2(jw7.usd) : "—"} for 7 days on KDDI,
            and <strong>Sakura Mobile</strong> is the one that sells a Japanese phone number (last checked {CHECKED_ISO}).
          </p>
        </section>

        <EsimVerdictBox route={ROUTE} />

        {/* 1. Reddit-mentioned Japan eSIMs compared */}
        <section className={styles.comparisonSection} id="reddit-picks">
          <span className={styles.sectionLabel}>Reddit-mentioned Japan eSIMs compared</span>
          <h2 className={styles.sectionTitle}>What eSIM does Reddit recommend for Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            No single brand: Reddit threads often mention Airalo, Holafly, Ubigi, Saily, Jetpac and Nomad, and the
            choice turns on daily use. The first row is the answer; every price below is the provider&apos;s own.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["eSIM", "Network", "7-day price", "Unlimited / daily cap", "Tethering", "Japanese phone number"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ background: "var(--accent-soft, rgba(0,0,0,0.04))" }}>
                    <td className={styles.tdProvider}>Answer</td>
                    <td colSpan={5}>
                      <strong>Cheapest:</strong> Simbye{simbye7 ? ` ${formatUsd(simbye7.priceUsd)} (${simbye7.name}; ${withCode(simbye7.priceUsd)} with code ${SIMBYE_DISCOUNT_CODE})` : ""}.{" "}
                      <strong>Unlimited with no daily cap:</strong> Japan Wireless eSIM 5G Unlimited{jw7 ? ` ${usd2(jw7.usd)} / 7 days` : ""}.{" "}
                      <strong>With a Japanese number:</strong> Sakura Mobile Voice + Data eSIM.
                    </td>
                  </tr>
                  {compareRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdNetwork}>{row.network}</td>
                      <td className={row.noPrice ? tools.tdMuted : styles.tdPrice}>{row.price7}</td>
                      <td>{row.unlimited}</td>
                      <td>{row.tethering}</td>
                      <td>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO}. Official pages: {ext(SAILY.url, "Saily")}, {ext(UBIGI.url, "Ubigi")},{" "}
            {ext(JETPAC.url, "Jetpac")}, {ext(NOMAD.url, "Nomad")} (Nomad&apos;s prices are in yen as its page showed
            them; US$ at Wise&apos;s mid-market rate that day, US$1 = ¥{JPY_PER_USD}),{" "}
            {ext(JW_ESIM_SRC, "Japan Wireless eSIM")}; Simbye, Airalo, Holafly, eSIM Go and Sakura Mobile from the daily
            read of their own pages ({pricesCheckedIso}:{" "}
            {(["simbye", "airalo", "holafly", "esimgo", "sakura"] as EsimProviderId[]).map((id, i, all) => (
              <span key={id}>
                {ext(getProvider(id).sourceUrl, getProvider(id).name)}
                {i < all.length - 1 ? ", " : ""}
              </span>
            ))}
            ). Klook: network and cap from its listing ({klookEsim.specsCheckedAt}); Klook prices change by date, so
            none is printed. No Reddit post is quoted.
          </p>
          <EsimPriceCtas placement="reddit-table1-ctas" lead="Best eSIM for Japan on Reddit's shortlist — buy at these prices:" />
        </section>

        {/* 2. By need */}
        <section className={styles.comparisonSection} id="by-need">
          <span className={styles.sectionLabel}>By what you need</span>
          <h2 className={styles.sectionTitle}>Which Japan eSIM is best for what you need?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Simbye for most trips; Japan Wireless eSIM for the lowest price per GB and for unlimited with no daily
            cap; Sakura Mobile for a long stay or a Japanese number; a pocket WiFi for a family. Reddit threads often
            mention the same split — a small plan for light use, unlimited for video or tethering, a pocket WiFi
            when several people share.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["You need", "Pick", "Why (official price)", "Buy"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {useCaseRows.map((row) => (
                    <tr key={row.need}>
                      <td className={styles.tdProvider}>{row.need}</td>
                      <td><strong>{row.pick}</strong></td>
                      <td>{row.why}</td>
                      <td>
                        <a href={row.href} target="_blank" rel={row.jw ? JW_REL : "sponsored nofollow noopener"} className={tools.inlineLink}>
                          {row.cta}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} ({ext(JW_ESIM_SRC, "Japan Wireless eSIM")},{" "}
            {ext(jwOrderUrl("en"), "Japan Wireless pocket WiFi")}, {ext(UBIGI.url, "Ubigi")});
            Simbye and Sakura Mobile from the daily price read ({pricesCheckedIso}). Every plan by length:{" "}
            <Link href="/guides/esim/japan-esim-7-days" className={tools.inlineLink}>Japan eSIM for 7 days</Link>.
          </p>
        </section>

        {/* 3. Truly unlimited */}
        <section className={styles.comparisonSection} id="truly-unlimited">
          <span className={styles.sectionLabel}>Unlimited, read closely</span>
          <h2 className={styles.sectionTitle}>Which Japan eSIM is truly unlimited?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Japan Wireless eSIM&apos;s 5G Unlimited{jw7 ? ` (${usd2(jw7.usd)} for 7 days)` : ""}, Holafly and Sakura Mobile state
            no daily cap on the phone, but each limits the hotspot. Every other unlimited plan here slows after a daily
            full-speed allowance, from 10 GB (Klook) and 5 GB (Saily, Ubigi, Jetpac) down to 2 GB (Simbye).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Unlimited plan", "Full speed per day", "Then", "Hotspot", "7 days"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {unlimitedRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td>{row.daily}</td>
                      <td>{row.after}</td>
                      <td>{row.hotspot}</td>
                      <td className={row.week === klookEsim.priceUnknownLabel ? tools.tdMuted : styles.tdPrice}>{row.week}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO}. Official pages: {ext(JW_ESIM_SRC, "Japan Wireless")}, {ext(SAILY.url, "Saily")},{" "}
            {ext(UBIGI.unlUrl, "Ubigi 8-day unlimited")}, {ext(JETPAC.url, "Jetpac")}, {ext(NOMAD.url, "Nomad")};{" "}
            {ext(getProvider("holafly").sourceUrl, "Holafly")}, {ext(getProvider("sakura").sourceUrl, "Sakura Mobile")},{" "}
            {ext(getProvider("airalo").sourceUrl, "Airalo")} and {ext(getProvider("simbye").sourceUrl, "Simbye")} prices from
            the daily read ({pricesCheckedIso}); Klook listing {klookEsim.specsCheckedAt}. Every unlimited plan by length:{" "}
            <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>Japan eSIM unlimited data compared</Link>, with what each speed still allows after the daily limit.
          </p>
        </section>

        {/* 4. Trip length (merges the old 7/15-day and 7/14/30-day sections) */}
        <section className={styles.comparisonSection} id="trip-length">
          <span className={styles.sectionLabel}>By trip length</span>
          <h2 className={styles.sectionTitle}>Which eSIM plan should you buy for 7, 14 or 30 days?</h2>
          <p className={styles.bodyText}>
            {tripRows[0].allowance
              ? `For a week, ${tripRows[0].allowance.provider}'s ${tripRows[0].allowance.name} at ${formatUsd(tripRows[0].allowance.priceUsd)} is the cheapest plan that covers it. `
              : ""}
            Budget roughly <strong>1 GB a day</strong> for maps, trains, messaging and the occasional video, and double
            it if you stream or tether a laptop. A plan with more validity than your trip is often cheaper than the one
            sized to it, so buy on price, not on tidiness.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Trip length", "What it is for", "Data to budget", "Cheapest plan that covers it", "Cheapest unlimited"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tripRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider}>{row.label}</td>
                      <td>{row.use}</td>
                      <td style={{ fontWeight: 700, color: "var(--sumi)" }}>~{row.gb} GB</td>
                      <td className={styles.tdPrice}>
                        {row.allowance ? `${formatUsd(row.allowance.priceUsd)} — ${row.allowance.provider} ${row.allowance.name}` : "—"}
                      </td>
                      <td className={row.unlimited ? styles.tdPrice : tools.tdMuted}>
                        {row.unlimited ? `${formatUsd(row.unlimited.plan.priceUsd)} — ${row.unlimited.provider} ${row.unlimited.plan.name}` : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {pricesCheckedIso}, across Simbye, Airalo, eSIM Go, Holafly and Sakura Mobile (official pages:{" "}
            {(["simbye", "airalo", "esimgo", "holafly", "sakura"] as EsimProviderId[]).map((id, i, all) => (
              <span key={id}>
                {ext(getProvider(id).sourceUrl, getProvider(id).name)}
                {i < all.length - 1 ? ", " : ""}
              </span>
            ))}
            ). &ldquo;Data to budget&rdquo; is a rule of thumb. Two-week sums in detail:{" "}
            <Link href="/guides/esim/japan-esim-2-weeks" className={tools.inlineLink}>Japan eSIM for 2 weeks</Link>.
          </p>
        </section>

        {/* 5. eSIM vs physical SIM vs pocket WiFi */}
        <section className={styles.comparisonSection} id="esim-sim-wifi">
          <span className={styles.sectionLabel}>eSIM vs SIM vs pocket WiFi</span>
          <h2 className={styles.sectionTitle}>eSIM, physical SIM or pocket WiFi: which is better for Japan?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            An eSIM, if your phone takes one: it is the cheapest and installs before you fly. A physical SIM is for a
            phone without eSIM, and a pocket WiFi for a family or group sharing one connection.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Option", "7-day price (official)", "How you get it", "Devices", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {formatRows.map((row) => (
                    <tr key={row.format}>
                      <td className={styles.tdProvider}>{row.format}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td>{row.get}</td>
                      <td>{row.devices}</td>
                      <td>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO}. Official pages: {ext(getProvider("simbye").sourceUrl, "Simbye")} (daily read{" "}
            {pricesCheckedIso}), {ext(ANYFONE.url, "AnyFone JAPAN physical SIM")},{" "}
            {ext(jwOrderUrl("en"), "Japan Wireless pocket WiFi order page")}. More on the
            choice:{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={tools.inlineLink}>pocket WiFi vs eSIM in Japan</Link> and{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" className={tools.inlineLink}>Japan airport SIM cards</Link>.
          </p>
        </section>

        {/* 6. Networks */}
        <section className={styles.bodySection} id="networks">
          <span className={styles.sectionLabel}>Networks</span>
          <h2 className={styles.sectionTitle}>Which network is best for an eSIM in Japan: docomo, SoftBank or KDDI?</h2>
          <p className={styles.bodyText}>
            docomo, if your route leaves the cities; in the cities all three are strong. No travel eSIM has a network of
            its own — each resells docomo, au (KDDI), SoftBank or Rakuten — which is why two eSIMs at very different
            prices can behave the same on the same train.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>docomo:</strong> Simbye, Ubigi (NTT Docomo among three), eSIM Go, Japan Wireless 4G (via IIJmio), Sakura Mobile&apos;s 3 GB/day plans, Klook&apos;s total-data plans.</li>
            <li><strong>SoftBank:</strong> Airalo (primary network), Holafly, Saily, Nomad, Klook&apos;s per-day plans.</li>
            <li><strong>au (KDDI):</strong> Japan Wireless 5G, Sakura Mobile unlimited, Holafly, Saily, Nomad, Ubigi.</li>
          </ul>
          <p className={styles.bodyText}>
            In remote mountains or on small islands coverage thins on all three; the docomo advantage is a margin, not
            a different map. Each network line is the provider&apos;s own page (table 1 above, {CHECKED_ISO}).
          </p>
        </section>

        {/* 7. Claims about the big names, checked */}
        <section className={styles.bodySection} id="claim-check">
          <span className={styles.sectionLabel}>Claim check</span>
          <h2 className={styles.sectionTitle}>Are Airalo, Holafly, eSIM Go and Klook eSIM still worth it for Japan?</h2>
          <p className={styles.bodyText}>
            Yes for convenience, not on price: each is undercut by Simbye on a small plan, and only Holafly avoids a
            daily full-speed cap. The four claims Reddit threads often make, checked against today&apos;s prices:
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>“Just buy Airalo.”</h3>
          <p className={styles.bodyText}>
            A sound default, not the cheapest: {airalo7 ? `${airalo7.name} costs ${formatUsd(airalo7.priceUsd)}` : "its plans"}
            {simbye7 ? ` against ${formatUsd(simbye7.priceUsd)} for Simbye's ${simbye7.name}` : ""}, and its unlimited plan
            slows to 1 Mbps after 3 GB a day. It installs from its own app, names SoftBank as its primary network and is data
            only.{" "}
            <Link href="/guides/esim/airalo-japan-review" className={tools.inlineLink}>Airalo Japan review</Link>.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>“Holafly for unlimited.”</h3>
          <p className={styles.bodyText}>
            Only if you never want to watch a counter: Holafly sells unlimited only
            {planAt("holafly", 7, true) ? ` (${formatUsd(planAt("holafly", 7, true)!.priceUsd)} for 7 days)` : ""}, with no daily
            cap stated on the phone but 1 GB a day of hotspot. Japan Wireless eSIM&apos;s 5G Unlimited makes the same no-cap
            promise{jw7 ? ` for ${usd2(jw7.usd)}` : ""}. Holafly is not sold through our links.{" "}
            <Link href="/guides/esim/airalo-vs-holafly-japan" className={tools.inlineLink}>Airalo vs Holafly for Japan</Link>.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>“eSIM Go is the budget docomo option.”</h3>
          <p className={styles.bodyText}>
            Still cheap ({priceCell("esimgo")} for 7 days) and docomo is among its networks, but Simbye is cheaper on the small
            plan and also lists docomo.{" "}
            <Link href="/guides/esim/simbye-japan-review" className={tools.inlineLink}>Simbye Japan review</Link>.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>“Get Klook eSIM with your tickets.”</h3>
          <p className={styles.bodyText}>
            Convenient if your passes and transfers are already in a Klook basket: per-day plans on SoftBank 5G,
            total-data plans on IIJ (docomo), unlimited at 10 GB a day before 128 kbps. Its price changes by date, so none
            is printed here.{" "}
            <KlookLink href={klookEsim.url} target="_blank" rel="sponsored nofollow noopener" className={tools.inlineLink}>
              Check Klook eSIM →
            </KlookLink>
          </p>
          <p className={styles.bodyText}>
            Read the threads yourself (this page quotes no comment and counts no votes):{" "}
            {redditSearches.map((s, i) => (
              <span key={s.href}>
                {ext(s.href, s.label)}
                {i < redditSearches.length - 1 ? "; " : "."}
              </span>
            ))}
          </p>
        </section>

        {/* 8. Problems (absorbs the device check) */}
        <section className={styles.comparisonSection} id="problems">
          <span className={styles.sectionLabel}>Common problems</span>
          <h2 className={styles.sectionTitle}>What goes wrong with a Japan eSIM, and how do you avoid it?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Most failures come down to an allowance that is too small, a daily cap on &ldquo;unlimited&rdquo;, a thin
            network on your route, or a phone that is locked. Each fix below is checkable before you pay.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Problem", "Why it happens", "How to avoid it"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {problemRows.map((row) => (
                    <tr key={row.problem}>
                      <td className={styles.tdProvider}>{row.problem}</td>
                      <td>{row.cause}</td>
                      <td>{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            Last checked: {CHECKED_ISO} (plan terms, from the official pages linked under table 1). Phone checks with the
            screens:{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" className={tools.inlineLink}>does eSIM work in Japan</Link>,{" "}
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>Japan eSIM on iPhone</Link>; setup steps:{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to set up an eSIM for Japan</Link>.
            Every plan priced at the same size:{" "}
            <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best eSIM for Japan 2026 by price &amp; network</Link>.
          </p>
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
            <Link href="/guides/esim/cheapest-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v2m0 8v2m-4-6h2a2 2 0 1 0 0-4H9a2 2 0 1 0 0 4h2a2 2 0 1 0 0 4H9" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Cheapest eSIM for Japan 2026: Best Budget Picks</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/airalo-vs-holafly-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 3h5v5" /><path d="M8 21H3v-5" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Airalo vs Holafly for Japan: Which Is Better?</p>
                <span className={styles.relatedArrow}>Read comparison →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-esim-2-weeks" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan eSIM for 2 Weeks: How Much Data You Need</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v4M12 19v4M4.2 4.2l2.9 2.9M16.9 16.9l2.9 2.9M1 12h4M19 12h4M4.2 19.8l2.9-2.9M16.9 7.1l2.9-2.9" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How to Get an eSIM in Japan (2026): Buy, Install &amp; Activate</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
