import {
  dazaifuYanagawaDayTour,
  fukuokaStayAreas,
  fukuokaTouristCityPass,
  ghibliParkNagoyaBusTour,
  iseShrineOkageGuidedTour,
  jrKyushuRailPass,
  keioMtTakaoTicket,
  kintetsuRailPass,
  klookEsim,
  kobeFerrisKitanoArimaRokkoDayTour,
  kumanoShirahamaTwoDayTour,
  nagasakiSmallGroupDayTour,
  nagoyaParkStayAreas,
  osakaStayAreas,
  tokyoBaySunsetCruise,
  tokyoStayAreas,
  tokyoSubwayTicket,
  tokyoTowerHotelsUrl,
  yokohamaChinatownGourmetTicket,
  type KlookSameDayCard,
} from "./klook-links";
import { iseKumanoWakayamaAreaPass } from "./klook-links-a35";

// ---------------------------------------------------------------------------
// Task jtk-20261224-C01 (24 Dec 2026): "Book for the same day" cards directly under the
// main Klook button on ten page-one ticket pages that had only the lower "Same trip" grid.
// Bands: 6.5% hotels and tours, 5% passes and transport, 20% eSIM. No new Klook listing:
// every product is a constant already live on other pages. No Klook price is printed.
// ---------------------------------------------------------------------------

const esim = (why: string): KlookSameDayCard => ({
  kind: "Data",
  label: "Klook Japan eSIM",
  ctaLabel: "See eSIM options on Klook →",
  url: klookEsim.url,
  why,
});

const umedaHotels = osakaStayAreas[0].url;
const hakataHotels = fukuokaStayAreas[1].url;
const shinjukuHotels = tokyoStayAreas[0].url;
const tokyoStationHotels = tokyoStayAreas[1].url;
const nagoyaStationHotels = nagoyaParkStayAreas[0].url;

export const nijigenSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Hotel",
    label: "Hotels around Umeda (Osaka)",
    ctaLabel: "Check Umeda hotels →",
    url: umedaHotels,
    why: "The direct Nijigen no Mori highway bus leaves from Umeda, about 1h30m to the park.",
  },
  {
    kind: "Day tour",
    label: kobeFerrisKitanoArimaRokkoDayTour.title,
    ctaLabel: "Check the Kobe day tour →",
    url: kobeFerrisKitanoArimaRokkoDayTour.url,
    why: "Kobe is on the way to Awaji Island — a second day for the harbour, Kitano and Arima Onsen.",
  },
  esim("Advance tickets are time-slot QR codes, and the bus times are checked on a phone."),
];

export const marineWorldSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Hotel",
    label: "Hotels around Hakata Station",
    ctaLabel: "Check Hakata hotels →",
    url: hakataHotels,
    why: "The JR train to Uminonakamichi starts at Hakata: 11 minutes to Kashii, then 20 minutes on the Kashii Line.",
  },
  {
    kind: "Pass",
    label: fukuokaTouristCityPass.title,
    ctaLabel: "Check the Fukuoka Tourist City Pass →",
    url: fukuokaTouristCityPass.url,
    why: "One day of JR, subway, buses and the city ferry around Fukuoka.",
  },
  {
    kind: "Day tour",
    label: dazaifuYanagawaDayTour.title,
    ctaLabel: "Check the Dazaifu day tour →",
    url: dazaifuYanagawaDayTour.url,
    why: "The other day out of Hakata: Dazaifu Tenmangu and the Yanagawa river boat by coach.",
  },
  esim("Show times and the January show pause are posted on the aquarium's site — check them on the day."),
];

export const huisTenBoschSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Pass",
    label: jrKyushuRailPass.title,
    ctaLabel: "Check the JR Kyushu Rail Pass →",
    url: jrKyushuRailPass.url,
    why: "The Huis Ten Bosch limited express from Hakata (about 1h45m) is JR Kyushu; compare the pass with two return tickets.",
  },
  {
    kind: "Day tour",
    label: nagasakiSmallGroupDayTour.title,
    ctaLabel: "Check the Nagasaki day trip →",
    url: nagasakiSmallGroupDayTour.url,
    why: "Nagasaki city is the other day trip from Hakata, with Glover Garden and Peace Park.",
  },
  {
    kind: "Hotel",
    label: "Hotels around Hakata Station",
    ctaLabel: "Check Hakata hotels →",
    url: hakataHotels,
    why: "The limited express to Huis Ten Bosch Station starts at Hakata.",
  },
  esim("Web tickets enter by smartphone at the gate, so you need data on arrival."),
];

export const sagamikoSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Hotel",
    label: "Hotels around Shinjuku Station",
    ctaLabel: "Check Shinjuku hotels →",
    url: shinjukuHotels,
    why: "The JR Chuo Line to Sagamiko and the direct Sagamiko bus both start from Shinjuku.",
  },
  {
    kind: "Pass",
    label: keioMtTakaoTicket.title,
    ctaLabel: "Check the Keio Mt. Takao ticket →",
    url: keioMtTakaoTicket.url,
    why: "Mt. Takao is a few stops before Sagamiko — a morning walk, then the lights from 16:00.",
  },
  esim("Bus times from Sagamiko Station and the park calendar are checked on a phone."),
];

export const tokyoTowerSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Pass",
    label: tokyoSubwayTicket.title,
    ctaLabel: "Check the Tokyo Subway Ticket →",
    url: tokyoSubwayTicket.url,
    why: "Akabanebashi, Onarimon, Kamiyacho, Shibakoen and Daimon — all five subway stations for the tower are on it.",
  },
  {
    kind: "Cruise",
    label: tokyoBaySunsetCruise.title,
    ctaLabel: "Check the Tokyo Bay cruise →",
    url: tokyoBaySunsetCruise.url,
    why: "The same evening from the water, past Rainbow Bridge and the tower.",
  },
  {
    kind: "Hotel",
    label: "Hotels near Tokyo Tower",
    ctaLabel: "Check hotels near Tokyo Tower →",
    url: tokyoTowerHotelsUrl,
    why: "The Main Deck is open to 23:00 (last entry 22:30), so a hotel nearby makes the late slot easy.",
  },
  esim("Online tickets are QR codes on your phone."),
];

export const anpanmanSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Ticket",
    label: yokohamaChinatownGourmetTicket.title,
    ctaLabel: "Check the Chinatown ticket →",
    url: yokohamaChinatownGourmetTicket.url,
    why: "A day of Tokyu and Minatomirai Line rides from Shibuya plus a Chinatown meal — the museum is in Minatomirai.",
  },
  {
    kind: "Hotel",
    label: "Hotels around Tokyo Station",
    ctaLabel: "Check Tokyo Station hotels →",
    url: tokyoStationHotels,
    why: "A central base for a day in Yokohama and the rest of Tokyo.",
  },
  esim("Entry is a dated web ticket bought online, shown at the door."),
];

export const shimaSpainSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Pass",
    label: kintetsuRailPass.title,
    ctaLabel: "Check the Kintetsu Rail Pass →",
    url: kintetsuRailPass.url,
    why: "Ugata, the station for the park, is on Kintetsu from Osaka and Nagoya; limited express seats are extra.",
  },
  {
    kind: "Day tour",
    label: iseShrineOkageGuidedTour.title,
    ctaLabel: "Check the Ise Shrine tour →",
    url: iseShrineOkageGuidedTour.url,
    why: "Ise is on the same Kintetsu line — the second day of an Ise-Shima trip.",
  },
  esim("The Mie Kotsu bus times from Ugata are checked on a phone."),
];

export const kamogawaSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Hotel",
    label: "Hotels around Tokyo Station",
    ctaLabel: "Check Tokyo Station hotels →",
    url: tokyoStationHotels,
    why: "The JR Wakashio leaves Tokyo Station and the AQUSEA bus leaves Tokyo Midtown Yaesu next to it.",
  },
  esim("Show times change by day on the official schedule — check it on the morning you go."),
];

export const higashiyamaSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Day tour",
    label: ghibliParkNagoyaBusTour.title,
    ctaLabel: "Check the Ghibli Park tour →",
    url: ghibliParkNagoyaBusTour.url,
    why: "The other Nagoya day out, by coach from the city.",
  },
  {
    kind: "Hotel",
    label: "Hotels around Nagoya Station",
    ctaLabel: "Check Nagoya Station hotels →",
    url: nagoyaStationHotels,
    why: "The Higashiyama subway line to Higashiyama-koen starts at Nagoya Station.",
  },
  esim("Closed days and the evening light-up dates are on the zoo's site."),
];

export const adventureWorldSameDayCards: KlookSameDayCard[] = [
  {
    kind: "Pass",
    label: iseKumanoWakayamaAreaPass.title,
    ctaLabel: "Check the Ise-Kumano-Wakayama pass →",
    url: iseKumanoWakayamaAreaPass.url,
    why: "Covers the JR line to Shirahama from Osaka — compare it with a return limited express ticket.",
  },
  {
    kind: "Day tour",
    label: kumanoShirahamaTwoDayTour.title,
    ctaLabel: "Check the Shirahama & Nachi tour →",
    url: kumanoShirahamaTwoDayTour.url,
    why: "Two days from Osaka along the Shirahama coast to Nachi Taisha.",
  },
  esim("The park's hours change by date; check the calendar and bus times on a phone."),
];
