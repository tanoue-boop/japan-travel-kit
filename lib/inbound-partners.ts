/**
 * Japan Bullet Train (shinkansen ticket agent) and Airport Taxi (Narita / Haneda fixed-fare
 * transfers) — two programmes from Inbound Platform Corp., the operator of Japan Wireless,
 * added 11 Dec 2026 (task jtk-20261211-A48). Both credit any page on their site that carries
 * `via=masaru`, like Japan Wireless (lib/japan-wireless.ts).
 *
 * Every deep link below answered 200 with ?via=masaru on 11 Dec 2026 (node fetch, no
 * redirect). No other paths are used: the task allows only URLs that exist on their sites.
 *
 * Japan Bullet Train, read on 11 Dec 2026 (japan-bullettrain.com, node fetch + Playwright for
 * the route page's client-rendered fare):
 * - /terms-and-conditions §2: ticketing fee for JR line tickets ¥1,830–¥3,430 per person per
 *   one-way journey (tax included; the amount depends on the language version of the site);
 *   seat preference options window/aisle ¥700, Mt. Fuji side ¥1,000, oversized baggage space
 *   ¥1,500 per person; if the preferred seat cannot be secured a standard seat is booked and
 *   the option fee refunded; an overseas payment fee on top (no amount published).
 *   Cancellation: free before the QR code is issued; afterwards 20% of ticket price +
 *   ticketing fee (Tokaido/Sanyo/Kyushu up to 1 hour before departure; paper-ticket routes up
 *   to 2 days before); option fees and the overseas payment fee are not refunded.
 * - Home page / FAQ: official ticket agent directly contracted with JR East, Central, West and
 *   Kyushu, independent of JR; requests up to 5 months ahead, arranging starts 10:00 JST one
 *   month before travel; QR code within 24 hours of arranging; full refund if no seats; up to
 *   4 connecting trains in one order; 8 languages; no rail account; Visa, Mastercard, AmEx,
 *   JCB, Diners, Apple Pay, Google Pay, Alipay, WeChat Pay; support 8:00–23:00 JST; same-day
 *   orders 00:00–21:00 JST; Tokaido/Sanyo/Kyushu QR scanned at the gate, other lines exchanged
 *   for paper tickets at a JR machine or ticket office; it does not sell the JR Pass.
 * - /tokyo-to-kyoto: "Fare from ¥16,550", first 06:00, last 21:24, average 2 h 10 m,
 *   154 trains a day.
 * - /articles/blog/shinkansen-luggage-size: 160–250 cm bags need a seat with an oversized
 *   baggage area on the Tokaido, Sanyo and Kyushu Shinkansen; ¥1,000 on board without one;
 *   over 250 cm not allowed; max 30 kg per bag.
 *
 * Airport Taxi, read on 11 Dec 2026 (airport-taxi.tokyo/en, node fetch):
 * - /en/rates (rate table data): Tokyo 23 wards ⇄ Haneda ¥14,700, ⇄ Narita ¥22,700, the same
 *   for every ward (replaced by zone fares from 17 Dec 2026 — see AT_HANEDA_ZONES); Musashino / Mitaka ¥15,600 from Haneda, ¥35,100 from Narita; Yokohama
 *   (central) ¥27,300 from Haneda, ¥40,300 from Narita. "Fixed-rate (Expressway toll, and
 *   gasoline surcharge included)"; "displayed prices are for reference only … the actual price
 *   will appear on the reservation form". Extras: same-day booking +¥2,000; 22:00–5:59
 *   +¥3,500; meet and greet with a name board +¥2,000; extra stop ¥2,000+.
 * - /en (home, FAQ): 24/7; driver waits 30 min free at the airport (10 min elsewhere); free
 *   cancellation until 18:00 JST the day before (bookings for 1:00–4:00 a.m.: two days
 *   before); no child seats; credit card, Google Pay, Apple Pay; orders confirmed after 18:00
 *   the day before; same-day online up to 5 hours ahead, later via LINE; staff in Japanese,
 *   Chinese and English; meeting point is the taxi / hire-car stand unless meet and greet.
 * - /en/order: Alphard guideline max 5 people (2–4 recommended), 1–4 suitcases or 3–5 golf
 *   bags; more than 5 people or 5 bags → contact the operator on LINE (a HiAce up to 9).
 */
export const INBOUND_CHECKED = "2026-12-11";
export const INBOUND_VIA = "masaru";
/** Same attribute set as the Japan Wireless links (lib/japan-wireless.ts JW_REL). */
export const INBOUND_REL = "sponsored noopener noreferrer nofollow";

function withVia(url: string): string {
  const [base, hash] = url.split("#");
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}via=${INBOUND_VIA}${hash ? `#${hash}` : ""}`;
}

// --- Japan Bullet Train -----------------------------------------------------------------

const JBT = "https://www.japan-bullettrain.com";
export const jbtUrls = {
  home: withVia(`${JBT}/`),
  tokyoKyoto: withVia(`${JBT}/tokyo-to-kyoto`),
  tokyoOsaka: withVia(`${JBT}/tokyo-to-osaka`),
  // Route pages read 14 Dec 2026 (task R04): tokyo-to-nagoya and osaka-to-hiroshima return 200;
  // Kanazawa is sold under tokyo-to-ishikawa (Hokuriku, Eki-net, QR exchanged for paper).
  // There is no tokyo-to-hiroshima or tokyo-to-kanazawa page (404) — use home for Tokyo–Hiroshima.
  tokyoNagoya: withVia(`${JBT}/tokyo-to-nagoya`),
  osakaHiroshima: withVia(`${JBT}/osaka-to-hiroshima`),
  tokyoIshikawa: withVia(`${JBT}/tokyo-to-ishikawa`),
  // 200 on 21 Dec 2026 (task jtk-20261221-01: best-ski-resorts-japan, Hakuba / Nozawa / Shiga via Nagano).
  // There is no tokyo-to-echigo-yuzawa page (404).
  tokyoNagano: withVia(`${JBT}/tokyo-to-nagano`),
  booking: withVia(`${JBT}/guide/booking`),
  luggage: withVia(`${JBT}/articles/blog/shinkansen-luggage-size`),
  faq: withVia(`${JBT}/faq`),
};
/** Official pages cited as sources (no via — these are references, not buttons). */
export const jbtSources = {
  terms: `${JBT}/terms-and-conditions`,
  faq: `${JBT}/faq`,
  tokyoKyoto: `${JBT}/tokyo-to-kyoto`,
  luggage: `${JBT}/articles/blog/shinkansen-luggage-size`,
  cancellation: `${JBT}/guide/update/cancellation`,
  tokyoIshikawa: `${JBT}/tokyo-to-ishikawa`,
};
export const JBT_FEE = "¥1,830–¥3,430";
export const JBT_OPTION_BAGGAGE = "¥1,500";
export const JBT_OPTION_WINDOW = "¥700";
export const JBT_OPTION_FUJI = "¥1,000";
export const JBT_TOKYO_KYOTO_FROM = "¥16,550";

// --- Airport Taxi -------------------------------------------------------------------------

const AT = "https://www.airport-taxi.tokyo/en";
export const airportTaxiUrls = {
  home: withVia(AT),
  rates: withVia(`${AT}/rates`),
  fromNarita: withVia(`${AT}/order?from=narita`),
  toNarita: withVia(`${AT}/order?to=narita`),
  fromHaneda: withVia(`${AT}/order?from=haneda`),
  toHaneda: withVia(`${AT}/order?to=haneda`),
};
export const airportTaxiSources = {
  home: AT,
  rates: `${AT}/rates`,
};
/**
 * New Chitose Airport ⇄ Sapporo (every ward, Kita-ku to Chuo-ku), per vehicle — the "chitose" block of the
 * /en/rates rate data, read by node fetch on 16 Dec 2026 (task jtk-20261216-C01). Otaru ¥45,780, Niseko
 * ¥52,110 in the same block. Reference price; the reservation form shows the actual one.
 */
export const AT_CHITOSE_SAPPORO = "¥34,300";
export const AT_CHITOSE_CHECKED = "2026-12-16";
/*
 * Zone fares from 17 Dec 2026, 12:00 JST (task jtk-20261215-A01). Airport Taxi wrote on
 * 14 Dec 2026 that Haneda / Narita ⇄ Tokyo 23 wards changes from one flat fare (Haneda
 * ¥14,700 / Narita ¥22,700 for the Alphard) to three zones per airport, and asked for the
 * prices on this site to be updated by 17 Dec. Figures are the ones in that notice (per
 * vehicle, tax included); every other area is unchanged. /en/rates still showed the flat
 * fare on 15 Dec 2026 (node fetch, .a01-1215tmp/rates.mjs), as expected before the switch.
 * Remove AT_FARE_CHANGE_NOTE from the pages after 24 Dec 2026.
 */
export type AtZone = { zone: string; wards: string[]; alphard: string; hiace: string };
export const AT_HANEDA_ZONES: AtZone[] = [
  { zone: "H1", wards: ["Ota", "Shinagawa", "Minato", "Chuo", "Koto", "Chiyoda"], alphard: "¥14,700", hiace: "¥21,000" },
  {
    zone: "H2",
    wards: ["Shibuya", "Shinjuku", "Bunkyo", "Taito", "Sumida", "Edogawa", "Nakano", "Arakawa", "Meguro"],
    alphard: "¥16,300",
    hiace: "¥23,800",
  },
  {
    zone: "H3",
    wards: ["Suginami", "Toshima", "Kita", "Itabashi", "Nerima", "Adachi", "Katsushika", "Setagaya"],
    alphard: "¥19,600",
    hiace: "¥25,200",
  },
];
export const AT_NARITA_ZONES: AtZone[] = [
  { zone: "N1", wards: ["Edogawa", "Sumida", "Koto", "Chiyoda", "Chuo"], alphard: "¥27,200", hiace: "¥37,800" },
  {
    zone: "N2",
    wards: ["Adachi", "Arakawa", "Taito", "Bunkyo", "Kita", "Toshima", "Shinjuku", "Shibuya", "Minato", "Meguro", "Shinagawa", "Ota", "Katsushika"],
    alphard: "¥28,800",
    hiace: "¥39,200",
  },
  { zone: "N3", wards: ["Itabashi", "Nerima", "Nakano", "Suginami", "Setagaya"], alphard: "¥33,300", hiace: "¥42,000" },
];
/** Cheapest 23-ward fare (Alphard): Haneda H1, Narita N1. */
export const AT_HANEDA_FROM = "¥14,700";
export const AT_NARITA_FROM = "¥27,200";
/** Shinjuku / Shibuya (Alphard): Haneda H2, Narita N2. */
export const AT_HANEDA_SHINJUKU = "¥16,300";
export const AT_NARITA_SHINJUKU = "¥28,800";
export const AT_FARES_FROM = "2026-12-17";
export const AT_FARES_CHECKED = "2026-12-15";
export const AT_FARE_CHANGE_NOTE = "Fares change on 17 Dec 2026; bookings before then may show the old flat fare.";
export const AT_NIGHT = "¥3,500";
export const AT_SAME_DAY = "¥2,000";
export const AT_MEET = "¥2,000";
