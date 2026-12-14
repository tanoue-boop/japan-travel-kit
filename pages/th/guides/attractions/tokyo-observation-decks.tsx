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
    pick: "ชมพระอาทิตย์ตกและวิวกลางแจ้ง",
    height: "ดาดฟ้ากลางแจ้ง (SKY STAGE) ที่ความสูง 229 ม.",
    price: "ออนไลน์ ¥2,700 ก่อน 15:00 / ¥3,400 ตั้งแต่ 15:00 (ที่เคาน์เตอร์ ¥3,000 / ¥3,700 เฉพาะเมื่อตั๋วออนไลน์ยังไม่หมด)",
    hours: "10:00–22:30 เข้าชมได้ถึง 21:20",
    sunset: "16:28–16:37 แนะนำให้เข้าชมประมาณ 15:30 (ช่วงราคา ¥3,400)",
    open: "ใช่ ดาดฟ้าจะปิดเมื่อมีลมแรง ฝนตก หิมะตก หรือฟ้าผ่า",
    book: "ควรจอง เปิดขายล่วงหน้า 2 สัปดาห์ เวลา 00:00 น. ตามเวลาญี่ปุ่น หากตั๋วออนไลน์ขายหมด จะไม่มีตั๋วจำหน่ายที่เคาน์เตอร์เช่นกัน",
    url: SHIBUYA_SKY_URL,
    cta: "ตั๋ว Shibuya Sky →",
  },
  {
    deck: "Tokyo Skytree",
    pick: "ชมวิวจากจุดที่สูงที่สุดและเที่ยวในวันฝนตก",
    height: "ระดับ 350 ม. และ 450 ม. ในอาคาร",
    price: `เริ่ม ¥1,800 (ระดับ 350 ม.) ช่วงเดือนธันวาคม ${SKYTREE_DEC} ตั๋วเข้าชมทั้งสองระดับเริ่มต้นที่ ¥3,000 ซื้อที่เคาน์เตอร์มีค่าธรรมเนียมเพิ่มเติม ¥500`,
    hours: "วันธรรมดา 10:00–22:00 วันเสาร์–อาทิตย์เปิด 9:00 เข้าชมได้ถึง 21:00",
    sunset: "16:28–16:37 เป็นจุดชมวิวในอาคาร แม้ในวันที่มีเมฆมากก็ยังชมวิวได้",
    open: "ไม่ใช่ เป็นจุดชมวิวในอาคารที่มองผ่านกระจก",
    book: "แนะนำให้จอง ซื้อที่เคาน์เตอร์มีค่าธรรมเนียมเพิ่มเติม ¥500 ราคาแตกต่างกันไปตามวันที่เข้าชม",
    url: SKYTREE_URL,
    cta: "ตั๋ว Skytree →",
  },
  {
    deck: "Tokyo Tower",
    pick: "ค่าเข้าถูกที่สุดในบรรดาจุดชมวิวที่เสียค่าเข้า เปิดถึงดึกที่สุด",
    height: "Main Deck 150 ม. Top Deck 250 ม.",
    price: "Main Deck ¥1,500 (ราคาเดียวกันทั้งออนไลน์และหน้างาน) Top Deck Tour ออนไลน์ ¥3,300 / ¥3,500",
    hours: "Main Deck 9:00–23:00 เข้าชมได้ถึง 22:30",
    sunset: "16:28–16:37 สามารถเข้าชมได้ถึง 22:30 ซึ่งเป็นช่วงหลังฟ้ามืดไปแล้ว",
    open: "ไม่ใช่ จุดชมวิวในอาคาร",
    book: "Main Deck ไม่ต้องจอง Top Deck Tour ต้องเลือกเวลารอบเข้าชม",
    url: TOKYO_TOWER_URL,
    cta: "ตั๋ว Tokyo Tower →",
  },
  {
    deck: "อาคารศาลาว่าการกรุงโตเกียว (Tokyo Metropolitan Government Building หรือ Tocho)",
    pick: "ฟรี",
    height: "202 ม. ชั้น 45",
    price: "ฟรี",
    hours: "ห้องฝั่งใต้ 9:30–22:00 (เข้าชมได้ถึง 21:30) ห้องฝั่งเหนือ 9:30–17:30 (เข้าชมได้ถึง 17:00)",
    sunset: "16:28–16:37 ห้องฝั่งใต้ยังเปิดหลังฟ้ามืด",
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
    hours: "10:00–22:00 เข้าชมได้ถึง 21:30",
    sunset: "16:28–16:37",
    open: "ไม่ใช่ ในอาคาร",
    book: "ไม่จำเป็น สามารถซื้อตั๋วสำหรับเข้าชมในวันนั้นได้ที่เคาน์เตอร์",
    url: CITY_VIEW_URL,
    cta: "City View + บัตรรถไฟใต้ดิน →",
  },
];

/** ที่อื่นแทน Shibuya Sky เมื่อตั๋วหมด จุดชมวิวฟรีหรือถูกกว่า ตรวจสอบจากเว็บไซต์อย่างเป็นทางการของแต่ละแห่ง */
const alternativeRows = [
  ["ศาลาว่าการกรุงโตเกียว (ชินจูกุ)", "202 ม. ชั้น 45", "ฟรี", "ห้องฝั่งใต้ 9:30–22:00 เข้าชมได้ถึง 21:30 ปิดวันอังคารสัปดาห์ที่ 1 และ 3 ของเดือน", "Skytree อ่าวโตเกียว และภูเขาไฟฟูจิในวันที่อากาศแจ่มใส"],
  ["Ebisu Garden Place Tower SKY LOUNGE (TOP of YEBISU)", "ชั้น 38–39", "ฟรี", "ไม่มีข้อมูลเวลาเปิดให้บริการบนเว็บไซต์ทางการ", "Tokyo Tower, Skytree และสะพานเรนโบว์"],
  ["จุดชมวิวอาคาร Bunkyo Civic Center", "ประมาณ 105 ม. ชั้น 25", "ฟรี", "9:00–20:30 กลับมาเปิดให้บริการอีกครั้งเมื่อวันที่ 30 พ.ย. 2026 หลังการปรับปรุง ปิด 20 ธ.ค. 2026 และ 29 ธ.ค.–3 ม.ค.", "Skytree ทางทิศตะวันออก ชินจูกุและภูเขาไฟฟูจิทางทิศตะวันตก"],
  ["Tokyo Tower Main Deck", "150 ม.", "¥1,500", "9:00–23:00 เข้าชมได้ถึง 22:30", "จุดชมวิวที่เสียค่าเข้าซึ่งถูกที่สุด และเข้าได้ดึกที่สุด"],
  ["Tokyo City View (Roppongi Hills ชั้น 52)", "ชั้น 52", "ออนไลน์ ¥2,200 / หน้างาน ¥2,400 (13 พ.ย. 2026–14 ก.พ. 2027)", "10:00–22:00 เข้าชมได้ถึง 21:30", "ในอาคาร เห็น Tokyo Tower ใกล้ ๆ"],
];

/** เลือกจุดชมวิวตามรูปแบบการเที่ยว */
const purposeRows = [
  { who: "มาโตเกียวครั้งแรก", pick: "Shibuya Sky", why: "วิวจากดาดฟ้ากลางแจ้งเหนือห้าแยกชิบูย่าเป็นวิวที่คนส่วนใหญ่ตั้งใจมาชม จองทันทีที่เปิดขายตั๋วสำหรับวันที่ต้องการ", url: SHIBUYA_SKY_URL, cta: "Shibuya Sky →" },
  { who: "ชมพระอาทิตย์ตก", pick: "Shibuya Sky", why: "เข้าชมก่อนพระอาทิตย์ตก 30–60 นาที (16:35 ในวันที่ 15 พฤศจิกายน) ตั๋วรอบชมพระอาทิตย์ตกมักขายหมดก่อน จึงควรจองทันทีที่เปิดขาย", url: SHIBUYA_SKY_URL, cta: "Shibuya Sky →" },
  { who: "วันฝนตกหรือลมแรง", pick: "Tokyo Skytree", why: "อยู่ในอาคาร จุดชมวิวจึงยังเปิด การซื้อตั๋วที่เคาน์เตอร์ในวันเข้าชม (ค่าธรรมเนียมเพิ่มเติม ¥500) ช่วยให้คุณตรวจสอบสภาพท้องฟ้าก่อนตัดสินใจได้ ไม่คืนเงินกรณีทัศนวิสัยไม่ดี", url: SKYTREE_URL, cta: "Skytree →" },
  { who: "มากับเด็ก", pick: "Tokyo Tower หรือ Skytree", why: "Main Deck ของ Tokyo Tower ราคา ¥900 สำหรับนักเรียนประถมและมัธยมต้น และ ¥600 สำหรับเด็กอายุตั้งแต่ 4 ปีขึ้นไป ส่วน Skytree เริ่ม ¥900 สำหรับอายุ 6–14 ปี ส่วนเด็กอายุไม่เกิน 5 ปีเข้าชมฟรี", url: TOKYO_TOWER_URL, cta: "Tokyo Tower →" },
  { who: "อยากเห็นภูเขาไฟฟูจิ", pick: "Skytree หรือศาลาว่าการกรุงโตเกียว ช่วงธันวาคม–กุมภาพันธ์", why: "ช่วงที่อากาศหนาวและท้องฟ้าแจ่มใสมีโอกาสเห็นภูเขาไฟฟูจิมากที่สุด ศาลาว่าการระบุว่าช่วงเดือนธันวาคมถึงกุมภาพันธ์เป็นช่วงที่มีจำนวนวันที่มองเห็นภูเขาไฟฟูจิมากที่สุด ไม่มีจุดชมวิวแห่งใดรับประกันได้ว่าจะมองเห็นภูเขาไฟฟูจิ", url: SKYTREE_URL, cta: "Skytree →" },
  { who: "ประหยัดค่าเข้าชม", pick: "ศาลาว่าการกรุงโตเกียว", why: "ฟรี สูง 202 ม. และเห็นทั้ง Skytree และ Tokyo Tower ควรตรวจสอบว่าจุดชมวิวฝั่งใดเปิดให้บริการในวันที่คุณจะไป", url: "", cta: "" },
  { who: "ช่วงดึก", pick: "Tokyo Tower", why: "Main Deck เข้าชมได้ถึง 22:30 ส่วน Shibuya Sky 21:20 และ Skytree 21:00", url: TOKYO_TOWER_URL, cta: "Tokyo Tower →" },
];

const hoursRows = [
  ["Shibuya Sky", "10:00–22:30", "21:20", "วันที่ 1 มกราคม และอาจมีวันปิดให้บริการชั่วคราว"],
  ["Tokyo Skytree", "วันธรรมดา 10:00–22:00 วันเสาร์–อาทิตย์และวันหยุดเปิด 9:00", "21:00", "ไม่ได้ระบุวันปิดทำการ โดยเวลาเปิดให้บริการแตกต่างกันไปในแต่ละวัน"],
  ["Tokyo Tower Main Deck", "9:00–23:00", "22:30", "ไม่ได้ระบุ"],
  ["Tokyo Tower Top Deck Tour", "9:00–22:45", "22:15", "ไม่ได้ระบุ"],
  ["ศาลาว่าการ ห้องฝั่งใต้", "9:30–22:00", "21:30", "วันอังคารสัปดาห์ที่ 1 และ 3 ของเดือน 29–31 ธ.ค. 2–3 ม.ค. และวันที่มีการตรวจสอบอาคาร"],
  ["ศาลาว่าการ ห้องฝั่งเหนือ", "9:30–17:30", "17:00", "วันจันทร์สัปดาห์ที่ 2 และ 4 ของเดือน 29–31 ธ.ค. 2–3 ม.ค. และวันที่มีการตรวจสอบอาคาร"],
  ["Tokyo City View", "10:00–22:00", "21:30", "ไม่มีการระบุวันปิดทำการในช่วงจนถึง 14 ก.พ. 2027"],
  ["จุดชมวิวอาคาร Bunkyo Civic Center (ฟรี)", "9:00–20:30", "—", "20 ธ.ค. 2026 และ 29 ธ.ค.–3 ม.ค."],
];

const accessRows = [
  ["Shibuya Sky", "โดยทั่วไปใช้เวลาประมาณ 90 นาที โดยไม่จำกัดระยะเวลาเข้าชม", "เชื่อมกับสถานีชิบูย่าโดยตรง"],
  ["Tokyo Skytree", "จุดชมวิวระดับ 350 ม. ใช้เวลาประมาณ 1 ชั่วโมง หากเข้าชมทั้งสองระดับใช้เวลา 1–1.5 ชั่วโมง", "สถานีโตเกียวสกายทรีหรือสถานีโอชิอาเกะ เดิน 1 นาที"],
  ["Tokyo Tower", "ไม่มีข้อมูลระยะเวลาเข้าชม", "สถานีอากาบาเนะบาชิ เดิน 5 นาที สถานีโอนาริมง เดิน 6 นาที และสถานีคามิยะโจ เดิน 7 นาที"],
  ["ศาลาว่าการกรุงโตเกียว", "ไม่มีข้อมูลระยะเวลาเข้าชม", "สถานีโทโจมาเอะ (Tochomae) ทางออก A4 เดินประมาณ 1 นาที"],
  ["Tokyo City View", "ไม่มีข้อมูลระยะเวลาเข้าชม", "สถานีรปปงงิ (สายฮิบิยะ) ทางออก 1C เดิน 3 นาที"],
];

const versusRows = [
  ["ความสูง", "ดาดฟ้าที่ความสูง 229 ม.", "จุดชมวิวระดับ 350 ม. และ 450 ม."],
  ["ลักษณะ", "ดาดฟ้ากลางแจ้ง", "ในอาคาร ชมวิวผ่านกระจก"],
  ["สรุป", "ชมพระอาทิตย์ตกและสัมผัสบรรยากาศกลางแจ้ง", "ชมวิวจากที่สูง เที่ยวในวันฝนตก และประหยัดค่าตั๋วในวันธรรมดา"],
  ["ตั๋วผู้ใหญ่", "ออนไลน์ ¥2,700 / ¥3,400", "เริ่ม ¥1,800 (ระดับ 350 ม.) เริ่ม ¥3,000 (ทั้งสองระดับ)"],
  ["ราคาตั๋วผู้ใหญ่ในเดือนธันวาคม", "¥2,700 ก่อน 15:00 และ ¥3,400 สำหรับรอบเข้าชมช่วงพระอาทิตย์ตก", "ระดับ 350 ม. วันธรรมดา ¥2,000–¥2,200 วันเสาร์–อาทิตย์ ¥2,800 ตั้งแต่ 26 ธ.ค. ¥3,200"],
  ["เวลาเข้าชมได้ช้าที่สุด", "21:20", "21:00"],
  ["เวลาที่ใช้โดยทั่วไป", "ประมาณ 90 นาที", "1–1.5 ชั่วโมง"],
  ["ภูเขาไฟฟูจิ", "มองเห็นได้ทางทิศตะวันตกในวันที่ท้องฟ้าแจ่มใส", "การมองเห็นขึ้นอยู่กับทัศนวิสัย โดยเห็นได้ดีที่สุดเมื่ออากาศหนาวและท้องฟ้าแจ่มใส"],
  ["อากาศไม่ดี", "ดาดฟ้าอาจปิด", "อาจไม่สามารถมองเห็นวิวได้เลย ไม่คืนเงินกรณีทัศนวิสัยไม่ดี"],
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
    desc: "คุณอยากชมวิวที่เป็นเอกลักษณ์ของโตเกียวมากที่สุด ดาดฟ้ากลางแจ้งอยู่เหนือห้าแยกชิบูย่าโดยตรง จึงสามารถชมวิวเมืองที่สวยเหมือนภาพในโปสการ์ด พร้อมถ่ายภาพห้าแยกชื่อดังได้จากที่เดียวกัน เหมาะที่สุดสำหรับผู้ที่ต้องการเลือกเที่ยวเพียงแห่งเดียวและเน้นการถ่ายภาพ แต่ควรรีบจองตั๋วรอบเข้าชมช่วงพระอาทิตย์ตก",
  },
  {
    title: "เลือก Tokyo Skytree ถ้า…",
    desc: "คุณอยากชมวิวจากจุดที่สูงที่สุด มองเห็นทิวทัศน์ได้ไกลที่สุด และสัมผัสประสบการณ์บนพื้นกระจก จากจุดชมวิวระดับ 350 ม. และ 450 ม. คุณสามารถมองเห็นทิวทัศน์ได้ไกลออกไปนอกตัวเมือง ในวันที่อากาศแจ่มใสอาจเห็นภูเขาไฟฟูจิ เหมาะกับผู้ที่ต้องการชมวิวจากที่สูงและมองเห็นทิวทัศน์ในมุมที่กว้างที่สุด และจัดคู่กับการเที่ยวอาซากุสะในวันเดียวกันได้ง่าย",
  },
  {
    title: "เลือก Tokyo Tower ถ้า…",
    desc: `คุณอยากเที่ยวแลนด์มาร์กที่มีเสน่ห์แบบย้อนยุค โดยการเข้าชม Main Deck ก็เพียงพอแล้ว ค่าเข้าชมสำหรับผู้ใหญ่ ¥1,500 ซึ่งถูกที่สุดในบรรดาจุดชมวิวที่เสียค่าเข้าทั้งสามแห่ง เปิดถึง 23:00 และเข้าชมได้ถึง 22:30 ซึ่งดึกที่สุดในทุกแห่ง การเข้าชม Top Deck เป็นทัวร์พร้อมไกด์ที่จำหน่ายตั๋วแยกต่างหาก ราคา ¥3,300 เมื่อจองออนไลน์ หรือ ¥3,500 ที่เคาน์เตอร์ แพงกว่าตั๋ว Shibuya Sky ช่วงกลางวัน และถูกกว่าตั๋ว Shibuya Sky สำหรับรอบเข้าชมตั้งแต่ 15:00 เล็กน้อย ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "เลือกศาลาว่าการกรุงโตเกียว (ฟรี) ถ้า…",
    desc: `คุณอยากลองชมวิวเมืองจากที่สูงก่อนตัดสินใจว่าจะเสียค่าเข้าชมจุดชมวิวอื่นหรือไม่ ห้องชมวิวของศาลาว่าการกรุงโตเกียวในชินจูกุอยู่ชั้น 45 ที่ความสูง 202 เมตร ไม่เสียค่าเข้า และมองเห็นทั้ง Skytree และ Tokyo Tower ห้องฝั่งใต้เปิด 9:30–22:00 เข้าชมได้ถึง 21:30 ปิดวันอังคารสัปดาห์ที่ 1 และ 3 ของเดือน ห้องฝั่งเหนือเปิด 9:30–17:30 เข้าชมได้ถึง 17:00 ปิดวันจันทร์สัปดาห์ที่ 2 และ 4 ของเดือน ลองมาชมวิวที่นี่ก่อน แล้วนำเงินที่ประหยัดได้ไปใช้กับประสบการณ์ท่องเที่ยวอื่น ๆ ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const steps = [
  {
    title: "ตัดสินใจก่อนว่าอยากชมวิวแบบไหนมากที่สุด",
    desc: "หากอยากถ่ายภาพห้าแยกชิบูย่า ให้เลือก Shibuya Sky หากอยากชมวิวจากจุดที่สูงที่สุด มองเห็นทิวทัศน์ได้ไกล และสัมผัสประสบการณ์บนพื้นกระจก ให้เลือก Skytree หากอยากเที่ยวแลนด์มาร์กที่มีเสน่ห์แบบย้อนยุค ให้เลือก Tokyo Tower และอยากเห็นวิวพาโนรามาฟรีให้เลือกศาลาว่าการกรุงโตเกียวในชินจูกุ เมื่อเลือกได้แล้วว่าต้องการชมวิวแบบไหนมากที่สุด ก็จะรู้ว่าจุดชมวิวแห่งใดเหมาะกับคุณ",
  },
  {
    title: "จองตั๋วล่วงหน้าแบบระบุรอบเข้าชมสำหรับจุดชมวิวยอดนิยม",
    desc: `Shibuya Sky เปิดจำหน่ายตั๋วล่วงหน้า 2 สัปดาห์ เวลา 00:00 น. ตามเวลาญี่ปุ่น (ประกาศของผู้ให้บริการ ตรวจสอบเมื่อ ${SHIBUYA_SKY_ON_SALE_CHECKED}) และเมื่อตั๋วผู้ใหญ่ออนไลน์หมด ที่เคาน์เตอร์ก็ไม่มีขายเช่นกัน สำหรับ Skytree การซื้อตั๋วออนไลน์ยังช่วยหลีกเลี่ยงค่าธรรมเนียมเพิ่มเติม ¥500 สำหรับการซื้อตั๋วในวันเข้าชม ส่วนตั๋ว Main Deck ของ Tokyo Tower มีราคาเท่ากันแม้จะซื้อในวันเข้าชม`,
  },
  {
    title: "หากใช้บัตรที่ออกในต่างประเทศ ให้จองผ่านช่องทางจำหน่ายตั๋วอื่น",
    desc: "เว็บไซต์จำหน่ายตั๋วทางการบางแห่งไม่รองรับบัตรที่ออกในต่างประเทศ Klook รองรับบัตรที่ออกในต่างประเทศ และมีหน้าชำระเงินภาษาอังกฤษ และออกตั๋วอิเล็กทรอนิกส์ที่สามารถสแกนเพื่อเข้าชมได้ ใช้ได้กับ Shibuya Sky, Skytree และ Tokyo Tower",
  },
  {
    title: "เลือกวันและเวลาเข้าชมที่ท้องฟ้าแจ่มใสและมีแสงสวย",
    desc: "การมองเห็นทิวทัศน์ในระยะไกลขึ้นอยู่กับความแจ่มใสของท้องฟ้า โดยทั้ง Skytree และศาลาว่าการกรุงโตเกียวระบุว่าช่วงเดือนที่อากาศหนาวเหมาะกับการชมวิวระยะไกล สำหรับ Shibuya Sky แนะนำให้เลือกรอบเข้าชมช่วงพระอาทิตย์ตก ส่วน Tokyo Tower และห้องฝั่งใต้ของศาลาว่าการ จุดเด่นคือวิวเมืองยามค่ำคืน",
  },
];

/** 5 คำถามใน FAQPage เหมือนฉบับภาษาอังกฤษ ตอบก่อนแล้วจึงอธิบาย */
const faqItems: FaqItem[] = [
  {
    q: "Shibuya Sky กับ Tokyo Skytree ที่ไหนดีกว่า?",
    a: `Shibuya Sky เหมาะกว่าสำหรับการชมวิวกลางแจ้งและชมพระอาทิตย์ตก มีจุดชมวิวบนดาดฟ้าที่ความสูง 229 ม. เหนือห้าแยกชิบูย่า ราคาออนไลน์ ¥2,700 ก่อน 15:00 หรือ ¥3,400 ตั้งแต่ 15:00 ส่วน Tokyo Skytree เหมาะกว่าสำหรับการชมวิวจากที่สูงและการเข้าชมในวันฝนตก เป็นจุดชมวิวในอาคารระดับ 350 ม. และ 450 ม. ระดับ 350 ม. เริ่ม ¥1,800 (ช่วงเดือนธันวาคม ${SKYTREE_DEC}) หรือทั้งสองระดับเริ่ม ¥3,000 ถ้าซื้อที่หอคอยมีค่าธรรมเนียมเพิ่มเติม ¥500 ตั๋วรอบเข้าชมช่วงพระอาทิตย์ตกของ Shibuya Sky มักขายหมดก่อน จึงควรจองทันทีที่เปิดจำหน่ายตั๋วล่วงหน้า 2 สัปดาห์ ตรวจสอบเมื่อ ${DEC5}`,
  },
  {
    q: "Tokyo Tower กับ Skytree ที่ไหนค่าเข้าชมถูกกว่า?",
    a: `Tokyo Tower มีค่าเข้าชมถูกกว่า โดยตั๋วสำหรับผู้ใหญ่ของ Main Deck ที่ความสูง 150 ม. ราคา ¥1,500 ทุกวัน ทั้งออนไลน์และหน้างาน ส่วนตั๋วเข้าชม Tokyo Skytree ระดับ 350 ม. เริ่มต้นที่ ¥1,800 วันธรรมดาเดือนธันวาคม ¥2,000–¥2,200 วันเสาร์–อาทิตย์ ¥2,800 และ 26 ธันวาคมถึง 3 มกราคม ¥3,200 ซื้อที่เคาน์เตอร์มีค่าธรรมเนียมเพิ่มเติม ¥500 สำหรับจุดชมวิวระดับสูงกว่า ตั๋วออนไลน์ Top Deck Tour (250 ม.) ของ Tokyo Tower ราคา ¥3,300 และตั๋วระดับ 350 ม. + 450 ม. ของ Skytree เริ่ม ¥3,000 ตรวจสอบเมื่อ ${DEC5}`,
  },
  {
    q: "จุดชมวิวในโตเกียวที่ไหนเข้าฟรี?",
    a: `อาคารศาลาว่าการกรุงโตเกียว (Tocho) ในชินจูกุมีจุดชมวิวสองแห่งบนชั้น 45 ที่ความสูง 202 ม. เข้าฟรี ไม่เปิดให้จองล่วงหน้า และเว็บไซต์อย่างเป็นทางการระบุว่าต้องต่อคิว 20–30 นาที ห้องฝั่งใต้เข้าได้ 9:30–21:30 (ปิดวันอังคารสัปดาห์ที่ 1 และ 3 ของเดือน) ห้องฝั่งเหนือเข้าได้ 9:30–17:00 (ปิดวันจันทร์สัปดาห์ที่ 2 และ 4 ของเดือน) จุดชมวิวบนชั้น 25 ของอาคาร Bunkyo Civic Center (ประมาณ 105 ม.) กลับมาเปิดให้บริการอีกครั้งเมื่อวันที่ 30 พฤศจิกายน 2026 โดยเข้าชมได้ฟรี และเปิดให้บริการเวลา 9:00–20:30 ตรวจสอบเมื่อ ${DEC5}`,
  },
  {
    q: "เดือนธันวาคมควรไปชมพระอาทิตย์ตกที่ Shibuya Sky กี่โมง?",
    a: `ในโตเกียว พระอาทิตย์ตกเวลา 16:28 ในช่วงวันที่ 1–13 ธันวาคม 16:31 ในวันที่ 21 ธันวาคม และ 16:37 ในวันที่ 31 ธันวาคม (หอดูดาวแห่งชาติญี่ปุ่น) หากเข้าชม Shibuya Sky ประมาณ 15:30–16:00 คุณจะได้ชมทั้งวิวเมืองในช่วงกลางวัน พระอาทิตย์ตก และแสงไฟที่เริ่มสว่างขึ้นทั่วเมือง ตั๋วออนไลน์สำหรับทุกรอบเข้าชมตั้งแต่ 15:00 ราคา ¥3,400 และตั๋วรอบเหล่านี้มักขายหมดก่อนรอบอื่น ๆ หลังจากเริ่มเปิดขายล่วงหน้า 2 สัปดาห์ ตรวจสอบเมื่อ ${DEC5}`,
  },
  {
    q: "Tokyo Tower เปิดกี่โมงถึงกี่โมง?",
    a: `Main Deck (150 ม.) ของ Tokyo Tower เปิด 9:00–23:00 เข้าชมได้ถึง 22:30 ซึ่งอาจเร็วขึ้นเมื่อคนเยอะ Top Deck Tour (250 ม.) เปิด 9:00–22:45 เข้าชมได้ถึง 22:15 และอาจหยุดให้บริการเมื่อสภาพอากาศไม่เอื้ออำนวย Tokyo Tower จึงเป็นจุดชมวิวหลักของโตเกียวที่เปิดให้บริการดึกที่สุด ตรวจสอบข้อมูลจาก tokyotower.co.jp เมื่อ ${DEC5}`,
  },
];

/** แสดงบนหน้าใต้ 5 ข้อด้านบน แต่ไม่อยู่ใน FAQPage */
const moreFaqItems: FaqItem[] = [
  {
    q: "Tokyo Tower ปี 2026 ราคาเท่าไร?",
    a: `ค่าเข้าชม Main Deck (150 ม.) สำหรับผู้ใหญ่ ¥1,500 นักเรียนมัธยมปลาย ¥1,200 นักเรียนประถมและมัธยมต้น ¥900 และเด็กอายุตั้งแต่ 4 ปีขึ้นไป ¥600 ราคาเดียวกันทั้งออนไลน์และที่เคาน์เตอร์ ตั๋ว Top Deck Tour (150 ม. และ 250 ม.) สำหรับผู้ใหญ่ ราคาออนไลน์ ¥3,300 หรือซื้อที่เคาน์เตอร์ ¥3,500 Main Deck เปิด 9:00–23:00 เข้าชมได้ถึง 22:30 ตรวจสอบข้อมูลจาก tokyotower.co.jp เมื่อ ${TODAY}`,
  },
  {
    q: "ถ้าตั๋ว Shibuya Sky หมด ไปที่ไหนแทนดี?",
    a: `หากตั๋วสำหรับผู้ใหญ่ของ Shibuya Sky ขายหมดทางออนไลน์ จะไม่มีตั๋วจำหน่ายที่เคาน์เตอร์เช่นกัน จึงควรไปที่อื่น จุดชมวิวอาคารศาลาว่าการกรุงโตเกียวในชินจูกุเข้าชมได้ฟรีและอยู่ที่ความสูง 202 ม. และห้องฝั่งใต้เข้าได้ถึง 21:30 ตั๋ว Main Deck ของ Tokyo Tower ราคา ¥1,500 ไม่จำเป็นต้องจองล่วงหน้า และสามารถเข้าชมได้ถึง 22:30 ส่วน Tokyo Skytree ขายตั๋วสำหรับเข้าชมในวันนั้นที่หอคอยในราคาของวันที่นั้นบวกค่าธรรมเนียมเพิ่มเติม ¥500 ตรวจสอบเมื่อ ${TODAY}`,
  },
  {
    q: "จุดชมวิวไหนเหมาะที่สุดสำหรับชมพระอาทิตย์ตก?",
    a: `Shibuya Sky เป็นจุดชมวิวเพียงแห่งเดียวในบรรดาทั้งสี่แห่งที่มีดาดฟ้ากลางแจ้ง สามารถมองเห็นภูเขาไฟฟูจิทางทิศตะวันตกได้ในวันที่ท้องฟ้าแจ่มใส และเว็บไซต์ท่องเที่ยวทางการของโตเกียวระบุว่าช่วงก่อนพระอาทิตย์ตกเป็นเวลาที่ดีที่สุดในการเข้าชม พระอาทิตย์ตกประมาณ 16:30 ในต้นเดือนธันวาคม และประมาณ 19:00 ในปลายเดือนมิถุนายน ตั๋วออนไลน์สำหรับรอบเข้าชมตั้งแต่ 15:00 ราคา ¥3,400 จุดชมวิวฟรีที่เป็นทางเลือกคืออาคารศาลาว่าการกรุงโตเกียว โดยเว็บไซต์ทางการระบุว่าสามารถมองเห็นภูเขาไฟฟูจิได้ทางทิศตะวันตก และห้องฝั่งใต้ยังเปิดหลังฟ้ามืด ตรวจสอบเมื่อ ${TODAY}`,
  },
  {
    q: "จุดชมวิวที่ดีที่สุดในโตเกียวคือที่ไหน?",
    a: `ขึ้นอยู่กับลักษณะวิวที่คุณต้องการชม Tokyo Skytree มีจุดชมวิวที่สูงที่สุด โดยอยู่ที่ระดับ 350 ม. และ 450 ม. ราคาตั๋วเริ่มต้นที่ ¥1,800 Shibuya Sky มีจุดชมวิวบนดาดฟ้ากลางแจ้งที่ความสูง 229 ม. และเหมาะที่สุดสำหรับการชมพระอาทิตย์ตก ราคาออนไลน์ ¥2,700 ก่อน 15:00 หรือ ¥3,400 ตั้งแต่ 15:00 Main Deck ของ Tokyo Tower มีค่าเข้าชมถูกที่สุดในบรรดาจุดชมวิวที่เสียค่าเข้า โดยราคาอยู่ที่ ¥1,500 และเข้าได้ถึง 22:30 ส่วนจุดชมวิวอาคารศาลาว่าการกรุงโตเกียวในชินจูกุอยู่ที่ความสูง 202 ม. และเข้าชมได้ฟรี ตรวจสอบเมื่อ ${TODAY}`,
  },
  {
    q: "Tokyo Tower หรือ Skytree ควรไปที่ไหน?",
    a: `เลือก Skytree หากต้องการชมวิวจากจุดที่สูงกว่า จุดชมวิวของ Skytree อยู่ที่ความสูง 350 ม. และ 450 ม. เทียบกับ Main Deck ที่ความสูง 150 ม. และ Top Deck ที่ความสูง 250 ม. ของ Tokyo Tower เลือก Tokyo Tower หากต้องการประหยัดค่าเข้าชมและเที่ยวในช่วงดึก Main Deck ราคา ¥1,500 เข้าชมได้ถึง 22:30 ส่วนตั๋วเข้าชม Skytree เริ่มต้นที่ ¥1,800 และเข้าชมได้ถึง 21:00 ตรวจสอบเมื่อ ${TODAY}`,
  },
  {
    q: "จุดชมวิวในโตเกียวที่ถูกที่สุดคือที่ไหน?",
    a: `จุดชมวิวที่เข้าชมได้ฟรีคือจุดชมวิวอาคารศาลาว่าการกรุงโตเกียวในชินจูกุ ซึ่งอยู่บนชั้น 45 ที่ความสูง 202 เมตร และไม่ต้องใช้ตั๋ว ในบรรดาจุดชมวิวที่เสียค่าเข้า Main Deck ของ Tokyo Tower มีราคาถูกที่สุด โดยตั๋วสำหรับผู้ใหญ่ราคา ¥1,500 รองลงมาคือ Tokyo Skytree ระดับ 350 ม. ราคาตั๋วเริ่มต้นที่ ¥1,800 และ Shibuya Sky ราคา ¥2,700 เมื่อจองออนไลน์สำหรับรอบก่อน 15:00 ตั๋วเข้าชมรายแห่งที่มีราคาสูงที่สุดในขณะนี้คือตั๋ว Shibuya Sky สำหรับรอบเข้าชมตั้งแต่ 15:00 ราคา ¥3,400 สูงกว่า Top Deck Tour ¥3,300 ของ Tokyo Tower เล็กน้อย ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "จุดชมวิวในโตเกียวที่สูงที่สุดคือที่ไหน?",
    a: "Tokyo Skytree มีจุดชมวิวที่สูงกว่าจุดชมวิวแห่งอื่นมาก หอคอยสูง 634 ม. มีจุดชมวิวที่ระดับ 350 ม. (Tembo Deck) และ 450 ม. (Tembo Galleria) จุดชมวิวทั้งสองระดับนี้สูงกว่าดาดฟ้าของ Shibuya Sky ที่ความสูงประมาณ 229 ม. และจุดชมวิวของ Tokyo Tower ที่ความสูงประมาณ 150 ม. และ 250 ม. อย่างมาก Skytree จึงเป็นจุดชมวิวที่สามารถชมทิวทัศน์จากที่สูงที่สุดและมองเห็นได้ไกลที่สุดในโตเกียว",
  },
  {
    q: "มองเห็นภูเขาไฟฟูจิจากจุดชมวิวในโตเกียวได้ไหม?",
    a: `สามารถมองเห็นได้ในวันที่ท้องฟ้าแจ่มใส ข้อมูลคำถามที่พบบ่อยของ Skytree ระบุว่าโอกาสในการมองเห็นภูเขาไฟฟูจิขึ้นอยู่กับทัศนวิสัย โดยการเข้าชมในช่วงฤดูหนาวหรือช่วงเช้าตรู่ช่วยเพิ่มโอกาสในการมองเห็น ศาลาว่าการกรุงโตเกียวระบุว่าช่วงเดือนธันวาคมถึงกุมภาพันธ์มีจำนวนวันที่มองเห็นภูเขาไฟฟูจิมากที่สุด และข้อมูล Shibuya Sky ของรัฐบาลกรุงโตเกียวระบุว่าสามารถมองเห็นภูเขาไฟฟูจิทางทิศตะวันตกได้ในวันที่ท้องฟ้าแจ่มใส ไม่สามารถรับประกันได้ว่าจะมองเห็นภูเขาไฟฟูจิในวันที่เข้าชม ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ควรใช้เวลาที่จุดชมวิวในโตเกียวนานแค่ไหน?",
    a: `ควรเผื่อเวลาเข้าชมประมาณ 1–2 ชั่วโมง Shibuya Sky ไม่จำกัดระยะเวลาเข้าชม โดยทั่วไปผู้เข้าชมใช้เวลาประมาณ 90 นาที คู่มือของ Skytree ระบุว่าการเข้าชมจุดชมวิวระดับ 350 ม. ใช้เวลาประมาณ 1 ชั่วโมง ส่วนการเข้าชมทั้งสองระดับใช้เวลา 1–1.5 ชั่วโมง Tokyo Tower และศาลาว่าการกรุงโตเกียวไม่ได้ระบุข้อมูลระยะเวลาเข้าชม ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ถ้าอากาศไม่ดี ขอคืนเงินได้ไหม?",
    a: `ไม่ควรคาดหวังว่าจะได้รับเงินคืน Shibuya Sky ไม่คืนเงินในกรณีที่ดาดฟ้าปิดให้บริการหลังจากผู้เข้าชมเข้าไปแล้ว ส่วนตั๋ว Skytree ไม่สามารถขอคืนเงินได้หลังจากออกตั๋วแล้ว รวมถึงไม่สามารถขอคืนเงินหรือเปลี่ยนตั๋วได้ในกรณีที่ทัศนวิสัยไม่ดี หากพยากรณ์อากาศยังไม่แน่นอน คุณสามารถซื้อตั๋ว Skytree ในวันเข้าชมได้ โดยมีค่าธรรมเนียมเพิ่มเติม ¥500 ทำให้ตัดสินใจได้ในวันนั้น ช่องทางจำหน่ายตั๋วอื่น ๆ มีเงื่อนไขแตกต่างกันไป จึงควรตรวจสอบเงื่อนไขก่อนชำระเงิน ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "จุดชมวิวแห่งไหนในโตเกียวเปิดให้บริการดึกที่สุด?",
    a: `Tokyo Tower Main Deck เปิดถึง 23:00 และเข้าชมได้ถึง 22:30 ส่วน Shibuya Sky เปิดถึง 22:30 เข้าชมได้ถึง 21:20 ขณะที่ Skytree จุดชมวิวฝั่งใต้ของศาลาว่าการกรุงโตเกียว และ Tokyo City View เปิดให้บริการถึง 22:00 เวลาเปิดให้บริการแตกต่างกันไปตามวันที่ จึงควรตรวจสอบเวลาเปิดให้บริการสำหรับวันที่คุณจะไป ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

// การ์ดใต้ตารางเปรียบเทียบ: ทัวร์เที่ยวโตเกียวยามค่ำคืน Tokyo Subway Ticket และ Klook eSIM (สามรายการเดียวกับฉบับภาษาอังกฤษ)
const SAME_DAY_COPY: Partial<KlookSameDayCard>[] = [
  {
    kind: "ทัวร์กลางคืน",
    label: "ทัวร์เที่ยวโตเกียวยามค่ำคืน: อุเอโนะ อากิฮาบาระ ชิบูย่า และคาราโอเกะ",
    ctaLabel: "ดูทัวร์เที่ยวโตเกียวยามค่ำคืน →",
    why: "เหมาะสำหรับช่วงเย็นหลังจากเที่ยวจุดชมวิวในตอนกลางวัน ทัวร์พร้อมไกด์ที่พาเที่ยวจากอุเอโนะ ผ่านอากิฮาบาระ ไปจนถึงห้าแยกชิบูย่า รวมค่าโดยสารรถไฟระหว่างสถานที่ต่าง ๆ ตามที่ระบุไว้ในหน้าจองของ Klook ควรตรวจสอบเวลาเริ่มทัวร์ในหน้าจองให้สอดคล้องกับรอบเข้าชมจุดชมวิวของคุณ",
  },
  {
    kind: "บัตรโดยสาร",
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชั่วโมง)",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    why: "ชิบูย่า โอชิอาเกะ อากาบาเนะบาชิ และโทโจมาเอะเป็นสถานีรถไฟใต้ดินทั้งหมด บัตรแบบ 24, 48 หรือ 72 ชั่วโมงจึงใช้เดินทางไปยังจุดชมวิวสองแห่งภายในวันเดียวได้ แต่ไม่สามารถใช้กับรถไฟ JR เช่น สายยามาโนเตะได้",
  },
  {
    kind: "eSIM",
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM ญี่ปุ่นของ Klook →",
    why: "ตั๋วที่จองผ่าน Klook เป็นตั๋วอิเล็กทรอนิกส์ที่ใช้ผ่านโทรศัพท์มือถือได้ และทุกจุดชมวิวในหน้านี้ขึ้นอยู่กับสภาพอากาศ การมีอินเทอร์เน็ตมือถือใช้ตั้งแต่ถึงสนามบินช่วยให้คุณเปิดดูข้อมูลยืนยันการจอง แผนที่ และพยากรณ์อากาศได้ในวันเดินทาง",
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
    why: "Skytree อยู่ห่างจากสถานีโอชิอาเกะโดยใช้เวลาเดิน 1 นาที การพักในย่านโอชิอาเกะหรืออาซากุสะที่อยู่ใกล้กัน ช่วยให้เดินกลับที่พักได้โดยใช้เวลาไม่นาน หลังรอบเข้าชมช่วงเย็น",
  },
  [observationDecksSameDayPrep[4].url]: {
    label: "โรงแรมย่านชิบูย่า",
    ctaLabel: "ดูโรงแรมย่านชิบูย่า →",
    why: "Shibuya Sky ตั้งอยู่เหนือสถานีชิบูย่า และการเข้าชมช่วงพระอาทิตย์ตกจะสิ้นสุดลงหลังฟ้ามืด การพักที่ชิบูย่าทำให้ใช้เวลากลับที่พักเพียงไม่กี่นาที",
  },
  [observationDecksSameDayPrep[5].url]: {
    label: "โรงแรมใกล้ Tokyo Tower (ฮามามัตสึโจ / ชิบะโคเอ็น)",
    ctaLabel: "ดูโรงแรมใกล้ Tokyo Tower →",
    why: "Main Deck ของ Tokyo Tower เข้าได้ถึง 22:30 ดึกที่สุดในสามแห่ง และสถานีฮามามัตสึโจ (Hamamatsucho) ยังเป็นจุดขึ้นรถไฟโมโนเรลไปสนามบินฮาเนดะอีกด้วย",
  },
};
const hotelItems: KlookTripPrepItem[] = observationDecksSameDayPrep
  .filter((item) => !observationDecksSameDayCards.some((c) => c.url === item.url))
  .map((item) => withKlookLocale(item, LOCALE, HOTEL_COPY[item.url] ?? {}));

const DAY_EXTRA_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "ทัวร์รถบัสเที่ยวโตเกียว 1 วัน",
    ctaLabel: "ดูทัวร์โตเกียว 1 วัน →",
    why: "การเที่ยวจุดชมวิวใช้เวลาเพียง 1–2 ชั่วโมง คุณจึงสามารถใช้เวลาที่เหลือเที่ยวสถานที่อื่น ๆ ในเมืองได้ ทัวร์พร้อมไกด์ที่พาเที่ยวสวนพระราชวังอิมพีเรียล ย่านอาซากุสะ และ Tokyo Skytree พร้อมเสียงบรรยายหลายภาษา",
  },
  {
    label: "ทัวร์ตระเวนชิมอาหารยามค่ำคืนในชินจูกุ: โอโมอิเดะโยโกโจ คาบุกิโจ และโกลเด้นไก (Golden Gai)",
    ctaLabel: "ดูทัวร์กลางคืนชินจูกุ →",
    why: "สำหรับช่วงเย็นหลังรอบเข้าชมช่วงพระอาทิตย์ตก ทัวร์เดินเที่ยวแบบกลุ่ม ระยะเวลา 3 ชั่วโมง พาเที่ยวโอโมอิเดะโยโกโจ คาบุกิโจ และโกลเด้นไก ปิดท้ายด้วยการดื่มเครื่องดื่มที่ร้านอิซากายะในโกลเด้นไก",
  },
  {
    label: "บริการรถรับส่งส่วนตัวระหว่างสนามบินฮาเนดะหรือสนามบินนาริตะกับโตเกียว",
    ctaLabel: "ดูรถรับส่งสนามบิน →",
    why: "สามารถจองรถไปส่งถึงโรงแรมได้โดยตรง โดยไม่ต้องลงที่สถานีรถไฟ ใช้ได้ทั้งจากนาริตะและฮาเนดะ คนขับจะติดตามสถานะเที่ยวบินของคุณ เหมาะสำหรับผู้ที่เดินทางมาถึงญี่ปุ่นในวันเดียวกับที่จองรอบเข้าชมจุดชมวิวช่วงเย็นไว้",
  },
];
const dayExtras: KlookTripPrepItem[] = observationDecksDayExtras.map((item, i) =>
  withKlookLocale(item, LOCALE, DAY_EXTRA_COPY[i]),
);

const comboTours = [
  withKlookLocale(skytreeAquariumCombo, LOCALE, {
    title: "บัตรเข้าชมแบบคอมโบ Tokyo Skytree + Sumida Aquarium",
    desc: "บัตรเข้าชมจุดชมวิวพร้อมบัตรเข้าพิพิธภัณฑ์สัตว์น้ำ ซึ่งตั้งอยู่ภายในอาคาร Solamachi ที่ฐานของหอคอย",
  }),
  withKlookLocale(subwayCityViewCombo, LOCALE, {
    title: "Tokyo Subway Ticket 24 ชั่วโมง + ตั๋วเข้า TOKYO CITY VIEW",
    desc: "บัตรโดยสารรถไฟใต้ดินแบบ 24 ชั่วโมง พร้อมบัตรเข้าชมจุดชมวิวที่ Roppongi Hills",
  }),
  withKlookLocale(tokyoSubwayTicket, LOCALE, {
    title: "Tokyo Subway Ticket (24 / 48 / 72 ชั่วโมง)",
    desc: "ใช้เดินทางได้ไม่จำกัดเที่ยวบนรถไฟใต้ดินทุกสายของ Tokyo Metro และ Toei Subway สามารถรับบัตรเมื่อเดินทางมาถึงได้โดยไม่ต้องต่อคิวซื้อบัตร",
  }),
];

const gygListings = [
  { ...gygShibuyaSky, what: "ตั๋วเข้าชม Shibuya Sky บน GetYourGuide รวมทัวร์เดินเที่ยวพร้อมไกด์ที่มีรอบเข้าชมดาดฟ้า" },
  { ...gygTokyoSkytree, title: "Tokyo Skytree", what: "ตั๋วเข้าชม Skytree บน GetYourGuide มีทั้งแบบที่รวมและไม่รวมค่าเข้าชม Tembo Galleria ที่ความสูง 450 ม." },
  { ...gygTokyoTower, title: "Tokyo Tower", what: "ตั๋ว Main Deck และ Top Deck Tour มีให้เลือกในหน้าจอง Tokyo Tower" },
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
            เปรียบเทียบจุดชมวิวในโตเกียวให้เห็นความแตกต่างอย่างชัดเจน ทั้งราคาตั๋วออนไลน์และราคาซื้อหน้างาน ความสูง ลักษณะของจุดชมวิวว่าอยู่กลางแจ้งหรือไม่ และตั๋วขายหมดเร็วแค่ไหน พร้อมแนะนำจุดชมวิวฟรีและสถานที่ทางเลือกเมื่อตั๋ว Shibuya Sky ขายหมด
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาจากเว็บไซต์ทางการ", "ตัวเลือกฟรี"].map((t) => (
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
            <strong>ตั๋วออนไลน์สำหรับผู้ใหญ่ของ Shibuya Sky ราคา ¥2,700–¥3,400 สำหรับเข้าชมดาดฟ้ากลางแจ้งที่ความสูง 229 ม. เริ่ม ¥1,800 สำหรับจุดชมวิวระดับ 350 ม. ของ Tokyo Skytree (ช่วงเดือนธันวาคม {SKYTREE_DEC}) ¥1,500 สำหรับ Main Deck 150 ม. ของ Tokyo Tower ส่วนจุดชมวิวที่ความสูง 202 ม. ของอาคารศาลาว่าการกรุงโตเกียวในชินจูกุเข้าชมได้ฟรี</strong>{" "}
            <strong>อยากดูพระอาทิตย์ตกเลือก Shibuya Sky หากต้องการชมวิวจากจุดที่สูงที่สุด ให้เลือก Skytree (สูงสุด 450 ม.) และอยากไปฟรีเลือกศาลาว่าการ ส่วน Tokyo Tower เป็นจุดชมวิวที่เสียค่าเข้าซึ่งถูกที่สุดและเข้าได้ดึกที่สุด ถึง 22:30</strong>{" "}
            ตรวจสอบข้อมูลจากเว็บไซต์อย่างเป็นทางการของแต่ละแห่งเมื่อ {DEC5}
          </p>
          <p className={styles.bodyText}>
            คู่มือนี้ช่วยให้คุณเลือกจุดชมวิวที่เหมาะกับทริป เมื่อเลือกสถานที่ได้แล้ว คู่มือ<Link href={PAGES.skytree} style={LINK}>ตั๋ว Tokyo Skytree</Link> คู่มือ<Link href={PAGES.shibuya} style={LINK}>ตั๋ว Shibuya Sky</Link> (ช่วงราคา รอบเข้าชมช่วงพระอาทิตย์ตก เปรียบเทียบการจองผ่านเว็บไซต์ทางการกับ Klook) และ<Link href={PAGES.tower} style={LINK}>คู่มือตั๋ว Tokyo Tower (ภาษาอังกฤษ)</Link> มีรายละเอียดตั๋วทุกประเภทและวิธีจอง หากต้องการจัดทริปเที่ยวจุดชมวิวควบคู่กับสถานที่ท่องเที่ยวอื่น ๆ ในโตเกียว รวมถึง 5 สถานที่ห้ามพลาด 5 สถานที่เที่ยวฟรี และราคาตั๋ว teamLab หรือดิสนีย์ ดู<Link href={PAGES.thingsToDo} style={LINK}>สิ่งที่น่าทำในโตเกียว (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* ตารางเปรียบเทียบ แถวแรกคือบทสรุป */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตารางเปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky, Skytree, Tokyo Tower และจุดชมวิวฟรีต่างกันอย่างไร?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["จุดชมวิว", "เหมาะกับ", "ความสูง", "ค่าเข้าชมสำหรับผู้ใหญ่", "เวลาเปิดให้บริการ", "พระอาทิตย์ตกเดือนธันวาคม", "เป็นจุดชมวิวกลางแจ้งหรือไม่", "ต้องจองล่วงหน้าไหม", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={9} style={{ fontSize: "0.9rem" }}>
                      <strong>สรุป:</strong> ดูพระอาทิตย์ตกเลือก Shibuya Sky (จองทันทีที่เปิดขาย) หากต้องการชมวิวจากจุดที่สูงที่สุด หรือเที่ยวในวันฝนตก ให้เลือก Tokyo Skytree (ในอาคาร 450 ม.) ไปฟรีเลือกศาลาว่าการกรุงโตเกียว (202 ม.) หากต้องการจุดชมวิวที่ค่าเข้าถูกที่สุดและเข้าชมได้ดึกที่สุด ให้เลือก Tokyo Tower (¥1,500 เข้าชมได้ถึง 22:30) อยากเห็น Tokyo Tower ใกล้ ๆ เลือก Tokyo City View (ออนไลน์ ¥2,200)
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
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>ข้อมูลตั๋ว Shibuya Sky (เว็บไซต์ของผู้ให้บริการ)</a>,{" "}
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" {...EXT}>Shibuya Sky (เว็บไซต์ท่องเที่ยวของรัฐบาลกรุงโตเกียว)</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>ตั๋ว Tokyo Skytree</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/open-hours/day_hours/" {...EXT}>เวลาเปิดให้บริการของ Skytree ในแต่ละวัน</a>,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>ราคาและเวลาเปิดของ Tokyo Tower</a>,{" "}
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>ห้องชมวิวศาลาว่าการกรุงโตเกียว</a>,{" "}
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>Tokyo City View</a>,{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>เวลาพระอาทิตย์ตกในโตเกียว ธันวาคม 2026 (หอดูดาวแห่งชาติญี่ปุ่น)</a>{" "}
            ราคาเข้าชม Skytree ในเดือนธันวาคมอ้างอิงจากปฏิทินจำหน่ายตั๋วออนไลน์บนเว็บไซต์ทางการ ราคาแตกต่างกันไปตามวันที่เข้าชม จึงควรตรวจสอบตอนจอง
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

        <KlookSameDayCards heading="กิจกรรมที่แนะนำให้จองในวันเดียวกับที่ไปจุดชมวิว" cards={sameDayCards} />

        <KlookTripPrep
          label="วางแผนเที่ยวในวันเดียวกัน"
          heading="ควรจองอะไรสำหรับวันเดียวกับที่ไปจุดชมวิวในโตเกียว?"
          intro="การเที่ยวจุดชมวิวใช้เวลาประมาณ 1–2 ชั่วโมง รายการแนะนำด้านบนมีทั้งกิจกรรมช่วงเย็นหลังเที่ยวจุดชมวิว บัตรรถไฟใต้ดินสำหรับเดินทางระหว่างจุดชมวิว และอินเทอร์เน็ตมือถือสำหรับใช้งานตั๋วอิเล็กทรอนิกส์ ส่วนรายการด้านล่างเป็นที่พักใกล้จุดชมวิว เหมาะสำหรับผู้ที่เข้าชมจนถึงช่วงหลังฟ้ามืด"
          items={hotelItems}
        />

        <EsimCtaTop />

        {/* ที่ไปแทน */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตัวเลือกอื่น</span>
          <h2 className={styles.sectionTitle}>ถ้าตั๋ว Shibuya Sky หมด ไปที่ไหนแทนดี?</h2>
          <p className={styles.bodyText}>
            ไปที่จุดชมวิวอาคารศาลาว่าการกรุงโตเกียวในชินจูกุ ซึ่งเข้าชมได้ฟรีและอยู่ที่ความสูง 202 ม. ไม่เปิดให้จองล่วงหน้า และห้องฝั่งใต้เข้าได้ถึง 21:30 เมื่อตั๋วเข้าชมสำหรับผู้ใหญ่ของ Shibuya Sky ขายหมดทางออนไลน์ ที่เคาน์เตอร์ก็ไม่มีขาย การไปต่อคิวซื้อที่ชิบูย่าจึงไม่ได้ทำให้คุณได้ตั๋ว Main Deck ราคา ¥1,500 ของ Tokyo Tower ไม่ต้องจอง SKY LOUNGE ของ Ebisu Garden Place Tower เป็นอีกหนึ่งจุดชมวิวฟรีที่มองเห็น Tokyo Tower และจุดชมวิวฟรีบนชั้น 25 ของอาคาร Bunkyo Civic Center กลับมาเปิดให้บริการอีกครั้งเมื่อวันที่ 30 พฤศจิกายน 2026 ตรวจสอบเมื่อ {DEC5} (เอบิสึ ตรวจสอบเมื่อ {RECHECKED})
          </p>
          <DeckTable head={["ตัวเลือกอื่น", "ความสูง / ชั้น", "ค่าเข้าชมสำหรับผู้ใหญ่", "เวลาเปิดให้บริการ", "วิวที่มองเห็น"]} rows={alternativeRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบข้อมูลอาคารศาลาว่าการกรุงโตเกียว จุดชมวิว Bunkyo Civic Center, Tokyo Tower และ Tokyo City View ล่าสุดเมื่อ 2026-12-05 และเอบิสึเมื่อ 2026-11-14 แหล่งข้อมูล:{" "}
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>ศาลาว่าการกรุงโตเกียว</a>,{" "}
            <a href="https://www.gotokyo.org/en/spot/74/index.html" {...EXT}>ศาลาว่าการในเว็บไซต์ท่องเที่ยวของโตเกียว</a>,{" "}
            <a href="https://gardenplace.jp/special/sp/top_of_yebisu/" {...EXT}>Ebisu Garden Place (TOP of YEBISU)</a>,{" "}
            <a href="https://www.city.bunkyo.lg.jp/b014/p003985.html" {...EXT}>จุดชมวิวอาคาร Bunkyo Civic Center</a>,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>Tokyo Tower</a>,{" "}
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>Tokyo City View</a>{" "}
            เราระบุว่าเข้าชมฟรีเฉพาะสถานที่ที่มีข้อมูลยืนยันว่าไม่เสียค่าเข้าชมบนเว็บไซต์ทางการ
          </p>
        </section>

        {/* ตามรูปแบบการเที่ยว */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เลือกตามสไตล์การเที่ยว</span>
          <h2 className={styles.sectionTitle}>ทริปนี้ควรเลือกจุดชมวิวไหนในโตเกียว?</h2>
          <p className={styles.bodyText}>
            มาเที่ยวโตเกียวครั้งแรกหรืออยากชมพระอาทิตย์ตก: Shibuya Sky เที่ยวในวันฝนตก อยากชมวิวจากที่สูง หรืออยากเห็นภูเขาไฟฟูจิ: Tokyo Skytree อยากเข้าชมช่วงดึกหรือต้องการตั๋วราคาถูกกว่า: Tokyo Tower ไม่ต้องการเสียค่าเข้าชม: ศาลาว่าการกรุงโตเกียว หากอยากชมวิวเส้นขอบฟ้าของเมืองจากผิวน้ำ <Link href={PAGES.bayCruise}>ล่องเรืออ่าวโตเกียว (ภาษาอังกฤษ)</Link> เริ่ม ¥600 สำหรับเรือโดยสารจากท่าเรือฮิโนเดะไปโอไดบะ ส่วนการล่องเรือพร้อมอาหารค่ำในอ่าวฝั่งเดียวกันราคา ¥13,000 <Link href={PAGES.planets}>ตั๋ว teamLab Planets</Link> จำหน่ายตั๋วแบบระบุวันที่และรอบเวลาเข้าชมเท่านั้น จึงควรจองตั๋วไว้ก่อนวางแผนไปจุดชมวิวช่วงเย็น
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["หากคุณอยาก…", "จุดชมวิวที่แนะนำ", "เหตุผล", ""].map((h, i) => (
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
            ตรวจสอบล่าสุด: 2026-11-14 สำหรับราคา เวลาเปิด และราคาเด็ก (เว็บไซต์อย่างเป็นทางการด้านบน) เวลาพระอาทิตย์ตกมาจากตารางปี 2026 ของหอดูดาวแห่งชาติญี่ปุ่น ข้อมูลช่วงเวลาที่เหมาะกับการชมภูเขาไฟฟูจิอ้างอิงจากเว็บไซต์ของศาลาว่าการกรุงโตเกียวและ Skytree ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* Shibuya Sky vs Skytree */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบโดยตรง</span>
          <h2 className={styles.sectionTitle}>Shibuya Sky กับ Tokyo Skytree ที่ไหนดีกว่า?</h2>
          <p className={styles.bodyText}>
            Shibuya Sky เหมาะกว่าสำหรับการชมวิวกลางแจ้งและถ่ายภาพพระอาทิตย์ตกเหนือห้าแยกชิบูย่า ราคาออนไลน์ ¥2,700 ก่อน 15:00 หรือ ¥3,400 ตั้งแต่ 15:00 ส่วน Tokyo Skytree ได้เปรียบในด้านความสูง (350 ม. และ 450 ม.) ราคาตั๋ววันธรรมดาที่ถูกกว่า (ระดับ 350 ม. ¥2,000–¥2,200 ในวันธรรมดาเดือนธันวาคม) และการเข้าชมในวันที่สภาพอากาศไม่แน่นอน เพราะจุดชมวิวอยู่ในอาคาร ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable head={["", "Shibuya Sky", "Tokyo Skytree"]} rows={versusRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 สำหรับความสูง ราคา และเวลาเปิด (<a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>Shibuya Sky</a>, <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>Tokyo Skytree</a> ราคาตั๋ว Skytree ในเดือนธันวาคมอ้างอิงจากปฏิทินจำหน่ายตั๋วออนไลน์บนเว็บไซต์ทางการ) ส่วนเวลาที่ใช้ ภูเขาไฟฟูจิ และเงื่อนไขการคืนเงิน ตรวจสอบเมื่อ {CHECKED}
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูวันที่ยังมีตั๋วจำหน่ายของ Shibuya Sky บน Klook →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูวันที่ยังมีตั๋วจำหน่ายของ Tokyo Skytree บน Klook →
            </KlookLink>
          </div>
        </section>

        {/* Tokyo Tower vs Skytree */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เปรียบเทียบสองหอคอย</span>
          <h2 className={styles.sectionTitle}>Tokyo Tower กับ Skytree ที่ไหนค่าเข้าชมถูกกว่า?</h2>
          <p className={styles.bodyText}>
            Tokyo Tower มีค่าเข้าชมถูกกว่า โดยตั๋วสำหรับผู้ใหญ่ของ Main Deck ที่ความสูง 150 ม. ราคา ¥1,500 ทุกวัน ส่วนจุดชมวิวระดับ 350 ม. ของ Skytree เริ่ม ¥1,800 และช่วงเดือนธันวาคมราคา {SKYTREE_DEC} เลือก Skytree หากต้องการชมวิวจากจุดที่สูงกว่า (350 ม. และ 450 ม. เทียบกับ 150 ม. และ 250 ม. ของ Tokyo Tower) ส่วน Tokyo Tower เหมาะกับผู้ที่ต้องการประหยัดค่าเข้าชมและเที่ยวช่วงค่ำ เพราะเข้าชมได้ถึง 22:30 เทียบกับ 21:00 ของ Skytree ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable
            head={["ตั๋วผู้ใหญ่", "Tokyo Tower", "Tokyo Skytree"]}
            rows={[
              ["ส่วนต่างราคา", "จุดชมวิวระดับล่างของ Tokyo Tower มีราคาถูกกว่า ¥300 ถึง ¥1,700", "—"],
              ["จุดชมวิวระดับล่าง", "Main Deck (150 ม.) ¥1,500 ทุกวัน ทั้งออนไลน์และหน้างาน", "ระดับ 350 ม. ออนไลน์เริ่ม ¥1,800 ที่เคาน์เตอร์มีค่าธรรมเนียมเพิ่มเติม ¥500"],
              ["วันธรรมดาเดือนธันวาคม", "¥1,500", "¥2,000 (วันพุธ) หรือ ¥2,200"],
              ["วันเสาร์–อาทิตย์เดือนธันวาคม", "¥1,500", "¥2,800"],
              ["26 ธ.ค.–3 ม.ค.", "¥1,500", "¥3,200"],
              ["จุดชมวิวระดับบน", "Top Deck Tour (150 ม. + 250 ม.) ออนไลน์ ¥3,300 / ที่เคาน์เตอร์ ¥3,500", "ระดับ 350 ม. + 450 ม. ออนไลน์เริ่ม ¥3,000"],
              ["เวลาเข้าชมได้ช้าที่สุด", "22:30 (Main Deck)", "21:00"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 แหล่งข้อมูล:{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>en.tokyo-skytree.jp/ticket</a>{" "}
            และปฏิทินจำหน่ายตั๋วออนไลน์บนเว็บไซต์ทางการของ Skytree สำหรับเดือนธันวาคม ราคา Skytree วันเสาร์–อาทิตย์และวันหยุดสูงกว่าวันธรรมดา ส่วนต่างจึงขึ้นอยู่กับวันที่คุณไป
          </p>
          <p className={styles.bodyText}>
            Skytree มีความสูง 634 ม. จึงเป็นหอคอยที่สูงกว่า ส่วน Tokyo Tower สูง 333 ม. และเมื่อมองจากจุดชมวิวของ Skytree หรือศาลาว่าการ คุณจะมองเห็น Tokyo Tower เป็นหนึ่งในแลนด์มาร์กของเมือง การเที่ยว Skytree สามารถจัดไว้ในวันเดียวกับการเที่ยวอาซากุสะได้อย่างลงตัว ส่วนการเที่ยว Tokyo Tower เหมาะกับการจัดทริปควบคู่กับสวนชิบะและรปปงงิ ทั้งสองแห่งเป็นจุดจอดของ<Link href={PAGES.busTour}>รถบัส hop-on hop-off โตเกียว (ภาษาอังกฤษ)</Link> (SKY HOP BUS) โดยมี Skytree เป็นจุดจอดในเส้นทางสีแดง และ Tokyo Tower อยู่ในเส้นทางสีน้ำเงินและสีเขียว ตั๋วรถบัสไม่รวมค่าเข้าจุดชมวิว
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
          <span className={styles.sectionLabel}>เวลาเปิดให้บริการ</span>
          <h2 className={styles.sectionTitle}>จุดชมวิวในโตเกียวปิดกี่โมง และเข้าได้ช้าที่สุดกี่โมง?</h2>
          <p className={styles.bodyText}>
            Main Deck ของ Tokyo Tower เปิดให้บริการดึกที่สุด โดยเปิดถึง 23:00 และเข้าชมได้ถึง 22:30 ส่วน Shibuya Sky หยุดรับคนเข้าเวลา 21:20 และ Skytree เวลา 21:00 หากวางแผนเข้าชมช่วงค่ำ ควรเผื่อเวลาให้ทันรอบเข้าชมสุดท้าย
          </p>
          <DeckTable head={["จุดชมวิว", "เวลาเปิดให้บริการ", "เวลาเข้าชมได้ช้าที่สุด", "วันปิดทำการ"]} rows={hoursRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบเมื่อ {CHECKED} หากวันปิดทำการของศาลาว่าการตรงกับวันหยุด จุดชมวิวจะปิดในวันทำการถัดไปแทน และอาจปิดกะทันหันเมื่ออากาศไม่ดี เวลาเปิดของ Skytree เปลี่ยนตามวันที่ จึงควรดูปฏิทินของวันที่คุณจะไป
          </p>
        </section>

        {/* เวลาที่ใช้และการเดินทาง */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วางแผน</span>
          <h2 className={styles.sectionTitle}>ควรใช้เวลาเที่ยวแต่ละจุดชมวิวนานแค่ไหน และเดินทางไปอย่างไร?</h2>
          <p className={styles.bodyText}>
            ควรเผื่อเวลาเข้าชมประมาณ 1–2 ชั่วโมง Shibuya Sky และ Skytree อยู่ห่างจากสถานีรถไฟโดยใช้เวลาเดินไม่เกิน 1 นาที จึงสามารถจัดไว้ในแผนเที่ยวร่วมกับสถานที่อื่น ๆ ในวันเดียวกันได้ง่าย
          </p>
          <DeckTable head={["จุดชมวิว", "ระยะเวลาเข้าชม", "สถานีใกล้ที่สุด"]} rows={accessRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบเมื่อ {CHECKED} &quot;ไม่มีข้อมูลระยะเวลาเข้าชม&quot; หมายความว่าผู้ให้บริการไม่ได้ให้ตัวเลขไว้ หน้านี้จึงไม่ประมาณเอง ถ้าต้องการจัดจุดชมวิวเข้ากับแผนการเดินทางทั้งหมด ดู<Link href={PAGES.threeDay} style={LINK}>แผนเที่ยวโตเกียว 3 วัน (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* รายละเอียด Shibuya Sky */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Shibuya Sky</span>
          <h2 className={styles.sectionTitle}>จุดชมวิว Shibuya Sky เป็นอย่างไร?</h2>
          <p className={styles.bodyText}>
            Shibuya Sky มีจุดชมวิวบนดาดฟ้ากลางแจ้งชื่อ SKY STAGE ซึ่งอยู่ที่ความสูง 229 ม. จากพื้นดิน บนยอดอาคาร Shibuya Scramble Square และเชื่อมกับสถานีชิบูย่าโดยตรง ตั๋วออนไลน์สำหรับผู้ใหญ่ราคา ¥2,700 สำหรับรอบเข้าชมก่อน 15:00 หรือ ¥3,400 สำหรับรอบตั้งแต่ 15:00 เปิด 10:00–22:30 เข้าชมได้ถึง 21:20 ไม่จำกัดระยะเวลาเข้าชม โดยผู้เข้าชมส่วนใหญ่ใช้เวลาประมาณ 90 นาที ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable
            head={["จุดชมวิว Shibuya Sky", "ข้อมูลจากเว็บไซต์ทางการ"]}
            rows={[
              ["สรุปสั้น ๆ", "จุดชมวิวหลักแห่งเดียวในโตเกียวที่มีดาดฟ้ากลางแจ้ง ควรจองรอบเข้าชมช่วงพระอาทิตย์ตกทันทีที่เปิดขาย"],
              ["ชั้น", "เคาน์เตอร์ขายตั๋วอยู่ชั้น 14 พื้นที่ชมวิวในอาคารอยู่ที่ชั้น 45 และ 46 ส่วน SKY STAGE เป็นจุดชมวิวกลางแจ้งบนดาดฟ้า"],
              ["วิว", "มองลงไปเห็นห้าแยกชิบูย่าและถนนชิบูย่าเซ็นเตอร์ไก (Shibuya Center-gai) ได้โดยตรง เห็น Tokyo Skytree และ Tokyo Tower และสามารถมองเห็นภูเขาไฟฟูจิทางทิศตะวันตกได้ในวันที่ท้องฟ้าแจ่มใส"],
              ["ค่าเข้าชมสำหรับผู้ใหญ่", "ตั๋วออนไลน์ ¥2,700 (รอบเข้าชมถึง 14:59) / ¥3,400 (รอบเข้าชมตั้งแต่ 15:00) ที่เคาน์เตอร์ ¥3,000 / ¥3,700"],
              ["การจอง", "เปิดขายล่วงหน้า 2 สัปดาห์ หากตั๋วผู้ใหญ่ขายหมดทางออนไลน์ จะไม่มีตั๋วจำหน่ายที่เคาน์เตอร์เช่นกัน"],
              ["สิ่งของที่อนุญาตให้นำขึ้นดาดฟ้า", "โทรศัพท์มือถือ รวมถึงกล้องถ่ายรูปหรือกล้องส่องทางไกลที่มีสายคล้องคอหรือมีขนาดเล็กพอที่จะใส่ในกระเป๋าเสื้อได้"],
              ["สิ่งของที่ต้องฝากไว้ในล็อกเกอร์ชั้น 46", "กระเป๋าทั่วไป กระเป๋าเป้ และกระเป๋าขนาดเล็ก ขาตั้งกล้อง ขาตั้งกล้องขาเดียว (Monopod) และไม้เซลฟี่ หูฟัง หมวก อาหารและเครื่องดื่ม"],
              ["เงื่อนไขการปิดดาดฟ้า", "ลมแรง ฝนตก หิมะตก มีเมฆพายุฝนฟ้าคะนองเคลื่อนตัวเข้ามา หมอกควันจากสารเคมี หรืออากาศร้อนจัด ไม่สามารถขอคืนเงินได้หลังจากเข้าชมแล้ว"],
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
            หมวกเป็นหนึ่งในสิ่งของที่ต้องฝากไว้ในล็อกเกอร์ ควรทราบข้อกำหนดนี้ไว้หากวางแผนขึ้นไปชมวิวบนดาดฟ้าในช่วงเย็นของเดือนธันวาคม หน้าข้อมูลกิจกรรมบนเว็บไซต์ของผู้ให้บริการแนะนำให้ผู้เข้าชมไปชมวิวที่ SKY GALLERY ซึ่งอยู่ในอาคาร เมื่อดาดฟ้าปิดให้บริการ คู่มือนี้เน้นการเปรียบเทียบจุดชมวิว สำหรับรายละเอียดการจอง ทั้งเวลาเริ่มจำหน่ายตั๋ว รอบเวลาเข้าชม และเงื่อนไขของตั๋วในกรณีที่สภาพอากาศไม่เอื้ออำนวย ดูคู่มือ<Link href={PAGES.shibuya} style={LINK}>ตั๋ว Shibuya Sky</Link>
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูรอบเวลา Shibuya Sky บน Klook →
            </KlookLink>
            <KlookLink href={sameDayCards[0].url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์เที่ยวโตเกียวยามค่ำคืนไปห้าแยกชิบูย่า →
            </KlookLink>
          </div>
        </section>

        {/* รายละเอียด Skytree */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tokyo Skytree</span>
          <h2 className={styles.sectionTitle}>ทำไมต้องไป Tokyo Skytree?</h2>
          <p className={styles.bodyText}>
            Tokyo Skytree สูง 634 เมตร เป็นหอคอยที่สูงที่สุดในญี่ปุ่น มีจุดชมวิวสองระดับ คือ Tembo Deck ที่ระดับ 350 ม. และ Tembo Galleria ที่ระดับ 450 ม. เหมาะกับผู้ที่ต้องการชมวิวจากที่สูงและมองเห็นทิวทัศน์ได้ไกล มีพื้นที่เป็นพื้นกระจกสำหรับผู้ที่ชอบความท้าทาย และในวันที่อากาศแจ่มใสมองเห็นได้ไกลถึงภูเขาไฟฟูจิ ตั๋วสำหรับผู้ใหญ่เพื่อเข้าชมจุดชมวิวระดับ 350 ม. เริ่มต้นที่ ¥1,800 และตั๋วออนไลน์แบบคอมโบสำหรับจุดชมวิวระดับ 350 ม. + 450 ม. เริ่มต้นที่ ¥3,000 หากต้องการขึ้นไปยังจุดชมวิวระดับ 450 ม. หลังจากเข้าชมด้วยตั๋วระดับ 350 ม. แล้ว จะต้องจ่ายเพิ่ม ¥1,400 หากต้องการเข้าชมทั้งสองระดับ การซื้อตั๋วแบบคอมโบตั้งแต่แรกจึงประหยัดกว่า
          </p>
          <p className={styles.bodyText}>
            Skytree ตั้งอยู่ในย่านโอชิอาเกะ ใกล้กับย่านอาซากุสะ จึงเหมาะกับการจัดทริปเที่ยวโตเกียวย่านเก่าในวันเดียวกัน โดยทั่วไปสามารถจองตั๋วได้ง่ายกว่า Shibuya Sky แต่การซื้อตั๋วเข้าชมในวันนั้นที่เคาน์เตอร์มีค่าธรรมเนียมเพิ่มเติม ¥500 การซื้อออนไลน์จึงประหยัดทั้งเงินและเวลา ตามปฏิทินจำหน่ายตั๋วบนเว็บไซต์ทางการ ราคาตั๋วเข้าชมจุดชมวิวระดับ 350 ม. อยู่ที่ ¥2,200 ในวันธรรมดาส่วนใหญ่ และ ¥2,800 ในวันเสาร์–อาทิตย์ ช่วงธันวาคม 2026 และมกราคม 2027 คู่มือ<Link href={PAGES.skytree} style={LINK}>ตั๋ว Tokyo Skytree</Link> มีรายละเอียดราคาตั๋วในแต่ละวัน และข้อมูลเปรียบเทียบจุดชมวิวระดับ 350 ม. กับ 450 ม.
          </p>
        </section>

        {/* รายละเอียด Tokyo Tower */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Tokyo Tower</span>
          <h2 className={styles.sectionTitle}>Tokyo Tower ปี 2026 ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            ตั๋วสำหรับผู้ใหญ่เพื่อเข้าชม Main Deck ที่ความสูง 150 ม. ราคา ¥1,500 ทั้งทางออนไลน์และที่เคาน์เตอร์ และ ¥3,300 ออนไลน์หรือ ¥3,500 ที่เคาน์เตอร์สำหรับ Top Deck Tour ที่พาขึ้นไปยังจุดชมวิวที่ความสูง 250 ม. (ตรวจสอบเมื่อ {TODAY}) ความคุ้มค่าขึ้นอยู่กับประเภทตั๋วที่เลือก
          </p>
          <p className={styles.bodyText}>
            Tokyo Tower เปิดในปี 1958 และมีความสูง 333 เมตรตามข้อมูลของผู้ให้บริการ เป็นแลนด์มาร์กบนเส้นขอบฟ้าของโตเกียวที่ชวนให้นึกถึงบรรยากาศในอดีต โครงสร้างเหล็กสีส้มสลับขาวที่ส่องสว่างอยู่กลางเมืองในยามค่ำคืน ค่าเข้าชม Main Deck สำหรับผู้ใหญ่ ¥1,500 นักเรียนมัธยมปลาย ¥1,200 นักเรียนประถมและมัธยมต้น ¥900 และเด็กอายุตั้งแต่ 4 ปีขึ้นไป ¥600 เปิดถึง 23:00 และเข้าชมได้ถึง 22:30 หากต้องการขึ้นไปยังจุดชมวิวระดับสูงกว่า จะต้องเข้าร่วม Top Deck Tour ซึ่งเป็นทัวร์พร้อมไกด์ที่จำหน่ายตั๋วแยกต่างหาก ราคา ¥3,300 เมื่อจองออนไลน์ หรือ ¥3,500 ที่เคาน์เตอร์
          </p>
          <p className={styles.bodyText}>
            ควรพิจารณาความคุ้มค่าของตั๋วประเภทนี้ ตั๋ว Top Deck Tour มีราคาแพงกว่าตั๋ว Shibuya Sky ช่วงกลางวัน แต่จุดชมวิวสูงกว่าเพียงประมาณ 20 เมตร จึงเหมาะที่สุดสำหรับผู้ที่ตั้งใจมาเที่ยว Tokyo Tower โดยเฉพาะ ในทางกลับกัน Main Deck เป็นจุดชมวิวที่เสียค่าเข้าซึ่งถูกที่สุดในเมือง และเป็นแห่งสุดท้ายที่ยังให้คนเข้าในช่วงดึก ตรวจสอบข้อมูลจาก tokyotower.co.jp เมื่อ {RECHECKED}
          </p>
        </section>

        {/* เวลาเปิด Tokyo Tower */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เวลาเปิด Tokyo Tower</span>
          <h2 className={styles.sectionTitle}>Tokyo Tower เปิดกี่โมงถึงกี่โมง?</h2>
          <p className={styles.bodyText}>
            Main Deck ของ Tokyo Tower เปิดทุกวัน 9:00–23:00 เข้าชมได้ถึง 22:30 (เร็วขึ้นเมื่อคนเยอะ) และ Top Deck Tour เปิด 9:00–22:45 เข้าชมได้ถึง 22:15 ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable
            head={["Tokyo Tower", "เวลาเปิดให้บริการ", "เวลาเข้าชมได้ช้าที่สุด", "ผู้ใหญ่"]}
            rows={[
              ["เข้าได้ดึกที่สุดในจุดชมวิวหลักของโตเกียว", "—", "22:30 (Main Deck)", "¥1,500"],
              ["Main Deck (150 ม.)", "9:00–23:00", "22:30 เร็วขึ้นเมื่อคนเยอะ", "¥1,500"],
              ["Top Deck Tour (150 ม. + 250 ม.)", "9:00–22:45", "22:15 อาจหยุดให้บริการเมื่อสภาพอากาศไม่เอื้ออำนวย", "ออนไลน์ ¥3,300 / ที่เคาน์เตอร์ ¥3,500"],
              ["TOKYO DIAMOND TOUR (รวมเลานจ์)", "ทัวร์เริ่มทุกชั่วโมง ตั้งแต่ 12:00–18:00", "รอบออก 18:00", "¥7,000"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 แหล่งข้อมูล:{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>{" "}
            อ่านรายละเอียดประเภทตั๋วและวิธีจองได้ใน<Link href={PAGES.tower} style={LINK}>คู่มือตั๋ว Tokyo Tower (ภาษาอังกฤษ)</Link>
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
            จุดชมวิวอาคารศาลาว่าการกรุงโตเกียวในชินจูกุเข้าชมได้ฟรีและอยู่ที่ความสูง 202 ม. จุดชมวิวบนชั้น 25 ของอาคาร Bunkyo Civic Center (ประมาณ 105 ม. เปิด 9:00–20:30) ซึ่งกลับมาเปิดให้บริการอีกครั้งเมื่อวันที่ 30 พฤศจิกายน 2026 ก็เข้าฟรีเช่นกัน (ทั้งสองแห่งตรวจสอบเมื่อ {DEC5}) ส่วน SKY LOUNGE ของ Ebisu Garden Place Tower ก็เข้าชมได้ฟรีเช่นกัน (ตรวจสอบเมื่อ {RECHECKED}) ศาลาว่าการไม่เปิดให้จองล่วงหน้า และเว็บไซต์ทางการระบุว่าต้องรอคิวเข้าชม 20–30 นาที ศาลาว่าการกรุงโตเกียว (Tocho) ในชินจูกุมีจุดชมวิวอยู่ที่ชั้น 45 ที่ความสูง 202 เมตร และเข้าฟรี จากที่นี่มองเห็นทั้ง Skytree และ Tokyo Tower จุดเด่นคือสามารถชมวิวเมืองได้ทั่ว รวมถึงหอคอยทั้งสองแห่งที่ปกติต้องเสียค่าเข้าชมหากต้องการขึ้นไปชมวิว สามารถชมวิวพาโนรามาที่สวยงามทางฝั่งตะวันตกของโตเกียวได้ และในวันที่อากาศแจ่มใสอาจเห็นภูเขาไฟฟูจิ
          </p>
          <p className={styles.bodyText}>
            สิ่งที่ต้องตรวจสอบให้ดีคือวันและเวลาเปิดให้บริการ ซึ่งเป็นรายละเอียดที่นักท่องเที่ยวมักมองข้าม ห้องฝั่งใต้เปิด 9:30–22:00 เข้าชมได้ถึง 21:30 และปิดวันอังคารสัปดาห์ที่ 1 และ 3 ของทุกเดือน ห้องฝั่งเหนือเปิด 9:30–17:30 เข้าชมได้ถึง 17:00 และปิดวันจันทร์สัปดาห์ที่ 2 และ 4 ก่อนเดินทางข้ามเมือง ควรตรวจสอบว่าจุดชมวิวฝั่งใดเปิดให้บริการในวันที่คุณจะไป ตรวจสอบข้อมูลจากเว็บไซต์ของรัฐบาลกรุงโตเกียวเมื่อ {CHECKED}
          </p>
        </section>

        {/* จุดชมวิวอื่น */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>จุดชมวิวอื่น</span>
          <h2 className={styles.sectionTitle}>โตเกียวมีจุดชมวิวอื่นอีกไหม?</h2>
          <p className={styles.bodyText}>
            มี <strong>Azabudai Hills</strong> ยังไม่มีข้อมูลยืนยันว่ามีจุดชมวิวที่จำหน่ายตั๋วเข้าชม ข้อมูลอย่างเป็นทางการระบุถึง Hills House Sky Room Cafe &amp; Bar ที่ชั้น 34 ของ Mori JP Tower เปิด 9:00–21:00 ไม่เปิดให้จองล่วงหน้า และมองเห็น Tokyo Tower จึงควรจัดเป็นคาเฟ่ที่สามารถชมวิวได้ สามารถเดินทางมาถึงได้โดยตรงจากทางออก 5 ของสถานีคามิยะโจ ตรวจสอบเมื่อ {CHECKED} ดูข้อมูล Tokyo City View จุดชมวิวในย่านเอบิสึ และ Bunkyo Civic Center ได้จากตารางจุดชมวิวทางเลือกด้านบน
          </p>
        </section>

        {/* เหมาะกับใคร */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>วิธีเลือกจุดชมวิว</span>
          <h2 className={styles.sectionTitle}>จุดชมวิวแต่ละแห่งในโตเกียวเหมาะกับใคร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เลือกจากลักษณะวิวที่คุณอยากชม ไม่ใช่พิจารณาเพียงความสูง ด้านล่างนี้คือจุดเด่นที่แตกต่างกันของจุดชมวิวทั้งสี่แห่ง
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
            เมื่อเลือกจุดชมวิวได้แล้ว ตรวจสอบว่ามีตั๋วสำหรับวันที่ต้องการเข้าชมหรือไม่:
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
          <h2 className={styles.sectionTitle}>เดือนธันวาคมควรไปชมพระอาทิตย์ตกที่ Shibuya Sky กี่โมง?</h2>
          <p className={styles.bodyText}>
            ในโตเกียว พระอาทิตย์ตกเวลา 16:28 ในช่วงวันที่ 1–13 ธันวาคม และ 16:37 ในวันที่ 31 ธันวาคม จึงควรเข้า Shibuya Sky ประมาณ 15:30–16:00 ตั๋วออนไลน์สำหรับทุกรอบเข้าชมตั้งแต่ 15:00 ราคา ¥3,400 และตั๋วรอบเหล่านี้มักขายหมดก่อนรอบอื่น ๆ หลังจากเริ่มเปิดขายล่วงหน้า 2 สัปดาห์ ตรวจสอบเมื่อ {DEC5}
          </p>
          <DeckTable head={["ธันวาคม 2026", "เวลาพระอาทิตย์ตกในโตเกียว", "เวลาแนะนำสำหรับเข้าชม Shibuya Sky"]} rows={decemberSunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            ตรวจสอบล่าสุด: 2026-12-05 แหล่งข้อมูล:{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>หอดูดาวแห่งชาติญี่ปุ่น โตเกียว ธันวาคม 2026</a>{" "}
            เวลาเข้าชมที่ระบุเป็นเวลาแนะนำ ไม่ใช่ข้อกำหนดของผู้ให้บริการ
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>จุดชมวิวไหนเหมาะที่สุดสำหรับชมพระอาทิตย์ตก?</h3>
          <p className={styles.bodyText}>
            Shibuya Sky เป็นจุดชมวิวเพียงแห่งเดียวในบรรดาทั้งสี่แห่งที่มีดาดฟ้ากลางแจ้ง และสามารถมองเห็นภูเขาไฟฟูจิทางทิศตะวันตกได้ในวันที่ท้องฟ้าแจ่มใส เข้าชมก่อนพระอาทิตย์ตก 30–60 นาที คุณจะได้ชมทั้งวิวเมืองในช่วงกลางวัน พระอาทิตย์ตก และแสงไฟที่เริ่มสว่างขึ้นทั่วเมืองในการเข้าชมครั้งเดียว เวลาพระอาทิตย์ตกในโตเกียวในแต่ละช่วงของปีแตกต่างกันได้ราวสองชั่วโมงครึ่ง รอบเข้าชมที่ควรจองจึงขึ้นอยู่กับเดือนที่เดินทาง แต่ตั๋วสำหรับรอบดังกล่าวจะมีราคา ¥3,400 เสมอ
          </p>
          <DeckTable head={["วันที่", "เวลาพระอาทิตย์ตกในโตเกียว", "เวลาเข้าชมที่แนะนำ"]} rows={sunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            เวลาพระอาทิตย์ตกมาจากตารางปี 2026 ของหอดูดาวแห่งชาติญี่ปุ่น ตรวจสอบเมื่อ {CHECKED} เวลาพระอาทิตย์ตกเร็วที่สุดคือประมาณ 16:28 ในช่วงต้นเดือนธันวาคม และช้าที่สุดคือประมาณ 19:01 ในช่วงปลายเดือนมิถุนายน เวลาเข้าชมที่ระบุเป็นเวลาแนะนำของเรา ไม่ใช่ข้อกำหนดของผู้ให้บริการ อ่านรายละเอียดรอบเข้าชมและเวลาเริ่มจำหน่ายตั๋วสำหรับแต่ละวันได้ในคู่มือ<Link href={PAGES.shibuya} style={LINK}>ตั๋ว Shibuya Sky</Link>
          </p>
        </section>

        {/* ภูเขาไฟฟูจิ */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภูเขาไฟฟูจิ</span>
          <h2 className={styles.sectionTitle}>จุดชมวิวไหนในโตเกียวมองเห็นภูเขาไฟฟูจิ?</h2>
          <p className={styles.bodyText}>
            ข้อมูลจาก Skytree, Shibuya Sky และศาลาว่าการกรุงโตเกียวต่างระบุว่าสามารถมองเห็นภูเขาไฟฟูจิได้ในวันที่ท้องฟ้าแจ่มใส ช่วงเดือนที่อากาศหนาวมีโอกาสมองเห็นภูเขาไฟฟูจิมากที่สุด ศาลาว่าการกรุงโตเกียวระบุว่าช่วงเดือนธันวาคมถึงกุมภาพันธ์มีจำนวนวันที่มองเห็นภูเขาไฟฟูจิมากที่สุด ส่วน Skytree ระบุว่าการเข้าชมในช่วงฤดูหนาวหรือช่วงเช้าตรู่ช่วยเพิ่มโอกาสในการมองเห็นภูเขาไฟฟูจิ
          </p>
          <p className={styles.bodyText}>
            เว็บไซต์ท่องเที่ยวทางการของโตเกียวระบุว่าทั้งจุดชมวิวสองระดับของ Skytree และจุดชมวิวอาคารศาลาว่าการกรุงโตเกียวเป็นสถานที่สำหรับชมภูเขาไฟฟูจิ เว็บไซต์ของ Tokyo Tower ไม่ได้ระบุข้อมูลเกี่ยวกับการมองเห็นภูเขาไฟฟูจิ เราจึงไม่ระบุไว้ในคู่มือนี้ว่าสามารถมองเห็นได้จาก Tokyo Tower ไม่มีจุดชมวิวแห่งใดรับประกันได้ว่าจะมองเห็นภูเขาไฟฟูจิในวันที่คุณไป ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* ฝนตก */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>อากาศไม่ดี</span>
          <h2 className={styles.sectionTitle}>หากไป Shibuya Sky ในวันที่ฝนตก จะยังเข้าชมได้หรือไม่?</h2>
          <p className={styles.bodyText}>
            ดาดฟ้าอาจปิดให้บริการเมื่อสภาพอากาศไม่เอื้ออำนวยหรือมีลมแรง และไม่สามารถขอคืนเงินได้หลังจากเข้าชมแล้ว พื้นที่ชมวิวทั้งหมดอาจปิดให้บริการเมื่อมีสภาพอากาศรุนแรง จึงควรดูพยากรณ์อากาศก่อนออกเดินทาง
          </p>
          <p className={styles.bodyText}>
            หน้ากิจกรรมของผู้ให้บริการระบุว่าผู้เข้าชมสามารถชมวิวที่ SKY GALLERY ภายในอาคารได้เมื่อดาดฟ้าปิดให้บริการ สำหรับจุดชมวิวอื่น ๆ Skytree ไม่รับคืนเงินหลังจากออกตั๋วแล้ว รวมถึงกรณีที่ทัศนวิสัยไม่ดี แต่สามารถซื้อตั๋วสำหรับเข้าชมในวันนั้นได้ที่เคาน์เตอร์ชั้น 4 โดยมีค่าธรรมเนียมเพิ่มเติม ¥500 วิธีนี้เหมาะสำหรับวันที่พยากรณ์อากาศยังไม่แน่นอน สำหรับ Tokyo Tower เส้นทางขึ้นหอคอยทางบันไดกลางแจ้งจะปิดให้บริการเมื่อฝนตกหรือมีพายุ ส่วนจุดชมวิวอาคารศาลาว่าการกรุงโตเกียวอาจปิดให้บริการกะทันหัน ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* การจอง */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจองจุดชมวิวในโตเกียวล่วงหน้าไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            หากต้องการเข้าชม Shibuya Sky ในช่วงพระอาทิตย์ตก จะต้องจองตั๋วล่วงหน้า เพราะเมื่อตั๋วสำหรับผู้ใหญ่ขายหมดทางออนไลน์ จะไม่มีตั๋วจำหน่ายที่เคาน์เตอร์เช่นกัน สำหรับ Skytree ควรจองตั๋วล่วงหน้าเพื่อหลีกเลี่ยงค่าธรรมเนียมเพิ่มเติม ¥500 สำหรับการซื้อตั๋วในวันเข้าชม ส่วน Main Deck ของ Tokyo Tower และศาลาว่าการไม่ต้องจอง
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
          label="เที่ยวต่อในวันเดียวกัน"
          heading="นอกจากเที่ยวจุดชมวิวแล้ว วันเดียวกันยังทำกิจกรรมอะไรในโตเกียวได้อีกบ้าง?"
          intro="การเที่ยวจุดชมวิวใช้เวลาประมาณ 1–2 ชั่วโมง กิจกรรมและบริการสามรายการนี้เหมาะสำหรับการเที่ยวช่วงกลางวัน ช่วงเย็นหลังชมพระอาทิตย์ตก และการเดินทางจากสนามบินเข้าสู่ตัวเมือง"
          items={dayExtras}
        />
        <p className={styles.bodyText}>
          ยังเลือกย่านที่พักไม่ได้? <Link href={PAGES.whereToStay} style={LINK}>คู่มือเลือกที่พักในโตเกียว (ภาษาอังกฤษ)</Link> เปรียบเทียบแต่ละย่านไว้
        </p>

        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="จุดชมวิวในโตเกียว: คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="บัตรเข้าชมแบบคอมโบและบัตรโดยสารที่น่าสนใจ"
          intro="แพ็กเกจสองรายการที่รวมตั๋วเข้าชมจุดชมวิวกับบริการหรือสถานที่ท่องเที่ยวอื่น ๆ พร้อมบัตรรถไฟใต้ดินสำหรับเดินทางระหว่างสถานที่ต่าง ๆ ราคาของ Klook เปลี่ยนตามวันที่ จึงควรตรวจสอบราคาในหน้าจองสำหรับวันที่ต้องการใช้บริการ"
          tours={comboTours}
        />

        <GygCompare
          slug={SLUG}
          heading="จุดชมวิวทั้งสามแห่งบน GetYourGuide"
          intro="Shibuya Sky เป็นจุดชมวิวเพียงแห่งเดียวในคู่มือนี้ที่ตั๋วรอบเข้าชมยอดนิยมขายหมดจริง ๆ ส่วน Skytree และ Tokyo Tower ต่างมีตัวเลือกตั๋วสำหรับอัปเกรดการเข้าชมซึ่งสามารถนำมาเปรียบเทียบกันได้ง่ายกว่าการเปิดดูข้อมูลทีละหน้า จุดชมวิวทั้งสามแห่งมีหน้าข้อมูลและจองตั๋วบน GetYourGuide"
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
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ราคา 24/48/72 ชม. ¥1,000–¥2,000" },
            { href: "/th/guides/transport/tokyo-transportation", title: "การเดินทางในโตเกียว 2026: รถไฟใต้ดิน JR บัตร Suica หรือพาส ค่าใช้จ่ายต่อวัน" },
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
