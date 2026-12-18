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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  dotonboriDaytimeFoodTour,
  jrPassWholeJapan,
  kantoKansaiLuggageDelivery,
  klookEsim,
  luggageDeliveryCards,
  osakaAmazingPass,
  shinkansenTokyoOsaka,
  tokyoOsakaArrivalPrep,
  tokyoOsakaArrivalStayAreas,
  tokyoOsakaFareTablePrep,
  tokyoOsakaSameDayPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ShinkansenWhereToBuy, { JbtButton } from "../../../../components/ShinkansenWhereToBuy";

// Mirrors the English page (/guides/transport/tokyo-to-osaka-shinkansen) section by section as of
// 2026-11-27 (task jtk-20261127-TR02): same sections, tables, FAQ (5) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: ชินคันเซ็น โตเกียว โอซาก้า — the route as Thai results write it (ekitan.com/th
// "อัตราค่าโดยสารและวิธีการจองตั๋วรถไฟชินคันเซ็น…", nomadotravel.app/th "โตเกียวไปโอซาก้า: เทียบชินคันเซ็น").
// Thai paragraphs are kept on one JSX line each so no line break turns into a space mid-phrase.
// 2026-11-30 (task jtk-20261130-R05): re-synced with the English page — lead "โนโซมิ 2 ชม. 27 นาที,
// ¥14,720", EX Hayatoku row (¥12,490 / ¥12,980), booking table with ticket / change / oversized-bag
// columns, shinkansen vs night bus vs flight table, Mt Fuji as its own H2, same-day block under the
// first Klook button. Sources and dates are the English page's.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/tokyo-to-osaka-shinkansen";
const TITLE = "ชินคันเซ็น โตเกียว โอซาก้า 2026: ราคา";
const H1 = "ชินคันเซ็น โตเกียว โอซาก้า 2026: ราคา เวลาเดินทาง และวิธีจองตั๋ว";
const DESC =
  "ชินคันเซ็น โตเกียว โอซาก้า โนโซมิ 2 ชม. 27 นาที จอง ¥14,720 ไม่จอง ¥13,870 จองไว ¥12,490";

const OWN_ISO = "2026-11-30";
const OWN = dateLabel(OWN_ISO, LOCALE);
const EARLIER = dateLabel("2026-11-21", LOCALE);

const WINDOW_NOZOMI = "¥14,720";
const WINDOW_HIKARI = "¥14,400";
const SMART_NOZOMI = "¥14,520";
const SMART_HIKARI = "¥14,200";
const NON_RESERVED = "¥13,870";
const NOZOMI_TICKET = "¥4,960";
const JR_PASS_ONLINE = "¥50,000";
const JR_PASS_ORDER = "¥53,000";
const HAYATOKU7 = "¥12,490";
const HAYATOKU21 = "¥12,980";

const SHINKANSEN_URL = klookFor(shinkansenTokyoOsaka.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const LUGGAGE_URL = klookFor(kantoKansaiLuggageDelivery.url, LOCALE);
const AMAZING_PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);
const FOOD_TOUR_URL = klookFor(dotonboriDaytimeFoodTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

/** Only the periods still ahead on the date this page was checked. */
const nozomiAllReservedPeriods = [
  "25 ธันวาคม 2026 – 5 มกราคม 2027",
  "9–11 มกราคม 2027",
  "20–22 มีนาคม 2027",
];

const fareRows = [
  {
    train: "โนโซมิ (Nozomi): เร็วที่สุดและเป็นขบวนที่แนะนำให้จอง",
    time: "ปกติ 2 ชม. 27 นาที เร็วสุด 2 ชม. 21 นาที",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_NOZOMI} (smartEX ${SMART_NOZOMI})`,
    green: "¥19,590 (smartEX ¥19,390)",
    pass: `ไม่ได้ ต้องซื้อตั๋ว ${NOZOMI_TICKET} เพิ่ม`,
  },
  {
    train: "จองล่วงหน้าผ่าน smartEX: ตั๋วราคาถูกที่สุด",
    time: "ขบวนเดียวกับด้านบน",
    nonReserved: "—",
    reserved: `ฮิคาริ/โคดามะ ${HAYATOKU7} (EX Hayatoku 7 จองล่วงหน้า 7 วันขึ้นไป) · โนโซมิ ${HAYATOKU21} (EX Hayatoku 21 จองล่วงหน้า 21 วันขึ้นไป)`,
    green: "—",
    pass: "ใช้ไม่ได้ (เป็นตั๋วที่ต้องซื้อแยก)",
  },
  {
    train: "ฮิคาริ (Hikari): ขบวนที่ใช้ JR Pass ได้",
    time: "2 ชม. 48 นาที ถึง 3 ชม. 6 นาที",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_HIKARI} (smartEX ${SMART_HIKARI})`,
    green: "¥19,270 (smartEX ¥19,070)",
    pass: "ได้",
  },
  {
    train: "โคดามะ (Kodama) จอดทุกสถานี",
    time: "3 ชม. 42 นาที ถึง 3 ชม. 54 นาที",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_HIKARI} (smartEX ${SMART_HIKARI})`,
    green: "¥19,270 (smartEX ¥19,070)",
    pass: "ได้",
  },
];

const frequencyRows = [
  {
    item: "โนโซมิ โตเกียว → ชินโอซาก้า",
    value: "103 ขบวน 2 ชม. 21 นาที – 2 ชม. 30 นาที",
    detail: "โนโซมิทุกขบวนที่ออกจากโตเกียวและวิ่งถึงชินโอซาก้าในวันจันทร์ที่ 30 พ.ย. 2026 เวลาเดินทางปกติ (ค่ามัธยฐาน) 2 ชม. 27 นาที ไม่ต้องเปลี่ยนขบวน",
    source: "ข้อมูลตารางเดินรถของ JR Central",
  },
  {
    item: "โนโซมิขบวนแรกและขบวนสุดท้าย",
    value: "06:00 และ 21:24 น.",
    detail: "เวลาออกจากโตเกียววันที่ 30 พ.ย. 2026 ตารางเดินรถวันเสาร์อาทิตย์และวันหยุดมีขบวนมากขึ้นและเวลาขบวนสุดท้ายต่างออกไป จึงควรตรวจสอบวันที่คุณเดินทาง",
    source: "ข้อมูลตารางเดินรถของ JR Central",
  },
  {
    item: "ฮิคาริและโคดามะ",
    value: "28 และ 11 ขบวน",
    detail: "ในวันที่ 30 พ.ย. 2026 ฮิคาริใช้เวลา 2 ชม. 48 นาที ถึง 3 ชม. 6 นาที และโคดามะ 3 ชม. 42 นาที ถึง 3 ชม. 54 นาที ซึ่งเป็นขบวนที่ใช้ JR Pass ได้",
    source: "ข้อมูลตารางเดินรถของ JR Central",
  },
  {
    item: "ความถี่ในการเดินรถตลอดเส้นทาง",
    value: "สูงสุด 18 ขบวนต่อชั่วโมง",
    detail: "ถ้าพลาดขบวน ส่วนใหญ่ก็ไม่ต้องรอนาน",
    source: "global.jr-central.co.jp",
  },
];

const passRows = [
  {
    item: "ไปกลับโตเกียว–โอซาก้า 1 รอบ",
    answer: "ซื้อตั๋วเที่ยวเดียว ไม่ต้องซื้อพาส",
    cost: `โนโซมิที่นั่งแบบระบุที่นั่งใน smartEX 2 ใบ ¥29,040 เทียบกับพาส 7 วันที่ถูกที่สุด ${JR_PASS_ONLINE}`,
  },
  {
    item: "JR Pass ตู้โดยสารชั้นปกติ 7 วัน",
    answer: "ราคาตั้งแต่ 1 ตุลาคม 2026",
    cost: `${JR_PASS_ONLINE} บนเว็บไซต์ทางการ หรือ ${JR_PASS_ORDER} สำหรับใบแลก JAPAN RAIL PASS (Exchange Order) จากตัวแทนจำหน่ายในต่างประเทศ`,
  },
  {
    item: "ฮิคาริและโคดามะ",
    answer: "ใช้พาสได้",
    cost: "ไม่ต้องจ่ายเพิ่มทั้งที่นั่งแบบระบุที่นั่งและแบบไม่ระบุที่นั่งในตู้โดยสารชั้นปกติ",
  },
  {
    item: "โนโซมิ",
    answer: "ใช้พาสอย่างเดียวไม่ได้",
    cost: `${NOZOMI_TICKET} ต่อเที่ยว โตเกียว–ชินโอซาก้า ราคาเดียวกันทั้งที่นั่งแบบระบุที่นั่ง แบบไม่ระบุที่นั่ง และกรีนคาร์ (กรีนคาร์เฉพาะผู้ถือพาสกรีน)`,
  },
  {
    item: "เมื่อไรพาสจึงคุ้มค่า",
    answer: "เดินทางระยะไกลอย่างน้อย 4 เที่ยวภายใน 7 วัน",
    cost: "ที่ราคา smartEX ต้องนั่งโนโซมิเที่ยวเดียว 4 เที่ยวจึงเกิน ¥50,000 จึงต้องเพิ่มฮิโรชิมะ คานาซาวะ หรือโทโฮคุ",
  },
];

const bookingRows = [
  {
    route: "smartEX (เว็บไซต์และแอปของ JR): ตัวเลือกหลัก",
    price: `โนโซมิที่นั่งแบบระบุที่นั่ง ${SMART_NOZOMI} (ตั๋วแบบระบุที่นั่งทุกประเภทถูกลง ¥200) EX Hayatoku เริ่ม ${HAYATOKU7}`,
    ticket: "ไม่ต้องรับตั๋ว: ผ่านประตูตรวจตั๋วด้วยตั๋ว QR ในโทรศัพท์หรือบัตร IC ที่เชื่อมกับการจองไว้แล้ว",
    cancel: "เปลี่ยนได้ฟรีไม่จำกัดครั้ง จนถึง 4 นาทีก่อนรถออก และภายใน 3 เดือนหลังซื้อ การขอคืนเงินมีค่าธรรมเนียม ¥320 EX Hayatoku 21 เปลี่ยนไม่ได้ (ต้องขอคืนเงินแล้วจองใหม่)",
    bag: "ได้: เลือก \"Seat with oversized baggage area\" ตอนจอง",
  },
  {
    route: "เครื่องขายตั๋วหรือห้องจำหน่ายตั๋วที่สถานี",
    price: `ราคาที่สถานี: โนโซมิ ${WINDOW_NOZOMI} ฮิคาริที่นั่งแบบระบุที่นั่ง ${WINDOW_HIKARI}`,
    ticket: "ได้ตั๋วกระดาษทันทีที่สถานีโตเกียวหรือสถานี JR",
    cancel: `ที่ห้องจำหน่ายตั๋ว JR ที่นี่ยังเป็นที่ที่ผู้ถือ JR Pass ซื้อตั๋วโนโซมิ ${NOZOMI_TICKET}`,
    bag: "ได้: แจ้งพนักงานขณะซื้อตั๋ว หรือเลือกที่เครื่องจำหน่ายตั๋วแบบระบุที่นั่ง",
  },
  {
    route: "ตั๋วอิเล็กทรอนิกส์ Klook (หน้าเส้นทางรถไฟโตเกียว → โอซาก้า)",
    price: "แสดงตามวันที่ตอนชำระเงิน",
    ticket: "QR code ทางอีเมล หน้าเส้นทางของ Klook ระบุว่าช่วงโตเกียว–โอซาก้าขึ้นรถได้โดยไม่ต้องรับตั๋ว",
    cancel: "ตามเงื่อนไขของ Klook ที่แสดงก่อนชำระเงิน",
    bag: "หน้าเส้นทางของ Klook ไม่ได้ระบุเรื่องที่นั่งประเภทนี้ ให้จองผ่าน smartEX หรือที่สถานี",
  },
  {
    route: "JR Pass (ตู้โดยสารชั้นปกติ 7 วัน)",
    price: `ออนไลน์ ${JR_PASS_ONLINE} ตัวแทนในต่างประเทศ ${JR_PASS_ORDER} โนโซมิจ่ายเพิ่ม ${NOZOMI_TICKET} ต่อเที่ยว`,
    ticket: "ใช้พาสเป็นตั๋วโดยสารได้เลย จองที่นั่งฮิคาริและโคดามะได้ฟรีที่สถานีหรือออนไลน์",
    cancel: "คุ้มค่าเฉพาะเมื่อใน 7 วันเดียวกันมีฮิโรชิมะ คานาซาวะ หรือโทโฮคุด้วย ดูตาราง JR Pass ด้านบน",
    bag: "ได้: ที่ห้องจำหน่ายตั๋ว หรือใน JAPAN RAIL PASS Reservation",
  },
];

const altRows = [
  {
    option: "ชินคันเซ็น (โนโซมิ): เร็วที่สุดจากใจกลางเมืองถึงใจกลางเมือง",
    time: "ปกติ 2 ชม. 27 นาที เร็วสุด 2 ชม. 21 นาที",
    cost: `ที่นั่งแบบระบุที่นั่ง ${WINDOW_NOZOMI} แบบไม่ระบุที่นั่ง ${NON_RESERVED} จองล่วงหน้า 7 วันเริ่ม ${HAYATOKU7} (ฮิคาริ/โคดามะ)`,
    centre: "สถานีโตเกียว → ชินโอซาก้าตรง แล้วนั่งสายมิโดสุจิอีก 2 สถานีถึงอุเมดะ",
    source: `smart-ex.jp และ JR Central, ${OWN}`,
  },
  {
    option: "รถบัสกลางคืนของ JR (Dream)",
    time: "ข้ามคืนประมาณ 8 ชม. 30 นาที (สถานีโตเกียว 21:30 → สถานีโอซาก้า 5:59)",
    cost: "4 ที่นั่งต่อแถว ¥3,300–¥12,500 (Seishun Eco Dream) 3 ที่นั่งต่อแถว ¥5,000–¥14,500 (Gran Dream) ตามวันที่",
    centre: "ทางออกยาเอสุฝั่งใต้ (Yaesu South Exit) ของสถานีโตเกียว หรือสถานีขนส่งบัสตะชินจูกุ (Busta Shinjuku) → อาคารผู้โดยสารรถบัสทางด่วน JR สถานีโอซาก้า ประหยัดค่าโรงแรม 1 คืน",
    source: `ตารางค่าโดยสาร West JR Bus, ${OWN} ตารางเวลา JR Bus Kanto (ปรับเมื่อเมษายน 2025)`,
  },
  {
    option: "เครื่องบิน ฮาเนดะ → อิตามิ หรือคันไซ",
    time: "หน้าเส้นทางของ ANA ไม่ได้ระบุเวลาบิน",
    cost: "หน้าค่าโดยสารของ ANA แสดงไปกลับเริ่ม ¥18,824 (วันที่ในเดือนมกราคม 2027) ต่างกันตามวันที่",
    centre: "ต้องเผื่อเวลาเดินทางด้วยรถไฟไปสนามบินฮาเนดะและเวลาเช็กอินที่สนามบิน รวมถึงรถบัสหรือรถไฟจากอิตามิหรือคันไซเข้าเมืองโอซาก้า",
    source: `ana.co.jp, ${OWN}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ชินคันเซ็นโตเกียวไปโอซาก้าราคาเท่าไร?",
    a: `โนโซมิที่นั่งแบบระบุที่นั่งตู้โดยสารชั้นปกติเที่ยวเดียว ${WINDOW_NOZOMI} ที่สถานี หรือ ${SMART_NOZOMI} ใน smartEX ของ JR ส่วนฮิคาริและโคดามะที่นั่งแบบระบุที่นั่ง ${WINDOW_HIKARI} (smartEX ${SMART_HIKARI}) และที่นั่งแบบไม่ระบุที่นั่งของทุกขบวนราคา ${NON_RESERVED} ตั๋วราคาต่ำที่สุดที่ JR จำหน่ายอย่างเป็นทางการคือ EX Hayatoku 7 ผ่าน smartEX: ตั๋วฮิคาริและโคดามะที่จองล่วงหน้าอย่างน้อย 7 วัน ราคา ${HAYATOKU7} (โนโซมิใช้ EX Hayatoku 21 ราคา ${HAYATOKU21}) ที่นั่งมีจำนวนจำกัดและไม่เปิดขายในวันที่กำหนดเป็นช่วงที่มีผู้เดินทางหนาแน่น ที่นั่งแบบระบุที่นั่งทั่วไปเป็นราคาช่วงปกติ แพงขึ้น ¥200 ในช่วงไฮซีซัน ¥400 ในช่วงที่มีผู้เดินทางหนาแน่นที่สุด และถูกลง ¥200 ในช่วงโลว์ซีซัน ตรวจสอบจากหน้าเว็บทางการของ smartEX และ JR Central เมื่อ ${OWN}`,
  },
  {
    q: "ชินคันเซ็นโตเกียวไปโอซาก้าใช้เวลากี่ชั่วโมง?",
    a: `จากสถานีโตเกียวถึงชินโอซาก้า โนโซมิปกติ 2 ชั่วโมง 27 นาที และเร็วสุด 2 ชั่วโมง 21 นาที ไม่ต้องเปลี่ยนขบวน ข้อมูลตารางเดินรถของ JR Central แสดงว่าในวันจันทร์ที่ 30 พ.ย. 2026 มีโนโซมิวิ่งเส้นทางนี้ 103 ขบวน ขบวนแรกออกเวลา 06:00 น. และขบวนสุดท้ายออกเวลา 21:24 น. ฮิคาริใช้เวลา 2 ชม. 48 นาที ถึง 3 ชม. 6 นาที และโคดามะที่จอดทุกสถานีใช้เวลา 3 ชม. 42 นาที ถึง 3 ชม. 54 นาที ตรวจสอบเมื่อ ${OWN}`,
  },
  {
    q: "ชินคันเซ็นโตเกียวไปโอซาก้าต้องจองล่วงหน้าไหม?",
    a: `ส่วนใหญ่ไม่ต้อง แต่บางวันต้องจอง วันปกติมีสูงสุด 18 ขบวนต่อชั่วโมง ตั๋วที่นั่งแบบไม่ระบุที่นั่ง (${NON_RESERVED}) จึงใช้ได้ ช่วงต่อไปนี้รถไฟโนโซมิให้บริการเฉพาะที่นั่งแบบระบุที่นั่งทุกตู้: ${nozomiAllReservedPeriods.join(", ")} ในช่วงนั้นฮิคาริและโคดามะยังมีตู้โดยสารแบบไม่ระบุที่นั่ง แต่ JR เตือนว่าอาจแออัดมาก ควรจองเสมอถ้ามีกระเป๋าที่มีขนาดรวม 3 ด้าน 161 ถึง 250 ซม. (หากขึ้นรถไฟโดยไม่ได้จองที่นั่งสำหรับสัมภาระขนาดใหญ่ ต้องจ่าย ¥1,000) ต้องต่อรถตามเวลาที่กำหนด หรืออยากได้ที่นั่งฝั่งภูเขาไฟฟูจิ ช่วงที่รถไฟโนโซมิให้บริการเฉพาะที่นั่งแบบระบุที่นั่งทุกตู้ตรวจสอบจากเว็บไซต์ JR Central เมื่อ ${EARLIER} และกฎสัมภาระเมื่อ ${OWN}`,
  },
  {
    q: "JR Pass คุ้มไหมสำหรับเดินทางโตเกียวไปโอซาก้า?",
    a: `ถ้าไปแค่โตเกียว–โอซาก้า ไม่คุ้มค่า โนโซมิที่นั่งแบบระบุที่นั่งใน smartEX 2 ใบราคา ¥29,040 ขณะที่ JR Pass ตู้โดยสารชั้นปกติ 7 วันราคา ${JR_PASS_ONLINE} ออนไลน์ หรือ ${JR_PASS_ORDER} จากตัวแทนในต่างประเทศ (ราคาตั้งแต่ 1 ตุลาคม 2026) และพาสใช้กับโนโซมิไม่ได้ถ้าไม่ซื้อตั๋ว ${NOZOMI_TICKET} ทุกเที่ยว ซึ่งขายเฉพาะที่สถานี JR ในญี่ปุ่น พาสเริ่มคุ้มค่าเมื่อจะเดินทางไปฮิโรชิมะ คานาซาวะ หรือภูมิภาคโทโฮคุด้วยในสัปดาห์เดียวกัน ตรวจสอบจาก japanrailpass.net เมื่อ ${OWN}`,
  },
  {
    q: "นั่งฝั่งไหนถึงจะเห็นภูเขาไฟฟูจิเมื่อเดินทางจากโตเกียวไปโอซาก้า?",
    a: "ฝั่งขวาเมื่อเดินทางไปทางตะวันตก: ที่นั่ง E ในตู้โดยสารชั้นปกติ หรือที่นั่ง D ในกรีนคาร์ ซึ่งเป็นที่นั่งที่คู่มือของ JR Central ระบุไว้ การเลือกตู้โดยสารแบบไม่ระบุที่นั่งไม่สามารถรับประกันได้ว่าจะได้นั่งในตำแหน่งเหล่านี้ จึงควรจองที่นั่ง และ JR Central ระบุว่าอาจมองไม่เห็นภูเขาไฟฟูจิขึ้นอยู่กับสภาพอากาศ ตรวจสอบจาก global.jr-central.co.jp เมื่อ 21 พฤศจิกายน 2026",
  },
];

const topPrep = [
  withKlookLocale(tokyoOsakaSameDayPrep[0], LOCALE, {
    label: "โรงแรมย่านอุเมดะและสถานีโอซาก้า",
    ctaLabel: "ดูโรงแรมใกล้สถานีโอซาก้าบน Klook →",
    why: "อุเมดะอยู่ห่างจากชินโอซาก้าเพียง 2 สถานีบนสายมิโดสุจิ เดินทางจากสถานีไปยังที่พักได้ในเวลาไม่นาน จองห้องพักสำหรับคืนที่เดินทางถึงพร้อมตั๋วรถไฟ",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[1], LOCALE, {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "ใช้รถไฟใต้ดิน Osaka Metro และรถเมล์ในเมืองได้ทันทีที่ออกจากชินโอซาก้า และใช้เข้าชมปราสาทโอซาก้าและล่องเรือได้ในวันเดียวกัน",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[2], LOCALE, {
    label: "ส่งกระเป๋าภายในวันเดียว (โรงแรมในเขตโตเกียว → โรงแรมในเขตโอซาก้า)",
    ctaLabel: "ดูบริการส่งกระเป๋าภายในวันเดียว →",
    why: "บนชินคันเซ็นสายโทไกโด กระเป๋าที่มีขนาดรวม 3 ด้าน 161 ถึง 250 ซม. ต้องใช้ที่นั่งสำหรับสัมภาระขนาดใหญ่ หากใช้บริการส่งกระเป๋าจากโรงแรม กระเป๋าจะถูกส่งไปถึงโอซาก้าก่อนคุณ ตรวจสอบในหน้ารายละเอียดบริการว่าโรงแรมทั้งสองแห่งอยู่ในพื้นที่ให้บริการ",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[3], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    why: "ตั๋ว QR ของ smartEX การเปลี่ยนที่นั่ง และประกาศแจ้งความล่าช้าของรถไฟล้วนส่งมาที่โทรศัพท์ จึงต้องมีอินเทอร์เน็ตมือถือก่อนถึงสถานีโตเกียว",
  }),
];

/** jtk-20261204-04: Umeda hotels (6.5%), Osaka Amazing Pass (5%), eSIM (20%) as same-day cards. */
const sameDayCards: KlookSameDayCard[] = [
  { ...topPrep[0], kind: "โรงแรม" },
  { ...topPrep[1], kind: "บัตรโดยสาร" },
  { ...topPrep[3], kind: "eSIM" },
];

const fareTablePrep = [
  withKlookLocale(tokyoOsakaFareTablePrep[0], LOCALE, {
    label: "ทัวร์ 1 วัน ปราสาทโอซาก้า อุเมดะสกายบิลดิง และล่องเรือทมโบริ",
    ctaLabel: "ดูทัวร์ 1 วันในโอซาก้า →",
    why: "ปราสาทโอซาก้า จุดชมวิวอุเมดะ และล่องเรือทมโบริ รวมเป็นทัวร์พร้อมไกด์ 1 วัน เหมาะกับเช้าวันถัดจากวันที่มาถึง หรือวันที่นั่งโนโซมิเที่ยวเช้าออกจากโตเกียว",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[1], LOCALE, {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "ใช้รถไฟใต้ดิน Osaka Metro และรถเมล์ในเมืองได้ทันทีที่ออกจากชินโอซาก้า และใช้เข้าชมปราสาทโอซาก้าและล่องเรือได้ในวันเดียวกัน",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[2], LOCALE, {
    label: "โรงแรมใกล้ Universal Studios Japan (ยูนิเวอร์แซลซิตี้)",
    ctaLabel: "ดูโรงแรมย่านยูนิเวอร์แซลซิตี้บน Klook →",
    why: "ถ้าไปโอซาก้าเพื่อ USJ: จากสถานียูนิเวอร์แซลซิตี้เดินไปถึงทางเข้าสวนสนุกได้ในเวลาประมาณ 5 นาที จองห้องพักสำหรับคืนที่เดินทางถึงพร้อมตั๋วรถไฟ",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[3], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    why: "การเปลี่ยนตั๋วใน smartEX ตั๋ว QR และประกาศแจ้งความล่าช้าของรถไฟล้วนส่งมาที่โทรศัพท์ จึงต้องมีอินเทอร์เน็ตมือถือก่อนถึงสถานีโตเกียว",
  }),
];

const arrivalPrep = [
  withKlookLocale(tokyoOsakaArrivalPrep[0], LOCALE, {
    label: "ทัวร์อาหารกลางวันย่านโดทงโบริ",
    ctaLabel: "ดูทัวร์อาหาร →",
    why: "ทัวร์ระบุเวลา 11:00 ถึง 14:00 น. หากออกเดินทางด้วยรถไฟจากโตเกียวไม่เกินประมาณ 08:00 น. ก็จะมาถึงทันเวลาเริ่มทัวร์ และยังมีเวลาช่วงบ่าย",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[1], LOCALE, {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "ใช้รถไฟใต้ดิน Osaka Metro และรถเมล์ในเมืองได้ทันทีที่ออกจากชินโอซาก้า และใช้เข้าชมปราสาทโอซาก้าและล่องเรือได้ในวันเดียวกัน",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[2], LOCALE, {
    label: "โรงแรมย่านอุเมดะและสถานีโอซาก้า",
    ctaLabel: "ดูโรงแรมใกล้สถานีโอซาก้าบน Klook →",
    why: "จองห้องพักพร้อมที่นั่ง ขบวนที่เลือกและที่พักคืนที่มาถึงจะได้ตกลงในครั้งเดียว",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[3], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    why: "การเปลี่ยนที่นั่งใน smartEX หรือการดูประกาศแจ้งความล่าช้าของรถไฟทำบนโทรศัพท์ จึงต้องมีอินเทอร์เน็ตมือถือก่อนถึงสถานีโตเกียว",
  }),
  withKlookLocale(luggageDeliveryCards.tokyoToOsakaFlyHome, LOCALE, {
    label: "บริการส่งกระเป๋า (โรงแรมในโอซาก้าหรือเกียวโต ⇔ สนามบินคันไซ)",
    ctaLabel: "ดูบริการส่งกระเป๋าไปสนามบินคันไซ →",
    why: "ถ้าบินกลับจากคันไซ เช้าวันสุดท้ายก็ทำแบบเดียวกับวันนั่งรถไฟ: ส่งกระเป๋าออกจากโรงแรมในโอซาก้าหรือเกียวโตล่วงหน้า แล้วไปรับกระเป๋าที่สนามบินคันไซ",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "วิธีใช้บริการส่งกระเป๋า (ภาษาอังกฤษ)" },
  }),
];

const stayAreas = [
  withKlookLocale(tokyoOsakaArrivalStayAreas[0], LOCALE, {
    area: "อุเมดะ โอซาก้า",
    why: "ห่างจากชินโอซาก้า 2 สถานีบนสายมิโดสุจิ เชื่อมกับสถานีโอซาก้า และสะดวกกว่าถ้าขากลับจะนั่งรถไฟเช่นกัน",
  }),
  withKlookLocale(tokyoOsakaArrivalStayAreas[1], LOCALE, {
    area: "นัมบะ โอซาก้า",
    why: "นั่งรถไฟใต้ดินสายมิโดสุจิจากชินโอซาก้ามาได้โดยไม่ต้องเปลี่ยนขบวน เดินไปโดทงโบริได้ และเป็นสถานีต้นทางของรถไฟนันไกไปสนามบินคันไซ",
  }),
  withKlookLocale(tokyoOsakaArrivalStayAreas[2], LOCALE, {
    area: "เทนโนจิ โอซาก้า",
    why: "ปลายช่วงที่ใช้ประโยชน์ได้ของสายมิโดสุจิ และเป็นสถานีจอดของรถไฟ JR Haruka สำหรับผู้ที่จะเดินทางไปขึ้นเครื่องที่สนามบินคันไซ",
  }),
];

const tourPicks = [
  withKlookLocale(dotonboriDaytimeFoodTour, LOCALE, {
    title: "ทัวร์อาหารกลางวันย่านโดทงโบริ โอซาก้า",
    desc: "ทัวร์เดินเที่ยวแบบกลุ่ม 3 ชั่วโมง เวลา 11:00–14:00 น. สำหรับ 2 ถึง 10 คน มีคุชิคัตสึ ทาโกะยากิ ชุดอาหารกลางวันตามฤดูกาลที่อิซากายะ และของหวานท้องถิ่น",
  }),
  withKlookLocale(osakaAmazingPass, LOCALE, {
    title: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    desc: "พาสดิจิทัลสำหรับเดินทางด้วยรถไฟใต้ดิน Osaka Metro และรถเมล์ในเมืองได้ไม่จำกัดเที่ยว พร้อมเข้าชมสถานที่กว่า 40 แห่งฟรี",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ชินคันเซ็น โตเกียว โอซาก้า" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function LastChecked({ date, sources }: { date: string; sources: { label: string; href?: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      <strong>ตรวจสอบล่าสุด: {date}</strong>{" "}
      {sources.map((s, i) => (
        <span key={s.label}>
          {i > 0 ? ", " : ""}
          {s.href ? (
            <a href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ) : (
            s.label
          )}
        </span>
      ))}
    </p>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : c === 1 ? styles.tdPrice : undefined}
                    style={{ fontSize: c === 0 ? "0.88rem" : "0.85rem" }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ThTokyoToOsakaShinkansenPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>ราคาตั๋วแต่ละประเภทของรถไฟโนโซมิ ฮิคาริ และโคดามะ ชินคันเซ็นใช้เวลานานเท่าไร JR Pass คุ้มค่าไหม และจองตั๋วได้ที่ไหน</p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาทางการของ JR พร้อมวันที่ตรวจสอบ", "จุดคุ้มทุนของ JR Pass", "เทียบวิธีจองตั๋ว"].map((t) => (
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
            <strong>รถไฟชินคันเซ็นโนโซมิจากโตเกียวไปโอซาก้า</strong>ใช้เวลา <strong>2 ชั่วโมง 27 นาที</strong> จากสถานีโตเกียวถึงชินโอซาก้า ที่นั่งแบบระบุที่นั่งราคาเที่ยวเดียว <strong>{WINDOW_NOZOMI}</strong> ({SMART_NOZOMI} ใน smartEX ของ JR) และขบวนที่เร็วที่สุดใช้เวลา 2 ชั่วโมง 21 นาที ตั๋วราคาต่ำที่สุดที่ JR จำหน่ายอย่างเป็นทางการคือ EX Hayatoku 7 ผ่าน smartEX: ตั๋วฮิคาริและโคดามะที่จองล่วงหน้าอย่างน้อย 7 วัน ราคา <strong>{HAYATOKU7}</strong> (โนโซมิใช้ EX Hayatoku 21 ราคา {HAYATOKU21}) ที่นั่งแบบไม่ระบุที่นั่งทุกขบวนราคา {NON_RESERVED} JR Pass ใช้กับฮิคาริได้ แต่ใช้กับโนโซมิไม่ได้ถ้าไม่ซื้อตั๋ว {NOZOMI_TICKET} ดังนั้น หากเดินทางไปกลับเพียงครั้งเดียว การซื้อตั๋วแยกขาไปและขากลับจะถูกกว่า
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ราคาโนโซมิที่นั่งแบบระบุที่นั่ง</p>
                <p className={styles.verdictStatValue}>{WINDOW_NOZOMI} หรือ {SMART_NOZOMI} ใน smartEX</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาเดินทางโนโซมิ</p>
                <p className={styles.verdictStatValue}>ปกติ 2 ชม. 27 นาที เร็วสุด 2 ชม. 21 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ตั๋วราคาถูกที่สุด</p>
                <p className={styles.verdictStatValue}>จองล่วงหน้า 7 วัน {HAYATOKU7} แบบไม่ระบุที่นั่ง {NON_RESERVED}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ใช้ JR Pass กับโนโซมิ</p>
                <p className={styles.verdictStatValue}>ต้องซื้อตั๋ว {NOZOMI_TICKET} เพิ่ม</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> จองโนโซมิที่นั่งแบบระบุที่นั่งทั้งขาไปและขากลับ เว้นแต่จะเดินทางไปฮิโรชิมะ คานาซาวะ หรือภูมิภาคโทโฮคุด้วยในสัปดาห์เดียวกัน ตั๋วเที่ยวเดียว 2 ใบใน smartEX ราคา ¥29,040 เทียบกับพาส 7 วันที่ถูกที่สุด {JR_PASS_ONLINE}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูตั๋วโตเกียว → โอซาก้าบน Klook →
              </KlookLink>
              <JbtButton route="tokyoOsaka" locale="th" />
            </div>
          </div>
        </div>

        {/* jtk-20261204-04: same-day cards under the first Klook button (hotel 6.5%, pass 5%, eSIM 20%). */}
        <KlookSameDayCards heading="สิ่งที่ควรจองพร้อมตั๋วรถไฟ" cards={sameDayCards} locale={LOCALE} />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ชินคันเซ็นโตเกียวไปโอซาก้าราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            โนโซมิที่นั่งแบบระบุที่นั่งเที่ยวเดียว {WINDOW_NOZOMI} หรือ {SMART_NOZOMI} ใน smartEX สำหรับผู้ใหญ่ 1 คนในช่วงปกติ และถ้าจองล่วงหน้าใน smartEX ราคาถูกที่สุดคือ {HAYATOKU7} ตั๋วแบบไม่ระบุที่นั่งราคา {NON_RESERVED} สำหรับรถไฟทั้ง 3 ประเภทและไม่เปลี่ยนตามฤดูกาล ส่วนที่นั่งแบบระบุที่นั่งทั่วไปแพงขึ้น ¥200 ในช่วงไฮซีซัน ¥400 ในช่วงที่มีผู้เดินทางหนาแน่นที่สุด และถูกลง ¥200 ในช่วงโลว์ซีซัน ส่วน EX Hayatoku ราคาเท่ากันทุกวันที่เปิดขาย
          </p>
          <Table
            head={["ขบวน", "โตเกียว → ชินโอซาก้า", "ที่นั่งแบบไม่ระบุที่นั่ง", "ที่นั่งแบบระบุที่นั่ง (สถานี / smartEX)", "กรีนคาร์ (Green Car)", "ใช้ JR Pass ได้ไหม"]}
            rows={fareRows.map((r) => [r.train, r.time, r.nonReserved, r.reserved, r.green, r.pass])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "ชินคันเซ็นสายโทไกโดของ JR Central", href: "https://global.jr-central.co.jp/en/" },
              { label: "ประกาศของ JR Central และ JR West 16 ต.ค. 2026 (ราคาที่สถานี)", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
              { label: "ราคาที่นั่งแบบระบุที่นั่ง smartEX (PDF)", href: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf" },
              { label: "บริการ smartEX", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "EX Hayatoku 7", href: "https://smart-ex.jp/en/product/hayatoku7/" },
              { label: "EX Hayatoku 21", href: "https://smart-ex.jp/en/product/hayatoku21/" },
              { label: "ข้อมูลการเดินรถของ JR Central", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            เวลาเดินทางคือขบวนที่เร็วที่สุดและช้าที่สุดจากโตเกียวถึงชินโอซาก้าในวันที่ 30 พ.ย. 2026 จากข้อมูลตารางเดินรถของ JR Central ราคาที่สถานีของฮิคาริและกรีนคาร์คำนวณจากตารางค่าโดยสารในประกาศของ JR Central และแต่ละรายการแพงกว่าราคา smartEX ¥200 EX Hayatoku มีที่นั่งจำนวนจำกัดในแต่ละขบวน เปิดขายล่วงหน้า 1 เดือน และไม่เปิดขายในวันที่กำหนดเป็นช่วงที่มีผู้เดินทางหนาแน่น (โกลเดนวีค เทศกาลโอบ้ง และช่วงปีใหม่) หน้านี้ไม่ได้ใส่ราคาของ Klook เพราะราคาเปลี่ยนตามวันที่
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ตั๋วโตเกียว → โอซาก้าบน Klook →
            </KlookLink>
          </div>
          <ShinkansenWhereToBuy route="tokyoOsaka" locale="th" />
        </section>

        <KlookTripPrep
          headingLevel={3}
          label="เที่ยวโอซาก้าในวันเดินทางถึง"
          heading="สิ่งที่ควรจองสำหรับวันที่ถึงโอซาก้า"
          intro="การเดินทางด้วยรถไฟใช้เวลาเพียง 2 ชั่วโมงของวันนั้น 4 รายการนี้ช่วยให้คุณวางแผนช่วงเวลาที่เหลือของวันได้ก่อนออกจากโตเกียว: ทัวร์พร้อมไกด์ในวันแรก พาสสำหรับเดินทางในเมือง ที่พักใกล้ทางเข้า USJ ถ้าตั้งใจไปสวนสนุก และอินเทอร์เน็ตมือถือ"
          items={fareTablePrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลา</span>
          <h2 className={styles.sectionTitle}>ชินคันเซ็นโตเกียวไปโอซาก้าใช้เวลากี่ชั่วโมง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            โนโซมิใช้เวลาเดินทางโดยทั่วไป 2 ชั่วโมง 27 นาที ขบวนที่เร็วที่สุด 2 ชั่วโมง 21 นาที ไม่ต้องเปลี่ยนขบวน ฮิคาริใช้เวลา 2 ชม. 48 นาที ถึง 3 ชม. 6 นาที และโคดามะ 3 ชม. 42 นาที ถึง 3 ชม. 54 นาที เพราะจอดหลายสถานีกว่า โนโซมิที่ไปชินโอซาก้าออกจากโตเกียวตั้งแต่ 06:00 ถึง 21:24 น.
          </p>
          <Table
            head={["รายการ", "ตัวเลข", "หมายความว่า", "แหล่งข้อมูล"]}
            rows={frequencyRows.map((r) => [r.item, r.value, r.detail, r.source])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "ข้อมูลการเดินรถของ JR Central (ตารางวันที่ 30 พ.ย. 2026)", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
              { label: "ชินคันเซ็นสายโทไกโดของ JR Central", href: "https://global.jr-central.co.jp/en/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            จำนวนขบวนเป็นข้อมูลของวันจันทร์ 1 วัน ข้อมูลชุดเดียวกันแสดงว่าวันเสาร์ที่ 21 พ.ย. 2026 มีโนโซมิ 160 ขบวน วันเสาร์อาทิตย์และวันหยุดจึงมีขบวนมากกว่า กฎสัมภาระและภาพรวมของระบบอยู่ใน <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>คู่มือการเดินทางด้วยชินคันเซ็นสำหรับมือใหม่ (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass คุ้มไหมสำหรับเดินทางโตเกียวไปโอซาก้า?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ไม่คุ้มค่าสำหรับไปกลับรอบเดียว: โนโซมิที่นั่งแบบระบุที่นั่งใน smartEX 2 ใบราคา ¥29,040 ส่วนพาส 7 วันที่ถูกที่สุดราคา {JR_PASS_ONLINE} พาสใช้กับฮิคาริและโคดามะได้ แต่หากขึ้นโนโซมิ ต้องซื้อตั๋วเพิ่มเติมราคา {NOZOMI_TICKET} ต่อเที่ยว ซึ่งขายเฉพาะที่สถานี JR ในญี่ปุ่น ตั้งแต่ 1 เดือนก่อนวันเดินทาง
          </p>
          <Table
            head={["คำถาม", "คำตอบ", "ค่าใช้จ่าย"]}
            rows={passRows.map((r) => [r.item, r.answer, r.cost])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "ราคาใน japanrailpass.net", href: "https://japanrailpass.net/en/purchase/price/" },
              { label: "ตั๋ว NOZOMI/MIZUHO ใน japanrailpass.net", href: "https://japanrailpass.net/en/use/special-ticket/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            พาสตู้โดยสารชั้นปกติ 14 และ 21 วันราคา ¥80,000 / ¥100,000 ออนไลน์ และ ¥84,000 / ¥105,000 จากตัวแทน <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>คู่มือราคา JR Pass (ภาษาอังกฤษ)</Link> มีรายละเอียดการขึ้นราคาเดือนตุลาคม 2026 และคำนวณจุดคุ้มทุนตามเส้นทางของคุณ ถ้าจะไปทางอ้อมผ่านคานาซาวะ <Link href="/th/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass</Link> ใช้เดินทางจากโตเกียวไปโอซาก้าด้วยชินคันเซ็นสายโฮคุริคุและรถไฟด่วนพิเศษธันเดอร์เบิร์ด (Thunderbird) ได้ 7 วัน แต่ใช้กับชินคันเซ็นสายโทไกโดไม่ได้
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              JAPAN RAIL PASS (7/14/21 วัน) →
            </KlookLink>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              หรือตั๋วเที่ยวเดียวบน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบชินคันเซ็น เครื่องบิน และรถบัสกลางคืน</span>
          <h2 className={styles.sectionTitle}>จากโตเกียวไปโอซาก้า ชินคันเซ็น เครื่องบิน หรือรถบัสกลางคืน แบบไหนดีกว่า?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            สำหรับการเดินทางส่วนใหญ่ ชินคันเซ็นเป็นตัวเลือกที่ดีที่สุด: จากสถานีโตเกียวถึงชินโอซาก้า 2 ชั่วโมง 27 นาที และไม่ต้องเสียเวลาเดินทางไปหรือกลับจากสนามบินทั้งต้นทางและปลายทาง วิธีที่ถูกที่สุดคือรถบัสกลางคืนของ JR เริ่ม ¥3,300 ใช้เวลาประมาณ 8 ชั่วโมง 30 นาที ส่วนการเดินทางด้วยเครื่องบินต้องเผื่อเวลาเดินทางไปสนามบินฮาเนดะและจากสนามบินอิตามิหรือคันไซเข้าเมืองด้วย
          </p>
          <Table
            head={["ทางเลือก", "เวลา", "ค่าใช้จ่าย (ผู้ใหญ่ 1 คน เที่ยวเดียว)", "จากใจกลางเมืองถึงใจกลางเมือง", "แหล่งข้อมูลและวันที่ตรวจสอบ"]}
            rows={altRows.map((r) => [r.option, r.time, r.cost, r.centre, r.source])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "บริการ smartEX", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "ค่าโดยสารโตเกียว ⇔ โอซาก้าของ West JR Bus", href: "https://timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html" },
              { label: "ตารางเวลารถบัส Dream ของ JR Bus Kanto (PDF)", href: "https://www.jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf" },
              { label: "เที่ยวบินโตเกียว → โอซาก้าของ ANA", href: "https://www.ana.co.jp/en-jp/flights-from-tokyo-to-osaka" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ค่าโดยสารรถบัสกำหนดตามวันที่โดยบริษัทผู้ให้บริการ เวลารถบัสคือเที่ยวที่เร็วที่สุดจากสถานีโตเกียว → สถานีโอซาก้าในตารางเวลาของ JR Bus Kanto ราคาของ ANA เป็นค่าโดยสารไปกลับที่หน้าเว็บแสดงว่าพบภายใน 48 ชั่วโมงที่ผ่านมา ไม่ใช่ราคาที่รับประกัน
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            จะแวะเกียวโตระหว่างทางไหม? <Link href="/th/guides/transport/tokyo-to-kyoto" style={linkStyle}>โตเกียวไปเกียวโต</Link> เทียบรถบัสกับรถไฟสำหรับช่วงนั้น และ <Link href="/th/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>คู่มือชินคันเซ็น เกียวโต โตเกียว</Link> อธิบายขากลับ สำหรับเส้นทางอื่น ดูตารางเปรียบเทียบ <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>วิธีซื้อตั๋วชินคันเซ็น (ภาษาอังกฤษ)</Link> เทียบ smartEX สถานี Klook และ JR Pass พร้อมกฎที่นั่งสำหรับสัมภาระขนาดใหญ่
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            แวะนาโกย่าระหว่างทางจากโตเกียวไปโอซาก้าได้ไหม?
          </h3>
          <p className={styles.bodyText}>
            ได้ ถ้าใช้ตั๋วโดยสารพื้นฐานสำหรับการเดินทางระยะทางเกิน 100 กม.: JR Central อนุญาตให้แวะลงระหว่างทาง (ออกจากประตูตรวจตั๋วแล้วกลับเข้ามาใหม่) ที่สถานีระหว่างต้นทางและปลายทาง โดยห้ามย้อนกลับ ตั๋วรถด่วนพิเศษของชินคันเซ็นไม่สามารถใช้แวะลงระหว่างทางได้ จึงต้องซื้อโตเกียว → นาโกย่า และนาโกย่า → ชินโอซาก้าแยกกัน ส่วนตั๋วที่ซื้อผ่าน smartEX ไม่สามารถใช้แวะลงระหว่างทางได้ และตั๋วสำหรับช่วงการเดินทางที่เหลือจะใช้ไม่ได้ทันทีเมื่อลงจากรถ กฎนี้ตรวจสอบจาก <a href="https://global.jr-central.co.jp/en/tickets/type/stopovers.html" target="_blank" rel="noopener">หน้าการแวะลงระหว่างทาง</a> ของ JR Central และ smart-ex.jp เมื่อ 13 พฤศจิกายน 2026 ส่วนจะใช้เวลาที่นาโกย่าอย่างไร ดูได้ใน <Link href="/th/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>คู่มือชินคันเซ็น โตเกียว นาโกย่า</Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตั๋ว</span>
          <h2 className={styles.sectionTitle}>จองตั๋วชินคันเซ็นโตเกียวไปโอซาก้าอย่างไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ใช้ smartEX หากต้องการซื้อตั๋วแบบระบุที่นั่งในราคาต่ำที่สุด เปลี่ยนได้ฟรี และตั๋ว QR ที่ใช้ได้โดยไม่ต้องรับตั๋วกระดาษ ซื้อที่สถานีถ้าอยู่ในญี่ปุ่นแล้วและเดินทางวันนั้น และใช้ Klook ถ้าอยากชำระเงินพร้อมการจองอื่นของทริปในครั้งเดียว smartEX เปิดให้จองตั้งแต่เวลา 5:30 น. ของวันก่อนวันเดินทาง 1 ปี จนถึง 4 นาทีก่อนรถออก และที่นั่งจะยืนยันหลัง 8:00 น. 1 เดือนล่วงหน้า
          </p>
          <Table
            head={["ช่องทาง", "ราคา", "ตั๋วและการรับตั๋ว", "การเปลี่ยนและคืนเงิน", "ที่นั่งสำหรับสัมภาระขนาดใหญ่"]}
            rows={bookingRows.map((r) => [r.route, r.price, r.ticket, r.cancel, r.bag])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "บริการ smartEX", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "สัมภาระขนาดใหญ่ใน smartEX", href: "https://smart-ex.jp/en/entraining/oversized-baggage/" },
              { label: "สัมภาระขนาดใหญ่ของ JR Central", href: "https://global.jr-central.co.jp/en/info/oversized-baggage/" },
              { label: "ประกาศของ JR Central และ JR West (ราคาที่สถานี)", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
              { label: "ตั๋ว NOZOMI/MIZUHO ใน japanrailpass.net", href: "https://japanrailpass.net/en/use/special-ticket/" },
              { label: "หน้าเส้นทางรถไฟโตเกียว → โอซาก้าของ Klook (เงื่อนไขแสดงตอนชำระเงิน)" },
            ]}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เลือกขบวนและประเภทที่นั่งบน Klook →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            ชินคันเซ็นโตเกียวไปโอซาก้าต้องจองล่วงหน้าไหม?
          </h3>
          <p className={styles.bodyText}>
            วันปกติไม่ต้อง แต่ต้องจองในวันต่อไปนี้: รถไฟโนโซมิให้บริการเฉพาะที่นั่งแบบระบุที่นั่งทุกตู้ จึงไม่มีตั๋วโนโซมิที่นั่งแบบไม่ระบุที่นั่งสำหรับซื้อวันเดินทาง และที่นั่งในขบวนช่วงเช้าจะถูกจองเต็มก่อน ฮิคาริและโคดามะยังมีตู้โดยสารแบบไม่ระบุที่นั่ง แต่ JR เตือนว่าอาจแออัดมาก ตรวจสอบจากเว็บไซต์ JR Central เมื่อ {EARLIER}
          </p>
          <ul className={styles.pickList}>
            {nozomiAllReservedPeriods.map((period) => (
              <li key={period}>
                <span className={styles.proIcon}>▸</span>
                <span><strong>{period}</strong></span>
              </li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            นอกช่วงเหล่านี้ ควรจองล่วงหน้าเพียง 3 กรณี: กระเป๋าที่มีขนาดรวม 3 ด้าน 161 ถึง 250 ซม. ซึ่งต้องใช้ที่นั่งแบบระบุที่นั่งที่มีพื้นที่วางสัมภาระขนาดใหญ่ (หากขึ้นรถไฟโดยไม่ได้จองที่นั่งสำหรับสัมภาระขนาดใหญ่ ต้องจ่าย ¥1,000 และกระเป๋าที่มีขนาดรวม 3 ด้านเกิน 250 ซม. ไม่สามารถนำขึ้นรถไฟได้) ต้องต่อรถตามเวลาที่กำหนด หรืออยากเห็นภูเขาไฟฟูจิ ตู้โดยสารแบบไม่ระบุที่นั่งไม่มีที่นั่งทั้งสองแบบนี้ กฎสัมภาระตรวจสอบจาก <a href="https://global.jr-central.co.jp/en/info/oversized-baggage/" target="_blank" rel="noopener noreferrer">หน้าสัมภาระขนาดใหญ่</a> ของ JR Central เมื่อ {OWN}
          </p>
          <p className={styles.bodyText}>
            ถ้าปัญหาอยู่ที่กระเป๋า ไม่ใช่ที่นั่ง ก็ส่งกระเป๋าแยกได้: บริการส่งกระเป๋าภายในวันเดียวของ LuggAgent บน Klook ส่งกระเป๋าจากโรงแรมในเขตโตเกียวไปโรงแรมในเขตโอซาก้า ก่อนจองให้ตรวจสอบในหน้ารายละเอียดบริการว่าโรงแรมทั้งสองแห่งอยู่ในพื้นที่ให้บริการ และเวลาสิ้นสุดการรับกระเป๋าในช่วงเช้า ทางเลือกที่ช้ากว่าและถูกกว่าคือ TA-Q-BIN ของยามาโตะ ราคาตามขนาดดูได้ใน <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>คู่มือบริการส่งกระเป๋าเดินทางในญี่ปุ่น (ภาษาอังกฤษ)</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={LUGGAGE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ส่งกระเป๋าโตเกียว → โอซาก้าภายในวันเดียว →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ที่นั่งชมภูเขาไฟฟูจิ</span>
          <h2 className={styles.sectionTitle}>นั่งฝั่งไหนถึงจะเห็นภูเขาไฟฟูจิเมื่อเดินทางจากโตเกียวไปโอซาก้า?</h2>
          <p className={styles.bodyText}>
            ฝั่งขวาเมื่อเดินทางไปทางตะวันตก: <strong>ที่นั่ง E</strong> ในตู้โดยสารชั้นปกติ หรือ <strong>ที่นั่ง D</strong> ในกรีนคาร์ ซึ่งเป็นที่นั่งที่คู่มือของ JR Central ระบุไว้ เลือกที่นั่งจากผังใน smartEX หรือแจ้งพนักงานที่ช่องจำหน่ายตั๋วได้ การมองเห็นขึ้นอยู่กับสภาพอากาศ และ JR Central ระบุว่าอาจมองไม่เห็นภูเขา ตรวจสอบจาก <a href="https://global.jr-central.co.jp/en/goldenroute/shinkansen/" target="_blank" rel="noopener noreferrer">Shinkansen Perfect Guide ของ JR Central</a> เมื่อ {EARLIER}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การปรับราคา</span>
          <h2 className={styles.sectionTitle}>ราคาชินคันเซ็นโตเกียวไปโอซาก้าจะขึ้นไหม?</h2>
          <p className={styles.bodyText}>
            ขึ้น ตั้งแต่ปี 2027 JR Central และ JR West ประกาศเมื่อ 16 ตุลาคม 2026 ว่าราคาตั๋วโนโซมิแบบระบุที่นั่งจะปรับขึ้นสำหรับ<strong>ตั๋วที่ซื้อตั้งแต่ 1 กรกฎาคม 2027</strong> ทำให้โตเกียว–ชินโอซาก้าเปลี่ยนจาก {WINDOW_NOZOMI} เป็น <strong>¥15,420</strong> กรีนคาร์เปลี่ยนจาก ¥19,590 เป็น <strong>¥23,290</strong> สำหรับการเดินทางตั้งแต่ 15 ธันวาคม 2027 ราคาตั๋วแบบไม่ระบุที่นั่งจะไม่เปลี่ยนแปลง และทริปที่จองก่อนวันดังกล่าวไม่ได้รับผลกระทบ ประกาศนี้ระบุเฉพาะราคาที่สถานี ไม่มีราคา smartEX ตรวจสอบเมื่อ {EARLIER}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เมื่อเดินทางถึง</span>
          <h2 className={styles.sectionTitle}>ลงชินคันเซ็นแล้วควรพักย่านไหนในโอซาก้า?</h2>
          <p className={styles.bodyText}>
            อุเมดะหรือนัมบะ ทั้งสองย่านเดินทางจากสถานีชินโอซาก้าได้ด้วยรถไฟใต้ดินสายมิโดสุจิ ชินคันเซ็นไม่ได้วิ่งถึงสถานีโอซาก้า การนั่งรถไฟใต้ดินช่วงสุดท้ายนี้จึงเป็นส่วนหนึ่งของทุกทริป อุเมดะอยู่ห่างออกไป 2 สถานี ส่วนนัมบะนั่งรถไฟขบวนเดิมต่อไปอีกไม่กี่สถานี <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>คู่มือแนะนำย่านที่พักในโอซาก้า (ภาษาอังกฤษ)</Link> เทียบแต่ละย่านอย่างละเอียด ถ้ามาถึงช่วงสาย Osaka Amazing Pass 1 วันราคา {PRICES.osakaAmazingPass.adult} ใช้กับรถไฟใต้ดินและสถานที่ท่องเที่ยวได้ (ราคาจากผู้ให้บริการ ตรวจสอบเมื่อ {dateLabel(PRICES.osakaAmazingPass.checked, LOCALE)}) <Link href="/guides/attractions/osaka-attractions-pass" style={linkStyle}>ตารางจุดคุ้มทุน Osaka Amazing Pass (ภาษาอังกฤษ)</Link> มีการคำนวณ และ <Link href="/guides/attractions/osaka-2-day-itinerary" style={linkStyle}>แผนเที่ยวโอซาก้า 2 วัน (ภาษาอังกฤษ)</Link> ช่วยวางแผนการเที่ยวหลังจากนั้น
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Osaka Amazing Pass →
            </KlookLink>
            <KlookLink href={FOOD_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์อาหารโดทงโบริ →
            </KlookLink>
          </div>
        </section>

        <KlookStayAreas
          heading="โรงแรมในโอซาก้าใกล้สายมิโดสุจิ"
          intro="ทั้งสามย่านเดินทางจากสถานีชินโอซาก้าได้ด้วยรถไฟใต้ดินสายมิโดสุจิ จึงควรเลือกย่านที่พักตามแผนเที่ยวหลังจากเดินทางถึง ไม่ใช่ตามวิธีเดินทางจากชินโอซาก้า"
          areas={stayAreas}
          mapPlace="umeda"
        />

        <KlookTripPrep
          label="จองพร้อมตั๋วรถไฟ"
          heading="สิ่งที่ควรจองสำหรับวันที่เดินทางถึง"
          intro="การเดินทางด้วยรถไฟเป็นเพียงส่วนเดียวของวันนั้นที่ JR จัดการให้แล้ว ส่วนที่เหลือต้องเตรียม: อาหารกลางวันที่ปลายทาง การเดินทางในเมือง ที่พัก อินเทอร์เน็ตมือถือ และถ้าบินกลับจากคันไซ บริการส่งกระเป๋าในเช้าวันสุดท้าย"
          items={arrivalPrep}
        />

        <KlookTourPicks
          heading="สิ่งที่ควรจองสำหรับบ่ายวันแรก"
          intro="หากเดินทางถึงช่วงเที่ยง 2 กิจกรรมนี้จะช่วยให้ใช้เวลาในวันนั้นได้เต็มที่ เปิดหน้ารายการเพื่อดูวันที่ว่างและราคาปัจจุบันในวันที่คุณเดินทาง"
          tours={tourPicks}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ก่อนเดินทาง</span>
          <h2 className={styles.sectionTitle}>สิ่งที่ควรเตรียมก่อนขึ้นรถไฟ</h2>
          <p className={styles.bodyText}>
            อินเทอร์เน็ตมือถือ เพราะการเปลี่ยนตั๋วผ่าน smartEX การใช้ตั๋ว QR และการตรวจสอบประกาศแจ้งความล่าช้าของรถไฟล้วนทำผ่านโทรศัพท์ และคุณจะต้องใช้แผนที่ทันทีที่ลงจากรถที่ชินโอซาก้า{" "}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              ดู Klook eSIM →
            </KlookLink>{" "}
            <Link href="/th/guides/esim/best-esim-japan" style={linkStyle}>คู่มือ eSIM ญี่ปุ่น</Link> เทียบกับตัวเลือกอื่น
          </p>
          <p className={styles.bodyText}>
            ถ้าไปโอซาก้าเพื่อ Universal Studios Japan ให้ซื้อบัตรเข้าสวนก่อนออกจากโตเกียว เพราะ USJ ไม่ขายบัตรที่ประตูแล้ว{" "}
            <Link href="/th/guides/attractions/usj-tickets-express-pass" style={linkStyle}>บัตร USJ 2026 และ Express Pass</Link>{" "}
            เทียบ Studio Pass 1 วัน 1.5 วัน 2 วัน และ Express Pass แต่ละแบบไว้ในตารางเดียว
          </p>
        </section>

        <Related
          items={[
            { href: "/guides/attractions/japan-first-time-itinerary", title: "แผนเที่ยวญี่ปุ่นครั้งแรก 2026: 9 วันแบบรายวัน (ภาษาอังกฤษ)" },
            { href: "/guides/transport/shinkansen-guide", title: "คู่มือชินคันเซ็น 2026: ตั๋ว พาส และเคล็ดลับสำหรับมือใหม่ (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/tokyo-to-kyoto", title: "ชินคันเซ็น โตเกียว เกียวโต 2026: ราคา" },
            { href: "/th/guides/transport/kyoto-to-tokyo-shinkansen", title: "ชินคันเซ็น เกียวโต โตเกียว 2026: เวลาเดินทาง ราคา และวิธีจองตั๋ว" },
            { href: "/th/guides/transport/tokyo-to-nagoya-shinkansen", title: "ชินคันเซ็น โตเกียว นาโกย่า 2026: ราคา" },
            { href: "/guides/transport/jr-pass-guide", title: "ราคา JR Pass 2026: ราคาใหม่ตั้งแต่ 1 ต.ค. และคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองที่นั่ง แล้ววางแผนเที่ยวโอซาก้าต่อ</h2>
            <p className={styles.ctaBannerDesc}>เลือกที่นั่ง E หากต้องการชมวิวภูเขาไฟฟูจิ เลือกตู้โดยสารแบบระบุที่นั่งหากมีกระเป๋าใบใหญ่ และเลือกฮิคาริหากถือ JR Pass</p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋วโตเกียว → โอซาก้า →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
