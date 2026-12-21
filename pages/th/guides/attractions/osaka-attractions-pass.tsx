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
import KlookDeals from "../../../../components/KlookDeals";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  dotonboriDaytimeFoodTour,
  hotelKintetsuUniversalCityKlook,
  kyotoHighlightBusTour,
  kyotoNaraArashiyamaTour,
  osakaAmazingPassTripPrep,
  osakaAmazingPassUrl,
  parkFrontHotelUsjKlook,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-attractions-pass) section by section as of
// 2026-11-29 (task-jtk-20261129-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places and order. Every figure, date and source is the English page's (osaka-amazing-pass.com
// info / howto_about_1day / faq / service_free / modelcourse, read 28 Nov 2026; venue sites
// 9 Nov 2026; Osaka Metro 19 Nov and 4 Nov 2026); nothing is added.
// Title term: Osaka Amazing Pass — Thai results (nomadotravel.app/th, todolist-japan.com/th,
// 12go.asia/th) keep the English name; gltjp.com/th writes โอซาก้า อะเมซิ่ง พาส, so the Thai
// reading is given once at first mention. Facility names follow the Thai Osaka castle, Umeda Sky,
// Dotonbori and Kaiyukan pages.
// Klook ad id: the spare list in data/klook-adids.json was empty on 29 Nov 2026, so this page
// publishes on the ?aid=119070 fallback.
// Re-mirrored 6 Dec 2026 (task-jtk-20261206-R04) from the English page: official list re-read
// 6 Dec 2026 (Santa Maria Day Cruise now ¥2,000, 2-day route ¥13,840), the free-attractions table
// with "time there" moved up, Kita / Minami one-day models (¥8,020 / ¥6,620), and online-only
// purchase per the official FAQ (no ticket-office sale).
// 13 Dec 2026 (R03): mirrors the English re-read of info.html, howto_about_1day.html and
// service_free.html — top-5 ¥10,000 summary row, LEGOLAND / Dive & Walk / Kinutani rows, the
// transport-only comparison table removed, a "before you buy" rules table under the expiry H2,
// a break-even H2, the 2-day H2 renamed (calendar day, not 48 hours) and the new 5-question FAQ.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/osaka-attractions-pass";
const TITLE = "Osaka Amazing Pass 2026: ราคา ที่เที่ยวฟรี คุ้มไหม";
const H1 = "Osaka Amazing Pass 2026: ราคา ที่เที่ยวฟรี และคุ้มไหม?";
const DESC =
  "Osaka Amazing Pass 2026 ราคา 1 วัน ¥3,500 ฟรี 41 แห่ง วัน Kita คุ้ม ¥8,020";

// The 1-day price is owned by lib/attraction-prices.ts, shared with the English page.
const PASS_1_DAY = priceLabel(PRICES.osakaAmazingPass.adult, LOCALE);
const PASS_2_DAY = "¥5,000";
const CHECKED_ISO = "2026-12-13";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const METRO_CHECKED = dateLabel("2026-11-19", LOCALE);
const FARE_CHECKED = dateLabel("2026-11-04", LOCALE);
const VENUES_CHECKED = dateLabel("2026-11-09", LOCALE);
const HEP_RECHECKED = dateLabel("2026-11-19", LOCALE);

const OSAKA_AMAZING_PASS_URL = klookFor(osakaAmazingPassUrl, LOCALE);
const KAIYUKAN_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1304901&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F598-osaka-aquarium-kaiyukan-japan%2F",
  LOCALE,
);

const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { version: "OSAKA AMAZING PASS 1 วัน", price: "¥3,500", valid: "1 วัน ตั้งแต่ 3:00 ถึง 2:59 น. ของเช้าวันถัดไป", note: "จำหน่าย 25 มีนาคม 2026 – 31 มีนาคม 2027" },
  { version: "OSAKA AMAZING PASS 2 วัน", price: "¥5,000", valid: "2 วันติดกัน", note: "จำหน่าย 25 มีนาคม 2026 – 31 มีนาคม 2027" },
  { version: "พาสสำหรับสนามบินอิตามิ (ITM) แบบ 1 วัน / 2 วัน", price: "¥3,800 / ¥5,400", valid: "ระยะเวลาใช้งานเช่นเดียวกับพาสข้างต้น", note: "ใช้ Osaka Monorail จากสนามบินโอซาก้า (อิตามิ) และรถไฟ Kita-Osaka Kyuko ได้เพิ่มเติม ใช้เดินทางไปหรือกลับจากสนามบินคันไซไม่ได้" },
  { version: "พาสสำหรับสนามบินคันไซ (KIX) แบบ 28 ชั่วโมง", price: "¥5,300", valid: "28 ชั่วโมงนับจากการใช้งานครั้งแรก", note: "จำหน่ายตั้งแต่ 1 ตุลาคม 2026 รวมรถไฟ Nankai เพิ่มอีก 1 เที่ยว เฉพาะจากสนามบินคันไซไปนัมบะ" },
];

/**
 * Regular adult fees as printed on the pass's own attraction list, re-read 6 Dec 2026. "Time there"
 * is the time the stop gets on the official suggested routes (modelcourse.html); "—" = not on them.
 */
const facilityRows = [
  { attraction: "5 อันดับแรกที่เข้าได้ทุกวัน: ค่าเข้าปกติรวม ¥10,000", fee: "5 × ¥2,000 = ¥10,000", stay: "แห่งละ 30 นาที–1 ชม.", pass: "✓ เข้าฟรีทั้งหมดด้วยพาส ¥3,500", note: "Umeda Sky (ก่อน 15:00 น.), Tombori River Cruise, Aqua-Liner, WONDER CRUISE, เรือซานตามาเรีย รวมทั้งหมด 41 แห่ง (¥250–¥3,300) แห่งละ 1 ครั้ง ไม่มี USJ และไคยูคังในรายชื่อ" },
  { attraction: "LEGOLAND Discovery Center Osaka", fee: "¥3,300", stay: "—", pass: "✓ ฟรีเฉพาะวันที่ระบุ", note: "ย่านอ่าว จองผ่านเว็บไซต์ของสถานที่ วันอื่นผู้ถือพาสได้ส่วนลด ¥500 ผู้ใหญ่ต้องมาพร้อมเด็ก" },
  { attraction: "Dive & Walk (สึเท็นคาคุ)", fee: "¥3,000", stay: "—", pass: "✓ ฟรี", note: "ย่าน Minami (ชินเซไก) เดินโดยสวมสายรัดนิรภัย สูง 130 ซม. ขึ้นไป อายุ 9–65 ปี" },
  { attraction: "จุดชมวิว Kuchu Teien ตึก Umeda Sky Building", fee: "¥2,000", stay: "1 ชม.", pass: "✓ เข้าชมฟรีก่อน 15:00 น.", note: "ย่าน Kita ตั้งแต่ 15:00 น. ผู้ถือพาสจะได้รับส่วนลด 10% แทน" },
  { attraction: "Tombori River Cruise (โดทงโบริ)", fee: "¥2,000", stay: "30 นาที", pass: "✓ ฟรี", note: "ย่าน Minami เรือออกทุก 30 นาที 11:00–21:00 น. ต้องแลกตั๋วตามรอบเวลา" },
  { attraction: "เรือ Aqua-Liner (Osaka Suijyo Bus)", fee: "¥2,000", stay: "55 นาที", pass: "✓ ฟรี", note: "โยโดยาบาชิ → ท่าเรือปราสาทโอซาก้า ออกทุกชั่วโมง ไม่ให้บริการ 25 มีนาคม – 10 เมษายน" },
  { attraction: "WONDER CRUISE (โดทงโบริ)", fee: "¥2,000", stay: "30 นาที", pass: "✓ ฟรี", note: "ย่าน Minami 16:10–21:30 น. ให้สิทธิ์ผู้ที่จองออนไลน์ก่อน" },
  { attraction: "เรือซานตามาเรีย รอบกลางวัน", fee: "¥2,000", stay: "50 นาที", pass: "✓ ฟรี", note: "ย่านอ่าว เรือออกทุกชั่วโมง 11:00–16:00 น. งดเดินเรือ 12 มกราคม – 5 กุมภาพันธ์" },
  { attraction: "ล่องเรือโกซาบุเนะ (Osaka-jo Gozabune) ในคูเมืองปราสาทโอซาก้า", fee: "¥1,800", stay: "—", pass: "✓ ฟรี", note: "10:00–16:30 น. แลกตั๋วที่เคาน์เตอร์" },
  { attraction: "เรือข้ามฟาก Captain Line (ฝั่งไคยูคัง ↔ ฝั่ง USJ)", fee: "ไป–กลับ ¥1,700", stay: "—", pass: "✓ ฟรี", note: "9:30–20:00 น. แลกตั๋วก่อนขึ้นเรือ" },
  { attraction: "จุดชมวิวหอคอยสึเท็นคาคุ", fee: "¥1,500", stay: "1 ชม. 20 นาที", pass: "✓ ฟรี", note: "ย่าน Minami (ชินเซไก) 9:00–21:45 น. ต้องจองรอบเวลา" },
  { attraction: "Koji Kinutani Tenku Art Museum (Umeda Sky)", fee: "¥1,300", stay: "—", pass: "✓ ฟรี", note: "ย่าน Kita ปิดวันอังคาร" },
  { attraction: "Osaka Castle Museum (หอคอยหลัก)", fee: "¥1,200", stay: "1 ชม. 15 นาที–1 ชม. 20 นาที", pass: "✓ ฟรี", note: "รวมพิพิธภัณฑ์กำแพงหินโทโยโทมิ เข้าได้ถึง 17:30 น." },
  { attraction: "จุดชมวิว Sakishima Cosmo Tower", fee: "¥1,200", stay: "1 ชม. 30 นาที", pass: "✓ ฟรี", note: "ย่านอ่าว 11:00–22:00 น. ปิดวันจันทร์" },
  { attraction: "ชิงช้าสวรรค์ HEP FIVE", fee: "¥1,000", stay: "—", pass: "✓ ฟรี", note: "ย่าน Kita 11:00–23:00 น. ขึ้นรอบสุดท้าย 22:45 น." },
  { attraction: "ชิงช้าสวรรค์ยักษ์เท็มโปซัน", fee: "¥1,000", stay: "20 นาที", pass: "✓ ฟรี", note: "ย่านอ่าว อยู่ข้างไคยูคัง ซึ่งไม่อยู่ในรายชื่อของพาส" },
  { attraction: "KAIYODO FIGURE MUSEUM MIRAIZA OSAKA-JO", fee: "¥1,000", stay: "50 นาที", pass: "✓ ฟรี", note: "9:30–17:30 น. อยู่ในสวนปราสาทโอซาก้า" },
  { attraction: "วัดชิเทนโนจิ", fee: "¥800", stay: "—", pass: "✓ ฟรี", note: "ย่าน Minami (เท็นโนจิ) บริเวณวัด ¥500 + สวน ¥300 เปิด 8:30–16:00 น. ต.ค.–มี.ค." },
  { attraction: "สวนสัตว์เท็นโนจิ โอซาก้า", fee: "¥800", stay: "—", pass: "✓ ฟรี", note: "ย่าน Minami (เท็นโนจิ) 9:30–17:00 น. ปิดวันจันทร์" },
  { attraction: "พิพิธภัณฑ์ Kamigata Ukiyoe", fee: "¥700", stay: "1 ชม.", pass: "✓ ฟรี", note: "ย่าน Minami (นัมบะ) 11:00–18:00 น. ปิดวันจันทร์" },
  { attraction: "พิพิธภัณฑ์ประวัติศาสตร์โอซาก้า", fee: "¥600", stay: "1 ชม. 25 นาที", pass: "✓ ฟรี", note: "เฉพาะนิทรรศการถาวร ปิดวันอังคาร" },
  { attraction: "สวนนิชิโนมารุ ปราสาทโอซาก้า", fee: "¥300", stay: "—", pass: "✓ ฟรี", note: "9:00–16:30 น. พ.ย.–ก.พ. และ 9:00–17:00 น. มี.ค.–ต.ค. ปิดวันจันทร์" },
  { attraction: "พิพิธภัณฑ์ธรรมชาติวิทยาโอซาก้า + สวนพฤกษศาสตร์นางาอิ", fee: "¥300", stay: "1 ชม.", pass: "✓ ฟรี", note: "ใช้บัตรเข้าชมใบเดียวได้ทั้งสองแห่ง 9:30–16:30 น. พ.ย.–ก.พ. ปิดวันจันทร์" },
  { attraction: "Universal Studios Japan", fee: "—", stay: "—", pass: "✗ ไม่รวม", note: "ต้องซื้อบัตร Studio Pass แยกต่างหาก" },
  { attraction: "พิพิธภัณฑ์สัตว์น้ำไคยูคัง โอซาก้า", fee: "—", stay: "—", pass: "✗ ไม่รวม", note: "ต้องซื้อบัตรเข้าชมแยก ราคาขึ้นอยู่กับวันที่เข้าชม" },
];

/**
 * Two one-day models, Kita (Umeda and Osaka Castle) and Minami (Tennoji, Shinsekai and Namba):
 * regular adult fees from service_free.html plus a weekday Enjoy Eco Card (¥820), against the
 * ¥3,500 pass. Time at each stop as on the official suggested routes.
 */
const modelRows = [
  { route: "สรุป", stops: "คุ้มทั้งสองแบบ วัน Kita คุ้มกว่าวัน Minami ¥1,400", stay: "—", admissions: "¥7,200 กับ ¥5,800", total: "¥8,020 กับ ¥6,620", vs: "พาสคุ้มกว่า ¥4,520 / ¥3,120" },
  { route: "Kita: อุเมดะและปราสาทโอซาก้า", stops: "Umeda Sky Building ก่อน 15:00 น. ¥2,000 → Aqua-Liner จากโยโดยาบาชิ ¥2,000 → Osaka Castle Museum ¥1,200 → Kaiyodo Figure Museum ¥1,000 → ชิงช้าสวรรค์ HEP FIVE ช่วงค่ำ ¥1,000", stay: "1 ชม. + 55 นาที + 1 ชม. 20 นาที + 50 นาที + ชิงช้าสวรรค์", admissions: "¥7,200", total: "¥8,020", vs: "พาสคุ้มกว่า ¥4,520" },
  { route: "Minami: เท็นโนจิ ชินเซไก และนัมบะ", stops: "วัดชิเทนโนจิ ¥800 → สวนสัตว์เท็นโนจิ ¥800 → สึเท็นคาคุ ¥1,500 → พิพิธภัณฑ์ Kamigata Ukiyoe ¥700 → Tombori River Cruise ¥2,000", stay: "วัด + สวนสัตว์ + 1 ชม. 20 นาที + 1 ชม. + 30 นาที", admissions: "¥5,800", total: "¥6,620", vs: "พาสคุ้มกว่า ¥3,120" },
  { route: "ส่วนต่าง", stops: "Kita ลบ Minami", stay: "—", admissions: "¥1,400", total: "¥1,400", vs: "วัน Kita ประหยัดได้มากกว่า ¥1,400" },
];

/** What a day costs without the pass: admissions plus a weekday Enjoy Eco Card (¥820). */
const breakEvenRows = [
  { day: "วิธีคำนวณความคุ้มค่าเบื้องต้น", sums: "ค่าเข้าชมรวมเกิน ¥2,680", admissions: "¥2,680+", without: "¥3,500+", verdict: "พาสคุ้มในวันที่นั่งรถไฟใต้ดิน" },
  { day: "ปราสาท, Umeda Sky (ก่อน 15:00 น.), Tombori River Cruise", sums: "¥1,200 + ¥2,000 + ¥2,000", admissions: "¥5,200", without: "¥6,020", verdict: "ใช้พาสประหยัดได้ ¥2,520" },
  { day: "Umeda Sky (ก่อน 15:00), Tsutenkaku, ปราสาทโอซาก้า", sums: "¥2,000 + ¥1,500 + ¥1,200", admissions: "¥4,700", without: "¥5,520", verdict: "พาสคุ้มกว่า ¥2,020" },
  { day: "ปราสาท, Umeda Sky, ชิงช้าสวรรค์ HEP FIVE", sums: "¥1,200 + ¥2,000 + ¥1,000", admissions: "¥4,200", without: "¥5,020", verdict: "พาสคุ้มกว่า ¥1,520" },
  { day: "หอคอยหลักของปราสาทโอซาก้า, เรือ Gozabune, สวนนิชิโนมารุ", sums: "¥1,200 + ¥1,800 + ¥300", admissions: "¥3,300", without: "¥4,120", verdict: "พาสคุ้มกว่า ¥620" },
  { day: "สึเท็นคาคุ, วัดชิเทนโนจิ, สวนสัตว์เท็นโนจิ", sums: "¥1,500 + ¥800 + ¥800", admissions: "¥3,100", without: "¥3,920", verdict: "พาสคุ้มกว่า ¥420" },
  { day: "หอคอยหลักของปราสาทโอซาก้าอย่างเดียว แล้วไปช้อปปิ้ง", sums: "¥1,200", admissions: "¥1,200", without: "¥2,020", verdict: "ไม่แนะนำให้ซื้อพาส เพราะจะแพงกว่า ¥1,480" },
];

/** 1-day vs 2-day, with the verdict as the first row. */
const passVsRows = [
  { item: "สรุป", one: "ซื้อสำหรับวันเที่ยว 1 วันที่มีค่าเข้าชมรวมเกิน ¥2,680", two: "ซื้อเฉพาะเมื่อทั้งสองวันมีสถานที่เสียเงิน: คุ้มกว่าพาส 1 วัน + Enjoy Eco Card ¥820 เมื่อวันที่สองมีค่าเข้าชมรวมเกิน ¥680" },
  { item: "ราคา", one: "¥3,500", two: "¥5,000 (วันละ ¥2,500)" },
  { item: "การเดินทาง", one: "Osaka Metro รถบัสในเมือง (ยกเว้นบางสาย) New Tram และ Hankyu, Hanshin, Keihan, Kintetsu, Nankai ส่วนใหญ่ภายในเมืองโอซาก้า", two: "ใช้ระบบขนส่งเดียวกันได้ตลอด 2 วันติดกัน" },
  { item: "สถานที่ท่องเที่ยว", one: "เข้าฟรีประมาณ 40 แห่ง แห่งละ 1 ครั้ง", two: "เข้าฟรีประมาณ 40 แห่ง แห่งละ 1 ครั้งตลอด 2 วัน" },
  { item: "ระยะเวลาใช้งาน", one: "1 วัน ตั้งแต่ 3:00 ถึง 2:59 น. ของเช้าวันถัดไป", two: "วันที่เริ่มใช้และวันถัดไปตามปฏิทิน (ไม่ใช่ 48 ชั่วโมง)" },
  { item: "กำหนดเวลาเริ่มใช้งาน", one: "3 เดือนหลังซื้อ และไม่เกิน 31 มีนาคม 2027", two: "3 เดือนหลังซื้อ และไม่เกิน 31 มีนาคม 2027" },
];

/**
 * A timed 1-day route: the official "Ultimate Osaka Route" (osaka-amazing-pass.com/en/modelcourse.html).
 * Clock times and time at each stop are the site's; fees are the regular adult fees on service_free.html.
 */
const planRows = [
  { time: "รวมทั้งวัน", stop: "เข้าฟรี 4 แห่ง + รถไฟใต้ดิน", stay: "9:30–20:00", fee: "¥6,700 + Enjoy Eco Card ¥820", total: "¥7,520", note: "เทียบกับพาส ¥3,500: ประหยัด ¥4,020" },
  { time: "9:30–10:30", stop: "จุดชมวิว Kuchu Teien ตึก Umeda Sky Building", stay: "1 ชม.", fee: "¥2,000", total: "¥2,000", note: "จากสถานีอุเมดะ (M16) ฟรีเฉพาะก่อน 15:00 น. จึงไปเป็นที่แรก" },
  { time: "13:00–14:15", stop: "Osaka Castle Museum (หอคอยหลัก)", stay: "1 ชม. 15 นาที", fee: "¥1,200", total: "¥3,200", note: "กินข้าวกลางวันที่อุเมดะก่อน แล้วนั่งรถไฟใต้ดินไปทานิมาจิ 4-โจเมะ (C18) เข้าได้ถึง 17:30 น." },
  { time: "15:00–16:20", stop: "จุดชมวิวหอคอยสึเท็นคาคุ", stay: "1 ชม. 20 นาที", fee: "¥1,500", total: "¥4,700", note: "รถไฟใต้ดินไปโดบุตสึเอ็นมาเอะ (K19) จองรอบเข้าชมที่หอคอย" },
  { time: "17:00–17:30", stop: "Tombori River Cruise โดทงโบริ", stay: "30 นาที", fee: "¥2,000", total: "¥6,700", note: "รถไฟใต้ดินไปนัมบะ (M20) ใช้พาสแลกรับตั๋วสำหรับรอบเวลาที่กำหนดตั้งแต่ช่วงกลางวัน เพราะรอบเย็นเต็มเร็ว" },
  { time: "19:00–20:00", stop: "ชิงช้าสวรรค์ “Ebisu Tower” ของ Don Quijote โดทงโบริ", stay: "1 ชม.", fee: "ไม่ฟรี: ผู้ถือพาสได้ส่วนลด ¥100", total: "¥6,700", note: "หลังมื้อเย็นคุชิคัตสึ ผู้ถือพาสได้สิทธิพิเศษ ไม่ใช่สิทธิ์เข้าชมฟรี" },
];

/**
 * Day 2 of a 2-day pass: the official "Osaka City View Enjoyment Route" (modelcourse.html), with
 * the HEP FIVE wheel added in the evening. None of these repeats a day-1 stop.
 */
const planDay2Rows = [
  { time: "รวม 2 วัน", stop: "วันที่ 1 ¥7,520 + วันที่ 2 ¥6,320", stay: "2 วันติดกัน", fee: "ค่าเข้า ¥12,200 + 2 × ¥820", total: "¥13,840", note: "เทียบกับพาส 2 วัน ¥5,000: ประหยัด ¥8,840" },
  { time: "9:50–10:50", stop: "สวนพฤกษศาสตร์นางาอิ และพิพิธภัณฑ์ธรรมชาติวิทยาโอซาก้า", stay: "1 ชม.", fee: "¥300", total: "¥300", note: "จากอุเมดะไปสถานีนางาอิ (M26) ใช้บัตรเข้าชมใบเดียวได้ทั้งสองแห่ง ปิดวันจันทร์" },
  { time: "13:00–13:50", stop: "เรือซานตามาเรีย รอบกลางวัน", stay: "50 นาที", fee: "¥2,000", total: "¥2,300", note: "กินข้าวกลางวันที่เท็มโปซันก่อน สถานีโอซากะโค (C11) แสดง QR Code ที่จุดขึ้นเรือ" },
  { time: "14:10–14:30", stop: "ชิงช้าสวรรค์ยักษ์เท็มโปซัน", stay: "20 นาที", fee: "¥1,000", total: "¥3,300", note: "อยู่ข้างไคยูคัง ซึ่งไม่อยู่ในรายชื่อของพาส" },
  { time: "15:20–16:50", stop: "จุดชมวิว Sakishima Cosmo Tower", stay: "1 ชม. 30 นาที", fee: "¥1,200", total: "¥4,500", note: "โอซากะโค → คอสโมสแควร์ (C10) ปิดวันจันทร์" },
  { time: "ช่วงค่ำ", stop: "ชิงช้าสวรรค์ HEP FIVE อุเมดะ", stay: "—", fee: "¥1,000", total: "¥5,500", note: "เพิ่มเติมจากเส้นทางแนะนำบนเว็บไซต์อย่างเป็นทางการ ขึ้นชิงช้าสวรรค์ได้รอบสุดท้ายเวลา 22:45 น." },
  { time: "รวมวันที่ 2", stop: "เข้าฟรี 5 แห่ง + รถไฟใต้ดิน", stay: "9:50–ช่วงค่ำ", fee: "¥5,500 + Enjoy Eco Card ¥820", total: "¥6,320", note: "ไม่ควรเป็นวันจันทร์ เพราะนางาอิและ Cosmo Tower ปิด" },
];

/** Before you buy: the rules from info.html and howto_about_1day.html, re-read 13 Dec 2026. */
const beforeBuyRows = [
  { item: "สรุป", rule: "ซื้อออนไลน์ก่อนวันเที่ยว กด \"Start Using\" หลัง 3:00 น. ในเช้าวันที่เที่ยว พาส 1 วันหมดอายุเวลา 2:59 น. ของเช้าวันถัดไป" },
  { item: "พาส 1 วันหมดอายุเมื่อไร", rule: "1 วันของพาสคือ 3:00 ถึง 2:59 น. ของเช้าวันถัดไป หากเริ่มใช้ระหว่าง 0:00 ถึง 2:59 น. พาสจะหมดอายุเวลา 3:00 น. รถไฟใช้ได้ตั้งแต่เที่ยวแรกถึงเที่ยวสุดท้าย สถานที่ท่องเที่ยวใช้ได้ถึงเวลาเข้าชมรอบสุดท้ายของแต่ละแห่ง" },
  { item: "พาส 2 วัน", rule: "วันที่เริ่มใช้และวันถัดไปตามปฏิทิน ไม่ใช่ 48 ชั่วโมงนับจากเปิดใช้งาน แต่ละสถานที่เข้าฟรีได้ 1 ครั้งตลอด 2 วัน ไม่ใช่วันละ 1 ครั้ง" },
  { item: "รูปแบบ", rule: "ตั๋วอิเล็กทรอนิกส์เท่านั้น ไม่มีพาสแบบกระดาษ แสดง QR Code จากสมาร์ตโฟนหรือแท็บเล็ตที่เชื่อมต่ออินเทอร์เน็ตและมีกล้อง ใช้ภาพหน้าจอหรือฉบับพิมพ์ไม่ได้" },
  { item: "ราคาตามอายุ", rule: "¥3,500 / ¥5,000 ราคาเดียวกันทั้งผู้ใหญ่และเด็ก ไม่มีพาสสำหรับเด็ก" },
  { item: "ซื้อได้ที่ไหน", rule: "ออนไลน์เท่านั้น (ร้านค้าทางการ SURUTTO QRtto หรือ Klook) ชำระด้วยบัตรเครดิตเท่านั้น ใช้บัตรเดบิตไม่ได้ ซื้อได้สูงสุด 4 ใบต่อครั้ง และโอนให้ผู้อื่นได้หลังซื้อ" },
  { item: "กำหนดเวลาเริ่มใช้งาน", rule: "ภายใน 3 เดือนหลังซื้อ และไม่เกิน 31 มีนาคม 2027 (พาสปี 2026 จำหน่าย 25 มีนาคม 2026 – 31 มีนาคม 2027)" },
  { item: "การคืนเงิน", rule: "พาสที่ยังไม่ได้ใช้และยังไม่หมดอายุ คืนเงินได้โดยไม่มีค่าธรรมเนียม เมื่อใช้แล้วคืนไม่ได้ แม้เรืองดให้บริการหรือสถานที่ปิด" },
  { item: "ต้องจ่ายเพิ่ม", rule: "JR รถด่วนพิเศษแบบระบุที่นั่ง รถบัสลีมูซีนสนามบิน นิทรรศการพิเศษ และการเดินทางนอกเขตเมืองโอซาก้า" },
];

const whoFor = [
  {
    title: "คุ้ม ถ้า…",
    desc: `วันนั้นมีค่าเข้าสถานที่ในรายชื่อรวมเกิน ¥2,680 และนั่งรถไฟใต้ดินระหว่างจุดเที่ยว Umeda Sky Building ก่อน 15:00 น. กับ Tombori River Cruise (แห่งละ ¥2,000) ก็เกินแล้ว สำหรับพาสราคา ${PASS_1_DAY} การเข้าชมเพียงปราสาทโอซาก้า (¥1,200) ยังไม่คุ้มค่า`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
  },
  {
    title: "ไม่ต้องซื้อ ถ้า…",
    desc: "แผนเที่ยวโอซาก้าส่วนใหญ่คือ USJ และไคยูคัง ซึ่งทั้งสองแห่งไม่อยู่ในพาส หรือวันนั้นมีแผนเข้าชมสถานที่ที่ต้องเสียค่าเข้าเพียง 1–2 แห่ง Enjoy Eco Card ¥820 หรือ ICOCA สำหรับนั่งไม่กี่เที่ยวถูกกว่า",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M15 9l-6 6M9 9l6 6" />
      </svg>
    ),
  },
  {
    title: "1 วัน หรือ 2 วัน",
    desc: `พาส 2 วันราคา ${PASS_2_DAY} แพงกว่าพาส 1 วัน ¥1,500 เมื่อเทียบกับพาส 1 วันบวก Enjoy Eco Card ¥820 สำหรับวันที่สอง (¥4,320) พาส 2 วันจะคุ้มค่ากว่าเมื่อค่าเข้าชมรวมในวันที่สองเกิน ¥680 แค่เข้าสึเท็นคาคุแห่งเดียวก็เกินแล้ว ราคาตรวจสอบเมื่อ ${CHECKED}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="16" y1="2" x2="16" y2="6" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "ซื้อออนไลน์ด้วยบัตรเครดิต",
    desc: "พาสทางการขายออนไลน์ผ่าน SURUTTO QRtto และหน้าคำถามที่พบบ่อยทางการระบุว่าซื้อที่ช่องขายตั๋วไม่ได้ ชำระเงินได้ด้วยบัตรเครดิตเท่านั้น ใช้บัตรเดบิตไม่ได้ และซื้อพาสได้สูงสุด 4 ใบต่อการซื้อหนึ่งครั้ง พาสที่ยังไม่ได้ใช้และยังไม่หมดอายุขอคืนเงินได้โดยไม่มีค่าธรรมเนียม แต่เมื่อใช้แล้วขอคืนไม่ได้ Klook ก็ขายพาสนี้เช่นกัน",
  },
  {
    title: "แสดงพาสผ่านสมาร์ตโฟน ห้ามใช้ภาพหน้าจอ",
    desc: "เป็นตั๋วอิเล็กทรอนิกส์ที่ไม่มีแบบกระดาษ ต้องใช้สมาร์ตโฟนหรือแท็บเล็ตที่มีกล้องและเชื่อมต่ออินเทอร์เน็ต เว็บไซต์ทางการระบุว่าใช้ภาพหน้าจอหรือ QR Code ที่พิมพ์ลงกระดาษไม่ได้ ต้องแสดง QR Code จากหน้าจอพาสโดยตรง",
  },
  {
    title: "กด \"Start Using\" (เริ่มใช้) หลัง 3:00 น. ของวันที่จะเที่ยว",
    desc: "พาสแบบ 1 วันใช้ได้ตั้งแต่ 3:00 น. ถึง 2:59 น. ของเช้าวันถัดไป ถ้าเริ่มใช้ระหว่างเที่ยงคืนถึง 2:59 น. พาสจะหมดอายุเวลา 3:00 น. จึงไม่ควรเริ่มใช้ตอนกลับที่พักดึก กำหนดเวลาเริ่มใช้งาน 3 เดือนหลังซื้อ และไม่เกิน 31 มีนาคม 2027",
  },
  {
    title: "สแกน QR Code ที่ประตูตรวจตั๋ว ตอนลงจากรถบัส และที่จุดเข้าชมสถานที่ท่องเที่ยว",
    desc: "แสดง QR Code ที่ประตูตรวจตั๋ว ตอนลงจากรถบัส และที่สถานที่ท่องเที่ยวแต่ละแห่ง หากสถานีไม่มีประตูตรวจตั๋วที่รองรับ QR Code ให้แสดง QR Code แก่เจ้าหน้าที่สถานี รถด่วนพิเศษแบบระบุที่นั่งต้องซื้อตั๋วเพิ่ม",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Osaka Amazing Pass คุ้มไหมในปี 2026?",
    a: `คุ้ม ในวันที่เข้าสถานที่ใหญ่ที่ต้องเสียค่าเข้าตั้งแต่ 2 แห่งขึ้นไป พาสปี 2026 ราคา ${PASS_1_DAY} สำหรับ 1 วัน และ ${PASS_2_DAY} สำหรับ 2 วัน เท่ากับพาสปี 2025 ซึ่งเป็นปีที่พาส 1 วันขึ้นราคาจาก ¥3,300 เมื่อใช้บัตรรถไฟใต้ดินวันธรรมดา ¥820 ค่าเข้าชมที่เกิน ¥2,680 ก็คุ้มแล้ว ปราสาทโอซาก้า (¥1,200) กับสึเท็นคาคุ (¥1,500) ก็เกินแล้ว วัน Kita (Umeda Sky, Aqua-Liner, ปราสาทโอซาก้า, Kaiyodo, HEP FIVE) มีมูลค่า ¥8,020 และวัน Minami (วัดชิเทนโนจิ, สวนสัตว์เท็นโนจิ, สึเท็นคาคุ, Kamigata Ukiyoe, Tombori River Cruise) ¥6,620 ตรวจสอบที่ osaka-amazing-pass.com เมื่อ ${CHECKED}`,
  },
  {
    q: "Osaka Amazing Pass เข้าสถานที่ไหนได้ฟรีบ้าง?",
    a: `สถานที่ 41 แห่งในรายชื่อทางการปี 2026 (${CHECKED}) เข้าฟรีแห่งละ 1 ครั้ง และนั่ง Osaka Metro รถบัสในเมือง New Tram และรถไฟเอกชนภายในเมืองโอซาก้าได้ไม่จำกัดเที่ยว 5 อันดับแรกที่เข้าได้ทุกวัน ได้แก่ จุดชมวิว Umeda Sky ก่อน 15:00 น. Tombori River Cruise, Aqua-Liner, WONDER CRUISE และเรือซานตามาเรียรอบกลางวัน ราคาแห่งละ ¥2,000 รวม ¥10,000 รองลงมาคือเรือ Gozabune (¥1,800) Captain Line (¥1,700) และสึเท็นคาคุ (¥1,500) LEGOLAND Discovery Center (¥3,300) เข้าฟรีเฉพาะวันที่ระบุ ไม่รวม Universal Studios Japan พิพิธภัณฑ์สัตว์น้ำไคยูคัง และ JR`,
  },
  {
    q: "ต้องเข้าสถานที่กี่แห่งพาสถึงจะคุ้ม?",
    a: `สถานที่ราคา ¥2,000 จำนวน 2 แห่ง หรือสถานที่ราคา ¥1,000–¥1,500 จำนวน 3 แห่ง เมื่อนับค่ารถไฟใต้ดินของวันนั้นด้วย หากเทียบกับ Enjoy Eco Card วันธรรมดา ¥820 พาสราคา ${PASS_1_DAY} คุ้มเมื่อค่าเข้าชมเกิน ¥2,680 (วันเสาร์อาทิตย์ ¥2,880) แค่ปราสาทโอซาก้า (¥1,200) กับสึเท็นคาคุ (¥1,500) ก็เกินแล้ว หากเน้นนั่งรถไฟอย่างเดียว พาส 1 วันของ Osaka Metro ถูกกว่า ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "Osaka Amazing Pass 2 วันคุ้มไหม?",
    a: `คุ้มเฉพาะเมื่อทั้งสองวันมีสถานที่ที่ต้องเสียค่าเข้า พาส 2 วัน (${PASS_2_DAY}) ใช้ได้ในวันที่เริ่มใช้และวันถัดไปตามปฏิทิน ไม่ใช่ 48 ชั่วโมง และแต่ละสถานที่เข้าฟรีได้ 1 ครั้งตลอด 2 วัน พาส 2 วันคุ้มกว่าพาส 1 วันบวก Enjoy Eco Card ¥820 ในวันที่สอง เมื่อวันนั้นมีค่าเข้าชมรวมเกิน ¥680 เส้นทางเที่ยว 2 วันที่เข้าชมได้ฟรี 9 แห่ง มีค่าใช้จ่ายรวมตามราคาปกติ ¥13,840 หากวันที่สองวางแผนเที่ยว USJ หรือไคยูคัง ให้ซื้อพาส 1 วัน`,
  },
  {
    q: "Osaka Amazing Pass 1 วันหมดอายุกี่โมง?",
    a: `เวลา 2:59 น. ของเช้าวันถัดไป เว็บไซต์ทางการนับ 1 วันของพาสตั้งแต่ 3:00 ถึง 2:59 น. หากเริ่มใช้ระหว่างเที่ยงคืนถึง 2:59 น. พาสจะหมดอายุเวลา 3:00 น. จึงควรกด "Start Using" หลัง 3:00 น. ในวันที่เที่ยว รถไฟใช้ได้ถึงเที่ยวสุดท้าย สถานที่ท่องเที่ยวใช้ได้ถึงเวลาเข้าชมรอบสุดท้ายของแต่ละแห่ง และ Umeda Sky Building ใช้ได้ถึง 15:00 น. เท่านั้น ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

/** Thai copy per English trip-prep item, in the English order. */
const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "ทัวร์ชิมอาหารย่านโดทงโบริช่วงกลางวันในโอซาก้า",
    ctaLabel: "ดูทัวร์อาหาร →",
    why: "ระบุเวลา 11:00 ถึง 14:00 น. ที่โดทงโบริ เดินไม่ไกลจากท่าเรือ Tombori River Cruise จึงจัดไว้ระหว่างการเที่ยวปราสาทช่วงเช้ากับการล่องเรือได้",
  },
  {
    label: "ทัวร์เกียวโตและนารา 1 วัน: รถไฟชมวิวซางาโนะ สวนนารา และฟูชิมิอินาริ",
    ctaLabel: "ดูทัวร์เกียวโตและนารา →",
    why: "พาสใช้ได้ถึงแค่ขอบเขตเมืองโอซาก้า วันเที่ยวเกียวโตและนาราจึงต้องจองแยก ทัวร์นี้ออกจากโอซาก้า",
  },
  {
    label: "โรงแรมย่านนัมบะ",
    ctaLabel: "ดูโรงแรมย่านนัมบะบน Klook →",
    why: "ย่านนัมบะอยู่บนสาย Midosuji เดินไปโดทงโบริได้ และสถานีนัมบะเป็นสถานีปลายทางของรถไฟ Nankai จากสนามบินคันไซ จึงออกเที่ยวและกลับโรงแรมได้สะดวกในวันที่ใช้พาส",
  },
  {
    label: "ตั๋วรถด่วนพิเศษ Nankai Rapi:t",
    ctaLabel: "ดูตั๋ว Rapi:t →",
    why: "พาสแบบปกติใช้เดินทางไปสนามบินคันไซไม่ได้ Rapi:t วิ่งจากสนามบินไปนัมบะ และแม้ใช้พาสสำหรับสนามบิน ก็ต้องจ่ายค่าที่นั่งแบบระบุที่นั่งเพิ่ม",
  },
  {
    label: "ตั๋วรถไฟด่วนสนามบิน JR HARUKA",
    ctaLabel: "ดูตั๋ว HARUKA →",
    why: "เส้นทาง JR จากสนามบินคันไซไปเท็นโนจิ โอซาก้า และชินโอซาก้า พาสใช้กับรถไฟ JR ไม่ได้",
  },
];

const tripPrepItems: KlookTripPrepItem[] = osakaAmazingPassTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_TH[i] ?? {}),
);

const topPicks = [
  withKlookLocale(dotonboriDaytimeFoodTour, LOCALE, {
    title: "ทัวร์ชิมอาหารย่านโดทงโบริช่วงกลางวันในโอซาก้า",
    desc: "ทัวร์เดินเที่ยวแบบกลุ่ม ใช้เวลาสามชั่วโมง ตั้งแต่ 11:00–14:00 น. สำหรับกลุ่ม 2 ถึง 10 คน มีคุชิคัตสึ ทาโกยากิ ชุดอาหารกลางวันตามฤดูกาลที่อิซากายะ และของหวานท้องถิ่น",
  }),
  withKlookLocale(hotelKintetsuUniversalCityKlook, LOCALE, {
    title: "Hotel Kintetsu Universal City",
    desc: "โรงแรมพันธมิตรอย่างเป็นทางการของ USJ ติดกับสถานียูนิเวอร์แซลซิตี้ หน้ารายละเอียดโรงแรมระบุว่ามีป้ายรถบัสสนามบินอยู่หน้าโรงแรม",
  }),
  withKlookLocale(parkFrontHotelUsjKlook, LOCALE, {
    title: "The Park Front Hotel at Universal Studios Japan",
    desc: "โรงแรมทางการที่หันหน้าเข้าลานทางเข้าสวนสนุก ในย่านยูนิเวอร์แซลซิตี้",
  }),
];

const dayOutPicks = [
  withKlookLocale(kyotoNaraArashiyamaTour, LOCALE, {
    title: "ทัวร์เกียวโตและนารา 1 วัน: รถไฟชมวิวซางาโนะ สวนนารา และฟูชิมิอินาริ",
    desc: "ออกเดินทางจากโอซาก้า เที่ยวอาราชิยามะ นั่งรถไฟชมวิวซางาโนะ ชมสวนนาราและเสาโทริอิที่ศาลเจ้าฟูชิมิอินาริ",
  }),
  withKlookLocale(kyotoHighlightBusTour, LOCALE, {
    title: "ทัวร์รถบัส 1 วัน เที่ยวสถานที่ยอดนิยมในเกียวโต",
    desc: "วัดคิโยมิสึ วัดคินคะคุจิ ฟูชิมิอินาริ และป่าไผ่อาราชิยามะ ในทัวร์พร้อมไกด์วันเดียว",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "Osaka Amazing Pass" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={c === 0 ? undefined : { fontSize: "0.88rem" }}>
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

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={noteStyle}>
      {children}
    </p>
  );
}

function PassCta() {
  return (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
      <KlookLink href={OSAKA_AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 220px" }}>
        ดู Osaka Amazing Pass บน Klook →
      </KlookLink>
    </div>
  );
}

const PLAN_HEAD = ["เวลา", "สถานที่", "ระยะเวลาเที่ยวชม", "ค่าเข้าชมราคาปกติสำหรับผู้ใหญ่", "ค่าใช้จ่ายสะสม", "การเดินทางและหมายเหตุ"];

export default function ThOsakaAttractionsPassPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>อัปเดตเมื่อเดือน{updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            {PASS_1_DAY} สำหรับ 1 วัน {PASS_2_DAY} สำหรับ 2 วัน นั่งรถไฟและรถบัสในเมืองได้ไม่จำกัดเที่ยว และเข้าสถานที่ท่องเที่ยวฟรี 41 แห่ง คุ้มค่าเมื่อค่าเข้าชมสถานที่ท่องเที่ยวรวมกันเกิน ¥2,680 ต่อวัน และใช้กับ USJ หรือไคยูคังไม่ได้
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดตเมื่อเดือน${updatedLabel}`, "ราคาทางการ", "ตัวอย่างวันเที่ยว Kita และ Minami"].map((t) => (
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
            <p className={styles.verdictText} style={{ marginTop: 0 }}>
              <strong>Osaka Amazing Pass (โอซาก้า อเมซิ่ง พาส) ปี 2026 ราคา {PASS_1_DAY} สำหรับ 1 วัน และ {PASS_2_DAY} สำหรับ 2 วันติดกัน</strong> (เว็บไซต์ทางการ ตรวจสอบเมื่อ {CHECKED} ราคาเดียวกันทั้งผู้ใหญ่และเด็ก) นั่ง Osaka Metro รถบัสในเมือง และรถไฟเอกชนภายในเมืองได้ไม่จำกัดเที่ยว พร้อมเข้าสถานที่ท่องเที่ยวฟรี 41 แห่ง <strong>เข้าสถานที่ราคา ¥1,000 ขึ้นไป 3 แห่ง หรือสถานที่ราคา ¥2,000 จำนวน 2 แห่ง ก็คุ้มเมื่อนับค่ารถไฟใต้ดินด้วย</strong> คือค่าเข้าชมเกิน ¥2,680 บวกบัตรรถไฟใต้ดิน 1 วันวันธรรมดา ¥820 เช่น ปราสาทโอซาก้า (¥1,200) กับสึเท็นคาคุ (¥1,500) และ 5 สถานที่ที่ค่าเข้าสูงสุดซึ่งเข้าได้ทุกวันรวมกันก็มีค่าเข้าปกติ ¥10,000 แล้ว วัน Kita (อุเมดะและปราสาทโอซาก้า) มีมูลค่าตามราคาปกติ ¥8,020 และวัน Minami (เท็นโนจิและนัมบะ) ¥6,620 ทั้งนี้ไม่รวม Universal Studios Japan และไคยูคัง
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>พาส 1 วัน</p>
                <p className={styles.verdictStatValue}>{PASS_1_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>พาส 2 วัน</p>
                <p className={styles.verdictStatValue}>{PASS_2_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ไม่รวม</p>
                <p className={styles.verdictStatValue}>USJ และไคยูคัง</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>รูปแบบ</p>
                <p className={styles.verdictStatValue}>ตั๋วอิเล็กทรอนิกส์เท่านั้น</p>
              </div>
            </div>
            {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
            <KlookDeals ids={["code-oap5offyearend"]} locale="th" />
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={OSAKA_AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                Osaka Amazing Pass →
              </KlookLink>
              <KlookLink href={KAIYUKAN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ตั๋วพิพิธภัณฑ์สัตว์น้ำไคยูคัง →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* P01 (5 Dec 2026): EsimCtaTop (Simbye first) moved here directly under the main CTA, before the first H2. */}
        <EsimCtaTop />

        <KlookTourPicks
          heading="สิ่งที่ไม่รวมในพาส: อาหารและที่พักใกล้ USJ"
          intro="พาสใช้กับการเดินทางและค่าเข้าชมสถานที่ท่องเที่ยวได้ แต่ไม่รวมค่าอาหารหรือค่าเข้า USJ ทัวร์ชิมอาหารโดทงโบริเป็นตัวเลือกสำหรับมื้ออาหารใกล้ท่าเรือ Tombori และหากพักโรงแรมในย่านยูนิเวอร์แซลซิตี้ จะเริ่มวันเที่ยว USJ (ต้องซื้อตั๋วแยก) ได้จากหน้าทางเข้าสวนสนุก ตรวจสอบราคาล่าสุดสำหรับวันเดินทางของคุณได้ที่หน้ารายละเอียด"
          tours={topPicks}
        />
        {/* task-jtk-20261207-04: the USJ same-day guide, directly under the tour and USJ-hotel cards. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>วันที่ไป USJ ไม่รวมในพาส เปรียบเทียบโรงแรมทางการหน้าประตูสวนได้ใน <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={LINK}>คู่มือโรงแรม USJ (ภาษาอังกฤษ)</Link> และย่านที่พักอย่างนัมบะและอุเมดะใน <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={LINK}>ย่านที่พักในโอซาก้า (ภาษาอังกฤษ)</Link></p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>Osaka Amazing Pass ปี 2026 ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            {PASS_1_DAY} สำหรับ 1 วัน และ {PASS_2_DAY} สำหรับ 2 วันติดกัน จำหน่ายตั้งแต่ 25 มีนาคม 2026 ถึง 31 มีนาคม 2027 ราคาเท่ากันทุกช่วงอายุ ไม่มีพาสสำหรับเด็ก
          </p>
          <Table head={["ประเภท", "ราคา", "ระยะเวลาใช้งาน", "หมายเหตุ"]} rows={priceRows.map((r) => [r.version, <strong key="p">{r.price}</strong>, r.valid, r.note])} />
          <SourceNote>
            ตรวจสอบล่าสุด: {CHECKED_ISO} ข้อมูลจาก{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>{" "}
            และหน้าประเภทพาสทางการเมื่อ {CHECKED} พาสปี 2024 (จำหน่าย 17 มิถุนายน 2024 ถึง 31 มีนาคม 2025) ราคา ¥3,300 / ¥5,500 ตามที่หน้าทางการเดียวกันแสดงไว้ใน{" "}
            <a href="https://web.archive.org/web/20241101000000/https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              สำเนาที่เก็บไว้เมื่อ 1 พฤศจิกายน 2024
            </a>{" "}
            ส่วนคู่มือที่ระบุราคา ¥2,500 ใช้ข้อมูลจากช่วงก่อนหน้านั้น
          </SourceNote>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>คุ้มไหม</span>
          <h2 className={styles.sectionTitle}>Osaka Amazing Pass คุ้มไหมในปี 2026?</h2>
          <p className={styles.bodyText}>
            คุ้ม ในวันที่มีค่าเข้าสถานที่รวมเกิน ¥2,680 (สถานที่ใหญ่ที่ต้องเสียค่าเข้า 2 แห่ง) ไม่คุ้ม ในวันที่เข้าแค่ปราสาท ¥1,200 แห่งเดียว ราคาพาสเปลี่ยนแปลงตั้งแต่พาสปี 2025 โดยพาส 1 วันขึ้นจาก ¥3,300 เป็น ¥3,500 และพาส 2 วันลดจาก ¥5,500 เป็น ¥5,000 และพาสปี 2026 ยังคงราคาเดิมทั้งสองแบบ ดังนั้น หากจะให้พาสราคา {PASS_1_DAY} คุ้มค่า ค่าเข้าชมรวมต่อวันต้องสูงกว่าเกณฑ์ปี 2024 อีก ¥200
          </p>
        </section>

        {/* Break-even (R03, 13 Dec 2026) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>จุดคุ้มทุน</span>
          <h2 className={styles.sectionTitle}>ต้องเข้าสถานที่กี่แห่งพาสถึงจะคุ้ม?</h2>
          <p className={styles.bodyText}>
            <strong>สถานที่ราคา ¥1,000 ขึ้นไป 3 แห่ง หรือสถานที่ราคา ¥2,000 จำนวน 2 แห่ง ในวันที่นั่งรถไฟใต้ดินด้วย</strong> เมื่อเทียบกับบัตรรถไฟใต้ดิน 1 วันวันธรรมดา ¥820 พาสราคา {PASS_1_DAY} คุ้มเมื่อค่าเข้าชมเกิน ¥2,680 (วันเสาร์อาทิตย์ ¥2,880) ส่วนวันที่เดินเท้าไปทุกที่ ค่าเข้าชมอย่างเดียวต้องเกิน {PASS_1_DAY}
          </p>
          <p className={styles.bodyText}>
            ตารางคำนวณค่าใช้จ่ายของแต่ละวันโดยไม่ใช้พาส คือค่าเข้าชมราคาปกติบวก Enjoy Eco Card (บัตรโดยสาร 1 วันของ Osaka Metro) วันธรรมดา ¥820 สำหรับรถไฟใต้ดิน ถ้ารวมแล้วเกิน {PASS_1_DAY} ใช้พาสคุ้มกว่า
          </p>
          <Table
            head={["แผนเที่ยว", "ค่าเข้าชมราคาปกติ", "ค่าเข้าชมรวม", "ค่าใช้จ่ายเมื่อไม่ใช้พาส (+ ¥820)", `เทียบกับ ${PASS_1_DAY}`]}
            rows={breakEvenRows.map((r) => [r.day, r.sums, r.admissions, r.without, <strong key="v">{r.verdict}</strong>])}
          />
          <SourceNote>
            ตรวจสอบล่าสุด: {CHECKED_ISO} ค่าเข้าคือราคาผู้ใหญ่ปกติตามรายชื่อสถานที่ทางการของพาส{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>{" "}
            อ่านเมื่อ {CHECKED} ตัวเลขของ Umeda Sky สึเท็นคาคุ และ HEP FIVE ตรงกับเว็บไซต์ของแต่ละสถานที่เมื่อ {VENUES_CHECKED} และ ¥1,000 ของ HEP FIVE ตรวจสอบซ้ำเมื่อ {HEP_RECHECKED} ราคา Enjoy Eco Card จาก Osaka Metro เมื่อ {METRO_CHECKED} วันเสาร์อาทิตย์บัตรราคา ¥620 ส่วนต่างของแต่ละกรณีจึงลดลง ¥200
          </SourceNote>
          <PassCta />
          <p className={styles.bodyText}>
            มีสองปัจจัยที่ส่งผลต่อความคุ้มค่าของพาส Umeda Sky Building เข้าฟรีเฉพาะก่อน 15:00 น. หลังจากนั้นผู้ถือพาสจะได้รับส่วนลด 10% จึงควรไปช่วงเช้า เวลาเปิดอยู่ใน{" "}
            <Link href="/th/guides/attractions/umeda-sky-building-tickets" style={LINK}>คู่มือตั๋ว Umeda Sky Building</Link>{" "}
            การเข้าชมเฉพาะปราสาทโอซาก้าก็ไม่คุ้มค่าพาส ค่าเข้าชมหอคอยหลัก ค่าล่องเรือในคูเมือง และค่าเข้าสวน รวมกันเป็น ¥3,300 ซึ่งต้องนั่งรถไฟใต้ดินด้วยจึงจะเกินราคาพาส ราคาของแต่ละแห่งอยู่ใน{" "}
            <Link href="/th/guides/attractions/osaka-castle-tickets" style={LINK}>คู่มือตั๋วปราสาทโอซาก้า</Link>
          </p>
          <div className={styles.whoForGrid} style={{ marginTop: "1.5rem" }}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>สถานที่เข้าฟรี</span>
          <h2 className={styles.sectionTitle}>Osaka Amazing Pass เข้าสถานที่ไหนได้ฟรีบ้าง?</h2>
          <p className={styles.bodyText}>
            สถานที่ 41 แห่งตามรายชื่ออย่างเป็นทางการปี 2026 (ตรวจสอบเมื่อ {CHECKED}) เข้าฟรีแห่งละ 1 ครั้ง และนั่ง Osaka Metro รถบัสในเมือง (ยกเว้นบางสาย) New Tram และรถไฟ Hankyu, Hanshin, Keihan, Kintetsu, Nankai ส่วนใหญ่ภายในเมืองโอซาก้าได้ไม่จำกัดเที่ยว 5 สถานที่ที่ค่าเข้าสูงสุดซึ่งเข้าได้ทุกวันราคาแห่งละ ¥2,000 รวมค่าเข้าปกติ ¥10,000 สำหรับพาสราคา {PASS_1_DAY} ตารางแสดงสถานที่ที่ต้องเสียค่าเข้าและมักอยู่ในแผนเที่ยว เรียงจากค่าเข้าสูงไปต่ำ ไม่รวม JR, USJ และไคยูคัง
          </p>
          <Table
            head={["สถานที่", "ค่าเข้าชมราคาปกติสำหรับผู้ใหญ่", "ระยะเวลาเที่ยวชม", "สิทธิ์เมื่อใช้พาส", "ย่านและเงื่อนไข"]}
            rows={facilityRows.map((r) => [r.attraction, r.fee, r.stay, r.pass, r.note])}
          />
          <SourceNote>
            ตรวจสอบล่าสุด: {CHECKED_ISO} ค่าเข้า เวลาเปิด และเงื่อนไขจากรายชื่อสถานที่ทางการ{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>{" "}
            ระยะเวลาเที่ยวชมจากเส้นทางแนะนำทางการ{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/modelcourse.html
            </a>{" "}
            (&ldquo;—&rdquo; คือสถานที่ที่ไม่อยู่ในเส้นทางเหล่านั้น) ปัจจุบันเรือซานตามาเรียรอบกลางวันระบุราคา ¥2,000 รายชื่อสถานที่อาจเปลี่ยนแปลงระหว่างปี จึงควรตรวจสอบตามวันเดินทางของคุณ
          </SourceNote>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            Kita หรือ Minami: ใช้พาส 1 วันประหยัดได้เท่าไร?
          </h3>
          <p className={styles.bodyText}>
            <strong>วัน Kita มีมูลค่า ¥8,020 และวัน Minami ¥6,620 เทียบกับพาส {PASS_1_DAY}</strong> คือค่าเข้าชมราคาปกติบวกบัตรรถไฟใต้ดินวันธรรมดา ¥820 วัน Kita ประหยัดได้มากกว่า ¥1,400 เพราะเรือและจุดชมวิวราคาแห่งละ ¥2,000 ส่วนวัน Minami เหมาะกับผู้ที่พักแถวเท็นโนจิและโดทงโบริ แต่ไม่ควรเป็นวันจันทร์ เพราะสวนสัตว์และพิพิธภัณฑ์ Kamigata Ukiyoe ปิด
          </p>
          <Table
            head={["ตัวอย่างวันเที่ยว", "จุดเที่ยวและค่าเข้าชมราคาปกติสำหรับผู้ใหญ่", "ระยะเวลาเที่ยวชม", "ค่าเข้าชมรวม", "+ บัตรรถไฟใต้ดิน ¥820", `เทียบกับ ${PASS_1_DAY}`]}
            rows={modelRows.map((r) => [r.route, r.stops, r.stay, r.admissions, r.total, <strong key="v">{r.vs}</strong>])}
          />
          <SourceNote>
            ตรวจสอบล่าสุด: {CHECKED_ISO} ค่าเข้าชมราคาปกติสำหรับผู้ใหญ่จาก{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>{" "}
            ระยะเวลาที่แต่ละจุดจาก{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              เส้นทางแนะนำทางการ
            </a>{" "}
            และ Enjoy Eco Card ¥820 (วันธรรมดา) จาก{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              Osaka Metro
            </a>{" "}
            ({METRO_CHECKED}) Umeda Sky Building เข้าฟรีเฉพาะก่อน 15:00 น. และ Aqua-Liner ไม่รับพาสตั้งแต่ 25 มีนาคมถึง 10 เมษายน
          </SourceNote>
          <PassCta />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>แผนเที่ยว 1 วัน</span>
          <h2 className={styles.sectionTitle}>แผนเที่ยวด้วย Osaka Amazing Pass 1 วันหรือ 2 วันควรเป็นแบบไหน?</h2>
          <p className={styles.bodyText}>
            <strong>1 วัน: ราคาปกติ ¥7,520 เทียบกับพาส {PASS_1_DAY} และ 2 วัน: ¥13,840 เทียบกับ {PASS_2_DAY}</strong> เส้นทางทั้งสองด้านล่างอ้างอิงจากเส้นทางแนะนำบนเว็บไซต์อย่างเป็นทางการ และคำนวณทีละจุดตามค่าเข้าชมราคาปกติสำหรับผู้ใหญ่ บวก Enjoy Eco Card วันธรรมดาสำหรับรถไฟใต้ดิน
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            แผนเที่ยว Osaka Amazing Pass 1 วัน: เที่ยวและเดินทางได้ในราคา {PASS_1_DAY} จากค่าใช้จ่ายปกติ ¥7,520
          </h3>
          <p className={styles.bodyText}>
            Umeda Sky Building เวลา 9:30 น. ปราสาทโอซาก้าหลังมื้อกลางวัน สึเท็นคาคุเวลา 15:00 น. Tombori River Cruise เวลา 17:00 น. และชิงช้าสวรรค์ Ebisu Tower หลังมื้อเย็น พาสใช้เข้าชมได้ฟรี 4 ใน 5 แห่ง ซึ่งมีค่าเข้าชมรวมตามราคาปกติ ¥6,700 หรือ ¥7,520 เมื่อรวมการนั่งรถไฟใต้ดินทั้งวัน เทียบกับพาส {PASS_1_DAY} เวลาและระยะเวลาที่แต่ละจุดเป็นเส้นทางแนะนำของเว็บไซต์ทางการ ลำดับเป็นไปตามเงื่อนไขของพาส โดย Umeda Sky Building เข้าฟรีเฉพาะก่อน 15:00 น. เส้นทางเที่ยว 1 วันอีก 2 แบบที่ใช้เวลาน้อยกว่า ซึ่งคำนวณแบบเดียวกันและเริ่มจากการเดินทางถึงสนามบินคันไซ อยู่ใน <Link href="/guides/attractions/osaka-1-day-itinerary" hrefLang="en">คู่มือเที่ยวโอซาก้า 1 วัน (ภาษาอังกฤษ)</Link>
          </p>
          <Table
            head={PLAN_HEAD}
            rows={planRows.map((r) => [r.time, r.stop, r.stay, r.fee, <strong key="t">{r.total}</strong>, r.note])}
          />
          <SourceNote>
            ตรวจสอบล่าสุด: {CHECKED_ISO} เวลาจากเส้นทางแนะนำทางการ{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/modelcourse.html
            </a>{" "}
            (&ldquo;See, Ride, and Eat!! The Ultimate Osaka Route&rdquo;) ซึ่งระบุชิงช้าสวรรค์ Ebisu Tower เป็นข้อเสนอพิเศษลด ¥100 ไม่ใช่การเข้าฟรี ค่าเข้าจากรายชื่อสถานที่ทางการ{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>{" "}
            และ Enjoy Eco Card ¥820 (วันธรรมดา) จาก{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              Osaka Metro
            </a>{" "}
            ท่าเรือและการแลกตั๋วระบุรอบเวลาอยู่ใน{" "}
            <Link href="/th/guides/attractions/dotonbori-river-cruise" style={LINK}>คู่มือล่องเรือโดทงโบริ</Link>
          </SourceNote>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            แผนเที่ยว Osaka Amazing Pass 2 วัน: เที่ยวและเดินทางได้ในราคา {PASS_2_DAY} จากค่าใช้จ่ายปกติ ¥13,840
          </h3>
          <p className={styles.bodyText}>
            วันที่ 1 คือเส้นทางด้านบน ส่วนวันที่ 2 ไปย่านอ่าว แต่ละสถานที่เข้าฟรีได้ 1 ครั้งตลอด 2 วัน วันที่ 2 จึงไปสถานที่ที่ยังไม่ได้เข้าชมทั้งหมด ได้แก่ สวนพฤกษศาสตร์นางาอิช่วงเช้า ล่องเรือซานตามาเรียและขึ้นชิงช้าสวรรค์เท็มโปซันหลังมื้อกลางวัน Sakishima Cosmo Tower เวลา 15:20 น. และชิงช้าสวรรค์ HEP FIVE ที่อุเมดะในช่วงค่ำ รวมค่าเข้า ¥5,500 หรือ ¥6,320 เมื่อรวมรถไฟใต้ดิน ไม่ควรไปวันจันทร์ เพราะนางาอิและ Cosmo Tower ปิด
          </p>
          <Table
            head={PLAN_HEAD}
            rows={planDay2Rows.map((r) => [r.time, r.stop, r.stay, r.fee, <strong key="t">{r.total}</strong>, r.note])}
          />
          <SourceNote>
            ตรวจสอบล่าสุด: {CHECKED_ISO} เวลาของวันที่ 2 จากเส้นทาง &ldquo;Osaka City View Enjoyment Route&rdquo; ทางการใน{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/modelcourse.html
            </a>{" "}
            โดยเพิ่มชิงช้าสวรรค์ HEP FIVE แทน Umekita Onsen ในเส้นทางนั้น (ซึ่งเป็นสิทธิพิเศษสำหรับผู้ถือพาส ไม่ใช่สิทธิ์เข้าชมฟรี) ค่าเข้า เวลาเปิด และวันปิดจาก{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>{" "}
            เรือซานตามาเรียงดเดินเรือตั้งแต่ 12 มกราคมถึง 5 กุมภาพันธ์
          </SourceNote>
          <PassCta />
        </section>

        <KlookTripPrep
          label="วันเดียวกัน"
          heading="ควรจองอะไรเพิ่มสำหรับวันที่ใช้พาส?"
          intro="พาสใช้กับรถไฟในเมืองและค่าเข้าชมสถานที่ท่องเที่ยวประมาณ 40 แห่งได้ รายการต่อไปนี้ต้องจองแยก เพราะพาสใช้ไม่ได้ ได้แก่ ทัวร์อาหาร วันเที่ยวเกียวโตและนารา โรงแรมย่านนัมบะ และรถไฟจากสนามบิน"
          items={tripPrepItems}
        />

        <BookingEsimCard lead="ต้องใช้ QR Code ของพาสหลายครั้งตลอดทั้งวัน จึงควรเตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>Osaka Amazing Pass 2 วันคุ้มไหม?</h2>
          <p className={styles.bodyText}>
            คุ้มเฉพาะเมื่อทั้งสองวันมีสถานที่ที่ต้องเสียค่าเข้า: พาส 2 วันคุ้มกว่าพาส 1 วันบวก Enjoy Eco Card ¥820 เมื่อวันที่สองมีค่าเข้าชมรวมเกิน ¥680 พาสใช้ได้ในวันที่เริ่มใช้และวันถัดไปตามปฏิทิน ไม่ใช่ 48 ชั่วโมง และแต่ละสถานที่เข้าฟรีได้ 1 ครั้งตลอด 2 วัน วันที่สองจึงต้องไปสถานที่ใหม่ (เส้นทาง 2 วันด้านบนมีมูลค่าตามราคาปกติ ¥13,840 เทียบกับ {PASS_2_DAY})
          </p>
          <Table head={["", "Amazing Pass 1 วัน", "Amazing Pass 2 วัน"]} rows={passVsRows.map((r) => [r.item, r.one, r.two])} />
          <SourceNote>
            ตรวจสอบล่าสุด: {CHECKED_ISO}{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>{" "}
            และ{" "}
            <a href="https://osaka-amazing-pass.com/en/howto_about_1day.html" target="_blank" rel="noopener noreferrer">
              หน้าพาส 1 วัน/2 วัน
            </a>
          </SourceNote>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบกับบัตรโดยสารรถไฟใต้ดิน</span>
          <h2 className={styles.sectionTitle}>Osaka Amazing Pass กับพาส 1 วันของ Osaka Metro: แบบไหนถูกกว่า?</h2>
          <p className={styles.bodyText}>
            หากเน้นเดินทางโดยไม่เข้าชมสถานที่ที่ต้องเสียค่าเข้า พาส 1 วันของ Osaka Metro (Enjoy Eco Card) วันธรรมดา ¥820 (วันเสาร์อาทิตย์ ¥620) เริ่มคุ้มเมื่อนั่งรถไฟใต้ดิน (เที่ยวละ ¥240) ตั้งแต่เที่ยวที่ 4 ส่วน Amazing Pass ราคา {PASS_1_DAY} คุ้มกว่าเมื่อค่าเข้าสถานที่ของวันนั้นเกิน ¥2,680 ในวันธรรมดา (¥2,880 ในวันเสาร์อาทิตย์) และยังใช้กับรถไฟเอกชนในเมืองได้ด้วย หากเดินทางเพียง 1–3 เที่ยว ให้ใช้ ICOCA จ่ายค่าโดยสารเป็นรายเที่ยว หากต้องการแค่นั่งรถไฟใต้ดินไม่จำกัดเที่ยว{" "}
            <Link href="/th/guides/transport/osaka-metro-pass" style={LINK}>คู่มือพาส 1 วันของ Osaka Metro</Link>{" "}
            เปรียบเทียบ Enjoy Eco Card, Yoh-okoshi 30h Pass และ ICOCA ไว้ครบ
          </p>
          <SourceNote>
            ตรวจสอบล่าสุด: {CHECKED_ISO} ข้อมูล Amazing Pass จาก{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com
            </a>{" "}
            Enjoy Eco Card จาก{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              Osaka Metro
            </a>{" "}
            ({METRO_CHECKED}) ค่าโดยสาร ¥240 จาก Osaka Metro เมื่อ {FARE_CHECKED} การเปรียบเทียบฉบับเต็มอยู่ใน{" "}
            <Link href="/th/guides/transport/osaka-metro-pass" style={LINK}>คู่มือ Osaka Metro Pass กับ Enjoy Eco Card</Link>
          </SourceNote>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>พาสสำหรับสนามบิน</span>
          <h2 className={styles.sectionTitle}>Osaka Amazing Pass แบบไหนเหมาะกับผู้ที่เดินทางถึงสนามบิน?</h2>
          <p className={styles.bodyText}>
            <strong>แบบอิตามิ (ITM) ¥3,800 / ¥5,400:</strong> พาสแบบปกติที่ใช้กับ Osaka Monorail จากสนามบินโอซาก้า (อิตามิ) ถึงบัมปากุคิเน็นโคเอ็น และ Kita-Osaka Kyuko ได้เพิ่มเติม พร้อมสิทธิ์เข้าชม Expo&apos;70 Commemorative Park เหมาะกับผู้ที่เดินทางถึงอิตามิด้วยเที่ยวบินภายในประเทศ ใช้เดินทางไปหรือกลับจากสนามบินคันไซไม่ได้
          </p>
          <p className={styles.bodyText}>
            <strong>ตั๋ว 28 ชั่วโมงแบบสนามบินคันไซ (KIX) ¥5,300:</strong> จำหน่ายตั้งแต่ 1 ตุลาคม 2026 ใช้ได้ 28 ชั่วโมงนับจากการใช้งานครั้งแรก และเพิ่มการนั่ง Nankai 1 เที่ยวจากสถานีสนามบินคันไซไปนัมบะ ไม่รวมเที่ยวกลับไปสนามบิน รถด่วนพิเศษแบบระบุที่นั่ง เช่น Rapi:t ยังต้องซื้อตั๋วเพิ่ม เหมาะกับผู้ที่เดินทางถึงช่วงบ่ายแล้วเที่ยวในเมืองเต็มวันในวันถัดไป หากเดินทางถึงช่วงดึก ระยะเวลา 28 ชั่วโมงจะหมดก่อนที่จะใช้พาสได้เต็มที่ เปรียบเทียบรถไฟจากสนามบินได้ใน{" "}
            <Link href="/th/guides/transport/haruka-vs-nankai-rapit" style={LINK}>คู่มือ HARUKA กับ Nankai Rapi:t</Link>{" "}
            ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            พาสนี้ใช้กับ JR ไม่ได้ สำหรับการนั่ง JR ไปเที่ยวเกียวโต นารา หรือฮิเมจิแบบไปเช้าเย็นกลับ และ HARUKA จากสนามบิน พาสสำหรับเดินทางในภูมิภาคที่ใช้คู่กันได้คือ{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={LINK}>JR West Kansai Area Pass</Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ก่อนซื้อ</span>
          <h2 className={styles.sectionTitle}>Osaka Amazing Pass 1 วันหมดอายุกี่โมง?</h2>
          <p className={styles.bodyText}>
            <strong>เวลา 2:59 น. ของเช้าวันถัดไป เว็บไซต์ทางการนับ 1 วันของพาสตั้งแต่ 3:00 ถึง 2:59 น.</strong> หากเริ่มใช้ระหว่างเที่ยงคืนถึง 2:59 น. พาสจะหมดอายุเวลา 3:00 น. จึงควรกด &ldquo;Start Using&rdquo; หลัง 3:00 น. ในวันที่เที่ยว และไม่ควรเริ่มใช้ตอนกลับที่พักดึก ตารางด้านล่างสรุปเงื่อนไขอื่นที่ควรรู้ก่อนซื้อ
          </p>
          <Table head={["ก่อนซื้อ", "เงื่อนไขทางการ (พาสปี 2026)"]} rows={beforeBuyRows.map((r) => [r.item, r.rule])} />
          <SourceNote>
            ตรวจสอบล่าสุด: {CHECKED_ISO} ข้อมูลจาก{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>{" "}
            และ{" "}
            <a href="https://osaka-amazing-pass.com/en/howto_about_1day.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/howto_about_1day.html
            </a>
          </SourceNote>
          <PassCta />
          <p className={styles.bodyText}>
            การเริ่มใช้ช้าก็ทำให้ไม่คุ้มค่าเช่นกัน เรือ Gozabune รอบสุดท้าย 16:30 น. สวนนิชิโนมารุปิด 16:30 น. ในเดือนพฤศจิกายนถึงกุมภาพันธ์ (17:00 น. ตั้งแต่มีนาคม) และ Umeda Sky Building เข้าฟรีเฉพาะก่อน 15:00 น. หากเปิดใช้งานพาสตอนเที่ยง จะพลาดสถานที่ที่ทำให้ใช้พาสได้คุ้มค่า ส่วนสถานที่ที่เที่ยวได้ในช่วงค่ำ ได้แก่{" "}
            <Link href="/th/guides/attractions/dotonbori-river-cruise" style={LINK}>Tombori River Cruise จากท่าทาซาเอมงบาชิ</Link>{" "}
            ถึง 21:00 น. สึเท็นคาคุถึง 21:45 น. และชิงช้าสวรรค์ HEP FIVE ถึง 22:45 น. ควรจัดไว้ช่วงท้ายของแผนเที่ยว เวลาจากรายชื่อสถานที่ทางการและเว็บไซต์ของแต่ละสถานที่ เมื่อ {CHECKED}{" "}
            <Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={LINK}>แผนเที่ยวโอซาก้า 2 วัน (ภาษาอังกฤษ)</Link>{" "}
            จัดลำดับจุดเที่ยวตามนี้
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ขั้นตอนการซื้อและใช้งานพาส</span>
          <h2 className={styles.sectionTitle}>ซื้อ Osaka Amazing Pass ได้ที่ไหน?</h2>
          <p className={styles.bodyText}>
            ซื้อออนไลน์เท่านั้นด้วยบัตรเครดิต ผ่านร้านค้าทางการ SURUTTO QRtto หรือ Klook หน้าคำถามที่พบบ่อยทางการ (ตรวจสอบเมื่อ {CHECKED}) ระบุว่าซื้อที่ช่องขายตั๋วไม่ได้ และพาสเป็นตั๋วอิเล็กทรอนิกส์ที่ใช้งานผ่านโทรศัพท์มือถือ จึงควรซื้อก่อนวันเที่ยว และเริ่มใช้ในเช้าวันที่จะใช้
          </p>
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
          <SourceNote>เงื่อนไขการซื้อและการใช้จากเว็บไซต์ทางการและหน้าคำถามที่พบบ่อย อ่านเมื่อ {CHECKED} ราคาบน Klook เปลี่ยนตามวันที่ จึงควรดูหน้าสินค้าสำหรับวันเดินทางของคุณ</SourceNote>
          <PassCta />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ไม่อยู่ในพาส</span>
          <h2 className={styles.sectionTitle}>มีสถานที่ท่องเที่ยวใดบ้างที่ไม่รวมอยู่ในพาส?</h2>
          <p className={styles.bodyText}>
            Universal Studios Japan และพิพิธภัณฑ์สัตว์น้ำไคยูคัง โอซาก้า เป็นสถานที่ท่องเที่ยวหลักสองแห่งที่ไม่รวมอยู่ในพาส ควรซื้อตั๋วแยกและจัดไว้ในแผนเที่ยววันอื่น ไคยูคังจำหน่ายบัตรเข้าชมแยก โดยราคาขึ้นอยู่กับวันที่เข้าชม ส่วนชิงช้าสวรรค์ยักษ์เท็มโปซันที่อยู่ข้างกัน และเรือ Captain Line ที่เชื่อมฝั่งไคยูคังกับฝั่ง USJ อยู่ในพาส
          </p>
          <p className={styles.bodyText}>
            สถานที่บางแห่งในรายชื่อปิดให้บริการหรือเปิดเฉพาะบางฤดูกาล เมื่อ {CHECKED} รายชื่อทางการแสดงว่า Osaka Museum of Housing and Living ปิดตั้งแต่ 1 กันยายน 2026 ถึง 5 มกราคม 2027 ใช้พาสเข้าชมพิพิธภัณฑ์ศิลปะแห่งชาติ โอซาก้า ไม่ได้ตั้งแต่ 4 พฤศจิกายน 2026 ถึง 31 มีนาคม 2027 OSAKA WHEEL (เฉพาะแบบอิตามิ) ปิดให้บริการเพื่อซ่อมบำรุง โดยยังไม่มีกำหนดเปิดอีกครั้ง และ Okawa River Sakura Cruise ให้บริการเฉพาะ 24 มีนาคมถึง 12 เมษายน นิทรรศการพิเศษ รถด่วนพิเศษแบบระบุที่นั่ง รถบัสลีมูซีนสนามบิน และการเดินทางนอกเขตที่พาสใช้ได้ ต้องชำระค่าโดยสารเพิ่มเองทั้งหมด
          </p>
          <p className={styles.bodyText}>
            สำหรับสวนสนุก ดู{" "}
            <Link href="/th/guides/attractions/usj-tickets-express-pass" style={LINK}>บัตร USJ และ USJ Express Pass มีกี่ประเภท ราคาเท่าไร</Link>{" "}
            สำหรับพิพิธภัณฑ์สัตว์น้ำ ดู{" "}
            <Link href="/th/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={LINK}>คู่มือตั๋วไคยูคัง</Link>{" "}
            ส่วน{" "}
            <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={LINK}>คู่มือเที่ยวโอซาก้า (ภาษาอังกฤษ)</Link>{" "}
            แบ่งทริปเป็นวันที่ใช้พาสกับวันเที่ยว USJ หรือไคยูคัง และดูสถานที่ท่องเที่ยวในเมืองอื่น ๆ ได้ที่{" "}
            <Link href="/guides/attractions" hrefLang="en" style={LINK}>หน้ารวมสถานที่ท่องเที่ยวในญี่ปุ่น (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อยเกี่ยวกับ Osaka Amazing Pass" />

        <KlookTourPicks
          heading="ทริปไปเช้าเย็นกลับโดยไม่ต้องเปลี่ยนที่พัก"
          intro="โอซาก้าเป็นเมืองที่มีค่าที่พักถูกที่สุดในภูมิภาคคันไซ จึงเหมาะเป็นจุดออกเดินทางไปเที่ยวเกียวโตและนารา ตรวจสอบราคาล่าสุดสำหรับวันเดินทางของคุณได้ที่หน้ารายละเอียด"
          tours={dayOutPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/osaka-3-day-itinerary", title: "แผนเที่ยวโอซาก้า 3 วัน (2026): โปรแกรมแต่ละวันและสิ่งที่ควรจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "แผนเที่ยวโอซาก้า 2 วัน (2026): โปรแกรมแต่ละวันและสิ่งที่ควรจอง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/dotonbori-river-cruise", title: "ล่องเรือโดทงโบริ ¥2,000 20 นาที" },
            { href: "/th/guides/attractions/osaka-castle-tickets", title: "ตั๋วปราสาทโอซาก้า 2026: ราคาและเวลาเปิดทำการ" },
            { href: "/th/guides/attractions/umeda-sky-building-tickets", title: "ตั๋ว Umeda Sky Building 2026: ราคา" },
            { href: "/th/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "ตั๋วพิพิธภัณฑ์สัตว์น้ำไคยูคัง 2026: ราคา" },
            { href: "/th/guides/attractions/usj-tickets-express-pass", title: "บัตร USJ Express Pass 2026｜มีกี่แบบ ราคา" },
            { href: "/th/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA กับ Rapi:t 2026: รถไฟจากสนามบินคันไซไปเกียวโต นัมบะ ราคาและเวลา" },
            { href: "/th/guides/transport/osaka-metro-pass", title: "Enjoy Eco Card 2026: ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ¥820 คุ้มไหม" },
            { href: "/guides/attractions/things-to-do-osaka", title: "เที่ยวโอซาก้า (2026): ที่ไหนใช้พาสคุ้ม ที่ไหนไม่คุ้ม (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/nara-day-trip", title: "ทริปนารา 1 วัน (2026): จากโอซาก้าหรือเกียวโต และค่าเข้าวัดโทไดจิ (ภาษาอังกฤษ)" },
            { href: "/guides/transport/osaka-transportation", title: "การเดินทางในโอซาก้า (2026): รถไฟใต้ดิน บัตร IC และพาส (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>วางแผนเที่ยวโอซาก้าด้วย Osaka Amazing Pass</h2>
            <p className={styles.ctaBannerDesc}>
              Osaka Amazing Pass ใช้กับรถไฟในเมืองและค่าเข้าสถานที่ประมาณ 40 แห่ง แต่พาสไม่รวมพิพิธภัณฑ์สัตว์น้ำไคยูคัง จึงต้องจองตั๋วแยกต่างหาก
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={OSAKA_AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู Osaka Amazing Pass →
              </KlookLink>
              <KlookLink href={KAIYUKAN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋วไคยูคัง →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
