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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  osakaAmazingPassUrl,
  osakaMetroDayPass,
  osakaMetroPassChooserPrep,
  osakaMetroPassTripPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/osaka-metro-pass) section by section as of
// 2026-12-02 (task jtk-20261202-TR01): same sections, tables, FAQ and Klook CTAs in the same
// order. Every figure, date and source is the English page's (subway.osakametro.co.jp Enjoy Eco
// Card / digital tickets / fares, kensaku.osakametro.co.jp, osaka-amazing-pass.com); nothing added.
// Title terms: Thai results for "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน" come back almost entirely under the card's
// Latin name (subway.osakametro.co.jp/en, metronine.osaka/en, japlanease.com), so the title carries
// both "Enjoy Eco Card" and the Thai phrase. The Amazing Pass stays "Osaka Amazing Pass", as on
// /th/guides/attractions/osaka-attractions-pass.
// Klook ad id: spare list empty on 2 Dec 2026, publishes on the ?aid=119070 fallback.
// 13 Dec 2026 (R02): synced with the English page's pass table, ride break-even table, Keihan pass and
// question-form H2s/FAQ; figures as on the English page.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/osaka-metro-pass";
const TITLE = "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ¥820 คุ้มไหม";
const H1 = "Osaka Metro Pass 2026: Enjoy Eco Card ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ¥820 เทียบกับ Amazing Pass";
const DESC =
  "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน วันธรรมดา ¥820 วันหยุด ¥620 เด็ก ¥310 นั่ง 4 รอบก็คุ้ม";

const CHECKED = dateLabel("2026-11-04", LOCALE);
const EARLIER_CHECK = dateLabel("2026-10-20", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-20", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-20";
const ECO_CHECKED = dateLabel("2026-12-13", LOCALE);
const ECO_CHECKED_ISO = "2026-12-13";
// Re-checked 13 Dec 2026 with the English page (task R02): Osaka Metro digital tickets (EN), Enjoy Eco Card,
// Special Discount Tickets (overseas-visitor OSAKA 1-Day / 2-Day Pass, sales 1 Apr 2019 – 31 Mar 2020) and
// Keihan's KYOTO-OSAKA SIGHTSEEING PASS 1day (Osaka Metro) ¥2,160.
const TABLE_CHECKED_ISO = "2026-12-13";
const KEIHAN_PASS = 2160;

const METRO_URL = klookFor(osakaMetroDayPass.url, LOCALE);
const AMAZING_URL = klookFor(osakaAmazingPassUrl, LOCALE);

const OFFICIAL_ECO_URL = "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php";
const OFFICIAL_AMAZING_URL = "https://osaka-amazing-pass.com/en/";
const OFFICIAL_DIGITAL_URL =
  "https://subway.osakametro.co.jp/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";
const OFFICIAL_FARES_URL = "https://subway.osakametro.co.jp/en/guide/fare/fare/price.php";
const OFFICIAL_ROUTE_SEARCH_URL = "https://kensaku.osakametro.co.jp/route/en/web/dia/";
const OFFICIAL_KEIHAN_URL = "https://www.keihan.co.jp/travel/en/tickets/special/osaka-subway";
const OFFICIAL_SPECIAL_TICKETS_URL = "https://subway.osakametro.co.jp/en/guide/page/otoku-joshaken_tsunen.php";
const OFFICIAL_DIGITAL_EN_URL =
  "https://subway.osakametro.co.jp/en/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";
const OFFICIAL_MAP_URL = "https://subway.osakametro.co.jp/en/guide/routemap.php";
const OFFICIAL_DISCOUNTS_URL = "https://subway.osakametro.co.jp/guide/page/waribiki_ichiran.php";
const OFFICIAL_ZONES_URL = "https://subway.osakametro.co.jp/guide/libray/kusuuhyou/kusuuhyou20261001.pdf";

const ECO_WEEKDAY = 820;
const ECO_WEEKEND = 620;
const ECO_CHILD = 310;
const AMAZING_1_DAY = 3500;
const AMAZING_2_DAY = 5000;
const FARE_2KU = 240;

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const ridesToBeat = (pass: number, fare: number) => Math.floor(pass / fare) + 1;

const priceRows = [
  { pass: "Enjoy Eco Card (1 วัน)", sub: "บัตรแม่เหล็กจากเครื่องขายตั๋วในสถานี", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "ใช้ได้ในวันที่ระบุบนบัตรเมื่อผ่านประตูตรวจตั๋วครั้งแรก" },
  { pass: "Osaka Metro / Osaka City Bus 1-day Pass", sub: "ตั๋วประเภทเดียวกันในรูปแบบ QR Code", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "ใช้ได้ในวันที่เริ่มใช้ โดยต้องเริ่มใช้ภายใน 30 วันหลังซื้อ" },
  { pass: "Yoh-okoshi 30h Pass", sub: "เป็นตัวเลือกที่ใกล้เคียงตั๋ว 2 วันมากที่สุด แต่ใช้กับรถบัสไม่ได้", weekday: "¥1,200", weekend: "¥1,200", child: "¥600", valid: "30 ชั่วโมงนับจากเริ่มใช้ โดยต้องเริ่มภายใน 30 วันหลังซื้อ" },
];

const fareRows = [
  { zone: "1 ku", distance: "ไม่เกิน 3 กม.", adult: 190, child: 100 },
  { zone: "2 ku", distance: "3–7 กม.", adult: 240, child: 120 },
  { zone: "3 ku", distance: "7–13 กม.", adult: 290, child: 150 },
  { zone: "4 ku", distance: "13–19 กม.", adult: 340, child: 170 },
  { zone: "5 ku", distance: "เกิน 19 กม.", adult: 390, child: 200 },
];

const discountRows = [
  { place: "จุดชมวิว Floating Garden ตึก Umeda Sky Building", deal: "ลด 10% จากค่าเข้าชมปกติ" },
  { place: "หอคอยหลักของปราสาทโอซาก้า", deal: "ผู้ใหญ่ ¥1,200 → ¥1,080" },
  { place: "พิพิธภัณฑ์ประวัติศาสตร์โอซาก้า", deal: "ผู้ใหญ่ ¥600 → ¥540 (นิทรรศการถาวร)" },
  { place: "ชิงช้าสวรรค์เทมโปซัน", deal: "¥1,000 → ¥900" },
  { place: "เรือชมเมืองซานตามาเรีย", deal: "ผู้ใหญ่ ¥2,000 → ¥1,600" },
  { place: "จุดชมวิว Harukas 300", deal: "ลด 10% สำหรับบัตรเข้าชมวันเดียวกัน" },
  { place: "อาคารหลักของวัดชิเทนโนจิ", deal: "ผู้ใหญ่ ¥500 → ¥400" },
];

const comparisonRows = [
  {
    label: "ควรซื้อเมื่อ",
    eco: "วันที่เน้นนั่งรถไฟ เริ่มคุ้มเมื่อนั่งช่วง ¥240 ครบ 4 รอบในวันธรรมดา และ 3 รอบในวันหยุด",
    oneDay: `ค่าเข้าชมสถานที่ที่จะไปในวันนั้นรวมกันเกิน ${yen(AMAZING_1_DAY - ECO_WEEKDAY)} (ส่วนต่างจาก Enjoy Eco Card วันธรรมดา)`,
    twoDay: `เที่ยวเต็มวันทั้งสองวัน และค่าเข้าชมรวมเกินส่วนต่างราคา ${yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)} เมื่อเทียบกับ Enjoy Eco Card วันธรรมดา 2 ใบ`,
  },
  { label: "ราคา", eco: `วันธรรมดา ${yen(ECO_WEEKDAY)} เสาร์ อาทิตย์ และวันหยุดนักขัตฤกษ์ ${yen(ECO_WEEKEND)}`, oneDay: yen(AMAZING_1_DAY), twoDay: yen(AMAZING_2_DAY) },
  { label: "เด็ก", eco: yen(ECO_CHILD), oneDay: "ไม่มีราคาพิเศษสำหรับเด็ก เด็กจ่ายเท่าผู้ใหญ่", twoDay: "ไม่มีราคาพิเศษสำหรับเด็ก เด็กจ่ายเท่าผู้ใหญ่" },
  {
    label: "การเดินทาง",
    eco: "Osaka Metro ยกเว้นสถานียูเมชิมะ และรถบัส Osaka City Bus (ยกเว้นบางสาย)",
    oneDay: "Osaka Metro, New Tram, รถบัส Osaka City Bus (ยกเว้นบางสาย) และรถไฟฮันคิว ฮันชิน เคฮัน คินเท็ตสึ นันไก ส่วนใหญ่ภายในเมืองโอซาก้า",
    twoDay: "เหมือนแบบ 1 วัน ใช้ 2 วันติดกัน",
  },
  { label: "เข้าชมสถานที่", eco: "ไม่รวมค่าเข้าชม แต่ได้ส่วนลดค่าเข้าชมราว 20 แห่ง", oneDay: "เข้าชมสถานที่ท่องเที่ยวฟรีราว 40 แห่ง แห่งละ 1 ครั้ง", twoDay: "เข้าชมสถานที่ท่องเที่ยวฟรีราว 40 แห่ง แห่งละ 1 ครั้งตลอด 2 วัน" },
  { label: "การนับ 1 วัน", eco: "ใช้ได้ในวันที่ระบุบนบัตรเมื่อผ่านประตูตรวจตั๋วครั้งแรก", oneDay: "03:00 น. ถึง 02:59 น. ของเช้าวันถัดไป", twoDay: "2 วันติดกัน แต่ละวัน 03:00 น. ถึง 02:59 น." },
  {
    label: "ช่องทางซื้อ",
    eco: "สถานี Osaka Metro",
    oneDay: "ซื้อออนไลน์ที่ SURUTTO QRtto เท่านั้น (FAQ ทางการ 6 ธันวาคม 2026) ต้องใช้สมาร์ตโฟน",
    twoDay: "ซื้อออนไลน์ที่ SURUTTO QRtto เท่านั้น (FAQ ทางการ 6 ธันวาคม 2026) ต้องใช้สมาร์ตโฟน",
  },
];

const vsRows = [
  { scenario: "เที่ยว 1 วันในวันเสาร์ วันอาทิตย์ หรือวันหยุด", pick: "Enjoy Eco Card", note: `ราคา ${yen(ECO_WEEKEND)} เริ่มคุ้มเมื่อนั่งช่วง ¥240 ครบ 3 รอบ และทุกคนซื้อได้ที่เครื่องขายตั๋วในสถานี` },
  { scenario: "เที่ยว 1 วันในวันธรรมดา", pick: "Enjoy Eco Card", note: `ราคา ${yen(ECO_WEEKDAY)} เริ่มคุ้มเมื่อนั่งช่วง ¥240 ครบ 4 รอบ และได้ส่วนลดเหมือนตั๋ว 1 วันแบบดิจิทัล` },
  { scenario: "เดินทางกับเด็ก", pick: "Enjoy Eco Card", note: `ราคาเด็ก ${yen(ECO_CHILD)} ทุกวัน ส่วน Osaka Amazing Pass ไม่มีราคาพิเศษสำหรับเด็ก` },
  { scenario: "มาถึงช่วงบ่าย แล้วเที่ยวเต็มวันในวันถัดไป", pick: "Yoh-okoshi 30h Pass", note: "30 ชั่วโมงนับจากผ่านประตูตรวจตั๋วครั้งแรก ใช้ได้ทั้งช่วงบ่ายวันแรกและทั้งวันถัดไป ซึ่งตั๋วที่นับตามวันในปฏิทินทำไม่ได้" },
  { scenario: "วันที่เน้นเข้าชมสถานที่ท่องเที่ยวที่ต้องเสียค่าเข้า", pick: "Osaka Amazing Pass", note: `ราคา ${yen(AMAZING_1_DAY)} เข้าชมสถานที่ท่องเที่ยวฟรีราว 40 แห่ง แพงกว่า Enjoy Eco Card วันธรรมดา ${yen(AMAZING_1_DAY - ECO_WEEKDAY)} จึงควรคำนวณค่าเข้าชมรวมก่อน` },
  { scenario: "นั่งแค่ 2–3 รอบต่อวัน", pick: "ICOCA / Suica", note: "หากนั่งเพียงเท่านี้ การจ่ายค่าโดยสารตามจริงทีละรอบจะถูกกว่าตั๋ว 1 วันทุกแบบ" },
];

/** Table 1 (R02, 13 Dec 2026): every Osaka Metro pass a visitor is offered, one row each, the verdict row first. */
const passTableCols = ["พาส", "ราคาผู้ใหญ่", "ใครซื้อได้", "เส้นทาง (รถบัส Osaka City Bus?)", "ช่องทางซื้อ (ดิจิทัล?)", "เหมาะกับ"];
const passTableRows: { pass: string; cells: string[]; verdict?: boolean }[] = [
  {
    pass: "สรุป: Enjoy Eco Card (Osaka Metro Pass 1 วัน)",
    verdict: true,
    cells: [
      `วันธรรมดา ${yen(ECO_WEEKDAY)} เสาร์ อาทิตย์ และวันหยุด ${yen(ECO_WEEKEND)} (เด็ก ${yen(ECO_CHILD)})`,
      "ทุกคน ไม่ต้องใช้พาสปอร์ต",
      "Osaka Metro ทุกสายยกเว้นสถานียูเมชิมะ รถบัส Osaka City Bus ใช้ได้ (ยกเว้นบางสาย)",
      "เครื่องขายตั๋วในสถานีทุกสถานี และตั๋วเดียวกันแบบ QR Code บน SURUTTO QRtto / e METRO (มีแบบดิจิทัล)",
      `นักเดินทางส่วนใหญ่ เริ่มคุ้มเมื่อนั่งช่วง ${yen(FARE_2KU)} ครบ ${ridesToBeat(ECO_WEEKDAY, FARE_2KU)} รอบในวันธรรมดา และ ${ridesToBeat(ECO_WEEKEND, FARE_2KU)} รอบในวันหยุด`,
    ],
  },
  {
    pass: "\"Osaka Metro Pass\" 1 วัน / 2 วัน สำหรับนักท่องเที่ยวต่างชาติ",
    cells: [
      "ไม่มีราคาอย่างเป็นทางการในปัจจุบัน หน้าของ Osaka Metro สำหรับ OSAKA 1-Day / 2-Day Pass ที่ขายเฉพาะนักท่องเที่ยวต่างชาติ ระบุช่วงเวลาขายที่สิ้นสุดเมื่อ 31 มีนาคม 2020",
      "นักท่องเที่ยวต่างชาติ (ใช้พาสปอร์ต)",
      "Osaka Metro และรถบัส Osaka City Bus ตามข้อมูลทางการเดิม ควรตรวจสอบว่าใบยืนยันการจองจะออกตั๋วประเภทใดในปัจจุบัน",
      "ใบยืนยันการจองจากตัวแทนจำหน่าย เช่น Klook นำไปแลกที่โอซาก้าหรือใช้เป็น QR Code",
      "ผู้ที่ต้องการจ่ายเป็นสกุลเงินของตัวเองก่อนเดินทาง ควรเทียบกับราคาที่สถานีก่อน",
    ],
  },
  {
    pass: "Yoh-okoshi 30h Pass (ตัวเลือก 2 วันอย่างเป็นทางการ)",
    cells: [
      "¥1,200 (เด็ก ¥600)",
      "ทุกคน",
      "Osaka Metro ทุกสายรวมถึงสถานียูเมชิมะ รถบัส Osaka City Bus ใช้ไม่ได้",
      "SURUTTO QRtto / e METRO เท่านั้น (ดิจิทัลเท่านั้น)",
      "มาถึงช่วงบ่ายแล้วนั่งรถไฟใต้ดินเที่ยวเต็มวันในวันถัดไป",
    ],
  },
  {
    pass: "Osaka Amazing Pass 1 วัน",
    cells: [
      `${yen(AMAZING_1_DAY)} (ไม่มีราคาเด็ก)`,
      "ทุกคน",
      "Osaka Metro, รถบัส Osaka City Bus ใช้ได้, New Tram และรถไฟฮันคิว ฮันชิน เคฮัน คินเท็ตสึ นันไก ส่วนใหญ่ภายในเมืองโอซาก้า",
      "ซื้อออนไลน์ที่ SURUTTO QRtto เท่านั้น (ดิจิทัลเท่านั้น)",
      `วันที่ค่าเข้าชมรวมเกินส่วนต่าง ${yen(AMAZING_1_DAY - ECO_WEEKDAY)} เมื่อเทียบกับตั๋ววันธรรมดา เข้าชมสถานที่ฟรีราว 40 แห่ง`,
    ],
  },
  {
    pass: "Osaka Amazing Pass 2 วัน",
    cells: [
      `${yen(AMAZING_2_DAY)} (ไม่มีราคาเด็ก)`,
      "ทุกคน",
      "เหมือนแบบ 1 วัน ใช้ 2 วันติดกัน",
      "ซื้อออนไลน์ที่ SURUTTO QRtto เท่านั้น (ดิจิทัลเท่านั้น)",
      `เที่ยว 2 วันที่ค่าเข้าชมรวมเกิน ${yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)} เมื่อเทียบกับตั๋ววันธรรมดา 2 ใบ`,
    ],
  },
  {
    pass: "KYOTO-OSAKA SIGHTSEEING PASS 1day (Osaka Metro version, Keihan)",
    cells: [
      `${yen(KEIHAN_PASS)}`,
      "Keihan ขายเป็นพาสสำหรับนักท่องเที่ยวที่มาญี่ปุ่น",
      "รถไฟเคฮันสายหลัก (ไม่รวมสาย Otsu) สาย Uji และสาย Katano และเคเบิลคาร์ Iwashimizu-hachimangu รวมถึง Osaka Metro ทุกสาย และรถบัส Osaka City Bus ใช้ได้",
      "ตั๋ว QR Code ดิจิทัลซื้อออนไลน์ ขายตั้งแต่ 1 เมษายน 2026 ถึง 31 มีนาคม 2027 (มีแบบดิจิทัล)",
      "วันที่นั่งรถไฟเคฮันไปเกียวโต (Gion-Shijo, Fushimi-Inari) และนั่งรถไฟใต้ดินในโอซาก้า",
    ],
  },
];

/** Table 2 (R02): break-even by number of rides, at the 1-, 2- and 3-ku adult fares. */
const rideCounts = [2, 3, 4, 5, 6];
const breakEvenFares = [190, 240, 290];
const rideCell = (rides: number, fare: number) => {
  const total = rides * fare;
  const wd = total > ECO_WEEKDAY;
  const we = total > ECO_WEEKEND;
  return `${yen(total)}: ${wd ? `ตั๋ว 1 วันคุ้มกว่าในวันธรรมดา (+${yen(total - ECO_WEEKDAY)})` : we ? "ตั๋ว 1 วันคุ้มกว่าเฉพาะวันหยุด" : "จ่ายทีละรอบถูกกว่า"}`;
};

const routeRows = [
  {
    route: "นัมบะ → ปราสาทโอซาก้า → อุเมดะ → เทนโนจิ → นัมบะ",
    legs: "นัมบะ–ทานิมาจิ 4-โจเมะ ¥240, ทานิมาจิ 4-โจเมะ–ฮิงาชิอุเมดะ ¥240, อุเมดะ–เทนโนจิ ¥290, เทนโนจิ–นัมบะ ¥240",
    total: 1010,
  },
  {
    route: "นัมบะ → ปราสาทโอซาก้า → อุเมดะ → นัมบะ",
    legs: "นัมบะ–ทานิมาจิ 4-โจเมะ ¥240, ทานิมาจิ 4-โจเมะ–ฮิงาชิอุเมดะ ¥240, อุเมดะ–นัมบะ ¥240",
    total: 720,
  },
  { route: "นัมบะ → โอซาก้าโค (พิพิธภัณฑ์สัตว์น้ำไคยูคัง) → นัมบะ", legs: "นัมบะ–โอซาก้าโค เที่ยวละ ¥290", total: 580 },
];

const passVerdict = (total: number, pass: number) =>
  total > pass ? `ตั๋ว 1 วันประหยัด ${yen(total - pass)}` : total === pass ? "เท่ากัน" : `จ่ายทีละรอบถูกกว่า ${yen(pass - total)}`;

const passPoints = [
  {
    title: "ตั๋ว 26 ชั่วโมงและ 48 ชั่วโมงเลิกขายแล้ว",
    desc: `เว็บไซต์ส่วนใหญ่ที่ยังระบุว่า "Osaka Metro Pass" 1 วัน ¥1,000 หรือ 2 วัน ¥1,800 หมายถึงตั๋ว 26 ชั่วโมงและ 48 ชั่วโมงของ Osaka Metro ซึ่ง Osaka Metro เลิกขายทั้งสองแบบแล้วเมื่อ 30 กันยายน 2026 หากพบราคานี้สำหรับการเดินทางปี 2026 แสดงว่าข้อมูลในหน้านั้นเก่าแล้ว ตรวจสอบเมื่อ ${EARLIER_CHECK}`,
  },
  {
    title: "Yoh-okoshi 30h Pass ราคา ¥1,200 ที่ออกมาแทน",
    desc: `ตั้งแต่ 1 ตุลาคม 2026 Osaka Metro ขาย Yoh-okoshi 30h Pass ผู้ใหญ่ ¥1,200 เด็ก ¥600 ขายถึง 30 กันยายน 2027 ใช้ได้ 30 ชั่วโมงนับจากผ่านประตูตรวจตั๋วครั้งแรก ไม่ได้หมดอายุเมื่อรถไฟเที่ยวสุดท้ายของวันแรกออกไปแล้ว แม้จะมาถึงช่วงบ่าย ก็ยังใช้ได้เต็มวันในวันถัดไป ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ใช้เดินทางไปสถานียูเมชิมะได้ แต่ใช้กับรถบัสไม่ได้",
    desc: `30h Pass ใช้ได้กับ Osaka Metro ทุกสาย รวมถึงสถานียูเมชิมะบนส่วนต่อขยายของสายชูโอ แต่ใช้กับรถบัส Osaka City Bus, Imazato Liner และรถบัสแบบเรียกใช้ (on-demand) ไม่ได้เลย ตั๋วที่ใช้กับรถบัสได้คือตั๋ว 1 วัน ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ตั๋ว 1 วันของ Osaka Metro ปี 2026 ราคาเท่าไร?",
    a: "ตั๋ว 1 วันของ Osaka Metro คือ Enjoy Eco Card ผู้ใหญ่ ¥820 ในวันธรรมดา และ ¥620 ในวันเสาร์ วันอาทิตย์ และวันหยุดนักขัตฤกษ์ เด็ก ¥310 ทุกวัน ราคาผู้ใหญ่รวมค่าธรรมเนียมสิ่งอำนวยความสะดวกเพื่อการเข้าถึงในสถานี (barrier-free) ¥20 แล้ว และตั๋วแบบ QR Code ในแอป e METRO มีราคาเท่ากัน Osaka Metro เลิกขายตั๋ว 26 ชั่วโมง (¥1,000) และ 48 ชั่วโมง (¥1,800) แบบเดิมเมื่อ 30 กันยายน 2026 ไม่มีตั๋ว 2 วันขายที่สถานีแล้ว ตัวเลือกที่ใช้ได้นานกว่าและใกล้เคียงที่สุดคือ Yoh-okoshi 30h Pass ราคา ¥1,200 ส่วนตั๋ว 1 วัน / 2 วันสำหรับนักท่องเที่ยวต่างชาติไม่มีราคาอย่างเป็นทางการในปัจจุบัน (ข้อมูลทางการครั้งล่าสุดระบุช่วงขายสิ้นสุดเมื่อ 31 มีนาคม 2020) ตรวจสอบราคาเมื่อ 13 ธันวาคม 2026 ที่ subway.osakametro.co.jp",
  },
  {
    q: "ตั๋ว Osaka Metro ใช้กับรถไฟ JR หรือรถบัสในเมืองได้ไหม?",
    a: "รถบัสในเมืองใช้ได้ แต่ JR ใช้ไม่ได้ Enjoy Eco Card นั่งได้ไม่จำกัดเที่ยวตลอด 1 วันตามปฏิทิน บน Osaka Metro ทุกสายยกเว้นสถานียูเมชิมะ และรถบัส Osaka City Bus ยกเว้นสายที่ไป IKEA Tsuruhama และสายอื่นที่ระบุในข้อบังคับของผู้ให้บริการรถบัส ใช้กับ JR (สาย Osaka Loop Line และรถไฟไป Universal Studios Japan) ไม่ได้ และใช้กับรถไฟฮันคิว คิตะโอซาก้าคิวโก และคินเท็ตสึที่วิ่งต่อเนื่องเข้าสายรถไฟใต้ดิน ในช่วงที่อยู่นอกเขตของ Osaka Metro ไม่ได้ ส่วน 30h Pass ราคา ¥1,200 ใช้กับรถบัสไม่ได้เลย หากต้องการนั่ง JR สาย Osaka Loop ด้วย Osaka Metro ขาย ONE KANSAI Osaka Smart Access Pass ราคา ¥1,000 (เฉพาะผู้ใหญ่ ไม่รวมรถบัส) ตรวจสอบเมื่อ 13 ธันวาคม 2026 ที่ subway.osakametro.co.jp",
  },
  {
    q: "ตั๋ว Osaka Metro คุ้มไหม?",
    a: "คุ้ม เมื่อนั่งช่วง ¥240 ครบ 4 รอบในวันธรรมดา หรือ 3 รอบในวันหยุด ถ้านั่งช่วงที่ค่าโดยสารต่ำสุด ¥190 ต้องนั่ง 5 รอบในวันธรรมดา และ 4 รอบในวันหยุด หากเที่ยว 4 จุดในวันเดียว ได้แก่ นัมบะ ปราสาทโอซาก้า อุเมดะ และเทนโนจิ ค่าโดยสารเมื่อจ่ายแยกจะรวมเป็น ¥1,010 ตั๋ว 1 วันจึงประหยัด ¥190 ในวันธรรมดา (ตั๋ว ¥820) และ ¥390 ในวันหยุด (ตั๋ว ¥620) ส่วนค่าโดยสารไปกลับพิพิธภัณฑ์สัตว์น้ำไคยูคังรวม ¥580 ซึ่งถูกกว่าบัตรทั้งสองแบบ ตรวจสอบค่าโดยสารเมื่อ 20 พฤศจิกายน 2026 ในระบบค้นหาเส้นทางและค่าโดยสารของ Osaka Metro",
  },
  {
    q: "Osaka Metro Pass กับ Amazing Pass แบบไหนถูกกว่า?",
    a: "ถ้าใช้เพื่อเดินทางอย่างเดียว Osaka Metro Pass ถูกกว่า Enjoy Eco Card ราคา ¥820 ในวันธรรมดา เทียบกับ Osaka Amazing Pass 1 วันราคา ¥3,500 ซึ่งแพงกว่า ¥2,680 Amazing Pass (1 วัน ¥3,500 2 วัน ¥5,000 ไม่มีราคาพิเศษสำหรับเด็ก) จะถูกกว่าเฉพาะเมื่อค่าเข้าชมสถานที่ที่จะไปรวมกันเกินส่วนต่างนี้ พาสนี้รวมการเข้าชมสถานที่ราว 40 แห่ง และใช้กับรถไฟฮันคิว ฮันชิน เคฮัน คินเท็ตสึ และนันไกส่วนใหญ่ภายในเมืองโอซาก้าได้ด้วย ตรวจสอบราคาเมื่อ 13 ธันวาคม 2026 ที่หน้าตั๋วดิจิทัลของ Osaka Metro",
  },
  {
    q: "ซื้อตั๋ว Osaka Metro ได้ที่ไหนบ้าง?",
    a: "ซื้อได้ที่เครื่องขายตั๋วในสถานี Osaka Metro ทุกสถานีในวันที่ใช้ ไม่ต้องใช้พาสปอร์ตและไม่ต้องแลกรับตั๋ว สำนักงานจำหน่ายบัตรโดยสารประจำเดือนและร้านค้าในสถานีก็ขายเช่นกัน ตั๋วแบบ QR Code และ Yoh-okoshi 30h Pass จำหน่ายผ่านแอป e METRO และ SURUTTO QRtto และต้องเริ่มใช้ภายใน 30 วันหลังซื้อ ต้องนำใบยืนยันการจองจาก Klook พร้อมพาสปอร์ตไปแลกรับตั๋วที่สำนักงานขายตั๋วของ Osaka Metro หรือ Kansai Tourist Information Center ที่สนามบินคันไซ ตรวจสอบช่องทางจำหน่ายในสถานีและแอปเมื่อ 20 พฤศจิกายน 2026 และวิธีแลกรับตั๋วด้วยใบยืนยันการจองเมื่อ 20 ตุลาคม 2026",
  },
];

const chooserPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassChooserPrep[0], LOCALE, {
    label: "Osaka Metro Pass 1 วัน / 2 วัน",
    ctaLabel: "ดู Osaka Metro Pass →",
    why: "ตั๋วรถไฟใต้ดิน 1 วันแบบใบยืนยันการจอง จ่ายเป็นเงินบาทก่อนเดินทาง แล้วนำใบยืนยันการจองพร้อมพาสปอร์ตไปแลกรับตั๋วที่โอซาก้า",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[1], LOCALE, {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "เหมาะกับวันที่เน้นเข้าชมสถานที่ท่องเที่ยวที่ต้องเสียค่าเข้า ใช้ QR Code เดียวสำหรับรถไฟใต้ดิน รถไฟเอกชนในเมือง และการเข้าชมสถานที่ราว 40 แห่ง",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[2], LOCALE, {
    label: "ทัวร์ 1 วัน ปราสาทโอซาก้า ตึก Umeda Sky Building และล่องเรือ Tombori",
    ctaLabel: "ดูทัวร์โอซาก้า 1 วัน →",
    why: "เที่ยวปราสาทโอซาก้า อุเมดะ และโดทงโบริตามตัวอย่างแผนเที่ยวด้านล่าง โดยมีไกด์จัดเส้นทางให้",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[3], LOCALE, {
    label: "ตั๋วรถไฟด่วนสนามบิน JR Haruka",
    ctaLabel: "ดูตั๋ว Haruka →",
    why: "ตั๋วรถไฟใต้ดินโอซาก้าทุกแบบใช้เดินทางไปสนามบินคันไซไม่ได้ ส่วน Haruka วิ่งตรงไปเทนโนจิ โอซาก้า และชินโอซาก้า",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[4], LOCALE, {
    label: "eSIM ญี่ปุ่นจาก Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ระบบค้นหาเส้นทางและค่าโดยสารของ Osaka Metro ใช้งานผ่านเว็บเบราว์เซอร์ได้ หากต้องการเช็กระหว่างเดินทางว่าตั๋ว 1 วันคุ้มไหม จึงต้องมีอินเทอร์เน็ตมือถือ",
  }),
];

const sameDayPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassTripPrep[0], LOCALE, {
    label: "ทัวร์อาหารกลางวันโดทงโบริ",
    ctaLabel: "ดูทัวร์อาหาร →",
    why: "ทัวร์ระบุเวลา 11:00–14:00 น. จึงจัดไว้ช่วงกลางวันของวันที่ใช้ตั๋วได้พอดี และยังมีเวลาช่วงบ่ายสำหรับนั่งรถไฟเที่ยวต่อ",
  }),
  withKlookLocale(osakaMetroPassTripPrep[1], LOCALE, {
    label: "โรงแรมย่านนัมบะ",
    ctaLabel: "ดูโรงแรมย่านนัมบะบน Klook →",
    why: "ย่านสำคัญทางตอนใต้บนรถไฟสายมิโดสุจิ แผนเที่ยวส่วนใหญ่ในวันที่ใช้ตั๋วจึงเริ่มและจบได้ด้วยการนั่งรถไฟโดยไม่ต้องเปลี่ยนสาย",
  }),
  withKlookLocale(osakaMetroPassTripPrep[2], LOCALE, {
    label: "โรงแรมย่านอุเมดะ / สถานีโอซาก้า",
    ctaLabel: "ดูโรงแรมใกล้สถานีโอซาก้าบน Klook →",
    why: "ย่านสำคัญทางตอนเหนือบนรถไฟสายมิโดสุจิ จากนัมบะอยู่ในเขตค่าโดยสาร 2 ku และเหมาะกว่าหากจะต่อรถไฟชินคันเซ็น",
  }),
  withKlookLocale(osakaMetroPassTripPrep[3], LOCALE, {
    label: "ตั๋วรถไฟด่วนสนามบิน JR Haruka",
    ctaLabel: "ดูตั๋ว Haruka →",
    why: "ตั๋ว Osaka Metro ทุกแบบใช้เดินทางไปสนามบินคันไซไม่ได้ ส่วน Haruka วิ่งตรงไปเทนโนจิ โอซาก้า และชินโอซาก้า",
  }),
  withKlookLocale(osakaMetroPassTripPrep[4], LOCALE, {
    label: "ตั๋วรถไฟด่วนพิเศษนันไก Rapi:t",
    ctaLabel: "ดูตั๋ว Rapi:t →",
    why: "อีกทางเลือกสำหรับเดินทางไปนัมบะ โดยนันไกระบุว่าจากสนามบินคันไซใช้เวลาอย่างน้อย 34 นาทีโดยไม่ต้องเปลี่ยนขบวน",
  }),
  withKlookLocale(osakaMetroPassTripPrep[5], LOCALE, {
    label: "eSIM ญี่ปุ่นจาก Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "การค้นหาเส้นทางและค่าโดยสารแบบเรียลไทม์ต้องใช้อินเทอร์เน็ตมือถือ โดยระบบค้นหาค่าโดยสารของ Osaka Metro ใช้งานผ่านเว็บเบราว์เซอร์",
  }),
];

/** Same three cards as the English page's osakaMetroPassSameDayCards (P01, 3 Dec 2026), from the localized lists above. */
const sameDayCards: KlookSameDayCard[] = [
  { ...chooserPrep[2], kind: "ทัวร์ 1 วัน" },
  { ...sameDayPrep[0], kind: "ทัวร์อาหาร" },
  { ...sameDayPrep[1], kind: "โรงแรม" },
];

/** Same two cards as the English page's osakaMetroPassArrivalCards (R02, 13 Dec 2026): JR Haruka and the Klook eSIM. */
const arrivalCards: KlookSameDayCard[] = [
  { ...chooserPrep[3], kind: "รถไฟสนามบิน" },
  { ...chooserPrep[4], kind: "eSIM" },
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
      {children}
    </p>
  );
}

function Table({ head, rows, caption, boldFirstRow = false }: { head: string[]; rows: ReactNode[][]; caption?: ReactNode; boldFirstRow?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          {caption ? (
            <caption style={{ captionSide: "bottom", padding: "0.6rem 0.75rem", fontSize: "0.82rem", color: "var(--text-muted)", textAlign: "left" }}>
              {caption}
            </caption>
          ) : null}
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `blank-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? undefined : { fontSize: "0.85rem", fontWeight: boldFirstRow && r === 0 ? 700 : undefined }}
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

function MetroCta({ className = styles.pickCta, marginTop = "0.5rem" }: { className?: string; marginTop?: string }) {
  return (
    <KlookLink href={METRO_URL} className={className} target="_blank" rel={KLOOK_REL} style={{ marginTop, display: "inline-block" }}>
      เช็กราคา Osaka Metro Pass บน Klook →
    </KlookLink>
  );
}

export default function ThOsakaMetroPassPage({ updated }: { updated: PageUpdated }) {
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
            ตั๋ว 1 วันของ Osaka Metro ที่หลายคนเรียกว่าตั๋วรถไฟใต้ดินโอซาก้า คือ Enjoy Eco Card คู่มือนี้สรุปราคา ใช้กับอะไรได้บ้าง
            นั่งกี่รอบถึงคุ้ม และเมื่อไรที่ Osaka Amazing Pass ตั๋ว 30 ชั่วโมง หรือ ICOCA เป็นตัวเลือกที่ดีกว่า
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาเมื่อ ${PRICE_CHECKED}`, "แหล่งข้อมูลอย่างเป็นทางการ", "คำนวณว่านั่งกี่รอบถึงเริ่มคุ้ม"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <p className={styles.bodyText}>
          ตั๋ว 1 วันของ Osaka Metro คือ Enjoy Eco Card ราคา <strong>ผู้ใหญ่ {yen(ECO_WEEKDAY)} ในวันธรรมดา และ {yen(ECO_WEEKEND)} ในวันเสาร์ วันอาทิตย์ และวันหยุดนักขัตฤกษ์</strong> (เด็ก {yen(ECO_CHILD)}) นั่งได้ไม่จำกัดเที่ยวตลอด 1 วันตามปฏิทิน ทั้ง Osaka Metro (ยกเว้นสถานียูเมชิมะ) และรถบัส Osaka City Bus (Osaka Metro ตรวจสอบเมื่อ {ECO_CHECKED}) ส่วน &quot;Osaka Metro Pass&quot; แบบ 1 วันและ 2 วันสำหรับนักท่องเที่ยวต่างชาติไม่มีราคาอย่างเป็นทางการในปัจจุบัน เพราะข้อมูลของ Osaka Metro เองสำหรับพาสนี้สิ้นสุดเมื่อ 31 มีนาคม 2020 ตัวเลือก 2 วันอย่างเป็นทางการคือ Yoh-okoshi 30h Pass ราคา ¥1,200 และ <Link href="/th/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>Osaka Amazing Pass</Link> ที่รวมสถานที่ท่องเที่ยวราว 40 แห่ง ราคา 1 วัน {yen(AMAZING_1_DAY)} และ 2 วัน {yen(AMAZING_2_DAY)} ตั๋ว {yen(ECO_WEEKDAY)} เริ่มคุ้มเมื่อนั่งช่วง {yen(FARE_2KU)} ครบ {ridesToBeat(ECO_WEEKDAY, FARE_2KU)} รอบในวันธรรมดา ({ridesToBeat(ECO_WEEKDAY, 190)} รอบหากเป็นค่าโดยสารต่ำสุด ¥190) และ {ridesToBeat(ECO_WEEKEND, FARE_2KU)} รอบในวันหยุด หากเที่ยวนัมบะ ปราสาทโอซาก้า อุเมดะ และเทนโนจิในวันเดียว (ค่าโดยสารเมื่อจ่ายแยกรวม {yen(routeRows[0].total)}) จะประหยัดได้ {yen(routeRows[0].total - ECO_WEEKDAY)} ในวันธรรมดา
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0.25rem 0 1.5rem" }}>
          <KlookLink href={METRO_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
            เช็กราคา Osaka Metro Pass บน Klook →
          </KlookLink>
          <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            ดู Osaka Amazing Pass บน Klook →
          </KlookLink>
        </div>

        <BookingEsimCard lead="ระบบค้นหาเส้นทางและค่าโดยสารของ Osaka Metro ใช้งานผ่านเว็บเบราว์เซอร์ได้ จึงควรเตรียมอินเทอร์เน็ตมือถือก่อนเดินทาง" />

        <KlookSameDayCards heading="กิจกรรมที่จองเพิ่มได้สำหรับวันที่ใช้พาส" cards={sameDayCards} />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ราคา 1 วัน</p>
                <p className={styles.verdictStatValue}>¥820 / วันหยุด ¥620</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ตัวเลือกสำหรับ 2 วัน</p>
                <p className={styles.verdictStatValue}>30h Pass ¥1,200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ราคาเด็ก</p>
                <p className={styles.verdictStatValue}>¥310 (1 วัน)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> <strong>Osaka Metro Pass แบบ 1 วันก็คือ Enjoy Eco Card</strong> ซึ่งเป็นตั๋วประเภทเดียวกันและราคาเท่ากัน
              วันธรรมดา ¥820 วันหยุด ¥620 ซื้อได้ทั้งแบบบัตรจากเครื่องขายตั๋วในสถานีและแบบ QR Code บนมือถือ เด็ก ¥310 ปัจจุบันไม่มีตั๋วแบบ
              2 วันจำหน่ายแล้ว Osaka Metro เลิกขายตั๋ว 26 ชั่วโมงและ 48 ชั่วโมงเมื่อ 30 กันยายน 2026 แล้วออก{" "}
              <strong>Yoh-okoshi 30h Pass ราคา ¥1,200</strong> (เด็ก ¥600) มาแทน ใช้ได้ 30 ชั่วโมงนับจากผ่านประตูตรวจตั๋วครั้งแรก
              ไปยูเมชิมะได้ แต่ใช้กับรถบัสไม่ได้ ถ้าเที่ยว 1 วันให้ซื้อตั๋ว 1 วันราคา ¥620–820 หากแผนเที่ยวคร่อม 2 วันตามปฏิทิน ให้เลือกตั๋ว
              30 ชั่วโมงราคา ¥1,200 ถ้านั่งแค่ 2–3 รอบ ใช้ <strong>ICOCA</strong> จ่ายทีละรอบ
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              จำนวนรอบที่ต้องนั่งรถไฟขึ้นอยู่กับทำเลที่พัก{" "}
              <Link href="/guides/attractions/where-to-stay-in-osaka">คู่มือเลือกย่านที่พักในโอซาก้า (ภาษาอังกฤษ)</Link>{" "}
              เปรียบเทียบนัมบะ ชินไซบาชิ และอุเมดะ ซึ่งอยู่บนสายมิโดสุจิทั้งหมด
            </p>
            <MetroCta className={styles.verdictBtn} marginTop="1rem" />
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              ราคา Enjoy Eco Card, 30h Pass และ Osaka Amazing Pass ตรวจสอบเมื่อ {PRICE_CHECKED} ที่ subway.osakametro.co.jp และ
              osaka-amazing-pass.com เงื่อนไขอื่นตรวจสอบเมื่อ {CHECKED} คู่มือนี้ช่วยเลือกตั๋ว ส่วนข้อมูลเส้นทาง สถานีหลัก และบัตร IC ดูได้ที่{" "}
              <Link href="/guides/transport/osaka-transportation" style={{ fontWeight: 600 }}>
                คู่มือการเดินทางในโอซาก้า (ภาษาอังกฤษ)
              </Link>
            </p>
          </div>
        </div>

        {/* Which pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>ตั๋วรถไฟใต้ดินโอซาก้าควรซื้อแบบไหน?</h2>
          <p className={styles.bodyText}>
            นักเดินทางส่วนใหญ่ควรเลือก Enjoy Eco Card ราคา {yen(ECO_WEEKDAY)} / {yen(ECO_WEEKEND)} เพราะเป็นตั๋วรถไฟใต้ดินโอซาก้าแบบไม่จำกัดเที่ยวที่ราคาถูกที่สุด
            และเริ่มคุ้มเมื่อนั่งช่วง {yen(FARE_2KU)} ครบ {ridesToBeat(ECO_WEEKDAY, FARE_2KU)} รอบในวันธรรมดา Osaka Amazing Pass
            เหมาะกับวันที่เข้าชมสถานที่ท่องเที่ยวหลายแห่ง 30h Pass เหมาะกับวันที่เดินทางมาถึงช่วงบ่าย พาสของ Keihan ราคา {yen(KEIHAN_PASS)} เหมาะกับวันที่ไปเกียวโตด้วย และ ICOCA เหมาะกับวันที่นั่งรถไฟไม่กี่รอบหรือต้องนั่งรถไฟ JR
          </p>
          <Table head={passTableCols} rows={passTableRows.map((row) => [row.pass, ...row.cells])} boldFirstRow />
          <SourceNote>
            ตรวจสอบล่าสุด: {TABLE_CHECKED_ISO} แหล่งข้อมูล:{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro Enjoy Eco Card</a>,{" "}
            <a href={OFFICIAL_DIGITAL_EN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>ตั๋วดิจิทัลของ Osaka Metro (30h Pass, Amazing Pass)</a>,{" "}
            <a href={OFFICIAL_SPECIAL_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>ตั๋วราคาพิเศษของ Osaka Metro (พาสสำหรับนักท่องเที่ยวต่างชาติ)</a>,{" "}
            <a href={OFFICIAL_AMAZING_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>เว็บไซต์อย่างเป็นทางการของ Osaka Amazing Pass</a>{" "}
            และ{" "}
            <a href={OFFICIAL_KEIHAN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Keihan KYOTO-OSAKA SIGHTSEEING PASS (Osaka Metro)</a>
          </SourceNote>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0.5rem 0 0" }}>
            <KlookLink href={METRO_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              เช็กราคา Osaka Metro Pass บน Klook →
            </KlookLink>
            <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดู Osaka Amazing Pass บน Klook →
            </KlookLink>
          </div>
        </section>

        {/* R02 (13 Dec 2026): the arrival-day bookings under table 1 — Haruka and the Klook eSIM. */}
        <KlookSameDayCards heading="มาถึงวันเดียวกันใช่ไหม? จองรถไฟสนามบินและอินเทอร์เน็ตมือถือ" cards={arrivalCards} />

        {/* Table 2: break-even by number of rides */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เริ่มคุ้มเมื่อไร</span>
          <h2 className={styles.sectionTitle}>ต้องนั่งกี่รอบตั๋ว Osaka Metro ถึงจะคุ้ม?</h2>
          <p className={styles.bodyText}>
            นั่ง 4 รอบในวันธรรมดา และ 3 รอบในวันหยุด โดยนั่งช่วง {yen(FARE_2KU)} 4 รอบรวมเป็น {yen(FARE_2KU * 4)} เทียบกับตั๋ว {yen(ECO_WEEKDAY)} และ 3 รอบรวมเป็น {yen(FARE_2KU * 3)} เทียบกับราคาวันหยุด {yen(ECO_WEEKEND)} ค่าโดยสาร Osaka Metro เริ่มต้นที่ ¥190 (1 ku ไม่เกิน 3 กม.) และการเดินทางระยะสั้นในใจกลางเมืองส่วนใหญ่ เช่น อุเมดะ–นัมบะ ราคา ¥240
          </p>
          <Table
            head={["จำนวนรอบต่อวัน", ...breakEvenFares.map((f) => `รอบละ ${yen(f)}`)]}
            rows={[
              ["รอบที่เริ่มคุ้ม", ...breakEvenFares.map((f) => `รอบที่ ${ridesToBeat(ECO_WEEKDAY, f)} ในวันธรรมดา รอบที่ ${ridesToBeat(ECO_WEEKEND, f)} ในวันหยุด`)],
              ...rideCounts.map((n) => [`${n} รอบ`, ...breakEvenFares.map((f) => rideCell(n, f))]),
            ]}
            boldFirstRow
          />
          <SourceNote>
            ตรวจสอบล่าสุด: {TABLE_CHECKED_ISO} (ราคาพาส) ค่าโดยสารตามเขต {PRICE_CHECKED_ISO} แหล่งข้อมูล:{" "}
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>ค่าโดยสาร Osaka Metro</a>{" "}
            และ{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Enjoy Eco Card</a> ค่าโดยสารผู้ใหญ่รวมค่าธรรมเนียม barrier-free แล้ว จำนวนรอบคำนวณจากค่าโดยสารเหล่านี้
          </SourceNote>
        </section>

        {/* Sample days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตัวอย่างแผนเที่ยว 1 วัน</span>
          <h2 className={styles.sectionTitle}>เที่ยวโอซาก้าด้วยรถไฟใต้ดิน 1 วัน ซื้อตั๋วแบบ 1 วันคุ้มไหม?</h2>
          <p className={styles.bodyText}>
            หากเที่ยว 4 จุดในวันเดียว ได้แก่ นัมบะ ปราสาทโอซาก้า อุเมดะ และเทนโนจิ ค่าโดยสารเมื่อจ่ายแยกจะรวมเป็น {yen(routeRows[0].total)} ตั๋ว 1
            วันจึงประหยัด {yen(routeRows[0].total - ECO_WEEKDAY)} ในวันธรรมดา และ {yen(routeRows[0].total - ECO_WEEKEND)}{" "}
            ในวันหยุด หากตัดสถานที่ออก 1 จุด หรือเดินทางไปกลับเพียงแห่งเดียว การจ่ายทีละรอบอาจถูกกว่า
          </p>
          <Table
            head={["แผนเที่ยว", "เส้นทาง (ค่าโดยสารผู้ใหญ่ต่อรอบ)", "ค่าโดยสารรวมเมื่อจ่ายแยก", `เทียบกับตั๋ววันธรรมดา ${yen(ECO_WEEKDAY)}`, `เทียบกับตั๋ววันหยุด ${yen(ECO_WEEKEND)}`]}
            rows={routeRows.map((row) => [row.route, row.legs, yen(row.total), passVerdict(row.total, ECO_WEEKDAY), passVerdict(row.total, ECO_WEEKEND)])}
          />
          <SourceNote>
            ตรวจสอบล่าสุด {PRICE_CHECKED_ISO} ค่าโดยสารจาก{" "}
            <a href={OFFICIAL_ROUTE_SEARCH_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              ระบบค้นหาเส้นทางและค่าโดยสารของ Osaka Metro
            </a>{" "}
            และ{" "}
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              ตารางค่าโดยสาร
            </a>{" "}
            ไปปราสาทโอซาก้าให้ลงที่สถานีทานิมาจิ 4-โจเมะ Enjoy Eco Card ไม่รวมค่าเข้าชม ดูค่าใช้จ่ายสำหรับการเที่ยวปราสาทได้ใน{" "}
            <Link href="/th/guides/attractions/osaka-castle-tickets" style={{ fontWeight: 600 }}>
              คู่มือตั๋วปราสาทโอซาก้า
            </Link>{" "}
            ส่วนค่าใช้จ่ายสำหรับเที่ยวพิพิธภัณฑ์สัตว์น้ำดูได้ใน{" "}
            <Link href="/th/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={{ fontWeight: 600 }}>
              คู่มือตั๋วไคยูคัง
            </Link>
          </SourceNote>
        </section>

        <EsimCtaTop />

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋วรถไฟใต้ดินโอซาก้า 1 วันราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            ตั๋ว 1 วันของ Osaka Metro คือ Enjoy Eco Card ผู้ใหญ่ ¥820 ในวันธรรมดา และ ¥620 ในวันเสาร์ วันอาทิตย์ และวันหยุดนักขัตฤกษ์ เด็ก ¥310 ตั๋วแบบ QR
            Code มีราคาเท่ากัน และตัวเลือกที่ถูกที่สุดสำหรับ 2 วันคือ Yoh-okoshi 30h Pass ราคา ¥1,200 &quot;Osaka Metro Pass&quot;
            เป็นชื่อที่นักเดินทางใช้เรียก ไม่ใช่ชื่อทางการของตั๋ว ตารางนี้จึงแสดงประเภทตั๋วที่จำหน่ายอยู่ในปัจจุบัน ราคาผู้ใหญ่รวมค่าธรรมเนียมสิ่งอำนวยความสะดวกเพื่อการเข้าถึงในสถานี
            ¥20 แล้ว ส่วนตั๋วที่ซื้อไว้ในราคาเดิม ¥800 หรือ ¥600 ยังใช้ได้
          </p>
          <Table
            caption={<>ราคาอย่างเป็นทางการของ Osaka Metro สำหรับ Enjoy Eco Card ตั๋ว 1 วันแบบดิจิทัล และ 30h Pass ตรวจสอบเมื่อ {ECO_CHECKED}</>}
            head={["ตั๋ว", "ผู้ใหญ่ (วันธรรมดา)", "ผู้ใหญ่ (เสาร์ อาทิตย์ และวันหยุด)", "เด็ก", "ระยะเวลาใช้งาน"]}
            rows={priceRows.map((row) => [
              <>
                {row.pass}
                <span style={{ display: "block", fontWeight: 400, fontSize: "0.8rem", color: "var(--text-muted)" }}>{row.sub}</span>
              </>,
              row.weekday,
              row.weekend,
              row.child,
              row.valid,
            ])}
          />
          <SourceNote>
            ตรวจสอบล่าสุด {ECO_CHECKED_ISO} แหล่งข้อมูล:{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              หน้า Enjoy Eco Card ของ Osaka Metro
            </a>{" "}
            และ{" "}
            <a href={OFFICIAL_DIGITAL_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              หน้าตั๋วดิจิทัล (30h Pass ภาษาญี่ปุ่น)
            </a>{" "}
            ราคาวันหยุดพิจารณาจากวันที่ในปฏิทิน ไม่ใช่จากตารางเดินรถ
          </SourceNote>
          <MetroCta />
        </section>

        {/* Worth it */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เริ่มคุ้มเมื่อไร</span>
          <h2 className={styles.sectionTitle}>Osaka Metro Pass คุ้มไหมในแต่ละเขตค่าโดยสาร?</h2>
          <p className={styles.bodyText}>
            คุ้ม เมื่อนั่งช่วง ¥240 ครบ 4 รอบในวันธรรมดา (¥960 เทียบกับตั๋ว ¥820) หรือ 3 รอบในวันหยุด (¥720 เทียบกับ ¥620)
            ค่าโดยสารคิดตามระยะทาง ตารางนี้จึงแสดงจำนวนรอบที่ต้องนั่งเพื่อให้ตั๋ว 1 วันคุ้มกว่าการจ่ายทีละรอบ
          </p>
          <Table
            caption={<>ค่าโดยสารปกติอย่างเป็นทางการ รวมค่าธรรมเนียมสิ่งอำนวยความสะดวกเพื่อการเข้าถึงในสถานีแล้ว ตรวจสอบเมื่อ {PRICE_CHECKED} จำนวนรอบคำนวณโดยเว็บไซต์นี้</>}
            head={["เขตค่าโดยสาร (ku)", "ระยะทาง", "ค่าโดยสารผู้ใหญ่", `เริ่มคุ้มกว่าตั๋ว ${yen(ECO_WEEKDAY)} ที่รอบ`, `เริ่มคุ้มกว่าตั๋ว ${yen(ECO_WEEKEND)} ที่รอบ`, "ค่าโดยสารเด็ก", `เริ่มคุ้มกว่าตั๋ว ${yen(ECO_CHILD)} ที่รอบ`]}
            rows={fareRows.map((row) => [
              row.zone,
              row.distance,
              yen(row.adult),
              `รอบที่ ${ridesToBeat(ECO_WEEKDAY, row.adult)}`,
              `รอบที่ ${ridesToBeat(ECO_WEEKEND, row.adult)}`,
              yen(row.child),
              `รอบที่ ${ridesToBeat(ECO_CHILD, row.child)}`,
            ])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            อุเมดะ–นัมบะบนสายมิโดสุจิอยู่ในเขตค่าโดยสาร 2 ku ราคา ¥240 หากเดินทางไปกลับระหว่างสองย่านนี้และนั่งไปที่อื่นอีก 2 รอบ ตั๋ว 1 วันก็คุ้มแล้ว
            เขตค่าโดยสารระหว่างสถานีอื่นดูได้ใน{" "}
            <a href={OFFICIAL_ZONES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              ตารางเขตค่าโดยสารของ Osaka Metro
            </a>{" "}
            (PDF ภาษาญี่ปุ่น) ถ้านั่งแค่ 2–3 รอบ ใช้ ICOCA จ่ายทีละรอบแทน ดูสถานที่ซื้อและค่ามัดจำได้ใน{" "}
            <Link href="/th/guides/transport/ic-cards-japan" style={{ fontWeight: 600 }}>
              คู่มือบัตร IC ญี่ปุ่น
            </Link>
          </p>
        </section>

        {/* Tourists */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สำหรับนักท่องเที่ยว</span>
          <h2 className={styles.sectionTitle}>มีตั๋ว Osaka Metro สำหรับนักท่องเที่ยวไหม?</h2>
          <p className={styles.bodyText}>
            ไม่จำเป็นต้องหาตั๋ว 1 วันสำหรับนักท่องเที่ยวโดยเฉพาะ ทุกคนซื้อ Enjoy Eco Card ได้ในราคาเดียวกัน และไม่ต้องใช้พาสปอร์ต ตั๋วแบบดิจิทัลคือ
            Osaka Metro / Osaka City Bus 1-day Pass ราคาเท่ากัน และใช้เป็น QR Code บนมือถือได้ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            ตั๋วสำหรับนักท่องเที่ยวคือแบบใบยืนยันการจองจาก Klook ซึ่งต้องนำไปแลกรับตั๋วพร้อมพาสปอร์ต และ Osaka Amazing Pass ที่รวมสิทธิ์เข้าชมสถานที่ราว 40
            แห่งนอกเหนือจากการเดินทาง ทั้งสองแบบอธิบายไว้ด้านล่าง
          </p>
        </section>

        {/* Discounts */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ส่วนลด</span>
          <h2 className={styles.sectionTitle}>ใช้ตั๋วนี้รับส่วนลดที่สถานที่ท่องเที่ยวใดได้บ้าง?</h2>
          <p className={styles.bodyText}>
            แสดงบัตรในวันที่บัตรใช้งานได้ เพื่อรับส่วนลดค่าเข้าชมสถานที่ท่องเที่ยวราว 20 แห่งในเมืองโอซาก้า ตารางนี้รวบรวมสถานที่ที่รู้จักกันดี
            ส่วนสถานที่ไหนคุ้มกับค่าเข้าชม ดูได้ใน{" "}
            <Link href="/guides/attractions/things-to-do-osaka" style={{ fontWeight: 600 }}>
              คู่มือที่เที่ยวโอซาก้า (ภาษาอังกฤษ)
            </Link>
          </p>
          <Table
            caption={<>อ้างอิงจากรายชื่อสถานที่ที่ร่วมรายการส่วนลดของ Osaka Metro ตรวจสอบเมื่อ {CHECKED} ส่วนลดอาจเปลี่ยนโดยไม่แจ้งล่วงหน้า</>}
            head={["สถานที่", "ส่วนลด"]}
            rows={discountRows.map((row) => [row.place, row.deal])}
          />
          <SourceNote>
            รายชื่อทั้งหมด:{" "}
            <a href={OFFICIAL_DISCOUNTS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              สถานที่ที่ร่วมรายการส่วนลดของ Osaka Metro
            </a>{" "}
            (ภาษาญี่ปุ่น)
          </SourceNote>
        </section>

        {/* Amazing Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>Osaka Metro Pass กับ Amazing Pass แบบไหนถูกกว่า?</h2>
          <p className={styles.bodyText}>
            ถ้าใช้เพื่อเดินทางอย่างเดียว Osaka Metro Pass ถูกกว่า Enjoy Eco Card ราคา {yen(ECO_WEEKDAY)} ในวันธรรมดา เทียบกับ Amazing Pass 1 วันราคา {yen(AMAZING_1_DAY)} ต่างกัน {yen(AMAZING_1_DAY - ECO_WEEKDAY)} Amazing Pass จะถูกกว่าก็ต่อเมื่อค่าเข้าชมสถานที่ที่จะใช้ในวันนั้นรวมกันเกินส่วนต่างนี้{" "}
            ตอนนี้ Amazing Pass ราคา 1 วัน {yen(AMAZING_1_DAY)} และ 2 วัน {yen(AMAZING_2_DAY)} ขายถึง 31 มีนาคม 2027
            หน้าเว็บที่ยังระบุราคา ¥2,500 และ ¥3,300 เป็นข้อมูลเก่าแล้ว แผนเที่ยว 1 วันและ 2 วันพร้อมเวลา รายชื่อสถานที่ปี 2026
            ทั้งหมด และการคำนวณของแต่ละแผนอยู่ใน{" "}
            <Link href="/th/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
              คู่มือ Osaka Amazing Pass
            </Link>{" "}
            ตารางนี้เปรียบเทียบเฉพาะขอบเขตการใช้งานของตั๋วแต่ละประเภท
          </p>
          <Table
            caption={<>จาก subway.osakametro.co.jp และ osaka-amazing-pass.com ราคาตรวจสอบเมื่อ {PRICE_CHECKED} ขอบเขตการใช้และช่องทางซื้อตรวจสอบเมื่อ {CHECKED}</>}
            head={["", "Enjoy Eco Card", "Amazing Pass 1 วัน", "Amazing Pass 2 วัน"]}
            rows={comparisonRows.map((row) => [row.label, row.eco, row.oneDay, row.twoDay])}
          />
          <SourceNote>
            ตรวจสอบล่าสุด {PRICE_CHECKED_ISO} แหล่งข้อมูล:{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro Enjoy Eco Card</a>{" "}
            และ{" "}
            <a href={OFFICIAL_AMAZING_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>เว็บไซต์อย่างเป็นทางการของ Osaka Amazing Pass</a>
          </SourceNote>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            วิธีคำนวณ: Amazing Pass 1 วันแพงกว่า Enjoy Eco Card วันธรรมดา {yen(AMAZING_1_DAY - ECO_WEEKDAY)} และแพงกว่าบัตรวันหยุด{" "}
            {yen(AMAZING_1_DAY - ECO_WEEKEND)} ส่วนแบบ 2 วันแพงกว่าบัตรวันธรรมดา 2 ใบ {yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)}{" "}
            หากค่าเข้าชมสถานที่ที่วางแผนจะไปอยู่แล้วรวมกันเกินจำนวนนี้ ให้เลือก Amazing Pass ถ้าไม่เกิน ให้เลือก Enjoy Eco Card และเช็กเงื่อนไขก่อน
            ตามรายชื่ออย่างเป็นทางการของ Osaka Amazing Pass เข้าชม Umeda Sky Building ฟรีได้ถึง 15:00 น. เท่านั้น หลังจากนั้นได้ส่วนลด 10%
            ดูรายละเอียดสถานที่ที่รวมอยู่ในพาสได้ใน{" "}
            <Link href="/th/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
              คู่มือ Osaka Amazing Pass
            </Link>
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
            <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดู Osaka Amazing Pass บน Klook →
            </KlookLink>
            <KlookLink href={METRO_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              เช็กราคา Osaka Metro Pass บน Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="จองพร้อมตั๋ว"
          heading="สิ่งที่ควรจองสำหรับวันเที่ยว"
          intro="ตั๋วใช้เดินทางในเมืองได้ ส่วนสิ่งที่ยังต้องจองสำหรับวันนั้น ได้แก่ มื้อกลางวัน ที่พักใกล้เส้นทางรถไฟสายมิโดสุจิ ตั๋วรถไฟสนามบินที่ใช้ตั๋วนี้ไม่ได้ และอินเทอร์เน็ตมือถือ"
          items={sameDayPrep}
        />
        <p className={styles.bodyText}>
          ตั๋ว Osaka Metro ทุกแบบใช้กับรถไฟจากสนามบินคันไซเข้าเมืองไม่ได้ ดูวิธีเลือกรถไฟสนามบิน 2 แบบตามสถานีที่อยู่ใกล้ที่พักได้ใน{" "}
          <Link href="/th/guides/transport/haruka-vs-nankai-rapit">Haruka กับ Nankai Rapi:t</Link>
        </p>

        {/* 2-day */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ตั๋ว 2 วัน</span>
          <h2 className={styles.sectionTitle}>มีตั๋ว Osaka Metro 2 วันไหม?</h2>
          <p className={styles.bodyText}>
            ไม่มีขายที่สถานีของ Osaka Metro แล้ว Osaka Metro เลิกขายตั๋ว 2 วัน (48 ชั่วโมง) เมื่อ 30 กันยายน 2026 ตัวเลือกทดแทนที่ใกล้เคียงที่สุดคือ Yoh-okoshi 30h Pass ราคา ¥1,200 (เด็ก ¥600) หากต้องการใช้เต็ม 2 วันตามปฏิทิน Enjoy Eco Card 2 ใบจะรวมเป็น ¥1,640 ในวันธรรมดา หรือ ¥1,240 ในวันหยุด และ Osaka Amazing Pass 2 วันราคา {yen(AMAZING_2_DAY)} รวมการเข้าชมสถานที่ด้วย ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            &quot;Osaka Metro Pass&quot; แบบ 2 วันที่ขายให้นักท่องเที่ยวต่างชาติเป็นใบยืนยันการจองจากตัวแทนจำหน่าย หน้าของ Osaka Metro เองสำหรับ OSAKA 1-Day Pass และ OSAKA 2-Day Pass ที่ขายเฉพาะนักท่องเที่ยวต่างชาติ ระบุช่วงเวลาขาย 1 เมษายน 2019 ถึง 31 มีนาคม 2020 และไม่มีช่วงเวลาหลังจากนั้น จึงไม่มีราคาอย่างเป็นทางการในปัจจุบันให้เทียบ ควรตรวจสอบในหน้าสินค้าว่าใบยืนยันการจองจะได้ตั๋ว Osaka Metro ประเภทใด แล้วเทียบกับ ¥1,200 (30h Pass) หรือ ¥1,640 (บัตรวันธรรมดา 2 ใบ) ตรวจสอบล่าสุด: {TABLE_CHECKED_ISO},{" "}
            <a href={OFFICIAL_SPECIAL_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>ตั๋วราคาพิเศษของ Osaka Metro</a>
          </p>
          <div className={styles.stepsList}>
            {passPoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <MetroCta marginTop="1.5rem" />
        </section>

        {/* Validity */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ระยะเวลาใช้งาน</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Osaka Metro 1 วันใช้ได้นานแค่ไหน?</h2>
          <p className={styles.bodyText}>
            ใช้ได้ 1 วันตามปฏิทิน ไม่ใช่ 24 ชั่วโมง โดย Enjoy Eco Card ใช้ได้ตั้งแต่รถไฟเที่ยวแรกถึงเที่ยวสุดท้ายของวันที่พิมพ์บนบัตรเมื่อผ่านประตูตรวจตั๋วครั้งแรก
            สำนักงานการท่องเที่ยวโอซาก้า (Osaka Tourism Bureau) ระบุว่าตั๋ว 1 วันใช้ได้{" "}
            <strong>ตั้งแต่เที่ยวแรกถึงเที่ยวสุดท้ายของวันที่ใช้</strong> ไม่ใช่ 24 ชั่วโมงนับจากผ่านประตูตรวจตั๋วครั้งแรก
            ถ้าเป็นตั๋วแบบ 2 วัน จะใช้ได้ตั้งแต่เที่ยวแรกของวันแรกถึงเที่ยวสุดท้ายของวันถัดไป และต้องเป็น 2 วันติดกัน ตรวจสอบเมื่อ{" "}
            {EARLIER_CHECK}
          </p>
          <p className={styles.bodyText}>
            เมื่อสอดบัตร Enjoy Eco Card แบบแข็งเข้าประตูตรวจตั๋ว ระบบจะพิมพ์วันที่ลงบนบัตรทันที และใช้ได้เฉพาะวันที่ระบุนั้น
            บัตรที่ยังไม่ได้ใช้ไม่มีวันหมดอายุ เมื่อนั่งรถบัส ให้สอดบัตรเข้าช่องอ่านบัตรตอนลงรถ ตั๋ว 1 วันแบบดิจิทัลนับวันใช้งานแบบเดียวกัน แต่ต้องเริ่มใช้ภายใน 30
            วันหลังซื้อ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            ข้อยกเว้นคือ <strong>Yoh-okoshi 30h Pass</strong> ซึ่งใช้ได้ 30 ชั่วโมงนับจากผ่านประตูตรวจตั๋วครั้งแรก และเป็นเหตุผลที่ควรรู้จักตั๋วนี้
            ถ้าเริ่มใช้ 16:00 น. ของวันแรก จะใช้ได้ถึง 22:00 น. ของวันที่สอง ถ้ามาถึงตอนกลางวันแล้วอยากเริ่มเที่ยวทันที
            หรือมีแผนเข้าร่วม{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" style={{ fontWeight: 600 }}>
              ทัวร์เกียวโตและนาราจากโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            ที่ต้องนั่ง Osaka Metro ทั้งขาไปและขากลับ การจ่ายเพิ่ม ¥380 จากตั๋ว 1 วันของวันธรรมดา เพื่อใช้ได้ 30 ชั่วโมงนับจากเริ่มใช้ ถือว่าคุ้มค่า
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ขอบเขตการใช้</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Osaka Metro 1 วันใช้กับอะไรได้บ้าง?</h2>
          <p className={styles.bodyText}>
            ตั๋ว 1 วันของ Osaka Metro ใช้นั่ง Osaka Metro ทุกสายได้ไม่จำกัดเที่ยวตลอด 1 วันตามปฏิทิน ยกเว้นสถานียูเมชิมะ รวมถึงรถบัส Osaka City
            Bus ยกเว้นสายที่ไป IKEA Tsuruhama และอีกไม่กี่สายที่ระบุไว้ ใช้กับ JR และรถไฟเอกชนไม่ได้ ตรวจสอบเมื่อ {ECO_CHECKED} ที่{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              หน้า Enjoy Eco Card ของ Osaka Metro
            </a>{" "}
            แผนที่เส้นทางดูได้ที่{" "}
            <a href={OFFICIAL_MAP_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              แผนที่เส้นทางอย่างเป็นทางการของ Osaka Metro
            </a>{" "}
            ซึ่งดาวน์โหลดเป็น PDF ได้
          </p>
          <p className={styles.bodyText}>
            สำนักงานการท่องเที่ยวโอซาก้าระบุว่าตั๋วนี้ใช้ไม่ได้กับรถบัสที่ไป{" "}
            <strong>IKEA Tsuruhama และ Universal Studios Japan รถบัสสนามบิน และรถบัสแบบเรียกใช้</strong> ส่วน Osaka Metro
            ระบุว่าเป็นรถบัสที่ไป IKEA Tsuruhama และสายอื่นที่กำหนดในข้อบังคับของ Osaka City Bus ตรวจสอบเมื่อ {EARLIER_CHECK}
          </p>
          <p className={styles.bodyText}>
            รถไฟฮันคิว คิตะโอซาก้าคิวโก และคินเท็ตสึที่วิ่งต่อเนื่องเข้าสายรถไฟใต้ดิน ใช้ตั๋วนี้ในช่วงที่อยู่นอกเขตของ Osaka Metro ไม่ได้
            ให้ซื้อตั๋วไปจนถึงสถานีเชื่อมต่อ และจ่ายค่าโดยสารส่วนที่อยู่นอกเขต Osaka Metro ที่สถานีปลายทาง ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            การเดินทางไป Universal Studios Japan เป็นกรณีที่หลายคนต้องจ่ายค่าโดยสารเพิ่ม เพราะต้องนั่ง JR ไปสถานี Universal City เส้นทางนี้ไม่ได้ใช้ Osaka Metro
            เลย ตั๋ว Osaka Metro ทุกแบบใช้เดินทางช่วงนี้ไม่ได้ จึงควรใช้ ICOCA จ่ายค่าโดยสารและเผื่องบส่วนนี้ไว้ต่างหาก ดูค่าใช้จ่ายสำหรับวันเที่ยวสวนสนุกได้ใน{" "}
            <Link href="/th/guides/attractions/usj-tickets-express-pass" style={{ fontWeight: 600 }}>
              คู่มือบัตร USJ และ Express Pass
            </Link>
          </p>
          <p className={styles.bodyText}>
            อีกข้อยกเว้นคือ<strong>สถานียูเมชิมะ</strong> Osaka Metro ไม่ได้รวมการเดินทางไปสถานีนี้ไว้ใน Enjoy Eco Card และตั๋ว 1 วันแบบดิจิทัล
            เพราะหากรวมไว้ ก็ต้องปรับราคาตั๋วตามค่าโดยสารเพิ่มเติม ¥90 ของช่วง Cosmosquare–ยูเมชิมะบนสายชูโอ ผู้ที่ใช้ตั๋ว 1 วันจึงต้องจ่ายค่าโดยสารช่วงนี้แยก
            ค่าโดยสารผู้ใหญ่เขต 2 ku เมื่อรวมค่าโดยสารเพิ่มแล้วอยู่ที่ ¥330 ส่วน Yoh-okoshi 30h Pass ใช้เดินทางไปสถานียูเมชิมะได้ แต่ใช้กับรถบัส Osaka City Bus,
            Imazato Liner และรถบัสแบบเรียกใช้ไม่ได้เลย ตรวจสอบเมื่อ {EARLIER_CHECK}
          </p>
        </section>

        {/* JR */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สาย JR</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Osaka Metro ใช้กับรถไฟ JR หรือรถบัสในเมืองได้ไหม?</h2>
          <p className={styles.bodyText}>
            รถบัสในเมืองใช้ได้ แต่ JR ใช้ไม่ได้ Enjoy Eco Card ราคา {yen(ECO_WEEKDAY)} ใช้กับรถบัส Osaka City Bus ได้ (ยกเว้นสายที่ไป IKEA Tsuruhama และสายอื่นที่ระบุไว้) แต่ใช้กับรถไฟ JR ไม่ได้เลย ส่วน 30h Pass ราคา ¥1,200 ใช้ไม่ได้ทั้งสองอย่าง{" "}
            Enjoy Eco Card และ 30h Pass เป็นตั๋วของ Osaka Metro และรถไฟ JR ก็ไม่อยู่ในรายชื่อเส้นทางที่ใช้ Osaka Amazing Pass ได้
            ซึ่งได้แก่ Osaka Metro, Osaka City Bus, New Tram และรถไฟฮันคิว ฮันชิน เคฮัน คินเท็ตสึ นันไก ส่วนใหญ่ภายในเมืองโอซาก้า
            ตรวจสอบเมื่อ {PRICE_CHECKED}
          </p>
          <p className={styles.bodyText}>
            ดังนั้นสาย Osaka Loop Line, รถไฟ JR ไป Universal City และรถไฟ JR ไปเกียวโต นารา หรือโกเบ ต้องใช้ ICOCA หรือซื้อตั๋วแยก
            หากวันนั้นส่วนใหญ่นั่งรถไฟ JR พาสของ JR West อาจเหมาะกว่า ดู{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              คู่มือ JR Kansai Area Pass
            </Link>
          </p>
          <p className={styles.bodyText}>
            ตั๋ว 1 วันที่ใช้ได้ทั้งรถไฟใต้ดินและ JR คือ <strong>ONE KANSAI Osaka Smart Access Pass ราคา ¥1,000</strong> (เฉพาะผู้ใหญ่
            ขายในแอป KANSAI MaaS ถึง 31 มีนาคม 2027) ใช้ได้กับ Osaka Metro ทุกสายรวมถึงสถานียูเมชิมะ และ JR สาย Osaka Loop
            สาย Sakurajima ไป Universal City สถานี Shin-Osaka และ JR Namba แต่ไม่รวมรถบัส
          </p>
          <p className={styles.bodyText}>
            สำหรับวันที่ไปเกียวโต Keihan ขาย <strong>KYOTO-OSAKA SIGHTSEEING PASS 1day (Osaka Metro version) ราคา {yen(KEIHAN_PASS)}</strong> ใช้ได้กับรถไฟเคฮันสายหลักไปเกียวโต (ไม่รวมสาย Otsu) สาย Uji และสาย Katano และเคเบิลคาร์ Iwashimizu-hachimangu รวมถึง Osaka Metro ทุกสายและรถบัส Osaka City Bus เป็นตั๋ว QR Code ดิจิทัลที่ขายถึง 31 มีนาคม 2027 ส่วน Osaka Metro ระบุตั๋ว 1 วัน Keihan &amp; Osaka Metro ในราคาเดียวกัน {yen(KEIHAN_PASS)} และเส้นทางเดียวกัน ควรเลือกพาสนี้แทน Enjoy Eco Card เมื่อไปเกียวโตด้วยรถไฟเคฮัน (Fushimi-Inari, Gion) ไม่ใช่ JR พาสนี้แพงกว่า Enjoy Eco Card วันธรรมดา {yen(KEIHAN_PASS - ECO_WEEKDAY)} ค่าโดยสารเคฮันไปกลับรวมกับการเดินทางในเกียวโตจึงต้องเกินจำนวนนี้ ตรวจสอบล่าสุด: {TABLE_CHECKED_ISO},{" "}
            <a href={OFFICIAL_KEIHAN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Keihan</a>{" "}
            และ{" "}
            <a href={OFFICIAL_DIGITAL_EN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>ตั๋วดิจิทัลของ Osaka Metro</a>
          </p>
        </section>

        {/* Which to use */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เลือกแบบไหน</span>
          <h2 className={styles.sectionTitle}>ตั๋วแบบไหนเหมาะกับแผนการเดินทางของคุณ?</h2>
          <Table
            head={["แผนการเดินทาง", "ตัวเลือกที่ดีที่สุด", "เหตุผล"]}
            rows={vsRows.map((row) => [row.scenario, <strong key="p" style={{ whiteSpace: "nowrap", color: "var(--sumi)" }}>{row.pick}</strong>, row.note])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            ในทริปเดียวกัน มีแผนเดินทางจากโอซาก้าไปเกียวโต นารา หรือโกเบด้วยไหม? ตั๋ว Osaka Metro ทุกแบบใช้เดินทางไปเมืองเหล่านี้ไม่ได้{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              คู่มือ JR Kansai Area Pass
            </Link>{" "}
            มีการคำนวณว่าพาสภูมิภาคของ JR West คุ้มสำหรับวันเหล่านั้นหรือไม่
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ช่องทางซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋ว Osaka Metro ได้ที่ไหนบ้าง?</h2>
          <p className={styles.bodyText}>
            ซื้อได้ที่เครื่องขายตั๋วในสถานี Osaka Metro ทุกสถานี ราคา {yen(ECO_WEEKDAY)} ในวันธรรมดา และ {yen(ECO_WEEKEND)} ในวันหยุด หรือซื้อเป็น QR Code บน SURUTTO QRtto และแอป e METRO ในราคาเดียวกัน <strong>Enjoy Eco Card</strong> ไม่ต้องจองล่วงหน้าและไม่ต้องแลกรับตั๋ว มีจำหน่ายทั้งที่เครื่องขายตั๋ว สำนักงานจำหน่ายบัตรโดยสารประจำเดือน และร้านค้าในสถานี ตัดสินใจซื้อในวันที่ใช้ได้ตามจำนวนรอบที่จะนั่ง ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            บัตร 1 ใบใช้ได้สำหรับผู้โดยสาร 1 คน ใช้ร่วมกันไม่ได้ ขอคืนเงินค่าบัตร Osaka Metro ที่ยังไม่ได้ใช้ได้ที่จุดที่ซื้อ โดยหักค่าธรรมเนียมใบละ ¥220
            เมื่อใช้บัตรผ่านประตูตรวจตั๋วแล้วจะขอคืนเงินไม่ได้ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            <strong>ตั๋ว 1 วันแบบดิจิทัล</strong> และ <strong>Yoh-okoshi 30h Pass</strong> ขายผ่านเว็บไซต์ SURUTTO QRtto และแอป e
            METRO จะได้รับ QR Code สำหรับสแกนกับเครื่องอ่านที่ประตูตรวจตั๋ว ไม่ต้องแลกรับตั๋วเช่นกัน 30h Pass ขายตั้งแต่ 1 ตุลาคม 2026 ถึง 30
            กันยายน 2027
          </p>
          <p className={styles.bodyText}>
            หากต้องการจ่ายเป็นเงินบาทก่อนเดินทาง สามารถซื้อตั๋วแบบใบยืนยันการจองผ่านตัวแทนจำหน่ายได้ Klook จำหน่าย Osaka Metro Pass แบบ 1 วัน / 2 วันสำหรับนักท่องเที่ยว ภายใต้รหัสกิจกรรม 11515 ต้องนำใบยืนยันการจองพร้อมพาสปอร์ตไปแลกรับตั๋วที่สำนักงานขายตั๋วของ Osaka Metro หรือ Kansai Tourist Information Center ในอาคารผู้โดยสาร 1 ของสนามบินนานาชาติคันไซ Osaka Metro เองไม่ได้ประกาศราคาปัจจุบันของพาสสำหรับนักท่องเที่ยวต่างชาติ (ข้อมูลครั้งล่าสุดสิ้นสุดเมื่อ 31 มีนาคม 2020) และมีการเปลี่ยนประเภทตั๋วเมื่อ 1 ตุลาคม 2026 ก่อนจองจึงควรตรวจสอบในหน้าจองว่าจะได้ตั๋วประเภทใด แล้วเทียบกับราคา {yen(ECO_WEEKDAY)} ที่สถานี
          </p>
          <MetroCta />
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อยเกี่ยวกับตั๋วรถไฟใต้ดินโอซาก้า" />

        <Related
          items={[
            { href: "/th/guides/attractions/osaka-castle-tickets", title: "ตั๋วปราสาทโอซาก้า 2026: ราคาและเวลาเปิดทำการ" },
            { href: "/th/guides/attractions/umeda-sky-building-tickets", title: "Umeda Sky Building ค่าเข้า 2026: ¥2,000・เวลาเปิด" },
            { href: "/guides/transport/osaka-transportation", title: "คู่มือการเดินทางในโอซาก้า (2026): รถไฟใต้ดิน รถไฟ และบัตร IC (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass 2026: ราคา ที่เที่ยวฟรี คุ้มไหม" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "เที่ยวโอซาก้า 2 วัน (2026): แผนเที่ยวแต่ละวันและสิ่งที่ควรจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "เที่ยวโอซาก้า–เกียวโต 3 วัน (2026): แผนเที่ยวแต่ละวันและการจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "พักย่านไหนในโอซาก้า 2026: นัมบะ อุเมดะ ชินโอซาก้า (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: ราคา" },
            { href: "/th/guides/transport/ic-cards-japan", title: "บัตร Suica PASMO ICOCA TOICA ต่างกันยังไง: บัตร IC ญี่ปุ่น 2026" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>อยู่โอซาก้า 2 วันใช่ไหม?</h2>
            <p className={styles.ctaBannerDesc}>
              ก่อนจอง ให้เทียบราคาตั๋วแบบใบยืนยันการจองกับ Yoh-okoshi 30h Pass ราคา ¥1,200 และตรวจสอบว่าตั๋วที่จะจองเป็นตั๋วประเภทใด
            </p>
            <KlookLink href={METRO_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
              เช็กราคา Osaka Metro Pass บน Klook →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
