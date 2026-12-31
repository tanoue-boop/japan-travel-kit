/**
 * Areas for components/HotelStayBlock.tsx — the site-wide "Where to stay in {city}"
 * block, added 27 Nov 2026 (task jtk-20261127-A28).
 *
 * Why. Most Klook clicks on this site land on 2% tickets and 5% rail, which pays a
 * few yen a click. Klook hotels pay 6.5%, and a reader who has just picked a ticket
 * or a shinkansen still has to sleep somewhere. This block puts one Klook hotel
 * search per area on the pages where that decision comes up.
 *
 * Every `path` below is a Klook `destination/<id>/3-hotel/` hotel search that was
 * either already used elsewhere in lib/klook-links.ts (confirmed when it was added)
 * or confirmed as a live, search-indexed Klook page on 27 Nov 2026 — those are
 * marked "new". No id is guessed. Klook ids are locale-independent, so the same path
 * is served under /en-US/, /ko/, /zh-TW/, /zh-CN/ or /th/ for the reader's language
 * and currency.
 *
 * No prices: Klook answers automated reads of its pages with HTTP 403, so none
 * could be verified.
 *
 * The features are written from facts this site already states on the host pages
 * (lines, stations, which bus goes where) — nothing here is a first-hand review.
 */
import { klookLink } from "./klook-links";
import type { TripcomCity } from "./tripcom-links";
import type { AgodaCity } from "./agoda-links";
import type { Locale } from "./i18n";

/** English is required; a missing translation falls back to it. */
export type HotelText = { en: string } & Partial<Record<Exclude<Locale, "en">, string>>;

export type HotelArea = {
  name: HotelText;
  /** Nearest station or stop, as the host pages name it. */
  station: HotelText;
  /** One line: why stay here. */
  feature: HotelText;
  /** Klook path after the locale segment, e.g. `destination/p50006110-kyoto-station/3-hotel/`. */
  path: string;
};

/** Klook's own locale segment for each language this site publishes. */
const KLOOK_LOCALE: Record<Locale, string> = {
  en: "en-US",
  ko: "ko",
  "zh-tw": "zh-TW",
  "zh-cn": "zh-CN",
  th: "th",
};

/** The Klook hotel search for an area, in the reader's language, with our aid. */
export function hotelAreaUrl(area: HotelArea, locale: Locale): string {
  return klookLink(`https://www.klook.com/${KLOOK_LOCALE[locale]}/${area.path}`);
}

export function pickText(t: HotelText, locale: Locale): string {
  return (locale !== "en" && t[locale]) || t.en;
}

// ---------------------------------------------------------------------------
// Areas
// ---------------------------------------------------------------------------

export const HOTEL_AREAS = {
  // ── Tokyo ────────────────────────────────────────────────────────────────
  shinjuku: {
    name: { en: "Shinjuku", ko: "신주쿠", "zh-tw": "新宿", "zh-cn": "新宿", th: "ชินจูกุ" },
    station: { en: "Shinjuku Station", ko: "신주쿠역", "zh-tw": "新宿站", "zh-cn": "新宿站", th: "สถานีชินจูกุ" },
    feature: {
      en: "Yamanote Line hub; the Odakyu Romancecar to Hakone and the highway buses to Kawaguchiko leave from here.",
      ko: "야마노테선의 주요 역. 하코네행 오다큐 로망스카와 가와구치코행 고속버스가 여기서 출발합니다.",
      "zh-tw": "新宿是山手線的重要車站，開往箱根的小田急浪漫特快與開往河口湖的高速巴士都從這裡出發。",
      "zh-cn": "新宿是山手线的重要车站，前往箱根的小田急浪漫特快和前往河口湖的高速巴士都从这里出发。",
      th: "สถานีหลักของสายยามาโนเตะ (Yamanote Line) รถไฟ Odakyu Romancecar ไปฮาโกเน่และรถบัสระหว่างเมืองไปคาวากุจิโกะออกจากที่นี่",
    },
    path: "destination/p60269837-shinjuku-station/3-hotel/",
  },
  tokyoStation: {
    name: { en: "Tokyo Station / Marunouchi", ko: "도쿄역・마루노우치", "zh-tw": "東京車站・丸之內", "zh-cn": "东京站・丸之内", th: "สถานีโตเกียว / มารุโนะอุจิ" },
    station: { en: "Tokyo Station", ko: "도쿄역", "zh-tw": "東京車站", "zh-cn": "东京站", th: "สถานีโตเกียว" },
    feature: {
      en: "Where the shinkansen lines start, plus the Narita Express and the JR Keiyo Line to Maihama.",
      ko: "신칸센과 나리타 익스프레스, 마이하마 방면 JR 게이요선이 출발하는 역입니다.",
      "zh-tw": "東京車站（丸之內）是新幹線的起點站，成田特快與往舞濱的 JR 京葉線也從這裡發車。",
      "zh-cn": "东京站（丸之内）是新干线的起点站，成田特快和前往舞滨的 JR 京叶线也从这里发车。",
      th: "สถานีต้นทางของรถไฟชินคันเซ็น และเป็นสถานีของ Narita Express รวมถึงรถไฟสาย JR Keiyo ไปไมฮามะ",
    },
    path: "destination/p50006601-tokyo-railway-station/3-hotel/",
  },
  ueno: {
    name: { en: "Ueno / Asakusa", ko: "우에노・아사쿠사", "zh-tw": "上野・淺草", "zh-cn": "上野・浅草", th: "อุเอโนะ / อาซากุสะ" },
    station: { en: "Ueno Station", ko: "우에노역", "zh-tw": "上野站", "zh-cn": "上野站", th: "สถานีอุเอโนะ" },
    feature: {
      en: "On the Yamanote and Ginza lines, with the Keisei Skyliner from Narita arriving at Keisei Ueno.",
      ko: "야마노테선과 긴자선이 지나고, 나리타공항발 게이세이 스카이라이너가 게이세이우에노역에 도착합니다.",
      "zh-tw": "山手線與銀座線經過上野站，從成田機場出發的京成 Skyliner 抵達京成上野站。",
      "zh-cn": "山手线和银座线均经过上野站，从成田机场出发的京成 Skyliner 抵达京成上野站。",
      th: "อยู่บนสายยามาโนเตะ (Yamanote Line) และสายกินซ่า (Ginza Line) และรถไฟ Keisei Skyliner จากนาริตะมาถึงสถานี Keisei Ueno",
    },
    path: "destination/p50214596-ueno/3-hotel/",
  },
  shibuya: {
    name: { en: "Shibuya", ko: "시부야", "zh-tw": "澀谷", "zh-cn": "涩谷", th: "ชิบุยะ" },
    station: { en: "Shibuya Station", ko: "시부야역", "zh-tw": "澀谷站", "zh-cn": "涩谷站", th: "สถานีชิบุยะ" },
    feature: {
      en: "SHIBUYA SKY sits on top of Shibuya Scramble Square, directly above the station — a sunset slot is a walk back to the hotel.",
      ko: "시부야 스카이는 시부야역과 바로 연결된 시부야 스크램블 스퀘어 꼭대기에 있어, 일몰 무렵 방문한 뒤에도 호텔까지 걸어서 돌아갈 수 있습니다.",
      "zh-tw": "SHIBUYA SKY 位於與澀谷站直接連通的澀谷 Scramble Square 頂樓，欣賞完夕陽後，步行即可返回飯店。",
      "zh-cn": "SHIBUYA SKY 位于与涩谷站直接连通的涩谷 Scramble Square 顶层，欣赏完日落后，可以步行返回酒店。",
      th: "SHIBUYA SKY อยู่บนยอดตึก Shibuya Scramble Square ที่เชื่อมกับสถานีโดยตรง ดูพระอาทิตย์ตกแล้วเดินกลับโรงแรมได้",
    },
    path: "destination/p50205584-shibuya-scramble-crossing/3-hotel/",
  },
  ginza: {
    name: { en: "Ginza", ko: "긴자", "zh-tw": "銀座", "zh-cn": "银座", th: "กินซ่า" },
    station: { en: "Ginza / Ginza-itchome Station", ko: "긴자역・긴자잇초메역", "zh-tw": "銀座站・銀座一丁目站", "zh-cn": "银座站・银座一丁目站", th: "สถานีกินซ่า / กินซ่าอิตโชเมะ" },
    feature: {
      en: "Ginza, Marunouchi and Hibiya lines, and the Yurakucho Line from Ginza-itchome runs straight to Toyosu for teamLab Planets.",
      ko: "긴자선・마루노우치선・히비야선이 지나고, 긴자잇초메역에서 유라쿠초선으로 팀랩 플래닛이 있는 도요스까지 환승 없이 갈 수 있습니다.",
      "zh-tw": "銀座線、丸之內線、日比谷線經過，從銀座一丁目站搭有樂町線可直達 teamLab Planets 所在的豐洲。",
      "zh-cn": "银座线、丸之内线、日比谷线经过，从银座一丁目站乘有乐町线可直达 teamLab Planets 所在的丰洲。",
      th: "มีสาย Ginza, Marunouchi และ Hibiya และสาย Yurakucho จากกินซ่าอิตโชเมะวิ่งตรงไปโทโยสุซึ่งเป็นที่ตั้งของ teamLab Planets",
    },
    path: "destination/p50061911-ginza/3-hotel/",
  },
  odaiba: {
    name: { en: "Odaiba", ko: "오다이바", "zh-tw": "台場", "zh-cn": "台场", th: "โอไดบะ" },
    station: { en: "Yurikamome line stations", ko: "유리카모메 각 역", "zh-tw": "百合海鷗號各站", "zh-cn": "百合海鸥号各站", th: "สถานีสาย Yurikamome" },
    feature: {
      en: "Bay-side hotels on the Yurikamome, the same line that stops at Shin-Toyosu for teamLab Planets.",
      ko: "유리카모메선 연선의 베이 지역 호텔. 같은 노선의 신토요스역이 팀랩 플래닛과 가장 가까운 역입니다.",
      "zh-tw": "百合海鷗號沿線的灣岸飯店，同一條線的新豐洲站就是 teamLab Planets 的車站。",
      "zh-cn": "百合海鸥号沿线的湾岸酒店，同一条线的新丰洲站就是 teamLab Planets 的车站。",
      th: "โรงแรมริมอ่าวบนสาย Yurikamome ซึ่งเป็นสายเดียวกับที่จอดสถานี Shin-Toyosu ของ teamLab Planets",
    },
    path: "destination/p50200203-odaiba/3-hotel/",
  },
  roppongi: {
    name: { en: "Roppongi", ko: "롯폰기", "zh-tw": "六本木", "zh-cn": "六本木", th: "รปปงหงิ" },
    station: { en: "Roppongi Station", ko: "롯폰기역", "zh-tw": "六本木站", "zh-cn": "六本木站", th: "สถานีรปปงหงิ" },
    feature: {
      en: "One stop on the Hibiya Line from Kamiyacho, the station for teamLab Borderless at Azabudai Hills.",
      ko: "팀랩 보더리스가 있는 아자부다이 힐스와 가장 가까운 가미야초역에서 히비야선으로 한 정거장입니다.",
      "zh-tw": "距離 teamLab Borderless 所在麻布台之丘的神谷町站，日比谷線只要一站。",
      "zh-cn": "距离 teamLab Borderless 所在麻布台之丘的神谷町站，日比谷线只要一站。",
      th: "ห่างจากสถานี Kamiyacho ของ teamLab Borderless ที่ Azabudai Hills เพียงหนึ่งสถานีบนสาย Hibiya",
    },
    path: "destination/p50048776-roppongi/3-hotel/",
  },
  disneyResort: {
    name: { en: "Tokyo Disney Resort hotels", ko: "도쿄 디즈니 리조트 주변 호텔", "zh-tw": "東京迪士尼度假區周邊飯店", "zh-cn": "东京迪士尼度假区周边酒店", th: "โรงแรมรอบโตเกียวดิสนีย์รีสอร์ท" },
    station: { en: "Disney Resort Line stations", ko: "디즈니 리조트 라인 각 역", "zh-tw": "迪士尼度假區線各站", "zh-cn": "迪士尼度假区线各站", th: "สถานีสาย Disney Resort Line" },
    feature: {
      en: "The hotels around the two parks, linked by the Disney Resort Line monorail — no train back to the city at closing time.",
      ko: "두 파크 주변 호텔로 디즈니 리조트 라인 모노레일로 연결되어, 폐장 후 도심까지 전철을 탈 필요가 없습니다.",
      "zh-tw": "兩座樂園周邊的飯店，以迪士尼度假區線單軌電車連接，閉園後不必再搭電車回市區。",
      "zh-cn": "两座乐园周边的酒店，由迪士尼度假区线单轨电车连接，闭园后不必再坐电车回市区。",
      th: "โรงแรมรอบสองสวนสนุก เชื่อมด้วยโมโนเรล Disney Resort Line ไม่ต้องนั่งรถไฟกลับเมืองตอนสวนปิด",
    },
    path: "destination/p50014798-tokyo-disney-resort/3-hotel/",
  },
  maihama: {
    name: { en: "Maihama", ko: "마이하마", "zh-tw": "舞濱", "zh-cn": "舞滨", th: "ไมฮามะ" },
    station: { en: "Maihama Station (JR Keiyo Line)", ko: "마이하마역(JR 게이요선)", "zh-tw": "舞濱站（JR 京葉線）", "zh-cn": "舞滨站（JR 京叶线）", th: "สถานีไมฮามะ (JR Keiyo Line)" },
    feature: {
      en: "The JR station at the resort entrance, on the Keiyo Line from Tokyo Station.",
      ko: "리조트 입구에 있는 JR역으로, 도쿄역에서 게이요선으로 갑니다.",
      "zh-tw": "度假區入口的 JR 車站，從東京車站搭京葉線即可抵達。",
      "zh-cn": "度假区入口的 JR 车站，从东京站乘京叶线即可抵达。",
      th: "สถานี JR ที่ทางเข้ารีสอร์ท นั่งสาย Keiyo จากสถานีโตเกียว",
    },
    path: "destination/p50231652-maihama/3-hotel/",
  },

  // ── Hakone (two new ids, confirmed 27 Nov 2026) ───────────────────────────
  hakone: {
    name: { en: "Hakone (all areas)", ko: "하코네 전역", "zh-tw": "箱根全區", "zh-cn": "箱根全区", th: "ฮาโกเน่ (ทุกย่าน)" },
    station: { en: "Hakone-Yumoto Station", ko: "하코네유모토역", "zh-tw": "箱根湯本站", "zh-cn": "箱根汤本站", th: "สถานีฮาโกเน่-ยุโมโตะ" },
    feature: {
      en: "Every ryokan and hotel from Yumoto up to Gora and the lake; the Hakone Freepass covers the trains and buses between them.",
      ko: "유모토부터 고라, 아시노코까지 모든 료칸과 호텔. 그 사이의 전철과 버스는 하코네 프리패스로 탈 수 있습니다.",
      "zh-tw": "從湯本到強羅、蘆之湖的所有旅館與飯店，之間的電車與巴士都可用箱根周遊券搭乘。",
      "zh-cn": "从汤本到强罗、芦之湖的所有旅馆和酒店，之间的电车和巴士都可用箱根周游券乘坐。",
      th: "เรียวกังและโรงแรมทั้งหมดตั้งแต่ยุโมโตะถึงโกระและทะเลสาบ รถไฟและรถบัสระหว่างนั้นใช้ Hakone Freepass ได้",
    },
    path: "destination/c441-hakone/3-hotel/",
  },
  hakoneOnsen: {
    name: { en: "Hakone hot-spring inns", ko: "하코네 온천 료칸", "zh-tw": "箱根溫泉旅館", "zh-cn": "箱根温泉旅馆", th: "เรียวกังออนเซ็นฮาโกเน่" },
    station: { en: "Hakone Tozan Line stations (Yumoto–Gora)", ko: "하코네 등산전차 각 역(유모토~고라)", "zh-tw": "箱根登山電車各站（湯本～強羅）", "zh-cn": "箱根登山电车各站（汤本～强罗）", th: "สถานีรถไฟ Hakone Tozan (ยุโมโตะ–โกระ)" },
    feature: {
      en: "Klook's search for Hakone's onsen inns — the night that turns a day trip into the full loop without rushing.",
      ko: "클룩의 하코네 온천 숙소 검색. 하룻밤 묵으면 당일치기로는 빠듯한 순환 코스를 여유 있게 돌 수 있습니다.",
      "zh-tw": "Klook 的箱根溫泉旅館搜尋。住一晚，就能從容走完一日遊很趕的箱根環線。",
      "zh-cn": "Klook 的箱根温泉旅馆搜索。住一晚，就能从容走完一日游很赶的箱根环线。",
      th: "หน้าค้นหาเรียวกังออนเซ็นในฮาโกเน่ของ Klook ค้างหนึ่งคืนก็เที่ยวครบวงได้โดยไม่ต้องรีบ",
    },
    path: "destination/p60271900-hakone-onsen/3-hotel/",
  },
  lakeAshi: {
    name: { en: "Lake Ashi (Hakone-machi / Moto-Hakone)", ko: "아시노코(하코네마치・모토하코네)", "zh-tw": "蘆之湖（箱根町・元箱根）", "zh-cn": "芦之湖（箱根町・元箱根）", th: "ทะเลสาบอาชิ (ฮาโกเน่มาจิ / โมโตะฮาโกเน่)" },
    station: { en: "Hakone-machi / Moto-Hakone (cruise piers, Tozan Bus)", ko: "하코네마치・모토하코네(유람선 선착장, 등산버스)", "zh-tw": "箱根町・元箱根（觀光船碼頭、登山巴士）", "zh-cn": "箱根町・元箱根（观光船码头、登山巴士）", th: "ฮาโกเน่มาจิ / โมโตะฮาโกเน่ (ท่าเรือ, รถบัส Tozan)" },
    feature: {
      en: "Lakeside stays near the Hakone Checkpoint, at the end of the Lake Ashi cruise and a short walk from Hakone Shrine.",
      ko: "하코네 세키쇼 근처 호숫가 숙소. 아시노코 유람선의 종점이며 하코네 신사까지 걸어갈 수 있습니다.",
      "zh-tw": "箱根關所附近的湖畔住宿，是蘆之湖觀光船的終點，步行可到箱根神社。",
      "zh-cn": "箱根关所附近的湖畔住宿，是芦之湖观光船的终点，步行可到箱根神社。",
      th: "ที่พักริมทะเลสาบใกล้ด่าน Hakone Checkpoint ปลายทางเรือล่องทะเลสาบอาชิ และเดินไปศาลเจ้าฮาโกเน่ได้",
    },
    path: "destination/p50310113-hakone-checkpoint/3-hotel/",
  },

  // ── Mt Fuji / Kawaguchiko (two new ids, confirmed 27 Nov 2026) ────────────
  kawaguchikoStation: {
    name: { en: "Kawaguchiko Station area", ko: "가와구치코역 주변", "zh-tw": "河口湖站周邊", "zh-cn": "河口湖站周边", th: "รอบสถานีคาวากุจิโกะ" },
    station: { en: "Kawaguchiko Station", ko: "가와구치코역", "zh-tw": "河口湖站", "zh-cn": "河口湖站", th: "สถานีคาวากุจิโกะ" },
    feature: {
      en: "The end of the Fujikyu Railway and the stop for the highway buses from Shinjuku; the lake sightseeing buses start here.",
      ko: "후지큐 철도의 종점이자 신주쿠발 고속버스 정류장. 호수 주변 관광버스도 여기서 출발합니다.",
      "zh-tw": "富士急行線終點，也是新宿高速巴士的停靠站，環湖觀光巴士也從這裡出發。",
      "zh-cn": "富士急行线终点，也是新宿高速巴士的停靠站，环湖观光巴士也从这里出发。",
      th: "ปลายทางรถไฟ Fujikyu และจุดจอดรถบัสทางด่วนจากชินจูกุ รถบัสชมทะเลสาบก็ออกจากที่นี่",
    },
    path: "destination/p50274308-fujikawaguchiko/3-hotel/",
  },
  lakeKawaguchi: {
    name: { en: "Lake Kawaguchi shore", ko: "가와구치코 호숫가", "zh-tw": "河口湖湖畔", "zh-cn": "河口湖湖畔", th: "ริมทะเลสาบคาวากุจิ" },
    station: { en: "Lake sightseeing bus stops", ko: "호수 순환 관광버스 정류장", "zh-tw": "環湖觀光巴士各站", "zh-cn": "环湖观光巴士各站", th: "ป้ายรถบัสชมทะเลสาบ" },
    feature: {
      en: "Ryokan and hotels along the lake, for the early-morning Fuji view before the day-trippers arrive.",
      ko: "호숫가의 료칸과 호텔. 당일치기 관광객이 오기 전 이른 아침의 후지산을 볼 수 있습니다.",
      "zh-tw": "湖畔的旅館與飯店，可以在一日遊旅客到來之前看清晨的富士山。",
      "zh-cn": "湖畔的旅馆和酒店，可以在一日游游客到来之前看清晨的富士山。",
      th: "เรียวกังและโรงแรมริมทะเลสาบ ได้ชมฟูจิยามเช้าก่อนนักท่องเที่ยวแบบไปกลับจะมาถึง",
    },
    path: "destination/p50143802-lake-kawaguchi/3-hotel/",
  },
  fujiQ: {
    name: { en: "Fuji-Q Highland / Fujiyoshida", ko: "후지큐 하이랜드·후지요시다", "zh-tw": "富士急樂園、富士吉田", "zh-cn": "富士急乐园、富士吉田", th: "ฟูจิคิว ไฮแลนด์ / ฟูจิโยชิดะ" },
    station: { en: "Fujikyu Highland Station", ko: "후지큐 하이랜드역", "zh-tw": "富士急樂園站", "zh-cn": "富士急乐园站", th: "สถานี Fujikyu Highland" },
    feature: {
      en: "One stop before Kawaguchiko, with the park gate next to the station — the base for an opening-time start on the coasters.",
      ko: "가와구치코 한 정거장 전, 역 바로 옆이 파크 입구라 개장 시간에 맞춰 들어가기 좋습니다.",
      "zh-tw": "河口湖的前一站，樂園入口就在車站旁，適合開園就入場。",
      "zh-cn": "河口湖的前一站，乐园入口就在车站旁，适合开园就入场。",
      th: "ก่อนถึงคาวากุจิโกะหนึ่งสถานี ประตูสวนสนุกอยู่ติดสถานี เหมาะกับการเข้าตั้งแต่เปิด",
    },
    path: "destination/p50049627-fuji-q-highland/3-hotel/",
  },

  // ── Kyoto ────────────────────────────────────────────────────────────────
  kyotoStation: {
    name: { en: "Kyoto Station", ko: "교토역", "zh-tw": "京都車站", "zh-cn": "京都站", th: "สถานีเกียวโต" },
    station: { en: "Kyoto Station", ko: "교토역", "zh-tw": "京都車站", "zh-cn": "京都站", th: "สถานีเกียวโต" },
    feature: {
      en: "Where the shinkansen and the Haruka from Kansai Airport arrive, and where the 100 and 101 sightseeing buses start.",
      ko: "신칸센과 간사이공항에서 출발한 특급 하루카가 도착하고, 100・101번 관광버스가 출발합니다.",
      "zh-tw": "新幹線與關西機場特急 HARUKA 的停靠站，100、101 路觀光巴士也從這裡發車。",
      "zh-cn": "新干线和关西机场 HARUKA 的抵达站，100、101 路观光巴士也从这里发车。",
      th: "ชินคันเซ็นและรถไฟ Haruka จากสนามบินคันไซมาถึงที่นี่ และรถบัสท่องเที่ยวสาย 100 และ 101 ออกจากที่นี่",
    },
    path: "destination/p50006110-kyoto-station/3-hotel/",
  },
  karasumaOike: {
    name: { en: "Karasuma Oike / Shijo", ko: "가라스마오이케・시조", "zh-tw": "烏丸御池・四條", "zh-cn": "乌丸御池、四条", th: "คาราสุมะโออิเกะ / ชิโจ" },
    station: { en: "Karasuma Oike Station", ko: "가라스마오이케역", "zh-tw": "烏丸御池站", "zh-cn": "乌丸御池站", th: "สถานีคาราสุมะโออิเกะ" },
    feature: {
      en: "The one point where the Karasuma and Tozai subway lines cross, with Nishiki Market and the evening streets on foot.",
      ko: "가라스마선과 도자이선이 만나는 유일한 환승역으로, 니시키 시장과 저녁에도 활기찬 번화가까지 걸어서 갈 수 있습니다.",
      "zh-tw": "京都地鐵烏丸線與東西線唯一的轉乘站，步行即可抵達錦市場及夜間熱鬧的商圈。",
      "zh-cn": "乌丸线与东西线唯一的换乘站，步行可达锦市场及夜间热闹的街区。",
      th: "สถานีเดียวที่เปลี่ยนสายรถไฟใต้ดินระหว่างสาย Karasuma และสาย Tozai ได้ เดินไปตลาดนิชิกิและย่านสถานบันเทิงยามค่ำคืนได้",
    },
    path: "destination/p50017847-karasuma-oike-station/3-hotel/",
  },
  gion: {
    name: { en: "Gion / Higashiyama", ko: "기온・히가시야마", "zh-tw": "祇園・東山", "zh-cn": "祇园、东山", th: "กิอง / ฮิงาชิยามะ" },
    station: { en: "Gion-Shijo / Higashiyama Station", ko: "기온시조역・히가시야마역", "zh-tw": "祇園四條站・東山站", "zh-cn": "祇园四条站、东山站", th: "สถานีกิอง-ชิโจ / ฮิงาชิยามะ" },
    feature: {
      en: "Walking distance to Kiyomizudera and the old lanes, before the tour buses arrive.",
      ko: "기요미즈데라와 옛 골목까지 걸어서 갈 수 있어 단체 관광객이 버스로 도착하기 전에 둘러볼 수 있습니다.",
      "zh-tw": "步行可到清水寺與老街，能在旅行團遊覽車抵達前逛完。",
      "zh-cn": "步行可到清水寺和老街，可以在旅游团大巴抵达前游览完毕。",
      th: "เดินไปวัดคิโยมิซุและตรอกเก่าได้ ก่อนรถบัสทัวร์จะมาถึง",
    },
    path: "destination/p50294481-gion/3-hotel/",
  },

  // ── Osaka ────────────────────────────────────────────────────────────────
  umeda: {
    name: { en: "Umeda / Osaka Station", ko: "우메다・오사카역", "zh-tw": "梅田・大阪站", "zh-cn": "梅田・大阪站", th: "อุเมดะ / สถานีโอซาก้า" },
    station: { en: "Umeda / Osaka Station", ko: "우메다역・오사카역", "zh-tw": "梅田站・大阪站", "zh-cn": "梅田站・大阪站", th: "สถานีอุเมดะ / โอซาก้า" },
    feature: {
      en: "The northern Midosuji Line hub joined to JR Osaka Station — the base for Kyoto, Kobe and the shinkansen at Shin-Osaka.",
      ko: "JR 오사카역과 연결된 미도스지선 북쪽 거점. 교토・고베・신오사카(신칸센)로 이동하기 좋습니다.",
      "zh-tw": "與 JR 大阪站相連的御堂筋線北側樞紐，往京都、神戶和新大阪（新幹線）都方便。",
      "zh-cn": "与 JR 大阪站相连的御堂筋线北侧枢纽，去京都、神户和新大阪（新干线）都方便。",
      th: "ศูนย์กลางฝั่งเหนือของสาย Midosuji เชื่อมกับสถานี JR โอซาก้า สะดวกไปเกียวโต โกเบ และชินคันเซ็นที่ชินโอซาก้า",
    },
    path: "destination/p50050002-umeda-station/3-hotel/",
  },
  namba: {
    name: { en: "Namba", ko: "난바", "zh-tw": "難波", "zh-cn": "难波", th: "นัมบะ" },
    station: { en: "Namba Station", ko: "난바역", "zh-tw": "難波站", "zh-cn": "难波站", th: "สถานีนัมบะ" },
    feature: {
      en: "Midosuji Line and the Nankai terminus for Kansai Airport, with Dotonbori and Kuromon Market on foot.",
      ko: "미도스지선과 간사이공항행 난카이선 터미널. 도톤보리와 구로몬 시장까지 걸어갈 수 있습니다.",
      "zh-tw": "御堂筋線與往關西機場的南海線起點，步行可到道頓堀和黑門市場。",
      "zh-cn": "御堂筋线和去关西机场的南海线起点，步行可到道顿堀和黑门市场。",
      th: "สาย Midosuji และสถานีต้นทาง Nankai ไปสนามบินคันไซ เดินไปโดทงโบริและตลาดคุโรมงได้",
    },
    path: "destination/p50043205-namba-station/3-hotel/",
  },
  tennoji: {
    name: { en: "Tennoji", ko: "덴노지", "zh-tw": "天王寺", "zh-cn": "天王寺", th: "เทนโนจิ" },
    station: { en: "Tennoji Station", ko: "덴노지역", "zh-tw": "天王寺站", "zh-cn": "天王寺站", th: "สถานีเทนโนจิ" },
    feature: {
      en: "A direct JR Haruka stop from Kansai Airport and the south end of the Midosuji Line.",
      ko: "간사이공항발 JR 하루카가 직행으로 서는 역이자 미도스지선 남쪽 거점입니다.",
      "zh-tw": "關西機場 JR HARUKA 直達的停靠站，也是御堂筋線南側的樞紐。",
      "zh-cn": "关西机场 JR HARUKA 直达的停靠站，也是御堂筋线南侧的枢纽。",
      th: "จุดจอดของ JR Haruka จากสนามบินคันไซโดยตรง และปลายทางใต้ของสาย Midosuji",
    },
    path: "destination/p50039722-tennoji-station/3-hotel/",
  },

  // ── Hiroshima ────────────────────────────────────────────────────────────
  hiroshimaStation: {
    name: { en: "Hiroshima Station", ko: "히로시마역", "zh-tw": "廣島站", "zh-cn": "广岛站", th: "สถานีฮิโรชิม่า" },
    station: { en: "Hiroshima Station", ko: "히로시마역", "zh-tw": "廣島站", "zh-cn": "广岛站", th: "สถานีฮิโรชิม่า" },
    feature: {
      en: "Where the shinkansen stops and the JR Sanyo Line leaves for Miyajimaguchi — no luggage across town on arrival day.",
      ko: "신칸센이 정차하고 미야지마구치행 JR 산요선이 출발하는 역이라 도착일에 짐을 들고 이동할 필요가 없습니다.",
      "zh-tw": "新幹線停靠站，往宮島口的 JR 山陽本線也從這裡出發，抵達當天不必拖行李穿越市區。",
      "zh-cn": "新干线停靠站，去宫岛口的 JR 山阳本线也从这里出发，抵达当天不必拖行李穿越市区。",
      th: "ชินคันเซ็นจอดที่นี่ และรถไฟ JR Sanyo ไปมิยาจิมะกุจิออกจากที่นี่ ไม่ต้องลากกระเป๋าข้ามเมืองวันที่มาถึง",
    },
    path: "destination/p50039899-hiroshima-station/3-hotel/",
  },
  peacePark: {
    name: { en: "Peace Park / Hondori", ko: "평화공원・혼도리", "zh-tw": "和平公園・本通", "zh-cn": "和平公园・本通", th: "สวนสันติภาพ / ฮอนโดริ" },
    station: { en: "Genbaku Dome-mae tram stop", ko: "겐바쿠돔마에 노면전차 정류장", "zh-tw": "原爆圓頂館前電車站", "zh-cn": "原爆圆顶馆前电车站", th: "ป้ายรถราง Genbaku Dome-mae" },
    feature: {
      en: "Walking distance to the Peace Memorial Park and museum, and to the evening restaurants of Hondori.",
      ko: "평화기념공원과 자료관, 저녁 식당가인 혼도리까지 걸어갈 수 있습니다.",
      "zh-tw": "步行可到和平紀念公園與資料館，以及晚上的本通餐廳街。",
      "zh-cn": "步行可到和平纪念公园与资料馆，以及晚上的本通餐厅街。",
      th: "เดินไปสวนอนุสรณ์สันติภาพและพิพิธภัณฑ์ รวมถึงร้านอาหารย่านฮอนโดริได้",
    },
    path: "destination/p50056982-hiroshima-peace-memorial-museum/3-hotel/",
  },
  miyajima: {
    name: { en: "Miyajima", ko: "미야지마", "zh-tw": "宮島", "zh-cn": "宫岛", th: "มิยาจิมะ" },
    station: { en: "Miyajima ferry pier", ko: "미야지마 페리 선착장", "zh-tw": "宮島渡輪碼頭", "zh-cn": "宫岛轮渡码头", th: "ท่าเรือเฟอร์รี่มิยาจิมะ" },
    feature: {
      en: "A night on the island for Itsukushima Shrine after the last day-trip ferries leave.",
      ko: "마지막 당일치기 페리가 떠난 뒤의 이쓰쿠시마 신사를 보려면 섬에서 1박.",
      "zh-tw": "在島上住一晚，可在一日遊旅客搭最後一班渡輪離開後看嚴島神社。",
      "zh-cn": "在岛上住一晚，可在一日游游客坐最后一班轮渡离开后看严岛神社。",
      th: "ค้างบนเกาะหนึ่งคืน เพื่อชมศาลเจ้าอิตสึกุชิมะหลังเรือเฟอร์รี่เที่ยวสุดท้ายของนักท่องเที่ยวไปกลับออกไปแล้ว",
    },
    path: "destination/p50001702-miyajima-itsukushima-shrine/3-hotel/",
  },

  // ── Kanazawa (two new ids, confirmed 27 Nov 2026) ─────────────────────────
  kanazawa: {
    name: { en: "Kanazawa Station area", ko: "가나자와역 주변", "zh-tw": "金澤站周邊", "zh-cn": "金泽站周边", th: "รอบสถานีคานาซาวะ" },
    station: { en: "Kanazawa Station", ko: "가나자와역", "zh-tw": "金澤站", "zh-cn": "金泽站", th: "สถานีคานาซาวะ" },
    feature: {
      en: "Where the Hokuriku Shinkansen from Tokyo arrives and the city loop buses start (Klook's all-Kanazawa search).",
      ko: "도쿄발 호쿠리쿠 신칸센이 도착하고 시내 순환버스가 출발하는 역(클룩의 가나자와 전체 검색).",
      "zh-tw": "東京出發的北陸新幹線抵達站，市內周遊巴士也從這裡出發（Klook 金澤全區搜尋）。",
      "zh-cn": "东京出发的北陆新干线抵达站，市内周游巴士也从这里出发（Klook 金泽全区搜索）。",
      th: "จุดจอดของชินคันเซ็นโฮคุริคุจากโตเกียว และจุดขึ้นรถบัสวนรอบเมือง (หน้าค้นหาโรงแรมทั่วคานาซาวะบน Klook)",
    },
    path: "destination/c445-kanazawa/3-hotel/",
  },
  kenrokuen: {
    name: { en: "Kenroku-en / Korinbo", ko: "겐로쿠엔・고린보", "zh-tw": "兼六園・香林坊", "zh-cn": "兼六园・香林坊", th: "เคนโรคุเอ็น / โครินโบ" },
    station: { en: "Kenrokuen / Korinbo bus stops", ko: "겐로쿠엔・고린보 버스 정류장", "zh-tw": "兼六園・香林坊巴士站", "zh-cn": "兼六园・香林坊巴士站", th: "ป้ายรถบัสเคนโรคุเอ็น / โครินโบ" },
    feature: {
      en: "Kenroku-en, Kanazawa Castle Park and the 21st Century Museum all on foot.",
      ko: "겐로쿠엔, 가나자와성 공원, 21세기 미술관까지 모두 걸어갈 수 있습니다.",
      "zh-tw": "兼六園、金澤城公園與 21 世紀美術館都在步行範圍內。",
      "zh-cn": "兼六园、金泽城公园和 21 世纪美术馆都在步行范围内。",
      th: "เดินไปสวนเคนโรคุเอ็น สวนปราสาทคานาซาวะ และพิพิธภัณฑ์ศิลปะร่วมสมัยศตวรรษที่ 21 ได้",
    },
    path: "destination/p50200296-kenroku-en/3-hotel/",
  },
  higashiChaya: {
    name: { en: "Higashi Chaya District", ko: "히가시차야가이", "zh-tw": "東茶屋街", "zh-cn": "东茶屋街", th: "ย่านฮิงาชิชายะ" },
    station: { en: "Hashibacho bus stop", ko: "하시바초 버스 정류장", "zh-tw": "橋場町巴士站", "zh-cn": "桥场町巴士站", th: "ป้ายรถบัสฮาชิบะโจ" },
    feature: {
      en: "The old teahouse streets by the Asano River, quiet in the early morning before the shops open.",
      ko: "아사노강 옆 옛 찻집 거리로, 가게가 열기 전 이른 아침에는 조용합니다.",
      "zh-tw": "淺野川旁的老茶屋街，清晨店家開門前很安靜。",
      "zh-cn": "浅野川旁的老茶屋街，清晨店铺开门前很安静。",
      th: "ย่านโรงน้ำชาเก่าริมแม่น้ำอาซาโนะ ยามเช้าก่อนร้านเปิดจะเงียบสงบ",
    },
    path: "destination/p50200504-higashi-chaya-district/3-hotel/",
  },

  // ── Hokkaido ─────────────────────────────────────────────────────────────
  sapporoStation: {
    name: { en: "Sapporo Station", ko: "삿포로역", "zh-tw": "札幌站", "zh-cn": "札幌站", th: "สถานีซัปโปโร" },
    station: { en: "Sapporo Station", ko: "삿포로역", "zh-tw": "札幌站", "zh-cn": "札幌站", th: "สถานีซัปโปโร" },
    feature: {
      en: "The JR rapid from New Chitose Airport arrives here, and most ski and day tours pick up nearby.",
      ko: "신치토세공항발 JR 쾌속이 도착하고, 스키・당일 투어 대부분이 근처에서 픽업합니다.",
      "zh-tw": "新千歲機場的 JR 快速列車抵達這裡，大多數滑雪與一日遊團也在附近集合。",
      "zh-cn": "新千岁机场的 JR 快速列车抵达这里，大多数滑雪和一日游团也在附近集合。",
      th: "รถไฟ JR Rapid Airport จากสนามบินนิวชิโตเสะจอดที่สถานีนี้ และทัวร์สกีกับทัวร์ไปกลับส่วนใหญ่รับใกล้ๆ นี้",
    },
    path: "destination/p50006996-sapporo-station/3-hotel/",
  },
  susukino: {
    name: { en: "Susukino / Odori", ko: "스스키노・오도리", "zh-tw": "薄野・大通", "zh-cn": "薄野・大通", th: "ซูซูกิโนะ / โอโดริ" },
    station: { en: "Susukino Station", ko: "스스키노역", "zh-tw": "薄野站", "zh-cn": "薄野站", th: "สถานีซูซูกิโนะ" },
    feature: {
      en: "Sapporo's evening district, a subway stop or two south of the station and next to Odori Park.",
      ko: "삿포로의 밤 거리. 역에서 지하철로 한두 정거장 남쪽, 오도리 공원 옆입니다.",
      "zh-tw": "札幌的夜生活區，從車站搭地鐵往南一兩站，就在大通公園旁。",
      "zh-cn": "札幌的夜生活区，从车站坐地铁往南一两站，就在大通公园旁。",
      th: "ย่านสถานบันเทิงยามค่ำคืนของซัปโปโร ห่างจากสถานีไปทางใต้หนึ่งถึงสองสถานีรถไฟใต้ดิน ติดสวนโอโดริ",
    },
    path: "destination/p50291802-susukino/3-hotel/",
  },
  // New 29 Nov 2026 (task jtk-20261129-02): Klook's "Best hotels near Odori Park" search,
  // confirmed as a live, search-indexed Klook page that day.
  odori: {
    name: { en: "Odori", ko: "오도리", "zh-tw": "大通", "zh-cn": "大通", th: "โอโดริ" },
    station: { en: "Odori Station", ko: "오도리역", "zh-tw": "大通站", "zh-cn": "大通站", th: "สถานีโอโดริ" },
    feature: {
      en: "Odori Park is the Snow Festival's main site; three subway lines meet at Odori Station, one stop from Sapporo Station.",
      ko: "오도리 공원은 눈축제 메인 회장이며, 오도리역에 지하철 3개 노선이 모이고 삿포로역에서 한 정거장입니다.",
      "zh-tw": "大通公園是雪祭主會場，大通站有三條地鐵線交會，離札幌站一站。",
      "zh-cn": "大通公园是雪节主会场，大通站有三条地铁线交汇，离札幌站一站。",
      th: "สวนโอโดริคือสถานที่หลักของเทศกาลหิมะ สถานีโอโดริมีรถไฟใต้ดิน 3 สายมาบรรจบ ห่างจากสถานีซัปโปโรหนึ่งสถานี",
    },
    path: "destination/p50163570-odori-park/3-hotel/",
  },
  // New 29 Nov 2026 (task jtk-20261129-02): Klook's "Best hotels near Niseko Tokyu Grand
  // Hirafu" search, confirmed as a live, search-indexed Klook page that day.
  hirafu: {
    name: { en: "Grand Hirafu", ko: "그랜드 히라후", "zh-tw": "比羅夫（Grand Hirafu）", "zh-cn": "比罗夫（Grand Hirafu）", th: "แกรนด์ฮิราฟุ" },
    station: { en: "Hirafu Welcome Center (bus)", ko: "히라후 웰컴센터(버스)", "zh-tw": "比羅夫遊客中心（巴士）", "zh-cn": "比罗夫游客中心（巴士）", th: "Hirafu Welcome Center (รถบัส)" },
    feature: {
      en: "The village at the foot of Niseko Tokyu Grand Hirafu: lodgings metres from the lifts, and the airport ski bus stops here.",
      ko: "니세코 도큐 그랜드 히라후 기슭의 마을. 리프트 바로 옆에 숙소가 있고 공항 스키버스가 정차합니다.",
      "zh-tw": "Niseko Tokyu Grand Hirafu 山腳的村落：住宿離纜車只有幾步，機場滑雪巴士也停靠這裡。",
      "zh-cn": "Niseko Tokyu Grand Hirafu 山脚的村落：住宿离缆车只有几步，机场滑雪巴士也停靠这里。",
      th: "หมู่บ้านที่ตีนลาน Niseko Tokyu Grand Hirafu ที่พักห่างลิฟต์ไม่กี่เมตร และรถบัสสกีจากสนามบินจอดที่นี่",
    },
    path: "destination/p50049425-niseko-mt-resort-grand-hirafu-ski-resort/3-hotel/",
  },
  niseko: {
    name: { en: "Niseko", ko: "니세코", "zh-tw": "二世谷", "zh-cn": "二世谷", th: "นิเซโกะ" },
    station: { en: "Kutchan Station / Hirafu", ko: "굿찬역・히라후", "zh-tw": "俱知安站・比羅夫", "zh-cn": "俱知安站・比罗夫", th: "สถานีคุตจัง / ฮิราฟุ" },
    feature: {
      en: "Hotels and lodges by the Niseko United lifts — the way to ski more than one day without the long bus ride each morning.",
      ko: "니세코 유나이티드 리프트 근처의 호텔과 로지. 매일 아침 장거리 버스를 타지 않고 여러 날 스키를 탈 수 있습니다.",
      "zh-tw": "Niseko United 纜車旁的飯店與山屋，連滑好幾天也不必每天早上搭長途巴士。",
      "zh-cn": "Niseko United 缆车旁的酒店与山屋，连滑好几天也不必每天早上坐长途巴士。",
      th: "โรงแรมและลอดจ์ใกล้ลิฟต์ Niseko United เล่นสกีหลายวันได้โดยไม่ต้องนั่งรถบัสไกลทุกเช้า",
    },
    path: "destination/p50340243-niseko/3-hotel/",
  },

  // ── Nagano ski (Hakuba / Nozawa) ─────────────────────────────────────────
  hakuba: {
    name: { en: "Hakuba", ko: "하쿠바", "zh-tw": "白馬", "zh-cn": "白马", th: "ฮาคุบะ" },
    station: { en: "Hakuba Station / Happo bus terminal", ko: "하쿠바역・핫포 버스터미널", "zh-tw": "白馬站・八方巴士總站", "zh-cn": "白马站・八方巴士总站", th: "สถานีฮาคุบะ / สถานีรถบัสฮัปโปะ" },
    feature: {
      en: "The valley's hotels and lodges, reached by express bus from Nagano Station.",
      ko: "하쿠바 계곡의 호텔과 로지로, 나가노역에서 특급버스로 갑니다.",
      "zh-tw": "白馬山谷的飯店與山屋，從長野站搭特急巴士前往。",
      "zh-cn": "白马山谷内的酒店和山间旅馆，可从长野站搭特快巴士前往。",
      th: "โรงแรมและลอดจ์ในหุบเขาฮาคุบะ เดินทางถึงได้ด้วยรถบัสด่วนจากสถานีนากาโนะ",
    },
    path: "destination/p50304245-hakuba/3-hotel/",
  },
  nozawa: {
    name: { en: "Nozawa Onsen", ko: "노자와 온천", "zh-tw": "野澤溫泉", "zh-cn": "野泽温泉", th: "โนซาวะออนเซ็น" },
    station: { en: "Iiyama Station + Nozawa Onsen Liner", ko: "이이야마역 + 노자와 온천 라이너", "zh-tw": "飯山站＋野澤溫泉接駁巴士", "zh-cn": "饭山站＋野泽温泉接驳巴士", th: "สถานีอีอิยามะ + รถบัส Nozawa Onsen Liner" },
    feature: {
      en: "A hot-spring village at the foot of the ski area — inns within walking distance of the lifts and the free public baths.",
      ko: "스키장 기슭의 온천 마을. 리프트와 무료 공동 목욕탕까지 걸어갈 수 있는 숙소가 많습니다.",
      "zh-tw": "位於滑雪場山腳的溫泉村，許多旅館走路就能到纜車和免費的外湯。",
      "zh-cn": "位于滑雪场山脚的温泉村，许多旅馆步行就能到缆车和免费的外汤。",
      th: "หมู่บ้านออนเซ็นที่ตีนลานสกี ที่พักหลายแห่งเดินไปลิฟต์และโรงอาบน้ำสาธารณะฟรีได้",
    },
    path: "destination/p50053885-nozawa-onsen-ski-resort/3-hotel/",
  },
  nagano: {
    name: { en: "Nagano city", ko: "나가노 시내", "zh-tw": "長野市區", "zh-cn": "长野市区", th: "เมืองนากาโนะ" },
    station: { en: "Nagano Station", ko: "나가노역", "zh-tw": "長野站", "zh-cn": "长野站", th: "สถานีนากาโนะ" },
    feature: {
      en: "A Hokuriku Shinkansen stop where the express buses to Hakuba and the ski areas leave — one base for several resorts.",
      ko: "호쿠리쿠 신칸센이 정차하는 나가노역에서 하쿠바와 스키장행 특급버스가 출발해, 한곳에 묵으며 여러 스키장을 이용할 수 있습니다.",
      "zh-tw": "北陸新幹線停靠站，往白馬與各滑雪場的特急巴士從這裡出發，住同一處即可前往多座雪場。",
      "zh-cn": "长野站是北陆新干线停靠站，去白马和各滑雪场的特快巴士从这里出发，住在长野市即可前往多个雪场。",
      th: "สถานีบนเส้นทางโฮคุริคุชินคันเซ็น ซึ่งเป็นจุดขึ้นรถบัสด่วนไปฮาคุบะและลานสกี พักเมืองเดียวแล้วเดินทางไปเล่นสกีได้หลายรีสอร์ต",
    },
    path: "destination/c26277-nagano/3-hotel/",
  },

  // ── Yuzawa / GALA (two new ids, confirmed 27 Nov 2026) ────────────────────
  yuzawa: {
    name: { en: "Echigo-Yuzawa", ko: "에치고유자와", "zh-tw": "越後湯澤", "zh-cn": "越后汤泽", th: "เอจิโกะ-ยูซาวะ" },
    station: { en: "Echigo-Yuzawa Station (Joetsu Shinkansen)", ko: "에치고유자와역(조에쓰 신칸센)", "zh-tw": "越後湯澤站（上越新幹線）", "zh-cn": "越后汤泽站（上越新干线）", th: "สถานีเอจิโกะ-ยูซาวะ (ชินคันเซ็น Joetsu)" },
    feature: {
      en: "Onsen ryokan and ski hotels around the shinkansen station, with several ski areas a short shuttle away.",
      ko: "신칸센역 주변의 온천 료칸과 스키 호텔. 여러 스키장이 셔틀로 가깝습니다.",
      "zh-tw": "新幹線車站周邊的溫泉旅館與滑雪飯店，多個雪場搭接駁車就到。",
      "zh-cn": "新干线车站周边的温泉旅馆与滑雪酒店，多个雪场坐接驳车就到。",
      th: "เรียวกังออนเซ็นและโรงแรมสกีรอบสถานีชินคันเซ็น มีลานสกีหลายแห่งใกล้ๆ นั่งรถรับส่งไม่นาน",
    },
    path: "destination/p50341570-yuzawa/3-hotel/",
  },
  gala: {
    name: { en: "GALA Yuzawa", ko: "가라유자와", "zh-tw": "GALA 湯澤", "zh-cn": "GALA 汤泽", th: "GALA ยูซาวะ" },
    station: { en: "GALA Yuzawa Station (ski season)", ko: "가라유자와역(겨울 한정)", "zh-tw": "GALA 湯澤站（冬季限定）", "zh-cn": "GALA 汤泽站（冬季限定）", th: "สถานี Gala-Yuzawa (เฉพาะฤดูหนาว)" },
    feature: {
      en: "Klook's hotel search around the resort itself, for a second ski day without the morning shinkansen.",
      ko: "리조트 주변 클룩 호텔 검색. 아침 신칸센 없이 이틀째 스키를 탈 수 있습니다.",
      "zh-tw": "Klook 的滑雪場周邊飯店搜尋，第二天滑雪不必一早再搭新幹線。",
      "zh-cn": "Klook 的滑雪场周边酒店搜索，第二天滑雪不必一早再坐新干线。",
      th: "หน้าค้นหาโรงแรมรอบรีสอร์ทของ Klook เล่นสกีวันที่สองได้โดยไม่ต้องนั่งชินคันเซ็นตอนเช้า",
    },
    path: "destination/p60271539-gala-yuzawa-snow-resort/3-hotel/",
  },

  // ── Arima / Kobe (two new ids, confirmed 27 Nov 2026) ─────────────────────
  arima: {
    name: { en: "Arima Onsen", ko: "아리마 온천", "zh-tw": "有馬溫泉", "zh-cn": "有马温泉", th: "อาริมะออนเซ็น" },
    station: { en: "Arima Onsen Station (Kobe Electric Railway)", ko: "아리마온센역(고베전철)", "zh-tw": "有馬溫泉站（神戶電鐵）", "zh-cn": "有马温泉站（神户电铁）", th: "สถานีอาริมะออนเซ็น (Kobe Electric Railway)" },
    feature: {
      en: "Ryokan in the hot-spring town itself — the night that lets you bathe after the day visitors have gone back to Osaka and Kobe.",
      ko: "온천 마을 안의 료칸. 당일 방문객이 오사카・고베로 돌아간 뒤 온천을 즐길 수 있습니다.",
      "zh-tw": "溫泉街裡的旅館，一日遊旅客回大阪、神戶後還能慢慢泡湯。",
      "zh-cn": "温泉街里的旅馆，一日游游客回大阪、神户后还能慢慢泡汤。",
      th: "เรียวกังในเมืองออนเซ็นเอง ได้แช่ออนเซ็นหลังนักท่องเที่ยวไปกลับกลับโอซาก้าและโกเบไปแล้ว",
    },
    path: "destination/p60271476-arima-onsen/3-hotel/",
  },
  kobe: {
    name: { en: "Kobe (Sannomiya)", ko: "고베(산노미야)", "zh-tw": "神戶（三宮）", "zh-cn": "神户（三宫）", th: "โกเบ (ซันโนมิยะ)" },
    station: { en: "Sannomiya Station", ko: "산노미야역", "zh-tw": "三宮站", "zh-cn": "三宫站", th: "สถานีซันโนมิยะ" },
    feature: {
      en: "Kobe's hub, with buses and the subway–Kobe Electric route up to Arima.",
      ko: "고베의 중심역으로, 버스나 지하철+고베전철로 아리마까지 갑니다.",
      "zh-tw": "神戶的交通中心，可搭巴士或地鐵轉神戶電鐵上有馬。",
      "zh-cn": "神户的交通中心，可坐巴士或地铁转神户电铁上有马。",
      th: "ศูนย์กลางของโกเบ มีรถบัสและเส้นทางรถไฟใต้ดินต่อ Kobe Electric ขึ้นไปอาริมะ",
    },
    path: "destination/c135-kobe/3-hotel/",
  },

  // ── Fukuoka / Beppu / Yufuin (two new ids, confirmed 27 Nov 2026) ─────────
  hakata: {
    name: { en: "Hakata Station", ko: "하카타역", "zh-tw": "博多站", "zh-cn": "博多站", th: "สถานีฮากาตะ" },
    station: { en: "Hakata Station", ko: "하카타역", "zh-tw": "博多站", "zh-cn": "博多站", th: "สถานีฮากาตะ" },
    feature: {
      en: "The shinkansen and the limited expresses to Beppu and Yufuin leave from here; the airport is two subway stops away.",
      ko: "신칸센과 벳푸・유후인행 특급열차가 출발하고, 공항까지 지하철로 두 정거장입니다.",
      "zh-tw": "新幹線與往別府、由布院的特急列車從這裡出發，到機場只要兩站地鐵。",
      "zh-cn": "新干线和去别府、由布院的特急列车从这里出发，到机场只要两站地铁。",
      th: "ชินคันเซ็นและรถด่วนพิเศษไปเบปปุและยูฟุอินออกจากที่นี่ สนามบินห่างไปสองสถานีรถไฟใต้ดิน",
    },
    path: "destination/p50007409-hakata-station/3-hotel/",
  },
  tenjin: {
    name: { en: "Tenjin", ko: "덴진", "zh-tw": "天神", "zh-cn": "天神", th: "เทนจิน" },
    station: { en: "Tenjin Station", ko: "덴진역", "zh-tw": "天神站", "zh-cn": "天神站", th: "สถานีเทนจิน" },
    feature: {
      en: "Fukuoka's shopping district, by the Nakasu yatai stalls and the Nishitetsu line to Dazaifu.",
      ko: "후쿠오카의 쇼핑가로, 나카스 포장마차와 다자이후행 니시테쓰선이 가깝습니다.",
      "zh-tw": "福岡的購物區，靠近中洲屋台與往太宰府的西鐵線。",
      "zh-cn": "福冈的购物区，靠近中洲屋台和去太宰府的西铁线。",
      th: "ย่านช้อปปิ้งของฟุกุโอกะ ใกล้แผงยาไตนากาสุและรถไฟ Nishitetsu ไปดาไซฟุ",
    },
    path: "destination/p60271225-tenjin-ward/3-hotel/",
  },
  beppu: {
    name: { en: "Beppu", ko: "벳푸", "zh-tw": "別府", "zh-cn": "别府", th: "เบปปุ" },
    station: { en: "Beppu Station (JR Nippo Line)", ko: "벳푸역(JR 닛포선)", "zh-tw": "別府站（JR 日豐本線）", "zh-cn": "别府站（JR 日丰本线）", th: "สถานีเบปปุ (JR Nippo Line)" },
    feature: {
      en: "Onsen hotels in Japan's biggest hot-spring town, with the Hells (jigoku) a bus ride from the station.",
      ko: "일본 최대 온천 도시의 온천 호텔. 지옥온천 순례는 역에서 버스로 이동합니다.",
      "zh-tw": "別府擁有日本規模最大的溫泉鄉，可入住溫泉飯店，從車站搭巴士即可前往地獄巡禮。",
      "zh-cn": "日本规模最大温泉乡的温泉酒店，地狱巡游从车站坐巴士就到。",
      th: "โรงแรมออนเซ็นในเมืองออนเซ็นที่ใหญ่ที่สุดของญี่ปุ่น บ่อนรก (จิโกกุ) นั่งรถบัสจากสถานีไปได้",
    },
    path: "destination/c8601-beppu/3-hotel/",
  },
  yufuin: {
    name: { en: "Yufuin", ko: "유후인", "zh-tw": "由布院", "zh-cn": "由布院", th: "ยูฟุอิน" },
    station: { en: "Yufuin Station (JR Kyudai Line)", ko: "유후인역(JR 규다이선)", "zh-tw": "由布院站（JR 久大本線）", "zh-cn": "由布院站（JR 久大本线）", th: "สถานียูฟุอิน (JR Kyudai Line)" },
    feature: {
      en: "Ryokan in the valley town under Mt Yufu, quiet once the day-trip buses leave.",
      ko: "유후다케 아래 계곡 마을의 료칸. 당일치기 관광객을 태운 버스가 떠나면 마을이 조용해집니다.",
      "zh-tw": "位於由布岳山腳下山谷小鎮的旅館，一日遊的觀光巴士離開後，小鎮便會恢復寧靜。",
      "zh-cn": "位于由布岳山脚下山谷小镇的旅馆，一日游的旅游巴士离开后，小镇便会恢复宁静。",
      th: "เรียวกังในเมืองหุบเขาบริเวณเชิงเขายูฟุ บรรยากาศเงียบสงบหลังจากรถบัสทัวร์แบบไปเช้าเย็นกลับออกจากเมืองแล้ว",
    },
    path: "destination/p50200619-yufuin/3-hotel/",
  },
  // ── Kagoshima (new 16 Dec 2026, task jtk-20261216-R01: c21043-kagoshima is Klook's
  //    search-indexed Kagoshima hotel list; Klook itself answers node with 403) ─────
  kagoshima: {
    name: { en: "Kagoshima-Chuo", ko: "가고시마추오", "zh-tw": "鹿兒島中央", "zh-cn": "鹿儿岛中央", th: "คาโกชิมะชูโอ" },
    station: { en: "Kagoshima-Chuo Station", ko: "가고시마추오역", "zh-tw": "鹿兒島中央站", "zh-cn": "鹿儿岛中央站", th: "สถานีคาโกชิมะชูโอ" },
    feature: {
      en: "The southern end of the Kyushu Shinkansen from Hakata, and a JR Kyushu Rail Pass exchange counter for All Kyushu and Southern passes.",
      ko: "하카타에서 오는 규슈 신칸센의 남쪽 종점으로, 전 규슈・남규슈 패스를 교환하는 창구가 있습니다.",
      "zh-tw": "九州新幹線從博多出發的南端終點，設有全九州・南九州周遊券的兌換窗口。",
      "zh-cn": "九州新干线从博多出发的南端终点，设有全九州・南九州周游券的兑换窗口。",
      th: "ปลายทางใต้ของคิวชูชินคันเซ็นจากฮากาตะ มีเคาน์เตอร์แลกพาส All Kyushu และ Southern Kyushu",
    },
    path: "destination/c21043-kagoshima/3-hotel/",
  },

  // ── Hakodate and Asahikawa (new 21 Dec 2026, task jtk-20261221-R03: Klook's
  //    search-indexed Hakodate city hotel list c119753 and Asahikawa Station list
  //    p50313941; Klook answers node with 403) ─────────────────────────────────
  hakodateStation: {
    name: { en: "Hakodate Station", ko: "하코다테역", "zh-tw": "函館站", "zh-cn": "函馆站", th: "สถานีฮาโกดาเตะ" },
    station: { en: "Hakodate Station", ko: "하코다테역", "zh-tw": "函館站", "zh-cn": "函馆站", th: "สถานีฮาโกดาเตะ" },
    feature: {
      en: "The Ltd. Exp. Hokuto from Sapporo ends here, next to the morning market and the bay.",
      ko: "삿포로발 특급 호쿠토의 종착역으로, 아침시장과 항구가 바로 옆입니다.",
      "zh-tw": "札幌出發的特急北斗號終點站，旁邊就是函館朝市與港灣。",
      "zh-cn": "札幌出发的特急北斗号终点站，旁边就是函馆朝市和港湾。",
      th: "สถานีปลายทางของรถด่วนพิเศษโฮคุโตะจากซัปโปโร อยู่ติดตลาดเช้าและอ่าวฮาโกดาเตะ",
    },
    path: "destination/c119753-hakodate/3-hotel/",
  },
  asahikawaStation: {
    name: { en: "Asahikawa Station", ko: "아사히카와역", "zh-tw": "旭川站", "zh-cn": "旭川站", th: "สถานีอาซาฮิกาวะ" },
    station: { en: "Asahikawa Station", ko: "아사히카와역", "zh-tw": "旭川站", "zh-cn": "旭川站", th: "สถานีอาซาฮิกาวะ" },
    feature: {
      en: "The Lilac and Kamui from Sapporo arrive here; Biei and Furano trains and the Asahiyama Zoo bus leave from here.",
      ko: "삿포로발 라일락・카무이가 도착하고, 비에이・후라노행 열차와 아사히야마 동물원 버스가 출발합니다.",
      "zh-tw": "札幌出發的 Lilac、Kamui 抵達這裡，往美瑛、富良野的列車與旭山動物園巴士也從這裡出發。",
      "zh-cn": "札幌出发的 Lilac、Kamui 抵达这里，往美瑛、富良野的列车和旭山动物园巴士也从这里出发。",
      th: "รถด่วนพิเศษไลแลคและคามุยจากซัปโปโรจอดที่นี่ และรถไฟไปบิเอะ ฟุราโนะ กับรถบัสไปสวนสัตว์อาซาฮิยามะออกจากที่นี่",
    },
    path: "destination/p50313941-asahikawa-station/3-hotel/",
  },
} satisfies Record<string, HotelArea>;

export type HotelAreaKey = keyof typeof HOTEL_AREAS;

/**
 * The Stay22 map address for each area ("Area, City, Japan"), for the map under the
 * Klook buttons (components/Stay22Map.tsx, task jtk-20261127-A30). Each one was
 * checked on 27 Nov 2026 against the place Stay22 resolves it to: "Niseko Hirafu,
 * Kutchan" returns a 404 so Hirafu is written "Hirafu, Niseko", and "Tennoji" alone
 * resolves to the whole ward, so the station is named.
 */
export const HOTEL_AREA_MAP: Record<HotelAreaKey, string> = {
  shinjuku: "Shinjuku, Tokyo, Japan",
  tokyoStation: "Tokyo Station, Tokyo, Japan",
  ueno: "Ueno, Tokyo, Japan",
  shibuya: "Shibuya, Tokyo, Japan",
  ginza: "Ginza, Tokyo, Japan",
  odaiba: "Odaiba, Tokyo, Japan",
  roppongi: "Roppongi, Tokyo, Japan",
  disneyResort: "Tokyo Disney Resort, Urayasu, Japan",
  maihama: "Maihama, Urayasu, Japan",
  hakone: "Hakone, Kanagawa, Japan",
  hakoneOnsen: "Hakone-Yumoto, Hakone, Japan",
  lakeAshi: "Moto-Hakone, Hakone, Japan",
  kawaguchikoStation: "Kawaguchiko Station, Fujikawaguchiko, Japan",
  lakeKawaguchi: "Lake Kawaguchi, Fujikawaguchiko, Japan",
  fujiQ: "Fuji-Q Highland, Fujiyoshida, Japan",
  kyotoStation: "Kyoto Station, Kyoto, Japan",
  karasumaOike: "Karasuma Oike, Kyoto, Japan",
  gion: "Gion, Kyoto, Japan",
  umeda: "Umeda, Osaka, Japan",
  namba: "Namba, Osaka, Japan",
  tennoji: "Tennoji Station, Osaka, Japan",
  hiroshimaStation: "Hiroshima Station, Hiroshima, Japan",
  peacePark: "Hiroshima Peace Memorial Park, Hiroshima, Japan",
  miyajima: "Miyajima, Hatsukaichi, Japan",
  kanazawa: "Kanazawa Station, Kanazawa, Japan",
  kenrokuen: "Kenroku-en, Kanazawa, Japan",
  higashiChaya: "Higashi Chaya District, Kanazawa, Japan",
  sapporoStation: "Sapporo Station, Sapporo, Japan",
  susukino: "Susukino, Sapporo, Japan",
  odori: "Odori Park, Sapporo, Japan",
  hirafu: "Hirafu, Niseko, Japan",
  niseko: "Hirafu, Niseko, Japan",
  hakuba: "Hakuba, Nagano, Japan",
  nozawa: "Nozawa Onsen, Nagano, Japan",
  nagano: "Nagano Station, Nagano, Japan",
  yuzawa: "Echigo-Yuzawa Station, Yuzawa, Japan",
  gala: "GALA Yuzawa, Yuzawa, Japan",
  arima: "Arima Onsen, Kobe, Japan",
  kobe: "Sannomiya, Kobe, Japan",
  hakata: "Hakata Station, Fukuoka, Japan",
  tenjin: "Tenjin, Fukuoka, Japan",
  beppu: "Beppu, Oita, Japan",
  yufuin: "Yufuin, Oita, Japan",
  kagoshima: "Kagoshima-Chuo Station, Kagoshima, Japan",
  // Embeds fetched 21 Dec 2026: titles "Places to stay near Hakodate Station, 12 Wakamatsuchō" and
  // "Places to stay near Asahikawa Station, 8-chōme-3 Miyashitadōri".
  hakodateStation: "Hakodate Station, Hakodate, Japan",
  asahikawaStation: "Asahikawa Station, Asahikawa, Japan",
};

/**
 * The Trip.com city whose hotel list sits next to each area's Klook button (task
 * jtk-20261128-A36). Trip.com lists by municipality, so the Tokyo areas share Tokyo,
 * Miyajima is Hatsukaichi, Niseko is Kutchan and Arima is Kobe. Ids: lib/tripcom-links.ts.
 */
export const HOTEL_AREA_TRIPCOM: Record<HotelAreaKey, TripcomCity> = {
  shinjuku: "tokyo",
  tokyoStation: "tokyo",
  ueno: "tokyo",
  shibuya: "tokyo",
  ginza: "tokyo",
  odaiba: "tokyo",
  roppongi: "tokyo",
  disneyResort: "urayasu",
  maihama: "urayasu",
  hakone: "hakone",
  hakoneOnsen: "hakone",
  lakeAshi: "hakone",
  kawaguchikoStation: "fujikawaguchiko",
  lakeKawaguchi: "fujikawaguchiko",
  fujiQ: "fujiyoshida",
  kyotoStation: "kyoto",
  karasumaOike: "kyoto",
  gion: "kyoto",
  umeda: "osaka",
  namba: "osaka",
  tennoji: "osaka",
  hiroshimaStation: "hiroshima",
  peacePark: "hiroshima",
  miyajima: "hatsukaichi",
  kanazawa: "kanazawa",
  kenrokuen: "kanazawa",
  higashiChaya: "kanazawa",
  sapporoStation: "sapporo",
  susukino: "sapporo",
  odori: "sapporo",
  hirafu: "kutchan",
  niseko: "kutchan",
  hakuba: "hakuba",
  nozawa: "nozawaonsen",
  nagano: "nagano",
  yuzawa: "yuzawa",
  gala: "yuzawa",
  arima: "kobe",
  kobe: "kobe",
  hakata: "fukuoka",
  tenjin: "fukuoka",
  beppu: "beppu",
  yufuin: "yufu",
  kagoshima: "kagoshima",
  hakodateStation: "hakodate",
  asahikawaStation: "asahikawa",
};

/**
 * The Agoda city page next to each area's Klook button on translated pages (task
 * jtk-20261209-A45). null where Agoda has no city page that was confirmed for the area
 * (Miyajima, Fuji-Q / Fujiyoshida, Nozawa Onsen): those cards keep Klook and Trip.com
 * only. Niseko covers Hirafu, Urayasu covers Maihama. Slugs: lib/agoda-links.ts.
 */
export const HOTEL_AREA_AGODA: Record<HotelAreaKey, AgodaCity | null> = {
  shinjuku: "tokyo",
  tokyoStation: "tokyo",
  ueno: "tokyo",
  shibuya: "tokyo",
  ginza: "tokyo",
  odaiba: "tokyo",
  roppongi: "tokyo",
  disneyResort: "urayasu",
  maihama: "urayasu",
  hakone: "hakone",
  hakoneOnsen: "hakone",
  lakeAshi: "hakone",
  kawaguchikoStation: "fujikawaguchiko",
  lakeKawaguchi: "fujikawaguchiko",
  fujiQ: null,
  kyotoStation: "kyoto",
  karasumaOike: "kyoto",
  gion: "kyoto",
  umeda: "osaka",
  namba: "osaka",
  tennoji: "osaka",
  hiroshimaStation: "hiroshima",
  peacePark: "hiroshima",
  miyajima: null,
  kanazawa: "kanazawa",
  kenrokuen: "kanazawa",
  higashiChaya: "kanazawa",
  sapporoStation: "sapporo",
  susukino: "sapporo",
  odori: "sapporo",
  hirafu: "niseko",
  niseko: "niseko",
  hakuba: "hakuba",
  nozawa: null,
  nagano: "nagano",
  yuzawa: "yuzawa",
  gala: "yuzawa",
  arima: "kobe",
  kobe: "kobe",
  hakata: "fukuoka",
  tenjin: "fukuoka",
  beppu: "beppu",
  yufuin: "yufu",
  kagoshima: "kagoshima",
  hakodateStation: "hakodate",
  asahikawaStation: "asahikawa",
};

// ---------------------------------------------------------------------------
// Cities — the default areas and the "how to choose" page, where one exists
// ---------------------------------------------------------------------------

export type HotelCityDef = {
  name: HotelText;
  areas: HotelAreaKey[];
  /** The site's own where-to-stay guide for the city (English only for now). */
  guide?: string;
  /** A second internal page worth linking, e.g. the Disney hotel guide. */
  extra?: { href: string; label: HotelText };
};

export const HOTEL_CITIES = {
  tokyo: {
    name: { en: "Tokyo", ko: "도쿄", "zh-tw": "東京", "zh-cn": "东京", th: "โตเกียว" },
    areas: ["shinjuku", "tokyoStation", "ueno", "shibuya"],
    guide: "/guides/attractions/where-to-stay-in-tokyo",
  },
  "tokyo-disney": {
    name: { en: "Tokyo Disney Resort", ko: "도쿄 디즈니 리조트", "zh-tw": "東京迪士尼度假區", "zh-cn": "东京迪士尼度假区", th: "โตเกียวดิสนีย์รีสอร์ท" },
    areas: ["disneyResort", "maihama", "tokyoStation"],
    extra: {
      href: "/guides/attractions/tokyo-disney-hotels",
      label: {
        en: "Tokyo Disney hotels compared: official, partner and Good Neighbor",
        ko: "도쿄 디즈니 호텔 비교(영어)",
        "zh-tw": "東京迪士尼飯店比較（英文）",
        "zh-cn": "东京迪士尼酒店比较（英文）",
        th: "เปรียบเทียบโรงแรมโตเกียวดิสนีย์ (ภาษาอังกฤษ)",
      },
    },
  },
  kyoto: {
    name: { en: "Kyoto", ko: "교토", "zh-tw": "京都", "zh-cn": "京都", th: "เกียวโต" },
    areas: ["kyotoStation", "karasumaOike", "gion"],
    guide: "/guides/attractions/where-to-stay-in-kyoto",
  },
  osaka: {
    name: { en: "Osaka", ko: "오사카", "zh-tw": "大阪", "zh-cn": "大阪", th: "โอซาก้า" },
    areas: ["namba", "umeda", "tennoji"],
    guide: "/guides/attractions/where-to-stay-in-osaka",
  },
  hiroshima: {
    name: { en: "Hiroshima", ko: "히로시마", "zh-tw": "廣島", "zh-cn": "广岛", th: "ฮิโรชิม่า" },
    areas: ["hiroshimaStation", "peacePark", "miyajima"],
  },
  kanazawa: {
    name: { en: "Kanazawa", ko: "가나자와", "zh-tw": "金澤", "zh-cn": "金泽", th: "คานาซาวะ" },
    areas: ["kanazawa", "kenrokuen", "higashiChaya"],
  },
  hakone: {
    name: { en: "Hakone", ko: "하코네", "zh-tw": "箱根", "zh-cn": "箱根", th: "ฮาโกเน่" },
    areas: ["hakone", "hakoneOnsen", "lakeAshi"],
  },
  kawaguchiko: {
    name: { en: "Kawaguchiko", ko: "가와구치코", "zh-tw": "河口湖", "zh-cn": "河口湖", th: "คาวากุจิโกะ" },
    areas: ["kawaguchikoStation", "lakeKawaguchi", "fujiQ"],
  },
  sapporo: {
    name: { en: "Sapporo", ko: "삿포로", "zh-tw": "札幌", "zh-cn": "札幌", th: "ซัปโปโร" },
    areas: ["sapporoStation", "susukino"],
    guide: "/guides/attractions/where-to-stay-in-sapporo",
  },
  niseko: {
    name: { en: "Niseko", ko: "니세코", "zh-tw": "二世谷", "zh-cn": "二世谷", th: "นิเซโกะ" },
    areas: ["niseko", "sapporoStation"],
    guide: "/guides/attractions/where-to-stay-in-niseko",
  },
  hakuba: {
    name: { en: "Hakuba", ko: "하쿠바", "zh-tw": "白馬", "zh-cn": "白马", th: "ฮาคุบะ" },
    areas: ["hakuba", "nagano"],
    guide: "/guides/attractions/where-to-stay-in-hakuba",
  },
  nozawa: {
    name: { en: "Nozawa Onsen", ko: "노자와 온천", "zh-tw": "野澤溫泉", "zh-cn": "野泽温泉", th: "โนซาวะออนเซ็น" },
    areas: ["nozawa", "nagano"],
  },
  "japan-ski": {
    name: { en: "the ski resorts", ko: "스키장", "zh-tw": "滑雪場", "zh-cn": "滑雪场", th: "รีสอร์ทสกี" },
    areas: ["hakuba", "nozawa", "niseko", "nagano"],
  },
  yuzawa: {
    name: { en: "Yuzawa", ko: "유자와", "zh-tw": "湯澤", "zh-cn": "汤泽", th: "ยูซาวะ" },
    areas: ["yuzawa", "gala", "tokyoStation"],
  },
  arima: {
    name: { en: "Arima Onsen", ko: "아리마 온천", "zh-tw": "有馬溫泉", "zh-cn": "有马温泉", th: "อาริมะออนเซ็น" },
    areas: ["arima", "kobe", "umeda"],
  },
  fukuoka: {
    name: { en: "Fukuoka", ko: "후쿠오카", "zh-tw": "福岡", "zh-cn": "福冈", th: "ฟุกุโอกะ" },
    areas: ["hakata", "tenjin"],
  },
  "beppu-yufuin": {
    name: { en: "Beppu and Yufuin", ko: "벳푸・유후인", "zh-tw": "別府・由布院", "zh-cn": "别府和由布院", th: "เบปปุและยูฟุอิน" },
    areas: ["beppu", "yufuin"],
  },
  // Task jtk-20261221-R03: the three stations a Hokkaido Rail Pass route sleeps at.
  "hokkaido-rail": {
    name: { en: "Sapporo, Hakodate and Asahikawa", ko: "삿포로・하코다테・아사히카와", "zh-tw": "札幌・函館・旭川", "zh-cn": "札幌・函馆・旭川", th: "ซัปโปโร ฮาโกดาเตะ และอาซาฮิกาวะ" },
    areas: ["sapporoStation", "hakodateStation", "asahikawaStation"],
    guide: "/guides/attractions/where-to-stay-in-sapporo",
  },
} satisfies Record<string, HotelCityDef>;

export type HotelCityKey = keyof typeof HOTEL_CITIES;

/** Every where-to-stay guide, for the home page and /guides entry block. */
export const WHERE_TO_STAY_GUIDES: { city: HotelCityKey; href: string }[] = [
  { city: "tokyo", href: "/guides/attractions/where-to-stay-in-tokyo" },
  { city: "kyoto", href: "/guides/attractions/where-to-stay-in-kyoto" },
  { city: "osaka", href: "/guides/attractions/where-to-stay-in-osaka" },
  { city: "sapporo", href: "/guides/attractions/where-to-stay-in-sapporo" },
  { city: "niseko", href: "/guides/attractions/where-to-stay-in-niseko" },
  { city: "hakuba", href: "/guides/attractions/where-to-stay-in-hakuba" },
];
