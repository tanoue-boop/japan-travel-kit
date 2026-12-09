import { klookLink, type KlookTour } from "./klook-links";

// ---------------------------------------------------------------------------
// Hakuba 5-day ski itinerary, task jtk-20261209-01 (9 Dec 2026).
//
// Both activity ids are in the www.klook.com search index on 9 Dec 2026 (en-US / en-AU
// pages). Klook answers automated product-page reads with HTTP 403, so no Klook price is
// printed. No ad id was free (spare = 0): the links go out as ?aid=119070.
// ---------------------------------------------------------------------------

/** Private ski lessons across Goryu, Happo-one, Iwatake and Tsugaike — the 6.5% lesson band. */
export const hakubaPrivateSkiLessons: KlookTour = {
  title: "Hakuba private ski lessons (Goryu, Happo-one, Iwatake, Tsugaike)",
  desc: "A private lesson with a certified school at the Hakuba resort you pick, taught in English or Chinese, with instructors for children",
  url: klookLink("https://www.klook.com/en-US/activity/174971-private-ski-lessons-in-hakuba-goryu-happo-one-iwatake-tsugaike/"),
};

/** Private snow monkey day with Hakuba among the pick-up areas. */
export const snowMonkeyPrivateTourHakuba: KlookTour = {
  title: "Snow Monkey private tour from Nagano, Nozawa, Hakuba or Matsumoto",
  desc: "A 5–9 hour private car day to Jigokudani with an English-speaking guide, starting from your Nagano-prefecture base — the way to see the monkeys without the bus and train changes from Hakuba",
  url: klookLink("https://www.klook.com/en-US/activity/165192-snow-monkey-private-tour-from-nagano-nozawa-hakuba-matsumoto-more/"),
};
