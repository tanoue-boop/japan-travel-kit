/**
 * Japan Wireless — pocket WiFi rental, own affiliate programme, added 9 Dec 2026
 * (task jtk-20261209-A46). Commission from 14 Dec 2026 (partner notice, task jtk-20261215-A02):
 * pocket WiFi 20%, eSIM 15%; reader coupon JTK10 (10% off) works on both (lib/partners.ts). Operated by Inbound Platform Corp. (TSE 5587).
 *
 * The programme credits any japan-wireless.com URL carrying `via=masaru`, so the links go
 * straight to the reader's-language pocket WiFi plans page (the page with the plans and its
 * price estimate) rather than the home page. All five /{lang}/pocket-wifi pages and the
 * /{lang}/product/order pages answered 200 with ?via=masaru on 9 Dec 2026 (no redirect).
 *
 * Every figure below was read on japan-wireless.com on 9 Dec 2026:
 * - /en/pocket-wifi: "Truly unlimited data — no throttling, no daily cap", no Fair Usage
 *   Policy; "Connect up to 8 devices at once"; recommended for "Family & Group"; pickup at
 *   Narita, Haneda and Kansai counters or hotel delivery; a prepaid return envelope goes in
 *   any post box by noon the day after the rental ends; free power bank, 8–10 hours battery
 *   (home page FAQ); same-day replacement free of charge.
 * - Totals from the price call its order page makes (/api/booking-info, airport pickup,
 *   1 router, JPY, tax included, ¥500 delivery fee included): 5 days ¥8,068, 7 days ¥9,960,
 *   10 days ¥11,533, 14 days ¥13,623 — the same as on 7 Dec. The script that read them is
 *   .a1209-46tmp/jwapi.mjs.
 * - /en/how-to-rent: counters at Narita Terminal 1 (JTB and JAL ABC) and Terminal 2 (JAL ABC),
 *   Haneda Terminal 3, Kansai Terminal 1 (n・e・s・t counter), New Chitose (JTB) and Fukuoka
 *   (international terminal); delivery to hotels, post offices and homes across Japan
 *   (no Airbnb); return to any post box or post office.
 */
import type { Locale } from "./i18n";

export const JW_CHECKED = "2026-12-09";
export const JW_VIA = "masaru";
/** Same attribute set as the Sakura Mobile links (the site's other direct programme). */
export const JW_REL = "sponsored noopener noreferrer nofollow";

/** Appends via=masaru to any japan-wireless.com URL (`?` or `&` as the URL needs). */
export function withJwVia(url: string): string {
  const [base, hash] = url.split("#");
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}via=${JW_VIA}${hash ? `#${hash}` : ""}`;
}

/** japan-wireless.com's own language segments for the site's locales (checked 9 Dec 2026). */
const JW_LANG: Record<Locale, string> = { en: "en", ko: "kr", "zh-tw": "zh-tw", "zh-cn": "zh-cn", th: "th" };

/** The pocket WiFi plans page in the reader's language, with the affiliate parameter. */
export function jwPocketWifiUrl(locale: Locale = "en"): string {
  return withJwVia(`https://www.japan-wireless.com/${JW_LANG[locale] ?? "en"}/pocket-wifi`);
}

/** The order page (rental dates, pickup place) in the reader's language. */
export function jwOrderUrl(locale: Locale = "en"): string {
  return withJwVia(`https://www.japan-wireless.com/${JW_LANG[locale] ?? "en"}/product/order`);
}

/** Totals for one router, airport pickup, tax and the ¥500 delivery fee included (JPY). */
export const JW_PRICES: { days: number; yen: number }[] = [
  { days: 5, yen: 8068 },
  { days: 7, yen: 9960 },
  { days: 10, yen: 11533 },
  { days: 14, yen: 13623 },
];
export const jwPrice = (days: number): number => JW_PRICES.find((p) => p.days === days)?.yen ?? 0;
export const JW_MAX_DEVICES = 8;
export const JW_DELIVERY_FEE = 500;

/* ------------------------------------------------------------------------------------------
 * Japan Wireless eSIM (task jtk-20261209-A46b, 10 Dec 2026). Same programme and same via=masaru;
 * eSIM links always go to the /esim pages (never the pocket WiFi pages), so pages/_app.tsx can
 * report them as product_type "esim" (partner "japanwireless" for both products).
 *
 * Every figure below was read on www.japan-wireless.com/esim/choosePlan?via=masaru on
 * 10 Dec 2026 (the plan list in the page's own data: the US-dollar price it lists and the yen
 * price it shows when the currency is set to JPY; script .a1210-46btmp/plans.mjs):
 * - 5G Unlimited on KDDI, 2–20, 25 and 30 days: "Throttle-free in normal use"; no daily data
 *   cutoff; "extremely heavy usage may be subject to temporary speed management under the Fair
 *   Usage Policy"; hotspot on every 5G Unlimited plan with 1 GB a day at high speed in total
 *   (7 GB on a 7-day plan), slower after that.
 * - 4G LTE Unlimited on NTT Docomo (IIJmio's network), 1–30 days: 3 GB a day at high speed,
 *   then 256 kbps until 00:00 JST.
 * - 5G Fixed (KDDI): 12 GB / 4 days, 21 GB / 7, 30 GB / 10, 20 GB / 20.
 * - Data only (calls through apps, no SMS), QR code straight after purchase, activates on
 *   arrival in Japan with data roaming on, no eKYC, full refund within 30 days of purchase if the
 *   QR code has not been scanned, support from Japan 7 days a week (multilingual: the page lists
 *   English, Chinese, Spanish, Vietnamese and Korean, read 15 Dec 2026), and the "Plan B"
 *   guarantee: if the eSIM cannot connect after guided checks, a free pocket WiFi is sent to
 *   the hotel.
 * The 11 Nov 2026 hand read in data/esim-prices.json (tracker) listed 5G Unlimited 7 days at
 * US$35.35; on 10 Dec the page lists US$28.28 — the tracker row was re-read the same day.
 * ---------------------------------------------------------------------------------------- */
export const JW_ESIM_CHECKED = "2026-12-10";
/** The eSIM landing page (the task's link). */
export const JW_ESIM_URL = withJwVia("https://www.japan-wireless.com/esim");
/** The plan-picker page: 5G / 4G, unlimited / fixed, days — the deep link for buttons. */
export const JW_ESIM_PLANS_URL = withJwVia("https://www.japan-wireless.com/esim/choosePlan");
/** Source pages, without the affiliate parameter, for "read on" notes. */
export const JW_ESIM_SRC = "https://www.japan-wireless.com/esim/choosePlan";

export type JwEsimPrice = { days: number; usd: number; yen: number };
/** 5G Unlimited (KDDI), as listed on the plan page. */
export const JW_ESIM_5G_UNLIMITED: JwEsimPrice[] = [
  { days: 2, usd: 13.3, yen: 2290 },
  { days: 3, usd: 16.63, yen: 2863 },
  { days: 4, usd: 19.96, yen: 3436 },
  { days: 5, usd: 22.45, yen: 3865 },
  { days: 6, usd: 24.95, yen: 4295 },
  { days: 7, usd: 28.28, yen: 4868 },
  { days: 8, usd: 30.77, yen: 5297 },
  { days: 9, usd: 33.27, yen: 5727 },
  { days: 10, usd: 36.6, yen: 6300 },
  { days: 11, usd: 39.09, yen: 6729 },
  { days: 12, usd: 41.59, yen: 7159 },
  { days: 13, usd: 45.75, yen: 7875 },
  { days: 14, usd: 49.91, yen: 8591 },
  { days: 15, usd: 52.41, yen: 9020 },
  { days: 16, usd: 54.07, yen: 9307 },
  { days: 17, usd: 55.73, yen: 9593 },
  { days: 18, usd: 58.23, yen: 10023 },
  { days: 19, usd: 60.73, yen: 10452 },
  { days: 20, usd: 62.39, yen: 10739 },
  { days: 25, usd: 64.05, yen: 11025 },
  { days: 30, usd: 66.55, yen: 11455 },
];
/** 4G LTE Unlimited (NTT Docomo; 3 GB a day at high speed, then 256 kbps). Selected lengths. */
export const JW_ESIM_4G_UNLIMITED: JwEsimPrice[] = [
  { days: 1, usd: 5.2, yen: 895 },
  { days: 3, usd: 12.48, yen: 2148 },
  { days: 5, usd: 20.8, yen: 3580 },
  { days: 7, usd: 29.12, yen: 5012 },
  { days: 10, usd: 37.44, yen: 6444 },
  { days: 14, usd: 47.84, yen: 8234 },
  { days: 15, usd: 50.96, yen: 8771 },
  { days: 30, usd: 74.88, yen: 12888 },
];
/** 5G Fixed data (KDDI). */
export const JW_ESIM_5G_FIXED: (JwEsimPrice & { gb: number })[] = [
  { gb: 12, days: 4, usd: 13.04, yen: 2245 },
  { gb: 21, days: 7, usd: 21.74, yen: 3742 },
  { gb: 30, days: 10, usd: 26.92, yen: 4633 },
  { gb: 20, days: 20, usd: 40.23, yen: 6924 },
];
export const jwEsim5g = (days: number): JwEsimPrice | undefined => JW_ESIM_5G_UNLIMITED.find((p) => p.days === days);

/*
 * Re-read 11 Dec 2026 (task jtk-20261211-A47, script .a47tmp/plans.mjs on the same
 * choosePlan?via=masaru page): every 5G Unlimited, 5G Fixed and 4G LTE Unlimited price above
 * was unchanged from 10 Dec. The page also lists 4G LTE Fixed plans on NTT Docomo; the ones a
 * 7-day or 15-day trip at a gigabyte a day can use are below (US$ / ¥ as listed that day).
 */
export const JW_ESIM_RECHECKED = "2026-12-11";
export const JW_ESIM_4G_FIXED: (JwEsimPrice & { gb: number })[] = [
  { gb: 10, days: 10, usd: 13.09, yen: 2254 },
  { gb: 10, days: 15, usd: 14.04, yen: 2417 },
  { gb: 10, days: 20, usd: 16.11, yen: 2773 },
  { gb: 10, days: 30, usd: 16.33, yen: 2811 },
  { gb: 20, days: 7, usd: 21.94, yen: 3777 },
  { gb: 30, days: 7, usd: 20.03, yen: 3448 },
  { gb: 20, days: 30, usd: 37.43, yen: 6443 },
  { gb: 30, days: 30, usd: 38.17, yen: 6570 },
  { gb: 50, days: 30, usd: 58.14, yen: 10007 },
  // R04 (16 Dec 2026): read on the same choosePlan?via=masaru page (.r04tmp/jw.mjs). The 5 GB / 7-day
  // plan is the cheapest for a 7-day trip at about 5 GB (the zh-tw / zh-cn "7 天約 5 GB" column); it
  // does not cover 7 GB, so the English 7-day column is unchanged. Every US$ price above was the
  // same on 16 Dec (the yen figures follow the day's rate, e.g. 10 GB / 10 days ¥2,267).
  { gb: 5, days: 7, usd: 10.3, yen: 1782 },
];
/** The day the 4G LTE 5 GB / 7-day plan was added and the US$ prices above were last re-read. */
export const JW_ESIM_READ_1216 = "2026-12-16";

/**
 * Cheapest Japan Wireless eSIM lasting `days` with at least `days × gbPerDay` GB — the same rule
 * as the best-esim-japan comparison columns (unlimited covers any amount; 4G LTE Unlimited
 * counts 3 GB a day). Returns e.g. "US$13.09 (4G LTE 10 GB / 10 days)".
 */
export function jwEsimTripLabel(days: number, gbPerDay = 1): string {
  const gb = days * gbPerDay;
  const all = [
    ...JW_ESIM_4G_FIXED.map((p) => ({ ...p, name: `4G LTE ${p.gb} GB / ${p.days} days`, cover: p.gb })),
    ...JW_ESIM_5G_FIXED.map((p) => ({ ...p, name: `5G ${p.gb} GB / ${p.days} days`, cover: p.gb })),
    ...JW_ESIM_4G_UNLIMITED.map((p) => ({ ...p, name: `4G LTE Unlimited ${p.days} days`, cover: 3 * p.days })),
    ...JW_ESIM_5G_UNLIMITED.map((p) => ({ ...p, name: `5G Unlimited ${p.days} days`, cover: Infinity })),
  ];
  const best = all.filter((p) => p.days >= days && p.cover >= gb).sort((a, b) => a.usd - b.usd)[0];
  return best ? `US$${best.usd.toFixed(2)} (${best.name})` : "—";
}
/** "US$28.28 (¥4,868)" for a 5G Unlimited length. */
export const jwEsimLabel = (p: JwEsimPrice | undefined): string =>
  p ? `US$${p.usd.toFixed(2)} (¥${p.yen.toLocaleString("en-US")})` : "—";
