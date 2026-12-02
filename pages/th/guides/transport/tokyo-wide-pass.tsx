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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  fujiHakoneDayTour,
  galaNaebaSkiDayTripTokyo,
  jrTokyoWidePass,
  karuizawaShinkansenDayTrip,
  kawaguchikoYamanakakoBusTour,
  klookEsim,
  naritaExpressRoundTripUrl,
  nikkoCulturalDayTourUrl,
} from "../../../../lib/klook-links";
import { karuizawaPrinceLiftTicket } from "../../../../lib/klook-links-a35";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";

// Thai edition of /guides/transport/tokyo-wide-pass, as of 2026-12-02 (task jtk-20261202-TR03).
// Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the same order. Every
// price, fare, date and source is the English page's (jreast.co.jp pass page and terms, the
// 28 January 2026 press release, eki-net shinkansen tables, the 2026 fare-revision pamphlet,
// Fujikyu, Tokyo Monorail, Tobu as carried); nothing added and no first-hand claims.
// Title term: JR Tokyo Wide Pass in Latin — JR East's own Thai page (jreast.co.jp/th/multi/pass/
// tokyowidepass.html, titled "JR TOKYO Wide Pass") and japantrain.net/th's 2026 guide use the
// Latin name, so Thai results come back under it; "บัตร JR Tokyo Wide Pass" sits in the description.
// Klook ad id: the spare list in data/klook-adids.json was empty on 2 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/tokyo-wide-pass";
const TITLE = "JR Tokyo Wide Pass 2026: ราคา ¥16,000 ใช้ที่ไหนได้ คุ้มไหม";
const H1 = "JR Tokyo Wide Pass 2026: ราคา เส้นทางที่ใช้ได้ และคุ้มไหม";
const DESC =
  "บัตร JR Tokyo Wide Pass ราคา 3 วัน ¥16,000 คาวากุจิโกะ ¥8,400 + คารุอิซาวะ ¥11,860 ไปกลับ = ¥20,260 เที่ยว 2 วันก็เริ่มคุ้ม พร้อมชินคันเซ็น นิกโก้ และสกี";

const CHECKED = dateLabel("2026-10-30", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-10", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-10";
const MONORAIL_CHECKED = dateLabel("2026-10-25", LOCALE);
const TOBU_CHECKED = dateLabel("2026-10-19", LOCALE);
const FARE_CHECKED = dateLabel("2026-11-19", LOCALE);
const FARE_CHECKED_ISO = "2026-11-19";
const TODAY = dateLabel("2026-11-28", LOCALE);
const TODAY_ISO = "2026-11-28";
const EAST_PASS_CHECKED = dateLabel("2026-11-17", LOCALE);

const ADULT = "¥16,000";
const CHILD = "¥8,000";
const MODEL_ROUTE = "¥21,500";

const OFFICIAL = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";
const OFFICIAL_TERMS = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass_terms.html";
const FUJIKYU_EXCURSION = "https://www.fujikyu-railway.jp/fujikaiyuu/";
const FUJIKYU = "https://www.fujikyu-railway.jp/";
const EKINET_HOKURIKU = "https://www.eki-net.com/top/e-ticket/pdf/hokuriku_normal.pdf";
const EKINET_JOETSU = "https://www.eki-net.com/top/e-ticket/pdf_pr/joetsu_normal.pdf";
const FARE_REVISION = "https://www.jreast.co.jp/2026unchin-kaitei/";
const NEX_TICKETS = "https://www.jreast.co.jp/en/multi/nex/tickets/";
const JR_EAST_PASSES = "https://www.jreast.co.jp/en/multi/pass/";
const JRP = "https://japanrailpass.net/en/";
const PRINCE_LIFT = "https://www.princehotels.co.jp/ski/karuizawa/winter/lift/";

const PASS_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const KAWAGUCHIKO_URL = klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE);
const NIKKO_URL = klookFor(nikkoCulturalDayTourUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const PRINCE_URL = klookFor(karuizawaPrinceLiftTicket.url, LOCALE);
const ESIM_LABEL = "ดูราคา eSIM บน Klook →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const h3Style = { fontSize: "1.15rem", marginTop: "1.5rem" } as const;

/** ตารางเส้นทาง: ปลายทาง สายรถไฟ และค่าโดยสารไปกลับเมื่อซื้อตั๋วแยกทีละช่วง */
const destinationRows = [
  {
    dest: "สรุป",
    line: "เที่ยวแบบไปกลับในวันเดียว 2 แห่งจาก 4 แห่ง ได้แก่ คาวากุจิโกะ คารุอิซาวะ นิกโก้ เอจิโกะยูซาวะ / GALA Yuzawa",
    rt: "¥20,260 ขึ้นไป",
    vs: "✓ ซื้อพาส",
    note: "คู่ที่ถูกที่สุดที่มีราคาอย่างเป็นทางการ คือ คาวากุจิโกะ ¥8,400 + คารุอิซาวะ ¥11,860 สูงกว่าพาส 3 วัน ¥16,000 อยู่ ¥4,260 ส่วนไปกลับแห่งเดียวไม่ถึง ¥16,000 แม้แต่ GALA Yuzawa ที่แพงที่สุดก็อยู่ที่ ¥14,260",
  },
  {
    dest: "คาวากุจิโกะ (ภูเขาไฟฟูจิ)",
    line: "Fuji Excursion ชินจูกุ ⇄ คาวากุจิโกะ ทั้งช่วง JR และ Fujikyu ใช้พาสได้",
    rt: "¥8,400",
    vs: "53% ของราคาพาส",
    note: "ตามค่าโดยสารของ Fujikyu เที่ยวละ ¥4,200 (¥2,580 + ¥1,620) เร็วที่สุด 1 ชม. 53 นาที ไม่มีตู้แบบไม่ระบุที่นั่ง จึงต้องจองที่นั่งก่อน",
  },
  {
    dest: "คารุอิซาวะ",
    line: "ชินคันเซ็นสายโฮคุริกุ โตเกียว ⇄ คารุอิซาวะ",
    rt: "¥11,860",
    vs: "74% ของราคาพาส",
    note: "เที่ยวละ ¥5,930: ค่าโดยสาร ¥2,750 + ค่าธรรมเนียมรถด่วนพิเศษ ¥3,180 แบบระบุที่นั่ง ช่วงปกติ",
  },
  {
    dest: "นิกโก้",
    line: "รถด่วนพิเศษวิ่งตรง JR–Tobu (Nikko, Kinugawa, SPACIA Kinugawa) JR ชินจูกุ ⇄ โทบุนิกโก้",
    rt: "ไม่มีราคาประกาศ",
    vs: `อยู่ในตัวอย่าง ${MODEL_ROUTE} ของ JR East`,
    note: "ใช้ได้เฉพาะขบวนที่วิ่งตรงจากสาย JR เข้าสาย Tobu เท่านั้น รถด่วนพิเศษ Tobu จากอาซากุสะใช้พาสไม่ได้ เนื่องจากอ่านค่าโดยสารเที่ยวเดียวอย่างเป็นทางการไม่ได้ ราคานิกโก้จึงรวมอยู่ในตัวอย่าง GALA Yuzawa + นิกโก้ ของ JR East เท่านั้น",
  },
  {
    dest: "เอจิโกะยูซาวะ",
    line: "ชินคันเซ็นสายโจเอ็ตสึ โตเกียว ⇄ เอจิโกะยูซาวะ",
    rt: "¥13,400",
    vs: "84% ของราคาพาส",
    note: "เที่ยวละ ¥6,700: ¥3,520 + ¥3,180 เป็นสถานีที่เปิดทั้งปี อยู่ก่อนถึง GALA หนึ่งสถานี",
  },
  {
    dest: "GALA Yuzawa (สกี)",
    line: "ชินคันเซ็นสายโจเอ็ตสึ โตเกียว ⇄ GALA Yuzawa",
    rt: "¥14,260",
    vs: "89% ของราคาพาส",
    note: "เที่ยวละ ¥7,130: ¥3,850 + ¥3,280 สถานี GALA Yuzawa เปิดเฉพาะฤดูหนาวและฤดูใบไม้ผลิ",
  },
  {
    dest: "2 ทริป: คาวากุจิโกะ + คารุอิซาวะ",
    line: "Fuji Excursion ไปกลับ + ชินคันเซ็นสายโฮคุริกุ ไปกลับ",
    rt: "¥20,260",
    vs: "มากกว่าพาส ¥4,260",
    note: "คู่ที่ถูกที่สุดที่เกิน ¥16,000",
  },
  {
    dest: "2 ทริป: คาวากุจิโกะ + GALA Yuzawa",
    line: "Fuji Excursion ไปกลับ + ชินคันเซ็นสายโจเอ็ตสึ ไปกลับ (ฤดูหนาว)",
    rt: "¥22,660",
    vs: "มากกว่าพาส ¥6,660",
    note: "เที่ยวฟูจิ 1 วัน และเล่นสกี 1 วัน ภายใน 3 วันเดียวกัน",
  },
  {
    dest: "2 ทริป: GALA Yuzawa + นิกโก้",
    line: "ตัวอย่างการคำนวณของ JR East เอง แบบระบุที่นั่ง",
    rt: `ประมาณ ${MODEL_ROUTE}`,
    vs: "มากกว่าพาสประมาณ ¥5,500",
    note: "เป็นการเปรียบเทียบที่ JR East เผยแพร่เองสำหรับพาสนี้",
  },
  {
    dest: "สนามบินนาริตะ",
    line: "N'EX สนามบินนาริตะ ⇄ โตเกียว",
    rt: "¥5,200",
    vs: "33% ของราคาพาส",
    note: "ราคาตั๋ว N'EX ไปกลับ ถ้าซื้อเป็นตั๋วเที่ยวเดียว 2 ใบ ไปสถานีโตเกียวเที่ยวละ ¥3,140",
  },
  {
    dest: "สนามบินฮาเนดะ",
    line: "Tokyo Monorail ฮาเนดะ ⇄ ฮามามัตสึโจ",
    rt: "¥1,040",
    vs: "7% ของราคาพาส",
    note: `เที่ยวละ ¥520 ใช้เวลา 13 นาที (Tokyo Monorail ตรวจสอบเมื่อ ${MONORAIL_CHECKED})`,
  },
];

/** ตาราง 1: ราคาและผู้มีสิทธิ์ซื้อ ข้อมูลจาก JR East */
const priceRows = [
  {
    item: "ผู้ใหญ่ (12 ปีขึ้นไป)",
    value: ADULT,
    note: `ปรับขึ้นจาก ¥15,000 เมื่อ 14 มีนาคม 2026 หน้าเว็บที่ยังระบุ ¥15,000 เป็นข้อมูลเก่า ตรวจสอบเมื่อ ${PRICE_CHECKED}`,
  },
  {
    item: "เด็ก (6–11 ปี)",
    value: CHILD,
    note: "ปรับขึ้นจาก ¥7,500 ในวันเดียวกัน เท่ากับครึ่งหนึ่งของราคาผู้ใหญ่พอดี",
  },
  {
    item: "เด็ก (0–5 ปี)",
    value: "ไม่ต้องใช้บัตร",
    note: "หน้ารายการของ Klook ระบุว่าเด็กอายุต่ำกว่า 6 ปีเดินทางฟรีถ้าไม่ใช้ที่นั่งแยก แต่ถ้าใช้ที่นั่งแยกต้องซื้อพาสเด็ก",
  },
  {
    item: "ระยะเวลาใช้งาน",
    value: "3 วันติดต่อกัน",
    note: "3 วันติดต่อกันนับจากวันเริ่มที่เลือกเอง และใช้ได้ตาม 3 วันที่พิมพ์ไว้บนพาส ถ้ามีวันที่ไม่ได้ใช้คั่นกลาง ก็เท่ากับจ่ายค่าวันนั้นไปแล้ว",
  },
  {
    item: "ผู้มีสิทธิ์ซื้อ",
    value: "ผู้ถือหนังสือเดินทางต่างชาติ",
    note: "JR East ระบุว่าพาสนี้ใช้ได้เฉพาะนักเดินทางที่ถือหนังสือเดินทางต่างชาติ และไม่กำหนดเงื่อนไขสถานะ Temporary Visitor แบบ JAPAN RAIL PASS ทั่วประเทศ",
  },
  {
    item: "สิ่งที่ต้องแสดง",
    value: "หนังสือเดินทางฉบับจริง",
    note: "ต้องใช้ทั้งตอนซื้อและตอนรับพาส JR East ระบุว่าใช้สำเนาไม่ได้ และหนังสือเดินทางต้องมีอายุตลอดช่วงที่ใช้พาส",
  },
];

/** ตาราง 2: ใช้พาสกับอะไรได้และไม่ได้ ข้อมูลจาก JR East */
const coverageRows = [
  {
    service: "สรุป",
    allowed: "JR East + สายพันธมิตร",
    note: "รถไฟ JR East ในแผนที่พื้นที่คันโต รวมชินคันเซ็น และ Fujikyu, Izu Kyuko, Tokyo Monorail, Rinkai Line, Joshin Dentetsu, New Shuttle และรถด่วนพิเศษวิ่งตรง JR–Tobu ไปนิกโก้ ใช้กับชินคันเซ็นสายโทไกโด Hayabusa, Komachi และรถไฟใต้ดินไม่ได้",
  },
  {
    service: "สาย JR East ภายในพื้นที่ที่กำหนด",
    allowed: "✓ แบบระบุที่นั่งและไม่ระบุที่นั่ง",
    note: "ใช้กับรถไฟธรรมดา รถเร็ว รถด่วน และรถด่วนพิเศษ รวมชินคันเซ็น ในตู้โดยสารชั้นปกติได้ ที่นั่งแบบระบุที่นั่งไม่มีค่าใช้จ่ายเพิ่ม",
  },
  {
    service: "ชินคันเซ็นไปคารุอิซาวะ GALA Yuzawa และขอบด้านเหนือของพื้นที่",
    allowed: "✓ ใช้ได้",
    note: "JR East ระบุชินคันเซ็นสายโฮคุริกุไปคารุอิซาวะ และชินคันเซ็นสายโจเอ็ตสึไป GALA Yuzawa สถานี GALA Yuzawa เปิดเฉพาะฤดูหนาวและฤดูใบไม้ผลิ",
  },
  {
    service: "Fujikyu Railway ทุกสาย รวมคาวากุจิโกะ",
    allowed: "✓ ใช้ได้",
    note: "ใช้พาสกับ Fujikyu Railway ได้ทุกสาย ที่นั่งแบบระบุที่นั่งบน Fujisan Express, Fujisan View Express และ Fuji Tozan Densha มีค่าธรรมเนียมเพิ่ม",
  },
  {
    service: "Izu Kyuko, Tokyo Monorail, Rinkai Line, Joshin Dentetsu",
    allowed: "✓ ใช้ได้",
    note: "ใช้ได้ทุกสายของแต่ละบริษัท รวม New Shuttle ระหว่างโอมิยะกับพิพิธภัณฑ์รถไฟ (Railway Museum) ที่พาสใช้กับฮาเนดะได้ก็เพราะโมโนเรลนี้",
  },
  {
    service: "รถด่วนพิเศษวิ่งตรง JR–Tobu ไปโทบุนิกโก้",
    allowed: "✓ ระบุที่นั่งฟรี",
    note: "ขบวน Nikko, Kinugawa และ SPACIA Kinugawa ที่วิ่งตรง ช่วง Kurihashi–Shimo-Imaichi ใช้ได้เฉพาะขบวนวิ่งตรงเหล่านี้ ส่วนจาก Shimo-Imaichi นั่งรถไฟธรรมดาและรถเร็วของ Tobu ไปโทบุนิกโก้และ Kinugawa-Onsen ได้ด้วย",
  },
  {
    service: "รถด่วนพิเศษที่ต้นทางหรือปลายทางเป็นสถานีของ Tobu",
    allowed: "✗ ใช้ไม่ได้",
    note: "JR East ระบุชัดว่าใช้ได้เฉพาะขบวนที่วิ่งตรงจากสาย JR เข้าสาย Tobu รถด่วนพิเศษที่ออกจากสถานี Tobu ใช้ไม่ได้",
  },
  {
    service: "ชินคันเซ็นสายโทไกโด",
    allowed: "✗ ใช้ไม่ได้",
    note: "เป็นของบริษัทอื่น จึงไม่มีพาสของ JR East ใบไหนใช้ได้ การเดินทางโตเกียวไปเกียวโตหรือโอซาก้าต้องซื้อตั๋วแยก แม้อยู่ในวันที่พาสใช้ได้",
  },
  {
    service: "ชินคันเซ็น Hayabusa และ Komachi",
    allowed: "✗ ใช้ไม่ได้",
    note: "เงื่อนไขการใช้ของ JR East ไม่รวม 2 ขบวนนี้ของสายโทโฮคุ ถ้าจะนั่งต้องจ่ายค่าธรรมเนียมรถด่วนพิเศษแยก ให้นั่ง Yamabiko หรือ Nasuno แทน",
  },
  {
    service: "Green Car และ GranClass",
    allowed: "✗ มีค่าใช้จ่ายเพิ่ม",
    note: "พาสนี้สำหรับตู้โดยสารชั้นปกติ การอัปเกรดต้องจ่ายค่าธรรมเนียมแยก แม้เป็นขบวนที่พาสใช้ได้",
  },
  {
    service: "Tokyo Metro, Toei Subway และรถบัสในเมือง",
    allowed: "✗ ใช้ไม่ได้",
    note: "เป็นพาสของ JR East จึงใช้ได้แค่ในประตูตรวจตั๋วของ JR การเดินทางในโตเกียวยังต้องใช้บัตร IC หรือ Tokyo Subway Ticket เพิ่ม",
  },
  {
    service: "รถไฟเอกชนอื่น ๆ: Odakyu (ฮาโกเน่), Keio, Keisei, Seibu, Tobu จากอาซากุสะ",
    allowed: "✗ ใช้ไม่ได้",
    note: "เงื่อนไขการใช้ของ JR East ระบุสายที่ไม่ใช่ JR ที่พาสใช้ได้ไว้ครบ (Fujikyu, Izu Kyuko, Tokyo Monorail, Rinkai, Joshin Dentetsu, New Shuttle และช่วงวิ่งตรง JR–Tobu) สายที่ไม่อยู่ในรายการต้องจ่ายค่าโดยสารแยก",
  },
];

/** ตาราง 3: การคำนวณจุดคุ้ม ใช้เฉพาะค่าโดยสารที่ผู้ให้บริการประกาศ */
const fareRows = [
  {
    journey: "สรุป",
    fare: "¥13,600 สำหรับ 2 การเดินทางไกลที่ถูกที่สุด",
    source: "ผลรวมของแถวด้านล่าง",
    note: "N'EX ไปกลับ + Fuji Excursion ไปกลับ 1 ครั้ง ยังขาดอีก ¥2,400 จึงจะเท่าราคาพาส ถ้าเปลี่ยน N'EX เป็นคารุอิซาวะหรือ GALA Yuzawa ไปกลับ จะเกิน ¥16,000",
  },
  {
    journey: "สนามบินนาริตะ ⇄ สถานีโตเกียว ตั๋ว N'EX ไปกลับ",
    fare: "ผู้ใหญ่ ¥5,200 เด็ก ¥2,600",
    source: `JR East ตรวจสอบเมื่อ ${PRICE_CHECKED}`,
    note: "ใช้ได้ภายใน 14 วัน ขาไป 1 ครั้งและขากลับ 1 ครั้ง ที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติ ถ้าซื้อเที่ยวเดียว 2 ใบไปชินจูกุจะเป็น ¥6,660",
  },
  {
    journey: "สนามบินนาริตะ → โตเกียว N'EX เที่ยวเดียว",
    fare: "¥3,140",
    source: `JR East ตรวจสอบเมื่อ ${CHECKED}`,
    note: "ไปชินางาวะ ชิบุยะ หรือชินจูกุ ¥3,330 ที่นั่งชั้นปกติของ N'EX จองแบบระบุที่นั่งได้ทุกที่นั่ง",
  },
  {
    journey: "ชินจูกุ ⇄ คาวากุจิโกะ Fuji Excursion",
    fare: "เที่ยวละ ¥4,200 ไปกลับ ¥8,400",
    source: `Fujikyu Railway ตรวจสอบเมื่อ ${PRICE_CHECKED}`,
    note: "ค่าโดยสาร ¥2,580 + ตั๋วรถด่วนพิเศษ ¥1,620 เร็วที่สุด 1 ชม. 53 นาที วิ่งวันละ 4 เที่ยวไปกลับ และไม่มีตู้แบบไม่ระบุที่นั่ง",
  },
  {
    journey: "สนามบินฮาเนดะ ⇄ ฮามามัตสึโจ Tokyo Monorail",
    fare: "เที่ยวละ ผู้ใหญ่ ¥520 เด็ก ¥260",
    source: `Tokyo Monorail ตรวจสอบเมื่อ ${MONORAIL_CHECKED}`,
    note: "13 นาที ทุกประมาณ 5 นาที เป็นเงินไม่มาก แต่ใช้พาสได้ และทริปโตเกียวส่วนใหญ่ใช้ 2 รอบ",
  },
  {
    journey: "ตัวอย่างของ JR East: โตเกียว → GALA Yuzawa → โอมิยะ → โทบุนิกโก้ → ชินจูกุ แบบระบุที่นั่ง",
    fare: `ประมาณ ${MODEL_ROUTE}`,
    source: `JR East ตรวจสอบเมื่อ ${PRICE_CHECKED}`,
    note: "ชินคันเซ็นสายโจเอ็ตสึไปกลับ GALA Yuzawa และรถด่วนพิเศษ Nikko ไปกลับ เทียบกับพาส ¥16,000 ประหยัดได้ประมาณ ¥5,500 จากการเดินทาง 2 วัน",
  },
];

/** ตาราง 4: พาส 3 แบบที่นักเดินทางมักสับสน */
const passRows = [
  {
    pass: "JR Tokyo Wide Pass",
    price: `ผู้ใหญ่ ${ADULT} เด็ก ${CHILD}`,
    valid: "3 วันติดต่อกัน",
    covers:
      "สาย JR East รอบโตเกียวและพื้นที่คันโต รวม Fujikyu, Izu Kyuko, Tokyo Monorail, Rinkai, Joshin Dentetsu ทุกสาย และรถด่วนพิเศษวิ่งตรง JR–Tobu ใช้กับชินคันเซ็นสายโทไกโดไม่ได้",
    pick: "พักโตเกียวและเที่ยวแบบไปกลับในวันเดียว 2–3 แห่ง เช่น คาวากุจิโกะ นิกโก้ คารุอิซาวะ อิซุ GALA Yuzawa",
  },
  {
    pass: "JR EAST PASS",
    price: "5 วัน ¥35,000, 10 วัน ¥50,000 (เด็กครึ่งราคา)",
    valid: "5 หรือ 10 วันติดต่อกัน",
    covers:
      "ทุกสายของ JR East ไม่ใช่แค่คันโต รวม Tokyo Monorail, Aoimori Railway, IGR Iwate Galaxy Railway, Sendai Airport Transit, Sanriku Railway และ Hokuetsu Express",
    pick: "เมื่อมีเซนได อาโอโมริ นีงาตะ หรือนากาโนะในแผนการเดินทาง ราคามากกว่า 2 เท่า แต่พื้นที่ใช้งานกว้างกว่านั้นมาก",
  },
  {
    pass: "JR EAST PASS (พื้นที่นากาโนะ นีงาตะ)",
    price: "เลิกขายแล้ว",
    valid: "—",
    covers:
      "เลิกขายแล้ว JR East หยุดขายทั้งพาสพื้นที่นากาโนะ/นีงาตะ และพื้นที่โทโฮคุเมื่อ 13 มีนาคม 2026 และแทนที่ด้วย JR EAST PASS ใบเดียวด้านบน",
    pick: "ไม่มี ถ้าหน้าเว็บไหนยังแนะนำพาสนี้สำหรับการเดินทางปี 2026 แสดงว่าเป็นข้อมูลเก่า",
  },
  {
    pass: "JAPAN RAIL PASS (ทั่วประเทศ)",
    price: "ออนไลน์ ¥50,000 ผ่านตัวแทนต่างประเทศ ¥53,000 (7 วัน ชั้นปกติ)",
    valid: "7, 14 หรือ 21 วันติดต่อกัน",
    covers:
      "สาย JR ทั่วประเทศ รวมชินคันเซ็นสายโทไกโดที่พาสของ JR East ใช้ไม่ได้ แต่ Nozomi และ Mizuho ต้องจ่ายเพิ่ม",
    pick: "เฉพาะเมื่อเดินทางออกนอกญี่ปุ่นฝั่งตะวันออก สำหรับ 3 วันรอบโตเกียว ราคาแพงกว่า 3 เท่า",
  },
];

/** กรณีที่พาสคุ้มและไม่คุ้ม */
const worthRows = [
  {
    plan: "3 วันที่มีวันเที่ยวคาวากุจิโกะ ทริปไปกลับอีก 1 วัน และเดินทางไปสนามบินนาริตะ",
    verdict: "✓ ซื้อ",
    why: "N'EX ไปกลับ ¥5,200 และ Fuji Excursion ไปกลับ ¥8,400 รวมเป็น ¥13,600 จาก ¥16,000 ใน 2 การเดินทาง ก่อนนั่งสาย Yamanote สักรอบ เพิ่มทริปอีก 1 วันก็เริ่มคุ้ม",
  },
  {
    plan: "สกีที่ GALA Yuzawa 1 วัน + นิกโก้ 1 วัน",
    verdict: "✓ ซื้อ",
    why: `ตัวอย่างการคำนวณของ JR East คือคู่นี้พอดี แบบระบุที่นั่งประมาณ ${MODEL_ROUTE} เทียบกับพาส ${ADULT}`,
  },
  {
    plan: "ถือหนังสือเดินทางญี่ปุ่น",
    verdict: "✗ ไม่มีสิทธิ์",
    why: "JR East ขายให้เฉพาะผู้ถือหนังสือเดินทางต่างชาติ และต้องแสดงฉบับจริงทั้งตอนซื้อและตอนรับพาส",
  },
];

/** ขั้นที่ 2: รวมการเดินทางใน 3 วันแล้วเทียบกับพาส ¥16,000 */
const breakEvenRows = [
  {
    combo: "สรุป: ไปกลับในวันเดียว 2 ทริป (คาวากุจิโกะ คารุอิซาวะ เอจิโกะยูซาวะ GALA Yuzawa)",
    total: "¥20,260 ขึ้นไป",
    diff: "+¥4,260 ขึ้นไป",
    verdict: "✓ ซื้อพาส ไปกลับทริปเดียวไม่ถึง ¥16,000",
  },
  { combo: "Fuji Excursion ไปกลับคาวากุจิโกะ 1 ครั้ง", total: "¥8,400", diff: "−¥7,600", verdict: "✗ ซื้อตั๋วแยก" },
  { combo: "N'EX ไปกลับอย่างเดียว (นาริตะ ⇄ โตเกียว)", total: "¥5,200", diff: "−¥10,800", verdict: "✗ ซื้อตั๋ว N'EX ไปกลับ" },
  {
    combo: "N'EX ไปกลับ + Fuji Excursion ไปกลับ",
    total: "¥13,600",
    diff: "−¥2,400",
    verdict: "เกือบคุ้ม เพิ่มการเดินทางไกลอีก 1 ครั้งใน 3 วันเดียวกันก็เริ่มคุ้ม",
  },
  { combo: "Fuji Excursion ไปกลับ + ชินคันเซ็นไปกลับคารุอิซาวะ", total: "¥20,260", diff: "+¥4,260", verdict: "✓ ซื้อพาส" },
  { combo: "Fuji Excursion ไปกลับ + ชินคันเซ็นไปกลับ GALA Yuzawa", total: "¥22,660", diff: "+¥6,660", verdict: "✓ ซื้อพาส" },
  { combo: "ตัวอย่างของ JR East: GALA Yuzawa + นิกโก้ แบบระบุที่นั่ง", total: `ประมาณ ${MODEL_ROUTE}`, diff: "ประมาณ +¥5,500", verdict: "✓ ซื้อพาส" },
  {
    combo: "ตัวอย่างของ JR East + Fuji Excursion ไปกลับ (ใช้ครบ 3 วัน)",
    total: "ประมาณ ¥29,900",
    diff: "ประมาณ +¥13,900",
    verdict: "✓ ซื้อพาส",
  },
];

/** แผนการเดินทาง 3 วัน ใส่ราคาเฉพาะช่วงที่มีค่าโดยสารประกาศ */
const itineraryRows = [
  {
    pattern: "สรุป",
    day1: "เดินทางไกลออกจากโตเกียว 1 ทริป",
    day2: "เดินทางไกลทริปที่ 2",
    day3: "ทริปที่ 3 หรือเดินทางไปสนามบิน",
    sum: "แค่ไปกลับ 2 ทริปที่มีราคาก็เริ่มที่ ¥20,260 มากกว่าพาส ¥16,000 อยู่ ¥4,260",
  },
  {
    pattern: "คารุอิซาวะ ฟูจิ และวันเดินทางกลับ",
    day1: "ชินคันเซ็นสายโฮคุริกุไปกลับคารุอิซาวะ (¥11,860)",
    day2: "Fuji Excursion ไปกลับคาวากุจิโกะ (¥8,400)",
    day3: "N'EX จากโตเกียวไปนาริตะ (¥3,140) แล้วบินกลับ",
    sum: "ซื้อแยก ¥23,400 ใช้พาสประหยัด ¥7,400",
  },
  {
    pattern: "ฟูจิ นิกโก้ และสนามบิน",
    day1: "ถึงนาริตะ นั่ง N'EX เข้าโตเกียว (¥3,140)",
    day2: "Fuji Excursion ไปกลับคาวากุจิโกะ (¥8,400)",
    day3: "รถด่วนพิเศษ Nikko ไปกลับโทบุนิกโก้",
    sum: "ช่วงที่มีราคารวม ¥11,540 ค่านิกโก้ไปกลับต้องเกินอีก ¥4,460",
  },
  {
    pattern: "หิมะและศาลเจ้า (ฤดูหนาวถึงฤดูใบไม้ผลิ)",
    day1: "ชินคันเซ็นสายโจเอ็ตสึไปเล่นสกีที่ GALA Yuzawa",
    day2: "รถด่วนพิเศษ Nikko ไปกลับโทบุนิกโก้",
    day3: "Fuji Excursion ไปกลับคาวากุจิโกะ (¥8,400)",
    sum: `รวมกับตัวอย่าง GALA–นิกโก้ ${MODEL_ROUTE} ของ JR East ประมาณ ¥29,900 ประหยัดประมาณ ¥13,900`,
  },
  {
    pattern: "สกี 1 วัน เที่ยวโตเกียว 2 วัน",
    day1: "ชินคันเซ็นสายโจเอ็ตสึไปกลับ GALA Yuzawa (¥14,260)",
    day2: "เที่ยวโตเกียวด้วยรถไฟใต้ดิน",
    day3: "เที่ยวโตเกียวด้วยรถไฟใต้ดิน",
    sum: "¥14,260 น้อยกว่าพาส ¥1,740 จึงควรซื้อตั๋วชินคันเซ็นแยก",
  },
];

/** ฤดูหนาว: ไปเล่นสกีด้วยพาส */
const skiRows = [
  { plan: "สรุป: GALA Yuzawa 1 วัน + คารุอิซาวะ 1 วัน", train: "¥26,120", vs: "✓ +¥10,120 ซื้อพาส", lift: "จ่ายแยกที่แต่ละสกีรีสอร์ต" },
  { plan: "สกีที่ GALA Yuzawa 1 วันอย่างเดียว", train: "¥14,260", vs: "✗ −¥1,740 ซื้อตั๋วชินคันเซ็นแยก", lift: "GALA ¥8,000 (ออนไลน์ ¥7,500)" },
  {
    plan: "สกีที่ Karuizawa Prince 1 วันอย่างเดียว",
    train: "¥11,860",
    vs: "✗ −¥4,140 ซื้อตั๋วชินคันเซ็นแยก",
    lift: "¥10,000 ตั้งแต่ 19 ธ.ค. 2026 (¥8,000 ถึง 18 ธ.ค.) ออนไลน์ถูกกว่า ¥500",
  },
  { plan: "สกีที่ GALA Yuzawa 1 วัน + คาวากุจิโกะ 1 วัน", train: "¥22,660", vs: "✓ +¥6,660 ซื้อพาส", lift: "GALA ¥8,000 (ออนไลน์ ¥7,500)" },
  { plan: "สกีที่ Karuizawa Prince 1 วัน + คาวากุจิโกะ 1 วัน", train: "¥20,260", vs: "✓ +¥4,260 ซื้อพาส", lift: "Karuizawa Prince ช่วงไฮซีซัน ¥10,000" },
];

/** แผนสำรอง: ทริปที่พาสไม่คุ้มค่า และควรซื้ออะไรแทน */
const planBRows = [
  {
    trip: "เที่ยวคาวากุจิโกะ 1 วันอย่างเดียว",
    instead: "ตั๋ว Fuji Excursion เที่ยวละ ¥4,200",
    why: `ไปกลับ ¥8,400 เทียบกับพาส ${ADULT} Fujikyu ตรวจสอบเมื่อ ${PRICE_CHECKED} ถ้าตั้งใจไปชมวิว ทัวร์รถบัสก็เป็นอีกทางเลือก`,
  },
  {
    trip: "การเดินทางไกลมีแค่ไปกลับสนามบิน",
    instead: "ตั๋ว N'EX ไปกลับ ¥5,200",
    why: `ขาไป 1 ครั้งและขากลับ 1 ครั้งภายใน 14 วัน รวมที่นั่งแบบระบุที่นั่ง JR East ตรวจสอบเมื่อ ${PRICE_CHECKED}`,
  },
  {
    trip: "ทริปไปกลับในวันเดียวมีแค่นิกโก้",
    instead: "NIKKO PASS ALL AREA ของ Tobu ผู้ใหญ่ ¥8,000",
    why: `พาสของ Tobu เองที่ออกจากอาซากุสะ ใช้ได้ 4 วัน รวมอาซากุสะ–Shimo-Imaichi ไปกลับ 1 ครั้ง สาย Tobu และรถบัสในนิกโก้ ส่วนค่าที่นั่งรถด่วนพิเศษจ่ายเพิ่ม Tobu ตรวจสอบเมื่อ ${TOBU_CHECKED}`,
  },
  {
    trip: "ส่วนใหญ่อยู่ในตัวเมืองโตเกียว",
    instead: "บัตร IC หรือ Tokyo Subway Ticket",
    why: "พาสนี้ใช้กับประตูตรวจตั๋วของ Tokyo Metro, Toei และรถบัสในเมืองไม่ได้ จึงไม่ช่วยอะไรในวันที่เที่ยวชิบุยะ อาซากุสะ หรือกินซ่า",
  },
  {
    trip: "มีเกียวโตหรือโอซาก้าในแผนการเดินทาง",
    instead: "ตั๋วชินคันเซ็นสายโทไกโดแยก หรือ JR Pass ทั่วประเทศ",
    why: "ชินคันเซ็นสายโทไกโดใช้พาสของ JR East ไม่ได้ และพื้นที่ใช้งานไปไม่ถึงคันไซ",
  },
  {
    trip: "วันเที่ยวไปกลับไม่ต่อเนื่องกัน",
    instead: "ซื้อตั๋วแยกทีละช่วงสำหรับแต่ละทริป",
    why: "3 วันต้องติดต่อกันและพิมพ์ไว้บนพาส ถ้ามีวันที่ไม่ได้ใช้คั่นกลาง ก็เท่ากับจ่ายค่าวันนั้นไปแล้ว",
  },
];

const buySteps = [
  {
    title: "ซื้อออนไลน์ก่อนเดินทาง จากเว็บไซต์ JR East หรือช่องทางซื้ออื่น",
    desc: `JR East ขายพาสผ่านเว็บไซต์ JR-EAST Train Reservation ของตัวเอง ส่วนช่องทางซื้ออื่นอย่าง Klook ขายเป็นใบยืนยันการจอง ไม่ว่าทางไหนคุณซื้อสิทธิ์ไปรับพาสที่ญี่ปุ่น ไม่ใช่ของที่ส่งทางไปรษณีย์ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "รับพาสที่ญี่ปุ่นโดยแสดงหนังสือเดินทาง",
    desc: "JR East ระบุ 2 วิธี คือเครื่องขายตั๋วแบบระบุที่นั่งที่มีเครื่องอ่านหนังสือเดินทาง (เตรียมหน้าที่มีชิป IC ไว้) หรือ JR EAST Travel Service Center ซึ่งเจ้าหน้าที่จะตรวจสิทธิ์และออกพาสให้ หน้ารายการของ Klook ระบุจุดแลกที่ฮาเนดะและนาริตะ จึงควรตรวจว่าใบยืนยันการจองของคุณใช้เคาน์เตอร์ไหนก่อนเดินทางถึง",
  },
  {
    title: "เลือก 3 วันแล้วใช้ตามนั้น",
    desc: "3 วันต้องติดต่อกันและพิมพ์ไว้บนพาส ถ้าวันที่อยู่โตเกียวถูกแบ่งเป็น 2 ช่วงก่อนและหลังไปเกียวโต พาสนี้ไม่เหมาะกับทริป ตั๋วไปกลับ 2 ทริปจะถูกกว่าพาสที่มีวันว่างคั่นกลาง",
  },
  {
    title: "จองที่นั่งก่อนขึ้นรถไฟ ไม่ใช่บนรถไฟ",
    desc: "ที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติรวมอยู่แล้วโดยไม่มีค่าใช้จ่ายเพิ่ม แต่ JR East กำหนดให้ออกตั๋วที่นั่งก่อน ที่เครื่องขายตั๋วแบบระบุที่นั่ง สำนักงานขายตั๋ว JR (Midori-no-Madoguchi) หรือ Travel Center โดยเฉพาะชินคันเซ็นและ Fuji Excursion ซึ่งไม่มีตู้แบบไม่ระบุที่นั่งเลย",
  },
  {
    title: "เตรียมค่ารถไฟใต้ดินแยกไว้",
    desc: "พาสนี้ใช้กับประตูตรวจตั๋วของ Tokyo Metro และ Toei ไม่ได้ เติมเงินบัตร IC ไว้สำหรับเดินทางในเมือง และดูคู่มือการเดินทางในโตเกียวว่าโรงแรมของคุณอยู่ใกล้สายของระบบไหน",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR Tokyo Wide Pass ปี 2026 ราคาเท่าไร",
    a: "ผู้ใหญ่อายุ 12 ปีขึ้นไป ¥16,000 เด็กอายุ 6–11 ปี ¥8,000 ใช้ได้ 3 วันติดต่อกัน JR East ใช้ราคานี้ตั้งแต่ 14 มีนาคม 2026 ซึ่งปรับขึ้นจาก ¥15,000 และ ¥7,500 หน้าเว็บที่ยังระบุ ¥15,000 สำหรับการเดินทางปี 2026 จึงเป็นข้อมูลเก่า เด็กอายุ 0–5 ปีไม่ต้องใช้บัตรถ้าไม่ใช้ที่นั่งแยก ราคาตรวจสอบอีกครั้งที่หน้าพาสของ JR East เมื่อ 28 พฤศจิกายน 2026",
  },
  {
    q: "JR Tokyo Wide Pass คุ้มไหม",
    a: "คุ้มถ้าใน 3 วันติดต่อกันมีทริปไปกลับในวันเดียวที่ไกล 2 ทริป ไม่คุ้มถ้ามีแค่ทริปเดียว ตามค่าโดยสารของ JR East และ Fujikyu ไปกลับจากโตเกียว ได้แก่ คาวากุจิโกะด้วย Fuji Excursion ¥8,400 คารุอิซาวะ ¥11,860 เอจิโกะยูซาวะ ¥13,400 และ GALA Yuzawa ¥14,260 (ตั๋วชินคันเซ็นอิเล็กทรอนิกส์ แบบระบุที่นั่ง ช่วงปกติ) คู่ที่ถูกที่สุดคือคาวากุจิโกะ + คารุอิซาวะ ¥20,260 มากกว่าพาส ¥16,000 อยู่ ¥4,260 ส่วนไปกลับทริปเดียวไม่ถึง ¥16,000 พาสใช้กับ Tokyo Metro, Toei Subway และรถบัสในเมืองไม่ได้ จึงไม่ช่วยในวันที่อยู่ในโตเกียว ค่าโดยสารตรวจสอบเมื่อ 28 พฤศจิกายน 2026",
  },
  {
    q: "Tokyo Wide Pass ใช้ไปภูเขาไฟฟูจิและคาวากุจิโกะได้ไหม",
    a: "ได้ ถึงสถานีคาวากุจิโกะ Fujikyu Railway ทุกสายใช้พาสได้ จึงนั่ง Fuji Excursion จากชินจูกุตรงไปคาวากุจิโกะในตู้โดยสารชั้นปกติแบบระบุที่นั่งได้ ถ้าซื้อแยกตามค่าโดยสารของ Fujikyu เที่ยวละ ¥4,200 (ค่าโดยสาร ¥2,580 + ตั๋วรถด่วนพิเศษ ¥1,620) เร็วที่สุด 1 ชั่วโมง 53 นาที Fuji Excursion ไม่มีตู้แบบไม่ระบุที่นั่ง จึงต้องออกตั๋วที่นั่งก่อนขึ้นรถไฟ พาสใช้กับรถบัสขึ้นสถานีที่ 5 ไม่ได้ และที่นั่งแบบระบุที่นั่งบน Fujisan Express, Fujisan View Express และ Fuji Tozan Densha มีค่าธรรมเนียมเพิ่ม ค่าโดยสาร Fujikyu ตรวจสอบเมื่อ 10 พฤศจิกายน 2026",
  },
  {
    q: "JR Tokyo Wide Pass ใช้กับชินคันเซ็นได้ไหม",
    a: "ได้ ใช้กับชินคันเซ็นของ JR East ภายในพื้นที่ของพาสในตู้โดยสารชั้นปกติ และที่นั่งแบบระบุที่นั่งไม่มีค่าใช้จ่ายเพิ่ม ได้แก่ ชินคันเซ็นสายโฮคุริกุไปคารุอิซาวะ (ไปกลับ ¥11,860 ถ้าไม่มีพาส) ชินคันเซ็นสายโจเอ็ตสึไปเอจิโกะยูซาวะและ GALA Yuzawa (ไปกลับ ¥13,400 และ ¥14,260) และชินคันเซ็นสายโทโฮคุขึ้นเหนือถึงขอบแผนที่พื้นที่ ใช้กับชินคันเซ็นสายโทไกโดไปเกียวโตหรือโอซาก้าไม่ได้ และ Hayabusa กับ Komachi ต้องจ่ายค่าธรรมเนียมรถด่วนพิเศษแยก Green Car และ GranClass มีค่าใช้จ่ายเพิ่ม ค่าโดยสารตรวจสอบเมื่อ 28 พฤศจิกายน 2026",
  },
  {
    q: "ซื้อ JR Tokyo Wide Pass ได้ที่ไหน",
    a: "ซื้อออนไลน์จากเว็บไซต์ JR-EAST Train Reservation ของ JR East หรือซื้อใบยืนยันการจองจากช่องทางซื้ออย่าง Klook แล้วไปรับพาสตัวจริงที่ญี่ปุ่น JR East ระบุวิธีรับ 2 แบบ คือเครื่องขายตั๋วแบบระบุที่นั่งที่มีเครื่องอ่านหนังสือเดินทาง หรือ JR EAST Travel Service Center หน้ารายการของ Klook ระบุจุดแลกที่ฮาเนดะและนาริตะ ไม่ว่าทางไหนต้องใช้หนังสือเดินทางต่างชาติฉบับจริงที่มีอายุตลอดช่วงใช้งาน และ JR East ระบุว่าใช้สำเนาไม่ได้ หน้ารายการของ Klook ยังไม่รวมผู้มีสิทธิ์พำนักถาวรในญี่ปุ่น ซึ่งข้อความของ JR East ไม่ได้ระบุไว้",
  },
];

const dayTripTours = [
  withKlookLocale(jrTokyoWidePass, LOCALE, {
    title: "JR Tokyo Wide Pass (3 วันติดต่อกัน)",
    desc: "พาสพื้นที่คันโตของ JR East ที่ขายบน Klook หน้ารายการระบุภูเขาไฟฟูจิ คารุอิซาวะ อิซุ และ GALA Yuzawa เป็นปลายทางที่ไปได้ และแลกที่ฮาเนดะหรือนาริตะด้วยหนังสือเดินทาง",
  }),
  withKlookLocale(kawaguchikoYamanakakoBusTour, LOCALE, {
    title: "ทัวร์รถบัสวันเดียวคาวากุจิโกะและยามานากะโกะ พร้อมออนเซ็น จากโตเกียว",
    desc: "ทัวร์รถบัสแบบกลุ่ม 9.5–11 ชั่วโมง ไปสวนอาราคุรายามะเซ็นเง็น และสวนโออิชิ พร้อมล่องเรือหรือแช่ออนเซ็นที่ยามานากะโกะ",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "เที่ยวคารุอิซาวะ 1 วันด้วยชินคันเซ็นจากโตเกียว",
    desc: "แบบเที่ยวเอง ชินคันเซ็นสายโฮคุริกุไปกลับ หน้ารายการแนะนำ Prince Shopping Plaza, Kyu-Karuizawa Ginza, Karuizawa Taliesin และสระคุโมบะ",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "JR Tokyo Wide Pass" }];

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

export default function ThTokyoWidePassPage({ updated }: { updated: PageUpdated }) {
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
            พาสรถไฟ JR East รอบโตเกียว 3 วันติดต่อกัน ใช้ไปคาวากุจิโกะ นิกโก้ คารุอิซาวะ และ GALA Yuzawa ได้ คู่มือนี้สรุปราคาที่ JR East กำหนด พื้นที่ที่พาสใช้ได้ และทริปไปกลับที่ทำให้พาสเริ่มคุ้ม
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาเมื่อ ${FARE_CHECKED}`, "ค่าโดยสารอย่างเป็นทางการของ JR East", "คำนวณจุดที่เริ่มคุ้ม"].map((t) => (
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
                <p className={styles.verdictStatLabel}>ผู้ใหญ่</p>
                <p className={styles.verdictStatValue}>{ADULT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เด็ก (6–11 ปี)</p>
                <p className={styles.verdictStatValue}>{CHILD}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ระยะเวลาใช้งาน</p>
                <p className={styles.verdictStatValue}>3 วันติดต่อกัน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ชินคันเซ็น</p>
                <p className={styles.verdictStatValue}>ได้ ยกเว้นสายโทไกโด</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR Tokyo Wide Pass</strong> ปี 2026 ราคาผู้ใหญ่ <strong>{ADULT}</strong> เด็กอายุ 6–11 ปี {CHILD} (JR East ตรวจสอบเมื่อ {TODAY}) ใช้ได้ <strong>3 วันติดต่อกัน</strong> ใช้กับรถไฟ JR East รอบโตเกียวรวมชินคันเซ็นได้ ไปถึง <strong>ภูเขาไฟฟูจิและคาวากุจิโกะ</strong> (Fujikyu Railway) <strong>นิกโก้</strong> <strong>คารุอิซาวะ</strong> <strong>เอจิโกะยูซาวะและ GALA Yuzawa</strong> อิซุ และสนามบินทั้ง <strong>นาริตะและฮาเนดะ</strong> พาสเริ่มคุ้มเมื่อมี <strong>ทริปไปกลับในวันเดียว 2 ทริป</strong> คู่ไปกลับที่ถูกที่สุดคือคาวากุจิโกะ (¥8,400) + คารุอิซาวะ (¥11,860) ก็รวมเป็น <strong>¥20,260</strong> แล้ว ส่วนไปกลับทริปเดียวไม่ถึง {ADULT}
            </p>
            <p className={styles.verdictText}>
              พาสนี้ใช้กับชินคันเซ็นสายโทไกโด Tokyo Metro และรถบัสในเมืองไม่ได้ ขายเฉพาะผู้ถือหนังสือเดินทางต่างชาติ และรับที่ญี่ปุ่นด้วยหนังสือเดินทางเล่มนั้น หน้านี้เป็นพาสคันโต 3 วัน ถ้าจะเดินทางไกลไปโทโฮคุ นีงาตะ นากาโนะ 5 หรือ 10 วัน{" "}
              <Link href="/guides/transport/jr-east-pass" hrefLang="en" style={textLink}>
                JR East Pass (ภาษาอังกฤษ)
              </Link>{" "}
              ราคา ¥35,000 สำหรับ 5 วันติดต่อกัน หรือ ¥50,000 สำหรับ 10 วัน (JR East ตรวจสอบเมื่อ {EAST_PASS_CHECKED})
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ทัวร์คาวากุจิโกะ 1 วันจากโตเกียว →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ดู JR Tokyo Wide Pass บน Klook →
              </KlookLink>
              <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ทัวร์นิกโก้ 1 วันจากโตเกียว →
              </KlookLink>
              <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                {ESIM_LABEL}
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ซื้อแค่ตั๋ว N&apos;EX ไปกลับแทน →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Map + fare vs pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เส้นทางและค่าโดยสาร</span>
          <h2 className={styles.sectionTitle}>เที่ยวไปกลับที่ไหนบ้าง JR Tokyo Wide Pass ถึงเริ่มคุ้ม</h2>
          <p className={styles.bodyText}>
            ไป 2 แห่งจากคาวากุจิโกะ คารุอิซาวะ นิกโก้ และเอจิโกะยูซาวะ / GALA Yuzawa ภายใน 3 วันเดียวกัน คู่ที่ถูกที่สุดคือคาวากุจิโกะ (¥8,400) + คารุอิซาวะ (¥11,860) ถ้าซื้อตั๋วแยกทีละช่วงจะเป็น ¥20,260 เทียบกับพาส 3 วัน {ADULT} ไปแห่งเดียวไม่ถึง {ADULT}
          </p>
          <p className={styles.bodyText}>
            พื้นที่ของพาสเริ่มจากโตเกียว ไปทางตะวันตกถึงคาวากุจิโกะ ทางเหนือถึงนิกโก้ ทางตะวันตกเฉียงเหนือถึงคารุอิซาวะและ GALA Yuzawa ทางใต้ถึงอิซุ และสนามบินทั้งสองแห่ง แต่ละแถวคือค่าโดยสารไปกลับจากโตเกียวของผู้ใหญ่เมื่อซื้อตั๋วแยก ตามค่าโดยสารของผู้ให้บริการเอง
          </p>
          <Table head={["ปลายทาง", "สายจากโตเกียว", "ไปกลับเมื่อไม่มีพาส", `เทียบกับพาส ${ADULT}`, "รายละเอียด"]}>
            {destinationRows.map((row) => (
              <tr key={row.dest}>
                <td className={styles.tdProvider}>{row.dest}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.line}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.rt}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.vs}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {TODAY_ISO} จาก <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a> (ราคาพาส) <a href={FUJIKYU_EXCURSION} target="_blank" rel="noopener noreferrer">fujikyu-railway.jp/fujikaiyuu/</a> (Fuji Excursion) และ <a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">ตารางค่าโดยสารชินคันเซ็นสายโฮคุริกุของ eki-net</a> ค่าโดยสารชินคันเซ็นเป็นราคาตั๋วชินคันเซ็นอิเล็กทรอนิกส์ของ JR East แบบระบุที่นั่งในตู้โดยสารชั้นปกติ ช่วงปกติ (ค่าธรรมเนียมช่วงไฮซีซันแพงขึ้น ¥200 และช่วงโลว์ซีซันถูกลง ¥200) ใช้ค่าโดยสารพื้นฐานหลังการปรับค่าโดยสารเมื่อ 14 มีนาคม 2026 แหล่งข้อมูล: <a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">ตารางค่าโดยสารชินคันเซ็นสายโจเอ็ตสึของ eki-net</a> <a href={FARE_REVISION} target="_blank" rel="noopener noreferrer">การปรับค่าโดยสารปี 2026 ของ JR East</a> และ <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">หน้าพาสและแผนที่พื้นที่ของ JR East</a> ค่าโดยสาร Fuji Excursion และ N&apos;EX ตรวจสอบเมื่อ {PRICE_CHECKED} ถ้าวางแผนเที่ยวฟูจิ คารุอิซาวะ หรือไปเล่นสกีแบบละเอียด ดูคู่มือ <Link href="/th/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={textLink}>เที่ยวคาวากุจิโกะ</Link> <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={textLink}>เที่ยวคารุอิซาวะ (ภาษาอังกฤษ)</Link> และ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>สกี GALA Yuzawa จากโตเกียว</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              จอง JR Tokyo Wide Pass บน Klook →
            </KlookLink>
          </div>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>จองพร้อมกันในวันเดียวกัน</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                พาสเป็นแค่ค่ารถไฟ ถ้าหนึ่งใน 3 วันคือคาวากุจิโกะหรือนิกโก้ ทัวร์ 1 วันจะรวมรถบัสและสถานที่ท่องเที่ยวปลายทางไว้ให้ และการจองที่นั่งต้องใช้อินเทอร์เน็ตมือถือตั้งแต่เดินทางถึง
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
                <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  ทัวร์คาวากุจิโกะ 1 วันจากโตเกียว →
                </KlookLink>
                <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  ทัวร์นิกโก้ 1 วันจากโตเกียว →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  {ESIM_LABEL}
                </KlookLink>
              </div>
            </div>
          </div>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>ขั้นตอนต่อไป</span>
          <h2 className={styles.sectionTitle}>จองพาส รถไฟสนามบินที่ใช้พาสได้ และที่พัก</h2>
          <div className={styles.sameDayGrid}>
            <KlookLink href={klookFor(jrTokyoWidePass.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>พาสรถไฟ</span>
              <span className={styles.sameDayTitle}>{"JR Tokyo Wide Pass (3 วันติดต่อกัน)"}</span>
              <span className={styles.sameDayWhy}>ใช้กับ JR East และเส้นทางพันธมิตรในภูมิภาคคันโตได้ 3 วันติดต่อกัน แลกบัตรที่นาริตะหรือฮาเนดะด้วยหนังสือเดินทาง</span>
              <span className={styles.sameDayCta}>ดู Tokyo Wide Pass →</span>
            </KlookLink>
            <KlookLink href={klookFor(naritaExpressRoundTripUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินนาริตะ ⇄ โตเกียว</span>
              <span className={styles.sameDayTitle}>{"Narita Express (N'EX) ไปกลับ"}</span>
              <span className={styles.sameDayWhy}>ถ้าวันใช้พาสไม่ได้เริ่มในวันที่เดินทางถึง ให้ซื้อตั๋ว N&apos;EX ไปกลับแยกสำหรับช่วงสนามบิน</span>
              <span className={styles.sameDayCta}>ดูตั๋ว N&apos;EX ไปกลับ →</span>
            </KlookLink>
            <KlookLink href={klookFor(fujiHakoneDayTour.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>ทัวร์ 1 วันจากโตเกียว</span>
              <span className={styles.sameDayTitle}>{"ทัวร์ 1 วัน ภูเขาไฟฟูจิชั้น 5 ฮาโกเน่ และทะเลสาบอาชิ"}</span>
              <span className={styles.sameDayWhy}>ถ้าอยากไปฟูจิแค่วันเดียว ทัวร์รถบัสอาจคุ้มกว่าพาส 3 วัน ควรเปรียบเทียบก่อนซื้อ</span>
              <span className={styles.sameDayCta}>ดูทัวร์ 1 วัน →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.tokyoStation, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>ที่พักในโตเกียว</span>
              <span className={styles.sameDayTitle}>{"โรงแรมย่านสถานีโตเกียวและมารุโนะอุจิ"}</span>
              <span className={styles.sameDayWhy}>ชินคันเซ็นและการเดินทางด้วยพาสส่วนใหญ่เริ่มที่สถานีโตเกียว การพักย่านนี้ช่วยลดการเปลี่ยนขบวน 1 ครั้งในทุกวันที่ใช้พาส</span>
              <span className={styles.sameDayCta}>ดูโรงแรมบน Klook →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            ลิงก์ด้านล่างไปที่ Klook ซึ่งจ่ายค่าคอมมิชชันให้เราโดยคุณไม่ต้องจ่ายเพิ่ม ราคาและที่นั่งว่างขึ้นอยู่กับ Klook จึงควรตรวจสอบหน้ารายการตามวันที่เดินทาง
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>JR Tokyo Wide Pass ปี 2026 ราคาเท่าไร</h2>
          <p className={styles.bodyText}>
            ผู้ใหญ่ {ADULT} เด็ก {CHILD} สำหรับ 3 วันติดต่อกัน ที่เห็นตัวเลขอื่นก็เพราะมีการปรับราคา JR East ขึ้นราคาพาสนี้เมื่อ <strong>14 มีนาคม 2026</strong> ในรอบเดียวกับที่เปิดตัว JR EAST PASS ใหม่
          </p>
          <Table head={["รายการ", "ราคา", "เงื่อนไข"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.value}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {TODAY_ISO} จาก <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a> ราคาตรวจสอบอีกครั้งที่หน้าพาสของ JR East เมื่อ {TODAY} ระยะเวลาใช้งานและผู้มีสิทธิ์ซื้อตรวจสอบเมื่อ {CHECKED} การเปลี่ยนจาก ¥15,000 เป็น {ADULT} มาจากข่าวประชาสัมพันธ์เรื่องพาสใหม่และพาสที่ปรับปรุงเมื่อ 28 มกราคม 2026 ส่วนเงื่อนไขเด็กอายุต่ำกว่า 6 ปีเป็นไปตามหน้ารายการของ Klook สำหรับพาสทั่วประเทศ การขึ้นราคาเดือนตุลาคม 2026 และการคำนวณความคุ้ม ดู <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>คู่มือราคา JR Pass (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใช้กับอะไรได้</span>
          <h2 className={styles.sectionTitle}>JR Tokyo Wide Pass ใช้กับอะไรได้บ้าง</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ตามข้อความของ JR East พาสนี้ใช้กับที่นั่งแบบระบุที่นั่งและไม่ระบุที่นั่งในตู้โดยสารชั้นปกติของรถไฟธรรมดา รถเร็ว รถด่วน และรถด่วนพิเศษ รวมชินคันเซ็น บนสาย JR East ภายในพื้นที่ในแผนที่ได้ รวมถึง Fujikyu Railway, Izu Kyuko, Tokyo Waterfront Area Rapid Transit (Rinkai Line), Tokyo Monorail และ Joshin Dentetsu <strong>ทุกสาย</strong> และ Saitama New Urban Transit (New Shuttle) ระหว่างโอมิยะกับพิพิธภัณฑ์รถไฟ ข้อยกเว้นมักเป็นตัวตัดสินว่าจะซื้อหรือไม่มากกว่าสิ่งที่รวมอยู่ จึงควรอ่านด้านล่างของตารางก่อน
          </p>
          <Table head={["บริการ", "ใช้พาสได้ไหม", "หมายความว่า"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {FARE_CHECKED_ISO} จาก <a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">เงื่อนไขการใช้ JR TOKYO Wide Pass</a> พื้นที่ใช้งานและข้อยกเว้นอ่านครั้งแรกจากหน้าพาสและเงื่อนไขการใช้ของ JR East เมื่อ {CHECKED} ส่วนข้อยกเว้น Hayabusa, Komachi และสายโทไกโดตรวจสอบอีกครั้งเมื่อ {FARE_CHECKED} ปลายทางที่ JR East ระบุเองสำหรับพาสนี้ได้แก่ ทะเลสาบคาวากุจิโกะ คุซัตสึ นิกโก้ อิซุ GALA Yuzawa และคารุอิซาวะ สถานีที่เป็นขอบเขตพื้นที่อยู่ในแผนที่อย่างเป็นทางการ ควรเปิดดูถ้าทริปของคุณอยู่ใกล้ขอบพื้นที่ สำหรับการเดินทางในเมืองที่พาสใช้ไม่ได้ ดู <Link href="/guides/transport/tokyo-transportation" hrefLang="en" style={textLink}>คู่มือการเดินทางในโตเกียว (ภาษาอังกฤษ)</Link> และ <Link href="/guides/transport/ic-cards-japan" hrefLang="en" style={textLink}>บัตร IC ในญี่ปุ่น (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>จุดที่เริ่มคุ้ม</span>
          <h2 className={styles.sectionTitle}>JR Tokyo Wide Pass คุ้มไหม</h2>
          <p className={styles.bodyText}>
            คุ้มเมื่อ 3 วันมีทริปไปกลับในวันเดียว 2 ทริป คาวากุจิโกะ + คารุอิซาวะ ซื้อแยกเป็น ¥20,260 มากกว่าพาส ¥4,260 วิธีตรวจแผนการเดินทางของคุณคือรวมค่าเดินทางที่ต้องซื้ออยู่แล้ว ค่าโดยสารด้านล่างทั้งหมดเป็นค่าที่ผู้ให้บริการประกาศ ส่วนชินคันเซ็นไปกลับคารุอิซาวะและ GALA Yuzawa อยู่ในตารางเส้นทางด้านบน โตเกียว–นิกโก้เป็นเส้นทางเดียวที่ไม่ใส่ราคา เพราะอ่านค่าโดยสารเที่ยวเดียวอย่างเป็นทางการไม่ได้ จึงใช้ตัวอย่างของ JR East ในแถวสุดท้ายแทน การตรวจมี 2 ขั้น คือดูราคาแต่ละการเดินทาง แล้วรวม 3 วันของคุณ
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            ขั้นที่ 1: ถ้าไม่มีพาส แต่ละการเดินทางราคาเท่าไร
          </h3>
          <Table head={["การเดินทาง", "ค่าโดยสารปกติ", "แหล่งข้อมูล", "รายละเอียด"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ตัวเลขที่ใช้ตัดสิน</strong> ถึงนาริตะแล้วซื้อตั๋ว N&apos;EX ไปกลับ ¥5,200 และใช้ 1 วันไปคาวากุจิโกะด้วย Fuji Excursion ไปกลับ ¥8,400 ก็เป็น <strong>¥13,600 จาก {ADULT}</strong> ใน 2 การเดินทาง ก่อนผ่านประตูตรวจตั๋วสาย Yamanote สักครั้ง ถ้าบินออกจากอีกสนามบิน เพิ่มโมโนเรลฮาเนดะเที่ยวละ ¥520 และอีก 1 ทริปไปกลับก็เริ่มคุ้ม พาสจึงคุ้มสำหรับ 3 วันที่มีทริปออกนอกเมือง 2 ทริป และไม่คุ้มค่าสำหรับ 3 วันที่อยู่แต่ในโตเกียว ซึ่งพาสใช้กับรถไฟใต้ดินไม่ได้เลย
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            ขั้นที่ 2: 3 วันของคุณรวมแล้วเกิน {ADULT} ไหม
          </h3>
          <Table head={["การเดินทางใน 3 วัน", "ซื้อแยก", `เทียบกับพาส ${ADULT}`, "ควรทำอย่างไร"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.combo}>
                <td className={styles.tdProvider}>{row.combo}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.total}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.diff}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {FARE_CHECKED_ISO} จาก <a href={NEX_TICKETS} target="_blank" rel="noopener noreferrer">ตั๋ว N&apos;EX ของ JR East</a> <a href={FUJIKYU} target="_blank" rel="noopener noreferrer">Fujikyu Railway</a> และตารางค่าโดยสารชินคันเซ็นของ eki-net ด้านบน ค่าโดยสารผู้ใหญ่ในขั้นที่ 1 จาก JR East และ Fujikyu ตรวจสอบเมื่อ {PRICE_CHECKED} ส่วนคารุอิซาวะและ GALA Yuzawa ไปกลับจากตารางเส้นทาง ตรวจสอบเมื่อ {FARE_CHECKED} ช่วง GALA Yuzawa ในตัวอย่างของ JR East คือวันเล่นสกีในคู่มือ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>สกี GALA Yuzawa จากโตเกียว</Link> ซึ่งคำนวณความคุ้มของพาสแบบเดียวกันจากฝั่งสกีรีสอร์ต
          </p>
          <Table head={["ทริปของคุณ", "ผล", "เหตุผล"]}>
            {worthRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            มี 2 เรื่องที่ต้องตรวจในหน้ารายการ ไม่ใช่ที่นี่ เพราะไม่ใช่ค่าโดยสารที่ประกาศ เรื่องแรกคือ <strong>เงื่อนไขการยกเลิกและเปลี่ยนวัน</strong> เพราะต้องระบุ 3 วันติดต่อกัน และวันในฤดูสกีมักขายหมดก่อน เรื่องที่สองคือ <strong>จุดรับพาส</strong> ที่ระบุในใบยืนยันการจอง เคาน์เตอร์ที่ฮาเนดะและนาริตะเปิดคนละเวลากับเครื่องขายตั๋ว ถ้าเดินทางถึงดึกอาจต้องรับพาสเช้าวันถัดไปแทนวันที่เดินทางถึง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู JR Tokyo Wide Pass →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              เทียบกับตั๋ว N&apos;EX ไปกลับ →
            </KlookLink>
          </div>
        </section>

        {/* Itinerary patterns */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>แผนการเดินทาง</span>
          <h2 className={styles.sectionTitle}>แผนการเดินทาง 3 วันด้วย JR Tokyo Wide Pass ควรเป็นแบบไหน</h2>
          <p className={styles.bodyText}>
            พักโตเกียวและเดินทางไกลวันละ 1 ทริป 3 วันติดกัน คารุอิซาวะ ฟูจิ และเดินทางไปสนามบิน ซื้อแยกรวม ¥23,400 ใช้พาสประหยัด ¥7,400 มีเพียงนิกโก้ไปกลับที่ไม่ใส่ราคา เพราะอ่านค่าโดยสารเที่ยวเดียวอย่างเป็นทางการไม่ได้ ให้ตรวจในระบบค้นหาค่าโดยสารของ JR East ตามวันที่เดินทาง
          </p>
          <Table head={["แผน", "วันที่ 1", "วันที่ 2", "วันที่ 3", "ช่วงที่มีราคาเทียบกับพาส"]}>
            {itineraryRows.map((row) => (
              <tr key={row.pattern}>
                <td className={styles.tdProvider}>{row.pattern}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.day1}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.day2}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.day3}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {FARE_CHECKED_ISO} จาก <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">หน้าพาสของ JR East</a> และ <a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">ตารางค่าโดยสารชินคันเซ็นสายโฮคุริกุของ eki-net</a> ค่าโดยสาร N&apos;EX เที่ยวเดียว Fuji Excursion ไปกลับ และตัวอย่าง {MODEL_ROUTE} ของ JR East ตรวจสอบเมื่อ {PRICE_CHECKED} ส่วนคารุอิซาวะและ GALA Yuzawa ไปกลับตรวจสอบเมื่อ {FARE_CHECKED} แผนการเดินทาง 7 วันที่รวม 3 วันนี้ ดู <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en" style={textLink}>แผนเที่ยวโตเกียว 7 วัน (ภาษาอังกฤษ)</Link> สถานี GALA Yuzawa เปิดเฉพาะฤดูหนาวและฤดูใบไม้ผลิ และ Fuji Excursion ไม่มีตู้แบบไม่ระบุที่นั่ง จึงควรจองที่นั่งก่อนวันเดินทาง
          </p>
        </section>

        {/* Plan B */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>แผนสำรอง</span>
          <h2 className={styles.sectionTitle}>เมื่อไร JR Tokyo Wide Pass ไม่คุ้มค่า</h2>
          <p className={styles.bodyText}>
            ถ้าใน 3 วันติดต่อกันมีการเดินทางไกลไม่ถึง 2 ครั้ง มีตัวเลือกที่ถูกกว่าซึ่งใช้ได้เหมือนกัน กรณีเหล่านี้และสิ่งที่ควรซื้อแทนมีดังนี้
          </p>
          <Table head={["ทริปของคุณ", "ซื้อสิ่งนี้แทน", "เหตุผล"]}>
            {planBRows.map((row) => (
              <tr key={row.trip}>
                <td className={styles.tdProvider}>{row.trip}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.instead}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {FARE_CHECKED_ISO} (ราคาพาส) และ {PRICE_CHECKED_ISO} (N&apos;EX, Fujikyu) จาก <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">หน้าพาสของ JR East</a> ราคา Tobu ตามที่อ่านเมื่อ {TOBU_CHECKED} ดูทางเลือกแบบละเอียดได้ที่ <Link href="/th/guides/attractions/tokyo-subway-ticket" style={textLink}>Tokyo Subway Ticket</Link> สำหรับวันเที่ยวในเมือง <Link href="/guides/transport/tokyo-airport-transfer" hrefLang="en" style={textLink}>คู่มือเดินทางจากสนามบินโตเกียว (ภาษาอังกฤษ)</Link> สำหรับ N&apos;EX และเส้นทางสนามบินอื่น และ <Link href="/guides/transport" hrefLang="en" style={textLink}>คู่มือการเดินทางในญี่ปุ่น (ภาษาอังกฤษ)</Link> สำหรับพาสภูมิภาคอื่น
          </p>
        </section>

        {/* Mt Fuji / Kawaguchiko */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภูเขาไฟฟูจิ</span>
          <h2 className={styles.sectionTitle}>Tokyo Wide Pass ใช้ไปภูเขาไฟฟูจิและคาวากุจิโกะได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ และเป็นเหตุผลหลักที่คนส่วนใหญ่ซื้อพาสนี้ เพราะ Fujikyu Railway <strong>ทุกสาย</strong> ใช้พาสได้ <strong>Fuji Excursion</strong> (ป้ายของ Fujikyu เรียกว่า Fuji Kaiyu) ซึ่งวิ่งตรงจากชินจูกุเข้าสาย Fujikyu ไปถึงคาวากุจิโกะ จึงไม่ต้องซื้ออะไรเพิ่ม Fujikyu กำหนดราคาเส้นทางนี้เที่ยวละ <strong>¥4,200</strong> (ค่าโดยสาร ¥2,580 + ตั๋วรถด่วนพิเศษ ¥1,620) และเร็วที่สุด <strong>1 ชั่วโมง 53 นาที</strong> อ่านเมื่อ {PRICE_CHECKED}
          </p>
          <p className={styles.bodyText}>
            มีข้อควรระวัง 2 ข้อ Fuji Excursion วิ่ง <strong>วันละ 4 เที่ยวไปกลับ</strong> (บางฤดูมีเพิ่ม 1 เที่ยว) และ <strong>ไม่มีตู้แบบไม่ระบุที่นั่งเลย</strong> ถ้าไม่มีตั๋วที่นั่ง แม้มีพาสก็ขึ้นไม่ได้ ให้ออกตั๋วที่นั่งที่เครื่องขายตั๋วหรือสำนักงานขายตั๋วก่อนไปชานชาลา และที่นั่งแบบระบุที่นั่งบน <strong>Fujisan Express, Fujisan View Express และ Fuji Tozan Densha</strong> มีค่าธรรมเนียมเพิ่มจากพาส
          </p>
          <p className={styles.bodyText}>
            สถานี Fuji-Q Highland อยู่บนสาย Fujikyu เดียวกัน ก่อนถึงคาวากุจิโกะหนึ่งสถานี พาสจึงพาไปถึงประตูทางเข้าสวนสนุกได้ด้วย เข้าสวนฟรี แต่เครื่องเล่นไม่รวมในพาส ราคา 1-Day Pass ตามวันและราคาเครื่องเล่นแบบจ่ายทีละรอบอยู่ในคู่มือ <Link href="/th/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>ตั๋ว Fuji-Q Highland</Link>
          </p>
          <p className={styles.bodyText}>
            พาสไม่ได้พาคุณขึ้นภูเขา รถบัสจากคาวากุจิโกะไปสถานีที่ 5 ของถนน Subaru Line และรถบัสท่องเที่ยวในพื้นที่ฟูจิใช้พาสไม่ได้ ถ้าตั้งใจไปชมวิวมากกว่านั่งรถไฟ ทัวร์รถบัสที่รับจากโตเกียวมักง่ายกว่าพาสบวกตั๋วรถบัส คู่มือ <Link href="/th/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>เที่ยวคาวากุจิโกะจากโตเกียว</Link> และ <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>เที่ยวภูเขาไฟฟูจิจากโตเกียว (ภาษาอังกฤษ)</Link> เปรียบเทียบทั้งสองแบบไว้
          </p>
          <KlookLink
            href={KAWAGUCHIKO_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            เทียบทัวร์คาวากุจิโกะ 1 วันบน Klook →
          </KlookLink>
        </section>

        {/* Shinkansen */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ชินคันเซ็น</span>
          <h2 className={styles.sectionTitle}>JR Tokyo Wide Pass ใช้กับชินคันเซ็นได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ ใช้กับชินคันเซ็นของ JR East ภายในพื้นที่ในตู้โดยสารชั้นปกติ และที่นั่งแบบระบุที่นั่งไม่มีค่าใช้จ่ายเพิ่ม ยกเว้นชินคันเซ็นสายโทไกโด Hayabusa และ Komachi ชินคันเซ็นทำให้ทริปโตเกียว 3 วันไปได้ไกลขึ้น ชินคันเซ็นสายโฮคุริกุไป <strong>คารุอิซาวะ</strong> ชินคันเซ็นสายโจเอ็ตสึไป <strong>GALA Yuzawa</strong> ซึ่ง JR East ระบุว่าเปิดเฉพาะฤดูหนาวและฤดูใบไม้ผลิ และชินคันเซ็นสายโทโฮคุขึ้นเหนือไปถึงขอบแผนที่
          </p>
          <p className={styles.bodyText}>
            สายที่ใช้ไม่ได้เลยคือ <strong>ชินคันเซ็นสายโทไกโด</strong> เพราะ JR East ไม่ได้เป็นผู้ให้บริการ ถ้าแผนการเดินทางมีเกียวโต โอซาก้า หรือนาโกย่า ช่วงนั้นต้องซื้อตั๋วแยกไม่ว่าจะมีพาสอะไร ดูราคาได้ที่ <Link href="/th/guides/transport/tokyo-to-kyoto" style={linkStyle}>ชินคันเซ็นโตเกียวไปเกียวโต</Link> และประเภทตั๋วที่ <Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={linkStyle}>คู่มือชินคันเซ็น (ภาษาอังกฤษ)</Link> ที่นั่ง <strong>Green Car และ GranClass</strong> ก็ไม่รวมในพาสและต้องจ่ายแยก แม้เป็นขบวนที่พาสใช้ได้
          </p>
          <p className={styles.bodyText}>
            สำหรับคารุอิซาวะ พาสกับทัวร์ 1 วันตอบคนละโจทย์ พาสให้แค่รถไฟแล้วให้คุณวางแผนเอง ส่วนทัวร์จองทั้งวันพร้อมการเดินทาง คู่มือ <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>เที่ยวคารุอิซาวะจากโตเกียว (ภาษาอังกฤษ)</Link> อธิบายทั้งสองแบบ และ <Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>เที่ยวนิกโก้จากโตเกียว (ภาษาอังกฤษ)</Link> ทำแบบเดียวกันสำหรับเส้นทางที่ JR East ใช้เป็นตัวอย่าง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              เที่ยวคารุอิซาวะ 1 วันด้วยชินคันเซ็น →
            </KlookLink>
            <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์นิกโก้ 1 วันจากโตเกียว →
            </KlookLink>
          </div>
        </section>

        {/* Ski */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สกี</span>
          <h2 className={styles.sectionTitle}>ใช้ JR Tokyo Wide Pass ไปเล่นสกีจากโตเกียวได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ ไปเล่นสกี 2 วันด้วยพาส คือ GALA Yuzawa (ไปกลับ ¥14,260) และคารุอิซาวะ (ไปกลับ ¥11,860) รวมค่าตั๋วชินคันเซ็น ¥26,120 มากกว่าพาส {ADULT} อยู่ ¥10,120 สกีวันเดียวยังไม่พอ และตั๋วลิฟต์ต้องซื้อแยกเสมอ
          </p>
          <Table head={["แผนฤดูหนาวใน 3 วัน", "ค่ารถไฟเมื่อซื้อตั๋วแยก", `เทียบกับพาส ${ADULT}`, "ตั๋วลิฟต์ (ผู้ใหญ่ 1 วัน ราคาหน้าเคาน์เตอร์)"]}>
            {skiRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.train}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.vs}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.lift}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {TODAY_ISO} จาก <a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">ตารางค่าโดยสารชินคันเซ็นสายโจเอ็ตสึของ eki-net</a> และ <a href={PRINCE_LIFT} target="_blank" rel="noopener noreferrer">ราคาตั๋วลิฟต์ Karuizawa Prince Hotel Ski Resort</a> Karuizawa Prince อยู่ติดสถานีคารุอิซาวะ ราคาตามช่วงฤดูอยู่ในคู่มือ <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={textLink}>ตั๋วลิฟต์ Karuizawa Prince (ภาษาอังกฤษ)</Link> ส่วนราคาฤดูกาล 2026-27 ของ GALA อยู่ในคู่มือ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>สกี GALA Yuzawa จากโตเกียว</Link>
          </p>
          <p className={styles.bodyText}>
            สำหรับ GALA Yuzawa ชินคันเซ็นสายโจเอ็ตสึจากโตเกียวใช้พาสได้ และไปกลับด้วยตั๋วชินคันเซ็นอิเล็กทรอนิกส์ช่วงปกติราคา <strong>¥14,260</strong> (ตรวจสอบเมื่อ {FARE_CHECKED}) ลำพังทริปนี้น้อยกว่าพาส {ADULT} อยู่ ¥1,740 พาสจึงเริ่มคุ้มเมื่อ 3 วันเดียวกันมีอีกทริป เช่น คาวากุจิโกะ คารุอิซาวะ หรือนิกโก้ สถานี GALA Yuzawa เปิดเฉพาะฤดูหนาวและฤดูใบไม้ผลิ ตั๋วลิฟต์ ค่าเช่าอุปกรณ์ และคลาสสอนสกีแยกต่างหาก แผนเที่ยวสกีรีสอร์ตทั้งวันพร้อมราคา 2026-27 ของ GALA อยู่ในคู่มือ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>สกี GALA Yuzawa จากโตเกียว</Link> ในฤดูสกี ให้ออกตั๋วที่นั่งชินคันเซ็นทันทีที่รับพาส
          </p>
          <KlookLink
            href={GALA_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            เทียบทริปสกี GALA Yuzawa 1 วันบน Klook →
          </KlookLink>{" "}
          <KlookLink
            href={PRINCE_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            ตั๋วลิฟต์ Karuizawa Prince บน Klook →
          </KlookLink>
        </section>

        {/* Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>ควรเลือก Tokyo Wide Pass, JR EAST PASS หรือ JR Pass</h2>
          <Table head={["พาส", "ราคา (ผู้ใหญ่)", "ระยะเวลาใช้งาน", "ใช้กับอะไรได้", "เหมาะเมื่อ"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {FARE_CHECKED_ISO} (Tokyo Wide Pass) จาก <a href={JR_EAST_PASSES} target="_blank" rel="noopener noreferrer">พาสของ JR East</a> และ <a href={JRP} target="_blank" rel="noopener noreferrer">japanrailpass.net</a> ตัวเลขของ JR East อ่านจากหน้าพาสและข่าวประชาสัมพันธ์เมื่อ 28 มกราคม 2026 เมื่อ {CHECKED} ราคา JAPAN RAIL PASS อ่านจาก japanrailpass.net ในวันเดียวกัน พาส 7 วันชั้นปกติ ซื้อออนไลน์ ¥50,000 และผ่านตัวแทนต่างประเทศ ¥53,000 (14 วัน ¥80,000 / ¥84,000, 21 วัน ¥100,000 / ¥105,000) แถวที่คนมักพลาดคือแถวที่ 3 <strong>JR EAST PASS (พื้นที่นากาโนะ นีงาตะ)</strong> และพาสพื้นที่โทโฮคุเลิกขายแล้วตั้งแต่ 13 มีนาคม 2026 คู่มือที่ยังแนะนำพาสนี้สำหรับฤดูหนาวนี้จึงพูดถึงพาสที่ซื้อไม่ได้แล้ว ดูการคำนวณความคุ้มของพาสทั่วประเทศใน <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>คู่มือ JR Pass (ภาษาอังกฤษ)</Link> และเส้นทางโฮคุริกุหลังคารุอิซาวะใน <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={textLink}>โตเกียวไปคานาซาวะ (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* Buying */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อ JR Tokyo Wide Pass ได้ที่ไหน</h2>
          <p className={styles.bodyText}>
            ซื้อที่เว็บไซต์ JR-EAST Train Reservation ของ JR East หรือซื้อใบยืนยันการจองบน Klook แล้วรับพาสที่ญี่ปุ่นด้วยหนังสือเดินทางต่างชาติฉบับจริง สิ่งที่ผลการค้นหาบอกไม่ได้คือจุดรับพาสและเงื่อนไขการเปลี่ยนวันของใบยืนยันการจองของคุณ ให้ตรวจทั้งสองอย่างในหน้ารายการก่อนระบุ 3 วัน
          </p>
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
            มีเงื่อนไขผู้มีสิทธิ์ซื้อข้อหนึ่งที่ควรตรวจในหน้ารายการก่อนจ่ายเงิน เพราะช่องทางซื้อทั้งสองเขียนต่างกัน <strong>JR East</strong> ขอแค่หนังสือเดินทางต่างชาติ ไม่มีเงื่อนไขสถานะ Temporary Visitor ส่วน <strong>หน้ารายการของ Klook</strong> ระบุว่าผู้ถือหนังสือเดินทางญี่ปุ่นหรือผู้มีสิทธิ์พำนักถาวรในญี่ปุ่นไม่มีสิทธิ์ ถ้าคุณอาศัยในญี่ปุ่นด้วยหนังสือเดินทางต่างชาติ ความต่างนี้เป็นตัวตัดสินว่าจะซื้อจากช่องทางซื้ออื่นหรือจาก JR East โดยตรง เคาน์เตอร์ที่ออกพาสใช้กฎของช่องทางซื้อนั้น ๆ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู JR Tokyo Wide Pass →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            ที่แนะนำ eSIM ไว้ด้วยเพราะเหตุผลด้านการใช้งาน การจองที่นั่ง เว็บไซต์ JR-EAST Train Reservation และใบยืนยันการจองที่ต้องแสดง ล้วนต้องใช้โทรศัพท์ที่ต่ออินเทอร์เน็ตได้ตั้งแต่เดินทางถึง คู่มือ <Link href="/th/guides/esim/best-esim-japan" style={textLink}>eSIM ญี่ปุ่นที่ดีที่สุด</Link> เปรียบเทียบตัวเลือกอื่นด้วยราคาที่ตรวจสอบแล้ว
          </p>
        </section>

        {/* Same-trip bookings */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ทริปเดียวกัน</span>
          <h2 className={styles.sectionTitle}>ควรจองอะไรเพิ่มสำหรับทริปเดียวกัน</h2>
          <p className={styles.bodyText}>
            พาสคือค่ารถไฟ ส่วนวันที่ปลายทาง และการเดินทางไปสนามบินถ้าไม่ได้อยู่ใน 3 วันที่ใช้พาส ต้องจองแยก ในวันที่ไปคาวากุจิโกะหรือนิกโก้ บางครั้งทัวร์ก็ง่ายกว่าพาสบวกรถบัสท้องถิ่น ตรวจหน้ารายการตามวันที่เดินทาง เพราะราคาเปลี่ยนตามฤดูกาล
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์คาวากุจิโกะ 1 วันจากโตเกียว →
            </KlookLink>
            <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์นิกโก้ 1 วันจากโตเกียว →
            </KlookLink>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทริปสกี GALA Yuzawa 1 วัน →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ตั๋ว Narita Express (N&apos;EX) ไปกลับ →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="การจองที่นั่งและใบยืนยันการจองพาสต้องใช้อินเทอร์เน็ตมือถือตั้งแต่เดินทางถึง" />

        {/* Seat reservations */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจองที่นั่ง</span>
          <h2 className={styles.sectionTitle}>Tokyo Wide Pass จองที่นั่งได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ ที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติรวมอยู่ในพาสโดยไม่มีค่าใช้จ่ายเพิ่ม สิ่งที่ต้องทำให้ถูกคือขั้นตอน JR East กำหนดให้ <strong>ออกตั๋วที่นั่งก่อนขึ้นรถไฟ</strong> ที่เครื่องขายตั๋วแบบระบุที่นั่ง สำนักงานขายตั๋ว JR (Midori-no-Madoguchi) หรือ Travel Center จะไปจัดการกับพนักงานบนรถไฟไม่ได้
          </p>
          <p className={styles.bodyText}>
            ขบวนที่สำคัญที่สุดคือ <strong>Fuji Excursion</strong> ที่ไม่มีตู้แบบไม่ระบุที่นั่ง และ <strong>ชินคันเซ็นสายโจเอ็ตสึช่วงฤดูสกี</strong> ที่ขบวนไป GALA Yuzawa เต็มไปด้วยนักเดินทางแบบไปกลับวันเดียวที่ถือสกี รถด่วนพิเศษวิ่งตรงไปโทบุนิกโก้ ได้แก่ <strong>Nikko, Kinugawa และ SPACIA Kinugawa</strong> ก็เป็นแบบระบุที่นั่งเมื่อใช้พาสนี้ และ JR East ระบุชัดว่าใช้ได้เฉพาะขบวนที่วิ่งตรงจากสาย JR รถด่วนพิเศษที่ออกจากสถานี Tobu ใช้พาสไม่ได้เลย
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ถ้าจะเล่นสกีที่ยูซาวะ ดู <Link href="/guides/attractions/ishiuchi-maruyama-lift-ticket" hrefLang="en" style={linkStyle}>Ishiuchi Maruyama (ภาษาอังกฤษ)</Link> (หน้าเคาน์เตอร์วันละ ¥8,500) <Link href="/guides/attractions/kandatsu-lift-ticket" hrefLang="en" style={linkStyle}>Kandatsu (ภาษาอังกฤษ)</Link> (วันธรรมดา ¥5,800) และ <Link href="/guides/attractions/maiko-lift-ticket" hrefLang="en" style={linkStyle}>Maiko (ภาษาอังกฤษ)</Link> (¥7,300) ราคาผู้ใหญ่ฤดูกาล 2026-27
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อยเกี่ยวกับ JR Tokyo Wide Pass" />

        <KlookTourPicks
          heading="ทริปไปกลับที่คนซื้อพาสนี้ไปเที่ยว"
          intro="พาสใช้กับรถไฟ ส่วนรายการเหล่านี้รวมวันที่ปลายทาง ซึ่งบางครั้งทัวร์รถบัสก็ดีกว่าพาสรถไฟ เปิดหน้ารายการเพื่อดูราคาปัจจุบันตามวันที่เดินทาง"
          tours={dayTripTours}
        />

        <Related
          items={[
            { href: "/guides/transport/jr-east-pass", title: "JR East Pass (2026): ราคา ใช้กับอะไรได้ และคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "สกี GALA Yuzawa จากโตเกียว 2026-27" },
            { href: "/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: ราคา คุ้มไหม และวิธีซื้อ (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "คาวากุจิโกะ เช้าเย็นกลับ 2026: รถบัส รถไฟ" },
            { href: "/guides/attractions/nikko-day-trip", title: "เที่ยวนิกโก้จากโตเกียว (2026): การเดินทาง ค่าใช้จ่าย และควรไปทัวร์ไหม (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "เที่ยวคารุอิซาวะจากโตเกียว (2026): เวลาชินคันเซ็น และทัวร์หรือเที่ยวเอง (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-transportation", title: "การเดินทางในโตเกียว (2026): รถไฟ รถไฟใต้ดิน และบัตร IC (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-airport-transfer", title: "คู่มือเดินทางจากสนามบินโตเกียว (2026): นาริตะและฮาเนดะเข้าเมือง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/hakone-free-pass", title: "Hakone Free Pass 2026: ราคา คุ้มไหม" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ตั๋วรถไฟใต้ดินโตเกียว 24 ชม. ¥1,000 72 ชม. ¥2,000" },
            { href: "/guides/transport", title: "คู่มือการเดินทางในญี่ปุ่นเพิ่มเติม (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>3 วัน เที่ยวทั่วพื้นที่คันโต</h2>
            <p className={styles.ctaBannerDesc}>
              {ADULT} สำหรับรถไฟ JR East 3 วันติดต่อกัน รวม Fuji Excursion ไปคาวากุจิโกะ และชินคันเซ็นไปคารุอิซาวะ ถ้ามีทริปไปกลับแค่ทริปเดียว ซื้อตั๋วเฉพาะช่วงนั้นแทน
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู JR Tokyo Wide Pass →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋ว N&apos;EX ไปกลับ →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
