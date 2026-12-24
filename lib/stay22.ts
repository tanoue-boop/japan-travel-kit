/**
 * Stay22 — the hotel-map affiliate added 27 Nov 2026 (task jtk-20261127-A30).
 *
 * Stay22 sits between this site and Booking.com, Expedia, Agoda, Trip.com, Vrbo and
 * others: a reader who books through one of its maps pays the partner's own price and
 * the partner's commission reaches us under one account. Two pieces:
 *
 * - The "Let Me Allez" script (pages/_app.tsx, next/script afterInteractive) keyed by
 *   STAY22_LMA_ID. It turns plain Booking.com / Expedia style links into tracked ones;
 *   it is not meant to touch the Klook, Simbye, Sakura, SafetyWing or Wise links.
 * - The map embed below, `embed/gm?aid=…&address=…`. Checked in Chromium on
 *   27 Nov 2026: "Shinjuku, Tokyo, Japan" renders the map with yen nightly prices on
 *   every marker, and a listing click opens the partner with pubref=japantravelkit-
 *   <campaign>. Every address in lib/hotel-stay.ts and on the where-to-stay pages was
 *   also checked to resolve to the intended place (the <title> of the embed names it).
 *
 * The campaign is the page slug (prefixed with the locale on translated pages), so
 * Stay22's report splits bookings by page.
 */
import type { Locale } from "./i18n";
import { HOTEL_AREA_MAP, HOTEL_AREAS, pickText, type HotelAreaKey, type HotelText } from "./hotel-stay";

export const STAY22_AID = "japantravelkit";
export const STAY22_LMA_ID = "6b08d1e509085d34c5ec537f";

/**
 * The inline loader from the Stay22 dashboard, unchanged apart from the lmaID constant
 * and `excludes`. `excludes: ['trip']` (task jtk-20261128-A36): without it the script
 * rewrote the Trip.com buttons in HotelStayBlock to stay22.com/allez/trip and dropped our
 * own Trip.com Allianceid/SID (seen on production 28 Nov 2026). "trip" is the script's own
 * partner key for trip.com; the script unions this array with the dashboard's excludes,
 * so the dashboard's list (viator) still applies.
 * 'agoda' was added the same way on 9 Dec 2026 (task jtk-20261209-A45) so the CJ Agoda
 * links keep our PID and sid; "agoda" is the script's key for agoda.com (letmeallez.js,
 * domains agoda.com, agoda.co.kr, agoda.com.tw, …, read 9 Dec 2026).
 * 'japan-wireless' (task jtk-20261209-A46): letmeallez.js has no japan-wireless.com entry
 * today (read 9 Dec 2026), but an exclude that is not a partner key is matched as a substring
 * of the link URL (the script's `url.includes(exclude)`), so this keeps the via=masaru pocket
 * WiFi links untouched even if Stay22 adds the domain later.
 */
export const STAY22_LMA_SNIPPET = `(function (s, t, a, y, twenty, two) { s.Stay22 = s.Stay22 || {}; s.Stay22.params = { lmaID: '${STAY22_LMA_ID}', excludes: ['trip', 'agoda', 'japan-wireless'] }; twenty = t.createElement(a); two = t.getElementsByTagName(a)[0]; twenty.async = 1; twenty.src = y; two.parentNode.insertBefore(twenty, two); })(window, document, 'script', 'https://lma.stay22.com/letmeallez.js');`;

/**
 * Map addresses for the area names used by the where-to-stay pages' KlookStayAreas
 * lists (lib/klook-links.ts). Each resolved to the intended place on 27 Nov 2026.
 */
export const STAY22_TOKYO_MAPS: Record<string, string> = {
  Shinjuku: "Shinjuku, Tokyo, Japan",
  "Tokyo Station / Marunouchi": "Tokyo Station, Tokyo, Japan",
  "Ueno / Asakusa": "Ueno, Tokyo, Japan",
  Shibuya: "Shibuya, Tokyo, Japan",
  Ginza: "Ginza, Tokyo, Japan",
};
export const STAY22_OSAKA_MAPS: Record<string, string> = {
  Umeda: "Umeda, Osaka, Japan",
  "Umeda / Osaka Station": "Umeda, Osaka, Japan",
  Namba: "Namba, Osaka, Japan",
  Tennoji: "Tennoji Station, Osaka, Japan",
  "Universal City": "Universal City, Osaka, Japan",
  Shinsaibashi: "Shinsaibashi, Osaka, Japan",
};
export const STAY22_KYOTO_MAPS: Record<string, string> = {
  "Kyoto Station": "Kyoto Station, Kyoto, Japan",
  "Karasuma Oike / Shijo": "Karasuma Oike, Kyoto, Japan",
  "Gion / Higashiyama": "Gion, Kyoto, Japan",
  Arashiyama: "Arashiyama, Kyoto, Japan",
};

/**
 * Map centres for pages whose area is not one of the HotelStayBlock areas (task
 * jtk-20261218-A49: one map per itinerary, ski, Hokkaido, day-trip and between-city page).
 * Every address was fetched as an embed on 18 Dec 2026 and its <title> named the intended
 * place: e.g. "Kiroro Resort, Akaigawa" resolves to Tokiwa, Akaigawa (the resort's own
 * address); "Kiroro, Hokkaido" went to Urahoro and "Hoshino Resorts Tomamu", "Maiko Kogen",
 * "Shizukuishi Ski Resort" returned 404, so those are written as below.
 */
export const STAY22_PLACES = {
  nagoyaStation: { address: "Nagoya Station, Nagoya, Japan", name: { en: "Nagoya Station", ko: "나고야역", "zh-tw": "名古屋站", "zh-cn": "名古屋站", th: "สถานีนาโกย่า" } },
  naha: { address: "Kokusai-dori, Naha, Okinawa, Japan", name: { en: "Kokusai-dori, Naha", ko: "나하 국제거리", "zh-tw": "那霸國際通", "zh-cn": "那霸国际通", th: "ถนนโคคุไซ นาฮะ" } },
  takayama: { address: "Takayama Station, Takayama, Japan", name: { en: "Takayama Station", ko: "다카야마역", "zh-tw": "高山站", "zh-cn": "高山站", th: "สถานีทาคายามะ" } },
  sendai: { address: "Sendai Station, Sendai, Japan", name: { en: "Sendai Station", ko: "센다이역", "zh-tw": "仙台站", "zh-cn": "仙台站", th: "สถานีเซนได" } },
  furano: { address: "Furano Station, Furano, Japan", name: { en: "Furano Station", ko: "후라노역", "zh-tw": "富良野站", "zh-cn": "富良野站", th: "สถานีฟุราโนะ" } },
  otaru: { address: "Otaru Station, Otaru, Japan", name: { en: "Otaru Station", ko: "오타루역", "zh-tw": "小樽站", "zh-cn": "小樽站", th: "สถานีโอตารุ" } },
  noboribetsu: { address: "Noboribetsu Onsen, Noboribetsu, Japan", name: { en: "Noboribetsu Onsen", ko: "노보리베쓰 온천", "zh-tw": "登別溫泉", "zh-cn": "登别温泉", th: "โนโบริเบ็ตสึออนเซ็น" } },
  appi: { address: "Appi Kogen, Hachimantai, Japan", name: { en: "Appi Kogen", ko: "앗피 고원", "zh-tw": "安比高原", "zh-cn": "安比高原", th: "อัปปิโคเง็น" } },
  goryu: { address: "Hakuba Goryu, Hakuba, Japan", name: { en: "Hakuba Goryu", ko: "하쿠바 고류", "zh-tw": "白馬五龍", "zh-cn": "白马五龙", th: "ฮาคุบะโกริว" } },
  iwatake: { address: "Hakuba Iwatake, Hakuba, Japan", name: { en: "Hakuba Iwatake", ko: "하쿠바 이와타케", "zh-tw": "白馬岩岳", "zh-cn": "白马岩岳", th: "ฮาคุบะอิวาทาเกะ" } },
  ishiuchi: { address: "Ishiuchi Maruyama, Minamiuonuma, Japan", name: { en: "Ishiuchi Maruyama", ko: "이시우치 마루야마", "zh-tw": "石打丸山", "zh-cn": "石打丸山", th: "อิชิอุจิมารุยามะ" } },
  karuizawa: { address: "Karuizawa Station, Karuizawa, Japan", name: { en: "Karuizawa Station", ko: "가루이자와역", "zh-tw": "輕井澤站", "zh-cn": "轻井泽站", th: "สถานีคารุอิซาวะ" } },
  kiroro: { address: "Kiroro Resort, Akaigawa, Japan", name: { en: "Kiroro", ko: "키로로", "zh-tw": "喜樂樂", "zh-cn": "喜乐乐", th: "คิโรโระ" } },
  lotteArai: { address: "Lotte Arai Resort, Myoko, Japan", name: { en: "Lotte Arai Resort", ko: "롯데 아라이 리조트", "zh-tw": "樂天新井度假村", "zh-cn": "乐天新井度假村", th: "ล็อตเต้ อาราอิ รีสอร์ท" } },
  maiko: { address: "Maiko Snow Resort, Niigata, Japan", name: { en: "Maiko Snow Resort", ko: "마이코 스노 리조트", "zh-tw": "舞子滑雪度假村", "zh-cn": "舞子滑雪度假村", th: "ไมโกะ สโนว์ รีสอร์ท" } },
  suginohara: { address: "Suginohara, Myoko, Japan", name: { en: "Myoko Suginohara", ko: "묘코 스기노하라", "zh-tw": "妙高杉之原", "zh-cn": "妙高杉之原", th: "เมียวโคสุกิโนะฮาระ" } },
  naeba: { address: "Naeba, Yuzawa, Niigata, Japan", name: { en: "Naeba", ko: "나에바", "zh-tw": "苗場", "zh-cn": "苗场", th: "นาเอบะ" } },
  rusutsu: { address: "Rusutsu Resort, Rusutsu, Japan", name: { en: "Rusutsu Resort", ko: "루스츠 리조트", "zh-tw": "留壽都度假村", "zh-cn": "留寿都度假村", th: "รุสุทสึ รีสอร์ท" } },
  shigaKogen: { address: "Shiga Kogen, Yamanouchi, Japan", name: { en: "Shiga Kogen", ko: "시가 고원", "zh-tw": "志賀高原", "zh-cn": "志贺高原", th: "ชิงะโคเง็น" } },
  shizukuishi: { address: "Shizukuishi, Iwate, Japan", name: { en: "Shizukuishi", ko: "시즈쿠이시", "zh-tw": "雫石", "zh-cn": "雫石", th: "ชิซุกุอิชิ" } },
  tomamu: { address: "Tomamu Station, Shimukappu, Hokkaido, Japan", name: { en: "Tomamu", ko: "토마무", "zh-tw": "星野 TOMAMU", "zh-cn": "星野 TOMAMU", th: "โทมามุ" } },
  tsugaike: { address: "Tsugaike Kogen, Otari, Japan", name: { en: "Tsugaike Kogen", ko: "쓰가이케 고원", "zh-tw": "栂池高原", "zh-cn": "栂池高原", th: "สึงะอิเกะโคเง็น" } },
  zao: { address: "Zao Onsen, Yamagata, Japan", name: { en: "Zao Onsen", ko: "자오 온천", "zh-tw": "藏王溫泉", "zh-cn": "藏王温泉", th: "ซาโอะออนเซ็น" } },
  yudanaka: { address: "Yudanaka Onsen, Yamanouchi, Japan", name: { en: "Yudanaka and Shibu Onsen", ko: "유다나카・시부 온천", "zh-tw": "湯田中・澀溫泉", "zh-cn": "汤田中・涩温泉", th: "ยุดานากะและชิบุออนเซ็น" } },
  ginzan: { address: "Ginzan Onsen, Obanazawa, Japan", name: { en: "Ginzan Onsen", ko: "긴잔 온천", "zh-tw": "銀山溫泉", "zh-cn": "银山温泉", th: "กินซังออนเซ็น" } },
  kinosaki: { address: "Kinosaki Onsen, Toyooka, Japan", name: { en: "Kinosaki Onsen", ko: "기노사키 온천", "zh-tw": "城崎溫泉", "zh-cn": "城崎温泉", th: "คิโนะซากิออนเซ็น" } },
  amanohashidate: { address: "Amanohashidate Station, Miyazu, Kyoto, Japan", name: { en: "Amanohashidate", ko: "아마노하시다테", "zh-tw": "天橋立", "zh-cn": "天桥立", th: "อามาโนะฮาชิดาเตะ" } },
  shirahama: { address: "Shirahama Onsen, Shirahama, Wakayama, Japan", name: { en: "Shirahama Onsen", ko: "시라하마 온천", "zh-tw": "白濱溫泉", "zh-cn": "白滨温泉", th: "ชิราฮามะออนเซ็น" } },
  ikebukuro: { address: "Ikebukuro, Tokyo, Japan", name: { en: "Ikebukuro", ko: "이케부쿠로", "zh-tw": "池袋", "zh-cn": "池袋", th: "อิเคะบุคุโระ" } },
  kusatsu: { address: "Kusatsu Onsen, Gunma, Japan", name: { en: "Kusatsu Onsen", ko: "구사쓰 온천", "zh-tw": "草津溫泉", "zh-cn": "草津温泉", th: "คุซัทสึออนเซ็น" } },
  nagasaki: { address: "Nagasaki Station, Nagasaki, Japan", name: { en: "Nagasaki Station", ko: "나가사키역", "zh-tw": "長崎站", "zh-cn": "长崎站", th: "สถานีนางาซากิ" } },
  kumanoHongu: { address: "Kumano Hongu Taisha, Wakayama, Japan", name: { en: "Kumano Hongu Taisha", ko: "구마노 혼구 타이샤", "zh-tw": "熊野本宮大社", "zh-cn": "熊野本宫大社", th: "คุมาโนะฮงงูไทชะ" } },
  takamatsu: { address: "Takamatsu Station, Kagawa, Japan", name: { en: "Takamatsu Station", ko: "다카마쓰역", "zh-tw": "高松站", "zh-cn": "高松站", th: "สถานีทาคามัตสึ" } },
  // "Matsuyama Station, Ehime, Japan" is a 404 on the embed (24 Dec 2026); Okaido resolves to
  // the shopping street by the castle, where most of the city's hotels are.
  matsuyama: { address: "Okaido, Matsuyama, Ehime, Japan", name: { en: "Okaido, Matsuyama", ko: "마쓰야마 오카이도", "zh-tw": "松山大街道", "zh-cn": "松山大街道", th: "โอไคโด มัตสึยามะ" } },
  koyasan: { address: "Koyasan, Koya, Wakayama, Japan", name: { en: "Koyasan", ko: "고야산", "zh-tw": "高野山", "zh-cn": "高野山", th: "โคยะซัง" } },
  nikko: { address: "Nikko Station, Nikko, Japan", name: { en: "Nikko Station", ko: "닛코역", "zh-tw": "日光站", "zh-cn": "日光站", th: "สถานีนิกโก้" } },
} satisfies Record<string, { address: string; name: HotelText }>;

/** A map centre: one of the HotelStayBlock areas, or one of STAY22_PLACES. */
export type Stay22Place = HotelAreaKey | keyof typeof STAY22_PLACES;

export function stay22Place(place: Stay22Place, locale: Locale): { address: string; label: string } {
  if (place in STAY22_PLACES) {
    const p = STAY22_PLACES[place as keyof typeof STAY22_PLACES];
    return { address: p.address, label: pickText(p.name, locale) };
  }
  const key = place as HotelAreaKey;
  return { address: HOTEL_AREA_MAP[key], label: pickText(HOTEL_AREAS[key].name, locale) };
}

/** `address` is "Area, City, Japan" — see the addresses checked in lib/hotel-stay.ts. */
export function stay22MapUrl(address: string, campaign: string): string {
  return `https://www.stay22.com/embed/gm?aid=${STAY22_AID}&address=${encodeURIComponent(address)}&campaign=${encodeURIComponent(campaign)}`;
}

/**
 * Allez link to the partners' hotel list around `address` (task jtk-20261221-A50).
 * Format from Stay22's developer docs (dev.stay22.com/docs/allez/quick-start and
 * /parameters, read 21 Dec 2026): `https://www.stay22.com/allez/roam?aid=<AID>&address=…`,
 * where `roam` lets Stay22 pick the partner (Booking.com, Expedia, …) for each reader, and
 * `campaign` splits the bookings by page in the Hub, the same value as the map embed.
 */
export function stay22AllezUrl(address: string, campaign: string): string {
  return `https://www.stay22.com/allez/roam?aid=${STAY22_AID}&address=${encodeURIComponent(address)}&campaign=${encodeURIComponent(campaign)}`;
}

/** Every area name used by the where-to-stay KlookStayAreas lists, with its checked address. */
export const STAY22_AREA_ADDRESSES: Record<string, string> = {
  ...STAY22_TOKYO_MAPS,
  ...STAY22_OSAKA_MAPS,
  ...STAY22_KYOTO_MAPS,
};

/**
 * A per-area map table without the areas whose map already opens the page (A50: the lead
 * map moved above the first h2), so the same map is not embedded twice.
 */
export function stay22MapsWithout(maps: Record<string, string>, ...areas: string[]): Record<string, string> {
  return Object.fromEntries(Object.entries(maps).filter(([area]) => !areas.includes(area)));
}

/** "usj-hotels" on /guides/attractions/usj-hotels, "ko-usj-hotels" on /ko/…. */
export function stay22Campaign(pathname: string, locale: Locale): string {
  const slug = pathname.split("?")[0].split("/").filter(Boolean).pop() || "home";
  return locale === "en" ? slug : `${locale}-${slug}`;
}
