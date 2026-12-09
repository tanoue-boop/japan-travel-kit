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
import {
  fujiDayTour,
  naritaBusSubwayCombo,
  shinjukuNightFoodWalkingTour,
  subwayCityViewCombo,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  tokyoSubwayTicketSameDayPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Thai edition of /guides/attractions/tokyo-subway-ticket, as of 2026-12-02 (task
// jtk-20261202-TR02). Same sections, tables, FAQ and Klook CTAs as the English page, in the same
// order. Every price, fare, date and source is the English page's (tokyometro.jp travel / 1day /
// regular / age pages, the 30 January 2026 price notice, the sales-location PDF, JR East's
// TOKYO Wide Pass page); nothing added and no first-hand claims.
// Title term: Thai results for the pass come back under the Latin "Tokyo Subway Ticket"
// (tokyometro.jp/th, todolist-japan.com/th); the Thai phrase ตั๋วรถไฟใต้ดินโตเกียว sits after it.
// Thai paragraphs are kept on one JSX line so no word gets a stray space.
// Klook ad id: the spare list in data/klook-adids.json was empty on 2 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tokyo-subway-ticket";
const TITLE = "Tokyo Subway Ticket 2026: ราคา 24/48/72 ชม. ¥1,000–¥2,000";
const H1 = TITLE;
const DESC =
  "Tokyo Subway Ticket 24 ชม. ¥1,000, 48 ชม. ¥1,500, 72 ชม. ¥2,000 นั่งกี่รอบถึงคุ้ม และซื้อที่ไหน";

const CHECKED = dateLabel("2026-12-09", LOCALE);
const LAST_CHECKED = "2026-12-09";
const PRICE_CHANGE = dateLabel("2026-03-14", LOCALE);
const OFFICIAL = "https://www.tokyometro.jp/en/ticket/travel/index.html";
const OFFICIAL_1DAY = "https://www.tokyometro.jp/en/ticket/1day/index.html";
const OFFICIAL_FARES = "https://www.tokyometro.jp/en/ticket/regular/index.html";
const PRICE_NOTICE = "https://www.tokyometro.jp/news/images_h/metroNews260130_g05.pdf";
const SALES_LIST = "https://www.tokyometro.jp/ticket/value/travel/pdf/info_ticket_en.pdf";
const JR_WIDE = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";

const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const h3Style = { fontSize: "1.1rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.75rem", marginBottom: "0.5rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { pass: "ตั๋ว 24 ชั่วโมง", adult: "¥1,000", child: "¥500", perDay: "วันละ ¥1,000", before: "¥800" },
  { pass: "ตั๋ว 48 ชั่วโมง", adult: "¥1,500", child: "¥750", perDay: "วันละ ¥750", before: "¥1,200" },
  { pass: "ตั๋ว 72 ชั่วโมง", adult: "¥2,000", child: "¥1,000", perDay: "วันละ ¥667", before: "¥1,500" },
];

const perDayRows = [
  { rides: "2 รอบ", short: "¥356", mid: "¥418", long: "¥504", verdict: "จ่ายตามจริงทีละรอบ" },
  { rides: "3 รอบ", short: "¥534", mid: "¥627", long: "¥756", verdict: "ตั๋ว 72 ชั่วโมงถูกกว่าเฉพาะช่วง 12 กม. ขึ้นไป (¥756 เทียบ ¥667)" },
  { rides: "4 รอบ", short: "¥712", mid: "¥836", long: "¥1,008", verdict: "ตั๋ว 72 ชั่วโมงถูกกว่า ตั๋ว 24 ชั่วโมงคุ้มเฉพาะช่วง 12 กม. ขึ้นไป" },
  { rides: "5 รอบ", short: "¥890", mid: "¥1,045", long: "¥1,260", verdict: "ตั๋ว 72 ชั่วโมงถูกกว่า ตั๋ว 24 ชั่วโมงเริ่มคุ้มเมื่อเป็นช่วง 7–11 กม." },
  { rides: "6 รอบ", short: "¥1,068", mid: "¥1,254", long: "¥1,512", verdict: "ตั๋วทั้ง 3 ประเภทถูกกว่า" },
];

const tripLengthRows = [
  { days: "2 วัน", pass: "48 ชั่วโมง (¥1,500)", why: "การเดินทางด้วยรถไฟใต้ดินทั้งสองวันอยู่ภายในระยะเวลาใช้งาน 48 ชั่วโมง", href: "/guides/attractions/tokyo-2-day-itinerary", label: "แผนเที่ยวโตเกียว 2 วัน (ภาษาอังกฤษ)" },
  { days: "3 วัน", pass: "72 ชั่วโมง (¥2,000)", why: "ประมาณวันละ ¥667 เป็นตัวเลือกหลักสำหรับเที่ยวในเมือง 3 วัน", href: "/guides/attractions/tokyo-3-day-itinerary", label: "แผนเที่ยวโตเกียว 3 วัน (ภาษาอังกฤษ)" },
  { days: "4 วัน", pass: "72 ชั่วโมง (¥2,000)", why: "เริ่มใช้วันที่ 1 จะใช้ได้ถึงเวลาเดียวกันของวันที่ 4", href: "/guides/attractions/tokyo-4-day-itinerary", label: "แผนเที่ยวโตเกียว 4 วัน (ภาษาอังกฤษ)" },
  { days: "5 วัน", pass: "72 ชั่วโมง + บัตร IC", why: "ใช้พาสในวันเที่ยวในเมือง 3 วัน และใช้บัตร IC ในวันไปเที่ยวนอกเมือง", href: "/guides/attractions/tokyo-5-day-itinerary", label: "แผนเที่ยวโตเกียว 5 วัน (ภาษาอังกฤษ)" },
  { days: "7 วัน", pass: "ตั๋ว 24 ชั่วโมงในวันที่นั่งบ่อย + บัตร IC", why: "มีวันเดินทางไปเที่ยวนอกเมืองคั่นระหว่างวันที่เที่ยวในเมือง แต่ระยะเวลาใช้งานของตั๋ว 72 ชั่วโมงยังคงนับต่อเนื่องในวันเหล่านั้น", href: "/guides/attractions/tokyo-7-day-itinerary", label: "แผนเที่ยวโตเกียว 7 วัน (ภาษาอังกฤษ)" },
];

const salesRows = [
  { where: "สนามบินนาริตะ", detail: "อาคารผู้โดยสาร 1 ชั้น 1 โถงขาเข้า และอาคารผู้โดยสาร 2 ชั้น 1 โถงขาเข้า (โซน A และ B)" },
  { where: "สนามบินฮาเนดะ", detail: "อาคารผู้โดยสาร 3 ชั้น 2: Keikyu Tourist Information Center และ Tokyo Tourist Information Center Haneda Airport" },
  { where: "สถานี Tokyo Metro", detail: "สำนักงานจำหน่ายตั๋วโดยสารประจำและศูนย์บริการนักท่องเที่ยวที่อุเอโนะ กินซ่า ชินจูกุ โตเกียว โอโมเตะซันโด อิเคบุคุโระ อีดะบาชิ ทาคาดะโนบาบะ และโอเทมาจิ เป็นต้น" },
  { where: "BicCamera / Sofmap", detail: "BicCamera 12 สาขา (อิเคบุคุโระ ยูราคุโจ ชินจูกุ ชิบุยะ AKIBA Skytree Town และอื่น ๆ) และ Sofmap 3 สาขาในอากิฮาบาระ" },
  { where: "โรงแรมและศูนย์บริการนักท่องเที่ยว", detail: "โรงแรมในโตเกียวที่อยู่ในรายชื่อ และศูนย์บริการนักท่องเที่ยวในชินจูกุ ชิบุยะ อาซากุสะ กินซ่า และอิเคบุคุโระ" },
  { where: "ออนไลน์", detail: "หน้าเว็บอย่างเป็นทางการของ Tokyo Metro (ตั๋วปกติหรือแบบ QR) หรือ Klook" },
];

const compareRows = [
  {
    name: "Tokyo Subway Ticket",
    price: "¥1,000 / ¥1,500 / ¥2,000 (24 / 48 / 72 ชม.)",
    lines: "Tokyo Metro ทั้ง 9 สาย + Toei Subway ทั้ง 4 สาย",
    validity: "24, 48 หรือ 72 ชั่วโมงนับจากใช้ครั้งแรก",
    who: "นักท่องเที่ยวต่างชาติและผู้ที่อาศัยอยู่ในญี่ปุ่นนอกพื้นที่โตเกียวและ 7 จังหวัดใกล้เคียง",
    where: "เคาน์เตอร์ที่นาริตะ / ฮาเนดะ สถานี Tokyo Metro, BicCamera และออนไลน์ (เว็บอย่างเป็นทางการหรือ Klook)",
  },
  {
    name: "Tokyo Metro 24-hour Ticket",
    price: "¥700 (เด็ก ¥350)",
    lines: "เฉพาะ Tokyo Metro ใช้กับสายโอเอโดะ อาซากุสะ มิตะ และชินจูกุไม่ได้",
    validity: "24 ชั่วโมงนับจากใช้ครั้งแรก",
    who: "ทุกคน",
    where: "เครื่องขายตั๋วทุกสถานี Tokyo Metro (ซื้อวันที่ใช้) และร้านค้าออนไลน์ (ซื้อล่วงหน้า)",
  },
  {
    name: "Common One-day Ticket (Tokyo Metro และ Toei)",
    price: "¥1,100 (เด็ก ¥550)",
    lines: "Tokyo Metro และ Toei Subway ทุกสาย",
    validity: "1 วัน (ตั๋วซื้อวันที่ใช้: วันที่ซื้อ)",
    who: "ทุกคน",
    where: "เครื่องขายตั๋วที่สถานี Tokyo Metro และ Toei",
  },
  {
    name: "Suica / PASMO จ่ายทีละรอบ",
    price: "Tokyo Metro รอบละ ¥178–¥324 (ผู้ใหญ่ บัตร IC)",
    lines: "Tokyo Metro, Toei, JR (สาย Yamanote) และรถบัส",
    validity: "ไม่มีช่วงเวลาใช้งาน คิดค่าโดยสารทุกรอบ",
    who: "ทุกคน",
    where: "ดูคู่มือบัตร IC ของเรา",
  },
  {
    name: "JR TOKYO Wide Pass",
    price: "¥16,000 (เด็ก ¥8,000)",
    lines: "เส้นทางรถไฟของ JR East (รวมสาย Yamanote) และเส้นทางของผู้ให้บริการรายอื่นที่กำหนด ใช้กับ Tokyo Metro และ Toei ไม่ได้",
    validity: "3 วันติดกัน",
    who: "ตามเงื่อนไขในหน้าพาสของ JR East",
    where: "JR East หรือ Klook",
  },
];

const breakEvenRows = [
  { pass: "24 ชั่วโมง (¥1,000)", short: "6 รอบ", mid: "5 รอบ", perDay: "5–6 รอบใน 24 ชั่วโมง" },
  { pass: "48 ชั่วโมง (¥1,500)", short: "9 รอบ", mid: "8 รอบ", perDay: "ประมาณวันละ 4–5 รอบ" },
  { pass: "72 ชั่วโมง (¥2,000)", short: "12 รอบ", mid: "10 รอบ", perDay: "ประมาณวันละ 3–4 รอบ" },
];

const fareRows = [
  { band: "1–6 กม.", ic: "¥178", paper: "¥180", child: "¥89" },
  { band: "7–11 กม.", ic: "¥209", paper: "¥210", child: "¥104" },
  { band: "12–19 กม.", ic: "¥252", paper: "¥260", child: "¥126" },
  { band: "20–27 กม.", ic: "¥293", paper: "¥300", child: "¥146" },
  { band: "28–40 กม.", ic: "¥324", paper: "¥330", child: "¥162" },
];

const ageRows = [
  { band: "ผู้ใหญ่", ages: "12 ปีขึ้นไป", fare: "ราคาผู้ใหญ่" },
  { band: "เด็ก", ages: "6–11 ปี", fare: "ราคาเด็ก (ครึ่งราคา)" },
  { band: "เด็กเล็ก", ages: "1–6 ปี ที่ยังไม่เข้าประถม", fare: "ฟรีไม่เกิน 2 คนต่อผู้ใหญ่หรือเด็ก 1 คน คนที่ 3 จ่ายราคาเด็ก" },
  { band: "ทารก", ages: "ต่ำกว่า 1 ปี", fare: "ฟรี" },
];

const whoFor = [
  {
    title: "ซื้อตั๋ว 72 ชั่วโมง ถ้า…",
    desc: "คุณมี 3 วันที่นั่งรถไฟใต้ดินบ่อยในใจกลางโตเกียว ¥2,000 ตกประมาณวันละ ¥667 ซึ่งนั่ง Tokyo Metro ระยะสั้นแค่ 4 รอบก็เกินแล้ว ตั๋วนี้คุ้มได้ในวันเที่ยวปกติ ไม่ต้องเร่งเที่ยวมาก",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "ไม่ต้องซื้อ ถ้า…",
    desc: "แผนการเดินทางของคุณใช้รถไฟสาย Yamanote เป็นหลัก พาสนี้ใช้ได้เฉพาะ Tokyo Metro และ Toei Subway ใช้กับ JR ไม่ได้ และชิบุยะ ชินจูกุ ชินางาวะ อุเอโนะ ล้วนเป็นสถานีสาย Yamanote บัตร IC ที่จ่ายทีละรอบใช้ได้ทั้งสองเครือข่ายโดยไม่ต้องคำนวณ",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 8l8 8M16 8l-8 8" />
      </svg>
    ),
  },
  {
    title: "ตั๋ว 24 ชั่วโมงคุ้มยากกว่า…",
    desc: "ตั๋ว ¥1,000 ต้องนั่ง Tokyo Metro ช่วง 7–11 กม. 5 รอบ หรือช่วงสั้นที่สุด 6 รอบ ภายใน 24 ชั่วโมงจึงเริ่มคุ้ม ซึ่งเป็นจำนวนที่มากสำหรับหนึ่งวัน ยกเว้นคุณตั้งใจเดินทางข้ามเมือง ตรวจสอบเส้นทางก่อนซื้อตั๋วประเภทนี้",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "นับจำนวนรอบที่นั่งรถไฟใต้ดิน ไม่ใช่จำนวนวัน",
    desc: "เวลานับเป็นชั่วโมงจากการใช้ครั้งแรก ไม่ได้นับตามวันในปฏิทิน หากใช้ตั๋ว 24 ชั่วโมงผ่านประตูตรวจตั๋วครั้งแรกเวลา 15:00 จะใช้ได้ถึง 15:00 ของวันถัดไป การเดินทางช่วงบ่ายของวันที่มาถึงและช่วงเช้าของวันถัดไปจึงอยู่ภายในระยะเวลาใช้งาน 24 ชั่วโมงเดียวกัน ลองนับว่าในช่วงนั้นจะนั่ง Tokyo Metro และ Toei กี่รอบ ด้วยค่าโดยสารรอบละ ¥178–¥324 ตั๋ว ¥1,000 เริ่มคุ้มเมื่อนั่ง 5–6 รอบ",
  },
  {
    title: "ตรวจสอบว่าเส้นทางที่จะใช้เป็นรถไฟใต้ดินที่พาสใช้ได้",
    desc: "พาสนี้ใช้กับ JR รวมถึงสาย Yamanote และรถไฟเอกชนไม่ได้ อาซากุสะ โอชิอาเกะ กินซ่า รปปงหงิ โอโมเตะซันโด และสึกิจิเป็นสถานีรถไฟใต้ดินทั้งหมด ส่วนชิบุยะ ชินจูกุ อุเอโนะ และอากิฮาบาระไปด้วยรถไฟใต้ดินได้ แต่ก็เป็นสถานีสาย Yamanote ที่คุณอาจเลือกนั่ง JR แทน",
  },
  {
    title: "ซื้อออนไลน์ก่อนเดินทาง",
    desc: "หน้าเว็บอย่างเป็นทางการของ Tokyo Metro ขายพาสออนไลน์ทั้งแบบตั๋วปกติและแบบ QR ที่ส่งเข้ามือถือ Klook ก็ขายพาสเดียวกัน และชำระเงินผ่านหน้าภาษาไทยได้ หน้ารายการของวันที่คุณเลือกจะบอกว่าใช้ QR โค้ดขึ้นรถไฟ หรือต้องไปรับตั๋ว และรับที่ไหน",
  },
  {
    title: "มีบัตร IC ไว้ด้วย",
    desc: "แม้มีพาสแล้ว ก็ยังต้องใช้ Suica หรือ PASMO สำหรับ JR รถบัส และร้านสะดวกซื้อที่พาสใช้ไม่ได้ ไม่มีใครเดินทางในโตเกียวโดยใช้พาสรถไฟใต้ดินเพียงอย่างเดียว การพกทั้งพาสรถไฟใต้ดินและบัตร IC เป็นเรื่องปกติ",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Tokyo Subway Ticket ปี 2026 ราคาเท่าไร?",
    a: `ผู้ใหญ่ 24 ชั่วโมง ¥1,000, 48 ชั่วโมง ¥1,500 และ 72 ชั่วโมง ¥2,000 เด็กอายุ 6–11 ปี ¥500, ¥750 และ ¥1,000 ราคานี้ใช้ตั้งแต่ 14 มีนาคม 2026 เมื่อ Tokyo Metro และ Toei ปรับขึ้นจาก ¥800, ¥1,200 และ ¥1,500 คู่มือเก่าที่บอกราคา ¥800 จึงล้าสมัยแล้ว ตรวจสอบที่ tokyometro.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "Tokyo Subway Ticket 72 ชั่วโมง เริ่มนับเวลาเมื่อไร?",
    a: `เริ่มนับเมื่อผ่านประตูตรวจตั๋วครั้งแรก ไม่ใช่ตอนซื้อและไม่ใช่เที่ยงคืน Tokyo Metro นับระยะเวลา 72 ชั่วโมงจากเวลาที่ผ่านประตูตรวจตั๋วครั้งแรก ตั๋วที่ใช้ครั้งแรกเวลา 14:00 วันจันทร์จึงใช้ได้ถึง 14:00 วันพฤหัสบดี ตั๋ว 24 และ 48 ชั่วโมงก็นับแบบเดียวกัน ข้อยกเว้นคือแบบ IC ที่โหลดลง PASMO ซึ่งขายเฉพาะผู้ใช้ smartEX และ Express Reservation จะนับจากเวลาที่ซื้อ ตรวจสอบที่ tokyometro.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "Tokyo Subway Ticket ราคาเด็กเท่าไร?",
    a: `ครึ่งหนึ่งของราคาผู้ใหญ่ คือ 24 ชั่วโมง ¥500, 48 ชั่วโมง ¥750 และ 72 ชั่วโมง ¥1,000 สำหรับอายุ 6–11 ปี (เด็กอายุ 12 ปีที่ยังเรียนประถมก็นับเป็นเด็ก) เด็กเล็กอายุ 1–6 ปีที่ยังไม่เข้าประถมนั่งฟรีไม่เกิน 2 คนต่อผู้โดยสารที่จ่ายเงิน 1 คน และเด็กอายุต่ำกว่า 1 ปีฟรี ตรวจสอบที่ tokyometro.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "ใช้ Tokyo Subway Ticket กับรถไฟ JR ได้ไหม?",
    a: "ไม่ได้ ใช้ได้เฉพาะ Tokyo Metro และ Toei Subway ทุกสาย ส่วนหากนั่งรถไฟ JR (รวมสาย Yamanote และ Narita Express) รถไฟเอกชน หรือรถบัส ต้องจ่ายค่าโดยสารแยกต่างหาก ให้จ่ายด้วย Suica หรือ PASMO หากต้องการเดินทางไปเที่ยวนอกโตเกียวด้วยรถไฟ JR แบบไปเช้าเย็นกลับ JR East มี JR TOKYO Wide Pass จำหน่ายแยกต่างหาก ราคา ¥16,000 สำหรับ 3 วันติดกัน",
  },
  {
    q: "ซื้อ Tokyo Subway Ticket ที่สนามบินนาริตะหรือฮาเนดะได้ไหม?",
    a: `ได้ รายชื่อจุดขายของ Tokyo Metro ระบุโถงขาเข้าชั้น 1 ของอาคารผู้โดยสาร 1 และ 2 ที่นาริตะ และ Keikyu Tourist Information Center กับ Tokyo Tourist Information Center ชั้น 2 อาคารผู้โดยสาร 3 ที่ฮาเนดะ เมื่อซื้อในญี่ปุ่นจะมีการตรวจพาสปอร์ต พาสนี้ใช้กับรถไฟหรือรถบัสจากสนามบินไม่ได้ จึงมีชุดตั๋วที่รวม Skyliner หรือรถบัสลีมูซีน ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const moreQuestions = [
  {
    q: "รถไฟใต้ดินโตเกียวนั่งหนึ่งรอบราคาเท่าไร?",
    a: `Tokyo Metro ผู้ใหญ่รอบละ ¥178 ถึง ¥324 ด้วยบัตร IC เช่น Suica หรือ PASMO หรือ ¥180 ถึง ¥330 ด้วยตั๋วกระดาษ ขึ้นกับระยะทาง เด็กจ่ายประมาณครึ่งหนึ่ง การเดินทางระยะสั้นในใจกลางโตเกียวส่วนใหญ่อยู่ในสองช่วงแรก คือ ¥178 หรือ ¥209 ส่วน Toei Subway กำหนดค่าโดยสารของตัวเอง ค่าโดยสารจากตารางของ Tokyo Metro ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ควรซื้อตั๋วแบบกระดาษหรือแบบ QR?",
    a: "เว็บไซต์อย่างเป็นทางการของ Tokyo Metro ขายทั้งสองแบบ คือ Tokyo Subway Ticket แบบปกติ และแบบ QR ที่แบ่งส่งไปยังมือถือหลายเครื่องได้เมื่อซื้อหลายใบ ตั้งแต่ 25 มีนาคม 2026 แบบ QR ใช้ผ่านประตูตรวจตั๋วของ Tokyo Metro และ Toei Subway ได้โดยตรง ซื้อและใช้งานได้ในมือถือเครื่องเดียว ระยะเวลาใช้งานและราคาเท่ากันทั้งสองแบบ",
  },
  {
    q: "ใช้ Tokyo Subway Ticket ไป Tokyo Skytree ได้ไหม?",
    a: "ได้ Skytree อยู่เหนือสถานีโอชิอาเกะ ซึ่งมีรถไฟสายฮันโซมงของ Tokyo Metro และสายอาซากุสะของ Toei ผ่าน พาสจึงใช้เดินทางไปได้ อาซากุสะอยู่ห่างไปสองสถานีบนสายอาซากุสะเดียวกัน วัดเซนโซจิกับ Skytree จึงเที่ยวคู่กันในวันที่ใช้พาสได้ง่าย",
  },
  {
    q: "มีพาสรถไฟใต้ดินโตเกียวที่ถูกกว่านี้ไหม?",
    a: `Tokyo Metro 24-hour Ticket ถูกกว่า ราคาผู้ใหญ่ ¥700 (เด็ก ¥350) แต่ใช้ได้เฉพาะ Tokyo Metro 9 สาย ใช้กับ Toei 4 สายไม่ได้ และสายโอเอโดะ อาซากุสะ และชินจูกุเป็นของ Toei ส่วน Common One-day Ticket ของ Tokyo Metro และ Toei ราคา ¥1,100 (¥900 ก่อน 14 มีนาคม 2026) และใช้ได้ 1 วันตามปฏิทิน ไม่ใช่ 24 ชั่วโมง ผู้ที่มีสิทธิ์ซื้อจึงคุ้มกว่าถ้าเลือก Tokyo Subway Ticket ราคา ¥1,000 ราคาจาก tokyometro.jp ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "Tokyo Subway Ticket ใช้กับสายโอเอโดะและสายอาซากุสะของ Toei ได้ไหม?",
    a: "ได้ หน้าเว็บอย่างเป็นทางการระบุว่าพาสใช้ได้กับ Tokyo Metro และ Toei Subway ทุกสาย และสายโอเอโดะ อาซากุสะ มิตะ และชินจูกุคือ 4 สายของ Toei นี่คือความต่างหลักจาก Tokyo Metro 24-hour Ticket ที่ใช้ได้เฉพาะเครือข่าย Tokyo Metro",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  withKlookLocale(tokyoSubwayTicketSameDayPrep[0], LOCALE, {
    label: "ทัวร์รถบัสเที่ยวโตเกียว 1 วัน",
    ctaLabel: "ดูทัวร์โตเกียว 1 วัน →",
    why: "ทัวร์พร้อมไกด์พาเที่ยวสวนพระราชวังอิมพีเรียล อาซากุสะ และ Skytree สำหรับวันที่ไม่อยากวางแผนเปลี่ยนสายรถไฟใต้ดิน ทัวร์ต้องจองตามวันเดินทาง จึงควรตรวจสอบวันที่ต้องการก่อนเริ่มใช้พาส",
  }),
  withKlookLocale(tokyoSubwayTicketSameDayPrep[1], LOCALE, {
    label: "ตั๋ว Keisei Skyliner",
    ctaLabel: "ดูตั๋ว Skyliner →",
    why: "พาสใช้กับรถไฟจากสนามบินไม่ได้ Skyliner วิ่งจากสนามบินนาริตะไปอุเอโนะ ซึ่งคุณเริ่มใช้พาสได้ด้วยรถไฟใต้ดินสายกินซ่าหรือสายฮิบิยะ",
  }),
  withKlookLocale(tokyoSubwayTicketSameDayPrep[2], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "Tokyo Subway Ticket แบบ QR ใช้งานผ่านโทรศัพท์มือถือ จึงต้องมีอินเทอร์เน็ตมือถือใช้ได้ตั้งแต่โถงผู้โดยสารขาเข้า โดยไม่ต้องรอ Wi-Fi ที่โรงแรม",
  }),
];

const sameTripTours = [
  withKlookLocale(fujiDayTour, LOCALE, {
    title: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว",
    desc: "นั่งรถบัสเที่ยวสถานีที่ 5 ภูเขาไฟฟูจิ ทะเลสาบคาวากุจิโกะ และโอชิโนะฮักไก แล้วกลับถึงโตเกียวในเย็นวันเดียวกัน",
  }),
  withKlookLocale(shinjukuNightFoodWalkingTour, LOCALE, {
    title: "ทัวร์อาหารกลางคืนชินจูกุ: โอโมอิเดะโยโกโจ คาบุกิโจ และโกลเดนไก",
    desc: "ทัวร์เดินแบบกลุ่ม 3 ชั่วโมงหลังพระอาทิตย์ตกในโอโมอิเดะโยโกโจ คาบุกิโจ และโกลเดนไก ชิมอาหารที่ร้านท้องถิ่น 3 ร้าน และดื่มที่อิซากายะในโกลเดนไก",
  }),
];

const bundleTours = [
  withKlookLocale(subwayCityViewCombo, LOCALE, {
    title: "Tokyo Subway Ticket 24 ชั่วโมง + บัตรเข้าชม TOKYO CITY VIEW",
    desc: "พาสรถไฟใต้ดิน 24 ชั่วโมงรวมกับบัตรเข้าชมจุดชมวิวรปปงหงิฮิลส์",
  }),
  withKlookLocale(naritaBusSubwayCombo, LOCALE, {
    title: "รถบัสสนามบินนาริตะ + Hakone Freepass หรือ Tokyo Subway Ticket 24 ชั่วโมง",
    desc: "ตั๋วรถบัสลีมูซีนจากสนามบินขายเป็นชุดร่วมกับพาสรถไฟใต้ดินหรือ Hakone Freepass",
  }),
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "ทัวร์รถบัสเที่ยวโตเกียว 1 วัน",
    desc: "ทัวร์พร้อมไกด์เที่ยวสวนพระราชวังอิมพีเรียล อาซากุสะ และ Tokyo Skytree พร้อมเสียงบรรยายหลายภาษา",
  }),
];

/** Same three cards as the English page's tokyoSubwayTicketSameDayCards (P01, 3 Dec 2026), from the localized lists above. */
const sameDayCards: KlookSameDayCard[] = [
  { ...tripPrep[0], kind: "ทัวร์ 1 วัน" },
  {
    label: sameTripTours[0].title,
    kind: "เที่ยวนอกเมือง",
    why: sameTripTours[0].desc,
    ctaLabel: "ดูทัวร์ภูเขาไฟฟูจิ 1 วัน →",
    url: sameTripTours[0].url,
  },
  {
    label: sameTripTours[1].title,
    kind: "ทัวร์กลางคืน",
    why: sameTripTours[1].desc,
    ctaLabel: "ดูทัวร์กลางคืนชินจูกุ →",
    url: sameTripTours[1].url,
  },
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "Tokyo Subway Ticket" }];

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

export default function ThTokyoSubwayTicketPage({ updated }: { updated: PageUpdated }) {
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
            {H1}
          </h1>
          <p className={styles.heroSubtitle} style={{ fontWeight: 600 }}>ตั๋วรถไฟใต้ดินโตเกียว ราคาตั้งแต่ 14 มีนาคม 2026 คุ้มไหม นั่งกี่รอบถึงคุ้ม เทียบกับ Suica และ JR TOKYO Wide Pass</p>
          <p className={styles.heroSubtitle}>
            นั่ง Tokyo Metro และ Toei Subway ได้ทุกสายไม่จำกัดรอบเป็นเวลา 24, 48 หรือ 72 ชั่วโมงนับจากเวลาที่ผ่านประตูตรวจตั๋วครั้งแรก หลังปรับราคาเดือนมีนาคม 2026 ราคาผู้ใหญ่ ¥1,000, ¥1,500 หรือ ¥2,000 ซื้อได้ที่นาริตะ ฮาเนดะ หรือ BicCamera และควรเลือกแบบไหนสำหรับทริปโตเกียว 2, 3, 4, 5 หรือ 7 วัน
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาอย่างเป็นทางการ", "คำนวณว่านั่งกี่รอบถึงคุ้ม"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            Tokyo Subway Ticket คือพาสรถไฟใต้ดินโตเกียวที่ Tokyo Metro และ Toei ขายให้นักท่องเที่ยว ตั้งแต่ 14 มีนาคม 2026 ราคาผู้ใหญ่ <strong>24 ชั่วโมง ¥1,000, 48 ชั่วโมง ¥1,500 และ 72 ชั่วโมง ¥2,000</strong> (เด็ก ¥500 / ¥750 / ¥1,000) ขึ้นจากเดิม ¥800, ¥1,200 และ ¥1,500 ตั๋ว 72 ชั่วโมงตกประมาณวันละ ¥667 เริ่มคุ้มเมื่อ<strong>นั่งวันละ 3 รอบ</strong>ถ้าเป็นช่วง 12 กม. ขึ้นไป (บัตร IC รอบละ ¥252) หรือ 4 รอบถ้าเป็นช่วงสั้น (รอบละ ¥178) ใช้ได้กับ Tokyo Metro ทั้ง 9 สายและ Toei Subway ทั้ง 4 สาย แต่ใช้กับ JR รถไฟเอกชน และรถบัสไม่ได้
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} จาก<a href={OFFICIAL} target="_blank" rel="noopener">หน้า Tokyo Subway Ticket อย่างเป็นทางการของ Tokyo Metro</a> <a href={PRICE_NOTICE} target="_blank" rel="noopener">ประกาศเปลี่ยนราคาของ Tokyo Metro / Toei วันที่ 30 มกราคม 2026</a> และ<a href={OFFICIAL_FARES} target="_blank" rel="noopener">ตารางค่าโดยสารของ Tokyo Metro</a>
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            ตรวจสอบวันเดินทางสำหรับ Tokyo Subway Ticket บน Klook →
          </KlookLink>
        </section>

        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>สรุปข้อมูลสำคัญ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>24 ชั่วโมง</p>
                <p className={styles.verdictStatValue}>ผู้ใหญ่ ¥1,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>72 ชั่วโมง</p>
                <p className={styles.verdictStatValue}>ผู้ใหญ่ ¥2,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เริ่มคุ้มเมื่อ</p>
                <p className={styles.verdictStatValue}>วันละ 3–4 รอบ (72 ชม.)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ใช้กับ JR ได้ไหม?</p>
                <p className={styles.verdictStatValue}>ไม่ได้</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ตั๋ว 72 ชั่วโมงราคา ¥2,000 เฉลี่ยประมาณวันละ ¥667 หากนั่ง Tokyo Metro ระยะสั้นวันละ 4 รอบ ค่าโดยสารรวมก็เกินราคาเฉลี่ยต่อวันแล้ว ตั๋วนี้จึงมักคุ้ม ส่วนตั๋ว 24 ชั่วโมงราคา ¥1,000 ต้องนั่ง 5–6 รอบภายใน 24 ชั่วโมง ซึ่งมากกว่าจำนวนรอบที่นักท่องเที่ยวส่วนใหญ่เดินทางในหนึ่งวัน เวลาเริ่มนับเมื่อใช้ครั้งแรก ไม่ใช่ตอนซื้อ ตั๋วทุกประเภทใช้กับรถไฟ JR ไม่ได้ รวมถึงสาย Yamanote ราคาและค่าโดยสารตรวจสอบเมื่อ {CHECKED}
            </p>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              ดู Tokyo Subway Ticket บน Klook →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        <KlookSameDayCards heading="จองเพิ่มสำหรับทริปในโตเกียว" cards={sameDayCards} />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>Tokyo Subway Ticket ราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ผู้ใหญ่ 24 ชั่วโมง ¥1,000, 48 ชั่วโมง ¥1,500 และ 72 ชั่วโมง ¥2,000 เด็กจ่ายครึ่งราคา พาสนี้ใช้ได้กับ<strong>Tokyo Metro และ Toei Subway ทุกสาย</strong> ซึ่งสำคัญเพราะทั้งสองเป็นคนละบริษัทและคิดค่าโดยสารแยกกัน
          </p>
          <Table head={["พาส", "ผู้ใหญ่", "เด็ก", "ราคาเฉลี่ยต่อวัน", `ก่อน ${PRICE_CHANGE}`, "เส้นทาง", "ซื้อที่ไหน"]}>
            <tr>
              <td colSpan={7} style={{ fontSize: "0.9rem" }}>
                <strong>หากไม่แน่ใจ ให้เลือกตั๋ว 72 ชั่วโมง</strong> ราคา ¥2,000 เฉลี่ยประมาณวันละ ¥667 หากนั่ง Tokyo Metro ระยะสั้นวันละ 4 รอบ ค่าโดยสารรวมก็เกินราคาเฉลี่ยต่อวันแล้ว ตั๋ว 24 ชั่วโมงคุ้มเฉพาะวันที่นั่ง 5–6 รอบ
              </td>
            </tr>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perDay}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.before}</td>
                <td style={{ fontSize: "0.88rem" }}>Tokyo Metro + Toei Subway ทุกสาย (ไม่รวม JR)</td>
                <td style={{ fontSize: "0.88rem" }}>เคาน์เตอร์ที่นาริตะ / ฮาเนดะ สถานี Tokyo Metro, BicCamera และออนไลน์ (เว็บอย่างเป็นทางการหรือ Klook)</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} ราคาผู้ใหญ่และเด็กจาก<a href={OFFICIAL} target="_blank" rel="noopener">หน้า Tokyo Subway Ticket อย่างเป็นทางการของ Tokyo Metro</a> ราคาก่อนการปรับราคาในเดือนมีนาคมอ้างอิงจาก<a href={PRICE_NOTICE} target="_blank" rel="noopener">ประกาศของ Tokyo Metro / Toei วันที่ 30 มกราคม 2026</a> ซึ่งกำหนดราคาใหม่ตั้งแต่ 14 มีนาคม 2026 ราคาเฉลี่ยต่อวันในตารางคำนวณจากราคาตั๋วหารด้วยจำนวนวัน ไม่ใช่ราคาที่ประกาศอย่างเป็นทางการ
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            ดูราคา Tokyo Subway Ticket ตามวันเดินทางบน Klook →
          </KlookLink>

          <h3 style={h3Style}>ราคาเด็กเท่าไร และใครนับเป็นเด็ก?</h3>
          <Table head={["ประเภทค่าโดยสาร", "อายุ", "ค่าโดยสาร"]}>
            {ageRows.map((row) => (
              <tr key={row.band}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.band}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.ages}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ช่วงอายุจากหน้าค่าโดยสารตามอายุของ Tokyo Metro ตรวจสอบเมื่อ {CHECKED} เด็กอายุ 6 ปีที่ยังไม่เข้าประถมยังนับเป็นเด็กเล็ก
          </p>
        </section>

        {/* 72-hour */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>72 ชั่วโมง</span>
          <h2 className={styles.sectionTitle}>Tokyo Subway Ticket 72 ชั่วโมง ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            <strong>ผู้ใหญ่ ¥2,000 และเด็ก ¥1,000</strong> ขึ้นจาก ¥1,500 และ ¥750 ก่อน 14 มีนาคม 2026 เฉลี่ย 3 วันตกประมาณวันละ ¥667 เทียบกับตั๋ว 24 ชั่วโมงใบละ ¥1,000 จึงเป็นแบบที่ราคาต่อวันถูกที่สุดในสามแบบ
          </p>
          <p className={styles.bodyText}>
            ระยะเวลา 72 ชั่วโมงเริ่มนับจากเวลาที่ผ่านประตูตรวจตั๋วครั้งแรก ไม่ใช่เวลาที่ซื้อ ตั๋วที่ใช้ครั้งแรกเวลา 14:00 วันจันทร์จึงใช้ได้ถึง 14:00 วันพฤหัสบดี เว็บไซต์ภาษาญี่ปุ่นของ Tokyo Metro ระบุว่าจำนวนตั๋วที่ซื้อได้ต้องไม่เกินจำนวนวันที่พำนัก และจะตรวจพาสปอร์ตเมื่อซื้อในญี่ปุ่น ราคาจาก<a href={OFFICIAL} target="_blank" rel="noopener">หน้า Tokyo Subway Ticket อย่างเป็นทางการ</a> ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* 24-hour destinations (C01, 9 Dec 2026), same table as the English page */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>24 ชม.</span>
          <h2 className={styles.sectionTitle}>Tokyo Subway Ticket 24 ชม. ไปเที่ยวที่ไหนได้บ้าง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            สถานที่เที่ยวยอดนิยมของโตเกียวแทบทั้งหมดมีสถานี Tokyo Metro หรือ Toei อยู่ใกล้ ๆ ทั้งอาซากุสะ สกายทรี อุเอโนะ อากิฮาบาระ กินซ่า สึกิจิ รปปงหงิ ชิบูย่า ฮาราจูกุ และชินจูกุ ตั๋ว 24 ชม. (¥1,000) ใบเดียวเที่ยวฝั่งตะวันออก (อาซากุสะ → สกายทรี → อุเอโนะ → อากิฮาบาระ) หรือฝั่งตะวันตก (ศาลเจ้าเมจิ → ชิบูย่า → ชินจูกุ) ได้สบาย แต่ไม่รวมยูริคาโมเมะไปโอไดบะและ JR สาย Yamanote
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่","สถานี","สาย"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={{ fontSize: "0.9rem" }}>
                      <strong>ใน 24 ชม.: ฝั่งตะวันออก (อาซากุสะ สกายทรี อุเอโนะ อากิฮาบาระ) หรือฝั่งตะวันตก (ศาลเจ้าเมจิ ชิบูย่า ชินจูกุ) แล้วไปกินซ่าหรือรปปงหงิตอนเย็น ทั้งหมดใช้ Metro และ Toei</strong>
                    </td>
                  </tr>
                  {[
                    ["วัดเซ็นโซจิ (อาซากุสะ)", "Asakusa", "Tokyo Metro Ginza Line, Toei Asakusa Line"],
                    ["โตเกียวสกายทรี", "Oshiage", "Tokyo Metro Hanzomon Line, Toei Asakusa Line"],
                    ["สวนอุเอโนะและพิพิธภัณฑ์", "Ueno", "Tokyo Metro Ginza / Hibiya lines"],
                    ["อากิฮาบาระ", "Akihabara", "Tokyo Metro Hibiya Line"],
                    ["กินซ่า", "Ginza", "Tokyo Metro Ginza / Marunouchi / Hibiya lines"],
                    ["ตลาดนอกสึกิจิ", "Tsukiji / Tsukijishijo", "Tokyo Metro Hibiya Line / Toei Oedo Line"],
                    ["รปปงหงิฮิลส์", "Roppongi", "Tokyo Metro Hibiya Line, Toei Oedo Line"],
                    ["ศาลเจ้าเมจิและฮาราจูกุ", "Meiji-jingumae", "Tokyo Metro Chiyoda / Fukutoshin lines"],
                    ["ทางม้าลายชิบูย่า", "Shibuya", "Tokyo Metro Ginza / Hanzomon / Fukutoshin lines"],
                    ["ชินจูกุ", "Shinjuku / Shinjuku-sanchome", "Tokyo Metro Marunouchi Line, Toei Shinjuku / Oedo lines"],
                  ].map(([sight, station, lines]) => (
                    <tr key={sight}>
                      <td className={styles.tdProvider}>{sight}</td>
                      <td style={{ fontSize: "0.88rem" }}>{station}</td>
                      <td style={{ fontSize: "0.88rem" }}>{lines}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} สายที่ใช้ได้ (Tokyo Metro และ Toei Subway ทุกสาย) จาก{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">หน้าทางการของ Tokyo Subway Ticket</a> สถานีและสายจากแผนที่เส้นทางของ Tokyo Metro และ Toei
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เริ่มคุ้มเมื่อไร</span>
          <h2 className={styles.sectionTitle}>Tokyo Subway Ticket คุ้มไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ตั๋ว 72 ชั่วโมงคุ้มสำหรับทริปที่เดินทางด้วยรถไฟใต้ดินเป็นหลักแทบทุกแบบ ส่วนตั๋ว 24 ชั่วโมงคุ้มเฉพาะวันที่เดินทางมาก ตารางนี้แสดงจำนวนรอบที่ต้องนั่งเมื่อจ่ายด้วยบัตร IC ค่าโดยสารรวมจึงจะเกินราคาพาส
          </p>
          <Table head={["พาส (ผู้ใหญ่)", "รอบละ ¥178 (1–6 กม.)", "รอบละ ¥209 (7–11 กม.)", "จำนวนรอบที่ต้องนั่ง"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.short}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.mid}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perDay}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ราคาพาสและค่าโดยสารบัตร IC ของ Tokyo Metro ตรวจสอบที่ tokyometro.jp เมื่อ {CHECKED} จำนวนรอบคือราคาพาสหารด้วยค่าโดยสาร 1 รอบแล้วปัดขึ้น Toei Subway มีอัตราค่าโดยสารแยกต่างหาก จึงไม่ได้นำมาคำนวณในตารางนี้
          </p>

          <h3 style={h3Style}>นั่งวันละกี่รอบ Tokyo Subway Ticket ถึงถูกกว่า?</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            3 รอบถ้าเป็นระยะไกล 4 รอบถ้าเป็นระยะสั้น ตารางนี้คูณจำนวนรอบต่อวันกับค่าโดยสารบัตร IC ผู้ใหญ่ของแต่ละช่วงระยะทาง แล้วเทียบกับตั๋ว 72 ชั่วโมงวันละ ¥667 และตั๋ว 24 ชั่วโมง ¥1,000
          </p>
          <Table head={["จำนวนรอบต่อวัน", "รอบละ ¥178 (1–6 กม.)", "รอบละ ¥209 (7–11 กม.)", "รอบละ ¥252 (12–19 กม.)", "แบบที่ถูกกว่า"]}>
            <tr>
              <td colSpan={5} style={{ fontSize: "0.9rem" }}>
                <strong>ตั๋ว 72 ชั่วโมงเริ่มคุ้มเมื่อนั่งช่วง 12 กม. ขึ้นไปวันละ 3 รอบ หรือระยะสั้น 4 รอบ ตั๋ว 24 ชั่วโมงเริ่มคุ้มเมื่อนั่ง 4–6 รอบ</strong>
              </td>
            </tr>
            {perDayRows.map((row) => (
              <tr key={row.rides}>
                <td className={styles.tdProvider}>{row.rides}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.short}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.mid}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.long}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} ค่าโดยสารจาก<a href={OFFICIAL_FARES} target="_blank" rel="noopener">หน้าค่าโดยสารตั๋วปกติ</a>ของ Tokyo Metro (บัตร IC 1–6 กม. ¥178, 7–11 กม. ¥209, 12–19 กม. ¥252) ราคาพาสจาก<a href={OFFICIAL} target="_blank" rel="noopener">หน้า Tokyo Subway Ticket</a> ค่าโดยสารรวมคำนวณจากจำนวนรอบคูณด้วยค่าโดยสารต่อรอบ
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            จอง Tokyo Subway Ticket บน Klook →
          </KlookLink>

          <KlookTripPrep
            label="จองพร้อมกัน"
            heading="สิ่งที่ควรจองพร้อม Tokyo Subway Ticket"
            headingLevel={3}
            intro="พาสใช้ได้กับรถไฟใต้ดินเท่านั้น คุณต้องเตรียมตั๋วรถไฟจากสนามบิน ทัวร์พร้อมไกด์ 1 วัน และอินเทอร์เน็ตมือถือสำหรับใช้ตั๋วแบบ QR แยกต่างหาก ทัวร์ต้องจองตามวันเดินทาง จึงควรตรวจสอบจำนวนที่ว่างและเงื่อนไขการยกเลิกของแต่ละรายการก่อนเดินทาง"
            items={tripPrep}
          />

          <h3 style={h3Style}>ถ้าไม่ใช้พาส นั่งรถไฟใต้ดินรอบเดียวราคาเท่าไร?</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            นี่คือค่าโดยสารเที่ยวเดียวตามระยะทางที่ Tokyo Metro ประกาศ คอลัมน์บัตร IC แสดงค่าโดยสารที่หักจากบัตร Suica หรือ PASMO ซึ่งต่ำกว่าราคาตั๋วกระดาษเล็กน้อยในทุกช่วงระยะทาง
          </p>
          <Table head={["ระยะทาง", "ผู้ใหญ่ บัตร IC", "ผู้ใหญ่ ตั๋วกระดาษ", "เด็ก บัตร IC"]}>
            {fareRows.map((row) => (
              <tr key={row.band}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.band}</td>
                <td className={styles.tdPrice}>{row.ic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.paper}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            การนั่งรถไฟใต้ดินในใจกลางโตเกียวส่วนใหญ่อยู่ในสองช่วงแรก จึงคิดประมาณรอบละ ¥178–¥209 ตั๋ว 72 ชั่วโมงราคา ¥2,000 ซึ่งตกวันละประมาณ ¥667 ถูกกว่าเมื่อนั่งระยะสั้นวันละ 4 รอบ ซึ่งเป็นจำนวนปกติเมื่อเปลี่ยนสายสองสามครั้งในการออกไปเที่ยวแต่ละครั้ง Tokyo Metro 24-hour Ticket (¥700) ที่ถูกกว่าใช้ได้เฉพาะเครือข่าย Tokyo Metro จึงน่าเทียบเฉพาะวันที่ไม่นั่ง Toei เลย
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            ค่าโดยสารจากตารางค่าโดยสารของ Tokyo Metro ตรวจสอบเมื่อ {CHECKED} ค่าโดยสารผู้ใหญ่รวมค่าธรรมเนียมเพื่อพัฒนาสิ่งอำนวยความสะดวกสำหรับผู้พิการ ¥10 แล้ว
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "1rem" }}>
            ตรวจสอบวันเดินทางสำหรับ Tokyo Subway Ticket บน Klook →
          </KlookLink>
        </section>

        {/* Comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>Tokyo Subway Ticket, Suica หรือ JR TOKYO Wide Pass: ควรซื้อแบบไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            วันที่เที่ยวในโตเกียวด้วยรถไฟใต้ดิน เลือก Tokyo Subway Ticket เพราะ ¥2,000 ใช้ Tokyo Metro และ Toei ได้ 3 วัน ส่วนวันที่นั่งแค่ 2–3 รอบ หรือวันที่เดินทางด้วยสาย Yamanote ของ JR เป็นหลัก Suica หรือ PASMO ดีกว่า <Link href="/th/guides/transport/tokyo-wide-pass" style={linkStyle}>JR TOKYO Wide Pass</Link> ราคา ¥16,000 มีวัตถุประสงค์การใช้งานที่แตกต่างออกไป เหมาะสำหรับการเดินทางไปเที่ยวเมืองอื่นด้วยรถไฟ JR แบบไปเช้าเย็นกลับ เช่น นิกโก้หรือคารุอิซาวะ และใช้กับ Tokyo Metro หรือ Toei ไม่ได้เลย
          </p>
          <Table head={["ตั๋ว", "ราคาผู้ใหญ่", "เส้นทาง", "ระยะเวลาใช้งาน", "ใครซื้อได้", "ซื้อที่ไหน"]}>
            <tr>
              <td colSpan={6} style={{ fontSize: "0.9rem" }}>
                <strong>คำแนะนำ:</strong> Tokyo Metro + Toei 2–3 วัน → Tokyo Subway Ticket, วันที่นั่งแค่ Tokyo Metro → Tokyo Metro 24-hour Ticket, วันที่นั่ง JR เป็นหลักหรือนั่งน้อย → Suica / PASMO, ไปเที่ยวนอกเมืองด้วย JR 2 ครั้งขึ้นไปใน 3 วัน → JR TOKYO Wide Pass
              </td>
            </tr>
            {compareRows.map((row) => (
              <tr key={row.name}>
                <td className={styles.tdProvider}>{row.name}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.lines}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.validity}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} แหล่งข้อมูล (Tokyo Metro): <a href={OFFICIAL} target="_blank" rel="noopener">Tokyo Subway Ticket</a>, <a href={OFFICIAL_1DAY} target="_blank" rel="noopener">Tokyo Metro 24-hour Ticket และ Common One-day Ticket</a>, <a href={OFFICIAL_FARES} target="_blank" rel="noopener">ค่าโดยสารเที่ยวเดียว</a> และ JR East: <a href={JR_WIDE} target="_blank" rel="noopener">JR TOKYO Wide Pass</a> Common One-day Ticket ราคา ¥900 จนถึง 13 มีนาคม 2026 วิธีใช้ Suica และ PASMO สำหรับนักท่องเที่ยวอยู่ใน<Link href="/th/guides/transport/ic-cards-japan">คู่มือบัตร IC ญี่ปุ่น</Link> และการคำนวณความคุ้มของพาส JR อยู่ใน<Link href="/th/guides/transport/tokyo-wide-pass">คู่มือ JR TOKYO Wide Pass</Link>
          </p>
        </section>

        {/* Itinerary length */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตามจำนวนวัน</span>
          <h2 className={styles.sectionTitle}>แผนเที่ยวโตเกียว 2, 3, 4, 5 หรือ 7 วัน ควรใช้ Tokyo Subway Ticket แบบไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เลือกตามจำนวนวันที่นั่งรถไฟใต้ดิน ไม่ใช่ตามจำนวนวันทั้งทริป 48 ชั่วโมงสำหรับเที่ยวในเมือง 2 วัน 72 ชั่วโมงสำหรับ 3 หรือ 4 วัน และ 72 ชั่วโมงร่วมกับบัตร IC เมื่อมีวันไปเที่ยวนอกโตเกียว เพราะพาสใช้ได้เฉพาะเครือข่ายรถไฟใต้ดิน และระยะเวลาใช้งานยังคงนับต่อเนื่องแม้ในวันที่คุณเดินทางออกนอกเมือง
          </p>
          <Table head={["จำนวนวัน", "ตั๋ว", "เหตุผล", "แผนเที่ยวรายวัน"]}>
            <tr>
              <td colSpan={4} style={{ fontSize: "0.9rem" }}>
                <strong>หลักง่าย ๆ:</strong> 2 วัน → 48 ชั่วโมง, 3–4 วัน → 72 ชั่วโมง, 5 วันขึ้นไปที่มีวันเที่ยวนอกเมือง → ตั๋ว 72 ชั่วโมง (หรือ 24 ชั่วโมง) ในวันเที่ยวในเมือง และบัตร IC ในวันที่เหลือ
              </td>
            </tr>
            {tripLengthRows.map((row) => (
              <tr key={row.days}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.days}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                <td style={{ fontSize: "0.88rem" }}>
                  <Link href={row.href}>{row.label}</Link>
                </td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} ราคาตั๋วและหลักเกณฑ์การนับระยะเวลาใช้งานจากการผ่านประตูตรวจตั๋วครั้งแรก อ้างอิงจาก<a href={OFFICIAL} target="_blank" rel="noopener">หน้า Tokyo Subway Ticket อย่างเป็นทางการ</a> แผนเที่ยวรายวันเป็นแผนการเดินทางของเว็บไซต์นี้
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <Link href="/guides/attractions/tokyo-2-day-itinerary">แผนเที่ยวโตเกียว 2 วัน (ภาษาอังกฤษ)</Link> วางเส้นทางด้วยตั๋ว 48 ชั่วโมงใบเดียว และ<Link href="/guides/attractions/tokyo-3-day-itinerary">แผนเที่ยว 3 วัน (ภาษาอังกฤษ)</Link> ใช้ตั๋ว 72 ชั่วโมงใบเดียว <Link href="/guides/attractions/tokyo-4-day-itinerary">แผนเที่ยว 4 วัน (ภาษาอังกฤษ)</Link> เริ่มนับ 72 ชั่วโมงในวันที่ 1 จึงใช้ได้ถึงเช้าวันที่ 4 <Link href="/guides/attractions/tokyo-5-day-itinerary">แผนเที่ยว 5 วัน (ภาษาอังกฤษ)</Link> ใช้พาสเฉพาะวันเที่ยวในเมือง และ<Link href="/guides/attractions/tokyo-7-day-itinerary">แผนเที่ยว 7 วัน (ภาษาอังกฤษ)</Link> ใช้ตั๋ว 24 ชั่วโมงในวันที่นั่งรถไฟใต้ดินมาก เพราะมีวันเที่ยวนอกเมืองคั่นอยู่
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ซื้อที่ไหน</span>
          <h2 className={styles.sectionTitle}>ซื้อ Tokyo Subway Ticket ได้ที่ไหน: สนามบิน, BicCamera หรือจองผ่าน Klook?</h2>
          <p className={styles.bodyText}>
            ซื้อได้ที่เคาน์เตอร์โถงขาเข้านาริตะหรือฮาเนดะ สำนักงานจำหน่ายตั๋วโดยสารประจำและศูนย์บริการนักท่องเที่ยวของ Tokyo Metro, BicCamera 12 สาขา หรือซื้อออนไลน์ก่อนเดินทาง ตามรายชื่อจุดขายของ Tokyo Metro ผู้ซื้อตั๋วในญี่ปุ่นต้องแสดงพาสปอร์ต และหน้าเว็บอย่างเป็นทางการขายออนไลน์ทั้งตั๋วปกติและแบบ QR ที่ส่งไปยังมือถือหลายเครื่องได้
          </p>
          <Table head={["ที่ไหน", "จุดขายตามรายชื่อของ Tokyo Metro"]}>
            <tr>
              <td colSpan={2} style={{ fontSize: "0.9rem" }}>
                <strong>ง่ายที่สุด:</strong> ซื้อออนไลน์ก่อนเดินทาง หรือซื้อที่เคาน์เตอร์โถงขาเข้านาริตะหรือฮาเนดะโดยแสดงพาสปอร์ต
              </td>
            </tr>
            {salesRows.map((row) => (
              <tr key={row.where}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.where}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} จาก<a href={SALES_LIST} target="_blank" rel="noopener">รายชื่อจุดขาย (PDF)</a>ของ Tokyo Metro และ<a href={OFFICIAL} target="_blank" rel="noopener">หน้า Tokyo Subway Ticket</a> เวลาทำการแตกต่างกันตามเคาน์เตอร์ รายชื่อระบุเวลาของเคาน์เตอร์ในสถานีไว้
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            ตั้งแต่ 25 มีนาคม 2026 ตั๋วแบบ QR ใช้ผ่านประตูตรวจตั๋วของ Tokyo Metro และ Toei Subway ได้โดยตรง ซื้อและใช้งานได้ในมือถือเครื่องเดียว ถ้าซื้อผ่าน Klook หน้ารายการของวันที่คุณเลือกจะบอกว่าใช้ QR โค้ดขึ้นรถไฟ หรือต้องนำใบยืนยันการจองไปแลกเป็นตั๋ว และแลกที่ไหน รายชื่อของ Tokyo Metro ยังระบุว่าการแสดง Tokyo Subway Ticket ที่ BicCamera และ Sofmap จะได้ส่วนลดเพิ่มสูงสุด 7% เมื่อซื้อเครื่องใช้ไฟฟ้าแบบปลอดภาษี ยกเว้นสินค้าบางรายการ
          </p>
          <p className={styles.bodyText}>
            หากเดินทางมาด้วยเครื่องบิน พาสนี้ใช้เดินทางจากสนามบินเข้าเมืองไม่ได้ หน้าข้อมูลการเดินทางจากสนามบินของ Tokyo Metro ระบุชุดตั๋วที่รวมการเดินทางจากสนามบินเข้าเมืองไว้ ได้แก่ Keisei Skyliner &amp; Tokyo Subway Ticket และ Limousine &amp; Subway Pass จากนาริตะ และ Limousine &amp; Subway Pass จากฮาเนดะ <Link href="/guides/transport/tokyo-airport-limousine-bus">คู่มือรถบัสลีมูซีนสนามบินโตเกียว (ภาษาอังกฤษ)</Link> มีข้อมูลรถบัสที่รวมอยู่ในชุดตั๋ว ทั้งค่าโดยสารและเวลาเดินทางในแต่ละเส้นทาง <Link href="/guides/transport/skyliner-vs-nex">เปรียบเทียบ Skyliner กับ N&apos;EX (ภาษาอังกฤษ)</Link> ช่วยเลือกรถไฟสนามบินที่เหมาะกับสถานีใกล้โรงแรม และ<Link href="/guides/transport/tokyo-airport-transfer">คู่มือเดินทางจากสนามบินโตเกียว (ภาษาอังกฤษ)</Link> เปรียบเทียบเส้นทางเข้าเมือง
          </p>
          <h3 style={h3Style}>ใครซื้อ Tokyo Subway Ticket ได้บ้าง?</h3>
          <p className={styles.bodyText}>
            นักท่องเที่ยวต่างชาติ และผู้พำนักในญี่ปุ่นที่อาศัยนอกโตเกียว คานากาวะ ไซตามะ ชิบะ อิบารากิ โทจิงิ กุมมะ และยามานาชิ เมื่อนักท่องเที่ยวต่างชาติซื้อในญี่ปุ่น จะมีการตรวจพาสปอร์ตเพื่อยืนยันว่าพำนักระยะสั้น จึงควรนำพาสปอร์ตไปที่เคาน์เตอร์ด้วย
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "1rem" }}>
            จอง Tokyo Subway Ticket บน Klook →
          </KlookLink>
        </section>

        <KlookTourPicks
          heading="สิ่งที่ควรจองสำหรับทริปเดียวกัน"
          intro="สองรายการในโตเกียวที่มักเต็มในวันยอดนิยม คือทัวร์ออกนอกเมือง 1 วัน และทัวร์เดินชิมอาหารตอนเย็นในชินจูกุ ตรวจสอบรายการตามวันที่ของคุณ"
          tours={sameTripTours}
        />

        <BookingEsimCard lead="นั่งรถไฟใต้ดินด้วยตั๋ว QR? เตรียมอินเทอร์เน็ตมือถือก่อนเดินทางถึง" />

        {/* JR */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สิ่งที่ใช้ไม่ได้</span>
          <h2 className={styles.sectionTitle}>Tokyo Subway Ticket ใช้กับรถไฟ JR ได้ไหม?</h2>
          <p className={styles.bodyText}>
            ไม่ได้ ใช้ได้เฉพาะ Tokyo Metro และ Toei Subway ดังนั้น หากนั่งรถไฟ JR รวมถึงสาย Yamanote หรือรถไฟเอกชน ต้องจ่ายค่าโดยสารแยกต่างหาก ข้อจำกัดนี้มีผลมากต่อการเดินทางในโตเกียว สาย Yamanote ที่เชื่อมชิบุยะ ชินจูกุ ชินางาวะ โตเกียว และอุเอโนะเป็นของ JR สายชูโอและสายโซบุก็เป็นของ JR สาย Seibu Ikebukuro ก็เป็นรถไฟเอกชน ซึ่งควรทราบไว้หากคุณมี<Link href="/th/guides/attractions/warner-bros-studio-tour-tokyo-tickets">ตั๋ว Warner Bros. Studio Tour Tokyo</Link> เพราะใช้พาสนั่งรถไฟ Seibu จากอิเคบุคุโระไปโทชิมะเอ็นไม่ได้ แต่ใช้นั่งรถไฟใต้ดินสายโอเอโดะของ Toei จากชินจูกุไปสถานีเดียวกันได้ โทโยสุก็เช่นกัน พาสใช้ไปสถานีโทโยสุบนสายยูราคุโจได้ ซึ่งเดินไป teamLab Planets 10 นาที แต่ใช้กับยูริคาโมเมะไปชินโทโยสุไม่ได้ ดูเส้นทางเดินและราคาตามวันเข้าชมได้ที่<Link href="/th/guides/attractions/teamlab-planets-tickets">คู่มือตั๋ว teamLab Planets</Link>
          </p>
          <p className={styles.bodyText}>
            ถ้านั่งแค่ JR ให้แตะ Suica หรือ PASMO และจ่ายค่าโดยสารเที่ยวเดียว ส่วนจะเลือกบัตรไหนดูได้ที่<Link href="/th/guides/transport/ic-cards-japan">เปรียบเทียบ Suica กับ PASMO</Link> สถานี JR หลายแห่งมีสถานีรถไฟใต้ดินอยู่ใกล้ ๆ จึงควรเช็กเส้นทางรถไฟใต้ดินในแอปแผนที่ก่อนจ่ายค่า JR ถ้าแผนการเดินทางของคุณใช้สาย Yamanote มากกว่ารถไฟใต้ดิน <Link href="/guides/transport/tokyo-transportation">คู่มือการเดินทางในโตเกียว (ภาษาอังกฤษ)</Link> อธิบายว่าเส้นทางของ JR, Tokyo Metro และ Toei ให้บริการพื้นที่ใดบ้างในเมือง
          </p>
        </section>

        {/* Validity */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ระยะเวลาใช้งาน</span>
          <h2 className={styles.sectionTitle}>ตั๋ว 24 ชั่วโมงเริ่มนับตอนซื้อหรือตอนใช้ครั้งแรก?</h2>
          <p className={styles.bodyText}>
            เริ่มนับเมื่อใช้ครั้งแรก เว็บไซต์ทางการระบุว่าระยะเวลาใช้งาน 24, 48 หรือ 72 ชั่วโมงเริ่มนับจากเวลาที่เริ่มใช้ตั๋ว ไม่ใช่ตอนซื้อและไม่ได้นับตามวันในปฏิทิน ตั๋ว 24 ชั่วโมงที่ใช้ครั้งแรกเวลา 15:00 จึงใช้ได้ถึง 15:00 ของวันถัดไป
          </p>
          <p className={styles.bodyText}>
            ตั๋ว 72 ชั่วโมงจึงเหมาะกับทริป 4 วัน 3 คืน ถ้าเริ่มนั่งรถไฟใต้ดินรอบแรกหลังเดินทางถึงเวลา 14:00 ก็ใช้ได้ถึง 14:00 ของวันที่ 4 รวมถึงเช้าวันสุดท้ายด้วย <Link href="/guides/attractions/tokyo-3-day-itinerary">แผนเที่ยวโตเกียว 3 วัน (ภาษาอังกฤษ)</Link> แสดงวิธีจัดวันเที่ยวในเมือง 3 วันเต็ม ส่วน<Link href="/guides/attractions/tokyo-5-day-itinerary">แผนเที่ยว 5 วัน (ภาษาอังกฤษ)</Link> ให้ใช้พาสใน 3 วันที่นั่งรถไฟใต้ดินมากที่สุด และใช้บัตร IC ในวันที่เหลือ ถ้าอยากรู้ว่าจะเที่ยวอะไรในแต่ละวัน ดู<Link href="/guides/attractions/things-to-do-tokyo">สิ่งที่น่าทำในโตเกียว (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* Who for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เลือกแบบไหน</span>
          <h2 className={styles.sectionTitle}>ควรซื้อแบบ 24, 48 หรือ 72 ชั่วโมง?</h2>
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

        {/* How to decide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>จะตัดสินใจอย่างไรว่าควรซื้อตั๋วแบบไหน?</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            ภาพรวมว่าเส้นทางของ Tokyo Metro, Toei และ JR ให้บริการพื้นที่ใดบ้างในเมือง และเมื่อไรบัตร IC คุ้มกว่าพาสทุกแบบ ดูได้ที่<Link href="/guides/transport/tokyo-transportation">ค่าเดินทางในโตเกียว</Link> และ<Link href="/th/guides/transport/ic-cards-japan">คู่มือบัตร IC ญี่ปุ่น (ภาษาอังกฤษ)</Link> ถ้าเดินทางถึงนาริตะหรือฮาเนดะ <Link href="/guides/transport/tokyo-airport-transfer">คู่มือเดินทางจากสนามบินโตเกียว (ภาษาอังกฤษ)</Link> อธิบายเส้นทางเข้าเมือง ซึ่งบางเส้นทางขายรวมกับพาสนี้
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        {/* More questions */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>คำถามเพิ่มเติม</span>
          <h2 className={styles.sectionTitle}>คำถามเพิ่มเติมเกี่ยวกับ Tokyo Subway Ticket</h2>
          {moreQuestions.map((item) => (
            <div key={item.q}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.25rem", marginBottom: "0.4rem" }}>
                {item.q}
              </h3>
              <p className={styles.bodyText}>{item.a}</p>
            </div>
          ))}
        </section>

        <KlookTourPicks
          heading="ชุดตั๋วที่รวมพาสเดียวกัน"
          intro="Klook ขายพาสนี้แบบเดี่ยว และแบบชุดที่รวมตั๋วเดินทางจากสนามบินหรือบัตรเข้าชมจุดชมวิว ถ้าคุณตั้งใจจะซื้อทั้งสองอย่างอยู่แล้ว ชุดตั๋วช่วยให้ชำระเงินครั้งเดียว"
          tours={bundleTours}
        />
        <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.88rem" }}>
          พาสหรือรถบัสนำเที่ยว? ทัวร์ครึ่งวันพร้อมไกด์แพงกว่าพาสรถไฟใต้ดินแบบ 3 วัน แต่ไม่ต้องวางแผนเส้นทางเอง <Link href="/guides/attractions/tokyo-sightseeing-bus-tour" style={linkStyle}>คู่มือรถบัสนำเที่ยวโตเกียว (ภาษาอังกฤษ)</Link> เปรียบเทียบ Hato Bus, Sky Hop Bus และรถไฟใต้ดินทั้งด้านค่าใช้จ่ายและความอิสระ
        </p>

        <Related
          items={[
            { href: "/guides/attractions/tokyo-sightseeing-bus-tour", title: "รถบัสนำเที่ยวโตเกียว 2026: Hop-On Hop-Off และ Hato Bus ราคา (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-2-day-itinerary", title: "แผนเที่ยวโตเกียว 2 วัน (2026): รายวัน และสิ่งที่ควรจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "แผนเที่ยวโตเกียว 5 วัน (2026): รายวัน (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "รถบัสลีมูซีนสนามบินโตเกียว 2026: ค่าโดยสาร เวลา และการจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "แผนเที่ยวโตเกียว 3 วัน (2026): ควรจองอะไร ตามลำดับไหน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "สิ่งที่น่าทำในโตเกียว (2026): ที่ต้องจองล่วงหน้าและที่เข้าได้โดยไม่ต้องจอง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-go-kart", title: "โกคาร์ทโตเกียว 2026: ราคา ใบขับขี่สากล" },
            { href: "/guides/transport/tokyo-transportation", title: "การเดินทางในโตเกียว (2026): รถไฟ รถไฟใต้ดิน และบัตร IC (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-skytree-tickets", title: "ตั๋ว Tokyo Skytree (2026): ราคา และเลือกระดับ 350 ม. หรือ 450 ม." },
            { href: "/th/guides/transport/ic-cards-japan", title: "บัตร Suica PASMO ICOCA TOICA ต่างกันยังไง: บัตร IC ญี่ปุ่น 2026" },
            { href: "/th/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "ตั๋ว Warner Bros. Studio Tour Tokyo 2026: ราคา แพ็กเกจ แฮร์รี่ พอตเตอร์ โตเกียว" },
            { href: "/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว (2026): เลือกทัวร์ไหนดี (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/shibuya-sky-tickets", title: "ตั๋ว Shibuya Sky (2026): ราคา รอบเวลาที่ควรไป และวิธีจอง" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>พาสรถไฟใต้ดิน 3 วัน ¥2,000</h2>
            <p className={styles.ctaBannerDesc}>
              หากระหว่างเที่ยวโตเกียว คุณใช้ Tokyo Metro และ Toei มากกว่าสาย Yamanote ตั๋ว 72 ชั่วโมงคือแบบที่คุ้มค่า ชำระเงินบน Klook ผ่านหน้าภาษาไทยด้วยบัตรที่ออกในต่างประเทศได้
            </p>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              ดู Tokyo Subway Ticket บน Klook →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
