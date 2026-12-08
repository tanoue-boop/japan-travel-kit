/**
 * TOKYO SKYTREE per-date prices and crowd forecast, shared by the English guide and its
 * ko / zh-tw / zh-cn / th translations (task-jtk-20261129-R05) so every locale carries the
 * same figures.
 *
 * Prices: the official web-ticket site (official-ticket.tokyo-skytree.jp, the "WEB予約サイト"
 * linked from www.tokyo-skytree.jp/ticket/) — its per-date calendar, read 29 Nov 2026 for
 * 29 Nov 2026 to 28 Feb 2027. Online, date- and time-specified, in yen. February 2027 dates
 * were not on sale yet on 29 Nov. The ticket page itself lists only "from ¥1,800 / from
 * ¥3,000"; no date between 29 Nov 2026 and 31 Jan 2027 was priced that low.
 *
 * Crowd levels: en.tokyo-skytree.jp/ticket/congestion/ (official forecast built from past
 * crowding), read 29 Nov 2026. The page uses a five-step people icon scale, 1 (recommended)
 * to 7 (congested): 1, 2, 3, 5, 7.
 */

// R01 (8 Dec 2026): calendar re-read 8 Dec 2026 – 28 Feb 2027. December and January unchanged;
// February 2027 is now on sale, ¥1,800 (3 Feb only) to ¥2,800 for the Tembo Deck and ¥3,000 to
// ¥4,000 for the combo. FAQ, timeline and crowd forecast re-read the same day (unchanged).
export const SKYTREE_PRICES_CHECKED = "2026-12-08";
export const SKYTREE_WEB_TICKET_URL =
  "https://official-ticket.tokyo-skytree.jp/ja/skytree/product/prod_agohj36oxb2vvei5jvjfwaowhu";
export const SKYTREE_CONGESTION_URL = "https://en.tokyo-skytree.jp/ticket/congestion/";
export const SKYTREE_FAQ_URL = "https://en.tokyo-skytree.jp/inquiry/faq/";
export const SKYTREE_TIMELINE_URL = "https://en.tokyo-skytree.jp/about/timeline/";

/** Adult and child (6–14) online prices for one date band: Tembo Deck and the 350 + 450 combo. */
export type SkytreeBand = { deck: number; deckChild: number; combo: number; comboChild: number };

export const WEEKDAY: SkytreeBand = { deck: 2200, deckChild: 1100, combo: 3400, comboChild: 1700 };
export const WEEKDAY_LOW: SkytreeBand = { deck: 2000, deckChild: 1000, combo: 3200, comboChild: 1600 };
export const WEEKEND: SkytreeBand = { deck: 2800, deckChild: 1400, combo: 4000, comboChild: 2000 };
export const SHOULDER: SkytreeBand = { deck: 2600, deckChild: 1300, combo: 3800, comboChild: 1900 };
export const PEAK: SkytreeBand = { deck: 3200, deckChild: 1600, combo: 4400, comboChild: 2200 };
/** The lowest band on the calendar: 3 Feb 2027 only (the ticket page's "from ¥1,800 / ¥3,000"). */
export const LOWEST: SkytreeBand = { deck: 1800, deckChild: 900, combo: 3000, comboChild: 1500 };

/**
 * Sunset in Tokyo, December 2026, from the National Astronomical Observatory of Japan
 * (eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html), read 8 Dec 2026.
 */
export const NAOJ_DEC_SUNSET_URL = "https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html";
export const DEC_SUNSET = { early: "16:28", earlyDates: "1–13", mid: "16:31", midDate: "20", late: "16:37", lateDate: "31" };

/** Per-ticket fee at the 4F counter and the ticket machines (not on the Tembo Galleria add-on). */
export const ON_SITE_FEE = 500;
export const GALLERIA_ADD_ON = { adult: 1400, child: 700 };

/**
 * Date bands from the official calendar, 29 Nov 2026 – 31 Jan 2027. `key` is what the
 * translated pages label; dates are ISO so each locale formats its own.
 */
export const DATE_BANDS: { key: string; dates: string[]; band: SkytreeBand }[] = [
  { key: "weekday", dates: ["Mon–Fri, most dates"], band: WEEKDAY },
  { key: "weekdayLow", dates: ["2026-12-09", "2026-12-16", "2027-01-07", "2027-01-12"], band: WEEKDAY_LOW },
  { key: "weekend", dates: ["Sat, Sun", "2026-12-25", "2027-01-11"], band: WEEKEND },
  { key: "shoulder", dates: ["2026-12-23", "2026-12-24", "2027-01-04", "2027-01-05", "2027-01-06"], band: SHOULDER },
  { key: "peak", dates: ["2026-12-26 – 2027-01-03", "2027-01-09", "2027-01-10"], band: PEAK },
];

/** Official crowd forecast, Mon … Sun/holiday, per hour slot (29 Nov 2026). */
export const CROWD_HOURS: { hour: string; levels: [number, number, number, number, number, number, number] }[] = [
  { hour: "10:00", levels: [2, 1, 1, 1, 2, 2, 2] },
  { hour: "11:00–14:59", levels: [2, 2, 2, 2, 2, 3, 3] },
  { hour: "15:00", levels: [2, 2, 2, 2, 2, 5, 5] },
  { hour: "16:00", levels: [3, 3, 3, 3, 5, 5, 5] },
  { hour: "17:00–18:59", levels: [5, 5, 5, 5, 7, 7, 7] },
  { hour: "19:00", levels: [3, 3, 3, 3, 5, 5, 5] },
  { hour: "20:00", levels: [2, 2, 2, 2, 3, 5, 3] },
  { hour: "21:00", levels: [1, 1, 1, 1, 2, 3, 2] },
];

/** Opening hours and sunset on the check date, from en.tokyo-skytree.jp/open-hours/day_hours/. */
export const HOURS_ON_CHECK = { open: "9:00", close: "22:00", last: "21:00", sunset: "16:27" };

export const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
