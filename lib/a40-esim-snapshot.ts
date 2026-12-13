/**
 * Airalo and Simbye Japan prices as read on 7 Dec 2026, for the five partner-led eSIM
 * pages of task jtk-20261207-A40 (airalo-discount-code, airalo-vs-ubigi-japan,
 * japan-esim-30-days, japan-esim-7-days, japan-esim-5-days).
 *
 * Why a dated snapshot rather than data/esim-prices.json. These pages print
 * "Last checked 7 Dec 2026" beside every figure, and the brief was that each number be
 * read on the day the page was written. The daily file was last written on 6 Dec and
 * carries uncommitted state from another task, so it is neither today's read nor ours to
 * rewrite. When the prices here are re-read, change A40_CHECKED with them.
 *
 * How each source was read (scratch scripts in .a40tmp/airalo/):
 *   - Airalo: https://www.airalo.com/japan-esim?currency=USD and ?currency=JPY, the
 *     package objects in the page's __NUXT_DATA__ payload (operator "Moshi Moshi",
 *     type "sim"). No package carried a discount. Networks listed: Softbank, KDDI,
 *     Rakuten (service type 5G). Activation policy "first-usage"; rechargeable.
 *     Unlimited packages: "Lower speed rate of 1 Mbps after 3 GB usage per day."
 *   - Simbye: Simbye's partner price feed (the one scripts/fetch-esim-prices.mjs reads),
 *     single-country Japan items only. `usd` is the standard price, `withCode` the
 *     feed's price with the 15% code ROEBHIOM applied — the code our Simbye links carry.
 *     Networks: NTT docomo, KDDI/au, SoftBank, Rakuten Mobile. Tethering true on all;
 *     top-up true on fixed plans. Unlimited: "2 GB/day at full speed, then unlimited
 *     at 1 Mbps". The feed is in USD only.
 *
 * Nothing in this file is from use of the products.
 */
export const A40_CHECKED = "7 Dec 2026";

export const AIRALO_JAPAN_URL = "https://www.airalo.com/japan-esim";
export const SIMBYE_JAPAN_URL = "https://simbye.com/products/esim-japan";

export type SnapshotPlan = {
  /** null for unlimited */
  gb: number | null;
  days: number;
  /** List price in US dollars. */
  usd: number;
};

export type AiraloSnapshotPlan = SnapshotPlan & { jpy: number };
export type SimbyeSnapshotPlan = SnapshotPlan & { withCode: number };

export const AIRALO_JAPAN_PLANS: AiraloSnapshotPlan[] = [
  { gb: 1, days: 3, usd: 4, jpy: 700 },
  { gb: 3, days: 3, usd: 6, jpy: 1000 },
  { gb: 5, days: 7, usd: 9, jpy: 1500 },
  { gb: 10, days: 7, usd: 13, jpy: 2150 },
  { gb: 10, days: 15, usd: 15, jpy: 2500 },
  { gb: 10, days: 30, usd: 18, jpy: 3000 },
  { gb: 20, days: 15, usd: 22, jpy: 3650 },
  { gb: 20, days: 30, usd: 25, jpy: 4150 },
  { gb: 20, days: 90, usd: 30, jpy: 5000 },
  { gb: 20, days: 365, usd: 35, jpy: 5800 },
  { gb: null, days: 3, usd: 10, jpy: 1700 },
  { gb: null, days: 5, usd: 15, jpy: 2500 },
  { gb: null, days: 7, usd: 20, jpy: 3350 },
  { gb: null, days: 10, usd: 27, jpy: 4500 },
  { gb: null, days: 15, usd: 38, jpy: 6300 },
  { gb: null, days: 30, usd: 60, jpy: 9950 },
];

export const SIMBYE_JAPAN_PLANS: SimbyeSnapshotPlan[] = [
  { gb: 1, days: 7, usd: 1.99, withCode: 1.69 },
  { gb: 3, days: 15, usd: 4.99, withCode: 4.24 },
  { gb: 5, days: 30, usd: 6.99, withCode: 5.94 },
  { gb: 10, days: 30, usd: 11.99, withCode: 10.19 },
  { gb: 20, days: 30, usd: 19.99, withCode: 16.99 },
  { gb: 50, days: 180, usd: 44.99, withCode: 38.24 },
  { gb: null, days: 7, usd: 19.99, withCode: 16.99 },
  { gb: null, days: 15, usd: 34.99, withCode: 29.74 },
  { gb: null, days: 30, usd: 64.99, withCode: 55.24 },
];

export const AIRALO_UNLIMITED_RULE = "1 Mbps after 3 GB of use per day";
export const SIMBYE_UNLIMITED_RULE = "2 GB a day at full speed, then 1 Mbps";
export const AIRALO_NETWORKS = "Softbank, KDDI and Rakuten";
export const SIMBYE_NETWORKS = "NTT docomo, KDDI/au, SoftBank and Rakuten Mobile";

/** airalo.com/refer-and-earn (?currency=USD and the JPY default), read 7 Dec 2026. */
export const AIRALO_REFERRAL = { usd: 3, jpy: 450 };

/** airalo.com/loyalty-program, read 7 Dec 2026: cashback in Airmoney by lifetime spend. */
export const AIRALO_LOYALTY = [
  { level: "Traveler", cashback: 5, spendUsd: 0 },
  { level: "Silver Traveler", cashback: 6, spendUsd: 20 },
  { level: "Gold Traveler", cashback: 7, spendUsd: 70 },
  { level: "Platinum Traveler", cashback: 10, spendUsd: 200 },
] as const;

export function planLabel(p: SnapshotPlan): string {
  return `${p.gb === null ? "Unlimited" : `${p.gb} GB`} / ${p.days} days`;
}

export function usd(n: number): string {
  return `$${Number.isInteger(n) ? n.toFixed(0) : n.toFixed(2)}`;
}

export function yen(n: number): string {
  return `¥${n.toLocaleString("en-US")}`;
}

export function findAiralo(gb: number | null, days: number): AiraloSnapshotPlan {
  const p = AIRALO_JAPAN_PLANS.find((x) => x.gb === gb && x.days === days);
  if (!p) throw new Error(`No Airalo snapshot plan ${gb}/${days}`);
  return p;
}

export function findSimbye(gb: number | null, days: number): SimbyeSnapshotPlan {
  const p = SIMBYE_JAPAN_PLANS.find((x) => x.gb === gb && x.days === days);
  if (!p) throw new Error(`No Simbye snapshot plan ${gb}/${days}`);
  return p;
}
