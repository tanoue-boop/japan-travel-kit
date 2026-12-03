import {
  asakusaKimonoAiwafukuNo1,
  asakusaRickshawTour,
  klookEsim,
  klookLink,
  tokyoSubwayTicket,
  type KlookSameDayCard,
  type KlookTour,
} from "./klook-links";

// ---------------------------------------------------------------------------
// tokyo-ramen-tour and asakusa-rickshaw-tour, added 3 Dec 2026 (task-jtk-20261203-02).
//
// Every listing below was found in the www.klook.com search index on 3 Dec 2026 (Klook
// answers automated reads of /activity/ pages with 403). Neither page is in
// data/klook-adids.json pages (spare is empty), so the links fall back to ?aid=119070.
// No Klook price appears on either page.
//
// Not used: 160808 "6 Mini Bowls Ramen Tasting Tour" — its indexed page describes a
// Shibuya Scramble Crossing food tour instead, so what it includes cannot be stated.
// No Klook ramen tour states halal food; the only Ikebukuro ramen listing (121634) is a
// cooking class, which belongs on tokyo-cooking-class.
// ---------------------------------------------------------------------------

// --- Tokyo ramen tours (6.5%) ----------------------------------------------

/** 6 mini bowls from a choice of 11 at 3 shops in 3 neighbourhoods incl. Shibuya; English guide (28333). */
export const ramenTastingTour: KlookTour = {
  title: "Tokyo Ramen Tasting Tour",
  desc: "Six mini bowls chosen from 11 ramen, at three shops in three Tokyo neighbourhoods including Shibuya, with an English-speaking guide",
  url: klookLink("https://www.klook.com/en-US/activity/28333-tokyo-ramen-tasting-tour/"),
};

/** 4 hours from Shinjuku Station, 3 award-winning shops; join-in or private; Chinese, English, Japanese (132301). */
export const ramenAwardWinningTour: KlookTour = {
  title: "Tokyo City, Award-Winning Ramen Restaurants Tasting Tour",
  desc: "Four hours from Shinjuku Station to three award-winning Shinjuku ramen shops, each with a different broth, as a join-in or private group",
  url: klookLink("https://www.klook.com/en-US/activity/132301-tokyo-city-award-winning-ramen-restaurants-tasting-tour/"),
};

/** Private, 2 hours in Shinjuku, ramen at two places, tailored to dietary needs; English/Japanese (101450). */
export const ramenPrivateShinjuku: KlookTour = {
  title: "2 Hr Private Tokyo Shinjuku Ramen Experience",
  desc: "A private two-hour ramen walk in Shinjuku: a heartier and a lighter bowl at two shops, picked around your tastes and dietary needs",
  url: klookLink("https://www.klook.com/en-US/activity/101450-2-hr-private-tokyo-ramen-experience-shinjuku/"),
};

/** Shibuya, 2 hours (11:00–13:00 slot), 4 mini vegan ramen bowls, English guide, Hachiko exit (103249). */
export const ramenVeganShibuya: KlookTour = {
  title: "Shibuya Half-Day Small Group Vegan Ramen Food Tour",
  desc: "A two-hour small-group walk from Shibuya's Hachiko exit with four mini vegan ramen bowls and an English-speaking guide; vegan and vegetarian",
  url: klookLink("https://www.klook.com/en-US/activity/103249-tokyo-join-2-hr-walking-tour-vegan-vegetarian-ramen/"),
};

/** Tokyo food-tour category — every food tour on one page, for a full date. */
export const tokyoFoodToursKlook = klookLink("https://www.klook.com/en-US/destination/c28-tokyo/1005-food-tours/");

// --- Asakusa rickshaws (6.5%) ----------------------------------------------
// 1033 (Ebisuya, 30 min – 2 hr, private with guide) is asakusaRickshawTour in klook-links.

/** Tokyo Rickshaw (Tokyo Rikisha): 30 min – 1 hr, four courses, from Kaminarimon, dogs allowed (96471). */
export const asakusaRickshawDogs: KlookTour = {
  title: "Asakusa rickshaw experience (dogs can ride together)",
  desc: "30 minutes to 1 hour from in front of Kaminarimon on one of four courses: Edo-style downtown, Showa retro downtown, Tokyo Skytree or Matsuchiyama",
  url: klookLink("https://www.klook.com/en-US/activity/96471-asakusa-rickshaw-experience-dogs-ride-together-tokyo/"),
};

/** Private 3-hour tour: tempura at Tempura Asakusa SAKURA and a rickshaw before or after; English staff (153486). */
export const asakusaRickshawTempura: KlookTour = {
  title: "Private Tour: Asakusa Traditional Rickshaw & Japanese Tempura Course",
  desc: "A private three-hour half day: a tempura meal at Tempura Asakusa SAKURA with a drink, and a rickshaw ride before or after it",
  url: klookLink("https://www.klook.com/en-US/activity/153486-private-tour-asakusa-traditional-rickshaw-japanese-tempura-course/"),
};

/** Rickshaw in Asakusa + water bus to Odaiba + DiverCity coupon; meets at Asakusa 1-34-2 (94752). */
export const asakusaRickshawCruise: KlookTour = {
  title: "Asakusa rickshaw tour & Daiba cruise experience",
  desc: "A rickshaw guide in Asakusa, then the river cruise to Odaiba with a DiverCity Tokyo Plaza shopping coupon; meets at Asakusa 1-34-2",
  url: klookLink("https://www.klook.com/en-US/activity/94752-asakusa-rickshaw-tour-odaiba-cruise-experience-tokyo-tokyo/"),
};

const esim = { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url };

/** Under the ramen-tour table: 6.5% tours, 5% subway pass, 20% data. */
export const ramenTourSameDayCards: KlookSameDayCard[] = [
  {
    label: ramenTastingTour.title,
    kind: "Tour · Shibuya and two more areas",
    ctaLabel: "Check the tasting tour →",
    url: ramenTastingTour.url,
    why: "The most bowls on one booking: six minis from a list of 11, so a first ramen day covers several styles.",
  },
  {
    label: ramenAwardWinningTour.title,
    kind: "Tour · Shinjuku",
    ctaLabel: "Check the Shinjuku tour →",
    url: ramenAwardWinningTour.url,
    why: "Three award-winning shops and three broths in four hours, starting at Shinjuku Station.",
  },
  {
    label: tokyoSubwayTicket.title,
    kind: "Pass · subway",
    ctaLabel: "Check the Tokyo Subway Ticket →",
    url: tokyoSubwayTicket.url,
    why: "Shibuya and Shinjuku are both on the Fukutoshin Line, so the ride to the meeting point and home again is on the pass.",
  },
  { ...esim, kind: "Data", why: "Meeting points are map pins, and the voucher is shown on the phone." },
];

/** Under the rickshaw table: 6.5% rides and kimono, 5% subway pass, 20% data. */
export const rickshawSameDayCards: KlookSameDayCard[] = [
  {
    label: asakusaRickshawTour.title,
    kind: "Rickshaw · Kaminarimon",
    ctaLabel: "Check the Ebisuya rickshaw →",
    url: asakusaRickshawTour.url,
    why: "A private rickshaw with a guide, 30 minutes to 2 hours, from the stand east of Kaminarimon.",
  },
  {
    label: asakusaKimonoAiwafukuNo1.title,
    kind: "Kimono · Asakusa",
    ctaLabel: "Check the kimono rental →",
    url: asakusaKimonoAiwafukuNo1.url,
    why: "Dress first, ride second: the rickshaw photos under the Kaminarimon lantern are the reason most people pair them.",
  },
  {
    label: tokyoSubwayTicket.title,
    kind: "Pass · subway",
    ctaLabel: "Check the Tokyo Subway Ticket →",
    url: tokyoSubwayTicket.url,
    why: "Asakusa is on the Ginza and Toei Asakusa lines, and Skytree is two stops away on the same pass.",
  },
  { ...esim, kind: "Data", why: "The rickshaw puller takes photos on your phone, and the booking voucher sits on it too." },
];
