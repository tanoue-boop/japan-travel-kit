import {
  jrKansaiAreaPass3276,
  klookEsim,
  klookLink,
  kyotoHighlightBusTour,
  kyotoNaraArashiyamaTour,
  kyotoNaraKiyomizuTour,
  kyotoStayAreas,
  tsukijiCultureFoodTour,
  type KlookSameDayCard,
  type KlookTour,
  type KlookTripPrepItem,
} from "./klook-links";

// ---------------------------------------------------------------------------
// osaka-to-kyoto and tokyo-sushi-making-class, added 2 Dec 2026 (task-jtk-20261202-02).
//
// Every listing below was found in the www.klook.com search index on 2 Dec 2026 (Klook
// answers automated reads of /activity/ pages with 403). Neither page is in
// data/klook-adids.json pages (spare is empty), so the links fall back to ?aid=119070.
// No Klook price appears on either page.
//
// Not used: a "Kansai One Pass" listing — none exists on Klook, and the KANSAI ONE PASS
// IC card itself is being wound down (see kansai-area-pass).
// ---------------------------------------------------------------------------

/** Kansai Railway Pass (formerly Kansai Thru Pass): private railways incl. Hankyu and Keihan. 5%. */
export const kansaiRailwayPass: KlookTour = {
  title: "Kansai Railway Pass (2 or 3 days)",
  desc: "The private-railway pass for Osaka, Kyoto, Kobe, Nara, Himeji and Wakayama — Hankyu and Keihan included, JR not; Keihan limited-express seats and other surcharged trains need an extra ticket",
  url: klookLink("https://www.klook.com/en-US/activity/1329-kansai-thru-pass-osaka/"),
};

// --- Tokyo sushi-making classes (6.5%) -------------------------------------
// Area, length, language and format as each listing states them in the index on
// 2 Dec 2026. "Kids" is only "Yes" where the listing itself says children are welcome.

/** Shinbashi — the class tokyo-cooking-class already compares (122869). */
export const sushiClassShinbashi: KlookTour = {
  title: "Tokyo Sushi Making Experience & Japanese Cooking Class (Shinbashi)",
  desc: "A 1 hr 30 min join-in group class in Shinbashi with English-speaking staff: maki with temari sushi, or maki with nigiri",
  url: klookLink("https://www.klook.com/en-US/activity/122869-tokyo-sushi-making-experience-japanese-cooking-class/"),
};

/** Tsukiji Outer Market — pro sushi chef plus an English-speaking host (120548). */
export const sushiClassTsukiji: KlookTour = {
  title: "Sushi Making Class at Tsukiji Fish Market (90 min)",
  desc: "A 90-minute class at Tsukiji Outer Market: a professional sushi chef with an English-speaking host, and children welcome",
  url: klookLink("https://www.klook.com/en-US/activity/120548-sushi-making-class-at-tsukiji-fish-market-90-min-cooking-experience/"),
};

/** Asakusa — "Sushi Making Tokyo", 1 min from the station (37422). */
export const sushiClassAsakusa: KlookTour = {
  title: "Sushi Making Tokyo (Asakusa)",
  desc: "A 1 hr 40 min class a minute from Asakusa Station with English-speaking staff: rolls and authentic sushi, join-in or private group",
  url: klookLink("https://www.klook.com/en-US/activity/37422-instagrammable-cooking-class-casual-tokyo/"),
};

/** Shibuya listing near Tokyo Tower — nigiri and California rolls (154406). */
export const sushiClassTokyoTower: KlookTour = {
  title: "Sushi-Making Class near Tokyo Tower",
  desc: "A 1 hr 30 min hands-on class for nigiri and California rolls, with vegan, vegetarian or halal on request",
  url: klookLink("https://www.klook.com/en-US/activity/154406-sushi-making-class-tokyo-shibuya/"),
};

/** Asakusa — private class at Tama Sushi (133122). */
export const sushiClassTamaSushiAsakusa: KlookTour = {
  title: "Asakusa Sushi Making at Tama Sushi (private)",
  desc: "A 1-hour private class in English at a sushi shop open since 1924, with a certificate to take home",
  url: klookLink("https://www.klook.com/en-US/activity/133122-asakusa-sushi-making-at-tama-sushi/"),
};

/** Meguro — 2-hour join-in class with a professional chef (103554). */
export const sushiClassMeguroChef: KlookTour = {
  title: "2 Hour Join-In Sushi-Making Class with a Professional Chef",
  desc: "A 2-hour join-in class: rice, knife work, fresh wasabi and tamagoyaki with a professional chef",
  url: klookLink("https://www.klook.com/en-US/activity/103554-2-hour-join-tokyo-class-sushi-making-class-professional-chef/"),
};

/** Nerima — 3-hour class in a local home kitchen (103390). */
export const sushiClassHomeKitchen: KlookTour = {
  title: "3 Hour Tokyo Home Kitchen Sushi-Making",
  desc: "A 3-hour class in a local home kitchen with a recipe book to take home",
  url: klookLink("https://www.klook.com/en-US/activity/103390-3-hour-join-tokyo-class-tokyo-home-kitchen-sushi-making/"),
};

/** Tokyo cooking-class category — every class on one page, for a full date. */
export const tokyoCookingClassesKlook = klookLink("https://www.klook.com/en-US/destination/c28-tokyo/1042-cooking-classes/");

const esim = { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url };
const kyotoStationHotels = kyotoStayAreas[0].url;

/** Under the Osaka–Kyoto comparison table: 5% passes, 6.5% tours and hotels, 20% data. */
export const osakaToKyotoSameDayCards: KlookSameDayCard[] = [
  {
    label: jrKansaiAreaPass3276.title,
    kind: "Pass · JR",
    ctaLabel: "Check the Kansai Area Pass →",
    url: jrKansaiAreaPass3276.url,
    why: "JR West's pass covers the Special Rapid to Kyoto and the HARUKA from Kansai Airport, not the shinkansen. It pays when the airport run is on the same days.",
  },
  {
    label: kansaiRailwayPass.title,
    kind: "Pass · Hankyu & Keihan",
    ctaLabel: "Check the Kansai Railway Pass →",
    url: kansaiRailwayPass.url,
    why: "Hankyu and Keihan instead of JR, for when the trip ends in Gion or Kawaramachi rather than at Kyoto Station.",
  },
  {
    label: kyotoNaraArashiyamaTour.title,
    kind: "Day tour from Osaka",
    ctaLabel: "Check the Osaka departure →",
    url: kyotoNaraArashiyamaTour.url,
    why: "The Kyoto day with no train to work out: departs Osaka for Arashiyama, Nara and Fushimi Inari.",
  },
  {
    label: kyotoHighlightBusTour.title,
    kind: "Day tour in Kyoto",
    ctaLabel: "Check the Kyoto bus day →",
    url: kyotoHighlightBusTour.url,
    why: "Meets at Kyoto Station — take the train in, then let a guide do the cross-city routing.",
  },
  { ...esim, kind: "Data", why: "Platform numbers, delays and the bus from Kyoto Station are all checked on a phone." },
];

/** Before-you-go block lower on the Osaka–Kyoto page. */
export const osakaToKyotoTripPrep: KlookTripPrepItem[] = [
  {
    label: kyotoNaraKiyomizuTour.title,
    ctaLabel: "Check the Kyoto–Nara day →",
    url: kyotoNaraKiyomizuTour.url,
    why: "Kiyomizu-dera, Fushimi Inari and Nara Park in one booked day, departing Osaka or Kyoto.",
    guide: { href: "/guides/attractions/kyoto-1-day-itinerary", label: "Or plan it yourself →" },
  },
  {
    label: "Hotels near Kyoto Station",
    ctaLabel: "Check Kyoto Station hotels →",
    url: kyotoStationHotels,
    why: "For a second Kyoto day: the Special Rapid, the shinkansen and the city buses all start at Kyoto Station.",
    guide: { href: "/guides/attractions/where-to-stay-in-kyoto", label: "Where to stay →" },
  },
  {
    label: jrKansaiAreaPass3276.title,
    ctaLabel: "Check the Kansai Area Pass →",
    url: jrKansaiAreaPass3276.url,
    why: "Only worth it with the HARUKA or Nara and Himeji on the same days — one Osaka–Kyoto return is ¥1,160.",
    guide: { href: "/guides/attractions/kansai-area-pass", label: "Does it pay? →" },
  },
  { ...esim, why: "Route searches, the Kyoto bus app and the train home are all on the phone." },
];

/** Under the sushi-class table: 6.5% classes and tour, 20% data. */
export const sushiClassSameDayCards: KlookSameDayCard[] = [
  {
    label: sushiClassTsukiji.title,
    kind: "Class · Tsukiji",
    ctaLabel: "Check the Tsukiji class →",
    url: sushiClassTsukiji.url,
    why: "Pair it with the outer market the same morning; the listing says children are welcome.",
  },
  {
    label: sushiClassAsakusa.title,
    kind: "Class · Asakusa",
    ctaLabel: "Check the Asakusa class →",
    url: sushiClassAsakusa.url,
    why: "A minute from Asakusa Station, so it slots in before or after Senso-ji.",
  },
  {
    label: tsukijiCultureFoodTour.title,
    kind: "Market tour",
    ctaLabel: "Check the Tsukiji food tour →",
    url: tsukijiCultureFoodTour.url,
    why: "Eat sushi rather than make it: a guided outer-market walk with a sit-down sushi stop.",
  },
  { ...esim, kind: "Data", why: "Class meeting points are pins on a map, and the confirmation voucher sits on the phone." },
];
