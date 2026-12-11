import { klookLink } from "./klook-links";

// ---------------------------------------------------------------------------
// Act lines, task jtk-20261211-04 (11 Dec 2026).
//
// Klook bookings on 9–11 Dec were 5% transport and ropeway products: the Otaru
// Tenguyama ropeway round trip (Malaysia), the JR West Kansai Area Pass, the
// HARUKA and a Thunderbird ticket. These two constants are the products the new
// one-line cards point at; the cards carry their own GA4 placement
// (act-1211-otaru / act-1211-thunderbird) so the next report can tell them apart.
//
// Ids from the www.klook.com search index on 11 Dec 2026 (product pages answer
// automated reads with HTTP 403, so no Klook price is printed). No spare ad id
// was left, so the links keep ?aid=119070 and the page's own ad id.
//
// Official figures the cards may quote, read 11 Dec 2026:
//   tenguyama.ckk.chuo-bus.co.jp/en/hours-and-fees
//     winter season 28 Nov 2026 – 28 Mar 2027; last ride up 19:48, last down
//     20:00 (31 Dec and 2–3 Jan: up 16:48 / down 17:00; 1 Jan: 15:48 / 16:00);
//     every 12 minutes; round trip ¥2,000 adult / ¥1,000 child;
//     ski area pair lift 19 Dec 2026 – 22 Mar 2027, 9:00–16:00 from 1 Jan
//     (9:00–15:00 in December, weekends and holidays only in March), no night
//     skiing, 1-day ticket ¥3,500 adult.
//   tenguyama.ckk.chuo-bus.co.jp/en/ropeway
//     one of Hokkaido's three major night views with Hakodate and Sapporo;
//     5-minute ride, 735 m, 271 m height difference.
//   www.westjr.co.jp/global/en/howto/tsuruga_change/
//     the Thunderbird (from Osaka Station, via Kyoto) ends at Tsuruga; Kanazawa
//     is by the Hokuriku Shinkansen from Tsuruga through the transfer gate
//     (paper tickets inserted together, IC card touched).
// ---------------------------------------------------------------------------

export const ACT_1211_CHECKED = "2026-12-11";
export const TENGUYAMA_OFFICIAL_URL = "https://tenguyama.ckk.chuo-bus.co.jp/en/hours-and-fees";

/** Mt. Tengu (Otaru Tenguyama) ropeway round-trip ticket. */
export const otaruTenguyamaRopeway = {
  title: "Otaru Tenguyama Ropeway ticket",
  url: klookLink("https://www.klook.com/en-US/activity/50815-mt-tengu-ropeway-otaru/"),
};

/** Klook's Thunderbird booking page (Osaka / Kyoto – Tsuruga, reserved seats). */
export const thunderbirdTickets = {
  title: "Limited express Thunderbird tickets",
  url: klookLink("https://www.klook.com/en-US/japan-rail/thunderbird/"),
};
