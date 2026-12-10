import Head from "next/head";
import Link from "next/link";
import StarRating from "../../../../components/StarRating";
import KlookLink from "../../../../components/KlookLink";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import cardStyles from "../../../../styles/SIMCardCard.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import { cheapestUnlimited, formatUsd, latestCheckedAt } from "../../../../lib/esim-prices";
import { klookFor } from "../../../../lib/klook-locale";
import { pocketWifi, pocketWifis, specsCheckedAt } from "../../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { JW_REL, jwPocketWifiUrl } from "../../../../lib/japan-wireless";
import JapanWirelessPick from "../../../../components/JapanWirelessPick";

/**
 * Thai edition of /guides/esim/best-pocket-wifi-japan (task jtk-20261208-TR02). Mirrors the
 * English page as committed on 8 Dec 2026, section by section, with the same tables, five FAQ
 * and the same Klook / Sakura Mobile / official-site buttons in the same order. Every yen figure,
 * counter, floor and hour is the English page's (official sites read 2026-12-07, Klook listings
 * 2026-10-19, airport listings 2026-11-06); the Simbye figure comes from data/esim-prices.json
 * exactly as on the English page.
 *
 * Title: "Pocket WiFi ญี่ปุ่น" — Thai results write the product in Latin letters (th.trip.com
 * "Pocket Wifi ญี่ปุ่น ที่ดีที่สุด 2569", japan-wireless.com/th "เช่า Pocket WiFi สำหรับญี่ปุ่น"),
 * with "เช่า" in front; the Thai spelling พ็อกเก็ตไวไฟ is used in the body. Checked 9 Dec 2026.
 */

const ROUTE = "/th/guides/esim/best-pocket-wifi-japan";
const LOCALE = "th" as const;
const AIRPORT = pocketWifi("ninja-wifi");
const HOTEL = pocketWifi("hotel-delivery");
const AIRPORT_URL = klookFor(AIRPORT.affiliateUrl, LOCALE);
const HOTEL_URL = klookFor(HOTEL.affiliateUrl, LOCALE);
const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "ยังไม่ได้ตรวจสอบ";
const SIMBYE_WEEK = cheapestUnlimited("simbye", 7);
const SIMBYE_WEEK_PRICE = SIMBYE_WEEK ? formatUsd(SIMBYE_WEEK.discountedUsd ?? SIMBYE_WEEK.priceUsd) : "—";
const SIMBYE_WEEK_DAYS = SIMBYE_WEEK?.days ?? 7;
const SPECS_CHECKED = dateLabel(specsCheckedAt, LOCALE);
const BATTERY = (h: string) => `${parseInt(h, 10)} ชั่วโมง`;

const badgeColorMap: Record<string, string> = {
  "bg-blue-500": cardStyles.badgeBlue,
  "bg-green-500": cardStyles.badgeGreen,
  "bg-orange-500": cardStyles.badgeOrange,
};

const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const SAKURA_REL = "sponsored noopener noreferrer nofollow";

const OFFICIAL_CHECKED = "2026-12-07";
const OFFICIAL_CHECKED_LABEL = dateLabel(OFFICIAL_CHECKED, LOCALE);
const SAKURA_PICKUP_SRC = "https://www.sakuramobile.jp/travel/pickup-return/";
const JW_PICKUP_SRC = "https://www.japan-wireless.com/en/how-to-rent";
const SAKURA_SRC = "https://www.sakuramobile.jp/travel/wifi/";
const SAKURA_FUP_SRC =
  "https://support.sakuramobile.jp/hc/en-us/articles/29139634752921--Travel-Pocket-WiFi-I-am-confused-about-unlimited-data-What-does-unlimited-data-service-mean";
const JW_RATES_SRC = "https://www.japan-wireless.com/en/pocket-wifi";
const NINJA_CHECKED = "2026-12-07";
const NINJA_PLAN_SRC = "https://ninjawifi.com/en/plan";
const NINJA_HOME_SRC = "https://ninjawifi.com/en";
const NINJA_PICKUP_SRC = "https://ninjawifi.com/en/receive/airport.html";

const SAKURA_PRICES: { days: number; yen: number; regular: number }[] = [
  { days: 5, yen: 7018, regular: 7500 },
  { days: 7, yen: 8558, regular: 9900 },
  { days: 14, yen: 11616, regular: 18300 },
];
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const perDay = (p: { days: number; yen: number }) => yen(Math.round(p.yen / p.days));
const SAKURA_5 = yen(SAKURA_PRICES[0].yen);
const SAKURA_7 = yen(SAKURA_PRICES[1].yen);
const SAKURA_14 = yen(SAKURA_PRICES[2].yen);
const SAKURA_DAY_LOW = perDay(SAKURA_PRICES[2]);
const NINJA_DAY = yen(1980);
// A46 (9 Dec 2026): pocket WiFi page headline re-read; totals unchanged.
const JW_FROM = "US$4.62";
const JW_PRICES: { days: number; yen: number }[] = [
  { days: 5, yen: 8068 },
  { days: 7, yen: 9960 },
  { days: 14, yen: 13623 },
];
const JW_7 = yen(JW_PRICES[1].yen);
const JW_14 = yen(JW_PRICES[2].yen);
const NINJA_7 = yen(1980 * 7);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" } as const;
const extLink = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;

const WIFI_COPY: Record<string, { name: string; badge: string; collect: string; returnBy: string; pros: string[]; cons: string[]; cta: string }> = {
  "ninja-wifi": {
    name: AIRPORT.name,
    badge: "จองมากที่สุด",
    collect: "เคาน์เตอร์สนามบิน",
    returnBy: "เคาน์เตอร์สนามบิน",
    pros: [
      "อินเทอร์เน็ตมือถือไม่จำกัด",
      "รับและคืนได้ที่สนามบินนานาชาติทุกแห่งในญี่ปุ่น",
      "มีพาวเวอร์แบงก์ให้",
      `รีวิวบน Klook ${AIRPORT.reviews} รายการ คะแนน ${AIRPORT.rating}/5 จองแล้ว ${AIRPORT.bookings}`,
    ],
    cons: ["เชื่อมต่อได้สูงสุด 5 เครื่อง ไม่ใช่ 10 เครื่อง", "ถ้าเที่ยวบินเช้ามืดหรือดึก ต้องดูเวลาเปิดเคาน์เตอร์", "มีอุปกรณ์เพิ่มอีกชิ้นที่ต้องพกและชาร์จ"],
    cta: "จอง Ninja WiFi บน Klook",
  },
  "hotel-delivery": {
    name: "เราเตอร์ส่งถึงโรงแรม",
    badge: "เชื่อมต่อได้มากที่สุด",
    collect: "ส่งถึงโรงแรม",
    returnBy: "ใส่ซองไปรษณีย์ชำระค่าส่งแล้ว หย่อนตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น",
    pros: [
      "เชื่อมต่อได้สูงสุด 10 เครื่อง",
      "อินเทอร์เน็ตมือถือไม่จำกัด",
      "รอรับที่โรงแรม ไม่ต้องต่อคิวที่เคาน์เตอร์เมื่อเดินทางถึง",
      "คืนด้วยซองไปรษณีย์ชำระค่าส่งแล้ว ไม่ต้องไปเคาน์เตอร์",
    ],
    cons: [
      "ส่งถึงโรงแรมได้เฉพาะโตเกียว โอซาก้า นาโกย่า ฟุกุโอกะ และฮอกไกโด",
      "ไม่มีอินเทอร์เน็ตมือถือตั้งแต่ลงเครื่องจนถึงเช็กอิน",
      `รีวิวบน Klook ${HOTEL.reviews} รายการ น้อยกว่าแบบรับที่สนามบิน (${AIRPORT.reviews} รายการ)`,
    ],
    cta: "จองแบบส่งถึงโรงแรมบน Klook",
  },
};

type CompareRow = {
  name: string;
  verdict: string;
  price: string;
  data: string;
  narita: string;
  haneda: string;
  kansai: string;
  hotel: string;
  ret: string;
  href: string;
  kind: "jw" | "sakura" | "official" | "klook";
};

const compareRows: CompareRow[] = [
  {
    name: "Japan Wireless",
    verdict: "ครอบครัวและกลุ่มเพื่อน: เครื่องเดียวต่อได้ 8 อุปกรณ์ ไม่มีเพดานต่อวัน",
    price: `${perDay(JW_PRICES[1])} (7 วัน ${JW_7} รวมค่าส่ง ¥500 และภาษี)`,
    data: "ไม่จำกัด ไม่มีเพดานต่อวันและไม่มี FUP เชื่อมต่อ 8 เครื่อง แถมพาวเวอร์แบงก์ฟรี",
    narita: "อาคาร 1 และ 2",
    haneda: "อาคาร 3",
    kansai: "อาคาร 1 (เคาน์เตอร์ n·e·s·t)",
    hotel: "ได้ (โรงแรม ไปรษณีย์ ที่พัก ยกเว้น Airbnb)",
    ret: "หย่อนซองไปรษณีย์ชำระค่าส่งแล้วลงตู้ไปรษณีย์ก่อนเที่ยงวันของวันถัดจากวันสิ้นสุดการเช่า",
    href: jwPocketWifiUrl(LOCALE),
    kind: "jw",
  },
  {
    name: "Sakura Mobile",
    verdict: "ถูกที่สุดสำหรับ 7 วัน ไม่จำกัด มีเคาน์เตอร์ที่นาริตะ ฮาเนดะ และคันไซ",
    price: `${perDay(SAKURA_PRICES[1])} (7 วัน ${SAKURA_7} รวมภาษี)`,
    data: "ไม่จำกัด เครือข่าย docomo 4G/LTE รับประกันความเร็วสูงวันละ 10GB เชื่อมต่อ 15 เครื่อง",
    narita: "อาคาร 1 ปีกใต้ อาคาร 2",
    haneda: "อาคาร 2 และ 3",
    kansai: "อาคาร 1",
    hotel: "ได้ (ทั่วญี่ปุ่น)",
    ret: "หย่อนซองไปรษณีย์ชำระค่าส่งแล้วลงตู้ไปรษณีย์ญี่ปุ่นก่อนเที่ยงคืนของวันสุดท้าย",
    href: SAKURA_URL,
    kind: "sakura",
  },
  {
    name: `${AIRPORT.name} (Klook WiFi)`,
    verdict: "รับที่เคาน์เตอร์สนามบิน จองบน Klook มากที่สุด",
    price: `${NINJA_DAY} บน ninjawifi.com (Infinite Unlimited) ราคา Klook ดูที่หน้าจอง`,
    data: `ไม่จำกัด เครือข่าย ${AIRPORT.network} เชื่อมต่อ ${AIRPORT.maxDevices} เครื่อง (หน้าจอง Klook)`,
    narita: "อาคาร 1 และ 2",
    haneda: "อาคาร 3",
    kansai: "อาคาร 1",
    hotel: "—",
    ret: "เคาน์เตอร์สนามบิน (คันไซมีกล่องรับคืนด้วย)",
    href: AIRPORT_URL,
    kind: "klook",
  },
  {
    name: "เราเตอร์ส่งถึงโรงแรม (Klook WiFi)",
    verdict: "รอรับที่โรงแรม คืนทางไปรษณีย์",
    price: "— (ราคา Klook ดูที่หน้าจอง เปลี่ยนตามวันที่)",
    data: `ไม่จำกัด เครือข่าย ${HOTEL.network} เชื่อมต่อ ${HOTEL.maxDevices} เครื่อง`,
    narita: "ไม่ได้",
    haneda: "ไม่ได้",
    kansai: "ไม่ได้",
    hotel: "โตเกียว โอซาก้า นาโกย่า ฟุกุโอกะ ฮอกไกโด",
    ret: "ใส่ซองไปรษณีย์ชำระค่าส่งแล้ว หย่อนตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น",
    href: HOTEL_URL,
    kind: "klook",
  },
];

const pickupRows = [
  { airport: "นาริตะ", terminal: "อาคาร 1", company: "Sakura Mobile", counter: "เคาน์เตอร์ JAL ABC ชั้น 1 โถงขาเข้าปีกใต้ (ไม่ใช่ปีกเหนือ)", hours: "06:30 น. ถึง 1 ชั่วโมงหลังเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายมาถึง" },
  { airport: "นาริตะ", terminal: "อาคาร 1", company: "Japan Wireless", counter: "เคาน์เตอร์ JAL ABC อาคารกลางชั้น 1 ปีกใต้", hours: "06:30 น. ถึง 1 ชั่วโมงหลังเที่ยวบินสุดท้ายมาถึง" },
  { airport: "นาริตะ", terminal: "อาคาร 1", company: "Ninja WiFi", counter: "เคาน์เตอร์รับเครื่อง Ninja WiFi", hours: "06:30–21:30 น." },
  { airport: "นาริตะ", terminal: "อาคาร 2", company: "Sakura Mobile", counter: "เคาน์เตอร์ JAL ABC ชั้น 1 โถงขาเข้า", hours: "06:30 น. ถึง 1 ชั่วโมงหลังเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายมาถึง" },
  { airport: "นาริตะ", terminal: "อาคาร 2", company: "Japan Wireless", counter: "เคาน์เตอร์ JAL ABC อาคารหลักชั้น 1", hours: "06:30 น. ถึง 1 ชั่วโมงหลังเที่ยวบินสุดท้ายมาถึง" },
  { airport: "นาริตะ", terminal: "อาคาร 2", company: "Ninja WiFi", counter: "เคาน์เตอร์รับเครื่อง Ninja WiFi", hours: "07:00–21:00 น." },
  { airport: "นาริตะ", terminal: "อาคาร 3", company: "Sakura Mobile", counter: "ไม่มีเคาน์เตอร์ ไปรับที่อาคาร 2 (เดิน 8–10 นาทีหรือรถรับส่งฟรี)", hours: "—" },
  { airport: "ฮาเนดะ", terminal: "อาคาร 2", company: "Sakura Mobile", counter: "Mobile Center ชั้น 3 โถงผู้โดยสารขาออกระหว่างประเทศ", hours: "07:00–22:00 น." },
  { airport: "ฮาเนดะ", terminal: "อาคาร 3", company: "Sakura Mobile", counter: "เคาน์เตอร์ JAL ABC ชั้น 2 โถงขาเข้า", hours: "เปิดทุกช่วงยกเว้น 01:00–04:00 น." },
  { airport: "ฮาเนดะ", terminal: "อาคาร 3", company: "Ninja WiFi (ส่งมอบเครื่องของ Japan Wireless ด้วย)", counter: "เคาน์เตอร์ Ninja WiFi ชั้น 2", hours: "06:30–23:00 น." },
  { airport: "คันไซ", terminal: "อาคาร 1", company: "Sakura Mobile", counter: "เคาน์เตอร์ Sakura Mobile ชั้น 1 โถงขาเข้า", hours: "06:00–23:00 น." },
  { airport: "คันไซ", terminal: "อาคาร 1", company: "Ninja WiFi", counter: "เคาน์เตอร์ Ninja WiFi มีกล่องรับคืน", hours: "06:30–22:30 น." },
  { airport: "คันไซ", terminal: "อาคาร 1", company: "Japan Wireless", counter: "เคาน์เตอร์ n·e·s·t", hours: "—" },
  { airport: "คันไซ", terminal: "อาคาร 2", company: "Sakura Mobile", counter: "ไม่มีเคาน์เตอร์ ไปรับที่อาคาร 1 (รถบัสรับส่งฟรี)", hours: "—" },
];

const unlimitedRows = [
  { name: "Japan Wireless", rule: "ไม่มี FUP ไม่มีเพดานต่อวัน และไม่ลดความเร็ว ถ้าเกิดการลดความเร็วตามนโยบาย จะชดเชยค่าเช่าให้", src: JW_RATES_SRC, srcLabel: "japan-wireless.com/en/pocket-wifi" },
  { name: "Sakura Mobile", rule: "รับประกันความเร็วสูงวันละ 10GB เกินจากนั้นความเร็วอาจลดลง และโควตาเริ่มใหม่ตอนเที่ยงคืน", src: SAKURA_FUP_SRC, srcLabel: "ฝ่ายช่วยเหลือ Sakura Mobile" },
  { name: "Ninja WiFi", rule: "แพ็กเกจไม่จำกัดอาจถูกระงับชั่วคราวเมื่อใช้เกิน 15GB ในวันเดียว ส่วนแพ็กเกจวันละ 10GB (¥1,320) จะช้าลงหลังใช้ครบ 10GB", src: NINJA_HOME_SRC, srcLabel: "ninjawifi.com" },
];

const AIRPORTS_CHECKED = dateLabel("2026-11-06", LOCALE);
const counterRows = [
  { airport: "นาริตะ", who: "J WiFi & Mobile, XCom Global, Telecomsquare, JAL ABC, AnyFone Japan, SoftBank Global Rental", hours: "ส่วนใหญ่ 07:00–21:00 น." },
  { airport: "ฮาเนดะ อาคาร 3", who: "Mobile Center, AnyFone Japan และจุดเช่า WiFi แบบไม่มีพนักงาน 24 ชั่วโมงหน้า Mobile Center", hours: "เคาน์เตอร์ 06:00–23:00 น." },
  { airport: "คันไซ อาคาร 1", who: "Global WiFi, Telecom Square, Sakura Mobile", hours: "06:00–23:00 น." },
];

const faqItems: FaqItem[] = [
  {
    q: "เช่า Pocket WiFi ในญี่ปุ่นราคาเท่าไร?",
    a: `อินเทอร์เน็ตมือถือไม่จำกัดราคาวันละ ${SAKURA_DAY_LOW}–${NINJA_DAY} รวมภาษี ถ้าเช่า 7 วัน Sakura Mobile ราคา ${SAKURA_7} (วันละ ${perDay(SAKURA_PRICES[1])}) Japan Wireless ราคา ${JW_7} รวมค่าส่ง ¥500 (วันละ ${perDay(JW_PRICES[1])}) และ Ninja WiFi วันละ ${NINJA_DAY} รวม ${NINJA_7} ต่อสัปดาห์ (ตรวจสอบข้อมูลจากเว็บไซต์อย่างเป็นทางการของแต่ละบริษัทเมื่อ ${OFFICIAL_CHECKED_LABEL}) ราคานี้คิดต่อเครื่อง ไม่ใช่ต่อคน`,
  },
  {
    q: "รับ Pocket WiFi ที่นาริตะ ฮาเนดะ หรือคันไซได้ที่ไหน?",
    a: `จองก่อนเดินทาง แล้วรับที่เคาน์เตอร์ของบริษัทให้เช่าในสนามบิน Sakura Mobile ใช้เคาน์เตอร์ JAL ABC ที่นาริตะอาคาร 1 (ปีกใต้) และอาคาร 2 ตั้งแต่ 06:30 น. Mobile Center ที่ฮาเนดะ (อาคาร 2, 07:00–22:00 น.) และเคาน์เตอร์ JAL ABC (อาคาร 3) และเคาน์เตอร์ของตัวเองที่คันไซอาคาร 1 (06:00–23:00 น.) ส่วน Ninja WiFi มีเคาน์เตอร์ที่นาริตะอาคาร 1 และ 2 ฮาเนดะอาคาร 3 (06:30–23:00 น.) และคันไซอาคาร 1 (06:30–22:30 น.) (ตรวจสอบข้อมูลจากเว็บไซต์อย่างเป็นทางการเมื่อ ${OFFICIAL_CHECKED_LABEL})`,
  },
  {
    q: "คืน Pocket WiFi ในญี่ปุ่นอย่างไร?",
    a: `Sakura Mobile และ Japan Wireless ให้ซองไปรษณีย์ชำระค่าส่งแล้วมา หย่อนลงตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น รวมถึงตู้ในโถงผู้โดยสารขาออกของสนามบินก่อนจุดตรวจความปลอดภัย Sakura Mobile ต้องหย่อนก่อนเที่ยงคืนของวันสุดท้าย Japan Wireless ก่อนเที่ยงวันของวันถัดไป ส่วน ${AIRPORT.name} บน Klook คืนที่เคาน์เตอร์สนามบิน และคันไซอาคาร 1 มีกล่องรับคืนด้วย (เว็บไซต์อย่างเป็นทางการและหน้าจอง Klook)`,
  },
  {
    q: "Pocket WiFi แบบไม่จำกัดไม่จำกัดจริงไหม?",
    a: `ไม่เสมอไป Japan Wireless ระบุว่าไม่มี FUP และไม่ลดความเร็ว Sakura Mobile รับประกันความเร็วสูงวันละ 10GB และอาจลดความเร็วเมื่อใช้เกินนั้น Ninja WiFi ระบุว่าแพ็กเกจไม่จำกัดอาจถูกระงับชั่วคราวเมื่อใช้เกิน 15GB ในวันเดียว (ตรวจสอบข้อมูลจากเว็บไซต์อย่างเป็นทางการของแต่ละบริษัทเมื่อ ${OFFICIAL_CHECKED_LABEL}) เพดานนี้มีผลมากที่สุดเมื่อหลายคนดูวิดีโอหรือใช้แล็ปท็อปผ่านเราเตอร์เครื่องเดียว`,
  },
  {
    q: "ไปญี่ปุ่นใช้ Pocket WiFi หรือ eSIM ดีกว่า?",
    a: `ถ้าเดินทาง 1–2 คนและโทรศัพท์รองรับ eSIM ควรใช้ eSIM แพ็กเกจไม่จำกัด ${SIMBYE_WEEK_DAYS} วันของ Simbye ราคา ${SIMBYE_WEEK_PRICE} เมื่อใช้โค้ดของเรา (ตรวจสอบเมื่อ ${pricesCheckedAt}) เทียบกับ ${SAKURA_7} สำหรับเราเตอร์ Sakura Mobile 7 วัน และไม่ต้องรับ ชาร์จ หรือคืนอะไร Pocket WiFi เหมาะกว่าเมื่อใช้ร่วมกันตั้งแต่ 3 คนหรือ 3 เครื่องขึ้นไป หรือเมื่อโทรศัพท์ใช้ eSIM ไม่ได้`,
  },
];

const TITLE = "เช่า Pocket WiFi ญี่ปุ่น 2026: เริ่มต้นวันละ ¥830 เทียบราคา";
const H1 = TITLE;
const DESC =
  "เช่า Pocket WiFi ญี่ปุ่นแบบไม่จำกัด วันละ ¥830–¥1,980 เทียบ Sakura Mobile, Japan Wireless, Ninja WiFi และจุดรับที่นาริตะ ฮาเนดะ คันไซ";

const trail: Crumb[] = [...TRAIL_BASE.th, { href: "/th/guides/esim/best-esim-japan", label: "eSIM ญี่ปุ่น" }, { label: "Pocket WiFi ญี่ปุ่น" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThBestPocketWifiJapanPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.th }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "Sakura Mobile Japan pocket WiFi rental (7 days)",
              description: "อินเทอร์เน็ตมือถือไม่จำกัดบนเครือข่าย docomo 4G/LTE เชื่อมต่อได้สูงสุด 15 เครื่อง แบตเตอรี่ 20 ชั่วโมง รับที่สนามบินหรือส่งถึงโรงแรม คืนด้วยซองไปรษณีย์ชำระค่าส่งแล้ว ราคาคือค่าเช่า 7 วันรวมภาษีตามที่ sakuramobile.jp แสดง",
              brand: "Sakura Mobile",
              currency: "JPY",
              lowPrice: SAKURA_PRICES[1].yen,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            เทียบพ็อกเก็ตไวไฟอินเทอร์เน็ตไม่จำกัดของ Sakura Mobile, Japan Wireless และ Ninja WiFi (บน Klook) ทั้งราคาต่อวัน จุดรับที่สนามบินนาริตะ ฮาเนดะ คันไซ และวิธีคืนเครื่อง
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาอย่างเป็นทางการ ${OFFICIAL_CHECKED_LABEL}`, `ตรวจสอบหน้าจอง Klook ${SPECS_CHECKED}`, "ทุกตัวเลือกเป็นอินเทอร์เน็ตไม่จำกัด"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ค่าเช่า Pocket WiFi ในญี่ปุ่นแบบอินเทอร์เน็ตไม่จำกัดเริ่มที่วันละ {SAKURA_DAY_LOW} (Sakura Mobile, 14 วัน {SAKURA_14}) ไปจนถึงวันละ {NINJA_DAY} (Ninja WiFi) รวมภาษี และเช่า 7 วันราคา {SAKURA_7}–{NINJA_7} บนเว็บไซต์ของแต่ละบริษัท (ตรวจสอบเมื่อ {OFFICIAL_CHECKED_LABEL}) จองออนไลน์ก่อนเดินทาง แล้วรับเราเตอร์ที่เคาน์เตอร์ในสนามบินนาริตะ ฮาเนดะ หรือคันไซ หรือให้ส่งถึงโรงแรม ตอนคืนก็แค่หย่อนซองไปรษณีย์ชำระค่าส่งแล้วลงตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น ซึ่งในสนามบินก็มีตู้ก่อนจุดตรวจความปลอดภัย ส่วน Ninja WiFi คืนที่เคาน์เตอร์สนามบิน
          </p>
          <p className={styles.bodyText}>
            เที่ยวคนเดียวและใช้ iPhone หรือโทรศัพท์ที่รองรับ eSIM? eSIM ถูกกว่าเราเตอร์ทุกตัว ดู{" "}
            <a href="#esim-instead" style={linkStyle}>ใครควรใช้ eSIM แทน</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>เช่า Pocket WiFi ในญี่ปุ่นราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เช่าพ็อกเก็ตไวไฟไม่จำกัด 1 สัปดาห์ ตกวันละ {perDay(SAKURA_PRICES[1])}–{NINJA_DAY} ถูกที่สุดสำหรับ 7 วันคือ Sakura Mobile ราคา {SAKURA_7} (วันละ {perDay(SAKURA_PRICES[1])} รวมภาษี) และมีเคาน์เตอร์ที่นาริตะ ฮาเนดะ และคันไซ ราคานี้คิดต่อเราเตอร์ ไม่ว่าจะใช้ร่วมกันกี่คน
          </p>
          <JapanWirelessPick locale={LOCALE} placement="jw-pick-top" />
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["บริษัท", "เหมาะกับ", "ต่อวัน (เช่า 7 วัน)", "อินเทอร์เน็ตมือถือ", "นาริตะ", "ฮาเนดะ", "คันไซ", "ส่งถึงโรงแรม", "การคืน", "จอง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.data}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.narita}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.haneda}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kansai}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hotel}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.kind === "jw" ? (
                          <a href={row.href} target="_blank" rel={JW_REL} style={linkStyle}>
                            Japan Wireless →
                          </a>
                        ) : row.kind === "klook" ? (
                          <KlookLink href={row.href} target="_blank" rel={KLOOK_REL} style={linkStyle}>
                            Klook →
                          </KlookLink>
                        ) : row.kind === "official" ? (
                          <a href={row.href} {...extLink} style={linkStyle}>
                            เว็บไซต์ทางการ →
                          </a>
                        ) : (
                          <a href={row.href} target="_blank" rel={SAKURA_REL} style={linkStyle}>
                            Sakura Mobile →
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {OFFICIAL_CHECKED} แหล่งข้อมูล: <a href={SAKURA_SRC} {...extLink}>sakuramobile.jp/travel/wifi/</a> (เครื่องคำนวณราคา ใช้ส่วนลดเช่าระยะยาวแล้ว), <a href={SAKURA_PICKUP_SRC} {...extLink}>หน้ารับและคืนเครื่องของ Sakura Mobile</a> และ <a href={SAKURA_FUP_SRC} {...extLink}>คำถามที่พบบ่อยเรื่องอินเทอร์เน็ตไม่จำกัดของ Sakura Mobile</a>; <a href={JW_RATES_SRC} {...extLink}>japan-wireless.com/en/pocket-wifi</a> (ยอดรวม 7 วันจากหน้าสั่งซื้อแบบรับที่สนามบิน รวมค่าส่ง ¥500 ส่วนราคาที่เว็บไซต์แสดงเริ่มที่วันละ {JW_FROM}) และ <a href={JW_PICKUP_SRC} {...extLink}>รายชื่อเคาน์เตอร์ของ Japan Wireless</a>; <a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a> และ <a href={NINJA_PICKUP_SRC} {...extLink}>เคาน์เตอร์สนามบินของ Ninja WiFi</a> (ตรวจสอบผ่านดัชนีการค้นหา {NINJA_CHECKED}) ราคาต่อวันคือยอดรวม 7 วันหารด้วย 7 จำนวนเครื่องที่เชื่อมต่อได้ อินเทอร์เน็ตมือถือ และวิธีคืนของ Klook WiFi ทั้ง 2 รายการเป็นไปตามหน้าจอง Klook (ตรวจสอบเมื่อ {SPECS_CHECKED}) ราคาเช่าบน Klook เปลี่ยนตามวันที่และสกุลเงิน จึงไม่แสดงไว้ที่นี่ &ldquo;—&rdquo; หมายถึงหน้าเว็บของบริษัทไม่ได้ระบุไว้
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <a href={jwPocketWifiUrl(LOCALE)} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-cta-row">
              จอง Japan Wireless: รับที่สนามบินหรือส่งโรงแรม →
            </a>
            <KlookLink href={AIRPORT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              จอง Klook WiFi: รับที่สนามบิน →
            </KlookLink>
            <KlookLink href={HOTEL_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              จอง Klook WiFi: ส่งถึงโรงแรม →
            </KlookLink>
            <a href={SAKURA_URL} target="_blank" rel={SAKURA_REL} className={styles.pickCta}>
              ดู Pocket WiFi ของ Sakura Mobile →
            </a>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ตามจำนวนวัน</span>
          <h2 className={styles.sectionTitle}>เช่า Pocket WiFi 5 วัน 7 วัน 14 วัน ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            พ็อกเก็ตไวไฟของ Sakura Mobile เช่า 1 สัปดาห์ราคารวม {SAKURA_7} 5 วัน {SAKURA_5} และ 2 สัปดาห์ {SAKURA_14} รวมภาษี Japan Wireless ราคา {JW_7} ต่อสัปดาห์ และ {JW_14} ต่อ 2 สัปดาห์ รวมค่าส่ง ส่วนแพ็กเกจไม่จำกัดของ Ninja WiFi วันละ {NINJA_DAY} รวมเป็น {NINJA_7} ต่อสัปดาห์ ราคานี้คิดต่อเราเตอร์ ไม่ใช่ต่อคน ยอดรวมเท่ากันไม่ว่าจะใช้โทรศัพท์เครื่องเดียวหรือ 15 เครื่อง จำนวนคนที่เริ่มคุ้มเมื่อใช้เราเตอร์คำนวณไว้ใน{" "}
            <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>
              คู่มือสำหรับครอบครัวและกลุ่ม (ภาษาอังกฤษ)
            </Link>
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ระยะเวลาเช่า", "Sakura Mobile (รวมภาษี)", "ต่อวัน", "ต่อคน เมื่อใช้ 3 คน", "ต่อคน เมื่อใช้ 4 คน", "Japan Wireless (รวมค่าส่ง)", `Ninja WiFi (วันละ ${NINJA_DAY})`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[SAKURA_PRICES[1], SAKURA_PRICES[0], SAKURA_PRICES[2]].map((p) => (
                    <tr key={p.days}>
                      <td className={styles.tdProvider}>{p.days} วัน{p.days === 7 ? " (ทริปที่พบบ่อยที่สุด)" : ""}</td>
                      <td className={styles.tdPrice}>{yen(p.yen)}</td>
                      <td>{perDay(p)}</td>
                      <td>{yen(Math.round(p.yen / 3))}</td>
                      <td>{yen(Math.round(p.yen / 4))}</td>
                      <td>{yen(JW_PRICES.find((j) => j.days === p.days)?.yen ?? 0)}</td>
                      <td>{yen(1980 * p.days)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {OFFICIAL_CHECKED} Sakura Mobile: ยอดรวมรวมภาษีจาก<a href={SAKURA_SRC} {...extLink}>เครื่องคำนวณราคา</a> หลังหักส่วนลดเช่าระยะยาวจากราคาปกติ ({SAKURA_PRICES.map((p) => `${p.days} วัน ${yen(p.regular)}`).join(", ")} ไม่รวมภาษี) ชำระเป็นเงินเยนเท่านั้น ลด 10% เมื่อเช่าตั้งแต่ 2 เครื่อง และมีค่าจัดส่งถ้าสั่งส่งถึงโรงแรมหรือที่พักน้อยกว่า 3 วันก่อนรับเครื่อง Japan Wireless: ยอดรวมที่หน้าสั่งซื้อแสดงสำหรับการรับที่สนามบิน รวมภาษีและค่าส่ง ¥500 ไม่รวมแผนคุ้มครองที่เลือกซื้อเพิ่ม ถ้าไม่มีแผนคุ้มครอง เราเตอร์และซิมหายจะถูกเรียกเก็บ ¥40,000 (<a href={JW_RATES_SRC} {...extLink}>japan-wireless.com</a>) Ninja WiFi: <a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a> (Infinite Unlimited, SoftBank วันละ {NINJA_DAY} รวมภาษี {NINJA_CHECKED} ตัวเลือกเสริมคิดเงินเพิ่ม) ราคาต่อวัน ต่อคน และยอดรวมของ Ninja WiFi เราคำนวณจากตัวเลขเหล่านี้ ก่อนตัดสินใจไม่ซื้อแผนคุ้มครอง ควรอ่านเงื่อนไขกรณีเครื่องหายหรือเสียหายของแต่ละบริษัท
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>รับและคืนเครื่อง</span>
          <h2 className={styles.sectionTitle}>รับ Pocket WiFi ที่นาริตะ ฮาเนดะ หรือคันไซได้ที่ไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            รับที่เคาน์เตอร์ของบริษัทให้เช่าในสนามบิน โดยจองก่อนเดินทาง Sakura Mobile, Japan Wireless และ Ninja WiFi ส่งมอบเครื่องที่นาริตะอาคาร 1 และ 2 ฮาเนดะอาคาร 3 และคันไซ นาริตะอาคาร 3 และคันไซอาคาร 2 ไม่มีเคาน์เตอร์ Sakura Mobile จึงต้องไปรับที่อาคารข้างเคียง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สนามบิน", "อาคาร", "บริษัท", "เคาน์เตอร์", "เวลาเปิด"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pickupRows.map((row) => (
                    <tr key={`${row.airport}-${row.terminal}-${row.company}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.terminal}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.company}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.counter}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ ...noteStyle, marginBottom: "1.5rem" }}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {OFFICIAL_CHECKED} แหล่งข้อมูล: <a href={SAKURA_PICKUP_SRC} {...extLink}>การรับและคืนเครื่องของ Sakura Mobile</a>, <a href={JW_PICKUP_SRC} {...extLink}>เคาน์เตอร์ของ Japan Wireless</a> (คำสั่งซื้อที่ฮาเนดะส่งมอบที่เคาน์เตอร์ Ninja WiFi และเวลาเปิดเคาน์เตอร์ที่คันไซไม่ได้ระบุชัดเจน) และ <a href={NINJA_PICKUP_SRC} {...extLink}>เคาน์เตอร์สนามบินของ Ninja WiFi</a> (ดัชนีการค้นหา บางหน้าแสดงเวลาไม่ตรงกัน จึงควรดูหน้าเคาน์เตอร์สำหรับวันที่เดินทาง) ตู้ไปรษณีย์สำหรับคืนเครื่องอยู่ในโถงผู้โดยสารขาออก ก่อนจุดตรวจความปลอดภัย
          </p>
          <div className={styles.stepsList}>
            {[
              {
                title: "จองก่อนเดินทาง ไม่ใช่เมื่อเดินทางถึง",
                desc: "การส่งถึงโรงแรมต้องถึงก่อนคุณ และการเดินไปเช่าที่เคาน์เตอร์สนามบินโดยไม่จองขึ้นอยู่กับว่ายังมีเครื่องเหลือหรือไม่ Sakura Mobile ให้เปลี่ยนวันรับหรือวันส่งได้จนถึง 3 วันก่อนรับเครื่อง เรื่องเหล่านี้ไม่ควรรอไปจัดการที่โถงขาเข้า",
              },
              {
                title: `เคาน์เตอร์สนามบิน: ${AIRPORT.name}`,
                desc: "รายการนี้ใช้ได้กับสนามบินนานาชาติทุกแห่งในญี่ปุ่น เอกสารเคาน์เตอร์ของ Klook ระบุนาริตะอาคาร 1 และ 2 ฮาเนดะ คันไซอาคาร 1 ชูบุเซ็นแทรร์ ชินชิโตเสะ ฟุกุโอกะ นาฮะ โคมัตสึ คาโกชิมะ ชิซุโอกะ และอาซาฮิกาวะ ออกจากโถงขาเข้าก็ใช้อินเทอร์เน็ตได้ทันที",
              },
              {
                title: "ส่งถึงโรงแรม: เฉพาะ 5 พื้นที่",
                desc: "แบบส่งถึงโรงแรมส่งได้เฉพาะโรงแรมในโตเกียว โอซาก้า นาโกย่า ฟุกุโอกะ และฮอกไกโด นอกพื้นที่เหล่านี้ใช้ไม่ได้ และแม้อยู่ในพื้นที่ก็ไม่มีอินเทอร์เน็ตตั้งแต่ลงเครื่องจนถึงเช็กอิน ถ้าวันแรกเริ่มเที่ยวจากสนามบินเลย ควรมี eSIM ในโทรศัพท์ไว้ใช้ช่วงนั้น",
              },
              {
                title: "คืนที่เคาน์เตอร์",
                desc: `${AIRPORT.name} ต้องคืนที่จุดที่รับเครื่อง จึงต้องเผื่อเวลาไปเคาน์เตอร์ในวันเดินทางกลับ ถ้าเป็นเที่ยวบินกลางคืนหรือเที่ยวบิน 6 โมงเช้า ควรเช็กเวลาเปิดเคาน์เตอร์ก่อนจอง`,
              },
              {
                title: "คืนทางไปรษณีย์",
                desc: "แบบส่งถึงโรงแรมมาพร้อมซองไปรษณีย์ชำระค่าส่งแล้ว หย่อนลงตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น หย่อนได้ในเช้าวันสุดท้าย แล้วเดินทางไปสนามบินโดยไม่ต้องคืนอะไรอีก นี่คือข้อดีที่คนมักมองข้ามมากที่สุดของสินค้าประเภทนี้",
              },
              {
                title: "ชาร์จทุกวันเหมือนโทรศัพท์",
                desc: `ทั้ง 2 รายการระบุแบตเตอรี่ ${BATTERY(AIRPORT.batteryHours)} ซึ่งพอสำหรับเที่ยวทั้งวันก็ต่อเมื่อเริ่มจาก 100% ทั้งสองรายการมีพาวเวอร์แบงก์ให้ จึงควรใช้ด้วย ถ้าเราเตอร์แบตหมด ทุกเครื่องที่เชื่อมต่ออยู่จะออฟไลน์พร้อมกัน`,
              },
            ].map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ที่สนามบิน</span>
          <h2 className={styles.sectionTitle}>สนามบินในญี่ปุ่นมีที่ไหนให้เช่า Pocket WiFi บ้าง?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สนามบิน", "เคาน์เตอร์ที่ระบุไว้", "เวลาเปิด"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {counterRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ ...noteStyle, fontSize: "0.82rem" }}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-11-06 จากหน้าบริการอย่างเป็นทางการของแต่ละสนามบิน (<a href="https://www.narita-airport.jp/en/" {...extLink}>นาริตะ</a>, <a href="https://tokyo-haneda.com/en/" {...extLink}>ฮาเนดะ</a>, <a href="https://www.kansai-airport.or.jp/en/" {...extLink}>คันไซ</a>) เมื่อ {AIRPORTS_CHECKED} หน้าของนาริตะไม่มีวันที่อัปเดต จึงควรเทียบเวลาเปิดเคาน์เตอร์กับเที่ยวบินของคุณ ทุกเคาน์เตอร์อยู่ก่อนจุดตรวจความปลอดภัย ถ้าจะคืนที่เคาน์เตอร์ต้องคืนก่อนผ่านจุดตรวจ ซิมเติมเงินที่สนามบินเดียวกันดูได้ที่{" "}
            <Link href="/th/guides/esim/japan-airport-sim-cards" style={linkStyle}>
              ซิมสนามบินญี่ปุ่น
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วิธีเลือก</span>
          <h2 className={styles.sectionTitle}>เชื่อมต่อได้กี่เครื่อง และแบตเตอรี่อยู่ได้นานแค่ไหน?</h2>
          <p className={styles.bodyText}>
            พ็อกเก็ตไวไฟให้เช่าในญี่ปุ่นเชื่อมต่อได้ {AIRPORT.maxDevices}–15 เครื่อง และแบตเตอรี่อยู่ได้ 8–20 ชั่วโมง แล้วแต่บริษัท Sakura Mobile ระบุ 15 เครื่องและ 20 ชั่วโมง Japan Wireless ระบุ 8 เครื่องและ 8–10 ชั่วโมง ส่วน 2 รายการบน Klook ระบุ {AIRPORT.maxDevices} และ {HOTEL.maxDevices} เครื่อง แบตเตอรี่ {BATTERY(AIRPORT.batteryHours)}
          </p>
          <p className={styles.bodyText}>
            <strong>นับจำนวนเครื่อง ไม่ใช่จำนวนคน</strong> คำว่า &ldquo;สูงสุด 10 เครื่อง&rdquo; ถูกพูดถึงบ่อยจนคนคิดว่าทุกเครื่องเป็นแบบนั้น ซึ่งไม่จริง คู่รักที่มีโทรศัพท์ 2 เครื่อง แท็บเล็ต และแล็ปท็อป ก็ 4 เครื่องแล้ว และครอบครัว 4 คนมักมี 6–7 เครื่อง ถ้าจำนวนเครื่องใกล้ขีดจำกัดของเราเตอร์ ควรจองรุ่นที่เชื่อมต่อได้มากกว่า
          </p>
          <p className={styles.bodyText}>
            <strong>คิดเรื่องแบตเตอรี่ตอนวางแผนการเดินทาง</strong> ตัวเลขที่ระบุคือกรณีดีที่สุด เราเตอร์ที่โทรศัพท์ 4 เครื่องใช้เป็นฮอตสปอตพร้อมกันจะอยู่ได้ไม่ถึงตัวเลขนั้น 2 รายการบน Klook และ Japan Wireless มีพาวเวอร์แบงก์ให้ แต่จะช่วยได้ก็ต่อเมื่อพกพาวเวอร์แบงก์และสายชาร์จไปด้วย
          </p>
          <p className={styles.bodyText}>
            <strong>เพดานต่อวันสำคัญกว่าเครือข่าย</strong> ทุกรายการในหน้านี้เป็นอินเทอร์เน็ตไม่จำกัด Sakura Mobile ใช้เครือข่าย docomo ส่วนรายอื่นใช้ {AIRPORT.network} แต่คำว่า &ldquo;ไม่จำกัด&rdquo; ของแต่ละบริษัทหมายถึงคนละอย่าง ตามตารางถัดไป
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>อินเทอร์เน็ตไม่จำกัด</span>
          <h2 className={styles.sectionTitle}>Pocket WiFi แบบไม่จำกัดไม่จำกัดจริงไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ไม่จำกัดจริงเฉพาะ Japan Wireless ที่ระบุว่าไม่มี FUP และไม่ลดความเร็ว Sakura Mobile รับประกันความเร็วสูงวันละ 10GB และ Ninja WiFi ระบุว่าแพ็กเกจไม่จำกัดอาจถูกระงับชั่วคราวเมื่อใช้เกิน 15GB ในวันเดียว เพดานนี้มีผลมากที่สุดเมื่อหลายคนดูวิดีโอ วิดีโอคอล หรือใช้แล็ปท็อปผ่านเราเตอร์เครื่องเดียวทั้งวัน
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["บริษัท", "“ไม่จำกัด” หมายถึงอะไร", "แหล่งข้อมูล"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {unlimitedRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rule}</td>
                      <td style={{ fontSize: "0.88rem" }}>
                        <a href={row.src} {...extLink}>{row.srcLabel}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {OFFICIAL_CHECKED} (Japan Wireless) และ 2026-12-04 (Sakura Mobile, Ninja WiFi) แหล่งข้อมูล: <a href={JW_RATES_SRC} {...extLink}>Pocket WiFi และคำถามที่พบบ่อยของ Japan Wireless</a>, <a href={SAKURA_FUP_SRC} {...extLink}>คำถามที่พบบ่อยเรื่องอินเทอร์เน็ตไม่จำกัดของ Sakura Mobile</a>, <a href={NINJA_HOME_SRC} {...extLink}>Ninja WiFi</a> (แต่ละแพ็กเกจระบุเกณฑ์ต่างกัน จึงควรดูแพ็กเกจที่จอง) ความหมายของ &ldquo;ไม่จำกัด&rdquo; ใน eSIM แต่ละเจ้า (เพดานความเร็วสูงต่อวัน เครือข่าย ข้อจำกัดฮอตสปอต) เทียบไว้ที่{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>eSIM ญี่ปุ่นแบบไม่จำกัด (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>รายการเช่า</span>
          <h2 className={styles.sectionTitle}>รายละเอียด Pocket WiFi 2 รายการบน Klook</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.5rem" }}>
            คะแนนและจำนวนรีวิวด้านล่างเป็นของ Klook ตามที่แสดงในหน้าจองที่แต่ละการ์ดลิงก์ไป ตรวจสอบเมื่อ {SPECS_CHECKED} ราคาเปลี่ยนตามวันที่และสกุลเงิน จึงควรดูราคาปัจจุบันที่หน้าจอง
          </p>
          <div className={styles.picksList}>
            {pocketWifis.map((item) => {
              const copy = WIFI_COPY[item.id];
              const badgeCls = badgeColorMap[item.badgeColor] ?? cardStyles.badgeBlue;
              return (
                <article key={item.id} id={item.id} className={cardStyles.card}>
                  <div className={cardStyles.header}>
                    <div className={cardStyles.nameBlock}>
                      <div className={cardStyles.badgeRow}>
                        <span className={`${cardStyles.badge} ${badgeCls}`}>{copy.badge}</span>
                      </div>
                      <h3 className={cardStyles.name}>{copy.name}</h3>
                      <StarRating rating={item.rating} />
                      <p className={cardStyles.summary}>
                        ชื่อรายการบน Klook (ภาษาอังกฤษ) &ldquo;{item.klookTitle}&rdquo; รีวิว {item.reviews} รายการ จองแล้ว {item.bookings}
                      </p>
                    </div>
                  </div>

                  <div className={cardStyles.specs}>
                    <div>
                      <p className={cardStyles.specLabel}>เชื่อมต่อได้</p>
                      <p className={cardStyles.specValue}>สูงสุด {item.maxDevices} เครื่อง</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>การรับ</p>
                      <p className={cardStyles.specValue}>{copy.collect}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>การคืน</p>
                      <p className={cardStyles.specValue}>{copy.returnBy}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>เครือข่าย</p>
                      <p className={cardStyles.specValue}>{item.network}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>อินเทอร์เน็ตมือถือ</p>
                      <p className={cardStyles.specValue}>ไม่จำกัด</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>แบตเตอรี่</p>
                      <p className={cardStyles.specValue}>{BATTERY(item.batteryHours)}</p>
                    </div>
                  </div>

                  <div className={cardStyles.proscons}>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.prosLabel}`}>✓ ข้อดี</p>
                      <ul className={cardStyles.pcList}>
                        {copy.pros.map((p) => (
                          <li key={p} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconPro}>+</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.consLabel}`}>✗ ข้อเสีย</p>
                      <ul className={cardStyles.pcList}>
                        {copy.cons.map((c) => (
                          <li key={c} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconCon}>−</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={cardStyles.cta}>
                    <KlookLink href={klookFor(item.affiliateUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={cardStyles.ctaBtn}>
                      {copy.cta}
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </KlookLink>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.bodySection} id="esim-instead">
          <span className={styles.sectionLabel}>อีกทางเลือก</span>
          <h2 className={styles.sectionTitle}>ใครใช้ eSIM ดีกว่า Pocket WiFi?</h2>
          <p className={styles.bodyText}>
            คนที่เที่ยวคนเดียวหรือเที่ยว 2 คน และโทรศัพท์รองรับ eSIM ใช้ eSIM เครื่องละ 1 ตัวถูกกว่าเช่าเราเตอร์ และไม่ต้องรับ ชาร์จ หรือคืนอะไร eSIM ไม่จำกัด {SIMBYE_WEEK_DAYS} วันของ Simbye ราคา {SIMBYE_WEEK_PRICE} เมื่อใช้โค้ดของเรา (ตรวจสอบเมื่อ {pricesCheckedAt}) เทียบกับ {SAKURA_7} สำหรับเราเตอร์ Sakura Mobile 7 วัน พ็อกเก็ตไวไฟเหมาะกว่าเมื่อใช้ร่วมกันตั้งแต่ 3 คนหรือ 3 เครื่องขึ้นไป หรือเมื่อโทรศัพท์ใช้ eSIM ไม่ได้ ไม่ว่าจะเลือกแบบไหน ในญี่ปุ่นก็ต้องมีอินเทอร์เน็ตมือถือ เพราะ WiFi ฟรีในสถานี โรงแรม และร้านสะดวกซื้อใช้ไม่ได้ระหว่างเดินทางจากที่หนึ่งไปอีกที่หนึ่ง หน้า{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={linkStyle}>
              eSIM vs Pocket WiFi ในญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            คำนวณค่าใช้จ่ายต่อคนสำหรับ 1–4 คน แบตเตอรี่ และกรณีที่แยกกันเที่ยว
          </p>
          <div style={{ marginTop: "1rem" }}>
            <BookingEsimCard lead="เที่ยวคนเดียวหรือ 2 คน? ใช้ eSIM เครื่องละ 1 ตัว" />
          </div>
          <p className={styles.bodyText}>
            ถ้าเลือก eSIM ดู{" "}
            <Link href="/th/guides/esim/best-esim-japan" style={linkStyle}>
              eSIM ญี่ปุ่น
            </Link>{" "}
            ว่าควรซื้อเจ้าไหน และ{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={linkStyle}>
              ตัวติดตามราคา eSIM ญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            แสดงราคา eSIM ต่อวันไว้เทียบกับเราเตอร์ ไม่แน่ใจว่าโทรศัพท์ใช้ eSIM ได้ไหม ดู{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>
              eSIM ใช้ในญี่ปุ่นได้ไหม (ภาษาอังกฤษ)
            </Link>{" "}
            ถ้าใช้ไม่ได้{" "}
            <Link href="/guides/esim/sakura-mobile-review" style={linkStyle}>
              รีวิว Sakura Mobile (ภาษาอังกฤษ)
            </Link>{" "}
            พูดถึงบริษัทที่ขายซิมการ์ดท่องเที่ยว eSIM และพ็อกเก็ตไวไฟพร้อมกัน ถ้าย้ายมาอยู่ญี่ปุ่นแทนการเที่ยว ค่าบริการรายเดือนของเราเตอร์บ้านหรือไฟเบอร์อยู่ใน{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" style={linkStyle}>
              อินเทอร์เน็ตบ้านในญี่ปุ่นสำหรับชาวต่างชาติ (ภาษาอังกฤษ)
            </Link>{" "}
            คำแนะนำเรื่อง eSIM ที่พูดกันบ่อยตรวจสอบกับราคาปัจจุบันไว้ใน{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" style={linkStyle}>
              eSIM ญี่ปุ่นที่ Reddit แนะนำ (ภาษาอังกฤษ)
            </Link>{" "}
            และ{" "}
            <Link href="/guides/attractions/japan-10-day-itinerary" style={linkStyle}>
              แผนเที่ยวญี่ปุ่น 10 วัน (ภาษาอังกฤษ)
            </Link>{" "}
            วางแผนวันที่ต้องใช้อินเทอร์เน็ต
          </p>
        </section>

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/esim/japan-sim-card-working-holiday", title: "ซิมการ์ดญี่ปุ่นสำหรับ Working Holiday: แพ็กเกจและกฎ (ภาษาอังกฤษ)" },
            { href: "/guides/esim/japan-home-internet-for-foreigners", title: "อินเทอร์เน็ตบ้านในญี่ปุ่นสำหรับชาวต่างชาติ: ราคาและการติดตั้ง (ภาษาอังกฤษ)" },
            { href: "/guides/esim/pocket-wifi-vs-esim-japan", title: "Pocket WiFi vs eSIM ญี่ปุ่น 2026: แบบไหนดีกว่า (ภาษาอังกฤษ)" },
            { href: "/th/guides/esim/best-esim-japan", title: "eSIM ญี่ปุ่น" },
            { href: "/guides/esim/japan-esim-family-group", title: "eSIM ญี่ปุ่นสำหรับครอบครัวและกลุ่ม: กี่คนถึงเริ่มคุ้มเมื่อใช้เราเตอร์ (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>ยังเลือกไม่ได้ระหว่างเราเตอร์กับ eSIM?</h2>
            <p className={styles.ctaBannerDesc}>
              ค่าเช่าเหมาจ่ายที่หารกันในกลุ่ม หรือแพ็กเกจต่อคนที่ถูกกว่าและไม่ต้องพกอะไรเพิ่ม หน้าเปรียบเทียบคำนวณไว้ทั้งสองแบบ
            </p>
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={styles.ctaBannerBtn}>
              Pocket WiFi vs eSIM (ภาษาอังกฤษ) →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
