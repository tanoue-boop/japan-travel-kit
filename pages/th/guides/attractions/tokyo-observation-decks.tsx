// Thai edition of /guides/attractions/tokyo-observation-decks (task jtk-20261206-TR02).
// Mirrors the English page block for block as of 2026-12-06 (the 5 Dec R01 "vs" rebuild): the
// same H2 sections in the same order, the same nine tables, the same FAQ (five in FAQPage, then
// eleven more on the page) and the same Klook / GetYourGuide buttons. Every figure, date and
// source link is the English page's (official sites read 14 Nov, 21 Nov and 5 Dec 2026); nothing
// was re-checked or added for this edition and there are no first-hand claims.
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
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { gygShibuyaSky, gygTokyoEntryTickets, gygTokyoSkytree, gygTokyoTower } from "../../../../lib/gyg-links";
import {
  observationDecksDayExtras,
  observationDecksSameDayCards,
  observationDecksSameDayPrep,
  skytreeAquariumCombo,
  subwayCityViewCombo,
  tokyoSubwayTicket,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tokyo-observation-decks";
const SLUG = "th-tokyo-observation-decks";

// Title terms checked 6 Dec 2026 (Google, Thailand): จุดชมวิวโตเกียว is the generic term the Thai
// pages use (gotokyo.org/th best-views guide "Tokyo's visual splendor"), and the comparison is
// written with the English names, Shibuya Sky กับ Tokyo Skytree (triptojapan.com/th
// shibuya-sky-vs-tokyo-skytree). The H1 carries all three names.
const TITLE = "จุดชมวิวโตเกียว Shibuya Sky กับ Skytree";
const H1 = "จุดชมวิวโตเกียว 2026: Shibuya Sky vs Skytree vs Tokyo Tower เลือกที่ไหนดี";
const DESC = "Shibuya Sky ¥2,700–¥3,400 Skytree เริ่ม ¥1,800 Tokyo Tower ¥1,500 ศาลาว่าการฟรี";

const CHECKED = dateLabel(PRICES.tochoDeck.checked, LOCALE);
const RECHECKED = dateLabel("2026-11-14", LOCALE);
const TODAY = dateLabel("2026-11-21", LOCALE);
const DEC5 = dateLabel("2026-12-05", LOCALE);
const SHIBUYA_SKY_ON_SALE_CHECKED = dateLabel(PRICES.shibuyaSky.checked, LOCALE);
const SKYTREE_DEC = "¥2,000–¥3,200";

// The English page's three Klook redirects, moved onto Klook's th path.
const SKYTREE_URL = klookFor("https://www.klook.com/en-US/activity/41352-tokyo-skytree/", LOCALE);
const TOKYO_TOWER_URL = klookFor("https://www.klook.com/en-US/activity/4911-tokyo-tower-main-observatory-ticket-tokyo/", LOCALE);
const SHIBUYA_SKY_URL = klookFor("https://www.klook.com/en-US/activity/70672-shibuya-sky-tokyo/", LOCALE);
const CITY_VIEW_URL = klookFor(subwayCityViewCombo.url, LOCALE);

const SOURCE_NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

const PAGES = {
  skytree: "/th/guides/attractions/tokyo-skytree-tickets",
  shibuya: "/th/guides/attractions/shibuya-sky-tickets",
  tower: "/guides/attractions/tokyo-tower-tickets",
  thingsToDo: "/guides/attractions/things-to-do-tokyo",
  bayCruise: "/guides/attractions/tokyo-bay-cruise",
  planets: "/th/guides/attractions/teamlab-planets-tickets",
  busTour: "/guides/attractions/tokyo-sightseeing-bus-tour",
  threeDay: "/guides/attractions/tokyo-3-day-itinerary",
  whereToStay: "/guides/attractions/where-to-stay-in-tokyo",
};

/** ตารางเปรียบเทียบ (5 ธ.ค. 2026) เรียงตามบทสรุปด้านบน */
const compareRows = [
  {
    deck: "Shibuya Sky",
    pick: "ชมพระอาทิตย์ตก กลางแจ้ง",
    height: "229 ม. ดาดฟ้ากลางแจ้ง (SKY STAGE)",
    price: "ออนไลน์ ¥2,700 ก่อน 15:00 / ¥3,400 ตั้งแต่ 15:00 (ที่เคาน์เตอร์ ¥3,000 / ¥3,700 เฉพาะเมื่อตั๋วออนไลน์ยังไม่หมด)",
    hours: "10:00–22:30 เวลาเข้าชมได้ช้าที่สุด 21:20",
    sunset: "16:28–16:37 เข้าประมาณ 15:30 (ช่วงราคา ¥3,400)",
    open: "ใช่ ดาดฟ้าปิดเมื่อมีลมแรง ฝน หิมะ หรือฟ้าผ่า",
    book: "ควรจอง เปิดขายล่วงหน้า 2 สัปดาห์ เวลา 00:00 น. ตามเวลาญี่ปุ่น ถ้าตั๋วออนไลน์หมด ที่เคาน์เตอร์ก็หมดด้วย",
    url: SHIBUYA_SKY_URL,
    cta: "ตั๋ว Shibuya Sky →",
  },
  {
    deck: "Tokyo Skytree",
    pick: "สูงที่สุด วันฝนตก",
    height: "ระดับ 350 ม. และ 450 ม. ในอาคาร",
    price: `เริ่ม ¥1,800 (ระดับ 350 ม.) วันที่ในเดือนธันวาคม ${SKYTREE_DEC} ตั๋วสองระดับเริ่ม ¥3,000 ซื้อที่เคาน์เตอร์มีค่าธรรมเนียมเพิ่ม ¥500`,
    hours: "วันธรรมดา 10:00–22:00 วันเสาร์อาทิตย์เปิด 9:00 เวลาเข้าชมได้ช้าที่สุด 21:00",
    sunset: "16:28–16:37 อยู่ในอาคาร วันที่มีเมฆก็ยังเห็นวิว",
    open: "ไม่ใช่ อยู่หลังกระจก",
    book: "แนะนำให้จอง ซื้อที่เคาน์เตอร์มีค่าธรรมเนียมเพิ่ม ¥500 ราคาเปลี่ยนตามวันที่",
    url: SKYTREE_URL,
    cta: "ตั๋ว Skytree →",
  },
  {
    deck: "Tokyo Tower",
    pick: "ถูกที่สุดในแบบเสียเงิน เปิดถึงดึกที่สุด",
    height: "Main Deck 150 ม. Top Deck 250 ม.",
    price: "Main Deck ¥1,500 (ราคาเดียวกันทั้งออนไลน์และหน้างาน) Top Deck Tour ออนไลน์ ¥3,300 / ¥3,500",
    hours: "Main Deck 9:00–23:00 เวลาเข้าชมได้ช้าที่สุด 22:30",
    sunset: "16:28–16:37 เข้าชมได้ถึง 22:30 หลังมืดไปนานแล้ว",
    open: "ไม่ใช่ จุดชมวิวในอาคาร",
    book: "Main Deck ไม่ต้องจอง Top Deck Tour ระบุรอบเวลา",
    url: TOKYO_TOWER_URL,
    cta: "ตั๋ว Tokyo Tower →",
  },
  {
    deck: "ศาลาว่าการกรุงโตเกียว (Tocho)",
    pick: "ฟรี",
    height: "202 ม. ชั้น 45",
    price: "ฟรี",
    hours: "ห้องฝั่งใต้ 9:30–22:00 (เข้าได้ช้าที่สุด 21:30) ห้องฝั่งเหนือ 9:30–17:30 (เข้าได้ช้าที่สุด 17:00)",
    sunset: "16:28–16:37 ห้องฝั่งใต้ยังเปิดหลังมืด",
    open: "ไม่ใช่ ในอาคาร",
    book: "จองไม่ได้ ต้องต่อคิว 20–30 นาที",
    url: "",
    cta: "",
  },
  {
    deck: "Roppongi Hills Tokyo City View",
    pick: "เห็น Tokyo Tower ใกล้ ๆ",
    height: "ชั้น 52 ในอาคาร",
    price: "ออนไลน์ ¥2,200 / หน้างาน ¥2,400 (ถึง 14 ก.พ. 2027)",
    hours: "10:00–22:00 เวลาเข้าชมได้ช้าที่สุด 21:30",
    sunset: "16:28–16:37",
    open: "ไม่ใช่ ในอาคาร",
    book: "ไม่จำเป็น เคาน์เตอร์หน้างานขายตั๋ววันเดียวกัน",
    url: CITY_VIEW_URL,
    cta: "City View + บัตรรถไฟใต้ดิน →",
  },
];

/** ที่อื่นแทน Shibuya Sky เมื่อตั๋วหมด จุดชมวิวฟรีหรือถูกกว่า ตรวจสอบจากเว็บไซต์อย่างเป็นทางการของแต่ละแห่ง */
const alternativeRows = [
  ["ศาลาว่าการกรุงโตเกียว (ชินจูกุ)", "202 ม. ชั้น 45", "ฟรี", "ห้องฝั่งใต้ 9:30–22:00 เข้าได้ช้าที่สุด 21:30 ปิดวันอังคารที่ 1 และ 3 ของเดือน", "Skytree อ่าวโตเกียว และภูเขาไฟฟูจิในวันที่อากาศแจ่มใส"],
  ["Ebisu Garden Place Tower SKY LOUNGE (TOP of YEBISU)", "ชั้น 38–39", "ฟรี", "เว็บไซต์อย่างเป็นทางการไม่ได้ระบุ", "Tokyo Tower, Skytree และสะพานเรนโบว์"],
  ["ห้องชมวิว Bunkyo Civic Center", "ประมาณ 105 ม. ชั้น 25", "ฟรี", "9:00–20:30 เปิดอีกครั้ง 30 พ.ย. 2026 หลังปรับปรุง ปิด 20 ธ.ค. 2026 และ 29 ธ.ค.–3 ม.ค.", "Skytree ทางทิศตะวันออก ชินจูกุและภูเขาไฟฟูจิทางทิศตะวันตก"],
  ["Tokyo Tower Main Deck", "150 ม.", "¥1,500", "9:00–23:00 เข้าได้ช้าที่สุด 22:30", "จุดชมวิวแบบเสียเงินที่ถูกที่สุด และเข้าได้ดึกที่สุด"],
  ["Tokyo City View (Roppongi Hills ชั้น 52)", "ชั้น 52", "ออนไลน์ ¥2,200 / หน้างาน ¥2,400 (13 พ.ย. 2026–14 ก.พ. 2027)", "10:00–22:00 เข้าได้ช้าที่สุด 21:30", "ในอาคาร เห็น Tokyo Tower ใกล้ ๆ"],
];

/** เลือกจุดชมวิวตามรูปแบบการเที่ยว */
const purposeRows = [
  { who: "มาโตเกียวครั้งแรก", pick: "Shibuya Sky", why: "ดาดฟ้ากลางแจ้งเหนือห้าแยกชิบูย่าคือวิวที่คนส่วนใหญ่ตั้งใจมาดู จองทันทีที่วันที่ต้องการเปิดขาย", url: SHIBUYA_SKY_URL, cta: "Shibuya Sky →" },
  { who: "ชมพระอาทิตย์ตก", pick: "Shibuya Sky", why: "เข้าก่อนพระอาทิตย์ตก 30–60 นาที (16:35 ในวันที่ 15 พฤศจิกายน) รอบพระอาทิตย์ตกเต็มก่อน จึงควรจองในวันที่เปิดขาย", url: SHIBUYA_SKY_URL, cta: "Shibuya Sky →" },
  { who: "วันฝนตกหรือลมแรง", pick: "Tokyo Skytree", why: "อยู่ในอาคาร จุดชมวิวจึงยังเปิด ซื้อที่เคาน์เตอร์ในวันนั้น (ค่าธรรมเนียมเพิ่ม ¥500) ทำให้ดูท้องฟ้าก่อนตัดสินใจได้ ไม่คืนเงินกรณีทัศนวิสัยไม่ดี", url: SKYTREE_URL, cta: "Skytree →" },
  { who: "มากับเด็ก", pick: "Tokyo Tower หรือ Skytree", why: "Main Deck ของ Tokyo Tower ราคา ¥900 สำหรับนักเรียนประถมและมัธยมต้น และ ¥600 ตั้งแต่อายุ 4 ปี ส่วน Skytree เริ่ม ¥900 สำหรับอายุ 6–14 ปี และอายุ 5 ปีลงไปเข้าฟรี", url: TOKYO_TOWER_URL, cta: "Tokyo Tower →" },
  { who: "ภูเขาไฟฟูจิ", pick: "Skytree หรือศาลาว่าการกรุงโตเกียว ช่วงธันวาคม–กุมภาพันธ์", why: "อากาศหนาวและแจ่มใสให้โอกาสดีที่สุด ศาลาว่าการระบุว่าธันวาคมถึงกุมภาพันธ์เป็นช่วงที่เห็นได้หลายวันที่สุด ไม่มีจุดชมวิวไหนรับประกันได้", url: SKYTREE_URL, cta: "Skytree →" },
  { who: "งบน้อย", pick: "ศาลาว่าการกรุงโตเกียว", why: "ฟรี สูง 202 ม. และเห็นทั้ง Skytree และ Tokyo Tower ควรตรวจสอบว่าห้องไหนเปิดในวันที่คุณจะไป", url: "", cta: "" },
  { who: "ช่วงดึก", pick: "Tokyo Tower", why: "Main Deck เข้าชมได้ช้าที่สุด 22:30 ส่วน Shibuya Sky 21:20 และ Skytree 21:00", url: TOKYO_TOWER_URL, cta: "Tokyo Tower →" },
];

const hoursRows = [
  ["Shibuya Sky", "10:00–22:30", "21:20", "1 มกราคม และอาจปิดชั่วคราว"],
  ["Tokyo Skytree", "วันธรรมดา 10:00–22:00 วันเสาร์อาทิตย์และวันหยุดเปิด 9:00", "21:00", "ไม่ได้ระบุวันปิดทำการ เวลาเปิดเปลี่ยนตามวันที่"],
  ["Tokyo Tower Main Deck", "9:00–23:00", "22:30", "ไม่ได้ระบุ"],
  ["Tokyo Tower Top Deck Tour", "9:00–22:45", "22:15", "ไม่ได้ระบุ"],
  ["ศาลาว่าการ ห้องฝั่งใต้", "9:30–22:00", "21:30", "วันอังคารที่ 1 และ 3 ของเดือน 29–31 ธ.ค. 2–3 ม.ค. และวันตรวจสอบอาคาร"],
  ["ศาลาว่าการ ห้องฝั่งเหนือ", "9:30–17:30", "17:00", "วันจันทร์ที่ 2 และ 4 ของเดือน 29–31 ธ.ค. 2–3 ม.ค. และวันตรวจสอบอาคาร"],
  ["Tokyo City View", "10:00–22:00", "21:30", "ไม่ได้ระบุถึง 14 ก.พ. 2027"],
  ["ห้องชมวิว Bunkyo Civic Center (ฟรี)", "9:00–20:30", "—", "20 ธ.ค. 2026 และ 29 ธ.ค.–3 ม.ค."],
];

const accessRows = [
  ["Shibuya Sky", "ปกติประมาณ 90 นาที ไม่จำกัดเวลา", "เชื่อมกับสถานีชิบูย่าโดยตรง"],
  ["Tokyo Skytree", "ระดับ 350 ม. ประมาณ 1 ชั่วโมง ทั้งสองระดับ 1–1.5 ชั่วโมง", "สถานีโตเกียวสกายทรีหรือสถานีโอชิอาเกะ เดิน 1 นาที"],
  ["Tokyo Tower", "ไม่ได้ประกาศ", "อากาบาเนะบาชิ 5 นาที โอนาริมง 6 นาที คามิยะโจ 7 นาที"],
  ["ศาลาว่าการกรุงโตเกียว", "ไม่ได้ประกาศ", "สถานีโทโจมาเอะ ทางออก A4 เดินประมาณ 1 นาที"],
  ["Tokyo City View", "ไม่ได้ประกาศ", "สถานีรปปงงิ (สายฮิบิยะ) ทางออก 1C เดิน 3 นาที"],
];

const versusRows = [
  ["ความสูง", "ดาดฟ้า 229 ม.", "จุดชมวิวระดับ 350 ม. และ 450 ม."],
  ["ลักษณะ", "ดาดฟ้ากลางแจ้ง", "ในอาคาร หลังกระจก"],
  ["สรุป", "พระอาทิตย์ตกและบรรยากาศกลางแจ้ง", "ความสูง วันฝนตก และราคาวันธรรมดาที่ถูกกว่า"],
  ["ตั๋วผู้ใหญ่", "ออนไลน์ ¥2,700 / ¥3,400", "เริ่ม ¥1,800 (ระดับ 350 ม.) เริ่ม ¥3,000 (ทั้งสองระดับ)"],
  ["ผู้ใหญ่ เดือนธันวาคม", "¥2,700 ก่อน 15:00 และ ¥3,400 สำหรับรอบพระอาทิตย์ตก", "ระดับ 350 ม. วันธรรมดา ¥2,000–¥2,200 วันเสาร์อาทิตย์ ¥2,800 ตั้งแต่ 26 ธ.ค. ¥3,200"],
  ["เวลาเข้าชมได้ช้าที่สุด", "21:20", "21:00"],
  ["เวลาที่ใช้โดยทั่วไป", "ประมาณ 90 นาที", "1–1.5 ชั่วโมง"],
  ["ภูเขาไฟฟูจิ", "อยู่ทางทิศตะวันตกในวันที่อากาศแจ่มใส", "ขึ้นอยู่กับทัศนวิสัย เห็นได้ดีที่สุดเมื่ออากาศหนาวและแจ่มใส"],
  ["อากาศไม่ดี", "ดาดฟ้าอาจปิด", "อาจมองไม่เห็นอะไรเลย ไม่คืนเงินกรณีทัศนวิสัยไม่ดี"],
];

/** เดือนธันวาคม 2026 ในโตเกียว ตารางของหอดูดาวแห่งชาติญี่ปุ่น ตรวจสอบเมื่อ 5 ธ.ค. 2026 */
const decemberSunsetRows = [
  ["1–13 ธันวาคม", "16:28", "ประมาณ 15:30–16:00"],
  ["14–16 ธันวาคม", "16:29", "ประมาณ 15:30–16:00"],
  ["21 ธันวาคม", "16:31", "ประมาณ 15:30–16:00"],
  ["25 ธันวาคม", "16:33", "ประมาณ 15:35–16:05"],
  ["31 ธันวาคม", "16:37", "ประมาณ 15:40–16:10"],
];

const sunsetRows = [
  ["15 มีนาคม", "17:48", "ประมาณ 16:50–17:20"],
  ["15 มิถุนายน", "18:58", "ประมาณ 18:00–18:30"],
  ["15 กันยายน", "17:49", "ประมาณ 16:50–17:20"],
  ["15 พฤศจิกายน", "16:35", "ประมาณ 15:35–16:05"],
  ["15 ธันวาคม", "16:29", "ประมาณ 15:30–16:00"],
];

const whoFor = [
  {
    title: "เลือก Shibuya Sky ถ้า…",
    desc: "คุณอยากเห็นวิวโตเกียวที่เป็นภาพจำที่สุด ดาดฟ้ากลางแจ้งอยู่เหนือห้าแยกชิบูย่าโดยตรง จึงได้ทั้งวิวเมืองแบบโปสการ์ดและภาพห้าแยกที่มีชื่อเสียงในที่เดียว เหมาะที่สุดถ้าจะไปแห่งเดียวและเน้นถ่ายรูป เพียงแต่ควรจองรอบพระอาทิตย์ตกให้เร็ว",
  },
  {
    title: "เลือก Tokyo Skytree ถ้า…",
    desc: "คุณอยากได้วิวที่สูงและไกลที่สุด พร้อมพื้นกระจก จุดชมวิวระดับ 350 ม. และ 450 ม. มองออกไปได้ไกลเกินตัวเมือง ในวันที่อากาศแจ่มใสอาจเห็นภูเขาไฟฟูจิ เหมาะกับคนที่ต้องการความสูงและวิวมุมกว้างที่สุด และจัดคู่กับการเที่ยวอาซากุสะในวันเดียวกันได้ง่าย",
  },
  {
    title: "เลือก Tokyo Tower ถ้า…",
    desc: `คุณอยากเห็นแลนด์มาร์กสไตล์ย้อนยุค และ Main Deck ก็เพียงพอแล้ว ผู้ใหญ่ ¥1,500 ถูกที่สุดในสามแห่งแบบเสียเงิน เปิดถึง 23:00 และเข้าชมได้ช้าที่สุด 22:30 ซึ่งดึกที่สุดในทุกแห่ง Top Deck เป็นทัวร์พร้อมไกด์แยกต่างหาก ราคา ¥3,300 เมื่อจองออนไลน์ หรือ ¥3,500 ที่เคาน์เตอร์ แพงกว่าตั๋ว Shibuya Sky ช่วงกลางวัน และถูกกว่าตั๋วตั้งแต่ 15:00 เล็กน้อย ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "เลือกศาลาว่าการกรุงโตเกียว (ฟรี) ถ้า…",
    desc: `คุณอยากรู้ก่อนว่าจุดชมวิวแบบเสียเงินคุ้มค่าหรือไม่ ห้องชมวิวของศาลาว่าการกรุงโตเกียวในชินจูกุอยู่ชั้น 45 ที่ความสูง 202 เมตร ไม่เสียค่าเข้า และมองเห็นทั้ง Skytree และ Tokyo Tower ห้องฝั่งใต้เปิด 9:30–22:00 เข้าได้ช้าที่สุด 21:30 ปิดวันอังคารที่ 1 และ 3 ของเดือน ห้องฝั่งเหนือเปิด 9:30–17:30 เข้าได้ช้าที่สุด 17:00 ปิดวันจันทร์ที่ 2 และ 4 ของเดือน ไปที่นี่ก่อน แล้วใช้เงินที่ประหยัดได้กับสิ่งที่วิวให้ไม่ได้ ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const steps = [
  {
    title: "ตัดสินใจก่อนว่าอยากได้อะไรจากวิวมากที่สุด",
    desc: "อยากถ่ายภาพห้าแยกให้เลือก Shibuya Sky อยากได้วิวสูงและไกลที่สุด (พร้อมพื้นกระจก) ให้เลือก Skytree อยากเห็นแลนด์มาร์กย้อนยุคให้เลือก Tokyo Tower และอยากเห็นวิวพาโนรามาฟรีให้เลือกศาลาว่าการกรุงโตเกียวในชินจูกุ เลือกสิ่งที่สำคัญที่สุดก่อน แล้วจะรู้ว่าควรไปจุดชมวิวไหน",
  },
  {
    title: "จองตั๋วแบบระบุรอบเวลาล่วงหน้าสำหรับจุดชมวิวยอดนิยม",
    desc: `ตั๋ว Shibuya Sky เปิดขายล่วงหน้า 2 สัปดาห์ เวลา 00:00 น. ตามเวลาญี่ปุ่น (ประกาศของผู้ดำเนินการ ตรวจสอบเมื่อ ${SHIBUYA_SKY_ON_SALE_CHECKED}) และเมื่อตั๋วผู้ใหญ่ออนไลน์หมด ที่เคาน์เตอร์ก็ไม่มีขายเช่นกัน ที่ Skytree การซื้อออนไลน์ยังช่วยเลี่ยงค่าธรรมเนียมเพิ่ม ¥500 เมื่อซื้อในวันนั้น ส่วน Main Deck ของ Tokyo Tower ซื้อในวันนั้นราคาเท่าเดิม`,
  },
  {
    title: "ถ้าใช้บัตรต่างประเทศ ให้ซื้อผ่านช่องทางซื้ออื่น",
    desc: "เว็บไซต์ขายตั๋วอย่างเป็นทางการบางแห่งไม่รับบัตรที่ออกนอกญี่ปุ่น Klook รับบัตรต่างประเทศ ชำระเงินเป็นภาษาอังกฤษได้ และออกตั๋วอิเล็กทรอนิกส์ที่สแกนได้ ใช้ได้กับ Shibuya Sky, Skytree และ Tokyo Tower",
  },
  {
    title: "เลือกเวลาให้ตรงกับวันที่อากาศแจ่มใสและแสงสวย",
    desc: "วิวระยะไกลขึ้นอยู่กับอากาศที่ใส ซึ่ง Skytree และศาลาว่าการต่างระบุว่าเป็นช่วงเดือนที่อากาศหนาว สำหรับ Shibuya Sky ให้เล็งช่วงพระอาทิตย์ตก ส่วน Tokyo Tower และห้องฝั่งใต้ของศาลาว่าการ จุดเด่นคือวิวเมืองหลังมืด",
  },
];

/** 5 คำถามใน FAQPage เหมือนฉบับภาษาอังกฤษ ตอบก่อนแล้วจึงอธิบาย */
const faqItems: FaqItem[] = [
  {
    q: "Shibuya Sky กับ Tokyo Skytree ที่ไหนดีกว่า?",
    a: `Shibuya Sky ดีกว่าสำหรับวิวกลางแจ้งและพระอาทิตย์ตก เป็นดาดฟ้าสูง 229 ม. เหนือห้าแยกชิบูย่า ราคาออนไลน์ ¥2,700 ก่อน 15:00 หรือ ¥3,400 ตั้งแต่ 15:00 ส่วน Tokyo Skytree ดีกว่าเรื่องความสูงและวันฝนตก เป็นจุดชมวิวในอาคารระดับ 350 ม. และ 450 ม. ระดับ 350 ม. เริ่ม ¥1,800 (วันที่ในเดือนธันวาคม ${SKYTREE_DEC}) หรือทั้งสองระดับเริ่ม ¥3,000 ถ้าซื้อที่หอคอยมีค่าธรรมเนียมเพิ่ม ¥500 รอบพระอาทิตย์ตกของ Shibuya Sky เต็มก่อน จึงควรจองในวันที่เปิดขาย ซึ่งเป็นเวลา 2 สัปดาห์ล่วงหน้า ตรวจสอบเมื่อ ${DEC5}`,
  },
  {
    q: "ราคา Tokyo Tower กับ Skytree ที่ไหนถูกกว่า?",
    a: `Tokyo Tower ถูกกว่า Main Deck ระดับ 150 ม. ราคาผู้ใหญ่ ¥1,500 ทุกวัน ทั้งออนไลน์และหน้างาน ส่วน Tokyo Skytree ระดับ 350 ม. เริ่ม ¥1,800 วันธรรมดาเดือนธันวาคม ¥2,000–¥2,200 วันเสาร์อาทิตย์ ¥2,800 และ 26 ธันวาคมถึง 3 มกราคม ¥3,200 ซื้อที่เคาน์เตอร์มีค่าธรรมเนียมเพิ่ม ¥500 สำหรับจุดชมวิวที่สูงกว่า Top Deck Tour (250 ม.) ของ Tokyo Tower ราคาออนไลน์ ¥3,300 และตั๋วระดับ 350 ม. + 450 ม. ของ Skytree เริ่ม ¥3,000 ตรวจสอบเมื่อ ${DEC5}`,
  },
  {
    q: "จุดชมวิวในโตเกียวที่ไหนเข้าฟรี?",
    a: `ศาลาว่าการกรุงโตเกียว (Tocho) ในชินจูกุ มีห้องชมวิวสองห้องที่ชั้น 45 ความสูง 202 ม. เข้าฟรี ไม่รับจอง และเว็บไซต์อย่างเป็นทางการระบุว่าต้องต่อคิว 20–30 นาที ห้องฝั่งใต้เข้าได้ 9:30–21:30 (ปิดวันอังคารที่ 1 และ 3 ของเดือน) ห้องฝั่งเหนือเข้าได้ 9:30–17:00 (ปิดวันจันทร์ที่ 2 และ 4 ของเดือน) ห้องชมวิวชั้น 25 ของ Bunkyo Civic Center (ประมาณ 105 ม.) เปิดอีกครั้งเมื่อ 30 พฤศจิกายน 2026 เข้าฟรี เปิด 9:00–20:30 ตรวจสอบเมื่อ ${DEC5}`,
  },
  {
    q: "พระอาทิตย์ตกที่ Shibuya Sky เดือนธันวาคมกี่โมง?",
    a: `พระอาทิตย์ตกในโตเกียวเวลา 16:28 ในวันที่ 1–13 ธันวาคม 16:31 ในวันที่ 21 ธันวาคม และ 16:37 ในวันที่ 31 ธันวาคม (หอดูดาวแห่งชาติญี่ปุ่น) เข้า Shibuya Sky ประมาณ 15:30–16:00 จะได้เห็นทั้งช่วงกลางวัน พระอาทิตย์ตก และไฟเมืองที่เริ่มเปิด ทุกรอบตั้งแต่ 15:00 ราคาออนไลน์ ¥3,400 และรอบเหล่านี้เต็มก่อนหลังวันที่เปิดขายล่วงหน้า 2 สัปดาห์ ตรวจสอบเมื่อ ${DEC5}`,
  },
  {
    q: "Tokyo Tower เปิดกี่โมงถึงกี่โมง?",
    a: `Main Deck (150 ม.) ของ Tokyo Tower เปิด 9:00–23:00 เวลาเข้าชมได้ช้าที่สุด 22:30 ซึ่งอาจเร็วขึ้นเมื่อคนเยอะ Top Deck Tour (250 ม.) เปิด 9:00–22:45 เวลาเข้าชมได้ช้าที่สุด 22:15 และอาจหยุดเมื่ออากาศไม่ดี จึงเป็นจุดชมวิวหลักของโตเกียวที่เปิดถึงดึกที่สุด ตรวจสอบข้อมูลจาก tokyotower.co.jp เมื่อ ${DEC5}`,
  },
];

/** แสดงบนหน้าใต้ 5 ข้อด้านบน แต่ไม่อยู่ใน FAQPage */
const moreFaqItems: FaqItem[] = [
  {
    q: "Tokyo Tower ปี 2026 ราคาเท่าไร?",
    a: `Main Deck (150 ม.) ผู้ใหญ่ ¥1,500 นักเรียนมัธยมปลาย ¥1,200 นักเรียนประถมและมัธยมต้น ¥900 และตั้งแต่อายุ 4 ปี ¥600 ราคาเดียวกันทั้งออนไลน์และที่เคาน์เตอร์ Top Deck Tour (150 ม. และ 250 ม.) ผู้ใหญ่ ออนไลน์ ¥3,300 หรือที่เคาน์เตอร์ ¥3,500 Main Deck เปิด 9:00–23:00 เวลาเข้าชมได้ช้าที่สุด 22:30 ตรวจสอบข้อมูลจาก tokyotower.co.jp เมื่อ ${TODAY}`,
  },
  {
    q: "ถ้าตั๋ว Shibuya Sky หมด ไปที่ไหนแทนดี?",
    a: `ถ้าตั๋วผู้ใหญ่ของ Shibuya Sky หมดทางออนไลน์ ที่เคาน์เตอร์ก็ไม่มีเช่นกัน จึงควรไปที่อื่น ศาลาว่าการกรุงโตเกียวในชินจูกุเข้าฟรี สูง 202 ม. และห้องฝั่งใต้เข้าได้ถึง 21:30 Main Deck ราคา ¥1,500 ของ Tokyo Tower ไม่ต้องจองและเข้าได้ถึง 22:30 ส่วน Tokyo Skytree ขายตั๋ววันเดียวกันที่หอคอยในราคาของวันที่นั้นบวกค่าธรรมเนียมเพิ่ม ¥500 ตรวจสอบเมื่อ ${TODAY}`,
  },
  {
    q: "จุดชมวิวไหนดีที่สุดตอนพระอาทิตย์ตก?",
    a: `Shibuya Sky เป็นดาดฟ้ากลางแจ้งแห่งเดียวในสี่แห่ง เห็นภูเขาไฟฟูจิทางทิศตะวันตกในวันที่อากาศแจ่มใส และเว็บไซต์ท่องเที่ยวของรัฐบาลกรุงโตเกียวระบุว่าช่วงก่อนพระอาทิตย์ตกเป็นเวลาที่ดีที่สุด พระอาทิตย์ตกประมาณ 16:30 ในต้นเดือนธันวาคม และประมาณ 19:00 ในปลายเดือนมิถุนายน รอบตั้งแต่ 15:00 อยู่ในช่วงราคาออนไลน์ ¥3,400 ตัวเลือกฟรีคือศาลาว่าการกรุงโตเกียว ซึ่งเว็บไซต์อย่างเป็นทางการระบุว่าภูเขาไฟฟูจิอยู่ทางทิศตะวันตก และห้องฝั่งใต้ยังเปิดหลังมืด ตรวจสอบเมื่อ ${TODAY}`,
  },
  {
    q: "จุดชมวิวที่ดีที่สุดในโตเกียวคือที่ไหน?",
    a: `ขึ้นอยู่กับว่าคุณต้องการอะไร Tokyo Skytree สูงที่สุด มีจุดชมวิวระดับ 350 ม. และ 450 ม. เริ่ม ¥1,800 Shibuya Sky เป็นดาดฟ้ากลางแจ้งสูง 229 ม. และดีที่สุดสำหรับพระอาทิตย์ตก ราคาออนไลน์ ¥2,700 ก่อน 15:00 หรือ ¥3,400 ตั้งแต่ 15:00 Main Deck ของ Tokyo Tower ถูกที่สุดในแบบเสียเงินที่ ¥1,500 และเข้าได้ถึง 22:30 ส่วนศาลาว่าการกรุงโตเกียวในชินจูกุสูง 202 ม. และเข้าฟรี ตรวจสอบเมื่อ ${TODAY}`,
  },
  {
    q: "Tokyo Tower หรือ Skytree ควรไปที่ไหน?",
    a: `เลือก Skytree ถ้าอยากได้วิวที่สูงกว่า จุดชมวิวอยู่ที่ 350 ม. และ 450 ม. เทียบกับ Main Deck 150 ม. และ Top Deck 250 ม. ของ Tokyo Tower เลือก Tokyo Tower ถ้าอยากได้ราคาถูกกว่าและไปดึก Main Deck ราคา ¥1,500 เข้าได้ช้าที่สุด 22:30 ส่วน Skytree เริ่ม ¥1,800 และเข้าได้ช้าที่สุด 21:00 ตรวจสอบเมื่อ ${TODAY}`,
  },
  {
    q: "จุดชมวิวในโตเกียวที่ถูกที่สุดคือที่ไหน?",
    a: `แห่งที่ฟรี คือศาลาว่าการกรุงโตเกียวในชินจูกุ ที่ความสูง 202 เมตร ชั้น 45 ไม่ต้องใช้ตั๋ว ในแบบเสียเงิน Main Deck ของ Tokyo Tower ถูกที่สุดที่ ¥1,500 สำหรับผู้ใหญ่ ตามด้วย Tokyo Skytree ระดับ 350 ม. เริ่ม ¥1,800 แล้วจึงเป็น Shibuya Sky ¥2,700 เมื่อจองออนไลน์สำหรับรอบก่อน 15:00 ตั๋วใบเดียวที่แพงที่สุดตอนนี้คือ Shibuya Sky รอบตั้งแต่ 15:00 ราคา ¥3,400 สูงกว่า Top Deck Tour ¥3,300 ของ Tokyo Tower เล็กน้อย ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "จุดชมวิวในโตเกียวที่สูงที่สุดคือที่ไหน?",
    a: "Tokyo Skytree สูงกว่าแห่งอื่นมาก หอคอยสูง 634 ม. มีจุดชมวิวที่ระดับ 350 ม. (Tembo Deck) และ 450 ม. (Tembo Galleria) สูงกว่าดาดฟ้าประมาณ 229 ม. ของ Shibuya Sky และจุดชมวิวประมาณ 150 ม. และ 250 ม. ของ Tokyo Tower มาก Skytree จึงให้วิวที่สูงและไกลที่สุดในโตเกียว",
  },
  {
    q: "มองเห็นภูเขาไฟฟูจิจากจุดชมวิวในโตเกียวได้ไหม?",
    a: `ได้ในวันที่อากาศแจ่มใส FAQ ของ Skytree ระบุว่าโอกาสขึ้นอยู่กับทัศนวิสัย และอากาศช่วงหน้าหนาวหรือการไปช่วงเช้าตรู่ช่วยได้ ศาลาว่าการระบุว่าธันวาคมถึงกุมภาพันธ์เห็นได้หลายวันที่สุด และข้อมูล Shibuya Sky ของรัฐบาลกรุงโตเกียวระบุว่าภูเขาไฟฟูจิอยู่ทางทิศตะวันตกในวันที่อากาศแจ่มใส ไม่มีการรับประกันในวันใดวันหนึ่ง ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ควรใช้เวลาที่จุดชมวิวในโตเกียวนานแค่ไหน?",
    a: `เผื่อเวลา 1–2 ชั่วโมง Shibuya Sky ไม่จำกัดเวลา และโดยทั่วไปคนใช้เวลาประมาณ 90 นาที คู่มือของ Skytree ระบุว่าระดับ 350 ม. ใช้ประมาณ 1 ชั่วโมง และทั้งสองระดับ 1–1.5 ชั่วโมง Tokyo Tower และศาลาว่าการไม่ได้ประกาศตัวเลข ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ถ้าอากาศไม่ดี ขอคืนเงินได้ไหม?",
    a: `ไม่ควรคาดหวัง Shibuya Sky ไม่คืนเงินหลังเข้าแล้วถ้าดาดฟ้าปิด และตั๋ว Skytree ไม่คืนเงินหลังออกตั๋ว รวมถึงไม่คืนเงินหรือเปลี่ยนตั๋วกรณีทัศนวิสัยไม่ดี ถ้าพยากรณ์อากาศไม่แน่นอน Skytree ขายตั๋ววันเดียวกันโดยมีค่าธรรมเนียมเพิ่ม ¥500 ทำให้ตัดสินใจได้ในวันนั้น ช่องทางซื้ออื่นมีเงื่อนไขของตัวเอง จึงควรอ่านตอนชำระเงิน ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "จุดชมวิวในโตเกียวที่ไหนเปิดถึงดึกที่สุด?",
    a: `Tokyo Tower Main Deck เปิดถึง 23:00 และเข้าได้ช้าที่สุด 22:30 ส่วน Shibuya Sky เปิดถึง 22:30 เข้าได้ช้าที่สุด 21:20 และ Skytree ห้องฝั่งใต้ของศาลาว่าการ และ Tokyo City View เปิดถึง 22:00 เวลาเปิดเปลี่ยนตามวันที่ จึงควรตรวจสอบวันที่คุณจะไป ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

// การ์ดใต้ตารางเปรียบเทียบ: ทัวร์กลางคืนโตเกียว Tokyo Subway Ticket และ Klook eSIM (สามรายการเดียวกับฉบับภาษาอังกฤษ)
const SAME_DAY_COPY: Partial<KlookSameDayCard>[] = [
  {
    kind: "ทัวร์กลางคืน",
    label: "ทัวร์กลางคืนโตเกียว: อุเอโนะ อากิฮาบาระ ชิบูย่า และคาราโอเกะ",
    ctaLabel: "ดูทัวร์กลางคืนโตเกียว →",
    why: "สำหรับช่วงเย็นหลังขึ้นจุดชมวิวตอนกลางวัน ทัวร์พร้อมไกด์จากอุเอโนะผ่านอากิฮาบาระไปถึงห้าแยกชิบูย่า รวมค่ารถไฟระหว่างจุดแวะตามที่หน้าจองของ Klook ระบุ ควรเทียบเวลาเริ่มทัวร์ในหน้าจองกับรอบเข้าชมจุดชมวิวของคุณ",
  },
  {
    kind: "บัตรโดยสาร",
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชั่วโมง)",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    why: "ชิบูย่า โอชิอาเกะ อากาบาเนะบาชิ และโทโจมาเอะเป็นสถานีรถไฟใต้ดินทั้งหมด บัตร 24, 48 หรือ 72 ชั่วโมงจึงใช้ไปจุดชมวิวสองแห่งในวันเดียวได้ แต่ใช้กับสาย JR อย่างสายยามาโนเตะไม่ได้",
  },
  {
    kind: "eSIM",
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM ญี่ปุ่นของ Klook →",
    why: "ตั๋วจาก Klook เป็นตั๋วอิเล็กทรอนิกส์บนมือถือ และทุกจุดชมวิวในหน้านี้ขึ้นอยู่กับสภาพอากาศ การมีอินเทอร์เน็ตมือถือตั้งแต่สนามบินทำให้เปิดใบยืนยันการจอง แผนที่ และพยากรณ์อากาศได้ในวันนั้น",
  },
];
const sameDayCards: KlookSameDayCard[] = observationDecksSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_COPY[i]),
);

// โรงแรมหลังการ์ด (เหมือนฉบับภาษาอังกฤษ ไม่ซ้ำสามรายการที่อยู่ในการ์ดแล้ว)
const HOTEL_COPY: Record<string, Partial<KlookTripPrepItem>> = {
  [observationDecksSameDayPrep[3].url]: {
    label: "โรงแรมใกล้ Tokyo Skytree (โอชิอาเกะ)",
    ctaLabel: "ดูโรงแรมย่านโอชิอาเกะ →",
    why: "Skytree อยู่ห่างสถานีโอชิอาเกะ 1 นาที การพักที่โอชิอาเกะหรืออาซากุสะซึ่งอยู่ติดกัน ทำให้เดินกลับที่พักได้ใกล้ ๆ หลังรอบเข้าชมช่วงเย็น",
  },
  [observationDecksSameDayPrep[4].url]: {
    label: "โรงแรมย่านชิบูย่า",
    ctaLabel: "ดูโรงแรมย่านชิบูย่า →",
    why: "Shibuya Sky อยู่บนสถานีชิบูย่า และรอบพระอาทิตย์ตกจบหลังมืด การพักที่ชิบูย่าทำให้ใช้เวลากลับที่พักเพียงไม่กี่นาที",
  },
  [observationDecksSameDayPrep[5].url]: {
    label: "โรงแรมใกล้ Tokyo Tower (ฮามามัตสึโจ / ชิบะโคเอ็น)",
    ctaLabel: "ดูโรงแรมใกล้ Tokyo Tower →",
    why: "Main Deck ของ Tokyo Tower เข้าได้ถึง 22:30 ดึกที่สุดในสามแห่ง และฮามามัตสึโจยังเป็นสถานีโมโนเรลไปสนามบินฮาเนดะ",
  },
};
const hotelItems: KlookTripPrepItem[] = observationDecksSameDayPrep
  .filter((item) => !observationDecksSameDayCards.some((c) => c.url === item.url))
  .map((item) => withKlookLocale(item, LOCALE, HOTEL_COPY[item.url] ?? {}));

const DAY_EXTRA_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "ทัวร์รถบัสเที่ยวโตเกียว 1 วัน",
    ctaLabel: "ดูทัวร์โตเกียว 1 วัน →",
    why: "จุดชมวิวใช้เวลาเพียง 1–2 ชั่วโมงของวัน เวลาที่เหลือจึงใช้เที่ยวในเมืองได้ ทัวร์พร้อมไกด์พาชมสวนพระราชวังอิมพีเรียล อาซากุสะ และ Tokyo Skytree พร้อมระบบบรรยายเสียงหลายภาษา",
  },
  {
    label: "ทัวร์อาหารกลางคืนชินจูกุ: โอโมอิเดะโยโกโจ คาบุกิโจ และโกลเดนไก",
    ctaLabel: "ดูทัวร์กลางคืนชินจูกุ →",
    why: "สำหรับช่วงเย็นหลังรอบพระอาทิตย์ตก ทัวร์เดินแบบกลุ่ม 3 ชั่วโมงผ่านโอโมอิเดะโยโกโจ คาบุกิโจ และโกลเดนไก ปิดท้ายด้วยเครื่องดื่มที่อิซากายะในโกลเดนไก",
  },
  {
    label: "รถรับส่งส่วนตัว ฮาเนดะหรือนาริตะ ⇄ โตเกียว",
    ctaLabel: "ดูรถรับส่งสนามบิน →",
    why: "จองไปยังที่อยู่โรงแรมโดยตรงแทนสถานีรถไฟ ใช้ได้ทั้งจากนาริตะและฮาเนดะ คนขับติดตามเที่ยวบินของคุณ สะดวกเมื่อเดินทางถึงในวันเดียวกับที่จองรอบเข้าชมช่วงเย็น",
  },
];
const dayExtras: KlookTripPrepItem[] = observationDecksDayExtras.map((item, i) =>
  withKlookLocale(item, LOCALE, DAY_EXTRA_COPY[i]),
);

const comboTours = [
  withKlookLocale(skytreeAquariumCombo, LOCALE, {
    title: "ตั๋วคอมโบ Tokyo Skytree + Sumida Aquarium",
    desc: "จุดชมวิวรวมกับพิพิธภัณฑ์สัตว์น้ำในอาคาร Solamachi เดียวกันที่ฐานของหอคอย",
  }),
  withKlookLocale(subwayCityViewCombo, LOCALE, {
    title: "Tokyo Subway Ticket 24 ชั่วโมง + ตั๋วเข้า TOKYO CITY VIEW",
    desc: "บัตรรถไฟใต้ดิน 24 ชั่วโมงรวมกับจุดชมวิวของ Roppongi Hills",
  }),
  withKlookLocale(tokyoSubwayTicket, LOCALE, {
    title: "Tokyo Subway Ticket (24 / 48 / 72 ชั่วโมง)",
    desc: "นั่งได้ไม่จำกัดทุกสายของ Tokyo Metro และ Toei Subway รับตั๋วเมื่อเดินทางถึงได้โดยไม่ต้องต่อคิวซื้อ",
  }),
];

const gygListings = [
  { ...gygShibuyaSky, what: "ตั๋วเข้า Shibuya Sky บน GetYourGuide รวมทัวร์เดินพร้อมไกด์ที่มีรอบขึ้นดาดฟ้า" },
  { ...gygTokyoSkytree, title: "Tokyo Skytree", what: "ตั๋วเข้า Skytree บน GetYourGuide ทั้งแบบที่รวมและไม่รวม Tembo Galleria ระดับ 450 ม." },
  { ...gygTokyoTower, title: "Tokyo Tower", what: "ตั๋ว Main Deck และ Top Deck Tour ในหน้าของ Tokyo Tower เอง" },
];

/** ตารางที่ระบุวันที่ตรวจสอบ กรอบเดียวกับฉบับภาษาอังกฤษ */
function DeckTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={`${h}-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, i) => (
                  <td key={i} className={i === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "จุดชมวิวโตเกียว" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThTokyoObservationDecksPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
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
            เปรียบเทียบจุดชมวิวในโตเกียวแบบเคียงข้างกัน ทั้งราคาออนไลน์และหน้างาน ความสูง เป็นแบบกลางแจ้งหรือไม่ และตั๋วหมดเร็วแค่ไหน พร้อมจุดชมวิวฟรีและที่ไปแทนเมื่อตั๋ว Shibuya Sky หมด
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาอย่างเป็นทางการ", "ตัวเลือกฟรี"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* เริ่มด้วยคำตอบ */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>คำตอบสั้น ๆ</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky vs Skytree vs Tokyo Tower: ควรเลือกที่ไหน?</h2>
          <p className={styles.bodyText}>
            <strong>ผู้ใหญ่จ่ายออนไลน์ ¥2,700–¥3,400 สำหรับดาดฟ้ากลางแจ้ง 229 ม. ของ Shibuya Sky เริ่ม ¥1,800 สำหรับจุดชมวิวระดับ 350 ม. ของ Tokyo Skytree (วันที่ในเดือนธันวาคม {SKYTREE_DEC}) ¥1,500 สำหรับ Main Deck 150 ม. ของ Tokyo Tower และไม่เสียเงินเลยสำหรับจุดชมวิว 202 ม. ของศาลาว่าการกรุงโตเกียวในชินจูกุ</strong>{" "}
            <strong>อยากดูพระอาทิตย์ตกเลือก Shibuya Sky อยากได้วิวสูงที่สุดเลือก Skytree (สูงสุด 450 ม.) และอยากไปฟรีเลือกศาลาว่าการ ส่วน Tokyo Tower เป็นจุดชมวิวแบบเสียเงินที่ถูกที่สุดและเข้าได้ดึกที่สุด ถึง 22:30</strong>{" "}
            ตรวจสอบข้อมูลจากเว็บไซต์อย่างเป็นทางการของแต่ละแห่งเมื่อ {DEC5}
          </p>
          <p className={styles.bodyText}>
            หน้านี้มีไว้สำหรับการเลือก เมื่อเลือกได้แล้ว คู่มือ<Link href={PAGES.skytree} style={LINK}>ตั๋ว Tokyo Skytree</Link> คู่มือ<Link href={PAGES.shibuya} style={LINK}>ตั๋ว Shibuya Sky</Link> (ช่วงราคา รอบพระอาทิตย์ตก เว็บไซต์อย่างเป็นทางการเทียบกับ Klook) และ<Link href={PAGES.tower} style={LINK}>คู่มือตั๋ว Tokyo Tower (ภาษาอังกฤษ)</Link> มีตั๋วทุกประเภทและวิธีจองแต่ละแบบ ถ้าอยากดูจุดชมวิวไปพร้อมกับที่เที่ยวอื่นในเมือง ทั้ง 5 ที่ที่ต้องไป 5 ที่เที่ยวฟรี และราคา teamLab หรือดิสนีย์ ดู<Link href={PAGES.thingsToDo} style={LINK}>สิ่งที่น่าทำในโตเกียว (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* ตารางเปรียบเทียบ แถวแรกคือบทสรุป */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบแบบเคียงข้างกัน</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky, Skytree, Tokyo Tower และจุดชมวิวฟรีต่างกันอย่างไร?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["จุดชมวิว", "เหมาะกับ", "ความสูง", "ราคาผู้ใหญ่", "เวลาเปิด", "พระอาทิตย์ตกเดือนธันวาคม", "กลางแจ้งไหม", "ต้องจองล่วงหน้าไหม", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={9} style={{ fontSize: "0.9rem" }}>
                      <strong>สรุป:</strong> ดูพระอาทิตย์ตกเลือก Shibuya Sky (จองในวันที่เปิดขาย) อยากได้วิวสูงที่สุดหรือวันฝนตกเลือก Tokyo Skytree (ในอาคาร 450 ม.) ไปฟรีเลือกศาลาว่าการกรุงโตเกียว (202 ม.) ถูกที่สุดในแบบเสียเงินและเข้าได้ดึกที่สุดเลือก Tokyo Tower (¥1,500 เข้าได้ช้าที่สุด 22:30) อยากเห็น Tokyo Tower ใกล้ ๆ เลือก Tokyo City View (ออนไลน์ ¥2,200)
                    </td>
                  </tr>
                  {compareRows.map((row) => (
                    <tr key={row.deck}>
                      <td className={styles.tdProvider}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.height}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "ฟรี ไม่ต้องใช้ตั๋ว"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 แหล่งข้อมูล:{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>ตั๋ว Shibuya Sky (ผู้ดำเนินการ)</a>,{" "}
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" {...EXT}>Shibuya Sky (เว็บไซต์ท่องเที่ยวของรัฐบาลกรุงโตเกียว)</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>ตั๋ว Tokyo Skytree</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/open-hours/day_hours/" {...EXT}>เวลาเปิดของ Skytree ตามวันที่</a>,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>ราคาและเวลาเปิดของ Tokyo Tower</a>,{" "}
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>ห้องชมวิวศาลาว่าการกรุงโตเกียว</a>,{" "}
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>Tokyo City View</a>,{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>เวลาพระอาทิตย์ตกในโตเกียว ธันวาคม 2026 (หอดูดาวแห่งชาติญี่ปุ่น)</a>{" "}
            ราคาเดือนธันวาคมของ Skytree มาจากปฏิทินขายตั๋วออนไลน์อย่างเป็นทางการ ราคาเปลี่ยนตามวันที่ จึงควรตรวจสอบตอนจอง
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูรอบเวลา Shibuya Sky บน Klook →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดู Tokyo Skytree บน Klook →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดู Tokyo Tower บน Klook →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="จองไว้สำหรับวันเดียวกับจุดชมวิว" cards={sameDayCards} />

        <KlookTripPrep
          label="จองสำหรับวันเดียวกัน"
          heading="ควรจองอะไรสำหรับวันเดียวกับที่ไปจุดชมวิวในโตเกียว?"
          intro="จุดชมวิวใช้เวลา 1–2 ชั่วโมง การ์ดด้านบนครอบคลุมช่วงเย็นหลังจากนั้น การนั่งรถไฟใต้ดินระหว่างจุดชมวิว และอินเทอร์เน็ตมือถือสำหรับตั๋วอิเล็กทรอนิกส์ ส่วนรายการนี้คือที่พักใกล้จุดชมวิว ถ้ารอบเข้าชมของคุณจบหลังมืด"
          items={hotelItems}
        />

        <EsimCtaTop />

        {/* ที่ไปแทน */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตัวเลือกอื่น</span>
          <h2 className={styles.sectionTitle}>ถ้าตั๋ว Shibuya Sky หมด ไปที่ไหนแทนดี?</h2>
          <p className={styles.bodyText}>
            ขึ้นศาลาว่าการกรุงโตเกียวในชินจูกุ ซึ่งเข้าฟรี สูง 202 ม. ไม่รับจอง และห้องฝั่งใต้เข้าได้ถึง 21:30 เมื่อตั๋วผู้ใหญ่ของ Shibuya Sky หมดทางออนไลน์ ที่เคาน์เตอร์ก็ไม่มีขาย การไปต่อคิวที่ชิบูย่าจึงไม่ช่วยอะไร Main Deck ราคา ¥1,500 ของ Tokyo Tower ไม่ต้องจอง SKY LOUNGE ของ Ebisu Garden Place Tower เป็นอีกตัวเลือกฟรีที่หันไปทาง Tokyo Tower และห้องชมวิวฟรีชั้น 25 ของ Bunkyo Civic Center เปิดอีกครั้งเมื่อ 30 พฤศจิกายน 2026 ตรวจสอบเมื่อ {DEC5} (เอบิสึ ตรวจสอบเมื่อ {RECHECKED})
          </p>
          <DeckTable head={["ตัวเลือกอื่น", "ความสูง / ชั้น", "ราคาผู้ใหญ่", "เวลาเปิด", "สิ่งที่มองเห็น"]} rows={alternativeRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 สำหรับศาลาว่าการ ห้องชมวิว Bunkyo, Tokyo Tower และ Tokyo City View และ 2026-11-14 สำหรับเอบิสึ แหล่งข้อมูล:{" "}
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>ศาลาว่าการกรุงโตเกียว</a>,{" "}
            <a href="https://www.gotokyo.org/en/spot/74/index.html" {...EXT}>ศาลาว่าการในเว็บไซต์ท่องเที่ยวของโตเกียว</a>,{" "}
            <a href="https://gardenplace.jp/special/sp/top_of_yebisu/" {...EXT}>Ebisu Garden Place (TOP of YEBISU)</a>,{" "}
            <a href="https://www.city.bunkyo.lg.jp/b014/p003985.html" {...EXT}>ห้องชมวิว Bunkyo Civic Center</a>,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>Tokyo Tower</a>,{" "}
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>Tokyo City View</a>{" "}
            เราระบุว่าฟรีเฉพาะสถานที่ที่เว็บไซต์ของตัวเองระบุว่าเข้าฟรี
          </p>
        </section>

        {/* ตามรูปแบบการเที่ยว */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตามรูปแบบการเที่ยว</span>
          <h2 className={styles.sectionTitle}>ทริปนี้ควรเลือกจุดชมวิวไหนในโตเกียว?</h2>
          <p className={styles.bodyText}>
            มาครั้งแรกหรืออยากดูพระอาทิตย์ตก: Shibuya Sky วันฝนตก อยากได้ความสูง หรืออยากเห็นภูเขาไฟฟูจิ: Tokyo Skytree ไปดึกหรืออยากได้ตั๋วถูกกว่า: Tokyo Tower ไม่มีงบเลย: ศาลาว่าการกรุงโตเกียว ถ้าอยากเห็นเส้นขอบฟ้าของเมืองจากระดับน้ำ <Link href={PAGES.bayCruise}>ล่องเรืออ่าวโตเกียว (ภาษาอังกฤษ)</Link> เริ่ม ¥600 สำหรับเรือโดยสารจากท่าเรือฮิโนเดะไปโอไดบะ และล่องเรือพร้อมอาหารค่ำ ¥13,000 ฝั่งเดียวกันของอ่าว <Link href={PAGES.planets}>ตั๋ว teamLab Planets</Link> ขายตามวันที่และรอบเวลาเท่านั้น จึงควรจองรอบนั้นก่อนกำหนดจุดชมวิวช่วงเย็น
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ถ้าคุณต้องการ…", "ไปที่", "เหตุผล", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {purposeRows.map((row) => (
                    <tr key={row.who}>
                      <td className={styles.tdProvider}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "ฟรี"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-11-14 สำหรับราคา เวลาเปิด และราคาเด็ก (เว็บไซต์อย่างเป็นทางการด้านบน) เวลาพระอาทิตย์ตกมาจากตารางปี 2026 ของหอดูดาวแห่งชาติญี่ปุ่น ช่วงที่เห็นภูเขาไฟฟูจิมาจากศาลาว่าการและ Skytree ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* Shibuya Sky vs Skytree */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบกันตรง ๆ</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky กับ Tokyo Skytree ที่ไหนดีกว่า?</h2>
          <p className={styles.bodyText}>
            Shibuya Sky ดีกว่าสำหรับวิวกลางแจ้งและภาพพระอาทิตย์ตกเหนือห้าแยกชิบูย่า ราคาออนไลน์ ¥2,700 ก่อน 15:00 หรือ ¥3,400 ตั้งแต่ 15:00 ส่วน Tokyo Skytree ดีกว่าเรื่องความสูง (350 ม. และ 450 ม.) ตั๋ววันธรรมดาที่ถูกกว่า (ระดับ 350 ม. ¥2,000–¥2,200 ในวันธรรมดาเดือนธันวาคม) และวันที่อากาศไม่แน่นอน เพราะจุดชมวิวอยู่ในอาคาร ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable head={["", "Shibuya Sky", "Tokyo Skytree"]} rows={versusRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 สำหรับความสูง ราคา และเวลาเปิด (<a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>Shibuya Sky</a>, <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>Tokyo Skytree</a> ราคาเดือนธันวาคมของ Skytree มาจากปฏิทินขายตั๋วออนไลน์อย่างเป็นทางการ) ส่วนเวลาที่ใช้ ภูเขาไฟฟูจิ และเงื่อนไขการคืนเงิน ตรวจสอบเมื่อ {CHECKED}
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูวันที่ว่างของ Shibuya Sky บน Klook →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูวันที่ว่างของ Tokyo Skytree บน Klook →
            </KlookLink>
          </div>
        </section>

        {/* Tokyo Tower vs Skytree */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>หอคอยกับหอคอย</span>
          <h2 className={styles.sectionTitle}>ราคา Tokyo Tower กับ Skytree ที่ไหนถูกกว่า?</h2>
          <p className={styles.bodyText}>
            Tokyo Tower ถูกกว่า Main Deck ระดับ 150 ม. ราคาผู้ใหญ่ ¥1,500 ทุกวัน ส่วนจุดชมวิวระดับ 350 ม. ของ Skytree เริ่ม ¥1,800 และวันที่ในเดือนธันวาคมราคา {SKYTREE_DEC} เลือก Skytree ถ้าต้องการความสูง (350 ม. และ 450 ม. เทียบกับ 150 ม. และ 250 ม. ของ Tokyo Tower) และเลือก Tokyo Tower ถ้าต้องการราคาและไปช่วงค่ำ เพราะเข้าได้ช้าที่สุด 22:30 เทียบกับ 21:00 ของ Skytree ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable
            head={["ตั๋วผู้ใหญ่", "Tokyo Tower", "Tokyo Skytree"]}
            rows={[
              ["ถูกกว่า", "Tokyo Tower ถูกกว่า ¥300 ถึง ¥1,700 สำหรับจุดชมวิวระดับล่าง", "—"],
              ["จุดชมวิวระดับล่าง", "Main Deck (150 ม.) ¥1,500 ทุกวัน ทั้งออนไลน์และหน้างาน", "ระดับ 350 ม. ออนไลน์เริ่ม ¥1,800 ที่เคาน์เตอร์มีค่าธรรมเนียมเพิ่ม ¥500"],
              ["วันธรรมดาเดือนธันวาคม", "¥1,500", "¥2,000 (วันพุธ) หรือ ¥2,200"],
              ["วันเสาร์อาทิตย์เดือนธันวาคม", "¥1,500", "¥2,800"],
              ["26 ธ.ค.–3 ม.ค.", "¥1,500", "¥3,200"],
              ["จุดชมวิวระดับบน", "Top Deck Tour (150 ม. + 250 ม.) ออนไลน์ ¥3,300 / ที่เคาน์เตอร์ ¥3,500", "ระดับ 350 ม. + 450 ม. ออนไลน์เริ่ม ¥3,000"],
              ["เวลาเข้าชมได้ช้าที่สุด", "22:30 (Main Deck)", "21:00"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 แหล่งข้อมูล:{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>en.tokyo-skytree.jp/ticket</a>{" "}
            และปฏิทินขายตั๋วออนไลน์อย่างเป็นทางการของ Skytree สำหรับวันที่ในเดือนธันวาคม ราคา Skytree วันเสาร์อาทิตย์และวันหยุดสูงกว่าวันธรรมดา ส่วนต่างจึงขึ้นอยู่กับวันที่คุณไป
          </p>
          <p className={styles.bodyText}>
            Skytree สูง 634 ม. เป็นสิ่งก่อสร้างที่สูงกว่า ส่วน Tokyo Tower สูง 333 ม. และเมื่อมองจากจุดชมวิวของ Skytree หรือศาลาว่าการ Tokyo Tower คือหนึ่งในแลนด์มาร์กที่คุณมองเห็น Skytree เหมาะจัดคู่กับวันเที่ยวอาซากุสะ ส่วน Tokyo Tower เหมาะกับสวนชิบะและรปปงงิ ทั้งสองแห่งเป็นจุดจอดของ<Link href={PAGES.busTour}>รถบัส hop-on hop-off โตเกียว (ภาษาอังกฤษ)</Link> (SKY HOP BUS) โดย Skytree อยู่ในเส้นทางสีแดง และ Tokyo Tower อยู่ในเส้นทางสีน้ำเงินและสีเขียว ตั๋วรถบัสไม่รวมค่าเข้าจุดชมวิว
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว Tokyo Skytree บน Klook →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว Tokyo Tower บน Klook →
            </KlookLink>
          </div>
        </section>

        {/* เวลาเปิด */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลาเปิด</span>
          <h2 className={styles.sectionTitle}>จุดชมวิวในโตเกียวปิดกี่โมง และเข้าได้ช้าที่สุดกี่โมง?</h2>
          <p className={styles.bodyText}>
            Main Deck ของ Tokyo Tower เปิดถึงดึกที่สุด ถึง 23:00 และเข้าได้ช้าที่สุด 22:30 ส่วน Shibuya Sky หยุดรับคนเข้าเวลา 21:20 และ Skytree เวลา 21:00 ถ้าวางแผนไปช่วงค่ำจึงต้องเผื่อเวลาเหล่านี้
          </p>
          <DeckTable head={["จุดชมวิว", "เวลาเปิด", "เวลาเข้าชมได้ช้าที่สุด", "วันปิดทำการ"]} rows={hoursRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบเมื่อ {CHECKED} ถ้าวันปิดทำการของศาลาว่าการตรงกับวันหยุด ห้องจะปิดในวันธรรมดาถัดไปแทน และอาจปิดกะทันหันเมื่ออากาศไม่ดี เวลาเปิดของ Skytree เปลี่ยนตามวันที่ จึงควรดูปฏิทินของวันที่คุณจะไป
          </p>
        </section>

        {/* เวลาที่ใช้และการเดินทาง */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วางแผน</span>
          <h2 className={styles.sectionTitle}>แต่ละจุดชมวิวใช้เวลานานแค่ไหน และไปอย่างไร?</h2>
          <p className={styles.bodyText}>
            เผื่อเวลา 1–2 ชั่วโมง Shibuya Sky และ Skytree อยู่ห่างจากสถานีไม่เกิน 1 นาที จึงจัดเข้ากับแผนการเดินทางส่วนอื่นของวันได้ง่าย
          </p>
          <DeckTable head={["จุดชมวิว", "เวลาที่ใช้", "สถานีใกล้ที่สุด"]} rows={accessRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบเมื่อ {CHECKED} &quot;ไม่ได้ประกาศ&quot; หมายความว่าผู้ดำเนินการไม่ได้ให้ตัวเลขไว้ หน้านี้จึงไม่ประมาณเอง ถ้าต้องการจัดจุดชมวิวเข้ากับแผนการเดินทางทั้งหมด ดู<Link href={PAGES.threeDay} style={LINK}>แผนเที่ยวโตเกียว 3 วัน (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* รายละเอียด Shibuya Sky */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Shibuya Sky</span>
          <h2 className={styles.sectionTitle}>จุดชมวิว Shibuya Sky เป็นอย่างไร?</h2>
          <p className={styles.bodyText}>
            Shibuya Sky คือจุดชมวิวบนดาดฟ้ากลางแจ้ง SKY STAGE สูง 229 ม. จากพื้นดิน อยู่บนยอดอาคาร Shibuya Scramble Square และเชื่อมกับสถานีชิบูย่าโดยตรง ผู้ใหญ่จ่ายออนไลน์ ¥2,700 สำหรับรอบก่อน 15:00 หรือ ¥3,400 ตั้งแต่ 15:00 เปิด 10:00–22:30 เข้าชมได้ช้าที่สุด 21:20 ไม่จำกัดเวลา และผู้เข้าชมส่วนใหญ่อยู่ประมาณ 90 นาที ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable
            head={["จุดชมวิว Shibuya Sky", "สิ่งที่เว็บไซต์อย่างเป็นทางการระบุ"]}
            rows={[
              ["สรุปสั้น ๆ", "ดาดฟ้ากลางแจ้งแห่งเดียวในบรรดาจุดชมวิวหลักของโตเกียว ควรจองรอบพระอาทิตย์ตกในวันที่เปิดขาย"],
              ["ชั้น", "เคาน์เตอร์ขายตั๋วอยู่ชั้น 14 พื้นที่ในอาคารอยู่ชั้น 45 และ 46 และ SKY STAGE กลางแจ้งอยู่บนดาดฟ้า"],
              ["วิว", "มองลงไปที่ห้าแยกชิบูย่าและเซ็นเตอร์ไกโดยตรง เห็น Tokyo Skytree และ Tokyo Tower และเห็นภูเขาไฟฟูจิทางทิศตะวันตกในวันที่อากาศแจ่มใส"],
              ["ราคาผู้ใหญ่", "ออนไลน์ ¥2,700 (ถึง 14:59) / ¥3,400 (ตั้งแต่ 15:00) ที่เคาน์เตอร์ ¥3,000 / ¥3,700"],
              ["การจอง", "เปิดขายล่วงหน้า 2 สัปดาห์ ถ้าตั๋วผู้ใหญ่ออนไลน์หมด ที่เคาน์เตอร์ก็หมดด้วย"],
              ["นำขึ้นดาดฟ้าได้", "โทรศัพท์ และกล้องหรือกล้องส่องทางไกลที่คล้องคอหรือเล็กพอใส่กระเป๋าเสื้อ"],
              ["ต้องฝากในล็อกเกอร์ชั้น 46", "กระเป๋า เป้ และกระเป๋าใบเล็ก ขาตั้งกล้อง โมโนพอด และไม้เซลฟี่ หูฟัง หมวก อาหารและเครื่องดื่ม"],
              ["เมื่อดาดฟ้าปิด", "ลมแรง ฝน หิมะ เมฆฝนฟ้าคะนองใกล้เข้ามา หมอกควันเคมี หรืออากาศร้อนจัด ไม่คืนเงินหลังเข้าแล้ว"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 แหล่งข้อมูล:{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>shibuya-scramble-square.com/sky/ticket</a>{" "}
            (ราคา ช่วงเปิดขาย กฎบนดาดฟ้า) และ{" "}
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" {...EXT}>gotokyo.org/en/spot/1749</a>{" "}
            (ความสูง เวลาเปิด เวลาที่ใช้ วิว การคืนเงิน)
          </p>
          <p className={styles.bodyText}>
            หมวกเป็นหนึ่งในของที่ต้องฝากไว้ในล็อกเกอร์ ซึ่งควรรู้ไว้ถ้าไปบนดาดฟ้ากลางแจ้งในเย็นเดือนธันวาคม หน้ากิจกรรมของผู้ดำเนินการแนะนำให้ผู้เข้าชมใช้ SKY GALLERY ในอาคารเมื่อดาดฟ้าปิด หน้านี้เปรียบเทียบจุดชมวิว ส่วนเรื่องการจอง ทั้งเวลาเปิดขายที่แน่นอน แต่ละรอบเวลา และสิ่งที่เกิดกับตั๋วเมื่ออากาศไม่ดี ดูคู่มือ<Link href={PAGES.shibuya} style={LINK}>ตั๋ว Shibuya Sky</Link>
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูรอบเวลา Shibuya Sky บน Klook →
            </KlookLink>
            <KlookLink href={sameDayCards[0].url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์กลางคืนโตเกียวไปห้าแยกชิบูย่า →
            </KlookLink>
          </div>
        </section>

        {/* รายละเอียด Skytree */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tokyo Skytree</span>
          <h2 className={styles.sectionTitle}>ทำไมต้องไป Tokyo Skytree?</h2>
          <p className={styles.bodyText}>
            Tokyo Skytree สูง 634 เมตร เป็นหอคอยที่สูงที่สุดในญี่ปุ่น มีจุดชมวิวสองระดับ คือ Tembo Deck ที่ระดับ 350 ม. และ Tembo Galleria ที่ระดับ 450 ม. เหมาะกับคนที่ต้องการความสูงและวิวที่มองได้ไกล มีส่วนพื้นกระจกสำหรับคนที่กล้า และในวันที่อากาศแจ่มใสมองเห็นได้ไกลถึงภูเขาไฟฟูจิ ระดับ 350 ม. ผู้ใหญ่เริ่ม ¥1,800 และตั๋วคอมโบระดับ 350 ม. + 450 ม. ออนไลน์เริ่ม ¥3,000 ถ้าเพิ่มระดับ 450 ม. หลังเข้าไปแล้วต้องจ่ายเพิ่ม ¥1,400 จากตั๋วระดับ 350 ม. การซื้อตั๋วคอมโบตั้งแต่แรกจึงถูกกว่าถ้าจะขึ้นทั้งสองระดับ
          </p>
          <p className={styles.bodyText}>
            Skytree อยู่ที่โอชิอาเกะ ใกล้อาซากุสะ จึงจัดคู่กับวันเที่ยวโตเกียวย่านเก่าได้ดี โดยทั่วไปจองง่ายกว่า Shibuya Sky แต่เคาน์เตอร์ขายตั๋ววันเดียวกันมีค่าธรรมเนียมเพิ่ม ¥500 การซื้อออนไลน์จึงประหยัดทั้งเงินและเวลา ปฏิทินวันที่อย่างเป็นทางการกำหนดราคาจุดชมวิวระดับ 350 ม. ไว้ที่ ¥2,200 ในวันธรรมดาส่วนใหญ่ และ ¥2,800 ในวันเสาร์อาทิตย์ ช่วงธันวาคม 2026 และมกราคม 2027 คู่มือ<Link href={PAGES.skytree} style={LINK}>ตั๋ว Tokyo Skytree</Link> มีช่วงราคาของทุกวันที่และการเทียบระดับ 350 ม. กับ 450 ม.
          </p>
        </section>

        {/* รายละเอียด Tokyo Tower */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tokyo Tower</span>
          <h2 className={styles.sectionTitle}>Tokyo Tower ปี 2026 ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            ผู้ใหญ่จ่าย ¥1,500 สำหรับ Main Deck ระดับ 150 ม. ทั้งออนไลน์และที่เคาน์เตอร์ และ ¥3,300 ออนไลน์หรือ ¥3,500 ที่เคาน์เตอร์สำหรับ Top Deck Tour ขึ้นไปที่ 250 ม. (ตรวจสอบเมื่อ {TODAY}) จะคุ้มค่าหรือไม่ขึ้นอยู่กับว่าซื้อแบบไหน
          </p>
          <p className={styles.bodyText}>
            Tokyo Tower เปิดในปี 1958 และสูง 333 เมตรตามตัวเลขของผู้ดำเนินการ เป็นสัญลักษณ์ที่ชวนคิดถึงของเส้นขอบฟ้าโตเกียว โครงเหล็กสีส้มขาวที่สว่างอยู่กลางเมืองยามค่ำคืน Main Deck ผู้ใหญ่ ¥1,500 นักเรียนมัธยมปลาย ¥1,200 นักเรียนประถมและมัธยมต้น ¥900 และตั้งแต่อายุ 4 ปี ¥600 เปิดถึง 23:00 และเข้าชมได้ช้าที่สุด 22:30 ระดับที่สูงกว่าต้องไปกับ Top Deck Tour ซึ่งเป็นทัวร์พร้อมไกด์แยกต่างหาก ราคา ¥3,300 เมื่อจองออนไลน์ หรือ ¥3,500 ที่เคาน์เตอร์
          </p>
          <p className={styles.bodyText}>
            ราคานี้ควรคิดให้ดี Top Deck Tour แพงกว่าตั๋ว Shibuya Sky ช่วงกลางวัน และสูงกว่าเพียงประมาณ 20 เมตร จึงเหมาะที่สุดถ้าคุณตั้งใจมาเพื่อตัวหอคอยเอง ในทางกลับกัน Main Deck เป็นจุดชมวิวแบบเสียเงินที่ถูกที่สุดในเมือง และเป็นแห่งสุดท้ายที่ยังให้คนเข้าในช่วงดึก ตรวจสอบข้อมูลจาก tokyotower.co.jp เมื่อ {RECHECKED}
          </p>
        </section>

        {/* เวลาเปิด Tokyo Tower */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เวลาเปิด Tokyo Tower</span>
          <h2 className={styles.sectionTitle}>Tokyo Tower เปิดกี่โมงถึงกี่โมง?</h2>
          <p className={styles.bodyText}>
            Main Deck ของ Tokyo Tower เปิดทุกวัน 9:00–23:00 เข้าชมได้ช้าที่สุด 22:30 (เร็วขึ้นเมื่อคนเยอะ) และ Top Deck Tour เปิด 9:00–22:45 เข้าชมได้ช้าที่สุด 22:15 ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable
            head={["Tokyo Tower", "เวลาเปิด", "เวลาเข้าชมได้ช้าที่สุด", "ผู้ใหญ่"]}
            rows={[
              ["เข้าได้ดึกที่สุดในจุดชมวิวหลักของโตเกียว", "—", "22:30 (Main Deck)", "¥1,500"],
              ["Main Deck (150 ม.)", "9:00–23:00", "22:30 เร็วขึ้นเมื่อคนเยอะ", "¥1,500"],
              ["Top Deck Tour (150 ม. + 250 ม.)", "9:00–22:45", "22:15 อาจหยุดเมื่ออากาศไม่ดี", "ออนไลน์ ¥3,300 / ที่เคาน์เตอร์ ¥3,500"],
              ["TOKYO DIAMOND TOUR (รวมเลานจ์)", "ออกทุกชั่วโมง 12:00–18:00", "รอบออก 18:00", "¥7,000"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 แหล่งข้อมูล:{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>{" "}
            ประเภทตั๋วและวิธีจองอยู่ใน<Link href={PAGES.tower} style={LINK}>คู่มือตั๋ว Tokyo Tower (ภาษาอังกฤษ)</Link>
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว Tokyo Tower บน Klook →
            </KlookLink>
          </div>
        </section>

        {/* ฟรี */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ตัวเลือกฟรี</span>
          <h2 className={styles.sectionTitle}>จุดชมวิวในโตเกียวที่ไหนเข้าฟรี?</h2>
          <p className={styles.bodyText}>
            ศาลาว่าการกรุงโตเกียวในชินจูกุเข้าฟรีและสูง 202 ม. ห้องชมวิวชั้น 25 ของ Bunkyo Civic Center (ประมาณ 105 ม. เปิด 9:00–20:30) ซึ่งเปิดอีกครั้งเมื่อ 30 พฤศจิกายน 2026 ก็เข้าฟรีเช่นกัน (ทั้งสองแห่งตรวจสอบเมื่อ {DEC5}) และ SKY LOUNGE ของ Ebisu Garden Place Tower ก็ฟรี (ตรวจสอบเมื่อ {RECHECKED}) ศาลาว่าการไม่รับจอง และหน้าเว็บของตัวเองระบุว่าต้องรอเข้า 20–30 นาที ศาลาว่าการกรุงโตเกียว (Tocho) ในชินจูกุมีห้องชมวิวที่ชั้น 45 ความสูง 202 เมตร และเข้าฟรี จากที่นี่มองเห็นทั้ง Skytree และ Tokyo Tower ซึ่งเป็นจุดสำคัญ เพราะได้เห็นเส้นขอบฟ้าทั้งหมดรวมถึงสองหอคอยที่ปกติต้องเสียเงินขึ้นไป วิวพาโนรามาด้านตะวันตกของโตเกียวสวย และในวันที่อากาศแจ่มใสอาจเห็นภูเขาไฟฟูจิ
          </p>
          <p className={styles.bodyText}>
            สิ่งที่ต้องระวังคือวันและเวลาเปิด ซึ่งมีคนพลาดอยู่บ่อย ๆ ห้องฝั่งใต้เปิด 9:30–22:00 เข้าได้ช้าที่สุด 21:30 และปิดวันอังคารที่ 1 และ 3 ของทุกเดือน ห้องฝั่งเหนือเปิด 9:30–17:30 เข้าได้ช้าที่สุด 17:00 และปิดวันจันทร์ที่ 2 และ 4 ควรตรวจสอบว่าห้องไหนเปิดในวันที่คุณจะไปก่อนเดินทางข้ามเมือง ตรวจสอบข้อมูลจากเว็บไซต์ของรัฐบาลกรุงโตเกียวเมื่อ {CHECKED}
          </p>
        </section>

        {/* จุดชมวิวอื่น */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>จุดชมวิวอื่น</span>
          <h2 className={styles.sectionTitle}>โตเกียวมีจุดชมวิวอื่นอีกไหม?</h2>
          <p className={styles.bodyText}>
            มี <strong>Azabudai Hills</strong> ยังไม่มีจุดชมวิวแบบขายตั๋วที่ยืนยันได้ ข้อมูลอย่างเป็นทางการระบุถึง Hills House Sky Room Cafe &amp; Bar ที่ชั้น 34 ของ Mori JP Tower เปิด 9:00–21:00 ไม่รับจอง และมองเห็น Tokyo Tower จึงควรมองว่าเป็นคาเฟ่ที่มีวิว ทางออก 5 ของสถานีคามิยะโจเชื่อมถึงโดยตรง ตรวจสอบเมื่อ {CHECKED} Tokyo City View เอบิสึ และ Bunkyo Civic Center อยู่ในตารางตัวเลือกอื่นด้านบน
          </p>
        </section>

        {/* เหมาะกับใคร */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เลือกแห่งไหน</span>
          <h2 className={styles.sectionTitle}>จุดชมวิวแต่ละแห่งในโตเกียวเหมาะกับใคร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เลือกจากสิ่งที่คุณอยากได้จากวิว ไม่ใช่ดูแค่ความสูง ด้านล่างคือความแตกต่างของทั้งสี่แห่ง
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            เมื่อเลือกจุดชมวิวได้แล้ว ตรวจสอบวันที่ของคุณ:
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว Shibuya Sky บน Klook →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว Tokyo Skytree บน Klook →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว Tokyo Tower บน Klook →
            </KlookLink>
          </div>
        </section>

        {/* พระอาทิตย์ตก */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>พระอาทิตย์ตก</span>
          <h2 className={styles.sectionTitle}>พระอาทิตย์ตกที่ Shibuya Sky เดือนธันวาคมกี่โมง?</h2>
          <p className={styles.bodyText}>
            พระอาทิตย์ตกในโตเกียวเวลา 16:28 ในวันที่ 1–13 ธันวาคม และ 16:37 ในวันที่ 31 ธันวาคม จึงควรเข้า Shibuya Sky ประมาณ 15:30–16:00 ทุกรอบตั้งแต่ 15:00 ราคาออนไลน์ ¥3,400 และรอบเหล่านี้เต็มก่อนหลังวันที่เปิดขายล่วงหน้า 2 สัปดาห์ ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable head={["ธันวาคม 2026", "พระอาทิตย์ตกในโตเกียว", "ควรเข้า Shibuya Sky ประมาณ"]} rows={decemberSunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 แหล่งข้อมูล:{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>หอดูดาวแห่งชาติญี่ปุ่น โตเกียว ธันวาคม 2026</a>{" "}
            เวลาเข้าเป็นคำแนะนำ ไม่ใช่กฎของผู้ดำเนินการ
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>จุดชมวิวไหนดีที่สุดตอนพระอาทิตย์ตก?</h3>
          <p className={styles.bodyText}>
            Shibuya Sky ดาดฟ้ากลางแจ้งแห่งเดียวในสี่แห่ง และเห็นภูเขาไฟฟูจิทางทิศตะวันตกในวันที่อากาศแจ่มใส เข้าก่อนพระอาทิตย์ตก 30–60 นาที จะได้เห็นทั้งช่วงกลางวัน พระอาทิตย์ตก และไฟเมืองที่เริ่มเปิดในการไปครั้งเดียว เวลาพระอาทิตย์ตกในโตเกียวต่างกันราวสองชั่วโมงครึ่งตลอดปี รอบที่ควรจองจึงขึ้นอยู่กับเดือนที่ไป แต่จะอยู่ในช่วงราคา ¥3,400 เสมอ
          </p>
          <DeckTable head={["วันที่", "พระอาทิตย์ตกในโตเกียว", "ควรเข้าประมาณ"]} rows={sunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            เวลาพระอาทิตย์ตกมาจากตารางปี 2026 ของหอดูดาวแห่งชาติญี่ปุ่น ตรวจสอบเมื่อ {CHECKED} พระอาทิตย์ตกเร็วที่สุดประมาณ 16:28 ในต้นเดือนธันวาคม และช้าที่สุดประมาณ 19:01 ในปลายเดือนมิถุนายน เวลาเข้าเป็นคำแนะนำของเรา ไม่ใช่กฎของผู้ดำเนินการ รายละเอียดแต่ละรอบและเวลาเปิดขายของแต่ละวัน ดูคู่มือ<Link href={PAGES.shibuya} style={LINK}>ตั๋ว Shibuya Sky</Link>
          </p>
        </section>

        {/* ภูเขาไฟฟูจิ */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภูเขาไฟฟูจิ</span>
          <h2 className={styles.sectionTitle}>จุดชมวิวไหนในโตเกียวมองเห็นภูเขาไฟฟูจิ?</h2>
          <p className={styles.bodyText}>
            Skytree, Shibuya Sky และศาลาว่าการต่างระบุว่าเห็นภูเขาไฟฟูจิได้ในวันที่อากาศแจ่มใส โอกาสดีที่สุดคือช่วงเดือนที่อากาศหนาว ศาลาว่าการระบุว่าธันวาคมถึงกุมภาพันธ์เห็นได้หลายวันที่สุด และ Skytree ระบุว่าอากาศช่วงหน้าหนาวหรือการไปช่วงเช้าตรู่ช่วยได้
          </p>
          <p className={styles.bodyText}>
            เว็บไซต์ท่องเที่ยวอย่างเป็นทางการของโตเกียวระบุว่าจุดชมวิวทั้งสองระดับของ Skytree และศาลาว่าการเป็นจุดชมภูเขาไฟฟูจิ เว็บไซต์ของ Tokyo Tower ไม่ได้กล่าวถึงวิวนี้ หน้านี้จึงไม่อ้างเช่นนั้น ไม่มีจุดชมวิวไหนรับประกันได้ในวันใดวันหนึ่ง ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* ฝนตก */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>อากาศไม่ดี</span>
          <h2 className={styles.sectionTitle}>ถ้าฝนตกที่ Shibuya Sky จะเป็นอย่างไร?</h2>
          <p className={styles.bodyText}>
            ดาดฟ้าอาจปิดเมื่ออากาศไม่ดีหรือลมแรง และไม่คืนเงินหลังเข้าแล้ว พื้นที่ชมวิวทั้งหมดก็อาจปิดเมื่ออากาศเลวร้าย จึงควรดูพยากรณ์อากาศก่อนออกเดินทาง
          </p>
          <p className={styles.bodyText}>
            หน้ากิจกรรมของผู้ดำเนินการระบุว่าผู้เข้าชมใช้ SKY GALLERY ในอาคารได้เมื่อดาดฟ้าปิด สำหรับที่อื่น Skytree ไม่คืนเงินหลังออกตั๋วหรือกรณีทัศนวิสัยไม่ดี แต่ขายตั๋ววันเดียวกันที่เคาน์เตอร์ชั้น 4 โดยมีค่าธรรมเนียมเพิ่ม ¥500 ซึ่งเหมาะเมื่อพยากรณ์อากาศไม่แน่นอน ที่ Tokyo Tower บันไดกลางแจ้งหยุดให้บริการเมื่อฝนตกหรือมีพายุ ส่วนศาลาว่าการอาจปิดกะทันหัน ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* การจอง */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจองจุดชมวิวในโตเกียวล่วงหน้าไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            สำหรับรอบพระอาทิตย์ตกของ Shibuya Sky ต้องจอง เพราะเมื่อตั๋วผู้ใหญ่ออนไลน์หมด ที่เคาน์เตอร์ก็ไม่มีเช่นกัน Skytree ควรจองเพื่อเลี่ยงค่าธรรมเนียมเพิ่ม ¥500 เมื่อซื้อในวันนั้น ส่วน Main Deck ของ Tokyo Tower และศาลาว่าการไม่ต้องจอง
          </p>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={step.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              จองรอบ Shibuya Sky บน Klook →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              จอง Tokyo Skytree บน Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="ช่วงเวลาที่เหลือของวัน"
          heading="นอกจากจุดชมวิวในโตเกียว วันนั้นทำอะไรได้อีก?"
          intro="จุดชมวิวใช้เวลา 1–2 ชั่วโมงของวัน สามรายการนี้ครอบคลุมช่วงกลางวัน ช่วงเย็นหลังรอบพระอาทิตย์ตก และการเดินทางจากสนามบินเข้าเมือง"
          items={dayExtras}
        />
        <p className={styles.bodyText}>
          ยังเลือกย่านที่พักไม่ได้? <Link href={PAGES.whereToStay} style={LINK}>คู่มือเลือกที่พักในโตเกียว (ภาษาอังกฤษ)</Link> เปรียบเทียบแต่ละย่านไว้
        </p>

        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="จุดชมวิวในโตเกียว: คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="ตั๋วคอมโบและบัตรที่น่าสนใจ"
          intro="สองแพ็กเกจที่รวมจุดชมวิวกับอย่างอื่น และบัตรรถไฟใต้ดินสำหรับเดินทางระหว่างที่เหล่านั้น ราคาของ Klook เปลี่ยนตามวันที่ จึงควรเปิดหน้าจองเพื่อดูราคาในวันของคุณ"
          tours={comboTours}
        />

        <GygCompare
          slug={SLUG}
          heading="จุดชมวิวทั้งสามแห่งบน GetYourGuide"
          intro="Shibuya Sky เป็นจุดชมวิวเดียวในหน้านี้ที่รอบที่ต้องการหมดจริง ๆ ส่วน Skytree และ Tokyo Tower ต่างมีตั๋วแบบอัปเกรดที่เทียบกันแบบเคียงข้างได้ง่ายกว่าการดูทีละหน้า ทั้งสามแห่งมีหน้าของตัวเองบน GetYourGuide"
          listings={gygListings}
        />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-illumination-tours", title: "ชมไฟประดับโตเกียว 2026: วันที่ เวลา และที่ไหนดูฟรี (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-bay-cruise", title: "ล่องเรืออ่าวโตเกียว (2026): Yakatabune vs Symphony เวลาและราคา (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "ตั๋ว Tokyo Tower (2026): ราคา Main Deck vs Top Deck และวิธีจอง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/shibuya-sky-tickets", title: "ตั๋ว Shibuya Sky (2026): ราคา รอบเวลาที่ควรไป และวิธีจอง" },
            { href: "/th/guides/attractions/teamlab-planets-tickets", title: "ตั๋ว teamLab Planets 2026 ราคา เวลา" },
            { href: "/th/guides/attractions/teamlab-borderless-tickets", title: "ตั๋ว teamLab Borderless (2026): ราคา รอบเวลา และช่องทางซื้อ" },
            { href: "/th/guides/attractions/tokyo-skytree-tickets", title: "ตั๋ว Tokyo Skytree (2026): ราคา และเลือกระดับ 350 ม. หรือ 450 ม." },
            { href: "/guides/attractions/things-to-do-tokyo", title: "สิ่งที่น่าทำในโตเกียว (2026): อะไรต้องจองก่อน อะไรไปได้เลย (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ตั๋วรถไฟใต้ดินโตเกียว 24 ชม. ¥1,000 72 ชม. ¥2,000" },
            { href: "/guides/transport/tokyo-transportation", title: "เดินทางในโตเกียว: รถไฟใต้ดิน JR หรือบัตรโดยสาร ค่าใช้จ่ายต่อวัน (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองวิวโตเกียวของคุณ</h2>
            <p className={styles.ctaBannerDesc}>
              ไม่ว่าจะเป็นดาดฟ้าชิบูย่าที่เป็นภาพจำ วิวสูงที่สุดจาก Skytree หรือ Tokyo Tower สไตล์ย้อนยุค การจองออนไลน์ช่วยประหยัดเวลาที่ทางเข้า และได้รอบเวลาที่ต้องการก่อน
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                Shibuya Sky →
              </KlookLink>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                Tokyo Skytree →
              </KlookLink>
              <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                Tokyo Tower →
              </KlookLink>
              <GygCompareButton slug={SLUG} listing={gygTokyoEntryTickets} label="ทั้งสามแห่งบน GetYourGuide →" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
