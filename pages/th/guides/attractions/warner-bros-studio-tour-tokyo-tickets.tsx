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
import { GygCompareButton } from "../../../../components/GygCompare";
import {
  warnerBrosStudioTourTokyo,
  warnerBrosStudioTourSameDayPrep,
  haveFunInTokyoPremiumPass,
  warnerBrosStudioTourKlookTours,
  warnerBrosStudioTourHotels,
  tokyoSubwayTicket,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { notInCards, studioTourSameDay } from "../../../../lib/same-day-cards-1206";
import { gygWarnerBrosStudioTourTokyo } from "../../../../lib/gyg-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Thai edition of /guides/attractions/warner-bros-studio-tour-tokyo-tickets, as of 2026-12-03
// (task jtk-20261203-TR01). Same sections, tables, FAQ and Klook / GetYourGuide CTAs as the English
// page, in the same order. Every price, date, rule and source is the English page's (wbstudiotour.jp
// tickets, price list, FAQs, opening times, location, July 2026 price update, Dinner at Hogwarts
// pages); nothing added and no first-hand claims.
// Title term: "Warner Bros. Studio Tour Tokyo" — gotokyo.org/th and the Thai results write the studio
// tour under its Latin name, so it leads the title with แฮร์รี่ พอตเตอร์ โตเกียว after it.
// Harry Potter names follow the Thai edition / gotokyo.org/th: ฮอกวอตส์, ตรอกไดแอกอน, ชานชาลา 9¾,
// ฮอกวอตส์เอ็กซ์เพรส, กระทรวงเวทมนตร์, ห้องโถงใหญ่, ควิดดิช; Floo Network stays in English.
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/warner-bros-studio-tour-tokyo-tickets";
const GYG_SLUG = "warner-bros-studio-tour-tokyo-tickets";
const TITLE = "ตั๋ว Warner Bros. Studio Tour Tokyo 2026: ราคา แพ็กเกจ แฮร์รี่ พอตเตอร์ โตเกียว";
const DESC =
  "ตั๋ว Warner Bros. Studio Tour Tokyo (แฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว) ผู้ใหญ่ ¥6,600–¥7,300 เด็ก ¥4,000–¥4,400 ต้องระบุวันและเวลาเข้าชม เทียบเว็บไซต์ทางการกับ Klook แพ็กเกจ และช่วงที่ตั๋วขายหมด";

const P = PRICES.wbStudioTour;
const CHECKED = dateLabel(P.checked, LOCALE);
const LAST_CHECKED = P.checked;

const OFFICIAL = {
  tickets: "https://www.wbstudiotour.jp/en/tickets/",
  faqTickets: "https://www.wbstudiotour.jp/en/faqs/tickets/",
  priceUpdate: "https://www.wbstudiotour.jp/en/news_20251120/",
  revision2025: "https://www.wbstudiotour.jp/en/notice_20250116/",
  priceList: "https://www.wbstudiotour.jp/en/ticket-information/price/",
  openingTimes: "https://www.wbstudiotour.jp/en/plan-your-visit/opening-times/",
  location: "https://www.wbstudiotour.jp/en/plan-your-visit/location/",
  ticketsInfo: "https://www.wbstudiotour.jp/en/tickets-info/",
  digitalGuide: "https://www.wbstudiotour.jp/en/digital-guide/",
  dinnerWinter: "https://www.wbstudiotour.jp/en/dinner-at-hogwarts-magical-winter/",
  dinnerShare: "https://www.wbstudiotour.jp/en/dinner-at-hogwarts-magical-feast-share/",
};

const WB_URL = klookFor(warnerBrosStudioTourTokyo.url, LOCALE);
const PREMIUM_URL = klookFor(haveFunInTokyoPremiumPass.url, LOCALE);
const TOURS_URL = klookFor(warnerBrosStudioTourKlookTours.url, LOCALE);
const HOTELS_URL = klookFor(warnerBrosStudioTourHotels.url, LOCALE);
const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const PREMIUM_NAME = "Have Fun in Tokyo Premium Pass";
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { ticket: "บัตรเข้าชมมาตรฐาน", adult: "¥6,600–¥7,300", junior: "¥5,500–¥6,000", child: "¥4,000–¥4,400", from: "เข้าชมตั้งแต่ 1 ก.ค. 2026 (ราคาแตกต่างตามวัน)" },
  { ticket: "Package Ticket (พร้อม Digital Guide และหนังสือคู่มือที่ระลึก)", adult: "¥10,080–¥10,780", junior: "¥8,980–¥9,480", child: "¥7,480–¥7,880", from: "เข้าชมตั้งแต่ 1 ก.ค. 2026" },
  { ticket: "Afternoon Tea Package", adult: "¥14,000–¥14,700", junior: "¥12,900–¥13,400", child: "¥11,400–¥11,800", from: "เข้าชมตั้งแต่ 1 ก.ค. 2026 เปิดขายถึงวันเข้าชม 11 ม.ค. 2027" },
  { ticket: "Evening High Tea Package", adult: "¥16,500–¥16,800", junior: "¥15,300–¥15,500", child: "¥13,700–¥13,900", from: "ตารางราคา เปิดขายถึงวันเข้าชม 10 ม.ค. 2027" },
  { ticket: "Guided Tour Basic / Advance", adult: "¥10,800 / ¥14,800", junior: "¥9,600 / ¥13,600", child: "¥9,400 / ¥12,000", from: "ตารางราคา" },
  { ticket: "หมู่คณะ (20 คนขึ้นไป)", adult: "¥6,000", junior: "¥5,000", child: "¥3,600", from: "ไม่เปลี่ยนในการปรับราคาเดือนกรกฎาคม 2026" },
  { ticket: "ผู้อาศัยในเขตเนริมะ (รอบหลัง 13:00 น.)", adult: "¥5,000", junior: "¥4,150", child: "¥3,000", from: "ตารางราคา" },
  { ticket: "บัตรเข้าชมมาตรฐาน ราคาเดิม", adult: "¥7,000", junior: "¥5,800", child: "¥4,200", from: "1 เม.ย. 2025 – 30 มิ.ย. 2026 (ราคาเดียว)" },
];

const accessRows = [
  { from: "สถานีชินจูกุ", route: "รถไฟใต้ดินโทเอสายโอเอโดะ (Toei Oedo Line) ถึงสถานีโทชิมะเอ็นโดยไม่ต้องเปลี่ยนขบวน", time: "20 นาที", pass: "ได้ เป็นรถไฟใต้ดินสายโทเอ" },
  { from: "สถานีอิเคบุคุโระ (รถไฟเซบุ)", route: "รถไฟเซบุสายอิเคบุคุโระ (Seibu Ikebukuro Line) ถึงสถานีโทชิมะเอ็นโดยไม่ต้องเปลี่ยนขบวน", time: "17 นาที", pass: "ไม่ได้ เป็นรถไฟเอกชนของเซบุ" },
  { from: "สถานีโตเกียว", route: "ไม่มีรถไฟที่เดินทางถึงโดยตรง ต้องไปชินจูกุหรืออิเคบุคุโระก่อน แล้วใช้เส้นทางใดเส้นทางหนึ่งด้านบน", time: "ไม่มีข้อมูลอย่างเป็นทางการ", pass: "ใช้ได้เฉพาะช่วงสายโอเอโดะ" },
  { from: "สนามบินฮาเนดะ", route: "รถบัสลีมูซีนสนามบิน (Airport Limousine Bus) (เส้นทางฮาเนดะ ⇔ ฮิคาริงาโอกะ/เนริมะ) ลงที่ป้ายรถบัส \"WARNER BROS. STUDIO TOUR TOKYO\" ตั้งแต่ 1 มี.ค. 2026", time: "ไม่มีในหน้าการเดินทาง", pass: "ไม่ได้" },
  { from: "สถานีโทชิมะเอ็น", route: "เดินไปทางเข้า", time: "2 นาที", pass: "—" },
];

const buyRows = [
  { item: "ผู้ใหญ่ (18 ปีขึ้นไป) / เยาวชน (12–17 ปี) / เด็ก (4–11 ปี)", value: "เริ่มต้น ¥6,600 / ¥5,500 / ¥4,000 ราคาแตกต่างตามวันและแสดงในขั้นตอนชำระเงิน", source: "หน้าตั๋ว" },
  { item: "เด็กอายุไม่เกิน 3 ปี", value: "ฟรี เลือกบัตรเด็กเล็กแบบไม่มีค่าใช้จ่าย", source: "ตารางราคา" },
  { item: "ประเภทตั๋ว", value: "ระบุวันและเวลาเข้าชม ต้องเข้าชมภายใน 30 นาทีนับจากเวลาเข้าชมที่ระบุไว้ในการจอง", source: "FAQ เรื่องตั๋ว" },
  { item: "เปิดขายอยู่ตอนนี้", value: "วันเข้าชมถึง 31 มีนาคม 2027", source: "หน้าเวลาเปิดทำการ" },
  { item: "กำหนดเปิดขายตั๋วรอบถัดไป", value: "เว็บไซต์ทางการไม่ได้ระบุว่าจะเปิดขายตั๋วล่วงหน้ากี่เดือนหรือเปิดขายเวลาใดเป็นประจำ กำหนดการเปิดขายตั๋วสำหรับวันเข้าชมเพิ่มเติมจะประกาศผ่านบัญชีทางการบน X, Instagram, Facebook และ TikTok และแจ้งผู้สมัครรับจดหมายข่าว", source: "หน้าเวลาเปิดทำการ หน้าตั๋ว" },
  { item: "ตั๋ววันเดียวกัน", value: "จุดขายตั๋วหน้างานจำหน่ายเฉพาะตั๋วของรอบที่ยังมีที่ว่าง และรับเงินสดได้ที่จุดนี้เท่านั้น", source: "หน้าตั๋ว FAQ เรื่องตั๋ว" },
  { item: "ซื้อจากต่างประเทศ", value: "เว็บไซต์ทางการภาษาอังกฤษรับ Amex, Mastercard, Visa, JCB, UnionPay, Discover, Diners, Apple Pay และ Google Pay บัตรที่ไม่รองรับการยืนยันตัวตนผ่าน 3D Secure อาจใช้ชำระเงินไม่สำเร็จ มี WeChat Mini Program สำหรับนักท่องเที่ยวจีน", source: "หน้าตั๋ว FAQ เรื่องตั๋ว" },
  { item: "ช่องทางทางการอื่น", value: "เครื่องถ่ายเอกสารอเนกประสงค์ (Multi-Copy) ในร้าน 7-Eleven หรือเว็บไซต์ 7ticket (ภาษาญี่ปุ่นเท่านั้น) และตัวแทนจำหน่ายที่ได้รับอนุญาต รวมถึง Klook และ GetYourGuide", source: "FAQ เรื่องตั๋ว หน้าตัวแทนจำหน่ายที่ได้รับอนุญาต" },
  { item: "เอกสารที่ต้องแสดงในวันเข้าชม", value: "แสดงอีเมลยืนยันบนมือถือ ไม่ต้องพิมพ์", source: "FAQ เรื่องตั๋ว" },
];

const packageCompareRows = [
  {
    option: "บัตรเข้าชมมาตรฐานจากเว็บไซต์ทางการ (wbstudiotour.jp)",
    price: "ผู้ใหญ่ ¥6,600–¥7,300 เยาวชน ¥5,500–¥6,000 เด็ก ¥4,000–¥4,400",
    includes: "เดินชมสตูดิโอทัวร์ได้ทั้งหมดด้วยตัวเอง ระบุวันและเวลาเข้าชม 1 รอบ",
    sellOut: "ตั๋วสำหรับวันและเวลาที่ต้องการอาจขายหมด (ข้อความทางการ)",
    url: null as string | null,
  },
  {
    option: "บัตรเข้าชมมาตรฐานจาก Klook (ตัวแทนจำหน่ายที่ได้รับอนุญาต)",
    price: "เมื่อเลือกวันเข้าชมแล้ว ราคาจะแสดงในหน้าจองตามสกุลเงินที่เลือก",
    includes: "บัตรเข้าชมแบบระบุวันและเวลาเหมือนกัน ตั๋วออนไลน์ รองรับการจองและชำระเงินผ่านหน้าจอภาษาไทย",
    sellOut: "รอบเข้าชมตรงกับปฏิทินการจองบนเว็บไซต์ทางการ",
    url: WB_URL as string | null,
  },
  {
    option: "Package Ticket ทางการ",
    price: "ผู้ใหญ่ ¥10,080–¥10,780 (ประกาศเดือนกรกฎาคม 2026) ตารางราคาระบุเริ่มต้น ¥9,780",
    includes: "บัตรเข้าชม + Digital Guide + หนังสือคู่มือที่ระลึก",
    sellOut: "ใช้กับรอบเข้าชมที่เลือกไว้",
    url: null,
  },
  {
    option: "Digital Guide อย่างเดียว",
    price: "¥1,480 ต่อเครื่อง สามารถซื้อเพิ่มพร้อมตั๋วประเภทใดก็ได้",
    includes: "คู่มือเสียงภาษาญี่ปุ่น อังกฤษ จีน (ตัวย่อและตัวเต็ม) และเกาหลี",
    sellOut: "ไม่ระบุ",
    url: null,
  },
  {
    option: "Afternoon Tea / Evening High Tea Package",
    price: "ผู้ใหญ่เริ่มต้น ¥14,000 / เริ่มต้น ¥16,500",
    includes: "บัตรเข้าชม + อาฟเตอร์นูนที 90 นาที หรือไฮทีช่วงเย็น 120 นาที ที่ Backlot Cafe",
    sellOut: "เปิดให้จองเฉพาะรอบเข้าชมถึงวันที่ 11 / 10 มกราคม 2027",
    url: null,
  },
  {
    option: PREMIUM_NAME,
    price: "แสดงในหน้าจอง Klook",
    includes: "สตูดิโอทัวร์เป็นสถานที่ Premium A + Tokyo Subway Ticket 24 ชั่วโมง (สายโอเอโดะถึงโทชิมะเอ็น)",
    sellOut: "ยังต้องจองรอบเข้าชมสตูดิโอทัวร์แยกต่างหาก",
    url: PREMIUM_URL as string | null,
  },
  {
    option: "ตั๋ว Klook + Tokyo Subway Ticket (2 รายการ ในบัญชีเดียว)",
    price: "แสดงในหน้าจอง Klook แต่ละหน้า",
    includes: "บัตรเข้าชม + ตั๋ว Tokyo Metro และ Toei Subway 24, 48 หรือ 72 ชั่วโมง",
    sellOut: "รอบเข้าชมตรงกับปฏิทินการจองบนเว็บไซต์ทางการ",
    url: SUBWAY_URL as string | null,
  },
  {
    option: "รถบัสลีมูซีนสนามบิน (Airport Limousine Bus) จากสนามบินฮาเนดะ",
    price: "เว็บไซต์สตูดิโอทัวร์ไม่ได้ระบุค่าโดยสาร",
    includes: "รถบัสจอดที่ป้าย \"WARNER BROS. STUDIO TOUR TOKYO\" บริเวณทางเข้าหลัก (ตั้งแต่ 1 มี.ค. 2026) ซื้อตั๋วแยก",
    sellOut: "จองรถบัสกับผู้ให้บริการ",
    url: null,
  },
  {
    option: "แพ็กเกจทัวร์ที่รวมตั๋วเข้าชมและรถรับส่ง",
    price: "—",
    includes: "ไม่พบรายการใน Klook ที่รวมสตูดิโอทัวร์กับรถรับส่ง ณ วันที่ 1 ธ.ค. 2026",
    sellOut: "—",
    url: null,
  },
];

const packageRows = [
  {
    option: PREMIUM_NAME,
    ticket: "มี เลือกสตูดิโอทัวร์เป็นสถานที่ Premium A",
    transport: "มี เลือก Tokyo Subway Ticket 24 ชั่วโมงเป็นรายการ Premium B ใช้กับรถไฟใต้ดินโทเอสายโอเอโดะถึงโทชิมะเอ็นได้",
    hotel: "ไม่มี",
    url: PREMIUM_URL,
  },
  {
    option: "ตั๋วสตูดิโอทัวร์ + Tokyo Subway Ticket (จอง 2 รายการ ในบัญชี Klook เดียว)",
    ticket: "มี บัตรเข้าชมแบบระบุวันและเวลา",
    transport: "มี ตั๋ว Tokyo Metro และ Toei 24, 48 หรือ 72 ชั่วโมง รวมสายโอเอโดะ",
    hotel: "ไม่มี",
    url: SUBWAY_URL,
  },
  {
    option: "แพ็กเกจทัวร์ที่เกี่ยวข้องกับสตูดิโอบน Klook",
    ticket: "ระบุในหน้าจองแต่ละหน้า",
    transport: "ระบุในหน้าจองแต่ละหน้า ตรวจสอบจุดนัดพบก่อนจอง",
    hotel: "ไม่มี",
    url: TOURS_URL,
  },
  {
    option: "โรงแรมใกล้สตูดิโอทัวร์บน Klook",
    ticket: "ไม่มี จองตั๋วแยก",
    transport: "ไม่มี",
    hotel: "มี ห้องพักเท่านั้น",
    url: HOTELS_URL,
  },
  {
    option: "ตั๋ว + โรงแรม + รถรับส่งในการจองเดียว",
    ticket: "—",
    transport: "—",
    hotel: "ไม่พบแพ็กเกจลักษณะนี้จากการค้นหาบน Klook เมื่อวันที่ 23 พ.ย. 2026",
    url: null,
  },
];

const sellOutRows = [
  { item: "วันที่เปิดขายอยู่", value: "วันเข้าชมถึง 31 มีนาคม 2027 วันหลังจากนั้นจะประกาศทาง X, Instagram, Facebook และ TikTok ทางการ", source: "หน้าเวลาเปิดทำการ" },
  { item: "วันหยุดสุดสัปดาห์ วันหยุดนักขัตฤกษ์ ช่วงปลายปี", value: "ไม่มีการเผยแพร่ข้อมูลรายวันว่าวันไหนขายหมด เว็บไซต์ระบุเพียงว่าตั๋วสำหรับวันและเวลาที่ต้องการอาจขายหมด และราคาแตกต่างตามวัน", source: "หน้าตั๋ว" },
  { item: "ช่วง Magical Winter", value: "13 พฤศจิกายน 2026 – 11 มกราคม 2027", source: "หน้า Dinner at Hogwarts" },
  { item: "Dinner at Hogwarts ~Magical Winter~ (2, 3, 10, 11 ธ.ค. 2026)", value: "รอบขายล่วงหน้าสำหรับผู้รับจดหมายข่าวขายหมดแล้ว ตอนนี้ไม่มีตั๋ว อาจมีการเปิดขายเพิ่ม", source: "หน้า Magical Winter dinner" },
  { item: "Dinner at Hogwarts ~A Magical Feast to Share~ (5, 12 ธ.ค. 2026)", value: "ตอนนี้ไม่มีตั๋ว อาจมีการเปิดขายเพิ่ม", source: "หน้าตั๋ว" },
  { item: "จุดขายตั๋วหน้างาน", value: "ขายเฉพาะรอบที่ยังไม่ขายหมด", source: "หน้าตั๋ว" },
];

const ruleRows = [
  { item: "ผู้ใหญ่ (18 ปีขึ้นไป)", value: "¥6,600–¥7,300 แตกต่างตามวัน", source: "การปรับราคาเดือนกรกฎาคม 2026" },
  { item: "เยาวชน (12–17 ปี)", value: "¥5,500–¥6,000 แตกต่างตามวัน", source: "การปรับราคาเดือนกรกฎาคม 2026" },
  { item: "เด็ก (4–11 ปี)", value: "¥4,000–¥4,400 แตกต่างตามวัน", source: "การปรับราคาเดือนกรกฎาคม 2026" },
  { item: "เด็กอายุไม่เกิน 3 ปี", value: "ฟรี เลือกบัตรเด็กเล็กแบบไม่มีค่าใช้จ่าย", source: "ตารางราคา" },
  { item: "การคืนเงิน", value: "คืนเงินไม่ได้ และโอนให้ผู้อื่นไม่ได้", source: "FAQ เรื่องตั๋ว" },
  { item: "เปลี่ยนวันหรือเวลา", value: "ครั้งละ ¥1,500 ติดต่อฝ่ายบริการผู้เข้าชม (Visitor Services) ก่อนเวลาเข้าชมเดิมที่จองไว้", source: "หน้าตั๋ว" },
  { item: "ช่วงเวลาเข้า", value: "เข้าภายใน 30 นาทีนับจากเวลาที่จอง", source: "FAQ เรื่องตั๋ว" },
  { item: "เวลาที่ควรเผื่อ", value: "3–4 ชั่วโมง (ไม่จำกัดเวลา)", source: "FAQ เรื่องสิ่งอำนวยความสะดวก" },
  { item: "สถานีใกล้ที่สุด", value: "สถานีโทชิมะเอ็น เดิน 2 นาที", source: "หน้าการเดินทาง" },
];

const whoFor = [
  {
    title: "บัตรเข้าชมมาตรฐานเพียงพอสำหรับคนส่วนใหญ่",
    desc: "ผู้ใหญ่เริ่มต้น ¥6,600 ก็ชมได้ทั้งทัวร์ ทั้งห้องโถงใหญ่ (Great Hall) ตรอกไดแอกอน ฮอกวอตส์เอ็กซ์เพรสที่ชานชาลา 9¾ โถงกระทรวงเวทมนตร์ ตลอดจนฉาก เครื่องแต่งกาย และอุปกรณ์ประกอบฉาก ไม่มีโซนไหนในทัวร์ที่ต้องซื้อตั๋วราคาสูงกว่าจึงจะเข้าได้",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 4l-9 9 2 2 9-9z" />
        <path d="M5 19l2-6 4 4-6 2z" />
      </svg>
    ),
  },
  {
    title: "แพ็กเกจอาฟเตอร์นูนทีและไฮทีเพิ่มมื้ออาหาร ไม่ได้เพิ่มพื้นที่ชม",
    desc: "Afternoon Tea ทำให้ตั๋วผู้ใหญ่จากเริ่มต้น ¥6,600 เป็นเริ่มต้น ¥14,000 และ Evening High Tea เป็นเริ่มต้น ¥16,500 ส่วนต่างราว ¥7,400–¥9,900 คือค่ามื้ออาหาร ไม่ได้ทำให้ชมได้มากขึ้น เลือกแพ็กเกจนี้หากการรับประทานอาหารเป็นจุดประสงค์หลักของการมาเยือน ถ้าไม่ใช่ให้เลือกบัตรเข้าชมมาตรฐาน",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
        <path d="M16 9h2a2 2 0 0 1 0 4h-2" />
        <line x1="3" y1="21" x2="17" y2="21" />
      </svg>
    ),
  },
  {
    title: "จองวันและเวลาไว้ก่อน อย่าไปซื้อหน้างาน",
    desc: "ตั๋วเป็นแบบระบุวันและเวลา แม้สตูดิโอจะมีจุดขายตั๋วหน้างาน แต่ระบุชัดว่าแนะนำให้จองล่วงหน้า เพราะตั๋วสำหรับวันและเวลาที่ต้องการอาจขายหมด ให้ถือว่าการซื้อหน้างานเป็นทางสำรองเมื่อจองไม่ทัน ไม่ใช่แผนหลัก",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="3" x2="8" y2="7" />
        <line x1="16" y1="3" x2="16" y2="7" />
      </svg>
    ),
  },
];

const sellerRows = [
  {
    where: "เว็บไซต์ทางการ (wbstudiotour.jp)",
    lang: "เว็บไซต์ภาษาญี่ปุ่นและอังกฤษ มี WeChat Mini Program สำหรับนักท่องเที่ยวจีน",
    change: "คืนเงินไม่ได้ เปลี่ยนวันหรือเวลาครั้งละ ¥1,500 ผ่าน Visitor Services ก่อนเวลารอบเดิม",
  },
  {
    where: "Klook (ตัวแทนจำหน่ายที่ได้รับอนุญาต)",
    lang: "รองรับการจองและชำระเงินผ่านหน้าจอภาษาไทย ตั๋วออนไลน์บนมือถือ",
    change: "ใช้เงื่อนไขของ Klook ซึ่งแสดงในหน้าจองเมื่อเลือกวัน",
  },
  {
    where: "GetYourGuide (ตัวแทนจำหน่ายที่ได้รับอนุญาต)",
    lang: "จองและชำระเงินผ่านหน้าจอตามภาษาที่ตั้งไว้ในบัญชี GetYourGuide",
    change: "ใช้เงื่อนไขของ GetYourGuide อ่านได้ในหน้าจอง",
  },
  {
    where: "จุดขายตั๋วหน้างาน",
    lang: "บริเวณทางเข้าสตูดิโอในเขตเนริมะ",
    change: "เฉพาะเมื่อวันและเวลาที่ต้องการยังไม่ขายหมด",
  },
];

const steps = [
  {
    title: "เลือกวันและเวลาเข้าชมก่อน",
    desc: "การเข้าชมเป็นแบบระบุเวลา และเว็บไซต์ทางการเตือนว่ารอบที่ต้องการอาจขายหมด FAQ ทางการแนะนำให้เผื่อเวลา 3–4 ชั่วโมง ถ้าเลือกรอบบ่ายก็จะใช้เวลาถึงช่วงเย็นด้วย ต้องเข้าภายใน 30 นาทีนับจากเวลาบนตั๋ว",
  },
  {
    title: "เช็กราคาของวันที่จะไปจริง",
    desc: `สำหรับการเข้าชมตั้งแต่ 1 กรกฎาคม 2026 เว็บไซต์ทางการกำหนดราคาบัตรเข้าชมมาตรฐานตามวัน: ผู้ใหญ่ (18 ปีขึ้นไป) ¥6,600–¥7,300 เยาวชน (12–17 ปี) ¥5,500–¥6,000 และเด็ก (4–11 ปี) ¥4,000–¥4,400 เด็กอายุไม่เกิน 3 ปีเข้าฟรีด้วยบัตรเด็กเล็ก ราคาที่แสดงในขั้นตอนชำระเงินคือราคาของวันนั้น ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ตัดสินใจเรื่องแพ็กเกจอาฟเตอร์นูนทีและไฮทีก่อนชำระเงิน",
    desc: "Afternoon Tea และ Evening High Tea ซื้อพร้อมตั๋ว เพิ่มทีหลังไม่ได้ และทำให้ราคาบัตรผู้ใหญ่เพิ่มเป็นประมาณ 2 เท่าของราคาเดิม จึงควรตัดสินใจตอนจอง ไม่ควรรอจนถึงหน้างานจึงค่อยพิจารณาเลือกแพ็กเกจ",
  },
  {
    title: "ซื้อจากเว็บไซต์ทางการหรือตัวแทนจำหน่ายที่ได้รับอนุญาตเท่านั้น",
    desc: "เว็บไซต์ทางการระบุว่าใช้ได้เฉพาะตั๋วที่ซื้อโดยตรงหรือจากตัวแทนจำหน่ายที่ได้รับอนุญาต ตั๋วจากบุคคลที่สามที่ไม่ได้รับอนุญาต รวมถึงเว็บประมูล ใช้เข้าชมไม่ได้ Klook และ GetYourGuide อยู่ในรายชื่อตัวแทนจำหน่ายทางการทั้งคู่ Klook ขายบัตรเข้าชมแบบระบุวันและเวลาเหมือนกัน รองรับการจองและชำระเงินผ่านหน้าจอภาษาไทยและได้ตั๋วออนไลน์",
  },
  {
    title: "แน่ใจเรื่องวันก่อนชำระเงิน",
    desc: "ตั๋วคืนเงินไม่ได้ การจองทางการเปลี่ยนวันหรือเวลาได้ครั้งละ ¥1,500 และต้องแจ้ง Visitor Services ก่อนเวลารอบเดิม ถ้าซื้อจากตัวแทนจำหน่าย จะใช้เงื่อนไขการเปลี่ยนของช่องทางซื้อนั้นตามที่แสดงในหน้าจอง",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ตั๋ว Warner Bros. Studio Tour Tokyo (แฮร์รี่ พอตเตอร์ โตเกียว) ราคาเท่าไร",
    a: `บัตรเข้าชมมาตรฐานของ Warner Bros. Studio Tour Tokyo ราคาผู้ใหญ่ (18 ปีขึ้นไป) ¥6,600–¥7,300 เยาวชน (12–17 ปี) ¥5,500–¥6,000 และเด็ก (4–11 ปี) ¥4,000–¥4,400 ขึ้นอยู่กับวัน เด็กอายุไม่เกิน 3 ปีเข้าฟรีด้วยบัตรเด็กเล็ก Package Ticket ที่มี Digital Guide และหนังสือคู่มือที่ระลึก ผู้ใหญ่ ¥10,080–¥10,780 และ Afternoon Tea Package เริ่มต้น ¥14,000 ราคาทางการ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ควรซื้อแพ็กเกจไหนสำหรับแฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว",
    a: "บัตรเข้าชมมาตรฐานแบบระบุวันและเวลาชมได้ทั้งทัวร์ จึงเหมาะกับผู้เข้าชมส่วนใหญ่ เลือก Package Ticket ทางการเฉพาะเมื่ออยากได้ทั้ง Digital Guide (ซื้อแยก ¥1,480) และหนังสือคู่มือที่ระลึก และเลือกแพ็กเกจอาฟเตอร์นูนทีและไฮทีเฉพาะเมื่อมื้ออาหารคือจุดประสงค์ ถ้าวันนั้นจะนั่งรถไฟใต้ดิน ตั๋ว Klook คู่กับ Tokyo Subway Ticket ใช้กับสายโอเอโดะถึงโทชิมะเอ็นได้ ตรวจสอบเมื่อ 1 ธ.ค. 2026",
  },
  {
    q: "แพ็กเกจ Warner Bros. Studio Tour Tokyo แบบไหนรวมการเดินทาง",
    a: "บน Klook ใน Have Fun in Tokyo Premium Pass เลือกสตูดิโอทัวร์คู่กับ Tokyo Subway Ticket 24 ชั่วโมงได้ ซึ่งใช้กับรถไฟใต้ดินโทเอสายโอเอโดะจากชินจูกุถึงโทชิมะเอ็น (20 นาที) หรือจะจองตั๋วสตูดิโอทัวร์และ Tokyo Subway Ticket เป็น 2 รายการในบัญชี Klook เดียวก็ได้ ตั๋วจากเว็บไซต์ทางการไม่รวมค่าเดินทาง และไม่พบรายการใน Klook ที่รวมตั๋วกับรถรับส่ง ณ วันที่ 1 ธ.ค. 2026",
  },
  {
    q: "ตั๋วแฮร์รี่ พอตเตอร์ โตเกียว ขายหมดเมื่อไร",
    a: "เว็บไซต์ทางการไม่ได้เผยแพร่ว่าวันไหนขายหมดก่อน ระบุเพียงว่าตั๋วสำหรับวันและเวลาที่ต้องการอาจขายหมด และราคาแตกต่างตามวัน วันที่ 1 ธ.ค. 2026 เปิดขายวันเข้าชมถึง 31 มีนาคม 2027 แพ็กเกจอาฟเตอร์นูนทีและไฮทีเปิดขายถึง 10–11 มกราคม 2027 เท่านั้น และงาน Dinner at Hogwarts ทั้ง 2 งานในเดือนธันวาคม 2026 ไม่มีตั๋วเหลือ ควรจองทันทีที่กำหนดวันเดินทางได้",
  },
  {
    q: "ซื้อตั๋ว Warner Bros. Studio Tour Tokyo หน้างานได้ไหม",
    a: "ได้เฉพาะรอบที่ยังไม่ขายหมด เว็บไซต์ทางการขายตั๋วที่จุดขายตั๋วหน้างาน ซึ่งเป็นที่เดียวที่รับเงินสด แต่แนะนำให้จองล่วงหน้า เพราะตั๋วสำหรับวันและเวลาที่ต้องการอาจขายหมด ตรวจสอบเมื่อ 1 ธ.ค. 2026",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  withKlookLocale(warnerBrosStudioTourSameDayPrep[0], LOCALE, {
    label: "โรงแรมย่านชินจูกุ",
    ctaLabel: "ดูโรงแรมย่านชินจูกุบน Klook →",
    why: "รถไฟใต้ดินโทเอสายโอเอโดะวิ่งจากชินจูกุถึงโทชิมะเอ็นโดยไม่ต้องเปลี่ยนขบวนใน 20 นาที พักย่านชินจูกุจึงนั่งรถไฟขบวนเดียวไปกลับสตูดิโอทัวร์ได้",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[1], LOCALE, {
    label: "โรงแรมย่านอิเคบุคุโระ",
    ctaLabel: "ดูโรงแรมย่านอิเคบุคุโระบน Klook →",
    why: "รถไฟเซบุสายอิเคบุคุโระวิ่งจากอิเคบุคุโระถึงโทชิมะเอ็นโดยไม่ต้องเปลี่ยนขบวนใน 17 นาที เป็นเส้นทางที่ใช้เวลาเดินทางไปสตูดิโอทัวร์น้อยที่สุดตามข้อมูลทางการ",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[2], LOCALE, {
    label: "ทัวร์ชิมอาหารยามค่ำคืนในชินจูกุ: โอโมอิเดะโยโกโจ คาบูกิโจ โกลเด้นไก",
    ctaLabel: "ดูทัวร์กลางคืนชินจูกุ →",
    why: "ถ้าเลือกรอบเช้าหรือบ่ายต้นๆ ช่วงเย็นจะว่าง และสามารถนั่งรถไฟใต้ดินโทเอสายโอเอโดะจากโทชิมะเอ็นกลับชินจูกุได้โดยตรง เป็นทัวร์เดินแบบกลุ่ม 3 ชั่วโมงผ่านโอโมอิเดะโยโกโจ คาบูกิโจ และโกลเด้นไก",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[3], LOCALE, {
    label: "ทัวร์รถบัสเที่ยวโตเกียว 1 วัน",
    ctaLabel: "ดูทัวร์โตเกียว 1 วัน →",
    why: "สำหรับวันก่อนหรือหลังสตูดิโอทัวร์ ทัวร์มีไกด์พาเที่ยวสวนพระราชวังอิมพีเรียล อาซากุสะ และโตเกียวสกายทรี พร้อมคำบรรยายเสียงหลายภาษา",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[4], LOCALE, {
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชั่วโมง)",
    ctaLabel: "ดูตั๋วรถไฟใต้ดิน →",
    why: "การเดินทางจากชินจูกุไปโทชิมะเอ็นใช้รถไฟใต้ดินโทเอสายโอเอโดะ ตั๋ว 24, 48 หรือ 72 ชั่วโมงจึงใช้ไปกลับได้ ส่วนรถไฟเซบุสายอิเคบุคุโระจากอิเคบุคุโระเป็นรถไฟเอกชน ใช้ตั๋วนี้ไม่ได้",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[5], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ต้องเข้าชมภายใน 30 นาทีนับจากเวลาเริ่มรอบที่จองไว้ และKlook ออกตั๋วอิเล็กทรอนิกส์ที่แสดงผ่านโทรศัพท์มือถือได้ มีอินเทอร์เน็ตมือถือตั้งแต่สนามบินช่วยให้เปิดใบยืนยันการจองและเส้นทางไปโทชิมะเอ็นได้ทันที",
  }),
];

// Same-day cards under the first Klook button (task-jtk-20261206-04).
const SAME_DAY = studioTourSameDay(LOCALE, tripPrep);

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋ว Warner Bros. Studio Tour Tokyo" }];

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

function OptionCell({ url, children }: { url: string | null; children: ReactNode }) {
  return (
    <td className={styles.tdProvider}>
      {url ? (
        <KlookLink href={url} target="_blank" rel={KLOOK_REL}>
          {children}
        </KlookLink>
      ) : (
        children
      )}
    </td>
  );
}

export default function ThWarnerBrosStudioTourTokyoTicketsPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>
            {TITLE}{" "}
            <span style={{ display: "block", fontSize: "0.55em", fontWeight: 600, marginTop: "0.5rem" }}>
              แฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว: ราคาบัตรเข้าชม เทียบเว็บไซต์ทางการกับ Klook และช่วงที่ตั๋วขายหมด
            </span>
          </h1>
          <p className={styles.heroSubtitle}>
            ราคาตั๋ว Warner Bros. Studio Tour Tokyo ตั๋วทางการเทียบกับ Klook แพ็กเกจไกด์ น้ำชา และการเดินทาง ช่วงที่รอบเข้าชมขายหมด และรถไฟไปสถานีโทชิมะเอ็น
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาทางการ", "เทียบแพ็กเกจ"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* Answer first */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ตั๋วแฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว บนเว็บไซต์ทางการของ Warner Bros. Studio Tour Tokyo ราคาผู้ใหญ่ (18 ปีขึ้นไป) <strong>¥6,600–¥7,300</strong> เยาวชน (12–17 ปี) ¥5,500–¥6,000 และเด็ก (4–11 ปี) ¥4,000–¥4,400 ขึ้นอยู่กับวัน ตั๋วทุกใบต้องระบุวันและเวลาเข้าชม และไม่รับประกันว่าจะมีตั๋วขายในวันเข้าชม จุดขายตั๋วหน้างานจำหน่ายเฉพาะตั๋วของรอบที่ยังมีที่ว่าง วันที่ 1 ธันวาคม 2026 เปิดขายวันเข้าชมถึง 31 มีนาคม 2027 สตูดิโออยู่ห่างจากสถานีโทชิมะเอ็นเพียง 2 นาทีเมื่อเดินเท้า นั่งรถไฟใต้ดินโทเอสายโอเอโดะจากชินจูกุ 20 นาที หรือรถไฟเซบุสายอิเคบุคุโระจากอิเคบุคุโระ 17 นาที
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้นๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บัตรผู้ใหญ่</p>
                <p className={styles.verdictStatValue}>¥6,600–¥7,300</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บัตรเด็ก (4–11 ปี)</p>
                <p className={styles.verdictStatValue}>¥4,000–¥4,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาที่ควรเผื่อ</p>
                <p className={styles.verdictStatValue}>3–4 ชั่วโมง</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>สถานีใกล้ที่สุด</p>
                <p className={styles.verdictStatValue}>โทชิมะเอ็น (2 นาที)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> จองตั๋วแบบระบุวันและเวลาเข้าชมล่วงหน้าจากเว็บไซต์ทางการ หรือตัวแทนจำหน่ายที่ได้รับอนุญาตอย่าง Klook เพราะตั๋วรอบที่ต้องการอาจขายหมด ตั๋วไม่สามารถขอคืนเงินได้ และมีค่าธรรมเนียมเปลี่ยนวันครั้งละ ¥1,500 ตั๋วที่ซื้อต่อจากผู้อื่นหรือตั๋วที่ซื้อผ่านเว็บไซต์ประมูลไม่สามารถใช้เข้าชมได้ ตรวจสอบราคาเมื่อ {CHECKED}
            </p>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              ดูตั๋วสตูดิโอทัวร์บน Klook →
            </KlookLink>
          </div>
        </div>

        <KlookSameDayCards {...SAME_DAY} />

        {/* Package comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>แพ็กเกจ</span>
          <h2 className={styles.sectionTitle}>ควรซื้อแพ็กเกจไหนสำหรับแฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ซื้อบัตรเข้าชมมาตรฐานแบบระบุวันและเวลา ผู้ใหญ่ ¥6,600–¥7,300 ชมได้ทั้งทัวร์ ส่วนแพ็กเกจที่แพงกว่าเพิ่มไกด์ หนังสือคู่มือ หรือมื้ออาหาร ไม่ได้เพิ่มพื้นที่ชม ถ้าเดินทางจากชินจูกุให้ซื้อ Tokyo Subway Ticket เพิ่ม เพราะไม่มีแพ็กเกจไหนรวมรถรับส่ง
          </p>
          <Table head={["แพ็กเกจ", "ราคา (สำหรับผู้ใหญ่ เว้นแต่ระบุไว้เป็นอย่างอื่น)", "สิ่งที่รวม", "ขายหมดไหม"]}>
            <tr>
              <td className={styles.tdProvider}>สรุป</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>บัตรเข้าชมมาตรฐาน (ทางการหรือ Klook) + Tokyo Subway Ticket สำหรับสายโอเอโดะ เลือก Package Ticket เฉพาะเมื่ออยากได้ทั้ง Digital Guide และหนังสือคู่มือ</strong>
              </td>
            </tr>
            {packageCompareRows.map((row) => (
              <tr key={row.option}>
                <OptionCell url={row.url}>{row.option}</OptionCell>
                <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.includes}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.sellOut}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: 2026-12-01 ราคาและสิ่งที่รวมทางการจาก wbstudiotour.jp:{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">หน้าตั๋ว</a>,{" "}
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">ตารางราคา</a>,{" "}
            <a href={OFFICIAL.priceUpdate} target="_blank" rel="noopener">ประกาศปรับราคา</a>,{" "}
            <a href={OFFICIAL.ticketsInfo} target="_blank" rel="noopener">ข้อมูลตั๋ว</a> (สิ่งที่รวมใน Package Ticket),{" "}
            <a href={OFFICIAL.digitalGuide} target="_blank" rel="noopener">Digital Guide</a> และ{" "}
            <a href={OFFICIAL.location} target="_blank" rel="noopener">หน้าการเดินทาง</a> ราคาบน Klook เปลี่ยนตามวันและสกุลเงิน และแสดงในหน้าจองแต่ละหน้า
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋วแฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว บน Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="วันเดียวกัน จองในบัญชีเดียว"
          heading="วันที่ไปสตูดิโอทัวร์ ควรจองกิจกรรมอะไรเพิ่มเติม"
          intro="หลังจากใช้เวลาเข้าชมสตูดิโอในเขตเนริมะ 3–4 ชั่วโมง ก็ยังเหลือเวลาอีกครึ่งวัน และจากโทชิมะเอ็นนั่งรถไฟขบวนเดียวถึงชินจูกุหรืออิเคบุคุโระ สามารถจองรายการเหล่านี้ผ่านบัญชี Klook เดียวกับที่ใช้จองตั๋วเข้าชมได้"
          items={tripPrep.filter(notInCards(SAME_DAY.cards))}
        />

        {/* How to get tickets */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋วแฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว อย่างไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            จองรอบที่ระบุวันและเวลาบน wbstudiotour.jp ซึ่งรองรับบัตรชำระเงินที่ออกในต่างประเทศ Apple Pay และ Google Pay หรือจองผ่านตัวแทนจำหน่ายที่ได้รับอนุญาตอย่าง Klook บัตรเข้าชมมาตรฐานผู้ใหญ่เริ่มต้น ¥6,600 และจุดขายตั๋วหน้างานจำหน่ายเฉพาะตั๋วของรอบที่ยังมีที่ว่าง
          </p>
          <Table head={["หัวข้อ", "ข้อมูลทางการ (1 ธ.ค. 2026)", "แหล่งที่มา"]}>
            <tr>
              <td className={styles.tdProvider}>สรุป</td>
              <td colSpan={2} style={{ fontSize: "0.88rem" }}>
                <strong>จองออนไลน์แบบระบุวันและเวลาทันทีที่กำหนดวันเดินทางได้ ตอนนี้เปิดขายวันเข้าชมถึง 31 มีนาคม 2027</strong>
              </td>
            </tr>
            {buyRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: 2026-12-01 แหล่งที่มา:{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">หน้าตั๋ว</a>,{" "}
            <a href={OFFICIAL.faqTickets} target="_blank" rel="noopener">FAQ เรื่องตั๋ว</a>,{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">เวลาเปิดทำการ</a> และ{" "}
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">ตารางราคา</a> บน wbstudiotour.jp
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋วสตูดิโอทัวร์บน Klook →
            </KlookLink>
          </div>
        </section>

        {/* Release dates */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วันเปิดขาย</span>
          <h2 className={styles.sectionTitle}>ตั๋วแฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว เปิดขายเมื่อไร</h2>
          <p className={styles.bodyText}>
            วันที่ 1 ธันวาคม 2026 เว็บไซต์ทางการเปิดขายวันเข้าชมถึง 31 มีนาคม 2027 โดยไม่มีกฎตายตัว ไม่ระบุว่าเปิดขายล่วงหน้ากี่เดือนหรือกี่โมง วันหลังเดือนมีนาคม 2027 จะเปิดขายเมื่อสตูดิโอทัวร์ประกาศทาง X, Instagram, Facebook และ TikTok ทางการ และแจ้งผู้สมัครรับจดหมายข่าว
          </p>
          <p className={styles.bodyText}>
            กิจกรรมพิเศษมีกำหนดการเปิดขายตั๋วแยกต่างหาก ในวันเดียวกันงาน Dinner at Hogwarts ทั้ง 2 งานในเดือนธันวาคม 2026 ไม่มีตั๋วเหลือ โดยมีหมายเหตุทางการว่าอาจเปิดขายเพิ่ม Afternoon Tea Package เปิดขายถึงวันเข้าชม 11 มกราคม 2027 และ Evening High Tea ถึง 10 มกราคม 2027 แหล่งที่มา:{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">เวลาเปิดทำการ</a> และ{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">หน้าตั๋ว</a> บน wbstudiotour.jp ตรวจสอบล่าสุด 2026-12-01
          </p>
        </section>

        <EsimCtaTop />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Warner Bros. Studio Tour Tokyo ราคาเท่าไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            บัตรเข้าชมมาตรฐานผู้ใหญ่ ¥6,600–¥7,300 ขึ้นอยู่กับวัน สำหรับการเข้าชมตั้งแต่ 1 กรกฎาคม 2026 ก่อนหน้านั้น ตั้งแต่ 1 เมษายน 2025 ถึง 30 มิถุนายน 2026 ราคาเดียว ¥7,000
          </p>
          <Table head={["ตั๋ว", "ผู้ใหญ่ (18 ปีขึ้นไป)", "เยาวชน (12–17 ปี)", "เด็ก (4–11 ปี)", "ใช้กับ"]}>
            <tr>
              <td className={styles.tdProvider}>วิธีซื้อที่แนะนำ</td>
              <td colSpan={4} style={{ fontSize: "0.88rem" }}>
                <strong>บัตรเข้าชมแบบระบุวันและเวลาจากเว็บไซต์ทางการ หรือตั๋ว Klook คู่กับ Tokyo Subway Ticket สำหรับสายโอเอโดะ</strong> ทั้งสองช่องทางได้รับอนุญาตให้จำหน่ายตั๋วแบบระบุวันและรอบเวลาเข้าชมเช่นเดียวกัน
              </td>
            </tr>
            {priceRows.map((row) => (
              <tr key={row.ticket}>
                <td className={styles.tdProvider}>{row.ticket}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.junior}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.child}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.from}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} แหล่งที่มา:{" "}
            <a href={OFFICIAL.priceUpdate} target="_blank" rel="noopener">ประกาศปรับราคา</a> (ราคาเดือนกรกฎาคม 2026),{" "}
            <a href={OFFICIAL.revision2025} target="_blank" rel="noopener">ประกาศปรับราคาตั๋ว</a> (ราคาเดือนเมษายน 2025),{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">หน้าตั๋ว</a> และ{" "}
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">ตารางราคา</a> ทั้งหมดบน wbstudiotour.jp หน้าตารางราคาแสดงราคาขั้นต่ำของบัตรเข้าชมมาตรฐานต่ำกว่าประกาศเดือนกรกฎาคม 2026 และหน้าตั๋ว (ผู้ใหญ่ ¥6,300 เยาวชน ¥5,200 เด็ก ¥3,800) ราคาที่แสดงในขั้นตอนชำระเงินของวันที่เลือกคือราคาที่ใช้จริง เด็กอายุไม่เกิน 3 ปีต้องใช้บัตรเด็กเล็กแบบไม่มีค่าใช้จ่าย
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋วแฮร์รี่ พอตเตอร์ โตเกียว บน Klook →
            </KlookLink>
          </div>
        </section>

        {/* Rules */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>กฎการใช้ตั๋ว</span>
          <h2 className={styles.sectionTitle}>ตั๋วแฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว มีกฎอะไรบ้าง</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ตั๋วระบุวันและเวลาเข้าชม คืนเงินไม่ได้ และเปลี่ยนได้ในราคา ¥1,500 ทุกข้อด้านล่างมาจากเว็บไซต์ทางการของ Warner Bros. Studio Tour Tokyo ตรวจสอบเมื่อ {CHECKED}
          </p>
          <Table head={["หัวข้อ", `กฎทางการ (ตรวจสอบเมื่อ ${CHECKED})`, "แหล่งที่มา"]}>
            {ruleRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            แหล่งที่มา: wbstudiotour.jp หน้าตั๋ว ตารางราคา FAQ เรื่องตั๋ว FAQ เรื่องสิ่งอำนวยความสะดวก และหน้าการเดินทาง ตรวจสอบทั้งหมดเมื่อ {CHECKED}
          </p>
        </section>

        {/* Overview */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>Warner Bros. Studio Tour Tokyo คืออะไร</h2>
          <p className={styles.bodyText}>
            Warner Bros. Studio Tour Tokyo – The Making of Harry Potter คือการเดินชมฉากภาพยนตร์ เครื่องแต่งกาย และอุปกรณ์ประกอบฉากในอาคารตามจังหวะของตัวเอง บนพื้นที่สวนสนุกโทชิมะเอ็นเดิมในเขตเนริมะ เป็น Warner Bros. Studio Tour แห่งแรกในเอเชีย และมีฉากที่ผู้เข้าชมส่วนใหญ่ตั้งใจมาดู ทั้งห้องโถงใหญ่ (Great Hall) ตรอกไดแอกอน และฮอกวอตส์เอ็กซ์เพรสที่ชานชาลา 9¾
          </p>
          <p className={styles.bodyText}>
            สตูดิโอที่โตเกียวยังมีโซนจัดแสดงที่ไม่มีในสตูดิโอลอนดอน เช่น โถงกระทรวงเวทมนตร์ที่มีเตาผิง Floo Network และการถ่ายฉากควิดดิชหน้ากรีนสกรีน ที่นี่ไม่ใช่สวนสนุก ไม่มีเครื่องเล่น ผู้เข้าชมจะใช้เวลาส่วนใหญ่ไปกับการอ่านข้อความจัดแสดง ชมสิ่งจัดแสดง และถ่ายรูป มากกว่าการต่อคิว เป็นหนึ่งในไม่กี่สถานที่ในโตเกียวที่ต้องจองล่วงหน้า{" "}
            <Link href="/guides/attractions/things-to-do-tokyo">คู่มือที่เที่ยวในโตเกียว (ภาษาอังกฤษ)</Link> รวมที่อื่นที่ต้องใช้ตั๋วระบุวัน
          </p>
        </section>

        {/* Sell-out */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตั๋วว่าง</span>
          <h2 className={styles.sectionTitle}>ตั๋วแฮร์รี่ พอตเตอร์ โตเกียว ขายหมดเมื่อไร</h2>
          <p className={styles.bodyText}>
            เว็บไซต์ทางการไม่ได้ระบุว่าตั๋วสำหรับวันไหนมักขายหมดก่อน บอกเพียงว่าตั๋วสำหรับวันและเวลาที่ต้องการอาจขายหมด และวันที่ 1 ธันวาคม 2026 ข้อความ &quot;ตอนนี้ไม่มีตั๋ว&quot; ในหน้าตั๋วมีเฉพาะงาน Dinner at Hogwarts เดือนธันวาคม ถ้ารอบที่ต้องการขายหมด ให้ดูรอบเวลาอื่นในวันเดียวกันก่อน แล้วจึงดูตัวแทนจำหน่ายที่ได้รับอนุญาต Klook ขายบัตรเข้าชมแบบระบุวันและเวลาเหมือนกัน ส่วน Premium Pass และทัวร์บน Klook เปรียบเทียบไว้ในหัวข้อถัดไป จุดขายตั๋วหน้างานจำหน่ายเฉพาะตั๋วของรอบที่ยังมีที่ว่าง การเดินทางไปซื้อบัตรหน้างานโดยไม่จองล่วงหน้าจึงควรเป็นเพียงแผนสำรอง ไม่ใช่แผนหลัก สำหรับงาน Dinner at Hogwarts เดือนธันวาคม เว็บไซต์ทางการระบุว่าอาจเปิดขายตั๋วเพิ่ม
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เว็บไซต์ทางการเตือนว่าตั๋วสำหรับวันและเวลาที่ต้องการอาจขายหมด แต่ไม่ได้เผยแพร่ว่าวันไหนขายหมดก่อน ตารางด้านล่างจึงมีเฉพาะสิ่งที่เว็บไซต์ระบุไว้
          </p>
          <Table head={["หัวข้อ", `สถานะทางการ (ตรวจสอบเมื่อ ${CHECKED})`, "แหล่งที่มา"]}>
            <tr>
              <td className={styles.tdProvider}>สรุป</td>
              <td colSpan={2} style={{ fontSize: "0.88rem" }}>
                <strong>จองรอบเวลาทันทีที่กำหนดวันเดินทางได้ ตั๋วสำหรับวันเข้าชมหลังวันที่ 31 มีนาคม 2027 ยังไม่เปิดขาย</strong>
              </td>
            </tr>
            {sellOutRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} แหล่งที่มา:{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">เวลาเปิดทำการ</a>,{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">หน้าตั๋ว</a>,{" "}
            <a href={OFFICIAL.dinnerWinter} target="_blank" rel="noopener">Dinner at Hogwarts ~Magical Winter~</a> และ{" "}
            <a href={OFFICIAL.dinnerShare} target="_blank" rel="noopener">Dinner at Hogwarts ~A Magical Feast to Share~</a> บน wbstudiotour.jp
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            เดินทางกับเด็กใช่ไหม{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids">แผนการเดินทางโตเกียวกับเด็ก (ภาษาอังกฤษ)</Link> รวบรวมสถานที่ท่องเที่ยวสำหรับครอบครัวอื่น ๆ ที่ต้องจองตั๋วแบบระบุวัน ได้แก่ ดิสนีย์ LEGOLAND Discovery Center และ Sanrio Puroland เพื่อให้เลือกวันไปสตูดิโอทัวร์ให้เข้ากับตั๋วเหล่านั้น
          </p>
        </section>

        {/* Transport and hotel packages */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>แพ็กเกจ</span>
          <h2 className={styles.sectionTitle}>แพ็กเกจ Warner Bros. Studio Tour Tokyo แบบไหนรวมการเดินทาง</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ตั๋วจากเว็บไซต์ทางการไม่รวมค่าเดินทาง บน Klook มี Have Fun in Tokyo Premium Pass ที่เลือกสตูดิโอทัวร์คู่กับ Tokyo Subway Ticket 24 ชั่วโมงได้ ถ้าไม่ใช้พาสนี้ ให้จองตั๋วและตั๋วรถไฟใต้ดินเป็น 2 รายการในบัญชีเดียว การจองโรงแรมใกล้สตูดิโอรวมเฉพาะค่าที่พัก จากสนามบินฮาเนดะ รถบัสลีมูซีนสนามบิน (Airport Limousine Bus) จอดที่ทางเข้าสตูดิโอ (ตั้งแต่ 1 มีนาคม 2026) ต้องจองแยก และไม่พบรายการใน Klook ที่รวมตั๋วกับรถรับส่ง ณ วันที่ 1 ธันวาคม 2026
          </p>
          <Table head={["ตัวเลือกบน Klook", "ตั๋วสตูดิโอทัวร์", "การเดินทาง", "โรงแรม"]}>
            <tr>
              <td className={styles.tdProvider}>สรุป</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>ถ้าต้องการตั๋วพร้อมการเดินทางในการซื้อครั้งเดียว เลือก Have Fun in Tokyo Premium Pass ถ้าไปที่เดียว เลือกตั๋วสตูดิโอทัวร์คู่กับ Tokyo Subway Ticket</strong>
              </td>
            </tr>
            {packageRows.map((row) => (
              <tr key={row.option}>
                <OptionCell url={row.url}>{row.option}</OptionCell>
                <td style={{ fontSize: "0.88rem" }}>{row.ticket}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.transport}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.hotel}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: 2026-11-23 ยืนยันแล้วว่าหน้าจอง Klook แต่ละหน้าเปิดขายบน klook.com ในวันนั้น ราคาเปลี่ยนตามวันและสกุลเงินจึงไม่ได้ระบุ ให้ดูในหน้าจอง ข้อมูลว่าสายโอเอโดะเป็นรถไฟใต้ดินสายโทเอ และใช้เวลา 20 นาทีจากชินจูกุถึงโทชิมะเอ็น มาจาก{" "}
            <a href={OFFICIAL.location} target="_blank" rel="noopener">หน้าการเดินทาง</a> อย่างเป็นทางการบน wbstudiotour.jp
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={TOURS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เทียบแพ็กเกจทัวร์ที่เกี่ยวข้องกับสตูดิโอบน Klook →
            </KlookLink>
            <KlookLink href={PREMIUM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดู Premium Pass บน Klook →
            </KlookLink>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              โรงแรมใกล้สตูดิโอทัวร์ →
            </KlookLink>
          </div>
        </section>

        {/* Dinner at Hogwarts */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>งานพิเศษ</span>
          <h2 className={styles.sectionTitle}>Dinner at Hogwarts คืออะไร</h2>
          <p className={styles.bodyText}>
            Dinner at Hogwarts คือมื้อค่ำในห้องโถงใหญ่ (Great Hall) ที่จัดเฉพาะบางวัน ขายเป็นตั๋วแยกซึ่งรวมการเข้าชมสตูดิโอทัวร์แล้ว เดือนธันวาคม 2026 มี 2 งาน และเมื่อ {CHECKED} เว็บไซต์ทางการแสดงว่าตอนนี้ไม่มีตั๋วทั้ง 2 งาน พร้อมหมายเหตุว่าอาจเปิดขายเพิ่ม
          </p>
          <p className={styles.bodyText}>
            <strong>~Magical Winter~</strong> (2, 3, 10 และ 11 ธันวาคม 2026) ราคา ¥58,000 ต่อคน เฉพาะอายุ 18 ปีขึ้นไป เป็นดินเนอร์หลายคอร์สพร้อมเบียร์ ไวน์ และซอฟต์ดริงก์ไม่จำกัด เครื่องดื่มในห้องนั่งเล่นรวมของบ้านกริฟฟินดอร์ และสตูดิโอทัวร์หลังเวลาปิด เริ่มลงทะเบียนเวลา 16:45 น. และสิ้นสุดกิจกรรมเวลา 22:00 น. <strong>~A Magical Feast to Share~</strong> (5 และ 12 ธันวาคม 2026) เป็นกิจกรรมสำหรับครอบครัว ราคา ¥29,000 สำหรับอายุ 20 ปีขึ้นไป และ ¥15,000 ตั้งแต่วัยประถมถึง 19 ปี เป็นมื้อค่ำแบบรับประทานอาหารร่วมกัน โดยต้องจองเป็นกลุ่ม 3–4 คน เวลา 17:30–20:00 น. ไม่มีทัวร์หลังเวลาปิด ทั้งสองงานอยู่ในช่วง Magical Winter ตั้งแต่ 13 พฤศจิกายน 2026 ถึง 11 มกราคม 2027
          </p>
        </section>

        {/* Which ticket */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เลือกตั๋ว</span>
          <h2 className={styles.sectionTitle}>บัตรเข้าชมมาตรฐานหรือแพ็กเกจอาฟเตอร์นูนทีและไฮที แบบไหนดีกว่า</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>ขั้นตอนการจองมีอะไรบ้าง ตามลำดับ</h2>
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
          <p className={styles.bodyText} style={muted}>
            เว็บไซต์ทางการ ตรวจสอบเมื่อ 2026-12-01 เปิดขายวันเข้าชมถึง 31 มีนาคม 2027 ไม่ได้ระบุวันเปิดขายที่แน่นอนของวันหลังจากนั้น และไม่ได้ระบุว่าวันไหนขายหมดก่อน บอกเพียงว่าตั๋วสำหรับวันและเวลาที่ต้องการอาจขายหมด ควรเช็กปฏิทินทันทีที่กำหนดวันได้
          </p>
        </section>

        {/* Cancel / change */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การเปลี่ยนแปลง</span>
          <h2 className={styles.sectionTitle}>ยกเลิกหรือเปลี่ยนตั๋วแฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว ได้ไหม</h2>
          <p className={styles.bodyText}>
            ไม่สามารถยกเลิกตั๋วเพื่อขอคืนเงินได้ เว็บไซต์ทางการระบุว่าตั๋วคืนเงินไม่ได้และโอนให้ผู้อื่นไม่ได้ แต่เปลี่ยนวันหรือเวลาได้ครั้งละ ¥1,500 โดยติดต่อฝ่ายบริการผู้เข้าชม (Visitor Services) ก่อนเวลาเข้าชมเดิมที่จองไว้ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            ตั๋วจากตัวแทนจำหน่ายที่ได้รับอนุญาตใช้เงื่อนไขการเปลี่ยนของช่องทางซื้อนั้นตามที่แสดงในหน้าจอง ควรอ่านเงื่อนไขของวันที่เลือกก่อนชำระเงิน
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋วสตูดิโอทัวร์บน Klook →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygWarnerBrosStudioTourTokyo} />
          </div>
        </section>

        {/* Authorised sellers */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ช่องทางซื้อ</span>
          <h2 className={styles.sectionTitle}>Klook เป็นตัวแทนจำหน่ายที่ได้รับอนุญาตของ Studio Tour Tokyo ไหม</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ใช่ Klook อยู่ในรายชื่อตัวแทนจำหน่ายที่ได้รับอนุญาตบน wbstudiotour.jp เช่นเดียวกับ GetYourGuide ตรวจสอบเมื่อ {CHECKED} เว็บไซต์ทางการระบุว่าใช้ได้เฉพาะตั๋วที่ซื้อโดยตรงหรือจากตัวแทนจำหน่ายที่ได้รับอนุญาต ตั๋วจากบุคคลที่สามที่ไม่ได้รับอนุญาต รวมถึงเว็บประมูลออนไลน์ ใช้เข้าชมไม่ได้
          </p>
          <Table head={["ช่องทางซื้อ", "ภาษาและตั๋ว", "การคืนเงินและการเปลี่ยน"]}>
            {sellerRows.map((row) => (
              <tr key={row.where}>
                <td className={styles.tdProvider}>{row.where}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.lang}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            กฎทางการและรายชื่อตัวแทนจำหน่ายจาก wbstudiotour.jp ตรวจสอบเมื่อ {CHECKED} ราคาของตัวแทนจำหน่ายเปลี่ยนตามวันและสกุลเงินจึงไม่ได้ระบุไว้ ให้ดูในหน้าจองของวันที่เลือก
          </p>
        </section>

        {/* Time needed */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เวลาที่ใช้</span>
          <h2 className={styles.sectionTitle}>แฮร์รี่ พอตเตอร์ สตูดิโอ โตเกียว ใช้เวลาชมนานเท่าไร</h2>
          <p className={styles.bodyText}>
            FAQ ทางการแนะนำ 3–4 ชั่วโมง และไม่จำกัดเวลาเมื่อเข้าไปแล้ว ต้องเข้าภายใน 30 นาทีนับจากเวลาบนตั๋ว ถ้ามาช้ากว่านั้น เจ้าหน้าที่จะเสนอรอบถัดไปที่ยังว่าง ขึ้นอยู่กับที่ว่างในวันนั้น ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            จึงเป็นกิจกรรมที่ใช้เวลาประมาณครึ่งวัน ไม่ใช่กิจกรรมเต็มวัน ใน{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary">แผนการเดินทางโตเกียว 5 วัน (ภาษาอังกฤษ)</Link> ใช้แทนวันเที่ยวในเมืองที่ฝนตกได้ ถ้าทริปสั้นกว่านั้น สามารถจัดไว้ในช่วงเช้าหรือช่วงบ่ายได้ใน{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary">แผนการเดินทางโตเกียว 3 วัน (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* At the door */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วันเข้าชม</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋วหน้างานได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้เฉพาะรอบที่ยังไม่ขายหมด เว็บไซต์ทางการระบุว่ามีขายตั๋วที่จุดขายตั๋วหน้างานด้วย แต่แนะนำให้จองล่วงหน้า เพราะตั๋วสำหรับวันและเวลาที่ต้องการอาจขายหมด หากไม่ได้จองล่วงหน้า จะซื้อได้เฉพาะตั๋วของรอบที่ยังมีที่ว่างในวันนั้นเท่านั้น ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* What to bring */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>กระเป๋าและรถเข็นเด็ก</span>
          <h2 className={styles.sectionTitle}>มีล็อกเกอร์ไหม และนำรถเข็นเด็กเข้าไปได้ไหม</h2>
          <p className={styles.bodyText}>
            มีล็อกเกอร์หยอดเหรียญทั้งในและนอกอาคาร และ FAQ ทางการขอให้นำกระเป๋าเดินทางใบใหญ่ไว้ในล็อกเกอร์ด้านนอก นำรถเข็นเด็กเข้าได้ และมีรถเข็นเด็กให้ยืมฟรีจำนวนจำกัดที่ Information Desk รถเข็นแบบวากอนและไม่อนุญาตให้นำรถเข็นเด็กที่ไม่ใช่รูปแบบมาตรฐานเข้าไป สามารถถ่ายภาพและวิดีโอด้วยโทรศัพท์มือถือและกล้องแบบถือด้วยมือได้ในเกือบทุกพื้นที่ ยกเว้นห้องฉายภาพยนตร์ก่อนเริ่มทัวร์และพื้นที่กรีนสกรีน ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* Access */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>ไปสถานีโทชิมะเอ็นอย่างไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            นั่งรถไฟใต้ดินโทเอสายโอเอโดะจากชินจูกุถึงโทชิมะเอ็นโดยไม่ต้องเปลี่ยนขบวน (20 นาที) แล้วเดิน 2 นาทีถึงทางเข้าสตูดิโอทัวร์ จากอิเคบุคุโระนั่งรถไฟเซบุสายอิเคบุคุโระ 17 นาที ที่อยู่คือ 1-1-7 Kasugacho, Nerima-ku, Tokyo 179-0074 อยู่ทางตะวันตกเฉียงเหนือของโตเกียว ห่างออกไปนอกวงสายยามาโนเตะพอสมควร
          </p>
          <Table head={["จาก", "เส้นทาง", "เวลาเดินทาง (ทางการ)", "ใช้ Tokyo Subway Ticket ได้ไหม"]}>
            <tr>
              <td className={styles.tdProvider}>เส้นทางที่แนะนำ</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>รถไฟใต้ดินโทเอสายโอเอโดะจากชินจูกุ ขบวนเดียว 20 นาที ใช้ Tokyo Subway Ticket ได้</strong>
              </td>
            </tr>
            {accessRows.map((row) => (
              <tr key={row.from}>
                <td className={styles.tdProvider}>{row.from}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.route}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.pass}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} เวลาเดินทาง จุดขึ้นรถบัสลีมูซีน และที่อยู่ จาก{" "}
            <a href={OFFICIAL.location} target="_blank" rel="noopener">หน้าการเดินทาง</a> อย่างเป็นทางการบน wbstudiotour.jp เว็บไซต์ทางการไม่ได้ระบุเวลาจากสถานีโตเกียวหรือสนามบินฮาเนดะ ไม่ได้ระบุค่าโดยสารเที่ยวเดียวไว้ที่นี่ ดูค่าโดยสารของบัตรที่ใช้ได้ที่เครื่องขายตั๋วและระบบค้นหาเส้นทางของผู้ให้บริการแต่ละราย
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            เส้นทางจากชินจูกุใช้รถไฟใต้ดินโทเอสายโอเอโดะ ซึ่งเป็นรถไฟใต้ดิน จึงใช้{" "}
            <Link href="/th/guides/attractions/tokyo-subway-ticket">Tokyo Subway Ticket</Link> ได้ถ้ามีอยู่แล้ว รถไฟเซบุสายอิเคบุคุโระเป็นรถไฟเอกชน ใช้ไม่ได้{" "}
            <Link href="/guides/transport/tokyo-transportation">คู่มือการเดินทางในโตเกียว (ภาษาอังกฤษ)</Link> อธิบายว่าผู้ให้บริการแต่ละรายเดินรถสายไหน ถ้าพักโรงแรมใกล้เส้นทางรถไฟสายโอเอโดะ จะนั่งขบวนเดียวถึง{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo">คู่มือเลือกย่านพักในโตเกียว (ภาษาอังกฤษ)</Link> เปรียบเทียบย่านหลัก รวมถึงชินจูกุ
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <Related
          items={[
            { href: "/th/guides/attractions/sanrio-puroland-tickets", title: "ตั๋ว Sanrio Puroland 2026: ราคา PUROPASS ซื้อออนไลน์หรือหน้างาน" },
            { href: "/th/guides/attractions/tokyo-skytree-tickets", title: "ตั๋ว Tokyo Skytree (2026): ราคา และเลือกชั้น 350 หรือ 450" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ตั๋วรถไฟใต้ดินโตเกียว 24 ชม. ¥1,000 72 ชม. ¥2,000" },
            { href: "/th/guides/attractions/tokyo-disney-tickets", title: "ตั๋วดิสนีย์แลนด์โตเกียว (2026): บัตรระบุวัน และเลือกแลนด์หรือซี" },
            { href: "/th/guides/attractions/teamlab-planets-tickets", title: "ตั๋ว teamLab Planets 2026 ราคา เวลา" },
            { href: "/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว (2026): เลือกทัวร์ไหนดี (ภาษาอังกฤษ)" },
            { href: "/th", title: "คู่มือเที่ยวญี่ปุ่น ฉบับภาษาไทย →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เข้าชมแบบระบุเวลา เลือกรอบก่อน</h2>
            <p className={styles.ctaBannerDesc}>
              เว็บไซต์ทางการแนะนำให้จองล่วงหน้า เพราะวันและเวลาที่ต้องการขายหมดได้ Klook ขายบัตรเข้าชมแบบระบุวันและเวลาเหมือนกัน รองรับการจองและชำระเงินผ่านหน้าจอภาษาไทยและได้ตั๋วออนไลน์
            </p>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              ดูตั๋วสตูดิโอทัวร์บน Klook →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
