import {
  jigokudaniStayAreas,
  jigokudaniZenkojiSukiyakiTour,
  jrEastPass,
  klookEsim,
  nozawaHotelsUrl,
  nozawaOnsenSkiRental,
  nozawaSnowMonkeyShibuOnsenTour,
  shinkansenTokyoNagano,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "./klook-links";
import { nozawaOnsenLiftTicket } from "./klook-links-a35";
import { snowMonkeySukiyakiTourTokyo, snowMonkeysZenkojiSakeNaganoTour } from "./klook-links-winter-honshu";

// ---------------------------------------------------------------------------
// Nagano 2-day itinerary, added 1 Dec 2026 (task-jtk-20261201-01).
//
// No new Klook listing: every product reuses a constant already on the snow monkey,
// Nozawa and Hakuba pages (Snow Monkey coach day 28811, Nagano-start day tour 21103,
// park + Zenko-ji sukiyaki day 171615, the Nozawa afternoon tour 137340, the Nozawa lift
// ticket 136277 and rental 99045, the JR EAST PASS 1418, the Tokyo → Nagano shinkansen
// route page, the Yudanaka / Nagano Station / Nozawa hotel searches and the eSIM). The
// page is not in data/klook-adids.json pages (spare is empty), so links fall back to
// ?aid=119070. No Klook price appears.
// ---------------------------------------------------------------------------

const esim = { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url };

/** Before-you-go block: 6.5% tours, hotels and ski, 5% pass, 20% data. */
export const nagano2DayTripPrep: KlookTripPrepItem[] = [
  {
    label: snowMonkeysZenkojiSakeNaganoTour.title,
    ctaLabel: "Check the Nagano-start snow monkey day →",
    url: snowMonkeysZenkojiSakeNaganoTour.url,
    why: "Day 1 as one booking from Nagano Station: the park, Zenko-ji and a sake stop without the Nagaden train, the bus and the connections.",
    guide: { href: "/guides/attractions/jigokudani-snow-monkey-tour", label: "Tour or DIY? →" },
  },
  {
    label: "Hotels around Nagano Station",
    ctaLabel: "Check Nagano Station hotels →",
    url: jigokudaniStayAreas[3].url,
    why: "One night here keeps both Day 2 options open: the Shinano to Matsumoto and the Nagaden line to Yudanaka leave from the same station.",
  },
  {
    label: "Ryokan in Yudanaka (Hotel Tsubakino)",
    ctaLabel: "Check the Yudanaka ryokan →",
    url: jigokudaniStayAreas[2].url,
    why: "The onsen night instead: the 15-minute bus to the Snow Monkey Park stop starts at Yudanaka Station, so Day 2 begins at the park gate at 9:00.",
  },
  {
    label: nozawaOnsenLiftTicket.title,
    ctaLabel: "Check the Nozawa lift ticket →",
    url: nozawaOnsenLiftTicket.url,
    why: "The ski version of Day 2: a one-day ticket for the slopes above the village, ¥7,800 for adults at the resort's own main-season price.",
    guide: { href: "/guides/attractions/nozawa-onsen-ski", label: "Nozawa ski guide →" },
  },
  {
    label: nozawaOnsenSkiRental.title,
    ctaLabel: "Check Nozawa rental →",
    url: nozawaOnsenSkiRental.url,
    why: "Skis or a board reserved before you leave Tokyo, collected in front of the main gondola — nothing to carry on the shinkansen.",
  },
  {
    label: jrEastPass.title,
    ctaLabel: "Check the JR EAST PASS →",
    url: jrEastPass.url,
    why: "¥35,000 for 5 days; it pays only if Nagano is one stop of a longer JR East trip — a Tokyo–Nagano return alone is ¥16,500.",
    guide: { href: "/guides/transport/jr-east-pass", label: "Does it pay? →" },
  },
  {
    label: shinkansenTokyoNagano.title,
    ctaLabel: "Check Tokyo → Nagano tickets →",
    url: shinkansenTokyoNagano.url,
    why: "The Hokuriku Shinkansen seat for a 2-day trip, the cheaper choice than any pass: ¥8,250 each way reserved at JR East's regular-season price.",
  },
  {
    ...esim,
    why: "The express bus seats, Nagaden's timetable and the park's monkey-sighting page are all checked on a phone in the snow.",
  },
];

/** Under the pass table and the ski section: 6.5% tours and hotel, 20% data. */
export const nagano2DaySameDayCards: KlookSameDayCard[] = [
  {
    label: snowMonkeySukiyakiTourTokyo.title,
    kind: "Day tour",
    ctaLabel: "Check the Tokyo coach day →",
    url: snowMonkeySukiyakiTourTokyo.url,
    why: "With only one day to spare: the coach from Shinjuku and the park admission in one booking, no shinkansen ticket needed.",
  },
  {
    label: jigokudaniZenkojiSukiyakiTour.title,
    kind: "Day tour",
    ctaLabel: "Check the park + Zenko-ji day →",
    url: jigokudaniZenkojiSukiyakiTour.url,
    why: "Day 1's two stops with a guide and lunch, for anyone who would rather not time the buses around a 16:00 closing.",
  },
  {
    label: "Hotels in Nozawa Onsen",
    kind: "Hotel",
    ctaLabel: "Check Nozawa Onsen hotels →",
    url: nozawaHotelsUrl,
    why: "The skiing version's bed: the express bus from Nozawa reaches the Snow Monkey Park at 10:50, so the monkeys fit between two ski days.",
  },
  {
    label: nozawaSnowMonkeyShibuOnsenTour.title,
    kind: "Afternoon tour",
    ctaLabel: "Check the Nozawa afternoon tour →",
    url: nozawaSnowMonkeyShibuOnsenTour.url,
    why: "The monkeys and the Shibu Onsen street as an afternoon off the slopes, starting in Nozawa Onsen.",
  },
  {
    ...esim,
    kind: "Data",
    why: "Snow delays, bus seats and the park's live camera reach you on the phone from December to March.",
  },
];
