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
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";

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
const H1 = "บัตร Suica, PASMO, ICOCA และ TOICA ต่างกันยังไง: นักท่องเที่ยวควรใช้บัตร IC ใบไหนในญี่ปุ่น (2026)";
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
  icocaBuy: "https://www.jr-odekake.net/icoca/purchase/icoca.html",
  icocaRefund: "https://www.jr-odekake.net/icoca/guide/refund.html",
  mobileIcoca: "https://www.jr-odekake.net/icoca/mobileicoca/",
  icocaHarukaEnd: "https://www.westjr.co.jp/global/en/pdf/press_20230726.pdf",
  harukaOneWay: "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/",
  kansaiOnePass: "https://kansaionepass.com/index_en.html",
  kansaiOnePassEnd: "https://www.hanshin.co.jp/press/docs/20241223-toshikotsu-wanpasssyuryo2.pdf",
} as const;

// R02 (31 Dec 2026): the English page's ICOCA section (id="icoca"), same rows and sources, read 31 Dec 2026.
const ICOCA_CHECKED_ISO = "2026-12-31";
const ICOCA_CHECKED = dateLabel(ICOCA_CHECKED_ISO, LOCALE);

const icocaRows: { item: string; value: string; source: string; conclusion?: boolean }[] = [
  {
    item: "สรุป",
    value:
      "บัตร IC แบบเติมเงินของ JR West ราคา ¥2,000 รวมเงินมัดจำ ¥500 ซื้อด้วยเงินสดที่สถานี JR West ในพื้นที่ ICOCA นักท่องเที่ยวซื้อบัตรลายสำหรับนักท่องเที่ยวได้ที่สถานี Kansai-airport ใช้ได้กับรถไฟ รถบัส และร้านที่มีเครื่องหมาย IC ทั่วญี่ปุ่น",
    source: "JR West",
    conclusion: true,
  },
  {
    item: "ราคา",
    value: "¥2,000 ในนี้เป็นเงินมัดจำ ¥500 จึงใช้ได้ ¥1,500 เครื่องขายตั๋วบางเครื่องยังขายบัตร ¥1,000, ¥3,000, ¥5,000 และ ¥10,000 (รวมเงินมัดจำ)",
    source: "หน้าวิธีซื้อ ICOCA ของ JR West",
  },
  {
    item: "ซื้อที่ไหน",
    value: "Midori-no-madoguchi (ห้องขายตั๋ว) ของสถานีในพื้นที่ ICOCA (ยกเว้นบางแห่ง) และเครื่องขายตั๋วที่มีเครื่องหมาย ICOCA (บัตรผู้ใหญ่เท่านั้น) บริษัทรถไฟอื่นบางแห่งก็ขาย ซื้อด้วยบัตรเครดิตไม่ได้",
    source: "หน้าวิธีซื้อ ICOCA ของ JR West",
  },
  {
    item: "ICOCA ลายสำหรับนักท่องเที่ยว",
    value: "ห้องขายตั๋ว JR (Midori-no-madoguchi) ที่สถานี Kansai-airport ราคา ¥2,000 รวมเงินมัดจำ ¥500 คนละ 1 ใบ สำหรับพาสปอร์ตที่ออกโดยรัฐบาลอื่นที่ไม่ใช่ญี่ปุ่นและเข้าประเทศด้วยสถานะ Temporary Visitor",
    source: "JR West ICOCA (ภาษาอังกฤษ)",
  },
  {
    item: "เติมเงินสูงสุด",
    value: "ยอดในบัตรสูงสุด ¥20,000 เติมด้วยเงินสดที่เครื่องขายตั๋ว เครื่องปรับค่าโดยสาร เครื่องเติมเงิน และร้านค้า",
    source: "JR West ICOCA (ภาษาอังกฤษ) และหน้าการเติมเงิน",
  },
  {
    item: "คืนบัตร",
    value: "ที่สถานี JR West ในพื้นที่ ICOCA ได้ยอดคงเหลือหักค่าธรรมเนียม ¥220 บวกเงินมัดจำ ¥500 ถ้ายอดคงเหลือ ¥220 หรือน้อยกว่า ได้คืนเฉพาะ ¥500 ไม่รับดำเนินการเวลา 0:50–5:00",
    source: "หน้าการคืนบัตร ICOCA ของ JR West",
  },
  {
    item: "iPhone / Apple Watch",
    value:
      "ICOCA บน Apple Pay: iPhone 8 ขึ้นไปที่ใช้ iOS 16.0 ขึ้นไป, Apple Watch Series 3 ขึ้นไปที่ใช้ watchOS 8.7.1 ขึ้นไป เติมเงินจากบัตร Visa, Mastercard, JCB หรือ American Express ใน Wallet ไม่มีเงินมัดจำ และ “ไม่สามารถขอคืนเงินผ่าน Apple Wallet ได้”",
    source: "ICOCA บน Apple Pay",
  },
  {
    item: "Android",
    value: "Mobile ICOCA ใช้ผ่านแอป Osaifu-Keitai หน้า ICOCA ภาษาอังกฤษของ JR West อธิบายเฉพาะ iPhone",
    source: "JR West Mobile ICOCA (ภาษาญี่ปุ่น)",
  },
  {
    item: "ICOCA & HARUKA",
    value:
      "เลิกขายแล้ว: JR West หยุดขายเมื่อ 30 กันยายน 2023 ส่วนลด HARUKA สำหรับนักท่องเที่ยวตอนนี้คือ WEST QR HARUKA One-way Ticket (ผู้ใหญ่ Kansai-airport ถึงเกียวโต ¥2,700, โอซาก้าหรือชินโอซาก้า ¥1,900, เทนโนจิ ¥1,600) ขายผ่านบริษัทนำเที่ยวนอกญี่ปุ่น ส่วน ICOCA ต้องซื้อแยก",
    source: "ประกาศ JR West 26 กรกฎาคม 2023 และหน้า HARUKA One-way Ticket",
  },
  {
    item: "KANSAI ONE PASS",
    value:
      "บัตรนักท่องเที่ยวแบบ ICOCA ราคา ¥3,000 รวมเงินมัดจำ ¥500 เฉพาะผู้ถือพาสปอร์ตสถานะ Temporary Visitor เลิกออกบัตรใหม่แล้ว จุดขายจะหยุดขายเมื่อบัตรหมด (ทั้งหมดภายในสิ้นมีนาคม 2027) และสิทธิพิเศษที่ร้านค้าและสถานที่ท่องเที่ยวก็สิ้นสุดพร้อมกัน บัตรที่ซื้อแล้วยังใช้เป็นบัตร IC ได้ต่อ",
    source: "kansaionepass.com และประกาศร่วม 23 ธันวาคม 2024",
  },
];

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
    visitor: "เดินทางเข้าญี่ปุ่นทางโตเกียว: Welcome Suica หรือ TOURIST PASMO เดินทางเข้าญี่ปุ่นทางคันไซ: ICOCA ลายสำหรับนักท่องเที่ยว",
    deposit: "บัตรทั่วไป ¥500 ส่วนบัตรสำหรับนักท่องเที่ยวและบัตรในแอป Wallet ไม่มีเงินมัดจำ",
    refund: "บัตรทั่วไป: ได้รับเงินมัดจำ ¥500 คืน พร้อมยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 บัตรสำหรับนักท่องเที่ยว: ไม่สามารถขอคืนยอดเงินคงเหลือได้",
    phone: "iPhone: เพิ่มบัตรได้ทั้ง 4 ประเภทในแอป Wallet Android ที่ซื้อนอกญี่ปุ่น: PASMO แจ้งว่าโดยทั่วไปใช้ไม่ได้",
    conclusion: true,
  },
  {
    card: "Suica",
    area: "โตเกียวและภาคตะวันออกของญี่ปุ่น (JR East)",
    visitor: "มี: Welcome Suica (บัตรแบบกายภาพ ¥1,000–¥10,000 ใช้ได้ 28 วัน) และ Welcome Suica Mobile (แอปบน iPhone ใช้ได้ 180 วัน)",
    deposit: "ราคาบัตรรวมเงินมัดจำ ¥500 ส่วน Welcome Suica ไม่มีเงินมัดจำ",
    refund: "ยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 บวกเงินมัดจำ ¥500 ที่สถานี JR East ส่วน Welcome Suica ไม่สามารถขอคืนยอดเงินคงเหลือได้",
    phone: "แอป Wallet ต้องใช้ iPhone 7 ขึ้นไป Welcome Suica Mobile ต้องใช้ iOS 17.2 ขึ้นไป Android: JR East มีแผนรองรับ Samsung Galaxy ที่จำหน่ายนอกญี่ปุ่นในครึ่งแรกของปี 2027",
  },
  {
    card: "PASMO",
    area: "โตเกียว: รถไฟใต้ดิน Tokyo Metro และ Toei รวมถึงรถไฟเอกชนและรถบัส",
    visitor: "มี: TOURIST PASMO (นาริตะ ¥2,000 ฮาเนดะ ¥1,000–¥10,000 ใช้ได้ 28 วัน)",
    deposit: "รวม ¥500 ใน ¥1,000 ส่วน TOURIST PASMO ไม่มี",
    refund: "ยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 บวกเงินมัดจำ ¥500 ส่วน TOURIST PASMO ไม่สามารถขอคืนยอดเงินคงเหลือได้",
    phone: "iPhone ใช้แอป Wallet ส่วน Android ใช้ได้เฉพาะเครื่องที่ซื้อในญี่ปุ่น",
  },
  {
    card: "ICOCA",
    area: "โอซาก้า เกียวโต สนามบินคันไซ, JR West",
    visitor: "ICOCA ลายสำหรับนักท่องเที่ยวที่สถานีสนามบินคันไซ: ¥2,000 รวมเงินมัดจำ ¥500 สำหรับผู้ถือหนังสือเดินทางต่างประเทศ จำกัดคนละ 1 ใบ",
    deposit: "ราคา ¥2,000 รวมเงินมัดจำ ¥500 (มียอดเงินสำหรับใช้งาน ¥1,500)",
    refund: "ยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 บวกเงินมัดจำ ¥500 ที่เคาน์เตอร์จำหน่ายตั๋ว JR West คืนผ่านแอป Wallet ไม่ได้",
    phone: "ICOCA บน Apple Pay: iPhone 8 ขึ้นไป iOS 16.0 ขึ้นไป เว็บไซต์ภาษาอังกฤษของ JR West ระบุเฉพาะการใช้งานบน iPhone",
  },
  {
    card: "TOICA",
    area: "นาโกย่าและชิซึโอกะ, JR Central",
    visitor: "ไม่มีบัตรสำหรับนักท่องเที่ยว",
    deposit: "รวม ¥500 ใน ¥2,000 รับเฉพาะเงินสด (ใช้ได้ ¥1,500)",
    refund: "ยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 บวกเงินมัดจำ ¥500 ถ้าเหลือ ¥220 หรือน้อยกว่าจะได้คืนแค่ ¥500",
    phone: "สามารถเพิ่มในแอป Wallet ได้ตั้งแต่ 17 มี.ค. 2026 โดย JR West เป็นผู้ออกบัตรภายใต้ชื่อ “ICOCA (TOICA model)”",
  },
];

type CardRow = { card: string; sub: string; issuer: string; buy: string; deposit: string; refund: string; valid: string; phone: string; conclusion?: boolean };

const cardRows: CardRow[] = [
  {
    card: "สรุป",
    sub: "ทุกใบใช้เครือข่ายเดียวกันทั่วประเทศ",
    issuer: "JR East, PASMO, JR West, JR Central ใบไหนก็ใช้ได้ทั่วประเทศ",
    buy: "iPhone: เพิ่ม Suica, PASMO หรือ ICOCA ในแอป Wallet หากต้องการบัตรแบบกายภาพและเดินทางมาถึงสนามบินนาริตะหรือฮาเนดะ: Welcome Suica หรือ TOURIST PASMO ถ้าลงที่สนามบินคันไซหรือจะกลับมาญี่ปุ่นอีก: ICOCA",
    deposit: "บัตร Suica, PASMO, ICOCA, TOICA ¥500 บัตรสำหรับนักท่องเที่ยวและแอป Wallet ไม่มี",
    refund: "บัตรที่มีเงินมัดจำ: ได้คืน ¥500 และยอดเงินคงเหลือหัก ¥220 บัตรสำหรับนักท่องเที่ยว: ไม่สามารถขอคืนยอดเงินคงเหลือได้",
    valid: "บัตรสำหรับนักท่องเที่ยว 28 วัน (แอป 180 วัน) บัตรที่มีเงินมัดจำไม่มีวันหมดอายุตราบใดที่ยังมีการใช้งาน",
    phone: "iPhone ใช้ได้ Android ที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้",
    conclusion: true,
  },
  {
    card: "Welcome Suica",
    sub: "บัตรแบบกายภาพสำหรับนักท่องเที่ยวโดยเฉพาะ",
    issuer: "JR East",
    buy: "เครื่องจำหน่ายบัตร Welcome Suica ที่สถานีสนามบินนาริตะอาคาร 1 สถานีสนามบินนาริตะสำหรับอาคารผู้โดยสาร 2 และ 3 และสถานีรถไฟสนามบินฮาเนดะ อาคารผู้โดยสาร 3 (Tokyo Monorail) รวมถึง JR EAST Travel Service Center, JAPAN RAIL CAFÉ TOKYO และ TAKANAWA GATEWAY Travel Service Center คนละ 1 ใบ ราคา ¥1,000, ¥2,000, ¥3,000, ¥4,000, ¥5,000 หรือ ¥10,000 ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "ไม่มี ทาง JR East ระบุว่า “ไม่ต้องวางเงินมัดจำเพื่อซื้อบัตร”",
    refund: "ไม่สามารถขอคืนเงินได้ ยกเว้นกรณีบัตรชำรุด ทาง JR East ระบุว่า “ไม่คืนเงินไม่ว่าบัตรจะยังไม่หมดอายุหรือมียอดเงินคงเหลือเท่าใด”",
    valid: "28 วันนับรวมวันที่ซื้อ ใช้ไม่ได้ตั้งแต่วันที่ 29",
    phone: "เป็นบัตรแบบกายภาพเท่านั้น เวอร์ชันมือถือคือแอป Welcome Suica Mobile ซึ่งแยกต่างหาก",
  },
  {
    card: "Welcome Suica Mobile",
    sub: "แอปสำหรับนักท่องเที่ยวเท่านั้น",
    issuer: "JR East",
    buy: "ดาวน์โหลดแอปจาก App Store แล้วออกบัตร Suica และเติมเงินในแอป ไม่ต้องใช้เครื่องจำหน่ายตั๋ว ตรวจสอบข้อมูลเมื่อ 11 พ.ย. 2026",
    deposit: "ไม่มี ทาง JR East ระบุว่า “ไม่ต้องวางเงินมัดจำหรือจ่ายค่าออกบัตร”",
    refund: "ไม่มี ทาง JR East ระบุว่า “ไม่คืนเงิน” จึงควรใช้ยอดให้หมดก่อนออกจากญี่ปุ่น",
    valid: "180 วันนับจากวันที่ออกบัตร สามารถออกบัตรใบใหม่ผ่านแอปเดิมได้",
    phone: "iPhone ที่ใช้ iOS 17.2 ขึ้นไป และ Apple Watch Series 3 ขึ้นไป ยังไม่รองรับ Android ข่าวประชาสัมพันธ์ของ JR East วันที่ 21 เม.ย. 2026 วางแผนรองรับ Samsung Galaxy ที่ขายนอกญี่ปุ่นในครึ่งแรกของปี 2027",
  },
  {
    card: "TOURIST PASMO",
    sub: "สำหรับนักท่องเที่ยวเท่านั้น เปิดตัวเพื่อทดแทน PASMO PASSPORT",
    issuer: "PASMO (ขายโดย Keisei และ Keikyu)",
    buy: "นาริตะ: ¥2,000 ที่ SKYLINER & KEISEI INFORMATION CENTER ในสถานีอาคาร 1 และอาคาร 2 ฮาเนดะ: ¥1,000, ¥2,000, ¥3,000, ¥4,000, ¥5,000 หรือ ¥10,000 จากเครื่องจำหน่ายตั๋วของ Keikyu ที่อาคารผู้โดยสาร 1 และ 2 รวมถึงอาคาร 3 จ่ายด้วยบัตรเครดิตได้ ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "ไม่มีเงินมัดจำ เงินที่ชำระทั้งหมดจะเป็นยอดเงินในบัตร",
    refund: "ไม่มี ทาง PASMO ระบุว่า “ไม่คืนเงินที่เติมใน TOURIST PASMO”",
    valid: "28 วันนับจากวันที่ซื้อ",
    phone: "เป็นบัตรแบบกายภาพเท่านั้น",
  },
  {
    card: "PASMO PASSPORT",
    sub: "บัตร PASMO สำหรับนักท่องเที่ยวรุ่นเดิม",
    issuer: "PASMO",
    buy: "เลิกขายแล้ว PASMO แจ้งว่ายกเลิกข้อกำหนดการใช้งานของบัตรนี้ตั้งแต่ 4 ต.ค. 2024 ปัจจุบันบัตรสำหรับนักท่องเที่ยวคือ TOURIST PASMO ตรวจสอบข้อมูลเมื่อ 27 พ.ย. 2026",
    deposit: "—",
    refund: "—",
    valid: "—",
    phone: "—",
  },
  {
    card: "ICOCA",
    sub: "โอซาก้า เกียวโต สนามบินคันไซ",
    issuer: "JR West",
    buy: "เครื่องจำหน่ายตั๋ว JR West ที่มีเครื่องหมาย ICOCA (รับเฉพาะเงินสด) และเคาน์เตอร์จำหน่ายตั๋ว JR (Midori-no-madoguchi) JR West แนะนำให้นักเดินทางที่มาถึงซื้อที่ห้องขายตั๋วสถานีสนามบินคันไซ ซึ่งขาย ICOCA ลายสำหรับนักท่องเที่ยวให้ผู้ถือหนังสือเดินทางต่างประเทศคนละ 1 ใบ ราคา ¥2,000 ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "¥500 รวมอยู่ใน ¥2,000 มียอดเงินสำหรับใช้งาน ¥1,500",
    refund: "ขอคืนเงินมัดจำ ¥500 พร้อมยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 ได้ที่เคาน์เตอร์จำหน่ายตั๋ว JR ในพื้นที่ (ตรวจสอบข้อมูลเมื่อ 28 ต.ค. 2026) ส่วน ICOCA ในแอป Wallet “ขอคืนเงินผ่าน Apple Wallet ไม่ได้”",
    valid: "เว็บไซต์ที่ตรวจสอบไม่ได้ระบุวันหมดอายุของบัตร",
    phone: "ICOCA บน Apple Pay: iPhone 8 ขึ้นไปที่ใช้ iOS 16.0 ขึ้นไป และ Apple Watch Series 3 ขึ้นไป ตรวจสอบข้อมูลเมื่อ 27 พ.ย. 2026",
  },
  {
    card: "Suica",
    sub: "โตเกียวและญี่ปุ่นตะวันออก",
    issuer: "JR East",
    buy: "ซื้อด้วยเงินสดที่เครื่องจำหน่ายตั๋วในพื้นที่ Suica ราคา ¥1,000 ถึง ¥10,000 รวมเงินมัดจำ บัตรแบบไม่ระบุชื่อกลับมาขายตั้งแต่ 1 มี.ค. 2025 หลังจากเกิดปัญหาขาดแคลนชิป ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "¥500 รวมอยู่ในราคาบัตร",
    refund: "ได้คืนเงินมัดจำ และยอดเงินคงเหลือหักค่าธรรมเนียม ¥220 ที่สถานี JR East ถ้าเหลือไม่ถึง ¥220 ก็ยังได้คืน ¥500",
    valid: "บัตรไม่มีวันหมดอายุ แต่จะไม่สามารถใช้งานได้หากไม่มีการใช้งานเป็นเวลา 10 ปี",
    phone: "iPhone และ Apple Watch: เพิ่ม Suica ใบใหม่ในแอป Wallet ไม่มีเงินมัดจำ",
  },
  {
    card: "TOICA",
    sub: "นาโกย่า ชิซึโอกะ",
    issuer: "JR Central",
    buy: "เครื่องจำหน่ายตั๋วที่มีเครื่องหมาย TOICA และเคาน์เตอร์ TOICA โดยบัตรมีจำหน่ายเพียงรูปแบบเดียว ราคา ¥2,000 รับเฉพาะเงินสด ตรวจสอบข้อมูลเมื่อ 4 ธ.ค. 2026",
    deposit: "¥500 รวมอยู่ใน ¥2,000 มียอดเงินสำหรับใช้งาน ¥1,500",
    refund: "ยอดเงินคงเหลือหัก ¥220 บวกเงินมัดจำ ¥500 ถ้าเหลือ ¥220 หรือน้อยกว่าจะได้คืนแค่ ¥500",
    valid: "เว็บไซต์ที่ตรวจสอบไม่ได้ระบุวันหมดอายุของบัตร",
    phone: "ตั้งแต่ 17 มี.ค. 2026 การเพิ่ม TOICA ในแอป Wallet หรือออกบัตรผ่านแอป Mobile ICOCA บน Android จะได้รับบัตร “ICOCA (TOICA model)” ที่ JR West ดูแล",
  },
  {
    card: "PASMO",
    sub: "Tokyo Metro, Toei รถไฟเอกชน และรถบัส",
    issuer: "ผู้ให้บริการ PASMO (Tokyo Metro, Toei, รถไฟเอกชน)",
    buy: "เครื่องจำหน่ายตั๋วและเคาน์เตอร์ของผู้ให้บริการ PASMO ราคา ¥1,000 รวมเงินมัดจำ ตรวจสอบข้อมูลเมื่อ 28 ต.ค. 2026",
    deposit: "¥500 รวมอยู่ในราคา ¥1,000",
    refund: "หักค่าธรรมเนียม ¥220 (หรือยอดเงินคงเหลือ ถ้าน้อยกว่า) และได้คืนเงินมัดจำ ¥500",
    valid: "เว็บไซต์ที่ตรวจสอบไม่ได้ระบุวันหมดอายุของบัตร",
    phone: "iPhone และ Apple Watch ใช้แอป Wallet ส่วน Android ใช้ได้เฉพาะเครื่องที่ซื้อในญี่ปุ่น PASMO แจ้งว่าเครื่องที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้ ตรวจสอบข้อมูลเมื่อ 11 พ.ย. 2026",
  },
];

const passRows = [
  { option: "บัตร IC จ่ายตามการใช้จริง", price: "ค่าโดยสารสำหรับผู้ใหญ่ของ Tokyo Metro เมื่อชำระด้วยบัตร IC: ¥178 (1–6 กม.) ถึง ¥324 (28–40 กม.)", breakeven: "จ่ายค่าโดยสารตามการเดินทางจริง ไม่ต้องคำนวณว่าต้องเดินทางกี่เที่ยวจึงจะคุ้ม", note: "เป็นทางเลือกเดียวที่ใช้กับ JR รถไฟเอกชน รถบัส และร้านค้าได้ด้วย" },
  { option: "Tokyo Subway Ticket 24 ชม.", price: "ผู้ใหญ่ ¥1,000 / เด็ก ¥500", breakeven: "เริ่มคุ้มเมื่อนั่ง Tokyo Metro ประมาณ 5–6 เที่ยวภายใน 24 ชม.", note: "ใช้ได้เฉพาะ Tokyo Metro และ Toei ใช้กับ JR ไม่ได้ จึงนั่งรถไฟสายยามาโนเตะ (Yamanote Line) ไม่ได้ ขายเฉพาะนักท่องเที่ยว" },
  { option: "Tokyo Subway Ticket 48 ชม.", price: "ผู้ใหญ่ ¥1,500 / เด็ก ¥750", breakeven: "เริ่มคุ้มเมื่อนั่งประมาณ 4 เที่ยวต่อวัน", note: "ใช้ได้กับเส้นทางเดียวกัน เริ่มนับชั่วโมงตั้งแต่ใช้ครั้งแรก ไม่ใช่ตามวันในปฏิทิน" },
  { option: "Tokyo Subway Ticket 72 ชม.", price: "ผู้ใหญ่ ¥2,000 / เด็ก ¥1,000", breakeven: "เริ่มคุ้มเมื่อนั่งประมาณ 4 เที่ยวต่อวัน", note: "เป็นตัวเลือกที่คุ้มค่ากว่าสำหรับนักท่องเที่ยวส่วนใหญ่ที่เที่ยวโตเกียว 3 วัน" },
  { option: "Tokyo Metro 24-hour Ticket", price: "ผู้ใหญ่ ¥700 / เด็ก ¥350", breakeven: "เริ่มคุ้มเมื่อนั่ง Tokyo Metro ประมาณ 4 เที่ยวภายใน 24 ชม.", note: "ใช้ได้เฉพาะสาย Tokyo Metro ใช้กับ Toei ไม่ได้ ใครก็ซื้อได้ที่เครื่องจำหน่ายตั๋วของ Tokyo Metro" },
  { option: "Osaka Enjoy Eco Card (บัตร 1 วัน)", price: "วันธรรมดา ¥820 เสาร์อาทิตย์ ¥620 เด็ก ¥310 ทุกวัน", breakeven: "เริ่มคุ้มเมื่อนั่ง 3–4 เที่ยว โดยมีค่าโดยสารเที่ยวละ ¥240 (2 โซน)", note: `ใช้กับ Osaka Metro และรถบัสเมืองโอซาก้า ตรวจสอบข้อมูลเมื่อ ${OSAKA_CHECKED}` },
  { option: "Osaka Amazing Pass 1 วัน", price: "¥3,500 (2 วัน ¥5,000)", breakeven: "นั่งรถอย่างเดียวไม่คุ้ม ต้องเข้าชมสถานที่ท่องเที่ยวที่มีค่าเข้าชมตั้งแต่ 3 แห่งขึ้นไป", note: "รวมค่าเดินทางและเข้าชมฟรีประมาณ 40 แห่ง ตรวจสอบราคาจาก osaka-amazing-pass.com เมื่อ 9 พ.ย. 2026" },
];

const dayRows = [
  { day: "โตเกียว: วันที่เดินทางด้วยรถไฟไม่กี่เที่ยว: Tokyo Metro ระยะสั้น 3 เที่ยว", ic: "¥534 (เที่ยวละ ¥178 ระยะ 1–6 กม.)", pass: "Tokyo Subway Ticket 24 ชม. ¥1,000", winner: "บัตร IC ถูกกว่าประมาณ ¥466" },
  { day: "โตเกียว: วันที่เดินทางด้วยรถไฟหลายเที่ยว: Tokyo Metro 6 เที่ยว", ic: "¥1,068 (เที่ยวละ ¥178) ระยะไกลขึ้นจะแพงขึ้น (สูงสุด ¥324)", pass: "Tokyo Subway Ticket 24 ชม. ¥1,000", winner: "พาสถูกกว่าเล็กน้อย และยิ่งระยะไกลยิ่งคุ้ม" },
  { day: "เที่ยวโตเกียว 3 วัน โดยใช้ Tokyo Metro วันละ 4 เที่ยว", ic: "¥2,136 (เที่ยวละ ¥178)", pass: "Tokyo Subway Ticket 72 ชม. ¥2,000", winner: "พาสถูกกว่า ¥136 ขึ้นไป" },
  { day: "โอซาก้า วันธรรมดา: 4 เที่ยว โดยมีค่าโดยสารเที่ยวละ ¥240", ic: "¥960", pass: "Enjoy Eco Card วันธรรมดา ¥820 (เสาร์อาทิตย์ ¥620)", winner: "พาสถูกกว่า ¥140 (เสาร์อาทิตย์ ¥340)" },
  { day: "โอซาก้า 2 เที่ยว", ic: "¥480", pass: "Enjoy Eco Card ¥620–¥820", winner: "บัตร IC" },
  { day: "เกียวโต วันที่เที่ยวชมวัด: รถบัสเมือง ¥230 × 5 เที่ยว", ic: "¥1,150", pass: "Subway & Bus 1-Day Pass ¥1,100", winner: "พาสถูกกว่า ¥50 ถ้าน้อยกว่า 5 เที่ยวใช้บัตร IC" },
];

const whereRows = [
  { place: "สรุป", works: "ใช้ได้กับการเดินทางเกือบทุกรูปแบบ", note: "รถไฟ รถไฟใต้ดิน และรถบัสในทุกพื้นที่บัตร IC รวมถึงร้านค้า ตู้จำหน่ายเครื่องดื่มอัตโนมัติ และตู้ล็อกเกอร์ฝากสัมภาระที่มีเครื่องหมาย IC ใช้ไม่ได้กับการเดินทางเที่ยวเดียวที่ข้ามสองพื้นที่บัตร IC และไม่สามารถใช้แทนตั๋วแบบระบุที่นั่งหรือตั๋วรถไฟด่วนพิเศษได้" },
  { place: "รถไฟและรถไฟใต้ดิน", works: "ได้", note: "JR, Tokyo Metro, Toei, Osaka Metro รถไฟใต้ดินเกียวโต และรถไฟเอกชน ในพื้นที่ของบัตร 10 ประเภทที่ใช้ร่วมกันได้ (Kitaca, PASMO, Suica, TOICA, manaca, ICOCA, PiTaPa, SUGOCA, nimoca, Hayakaken) ตั้งแต่ 23 มี.ค. 2013" },
  { place: "รถบัส", works: "ได้ในพื้นที่บัตร IC", note: "รถประจำทางในโตเกียว โอซาก้า และเกียวโต ถ้าเติมเงินบนรถบัส ยอดสูงสุดคือ ¥10,001" },
  { place: "ร้านสะดวกซื้อ", works: "ได้", note: "7-Eleven ระบุเงินอิเล็กทรอนิกส์ในบัตร IC ไว้คู่กับบัตรเครดิต บัตรเดบิต และแอปชำระเงินด้วยการสแกน" },
  { place: "ตู้จำหน่ายเครื่องดื่มอัตโนมัติ", works: "ตู้ที่มีเครื่องหมาย IC", note: "ตู้แบบ multi-money ของ Coca-Cola ระบุบัตรทั้ง 10 ประเภท แต่แต่ละเครื่องรับบัตรต่างกัน" },
  { place: "ล็อกเกอร์หยอดเหรียญ", works: "ได้ ถ้ามีเครื่องหมาย IC", note: "JR East: สามารถใช้บัตร IC ทั้งชำระค่าบริการตู้ล็อกเกอร์และใช้แทนกุญแจได้ ไม่สามารถแบ่งชำระด้วยบัตร IC และเงินสดได้" },
  { place: "แท็กซี่", works: "ใช้ได้กับแท็กซี่หลายคันในเมืองใหญ่", note: "km Taxi ในโตเกียวระบุว่ารองรับ Suica, PASMO, ICOCA และบัตร IC อีก 7 ประเภท" },
  { place: "รถไฟชินคันเซ็นและรถไฟด่วนแบบระบุที่นั่ง", works: "จ่ายได้แค่ค่าโดยสาร", note: "ตั๋วรถด่วนพิเศษหรือตั๋วที่นั่งต้องซื้อแยก การแตะบัตรผ่านประตูอย่างเดียวจึงไม่ได้ที่นั่ง" },
];

const tapRows = [
  { where: "สรุป", ic: "ใช้ได้กับผู้ให้บริการทุกรายในพื้นที่บัตร IC รวมถึง JR", visa: "ใช้ได้กับรถไฟใต้ดินและรถไฟเอกชนมากขึ้นเรื่อย ๆ แต่ใช้กับ JR East ไม่ได้", note: "พกบัตร IC ไว้ และใช้บัตร Visa แบบแตะจ่ายเป็นทางเลือกสำรอง ไม่ใช่ใช้แทนบัตร IC", conclusion: true },
  { where: "Tokyo Metro, Toei และรถไฟเอกชนในคันโตอีก 9 ราย", ic: "ได้", visa: "ได้ ผู้ให้บริการ 11 ราย 54 สาย 729 สถานี ใช้ร่วมกันได้ตั้งแต่ 25 มี.ค. 2026", note: "Tokyo Metro: เส้นทางและสถานีที่รองรับการแตะจ่ายแตกต่างกันไปตามผู้ให้บริการ และจะเพิ่มขึ้นอีก" },
  { where: "JR East: รถไฟสายยามาโนเตะ (Yamanote Line), Narita Express และสาย JR ในโตเกียว", ic: "ได้", visa: "ไม่อยู่ในรายชื่อ 11 รายของ Tokyo Metro และไม่อยู่ในรายชื่อผู้ให้บริการของ stera transit", note: "เป็นเหตุผลที่ยังต้องมีบัตร IC ในโตเกียว" },
  { where: "Osaka Metro", ic: "ได้", visa: "ได้ อยู่ในรายชื่อ stera transit ใช้ได้ทุกสถานีตั้งแต่ 29 ต.ค. 2024 (Osaka Metro ตรวจสอบข้อมูลเมื่อ 12 พ.ย. 2026)", note: "ใช้ Mastercard ได้ตั้งแต่ 4 มี.ค. 2025" },
  { where: "Nankai (นัมบะ – สนามบินคันไซ)", ic: "ได้", visa: "ได้ อยู่ในรายชื่อ stera transit 97 จาก 105 สถานี (Nankai ตรวจสอบข้อมูลเมื่อ 12 พ.ย. 2026)", note: "การเดินทางด้วย Rapi:t ยังต้องซื้อตั๋วที่นั่งแยกต่างหาก" },
  { where: "JR West: เกียวโต สาย JR ในโอซาก้า และ Haruka", ic: "ได้ (พื้นที่ ICOCA)", visa: "ไม่อยู่ในรายชื่อผู้ให้บริการของ stera transit", note: "ใช้บัตร IC แตะผ่านประตูตรวจตั๋ว และซื้อตั๋วที่นั่ง Haruka แยกต่างหาก" },
  { where: "รถไฟใต้ดินเมืองฟุกุโอกะ", ic: "ได้", visa: "ได้ อยู่ในรายชื่อ stera transit ค่าโดยสารสูงสุดต่อวัน ¥640 (รถไฟใต้ดินเมืองฟุกุโอกะ ตรวจสอบข้อมูลเมื่อ 12 พ.ย. 2026)", note: "เนื่องจากมีการกำหนดค่าโดยสารสูงสุดต่อวัน การใช้บัตร Visa แบบแตะจ่ายจึงให้ผลเช่นเดียวกับการใช้บัตรโดยสาร 1 วัน" },
  { where: "ร้านสะดวกซื้อ", ic: "ได้", visa: "ได้", note: "7-Eleven ระบุทั้งเงินอิเล็กทรอนิกส์ในบัตร IC และ Visa, Mastercard, JCB, Amex" },
];

const doesNotWork = [
  "การเดินทางเที่ยวเดียวที่ข้ามจากพื้นที่บัตร IC หนึ่งไปอีกพื้นที่หนึ่ง กฎการใช้ร่วมกันไม่อนุญาต ยกเว้นกรณีบัตรโดยสารแบบประจำ (ตั๋วรายเดือน)",
  "ตั๋วที่นั่งรถไฟชินคันเซ็น: ตั๋วรถด่วนพิเศษซื้อแยกจากค่าโดยสาร การแตะบัตรผ่านประตูอย่างเดียวจึงขึ้นไม่ได้",
  "วัด ศาลเจ้า และร้านค้าแผงลอยในตลาดส่วนใหญ่ ซึ่งไม่มีผู้ให้บริการรายใดประกาศว่ารับบัตร",
  "ยอดเงินเกิน ¥20,000 ทั้ง PASMO และ JR West จำกัดยอดไว้ที่ ¥20,000",
  "การซื้อของในพื้นที่ PiTaPa: PASMO ระบุว่า PiTaPa ไม่เข้าร่วมระบบชำระเงินอิเล็กทรอนิกส์ระหว่างเครือข่ายบัตร IC",
];

const steps = [
  {
    title: "เลือกก่อนว่าจะใช้บัตรที่มีเงินมัดจำหรือบัตรสำหรับนักท่องเที่ยว",
    desc: `Suica, PASMO หรือ ICOCA มีเงินมัดจำ ¥500 ที่ขอคืนได้ ส่วน Welcome Suica หรือ TOURIST PASMO ไม่มีเงินมัดจำ แต่หมดอายุหลัง 28 วันและไม่คืนยอดที่เหลือ ถ้าจะกลับมาญี่ปุ่นอีก บัตรที่มีเงินมัดจำคุ้มกว่า เพราะยอดเงินไม่หมดอายุ ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "ซื้อ Suica หรือ PASMO ที่เครื่องจำหน่ายตั๋วในสถานี",
    desc: `Suica ซื้อได้จากเครื่องจำหน่ายตั๋ว JR East ในพื้นที่ Suica ส่วน PASMO ซื้อได้จากเครื่องจำหน่ายตั๋วและเคาน์เตอร์ของผู้ประกอบการขนส่งที่ร่วมให้บริการ PASMO ได้แก่ Tokyo Metro, Toei รถไฟเอกชน และบริษัทรถบัส ซึ่งจุดขายต่างกันตามผู้ให้บริการ บัตรแบบไม่ระบุชื่อและแบบระบุชื่อกลับมาขายแล้วตั้งแต่ 1 มี.ค. 2025 หลังหยุดขายในปี 2023 เพราะขาดแคลนเซมิคอนดักเตอร์ ราคาขาย PASMO คือ ¥1,000 รวมเงินมัดจำ ¥500 ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "ที่สนามบินคันไซ: ซื้อ ICOCA ที่ห้องขายตั๋ว",
    desc: `JR West ระบุว่าสามารถซื้อบัตรได้ที่เคาน์เตอร์จำหน่ายตั๋ว JR (Midori-no-madoguchi) ในสถานีสนามบินคันไซ ICOCA ใบใหม่ราคา ¥2,000 รวมเงินมัดจำ ¥500 มียอดเงินสำหรับใช้งาน ¥1,500 จากนั้นสามารถเติมเงินได้จนมียอดเงินในบัตรสูงสุด ¥20,000 และตามคำอธิบายของ JR West ใช้ได้ “ทั่วญี่ปุ่นกับรถไฟ รถบัส และร้านค้าที่มีเครื่องหมาย IC หรือ ICOCA” ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "การใช้งานบน iPhone: เพิ่มบัตรใหม่ในแอป Wallet โดยไม่จำเป็นต้องมีบัตรแบบกายภาพ",
    desc: `ขั้นตอนตามคำแนะนำของ Apple คือ เพิ่ม → บัตรโดยสาร → เลือก Suica, PASMO, ICOCA หรือ TOICA → เพิ่มบัตรใหม่ → เลือกจำนวนเงิน ไม่มีเงินมัดจำ ¥500 เพราะไม่มีบัตรแบบกายภาพให้คืน และไม่ต้องต่อคิวที่เครื่องจำหน่ายตั๋ว โหมดด่วน (Express Mode) ที่ให้แตะผ่านประตูได้โดยไม่ต้องปลดล็อกโทรศัพท์จะเปิดใช้งานโดยอัตโนมัติสำหรับบัตรโดยสารใบแรก และเปิดได้ครั้งละ 1 ใบ ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "เติมเงินที่เครื่องจำหน่ายตั๋วหรือในแอป",
    desc: `เครื่องจำหน่ายตั๋วที่มีป้าย チャージ (เติมเงิน) รับเงินสดและอัปเดตยอดทันที เครื่องของ JR East ในพื้นที่ Suica เปลี่ยนภาษาบนหน้าจอได้ก่อนเริ่ม ยอดสูงสุดคือ ¥20,000 ทั้ง PASMO และ ICOCA และ ¥10,001 ถ้าเติมเงินบนรถบัส ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
];

const mobileSections = [
  {
    title: "iPhone และ Apple Watch",
    desc: "Apple ระบุว่าการใช้ Suica, PASMO, ICOCA และ TOICA ในแอป Wallet ต้องใช้ iPhone 8 หรือ 8 Plus ขึ้นไป (Suica ใช้ iPhone 7 ขึ้นไป) หรือ Apple Watch Series 3 ขึ้นไป (Series 2 ขึ้นไปถ้าซื้อในญี่ปุ่น) พร้อมบัญชี Apple ที่เปิดใช้งานการตรวจสอบสิทธิ์สองปัจจัย และบัตรชำระเงินที่ใช้ได้ซึ่งเพิ่มไว้ในแอป Wallet แล้ว",
  },
  {
    title: "Android: ตรวจสอบประเทศที่ซื้อโทรศัพท์",
    desc: "Mobile PASMO ต้องใช้โทรศัพท์ Android ที่รองรับ FeliCa และใช้ระบบปฏิบัติการ Android 6.0 ขึ้นไป และมีแอป Osaifu-Keitai ทาง PASMO ระบุว่าเครื่อง Android ที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้ และบริการมีเฉพาะภาษาญี่ปุ่น ถ้าซื้อโทรศัพท์นอกญี่ปุ่น ทางเลือกสำหรับการใช้บัตร IC จึงมักเป็นบัตรแบบกายภาพหรือการใช้งานผ่าน iPhone แทน Android",
  },
  {
    title: "Welcome Suica Mobile สำหรับนักท่องเที่ยว",
    desc: "JR East เปิดตัวแอปสำหรับนักท่องเที่ยวต่างชาติที่รองรับเฉพาะ iOS เมื่อ 6 มี.ค. 2025 ใช้ออกบัตรและเติมเงิน Suica ได้ ใช้ได้ 180 วันนับจากวันออกบัตร ไม่มีเงินมัดจำหรือค่าออกบัตร แต่ไม่คืนยอดเงินคงเหลือ และซื้อตั๋วที่นั่งแบบไม่ต้องใช้ตั๋วกระดาษสำหรับ Narita Express และรถไฟด่วนพิเศษขบวนอื่นได้ ต้องใช้ iOS 17.2 ขึ้นไป ข่าวประชาสัมพันธ์ของ JR East วันที่ 21 เม.ย. 2026 วางแผนออกเวอร์ชันสำหรับ Samsung Galaxy ที่ขายนอกญี่ปุ่นในครึ่งแรกของปี 2027 เนื่องจากข้อกำหนดในบางประเทศ ผู้ใช้จึงสามารถตั้งค่าแอปได้หลังจากเดินทางถึงญี่ปุ่นเท่านั้น",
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
    why: "ใช้กับ Osaka Metro และรถบัสเมือง พร้อมเข้าชมสถานที่มากกว่า 40 แห่ง สิทธิ์เข้าชมสถานที่เหล่านี้เป็นความคุ้มค่าเพิ่มเติมที่บัตร IC ไม่มี",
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
    why: "เป็นตั๋วแบบระบุที่นั่งที่ต้องซื้อแยกจากค่าโดยสาร การแตะบัตรผ่านประตูตรวจตั๋วเพียงอย่างเดียวจึงไม่ถือเป็นการจองที่นั่ง และขบวนออกจากสถานีที่มีเครื่องจำหน่ายบัตร Welcome Suica",
    cta: "ดูตั๋วไป-กลับ N'EX →",
    url: NEX_URL,
  },
  {
    label: "ตั๋ว Keisei Skyliner",
    why: "รถไฟของ Keisei ก็เช่นกัน ตั๋วที่นั่งของ Skyliner ต้องซื้อแยกจากค่าโดยสาร และที่สถานี Keisei-Ueno เติมเงิน PASMO ได้สะดวก",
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
    why: "รถไฟของ Nankai เป็นอีกทางเลือกสำหรับการเดินทางไปนัมบะ เป็นตั๋วแบบระบุที่นั่งเช่นกัน ซึ่งต้องซื้อตั๋วแยกจากการใช้บัตร IC",
    cta: "ดูตั๋ว Rapi:t →",
    url: RAPIT_URL,
  },
  {
    label: "Klook Japan eSIM",
    why: "สามารถตรวจสอบยอดเงินในบัตร IC บนหน้าจอโทรศัพท์ได้ และแอปค้นหาเส้นทางที่ช่วยเลือกสายรถไฟต้องใช้อินเทอร์เน็ตมือถือตั้งแต่ช่วงที่ยังไม่มี Wi-Fi ให้ใช้งาน",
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
    why: "ใช้บริการรถไฟใต้ดิน Tokyo Metro และ Toei ได้ไม่จำกัดเที่ยวภายใน 24, 48 หรือ 72 ชม. เมื่อใช้บัตร IC จะคิดค่าโดยสารตามจริงโดยไม่มีเพดานค่าโดยสาร และพาสนี้ใช้กับ JR ไม่ได้ รถไฟสายยามาโนเตะ (Yamanote Line) จึงยังต้องใช้บัตร IC",
  }),
  withKlookLocale(icCardsPayBeforeLand[1], LOCALE, {
    label: "ตั๋ว Keisei Skyliner",
    ctaLabel: "ดูตั๋ว Skyliner →",
    why: "ตั๋วแบบระบุที่นั่งสำหรับเดินทางจากนาริตะไปอุเอโนะหรือนิปโปริ ไม่สามารถใช้บัตร IC แตะผ่านประตูตรวจตั๋วเพื่อขึ้นรถได้โดยไม่ซื้อตั๋วที่นั่ง และเคาน์เตอร์ Keisei ในสถานีเดียวกันขาย TOURIST PASMO",
  }),
  withKlookLocale(icCardsPayBeforeLand[2], LOCALE, {
    label: "ตั๋วไป-กลับ Narita Express (N'EX)",
    ctaLabel: "ดูตั๋วไป-กลับ N'EX →",
    why: "รถไฟ JR จากสถานีในสนามบินนาริตะที่มีเครื่องจำหน่ายบัตร Welcome Suica ต้องซื้อตั๋วแบบระบุที่นั่งแยกจากค่าโดยสารเช่นกัน",
  }),
  withKlookLocale(icCardsPayBeforeLand[3], LOCALE, {
    label: "ตั๋วรถไฟด่วนสนามบิน JR Haruka",
    ctaLabel: "ดูตั๋ว Haruka →",
    why: "สำหรับนักเดินทางที่เดินทางมาถึงสนามบินคันไซ: นั่ง JR Haruka ไปเกียวโตหรือโอซาก้า จากสถานีที่มีเคาน์เตอร์จำหน่ายบัตร ICOCA สำหรับนักท่องเที่ยว",
  }),
  withKlookLocale(icCardsPayBeforeLand[4], LOCALE, {
    label: "Klook Japan eSIM",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "บัตรในแอป Wallet หรือ Welcome Suica Mobile เติมเงินผ่านอินเทอร์เน็ตมือถือ และแอปค้นหาเส้นทางก็ต้องใช้อินเทอร์เน็ตตั้งแต่ช่วงที่ยังไม่มี Wi-Fi ให้ใช้งาน",
  }),
];

const faqItems: FaqItem[] = [
  {
    q: "Suica, PASMO, ICOCA และ TOICA ต่างกันไหม",
    a: `ไม่แตกต่างกันในด้านพื้นที่และบริการที่รองรับ: บัตรทั้ง 4 ประเภทเป็นส่วนหนึ่งของบัตร IC 10 ประเภทที่รองรับการใช้งานร่วมกันตั้งแต่ 23 มี.ค. 2013 จึงจ่ายค่ารถไฟ รถไฟใต้ดิน รถบัส และร้านค้าที่มีเครื่องหมาย IC ได้ทั่วญี่ปุ่น ความแตกต่างอยู่ที่ผู้ออกบัตรและพื้นที่ให้บริการหลัก ได้แก่ Suica (JR East โตเกียว) PASMO (รถไฟใต้ดินและรถไฟเอกชนในโตเกียว) ICOCA (JR West โอซาก้าและเกียวโต) TOICA (JR Central นาโกย่า) ราคาเริ่มต้น (PASMO ¥1,000 ส่วน ICOCA และ TOICA ¥2,000 ทั้งหมดรวมเงินมัดจำ ¥500) และบัตรสำหรับนักท่องเที่ยว: Welcome Suica และ TOURIST PASMO ไม่มีเงินมัดจำ ใช้ได้ 28 วัน และไม่สามารถขอคืนยอดเงินคงเหลือได้ ส่วน TOICA ไม่มีบัตรสำหรับนักท่องเที่ยว ตรวจสอบข้อมูลเมื่อ ${TODAY}`,
  },
  // R02 (31 Dec 2026): ICOCA price question in place of the Suica-on-iPhone one (body H2 kept), as on the English page.
  {
    q: "บัตร ICOCA ราคาเท่าไร",
    a: `¥2,000 ซึ่งรวมเงินมัดจำ ¥500 จึงมียอดใช้ได้ ¥1,500 เครื่องขายตั๋วของ JR West บางเครื่องยังขายบัตรราคา ¥1,000, ¥3,000, ¥5,000 และ ¥10,000 (รวมเงินมัดจำ) ซื้อได้ที่ Midori-no-madoguchi และเครื่องขายตั๋วที่มีเครื่องหมาย ICOCA ในพื้นที่ ICOCA ด้วยเงินสดเท่านั้น ส่วนห้องขายตั๋วที่สถานี Kansai-airport ขาย ICOCA ลายสำหรับนักท่องเที่ยวราคา ¥2,000 ให้ผู้ถือพาสปอร์ตที่เข้าญี่ปุ่นด้วยสถานะ Temporary Visitor คนละ 1 ใบ เติมเงินได้สูงสุด ¥20,000 เมื่อคืนบัตรจะได้ยอดคงเหลือหัก ¥220 บวกเงินมัดจำ ¥500 ส่วน ICOCA ในแอป Wallet ไม่มีเงินมัดจำ ตรวจสอบข้อมูลเมื่อ ${ICOCA_CHECKED}`,
  },
  {
    q: "ใช้ ICOCA ในโตเกียวได้ไหม",
    a: `ได้ ICOCA เป็นหนึ่งในบัตร IC 10 ประเภทที่ใช้ร่วมกันได้ ICOCA ที่ซื้อที่สนามบินคันไซจึงใช้กับ JR East, Tokyo Metro, Toei และรถบัสในโตเกียวได้ และ Suica หรือ PASMO ก็ใช้ในโอซาก้าและเกียวโตได้เช่นกัน ข้อจำกัดคือ ไม่สามารถใช้บัตร IC เดินทางข้ามเขตให้บริการของบัตร IC ในเที่ยวเดียวได้ โตเกียวไปโอซาก้าจึงต้องซื้อตั๋วชินคันเซ็น และบัตร ICOCA ต้องคืนที่เคาน์เตอร์จำหน่ายตั๋ว JR West หากต้องการขอคืนเงินมัดจำ ¥500 ให้คืนบัตรก่อนออกจากคันไซ ตรวจสอบข้อมูลเมื่อ ${CHECKED} และ ICOCA เมื่อ ${TODAY}`,
  },
  {
    q: "นักท่องเที่ยวควรซื้อบัตร IC ใบไหนในปี 2026",
    a: `ถ้าใช้ iPhone ให้เพิ่ม Suica, PASMO หรือ ICOCA ในแอป Wallet ไม่จำเป็นต้องมีบัตรแบบกายภาพและไม่มีเงินมัดจำ ถ้าต้องการบัตรแบบกายภาพและเที่ยวไม่ถึง 4 สัปดาห์ ให้ซื้อ Welcome Suica (สถานีสนามบินนาริตะและสถานีรถไฟสนามบินฮาเนดะ อาคารผู้โดยสาร 3 ราคา ¥1,000–¥10,000) หรือ TOURIST PASMO (นาริตะ ¥2,000 ฮาเนดะ ¥1,000–¥10,000) ไม่มีเงินมัดจำ ใช้ได้ 28 วัน และไม่คืนยอดที่เหลือ ถ้าลงที่สนามบินคันไซ หรือจะกลับมาญี่ปุ่นอีก ให้ซื้อ ICOCA ราคา ¥2,000 รวมเงินมัดจำ ¥500 ที่ขอคืนได้ PASMO PASSPORT เลิกขายแล้ว ทุกใบใช้ได้บนเครือข่ายเดียวกันทั่วประเทศ ตรวจสอบข้อมูลเมื่อ ${TODAY}`,
  },
  {
    q: "ขอคืนเงินมัดจำบัตร IC ได้ไหม",
    a: `ได้ สำหรับบัตร Suica, PASMO, ICOCA และ TOICA นำบัตรไปคืนที่สถานีของผู้ให้บริการที่ออกบัตร จะได้เงินมัดจำ ¥500 และยอดเงินคงเหลือ โดยหักค่าธรรมเนียม ¥220 จากยอดเงินคงเหลือ ตามตัวอย่างของ JR East หากบัตรมียอดเงินคงเหลือ ¥1,000 จะได้รับเงินคืน ¥1,280 และบัตรที่ไม่มียอดเหลือก็ยังได้คืน ¥500 Suica คืนได้เฉพาะที่สถานี JR East Welcome Suica, Welcome Suica Mobile และ TOURIST PASMO ไม่มีเงินมัดจำและไม่สามารถขอคืนยอดเงินคงเหลือได้ ส่วน ICOCA ในแอป Wallet ขอคืนเงินผ่านแอป Wallet ไม่ได้ ตรวจสอบข้อมูลเมื่อ ${TODAY} ค่าธรรมเนียมของ PASMO ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "บัตร IC ในญี่ปุ่น" }];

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
            {[`ตรวจสอบข้อมูลเมื่อ ${TODAY}`, "อ้างอิงราคาจากผู้ให้บริการโดยตรงเท่านั้น", "เปรียบเทียบบัตร 7 ประเภท"].map((t) => (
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
              บัตร Suica, PASMO, ICOCA และ TOICA ใช้ได้ในเครือข่ายเดียวกันทั่วประเทศ ทั้งรถไฟ รถไฟใต้ดิน รถบัส และร้านค้าที่มีเครื่องหมาย IC ในพื้นที่ให้บริการของบัตร IC ทั้ง 10 ประเภทที่รองรับการใช้งานร่วมกัน นักท่องเที่ยวจึงสามารถเพิ่มบัตรเพียงใบเดียวในแอป Wallet บน iPhone (ไม่มีเงินมัดจำ) หรือซื้อ Welcome Suica หรือ TOURIST PASMO เมื่อเดินทางถึงนาริตะหรือฮาเนดะ หรือซื้อ ICOCA ที่สนามบินคันไซ
            </strong>{" "}
            <strong>
              บัตรสำหรับนักท่องเที่ยวทั้ง 2 ประเภทมีราคา ¥1,000–¥10,000 (TOURIST PASMO ที่นาริตะ ¥2,000) ไม่มีเงินมัดจำ ใช้ได้ 28 วัน และไม่สามารถขอคืนยอดเงินคงเหลือได้ ส่วน Suica, PASMO, ICOCA หรือ TOICA แบบทั่วไปมีเงินมัดจำ ¥500 ซึ่งขอคืนได้พร้อมยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 (ICOCA และ TOICA ราคา ¥2,000 รวมเงินมัดจำ)
            </strong>{" "}
            {/* R02 (31 Dec 2026): ICOCA price and sale points in one sentence. */}
            <a href="#icoca" style={linkStyle}>บัตร ICOCA</a> ซื้อด้วยเงินสดได้ที่ห้องขายตั๋วและเครื่องขายตั๋วที่มีเครื่องหมาย ICOCA
            ของ JR West ในคันไซ ราคา ¥2,000 (ใช้ได้ ¥1,500) ส่วนนักท่องเที่ยวซื้อ ICOCA ลายสำหรับนักท่องเที่ยวได้ที่ห้องขายตั๋วสถานี
            Kansai-airport (ตรวจสอบจากเว็บไซต์ JR West เมื่อ {ICOCA_CHECKED}){" "}
            แอป Welcome Suica Mobile ของ JR East ให้ผู้ใช้ iPhone ออกบัตร Suica ที่มีอายุการใช้งาน 180 วันได้ โทรศัพท์ Android ที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้ และ PASMO PASSPORT เลิกขายแล้ว ตรวจสอบข้อมูลจากเว็บไซต์ของ JR East, PASMO, JR West และ JR Central เมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            ทุกใบใช้จ่ายค่ารถไฟ รถไฟใต้ดิน และรถบัสได้ในทุกพื้นที่บัตร IC ของญี่ปุ่น รวมถึงร้านสะดวกซื้อและตู้จำหน่ายเครื่องดื่มอัตโนมัติที่มีเครื่องหมาย IC กฎข้อเดียวคือ ไม่สามารถใช้บัตร IC เดินทางข้ามเขตให้บริการของบัตร IC ในเที่ยวเดียวได้ สามารถซื้อบัตร Suica ผ่าน Klook และรับบัตรที่ญี่ปุ่นได้เช่นกัน
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.75rem" }}>
            <KlookLink href={SUICA_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              ดูบัตร Suica บน Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            คู่มือนี้กล่าวถึง<strong>บัตร IC สำหรับการเดินทาง</strong> (Suica, PASMO, ICOCA) ส่วนบัตรเครดิตหรือบัตรเดบิตสำหรับร้านค้า โรงแรม และ ATM ดูที่{" "}
            <Link href="/th/guides/money/best-travel-card-japan" style={linkStyle}>
              คู่มือบัตรเที่ยวญี่ปุ่น บัตรไหนดี
            </Link>{" "}
            หากต้องการถอนเงินสดสำหรับเติมเงินที่เครื่องจำหน่ายตั๋ว โปรดดู{" "}
            <Link href="/guides/money/atms-in-japan" style={linkStyle}>
              ATM ในญี่ปุ่นที่รับบัตรต่างประเทศ (ภาษาอังกฤษ)
            </Link>
          </p>
        </section>

        <KlookTripPrep
          label="จองล่วงหน้าก่อนเดินทาง"
          heading="นอกจากบัตร IC ควรจองอะไรก่อนเดินทาง"
          intro="บัตร IC ใช้ชำระค่าโดยสารตามการเดินทางจริง ซื้อพาสรถไฟใต้ดิน ที่นั่งรถไฟด่วนสนามบิน หรืออินเทอร์เน็ตมือถือไม่ได้ ทั้งหมดนี้จองบน Klook ได้ก่อนเดินทาง เลือกรถไฟเข้าเมืองตามสนามบินที่คุณเดินทางไปถึง:"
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
                <p className={styles.verdictStatValue}>¥500 ขอคืนได้ (หักค่าธรรมเนียม ¥220 จากยอดเงินคงเหลือ)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บัตรนักท่องเที่ยวไม่มีมัดจำ</p>
                <p className={styles.verdictStatValue}>Welcome Suica และ TOURIST PASMO 28 วัน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>การใช้งานบน iPhone</p>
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
          <span className={styles.sectionLabel}>เปรียบเทียบแบบสรุป</span>
          <h2 className={styles.sectionTitle}>Suica, PASMO, ICOCA และ TOICA ต่างกันไหม</h2>
          <p className={styles.bodyText}>
            ในแง่ของการใช้บริการรถไฟ บัตรทั้ง 4 ประเภทไม่แตกต่างกัน: Suica, PASMO, ICOCA และ TOICA ใช้ผ่านประตูตรวจตั๋วในเครือข่ายเดียวกันได้ทั่วประเทศ และบัตรทั่วไปมีเงินมัดจำ ¥500 กับค่าธรรมเนียมคืนบัตร ¥220 เท่ากัน สิ่งที่ต่างคือบริษัทที่ออกบัตรและพื้นที่หลัก ราคาเริ่มต้น (PASMO ¥1,000 ส่วน ICOCA และ TOICA ¥2,000) และมีหรือไม่มีบัตรสำหรับนักท่องเที่ยวแบบไม่ต้องวางเงินมัดจำ โดย Suica และ PASMO มีบัตรประเภทนี้ ICOCA มีบัตรลายพิเศษสำหรับนักท่องเที่ยว แต่ยังต้องวางเงินมัดจำ ส่วน TOICA ไม่มี
          </p>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="transport-esim-h2" lead="อินเทอร์เน็ตสำหรับใช้แผนที่และแอปค้นหาเส้นทางรถไฟทันทีที่ลงเครื่อง:" />
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>บัตร</th>
                    <th>พื้นที่ให้บริการหลักและผู้ออกบัตร</th>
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
            เปรียบเทียบบัตรทุกประเภท รวมถึงบัตรสำหรับนักท่องเที่ยว
          </h3>
          <p className={styles.bodyText}>
            ตารางด้านล่างเปรียบเทียบบัตร 8 ประเภท ทั้งสถานที่จำหน่าย ราคาเริ่มต้น อายุการใช้งาน และการใช้งานบนโทรศัพท์มือถือ พร้อมข้อความจากผู้ให้บริการและวันที่ตรวจสอบ หากผู้ให้บริการไม่ได้ระบุข้อมูลตัวเลข จะมีหมายเหตุไว้ในตาราง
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
          <h2 className={styles.sectionTitle}>ก่อนเริ่มใช้บัตร IC: เดินทางจากสนามบินและรถไฟใต้ดิน</h2>
          <p className={styles.bodyText}>
            บัตร IC จ่ายตามการใช้จริง ด้านล่างคือเส้นทางที่ควรซื้อตั๋วแยกแทนการใช้บัตร IC และที่พักใกล้เส้นทางรถไฟที่คุณจะใช้บ่อยที่สุด
          </p>
          <div className={styles.sameDayGrid}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินนาริตะ → โตเกียว</span>
              <span className={styles.sameDayTitle}>{"ตั๋ว Keisei Skyliner"}</span>
              <span className={styles.sameDayWhy}>ตั๋วรถไฟแบบระบุที่นั่งจากนาริตะไปอุเอโนะ จองก่อนเดินทาง แล้วใช้บัตร IC เดินทางในเมือง</span>
              <span className={styles.sameDayCta}>ดู Skyliner →</span>
            </KlookLink>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>พาสรถไฟใต้ดินโตเกียว</span>
              <span className={styles.sameDayTitle}>{"Tokyo Subway Ticket (24 / 48 / 72 ชม.)"}</span>
              <span className={styles.sameDayWhy}>ใช้บริการรถไฟใต้ดิน Tokyo Metro และ Toei ได้ไม่จำกัดเที่ยวภายใน 24, 48 หรือ 72 ชม. ประหยัดกว่าการจ่ายค่าโดยสารด้วยบัตร IC หากเดินทางหลายเที่ยวต่อวัน</span>
              <span className={styles.sameDayCta}>ดู Tokyo Subway Ticket →</span>
            </KlookLink>
            <KlookLink href={HANEDA_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินฮาเนดะ → โตเกียว</span>
              <span className={styles.sameDayTitle}>{"รถบัสลีมูซีนสนามบินฮาเนดะ"}</span>
              <span className={styles.sameDayWhy}>รถบัสจากอาคารผู้โดยสารของฮาเนดะไปชินจูกุ อิเคบุคุโระ ดิสนีย์รีสอร์ต และจุดจอดตามโรงแรม ไม่ต้องขนสัมภาระไปเปลี่ยนรถระหว่างทาง</span>
              <span className={styles.sameDayCta}>ดูรถบัสฮาเนดะ →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.shinjuku, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>ที่พักในโตเกียว</span>
              <span className={styles.sameDayTitle}>{"โรงแรมย่านชินจูกุ"}</span>
              <span className={styles.sameDayWhy}>ชินจูกุเป็นจุดเชื่อมต่อของรถไฟ JR, Tokyo Metro, Toei และรถไฟเอกชน ในวันที่เดินทางด้วยบัตร IC ส่วนใหญ่จึงสามารถเดินทางได้โดยไม่ต้องเปลี่ยนขบวน</span>
              <span className={styles.sameDayCta}>ดูโรงแรมบน Klook →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            ลิงก์ด้านบนไปที่ Klook เราได้รับค่าคอมมิชชันจาก Klook โดยคุณไม่ต้องจ่ายเพิ่ม ราคาและความพร้อมในการจองเป็นไปตามข้อมูลบน Klook โปรดเลือกวันเดินทางในหน้าจองเพื่อตรวจสอบ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>คำตอบสั้น ๆ</span>
          <h2 className={styles.sectionTitle}>บัตร IC ในญี่ปุ่นคืออะไร</h2>
          <p className={styles.bodyText}>
            คือบัตรสมาร์ทการ์ดแบบเติมเงินที่ใช้แตะจ่ายค่าโดยสาร และใช้เป็นเงินอิเล็กทรอนิกส์ได้ด้วย เติมเงินสดเข้าบัตร แตะบัตรที่เครื่องอ่านบัตรตรงประตูตรวจตั๋วทั้งขาเข้าและขาออก ระบบจะหักค่าโดยสารเอง ไม่ต้องตรวจสอบตารางค่าโดยสาร ไม่ต้องซื้อตั๋ว และไม่ต้องเตรียมเหรียญ
          </p>
          <p className={styles.bodyText}>
            สิ่งที่ควรรู้คือ คุณแทบไม่ต้องกังวลว่าจะเลือกบัตรของเครือข่ายใด บัตร 10 ประเภท ได้แก่ Kitaca, PASMO, Suica, TOICA, manaca, ICOCA, PiTaPa, SUGOCA, nimoca และ Hayakaken ใช้ร่วมกันได้ตั้งแต่ 23 มี.ค. 2013 บัตร Suica ที่ซื้อที่นาริตะจึงใช้ผ่านประตูตรวจตั๋วที่ฟุกุโอกะได้ และ ICOCA ที่ซื้อที่สนามบินคันไซก็ผ่านประตูที่โตเกียวได้ สิ่งที่ต้องเลือกคือ<em>ประเภทบัตร</em>: บัตรที่มีเงินมัดจำ ¥500 ซึ่งคืนได้ บัตรสำหรับนักท่องเที่ยวที่ใช้ได้ 28 วันและไม่สามารถขอคืนเงินได้ หรือบัตรที่อยู่ในโทรศัพท์เท่านั้น
          </p>
          <p className={styles.bodyText}>
            นอกจากใช้ชำระค่าโดยสารแล้ว ยังใช้บัตรชำระเงินที่ร้านค้าที่มีเครื่องหมาย IC ได้ด้วย 7-Eleven ระบุการชำระเงินด้วยบัตร IC ควบคู่กับบัตรเครดิตและการสแกนจ่าย ตู้จำหน่ายเครื่องดื่มอัตโนมัติแบบ multi-money ของ Coca-Cola ระบุว่ารองรับบัตรทั้ง 10 ประเภท และ km Taxi ในโตเกียวก็ระบุบัตร IC 10 แบรนด์ แต่ Coca-Cola ระบุชัดว่าแต่ละเครื่องรับบัตรต่างกัน บัตรเครดิตใช้แทนได้ที่ไหนและที่ไหนใช้ไม่ได้ ดูได้ในคู่มือ{" "}
            <Link href="/guides/money/contactless-payment-japan" style={linkStyle}>
              การแตะบัตรจ่ายเงินในญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            แยกตามสถานที่
          </p>
        </section>

        {/* R02 (31 Dec 2026): the English page's "What Is an ICOCA Card?" section (id="icoca"). */}
        <section id="icoca" className={styles.comparisonSection} style={{ scrollMarginTop: "80px" }}>
          <span className={styles.sectionLabel}>ICOCA</span>
          <h2 className={styles.sectionTitle}>บัตร ICOCA คืออะไร</h2>
          <p className={styles.bodyText}>
            ICOCA คือบัตร IC แบบเติมเงินของ JR West สำหรับโอซาก้า เกียวโต และพื้นที่คันไซ ราคา ¥2,000 รวมเงินมัดจำ ¥500 (ใช้ได้
            ¥1,500) ซื้อด้วยเงินสดที่ห้องขายตั๋วและเครื่องขายตั๋วที่มีเครื่องหมาย ICOCA ของ JR West และใช้ได้กับรถไฟ รถบัส
            และร้านที่มีเครื่องหมาย IC ทั่วญี่ปุ่น นักท่องเที่ยวที่ใช้พาสปอร์ตต่างประเทศซื้อ ICOCA ลายสำหรับนักท่องเที่ยวได้ที่ห้องขายตั๋วสถานี
            Kansai-airport และผู้ใช้ iPhone เพิ่ม ICOCA ในแอป Wallet ได้โดยไม่มีเงินมัดจำ ตรวจสอบข้อมูลเมื่อ {ICOCA_CHECKED}
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ICOCA</th>
                    <th>ข้อมูลทางการจาก JR West และอื่น ๆ</th>
                    <th>แหล่งที่มา</th>
                  </tr>
                </thead>
                <tbody>
                  {icocaRows.map((row) => (
                    <tr key={row.item} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "130px" }}>{row.item}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "280px" }}>{row.value}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)", minWidth: "140px" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            ตรวจสอบล่าสุด: {ICOCA_CHECKED_ISO} <Src href={SOURCES.icoca}>JR West ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaApplePay}>ICOCA บน Apple Pay</Src>, <Src href={SOURCES.icocaBuy}>วิธีซื้อ ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaRefund}>การคืนบัตร ICOCA</Src>, <Src href={SOURCES.mobileIcoca}>Mobile ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaHarukaEnd}>ประกาศ JR West 26 กรกฎาคม 2023</Src>,{" "}
            <Src href={SOURCES.harukaOneWay}>WEST QR HARUKA One-way Ticket</Src>,{" "}
            <Src href={SOURCES.kansaiOnePass}>KANSAI ONE PASS</Src> และ{" "}
            <Src href={SOURCES.kansaiOnePassEnd}>ประกาศหยุดขาย</Src>
          </SourceNote>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>ICOCA &amp; HARUKA ยังขายอยู่ไหม</h3>
          <p className={styles.bodyText}>
            ไม่ขายแล้ว JR West หยุดขายชุด ICOCA &amp; HARUKA เมื่อ 30 กันยายน 2023 โดยให้เหตุผลว่าผู้โดยสารมี ICOCA กันมากขึ้น
            ตอนนี้ต้องซื้อแยกกัน: ICOCA ซื้อที่สถานี Kansai-airport ส่วน HARUKA ซื้อเป็น WEST QR HARUKA One-way Ticket (ผู้ใหญ่
            ไปเกียวโต ¥2,700, โอซาก้าหรือชินโอซาก้า ¥1,900, เทนโนจิ ¥1,600) ซึ่ง JR West ขายผ่านบริษัทนำเที่ยวนอกญี่ปุ่น
            ไม่ได้ขายที่สถานี ส่วน KANSAI ONE PASS (¥3,000) บัตรนักท่องเที่ยวแบบ ICOCA ก็เลิกออกบัตรใหม่แล้ว
            และสิทธิพิเศษจะสิ้นสุดในเดือนมีนาคม 2027 ตรวจสอบข้อมูลเมื่อ {ICOCA_CHECKED}
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>คืนบัตร ICOCA อย่างไร</h3>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>
              นำบัตรไปที่สถานี JR West ในพื้นที่ ICOCA ได้แก่ Midori-no-madoguchi หรือเครื่องขายตั๋วสีชมพูสำหรับ ICOCA
              แบบไม่ลงชื่อที่ยอดคืนต่ำกว่า ¥10,000 ไม่รับดำเนินการเวลา 0:50–5:00
            </li>
            <li>
              จะได้ยอดคงเหลือหักค่าธรรมเนียม ¥220 บวกเงินมัดจำ ¥500 เช่น ยอด ¥1,000 ได้คืน ¥1,280 ถ้ายอด ¥220 หรือน้อยกว่า
              ได้คืนเฉพาะ ¥500
            </li>
            <li>ICOCA ในแอป Wallet ไม่มีเงินมัดจำและคืนเงินผ่าน Apple Wallet ไม่ได้ จึงควรใช้ยอดให้หมด</li>
          </ol>
          <SourceNote>ตรวจสอบจากหน้าการคืนบัตร ICOCA ของ JR West เมื่อ {ICOCA_CHECKED}</SourceNote>
          <Buttons items={[{ label: "ดูตั๋ว JR HARUKA บน Klook →", url: HARUKA_URL }]} marginTop="0.75rem" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>นักท่องเที่ยวควรซื้อบัตร IC ใบไหนในปี 2026</h2>
          <p className={styles.bodyText}>
            ถ้าใช้ iPhone ให้ใช้ Suica, PASMO หรือ ICOCA ในแอป Wallet (ไม่มีเงินมัดจำ) ถ้าไม่ใช้ ให้ซื้อ Welcome Suica หรือ TOURIST PASMO สำหรับการเที่ยวญี่ปุ่นครั้งเดียวโดยเดินทางเข้าทางสนามบินนาริตะหรือฮาเนดะ หรือซื้อ ICOCA ราคา ¥2,000 รวมเงินมัดจำ ¥500 ถ้าเข้าทางสนามบินคันไซหรือจะกลับมาอีก ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            เริ่มจากเลือกว่าต้องการบัตรที่มีวันหมดอายุหรือบัตรที่สามารถขอคืนเงินได้ ถ้าอยู่โตเกียวไม่ถึง 4 สัปดาห์และไม่มีแผนกลับมา: ใช้ <strong>Welcome Suica</strong> หรือ <strong>TOURIST PASMO</strong> ที่ไม่มีเงินมัดจำ (28 วัน ไม่สามารถขอคืนยอดเงินคงเหลือได้) หรือแอป <strong>Welcome Suica Mobile</strong> บน iPhone (180 วัน) ถ้าเดินทางเข้าญี่ปุ่นทางคันไซ อยู่นานกว่านั้น หรือจะกลับมาอีก: ใช้ <strong>ICOCA</strong>, <strong>Suica</strong> หรือ <strong>PASMO</strong> ที่มีเงินมัดจำ ¥500 ซึ่งยอดเงินคงเหลือไม่มีวันหมดอายุ หากเลือกระหว่าง Suica กับ PASMO สามารถซื้อบัตรที่มีจำหน่าย ณ สถานีที่คุณอยู่ได้เลย
          </p>
          <p className={styles.bodyText}>
            ตามเงื่อนไขของผู้ให้บริการ บัตรทั้งสองประเภทมีเงื่อนไขการใช้งานเหมือนกัน: มีเงินมัดจำ ¥500 อยู่ในราคา หักค่าธรรมเนียม ¥220 จากยอดเงินคงเหลือเมื่อคืนบัตรโดยจะได้รับเงินมัดจำ ¥500 คืนเสมอ ยอดเงินในบัตรสูงสุด ¥20,000 และใช้ได้ทั่วประเทศเหมือนกัน PASMO ตั้งราคาบัตรใหม่ ¥1,000 รวมเงินมัดจำ และ Suica ก็ขายแบบเดียวกันที่เครื่องของ JR East
          </p>
          <p className={styles.bodyText}>
            ความแตกต่างหลักอยู่ที่พื้นที่ที่สามารถซื้อบัตรได้ <strong>Suica</strong> ขายที่เครื่องจำหน่ายตั๋ว JR East ในพื้นที่ Suica หากเดินทางมาถึงสถานี JR ก็สามารถซื้อ Suica ได้ <strong>PASMO</strong> ขายโดยผู้ประกอบการขนส่งที่ร่วมให้บริการ PASMO ได้แก่ Tokyo Metro, Toei รถไฟเอกชน และบริษัทรถบัส ซึ่งจุดขายต่างกันตามผู้ให้บริการ เว็บไซต์ PASMO จึงแนะนำให้ตรวจสอบข้อมูลจากเว็บไซต์ของผู้ให้บริการแต่ละราย <strong>ICOCA</strong> เป็นบัตรของ JR West และเป็นใบที่ JR West แนะนำให้นักเดินทางที่ลงสนามบินคันไซ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สิ่งที่เปลี่ยนไป</span>
          <h2 className={styles.sectionTitle}>ญี่ปุ่นมีบัตร IC ใหม่ไหม</h2>
          <p className={styles.bodyText}>
            มี คือ <strong>TOURIST PASMO</strong> ที่เปิดตัวเพื่อทดแทน PASMO PASSPORT ราคา ¥2,000 ที่ Skyliner &amp; Keisei Information Center ในสถานีอาคาร 1 และอาคาร 2 ของนาริตะ และ ¥1,000 ถึง ¥10,000 จากเครื่องจำหน่ายตั๋ว Keikyu ที่ฮาเนดะ ไม่มีเงินมัดจำ ใช้ได้ 28 วัน และไม่สามารถขอคืนยอดเงินคงเหลือได้ PASMO แจ้งว่ายกเลิกข้อกำหนดของ PASMO PASSPORT ตั้งแต่ 4 ต.ค. 2024 และประกาศบัตรใหม่ในประกาศวันที่ 17 เม.ย. 2026 ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            นอกจากนี้ยังมีการเปลี่ยนแปลงเกี่ยวกับการใช้บัตร IC บนโทรศัพท์มือถืออีก 2 เรื่อง แอป <strong>Welcome Suica Mobile</strong> ของ JR East ออกบัตร Suica บน iPhone โดยมีอายุการใช้งาน 180 วันโดยไม่มีเงินมัดจำ (ตรวจสอบเมื่อ {RECHECKED}) และตั้งแต่ 17 มี.ค. 2026 ใส่ <strong>TOICA</strong> ใน iPhone หรือ Android ได้ โดย JR West เป็นผู้ออกบัตรภายใต้ชื่อ &ldquo;ICOCA (TOICA model)&rdquo; (ข้อมูลจาก JR Central ตรวจสอบเมื่อ {TODAY}) และบัตรทั่วไปกลับมาขายแล้ว: Suica และ PASMO แบบไม่ระบุชื่อหยุดขายในเดือน มิ.ย. 2023 และแบบระบุชื่อหยุดขายในเดือน ก.ค. 2023 เพราะขาดแคลนเซมิคอนดักเตอร์ แบบระบุชื่อกลับมาขายเมื่อ 1 ก.ย. 2024 และแบบไม่ระบุชื่อเมื่อ 1 มี.ค. 2025 ปัจจุบันจึงสามารถซื้อบัตรที่สถานีได้ตามปกติ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>นอกโตเกียว</span>
          <h2 className={styles.sectionTitle}>ใช้ ICOCA ในโตเกียวได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ ICOCA, Suica, PASMO และ TOICA เป็น 4 ใน 10 ประเภทของบัตร IC ที่รองรับการใช้งานร่วมกันที่เริ่มเมื่อ 23 มี.ค. 2013 ICOCA ที่ซื้อที่สนามบินคันไซจึงใช้กับ JR East, Tokyo Metro, Toei และรถบัสในโตเกียวได้ และ Suica ที่ซื้อที่นาริตะก็ใช้กับ Osaka Metro รถไฟใต้ดินเกียวโต รถประจำทางในเมืองเกียวโต และ JR West ได้เช่นกัน ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            มีข้อจำกัด 2 ข้อ ไม่สามารถใช้บัตร IC เดินทางข้ามเขตให้บริการของบัตร IC ในเที่ยวเดียวได้ โตเกียวไปโอซาก้าจึงต้องซื้อตั๋วชินคันเซ็น และต้องนำบัตรไปคืนที่ผู้ให้บริการที่ออกบัตรเพื่อรับเงินมัดจำ ¥500: ICOCA คืนที่เคาน์เตอร์จำหน่ายตั๋ว JR West ส่วน Suica คืนได้เฉพาะที่สถานี JR East ถ้าต้องการเงินมัดจำคืน ให้คืน ICOCA ก่อนออกจากคันไซ หรือเก็บไว้ใช้ทริปหน้า ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            ในเกียวโต บัตร IC มักถูกกว่า: รถบัสเมืองเที่ยวละ ¥230 และ Subway &amp; Bus 1-Day Pass ราคา ¥1,100 พาสจึงเริ่มคุ้มค่าเมื่อเดินทางตั้งแต่ 5 เที่ยวขึ้นไป{" "}
            <Link href="/guides/transport/kyoto-subway-bus-pass" style={linkStyle}>
              คู่มือพาสรถไฟใต้ดินและรถบัสเกียวโต (ภาษาอังกฤษ)
            </Link>{" "}
            มีตัวอย่างการคำนวณค่าเดินทางสำหรับวันที่เที่ยวชมวัด และสำหรับโอซาก้า{" "}
            <Link href="/th/guides/transport/osaka-metro-pass" style={linkStyle}>
              คู่มือตั๋วรถไฟใต้ดินโอซาก้า 1 วัน
            </Link>{" "}
            เปรียบเทียบค่าเดินทางในลักษณะเดียวกัน โดยใช้ค่าโดยสารเที่ยวละ ¥240
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ICOCA vs TOICA</span>
          <h2 className={styles.sectionTitle}>ICOCA กับ TOICA ต่างกันอย่างไร</h2>
          <p className={styles.bodyText}>
            ต่างกันแค่ผู้ออกบัตรและพื้นที่หลัก: ICOCA เป็นบัตรของ JR West (โอซาก้า เกียวโต สนามบินคันไซ) และ TOICA เป็นของ JR Central (นาโกย่า ชิซึโอกะ) ทั้งคู่ราคา ¥2,000 รวมเงินมัดจำ ¥500 และใช้ได้ในทุกพื้นที่บัตร IC ของญี่ปุ่น ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            เงื่อนไขแทบจะเหมือนกันทุกข้อ JR Central จำหน่ายบัตร TOICA เพียงรูปแบบเดียว ในราคา ¥2,000 ในจำนวนนี้ ¥500 เป็นเงินมัดจำ จึงมียอดในบัตร ¥1,500 ส่วน JR West ขาย ICOCA ลายสำหรับนักท่องเที่ยวที่ห้องขายตั๋วสถานีสนามบินคันไซราคา ¥2,000 รวม ¥500 ให้ผู้ถือหนังสือเดินทางต่างประเทศ โดยจำกัดคนละ 1 ใบ เมื่อคืนบัตร TOICA จะได้รับยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 พร้อมเงินมัดจำ ¥500 (ถ้าเหลือ ¥220 หรือน้อยกว่าได้คืนแค่ ¥500) ใช้หลักการคำนวณเงินคืนเช่นเดียวกับ ICOCA การใช้งานบัตรทั้งสองประเภทบนโทรศัพท์มือถือได้รวมเป็นรูปแบบเดียวกันแล้ว: ตั้งแต่ 17 มี.ค. 2026 TOICA ที่เพิ่มในแอป Wallet หรือออกบัตรผ่านแอป Mobile ICOCA จะเป็น &ldquo;ICOCA (TOICA model)&rdquo; ที่ JR West ดูแล และ ICOCA ในแอป Wallet ขอคืนเงินผ่านแอป Wallet ไม่ได้ เลือกซื้อบัตรที่มีจำหน่ายในสนามบินหรือสถานีที่คุณเดินทางไปถึง: หากเดินทางมาถึงคันไซ ให้ซื้อ ICOCA หากเริ่มเดินทางจากนาโกย่า ให้ซื้อ TOICA
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} จาก <Src href={SOURCES.icoca}>JR West ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaApplePay}>ICOCA บน Apple Pay</Src>, <Src href={SOURCES.toicaBuy}>การซื้อ TOICA ของ JR Central</Src>,{" "}
            <Src href={SOURCES.toicaRefund}>การคืนบัตร TOICA</Src>, <Src href={SOURCES.toicaIos}>TOICA บน iPhone</Src>
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>โทรศัพท์</span>
          <h2 className={styles.sectionTitle}>เพิ่มบัตร Suica บน iPhone โดยใช้บัตรชำระเงินที่ออกในต่างประเทศได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้: iPhone 7 ขึ้นไปเพิ่ม Suica ใบใหม่ในแอป Wallet ได้โดยไม่มีเงินมัดจำ ¥500 และเติมเงินจากบัตรที่ลงทะเบียนไว้ใน Apple Pay ส่วนแอป Welcome Suica Mobile ของ JR East (iOS 17.2 ขึ้นไป 180 วัน ไม่สามารถขอคืนยอดเงินคงเหลือได้) เติมเงิน &ldquo;ผ่านบัตรเครดิตที่ลงทะเบียนไว้ใน Apple Pay&rdquo; ทั้ง JR East และ Apple ไม่ได้ระบุว่ารองรับบัตรที่ออกในต่างประเทศของเครือข่ายใดบ้าง จึงควรพกเงินเยนสำรองไว้บ้าง เพราะ Suica ที่เป็นบัตรแบบกายภาพเติมเงินได้ด้วยเงินสดเท่านั้น ส่วนโทรศัพท์ Android ที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้: PASMO ระบุว่าเครื่องแบบนี้ใช้กับ Mobile PASMO ไม่ได้ และ Welcome Suica Mobile ใช้ได้เฉพาะ iPhone ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} จาก <Src href={SOURCES.welcomeSuicaMobile}>JR East Welcome Suica Mobile</Src>,{" "}
            <Src href={SOURCES.welcomeSuicaMobileApp}>Welcome Suica Mobile บน App Store</Src>,{" "}
            <Src href={SOURCES.suica}>JR East Suica (เติมเงินด้วยเงินสดเท่านั้น)</Src>, <Src href={SOURCES.pasmoVisitors}>PASMO สำหรับนักท่องเที่ยว</Src>
          </p>
          <p className={styles.bodyText}>
            บน iPhone สร้างบัตรใบใหม่ในแอป Wallet ได้โดยไม่จำเป็นต้องมีบัตรแบบกายภาพ ขั้นตอนตามคำแนะนำของ Apple คือ เพิ่ม → บัตรโดยสาร → เลือก <strong>Suica, PASMO, ICOCA หรือ TOICA</strong> → เพิ่มบัตรใหม่ → เลือกจำนวนเงิน ไม่มีเงินมัดจำ ¥500 เพราะไม่มีบัตรให้คืน และโหมดด่วน (Express Mode) ที่ให้ผ่านประตูตรวจตั๋วได้โดยไม่ต้องปลดล็อกโทรศัพท์จะเปิดใช้งานโดยอัตโนมัติสำหรับบัตรโดยสารใบแรก และสามารถเปิดใช้งานได้ครั้งละ 1 ใบ ถ้าใช้ Android ควรตรวจสอบว่าโทรศัพท์รองรับการใช้งานหรือไม่ก่อนเดินทางไปญี่ปุ่น: PASMO ระบุว่าเครื่องที่ซื้อนอกญี่ปุ่นโดยทั่วไปใช้ไม่ได้ และ Welcome Suica Mobile ใช้ได้เฉพาะ iPhone จนกว่าเวอร์ชันสำหรับ Samsung Galaxy ที่ JR East วางแผนไว้ในครึ่งแรกของปี 2027 จะออก ตรวจสอบข้อมูลเมื่อ {RECHECKED}
          </p>
          <p className={styles.bodyText}>
            การใช้บัตรบนโทรศัพท์มือถือยังช่วยให้ไม่ต้องเติมเงินด้วยเงินสดเหมือนบัตรแบบกายภาพ: Suica บนโทรศัพท์เติมเงินจากบัตรชำระเงินในแอป Wallet ถ้าบัตรนั้นเป็นบัตร Wise{" "}
            <Link href="/th/guides/money/wise-card-japan" style={linkStyle}>
              คู่มือใช้บัตร Wise ในญี่ปุ่น
            </Link>{" "}
            อธิบายค่าธรรมเนียมแลกเงินและวงเงินถอนเงินจากตู้ ATM โดยไม่เสียค่าธรรมเนียมของบัตรนี้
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
            ต้องมี JAPAN RAIL PASS ใช้ได้กับ JR เท่านั้น Tokyo Metro, Toei Subway รถไฟเอกชนทุกสาย และรถบัสในเมืองเกือบทั้งหมดจึงใช้พาสไม่ได้ รวมถึงร้านสะดวกซื้อ ตู้จำหน่ายเครื่องดื่มอัตโนมัติ และแท็กซี่ ในวันที่เที่ยวชมโตเกียว การเดินทางส่วนใหญ่มักใช้ระบบขนส่งเหล่านี้ และใช้พาสจ่ายไม่ได้เลย
          </p>
          <p className={styles.bodyText}>
            เมื่อเปรียบเทียบค่าใช้จ่ายแล้ว จะเห็นความแตกต่างได้อย่างชัดเจน JAPAN RAIL PASS แบบ Ordinary สำหรับ 7 วันทั่วประเทศราคา ¥50,000 เมื่อซื้อออนไลน์ หรือ ¥53,000 ถ้าซื้อใบแลกพาส (Exchange Order) จากตัวแทนจำหน่ายในต่างประเทศ (ตรวจสอบเมื่อ {PASS_CHECKED}) ส่วนบัตร IC ที่ใช้ควบคู่กันมีเงินมัดจำเพียง ¥500 ซึ่งสามารถขอคืนได้{" "}
            <Link href="/th/guides/transport/jr-pass-guide" style={linkStyle}>
              คู่มือ JR Pass
            </Link>{" "}
            เปรียบเทียบราคาพาสกับค่าโดยสารตามเส้นทางที่คุณจะเดินทางจริง
          </p>
          <KlookPicks items={jrPassPaths} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>คำนวณ</span>
          <h2 className={styles.sectionTitle}>บัตร IC กับพาสรถไฟใต้ดิน แบบไหนถูกกว่า</h2>
          <p className={styles.bodyText}>
            ในวันเดินทางทั่วไป การใช้บัตร IC ประหยัดกว่า ส่วนกรณีที่พาสคุ้มกว่าสามารถคำนวณได้อย่างชัดเจน ค่าโดยสารสำหรับผู้ใหญ่ของ Tokyo Metro เมื่อชำระด้วยบัตร IC อยู่ระหว่าง ¥178 สำหรับ 1–6 กม. ถึง ¥324 สำหรับ 28–40 กม. หากเดินทางระยะสั้น 3–4 เที่ยวและชำระด้วยบัตร IC จะเสียค่าโดยสารประมาณ ¥550–¥700 พาส 24 ชม. ราคา ¥1,000 จะเริ่มคุ้มค่าเมื่อเดินทางประมาณ 5–6 เที่ยวต่อวัน และประมาณ 4 เที่ยวต่อวันสำหรับบัตร 72 ชม. ราคา ¥2,000 ใช้ทั้งสองอย่าง: พาสในวันที่นั่งรถไฟใต้ดินมาก และใช้บัตร IC สำหรับรถไฟ JR รถบัส และบริการอื่น ๆ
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
            ค่าโดยสารโตเกียวตรวจสอบเมื่อ {CHECKED} โอซาก้าเมื่อ {OSAKA_CHECKED} ค่าโดยสารเกียวโตจากคู่มือพาสเกียวโตของเรา การคำนวณอ้างอิงค่าโดยสารสำหรับระยะทางสั้นที่สุด ถ้านั่งไกลขึ้น พาสจะยิ่งคุ้มกว่าในทุกแผนการเดินทาง
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>เปรียบเทียบพาสแต่ละประเภทกับการใช้บัตร IC</h3>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ตัวเลือก</th>
                    <th>ราคา</th>
                    <th>เริ่มคุ้มเมื่อ</th>
                    <th>ใช้บริการอะไรได้บ้าง</th>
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
            มีข้อควรพิจารณาอีก 2 ประการที่ไม่สามารถตัดสินได้จากราคาเพียงอย่างเดียว Tokyo Subway Ticket ใช้กับ Tokyo Metro และ Toei ได้ แต่<strong>ใช้กับ JR ไม่ได้</strong> จึงนั่งรถไฟสายยามาโนเตะ (Yamanote Line) ไม่ได้และยังต้องมีบัตร IC และขายให้นักท่องเที่ยวต่างชาติและนักท่องเที่ยวชาวญี่ปุ่นที่เดินทางมาจากนอกเขตโตเกียวเท่านั้น โดยจะมีการตรวจสอบหนังสือเดินทางเมื่อซื้อพาสในญี่ปุ่น{" "}
            <Link href="/th/guides/attractions/tokyo-subway-ticket" style={linkStyle}>
              คู่มือ Tokyo Subway Ticket
            </Link>{" "}
            และ{" "}
            <Link href="/th/guides/transport/osaka-metro-pass" style={linkStyle}>
              คู่มือตั๋วรถไฟใต้ดินโอซาก้า 1 วัน
            </Link>{" "}
            มีรายละเอียดการคำนวณจุดคุ้มทุน{" "}
            <Link href="/th/guides/transport/tokyo-transportation" style={linkStyle}>
              คู่มือการเดินทางในโตเกียว
            </Link>{" "}
            คำนวณค่าเดินทางต่อวันเมื่อใช้บัตร IC กับ Tokyo Metro, Toei และ JR และบอกว่าเมื่อไรควรนั่งรถบัสหรือแท็กซี่ ส่วน{" "}
            <Link href="/guides/transport" style={linkStyle}>
              คู่มือการเดินทางในญี่ปุ่น (ภาษาอังกฤษ)
            </Link>{" "}
            เทียบราคาพาสรถไฟและตั๋วรถไฟสนามบินที่ไม่สามารถใช้บัตร IC แทนได้
          </p>
          <KlookPicks items={passPaths} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            ค่าโดยสาร Tokyo Metro และราคา Tokyo Subway Ticket ตรวจสอบข้อมูลจาก tokyometro.jp เมื่อ {CHECKED} ตัวเลขของโอซาก้าตรวจสอบข้อมูลจาก subway.osakametro.co.jp และ osp.osaka-info.jp เมื่อ {OSAKA_CHECKED} เราไม่ระบุราคาบน Klook เนื่องจากราคาแตกต่างกันตามวันที่เดินทาง โปรดดูในหน้าจอง
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เมื่อเดินทางถึง</span>
          <h2 className={styles.sectionTitle}>ซื้อบัตร IC ที่สนามบินได้ที่ไหน</h2>
          <p className={styles.bodyText}>
            <strong>นาริตะและฮาเนดะ</strong> JR East ขาย Welcome Suica จากเครื่องจำหน่ายบัตรโดยเฉพาะที่สถานีสนามบินนาริตะอาคาร 1 สถานีสนามบินนาริตะสำหรับอาคารผู้โดยสาร 2 และ 3 และสถานีรถไฟสนามบินฮาเนดะ อาคารผู้โดยสาร 3 และขายที่เคาน์เตอร์ของ JR EAST Travel Service Center ที่นั่น และที่โตเกียว ชิบุยะ ชินจูกุ อิเคบุคุโระ อุเอโนะ โยโกฮาม่า เซนได รวมถึง JAPAN RAIL CAFÉ TOKYO และ TAKANAWA GATEWAY Travel Service Center ส่วน PASMO จำหน่ายบัตร TOURIST PASMO ราคา ¥2,000 ที่ SKYLINER &amp; KEISEI INFORMATION CENTER ในสถานีอาคาร 1 และอาคาร 2 ของนาริตะ และ ¥1,000 ถึง ¥10,000 จากเครื่องจำหน่ายตั๋ว Keikyu ที่ฮาเนดะอาคาร 1 และ 2 และอาคาร 3 ซึ่งรับบัตรเครดิต (ตรวจสอบเมื่อ {RECHECKED}) บัตรทั้งสองประเภทไม่มีเงินมัดจำและไม่สามารถขอคืนยอดเงินคงเหลือได้
          </p>
          <p className={styles.bodyText}>
            <strong>คันไซ</strong> JR West แนะนำให้นักเดินทางไปที่เคาน์เตอร์จำหน่ายตั๋ว JR (Midori-no-madoguchi) ที่สถานีสนามบินคันไซ ICOCA ใบใหม่ราคา ¥2,000 รวมเงินมัดจำ ¥500 มียอดในบัตร ¥1,500 ในบรรดาสนามบินทั้งสามแห่ง คันไซเป็นสนามบินเดียวที่จำหน่ายบัตรแบบมีเงินมัดจำแทนบัตรที่มีวันหมดอายุ
          </p>
          <p className={styles.bodyText}>
            สิ่งที่ต้องซื้อแยกจากการใช้บัตร IC คือตั๋วรถไฟด่วนสนามบิน รถไฟด่วนทุกขบวนด้านล่างต้องซื้อตั๋วแบบระบุที่นั่งแยกจากค่าโดยสาร การแตะบัตรผ่านประตูตรวจตั๋วเพียงอย่างเดียวจึงไม่ถือเป็นการจองที่นั่ง จึงควรเตรียมไว้ก่อนเดินทางถึง ดูประกอบกับ{" "}
            <Link href="/th/guides/transport/tokyo-airport-transfer" style={linkStyle}>
              การเทียบการเดินทางจากสนามบินโตเกียว
            </Link>{" "}
            และ{" "}
            <Link href="/th/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>
              Haruka กับ Rapi:t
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
            รถไฟ รถไฟใต้ดิน และรถบัสในทุกพื้นที่บัตร IC ของญี่ปุ่น รวมถึงร้านสะดวกซื้อ ตู้จำหน่ายเครื่องดื่มอัตโนมัติ และตู้ล็อกเกอร์ฝากสัมภาระที่มีเครื่องหมาย IC JR East ระบุว่า Welcome Suica ใช้ได้กับรถไฟ รถบัส ร้านค้า และตู้จำหน่ายเครื่องดื่มอัตโนมัติทั่วประเทศที่มีสัญลักษณ์แสดงการรองรับบัตร IC ร่วมกัน ยกเว้นร้านค้าในพื้นที่ PiTaPa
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
            ข้อกำหนดเกี่ยวกับเครือข่าย การใช้บริการรถบัส ตู้ล็อกเกอร์ และพื้นที่ให้บริการ ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} จาก{" "}
            <Src href={SOURCES.welcomeSuica}>JR East Welcome Suica</Src>, <Src href={SOURCES.suica}>JR East Suica</Src>,{" "}
            <Src href={SOURCES.pasmoVisitors}>PASMO สำหรับนักท่องเที่ยว</Src> และ <Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src> (ยอดสูงสุดเมื่อเติมเงินบนรถบัส ¥10,001) ส่วนร้านค้า ตู้จำหน่ายเครื่องดื่มอัตโนมัติ และแท็กซี่ มาจากรายชื่อที่ตรวจสอบไว้สำหรับ{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={linkStyle}>
              คู่มือเงินสดหรือบัตร (ภาษาอังกฤษ)
            </Link>{" "}
            เมื่อ 27 ต.ค. 2026
          </SourceNote>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>บัตร IC vs บัตรเครดิต</span>
          <h2 className={styles.sectionTitle}>เมื่อใช้บัตร Visa แบบแตะจ่ายได้แล้ว ยังจำเป็นต้องมีบัตร IC ไหม</h2>
          <p className={styles.bodyText}>
            ต้องมี อย่างน้อยในโตเกียว ตอนนี้สามารถใช้บัตร Visa แบบไร้สัมผัสแตะผ่านประตูตรวจตั๋วของ Tokyo Metro, Toei และผู้ให้บริการรถไฟในภูมิภาคคันโตอีก 9 ราย (54 สาย 729 สถานี ตั้งแต่ 25 มี.ค. 2026) รวมถึง Osaka Metro, Nankai และรถไฟใต้ดินเมืองฟุกุโอกะได้ แต่ JR East ไม่ปรากฏในรายชื่อผู้ให้บริการอย่างเป็นทางการทั้งสองรายการ รถไฟสายยามาโนเตะ (Yamanote Line) และ Narita Express จึงยังต้องใช้บัตร IC หรือตั๋ว การจ่ายเงินในร้านค้า ร้านอาหาร และโรงแรม ดูที่{" "}
            <Link href="/guides/money/contactless-payment-japan" style={linkStyle}>
              คู่มือการแตะบัตรจ่ายเงิน (ภาษาอังกฤษ)
            </Link>{" "}
            ตารางนี้เปรียบเทียบการใช้บัตรที่ประตูตรวจตั๋วเท่านั้น
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>สถานที่</th>
                    <th>บัตร IC (Suica, PASMO, ICOCA)</th>
                    <th>ชำระเงินด้วยบัตร Visa แบบแตะจ่าย</th>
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
            ตรวจสอบข้อมูลล่าสุดเมื่อ {LAST_CHECKED_ISO} จาก <Src href={SOURCES.tokyoMetroTap}>Tokyo Metro: การชำระค่าโดยสารแบบแตะจ่ายของผู้ให้บริการรถไฟ 11 รายในภูมิภาคคันโต</Src>{" "}
            และ <Src href={SOURCES.stera}>รายชื่อผู้ให้บริการ stera transit</Src> ของ Sumitomo Mitsui Card (237 โครงการที่ประกาศแล้วใน 46 จังหวัด ณ สิ้นเดือน ต.ค. 2026) ข้อมูลของ Osaka Metro, Nankai และฟุกุโอกะเป็นตัวเลขของผู้ให้บริการในคู่มือการแตะบัตรจ่ายเงินของเรา ตรวจสอบเมื่อ 12 พ.ย. 2026
          </SourceNote>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ก่อนออกจากญี่ปุ่น</span>
          <h2 className={styles.sectionTitle}>ขอคืนเงินมัดจำบัตร IC ได้ไหม</h2>
          <p className={styles.bodyText}>
            สามารถขอคืนเงินได้สำหรับบัตร Suica, PASMO, ICOCA และ TOICA ได้รับเงินมัดจำ ¥500 คืน พร้อมยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 ส่วน Welcome Suica และ TOURIST PASMO ไม่สามารถขอคืนเงินได้ เพราะไม่มีเงินมัดจำและไม่สามารถขอคืนยอดเงินคงเหลือได้ ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            คืน Suica ที่เคาน์เตอร์จำหน่ายตั๋ว JR East คืน ICOCA ที่เคาน์เตอร์จำหน่ายตั๋ว JR West (Midori-no-madoguchi) ในพื้นที่ ICOCA หรือคืน PASMO ที่เคาน์เตอร์ของผู้ให้บริการ PASMO จะได้เงินมัดจำ ¥500 และยอดเงินในบัตร โดยหักค่าธรรมเนียม ¥220 จากยอดเงินคงเหลือ JR East ระบุชัดว่าคืน ¥500 ให้ไม่ว่ายอดเงินคงเหลือจะเพียงพอสำหรับหักค่าธรรมเนียมหรือไม่: ยอด ¥1,000 ได้คืน ¥1,280 ยอด ¥100 ได้คืน ¥500 และบัตรที่ไม่มียอดเหลือก็ยังได้คืน ¥500 Suica ของ JR East คืนได้เฉพาะที่สถานี JR East และ TOICA คืนที่เคาน์เตอร์ TOICA ด้วยเงื่อนไขเดียวกัน (ยอดเงินคงเหลือหลังหักค่าธรรมเนียม ¥220 บวกเงินมัดจำ ¥500) ตรวจสอบข้อมูลเมื่อ {TODAY}
          </p>
          <p className={styles.bodyText}>
            Welcome Suica, Welcome Suica Mobile และ TOURIST PASMO ไม่สามารถขอคืนเงินได้ เพราะไม่ได้เก็บเงินมัดจำ และไม่คืนยอดที่เหลือ บัตรแบบกายภาพทั้ง 2 แบบหมดอายุ 28 วันหลังซื้อ (แอป 180 วัน) หากเติมเงินในวันที่ 27 ควรเติมเฉพาะจำนวนที่สามารถใช้ให้หมดได้ ข้อดีคือไม่ต้องต่อคิวขอคืนเงินที่เคาน์เตอร์ในเช้าวันสุดท้าย
          </p>
          <p className={styles.bodyText}>
            ถ้าคิดว่าจะกลับมาอีก การเก็บบัตรแบบมีเงินมัดจำไว้ใช้ในครั้งต่อไปมักเป็นทางเลือกที่ดีกว่า เพราะยอดเงินไม่หมดอายุ แต่ บัตร Suica ของ JR East จะไม่สามารถใช้งานได้หากไม่ได้ใช้งานเป็นเวลา 10 ปี ในกรณีดังกล่าว สามารถโอนยอดเงินคงเหลือไปยังบัตรใบใหม่ได้ หรือขอคืนยอดเงินคงเหลือหักค่าธรรมเนียมพร้อม ¥500 ได้ ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อยเกี่ยวกับบัตร IC ในญี่ปุ่น" />

        <Related
          items={[
            { href: "/guides/money/contactless-payment-japan", title: "แตะบัตรจ่ายเงินในญี่ปุ่นได้ไหม: รถไฟใต้ดิน JR และร้านค้า (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/tokyo-transportation", title: "การเดินทางในโตเกียว 2026: รถไฟใต้ดิน JR บัตร Suica หรือพาส ค่าใช้จ่ายต่อวัน" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: พาส 24/48/72 ชม. ราคา ¥1,000–¥2,000" },
            { href: "/th/guides/transport/osaka-metro-pass", title: "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ¥820 คุ้มไหม" },
            { href: "/th/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: คุ้มสำหรับทริปญี่ปุ่นไหม" },
            { href: "/th/guides/esim/best-esim-japan", title: "eSIM ญี่ปุ่น 2026: เปรียบเทียบแพ็กเกจ รวมถึง eSIM ญี่ปุ่นจาก Klook" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>อย่าลืมเตรียม eSIM</h2>
            <p className={styles.ctaBannerDesc}>
              บัตร IC ใช้จ่ายค่าเดินทาง ส่วน eSIM สำหรับญี่ปุ่นใช้เชื่อมต่ออินเทอร์เน็ต ตั้งค่าให้เรียบร้อยก่อนเดินทาง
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
