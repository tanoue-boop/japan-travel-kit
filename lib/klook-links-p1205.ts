import {
  arashiyamaRickshawTour,
  hiroshimaPeaceHalfDayTour,
  klookEsim,
  klookLink,
  kyotoKimonoOokiniArashiyama,
  saganoRomanticTrainTicket,
  shinkansenOsakaHiroshima,
  type KlookSameDayCard,
  type KlookTour,
} from "./klook-links";

// ---------------------------------------------------------------------------
// arashiyama-rickshaw-tour and hiroshima-okonomiyaki-class, added 5 Dec 2026
// (task-jtk-20261205-02).
//
// Every listing below was found in the www.klook.com search index on 5 Dec 2026 (Klook
// answers automated reads of /activity/ pages with 403):
//   1031   Kyoto Arashiyama Rickshaw Tour (Ebisuya, private, 30 min – 2 hr) — arashiyamaRickshawTour
//          in klook-links;
//   226141 [Ebisuya Rickshaw] Private Charter Ride in Kyoto — six courses, 30/45/70 min in
//          Arashiyama and in Higashiyama; up to two adults per rickshaw;
//   1032   Kyoto Higashiyama Rickshaw Tour (Ebisuya);
//   117907 Hiroshima Station Okonomiyaki Class — 1 hr 30 min with Otafuku, English or
//          Japanese (the same class also appears under 46920);
//   146749 Hiroshima: Okonomiyaki & Japanese Sweets Cooking Class — 1.5 hr with a home-cooking
//          instructor, okonomiyaki then warabimochi and matcha, meets at 3-3-1 Otemachi.
// Not used: 46963 — the URL says okonomiyaki but the indexed page is a 3-hour evening food
// tour from Orizuru Tower, so what it includes cannot be stated.
// Neither page is in data/klook-adids.json pages (spare is empty), so the links fall back to
// ?aid=119070. No Klook price appears on either page.
// ---------------------------------------------------------------------------

// --- Arashiyama rickshaws (6.5%) -------------------------------------------

/** Ebisuya's Kyoto charter: 30/45/70-min courses in Arashiyama and in Higashiyama (226141). */
export const ebisuyaKyotoCharter: KlookTour = {
  title: "[Ebisuya Rickshaw] Private Charter Ride in Kyoto",
  desc: "Six fixed courses, three in Arashiyama and three in Higashiyama, of 30, 45 or 70 minutes; up to two adults per rickshaw",
  url: klookLink("https://www.klook.com/en-US/activity/226141-ebisuya-rickshaw-private-charter-ride-in-kyoto/"),
};

/** Ebisuya's Higashiyama branch, for a rickshaw near Kiyomizu-dera instead (1032). */
export const higashiyamaRickshawTour: KlookTour = {
  title: "Kyoto Higashiyama Rickshaw Tour",
  desc: "An Ebisuya rickshaw in Higashiyama, the Kiyomizu-dera and Kodai-ji side of Kyoto, as a private ride with the puller as guide",
  url: klookLink("https://www.klook.com/en-US/activity/1032-higashiyama-rickshaw-tour-kyoto/"),
};

// --- Hiroshima okonomiyaki classes (6.5%) ----------------------------------

/** Otafuku's OKOSTA class beside Hiroshima Station, 1 hr 30 min, English or Japanese (117907). */
export const hiroshimaOkonomiyakiOkosta: KlookTour = {
  title: "Hiroshima Station Okonomiyaki Class",
  desc: "Ninety minutes at a real teppan beside Hiroshima Station, cooking Hiroshima-style okonomiyaki with Otafuku's staff and eating it off the griddle",
  url: klookLink("https://www.klook.com/en-US/activity/117907-hiroshima-station-okonomiyaki-class/"),
};

/** Okonomiyaki, then warabimochi and matcha, with a home-cooking instructor in Otemachi (146749). */
export const hiroshimaOkonomiyakiSweets: KlookTour = {
  title: "Hiroshima: Okonomiyaki & Japanese Sweets Cooking Class",
  desc: "A 1.5-hour class in Otemachi: Hiroshima-style okonomiyaki on a teppan grill, then warabimochi and whisked matcha",
  url: klookLink("https://www.klook.com/en-US/activity/146749-hiroshima-okonomiyaki-japanese-sweets-cooking-class/"),
};

const esim = { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url };

/** Under the Arashiyama rickshaw table: 6.5% ride, kimono and train, 20% data. */
export const arashiyamaRickshawSameDayCards: KlookSameDayCard[] = [
  {
    label: arashiyamaRickshawTour.title,
    kind: "Rickshaw · Togetsukyo",
    ctaLabel: "Check the Arashiyama rickshaw →",
    url: arashiyamaRickshawTour.url,
    why: "Ebisuya's own Arashiyama branch: a private rickshaw from 30 minutes, leaving from the north end of Togetsukyo Bridge.",
  },
  {
    label: kyotoKimonoOokiniArashiyama.title,
    kind: "Kimono · Arashiyama",
    ctaLabel: "Check the kimono rental →",
    url: kyotoKimonoOokiniArashiyama.url,
    why: "Three minutes from the bamboo grove and the bridge, so you can dress first and ride in kimono.",
  },
  {
    label: saganoRomanticTrainTicket.title,
    kind: "Train · Sagano",
    ctaLabel: "Check the Sagano train →",
    url: saganoRomanticTrainTicket.url,
    why: "The scenic train starts at Torokko Saga, in the same Sagano area the rickshaw routes cover, so it fits before or after the ride.",
  },
  { ...esim, kind: "Data", why: "The puller takes photos on your phone, and the booking voucher sits on it too." },
];

/** Under the okonomiyaki class table: 6.5% class and tour, 5% shinkansen, 20% data. */
export const okonomiyakiClassSameDayCards: KlookSameDayCard[] = [
  {
    label: hiroshimaOkonomiyakiOkosta.title,
    kind: "Class · Hiroshima Station",
    ctaLabel: "Check the station class →",
    url: hiroshimaOkonomiyakiOkosta.url,
    why: "Otafuku's own studio, two minutes on foot from JR Hiroshima Station — the class to book on an arrival or departure day.",
  },
  {
    label: hiroshimaPeaceHalfDayTour.title,
    kind: "Tour · Peace Park",
    ctaLabel: "Check the Peace Park tour →",
    url: hiroshimaPeaceHalfDayTour.url,
    why: "The museum and the Atomic Bomb Dome in the morning, then a 13:00 or 18:30 class back by the station.",
  },
  {
    label: shinkansenOsakaHiroshima.title,
    kind: "Train · shinkansen",
    ctaLabel: "Check Osaka → Hiroshima →",
    url: shinkansenOsakaHiroshima.url,
    why: "The class is beside the station, so a fixed train time and a fixed class slot fit on the same day.",
  },
  { ...esim, kind: "Data", why: "Booking emails and the map pin to the studio both live on your phone." },
];
