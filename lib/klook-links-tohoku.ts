import {
  ginzanOnsenRyokanMatsumoto,
  ginzanZaoFoxVillageTourFromSendai,
  jrEastPass,
  klookEsim,
  klookLink,
  zaoGinzanDayTourFromSendai,
  zaoGinzanTwoDayOnsenTour,
  zaoSnowMonsterIlluminationTour,
  type KlookSameDayCard,
  type KlookTour,
  type KlookTripPrepItem,
} from "./klook-links";

// ---------------------------------------------------------------------------
// Tohoku winter itinerary, added 3 Dec 2026 (task-jtk-20261203-01).
//
// New listings, confirmed in the www.klook.com search index on 3 Dec 2026:
//   japan-rail/shinkansen/28-tokyo/sendai-station  Tokyo → Sendai shinkansen route page (en-US).
//   hotels/city/17384-sendai-hotels                Sendai city hotel list (en-PH / no-locale in the
//                                                  index; the en-US destination c17384-sendai exists).
//   hotels/city/16303-yamagata-hotels              Yamagata city hotel list (no-locale in the index).
//   destination/p50148844-zao-onsen-ski-resort/3-hotel  Zao Onsen hotels (en-US).
// Reused: the Zao / Ginzan tours (178500, 184587, 167311, 80347), Ginzan Onsen Ryokan
// Matsumoto (1263365), the JR EAST PASS (1418) and the eSIM.
// The page is not in data/klook-adids.json pages (spare is empty), so links fall back to
// ?aid=119070. No Klook price appears on the page.
// ---------------------------------------------------------------------------

export const shinkansenTokyoSendai: KlookTour = {
  title: "Tokyo → Sendai shinkansen tickets",
  desc: "Klook's Tohoku Shinkansen route page for Tokyo to Sendai, booked by date and seat class",
  url: klookLink("https://www.klook.com/en-US/japan-rail/shinkansen/28-tokyo/sendai-station/"),
};

export const sendaiHotelsUrl = klookLink("https://www.klook.com/en-US/hotels/city/17384-sendai-hotels/");
export const yamagataHotelsUrl = klookLink("https://www.klook.com/en-US/hotels/city/16303-yamagata-hotels/");
export const zaoOnsenHotelsUrl = klookLink("https://www.klook.com/en-US/destination/p50148844-zao-onsen-ski-resort/3-hotel/");

const esim = { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url };

/** Before-you-go block: 6.5% hotels and tours, 5% pass, 2% shinkansen, 20% data. */
export const tohokuWinterTripPrep: KlookTripPrepItem[] = [
  {
    label: "Hotels in Sendai",
    ctaLabel: "Check Sendai hotels →",
    url: sendaiHotelsUrl,
    why: "Night 1. A hotel by Sendai Station keeps the Day 2 bus to Yamagata (or the direct winter bus to Zao) a short walk away.",
  },
  {
    label: "Hotels in Zao Onsen",
    ctaLabel: "Check Zao Onsen hotels →",
    url: zaoOnsenHotelsUrl,
    why: "Night 2 on a light-up night: the ropeway is 10 minutes on foot, so the lit snow monsters (17:00–21:00) need no last bus.",
    guide: { href: "/guides/attractions/zao-snow-monsters-tour", label: "Zao guide →" },
  },
  {
    label: "Hotels in Yamagata",
    ctaLabel: "Check Yamagata hotels →",
    url: yamagataHotelsUrl,
    why: "Night 2 the other way: the last Zao bus reaches Yamagata Station at 20:27, and the Tsubasa to Oishida leaves from the same station on Day 3.",
  },
  {
    label: "A ryokan in Ginzan Onsen (Ryokan Matsumoto)",
    ctaLabel: "Check the Ginzan ryokan →",
    url: ginzanOnsenRyokanMatsumoto.url,
    why: "Night 3, the reason for the trip: the gas lamps after the day visitors' last shuttle leaves at 19:30.",
    guide: { href: "/guides/attractions/ginzan-onsen-tour", label: "Ginzan guide →" },
  },
  {
    label: jrEastPass.title,
    ctaLabel: "Check the JR EAST PASS →",
    url: jrEastPass.url,
    why: "¥35,000 for 5 days against ¥25,820 of JR tickets on this route — it pays only if you add more of Tohoku.",
    guide: { href: "/guides/transport/jr-east-pass", label: "Does it pay? →" },
  },
  {
    label: shinkansenTokyoSendai.title,
    ctaLabel: "Check Tokyo → Sendai tickets →",
    url: shinkansenTokyoSendai.url,
    why: "Day 1's seat: the Hayabusa takes 90–98 minutes and costs ¥11,430 reserved at JR East's regular-season price.",
  },
  {
    ...esim,
    why: "Ropeway status, the Ginzan shuttle ticket and its printed return time, and bus times in the snow are all on your phone.",
  },
];

/** Under the shinkansen and pass tables: 6.5% tours and hotels, 20% data. */
export const tohokuWinterSameDayCards: KlookSameDayCard[] = [
  {
    label: zaoGinzanDayTourFromSendai.title,
    kind: "Day tour",
    ctaLabel: "Check the Sendai day tour →",
    url: zaoGinzanDayTourFromSendai.url,
    why: "Days 2 and 3 squeezed into one coach day from Sendai, if the trip has only three days.",
  },
  {
    label: zaoSnowMonsterIlluminationTour.title,
    kind: "Evening tour",
    ctaLabel: "Check the illumination tour →",
    url: zaoSnowMonsterIlluminationTour.url,
    why: "The lit snow monsters from Sendai with the transfer included, for a Day 1 evening instead of a night in Zao.",
  },
  {
    label: zaoGinzanTwoDayOnsenTour.title,
    kind: "2-day tour",
    ctaLabel: "Check the 2-day tour →",
    url: zaoGinzanTwoDayOnsenTour.url,
    why: "The Zao and Ginzan days as one booking with an onsen-hotel night, for anyone who would rather not time the buses.",
  },
  {
    label: ginzanZaoFoxVillageTourFromSendai.title,
    kind: "Day tour",
    ctaLabel: "Check the Fox Village tour →",
    url: ginzanZaoFoxVillageTourFromSendai.url,
    why: "Another Sendai coach day with Zao, Ginzan and the Zao Fox Village; the listing says the Ginzan shuttle and ropeway are paid on the day.",
  },
  {
    ...esim,
    kind: "Data",
    why: "Snow delays, the ropeway's wind stops and the Ginzan entry queue reach you on the phone from December to March.",
  },
];
