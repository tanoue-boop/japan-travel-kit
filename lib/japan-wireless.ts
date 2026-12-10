/**
 * Japan Wireless — pocket WiFi rental, own affiliate programme (10%), added 9 Dec 2026
 * (task jtk-20261209-A46). Operated by Inbound Platform Corp. (TSE 5587).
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
