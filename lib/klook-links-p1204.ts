import {
  kantoKansaiLuggageDelivery,
  klookEsim,
  klookLink,
  kuromonDotonboriSmallGroupTour,
  naritaHanedaLimousineBus,
  osakaAmazingPass,
  osakaCastleNishinomaruWalkingTour,
  osakaStayAreas,
  whereToStayOsakaAreas,
  shinkansenTokyoOsaka,
  tokyoHotelAirportLuggageDelivery,
  tokyoPrivateAirportTransfer,
  type KlookSameDayCard,
  type KlookTour,
  type KlookTripPrepItem,
} from "./klook-links";

// ---------------------------------------------------------------------------
// narita-to-haneda-transfer and tokyo-to-osaka-night-bus, added 4 Dec 2026
// (task-jtk-20261204-02).
//
// Every listing below was found in the www.klook.com search index on 4 Dec 2026 (Klook
// answers automated reads of /activity/ pages with 403):
//   167353 Limousine Bus between Haneda Airport and Narita Airport (QR boarding, two
//          checked pieces up to 30 kg each, 50 x 60 x 120 cm);
//   23053  Private Haneda / Narita airport transfers (index snippets list a Narita–Haneda
//          private transfer among its routes);
//   17274  Tokyo – Osaka/Kyoto Night Bus by VIP Liner (one suitcase up to 30 kg in the hold,
//          seat and departure time assigned, not chosen);
//   143133 Tokyo & Disney Area – Osaka Night Bus;
//   japan-bus/28-tokyo/29-osaka/ — Klook's Tokyo → Osaka bus route page (several operators).
// Neither page is in data/klook-adids.json pages (spare is empty), so the links fall back to
// ?aid=119070. No Klook price appears on either page.
// ---------------------------------------------------------------------------

/** VIP Liner night bus, Tokyo → Osaka / Kyoto (17274). 5%. */
export const vipLinerNightBusTokyoOsaka: KlookTour = {
  title: "Tokyo – Osaka/Kyoto Night Bus by VIP Liner",
  desc: "An overnight coach from Tokyo to Osaka or Kyoto booked in English; the listing assigns the departure time and seat, and takes one suitcase of up to 30 kg in the hold",
  url: klookLink("https://www.klook.com/en-US/activity/17274-night-highway-bus-osaka-kyoto-tokyo/"),
};

/** Night bus from Tokyo and the Disney resort to Osaka (143133). 5%. */
export const disneyAreaOsakaNightBus: KlookTour = {
  title: "Tokyo & Disney Area – Osaka Night Bus",
  desc: "The overnight coach that also boards at the Tokyo Disney resort, for a last park day before Osaka",
  url: klookLink("https://www.klook.com/en-US/activity/143133-tokyo-disney-area-osaka-night-bus/"),
};

/** Klook's Tokyo → Osaka bus route page: several operators, by date. 5%. */
export const tokyoOsakaBusRoute: KlookTour = {
  title: "Tokyo to Osaka bus tickets (all operators)",
  desc: "Klook's route page for the Tokyo → Osaka coach, listing day and night buses from several operators for the date you pick",
  url: klookLink("https://www.klook.com/en-US/japan-bus/28-tokyo/29-osaka/"),
};

const esim = { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url };
const umedaHotels = osakaStayAreas[0].url;

/** Under the Narita–Haneda comparison table: 5% bus and transfer, 20% data. */
export const naritaHanedaSameDayCards: KlookSameDayCard[] = [
  {
    label: naritaHanedaLimousineBus.title,
    kind: "Bus · airport to airport",
    ctaLabel: "Check the Narita–Haneda bus →",
    url: naritaHanedaLimousineBus.url,
    why: "The direct coach as a QR code on your phone, so there is no ticket queue after landing; the listing takes two checked bags each.",
  },
  {
    label: tokyoPrivateAirportTransfer.title,
    kind: "Private car",
    ctaLabel: "Check the private transfer →",
    url: tokyoPrivateAirportTransfer.url,
    why: "For a family, a late landing after the last bus, or more bags than the hold takes: a car booked to the other airport's terminal.",
  },
  { ...esim, kind: "Data", why: "The bus timetable, your airline's check-in deadline and any gate change are all read on the phone between the two airports." },
];

/** Before-you-go block lower on the Narita–Haneda page. */
export const naritaHanedaTripPrep: KlookTripPrepItem[] = [
  {
    label: naritaHanedaLimousineBus.title,
    ctaLabel: "Check the Narita–Haneda bus →",
    url: naritaHanedaLimousineBus.url,
    why: "Book a seat once your arrival time is fixed; the coach is the one option with no change and a hold for big bags.",
    guide: { href: "/guides/transport/tokyo-airport-limousine-bus", label: "Limousine bus guide →" },
  },
  {
    label: tokyoHotelAirportLuggageDelivery.title,
    ctaLabel: "Check luggage delivery →",
    url: tokyoHotelAirportLuggageDelivery.url,
    why: "For a stopover with a night in Tokyo: the case goes from the hotel to the departure airport while you travel light.",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "Luggage delivery guide →" },
  },
  {
    label: tokyoPrivateAirportTransfer.title,
    ctaLabel: "Check the private transfer →",
    url: tokyoPrivateAirportTransfer.url,
    why: "Door to door between the two terminals for a group, or when you land after the last bus.",
  },
  { ...esim, why: "Data from the moment you land, for the bus app, the route search and your airline's messages." },
];

/** Under the shinkansen comparison (the 2% shinkansen button): 5% bus, 6.5% hotel, 20% data. */
export const nightBusSameDayCards: KlookSameDayCard[] = [
  {
    label: vipLinerNightBusTokyoOsaka.title,
    kind: "Night bus",
    ctaLabel: "Check the VIP Liner night bus →",
    url: vipLinerNightBusTokyoOsaka.url,
    why: "The overnight option booked in English: one fare, one suitcase in the hold, and the hotel night saved.",
  },
  {
    label: "Hotels near Umeda (Osaka Station)",
    kind: "Hotel · arrival",
    ctaLabel: "Check Umeda hotels →",
    url: umedaHotels,
    why: "Night buses set down at Osaka Station and Umeda between about 6:00 and 9:00; a hotel there will hold your bag until check-in.",
  },
  {
    label: shinkansenTokyoOsaka.title,
    kind: "Shinkansen",
    ctaLabel: "Check Tokyo → Osaka tickets →",
    url: shinkansenTokyoOsaka.url,
    why: "If the bus is sold out on your date, the Nozomi does the trip in about 2½ hours with no booking deadline.",
  },
  { ...esim, kind: "Data", why: "Stop numbers at Busta Shinjuku, the bus's live location and the route to your hotel at 6 a.m. are all on the phone." },
];

// ---------------------------------------------------------------------------
// Arrival-morning block for tokyo-to-osaka-night-bus, added 9 Dec 2026
// (task-jtk-20261209-04). The page's only sale so far was a 2% bus seat; the same reader
// lands in Osaka at 6:00–7:30 with a bag and a free morning, which is when the 5% pass and
// delivery and the 6.5% tours and hotels are decided. Every listing was found in the
// www.klook.com search index on 9 Dec 2026: 82312 Osaka Amazing Pass; 181340 Kuromon Market
// & Dotonbori small-group food tour (10:00 and 13:00 starts); 84795 Osaka Castle &
// Nishinomaru Garden join-in walking tour; 141959 LuggAgent same-day Kanto ⇄ Kansai hotel
// delivery; the Namba and Universal Studios Japan hotel searches. No Klook prices.
// ---------------------------------------------------------------------------

/** Directly under the night-bus buttons (2%): 5% pass and delivery, 6.5% tours and hotels, 20% data. */
export const nightBusArrivalCards: KlookSameDayCard[] = [
  {
    label: osakaAmazingPass.title,
    kind: "Pass · 1st day",
    ctaLabel: "Check the Osaka Amazing Pass →",
    url: osakaAmazingPass.url,
    why: "Subway and city buses from the bus stop, plus the Osaka Castle tower (from 9:00) and the Tombori river cruise — the whole arrival day on one pass.",
  },
  {
    label: kuromonDotonboriSmallGroupTour.title,
    kind: "Tour · morning",
    ctaLabel: "Check the Kuromon & Dotonbori tour →",
    url: kuromonDotonboriSmallGroupTour.url,
    why: "A 10:00 start a short walk from the Namba stops — breakfast in the market instead of waiting for check-in.",
  },
  {
    label: osakaCastleNishinomaruWalkingTour.title,
    kind: "Tour · morning",
    ctaLabel: "Check the Osaka Castle walk →",
    url: osakaCastleNishinomaruWalkingTour.url,
    why: "The castle grounds are open before the 9:00 tower opening; a guided walk fills the first morning with the bag left at the hotel.",
  },
  {
    label: "Hotels around Namba",
    kind: "Hotel · arrival",
    ctaLabel: "Check Namba hotels →",
    url: osakaStayAreas[1].url,
    why: "VIP Liner and several low-cost buses end at Namba; a hotel there holds your bag from the morning — ask about early check-in when you book.",
  },
  {
    label: "Hotels near Universal Studios Japan",
    kind: "Hotel · USJ",
    ctaLabel: "Check USJ-area hotels →",
    url: whereToStayOsakaAreas[3].url,
    why: "Straight from the bus to the park: leave the case at a Universal City hotel and be at the gates for the morning.",
  },
  {
    label: kantoKansaiLuggageDelivery.title,
    kind: "Luggage · 5%",
    ctaLabel: "Check same-day luggage delivery →",
    url: kantoKansaiLuggageDelivery.url,
    why: "The fix for the bus's one-case hold limit: hand the big case to your Tokyo hotel before 11:00 and it reaches the Osaka hotel by 21:00 the same day.",
  },
  { ...esim, kind: "Data", why: "Maps to the luggage counter, the hotel and the first train at 6 a.m. — and the bus company's boarding email the night before." },
];

/** Before-you-go block lower on the night-bus page. */
export const nightBusTripPrep: KlookTripPrepItem[] = [
  {
    label: tokyoOsakaBusRoute.title,
    ctaLabel: "Compare Tokyo → Osaka buses →",
    url: tokyoOsakaBusRoute.url,
    why: "Day and night coaches from several operators on one page for your date — the cheap seats go first on Friday and holiday nights.",
  },
  {
    label: disneyAreaOsakaNightBus.title,
    ctaLabel: "Check the Disney-area night bus →",
    url: disneyAreaOsakaNightBus.url,
    why: "Boards at the Tokyo Disney resort, so the last Tokyo day can be a park day with no trip back into the city.",
    guide: { href: "/guides/transport/tokyo-to-osaka-shinkansen", label: "Or take the shinkansen →" },
  },
  {
    label: "Hotels near Umeda (Osaka Station)",
    ctaLabel: "Check Umeda hotels →",
    url: umedaHotels,
    why: "Somewhere to leave the case and shower after a 6 a.m. arrival.",
    guide: { href: "/guides/attractions/where-to-stay-in-osaka", label: "Where to stay in Osaka →" },
  },
  { ...esim, why: "The bus company's e-ticket and boarding messages arrive by email or app, so data matters before you board." },
];
