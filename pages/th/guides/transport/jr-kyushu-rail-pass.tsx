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

// Thai edition of /guides/transport/jr-kyushu-rail-pass, as of 2026-12-06 (task
// jtk-20261206-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Kyushu, checked 1 Dec 2026);
// nothing added and no first-hand claims.
// Title term: "JR Kyushu Rail Pass" — JR Kyushu has no Thai pass page, and Thai search results for
// the pass (Klook, jrpass.com, japan-guide) all carry the English name; "พาสรถไฟคิวชู" and the area
// names คิวชูเหนือ / คิวชูทั้งหมด / คิวชูใต้ follow the Thai wording in those results.
// Klook ad id: the spare list in data/klook-adids.json was empty on 6 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/jr-kyushu-rail-pass";
const TITLE = "JR Kyushu Rail Pass 2026: ราคาพาสรถไฟคิวชู หลัง 1 ต.ค. (ไม่เปลี่ยน)";
const H1 = "JR Kyushu Rail Pass 2026: ราคาคิวชูทั้งหมด คิวชูเหนือ และคิวชูใต้ หลังวันที่ 1 ตุลาคม";
const DESC =
  "พาสรถไฟคิวชู JR Kyushu Rail Pass หลัง 1 ต.ค. 2026: คิวชูเหนือ 3 วัน ¥15,000 คิวชูทั้งหมด 3 วัน ¥22,000 คิวชูใต้ ¥12,000 ราคาเดิม มีเพียง JR Pass ทั่วประเทศที่ขึ้นราคา";

const CHECKED_ISO = "2026-12-01";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const GUIDEBOOK = "https://www.jrkyushu.co.jp/english/pdf/railpass_guidebook.pdf";
const REVISION_2025 = "https://www.jrkyushu.co.jp/english/pdf/price_revision2025.pdf";
const AOU_PASS = "https://www.jrkyushu.co.jp/train/kyushu-de-ao/";
const FARE_SOURCE = "https://www.jrkyushu.co.jp/railway/kaitei/pdf/241217_unchinkaitei_guidebook.pdf";
const JR_PASS_REVISION = "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/04/16/20260409_Price_revision_for_the_Japan_Rail_Pass.pdf";

const PASS_URL = klookFor(jrKyushuRailPass.url, LOCALE);
const HAKATA_HOTELS_URL = klookFor(fukuokaStayAreas[1].url, LOCALE);
const YUFUIN_TOUR_URL = klookFor(yufuinBeppuNoMoriTour.url, LOCALE);
const NAGASAKI_TOUR_URL = klookFor(nagasakiSmallGroupDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** ตาราง 1: พาส 3 แบบ (รายการของ JR Kyushu) แถวแรกคือคำแนะนำ */
const priceRows = [
  {
    pass: "แนะนำ: ฟุกุโอกะ → ยูฟุอิน → เบปปุ (และนางาซากิ) = คิวชูเหนือ",
    days: "3 วัน",
    adult: "¥15,000",
    online: "¥14,000",
    child: "¥7,500",
    area: "ถ้าเพิ่มคาโกชิมะจูโอหรือมิยาซากิ ต้องใช้คิวชูทั้งหมด",
  },
  {
    pass: "คิวชูเหนือ (ฟุกุโอกะ ยูฟุอิน นางาซากิ)",
    days: "3 วัน / 5 วัน",
    adult: "¥15,000 / ¥17,000",
    online: "¥14,000 / ¥16,000",
    child: "¥7,500 / ¥8,500",
    area: "ฟุกุโอกะ ซากะ นางาซากิ โออิตะ (ยูฟุอิน เบปปุ) และคุมาโมโตะ ชินคันเซ็นคิวชูเฉพาะช่วงฮากาตะ–คุมาโมโตะ",
  },
  {
    pass: "คิวชูทั้งหมด (ฮากาตะ ⇄ คาโกชิมะจูโอ)",
    days: "3 / 5 / 7 วัน",
    adult: "¥22,000 / ¥24,000 / ¥26,000",
    online: "¥21,000 / ¥23,000 / ¥25,000",
    child: "¥11,000 / ¥12,000 / ¥13,000",
    area: "JR Kyushu ทุกสาย รวมชิโมโนเซกิ และชินคันเซ็นคิวชูตลอดสายฮากาตะ–คาโกชิมะจูโอ",
  },
  {
    pass: "คิวชูใต้",
    days: "3 วัน",
    adult: "¥12,000",
    online: "¥11,000",
    child: "¥6,000",
    area: "คุมาโมโตะ โออิตะ มิยาซากิ และคาโกชิมะ ทางใต้ของคุมาโมโตะและโออิตะ ชินคันเซ็นคิวชูเฉพาะช่วงคุมาโมโตะ–คาโกชิมะจูโอ",
  },
];

/** ตาราง: อะไรเปลี่ยนไป แถวแรกคือข้อสรุป */
const changeRows = [
  { pass: "1 ต.ค. 2026: JR Kyushu Rail Pass ราคาไม่เปลี่ยน", before: "—", after: "ราคาเดิมตั้งแต่ 1 เม.ย. 2025", change: "มีเพียง JR Pass ทั่วประเทศที่ขึ้นราคา (7 วัน ¥50,000 → ¥53,000)" },
  { pass: "คิวชูเหนือ 3 วัน", before: "¥12,000", after: "¥15,000", change: "+¥3,000" },
  { pass: "คิวชูเหนือ 5 วัน", before: "¥15,000", after: "¥17,000", change: "+¥2,000" },
  { pass: "คิวชูทั้งหมด 3 วัน", before: "¥20,000", after: "¥22,000", change: "+¥2,000" },
  { pass: "คิวชูทั้งหมด 5 วัน", before: "¥22,500", after: "¥24,000", change: "+¥1,500" },
  { pass: "คิวชูทั้งหมด 7 วัน", before: "¥25,000", after: "¥26,000", change: "+¥1,000" },
  { pass: "คิวชูใต้ 3 วัน", before: "¥10,000", after: "¥12,000", change: "+¥2,000" },
];

/** ตาราง: พาสของวันที่ 1 ต.ค. 2026 เทียบกับคิวชูทั้งหมด 3 วัน แถวแรกคือคำแนะนำ */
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
  { item: "Yufuin no Mori", aou: "✗ ขบวนแบบระบุที่นั่งทั้งขบวน: ต้องซื้อตั๋วด่วนพิเศษแบบระบุที่นั่งแยก", krp: "✓ จองที่นั่งฟรี" },
  { item: "ช่องทางซื้อ", aou: "เฉพาะ JR Kyushu Internet Train Reservation ถึง 21 ธ.ค. 2026", krp: "บริษัททัวร์ต่างประเทศ JR Kyushu Rail Pass Online Booking และสถานี JR Kyushu" },
];

/** ตาราง: การจองที่นั่งฟรี แถวแรกคือข้อสรุป */
const seatRows = [
  { pass: "คิวชูทั้งหมด", free: "ไม่จำกัด", after: "—", yufuin: "✓ จองได้ตามต้องการ" },
  { pass: "คิวชูเหนือ", free: "สูงสุด 6 ครั้ง", after: "ซื้อตั๋วด่วนพิเศษแยกทุกขบวน", yufuin: "✓ จอง Yufuin no Mori แต่ละครั้งใช้ 1 ใน 6 ครั้ง" },
  { pass: "คิวชูใต้", free: "สูงสุด 6 ครั้ง", after: "ซื้อตั๋วด่วนพิเศษแยกทุกขบวน", yufuin: "✗ ใช้ไม่ได้" },
  { pass: "ที่นั่งที่จองล่วงหน้าบน JR Kyushu Rail Pass Online Booking", free: "ไม่นับรวมใน 6 ครั้ง", after: "ช่วงละ ¥1,000 (ขบวน D&S ¥1,500)", yufuin: "KRP Option Ticket แบบเสียเงิน" },
];

/** ตาราง 2: ค่าโดยสารเที่ยวเดียวปกติของ JR Kyushu ที่พาสต้องเทียบด้วย */
const fareRows = [
  { route: "ฮากาตะ → คาโกชิมะจูโอ (ชินคันเซ็นคิวชู)", regular: "¥11,950", ret: "¥23,900", online: "¥11,200 (Kyushu Net Hayatoku 7)" },
  { route: "ฮากาตะ → นางาซากิ (Relay Kamome + Kamome)", regular: "¥6,490", ret: "¥12,980", online: "¥3,400 (Watashitachi mo Kamome Hayatoku 7)" },
  { route: "ฮากาตะ → ยูฟุอิน (Yufuin no Mori)", regular: "¥6,130", ret: "¥12,260", online: "¥5,600 (Kyushu Net Kippu)" },
  { route: "ฮากาตะ → เบปปุ (Sonic)", regular: "¥6,910", ret: "¥13,820", online: "¥3,800 (2-mai Kippu ต่อใบ จากชุด 2 ใบ)" },
  { route: "ฮากาตะ → คุมาโมโตะ (ชินคันเซ็นคิวชู)", regular: "¥5,840", ret: "¥11,680", online: "¥3,900–¥4,800 (Kyushu Net Hayatoku 7)" },
  { route: "คุมาโมโตะ → คาโกชิมะจูโอ (ชินคันเซ็นคิวชู)", regular: "¥7,970", ret: "¥15,940", online: "¥7,440 (Kyushu Net Kippu)" },
];

/** ตาราง 3: ความคุ้มค่าตามแผนการเดินทางที่คนวางจริง แถวแรกคือคำแนะนำ */
const worthRows = [
  {
    plan: "แนะนำ: ฮากาตะ → ยูฟุอิน → เบปปุ → ฮากาตะ และนางาซากิไปกลับ ภายใน 3 วัน",
    tickets: "¥26,020",
    pass: "คิวชูเหนือ 3 วัน ¥15,000",
    verdict: "✓ พาสประหยัด ¥11,020",
  },
  {
    plan: "ฮากาตะ → ยูฟุอิน (Yufuin no Mori), เบปปุ → ฮากาตะ (Sonic) ส่วนยูฟุอิน–เบปปุนั่งรถบัส",
    tickets: "¥13,040",
    pass: "คิวชูเหนือ 3 วัน ¥15,000",
    verdict: "✗ ซื้อตั๋วแยกถูกกว่า ¥1,960",
  },
  {
    plan: "ฮากาตะ ⇄ นางาซากิ และฮากาตะ ⇄ ยูฟุอิน ภายใน 3–5 วัน",
    tickets: "¥25,240",
    pass: "คิวชูเหนือ 3 วัน ¥15,000 (5 วัน ¥17,000)",
    verdict: "✓ พาสประหยัด ¥8,240 ขึ้นไป",
  },
  {
    plan: "ฮากาตะ ⇄ คาโกชิมะจูโอ ไปกลับ",
    tickets: "¥23,900",
    pass: "คิวชูทั้งหมด 3 วัน ¥22,000",
    verdict: "✓ พาสประหยัด ¥1,900",
  },
  {
    plan: "หนึ่งสัปดาห์: นางาซากิ ยูฟุอิน และคาโกชิมะ ไปกลับจากฮากาตะ",
    tickets: "¥49,140",
    pass: "คิวชูทั้งหมด 7 วัน ¥26,000",
    verdict: "✓ พาสประหยัด ¥23,140",
  },
  {
    plan: "คุมาโมโตะ ⇄ คาโกชิมะจูโอ ไปกลับ",
    tickets: "¥15,940",
    pass: "คิวชูใต้ 3 วัน ¥12,000",
    verdict: "✓ พาสประหยัด ¥3,940",
  },
  {
    plan: "ฮากาตะ ⇄ นางาซากิ ไปกลับอย่างเดียว",
    tickets: "¥12,980",
    pass: "คิวชูเหนือ 3 วัน ¥15,000",
    verdict: "✗ ซื้อตั๋วแยกถูกกว่า ¥2,020",
  },
  {
    plan: "ฮากาตะ ⇄ ยูฟุอิน ไปกลับอย่างเดียว",
    tickets: "¥12,260",
    pass: "คิวชูเหนือ 3 วัน ¥15,000",
    verdict: "✗ ซื้อตั๋วแยกถูกกว่า ¥2,740",
  },
];

/** ตาราง 4: พาสแต่ละแบบใช้กับรถไฟอะไรได้ ตามที่ JR Kyushu ระบุ */
const coverageRows = [
  {
    service: "ชินคันเซ็นคิวชู (Mizuho, Sakura, Tsubame)",
    all: "✓ ฮากาตะ–คาโกชิมะจูโอ",
    north: "△ เฉพาะฮากาตะ–คุมาโมโตะ",
    south: "△ เฉพาะคุมาโมโตะ–คาโกชิมะจูโอ",
  },
  { service: "ชินคันเซ็นนิชิคิวชู (Kamome ไปนางาซากิ)", all: "✓", north: "✓", south: "✗" },
  { service: "Yufuin no Mori, Sonic และรถด่วนพิเศษส่วนใหญ่", all: "✓", north: "✓", south: "✗ (มีเพียงบางขบวน เช่น Aso Boy!, A-Train, Kyushu Odan Tokkyu)" },
  { service: "จองแบบระบุที่นั่งฟรี", all: "ไม่จำกัด", north: "สูงสุด 6 ครั้ง", south: "สูงสุด 6 ครั้ง" },
  { service: "ชินคันเซ็นซันโย ฮากาตะ–โคคุระ", all: "✗", north: "✗", south: "✗" },
  { service: "รถไฟท่องเที่ยว 36+3", all: "Green Car เสียค่าใช้จ่ายเพิ่ม", north: "Green Car เสียค่าใช้จ่ายเพิ่ม", south: "Green Car เสียค่าใช้จ่ายเพิ่ม" },
  { service: "Seven Stars, Aru Ressha, Kanpachi/Ichiroku", all: "✗", north: "✗", south: "✗" },
  { service: "รถบัส JR Kyushu รถไฟใต้ดินฟุกุโอกะ และรถไฟบริษัทอื่น", all: "✗", north: "✗", south: "✗" },
];

const faqItems: FaqItem[] = [
  {
    q: "JR Kyushu Rail Pass ปี 2026 ราคาเท่าไร",
    a: "คิวชูทั้งหมด 3 วัน ¥22,000, 5 วัน ¥24,000 และ 7 วัน ¥26,000 คิวชูเหนือ 3 วัน ¥15,000 และ 5 วัน ¥17,000 คิวชูใต้ 3 วัน ¥12,000 (ตรวจสอบข้อมูลจาก JR Kyushu เมื่อ 1 ธันวาคม 2026 เด็กอายุ 6–11 ปีครึ่งราคา) ราคานี้ใช้ตั้งแต่ 1 เมษายน 2025 และ Rail Pass Online Booking ของ JR Kyushu ขายถูกกว่าแบบละ ¥1,000",
  },
  {
    q: "ใช้ JR Kyushu Rail Pass นั่ง Yufuin no Mori ได้ไหม",
    a: "ได้ ใช้ได้กับพาสคิวชูทั้งหมดและคิวชูเหนือ แต่พาสคิวชูใต้ใช้ไม่ได้ Yufuin no Mori เป็นแบบระบุที่นั่งทั้งขบวน คิวชูทั้งหมดจองฟรีไม่จำกัด ส่วนคิวชูเหนือใช้ 1 ใน 6 ครั้งของการจองฟรี ถ้าไม่มีพาส ฮากาตะไปยูฟุอินราคาเที่ยวเดียว ¥6,130 ตามค่าโดยสารแบบระบุที่นั่งปกติของ JR Kyushu",
  },
  {
    q: "JR Kyushu Rail Pass เปลี่ยนราคาวันที่ 1 ตุลาคม 2026 หรือไม่",
    a: "ไม่เปลี่ยน การปรับราคาวันที่ 1 ตุลาคม 2026 เป็นของ Japan Rail Pass ทั่วประเทศ (7 วัน ¥50,000 → ¥53,000) ซึ่ง JR Group ประกาศเมื่อ 9 เมษายน 2026 ส่วน JR Kyushu Rail Pass ยังใช้ราคาที่กำหนดเมื่อ 1 เมษายน 2025 คือ 3 วัน คิวชูเหนือ ¥15,000 และคิวชูทั้งหมด ¥22,000",
  },
  {
    q: "พาสคิวชูเหนือคุ้มไหม",
    a: "คุ้มถ้า 3 วันนั้นมียูฟุอินหรือเบปปุ และนางาซากิไปกลับ ฮากาตะ → ยูฟุอิน → เบปปุ → ฮากาตะ รวมกับฮากาตะ ⇄ นางาซากิ เท่ากับ ¥26,020 ตามค่าโดยสารปกติของ JR Kyushu ส่วนพาสราคา ¥15,000 ถ้าเที่ยวแค่วงยูฟุอินและเบปปุ (ช่วง JR รวม ¥13,040) ซื้อตั๋วแยกจะถูกกว่า",
  },
  {
    q: "ซื้อ JR Kyushu Rail Pass ของแท้ได้ที่ไหน",
    a: "ซื้อได้ที่ JR KYUSHU RAIL PASS Online Booking ของ JR Kyushu เอง (ถูกกว่าราคาสถานี ¥1,000) ที่ช่องขายตั๋ว JR Kyushu ในคิวชู หรือผ่านบริษัททัวร์ต่างประเทศที่ JR Kyushu ระบุชื่อ เช่น JTB, Nippon Travel Agency, JALPAK, KKday, Klook และ Ctrip พาสนี้ใช้ได้เฉพาะผู้ถือหนังสือเดินทางต่างชาติที่เข้าญี่ปุ่นแบบพำนักระยะสั้น (Temporary Visitor)",
  },
];

const SAME_DAY_TH: Partial<KlookSameDayCard>[] = [
  {
    label: "โรงแรมใกล้สถานีฮากาตะ",
    kind: "โรงแรม",
    ctaLabel: "ดูโรงแรมย่านฮากาตะ →",
    why: "ชินคันเซ็นคิวชู Relay Kamome ไปนางาซากิ และ Yufuin no Mori ออกจากฮากาตะทั้งหมด",
  },
  {
    label: "ทัวร์คิวชู 1 วัน: รถไฟ Yufuin no Mori ยูฟุอิน วัดเนียวรินจิ ดาไซฟุ และบ่อนรกเบปปุ",
    kind: "ทัวร์ 1 วัน",
    ctaLabel: "ดูทัวร์ยูฟุอินและเบปปุ →",
    why: "ถ้าออกจากฟุกุโอกะไปแค่ยูฟุอินและเบปปุ ทัวร์รถบัส 1 วันอาจถูกกว่าพาส 3 วัน",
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
    why: "การจองที่นั่งบนเว็บพาสของ JR Kyushu และเวลาทำการของจุดแลกพาสต้องดูออนไลน์ จึงควรมีอินเทอร์เน็ตมือถือตั้งแต่เดินทางถึง",
  },
];
const sameDayCards: KlookSameDayCard[] = jrKyushuSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_TH[i] ?? {}),
);

const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR Kyushu Rail Pass (คิวชูเหนือ คิวชูใต้ หรือคิวชูทั้งหมด)",
    ctaLabel: "ดูพาส JR Kyushu →",
    why: "JR Kyushu ระบุ Klook เป็นหนึ่งในช่องทางซื้อพาสจากต่างประเทศ ซื้อเมื่อคำนวณเส้นทางแล้วพาสคุ้มกว่า และดูจุดแลกใบยืนยันการจองในหน้าจอง",
  },
  {
    label: "โรงแรมใกล้สถานีฮากาตะ",
    ctaLabel: "ดูโรงแรมย่านฮากาตะ →",
    why: "ทริปพาส JR Kyushu ทางตอนเหนือเริ่มที่ฮากาตะทั้งหมด ชินคันเซ็นคิวชู Relay Kamome ไปนางาซากิ และ Yufuin no Mori ออกจากสถานีนี้",
  },
  {
    label: "ทัวร์คิวชู 1 วัน: รถไฟ Yufuin no Mori ยูฟุอิน วัดเนียวรินจิ ดาไซฟุ และบ่อนรกเบปปุ",
    ctaLabel: "ดูทัวร์ยูฟุอินและเบปปุ →",
    why: "ถ้าออกจากฟุกุโอกะไปแค่ยูฟุอินและเบปปุ ทัวร์รถบัส 1 วันอาจถูกกว่าพาส 3 วัน ควรเทียบราคาทั้งสองก่อนซื้อ",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM ของ Klook →",
    why: "การจองที่นั่งบนเว็บจองพาสของ JR Kyushu และเวลาทำการของจุดแลกพาสต้องดูออนไลน์ จึงควรมีอินเทอร์เน็ตมือถือตั้งแต่เดินทางถึงฟุกุโอกะ",
  },
];
const tripPrepItems: KlookTripPrepItem[] = jrKyushuPassTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_TH[i] ?? {}),
);

const tours = [
  withKlookLocale(jrKyushuRailPass, LOCALE, {
    title: "JR Kyushu Rail Pass (คิวชูเหนือ คิวชูใต้ หรือคิวชูทั้งหมด)",
    desc: "3, 5 หรือ 7 วันตามพื้นที่ สำหรับผู้ถือหนังสือเดินทางต่างชาติที่มีตราประทับ Temporary Visitor คู่มือของ Klook ระบุว่าฮากาตะ ยูฟุอิน และเบปปุอยู่ในพื้นที่ของพาสคิวชูเหนือ",
  }),
  withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
    title: "ทัวร์คิวชู 1 วัน: รถไฟ Yufuin no Mori ยูฟุอิน วัดเนียวรินจิ ดาไซฟุ และบ่อนรกเบปปุ",
    desc: "ทัวร์แบบกลุ่ม 10.5 ชั่วโมงจากฟุกุโอกะ เส้นทางหนึ่งมีบ่อนรก Umi Jigoku และรถไฟ Yufuin no Mori อีกเส้นทางมีตั๋ว Umi Jigoku และ Kamado Jigoku",
  }),
  withKlookLocale(nagasakiSmallGroupDayTour, LOCALE, {
    title: "ทัวร์นางาซากิกลุ่มเล็ก 1 วันจากฟุกุโอกะ",
    desc: "ออกจากสถานีฮากาตะ 8:00 กลับประมาณ 18:00 แวะพิพิธภัณฑ์ระเบิดปรมาณู สวนสันติภาพ ถนนช้อปปิ้งฮามามาจิ และสวนโกลเวอร์",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "JR Kyushu Rail Pass" }];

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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            เทียบพาส 3 แบบ สิ่งที่การปรับราคาวันที่ 1 ตุลาคม 2026 เปลี่ยนและไม่เปลี่ยน และจุดที่พาสเริ่มคุ้มเมื่อเทียบกับค่าโดยสารของ JR Kyushu ไปยูฟุอิน เบปปุ นางาซากิ และคาโกชิมะ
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
            <span className={styles.verdictLabel}>คำตอบสั้น</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>คิวชูเหนือ 3 / 5 วัน</p>
                <p className={styles.verdictStatValue}>¥15,000 / ¥17,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>คิวชูทั้งหมด 3 / 5 / 7 วัน</p>
                <p className={styles.verdictStatValue}>¥22,000–¥26,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>คิวชูใต้ 3 วัน</p>
                <p className={styles.verdictStatValue}>¥12,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เริ่มคุ้มเมื่อ</p>
                <p className={styles.verdictStatValue}>ไปกลับระยะไกล 2 เที่ยวขึ้นไป</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR Kyushu Rail Pass</strong> (พาสรถไฟคิวชู) ราคา <strong>¥15,000 / ¥17,000</strong> สำหรับคิวชูเหนือ 3 / 5 วัน <strong>¥22,000 / ¥24,000 / ¥26,000</strong> สำหรับคิวชูทั้งหมด 3 / 5 / 7 วัน และ <strong>¥12,000</strong> สำหรับคิวชูใต้ 3 วัน เท่ากับราคาก่อนวันที่ 1 ตุลาคม 2026 (ตรวจสอบข้อมูลจาก JR Kyushu เมื่อ {CHECKED}) การปรับราคาวันที่ 1 ตุลาคม 2026 ขึ้นราคาเฉพาะ Japan Rail Pass ทั่วประเทศ จาก ¥50,000 เป็น ¥53,000 สำหรับ 7 วัน ส่วนพาสคิวชูขึ้นราคาครั้งล่าสุดเมื่อ 1 เมษายน 2025 ครั้งละ ¥1,000 ถึง ¥3,000 การจองออนไลน์ของ JR Kyushu เองขายถูกกว่าสถานีแบบละ ¥1,000 และ Klook ขายพาสเดียวกันในรูปแบบใบยืนยันการจอง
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
            ผู้ใหญ่ ¥12,000 ถึง ¥26,000 ขึ้นอยู่กับพื้นที่และจำนวนวัน เด็กอายุ 6–11 ปีครึ่งราคา ถ้าไปฟุกุโอกะ ยูฟุอิน และเบปปุ ให้ซื้อ<strong>พาสคิวชูเหนือ</strong> (3 วัน ¥15,000, 5 วัน ¥17,000) ส่วนชินคันเซ็นฮากาตะ ⇄ คาโกชิมะจูโอไปกลับต้องใช้<strong>คิวชูทั้งหมด</strong> เริ่มต้น ¥22,000
          </p>
          <Table head={["พาส", "จำนวนวัน", "ผู้ใหญ่ (สถานี / บริษัททัวร์)", "ผู้ใหญ่ (จองออนไลน์กับ JR Kyushu)", "เด็ก (6–11 ปี)", "พื้นที่"]}>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.days}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.online}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.area}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบข้อมูลจาก{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>หน้าพาสของ JR Kyushu</a> ({OFFICIAL}) และราคาจองออนไลน์ใน{" "}
            <a href={GUIDEBOOK} target="_blank" rel="noopener" style={sourceLink}>คู่มือพาสของ JR Kyushu</a> (ฉบับวันที่ 1 เมษายน 2026) เมื่อ {CHECKED_ISO} JR Kyushu ยังขาย JR Kyushu Mobile Pass 2 วันสำหรับฟุกุโอกะและบริเวณใกล้เคียงในราคา ¥3,500
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู JR Kyushu Rail Pass บน Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>จองในวันเดียวกับพาส:</strong> ที่พักใกล้สถานีฮากาตะ ทัวร์รถบัสยูฟุอินและเบปปุ 1 วัน หรือทัวร์นางาซากิ 1 วันจากฮากาตะ (แต่ละทัวร์ใช้แทนพาสได้ 1 วัน) และ eSIM ญี่ปุ่นสำหรับแอปรถไฟและการจองที่นั่งระหว่างทาง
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

        <section className={styles.comparisonSection} id="oct-2026-pass">
          <span className={styles.sectionLabel}>การเปลี่ยนแปลงปี 2025 และ 2026</span>
          <h2 className={styles.sectionTitle}>JR Kyushu Rail Pass เปลี่ยนในวันที่ 1 ตุลาคม 2026 หรือไม่</h2>
          <p className={styles.bodyText}>
            ไม่เปลี่ยน การปรับราคาวันที่ 1 ตุลาคม 2026 ซึ่ง JR Group ประกาศเมื่อ 9 เมษายน 2026 เป็นของ <strong>Japan Rail Pass</strong> ทั่วประเทศ (ตู้โดยสารชั้นปกติ 7 / 14 / 21 วัน ¥50,000 / ¥80,000 / ¥100,000 → ¥53,000 / ¥84,000 / ¥105,000) JR Kyushu Rail Pass ยังใช้ราคาที่ JR Kyushu กำหนดเมื่อ <strong>1 เมษายน 2025</strong> ซึ่งตอนนั้นพาสทุกแบบขึ้นราคา ¥1,000 ถึง ¥3,000 นอกจากนี้ วันที่ 1 ตุลาคม 2026 ยังมีพาสสำหรับในประเทศอีกแบบหนึ่งแยกต่างหาก คือ <strong>&ldquo;Kyushu de Aou&rdquo; (九州であおう)</strong> ราคา ¥23,000 สำหรับ 3 วัน ใช้กับ JR Kyushu ได้ทุกสาย เฉพาะแบบไม่ระบุที่นั่ง ขายถึง 21 ธันวาคม 2026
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
            พาสของวันที่ 1 ตุลาคม 2026 เทียบกับพาสคิวชูทั้งหมด 3 วัน:
          </p>
          <Table head={["", "พาส Kyushu de Aou (1 ต.ค. – 24 ธ.ค. 2026)", "พาสคิวชูทั้งหมด 3 วัน"]}>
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
            <a href={AOU_PASS} target="_blank" rel="noopener" style={sourceLink}>หน้า Kyushu de Aou ของ JR Kyushu</a> ({AOU_PASS} ภาษาญี่ปุ่น) เมื่อ {CHECKED_ISO} พาส Kyushu de Aou เปิดขายเวลา 5:30 หนึ่งเดือนก่อนวันแรกที่ใช้ และเริ่มใช้ได้ถึงวันที่ 22 ธันวาคม 2026 JR Kyushu บริจาค ¥1,000 ต่อพาสผู้ใหญ่หนึ่งใบให้จังหวัดคุมาโมโตะเพื่อฟื้นฟูหลังแผ่นดินไหว พาสนี้ใช้กับชินคันเซ็นซันโยช่วงฮากาตะ–โคคุระและสายฮากาตะมินามิไม่ได้
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เลือกพาสแบบไหน</span>
          <h2 className={styles.sectionTitle}>พาสคิวชูเหนือคุ้มไหม</h2>
          <p className={styles.bodyText}>
            คุ้มสำหรับทริป 3 วันที่ไปยูฟุอินและเบปปุ แล้วเพิ่มนางาซากิไปกลับ เพราะการเดินทาง JR เหล่านี้รวมกันเป็น ¥26,020 ตามค่าโดยสารปกติ ส่วนพาสคิวชูเหนือราคา ¥15,000 ถ้าเส้นทางมีคาโกชิมะจูโอหรือมิยาซากิ ควรซื้อ<strong>คิวชูทั้งหมด</strong> (3 วัน ¥22,000) เพราะแค่ฮากาตะ ⇄ คาโกชิมะจูโอไปกลับ ตั๋วปกติก็ ¥23,900 แล้ว
          </p>
          <p className={styles.bodyText}>
            โดยละเอียด: เลือก<strong>คิวชูเหนือ</strong>ถ้าทริปคือฟุกุโอกะ บวกนางาซากิ ยูฟุอิน เบปปุ ซากะ หรือคุมาโมโตะ เลือก<strong>คิวชูทั้งหมด</strong>ถ้ามีคาโกชิมะหรือมิยาซากิในเส้นทาง หรือต้องการ 7 วัน เลือก<strong>คิวชูใต้</strong>เฉพาะเมื่อเริ่มที่คุมาโมโตะหรือคาโกชิมะและเที่ยวแต่ทางใต้ เพราะพาสนี้ไปไม่ถึงฮากาตะ และใช้กับรถด่วนพิเศษได้เพียงไม่กี่ขบวน
          </p>
          <p className={styles.bodyText}>
            เส้นแบ่งระหว่างพาสเล็ก 2 แบบคือคุมาโมโตะ ทางเหนือของคุมาโมโตะ รวมถึง Kamome ไปนางาซากิและ Yufuin no Mori เป็นของคิวชูเหนือ ทางใต้ของคุมาโมโตะ คือชินคันเซ็นไปคาโกชิมะจูโอ เป็นของคิวชูใต้ ถ้าจะนั่งจากฮากาตะไปคาโกชิมะรวดเดียว ต้องใช้คิวชูทั้งหมด
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>จุดคุ้มทุน</span>
          <h2 className={styles.sectionTitle}>พาส JR Kyushu คุ้มไหม</h2>
          <p className={styles.bodyText}>
            คุ้มถ้าไปกลับระยะไกล 2 เที่ยวภายใน 3 ถึง 5 วัน ไม่คุ้มถ้าไปเช้าเย็นกลับแค่ทริปเดียว หรือเที่ยวแค่วงยูฟุอินและเบปปุ ตารางด้านล่างรวมค่าโดยสารปกติของ JR Kyushu (ตั๋วโดยสารบวกที่นั่งแบบระบุที่นั่ง ช่วงปกติ) สำหรับแผนการเดินทางที่นักเดินทางส่วนใหญ่วางไว้ ช่วงยูฟุอิน–เบปปุมักนั่งรถบัส จึงไม่นับรวม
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
            ซึ่งพิมพ์ตั๋วออนไลน์แต่ละแบบพร้อมส่วนลดเทียบกับค่าโดยสารผู้ใหญ่แบบระบุที่นั่งปกติในช่วงปกติ ค่าโดยสารออนไลน์มีจำนวนจำกัด และบางแบบต้องจองล่วงหน้า 3 หรือ 7 วัน เด็กจ่ายครึ่งราคา
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ก่อนจ่ายเงิน</strong> ให้ตรวจสอบอีก 2 เรื่องที่ไม่ใช่ค่าโดยสาร JR Kyushu คืนเงินพาสที่ยังไม่ใช้โดยหัก 10% ได้เฉพาะก่อนวันแรกเท่านั้น และวันใช้งานต่อเนื่องกันนับจากวันเริ่ม ดังนั้นให้กำหนดวันเดินทางระยะไกลก่อน และถ้ามีช่วงใดเป็นแค่ทริปไปเช้าเย็นกลับ ตั๋วออนไลน์ของ JR Kyushu เอง (ไปนางาซากิเริ่มต้น ¥3,400) อาจถูกกว่าพาสไปเลย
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
          <span className={styles.sectionLabel}>ใช้กับอะไรได้บ้าง</span>
          <h2 className={styles.sectionTitle}>พาส JR Kyushu ใช้กับรถไฟขบวนไหนได้บ้าง</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ใช้กับรถไฟ JR Kyushu ในพื้นที่ของพาส รวมชินคันเซ็นและรถด่วนพิเศษในตู้โดยสารชั้นปกติ สิ่งที่คนมักพลาดคือส่วนที่ใช้ไม่ได้ ได้แก่ ชินคันเซ็นฮากาตะ–โคคุระ รถไฟท่องเที่ยวระดับหรู และทุกสายที่ไม่ใช่ JR
          </p>
          <Table head={["รถไฟหรือบริการ", "คิวชูทั้งหมด", "คิวชูเหนือ", "คิวชูใต้"]}>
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
            เมื่อ {CHECKED_ISO} คู่มือเดือนเมษายน 2026 ของ JR Kyushu ระบุว่าสายฮิซัตสึช่วงยัตสึชิโระ–โยชิมัตสึ และโยชิมัตสึ–ฮายาโตะ งดเดินรถหลังฝนตกหนัก พาสคิวชูเหนือใช้กับรถด่วนพิเศษ Nichirin, Ibusuki no Tamatebako, Umisachi Yamasachi และ Kirishima ไม่ได้ การจองบนเว็บจองพาสออนไลน์ของ JR Kyushu ไม่นับรวมใน 6 ครั้งที่จองฟรี การจองเพิ่มช่วงละ ¥1,000 (ขบวน D&S ¥1,500)
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ชินคันเซ็น</span>
          <h2 className={styles.sectionTitle}>ใช้กับชินคันเซ็นนิชิคิวชูได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ สำหรับพาสคิวชูทั้งหมดและคิวชูเหนือ ใช้ได้ทั้งชินคันเซ็นนิชิคิวชู Kamome จากทาเคโอะออนเซ็นไปนางาซากิ และรถด่วนพิเศษ Relay Kamome จากฮากาตะไปทาเคโอะออนเซ็น การจอง Relay Kamome ต่อ Kamome นับเป็นการจองที่นั่ง 1 ครั้ง พาสคิวชูใต้ใช้ไม่ได้
          </p>
          <p className={styles.bodyText}>
            สำหรับชินคันเซ็นคิวชู คิวชูทั้งหมดใช้ได้ตลอดสายฮากาตะ–คาโกชิมะจูโอ คิวชูเหนือใช้ได้ช่วงฮากาตะ–คุมาโมโตะ และคิวชูใต้ใช้ได้เฉพาะช่วงคุมาโมโตะ–คาโกชิมะจูโอ
          </p>
          <p className={styles.bodyText}>
            ไม่มีพาสแบบใดใช้กับ<strong>ชินคันเซ็นซันโยช่วงฮากาตะ–โคคุระ</strong>ได้ เพราะเป็นของ JR West ถ้ามาจากโอซาก้าหรือฮิโรชิมาด้วยชินคันเซ็น ต้องซื้อตั๋วแยกจนถึงฮากาตะ ถ้าทริปส่วนใหญ่อยู่บนเกาะฮนชู ให้เทียบกับ{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>JR Pass ทั่วประเทศ (ภาษาอังกฤษ)</Link>{" "}
            ซึ่งเริ่มต้น ¥53,000 สำหรับ 7 วัน
          </p>
        </section>

        <section className={styles.comparisonSection} id="seats">
          <span className={styles.sectionLabel}>Yufuin no Mori และที่นั่ง</span>
          <h2 className={styles.sectionTitle}>ใช้ JR Kyushu Rail Pass นั่ง Yufuin no Mori ได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ พาสคิวชูทั้งหมดและคิวชูเหนือใช้กับ Yufuin no Mori ได้ แต่พาสคิวชูใต้ใช้ไม่ได้ ขบวนนี้เป็นแบบระบุที่นั่งทุกที่นั่ง จึงต้องจองที่นั่ง คิวชูทั้งหมดจองฟรีไม่จำกัด คิวชูเหนือใช้ 1 ใน 6 ครั้งของการจองฟรี ถ้าไม่มีพาส Yufuin no Mori จากฮากาตะไปยูฟุอินราคาเที่ยวเดียว ¥6,130 ตามค่าโดยสารแบบระบุที่นั่งปกติ หรือ ¥5,600 ถ้าซื้อ Kyushu Net Kippu ออนไลน์ของ JR Kyushu พาส Kyushu de Aou ราคา ¥23,000 ของเดือนตุลาคม–ธันวาคม 2026 ใช้นั่ง Yufuin no Mori ไม่ได้ถ้าไม่มีตั๋วด่วนพิเศษแบบระบุที่นั่งแยก เวลาเดินรถ ตารางวันเดินรถ และวิธีจองที่นั่งอยู่ใน{" "}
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
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>หน้าพาสของ JR Kyushu</a> ({OFFICIAL}) เมื่อ {CHECKED_ISO} การจองที่นั่งฟรีทำได้ที่ช่องขายตั๋ว JR Kyushu (Midori-no-madoguchi) หรือเครื่องขายตั๋วแบบระบุที่นั่งในคิวชู ขบวนที่ควรจองก่อนคือ Yufuin no Mori เพราะ JR Kyushu เปิดขายที่นั่งล่วงหน้า 1 เดือน เวลา 10:00 (ตรวจสอบบนเว็บของ JR Kyushu เมื่อ 7 พฤศจิกายน 2026 สำหรับคู่มือแผนเที่ยวคิวชูของเรา)
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อ JR Kyushu Rail Pass ของแท้ได้ที่ไหน</h2>
          <p className={styles.bodyText}>
            JR Kyushu ขายผ่านเว็บจองพาสออนไลน์ของตัวเอง (ถูกกว่าราคาสถานี ¥1,000) บริษัททัวร์ต่างประเทศ (ระบุชื่อ JTB, Nippon Travel Agency, JALPAK, KKday, Klook และ Ctrip) และช่องขายตั๋ว JR Kyushu (Midori-no-madoguchi) ในคิวชู พาสนี้สำหรับผู้ถือหนังสือเดินทางต่างชาติที่เข้าญี่ปุ่นแบบพำนักระยะสั้นและอาศัยอยู่นอกญี่ปุ่น ควรพกหนังสือเดินทางทุกครั้งที่นั่งรถไฟ และใช้พาสได้เฉพาะผู้ซื้อเท่านั้น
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
            ถ้ายูฟุอินและเบปปุเป็นทริปเดียวที่ออกจากฟุกุโอกะ ทัวร์รถบัส 1 วันพาไปทั้งสองเมืองและบ่อนรกเบปปุได้ในการจองครั้งเดียวโดยไม่ต้องใช้พาส{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>คู่มือเที่ยวยูฟุอินและเบปปุ 1 วันจากฟุกุโอกะ (ภาษาอังกฤษ)</Link>{" "}
            เปรียบเทียบเส้นทางไว้ ถ้าทริปยาวกว่านั้น{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคิวชู 5 วัน (ภาษาอังกฤษ)</Link>{" "}
            คำนวณพาสคิวชูเหนือแบบวันต่อวัน และ{" "}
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
            ในจังหวัดนางาซากิ ตั๋ว 2 อย่างที่ควรจองก่อนเดินทางคือ <Link href="/guides/attractions/huis-ten-bosch-tickets" hrefLang="en" style={linkStyle}>Huis Ten Bosch (ภาษาอังกฤษ)</Link> และ <Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>ทัวร์ขึ้นเกาะกุงคันจิมะ (ภาษาอังกฤษ)</Link>
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            จะเดินทางด้วยรถบัสแทนหรือ <Link href="/guides/transport/sunq-pass" hrefLang="en" style={linkStyle}>SUNQ Pass (ภาษาอังกฤษ)</Link> ใช้กับรถบัสทางด่วนและรถบัสท้องถิ่นทั่วคิวชู เริ่มต้น ¥8,500 สำหรับ 3 วัน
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
            ที่เบปปุ ตั๋ว <Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>บ่อนรกเบปปุ (ภาษาอังกฤษ)</Link> ใบเดียว (ผู้ใหญ่ ¥2,400) เข้าชมบ่อนรกได้ครบ 7 แห่งภายใน 2 วัน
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
          heading="ทริปรถไฟคิวชูมักจองอะไรต่อ"
          intro="พาสใช้กับรถไฟ ส่วนรายการเหล่านี้สำหรับวันที่ปลายทาง เปิดหน้าจองเพื่อดูราคาปัจจุบันของวันที่เดินทาง"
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
            { href: "/guides/transport/hokkaido-rail-pass", title: "Hokkaido Rail Pass 2026: ราคาและคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/guides/transport", title: "คู่มือการเดินทางเพิ่มเติม (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เดินทางไกล 2 ทริป พาสก็คุ้มกว่า</h2>
            <p className={styles.ctaBannerDesc}>
              นางาซากิและยูฟุอินไปกลับจากฮากาตะ ซื้อตั๋วแยกรวม ¥25,240 ส่วน JR Kyushu Rail Pass คิวชูเหนือ 3 วัน ¥15,000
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
