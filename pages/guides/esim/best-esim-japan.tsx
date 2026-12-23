import JwCouponNote from "../../../components/JwCouponNote";
import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import SimbyeOffer from "../../../components/SimbyeOffer";
import EsimUseCaseTable from "../../../components/EsimUseCaseTable";
import EsimBuyGuide from "../../../components/EsimBuyGuide";
import { esimPicksCopy, GUIDE_CHECKED_AT } from "../../../lib/esim-picks-copy";
import { pickRows, pickSellerHref } from "../../../lib/esim-picks";
import { simCards } from "../../../lib/sim-cards";
import {
  allEsimPlans,
  cheapestAtLeastGb,
  cheapestPlan,
  cheapestUnlimited,
  formatDate,
  formatUsd,
  getProvider,
  latestCheckedAt,
  priceAtLeastLabel,
  priceFromLabel,
  siteCheapestFrom,
  unlimitedFromLabel,
  type EsimPlanRow,
  type EsimProviderId,
} from "../../../lib/esim-prices";
import { klookEsim } from "../../../lib/klook-links";
import { SILKROAM_CHECKED_AT, SILKROAM_DISCOUNT, SILKROAM_PLANS, SILKROAM_URLS, silkJapanFor, usd } from "../../../lib/silkroam";
import { SIMBYE_SPECS_CHECKED_AT } from "../../../lib/esim-specs";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd, itemListJsonLd, productOfferJsonLd } from "../../../lib/structured-data";
import { hreflangLinks } from "../../../components/Hreflang";
import EsimVerdictBox from "../../../components/EsimVerdictBox";
import { JW_ESIM_4G_FIXED, JW_ESIM_CHECKED, JW_ESIM_PLANS_URL, JW_ESIM_RECHECKED, JW_ESIM_5G_UNLIMITED, JW_REL, jwEsim5g, jwEsimLabel, jwEsimTripLabel } from "../../../lib/japan-wireless";
import EsimSixCompare, { SIX_COMPARE_COPY, sixCompareFacts, tenGbWeek } from "../../../components/EsimSixCompare";
import EsimPriceCtas from "../../../components/EsimPriceCtas";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../lib/simbye";

/**
 * Rank pass, 29 Oct 2026.
 *
 * Why. Over the 28 days to 26 October this page took 263 impressions for a single
 * click at an average position of 20.08 — "best esim japan 2026" at 13.7, "best esim
 * for japan" at 8.7, "best esim for japan iphone" at 61.8, plus the question forms
 * ("what is the best esim for japan", "do i need an esim for japan", "which esim to
 * use in japan"). A page whose first element is a comparison table answers none of
 * those in the snippet: the reader has to read nine columns to find out which one is
 * for them.
 *
 * So the first body paragraph now names a pick per kind of trip with the days, the
 * GB and the carrier against it, and the sections after it carry the things the
 * pages ranking above this one have and this one did not: a pick per itinerary, a
 * days-to-GB table, which carrier each plan actually rides, what "unlimited" slows
 * to and whether you can tether, whether a Japanese phone number is on offer, and
 * when the clock starts versus when a refund is still possible.
 *
 * Every provider term below was read off the provider's own site on the date in
 * SPECS_CHECKED; prices stay on data/esim-prices.json, which the daily job re-reads.
 * Holafly is still in the comparison table and still has no CTA — it runs no
 * affiliate programme we can join, so there is no path to it to build.
 *
 * Pillar pass, 6 Nov 2026 (jtk-20261106-A23): the first thing under the disclosure is
 * now the answer by need with a button on each row and the Simbye code, from the shared
 * EsimUseCaseTable, and the install section became EsimBuyGuide (phone check, steps,
 * common mistakes). Both are shared with the four translated editions.
 *
 * Rank pass, 14 Nov 2026 (jtk-20261114-R02). 239 impressions, 1 click, average 16.3 over
 * the 28 days to 10 Nov: the comparison queries ("japan esim comparison" 2.4, "japan travel
 * sim comparison" 1.6, "japan esim with phone number" 5.3) sit on page one with no clicks,
 * and "best esim japan 2026" sits at 23. The pages above it all carry the year, a count and
 * a price table in the title. So: title in that shape, a three-sentence answer by use, the
 * comparison table rebuilt around network / ~10 GB price / unlimited / phone number /
 * tethering with the conclusion in its first row, a five-row use-case table, and the four
 * question headings the queries ask. Intent split with the neighbouring pages: this page =
 * which one to pick (overall comparison); best-esim-japan-reddit = what Reddit says;
 * cheapest-esim-japan = price order and cost per GB; japan-esim-price-tracker = daily price
 * history; /guides/esim = the index.
 *
 * Rank pass, 21 Nov 2026 (jtk-20261121-R03). 259 impressions, 1 click, average 11.9 over the
 * 28 days to 18 Nov: the comparison and brand queries are on page one ("japan sim card for
 * tourist" 4.0, "japan travel sim comparison" 1.6, "airalo japan" 3.9) but "best esim japan
 * 2026" is still at 19. The pages above it say "Providers Compared (Price Table)". So: title
 * and H1 in that wording, an opening answer with one sentence per use (cheapest, unlimited,
 * phone number, long stay), the comparison table priced for a 7-day and a 15-day trip, the
 * Klook eSIM / Simbye / Sakura Mobile buttons directly under it, and the five FAQPage questions
 * the task set. Intent split kept: cheapest-esim-japan = price only; this page = overall pick.
 *
 * Rank pass, 29 Nov 2026 (jtk-20261129-R06), third try with a different lever. 239 impressions,
 * 3 clicks, average 15.9 over 30 Oct – 26 Nov; "best esim for japan" itself lands on /guides
 * (2.0) and best-esim-japan-reddit (8.86), not here. So: title and H1 "Best eSIM for Japan 2026:
 * 6 Plans Compared by Price"; an opening answer in numbers (10 GB / 7 days from the cheapest,
 * unlimited for 10 days, Sakura for a number); the shared EsimSixCompare table right under it
 * (same size for all six, network, tethering, number) with Simbye and Klook eSIM buttons below;
 * the same buttons under "Which eSIM should you buy for Japan?". Split with the Reddit page:
 * this one = price and spec comparison, that one = traveller opinion, linked both ways.
 *
 * Rank pass, 6 Dec 2026 (jtk-20261206-R08). 549 impressions, 6 clicks, average 15.4 over 6 Nov –
 * 3 Dec; "best esim for japan" 32.6, "best esim japan 2026" 23.1. Title "Best eSIM for Japan 2026:
 * 7 Plans by Price & Network"; the opening answer names Simbye (cheapest), the lowest 10-day
 * unlimited and Sakura Mobile (phone number) with prices; Ubigi added as the seventh plan and a
 * speed-limit column added to the shared table, which now carries the H2 "What is the best eSIM
 * for Japan in 2026?"; the network, unlimited and phone-number sections are re-headed as the
 * questions the task set, and those four plus the 10 GB price question are the FAQPage. Split:
 * best-esim-japan-reddit = what Reddit says, japan-esim-price-tracker = how much, japan-esim-
 * unlimited = unlimited only; anchors both ways.
 *
 * Rank pass, 19 Dec 2026 (jtk-20261219-R05). 1,634 impressions, 11 clicks, average 14.9 over 20 Nov –
 * 17 Dec; "best esim japan 2026" 21.2, "best esim for japan" 44.3. Title and description unchanged
 * (the eSIM title work is closed by the 14 Dec strategy doc). Under the seven-plan table: the five
 * axes the pages above compare (network, daily cap, tethering, phone number, price per GB) in one
 * table with a conclusion row, read on each provider's own page on 19 Dec; EsimPriceCtas (Simbye
 * code / Klook eSIM / Japan Wireless eSIM with JTK10) as the one button block, replacing
 * BookingEsimCard, EsimCtaTop and two inline Simbye/Klook rows; "Best for" by trip and "What changed
 * in 2026" (three lines, each read on the provider's page). H2s re-asked as the queries; FAQ cut to
 * five, all five in FAQPage.
 */

// "Price From" / "Cheapest Plan" in the quick comparison come from data/esim-prices.json,
// which is refreshed daily by scripts/fetch-esim-prices.mjs.
const pricesCheckedAt = formatDate(latestCheckedAt());

/**
 * The day every provider *term* on this page was read — networks, fair-use
 * thresholds, hotspot caps, phone-number availability, refund and start rules.
 * Separate from `pricesCheckedAt`, which is the price job's own timestamp: a figure
 * should only claim the check it actually got.
 *
 * Sources read 29 Oct 2026: airalo.com/japan-esim and Airalo's unlimited-data
 * fair-use policy page; breezesim.com/products/esim-japan (eSIM Go's consumer brand)
 * and its Asia product page; sakuramobile.jp/travel/esim; airalo.com/asia-esim.
 * The Klook rows are older on purpose — Klook answers automated reads of
 * /activity/109393 with HTTP 403, so they come from its search index on the date in
 * `klookEsim.specsCheckedAt` and carry no price.
 */
const SPECS_CHECKED = "29 Oct 2026";

// Owns "best eSIM Japan" and "Japan eSIM comparison": which one to pick, by use. Lowest price
// lives on cheapest-esim-japan, the unlimited term on japan-esim-unlimited, traveller advice
// on best-esim-japan-reddit and the day-by-day price history on japan-esim-price-tracker.
// "6" is the count actually compared: Simbye, Airalo, Holafly, eSIM Go, Sakura Mobile, Klook.
// A31 (27 Nov 2026): the title opens with the answer and a number — the cheapest Japan plan on
// the daily feed (Simbye 1 GB / 7 days, US$1.99 on its partner feed read 27 Nov 2026) — for CTR.
// R06 (29 Nov 2026): "best esim for japan" lands on /guides and best-esim-japan-reddit, not here, so
// this page takes the price-and-spec side of the query — six plans at the same size — and the
// Reddit page keeps the "what travellers say" side. 51 characters, so no brand suffix.
// P01 (5 Dec 2026): the English queries landing here were "best esim japan 2026" and "japan esim
// comparison"; the title now says "Japan eSIMs Compared" (the ko/zh-tw editions carry the bulk).
// R08 (6 Dec 2026): GSC 28 days to 3 Dec — 15.4 average, 549 impressions, 6 clicks; "best esim for
// japan" 32.6 and "best esim japan 2026" 23.1. The pages above it (techradar, cybernews, jetpac,
// japan-wireless) compare by price table, network, what "unlimited" slows to and phone number. So:
// the query first, seven plans (Ubigi added, read on its own site 6 Dec 2026), "Price & Network".
// The task's wording "7 Plans Compared by Price & Network" is 61 characters before any suffix, so
// "Compared" is dropped from the title (52 characters, no brand suffix as before) and kept in the H1.
const TITLE = "Best eSIM for Japan 2026: 7 Plans by Price & Network";
const SIX = sixCompareFacts();
const SIX_WEEK = SIX.week;
const SIX_UNL = SIX.unlimited;
/** Sakura Mobile Voice + Data eSIM, tax incl., read on sakuramobile.jp/travel/esim on 6 Dec 2026. */
const SAKURA_VOICE_10D = "¥12,155";
const SAKURA_VOICE_7D = "¥10,340";
const SAKURA_VOICE_CHECKED = "2026-12-06";
const DESCRIPTION = `Best eSIM for Japan 2026, 7 compared. 10 GB for 7 days: ${SIX_WEEK.slice(0, 3)
  .map((r) => `${r.name.replace(/ \(.*\)$/, "")} ${formatUsd(r.plan.priceUsd)}`)
  .join(", ")}. Network, unlimited speed cap and phone number.`;
const OG_TITLE = TITLE;

/** The day the phone-number, network and hotspot terms in the comparison table were re-read. */
const COMPARE_CHECKED_ISO = "2026-11-14";

// Where a CTA goes when we have no affiliate link for a provider. Was /sim-cards until that
// page was merged into this one (2026-10-09); the plan table is the closest equivalent.
const PLANS_HREF = "/guides/esim/japan-esim-data-plans";

// Holafly runs no affiliate programme we can join (impact: Airalo only — checked 9 Oct 2026),
// so its purchase CTA points at Airalo's unlimited plans, the closest approved alternative.
const HOLAFLY_ALT = {
  esimId: "airalo" as EsimProviderId,
  ctaLabel: "Get Airalo unlimited eSIM →",
  note: "Holafly is not available through our links — Airalo is our recommended alternative.",
};

type TopPick = {
  id: string;
  esimId: EsimProviderId;
  rank: number;
  bestFor: string;
  badgeCls: string;
  target: string;
  ctaLabel: string;
  ctaExternal: boolean;
  /** Set when we can't link the provider itself — the CTA points at an approved partner instead. */
  ctaAlt?: typeof HOLAFLY_ALT;
  /** One line of fact for why the pick sits where it does, with live prices in it. */
  why: () => string;
};

const tenGb = (id: EsimProviderId) => {
  const plan = cheapestAtLeastGb(id, 10);
  return plan ? formatUsd(plan.priceUsd) : "—";
};

const topPicks: TopPick[] = [
  {
    id: "simbye-japan",
    esimId: "simbye" as EsimProviderId,
    rank: 1,
    bestFor: "Lowest Confirmed Price",
    badgeCls: styles.pickBadgeGreen,
    target: "Most travellers who only need data, on any itinerary.",
    ctaLabel: "Get Simbye eSIM →",
    ctaExternal: true,
    why: () =>
      `Lowest list price of the five: 10 GB is ${tenGb("simbye")} against ${tenGb("esimgo")} on eSIM Go and ${tenGb("airalo")} on Airalo, on four Japanese carriers with tethering allowed.`,
  },
  {
    id: "airalo-japan",
    esimId: "airalo" as EsimProviderId,
    rank: 2,
    bestFor: "Best App & Support",
    badgeCls: styles.pickBadgeBlue,
    target: "Travellers who want an app, live chat and unlimited tethering.",
    ctaLabel: "Get Airalo eSIM →",
    ctaExternal: false,
    why: () =>
      `Dearer at ${tenGb("airalo")} for 10 GB, but its unlimited plan runs to 3 GB a day at full speed with no limit on tethering, and it adds 24/7 live chat.`,
  },
  {
    id: "holafly-japan",
    esimId: "holafly" as EsimProviderId,
    rank: 3,
    bestFor: "Best Unlimited",
    badgeCls: styles.pickBadgeOrange,
    target: "Heavy data users: remote workers, streamers, daily video callers.",
    ctaLabel: "Get Holafly eSIM →",
    ctaExternal: false,
    ctaAlt: HOLAFLY_ALT,
    why: () =>
      `Unlimited only, from ${formatUsd(cheapestUnlimited("holafly")?.priceUsd ?? 0)}, with no daily speed threshold on the phone; below Airalo because the hotspot is capped at 1 GB a day and we have no link to it.`,
  },
  {
    id: "esim-go-japan",
    esimId: "esimgo" as EsimProviderId,
    rank: 4,
    bestFor: "Largest Allowances",
    badgeCls: styles.pickBadgeBlue,
    target: "Budget travellers or those on a multi-country trip through Asia.",
    ctaLabel: "Get eSIM Go →",
    ctaExternal: true,
    why: () =>
      `${tenGb("esimgo")} for 10 GB, and the only seller here with 100 GB and 200 GB allowances and unlimited plans from a single day.`,
  },
  {
    id: "sakura-mobile",
    esimId: "sakura" as EsimProviderId,
    rank: 5,
    bestFor: "Best for Long Stay",
    badgeCls: styles.pickBadgeGreen,
    target: "Long-stay visitors (1 month+) who need voice calls and English support.",
    ctaLabel: "Get Sakura Mobile →",
    ctaExternal: false,
    why: () =>
      "Last on price, but the only one of the five that sells a Japanese number with calls and SMS, and the only one with a physical SIM.",
  },
];

/**
 * Cheapest plan that actually covers a trip of `days` days needing `gb` GB in total.
 *
 * `findPlansForTrip` in lib/esim-prices would do this, but it ranks Holafly too, and
 * Holafly is the one provider on this page with no link to send anyone to — naming it
 * as "the plan to buy" would be a recommendation we cannot act on. Daily-capped plans
 * (Sakura's 3 GB/day family) are measured on cap × trip days, not the plan's headline
 * total, which is the only honest way to compare them with a fixed allowance.
 */
function cheapestForTrip(days: number, gb: number): EsimPlanRow | null {
  const rows = allEsimPlans
    .filter((p) => {
      if (p.providerId === "holafly") return false;
      if (p.days < days) return false;
      if (p.unlimited) return true;
      if (p.dailyCapGb) return p.dailyCapGb * days >= gb;
      return (p.gb ?? 0) >= gb;
    })
    .sort((a, b) => a.priceUsd - b.priceUsd || a.days - b.days);
  return rows[0] ?? null;
}

/** "eSIM Go 10 GB / 30 days — $13.99", or "—" when nothing on sale covers the trip. */
function tripPlanLabel(days: number, gb: number): string {
  const p = cheapestForTrip(days, gb);
  return p ? `${p.provider} ${p.name} — ${formatUsd(p.priceUsd)}` : "—";
}

/** The plans the answer paragraph and the itinerary table name, so prose and table agree. */
const SHORT_TRIP_PLAN = cheapestAtLeastGb("simbye", 10);
const LONG_TRIP_PLAN = cheapestAtLeastGb("simbye", 20);
const SIMBYE_UNLIMITED = cheapestUnlimited("simbye", 7);
const ESIMGO_UNLIMITED = cheapestUnlimited("esimgo", 7);
const AIRALO_UNLIMITED = cheapestUnlimited("airalo", 7);
const SAKURA_DAILY_LONG = allEsimPlans.find((p) => p.id === "sakura-90-gb-30-days") ?? null;

/**
 * R05 (19 Dec 2026): the selection-axes table. Networks, daily caps, tethering and phone numbers
 * were read on 19 Dec 2026 (script .r05tmp/specs.mjs): Simbye's partner feed (four carriers, 5G,
 * tethering true, unlimited "2 GB/day at full speed, then unlimited at 1 Mbps", phoneNumber null);
 * airalo.com/japan-esim (network list SoftBank, KDDI, Rakuten; "Operates on the Softbank and KDDI
 * networks"; "Full speed for the first 3 GB of data each day (up to 20 Mbps) — after that, lower
 * speed (1 Mbps"); japan-wireless.com/esim/choosePlan (5G Unlimited on KDDI, "Throttle-free in
 * normal use", hotspot 1GB per day of plan, "SMS: Not supported", 7-day US$28.28, 4G 10GB/10 days
 * US$13.09); sakuramobile.jp/travel/esim (3GB/day docomo then 200 kbps, Unlimited au "no daily
 * limit" with hotspot capped by plan length, Voice + Data au with a Japanese number, "Buy 2 or more
 * eSIMs and get 10% off"); esim.holafly.com/esim-japan (KDDI / Softbank, 1 GB shareable a day, no
 * local number). breezesim.com (eSIM Go) and simbye.com answered 429 and Ubigi served a Danish/EUR
 * page, so eSIM Go and Ubigi stay in the seven-plan table above with their earlier dates only.
 */
const AXES_CHECKED = "2026-12-19";
const AXES_SIMBYE_10 = cheapestAtLeastGb("simbye", 10);
function perGbLabel(plan: { priceUsd: number; gb?: number | null; dailyCapGb?: number | null; days: number } | null): string {
  if (!plan) return "—";
  const gb = plan.dailyCapGb ? plan.dailyCapGb * plan.days : plan.gb;
  if (!gb) return "—";
  return `US$${(plan.priceUsd / gb).toFixed(2)}/GB`;
}
const JW_10GB = JW_ESIM_4G_FIXED.find((p) => p.gb === 10 && p.days === 10);
const SAKURA_DAILY_WEEK = allEsimPlans.find((p) => p.providerId === "sakura" && p.dailyCapGb && p.days === 7) ?? null;
const axesRows = [
  {
    name: "Simbye",
    network: "NTT docomo, KDDI/au, SoftBank, Rakuten Mobile (5G, automatic)",
    cap: "Fixed plans: no daily cap. Unlimited: 2 GB a day, then 1 Mbps",
    tether: "Allowed",
    number: "No — data only",
    perGb: `${perGbLabel(AXES_SIMBYE_10)} (${AXES_SIMBYE_10?.name ?? "—"}, ${AXES_SIMBYE_10 ? formatUsd(AXES_SIMBYE_10.priceUsd) : "—"})`,
    unl: planLabel(cheapestUnlimited("simbye", 7)),
  },
  {
    name: "Japan Wireless eSIM",
    network: "5G plans: KDDI; 4G LTE plans: NTT docomo",
    cap: "5G Unlimited: no daily cap (“throttle-free in normal use”, fair-use policy)",
    tether: "Yes; 5G Unlimited hotspot at high speed 1 GB a day of plan",
    number: "No — calls via apps, SMS not supported",
    perGb: JW_10GB ? `US$${(JW_10GB.usd / JW_10GB.gb).toFixed(2)}/GB (4G LTE 10 GB / 10 days, US$${JW_10GB.usd.toFixed(2)})` : "—",
    unl: jwEsimLabel(jwEsim5g(7)),
  },
  {
    name: "Airalo",
    network: "SoftBank (primary), KDDI, Rakuten Mobile",
    cap: "Unlimited: 3 GB a day at full speed (up to 20 Mbps), then 1 Mbps",
    tether: "No tethering limit stated (fair-use policy)",
    number: "No — data only",
    perGb: (() => {
      const p = allEsimPlans.find((x) => x.providerId === "airalo" && x.gb === 10 && x.days === 7) ?? cheapestAtLeastGb("airalo", 10);
      return p ? `${perGbLabel(p)} (${p.name}, ${formatUsd(p.priceUsd)})` : "—";
    })(),
    unl: planLabel(cheapestUnlimited("airalo", 7)),
  },
  {
    name: "Sakura Mobile",
    network: "3 GB/day: docomo 5G; Unlimited and Voice + Data: au (KDDI) 5G",
    cap: "3 GB/day plans: 3 GB, then 200 kbps to midnight. Unlimited: no daily limit",
    tether: "Yes; on Unlimited capped by plan length (30 GB or less)",
    number: "Yes — Voice + Data eSIM, in-person ID check in Japan",
    perGb: SAKURA_DAILY_WEEK ? `${perGbLabel(SAKURA_DAILY_WEEK)} (3 GB/day × 7 days, ${formatUsd(SAKURA_DAILY_WEEK.priceUsd)})` : "—",
    unl: planLabel(cheapestUnlimited("sakura", 7)),
  },
  {
    name: "Holafly",
    network: "KDDI / SoftBank",
    cap: "No daily cap published; fair-use slowdown for no more than one day",
    tether: "1 GB of shareable data per day purchased",
    number: "No — data only",
    perGb: "Unlimited only",
    unl: planLabel(cheapestUnlimited("holafly", 7)),
  },
  {
    name: klookEsim.name,
    network: klookEsim.specNetwork,
    cap: "Unlimited tier: 10 GB a day at high speed, then 128 kbps",
    tether: klookEsim.specTethering,
    number: klookEsim.specPhoneNumber,
    perGb: "Price changes by date — check the listing",
    unl: "On the listing",
  },
];

/** "$13.99 (10 GB / 30 days)", or "—" if the provider has stopped selling anything like it. */
function planLabel(plan: { priceUsd: number; name: string } | null): string {
  return plan ? `${formatUsd(plan.priceUsd)} (${plan.name})` : "—";
}

/**
 * Which eSIM to buy, by the shape of the trip rather than by provider — the question
 * "best esim for japan" is actually asking, and the one a nine-column comparison table
 * makes the reader answer for themselves.
 *
 * Prices interpolate from data/esim-prices.json. Everything else was read on
 * SPECS_CHECKED: the carrier lists and the tethering lines off breezesim.com and
 * sakuramobile.jp, the fair-use threshold off Airalo's own policy page, the regional
 * country counts off airalo.com/asia-esim and breezesim.com/products/esim-asia.
 */
const itineraryPicks = [
  {
    trip: "10 days or less, ordinary tourist use",
    pick: "Simbye fixed allowance",
    detail: () =>
      `${planLabel(SHORT_TRIP_PLAN)} — 10 GB is a gigabyte a day for a ten-day trip with room left over. Simbye's feed lists NTT docomo, KDDI/au, SoftBank and Rakuten Mobile, and its Japan page says "You never pick a network by hand." Tethering is allowed.`,
  },
  {
    trip: "2 to 4 weeks",
    pick: "Simbye for the allowance, Sakura Mobile for a daily cap",
    detail: () =>
      `${planLabel(LONG_TRIP_PLAN)} covers 20 days at a gigabyte a day on the same four carriers. If you would rather have a fresh allowance every morning, Sakura Mobile's 3 GB/day family runs on Docomo 5G — ${planLabel(SAKURA_DAILY_LONG)} — and limits you to 200 kbps only after 3 GB in a single day.`,
  },
  {
    trip: "Rural Japan, the mountains, the islands",
    pick: "A plan that rides Docomo, or one that rides all four",
    detail: () =>
      "Sakura Mobile's 3 GB/day plans are Docomo 5G, and Simbye's and eSIM Go's are multi-carrier with automatic selection. Airalo's Japan page shows SoftBank as the primary network, with KDDI and Rakuten in its network list (checked 19 Dec 2026); the Klook listing is SoftBank 5G on its per-day plans and docomo 4G LTE on its total-data plans.",
  },
  {
    trip: "Unlimited data — remote work, streaming, a tethered laptop",
    pick: "Simbye Unlimited on price; eSIM Go Premium or Airalo Unlimited for more full-speed data",
    detail: () =>
      `${planLabel(SIMBYE_UNLIMITED)} on Simbye is the lowest list price at a week, with 2 GB a day at full speed and then 1 Mbps. ${planLabel(ESIMGO_UNLIMITED)} on eSIM Go gives 30 GB over 5 days, 60 GB over 10 or 90 GB over 15 at full speed, and after that "your data speed will be reduced (but is still suitable for streaming 720p video)", with "tethering on every plan". Airalo's ${planLabel(AIRALO_UNLIMITED)} runs at full speed to 3 GB a day, then 1 Mbps until the 24-hour reset, and states "there is no limit on tethering or the number of devices you connect".`,
  },
  {
    trip: "You need a Japanese phone number",
    pick: "Sakura Mobile Voice + Data eSIM",
    detail: () =>
      "The only plan of the seven with a Japanese number, calls and SMS: au (KDDI) 5G, 3 GB a day, and 120 call minutes on 1–10 day plans, 240 on 11–30, 360 on 31–60 and 480 on 61–90 days. It needs an in-person ID check in Japan, and the usage period starts after that check rather than on arrival.",
  },
  {
    trip: "Japan plus South Korea or Taiwan on one trip",
    pick: "A regional Asia eSIM instead of a Japan-only one",
    detail: () =>
      "Airalo's Asia eSIM covers \"18 Countries and Networks\" and lists Japan, South Korea and Taiwan among them; Breeze's eSIM Asia covers \"13 countries and networks\", with no country list on the page read. Both are separate products from the Japan plans priced on this page.",
  },
];

/**
 * How much data a Japan trip actually needs, and the cheapest plan on sale that covers
 * it. The GB columns are arithmetic on a planning figure — 0.5 GB a day for maps,
 * messaging and a few photos, 1 GB a day once you add video calls and some streaming —
 * and the plan column is live price data, so the two never drift apart.
 *
 * The planning figure is deliberately modest against what the providers themselves
 * treat as heavy: Airalo's fair-use threshold is 3 GB in a day, Sakura's daily cap is
 * 3 GB, and the Klook listing's unlimited tier runs 10 GB a day at full speed. A
 * gigabyte a day is well inside all three.
 */
const dataNeedRows = [10, 14, 21].map((days) => ({
  days,
  light: days * 0.5,
  normal: days,
}));

/**
 * Which carrier each plan actually rides. The reason this matters is that the brand on
 * the checkout page is not the network: four of the five resell the same three or four
 * Japanese carriers, and only the plan tells you which.
 *
 * Read on SPECS_CHECKED off each provider's own site, except the Klook row — see the
 * note on `klookEsim`.
 */
const networkRows = [
  {
    provider: "Simbye",
    carriers: getProvider("simbye").network,
    how: "Carriers as listed in Simbye's price feed; its Japan page says \"You never pick a network by hand\" and that the 50 GB plan runs on NTT Docomo only. Tethering allowed. Data only.",
    checked: SIMBYE_SPECS_CHECKED_AT,
  },
  {
    provider: "Airalo (Moshi Moshi Japan)",
    // Re-read 1 Nov 2026. This row said "SoftBank and KDDI" while the FAQ said "Docomo and
    // SoftBank"; the page itself names only SoftBank and shows "+2 others" without naming
    // them, so neither second carrier is stated here.
    carriers: "SoftBank (primary), KDDI, Rakuten Mobile",
    how: "The Japan product page shows SoftBank as the primary network with \"+2 others\"; its network list names KDDI and Rakuten, and the package text says \"Operates on the Softbank and KDDI networks in Japan.\" Data only.",
    checked: "19 Dec 2026",
  },
  {
    provider: "eSIM Go (Breeze)",
    carriers: "NTT Docomo, KDDI, Rakuten Mobile, SoftBank",
    how: "“Your device automatically connects to the strongest available signal.” Data only — “No SMS or voice calls included.”",
    checked: SPECS_CHECKED,
  },
  {
    provider: "Sakura Mobile — 3 GB/day plans",
    carriers: "Docomo 5G",
    how: "The daily-cap family. Hotspot available; no phone number, no voice, no SMS.",
    checked: SPECS_CHECKED,
  },
  {
    provider: "Sakura Mobile — Unlimited and Voice + Data",
    carriers: "au (KDDI) 5G",
    how: "Unlimited is data only; Voice + Data adds a Japanese number and needs an in-person ID check.",
    checked: SPECS_CHECKED,
  },
  {
    provider: "Ubigi",
    carriers: "KDDI, NTT Docomo, Softbank",
    how: "The three networks listed under \"Show networks & coverage\" on each Japan plan page. \"Data sharing allowed.\" Data only.",
    checked: "6 Dec 2026",
  },
  {
    provider: klookEsim.name,
    carriers: klookEsim.specNetwork,
    how: `${klookEsim.specPhoneNumber}. Tethering: ${klookEsim.specTethering.toLowerCase()}. From Klook's own listing data, not from the product page itself — check the listing for your date.`,
    checked: klookEsim.specsCheckedAt,
  },
];

/**
 * The comparison table (14 Nov 2026 R02): the five columns the comparison queries ask about,
 * with the conclusion in the first row. Prices interpolate from data/esim-prices.json; the
 * Sakura Mobile and Holafly phone-number, network and hotspot cells were re-read on their own
 * sites on COMPARE_CHECKED_ISO, the rest on the dates in the network and unlimited tables below.
 * Klook carries no price here — its from-price names no plan.
 */
type CompareCta =
  | { kind: "provider"; esimId: EsimProviderId; label: string }
  | { kind: "klook" }
  | { kind: "holafly" }
  | { kind: "silkroam" }
  | { kind: "japanwireless" };
type CompareRow = {
  provider: string;
  verdict: string;
  network: string;
  /** Cheapest plan of this provider covering a 7-day trip at a gigabyte a day. */
  week: string;
  /** The same for a 15-day trip. */
  fortnight: string;
  /** What sizes it sells: the fixed-GB range from the price data, and the unlimited term. */
  data: string;
  number: string;
  tethering: string;
  /** Other countries on the same eSIM, and China without a VPN (task jtk-20261207-A42b). */
  multi: string;
  cta: CompareCta;
};

/**
 * Cheapest plan one provider sells that covers `days` days at `gbPerDay` (R03, 21 Nov 2026) —
 * the "7 days / 15 days" columns the comparison queries ask for. Same rule as
 * `cheapestForTrip`: daily-capped plans count cap × days, unlimited covers any amount.
 */
function providerTripLabel(id: EsimProviderId, days: number, gbPerDay = 1): string {
  const gb = days * gbPerDay;
  const plan = getProvider(id)
    .plans.filter((p) => {
      if (p.days < days) return false;
      if (p.unlimited) return true;
      if (p.dailyCapGb) return p.dailyCapGb * days >= gb;
      return (p.gb ?? 0) >= gb;
    })
    .sort((a, b) => a.priceUsd - b.priceUsd || a.days - b.days)[0];
  return plan ? `${formatUsd(plan.priceUsd)} (${plan.name})` : "—";
}

/** "1–50 GB" from the provider's fixed plans in the price data. */
function fixedRange(id: EsimProviderId): string {
  const gbs = getProvider(id)
    .plans.filter((p) => !p.unlimited && !p.dailyCapGb && p.gb)
    .map((p) => p.gb as number);
  return gbs.length ? `${Math.min(...gbs)}–${Math.max(...gbs)} GB plans` : "";
}

/**
 * SilkRoam (task jtk-20261207-A42b): the row for a trip that goes on to China or Korea. Its
 * plans are not in the daily price data, so the figures are the list prices in lib/silkroam.ts
 * (store plan data read 8 Dec 2026, before the reader discount).
 */
const silkWeek = silkJapanFor(7, 7);
const silkFortnight = silkJapanFor(15, 15);
const SILK_GB = SILKROAM_PLANS.japan.map((p) => parseInt(p.name, 10)).sort((a, b) => a - b);
const SILKROAM_ROW: CompareRow = {
  provider: "SilkRoam",
  verdict: "Japan plus China, Korea or more — China without a VPN",
  network: "SoftBank / KDDI / Docomo / Rakuten (which plan uses which is not stated)",
  week: silkWeek ? `${usd(silkWeek.usd)} (${silkWeek.name})` : "—",
  fortnight: silkFortnight ? `${usd(silkFortnight.usd)} (${silkFortnight.name})` : "—",
  data: `${SILK_GB[0]}–${SILK_GB[SILK_GB.length - 1]} GB plans;${SILKROAM_PLANS.japanDaily.name}, ${usd(SILKROAM_PLANS.japanDaily.usdPerDay)} a day`,
  number: "No — data only",
  tethering: "Allowed",
  multi: `Same store sells China + Hong Kong + Macao, Korea and Japan + Korea eSIMs; China plans route via Hong Kong / Singapore, so no VPN app is needed, SilkRoam says (not its ${SILKROAM_PLANS.chinaLocal.map((p) => p.split(" (")[0]).join(" or ")} China plans)`,
  cta: { kind: "silkroam" },
};

const compareRows: CompareRow[] = [
  {
    provider: "Simbye",
    verdict: "Best eSIM for Japan for most trips — lowest Japan-only price at 7 and 15 days",
    network: getProvider("simbye").network,
    week: providerTripLabel("simbye", 7),
    fortnight: providerTripLabel("simbye", 15),
    data: `${fixedRange("simbye")}; unlimited ${planLabel(SIMBYE_UNLIMITED)}, 2 GB/day full speed, then 1 Mbps`,
    number: "No — data only",
    tethering: "Allowed",
    multi: "Japan only",
    cta: { kind: "provider", esimId: "simbye" as EsimProviderId, label: "Get Simbye eSIM →" },
  },
  {
    provider: klookEsim.name,
    verdict: "Already booking tickets on Klook",
    network: klookEsim.specNetwork,
    week: "Not quoted — Klook prices change by date",
    fortnight: "Not quoted — Klook prices change by date",
    data: "500 MB–50 GB tiers; unlimited tier 10 GB/day at high speed, then 128 kbps",
    number: klookEsim.specPhoneNumber,
    tethering: klookEsim.specTethering,
    multi: "Japan only",
    cta: { kind: "klook" },
  },
  {
    provider: "Airalo",
    verdict: "Unlimited with no tethering limit",
    network: "SoftBank (primary), KDDI, Rakuten Mobile (read 19 Dec 2026)",
    week: providerTripLabel("airalo", 7),
    fortnight: providerTripLabel("airalo", 15),
    data: `${fixedRange("airalo")}; unlimited ${planLabel(AIRALO_UNLIMITED)}, 3 GB/day full speed, then 1 Mbps`,
    number: "No — data only",
    tethering: "No limit stated on its unlimited plans",
    multi: "Japan only; Airalo sells Asialink (18 places including China) as a separate eSIM",
    cta: { kind: "provider", esimId: "airalo" as EsimProviderId, label: "Get Airalo eSIM →" },
  },
  {
    provider: "eSIM Go (Breeze)",
    verdict: "Largest allowances (100 GB, 200 GB)",
    network: "NTT Docomo, KDDI, Rakuten Mobile, SoftBank",
    week: providerTripLabel("esimgo", 7),
    fortnight: providerTripLabel("esimgo", 15),
    data: `${fixedRange("esimgo")}; Premium Unlimited ${planLabel(ESIMGO_UNLIMITED)}; full speed to 30 GB over 5 days, 60 GB over 10, 90 GB over 15`,
    number: "No — data only",
    tethering: "On every plan",
    multi: "Japan only",
    cta: { kind: "provider", esimId: "esimgo" as EsimProviderId, label: "Get eSIM Go →" },
  },
  {
    provider: "Sakura Mobile",
    verdict: "The only one with a Japanese phone number",
    network: "docomo 5G (3 GB/day plans); au 5G (Unlimited and Voice + Data)",
    week: providerTripLabel("sakura", 7),
    fortnight: providerTripLabel("sakura", 15),
    data: "3 GB a day (docomo 5G), or unlimited on au 5G with no daily speed cap on the phone",
    number: "Yes — Voice + Data eSIM, in-person ID check in Japan",
    tethering: "Yes; on Unlimited, capped by plan length (2 GB on 1–3 day plans)",
    multi: "Japan only",
    cta: { kind: "provider", esimId: "sakura" as EsimProviderId, label: "Get Sakura Mobile →" },
  },
  {
    provider: "Holafly",
    verdict: "Unlimited only — no link from this site",
    network: "KDDI / SoftBank",
    week: providerTripLabel("holafly", 7),
    fortnight: providerTripLabel("holafly", 15),
    data: `Unlimited only, from ${unlimitedFromLabel("holafly")}`,
    number: "No — data only",
    tethering: "1 GB of shareable data a day",
    multi: "Japan only",
    cta: { kind: "holafly" },
  },
  // A47 (11 Dec 2026): Japan Wireless eSIM in the main table, after the six existing Japan-only
  // rows so rows 1 and 2 keep their place. Figures from japan-wireless.com/esim/choosePlan,
  // re-read 11 Dec 2026 (lib/japan-wireless.ts); same 7/15-day rule as the other rows.
  {
    provider: "Japan Wireless eSIM",
    // A47c: label as answered to Japan Wireless.
    verdict: "Best for unlimited 5G",
    network: "KDDI 5G (5G plans); NTT Docomo 4G LTE (4G plans)",
    week: jwEsimTripLabel(7),
    fortnight: jwEsimTripLabel(15),
    // 4G LTE fixed plans on the page run 1–50 GB (read 11 Dec); lib keeps only the ones the 7/15-day columns can use.
    data: `4G LTE 1–${Math.max(...JW_ESIM_4G_FIXED.map((p) => p.gb))} GB plans; 5G Unlimited from ${jwEsimLabel(JW_ESIM_5G_UNLIMITED[0])} for ${JW_ESIM_5G_UNLIMITED[0].days} days, no daily cutoff (fair-usage policy for extreme use); 4G LTE Unlimited 3 GB/day, then 256 kbps`,
    number: "No — data only",
    tethering: "Yes; on 5G Unlimited, 1 GB a day at high speed",
    multi: "Japan only",
    cta: { kind: "japanwireless" },
  },
  SILKROAM_ROW,
];

const USE_CASE_CTA: Partial<Record<EsimProviderId, string>> = {
  simbye: "Get Simbye eSIM →",
  airalo: "Get Airalo eSIM →",
  sakura: "Get Sakura Mobile →",
};

/** Five ways readers describe their trip, each with the one to buy (task R02, 14 Nov 2026). */
const useCaseRows = [
  {
    use: "Short trip (up to 10 days)",
    pick: "Simbye",
    why: () => `${planLabel(SHORT_TRIP_PLAN)} — a gigabyte a day for ten days, tethering allowed.`,
    esimId: "simbye" as EsimProviderId,
  },
  {
    use: "Long stay (a month or more)",
    pick: "Simbye for data; Sakura Mobile with a number",
    why: () =>
      `${planLabel(cheapestAtLeastGb("simbye", 50))} on Simbye for data only; Sakura Mobile's Voice + Data eSIM runs to 90 days with up to 480 call minutes.`,
    esimId: "simbye" as EsimProviderId,
  },
  {
    use: "You need a Japanese phone number",
    pick: "Sakura Mobile Voice + Data",
    why: () => "The only plan of the seven with a Japanese number; in-person ID check in Japan before use.",
    esimId: "sakura" as EsimProviderId,
  },
  {
    use: "Family or group",
    pick: "One eSIM each, or Airalo unlimited as a shared hotspot",
    why: () =>
      `Airalo states no limit on tethering on its unlimited plans — ${planLabel(AIRALO_UNLIMITED)}. Holafly caps the hotspot at 1 GB a day.`,
    esimId: "airalo" as EsimProviderId,
  },
  {
    use: "iPhone",
    pick: "Any of them — Simbye on price",
    why: () =>
      "All seven install as a standard eSIM profile on iPhone XS or later; the handset must be carrier-unlocked.",
    esimId: "simbye" as EsimProviderId,
  },
];

/**
 * What "unlimited" means on each plan, and whether the allowance covers a hotspot.
 * No plan on sale for Japan is unlimited at full speed indefinitely; the figures below
 * are each provider's own published threshold and each provider's own wording for what
 * happens after it.
 */
const unlimitedRows = [
  {
    plan: "Simbye Unlimited",
    full: "2 GB per day",
    after: "“Then unlimited at 1 Mbps”, per its price feed",
    hotspot: "“Allowed — for a laptop, tablet or a travel companion”",
    checked: SIMBYE_SPECS_CHECKED_AT,
  },
  {
    plan: "Airalo Unlimited (Japan)",
    full: "3 GB per day",
    after: "1 Mbps “for the rest of that day”; the allowance “resets every 24 hours, counted from the time you activated your eSIM”",
    hotspot: "“No limit on tethering or the number of devices you connect”",
    checked: SPECS_CHECKED,
  },
  {
    plan: "eSIM Go Premium Unlimited",
    full: "30 GB over 5 days, 60 GB over 10, 90 GB over 15",
    after: "“Your data speed will be reduced (but is still suitable for streaming 720p video)”",
    hotspot: "“Tethering on every plan”, at no extra charge",
    checked: SPECS_CHECKED,
  },
  {
    plan: "Sakura Mobile Unlimited (au 5G)",
    full: "Unlimited on the device itself",
    after: "“Truly unlimited 5G, no daily speed cap”",
    hotspot: "“Capped at 30 GB or less, depending on plan length”",
    checked: GUIDE_CHECKED_AT,
  },
  {
    plan: "Sakura Mobile 3 GB/day (Docomo 5G)",
    full: "3 GB per day",
    after: "Reduced for the rest of the day. Its page gives both 256 kbps and 200 Kbps",
    hotspot: "Available, no specific cap stated",
    checked: GUIDE_CHECKED_AT,
  },
  {
    plan: "Holafly Unlimited",
    full: "No daily threshold published",
    after: "A “Fair Usage Policy” applied for no more than one day at a time, then the original speed returns",
    hotspot: "1 GB of shareable data per day",
    checked: GUIDE_CHECKED_AT,
  },
  {
    // R08: read on cellulardata.ubigi.com (japan-unlimited-8-days / -15-days) on 6 Dec 2026.
    plan: "Ubigi Unlimited",
    full: "5 GB a day on the 8-day plan; 30 GB in total on the 15-day plan",
    after: "“Optimized to 2 Mbps” under its Fair Use Policy",
    hotspot: "“Data sharing allowed”",
    checked: "6 Dec 2026",
  },
  {
    plan: `${klookEsim.name} — unlimited tier`,
    full: "10 GB per day",
    after: "128 kbps after the daily 10 GB, per the listing",
    hotspot: "Supported",
    checked: klookEsim.specsCheckedAt,
  },
  {
    // A46b: read on japan-wireless.com/esim/choosePlan on 10 Dec 2026 (lib/japan-wireless.ts).
    plan: "Japan Wireless eSIM 5G Unlimited (KDDI)",
    full: "No daily cap (“no daily 3GB cutoff”)",
    after: "“Extremely heavy usage may be subject to temporary speed management under the Fair Usage Policy”",
    hotspot: "1 GB a day at high speed (7 GB on a 7-day plan), then slower",
    checked: "10 Dec 2026",
  },
];

/**
 * When the clock starts, and when a refund is still possible. This is the part people
 * get wrong: installing early is right on one provider and expensive on another,
 * because one starts the validity period on install and the others on first connection
 * in Japan.
 */
const timingRows = [
  {
    provider: "Simbye",
    starts: "“Your plan only starts counting when the eSIM first connects at your destination.”",
    install: "Yes — its Japan page says to install over Wi-Fi before you fly",
    refund:
      "Full refund if never installed or activated and no data used, requested within 30 days of purchase; see its refund policy",
    checked: SIMBYE_SPECS_CHECKED_AT,
  },
  {
    provider: "Airalo",
    starts:
      "“The validity period of your eSIM package starts when one of the following happens: When you connect to a supported network in its coverage area or When you install your eSIM.” Most packages start on the network connection — the package's own Validity Policy says which.",
    install: "Safe to install at home for most packages; check the package's Validity Policy first",
    refund: "A refund request can be raised from the Airalo account; expired or fully used eSIMs are not eligible",
    checked: SPECS_CHECKED,
  },
  {
    provider: "eSIM Go (Breeze)",
    starts: "“Plan validity starts on first data use in Japan, not at purchase.”",
    install: "“Install before you fly.”",
    refund:
      "“If you haven't used any data, you're entitled to a full refund — no questions asked,” processed within 3 business days",
    checked: SPECS_CHECKED,
  },
  {
    provider: "Sakura Mobile",
    starts:
      "Unlimited data-only: “the usage period starts once you arrive to Japan”. 3 GB/day data: “usage period starts once you install the eSIM”. Voice + Data: after arrival and the in-person ID check.",
    install: "Install on arrival for the 3 GB/day plans — installing at home starts the clock",
    refund: "No refund terms published on the page read",
    checked: SPECS_CHECKED,
  },
  {
    provider: klookEsim.name,
    starts: `Sold as a QR-code voucher (“${klookEsim.listingTitle}”); no start rule stated in the listing data available`,
    install: "Not stated — check the listing",
    refund: "Not stated — check the listing",
    checked: klookEsim.specsCheckedAt,
  },
];

const SIMBYE_PLANS = allEsimPlans.filter((p) => p.providerId === "simbye" && !p.unlimited);

/**
 * The first five go into FAQPage — since 6 Dec 2026 (R08) the four questions that task set plus
 * the 10 GB price, each also a question heading or table on the page. The rest stay visible only.
 */
const FAQ_SCHEMA_COUNT = 5;

const faqItems = [
  {
    q: "What is the best eSIM for Japan in 2026?",
    a: `For most trips, Simbye: ${planLabel(tenGbWeek("simbye"))} is the lowest 10 GB price for a 7-day trip of the seven providers compared here (prices checked ${pricesCheckedAt}), on NTT docomo, KDDI/au, SoftBank and Rakuten Mobile with tethering allowed. For unlimited data over 10 days the lowest is ${SIX_UNL[0].name} at ${planLabel(SIX_UNL[0].plan)}. If you need a Japanese phone number, the only choice is Sakura Mobile's Voice + Data eSIM, ${SAKURA_VOICE_10D} for 10 days (tax incl., checked ${SAKURA_VOICE_CHECKED}).`,
  },
  {
    q: "Which network do Japan eSIMs use (docomo, au, SoftBank)?",
    a: "Simbye rides all four carriers (NTT docomo, KDDI/au, SoftBank, Rakuten Mobile) and picks one automatically; Airalo lists SoftBank first with KDDI and Rakuten Mobile; Holafly rides KDDI and SoftBank; Japan Wireless rides KDDI on 5G and docomo on 4G LTE; Sakura Mobile rides docomo on its 3 GB/day plans and au on Unlimited and Voice + Data (read 19 Dec 2026). For a tourist route it makes no practical difference: docomo, au (KDDI) and SoftBank all cover Tokyo, Kyoto, Osaka, Hiroshima and the shinkansen corridor. Away from them, a plan that rides docomo or picks among several carriers is the safer choice — Simbye and eSIM Go name four Japanese carriers and pick one automatically, Ubigi names KDDI, NTT docomo and SoftBank, Sakura Mobile's 3 GB/day plans run on docomo 5G. None of these providers publishes a coverage percentage on the pages read.",
  },
  {
    q: "Which Japan eSIM is unlimited with no daily cap?",
    a: `Japan Wireless eSIM 5G Unlimited (KDDI, ${jwEsimLabel(jwEsim5g(7))} for 7 days, "throttle-free in normal use") and Sakura Mobile's au 5G Unlimited ("no daily limit"; hotspot capped by plan length) have no daily speed cap on the phone, read 19 Dec 2026. The others are unlimited in data, not in speed. Simbye gives 2 GB a day at full speed, then 1 Mbps; Airalo 3 GB a day, then 1 Mbps until the 24-hour reset; Ubigi 5 GB a day on its 8-day plan (30 GB in total on the 15-day plan), then 2 Mbps; eSIM Go's Premium Unlimited 60 GB over 10 days, then a reduced speed; the Klook listing 10 GB a day, then 128 kbps. Sakura Mobile's au 5G Unlimited states no daily speed cap on the phone but caps the hotspot by plan length. Ubigi read ${SAKURA_VOICE_CHECKED}; the others on the dates in the table on this page.`,
  },
  {
    q: "Do you need a Japanese phone number?",
    a: `Not for a normal trip: maps, LINE, WhatsApp and FaceTime run on a data-only eSIM, and your home SIM can stay on for bank codes. If you do need one, Sakura Mobile's Voice + Data eSIM is the only one of the seven compared here: ${SAKURA_VOICE_7D} for 7 days or ${SAKURA_VOICE_10D} for 10 (tax incl., checked ${SAKURA_VOICE_CHECKED}), au (KDDI) 5G, 3 GB a day, up to 120 call minutes on 1–10 day plans, and an in-person ID check in Japan. Simbye, Airalo, eSIM Go, Holafly, Ubigi and the Klook listing are data only.`,
  },
  {
    q: "How much is a 10 GB eSIM for Japan for a week?",
    a: `${SIX_WEEK.map((r) => `${r.name} ${planLabel(r.plan)}`).join(", ")}, cheapest first (prices from each provider's own site, checked ${pricesCheckedAt}; Ubigi ${SAKURA_VOICE_CHECKED}). Sakura Mobile's figure is its 3 GB-a-day plan, counted as 3 GB × 7 days; Holafly sells unlimited only. Klook eSIM's per-plan price changes by date, so open the listing for yours.`,
  },
];

/**
 * One Klook eSIM slot, for the two places on this page where a reader has just been
 * handed a decision — the pick-by-itinerary table and the days-to-GB table. Klook's
 * eSIM band is the highest on the site, and its listing is the one a reader already
 * booking tickets there can add without a second account; what it cannot do is quote a
 * price here, because the product page answers automated reads with HTTP 403.
 */
function KlookEsimSlot({ why }: { why: string }) {
  return (
    <div className={styles.pickTarget} style={{ marginTop: "1.25rem", flexWrap: "wrap", gap: "0.6rem" }}>
      <span className={styles.pickTargetLabel}>Also on Klook:</span>
      <span>
        {why}{" "}
        <KlookLink
          href={klookEsim.url}
          target="_blank"
          rel="sponsored nofollow noopener"
          style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}
        >
          {klookEsim.ctaLabel}
        </KlookLink>
      </span>
    </div>
  );
}

/**
 * The button in a comparison-table row. Same links and rel values as the pick cards: Simbye
 * and the Holafly→Airalo alternative are sponsored, the other provider links nofollow, Klook
 * through KlookLink.
 */
function CompareCtaLink({ cta }: { cta: CompareCta }) {
  if (cta.kind === "japanwireless") {
    return (
      <>
      <a href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL} data-placement="best-esim-compare-jw">
        Check plans
      </a>
      <JwCouponNote product="esim" inline />
      </>
    );
  }
  if (cta.kind === "silkroam") {
    return (
      <a href={SILKROAM_URLS.japan} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
        Get SilkRoam →
      </a>
    );
  }
  if (cta.kind === "klook") {
    return (
      <KlookLink href={klookEsim.url} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
        {klookEsim.ctaLabel}
      </KlookLink>
    );
  }
  const esimId = cta.kind === "holafly" ? HOLAFLY_ALT.esimId : cta.esimId;
  const label = cta.kind === "holafly" ? HOLAFLY_ALT.ctaLabel : cta.label;
  const url = getProvider(esimId).affiliateUrl;
  if (url === "#") {
    return (
      <Link href={PLANS_HREF} className={styles.tdLink}>
        {label}
      </Link>
    );
  }
  return (
    <a
      href={url}
      className={styles.tdLink}
      target="_blank"
      rel={cta.kind === "holafly" || esimId === "simbye" ? "sponsored nofollow noopener" : "noopener noreferrer nofollow"}
    >
      {label}
    </a>
  );
}

export const getStaticProps = () => ({ props: { updated: pageUpdated("/guides/esim/best-esim-japan") } });

export default function BestEsimJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://www.japan-travel-kit.com/guides/esim/best-esim-japan" />
        {hreflangLinks("/guides/esim/best-esim-japan")}
        <meta property="og:title" content={OG_TITLE} />
        <meta property="og:url" content="https://www.japan-travel-kit.com/guides/esim/best-esim-japan" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={OG_TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.slice(0, FAQ_SCHEMA_COUNT).map((item) => ({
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
              route: "/guides/esim/best-esim-japan",
              headline: TITLE,
              updated,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: "/guides/esim/best-esim-japan",
              name: "Simbye Japan eSIM",
              description: "Data-only Japan eSIM on NTT docomo, KDDI/au, SoftBank and Rakuten Mobile, our pick for most trips.",
              brand: "Simbye",
              currency: "USD",
              lowPrice: Math.min(...SIMBYE_PLANS.map((p) => p.priceUsd)),
              highPrice: Math.max(...SIMBYE_PLANS.map((p) => p.priceUsd)),
              offerCount: SIMBYE_PLANS.length,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: itemListJsonLd({
              route: "/guides/esim/best-esim-japan",
              name: "Best eSIM for Japan, by need",
              description: "Which Japan eSIM to buy for each kind of trip.",
              items: pickRows.map(({ id, seller }) => ({
                href: pickSellerHref[seller],
                title: esimPicksCopy.en.rows[id].need,
              })),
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
                { "@type": "ListItem", position: 3, name: "eSIM & SIM Cards", item: "https://www.japan-travel-kit.com/guides/esim" },
                { "@type": "ListItem", position: 4, name: "Best eSIM for Japan", item: "https://www.japan-travel-kit.com/guides/esim/best-esim-japan" },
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
          <Link href="/guides/esim" className={styles.breadLink}>eSIM</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Best eSIM Japan</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
            Prices checked {pricesCheckedAt}
          </p>
          <h1 className={styles.heroTitle}>
            Best eSIM for Japan 2026: <br />7 Plans Compared by Price &amp; Network
          </h1>
          <p className={styles.heroSubtitle}>
            Seven Japan eSIMs priced at the same size — 10 GB for 7 days and unlimited for 10 days — with
            the network, what &ldquo;unlimited&rdquo; slows to, tethering and phone number beside each price.
          </p>
          <div className={styles.heroBadges}>
            {["Prices checked daily", "7 Providers Compared", "Independent Review"].map((t) => (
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
            <strong>Affiliate disclosure:</strong> Some links below are affiliate links.
            We may earn a small commission if you buy through them, at no extra cost to you.
            This doesn&apos;t affect our rankings or reviews.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* The one conclusion box (A31), then the answer by use with each price and date. */}
        <EsimVerdictBox route="/guides/esim/best-esim-japan" />

        {/* R06: the answer in numbers first, then the six plans at the same size right under it. */}
        <section className={styles.bodySection} style={{ marginBottom: "1.5rem" }}>
          <p className={styles.bodyText}>
            The best eSIM for Japan on price is <strong>{SIX_WEEK[0].name}</strong>:{" "}
            <strong>{formatUsd(SIX_WEEK[0].plan.priceUsd)}</strong> buys 10 GB lasting at least 7 days (
            {SIX_WEEK[0].plan.name}), the lowest of the seven eSIMs compared here, against{" "}
            {formatUsd(SIX_WEEK[1].plan.priceUsd)} on {SIX_WEEK[1].name} and {formatUsd(SIX_WEEK[2].plan.priceUsd)} on{" "}
            {SIX_WEEK[2].name}. For unlimited data over 10 days the lowest is{" "}
            <strong>{SIX_UNL[0].name} at {formatUsd(SIX_UNL[0].plan.priceUsd)}</strong> ({SIX_UNL[0].plan.name}; {SIX_COMPARE_COPY.en.throttle[SIX_UNL[0].id].replace(/^./, (c) => c.toLowerCase())}),
            and for a Japanese phone number <strong>Sakura Mobile&apos;s Voice + Data eSIM</strong> is the only one of the
            seven, at <strong>{SAKURA_VOICE_10D} for 10 days</strong> (tax incl.). Prices as of {pricesCheckedAt};
            Sakura Mobile&apos;s voice price and Ubigi read on their own sites on {SAKURA_VOICE_CHECKED}.
          </p>
        </section>

        <EsimSixCompare
          pageTag="best-esim-japan"
          heading="What is the best eSIM for Japan in 2026?"
          intro={`${SIX_WEEK[0].name} for most trips — the lowest 10 GB / 7-day price of the seven at ${formatUsd(SIX_WEEK[0].plan.priceUsd)}; ${SIX_UNL[0].name} for the lowest 10-day unlimited price (${formatUsd(SIX_UNL[0].plan.priceUsd)}); Sakura Mobile if you need a Japanese number. The seven side by side, conclusion in the first row:`}
        />

        {/* R05 (19 Dec 2026): the five things the pages above this one compare, conclusion row first,
            every cell read on the provider's own site on AXES_CHECKED unless the cell says otherwise. */}
        <section className={styles.comparisonSection} data-placement="best-esim-axes">
          <span className={styles.sectionLabel}>How to choose</span>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.25rem" }}>
            The five things to compare: network, daily cap, tethering, phone number, price per GB
          </h3>
          <p className={styles.bodyText}>
            Pick by the one line that matters to you: price per GB for most trips (Simbye), no daily speed cap for heavy
            use (Japan Wireless 5G Unlimited or Sakura Mobile Unlimited), and a Japanese number only on Sakura
            Mobile&apos;s Voice + Data eSIM.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["eSIM", "Network in Japan", "Full speed per day, then", "Tethering", "Japanese phone number", "Price per GB (10 GB+ plan)", "Unlimited, 7 days"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}><strong>Conclusion</strong></td>
                    <td><strong>Four carriers, picked automatically: Simbye</strong></td>
                    <td><strong>No daily cap: Japan Wireless 5G, Sakura Unlimited</strong></td>
                    <td><strong>Hotspot on every plan here; capped on Holafly, JW, Sakura Unlimited</strong></td>
                    <td><strong>Only Sakura Mobile Voice + Data</strong></td>
                    <td><strong>Lowest: Simbye {perGbLabel(AXES_SIMBYE_10)}</strong></td>
                    <td><strong>Lowest: Simbye {planLabel(SIMBYE_UNLIMITED)}</strong></td>
                  </tr>
                  {axesRows.map((r) => (
                    <tr key={r.name}>
                      <td className={styles.tdProvider} style={{ minWidth: "130px" }}>{r.name}</td>
                      <td className={styles.tdNetwork} style={{ minWidth: "170px" }}>{r.network}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "190px" }}>{r.cap}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "170px" }}>{r.tether}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "150px" }}>{r.number}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "170px" }}>{r.perGb}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "150px" }}>{r.unl}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {AXES_CHECKED} (networks, daily caps, tethering and phone numbers on each provider&apos;s own
            page; prices from data/esim-prices.json, re-read daily, latest {(latestCheckedAt() ?? "").slice(0, 10)};
            Japan Wireless prices on its plan page). Price per GB is the plan price divided by its gigabytes (Sakura
            Mobile&apos;s 3 GB/day plan counted as 3 GB × 7 days). Airalo&apos;s tethering line is from its fair-use
            policy read {SPECS_CHECKED}; the Klook row is from its listing data of {klookEsim.specsCheckedAt} and
            carries no price because Klook prices change by date. Official pages:
            https://simbye.com/products/esim-japan · https://www.japan-wireless.com/esim/choosePlan ·
            https://www.airalo.com/japan-esim · https://www.sakuramobile.jp/travel/esim/ ·
            https://esim.holafly.com/esim-japan/
          </p>
        </section>

        <EsimPriceCtas placement="best-esim-axes-ctas" lead="Best eSIM for Japan 2026 — buy the one that fits:" />

        <section className={styles.bodySection}>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.25rem" }}>Best for: the short answer by trip</h3>
          <ul className={styles.bodyText} style={{ paddingLeft: "1.2rem" }}>
            <li>
              <strong>Cheapest:</strong> Simbye — <strong>{planLabel(SHORT_TRIP_PLAN)}</strong>, {perGbLabel(SHORT_TRIP_PLAN)},
              on docomo, au, SoftBank and Rakuten Mobile with tethering allowed; code {SIMBYE_DISCOUNT_CODE} takes{" "}
              {SIMBYE_DISCOUNT_PERCENT}% off (
              <Link href="/guides/esim/simbye-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>Simbye review and discount code</Link>).
            </li>
            <li>
              <strong>Unlimited with no daily cap:</strong> Japan Wireless eSIM 5G Unlimited on KDDI,{" "}
              {jwEsimLabel(jwEsim5g(7))} for 7 days, &ldquo;throttle-free in normal use&rdquo;; the lowest unlimited
              price is Simbye&apos;s {planLabel(SIMBYE_UNLIMITED)}, but it slows to 1 Mbps after 2 GB a day.
            </li>
            <li>
              <strong>Long stay (a month or more):</strong> Simbye&apos;s{" "}
              <strong>{planLabel(cheapestAtLeastGb("simbye", 50))}</strong> for data only; Sakura Mobile&apos;s Voice +
              Data eSIM runs up to 90 days with 480 call minutes on a 61–90 day plan.
            </li>
            <li>
              <strong>Family or group:</strong> one eSIM per phone is cheapest — four Simbye{" "}
              {SHORT_TRIP_PLAN?.name ?? "10 GB"} plans are {SHORT_TRIP_PLAN ? formatUsd(SHORT_TRIP_PLAN.priceUsd * 4) : "—"} at
              list price; Sakura Mobile takes 10% off when you buy two or more eSIMs (sakuramobile.jp, {AXES_CHECKED}).
              Sharing one phone&apos;s hotspot is capped on Japan Wireless (1 GB a day) and Holafly (1 GB a day).
            </li>
            <li>
              <strong>With a Japanese phone number:</strong> Sakura Mobile Voice + Data eSIM, {SAKURA_VOICE_7D} for 7 days
              or {SAKURA_VOICE_10D} for 10 (tax incl., read {SAKURA_VOICE_CHECKED}), au 5G, 3 GB a day, in-person ID check
              in Japan.{" "}
              <CompareCtaLink cta={{ kind: "provider", esimId: "sakura" as EsimProviderId, label: "Get Sakura Mobile →" }} />
            </li>
          </ul>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.25rem", marginTop: "1.5rem" }}>What changed in 2026</h3>
          <ul className={styles.bodyText} style={{ paddingLeft: "1.2rem" }}>
            <li>
              Sakura Mobile added a Voice + Data eSIM, marked &ldquo;NEW&rdquo; on its travel eSIM page: a Japanese
              number with calls and SMS for stays of up to 90 days (sakuramobile.jp/travel/esim, read {AXES_CHECKED}).
            </li>
            <li>
              Japan Wireless eSIM&apos;s 5G Unlimited 7-day plan is US$28.28 on its plan page, down from US$35.35 when this
              site read it on 11 Nov 2026 (japan-wireless.com/esim/choosePlan, read {AXES_CHECKED}).
            </li>
            <li>
              Airalo&apos;s Japan eSIM now names KDDI and Rakuten Mobile beside SoftBank in its network list (on 1 Nov 2026
              the page showed SoftBank &ldquo;+2 others&rdquo;), and states full speed for the first 3 GB a day
              &ldquo;up to 20 Mbps&rdquo;, then 1 Mbps (airalo.com/japan-esim, read {AXES_CHECKED}).
            </li>
          </ul>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Prices read off each provider&apos;s own site on {pricesCheckedAt} by the job that re-reads them
            daily. Sakura Mobile and Holafly phone-number, network and hotspot terms read on{" "}
            {COMPARE_CHECKED_ISO}; the other providers&apos; networks, fair-use thresholds and refund rules on{" "}
            {SPECS_CHECKED} (Simbye: {SIMBYE_SPECS_CHECKED_AT}); the Klook rows are from its own listing data
            of {klookEsim.specsCheckedAt}, and Klook prices change by date, so open the listing for yours.
            Deciding where to buy rather than which plan — the eSIM and the rest of the trip? Our{" "}
            <Link href="/guides/attractions/klook-vs-kkday-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Klook vs KKday
            </Link>{" "}
            comparison sets the two platforms&apos; fees, refunds and payment currency side by side.
          </p>
          <p className={styles.bodyText}>
            Searched Airalo by name? The{" "}
            <Link href="/guides/esim/airalo-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
              Airalo Japan eSIM review
            </Link>{" "}
            answers whether Airalo is good for Japan, which Airalo eSIM to buy (Moshi Moshi or Asialink), and its 7- and
            14-day prices against Simbye, Japan Wireless eSIM and Klook eSIM.
          </p>
        </section>


        {/* Japan eSIM comparison — the conclusion in the first row, a button on every row. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Japan eSIM comparison</span>
          <h2 className={styles.sectionTitle}>How much is a Japan eSIM for a 7-day or 15-day trip?</h2>
          <p className={styles.bodyText}>
            At a gigabyte a day, Simbye is the lowest of the seven Japan-only eSIMs at both lengths:{" "}
            {providerTripLabel("simbye", 7)} for 7 days and {providerTripLabel("simbye", 15)} for 15. The next six
            rows are there for one reason each — a Klook basket, unrestricted tethering, very large allowances, a
            Japanese number, unlimited only, or unlimited 5G with no daily cutoff. The last row, SilkRoam, is for a trip that goes on to China or Korea:
            its Japan plans are {SILKROAM_ROW.week} and {SILKROAM_ROW.fortnight} at list price, and the same store
            sells the China and Korea eSIMs, with {SILKROAM_DISCOUNT} through our link.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["eSIM", "Pick it for", "7-day trip (7 GB)", "15-day trip (15 GB)", "Data", "Network (docomo / SoftBank / KDDI)", "Japanese phone number", "Tethering", "Other countries / China without VPN", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider} style={{ minWidth: "120px" }}>{row.provider}</td>
                      <td className={styles.tdBestFor} style={{ minWidth: "160px" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "140px" }}>{row.week}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "140px" }}>{row.fortnight}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.data}</td>
                      <td className={styles.tdNetwork} style={{ minWidth: "170px" }}>{row.network}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "150px" }}>{row.number}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "150px" }}>{row.tethering}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "220px" }}>{row.multi}</td>
                      <td>
                        <CompareCtaLink cta={row.cta} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {(latestCheckedAt() ?? "").slice(0, 10)} (prices); {COMPARE_CHECKED_ISO} (Sakura Mobile
            and Holafly terms). The 7-day and 15-day columns are the cheapest plan from that provider lasting at least
            that long with a gigabyte a day (daily-capped plans counted as cap × days). Official pages:
            https://simbye.com/products/esim-japan · https://www.airalo.com/japan-esim ·
            https://breezesim.com/products/esim-japan · https://www.sakuramobile.jp/travel/esim/ ·
            https://esim.holafly.com/esim-japan/ · the Klook listing &ldquo;{klookEsim.listingTitle}&rdquo;. Holafly runs
            no affiliate programme this site can join, so its row links to Airalo&apos;s unlimited plans instead; its
            price by day, networks and hotspot limit are in the{" "}
            <Link href="/guides/esim/holafly-japan-review" className={tools.inlineLink}>Holafly Japan review</Link>.
            SilkRoam&apos;s figures are US-dollar list prices in the plan data of its store pages
            (silkroamesim.com/en/store/japan, china-mainland and greater-china), read {SILKROAM_CHECKED_AT}, before
            the reader discount; its China routing is SilkRoam&apos;s own statement, not our test. Japan
            Wireless&apos;s figures are the US-dollar prices on https://www.japan-wireless.com/esim/choosePlan, read{" "}
            {JW_ESIM_RECHECKED}; its 5G Unlimited terms are in our{" "}
            <Link href="/guides/esim/japan-wireless-esim-review" className={tools.inlineLink}>Japan Wireless eSIM review</Link>.
            Plans by country:{" "}
            <Link href="/guides/esim/japan-china-esim" className={tools.inlineLink}>eSIM for Japan and China</Link>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-muted)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem" }}>
            <span className={tools.liveBadge}><span className={tools.liveDot} /> Prices checked daily</span>
            <span>
              This page answers which one to pick. For the same plans in price order, see the{" "}
              <Link href="/guides/esim/cheapest-esim-japan" className={tools.inlineLink}>cheapest eSIM for Japan, ranked by price and cost per GB</Link>;
              for the price per GB and per day, the{" "}
              <Link href="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>how much an eSIM costs in Japan</Link>{" "}
              page (nine more providers included); for what travellers recommend, the{" "}
              <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>best eSIM for Japan Reddit</Link> page; and for every
              eSIM and SIM guide on this site, the{" "}
              <Link href="/guides/esim" className={tools.inlineLink}>Japan eSIM guide</Link>; for buying, installing and switching one on, the 5 steps in{" "}
              <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to get an eSIM in Japan</Link>.
            </span>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            Only Sakura Mobile sells a voice plan or a physical SIM — the other four are
            data-only eSIMs. If you need a Japanese phone number, or your handset cannot take an
            eSIM at all, that narrows the choice to one before price enters into it — prices, plans and who
            should skip it are in our{" "}
            <Link href="/guides/esim/sakura-mobile-review" className={tools.inlineLink}>
              Sakura Mobile review
            </Link>
            . The{" "}
            <Link href="/guides/esim/sakura-mobile-review" className={tools.inlineLink}>
              Sakura Mobile eSIM
            </Link>{" "}
            itself comes as 3 GB/day on docomo (¥4,620 for 7 days) or Unlimited on au (¥5,775), tax included
            (sakuramobile.jp, 12 Dec 2026). See{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" className={tools.inlineLink}>
              SIM card vs eSIM for Japan →
            </Link>
          </p>
        </section>


        {/* Q: Which eSIM is best for Japan? — the use-case table, then the pick-by-itinerary table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>How to choose</span>
          <h2 className={styles.sectionTitle}>Which eSIM should you buy for Japan?</h2>
          <p className={styles.bodyText}>
            Simbye for most trips, because it has the lowest 10 GB / 7-day price of the seven; Klook eSIM if your
            tickets are already in a Klook basket; Sakura Mobile if you need a Japanese phone number; Airalo if a
            laptop or a family shares one unlimited hotspot.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>Pick by use:</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Your use</th>
                    <th>Pick</th>
                    <th>Why</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {useCaseRows.map((row) => (
                    <tr key={row.use}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{row.use}</td>
                      <td className={styles.tdBestFor} style={{ minWidth: "170px" }}>{row.pick}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "260px" }}>{row.why()}</td>
                      <td>
                        <CompareCtaLink cta={{ kind: "provider", esimId: row.esimId, label: USE_CASE_CTA[row.esimId] ?? "See plans →" }} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {(latestCheckedAt() ?? "").slice(0, 10)} (prices); Sakura Mobile call minutes and
            Holafly hotspot on {COMPARE_CHECKED_ISO}, sakuramobile.jp/travel/esim and esim.holafly.com/esim-japan.
            For the best eSIM for Japan on iPhone, with the iOS setup steps (before you fly, after you land), see{" "}
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>Japan eSIM for iPhone</Link>; for
            groups, <Link href="/guides/esim/japan-esim-family-group" className={tools.inlineLink}>eSIMs for families and groups</Link>.
          </p>
        </section>

        <EsimUseCaseTable copy={esimPicksCopy.en} checkedLabel={pricesCheckedAt} />

        {/* The pick-by-itinerary table — the same question by the shape of the trip. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>By itinerary</span>
          <h2 className={styles.sectionTitle}>Which eSIM for which Japan itinerary?</h2>
          <p className={styles.bodyText}>
            The five ranked providers are not competing for the same trip. Simbye has the lowest list prices on
            fixed plans; eSIM Go has the largest allowances; Airalo is the one to pick for unlimited with
            unrestricted tethering; Sakura Mobile is the only route to a Japanese phone number. Find your row:
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Your trip</th>
                    <th>What to buy</th>
                    <th>Why — days, GB, carrier, price</th>
                  </tr>
                </thead>
                <tbody>
                  {itineraryPicks.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider} style={{ minWidth: "170px" }}>{row.trip}</td>
                      <td className={styles.tdBestFor} style={{ minWidth: "180px" }}>{row.pick}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "300px" }}>{row.detail()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Prices as of {pricesCheckedAt}; carrier lists, fair-use thresholds and the regional country
            counts read on each provider&apos;s own site on {SPECS_CHECKED}.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            If price is the only thing that matters, our{" "}
            <Link href="/guides/esim/cheapest-esim-japan" className={tools.inlineLink}>cheapest eSIM for Japan</Link> ranking sorts every
            plan by size and price per GB, with the cost of a 1 GB, 10 GB and unlimited plan side by side; the going rate
            across every provider checked — the median price per GB and per day — is in the{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>Japan eSIM cost</Link> tracker. For a tethered laptop or heavy streaming, the{" "}
            <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>unlimited eSIM for Japan</Link> comparison
            covers unlimited plans only — price per day, the GB a day each keeps at full speed, the speed after that limit,
            whether 20 GB is cheaper for a week, and the hotspot rules — and for
            what travellers themselves report, the{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>Reddit advice check</Link>. If your
            phone cannot take an eSIM, see{" "}
            where to buy a{" "}
            <Link href="/guides/esim/japan-airport-sim-cards#narita" className={tools.inlineLink}>Narita airport SIM card</Link> or{" "}
            <Link href="/guides/esim/japan-airport-sim-cards#haneda" className={tools.inlineLink}>Haneda airport SIM card</Link>, or{" "}
            a router — how much pocket WiFi costs per day is compared in{" "}
            <Link href="/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>pocket WiFi Japan rental prices</Link>. Travelling as
            a group of three or four? The{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={tools.inlineLink}>eSIM vs pocket WiFi in Japan</Link>{" "}
            comparison works out the cost per person for a week, eSIM each against one shared router.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Going on to China or South Korea as well? →{" "}
            <Link href="/guides/esim/japan-china-esim" className={tools.inlineLink}>eSIM for Japan and China (no VPN)</Link> ·{" "}
            <Link href="/guides/esim/japan-korea-esim" className={tools.inlineLink}>Japan and Korea eSIM</Link>
          </p>
          <KlookEsimSlot why="If the tickets and transport for this trip are already in a Klook basket, its own Japan eSIM goes on the same checkout — per-day plans on SoftBank 5G, total-data plans on IIJ (Docomo) 4G LTE, tethering allowed. It is unranked here because its US$1.05 from-price names no plan, so open it to see the current options." />
        </section>

        {/* Q: Which eSIM is best for a 2-week trip? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Two weeks</span>
          <h2 className={styles.sectionTitle}>Which eSIM is best for a 2-week trip to Japan?</h2>
          <p className={styles.bodyText}>
            <strong>{tripPlanLabel(14, 14)}</strong> is the cheapest plan on sale that covers 14 days at a
            gigabyte a day, and <strong>{tripPlanLabel(14, 7)}</strong> is enough if your use is maps,
            messaging and a few photos rather than video. Both are 30-day plans, so the validity is not the
            constraint on a two-week trip — the allowance is.
          </p>
          <p className={styles.bodyText}>
            Two alternatives are worth the extra money for specific reasons rather than in general. Sakura
            Mobile&apos;s {planLabel(allEsimPlans.find((p) => p.id === "sakura-45-gb-15-days") ?? null)}{" "}
            gives you 3 GB every morning on Docomo 5G instead of one pot of data to ration, which suits a
            fortnight that includes the mountains or the smaller islands. And if two weeks of work travel
            means a tethered laptop, {planLabel(cheapestUnlimited("esimgo", 15))} or{" "}
            {planLabel(cheapestUnlimited("airalo", 15))} buys unlimited for the same window — see the
            throttling table below for what each one slows to.
          </p>
        </section>

        {/* Q: How much data do I need in Japan? — the days-to-GB table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Sizing the plan</span>
          <h2 className={styles.sectionTitle}>How much data do I need in Japan?</h2>
          <p className={styles.bodyText}>
            Plan on <strong>0.5 GB a day</strong> for maps, messaging, a few photos and the odd timetable
            lookup, and <strong>1 GB a day</strong> once video calls, social video or music streaming are in
            the mix. That puts a 10-day trip at 5–10 GB, a fortnight at 7–14 GB and three weeks at
            10.5–21 GB — comfortably inside what the providers themselves treat as heavy use, since
            Airalo&apos;s fair-use threshold is 3 GB in a day, Sakura Mobile&apos;s daily cap is 3 GB, and the
            Klook listing&apos;s unlimited tier runs 10 GB a day at full speed.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Trip length</th>
                    <th>At 0.5 GB/day</th>
                    <th>At 1 GB/day</th>
                    <th>Cheapest plan covering the 0.5 GB/day figure</th>
                    <th>Cheapest plan covering the 1 GB/day figure</th>
                  </tr>
                </thead>
                <tbody>
                  {dataNeedRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider}>{row.days} days</td>
                      <td className={styles.tdPrice}>{row.light} GB</td>
                      <td className={styles.tdPrice}>{row.normal} GB</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>
                        {tripPlanLabel(row.days, row.light)}
                      </td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>
                        {tripPlanLabel(row.days, row.normal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            The GB columns are arithmetic on the planning figures above; the plan columns are the cheapest
            plan on sale that covers them, from prices read {pricesCheckedAt}. Holafly is left out of these
            two columns because there is no link on this site to buy it through. Daily-capped plans are
            measured on cap × trip days rather than their headline total, which is the only like-for-like
            way to put them beside a fixed allowance. Which size and type to buy for video, tethering or a month is in{" "}
            <Link href="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>
              Japan eSIM data plans
            </Link>
            .{" "}
            Staying a fortnight? Most plans expire on day 7 or day 15, so the{" "}
            <Link href="/guides/esim/japan-esim-2-weeks" className={tools.inlineLink}>Japan eSIM for 2 weeks</Link>{" "}
            guide lists only the plans valid for all 14 days.
          </p>
          <KlookEsimSlot why="Klook&rsquo;s own Japan eSIM is sold in tiers from 500 MB to 50 GB plus an unlimited option, so it covers the same sizing. Its US$1.05 is a from-price before you choose days and data, so no plan price is quoted here." />
        </section>

        {/* Q: Which network is best in Japan? — carrier table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Networks</span>
          <h2 className={styles.sectionTitle}>Which network do Japan eSIMs use (docomo, au, SoftBank)?</h2>
          <p className={styles.bodyText}>
            Simbye rides all four Japanese carriers (NTT docomo, KDDI/au, SoftBank, Rakuten Mobile) and picks one
            automatically; Airalo lists SoftBank first with KDDI and Rakuten Mobile; Holafly rides KDDI and SoftBank; Japan
            Wireless rides KDDI on its 5G plans and docomo on its 4G LTE plans; Sakura Mobile rides docomo on its 3 GB/day plans and au on Unlimited and Voice + Data (each read on
            the provider&apos;s own page on {AXES_CHECKED}).
          </p>
          <p className={styles.bodyText}>
            For a tourist route none of the three is a wrong choice: on Tokyo–Kyoto–Osaka–Hiroshima all three cover
            the cities and the shinkansen corridor, and a plan that switches between carriers (Simbye and eSIM Go
            name four, Ubigi three) removes the choice altogether. The choice matters away from them, where Docomo&apos;s network
            is the one the Japan-based operators build their rural plans on; and none of these providers
            publishes a coverage percentage on the pages read, so the honest way to choose is by what the
            plan actually rides rather than by a claim. (Staying in Osaka? Our{" "}
            <Link href="/guides/esim/japan-esim-osaka" style={{ color: "var(--accent)", fontWeight: 600 }}>
              eSIM for Osaka
            </Link>{" "}
            page adds KDDI&apos;s povo Osaka eSIM and the Kansai and Itami airport options; for Tokyo, the{" "}
            <Link href="/guides/esim/japan-esim-tokyo" style={{ color: "var(--accent)", fontWeight: 600 }}>
              eSIM for Tokyo
            </Link>{" "}
            page covers the subway signal and Haneda and Narita setup.) The brand on the
            checkout page is not the network:
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Carrier(s) in Japan</th>
                    <th>What the provider states</th>
                    <th>Checked</th>
                  </tr>
                </thead>
                <tbody>
                  {networkRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.provider}</td>
                      <td className={styles.tdNetwork} style={{ minWidth: "180px" }}>{row.carriers}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "280px" }}>{row.how}</td>
                      <td className={tools.tdMuted} style={{ whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            If you do not want to choose a carrier at all, Simbye and eSIM Go are the plans that do not make
            you: both name four carriers and pick one automatically.
          </p>
        </section>

        {/* "Unlimited", throttling and hotspot */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The small print</span>
          <h2 className={styles.sectionTitle}>Which Japan eSIM is unlimited with no daily cap?</h2>
          <p className={styles.bodyText}>
            Japan Wireless eSIM 5G Unlimited (KDDI, {jwEsimLabel(jwEsim5g(7))} for 7 days, &ldquo;throttle-free in normal
            use&rdquo;) and Sakura Mobile&apos;s Unlimited eSIM (au 5G, {planLabel(cheapestUnlimited("sakura", 7))},
            &ldquo;no daily limit&rdquo;) have no daily speed cap on the phone; Holafly publishes none either. Simbye
            ({planLabel(SIMBYE_UNLIMITED)}) and Airalo ({planLabel(AIRALO_UNLIMITED)}) are cheaper but slow to 1 Mbps
            after 2 GB and 3 GB a day (read on each provider&apos;s own page on {AXES_CHECKED}).
          </p>
          <p className={styles.bodyText}>
            Unlimited in data, not in speed: Simbye slows to 1 Mbps after 2 GB a day, Airalo to 1 Mbps after 3 GB a
            day, Ubigi to 2 Mbps after 5 GB a day (8-day plan) and the Klook listing to 128 kbps after 10 GB a day.
            Only Sakura Mobile&apos;s au 5G plan and Japan Wireless&apos;s 5G Unlimited (also KDDI) state no daily
            speed cap on the phone itself. Each one publishes a
            threshold and a reduced speed after it, and the hotspot is where they differ most — one provider puts no limit on
            tethering, another caps it in gigabytes. If a tethered laptop is the reason you are buying
            unlimited, this is the column that decides it (Saily&apos;s 5 GB a day, and why each brand keeps being
            recommended, are in the{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>best eSIM for Japan Reddit picks</Link>):
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Full speed up to</th>
                    <th>After that</th>
                    <th>Hotspot / tethering</th>
                    <th>Checked</th>
                  </tr>
                </thead>
                <tbody>
                  {unlimitedRows.map((row) => (
                    <tr key={row.plan}>
                      <td className={styles.tdProvider} style={{ minWidth: "170px" }}>{row.plan}</td>
                      <td className={styles.tdPrice} style={{ minWidth: "150px", whiteSpace: "normal" }}>{row.full}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "240px" }}>{row.after}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.hotspot}</td>
                      <td className={tools.tdMuted} style={{ whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Wording in quotation marks is the provider&apos;s own, read on the date in the last column. Holafly
            is another unlimited seller and caps its hotspot at 1 GB a day; it is in the comparison table
            above and has no link here, because it runs no affiliate programme this site can join.{" "}
            <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>
              Unlimited data eSIM for Japan: price per day and speed caps →
            </Link>
          </p>
          {/* A46b (10 Dec 2026): Japan Wireless eSIM as one more unlimited choice; the picks above keep their order. */}
          <div className={styles.pickTarget} style={{ marginTop: "1rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="best-esim-jw-unlimited">
            <span className={styles.pickTargetLabel}>Unlimited with no daily cap:</span>
            <span>
              Japan Wireless eSIM 5G Unlimited runs on KDDI 5G with no daily data cutoff —{" "}
              {jwEsimLabel(jwEsim5g(7))} for 7 days, {jwEsimLabel(jwEsim5g(14))} for 14 — from a Tokyo company with
              multilingual support from Japan 7 days a week and a free pocket WiFi sent to your hotel if the eSIM cannot
              connect (japan-wireless.com, read {JW_ESIM_CHECKED}). Every length and the JTK10 price are in{" "}
              <Link href="/guides/esim/japan-wireless-esim-review" className={tools.inlineLink}>Japan Wireless eSIM plans</Link>.{" "}
              <a
                href={JW_ESIM_PLANS_URL}
                target="_blank"
                rel={JW_REL}
                style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}
              >
                See Japan Wireless eSIM plans →
              </a>
              <JwCouponNote product="esim" inline />
            </span>
          </div>
        </section>

        {/* Phone numbers, SMS and voice */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Calls and SMS</span>
          <h2 className={styles.sectionTitle}>Do you need a Japanese phone number?</h2>
          <p className={styles.bodyText}>
            Not for a normal trip: maps, LINE, WhatsApp and FaceTime run on a data-only eSIM, and your home SIM can
            stay on for bank codes. If you do need one — a booking form that asks for a Japanese number, or a long
            stay — <strong>Sakura Mobile&apos;s Voice + Data eSIM</strong> is the only one of the
            seven compared here: {SAKURA_VOICE_7D} for 7 days or {SAKURA_VOICE_10D} for 10 (tax incl., read{" "}
            {SAKURA_VOICE_CHECKED}), a Japanese number on au 5G, after an in-person ID check in Japan.
          </p>
          <p className={styles.bodyText}>
            The other six are data only — no Japanese number, no SMS, no voice. Ubigi&apos;s Japan plans are sold as
            data plans only (read {SAKURA_VOICE_CHECKED}). Holafly&apos;s Japan page says
            its eSIM &ldquo;does not include a local phone number&rdquo; (read {COMPARE_CHECKED_ISO}); eSIM Go states it
            outright (&ldquo;No SMS or voice calls included. Data only.&rdquo;), Simbye&apos;s Japan page says
            &ldquo;Calls and texts: Not included&rdquo;, Airalo&apos;s Japan packages
            are data-only with no number, and the Klook listing describes its service type as{" "}
            {klookEsim.specPhoneNumber.toLowerCase()}.
          </p>
          <p className={styles.bodyText}>
            The exception is <strong>Sakura Mobile&apos;s Voice + Data eSIM</strong>: au (KDDI) 5G, 3 GB of
            high-speed data a day, a Japanese number with calls and SMS, and included call minutes that scale
            with the plan — 120 minutes on 1–10 day plans, 240 on 11–30 days, 360 on 31–60 days and 480 on
            61–90 days. It carries one condition the data-only plans do not: an in-person ID check in Japan,
            and the usage period starts after that check rather than when you land. Read on
            sakuramobile.jp/travel/esim on {COMPARE_CHECKED_ISO}.
          </p>
          <p className={styles.bodyText}>
            If what you actually need is SMS to receive verification codes from your bank, you do not need a
            Japanese number at all: keep your home SIM active alongside the eSIM and let the eSIM carry the
            data. For calls, LINE is what Japan itself uses, and WhatsApp or FaceTime work over data.{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={tools.inlineLink}>
              Long-stay plans with a number →
            </Link>
          </p>
          <div className={styles.pickCtaRow}>
            <CompareCtaLink cta={{ kind: "provider", esimId: "sakura" as EsimProviderId, label: "Get Sakura Mobile Voice + Data →" }} />
            <Link href="/guides/esim/japan-phone-number-for-foreigners" className={styles.pickCtaInternal}>
              Japanese phone numbers for visitors
            </Link>
          </div>
        </section>

        {/* Q: Airalo vs Sakura Mobile vs Holafly — facts only for Holafly, which has no link here. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Three names people compare</span>
          <h2 className={styles.sectionTitle}>Airalo vs Sakura Mobile vs Holafly for Japan — which is better?</h2>
          <p className={styles.bodyText}>
            Airalo for most trips, because it sells both fixed-data plans (from {priceFromLabel("airalo")}) and an
            unlimited plan with no tethering limit stated. Sakura Mobile if you need a Japanese phone number or a
            physical SIM. Holafly sells unlimited data only, with 1 GB of shareable hotspot data per day purchased; prices by
            trip length and the cheaper plans for the same days are in our{" "}
            <Link href="/guides/esim/holafly-japan-review" className={tools.inlineLink}>Holafly Japan review</Link>.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>Airalo</th>
                    <th>Sakura Mobile</th>
                    <th>Holafly</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>Pick it if</td>
                    <td className={styles.tdBestFor}>You want fixed data or unlimited with a tethered laptop</td>
                    <td className={styles.tdBestFor}>You need a Japanese number or a physical SIM</td>
                    <td className={styles.tdBestFor}>You want unlimited on the phone only</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Network</td>
                    <td>SoftBank (primary) + two unnamed</td>
                    <td>docomo 5G or au 5G, by plan</td>
                    <td>KDDI / SoftBank</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>From</td>
                    <td>{priceFromLabel("airalo")}</td>
                    <td>{priceFromLabel("sakura")}</td>
                    <td>{unlimitedFromLabel("holafly")}</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Unlimited</td>
                    <td>3 GB/day full speed, then 1 Mbps</td>
                    <td>au 5G, no daily speed cap</td>
                    <td>Unlimited only</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Hotspot</td>
                    <td>No limit stated (unlimited)</td>
                    <td>Capped by plan length on Unlimited</td>
                    <td>1 GB a day</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider}>Japanese number</td>
                    <td>No</td>
                    <td>Yes — Voice + Data eSIM</td>
                    <td>No</td>
                  </tr>
                  <tr>
                    <td></td>
                    <td><CompareCtaLink cta={{ kind: "provider", esimId: "airalo" as EsimProviderId, label: "Get Airalo eSIM →" }} /></td>
                    <td><CompareCtaLink cta={{ kind: "provider", esimId: "sakura" as EsimProviderId, label: "Get Sakura Mobile →" }} /></td>
                    <td className={tools.tdMuted}>No link from this site</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Last checked: {COMPARE_CHECKED_ISO} (sakuramobile.jp/travel/esim, esim.holafly.com/esim-japan,
            airalo.com/japan-esim); prices {(latestCheckedAt() ?? "").slice(0, 10)}. Holafly runs no affiliate
            programme this site can join, so it has no button.{" "}
            <Link href="/guides/esim/airalo-vs-holafly-japan" className={tools.inlineLink}>Airalo vs Holafly in detail →</Link>
          </p>
        </section>

        {/* Q: SIM card or eSIM? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>SIM card or eSIM</span>
          <h2 className={styles.sectionTitle}>Is a SIM card or eSIM better for tourists in Japan?</h2>
          <p className={styles.bodyText}>
            An eSIM, unless your phone cannot take one or is carrier-locked. An eSIM installs from a QR code before
            you fly and connects when you land; a physical SIM has to be posted to you, collected at the airport
            or bought at a counter after arrival.
          </p>
          <p className={styles.bodyText}>
            Of the seven compared here, Sakura Mobile also sells a physical SIM. If your phone
            takes an eSIM, the comparison table above is the shorter route.{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" className={tools.inlineLink}>Japan SIM card vs eSIM →</Link>{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" className={tools.inlineLink}>Airport SIM cards →</Link>
          </p>
        </section>

        {/* Q: Can I buy an eSIM at a Japan airport? (R03 FAQ question, answered as a heading too) */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>At the airport</span>
          <h2 className={styles.sectionTitle}>Can I buy an eSIM at a Japan airport?</h2>
          <p className={styles.bodyText}>
            Mostly not over the counter: the Narita, Haneda and Kansai listings cover physical SIM cards and router
            rentals, while New Chitose and Fukuoka name eSIM plans sold from machines (airport listings checked
            20 Nov 2026). Sakura Mobile hands over an eSIM QR code at its airport pickup counters if you order ahead.
          </p>
          <p className={styles.bodyText}>
            Counters close in the evening and an eSIM bought at home has no opening hours, so the quicker route is
            to install one of the seven above over your own WiFi before the flight and switch it on when you land;
            the 5 steps are in{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to get an eSIM in Japan</Link>.
            Terminal-by-terminal counters and hours are in{" "}
            <Link href="/guides/esim/japan-airport-sim-cards" className={tools.inlineLink}>Japan airport SIM cards and eSIM</Link>.
          </p>
          <div className={styles.pickCtaRow}>
            <CompareCtaLink cta={{ kind: "provider", esimId: "simbye" as EsimProviderId, label: "Get Simbye eSIM →" }} />
            <CompareCtaLink cta={{ kind: "provider", esimId: "sakura" as EsimProviderId, label: "Sakura Mobile airport pickup →" }} />
          </div>
        </section>

        {/* Refunds and install timing */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Timing</span>
          <h2 className={styles.sectionTitle}>When the clock starts, and when a refund is still possible</h2>
          <p className={styles.bodyText}>
            Installing early is the right move on one provider and an expensive mistake on another, because
            the providers do not agree on what starts the validity period. The difference is worth a day or
            two of a short plan:
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th>What starts the clock</th>
                    <th>Install before you fly?</th>
                    <th>Refund if unused</th>
                    <th>Checked</th>
                  </tr>
                </thead>
                <tbody>
                  {timingRows.map((row) => (
                    <tr key={row.provider}>
                      <td className={styles.tdProvider} style={{ minWidth: "140px" }}>{row.provider}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "300px" }}>{row.starts}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "200px" }}>{row.install}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "220px" }}>{row.refund}</td>
                      <td className={tools.tdMuted} style={{ whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Q: Do I need an eSIM for Japan? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Before you buy anything</span>
          <h2 className={styles.sectionTitle}>Do I need an eSIM for Japan?</h2>
          <p className={styles.bodyText}>
            No — nothing about entering Japan requires one, and hotels, convenience stores, stations and most
            cafés have Wi-Fi. What an eSIM buys is the part between those: the train platform where the
            timetable changed, the bus stop that needs a map, the restaurant queue that wants a QR menu.
            Japan&apos;s cheapest option on this page is{" "}
            {planLabel(cheapestPlan("simbye"))} from Simbye, which is less than most carriers charge for a
            single day of roaming.
          </p>
          <p className={styles.bodyText}>
            Two checks matter more than the price. Your handset has to support eSIM and be carrier-unlocked,
            and your plan has to match how you travel rather than how long you are away — a 30-day plan with
            5 GB on it is the wrong purchase for a fortnight of video calls.{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" className={tools.inlineLink}>
              Does eSIM work in Japan on your phone? Networks, bands and checks →
            </Link>{" "}
            On a Pixel, Galaxy or Xperia, the model-by-model table and which providers have an Android app
            are in{" "}
            <Link href="/guides/esim/japan-esim-android" className={tools.inlineLink}>
              Japan eSIM for Android: Pixel &amp; Galaxy
            </Link>
            .
          </p>
        </section>

        {/* Q: iPhone and Android */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>By handset</span>
          <h2 className={styles.sectionTitle}>Which eSIM works best on iPhone and Android in Japan?</h2>
          <p className={styles.bodyText}>
            The same ones, on both. None of the five providers sells an iPhone-only or Android-only Japan
            plan — they are standard eSIM profiles, installed from a QR code or an activation link, and the
            provider you pick should be decided by the tables above rather than by your handset. What differs
            is the check you make before buying and the menu you install from. The buy, install and switch-on
            order is the same on both:{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to get an eSIM for Japan</Link>{" "}
            has it as a before-you-fly checklist and 5 steps.
          </p>
          <p className={styles.bodyText}>
            On an iPhone it is iPhone XS or later and an unlocked handset, with the profile added under
            Settings → Cellular; on Android it is the EID check, and the menu sits in a different place on
            Samsung, Pixel, Xperia and OnePlus. Each has its own guide:{" "}
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>
              Japan eSIM on iPhone →
            </Link>{" "}
            and{" "}
            <Link href="/guides/esim/japan-esim-android" className={tools.inlineLink}>
              Japan eSIM for Android →
            </Link>
          </p>
        </section>

        {/* Top Picks */}
        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>Our picks</span>
          <h2 className={styles.sectionTitle}>Top 5 Japan eSIMs</h2>
          <div className={styles.picksList}>
            {topPicks.map(({ id, esimId, rank, bestFor, badgeCls, target, ctaLabel, ctaAlt, why }) => {
              const sim = simCards.find((s) => s.id === id)!;
              const affiliateUrl = getProvider(ctaAlt?.esimId ?? esimId).affiliateUrl;
              const url = affiliateUrl === "#" ? PLANS_HREF : affiliateUrl;
              const isExternal = affiliateUrl !== "#";
              const label = ctaAlt?.ctaLabel ?? ctaLabel;
              return (
                <article key={id} id={id} className={styles.pickCard}>
                  <div className={styles.pickCardHeader}>
                    <div className={styles.pickRank}>
                      <span className={styles.pickNumber}>{rank}</span>
                      <div className={styles.pickMeta}>
                        <span className={`${styles.pickBadge} ${badgeCls}`}>{bestFor}</span>
                        <span className={styles.pickName}>{sim.name}</span>
                      </div>
                    </div>
                    <span className={styles.pickRating}>
                      {sim.rating !== null && <span style={{ color: "var(--accent)" }}>★</span>}
                      {sim.rating ?? "—"}
                    </span>
                  </div>
                  <div className={styles.pickCardBody}>
                    <p className={styles.pickSummary}>{sim.summary}</p>
                    <div className={styles.pickTarget}>
                      <span className={styles.pickTargetLabel}>Best for:</span>
                      <span>{target}</span>
                    </div>
                    <div className={styles.pickTarget} style={{ marginTop: "0.6rem" }}>
                      <span className={styles.pickTargetLabel}>Why #{rank}:</span>
                      <span>{why()}</span>
                    </div>
                    <div className={styles.pickGrid}>
                      <div className={styles.pickPros}>
                        <p className={styles.pickListLabel}>Pros</p>
                        <ul className={styles.pickList}>
                          {sim.pros.map((p) => (
                            <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                          ))}
                        </ul>
                      </div>
                      <div className={styles.pickCons}>
                        <p className={styles.pickListLabel}>Cons</p>
                        <ul className={styles.pickList}>
                          {sim.cons.map((c) => (
                            <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className={styles.pickCtaRow}>
                      {isExternal ? (
                        <a
                          href={url}
                          className={styles.pickCta}
                          target="_blank"
                          rel={ctaAlt || esimId === "simbye" ? "sponsored nofollow noopener" : "noopener noreferrer nofollow"}
                        >
                          {label}
                        </a>
                      ) : (
                        <Link href={PLANS_HREF} className={styles.pickCta}>
                          {label}
                        </Link>
                      )}
                      <Link href={PLANS_HREF} className={styles.pickCtaInternal}>
                        Compare all plans
                      </Link>
                    </div>
                    {esimId === "simbye" && <SimbyeOffer />}
                    {ctaAlt && (
                      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
                        {ctaAlt.note}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Fifth slot, deliberately unranked — see the note under the comparison table. */}
          <article id="klook-japan-esim" className={styles.pickCard} style={{ marginTop: "1.5rem" }}>
            <div className={styles.pickCardHeader}>
              <div className={styles.pickRank}>
                <div className={styles.pickMeta}>
                  <span className={`${styles.pickBadge} ${styles.pickBadgeBlue}`}>Also available</span>
                  <span className={styles.pickName}>{klookEsim.name}</span>
                </div>
              </div>
            </div>
            <div className={styles.pickCardBody}>
              <p className={styles.pickSummary}>{klookEsim.note}</p>
              <div className={styles.pickTarget}>
                <span className={styles.pickTargetLabel}>Best for:</span>
                <span>
                  Travellers already buying Japan tickets or transport on Klook who want the eSIM on the
                  same account.
                </span>
              </div>
              <div className={styles.pickCtaRow}>
                <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
                  {klookEsim.ctaLabel}
                </KlookLink>
                <Link href={PLANS_HREF} className={styles.pickCtaInternal}>
                  Compare all plans
                </Link>
              </div>
              <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
                Listed on Klook as &ldquo;{klookEsim.listingTitle}&rdquo;. No price or data allowance is quoted
                here because Klook prices change by date (listing checked {klookEsim.checkedAt}).
              </p>
            </div>
          </article>
        </section>

        <EsimBuyGuide copy={esimPicksCopy.en} />

        {/* C01 (8 Dec 2026): contextual link. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Sizing a plan for a ten-day trip? <Link href="/guides/esim/japan-esim-10-days" style={{ color: "var(--red)", fontWeight: 600 }}>How much data you need for 10 days in Japan</Link> is about 10 GB — 5 GB for maps and messaging, 15 GB with a tethered laptop. Away for one week? <Link href="/guides/esim/japan-esim-7-days" style={{ color: "var(--red)", fontWeight: 600 }}>Japan eSIM for 7 days</Link>: 3–5 GB covers most weeks.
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

        {/* Deep dives — these answer questions this comparison deliberately keeps short. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Going deeper</span>
          <h2 className={styles.sectionTitle}>If Your Situation Is More Specific</h2>
          <p className={styles.bodyText}>
            This page ranks the five providers for a typical trip. Several common situations
            change the answer, and each has its own guide:
          </p>
          <ul className={styles.pickList}>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/does-esim-work-in-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Does eSIM work in Japan at all?
              </Link>{" "}
              — the three checks on your handset to make before you buy anything.
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={{ color: "var(--accent)", fontWeight: 600 }}>
                SIM card vs eSIM
              </Link>{" "}
              — the two situations where a physical SIM is the only option, regardless of price.
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-esim-students" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Japan eSIM for students
              </Link>{" "}
              — study trips up to 3 months priced by length, and when a monthly SIM beats every travel eSIM.
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-esim-family-group" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Families and groups
              </Link>{" "}
              — the headcount at which one shared Pocket WiFi beats an eSIM each.
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-esim-business" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Business travel
              </Link>{" "}
              — the hotspot clause rather than the price, because a tethered laptop triples a day.
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/japan-esim-android" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Japan eSIM for Android
              </Link>{" "}
              — the EID check, and the menu to open on Samsung, Pixel, Xperia and OnePlus.
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/simbye-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
                Simbye in detail
              </Link>{" "}
              — our lowest-price pick: every Japan plan, the discount code and who it does not suit.
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/esim-go-japan-review" style={{ color: "var(--accent)", fontWeight: 600 }}>
                eSIM Go in detail
              </Link>{" "}
              — one provider at a time: prices, networks and tethering.
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <Link href="/guides/esim/best-esim-japan-reddit" style={{ color: "var(--accent)", fontWeight: 600 }}>
                What Reddit recommends
              </Link>{" "}
              — the standing r/JapanTravel advice, checked against this month&apos;s prices.
            </li>
          </ul>
        </section>

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {/* Ten days is the single most-asked trip length, and it has its own page again
                since 1 Nov 2026 — picks sized for it rather than for a tourist week. */}
            <Link href="/guides/esim/japan-esim-10-days" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M3 10h18M8 2v4M16 2v4" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan eSIM for 10 Days 2026: How Much Data (GB) You Need</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            {/* The sizing question this page's picks assume an answer to — how many GB a
                3, 5, 7, 10, 14 or 30-day trip needs — lives on the data-plans page. */}
            <Link href="/guides/esim/japan-esim-data-plans" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan eSIM Data Plans 2026: 1GB to Unlimited, Which to Pick</p>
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
                <p className={styles.relatedTitle}>Long Term SIM Japan 2026: Monthly Plans from ¥2,980</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/cheapest-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v10M9.5 9.5a2 2 0 0 1 2-1.5h1a1.8 1.8 0 0 1 .3 3.55l-2.6.9A1.8 1.8 0 0 0 14.5 14a2 2 0 0 1-2 1.5h-1" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Cheapest eSIM for Japan 2026: Best Budget Picks</p>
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
            <Link href="/guides/esim/sakura-mobile-review" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Sakura Mobile Review 2026: eSIM &amp; SIM Card Prices, Worth It?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-wireless-esim-review" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan Wireless eSIM Plans &amp; Review 2026: 10% Off JTK10</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-esim-unlimited" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
                  <line x1="12" y1="2" x2="12" y2="12" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Japan eSIM Unlimited Data (2026): Price per Day and Real Speed Caps</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>How to Get an eSIM in Japan (2026): Buy, Install &amp; Activate</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/japan-esim-iphone" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <line x1="10.5" y1="5" x2="13.5" y2="5" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Best eSIM for Japan on iPhone (2026): Setup &amp; Picks</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
            <Link href="/guides/esim/airalo-vs-holafly-japan" className={styles.relatedCard}>
              <div className={styles.relatedIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                </svg>
              </div>
              <div className={styles.relatedMeta}>
                <p className={styles.relatedTitle}>Airalo vs Holafly for Japan: Which eSIM Wins?</p>
                <span className={styles.relatedArrow}>Read guide →</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Ready to compare every plan?</h2>
            <p className={styles.ctaBannerDesc}>
              Every Japan eSIM plan from all five providers, sorted by price per GB and updated daily.
            </p>
            <Link href={PLANS_HREF} className={styles.ctaBannerBtn}>
              View All Plans by Price per GB →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
