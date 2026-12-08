import { klookLink, type KlookTour } from "./klook-links";

// ---------------------------------------------------------------------------
// Ski cards under the main CTA of the GALA Yuzawa pages, task jtk-20261208-P01
// (8 Dec 2026). Both activity ids were live in the www.klook.com search index on
// 8 Dec 2026 (Klook answers automated reads of product pages with HTTP 403, so no
// Klook price is printed). The older Yuzawa rental (148256) and Iwappara day trip
// (178055) did not come up in the same index search; these two did.
// ---------------------------------------------------------------------------

/** A rental shop at Echigo-Yuzawa Station's west exit, some plans with resort pick-up. */
export const sakuraYuzawaStationRental: KlookTour = {
  title: "Echigo Yuzawa ski & snowboard rental (Sakura, by the station)",
  desc: "A rental shop at the west exit of Echigo-Yuzawa Station; selected plans include pick-up and drop-off at the ski resorts, and multi-day plans are sold",
  url: klookLink("https://www.klook.com/en-US/activity/147665-echigo-yuzawa-ski-gear-rental-sakura-ski/"),
};

/** The coach day from Tokyo to Iwappara, in the same Yuzawa basin as GALA. */
export const iwapparaSkiDayTripTokyo: KlookTour = {
  title: "Yuzawa Iwappara snow play & ski day trip from Tokyo",
  desc: "Round-trip transport from Tokyo to Iwappara Ski Resort in Yuzawa, with ski rental as an option; sold as beginner-friendly",
  url: klookLink("https://www.klook.com/en-US/activity/181173-echigo-yuzawa-iwappara-ski-day-tour-from-tokyo/"),
};
