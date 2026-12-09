import { klookLink, type KlookTour } from "./klook-links";

// ---------------------------------------------------------------------------
// sapporo-to-furano and tomamu-ice-village, task jtk-20261209-02 (9 Dec 2026).
//
// Every activity / hotel id below is in the www.klook.com search index on 9 Dec 2026
// (16837 en-HK, 90332 en-US / en-MY, 454500 hotel detail). Klook answers automated
// product-page reads with HTTP 403, so no Klook price is printed. No ad id was free
// (spare = 0): the links go out as ?aid=119070.
// ---------------------------------------------------------------------------

/** Furano Ski Resort shuttle from Sapporo or New Chitose — the 5% transfer band. */
export const furanoResortShuttleBus: KlookTour = {
  title: "Furano Ski Resort shuttle bus from Sapporo / New Chitose Airport",
  desc: "A booked shared bus between Sapporo or New Chitose Airport and Furano Ski Resort, with room for ski bags in the hold",
  url: klookLink("https://www.klook.com/en-US/activity/16837-bus-transfer-furano-ski-resort-sapporo-new-chitose-airport/"),
};

/** Tomamu resort shuttle to and from Sapporo — the 5% transfer band. */
export const tomamuResortShuttleBus: KlookTour = {
  title: "Tomamu resort shuttle bus from / to Sapporo",
  desc: "A booked shared bus between Sapporo and Hoshino Resorts Tomamu, about 3 hours, one suitcase plus ski equipment per person",
  url: klookLink("https://www.klook.com/en-US/activity/90332-tomamu-hokkaido-shuttle-bus/"),
};

/** Tomamu The Tower, the hotel whose guests enter the Ice Village free — the 6.5% hotel band. */
export const tomamuTheTowerHotelUrl = klookLink("https://www.klook.com/en-US/hotels/detail/454500-tomamu-the-tower-by-hoshino-resorts-/");

/** Furano hotel list (same destination page as the Hokkaido 7-day stay table). */
export const furanoHotelsUrl = klookLink("https://www.klook.com/en-US/destination/c85051-furano/3-hotel/");
