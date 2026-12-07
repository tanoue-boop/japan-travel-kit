/**
 * SilkRoam eSIM (A42, 8 Dec 2026): partner link, and the plans the four
 * "Japan + another country" pages quote.
 *
 * Partner terms (SilkRoam's email of 2 Dec 2026): 15% of each order with no end date,
 * readers who arrive through the link get up to 10% off eligible plans. The link sets a
 * 30-day `sr_ref` cookie on silkroamesim.com and the store then shows "partner pricing
 * active (up to 10% off eligible plans)" with BLOG_JAPANTRAVELGUI applied at checkout —
 * seen on /en/store/japan and /en/store/china-mainland on 8 Dec 2026.
 *
 * Every price below is the list price (before the reader discount) in each store page's
 * own plan data, read with node fetch on 8 Dec 2026. `route` is the plan data's
 * `breakout_ip` field: where the traffic leaves the network, so the country whose IP
 * address websites see. It matters for China — SilkRoam's China page says its plans
 * "route via Hong Kong / Singapore roaming gateways" so Google, WhatsApp and the rest
 * work without a separate VPN — and the plan data marks two China plans "Local", which
 * these pages say to skip. The store does not label the route on the plan buttons.
 *
 * Not written anywhere: speeds, which Japanese carrier a given plan uses (SilkRoam lists
 * "SoftBank / KDDI / Docomo / Rakuten" for Japan as a whole), and anything first-hand.
 */

export const SILKROAM_REF = "blog_japantravelgui";
export const SILKROAM_CHECKED_AT = "8 Dec 2026";
export const SILKROAM_DISCOUNT = "up to 10% off eligible plans";

/** A SilkRoam URL with our referral code. `path` is a store path such as "/en/store/japan". */
export function silkroamLink(path = "/en"): string {
  return `https://silkroamesim.com${path}?ref=${SILKROAM_REF}`;
}

export const SILKROAM_URLS = {
  home: silkroamLink("/en"),
  japan: silkroamLink("/en/store/japan"),
  china: silkroamLink("/en/store/china-mainland"),
  greaterChina: silkroamLink("/en/store/greater-china"),
  korea: silkroamLink("/en/store/south-korea"),
  japanKorea: silkroamLink("/en/store/jpkr-2"),
  hongKong: silkroamLink("/en/store/hk"),
  thailand: silkroamLink("/en/store/thailand"),
  vietnam: silkroamLink("/en/store/vietnam"),
  sea8: silkroamLink("/en/store/sea-8"),
  global: silkroamLink("/en/store/global-120"),
} as const;

/**
 * Official pages the facts come from. They carry the referral code too: a reader who
 * follows a citation to the store and buys there still gets the discount.
 */
export const SILKROAM_SOURCES = {
  refund: silkroamLink("/en/legal/refund"),
  china: silkroamLink("/en/store/china-mainland"),
  japan: silkroamLink("/en/store/japan"),
};

export type SilkPlan = { name: string; usd: number; route: "HK" | "SG" | "JP" | "Local" | "UK/NO" };

export const SILKROAM_PLANS = {
  /** /en/store/japan — "SoftBank / KDDI / Docomo / Rakuten 5G". */
  japan: [
    { name: "1 GB / 7 days", usd: 2.99, route: "HK" },
    { name: "3 GB / 15 days", usd: 3.74, route: "HK" },
    { name: "3 GB / 30 days", usd: 3.96, route: "HK" },
    { name: "5 GB / 30 days", usd: 7.99, route: "HK" },
    { name: "10 GB / 30 days", usd: 10.34, route: "JP" },
    { name: "20 GB / 30 days", usd: 18.04, route: "JP" },
    { name: "50 GB / 30 days", usd: 37.4, route: "JP" },
  ] as SilkPlan[],
  japanDaily: { name: "1 GB a day at full speed, then 1 Mbps", usdPerDay: 2.91 },
  /** /en/store/china-mainland — "China Mobile 5G" with Hong Kong routing. */
  china: [
    { name: "1 GB / 7 days", usd: 4.3, route: "HK" },
    { name: "3 GB / 15 days", usd: 8.6, route: "HK" },
    { name: "5 GB / 30 days", usd: 13.8, route: "HK" },
    { name: "10 GB / 30 days", usd: 19.9, route: "HK" },
    { name: "20 GB / 30 days", usd: 22.61, route: "HK" },
  ] as SilkPlan[],
  /** The two China plans the plan data marks as local breakout (no HK/SG routing). */
  chinaLocal: ["50 GB / 30 days ($48.90)", "3 GB a day unlimited ($5.60 a day)"],
  chinaDaily: { name: "1 GB a day at full speed, then 384 Kbps", usdPerDay: 2.49 },
  /** /en/store/greater-china — China, Hong Kong and Macao on one eSIM, Singapore routing. */
  greaterChina: [
    { name: "1 GB / 7 days", usd: 2.81, route: "SG" },
    { name: "3 GB / 15 days", usd: 5.7, route: "SG" },
    { name: "5 GB / 30 days", usd: 10.99, route: "SG" },
    { name: "10 GB / 30 days", usd: 17.99, route: "SG" },
    { name: "20 GB / 30 days", usd: 24.99, route: "SG" },
  ] as SilkPlan[],
  /** /en/store/south-korea — "SKTelecom 5G / LG Uplus 5G". */
  korea: [
    { name: "1 GB / 7 days", usd: 2.99, route: "SG" },
    { name: "3 GB / 15 days", usd: 3.74, route: "SG" },
    { name: "5 GB / 30 days", usd: 7.99, route: "SG" },
    { name: "10 GB / 30 days", usd: 12.99, route: "SG" },
    { name: "20 GB / 30 days", usd: 19.8, route: "SG" },
  ] as SilkPlan[],
  /** /en/store/jpkr-2 — Japan and South Korea on one eSIM. */
  japanKorea: [
    { name: "1 GB / 7 days", usd: 2.99, route: "Local" },
    { name: "3 GB / 15 days", usd: 6.49, route: "Local" },
    { name: "5 GB / 30 days", usd: 11.49, route: "Local" },
    { name: "10 GB / 30 days", usd: 22.99, route: "Local" },
    { name: "20 GB / 30 days", usd: 39.99, route: "Local" },
  ] as SilkPlan[],
  japanKoreaDaily: { name: "3 GB a day at full speed, then reduced speed", usdPerDay: 7.49 },
  hongKong: [
    { name: "1 GB / 7 days", usd: 2.49, route: "SG" },
    { name: "3 GB / 15 days", usd: 3.74, route: "SG" },
    { name: "5 GB / 30 days", usd: 5.94, route: "SG" },
    { name: "10 GB / 30 days", usd: 10.34, route: "SG" },
  ] as SilkPlan[],
  /** "TrueMove H 5G / DTAC 5G". */
  thailand: [
    { name: "1 GB / 7 days", usd: 2.99, route: "HK" },
    { name: "3 GB / 15 days", usd: 3.74, route: "HK" },
    { name: "5 GB / 30 days", usd: 7.99, route: "HK" },
    { name: "10 GB / 30 days", usd: 12.99, route: "HK" },
  ] as SilkPlan[],
  vietnam: [
    { name: "1 GB / 7 days", usd: 2.49, route: "Local" },
    { name: "3 GB / 15 days", usd: 4.99, route: "Local" },
    { name: "5 GB / 30 days", usd: 8.49, route: "Local" },
    { name: "10 GB / 30 days", usd: 15.49, route: "Local" },
  ] as SilkPlan[],
  /** SEA-8: Cambodia, Indonesia, Laos, Malaysia, Philippines, Thailand, Timor-Leste, Vietnam. */
  sea8: [
    { name: "1 GB / 7 days", usd: 2.99, route: "Local" },
    { name: "3 GB / 15 days", usd: 5.99, route: "Local" },
    { name: "5 GB / 30 days", usd: 9.99, route: "Local" },
    { name: "10 GB / 30 days", usd: 17.99, route: "Local" },
    { name: "20 GB / 30 days", usd: 36.99, route: "Local" },
  ] as SilkPlan[],
  /** Global (120+ areas): 132 countries listed, including Japan, China, Taiwan and Singapore. */
  global: [
    { name: "1 GB / 7 days", usd: 11.99, route: "UK/NO" },
    { name: "3 GB / 30 days", usd: 25.08, route: "UK/NO" },
    { name: "5 GB / 30 days", usd: 34.99, route: "UK/NO" },
    { name: "10 GB / 30 days", usd: 59.99, route: "UK/NO" },
  ] as SilkPlan[],
};

export const SEA8_COUNTRIES = "Cambodia, Indonesia, Laos, Malaysia, the Philippines, Thailand, Timor-Leste and Vietnam";

/** Looks up a plan by name in one of the lists above. */
export function silkPlan(list: SilkPlan[], name: string): SilkPlan {
  const p = list.find((x) => x.name === name);
  if (!p) throw new Error(`silkroam: no plan ${name}`);
  return p;
}

export const usd = (n: number) => `$${n.toFixed(2)}`;

/**
 * Cheapest fixed-size SilkRoam Japan plan lasting at least `days` with at least `gb`
 * (the "7-day / 15-day trip" columns of the best-esim-japan comparison, task A42b).
 */
export function silkJapanFor(days: number, gb: number): SilkPlan | undefined {
  const parse = (name: string) => name.match(/^(\d+) GB \/ (\d+) days$/);
  return SILKROAM_PLANS.japan
    .filter((p) => {
      const m = parse(p.name);
      return m && Number(m[1]) >= gb && Number(m[2]) >= days;
    })
    .sort((a, b) => a.usd - b.usd)[0];
}

/**
 * SilkRoam's refund policy (/en/legal/refund, read 8 Dec 2026), in our words: full
 * refund within 30 days if the QR code was never scanned, installed or activated; none
 * once installed, or for a locked or incompatible phone; verified network failures with
 * negligible data use qualify for a replacement or refund.
 */
export const SILKROAM_REFUND =
  "A full refund within 30 days of purchase if the QR code has not been scanned, installed or activated. Once the eSIM is installed or activated there is no refund, and none for a carrier-locked or incompatible phone; only a provisioning failure SilkRoam verifies, with almost no data used, gets a replacement or refund.";

/**
 * Airalo plans used for comparison, read from airalo.com/<page>?currency=USD
 * (__NUXT_DATA__) on 8 Dec 2026. Asialink covers 18 places: Bangladesh, Cambodia,
 * China, Hong Kong, India, Indonesia, Japan, Laos, Macao, Malaysia, Pakistan,
 * Philippines, Singapore, South Korea, Sri Lanka, Taiwan, Thailand and Vietnam.
 */
export const AIRALO_CHECKED_AT = "8 Dec 2026";
export const AIRALO_ASIALINK_COUNTRIES =
  "Bangladesh, Cambodia, China, Hong Kong, India, Indonesia, Japan, Laos, Macao, Malaysia, Pakistan, the Philippines, Singapore, South Korea, Sri Lanka, Taiwan, Thailand and Vietnam";
export const AIRALO_PLANS = {
  asialink: [
    { name: "3 GB / 3 days", usd: 6 },
    { name: "5 GB / 7 days", usd: 10 },
    { name: "5 GB / 15 days", usd: 13 },
    { name: "10 GB / 15 days", usd: 17 },
    { name: "5 GB / 30 days", usd: 15 },
    { name: "10 GB / 30 days", usd: 20 },
    { name: "20 GB / 30 days", usd: 32 },
  ],
  asialinkUnlimited: [
    { name: "Unlimited / 7 days", usd: 24 },
    { name: "Unlimited / 15 days", usd: 42 },
  ],
  /** "Chinacom" — China Unicom 5G; the page says it excludes Hong Kong and Macao. */
  china: [
    { name: "3 GB / 7 days", usd: 10.5 },
    { name: "5 GB / 15 days", usd: 15 },
    { name: "10 GB / 15 days", usd: 25.5 },
    { name: "10 GB / 30 days", usd: 26.5 },
  ],
  /** "Jjang" — SK 5G. */
  korea: [
    { name: "5 GB / 15 days", usd: 10.5 },
    { name: "5 GB / 30 days", usd: 11 },
    { name: "10 GB / 15 days", usd: 18.5 },
    { name: "10 GB / 30 days", usd: 19 },
  ],
};

export function airaloPlan(list: { name: string; usd: number }[], name: string) {
  const p = list.find((x) => x.name === name);
  if (!p) throw new Error(`airalo: no plan ${name}`);
  return p;
}
