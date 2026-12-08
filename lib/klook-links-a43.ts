import { klookLink, type KlookTour } from "./klook-links";

// ---------------------------------------------------------------------------
// Ski lift ticket pages, task jtk-20261207-A43 (day 1, run 8 Dec 2026).
//
// Activity ids are from the www.klook.com search index on 8 Dec 2026 (Klook answers
// automated reads of product pages with HTTP 403, so no Klook price is printed on the
// pages; every yen figure there is the resort's or bus company's own, read that day).
// Hotel links are Klook destination hotel lists, the same /3-hotel/ pattern as
// zaoOnsenHotelsUrl (lib/klook-links-tohoku.ts) and the Hakuba area in lib/hotel-stay.ts.
// ---------------------------------------------------------------------------

/** Shiga Kogen — one ticket for all 18 areas (Shiga Kogen Ropeway Association). */
export const shigaKogenLiftTicket: KlookTour = {
  title: "Shiga Kogen all-area lift ticket (18 ski areas)",
  desc: "One ticket for the lifts and gondolas of all 18 Shiga Kogen ski areas, booked online before the day",
  url: klookLink("https://www.klook.com/en-US/activity/98082-japan-largest-snow-resort-18-ski-resorts-4areas/"),
};

/** Zao Onsen Ski Resort (Yamagata) — lift ticket. */
export const zaoOnsenLiftTicket: KlookTour = {
  title: "Zao Onsen Ski Resort lift ticket",
  desc: "An all-mountain lift ticket for Zao Onsen, collected from the kiosk at the base with the QR code sent by email",
  url: klookLink("https://www.klook.com/en-US/activity/137750-zao-onsen-ski-resort-lift-ticket/"),
};

/** SkiingNow rental shop, Zao branch. */
export const zaoOnsenSkiRental: KlookTour = {
  title: "Zao Onsen ski & snowboard rental (SkiingNow)",
  desc: "Ski or snowboard sets, boots, ski suits and helmets from a shop just outside the resort, with multi-day discounts",
  url: klookLink("https://www.klook.com/en-US/activity/182694-zao-onsen-ski-resort-ski-equipment-rental/"),
};

/** Hokkaido Ski Bus — Sapporo ⇔ Tomamu with the lift ticket handed out on the bus. */
export const tomamuSkiBusLiftTicket: KlookTour = {
  title: "Sapporo–Tomamu ski bus with lift ticket",
  desc: "A round-trip ski bus from Sapporo to Hoshino Resorts Tomamu, with the one-day lift ticket handed out on board",
  url: klookLink("https://www.klook.com/en-US/activity/17983-shared-bus-transfer-sapporo-tomamu-ski-resort-lift-ticket/"),
};

/** Hakuba Iwatake — 1-day lift ticket with optional gear and ski-suit rental. */
export const iwatakeLiftTicketRental: KlookTour = {
  title: "Hakuba Iwatake 1-day lift ticket + rental",
  desc: "A one-day Hakuba Iwatake lift ticket, with ski or snowboard gear and a ski suit as options",
  url: klookLink("https://www.klook.com/en-US/activity/134921-hakuba-iwatake-snowfield-1-day-lift-ticket-gear-ski-suits-rental/"),
};

/** Lotte Arai Resort (Myoko, Niigata) — 1-day Economy lift ticket. */
export const lotteAraiLiftTicket: KlookTour = {
  title: "Lotte Arai Resort 1-day lift ticket",
  desc: "A one-day Economy Class lift ticket for the gondola and lifts at Lotte Arai Resort in Myoko",
  url: klookLink("https://www.klook.com/en-US/activity/17525-lotte-hotel-resort-lift-ticket-tokyo/"),
};

/** Klook hotel lists by resort. */
export const shigaKogenHotelsUrl = klookLink("https://www.klook.com/en-US/destination/p50056986-shiga-kogen/3-hotel/");
export const tomamuHotelsUrl = klookLink("https://www.klook.com/en-US/destination/p60602432-tomamu/3-hotel/");
export const hakubaHotelsUrl = klookLink("https://www.klook.com/en-US/destination/p50304245-hakuba/3-hotel/");
export const lotteAraiResortHotelUrl = klookLink("https://www.klook.com/en-US/hotels/detail/244734-lotte-arai-resort/");
