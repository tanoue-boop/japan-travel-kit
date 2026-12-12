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
 * with "เช่า" in front; the Thai spelling พ็อกเก็ตไวไฟ was used in the body until review #33 (13 Dec 2026)
 * unified it to "Pocket WiFi". Checked 9 Dec 2026.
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
    badge: "มียอดจองสูงสุด",
    collect: "เคาน์เตอร์สนามบิน",
    returnBy: "เคาน์เตอร์สนามบิน",
    pros: [
      "ใช้อินเทอร์เน็ตได้ไม่จำกัดปริมาณ",
      "สามารถรับและคืนเครื่องได้ที่สนามบินนานาชาติทุกแห่งในญี่ปุ่น",
      "มีพาวเวอร์แบงก์ให้",
      `มีรีวิวบน Klook ${AIRPORT.reviews} รายการ คะแนน ${AIRPORT.rating}/5 และยอดจอง ${AIRPORT.bookings}`,
    ],
    cons: ["เชื่อมต่อได้สูงสุด 5 เครื่อง ไม่ใช่ 10 เครื่อง", "หากเดินทางด้วยเที่ยวบินช่วงเช้ามืดหรือดึก ควรตรวจสอบเวลาทำการของเคาน์เตอร์", "ต้องพกและชาร์จอุปกรณ์เพิ่มอีกชิ้น"],
    cta: "จอง Ninja WiFi บน Klook",
  },
  "hotel-delivery": {
    name: "Pocket WiFi แบบจัดส่งถึงโรงแรม",
    badge: "รองรับการเชื่อมต่ออุปกรณ์ได้มากที่สุด",
    collect: "ส่งถึงโรงแรม",
    returnBy: "ใส่เครื่องในซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้า แล้วหย่อนลงตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น",
    pros: [
      "เชื่อมต่อได้สูงสุด 10 เครื่อง",
      "ใช้อินเทอร์เน็ตได้ไม่จำกัดปริมาณ",
      "รับเครื่องที่โรงแรมได้โดยไม่ต้องต่อคิวที่เคาน์เตอร์สนามบินเมื่อเดินทางถึง",
      "คืนเครื่องผ่านซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้า โดยไม่ต้องไปที่เคาน์เตอร์",
    ],
    cons: [
      "จัดส่งได้เฉพาะโรงแรมในโตเกียว โอซาก้า นาโกย่า ฟุกุโอกะ และฮอกไกโด",
      "ไม่สามารถใช้อินเทอร์เน็ตจาก Pocket WiFi ได้ตั้งแต่ลงเครื่องจนถึงเช็กอินที่โรงแรม",
      `มีรีวิวบน Klook ${HOTEL.reviews} รายการ ซึ่งน้อยกว่าตัวเลือกแบบรับเครื่องที่สนามบิน (${AIRPORT.reviews} รายการ)`,
    ],
    cta: "จอง Pocket WiFi แบบจัดส่งถึงโรงแรมบน Klook",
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
    verdict: "ครอบครัวและกลุ่มเพื่อน: 1 เครื่องรองรับการเชื่อมต่ออุปกรณ์ได้ 8 เครื่อง ไม่จำกัดปริมาณการใช้งานต่อวัน",
    price: `${perDay(JW_PRICES[1])} (7 วัน ${JW_7} รวมค่าส่ง ¥500 และภาษี)`,
    data: "ไม่จำกัด ไม่จำกัดปริมาณการใช้งานต่อวันและไม่มีนโยบายการใช้งานอย่างเหมาะสม (FUP) รองรับการเชื่อมต่ออุปกรณ์ 8 เครื่อง แถมพาวเวอร์แบงก์ฟรี",
    narita: "อาคาร 1 และ 2",
    haneda: "อาคาร 3",
    kansai: "อาคาร 1 (เคาน์เตอร์ n·e·s·t)",
    hotel: "ได้ (โรงแรม ไปรษณีย์ ที่พัก ยกเว้น Airbnb)",
    ret: "หย่อนซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้าลงตู้ไปรษณีย์ก่อนเที่ยงวันของวันถัดจากวันสิ้นสุดการเช่า",
    href: jwPocketWifiUrl(LOCALE),
    kind: "jw",
  },
  {
    name: "Sakura Mobile",
    verdict: "ราคาถูกที่สุดสำหรับการเช่า 7 วัน พร้อมอินเทอร์เน็ตแบบไม่จำกัด มีเคาน์เตอร์ที่นาริตะ ฮาเนดะ และคันไซ",
    price: `${perDay(SAKURA_PRICES[1])} (7 วัน ${SAKURA_7} รวมภาษี)`,
    data: "ไม่จำกัด เครือข่าย docomo 4G/LTE รับประกันการใช้อินเทอร์เน็ตความเร็วสูงวันละ 10GB รองรับการเชื่อมต่ออุปกรณ์ 15 เครื่อง",
    narita: "อาคารผู้โดยสาร 1 (ปีกใต้) และอาคารผู้โดยสาร 2",
    haneda: "อาคาร 2 และ 3",
    kansai: "อาคาร 1",
    hotel: "ได้ (ทั่วญี่ปุ่น)",
    ret: "หย่อนซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้าลงตู้ไปรษณีย์ในญี่ปุ่นก่อนเที่ยงคืนของวันสุดท้าย",
    href: SAKURA_URL,
    kind: "sakura",
  },
  {
    name: `${AIRPORT.name} (Klook WiFi)`,
    verdict: "รับเครื่องที่เคาน์เตอร์สนามบิน เป็นตัวเลือกที่มียอดจองสูงสุดบน Klook",
    price: `${NINJA_DAY} บน ninjawifi.com (Infinite Unlimited) ตรวจสอบราคาบน Klook ได้ที่หน้าจอง`,
    data: `ไม่จำกัด เครือข่าย ${AIRPORT.network} รองรับการเชื่อมต่ออุปกรณ์ ${AIRPORT.maxDevices} เครื่อง (ข้อมูลจากหน้าจอง Klook)`,
    narita: "อาคาร 1 และ 2",
    haneda: "อาคาร 3",
    kansai: "อาคาร 1",
    hotel: "—",
    ret: "เคาน์เตอร์สนามบิน (ที่สนามบินคันไซมีกล่องรับคืนเครื่องด้วย)",
    href: AIRPORT_URL,
    kind: "klook",
  },
  {
    name: "Pocket WiFi แบบจัดส่งถึงโรงแรม (Klook WiFi)",
    verdict: "รับเครื่องที่โรงแรมและคืนเครื่องทางไปรษณีย์",
    price: "— (ตรวจสอบราคาบน Klook ได้ที่หน้าจอง เปลี่ยนตามวันที่)",
    data: `ไม่จำกัด เครือข่าย ${HOTEL.network} รองรับการเชื่อมต่ออุปกรณ์ ${HOTEL.maxDevices} เครื่อง`,
    narita: "ไม่ได้",
    haneda: "ไม่ได้",
    kansai: "ไม่ได้",
    hotel: "โตเกียว โอซาก้า นาโกย่า ฟุกุโอกะ ฮอกไกโด",
    ret: "ใส่เครื่องในซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้า แล้วหย่อนลงตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น",
    href: HOTEL_URL,
    kind: "klook",
  },
];

const pickupRows = [
  { airport: "นาริตะ", terminal: "อาคาร 1", company: "Sakura Mobile", counter: "เคาน์เตอร์ JAL ABC ชั้น 1 โถงผู้โดยสารขาเข้า ปีกใต้ (ไม่ใช่ปีกเหนือ)", hours: "ตั้งแต่ 06:30 น. จนถึง 1 ชั่วโมงหลังจากเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายมาถึง" },
  { airport: "นาริตะ", terminal: "อาคาร 1", company: "Japan Wireless", counter: "เคาน์เตอร์ JAL ABC บริเวณอาคารกลาง ชั้น 1 ปีกใต้", hours: "06:30 น. ถึง 1 ชั่วโมงหลังเที่ยวบินสุดท้ายมาถึง" },
  { airport: "นาริตะ", terminal: "อาคาร 1", company: "Ninja WiFi", counter: "เคาน์เตอร์รับเครื่อง Ninja WiFi", hours: "06:30–21:30 น." },
  { airport: "นาริตะ", terminal: "อาคาร 2", company: "Sakura Mobile", counter: "เคาน์เตอร์ JAL ABC ชั้น 1 โถงผู้โดยสารขาเข้า", hours: "ตั้งแต่ 06:30 น. จนถึง 1 ชั่วโมงหลังจากเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายมาถึง" },
  { airport: "นาริตะ", terminal: "อาคาร 2", company: "Japan Wireless", counter: "เคาน์เตอร์ JAL ABC อาคารหลักชั้น 1", hours: "06:30 น. ถึง 1 ชั่วโมงหลังเที่ยวบินสุดท้ายมาถึง" },
  { airport: "นาริตะ", terminal: "อาคาร 2", company: "Ninja WiFi", counter: "เคาน์เตอร์รับเครื่อง Ninja WiFi", hours: "07:00–21:00 น." },
  { airport: "นาริตะ", terminal: "อาคาร 3", company: "Sakura Mobile", counter: "ไม่มีเคาน์เตอร์ ต้องไปรับเครื่องที่อาคารผู้โดยสาร 2 (เดิน 8–10 นาที หรือนั่งรถรับส่งฟรี)", hours: "—" },
  { airport: "ฮาเนดะ", terminal: "อาคาร 2", company: "Sakura Mobile", counter: "Mobile Center ชั้น 3 โถงผู้โดยสารขาออกระหว่างประเทศ", hours: "07:00–22:00 น." },
  { airport: "ฮาเนดะ", terminal: "อาคาร 3", company: "Sakura Mobile", counter: "เคาน์เตอร์ JAL ABC ชั้น 2 โถงผู้โดยสารขาเข้า", hours: "เปิดให้บริการตลอดวัน ยกเว้นเวลา 01:00–04:00 น." },
  { airport: "ฮาเนดะ", terminal: "อาคาร 3", company: "Ninja WiFi (เป็นจุดรับเครื่องของ Japan Wireless ด้วย)", counter: "เคาน์เตอร์ Ninja WiFi ชั้น 2", hours: "06:30–23:00 น." },
  { airport: "คันไซ", terminal: "อาคาร 1", company: "Sakura Mobile", counter: "เคาน์เตอร์ Sakura Mobile ชั้น 1 โถงผู้โดยสารขาเข้า", hours: "06:00–23:00 น." },
  { airport: "คันไซ", terminal: "อาคาร 1", company: "Ninja WiFi", counter: "เคาน์เตอร์ Ninja WiFi พร้อมกล่องรับคืนเครื่อง", hours: "06:30–22:30 น." },
  { airport: "คันไซ", terminal: "อาคาร 1", company: "Japan Wireless", counter: "เคาน์เตอร์ n·e·s·t", hours: "—" },
  { airport: "คันไซ", terminal: "อาคาร 2", company: "Sakura Mobile", counter: "ไม่มีเคาน์เตอร์ ต้องไปรับเครื่องที่อาคารผู้โดยสาร 1 (มีรถบัสรับส่งฟรี)", hours: "—" },
];

const unlimitedRows = [
  { name: "Japan Wireless", rule: "ไม่มี FUP ไม่จำกัดปริมาณการใช้งานต่อวัน และไม่มีการลดความเร็วอินเทอร์เน็ต หากมีการลดความเร็วอินเทอร์เน็ตตามนโยบายดังกล่าว ผู้ให้บริการจะชดเชยค่าเช่าให้", src: JW_RATES_SRC, srcLabel: "japan-wireless.com/en/pocket-wifi" },
  { name: "Sakura Mobile", rule: "รับประกันการใช้อินเทอร์เน็ตความเร็วสูงวันละ 10GB หากใช้อินเทอร์เน็ตเกินปริมาณดังกล่าว ความเร็วอาจลดลง และโควตาอินเทอร์เน็ตความเร็วสูงจะเริ่มนับใหม่เวลาเที่ยงคืน", src: SAKURA_FUP_SRC, srcLabel: "ศูนย์ช่วยเหลือของ Sakura Mobile" },
  { name: "Ninja WiFi", rule: "การใช้งานอินเทอร์เน็ตของแพ็กเกจแบบไม่จำกัดอาจถูกระงับชั่วคราวเมื่อใช้เกิน 15GB ในวันเดียว ส่วนแพ็กเกจวันละ 10GB (¥1,320) จะมีการลดความเร็วอินเทอร์เน็ตหลังจากใช้งานครบ 10GB", src: NINJA_HOME_SRC, srcLabel: "ninjawifi.com" },
];

const AIRPORTS_CHECKED = dateLabel("2026-11-06", LOCALE);
const counterRows = [
  { airport: "นาริตะ", who: "J WiFi & Mobile, XCom Global, Telecomsquare, JAL ABC, AnyFone Japan, SoftBank Global Rental", hours: "ส่วนใหญ่ 07:00–21:00 น." },
  { airport: "ฮาเนดะ อาคาร 3", who: "Mobile Center, AnyFone Japan และจุดให้เช่า WiFi แบบบริการตนเองตลอด 24 ชั่วโมงหน้า Mobile Center", hours: "เคาน์เตอร์เปิดให้บริการ 06:00–23:00 น." },
  { airport: "คันไซ อาคาร 1", who: "Global WiFi, Telecom Square, Sakura Mobile", hours: "06:00–23:00 น." },
];

const faqItems: FaqItem[] = [
  {
    q: "เช่า Pocket WiFi ในญี่ปุ่นราคาเท่าไร?",
    a: `ค่าเช่า Pocket WiFi แบบเน็ตไม่จำกัดอยู่ที่วันละ ${SAKURA_DAY_LOW}–${NINJA_DAY} รวมภาษี ถ้าเช่า 7 วัน Sakura Mobile ราคา ${SAKURA_7} (วันละ ${perDay(SAKURA_PRICES[1])}) Japan Wireless ราคา ${JW_7} รวมค่าส่ง ¥500 (วันละ ${perDay(JW_PRICES[1])}) และ Ninja WiFi วันละ ${NINJA_DAY} รวม ${NINJA_7} ต่อสัปดาห์ (ตรวจสอบข้อมูลจากเว็บไซต์อย่างเป็นทางการของแต่ละบริษัทเมื่อ ${OFFICIAL_CHECKED_LABEL}) ค่าเช่านี้คิดต่อเครื่อง ไม่ใช่ต่อคน`,
  },
  {
    q: "รับ Pocket WiFi ที่สนามบินนาริตะ ฮาเนดะ หรือคันไซได้ที่ไหน?",
    a: `จองล่วงหน้าก่อนเดินทาง แล้วรับเครื่องที่เคาน์เตอร์ของผู้ให้บริการในสนามบิน ผู้ใช้บริการ Sakura Mobile สามารถรับเครื่องได้ที่เคาน์เตอร์ JAL ABC ในสนามบินนาริตะ อาคารผู้โดยสาร 1 (ปีกใต้) และอาคาร 2 ตั้งแต่ 06:30 น. Mobile Center ที่ฮาเนดะ (อาคาร 2, 07:00–22:00 น.) และเคาน์เตอร์ JAL ABC (อาคาร 3) และเคาน์เตอร์ของ Sakura Mobile ที่สนามบินคันไซ อาคารผู้โดยสาร 1 (06:00–23:00 น.) ส่วน Ninja WiFi มีเคาน์เตอร์ที่นาริตะอาคาร 1 และ 2 ฮาเนดะอาคาร 3 (06:30–23:00 น.) และคันไซอาคาร 1 (06:30–22:30 น.) (ตรวจสอบข้อมูลจากเว็บไซต์อย่างเป็นทางการเมื่อ ${OFFICIAL_CHECKED_LABEL})`,
  },
  {
    q: "คืน Pocket WiFi ในญี่ปุ่นอย่างไร?",
    a: `Sakura Mobile และ Japan Wireless มีซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้าให้ สามารถใส่เครื่องในซองส่งคืนแล้วหย่อนลงตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น รวมถึงตู้ในโถงผู้โดยสารขาออกของสนามบินก่อนจุดตรวจความปลอดภัย สำหรับ Sakura Mobile ต้องส่งคืนเครื่องทางไปรษณีย์ก่อนเที่ยงคืนของวันสุดท้ายของการเช่า ส่วน Japan Wireless ต้องส่งคืนก่อนเที่ยงวันของวันถัดจากวันสิ้นสุดการเช่า ส่วน ${AIRPORT.name} ที่จองผ่าน Klook ต้องนำเครื่องไปคืนที่เคาน์เตอร์สนามบิน และคันไซอาคาร 1 มีกล่องรับคืนด้วย (เว็บไซต์อย่างเป็นทางการและหน้าจอง Klook)`,
  },
  {
    q: "Pocket WiFi แบบเน็ตไม่จำกัด ใช้งานได้ไม่จำกัดจริงไหม?",
    a: `ไม่เสมอไป Japan Wireless ระบุว่าไม่มี FUP และไม่มีการลดความเร็วอินเทอร์เน็ต Sakura Mobile รับประกันการใช้อินเทอร์เน็ตความเร็วสูงวันละ 10GB และอาจลดความเร็วเมื่อใช้เกินนั้น Ninja WiFi ระบุว่าการใช้งานอินเทอร์เน็ตของแพ็กเกจแบบไม่จำกัดอาจถูกระงับชั่วคราวเมื่อใช้เกิน 15GB ในวันเดียว (ตรวจสอบข้อมูลจากเว็บไซต์อย่างเป็นทางการของแต่ละบริษัทเมื่อ ${OFFICIAL_CHECKED_LABEL}) ข้อจำกัดด้านปริมาณอินเทอร์เน็ตนี้ส่งผลมากที่สุดเมื่อมีผู้ใช้งานหลายคนดูวิดีโอหรือใช้แล็ปท็อปผ่านเราเตอร์เครื่องเดียวกัน`,
  },
  {
    q: "เที่ยวญี่ปุ่น เลือกใช้ Pocket WiFi หรือ eSIM แบบไหนดีกว่า?",
    a: `หากเดินทาง 1–2 คน และโทรศัพท์รองรับ eSIM ควรเลือกใช้ eSIM แพ็กเกจไม่จำกัด ${SIMBYE_WEEK_DAYS} วันของ Simbye ราคา ${SIMBYE_WEEK_PRICE} เมื่อใช้โค้ดของเรา (ตรวจสอบเมื่อ ${pricesCheckedAt}) เทียบกับค่าเช่า Pocket WiFi ของ Sakura Mobile สำหรับ 7 วัน ซึ่งอยู่ที่ ${SAKURA_7} และไม่ต้องรับเครื่อง ชาร์จแบตเตอรี่ หรือคืนอุปกรณ์ Pocket WiFi เหมาะกว่าเมื่อมีผู้ใช้งานตั้งแต่ 3 คนขึ้นไป หรือต้องเชื่อมต่ออุปกรณ์ตั้งแต่ 3 เครื่องขึ้นไป หรือเมื่อโทรศัพท์ไม่รองรับ eSIM`,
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
              description: "อินเทอร์เน็ตแบบไม่จำกัดปริมาณบนเครือข่าย docomo 4G/LTE เชื่อมต่อได้สูงสุด 15 เครื่อง แบตเตอรี่ 20 ชั่วโมง รับที่สนามบินหรือส่งถึงโรงแรม คืนด้วยซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้า ราคาคือค่าเช่า 7 วันรวมภาษีตามที่ sakuramobile.jp แสดง",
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
            เปรียบเทียบ Pocket WiFi แบบเน็ตไม่จำกัดจาก Sakura Mobile, Japan Wireless และ Ninja WiFi (บน Klook) ทั้งราคาต่อวัน จุดรับที่สนามบินนาริตะ ฮาเนดะ คันไซ และวิธีคืนเครื่อง
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาจากเว็บไซต์ทางการเมื่อ ${OFFICIAL_CHECKED_LABEL}`, `ตรวจสอบข้อมูลจากหน้าจอง Klook เมื่อ ${SPECS_CHECKED}`, "ทุกตัวเลือกรองรับการใช้งานอินเทอร์เน็ตแบบไม่จำกัดปริมาณ"].map((t) => (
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
            ค่าเช่า Pocket WiFi แบบเน็ตไม่จำกัดในญี่ปุ่นเริ่มต้นที่วันละ {SAKURA_DAY_LOW} (Sakura Mobile, 14 วัน {SAKURA_14}) ไปจนถึงวันละ {NINJA_DAY} (Ninja WiFi) รวมภาษี และเช่า 7 วันราคา {SAKURA_7}–{NINJA_7} บนเว็บไซต์ของแต่ละบริษัท (ตรวจสอบเมื่อ {OFFICIAL_CHECKED_LABEL}) จองออนไลน์ก่อนเดินทาง แล้วรับเราเตอร์ที่เคาน์เตอร์ในสนามบินนาริตะ ฮาเนดะ หรือคันไซ หรือให้ส่งถึงโรงแรม เมื่อต้องการคืนเครื่อง เพียงใส่เครื่องในซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้า แล้วหย่อนลงตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น ที่สนามบินก็มีตู้ไปรษณีย์อยู่ก่อนจุดตรวจความปลอดภัยเช่นกัน ส่วน Ninja WiFi ต้องนำเครื่องไปคืนที่เคาน์เตอร์สนามบิน
          </p>
          <p className={styles.bodyText}>
            เที่ยวคนเดียวและใช้ iPhone หรือโทรศัพท์ที่รองรับ eSIM? eSIM มีค่าใช้จ่ายต่ำกว่าการเช่า Pocket WiFi ทุกตัวเลือก ดู{" "}
            <a href="#esim-instead" style={linkStyle}>ใครควรเลือกใช้ eSIM แทน Pocket WiFi</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>เช่า Pocket WiFi ในญี่ปุ่นราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เช่า Pocket WiFi แบบเน็ตไม่จำกัดเป็นเวลา 1 สัปดาห์ ตกวันละ {perDay(SAKURA_PRICES[1])}–{NINJA_DAY} หากเช่าเป็นเวลา 7 วัน Sakura Mobile มีราคาถูกที่สุด ราคา {SAKURA_7} (วันละ {perDay(SAKURA_PRICES[1])} รวมภาษี) และมีเคาน์เตอร์ที่นาริตะ ฮาเนดะ และคันไซ ราคานี้คิดต่อเครื่อง ไม่ว่าจะใช้ร่วมกันกี่คน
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
            ตรวจสอบข้อมูลล่าสุดเมื่อ {OFFICIAL_CHECKED} แหล่งข้อมูล: <a href={SAKURA_SRC} {...extLink}>sakuramobile.jp/travel/wifi/</a> (ข้อมูลจากเครื่องคำนวณราคาหลังหักส่วนลดสำหรับการเช่าระยะยาว), <a href={SAKURA_PICKUP_SRC} {...extLink}>หน้ารับและคืนเครื่องของ Sakura Mobile</a> และ <a href={SAKURA_FUP_SRC} {...extLink}>คำถามที่พบบ่อยเรื่องอินเทอร์เน็ตไม่จำกัดของ Sakura Mobile</a>; <a href={JW_RATES_SRC} {...extLink}>japan-wireless.com/en/pocket-wifi</a> (ค่าเช่ารวมสำหรับ 7 วันตามหน้าสั่งซื้อ โดยเลือกวิธีรับเครื่องที่สนามบิน รวมค่าส่ง ¥500 ส่วนราคาที่เว็บไซต์แสดงเริ่มที่วันละ {JW_FROM}) และ <a href={JW_PICKUP_SRC} {...extLink}>รายชื่อเคาน์เตอร์ของ Japan Wireless</a>; <a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a> และ <a href={NINJA_PICKUP_SRC} {...extLink}>เคาน์เตอร์สนามบินของ Ninja WiFi</a> (ตรวจสอบจากข้อมูลที่ปรากฏในผลการค้นหาเมื่อ {NINJA_CHECKED}) ราคาต่อวันคำนวณจากค่าเช่ารวมสำหรับ 7 วัน หารด้วย 7 จำนวนอุปกรณ์ที่รองรับการเชื่อมต่อ เงื่อนไขการใช้อินเทอร์เน็ต และวิธีคืนเครื่องของ Klook WiFi ทั้ง 2 รายการเป็นไปตามหน้าจอง Klook (ตรวจสอบเมื่อ {SPECS_CHECKED}) ราคาเช่าบน Klook เปลี่ยนตามวันที่และสกุลเงิน จึงไม่แสดงไว้ที่นี่ &ldquo;—&rdquo; หมายถึงไม่มีการระบุข้อมูลดังกล่าวบนเว็บไซต์ของผู้ให้บริการ
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <a href={jwPocketWifiUrl(LOCALE)} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-cta-row">
              จอง Japan Wireless: รับเครื่องที่สนามบินหรือให้จัดส่งถึงโรงแรม →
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
          <span className={styles.sectionLabel}>ราคาตามระยะเวลาเช่า</span>
          <h2 className={styles.sectionTitle}>เช่า Pocket WiFi เป็นเวลา 5 วัน 7 วัน หรือ 14 วัน ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            ค่าเช่า Pocket WiFi ของ Sakura Mobile สำหรับ 1 สัปดาห์อยู่ที่ {SAKURA_7} สำหรับ 5 วันอยู่ที่ {SAKURA_5} และสำหรับ 2 สัปดาห์อยู่ที่ {SAKURA_14} โดยรวมภาษีแล้ว Japan Wireless ราคา {JW_7} ต่อสัปดาห์ และ {JW_14} ต่อ 2 สัปดาห์ รวมค่าส่ง ส่วนแพ็กเกจไม่จำกัดของ Ninja WiFi วันละ {NINJA_DAY} คิดเป็นค่าเช่า {NINJA_7} ต่อสัปดาห์ ค่าเช่านี้คิดต่อเครื่อง ไม่ใช่ต่อคน ค่าเช่ารวมเท่ากัน ไม่ว่าจะเชื่อมต่อโทรศัพท์เพียงเครื่องเดียวหรือ 15 เครื่อง สามารถดูการคำนวณว่าการเช่า Pocket WiFi จะเริ่มคุ้มค่าเมื่อใช้ร่วมกันกี่คนได้ใน{" "}
            <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>
              คู่มือสำหรับครอบครัวและกลุ่ม (ภาษาอังกฤษ)
            </Link>
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ระยะเวลาเช่า", "Sakura Mobile (รวมภาษี)", "ต่อวัน", "ค่าเช่าต่อคนเมื่อใช้ร่วมกัน 3 คน", "ค่าเช่าต่อคนเมื่อใช้ร่วมกัน 4 คน", "Japan Wireless (รวมค่าส่ง)", `Ninja WiFi (วันละ ${NINJA_DAY})`].map((h) => (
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
            ตรวจสอบข้อมูลล่าสุดเมื่อ {OFFICIAL_CHECKED} Sakura Mobile: ค่าเช่ารวมภาษีจาก<a href={SAKURA_SRC} {...extLink}>เครื่องคำนวณราคา</a> หลังหักส่วนลดสำหรับการเช่าระยะยาวจากราคาปกติ ({SAKURA_PRICES.map((p) => `${p.days} วัน ${yen(p.regular)}`).join(", ")} ไม่รวมภาษี) ชำระเป็นเงินเยนเท่านั้น ลด 10% เมื่อเช่าตั้งแต่ 2 เครื่อง และมีค่าจัดส่งหากสั่งให้จัดส่งเครื่องไปยังโรงแรมหรือที่พักล่วงหน้าน้อยกว่า 3 วันก่อนวันรับเครื่อง Japan Wireless: ค่าเช่ารวมที่แสดงในหน้าสั่งซื้อเมื่อเลือกวิธีรับเครื่องที่สนามบิน รวมภาษีและค่าส่ง ¥500 ไม่รวมแพ็กเกจคุ้มครองอุปกรณ์ที่สามารถเลือกซื้อเพิ่มเติมได้ หากไม่ได้ซื้อแพ็กเกจคุ้มครองอุปกรณ์และทำเราเตอร์พร้อมซิมสูญหาย จะถูกเรียกเก็บค่าเสียหาย ¥40,000 (<a href={JW_RATES_SRC} {...extLink}>japan-wireless.com</a>) Ninja WiFi: <a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a> (Infinite Unlimited, SoftBank วันละ {NINJA_DAY} รวมภาษี {NINJA_CHECKED} มีค่าใช้จ่ายเพิ่มเติมสำหรับบริการเสริม) เราคำนวณราคาต่อวัน ราคาต่อคน และค่าเช่ารวมของ Ninja WiFi จากข้อมูลดังกล่าว ก่อนตัดสินใจเช่าเครื่องโดยไม่ซื้อแพ็กเกจคุ้มครองอุปกรณ์ ควรอ่านเงื่อนไขกรณีเครื่องหายหรือเสียหายของแต่ละบริษัท
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>รับและคืนเครื่อง</span>
          <h2 className={styles.sectionTitle}>รับ Pocket WiFi ที่สนามบินนาริตะ ฮาเนดะ หรือคันไซได้ที่ไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            สามารถจองล่วงหน้าก่อนเดินทาง แล้วรับเครื่องที่เคาน์เตอร์ของผู้ให้บริการในสนามบินได้ Sakura Mobile, Japan Wireless และ Ninja WiFi มีจุดรับเครื่องที่สนามบินนาริตะ อาคารผู้โดยสาร 1 และ 2 สนามบินฮาเนดะ อาคารผู้โดยสาร 3 และสนามบินคันไซ Sakura Mobile ไม่มีเคาน์เตอร์ที่สนามบินนาริตะ อาคารผู้โดยสาร 3 และสนามบินคันไซ อาคารผู้โดยสาร 2 จึงต้องไปรับเครื่องที่อาคารผู้โดยสารข้างเคียง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สนามบิน", "อาคาร", "บริษัท", "เคาน์เตอร์", "เวลาทำการ"].map((h) => (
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
            ตรวจสอบข้อมูลล่าสุดเมื่อ {OFFICIAL_CHECKED} แหล่งข้อมูล: <a href={SAKURA_PICKUP_SRC} {...extLink}>การรับและคืนเครื่องของ Sakura Mobile</a>, <a href={JW_PICKUP_SRC} {...extLink}>เคาน์เตอร์ของ Japan Wireless</a> (สำหรับผู้ที่จองรับเครื่องที่สนามบินฮาเนดะ สามารถรับเครื่องได้ที่เคาน์เตอร์ Ninja WiFi และไม่มีการระบุเวลาทำการของเคาน์เตอร์ที่สนามบินคันไซอย่างชัดเจน) และ <a href={NINJA_PICKUP_SRC} {...extLink}>เคาน์เตอร์สนามบินของ Ninja WiFi</a> (ข้อมูลจากผลการค้นหา โดยบางหน้าแสดงเวลาทำการไม่ตรงกัน จึงควรตรวจสอบเวลาทำการของเคาน์เตอร์ในวันที่เดินทาง) ตู้ไปรษณีย์สำหรับคืนเครื่องอยู่ในโถงผู้โดยสารขาออก ก่อนจุดตรวจความปลอดภัย
          </p>
          <div className={styles.stepsList}>
            {[
              {
                title: "ควรจองล่วงหน้าก่อนเดินทาง แทนการจองเมื่อเดินทางถึงญี่ปุ่น",
                desc: "หากเลือกบริการจัดส่งถึงโรงแรม เครื่องจะต้องส่งถึงโรงแรมก่อนที่คุณจะเดินทางไปถึง และหากเช่าเครื่องที่เคาน์เตอร์สนามบินโดยไม่ได้จองล่วงหน้า จะขึ้นอยู่กับว่ามีเครื่องพร้อมให้เช่าหรือไม่ Sakura Mobile อนุญาตให้เปลี่ยนวันรับเครื่องหรือวันจัดส่งได้จนถึง 3 วันก่อนวันรับเครื่อง ควรจัดการเรื่องเหล่านี้ให้เรียบร้อยก่อนเดินทางถึงสนามบิน",
              },
              {
                title: `เคาน์เตอร์สนามบิน: ${AIRPORT.name}`,
                desc: "สามารถรับเครื่องตามตัวเลือกนี้ได้ที่สนามบินนานาชาติทุกแห่งในญี่ปุ่น ข้อมูลจุดรับเครื่องบน Klook ระบุนาริตะอาคาร 1 และ 2 ฮาเนดะ คันไซอาคาร 1 สนามบินนานาชาติชูบุเซ็นแทรร์ สนามบินชินชิโตเสะ (New Chitose Airport) ฟุกุโอกะ นาฮะ โคมัตสึ คาโกชิมะ ชิซุโอกะ และอาซาฮิกาวะ สามารถใช้อินเทอร์เน็ตได้ทันทีเมื่อออกจากโถงผู้โดยสารขาเข้า",
              },
              {
                title: "ส่งถึงโรงแรม: เฉพาะ 5 พื้นที่",
                desc: "บริการจัดส่งถึงโรงแรมรองรับเฉพาะโรงแรมในโตเกียว โอซาก้า นาโกย่า ฟุกุโอกะ และฮอกไกโด ไม่สามารถใช้บริการจัดส่งนอกพื้นที่เหล่านี้ได้ และแม้จะพักในพื้นที่ดังกล่าว ก็ยังไม่สามารถใช้อินเทอร์เน็ตจาก Pocket WiFi ได้ตั้งแต่ลงเครื่องจนถึงเช็กอินที่โรงแรม หากวางแผนเที่ยวทันทีหลังเดินทางถึงสนามบินในวันแรก ควรมี eSIM ในโทรศัพท์ไว้ใช้ช่วงนั้น",
              },
              {
                title: "คืนที่เคาน์เตอร์",
                desc: `ต้องนำเครื่อง ${AIRPORT.name} ไปคืนที่จุดรับเครื่องเดิม จึงต้องเผื่อเวลาไปเคาน์เตอร์ในวันเดินทางกลับ หากเดินทางด้วยเที่ยวบินช่วงกลางคืนหรือเที่ยวบินเวลา 6 โมงเช้า ควรเช็กเวลาทำการของเคาน์เตอร์ก่อนจอง`,
              },
              {
                title: "คืนทางไปรษณีย์",
                desc: "บริการจัดส่งถึงโรงแรมมาพร้อมซองส่งคืนแบบชำระค่าไปรษณีย์ล่วงหน้า สามารถใส่เครื่องในซองส่งคืนแล้วหย่อนลงตู้ไปรษณีย์ใดก็ได้ในญี่ปุ่น สามารถส่งคืนเครื่องทางไปรษณีย์ได้ในเช้าวันสุดท้าย แล้วเดินทางไปสนามบินโดยไม่ต้องแวะคืนเครื่องที่เคาน์เตอร์ นี่คือข้อดีของบริการรูปแบบนี้ที่หลายคนมักมองข้ามมากที่สุด",
              },
              {
                title: "ชาร์จแบตเตอรี่ทุกวันเช่นเดียวกับโทรศัพท์มือถือ",
                desc: `ทั้ง 2 ตัวเลือกระบุว่าสามารถใช้งานแบตเตอรี่ได้นาน ${BATTERY(AIRPORT.batteryHours)} ซึ่งเพียงพอสำหรับการเที่ยวทั้งวันหากเริ่มต้นด้วยแบตเตอรี่ 100% ทั้งสองรายการมีพาวเวอร์แบงก์ให้ จึงควรใช้ด้วย ถ้าเราเตอร์แบตหมด อุปกรณ์ทุกเครื่องที่เชื่อมต่ออยู่จะไม่สามารถใช้อินเทอร์เน็ตได้พร้อมกัน`,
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
          <h2 className={styles.sectionTitle}>สนามบินใดในญี่ปุ่นมีบริการให้เช่า Pocket WiFi บ้าง?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สนามบิน", "เคาน์เตอร์ผู้ให้บริการ", "เวลาทำการ"].map((h) => (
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
            ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-11-06 จากหน้าข้อมูลบริการบนเว็บไซต์ทางการของแต่ละสนามบิน (<a href="https://www.narita-airport.jp/en/" {...extLink}>นาริตะ</a>, <a href="https://tokyo-haneda.com/en/" {...extLink}>ฮาเนดะ</a>, <a href="https://www.kansai-airport.or.jp/en/" {...extLink}>คันไซ</a>) เมื่อ {AIRPORTS_CHECKED} หน้าข้อมูลของสนามบินนาริตะไม่ได้ระบุวันที่อัปเดต จึงควรตรวจสอบว่าเวลาทำการของเคาน์เตอร์ตรงกับเวลาเดินทางของเที่ยวบินหรือไม่ เคาน์เตอร์ทั้งหมดตั้งอยู่ในบริเวณก่อนผ่านจุดตรวจความปลอดภัย ถ้าจะคืนที่เคาน์เตอร์ต้องคืนก่อนผ่านจุดตรวจ หากต้องการซื้อซิมแบบเติมเงินที่สนามบินเหล่านี้ สามารถดูรายละเอียดได้ที่{" "}
            <Link href="/th/guides/esim/japan-airport-sim-cards" style={linkStyle}>
              ซิมการ์ดที่สนามบินในญี่ปุ่น
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วิธีเลือก</span>
          <h2 className={styles.sectionTitle}>เชื่อมต่ออุปกรณ์ได้กี่เครื่อง และแบตเตอรี่ใช้งานได้นานแค่ไหน?</h2>
          <p className={styles.bodyText}>
            Pocket WiFi ที่ให้เช่าในญี่ปุ่นรองรับการเชื่อมต่ออุปกรณ์ได้ {AIRPORT.maxDevices}–15 เครื่อง และแบตเตอรี่ใช้งานได้นาน 8–20 ชั่วโมง แล้วแต่บริษัท Sakura Mobile ระบุว่ารองรับการเชื่อมต่อ 15 เครื่อง และมีระยะเวลาใช้งานแบตเตอรี่ 20 ชั่วโมง Japan Wireless ระบุว่ารองรับการเชื่อมต่อ 8 เครื่อง และมีระยะเวลาใช้งานแบตเตอรี่ 8–10 ชั่วโมง ส่วน 2 ตัวเลือกบน Klook รองรับการเชื่อมต่อ {AIRPORT.maxDevices} และ {HOTEL.maxDevices} เครื่องตามลำดับ โดยมีระยะเวลาใช้งานแบตเตอรี่ {BATTERY(AIRPORT.batteryHours)}
          </p>
          <p className={styles.bodyText}>
            <strong>พิจารณาจำนวนอุปกรณ์ที่ใช้งาน ไม่ใช่จำนวนคน</strong> หลายคนเห็นข้อมูลว่า &ldquo;เชื่อมต่อได้สูงสุด 10 เครื่อง&rdquo; อยู่บ่อย ๆ จึงเข้าใจว่า Pocket WiFi ทุกรุ่นรองรับจำนวนอุปกรณ์เท่ากัน แต่ความจริงไม่ใช่เช่นนั้น คู่รักที่มีโทรศัพท์ 2 เครื่อง พร้อมแท็บเล็ตและแล็ปท็อป ก็มีอุปกรณ์ที่ต้องเชื่อมต่อรวม 4 เครื่องแล้ว และครอบครัว 4 คนมักมี 6–7 เครื่อง หากจำนวนอุปกรณ์ที่ต้องการเชื่อมต่อใกล้เคียงกับจำนวนสูงสุดที่เราเตอร์รองรับ ควรเลือกรุ่นที่รองรับการเชื่อมต่ออุปกรณ์ได้มากกว่า
          </p>
          <p className={styles.bodyText}>
            <strong>พิจารณาระยะเวลาใช้งานแบตเตอรี่เมื่อวางแผนการเดินทาง</strong> ตัวเลขที่ระบุเป็นระยะเวลาใช้งานภายใต้สภาวะที่เหมาะสมที่สุด หากมีโทรศัพท์ 4 เครื่องเชื่อมต่อกับ Pocket WiFi พร้อมกัน ระยะเวลาใช้งานแบตเตอรี่จะสั้นกว่าที่ระบุไว้ Pocket WiFi ทั้ง 2 ตัวเลือกบน Klook และของ Japan Wireless มีพาวเวอร์แบงก์ให้ แต่จะมีประโยชน์ก็ต่อเมื่อพกพาวเวอร์แบงก์และสายชาร์จติดตัวไปด้วย
          </p>
          <p className={styles.bodyText}>
            <strong>ข้อจำกัดด้านปริมาณอินเทอร์เน็ตความเร็วสูงต่อวันสำคัญกว่าเครือข่าย</strong> Pocket WiFi ทุกตัวเลือกในหน้านี้มาพร้อมแพ็กเกจอินเทอร์เน็ตแบบไม่จำกัดปริมาณ Sakura Mobile ใช้เครือข่าย docomo ส่วนรายอื่นใช้ {AIRPORT.network} อย่างไรก็ตาม คำว่า &ldquo;ไม่จำกัด&rdquo; ของแต่ละผู้ให้บริการมีเงื่อนไขแตกต่างกัน ดังแสดงในตารางถัดไป
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>อินเทอร์เน็ตไม่จำกัด</span>
          <h2 className={styles.sectionTitle}>Pocket WiFi แบบเน็ตไม่จำกัด ใช้งานได้ไม่จำกัดจริงไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Japan Wireless เป็นผู้ให้บริการรายเดียวที่ระบุว่าไม่มีข้อจำกัดตามนโยบาย FUP และไม่มีการลดความเร็วอินเทอร์เน็ต Sakura Mobile รับประกันการใช้อินเทอร์เน็ตความเร็วสูงวันละ 10GB และ Ninja WiFi ระบุว่าการใช้งานอินเทอร์เน็ตของแพ็กเกจแบบไม่จำกัดอาจถูกระงับชั่วคราวเมื่อใช้เกิน 15GB ในวันเดียว ข้อจำกัดด้านปริมาณอินเทอร์เน็ตนี้ส่งผลมากที่สุดเมื่อมีผู้ใช้งานหลายคนดูวิดีโอ โทรผ่านวิดีโอ หรือใช้แล็ปท็อปผ่านเราเตอร์เครื่องเดียวทั้งวัน
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["บริษัท", "เงื่อนไขของแพ็กเกจแบบ “ไม่จำกัด”", "แหล่งข้อมูล"].map((h) => (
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
            ตรวจสอบข้อมูลล่าสุดเมื่อ {OFFICIAL_CHECKED} (Japan Wireless) และ 2026-12-04 (Sakura Mobile, Ninja WiFi) แหล่งข้อมูล: <a href={JW_RATES_SRC} {...extLink}>Pocket WiFi และคำถามที่พบบ่อยของ Japan Wireless</a>, <a href={SAKURA_FUP_SRC} {...extLink}>คำถามที่พบบ่อยเรื่องอินเทอร์เน็ตไม่จำกัดของ Sakura Mobile</a>, <a href={NINJA_HOME_SRC} {...extLink}>Ninja WiFi</a> (แต่ละแพ็กเกจมีเงื่อนไขการจำกัดปริมาณอินเทอร์เน็ตแตกต่างกัน จึงควรตรวจสอบเงื่อนไขของแพ็กเกจที่เลือกจอง) เงื่อนไขแพ็กเกจ eSIM แบบ &ldquo;ไม่จำกัด&rdquo; ของผู้ให้บริการแต่ละราย (ปริมาณอินเทอร์เน็ตความเร็วสูงสูงสุดต่อวัน เครือข่าย ข้อจำกัดในการแชร์อินเทอร์เน็ตผ่านฮอตสปอต) เทียบไว้ที่{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>eSIM ญี่ปุ่นแบบไม่จำกัด (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>ตัวเลือกการเช่า</span>
          <h2 className={styles.sectionTitle}>รายละเอียดบริการเช่า Pocket WiFi ทั้ง 2 ตัวเลือกบน Klook</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.5rem" }}>
            คะแนนและจำนวนรีวิวด้านล่างอ้างอิงจากข้อมูลบน Klook ตามข้อมูลที่แสดงในหน้าจองของแต่ละตัวเลือก ตรวจสอบเมื่อ {SPECS_CHECKED} ราคาเปลี่ยนตามวันที่และสกุลเงิน จึงควรดูราคาปัจจุบันที่หน้าจอง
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
                        ชื่อรายการบน Klook (ภาษาอังกฤษ) &ldquo;{item.klookTitle}&rdquo; รีวิว {item.reviews} รายการ ยอดจอง {item.bookings}
                      </p>
                    </div>
                  </div>

                  <div className={cardStyles.specs}>
                    <div>
                      <p className={cardStyles.specLabel}>เชื่อมต่อได้</p>
                      <p className={cardStyles.specValue}>สูงสุด {item.maxDevices} เครื่อง</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>การรับเครื่อง</p>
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
                      <p className={cardStyles.specLabel}>ระยะเวลาใช้งานแบตเตอรี่</p>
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
          <h2 className={styles.sectionTitle}>eSIM เหมาะกับใครมากกว่า Pocket WiFi?</h2>
          <p className={styles.bodyText}>
            สำหรับผู้ที่เดินทางคนเดียวหรือเดินทางเป็นคู่ และใช้โทรศัพท์ที่รองรับ eSIM การซื้อ eSIM เครื่องละ 1 แพ็กเกจมีค่าใช้จ่ายต่ำกว่าการเช่า Pocket WiFi และไม่ต้องรับเครื่อง ชาร์จแบตเตอรี่ หรือคืนอุปกรณ์ แพ็กเกจ eSIM แบบเน็ตไม่จำกัด {SIMBYE_WEEK_DAYS} วันของ Simbye ราคา {SIMBYE_WEEK_PRICE} เมื่อใช้โค้ดของเรา (ตรวจสอบเมื่อ {pricesCheckedAt}) เทียบกับค่าเช่า Pocket WiFi ของ Sakura Mobile สำหรับ 7 วัน ซึ่งอยู่ที่ {SAKURA_7} Pocket WiFi เหมาะกว่าเมื่อมีผู้ใช้งานตั้งแต่ 3 คนขึ้นไป หรือต้องเชื่อมต่ออุปกรณ์ตั้งแต่ 3 เครื่องขึ้นไป หรือเมื่อโทรศัพท์ไม่รองรับ eSIM ไม่ว่าจะเลือกแบบไหน ในญี่ปุ่นก็ต้องมีอินเทอร์เน็ตมือถือ เพราะไม่สามารถใช้ WiFi ฟรีจากสถานี โรงแรม และร้านสะดวกซื้อได้อย่างต่อเนื่องระหว่างการเดินทางจากสถานที่หนึ่งไปยังอีกสถานที่หนึ่ง หน้า{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={linkStyle}>
              eSIM vs Pocket WiFi ในญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            เปรียบเทียบค่าใช้จ่ายต่อคนสำหรับกลุ่ม 1–4 คน ระยะเวลาใช้งานแบตเตอรี่ และกรณีที่แยกกันเที่ยว
          </p>
          <div style={{ marginTop: "1rem" }}>
            <BookingEsimCard lead="เที่ยวคนเดียวหรือเดินทาง 2 คน? ใช้ eSIM เครื่องละ 1 แพ็กเกจ" />
          </div>
          <p className={styles.bodyText}>
            หากเลือกใช้ eSIM สามารถดูคำแนะนำเกี่ยวกับผู้ให้บริการได้ในคู่มือ{" "}
            <Link href="/th/guides/esim/best-esim-japan" style={linkStyle}>
              eSIM ญี่ปุ่น
            </Link>{" "}
            และ{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={linkStyle}>
              เครื่องมือติดตามราคา eSIM สำหรับญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            แสดงค่าใช้จ่าย eSIM ต่อวันเพื่อเปรียบเทียบกับค่าเช่า Pocket WiFi หากไม่แน่ใจว่าโทรศัพท์รองรับ eSIM หรือไม่ ดู{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>
              eSIM ใช้ในญี่ปุ่นได้ไหม (ภาษาอังกฤษ)
            </Link>{" "}
            ถ้าใช้ไม่ได้{" "}
            <Link href="/th/guides/esim/sakura-mobile-review" style={linkStyle}>
              รีวิว Sakura Mobile
            </Link>{" "}
            ให้ข้อมูลเกี่ยวกับผู้ให้บริการที่มีทั้งซิมการ์ดสำหรับนักท่องเที่ยว eSIM และ Pocket WiFi หากกำลังวางแผนย้ายมาอาศัยอยู่ในญี่ปุ่นแทนการเดินทางมาท่องเที่ยว ค่าบริการรายเดือนของเราเตอร์สำหรับใช้ในบ้านหรืออินเทอร์เน็ตไฟเบอร์อยู่ใน{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" style={linkStyle}>
              อินเทอร์เน็ตบ้านในญี่ปุ่นสำหรับชาวต่างชาติ (ภาษาอังกฤษ)
            </Link>{" "}
            เราได้ตรวจสอบคำแนะนำเกี่ยวกับ eSIM ที่มีการกล่าวถึงบ่อย โดยเปรียบเทียบกับราคาปัจจุบันไว้ใน{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" style={linkStyle}>
              eSIM ญี่ปุ่นที่ Reddit แนะนำ (ภาษาอังกฤษ)
            </Link>{" "}
            และสามารถใช้{" "}
            <Link href="/guides/attractions/japan-10-day-itinerary" style={linkStyle}>
              แผนเที่ยวญี่ปุ่น 10 วัน (ภาษาอังกฤษ)
            </Link>{" "}
            เพื่อวางแผนการใช้อินเทอร์เน็ตในแต่ละวัน
          </p>
        </section>

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/esim/japan-sim-card-working-holiday", title: "ซิมการ์ดญี่ปุ่นสำหรับผู้ที่เข้าร่วมโครงการ Working Holiday: แพ็กเกจและข้อกำหนด (ภาษาอังกฤษ)" },
            { href: "/guides/esim/japan-home-internet-for-foreigners", title: "อินเทอร์เน็ตบ้านในญี่ปุ่นสำหรับชาวต่างชาติ: ราคาและการติดตั้ง (ภาษาอังกฤษ)" },
            { href: "/guides/esim/pocket-wifi-vs-esim-japan", title: "Pocket WiFi กับ eSIM สำหรับเที่ยวญี่ปุ่น 2026: แบบไหนดีกว่า (ภาษาอังกฤษ)" },
            { href: "/th/guides/esim/best-esim-japan", title: "eSIM ญี่ปุ่น" },
            { href: "/guides/esim/japan-esim-family-group", title: "eSIM ญี่ปุ่นสำหรับครอบครัวและกลุ่มเพื่อน: ใช้ Pocket WiFi ร่วมกันกี่คนจึงจะคุ้มค่า (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>ยังตัดสินใจไม่ได้ว่าจะเลือก Pocket WiFi หรือ eSIM?</h2>
            <p className={styles.ctaBannerDesc}>
              เลือกระหว่างการหารค่าเช่า Pocket WiFi ร่วมกันในกลุ่ม กับแพ็กเกจ eSIM ต่อคนที่มีราคาถูกกว่าและไม่ต้องพกอุปกรณ์เพิ่มเติม ดูรายละเอียดการคำนวณค่าใช้จ่ายของทั้งสองตัวเลือกได้ในหน้าเปรียบเทียบ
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
