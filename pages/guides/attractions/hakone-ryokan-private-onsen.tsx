import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../components/KlookLink";
import KlookSameDayCards from "../../../components/KlookSameDayCards";
import KlookTourPicks from "../../../components/KlookTourPicks";
import KlookTripPrep from "../../../components/KlookTripPrep";
import styles from "../../../styles/BestEsimJapan.module.css";
import { checkedLabel } from "../../../lib/attraction-prices";
import {
  hakoneAshinokoHanaori,
  hakoneChisujiListing,
  hakoneFreepass,
  hakoneGinyu,
  hakoneGoraKadan,
  hakoneGoraKaraku,
  hakoneHotelIndigoGora,
  hakoneHotels,
  hakoneSetsugetsukaSuiun,
  hakoneTensuiSaryo,
  hakoneTokinoyuSetsugetsuka,
  hakoneKaiSengokuhara,
  hakoneKowakienMikawaya,
  hakoneKowakienTenyu,
  hakoneRyokanKyuan,
  hakoneRyokanSameDayCards,
  hakoneRyokanTripPrep,
  hakoneSusukinoharaIchinoyu,
  hakoneYoshiikeRyokan,
  hakoneYuyuListing,
} from "../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { articleJsonLd } from "../../../lib/structured-data";
import { EsimCtaBottom, EsimCtaTop } from "../../../components/EsimCta";
import Stay22Map from "../../../components/Stay22Map";
import type { KlookTour } from "../../../lib/klook-links";
import { tripcomHotelListUrl } from "../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../lib/agoda-links";
import { hreflangLinks } from "../../../components/Hreflang";

/**
 * Staying the night in Hakone, for the reader searching for a private onsen. Added
 * 7 Nov 2026 with four inns; widened to ten inns by area on 23 Nov 2026
 * (task-jtk-20261123-R08). hakone-day-trip-from-tokyo and hakone-free-pass cover the
 * day out; this page covers the room.
 *
 * Every inn in the table is bookable on Klook, and its room bath or reservable bath is
 * stated on the inn's own site:
 *
 *   yoshiike.org          (7 Nov) room types, 2 indoor reserved baths, FAQ on tattoos
 *   hakonekowakien-mikawaya.jp  (7 Nov) 10 of 25 rooms with an open-air bath, free family bath
 *   kyuan.jp              (7 Nov) 10 rooms: 2 open-air, 8 semi-open-air; reserved bath Ryujin
 *   gorakadan.com         (7 Nov) room categories; FAQ PDF dated 21 Oct 2026
 *   hakoneginyu.co.jp/en  (23 Nov) every room has a terrace open-air bath; meals in the room;
 *                         Ginyu Spa reservable 21:00 to 23:00; 3 min from Miyanoshita Station
 *   gora-karaku.orixhotelsandresorts.com  (23 Nov) a balcony onsen open-air bath in every
 *                         room; 3 private baths; Mutsuki dining; Odawara shuttle, 2 a day
 *   ten-yu.com            (23 Nov) all rooms open-air: 66 + 54 standard, 24 top floor, 6 special;
 *                         buffet at Dining Hakone; bus about 20 min, Gora shuttle about 10 min
 *   hoshinoresorts.com/en/hotels/kaisengokuhara  (23 Nov) a private outdoor bath on every
 *                         terrace; 16 rooms; 14:30 / 11:00; about 15 min by car from Gora
 *   ichinoyu.co.jp/facilities/susuki  (23 Nov) all rooms with an open-air bath; bus about
 *                         30 min to Daigatake, 1 min on foot; shabu-shabu dinner
 *   ashinoko-hanaori.orixhotelsandresorts.com  (23 Nov) open-air bath room types; 2
 *                         semi-open-air private baths, 40 min, ¥3,000; buffet; Gora shuttle
 *
 * Left out on purpose: Ryuguden (its only in-room baths are indoor), KAI Hakone (no room
 * bath on its own site), Gora Hanaougi (no official site found). Nothing here is first-hand.
 *
 * Prices, added 1 Dec 2026 (task-jtk-20261201-R04, the page re-cut as a list with prices).
 * All are the inn's own figures for two adults in one room, tax included, the lowest room
 * that has its own bath:
 *   go-ohr.reservation.jp (Karaku, Hanaori) and go-fujita-kanko.reservation.jp (Ten-yu
 *   fkg026, Mikawaya fkg027): the official booking pages, Wed 16 Dec 2026, non-member total.
 *   Hanaori ¥45,780 (casual twin with open-air bath, buffet plan with 2 meals; ¥43,060
 *   without the bath). Mikawaya ¥73,920 (renewed open-air bath room, winter early plan with
 *   2 meals; ¥42,240 for an annex room without a bath). Ten-yu ¥92,400 (buffet dinner and
 *   breakfast; ¥77,000 with breakfast only). Karaku ¥137,500 (East deluxe room, Mutsuki
 *   dinner and breakfast).
 *   hakoneginyu.co.jp/user01/2026rates-cal[250114].jpg: per person for 2 in a room, 2
 *   meals, service and tax included, ¥42,500 (Sora, season A) to ¥66,700 (Tsuki, season E).
 *   Year-end (31 Dec to 3 Jan) is the C rate plus ¥14,300.
 *   reserve.489ban.net/client/kyuan/0/plan: main-building rooms at a weekday standard rate
 *   of ¥45,000 to ¥53,000 per person.
 * Yoshiike, Gora Kadan, KAI Sengokuhara and Susukinohara Ichinoyu show prices only inside
 * a booking calendar, so the table sends readers to Klook for those. Klook's own hotel
 * prices are not quoted.
 *
 * CTA check, 7 Dec 2026 (task-jtk-20261207-04): Klook answers 403 to scripts and to a
 * headless browser, so the links were checked in the www.klook.com search index. The main
 * button's Hakone hotel page (destination c441, 3-hotel) and the inn pages used in the
 * buttons (Hakone Ginyu 915438 and the rest) are live; nothing was swapped. A same-day
 * block (Romancecar seat, two Hakone day tours) now sits under the main button, above every
 * Freepass link.
 *
 * 15 stays, 11 Dec 2026 (task-jtk-20261211-R08). Title re-cut to "Hakone Ryokan with Private
 * Onsen 2026" first (GSC 11 Nov to 8 Dec: 32.6 average position, the top results are lists of
 * 10 to 25 inns by area and price). Five inns added, each read on its own site that day:
 *   dormy-hotels.com/resort/hotels/setsugetsuka/room/  all 158 rooms have a cypress open-air
 *                         bath, "not onsen water"; 3 private open-air baths; 1 min from Gora
 *   dormy-hotels.com/resort/hotels/suiun/  every room a cypress open-air bath of natural onsen;
 *                         guests of junior-high age and over only; 5 min from Gora
 *   dormy-hotels.com/resort/hotels/sara/rooms/  all 56 rooms with an open-air bath (not onsen
 *                         water, except the 58 m² rooms); 2 private baths; 10 min from
 *                         Hakone-Yumoto, ¥200 shuttle. Not on Klook, so its row links the inn
 *   tensui-saryo.com/category03/  3 annex types with an onsen open-air bath, and main-building
 *                         rooms with open-air or semi-open-air baths; 2-3 min from Gora
 *   ihg.com/hotelindigo/.../hkhhg  "in-room onsen baths"; free Odawara shuttle, Gora pick-up;
 *                         100 rooms; minimum check-in age 18. Open-air is not stated
 * Prices: dormy-hotels.com/reserve/search-plan rendered with Playwright for Wed 16 Dec 2026,
 * 2 adults, per-person "from" figures doubled: Setsugetsuka ¥33,100 (2 meals), Suiun ¥43,500
 * (standard, 2 meals), Sara ¥25,100 (breakfast; no 2-meal plan on sale that night).
 * Klook IDs from the www.klook.com search index on 11 Dec.
 *
 * 19 Dec 2026 (task-jtk-20261219-R03, GSC 20 Nov to 17 Dec: 18.6 average position). Title left
 * as is: it has been changed twice (1 Dec R04, 11 Dec R08). Added, each read that day:
 *   area × budget × time-from-Hakone-Yumoto table (conclusion row) moved up under the Quick
 *   Answer, with the Stay22 map, Klook hotels, Trip.com (city 1165) and Agoda (hakone-jp) under it;
 *   a bath-type table (room bath / some room types / kashikiri / family bath / day use);
 *   hakoneyuryo.jp/spa/private/ and /price/: Kaden, 19 private open-air rooms, 120 min per room
 *     ¥10,400 / ¥11,400 (up to 2), ¥12,400 / ¥13,400 and ¥14,400 / ¥15,400 (up to 4), weekday /
 *     weekend, weekend rate 26 Dec to 3 Jan, online booking 1 month ahead to 15:00 the day before,
 *     last entry 18:00 weekdays / 19:00 weekends, free shuttle 3 min from Hakone-Yumoto. The
 *     English page still shows the old "8,600 yen" and an old tattoo rule; the Japanese pages
 *     (tattoo limits lifted 1 Apr 2025) are the ones used;
 *   go-ohr.reservation.jp and go-fujita-kanko.reservation.jp rendered with Playwright for 31 Dec,
 *     2 Jan, 13 Jan, 6 Feb and 10 Feb (2 adults, non-member "合計", lowest room with its own bath,
 *     dinner and breakfast; script .r03-1219tmp/pw.mjs). Mikawaya is given as on sale / sold out only;
 *   gov.hk 2027 public holidays: Lunar New Year's Day Sat 6 Feb, holidays 8 and 9 Feb;
 *   Hanaori access page: free Gora shuttle about 20 min, no time given for the J Line bus.
 *
 * 29 Dec 2026 (task-jtk-20261229-R01, GSC 29 Nov to 26 Dec: "hakone ryokan with private onsen"
 * 13.2 average position). Title, description and H1 unchanged. Read that day:
 *   walking times on each inn's access page: yoshiike.org/access/ (Hakone-Yumoto 7 min),
 *     dormy-hotels.com/resort/hotels/{sara,setsugetsuka,suiun}/access/ (10, 1 and 5 min),
 *     tensui-saryo.com/access/ (Gora 2-3 min), hakoneginyu.co.jp/en/ (Miyanoshita 3 min), Hanaori's
 *     standard plan text on go-ohr.reservation.jp (Togendai about 3 min). Gora Kadan's access page
 *     gives no walking time (pick-up from Gora Station by phone), so it is left out of that table;
 *   ages: suiun top page (junior-high age and up only), tensui-saryo.com/category03/ (annex: no
 *     children of primary-school age or under), yoshiike.org/faq/ and hakoneginyu.co.jp/reservation.html
 *     (child rates). None of the 15 says "adults only";
 *   prices for Wed 3 Feb 2027, 2 adults, rendered with Playwright (.r01-1229tmp/pw.mjs): Hanaori
 *     ¥41,360 (casual twin with open-air bath, standard plan, 2 meals, non-member total), dormy
 *     per-person "from" figures doubled: Setsugetsuka ¥47,000 (standard, 2 meals), Sara ¥48,400
 *     (breakfast) / ¥56,400 (standard, 2 meals), Suiun ¥79,000 (standard, 2 meals);
 *   odakyu-global.com/passes/romancecar/ and /passes/hakone-freepass/: Shinjuku to Hakone-Yumoto
 *     approx. 80 min, limited express ¥1,200 (child ¥600), Freepass from Shinjuku 2 days ¥7,100 /
 *     3 days ¥7,500 (child ¥1,600 / ¥1,850), Odakyu's own return example ¥9,500, ¥50 off online.
 */

const CHECKED = "2026-11-23";
const NEW_CHECKED = "2026-12-11";
const NEW_OWN = checkedLabel(NEW_CHECKED);
const PRICE_CHECKED = "2026-12-01";
const OWN = checkedLabel(CHECKED);
const FIRST_READ = checkedLabel("2026-11-07");
const PASS_DATE = checkedLabel("2026-10-25");
/** Area table, bath types, day-use bath and the January–February check (task jtk-20261219-R03). */
const R03_CHECKED = "2026-12-19";
const R03 = checkedLabel(R03_CHECKED);
/** Walking table, under-¥50,000 picks and the Odakyu fares (task jtk-20261229-R01). */
const R01_CHECKED = "2026-12-29";
const R01 = checkedLabel(R01_CHECKED);
const ODAKYU_ROMANCECAR_URL = "https://odakyu-global.com/passes/romancecar/";
const ODAKYU_FREEPASS_URL = "https://odakyu-global.com/passes/hakone-freepass/";

const SLUG = "hakone-ryokan-private-onsen";
const TRIPCOM = tripcomHotelListUrl("hakone", SLUG);
const AGODA = agodaCityUrl("hakone", "en", SLUG);
const YURYO_PRICE_URL = "https://www.hakoneyuryo.jp/price/";
const YURYO_PRIVATE_URL = "https://www.hakoneyuryo.jp/spa/private/";
const HK_HOLIDAYS_URL = "https://www.gov.hk/en/about/abouthk/holiday/2027.htm";

/** Not on Klook: the row links the inn's own site, and its Book button goes to Klook's Hakone hotels. */
const saraOfficial: KlookTour = {
  title: "Tsuki no Yado Sara",
  desc: "Hakone-Yumoto, 10 minutes on foot from the station. All 56 rooms have an open-air bath",
  url: "https://dormy-hotels.com/resort/hotels/sara/",
};

type Inn = {
  hotel: KlookTour;
  /** True when the inn is not sold on Klook; hotel.url is then the inn's own site. */
  official?: boolean;
  area: string;
  type: string;
  roomBath: string;
  reservedBath: string;
  meals: string;
  access: string;
  source: string;
  station: string;
  price: string | null;
  priceNote: string;
};

const inns: Inn[] = [
  {
    hotel: hakoneYoshiikeRyokan,
    area: "Hakone-Yumoto",
    type: "Some rooms + reservable bath",
    roomBath: "Open-air: Shiki no Ma (4 rooms) and Hollywood Twin. Semi-open-air: Family Suite",
    reservedBath: "2 indoor baths, paid, reserve ahead",
    meals: "Plans with or without meals, in the restaurant",
    access: "7 minutes on foot from Hakone-Yumoto Station",
    source: "yoshiike.org",
    station: "Hakone-Yumoto, 7 min on foot",
    price: null,
    priceNote: "Shown only in the booking calendar",
  },
  {
    hotel: saraOfficial,
    official: true,
    area: "Hakone-Yumoto",
    type: "Every room + 2 private baths",
    roomBath: "All 56 rooms: an open-air bath by the Sukumo river (not onsen water, except the 58 m² rooms, which have an onsen bath)",
    reservedBath: "2 private baths",
    meals: "Dinner and breakfast plans, or room only",
    access: "10 minutes on foot from Hakone-Yumoto Station, or the ¥200 shuttle",
    source: "dormy-hotels.com",
    station: "Hakone-Yumoto, 10 min on foot",
    price: "¥50,200 with breakfast",
    priceNote: "16 Dec; no dinner plan on sale that night. ¥45,200 room only",
  },
  {
    hotel: hakoneGinyu,
    area: "Miyanoshita",
    type: "Every room",
    roomBath: "Every room: open-air bath on a terrace over the Hayakawa valley",
    reservedBath: "The whole Ginyu Spa pavilion, 21:00 to 23:00, by reservation",
    meals: "Kaiseki dinner and breakfast, served in your room",
    access: "3 minutes on foot from Miyanoshita Station (Hakone Tozan Train)",
    source: "hakoneginyu.co.jp",
    station: "Miyanoshita, 3 min on foot",
    price: "¥85,000 to ¥133,400",
    priceNote: "Rate table, by season, dinner and breakfast",
  },
  {
    hotel: hakoneKowakienMikawaya,
    area: "Kowakudani",
    type: "Some rooms + free family bath",
    roomBath: "Open-air: 10 of 25 rooms",
    reservedBath: "1 semi-open-air family bath, free, no booking, about 60 minutes",
    meals: "Dinner in the main building restaurant, no in-room dining",
    access: "Horai-en bus stop, or a shuttle of about 10 minutes from Gora Station",
    source: "hakonekowakien-mikawaya.jp",
    station: "Gora, then a shuttle of about 10 min",
    price: "From ¥73,920",
    priceNote: "Open-air bath room, dinner and breakfast, 16 Dec",
  },
  {
    hotel: hakoneRyokanKyuan,
    area: "Ninotaira (Kowakudani)",
    type: "Every room",
    roomBath: "All 10 rooms: open-air in 2, semi-open-air in 8. No public bath",
    reservedBath: "Ryujin, 40 minutes, paid, reserve ahead",
    meals: "Kaiseki dinner and breakfast; in-room dining in some rooms",
    access: "Pickup from Chokoku-no-Mori Station and other points, 14:30 to 17:30, on request",
    source: "kyuan.jp",
    station: "Chokoku-no-Mori, pickup on request",
    price: "¥90,000 to ¥106,000",
    priceNote: "Weekday standard rate, main building",
  },
  {
    hotel: hakoneKowakienTenyu,
    area: "Ninotaira (Kowakudani)",
    type: "Every room",
    roomBath: "All 150 rooms: an onsen open-air bath in a Shigaraki-ware tub",
    reservedBath: "Not listed: the room bath is the private bath",
    meals: "Japanese-Western buffet at Dining Hakone or set menus; in-room dinner for the 6 special rooms",
    access: "Bus from Hakone-Yumoto, about 20 minutes to the Tenyu stop; free shuttle from Gora, about 10 minutes",
    source: "ten-yu.com",
    station: "Gora, free shuttle of about 10 min",
    price: "From ¥92,400",
    priceNote: "Buffet dinner and breakfast, 16 Dec; ¥77,000 with breakfast only",
  },
  {
    hotel: hakoneGoraKadan,
    area: "Gora",
    type: "Some rooms + private bath",
    roomBath: "Open-air: Aoi, Fuji and Ume suites; Matsu, Tsubaki, Suzukake and the big stone bath room",
    reservedBath: "A private bath is listed. Ask how it is booked",
    meals: "Dinner and breakfast, generally in your room",
    access: "5 minutes on foot from Gora Station, or a free shuttle by phone call",
    source: "gorakadan.com",
    station: "Gora, 5 min on foot",
    price: null,
    priceNote: "Shown only in the booking calendar",
  },
  {
    hotel: hakoneGoraKaraku,
    area: "Gora",
    type: "Every room + 3 private baths",
    roomBath: "Every room: an onsen open-air bath on the balcony",
    reservedBath: "3 private baths",
    meals: "Japanese course dinner at Mutsuki, 17:00 to 21:30, or the grill restaurant",
    access: "Free shuttle from JR Odawara Station, 2 a day, booked online, 45 to 50 minutes",
    source: "gora-karaku.orixhotelsandresorts.com",
    station: "JR Odawara, free shuttle of 45 to 50 min",
    price: "From ¥137,500",
    priceNote: "Deluxe room, Japanese dinner and breakfast, 16 Dec",
  },
  {
    hotel: hakoneTokinoyuSetsugetsuka,
    area: "Gora",
    type: "Every room + 3 private baths",
    roomBath: "All 158 rooms: a cypress open-air bath. The inn notes the room bath is not onsen water",
    reservedBath: "3 private open-air baths (Hanagasumi, Kangetsu, Manten)",
    meals: "Two restaurants: seasonal hot pot and Japanese course, or wagyu shabu-shabu and sushi",
    access: "1 minute on foot from Gora Station",
    source: "dormy-hotels.com",
    station: "Gora, 1 min on foot",
    price: "From ¥66,200",
    priceNote: "Eel and wagyu dinner plan with breakfast, 16 Dec; ¥50,600 with breakfast only",
  },
  {
    hotel: hakoneSetsugetsukaSuiun,
    area: "Gora",
    type: "Every room",
    roomBath: "Every room: a cypress open-air bath with natural onsen water",
    reservedBath: "Not listed",
    meals: "Japanese course dinner and breakfast; guests of junior-high age and up only",
    access: "5 minutes on foot from Gora Station, 1 minute from Koen-shita on the cable car",
    source: "dormy-hotels.com",
    station: "Gora, 5 min on foot",
    price: "From ¥87,000",
    priceNote: "Standard plan, dinner and breakfast, 16 Dec; ¥79,600 with breakfast only",
  },
  {
    hotel: hakoneTensuiSaryo,
    area: "Gora",
    type: "Some rooms",
    roomBath: "Annex: 3 room types with an onsen open-air bath (Kiga onsen). Main building: open-air, semi-open-air and view-bath rooms",
    reservedBath: "Not listed",
    meals: "Kaiseki dinner",
    access: "2 to 3 minutes on foot from Gora Station",
    source: "tensui-saryo.com",
    station: "Gora, 2 to 3 min on foot",
    price: null,
    priceNote: "Shown only in the booking calendar",
  },
  {
    hotel: hakoneHotelIndigoGora,
    area: "Gora (Kiga)",
    type: "In-room onsen bath",
    roomBath: "IHG lists in-room onsen baths; whether a room type's bath is open-air is not stated, so read the room type",
    reservedBath: "Shared thermal spa, mixed, swimsuits on",
    meals: "Riverside Kitchen & Bar; breakfast buffet",
    access: "Free shuttle from Odawara Station; pick-up from Gora Station on request",
    source: "ihg.com",
    station: "Gora, pick-up on request",
    price: null,
    priceNote: "Shown only in the booking search",
  },
  {
    hotel: hakoneKaiSengokuhara,
    area: "Sengokuhara",
    type: "Every room",
    roomBath: "All 16 rooms: a private outdoor bath on the terrace",
    reservedBath: "Not listed",
    meals: "Kaiseki dinner",
    access: "About 15 minutes by car from Gora Station. No shuttle",
    source: "hoshinoresorts.com",
    station: "Gora, about 15 min by car",
    price: null,
    priceNote: "Shown only in the booking calendar",
  },
  {
    hotel: hakoneSusukinoharaIchinoyu,
    area: "Sengokuhara",
    type: "Every room",
    roomBath: "Every room: an open-air bath (twin, Japanese-style and sauna suite types)",
    reservedBath: "Not listed",
    meals: "Yonezawa beef shabu-shabu with 70 minutes of drinks; Japanese breakfast",
    access: "Hakone Tozan Bus from Hakone-Yumoto, about 30 minutes to Daigatake, then 1 minute on foot",
    source: "ichinoyu.co.jp",
    station: "Hakone-Yumoto, about 30 min by bus",
    price: null,
    priceNote: "Shown only in the booking calendar",
  },
  {
    hotel: hakoneAshinokoHanaori,
    area: "Lake Ashi (Togendai)",
    type: "Some rooms + reservable bath",
    roomBath: "Open-air in the deluxe, standard and casual twin room types sold with a bath",
    reservedBath: "2 semi-open-air baths, 40 minutes for ¥3,000, guests only, reserve ahead",
    meals: "Japanese-Western buffet dinner and breakfast",
    access: "On foot from Togendai (ropeway and lake cruise); free shuttle from Gora, about 20 minutes",
    source: "ashinoko-hanaori.orixhotelsandresorts.com",
    station: "Togendai (ropeway), 3 min on foot",
    price: "From ¥45,780",
    priceNote: "Room with open-air bath, buffet dinner and breakfast, 16 Dec",
  },
];

const officialSources = [
  ["Yoshiike Ryokan", "https://www.yoshiike.org/"],
  ["Hakone Ginyu", "https://www.hakoneginyu.co.jp/en/"],
  ["Mikawaya", "https://hakonekowakien-mikawaya.jp/"],
  ["Kyuan", "https://kyuan.jp/"],
  ["Ten-yu", "https://www.ten-yu.com/room.html"],
  ["Gora Kadan", "https://www.gorakadan.com/"],
  ["Karaku", "https://gora-karaku.orixhotelsandresorts.com/"],
  ["KAI Sengokuhara", "https://hoshinoresorts.com/en/hotels/kaisengokuhara/"],
  ["Susukinohara Ichinoyu", "https://www.ichinoyu.co.jp/facilities/susuki/"],
  ["Hanaori", "https://ashinoko-hanaori.orixhotelsandresorts.com/contents/kashikiri/"],
  ["Tsuki no Yado Sara", "https://dormy-hotels.com/resort/hotels/sara/rooms/"],
  ["Tokinoyu Setsugetsuka", "https://dormy-hotels.com/resort/hotels/setsugetsuka/room/"],
  ["Setsugetsuka Bettei Suiun", "https://dormy-hotels.com/resort/hotels/suiun/"],
  ["Tensui Saryo", "https://www.tensui-saryo.com/category03/"],
  ["Hotel Indigo Hakone Gora", "https://www.ihg.com/hotelindigo/hotels/us/en/hakone/hkhhg/hoteldetail"],
] as const;

/**
 * Area × budget × time from Hakone-Yumoto (task jtk-20261219-R03). Budget = the inns' own
 * prices for two already on this page (16 Dec 2026, dinner and breakfast unless stated);
 * times are the ones the inns and the area rows already gave. Lake Ashi via Gora is the
 * train (40–45 min) plus Hanaori's free shuttle (about 20 min, its access page, 19 Dec);
 * the inn gives no time for the Izu-Hakone Bus J Line.
 */
const areaRows = [
  {
    area: "Gora",
    inns: "Every room: Karaku, Setsugetsuka, Suiun. Some rooms: Gora Kadan, Tensui Saryo. In-room onsen: Hotel Indigo",
    budget: "¥66,200 (Setsugetsuka) to ¥137,500 (Karaku)",
    fromYumoto: "40 to 45 min, Hakone Tozan Train",
    bestFor: "The Hakone loop: cable car, ropeway, Open-Air Museum",
  },
  {
    area: "Kowakudani and Ninotaira",
    inns: "Every room: Kyuan, Ten-yu. Some rooms: Mikawaya",
    budget: "¥73,920 (Mikawaya) to ¥106,000 (Kyuan)",
    fromYumoto: "About 20 min by bus; Ten-yu and Mikawaya also run a shuttle from Gora",
    bestFor: "A large inn where every room has a bath (Ten-yu, 150 rooms)",
  },
  {
    area: "Miyanoshita",
    inns: "Every room: Hakone Ginyu",
    budget: "¥85,000 to ¥133,400 (Ginyu rate table, by season)",
    fromYumoto: "About 28 min, Hakone Tozan Train, then 3 min on foot",
    bestFor: "Kaiseki served in the room, valley view",
  },
  {
    area: "Hakone-Yumoto",
    inns: "Every room: Tsuki no Yado Sara. Some rooms: Yoshiike",
    budget: "¥50,200 with breakfast (Sara); Yoshiike in its calendar only",
    fromYumoto: "7 to 10 min on foot from the station",
    bestFor: "Late arrival or early departure; the Romancecar ends here",
  },
  {
    area: "Sengokuhara",
    inns: "Every room: KAI Sengokuhara, Susukinohara Ichinoyu",
    budget: "Booking calendar only",
    fromYumoto: "About 30 min by Hakone Tozan Bus",
    bestFor: "Quiet; bus or car only",
  },
  {
    area: "Lake Ashi (Togendai)",
    inns: "Some rooms: Hanaori",
    budget: "¥45,780 (lowest of the 15)",
    fromYumoto: "About 60 to 65 min via Gora (train, then the inn's free shuttle, about 20 min)",
    bestFor: "Lake cruise and ropeway on the doorstep",
  },
];

/** Private onsen types (task jtk-20261219-R03): one row per kind, from the inns' own pages. */
const bathTypeRows = [
  {
    kind: "Open-air bath in every room",
    what: "On your terrace or balcony, yours all night",
    cost: "In the room price: ¥45,200 to ¥137,500 for two",
    stays: "Sara, Hakone Ginyu, Kyuan, Ten-yu, Karaku, Setsugetsuka, Suiun, KAI Sengokuhara, Susukinohara Ichinoyu (9)",
  },
  {
    kind: "Open-air bath in some room types",
    what: "The same, only if you book that room type",
    cost: "Hanaori ¥45,780 vs ¥43,060 without; Mikawaya ¥73,920 vs ¥42,240 without",
    stays: "Yoshiike, Mikawaya, Gora Kadan, Tensui Saryo, Hanaori (5)",
  },
  {
    kind: "Kashikiri bath you reserve at the inn",
    what: "A separate bath, locked for one session, guests only",
    cost: "Hanaori ¥3,000 for 40 min; Kyuan 40 min, paid; Yoshiike paid",
    stays: "Hanaori (2), Karaku (3), Setsugetsuka (3), Sara (2), Yoshiike (2, indoor), Kyuan (1), Ginyu spa 21:00–23:00",
  },
  {
    kind: "Free family bath, first come",
    what: "Semi-open-air, no booking, about 60 min",
    cost: "Free for guests",
    stays: "Mikawaya",
  },
  {
    kind: "Day-use private bath, no stay",
    what: "Private open-air room with a rest area, 120 min",
    cost: "¥10,400 to ¥15,400 per room (weekday ¥10,400 for up to 2)",
    stays: "Hakone Yuryo, Hakone-Yumoto (19 rooms; a day spa, not a ryokan)",
  },
];

/**
 * Stays a short walk from a station (task jtk-20261229-R01), Hakone-Yumoto first (the Romancecar's
 * last stop), then by minutes. Walking times and age rules from the inns' own pages, 29 Dec 2026;
 * prices for Wednesday 3 February 2027 on the inns' own booking pages (Ginyu: its rate table).
 */
const walkRows = [
  { inn: "Yoshiike", station: "Hakone-Yumoto", walk: "7 min (or the 3-min shared bus)", bath: "Some rooms", age: "Child rates listed", price: "Booking calendar only" },
  { inn: "Tsuki no Yado Sara", station: "Hakone-Yumoto", walk: "10 min", bath: "Every room (not onsen water, except the 58 m² rooms)", age: "Not stated", price: "¥48,400 with breakfast; ¥56,400 with dinner" },
  { inn: "Setsugetsuka", station: "Gora", walk: "1 min", bath: "Every room (cypress, not onsen water)", age: "Not stated", price: "¥47,000 with dinner and breakfast" },
  { inn: "Tensui Saryo", station: "Gora", walk: "2 to 3 min", bath: "Some rooms", age: "Annex: no children of primary-school age or under", price: "Booking calendar only" },
  { inn: "Hakone Ginyu", station: "Miyanoshita", walk: "3 min", bath: "Every room", age: "Child rates listed", price: "¥85,000 to ¥133,400 by season (rate table)" },
  { inn: "Hanaori", station: "Togendai (ropeway)", walk: "About 3 min", bath: "Some room types", age: "Not stated", price: "¥41,360 with dinner and breakfast" },
  { inn: "Suiun", station: "Gora", walk: "5 min (1 min from Koen-shimo)", bath: "Every room, onsen water", age: "★ Junior-high age and up only", price: "¥79,000 with dinner and breakfast" },
];

/** Under ¥50,000 for two, Wednesday 3 February 2027, the inns' own booking pages (task jtk-20261229-R01). */
const under50Rows = [
  { inn: "Hanaori", where: "Lake Ashi, about 3 min from Togendai", room: "Casual twin with an open-air bath; buffet dinner and breakfast", price: "¥41,360" },
  { inn: "Setsugetsuka", where: "Gora, 1 min from the station", room: "Every room has a cypress open-air bath (not onsen water); standard plan, dinner and breakfast", price: "¥47,000" },
  { inn: "Tsuki no Yado Sara", where: "Hakone-Yumoto, 10 min from the station", room: "Every room has an open-air bath; breakfast only (¥56,400 with dinner)", price: "¥48,400" },
];

const priceSources = [
  ["Karaku", "https://go-ohr.reservation.jp/ja/hotels/ohr-gora-karaku/plans"],
  ["Hanaori", "https://go-ohr.reservation.jp/ja/hotels/ohr-ashinoko-hanaori/plans"],
  ["Ten-yu", "https://go-fujita-kanko.reservation.jp/ja/hotels/fkg026/plans"],
  ["Mikawaya", "https://go-fujita-kanko.reservation.jp/ja/hotels/fkg027/plans"],
  ["Hakone Ginyu", "https://www.hakoneginyu.co.jp/reservation.html"],
  ["Kyuan", "https://reserve.489ban.net/client/kyuan/0/plan"],
  ["Setsugetsuka, Suiun and Sara", "https://dormy-hotels.com/reserve/search-plan"],
] as const;

const faqItems = [
  {
    q: "Which Hakone ryokan have a private onsen in the room?",
    a: `Of the 15 stays in this guide, 9 put an open-air bath in every room: Tsuki no Yado Sara in Hakone-Yumoto, Hakone Ginyu in Miyanoshita, Kyuan and Ten-yu in Ninotaira, Karaku, Setsugetsuka and Suiun in Gora, and KAI Sengokuhara and Susukinohara Ichinoyu in Sengokuhara. Yoshiike, Mikawaya, Gora Kadan, Hanaori and Tensui Saryo sell some room types with one. At Sara and Setsugetsuka the room bath is not onsen water. Each is stated on the inn's own site, read ${OWN} and ${NEW_OWN}.`,
  },
  {
    q: "How much is a ryokan with a private onsen in Hakone?",
    a: `From ¥45,780 to ¥137,500 a night for two with dinner and breakfast, at the 8 of these 15 stays whose own booking pages show a price for Wednesday 16 December 2026: Hanaori by Lake Ashi ¥45,780, Setsugetsuka in Gora ¥66,200, Suiun in Gora ¥87,000 and Karaku in Gora ¥137,500. Hakone Ginyu's rate table runs from ¥85,000 to ¥133,400 for two by season. For Wednesday 3 February 2027 three were under ¥50,000 for two: Hanaori ¥41,360 and Setsugetsuka ¥47,000 with dinner and breakfast, and Tsuki no Yado Sara ¥48,400 with breakfast (read ${R01}). Weekends, November and the New Year cost more.`,
  },
  {
    q: "Which area of Hakone should you stay in for a private onsen?",
    a: "Gora for a first visit: 6 of these 15 stays are there, the cable car up to the ropeway leaves from Gora Station, and it is 40 to 45 minutes from Hakone-Yumoto on the Hakone Tozan Train. Lake Ashi has the lowest price with a room bath (Hanaori, ¥45,780 for two with dinner). Hakone-Yumoto is the shortest trip: the Romancecar from Shinjuku ends there in about 80 minutes (¥1,200 on top of the fare or the Hakone Freepass), and Yoshiike is 7 minutes and Sara 10 minutes on foot. Sengokuhara is the quiet choice, by bus or car only.",
  },
  {
    q: "Can you use a private onsen in Hakone without staying the night?",
    a: `Yes, at Hakone Yuryo, a day-use hot spring 3 minutes by free shuttle from Hakone-Yumoto Station. It has 19 private open-air bath rooms: ¥10,400 on weekdays and ¥11,400 on weekends for 120 minutes in a room for up to 2, and ¥12,400 to ¥15,400 for the rooms for up to 4. Book online from one month ahead. The ryokan's own kashikiri baths are for staying guests. Read ${R03}.`,
  },
  {
    q: "How far ahead should you book a Hakone ryokan for January–February 2027?",
    a: `For 31 December to 3 January and the Lunar New Year weekend of 6 February, now: on 19 December Karaku was sold out for 31 December and Hanaori's rooms with a bath were sold out for 6 February. Weekdays in mid-January and February were still open at about the December weekday price, for example Hanaori ¥42,720 and Ten-yu ¥91,960 for two on 10 February.`,
  },
];

const TITLE = "Hakone Ryokan with Private Onsen 2026: 15 by Area & Budget";
const DESCRIPTION =
  "Hakone ryokan with private onsen: 15 stays in Gora, Yumoto, Sengokuhara and Lake Ashi, ¥45,780 to ¥137,500 for two with dinner, by area, bath and station.";

const ROUTE = "/guides/attractions/hakone-ryokan-private-onsen";
const URL = `https://www.japan-travel-kit.com${ROUTE}`;

const relatedGuides = [
  { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "Kawaguchiko Ryokan with Mt Fuji View 2026: 6 Inns, ¥28,600+" },
  { href: "/guides/attractions/kyoto-ryokan", title: "Kyoto Ryokan 2026: 12 Stays by Area & Price" },
  { href: "/guides/attractions/hakone-free-pass", title: "Hakone Freepass Price 2026: Shinjuku, 2 vs 3 Days, Worth It?" },
  { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "Hakone Day Trip From Tokyo (2026): Timed Itinerary, Cost and Tours" },
  { href: "/guides/attractions/hakone-2-day-itinerary", title: "Hakone 2 Day Itinerary (2026): Loop, Ryokan Night & Museums" },
  { href: "/guides/attractions/tokyo-7-day-itinerary", title: "Tokyo 7 Day Itinerary (2026): Day Trips, Passes & Bookings" },
  { href: "/guides/attractions/where-to-stay-in-tokyo", title: "Where to Stay in Tokyo (2026): Best Areas, Compared by Line and Airport" },
  { href: "/guides/attractions/japan-10-day-itinerary", title: "Japan Itinerary 10 Days 2026: Tokyo, Kyoto, Osaka Day by Day" },
  { href: "/guides/attractions/japan-winter-itinerary", title: "Japan Winter Itinerary: 12 Days, Day by Day (2027)" },
];

const cellStyle = { fontSize: "0.86rem" } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function HakoneRyokanPrivateOnsenPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        {hreflangLinks(ROUTE)}
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:url" content={URL} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Japan Travel Kit" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESCRIPTION, updated }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://www.japan-travel-kit.com" },
                { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.japan-travel-kit.com/guides" },
                { "@type": "ListItem", position: 3, name: "Things to Do", item: "https://www.japan-travel-kit.com/guides/attractions" },
                { "@type": "ListItem", position: 4, name: "Hakone Ryokan with Private Onsen", item: URL },
              ],
            }),
          }}
        />
      </Head>

      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides" className={styles.breadLink}>Guides</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <Link href="/guides/attractions" className={styles.breadLink}>Things to Do</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Hakone Ryokan with Private Onsen</span>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Updated {updated.label}</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            A bath of your own, or one you reserve for 40 minutes. Fifteen stays from Hakone-Yumoto to Lake Ashi,
            with the price for two from each inn&apos;s own booking page.
          </p>
          <div className={styles.heroBadges}>
            {[`Updated ${updated.label}`, "15 stays, 6 areas", "Prices for two", "Room bath or kashikiri"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        {/* Disclosure */}
        <div className={styles.disclosure}>
          <p className={styles.disclosureText}>
            <strong>Affiliate disclosure:</strong> Some links on this page are affiliate links.
            We may earn a small commission if you book through them, at no extra cost to you.{" "}
            <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>Full disclaimer →</Link>
          </p>
        </div>

        {/* Lead paragraph: the whole answer, in the body rather than the hero. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            A <strong>Hakone ryokan with a private onsen</strong> in the room starts at{" "}
            <strong>¥41,360 for two with dinner and breakfast</strong> (Hanaori at Lake Ashi, Wednesday 3 February
            2027, on its own booking page), and three of the 15 stays in this guide are under ¥50,000 for two. From
            Shinjuku the Romancecar takes <strong>about 80 minutes</strong> to Hakone-Yumoto for ¥1,200 on top of
            the ¥7,100 2-day Hakone Freepass, and Setsugetsuka is 1 minute on foot from Gora Station, 40 to 45
            minutes further on the Hakone Tozan Train.
          </p>
          <p className={styles.bodyText}>
            Most of these inns are in Gora: 6 of the 15, with 3 more in Kowakudani and Ninotaira next door. For a
            Wednesday in December the inns&apos; own price for two with dinner and breakfast ran from{" "}
            <strong>¥45,780 to ¥137,500</strong> (Hanaori ¥45,780, Setsugetsuka ¥66,200, Karaku in Gora ¥137,500);
            New Year nights cost more and sell out first (Hanaori ¥120,920 on 31 December; Karaku already full
            that night).
          </p>
          <p className={styles.bodyText}>
            Nine of the 15 put an open-air bath in every room. If you only want a private bath for one session,
            Mikawaya&apos;s family bath in Kowakudani is free for guests, Hanaori&apos;s two semi-open-air baths cost
            ¥3,000 for 40 minutes, and without staying the night Hakone Yuryo in Hakone-Yumoto rents 19 private
            open-air bath rooms from ¥10,400 for 120 minutes. Every bath here is stated on the inn&apos;s own site,
            read {OWN}, {NEW_OWN}, {R03} and {R01}; prices were read {checkedLabel(PRICE_CHECKED)}, {NEW_OWN},{" "}
            {R03} and {R01}.
          </p>
        </section>

        {/* The list: one row per inn, price for two, nearest station, Klook. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>The list</span>
          <h2 className={styles.sectionTitle}>Which Is the Best Hakone Ryokan with a Private Onsen for Your Budget?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Under ¥50,000 for two with dinner, Hanaori at Lake Ashi (¥45,780); under ¥70,000, Setsugetsuka, 1
            minute from Gora Station (¥66,200); under ¥100,000, Suiun in Gora (¥87,000) or Hakone Ginyu in
            Miyanoshita (from ¥85,000), both with onsen water in the room bath; above that, Karaku in Gora
            (¥137,500). All prices are for 16 December 2026 on the inn&apos;s own booking page.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Inn", "Area", "Private open-air bath", "For 2, 1 night", "Nearest station", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Our pick by budget</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>Under ¥50,000:</strong> Hanaori, Lake Ashi, ¥45,780.{" "}
                      <strong>Under ¥70,000:</strong> Setsugetsuka, Gora, ¥66,200.{" "}
                      <strong>Under ¥100,000:</strong> Suiun, Gora, ¥87,000.{" "}
                      <strong>No limit:</strong> Karaku, Gora, ¥137,500. All for two with dinner and breakfast.{" "}
                      <strong>Easiest arrival:</strong> Yoshiike or Sara in Hakone-Yumoto.{" "}
                      <strong>Quiet:</strong> Sengokuhara (KAI Sengokuhara, Susukinohara Ichinoyu).
                    </td>
                  </tr>
                  {inns.map((row) => (
                    <tr key={row.hotel.title}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        {row.official ? (
                          <a href={row.hotel.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 600 }}>
                            {row.hotel.title}
                          </a>
                        ) : (
                          <KlookLink href={row.hotel.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                            {row.hotel.title}
                          </KlookLink>
                        )}
                      </td>
                      <td style={cellStyle}>{row.area}</td>
                      <td style={cellStyle}>{row.type}</td>
                      <td style={cellStyle}>
                        {row.price ? <strong>{row.price}</strong> : "See Klook for your dates"}
                        <br />
                        <span style={{ color: "var(--text-muted)" }}>{row.priceNote}</span>
                      </td>
                      <td style={cellStyle}>{row.station}</td>
                      <td style={cellStyle}>
                        <KlookLink href={row.official ? hakoneHotels.url : row.hotel.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                          {row.official ? "Nearby on Klook →" : "Klook →"}
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {NEW_CHECKED} (the first ten inns&apos; prices: {PRICE_CHECKED}). Prices are the
            inn&apos;s own, for two adults in one room, tax included, for the lowest room type with its own bath;
            &quot;16 Dec&quot; means a Wednesday check-in on 16 December 2026. Price pages:{" "}
            {priceSources.map(([name, href], i) => (
              <span key={href}>
                {name} <a href={href} target="_blank" rel="noopener noreferrer">{href.replace(/^https:\/\//, "")}</a>
                {i < priceSources.length - 1 ? "; " : "."}
              </span>
            ))}{" "}
            Each inn&apos;s official site:{" "}
            {officialSources.map(([name, href], i) => (
              <span key={href}>
                {name} <a href={href} target="_blank" rel="noopener noreferrer">{href.replace(/^https:\/\//, "")}</a>
                {i < officialSources.length - 1 ? "; " : "."}
              </span>
            ))}{" "}
            Klook&apos;s price for the same night can differ, and Klook&apos;s Hakone listings add a bathing tax of
            ¥150 per person per night.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakoneHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Compare Hakone ryokan on Klook →
            </KlookLink>
            <KlookLink href={hakoneAshinokoHanaori.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hanaori →
            </KlookLink>
            <KlookLink href={hakoneTokinoyuSetsugetsuka.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Setsugetsuka →
            </KlookLink>
            <KlookLink href={hakoneSetsugetsukaSuiun.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Suiun →
            </KlookLink>
            <KlookLink href={hakoneGoraKaraku.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Karaku →
            </KlookLink>
          </div>
        </section>

        {/* Same-day cards directly under the main hotel CTA (task-jtk-20261207-04): the Romancecar (5%)
            and two Hakone tours (6.5%) sit above every Freepass (2%) link on the page. */}
        <KlookSameDayCards
          heading="How Do You Get to the Ryokan, and What Else Do You Book?"
          cards={hakoneRyokanSameDayCards}
          footnote={
            <>
              The Romancecar reaches Hakone-Yumoto in 75 to about 90 minutes from Shinjuku; the{" "}
              <Link href="/guides/attractions/hakone-day-trip-from-tokyo">Hakone day trip from Tokyo</Link> guide times
              the loop, and the <Link href="/guides/attractions/hakone-2-day-itinerary">Hakone 2 day itinerary</Link>{" "}
              fits the night at the inn around it.
            </>
          }
        />

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>Quick Answer</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Bath in every room, by train</p>
                <p className={styles.verdictStatValue}>Hakone Ginyu, 3 min on foot</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Lowest price with a room bath</p>
                <p className={styles.verdictStatValue}>Hanaori, ¥45,780 for two</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Private bath without the room</p>
                <p className={styles.verdictStatValue}>Mikawaya (free) · Hanaori (¥3,000)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Closest to the Romancecar</p>
                <p className={styles.verdictStatValue}>Yoshiike, 7 min on foot</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>In short:</strong> for a bath in the room with meals in the room, Hakone Ginyu or Kyuan; for
              a big inn where every room has one, Ten-yu or Karaku; for the quiet side, KAI Sengokuhara or
              Susukinohara Ichinoyu; for the lake, Hanaori; for the easiest arrival, Yoshiike.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={hakoneGinyu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Hakone Ginyu on Klook →
              </KlookLink>
              <KlookLink href={hakoneKowakienTenyu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Check Ten-yu on Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Areas (task jtk-20261219-R03): area × budget × time from Hakone-Yumoto, conclusion row first,
            then the Stay22 map, Klook hotels (6.5%), Trip.com and Agoda directly under the table. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Areas</span>
          <h2 className={styles.sectionTitle}>Which Area of Hakone Should You Stay In?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Gora, if the trip is the Hakone loop: 6 of these 15 stays are there, the cable car up to the ropeway
            leaves from Gora Station, and it is 40 to 45 minutes from Hakone-Yumoto. Stay in Hakone-Yumoto if you
            arrive late or leave early, Sengokuhara for quiet, and Lake Ashi for the lowest price with a room bath
            (Hanaori, ¥45,780 for two).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Area", "Stays with a private onsen", "For 2, dinner and breakfast", "From Hakone-Yumoto", "Best for"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Our pick</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>First visit:</strong> Gora (most room-bath stays, the loop starts here).{" "}
                      <strong>Lowest price:</strong> Lake Ashi, Hanaori ¥45,780.{" "}
                      <strong>Shortest trip:</strong> Hakone-Yumoto, 7 to 10 minutes on foot.{" "}
                      <strong>Quiet:</strong> Sengokuhara.
                    </td>
                  </tr>
                  {areaRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.area}</td>
                      <td style={cellStyle}>{row.inns}</td>
                      <td style={cellStyle}>{row.budget}</td>
                      <td style={cellStyle}>{row.fromYumoto}</td>
                      <td style={cellStyle}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R03_CHECKED}. Prices are the inns&apos; own for Wednesday 16 December 2026 (read{" "}
            {checkedLabel(PRICE_CHECKED)} and {NEW_OWN}); times from the inns&apos; access pages and Hakone Navi. Lake
            Ashi via Gora adds Hanaori&apos;s free shuttle, about 20 minutes, to the train (
            <a href="https://ashinoko-hanaori.orixhotelsandresorts.com/access/" target="_blank" rel="noopener noreferrer">ashinoko-hanaori.orixhotelsandresorts.com/access/</a>
            ). From Shinjuku add the Romancecar to Hakone-Yumoto: 75 minutes on the fastest train, about 90 on
            others. The Hakone Tozan Train, cable car, ropeway and Hakone Tozan Bus are covered by the 2-day{" "}
            <Link href="/guides/attractions/hakone-free-pass">Hakone Freepass</Link>; Izu-Hakone Bus is not.
          </p>
          <Stay22Map place="hakoneOnsen" />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakoneHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Hakone ryokan on Klook →
            </KlookLink>
            <KlookLink href={hakoneTokinoyuSetsugetsuka.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Gora: Setsugetsuka →
            </KlookLink>
            <KlookLink href={hakoneAshinokoHanaori.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Lake Ashi: Hanaori →
            </KlookLink>
          </div>
        </section>

        {/* Trip.com and Agoda beside Klook (plain links, the same attributes as components/HotelStayBlock.tsx). */}
        <section className={styles.bodySection} data-placement="hotel-compare" data-product-type="hotel">
          <h2 className={styles.sectionTitle}>Compare the Same Dates on Trip.com and Agoda</h2>
          <p className={styles.bodyText}>
            Open the Hakone list with your dates and check that the room type itself says open-air bath or private
            onsen. Prices are each site&apos;s own and change by date.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
              Compare Hakone ryokan on Trip.com →
            </a>
            <a href={AGODA} target="_blank" rel="sponsored nofollow noopener" data-partner="agoda" className={styles.verdictBtn}>
              Compare Hakone hotels on Agoda →
            </a>
          </div>
        </section>

        {/* Near the station and under ¥50,000 (task jtk-20261229-R01). */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Near the station</span>
          <h2 className={styles.sectionTitle}>Which Hakone Ryokan Are a Short Walk From the Station?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Seven of the 15. From Hakone-Yumoto, where the Romancecar from Shinjuku stops, Yoshiike is 7 minutes on
            foot and Tsuki no Yado Sara 10. Further up, Setsugetsuka is 1 minute from Gora Station, Tensui Saryo 2
            to 3 and Suiun 5, Hakone Ginyu 3 minutes from Miyanoshita, and Hanaori about 3 minutes from Togendai on
            the ropeway. None of the 15 calls itself adults only; Suiun (★) comes closest, taking guests of
            junior-high age and up only.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Inn", "Station", "On foot", "Private open-air bath", "Children", "For 2, 1 night (3 Feb 2027)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Our pick</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>Straight off the Romancecar:</strong> Sara, 10 minutes, a bath in every room.{" "}
                      <strong>Closest of all:</strong> Setsugetsuka, 1 minute from Gora, ¥47,000 with dinner.{" "}
                      <strong>Adults-leaning:</strong> Suiun, 5 minutes from Gora, onsen water in every room bath.
                    </td>
                  </tr>
                  {walkRows.map((row) => (
                    <tr key={row.inn}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.inn}</td>
                      <td style={cellStyle}>{row.station}</td>
                      <td style={cellStyle}><strong>{row.walk}</strong></td>
                      <td style={cellStyle}>{row.bath}</td>
                      <td style={cellStyle}>{row.age}</td>
                      <td style={cellStyle}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R01_CHECKED}. Walking times from each inn&apos;s access page (yoshiike.org/access/,
            dormy-hotels.com for Sara, Setsugetsuka and Suiun, tensui-saryo.com/access/, hakoneginyu.co.jp/en/) and
            Hanaori&apos;s plan page; age rules from yoshiike.org/faq/, hakoneginyu.co.jp/reservation.html,
            tensui-saryo.com/category03/ and Suiun&apos;s page on dormy-hotels.com. Prices for two adults on the inns&apos;
            own booking pages for Wednesday 3 February 2027, tax included (dormy-hotels.com shows a per-person
            price, doubled here); Hakone Ginyu from its rate table. Gora Kadan gives no walking time and picks you up
            from Gora Station when you call. Hotel Indigo&apos;s minimum check-in age of 18 is a booking rule, not an
            adults-only policy.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            Which Hakone Ryokan with a Private Onsen Cost Under ¥50,000 for Two?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Three, on a weekday in February: Hanaori at Lake Ashi (¥41,360) and Setsugetsuka in Gora (¥47,000), both
            with dinner and breakfast, and Tsuki no Yado Sara in Hakone-Yumoto (¥48,400 with breakfast). At
            Setsugetsuka and Sara the room bath is heated water, not onsen; Hanaori&apos;s is in the room types sold
            &quot;with open-air bath&quot;, so book that type.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Inn", "Where", "Room and plan", "For 2, Wed 3 Feb 2027"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {under50Rows.map((row) => (
                    <tr key={row.inn}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.inn}</td>
                      <td style={cellStyle}>{row.where}</td>
                      <td style={cellStyle}>{row.room}</td>
                      <td style={cellStyle}><strong>{row.price}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R01_CHECKED}, on go-ohr.reservation.jp (Hanaori, non-member total) and
            dormy-hotels.com/reserve/search-plan (Setsugetsuka and Sara), two adults, tax included (dormy-hotels.com adds
            the bathing tax on top). Hanaori listed no plan at all for Wednesday 20 January when checked.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakoneAshinokoHanaori.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hanaori →
            </KlookLink>
            <KlookLink href={hakoneTokinoyuSetsugetsuka.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Setsugetsuka →
            </KlookLink>
            <KlookLink href={hakoneSetsugetsukaSuiun.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Suiun →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        {/* Inns */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Compare inns</span>
          <h2 className={styles.sectionTitle}>Which Hakone Ryokan Have a Private Onsen in the Room?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Nine of these 15 have an open-air bath in every room: Tsuki no Yado Sara, Hakone Ginyu, Kyuan,
            Ten-yu, Karaku, Setsugetsuka, Suiun, KAI Sengokuhara and Susukinohara Ichinoyu. At Yoshiike,
            Mikawaya, Gora Kadan, Hanaori and Tensui Saryo only some room types have one, so choose the room
            type, not just the inn; Hotel Indigo lists in-room onsen baths without saying which are open-air. At
            Sara and Setsugetsuka the room bath is heated water, not onsen; the onsen is in their shared and
            private baths.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Inn", "Area", "Private bath", "Bath in the room", "Reservable private bath", "Dinner", "Getting there", "Book"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Our pick by area and budget</td>
                    <td colSpan={7} style={cellStyle}>
                      <strong>A bath in every room:</strong> Hakone-Yumoto (Sara), Miyanoshita (Hakone Ginyu),
                      Ninotaira (Kyuan, Ten-yu) or Gora (Karaku, Setsugetsuka, Suiun). <strong>Quieter:</strong> Sengokuhara (KAI Sengokuhara, Susukinohara Ichinoyu).{" "}
                      <strong>By the lake:</strong> Hanaori. <strong>Easiest arrival:</strong> Yoshiike, 7 minutes
                      from Hakone-Yumoto Station. <strong>To spend less:</strong> book a standard room and the
                      reservable bath, free at Mikawaya and ¥3,000 for 40 minutes at Hanaori.
                    </td>
                  </tr>
                  {inns.map((row) => (
                    <tr key={row.hotel.title}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        {row.official ? (
                          <a href={row.hotel.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 600 }}>
                            {row.hotel.title}
                          </a>
                        ) : (
                          <KlookLink href={row.hotel.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                            {row.hotel.title}
                          </KlookLink>
                        )}
                      </td>
                      <td style={cellStyle}>{row.area}</td>
                      <td style={cellStyle}>{row.type}</td>
                      <td style={cellStyle}>{row.roomBath}</td>
                      <td style={cellStyle}>{row.reservedBath}</td>
                      <td style={cellStyle}>{row.meals}</td>
                      <td style={cellStyle}>{row.access}</td>
                      <td style={cellStyle}>
                        <KlookLink href={row.official ? hakoneHotels.url : row.hotel.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                          {row.official ? "Nearby on Klook →" : "Klook →"}
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {NEW_CHECKED} for Sara, Setsugetsuka, Suiun, Tensui Saryo and Hotel Indigo;{" "}
            {CHECKED} for the others. Official sites:{" "}
            {officialSources.map(([name, href], i) => (
              <span key={href}>
                {name} <a href={href} target="_blank" rel="noopener noreferrer">{href.replace(/^https:\/\//, "")}</a>
                {i < officialSources.length - 1 ? "; " : "."}
              </span>
            ))}{" "}
            Yoshiike, Mikawaya, Kyuan and Gora Kadan were first read in full {FIRST_READ}. Kyuan&apos;s rooms page
            splits its baths into 2 open-air and 8 semi-open-air. Yoshiike is closed 7 to 10 December 2026.
            Hanaori&apos;s private baths run 15:00 to 22:00 and 7:00 to 9:30. Tensui Saryo&apos;s annex takes no
            children of primary-school age or under, and Suiun takes guests of junior-high age and up only.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakoneGinyu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hakone Ginyu →
            </KlookLink>
            <KlookLink href={hakoneTensuiSaryo.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Tensui Saryo →
            </KlookLink>
            <KlookLink href={hakoneHotelIndigoGora.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hotel Indigo →
            </KlookLink>
            <KlookLink href={hakoneGoraKaraku.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Karaku →
            </KlookLink>
            <KlookLink href={hakoneKaiSengokuhara.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              KAI Sengokuhara →
            </KlookLink>
            <KlookLink href={hakoneAshinokoHanaori.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hanaori →
            </KlookLink>
            <KlookLink href={hakoneHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              All Hakone hotels →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Two more on Klook.</strong> No official site is listed here for{" "}
            <KlookLink href={hakoneYuyuListing.url} target="_blank" rel="sponsored nofollow noopener">YuYu Hakone</KlookLink>{" "}
            or{" "}
            <KlookLink href={hakoneChisujiListing.url} target="_blank" rel="sponsored nofollow noopener">Chisuji Ryokan</KlookLink>
            , so they are not in the table. Read the room type on Klook to see what bath you are booking.
          </p>
        </section>

        {/* Types */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Bath types</span>
          <h2 className={styles.sectionTitle}>Private Open-Air Bath vs Private (Kashikiri) Bath: What Is the Difference?</h2>
          <p className={styles.bodyText}>
            A private open-air bath comes with the room and is yours all night; a kashikiri bath is a separate bath
            you lock for one session of 40 to 60 minutes, usually for guests only. Of these 15 stays, 9 have a room
            bath in every room and 9 offer a kashikiri, family or reservable spa bath; Hakone Yuryo is the place to get a private bath
            without staying.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Type", "What you get", "Cost", "Where (from this guide)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Our pick</td>
                    <td colSpan={3} style={cellStyle}>
                      <strong>Couples, families or tattoos:</strong> a room bath (from ¥45,780 for two at Hanaori).{" "}
                      <strong>One private soak is enough:</strong> a standard room plus the kashikiri bath.{" "}
                      <strong>Day trip:</strong> Hakone Yuryo, ¥10,400 for 120 minutes on a weekday.
                    </td>
                  </tr>
                  {bathTypeRows.map((row) => (
                    <tr key={row.kind}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.kind}</td>
                      <td style={cellStyle}>{row.what}</td>
                      <td style={cellStyle}>{row.cost}</td>
                      <td style={cellStyle}>{row.stays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R03_CHECKED} for Hakone Yuryo ({" "}
            <a href={YURYO_PRIVATE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/spa/private/</a>,{" "}
            <a href={YURYO_PRICE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/price/</a>); the inns as in
            the tables above ({OWN} and {NEW_OWN}), from each inn&apos;s official site listed there.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            Can You Use a Private Onsen in Hakone Without Staying the Night?
          </h3>
          <p className={styles.bodyText}>
            Yes, at Hakone Yuryo, a day-use hot spring 3 minutes by free shuttle bus from Hakone-Yumoto Station (it
            has no rooms to stay in). Its Kaden wing has 19 private open-air bath rooms with a rest room: 7 for up to
            2 people at ¥10,400 on weekdays and ¥11,400 on weekends and holidays, 8 for up to 4 at ¥12,400 / ¥13,400,
            and 4 larger ones at ¥14,400 / ¥15,400, each per room for 120 minutes, towels included. Extra time is
            sold in 30-minute blocks. Weekend rates apply every day from 26 December 2026 to 3 January 2027. Book online
            from one month ahead until 15:00 the day before; last entry is 18:00 on weekdays and 19:00 on weekends.
            The inns&apos; own kashikiri baths above are for staying guests.
          </p>
          <p className={styles.bodyText}>
            A room with a private onsen has the open-air bath on its own terrace or balcony, and it is yours for the
            whole stay, at any hour. A kashikiri (reservable private) bath is a separate bath you lock for one
            session: 40 minutes for
            ¥3,000 at Hanaori, 40 minutes at Kyuan, and about 60 minutes free of charge at Mikawaya, where it is
            first come rather than booked. Semi-open-air means roofed but open to the air on one side. Yoshiike&apos;s
            two reservable baths are indoors, Karaku and Setsugetsuka have three each, and Sara two. At Hakone Ginyu the whole spa pavilion can be
            reserved from 21:00 to 23:00.
          </p>
          <p className={styles.bodyText}>
            Pick the room bath if you have tattoos, travel as a couple or family, or want to bathe late at night and
            again at dawn. Pick the reservable bath if one private soak is enough: you do not pay for the room type.
            If you want Mt Fuji outside the window instead of the Hakone hills, our guide to the{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view">Kawaguchiko ryokan with a Mt Fuji view</Link>{" "}
            does the same comparison for 11 inns at Lake Kawaguchi, where only Fufu has an onsen bath in every room.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakoneKowakienMikawaya.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Mikawaya rooms →
            </KlookLink>
            <KlookLink href={hakoneAshinokoHanaori.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Hanaori rooms →
            </KlookLink>
          </div>
        </section>

        {/* Prices */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Prices</span>
          <h2 className={styles.sectionTitle}>How Much Is a Ryokan with a Private Onsen in Hakone?</h2>
          <p className={styles.bodyText}>
            From ¥45,780 to ¥137,500 a night for two with dinner and breakfast, for the lowest room with its own
            bath at the 8 inns whose own sites show a price. All figures are for two adults in one room, tax
            included, for Wednesday 16 December 2026, read {checkedLabel(PRICE_CHECKED)} and {NEW_OWN}:
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Hanaori (Lake Ashi):</strong> ¥45,780 for a casual twin with an open-air bath and the buffet. The same room type without the bath was ¥43,060.</li>
            <li><strong>Tsuki no Yado Sara (Hakone-Yumoto):</strong> ¥50,200 with breakfast or ¥45,200 room only; no dinner plan was on sale for that night. Every room has an open-air bath.</li>
            <li><strong>Setsugetsuka (Gora):</strong> ¥66,200 on the eel and wagyu sukiyaki dinner plan with breakfast, or ¥50,600 with breakfast only. The standard dinner plan was not on sale that night.</li>
            <li><strong>Suiun (Gora):</strong> ¥87,000 on the standard plan with dinner and breakfast, ¥79,600 with breakfast only, and ¥70,000 room only.</li>
            <li><strong>Mikawaya (Kowakudani):</strong> ¥73,920 for a renewed room with an open-air bath on the winter early-booking plan with dinner and breakfast. An annex room with no bath was ¥42,240.</li>
            <li><strong>Hakone Ginyu (Miyanoshita):</strong> ¥42,500 to ¥66,700 per person with two in a room, so ¥85,000 to ¥133,400 for two, by season and floor, with kaiseki dinner, breakfast, service and tax. From 31 December to 3 January it is the C rate plus ¥14,300.</li>
            <li><strong>Kyuan (Ninotaira):</strong> a weekday standard rate of ¥45,000 to ¥53,000 per person for the main-building rooms, ¥90,000 to ¥106,000 for two.</li>
            <li><strong>Ten-yu (Ninotaira):</strong> ¥92,400 with the buffet dinner and breakfast on 16 December, or ¥77,000 with breakfast only.</li>
            <li><strong>Karaku (Gora):</strong> ¥137,500 for an East wing deluxe room with dinner at Mutsuki and breakfast on 16 December.</li>
          </ul>
          <p className={styles.bodyText}>
            Yoshiike, Gora Kadan, Tensui Saryo, KAI Sengokuhara, Susukinohara Ichinoyu and Hotel Indigo show their
            prices only in a booking calendar, so check your dates on Klook. Prices change by date: Hakone Ginyu&apos;s own table has five
            seasons, and Klook&apos;s Hakone listings add a bathing tax of ¥150 per person per night.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakoneHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check prices on your dates →
            </KlookLink>
          </div>
        </section>

        {/* Tattoos */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tattoos</span>
          <h2 className={styles.sectionTitle}>Are Tattoos OK in a Private Onsen?</h2>
          <p className={styles.bodyText}>
            Yes in a bath in your own room, which is the best reason to book one: it is yours alone. Japan&apos;s
            national tourism organization says many onsen refuse guests with tattoos in shared baths, so check the
            inn&apos;s rule before you use the public bath. Four of the inns state theirs:
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Yoshiike:</strong> tattoos are generally refused in the public baths, but those that two 10 × 14 cm cover seals can hide are allowed. Seals are sold at the front desk.</li>
            <li><strong>Mikawaya:</strong> the public baths are not available. Use the room&apos;s open-air bath or the family bath.</li>
            <li><strong>Gora Kadan:</strong> small fashion tattoos up to about A4 size are allowed. For larger ones, use the private bath.</li>
            <li><strong>Kyuan:</strong> has no public bath, and its FAQ does not state a tattoo rule. Ask if you plan to use the shared reserved bath.</li>
          </ul>
          <p className={styles.bodyText}>
            Read {FIRST_READ} on each inn&apos;s site. At the nine stays with a bath in every room, the room bath
            avoids the question altogether. Hotel Indigo&apos;s thermal spa is shared by men and women in
            swimsuits, read {NEW_OWN}.
          </p>
        </section>

        {/* Freepass (2%): below the same-day block near the top of the page. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Freepass</span>
          <h2 className={styles.sectionTitle}>How Long and How Much Is the Romancecar and Hakone Freepass to Your Ryokan?</h2>
          <p className={styles.bodyText}>
            About 80 minutes from Shinjuku to Hakone-Yumoto, and ¥9,500 return for an adult in Odakyu&apos;s own
            example: the 2-day Hakone Freepass from Shinjuku (¥7,100) plus a Romancecar ticket each way (¥1,200).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["From Shinjuku", "Time", "Adult (child)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Romancecar to Hakone-Yumoto", "About 80 min", "¥1,200 (¥600) limited express ticket, on top of the pass or fare"],
                    ["Hakone Freepass from Shinjuku", "2 days / 3 days", "¥7,100 (¥1,600) / ¥7,500 (¥1,850)"],
                    ["Hakone-Yumoto to Gora, Hakone Tozan Train", "40 to 45 min", "In the Freepass"],
                    ["Return with the Romancecar both ways", "", "¥9,500 (2-day pass + 2 × ¥1,200)"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row[0]}</td>
                      <td style={cellStyle}>{row[1]}</td>
                      <td style={cellStyle}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R01_CHECKED}, Odakyu (
            <a href={ODAKYU_ROMANCECAR_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/romancecar/</a>,{" "}
            <a href={ODAKYU_FREEPASS_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/hakone-freepass/</a>
            ). A Romancecar ticket bought on EMot Online Tickets is ¥50 less. The Gora time is Hakone Navi&apos;s, as in the
            area table.
          </p>
          <p className={styles.bodyText}>
            The pass does not book the room: it is a transport ticket, and the inn is booked separately. What it
            covers is the way to most of these inns: the Hakone Tozan Train
            to Hakone-Yumoto, Miyanoshita and Gora, the cable car and ropeway to Togendai for Hanaori, and Hakone
            Tozan Bus to Sengokuhara. Izu-Hakone Bus is not included, and the inns&apos; own shuttles from Gora and
            Odawara are free anyway. Prices, coverage and the Romancecar surcharge are in our{" "}
            <Link href="/guides/attractions/hakone-free-pass">Hakone Freepass price</Link> guide.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakoneFreepass.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Hakone Freepass on Klook →
            </KlookLink>
          </div>
        </section>

        {/* Booking */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Booking</span>
          <h2 className={styles.sectionTitle}>How Far Ahead Should You Book for January–February 2027?</h2>
          <p className={styles.bodyText}>
            Now, if your night is 31 December to 3 January or the weekend of 6 February. On 19 December the inns&apos;
            own booking pages already showed Karaku sold out for 31 December, Mikawaya sold out and Ten-yu down
            to a 2-night package for 2 January, and Hanaori&apos;s rooms with a bath sold out for Saturday 6 February,
            which is Lunar New Year&apos;s Day 2027 (a public holiday in Hong Kong from 6 to 9 February). Weekdays in
            mid-January and February were still open, at about the December weekday price.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["Night (for 2, dinner and breakfast)", "Hanaori (Lake Ashi)", "Karaku (Gora)", "Ten-yu (Ninotaira)", "Mikawaya (Kowakudani)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>Conclusion</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>31 Dec to 3 Jan and 6 Feb:</strong> book now; some inns are already full and New Year
                      nights cost up to 2.6 times a December weekday. <strong>Weekdays in January and February:</strong>{" "}
                      rooms are open at about the December weekday price, and Ten-yu takes 5% off 30 days ahead.
                    </td>
                  </tr>
                  {[
                    ["Wed 16 Dec 2026 (for comparison)", "¥45,780", "¥137,500", "¥92,400", "¥73,920"],
                    ["Thu 31 Dec 2026", "¥120,920, 3 rooms left", "Sold out", "¥125,400", "Bath rooms gone (rooms without a bath and an annex suite left)"],
                    ["Sat 2 Jan 2027", "¥95,260", "¥138,500, 1 room of that type left", "Sold out except a 2-night package", "Sold out"],
                    ["Wed 13 Jan 2027", "No plan on sale", "No plan on sale", "¥90,200", "Bath rooms on sale"],
                    ["Sat 6 Feb 2027 (Lunar New Year)", "Bath rooms sold out (¥53,100 without a bath)", "From ¥122,000", "Standard bath rooms with dinner sold out", "Bath rooms on sale"],
                    ["Wed 10 Feb 2027", "¥42,720", "¥128,000", "¥91,960 (book 30 days ahead)", "Bath rooms on sale"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row[0]}</td>
                      {row.slice(1).map((c, i) => (
                        <td key={i} style={cellStyle}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {R03_CHECKED}. The lowest room with its own open-air bath on each inn&apos;s own booking
            page, two adults, tax included, non-member price: Hanaori and Karaku on go-ohr.reservation.jp, Ten-yu
            (fkg026) and Mikawaya (fkg027) on go-fujita-kanko.reservation.jp (links under the first table).
            &quot;No plan on sale&quot; means the page listed nothing for that night, without saying why. Lunar New
            Year 2027:{" "}
            <a href={HK_HOLIDAYS_URL} target="_blank" rel="noopener noreferrer">gov.hk/en/about/abouthk/holiday/2027.htm</a>.
            Availability changes by the hour; this is a snapshot, not a forecast.
          </p>
          <p className={styles.bodyText}>
            Two more official signals: Hakone Ginyu charges its C rate plus ¥14,300 per person from 31 December to 3
            January, and Hakone Yuryo&apos;s private baths cost the weekend rate every day from 26 December to 3
            January. Rooms with a bath are a limited part of several inns: 10 of 25 at Mikawaya, and Kyuan has only
            10 rooms in total and KAI Sengokuhara 16. Gora Kadan opens each month six months ahead, on the 1st at
            12:30 Japan time.
          </p>
          <p className={styles.bodyText}>
            Read the cancellation terms before you pay, because they change with where you book. At Gora Kadan,
            direct bookings cost nothing to cancel 8 or more days out, while travel agency bookings carry 70% from
            31 days and 100% from 14 days. Check the terms shown for your room on Klook before you pay. Klook&apos;s
            Hakone listings also show a bathing tax of ¥150 per person per night.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hakoneRyokanKyuan.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check your dates at Kyuan →
            </KlookLink>
            <KlookLink href={hakoneSusukinoharaIchinoyu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Check Susukinohara Ichinoyu →
            </KlookLink>
          </div>
        </section>

        {/* Children */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Families</span>
          <h2 className={styles.sectionTitle}>Can You Stay at a Hakone Ryokan With Children?</h2>
          <p className={styles.bodyText}>
            Yes at most of them, and a room with its own bath lets a family bathe together.
            Gora Kadan has no age limit and lends baby items such as a cot and a kettle. Mikawaya has a
            children&apos;s menu but no baby supplies. Yoshiike asks for each child&apos;s age when you book, and its
            children&apos;s meals follow the adult menu. Kyuan welcomes children but has no elevator. Susukinohara
            Ichinoyu lists a children&apos;s plate, and KAI Sengokuhara lets children up to 6 share a bed. Two of
            the newer additions are for adults: Suiun takes guests of junior-high age and up only, and Tensui
            Saryo&apos;s annex rooms take no children of primary-school age or under. Read {FIRST_READ}, {OWN} and{" "}
            {NEW_OWN}.
          </p>
        </section>

        {/* Times */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Times</span>
          <h2 className={styles.sectionTitle}>What Time Is Check-In at a Hakone Ryokan?</h2>
          <p className={styles.bodyText}>
            Check-in is 14:00 at Yoshiike and Hakone Ginyu, 14:30 at KAI Sengokuhara and 15:00 at Mikawaya, Kyuan,
            Gora Kadan, Sara, Setsugetsuka and Hotel Indigo. Check-out is 10:00 at Yoshiike and
            Mikawaya, and 11:00 at Hakone Ginyu, KAI Sengokuhara, Kyuan, Gora Kadan, Sara, Setsugetsuka and Hotel
            Indigo. Arrive in time for dinner: Yoshiike&apos;s last check-in with dinner
            is 17:00, Kyuan&apos;s check-in closes at 18:00, and Gora Kadan&apos;s latest dinner start is 19:00.
          </p>
        </section>

        {/* Night vs day */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Night or day trip</span>
          <h2 className={styles.sectionTitle}>Should You Stay the Night or Visit Hakone for the Day?</h2>
          <p className={styles.bodyText}>
            Stay if the bath is the point. A night gives you 19 to 20 hours at the inn, with dinner and breakfast,
            while a day trip usually means a public bath and a train home. It also makes the transport simpler: the{" "}
            <Link href="/guides/attractions/hakone-free-pass">Hakone Freepass</Link> has no 1-day version, and
            the 2-day pass from Shinjuku is ¥7,100, with the ¥1,200 Romancecar surcharge on top (read{" "}
            {PASS_DATE}). For the day-out version, see our{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo">Hakone day trip guide</Link>; for what to
            do around the night, hour by hour, our{" "}
            <Link href="/guides/attractions/hakone-2-day-itinerary">Hakone 2 day itinerary</Link>. If Hakone is
            one stop on a longer trip, our{" "}
            <Link href="/guides/attractions/tokyo-7-day-itinerary">Tokyo 7 day itinerary</Link> fits the night in
            as a day trip out of Tokyo, and our{" "}
            <Link href="/guides/attractions/japan-winter-itinerary">Japan winter itinerary</Link> pairs it with the
            snow days. In Kansai, Arima Onsen near Kobe has a ryokan day-use plan with private baths for the
            afternoon — see our <Link href="/guides/attractions/arima-onsen-day-trip">Arima Onsen day trip</Link>{" "}
            guide.
          </p>
        </section>

        <KlookTripPrep
          label="Book the same day"
          heading="What Should You Book Around a Night in Hakone?"
          intro="Once the room is settled, these cover the rest of the trip. Open a listing for the price on your dates."
          items={hakoneRyokanTripPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Staying in Tokyo instead? <Link href="/guides/attractions/spa-laqua-tokyo-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Spa LaQua</Link> (from ¥3,500) and <Link href="/guides/attractions/manyo-club-toyosu-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>Manyo Club Toyosu</Link> (¥3,850) are hot-spring baths in the city; both refuse uncovered tattoos.
          </p>
        </section>
        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>Common Questions</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <KlookTourPicks
          heading="Hakone Ryokan on Klook"
          intro="The 14 inns in the table that Klook sells. Open one for the current price and the room types on your dates."
          tours={inns.filter((row) => !row.official).map((row) => row.hotel)}
        />

        {/* Related articles */}
        <section className={styles.relatedSection}>
          <span className={styles.sectionLabel}>Related guides</span>
          <h2 className={styles.sectionTitle}>Keep Reading</h2>
          <div className={styles.relatedGrid}>
            {relatedGuides.map((guide) => (
              <Link key={guide.href} href={guide.href} className={styles.relatedCard}>
                <div className={styles.relatedIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18M5 21V10l7-5 7 5v11" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                </div>
                <div className={styles.relatedMeta}>
                  <p className={styles.relatedTitle}>{guide.title}</p>
                  <span className={styles.relatedArrow}>Read guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>Choose the room, not just the inn</h2>
            <p className={styles.ctaBannerDesc}>
              At five of these 15 stays only some rooms have their own bath, so check the room type and your dates first.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={hakoneGinyu.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                View Hakone Ginyu →
              </KlookLink>
              <KlookLink href={hakoneHotels.url} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                All Hakone Hotels →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
