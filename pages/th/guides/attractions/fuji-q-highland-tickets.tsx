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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  fujiHakoneDayTour,
  fujiQHighlandAdmission,
  fujiQHighlandPass,
  fujiQHighlandQPack,
  fujikawaguchikoHotels,
  fujiPhotographyDayTour,
  kawaguchikoYamanakakoBusTour,
  mtFujiPass,
  naritaLimousineBus,
  tokyoMtFujiHighwayBus,
  tokyoStayAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/fuji-q-highland-tickets) section by section as of
// 2026-11-28 (task-jtk-20261128-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's (fujiq.jp and bus.fujikyu.co.jp,
// read 23 Nov 2026); nothing is added. Title terms: ตั๋วฟูจิคิว ไฮแลนด์ and ราคา — the park's name as
// Thai results write it (trvlogue.com/th, jeepe.jp/th), with the pass names kept in English
// (One Day Pass / Free Pass) as those pages do. Ride names stay in English.
//
// 2 Dec 2026 (task-jtk-20261202-R01): brought in line with the English page's R01 changes — the
// price calendar (December 2026 ¥7,200–¥7,900, 12 Jan to early Feb 2027 ¥6,000), the official
// date-change and Toku-Q cancellation rules, the where-to-buy table, the Toku-Q Klook cards and the
// January 2027 hours. Figures re-read on fujiq.jp and bus.fujikyu.co.jp on 2 Dec 2026.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/fuji-q-highland-tickets";
const TITLE = "ตั๋วฟูจิคิว ไฮแลนด์ 2026: ราคา ค่าเข้า";
const H1 = "ตั๋วฟูจิคิว ไฮแลนด์ 2026: ราคา Free Pass และค่าเข้าสวน";
const DESC = "ค่าเข้าฟูจิคิวฟรี Free Pass ¥6,000–¥7,900 รถไฟเหาะรอบละ ¥2,000 เทียบ Toku-Q Pack";

const LAST_CHECKED = "2026-12-02";
const CHECKED = dateLabel(LAST_CHECKED, LOCALE);

const OFFICIAL = {
  ticket: "https://www.fujiq.jp/en/ticket/",
  rides: "https://www.fujiq.jp/en/ticket/attraction.html",
  priority: "https://www.fujiq.jp/en/ticket/priority.html",
  tokuQ: "https://bus.fujikyu.co.jp/otoku/fujiq-beginner/",
  superTokuQ: "https://www.fujiq.jp/event/tokuQpack_2025.html",
  hours: "https://www.fujiq.jp/en/schedule/index.html",
  hotel: "https://www.fujiq.jp/en/relate/index.html",
  bus: "https://bus.fujikyu.co.jp/highway/detail/id/1",
  calendar: "https://www.fujiq.jp/ticket/OP/202612OP.pdf",
  change: "https://www.fujiq.jp/ticket/m08jja0000000fet.html",
};

const QPACK_URL = klookFor(fujiQHighlandQPack.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const lastChecked = { marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

// Row 1 is the answer; the rest are adult prices as fujiq.jp lists them.
const priceRows = [
  ["ควรซื้อแบบไหน", "รถไฟเหาะขนาดใหญ่ตั้งแต่ 4 รอบขึ้นไป → One Day Pass", "1–2 รอบ → เข้าสวนฟรีแล้วจ่ายแยกเป็นรายรอบ ส่วนคนที่มาจากโตเกียวด้วยรถบัส → Toku-Q Pack"],
  ["เข้าสวน (ตั๋วเข้าสวนฟรี)", "ฟรี (¥0)", "ใช้เข้าสวนสนุกเท่านั้น ต้องซื้อตั๋วเครื่องเล่นแยกที่ตู้จำหน่ายตั๋วภายในสวนสนุก"],
  ["One Day Pass (Free Pass)", "¥6,000 – ¥7,900 ตามวันที่", "เล่นได้ไม่จำกัดรอบทั้งวัน ยกเว้นเครื่องเล่นที่ทางสวนสนุกระบุว่าไม่รวมอยู่ในพาส ธันวาคม 2026 ราคา ¥7,200 – ¥7,900 และ 12 ม.ค. – ต้น ก.พ. 2027 ราคา ¥6,000"],
  ["Afternoon Pass", "¥4,100 – ¥6,000 ตามวันที่", "เล่นได้ไม่จำกัดรอบตั้งแต่ 13:00 น."],
  ["Sunset★Night Pass", "¥3,700 / ¥4,000", "ใช้ได้ตั้งแต่ 16:00 น. ในวันที่สวนเปิดถึงหลัง 19:00 น. จำหน่ายเฉพาะที่สวนสนุกในวันเข้าชม"],
  ["Thomas Land Pass", "¥3,000 – ¥3,500 ตามวันที่", "เล่นเครื่องเล่นใน Thomas Land ได้ทั้ง 12 เครื่อง เครื่องเล่นนอก Thomas Land จ่ายแยก"],
  ["One Day Pass แบบเข้าสวนก่อนเวลา", "ตามตารางราคารายเดือน", "ซื้อออนไลน์เท่านั้น เข้าสวนได้ก่อนเวลาเปิด ช่วงนั้นเปิดเฉพาะรถไฟเหาะขนาดใหญ่ ไม่ขายระหว่าง 1 ธ.ค. 2026 – 5 ก.พ. 2027"],
  ["One Day Pass แบบต่อคิวเสมือน (Bunshin-kun)", "ราคา One Day Pass + ¥2,000", "ต่อคิวเครื่องเล่นที่กำหนดผ่านแอป Q-chan จำนวนจำกัด จำหน่ายเฉพาะผู้ใหญ่ นักเรียนมัธยม และนักเรียนประถม"],
  ["รถไฟเหาะขนาดใหญ่ 1 รอบ", "¥2,000", "Fujiyama, Takabisha, Eejanaika, ZOKKON, Attack on Titan THE RIDE"],
];

const ageRows = [
  ["ผู้ใหญ่ (18–64 ปี)", "¥6,000 – ¥7,900", "¥4,100 – ¥6,000"],
  ["นักเรียนมัธยมต้นและมัธยมปลาย", "¥5,500 – ¥7,400", "¥3,800 – ¥5,700"],
  ["นักเรียนประถม", "¥4,400 – ¥5,100", "¥3,500 – ¥4,200"],
  ["เด็กเล็ก (1 ปีขึ้นไป)", "¥2,100 – ¥2,600", "¥1,700 – ¥2,100"],
  ["ผู้สูงอายุ (65 ปีขึ้นไป)", "¥2,100 – ¥2,600", "¥1,700 – ¥2,100"],
];

// Pay per ride, from fujiq.jp/en/ticket/attraction.html. Row 1 is the break-even.
const rideRows = [
  ["เริ่มคุ้มเมื่อเล่นกี่รอบ", "รถไฟเหาะขนาดใหญ่ 3 รอบ = ¥6,000", "เท่ากับราคาพาสในวันที่ถูกที่สุด ส่วน 4 รอบ (¥8,000) แพงกว่าพาสทุกวัน"],
  ["Fujiyama, Takabisha, Eejanaika, ZOKKON, Attack on Titan THE RIDE", "รอบละ ¥2,000", "เครื่องเล่นที่ผู้มาเยือนส่วนใหญ่ตั้งใจมาเล่น"],
  ["Tondemina, Tekkotsubanchou, Nagashimasuka, Fuji Airways, Panic Rock, Desperation Fortress, 3D Shooting Ride", "รอบละ ¥1,500", "Tentekomai (ราคา ¥1,500 เช่นกัน) ปิดถึงปลายเดือนกรกฎาคม 2027"],
  ["Senritsu Meikyu (บ้านผีโรงพยาบาลร้าง)", "กลุ่มละ ¥4,000 / ¥8,000", "กลุ่มละไม่เกิน 4 คน ราคา ¥4,000 สำหรับผู้ที่มี One Day Pass หรือ Afternoon Pass และ ¥8,000 สำหรับผู้ที่ไม่มีพาสดังกล่าว ขายเป็นตั๋วระบุรอบเวลา"],
  ["เครื่องเล่นใน Thomas Land", "รอบละ ¥500", "หรือซื้อ Thomas Land Pass ราคา ¥3,000 – ¥3,500"],
];

// The Toku-Q Pack, the plain pass and the priority ticket side by side. Row 1 is the answer.
const compareRows = [
  ["ควรเลือกแบบไหน", "—", "มาจากโตเกียวด้วยรถบัส: Toku-Q Pack อยู่แถวทะเลสาบแล้วหรือมาทางรถไฟ: One Day Pass วันที่คนเยอะ: ซื้อ Priority Ticket เพิ่ม"],
  ["Super Toku-Q Pack (ออกจาก Busta Shinjuku)", "ผู้ใหญ่ ¥11,100 / นักเรียนมัธยม ¥10,700 / นักเรียนประถม ¥7,100", "รถบัสทางด่วนไป-กลับ + One Day Pass + สิทธิ์เล่นรถไฟเหาะ 1 เครื่องแบบลดเวลารอคิว 1 รอบ (ใช้ช่วง 9:00–10:00 น.)"],
  ["Toku-Q Pack (จุดออกเดินทางอื่น)", "ราคาแตกต่างกันตามจุดออกเดินทาง", "รถบัสตรงไป-กลับ + One Day Pass ออกจากกว่า 30 จุดรอบโตเกียวและชิซุโอกะ รวมถึงนาโกย่า เกียวโต และโอซาก้า"],
  ["One Day Pass อย่างเดียว", "¥6,000 – ¥7,900 ตามวันที่", "เล่นได้ไม่จำกัดรอบ ไม่รวมการเดินทาง"],
  ["Priority Ticket (ตั๋วลดเวลารอคิวของฟูจิคิว)", "ราคาแตกต่างกันตามเครื่องเล่นและรอบเวลา โดยทุกช่วงอายุใช้ราคาเดียวกัน", "ลดเวลารอคิวเครื่องเล่น 1 เครื่อง ยังต้องมีพาสหรือตั๋วเครื่องเล่น จำหน่ายทางออนไลน์ตั้งแต่ 18:00 น. ของ 3 วันก่อนวันใช้บริการ"],
];

// Where to buy, as on the English page. Row 1 is the answer.
const buyRows = [
  ["ควรซื้อที่ไหน", "วันที่อาจเปลี่ยน: เว็บไซต์ทางการ อยากชำระเงินเป็นภาษาไทยหรือได้แพ็กเกจรวมรถบัส: Klook ตัดสินใจในวันนั้น: จุดจำหน่ายตั๋วที่สวน", "—", "—"],
  ["เว็บไซต์ตั๋วออนไลน์ทางการของฟูจิคิว (fujiq.jp)", "ระบุวัน ผู้ใหญ่ ¥6,000 – ¥7,900 ตามวันที่", "ซื้อล่วงหน้า ส่วนในวันเข้าชมให้ซื้อที่จุดจำหน่ายตั๋ว", "ขอคืนเงินไม่ได้ เปลี่ยนวันได้ภายใน 60 วันนับจากวันที่ซื้อ จนถึง 23:00 น. ของวันที่จองไว้"],
  ["จุดจำหน่ายตั๋วที่สวนสนุก", "ราคาตามวันที่เท่ากับทางออนไลน์", "ได้ โดย Sunset★Night Pass (ตั้งแต่ 16:00 น.) ขายที่นี่เท่านั้น", "ขอคืนเงินหลังซื้อไม่ได้"],
  ["Toku-Q Pack (เว็บไซต์ทางการหรือคอลเซ็นเตอร์ของ Fujikyu)", "จองที่นั่งรถบัสและ One Day Pass สำหรับวันเดียวกัน ราคาตามจุดออกเดินทาง", "ชุดรถบัสทางด่วนต้องจองล่วงหน้า", "เปลี่ยนวันไม่ได้ ค่ายกเลิก 10% ตั้งแต่ 10 วันถึง 2 วันก่อนเดินทาง 20% ตั้งแต่วันก่อนเดินทาง ไม่คืนเงินหลังรถออก"],
  ["Klook", "One Day Pass ตั๋วเข้าสวน หรือ Q Pack (พาส + รถบัส)", "แตกต่างตามสินค้า", "แตกต่างตามสินค้า ตรวจสอบเงื่อนไขก่อนชำระเงิน"],
];

// Directly under the Toku-Q answer: Klook's Tokyo-departure bus options and a coach day tour.
const tokuQCards: KlookSameDayCard[] = [
  {
    label: "Fuji-Q Highland Q Pack (One Day Pass + รถบัสทางด่วน)",
    ctaLabel: "ดู Q Pack (พาส + รถบัส) →",
    url: QPACK_URL,
    kind: "พาส + รถบัส",
    why: "สินค้าบน Klook ที่เทียบได้กับ Toku-Q Pack จอง One Day Pass พร้อมรถบัสทางด่วนไป-กลับจากชินจูกุหรืออุเอโนะผ่านหน้าภาษาไทยได้",
  },
  {
    label: "รถบัสทางด่วน โตเกียว – ภูเขาไฟฟูจิ",
    ctaLabel: "ดูรถบัสทางด่วนไปฟูจิ →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "รถบัส",
    why: "จองเฉพาะที่นั่งรถบัส เหมาะกับคนที่จะซื้อพาสที่สวนหรือจ่ายเป็นรายรอบ รถบัสจอดที่ฟูจิคิว ไฮแลนด์ก่อนถึงคาวากุจิโกะ",
  },
  {
    label: "ทัวร์ 1 วันถ่ายรูปวิวภูเขาไฟฟูจิ จากโตเกียว",
    ctaLabel: "ดูทัวร์ภูเขาไฟฟูจิ 1 วัน →",
    url: klookFor(fujiPhotographyDayTour.url, LOCALE),
    kind: "ทัวร์",
    why: "สำหรับคนในกลุ่มที่ไม่เล่นรถไฟเหาะ นั่งรถบัสจากโตเกียวไปเจดีย์ชูเรโตะ คาวากุจิโกะ และโอชิโนะฮัคไก",
  },
];

const hoursRows = [
  ["คำตอบสั้น ๆ", "เปิด 9:00 หรือ 10:00 น. ปิด 17:00 – 19:00 น.", "เวลาเปิดปิดเปลี่ยนตามวันที่ ตรวจสอบตารางรายเดือนก่อนไป"],
  ["ธันวาคม 2026 วันธรรมดา (ถึง 25 ธ.ค.)", "10:00 – 17:00 น.", "ปิดวันพฤหัสบดีที่ 10 ธันวาคม"],
  ["ธันวาคม 2026 วันเสาร์อาทิตย์", "9:00 – 18:00 น.", "5–6, 12–13 และ 19–20 ธันวาคม"],
  ["26 – 30 ธันวาคม 2026", "9:00 – 19:00 น.", "31 ธันวาคม เปิด 9:00 น. ถึง 1:00 น. ของวันถัดไป"],
  ["มกราคม 2027", "1–2 ม.ค. 9:00 – 19:00 น. หลังจากนั้นส่วนใหญ่ 10:00 – 17:00 น.", "ปิด 13–14, 20–21 และ 27–28 มกราคม"],
  ["เครื่องเล่นที่ปิดปรับปรุง", "—", "Tentekomai 5 ต.ค. 2026 – ปลาย ก.ค. 2027 (ตามแผน) ชิงช้าสวรรค์ 9 พ.ย. 2026 – 31 ม.ค. 2027 และ Red Tower ปิดให้บริการในขณะนี้"],
];

// Under the price table: the bus bundle and bus seat, the lakes tour and a night at the lake.
const priceTableCards: KlookSameDayCard[] = [
  {
    label: "Fuji-Q Highland Q Pack (One Day Pass + รถบัสทางด่วน)",
    ctaLabel: "ดู Fuji-Q Q Pack บน Klook →",
    url: QPACK_URL,
    kind: "พาส + รถบัส",
    why: "One Day Pass รวมกับรถบัสทางด่วนไป-กลับจากชินจูกุหรืออุเอโนะในวอเชอร์ใบเดียว ชำระเงินผ่านหน้าภาษาไทยได้",
  },
  {
    label: "รถบัสทางด่วน โตเกียว – ภูเขาไฟฟูจิ",
    ctaLabel: "ดูรถบัสทางด่วนไปฟูจิ →",
    url: klookFor(tokyoMtFujiHighwayBus.url, LOCALE),
    kind: "รถบัส",
    why: "จองเฉพาะตั๋วรถบัส เหมาะกับคนที่จะจ่ายเป็นรอบหรือซื้อพาสที่สวน รถบัสสายนี้จอดที่ฟูจิคิว ไฮแลนด์และคาวากุจิโกะ",
  },
  {
    label: "ทัวร์รถบัส 1 วัน ทะเลสาบคาวากุจิและยามานากะพร้อมออนเซ็น จากโตเกียว",
    ctaLabel: "ดูทัวร์รถบัสคาวากุจิโกะ →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    kind: "ทัวร์",
    why: "เหมาะสำหรับผู้ร่วมทริปที่อยากชมวิวทะเลสาบมากกว่าเล่นเครื่องเล่น เป็นทัวร์รถบัสพร้อมไกด์ 1 วันในฝั่งเดียวกันของภูเขาไฟฟูจิ",
  },
  {
    label: "โรงแรมในฟูจิคาวากุจิโกะ",
    ctaLabel: "ดูโรงแรมในฟูจิคาวากุจิโกะ →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "โรงแรม",
    why: "รถบัสจากชินจูกุจอดสถานีคาวากุจิโกะเป็นป้ายถัดจากสวน หากพักค้างคืนริมทะเลสาบ 1 คืน ก็สามารถจัดเป็นทริปเที่ยว 2 วันได้",
  },
];

const whoFor = [
  {
    title: "ซื้อ Toku-Q Pack / Q Pack ถ้า…",
    desc: "คุณเดินทางจากโตเกียวโดยไม่ได้ขับรถมาเอง ทั้งสองแบบรวม One Day Pass กับรถบัสทางด่วนไป-กลับ จึงจองเพียงครั้งเดียวแทนการจองแยกสามครั้ง และรถบัสจอดที่สถานีขนส่งของสวนสนุกโดยตรง ไม่ต้องลงที่สถานีรถไฟแล้วเปลี่ยนรถอีก",
  },
  {
    title: "ซื้อพาสอย่างเดียว ถ้า…",
    desc: "คุณอยู่แถวฟูจิห้าทะเลสาบอยู่แล้ว หรือมาทางรถไฟ และจะเล่นรถไฟเหาะขนาดใหญ่ตั้งแต่ 4 รอบขึ้นไป One Day Pass ผู้ใหญ่ราคา ¥6,000 ถึง ¥7,900 ส่วนรถไฟเหาะขนาดใหญ่ 4 รอบ รอบละ ¥2,000 รวมเป็น ¥8,000",
  },
  {
    title: "เข้าสวนอย่างเดียว ถ้า…",
    desc: "คุณไม่ได้ตั้งใจมาเล่นเครื่องเล่นเป็นหลัก ฟูจิคิวเปิดให้เข้าฟรี และจ่ายค่าเครื่องเล่นแต่ละเครื่องได้ที่ตู้ขายตั๋วในสวน เหมาะกับคนที่มาชมวิวภูเขาไฟฟูจิ โซนนารูโตะและโทมัส หรือเล่นรถไฟเหาะแค่ 1–2 รอบ",
  },
];

const steps = [
  {
    title: "เข้าสวนสนุกได้ฟรี ส่วนพาสใช้สำหรับเล่นเครื่องเล่น",
    desc: `หน้าราคาตั๋วทางการของฟูจิคิวระบุว่าเข้าสวนได้ฟรี และขายตั๋วเครื่องเล่นที่ตู้ในสวน สิ่งที่ต้องตัดสินใจจึงไม่ใช่ว่าจะซื้อตั๋วเข้าสวนหรือไม่ แต่เป็นการเลือกระหว่างซื้อ One Day Pass กับจ่ายค่าเครื่องเล่นเป็นรายรอบ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ตรวจสอบราคาตามวันเข้าชมจริง ไม่ใช่ราคาที่เห็นในโฆษณา",
    desc: `ราคาเปลี่ยนตามวันที่ One Day Pass ผู้ใหญ่ ¥6,000 ถึง ¥7,900 และ Afternoon Pass ที่ใช้ได้ตั้งแต่ 13:00 น. ¥4,100 ถึง ¥6,000 ฟูจิคิวประกาศตารางราคารายเดือน จึงควรดูราคาของวันที่จะไปจริงก่อนวางงบ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ตัดสินใจเรื่องการเดินทางก่อนซื้อพาส",
    desc: "ข้อแตกต่างระหว่างแพ็กเกจกับพาสอย่างเดียวอยู่ที่การเดินทาง Toku-Q Pack และ Q Pack ของ Klook รวมรถบัสทางด่วนไป-กลับจากโตเกียว ส่วนพาสอย่างเดียวไม่รวม ถ้าเดินทางด้วยรถไฟ (JR ไปโอสึกิ แล้วต่อสายฟูจิคิวโกะ (Fujikyuko Line) ไปสถานีฟูจิคิว ไฮแลนด์) ให้ซื้อพาสอย่างเดียว",
  },
  {
    title: "ตรวจสอบเวลาเปิดปิดและเครื่องเล่นที่ปิดในวันที่จะไป",
    desc: `เวลาเปิดปิดเปลี่ยนตามวันที่ วันธรรมดาส่วนใหญ่ในเดือนธันวาคม 10:00 ถึง 17:00 น. วันเสาร์อาทิตย์ในเดือนธันวาคม 9:00 ถึง 18:00 น. ตารางรายเดือนยังระบุด้วยว่าเครื่องเล่นใดปิดให้บริการในแต่ละวัน Tentekomai ปิดเพื่อก่อสร้างถึงปลายเดือนกรกฎาคม 2027 ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "ตั๋วฟูจิคิว ไฮแลนด์ปี 2026 ราคาเท่าไร",
    a: `ฟูจิคิว ไฮแลนด์เปิดให้เข้าฟรี เสียค่าใช้จ่ายเฉพาะการเล่นเครื่องเล่น One Day Pass สำหรับผู้ใหญ่อายุ 18–64 ปี ราคา ¥6,000 ถึง ¥7,900 นักเรียนมัธยมต้นและมัธยมปลาย ¥5,500 ถึง ¥7,400 นักเรียนประถม ¥4,400 ถึง ¥5,100 เด็กเล็กอายุ 1 ปีขึ้นไปและผู้สูงอายุ 65 ปีขึ้นไป ¥2,100 ถึง ¥2,600 ตามปฏิทินราคาทางการ One Day Pass ผู้ใหญ่ในเดือนธันวาคม 2026 ราคา ¥7,200 ถึง ¥7,900 และตั้งแต่ 12 มกราคมถึงต้นเดือนกุมภาพันธ์ 2027 ราคา ¥6,000 ส่วน Afternoon Pass ที่ใช้ได้ตั้งแต่ 13:00 น. ผู้ใหญ่ ¥4,100 ถึง ¥6,000 รถไฟเหาะขนาดใหญ่ 1 รอบ ¥2,000 ราคาจาก fujiq.jp ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ฟูจิคิว ไฮแลนด์เข้าฟรีจริงไหม",
    a: `จริง หน้าราคาตั๋วทางการระบุว่าฟูจิคิว ไฮแลนด์เปิดให้เข้าฟรี (ตั๋วเข้าสวนฟรีราคา ¥0) และผู้มาเยือนซื้อตั๋วเครื่องเล่นจากตู้ในสวน คนในกลุ่มที่ไม่เล่นเครื่องเล่นจึงเข้าไปชมสวนและวิวภูเขาไฟฟูจิได้โดยไม่ต้องจ่าย ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "Free Pass ของฟูจิคิวคุ้มไหม หรือควรจ่ายเป็นรอบ",
    a: `ให้นับจำนวนรอบที่ต้องการเล่นรถไฟเหาะขนาดใหญ่ Fujiyama, Takabisha, Eejanaika, ZOKKON และ Attack on Titan THE RIDE ราคารอบละ ¥2,000 เล่น 3 รอบ รวมเป็น ¥6,000 เท่ากับราคาต่ำสุดของ One Day Pass และเล่น 4 รอบ รวมเป็น ¥8,000 แพงกว่าพาสทุกวัน (¥6,000 ถึง ¥7,900) ถ้าจะเล่นตั้งแต่ 4 รอบขึ้นไปให้ซื้อพาส ถ้าเล่นเพียง 1–2 รอบ ให้จ่ายแยกเป็นรายรอบ ค่าเล่นเครื่องเล่นจาก fujiq.jp ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "Toku-Q Pack คืออะไร",
    a: `แพ็กเกจตั๋วของฟูจิคิวเอง ได้แก่รถบัสทางด่วนตรงไป-กลับฟูจิคิว ไฮแลนด์พร้อม One Day Pass มีจุดออกเดินทางมากกว่า 30 แห่งรอบโตเกียวและชิซุโอกะ รวมถึงนาโกย่า เกียวโต และโอซาก้า ราคาแตกต่างกันตามจุดออกเดินทาง ถ้าออกจาก Busta Shinjuku จะเป็น Super Toku-Q Pack ที่เพิ่มสิทธิ์เล่นรถไฟเหาะ 1 เครื่องแบบลดเวลารอคิว 1 รอบ ระหว่าง 9:00 ถึง 10:00 น. ราคาผู้ใหญ่ ¥11,100 นักเรียนมัธยม ¥10,700 และนักเรียนประถม ¥7,100 ข้อมูลจาก fujiq.jp และ bus.fujikyu.co.jp ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ซื้อตั๋วฟูจิคิว ไฮแลนด์ล่วงหน้าได้ที่ไหน",
    a: `ซื้อได้ที่เว็บไซต์ขายตั๋วออนไลน์ทางการของฟูจิคิวหรือ Klook เว็บไซต์ทางการขาย One Day Pass, Afternoon Pass และ Thomas Land Pass ในราคาตามวันที่เท่ากับจุดจำหน่ายตั๋วที่สวน ขอคืนเงินไม่ได้ แต่เปลี่ยนวันเข้าชมได้ภายใน 60 วันนับจากวันที่ซื้อ จนถึง 23:00 น. ของวันที่จองไว้ ส่วน Klook ขายพาส ตั๋วเข้าสวน และ Q Pack ที่รวมรถบัส ผ่านหน้าภาษาไทย Toku-Q Pack ขายบนเว็บไซต์ทางการของฟูจิคิวหรือคอลเซ็นเตอร์ของ Fujikyu ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "ฟูจิคิว ไฮแลนด์มี Fast Pass ไหม",
    a: `มี ฟูจิคิวเรียกว่า Priority Ticket ช่วยลดเวลารอคิวเครื่องเล่นยอดนิยม 1 เครื่องจากรายการของสวน ราคาแตกต่างกันตามเครื่องเล่นและรอบเวลา โดยทุกช่วงอายุใช้ราคาเดียวกัน จำหน่ายทางออนไลน์จำนวนจำกัดตั้งแต่ 18:00 น. ของ 3 วันก่อนวันใช้บริการจนถึง 60 นาทีก่อนรอบเวลา และยังต้องมี One Day Pass หรือตั๋วเครื่องเล่นด้วย ส่วน One Day Pass แบบเข้าสวนก่อนเวลาเปิดเป็นอีกแบบหนึ่ง และไม่ขายระหว่าง 1 ธันวาคม 2026 ถึง 5 กุมภาพันธ์ 2027 ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "เดินทางจากชินจูกุไปฟูจิคิว ไฮแลนด์อย่างไร",
    a: `นั่งรถบัสทางด่วนฟูจิคิวจาก Busta Shinjuku ไปป้ายฟูจิคิว ไฮแลนด์ ใช้เวลาประมาณ 1 ชั่วโมง 40 นาที ค่าโดยสารผู้ใหญ่เริ่มต้น ¥2,200 (จองออนไลน์ ¥2,000) หากรถติดอาจใช้เวลาเดินทางนานกว่านั้น ป้ายฟูจิคิว ไฮแลนด์อยู่ก่อนป้ายสถานีคาวากุจิโกะ Toku-Q Pack และ Q Pack บน Klook รวมรถบัสไป-กลับกับ One Day Pass ไว้ด้วยกัน เวลาเดินทางจากเว็บไซต์ของ Fujikyu ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ฟูจิคิว ไฮแลนด์เปิดกี่โมง",
    a: `เปลี่ยนตามวันที่ เดือนธันวาคม 2026 วันธรรมดาส่วนใหญ่เปิด 10:00 ถึง 17:00 น. วันเสาร์อาทิตย์ 9:00 ถึง 18:00 น. ปิดวันที่ 10 ธันวาคม และวันที่ 26–30 ธันวาคมเปิด 9:00 ถึง 19:00 น. ส่วนเดือนมกราคม 2027 ส่วนใหญ่เปิด 10:00 ถึง 17:00 น. และปิดทุกวันพุธและวันพฤหัสบดีระหว่าง 13 ถึง 28 มกราคม ฟูจิคิวประกาศตารางรายเดือนและรายชื่อเครื่องเล่นที่ปิดในแต่ละวัน ข้อมูลจาก fujiq.jp ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "รถไฟเหาะหลักของฟูจิคิว ไฮแลนด์มีอะไรบ้าง",
    a: "Fujiyama ที่ทางสวนสนุกขนานนามว่า King of Coasters, Eejanaika รถไฟเหาะแบบสี่มิติ, Takabisha ที่สวนเรียกว่ารถไฟเหาะที่ชันที่สุด และ ZOKKON ทุกเครื่องรอบละ ¥2,000 ส่วน Tentekomai รถไฟเหาะลอยฟ้าปิดตั้งแต่ 5 ตุลาคม 2026 ถึงปลายเดือนกรกฎาคม 2027 (ตามแผน) ระหว่างสร้างเครื่องเล่นใหม่ ในสวนยังมีโซนธีมนารูโตะ โทมัสยอดหัวรถจักร และตัวละครของ San-X",
  },
  {
    q: "มองเห็นภูเขาไฟฟูจิจากฟูจิคิว ไฮแลนด์ไหม",
    a: "สวนตั้งอยู่ที่เชิงภูเขาไฟฟูจิใกล้คาวากุจิโกะ ในวันที่ฟ้าใสจะเห็นภูเขาไฟฟูจิเป็นฉากหลังของสวน แต่เช่นเดียวกับทุกที่ในบริเวณทะเลสาบทั้งห้าของฟูจิ การมองเห็นภูเขาไฟฟูจิขึ้นอยู่กับสภาพอากาศ และช่วงเดือนที่อากาศเย็นและแห้งมีโอกาสเห็นมากกว่ากลางฤดูร้อน จึงควรเลือกวันที่พยากรณ์อากาศแจ่มใส แต่ไม่ได้รับประกันว่าจะมองเห็นภูเขาไฟฟูจิ",
  },
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "โรงแรมย่านชินจูกุ",
    ctaLabel: "ดูโรงแรมย่านชินจูกุบน Klook →",
    url: klookFor(tokyoStayAreas[0].url, LOCALE),
    why: "รถบัสทางด่วนไปคาวากุจิโกะขึ้นที่ชินจูกุ หากพักในย่านชินจูกุ ก็สามารถเดินไปขึ้นรถบัสเที่ยวเช้าที่สถานีขนส่งเพื่อไปสวนสนุกได้",
  },
  {
    label: "ทัวร์รถบัส 1 วัน ทะเลสาบคาวากุจิและยามานากะพร้อมออนเซ็น จากโตเกียว",
    ctaLabel: "ดูทัวร์รถบัสคาวากุจิโกะ →",
    url: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE),
    why: "ฝั่งทะเลสาบของเส้นทางเดียวกันในรูปแบบทัวร์พร้อมไกด์ 1 วันจากโตเกียว เหมาะกับวันก่อนหรือหลังวันเที่ยวสวน ถ้าวิวสำคัญพอ ๆ กับรถไฟเหาะ",
  },
  {
    label: "ทัวร์ 1 วัน ภูเขาไฟฟูจิและฮาโกเน่ จากโตเกียว",
    ctaLabel: "ดูทัวร์ 1 วัน →",
    url: klookFor(fujiHakoneDayTour.url, LOCALE),
    why: "อีกวิธีชมภูเขาไฟฟูจิจากโตเกียวใน 1 วัน และไปฮาโกเน่ด้วยรถบัสคันเดียวกัน เหมาะกับคนในกลุ่มที่อยากข้ามเครื่องเล่นไป",
  },
  {
    label: "รถบัสลีมูซีนสนามบินนาริตะ",
    ctaLabel: "ดูรถบัสลีมูซีน →",
    url: klookFor(naritaLimousineBus.url, LOCALE),
    why: "รถบัสสนามบินที่ขนกระเป๋าใหญ่ไปถึงป้ายในใจกลางโตเกียว เมื่อเดินทางถึงญี่ปุ่น ก็ไปยังโรงแรมที่จะใช้เป็นจุดออกเดินทางไปสวนสนุกได้เลย ตรวจสอบรายชื่อป้ายก่อน",
  },
];

const parkPicks = [
  withKlookLocale(fujiQHighlandQPack, LOCALE, {
    title: "Fuji-Q Highland Q Pack (One Day Pass + รถบัสทางด่วน)",
    desc: "พาสเล่นไม่จำกัดรอบรวมกับรถบัสทางด่วนไป-กลับจากชินจูกุหรืออุเอโนะ จองเพียงครั้งเดียวแทนการจองแยกสามครั้ง",
  }),
  withKlookLocale(fujiQHighlandPass, LOCALE, {
    title: "Fuji-Q Highland One Day Pass (Free Pass)",
    desc: "พาสเครื่องเล่นอย่างเดียว เหมาะสำหรับผู้ที่เดินทางไปคาวากุจิโกะด้วยตัวเอง",
  }),
  withKlookLocale(fujiQHighlandAdmission, LOCALE, {
    title: "ตั๋วเข้าสวน Fuji-Q Highland",
    desc: "เข้าสวนโดยไม่มีพาสเครื่องเล่น เหมาะกับคนที่ไปชมวิวภูเขาไฟฟูจิและโซนธีม",
  }),
];

const transportPicks = [
  withKlookLocale(tokyoMtFujiHighwayBus, LOCALE, {
    title: "รถบัสทางด่วน โตเกียว – ภูเขาไฟฟูจิ",
    desc: "รถบัสตรงจากโตเกียวไปคาวากุจิโกะ ฟูจิคิว ไฮแลนด์ และสถานีฟูจิซัง เป็นการจองตั๋วรถบัสเท่านั้น ไม่ใช่การจองทัวร์",
  }),
  withKlookLocale(mtFujiPass, LOCALE, {
    title: "Mt. Fuji Pass (1, 2 หรือ 3 วัน)",
    desc: "นั่งรถบัสและรถไฟรอบฟูจิห้าทะเลสาบได้ไม่จำกัดเที่ยว รวมกระเช้าและเรือล่องทะเลสาบ เหมาะกับคนที่เที่ยวเองแทนการไปกับทัวร์",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋วฟูจิคิว ไฮแลนด์" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows, boldFirst = false }: { head: string[]; rows: ReactNode[][]; boldFirst?: boolean }) {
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
              <tr key={r} style={boldFirst && r === 0 ? { fontWeight: 700 } : undefined}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

const checkedLine = (...urls: string[]) => `ตรวจสอบล่าสุด: ${LAST_CHECKED} แหล่งข้อมูล: ${urls.join(", ")}`;

export default function ThFujiQHighlandTicketsPage({ updated }: { updated: PageUpdated }) {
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
            เข้าสวนฟรี เสียค่าใช้จ่ายเฉพาะการเล่นเครื่องเล่น จะเป็น One Day Pass, Toku-Q Pack ที่รวมพาสกับรถบัส หรือตั๋วเล่นรถไฟเหาะราคา ¥2,000 ต่อรอบ แบบไหนถูกกว่าขึ้นอยู่กับจำนวนเครื่องเล่นที่คุณอยากเล่น
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาทางการ", "เข้าสวนฟรี"].map((t) => (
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
            <strong>ค่าเข้าฟูจิคิว ไฮแลนด์คือ ¥0 และ One Day Pass (Free Pass) ผู้ใหญ่ราคา ¥6,000 ถึง ¥7,900 ตามปฏิทินราคาทางการ</strong> เดือนธันวาคม 2026 ราคา ¥7,200 ถึง ¥7,900 และตั้งแต่ 12 มกราคมถึงต้นเดือนกุมภาพันธ์ 2027 ราคา ¥6,000 ถ้าไม่มีพาส รถไฟเหาะขนาดใหญ่รอบละ ¥2,000 เครื่องเล่นหวาดเสียวอื่น ๆ รอบละ ¥1,500 และเครื่องเล่นใน Thomas Land รอบละ ¥500 ดังนั้น <strong>ถ้าจะเล่นรถไฟเหาะขนาดใหญ่ตั้งแต่ 4 รอบขึ้นไป Free Pass จะถูกกว่า</strong> ราคาตามวันที่บนเว็บไซต์ทางการกับที่จุดจำหน่ายตั๋วในสวนเท่ากัน ตั๋วออนไลน์ทางการเปลี่ยนวันเข้าชมได้ภายใน 60 วันนับจากวันที่ซื้อ ส่วน Klook ชำระเงินผ่านหน้าภาษาไทยได้ และมี Q Pack ที่รวมพาสกับรถบัส ราคาจาก fujiq.jp ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เข้าสวน</p>
                <p className={styles.verdictStatValue}>ฟรี</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>One Day Pass (ผู้ใหญ่)</p>
                <p className={styles.verdictStatValue}>¥6,000 – ¥7,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>รถไฟเหาะขนาดใหญ่ 1 รอบ</p>
                <p className={styles.verdictStatValue}>¥2,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>มาจากโตเกียว</p>
                <p className={styles.verdictStatValue}>Toku-Q / Q Pack (พาส + รถบัส)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ไม่ต้องซื้อตั๋วเข้าสวน เพราะเข้าฟรี ซื้อ One Day Pass ถ้าจะเล่นรถไฟเหาะขนาดใหญ่ตั้งแต่ 4 รอบขึ้นไป ซื้อ Afternoon Pass ถ้าไปถึงหลังมื้อกลางวัน หรือไม่ต้องซื้ออะไรเลยแล้วจ่ายเป็นรอบที่ตู้ในสวน ถ้าเดินทางจากโตเกียวโดยไม่ได้ขับรถมาเอง ให้จองพาสที่รวมรถบัสไป-กลับ คือ Toku-Q Pack ของ Fujikyu หรือ Q Pack ของ Klook ราคาจาก fujiq.jp ตรวจสอบเมื่อ {CHECKED}
            </p>
            <KlookLink href={QPACK_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              ดู Fuji-Q Q Pack บน Klook →
            </KlookLink>
          </div>
        </div>

        <HotelStayBlock city="kawaguchiko" areas={["fujiQ", "kawaguchikoStation", "lakeKawaguchi"]} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋วฟูจิคิว ไฮแลนด์ราคาเท่าไร</h2>
          <p className={styles.bodyText}>
            เข้าสวนฟรี One Day Pass ผู้ใหญ่ราคา ¥6,000 ถึง ¥7,900 ตามวันที่ และรถไฟเหาะขนาดใหญ่รอบละ ¥2,000 ประเภทตั๋วที่ฟูจิคิวจำหน่าย พร้อมรายละเอียดสิทธิ์การใช้งาน มีดังนี้
          </p>
          <Table head={["ตั๋ว", "ราคาผู้ใหญ่", "ใช้กับอะไรได้"]} rows={priceRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.ticket, OFFICIAL.rides)}
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            ราคา One Day Pass และ Afternoon Pass ตามช่วงอายุ
          </h3>
          <Table head={["ช่วงอายุ", "One Day Pass", "Afternoon Pass (ตั้งแต่ 13:00 น.)"]} rows={ageRows} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ราคาตั๋วของสวนสนุกแตกต่างกันตามวันเข้าชม โดยมีการประกาศตารางราคาของแต่ละเดือน จึงควรดูราคาของวันที่คุณจะไป สำหรับเด็กเล็ก สามารถซื้อตั๋ว QR Code ทางออนไลน์หรือซื้อที่จุดจำหน่ายตั๋วในวันเข้าชมได้
          </p>
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.ticket)}
          </p>
        </section>

        <KlookSameDayCards
          heading="วางแผนวันเที่ยวสวนสนุก:พาสพร้อมรถบัส รถบัสอย่างเดียว ทัวร์ทะเลสาบ หรือค้างคืนที่ทะเลสาบ"
          cards={priceTableCards}
          footnote={
            <>
              ถ้าอยากได้เรียวกังริมทะเลสาบที่เห็นภูเขาไฟฟูจิจากห้อง ดู <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">เรียวกังคาวากุจิโกะวิวภูเขาไฟฟูจิ (ภาษาอังกฤษ)</Link>
            </>
          }
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การเข้าสวน</span>
          <h2 className={styles.sectionTitle}>ฟูจิคิว ไฮแลนด์เข้าฟรีไหม</h2>
          <p className={styles.bodyText}>
            ฟรี หน้าราคาตั๋วทางการของฟูจิคิว ไฮแลนด์ระบุว่าเข้าสวนได้ฟรี สามารถรับตั๋วเข้าสวนสนุกฟรี (¥0) ได้ที่จุดจำหน่ายตั๋วหรือทางออนไลน์ จากนั้นจ่ายค่าเครื่องเล่นแต่ละเครื่องด้วยตั๋วจากตู้ในสวน หรือใช้พาส การเปิดให้เข้าฟรีเช่นนี้ไม่ค่อยพบในสวนสนุกขนาดใหญ่ของญี่ปุ่น และสะดวกสำหรับกลุ่มนักท่องเที่ยวที่มีความสนใจแตกต่างกัน คนที่ไม่เล่นเครื่องเล่นเข้าไปชมวิวภูเขาไฟฟูจิ และโซนนารูโตะ Thomas Land และ San-X ได้โดยไม่ต้องจ่าย ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            จุดเด่นของสวนคือรถไฟเหาะ ได้แก่ Fujiyama ที่ทางสวนสนุกขนานนามว่า King of Coasters, รถไฟเหาะสี่มิติ Eejanaika, Takabisha ที่มีทางดิ่งชัน และ ZOKKON ส่วน Tentekomai รถไฟเหาะลอยฟ้าปิดตั้งแต่ 5 ตุลาคม 2026 ถึงปลายเดือนกรกฎาคม 2027 (ตามแผน) ระหว่างสร้างเครื่องเล่นใหม่
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>พาสหรือจ่ายเป็นรอบ</span>
          <h2 className={styles.sectionTitle}>Free Pass ของฟูจิคิว กับการจ่ายเป็นรอบ แบบไหนถูกกว่า</h2>
          <p className={styles.bodyText}>
            Free Pass จะคุ้มกว่าเมื่อเล่นรถไฟเหาะขนาดใหญ่ตั้งแต่รอบที่ 4 เพราะ 4 รอบ รอบละ ¥2,000 รวมเป็น ¥8,000 สูงกว่าราคาสูงสุดของพาส ¥7,900 ส่วน 3 รอบเป็น ¥6,000 เท่ากับราคาต่ำสุด ค่าเล่นเครื่องเล่นตามตารางราคาอย่างเป็นทางการ มีดังนี้
          </p>
          <Table head={["เครื่องเล่น", "ราคาต่อรอบ", "หมายเหตุ"]} rows={rideRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.rides)}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>Toku-Q Pack</span>
          <h2 className={styles.sectionTitle}>Toku-Q Pack คืออะไร</h2>
          <p className={styles.bodyText}>
            Toku-Q Pack (Toku Q Pack, 得Qパック) คือแพ็กเกจตั๋วของ Fujikyu ที่รวมรถบัสทางด่วนตรงไป-กลับฟูจิคิว ไฮแลนด์กับ One Day Pass ราคาแตกต่างกันตามจุดออกเดินทาง ถ้าออกจาก Busta Shinjuku จะเป็น Super Toku-Q Pack ที่รวมสิทธิ์เล่นรถไฟเหาะ 1 เครื่องแบบลดเวลารอคิว 1 รอบระหว่าง 9:00 ถึง 10:00 น. ราคาผู้ใหญ่ ¥11,100 เทียบกับการจองตั๋วรถบัสจากชินจูกุทางออนไลน์ (เที่ยวละ ¥2,000) แล้วซื้อพาสแยก ซึ่งรวมเป็น ¥10,000 ถึง ¥11,900 ตามวันที่
          </p>
          <p className={styles.bodyText}>
            Toku-Q Pack ขายบนเว็บไซต์ออนไลน์ทางการของฟูจิคิวหรือคอลเซ็นเตอร์ของ Fujikyu มีจุดออกเดินทางมากกว่า 30 แห่งรอบโตเกียวและชิซุโอกะ รวมถึงนาโกย่า เกียวโต และโอซาก้า หลังจองแล้วเปลี่ยนวันเดินทางไม่ได้ ต้องจองใหม่แล้วยกเลิกการจองเดิม ค่ายกเลิก 10% ตั้งแต่ 10 วันถึง 2 วันก่อนวันเดินทาง และ 20% ตั้งแต่วันก่อนวันเดินทางจนถึงก่อนรถออก ตรวจสอบเมื่อ {CHECKED}
          </p>
          <KlookSameDayCards
            heading="ออกจากโตเกียวผ่าน Klook: พาส + รถบัส รถบัสอย่างเดียว หรือทัวร์ภูเขาไฟฟูจิ 1 วัน"
            cards={tokuQCards}
            adPlacement="tokuq-cards"
          />
          <Table head={["ตัวเลือก", "ราคา", "สิ่งที่รวม"]} rows={compareRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.superTokuQ, OFFICIAL.tokuQ, OFFICIAL.change, OFFICIAL.priority, OFFICIAL.bus)}
          </p>
          <p className={styles.bodyText}>
            Priority Ticket คือ Fast Pass ของสวน ช่วยลดเวลารอคิวเครื่องเล่น 1 เครื่องในรายการของฟูจิคิว (เช่น Fujiyama, ZOKKON, Takabisha และ Eejanaika) ทุกวัยราคาเท่ากัน ขายจำนวนจำกัด ซื้อได้สูงสุด 10 ใบต่อครั้ง จำหน่ายทางออนไลน์ตั้งแต่ 18:00 น. ของ 3 วันก่อนวันใช้บริการจนถึง 60 นาทีก่อนรอบเวลา หรือซื้อที่ตู้ข้างเครื่องเล่นแต่ละเครื่องในวันนั้น ตั๋วนี้ใช้แทนพาสเครื่องเล่นไม่ได้ ยังต้องมี One Day Pass หรือตั๋วเครื่องเล่น ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เลือกตั๋ว</span>
          <h2 className={styles.sectionTitle}>Toku-Q Pack ซื้อเฉพาะพาส หรือเข้าฟรีโดยไม่ซื้อพาส</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ซื้อล่วงหน้า</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋วฟูจิคิวล่วงหน้าได้ที่ไหน</h2>
          <p className={styles.bodyText}>
            ถ้าวันเที่ยวอาจเปลี่ยน ให้ซื้อที่เว็บไซต์ทางการของฟูจิคิว ซึ่งเปลี่ยนวันเข้าชมได้ภายใน 60 วันนับจากวันที่ซื้อ ถ้าอยากชำระเงินผ่านหน้าภาษาไทยหรืออยากได้แพ็กเกจที่รวมพาสกับรถบัส Klook เหมาะกว่า ส่วนจุดจำหน่ายตั๋วที่สวนขายพาสแบบเดียวกันในราคาตามวันที่เท่ากันในวันเข้าชม
          </p>
          <Table head={["ช่องทาง", "วันที่และราคา", "ซื้อในวันเข้าชม", "ยกเลิกหรือเปลี่ยนวัน"]} rows={buyRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.ticket, OFFICIAL.change, OFFICIAL.tokuQ)}
          </p>
          <p className={styles.bodyText}>
            เว็บไซต์ทางการยังขาย One Day Pass แบบเข้าสวนก่อนเวลาที่ขายออนไลน์เท่านั้น และพาสแบบต่อคิวเสมือน (จำหน่ายจนถึงวันก่อนวันเข้าชม) ตั๋วที่ซื้อผ่านช่องทางอย่างเป็นทางการขอคืนเงินไม่ได้ ยกเลิกบางส่วนไม่ได้ และเปลี่ยนจำนวนผู้เข้าชมหรือประเภทตั๋วตามช่วงอายุหลังซื้อไม่ได้ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            Klook ขาย One Day Pass ตั๋วเข้าสวน และ Q Pack ซึ่งเป็นพาสพร้อมรถบัสทางด่วนไป-กลับจากชินจูกุหรืออุเอโนะ ชำระเงินผ่านหน้าภาษาไทยได้ คุณยังสามารถจัดวันเที่ยวฟูจิคิวไว้ในแผนการเดินทางโตเกียว 1 สัปดาห์ได้ด้วย <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en">แผนเที่ยวโตเกียว 7 วัน (ภาษาอังกฤษ)</Link> แนะนำให้จัดทริปเที่ยวฟูจิไว้ในวันที่ 6 ของแผนการเดินทาง และ <Link href="/guides/attractions/japan-attraction-ticket-prices" hrefLang="en">ตารางราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น (ภาษาอังกฤษ)</Link> เทียบฟูจิคิวกับสวนสนุกใหญ่แห่งอื่น
          </p>
        </section>

        <KlookTourPicks
          heading="ตั๋วฟูจิคิว 3 แบบบน Klook เรียงตามลำดับที่แนะนำ"
          intro="ตั๋วทั้งสามแบบใช้เข้าสวนสนุกแห่งเดียวกัน ต่างกันที่การรวมค่าเดินทางและค่าเล่นเครื่องเล่นไว้ในราคาตั๋วหรือไม่ ถ้ามาจากโตเกียวให้จอง Q Pack ถ้ามาทางรถไฟให้จองพาสอย่างเดียว และถ้ามาเพื่อชมวิวและโซนธีมมากกว่ารถไฟเหาะ ให้จองตั๋วเข้าสวน"
          tours={parkPicks}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ที่พัก</span>
          <h2 className={styles.sectionTitle}>Highland Resort Hotel &amp; Spa คุ้มไหม</h2>
          <p className={styles.bodyText}>
            คุ้มถ้าคุณอยากเล่นรถไฟเหาะก่อนนักท่องเที่ยวแบบไปกลับวันเดียวจะมาถึง Highland Resort Hotel &amp; Spa เป็นโรงแรมอย่างเป็นทางการของฟูจิคิว เชื่อมกับสวนโดยตรงและมีภูเขาไฟฟูจิอยู่ด้านหน้า ฟูจิคิวระบุสิทธิพิเศษ 2 อย่างสำหรับผู้เข้าพักโรงแรมอย่างเป็นทางการ คือเข้าสวนก่อน (ช่วงนั้นเปิดเครื่องเล่นบางส่วน) และสามารถฝากสัมภาระได้ตลอดระยะเวลาที่เข้าพัก สถานีรถบัสทางด่วนอยู่ในลานจอดรถของโรงแรมเอง โรงแรมมีห้องพักธีมโทมัสและนารูโตะ และห้องธีมซุมิกโกะ กุราชิที่เปิดตั้งแต่วันที่ 28 พฤศจิกายน 2026 ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            ถ้าวิวและออนเซ็นสำคัญกว่าการได้เล่นเครื่องเล่นแต่เช้า คาวากุจิโกะอยู่ถัดไปอีกป้าย และ <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">เรียวกังคาวากุจิโกะวิวภูเขาไฟฟูจิ (ภาษาอังกฤษ)</Link> เปรียบเทียบเรียวกัง 6 แห่งที่นั่น ถ้าเดินทางกับเด็ก <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en">แผนเที่ยวโตเกียวกับเด็ก (ภาษาอังกฤษ)</Link> แนะนำวิธีจัดวันเที่ยวนอกเมืองไว้ระหว่างวันเที่ยวดิสนีย์กับวันเที่ยวสถานที่ในร่ม
          </p>
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.hotel)}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลาเปิดปิด</span>
          <h2 className={styles.sectionTitle}>ฟูจิคิว ไฮแลนด์เปิดกี่โมง</h2>
          <p className={styles.bodyText}>
            ฟูจิคิวเปิด 9:00 หรือ 10:00 น. และปิดระหว่าง 17:00 ถึง 19:00 น. ตามวันที่ และมีวันปิดทำการเป็นบางวัน ได้แก่ 10 ธันวาคม 2026 และทุกวันพุธและวันพฤหัสบดีระหว่าง 13 ถึง 28 มกราคม 2027
          </p>
          <Table head={["ช่วงเวลา", "เวลาเปิดปิด", "หมายเหตุ"]} rows={hoursRows} boldFirst />
          <p className={styles.bodyText} style={lastChecked}>
            {checkedLine(OFFICIAL.hours)}
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>วิธีจองตั๋วฟูจิคิว ไฮแลนด์</h2>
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

        <BookingEsimCard lead="จองฟูจิคิวแล้วใช่ไหม เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>เดินทางจากโตเกียวไปฟูจิคิว ไฮแลนด์อย่างไร</h2>
          <p className={styles.bodyText}>
            นั่งรถบัสทางด่วนฟูจิคิวจาก Busta Shinjuku ไปป้ายฟูจิคิว ไฮแลนด์ ใช้เวลาประมาณ 1 ชั่วโมง 40 นาที ค่าโดยสารผู้ใหญ่เริ่มต้น ¥2,200 (จองออนไลน์ ¥2,000) หากรถติดอาจใช้เวลาเดินทางนานกว่านั้น รถบัสทางด่วนจอดที่สถานีรถบัสในลานจอดรถของ Highland Resort Hotel &amp; Spa ซึ่งอยู่ติดสวน ถ้าเดินทางด้วยรถไฟ ให้นั่ง JR ไปโอสึกิ แล้วต่อสายฟูจิคิวโกะ (Fujikyuko Line) ไปสถานีฟูจิคิว ไฮแลนด์ {checkedLine(OFFICIAL.bus)}
          </p>
          <p className={styles.bodyText}>
            ความต่างนี้คือเหตุผลที่มีแพ็กเกจรวมรถบัส และสำหรับการไปกลับวันเดียว แพ็กเกจมักคุ้มกว่า เพราะรถบัสส่งถึงหน้าประตูทางเข้าสวนและรับกลับจากที่เดิม ไม่ต้องกังวลเรื่องเวลาเปลี่ยนขบวนที่สถานีโอสึกิ ถ้าอยากให้ทริปยืดหยุ่น <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={textLink}>คู่มือเที่ยวภูเขาไฟฟูจิ 1 วันด้วยตัวเอง (ภาษาอังกฤษ)</Link> แนะนำเส้นทางเดียวกันโดยไม่รวมตั๋วเข้าสวนสนุก <Link href="/guides/attractions/kawaguchiko-day-trip-from-tokyo" hrefLang="en" style={textLink}>เที่ยวคาวากุจิโกะ 1 วันจากโตเกียว (ภาษาอังกฤษ)</Link> แนะนำการเที่ยวทะเลสาบที่อยู่ถัดไปอีกป้าย และ <Link href="/guides/attractions/mt-fuji-day-tour-from-tokyo" hrefLang="en" style={textLink}>เปรียบเทียบทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว (ภาษาอังกฤษ)</Link> เหมาะสำหรับผู้ร่วมทริปที่อยากไปสถานีที่ 5 ของภูเขาไฟฟูจิแทน
          </p>
        </section>

        <KlookTripPrep
          label="จองไว้สำหรับวันเดียวกัน"
          heading="วันเที่ยวฟูจิคิว ควรจองอะไรอีก"
          intro="เมื่อเลือกตั๋วสวนสนุกแล้ว ก็วางแผนส่วนอื่น ๆ ของทริปในวันนั้นได้ สิ่งที่ต้องจองเพิ่มคือที่พักที่คุณจะออกเดินทาง และทะเลสาบสองข้างของสวน"
          items={tripPrepItems}
        />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="คำถามที่พบบ่อยเกี่ยวกับฟูจิคิว ไฮแลนด์" />

        <KlookTourPicks
          heading="เดินทางไปโดยไม่ใช้ Q Pack"
          intro="ถ้าคุณมีพาสอยู่แล้ว หรืออยากเที่ยวฟูจิห้าทะเลสาบมากกว่าเล่นรถไฟเหาะ สองรายการนี้ใช้กับการเดินทางได้ รถบัสทางด่วนจอดที่ฟูจิคิว ไฮแลนด์และคาวากุจิโกะ ส่วนพาสสำหรับการเดินทางในพื้นที่ใช้กับรถบัสและรถไฟท้องถิ่นเมื่อไปถึงแล้ว"
          tours={transportPicks}
        />

        <p className={styles.bodyText}>
          ชินจูกุที่เป็นจุดขึ้นรถบัสไปฟูจิคิว ยังเป็นย่านที่แนะนำสำหรับการไปโตเกียวครั้งแรกใน <Link href="/guides/attractions/where-to-stay-in-tokyo" hrefLang="en">คู่มือเลือกที่พักในโตเกียว (ภาษาอังกฤษ)</Link>
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            อยากเที่ยวทะเลสาบรอบสวนเพิ่มไหม <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass (ภาษาอังกฤษ)</Link> ของ Fujikyu ใช้กับรถบัสและรถไฟรอบภูเขาไฟฟูจิได้ 1 ถึง 3 วัน
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            สถานที่ท่องเที่ยวใกล้เคียงริมทะเลสาบคาวากุจิ ได้แก่ <Link href="/guides/attractions/mt-fuji-panoramic-ropeway-tickets" hrefLang="en" style={linkStyle}>กระเช้า Mt. Fuji Panoramic Ropeway (ภาษาอังกฤษ)</Link> ราคาไป-กลับ ¥1,200 และ <Link href="/guides/attractions/kawaguchiko-music-forest-museum-tickets" hrefLang="en" style={linkStyle}>Kawaguchiko Music Forest Museum (ภาษาอังกฤษ)</Link> ราคา ¥1,800 ในวันธรรมดา
          </p>
        </section>
        <EsimCtaBottom />

        <Related
          items={[
            { href: "/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "เที่ยวคาวากุจิโกะ 1 วันจากโตเกียว (2026): เส้นทางและค่าเดินทาง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/mt-fuji-day-trip-tokyo", title: "เที่ยวภูเขาไฟฟูจิ 1 วันจากโตเกียวด้วยตัวเอง (2026) (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว (2026): เลือกทัวร์ไหนดี (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-disney-tickets", title: "ตั๋วโตเกียวดิสนีย์: ราคาและวิธีซื้อ" },
            { href: "/th/guides/attractions/usj-tickets-express-pass", title: "ตั๋ว USJ และ Express Pass" },
            { href: "/th/guides/attractions/sanrio-puroland-tickets", title: "ตั๋ว Sanrio Puroland 2026: ราคา PUROPASS ซื้อออนไลน์หรือหน้างาน" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "ตั๋วโตเกียวทาวเวอร์ (2026): ราคาและวิธีจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "เที่ยวโตเกียว (2026): ที่ไหนต้องจองล่วงหน้า (ภาษาอังกฤษ)" },
            { href: "/th", title: "คู่มือเที่ยวญี่ปุ่นทั้งหมด" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองครั้งเดียวสำหรับทั้งวัน</h2>
            <p className={styles.ctaBannerDesc}>
              Q Pack รวม One Day Pass (Free Pass) กับรถบัสทางด่วนไป-กลับจากชินจูกุหรืออุเอโนะไว้ในวอเชอร์ใบเดียว ชำระเงินผ่านหน้าภาษาไทยได้ จึงไปกลับวันเดียวได้โดยไม่ต้องจองตั๋วรถบัสและพาสเครื่องเล่นแยกกัน
            </p>
            <KlookLink href={QPACK_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              ดู Fuji-Q Q Pack →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
