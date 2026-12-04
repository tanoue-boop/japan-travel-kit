import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import {
  amanohashidateAnswerCards,
  amanohashidateIneBayScenicTour,
  amanohashidateIneChionjiTour,
  amanohashidateIneFullDayTour,
  amanohashidateIneMiyamaKyotoTour,
  amanohashidateIneMiyamaTour,
  amanohashidateIneTwoDayPass,
  amanohashidateTripPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Thai edition of /guides/attractions/amanohashidate-ine-day-trip, added 2026-12-04 (task
// jtk-20261204-TR03). Mirrors the English page section by section: quick answer, same-day cards,
// tour vs DIY table, hour-by-hour plan, worth it, tour comparison, one day, getting there (with
// Kyoto vs Osaka), official fares, season, rain and children, booking and cancellation, trip prep,
// FAQ (5 in FAQPage + 7 more), tour picks, related guides and the closing banner. Every figure,
// date and source is the English page's (uminokyoto.jp, tankai.jp, amanohashidate.jp,
// ine-kankou.jp, westjr.co.jp, read 6 and 17 Nov 2026, rail re-read 4 Dec 2026); nothing
// first-hand. Title terms: อามาโนะฮาชิดาเตะ as on JR West's Thai page and
// enjoy-osaka-kyoto-kobe.com/th; อิเนะ / ฟุนายะ as on gltjp.com/th and trvlogue.com/th.
// No Klook ad id: the spare list was empty on 4 Dec 2026, so the links keep aid=119070.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/amanohashidate-ine-day-trip";
const TITLE = "อามาโนะฮาชิดาเตะ อิเนะ ฟุนายะ ไปเช้าเย็นกลับจากเกียวโต 2026: ทัวร์หรือเที่ยวเอง";
const H1 = "ทริปอามาโนะฮาชิดาเตะและอิเนะ ฟุนายะ ไปเช้าเย็นกลับจากเกียวโต (2026): ทัวร์หรือเที่ยวเอง และค่ารถไฟ";
const DESC =
  "จากเกียวโตไปอามาโนะฮาชิดาเตะ รถไฟด่วนพิเศษฮาชิดาเตะ 2 ชม. 14 นาที (เที่ยวเดียว ¥4,790 ไปกลับ ¥9,580) หรือรถบัส ¥3,400–3,900 ทัวร์รวมอิเนะใช้เวลา 9–11 ชม.";

const OWN = dateLabel("2026-11-06", LOCALE);
const NOW = dateLabel("2026-11-17", LOCALE);
const LAST_CHECKED = "2026-11-17";
const RAIL_CHECKED_ISO = "2026-12-04";
const RAIL_ONE_WAY = "¥4,790";
const RAIL_RETURN = "¥9,580";

const FULL_DAY_URL = klookFor(amanohashidateIneFullDayTour.url, LOCALE);
const BAY_URL = klookFor(amanohashidateIneBayScenicTour.url, LOCALE);
const CHIONJI_URL = klookFor(amanohashidateIneChionjiTour.url, LOCALE);
const MIYAMA_URL = klookFor(amanohashidateIneMiyamaTour.url, LOCALE);
const MIYAMA_KYOTO_URL = klookFor(amanohashidateIneMiyamaKyotoTour.url, LOCALE);
const TWO_DAY_PASS_URL = klookFor(amanohashidateIneTwoDayPass.url, LOCALE);

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const tourRows = [
  {
    url: FULL_DAY_URL,
    name: "ทัวร์อามาโนะฮาชิดาเตะและอิเนะ ฟุนายะ จากเกียวโต",
    from: "หลายเมือง เลือกเวลาออกเดินทางตอนชำระเงิน",
    time: "ระบุไว้ 07:30–18:30",
    stops: "วัดชิออนจิ เคเบิลคาร์อามาโนะฮาชิดาเตะ บ้านเรือนริมน้ำอิเนะ",
    tickets: "ค่าเคเบิลคาร์หรือโมโนเรลและเรืออิเนะต้องจ่ายเพิ่ม เว้นแต่แพ็กเกจของคุณรวมไว้",
    lunch: "ไม่รวม มีเวลาอิสระให้ซื้อเอง",
  },
  {
    url: BAY_URL,
    name: "ทัวร์อามาโนะฮาชิดาเตะ อิเนะ ฟุนายะ และอ่าวอิเนะ",
    from: "โอซาก้าหรือเกียวโต ขึ้นรถที่เมืองหนึ่งแล้วลงอีกเมืองหนึ่งได้",
    time: "10–11 ชั่วโมง",
    stops: "อามาโนะฮาชิดาเตะ บ้านเรือนริมน้ำอิเนะ เรือชมอ่าวอิเนะ",
    tickets: "แพ็กเกจหนึ่งรวมตั๋วทั้งสองอย่าง อีกแพ็กเกจให้ซื้อตั๋วจากไกด์",
    lunch: "ไม่ได้ระบุว่ารวม",
  },
  {
    url: CHIONJI_URL,
    name: "ทริปไปเช้าเย็นกลับทะเลเกียวโต พร้อมวัดชิออนจิ",
    from: "โอซาก้าหรือเกียวโต",
    time: "10.5 ชั่วโมง",
    stops: "อามาโนะฮาชิดาเตะ บ้านเรือนริมน้ำอิเนะ เรือชมอ่าวอิเนะ วัดชิออนจิ เลือกนั่ง Tango Sea Train เพิ่มได้",
    tickets: "ขึ้นอยู่กับแพ็กเกจ ถ้าทั้งเคเบิลคาร์และลิฟต์เก้าอี้ปิด จะคืนค่าเคเบิลคาร์",
    lunch: "บางแพ็กเกจมีอาหารขึ้นชื่อของท้องถิ่น",
  },
  {
    url: MIYAMA_URL,
    name: "แบบรวมหมู่บ้านหลังคามุงจากมิยามะ",
    from: "โอซาก้าหรือเกียวโต",
    time: "9–10 ชั่วโมง",
    stops: "อามาโนะฮาชิดาเตะ บ้านเรือนริมน้ำอิเนะ มิยามะ",
    tickets: "ดูหน้าจองตามวันที่คุณจะไป",
    lunch: "ดูหน้าจองตามวันที่คุณจะไป",
  },
  {
    url: MIYAMA_KYOTO_URL,
    name: "แบบรวมมิยามะ ออกจากเกียวโต",
    from: "ระบุว่าออกจากเกียวโต",
    time: "10 ชั่วโมง",
    stops: "อามาโนะฮาชิดาเตะ บ้านเรือนริมน้ำอิเนะ มิยามะ",
    tickets: "ดูหน้าจองตามวันที่คุณจะไป",
    lunch: "ดูหน้าจองตามวันที่คุณจะไป",
  },
];

const officialRows = [
  {
    stop: "เรือชมอ่าวอิเนะ",
    price: "ผู้ใหญ่ ¥1,200 อายุ 6–12 ปี ¥600 เด็กอายุต่ำกว่า 6 ปีฟรี 1 คนต่อผู้ใหญ่ 1 คน",
    hours: "9:00–16:00 ออกทุกต้นชั่วโมงและครึ่งชั่วโมง ตลอดปี ใช้เวลาประมาณ 25 นาที",
    note: "ขึ้นเรือที่ท่าเรือฮิเดะ (Hide) อาจงดให้บริการเมื่อลมแรง 10 เมตร/วินาที คลื่นสูง 0.8 เมตร หรือทัศนวิสัยต่ำกว่า 300 เมตร",
    source: "tankai.jp",
  },
  {
    stop: "เคเบิลคาร์และลิฟต์เก้าอี้สวนคาซามัตสึ",
    price: "ไปกลับ ผู้ใหญ่ ¥800 เด็ก ¥400",
    hours: "เคเบิลคาร์ 9:00–18:00 เดือนมีนาคมถึงตุลาคม ถึง 17:30 ในเดือนพฤศจิกายนและกุมภาพันธ์ ถึง 17:00 ในเดือนธันวาคมและมกราคม ลิฟต์เก้าอี้ 9:00–16:00 เดือนมีนาคมถึงพฤศจิกายน",
    note: "ตั้งแต่ 6 มกราคมถึงสิ้นเดือนกุมภาพันธ์ ลิฟต์เก้าอี้เปิดเฉพาะเสาร์อาทิตย์และวันหยุด 10:00–16:00 เคเบิลคาร์ใช้เวลาประมาณ 4 นาที",
    source: "tankai.jp",
  },
  {
    stop: "อามาโนะฮาชิดาเตะ วิวแลนด์",
    price: "ผู้ใหญ่ ¥1,000 นักเรียนประถม ¥500",
    hours: "1 ตุลาคมถึง 15 พฤศจิกายน: เปิด 9:00 ขายตั๋วใบสุดท้าย 17:00 เปิดถึง 17:30 ส่วน 16 พฤศจิกายนถึง 15 กุมภาพันธ์: 9:00–16:30 ไม่มีวันปิดทำการประจำ",
    note: "เดินจากสถานีอามาโนะฮาชิดาเตะประมาณ 7 นาที วันที่ 18 พฤศจิกายน ลิฟต์เก้าอี้หยุดตั้งแต่ 15:00 และวันที่ 19 พฤศจิกายนเริ่ม 11:00 ส่วนโมโนเรลเปิดตามปกติ",
    source: "amanohashidate.jp",
  },
];

const routeRows = [
  {
    route: "แนะนำ: สถานีเกียวโต → อามาโนะฮาชิดาเตะ รถไฟด่วนพิเศษฮาชิดาเตะ",
    time: "2 ชั่วโมง 14 นาที ไม่ต้องเปลี่ยนขบวน",
    fare: "ผู้ใหญ่ ¥4,790 เด็ก ¥2,400 แบบระบุที่นั่ง (ตัวอย่างอ้างอิง)",
    source: "uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "สถานีเกียวโต → อามาโนะฮาชิดาเตะ รถบัสทางด่วนทังไค",
    time: "2 ชั่วโมง 5 นาที (07:20 → 09:25) วันละ 6 รอบไปกลับ",
    fare: "ผู้ใหญ่ ¥3,400–¥3,900 ตามวัน เด็ก ¥1,800",
    source: "tankai.jp",
    checked: NOW,
  },
  {
    route: "สถานีอามาโนะฮาชิดาเตะ → อิเนะ รถบัสด่วนท่องเที่ยว (1 ต.ค.–20 ธ.ค. 2026)",
    time: "ออก 09:50 10:50 12:50 ออกจากอิเนะกลับ 12:30 14:30 15:50",
    fare: "เที่ยวเดียว ¥1,200 (เด็กครึ่งราคา) ตั๋ว 1 วันสำหรับรถบัสสายนี้ ¥1,500",
    source: "uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "สถานีอามาโนะฮาชิดาเตะ → อิเนะ รถบัสประจำทางทังไค",
    time: "ประมาณ 1 ชั่วโมง ขึ้นสายที่ไปคามาอิริหรืออิเนะยูบินเกียวกุมาเอะ",
    fare: "ดูตารางค่าโดยสารของผู้ให้บริการ",
    source: "tankai.jp และ uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "เกียวโต → อิเนะ ด้วยรถไฟและรถบัส ตั้งแต่ต้นทางถึงปลายทาง",
    time: "ประมาณ 3 ชั่วโมง (จากโอซาก้าประมาณ 3.5 ชั่วโมง)",
    fare: "รวมค่าโดยสารของแต่ละช่วงข้างบน",
    source: "ine-kankou.jp",
    checked: NOW,
  },
];

/** Table 1: tour against the two do-it-yourself routes, one adult, Kyoto return. */
const tourVsSelfRows = [
  {
    item: "สรุป",
    tour: "ดีที่สุดสำหรับ 1 วัน: ได้ทั้งสองที่และเรือ โดยไม่ต้องคอยดูตารางเวลารถ",
    bus: "ถูกที่สุดถ้าไปเอง ใช้ได้ถึง 20 ธ.ค. 2026 ระหว่างที่รถบัสด่วนยังวิ่ง",
    train: "ยืดหยุ่นที่สุดถ้าไปเอง เหมาะที่สุดถ้าค้างคืนในพื้นที่",
  },
  {
    item: "เกียวโต → อิเนะ",
    tour: "รถบัสคันเดียว แวะอามาโนะฮาชิดาเตะระหว่างทาง",
    bus: "รถบัสทางด่วน 2 ชม. 5 นาที แล้วต่อรถบัสด่วนรอบ 09:50 หรือ 10:50",
    train: "รถไฟด่วนพิเศษ 2 ชม. 14 นาที แล้วต่อรถบัสประจำทางประมาณ 1 ชั่วโมง รวมประมาณ 3 ชั่วโมง",
  },
  {
    item: "ระยะเวลาทั้งวัน",
    tour: "9–11 ชั่วโมงตามหน้าจอง (07:30 ถึงประมาณ 17:30 สำหรับทัวร์อ่าวอิเนะ)",
    bus: "07:20 ถึง 18:30 หรือ 19:20 กลับถึงสถานีเกียวโต",
    train: "ขึ้นอยู่กับขบวนที่เลือก ประมาณ 6 ชั่วโมงเป็นเวลาเดินทาง",
  },
  {
    item: "ค่าเดินทาง ผู้ใหญ่ไปกลับ",
    tour: "รวมในราคาทัวร์ ตรวจสอบหน้าจองตามวันที่คุณจะไป",
    bus: "¥8,300–¥9,300 (รถบัสเที่ยวละ ¥3,400–¥3,900 + ตั๋ว 1 วันรถบัสด่วน ¥1,500)",
    train: "รถไฟ ¥9,580 (เที่ยวละ ¥4,790) + รถบัสไปอิเนะ",
  },
  {
    item: "เปลี่ยนรถต่อเที่ยว",
    tour: "ไม่ต้องเปลี่ยน",
    bus: "1 ครั้ง (สถานีอามาโนะฮาชิดาเตะ)",
    train: "1 ครั้ง (สถานีอามาโนะฮาชิดาเตะ)",
  },
  {
    item: "เรือชมอ่าวอิเนะ (¥1,200)",
    tour: "บางแพ็กเกจรวม บางแพ็กเกจเป็นตัวเลือกเสริม",
    bus: "จ่ายที่ท่าเรือฮิเดะ",
    train: "จ่ายที่ท่าเรือฮิเดะ",
  },
];

/** Table 2: one day, by the clock. */
const dayPlanRows = [
  {
    time: "ทั้งวัน",
    self: "07:20–18:30 จากสถานีเกียวโต ด้วยรถบัสทางด่วนและรถบัสด่วน",
    tour: "07:30 ถึงประมาณ 17:30 ที่สถานีเกียวโต (ประมาณ 18:30 ที่โดทงโบริ)",
  },
  {
    time: "07:20",
    self: "รถบัสทางด่วนออกจากสถานีเกียวโต (จุดขึ้นรถบัส C2)",
    tour: "ออกเดินทาง 07:30",
  },
  {
    time: "09:25",
    self: "ถึงสถานีอามาโนะฮาชิดาเตะ วิวแลนด์เดินประมาณ 7 นาที วัดชิออนจิประมาณ 5 นาที",
    tour: "รถบัสมุ่งหน้าไปอามาโนะฮาชิดาเตะ",
  },
  {
    time: "10:50",
    self: "รถบัสด่วนท่องเที่ยวไปอิเนะ (มีรอบ 09:50 และ 12:50 ด้วย)",
    tour: "แวะอามาโนะฮาชิดาเตะ",
  },
  {
    time: "ช่วงเที่ยง",
    self: "อิเนะ: บ้านเรือนริมน้ำ อาหารกลางวัน และเรือชมอ่าวอิเนะ 25 นาทีจากท่าเรือฮิเดะ (ทุก 30 นาที ลำสุดท้าย 16:00)",
    tour: "บ้านเรือนริมน้ำอิเนะ เรือชมอ่าวอิเนะประมาณ 13:30",
  },
  {
    time: "14:30",
    self: "รถบัสด่วนออกจากอิเนะกลับ (คันสุดท้าย 15:50)",
    tour: "รถบัสเดินทางกลับ",
  },
  {
    time: "16:20",
    self: "รถบัสทางด่วนจากสถานีอามาโนะฮาชิดาเตะ ถึงสถานีเกียวโต 18:30 (คันถัดไป 17:10 → 19:20)",
    tour: "ถึงสถานีเกียวโตประมาณ 17:30",
  },
];

/** Table 3: Kyoto or Osaka as the start. */
const fromCityRows = [
  {
    item: "สรุป",
    kyoto: "เริ่มง่ายกว่า: มีรถไฟตรงและรถบัส 07:20",
    osaka: "นั่งรถไฟหรือไปกับทัวร์ รถบัสคันแรกถึงช้าเกินกว่าจะไปอิเนะทัน",
  },
  {
    item: "รถไฟด่วนพิเศษ",
    kyoto: "ฮาชิดาเตะ 2 ชม. 14 นาที ไม่ต้องเปลี่ยนขบวน ¥4,790",
    osaka: "โคโนะโทริ แล้วต่อฮาชิดาเตะ 2 ชม. 28 นาที เปลี่ยนขบวนที่ฟุกุจิยามะ ¥5,680",
  },
  {
    item: "รถบัสทางด่วน",
    kyoto: "2 ชม. 5 นาที 07:20 → 09:25 ¥3,400–¥3,900",
    osaka: "09:30 จากฮันคิวซัมบังไง → 12:18 คันสุดท้ายเดินทางกลับ 16:45 ¥3,400–¥3,900",
  },
  {
    item: "ไปอิเนะด้วยรถไฟและรถบัส",
    kyoto: "ประมาณ 3 ชั่วโมง",
    osaka: "ประมาณ 3 ชั่วโมง 30 นาที",
  },
  {
    item: "ทัวร์ 1 วัน",
    kyoto: "มีทัวร์ออกจากเกียวโต",
    osaka: "มีทัวร์ออกจากโอซาก้า ทัวร์อ่าวอิเนะให้ขึ้นรถที่เมืองหนึ่งแล้วลงอีกเมืองหนึ่งได้",
  },
];

const SOURCES = [
  "https://www.uminokyoto.jp/feature/detail.php?spid=85",
  "https://www.tankai.jp/highwaybus/kyotoline/",
  "https://www.tankai.jp/highwaybus/osakaline/",
  "https://www.uminokyoto.jp/news/detail.php?nid=1247",
  "https://www.tankai.jp/routebus/timetable/",
  "https://www.tankai.jp/trip/ineboat/",
  "https://www.ine-kankou.jp/access",
];

/** The five questions in FAQPage. The rest stay on the page under "More questions". */
const faqItems: FaqItem[] = [
  {
    q: "จากเกียวโตไปอามาโนะฮาชิดาเตะอย่างไร?",
    a: `นั่งรถไฟด่วนพิเศษฮาชิดาเตะจากสถานีเกียวโต ใช้เวลา 2 ชั่วโมง 14 นาที ไม่ต้องเปลี่ยนขบวน ราคาประมาณ ¥4,790 แบบระบุที่นั่ง ตามตัวอย่างอ้างอิงในเว็บไซต์ท่องเที่ยวของภูมิภาค รถบัสทางด่วนทังไคถูกกว่าและเร็วพอ ๆ กัน ใช้เวลา 2 ชั่วโมง 5 นาทีจากสถานีเกียวโตถึงสถานีอามาโนะฮาชิดาเตะ ราคา ¥3,400 ถึง ¥3,900 ตามวัน มีวันละ 6 รอบไปกลับ คันแรกออก 07:20 ถึง 09:25 ตรวจสอบเมื่อ ${NOW}`,
  },
  {
    q: "เที่ยวอามาโนะฮาชิดาเตะและอิเนะในวันเดียวได้ไหม?",
    a: `ได้ ทัวร์ไปเช้าเย็นกลับพาไปทั้งสองที่พร้อมเรือชมอ่าวอิเนะ ใช้เวลา 9 ถึง 11 ชั่วโมงจากเกียวโตหรือโอซาก้า ถ้าไปเองจากเกียวโต ใช้รถไฟและรถบัสประมาณเที่ยวละ 3 ชั่วโมง จนถึงวันที่ 20 ธันวาคม 2026 มีรถบัสด่วนท่องเที่ยวออกจากสถานีอามาโนะฮาชิดาเตะไปอิเนะเวลา 09:50 10:50 และ 12:50 และออกจากอิเนะกลับเวลา 12:30 14:30 และ 15:50 (เที่ยวเดียว ¥1,200) ถ้านั่งรถบัสทางด่วน 07:20 จากเกียวโตและรถบัส 16:20 เดินทางกลับ ก็เที่ยวได้เต็มวัน เรือชมอ่าวอิเนะลำสุดท้ายออก 16:00 ตรวจสอบเมื่อ ${NOW}`,
  },
  {
    q: "ทัวร์อามาโนะฮาชิดาเตะ 1 วันคุ้มไหม?",
    a: `ถ้ามีแค่วันเดียว คุ้ม เพราะส่วนที่ยากคืออิเนะ ที่นั่นไม่มีรถไฟ และถ้าไปเอง ต้องวางแผนทั้งวันตามรถบัสที่มีไม่กี่รอบ ทัวร์พาไปอามาโนะฮาชิดาเตะ บ้านเรือนริมน้ำอิเนะ ฟุนายะ และส่วนใหญ่รวมเรือชมอ่าวอิเนะ โดยไม่ต้องเปลี่ยนรถ ใช้เวลา 9 ถึง 11 ชั่วโมง ราคาทัวร์เปลี่ยนตามวัน จึงควรตรวจสอบหน้าจอง ถ้าไปเองด้วยรถบัส ค่าเดินทางประมาณ ¥8,300 ถึง ¥9,300 ยังไม่รวมค่าเรือ ¥1,200 เหมาะถ้าอยากใช้เวลาที่แต่ละที่นานขึ้นหรือจะค้างคืน`,
  },
  {
    q: "เรือชมอ่าวอิเนะใช้เวลานานแค่ไหน?",
    a: `ประมาณ 25 นาทีรอบอ่าวอิเนะ เรือออกจากท่าเรือฮิเดะทุกต้นชั่วโมงและครึ่งชั่วโมง ตั้งแต่ 9:00 ถึง 16:00 ทุกวันตลอดปี ราคาผู้ใหญ่ ¥1,200 อายุ 6 ถึง 12 ปี ¥600 และเด็กอายุต่ำกว่า 6 ปีฟรี 1 คนต่อผู้ใหญ่ 1 คน ถ้าไปเอง (ไม่ใช่หมู่คณะ) ไม่ต้องจองล่วงหน้า เรืออาจงดให้บริการเมื่อลมแรง 10 เมตร/วินาที คลื่นสูง 0.8 เมตร หรือทัศนวิสัยต่ำกว่า 300 เมตร ตรวจสอบเมื่อ ${NOW}`,
  },
  {
    q: "อามาโนะฮาชิดาเตะในฤดูหนาวเป็นอย่างไร?",
    a: `คนน้อยลง และเวลาเปิดสั้นลง เคเบิลคาร์คาซามัตสึเปิดถึง 17:00 ในเดือนธันวาคมและมกราคม ลิฟต์เก้าอี้เปิด 10:00 ถึง 16:00 ระหว่าง 1 ธันวาคมถึง 5 มกราคม จากนั้นเปิดเฉพาะเสาร์อาทิตย์และวันหยุดจนถึงสิ้นเดือนกุมภาพันธ์ วิวแลนด์ปิด 16:30 ตั้งแต่ 16 พฤศจิกายนถึง 15 กุมภาพันธ์ เรือชมอ่าวอิเนะให้บริการตลอดปี รถบัสด่วนท่องเที่ยวไปอิเนะสิ้นสุดวันที่ 20 ธันวาคม 2026 หลังจากนั้นถ้าไปเองต้องใช้รถบัสประจำทาง หิมะเป็นสิ่งที่จองไม่ได้ จึงควรเลือกฤดูหนาวเพราะบรรยากาศเงียบสงบ ไม่ใช่เพราะหวังว่าจะได้เห็นหิมะขาวแน่นอน`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "อามาโนะฮาชิดาเตะคุ้มที่จะไปเช้าเย็นกลับจากเกียวโตไหม?",
    a: `คุ้ม ถ้าไปอิเนะด้วยและยอมรับว่าเป็นวันที่ยาว อามาโนะฮาชิดาเตะเป็นสันทรายยาว 3.6 กม. ที่มีต้นสนปกคลุม และ JR West นับต้นสนได้มากกว่า 5,000 ต้น เมื่อรวมกับบ้านเรือนริมน้ำประมาณ 230 หลังที่อิเนะ คุณจะได้เห็นอีกด้านของจังหวัดเกียวโตที่ในตัวเมืองไม่มี สิ่งที่ต้องแลกคือเวลา รถไฟด่วนพิเศษใช้เวลาเที่ยวละ 2 ชั่วโมง 14 นาที หรือทัวร์ใช้เวลา 9 ถึง 11 ชั่วโมง ถ้ามีเวลาในเกียวโตแค่ 2 วัน ให้เที่ยวในเมือง ถ้ามี 3 วันขึ้นไป ที่นี่เป็นตัวเลือกที่ดีสำหรับวันที่เหลือ ตรวจสอบเมื่อ ${OWN}`,
  },
  {
    q: "จากอามาโนะฮาชิดาเตะไปอิเนะอย่างไร?",
    a: `จนถึงวันที่ 20 ธันวาคม 2026 นั่งรถบัสด่วนท่องเที่ยวจากสถานีอามาโนะฮาชิดาเตะเวลา 09:50 10:50 หรือ 12:50 (เที่ยวเดียว ¥1,200 หรือตั๋ว 1 วันสำหรับรถบัสสายนี้ ¥1,500) ไม่ว่าช่วงไหนของปี ก็นั่งรถบัสประจำทางทังไคสายที่ไปคามาอิริหรืออิเนะยูบินเกียวกุมาเอะได้ ใช้เวลาประมาณ 1 ชั่วโมงตามเว็บไซต์ท่องเที่ยวของภูมิภาคและตารางเวลาของทังไค เมื่อเดินทางกลับ รถบัสด่วนออกจากอิเนะเวลา 12:30 14:30 และ 15:50 ตรวจสอบเมื่อ ${NOW}`,
  },
  {
    q: "ช่วงไหนดีที่สุดสำหรับเที่ยวอามาโนะฮาชิดาเตะ?",
    a: `ไม่มีเดือนไหนดีที่สุดเพียงเดือนเดียว JR West บรรยายว่าฤดูใบไม้ผลิมีซากุระ ฤดูร้อนมีต้นสนเขียวขจี ฤดูใบไม้ร่วงมีใบไม้เปลี่ยนสี และฤดูหนาวมีหิมะ เรื่องที่ต้องคิดในทางปฏิบัติคือเวลาเปิดในฤดูหนาว เคเบิลคาร์เปิดตลอดปีแต่ปิด 17:00 ในเดือนธันวาคมและมกราคม วิวแลนด์ปิด 16:30 ตั้งแต่ 16 พฤศจิกายนถึง 15 กุมภาพันธ์ และตั้งแต่ 6 มกราคมถึงสิ้นเดือนกุมภาพันธ์ ลิฟต์เก้าอี้คาซามัตสึเปิดเฉพาะเสาร์อาทิตย์และวันหยุด หิมะเป็นสิ่งที่จองไม่ได้ จึงควรเลือกฤดูหนาวเพราะบรรยากาศเงียบสงบ มากกว่าหวังว่าจะได้เห็นหิมะขาวแน่นอน ตรวจสอบเมื่อ ${OWN}`,
  },
  {
    q: "ถ้าฝนตกจะเป็นอย่างไร?",
    a: `ทริปส่วนใหญ่ยังเป็นไปตามปกติ แต่มองเห็นวิวจากจุดชมวิวได้น้อยลง ฝนอย่างเดียวไม่ได้อยู่ในเงื่อนไขงดให้บริการที่เรือชมอ่าวอิเนะประกาศไว้ ซึ่งได้แก่ลมแรง 10 เมตร/วินาที คลื่นสูง 0.8 เมตร และทัศนวิสัยต่ำกว่า 300 เมตร ลิฟต์เก้าอี้คาซามัตสึอาจหยุดเพราะสภาพอากาศหรือการซ่อมบำรุง และลิฟต์เก้าอี้ของวิวแลนด์ก็มีประกาศหยุดให้บริการของตัวเอง เงื่อนไขการคืนเงินของแต่ละหน้าจองไม่เหมือนกัน หน้าหนึ่งให้เปลี่ยนวันหรือคืนเงินเต็มจำนวนถ้าผู้ให้บริการยกเลิกเพราะสภาพอากาศรุนแรง อีกหน้าหนึ่งระบุว่าทัวร์ที่ถูกยกเลิกบางส่วนจะไม่คืนเงิน ควรอ่านข้อความในหน้าจองที่คุณจะจอง`,
  },
  {
    q: "ไปเช้าเย็นกลับกับเด็กได้ไหม?",
    a: `ได้ แต่เรื่องที่ต้องคิดจริง ๆ คือความยาวของวัน ให้คาดไว้ 9 ถึง 11 ชั่วโมง ส่วนใหญ่อยู่บนรถบัส เรือราคา ¥600 สำหรับอายุ 6 ถึง 12 ปี และเด็กอายุต่ำกว่า 6 ปีฟรี 1 คนต่อผู้ใหญ่ 1 คน เคเบิลคาร์ไปกลับสำหรับเด็ก ¥400 วิวแลนด์ราคา ¥500 สำหรับนักเรียนประถม และมีชิงช้าสวรรค์ จึงเป็นจุดชมวิวที่ไปกับเด็กได้ง่ายกว่า ควรตรวจสอบกฎของทัวร์ก่อน หน้าจองทัวร์อามาโนะฮาชิดาเตะและอิเนะ ฟุนายะ จากเกียวโต ให้เด็กอายุ 0 ถึง 2 ปีนั่งฟรีโดยไม่มีที่นั่ง และคิดราคาผู้ใหญ่ตั้งแต่อายุ 2 ปี`,
  },
  {
    q: "ทัวร์เหล่านี้มีเงื่อนไขการยกเลิกอย่างไร?",
    a: `หน้าจองระบุว่ายกเลิกฟรีถ้าแจ้งล่วงหน้า 24 หรือ 48 ชั่วโมงก่อนวันทำกิจกรรม ขึ้นอยู่กับทัวร์ บางหน้าจองของเส้นทางมิยามะกำหนด 48 ชั่วโมง มาสายหรือไม่มาตามนัดจะไม่ได้เงินคืน และมีอย่างน้อยหนึ่งหน้าจองที่ออกจากเกียวโตซึ่งจะยกเลิกทัวร์ถ้าผู้เข้าร่วมไม่ถึง 10 คน โดยเสนอให้เปลี่ยนเวลาหรือคืนเงิน ทั้งหมดนี้เป็นเงื่อนไขของหน้าจองที่ตรวจสอบเมื่อ ${OWN} ควรอ่านเงื่อนไขที่แสดงสำหรับวันที่คุณจะไปก่อนชำระเงิน`,
  },
  {
    q: "Kansai WIDE Area Pass ใช้ไปอามาโนะฮาชิดาเตะได้ไหม?",
    a: `JR West ระบุอามาโนะฮาชิดาเตะเป็นจุดหมายหนึ่งของพาสนี้ (5 วัน ¥12,000) และแผนที่พาสซึ่งตรวจสอบเมื่อ 3 ธ.ค. 2026 แสดงรถไฟเกียวโตทังโกะจากฟุกุจิยามะและนิชิไมซูรุถึงอามาโนะฮาชิดาเตะอยู่ในพื้นที่ที่ใช้ได้ ส่วนรถบัสประจำทางไปอิเนะต้องจ่ายค่าโดยสารแยก`,
  },
];

const SAME_DAY_TH: Partial<KlookSameDayCard>[] = [
  {
    label: "โรงแรมย่านสถานีเกียวโต",
    kind: "โรงแรม",
    ctaLabel: "ดูโรงแรมย่านสถานีเกียวโตบน Klook →",
    why: "รถบัสทางด่วน 07:20 และรถไฟด่วนพิเศษออกจากสถานีเกียวโต และทัวร์อ่าวอิเนะระบุว่ากลับถึงที่นั่นประมาณ 17:30 คืนก่อนเดินทางจึงควรพักในระยะเดินถึงสถานี",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    kind: "eSIM",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ถ้าไปเอง ทั้งวันขึ้นอยู่กับรถบัส 3 รอบที่ออกจากอิเนะ ถ้าไปกับทัวร์ ต้องหารถบัสที่จุดนัดพบให้เจอ ทั้งสองอย่างต้องใช้โทรศัพท์",
  },
];
const sameDayCards: KlookSameDayCard[] = amanohashidateAnswerCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_TH[i] ?? {}),
);

const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "โรงแรมย่านสถานีเกียวโต",
    ctaLabel: "ดูโรงแรมย่านสถานีเกียวโต →",
    why: "ทัวร์ที่ระบุไว้ออกเดินทางประมาณ 7:30 และรถไฟกับรถบัสทางด่วนก็ออกจากที่นี่ ที่พักคืนก่อนเดินทางจึงกำหนดว่าคุณต้องตื่นเช้าแค่ไหน",
  },
  {
    label: "ตั๋วชินคันเซ็นโตเกียว → เกียวโต",
    ctaLabel: "ดูตั๋วโตเกียว → เกียวโต →",
    why: "วันทัวร์เริ่มเช้าและกลับถึงตัวเมืองประมาณ 17:30 ถึง 18:30 ถ้ามาจากโตเกียวจึงต้องเดินทางมาถึงตั้งแต่วันก่อน",
  },
  {
    label: "ตั๋วรถไฟด่วนสนามบิน JR Haruka",
    ctaLabel: "ดูตั๋ว Haruka →",
    why: "ถ้ามาจากสนามบินคันไซ เป็นทางตรงไปย่านสถานีเกียวโตในคืนก่อนวันทัวร์",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    why: "จุดนัดพบตอน 7:30 หาไม่ง่าย และถ้าไปเอง รถบัสไปอิเนะก็เป็นตารางเวลาที่คุณต้องเปิดดูในโทรศัพท์",
  },
];
const tripPrepItems: KlookTripPrepItem[] = amanohashidateTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_TH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
    title: "ทัวร์อามาโนะฮาชิดาเตะและอิเนะ ฟุนายะ จากเกียวโต 1 วันเต็ม",
    desc: "ทัวร์รถบัสแบบกลุ่ม แวะวัดชิออนจิ เคเบิลคาร์อามาโนะฮาชิดาเตะ และมีเวลาอิสระรอบบ้านเรือนริมน้ำอิเนะ ระบุเวลา 07:30–18:30 และเรือชมอ่าวอิเนะเป็นตัวเลือกเสริม",
  }),
  withKlookLocale(amanohashidateIneBayScenicTour, LOCALE, {
    title: "ทัวร์ชมวิวอามาโนะฮาชิดาเตะ อิเนะ ฟุนายะ และอ่าวอิเนะ 1 วัน",
    desc: "ออกจากโอซาก้าหรือเกียวโต ขึ้นรถที่เมืองหนึ่งแล้วลงอีกเมืองหนึ่งได้ และมีแพ็กเกจที่รวมตั๋วเคเบิลคาร์และเรือชมอ่าวอิเนะ",
  }),
  withKlookLocale(amanohashidateIneChionjiTour, LOCALE, {
    title: "ทริปไปเช้าเย็นกลับทะเลเกียวโต: อามาโนะฮาชิดาเตะ อิเนะ และวัดชิออนจิ",
    desc: "10.5 ชั่วโมงจากโอซาก้าหรือเกียวโต พร้อมเรือชมอ่าวอิเนะและวัดชิออนจิ เลือกนั่ง Tango Sea Train เพิ่มได้ และบางแพ็กเกจมีอาหารขึ้นชื่อของท้องถิ่น",
  }),
  withKlookLocale(amanohashidateIneMiyamaTour, LOCALE, {
    title: "ทริปไปเช้าเย็นกลับ อามาโนะฮาชิดาเตะ อิเนะ ฟุนายะ และหมู่บ้านหลังคามุงจากมิยามะ",
    desc: "3 จุดแวะใน 9 ถึง 10 ชั่วโมง: สันทราย บ้านเรือนริมน้ำ และหมู่บ้านหลังคามุงจากมิยามะ ออกจากโอซาก้าหรือเกียวโต",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ทริปอามาโนะฮาชิดาเตะและอิเนะ" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThAmanohashidateIneDayTripPage({ updated }: { updated: PageUpdated }) {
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
            สันทรายที่มีต้นสนเรียงราย และอ่าวที่มีบ้านเรือนริมน้ำริมทะเลญี่ปุ่น ส่วนที่ยากที่สุดคือการเดินทางชั่วโมงสุดท้าย คู่มือนี้จึงเน้นเรื่องนั้นเป็นหลัก
          </p>
          <div className={styles.heroBadges}>
            {["ค่าโดยสารและเวลาเปิดอย่างเป็นทางการ พร้อมวันที่ตรวจสอบ", "ตารางเทียบทัวร์กับรถไฟ", "แผนการเดินทางรายชั่วโมง", "จากเกียวโตหรือโอซาก้า"].map((t) => (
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
            <p className={styles.verdictText}>
              <strong>จากเกียวโต อามาโนะฮาชิดาเตะใช้เวลา 2 ชั่วโมง 14 นาทีด้วยรถไฟด่วนพิเศษฮาชิดาเตะ (Hashidate) เที่ยวเดียว {RAIL_ONE_WAY} ไปกลับ {RAIL_RETURN} แบบระบุที่นั่ง</strong> ส่วนทัวร์อามาโนะฮาชิดาเตะและอิเนะไปเช้าเย็นกลับใช้เวลา <strong>9 ถึง 11 ชั่วโมง</strong> ตั้งแต่ออกเดินทางจนกลับถึงจุดเริ่มต้น และบางแพ็กเกจต้องจ่ายค่าเรือและเคเบิลคาร์เพิ่ม ถ้าไปเองด้วยรถบัสทางด่วน ค่าเดินทางประมาณ ¥8,300–¥9,300 บวกค่าเรือชมอ่าวอิเนะ ¥1,200 (Umi no Kyoto และทังไค ตรวจสอบล่าสุด: {RAIL_CHECKED_ISO})
            </p>
            <p className={styles.verdictText}>
              <strong>อามาโนะฮาชิดาเตะ</strong> อยู่ห่างจากสถานีเกียวโต <strong>2 ชั่วโมง 14 นาที</strong> ด้วยรถไฟด่วนพิเศษฮาชิดาเตะโดยไม่ต้องเปลี่ยนขบวน (ประมาณ <strong>¥4,790</strong>) หรือ 2 ชั่วโมง 5 นาทีด้วยรถบัสทางด่วนทังไค (Tankai) (<strong>¥3,400–¥3,900</strong>) จากนั้นไป<strong>อิเนะ</strong>ต่ออีกประมาณ 1 ชั่วโมงด้วยรถบัสประจำทางทังไค หรือรถบัสด่วนท่องเที่ยวราคา <strong>¥1,200</strong> ที่วิ่งวันละ 3 รอบจนถึงวันที่ 20 ธันวาคม 2026 <strong>ทัวร์อามาโนะฮาชิดาเตะ 1 วัน</strong>จากเกียวโตหรือโอซาก้าพาไปทั้งสันทราย อิเนะ ฟุนายะ (บ้านเรือนริมน้ำแบบฟุนายะ) และเรือชมอ่าวอิเนะ 25 นาที (<strong>¥1,200</strong>) ภายใน <strong>9 ถึง 11 ชั่วโมง</strong> โดยไม่ต้องเปลี่ยนรถ จึงเป็นทางเลือกที่ง่ายกว่าสำหรับวันเดียว ตรวจสอบเมื่อ {NOW}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ทัวร์อามาโนะฮาชิดาเตะและอิเนะ →
              </KlookLink>
              <KlookLink href={BAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ทัวร์ที่รวมตั๋วเรือ →
              </KlookLink>
            </div>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>รถไฟจากเกียวโต</p>
                <p className={styles.verdictStatValue}>2 ชม. 14 นาทีถึงอามาโนะฮาชิดาเตะ</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ทัวร์ 1 วัน</p>
                <p className={styles.verdictStatValue}>9–11 ชั่วโมงจากเกียวโตหรือโอซาก้า</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เรือชมอ่าวอิเนะ</p>
                <p className={styles.verdictStatValue}>¥1,200 ประมาณ 25 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เกียวโตไปอิเนะแบบไปเอง</p>
                <p className={styles.verdictStatValue}>ประมาณเที่ยวละ 3 ชั่วโมง</p>
              </div>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="จองสิ่งที่ต้องใช้ในวันเที่ยวอามาโนะฮาชิดาเตะ" cards={sameDayCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ทัวร์หรือรถไฟ</span>
          <h2 className={styles.sectionTitle}>ทัวร์อามาโนะฮาชิดาเตะ 1 วันคุ้มไหม หรือควรนั่งรถไฟไปเอง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ถ้ามีวันเดียว ให้จองทัวร์ เพราะเป็นวิธีเดียวที่ได้เห็นอามาโนะฮาชิดาเตะ อิเนะ ฟุนายะ และนั่งเรือชมอ่าวอิเนะ โดยไม่ต้องเปลี่ยนรถหรือคอยดูตารางรถบัส ถ้าไปเองด้วยรถบัส ค่าเดินทางประมาณ ¥8,300 ถึง ¥9,300 เหมาะกับคนที่อยากเที่ยวแบบไม่รีบหรือค้างคืนในพื้นที่
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "ทัวร์ 1 วัน", "ไปเอง: รถบัสทางด่วน + รถบัสด่วน", "ไปเอง: รถไฟด่วนพิเศษ + รถบัสประจำทาง"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourVsSelfRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.tour}</strong> : row.tour}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bus}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.train}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} ที่มาอย่างเป็นทางการ:{" "}
            {SOURCES.slice(0, 2).concat(SOURCES[3], SOURCES[5]).map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? " " : ""}
              </span>
            ))}{" "}
            ระยะเวลาทัวร์และสิ่งที่รวมเป็นข้อมูลจากหน้าจองของ Klook ที่ตรวจสอบเมื่อ {OWN} ราคาสำหรับวันที่คุณจะไปดูได้ในหน้าจอง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูทัวร์อามาโนะฮาชิดาเตะ 1 วัน →
            </KlookLink>
            <KlookLink href={BAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์ที่รวมเรือชมอ่าวอิเนะ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>แผนการเดินทาง</span>
          <h2 className={styles.sectionTitle}>แผนการเดินทางอามาโนะฮาชิดาเตะและอิเนะ 1 วันเป็นอย่างไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ถ้าไปเอง ให้ออกจากสถานีเกียวโตด้วยรถบัสทางด่วน 07:20 และกลับถึง 18:30 ส่วนทัวร์ใช้เวลาประมาณ 07:30 ถึง 17:30 จนถึงวันที่ 20 ธันวาคม 2026 รถบัสด่วนไปอิเนะทำให้เที่ยวเองได้โดยไม่ต้องมีรถยนต์
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เวลา", "ไปเอง (ถึง 20 ธ.ค. 2026)", "ทัวร์อ่าวอิเนะ 1 วัน (ตามหน้าจอง)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dayPlanRows.map((row, i) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.time}</strong> : row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.self}</strong> : row.self}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tour}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} เวลารถบัสจาก <a href={SOURCES[1]} target="_blank" rel="noopener noreferrer">tankai.jp</a> (ตารางเวลาปรับปรุงเมื่อ 1 ตุลาคม 2026) และ<a href={SOURCES[3]} target="_blank" rel="noopener noreferrer">ประกาศของ Kyoto by the Sea DMO</a> ข้อมูลเรือจาก <a href={SOURCES[5]} target="_blank" rel="noopener noreferrer">tankai.jp</a> คอลัมน์ทัวร์มาจากหน้าจองทัวร์อ่าวอิเนะที่ตรวจสอบเมื่อ {OWN} หลังวันที่ 20 ธันวาคม ให้ใช้รถบัสประจำทางไปอิเนะ และตรวจสอบเวลาวันธรรมดาและวันหยุดในตารางเวลาของทังไค
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>อามาโนะฮาชิดาเตะคุ้มที่จะไปเช้าเย็นกลับจากเกียวโตไหม?</h2>
          <p className={styles.bodyText}>
            คุ้ม ถ้าคุณมีวันว่างและไปอิเนะด้วย ตามตัวเลขของ JR West อามาโนะฮาชิดาเตะเป็นสันทรายยาวประมาณ <strong>3.6 กม.</strong> มีต้นสนมากกว่า <strong>5,000 ต้น</strong> และอิเนะมีบ้านเรือนริมน้ำประมาณ <strong>230 หลัง</strong> เรียงรายรอบอ่าว ทั้งสองที่ไม่เหมือนสิ่งใดในตัวเมืองเกียวโต และนั่นคือเหตุผลที่ควรไป
          </p>
          <p className={styles.bodyText}>
            สิ่งที่ต้องแลกคือระยะทาง ถ้ามีเวลาในเกียวโต 2 วัน ให้เที่ยวในเมืองตาม<Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en">แผนเที่ยวเกียวโต 2 วัน (ภาษาอังกฤษ)</Link> ถ้ามี 3 วันขึ้นไป ทริปนี้ใช้แทนนาราหรืออุจิในวันที่เหลือของ<Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en">แผนเที่ยวเกียวโต 3 วัน (ภาษาอังกฤษ)</Link>ได้
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบทัวร์</span>
          <h2 className={styles.sectionTitle}>ควรจองทัวร์อามาโนะฮาชิดาเตะและอิเนะแบบไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ถ้าอยากได้แบบธรรมดาที่สุด ให้เริ่มจากทัวร์อามาโนะฮาชิดาเตะและอิเนะ ฟุนายะ จากเกียวโต ถ้าอยากให้เรื่องตั๋วเรียบร้อยตั้งแต่ก่อนเดินทาง หรือต้องการจบทริปที่อีกเมืองหนึ่ง ให้เลือกทัวร์ชมวิวอ่าวอิเนะ เลือกแบบที่รวมมิยามะเฉพาะเมื่อหมู่บ้านหลังคามุงจากสำคัญกับคุณมากกว่าเวลาที่อิเนะ
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ทัวร์", "จุดออกเดินทาง", "ระยะเวลา", "จุดแวะ", "เคเบิลคาร์และเรือ", "อาหารกลางวัน", "ตรวจสอบเมื่อ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tickets}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.lunch}</td>
                      <td style={{ fontSize: "0.82rem" }}>{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ข้อมูลในตารางมาจากหน้าจองตามที่แสดงในผลการค้นหา จึงไม่ได้มีครบทุกช่อง และแพ็กเกจต่างกันตามวัน ตรวจสอบหน้าจองตามวันที่คุณจะไป ซึ่งแสดงราคาปัจจุบัน จุดนัดพบ และสิ่งที่แพ็กเกจของคุณรวมไว้
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์อามาโนะฮาชิดาเตะและอิเนะจากเกียวโต →
            </KlookLink>
            <KlookLink href={CHIONJI_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์ที่รวมวัดชิออนจิ →
            </KlookLink>
            <KlookLink href={MIYAMA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์ที่รวมมิยามะ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>หนึ่งวัน</span>
          <h2 className={styles.sectionTitle}>เที่ยวอามาโนะฮาชิดาเตะและอิเนะในวันเดียวได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ และทัวร์เหล่านี้ก็จัดขึ้นเพื่อการนี้ หน้าจองทัวร์ชมวิวอ่าวอิเนะระบุเวลาออกเดินทาง 7:30 ลงเรือประมาณ 13:30 และกลับถึงสถานีเกียวโตประมาณ 17:30 หรือโดทงโบริประมาณ 18:30 ถ้าไปเองจากเกียวโตใช้เวลาประมาณเที่ยวละ 3 ชั่วโมง จึงเสียเวลาเดินทางประมาณ 6 ชั่วโมงของวัน ตารางแผนการเดินทางข้างบนแสดงว่ารถบัสแต่ละช่วงต่อกันอย่างไร
          </p>
          <p className={styles.bodyText}>
            มีเวลา 3 จุดที่กำหนดทั้งวัน คือเรือชมอ่าวอิเนะลำสุดท้าย <strong>16:00</strong> ลิฟต์เก้าอี้สวนคาซามัตสึ (Kasamatsu Park) ปิด <strong>16:00</strong> และอามาโนะฮาชิดาเตะ วิวแลนด์ (Viewland) ขายตั๋วใบสุดท้าย <strong>17:00</strong> และปิด <strong>16:30</strong> ตั้งแต่ 16 พฤศจิกายน ถ้าไปกับทัวร์ ทัวร์จะจัดเวลาเหล่านี้ให้ ถ้าไปเอง ให้วางแผนย้อนกลับจากเวลาเหล่านี้
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>จากเกียวโตไปอามาโนะฮาชิดาเตะอย่างไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            นั่งรถไฟด่วนพิเศษฮาชิดาเตะจากสถานีเกียวโต ใช้เวลา 2 ชั่วโมง 14 นาที ไม่ต้องเปลี่ยนขบวน ราคาประมาณ ¥4,790 การไปถึงอามาโนะฮาชิดาเตะนั้นง่าย ส่วนที่ยากคืออิเนะ ที่นั่นไม่มีรถไฟ จึงต้องนั่งรถบัสด่วนท่องเที่ยว (ถึง 20 ธันวาคม 2026) หรือรถบัสประจำทางสายที่ไป<strong>คามาอิริ (Kamairi)</strong> หรือ<strong>อิเนะยูบินเกียวกุมาเอะ (Ine Yubinkyoku-mae)</strong> ตามคำแนะนำของสมาคมการท่องเที่ยวอิเนะ ถ้าใช้พาสรถไฟ <Link href="/guides/transport/kansai-wide-area-pass" hrefLang="en" style={{ color: "var(--red)", fontWeight: 600 }}>Kansai WIDE Area Pass (ภาษาอังกฤษ)</Link> (5 วัน ¥12,000) ระบุอามาโนะฮาชิดาเตะเป็นจุดหมายหนึ่ง และแผนที่พาสของ JR West แสดงรถไฟเกียวโตทังโกะ (Kyoto Tango Railway) ไปถึงที่นั่นอยู่ในพื้นที่ที่ใช้ได้
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เส้นทาง", "เวลาเดินทาง", "ค่าโดยสาร", "ที่มา"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source} {row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} ที่มาอย่างเป็นทางการ:{" "}
            {[SOURCES[0], SOURCES[1], SOURCES[3], SOURCES[4], SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? " " : ""}
              </span>
            ))}
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            ไปอามาโนะฮาชิดาเตะจากเกียวโตหรือโอซาก้าง่ายกว่ากัน?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            จากเกียวโต เพราะมีรถไฟด่วนพิเศษสายตรงและรถบัสทางด่วน 07:20 ส่วนจากโอซาก้า รถไฟต้องเปลี่ยนขบวนที่ฟุกุจิยามะ และรถบัสทางด่วนคันแรกถึงอามาโนะฮาชิดาเตะ 12:18 ช้าเกินกว่าจะไปอิเนะต่อ
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "จากเกียวโต", "จากโอซาก้า"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fromCityRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.kyoto}</strong> : row.kyoto}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.osaka}</strong> : row.osaka}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} ที่มาอย่างเป็นทางการ:{" "}
            {[SOURCES[0], SOURCES[1], SOURCES[2], SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? " " : ""}
              </span>
            ))}{" "}
            เมืองที่ทัวร์ออกเดินทางเป็นข้อมูลจากหน้าจองของ Klook ที่ตรวจสอบเมื่อ {OWN}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            การไปเองเหมาะถ้าคุณอยากอยู่ต่อหลังเวลาที่รถบัสทัวร์ออก หรืออยากค้างคืนในพื้นที่ พาส 2 วันของ Klook เหมาะกับแผนนี้ ใช้กับเรือท่องเที่ยวอามาโนะฮาชิดาเตะ จุดชมวิวสวนคาซามัตสึและวิวแลนด์ เรือชมอ่าวอิเนะ และรถบัสท้องถิ่นได้ แต่ดูเหมือนจะไม่รวมรถไฟจากเกียวโต
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TWO_DAY_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              พาส 2 วันอามาโนะฮาชิดาเตะและอิเนะ →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ค่ารถไฟเป็นตัวอย่างอ้างอิงจากเว็บไซต์ท่องเที่ยวของภูมิภาค ซึ่งขอให้ผู้อ่านใช้เป็นแนวทางเท่านั้น สำหรับรถบัสประจำทางระหว่างสถานีอามาโนะฮาชิดาเตะกับอิเนะ คู่มือนี้ใช้เวลาประมาณ 1 ชั่วโมง ตามตัวเลขในเว็บไซต์ท่องเที่ยวของภูมิภาคและตารางเวลาปัจจุบันของทังไค
          </p>
        </section>

        <BookingEsimCard lead="กำลังวางแผนเที่ยวอามาโนะฮาชิดาเตะอยู่ใช่ไหม? เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ค่าโดยสารและเวลาเปิด</span>
          <h2 className={styles.sectionTitle}>ค่าเรือและจุดชมวิวราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            จุดชมวิว ¥800 หรือ ¥1,000 บวกค่าเรือ ¥1,200 รวมเป็น ¥2,000 ถึง ¥2,200 ต่อผู้ใหญ่ ถ้าแพ็กเกจทัวร์ของคุณไม่รวมไว้ ไปจุดชมวิวแห่งเดียวก็พอ คือสวนคาซามัตสึหรือวิวแลนด์
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่", "ราคาอย่างเป็นทางการ", "เวลาเปิด", "ข้อควรรู้", "ที่มาและวันที่ตรวจสอบ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {officialRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source} {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>สวนคาซามัตสึหรือวิวแลนด์?</strong> เลือกตามวิวที่อยากเห็นและทัวร์ที่คุณไป วิวแลนด์เดินไปจากสถานีได้ อยู่บนภูเขามนจู (Mt. Monju) ทางใต้ของสันทราย มีชิงช้าสวรรค์และโมโนเรล ส่วนสวนคาซามัตสึอยู่อีกฝั่งของอ่าว ขึ้นไปด้วยเคเบิลคาร์ บางทัวร์กำหนดไว้ให้แล้ว จึงควรอ่านหน้าจอง ถ้าไปเอง (ไม่ใช่หมู่คณะ) ไม่ต้องจองเรือหรือจุดชมวิวล่วงหน้า หน้าเว็บของผู้ให้บริการทั้งสองไม่ได้กำหนดให้จอง
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ช่วงเวลาที่ควรไป</span>
          <h2 className={styles.sectionTitle}>ช่วงไหนดีที่สุดสำหรับเที่ยวอามาโนะฮาชิดาเตะ?</h2>
          <p className={styles.bodyText}>
            ไปได้ทุกฤดู จึงเลือกฤดูที่คุณอยากเห็น JR West บรรยายว่าฤดูใบไม้ผลิมีซากุระ ฤดูร้อนมีต้นสนเขียวขจี ฤดูใบไม้ร่วงมีใบไม้เปลี่ยนสี และฤดูหนาวมีวิวหิมะปกคลุม ฤดูหนาวเป็นฤดูที่ทำให้แผนเปลี่ยน เพราะเวลาเปิดสั้นลง เคเบิลคาร์ปิด <strong>17:00</strong> ในเดือนธันวาคมและมกราคม วิวแลนด์ปิด <strong>16:30</strong> ตั้งแต่ 16 พฤศจิกายนถึง 15 กุมภาพันธ์ และตั้งแต่ <strong>6 มกราคมถึงสิ้นเดือนกุมภาพันธ์</strong> ลิฟต์เก้าอี้คาซามัตสึเปิดเฉพาะเสาร์อาทิตย์และวันหยุด เวลา 10:00 ถึง 16:00
          </p>
          <p className={styles.bodyText}>
            ฤดูนี้มี 2 วันที่สำคัญ ทังไคประกาศว่าสวนคาซามัตสึปิดวันที่ <strong>18 ธันวาคม</strong> และรถบัสด่วนท่องเที่ยวไปอิเนะหยุดวิ่งหลังวันที่ <strong>20 ธันวาคม 2026</strong> เหลือเพียงรถบัสประจำทาง (ตรวจสอบเมื่อ {NOW}) เคเบิลคาร์และเรือชมอ่าวอิเนะให้บริการตลอดปี ทัวร์ฤดูหนาวจึงไปได้ หิมะเป็นสิ่งที่วางแผนไม่ได้ อย่าจองเพียงเพราะหวังจะเห็นหิมะ ถ้าวันทัวร์ยังเลื่อนได้ ให้ดูพยากรณ์อากาศของเกียวโตตอนเหนือก่อนตัดสินใจ และเลือกหน้าจองที่ยกเลิกได้ฟรี
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สภาพอากาศและครอบครัว</span>
          <h2 className={styles.sectionTitle}>ถ้าฝนตกจะเป็นอย่างไร และพาเด็กไปได้ไหม?</h2>
          <p className={styles.bodyText}>
            <strong>ถ้าฝนตก</strong> ทริปมักยังดำเนินต่อ เงื่อนไขงดให้บริการที่เรือชมอ่าวอิเนะประกาศไว้คือลมแรง 10 เมตร/วินาที คลื่นสูง 0.8 เมตร และทัศนวิสัยต่ำกว่า 300 เมตร โดยไม่มีฝนอยู่ในนั้น เคเบิลคาร์เป็นตัวเลือกที่ดีกว่าลิฟต์เก้าอี้แบบเปิดโล่ง และมีหน้าจองหนึ่งระบุว่าถ้าทั้งสองอย่างปิด จะคืนค่าเคเบิลคาร์และเปลี่ยนจุดแวะนั้นเป็นการเดินเที่ยวแทน
          </p>
          <p className={styles.bodyText}>
            <strong>ถ้าพาเด็กไป</strong> ค่าเข้าชมไม่แพง แต่วันยาว เรือราคา ¥600 สำหรับอายุ 6 ถึง 12 ปี และเด็กอายุต่ำกว่า 6 ปีฟรี 1 คนต่อผู้ใหญ่ 1 คน เคเบิลคาร์ไปกลับ ¥400 และวิวแลนด์ ¥500 สำหรับนักเรียนประถม กฎของทัวร์ต่างจากนี้ หน้าจองทัวร์อามาโนะฮาชิดาเตะและอิเนะ ฟุนายะ จากเกียวโต คิดราคาผู้ใหญ่ตั้งแต่อายุ 2 ปี ค่าเข้าชมและค่าโดยสารทั้งหมดตรวจสอบเมื่อ {OWN}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ควรจองเมื่อไร และยกเลิกได้ไหม?</h2>
          <p className={styles.bodyText}>
            จองเมื่อวันที่อยู่เกียวโตแน่นอนแล้ว และจองเร็วขึ้นถ้าเป็นเสาร์อาทิตย์หรือไฮซีซัน ไม่มีวันที่ขายหมดตายตัว เพราะที่ว่างขึ้นอยู่กับแต่ละทัวร์และแต่ละวัน จึงควรตรวจสอบวันที่ของคุณตอนนี้ ไม่ใช่รอถึงวันก่อนเดินทาง ทัวร์เหล่านี้เป็นทัวร์รถบัสแบบกลุ่ม ไม่ควรคาดหวังว่าจะจองในวันเดินทางได้
          </p>
          <p className={styles.bodyText}>
            หน้าจองให้ยกเลิกฟรีถ้าแจ้งล่วงหน้า <strong>24 หรือ 48 ชั่วโมง</strong> ก่อนวันทำกิจกรรม ขึ้นอยู่กับทัวร์ มาสายหรือไม่มาตามนัดจะไม่ได้เงินคืน และมีอย่างน้อยหนึ่งหน้าจองที่ออกจากเกียวโตซึ่งอาจยกเลิกทัวร์ถ้าผู้เข้าร่วมไม่ถึง 10 คน ข้อความเรื่องสภาพอากาศก็ต่างกันด้วย จึงควรตรวจสอบก่อนชำระเงิน เงื่อนไขตรวจสอบเมื่อ {OWN}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ตรวจสอบวันที่ของคุณบน Klook →
            </KlookLink>
            <KlookLink href={MIYAMA_KYOTO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              แบบรวมมิยามะ ออกจากเกียวโต →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="ก่อนเดินทาง"
          heading="ควรจองอะไรเพิ่มสำหรับวันเที่ยวอามาโนะฮาชิดาเตะ?"
          intro="ทัวร์ออกเดินทาง 7:30 คืนก่อนหน้าจึงเป็นส่วนหนึ่งของทริป รายการเหล่านี้คือสิ่งที่ควรจองนอกเหนือจากตัวทัวร์ เปิดหน้าจองเพื่อดูราคาตามวันที่คุณจะไป"
          items={tripPrepItems}
        />

        <EsimCtaBottom />

        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>คำถามที่พบบ่อย</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>คำถามเพิ่มเติม</h3>
          <div className={styles.faqList}>
            {moreFaqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{faqItems.length + i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <KlookTourPicks
          heading="ทัวร์อามาโนะฮาชิดาเตะและอิเนะบน Klook"
          intro="4 หน้าจองที่ผู้อ่านส่วนใหญ่จะเลือกระหว่างกัน เปิดหน้าจองเพื่อดูราคาปัจจุบันและแพ็กเกจในวันที่คุณจะไป"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/kyoto-3-day-itinerary", title: "แผนเที่ยวเกียวโต 3 วัน (2026): รายวัน และสิ่งที่ควรจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/things-to-do-kyoto", title: "เที่ยวเกียวโต (2026): วัด ช่วงเวลา และสิ่งที่ควรจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/where-to-stay-in-kyoto", title: "ที่พักเกียวโต (2026): ย่านที่ดีที่สุด เทียบตามสายรถไฟและเวลาเดินทาง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: ราคา 1–4 วัน แผนที่ และคุ้มไหม" },
            { href: "/guides/attractions/himeji-castle-day-trip", title: "เที่ยวปราสาทฮิเมจิไปเช้าเย็นกลับ (2026): ค่าเข้าชม ¥2,500 และเวลาเดินทางจากโอซาก้าและเกียวโต (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/arima-onsen-day-trip", title: "เที่ยวอาริมะออนเซ็นไปเช้าเย็นกลับ (2026): จากโอซาก้าหรือโกเบ และค่าแช่ออนเซ็น (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เที่ยววันเดียวด้วยรถบัสคันเดียว ไม่ต้องดูตารางรถบัส</h2>
            <p className={styles.ctaBannerDesc}>
              สันทรายกับบ้านเรือนริมน้ำอยู่ห่างกันประมาณ 1 ชั่วโมงด้วยรถบัส ถ้าไปกับทัวร์ คุณจองครั้งเดียวก็ไปได้ทั้งสองที่ จากเกียวโตหรือโอซาก้า
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูทัวร์อามาโนะฮาชิดาเตะ →
              </KlookLink>
              <KlookLink href={BAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูทัวร์อ่าวอิเนะ →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
