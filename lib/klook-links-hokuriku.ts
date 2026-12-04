import {
  hokurikuArchPass,
  jigokudaniStayAreas,
  kanazawaHotels,
  klookEsim,
  kyotoStayAreas,
  shinkansenTokyoNagano,
  shirakawagoGokayamaKanazawaBusTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "./klook-links";
import { snowMonkeysZenkojiSakeNaganoTour } from "./klook-links-winter-honshu";

// ---------------------------------------------------------------------------
// Hokuriku winter itinerary, added 4 Dec 2026 (task-jtk-20261204-01).
//
// No new Klook listing: every product reuses a constant already on the snow monkey,
// Kanazawa, Shirakawa-go and Hokuriku Arch Pass pages. Re-confirmed in the www.klook.com
// search index on 4 Dec 2026: the Hokuriku Arch Pass (2781), the Shirakawa-go & Gokayama /
// Hida Takayama bus tour from Kanazawa (94040), the Nagano-start snow monkey day (21103)
// and the park + Zenko-ji sukiyaki day (171615); the Kanazawa hotel search (c445-kanazawa).
// The page is not in data/klook-adids.json pages (spare is empty), so links fall back to
// ?aid=119070. No Klook price appears.
// ---------------------------------------------------------------------------

const esim = { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url };

export const naganoStationHotelsUrl = jigokudaniStayAreas[3].url;
export const kyotoStationHotelsUrl = kyotoStayAreas[0].url;

/** Before-you-go block: 6.5% hotels and tours, 5% pass, 2% shinkansen, 20% data. */
export const hokurikuWinterTripPrep: KlookTripPrepItem[] = [
  {
    label: "Hotels around Nagano Station",
    ctaLabel: "Check Nagano Station hotels →",
    url: naganoStationHotelsUrl,
    why: "Night 1. The snow monkey express bus leaves from the East Exit and the Hokuriku Shinkansen to Kanazawa from the same station on Day 2.",
  },
  {
    label: kanazawaHotels.title,
    ctaLabel: "Check Kanazawa hotels →",
    url: kanazawaHotels.url,
    why: "Nights 2 and 3. The Shirakawa-go buses leave from Kanazawa Station West Exit, so one hotel by the station covers both nights.",
    guide: { href: "/guides/attractions/kanazawa-2-day-itinerary", label: "Kanazawa 2 days →" },
  },
  {
    label: "Hotels around Kyoto Station",
    ctaLabel: "Check Kyoto Station hotels →",
    url: kyotoStationHotelsUrl,
    why: "Night 4. The Thunderbird arrives at Kyoto Station, and Inari (Fushimi Inari) is two stops down the JR Nara Line on Day 5.",
  },
  {
    label: hokurikuArchPass.title,
    ctaLabel: "Check the Hokuriku Arch Pass →",
    url: hokurikuArchPass.url,
    why: "¥35,000 for 7 days; on this one-way route the single tickets cost less, so it pays only with Narita, Kansai Airport or a return leg added.",
    guide: { href: "/guides/transport/hokuriku-arch-pass", label: "Does it pay? →" },
  },
  {
    label: shinkansenTokyoNagano.title,
    ctaLabel: "Check Tokyo → Nagano tickets →",
    url: shinkansenTokyoNagano.url,
    why: "Day 1's seat: ¥8,250 reserved at JR East's regular-season price, 79–90 minutes on the Kagayaki or Hakutaka.",
  },
  {
    ...esim,
    why: "The snow monkey bus seats, the Shirakawa-go bus booking and any snow delay on the Hokuriku Shinkansen are all checked on a phone.",
  },
];

/** Under the inter-city table (the 2% shinkansen): 6.5% tours and hotels, 5% pass, 20% data. */
export const hokurikuWinterSameDayCards: KlookSameDayCard[] = [
  {
    label: snowMonkeysZenkojiSakeNaganoTour.title,
    kind: "Day tour",
    ctaLabel: "Check the Nagano snow monkey day →",
    url: snowMonkeysZenkojiSakeNaganoTour.url,
    why: "Day 1 from Nagano Station as one booking: the Snow Monkey Park, Zenko-ji and a sake stop without timing the express bus.",
  },
  {
    label: shirakawagoGokayamaKanazawaBusTour.title,
    kind: "Day tour",
    ctaLabel: "Check the Kanazawa Shirakawa-go tour →",
    url: shirakawagoGokayamaKanazawaBusTour.url,
    why: "Day 3 with a guide from Kanazawa Station, if the reserved route-bus seats are gone.",
  },
  {
    label: "Hotels in Kanazawa",
    kind: "Hotel",
    ctaLabel: "Check Kanazawa hotels →",
    url: kanazawaHotels.url,
    why: "Two nights by Kanazawa Station: Day 2's arrival and Day 3's Shirakawa-go return both end there.",
  },
  {
    label: hokurikuArchPass.title,
    kind: "Pass",
    ctaLabel: "Check the Hokuriku Arch Pass →",
    url: hokurikuArchPass.url,
    why: "Worth comparing only if the trip also starts at Narita or ends at Kansai Airport — run the sums in the pass table first.",
  },
  {
    ...esim,
    kind: "Data",
    why: "Snow delays, the bus timetable and the light-up notices reach you on the phone from December to February.",
  },
];
