import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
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
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  icCardsPayBeforeLand,
  jrPassWholeJapan,
  klookEsim,
  osakaAmazingPass,
  osakaMetroDayPass,
  tokyoSubwayTicket,
  hanedaLimousineBus,
  naritaExpressRoundTripUrl,
  keiseiSkylinerUrl,
  jrHarukaUrl,
  nankaiRapitUrl,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/ic-cards-japan) section by section as of
// 2026-12-08 (task jtk-20261208-TR01): same sections, tables, FAQ and Klook CTAs in the same
// order. Every figure, date and source is the English page's; nothing added.
// Title term: บัตร Suica — how Thai results name the card ("บัตร Suica", "บัตร ICOCA",
// "บัตร IC" in Thai travel results for Suica / PASMO / ICOCA), with บัตร IC ญี่ปุ่น after it.
// Card and operator names stay in Latin script (JR East, JR West), as Thai guides write them.
// Klook ad id: spare list empty on 8 Dec 2026, publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/ic-cards-japan";
const TITLE = "บัตร Suica PASMO ICOCA TOICA ต่างกันยังไง: บัตร IC ญี่ปุ่น 2026";
const H1 = "บัตร Suica, PASMO, ICOCA และ TOICA ต่างกันยังไง: นักท่องเที่ยวควรใช้บัตร IC ญี่ปุ่นใบไหน (2026)";
const DESC =
  "บัตร IC ญี่ปุ่น 2026: บัตร Suica, PASMO, ICOCA, TOICA ใช้ได้ทั่วประเทศ นักท่องเที่ยวควรซื้อใบไหน Welcome Suica กับ TOURIST PASMO เงินมัดจำ ¥500 และ iPhone";

const LAST_CHECKED_ISO = "2026-12-04";
const TODAY = dateLabel(LAST_CHECKED_ISO, LOCALE);
const CHECKED = dateLabel("2026-10-28", LOCALE);
const RECHECKED = dateLabel("2026-11-11", LOCALE);
const PASS_CHECKED = dateLabel("2026-10-26", LOCALE);
const OSAKA_CHECKED = dateLabel("2026-10-20", LOCALE);

const SOURCES = {
  suica: "https://www.jreast.co.jp/multi/en/pass/suica.html",
  welcomeSuica: "https://www.jreast.co.jp/multi/en/welcomesuica/welcomesuica.html",
  welcomeSuicaBuy: "https://www.jreast.co.jp/multi/en/welcomesuica/purchase.html",
  touristPasmo: "https://www.pasmo.co.jp/en/tourist-pasmo/",
  pasmoVisitors: "https://www.pasmo.co.jp/visitors/en/",
  icoca: "https://www.westjr.co.jp/global/en/howto/icoca/",
  icocaApplePay: "https://www.westjr.co.jp/global/en/howto/icoca/applepay/",
  toicaBuy: "https://toica.jr-central.co.jp/purchase/window.html",
  toicaRefund: "https://toica.jr-central.co.jp/howto/various-settings/refund.html",
  toicaIos: "https://toica.jr-central.co.jp/ic/applepay/index.html",
  welcomeSuicaMobile: "https://www.jreast.co.jp/en/multi/welcomesuicamobile/",
  welcomeSuicaMobileApp: "https://apps.apple.com/us/app/id6738336566",
  tokyoMetroTap: "https://www.tokyometro.jp/lang_en/news/223896.html",
  stera: "https://www.smbc-card.com/kamei/stera/transit/index.jsp",
} as const;

/** The English page's Suica listing (Klook 16917), moved onto the /th/ path. */
const SUICA_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F",
  LOCALE,
);
const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const OSAKA_METRO_URL = klookFor(osakaMetroDayPass.url, LOCALE);
const OSAKA_AMAZING_URL = klookFor(osakaAmazingPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);
const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const HANEDA_BUS_URL = klookFor(hanedaLimousineBus.url, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const cell = { fontSize: "0.82rem", color: "var(--text)" } as const;

const vsRows = [
  {
    card: "สรุป",
    area: "ทั้ง 4 ใบใช้ได้ในทุกพื้นที่บัตร IC ของญี่ปุ่น บัตร 10 ประเภทใช้ร่วมกันได้ตั้งแต่ 23 มี.ค. 2013",
    visitor: "เข้าทางโตเกียว: Welcome Suica หรือ TOURIST PASMO เข้าทางคันไซ: ICOCA ลายสำหรับนักท่องเที่ยว",
    deposit: "บัตรทั่วไป ¥500 ส่วนบัตรสำหรับนักท่องเที่ยวและบัตรในแอป Wallet ไม่มีเงินมัดจำ",
    refund: "บัตรทั่วไป: ได้คืน ¥500 และยอดคงเหลือหัก ¥220 บัตรสำหรับนักท่องเที่ยว: ไม่คืนเงิน",
    phone: "iPhone: ใส่ได้ทั้ง 4 ใบในแอป Wallet Android ที่ซื้อนอกญี่ปุ่น: PASMO แจ้งว่าโดยทั่วไปใช้ไม่ได้",
    conclusion: true,
  },
  {
    card: "Suica",
    area: "โตเกียวและญี่ปุ่นตะวันออก, JR East",
    visitor: "มี: Welcome Suica (บัตรจริง ¥1,000–¥10,000 ใช้ได้ 28 วัน) และ Welcome Suica Mobile (แอปบน iPhone ใช้ได้ 180 วัน)",
    deposit: "รวม ¥500 ในราคาบัตร Welcome Suica ไม่มี",
    refund: "ยอดคงเหลือหัก ¥220 บวก ¥500 ที่สถานี JR East ส่วน Welcome Suica ไม่คืนเงิน",
    phone: "แอป Wallet ต้องใช้ iPhone 7 ขึ้นไป Welcome Suica Mobile ต้องใช้ iOS 17.2 ขึ้นไป Android: JR East วางแผนรองรับ Galaxy ที่ขายนอกญี่ปุ่นในครึ่งแรกของปี 2027",
  },
  {
    card: "PASMO",
    area: "โตเกียว: Tokyo Metro, Toei รถไฟเอกชน และรถบัส",
    visitor: "มี: TOURIST PASMO (นาริตะ ¥2,000 ฮาเนดะ ¥1,000–¥10,000 ใช้ได้ 28 วัน)",
    deposit: "รวม ¥500 ใน ¥1,000 ส่วน TOURIST PASMO ไม่มี",
    refund: "ยอดคงเหลือหัก ¥220 บวก ¥500 ส่วน TOURIST PASMO ไม่คืนเงิน",
    phone: "iPhone ใช้แอป Wallet ส่วน Android ใช้ได้เฉพาะเครื่องที่ซื้อในญี่ปุ่น",
  },
  {
    card: "ICOCA",
    area: "โอซาก้า เกียวโต สนามบินคันไซ, JR West",
    visitor: "ICOCA ลายสำหรับนักท่องเที่ยวที่สถานีสนามบินคันไซ: ¥2,000 รวมเงินมัดจำ ¥500 ใช้พาสปอร์ตที่ไม่ใช่ญี่ปุ่น คนละ 1 ใบ",
    deposit: "รวม ¥500 ใน ¥2,000 (ใช้ได้ ¥1,500)",
    refund: "ยอดคงเหลือหัก ¥220 บวก ¥500 ที่ห้องขายตั๋ว JR West คืนผ่านแอป Wallet ไม่ได้",
    phone: "ICOCA บน Apple Pay: iPhone 8 ขึ้นไป iOS 16.0 ขึ้นไป หน้าภาษาอังกฤษของ JR West ระบุเฉพาะ iPhone",
  },
  {
    card: "TOICA",
    area: "นาโกย่าและชิซึโอกะ, JR Central",
    visitor: "ไม่มีบัตรสำหรับนักท่องเที่ยว",
    deposit: "รวม ¥500 ใน ¥2,000 รับเฉพาะเงินสด (ใช้ได้ ¥1,500)",
    refund: "ยอดคงเหลือหัก ¥220 บวก ¥500 ถ้าเหลือ ¥220 หรือน้อยกว่าจะได้คืนแค่ ¥500",
    phone: "ใส่ในแอป Wallet ได้ตั้งแต่ 17 มี.ค. 2026 โดย JR West ออกให้ในชื่อ “ICOCA (TOICA model)”",
  },
];

type CardRow = { card: string; sub: string; issuer: string; buy: string; deposit: string; refund: string; valid: string; phone: string; conclusion?: boolean };

const cardRows: CardRow[] = [
  {
    card: "สรุป",
    sub: "ทุกใบใช้เครือข่ายเดียวกันทั่วประเทศ",
    issuer: "JR East, PASMO, JR West, JR Central ใบไหนก็ใช้ได้ทั่วประเทศ",
    buy: "iPhone: เพิ่ม Suica, PASMO หรือ ICOCA ในแอป Wallet ถ้าต้องการบัตรจริงและลงที่นาริตะหรือฮาเนดะ: Welcome Suica หรือ TOURIST PASMO ถ้าลงที่สนามบินคันไซหรือจะกลับมาญี่ปุ่นอีก: ICOCA",
    deposit: "บัตร Suica, PASMO, ICOCA, TOICA ¥500 บัตรสำหรับนักท่องเที่ยวและแอป Wallet ไม่มี",
    refund: "บัตรที่มีเงินมัดจำ: ได้คืน ¥500 และยอดคงเหลือหัก ¥220 บัตรสำหรับนักท่องเที่ยว: ไม่คืนเงิน",
    valid: "บัตรสำหรับนักท่องเที่ยว 28 วัน (แอป 180 วัน) บัตรที่มีเงินมัดจำไม่หมดอายุถ้ายังใช้งาน",
    phone: "iPhone ใช้ได้ Android ที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้",
    conclusion: true,
  },
  {
    card: "Welcome Suica",
    sub: "บัตรจริงสำหรับนักท่องเที่ยวเท่านั้น",
    issuer: "JR East",
    buy: "เครื่องขาย Welcome Suica ที่สถานีสนามบินนาริตะอาคาร 1 สถานีสนามบินนาริตะอาคาร 2 และ 3 และสถานีสนามบินฮาเนดะอาคาร 3 (Tokyo Monorail) รวมถึง JR EAST Travel Service Center, JAPAN RAIL CAFÉ TOKYO และ TAKANAWA GATEWAY Travel Service Center คนละ 1 ใบ ราคา ¥1,000, ¥2,000, ¥3,000, ¥4,000, ¥5,000 หรือ ¥10,000 ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "ไม่มี ทาง JR East ระบุว่า “ไม่ต้องวางเงินมัดจำเพื่อซื้อบัตร”",
    refund: "ไม่มี ยกเว้นบัตรชำรุด ทาง JR East ระบุว่า “ไม่คืนเงินไม่ว่าบัตรจะยังไม่หมดอายุหรือมียอดคงเหลือเท่าใด”",
    valid: "28 วันนับรวมวันที่ซื้อ ใช้ไม่ได้ตั้งแต่วันที่ 29",
    phone: "เป็นบัตรจริงเท่านั้น เวอร์ชันมือถือคือแอป Welcome Suica Mobile ซึ่งแยกต่างหาก",
  },
  {
    card: "Welcome Suica Mobile",
    sub: "แอปสำหรับนักท่องเที่ยวเท่านั้น",
    issuer: "JR East",
    buy: "ดาวน์โหลดแอปจาก App Store แล้วออกบัตร Suica และเติมเงินในแอป ไม่ต้องใช้เครื่องขายตั๋ว ตรวจสอบข้อมูลเมื่อ 11 พ.ย. 2026",
    deposit: "ไม่มี ทาง JR East ระบุว่า “ไม่ต้องวางเงินมัดจำหรือจ่ายค่าออกบัตร”",
    refund: "ไม่มี ทาง JR East ระบุว่า “ไม่คืนเงิน” จึงควรใช้ยอดให้หมดก่อนออกจากญี่ปุ่น",
    valid: "180 วันนับจากวันที่ออกบัตร ออกใบใหม่ในแอปเดิมได้",
    phone: "iPhone ที่ใช้ iOS 17.2 ขึ้นไป และ Apple Watch Series 3 ขึ้นไป ยังไม่มีสำหรับ Android ข่าวประชาสัมพันธ์ของ JR East วันที่ 21 เม.ย. 2026 วางแผนรองรับ Samsung Galaxy ที่ขายนอกญี่ปุ่นในครึ่งแรกของปี 2027",
  },
  {
    card: "TOURIST PASMO",
    sub: "สำหรับนักท่องเที่ยวเท่านั้น มาแทน PASMO PASSPORT",
    issuer: "PASMO (ขายโดย Keisei และ Keikyu)",
    buy: "นาริตะ: ¥2,000 ที่ SKYLINER & KEISEI INFORMATION CENTER ในสถานีอาคาร 1 และอาคาร 2 ฮาเนดะ: ¥1,000, ¥2,000, ¥3,000, ¥4,000, ¥5,000 หรือ ¥10,000 จากเครื่องขายตั๋วของ Keikyu ที่อาคาร 1 และ 2 และอาคาร 3 จ่ายด้วยบัตรเครดิตได้ ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "ไม่มี เงินที่จ่ายคือยอดเงินในบัตร",
    refund: "ไม่มี ทาง PASMO ระบุว่า “ไม่คืนเงินที่เติมใน TOURIST PASMO”",
    valid: "28 วันนับจากวันที่ซื้อ",
    phone: "เป็นบัตรจริงเท่านั้น",
  },
  {
    card: "PASMO PASSPORT",
    sub: "PASMO สำหรับนักท่องเที่ยวแบบเดิม",
    issuer: "PASMO",
    buy: "เลิกขายแล้ว PASMO แจ้งว่ายกเลิกข้อกำหนดของบัตรนี้ตั้งแต่ 4 ต.ค. 2024 บัตรสำหรับนักท่องเที่ยวตอนนี้คือ TOURIST PASMO ตรวจสอบข้อมูลเมื่อ 27 พ.ย. 2026",
    deposit: "—",
    refund: "—",
    valid: "—",
    phone: "—",
  },
  {
    card: "ICOCA",
    sub: "โอซาก้า เกียวโต สนามบินคันไซ",
    issuer: "JR West",
    buy: "เครื่องขายตั๋ว JR West ที่มีเครื่องหมาย ICOCA (รับเฉพาะเงินสด) และห้องขายตั๋ว JR (Midori-no-madoguchi) JR West แนะนำให้นักเดินทางที่มาถึงซื้อที่ห้องขายตั๋วสถานีสนามบินคันไซ ซึ่งขาย ICOCA ลายสำหรับนักท่องเที่ยวให้ผู้ถือพาสปอร์ตต่างชาติคนละ 1 ใบ ราคา ¥2,000 ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "¥500 รวมอยู่ใน ¥2,000 เหลือใช้ ¥1,500",
    refund: "ได้คืน ¥500 ที่ห้องขายตั๋ว JR ในพื้นที่ บวกยอดคงเหลือหักค่าธรรมเนียม ¥220 (ตรวจสอบข้อมูลเมื่อ 28 ต.ค. 2026) ส่วน ICOCA ในแอป Wallet “ขอคืนเงินผ่าน Apple Wallet ไม่ได้”",
    valid: "หน้าที่ตรวจสอบไม่ได้ระบุวันหมดอายุ",
    phone: "ICOCA บน Apple Pay: iPhone 8 ขึ้นไปที่ใช้ iOS 16.0 ขึ้นไป และ Apple Watch Series 3 ขึ้นไป ตรวจสอบข้อมูลเมื่อ 27 พ.ย. 2026",
  },
  {
    card: "Suica",
    sub: "โตเกียวและญี่ปุ่นตะวันออก",
    issuer: "JR East",
    buy: "ซื้อด้วยเงินสดที่เครื่องขายตั๋วในพื้นที่ Suica ราคา ¥1,000 ถึง ¥10,000 รวมเงินมัดจำ บัตรแบบไม่ลงทะเบียนกลับมาขายตั้งแต่ 1 มี.ค. 2025 หลังขาดแคลนชิป ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "¥500 รวมอยู่ในราคาบัตร",
    refund: "ได้คืนเงินมัดจำ และยอดคงเหลือหักค่าธรรมเนียม ¥220 ที่สถานี JR East ถ้าเหลือไม่ถึง ¥220 ก็ยังได้คืน ¥500",
    valid: "ไม่มีวันหมดอายุ แต่ถ้าไม่ได้ใช้ 10 ปีบัตรจะใช้ไม่ได้",
    phone: "iPhone และ Apple Watch: เพิ่ม Suica ใบใหม่ในแอป Wallet ไม่มีเงินมัดจำ",
  },
  {
    card: "TOICA",
    sub: "นาโกย่า ชิซึโอกะ",
    issuer: "JR Central",
    buy: "เครื่องขายตั๋วที่มีเครื่องหมาย TOICA และเคาน์เตอร์ TOICA มีแบบเดียว ราคา ¥2,000 รับเฉพาะเงินสด ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "¥500 รวมอยู่ใน ¥2,000 เหลือใช้ ¥1,500",
    refund: "ยอดคงเหลือหัก ¥220 บวกเงินมัดจำ ¥500 ถ้าเหลือ ¥220 หรือน้อยกว่าจะได้คืนแค่ ¥500",
    valid: "หน้าที่ตรวจสอบไม่ได้ระบุวันหมดอายุ",
    phone: "ตั้งแต่ 17 มี.ค. 2026 การเพิ่ม TOICA ในแอป Wallet หรือออกบัตรในแอป Mobile ICOCA บน Android จะได้ “ICOCA (TOICA model)” ที่ JR West ดูแล",
  },
  {
    card: "PASMO",
    sub: "Tokyo Metro, Toei รถไฟเอกชน และรถบัส",
    issuer: "ผู้ให้บริการ PASMO (Tokyo Metro, Toei, รถไฟเอกชน)",
    buy: "เครื่องขายตั๋วและเคาน์เตอร์ของผู้ให้บริการ PASMO ราคา ¥1,000 รวมเงินมัดจำ ตรวจสอบข้อมูลเมื่อ 28 ต.ค. 2026",
    deposit: "¥500 รวมอยู่ในราคา ¥1,000",
    refund: "หักค่าธรรมเนียม ¥220 (หรือยอดคงเหลือ ถ้าน้อยกว่า) และได้คืนเงินมัดจำ ¥500",
    valid: "หน้าที่ตรวจสอบไม่ได้ระบุวันหมดอายุ",
    phone: "iPhone และ Apple Watch ใช้แอป Wallet ส่วน Android ใช้ได้เฉพาะเครื่องที่ซื้อในญี่ปุ่น PASMO แจ้งว่าเครื่องที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้ ตรวจสอบข้อมูลเมื่อ 11 พ.ย. 2026",
  },
];

const passRows = [
  { option: "บัตร IC จ่ายตามการใช้จริง", price: "ค่าโดยสาร IC ผู้ใหญ่ของ Tokyo Metro: ¥178 (1–6 กม.) ถึง ¥324 (28–40 กม.)", breakeven: "จ่ายเท่าที่นั่ง ไม่ต้องคำนวณความคุ้ม", note: "เป็นทางเลือกเดียวที่ใช้กับ JR รถไฟเอกชน รถบัส และร้านค้าได้ด้วย" },
  { option: "Tokyo Subway Ticket 24 ชม.", price: "ผู้ใหญ่ ¥1,000 / เด็ก ¥500", breakeven: "เริ่มคุ้มเมื่อนั่ง Tokyo Metro ประมาณ 5–6 เที่ยวภายใน 24 ชม.", note: "ใช้ได้เฉพาะ Tokyo Metro และ Toei ใช้กับ JR ไม่ได้ จึงนั่งสาย Yamanote ไม่ได้ ขายเฉพาะนักท่องเที่ยว" },
  { option: "Tokyo Subway Ticket 48 ชม.", price: "ผู้ใหญ่ ¥1,500 / เด็ก ¥750", breakeven: "เริ่มคุ้มเมื่อนั่งประมาณ 4 เที่ยวต่อวัน", note: "ใช้ได้กับเส้นทางเดียวกัน เริ่มนับชั่วโมงตั้งแต่ใช้ครั้งแรก ไม่ใช่ตามวันในปฏิทิน" },
  { option: "Tokyo Subway Ticket 72 ชม.", price: "ผู้ใหญ่ ¥2,000 / เด็ก ¥1,000", breakeven: "เริ่มคุ้มเมื่อนั่งประมาณ 4 เที่ยวต่อวัน", note: "แบบที่คนเที่ยวโตเกียว 3 วันส่วนใหญ่ได้ราคาคุ้มกว่า" },
  { option: "Tokyo Metro 24-hour Ticket", price: "ผู้ใหญ่ ¥700 / เด็ก ¥350", breakeven: "เริ่มคุ้มเมื่อนั่ง Tokyo Metro ประมาณ 4 เที่ยวภายใน 24 ชม.", note: "ใช้ได้เฉพาะสาย Tokyo Metro ใช้กับ Toei ไม่ได้ ใครก็ซื้อได้ที่เครื่องขายตั๋วของ Tokyo Metro" },
  { option: "Osaka Enjoy Eco Card (บัตร 1 วัน)", price: "วันธรรมดา ¥820 เสาร์อาทิตย์ ¥620 เด็ก ¥310 ทุกวัน", breakeven: "เริ่มคุ้มเมื่อนั่ง 3–4 เที่ยวที่ค่าโดยสาร ¥240 (2 โซน)", note: `ใช้กับ Osaka Metro และรถบัสเมืองโอซาก้า ตรวจสอบข้อมูลเมื่อ ${OSAKA_CHECKED}` },
  { option: "Osaka Amazing Pass 1 วัน", price: "¥3,500 (2 วัน ¥5,000)", breakeven: "นั่งรถอย่างเดียวไม่คุ้ม ต้องเข้าสถานที่ที่เสียค่าเข้า 3 แห่งขึ้นไป", note: "รวมค่าเดินทางและเข้าชมฟรีประมาณ 40 แห่ง ตรวจสอบราคาจาก osaka-amazing-pass.com เมื่อ 9 พ.ย. 2026" },
];

const dayRows = [
  { day: "โตเกียว วันที่เดินทางน้อย: Tokyo Metro ระยะสั้น 3 เที่ยว", ic: "¥534 (เที่ยวละ ¥178 ระยะ 1–6 กม.)", pass: "Tokyo Subway Ticket 24 ชม. ¥1,000", winner: "บัตร IC ถูกกว่าประมาณ ¥466" },
  { day: "โตเกียว วันที่เดินทางมาก: Tokyo Metro 6 เที่ยว", ic: "¥1,068 (เที่ยวละ ¥178) ระยะไกลขึ้นจะแพงขึ้น (สูงสุด ¥324)", pass: "Tokyo Subway Ticket 24 ชม. ¥1,000", winner: "พาสถูกกว่าเล็กน้อย และยิ่งระยะไกลยิ่งคุ้ม" },
  { day: "โตเกียว 3 วัน × Tokyo Metro วันละ 4 เที่ยว", ic: "¥2,136 (เที่ยวละ ¥178)", pass: "Tokyo Subway Ticket 72 ชม. ¥2,000", winner: "พาสถูกกว่า ¥136 ขึ้นไป" },
  { day: "โอซาก้า วันธรรมดา: 4 เที่ยวที่ค่าโดยสาร ¥240", ic: "¥960", pass: "Enjoy Eco Card วันธรรมดา ¥820 (เสาร์อาทิตย์ ¥620)", winner: "พาสถูกกว่า ¥140 (เสาร์อาทิตย์ ¥340)" },
  { day: "โอซาก้า 2 เที่ยว", ic: "¥480", pass: "Enjoy Eco Card ¥620–¥820", winner: "บัตร IC" },
  { day: "เกียวโต วันเที่ยววัด: รถบัสเมือง ¥230 × 5 เที่ยว", ic: "¥1,150", pass: "Subway & Bus 1-Day Pass ¥1,100", winner: "พาสถูกกว่า ¥50 ถ้าน้อยกว่า 5 เที่ยวใช้บัตร IC" },
];

const whereRows = [
  { place: "สรุป", works: "ใช้ได้เกือบทุกที่ที่คุณเดินทาง", note: "รถไฟ รถไฟใต้ดิน และรถบัสในทุกพื้นที่บัตร IC รวมถึงร้านค้า ตู้กดเครื่องดื่ม และล็อกเกอร์หยอดเหรียญที่มีเครื่องหมาย IC ใช้ไม่ได้กับการเดินทางเที่ยวเดียวที่ข้ามสองพื้นที่บัตร IC และใช้ซื้อที่นั่งแบบระบุที่นั่งหรือรถด่วนพิเศษไม่ได้" },
  { place: "รถไฟและรถไฟใต้ดิน", works: "ได้", note: "JR, Tokyo Metro, Toei, Osaka Metro รถไฟใต้ดินเกียวโต และรถไฟเอกชน ในพื้นที่ของบัตร 10 ประเภทที่ใช้ร่วมกันได้ (Kitaca, PASMO, Suica, TOICA, manaca, ICOCA, PiTaPa, SUGOCA, nimoca, Hayakaken) ตั้งแต่ 23 มี.ค. 2013" },
  { place: "รถบัส", works: "ได้ในพื้นที่บัตร IC", note: "รถบัสในเมืองโตเกียว โอซาก้า และเกียวโต ถ้าเติมเงินบนรถบัส ยอดสูงสุดคือ ¥10,001" },
  { place: "ร้านสะดวกซื้อ", works: "ได้", note: "7-Eleven ระบุเงินอิเล็กทรอนิกส์ในบัตร IC ไว้คู่กับบัตรเครดิต บัตรเดบิต และแอปจ่ายด้วยการสแกน" },
  { place: "ตู้กดเครื่องดื่ม", works: "เครื่องที่มีเครื่องหมาย IC", note: "ตู้แบบ multi-money ของ Coca-Cola ระบุบัตรทั้ง 10 ประเภท แต่แต่ละเครื่องรับบัตรต่างกัน" },
  { place: "ล็อกเกอร์หยอดเหรียญ", works: "ได้ ถ้ามีเครื่องหมาย IC", note: "JR East: บัตรใช้ทั้งจ่ายค่าล็อกเกอร์และเป็นกุญแจ แบ่งจ่ายกับเงินสดไม่ได้" },
  { place: "แท็กซี่", works: "หลายคันในเมืองใหญ่", note: "km Taxi ในโตเกียวระบุ Suica, PASMO, ICOCA และอีก 7 ประเภท" },
  { place: "ชินคันเซ็นและรถด่วนแบบระบุที่นั่ง", works: "จ่ายได้แค่ค่าโดยสาร", note: "ตั๋วรถด่วนพิเศษหรือตั๋วที่นั่งต้องซื้อแยก การแตะบัตรผ่านประตูอย่างเดียวจึงไม่ได้ที่นั่ง" },
];

const tapRows = [
  { where: "สรุป", ic: "ใช้ได้กับผู้ให้บริการทุกรายในพื้นที่บัตร IC รวมถึง JR", visa: "ใช้ได้กับรถไฟใต้ดินและรถไฟเอกชนมากขึ้นเรื่อย ๆ แต่ใช้กับ JR East ไม่ได้", note: "พกบัตร IC ไว้ และใช้การแตะบัตร Visa เป็นทางเลือกสำรอง ไม่ใช่ทดแทน", conclusion: true },
  { where: "Tokyo Metro, Toei และรถไฟเอกชนในคันโตอีก 9 ราย", ic: "ได้", visa: "ได้ ผู้ให้บริการ 11 ราย 54 สาย 729 สถานี ใช้ร่วมกันได้ตั้งแต่ 25 มี.ค. 2026", note: "Tokyo Metro: สายและสถานีที่ใช้ได้ต่างกันตามผู้ให้บริการ และจะเพิ่มขึ้นอีก" },
  { where: "JR East: สาย Yamanote, Narita Express และสาย JR ในโตเกียว", ic: "ได้", visa: "ไม่อยู่ในรายชื่อ 11 รายของ Tokyo Metro และไม่อยู่ในรายชื่อผู้ให้บริการของ stera transit", note: "เป็นเหตุผลที่ยังต้องมีบัตร IC ในโตเกียว" },
  { where: "Osaka Metro", ic: "ได้", visa: "ได้ อยู่ในรายชื่อ stera transit ใช้ได้ทุกสถานีตั้งแต่ 29 ต.ค. 2024 (Osaka Metro ตรวจสอบข้อมูลเมื่อ 12 พ.ย. 2026)", note: "ใช้ Mastercard ได้ตั้งแต่ 4 มี.ค. 2025" },
  { where: "Nankai (นัมบะ – สนามบินคันไซ)", ic: "ได้", visa: "ได้ อยู่ในรายชื่อ stera transit 97 จาก 105 สถานี (Nankai ตรวจสอบข้อมูลเมื่อ 12 พ.ย. 2026)", note: "ที่นั่ง Rapi:t ยังต้องซื้อตั๋วแยก" },
  { where: "JR West: เกียวโต สาย JR ในโอซาก้า และ Haruka", ic: "ได้ (พื้นที่ ICOCA)", visa: "ไม่อยู่ในรายชื่อผู้ให้บริการของ stera transit", note: "แตะบัตร IC ผ่านประตู และซื้อที่นั่ง Haruka แยก" },
  { where: "รถไฟใต้ดินเมืองฟุกุโอกะ", ic: "ได้", visa: "ได้ อยู่ในรายชื่อ stera transit เพดานต่อวัน ¥640 (รถไฟใต้ดินเมืองฟุกุโอกะ ตรวจสอบข้อมูลเมื่อ 12 พ.ย. 2026)", note: "เพราะมีเพดาน การแตะบัตร Visa จึงทำงานเหมือนบัตร 1 วัน" },
  { where: "ร้านสะดวกซื้อ", ic: "ได้", visa: "ได้", note: "7-Eleven ระบุทั้งเงินอิเล็กทรอนิกส์ในบัตร IC และ Visa, Mastercard, JCB, Amex" },
];

const doesNotWork = [
  "การเดินทางเที่ยวเดียวที่ข้ามจากพื้นที่บัตร IC หนึ่งไปอีกพื้นที่หนึ่ง กฎการใช้ร่วมกันไม่อนุญาต ยกเว้นกรณีตั๋วโดยสารประจำ",
  "ที่นั่งชินคันเซ็น: ตั๋วรถด่วนพิเศษซื้อแยกจากค่าโดยสาร การแตะบัตรผ่านประตูอย่างเดียวจึงขึ้นไม่ได้",
  "วัด ศาลเจ้า และแผงร้านในตลาดส่วนใหญ่ ซึ่งไม่มีผู้ให้บริการรายใดประกาศว่ารับบัตร",
  "ยอดเงินเกิน ¥20,000 ทั้ง PASMO และ JR West จำกัดยอดไว้ที่ ¥20,000",
  "การซื้อของในพื้นที่ PiTaPa: PASMO ระบุว่า PiTaPa ไม่อยู่ในส่วนเงินอิเล็กทรอนิกส์ของระบบใช้ร่วมกัน",
];

const steps = [
  {
    title: "เลือกก่อนว่าจะใช้บัตรที่มีเงินมัดจำหรือบัตรสำหรับนักท่องเที่ยว",
    desc: `Suica, PASMO หรือ ICOCA มีเงินมัดจำ ¥500 ที่ขอคืนได้ ส่วน Welcome Suica หรือ TOURIST PASMO ไม่มีเงินมัดจำ แต่หมดอายุหลัง 28 วันและไม่คืนยอดที่เหลือ ถ้าจะกลับมาญี่ปุ่นอีก บัตรที่มีเงินมัดจำคุ้มกว่า เพราะยอดเงินไม่หมดอายุ ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "ที่เครื่องขายตั๋วในสถานี: ซื้อ Suica หรือ PASMO",
    desc: `Suica ซื้อได้จากเครื่องขายตั๋ว JR East ในพื้นที่ Suica ส่วน PASMO ซื้อได้จากเครื่องขายตั๋วและเคาน์เตอร์ของผู้ให้บริการในคณะกรรมการ PASMO ได้แก่ Tokyo Metro, Toei รถไฟเอกชน และบริษัทรถบัส ซึ่งจุดขายต่างกันตามผู้ให้บริการ บัตรแบบไม่ลงทะเบียนและแบบลงทะเบียนกลับมาขายแล้วตั้งแต่ 1 มี.ค. 2025 หลังหยุดขายในปี 2023 เพราะขาดแคลนเซมิคอนดักเตอร์ ราคาขาย PASMO คือ ¥1,000 รวมเงินมัดจำ ¥500 ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "ที่สนามบินคันไซ: ซื้อ ICOCA ที่ห้องขายตั๋ว",
    desc: `JR West ระบุห้องขายตั๋ว JR (Midori-no-madoguchi) ที่สถานีสนามบินคันไซ ICOCA ใบใหม่ราคา ¥2,000 รวมเงินมัดจำ ¥500 เหลือใช้ ¥1,500 จากนั้นเติมเงินได้ถึง ¥20,000 และตามคำอธิบายของ JR West ใช้ได้ “ทั่วญี่ปุ่นกับรถไฟ รถบัส และร้านค้าที่มีเครื่องหมาย IC หรือ ICOCA” ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "บน iPhone: สร้างบัตรในแอป Wallet โดยไม่ต้องมีบัตรจริง",
    desc: `ขั้นตอนของ Apple คือ เพิ่ม → บัตรโดยสาร → เลือก Suica, PASMO, ICOCA หรือ TOICA → เพิ่มบัตรใหม่ → เลือกจำนวนเงิน ไม่มีเงินมัดจำ ¥500 เพราะไม่มีบัตรจริงให้คืน และไม่ต้องต่อคิวที่เครื่องขายตั๋ว โหมดด่วน (Express Mode) ที่ให้แตะผ่านประตูได้โดยไม่ต้องปลดล็อกโทรศัพท์จะเปิดให้อัตโนมัติกับบัตรโดยสารใบแรก และเปิดได้ครั้งละ 1 ใบ ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "เติมเงินที่เครื่องขายตั๋วหรือในแอป",
    desc: `เครื่องขายตั๋วที่มีป้าย チャージ (เติมเงิน) รับเงินสดและอัปเดตยอดทันที เครื่องของ JR East ในพื้นที่ Suica เปลี่ยนภาษาบนหน้าจอได้ก่อนเริ่ม ยอดสูงสุดคือ ¥20,000 ทั้ง PASMO และ ICOCA และ ¥10,001 ถ้าเติมเงินบนรถบัส ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
];

const mobileSections = [
  {
    title: "iPhone และ Apple Watch",
    desc: "Apple ระบุ Suica, PASMO, ICOCA และ TOICA สำหรับแอป Wallet ต้องใช้ iPhone 8 หรือ 8 Plus ขึ้นไป (Suica ใช้ iPhone 7 ขึ้นไป) หรือ Apple Watch Series 3 ขึ้นไป (Series 2 ขึ้นไปถ้าซื้อในญี่ปุ่น) พร้อมบัญชี Apple ที่เปิดการยืนยันตัวตนแบบสองปัจจัย และบัตรชำระเงินที่ใช้ได้ซึ่งเพิ่มไว้ในแอป Wallet แล้ว",
  },
  {
    title: "Android: ตรวจสอบว่าซื้อเครื่องที่ไหน",
    desc: "Mobile PASMO ต้องใช้โทรศัพท์ Android ที่มี FeliCa ใช้ Android 6.0 ขึ้นไป และมีแอป Osaifu-Keitai ทาง PASMO ระบุว่าเครื่อง Android ที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้ และบริการมีเฉพาะภาษาญี่ปุ่น ถ้าซื้อโทรศัพท์นอกญี่ปุ่น ทางเลือกจึงมักเป็นบัตรจริงหรือ iPhone ไม่ใช่ Android",
  },
  {
    title: "Welcome Suica Mobile สำหรับนักท่องเที่ยว",
    desc: "JR East เปิดตัวแอปเฉพาะ iOS สำหรับนักท่องเที่ยวต่างชาติเมื่อ 6 มี.ค. 2025 ใช้ออกบัตรและเติมเงิน Suica ได้ ใช้ได้ 180 วันนับจากวันออกบัตร ไม่มีเงินมัดจำหรือค่าออกบัตร แต่ไม่คืนยอดคงเหลือ และซื้อที่นั่งแบบไม่ใช้ตั๋วของ Narita Express และรถด่วนพิเศษอื่นได้ ต้องใช้ iOS 17.2 ขึ้นไป ข่าวประชาสัมพันธ์ของ JR East วันที่ 21 เม.ย. 2026 วางแผนออกเวอร์ชันสำหรับ Samsung Galaxy ที่ขายนอกญี่ปุ่นในครึ่งแรกของปี 2027 บางประเทศมีข้อกำหนดที่ทำให้ตั้งค่าได้หลังเดินทางถึงญี่ปุ่นแล้วเท่านั้น",
  },
];

type KlookPath = { label: string; why: string; cta: string; url: string };

const passPaths: KlookPath[] = [
  {
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชม.)",
    why: "พาสที่ใช้ในการคำนวณด้านบน ขายเฉพาะนักท่องเที่ยว การจองล่วงหน้าจึงไม่ต้องไปหาเคาน์เตอร์ขายเมื่อเดินทางถึง",
    cta: "ดู Tokyo Subway Ticket →",
    url: SUBWAY_URL,
  },
  {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    why: "ใช้กับ Osaka Metro และรถบัสเมือง พร้อมเข้าชมสถานที่มากกว่า 40 แห่ง ส่วนค่าเข้าชมนี้คือคุณค่าที่บัตร IC เทียบไม่ได้",
    cta: "ดู Osaka Amazing Pass →",
    url: OSAKA_AMAZING_URL,
  },
];

const jrPassPaths: KlookPath[] = [
  {
    label: "JAPAN RAIL PASS (7, 14 หรือ 21 วัน)",
    why: "ใช้ได้เฉพาะ JR จึงควรเทียบราคากับเส้นทางของคุณก่อนซื้อ ไม่ว่าจะซื้อหรือไม่ รถไฟใต้ดิน รถไฟเอกชน และรถบัสก็ยังจ่ายด้วยบัตร IC",
    cta: "ดู JR Pass →",
    url: JR_PASS_URL,
  },
];

const airportPaths: KlookPath[] = [
  {
    label: "ตั๋วไป-กลับ Narita Express (N'EX)",
    why: "เป็นตั๋วแบบระบุที่นั่ง ไม่ใช่ค่าโดยสาร การแตะบัตรผ่านประตูจึงไม่ได้ที่นั่ง และขบวนออกจากสถานีที่มีเครื่องขาย Welcome Suica",
    cta: "ดูตั๋วไป-กลับ N'EX →",
    url: NEX_URL,
  },
  {
    label: "ตั๋ว Keisei Skyliner",
    why: "ฝั่ง Keisei ก็เช่นกัน ที่นั่ง Skyliner ต้องซื้อแยกจากค่าโดยสาร และที่สถานี Keisei-Ueno เติมเงิน PASMO ได้สะดวก",
    cta: "ดูตั๋ว Skyliner →",
    url: SKYLINER_URL,
  },
  {
    label: "ตั๋วรถไฟด่วนสนามบิน JR Haruka",
    why: "รถไฟจากสนามบินคันไซ ขึ้นที่สถานีเดียวกับห้องขายตั๋วที่ JR West แนะนำให้นักเดินทางซื้อ ICOCA",
    cta: "ดูตั๋ว Haruka →",
    url: HARUKA_URL,
  },
  {
    label: "ตั๋วรถด่วนพิเศษ Nankai Rapi:t",
    why: "ทางเลือกของ Nankai ไปนัมบะ เป็นตั๋วแบบระบุที่นั่งเช่นกัน ซึ่งบัตร IC ซื้อไม่ได้",
    cta: "ดูตั๋ว Rapi:t →",
    url: RAPIT_URL,
  },
  {
    label: "Klook Japan eSIM",
    why: "ยอดเงินในบัตร IC ดูได้บนหน้าจอ และแอปบอกเส้นทางที่ช่วยเลือกสายรถไฟต้องใช้อินเทอร์เน็ตมือถือตั้งแต่ก่อนหา Wi-Fi เจอ",
    cta: "ดู eSIM บน Klook →",
    url: ESIM_URL,
  },
];

const passOrCardButtons = [
  { label: "ดู Tokyo Subway Ticket บน Klook →", url: SUBWAY_URL },
  { label: "ดูตั๋วรถไฟใต้ดินโอซาก้า บน Klook →", url: OSAKA_METRO_URL },
  { label: "Klook Japan eSIM →", url: ESIM_URL },
];

const costButtons = [
  { label: "ดู Tokyo Subway Ticket บน Klook →", url: SUBWAY_URL },
  { label: "ดู Osaka Amazing Pass บน Klook →", url: OSAKA_AMAZING_URL },
  { label: "ตั๋วไป-กลับ Narita Express →", url: NEX_URL },
  { label: "JR Haruka จากสนามบินคันไซ →", url: HARUKA_URL },
  { label: "Klook Japan eSIM →", url: ESIM_URL },
];

const payBeforeLand: KlookTripPrepItem[] = [
  withKlookLocale(icCardsPayBeforeLand[0], LOCALE, {
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชม.)",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    why: "นั่ง Tokyo Metro และ Toei ได้ไม่จำกัดใน 24, 48 หรือ 72 ชม. ค่าโดยสารที่จ่ายด้วยบัตร IC ไม่มีเพดาน และพาสนี้ใช้กับ JR ไม่ได้ สาย Yamanote จึงยังต้องใช้บัตร IC",
  }),
  withKlookLocale(icCardsPayBeforeLand[1], LOCALE, {
    label: "ตั๋ว Keisei Skyliner",
    ctaLabel: "ดูตั๋ว Skyliner →",
    why: "ที่นั่งแบบระบุที่นั่งจากนาริตะไปอุเอโนะหรือนิปโปริ ซึ่งแตะบัตรผ่านประตูอย่างเดียวซื้อไม่ได้ และเคาน์เตอร์ Keisei ในสถานีเดียวกันขาย TOURIST PASMO",
  }),
  withKlookLocale(icCardsPayBeforeLand[2], LOCALE, {
    label: "ตั๋วไป-กลับ Narita Express (N'EX)",
    ctaLabel: "ดูตั๋วไป-กลับ N'EX →",
    why: "รถไฟ JR จากสถานีในสนามบินนาริตะที่มีเครื่องขาย Welcome Suica เป็นตั๋วแบบระบุที่นั่งเช่นกัน ต้องซื้อแยกจากค่าโดยสาร",
  }),
  withKlookLocale(icCardsPayBeforeLand[3], LOCALE, {
    label: "ตั๋วรถไฟด่วนสนามบิน JR Haruka",
    ctaLabel: "ดูตั๋ว Haruka →",
    why: "สำหรับนักเดินทางที่ลงสนามบินคันไซ: นั่ง JR Haruka ไปเกียวโตหรือโอซาก้า จากสถานีที่ห้องขายตั๋วขาย ICOCA สำหรับนักท่องเที่ยว",
  }),
  withKlookLocale(icCardsPayBeforeLand[4], LOCALE, {
    label: "Klook Japan eSIM",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "บัตรในแอป Wallet หรือ Welcome Suica Mobile เติมเงินผ่านอินเทอร์เน็ตมือถือ และแอปบอกเส้นทางก็ต้องใช้อินเทอร์เน็ตตั้งแต่ก่อนหา Wi-Fi เจอ",
  }),
];

const faqItems: FaqItem[] = [
  {
    q: "Suica, PASMO, ICOCA และ TOICA ต่างกันไหม",
    a: `ไม่ต่างในเรื่องที่ใช้ได้: ทั้ง 4 ใบอยู่ในบัตร IC 10 ประเภทที่ใช้ร่วมกันได้ตั้งแต่ 23 มี.ค. 2013 จึงจ่ายค่ารถไฟ รถไฟใต้ดิน รถบัส และร้านค้าที่มีเครื่องหมาย IC ได้ทั่วญี่ปุ่น ความต่างคือบริษัทที่ออกบัตรและพื้นที่หลัก ได้แก่ Suica (JR East โตเกียว) PASMO (รถไฟใต้ดินและรถไฟเอกชนในโตเกียว) ICOCA (JR West โอซาก้าและเกียวโต) TOICA (JR Central นาโกย่า) ราคาเริ่มต้น (PASMO ¥1,000 ส่วน ICOCA และ TOICA ¥2,000 ทั้งหมดรวมเงินมัดจำ ¥500) และบัตรสำหรับนักท่องเที่ยว: Welcome Suica และ TOURIST PASMO ไม่มีเงินมัดจำ ใช้ได้ 28 วัน และไม่คืนเงิน ส่วน TOICA ไม่มีบัตรสำหรับนักท่องเที่ยว ตรวจสอบข้อมูลเมื่อ ${TODAY}`,
  },
  {
    q: "ใช้ ICOCA ในโตเกียวได้ไหม",
    a: `ได้ ICOCA เป็นหนึ่งในบัตร IC 10 ประเภทที่ใช้ร่วมกันได้ ICOCA ที่ซื้อที่สนามบินคันไซจึงใช้กับ JR East, Tokyo Metro, Toei และรถบัสในโตเกียวได้ และ Suica หรือ PASMO ก็ใช้ในโอซาก้าและเกียวโตได้เช่นกัน ข้อจำกัดคือ การเดินทางเที่ยวเดียวข้ามจากพื้นที่บัตร IC หนึ่งไปอีกพื้นที่หนึ่งไม่ได้ โตเกียวไปโอซาก้าจึงต้องซื้อตั๋วชินคันเซ็น และบัตร ICOCA ต้องคืนที่ห้องขายตั๋ว JR West ถ้าต้องการเงิน ¥500 คืน ให้คืนบัตรก่อนออกจากคันไซ ตรวจสอบข้อมูลเมื่อ ${CHECKED} และ ICOCA เมื่อ ${TODAY}`,
  },
  {
    q: "นักท่องเที่ยวควรซื้อบัตร IC ใบไหนในปี 2026",
    a: `ถ้าใช้ iPhone ให้เพิ่ม Suica, PASMO หรือ ICOCA ในแอป Wallet ไม่ต้องมีบัตรจริงและไม่มีเงินมัดจำ ถ้าต้องการบัตรจริงและเที่ยวไม่ถึง 4 สัปดาห์ ให้ซื้อ Welcome Suica (สถานีสนามบินนาริตะและสถานีสนามบินฮาเนดะอาคาร 3 ราคา ¥1,000–¥10,000) หรือ TOURIST PASMO (นาริตะ ¥2,000 ฮาเนดะ ¥1,000–¥10,000) ไม่มีเงินมัดจำ ใช้ได้ 28 วัน และไม่คืนยอดที่เหลือ ถ้าลงที่สนามบินคันไซ หรือจะกลับมาญี่ปุ่นอีก ให้ซื้อ ICOCA ราคา ¥2,000 รวมเงินมัดจำ ¥500 ที่ขอคืนได้ PASMO PASSPORT เลิกขายแล้ว ทุกใบใช้ได้บนเครือข่ายเดียวกันทั่วประเทศ ตรวจสอบข้อมูลเมื่อ ${TODAY}`,
  },
  {
    q: "เพิ่ม Suica ใน iPhone ด้วยบัตรต่างประเทศได้ไหม",
    a: `ได้ iPhone 7 ขึ้นไปเพิ่ม Suica ใบใหม่ในแอป Wallet ได้ (เพิ่ม → บัตรโดยสาร → Suica → เพิ่มบัตรใหม่) โดยไม่มีเงินมัดจำ ¥500 และเติมเงินจากบัตรชำระเงินใน Apple Pay ส่วนแอป Welcome Suica Mobile ของ JR East สำหรับนักท่องเที่ยว (iOS 17.2 ขึ้นไป 180 วัน ไม่คืนเงิน) เติมเงิน “ผ่านบัตรเครดิตที่ลงทะเบียนไว้ใน Apple Pay” โดยไม่ต้องกรอกข้อมูลบัตรในแอป ทั้ง JR East และ Apple ไม่ได้ระบุว่ารับบัตรต่างประเทศแบรนด์ใด จึงควรพกเงินเยนสำรองไว้บ้าง เพราะ Suica แบบบัตรจริงเติมเงินได้ด้วยเงินสดเท่านั้น โทรศัพท์ Android ที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้ ตรวจสอบข้อมูลเมื่อ ${TODAY}`,
  },
  {
    q: "ขอคืนเงินมัดจำบัตร IC ได้ไหม",
    a: `ได้ สำหรับบัตร Suica, PASMO, ICOCA และ TOICA คืนบัตรที่สถานีของบริษัทที่ออกบัตร จะได้เงินมัดจำ ¥500 และยอดคงเหลือ โดยหักค่าธรรมเนียม ¥220 จากยอดคงเหลือ ตัวอย่างของ JR East คือบัตรที่มียอด ¥1,000 จะได้คืน ¥1,280 และบัตรที่ไม่มียอดเหลือก็ยังได้คืน ¥500 Suica คืนได้เฉพาะที่สถานี JR East Welcome Suica, Welcome Suica Mobile และ TOURIST PASMO ไม่มีเงินมัดจำและไม่คืนเงิน ส่วน ICOCA ในแอป Wallet ขอคืนเงินผ่านแอป Wallet ไม่ได้ ตรวจสอบข้อมูลเมื่อ ${TODAY} ค่าธรรมเนียมของ PASMO ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "บัตร IC ญี่ปุ่น" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
      {children}
    </p>
  );
}

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function KlookPicks({ items }: { items: KlookPath[] }) {
  return (
    <ul className={styles.pickList} style={{ marginTop: "1rem" }}>
      {items.map((item) => (
        <li key={item.url}>
          <span className={styles.proIcon}>▸</span>
          <span>
            <strong>{item.label}</strong> — {item.why}{" "}
            <KlookLink href={item.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}>
              {item.cta}
            </KlookLink>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Buttons({ items, marginTop }: { items: { label: string; url: string }[]; marginTop: string }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop }}>
      {items.map((b) => (
        <KlookLink key={b.url} href={b.url} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
          {b.label}
        </KlookLink>
      ))}
    </div>
  );
}

export default function ThIcCardsJapanPage({ updated }: { updated: PageUpdated }) {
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            บัตร IC สำหรับนักท่องเที่ยว: Welcome Suica, Welcome Suica Mobile, TOURIST PASMO, ICOCA, TOICA และบัตรทั่วไป ซื้อได้ที่ไหน เงินมัดจำ วันหมดอายุ และการคืนเงิน
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบข้อมูลเมื่อ ${TODAY}`, "ใช้ราคาจากผู้ให้บริการเท่านั้น", "เทียบบัตร 7 แบบ"].map((t) => (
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
            <strong>
              บัตร Suica, PASMO, ICOCA และ TOICA ใช้บนเครือข่ายเดียวกันทั่วประเทศ ทั้งรถไฟ รถไฟใต้ดิน รถบัส และร้านค้าที่มีเครื่องหมาย IC ในพื้นที่บัตร IC ทั้ง 10 แห่งที่ใช้ร่วมกันได้ นักท่องเที่ยวจึงแค่เพิ่มบัตรหนึ่งใบในแอป Wallet บน iPhone (ไม่มีเงินมัดจำ) หรือซื้อ Welcome Suica หรือ TOURIST PASMO เมื่อเดินทางถึงนาริตะหรือฮาเนดะ หรือซื้อ ICOCA ที่สนามบินคันไซ
            </strong>{" "}
            <strong>
              บัตรสำหรับนักท่องเที่ยวทั้ง 2 แบบราคา ¥1,000–¥10,000 (TOURIST PASMO ที่นาริตะ ¥2,000) ไม่มีเงินมัดจำ ใช้ได้ 28 วัน และไม่คืนเงิน ส่วน Suica, PASMO, ICOCA หรือ TOICA แบบทั่วไปมีเงินมัดจำ ¥500 ที่ได้คืนพร้อมยอดคงเหลือหักค่าธรรมเนียม ¥220 (ICOCA และ TOICA ราคา ¥2,000 รวมเงินมัดจำ)
            </strong>{" "}
            แอป Welcome Suica Mobile ของ JR East ให้ผู้ใช้ iPhone ได้ Suica ที่ใช้ได้ 180 วัน โทรศัพท์ Android ที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้ และ PASMO PASSPORT เลิกขายแล้ว ตรวจสอบข้อมูลจากเว็บไซต์ของ JR East, PASMO, JR West และ JR Central เมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            ทุกใบใช้จ่ายค่ารถไฟ รถไฟใต้ดิน และรถบัสได้ในทุกพื้นที่บัตร IC ของญี่ปุ่น รวมถึงร้านสะดวกซื้อและตู้กดเครื่องดื่มที่มีเครื่องหมาย IC กฎข้อเดียวคือ การเดินทางเที่ยวเดียวข้ามจากพื้นที่บัตร IC หนึ่งไปอีกพื้นที่หนึ่งไม่ได้ Klook ก็ขาย Suica แบบรับบัตรในญี่ปุ่นด้วย
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.75rem" }}>
            <KlookLink href={SUICA_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              ดูบัตร Suica บน Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            หน้านี้พูดถึง<strong>บัตร IC สำหรับการเดินทาง</strong> (Suica, PASMO, ICOCA) ส่วนบัตรเครดิตหรือบัตรเดบิตสำหรับร้านค้า โรงแรม และ ATM ดูที่{" "}
            <Link href="/guides/money/best-travel-card-japan" style={linkStyle}>
              คู่มือบัตรสำหรับเที่ยวญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            และเงินสดสำหรับเติมเงินที่เครื่องขายตั๋ว ดูที่{" "}
            <Link href="/guides/money/atms-in-japan" style={linkStyle}>
              ATM ในญี่ปุ่นที่รับบัตรต่างประเทศ (ภาษาอังกฤษ)
            </Link>
          </p>
        </section>

        <KlookTripPrep
          label="จ่ายก่อนเดินทาง"
          heading="นอกจากบัตร IC ควรจองอะไรก่อนเดินทาง"
          intro="บัตร IC จ่ายค่าโดยสารตามการใช้จริง ซื้อพาสรถไฟใต้ดิน ที่นั่งรถไฟด่วนสนามบิน หรืออินเทอร์เน็ตมือถือไม่ได้ ทั้งหมดนี้จองบน Klook ได้ก่อนเดินทาง เลือกรถไฟสนามบินตามสนามบินที่คุณจะไปถึง:"
          items={payBeforeLand}
          headingLevel={3}
        />
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ใบไหน</p>
                <p className={styles.verdictStatValue}>Suica, PASMO หรือ ICOCA เครือข่ายเดียวกัน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เงินมัดจำ</p>
                <p className={styles.verdictStatValue}>¥500 ขอคืนได้ (หักค่าธรรมเนียม ¥220 จากยอดคงเหลือ)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บัตรนักท่องเที่ยวไม่มีมัดจำ</p>
                <p className={styles.verdictStatValue}>Welcome Suica และ TOURIST PASMO 28 วัน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บน iPhone</p>
                <p className={styles.verdictStatValue}>Suica, PASMO, ICOCA หรือ TOICA ในแอป Wallet</p>
              </div>
            </div>
            <KlookLink href={SUICA_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              ซื้อ Suica บน Klook →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบแบบรวดเร็ว</span>
          <h2 className={styles.sectionTitle}>Suica, PASMO, ICOCA และ TOICA ต่างกันไหม</h2>
          <p className={styles.bodyText}>
            บนรถไฟไม่ต่างกัน: Suica, PASMO, ICOCA และ TOICA ผ่านประตูตรวจตั๋วได้บนเครือข่ายเดียวกันทั่วประเทศ และบัตรทั่วไปมีเงินมัดจำ ¥500 กับค่าธรรมเนียมคืนบัตร ¥220 เท่ากัน สิ่งที่ต่างคือบริษัทที่ออกบัตรและพื้นที่หลัก ราคาเริ่มต้น (PASMO ¥1,000 ส่วน ICOCA และ TOICA ¥2,000) และมีบัตรสำหรับนักท่องเที่ยวแบบไม่มีเงินมัดจำหรือไม่ Suica และ PASMO มี ICOCA มีลายสำหรับนักท่องเที่ยวที่ยังมีเงินมัดจำ ส่วน TOICA ไม่มี
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>บัตร</th>
                    <th>พื้นที่หลักและผู้ออกบัตร</th>
                    <th>บัตรสำหรับนักท่องเที่ยว</th>
                    <th>เงินมัดจำ</th>
                    <th>การคืนเงิน</th>
                    <th>iPhone / Android</th>
                  </tr>
                </thead>
                <tbody>
                  {vsRows.map((row) => (
                    <tr key={row.card} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "110px" }}>{row.card}</td>
                      <td style={{ ...cell, minWidth: "160px" }}>{row.area}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.visitor}</td>
                      <td style={{ ...cell, minWidth: "140px" }}>{row.deposit}</td>
                      <td style={{ ...cell, minWidth: "180px" }}>{row.refund}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} จาก <Src href={SOURCES.suica}>JR East Suica</Src>,{" "}
            <Src href={SOURCES.welcomeSuicaBuy}>Welcome Suica</Src>, <Src href={SOURCES.welcomeSuicaMobile}>Welcome Suica Mobile</Src>,{" "}
            <Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>, <Src href={SOURCES.icoca}>JR West ICOCA</Src>,{" "}
            <Src href={SOURCES.toicaBuy}>JR Central TOICA</Src> และ <Src href={SOURCES.toicaRefund}>การคืนบัตร TOICA</Src> ICOCA บน iPhone ตรวจสอบเมื่อ 27 พ.ย. 2026 และ PASMO บน Android ตรวจสอบเมื่อ 11 พ.ย. 2026
          </SourceNote>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>
            เทียบบัตรทุกแบบ รวมบัตรสำหรับนักท่องเที่ยว
          </h3>
          <p className={styles.bodyText}>
            ซื้อได้ที่ไหน ราคาเริ่มต้นเท่าไร หมดอายุหรือไม่ และใช้บนโทรศัพท์ได้ไหม สำหรับบัตร 8 แบบด้านล่าง พร้อมข้อความจากผู้ให้บริการและวันที่ตรวจสอบ ช่องที่ไม่มีผู้ประกาศตัวเลขจะระบุไว้ตามนั้น
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>บัตร</th>
                    <th>ผู้ออกบัตร</th>
                    <th>ซื้อที่ไหน</th>
                    <th>เงินมัดจำ</th>
                    <th>การคืนเงิน</th>
                    <th>อายุการใช้งาน</th>
                    <th>iPhone / Android</th>
                  </tr>
                </thead>
                <tbody>
                  {cardRows.map((row) => (
                    <tr key={row.card + row.sub} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>
                        {row.card}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{row.sub}</span>
                      </td>
                      <td style={{ ...cell, minWidth: "120px" }}>{row.issuer}</td>
                      <td style={{ ...cell, minWidth: "220px" }}>{row.buy}</td>
                      <td style={cell}>{row.deposit}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.refund}</td>
                      <td style={cell}>{row.valid}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} แหล่งข้อมูล: <Src href={SOURCES.suica}>JR East Suica</Src>,{" "}
            <Src href={SOURCES.welcomeSuicaBuy}>JR East Welcome Suica</Src>, <Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>,{" "}
            <Src href={SOURCES.pasmoVisitors}>PASMO สำหรับนักท่องเที่ยว</Src>, <Src href={SOURCES.icoca}>JR West ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaApplePay}>ICOCA บน Apple Pay</Src>, <Src href={SOURCES.toicaBuy}>การซื้อ TOICA ของ JR Central</Src>,{" "}
            <Src href={SOURCES.toicaRefund}>การคืนบัตร TOICA</Src> และ <Src href={SOURCES.toicaIos}>TOICA บน iPhone</Src> ราคาบัตรและค่าธรรมเนียม ¥220 ของ PASMO และการคืนบัตร ICOCA ตรวจสอบเมื่อ {CHECKED} ส่วน Welcome Suica Mobile ตรวจสอบจากหน้า App Store ของ East Japan Railway Company เมื่อ {RECHECKED} Suica และ PASMO แบบทั่วไปกลับมาขายเมื่อ 1 มี.ค. 2025 หลังหยุดขายในปี 2023 เพราะขาดแคลนชิป
          </SourceNote>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>ขั้นต่อไป</span>
          <h2 className={styles.sectionTitle}>ก่อนแตะบัตรครั้งแรก: เดินทางจากสนามบินและรถไฟใต้ดิน</h2>
          <p className={styles.bodyText}>
            บัตร IC จ่ายตามการใช้จริง ด้านล่างคือเส้นทางที่ควรซื้อเป็นตั๋วแทน และที่พักใกล้สายที่คุณจะแตะบัตรบ่อยที่สุด
          </p>
          <div className={styles.sameDayGrid}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินนาริตะ → โตเกียว</span>
              <span className={styles.sameDayTitle}>{"ตั๋ว Keisei Skyliner"}</span>
              <span className={styles.sameDayWhy}>ที่นั่งแบบระบุที่นั่งจากนาริตะไปอุเอโนะ จองก่อนเดินทาง แล้วใช้บัตร IC เดินทางในเมือง</span>
              <span className={styles.sameDayCta}>ดู Skyliner →</span>
            </KlookLink>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>พาสรถไฟใต้ดินโตเกียว</span>
              <span className={styles.sameDayTitle}>{"Tokyo Subway Ticket (24 / 48 / 72 ชม.)"}</span>
              <span className={styles.sameDayWhy}>นั่ง Tokyo Metro และ Toei ได้ไม่จำกัดใน 24, 48 หรือ 72 ชม. ถูกกว่าแตะบัตร IC ถ้านั่งหลายเที่ยวต่อวัน</span>
              <span className={styles.sameDayCta}>ดู Tokyo Subway Ticket →</span>
            </KlookLink>
            <KlookLink href={HANEDA_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินฮาเนดะ → โตเกียว</span>
              <span className={styles.sameDayTitle}>{"รถบัสลีมูซีนสนามบินฮาเนดะ"}</span>
              <span className={styles.sameDayWhy}>รถบัสจากอาคารผู้โดยสารของฮาเนดะไปชินจูกุ อิเคบุคุโระ ดิสนีย์รีสอร์ต และจุดจอดตามโรงแรม ไม่ต้องเปลี่ยนขบวนพร้อมกระเป๋า</span>
              <span className={styles.sameDayCta}>ดูรถบัสฮาเนดะ →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.shinjuku, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>ที่พักในโตเกียว</span>
              <span className={styles.sameDayTitle}>{"โรงแรมย่านชินจูกุ"}</span>
              <span className={styles.sameDayWhy}>JR, Tokyo Metro, Toei และรถไฟเอกชนมาบรรจบกันที่ชินจูกุ วันส่วนใหญ่ที่ใช้บัตร IC จึงออกเดินทางได้โดยไม่ต้องเปลี่ยนขบวน</span>
              <span className={styles.sameDayCta}>ดูโรงแรมบน Klook →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            ลิงก์ด้านบนไปที่ Klook เราได้รับค่าคอมมิชชันจาก Klook โดยคุณไม่ต้องจ่ายเพิ่ม ราคาและที่ว่างขึ้นอยู่กับ Klook โปรดเลือกวันเดินทางในหน้าจองเพื่อตรวจสอบ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>คำตอบสั้น ๆ</span>
          <h2 className={styles.sectionTitle}>บัตร IC ในญี่ปุ่นคืออะไร</h2>
          <p className={styles.bodyText}>
            คือบัตรสมาร์ทการ์ดแบบเติมเงินที่ใช้แตะจ่ายค่าโดยสาร และใช้เป็นเงินอิเล็กทรอนิกส์ได้ด้วย เติมเงินสดเข้าบัตร แตะบัตรที่เครื่องอ่านตอนเข้าและออกประตูตรวจตั๋ว ระบบจะหักค่าโดยสารเอง ไม่ต้องอ่านตารางค่าโดยสาร ไม่ต้องซื้อตั๋ว และไม่ต้องหาเหรียญ
          </p>
          <p className={styles.bodyText}>
            สิ่งที่สำคัญกว่าคำจำกัดความคือ แทบไม่ต้องเลือกเครือข่ายเลย บัตร 10 ประเภท ได้แก่ Kitaca, PASMO, Suica, TOICA, manaca, ICOCA, PiTaPa, SUGOCA, nimoca และ Hayakaken ใช้ร่วมกันได้ตั้งแต่ 23 มี.ค. 2013 Suica ที่ซื้อที่นาริตะจึงผ่านประตูที่ฟุกุโอกะได้ และ ICOCA ที่ซื้อที่สนามบินคันไซก็ผ่านประตูที่โตเกียวได้ สิ่งที่ต้องเลือกคือ<em>ประเภทบัตร</em>: บัตรที่มีเงินมัดจำ ¥500 ซึ่งคืนได้ บัตรนักท่องเที่ยว 28 วันที่คืนไม่ได้ หรือบัตรที่อยู่ในโทรศัพท์เท่านั้น
          </p>
          <p className={styles.bodyText}>
            นอกประตูตรวจตั๋ว บัตรใช้จ่ายได้ที่ร้านที่มีเครื่องหมาย IC 7-Eleven ระบุเงินอิเล็กทรอนิกส์ในบัตร IC คู่กับบัตรเครดิตและการจ่ายด้วยการสแกน ตู้ multi-money ของ Coca-Cola ระบุบัตรทั้ง 10 ประเภท และ km Taxi ในโตเกียวก็ระบุบัตร IC 10 แบรนด์ แต่ Coca-Cola ระบุชัดว่าแต่ละเครื่องรับบัตรต่างกัน บัตรเครดิตใช้แทนได้ที่ไหนและที่ไหนใช้ไม่ได้ ดูได้ในคู่มือ{" "}
            <Link href="/guides/money/contactless-payment-japan" style={linkStyle}>
              การแตะบัตรจ่ายเงินในญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            แยกตามสถานที่
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>นักท่องเที่ยวควรซื้อบัตร IC ใบไหนในปี 2026</h2>
          <p className={styles.bodyText}>
            ถ้าใช้ iPhone ให้ใช้ Suica, PASMO หรือ ICOCA ในแอป Wallet (ไม่มีเงินมัดจำ) ถ้าไม่ใช้ ให้ซื้อ Welcome Suica หรือ TOURIST PASMO สำหรับการเที่ยวครั้งเดียวผ่านนาริตะหรือฮาเนดะ หรือซื้อ ICOCA ราคา ¥2,000 รวมเงินมัดจำ ¥500 ถ้าเข้าทางสนามบินคันไซหรือจะกลับมาอีก ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            เลือกก่อนว่าจะใช้บัตรที่หมดอายุหรือบัตรที่คืนได้ ถ้าอยู่โตเกียวไม่ถึง 4 สัปดาห์และไม่มีแผนกลับมา: ใช้ <strong>Welcome Suica</strong> หรือ <strong>TOURIST PASMO</strong> ที่ไม่มีเงินมัดจำ (28 วัน ไม่คืนเงิน) หรือแอป <strong>Welcome Suica Mobile</strong> บน iPhone (180 วัน) ถ้าเข้าทางคันไซ อยู่นานกว่านั้น หรือจะกลับมาอีก: ใช้ <strong>ICOCA</strong>, <strong>Suica</strong> หรือ <strong>PASMO</strong> ที่มีเงินมัดจำ ¥500 ซึ่งยอดเงินไม่หมดอายุ ระหว่าง Suica กับ PASMO ซื้อใบที่เครื่องขายตั๋วตรงหน้าขายได้เลย
          </p>
          <p className={styles.bodyText}>
            ตามเงื่อนไขของผู้ให้บริการ ทั้งสองใบเป็นบัตรแบบเดียวกัน: มีเงินมัดจำ ¥500 อยู่ในราคา หักค่าธรรมเนียม ¥220 จากยอดคงเหลือเมื่อคืนบัตรโดยยังคืน ¥500 ให้เสมอ ยอดสูงสุด ¥20,000 และใช้ได้ทั่วประเทศเหมือนกัน PASMO ตั้งราคาบัตรใหม่ ¥1,000 รวมเงินมัดจำ และ Suica ก็ขายแบบเดียวกันที่เครื่องของ JR East
          </p>
          <p className={styles.bodyText}>
            ความต่างจริง ๆ อยู่ที่ว่าคุณอยู่ที่ไหน <strong>Suica</strong> ขายที่เครื่องขายตั๋ว JR East ในพื้นที่ Suica ถ้ามาถึงด้วยสาย JR ก็จะได้ Suica <strong>PASMO</strong> ขายโดยผู้ให้บริการในคณะกรรมการ PASMO ได้แก่ Tokyo Metro, Toei รถไฟเอกชน และบริษัทรถบัส ซึ่งจุดขายต่างกันตามผู้ให้บริการ เว็บไซต์ของ PASMO จึงแนะนำให้ดูหน้าของผู้ให้บริการแต่ละราย <strong>ICOCA</strong> เป็นบัตรของ JR West และเป็นใบที่ JR West แนะนำให้นักเดินทางที่ลงสนามบินคันไซ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สิ่งที่เปลี่ยนไป</span>
          <h2 className={styles.sectionTitle}>ญี่ปุ่นมีบัตร IC ใหม่ไหม</h2>
          <p className={styles.bodyText}>
            มี คือ <strong>TOURIST PASMO</strong> ที่มาแทน PASMO PASSPORT ราคา ¥2,000 ที่ Skyliner &amp; Keisei Information Center ในสถานีอาคาร 1 และอาคาร 2 ของนาริตะ และ ¥1,000 ถึง ¥10,000 จากเครื่องขายตั๋ว Keikyu ที่ฮาเนดะ ไม่มีเงินมัดจำ ใช้ได้ 28 วัน และไม่คืนเงิน PASMO แจ้งว่ายกเลิกข้อกำหนดของ PASMO PASSPORT ตั้งแต่ 4 ต.ค. 2024 และประกาศบัตรใหม่ในประกาศวันที่ 17 เม.ย. 2026 ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            มีการเปลี่ยนแปลงเรื่องโทรศัพท์ที่สำคัญไม่แพ้กันอีก 2 เรื่อง แอป <strong>Welcome Suica Mobile</strong> ของ JR East ออก Suica บน iPhone ที่ใช้ได้ 180 วันโดยไม่มีเงินมัดจำ (ตรวจสอบเมื่อ {RECHECKED}) และตั้งแต่ 17 มี.ค. 2026 ใส่ <strong>TOICA</strong> ใน iPhone หรือ Android ได้ โดย JR West ออกให้ในชื่อ &ldquo;ICOCA (TOICA model)&rdquo; (JR Central ตรวจสอบเมื่อ {TODAY}) และบัตรทั่วไปกลับมาขายแล้ว: Suica และ PASMO แบบไม่ลงทะเบียนหยุดขายในเดือน มิ.ย. 2023 และแบบลงทะเบียนหยุดขายในเดือน ก.ค. 2023 เพราะขาดแคลนเซมิคอนดักเตอร์ แบบลงทะเบียนกลับมาขายเมื่อ 1 ก.ย. 2024 และแบบไม่ลงทะเบียนเมื่อ 1 มี.ค. 2025 ตอนนี้จึงซื้อที่สถานีได้ทันที
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>นอกโตเกียว</span>
          <h2 className={styles.sectionTitle}>ใช้ ICOCA ในโตเกียวได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ ICOCA, Suica, PASMO และ TOICA เป็น 4 ใน 10 ประเภทบัตรของระบบใช้ร่วมกันที่เริ่มเมื่อ 23 มี.ค. 2013 ICOCA ที่ซื้อที่สนามบินคันไซจึงใช้กับ JR East, Tokyo Metro, Toei และรถบัสในโตเกียวได้ และ Suica ที่ซื้อที่นาริตะก็ใช้กับ Osaka Metro รถไฟใต้ดินเกียวโต รถบัสเมืองเกียวโต และ JR West ได้เช่นกัน ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            มีข้อจำกัด 2 ข้อ การเดินทางเที่ยวเดียวข้ามจากพื้นที่บัตร IC หนึ่งไปอีกพื้นที่หนึ่งไม่ได้ โตเกียวไปโอซาก้าจึงต้องซื้อตั๋วชินคันเซ็น และต้องคืนบัตรกับผู้ออกบัตรเพื่อรับเงินมัดจำ ¥500: ICOCA คืนที่ห้องขายตั๋ว JR West ส่วน Suica คืนได้เฉพาะที่สถานี JR East ถ้าต้องการเงินมัดจำคืน ให้คืน ICOCA ก่อนออกจากคันไซ หรือเก็บไว้ใช้ทริปหน้า ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            ในเกียวโต บัตร IC มักถูกกว่า: รถบัสเมืองเที่ยวละ ¥230 และ Subway &amp; Bus 1-Day Pass ราคา ¥1,100 พาสจึงเริ่มคุ้มเมื่อนั่งเที่ยวที่ 5{" "}
            <Link href="/guides/transport/kyoto-subway-bus-pass" style={linkStyle}>
              คู่มือพาสรถไฟใต้ดินและรถบัสเกียวโต (ภาษาอังกฤษ)
            </Link>{" "}
            คำนวณวันเที่ยววัดไว้ และสำหรับโอซาก้า{" "}
            <Link href="/th/guides/transport/osaka-metro-pass" style={linkStyle}>
              คู่มือตั๋วรถไฟใต้ดินโอซาก้า 1 วัน
            </Link>{" "}
            คำนวณแบบเดียวกันที่ค่าโดยสาร ¥240
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ICOCA vs TOICA</span>
          <h2 className={styles.sectionTitle}>ICOCA กับ TOICA ต่างกันอย่างไร</h2>
          <p className={styles.bodyText}>
            ต่างกันแค่ผู้ออกบัตรและพื้นที่หลัก: ICOCA เป็นบัตรของ JR West (โอซาก้า เกียวโต สนามบินคันไซ) และ TOICA เป็นของ JR Central (นาโกย่า ชิซึโอกะ) ทั้งคู่ราคา ¥2,000 รวมเงินมัดจำ ¥500 และใช้ได้ในทุกพื้นที่บัตร IC ของญี่ปุ่น ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            เงื่อนไขแทบจะเหมือนกันทุกข้อ JR Central ขาย TOICA แบบเดียวราคา ¥2,000 ในจำนวนนี้ ¥500 เป็นเงินมัดจำ จึงมียอดในบัตร ¥1,500 ส่วน JR West ขาย ICOCA ลายสำหรับนักท่องเที่ยวที่ห้องขายตั๋วสถานีสนามบินคันไซราคา ¥2,000 รวม ¥500 ให้ผู้ถือพาสปอร์ตที่ไม่ใช่ญี่ปุ่นคนละ 1 ใบ การคืน TOICA คือยอดคงเหลือหัก ¥220 บวกเงินมัดจำ ¥500 (ถ้าเหลือ ¥220 หรือน้อยกว่าได้คืนแค่ ¥500) สูตรเดียวกับ ICOCA บนโทรศัพท์ทั้งสองใบรวมเป็นแบบเดียวกันแล้ว: ตั้งแต่ 17 มี.ค. 2026 TOICA ที่เพิ่มในแอป Wallet หรือออกในแอป Mobile ICOCA จะเป็น &ldquo;ICOCA (TOICA model)&rdquo; ที่ JR West ดูแล และ ICOCA ในแอป Wallet ขอคืนเงินผ่านแอป Wallet ไม่ได้ ซื้อใบที่สนามบินหรือสถานีตรงหน้าขาย: ลงที่คันไซซื้อ ICOCA เริ่มที่นาโกย่าซื้อ TOICA
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} จาก <Src href={SOURCES.icoca}>JR West ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaApplePay}>ICOCA บน Apple Pay</Src>, <Src href={SOURCES.toicaBuy}>การซื้อ TOICA ของ JR Central</Src>,{" "}
            <Src href={SOURCES.toicaRefund}>การคืนบัตร TOICA</Src>, <Src href={SOURCES.toicaIos}>TOICA บน iPhone</Src>
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>โทรศัพท์</span>
          <h2 className={styles.sectionTitle}>เพิ่ม Suica ใน iPhone ด้วยบัตรต่างประเทศได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้: iPhone 7 ขึ้นไปเพิ่ม Suica ใบใหม่ในแอป Wallet ได้โดยไม่มีเงินมัดจำ ¥500 และเติมเงินจากบัตรชำระเงินใน Apple Pay ส่วนแอป Welcome Suica Mobile ของ JR East (iOS 17.2 ขึ้นไป 180 วัน ไม่คืนเงิน) เติมเงิน &ldquo;ผ่านบัตรเครดิตที่ลงทะเบียนไว้ใน Apple Pay&rdquo; ทั้ง JR East และ Apple ไม่ได้ระบุว่ารับบัตรต่างประเทศแบรนด์ใด จึงควรพกเงินเยนสำรองไว้บ้าง เพราะ Suica แบบบัตรจริงเติมเงินได้ด้วยเงินสดเท่านั้น ส่วนโทรศัพท์ Android ที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้: PASMO ระบุว่าเครื่องแบบนี้ใช้กับ Mobile PASMO ไม่ได้ และ Welcome Suica Mobile ใช้ได้เฉพาะ iPhone ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} จาก <Src href={SOURCES.welcomeSuicaMobile}>JR East Welcome Suica Mobile</Src>,{" "}
            <Src href={SOURCES.welcomeSuicaMobileApp}>Welcome Suica Mobile บน App Store</Src>,{" "}
            <Src href={SOURCES.suica}>JR East Suica (เติมเงินด้วยเงินสดเท่านั้น)</Src>, <Src href={SOURCES.pasmoVisitors}>PASMO สำหรับนักท่องเที่ยว</Src>
          </p>
          <p className={styles.bodyText}>
            บน iPhone สร้างบัตรใบใหม่ในแอป Wallet ได้โดยไม่ต้องมีบัตรจริง ขั้นตอนของ Apple คือ เพิ่ม → บัตรโดยสาร → เลือก <strong>Suica, PASMO, ICOCA หรือ TOICA</strong> → เพิ่มบัตรใหม่ → เลือกจำนวนเงิน ไม่มีเงินมัดจำ ¥500 เพราะไม่มีบัตรให้คืน และโหมดด่วน (Express Mode) ที่ให้ผ่านประตูตรวจตั๋วได้โดยไม่ต้องปลดล็อกโทรศัพท์จะเปิดอัตโนมัติกับบัตรโดยสารใบแรก ครั้งละ 1 ใบ ถ้าใช้ Android ให้ตรวจสอบก่อนเดินทาง ไม่ใช่หลังเดินทางถึง: PASMO ระบุว่าเครื่องที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้ และ Welcome Suica Mobile ใช้ได้เฉพาะ iPhone จนกว่าเวอร์ชันสำหรับ Samsung Galaxy ที่ JR East วางแผนไว้ในครึ่งแรกของปี 2027 จะออก ตรวจสอบข้อมูลเมื่อ {RECHECKED}
          </p>
          <p className={styles.bodyText}>
            แอปยังช่วยเลี่ยงกฎเติมเงินด้วยเงินสดเท่านั้นของบัตรจริง: Suica บนโทรศัพท์เติมเงินจากบัตรชำระเงินในแอป Wallet ถ้าบัตรนั้นเป็นบัตร Wise{" "}
            <Link href="/guides/money/wise-card-japan" style={linkStyle}>
              คู่มือใช้บัตร Wise ในญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            อธิบายค่าธรรมเนียมแลกเงินและวงเงินถอน ATM ฟรีที่ใช้กับบัตรนี้
          </p>
          <div className={styles.whoForGrid}>
            {mobileSections.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ใช้คู่กับพาส</span>
          <h2 className={styles.sectionTitle}>มี JR Pass แล้วยังต้องมีบัตร IC ไหม</h2>
          <p className={styles.bodyText}>
            ต้องมี JAPAN RAIL PASS ใช้ได้กับ JR เท่านั้น Tokyo Metro, Toei Subway รถไฟเอกชนทุกสาย และรถบัสในเมืองเกือบทั้งหมดจึงใช้พาสไม่ได้ รวมถึงร้านสะดวกซื้อ ตู้กดเครื่องดื่ม และแท็กซี่ ในวันเที่ยวโตเกียว การเดินทางส่วนใหญ่เป็นแบบนี้ และใช้พาสจ่ายไม่ได้เลย
          </p>
          <p className={styles.bodyText}>
            ตัวเลขต่างกันมากจนตัดสินใจได้ง่าย พาสทั่วประเทศแบบ Ordinary 7 วันราคา ¥50,000 เมื่อซื้อออนไลน์ หรือ ¥53,000 ถ้าซื้อเป็น Exchange Order จากตัวแทนในต่างประเทศ (ตรวจสอบเมื่อ {PASS_CHECKED}) ส่วนบัตร IC ที่ใช้คู่กันมีแค่เงินมัดจำ ¥500 ที่ได้คืน{" "}
            <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>
              คู่มือ JR Pass (ภาษาอังกฤษ)
            </Link>{" "}
            เทียบราคาพาสกับเส้นทางที่คุณจะนั่งจริง
          </p>
          <KlookPicks items={jrPassPaths} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>คำนวณ</span>
          <h2 className={styles.sectionTitle}>บัตร IC กับพาสรถไฟใต้ดิน แบบไหนถูกกว่า</h2>
          <p className={styles.bodyText}>
            วันส่วนใหญ่บัตร IC ถูกกว่า และข้อยกเว้นก็ชัดเจน ค่าโดยสาร IC ผู้ใหญ่ของ Tokyo Metro อยู่ระหว่าง ¥178 สำหรับ 1–6 กม. ถึง ¥324 สำหรับ 28–40 กม. การนั่งระยะสั้น 3–4 เที่ยวจึงประมาณ ¥550–¥700 ด้วยบัตร IC พาสจะเริ่มคุ้มเมื่อนั่งประมาณ 5–6 เที่ยวต่อวันสำหรับบัตร 24 ชม. ราคา ¥1,000 และประมาณ 4 เที่ยวต่อวันสำหรับบัตร 72 ชม. ราคา ¥2,000 ใช้ทั้งสองอย่าง: พาสในวันที่นั่งรถไฟใต้ดินมาก และบัตร IC สำหรับ JR รถบัส และอย่างอื่น
          </p>
          <Buttons items={passOrCardButtons} marginTop="0.75rem" />
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>ค่าเดินทางต่อวันด้วยบัตร IC เทียบกับพาส</h3>
          <div className={styles.tableWrap} style={{ marginTop: "0.75rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>แผนการเดินทาง</th>
                    <th>บัตร IC</th>
                    <th>พาส</th>
                    <th>ถูกกว่า</th>
                  </tr>
                </thead>
                <tbody>
                  {dayRows.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ minWidth: "200px" }}>{row.day}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "160px" }}>{row.ic}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "180px" }}>{row.pass}</td>
                      <td style={{ ...cell, fontSize: "0.84rem" }}>{row.winner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            ค่าโดยสารโตเกียวตรวจสอบเมื่อ {CHECKED} โอซาก้าเมื่อ {OSAKA_CHECKED} ค่าโดยสารเกียวโตจากคู่มือพาสเกียวโตของเรา การคำนวณใช้ช่วงค่าโดยสารที่สั้นที่สุด ถ้านั่งไกลขึ้น พาสจะยิ่งคุ้มกว่าในทุกแผนการเดินทาง
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>พาสแต่ละแบบเทียบกับการแตะบัตร</h3>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ตัวเลือก</th>
                    <th>ราคา</th>
                    <th>เริ่มคุ้มเมื่อ</th>
                    <th>ใช้กับอะไรได้</th>
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.option}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "180px" }}>{row.price}</td>
                      <td style={{ ...cell, fontSize: "0.84rem" }}>{row.breakeven}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "200px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Buttons items={costButtons} marginTop="1rem" />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            มี 2 เรื่องที่ดูจากราคาอย่างเดียวไม่เห็น Tokyo Subway Ticket ใช้กับ Tokyo Metro และ Toei ได้ แต่<strong>ใช้กับ JR ไม่ได้</strong> จึงนั่งสาย Yamanote ไม่ได้และยังต้องมีบัตร IC และขายให้นักท่องเที่ยวต่างชาติและนักท่องเที่ยวญี่ปุ่นที่มาจากนอกเขตโตเกียวเท่านั้น โดยตรวจพาสปอร์ตถ้าซื้อในญี่ปุ่น{" "}
            <Link href="/th/guides/attractions/tokyo-subway-ticket" style={linkStyle}>
              คู่มือ Tokyo Subway Ticket
            </Link>{" "}
            และ{" "}
            <Link href="/th/guides/transport/osaka-metro-pass" style={linkStyle}>
              คู่มือตั๋วรถไฟใต้ดินโอซาก้า 1 วัน
            </Link>{" "}
            คำนวณความคุ้มไว้ครบ{" "}
            <Link href="/guides/transport/tokyo-transportation" style={linkStyle}>
              คู่มือการเดินทางในโตเกียว (ภาษาอังกฤษ)
            </Link>{" "}
            คำนวณค่าเดินทางหนึ่งวันด้วย Tokyo Metro, Toei และ JR บนบัตร IC และบอกว่าเมื่อไรควรนั่งรถบัสหรือแท็กซี่ ส่วน{" "}
            <Link href="/guides/transport" style={linkStyle}>
              คู่มือการเดินทางในญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            เทียบราคาพาสรถไฟและรถไฟสนามบินที่บัตร IC ใช้แทนไม่ได้
          </p>
          <KlookPicks items={passPaths} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            ค่าโดยสาร Tokyo Metro และราคา Tokyo Subway Ticket ตรวจสอบข้อมูลจาก tokyometro.jp เมื่อ {CHECKED} ตัวเลขของโอซาก้าตรวจสอบข้อมูลจาก subway.osakametro.co.jp และ osp.osaka-info.jp เมื่อ {OSAKA_CHECKED} เราไม่ระบุราคาของ Klook เพราะเปลี่ยนตามวันที่ โปรดดูในหน้าจอง
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เมื่อเดินทางถึง</span>
          <h2 className={styles.sectionTitle}>ซื้อบัตร IC ที่สนามบินได้ที่ไหน</h2>
          <p className={styles.bodyText}>
            <strong>นาริตะและฮาเนดะ</strong> JR East ขาย Welcome Suica จากเครื่องขายเฉพาะที่สถานีสนามบินนาริตะอาคาร 1 สถานีสนามบินนาริตะอาคาร 2 และ 3 และสถานีสนามบินฮาเนดะอาคาร 3 และขายที่เคาน์เตอร์ของ JR EAST Travel Service Center ที่นั่น และที่โตเกียว ชิบุยะ ชินจูกุ อิเคบุคุโระ อุเอโนะ โยโกฮาม่า เซนได รวมถึง JAPAN RAIL CAFÉ TOKYO และ TAKANAWA GATEWAY Travel Service Center ฝั่ง PASMO ขาย TOURIST PASMO ราคา ¥2,000 ที่ SKYLINER &amp; KEISEI INFORMATION CENTER ในสถานีอาคาร 1 และอาคาร 2 ของนาริตะ และ ¥1,000 ถึง ¥10,000 จากเครื่องขายตั๋ว Keikyu ที่ฮาเนดะอาคาร 1 และ 2 และอาคาร 3 ซึ่งรับบัตรเครดิต (ตรวจสอบเมื่อ {RECHECKED}) ทั้งสองแบบไม่มีเงินมัดจำและไม่คืนยอดที่เหลือ
          </p>
          <p className={styles.bodyText}>
            <strong>คันไซ</strong> JR West แนะนำให้นักเดินทางไปที่ห้องขายตั๋ว JR (Midori-no-madoguchi) ที่สถานีสนามบินคันไซ ICOCA ใบใหม่ราคา ¥2,000 รวมเงินมัดจำ ¥500 มียอดในบัตร ¥1,500 เป็นสนามบินเดียวในสามแห่งที่บัตรที่ซื้อเป็นบัตรมีเงินมัดจำ ไม่ใช่บัตรที่หมดอายุ
          </p>
          <p className={styles.bodyText}>
            สิ่งที่บัตร IC ซื้อให้ไม่ได้คือรถไฟสนามบิน รถด่วนทุกขบวนด้านล่างขายที่นั่งแบบระบุที่นั่งแยกจากค่าโดยสาร การแตะบัตรผ่านประตูจึงไม่ได้ที่นั่ง จึงควรเตรียมไว้ก่อนเดินทางถึง ดูประกอบกับ{" "}
            <Link href="/guides/transport/tokyo-airport-transfer" style={linkStyle}>
              การเทียบการเดินทางจากสนามบินโตเกียว (ภาษาอังกฤษ)
            </Link>{" "}
            และ{" "}
            <Link href="/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>
              Haruka กับ Rapi:t (ภาษาอังกฤษ)
            </Link>{" "}
            สำหรับคันไซ
          </p>
          <KlookPicks items={airportPaths} />
        </section>

        <BookingEsimCard lead="ต้องใช้อินเทอร์เน็ตมือถือเพื่อดูแผนที่และเติมเงินบัตร IC ระหว่างเดินทาง" />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>ขั้นตอนการซื้อบัตร IC</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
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

        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>ใช้ได้ที่ไหน</span>
          <h2 className={styles.sectionTitle}>ใช้บัตร IC ได้ที่ไหนบ้าง</h2>
          <p className={styles.bodyText}>
            รถไฟ รถไฟใต้ดิน และรถบัสในทุกพื้นที่บัตร IC ของญี่ปุ่น รวมถึงร้านสะดวกซื้อ ตู้กดเครื่องดื่ม และล็อกเกอร์หยอดเหรียญที่มีเครื่องหมาย IC JR East ระบุว่า Welcome Suica ใช้ได้กับรถไฟ รถบัส ร้านค้า และตู้กดเครื่องดื่มทั่วประเทศที่มีโลโก้ระบบใช้ร่วมกัน ยกเว้นร้านค้าในพื้นที่ PiTaPa
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>สถานที่</th>
                    <th>บัตร IC</th>
                    <th>รายละเอียด</th>
                  </tr>
                </thead>
                <tbody>
                  {whereRows.map((row, i) => (
                    <tr key={row.place} style={i === 0 ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{row.place}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "120px" }}>{row.works}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "260px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.pickGrid} style={{ marginTop: "1rem", gridTemplateColumns: "1fr" }}>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>ใช้ไม่ได้กับ</p>
              <ul className={styles.pickList}>
                {doesNotWork.map((item) => (
                  <li key={item}>
                    <span className={styles.conIcon}>✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <SourceNote>
            กฎเรื่องเครือข่าย รถบัส ล็อกเกอร์ และพื้นที่ ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} จาก{" "}
            <Src href={SOURCES.welcomeSuica}>JR East Welcome Suica</Src>, <Src href={SOURCES.suica}>JR East Suica</Src>,{" "}
            <Src href={SOURCES.pasmoVisitors}>PASMO สำหรับนักท่องเที่ยว</Src> และ <Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src> (ยอดสูงสุดเมื่อเติมเงินบนรถบัส ¥10,001) ส่วนร้านค้า ตู้กดเครื่องดื่ม และแท็กซี่ มาจากรายชื่อที่ตรวจสอบไว้สำหรับ{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={linkStyle}>
              คู่มือเงินสดหรือบัตร (ภาษาอังกฤษ)
            </Link>{" "}
            เมื่อ 27 ต.ค. 2026
          </SourceNote>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>บัตร IC vs บัตรเครดิต</span>
          <h2 className={styles.sectionTitle}>บัตร Visa แตะจ่ายได้แล้ว ยังต้องมีบัตร IC ไหม</h2>
          <p className={styles.bodyText}>
            ต้องมี อย่างน้อยในโตเกียว ตอนนี้บัตร Visa แบบไร้สัมผัสแตะผ่านประตูของ Tokyo Metro, Toei และรถไฟในคันโตอีก 9 ราย (54 สาย 729 สถานี ตั้งแต่ 25 มี.ค. 2026) รวมถึง Osaka Metro, Nankai และรถไฟใต้ดินเมืองฟุกุโอกะได้ แต่ JR East ไม่อยู่ในรายชื่อทางการทั้งสองรายการ สาย Yamanote และ Narita Express จึงยังต้องใช้บัตร IC หรือตั๋ว การจ่ายเงินในร้านค้า ร้านอาหาร และโรงแรม ดูที่{" "}
            <Link href="/guides/money/contactless-payment-japan" style={linkStyle}>
              คู่มือการแตะบัตรจ่ายเงิน (ภาษาอังกฤษ)
            </Link>{" "}
            ตารางนี้พูดถึงประตูตรวจตั๋วเท่านั้น
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>สถานที่</th>
                    <th>บัตร IC (Suica, PASMO, ICOCA)</th>
                    <th>แตะบัตร Visa แบบไร้สัมผัส</th>
                    <th>หมายเหตุ</th>
                  </tr>
                </thead>
                <tbody>
                  {tapRows.map((row) => (
                    <tr key={row.where} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.where}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "140px" }}>{row.ic}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "220px" }}>{row.visa}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "180px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} จาก <Src href={SOURCES.tokyoMetroTap}>Tokyo Metro: การแตะบัตรขึ้นรถของผู้ให้บริการ 11 รายในคันโต</Src>{" "}
            และ <Src href={SOURCES.stera}>รายชื่อผู้ให้บริการ stera transit</Src> ของ Sumitomo Mitsui Card (237 โครงการที่ประกาศแล้วใน 46 จังหวัด ณ สิ้นเดือน ต.ค. 2026) ข้อมูลของ Osaka Metro, Nankai และฟุกุโอกะเป็นตัวเลขของผู้ให้บริการในคู่มือการแตะบัตรจ่ายเงินของเรา ตรวจสอบเมื่อ 12 พ.ย. 2026
          </SourceNote>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ก่อนออกจากญี่ปุ่น</span>
          <h2 className={styles.sectionTitle}>ขอคืนเงินมัดจำบัตร IC ได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้สำหรับบัตร Suica, PASMO, ICOCA หรือ TOICA ได้คืน ¥500 บวกยอดคงเหลือหัก ¥220 ส่วน Welcome Suica และ TOURIST PASMO ไม่ได้ เพราะไม่มีเงินมัดจำและไม่คืนเงิน ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            คืน Suica ที่ห้องขายตั๋ว JR East คืน ICOCA ที่ห้องขายตั๋ว JR West (Midori-no-madoguchi) ในพื้นที่ ICOCA หรือคืน PASMO ที่เคาน์เตอร์ของผู้ให้บริการ PASMO จะได้เงินมัดจำ ¥500 และยอดเงินในบัตร โดยหักค่าธรรมเนียม ¥220 จากยอดคงเหลือ JR East ระบุชัดว่าคืน ¥500 ให้ไม่ว่ายอดคงเหลือจะพอจ่ายค่าธรรมเนียมหรือไม่: ยอด ¥1,000 ได้คืน ¥1,280 ยอด ¥100 ได้คืน ¥500 และบัตรที่ไม่มียอดเหลือก็ยังได้คืน ¥500 Suica ของ JR East คืนได้เฉพาะที่สถานี JR East และ TOICA คืนที่เคาน์เตอร์ TOICA ด้วยเงื่อนไขเดียวกัน (ยอดคงเหลือหัก ¥220 บวก ¥500) ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            Welcome Suica, Welcome Suica Mobile และ TOURIST PASMO ไม่มีอะไรให้คืน เพราะไม่ได้เก็บเงินมัดจำ และไม่คืนยอดที่เหลือ บัตรจริงทั้ง 2 แบบหมดอายุ 28 วันหลังซื้อ (แอป 180 วัน) เงินที่เติมในวันที่ 27 จึงควรเป็นเงินที่ตั้งใจจะใช้ให้หมด แลกกับการไม่ต้องต่อคิวที่เคาน์เตอร์คืนเงินในเช้าวันสุดท้าย
          </p>
          <p className={styles.bodyText}>
            ถ้าคิดว่าจะกลับมาอีก การเก็บบัตรที่มีเงินมัดจำไว้มักดีกว่า เพราะยอดเงินไม่หมดอายุ แต่ JR East จะทำให้ Suica ที่ไม่ได้ใช้ 10 ปีใช้ไม่ได้ เมื่อถึงตอนนั้นโอนยอดเงินไปบัตรใหม่ หรือขอคืนยอดคงเหลือหักค่าธรรมเนียมพร้อม ¥500 ได้ ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อยเกี่ยวกับบัตร IC ญี่ปุ่น" />

        <Related
          items={[
            { href: "/guides/money/contactless-payment-japan", title: "แตะบัตรจ่ายเงินในญี่ปุ่นได้ไหม: รถไฟใต้ดิน JR และร้านค้า (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-transportation", title: "การเดินทางในโตเกียว: รถไฟใต้ดิน JR และพาส ค่าใช้จ่ายต่อวัน (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ตั๋วรถไฟใต้ดินโตเกียว 24 ชม. ¥1,000 72 ชม. ¥2,000" },
            { href: "/th/guides/transport/osaka-metro-pass", title: "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ¥820 คุ้มไหม" },
            { href: "/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: คุ้มสำหรับทริปญี่ปุ่นไหม (ภาษาอังกฤษ)" },
            { href: "/th/guides/esim/best-esim-japan", title: "eSIM ญี่ปุ่น 2026: เทียบแพ็กเกจ และ eSIM ญี่ปุ่นของ Klook" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>อย่าลืมเตรียม eSIM</h2>
            <p className={styles.ctaBannerDesc}>
              บัตร IC ใช้จ่ายค่าเดินทาง ส่วน eSIM ญี่ปุ่นใช้เชื่อมต่ออินเทอร์เน็ต ตั้งค่าให้เรียบร้อยก่อนเดินทาง
            </p>
            <Link href="/th/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              ดู eSIM ญี่ปุ่นที่แนะนำ →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
