import {
  kanazawaHotels,
  klookEsim,
  shirakawagoLightUpTakayamaDayTour,
  shirakawagoLineBusTicket,
  takayamaHotelsUrl,
  takayamaShirakawagoGokayamaUnescoTour,
  takayamaShirakawagoOneDayBusTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "./klook-links";
import { jrTakayamaHokurikuAreaPass, shinhotakaRopewayTicket } from "./klook-links-a35";

// ---------------------------------------------------------------------------
// Takayama 3-day itinerary, added 2 Dec 2026 (task-jtk-20261202-01).
//
// No new Klook listing: every product is a constant already used on the Takayama,
// Shirakawa-go and Shinhotaka pages, and each was found again in the www.klook.com
// search index on 2 Dec 2026 — the Takayama departures 91141 and 90970, the light-up
// evening 133193, the Nohi Bus Shirakawa-go Line ticket 149343, the Shin-Hotaka
// Ropeway round trip 134705 and the Takayama-Hokuriku Area Tourist Pass 2969 — plus
// the Takayama and Kanazawa hotel searches and the eSIM. The page is not in
// data/klook-adids.json pages (spare is empty), so links fall back to ?aid=119070.
// No Klook price appears.
// ---------------------------------------------------------------------------

const esim = { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url };

/** Before-you-go block: 6.5% tours and hotels, 5% bus, ropeway and pass, 20% data. */
export const takayama3DayTripPrep: KlookTripPrepItem[] = [
  {
    label: "Hotels in Takayama",
    ctaLabel: "Check Takayama hotels →",
    url: takayamaHotelsUrl,
    why: "Two nights by the station: the Hida limited express, the Nohi Bus Center for Shirakawa-go and Shin-Hotaka, and the old town are all on foot.",
  },
  {
    label: shirakawagoLineBusTicket.title,
    ctaLabel: "Check the Shirakawa-go bus ticket →",
    url: shirakawagoLineBusTicket.url,
    why: "Day 2's ride for the non-reserved buses between Takayama and Shirakawa-go, one way or return; R-marked buses still need their own seat booking.",
    guide: { href: "/guides/transport/shirakawa-go-bus", label: "Fares and times →" },
  },
  {
    label: takayamaShirakawagoOneDayBusTour.title,
    ctaLabel: "Check the Takayama day tour →",
    url: takayamaShirakawagoOneDayBusTour.url,
    why: "Day 2 as one booking out of Takayama, for anyone who would rather not match bus times to the village.",
    guide: { href: "/guides/attractions/takayama-shirakawago-tour", label: "Tour or bus? →" },
  },
  {
    label: shinhotakaRopewayTicket.title,
    ctaLabel: "Check the ropeway ticket →",
    url: shinhotakaRopewayTicket.url,
    why: "Day 3's mountain morning on the Kanazawa route: both ropeways up to Nishi-Hotakaguchi and back, ¥3,800 at the gate.",
    guide: { href: "/guides/attractions/shinhotaka-ropeway-tickets", label: "Hours and fares →" },
  },
  {
    label: jrTakayamaHokurikuAreaPass.title,
    ctaLabel: "Check the area pass →",
    url: jrTakayamaHokurikuAreaPass.url,
    why: "¥19,800 for 5 days with the Hida and the Shirakawa-go buses; it pays on this route only when the trip carries on to Kyoto or Osaka.",
    guide: { href: "/guides/transport/takayama-hokuriku-area-pass", label: "Does it pay? →" },
  },
  {
    label: kanazawaHotels.title,
    ctaLabel: "Check Kanazawa hotels →",
    url: kanazawaHotels.url,
    why: "The third night on the Kanazawa route: the bus from Takayama ends at Kanazawa Station.",
  },
  {
    ...esim,
    why: "Bus seat bookings, Nohi Bus's delay notices and the ropeway's live camera are all checked on a phone.",
  },
];

/** Under the pass table and the winter checks: 6.5% tours and hotel, 5% bus, 20% data. */
export const takayama3DaySameDayCards: KlookSameDayCard[] = [
  {
    label: shirakawagoLightUpTakayamaDayTour.title,
    kind: "Evening tour",
    ctaLabel: "Check the light-up tour →",
    url: shirakawagoLightUpTakayamaDayTour.url,
    why: "On 11, 17, 24 or 31 January 2027 only: the reservation-only light-up evening from Takayama, back after the last route bus has gone.",
  },
  {
    label: takayamaShirakawagoGokayamaUnescoTour.title,
    kind: "Day tour",
    ctaLabel: "Check the Gokayama day →",
    url: takayamaShirakawagoGokayamaUnescoTour.url,
    why: "Day 2 with the Ainokura gassho village in Gokayama added, on a Nohi Bus day out of Takayama.",
  },
  {
    label: "Hotels in Takayama",
    kind: "Hotel",
    ctaLabel: "Check Takayama hotels →",
    url: takayamaHotelsUrl,
    why: "A room near the station keeps the 8:00 morning market and the first buses a short walk away.",
  },
  {
    label: shirakawagoLineBusTicket.title,
    kind: "Bus",
    ctaLabel: "Check the Shirakawa-go bus →",
    url: shirakawagoLineBusTicket.url,
    why: "The non-reserved Takayama–Shirakawa-go seat, bought before the day.",
  },
  {
    ...esim,
    kind: "Data",
    why: "Snow delays on the Nohi buses and Hida seat changes reach you on the phone.",
  },
];
