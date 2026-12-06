/**
 * Same-day cards directly under the first Klook button on three ticket pages that get Klook
 * clicks but no 6.5% / 5% / 20% bookings (task-jtk-20261206-04, same type as the 3-5 Dec -04
 * tasks): teamlab-borderless-tickets, warner-bros-studio-tour-tokyo-tickets and
 * umeda-sky-building-tickets, in every edition.
 *
 * Existing constants only. Each listing was re-read as a live page in the www.klook.com search
 * index on 6 Dec 2026: Tokyo night tour 140853, Roppongi hotels p50048776, Tokyo Subway Ticket
 * 1552, Klook Japan eSIM 109393, hotels near the studio tour p50235622, Ikebukuro hotels
 * p50001867, Haneda limousine bus 150434, Absolute Osaka food tour 86986, Osaka Amazing Pass
 * 82312 and the JR Haruka 18400. Bands: tours and hotels 6.5%, passes and airport transport
 * 5%, eSIM 20%. No ad id (spare list empty). No prices.
 *
 * Each page passes its own (already translated) "book the same day" list; these helpers pick
 * the cards from it, add the `kind` label and the few cards the list did not have, and the
 * page keeps whatever is left in its lower list (`notInCards`).
 */
import type { Locale } from "./i18n";
import {
  hanedaLimousineBus,
  osakaAmazingPass,
  warnerBrosStudioTourHotels,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "./klook-links";
import { withKlookLocale } from "./klook-locale";

type Kind = "night" | "hotel" | "pass" | "esim" | "airportBus" | "airportTrain" | "food";

const KIND: Record<Locale, Record<Kind, string>> = {
  en: { night: "Night tour", hotel: "Hotel", pass: "Pass", esim: "eSIM", airportBus: "Airport bus", airportTrain: "Airport train", food: "Food tour" },
  ko: { night: "나이트 투어", hotel: "호텔", pass: "패스", esim: "eSIM", airportBus: "공항버스", airportTrain: "공항 열차", food: "푸드 투어" },
  "zh-tw": { night: "夜間導覽", hotel: "飯店", pass: "票券", esim: "eSIM", airportBus: "機場巴士", airportTrain: "機場列車", food: "美食導覽" },
  "zh-cn": { night: "夜间导览", hotel: "酒店", pass: "通票", esim: "eSIM", airportBus: "机场巴士", airportTrain: "机场列车", food: "美食导览" },
  th: { night: "ทัวร์กลางคืน", hotel: "โรงแรม", pass: "บัตรเดินทาง", esim: "eSIM", airportBus: "รถบัสสนามบิน", airportTrain: "รถไฟสนามบิน", food: "ทัวร์อาหาร" },
};

type Copy = { label: string; ctaLabel: string; why: string };

const STUDIO_HOTELS: Record<Locale, Copy> = {
  en: {
    label: "Hotels near Warner Bros. Studio Tour Tokyo",
    ctaLabel: "Check hotels near the studio →",
    why: "Klook's hotel search centred on the studio tour, in Nerima and the districts next to it — a late slot or the first slot of the morning without a cross-city ride.",
  },
  ko: {
    label: "워너 브라더스 스튜디오 투어 도쿄 주변 호텔",
    ctaLabel: "스튜디오 주변 호텔 보기 →",
    why: "스튜디오 투어를 중심으로 네리마와 인근 지역의 숙소를 보여 주는 클룩 호텔 검색입니다. 늦은 시간대나 아침 첫 시간대에도 도쿄 시내를 가로질러 이동할 필요가 없습니다.",
  },
  "zh-tw": {
    label: "華納兄弟東京影城周邊飯店",
    ctaLabel: "查看影城周邊飯店 →",
    why: "Klook 以影城為中心的飯店搜尋，涵蓋練馬及鄰近地區；選較晚或早上第一個時段時，不必橫越東京市區往返。",
  },
  "zh-cn": {
    label: "华纳兄弟东京影城周边酒店",
    ctaLabel: "查看影城周边酒店 →",
    why: "Klook 以影城为中心的酒店搜索，覆盖练马及邻近地区；选较晚或早上首个时段时，无需横穿东京市区往返。",
  },
  th: {
    label: "โรงแรมใกล้ Warner Bros. Studio Tour Tokyo",
    ctaLabel: "ดูโรงแรมใกล้สตูดิโอ →",
    why: "หน้าค้นหาโรงแรมของ Klook ที่มีสตูดิโอเป็นศูนย์กลาง ครอบคลุมเนริมะและย่านใกล้เคียง จองรอบเย็นหรือรอบแรกของวันได้โดยไม่ต้องเดินทางข้ามเมือง",
  },
};

const HANEDA_BUS: Record<Locale, Copy> = {
  en: {
    label: hanedaLimousineBus.title,
    ctaLabel: "Check the Haneda bus →",
    why: "Klook's Haneda listing names Ikebukuro and Shinjuku among its stops — each one train from Toshimaen. The studio's own location page also lists an Airport Limousine route from Haneda to a stop at the studio entrance (from 1 March 2026); check that stop on the listing before you book.",
  },
  ko: {
    label: "하네다 공항 – 도쿄 리무진 버스",
    ctaLabel: "하네다 리무진 버스 보기 →",
    why: "클룩 하네다 상품은 도시마엔까지 열차 한 번이면 되는 이케부쿠로와 신주쿠를 정류장으로 안내합니다. 스튜디오 공식 위치 안내에는 2026년 3월 1일부터 하네다에서 스튜디오 정문 정류장까지 가는 공항 리무진 노선도 있으니, 예약 전에 상품 페이지에서 정류장을 확인하세요.",
  },
  "zh-tw": {
    label: "羽田機場－東京利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    why: "Klook 的羽田商品頁列出池袋與新宿等停靠站，這兩地都只要搭一班電車就到豐島園。影城官方交通頁面也列出自 2026 年 3 月 1 日起由羽田開往影城正門站牌的機場利木津巴士路線，預訂前請在商品頁確認停靠站。",
  },
  "zh-cn": {
    label: "羽田机场－东京利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    why: "Klook 的羽田商品页列出池袋和新宿等停靠站，这两地都只需搭一趟电车即可到丰岛园。影城官方交通页面也列出自 2026 年 3 月 1 日起由羽田开往影城正门站点的机场利木津巴士线路，预订前请在商品页确认停靠站。",
  },
  th: {
    label: "รถบัสลีมูซีนสนามบินฮาเนดะ – โตเกียว",
    ctaLabel: "ดูรถบัสฮาเนดะ →",
    why: "หน้าสินค้าฮาเนดะของ Klook ระบุอิเคบุคุโระและชินจูกุเป็นจุดจอด ซึ่งทั้งสองย่านนั่งรถไฟต่อเดียวถึงโทชิมาเอ็น หน้าการเดินทางของสตูดิโอยังระบุเส้นทาง Airport Limousine จากฮาเนดะถึงป้ายหน้าทางเข้าสตูดิโอตั้งแต่ 1 มีนาคม 2026 โปรดตรวจสอบจุดจอดในหน้าสินค้าก่อนจอง",
  },
};

const UMEDA_PASS: Record<Locale, Copy> = {
  en: {
    label: osakaAmazingPass.title,
    ctaLabel: "Check the Osaka pass →",
    why: "The official site gives pass holders free entry to this deck from 9:30 to 15:00 and 10% off from 15:00 to 22:00; the same pass covers Osaka Metro and city buses for the rest of the day.",
  },
  ko: {
    label: "오사카 주유패스(1일 / 2일)",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "공식 사이트 기준으로 이 패스가 있으면 9:30~15:00에는 전망대가 무료, 15:00~22:00에는 10% 할인입니다. 같은 패스로 그날 나머지 시간의 오사카 메트로와 시내버스도 탈 수 있습니다.",
  },
  "zh-tw": {
    label: "大阪周遊卡（1 日／2 日）",
    ctaLabel: "查看大阪周遊卡 →",
    why: "依官方網站，持周遊卡 9:30–15:00 可免費進入這座展望台，15:00–22:00 享 9 折；同一張卡也能搭乘當天其餘時間的大阪地鐵與市營巴士。",
  },
  "zh-cn": {
    label: "大阪周游卡（1 日／2 日）",
    ctaLabel: "查看大阪周游卡 →",
    why: "根据官网，持周游卡 9:30–15:00 可免费进入这座观景台，15:00–22:00 享 9 折；同一张卡还可在当天其余时间乘坐大阪地铁和市营巴士。",
  },
  th: {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "ตามเว็บไซต์ทางการ ผู้ถือพาสเข้าจุดชมวิวนี้ฟรีเวลา 9:30–15:00 และลด 10% เวลา 15:00–22:00 และพาสเดียวกันใช้นั่ง Osaka Metro และรถบัสในเมืองได้ตลอดวันที่เหลือ",
  },
};

const HEADING: Record<"studio" | "umeda", Record<Locale, string>> = {
  studio: {
    en: "What else to book for a Harry Potter Studio Tour day",
    ko: "도쿄 해리포터 스튜디오 가는 날 함께 예약할 것",
    "zh-tw": "去東京哈利波特影城的同一天還能預訂什麼？",
    "zh-cn": "去东京哈利波特影城的同一天还能预订什么？",
    th: "ไป Warner Bros. Studio Tour Tokyo แล้วควรจองอะไรในวันเดียวกันอีก?",
  },
  umeda: {
    en: "What else to book for an Umeda Sky Building evening",
    ko: "우메다 스카이빌딩과 같은 날 예약해 두면 좋은 것",
    "zh-tw": "去梅田藍天大廈的同一天還能預訂什麼？",
    "zh-cn": "去梅田蓝天大厦的同一天还能预订什么？",
    th: "ไป Umeda Sky Building แล้วควรจองอะไรในวันเดียวกันอีก?",
  },
};

/** A card for a product the page's list did not have, on the edition's Klook locale path. */
function extraCard(url: string, copy: Record<Locale, Copy>, kind: string, locale: Locale): KlookSameDayCard {
  const card: KlookSameDayCard = { ...copy.en, url, kind };
  return locale === "en" ? card : withKlookLocale(card, locale, { ...copy[locale], kind });
}

const asCard = (item: KlookTripPrepItem, kind: string): KlookSameDayCard => ({ ...item, kind });

/** The page's lower list without the products already shown as cards. */
export const notInCards = (cards: KlookSameDayCard[]) => (item: { url: string }) =>
  !cards.some((card) => card.url === item.url);

/**
 * teamlab-borderless-tickets. `items` is the page's 4-item list in its usual order
 * (night tour, Tokyo Subway Ticket, eSIM, Roppongi hotels); the cards put the two 6.5%
 * products first: night tour, Roppongi hotels, subway ticket, eSIM.
 */
export function borderlessSameDayCards(locale: Locale, items: KlookTripPrepItem[]): KlookSameDayCard[] {
  const k = KIND[locale];
  return [asCard(items[0], k.night), asCard(items[3], k.hotel), asCard(items[1], k.pass), asCard(items[2], k.esim)];
}

/**
 * warner-bros-studio-tour-tokyo-tickets. `items` is the page's 6-item list (Shinjuku hotels,
 * Ikebukuro hotels, Shinjuku night tour, Tokyo day tour, subway ticket, eSIM). Cards: hotels
 * near the studio (Nerima) and in Ikebukuro, the subway ticket, the Haneda bus, the eSIM.
 */
export function studioTourSameDay(locale: Locale, items: KlookTripPrepItem[]): { heading: string; cards: KlookSameDayCard[] } {
  const k = KIND[locale];
  return {
    heading: HEADING.studio[locale],
    cards: [
      extraCard(warnerBrosStudioTourHotels.url, STUDIO_HOTELS, k.hotel, locale),
      asCard(items[1], k.hotel),
      asCard(items[4], k.pass),
      extraCard(hanedaLimousineBus.url, HANEDA_BUS, k.airportBus, locale),
      asCard(items[5], k.esim),
    ],
  };
}

/**
 * umeda-sky-building-tickets. `items` is the page's 4-item list (Osaka food tour, Umeda
 * hotels, Haruka, eSIM). Cards: the evening food tour, the Osaka Amazing Pass, the Haruka,
 * the eSIM; the Umeda hotels stay in the lower list.
 */
export function umedaSameDay(locale: Locale, items: KlookTripPrepItem[]): { heading: string; cards: KlookSameDayCard[] } {
  const k = KIND[locale];
  return {
    heading: HEADING.umeda[locale],
    cards: [
      asCard(items[0], k.food),
      extraCard(osakaAmazingPass.url, UMEDA_PASS, k.pass, locale),
      asCard(items[2], k.airportTrain),
      asCard(items[3], k.esim),
    ],
  };
}
