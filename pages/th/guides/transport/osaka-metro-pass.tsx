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

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/osaka-metro-pass";
const TITLE = "Enjoy Eco Card 2026: ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ¥820 คุ้มไหม";
const H1 = "Enjoy Eco Card 2026: ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ราคา ¥820 ใช้กับอะไรได้บ้าง และคุ้มไหม";
const DESC =
  "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน (Enjoy Eco Card) วันธรรมดา ¥820 เสาร์–อาทิตย์ ¥620 เด็ก ¥310 ใช้กับอะไรได้บ้าง เริ่มคุ้มเมื่อนั่งกี่รอบ และเทียบกับ Osaka Amazing Pass";

const CHECKED = dateLabel("2026-11-04", LOCALE);
const EARLIER_CHECK = dateLabel("2026-10-20", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-20", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-20";
const ECO_CHECKED = dateLabel("2026-11-28", LOCALE);
const ECO_CHECKED_ISO = "2026-11-28";

const METRO_URL = klookFor(osakaMetroDayPass.url, LOCALE);
const AMAZING_URL = klookFor(osakaAmazingPassUrl, LOCALE);

const OFFICIAL_ECO_URL = "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php";
const OFFICIAL_AMAZING_URL = "https://osaka-amazing-pass.com/en/";
const OFFICIAL_DIGITAL_URL =
  "https://subway.osakametro.co.jp/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";
const OFFICIAL_FARES_URL = "https://subway.osakametro.co.jp/en/guide/fare/fare/price.php";
const OFFICIAL_ROUTE_SEARCH_URL = "https://kensaku.osakametro.co.jp/route/en/web/dia/";
const OFFICIAL_ICOCA_URL = "https://www.westjr.co.jp/global/en/howto/icoca/";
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
  { pass: "Enjoy Eco Card (1 วัน)", sub: "บัตรแม่เหล็กจากเครื่องขายตั๋วในสถานี", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "วันที่พิมพ์บนบัตรเมื่อผ่านประตูตรวจตั๋วครั้งแรก" },
  { pass: "Osaka Metro / Osaka City Bus 1-day Pass", sub: "ตั๋วแบบเดียวกันในรูป QR Code", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "วันที่เริ่มใช้ โดยต้องเริ่มภายใน 30 วันหลังซื้อ" },
  { pass: "Yoh-okoshi 30h Pass", sub: "ใกล้เคียงตั๋ว 2 วันที่สุด ใช้กับรถบัสไม่ได้", weekday: "¥1,200", weekend: "¥1,200", child: "¥600", valid: "30 ชั่วโมงนับจากเริ่มใช้ โดยต้องเริ่มภายใน 30 วันหลังซื้อ" },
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
  { place: "หอปราสาทโอซาก้า", deal: "ผู้ใหญ่ ¥1,200 → ¥1,080" },
  { place: "พิพิธภัณฑ์ประวัติศาสตร์โอซาก้า", deal: "ผู้ใหญ่ ¥600 → ¥540 (นิทรรศการถาวร)" },
  { place: "ชิงช้าสวรรค์เทมโปซัน", deal: "¥1,000 → ¥900" },
  { place: "เรือชมเมืองซานตามาเรีย", deal: "ผู้ใหญ่ ¥2,000 → ¥1,600" },
  { place: "จุดชมวิว Harukas 300", deal: "ลด 10% บัตรเข้าชมวันเดียวกัน" },
  { place: "อาคารหลักวัดชิเทนโนจิ", deal: "ผู้ใหญ่ ¥500 → ¥400" },
];

const comparisonRows = [
  {
    label: "ควรซื้อเมื่อ",
    eco: "วันที่เน้นนั่งรถไฟ เริ่มคุ้มเมื่อนั่งช่วง ¥240 ครบ 4 รอบในวันธรรมดา และ 3 รอบในวันหยุด",
    oneDay: `ค่าเข้าชมสถานที่ที่จะไปในวันนั้นรวมกันเกิน ${yen(AMAZING_1_DAY - ECO_WEEKDAY)} (ส่วนต่างจาก Enjoy Eco Card วันธรรมดา)`,
    twoDay: `เที่ยวเต็มวันทั้งสองวัน และค่าเข้าชมรวมเกินบัตรวันธรรมดา 2 ใบไป ${yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)}`,
  },
  { label: "ราคา", eco: `วันธรรมดา ${yen(ECO_WEEKDAY)} เสาร์ อาทิตย์ และวันหยุดนักขัตฤกษ์ ${yen(ECO_WEEKEND)}`, oneDay: yen(AMAZING_1_DAY), twoDay: yen(AMAZING_2_DAY) },
  { label: "เด็ก", eco: yen(ECO_CHILD), oneDay: "ไม่มีราคาเด็ก ราคาเท่าผู้ใหญ่", twoDay: "ไม่มีราคาเด็ก ราคาเท่าผู้ใหญ่" },
  {
    label: "การเดินทาง",
    eco: "Osaka Metro ยกเว้นสถานียูเมชิมะ และรถบัส Osaka City Bus (ยกเว้นบางสาย)",
    oneDay: "Osaka Metro, New Tram, รถบัส Osaka City Bus (ยกเว้นบางสาย) และรถไฟฮันคิว ฮันชิน เคฮัน คินเท็ตสึ นันไก ส่วนใหญ่ภายในเมืองโอซาก้า",
    twoDay: "เหมือนแบบ 1 วัน ใช้ 2 วันติดกัน",
  },
  { label: "เข้าชมสถานที่", eco: "ไม่รวมค่าเข้า ได้ส่วนลดราว 20 แห่ง", oneDay: "เข้าฟรีราว 40 แห่ง แห่งละ 1 ครั้ง", twoDay: "เข้าฟรีราว 40 แห่ง แห่งละ 1 ครั้งตลอด 2 วัน" },
  { label: "1 วันหมายถึง", eco: "วันที่พิมพ์บนบัตรเมื่อผ่านประตูตรวจตั๋วครั้งแรก", oneDay: "03:00 น. ถึง 02:59 น. ของเช้าวันถัดไป", twoDay: "2 วันติดกัน แต่ละวัน 03:00 น. ถึง 02:59 น." },
  {
    label: "ช่องทางซื้อ",
    eco: "สถานี Osaka Metro",
    oneDay: "ซื้อออนไลน์ที่ SURUTTO QRtto หรือที่ Kansai Tourist Information Center ต้องใช้สมาร์ตโฟน",
    twoDay: "ซื้อออนไลน์ที่ SURUTTO QRtto หรือที่ Kansai Tourist Information Center ต้องใช้สมาร์ตโฟน",
  },
];

const vsRows = [
  { scenario: "1 วัน ตรงกับเสาร์ อาทิตย์ หรือวันหยุด", pick: "Enjoy Eco Card", note: `ราคา ${yen(ECO_WEEKEND)} เริ่มคุ้มเมื่อนั่งช่วง ¥240 ครบ 3 รอบ และใครก็ซื้อได้ที่เครื่องขายตั๋วในสถานี` },
  { scenario: "1 วัน ตรงกับวันธรรมดา", pick: "Enjoy Eco Card", note: `ราคา ${yen(ECO_WEEKDAY)} เริ่มคุ้มเมื่อนั่งช่วง ¥240 ครบ 4 รอบ และได้ส่วนลดเหมือนตั๋ว 1 วันแบบดิจิทัล` },
  { scenario: "เดินทางกับเด็ก", pick: "Enjoy Eco Card", note: `ราคาเด็ก ${yen(ECO_CHILD)} ทุกวัน ส่วน Osaka Amazing Pass ไม่มีราคาเด็กเลย` },
  { scenario: "มาถึงช่วงบ่าย แล้วเที่ยวเต็มวันในวันถัดไป", pick: "Yoh-okoshi 30h Pass", note: "30 ชั่วโมงนับจากผ่านประตูตรวจตั๋วครั้งแรก ใช้ได้ทั้งช่วงบ่ายวันแรกและทั้งวันถัดไป ซึ่งตั๋วที่นับตามวันที่ทำไม่ได้" },
  { scenario: "วันที่เน้นสถานที่ที่ต้องเสียค่าเข้า", pick: "Osaka Amazing Pass", note: `ราคา ${yen(AMAZING_1_DAY)} เข้าฟรีราว 40 แห่ง แพงกว่า Enjoy Eco Card วันธรรมดา ${yen(AMAZING_1_DAY - ECO_WEEKDAY)} จึงควรรวมค่าเข้าชมก่อน` },
  { scenario: "นั่งแค่ 2–3 รอบต่อวัน", pick: "ICOCA / Suica", note: "ถ้านั่งน้อยขนาดนี้ จ่ายตามจริงทีละรอบถูกกว่าตั๋ว 1 วันทุกแบบ" },
];

const chooserCols = ["Enjoy Eco Card (ตั๋ว 1 วัน)", "Osaka Amazing Pass", "Yoh-okoshi 30h Pass", "ICOCA (จ่ายทีละรอบ)"];
const chooserRows: { label: string; cells: string[] }[] = [
  {
    label: "สรุป",
    cells: [
      `เหมาะกับนักเดินทางส่วนใหญ่ รวมเฉพาะการเดินทาง เริ่มคุ้มเมื่อนั่งช่วง ${yen(FARE_2KU)} ครบ ${ridesToBeat(ECO_WEEKDAY, FARE_2KU)} รอบในวันธรรมดา`,
      `เฉพาะวันที่ค่าเข้าชมเกินส่วนต่าง ${yen(AMAZING_1_DAY - ECO_WEEKDAY)} จากบัตรวันธรรมดา`,
      "มาถึงช่วงบ่ายแล้วเที่ยวเต็มวันถัดไป และไม่ต้องใช้รถบัส",
      "นั่ง 2–3 รอบต่อวัน และวันที่ต้องนั่ง JR",
    ],
  },
  {
    label: "ราคาผู้ใหญ่",
    cells: [
      `วันธรรมดา ${yen(ECO_WEEKDAY)} เสาร์ อาทิตย์ และวันหยุด ${yen(ECO_WEEKEND)} (เด็ก ${yen(ECO_CHILD)})`,
      `1 วัน ${yen(AMAZING_1_DAY)} 2 วัน ${yen(AMAZING_2_DAY)} (ไม่มีพาสเด็ก)`,
      "¥1,200 (เด็ก ¥600)",
      "ไม่มีราคาพาส คิดค่าโดยสารปกติทุกรอบ",
    ],
  },
  {
    label: "ใช้กับอะไรได้",
    cells: [
      "Osaka Metro ทุกสายยกเว้นสถานียูเมชิมะ และรถบัส Osaka City Bus (ยกเว้นบางสาย) ใช้ได้ 1 วันตามวันที่",
      "Osaka Metro, รถบัส Osaka City Bus (ยกเว้นบางสาย), New Tram และรถไฟฮันคิว ฮันชิน เคฮัน คินเท็ตสึ นันไก ส่วนใหญ่ภายในเมืองโอซาก้า",
      "Osaka Metro ทุกสายรวมยูเมชิมะ 30 ชั่วโมงนับจากเริ่มใช้ ใช้กับรถบัส Osaka City Bus ไม่ได้",
      "Osaka Metro, JR รถไฟสายอื่น และรถบัส จ่ายตามจริง",
    ],
  },
  {
    label: "สิทธิพิเศษ",
    cells: ["ส่วนลดสถานที่ท่องเที่ยวในเมืองโอซาก้ามากกว่า 20 แห่ง", "เข้าฟรีราว 40 แห่ง แห่งละ 1 ครั้ง", "เฉพาะการเดินทาง", "ใช้จ่ายในร้านที่มีสัญลักษณ์ IC ได้ด้วย"],
  },
  {
    label: "ช่องทางซื้อ",
    cells: [
      "เครื่องขายตั๋วในสถานี Osaka Metro ทุกสถานี แบบ QR Code ซื้อในแอป e METRO",
      "ซื้อออนไลน์ที่ SURUTTO QRtto (ต้องใช้สมาร์ตโฟน) หรือเคาน์เตอร์ Kansai Tourist Information Center",
      "แอป e METRO หรือ SURUTTO QRtto แล้วเริ่มใช้ภายใน 30 วัน",
      "เครื่องขายตั๋วในสถานี หรือ ICOCA บน Apple Pay",
    ],
  },
];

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
    desc: `หน้าเว็บส่วนใหญ่ที่ยังเขียนว่า "Osaka Metro Pass" 1 วัน ¥1,000 หรือ 2 วัน ¥1,800 กำลังพูดถึงตั๋ว 26 ชั่วโมงและ 48 ชั่วโมงของ Osaka Metro ซึ่ง Osaka Metro เลิกขายทั้งสองแบบแล้วเมื่อ 30 กันยายน 2026 ถ้าเห็นราคานี้สำหรับการเดินทางปี 2026 แปลว่าข้อมูลหน้านั้นเก่าแล้ว ตรวจสอบเมื่อ ${EARLIER_CHECK}`,
  },
  {
    title: "Yoh-okoshi 30h Pass ราคา ¥1,200 มาแทน",
    desc: `ตั้งแต่ 1 ตุลาคม 2026 Osaka Metro ขาย Yoh-okoshi 30h Pass ผู้ใหญ่ ¥1,200 เด็ก ¥600 ขายถึง 30 กันยายน 2027 ใช้ได้ 30 ชั่วโมงนับจากผ่านประตูตรวจตั๋วครั้งแรก ไม่ได้หมดที่รถไฟเที่ยวสุดท้าย ถึงมาถึงช่วงบ่ายก็ยังใช้วันที่สองได้เต็มวัน ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ไปยูเมชิมะได้ แต่ใช้กับรถบัสไม่ได้",
    desc: `30h Pass ใช้ได้กับ Osaka Metro ทุกสาย รวมสถานียูเมชิมะบนสายชูโอที่ต่อขยาย แต่ใช้กับรถบัส Osaka City Bus, Imazato Liner และรถบัสแบบเรียกใช้ (on-demand) ไม่ได้ทั้งหมด ตั๋วที่รวมรถบัสคือตั๋ว 1 วัน ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ตั๋ว 1 วันของ Osaka Metro ปี 2026 ราคาเท่าไร?",
    a: "ตั๋ว 1 วันของ Osaka Metro คือ Enjoy Eco Card ผู้ใหญ่วันธรรมดา ¥820 เสาร์ อาทิตย์ และวันหยุดนักขัตฤกษ์ ¥620 เด็ก ¥310 ทุกวัน ราคาผู้ใหญ่รวมค่าธรรมเนียมสิ่งอำนวยความสะดวกในสถานี (barrier-free) ¥20 แล้ว และแบบ QR Code ในแอป e METRO ราคาเท่ากัน Osaka Metro เลิกขายตั๋ว 26 ชั่วโมง (¥1,000) และ 48 ชั่วโมง (¥1,800) แบบเดิมเมื่อ 30 กันยายน 2026 ตัวเลือกที่นานกว่าและใกล้เคียงที่สุดคือ Yoh-okoshi 30h Pass ราคา ¥1,200 ตรวจสอบราคาเมื่อ 28 พฤศจิกายน 2026 ที่ subway.osakametro.co.jp",
  },
  {
    q: "ตั๋ว 1 วันของ Osaka Metro ใช้กับอะไรได้บ้าง?",
    a: "นั่งได้ไม่จำกัดตลอด 1 วันตามวันที่ บน Osaka Metro ทุกสายยกเว้นสถานียูเมชิมะ และรถบัส Osaka City Bus ยกเว้นรถบัสที่ไป IKEA Tsuruhama และสายอื่นที่ระบุในข้อบังคับรถบัส ใช้กับ JR (สาย Osaka Loop และรถไฟไป Universal Studios Japan) ไม่ได้ และใช้กับรถไฟฮันคิว คิตะโอซาก้าคิวโก และคินเท็ตสึที่วิ่งต่อเข้าสายรถไฟใต้ดินนอกช่วงของ Osaka Metro ไม่ได้ ในวันที่ใช้ยังได้ส่วนลดค่าเข้าชมสถานที่ท่องเที่ยวราว 20 แห่งในเมืองโอซาก้า ตรวจสอบเมื่อ 28 พฤศจิกายน 2026 ที่ subway.osakametro.co.jp",
  },
  {
    q: "ตั๋ว Osaka Metro คุ้มไหม?",
    a: "คุ้ม เริ่มคุ้มเมื่อนั่งช่วง ¥240 ครบ 4 รอบในวันธรรมดา หรือ 3 รอบในวันหยุด ถ้าเป็นช่วงที่ถูกที่สุด ¥190 ต้องนั่ง 5 รอบในวันธรรมดา และ 4 รอบในวันหยุด วันที่เที่ยวนัมบะ ปราสาทโอซาก้า อุเมดะ และเทนโนจิ ค่าโดยสารแยกรวม ¥1,010 บัตร ¥820 จึงประหยัด ¥190 ในวันธรรมดา และ ¥390 ในวันหยุด ส่วนการไปกลับพิพิธภัณฑ์สัตว์น้ำไคยูคังรวม ¥580 ซึ่งถูกกว่าบัตรทั้งสองแบบ ตรวจสอบค่าโดยสารเมื่อ 20 พฤศจิกายน 2026 ในระบบค้นหาเส้นทางและค่าโดยสารของ Osaka Metro",
  },
  {
    q: "Enjoy Eco Card กับ Osaka Amazing Pass ควรซื้อแบบไหน?",
    a: "ซื้อ Enjoy Eco Card ถ้าวันนั้นเน้นนั่งรถไฟ และซื้อ Osaka Amazing Pass เฉพาะเมื่อค่าเข้าชมสถานที่ที่จะเข้ารวมกันเกินส่วนต่าง Amazing Pass ราคา 1 วัน ¥3,500 และ 2 วัน ¥5,000 เข้าฟรีราว 40 แห่ง ไม่มีราคาเด็ก จึงแพงกว่า Enjoy Eco Card วันธรรมดา ¥2,680 นอกจากนี้ยังใช้กับรถไฟฮันคิว ฮันชิน เคฮัน คินเท็ตสึ และนันไกส่วนใหญ่ภายในเมืองโอซาก้าได้ ซึ่ง Enjoy Eco Card ใช้ไม่ได้ ตรวจสอบราคาเมื่อ 28 พฤศจิกายน 2026 ที่ osaka-amazing-pass.com",
  },
  {
    q: "ซื้อตั๋ว Osaka Metro ได้ที่ไหน?",
    a: "ซื้อได้ที่เครื่องขายตั๋วในสถานี Osaka Metro ทุกสถานีในวันที่ใช้ ไม่ต้องใช้พาสปอร์ตและไม่ต้องไปรับตั๋ว สำนักงานขายตั๋วเดือนและร้านค้าในสถานีก็ขายเช่นกัน แบบ QR Code และ Yoh-okoshi 30h Pass ขายในแอป e METRO และ SURUTTO QRtto และต้องเริ่มใช้ภายใน 30 วันหลังซื้อ ใบยืนยันการจองจาก Klook ต้องนำไปแลกพร้อมพาสปอร์ตที่สำนักงานขายตั๋วของ Osaka Metro หรือ Kansai Tourist Information Center ที่สนามบินคันไซ ตรวจสอบการขายในสถานีและแอปเมื่อ 20 พฤศจิกายน 2026 และการแลกใบยืนยันเมื่อ 20 ตุลาคม 2026",
  },
];

const chooserPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassChooserPrep[0], LOCALE, {
    label: "Osaka Metro Pass 1 วัน / 2 วัน",
    ctaLabel: "ดู Osaka Metro Pass →",
    why: "ตั๋วรถไฟใต้ดิน 1 วันแบบใบยืนยันการจอง จ่ายเป็นเงินบาทก่อนเดินทาง แล้วนำพาสปอร์ตไปแลกที่โอซาก้า",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[1], LOCALE, {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "เหมาะกับวันที่เน้นสถานที่ที่ต้องเสียค่าเข้า รถไฟใต้ดิน รถไฟเอกชนในเมือง และสถานที่ราว 40 แห่งอยู่ใน QR Code เดียว",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[2], LOCALE, {
    label: "ทัวร์ 1 วัน ปราสาทโอซาก้า ตึก Umeda Sky Building และล่องเรือ Tombori",
    ctaLabel: "ดูทัวร์โอซาก้า 1 วัน →",
    why: "แวะปราสาทโอซาก้า อุเมดะ และโดทงโบริเหมือนตัวอย่างวันเที่ยวด้านล่าง โดยมีไกด์จัดเส้นทางให้",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[3], LOCALE, {
    label: "ตั๋วรถไฟด่วนสนามบิน JR Haruka",
    ctaLabel: "ดูตั๋ว Haruka →",
    why: "ตั๋วรถไฟใต้ดินโอซาก้าทุกแบบไปถึงสนามบินคันไซไม่ได้ ส่วน Haruka วิ่งตรงไปเทนโนจิ โอซาก้า และชินโอซาก้า",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[4], LOCALE, {
    label: "eSIM ญี่ปุ่นจาก Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ระบบค้นหาเส้นทางและค่าโดยสารของ Osaka Metro ใช้ผ่านเบราว์เซอร์ การเช็กระหว่างเดินทางว่าตั๋ว 1 วันคุ้มไหมจึงต้องมีอินเทอร์เน็ตมือถือ",
  }),
];

const sameDayPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassTripPrep[0], LOCALE, {
    label: "ทัวร์อาหารกลางวันโดทงโบริ",
    ctaLabel: "ดูทัวร์อาหาร →",
    why: "ระบุเวลา 11:00–14:00 น. จึงแทรกกลางวันที่ใช้ตั๋วได้พอดี และยังเหลือช่วงบ่ายให้นั่งรถไฟต่อ",
  }),
  withKlookLocale(osakaMetroPassTripPrep[1], LOCALE, {
    label: "โรงแรมย่านนัมบะ",
    ctaLabel: "ดูโรงแรมย่านนัมบะบน Klook →",
    why: "ย่านศูนย์กลางฝั่งใต้ของสายมิโดสุจิ วันที่ใช้ตั๋วส่วนใหญ่จึงเริ่มและจบด้วยการนั่งรถไฟต่อเดียว",
  }),
  withKlookLocale(osakaMetroPassTripPrep[2], LOCALE, {
    label: "โรงแรมย่านอุเมดะ / สถานีโอซาก้า",
    ctaLabel: "ดูโรงแรมใกล้สถานีโอซาก้าบน Klook →",
    why: "ย่านศูนย์กลางฝั่งเหนือของสายมิโดสุจิ ห่างจากนัมบะ 2 ku และเหมาะกว่าถ้าจะต่อชินคันเซ็น",
  }),
  withKlookLocale(osakaMetroPassTripPrep[3], LOCALE, {
    label: "ตั๋วรถไฟด่วนสนามบิน JR Haruka",
    ctaLabel: "ดูตั๋ว Haruka →",
    why: "ตั๋ว Osaka Metro ทุกแบบไปถึงสนามบินคันไซไม่ได้ ส่วน Haruka วิ่งตรงไปเทนโนจิ โอซาก้า และชินโอซาก้า",
  }),
  withKlookLocale(osakaMetroPassTripPrep[4], LOCALE, {
    label: "ตั๋วรถไฟด่วนพิเศษนันไก Rapi:t",
    ctaLabel: "ดูตั๋ว Rapi:t →",
    why: "อีกทางเลือกสำหรับไปนัมบะ นันไกระบุว่าจากสนามบินคันไซใช้เวลาอย่างน้อย 34 นาที โดยไม่ต้องเปลี่ยนขบวน",
  }),
  withKlookLocale(osakaMetroPassTripPrep[5], LOCALE, {
    label: "eSIM ญี่ปุ่นจาก Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "การค้นหาเส้นทางและค่าโดยสารแบบเรียลไทม์ต้องใช้อินเทอร์เน็ตมือถือ และระบบค้นหาค่าโดยสารของ Osaka Metro ใช้ผ่านเบราว์เซอร์",
  }),
];

/** Same three cards as the English page's osakaMetroPassSameDayCards (P01, 3 Dec 2026), from the localized lists above. */
const sameDayCards: KlookSameDayCard[] = [
  { ...chooserPrep[2], kind: "ทัวร์ 1 วัน" },
  { ...sameDayPrep[0], kind: "ทัวร์อาหาร" },
  { ...sameDayPrep[1], kind: "โรงแรม" },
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
            {[`ตรวจสอบราคาเมื่อ ${PRICE_CHECKED}`, "แหล่งข้อมูลอย่างเป็นทางการ", "คำนวณว่าเริ่มคุ้มเมื่อไร"].map((t) => (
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
          ตั๋ว 1 วันของ Osaka Metro คือ Enjoy Eco Card ราคา{" "}
          <strong>
            ผู้ใหญ่วันธรรมดา {yen(ECO_WEEKDAY)} เสาร์ อาทิตย์ และวันหยุดนักขัตฤกษ์ {yen(ECO_WEEKEND)}
          </strong>{" "}
          (เด็ก {yen(ECO_CHILD)}) ใช้ได้ 1 วันตามวันที่ กับ Osaka Metro ทุกสายยกเว้นสถานียูเมชิมะ และรถบัส Osaka City Bus
          (หน้าอย่างเป็นทางการของ Osaka Metro ตรวจสอบเมื่อ {ECO_CHECKED}) เริ่มคุ้มเมื่อนั่งช่วง {yen(FARE_2KU)} ครบ{" "}
          {ridesToBeat(ECO_WEEKDAY, FARE_2KU)} รอบในวันธรรมดา หรือ {ridesToBeat(ECO_WEEKEND, FARE_2KU)} รอบในวันหยุด
          วันที่เที่ยวนัมบะ ปราสาทโอซาก้า อุเมดะ และเทนโนจิ (ค่าโดยสารแยกรวม {yen(routeRows[0].total)}) จึงประหยัด{" "}
          {yen(routeRows[0].total - ECO_WEEKDAY)} ในวันธรรมดา เลือก{" "}
          <Link href="/th/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
            Osaka Amazing Pass
          </Link>{" "}
          (1 วัน {yen(AMAZING_1_DAY)} 2 วัน {yen(AMAZING_2_DAY)}) เฉพาะเมื่อค่าเข้าชมในวันนั้นเกินส่วนที่จ่ายเพิ่ม{" "}
          {yen(AMAZING_1_DAY - ECO_WEEKDAY)} และใช้ ICOCA ถ้านั่งแค่ 2–3 รอบ
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0.25rem 0 1.5rem" }}>
          <KlookLink href={METRO_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
            เช็กราคา Osaka Metro Pass บน Klook →
          </KlookLink>
          <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            ดู Osaka Amazing Pass บน Klook →
          </KlookLink>
        </div>

        <BookingEsimCard lead="ระบบค้นหาเส้นทางและค่าโดยสารของ Osaka Metro ใช้ผ่านเบราว์เซอร์ จึงควรเตรียมอินเทอร์เน็ตมือถือก่อนเดินทาง" />

        <KlookSameDayCards heading="จองเพิ่มสำหรับวันที่ใช้พาส" cards={sameDayCards} />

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
              <strong>สรุป:</strong> <strong>Osaka Metro Pass แบบ 1 วันก็คือ Enjoy Eco Card</strong> ตั๋วแบบเดียวกันในราคาเดียวกัน
              วันธรรมดา ¥820 วันหยุด ¥620 ซื้อเป็นบัตรที่เครื่องขายตั๋วในสถานี หรือเป็น QR Code ในมือถือก็ได้ เด็ก ¥310 ตอนนี้ไม่มีแบบ
              2 วันแล้ว Osaka Metro เลิกขายตั๋ว 26 ชั่วโมงและ 48 ชั่วโมงเมื่อ 30 กันยายน 2026 แล้วออก{" "}
              <strong>Yoh-okoshi 30h Pass ราคา ¥1,200</strong> (เด็ก ¥600) มาแทน ใช้ได้ 30 ชั่วโมงนับจากผ่านประตูตรวจตั๋วครั้งแรก
              ไปยูเมชิมะได้ แต่ใช้กับรถบัสไม่ได้ ถ้าเที่ยว 1 วันให้ซื้อตั๋ว 1 วันราคา ¥620–820 ถ้าการเที่ยวคร่อม 2 วันตามปฏิทินให้เลือกตั๋ว
              30 ชั่วโมงราคา ¥1,200 ถ้านั่งแค่ 2–3 รอบ ใช้ <strong>ICOCA</strong> จ่ายทีละรอบ
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              จำนวนรอบที่นั่งขึ้นอยู่กับที่พัก{" "}
              <Link href="/guides/attractions/where-to-stay-in-osaka">คู่มือเลือกย่านที่พักในโอซาก้า (ภาษาอังกฤษ)</Link>{" "}
              เปรียบเทียบนัมบะ ชินไซบาชิ และอุเมดะ ซึ่งอยู่บนสายมิโดสุจิทั้งหมด
            </p>
            <MetroCta className={styles.verdictBtn} marginTop="1rem" />
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              ราคา Enjoy Eco Card, 30h Pass และ Osaka Amazing Pass ตรวจสอบเมื่อ {PRICE_CHECKED} ที่ subway.osakametro.co.jp และ
              osaka-amazing-pass.com เงื่อนไขอื่นตรวจสอบเมื่อ {CHECKED} หน้านี้ช่วยเลือกตั๋ว ส่วนเส้นทาง สถานีหลัก และบัตร IC ดูได้ที่{" "}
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
            นักเดินทางส่วนใหญ่ควรเลือก Enjoy Eco Card ราคา {yen(ECO_WEEKDAY)} / {yen(ECO_WEEKEND)} เพราะเป็นตั๋วนั่งไม่จำกัดของรถไฟใต้ดินโอซาก้าที่ถูกที่สุด
            และเริ่มคุ้มเมื่อนั่งช่วง {yen(FARE_2KU)} ครบ {ridesToBeat(ECO_WEEKDAY, FARE_2KU)} รอบในวันธรรมดา Osaka Amazing Pass
            เหมาะกับวันที่เข้าสถานที่หลายแห่ง 30h Pass เหมาะกับวันที่มาถึงช่วงบ่าย และ ICOCA เหมาะกับวันที่นั่งน้อยหรือต้องนั่ง JR
          </p>
          <Table head={["", ...chooserCols]} rows={chooserRows.map((row) => [row.label, ...row.cells])} boldFirstRow />
          <SourceNote>
            ตรวจสอบล่าสุด {PRICE_CHECKED_ISO} แหล่งข้อมูล:{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Osaka Metro Enjoy Eco Card</a>,{" "}
            <a href={OFFICIAL_DIGITAL_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>ตั๋วดิจิทัลของ Osaka Metro (30h Pass ภาษาญี่ปุ่น)</a>,{" "}
            <a href={OFFICIAL_AMAZING_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>เว็บไซต์อย่างเป็นทางการของ Osaka Amazing Pass</a>{" "}
            และ{" "}
            <a href={OFFICIAL_ICOCA_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>JR West ICOCA</a>
          </SourceNote>
        </section>

        <KlookTripPrep
          label="ซื้อตั๋ว"
          heading="ซื้อตั๋ว แล้วเตรียมสิ่งที่ต้องใช้ในวันเดียวกัน"
          intro="เริ่มจากใบยืนยันการจองและ Osaka Amazing Pass ตามด้วยสิ่งที่วันเที่ยวในโอซาก้ายังต้องใช้ ทัวร์ที่แวะจุดเดียวกัน รถไฟสนามบินที่ตั๋วรถไฟใต้ดินโอซาก้าไม่รวม และอินเทอร์เน็ตมือถือสำหรับค้นหาค่าโดยสาร"
          items={chooserPrep}
        />

        {/* Sample days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตัวอย่างวันเที่ยว</span>
          <h2 className={styles.sectionTitle}>วันเที่ยวทั่วไปด้วยรถไฟใต้ดินโอซาก้า ตั๋ว 1 วันคุ้มไหม?</h2>
          <p className={styles.bodyText}>
            วันที่เที่ยว 4 จุด คือนัมบะ ปราสาทโอซาก้า อุเมดะ และเทนโนจิ ค่าโดยสารแยกรวม {yen(routeRows[0].total)} ตั๋ว 1
            วันจึงประหยัด {yen(routeRows[0].total - ECO_WEEKDAY)} ในวันธรรมดา และ {yen(routeRows[0].total - ECO_WEEKEND)}{" "}
            ในวันหยุด ถ้าตัดออก 1 จุด หรือไปกลับที่เดียว การจ่ายทีละรอบอาจถูกกว่า
          </p>
          <Table
            head={["วันเที่ยว", "ช่วงที่นั่ง (ค่าโดยสารผู้ใหญ่แยกรอบ)", "รวมค่าโดยสารแยก", `เทียบตั๋ววันธรรมดา ${yen(ECO_WEEKDAY)}`, `เทียบตั๋ววันหยุด ${yen(ECO_WEEKEND)}`]}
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
            ปราสาทโอซาก้าคือสถานีทานิมาจิ 4-โจเมะ Enjoy Eco Card ไม่รวมค่าเข้าชม ค่าใช้จ่ายวันเที่ยวปราสาทอยู่ใน{" "}
            <Link href="/th/guides/attractions/osaka-castle-tickets" style={{ fontWeight: 600 }}>
              คู่มือตั๋วปราสาทโอซาก้า
            </Link>{" "}
            และพิพิธภัณฑ์สัตว์น้ำอยู่ใน{" "}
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
            ตั๋ว 1 วันของ Osaka Metro คือ Enjoy Eco Card ผู้ใหญ่วันธรรมดา ¥820 เสาร์ อาทิตย์ และวันหยุดนักขัตฤกษ์ ¥620 เด็ก ¥310 แบบ QR
            Code ราคาเท่ากัน และตัวเลือกที่ถูกที่สุดสำหรับ 2 วันคือ Yoh-okoshi 30h Pass ราคา ¥1,200 &quot;Osaka Metro Pass&quot;
            เป็นชื่อที่นักเดินทางใช้เรียก ไม่ใช่ชื่อตั๋วจริง ตารางนี้จึงแสดงตั๋วที่ขายอยู่จริง ราคาผู้ใหญ่รวมค่าธรรมเนียมสิ่งอำนวยความสะดวกในสถานี
            ¥20 แล้ว และตั๋วที่ซื้อในราคาเดิม ¥800 หรือ ¥600 ยังใช้ได้
          </p>
          <Table
            caption={<>ราคาอย่างเป็นทางการของ Osaka Metro สำหรับ Enjoy Eco Card ตั๋ว 1 วันแบบดิจิทัล และ 30h Pass ตรวจสอบเมื่อ {ECO_CHECKED}</>}
            head={["ตั๋ว", "ผู้ใหญ่ วันธรรมดา", "ผู้ใหญ่ เสาร์ อาทิตย์ วันหยุด", "เด็ก", "ระยะเวลาใช้งาน"]}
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
            ราคาวันหยุดนับตามวันที่ในปฏิทิน ไม่ได้นับตามตารางเดินรถ
          </SourceNote>
          <MetroCta />
        </section>

        {/* Worth it */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เริ่มคุ้มเมื่อไร</span>
          <h2 className={styles.sectionTitle}>Osaka Metro Pass คุ้มไหม?</h2>
          <p className={styles.bodyText}>
            คุ้ม เมื่อนั่งช่วง ¥240 ครบ 4 รอบในวันธรรมดา (¥960 เทียบกับตั๋ว ¥820) หรือ 3 รอบในวันหยุด (¥720 เทียบกับ ¥620)
            ค่าโดยสารคิดตามระยะทาง ตารางนี้จึงแสดงว่าตั๋วเริ่มคุ้มกว่าการจ่ายทีละรอบเมื่อนั่งถึงรอบที่เท่าไร
          </p>
          <Table
            caption={<>ค่าโดยสารปกติอย่างเป็นทางการ รวมค่าธรรมเนียมสิ่งอำนวยความสะดวกในสถานีแล้ว ตรวจสอบเมื่อ {PRICE_CHECKED} จำนวนรอบคำนวณโดยเว็บไซต์นี้</>}
            head={["ช่วง (ku)", "ระยะทาง", "ค่าโดยสารผู้ใหญ่", `เริ่มคุ้มกว่า ${yen(ECO_WEEKDAY)} ที่รอบ`, `เริ่มคุ้มกว่า ${yen(ECO_WEEKEND)} ที่รอบ`, "ค่าโดยสารเด็ก", `เริ่มคุ้มกว่า ${yen(ECO_CHILD)} ที่รอบ`]}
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
            อุเมดะ–นัมบะบนสายมิโดสุจิเป็นช่วง 2 ku ราคา ¥240 วันที่ไปมาระหว่างสองย่านนี้และแวะที่อื่นอีก 2 รอบจึงคุ้มค่าบัตร
            ช่วงระหว่างสถานีอื่นดูได้ใน{" "}
            <a href={OFFICIAL_ZONES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              ตารางช่วงค่าโดยสารของ Osaka Metro
            </a>{" "}
            (PDF ภาษาญี่ปุ่น) ถ้านั่งแค่ 2–3 รอบ ใช้ ICOCA จ่ายทีละรอบแทน ซื้อได้ที่ไหนและค่ามัดจำเป็นอย่างไรอยู่ใน{" "}
            <Link href="/guides/transport/ic-cards-japan" style={{ fontWeight: 600 }}>
              คู่มือบัตร IC ญี่ปุ่น (ภาษาอังกฤษ)
            </Link>
          </p>
        </section>

        {/* Tourists */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สำหรับนักท่องเที่ยว</span>
          <h2 className={styles.sectionTitle}>มีตั๋ว Osaka Metro สำหรับนักท่องเที่ยวไหม?</h2>
          <p className={styles.bodyText}>
            ไม่ต้องหาตั๋ว 1 วันเฉพาะนักท่องเที่ยว Enjoy Eco Card ขายให้ทุกคนในราคาเดียวกัน และไม่ต้องใช้พาสปอร์ต ตั๋วแบบดิจิทัลคือ
            Osaka Metro / Osaka City Bus 1-day Pass ราคาเท่ากัน และเก็บไว้ในมือถือเป็น QR Code ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            ตั๋วที่ทำมาสำหรับนักท่องเที่ยวคือใบยืนยันการจองจาก Klook ที่ต้องแลกพร้อมพาสปอร์ต และ Osaka Amazing Pass ที่รวมสถานที่ราว 40
            แห่งเพิ่มจากการเดินทาง ทั้งสองแบบอธิบายไว้ด้านล่าง
          </p>
        </section>

        {/* Discounts */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ส่วนลด</span>
          <h2 className={styles.sectionTitle}>ใช้ตั๋วนี้ได้ส่วนลดที่สถานที่ไหนบ้าง?</h2>
          <p className={styles.bodyText}>
            แสดงบัตรในวันที่ใช้ได้ เพื่อรับส่วนลดค่าเข้าชมสถานที่ท่องเที่ยวราว 20 แห่งในเมืองโอซาก้า ตารางนี้คือแห่งที่รู้จักกันดี
            ส่วนแห่งไหนคุ้มค่าเข้าดูได้ใน{" "}
            <Link href="/guides/attractions/things-to-do-osaka" style={{ fontWeight: 600 }}>
              คู่มือที่เที่ยวโอซาก้า (ภาษาอังกฤษ)
            </Link>
          </p>
          <Table
            caption={<>จากรายชื่อสถานที่ให้ส่วนลดของ Osaka Metro ตรวจสอบเมื่อ {CHECKED} ส่วนลดอาจเปลี่ยนโดยไม่แจ้งล่วงหน้า</>}
            head={["สถานที่", "ส่วนลด"]}
            rows={discountRows.map((row) => [row.place, row.deal])}
          />
          <SourceNote>
            รายชื่อทั้งหมด:{" "}
            <a href={OFFICIAL_DISCOUNTS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              สถานที่ให้ส่วนลดของ Osaka Metro
            </a>{" "}
            (ภาษาญี่ปุ่น)
          </SourceNote>
        </section>

        {/* Amazing Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>Enjoy Eco Card กับ Osaka Amazing Pass ควรซื้อแบบไหน?</h2>
          <p className={styles.bodyText}>
            ซื้อ Enjoy Eco Card ถ้าต้องการแค่การเดินทาง และซื้อ Osaka Amazing Pass เฉพาะเมื่อเข้าสถานที่ที่ต้องเสียค่าเข้ามากพอจะคุ้มส่วนต่าง
            ตอนนี้ Amazing Pass ราคา 1 วัน {yen(AMAZING_1_DAY)} และ 2 วัน {yen(AMAZING_2_DAY)} ขายถึง 31 มีนาคม 2027
            หน้าเว็บเก่าที่ยังเขียน ¥2,500 และ ¥3,300 เป็นข้อมูลเก่าแล้ว แผนการเดินทาง 1 วันและ 2 วันแบบระบุเวลา รายชื่อสถานที่ปี 2026
            ทั้งหมด และการคำนวณของแต่ละแผนอยู่ใน{" "}
            <Link href="/th/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
              คู่มือ Osaka Amazing Pass
            </Link>{" "}
            ตารางนี้เปรียบเทียบเฉพาะว่าแต่ละแบบใช้กับอะไรได้บ้าง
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
            วิธีคำนวณ Amazing Pass 1 วันแพงกว่า Enjoy Eco Card วันธรรมดา {yen(AMAZING_1_DAY - ECO_WEEKDAY)} และแพงกว่าบัตรวันหยุด{" "}
            {yen(AMAZING_1_DAY - ECO_WEEKEND)} ส่วนแบบ 2 วันแพงกว่าบัตรวันธรรมดา 2 ใบ {yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)}{" "}
            ถ้าค่าเข้าชมที่ต้องจ่ายอยู่แล้วเกินจำนวนนี้ ให้เลือก Amazing Pass ถ้าไม่เกิน ให้เลือก Enjoy Eco Card และเช็กเงื่อนไขก่อน
            ตามรายชื่ออย่างเป็นทางการของ Osaka Amazing Pass ตึก Umeda Sky Building เข้าฟรีถึง 15:00 น. เท่านั้น หลังจากนั้นได้ส่วนลด 10%
            รายละเอียดสถานที่ที่รวมอยู่ใน{" "}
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
          heading="สิ่งที่ควรจองสำหรับวันเดียวกัน"
          intro="ตั๋วใช้เดินทางในเมืองได้ ส่วนที่วันนั้นยังต้องจองคือมื้อกลางวัน ที่พักใกล้เส้นทางรถไฟสายมิโดสุจิ รถไฟสนามบินที่ตั๋วไม่รวม และอินเทอร์เน็ตมือถือ"
          items={sameDayPrep}
        />
        <p className={styles.bodyText}>
          ตั๋ว Osaka Metro ทุกแบบใช้กับรถไฟจากสนามบินคันไซเข้าเมืองไม่ได้ วิธีเลือกรถไฟสนามบิน 2 แบบตามสถานีใกล้ที่พักอยู่ใน{" "}
          <Link href="/guides/transport/haruka-vs-nankai-rapit">Haruka กับ Nankai Rapi:t (ภาษาอังกฤษ)</Link>
        </p>

        {/* 2-day */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ตั๋ว 2 วัน</span>
          <h2 className={styles.sectionTitle}>มีตั๋ว Osaka Metro 2 วันไหม?</h2>
          <p className={styles.bodyText}>
            ไม่มีแล้ว Osaka Metro เลิกขายตั๋ว 2 วัน (48 ชั่วโมง) เมื่อ 30 กันยายน 2026 ตัวแทนที่ใกล้ที่สุดคือ Yoh-okoshi 30h Pass ราคา
            ¥1,200 (เด็ก ¥600) ถ้าจะใช้เต็ม 2 วันตามปฏิทิน Enjoy Eco Card 2 ใบราคา ¥1,640 ในวันธรรมดา หรือ ¥1,240 ในวันหยุด
            ตรวจสอบเมื่อ {CHECKED}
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
            1 วันตามปฏิทิน ไม่ใช่ 24 ชั่วโมง Enjoy Eco Card ใช้ได้ตั้งแต่รถไฟเที่ยวแรกถึงเที่ยวสุดท้ายของวันที่พิมพ์บนบัตรเมื่อผ่านประตูตรวจตั๋วครั้งแรก
            การท่องเที่ยวโอซาก้า (Osaka Tourism Bureau) ระบุว่าตั๋ว 1 วันใช้ได้{" "}
            <strong>ตั้งแต่เที่ยวแรกถึงเที่ยวสุดท้ายของวันที่ใช้</strong> ไม่ใช่ 24 ชั่วโมงนับจากผ่านประตูครั้งแรก
            ถ้าเป็นตั๋วแบบ 2 วัน จะใช้ได้ตั้งแต่เที่ยวแรกของวันแรกถึงเที่ยวสุดท้ายของวันถัดไป และต้องเป็น 2 วันติดกัน ตรวจสอบเมื่อ{" "}
            {EARLIER_CHECK}
          </p>
          <p className={styles.bodyText}>
            บัตร Enjoy Eco Card แบบแข็งจะพิมพ์วันที่ลงบนบัตรทันทีที่สอดผ่านประตูตรวจตั๋ว และใช้ได้เฉพาะวันที่ระบุนั้น
            ก่อนใช้ไม่มีวันหมดอายุ บนรถบัสให้สอดบัตรเข้าช่องตอนลงรถ ตั๋ว 1 วันแบบดิจิทัลทำงานแบบเดียวกัน แต่ต้องเริ่มใช้ภายใน 30
            วันหลังซื้อ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            ข้อยกเว้นคือ <strong>Yoh-okoshi 30h Pass</strong> และนี่คือเหตุผลที่ควรรู้จักตั๋วนี้ 30 ชั่วโมงนับจากผ่านประตูครั้งแรก
            ถ้าเริ่มใช้ 16:00 น. ของวันแรก จะใช้ได้ถึง 22:00 น. ของวันที่สอง ถ้ามาถึงตอนกลางวันแล้วอยากเริ่มเที่ยวทันที
            หรือมีแผนเข้าร่วม{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" style={{ fontWeight: 600 }}>
              ทัวร์เกียวโตและนาราจากโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            ที่ต้องนั่ง Osaka Metro ทั้งขาไปและขากลับ การจ่ายเพิ่ม ¥380 จากตั๋ว 1 วันวันธรรมดาเพื่อได้ 30 ชั่วโมงนับจากเริ่มใช้ถือว่าคุ้มค่า
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ขอบเขตการใช้</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Osaka Metro 1 วันใช้กับอะไรได้บ้าง?</h2>
          <p className={styles.bodyText}>
            ตั๋ว 1 วันของ Osaka Metro นั่งได้ไม่จำกัดตลอด 1 วันตามปฏิทิน บน Osaka Metro ทุกสายยกเว้นสถานียูเมชิมะ และรถบัส Osaka City
            Bus ยกเว้นรถบัสที่ไป IKEA Tsuruhama และอีกไม่กี่สายที่ระบุไว้ ใช้กับ JR และรถไฟเอกชนไม่ได้ ตรวจสอบเมื่อ {ECO_CHECKED} ที่{" "}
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
            การท่องเที่ยวโอซาก้าระบุรถบัสที่ใช้ไม่ได้ว่าเป็นรถบัสที่ไป{" "}
            <strong>IKEA Tsuruhama และ Universal Studios Japan รถบัสสนามบิน และรถบัสแบบเรียกใช้</strong> ส่วน Osaka Metro
            ระบุว่าเป็นรถบัสที่ไป IKEA Tsuruhama และสายอื่นที่กำหนดในข้อบังคับของ Osaka City Bus ตรวจสอบเมื่อ {EARLIER_CHECK}
          </p>
          <p className={styles.bodyText}>
            รถไฟฮันคิว คิตะโอซาก้าคิวโก และคินเท็ตสึที่วิ่งต่อเข้าสายรถไฟใต้ดิน ใช้ตั๋วนี้นอกช่วงของ Osaka Metro ไม่ได้
            ให้ซื้อตั๋วถึงสถานีเชื่อมต่อ และจ่ายค่าโดยสารส่วนที่อยู่นอกเขตที่สถานีปลายทาง ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            Universal Studios Japan คือจุดที่ทำให้หลายคนเสียเงินเพิ่ม เพราะต้องนั่ง JR ไปสถานี Universal City ไม่ได้ใช้ Osaka Metro
            เลย ตั๋ว Osaka Metro ทุกแบบใช้กับช่วงนี้ไม่ได้ จึงควรจ่ายด้วย ICOCA และแยกงบไว้ ค่าใช้จ่ายของวันเที่ยวสวนสนุกอยู่ใน{" "}
            <Link href="/th/guides/attractions/usj-tickets-express-pass" style={{ fontWeight: 600 }}>
              คู่มือบัตร USJ และ Express Pass
            </Link>
          </p>
          <p className={styles.bodyText}>
            อีกข้อยกเว้นคือ<strong>สถานียูเมชิมะ</strong> Osaka Metro ไม่รวมสถานีนี้ใน Enjoy Eco Card และตั๋ว 1 วันแบบดิจิทัล
            เพราะถ้ารวมก็ต้องปรับราคาตั๋วตามค่าโดยสารเพิ่ม ¥90 ของช่วง Cosmosquare–ยูเมชิมะบนสายชูโอ ผู้ที่ใช้ตั๋ว 1 วันจึงต้องจ่ายช่วงนี้แยก
            ผู้ใหญ่ช่วง 2 ku รวมค่าโดยสารเพิ่มแล้ว ¥330 ส่วน Yoh-okoshi 30h Pass รวมยูเมชิมะ แต่ใช้กับรถบัส Osaka City Bus,
            Imazato Liner และรถบัสแบบเรียกใช้ไม่ได้เลย ตรวจสอบเมื่อ {EARLIER_CHECK}
          </p>
        </section>

        {/* JR */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สาย JR</span>
          <h2 className={styles.sectionTitle}>ใช้ตั๋วรถไฟใต้ดินโอซาก้ากับสาย JR ได้ไหม?</h2>
          <p className={styles.bodyText}>
            ไม่ได้ Enjoy Eco Card และ 30h Pass เป็นตั๋วของ Osaka Metro และ JR ก็ไม่อยู่ในรายชื่อเส้นทางของ Osaka Amazing Pass
            ซึ่งได้แก่ Osaka Metro, Osaka City Bus, New Tram และรถไฟฮันคิว ฮันชิน เคฮัน คินเท็ตสึ นันไก ส่วนใหญ่ภายในเมืองโอซาก้า
            ตรวจสอบเมื่อ {PRICE_CHECKED}
          </p>
          <p className={styles.bodyText}>
            ดังนั้นสาย Osaka Loop, JR ไป Universal City และ JR ไปเกียวโต นารา หรือโกเบ ต้องใช้ ICOCA หรือซื้อตั๋วแยก
            ถ้าวันนั้นส่วนใหญ่นั่ง JR พาสของ JR West อาจเหมาะกว่า ดู{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              คู่มือ JR Kansai Area Pass
            </Link>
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
            ทริปเดียวกันจะออกจากโอซาก้าไปเกียวโต นารา หรือโกเบด้วยไหม? ตั๋ว Osaka Metro ทุกแบบไปไม่ถึง{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              คู่มือ JR Kansai Area Pass
            </Link>{" "}
            คำนวณว่าพาสภูมิภาคของ JR West คุ้มสำหรับวันเหล่านั้นหรือไม่
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ช่องทางซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋ว Osaka Metro ได้ที่ไหน?</h2>
          <p className={styles.bodyText}>
            ซื้อ <strong>Enjoy Eco Card</strong> ได้ที่สถานี Osaka Metro ทุกสถานี ไม่ต้องจองล่วงหน้าและไม่ต้องไปรับตั๋ว
            เครื่องขายตั๋ว สำนักงานขายตั๋วเดือน และร้านค้าในสถานีขายทั้งหมด ตัดสินใจในวันที่ใช้ตามจำนวนรอบที่จะนั่ง ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            บัตร 1 ใบใช้ได้ 1 คน ใช้ร่วมกันไม่ได้ Osaka Metro คืนเงินบัตรที่ยังไม่ได้ใช้ที่จุดที่ซื้อ โดยหักค่าธรรมเนียมใบละ ¥220
            เมื่อผ่านประตูตรวจตั๋วแล้วจะขอคืนเงินไม่ได้ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            <strong>ตั๋ว 1 วันแบบดิจิทัล</strong> และ <strong>Yoh-okoshi 30h Pass</strong> ขายผ่านเว็บไซต์ SURUTTO QRtto และแอป e
            METRO ได้เป็น QR Code ที่ใช้แตะกับเครื่องอ่านที่ประตูตรวจตั๋ว ไม่ต้องไปรับตั๋วเช่นกัน 30h Pass ขายตั้งแต่ 1 ตุลาคม 2026 ถึง 30
            กันยายน 2027
          </p>
          <p className={styles.bodyText}>
            ถ้าอยากจ่ายเป็นเงินบาทก่อนเดินทาง มีตั๋วแบบใบยืนยันการจองจากตัวแทนจำหน่าย Klook ขาย Osaka Metro Pass 1 วัน / 2
            วันสำหรับนักท่องเที่ยวในรหัสกิจกรรม 11515 ต้องนำพาสปอร์ตไปแลกที่สำนักงานขายตั๋วของ Osaka Metro หรือ Kansai Tourist
            Information Center ในอาคารผู้โดยสาร 1 ของสนามบินนานาชาติคันไซ เนื่องจากชนิดตั๋วเปลี่ยนเมื่อ 1 ตุลาคม 2026
            ก่อนจองควรเช็กในหน้ารายการว่ากำลังซื้อตั๋วแบบไหนและราคาเท่าไร
          </p>
          <MetroCta />
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อยเกี่ยวกับตั๋วรถไฟใต้ดินโอซาก้า" />

        <Related
          items={[
            { href: "/th/guides/attractions/osaka-castle-tickets", title: "ตั๋วปราสาทโอซาก้า 2026: ราคา เวลาเปิด" },
            { href: "/th/guides/attractions/umeda-sky-building-tickets", title: "ตั๋ว Umeda Sky Building ¥2,000" },
            { href: "/guides/transport/osaka-transportation", title: "คู่มือการเดินทางในโอซาก้า (2026): รถไฟใต้ดิน รถไฟ และบัตร IC (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass 2026: ราคา คุ้มไหม" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "เที่ยวโอซาก้า 2 วัน (2026): แผนรายวันและสิ่งที่ควรจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "เที่ยวโอซาก้า–เกียวโต 3 วัน (2026): แผนรายวันและการจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "พักย่านไหนในโอซาก้า 2026: นัมบะ อุเมดะ ชินโอซาก้า (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: ราคา" },
            { href: "/guides/transport/ic-cards-japan", title: "บัตร IC ญี่ปุ่น 2026: Suica, PASMO และวิธีใช้ (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>อยู่โอซาก้า 2 วันใช่ไหม?</h2>
            <p className={styles.ctaBannerDesc}>
              ก่อนจอง ให้เทียบราคาใบยืนยันการจองกับ Yoh-okoshi 30h Pass ราคา ¥1,200 และเช็กว่ารายการนั้นเป็นตั๋วแบบไหน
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
