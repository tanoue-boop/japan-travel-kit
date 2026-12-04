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
import NextBookingBlock from "../../../../components/NextBookingBlock";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { fujiDayTour, tokyoDisneyTripPrep, tokyoSightseeingBusTour, type KlookSameDayCard } from "../../../../lib/klook-links";
import { thTokyoDisney } from "../../../../lib/klook-links-th";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { gygTokyoDisneyResort, gygTokyoDisneySea } from "../../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import HotelStayBlock from "../../../../components/HotelStayBlock";

const ROUTE = "/th/guides/attractions/tokyo-disney-tickets";
const TITLE = "ตั๋วดิสนีย์แลนด์โตเกียว 2026-27 ราคาตามวัน";
const DESC =
  "ราคาตั๋วดิสนีย์แลนด์ผู้ใหญ่ ธ.ค. 2026 ¥10,900–¥12,400 และ ม.ค. 2027 ¥8,900–¥11,900";
// 11 Nov 2026 (R08): mirrors the English page's where-to-buy, validity, Premier Access and Happy Entry
// additions — same official FAQ sources and check dates; no figure added beyond the English page.
const LAST_CHECKED_RULES = "2026-11-11";

/*
 * 27 Nov 2026 (R03): mirrors the English page's R03 update. Prices as read on the resort's own
 * calendar (/en/ticket/index/202612/ and /202701/, both parks identical, "As of 11:20 a.m.,
 * November 27, 2026"): December 2026 adult 1-Day Passport 10,900–12,400 (12,400 on 5, 12, 19,
 * 25, 26 Dec; 11,900 on 24 Dec); January 2027 8,900–11,900 (11,900 on 1–3 Jan, 8,900 on 6–8 Jan);
 * calendar shows prices up to 6 Mar 2027; overall 8,900–12,400. Published minimums unchanged.
 * Added: on-sale column, validity table, dated vs open ticket table, sell-out answer, the
 * resort's resale warning (/ticket_info/ticket_resale.html); FAQ cut to the English page's five.
 * No figure beyond the English page.
 */
/*
 * 4 Dec 2026 (R03): mirrors the English page's 4 Dec rewrite. Title/H1/description lead with
 * "ตั๋วดิสนีย์แลนด์โตเกียว 2026-27" and the Dec 2026 / Jan 2027 adult ranges; first paragraph gives
 * the prices and the date rule; question H2s in the English order (price with the date-band
 * table from the official calendar popups for 202612 and 202701, read 4 Dec 2026 10:35 JST —
 * dates flexible — validity — dated vs open — where to buy outside Japan); hotel block moved
 * below the where-to-buy answer; FAQ = the English page's five. No figure beyond the English page.
 */
const LAST_CHECKED_PRICES = "2026-12-04";
const LAST_CHECKED_CHANGES = "2026-12-04";
const PRICE_CHECKED = dateLabel(LAST_CHECKED_PRICES, "th");
const PRICE_MIN = "¥8,900";
const PRICE_MAX = "¥12,400";
const CALENDAR_SPAN = "4 ธันวาคม 2026 ถึง 6 มีนาคม 2027";

/**
 * Date band × ticket, adult / junior (12–17) / child (4–11), both parks the same. First row is
 * the answer. Official calendar popups for 202612 and 202701, read 4 Dec 2026.
 */
const dateBandRows = [
  { dates: "คำตอบ: ทุกวันช่วง 4 ธ.ค. 2026 – 31 ม.ค. 2027", oneDay: "¥8,900–¥12,400 / ¥7,400–¥10,200 / ¥5,300–¥5,900", after3: "¥7,900–¥9,900 / ¥6,600–¥8,200 / ¥4,400–¥4,700", after5: "¥5,400–¥7,600 / ¥4,600–¥6,600 / ¥3,600–¥4,100" },
  { dates: "วันธรรมดาเดือนธันวาคม (4–23 ธ.ค.)", oneDay: "¥10,900 / ¥9,000 / ¥5,600", after3: "—", after5: "¥6,600 / ¥5,700 / ¥3,800" },
  { dates: "วันเสาร์เดือนธันวาคม (5, 12, 19 ธ.ค.)", oneDay: "¥12,400 / ¥10,200 / ¥5,900", after3: "¥9,900 / ¥8,200 / ¥4,700", after5: "—" },
  { dates: "วันอาทิตย์เดือนธันวาคม (6, 13, 20 ธ.ค.)", oneDay: "¥11,900 / ¥9,800 / ¥5,900", after3: "¥9,500 / ¥7,900 / ¥4,700", after5: "—" },
  { dates: "24 ธ.ค. (พฤหัสบดี)", oneDay: "¥11,900 / ¥9,800 / ¥5,900", after3: "—", after5: "¥7,300 / ¥6,300 / ¥4,100" },
  { dates: "25 ธ.ค. (ศุกร์)", oneDay: "¥12,400 / ¥10,200 / ¥5,900", after3: "—", after5: "¥7,600 / ¥6,600 / ¥4,100" },
  { dates: "26 ธ.ค. (เสาร์) / 27 ธ.ค. (อาทิตย์)", oneDay: "ผู้ใหญ่ ¥12,400 / ¥11,900 (เยาวชน ¥10,200 / ¥9,800 เด็ก ¥5,900)", after3: "ผู้ใหญ่ ¥9,900 / ¥9,500", after5: "—" },
  { dates: "28–31 ธ.ค.", oneDay: "¥11,900 / ¥9,800 / ¥5,900", after3: "—", after5: "¥7,300 / ¥6,300 / ¥4,100" },
  { dates: "1–3 ม.ค. 2027 (ปีใหม่)", oneDay: "¥11,900 / ¥9,800 / ¥5,900", after3: "¥9,500 / ¥7,900 / ¥4,700", after5: "—" },
  { dates: "4–5 ม.ค.", oneDay: "¥9,900 / ¥8,200 / ¥5,600", after3: "—", after5: "¥6,000 / ¥5,200 / ¥3,800" },
  { dates: "6–8 ม.ค. (ถูกที่สุดของช่วงนี้)", oneDay: "¥8,900 / ¥7,400 / ¥5,300", after3: "—", after5: "¥5,400 / ¥4,600 / ¥3,600" },
  { dates: "เสาร์–อาทิตย์เดือนมกราคม (9–10, 16–17, 23–24, 30–31 ม.ค.)", oneDay: "¥10,900 / ¥9,000 / ¥5,600", after3: "¥8,700 / ¥7,200 / ¥4,400", after5: "—" },
  { dates: "11 ม.ค. (วันบรรลุนิติภาวะ วันหยุดราชการญี่ปุ่น)", oneDay: "¥9,900 / ¥8,200 / ¥5,600", after3: "¥7,900 / ¥6,600 / ¥4,400", after5: "—" },
  { dates: "วันธรรมดาเดือนมกราคม (12–29 ม.ค.)", oneDay: "¥9,900 / ¥8,200 / ¥5,600", after3: "—", after5: "¥6,000 / ¥5,200 / ¥3,800" },
  { dates: "1 ก.พ. – 6 มี.ค. 2027 (ทยอยเปิดขายทีละวันตั้งแต่ 4 ก.พ.)", oneDay: "ผู้ใหญ่ ¥9,900 วันธรรมดา ¥10,900 เสาร์–อาทิตย์", after3: "แสดงเมื่อวันนั้นเปิดขาย", after5: "แสดงเมื่อวันนั้นเปิดขาย" },
];

/** Date changes — first row is the answer. /en/ticket/change/howto.html, read 4 Dec 2026. */
const changeRows = [
  {
    q: "เปลี่ยนวันได้ไหม?",
    a: "ได้ สำหรับบัตรที่ซื้อบนเว็บไซต์หรือแอปทางการ: เปลี่ยนออนไลน์ ไม่มีค่าธรรมเนียม ภายในอายุบัตร — แม้วันเข้าชมเดิมจะผ่านไปแล้วก็ตาม แต่ขอคืนเงินไม่ได้",
  },
  {
    q: "บัตรมีอายุนานแค่ไหน?",
    a: "เว็บไซต์หรือแอปทางการ: ถึงวันเดียวกันของหนึ่งปีหลังวันซื้อ (ไม่ใช่หลังวันเข้าชม) เอเจนซีท่องเที่ยว ร้านสะดวกซื้อ หรือเอเจนซีท่องเที่ยวออนไลน์นอกญี่ปุ่น: ถึงวันเดียวกันของหนึ่งเดือนหลังวันเข้าชม",
  },
  {
    q: "สิ่งที่เปลี่ยนได้",
    a: "วันเข้าชม และช่วงอายุ (เช่น จากเด็กเป็นเยาวชน) ทีละอย่าง",
  },
  {
    q: "สิ่งที่เปลี่ยนไม่ได้",
    a: "สวน (จากโตเกียวดิสนีย์แลนด์เป็นโตเกียวดิสนีย์ซีหรือกลับกัน) ประเภทบัตร และวันหมดอายุ และเลือกวันที่ขายหมดแล้วไม่ได้",
  },
  {
    q: "ราคาเป็นอย่างไร",
    a: "บัตรใบใหม่คิดเงินเต็มราคา และบัตรใบเดิมได้คืนเงินเต็มจำนวน ส่วนต่างของวันที่ถูกกว่าหรือแพงกว่าจึงจัดการให้อัตโนมัติ",
  },
  {
    q: "ยกเลิกและคืนเงิน",
    a: "ทำไม่ได้ด้วยเหตุผลส่วนตัว บัตรที่ซื้อจากช่องทางอื่นต้องเปลี่ยนผ่านผู้ขายที่ออกบัตร ไม่ใช่ระบบออนไลน์ของรีสอร์ท",
  },
];

// Mirrors the English page (/guides/attractions/tokyo-disney-tickets) block by block as of
// 2026-11-01: same sections, tables, Klook and GetYourGuide CTAs. Every rule and figure is
// the English page's (Tokyo Disney Resort's own, read 28 Oct 2026); no figure is added.
const CHECKED = dateLabel("2026-10-28", "th");
const GYG_SLUG = "th-tokyo-disney-tickets";

/**
 * Ticket type × age band. First row is the answer. Adult 1-Day Passport is the range on the
 * official calendar; every other figure is the resort's published minimum ("from").
 */
const SALE_RULE = "ล่วงหน้า 2 เดือน ทุกวัน 14:00 เวลาญี่ปุ่น";
const NOT_SOLD = "ไม่มีขาย";
const priceRows = [
  { ticket: "1-Day Passport (เต็มวัน ตั้งแต่เปิดสวน) — บัตรแบบปกติ", adult: `${PRICE_MIN}–${PRICE_MAX}`, junior: priceLabel("From ¥7,400", "th"), child: priceLabel("From ¥5,300", "th"), sale: SALE_RULE },
  { ticket: "1-Day Passport วันในเดือนธันวาคม 2026", adult: "¥10,900–¥12,400", junior: "¥9,000–¥10,200", child: "¥5,600–¥5,900", sale: "เปิดขายแล้ว" },
  { ticket: "1-Day Passport วันในเดือนมกราคม 2027", adult: "¥8,900–¥11,900", junior: "¥7,400–¥9,800", child: "¥5,300–¥5,900", sale: "เปิดขายแล้ว" },
  { ticket: "After 3 Passport (ระบุวันและเวลา วันหยุด ตั้งแต่ 15:00)", adult: priceLabel("From ¥7,900", "th"), junior: priceLabel("From ¥6,600", "th"), child: priceLabel("From ¥4,400", "th"), sale: SALE_RULE },
  { ticket: "After 5 Passport (ระบุวันและเวลา วันธรรมดา ตั้งแต่ 17:00)", adult: priceLabel("From ¥5,400", "th"), junior: priceLabel("From ¥4,600", "th"), child: priceLabel("From ¥3,600", "th"), sale: SALE_RULE },
  { ticket: "1-Day Passport for Guests with Disabilities", adult: priceLabel("From ¥7,100", "th"), junior: priceLabel("From ¥5,900", "th"), child: priceLabel("From ¥4,200", "th"), sale: SALE_RULE },
  { ticket: "Campus Day Passport (ช่วงเวลาจำกัด สำหรับนักเรียนนักศึกษา)", adult: priceLabel("From ¥7,900", "th"), junior: priceLabel("From ¥6,600", "th"), child: "—", sale: "เฉพาะช่วงเวลาจำกัด" },
  { ticket: "บัตร 2 วันหรือหลายวัน", adult: NOT_SOLD, junior: NOT_SOLD, child: NOT_SOLD, sale: "—" },
  { ticket: "อายุ 3 ปีลงไป", adult: "—", junior: "—", child: priceLabel("Free", "th"), sale: "ไม่ต้องใช้บัตร" },
];

/** Validity by where you buy — first row is the answer. faq-en answer/680ba03d01fdf7431bafb1d5, read 27 Nov 2026. */
const validityRows = [
  { where: "เว็บไซต์หรือแอปทางการ (บัตรส่วนใหญ่)", until: "วันเดียวกันของหนึ่งปีหลังวันซื้อ — ไม่ใช่หนึ่งปีหลังวันเข้าชม" },
  { where: "เว็บไซต์ทางการ: บัตรราคาพิเศษช่วงเวลาจำกัด", until: "อายุบัตรสั้นกว่า กำหนดเป็นรายบัตร" },
  { where: "เอเจนซีท่องเที่ยวหรือร้านสะดวกซื้อในญี่ปุ่น หรือเอเจนซีท่องเที่ยวออนไลน์นอกญี่ปุ่น (เช่น Klook)", until: "วันเดียวกันของหนึ่งเดือนหลังวันเข้าชม" },
  { where: "บัตรขนาดนามบัตร (เช่น Sponsor Passport หรือ Shareholders' Passport)", until: "วันหมดอายุที่พิมพ์บนบัตร" },
];

/** Dated vs open ticket — first row is the answer. /en/ticket/change/admission.html, read 27 Nov 2026. */
const openRows = [
  {
    q: "คำแนะนำสำหรับนักท่องเที่ยว: บัตรระบุวัน",
    dated: "วันและสวนถูกกำหนดตอนซื้อ จึงได้สิทธิ์เข้าสวนทันทีที่ชำระเงิน เป็นบัตรที่เว็บไซต์ทางการขาย (1-Day, After 3, After 5) และเป็น 1-Day Passport ที่ Klook ขาย",
    open: "—",
  },
  {
    q: "คืออะไร",
    dated: "1-Day Passport, After 3 หรือ After 5 Passport สำหรับหนึ่งสวนในหนึ่งวัน",
    open: "บัตรเข้าสวนที่ไม่ได้ระบุวันหรือสวน เช่น Sponsor Passport หรือ Shareholders' Passport",
  },
  {
    q: "ก่อนไป",
    dated: "ไม่ต้องทำอะไรเพิ่ม — สแกน QR ที่ประตู",
    open: "ต้องจองวันและสวนในแอปหรือบนเว็บไซต์ทางการก่อนวันเข้าชม",
  },
  {
    q: "กำหนดวันได้เมื่อไร",
    dated: "ตอนซื้อ ตั้งแต่ล่วงหน้า 2 เดือน เวลา 14:00 เวลาญี่ปุ่น",
    open: "จองได้ตั้งแต่ล่วงหน้า 2 เดือน เวลา 14:00 เวลาญี่ปุ่น (Sponsor Passport: 3 เดือน)",
  },
  {
    q: "ความเสี่ยง",
    dated: "วันที่ต้องการอาจขายหมดก่อนที่คุณจะซื้อ",
    open: "การจองอาจเต็มโควตาของวันนั้น บัตรจึงอาจใช้เข้าสวนในวันที่ต้องการไม่ได้",
  },
];

/** Which passports exist, and when each one lets you through the gate. */
const ticketRows = [
  {
    ticket: "1-Day Passport",
    entry: "ตั้งแต่เวลาเปิดสวน",
    dates: "ทุกวัน",
    note: "หนึ่งสวน หนึ่งวัน โดยวันที่และสวนจะถูกกำหนดตอนซื้อ เป็นบัตรแบบปกติ",
  },
  {
    ticket: "After 3 Passport (เฉพาะวันหยุด)",
    entry: "ตั้งแต่ 15:00",
    dates: "วันหยุด",
    note: "เข้าสวนสนุกได้หนึ่งแห่งในช่วงเย็นในราคาที่ถูกกว่า เฉพาะวันที่มีขาย",
  },
  {
    ticket: "After 5 Passport (เฉพาะวันธรรมดา)",
    entry: "ตั้งแต่ 17:00",
    dates: "วันธรรมดา",
    note: "เข้าได้สั้นที่สุดและถูกที่สุด สำหรับการไปช่วงเย็นวันธรรมดา",
  },
  {
    ticket: "1-Day Park Hopper (ช่วงเวลาจำกัด)",
    entry: "—",
    dates: "ปัจจุบันไม่มีขาย",
    note: "FAQ ของรีสอร์ทระบุว่าตอนนี้ไม่ได้ขาย ถ้าอยากไปทั้งสองสวนในทริปเดียว ต้องซื้อบัตรแยกของแต่ละสวน",
  },
  {
    ticket: "บัตรหลายวัน (Multi-day)",
    entry: "—",
    dates: "ไม่มีขาย",
    note: "FAQ เรื่องประเภทบัตรระบุว่าไม่มีการขายพาสปอร์ตที่ใช้ได้ตั้งแต่สองวันติดต่อกันขึ้นไป",
  },
];

/** Operating hours — set per date, not a standing figure. */
const hoursRows = [
  {
    what: "เวลาเปิดและปิด",
    detail:
      "กำหนดเป็นรายวัน รีสอร์ทประกาศไว้ในปฏิทินเวลาทำการของตัวเอง ไม่ได้มีเวลาทำการตายตัว และหน้าจอซื้อบัตรก็แสดงเวลาทำการของวันที่คุณเลือก",
  },
  {
    what: "ประกาศเวลาทำการล่วงหน้านานแค่ไหน",
    detail: "ประมาณห้าเดือน FAQ ระบุว่าเวลาทำการจะประกาศบนเว็บไซต์ทางการล่วงหน้าราวห้าเดือน",
  },
  {
    what: "เรื่องนี้มีผลกับบัตรอย่างไร",
    detail:
      "บัตรสำหรับวันที่ต้องการเปิดขายล่วงหน้าประมาณสองเดือน ซึ่งตอนนั้นเวลาทำการของวันนั้นประกาศมาหลายเดือนแล้ว จึงควรเช็กปฏิทินก่อนซื้อ ไม่ใช่หลังซื้อ After 5 Passport ในวันที่ปิด 20:00 คือการเที่ยวสามชั่วโมง",
  },
  {
    what: "เข้าก่อนเวลา (Happy Entry)",
    detail:
      "เฉพาะแขกที่พักโรงแรมดิสนีย์ โตเกียวดิสนีย์แลนด์เริ่มให้เข้าก่อนแขกทั่วไป 15 นาที ส่วนโตเกียวดิสนีย์ซีเฉพาะแขกของ Fantasy Springs Hotel และ MiraCosta เข้าก่อน 5 ถึง 15 นาที ใช้ได้ทุกวันระหว่างเข้าพักรวมวันเช็กเอาต์ แต่ไม่รวมวันเช็กอิน และต้องมีบัตรเข้าสวนพร้อม Special Entrance Pass คนละใบ",
  },
];

/** Where to buy — first row is the recommendation. Validity from the resort's FAQ. */
const sellerRows = [
  {
    where: "แนะนำ: เว็บไซต์หรือแอปทางการ (tokyodisneyresort.jp)",
    best: "ผู้ที่ชำระเงินด้วยบัตรผ่านเว็บไซต์ทางการได้",
    validity: "วันเดียวกันของหนึ่งปีหลังวันซื้อ",
    note: "เปลี่ยนวันและช่วงอายุออนไลน์ได้ ไม่มีค่าธรรมเนียม ไม่จำกัดครั้งภายในอายุบัตร — แต่ละครั้งคิดตามราคาของวันใหม่",
  },
  {
    where: "เอเจนซีท่องเที่ยวออนไลน์ต่างประเทศที่ได้รับอนุญาต (เช่น Klook)",
    best: "คนที่เว็บไซต์ทางการปฏิเสธบัตรต่างประเทศ",
    validity: "วันเดียวกันของหนึ่งเดือนหลังวันเข้าชม",
    note: "รับบัตรต่างประเทศ หน้าชำระเงินภาษาไทย ควรเช็กอีกครั้งเมื่อวันนั้นขึ้นว่าขายหมดบนเว็บไซต์ทางการ และอายุบัตรสั้นกว่า",
  },
  {
    where: "เอเจนซีท่องเที่ยวและร้านสะดวกซื้อในญี่ปุ่น",
    best: "ผู้พำนักในญี่ปุ่นและนักท่องเที่ยวที่อยู่ญี่ปุ่นแล้ว",
    validity: "วันเดียวกันของหนึ่งเดือนหลังวันเข้าชม",
    note: "จำหน่ายเป็นใบยืนยันการจอง (reservation voucher) หากไม่ได้เข้าชมตามวันที่กำหนด ให้ติดต่อจุดที่ออกบัตรก่อนบัตรหมดอายุ",
  },
  {
    where: "หน้าทางเข้าสวน",
    best: "ไม่มี — ไม่ขาย",
    validity: "—",
    note: "โตเกียวดิสนีย์แลนด์และโตเกียวดิสนีย์ซีไม่ขายบัตรเข้าสวนหน้างาน มีเพียงแขกโรงแรมดิสนีย์ที่ซื้อบัตรวันเดียวกันที่โรงแรมได้",
  },
];

/** In-park app services — first row is the recommendation. */
const accessRows = [
  {
    service: "คำแนะนำ: Standby Pass และ Entry Request (ฟรี)",
    cost: "ฟรี",
    what: "Standby Pass ให้เวลากลับมาสำหรับจุดที่ต้องใช้ ส่วน Entry Request ลองได้วันละครั้งต่อจุดสำหรับพาเหรด โชว์ และการพบตัวละครที่กำหนด ใช้สองอย่างนี้ก่อนจ่ายเงินเพิ่ม",
  },
  {
    service: "Disney Premier Access",
    cost: "เสียเงิน คิดต่อครั้ง แยกจากบัตรเข้าสวน",
    what: "จองช่วงเวลาเล่นเครื่องเล่นที่กำหนด (รอสั้นลง) หรือจองที่ชมพาเหรดและโชว์ที่กำหนด ซื้อในแอปทางการหลังเข้าสวนแล้ว มีจำนวนจำกัดและอาจขายหมด",
  },
  {
    service: "ต่อแถวปกติ",
    cost: "รวมในบัตร",
    what: "เครื่องเล่นทุกอย่างยังเล่นได้ด้วยการต่อแถว",
  },
  {
    service: "40th Anniversary Priority Pass",
    cost: "—",
    what: "บัตรฟรีนี้สิ้นสุดเมื่อ 31 สิงหาคม 2026",
  },
];

/** The buying window, the sell-outs and what you can and cannot undo. */
const buyingRows = [
  {
    q: "วันของฉันเปิดขายเมื่อไร?",
    a: "บัตรของวันเดียวกันในอีกสองเดือนข้างหน้าเปิดขายทุกวันตั้งแต่ 14:00 เวลาญี่ปุ่น ดังนั้นวันเข้าชม 1 มีนาคมจะเปิดขาย 14:00 ของวันที่ 1 มกราคม ถ้าเดือนนั้นไม่มีวันที่ตรงกัน จะเริ่มขาย 14:00 ของวันที่ 1 เดือนถัดไป",
  },
  {
    q: "ซื้อได้ครั้งละกี่ใบ?",
    a: "สูงสุดสิบใบต่อหนึ่งคำสั่งซื้อ และการขายของวันใดวันหนึ่งอาจหยุดโดยไม่แจ้งล่วงหน้าเมื่อถึงจำนวนของวันนั้นแล้ว",
  },
  {
    q: "มีบัตรขายหน้าทางเข้าไหม?",
    a: "ไม่มี FAQ ระบุชัดว่าไม่มีการขายบัตรเข้าสวนที่โตเกียวดิสนีย์แลนด์และโตเกียวดิสนีย์ซี การซื้อในวันเข้าชมทำได้เฉพาะบนเว็บไซต์หรือแอปทางการระหว่างที่ยังมีโควตาเหลือ และถ้าบัตรขายหมด คุณจะเข้าสวนไม่ได้",
  },
  {
    q: "มีข้อยกเว้นไหม?",
    a: "แขกที่พักโรงแรมดิสนีย์ซื้อบัตรวันเดียวกันได้ที่โรงแรม นอกจากนั้นเว็บไซต์และแอปคือช่องทางเดียวสำหรับบัตรวันเดียวกัน ส่วนบัตรที่ซื้อล่วงหน้ามีขายผ่านบริษัททัวร์และร้านสะดวกซื้อบางแห่งด้วย",
  },
  {
    q: "ยกเลิกเพื่อขอเงินคืนได้ไหม?",
    a: "ไม่ได้ การยกเลิกและคืนเงินด้วยเหตุผลส่วนตัวทำไม่ได้ และ FAQ ที่พูดถึงสภาพอากาศเลวร้าย แผ่นดินไหว หรือเหตุผลอื่นที่ทำให้ไปในวันที่กำหนดไม่ได้ ก็ชี้ไปที่กฎเดียวกัน",
  },
  {
    q: "เปลี่ยนวันแทนได้ไหม?",
    a: "ได้ นี่คือสิ่งเดียวที่ปรับเปลี่ยนได้ บัตรออนไลน์เปลี่ยนวันได้ภายในระยะเวลาที่บัตรมีผล ทั้งก่อนหรือหลังวันเข้าชมที่กำหนด โดยไม่จำกัดจำนวนครั้ง และแต่ละครั้งจะคิดตามราคาของวันใหม่ การเปลี่ยนทำบนเว็บไซต์หรือในแอป ไม่ใช่ที่สวน",
  },
  {
    q: "วันของฉันขายหมดแล้ว — จบแค่นั้นเลยไหม?",
    a: "ไม่เสมอไป FAQ ระบุว่าบัตรประเภทที่ขายหมดอาจกลับมาขายอีกโดยไม่แจ้งล่วงหน้า และเมื่อแขกคนอื่นย้ายบัตรไปวันอื่น ที่ว่างที่เกิดขึ้นจะกลับเข้าโควตาและขายออนไลน์อีกครั้ง การกลับมาเช็กซ้ำจึงได้ผลมากกว่าที่คิด",
  },
];

const parkRows = [
  {
    park: "โตเกียวดิสนีย์แลนด์",
    style: "สวนปราสาทดิสนีย์แบบคลาสสิก: ขบวนพาเหรด พลุ เครื่องเล่นสำหรับครอบครัว",
    suits: "มาครั้งแรก ครอบครัวที่มีเด็กเล็ก แฟนดิสนีย์สายคลาสสิก",
    note: "รูปแบบพื้นที่จะคุ้นเคยถ้าเคยไปสวนดิสนีย์ที่อื่นมาแล้ว",
  },
  {
    park: "โตเกียวดิสนีย์ซี",
    style: "สวนธีมการเดินเรือและน้ำ มีเอกลักษณ์เฉพาะโตเกียวกว่า บรรยากาศเหมาะกับผู้ใหญ่มากกว่า และมีเครื่องดื่มแอลกอฮอล์",
    suits: "ผู้ใหญ่ คู่รัก คนที่กลับมาอีกครั้งและอยากได้อะไรที่ต่างออกไป",
    note: "ฉลองครบรอบ 25 ปี (เมษายน 2026 – มีนาคม 2027)",
  },
];

const whoFor = [
  {
    title: "เลือกโตเกียวดิสนีย์แลนด์ ถ้า…",
    desc: "คุณมากับเด็กเล็ก หรือนี่เป็นสวนดิสนีย์แห่งแรกของคุณ ผังเป็นสวนปราสาทแบบคลาสสิก มีขบวนพาเหรดกลางวัน และเน้นเครื่องเล่นที่เหมาะกับครอบครัว เที่ยวได้สบาย ๆ ในบรรยากาศดิสนีย์ที่คุ้นเคย",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21V11l4-3 5 4 5-4 4 3v10z" />
        <path d="M12 21v-5" />
        <path d="M7 11V6l2-2 2 2v2" />
      </svg>
    ),
  },
  {
    title: "เลือกโตเกียวดิสนีย์ซี ถ้า…",
    desc: "คุณอยากได้สิ่งที่หาไม่ได้ในดิสนีย์รีสอร์ทอื่น และคุณเป็นผู้ใหญ่หรือเดินทางโดยไม่มีเด็กเล็ก ดิสนีย์ซีมีบรรยากาศเหมาะกับผู้ใหญ่มากกว่า ท่าเรือตามธีมมีเฉพาะที่โตเกียว และต่างจากดิสนีย์แลนด์ตรงที่มีเครื่องดื่มแอลกอฮอล์",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h20" />
        <path d="M5 12V7a7 7 0 0 1 14 0v5" />
        <path d="M4 16c2 1.5 4-1.5 8 0s6-1.5 8 0" />
      </svg>
    ),
  },
  {
    title: "ไปปี 2026? อย่าลืมเรื่องครบรอบ",
    desc: "โตเกียวดิสนีย์ซีฉลองครบรอบ 25 ปีตั้งแต่เมษายน 2026 ถึงมีนาคม 2027 ช่วงครบรอบทำให้วันยอดนิยมคนเยอะขึ้น และด้วยราคาที่เปลี่ยนตามวัน วันเหล่านั้นก็เป็นวันที่แพงด้วย จึงควรจองทันทีที่บัตรสำหรับวันที่ต้องการเปิดขาย ล่วงหน้าสองเดือน",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l2.4 5.4 5.6.5-4.2 3.8 1.3 5.7L12 14.8 6.9 17.4l1.3-5.7L4 7.9l5.6-.5z" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "กำหนดวันและสวนให้ได้ก่อนอย่างอื่น",
    desc: "ทุกบัตรของโตเกียวดิสนีย์ระบุวันและสวน และ 1-Day Park Hopper ที่เคยให้เที่ยวได้ทั้งสองสวนในวันเดียวก็ไม่มีขายในตอนนี้ สองสวนจึงหมายถึงบัตรสองใบในสองวัน",
  },
  {
    title: "เช็กเวลาทำการของวันนั้นในปฏิทินเวลาทำการ",
    desc: "เวลาทำการกำหนดเป็นรายวันและประกาศล่วงหน้าประมาณห้าเดือน ซึ่งเป็นตัวตัดสินว่า After 5 Passport จะได้เที่ยวทั้งช่วงเย็นหรือแค่นิดเดียว และพลุจะอยู่ในช่วงที่คุณอยู่ในสวนหรือไม่",
  },
  {
    title: "เตรียมพร้อมซื้อบัตรเมื่อเปิดขายเวลา 14:00 น. ตามเวลาญี่ปุ่น ล่วงหน้าสองเดือน",
    desc: "นั่นคือเวลาที่บัตรสำหรับวันที่ต้องการเปิดขาย ใส่ไว้ในปฏิทินตามเวลาไทย — 14:00 ที่โตเกียวคือ 12:00 ที่กรุงเทพฯ — เพราะโควตาของแต่ละวันมีจำกัด และการขายอาจหยุดโดยไม่แจ้งล่วงหน้า",
  },
  {
    title: "ใช้ Klook ถ้าบัตรต่างประเทศเป็นปัญหา",
    desc: "เว็บไซต์ทางการของโตเกียวดิสนีย์รีสอร์ทปฏิเสธหรือบล็อกบัตรเครดิตที่ออกนอกญี่ปุ่นบ่อยครั้ง Klook เป็นผู้ขายที่ได้รับอนุญาตอย่างเป็นทางการ รับบัตรต่างประเทศ และหน้าชำระเงินเป็นภาษาไทย นักท่องเที่ยวต่างชาติจำนวนมากจึงใช้ช่องทางนี้",
  },
  {
    title: "ลงทะเบียน QR Code ของตั๋วอิเล็กทรอนิกส์ในแอปทางการ",
    desc: "หลังซื้อคุณจะได้ QR code ของตั๋วอิเล็กทรอนิกส์ ซึ่งลงทะเบียนในแอปทางการของโตเกียวดิสนีย์รีสอร์ทได้ แอปนี้ยังเป็นที่จัดการฟีเจอร์ในสวนในวันนั้นด้วย ตั้งค่าให้เรียบร้อยก่อนไปถึง",
  },
];

/* R03 (27 Nov, 4 Dec 2026): the English page's five questions, in Thai, in the H2 order. */
const faqItems: FaqItem[] = [
  {
    q: "ตั๋วดิสนีย์แลนด์โตเกียวเดือนธันวาคม 2026 และมกราคม 2027 ราคาเท่าไร?",
    a: `1-Day Passport ผู้ใหญ่ราคา ¥10,900 ถึง ¥12,400 ในเดือนธันวาคม 2026 และ ¥8,900 ถึง ¥11,900 ในเดือนมกราคม 2027 ตามปฏิทินทางการของโตเกียวดิสนีย์รีสอร์ท และโตเกียวดิสนีย์ซีราคาเท่ากัน ¥12,400 ตรงกับวันเสาร์ในเดือนธันวาคมและวันที่ 25–26 ธันวาคม ส่วน ¥8,900 ตรงกับวันที่ 6–8 มกราคม ตลอดสองเดือนนี้เยาวชน (12–17 ปี) จ่าย ¥7,400 ถึง ¥10,200 เด็ก (4–11 ปี) ¥5,300 ถึง ¥5,900 และอายุ 3 ปีลงไปเข้าฟรี ตรวจสอบล่าสุด: ${LAST_CHECKED_PRICES}`,
  },
  {
    q: "ตั๋วดิสนีย์แลนด์โตเกียวเปลี่ยนวันได้ไหม?",
    a: `ได้บางส่วน บัตรโตเกียวดิสนีย์แลนด์และโตเกียวดิสนีย์ซีทุกใบระบุหนึ่งสวนและหนึ่งวัน และราคาคือราคาของวันนั้น บัตรที่ซื้อบนเว็บไซต์หรือแอปทางการเปลี่ยนวันออนไลน์ได้โดยไม่มีค่าธรรมเนียมภายในอายุบัตร แต่เปลี่ยนสวนและประเภทบัตรไม่ได้ เลือกวันที่ขายหมดไม่ได้ และคืนเงินด้วยเหตุผลส่วนตัวไม่ได้ บัตรที่ซื้อจาก Klook หรือผู้ขายรายอื่นต้องเปลี่ยนผ่านผู้ขายรายนั้น ตรวจสอบล่าสุด: ${LAST_CHECKED_CHANGES}`,
  },
  {
    q: "ตั๋วดิสนีย์แลนด์โตเกียวมีอายุนานแค่ไหน?",
    a: `บัตรที่ซื้อบนเว็บไซต์หรือแอปทางการใช้ได้ถึงวันเดียวกันของหนึ่งปีหลังวันซื้อ ไม่ใช่หนึ่งปีหลังวันเข้าชม บัตรที่ซื้อจากเอเจนซีท่องเที่ยวหรือร้านสะดวกซื้อในญี่ปุ่น หรือจากเอเจนซีท่องเที่ยวออนไลน์นอกญี่ปุ่นอย่าง Klook ใช้ได้ถึงวันเดียวกันของหนึ่งเดือนหลังวันเข้าชม บัตรที่หมดอายุแล้วใช้ไม่ได้ ตรวจสอบล่าสุด: ${LAST_CHECKED_CHANGES}`,
  },
  {
    q: "บัตรระบุวันหรือบัตรไม่ระบุวัน ควรเลือกแบบไหน?",
    a: `เลือกบัตรระบุวัน 1-Day, After 3 หรือ After 5 Passport แบบระบุวันกำหนดสวนและวันตอนชำระเงิน ซึ่งเป็นสิ่งที่รับประกันการเข้าสวน ส่วนบัตรไม่ระบุวัน (บัตรเข้าสวนที่ไม่ได้ระบุวันหรือสวน เช่น Sponsor Passport หรือ Shareholders' Passport) ยังต้องจองวันและสวนในแอปหรือบนเว็บไซต์ทางการก่อนวันเข้าชม โดยจองได้ตั้งแต่ล่วงหน้าสองเดือนเวลา 14:00 เวลาญี่ปุ่น (Sponsor Passport ล่วงหน้าสามเดือน) และการจองอาจเต็มโควตาของวันนั้น ตรวจสอบล่าสุด: ${LAST_CHECKED_CHANGES}`,
  },
  {
    q: "ซื้อตั๋วดิสนีย์แลนด์โตเกียวของแท้จากนอกญี่ปุ่นได้ที่ไหน (ผู้ขายที่ได้รับอนุญาต)?",
    a: `ซื้อได้บนเว็บไซต์หรือแอปทางการ หรือจากเอเจนซีท่องเที่ยวออนไลน์ที่ได้รับอนุญาตอย่าง Klook FAQ ของโตเกียวดิสนีย์รีสอร์ทระบุเอเจนซีท่องเที่ยวออนไลน์นอกญี่ปุ่นเป็นช่องทางหนึ่งในการซื้อบัตรเข้าสวน ส่วนคำเตือนของรีสอร์ทพูดถึงบัตรจากผู้ขายที่ไม่เป็นทางการ ร้านขายต่อออนไลน์ การประมูล และนายหน้าขายตั๋ว ซึ่งอาจถูกยกเลิกโดยไม่มีการคืนเงิน Klook ขาย 1-Day Passport แบบระบุวันและรับบัตรต่างประเทศ ข้อแลกเปลี่ยนคืออายุบัตรถึงหนึ่งเดือนหลังวันเข้าชม และการเปลี่ยนวันทำผ่าน Klook ไม่ใช่ระบบออนไลน์ของรีสอร์ท ตรวจสอบล่าสุด: ${LAST_CHECKED_CHANGES}`,
  },
];

/** The English page's tokyoDisneyTripPrep, in Thai, on Klook's th path. */
const TH_TRIP_PREP_COPY = [
  {
    label: "โรงแรมรอบไมฮามะ",
    ctaLabel: "ดูโรงแรมไมฮามะบน Klook →",
    why: "สถานีที่สองสวนใช้ร่วมกัน มาจากสถานีโตเกียวด้วยสาย JR Keiyo ราว 15 ถึง 20 นาที และเป็นจุดเริ่มของโมโนเรล Disney Resort Line ซึ่งทำให้การเข้าสวนแต่เช้าหรือดูพาเหรดรอบดึกเป็นไปได้จริง",
  },
  {
    label: "โรงแรมในอุรายาสุ / ชินอุรายาสุ",
    ctaLabel: "ดูโรงแรมอุรายาสุบน Klook →",
    why: "ห่างออกไปอีกหนึ่งสถานีและโดยทั่วไปถูกกว่าห้องพักฝั่งรีสอร์ท โรงแรมหลายแห่งในย่านนี้มีรถรับส่งฟรีไปถึงประตู สิ่งที่แลกมาคือต้องดูตารางรถรับส่งแทนโมโนเรล",
  },
  {
    label: "รถบัสลีมูซีนสนามบินฮาเนดะ",
    ctaLabel: "ดูรถบัสจากฮาเนดะ →",
    why: "รายการฮาเนดะระบุโตเกียวดิสนีย์รีสอร์ทเป็นหนึ่งในจุดหมาย จึงเป็นเส้นทางจากสนามบินที่ไปจบที่รีสอร์ท ไม่ใช่สถานีในเมืองที่ต้องลากกระเป๋าออกไปต่ออีกรอบ",
  },
  {
    label: "รถบัสลีมูซีนสนามบินนาริตะ",
    ctaLabel: "ดูรถบัสลีมูซีน →",
    why: "ถ้าบินเข้านาริตะ ผู้ให้บริการ Airport Limousine รายเดียวกันวิ่งไปยังโรงแรมและสถานีในใจกลางโตเกียวพร้อมรับกระเป๋าโหลด เช็กรายชื่อป้ายของวันที่คุณเดินทางก่อนจอง เพราะจุดหมายต่างกันไปตามเส้นทาง",
  },
  {
    label: "Klook Japan eSIM",
    ctaLabel: "ดูตัวเลือก eSIM บน Klook →",
    why: "พาสปอร์ตของคุณคือ QR code ที่ลงทะเบียนไว้ในแอปทางการของโตเกียวดิสนีย์รีสอร์ท และแอปก็เป็นที่จัดการฟีเจอร์ในสวนในวันนั้นด้วย ถ้าพึ่งแค่ Wi-Fi โรงแรม จะใช้ฟังก์ชันเหล่านี้ในสวนสนุกไม่ได้",
  },
];
const thTripPrep = tokyoDisneyTripPrep.map((item, i) => withKlookLocale(item, "th", TH_TRIP_PREP_COPY[i]));

/** jtk-20261203-04: same-day cards under the Klook Disney button — Maihama hotels (6.5%), Haneda limousine bus (5%), Klook eSIM (20%). */
const sameDayCards: KlookSameDayCard[] = [
  { ...thTripPrep[0], kind: "โรงแรม", why: "สถานีที่สองสวนสนุกใช้ร่วมกัน พักที่นี่ก็ไม่ต้องนั่งรถไฟ 15–20 นาทีจากสถานีโตเกียวทั้งก่อนสวนเปิดและหลังพาเหรดกลางคืน" },
  { ...thTripPrep[2], kind: "รถบัสสนามบิน", why: "หน้าสินค้าของฮาเนดะระบุโตเกียวดิสนีย์รีสอร์ตเป็นหนึ่งในปลายทาง วันที่มาถึงจึงไปถึงรีสอร์ตได้เลยโดยเก็บกระเป๋าไว้ใต้ท้องรถ" },
  { ...thTripPrep[4], kind: "eSIM", why: "บัตรเข้าสวนเป็น QR Code ในแอปทางการของโตเกียวดิสนีย์รีสอร์ต และฟังก์ชันต่าง ๆ ในสวนก็ใช้ผ่านแอปในวันนั้น" },
];

const thTours = [
  withKlookLocale(fujiDayTour, "th", {
    title: "ทัวร์ภูเขาไฟฟูจิหนึ่งวันจากโตเกียว",
    desc: "นั่งรถโค้ชเต็มวันไปสถานีที่ 5 ของฟูจิ ทะเลสาบคาวากุจิ และโอชิโนะฮักไก แล้วกลับถึงโตเกียวในเย็นวันเดียวกัน",
  }),
  withKlookLocale(tokyoSightseeingBusTour, "th", {
    title: "ทัวร์รถบัสชมเมืองโตเกียวหนึ่งวัน",
    desc: "ทัวร์มีไกด์วนชมสวนพระราชวังอิมพีเรียล อาซากุสะ และโตเกียวสกายทรี พร้อมออดิโอไกด์หลายภาษา",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋วดิสนีย์แลนด์โตเกียว" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThTokyoDisneyTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, "th");

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG.th,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>
            ตั๋วดิสนีย์แลนด์โตเกียว 2026-27:{" "}<br />ราคาตามวันและวิธีซื้อ
          </h1>
          <p className={styles.heroSubtitle}>
            ราคาตั๋วดิสนีย์แลนด์โตเกียวของแต่ละวันในเดือนธันวาคมและมกราคม เปลี่ยนวันได้แค่ไหน บัตรมีอายุนานเท่าไร และซื้อบัตรของแท้จากนอกญี่ปุ่นได้ที่ไหน
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาและกฎทางการ", "เปิดขายล่วงหน้า 2 เดือน", "ใช้ Klook หากชำระด้วยบัตรต่างประเทศ"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* Lead paragraph */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>ราคาตั๋วดิสนีย์แลนด์โตเกียว</strong> 1-Day Passport ผู้ใหญ่คือ <strong>¥10,900 ถึง ¥12,400 ในเดือนธันวาคม 2026</strong> และ <strong>¥8,900 ถึง ¥11,900 ในเดือนมกราคม 2027</strong> ตามปฏิทินทางการของโตเกียวดิสนีย์รีสอร์ท (ตรวจสอบเมื่อ {PRICE_CHECKED}) โตเกียวดิสนีย์ซีราคาเท่ากัน อายุ 12–17 ปีจ่าย ¥7,400 ถึง ¥10,200 อายุ 4–11 ปี ¥5,300 ถึง ¥5,900 และอายุ 3 ปีลงไปเข้าฟรี บัตร<strong>ไม่ใช่แบบ open date</strong> ทุกใบผูกกับหนึ่งสวนและหนึ่งวัน มีเพียงบัตรที่ซื้อบนเว็บไซต์หรือแอปทางการที่เปลี่ยนวันได้ (ออนไลน์ ฟรี ภายในอายุบัตรหนึ่งปี) ส่วนสวนและประเภทบัตรเปลี่ยนไม่ได้เลย และไม่มีการคืนเงินด้วยเหตุผลส่วนตัว บัตรแต่ละวันเปิดขาย<strong>ล่วงหน้าสองเดือน ทุกวันเวลา 14:00 เวลาญี่ปุ่น</strong> (12:00 เวลาไทย) บนเว็บไซต์หรือแอปทางการ หรือผ่านผู้ขายที่ได้รับอนุญาตอย่าง Klook และทั้งสองสวนไม่ขายบัตรหน้าทางเข้า
          </p>
          <p className={styles.bodyText}>
            บัตรหนึ่งใบใช้ได้หนึ่งสวนในหนึ่งวัน: โตเกียวดิสนีย์แลนด์เหมาะกับการมาครั้งแรกและเด็กเล็ก ส่วนโตเกียวดิสนีย์ซีเหมาะกับผู้ใหญ่และช่วงครบรอบ 25 ปี (เมษายน 2026 – มีนาคม 2027) วันที่ขายหมดแล้วเข้าไม่ได้ อายุบัตรและกฎการเปลี่ยนวันตรวจสอบซ้ำจากหน้าของรีสอร์ทเมื่อ{" "}
            {PRICE_CHECKED} ส่วนกฎในสวนตรวจสอบจาก FAQ ทางการเมื่อ 11 พฤศจิกายน 2026 กำลังวางแผนเที่ยวโตเกียวต่อ? ดู{" "}
            <Link href="/th/guides/attractions/teamlab-tokyo-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              เปรียบเทียบตั๋ว teamLab โตเกียว
            </Link>{" "}
            และ{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" style={{ color: "var(--text)", fontWeight: 600 }}>
              คู่มือเที่ยวโตเกียว (ภาษาอังกฤษ)
            </Link>{" "}
            ทริปเดียวกันจะไปยูนิเวอร์แซลที่โอซาก้าด้วย? บัตรของ USJ ก็ระบุวันเช่นกัน และ Express Pass ต้องซื้อแยก ดู{" "}
            <Link href="/th/guides/attractions/usj-tickets-express-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
              บัตร Universal Studios Japan มีกี่แบบ และ Express Pass ราคาเท่าไหร่
            </Link>
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>สรุปสั้น</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1-Day Passport ธ.ค. 2026 / ม.ค. 2027</p>
                <p className={styles.verdictStatValue}>ผู้ใหญ่ ¥10,900–¥12,400 / ¥8,900–¥11,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เปลี่ยนวัน</p>
                <p className={styles.verdictStatValue}>บัตรจากเว็บไซต์ทางการ: ฟรี ทางออนไลน์</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เปิดขาย</p>
                <p className={styles.verdictStatValue}>14:00 เวลาญี่ปุ่น ล่วงหน้า 2 เดือน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บัตรหน้าทางเข้า</p>
                <p className={styles.verdictStatValue}>ไม่มีทั้งสองสวน</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> เลือกสวนและวัน เช็กเวลาทำการของวันนั้นในปฏิทินเวลาทำการ แล้วซื้อทันทีที่
              เปิดขายล่วงหน้าสองเดือน ไม่มีการคืนเงิน แต่บัตรออนไลน์เปลี่ยนวันได้บ่อยเท่าที่ต้องการ ถ้าเว็บไซต์
              ทางการปฏิเสธบัตรต่างประเทศของคุณ Klook เป็นผู้ขายที่ได้รับอนุญาต รับบัตรต่างประเทศ และออก QR
              สำหรับแอปทางการ
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={thTokyoDisney.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                เช็กตั๋วโตเกียวดิสนีย์ →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTokyoDisneyResort} />
            </div>
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            {/* jtk-20261203-04: same-day bookings right under the Klook Disney button. */}
            <KlookSameDayCards heading="จองพร้อมวันไปดิสนีย์: โรงแรมไมฮามะ รถลีมูซีนบัสจากสนามบิน และ eSIM" cards={sameDayCards} locale="th" />
            <NextBookingBlock region="tokyo" locale="th" />
          </div>
        </div>

        <EsimCtaTop />

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋วดิสนีย์แลนด์โตเกียวเดือนธันวาคม 2026 และมกราคม 2027 ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            1-Day Passport ผู้ใหญ่ราคา ¥10,900 ถึง ¥12,400 ในเดือนธันวาคม 2026 และ ¥8,900 ถึง ¥11,900 ในเดือนมกราคม 2027 ขึ้นอยู่กับวันเข้าชม โดยโตเกียวดิสนีย์ซีราคาเท่ากัน บัตรช่วงเย็นถูกกว่า: ตลอดสองเดือนนี้ After 3 Passport (เสาร์–อาทิตย์และวันหยุด เข้าตั้งแต่ 15:00) ผู้ใหญ่ ¥7,900 ถึง ¥9,900 และ After 5 Passport (วันธรรมดา เข้าตั้งแต่ 17:00) ผู้ใหญ่ ¥5,400 ถึง ¥7,600
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["วันที่ (ทั้งสองสวน)", "1-Day Passport (ผู้ใหญ่ / เยาวชน / เด็ก)", "After 3 Passport ตั้งแต่ 15:00", "After 5 Passport ตั้งแต่ 17:00"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dateBandRows.map((row) => (
                    <tr key={row.dates}>
                      <td className={styles.tdProvider}>{row.dates}</td>
                      <td className={styles.tdPrice}>{row.oneDay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.after3}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.after5}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED_PRICES}</strong> · ที่มา: https://www.tokyodisneyresort.jp/en/ticket/index/202612/ และ https://www.tokyodisneyresort.jp/en/ticket/index/202701/ (ราคาตามวันและประเภทบัตร ณ 10:35 น. วันที่ 4 ธันวาคม 2026) เยาวชนคืออายุ 12–17 ปี เด็กคืออายุ 4–11 ปี &ldquo;—&rdquo; หมายถึงบัตรนั้นไม่มีขายในวันดังกล่าว (After 3 ขายเฉพาะเสาร์–อาทิตย์และวันหยุด After 5 ขายเฉพาะวันธรรมดา) ราคากำหนดโดยรีสอร์ทและอาจเปลี่ยนได้ ควรเช็กวันของคุณเองก่อนซื้อ
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={thTokyoDisney.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ซื้อจากผู้ขายที่ได้รับอนุญาต: ตั๋วโตเกียวดิสนีย์บน Klook →
            </KlookLink>
          </div>
          <h3 className={styles.bodyText} style={{ fontWeight: 700, marginTop: "1.5rem" }}>
            บัตรประเภทอื่นราคาเริ่มต้นเท่าไร?
          </h3>
          <p className={styles.bodyText}>
            รีสอร์ทประกาศราคาต่ำสุดของปีสำหรับบัตรทุกประเภทและทุกช่วงอายุ ตัวเลขในตารางด้านล่างจึงเป็นราคา &ldquo;เริ่มต้น&rdquo; ยกเว้นช่วงราคาของ 1-Day Passport
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["บัตร (หนึ่งสวน)", "ผู้ใหญ่ (18+)", "เยาวชน (12–17)", "เด็ก (4–11)", "เปิดขาย"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.junior}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.child}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sale}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED_PRICES}</strong> · ที่มา: https://www.tokyodisneyresort.jp/en/ticket/index.html (ราคาขั้นต่ำและกำหนดการเปิดขาย), https://www.tokyodisneyresort.jp/en/ticket/index/202612/ และ https://www.tokyodisneyresort.jp/en/ticket/index/202701/ (ปฏิทินราคารายวัน ณ 10:35 น. วันที่ 4 ธันวาคม 2026){" "}
            ช่วงราคา 1-Day Passport ผู้ใหญ่คือราคาต่ำสุดและสูงสุดที่แสดงในปฏิทินช่วง {CALENDAR_SPAN} วันหลังจากนี้อาจต่างออกไป จึงควรเช็กวันของคุณเองก่อนซื้อ ราคาเป็นเงินเยนและกำหนดโดยรีสอร์ท แถวบัตรหลายวันอ้างอิง FAQ เรื่องประเภทบัตร ตรวจสอบเมื่อ {CHECKED} บัตรระบุวันอื่น ๆ ในโตเกียวพร้อมวันที่ตรวจสอบ อยู่ใน{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              ตารางราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น (ภาษาอังกฤษ)
            </Link>
            {" "}ของเรา
          </p>
        </section>

        {/* Date changes — added 4 Dec 2026 (R03), mirrors the English page. First row is the answer. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปลี่ยนวัน</span>
          <h2 className={styles.sectionTitle}>ตั๋วดิสนีย์แลนด์โตเกียวเปลี่ยนวันได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้บางส่วน บัตรทุกใบระบุหนึ่งสวนและหนึ่งวัน และมีเพียงบัตรที่ซื้อบนเว็บไซต์หรือแอปทางการที่เปลี่ยนวันได้ — ทางออนไลน์ ไม่มีค่าธรรมเนียม เมื่อไรก็ได้ภายในอายุบัตรหนึ่งปีนับจากวันซื้อ สวนและประเภทบัตรเปลี่ยนไม่ได้ ใช้ราคาของวันใหม่ เลือกวันที่ขายหมดไม่ได้ และไม่มีการคืนเงินด้วยเหตุผลส่วนตัว ส่วนบัตรจาก Klook ต้องเปลี่ยนผ่าน Klook
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["คำถาม", "กฎของโตเกียวดิสนีย์รีสอร์ท"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {changeRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED_CHANGES}</strong> · ที่มา: https://www.tokyodisneyresort.jp/en/ticket/change/howto.html และ https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/
          </p>
        </section>

        {/* Validity — added 27 Nov 2026 (R03). First row is the answer. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>อายุบัตร</span>
          <h2 className={styles.sectionTitle}>ตั๋วดิสนีย์แลนด์โตเกียวมีอายุนานแค่ไหน?</h2>
          <p className={styles.bodyText}>
            บัตรที่ซื้อบนเว็บไซต์หรือแอปทางการใช้ได้ถึงวันเดียวกันของหนึ่งปีหลัง<strong>วันซื้อ</strong> (ไม่ใช่วันเข้าชม) ส่วนบัตรที่ซื้อจากเอเจนซีท่องเที่ยวหรือร้านสะดวกซื้อในญี่ปุ่น หรือเอเจนซีท่องเที่ยวออนไลน์นอกญี่ปุ่นอย่าง Klook ใช้ได้ถึงวันเดียวกันของหนึ่งเดือนหลัง<strong>วันเข้าชม</strong> บัตรราคาพิเศษช่วงเวลาจำกัดมีอายุสั้นกว่า และบัตรแบบการ์ดใช้ได้ถึงวันที่พิมพ์บนบัตร
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ซื้อบัตรที่ไหน", "ใช้ได้ถึง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {validityRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.tdProvider}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.until}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED_CHANGES}</strong> · ที่มา: https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/ ถ้าปีหรือเดือนถัดไปไม่มีวันที่ตรงกัน บัตรจะหมดอายุในวันก่อนหน้านั้น
          </p>
        </section>

        {/* Dated vs open-dated — added 27 Nov 2026 (R03). First row is the answer. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ระบุวันหรือไม่ระบุวัน</span>
          <h2 className={styles.sectionTitle}>บัตรระบุวันหรือบัตรไม่ระบุวัน ควรเลือกแบบไหน?</h2>
          <p className={styles.bodyText}>
            เลือกบัตรระบุวัน 1-Day, After 3 หรือ After 5 Passport แบบระบุวันกำหนดสวนและวันตอนชำระเงิน ส่วนบัตรไม่ระบุวัน — บัตรที่ไม่ได้ระบุวันหรือสวน เช่น Sponsor Passport หรือ Shareholders&apos; Passport — ยังต้องจองวันและสวนก่อนวันเข้าชม และการจองอาจเต็มโควตาของวันนั้น
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "บัตรระบุวัน", "บัตรไม่ระบุวัน (ไม่ระบุวันหรือสวน)"].map((h) => (
                      <th key={h || "blank"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {openRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dated}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED_CHANGES}</strong> · ที่มา: https://www.tokyodisneyresort.jp/en/ticket/change/admission.html (การจองวันเข้าสวน) และ https://www.tokyodisneyresort.jp/en/ticket/index.html (บัตรที่วางขาย)
          </p>
        </section>

        {/* Where to buy — added 11 Nov 2026 (R08). First row is the recommendation. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ซื้อที่ไหน</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋วดิสนีย์แลนด์โตเกียวของแท้จากนอกญี่ปุ่นได้ที่ไหน (ผู้ขายที่ได้รับอนุญาต)?</h2>
          <p className={styles.bodyText}>
            ซื้อบนเว็บไซต์หรือแอปทางการ หรือจากเอเจนซีท่องเที่ยวออนไลน์ที่ได้รับอนุญาตอย่าง Klook โตเกียวดิสนีย์รีสอร์ทระบุเอเจนซีท่องเที่ยวออนไลน์นอกญี่ปุ่นเป็นช่องทางหนึ่งในการซื้อบัตรเข้าสวน ส่วนคำเตือนว่าบัตรอาจถูกยกเลิกโดยไม่มีการคืนเงินนั้นหมายถึงบัตรจากผู้ขายที่ไม่เป็นทางการ เว็บขายต่อ การประมูล และนายหน้าขายตั๋ว
          </p>
          <p className={styles.bodyText}>
            เว็บไซต์หรือแอปทางการให้อายุบัตรยาวที่สุด (หนึ่งปีนับจากวันซื้อ) และเปลี่ยนวันออนไลน์ได้ฟรี ส่วน Klook รับบัตรต่างประเทศ บัตรใช้ได้ถึงหนึ่งเดือนหลังวันเข้าชม และการเปลี่ยนวันทำผ่าน Klook จึงเหมาะเมื่อเว็บไซต์ทางการไม่รับบัตรของคุณ
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ซื้อที่ไหน", "เหมาะกับ", "บัตรใช้ได้ถึง", "หมายเหตุ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sellerRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.tdProvider}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.best}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.validity}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED_CHANGES}</strong> · ที่มา:
            https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/ (อายุบัตร), https://www.tokyodisneyresort.jp/ticket_info/ticket_resale.html (การขายต่อที่ไม่ได้รับอนุญาต) และ FAQ ของรีสอร์ทเรื่องบัตรเข้าสวน (ไม่ขายหน้างาน การซื้อวันเดียวกัน ข้อยกเว้นของโรงแรมดิสนีย์ ตรวจสอบ {LAST_CHECKED_RULES})
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={thTokyoDisney.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เว็บไซต์ทางการไม่รับบัตรของคุณ? เช็กที่ Klook →
            </KlookLink>
          </div>
        </section>

        {/* R03 (4 Dec 2026): Next step after the where-to-buy answer — Maihama hotels 6.5%,
            airport bus 5%, Klook eSIM 20% (moved down from below the How-to-book steps and from
            above the price table). */}
        <KlookTripPrep
          label="รอบ ๆ วันเข้าสวน"
          heading="ควรพักใกล้โตเกียวดิสนีย์รีสอร์ทไหม?"
          intro="ถ้าวันที่คุณจะไปเป็นวันหยุดสุดสัปดาห์หรือวันในช่วงครบรอบ ควร — รีสอร์ทอยู่ห่างจากสถานีโตเกียว 15 ถึง 20 นาทีด้วยสาย JR Keiyo ซึ่งเป็นการเดินทางที่ต้องทำก่อนประตูเปิดและอีกครั้งหลังพาเหรดกลางคืน การพักที่ไมฮามะหรือห่างออกไปหนึ่งสถานีช่วยประหยัดเวลาเดินทางทั้งตอนเช้าและตอนกลับ"
          items={thTripPrep}
          headingLevel={3}
        />
        {/* Added 12 Nov 2026: link to the English hotel guide (no translation yet). */}
        <p className={styles.bodyText}>
          ถ้ากำลังเลือกโรงแรม{" "}
          <Link href="/guides/attractions/tokyo-disney-hotels" style={{ color: "var(--red)", fontWeight: 600 }}>
            คู่มือโรงแรมโตเกียวดิสนีย์ (ภาษาอังกฤษ)
          </Link>
           เปรียบเทียบโรงแรมดิสนีย์ โรงแรมออฟฟิเชียล และโรงแรมพาร์ตเนอร์ ทั้งวิธีไปสวนสนุก สิทธิ์ Happy Entry และวันที่เปิดจองห้อง (โรงแรมดิสนีย์เปิดจองล่วงหน้า 4 เดือน)
        </p>

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="tokyo-disney" />

        {/* Q2 — which ticket */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ประเภทบัตร</span>
          <h2 className={styles.sectionTitle}>ควรซื้อตั๋วโตเกียวดิสนีย์แบบไหน?</h2>
          <p className={styles.bodyText}>
            1-Day Passport สำหรับเต็มวัน บัตรช่วงเย็น (After 3 / After 5 Passport) หากต้องการเที่ยวเฉพาะช่วงเย็นถึงค่ำ และบัตรสองใบแยกกันถ้าอยากไปทั้ง
            สองสวน — 1-Day Park Hopper ที่เคยใช้ได้ทั้งสองสวนในวันเดียวไม่มีขายในตอนนี้ และไม่มีบัตรหลายวันขาย
            เลย
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["บัตร", "เข้าได้ตั้งแต่", "วันที่ขาย", "คืออะไร"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.entry}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dates}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ประเภทบัตร เวลาเข้า และสถานะปัจจุบันของ Park Hopper มาจากคำตอบใน FAQ ของรีสอร์ท ตรวจสอบเมื่อ{" "}
            {CHECKED} พาสปอร์ตแบบไหนเปิดขายในวันที่คุณจะไปเป็นเรื่องรายวัน — บัตรช่วงเวลาจำกัดมีมาและหมดไปตาม
            อีเวนต์ของรีสอร์ท — รายการข้างต้นจึงเป็นภาพรวมของประเภทบัตร ไม่ใช่แคตตาล็อกตายตัว
          </p>
        </section>

        {/* Q3 — hours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลาทำการ</span>
          <h2 className={styles.sectionTitle}>โตเกียวดิสนีย์เปิดกี่โมงถึงกี่โมง?</h2>
          <p className={styles.bodyText}>
            ไม่มีเวลาทำการตายตัวให้อ้างอิง รีสอร์ทกำหนดเป็นรายวันและประกาศในปฏิทินเวลาทำการของตัวเองล่วงหน้า
            ประมาณห้าเดือน ซึ่งเร็วกว่าการเปิดขายบัตร และนั่นคือส่วนที่มีประโยชน์ — พอบัตรสำหรับวันที่ต้องการเปิดขาย คุณก็รู้
            แล้วว่าวันนั้นสวนเปิดนานแค่ไหน
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", `สิ่งที่รีสอร์ทประกาศ (ตรวจสอบ ${CHECKED})`].map((h) => (
                      <th key={h || "blank"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED_RULES}</strong> · ที่มา: https://faq-en.tokyodisneyresort.jp/ (เวลาทำการ) และ
            https://www.tokyodisneyresort.jp/en/hotel/topics/info/happy_entry.html (Happy Entry) Happy Entry ไม่ได้รับประกันว่าจะได้อยู่ในสวนเพิ่ม
            15 นาที รีสอร์ทระบุว่าในวันที่คนแน่น การเข้าทางเข้าพิเศษของโรงแรมอาจใช้เวลา
          </p>
        </section>

        {/* Q4 — the booking window, sell-outs and refunds, then the CTA stack. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ช่วงเปิดขาย</span>
          <h2 className={styles.sectionTitle}>ตั๋วโตเกียวดิสนีย์ขายหมดไหม?</h2>
          <p className={styles.bodyText}>
            ขายหมดได้ บัตรแต่ละประเภทมีโควตาขายต่อวัน การขายของวันหนึ่งอาจหยุดโดยไม่แจ้งล่วงหน้าเมื่อถึงโควตา และปฏิทินทางการจะแสดงวันนั้นเป็น &ldquo;X: Tickets unavailable&rdquo; — บัตรที่ขายหมดอาจกลับมาขายอีกโดยไม่แจ้งล่วงหน้า แต่ไม่มีการขายบัตรหน้าทางเข้าให้เป็นทางสำรอง
          </p>
          <p className={styles.bodyText}>
            จึงต้องจองล่วงหน้า และรีสอร์ทก็ตัดทางเลือกอื่นออกไปแล้ว: ไม่มีการขายบัตรเข้าสวนที่โตเกียวดิสนีย์แลนด์และ
            โตเกียวดิสนีย์ซีเลย บัตรสำหรับวันที่ต้องการเปิดขาย<strong>ล่วงหน้าสองเดือน ทุกวันตั้งแต่ 14:00 เวลาญี่ปุ่น</strong>{" "}
            — ตรงกับ 12:00 เวลาไทย — และโควตาของแต่ละวันมีจำกัด การขายหยุดได้โดยไม่แจ้งล่วงหน้าเมื่อหมด ในวันหยุด
            สุดสัปดาห์ วันหยุดนักขัตฤกษ์ของญี่ปุ่น หรือวันในช่วงครบรอบ 25 ปีของดิสนีย์ซี ต้องซื้อให้ทันช่วงเปิดขาย
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["คำถาม", `สิ่งที่รีสอร์ทประกาศ (ตรวจสอบ ${CHECKED})`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {buyingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED_PRICES}</strong> · ที่มา: https://www.tokyodisneyresort.jp/en/ticket/index.html (กำหนดการเปิดขาย โควตาขายต่อวัน การกลับมาขายบัตรที่ขายหมด) และ https://www.tokyodisneyresort.jp/en/ticket/index/202612/ (สัญลักษณ์ในปฏิทิน)
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            เพราะโควตาแบ่งตามผู้ขายด้วย ไม่ใช่แค่ตามวัน วันที่หมดในช่องทางหนึ่งจึงควรเช็กอีกช่องทาง — และผู้ขาย
            ที่ได้รับอนุญาตก็เป็นทางเลือกที่เชื่อถือได้เมื่อหน้าชำระเงินทางการไม่รับบัตรต่างประเทศ:
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={thTokyoDisney.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เช็กตั๋วโตเกียวดิสนีย์บน Klook →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoDisneyResort} />
          </div>
        </section>

        {/* Q5 — which park */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ดิสนีย์แลนด์ vs ดิสนีย์ซี</span>
          <h2 className={styles.sectionTitle}>ดิสนีย์แลนด์หรือดิสนีย์ซี — ควรเลือกสวนไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            บัตรหนึ่งใบ หนึ่งสวน — และเมื่อไม่มี Park Hopper ขาย นี่จึงเป็นการเลือกจริง ๆ ไม่ใช่แค่เรื่องลำดับ
            ดิสนีย์แลนด์สำหรับสวนปราสาทแบบคลาสสิกและเด็กเล็ก ดิสนีย์ซีสำหรับสวนที่ไม่มีที่ไหนอีก และสำหรับปี
            ครบรอบ 25 ปี
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สวน", "บุคลิกโดยรวม", "เหมาะกับ", "หมายเหตุ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {parkRows.map((row) => (
                    <tr key={row.park}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.park}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.style}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.suits}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            นี่เป็นภาพรวมกว้าง ๆ เพื่อช่วยตัดสินใจ — ทั้งสองสวนใหญ่และเที่ยวได้เต็มวัน วันเข้าสวนยังกินเวลาทั้งวัน
            ของทริปในเมือง จึงมักถูกวางไว้ช่วงต้น ๆ ใน{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary" style={{ color: "var(--text)", fontWeight: 600 }}>
              แผนเที่ยวโตเกียวห้าวัน (ภาษาอังกฤษ)
            </Link>
            {" "}ของเรา วันดิสนีย์อยู่ในวันที่สี่
          </p>
        </section>

        {/* Who is it for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เหมาะกับใคร</span>
          <h2 className={styles.sectionTitle}>สวนไหนเหมาะกับคุณ?</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            ไม่ว่าจะเลือกสวนไหน ควรวางแผนเส้นทางไว้ก่อน — รีสอร์ทอยู่ห่างจากใจกลางโตเกียว ต้องเดินทางด้วยรถไฟ{" "}
            <Link href="/guides/transport/tokyo-transportation" style={{ color: "var(--red)", fontWeight: 600 }}>
              ไกด์การเดินทางในโตเกียว (ภาษาอังกฤษ)
            </Link>
            {" "}ของเราอธิบายรถไฟ รถไฟใต้ดิน และบัตร IC ที่คุณจะใช้เดินทางไปที่นั่น
          </p>
        </section>

        {/* Premier Access — added 11 Nov 2026 (R08). First row is the recommendation. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ลดเวลาต่อแถว</span>
          <h2 className={styles.sectionTitle}>จำเป็นต้องซื้อ Disney Premier Access ไหม?</h2>
          <p className={styles.bodyText}>
            ไม่จำเป็น Disney Premier Access เป็นบริการเสียเงินที่ซื้อในแอปทางการหลังเข้าสวนแล้ว และเครื่องเล่นทุกอย่างยังเล่นได้ด้วยการต่อแถว
            40th Anniversary Priority Pass แบบฟรีสิ้นสุดเมื่อ 31 สิงหาคม 2026 ส่วน Standby Pass และ Entry Request แบบฟรียังมีอยู่
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["บริการ", "ค่าใช้จ่าย", "ใช้ทำอะไร"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.service}>
                      <td className={styles.tdProvider}>{row.service}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED_RULES}</strong> · ที่มา:
            https://faq-en.tokyodisneyresort.jp/answer/680ba05101fdf7431bafb6b0/ และ
            https://faq-en.tokyodisneyresort.jp/answer/680ba05101fdf7431bafb6b8/ ราคา Premier Access กำหนดตามเครื่องเล่นหรือโชว์และแสดงในแอป
            เราไม่ใส่ตัวเลขที่ไม่ได้อ่านจากหน้าทางการของรีสอร์ทเอง
          </p>
        </section>

        {/* How to book */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋วโตเกียวดิสนีย์อย่างไร?</h2>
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

        {/* Foreign card / Klook explainer */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>บัตรเครดิตต่างประเทศ</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋วโตเกียวดิสนีย์ด้วยบัตรต่างประเทศได้ไหม?</h2>
          <p className={styles.bodyText}>
            บนเว็บไซต์ทางการมักไม่ได้ เว็บไซต์ทางการของโตเกียวดิสนีย์รีสอร์ทเป็นช่องทางซื้อหลัก แต่ปฏิเสธหรือบล็อก
            บัตรเครดิตที่ออกนอกญี่ปุ่นบ่อยครั้ง — ปัญหาที่นักท่องเที่ยวต่างชาติเจอซ้ำ ๆ และยิ่งหนักเมื่อสิ่งที่คุณ
            พยายามซื้อเปิดขายแค่ช่วงเวลาเดียวล่วงหน้าสองเดือน
          </p>
          <p className={styles.bodyText}>
            <strong>Klook เป็นผู้ขายตั๋วโตเกียวดิสนีย์รีสอร์ทที่ได้รับอนุญาตอย่างเป็นทางการ</strong> รับบัตร
            ต่างประเทศ หน้าชำระเงินเป็นภาษาไทย และส่ง QR code ของตั๋วอิเล็กทรอนิกส์ที่ลงทะเบียนในแอปทางการของ
            โตเกียวดิสนีย์รีสอร์ทได้ การรวมกันของสองอย่างนี้ — รับบัตรต่างประเทศ และ QR ที่ลงทะเบียนในแอปได้ — คือ
            เหตุผลที่กลายเป็นช่องทางที่นักท่องเที่ยวต่างชาตินิยมใช้ ถ้าคุณจัดแผนอื่นในโตเกียวไปด้วย{" "}
            <Link href="/th/guides/attractions/shibuya-sky-tickets" style={{ color: "var(--red)", fontWeight: 600 }}>
              ไกด์ตั๋ว Shibuya Sky
            </Link>
            {" "}ของเราพูดถึงอีกการจองแบบระบุวันที่ทำผ่านผู้ขายแล้วง่ายกว่า
          </p>
        </section>

        <EsimCtaBottom />

        {/* FAQ */}
        <FaqList items={faqItems} />

        {/* Klook tours in the same city. */}
        <KlookTourPicks
          heading="ทัวร์หนึ่งวันจากเมืองเดียวกัน"
          intro="วันเข้าสวนกินเวลาทั้งวัน คนส่วนใหญ่จึงจัดวันเที่ยวดิสนีย์ไว้เป็นส่วนหนึ่งของทริปโตเกียว สองรายการนี้เติมวันที่ไม่เข้าสวนได้หนึ่งวัน และชำระเงินในบัญชี Klook เดียวกับตั๋ว"
          tours={thTours}
        />

        {/* A second authorized-reseller route. */}
        <GygCompare
          slug={GYG_SLUG}
          heading="พาสปอร์ตเดียวกันบน GetYourGuide"
          intro="โตเกียวดิสนีย์ไม่มีขายบัตรหน้าทางเข้า และวันที่ขายหมดก็เข้าไม่ได้ ถ้าวันที่ต้องการขายหมดในผู้ขายรายหนึ่ง ก็แทบไม่มีทางได้บัตรวันนั้นจากผู้ขายรายนั้น GetYourGuide ก็มี 1-Day Passport ทั้งดิสนีย์แลนด์และดิสนีย์ซี — ควรเปิดอีกแท็บดูก่อนตัดสินใจเลือกวัน"
          listings={[gygTokyoDisneyResort, gygTokyoDisneySea]}
        />

        {/* Related articles */}
        <Related
          items={[
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "แผนเที่ยวโตเกียว 5 วัน (2026): ห้าวัน วันต่อวัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/legoland-japan-tickets", title: "ตั๋วเลโกแลนด์ญี่ปุ่น (2026): ราคา เวลาทำการ และคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/ghibli-park-tickets", title: "ตั๋วจิบลิพาร์ค (2026): ราคา เปิดขายเมื่อไร และวิธีซื้อจากต่างประเทศ (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "รถบัสลีมูซีนสนามบินโตเกียว (2026): ค่าโดยสาร เวลา และป้าย นาริตะ & ฮาเนดะ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/sanrio-puroland-tickets", title: "ตั๋วซานริโอพูโรแลนด์ (2026): ราคา ราคาผันแปร และวิธีจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/fuji-q-highland-tickets", title: "ตั๋วฟูจิคิว ไฮแลนด์ (2026): ราคา Free Pass, Q Pack และวิธีเดินทาง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "ตั๋ว Warner Bros. Studio Tour Tokyo 2026: ราคา แพ็กเกจ แฮร์รี่ พอตเตอร์ โตเกียว" },
            { href: "/th/guides/attractions/shibuya-sky-tickets", title: "ตั๋ว Shibuya Sky (2026): ราคา รอบเวลาที่ควรไป และวิธีจอง" },
            { href: "/th/guides/attractions/teamlab-planets-tickets", title: "ตั๋ว teamLab Planets 2026 ราคา เวลา" },
            { href: "/guides/transport/tokyo-transportation", title: "เดินทางในโตเกียว (2026): รถไฟ รถไฟใต้ดิน และบัตร IC (ภาษาอังกฤษ)" },
            { href: "/guides/attractions", title: "กิจกรรมอื่น ๆ ในญี่ปุ่น (ภาษาอังกฤษ) →" },
            { href: "/th/guides/attractions/usj-tickets-express-pass", title: "บัตร USJ และ Express Pass USJ (2026): ควรซื้อแบบไหน" },
            { href: "/guides/attractions/sumo-tokyo-tickets", title: "ซูโม่ในโตเกียว (2026): ตั๋วการแข่งขัน vs ดูซ้อมตอนเช้า (ภาษาอังกฤษ)" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองบัตรโตเกียวดิสนีย์สำหรับวันที่ต้องการไว้ล่วงหน้า</h2>
            <p className={styles.ctaBannerDesc}>
              ไม่มีขายบัตรหน้าทางเข้า วันที่ขายหมดเข้าไม่ได้ และบัตรสำหรับวันที่ต้องการเปิดขายล่วงหน้าสองเดือนตอน 14:00 เวลา
              ญี่ปุ่น Klook เป็นผู้ขายที่ได้รับอนุญาตอย่างเป็นทางการ รับบัตรต่างประเทศ และออก QR ที่ลงทะเบียนใน
              แอปทางการได้
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={thTokyoDisney.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋วโตเกียวดิสนีย์ →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTokyoDisneyResort} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
