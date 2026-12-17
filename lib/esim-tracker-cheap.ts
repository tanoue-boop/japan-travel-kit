import type { TrackerRow } from "./esim-tracker-core";

/**
 * Two small tables for /guides/esim/japan-esim-price-tracker and its ko / zh-tw / zh-cn / th
 * editions (task jtk-20261217-R03): "cheapest per GB" and "what US$10 or less buys".
 *
 * Both come from the same rows as every other table on the page (data/esim-prices.json through
 * lib/esim-tracker-core.js), so the English page and the editions show the same plans and
 * numbers and move with the daily price refresh. No hand-typed price.
 */

export const BUDGET_USD = 10;
export const PER_GB_TOP_N = 5;

/** The N fixed-data plans with the lowest price per GB (one plan per provider, so the list is not five sizes of one brand). */
export function cheapestPerGbPlans(rows: TrackerRow[], n = PER_GB_TOP_N): TrackerRow[] {
  const seen = new Set<string>();
  const out: TrackerRow[] = [];
  for (const r of rows
    .filter((x) => x.perGbUsd !== null)
    .sort((a, b) => a.perGbUsd! - b.perGbUsd! || a.priceUsd - b.priceUsd || b.days - a.days)) {
    if (seen.has(r.providerId)) continue;
    seen.add(r.providerId);
    out.push(r);
    if (out.length === n) break;
  }
  return out;
}

export type BudgetKey = "unlimited" | "5" | "3" | "1-2";

export type BudgetLine = {
  key: BudgetKey;
  /** Plans at this size priced at US$10 or less. */
  count: number;
  /** The lowest-priced of them. */
  cheapest: TrackerRow | null;
  /** The one that lasts longest (ties: lower price). */
  longest: TrackerRow | null;
};

const BUDGET_SIZES: { key: BudgetKey; match: (r: TrackerRow) => boolean }[] = [
  { key: "unlimited", match: (r) => r.unlimited },
  { key: "5", match: (r) => !r.unlimited && !r.dailyCapGb && r.gb === 5 },
  { key: "3", match: (r) => !r.unlimited && !r.dailyCapGb && r.gb === 3 },
  { key: "1-2", match: (r) => !r.unlimited && !r.dailyCapGb && r.gb !== null && r.gb >= 1 && r.gb <= 2 },
];

/** What US$10 or less buys, by data size: how many plans, the cheapest, and the longest-lasting. */
export function budgetLines(rows: TrackerRow[], budget = BUDGET_USD): BudgetLine[] {
  const under = rows.filter((r) => r.priceUsd <= budget);
  return BUDGET_SIZES.map(({ key, match }) => {
    const mine = under.filter(match);
    const cheapest = mine.length ? mine.reduce((a, b) => (b.priceUsd < a.priceUsd || (b.priceUsd === a.priceUsd && b.days > a.days) ? b : a)) : null;
    const longest = mine.length ? mine.reduce((a, b) => (b.days > a.days || (b.days === a.days && b.priceUsd < a.priceUsd) ? b : a)) : null;
    return { key, count: mine.length, cheapest, longest };
  });
}

/** The most fixed data US$10 or less buys, and the longest unlimited plan at that budget. */
export function budgetSummary(rows: TrackerRow[], budget = BUDGET_USD) {
  const under = rows.filter((r) => r.priceUsd <= budget);
  const fixed = under.filter((r) => !r.unlimited && !r.dailyCapGb && r.gb !== null);
  const maxGb = fixed.length ? Math.max(...fixed.map((r) => r.gb!)) : null;
  const atMax = fixed.filter((r) => r.gb === maxGb);
  const bestFixed = atMax.length ? atMax.reduce((a, b) => (b.days > a.days || (b.days === a.days && b.priceUsd < a.priceUsd) ? b : a)) : null;
  const unl = under.filter((r) => r.unlimited);
  const maxUnlDays = unl.length ? Math.max(...unl.map((r) => r.days)) : null;
  return { plans: under.length, maxGb, bestFixed, maxUnlDays };
}
