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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  furanoBieiBluePondDayTour,
  japanWinterStayAreas,
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Thai edition of /guides/transport/hokkaido-rail-pass, as of 2026-12-08 (task
// jtk-20261207-TR03). Same sections, tables, FAQ (10) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Hokkaido, checked 3 Nov 2026);
// nothing added and no first-hand claims.
// Title term: JR Hokkaido Rail Pass, kept in Latin script the way Thai guides write it
// (trvlogue.com/th "JR Pass Hokkaido ... คุ้มไหม", th.trip.com "JR PASS ฮอกไกโด",
// 12go.asia/th "บัตรโดยสารรถไฟ JR Hokkaido"), with บัตรรถไฟเจอาร์ฮอกไกโด alongside and คุ้มไหม as
// the question Thai results ask.
// Klook ad id: the spare list in data/klook-adids.json was empty on 8 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/hokkaido-rail-pass";
const TITLE = "JR Hokkaido Rail Pass 2026: ราคา 5 วัน ¥22,000 คุ้มไหม";
const H1 = "JR Hokkaido Rail Pass (2026): ราคา รถไฟที่ใช้ได้ และคุ้มไหม";
const DESC =
  "JR Hokkaido Rail Pass (บัตรรถไฟเจอาร์ฮอกไกโด) ซื้อล่วงหน้า 5 วัน ¥22,000 7 วัน ¥28,000 10 วัน ¥37,000 ใช้กับรถไฟขบวนไหนได้ ทำไมใช้กับชินคันเซ็นไม่ได้ และแผนการเดินทางแบบไหนที่เริ่มคุ้ม";

const CHECKED_ISO = "2026-11-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);

const PASS_5 = "¥22,000";
const PASS_7 = "¥28,000";
const PASS_10 = "¥37,000";

const PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const AREA_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const TRANSFER_URL = klookFor(newChitoseAirportTransfers.url, LOCALE);
const FURANO_TOUR_URL = klookFor(furanoBieiBluePondDayTour.url, LOCALE);
const SAPPORO_HOTELS_URL = klookFor(japanWinterStayAreas[6].url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** ตาราง 1: ราคาอย่างเป็นทางการของ JR Hokkaido */
const priceRows = [
  { type: "5 วันติดต่อกัน", adultPre: PASS_5, adultStation: "¥23,000", childPre: "¥11,000", childStation: "¥11,500" },
  { type: "7 วันติดต่อกัน", adultPre: PASS_7, adultStation: "¥29,000", childPre: "¥14,000", childStation: "¥14,500" },
  { type: "10 วันติดต่อกัน", adultPre: PASS_10, adultStation: "¥38,000", childPre: "¥18,500", childStation: "¥19,000" },
];

/** ตาราง 2: พาสใช้กับอะไรได้บ้าง */
const coverageRows = [
  {
    service: "รถไฟด่วนพิเศษ รถไฟเร็ว และรถไฟท้องถิ่นของ JR Hokkaido",
    allowed: "✓ ใช้ได้",
    note: "นั่งตู้โดยสารชั้นปกติได้ทั้งแบบระบุที่นั่งและไม่ระบุที่นั่ง ปัจจุบันรถไฟด่วนพิเศษทุกขบวนเป็นแบบระบุที่นั่งทั้งหมด จึงต้องรับตั๋วระบุที่นั่งก่อนขึ้นรถ โดยไม่มีค่าใช้จ่ายเพิ่ม",
  },
  {
    service: "Rapid Airport (สนามบินนิวชิโตเสะ ⇄ ซัปโปโร ⇄ โอตารุ)",
    allowed: "✓ ใช้ได้",
    note: "การเดินทางระหว่างสนามบินกับซัปโปโรราคาปกติเที่ยวละ ¥1,230 แบบไม่ระบุที่นั่ง จึงเริ่มใช้พาสได้ตั้งแต่เดินทางถึงสนามบิน",
  },
  {
    service: "รถบัส JR Hokkaido บางสาย",
    allowed: "△ บางสาย",
    note: "JR Hokkaido ระบุสายรถบัสที่ใช้พาสได้ไว้ในไฟล์ PDF ไม่รวมรถบัสระหว่างเมืองและรถบัสเที่ยวพิเศษ",
  },
  {
    service: "ฮอกไกโดชินคันเซ็น (สถานีชินฮาโกดาเตะ-โฮคุโตะลงไปทางใต้)",
    allowed: "✗ ใช้ไม่ได้",
    note: "JR Hokkaido ระบุชัดว่าไม่รวม ชินฮาโกดาเตะ-โฮคุโตะไปโตเกียวต้องซื้อตั๋วแยก ราคาปกติ ¥23,760",
  },
  {
    service: "Green Car (ตู้โดยสารชั้นหนึ่ง)",
    allowed: "✗ จ่ายเพิ่ม",
    note: "ต้องจ่ายค่าธรรมเนียมรถด่วนพิเศษและค่า Green Car เพิ่มจากพาส",
  },
  {
    service: "รถไฟใต้ดินซัปโปโร รถราง และ South Hokkaido Railway",
    allowed: "✗ ใช้ไม่ได้",
    note: "พาสใช้ได้เฉพาะกับรถไฟของ JR ในตัวเมืองซัปโปโรยังต้องใช้บัตร Kitaca/Suica หรือตั๋วรถไฟใต้ดิน 1 วัน",
  },
  {
    service: "SL Fuyu-no-Shitsugen (รถไฟหัวรถจักรไอน้ำฤดูหนาว)",
    allowed: "✗ จ่ายค่าที่นั่งเพิ่ม",
    note: "JR Hokkaido เรียกเก็บค่าจองที่นั่งแยกต่างหากสำหรับขบวนนี้",
  },
];

/** ตาราง 3: ค่าโดยสารปกติที่ใช้คำนวณ ทั้งหมดเป็นเที่ยวเดียว */
const fareRows = [
  { journey: "สนามบินนิวชิโตเสะ → ซัปโปโร (Rapid Airport ไม่ระบุที่นั่ง)", fare: "¥1,230", note: "ตู้ u-Seat แบบระบุที่นั่ง ¥2,230" },
  { journey: "ซัปโปโร → โอตารุ (Rapid Airport ไม่ระบุที่นั่ง)", fare: "¥800", note: "แบบระบุที่นั่ง ¥1,800" },
  { journey: "ซัปโปโร → อาซาฮิคาวะ (รถไฟด่วนพิเศษ Lilac / Kamui)", fare: "¥5,440", note: "ใช้เวลา 1 ชม. 25 นาที ตามเส้นทางตัวอย่างของ JR Hokkaido" },
  { journey: "ซัปโปโร → ฟุราโนะ (Furano Lavender Express)", fare: "¥5,440", note: "วิ่งเฉพาะฤดูร้อน ใช้เวลาราว 2 ชม. รถไฟท้องถิ่นอาซาฮิคาวะ–ฟุราโนะ ¥1,380 อาซาฮิคาวะ–บิเอะ ¥680" },
  { journey: "ซัปโปโร → โนโบริเบ็ตสึ (รถไฟด่วนพิเศษ Hokuto / Suzuran)", fare: "¥4,890", note: "โทยะ ¥6,690" },
  { journey: "ซัปโปโร → ฮาโกดาเตะ (รถไฟด่วนพิเศษ Hokuto)", fare: "¥9,770", note: "เส้นทางที่ช่วยให้ใช้พาสได้คุ้มค่าที่สุด" },
  { journey: "ซัปโปโร → คุชิโระ (รถไฟด่วนพิเศษ Ozora)", fare: "¥10,320", note: "โอบิฮิโระ ¥8,120" },
  { journey: "ซัปโปโร → อาบาชิริ (รถไฟด่วนพิเศษ Okhotsk)", fare: "¥10,870", note: "ไปชมน้ำแข็งลอยตามชายฝั่งในฤดูหนาว" },
  { journey: "ซัปโปโร → วักกาไน (รถไฟด่วนพิเศษ Soya)", fare: "¥14,420", note: "จุดเหนือสุดของฮอกไกโด ค่าโดยสารเที่ยวเดียวก็เท่ากับสองในสามของราคาพาส 5 วันแล้ว" },
];

/** ตาราง 4: คำนวณความคุ้มค่าจากแผนการเดินทางจริง 4 แบบ */
const worthRows = [
  {
    plan: "5 วัน: ไปกลับสนามบิน ไปกลับฮาโกดาเตะ ไปกลับอาซาฮิคาวะ",
    normal: "¥32,880",
    pass: `${PASS_5} (พาส 5 วัน)`,
    verdict: "✓ ประหยัด ¥10,880",
    why: "¥1,230 × 2 + ¥9,770 × 2 + ¥5,440 × 2 แค่ไปกลับฮาโกดาเตะก็ ¥19,540 แล้ว",
  },
  {
    plan: "7 วัน: ไปกลับสนามบิน ไปกลับฮาโกดาเตะ ไปกลับคุชิโระ ไปกลับอาซาฮิคาวะ",
    normal: "¥53,520",
    pass: `${PASS_7} (พาส 7 วัน)`,
    verdict: "✓ ประหยัด ¥25,520",
    why: "ถ้ามีเส้นทางไกลไปทางตะวันออกและทางใต้ พาสที่ใช้ได้ทั่วฮอกไกโดคุ้มที่สุด",
  },
  {
    plan: "พักซัปโปโร 4 วัน: สนามบิน โอตารุ ฟุราโนะและบิเอะ อาซาฮิคาวะ",
    normal: "¥29,270",
    pass: "¥11,000 (Sapporo–Furano Area Pass)",
    verdict: "Area Pass คุ้มกว่า",
    why: "ตัวอย่างการคำนวณที่ JR Hokkaido จัดทำไว้ พาสที่ใช้ได้ทั่วฮอกไกโด 5 วันก็คุ้ม แต่ Area Pass ราคาเพียงครึ่งเดียว",
  },
  {
    plan: "พักซัปโปโร สนามบินกับเที่ยวโอตารุ 1 วัน",
    normal: "¥4,060",
    pass: `${PASS_5} (พาส 5 วัน)`,
    verdict: "✗ ไม่ต้องซื้อ",
    why: "¥1,230 × 2 + ¥800 × 2 ใช้บัตร IC จ่ายค่าโดยสารเป็นรายเที่ยวจะถูกกว่า",
  },
];

/** ตาราง 5: พาสที่มักสับสนกัน */
const passRows = [
  {
    pass: "JR Hokkaido Rail Pass",
    price: `${PASS_5} / ${PASS_7} / ${PASS_10} (5 / 7 / 10 วัน)`,
    covers: "JR Hokkaido ทุกสายยกเว้นฮอกไกโดชินคันเซ็น และรถบัส JR Hokkaido บางสาย",
    pick: "แผนการเดินทางที่ไปไกลกว่าเส้นทางซัปโปโร–อาซาฮิคาวะ เช่น ฮาโกดาเตะ คุชิโระ อาบาชิริ วักกาไน",
  },
  {
    pass: "Sapporo–Furano Area Pass",
    price: "4 วัน ¥11,000",
    covers: "สนามบินนิวชิโตเสะ ซัปโปโร โอตารุ อาซาฮิคาวะ บิเอะ ฟุราโนะ ใช้ไปโทมามุและใช้กับรถบัส JR ไม่ได้",
    pick: "พักซัปโปโรแล้วไปฟุราโนะ บิเอะ หรืออาซาฮิคาวะ",
  },
  {
    pass: "Sapporo–Noboribetsu Area Pass",
    price: "4 วัน ¥10,000",
    covers: "สนามบินนิวชิโตเสะ ซัปโปโร โอตารุ โนโบริเบ็ตสึ ไม่รวมโทยะและรถบัส JR",
    pick: "พักซัปโปโรแล้วไปพักค้างที่โนโบริเบ็ตสึออนเซ็น 1 คืน",
  },
  {
    pass: "JAPAN RAIL PASS (ทั่วประเทศ)",
    price: "¥53,000 / ¥84,000 / ¥105,000 (7 / 14 / 21 วัน)",
    covers: "JR ทั่วประเทศ รวมฮอกไกโดชินคันเซ็น",
    pick: "เฉพาะเมื่อเดินทางทางบกจากฮอนชูมาฮอกไกโดในทริปเดียวกัน",
  },
];

const buySteps = [
  {
    title: "ซื้อก่อนเดินทาง หรือซื้อที่สถานีในฮอกไกโด",
    desc: `ถ้าซื้อล่วงหน้าผ่านเว็บไซต์ JR-EAST Train Reservation บริษัทนำเที่ยวนอกญี่ปุ่น หรือแพลตฟอร์มอย่าง Klook จะประหยัดกว่าการซื้อที่สถานี ¥1,000 (เด็ก ¥500) JR Hokkaido ยังขายที่เคาน์เตอร์ที่กำหนดและเครื่องจำหน่ายตั๋วที่รองรับการสแกนหนังสือเดินทางที่สถานีรถไฟสนามบินนิวชิโตเสะและสถานีซัปโปโร ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "ใช้หนังสือเดินทางฉบับจริงในการรับพาส",
    desc: "JR Hokkaido กำหนดให้แสดงหนังสือเดินทางที่ยังไม่หมดอายุ ใช้บัตรพำนักหรือสำเนาหนังสือเดินทางแทนไม่ได้ หากซื้อล่วงหน้า ต้องนำใบยืนยันการจองไปแลกรับพาสที่เคาน์เตอร์หรือเครื่องจำหน่ายตั๋วที่กำหนด นักท่องเที่ยวส่วนใหญ่แลกรับพาสที่สถานีรถไฟสนามบินนิวชิโตเสะ",
  },
  {
    title: "เลือกวันเริ่มใช้ให้ดี เพราะเปลี่ยนภายหลังไม่ได้",
    desc: "พาส 5, 7 หรือ 10 วันนับต่อเนื่องจากวันเริ่มใช้ที่คุณเลือก และ JR Hokkaido ระบุว่าเปลี่ยนวันเริ่มใช้ไม่ได้ ไม่มีแบบเลือกใช้วันที่ไม่ต่อเนื่อง",
  },
  {
    title: "รับตั๋วระบุที่นั่งก่อนขึ้นรถไฟด่วนพิเศษทุกขบวน",
    desc: "รถไฟด่วนพิเศษเป็นแบบระบุที่นั่งทั้งหมด ต้องมีตั๋วระบุที่นั่งก่อนขึ้นรถ ผู้ถือพาสรับตั๋วระบุที่นั่งได้ที่เครื่องจำหน่ายตั๋วหรือเคาน์เตอร์โดยไม่ต้องจ่ายเพิ่ม",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR Hokkaido Rail Pass ราคาเท่าไร?",
    a: "ผู้ใหญ่ซื้อล่วงหน้า 5 วันติดต่อกัน ¥22,000 7 วัน ¥28,000 และ 10 วัน ¥37,000 ถ้าซื้อที่สถานีในฮอกไกโดจะแพงขึ้น ¥1,000 เป็น ¥23,000, ¥29,000 และ ¥38,000 เด็กอายุ 6 ถึง 11 ปีซื้อล่วงหน้า ¥11,000, ¥14,000 และ ¥18,500 ราคาอย่างเป็นทางการของ JR Hokkaido ตรวจสอบข้อมูลเมื่อ 3 พฤศจิกายน 2026",
  },
  {
    q: "JR Hokkaido Rail Pass คุ้มไหม?",
    a: "คุ้มถ้าเดินทางออกไปไกลจากซัปโปโร ไปกลับซัปโปโร–ฮาโกดาเตะราคาปกติ ¥19,540 หากใน 5 วันรวมการเดินทางไป-กลับอาซาฮิคาวะและสนามบินด้วย จะเป็น ¥32,880 มากกว่าพาส ¥22,000 อยู่ ¥10,880 แต่ไม่คุ้มถ้าเที่ยวแค่เส้นทางซัปโปโร–โอตารุ–ฟุราโนะ–อาซาฮิคาวะ เพราะ Sapporo–Furano Area Pass ราคา ¥11,000 ถูกกว่า ตัวอย่างของ JR Hokkaido เองคำนวณ 4 วันแบบนี้ไว้ที่ ¥29,270 ตามราคาปกติ",
  },
  {
    q: "JR Hokkaido Rail Pass ใช้กับชินคันเซ็นได้ไหม?",
    a: "ใช้ไม่ได้ JR Hokkaido ระบุชัดว่าพาสนี้ใช้กับฮอกไกโดชินคันเซ็นไม่ได้ ชินฮาโกดาเตะ-โฮคุโตะไปชินอาโอโมริหรือโตเกียวจึงต้องซื้อตั๋วแยก ไปโตเกียวราคาปกติ ¥23,760 ส่วน JAPAN RAIL PASS แบบทั่วประเทศใช้กับฮอกไกโดชินคันเซ็นได้",
  },
  {
    q: "ซื้อและรับ JR Hokkaido Rail Pass ได้ที่ไหน?",
    a: "ซื้อล่วงหน้าผ่าน JR-EAST Train Reservation บริษัทนำเที่ยวนอกญี่ปุ่น หรือแพลตฟอร์มอย่าง Klook หรือซื้อที่สถานีในฮอกไกโดโดยจ่ายเพิ่ม ¥1,000 รับหรือซื้อได้ที่เคาน์เตอร์ที่กำหนดหรือเครื่องจำหน่ายตั๋วที่รองรับการสแกนหนังสือเดินทาง JR Hokkaido ระบุว่าเครื่องเหล่านี้อยู่ที่สถานีสนามบินนิวชิโตเสะและสถานีซัปโปโร ต้องใช้หนังสือเดินทางตัวจริง ใช้สำเนาหรือบัตรผู้พำนักไม่ได้",
  },
  {
    q: "ควรเลือก JR Hokkaido Rail Pass หรือ Sapporo–Furano Area Pass?",
    a: "เลือก Sapporo–Furano Area Pass ราคา ¥11,000 ถ้าทุกการเดินทางใน 4 วันอยู่บนเส้นทางระหว่างสนามบินนิวชิโตเสะ ซัปโปโร โอตารุ อาซาฮิคาวะ บิเอะ และฟุราโนะ เลือก JR Hokkaido Rail Pass ถ้าแผนการเดินทางมีฮาโกดาเตะ โนโบริเบ็ตสึ โทยะ คุชิโระ อาบาชิริ หรือวักกาไน หรือต้องใช้มากกว่า 4 วัน",
  },
  {
    q: "JR Hokkaido Rail Pass ต้องใช้ติดต่อกัน หรือเลือกใช้วันที่ไม่ต่อเนื่องได้?",
    a: "ใช้ติดต่อกัน JR Hokkaido ขายเฉพาะแบบ 5, 7 และ 10 วันติดต่อกัน เริ่มจากวันที่คุณเลือก และเปลี่ยนวันเริ่มใช้ภายหลังไม่ได้",
  },
  {
    q: "JR Hokkaido Rail Pass รวมการจองที่นั่งไหม?",
    a: "รวม นั่งตู้โดยสารชั้นปกติแบบระบุที่นั่งได้โดยไม่ต้องจ่ายเพิ่ม รถไฟด่วนพิเศษในฮอกไกโดเป็นแบบระบุที่นั่งทั้งหมด จึงต้องมีตั๋วระบุที่นั่งก่อนขึ้นรถ ที่นั่ง Green Car ต้องจ่ายค่าธรรมเนียมรถด่วนพิเศษและค่า Green Car เพิ่ม",
  },
  {
    q: "ใช้กับรถไฟใต้ดินซัปโปโรหรือรถบัสได้ไหม?",
    a: "ใช้กับรถไฟใต้ดินซัปโปโร รถราง และ South Hokkaido Railway ไม่ได้ รถบัส JR Hokkaido บางสายใช้ได้ แต่รถบัสระหว่างเมืองและรถบัสเที่ยวพิเศษใช้ไม่ได้ ส่วน Area Pass ทั้งสองแบบใช้กับรถบัส JR Hokkaido ไม่ได้เลย",
  },
  {
    q: "ใครซื้อได้ และเด็กเล็กต้องมีพาสไหม?",
    a: "JR Hokkaido ขายให้ผู้ถือหนังสือเดินทางต่างชาติทุกคน หน้าจองของ Klook ระบุเพิ่มว่าผู้ที่มีสถานะพำนักถาวรในญี่ปุ่นซื้อผ่าน Klook ไม่ได้ เด็กอายุ 6 ถึง 11 ปีจ่ายราคาเด็ก และหน้าจองของ Klook ระบุว่าเด็กอายุ 0 ถึง 5 ปีเดินทางฟรีหากไม่ใช้ที่นั่งแยก",
  },
  {
    q: "JR Hokkaido Rail Pass ถูกกว่า JR Pass ไหม?",
    a: "ถูกกว่ามากถ้าเที่ยวแค่ฮอกไกโด พาส 7 วัน ¥28,000 เทียบกับ JAPAN RAIL PASS ทั่วประเทศ 7 วัน ¥53,000 หลังปรับราคา 1 ตุลาคม 2026 JR Pass จะคุ้มก็ต่อเมื่อเดินทางทางบกจากฮอนชูด้วย เพราะใช้กับฮอกไกโดชินคันเซ็นได้",
  },
];

const tours = [
  withKlookLocale(jrHokkaidoRailPass, LOCALE, {
    title: "JR Hokkaido Rail Pass",
    desc: "พาสที่ใช้ได้ทั่วฮอกไกโดของ JR Hokkaido ทั้งแบบใช้ติดต่อกันและแบบเลือกวัน เหมาะสำหรับเทียบราคาเมื่อบินเข้านิวชิโตเสะและเดินทางภายในฮอกไกโดโดยไม่ลงไปฮอนชู",
  }),
  withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
    title: "ทัวร์ 1 วันจากซัปโปโร: ฟุราโนะ บิเอะ บ่อน้ำสีฟ้า และชิกิไซโนะโอกะ",
    desc: "ทัวร์ 1 วันในพื้นที่ตอนในของฮอกไกโด พาเที่ยวบ่อน้ำสีฟ้าชิโรกาเนะและเนินดอกไม้ชิกิไซโนะโอกะ มีนั่งรถแทรกเตอร์และเวิร์กช็อปทำหมอนลาเวนเดอร์รวมอยู่ในการจอง",
  }),
  withKlookLocale(otaruSnowParkDayTour, LOCALE, {
    title: "ทัวร์ 1 วัน โอตารุ Shiroi Koibito Park และสวนหิมะ",
    desc: "ทัวร์ 1 วันในฮอกไกโดที่รวมคลองโอตารุและนาฬิกาไอน้ำ Shiroi Koibito Park และจุดเล่นหิมะ",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "JR Hokkaido Rail Pass" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function ThHokkaidoRailPassPage({ updated }: { updated: PageUpdated }) {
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
            เทียบพาสของ JR Hokkaido ที่ใช้ได้ทั่วฮอกไกโดกับค่าโดยสารปกติเมื่อซื้อตั๋วแยก และกับ Area Pass ราคาถูกกว่าอีกสองแบบที่คุ้มกว่าเมื่อพักซัปโปโร
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาเมื่อ ${CHECKED}`, "ข้อมูลอย่างเป็นทางการของ JR Hokkaido", "คำนวณความคุ้มค่าจากเส้นทางจริง"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>5 / 7 / 10 วัน</p>
                <p className={styles.verdictStatValue}>{PASS_5} / {PASS_7} / {PASS_10}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ซื้อที่สถานี</p>
                <p className={styles.verdictStatValue}>แพงกว่า ¥1,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>รถไฟด่วนพิเศษ</p>
                <p className={styles.verdictStatValue}>ใช้ได้ รวมค่าจองที่นั่ง</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ฮอกไกโดชินคันเซ็น</p>
                <p className={styles.verdictStatValue}>ใช้ไม่ได้</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR Hokkaido Rail Pass</strong> (บัตรรถไฟเจอาร์ฮอกไกโด) ซื้อล่วงหน้าราคา <strong>{PASS_5}</strong> สำหรับ 5 วันติดต่อกัน <strong>{PASS_7}</strong> สำหรับ 7 วัน และ <strong>{PASS_10}</strong> สำหรับ 10 วัน หรือ ¥23,000, ¥29,000 และ ¥38,000 ถ้าซื้อที่สถานีในฮอกไกโด (เด็กอายุ 6–11 ปีครึ่งราคา) ใช้กับรถไฟด่วนพิเศษ รถไฟเร็ว และรถไฟท้องถิ่นของ JR Hokkaido ได้ทุกขบวน รวมถึง Rapid Airport จากนิวชิโตเสะ จองที่นั่งได้โดยไม่ต้องจ่ายเพิ่ม และใช้กับรถบัส JR Hokkaido บางสายได้ แต่<strong>ใช้กับฮอกไกโดชินคันเซ็นไม่ได้</strong>ตั้งแต่ชินฮาโกดาเตะ-โฮคุโตะลงไปทางใต้ รวมถึงรถไฟใต้ดินซัปโปโรและที่นั่ง Green Car พาสเริ่มคุ้มค่าเมื่อมีแผนเดินทางไปฮาโกดาเตะหรือเดินทางไกลไปทางตะวันออก แค่ค่าโดยสารไป-กลับซัปโปโร–ฮาโกดาเตะก็ <strong>¥19,540</strong> แล้ว หากใน 5 วันรวมการเดินทางไป-กลับอาซาฮิคาวะและสนามบินด้วย ราคาปกติจะเป็น ¥32,880 หากพักที่ซัปโปโรและเที่ยวเฉพาะโอตารุ ฟุราโนะ บิเอะ และอาซาฮิคาวะ <strong>Sapporo–Furano Area Pass ราคา ¥11,000</strong> คุ้มกว่า ตรวจสอบราคาจาก jrhokkaido.co.jp เมื่อ {CHECKED}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ดู JR Hokkaido Rail Pass บน Klook →
              </KlookLink>
              <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                Sapporo–Furano Area Pass →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>JR Hokkaido Rail Pass ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            ผู้ใหญ่ {PASS_5}, {PASS_7} หรือ {PASS_10} ตามจำนวนวันติดต่อกัน 5, 7 หรือ 10 วัน หากซื้อก่อนเดินทางถึงญี่ปุ่น ผู้ใหญ่จะประหยัดได้คนละ ¥1,000 และเด็กคนละ ¥500
          </p>
          <Table head={["พาส", "ผู้ใหญ่ ซื้อล่วงหน้า", "ผู้ใหญ่ ซื้อที่สถานี", "เด็ก (6–11 ปี) ซื้อล่วงหน้า", "เด็ก ซื้อที่สถานี"]}>
            {priceRows.map((row) => (
              <tr key={row.type}>
                <td className={styles.tdProvider}>{row.type}</td>
                <td className={styles.tdPrice}>{row.adultPre}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.adultStation}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.childPre}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.childStation}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ราคาอย่างเป็นทางการของ JR Hokkaido ตรวจสอบข้อมูลเมื่อ {CHECKED} จำหน่ายตลอดทั้งปี เงื่อนไขสำหรับเด็กอายุต่ำกว่า 6 ปีอ้างอิงจากหน้าจองของ Klook: เด็กอายุ 0 ถึง 5 ปีเดินทางฟรีหากไม่ใช้ที่นั่งแยก
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใช้กับอะไรได้</span>
          <h2 className={styles.sectionTitle}>JR Hokkaido Rail Pass ใช้กับรถไฟขบวนไหนได้บ้าง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            JR Hokkaido ทุกสายยกเว้นฮอกไกโดชินคันเซ็น ทั้งรถไฟด่วนพิเศษ รถไฟเร็ว และรถไฟท้องถิ่น ในตู้โดยสารชั้นปกติแบบระบุที่นั่งหรือไม่ระบุที่นั่ง สิ่งที่พาสใช้ไม่ได้มักเป็นปัจจัยตัดสินว่าควรซื้อพาสหรือไม่
          </p>
          <Table head={["บริการ", "ใช้พาสได้ไหม", "หมายความว่าอย่างไร"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจากหน้าเว็บไซต์พาสของ JR Hokkaido เมื่อ {CHECKED} สำหรับรถไฟใต้ดินและบัตร IC ที่พาสไม่รวม ดู{" "}
            <Link href="/th/guides/transport/ic-cards-japan" style={sourceLink}>
              คู่มือบัตร IC ในญี่ปุ่น
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ชินคันเซ็น</span>
          <h2 className={styles.sectionTitle}>JR Hokkaido Rail Pass ใช้กับชินคันเซ็นได้ไหม?</h2>
          <p className={styles.bodyText}>
            ใช้ไม่ได้ JR Hokkaido ระบุชัดว่าพาสนี้ใช้กับ<strong>ฮอกไกโดชินคันเซ็น</strong>ไม่ได้ เส้นทางจากชินฮาโกดาเตะ-โฮคุโตะลงใต้ผ่านอุโมงค์เซกังไปชินอาโอโมริและโตเกียวจึงต้องซื้อตั๋วแยกเสมอ ราคาปกติของ JR Hokkaido จากชินฮาโกดาเตะ-โฮคุโตะไปโตเกียวเที่ยวเดียว ¥23,760
          </p>
          <p className={styles.bodyText}>
            ถ้าเดินทางทางบกมาจากโตเกียว มีสองวิธี คือซื้อตั๋วชินคันเซ็นแยกเฉพาะช่วงนั้นแล้วเริ่มใช้พาสฮอกไกโดที่ฮาโกดาเตะ หรือเทียบราคาพาสที่ใช้ข้ามช่องแคบได้{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>
              JAPAN RAIL PASS (ภาษาอังกฤษ)
            </Link>{" "}
            แบบทั่วประเทศใช้กับฮอกไกโดชินคันเซ็นได้ สำหรับพาสของ JR East ดูได้ใน{" "}
            <Link href="/th/guides/transport/jr-east-pass" style={linkStyle}>
              คู่มือ JR East Pass
            </Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>คุ้มไหม</span>
          <h2 className={styles.sectionTitle}>JR Hokkaido Rail Pass คุ้มไหม?</h2>
          <p className={styles.bodyText}>
            ลองรวมค่าโดยสารทุกเส้นทางที่วางแผนไว้ ค่าโดยสารด้านล่างทั้งหมดเป็นราคาปกติเที่ยวเดียวของ JR Hokkaido รวมที่นั่งรถไฟด่วนพิเศษแล้ว เส้นทางสั้นที่ไม่มีในหน้าค่าโดยสารภาษาอังกฤษของ JR Hokkaido (เช่น ซัปโปโร–บิเอะ ตรง) ไม่ได้นำมาคำนวณโดยประมาณ แต่ตัดออกไป ผลคำนวณจึงแสดงความคุ้มค่าของพาสต่ำกว่าความจริงเล็กน้อย
          </p>
          <Table head={["เส้นทาง (เที่ยวเดียว)", "ราคาปกติ", "รายละเอียด"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice}>{row.fare}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจากหน้าค่าโดยสารปกติของ JR Hokkaido เมื่อ {CHECKED} เด็กอายุ 6 ถึง 11 ปีจ่ายครึ่งราคา
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["แผนการเดินทาง", "ราคาปกติ", "พาส", "สรุป", "วิธีคำนวณ"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td className={styles.tdPrice}>{row.normal}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>วิธีตัดสินใจง่าย ๆ</strong> ค่าโดยสารไป-กลับซัปโปโร–ฮาโกดาเตะ 1 ครั้ง (¥19,540) ก็เกือบเท่าราคาพาส 5 วันแล้ว การไปคุชิโระ อาบาชิริ หรือวักกาไน 1 ครั้งก็เช่นกัน ถ้าแผนการเดินทางไม่มีทั้งสองอย่าง ให้เทียบกับ Area Pass ด้านล่างก่อนซื้อ
          </p>
          <p className={styles.bodyText}>
            ก่อนชำระเงิน ควรตรวจสอบอีกสองเรื่องในหน้าจองนอกเหนือจากราคา ได้แก่ <strong>เงื่อนไขการยกเลิก</strong> (เปลี่ยนวันเริ่มใช้ไม่ได้หลังจากออกพาสแล้ว) และ<strong>สถานีที่นำใบยืนยันการจองไปแลกรับพาสได้</strong> หากเดินทางถึงสนามบินนิวชิโตเสะช่วงดึก อาจต้องรับพาสในเช้าวันถัดไป
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดูรายละเอียด JR Hokkaido Rail Pass →
            </KlookLink>
            <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              เทียบกับ Sapporo–Furano Area Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>JR Hokkaido Rail Pass หรือ Sapporo–Furano Area Pass?</h2>
          <p className={styles.bodyText}>
            Sapporo–Furano Area Pass ราคา ¥11,000 สำหรับ 4 วัน ใช้กับสนามบินนิวชิโตเสะ ซัปโปโร โอตารุ อาซาฮิคาวะ บิเอะ และฟุราโนะได้ ถ้าทุกการเดินทางอยู่บนเส้นทางนี้ จะถูกกว่าพาสแบบ 5 วันที่ใช้ได้ทั่วฮอกไกโดถึงครึ่งหนึ่ง ตัวอย่างของ JR Hokkaido เอง (สนามบินไปซัปโปโร ฟุราโนะและบิเอะ 1 วัน อาซาฮิคาวะ 1 วัน แล้วแวะโอตารุก่อนกลับสนามบิน) คิดเป็นค่าโดยสารปกติรวม ¥29,270
          </p>
          <Table head={["พาส", "ราคา (ผู้ใหญ่ ซื้อล่วงหน้า)", "ใช้กับอะไรได้", "เหมาะกับใคร"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลราคาพาสฮอกไกโดจาก jrhokkaido.co.jp เมื่อ {CHECKED} Area Pass แพงกว่า ¥1,000 หากซื้อที่สถานี และซื้อหรือแลกรับพาสได้เฉพาะบางสถานี (สนามบินนิวชิโตเสะ ซัปโปโร และอาซาฮิคาวะหรือโนโบริเบ็ตสึ) ราคา JAPAN RAIL PASS เป็นราคาเมื่อซื้อนอกญี่ปุ่น หลังการปรับราคาเมื่อ 1 ตุลาคม 2026 จาก{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={sourceLink}>
              คู่มือ JR Pass (ภาษาอังกฤษ)
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>ควรใช้ JR Pass ในฮอกไกโดแทนไหม?</h2>
          <p className={styles.bodyText}>
            ควรก็ต่อเมื่อฮอกไกโดเป็นส่วนหนึ่งของทริปรถไฟที่ยาวกว่านั้น ถ้าเดินทางภายในฮอกไกโด JR Hokkaido Rail Pass 7 วันราคา {PASS_7} เทียบกับ JAPAN RAIL PASS ทั่วประเทศ 7 วัน <strong>¥53,000</strong> JR Pass จะคุ้มราคาก็ต่อเมื่อเดินทางทางบกจากฮอนชูด้วย เพราะรวมช่วงฮอกไกโดชินคันเซ็น (ชินฮาโกดาเตะ-โฮคุโตะ–โตเกียว เที่ยวเดียว ¥23,760) หากเดินทางโดยเครื่องบินมาลงที่สนามบินนิวชิโตเสะ ให้ซื้อพาสฮอกไกโด
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อและรับ JR Hokkaido Rail Pass ได้ที่ไหน?</h2>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            คุณสมบัติผู้ซื้อต่างกันเล็กน้อยตามช่องทางซื้อ <strong>JR Hokkaido</strong> ขายให้ผู้ถือหนังสือเดินทางต่างชาติทุกคน ส่วน<strong>หน้าจองของ Klook</strong> ระบุเพิ่มว่าผู้ที่มีสถานะพำนักถาวรในญี่ปุ่นซื้อไม่ได้ หากคุณถือหนังสือเดินทางต่างชาติและอาศัยอยู่ในญี่ปุ่น ให้เช็กก่อนจ่ายเงิน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู JR Hokkaido Rail Pass →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู eSIM ญี่ปุ่นของ Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            ทั้งการจองที่นั่ง การดูข้อมูลรถไฟล่าช้า และใบยืนยันการจอง ล้วนทำผ่านโทรศัพท์มือถือ จึงต้องมีอินเทอร์เน็ตมือถือที่ใช้ได้ตั้งแต่เดินทางถึง{" "}
            <Link href="/th/guides/esim/best-esim-japan" style={sourceLink}>
              คู่มือ eSIM ญี่ปุ่น
            </Link>{" "}
            เทียบแต่ละตัวเลือกจากราคาที่ตรวจสอบแล้ว
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจองที่นั่ง</span>
          <h2 className={styles.sectionTitle}>ใช้ JR Hokkaido Rail Pass ต้องจองที่นั่งไหม?</h2>
          <p className={styles.bodyText}>
            ต้องจองสำหรับรถไฟด่วนพิเศษ JR Hokkaido ระบุว่ารถไฟด่วนพิเศษเป็นแบบระบุที่นั่งทั้งหมด และต้องมีตั๋วระบุที่นั่งก่อนขึ้นรถ ผู้ถือพาสรับได้ฟรีที่เครื่องขายตั๋วหรือเคาน์เตอร์ ส่วนรถไฟเร็วและรถไฟท้องถิ่น รวมถึง Rapid Airport ไม่ต้องจอง
          </p>
          <p className={styles.bodyText}>
            หากเดินทางพร้อมอุปกรณ์สกีหรือพักโรงแรมที่รถไฟไปไม่ถึง การจองรถรับส่งจากนิวชิโตเสะเป็นอีกทางเลือกแทน Rapid Airport ดูการเปรียบเทียบรถบัสไปสกีรีสอร์ตได้ใน{" "}
            <Link href="/th/guides/attractions/niseko-ski-tours" style={linkStyle}>
              คู่มือเล่นสกีนิเซโกะ
            </Link>
          </p>
          <KlookLink
            href={TRANSFER_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            เทียบรถรับส่งสนามบินนิวชิโตเสะบน Klook →
          </KlookLink>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ไปเช้าเย็นกลับ</span>
          <h2 className={styles.sectionTitle}>ไปฟุราโนะ บิเอะ และโอตารุ นั่งรถไฟหรือไปกับทัวร์ดี?</h2>
          <p className={styles.bodyText}>
            ใช้พาสเดินทางไปสถานีอาซาฮิคาวะ บิเอะ และฟุราโนะได้ แต่หากจะไปบ่อน้ำสีฟ้าและเนินดอกไม้รอบบิเอะ ต้องนั่งรถต่อจากสถานี ทัวร์รถบัส 1 วันจากซัปโปโรพาเที่ยวจุดเหล่านี้ได้ครบในการจองครั้งเดียว{" "}
            <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>
              คู่มือทัวร์ฟุราโนะและบิเอะจากซัปโปโร (ภาษาอังกฤษ)
            </Link>{" "}
            เทียบเส้นทางชมไฟประดับฤดูหนาว เส้นทางลาเวนเดอร์ฤดูร้อน และการนั่งรถไฟ ส่วนการเที่ยวโอตารุนั้นต่างออกไป นั่ง Rapid Airport ระยะสั้น ¥800 ไปเองได้ง่ายโดยไม่ต้องใช้ทัวร์ ดู{" "}
            <Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en" style={linkStyle}>
              คู่มือเที่ยวโอตารุไปเช้าเย็นกลับ (ภาษาอังกฤษ)
            </Link>{" "}
            และ{" "}
            <Link href="/th/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>
              แผนเที่ยวฮอกไกโด 7 วัน
            </Link>{" "}
            ที่คำนวณความคุ้มค่าของพาสรายวัน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FURANO_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ 1 วัน ฟุราโนะและบิเอะ →
            </KlookLink>
            <KlookLink href={SAPPORO_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              โรงแรมใกล้สถานีซัปโปโร →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ส่วนพาสเฉพาะพื้นที่อีกสองแบบมีคู่มือแยก ได้แก่ <Link href="/guides/transport/sapporo-furano-area-pass" hrefLang="en" style={linkStyle}>Sapporo–Furano Area Pass (ภาษาอังกฤษ)</Link> สำหรับอาซาฮิคาวะ บิเอะ และฟุราโนะ และ <Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={linkStyle}>Sapporo–Noboribetsu Area Pass (ภาษาอังกฤษ)</Link> สำหรับโอตารุและโนโบริเบ็ตสึ หากเพิ่งเดินทางมาถึงสนามบิน <Link href="/th/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>สนามบินนิวชิโตเสะ ไปซัปโปโร</Link> ใช้เวลา 37 นาที ¥1,230 ด้วย Rapid Airport ซึ่งพาสทุกแบบในหน้านี้ใช้ได้
          </p>
        </section>
        <EsimCtaBottom />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="sapporo" />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="ควรจองอะไรเพิ่มสำหรับทริปเที่ยวฮอกไกโดด้วยรถไฟ"
          intro="พาสใช้สำหรับการเดินทางด้วยรถไฟ ส่วนรายการด้านล่างเป็นทัวร์และกิจกรรมสำหรับเที่ยวเมื่อถึงปลายทาง เปิดหน้าจองเพื่อดูราคาปัจจุบันในวันที่คุณเดินทาง"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/furano-biei-tour", title: "ทัวร์ฟุราโนะและบิเอะจากซัปโปโร (2026): ชมไฟประดับฤดูหนาว (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/hokkaido-7-day-itinerary", title: "เที่ยวฮอกไกโด 7 วัน 2027: แผนรายวัน" },
            { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "เที่ยวโอตารุแบบไปเช้าเย็นกลับจากซัปโปโร (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/sapporo-snow-festival-tours", title: "เทศกาลหิมะซัปโปโร 2027: 4–11 ก.พ." },
            { href: "/th/guides/attractions/niseko-ski-tours", title: "เล่นสกีที่นิเซโกะ 2027: รถรับส่ง คอร์สเรียนสกี และพื้นที่สกี 4 แห่ง" },
            { href: "/th/guides/transport/jr-east-pass", title: "JR East Pass 2026: ราคา ¥35,000 โทโฮคุ นากาโนะ นีงาตะ คุ้มไหม" },
            { href: "/guides/transport/jr-pass-guide", title: "ราคา JR Pass 2026: ราคาใหม่และคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/japan-winter-itinerary", title: "เที่ยวญี่ปุ่นหน้าหนาว 2026-27: 7 และ 10 วัน หิมะ ออนเซ็น" },
            { href: "/guides/transport", title: "คู่มือการเดินทางอื่น ๆ (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>ไปกลับฮาโกดาเตะ 1 ครั้งก็เกือบเท่าราคาพาสแล้ว</h2>
            <p className={styles.ctaBannerDesc}>
              {PASS_5} สำหรับรถไฟ JR Hokkaido 5 วัน รวมที่นั่ง ถ้าเที่ยวแค่ระหว่างซัปโปโรกับฟุราโนะ Area Pass ราคา ¥11,000 ถูกกว่า
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู JR Hokkaido Rail Pass →
              </KlookLink>
              <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู Sapporo–Furano Area Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
