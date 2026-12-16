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
import {
  fukuokaStayAreas,
  klookEsim,
  jrKyushuPassTripPrep,
  jrKyushuRailPass,
  jrKyushuSameDayCards,
  yufuinBeppuNoMoriTour,
  nagasakiSmallGroupDayTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { agodaCityUrl } from "../../../../lib/agoda-links";

// Thai edition of /guides/transport/jr-kyushu-rail-pass, as of 2026-12-06 (task
// jtk-20261206-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Kyushu, checked 1 Dec 2026);
// nothing added and no first-hand claims.
// Title term: "JR Kyushu Rail Pass" — JR Kyushu has no Thai pass page, and Thai search results for
// the pass (Klook, jrpass.com, japan-guide) all carry the English name; "พาสรถไฟคิวชู" and the area
// names คิวชูตอนเหนือ / คิวชูทั้งเกาะ / คิวชูตอนใต้ follow the Thai wording in those results.
// Klook ad id: the spare list in data/klook-adids.json was empty on 6 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// Re-synced with the English page on 2026-12-09 (task jtk-20261209-R02): new title/H1, price table
// by 3/5/7 days, area and break-even tables, exchange counters, "which pass" CTA row and FAQ.
// Re-synced on 2026-12-16 (task jtk-20261216-R01): "which pass" table with Fukuoka Wide → Mobile
// Pass, Northern Kyushu pass H2, Hakata–Kokura H2, seat reservations and refunds table, FAQ, hotels
// in Hakata / Beppu / Kagoshima (Agoda, Klook, Trip.com). Facts as on the English page.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/jr-kyushu-rail-pass";
const TITLE = "JR Kyushu Rail Pass 2026: ราคาทุกแบบ";
const DESC =
  "ทั้งคิวชู 3/5/7 วัน ¥22,000–¥26,000 เหนือ ¥15,000/¥17,000 ใต้ ¥12,000 แบบไหนคุ้ม";

const CHECKED_ISO = "2026-12-16";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const GUIDEBOOK = "https://www.jrkyushu.co.jp/english/pdf/railpass_guidebook.pdf";
const REVISION_2025 = "https://www.jrkyushu.co.jp/english/pdf/price_revision2025.pdf";
const AOU_PASS = "https://www.jrkyushu.co.jp/train/kyushu-de-ao/";
const FARE_SOURCE = "https://www.jrkyushu.co.jp/railway/kaitei/pdf/241217_unchinkaitei_guidebook.pdf";
const JR_PASS_REVISION = "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/04/16/20260409_Price_revision_for_the_Japan_Rail_Pass.pdf";
const MOBILE_PASS = "https://www.jrkyushu.co.jp/english/railpass/mobilepass.html";
const NEWS = "https://www.jrkyushu.co.jp/english/news/";

const PASS_URL = klookFor(jrKyushuRailPass.url, LOCALE);
const HAKATA_HOTELS_URL = klookFor(fukuokaStayAreas[1].url, LOCALE);
const YUFUIN_TOUR_URL = klookFor(yufuinBeppuNoMoriTour.url, LOCALE);
const NAGASAKI_TOUR_URL = klookFor(nagasakiSmallGroupDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/**
 * ตาราง 1: ประเภท × 3 / 5 / 7 วัน × ผู้ใหญ่ / เด็ก (รายการของ JR Kyushu) แถวแรกคือคำแนะนำ
 * ช่องเป็น "ผู้ใหญ่ / เด็ก" และ "—" เมื่อ JR Kyushu ไม่ได้ขายจำนวนวันนั้น
 */
const priceRows = [
  {
    pass: "แนะนำ: เส้นทางฮากาตะ ⇄ คาโกชิมะชูโอ ใช้พาสคิวชูทั้งเกาะ ส่วนฟุกุโอกะ เบปปุ ยูฟุอิน และนางาซากิ ใช้พาสคิวชูตอนเหนือ",
    d3: "ทั้งหมด ¥22,000 · เหนือ ¥15,000",
    d5: "ทั้งหมด ¥24,000 · เหนือ ¥17,000",
    d7: "ทั้งหมด ¥26,000",
    online: "จองออนไลน์กับ JR Kyushu ถูกกว่า ¥1,000",
  },
  {
    pass: "พาสคิวชูทั้งเกาะ",
    d3: "¥22,000 / ¥11,000",
    d5: "¥24,000 / ¥12,000",
    d7: "¥26,000 / ¥13,000",
    online: "¥21,000 / ¥23,000 / ¥25,000",
  },
  {
    pass: "พาสคิวชูตอนเหนือ",
    d3: "¥15,000 / ¥7,500",
    d5: "¥17,000 / ¥8,500",
    d7: "—",
    online: "¥14,000 / ¥16,000",
  },
  {
    pass: "พาสคิวชูตอนใต้",
    d3: "¥12,000 / ¥6,000",
    d5: "—",
    d7: "—",
    online: "¥11,000",
  },
];

/** ตาราง 1b: พื้นที่ของพาสแต่ละแบบ */
const areaRows = [
  { pass: "คิวชูทั้งเกาะ", area: "JR Kyushu ทุกสาย รวมชิโมโนเซกิ ชินคันเซ็นคิวชูตลอดสายฮากาตะ–คาโกชิมะชูโอ และชินคันเซ็นนิชิคิวชูไปนางาซากิ" },
  { pass: "คิวชูตอนเหนือ", area: "ฟุกุโอกะ ซากะ นางาซากิ โออิตะ (ยูฟุอิน เบปปุ) และคุมาโมโตะ ชินคันเซ็นคิวชูเฉพาะช่วงฮากาตะ–คุมาโมโตะ รวมชินคันเซ็นนิชิคิวชู" },
  { pass: "คิวชูตอนใต้", area: "คุมาโมโตะ โออิตะ มิยาซากิ และคาโกชิมะ ทางใต้ของคุมาโมโตะและโออิตะ ชินคันเซ็นคิวชูเฉพาะช่วงคุมาโมโตะ–คาโกชิมะชูโอ" },
];

/** ตาราง 1c: ค่าโดยสารปกติเที่ยวเดียว × จำนวนเที่ยว เทียบกับพาส แถวแรกคือข้อสรุป */
const breakEvenRows = [
  {
    trip: "แนะนำ: เดินทางระยะไกลแบบไป-กลับเพียงครั้งเดียวก็คุ้มสำหรับพาสคิวชูทั้งเกาะ (คาโกชิมะ) ส่วนพาสคิวชูตอนเหนือต้องเดินทางไป-กลับ 2 ครั้ง",
    fare: "—",
    rides: "—",
    total: "—",
    pass: "—",
    result: "นางาซากิ + ยูฟุอิน ไปกลับ: ใช้พาสประหยัดได้ ¥10,240",
  },
  { trip: "ฮากาตะ ⇄ คาโกชิมะชูโอ (ชินคันเซ็นคิวชู)", fare: "¥11,950", rides: "× 2", total: "¥23,900", pass: "คิวชูทั้งเกาะ 3 วัน ¥22,000", result: "✓ ใช้พาสประหยัดได้ ¥1,900" },
  { trip: "ฮากาตะ ⇄ นางาซากิ (Relay Kamome + ชินคันเซ็นนิชิคิวชู)", fare: "¥6,490", rides: "× 2", total: "¥12,980", pass: "คิวชูตอนเหนือ 3 วัน ¥15,000", result: "✗ ซื้อตั๋วแยกถูกกว่า ¥2,020" },
  { trip: "ฮากาตะ ⇄ ยูฟุอิน (Yufuin no Mori)", fare: "¥6,130", rides: "× 2", total: "¥12,260", pass: "คิวชูตอนเหนือ 3 วัน ¥15,000", result: "✗ ซื้อตั๋วแยกถูกกว่า ¥2,740" },
  { trip: "ฮากาตะ ⇄ นางาซากิ และฮากาตะ ⇄ ยูฟุอิน", fare: "¥6,490 + ¥6,130", rides: "× 2 ต่อเส้นทาง", total: "¥25,240", pass: "คิวชูตอนเหนือ 3 วัน ¥15,000", result: "✓ ใช้พาสประหยัดได้ ¥10,240" },
];

/** ตาราง: จุดแลกหรือซื้อพาสในคิวชู แถวแรกคือข้อสรุป */
const exchangeRows = [
  { place: "แนะนำ: ถ้าบินเข้าฟุกุโอกะ ให้แลกที่สนามบินหรือฮากาตะ", all: "✓", north: "✓", south: "✗", hours: "สนามบินฟุกุโอกะ 9:00–17:00 · ฮากาตะ 7:00–22:00" },
  { place: "สถานีฮากาตะ (เคาน์เตอร์หมายเลข 2 และ 3 ข้างประตูตรวจตั๋ว Central Gate มีบริการภาษาต่างประเทศ)", all: "✓", north: "✓", south: "✗", hours: "7:00–22:00" },
  { place: "JR KYUSHU RAIL PASS Exchange Counter สนามบินฟุกุโอกะ (แลกเท่านั้น)", all: "✓", north: "✓", south: "✗", hours: "9:00–17:00" },
  { place: "โคคุระ ซากะ นางาซากิ", all: "✓", north: "✓", south: "✗", hours: "7:00–21:00" },
  { place: "โมจิโกะ ซาเซโบะ", all: "✓", north: "✓", south: "✗", hours: "7:30–19:00" },
  { place: "เบปปุ", all: "✓", north: "✓", south: "✗", hours: "7:00–19:00" },
  { place: "โออิตะ คุมาโมโตะ", all: "✓", north: "✓", south: "✓", hours: "7:00–21:00" },
  { place: "คาโกชิมะชูโอ มิยาซากิ", all: "✓", north: "✗", south: "✓", hours: "7:00–21:00" },
  { place: "สนามบินมิยาซากิ", all: "✓", north: "✗", south: "✓", hours: "10:00–12:10, 12:50–17:30" },
];

const RECEPTION = "https://www.jrkyushu.co.jp/english/railpass/how_to_purchase/reception_place.html";
const HOW_TO_BUY = "https://www.jrkyushu.co.jp/english/railpass/howtopurchase_index.html";

/** ตาราง: อะไรเปลี่ยนไป แถวแรกคือข้อสรุป */
const changeRows = [
  { pass: "1 ต.ค. 2026: JR Kyushu Rail Pass ราคาไม่เปลี่ยน", before: "—", after: "ราคาเดิมตั้งแต่ 1 เม.ย. 2025", change: "มีเพียง JR Pass ทั่วประเทศที่ขึ้นราคา (7 วัน ¥50,000 → ¥53,000)" },
  { pass: "คิวชูตอนเหนือ 3 วัน", before: "¥12,000", after: "¥15,000", change: "+¥3,000" },
  { pass: "คิวชูตอนเหนือ 5 วัน", before: "¥15,000", after: "¥17,000", change: "+¥2,000" },
  { pass: "คิวชูทั้งเกาะ 3 วัน", before: "¥20,000", after: "¥22,000", change: "+¥2,000" },
  { pass: "คิวชูทั้งเกาะ 5 วัน", before: "¥22,500", after: "¥24,000", change: "+¥1,500" },
  { pass: "คิวชูทั้งเกาะ 7 วัน", before: "¥25,000", after: "¥26,000", change: "+¥1,000" },
  { pass: "คิวชูตอนใต้ 3 วัน", before: "¥10,000", after: "¥12,000", change: "+¥2,000" },
];

/** ตาราง: พาสของวันที่ 1 ต.ค. 2026 เทียบกับคิวชูทั้งเกาะ 3 วัน แถวแรกคือคำแนะนำ */
const aouRows = [
  {
    item: "แนะนำ",
    aou: "ถูกกว่าเฉพาะเมื่อมีเด็กไปด้วย: ผู้ใหญ่ 1 + เด็ก 1 ¥26,000",
    krp: "ถูกกว่าสำหรับผู้ใหญ่ (คนละ ¥22,000) และเป็นแบบเดียวที่จองที่นั่งฟรี ผู้ใหญ่ 1 + เด็ก 1 ¥33,000",
  },
  { item: "ผู้ใหญ่ / เด็ก", aou: "¥23,000 / ¥3,000 (เด็กต้องเดินทางกับผู้ใหญ่)", krp: "¥22,000 / ¥11,000 (จองออนไลน์ ¥21,000)" },
  { item: "จำนวนวัน", aou: "3 วันติดต่อกัน ใช้ได้ 1 ต.ค. – 24 ธ.ค. 2026", krp: "3 วันติดต่อกัน ตลอดปี" },
  { item: "รถไฟ", aou: "JR Kyushu ทุกสาย รวมชินคันเซ็นคิวชูและชินคันเซ็นนิชิคิวชู", krp: "JR Kyushu ทุกสาย รวมชินคันเซ็นคิวชูและชินคันเซ็นนิชิคิวชู" },
  { item: "ที่นั่ง", aou: "เฉพาะตู้โดยสารชั้นปกติแบบไม่ระบุที่นั่ง", krp: "แบบไม่ระบุที่นั่ง และจองแบบระบุที่นั่งฟรีไม่จำกัด" },
  { item: "Yufuin no Mori", aou: "✗ รถไฟที่ต้องจองทุกที่นั่ง: ต้องซื้อตั๋วรถไฟด่วนพิเศษแบบระบุที่นั่งแยกต่างหาก", krp: "✓ จองที่นั่งฟรี" },
  { item: "ช่องทางซื้อ", aou: "เฉพาะ JR Kyushu Internet Train Reservation ถึง 21 ธ.ค. 2026", krp: "บริษัทตัวแทนท่องเที่ยวในต่างประเทศ JR Kyushu Rail Pass Online Booking และสถานี JR Kyushu" },
];

/** ตาราง: การจองที่นั่งฟรี แถวแรกคือข้อสรุป */
const seatRows = [
  { pass: "คิวชูทั้งเกาะ", free: "ไม่จำกัด", after: "—", yufuin: "✓ จองที่นั่งได้ไม่จำกัดจำนวนครั้ง" },
  { pass: "คิวชูตอนเหนือ", free: "สูงสุด 6 ครั้ง", after: "ซื้อตั๋วด่วนพิเศษแยกทุกขบวน", yufuin: "✓ จอง Yufuin no Mori แต่ละครั้งใช้ 1 ใน 6 ครั้ง" },
  { pass: "คิวชูตอนใต้", free: "สูงสุด 6 ครั้ง", after: "ซื้อตั๋วด่วนพิเศษแยกทุกขบวน", yufuin: "✗ ใช้ไม่ได้" },
  { pass: "ที่นั่งที่จองล่วงหน้าบน JR Kyushu Rail Pass Online Booking", free: "ไม่นับรวมใน 6 ครั้ง", after: "ช่วงละ ¥1,000 (ขบวน D&S ¥1,500)", yufuin: "KRP Option Ticket ที่ต้องชำระค่าธรรมเนียม" },
];

/** ตาราง: ควรซื้อพาสแบบไหน (4 แบบ) แถวแรกคือคำแนะนำ */
const chooseRows = [
  {
    pass: "แนะนำ",
    price: "คิวชูตอนเหนือ ¥15,000 (3 วัน) สำหรับฟุกุโอกะ ยูฟุอิน เบปปุ นางาซากิ",
    days: "3 หรือ 5",
    ends: "ซื้อคิวชูทั้งเกาะเฉพาะเมื่อมีคาโกชิมะชูโอหรือมิยาซากิในเส้นทาง",
    seats: "จองฟรี 6 ครั้งพอสำหรับทริป 3 วันส่วนใหญ่",
    fits: "Fukuoka Wide เลิกขายแล้ว ถ้าเที่ยวรอบฟุกุโอกะ 2 วัน ตอนนี้คือ Mobile Pass ¥3,500",
  },
  {
    pass: "พาสคิวชูทั้งเกาะ",
    price: "¥22,000 / ¥24,000 / ¥26,000",
    days: "3 / 5 / 7 วันติดต่อกัน",
    ends: "ชิโมโนเซกิ คาโกชิมะชูโอ มิยาซากิ นางาซากิ ชินคันเซ็นคิวชูฮากาตะ–คาโกชิมะชูโอ",
    seats: "ไม่จำกัด",
    fits: "ฮากาตะ ⇄ คาโกชิมะชูโอ หรือเที่ยวรอบคิวชู 1 สัปดาห์",
  },
  {
    pass: "พาสคิวชูตอนเหนือ",
    price: "¥15,000 / ¥17,000",
    days: "3 / 5 วันติดต่อกัน",
    ends: "คุมาโมโตะ / มิสุมิทางใต้ โออิตะทางตะวันออก นางาซากิและซาเซโบะทางตะวันตก ชินคันเซ็นคิวชูฮากาตะ–คุมาโมโตะ",
    seats: "สูงสุด 6 ครั้ง",
    fits: "ฟุกุโอกะ กับนางาซากิ ยูฟุอิน เบปปุ หรือคุมาโมโตะ",
  },
  {
    pass: "พาสคิวชูตอนใต้",
    price: "¥12,000",
    days: "3 วันติดต่อกัน",
    ends: "คุมาโมโตะและโออิตะทางเหนือ คาโกชิมะชูโอ มิยาซากิ ชินคันเซ็นคิวชูคุมาโมโตะ–คาโกชิมะชูโอ",
    seats: "สูงสุด 6 ครั้ง",
    fits: "คุมาโมโตะ คาโกชิมะ และมิยาซากิ โดยไม่ผ่านฮากาตะ",
  },
  {
    pass: "JR Kyushu Rail Pass (Fukuoka Wide) → JR Kyushu Mobile Pass พื้นที่ Fukuoka Wide",
    price: "พาสเดิมเลิกขาย 31 มี.ค. 2024 · Mobile Pass ¥3,500",
    days: "2 วันติดต่อกัน",
    ends: "โมจิโกะ รถไฟด่วนพิเศษถึงยูกุฮาชิ โทสุ และคุรุเมะ ไม่รวมชินคันเซ็น",
    seats: "ไม่มี: เฉพาะที่นั่งแบบไม่ระบุที่นั่ง",
    fits: "เที่ยวรอบฟุกุโอกะ (โคคุระ โมจิโกะ) ด้วยรถไฟธรรมดาหรือรถไฟด่วนพิเศษแบบไม่ระบุที่นั่ง",
  },
];

/** ตาราง: การจองที่นั่งและการคืนเงิน แถวแรกคือข้อสรุป */
const seatRefundRows = [
  {
    item: "แนะนำ",
    where: "จองที่เคาน์เตอร์จำหน่ายตั๋วหรือเครื่องจองที่นั่งของ JR Kyushu",
    cost: "ฟรี",
    limit: "คืนเงินพาสได้เฉพาะก่อนเริ่มใช้ หักค่าธรรมเนียม 10%",
  },
  {
    item: "จองที่นั่งในคิวชู",
    where: "เคาน์เตอร์ Midori-no-madoguchi หรือเครื่องขายตั๋วแบบระบุที่นั่ง",
    cost: "ฟรี",
    limit: "คิวชูทั้งเกาะไม่จำกัด คิวชูตอนเหนือและตอนใต้สูงสุด 6 ครั้ง จากนั้นซื้อตั๋วด่วนพิเศษแยกทุกขบวน",
  },
  {
    item: "จองที่นั่งล่วงหน้าออนไลน์ (KRP Option Ticket)",
    where: "JR KYUSHU RAIL PASS Online Booking",
    cost: "ช่วงละ ¥1,000 (ชินคันเซ็น รถไฟด่วนพิเศษ รถไฟเร็ว) ขบวนท่องเที่ยว D&S ¥1,500 เด็กครึ่งราคา",
    limit: "ไม่นับรวมใน 6 ครั้ง ที่นั่งต่อขบวนมีจำนวนจำกัด",
  },
  {
    item: "พาสที่ซื้อผ่าน Online Booking",
    where: "ขอคืนเงินบน Online Booking",
    cost: "10% ของราคา",
    limit: "ภายใน 23:00 ของวันแรกที่ใช้",
  },
  {
    item: "พาสที่ออกที่เคาน์เตอร์ JR Kyushu",
    where: "เคาน์เตอร์ที่ออกพาส",
    cost: "10% ของราคา",
    limit: "ถึงวันก่อนวันแรกที่ใช้ ตั้งแต่วันแรกคืนเงินไม่ได้",
  },
  {
    item: "ใบแลกจากบริษัทตัวแทนในต่างประเทศ (เช่น Klook)",
    where: "บริษัทที่ซื้อ",
    cost: "ตามเงื่อนไขของบริษัทนั้น",
    limit: "JR Kyushu ไม่คืนเงินใบแลกเหล่านี้",
  },
  {
    item: "ที่นั่งที่จองออนไลน์และยังไม่ได้รับตั๋ว",
    where: "Online Booking",
    cost: "¥340",
    limit: "ก่อนรถไฟออก",
  },
  {
    item: "ตั๋วที่นั่งที่รับแล้ว",
    where: "Midori-no-madoguchi",
    cost: "¥340 ถึง 2 วันก่อนเดินทาง ตั้งแต่วันก่อนเดินทาง 30% (ขั้นต่ำ ¥340)",
    limit: "ก่อนรถไฟออก",
  },
];

/** ตาราง 2: ค่าโดยสารเที่ยวเดียวปกติของ JR Kyushu ที่พาสต้องเทียบด้วย */
const fareRows = [
  { route: "ฮากาตะ → คาโกชิมะชูโอ (ชินคันเซ็นคิวชู)", regular: "¥11,950", ret: "¥23,900", online: "¥11,200 (Kyushu Net Hayatoku 7)" },
  { route: "ฮากาตะ → นางาซากิ (Relay Kamome + Kamome)", regular: "¥6,490", ret: "¥12,980", online: "¥3,400 (Watashitachi mo Kamome Hayatoku 7)" },
  { route: "ฮากาตะ → ยูฟุอิน (Yufuin no Mori)", regular: "¥6,130", ret: "¥12,260", online: "¥5,600 (Kyushu Net Kippu)" },
  { route: "ฮากาตะ → เบปปุ (Sonic)", regular: "¥6,910", ret: "¥13,820", online: "¥3,800 (2-mai Kippu ต่อใบ จากชุด 2 ใบ)" },
  { route: "ฮากาตะ → คุมาโมโตะ (ชินคันเซ็นคิวชู)", regular: "¥5,840", ret: "¥11,680", online: "¥3,900–¥4,800 (Kyushu Net Hayatoku 7)" },
  { route: "คุมาโมโตะ → คาโกชิมะชูโอ (ชินคันเซ็นคิวชู)", regular: "¥7,970", ret: "¥15,940", online: "¥7,440 (Kyushu Net Kippu)" },
];

/** ตาราง 3: ความคุ้มค่าตามแผนการเดินทางที่คนวางจริง แถวแรกคือคำแนะนำ */
const worthRows = [
  {
    plan: "แนะนำ: ฮากาตะ → ยูฟุอิน → เบปปุ → ฮากาตะ และนางาซากิไปกลับ ภายใน 3 วัน",
    tickets: "¥26,020",
    pass: "คิวชูตอนเหนือ 3 วัน ¥15,000",
    verdict: "✓ ใช้พาสประหยัดได้ ¥11,020",
  },
  {
    plan: "ฮากาตะ → ยูฟุอิน (Yufuin no Mori), เบปปุ → ฮากาตะ (Sonic) ส่วนยูฟุอิน–เบปปุนั่งรถบัส",
    tickets: "¥13,040",
    pass: "คิวชูตอนเหนือ 3 วัน ¥15,000",
    verdict: "✗ ซื้อตั๋วแยกถูกกว่า ¥1,960",
  },
  {
    plan: "ฮากาตะ ⇄ นางาซากิ และฮากาตะ ⇄ ยูฟุอิน ภายใน 3–5 วัน",
    tickets: "¥25,240",
    pass: "คิวชูตอนเหนือ 3 วัน ¥15,000 (5 วัน ¥17,000)",
    verdict: "✓ ใช้พาสประหยัดได้ ¥8,240 ขึ้นไป",
  },
  {
    plan: "ฮากาตะ ⇄ คาโกชิมะชูโอ ไปกลับ",
    tickets: "¥23,900",
    pass: "คิวชูทั้งเกาะ 3 วัน ¥22,000",
    verdict: "✓ ใช้พาสประหยัดได้ ¥1,900",
  },
  {
    plan: "หนึ่งสัปดาห์: นางาซากิ ยูฟุอิน และคาโกชิมะ ไปกลับจากฮากาตะ",
    tickets: "¥49,140",
    pass: "คิวชูทั้งเกาะ 7 วัน ¥26,000",
    verdict: "✓ ใช้พาสประหยัดได้ ¥23,140",
  },
  {
    plan: "คุมาโมโตะ ⇄ คาโกชิมะชูโอ ไปกลับ",
    tickets: "¥15,940",
    pass: "คิวชูตอนใต้ 3 วัน ¥12,000",
    verdict: "✓ ใช้พาสประหยัดได้ ¥3,940",
  },
  {
    plan: "ฮากาตะ ⇄ นางาซากิ ไปกลับอย่างเดียว",
    tickets: "¥12,980",
    pass: "คิวชูตอนเหนือ 3 วัน ¥15,000",
    verdict: "✗ ซื้อตั๋วแยกถูกกว่า ¥2,020",
  },
  {
    plan: "ฮากาตะ ⇄ ยูฟุอิน ไปกลับอย่างเดียว",
    tickets: "¥12,260",
    pass: "คิวชูตอนเหนือ 3 วัน ¥15,000",
    verdict: "✗ ซื้อตั๋วแยกถูกกว่า ¥2,740",
  },
];

/** ตาราง 4: พาสแต่ละแบบใช้กับรถไฟอะไรได้ ตามที่ JR Kyushu ระบุ */
const coverageRows = [
  {
    service: "ชินคันเซ็นคิวชู (Mizuho, Sakura, Tsubame)",
    all: "✓ ฮากาตะ–คาโกชิมะชูโอ",
    north: "△ เฉพาะฮากาตะ–คุมาโมโตะ",
    south: "△ เฉพาะคุมาโมโตะ–คาโกชิมะชูโอ",
  },
  { service: "ชินคันเซ็นนิชิคิวชู (Kamome ไปนางาซากิ)", all: "✓", north: "✓", south: "✗" },
  { service: "Yufuin no Mori, Sonic และรถไฟด่วนพิเศษส่วนใหญ่", all: "✓", north: "✓", south: "✗ (ใช้ได้เฉพาะบางขบวน เช่น Aso Boy!, A-Train และ Kyushu Odan Tokkyu)" },
  { service: "จองแบบระบุที่นั่งฟรี", all: "ไม่จำกัด", north: "สูงสุด 6 ครั้ง", south: "สูงสุด 6 ครั้ง" },
  { service: "ชินคันเซ็นซันโย ฮากาตะ–โคคุระ", all: "✗", north: "✗", south: "✗" },
  { service: "รถไฟท่องเที่ยว 36+3", all: "ต้องชำระค่าโดยสารเพิ่มเติมสำหรับ Green Car", north: "ต้องชำระค่าโดยสารเพิ่มเติมสำหรับ Green Car", south: "ต้องชำระค่าโดยสารเพิ่มเติมสำหรับ Green Car" },
  { service: "Seven Stars, Aru Ressha, Kanpachi/Ichiroku", all: "✗", north: "✗", south: "✗" },
  { service: "รถบัส JR Kyushu รถไฟใต้ดินฟุกุโอกะ และรถไฟบริษัทอื่น", all: "✗", north: "✗", south: "✗" },
];

const faqItems: FaqItem[] = [
  {
    q: "JR Kyushu Rail Pass ปี 2026 ราคาเท่าไร",
    a: "คิวชูทั้งเกาะ 3 วัน ¥22,000, 5 วัน ¥24,000 และ 7 วัน ¥26,000 พาสคิวชูตอนเหนือ 3 วัน ¥15,000 และ 5 วัน ¥17,000 คิวชูตอนใต้ 3 วัน ¥12,000 (ตรวจสอบข้อมูลจาก JR Kyushu เมื่อ 16 ธันวาคม 2026 เด็กอายุ 6–11 ปีจ่ายครึ่งราคา และต้องใช้วันติดต่อกัน) ราคานี้ใช้ตั้งแต่ 1 เมษายน 2025 และไม่เปลี่ยนในวันที่ 1 ตุลาคม 2026 ซึ่งมีเพียง Japan Rail Pass ทั่วประเทศที่ขึ้นราคา ส่วน Rail Pass Online Booking ของ JR Kyushu เองขายถูกกว่าแบบละ ¥1,000",
  },
  {
    q: "พาสคิวชูตอนเหนือ (JR Northern Kyushu Pass) คุ้มไหม",
    a: "คุ้มถ้าเดินทางระยะไกลแบบไป-กลับ 2 ครั้ง ฮากาตะ ⇄ นางาซากิ บวกฮากาตะ ⇄ ยูฟุอิน รวม ¥25,240 ตามค่าโดยสารปกติของ JR Kyushu เทียบกับพาสคิวชูตอนเหนือ 3 วัน ¥15,000 (5 วัน ¥17,000) ถ้าไปกลับนางาซากิหรือยูฟุอินแค่เที่ยวเดียว (¥12,980 หรือ ¥12,260) ซื้อตั๋วแยกจะถูกกว่า พาสนี้ใช้ได้ในคุมาโมโตะ / มิสุมิ และพื้นที่ทางเหนือของโออิตะ รวมชินคันเซ็นคิวชูฮากาตะ–คุมาโมโตะและชินคันเซ็นนิชิคิวชู จองที่นั่งฟรีได้สูงสุด 6 ครั้ง",
  },
  {
    q: "JR Kyushu Rail Pass ใช้เดินทางฮากาตะไปโคคุระได้ไหม",
    a: "ใช้กับชินคันเซ็นไม่ได้ ช่วงฮากาตะ–โคคุระเป็นชินคันเซ็นซันโยของ JR West และ JR Kyushu Rail Pass ทุกแบบใช้ไม่ได้ ส่วนรถไฟสายปกติของ JR Kyushu ระหว่างฮากาตะกับโคคุระ รวมรถไฟด่วนพิเศษ Sonic ใช้ได้กับพาสคิวชูทั้งเกาะและคิวชูตอนเหนือ",
  },
  {
    q: "JR Kyushu Rail Pass ขอคืนเงินได้ไหม",
    a: "ได้เฉพาะก่อนเริ่มใช้ หักค่าธรรมเนียม 10% พาสที่ซื้อผ่าน JR KYUSHU RAIL PASS Online Booking ขอคืนเงินบนเว็บนั้นได้ถึง 23:00 ของวันแรกที่ใช้ ส่วนพาสที่ออกที่เคาน์เตอร์ JR Kyushu ขอคืนที่เคาน์เตอร์นั้นได้ถึงวันก่อนวันแรกที่ใช้ ใบแลกจากบริษัทตัวแทนในต่างประเทศต้องขอคืนกับบริษัทนั้น เมื่อเริ่มใช้พาสแล้วคืนเงินไม่ได้ (ตรวจสอบข้อมูลจาก JR Kyushu เมื่อ 16 ธันวาคม 2026)",
  },
  {
    q: "ใช้ JR Kyushu Rail Pass นั่ง Yufuin no Mori ได้ไหม",
    a: "ได้ ใช้ได้กับพาสคิวชูทั้งเกาะและคิวชูตอนเหนือ แต่พาสคิวชูตอนใต้ใช้ไม่ได้ Yufuin no Mori ต้องจองทุกที่นั่ง คิวชูทั้งเกาะจองฟรีไม่จำกัด ส่วนสำหรับพาสคิวชูตอนเหนือ การจองที่นั่งแต่ละครั้งจะนับรวมในโควตาจองฟรี 6 ครั้ง ถ้าไม่มีพาส ฮากาตะไปยูฟุอินราคาเที่ยวเดียว ¥6,130 ตามค่าโดยสารแบบระบุที่นั่งปกติของ JR Kyushu",
  },
];

const SAME_DAY_TH: Partial<KlookSameDayCard>[] = [
  {
    label: "โรงแรมใกล้สถานีฮากาตะ",
    kind: "โรงแรม",
    ctaLabel: "ดูโรงแรมย่านฮากาตะ →",
    why: "ทั้งรถไฟชินคันเซ็นคิวชู รถไฟ Relay Kamome สำหรับเดินทางไปนางาซากิ และรถไฟ Yufuin no Mori ต่างออกจากสถานีฮากาตะ",
  },
  {
    label: "ทัวร์คิวชู 1 วัน: รถไฟ Yufuin no Mori ยูฟุอิน วัดเนียวรินจิ ดาไซฟุ และบ่อนรกเบปปุ",
    kind: "ทัวร์ 1 วัน",
    ctaLabel: "ดูทัวร์ยูฟุอินและเบปปุ →",
    why: "หากเดินทางจากฟุกุโอกะไปเที่ยวเฉพาะยูฟุอินและเบปปุ ทัวร์รถบัส 1 วันอาจถูกกว่าพาส 3 วัน",
  },
  {
    label: "ทัวร์นางาซากิกลุ่มเล็ก 1 วันจากฟุกุโอกะ",
    kind: "ทัวร์ 1 วัน",
    ctaLabel: "ดูทัวร์นางาซากิ 1 วัน →",
    why: "ออกจากสถานีฮากาตะ 8:00 กลับประมาณ 18:00 แวะพิพิธภัณฑ์ระเบิดปรมาณู สวนสันติภาพ และสวนโกลเวอร์",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    kind: "eSIM",
    ctaLabel: "ดู eSIM ของ Klook →",
    why: "การจองที่นั่งผ่านเว็บไซต์ JR Kyushu และการตรวจสอบเวลาทำการของจุดแลกพาสต้องใช้อินเทอร์เน็ต จึงควรมีอินเทอร์เน็ตมือถือตั้งแต่เดินทางถึง",
  },
];
const sameDayCards: KlookSameDayCard[] = jrKyushuSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_TH[i] ?? {}),
);

const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR Kyushu Rail Pass (คิวชูตอนเหนือ คิวชูตอนใต้ หรือคิวชูทั้งเกาะ)",
    ctaLabel: "ดูพาส JR Kyushu →",
    why: "JR Kyushu ระบุ Klook เป็นหนึ่งในช่องทางซื้อพาสจากต่างประเทศ ซื้อเมื่อคำนวณเส้นทางแล้วพาสคุ้มกว่า และดูจุดแลกใบยืนยันการจองในหน้าจอง",
  },
  {
    label: "โรงแรมใกล้สถานีฮากาตะ",
    ctaLabel: "ดูโรงแรมย่านฮากาตะ →",
    why: "การเดินทางด้วยพาส JR Kyushu ในพื้นที่คิวชูตอนเหนือทั้งหมดเริ่มต้นที่ฮากาตะ ชินคันเซ็นคิวชู Relay Kamome ไปนางาซากิ และ Yufuin no Mori ออกจากสถานีนี้",
  },
  {
    label: "ทัวร์คิวชู 1 วัน: รถไฟ Yufuin no Mori ยูฟุอิน วัดเนียวรินจิ ดาไซฟุ และบ่อนรกเบปปุ",
    ctaLabel: "ดูทัวร์ยูฟุอินและเบปปุ →",
    why: "หากเดินทางจากฟุกุโอกะไปเที่ยวเฉพาะยูฟุอินและเบปปุ ทัวร์รถบัส 1 วันอาจถูกกว่าพาส 3 วัน ควรเทียบราคาทั้งสองก่อนซื้อ",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM ของ Klook →",
    why: "การจองที่นั่งผ่านเว็บไซต์ JR Kyushu และการตรวจสอบเวลาทำการของจุดแลกพาสต้องใช้อินเทอร์เน็ต จึงควรมีอินเทอร์เน็ตมือถือตั้งแต่เดินทางถึงฟุกุโอกะ",
  },
];
const tripPrepItems: KlookTripPrepItem[] = jrKyushuPassTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_TH[i] ?? {}),
);

const tours = [
  withKlookLocale(jrKyushuRailPass, LOCALE, {
    title: "JR Kyushu Rail Pass (คิวชูตอนเหนือ คิวชูตอนใต้ หรือคิวชูทั้งเกาะ)",
    desc: "3, 5 หรือ 7 วันตามพื้นที่ สำหรับผู้ถือหนังสือเดินทางต่างชาติที่มีตราประทับ Temporary Visitor คู่มือของ Klook ระบุว่าพาสคิวชูตอนเหนือใช้เดินทางในฮากาตะ ยูฟุอิน และเบปปุได้",
  }),
  withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
    title: "ทัวร์คิวชู 1 วัน: รถไฟ Yufuin no Mori ยูฟุอิน วัดเนียวรินจิ ดาไซฟุ และบ่อนรกเบปปุ",
    desc: "ทัวร์แบบกลุ่ม 10.5 ชั่วโมงจากฟุกุโอกะ แผนการเดินทางหนึ่งรวมการเข้าชมบ่อนรก Umi Jigoku และการนั่งรถไฟ Yufuin no Mori อีกเส้นทางมีตั๋ว Umi Jigoku และ Kamado Jigoku",
  }),
  withKlookLocale(nagasakiSmallGroupDayTour, LOCALE, {
    title: "ทัวร์นางาซากิกลุ่มเล็ก 1 วันจากฟุกุโอกะ",
    desc: "ออกจากสถานีฮากาตะ 8:00 กลับประมาณ 18:00 แวะพิพิธภัณฑ์ระเบิดปรมาณู สวนสันติภาพ ถนนช้อปปิ้งฮามามาจิ และสวนโกลเวอร์",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: TITLE }];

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

export default function ThJrKyushuRailPassPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            ราคาพาสทั้ง 3 ประเภท สำหรับระยะเวลา 3, 5 และ 7 วัน พร้อมวิธีเลือกพาสให้เหมาะกับเส้นทางของคุณ จุดคุ้มทุนเมื่อเทียบกับค่าโดยสารปกติของ JR Kyushu สำหรับการเดินทางไปคาโกชิมะ นางาซากิ และยูฟุอิน และสถานที่แลกใบยืนยันการจองเป็นพาส
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาเมื่อ ${CHECKED}`, "ตัวเลขจาก JR Kyushu อย่างเป็นทางการ", "คำนวณความคุ้มค่าจากเส้นทางจริง"].map((t) => (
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
            <span className={styles.verdictLabel}>สรุปสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>คิวชูตอนเหนือ 3 / 5 วัน</p>
                <p className={styles.verdictStatValue}>¥15,000 / ¥17,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>คิวชูทั้งเกาะ 3 / 5 / 7 วัน</p>
                <p className={styles.verdictStatValue}>¥22,000–¥26,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>คิวชูตอนใต้ 3 วัน</p>
                <p className={styles.verdictStatValue}>¥12,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เริ่มคุ้มเมื่อ</p>
                <p className={styles.verdictStatValue}>เดินทางระยะไกลแบบไป-กลับ 2 ครั้งขึ้นไป</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR Kyushu Rail Pass</strong> (พาสรถไฟ JR คิวชู) ราคา <strong>¥22,000 / ¥24,000 / ¥26,000</strong> สำหรับคิวชูทั้งเกาะ 3 / 5 / 7 วัน <strong>¥15,000 / ¥17,000</strong> สำหรับพาสคิวชูตอนเหนือ 3 / 5 วัน และ <strong>¥12,000</strong> สำหรับคิวชูตอนใต้ 3 วัน ต้องใช้วันติดต่อกัน และเด็กอายุ 6–11 ปีจ่ายครึ่งราคา (ตรวจสอบข้อมูลจาก JR Kyushu เมื่อ {CHECKED}) ซื้อ<strong>คิวชูทั้งเกาะ</strong>ถ้านั่งฮากาตะ ⇄ คาโกชิมะชูโอไปกลับ (ซื้อตั๋วแยก ¥23,900) และซื้อ<strong>พาสคิวชูตอนเหนือ</strong>สำหรับฟุกุโอกะ เบปปุ ยูฟุอิน และนางาซากิ ราคานี้ไม่เปลี่ยนตั้งแต่ 1 เมษายน 2025 การปรับขึ้นราคาเมื่อวันที่ 1 ตุลาคม 2026 มีผลเฉพาะ Japan Rail Pass แบบทั่วประเทศ และหากซื้อพาสผ่านเว็บไซต์ของ JR Kyushu โดยตรง จะได้ราคาถูกกว่า ¥1,000 สำหรับพาสแต่ละประเภท
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ดู JR Kyushu Rail Pass บน Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="จองพร้อมพาส: ที่พักย่านฮากาตะ ทัวร์ 1 วัน และอินเทอร์เน็ตมือถือ" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>JR Kyushu Rail Pass ปี 2026 ราคาเท่าไร</h2>
          <p className={styles.bodyText}>
            ราคาสำหรับผู้ใหญ่อยู่ที่ ¥12,000 ถึง ¥26,000 ขึ้นอยู่กับพื้นที่และจำนวนวันใช้งาน เด็กอายุ 6–11 ปีจ่ายครึ่งราคา ถ้าไปฟุกุโอกะ ยูฟุอิน และเบปปุ ให้ซื้อ<strong>พาสคิวชูตอนเหนือ</strong> (3 วัน ¥15,000, 5 วัน ¥17,000) ส่วนชินคันเซ็นฮากาตะ ⇄ คาโกชิมะชูโอไปกลับต้องใช้<strong>คิวชูทั้งเกาะ</strong> เริ่มต้น ¥22,000
          </p>
          <Table head={["พาส", "3 วัน (ผู้ใหญ่ / เด็ก)", "5 วัน (ผู้ใหญ่ / เด็ก)", "7 วัน (ผู้ใหญ่ / เด็ก)", "ราคาผู้ใหญ่เมื่อจองออนไลน์กับ JR Kyushu"]}>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.d3}</td>
                <td className={styles.tdPrice}>{row.d5}</td>
                <td className={styles.tdPrice}>{row.d7}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.online}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจาก{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>หน้าพาสของ JR Kyushu</a> ({OFFICIAL}) และราคาจองออนไลน์ใน{" "}
            <a href={GUIDEBOOK} target="_blank" rel="noopener" style={sourceLink}>คู่มือพาสของ JR Kyushu</a> (ฉบับวันที่ 1 เมษายน 2026) เมื่อ {CHECKED_ISO} ราคาสำหรับเด็กใช้กับเด็กอายุ 6–11 ปี และต้องใช้พาสติดต่อกันตามจำนวนวันที่กำหนด JR Kyushu ยังขาย JR Kyushu Mobile Pass 2 วันสำหรับฟุกุโอกะและบริเวณใกล้เคียงในราคา ¥3,500
          </p>
          <div style={{ marginTop: "1rem" }}>
            <Table head={["พาส", "พื้นที่"]}>
              {areaRows.map((row) => (
                <tr key={row.pass}>
                  <td className={styles.tdProvider}>{row.pass}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.area}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            พาสคุ้มไหม ลองนำค่าโดยสารปกติแบบเที่ยวเดียวมาคูณกับจำนวนเที่ยวที่เดินทาง แล้วเปรียบเทียบกับราคาพาสที่ถูกที่สุดซึ่งใช้กับเส้นทางนั้นได้:
          </p>
          <Table head={["ทริป", "ค่าโดยสารปกติเที่ยวเดียว", "จำนวนเที่ยว", "รวมค่าตั๋ว", "พาส", "ผลลัพธ์"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.trip}>
                <td className={styles.tdProvider}>{row.trip}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.rides}</td>
                <td className={styles.tdPrice}>{row.total}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.result}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลเมื่อ {CHECKED_ISO} ค่าโดยสารปกติสำหรับผู้ใหญ่ (ค่าโดยสารพื้นฐานรวมค่าที่นั่งแบบระบุที่นั่งในช่วงปกติ) จาก{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>คู่มือการปรับค่าโดยสารเดือนเมษายน 2025 ของ JR Kyushu</a> ({FARE_SOURCE}) ราคาพาสจาก {OFFICIAL}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู JR Kyushu Rail Pass บน Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>จองควบคู่กับพาสสำหรับทริปเดียวกัน:</strong> ที่พักใกล้สถานีฮากาตะ ทัวร์รถบัสยูฟุอินและเบปปุ 1 วัน หรือทัวร์นางาซากิ 1 วันจากฮากาตะ (แต่ละทัวร์สามารถใช้เป็นทางเลือกแทนการเดินทางด้วยพาสได้ 1 วัน) และ eSIM ญี่ปุ่นสำหรับแอปรถไฟและการจองที่นั่งระหว่างทาง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              โรงแรมใกล้สถานีฮากาตะ →
            </KlookLink>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์ยูฟุอินและเบปปุ 1 วันจากฟุกุโอกะ →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์นางาซากิ 1 วันจากฮากาตะ →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              eSIM ญี่ปุ่นของ Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection} id="which-pass">
          <span className={styles.sectionLabel}>เลือกพาสแบบไหน</span>
          <h2 className={styles.sectionTitle}>ควรซื้อ JR Kyushu Rail Pass แบบไหน</h2>
          <p className={styles.bodyText}>
            ซื้อ<strong>พาสคิวชูตอนเหนือ</strong> (3 วัน ¥15,000) สำหรับฟุกุโอกะ เบปปุ ยูฟุอิน และนางาซากิ และซื้อ<strong>คิวชูทั้งเกาะ</strong> (3 วัน ¥22,000) ทันทีที่มีคาโกชิมะชูโอหรือมิยาซากิในเส้นทาง เพราะแค่ฮากาตะ ⇄ คาโกชิมะชูโอไปกลับ ตั๋วปกติก็ ¥23,900 แล้ว ส่วน JR Kyushu Rail Pass (Fukuoka Wide) แบบเดิมเลิกขายแล้ว JR Kyushu หยุดขายหลังวันที่ 31 มีนาคม 2024 และพื้นที่ฟุกุโอกะตอนนี้เป็น Mobile Pass 2 วัน ¥3,500 สำหรับที่นั่งแบบไม่ระบุที่นั่ง
          </p>
          <Table head={["พาส", "ราคาผู้ใหญ่", "จำนวนวัน", "ขอบเขตพื้นที่", "จองที่นั่งฟรี", "เหมาะกับ"]}>
            {chooseRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.days}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.ends}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.seats}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.fits}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจาก{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>หน้าพาสของ JR Kyushu</a> ({OFFICIAL}){" "}
            <a href={MOBILE_PASS} target="_blank" rel="noopener" style={sourceLink}>JR Kyushu Mobile Pass</a> ({MOBILE_PASS}) และประกาศเลิกขายวันที่ 1 มีนาคม 2024 ใน{" "}
            <a href={NEWS} target="_blank" rel="noopener" style={sourceLink}>ข่าวของ JR Kyushu</a> ({NEWS}) เมื่อ {CHECKED_ISO} เด็กอายุ 6–11 ปีจ่ายครึ่งราคา Mobile Pass ใช้โดยแสดงหน้าจอโทรศัพท์ที่ประตูตรวจตั๋วที่มีเจ้าหน้าที่ และใช้กับชินคันเซ็นไม่ได้ รวมถึงช่วงฮากาตะ–คุรุเมะ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR Kyushu Rail Pass (คิวชูทั้งเกาะ เหนือ ใต้) บน Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>คืนไหนพักที่ไหน:</strong> ทริปด้วย JR Kyushu Rail Pass มักพักที่ฮากาตะ ต่อด้วยเบปปุบนเส้นทาง Sonic หรือ Yufuin no Mori และคาโกชิมะชูโอที่ปลายชินคันเซ็นถ้าใช้คิวชูทั้งเกาะ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            {(
              [
                ["fukuoka", "โรงแรมฟุกุโอกะบน Agoda →"],
                ["beppu", "โรงแรมเบปปุบน Agoda →"],
                ["kagoshima", "โรงแรมคาโกชิมะบน Agoda →"],
              ] as const
            ).map(([city, label]) => (
              <a
                key={city}
                href={agodaCityUrl(city, LOCALE, "th-jr-kyushu-rail-pass")}
                target="_blank"
                rel="sponsored nofollow noopener"
                data-partner="agoda"
                data-product-type="hotel"
                className={styles.pickCta}
              >
                {label}
              </a>
            ))}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              eSIM ญี่ปุ่นของ Klook →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock
          city="fukuoka"
          areas={["hakata", "beppu", "kagoshima"]}
          heading="พักที่ไหนดีเมื่อใช้ JR Kyushu Rail Pass: ฮากาตะ เบปปุ คาโกชิมะ"
          intro="โรงแรมแต่ละจุดจอดบน Agoda และ Klook พร้อมรายการโรงแรมของ Trip.com ในเมืองเดียวกัน"
          mapArea="hakata"
        />

        <section className={styles.bodySection} id="northern-kyushu-pass">
          <span className={styles.sectionLabel}>พาสคิวชูตอนเหนือ</span>
          <h2 className={styles.sectionTitle}>พาสคิวชูตอนเหนือ (JR Northern Kyushu Pass) คุ้มไหม</h2>
          <p className={styles.bodyText}>
            คุ้มถ้าเดินทางระยะไกลแบบไป-กลับ 2 ครั้งภายใน 3 ถึง 5 วัน ฮากาตะ ⇄ นางาซากิ บวกฮากาตะ ⇄ ยูฟุอิน รวม ¥25,240 ตามค่าโดยสารปกติของ JR Kyushu เทียบกับ<strong>พาสคิวชูตอนเหนือ</strong> 3 วัน ¥15,000 (5 วัน ¥17,000) ถ้าไปกลับนางาซากิหรือยูฟุอินแค่เที่ยวเดียว (¥12,980 หรือ ¥12,260) ซื้อตั๋วแยกจะถูกกว่า
          </p>
          <p className={styles.bodyText}>
            พาสนี้ใช้กับรถไฟ JR Kyushu ตั้งแต่คุมาโมโตะ / มิสุมิขึ้นไปทางเหนือ และพื้นที่ทางเหนือของโออิตะ ได้แก่ ชินคันเซ็นคิวชูฮากาตะ–คุมาโมโตะ ชินคันเซ็นนิชิคิวชูไปนางาซากิ Sonic ไปเบปปุและโออิตะ และ Yufuin no Mori จองที่นั่งฟรีได้สูงสุด 6 ครั้ง คาโกชิมะชูโอ มิยาซากิ และรถไฟด่วนพิเศษ Nichirin, Ibusuki no Tamatebako, Umisachi Yamasachi และ Kirishima อยู่นอกพื้นที่ และเช่นเดียวกับพาสทุกแบบ ใช้กับชินคันเซ็นช่วงฮากาตะ–โคคุระไม่ได้{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคิวชู 5 วัน (ภาษาอังกฤษ)</Link>{" "}
            คำนวณทริปด้วยพาสคิวชูตอนเหนือเป็นรายวัน
          </p>
        </section>

        <section className={styles.comparisonSection} id="oct-2026-pass">
          <span className={styles.sectionLabel}>การเปลี่ยนแปลงปี 2025 และ 2026</span>
          <h2 className={styles.sectionTitle}>JR Kyushu Rail Pass เปลี่ยนในวันที่ 1 ตุลาคม 2026 หรือไม่</h2>
          <p className={styles.bodyText}>
            ไม่มีการเปลี่ยนแปลงราคา การปรับราคาวันที่ 1 ตุลาคม 2026 ซึ่ง JR Group ประกาศเมื่อ 9 เมษายน 2026 เป็นของ <strong>Japan Rail Pass</strong> ทั่วประเทศ (ตู้โดยสารชั้นปกติ 7 / 14 / 21 วัน ¥50,000 / ¥80,000 / ¥100,000 → ¥53,000 / ¥84,000 / ¥105,000) JR Kyushu Rail Pass ยังใช้ราคาที่ JR Kyushu กำหนดเมื่อ <strong>1 เมษายน 2025</strong> โดยในการปรับราคาครั้งนั้น พาสทุกประเภทมีราคาสูงขึ้น ¥1,000 ถึง ¥3,000 นอกจากนี้ วันที่ 1 ตุลาคม 2026 ยังมีพาสสำหรับในประเทศอีกแบบหนึ่งแยกต่างหาก คือ <strong>&ldquo;Kyushu de Aou&rdquo; (九州であおう)</strong> ราคา ¥23,000 สำหรับ 3 วัน ใช้กับ JR Kyushu ได้ทุกสาย เฉพาะแบบไม่ระบุที่นั่ง จำหน่ายถึงวันที่ 21 ธันวาคม 2026
          </p>
          <Table head={["พาส (ผู้ใหญ่)", "ก่อน 1 เม.ย. 2025", "ปัจจุบัน", "เปลี่ยนแปลง"]}>
            {changeRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.before}</td>
                <td className={styles.tdPrice}>{row.after}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            เปรียบเทียบพาส Kyushu de Aou ที่เริ่มใช้ได้ตั้งแต่วันที่ 1 ตุลาคม 2026 กับพาสคิวชูทั้งเกาะแบบ 3 วัน:
          </p>
          <Table head={["", "พาส Kyushu de Aou (1 ต.ค. – 24 ธ.ค. 2026)", "พาสคิวชูทั้งเกาะ 3 วัน"]}>
            {aouRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.aou}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.krp}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจาก{" "}
            <a href={REVISION_2025} target="_blank" rel="noopener" style={sourceLink}>ประกาศการปรับราคาเดือนเมษายน 2025 ของ JR Kyushu</a> ({REVISION_2025}){" "}
            <a href={JR_PASS_REVISION} target="_blank" rel="noopener" style={sourceLink}>ประกาศปรับราคา Japan Rail Pass ของ JR Group</a>{" "}
            บน jrkyushu.co.jp (ภาษาญี่ปุ่น เว็บจอง JAPAN RAIL PASS ยังใช้ราคาเดิมช่วงหนึ่ง) และ{" "}
            <a href={AOU_PASS} target="_blank" rel="noopener" style={sourceLink}>หน้า Kyushu de Aou ของ JR Kyushu</a> ({AOU_PASS} ภาษาญี่ปุ่น) เมื่อ {CHECKED_ISO} พาส Kyushu de Aou เปิดขายเวลา 5:30 หนึ่งเดือนก่อนวันแรกที่ใช้ และสามารถเลือกวันเริ่มใช้งานได้ถึงวันที่ 22 ธันวาคม 2026 JR Kyushu บริจาค ¥1,000 ต่อพาสผู้ใหญ่หนึ่งใบให้จังหวัดคุมาโมโตะเพื่อฟื้นฟูหลังแผ่นดินไหว พาสนี้ใช้กับชินคันเซ็นซันโยช่วงฮากาตะ–โคคุระและสายฮากาตะมินามิไม่ได้
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>จุดคุ้มทุน</span>
          <h2 className={styles.sectionTitle}>พาส JR Kyushu คุ้มไหม</h2>
          <p className={styles.bodyText}>
            คุ้มถ้าเดินทางระยะไกลแบบไป-กลับ 2 ครั้งภายใน 3 ถึง 5 วัน ไม่คุ้มหากเดินทางแบบไปเช้าเย็นกลับเพียงทริปเดียว หรือเที่ยวเฉพาะเส้นทางยูฟุอินและเบปปุ ตารางด้านล่างรวมค่าโดยสารปกติของ JR Kyushu (ตั๋วโดยสารบวกที่นั่งแบบระบุที่นั่ง ช่วงปกติ) สำหรับแผนการเดินทางที่นักเดินทางส่วนใหญ่วางไว้ การเดินทางระหว่างยูฟุอินกับเบปปุมักใช้รถบัส จึงไม่นับค่าโดยสารช่วงนี้รวมในตาราง
          </p>
          <Table head={["แผนการเดินทาง", "ตั๋วปกติ", "พาส", "สรุป"]}>
            {worthRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td className={styles.tdPrice}>{row.tickets}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            ค่าโดยสารเที่ยวเดียวที่ใช้คำนวณยอดรวมข้างต้น (ออกจากฮากาตะ ยกเว้นที่ระบุไว้):
          </p>
          <Table head={["เส้นทาง (เที่ยวเดียว)", "ค่าโดยสารปกติ", "ไปกลับ", "ค่าโดยสารออนไลน์ของ JR Kyushu"]}>
            {fareRows.map((row) => (
              <tr key={row.route}>
                <td className={styles.tdProvider}>{row.route}</td>
                <td className={styles.tdPrice}>{row.regular}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.online}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลเมื่อ {CHECKED_ISO} ({FARE_SOURCE}) ค่าโดยสารปกติคำนวณจาก{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>คู่มือการปรับค่าโดยสารเดือนเมษายน 2025 ของ JR Kyushu</a>{" "}
            ซึ่งระบุราคาตั๋วออนไลน์แต่ละประเภท พร้อมส่วนลดเมื่อเทียบกับค่าโดยสารปกติสำหรับผู้ใหญ่แบบระบุที่นั่งในช่วงปกติ ตั๋วราคาออนไลน์มีจำนวนจำกัด และบางแบบต้องจองล่วงหน้า 3 หรือ 7 วัน เด็กจ่ายครึ่งราคา
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ก่อนจ่ายเงิน</strong> ให้ตรวจสอบอีก 2 เรื่องที่ไม่ใช่ค่าโดยสาร JR Kyushu คืนเงินพาสได้เฉพาะก่อนเริ่มใช้ โดยหักค่าธรรมเนียม 10% (<a href="#refunds" style={sourceLink}>ดูกำหนดเวลาด้านล่าง</a>) และวันใช้งานต่อเนื่องกันนับจากวันเริ่ม ดังนั้นให้กำหนดวันเดินทางระยะไกลก่อน และถ้ามีช่วงใดเป็นแค่ทริปไปเช้าเย็นกลับ ตั๋วที่จองออนไลน์กับ JR Kyushu โดยตรง (ไปนางาซากิ ราคาเริ่มต้นที่ ¥3,400) อาจมีราคาถูกกว่าการซื้อพาส
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ตรวจสอบ JR Kyushu Rail Pass →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="จองในทริปเดียวกัน"
          heading="ควรจองอะไรคู่กับ JR Kyushu Rail Pass"
          intro="พาส ที่พักย่านฮากาตะ ทัวร์ที่ใช้แทนพาสได้ 1 วัน และอินเทอร์เน็ตมือถือ ราคาบน Klook เปลี่ยนตามวันที่ จึงควรเปิดหน้าจองเพื่อดูราคาของวันที่เดินทาง"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใช้โดยสารรถไฟอะไรได้บ้าง</span>
          <h2 className={styles.sectionTitle}>พาส JR Kyushu ใช้กับรถไฟขบวนไหนได้บ้าง</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ใช้กับรถไฟ JR Kyushu ในพื้นที่ของพาส รวมชินคันเซ็นและรถไฟด่วนพิเศษในตู้โดยสารชั้นปกติ สิ่งที่นักท่องเที่ยวมักมองข้ามคือรถไฟที่ไม่สามารถใช้พาสได้ ได้แก่ ชินคันเซ็นฮากาตะ–โคคุระ รถไฟท่องเที่ยวสุดหรู และรถไฟทุกสายที่ไม่ได้ให้บริการโดย JR
          </p>
          <Table head={["รถไฟหรือบริการ", "คิวชูทั้งเกาะ", "คิวชูตอนเหนือ", "คิวชูตอนใต้"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.all}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.north}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.south}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจาก{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>jrkyushu.co.jp</a>{" "}
            เมื่อ {CHECKED_ISO} คู่มือของ JR Kyushu ฉบับเดือนเมษายน 2026 ระบุว่ารถไฟสายฮิซัตสึช่วงยัตสึชิโระ–โยชิมัตสึ และโยชิมัตสึ–ฮายาโตะ งดเดินรถเนื่องจากฝนตกหนัก พาสคิวชูตอนเหนือใช้กับรถไฟด่วนพิเศษ Nichirin, Ibusuki no Tamatebako, Umisachi Yamasachi และ Kirishima ไม่ได้ การจองบนเว็บจองพาสออนไลน์ของ JR Kyushu ไม่นับรวมใน 6 ครั้งที่จองฟรี ค่าจองที่นั่งเพิ่มเติม ¥1,000 ต่อช่วงการเดินทาง (รถไฟขบวน D&S ¥1,500)
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ชินคันเซ็น</span>
          <h2 className={styles.sectionTitle}>JR Kyushu Rail Pass ใช้เดินทางฮากาตะไปโคคุระได้ไหม</h2>
          <p className={styles.bodyText}>
            ใช้กับชินคันเซ็นไม่ได้ ช่วงฮากาตะ–โคคุระเป็นชินคันเซ็นซันโยของ JR West และ JR Kyushu Rail Pass ทุกแบบใช้ไม่ได้ ส่วนรถไฟสายปกติของ JR Kyushu ระหว่างสองสถานีนี้ รวมรถไฟด่วนพิเศษ Sonic ใช้ได้กับพาสคิวชูทั้งเกาะและคิวชูตอนเหนือ และสถานีโคคุระแลกพาสทั้งสองแบบได้
          </p>
          <p className={styles.bodyText}>
            ชินคันเซ็นนิชิคิวชูใช้ได้กับพาสคิวชูทั้งเกาะและคิวชูตอนเหนือ ทั้งชินคันเซ็นนิชิคิวชู Kamome จากทาเคโอะออนเซ็นไปนางาซากิ และรถไฟด่วนพิเศษ Relay Kamome จากฮากาตะไปทาเคโอะออนเซ็น การจอง Relay Kamome ต่อ Kamome นับเป็นการจองที่นั่ง 1 ครั้ง พาสคิวชูตอนใต้ใช้ไม่ได้
          </p>
          <p className={styles.bodyText}>
            สำหรับชินคันเซ็นคิวชู คิวชูทั้งเกาะใช้ได้ตลอดสายฮากาตะ–คาโกชิมะชูโอ คิวชูตอนเหนือใช้ได้ช่วงฮากาตะ–คุมาโมโตะ และคิวชูตอนใต้ใช้ได้เฉพาะช่วงคุมาโมโตะ–คาโกชิมะชูโอ
          </p>
          <p className={styles.bodyText}>
            พาสทั้ง 3 ประเภทไม่สามารถใช้โดยสาร<strong>ชินคันเซ็นซันโยช่วงฮากาตะ–โคคุระ</strong>ได้ เนื่องจากเป็นเส้นทางที่ให้บริการโดย JR West หากเดินทางด้วยชินคันเซ็นจากโอซาก้าหรือฮิโรชิมา ต้องซื้อตั๋วแยกสำหรับการเดินทางมาถึงฮากาตะ (ค่าโดยสารบนสายนี้ดูได้ใน{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" hrefLang="en" style={linkStyle}>คู่มือชินคันเซ็นโอซาก้า–ฮิโรชิมา (ภาษาอังกฤษ)</Link>) ถ้าทริปส่วนใหญ่อยู่บนเกาะฮอนชู ให้เทียบกับ{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>JR Pass ทั่วประเทศ (ภาษาอังกฤษ)</Link>{" "}
            ซึ่งเริ่มต้น ¥53,000 สำหรับ 7 วัน
          </p>
        </section>

        <section className={styles.comparisonSection} id="seats">
          <span className={styles.sectionLabel}>Yufuin no Mori และที่นั่ง</span>
          <h2 className={styles.sectionTitle}>ใช้ JR Kyushu Rail Pass นั่ง Yufuin no Mori ได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ พาสคิวชูทั้งเกาะและคิวชูตอนเหนือใช้กับ Yufuin no Mori ได้ แต่พาสคิวชูตอนใต้ใช้ไม่ได้ รถไฟขบวนนี้ต้องจองทุกที่นั่ง จึงจำเป็นต้องจองที่นั่งก่อนโดยสาร คิวชูทั้งเกาะจองฟรีไม่จำกัด สำหรับพาสคิวชูตอนเหนือ การจองที่นั่งแต่ละครั้งจะนับรวมในโควตาจองฟรี 6 ครั้ง หากไม่ได้ใช้พาส ค่าโดยสารรถไฟ Yufuin no Mori จากฮากาตะไปยูฟุอินแบบเที่ยวเดียวอยู่ที่ ¥6,130 สำหรับตั๋วแบบระบุที่นั่งราคาปกติ หรือ ¥5,600 ถ้าซื้อ Kyushu Net Kippu ออนไลน์ของ JR Kyushu พาส Kyushu de Aou ราคา ¥23,000 ของเดือนตุลาคม–ธันวาคม 2026 ใช้นั่ง Yufuin no Mori ไม่ได้ถ้าไม่มีตั๋วด่วนพิเศษแบบระบุที่นั่งแยก เวลาเดินรถ ตารางวันเดินรถ และวิธีจองที่นั่งอยู่ใน{" "}
            <Link href="/guides/transport/yufuin-no-mori-train" hrefLang="en" style={linkStyle}>คู่มือรถไฟ Yufuin no Mori (ภาษาอังกฤษ)</Link>
          </p>
          <Table head={["พาส", "จองที่นั่งฟรี", "หลังใช้สิทธิ์ฟรีครบ", "Yufuin no Mori"]}>
            {seatRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.free}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.after}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.yufuin}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจาก{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>หน้าพาสของ JR Kyushu</a> ({OFFICIAL}) เมื่อ {CHECKED_ISO} การจองที่นั่งฟรีทำได้ที่เคาน์เตอร์จำหน่ายตั๋ว JR Kyushu (Midori-no-madoguchi) หรือเครื่องขายตั๋วแบบระบุที่นั่งในคิวชู ขบวนที่ควรจองก่อนคือ Yufuin no Mori โดย JR Kyushu เปิดให้จองที่นั่งล่วงหน้า 1 เดือน ตั้งแต่เวลา 10:00 น. (ตรวจสอบบนเว็บของ JR Kyushu เมื่อ 7 พฤศจิกายน 2026 สำหรับคู่มือแผนเที่ยวคิวชูของเรา)
          </p>
        </section>

        <section className={styles.comparisonSection} id="refunds">
          <span className={styles.sectionLabel}>ที่นั่งและการคืนเงิน</span>
          <h2 className={styles.sectionTitle}>JR Kyushu Rail Pass ขอคืนเงินได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้เฉพาะก่อนเริ่มใช้ หักค่าธรรมเนียม 10% พาสที่ซื้อผ่าน JR KYUSHU RAIL PASS Online Booking ขอคืนได้ถึง 23:00 ของวันแรกที่ใช้ พาสที่ออกที่เคาน์เตอร์ JR Kyushu ขอคืนได้ถึงวันก่อนวันแรกที่ใช้ การจองที่นั่งที่เคาน์เตอร์หรือเครื่องของ JR Kyushu ฟรี ส่วนการจองล่วงหน้าออนไลน์มีค่าบริการช่วงละ ¥1,000 หรือ ¥1,500 สำหรับรถไฟท่องเที่ยว (D&amp;S)
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>
                  การจองที่นั่งและการคืนเงิน
                </caption>
                <thead>
                  <tr>
                    {["", "ที่ไหน", "ค่าบริการหรือค่าธรรมเนียม", "ข้อจำกัดหรือกำหนดเวลา"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seatRefundRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.where}</td>
                      <td className={styles.tdPrice}>{row.cost}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจาก{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>หน้าพาสของ JR Kyushu</a> ({OFFICIAL}) หัวข้อ &ldquo;Seat Reservations&rdquo; และ &ldquo;Regarding Refunds&rdquo; เมื่อ {CHECKED_ISO} รถไฟเต็มไม่ใช่เหตุผลในการคืนเงิน Mobile Pass พื้นที่ฟุกุโอกะคืนเงินได้เฉพาะก่อนกดเปิดใช้งาน ค่าธรรมเนียม ¥440 ({MOBILE_PASS})
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อและแลก JR Kyushu Rail Pass ได้ที่ไหน</h2>
          <p className={styles.bodyText}>
            ซื้อได้ที่เว็บจองพาสออนไลน์ของ JR Kyushu (ถูกกว่าซื้อที่สถานี ¥1,000) ซื้อเป็นใบแลกจากบริษัทตัวแทนท่องเที่ยวในต่างประเทศ (JR Kyushu ระบุชื่อ JTB, Nippon Travel Agency, JALPAK, KKday, Klook และ Ctrip) หรือซื้อที่เคาน์เตอร์จำหน่ายตั๋ว JR Kyushu หลังเดินทางถึง (เงินสด บัตร หรือ Alipay) จากนั้นต้องรับพาสที่เคาน์เตอร์ JR Kyushu ที่กำหนด ไม่ว่าจะซื้อพาสประเภทใด สามารถรับพาสคิวชูทั้งเกาะและพาสคิวชูตอนเหนือได้ที่สถานีฮากาตะและจุดแลกพาสที่สนามบินฟุกุโอกะ ส่วนคาโกชิมะชูโอและมิยาซากิรับพาสคิวชูทั้งเกาะและคิวชูตอนใต้
          </p>
          <p className={styles.bodyText}>
            ต้องนำหนังสือเดินทางฉบับจริงของผู้ใช้พาสทุกคนไปด้วย (ไม่รับรูปถ่ายหรือสำเนา) ซึ่งต้องมีตราประทับหรือสติกเกอร์ Temporary Visitor จากตอนเข้าประเทศ ผู้ที่ซื้อพาสออนไลน์ต้องนำบัตรเครดิตที่ใช้ชำระเงินและ QR Code สำหรับแลกรับพาสไปด้วย ใบแลกจากบริษัททัวร์ใช้ได้ 3 เดือนนับจากวันที่ออก พาสนี้สำหรับผู้ถือหนังสือเดินทางต่างชาติที่อาศัยอยู่นอกญี่ปุ่น และใช้ได้เฉพาะผู้ซื้อเท่านั้น
          </p>
          <Table head={["จุดแลกพาส", "คิวชูทั้งเกาะ", "คิวชูตอนเหนือ", "คิวชูตอนใต้", "เวลาทำการ (ทุกวัน)"]}>
            {exchangeRows.map((row) => (
              <tr key={row.place}>
                <td className={styles.tdProvider}>{row.place}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.all}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.north}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.south}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจาก{" "}
            <a href={RECEPTION} target="_blank" rel="noopener" style={sourceLink}>จุดรับพาสของ JR Kyushu</a> ({RECEPTION}) และ{" "}
            <a href={HOW_TO_BUY} target="_blank" rel="noopener" style={sourceLink}>วิธีซื้อพาส</a> ({HOW_TO_BUY}) เมื่อ {CHECKED_ISO} จุดแลกที่สนามบินฟุกุโอกะแลกได้เฉพาะพาสที่ซื้อจากบริษัททัวร์หรือซื้อออนไลน์ และออกตั๋วที่นั่งได้
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู JR Kyushu Rail Pass →
            </KlookLink>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              โรงแรมใกล้สถานีฮากาตะ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ทัวร์หรือพาส</span>
          <h2 className={styles.sectionTitle}>ไปยูฟุอินและนางาซากิ ใช้พาสหรือทัวร์ 1 วันดี</h2>
          <p className={styles.bodyText}>
            ถ้ายูฟุอินและเบปปุเป็นทริปเดียวที่ออกจากฟุกุโอกะ จองทัวร์รถบัส 1 วันเพียงครั้งเดียว ก็สามารถเที่ยวได้ทั้งสองเมืองและบ่อนรกเบปปุโดยไม่ต้องซื้อพาส{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>คู่มือเที่ยวยูฟุอินและเบปปุ 1 วันจากฟุกุโอกะ (ภาษาอังกฤษ)</Link>{" "}
            เปรียบเทียบเส้นทางไว้ ถ้าทริปยาวกว่านั้น{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคิวชู 5 วัน (ภาษาอังกฤษ)</Link>{" "}
            แสดงการคำนวณความคุ้มค่าของพาสคิวชูตอนเหนือแยกตามวัน และ{" "}
            <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวฟุกุโอกะ 2 วัน (ภาษาอังกฤษ)</Link>{" "}
            อธิบายว่าทำไม 2 วันในเมืองแทบไม่ต้องใช้พาส พาสรถไฟใช้กับรถไฟใต้ดินฟุกุโอกะไปสถานีโทจินมาจิไม่ได้เช่นกัน ราคา เวลาทำการ และเวลาที่ใช้ในพิพิธภัณฑ์ข้างโดม ดูได้ใน{" "}
            <Link href="/guides/attractions/teamlab-fukuoka-tickets" hrefLang="en" style={linkStyle}>คู่มือตั๋ว teamLab ฟุกุโอกะ (ภาษาอังกฤษ)</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ยูฟุอินและเบปปุ 1 วัน →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์นางาซากิ 1 วัน →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ในจังหวัดนางาซากิ ตั๋ว 2 อย่างที่ควรจองก่อนเดินทางคือ <Link href="/guides/attractions/huis-ten-bosch-tickets" hrefLang="en" style={linkStyle}>Huis Ten Bosch (ภาษาอังกฤษ)</Link> และ <Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>ทัวร์ขึ้นเกาะกุนคังจิมะ (ภาษาอังกฤษ)</Link>
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            จะเดินทางด้วยรถบัสแทนหรือ <Link href="/guides/transport/sunq-pass" hrefLang="en" style={linkStyle}>SUNQ Pass (ภาษาอังกฤษ)</Link> ใช้โดยสารรถบัสระหว่างเมืองและรถบัสท้องถิ่นทั่วคิวชูได้ เริ่มต้น ¥8,500 สำหรับ 3 วัน
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            จากฮากาตะ นั่ง JR สายคาชิอิไปอุมิโนะนากามิจิเพื่อไป <Link href="/guides/attractions/marine-world-uminonakamichi-tickets" hrefLang="en" style={linkStyle}>Marine World Uminonakamichi (ภาษาอังกฤษ)</Link> (ผู้ใหญ่ ¥2,500)
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ในเมืองฟุกุโอกะ <Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>Fukuoka Tourist City Pass (ภาษาอังกฤษ)</Link> ใช้กับรถบัส รถไฟ รถไฟใต้ดิน และเรือเฟอร์รีได้ 1 วัน (¥2,500)
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ที่เบปปุ บัตรเข้าชม <Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>บ่อนรกเบปปุ (ภาษาอังกฤษ)</Link> เพียงใบเดียว (ผู้ใหญ่ ¥2,400) สามารถใช้เข้าชมบ่อนรกได้ครบ 7 แห่งภายใน 2 วัน
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ระหว่างทาง <Link href="/guides/attractions/kumamoto-castle-tickets" hrefLang="en" style={linkStyle}>ปราสาทคุมาโมโตะ (ภาษาอังกฤษ)</Link> ผู้ใหญ่ ¥800 และ <Link href="/guides/attractions/glover-garden-tickets" hrefLang="en" style={linkStyle}>สวนโกลเวอร์ (ภาษาอังกฤษ)</Link> ที่นางาซากิ ¥1,300
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="เที่ยวคิวชูด้วยรถไฟ ควรจองอะไรเพิ่มเติม"
          intro="พาสใช้สำหรับการเดินทางด้วยรถไฟ ส่วนรายการเหล่านี้เป็นตัวเลือกสำหรับวันที่เที่ยวตามจุดหมายต่าง ๆ เปิดหน้าจองเพื่อดูราคาปัจจุบันของวันที่เดินทาง"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/kyushu-5-day-itinerary", title: "แผนเที่ยวคิวชู 5 วัน 2026: ฟุกุโอกะ เบปปุ และนางาซากิด้วย JR (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "แผนเที่ยวฟุกุโอกะ 2 วัน 2026: ดาไซฟุ ยานากาวะ หรือยูฟุอิน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "ทัวร์ยูฟุอินและเบปปุจากฟุกุโอกะ 2026: ทัวร์หรือรถไฟ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "ตั๋ว teamLab Forest ฟุกุโอกะ 2026: ราคาและเวลาที่ใช้ (ภาษาอังกฤษ)" },
            { href: "/guides/transport/jr-pass-guide", title: "ราคา JR Pass 2026: 7, 14 และ 21 วัน และคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "ชินคันเซ็นโอซาก้า–ฮิโรชิมา (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/hokkaido-rail-pass", title: "Hokkaido Rail Pass 2026: ราคาและคุ้มไหม" },
            { href: "/guides/transport", title: "คู่มือการเดินทางเพิ่มเติม (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เดินทางระยะไกลแบบไป-กลับ 2 ครั้ง ใช้พาสคุ้มกว่า</h2>
            <p className={styles.ctaBannerDesc}>
              นางาซากิและยูฟุอินไปกลับจากฮากาตะ ซื้อตั๋วแยกรวม ¥25,240 ส่วน JR Kyushu Rail Pass คิวชูตอนเหนือ 3 วัน ¥15,000
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู JR Kyushu Rail Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
