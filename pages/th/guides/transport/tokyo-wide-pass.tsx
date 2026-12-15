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
  fujikawaguchikoHotels,
  karuizawaShinkansenDayTrip,
  karuizawaShinjukuDayTour,
  kawaguchikoYamanakakoBusTour,
  keiseiSkylinerUrl,
  klookEsim,
  naritaExpressRoundTripUrl,
  nikkoCulturalDayTourUrl,
  nikkoWorldHeritageDayTour,
} from "../../../../lib/klook-links";
import Stay22Map from "../../../../components/Stay22Map";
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
const TITLE = "JR Tokyo Wide Pass 2026: ราคา ¥16,000 แผนที่ คุ้มไหม";
const H1 = "JR Tokyo Wide Pass 2026: ราคา ¥16,000 แผนที่พื้นที่ครอบคลุม และคุ้มไหม";
const DESC =
  "JR Tokyo Wide Pass ราคา ¥16,000 ใช้ได้ 3 วัน คาวากุจิโกะ ¥8,400 + คารุอิซาวะ ¥11,860 = ¥20,260 เที่ยว 2 ทริปก็คุ้ม";

const CHECKED = dateLabel("2026-10-30", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-10", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-10";
const MONORAIL_CHECKED = dateLabel("2026-10-25", LOCALE);
const TOBU_CHECKED = dateLabel("2026-10-19", LOCALE);
const FARE_CHECKED = dateLabel("2026-11-19", LOCALE);
const FARE_CHECKED_ISO = "2026-11-19";
const TODAY = dateLabel("2026-11-28", LOCALE);
const TODAY_ISO = "2026-11-28";
/** R06 (6 Dec 2026): pass price and Fuji Excursion fare re-checked, as on the English page. */
const R06 = dateLabel("2026-12-06", LOCALE);
const R06_ISO = "2026-12-06";
/** R02 (15 Dec 2026): pass page, terms and the English area map read on jreast.co.jp — same edge stations as the English page. */
const R02 = dateLabel("2026-12-15", LOCALE);
const R02_ISO = "2026-12-15";

/** แผนที่อย่างเป็นทางการในรูปแบบข้อความ: สถานีสุดท้ายของพื้นที่ในแต่ละทิศ */
const edgeRows = [
  {
    dir: "สรุป",
    line: "ทุกทิศจากโตเกียว",
    edge: "GALA Yuzawa, Sakudaira, Ōmae, Kobuchizawa, คาวากุจิโกะ, Nasushiobara / Kuroiso, Ōtsukō, Izukyū-Shimoda",
    trips: "คาวากุจิโกะ คารุอิซาวะ นิกโก้ GALA Yuzawa อิซุ มิโตะ และสนามบินทั้งสองแห่งอยู่ในพื้นที่ทั้งหมด ส่วนเซนได นีงาตะ นากาโนะ และเกียวโตอยู่นอกพื้นที่",
  },
  { dir: "ตะวันตกเฉียงเหนือ", line: "ชินคันเซ็นสายโจเอ็ตสึ", edge: "GALA Yuzawa (เปิดเฉพาะฤดูหนาวและฤดูใบไม้ผลิ), เอจิโกะยูซาวะ", trips: "ทริปสกีที่ GALA Yuzawa และ Jōmō-Kōgen ที่อยู่ระหว่างทาง" },
  { dir: "ตะวันตก", line: "ชินคันเซ็นสายโฮคุริกุ", edge: "Sakudaira (และ Komoro บนสาย JR Koumi)", trips: "คารุอิซาวะ ก่อนถึงสถานีสุดท้าย 1 สถานี" },
  { dir: "ตะวันตก (กุนมะ)", line: "สาย JR Agatsuma", edge: "Ōmae", trips: "ออนเซ็นคุซัตสึผ่าน Naganohara-Kusatsuguchi ช่วงรถบัสสุดท้ายใช้พาสไม่ได้" },
  { dir: "ตะวันตก (ภูเขาไฟฟูจิ)", line: "สาย Chuo + Fujikyu Railway", edge: "Kobuchizawa (สาย Chuo), คาวากุจิโกะ (Fujikyu)", trips: "คาวากุจิโกะและวิวภูเขาไฟฟูจิ, Kofu" },
  { dir: "เหนือ", line: "ชินคันเซ็นสายโทโฮคุ + สาย Tohoku", edge: "Nasushiobara (ชินคันเซ็น), Kuroiso (รถไฟธรรมดา)", trips: "Nasu Kogen, Utsunomiya" },
  { dir: "เหนือ (นิกโก้)", line: "สาย JR Nikko และรถด่วนพิเศษที่วิ่งตรง JR–Tobu", edge: "นิกโก้ (JR), โทบุนิกโก้และ Kinugawa-Onsen (Tobu)", trips: "ศาลเจ้านิกโก้โทโชกู, ออนเซ็นคินุงาวะ" },
  { dir: "ตะวันออกเฉียงเหนือ", line: "สาย Joban + สาย Suigun", edge: "Ōtsukō (สาย Joban), Hitachi-Daigo (สาย Suigun)", trips: "มิโตะ, Hitachi" },
  { dir: "ใต้", line: "สาย Tokaido / Ito + Izu Kyuko", edge: "Izukyū-Shimoda", trips: "โยโกฮาม่า, Atami, Itō, ชายฝั่งอิซุ" },
  { dir: "สนามบิน", line: "N'EX (JR) และ Tokyo Monorail", edge: "สนามบินนาริตะ, สนามบินฮาเนดะ", trips: "ใช้พาสในวันเดินทางมาถึงหรือวันเดินทางกลับได้" },
];

/** รถไฟและบริการที่ใช้พาสไม่ได้ จากหน้าพาสและเงื่อนไขของ JR East ตรวจสอบ 15 ธันวาคม 2026 */
const notCoveredRows = [
  {
    service: "สรุป",
    status: "✗ จ่ายแยก",
    note: "ชินคันเซ็นสายโทไกโด, Hayabusa และ Komachi, รถบัส JR, รถไฟใต้ดิน, รถบัสในเมือง, รถไฟเอกชนที่ไม่ใช่บริษัทพันธมิตร และทุกช่วงที่เลยสถานีสุดท้ายในตารางด้านบน",
  },
  { service: "ชินคันเซ็นสายโทไกโด (โตเกียว–นาโกย่า–เกียวโต–โอซาก้า)", status: "✗ ใช้ไม่ได้", note: "ให้บริการโดยบริษัทอื่น (JR Central) จึงใช้พาสของ JR East ใบใดก็ไม่ได้" },
  { service: "Hayabusa และ Komachi (ชินคันเซ็นสายโทโฮคุ)", status: "✗ จ่ายค่ารถด่วนพิเศษเพิ่ม", note: "ไม่รวมอยู่ในเงื่อนไขการใช้ ให้นั่ง Yamabiko หรือ Nasuno ไป Nasushiobara แทน" },
  { service: "Green Car, GranClass", status: "✗ มีค่าใช้จ่ายเพิ่ม", note: "พาสนี้สำหรับตู้โดยสารชั้นปกติ และใช้กับ GranClass ไม่ได้" },
  { service: "รถบัส JR", status: "✗ ใช้ไม่ได้", note: "ระบุไว้ในเงื่อนไขการใช้ ซึ่งมีผลกับช่วงสุดท้ายไปออนเซ็นคุซัตสึ" },
  { service: "รถด่วนพิเศษที่ต้นทางหรือปลายทางเป็นสถานีของ Tobu (เช่น จากอาซากุสะ)", status: "✗ ใช้ไม่ได้", note: "ใช้ได้เฉพาะขบวนที่วิ่งตรงจากสาย JR เข้าสาย Tobu และสถานีต้นทางหรือปลายทางต้องเป็นสถานี JR" },
  { service: "ที่นั่งแบบระบุที่นั่งบน Fujisan Express, Fujisan View Express, Fuji Tozan Densha", status: "✗ มีค่าที่นั่งเพิ่ม", note: "ตัวสาย Fujikyu ใช้พาสได้ แต่ค่าที่นั่งของขบวนเหล่านี้ต้องจ่ายแยก" },
  { service: "Tokyo Metro, Toei Subway, รถบัสในเมือง", status: "✗ ใช้ไม่ได้", note: "เตรียมบัตร IC ไว้สำหรับเดินทางในเมือง" },
  { service: "Odakyu (ฮาโกเน่), Keio, Keisei (Skyliner), Seibu", status: "✗ ใช้ไม่ได้", note: "สายที่ไม่ใช่ JR ที่ใช้พาสได้มีเพียง Fujikyu, Izu Kyuko, Tokyo Monorail, Rinkai, Joshin Dentetsu, New Shuttle และช่วงวิ่งตรง JR–Tobu" },
];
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
const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const NIKKO_HERITAGE_URL = klookFor(nikkoWorldHeritageDayTour.url, LOCALE);
const KARUIZAWA_TOUR_URL = klookFor(karuizawaShinjukuDayTour.url, LOCALE);
const KAWAGUCHIKO_HOTELS_URL = klookFor(fujikawaguchikoHotels.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const h3Style = { fontSize: "1.15rem", marginTop: "1.5rem" } as const;

/** ตารางเส้นทาง: ปลายทาง สายรถไฟ และค่าโดยสารไปกลับเมื่อซื้อตั๋วแยกทีละช่วง */
const destinationRows = [
  {
    dest: "สรุป",
    line: "เที่ยวแบบไปเช้าเย็นกลับ 2 แห่งจาก 4 แห่ง ได้แก่ คาวากุจิโกะ คารุอิซาวะ นิกโก้ เอจิโกะยูซาวะ / GALA Yuzawa",
    rt: "¥20,260 ขึ้นไป",
    vs: "+¥4,260 ขึ้นไป — ✓ ซื้อพาส",
    note: "ทริป 2 แห่งที่มีค่าเดินทางรวมถูกที่สุดจากค่าโดยสารอย่างเป็นทางการ คือ คาวากุจิโกะ ¥8,400 + คารุอิซาวะ ¥11,860 สูงกว่าพาส 3 วัน ¥16,000 อยู่ ¥4,260 ส่วนค่าเดินทางไปกลับเพียงแห่งเดียวยังไม่ถึง ¥16,000 แม้แต่ GALA Yuzawa ซึ่งมีค่าเดินทางสูงที่สุดก็อยู่ที่ ¥14,260",
  },
  {
    dest: "คาวากุจิโกะ (ภูเขาไฟฟูจิ)",
    line: "Fuji Excursion ชินจูกุ ⇄ คาวากุจิโกะ ใช้พาสได้ทั้งช่วงที่วิ่งบนสาย JR และสาย Fujikyu",
    rt: "¥8,400",
    vs: "−¥7,600 — ซื้อตั๋วแยก",
    note: "ตามค่าโดยสารของ Fujikyu เที่ยวละ ¥4,200 (¥2,580 + ¥1,620) เร็วที่สุด 1 ชม. 53 นาที ไม่มีตู้โดยสารแบบไม่ระบุที่นั่ง จึงต้องจองที่นั่งก่อน",
  },
  {
    dest: "คารุอิซาวะ",
    line: "ชินคันเซ็นสายโฮคุริกุ โตเกียว ⇄ คารุอิซาวะ",
    rt: "¥11,860",
    vs: "−¥4,140 — ซื้อตั๋วแยก",
    note: "เที่ยวละ ¥5,930: ค่าโดยสาร ¥2,750 + ค่าธรรมเนียมรถด่วนพิเศษ ¥3,180 แบบระบุที่นั่ง ช่วงปกติ",
  },
  {
    dest: "นิกโก้",
    line: "รถด่วนพิเศษที่วิ่งตรงระหว่างสาย JR และ Tobu (Nikko, Kinugawa, SPACIA Kinugawa) JR ชินจูกุ ⇄ โทบุนิกโก้",
    rt: "ไม่มีราคาประกาศ",
    vs: `อยู่ในตัวอย่าง ${MODEL_ROUTE} ของ JR East`,
    note: "ใช้ได้เฉพาะขบวนที่วิ่งตรงจากสาย JR เข้าสาย Tobu เท่านั้น รถด่วนพิเศษ Tobu จากอาซากุสะใช้พาสไม่ได้ เนื่องจากไม่สามารถตรวจสอบค่าโดยสารเที่ยวเดียวจากแหล่งข้อมูลอย่างเป็นทางการได้ จึงแสดงค่าเดินทางไปนิกโก้เฉพาะในตัวอย่างการคำนวณของ JR East สำหรับทริป GALA Yuzawa + นิกโก้",
  },
  {
    dest: "เอจิโกะยูซาวะ",
    line: "ชินคันเซ็นสายโจเอ็ตสึ โตเกียว ⇄ เอจิโกะยูซาวะ",
    rt: "¥13,400",
    vs: "−¥2,600 — ซื้อตั๋วแยก",
    note: "เที่ยวละ ¥6,700: ¥3,520 + ¥3,180 สถานีนี้เปิดให้บริการตลอดทั้งปี และอยู่ก่อนสถานี GALA หนึ่งสถานี",
  },
  {
    dest: "GALA Yuzawa (สกี)",
    line: "ชินคันเซ็นสายโจเอ็ตสึ โตเกียว ⇄ GALA Yuzawa",
    rt: "¥14,260",
    vs: "−¥1,740 — ซื้อตั๋วแยก",
    note: "เที่ยวละ ¥7,130: ¥3,850 + ¥3,280 สถานี GALA Yuzawa เปิดให้บริการเฉพาะฤดูหนาวและฤดูใบไม้ผลิ",
  },
  {
    dest: "2 ทริป: คาวากุจิโกะ + คารุอิซาวะ",
    line: "Fuji Excursion ไปกลับ + ชินคันเซ็นสายโฮคุริกุ ไปกลับ",
    rt: "¥20,260",
    vs: "+¥4,260 — ซื้อพาส",
    note: "ทริป 2 แห่งที่มีค่าเดินทางรวมถูกที่สุดที่เกิน ¥16,000",
  },
  {
    dest: "2 ทริป: คาวากุจิโกะ + GALA Yuzawa",
    line: "Fuji Excursion ไปกลับ + ชินคันเซ็นสายโจเอ็ตสึ ไปกลับ (ฤดูหนาว)",
    rt: "¥22,660",
    vs: "+¥6,660 — ซื้อพาส",
    note: "เที่ยวฟูจิ 1 วัน และเล่นสกี 1 วัน ภายใน 3 วันเดียวกัน",
  },
  {
    dest: "2 ทริป: GALA Yuzawa + นิกโก้",
    line: "ตัวอย่างการคำนวณของ JR East เอง แบบระบุที่นั่ง",
    rt: `ประมาณ ${MODEL_ROUTE}`,
    vs: "ประมาณ +¥5,500 — ซื้อพาส",
    note: "เป็นการเปรียบเทียบที่ JR East เผยแพร่เองสำหรับพาสนี้",
  },
  {
    dest: "สนามบินนาริตะ",
    line: "N'EX สนามบินนาริตะ ⇄ โตเกียว",
    rt: "¥5,200",
    vs: "−¥10,800 — ซื้อตั๋ว N'EX ไปกลับ",
    note: "ราคาตั๋ว N'EX ไปกลับ หากซื้อตั๋วเที่ยวเดียว 2 ใบ ค่าโดยสารไปสถานีโตเกียวจะอยู่ที่เที่ยวละ ¥3,140",
  },
  {
    dest: "สนามบินฮาเนดะ",
    line: "Tokyo Monorail ฮาเนดะ ⇄ ฮามามัตสึโจ",
    rt: "¥1,040",
    vs: "−¥14,960",
    note: `เที่ยวละ ¥520 ใช้เวลา 13 นาที (ตรวจสอบข้อมูลจาก Tokyo Monorail เมื่อ ${MONORAIL_CHECKED})`,
  },
];

/** ตาราง 1: ราคาและผู้มีสิทธิ์ซื้อ ข้อมูลจาก JR East */
const priceRows = [
  {
    item: "ผู้ใหญ่ (12 ปีขึ้นไป)",
    value: ADULT,
    note: `ปรับขึ้นจาก ¥15,000 เมื่อ 14 มีนาคม 2026 หน้าเว็บที่ยังระบุราคา ¥15,000 ใช้ข้อมูลราคาเดิม ตรวจสอบเมื่อ ${PRICE_CHECKED}`,
  },
  {
    item: "เด็ก (6–11 ปี)",
    value: CHILD,
    note: "ปรับขึ้นจาก ¥7,500 ในวันเดียวกัน เท่ากับครึ่งหนึ่งของราคาผู้ใหญ่พอดี",
  },
  {
    item: "เด็ก (0–5 ปี)",
    value: "ไม่ต้องซื้อพาส",
    note: "หน้าจองของ Klook ระบุว่าเด็กอายุต่ำกว่า 6 ปีเดินทางฟรีถ้าไม่ใช้ที่นั่งแยก แต่ถ้าใช้ที่นั่งแยกต้องซื้อพาสเด็ก",
  },
  {
    item: "ระยะเวลาใช้งาน",
    value: "3 วันติดต่อกัน",
    note: "3 วันติดต่อกันนับจากวันที่เลือกเป็นวันเริ่มใช้งาน และใช้ได้ตาม 3 วันที่ระบุไว้บนพาส หากไม่ได้ใช้พาสในวันใดวันหนึ่งระหว่างช่วงนั้น วันนั้นก็ยังถูกนับเป็นวันใช้งาน",
  },
  {
    item: "ผู้มีสิทธิ์ซื้อ",
    value: "ผู้ถือหนังสือเดินทางต่างประเทศ",
    note: "JR East ระบุว่าพาสนี้ใช้ได้เฉพาะนักเดินทางที่ถือหนังสือเดินทางต่างประเทศ และไม่ได้กำหนดให้มีสถานะผู้พำนักระยะสั้น (Temporary Visitor) แบบเงื่อนไขของ JAPAN RAIL PASS ทั่วประเทศ",
  },
  {
    item: "สิ่งที่ต้องแสดง",
    value: "หนังสือเดินทางฉบับจริง",
    note: "ต้องใช้ทั้งตอนซื้อและตอนรับพาส JR East ระบุว่าใช้สำเนาไม่ได้ และหนังสือเดินทางต้องยังไม่หมดอายุตลอดระยะเวลาที่ใช้พาส",
  },
];

/** ตาราง 2: ใช้พาสกับอะไรได้และไม่ได้ ข้อมูลจาก JR East */
const coverageRows = [
  {
    service: "สรุป",
    allowed: "JR East + รถไฟของบริษัทพันธมิตร",
    note: "รถไฟ JR East ภายในพื้นที่ในแผนที่ รวมชินคันเซ็น และ Fujikyu, Izu Kyuko, Tokyo Monorail, Rinkai Line, Joshin Dentetsu, New Shuttle และรถด่วนพิเศษที่วิ่งตรงระหว่างสาย JR และ Tobu ไปนิกโก้ สิ่งที่ใช้ไม่ได้อยู่ในตารางถัดไป",
  },
  {
    service: "สาย JR East ภายในพื้นที่ที่กำหนด",
    allowed: "✓ แบบระบุที่นั่งและไม่ระบุที่นั่ง",
    note: "ใช้กับรถไฟธรรมดา รถเร็ว รถด่วน และรถด่วนพิเศษ รวมชินคันเซ็น ในตู้โดยสารชั้นปกติได้ ที่นั่งแบบระบุที่นั่งไม่มีค่าใช้จ่ายเพิ่ม ขบวน Tsubasa, Nikko, Kinugawa และ SPACIA Kinugawa เป็นที่นั่งแบบระบุที่นั่งทั้งหมด จึงต้องรับตั๋วระบุที่นั่งก่อน",
  },
  {
    service: "ชินคันเซ็นไป GALA Yuzawa, Sakudaira และ Nasushiobara",
    allowed: "✓ ใช้ได้",
    note: "ชินคันเซ็นสายโจเอ็ตสึถึง GALA Yuzawa สายโฮคุริกุถึง Sakudaira (ผ่านคารุอิซาวะ) และสายโทโฮคุถึง Nasushiobara ยกเว้น Hayabusa และ Komachi สถานี GALA Yuzawa เปิดให้บริการเฉพาะฤดูหนาวและฤดูใบไม้ผลิ",
  },
  {
    service: "Fujikyu Railway ทุกสาย รวมคาวากุจิโกะ",
    allowed: "✓ ใช้ได้",
    note: "ใช้พาสกับ Fujikyu Railway ได้ทุกสาย จึงนั่ง Fuji Excursion ชินจูกุ–คาวากุจิโกะด้วยพาสได้",
  },
  {
    service: "Izu Kyuko, Tokyo Monorail, Rinkai Line, Joshin Dentetsu",
    allowed: "✓ ใช้ได้",
    note: "ใช้ได้ทุกสายของแต่ละบริษัท รวมถึง New Shuttle ระหว่างสถานีโอมิยะกับสถานีพิพิธภัณฑ์รถไฟ (Railway Museum) พาสใช้เดินทางไปสนามบินฮาเนดะได้ก็เพราะ Tokyo Monorail",
  },
  {
    service: "รถด่วนพิเศษที่วิ่งตรงระหว่างสาย JR และ Tobu ไปโทบุนิกโก้",
    allowed: "✓ จองที่นั่งแบบระบุที่นั่งได้ฟรี",
    note: "ขบวน Nikko, Kinugawa และ SPACIA Kinugawa ที่วิ่งตรงระหว่างสาย JR และ Tobu ในช่วง Kurihashi–Shimo-Imaichi ใช้พาสได้เฉพาะกับขบวนที่วิ่งตรงเหล่านี้ ส่วนจากสถานี Shimo-Imaichi ใช้พาสนั่งรถไฟธรรมดาและรถเร็วของ Tobu ไปสถานีโทบุนิกโก้และ Kinugawa-Onsen ได้ด้วย",
  },
];

/** ตาราง 3: การคำนวณจุดคุ้ม ใช้เฉพาะค่าโดยสารที่ผู้ให้บริการประกาศ */
const fareRows = [
  {
    journey: "สรุป",
    fare: "ค่าเดินทางไกล 2 ทริปที่ถูกที่สุดรวม ¥13,600",
    source: "ผลรวมค่าโดยสารจากรายการด้านล่าง",
    note: "N'EX ไปกลับ + Fuji Excursion ไปกลับ 1 ครั้ง ยังต่ำกว่าราคาพาสอยู่ ¥2,400 หากเปลี่ยนการเดินทางด้วย N'EX เป็นทริปไปกลับคารุอิซาวะหรือ GALA Yuzawa จะเกิน ¥16,000",
  },
  {
    journey: "สนามบินนาริตะ ⇄ สถานีโตเกียว ตั๋ว N'EX ไปกลับ",
    fare: "ผู้ใหญ่ ¥5,200 เด็ก ¥2,600",
    source: `ตรวจสอบข้อมูลจาก JR East เมื่อ ${PRICE_CHECKED}`,
    note: "ใช้ได้ภายใน 14 วัน ขาไป 1 ครั้งและขากลับ 1 ครั้ง ที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติ หากซื้อตั๋วเที่ยวเดียว 2 ใบสำหรับไปกลับชินจูกุ จะรวมเป็น ¥6,660",
  },
  {
    journey: "สนามบินนาริตะ → โตเกียว N'EX เที่ยวเดียว",
    fare: "¥3,140",
    source: `ตรวจสอบข้อมูลจาก JR East เมื่อ ${CHECKED}`,
    note: "ไปชินางาวะ ชิบุยะ หรือชินจูกุ ¥3,330 ที่นั่งชั้นปกติของ N'EX เป็นแบบระบุที่นั่งทุกที่นั่ง",
  },
  {
    journey: "ชินจูกุ ⇄ คาวากุจิโกะ Fuji Excursion",
    fare: "เที่ยวละ ¥4,200 ไปกลับ ¥8,400",
    source: `ตรวจสอบข้อมูลจาก Fujikyu Railway เมื่อ ${PRICE_CHECKED}`,
    note: "ค่าโดยสาร ¥2,580 + ตั๋วรถด่วนพิเศษ ¥1,620 เร็วที่สุด 1 ชม. 53 นาที วิ่งวันละ 4 เที่ยวไปกลับ และไม่มีตู้โดยสารแบบไม่ระบุที่นั่ง",
  },
  {
    journey: "สนามบินฮาเนดะ ⇄ ฮามามัตสึโจ Tokyo Monorail",
    fare: "เที่ยวละ ผู้ใหญ่ ¥520 เด็ก ¥260",
    source: `ตรวจสอบข้อมูลจาก Tokyo Monorail เมื่อ ${MONORAIL_CHECKED}`,
    note: "ใช้เวลา 13 นาที มีรถออกประมาณทุก 5 นาที แม้ค่าโดยสารจะไม่สูง แต่ใช้พาสได้ และการเที่ยวโตเกียวส่วนใหญ่ต้องนั่ง 2 รอบ",
  },
  {
    journey: "ตัวอย่างของ JR East: โตเกียว → GALA Yuzawa → โอมิยะ → โทบุนิกโก้ → ชินจูกุ แบบระบุที่นั่ง",
    fare: `ประมาณ ${MODEL_ROUTE}`,
    source: `ตรวจสอบข้อมูลจาก JR East เมื่อ ${PRICE_CHECKED}`,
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
      "สาย JR East รอบโตเกียวและพื้นที่คันโต รวม Fujikyu, Izu Kyuko, Tokyo Monorail, Rinkai, Joshin Dentetsu ทุกสาย และรถด่วนพิเศษที่วิ่งตรงระหว่างสาย JR และ Tobu ใช้กับชินคันเซ็นสายโทไกโดไม่ได้",
    pick: "พักในโตเกียวและเที่ยวแบบไปเช้าเย็นกลับ 2–3 แห่ง เช่น คาวากุจิโกะ นิกโก้ คารุอิซาวะ อิซุ GALA Yuzawa",
  },
  {
    pass: "JR EAST PASS",
    price: "5 วัน ¥35,000, 10 วัน ¥50,000 (เด็กครึ่งราคา)",
    valid: "5 หรือ 10 วันติดต่อกัน",
    covers:
      "รถไฟทุกสายของ JR East ไม่จำกัดเฉพาะภูมิภาคคันโต รวม Tokyo Monorail, Aoimori Railway, IGR Iwate Galaxy Railway, Sendai Airport Transit, Sanriku Railway และ Hokuetsu Express",
    pick: "เมื่อวางแผนเดินทางไปเซนได อาโอโมริ นีงาตะ หรือนากาโนะ ราคาสูงกว่า 2 เท่า แต่พื้นที่ใช้งานกว้างกว่ามาก",
  },
  {
    pass: "JR EAST PASS (พื้นที่นากาโนะ นีงาตะ)",
    price: "เลิกขายแล้ว",
    valid: "—",
    covers:
      "เลิกขายแล้ว JR East หยุดขายทั้งพาสพื้นที่นากาโนะ/นีงาตะ และพื้นที่โทโฮคุเมื่อ 13 มีนาคม 2026 และแทนที่ด้วย JR EAST PASS ใบเดียวด้านบน",
    pick: "ซื้อไม่ได้แล้ว หากเว็บไซต์ใดยังแนะนำพาสนี้สำหรับการเดินทางปี 2026 แสดงว่าเป็นข้อมูลเก่า",
  },
  {
    pass: "JAPAN RAIL PASS (ทั่วประเทศ)",
    price: "ซื้อออนไลน์ ¥50,000 ซื้อผ่านตัวแทนต่างประเทศ ¥53,000 (7 วัน ตู้โดยสารชั้นปกติ)",
    valid: "7, 14 หรือ 21 วันติดต่อกัน",
    covers:
      "สาย JR ทั่วประเทศ รวมชินคันเซ็นสายโทไกโดที่พาสของ JR East ใช้ไม่ได้ แต่หากนั่งขบวน Nozomi และ Mizuho ต้องจ่ายเพิ่ม",
    pick: "เหมาะเฉพาะเมื่อเดินทางออกนอกภูมิภาคตะวันออกของญี่ปุ่น หากเที่ยวรอบโตเกียวเพียง 3 วัน ราคาจะแพงกว่า 3 เท่า",
  },
];

/** กรณีที่พาสคุ้มและไม่คุ้ม */
const worthRows = [
  {
    plan: "3 วันที่มีวันเที่ยวคาวากุจิโกะ ทริปไปกลับอีก 1 วัน และเดินทางไปสนามบินนาริตะ",
    verdict: "✓ ซื้อ",
    why: "N'EX ไปกลับ ¥5,200 และ Fuji Excursion ไปกลับ ¥8,400 รวมเป็น ¥13,600 จาก 2 ทริป เทียบกับราคาพาส ¥16,000 โดยยังไม่รวมค่าโดยสารสาย Yamanote เลย เพิ่มทริปอีก 1 วันก็เริ่มคุ้ม",
  },
  {
    plan: "เล่นสกีที่ GALA Yuzawa 1 วัน + นิกโก้ 1 วัน",
    verdict: "✓ ซื้อ",
    why: `ตัวอย่างการคำนวณของ JR East คือคู่นี้พอดี แบบระบุที่นั่งประมาณ ${MODEL_ROUTE} เทียบกับพาส ${ADULT}`,
  },
  {
    plan: "ถือหนังสือเดินทางญี่ปุ่น",
    verdict: "✗ ไม่มีสิทธิ์",
    why: "JR East ขายให้เฉพาะผู้ถือหนังสือเดินทางต่างประเทศ และต้องแสดงฉบับจริงทั้งตอนซื้อและตอนรับพาส",
  },
];

/** ขั้นที่ 2: รวมการเดินทางใน 3 วันแล้วเทียบกับพาส ¥16,000 */
const breakEvenRows = [
  {
    combo: "สรุป: ไปเช้าเย็นกลับ 2 ทริป (คาวากุจิโกะ คารุอิซาวะ เอจิโกะยูซาวะ GALA Yuzawa)",
    total: "¥20,260 ขึ้นไป",
    diff: "+¥4,260 ขึ้นไป",
    verdict: "✓ ซื้อพาส ค่าเดินทางไปกลับเพียงทริปเดียวยังไม่ถึง ¥16,000",
  },
  { combo: "Fuji Excursion ไปกลับคาวากุจิโกะ 1 ครั้ง", total: "¥8,400", diff: "−¥7,600", verdict: "✗ ซื้อตั๋วแยก" },
  { combo: "N'EX ไปกลับอย่างเดียว (นาริตะ ⇄ โตเกียว)", total: "¥5,200", diff: "−¥10,800", verdict: "✗ ซื้อตั๋ว N'EX ไปกลับ" },
  {
    combo: "N'EX ไปกลับ + Fuji Excursion ไปกลับ",
    total: "¥13,600",
    diff: "−¥2,400",
    verdict: "เกือบคุ้ม หากเพิ่มการเดินทางไกลอีก 1 ครั้งภายในช่วง 3 วันเดียวกัน ก็เริ่มคุ้ม",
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
    sum: "แค่ค่าเดินทางไปกลับ 2 ทริปที่ตรวจสอบราคาได้ก็เริ่มที่ ¥20,260 สูงกว่าราคาพาส ¥16,000 อยู่ ¥4,260",
  },
  {
    pattern: "คารุอิซาวะ ฟูจิ และวันเดินทางกลับ",
    day1: "ชินคันเซ็นสายโฮคุริกุไปกลับคารุอิซาวะ (¥11,860)",
    day2: "Fuji Excursion ไปกลับคาวากุจิโกะ (¥8,400)",
    day3: "นั่ง N'EX จากโตเกียวไปสนามบินนาริตะ (¥3,140) แล้วบินกลับ",
    sum: "ซื้อแยก ¥23,400 ใช้พาสประหยัด ¥7,400",
  },
  {
    pattern: "ฟูจิ นิกโก้ และสนามบิน",
    day1: "ถึงนาริตะ นั่ง N'EX เข้าโตเกียว (¥3,140)",
    day2: "Fuji Excursion ไปกลับคาวากุจิโกะ (¥8,400)",
    day3: "รถด่วนพิเศษ Nikko ไปกลับโทบุนิกโก้",
    sum: "ค่าโดยสารที่ตรวจสอบได้รวม ¥11,540 ค่าเดินทางไปกลับนิกโก้ต้องเกิน ¥4,460 จึงจะคุ้มกับราคาพาส",
  },
  {
    pattern: "หิมะและศาลเจ้า (ฤดูหนาวถึงฤดูใบไม้ผลิ)",
    day1: "ชินคันเซ็นสายโจเอ็ตสึไปเล่นสกีที่ GALA Yuzawa",
    day2: "รถด่วนพิเศษ Nikko ไปกลับโทบุนิกโก้",
    day3: "Fuji Excursion ไปกลับคาวากุจิโกะ (¥8,400)",
    sum: `เมื่อรวมกับค่าเดินทาง ${MODEL_ROUTE} ในตัวอย่าง GALA–นิกโก้ ของ JR East จะรวมประมาณ ¥29,900 ประหยัดได้ประมาณ ¥13,900`,
  },
  {
    pattern: "เล่นสกี 1 วัน เที่ยวโตเกียว 2 วัน",
    day1: "ชินคันเซ็นสายโจเอ็ตสึไปกลับ GALA Yuzawa (¥14,260)",
    day2: "เที่ยวโตเกียวด้วยรถไฟใต้ดิน",
    day3: "เที่ยวโตเกียวด้วยรถไฟใต้ดิน",
    sum: "ค่าเดินทาง ¥14,260 ต่ำกว่าราคาพาส ¥1,740 จึงควรซื้อตั๋วชินคันเซ็นแยก",
  },
];

/** ฤดูหนาว: ไปเล่นสกีด้วยพาส */
const skiRows = [
  { plan: "สรุป: GALA Yuzawa 1 วัน + คารุอิซาวะ 1 วัน", train: "¥26,120", vs: "✓ +¥10,120 ซื้อพาส", lift: "จ่ายแยกที่สกีรีสอร์ตแต่ละแห่ง" },
  { plan: "เล่นสกีที่ GALA Yuzawa 1 วันอย่างเดียว", train: "¥14,260", vs: "✗ −¥1,740 ซื้อตั๋วชินคันเซ็นแยก", lift: "GALA ¥8,000 (ออนไลน์ ¥7,000)" },
  {
    plan: "เล่นสกีที่ Karuizawa Prince 1 วันอย่างเดียว",
    train: "¥11,860",
    vs: "✗ −¥4,140 ซื้อตั๋วชินคันเซ็นแยก",
    lift: "¥10,000 ตั้งแต่ 19 ธ.ค. 2026 (¥8,000 จนถึง 18 ธ.ค.) ซื้อออนไลน์ถูกกว่า ¥500",
  },
  { plan: "เล่นสกีที่ GALA Yuzawa 1 วัน + เที่ยวคาวากุจิโกะ 1 วัน", train: "¥22,660", vs: "✓ +¥6,660 ซื้อพาส", lift: "GALA ¥8,000 (ออนไลน์ ¥7,000)" },
  { plan: "เล่นสกีที่ Karuizawa Prince 1 วัน + เที่ยวคาวากุจิโกะ 1 วัน", train: "¥20,260", vs: "✓ +¥4,260 ซื้อพาส", lift: "Karuizawa Prince ช่วงไฮซีซัน ¥10,000" },
];

/** แผนสำรอง: ทริปที่พาสไม่คุ้มค่า และควรซื้ออะไรแทน */
const planBRows = [
  {
    trip: "เที่ยวคาวากุจิโกะ 1 วันอย่างเดียว",
    instead: "ตั๋ว Fuji Excursion เที่ยวละ ¥4,200",
    why: `ไปกลับ ¥8,400 เทียบกับพาส ${ADULT} ตรวจสอบข้อมูลจาก Fujikyu เมื่อ ${PRICE_CHECKED} ถ้าตั้งใจไปชมวิว ทัวร์รถบัสก็เป็นอีกทางเลือก`,
  },
  {
    trip: "การเดินทางไกลมีเพียงการไปกลับสนามบิน",
    instead: "ตั๋ว N'EX ไปกลับ ¥5,200",
    why: `ขาไป 1 ครั้งและขากลับ 1 ครั้งภายใน 14 วัน รวมค่าที่นั่งแบบระบุที่นั่งแล้ว ตรวจสอบข้อมูลจาก JR East เมื่อ ${PRICE_CHECKED}`,
  },
  {
    trip: "ทริปไปเช้าเย็นกลับมีแค่นิกโก้",
    instead: "NIKKO PASS ALL AREA ของ Tobu ผู้ใหญ่ ¥8,000",
    why: `พาสของ Tobu สำหรับการเดินทางจากอาซากุสะ ใช้ได้ 4 วัน รวมอาซากุสะ–Shimo-Imaichi ไปกลับ 1 ครั้ง สาย Tobu และรถบัสในนิกโก้ ส่วนค่าที่นั่งบนรถด่วนพิเศษต้องจ่ายเพิ่ม ตรวจสอบข้อมูลจาก Tobu เมื่อ ${TOBU_CHECKED}`,
  },
  {
    trip: "ส่วนใหญ่อยู่ในตัวเมืองโตเกียว",
    instead: "บัตร IC หรือ Tokyo Subway Ticket",
    why: "พาสนี้ใช้กับ Tokyo Metro, Toei และรถบัสในเมืองไม่ได้ จึงไม่ช่วยประหยัดค่าเดินทางในวันที่เที่ยวชิบุยะ อาซากุสะ หรือกินซ่า",
  },
  {
    trip: "มีแผนเดินทางไปเกียวโตหรือโอซาก้า",
    instead: "ตั๋วชินคันเซ็นสายโทไกโดแยก หรือ JR Pass ทั่วประเทศ",
    why: "ชินคันเซ็นสายโทไกโดใช้พาสของ JR East ไม่ได้ และพื้นที่ที่ใช้พาสได้ไปไม่ถึงภูมิภาคคันไซ",
  },
  {
    trip: "วันเที่ยวแบบไปเช้าเย็นกลับไม่ต่อเนื่องกัน",
    instead: "ซื้อตั๋วแยกทีละช่วงสำหรับแต่ละทริป",
    why: "ต้องใช้ 3 วันติดต่อกันตามวันที่ระบุไว้บนพาส หากไม่ได้ใช้พาสในวันใดวันหนึ่งระหว่างช่วงนั้น วันนั้นก็ยังถูกนับเป็นวันใช้งาน",
  },
];

const buySteps = [
  {
    title: "ซื้อออนไลน์ก่อนเดินทาง จากเว็บไซต์ JR East หรือช่องทางซื้ออื่น",
    desc: `JR East ขายพาสผ่านเว็บไซต์ JR-EAST Train Reservation ของตัวเอง ส่วนการซื้อผ่านช่องทางอื่นอย่าง Klook จะได้รับเป็นใบยืนยันการจอง ไม่ว่าจะซื้อช่องทางใด คุณต้องไปรับพาสที่ญี่ปุ่น ไม่มีการจัดส่งพาสทางไปรษณีย์ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "รับพาสที่ญี่ปุ่นโดยแสดงหนังสือเดินทาง",
    desc: "JR East ระบุ 2 วิธี คือเครื่องขายตั๋วแบบระบุที่นั่งที่มีเครื่องอ่านหนังสือเดินทาง (เตรียมเปิดหน้าหนังสือเดินทางที่มีชิป IC ไว้) หรือ JR EAST Travel Service Center ซึ่งเจ้าหน้าที่จะตรวจสิทธิ์และออกพาสให้ หน้าจองของ Klook ระบุจุดรับพาสที่สนามบินฮาเนดะและนาริตะ จึงควรตรวจสอบก่อนเดินทางถึงว่าใบยืนยันการจองของคุณใช้รับพาสที่เคาน์เตอร์ใดได้",
  },
  {
    title: "กำหนดวันใช้งาน 3 วันติดต่อกัน",
    desc: "ต้องใช้ 3 วันติดต่อกันตามวันที่ระบุไว้บนพาส หากช่วงที่พักในโตเกียวแบ่งเป็น 2 ช่วง คือก่อนและหลังไปเกียวโต พาสนี้ไม่เหมาะกับทริป การซื้อตั๋วไปกลับแยก 2 ทริปจะถูกกว่าพาสที่มีวันไม่ได้ใช้คั่นกลาง",
  },
  {
    title: "จองที่นั่งก่อนขึ้นรถไฟ จองบนรถไฟไม่ได้",
    desc: "ที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติรวมอยู่แล้วโดยไม่มีค่าใช้จ่ายเพิ่ม แต่ JR East กำหนดให้รับตั๋วระบุที่นั่งก่อนขึ้นรถไฟ ที่เครื่องขายตั๋วแบบระบุที่นั่ง สำนักงานขายตั๋ว JR (Midori-no-Madoguchi) หรือศูนย์บริการนักท่องเที่ยว (Travel Center) โดยเฉพาะชินคันเซ็น และ Fuji Excursion ซึ่งไม่มีตู้โดยสารแบบไม่ระบุที่นั่งเลย",
  },
  {
    title: "เตรียมค่าโดยสารรถไฟใต้ดินไว้ต่างหาก",
    desc: "พาสนี้ใช้กับ Tokyo Metro และ Toei ไม่ได้ เติมเงินบัตร IC ไว้สำหรับเดินทางในเมือง และดูคู่มือการเดินทางในโตเกียวเพื่อตรวจสอบว่าโรงแรมของคุณอยู่ใกล้รถไฟสายใดของระบบใด",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR Tokyo Wide Pass ปี 2026 ราคาเท่าไร",
    a: "ราคา ¥16,000 สำหรับผู้ใหญ่อายุ 12 ปีขึ้นไป และ ¥8,000 สำหรับเด็กอายุ 6–11 ปี ใช้ได้ 3 วันติดต่อกัน JR East เริ่มใช้ราคานี้ตั้งแต่ 14 มีนาคม 2026 โดยปรับขึ้นจาก ¥15,000 และ ¥7,500 ตามลำดับ หน้าเว็บที่ยังระบุ ¥15,000 สำหรับการเดินทางปี 2026 จึงเป็นข้อมูลเก่า เด็กอายุ 0–5 ปีไม่ต้องซื้อพาสถ้าไม่ใช้ที่นั่งแยก ตรวจสอบราคาอีกครั้งที่หน้าพาสของ JR East เมื่อ 15 ธันวาคม 2026",
  },
  {
    q: "JR Tokyo Wide Pass คุ้มไหม",
    a: "คุ้มถ้ามีทริปเดินทางไกลแบบไปเช้าเย็นกลับ 2 ทริปภายใน 3 วันติดต่อกัน ไม่คุ้มถ้ามีแค่ทริปเดียว ค่าโดยสารไปกลับจากโตเกียวตามข้อมูลของ JR East และ Fujikyu ได้แก่ คาวากุจิโกะด้วย Fuji Excursion ¥8,400 คารุอิซาวะ ¥11,860 เอจิโกะยูซาวะ ¥13,400 และ GALA Yuzawa ¥14,260 (ตั๋วชินคันเซ็นอิเล็กทรอนิกส์ แบบระบุที่นั่ง ช่วงปกติ) ทริป 2 แห่งที่มีค่าเดินทางรวมถูกที่สุดคือคาวากุจิโกะ + คารุอิซาวะ ¥20,260 มากกว่าพาส ¥16,000 อยู่ ¥4,260 ส่วนค่าเดินทางไปกลับเพียงทริปเดียวยังไม่ถึง ¥16,000 พาสใช้กับ Tokyo Metro, Toei Subway และรถบัสในเมืองไม่ได้ จึงไม่ช่วยประหยัดค่าเดินทางในวันที่เที่ยวในโตเกียว ตรวจสอบราคาพาสและค่าโดยสาร Fuji Excursion เมื่อ 6 ธันวาคม 2026 ค่าโดยสารชินคันเซ็นเมื่อ 28 พฤศจิกายน 2026",
  },
  {
    q: "แผนที่ JR Tokyo Wide Pass ครอบคลุมถึงไหน",
    a: "สาย JR East รอบโตเกียว และ Fujikyu, Izu Kyuko, Tokyo Monorail, Rinkai และ Joshin Dentetsu ทุกสาย สถานีสุดท้ายในแผนที่อย่างเป็นทางการของ JR East ได้แก่ GALA Yuzawa (ชินคันเซ็นสายโจเอ็ตสึ), Sakudaira ที่เลยคารุอิซาวะไป (ชินคันเซ็นสายโฮคุริกุ), Nasushiobara (ชินคันเซ็นสายโทโฮคุ), Ōmae (สาย Agatsuma), Kobuchizawa (สาย Chuo), คาวากุจิโกะ (Fujikyu), นิกโก้ โทบุนิกโก้ และ Kinugawa-Onsen, Ōtsukō (สาย Joban) และ Izukyū-Shimoda ใช้กับชินคันเซ็นสายโทไกโด, Hayabusa หรือ Komachi, รถบัส JR, รถไฟใต้ดิน และรถบัสในเมืองไม่ได้ ตรวจสอบจากหน้าพาส แผนที่ และเงื่อนไขของ JR East เมื่อ 15 ธันวาคม 2026",
  },
  {
    q: "JR Tokyo Wide Pass ใช้ไปสนามบินนาริตะหรือฮาเนดะได้ไหม",
    a: "ได้ทั้งสองแห่ง สนามบินนาริตะอยู่ในพื้นที่ด้วย N'EX (ที่นั่งแบบระบุที่นั่งไม่มีค่าใช้จ่ายเพิ่ม) และสนามบินฮาเนดะไปได้ด้วย Tokyo Monorail ซึ่งเป็นสายพันธมิตรของพาส ส่วน Keisei Skyliner ไปนาริตะเป็นรถไฟเอกชนจึงใช้พาสไม่ได้ หากซื้อแยก N'EX ไปกลับ ¥5,200 และโมโนเรลเที่ยวละ ¥520 การเดินทางไปสนามบินอย่างเดียวจึงไม่คุ้มพาส ¥16,000 ตรวจสอบพื้นที่จากแผนที่ของ JR East เมื่อ 15 ธันวาคม 2026",
  },
  {
    q: "JR Tokyo Wide Pass ใช้ไปคารุอิซาวะได้ไหม",
    a: "ได้ ชินคันเซ็นสายโฮคุริกุใช้พาสได้ถึง Sakudaira ซึ่งเลยคารุอิซาวะไป 1 สถานี และนั่งตู้ชั้นปกติแบบระบุที่นั่งได้โดยไม่มีค่าใช้จ่ายเพิ่ม ค่าโดยสารไปกลับโตเกียว–คารุอิซาวะด้วยตั๋วอิเล็กทรอนิกส์แยกคือ ¥11,860 (ช่วงปกติ) หากเพิ่มอีก 1 ทริป เช่น คาวากุจิโกะ ¥8,400 รวมเป็น ¥20,260 มากกว่าพาส ¥16,000 รถบัสจากคารุอิซาวะ เช่น ไปออนเซ็นคุซัตสึ ใช้พาสไม่ได้ ตรวจสอบพื้นที่เมื่อ 15 ธันวาคม 2026 ค่าโดยสารเมื่อ 28 พฤศจิกายน 2026",
  },
];

const dayTripTours = [
  withKlookLocale(jrTokyoWidePass, LOCALE, {
    title: "JR Tokyo Wide Pass (3 วันติดต่อกัน)",
    desc: "พาสพื้นที่คันโตของ JR East ที่ขายบน Klook หน้าจองระบุภูเขาไฟฟูจิ คารุอิซาวะ อิซุ และ GALA Yuzawa เป็นปลายทางที่ไปได้ และแลกที่ฮาเนดะหรือนาริตะด้วยหนังสือเดินทาง",
  }),
  withKlookLocale(kawaguchikoYamanakakoBusTour, LOCALE, {
    title: "ทัวร์รถบัสวันเดียวคาวากุจิโกะและยามานากะโกะ พร้อมออนเซ็น จากโตเกียว",
    desc: "ทัวร์รถบัสแบบกลุ่ม 9.5–11 ชั่วโมง ไปสวนอาราคุรายามะเซ็นเง็น และสวนโออิชิ พร้อมล่องเรือหรือแช่ออนเซ็นที่ยามานากะโกะ",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "เที่ยวคารุอิซาวะ 1 วันด้วยชินคันเซ็นจากโตเกียว",
    desc: "แบบเที่ยวเอง ชินคันเซ็นสายโฮคุริกุไปกลับ หน้าจองแนะนำ Prince Shopping Plaza, Kyu-Karuizawa Ginza, Karuizawa Taliesin และสระคุโมบะ",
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
            {[`ตรวจสอบราคาและแผนที่เมื่อ ${R02}`, "ค่าโดยสารอย่างเป็นทางการของ JR East", "คำนวณจุดที่เริ่มคุ้ม"].map((t) => (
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
              <strong>JR Tokyo Wide Pass</strong> ราคาผู้ใหญ่ <strong>{ADULT}</strong> (เด็กอายุ 6–11 ปี {CHILD}) ใช้รถไฟ JR East รอบโตเกียวรวมชินคันเซ็นได้ <strong>3 วันติดต่อกัน</strong> แผนที่อย่างเป็นทางการครอบคลุมถึง <strong>GALA Yuzawa</strong> บนชินคันเซ็นสายโจเอ็ตสึ <strong>Sakudaira</strong> (เลยคารุอิซาวะไป 1 สถานี) บนชินคันเซ็นสายโฮคุริกุ <strong>นิกโก้</strong>และ Kinugawa-Onsen <strong>คาวากุจิโกะ</strong>บนสาย Fujikyu และ <strong>Izukyū-Shimoda</strong> รวมถึงสนามบินนาริตะและฮาเนดะ (ตรวจสอบข้อมูลจาก JR East เมื่อ {R02}) ค่าเดินทางไปกลับเพียงทริปเดียวยังไม่คุ้มค่าพาส ทริปที่แพงที่สุดคือโตเกียว–GALA Yuzawa ก็ยังอยู่ที่ <strong>¥14,260</strong> แต่ 2 ทริปใดก็ได้คุ้ม: คาวากุจิโกะ (¥8,400) + คารุอิซาวะ (¥11,860) รวม <strong>¥20,260</strong> มากกว่าพาส ¥4,260
            </p>
            <p className={styles.verdictText}>
              พาสนี้ใช้กับชินคันเซ็นสายโทไกโด Tokyo Metro และรถบัสในเมืองไม่ได้ จำหน่ายเฉพาะผู้ถือหนังสือเดินทางต่างประเทศ โดยต้องแสดงหนังสือเดินทางเล่มดังกล่าวเมื่อรับพาสในญี่ปุ่น คู่มือนี้กล่าวถึงพาสสำหรับเดินทางในภูมิภาคคันโตเป็นเวลา 3 วัน หากต้องการเดินทางไกลไปยังโทโฮคุ นีงาตะ หรือนากาโนะ เป็นเวลา 5 หรือ 10 วัน{" "}
              <Link href="/th/guides/transport/jr-east-pass" style={textLink}>
                JR East Pass
              </Link>{" "}
              ราคา ¥35,000 สำหรับ 5 วันติดต่อกัน หรือ ¥50,000 สำหรับ 10 วัน (ตรวจสอบข้อมูลจาก JR East เมื่อ {EAST_PASS_CHECKED})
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
                ซื้อตั๋ว N&apos;EX แบบไปกลับแทน →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Map + fare vs pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เส้นทางและค่าโดยสาร</span>
          <h2 className={styles.sectionTitle}>ใช้ JR Tokyo Wide Pass เที่ยวแบบไปกลับที่ไหนบ้างจึงจะเริ่มคุ้ม</h2>
          <p className={styles.bodyText}>
            เลือกเที่ยว 2 แห่งจากคาวากุจิโกะ คารุอิซาวะ นิกโก้ และเอจิโกะยูซาวะ / GALA Yuzawa ภายในช่วง 3 วันเดียวกัน ทริป 2 แห่งที่มีค่าเดินทางรวมถูกที่สุด ได้แก่ คาวากุจิโกะ (¥8,400) และคารุอิซาวะ (¥11,860) หากซื้อตั๋วแยกสำหรับแต่ละทริป จะมีค่าใช้จ่ายรวม ¥20,260 เทียบกับพาส 3 วัน ราคา {ADULT} ค่าเดินทางไปกลับเพียงแห่งเดียวยังไม่ถึง {ADULT}
          </p>
          <p className={styles.bodyText}>
            พื้นที่ของพาสเริ่มจากโตเกียว ไปทางตะวันตกถึงคาวากุจิโกะ ทางเหนือถึงนิกโก้ ทางตะวันตกเฉียงเหนือถึงคารุอิซาวะและ GALA Yuzawa ทางใต้ถึงอิซุ และสนามบินทั้งสองแห่ง ค่าโดยสารในแต่ละแถวเป็นค่าเดินทางไปกลับจากโตเกียวสำหรับผู้ใหญ่เมื่อซื้อตั๋วแยก โดยอ้างอิงอัตราค่าโดยสารของผู้ให้บริการแต่ละราย
          </p>
          <Table head={["ปลายทาง", "สายจากโตเกียว", "ค่าโดยสารไปกลับปกติ", `ส่วนต่างเทียบกับพาส ${ADULT}`, "รายละเอียด"]}>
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
            ตรวจสอบล่าสุด: {R06_ISO} จาก <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a> (ราคาพาส ตรวจสอบเมื่อ {R06}) <a href={FUJIKYU_EXCURSION} target="_blank" rel="noopener noreferrer">fujikyu-railway.jp/fujikaiyuu/</a> (Fuji Excursion ตรวจสอบเมื่อ {R06}) และ <a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">ตารางค่าโดยสารชินคันเซ็นสายโฮคุริกุของ eki-net</a> ค่าโดยสารชินคันเซ็นตามที่อ่านเมื่อ {TODAY} เป็นราคาตั๋วชินคันเซ็นอิเล็กทรอนิกส์ของ JR East แบบระบุที่นั่งในตู้โดยสารชั้นปกติ ช่วงปกติ (ค่าธรรมเนียมในช่วงไฮซีซันเพิ่มขึ้น ¥200 และในช่วงโลว์ซีซันลดลง ¥200) ใช้ค่าโดยสารพื้นฐานหลังการปรับค่าโดยสารเมื่อ 14 มีนาคม 2026 แหล่งข้อมูล: <a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">ตารางค่าโดยสารชินคันเซ็นสายโจเอ็ตสึของ eki-net</a> <a href={FARE_REVISION} target="_blank" rel="noopener noreferrer">การปรับค่าโดยสารปี 2026 ของ JR East</a> และ <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">หน้าพาสและแผนที่พื้นที่ของ JR East</a> ค่าโดยสาร Fuji Excursion และ N&apos;EX ตรวจสอบเมื่อ {PRICE_CHECKED} หากต้องการวางแผนเที่ยวฟูจิ คารุอิซาวะ หรือไปเล่นสกีอย่างละเอียด ดูคู่มือ <Link href="/th/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={textLink}>เที่ยวคาวากุจิโกะ</Link> <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={textLink}>เที่ยวคารุอิซาวะ (ภาษาอังกฤษ)</Link> และ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>ไปเล่นสกีที่ GALA Yuzawa จากโตเกียว</Link>
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>สิ่งที่เปลี่ยนในปี 2026</strong> ข่าวประชาสัมพันธ์ของ JR East เมื่อ 28 มกราคม 2026 ซึ่ง JNTO สรุปไว้ใน <a href="https://www.japan.travel/en/ca/news/certain-jr-passes-are-about-to-get-more-convenient/" target="_blank" rel="noopener noreferrer">&quot;Certain JR Passes Are About to Get More Convenient!&quot;</a> ปรับราคาพาสนี้จาก ¥15,000 เป็น {ADULT} สำหรับพาสที่ใช้ตั้งแต่ 14 มีนาคม 2026 ไม่ว่าจะซื้อเมื่อใด และปรับตั๋ว N&apos;EX ไปกลับจาก ¥5,000 เป็น ¥5,200 ส่วนการรับพาสที่เครื่องขายตั๋วที่มีเครื่องอ่านหนังสือเดินทางตั้งแต่ 1 เมษายน 2026 เป็นของ JAPAN RAIL PASS ทั่วประเทศ ซึ่ง JR Tokyo Wide Pass รับที่เครื่องเหล่านี้ได้อยู่แล้ว และไม่มีการระบุการเปลี่ยนแปลงเรื่องการจองที่นั่งของพาสนี้ อ่านเมื่อ {R06}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              จอง JR Tokyo Wide Pass บน Klook →
            </KlookLink>
          </div>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>จองบริการอื่น ๆ พร้อมกันสำหรับวันเดียวกัน</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                พาสใช้ได้เฉพาะค่าเดินทางด้วยรถไฟ หากวางแผนเที่ยวคาวากุจิโกะหรือนิกโก้ในวันใดวันหนึ่งจาก 3 วัน ทัวร์ 1 วันรวมการเดินทางด้วยรถบัสและการเที่ยวชมสถานที่ท่องเที่ยวที่จุดหมายปลายทาง และการจองที่นั่งต้องใช้อินเทอร์เน็ตมือถือตั้งแต่เดินทางถึง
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
              <span className={styles.sameDayWhy}>ใช้เดินทางด้วยรถไฟ JR East และรถไฟของบริษัทพันธมิตรในภูมิภาคคันโตได้ 3 วันติดต่อกัน แสดงหนังสือเดินทางเพื่อรับพาสที่สนามบินนาริตะหรือฮาเนดะ</span>
              <span className={styles.sameDayCta}>ดู Tokyo Wide Pass →</span>
            </KlookLink>
            <KlookLink href={klookFor(naritaExpressRoundTripUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินนาริตะ ⇄ โตเกียว</span>
              <span className={styles.sameDayTitle}>{"Narita Express (N'EX) ไปกลับ"}</span>
              <span className={styles.sameDayWhy}>หากวันเริ่มใช้พาสไม่ตรงกับวันที่เดินทางถึง ให้ซื้อตั๋ว N&apos;EX ไปกลับแยกสำหรับการเดินทางระหว่างสนามบินกับตัวเมือง</span>
              <span className={styles.sameDayCta}>ดูตั๋ว N&apos;EX ไปกลับ →</span>
            </KlookLink>
            <KlookLink href={klookFor(fujiHakoneDayTour.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>ทัวร์ 1 วันจากโตเกียว</span>
              <span className={styles.sameDayTitle}>{"ทัวร์ 1 วัน เที่ยวภูเขาไฟฟูจิสถานีที่ 5 ฮาโกเน่ และทะเลสาบอาชิ"}</span>
              <span className={styles.sameDayWhy}>ถ้าอยากไปฟูจิแค่วันเดียว ทัวร์รถบัสอาจคุ้มกว่าพาส 3 วัน ควรเปรียบเทียบก่อนซื้อ</span>
              <span className={styles.sameDayCta}>ดูทัวร์ 1 วัน →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.tokyoStation, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>ที่พักในโตเกียว</span>
              <span className={styles.sameDayTitle}>{"โรงแรมย่านสถานีโตเกียวและมารุโนะอุจิ"}</span>
              <span className={styles.sameDayWhy}>ชินคันเซ็นและการเดินทางด้วยพาสส่วนใหญ่เริ่มที่สถานีโตเกียว การพักย่านนี้ช่วยลดการเปลี่ยนขบวนลง 1 ครั้งในแต่ละวันที่ใช้พาส</span>
              <span className={styles.sameDayCta}>ดูโรงแรมบน Klook →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            ลิงก์ด้านล่างจะพาคุณไปยัง Klook ซึ่งจ่ายค่าคอมมิชชันให้เราโดยที่คุณไม่ต้องจ่ายเพิ่ม ราคาและที่นั่งว่างขึ้นอยู่กับ Klook จึงควรตรวจสอบหน้าจองตามวันที่เดินทาง
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>JR Tokyo Wide Pass ราคาเท่าไร</h2>
          <p className={styles.bodyText}>
            ราคา {ADULT} สำหรับผู้ใหญ่ และ {CHILD} สำหรับเด็กอายุ 6–11 ปี ใช้ได้ 3 วันติดต่อกัน (ตรวจสอบข้อมูลจาก JR East เมื่อ {R02}) หากพบราคาที่แตกต่างออกไป เป็นเพราะมีการปรับราคา JR East ขึ้นราคาพาสนี้เมื่อ <strong>14 มีนาคม 2026</strong> พร้อมกับการเปิดตัว JR EAST PASS รูปแบบใหม่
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
            ตรวจสอบล่าสุด: {R06_ISO} จาก <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a> ตรวจสอบราคาอีกครั้งที่หน้าพาสของ JR East เมื่อ {R06} ระยะเวลาใช้งานและผู้มีสิทธิ์ซื้อตรวจสอบเมื่อ {CHECKED} การเปลี่ยนจาก ¥15,000 เป็น {ADULT} มาจากข่าวประชาสัมพันธ์เกี่ยวกับพาสใหม่และการปรับปรุงพาสเดิมเมื่อ 28 มกราคม 2026 ส่วนเงื่อนไขเด็กอายุต่ำกว่า 6 ปีอ้างอิงจากหน้าจองของ Klook สำหรับพาสทั่วประเทศ การขึ้นราคาเดือนตุลาคม 2026 และการคำนวณความคุ้ม ดู <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>คู่มือราคา JR Pass (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใช้กับอะไรได้บ้าง</span>
          <h2 className={styles.sectionTitle}>JR Tokyo Wide Pass ใช้กับอะไรได้บ้าง (แผนที่พื้นที่ครอบคลุม)</h2>
          <p className={styles.bodyText}>
            รถไฟ JR East ในภูมิภาคคันโตรวมชินคันเซ็น และ Fujikyu, Izu Kyuko, Tokyo Monorail, Rinkai และ Joshin Dentetsu ทุกสาย ในแผนที่อย่างเป็นทางการของ JR East พื้นที่สิ้นสุดที่ GALA Yuzawa (ชินคันเซ็นสายโจเอ็ตสึ) Sakudaira (ชินคันเซ็นสายโฮคุริกุ) Nasushiobara (ชินคันเซ็นสายโทโฮคุ) คาวากุจิโกะ (Fujikyu) และ Izukyū-Shimoda (Izu Kyuko) โดยสนามบินนาริตะและฮาเนดะอยู่ในพื้นที่ (ตรวจสอบข้อมูลจาก JR East เมื่อ {R02})
          </p>

          <h3 className={styles.sectionTitle} style={h3Style}>
            แผนที่ JR Tokyo Wide Pass ครอบคลุมถึงไหนในแต่ละทิศ
          </h3>
          <p className={styles.bodyText}>
            แผนที่อย่างเป็นทางการเป็นรูปภาพ จึงสรุปเป็นข้อความไว้ด้านล่าง: สถานีสุดท้ายในพื้นที่ของแต่ละทิศ และทริปไปเช้าเย็นกลับที่อยู่ในพื้นที่
          </p>
          <Table head={["ทิศ", "สาย", "สถานีสุดท้ายในแผนที่", "ทริปที่อยู่ในพื้นที่"]}>
            {edgeRows.map((row) => (
              <tr key={row.dir}>
                <td className={styles.tdProvider}>{row.dir}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.line}</td>
                <td style={{ fontSize: "0.85rem", fontWeight: 600 }}>{row.edge}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.trips}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {R02_ISO} จาก <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">หน้า JR TOKYO Wide Pass และแผนที่พื้นที่ของ JR East</a> สถานีสุดท้ายตามที่พิมพ์ในแผนที่ภาษาอังกฤษ สถานี GALA Yuzawa เปิดให้บริการเฉพาะฤดูหนาวและฤดูใบไม้ผลิ
          </p>

          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "2 1 260px" }}>
              จอง JR Tokyo Wide Pass บน Klook →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              N&apos;EX ไปกลับ (นาริตะ) →
            </KlookLink>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              Keisei Skyliner (นาริตะ) →
            </KlookLink>
          </div>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>ทัวร์และที่พัก นิกโก้ คารุอิซาวะ คาวากุจิโกะ</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                พาสครอบคลุมเฉพาะรถไฟ ทัวร์ไปเช้าเย็นกลับช่วยจัดการรถบัสที่ปลายทาง และเพราะพาสใช้ได้ 3 วันติดต่อกัน การพักที่คาวากุจิโกะหรือนิกโก้ 1 คืนทำให้ 2 ทริปใช้โรงแรมเดียวกันได้
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
                <KlookLink href={NIKKO_HERITAGE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  ทัวร์นิกโก้ 1 วันจากโตเกียว →
                </KlookLink>
                <KlookLink href={KARUIZAWA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  ทัวร์คารุอิซาวะ 1 วันจากชินจูกุ →
                </KlookLink>
                <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  ทัวร์คาวากุจิโกะ 1 วันจากโตเกียว →
                </KlookLink>
                <KlookLink href={KAWAGUCHIKO_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  ดูที่พักคาวากุจิโกะบน Klook →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  {ESIM_LABEL}
                </KlookLink>
              </div>
              <Stay22Map address="Tobu-Nikko Station, Nikko, Japan" label="นิกโก้" locale={LOCALE} />
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={h3Style}>
            ภายในพื้นที่ใช้พาสกับอะไรได้บ้าง
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ที่นั่งแบบระบุที่นั่งและไม่ระบุที่นั่งในตู้โดยสารชั้นปกติของรถไฟธรรมดา รถเร็ว รถด่วน และรถด่วนพิเศษของ JR East ภายในแผนที่ รวมชินคันเซ็น รวมถึง Fujikyu Railway, Izu Kyuko, Tokyo Waterfront Area Rapid Transit (Rinkai Line), Tokyo Monorail และ Joshin Dentetsu <strong>ทุกสาย</strong> และ New Shuttle ระหว่างสถานีโอมิยะกับสถานีพิพิธภัณฑ์รถไฟ
          </p>
          <Table head={["บริการ", "ใช้พาสได้ไหม", "รายละเอียด"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {R02_ISO} จาก <a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">เงื่อนไขการใช้ JR TOKYO Wide Pass</a> และ <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">หน้าพาส</a> เงื่อนไขการใช้ระบุว่าเป็นข้อมูล ณ มีนาคม 2026
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใช้ไม่ได้</span>
          <h2 className={styles.sectionTitle}>รถไฟขบวนไหนที่ JR Tokyo Wide Pass ใช้ไม่ได้</h2>
          <p className={styles.bodyText}>
            ชินคันเซ็นสายโทไกโด, Hayabusa และ Komachi, รถบัส JR, Tokyo Metro และ Toei Subway, รถบัสในเมือง และรถไฟเอกชนอย่าง Odakyu, Keio, Keisei และ Seibu ส่วนรถด่วนพิเศษของ Tobu ใช้ได้เฉพาะขบวนที่วิ่งตรงจากสาย JR (ตรวจสอบจากเงื่อนไขของ JR East เมื่อ {R02})
          </p>
          <Table head={["รถไฟหรือบริการ", "ใช้พาส", "รายละเอียด"]}>
            {notCoveredRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {R02_ISO} จาก <a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">jreast.co.jp/multi/en/pass/tokyowidepass_terms.html</a> สำหรับการเดินทางในเมืองที่พาสใช้ไม่ได้ ดู <Link href="/th/guides/transport/tokyo-transportation" style={textLink}>คู่มือการเดินทางในโตเกียว</Link> และ <Link href="/th/guides/transport/ic-cards-japan" hrefLang="en" style={textLink}>บัตร IC ในญี่ปุ่น (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>จุดที่เริ่มคุ้ม</span>
          <h2 className={styles.sectionTitle}>JR Tokyo Wide Pass คุ้มไหม</h2>
          <p className={styles.bodyText}>
            คุ้มเมื่อมีทริปไปเช้าเย็นกลับ 2 ทริปภายใน 3 วัน หากซื้อตั๋วไปกลับคาวากุจิโกะและคารุอิซาวะแยกกัน จะรวมเป็น ¥20,260 สูงกว่าราคาพาส ¥4,260 วิธีตรวจสอบความคุ้มค่าของแผนการเดินทางคือรวมค่าโดยสารที่ต้องจ่ายอยู่แล้ว ค่าโดยสารด้านล่างทั้งหมดเป็นค่าที่ผู้ให้บริการประกาศ ส่วนชินคันเซ็นไปกลับคารุอิซาวะและ GALA Yuzawa อยู่ในตารางเส้นทางด้านบน โตเกียว–นิกโก้เป็นเส้นทางเดียวที่ไม่ใส่ราคา เพราะไม่สามารถตรวจสอบค่าโดยสารเที่ยวเดียวจากแหล่งข้อมูลอย่างเป็นทางการได้ จึงใช้ตัวอย่างของ JR East ในแถวสุดท้ายแทน การตรวจสอบมี 2 ขั้นตอน คือ ดูค่าโดยสารของแต่ละการเดินทาง แล้วรวมค่าเดินทางตลอด 3 วัน
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            ขั้นที่ 1: ค่าโดยสารแต่ละการเดินทางเมื่อไม่ใช้พาสอยู่ที่เท่าไร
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
            <strong>ตัวเลขสำหรับประเมินความคุ้มค่า</strong> ถึงนาริตะแล้วซื้อตั๋ว N&apos;EX ไปกลับ ¥5,200 และใช้ 1 วันไปคาวากุจิโกะด้วย Fuji Excursion ไปกลับ ¥8,400 ก็รวมเป็น <strong>¥13,600 จาก 2 ทริป</strong> เทียบกับราคาพาส {ADULT} โดยยังไม่รวมค่าโดยสารสาย Yamanote เลย หากบินกลับจากอีกสนามบิน ให้รวมค่าโดยสาร Tokyo Monorail ไปสนามบินฮาเนดะเที่ยวละ ¥520 และหากเพิ่มทริปไปกลับอีก 1 ทริป ก็เริ่มคุ้มกับราคาพาส พาสจึงคุ้มสำหรับ 3 วันที่มีทริปออกนอกเมือง 2 ทริป และไม่คุ้มค่าสำหรับ 3 วันที่อยู่แต่ในโตเกียว ซึ่งพาสใช้กับรถไฟใต้ดินไม่ได้เลย
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            ขั้นที่ 2: ค่าเดินทางรวมตลอด 3 วันเกิน {ADULT} หรือไม่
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
            ตรวจสอบล่าสุด: {FARE_CHECKED_ISO} จาก <a href={NEX_TICKETS} target="_blank" rel="noopener noreferrer">ตั๋ว N&apos;EX ของ JR East</a> <a href={FUJIKYU} target="_blank" rel="noopener noreferrer">Fujikyu Railway</a> และตารางค่าโดยสารชินคันเซ็นของ eki-net ด้านบน ค่าโดยสารผู้ใหญ่ในขั้นที่ 1 จาก JR East และ Fujikyu ตรวจสอบเมื่อ {PRICE_CHECKED} ส่วนค่าโดยสารไปกลับคารุอิซาวะและ GALA Yuzawa อ้างอิงจากตารางเส้นทางด้านบน ตรวจสอบเมื่อ {FARE_CHECKED} การเดินทางไป GALA Yuzawa ในตัวอย่างของ JR East ตรงกับแผนเล่นสกีในคู่มือ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>ไปเล่นสกีที่ GALA Yuzawa จากโตเกียว</Link> ซึ่งคำนวณความคุ้มค่าของพาสสำหรับการไปสกีรีสอร์ตด้วยวิธีเดียวกัน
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
            มี 2 เรื่องที่ต้องตรวจสอบในหน้าจองโดยตรง เพราะไม่ใช่ค่าโดยสารที่ประกาศไว้ เรื่องแรกคือ <strong>เงื่อนไขการยกเลิกและเปลี่ยนวันใช้งาน</strong> เพราะต้องกำหนดวันใช้งาน 3 วันติดต่อกัน และการจองสำหรับช่วงฤดูสกีมักเต็มก่อน เรื่องที่สองคือ <strong>จุดรับพาส</strong> ที่ระบุในใบยืนยันการจอง เคาน์เตอร์ที่สนามบินฮาเนดะและนาริตะมีเวลาเปิดให้บริการต่างจากเครื่องขายตั๋ว ถ้าเดินทางถึงดึกอาจต้องรับพาสเช้าวันถัดไปแทนวันที่เดินทางถึง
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
            พักในโตเกียวและเดินทางไกลวันละ 1 ทริป เป็นเวลา 3 วันติดต่อกัน คารุอิซาวะ ฟูจิ และเดินทางไปสนามบิน ซื้อแยกรวม ¥23,400 ใช้พาสประหยัด ¥7,400 มีเพียงนิกโก้ไปกลับที่ไม่ใส่ราคา เพราะไม่สามารถตรวจสอบค่าโดยสารเที่ยวเดียวจากแหล่งข้อมูลอย่างเป็นทางการได้ ให้ตรวจในระบบค้นหาค่าโดยสารของ JR East ตามวันที่เดินทาง
          </p>
          <Table head={["แผน", "วันที่ 1", "วันที่ 2", "วันที่ 3", "ค่าโดยสารที่ตรวจสอบได้เทียบกับราคาพาส"]}>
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
            ตรวจสอบล่าสุด: {FARE_CHECKED_ISO} จาก <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">หน้าพาสของ JR East</a> และ <a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">ตารางค่าโดยสารชินคันเซ็นสายโฮคุริกุของ eki-net</a> ค่าโดยสาร N&apos;EX เที่ยวเดียว Fuji Excursion ไปกลับ และตัวอย่าง {MODEL_ROUTE} ของ JR East ตรวจสอบเมื่อ {PRICE_CHECKED} ส่วนคารุอิซาวะและ GALA Yuzawa ไปกลับตรวจสอบเมื่อ {FARE_CHECKED} แผนการเดินทาง 7 วันที่รวมแผนเที่ยว 3 วันนี้ไว้ด้วย ดู <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en" style={textLink}>แผนเที่ยวโตเกียว 7 วัน (ภาษาอังกฤษ)</Link> สถานี GALA Yuzawa เปิดให้บริการเฉพาะฤดูหนาวและฤดูใบไม้ผลิ และ Fuji Excursion ไม่มีตู้โดยสารแบบไม่ระบุที่นั่ง จึงควรจองที่นั่งก่อนวันเดินทาง
          </p>
        </section>

        {/* Plan B */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ทางเลือกอื่น</span>
          <h2 className={styles.sectionTitle}>เมื่อไร JR Tokyo Wide Pass ไม่คุ้มค่า</h2>
          <p className={styles.bodyText}>
            ถ้าใน 3 วันติดต่อกันมีการเดินทางไกลไม่ถึง 2 ครั้ง ยังมีทางเลือกที่ถูกกว่า กรณีเหล่านี้และสิ่งที่ควรซื้อแทนมีดังนี้
          </p>
          <Table head={["ทริปของคุณ", "ตั๋วหรือพาสที่ควรซื้อแทน", "เหตุผล"]}>
            {planBRows.map((row) => (
              <tr key={row.trip}>
                <td className={styles.tdProvider}>{row.trip}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.instead}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {FARE_CHECKED_ISO} (ราคาพาส) และ {PRICE_CHECKED_ISO} (N&apos;EX, Fujikyu) จาก <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">หน้าพาสของ JR East</a> ราคา Tobu อ้างอิงจากข้อมูลที่ตรวจสอบเมื่อ {TOBU_CHECKED} ดูทางเลือกแบบละเอียดได้ที่ <Link href="/th/guides/attractions/tokyo-subway-ticket" style={textLink}>Tokyo Subway Ticket</Link> สำหรับวันเที่ยวในเมือง <Link href="/guides/transport/tokyo-airport-transfer" hrefLang="en" style={textLink}>คู่มือการเดินทางจากสนามบินในโตเกียว (ภาษาอังกฤษ)</Link> สำหรับ N&apos;EX และเส้นทางสนามบินอื่น และ <Link href="/guides/transport" hrefLang="en" style={textLink}>คู่มือการเดินทางในญี่ปุ่น (ภาษาอังกฤษ)</Link> สำหรับพาสภูมิภาคอื่น
          </p>
        </section>

        {/* Mt Fuji / Kawaguchiko */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภูเขาไฟฟูจิ</span>
          <h2 className={styles.sectionTitle}>Tokyo Wide Pass ใช้ไปภูเขาไฟฟูจิและคาวากุจิโกะได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ และเป็นเหตุผลหลักที่คนส่วนใหญ่ซื้อพาสนี้ เพราะใช้พาสกับ Fujikyu Railway ได้<strong>ทุกสาย</strong> <strong>Fuji Excursion</strong> (ใช้ชื่อ Fuji Kaiyu บนป้ายของ Fujikyu) ซึ่งวิ่งตรงจากชินจูกุเข้าสาย Fujikyu ไปถึงคาวากุจิโกะ จึงไม่ต้องซื้อตั๋วรถไฟเพิ่ม Fujikyu กำหนดค่าโดยสารเส้นทางนี้เที่ยวละ <strong>¥4,200</strong> (ค่าโดยสาร ¥2,580 + ตั๋วรถด่วนพิเศษ ¥1,620) และเร็วที่สุด <strong>1 ชั่วโมง 53 นาที</strong> ตรวจสอบเมื่อ {PRICE_CHECKED}
          </p>
          <p className={styles.bodyText}>
            มีข้อควรระวัง 2 ข้อ Fuji Excursion วิ่ง <strong>วันละ 4 เที่ยวไปกลับ</strong> (บางฤดูมีเพิ่ม 1 เที่ยว) และ <strong>ไม่มีตู้โดยสารแบบไม่ระบุที่นั่งเลย</strong> หากไม่มีตั๋วระบุที่นั่ง แม้มีพาสก็ขึ้นรถไฟไม่ได้ ให้รับตั๋วระบุที่นั่งที่เครื่องขายตั๋วหรือสำนักงานขายตั๋วก่อนไปชานชาลา และที่นั่งแบบระบุที่นั่งบน <strong>Fujisan Express, Fujisan View Express และ Fuji Tozan Densha</strong> มีค่าธรรมเนียมเพิ่มจากพาส
          </p>
          <p className={styles.bodyText}>
            สถานี Fuji-Q Highland อยู่บนสาย Fujikyu เดียวกัน ก่อนถึงคาวากุจิโกะหนึ่งสถานี จึงใช้พาสเดินทางไปถึงประตูทางเข้าสวนสนุกได้ด้วย เข้าสวนสนุกได้ฟรี แต่พาสไม่รวมค่าเครื่องเล่น ราคา 1-Day Pass ตามวันที่เข้าใช้บริการ และค่าเครื่องเล่นแบบจ่ายเป็นรายรอบอยู่ในคู่มือ <Link href="/th/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>ตั๋ว Fuji-Q Highland</Link>
          </p>
          <p className={styles.bodyText}>
            พาสใช้เดินทางขึ้นภูเขาไม่ได้ รถบัสจากคาวากุจิโกะไปสถานีที่ 5 ของภูเขาไฟฟูจิผ่าน Fuji Subaru Line และรถบัสท่องเที่ยวในพื้นที่ฟูจิใช้พาสไม่ได้ ถ้าตั้งใจไปชมวิวมากกว่านั่งรถไฟ ทัวร์รถบัสที่มีจุดรับในโตเกียวมักสะดวกกว่าการใช้พาสร่วมกับการซื้อตั๋วรถบัสแยก คู่มือ <Link href="/th/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>เที่ยวคาวากุจิโกะจากโตเกียว</Link> และ <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>เที่ยวภูเขาไฟฟูจิจากโตเกียว (ภาษาอังกฤษ)</Link> เปรียบเทียบทั้งสองแบบไว้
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
            ได้ ใช้กับชินคันเซ็นของ JR East ภายในพื้นที่ในตู้โดยสารชั้นปกติ และที่นั่งแบบระบุที่นั่งไม่มีค่าใช้จ่ายเพิ่ม ยกเว้นชินคันเซ็นสายโทไกโด Hayabusa และ Komachi ชินคันเซ็นช่วยให้เดินทางไปได้ไกลจากโตเกียวมากขึ้นภายใน 3 วัน ชินคันเซ็นสายโฮคุริกุไป <strong>คารุอิซาวะ</strong> ชินคันเซ็นสายโจเอ็ตสึไป <strong>GALA Yuzawa</strong> ซึ่ง JR East ระบุว่าเปิดเฉพาะฤดูหนาวและฤดูใบไม้ผลิ และชินคันเซ็นสายโทโฮคุไปทางเหนือจนถึงสถานีปลายเขตของพื้นที่ที่ใช้พาสได้
          </p>
          <p className={styles.bodyText}>
            สายที่ใช้พาสไม่ได้เลยคือ <strong>ชินคันเซ็นสายโทไกโด</strong> เพราะ JR East ไม่ได้เป็นผู้ให้บริการ ถ้าแผนการเดินทางมีเกียวโต โอซาก้า หรือนาโกย่า ช่วงนั้นต้องซื้อตั๋วแยกไม่ว่าจะมีพาสอะไร ดูราคาได้ที่ <Link href="/th/guides/transport/tokyo-to-kyoto" style={linkStyle}>ชินคันเซ็นโตเกียวไปเกียวโต</Link> และประเภทตั๋วที่ <Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={linkStyle}>คู่มือชินคันเซ็น (ภาษาอังกฤษ)</Link> พาสไม่รวมที่นั่งในตู้โดยสาร <strong>Green Car และ GranClass</strong> จึงต้องจ่ายแยก แม้เป็นขบวนที่พาสใช้ได้
          </p>
          <p className={styles.bodyText}>
            สำหรับการเที่ยวคารุอิซาวะ พาสและทัวร์ 1 วันเหมาะกับรูปแบบการเดินทางที่ต่างกัน พาสใช้ได้เฉพาะการเดินทางด้วยรถไฟ และคุณต้องวางแผนเที่ยวเอง ส่วนทัวร์ 1 วันรวมแผนเที่ยวและการเดินทางตลอดวันไว้ในการจองเดียว คู่มือ <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>เที่ยวคารุอิซาวะจากโตเกียว (ภาษาอังกฤษ)</Link> อธิบายทั้งสองแบบ และคู่มือ <Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>เที่ยวนิกโก้จากโตเกียว (ภาษาอังกฤษ)</Link> เปรียบเทียบแบบเดียวกันสำหรับเส้นทางที่ JR East ยกเป็นตัวอย่าง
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
            ได้ ไปเล่นสกี 2 วันด้วยพาส คือ GALA Yuzawa (ไปกลับ ¥14,260) และคารุอิซาวะ (ไปกลับ ¥11,860) ค่าตั๋วชินคันเซ็นรวม ¥26,120 สูงกว่าราคาพาส {ADULT} อยู่ ¥10,120 ค่าเดินทางไปเล่นสกีวันเดียวยังไม่ถึงราคาพาส และบัตรลิฟต์สกีต้องซื้อแยกเสมอ
          </p>
          <Table head={["แผนฤดูหนาวใน 3 วัน", "ค่ารถไฟเมื่อซื้อตั๋วแยก", `เทียบกับพาส ${ADULT}`, "บัตรลิฟต์สกี (ผู้ใหญ่ 1 วัน ราคาหน้าเคาน์เตอร์)"]}>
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
            ตรวจสอบล่าสุด: {TODAY_ISO} จาก <a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">ตารางค่าโดยสารชินคันเซ็นสายโจเอ็ตสึของ eki-net</a> และ <a href={PRINCE_LIFT} target="_blank" rel="noopener noreferrer">ราคาบัตรลิฟต์สกี Karuizawa Prince Hotel Ski Resort</a> Karuizawa Prince อยู่ติดกับสถานีคารุอิซาวะ ดูราคาแต่ละช่วงฤดูได้ในคู่มือ <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={textLink}>บัตรลิฟต์สกี Karuizawa Prince (ภาษาอังกฤษ)</Link> ส่วนราคาฤดูกาล 2026-27 ของ GALA อยู่ในคู่มือ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>ไปเล่นสกีที่ GALA Yuzawa จากโตเกียว</Link>
          </p>
          <p className={styles.bodyText}>
            สำหรับการไป GALA Yuzawa ใช้พาสนั่งชินคันเซ็นสายโจเอ็ตสึจากโตเกียวได้ และไปกลับด้วยตั๋วชินคันเซ็นอิเล็กทรอนิกส์ช่วงปกติราคา <strong>¥14,260</strong> (ตรวจสอบเมื่อ {FARE_CHECKED}) ค่าเดินทางของทริปนี้เพียงทริปเดียวต่ำกว่าราคาพาส {ADULT} อยู่ ¥1,740 พาสจึงเริ่มคุ้มเมื่อมีอีกทริปภายในช่วง 3 วันเดียวกัน เช่น คาวากุจิโกะ คารุอิซาวะ หรือนิกโก้ สถานี GALA Yuzawa เปิดให้บริการเฉพาะฤดูหนาวและฤดูใบไม้ผลิ บัตรลิฟต์สกี ค่าเช่าอุปกรณ์ และค่าคอร์สเรียนสกีต้องจ่ายแยกต่างหาก แผนเที่ยวสกีรีสอร์ตทั้งวันพร้อมราคา 2026-27 ของ GALA อยู่ในคู่มือ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>ไปเล่นสกีที่ GALA Yuzawa จากโตเกียว</Link> ในช่วงฤดูสกี ควรจองและรับตั๋วระบุที่นั่งชินคันเซ็นทันทีที่ได้รับพาส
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
            บัตรลิฟต์สกี Karuizawa Prince บน Klook →
          </KlookLink>
        </section>

        {/* Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>JR Tokyo Wide Pass กับ JR Pass ควรซื้อแบบไหน</h2>
          <p className={styles.bodyText}>
            เลือก JR Tokyo Wide Pass ราคา {ADULT} สำหรับ 3 วัน หากเที่ยวรอบโตเกียว ส่วน JAPAN RAIL PASS 7 วันราคา ¥50,000 เมื่อซื้อออนไลน์ จะคุ้มก็ต่อเมื่อมีเกียวโตหรือโอซาก้าในเส้นทาง เพราะชินคันเซ็นสายโทไกโดไม่อยู่ในพาสของ JR East ใด ๆ หากไปเซนได อาโอโมริ นีงาตะ หรือนากาโนะเป็นเวลา 5 หรือ 10 วัน JR EAST PASS (¥35,000 / ¥50,000) อยู่ระหว่างสองพาสนี้
          </p>
          <Table head={["พาส", "ราคา (ผู้ใหญ่)", "ระยะเวลาใช้งาน", "ใช้กับอะไรได้บ้าง", "เหมาะสำหรับ"]}>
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
            ตรวจสอบล่าสุด: {FARE_CHECKED_ISO} (Tokyo Wide Pass) จาก <a href={JR_EAST_PASSES} target="_blank" rel="noopener noreferrer">พาสของ JR East</a> และ <a href={JRP} target="_blank" rel="noopener noreferrer">japanrailpass.net</a> ข้อมูลราคาของ JR East ตรวจสอบเมื่อ {CHECKED} จากหน้าพาสและข่าวประชาสัมพันธ์ลงวันที่ 28 มกราคม 2026 ราคา JAPAN RAIL PASS ตรวจสอบจาก japanrailpass.net ในวันเดียวกัน พาส 7 วันชั้นปกติ ซื้อออนไลน์ ¥50,000 และผ่านตัวแทนต่างประเทศ ¥53,000 (14 วัน ¥80,000 / ¥84,000, 21 วัน ¥100,000 / ¥105,000) ข้อมูลที่นักเดินทางมักมองข้ามอยู่ในแถวที่ 3 <strong>JR EAST PASS (พื้นที่นากาโนะ นีงาตะ)</strong> และพาสพื้นที่โทโฮคุเลิกขายแล้วตั้งแต่ 13 มีนาคม 2026 คู่มือที่ยังแนะนำพาสนี้สำหรับฤดูหนาวนี้จึงเป็นข้อมูลของพาสที่ยุติการจำหน่ายแล้ว ดูการคำนวณความคุ้มของพาสทั่วประเทศใน <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>คู่มือ JR Pass (ภาษาอังกฤษ)</Link> และเส้นทางสายโฮคุริกุช่วงที่เลยคารุอิซาวะไปใน <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={textLink}>โตเกียวไปคานาซาวะ (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* Buying */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อ JR Tokyo Wide Pass ได้ที่ไหน</h2>
          <p className={styles.bodyText}>
            ซื้อที่เว็บไซต์ JR-EAST Train Reservation ของ JR East หรือจองพาสผ่าน Klook เพื่อรับใบยืนยันการจอง แล้วรับพาสที่ญี่ปุ่นโดยแสดงหนังสือเดินทางต่างประเทศฉบับจริง ข้อมูลที่ผลการค้นหาไม่ได้บอก ได้แก่ จุดรับพาสและเงื่อนไขการเปลี่ยนวันใช้งานตามการจองของคุณ ควรตรวจสอบทั้งสองอย่างในหน้าจองก่อนกำหนดวันใช้งาน 3 วัน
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
            มีเงื่อนไขเรื่องสิทธิ์ในการซื้อข้อหนึ่งที่ควรตรวจในหน้าจองก่อนจ่ายเงิน เพราะช่องทางซื้อทั้งสองระบุไว้ต่างกัน <strong>JR East</strong> กำหนดเพียงให้ผู้ซื้อถือหนังสือเดินทางต่างประเทศ โดยไม่ได้กำหนดให้มีสถานะผู้พำนักระยะสั้น (Temporary Visitor) ส่วน <strong>หน้าจองของ Klook</strong> ระบุว่าผู้ถือหนังสือเดินทางญี่ปุ่นหรือผู้มีสถานะผู้พำนักถาวรในญี่ปุ่นไม่มีสิทธิ์ซื้อพาส หากคุณเป็นผู้ถือหนังสือเดินทางต่างประเทศที่พำนักอยู่ในญี่ปุ่น ความต่างของเงื่อนไขนี้ใช้ตัดสินว่าจะซื้อผ่านช่องทางอื่นหรือซื้อจาก JR East โดยตรง เคาน์เตอร์ที่ออกพาสจะตรวจสอบสิทธิ์ตามเงื่อนไขของช่องทางที่ใช้จอง ตรวจสอบเมื่อ {CHECKED}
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
            เราแนะนำ eSIM ไว้ด้วยเพื่อความสะดวกในการใช้งานระหว่างเดินทาง การจองที่นั่ง การใช้เว็บไซต์ JR-EAST Train Reservation และการแสดงใบยืนยันการจอง ล้วนต้องใช้โทรศัพท์ที่ต่ออินเทอร์เน็ตได้ตั้งแต่เดินทางถึงญี่ปุ่น คู่มือ <Link href="/th/guides/esim/best-esim-japan" style={textLink}>eSIM ญี่ปุ่นที่ดีที่สุด</Link> เปรียบเทียบตัวเลือกอื่นโดยอ้างอิงราคาที่ตรวจสอบแล้ว
          </p>
        </section>

        {/* Same-trip bookings */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ทริปเดียวกัน</span>
          <h2 className={styles.sectionTitle}>ควรจองอะไรเพิ่มสำหรับทริปเดียวกัน</h2>
          <p className={styles.bodyText}>
            พาสใช้ได้กับค่าเดินทางด้วยรถไฟ ส่วนกิจกรรมที่ปลายทาง และการเดินทางไปสนามบินนอกช่วง 3 วันที่ใช้พาส ต้องจองแยก ในวันที่ไปคาวากุจิโกะหรือนิกโก้ บางครั้งทัวร์ก็สะดวกกว่าการใช้พาสร่วมกับรถบัสท้องถิ่น ตรวจสอบราคาในหน้าจองตามวันที่เดินทาง เพราะราคาเปลี่ยนตามฤดูกาล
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

        <BookingEsimCard lead="การจองที่นั่งและการแสดงใบยืนยันการจองพาสต้องใช้อินเทอร์เน็ตมือถือตั้งแต่เดินทางถึงญี่ปุ่น" />

        {/* Seat reservations */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจองที่นั่ง</span>
          <h2 className={styles.sectionTitle}>Tokyo Wide Pass จองที่นั่งได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ ที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติรวมอยู่ในพาสโดยไม่มีค่าใช้จ่ายเพิ่ม สิ่งที่ต้องทำให้ถูกคือขั้นตอนการจองที่นั่ง JR East กำหนดให้ <strong>รับตั๋วระบุที่นั่งก่อนขึ้นรถไฟ</strong> ที่เครื่องขายตั๋วแบบระบุที่นั่ง สำนักงานขายตั๋ว JR (Midori-no-Madoguchi) หรือศูนย์บริการนักท่องเที่ยว (Travel Center) จะขอให้พนักงานบนรถไฟจัดการให้ไม่ได้
          </p>
          <p className={styles.bodyText}>
            ขบวนที่ควรจองที่นั่งก่อนมากที่สุด ได้แก่ <strong>Fuji Excursion</strong> ที่ไม่มีตู้โดยสารแบบไม่ระบุที่นั่ง และ <strong>ชินคันเซ็นสายโจเอ็ตสึช่วงฤดูสกี</strong> ซึ่งขบวนไป GALA Yuzawa เต็มไปด้วยนักเดินทางแบบไปเช้าเย็นกลับพร้อมอุปกรณ์สกี รถด่วนพิเศษวิ่งตรงไปโทบุนิกโก้ ได้แก่ <strong>Nikko, Kinugawa และ SPACIA Kinugawa</strong> ก็ต้องรับตั๋วระบุที่นั่งเมื่อใช้พาสนี้เช่นกัน และ JR East ระบุชัดว่าใช้ได้เฉพาะขบวนที่วิ่งตรงจากสาย JR รถด่วนพิเศษที่ออกจากสถานี Tobu ใช้พาสไม่ได้เลย
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ถ้าจะเล่นสกีที่ยูซาวะ ดู <Link href="/guides/attractions/ishiuchi-maruyama-lift-ticket" hrefLang="en" style={linkStyle}>Ishiuchi Maruyama (ภาษาอังกฤษ)</Link> (ราคาหน้าเคาน์เตอร์ ¥8,500 ต่อวัน) <Link href="/guides/attractions/kandatsu-lift-ticket" hrefLang="en" style={linkStyle}>Kandatsu (ภาษาอังกฤษ)</Link> (วันธรรมดา ¥5,800) และ <Link href="/guides/attractions/maiko-lift-ticket" hrefLang="en" style={linkStyle}>Maiko (ภาษาอังกฤษ)</Link> (¥7,300) ราคาผู้ใหญ่สำหรับฤดูกาล 2026-27
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อยเกี่ยวกับ JR Tokyo Wide Pass" />

        <KlookTourPicks
          heading="ทริปไปกลับที่คนซื้อพาสนี้ไปเที่ยว"
          intro="พาสใช้กับรถไฟ ส่วนรายการเหล่านี้รวมวันที่ปลายทาง ซึ่งบางครั้งทัวร์รถบัสก็ดีกว่าพาสรถไฟ เปิดหน้าจองเพื่อดูราคาปัจจุบันตามวันที่เดินทาง"
          tours={dayTripTours}
        />

        <Related
          items={[
            { href: "/th/guides/transport/jr-east-pass", title: "JR East Pass 2026: ราคา ¥35,000 โทโฮคุ นากาโนะ นีงาตะ คุ้มไหม" },
            { href: "/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "GALA Yuzawa เปิดเดือนไหน 2026-27" },
            { href: "/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: ราคา คุ้มไหม และวิธีซื้อ (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "คาวากุจิโกะ เช้าเย็นกลับ 2026: รถบัส รถไฟ" },
            { href: "/guides/attractions/nikko-day-trip", title: "เที่ยวนิกโก้จากโตเกียว (2026): การเดินทาง ค่าใช้จ่าย และควรไปทัวร์ไหม (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "เที่ยวคารุอิซาวะจากโตเกียว (2026): เวลาชินคันเซ็น และทัวร์หรือเที่ยวเอง (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/tokyo-transportation", title: "การเดินทางในโตเกียว 2026: รถไฟใต้ดิน JR บัตร Suica หรือพาส ค่าใช้จ่ายต่อวัน" },
            { href: "/guides/transport/tokyo-airport-transfer", title: "คู่มือการเดินทางจากสนามบินในโตเกียว (2026): นาริตะและฮาเนดะเข้าเมือง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/hakone-free-pass", title: "Hakone Free Pass 2026: ราคา คุ้มไหม" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ราคา 24/48/72 ชม. ¥1,000–¥2,000" },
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
