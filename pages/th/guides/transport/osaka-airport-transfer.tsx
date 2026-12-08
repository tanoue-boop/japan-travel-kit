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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  jrHarukaUrl,
  kansaiAirportLimousineBus,
  klookEsim,
  luggageDeliveryCards,
  nankaiRapitUrl,
  osakaAirportArrivalPrep,
  osakaAirportStayAreas,
  osakaStayAreas,
} from "../../../../lib/klook-links";
import { pocketWifi } from "../../../../lib/pocket-wifi";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";

// Thai edition of /guides/transport/osaka-airport-transfer, as of 2026-12-08 (task
// jtk-20261207-TR02). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every fare, time, date and source is the English page's (westjr.co.jp, nankai.co.jp,
// kansai-airport.or.jp, kate.co.jp, okkbus.co.jp, greentomato-j.com as carried); nothing added and
// no first-hand claims.
// Title term: สนามบินคันไซ ไปโอซาก้า — the phrase Thai guides use for this trip (gltjp.com/th
// "คู่มือการเดินทางจากสนามบินนานาชาติคันไซสู่โอซาก้า", enjoy-osaka-kyoto-kobe.com/th airport-bus,
// fun-japan.jp/th 13484, kintetsu.co.jp/foreign/thai), with the trains kept in Latin as Haruka and
// Rapi:t, which is how Thai results write them.
// Klook ad id: the spare list in data/klook-adids.json was empty on 8 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/osaka-airport-transfer";
const TITLE = "สนามบินคันไซ ไปโอซาก้า 2026: Rapi:t ไปนัมบะ Haruka และรถบัสลีมูซีน";
const H1 = "สนามบินคันไซ ไปโอซาก้า 2026: นัมบะ อุเมดะ และสนามบินอิตามิเข้าเมือง";
const DESC =
  "สนามบินคันไซ ไปโอซาก้า: นัมบะด้วย Rapi:t ¥1,410 ใน 34 นาที อุเมดะด้วย JR ¥1,210 หรือ Haruka ¥1,900 รถบัส ¥1,400 สนามบินอิตามิ ¥650 และการเดินทางตอนดึก";

const CHECKED = dateLabel("2026-11-23", LOCALE);
const TAXI_CHECKED = dateLabel("2026-11-06", LOCALE);
const RECHECKED = dateLabel("2026-12-03", LOCALE);

const OFFICIAL_SOURCES = [
  { name: "JR West, HARUKA One-way Ticket", url: "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/" },
  { name: "Nankai, Rapi:t Digital Ticket", url: "https://www.nankai.co.jp/en_railway/ticket/rapit" },
  { name: "สนามบินคันไซ ข้อมูลรถไฟ", url: "https://www.kansai-airport.or.jp/en/access/from-airport/train" },
  { name: "Kansai Airport Transportation ค่าโดยสารรถบัส", url: "https://www.kate.co.jp/en/timetable/" },
  { name: "Osaka Airport Transport รถบัสสนามบินอิตามิ", url: "https://www.okkbus.co.jp/en/timetable/U/" },
  { name: "Kansai Airport Transportation รถบัสไป USJ", url: "https://www.kate.co.jp/en/timetable/detail/NU" },
  { name: "Green Tomato รถรับส่งแบบรวมจากสนามบินคันไซ", url: "https://www.greentomato-j.com/eng/shuttle/kix.php" },
];

const SHARED_URL = klookFor("https://www.klook.com/en-US/activity/136895-shared-transfer-kansai-airport-to-osaka/", LOCALE);
const PRIVATE_URL = klookFor("https://www.klook.com/en-US/activity/15418-private-kansai-international-airport-transfers-osaka/", LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NAMBA_HOTELS_URL = klookFor(osakaStayAreas[1].url, LOCALE);
const UMEDA_HOTELS_URL = klookFor(osakaAirportStayAreas[2].url, LOCALE);
const LIMO_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1265375&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F18203-kansai-airport-one-way-transfer-osaka%2F",
  LOCALE,
);
const LIMO_NEXT_URL = klookFor(kansaiAirportLimousineBus.url, LOCALE);
const JR_PASS_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F",
  LOCALE,
);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const note = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>{label}</a>
);

/** ตารางคำตอบ: แต่ละเส้นทาง วิธีที่ถูกที่สุดและเร็วที่สุด แถวแรกคือคำแนะนำ */
const answerRows = [
  { route: "คำแนะนำ", cheapest: "นัมบะ: รถบัส ¥1,400 / อุเมดะ: JR Rapid ¥1,210 / USJ: รถบัส ¥1,800 / อิตามิ: รถบัส ¥650", fastest: "นัมบะ: Rapi:t / อุเมดะ ชินโอซาก้า เกียวโต: Haruka", luggage: "รถบัสลีมูซีน รถรับส่งแบบรวม (เครื่องลงถึง 20:30) หรือรถส่วนตัวหลังเที่ยงคืน" },
  { route: "สนามบินคันไซ → นัมบะ", cheapest: "รถบัสลีมูซีนไป OCAT ¥1,400 ประมาณ 50 นาที", fastest: "รถไฟ Rapi:t ของ Nankai ¥1,410 เร็วสุด 34 นาที", luggage: "รถบัสลีมูซีนไป OCAT" },
  { route: "สนามบินคันไซ → อุเมดะ (สถานีโอซาก้า)", cheapest: "JR Kansai Airport Rapid ¥1,210 ประมาณ 65–70 นาที", fastest: "JR Haruka ¥1,900 ประมาณ 45–50 นาที", luggage: "รถบัสลีมูซีน ¥1,800 ประมาณ 60 นาที" },
  { route: "สนามบินคันไซ → ชินโอซาก้า", cheapest: "JR Haruka ¥1,900 ประมาณ 50 นาที", fastest: "JR Haruka ¥1,900 ประมาณ 50 นาที", luggage: "JR Haruka (ตรง ไม่ต้องเปลี่ยนขบวน)" },
  { route: "สนามบินคันไซ → ยูนิเวอร์แซล สตูดิโอ เจแปน", cheapest: "รถบัสลีมูซีน ¥1,800 ประมาณ 1 ชั่วโมง 10 นาที (เที่ยวสุดท้าย 17:10)", fastest: "รถบัสลีมูซีน ¥1,800 ตรงถึงสวนสนุก", luggage: "รถบัสลีมูซีน (จอดที่โรงแรมย่าน Universal CityWalk)" },
  { route: "สนามบินคันไซ → เกียวโต", cheapest: "JR Haruka ¥2,700 ประมาณ 75 นาที", fastest: "JR Haruka ¥2,700 ประมาณ 75 นาที", luggage: "รถบัสลีมูซีน ¥2,800 ประมาณ 1 ชั่วโมง 25–30 นาที" },
  { route: "สนามบินอิตามิ → อุเมดะ", cheapest: "รถบัสลีมูซีน ¥650 ประมาณ 25–30 นาที", fastest: "รถบัสลีมูซีน ¥650 ประมาณ 25–30 นาที", luggage: "รถบัสลีมูซีน" },
  { route: "สนามบินอิตามิ → นัมบะ", cheapest: "รถบัสลีมูซีน ¥650 ประมาณ 30 นาที", fastest: "รถบัสลีมูซีน ¥650 ประมาณ 30 นาที", luggage: "รถบัสลีมูซีน" },
  { route: "สนามบินคันไซ → สนามบินอิตามิ", cheapest: "รถบัสลีมูซีนสายตรง ¥2,200 ประมาณ 70–75 นาที", fastest: "รถบัสลีมูซีนสายตรง ¥2,200 ประมาณ 70–75 นาที", luggage: "รถบัสลีมูซีนสายตรง" },
];

const modeRows = [
  { mode: "คำแนะนำ", best: "รถไฟสำหรับนัมบะ อุเมดะ และเกียวโต รถบัสเมื่อกระเป๋าหนักหรือไปสนามบินอิตามิ รถรับส่งแบบรวมถึงหน้าโรงแรมเมื่อเครื่องลงภายใน 20:30 รถส่วนตัวสำหรับกลุ่มหรือหลังเที่ยงคืน", price: "—", note: "สถานีใกล้โรงแรมสำคัญกว่าค่าโดยสาร" },
  { mode: "รถไฟ (Rapi:t, Haruka, JR Rapid)", best: "ความเร็วและเวลาเดินทางที่แน่นอน", price: "เที่ยวเดียว ¥1,210–¥2,700", note: "ไม่มีรถติด Rapi:t และ Haruka ต้องมีตั๋วที่นั่ง ส่วน JR Rapid และ Nankai Airport Express ไม่ต้อง" },
  { mode: "รถบัสลีมูซีน", best: "กระเป๋าเดินทางใบใหญ่ โรงแรมใกล้จุดจอดรถบัส", price: "เที่ยวเดียว ¥1,400–¥2,800", note: "กระเป๋าเก็บใต้ท้องรถ ผู้โดยสารทุกคนได้นั่ง รถเที่ยวที่ออกจากสนามบินไม่รับจอง และอาจใช้เวลานานขึ้นเมื่อรถติด" },
  { mode: "รถรับส่งแบบรวม (ถึงหน้าโรงแรม)", best: "นักเดินทาง 1–2 คนที่มีกระเป๋า เครื่องลง 5:00–20:30", price: "คนละ ¥8,800 (Green Tomato)", note: "รถตู้แบบรวมจากทางออกผู้โดยสารขาเข้าไปยังโรงแรมในโอซาก้า กระเป๋าคนละ 2 ใบ ต้องจองล่วงหน้าอย่างน้อย 2 วัน Klook ก็มีรถรับส่งแบบรวมจากสนามบินคันไซเช่นกัน" },
  { mode: "รถส่วนตัว (Klook)", best: "ครอบครัว กลุ่ม ถึงหน้าโรงแรม ทุกเวลา", price: "ราคาต่อคันบน Klook", note: "Klook ระบุว่ารถส่วนตัวจากสนามบินคันไซให้บริการ 24 ชั่วโมง ควรจองก่อนเดินทาง และเทียบราคาต่อคันกับค่าโดยสารต่อคน" },
  { mode: "แท็กซี่มิเตอร์", best: "หลังรถไฟและรถบัสเที่ยวสุดท้าย", price: `ประมาณ ¥24,400 รวมค่าทางด่วนถึงเขตคิตะ (${TAXI_CHECKED})`, note: "หน้าค่าโดยสารของสนามบินคันไซระบุว่าบวกเพิ่ม 20% ระหว่าง 22:00 ถึง 5:00" },
];

const kixOptions = [
  { option: "รถไฟ Rapi:t ของ Nankai ไปนัมบะ", time: "34–38 นาที", price: "Digital Ticket ¥1,410", bestFor: "นัมบะ โดทงโบริ" },
  { option: "Nankai Airport Express ไปนัมบะ", time: "ประมาณ 43–44 นาที", price: "ค่าโดยสารปกติเท่านั้น", bestFor: "นัมบะโดยไม่ต้องซื้อตั๋วที่นั่ง" },
  { option: "JR Haruka ไปเทนโนจิ", time: "ประมาณ 30 นาที", price: "ราคาลด ¥1,600", bestFor: "เทนโนจิ อาเบโนะ" },
  { option: "JR Haruka ไปสถานีโอซาก้า", time: "ประมาณ 45–50 นาที", price: "ราคาลด ¥1,900", bestFor: "อุเมดะ" },
  { option: "JR Kansai Airport Rapid ไปสถานีโอซาก้า", time: "ประมาณ 65–70 นาที", price: "¥1,210", bestFor: "อุเมดะแบบประหยัด ใช้ ICOCA" },
  { option: "JR Haruka ไปชินโอซาก้า", time: "ประมาณ 50 นาที", price: "ราคาลด ¥1,900", bestFor: "ต่อชินคันเซ็น" },
  { option: "รถบัสลีมูซีนไปนัมบะ (OCAT)", time: "ประมาณ 50 นาที", price: "¥1,400", bestFor: "กระเป๋าหนัก นัมบะ" },
  { option: "รถบัสลีมูซีนไปสถานีโอซาก้า", time: "ประมาณ 60 นาที", price: "¥1,800", bestFor: "กระเป๋าหนัก อุเมดะ" },
  { option: "รถบัสลีมูซีนไปอุเอฮงมาจิ", time: "ประมาณ 55 นาที", price: "¥1,800", bestFor: "อุเอฮงมาจิ ชินไซบาชิ" },
  { option: "รถส่วนตัว (Klook)", time: "ถึงหน้าโรงแรม", price: "ราคาต่อคัน ดูบน Klook", bestFor: "ครอบครัว กลุ่ม" },
  { option: "แท็กซี่มิเตอร์ไปเขตคิตะ โอซาก้า", time: "ประมาณ 50 นาที", price: "ประมาณ ¥24,400 รวมค่าทางด่วน", bestFor: "กลุ่ม ถึงหน้าโรงแรม" },
];

const fareRows = [
  { route: "สนามบินคันไซ → นัมบะ", service: "Rapi:t Digital Ticket, Regular Seat", adult: "¥1,410", child: "¥710", source: "Nankai" },
  { route: "สนามบินคันไซ → นัมบะ", service: "Rapi:t Digital Ticket, Super Seat", adult: "¥1,590", child: "¥910", source: "Nankai" },
  { route: "สนามบินคันไซ → สถานีโอซาก้า", service: "JR Kansai Airport Rapid ตั๋วธรรมดาหรือ ICOCA", adult: "¥1,210", child: "—", source: "สนามบินคันไซ" },
  { route: "สนามบินคันไซ → เทนโนจิ", service: "HARUKA One-way Ticket", adult: "¥1,600", child: "¥800", source: "JR West" },
  { route: "สนามบินคันไซ → โอซาก้า ชินโอซาก้า", service: "HARUKA One-way Ticket", adult: "¥1,900", child: "¥950", source: "JR West" },
  { route: "สนามบินคันไซ → เกียวโต", service: "HARUKA One-way Ticket", adult: "¥2,700", child: "¥1,350", source: "JR West" },
];

const itamiBusRows = [
  { item: "ค่าโดยสารเที่ยวเดียว", value: "ผู้ใหญ่ ¥2,200 เด็ก ¥1,100" },
  { item: "ไปกลับ", value: "ผู้ใหญ่ ¥4,000 ใช้ได้ 14 วัน" },
  { item: "เวลาเดินทาง", value: "ประมาณ 1 ชั่วโมง 10 นาทีถึง 1 ชั่วโมง 15 นาที จากสนามบินอิตามิถึงอาคารผู้โดยสาร 1" },
  { item: "ออกจากอาคารผู้โดยสาร 1 สนามบินคันไซ", value: "วันละ 8 เที่ยว: 7:30, 8:50, 10:00, 11:00, 12:00, 14:50, 17:50, 19:10" },
  { item: "ออกจากสนามบินโอซาก้า (อิตามิ)", value: "วันละ 9 เที่ยว: 7:00, 8:10, 10:40, 11:40, 12:40, 14:40, 15:40, 17:40, 20:20" },
  { item: "การจอง", value: "ไม่รับจอง มาก่อนได้ก่อน" },
  { item: "จุดขึ้นรถที่สนามบินอิตามิ", value: "ออกจากจุดขึ้นรถบัสหมายเลข 5" },
];

const itmOptions = [
  { option: "รถบัสลีมูซีนไปอุเมดะ", time: "ประมาณ 25–30 นาที", price: "¥650", bestFor: "โรงแรมย่านอุเมดะ สถานีโอซาก้า" },
  { option: "รถบัสลีมูซีนไปนัมบะ", time: "ประมาณ 30 นาที", price: "¥650", bestFor: "นัมบะ โดทงโบริ (จุดขึ้นรถหมายเลข 10)" },
  { option: "รถบัสลีมูซีนไปชินโอซาก้า", time: "ประมาณ 25 นาที", price: "¥510", bestFor: "ต่อชินคันเซ็น" },
  { option: "โมโนเรลไปโฮตารุงาอิเกะ แล้วต่อรถไฟ Hankyu", time: "โมโนเรลประมาณ 3 นาที", price: "โมโนเรล ¥200 ค่าโดยสาร Hankyu แยก", bestFor: "ไปอุเมดะด้วยรถไฟตลอดทาง" },
];

const kyotoRows = [
  { option: "JR Haruka", time: "ประมาณ 75 นาที", price: "เที่ยวเดียวราคาลด ¥2,700", note: "ตรงถึงสถานีเกียวโต" },
  { option: "รถบัสลีมูซีน", time: "ประมาณ 1 ชั่วโมง 25 นาทีถึง 1 ชั่วโมง 30 นาที", price: "¥2,800", note: "ถึงสถานีเกียวโต ทางออกฮาจิโจ" },
];

const lateRows = [
  { option: "JR Haruka", last: "ประมาณ 22:16 จากสนามบินคันไซ", note: "ถึงสถานีโอซาก้าประมาณ 23:03" },
  { option: "รถบัสลีมูซีนไปนัมบะ (OCAT)", last: "ประมาณ 21:25 อาคารผู้โดยสาร 1", note: "¥1,400" },
  { option: "รถบัสลีมูซีนไปเกียวโต", last: "ประมาณ 23:20 อาคารผู้โดยสาร 1", note: "¥2,800" },
  { option: "รถบัสลีมูซีนไปสถานีโอซาก้า", last: "23:45 อาคารผู้โดยสาร 1", note: "¥1,800 เป็นเที่ยวสุดท้ายที่ใช้ค่าโดยสารปกติ" },
  { option: "รถบัสกลางดึกไปสถานีโอซาก้า", last: "0:15 อาคารผู้โดยสาร 1", note: "ถึงสถานีโอซาก้าประมาณ 1:13 ผู้ใหญ่ ¥2,700 เด็ก ¥1,350 (ตรวจสอบเมื่อ 23 พ.ย.) ไม่รับเงินสด และหากเต็มจะไม่มีรถเสริม" },
  { option: "รถส่วนตัว (Klook)", last: "ทุกเวลา ต้องจองล่วงหน้า", note: "Klook ระบุว่ารถส่วนตัวจากสนามบินคันไซให้บริการ 24 ชั่วโมง ราคาต่อคัน จองก่อนเดินทาง" },
  { option: "รถบัสกลางดึกไป Nankai นัมบะ", last: "งดเดินรถ", note: "Kansai Airport Transportation ระบุว่าเส้นทางนี้ไม่ได้ให้บริการ" },
  { option: "แท็กซี่", last: "ตลอดคืน", note: "หน้าค่าโดยสารของสนามบินคันไซระบุว่าบวกเพิ่ม 20% ระหว่าง 22:00 ถึง 5:00" },
];

const harukaVsRapitRows = [
  { feature: "ผู้ให้บริการ", haruka: "JR West", rapit: "Nankai (รถไฟเอกชน)" },
  { feature: "ค่าโดยสารเที่ยวเดียว", haruka: "โอซาก้าหรือชินโอซาก้า ¥1,900 เกียวโต ¥2,700 (ราคาลด)", rapit: "¥1,410 (Digital Ticket)" },
  { feature: "เวลาเดินทาง", haruka: "เทนโนจิ 30 โอซาก้า 45–50 ชินโอซาก้า 50 เกียวโต 75 นาที", rapit: "ถึงนัมบะเร็วสุด 34 นาที" },
  { feature: "ใช้ JR Pass ได้", haruka: "ได้", rapit: "ไม่ได้" },
  { feature: "JR Kansai Area Pass", haruka: "ใช้กับที่นั่งแบบไม่ระบุที่นั่งได้", rapit: "ไม่ได้" },
  { feature: "ไปตรงถึง", haruka: "เทนโนจิ โอซาก้า ชินโอซาก้า เกียวโต", rapit: "นัมบะ" },
  { feature: "ตั๋วราคาลด", haruka: "HARUKA One-way Ticket", rapit: "Rapi:t Digital Ticket" },
];

const destinationRows = [
  { dest: "นัมบะ (โดทงโบริ ชินไซบาชิ)", pick: "รถไฟ Rapi:t ของ Nankai", note: "ตรงถึงเร็วสุด 34 นาที ไม่ต้องเปลี่ยนขบวน" },
  { dest: "อุเมดะ / สถานีโอซาก้า", pick: "Haruka", note: "ตรงถึงประมาณ 45 นาที รถบัสลีมูซีนใช้เวลาประมาณ 60 นาที" },
  { dest: "เทนโนจิ", pick: "Haruka", note: "JR Haruka ตรงถึงประมาณ 30 นาที" },
  { dest: "ชินโอซาก้า", pick: "Haruka", note: "ตรงถึงประมาณ 50 นาที เหมาะสำหรับต่อชินคันเซ็น" },
  { dest: "อุเอฮงมาจิ", pick: "รถบัสลีมูซีน", note: "ประมาณ 55 นาที ไม่ต้องเปลี่ยนรถไฟ ¥1,800" },
  { dest: "เกียวโต", pick: "Haruka", note: "ตรงถึงประมาณ 75 นาที ไม่ต้องเปลี่ยนขบวน (เที่ยวเดียวราคาลด ¥2,700 หรือใช้ JR Pass)" },
];

const harukaPoints = [
  {
    title: "ใช้ JR Pass ได้",
    desc: "Haruka เดินรถโดย JR West และใช้ Japan Rail Pass ได้ ผู้ถือพาสจองที่นั่งได้ที่สำนักงานจำหน่ายตั๋ว JR ที่สถานีคันไซแอร์พอร์ต ซึ่ง JR West ระบุว่าเปิด 5:30 ถึง 23:00",
  },
  {
    title: "ไปตรงถึงโอซาก้า เกียวโต และชินโอซาก้า",
    desc: "Haruka วิ่งตรงจากสนามบินคันไซไปเทนโนจิ (ประมาณ 30 นาที) สถานีโอซาก้า (ประมาณ 45–50 นาที) ชินโอซาก้า (ประมาณ 50 นาที) และเกียวโต (ประมาณ 75 นาที) หากเดินทางต่อไปเกียวโตหรือขึ้นชินคันเซ็นที่ชินโอซาก้า คุณนั่งที่เดิมได้ตลอดทาง",
  },
  {
    title: "ตั๋วเที่ยวเดียวราคาลดสำหรับนักท่องเที่ยวต่างชาติ",
    desc: "HARUKA One-way Ticket ของ JR West สำหรับผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะผู้พำนักระยะสั้น (Temporary Visitor) JR West ระบุว่าซื้อในญี่ปุ่นไม่ได้ จึงควรเตรียมไว้ก่อนเดินทาง บัตร ICOCA ต้องซื้อแยกจากเครื่องขายตั๋วที่สถานี",
  },
  {
    title: "ช่วงกลางวันมีทุก 30 ถึง 40 นาที",
    desc: "สนามบินคันไซระบุว่ามีรถไฟ 1 ขบวนทุก 30 ถึง 40 นาทีระหว่าง 9:00 ถึง 20:00 และชั่วโมงละ 1 ขบวนนอกช่วงนั้น ขบวนแรกออกประมาณ 6:31 ในวันธรรมดา และ 6:40 ในวันหยุดสุดสัปดาห์และวันหยุดนักขัตฤกษ์ ขบวนสุดท้ายประมาณ 22:16",
  },
];

const rapiTPoints = [
  {
    title: "ไปนัมบะได้เร็วที่สุด",
    desc: "Nankai ระบุว่าใช้เวลาเร็วสุด 34 นาทีระหว่างสนามบินคันไซกับนัมบะ นัมบะเป็นสถานีสำหรับโดทงโบริและชินไซบาชิ และเป็นหนึ่งในสองย่านศูนย์กลางของโอซาก้าคู่กับอุเมดะ",
  },
  {
    title: "ใช้ JR Pass ไม่ได้",
    desc: "Rapi:t วิ่งบนรถไฟเอกชน Nankai ไม่ใช่ JR จึงใช้ JR Pass ไม่ได้ Nankai ขาย Rapi:t Digital Ticket ที่รวมค่าโดยสารและตั๋วด่วนพิเศษ ใช้ได้เฉพาะวันที่เลือก และขอคืนเงินในแอปได้จนถึง 5 นาทีก่อนรถออกหากยังไม่ได้ใช้",
  },
  {
    title: "ที่นั่ง 2 ระดับ เวลาเดินทางเท่ากัน",
    desc: "ผู้โดยสาร Rapi:t ทุกคนต้องมีตั๋วด่วนพิเศษเพิ่มจากค่าโดยสาร ผู้ใหญ่ ¥700 สำหรับ Regular Seat หรือ ¥910 สำหรับ Super Seat บวกเพิ่ม ¥300 หากซื้อบนรถไฟ หรือถูกลง ¥150 ผ่านบริการแบบไม่ใช้ตั๋วของ Nankai ทั้งสองระดับอยู่บนขบวนเดียวกัน Super Seat จึงได้พื้นที่มากขึ้น ไม่ได้ถึงเร็วขึ้น",
  },
];

const tips = [
  {
    title: "สนามบินคันไซอยู่บนเกาะเทียม ควรเผื่อเวลา",
    desc: "สนามบินนานาชาติคันไซสร้างบนเกาะถมทะเลนอกชายฝั่งโอซาก้า ทั้งถนนและรถไฟต้องข้ามสะพานเดียวกัน เมื่อเดินทางกลับไปขึ้นเครื่องควรเผื่อเวลาไว้",
  },
  {
    title: "ตรวจสอบว่าเครื่องลงที่อาคารผู้โดยสารใด",
    desc: "รถบัสลีมูซีนจอดที่อาคารผู้โดยสาร 2 ก่อน แล้วจึงจอดที่อาคารผู้โดยสาร 1 ประมาณ 15 นาทีต่อมา เวลาในคู่มือนี้เป็นเวลาของอาคารผู้โดยสาร 1 หากเครื่องลงที่อาคารผู้โดยสาร 2 ต้องขึ้นรถเร็วกว่านั้น",
  },
  {
    title: "ซื้อ ICOCA ที่สถานี",
    desc: "ICOCA คือบัตร IC ของภูมิภาคคันไซ JR West ระบุว่าขายที่เครื่องขายตั๋วในสถานีคันไซแอร์พอร์ต และซื้อด้วยบัตรเครดิตไม่ได้ จึงควรมีเงินสดติดตัวไว้",
  },
  {
    title: "ผู้ถือ JR Pass ให้นั่ง Haruka",
    desc: "หากมี JR Pass และจะไปโอซาก้า เกียวโต หรือชินโอซาก้า ใช้พาสกับ Haruka ได้ จองที่นั่งที่สำนักงาน JR ในสถานีเมื่อเดินทางถึง เพราะผู้ถือพาสต้องจ่ายค่าตั๋ว Rapi:t แยก",
  },
  {
    title: "สนามบินอิตามิใกล้ตัวเมืองกว่าสนามบินคันไซมาก",
    desc: "สนามบินอิตามิ (ITM) รับเฉพาะเที่ยวบินภายในประเทศ และอยู่ทางเหนือของใจกลางโอซาก้า รถบัสลีมูซีนไปอุเมดะใช้เวลาประมาณ 25 ถึง 30 นาที การเดินทางเข้าเมืองหลังเที่ยวบินภายในประเทศจึงใช้เวลาไม่นาน",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "เดินทางจากสนามบินคันไซไปตัวเมืองโอซาก้าอย่างไร",
    a: "ไปนัมบะ รถไฟ Rapi:t ของ Nankai ใช้เวลาเร็วสุด 34 นาที ¥1,410 ด้วย Rapi:t Digital Ticket หรือรถบัสลีมูซีนไป OCAT ประมาณ 50 นาที ¥1,400 ไปอุเมดะ (สถานีโอซาก้า) JR Kansai Airport Rapid ¥1,210 ประมาณ 65 ถึง 70 นาที และ JR Haruka ¥1,900 ประมาณ 45 ถึง 50 นาทีด้วย HARUKA One-way Ticket ไปยูนิเวอร์แซล สตูดิโอ เจแปน รถบัสลีมูซีนสายตรง ¥1,800 ประมาณ 1 ชั่วโมง 10 นาที",
  },
  {
    q: "เดินทางจากสนามบินอิตามิไปโอซาก้าอย่างไร",
    a: "นั่งรถบัสลีมูซีน ไปอุเมดะ ¥650 ประมาณ 25 ถึง 30 นาที (จุดขึ้นรถหมายเลข 9) ไปนัมบะ ¥650 ประมาณ 30 นาที (จุดขึ้นรถหมายเลข 10) หรือไปชินโอซาก้า ¥510 ประมาณ 25 นาที สนามบินอิตามิรับเฉพาะเที่ยวบินภายในประเทศ",
  },
  {
    q: "มีรถเดินทางระหว่างสนามบินคันไซกับสนามบินอิตามิไหม",
    a: "มี เป็นรถบัสลีมูซีนสายตรง ใช้เวลาประมาณ 1 ชั่วโมง 10 ถึง 15 นาที ผู้ใหญ่ ¥2,200 (ไปกลับภายใน 14 วัน ¥4,000) ออกจากอาคารผู้โดยสาร 1 สนามบินคันไซวันละ 8 เที่ยว และจากสนามบินอิตามิวันละ 9 เที่ยว ไม่รับจอง จึงควรตรวจเวลาให้ตรงกับเที่ยวบิน",
  },
  {
    q: "ถ้าเครื่องลงที่สนามบินคันไซหลังเที่ยงคืนต้องทำอย่างไร",
    a: "รถบัสกลางดึกไปสถานีโอซาก้าแบบไม่รับเงินสดออกจากอาคารผู้โดยสาร 1 เวลา 0:15 และถึงสถานีโอซาก้าประมาณ 1:13 Haruka ขบวนสุดท้ายออกประมาณ 22:16 และรถบัสค่าโดยสารปกติเที่ยวสุดท้ายไปสถานีโอซาก้าออก 23:45 หลัง 0:15 ให้ใช้รถส่วนตัวที่จองไว้ล่วงหน้า (Klook ระบุว่ารถส่วนตัวจากสนามบินคันไซให้บริการ 24 ชั่วโมง) หรือแท็กซี่ ซึ่งแพงขึ้น 20% ระหว่าง 22:00 ถึง 5:00 รถรับส่งแบบรวม เช่น Green Tomato รับเฉพาะเที่ยวบินที่ลงถึง 20:30",
  },
  {
    q: "จากสนามบินคันไซ รถไฟ รถบัส รถรับส่งแบบรวม หรือรถส่วนตัว แบบไหนดีที่สุด",
    a: "รถไฟดีที่สุดสำหรับนัมบะ (Rapi:t) อุเมดะ ชินโอซาก้า และเกียวโต (Haruka) ราคา ¥1,210 ถึง ¥2,700 และเวลาเดินทางแน่นอน รถบัสลีมูซีนดีที่สุดเมื่อมีกระเป๋าใบใหญ่ ไปนัมบะ ¥1,400 ไปสถานีโอซาก้าหรือ USJ ¥1,800 รถรับส่งแบบรวมถึงหน้าโรงแรมของ Green Tomato คนละ ¥8,800 สำหรับเครื่องลง 5:00–20:30 และรถส่วนตัวที่จองบน Klook คิดราคาต่อคัน จึงคุ้มค่าสำหรับครอบครัวหรือกลุ่ม",
  },
];

const ninjaWifi = pocketWifi("ninja-wifi");

const arrivalPrep = [
  withKlookLocale(osakaAirportArrivalPrep[0], LOCALE, {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "จุดขึ้นรถบัส การเปลี่ยนชานชาลา และแผนที่ไปโรงแรมอยู่ในโทรศัพท์ทั้งหมด ติดตั้งไว้ก่อนเดินทาง แล้วจะใช้อินเทอร์เน็ตมือถือได้ทันทีที่ผ่านศุลกากร",
  }),
  {
    label: "Pocket WiFi รับที่สนามบิน",
    why: "ทางเลือกแทน eSIM สำหรับกลุ่มหรือโทรศัพท์รุ่นเก่า รับและคืนที่เคาน์เตอร์ในสนามบิน เวลาเปิดเคาน์เตอร์จึงอาจไม่ตรงกับเที่ยวบินที่เช้ามากหรือดึกมาก",
    ctaLabel: "ดูการเช่า WiFi →",
    url: klookFor(ninjaWifi.affiliateUrl, LOCALE),
  },
  withKlookLocale(osakaAirportArrivalPrep[1], LOCALE, {
    label: "Osaka Amazing Pass",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "สำหรับเที่ยวในเมืองเมื่อถึงแล้ว ใช้กับ Osaka Metro รถบัสในเมือง และสถานที่ท่องเที่ยวกว่า 40 แห่งได้ แต่ใช้กับรถไฟสนามบินทั้งสองสายและยูนิเวอร์แซล สตูดิโอ เจแปนไม่ได้",
  }),
  withKlookLocale(osakaAirportArrivalPrep[2], LOCALE, {
    label: "JR Kansai Area Pass",
    ctaLabel: "ดู JR Kansai Area Pass →",
    why: "ควรเทียบราคาหากจะนั่ง JR ไปเกียวโต นาระ หรือฮิเมจิด้วย เพราะพาสของ JR West ใช้กับที่นั่งแบบไม่ระบุที่นั่งของ Haruka ได้",
  }),
  withKlookLocale(osakaAirportArrivalPrep[3], LOCALE, {
    label: "โรงแรมย่านอุเมดะ",
    ctaLabel: "ดูโรงแรมย่านอุเมดะบน Klook →",
    why: "Haruka จอดที่สถานีโอซาก้า ห้องพักย่านอุเมดะจึงนั่งรถไฟต่อเดียวจากสนามบินคันไซ และรถบัสลีมูซีนจากสนามบินอิตามิก็จอดในย่านเดียวกัน",
  }),
  withKlookLocale(osakaAirportArrivalPrep[4], LOCALE, {
    label: "โรงแรมย่านนัมบะ",
    ctaLabel: "ดูโรงแรมย่านนัมบะบน Klook →",
    why: "Rapi:t สิ้นสุดที่นี่ พักย่านนัมบะจึงไม่ต้องเปลี่ยนขบวนหลังบินมานาน",
  }),
  withKlookLocale(osakaAirportArrivalPrep[5], LOCALE, {
    label: "โรงแรมใกล้ยูนิเวอร์แซล สตูดิโอ เจแปน (ยูนิเวอร์แซล ซิตี้)",
    ctaLabel: "ดูโรงแรมย่านยูนิเวอร์แซล ซิตี้บน Klook →",
    why: "เหมาะหากสวนสนุกคือเป้าหมายของทริป ประตูสวนสนุกอยู่ห่างจากสถานียูนิเวอร์แซล ซิตี้ประมาณ 5 นาทีเดิน",
  }),
  withKlookLocale(osakaAirportArrivalPrep[6], LOCALE, {
    label: "ทัวร์อาหารโอซาก้า",
    ctaLabel: "ดูทัวร์อาหารโอซาก้า →",
    why: "แผนสำหรับเย็นวันแรกนอกถนนโดทงโบริสายหลัก โดยไม่ต้องวางเส้นทางเอง",
  }),
  withKlookLocale(osakaAirportArrivalPrep[7], LOCALE, {
    label: "ทัวร์เกียวโตและนาระ 1 วัน",
    ctaLabel: "ดูทัวร์ 1 วัน →",
    why: "ทัวร์มีไกด์ออกจากโอซาก้า รวมวัดคิโยมิสึ ศาลเจ้าฟูชิมิอินาริ และสวนนาระในการจองครั้งเดียว",
  }),
  withKlookLocale(luggageDeliveryCards.osakaAirportTransfer, LOCALE, {
    label: "ส่งกระเป๋าไปสนามบินคันไซ",
    ctaLabel: "ดูบริการส่งกระเป๋า →",
    why: "สำหรับเที่ยวบินขากลับ ฝากกระเป๋าที่โรงแรมในโอซาก้าหรือเกียวโตแล้วไปรับที่สนามบินคันไซ เช้าวันสุดท้ายจึงไม่ต้องลากกระเป๋าขึ้นรถไฟ ตรวจสอบในหน้าจองว่าโรงแรมของคุณอยู่ในพื้นที่ให้บริการและเวลาปิดรับฝาก",
  }),
];

const stayAreas = [
  withKlookLocale(osakaAirportStayAreas[0], LOCALE, {
    area: "นัมบะ",
    why: "รถไฟ Rapi:t ของ Nankai วิ่งจากสนามบินคันไซมาถึงที่นี่ในประมาณ 40 นาที โดยไม่ต้องเปลี่ยนขบวน",
  }),
  withKlookLocale(osakaAirportStayAreas[1], LOCALE, {
    area: "เทนโนจิ",
    why: "จุดจอดแรกในเมืองของ JR Haruka ห่างจากสนามบินคันไซ 30 นาที และใช้ JR Pass ได้",
  }),
  withKlookLocale(osakaAirportStayAreas[2], LOCALE, {
    area: "อุเมดะ / สถานีโอซาก้า",
    why: "มาได้ด้วย Haruka ผ่านเทนโนจิหรือชินโอซาก้า หรือรถบัสลีมูซีนจากทั้งสองสนามบิน เป็นย่านที่เหมาะกว่าหากจะต่อชินคันเซ็น",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "สนามบินคันไซ ไปโอซาก้า" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows, boldFirst = false }: { head: string[]; rows: ReactNode[][]; boldFirst?: boolean }) {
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
            {rows.map((cells, i) => (
              <tr key={i} style={boldFirst && i === 0 ? { fontWeight: 700 } : undefined}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

function Points({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className={styles.stepsList}>
      {items.map((point, i) => (
        <div key={i} className={styles.stepCard}>
          <span className={styles.stepNum}>{i + 1}</span>
          <div className={styles.stepBody}>
            <p className={styles.stepTitle}>{point.title}</p>
            <p className={styles.stepDesc}>{point.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ThOsakaAirportTransferPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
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
            วิธีที่ถูกที่สุดและเร็วที่สุดจากสนามบินคันไซ (KIX) และสนามบินอิตามิไปนัมบะ อุเมดะ ชินโอซาก้า USJ และเกียวโต ทั้งรถไฟ รถบัส รถรับส่งแบบรวม และรถส่วนตัว รวมไว้ในตารางเดียว
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ตารางจุดหมายและวิธีเดินทาง", "เทียบรถไฟ รถบัส และรถส่วนตัว"].map((t) => (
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
          <strong>จากสนามบินนานาชาติคันไซไปนัมบะ โอซาก้า รถไฟ Rapi:t ของ Nankai เร็วที่สุด ใช้เวลาเร็วสุด 34 นาที ราคา ¥1,410</strong> ด้วย Rapi:t Digital Ticket ของ Nankai ส่วนรถบัสลีมูซีนไปนัมบะ (OCAT) ¥1,400 ประมาณ 50 นาที{" "}
          <strong>จากสนามบินคันไซไปอุเมดะ (สถานีโอซาก้า) JR Kansai Airport Rapid ถูกที่สุดที่ ¥1,210 ประมาณ 65 ถึง 70 นาที และ JR Haruka เร็วที่สุดที่ ¥1,900 ประมาณ 45 ถึง 50 นาที</strong> ด้วยตั๋วเที่ยวเดียวสำหรับนักท่องเที่ยวต่างชาติของ JR West{" "}
          <strong>หากเครื่องลงดึก รถบัสเที่ยวสุดท้ายไปสถานีโอซาก้าออกจากอาคารผู้โดยสาร 1 เวลา 0:15 (ไม่รับเงินสด ถึงประมาณ 1:13) หลังจากนั้นต้องเข้าเมืองด้วยรถส่วนตัวที่จองไว้ล่วงหน้าหรือแท็กซี่ ส่วนรถรับส่งแบบรวมถึงหน้าโรงแรมคนละ ¥8,800 รับเฉพาะเที่ยวบินที่ลงถึง 20:30</strong>
        </p>
        <p className={styles.bodyText}>
          ไปเกียวโต Haruka ¥2,700 ประมาณ 75 นาที และไป USJ มีรถบัสสายตรง ¥1,800 ประมาณ 1 ชั่วโมง 10 นาที จากสนามบินอิตามิ (สนามบินภายในประเทศของโอซาก้า) รถบัสไปอุเมดะหรือนัมบะ ¥650 ประมาณ 30 นาที และรถบัสระหว่างสนามบินคันไซกับสนามบินอิตามิ ¥2,200 ค่าโดยสารเที่ยวเดียวผู้ใหญ่ของ JR West, Nankai และ Kansai Airport Transportation ตรวจสอบซ้ำเมื่อ {RECHECKED} ส่วนตัวเลขของสนามบินคันไซและ Osaka Airport Transport ตรวจสอบเมื่อ {CHECKED}
        </p>

        <section className={styles.comparisonSection} id="by-destination">
          <span className={styles.sectionLabel}>จุดหมายและวิธีเดินทาง</span>
          <h2 className={styles.sectionTitle}>เดินทางจากสนามบินคันไซไปตัวเมืองโอซาก้าอย่างไร</h2>
          <p className={styles.bodyText}>
            นั่ง Rapi:t ไปนัมบะ และนั่ง Haruka ไปอุเมดะ ชินโอซาก้า หรือเกียวโต หากมีกระเป๋าใบใหญ่หรือจะไป USJ ให้นั่งรถบัสลีมูซีน ดูแถวของจุดหมายของคุณในตารางด้านล่าง แถวแรกคือคำตอบสั้น ๆ
          </p>
          <SimpleTable
            head={["เส้นทาง", "ถูกที่สุด", "เร็วที่สุด", "กระเป๋าหนัก"]}
            rows={answerRows.map((r) => [r.route, r.cheapest, r.fastest, r.luggage])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-12-03 (Rapi:t, Haruka, รถบัสลีมูซีนจากสนามบินคันไซ และรถรับส่งแบบรวม ส่วน JR Rapid และรถบัสสนามบินอิตามิ 2026-11-23) เป็นค่าโดยสารเที่ยวเดียวผู้ใหญ่ ค่าโดยสาร Haruka เป็นราคา HARUKA One-way Ticket ของ JR West สำหรับผู้ถือหนังสือเดินทางต่างประเทศที่มีสถานะผู้พำนักระยะสั้น ซึ่งซื้อในญี่ปุ่นไม่ได้ เวลารถบัสเป็นเวลาจากอาคารผู้โดยสาร 1 และอาจนานขึ้นเมื่อรถติด แหล่งข้อมูล:{" "}
            {OFFICIAL_SOURCES.map((s, i) => (
              <span key={s.url}>
                {ext(s.url, s.name)}
                {i < OFFICIAL_SOURCES.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              รถรับส่งแบบรวมจากสนามบินคันไซไปโอซาก้าบน Klook →
            </KlookLink>
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              รถส่วนตัวจากสนามบินคันไซ (ทุกเวลา) บน Klook →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            ควรจองอะไรก่อนเดินทางถึง
          </h3>
          <p className={styles.bodyText}>
            สิ่งที่ควรเตรียมก่อนออกจากบ้านมีสองอย่าง คือตั๋วที่นั่งและอินเทอร์เน็ตมือถือ HARUKA One-way Ticket ไม่ขายในญี่ปุ่น และ eSIM ที่ติดตั้งก่อนบินจะใช้งานได้ตั้งแต่ที่จุดขึ้นรถบัส รถส่วนตัวเหมาะกับกลุ่มหรือผู้ที่เครื่องลงดึก หากยังไม่ได้จองโรงแรม ให้เลือกตามรถไฟก่อน{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>พักที่ไหนในโอซาก้า (ภาษาอังกฤษ)</Link> เทียบนัมบะ (Rapi:t) กับอุเมดะและชินโอซาก้า (HARUKA)
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ตั๋ว Haruka บน Klook →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ตั๋ว Rapi:t บน Klook →
            </KlookLink>
            <KlookLink href={ESIM_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              eSIM ญี่ปุ่นบน Klook →
            </KlookLink>
            <KlookLink href={NAMBA_HOTELS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              โรงแรมย่านนัมบะบน Klook →
            </KlookLink>
            <KlookLink href={UMEDA_HOTELS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              โรงแรมย่านอุเมดะบน Klook →
            </KlookLink>
          </div>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>ขั้นตอนถัดไป</span>
          <h2 className={styles.sectionTitle}>จองการเดินทางจากสนามบินและที่พักปลายทาง</h2>
          <div className={styles.sameDayGrid}>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินคันไซ → โอซาก้า / เกียวโต</span>
              <span className={styles.sameDayTitle}>{"รถไฟด่วนสนามบิน JR Haruka"}</span>
              <span className={styles.sameDayWhy}>จากสนามบินคันไซไปเทนโนจิ ชินโอซาก้า และเกียวโต เหมาะกับผู้ที่พักย่านอุเมดะ ชินโอซาก้า หรือเกียวโต</span>
              <span className={styles.sameDayCta}>ดูตั๋ว Haruka →</span>
            </KlookLink>
            <KlookLink href={RAPIT_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินคันไซ → นัมบะ</span>
              <span className={styles.sameDayTitle}>{"ตั๋วรถไฟ Rapi:t ของ Nankai"}</span>
              <span className={styles.sameDayWhy}>จากสนามบินคันไซไปนัมบะในขบวนเดียว เหมาะกับผู้ที่พักโรงแรมย่านนัมบะหรือชินไซบาชิ</span>
              <span className={styles.sameDayCta}>ดูตั๋ว Rapi:t →</span>
            </KlookLink>
            <KlookLink href={LIMO_NEXT_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินคันไซ → จุดจอดใกล้โรงแรม</span>
              <span className={styles.sameDayTitle}>{"รถบัสลีมูซีนสนามบินคันไซ (เที่ยวเดียว)"}</span>
              <span className={styles.sameDayWhy}>นั่งรถบัสไปสถานีโอซาก้า นัมบะ เกียวโต และยูนิเวอร์แซล สตูดิโอ เจแปน ไม่ต้องเปลี่ยนรถไฟพร้อมกระเป๋า</span>
              <span className={styles.sameDayCta}>ดูรถบัสลีมูซีน →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.namba, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>ที่พักในโอซาก้า</span>
              <span className={styles.sameDayTitle}>{`โรงแรมย่าน${HOTEL_AREAS.namba.name.th}`}</span>
              <span className={styles.sameDayWhy}>{HOTEL_AREAS.namba.feature.th}</span>
              <span className={styles.sameDayCta}>ดูโรงแรมบน Klook →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            ลิงก์ด้านบนจะพาคุณไปยัง Klook ซึ่งจ่ายค่าคอมมิชชันให้เราโดยที่คุณไม่ต้องจ่ายเพิ่ม ราคาและที่นั่งว่างขึ้นอยู่กับ Klook จึงควรตรวจสอบหน้าจองตามวันที่เดินทาง
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ถูกที่สุด</span>
          <h2 className={styles.sectionTitle}>วิธีเดินทางจากสนามบินคันไซไปโอซาก้าที่ถูกที่สุดคืออะไร</h2>
          <p className={styles.bodyText}>
            ไปอุเมดะคือ JR Kansai Airport Rapid ¥1,210 ประมาณ 65 ถึง 70 นาที ไม่ต้องซื้อตั๋วที่นั่ง ไปนัมบะคือรถบัสลีมูซีนไป OCAT ¥1,400 ถูกกว่า Rapi:t Digital Ticket ราคา ¥1,410 อยู่ ¥10 Nankai Airport Express ไปนัมบะจ่ายเพียงค่าโดยสารปกติของ Nankai และใช้เวลาประมาณ 43 ถึง 44 นาที ควรตรวจสอบค่าโดยสารในระบบค้นหาของ Nankai ก่อนเดินทาง ผู้ถือ JR Pass นั่ง Haruka ได้โดยไม่ต้องจ่ายเพิ่ม
          </p>
          <p className={styles.bodyText}>
            JR Rapid จอดหลายสถานีและผู้โดยสารเริ่มแน่นตั้งแต่ฮิเนโนะและเทนโนจิ หากมีกระเป๋าใบใหญ่ Haruka หรือรถบัสจะสะดวกกว่า เมื่อถึงในเมืองแล้ว{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>คู่มือการเดินทางในโอซาก้า (ภาษาอังกฤษ)</Link> อธิบายรถไฟใต้ดินและพาสรายวัน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>รถไฟ รถบัส หรือรถส่วนตัว</span>
          <h2 className={styles.sectionTitle}>รถไฟ รถบัส หรือรถส่วนตัว แบบไหนดีที่สุด</h2>
          <p className={styles.bodyText}>
            รถไฟดีที่สุดสำหรับนัมบะ อุเมดะ ชินโอซาก้า และเกียวโต เพราะเวลาเดินทางไม่ขึ้นกับสภาพการจราจร รถบัสลีมูซีนดีกว่าเมื่อมีกระเป๋าใบใหญ่ และรถส่วนตัวซึ่งคิดราคาต่อคันคุ้มค่าสำหรับครอบครัวหรือกลุ่มที่ต้องการไปถึงหน้าโรงแรม
          </p>
          <SimpleTable
            head={["วิธีเดินทาง", "เหมาะกับ", "ราคาผู้ใหญ่", "ควรรู้ก่อนเดินทาง"]}
            rows={modeRows.map((r) => [r.mode, r.best, r.price, r.note])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-12-03 (แท็กซี่ {TAXI_CHECKED}) ราคาบน Klook เปลี่ยนตามวันที่และขนาดรถ จึงไม่ได้ระบุไว้ที่นี่ แหล่งข้อมูล: JR West, Nankai, สนามบินคันไซ, Kansai Airport Transportation และ{" "}
            {ext("https://www.greentomato-j.com/eng/shuttle/kix.php", "หน้ารถรับส่งสนามบินคันไซของ Green Tomato")}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูรถรับส่งแบบรวมจากสนามบินคันไซบน Klook →
            </KlookLink>
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูรถส่วนตัวจากสนามบินคันไซบน Klook →
            </KlookLink>
            <KlookLink href={LIMO_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูรถบัสลีมูซีนบน Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            พักใกล้สวนสนุกใช่ไหม{" "}
            <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={linkStyle}>คู่มือโรงแรมใกล้ USJ (ภาษาอังกฤษ)</Link> มีข้อมูลรถบัสสายตรงจากสนามบินคันไซไปยูนิเวอร์แซล ซิตี้
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>สนามบินคันไซ ไปนัมบะ</p>
                <p className={styles.verdictStatValue}>Rapi:t (เร็วสุด 34 นาที)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>สนามบินคันไซ ไปสถานีโอซาก้า</p>
                <p className={styles.verdictStatValue}>Haruka (ประมาณ 45 นาที)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>สนามบินอิตามิ ไปอุเมดะ</p>
                <p className={styles.verdictStatValue}>รถบัสลีมูซีน (¥650)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>สนามบินคันไซ ไปสนามบินอิตามิ</p>
                <p className={styles.verdictStatValue}>รถบัสสายตรง (¥2,200)</p>
              </div>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>สนามบินนานาชาติคันไซ (KIX)</span>
          <h2 className={styles.sectionTitle}>จากสนามบินคันไซไปโอซาก้ามีวิธีไหนบ้าง</h2>
          <p className={styles.bodyText}>
            หากพักย่านนัมบะให้นั่งรถไฟ Rapi:t ของ Nankai และหากพักย่านอุเมดะ เทนโนจิ หรือชินโอซาก้าให้นั่ง JR Haruka รถบัสลีมูซีนเหมาะกับกระเป๋าหนัก ส่วนแท็กซี่ไปถึงหน้าโรงแรมแต่ราคาสูง
          </p>
          <SimpleTable
            head={["วิธีเดินทาง", "เวลา", "ราคาผู้ใหญ่", "เหมาะกับ"]}
            rows={kixOptions.map((r) => [r.option, r.time, r.price, r.bestFor])}
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-11-23 (ค่าโดยสารเที่ยวเดียวผู้ใหญ่จาก Nankai, JR West, สนามบินคันไซ และ Kansai Airport Transportation ส่วนตารางค่าแท็กซี่ของสนามบินคันไซ {TAXI_CHECKED}) ราคาลดของ Haruka เป็นราคา HARUKA One-way Ticket ของ JR West สำหรับนักท่องเที่ยวต่างชาติที่เข้าเงื่อนไข เวลาอาจนานขึ้นเมื่อรถติด
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตามจุดหมาย</span>
          <h2 className={styles.sectionTitle}>รถไฟสนามบินสายไหนเหมาะกับย่านที่พักของฉัน</h2>
          <p className={styles.bodyText}>
            เลือกรถไฟที่จอดที่สถานีใกล้โรงแรม เพราะการเปลี่ยนขบวนพร้อมกระเป๋าเหนื่อยกว่าการใช้เวลาเดินทางเพิ่มอีกไม่กี่นาที ยังไม่ได้จองที่พักใช่ไหม{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>พักที่ไหนในโอซาก้า (ภาษาอังกฤษ)</Link>{" "}
            เทียบแต่ละย่านตามรถไฟสนามบินที่จอด
          </p>
          <SimpleTable
            head={["จุดหมาย", "ตัวเลือกที่แนะนำ", "เหตุผล"]}
            rows={destinationRows.map((r) => [r.dest, r.pick, r.note])}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูตั๋ว Haruka บน Klook →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูตั๋ว Rapi:t บน Klook →
            </KlookLink>
            <KlookLink href={LIMO_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูรถบัสลีมูซีนบน Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="ก่อนเดินทางถึง"
          heading="ควรจองอะไรก่อนเดินทางถึงโอซาก้า"
          intro="เมื่อเลือกวิธีเดินทางจากสนามบินแล้ว รายการต่อไปนี้ก็ควรเตรียมไว้ด้วย คู่มือเลือกที่พักด้านล่างเทียบย่านโรงแรมตามสายรถไฟและสนามบิน"
          items={arrivalPrep}
        />
        <p className={styles.bodyText}>
          ยังเลือกย่านที่พักไม่ได้ใช่ไหม ดู{" "}
          <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>พักที่ไหนในโอซาก้า (ภาษาอังกฤษ)</Link> แล้ววางแผนการเดินทางด้วย{" "}
          <Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโอซาก้า 2 วัน (ภาษาอังกฤษ)</Link> หรือ{" "}
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโอซาก้าและเกียวโต 3 วัน (ภาษาอังกฤษ)</Link> สำหรับ 5 วันที่เข้าและออกทางสนามบินคันไซ โดยแวะโกเบขากลับ ดู{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคันไซ 5 วัน (ภาษาอังกฤษ)</Link>
        </p>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ค่าโดยสาร</span>
          <h2 className={styles.sectionTitle}>รถไฟจากสนามบินคันไซไปนัมบะราคาเท่าไร</h2>
          <p className={styles.bodyText}>
            Rapi:t จากสนามบินคันไซไปนัมบะ ผู้ใหญ่ ¥1,410 (เด็ก ¥710) ด้วย Rapi:t Digital Ticket ของ Nankai ซึ่งรวมค่าโดยสารและ Regular Seat แล้ว หรือ ¥1,590 สำหรับ Super Seat ไปสถานีโอซาก้า JR Kansai Airport Rapid ¥1,210 และ Haruka ¥1,900 ด้วย HARUKA One-way Ticket
          </p>
          <SimpleTable
            head={["เส้นทาง", "ตั๋ว", "ผู้ใหญ่", "เด็ก", "แหล่งข้อมูล"]}
            rows={fareRows.map((r) => [r.route, r.service, r.adult, r.child, `${r.source}, ${CHECKED}`])}
          />
          <p className={styles.bodyText} style={note}>
            หน้าเว็บของ JR West ระบุว่าราคาเปลี่ยนสำหรับตั๋วที่ขายตั้งแต่ 1 พฤศจิกายน 2026 หากไม่ใช้ Digital Ticket ค่า Rapi:t คือค่าโดยสารปกติบวกตั๋วด่วนพิเศษผู้ใหญ่ ¥700 และ Nankai Airport Express จ่ายเพียงค่าโดยสารปกติ ตารางนี้ไม่ได้ใส่ค่าโดยสารปกติของ Nankai และค่าโดยสารปกติของ Haruka เพราะอ่านจากผู้ให้บริการไม่ได้ในวันที่ตรวจสอบ ควรตรวจสอบในระบบค้นหาค่าโดยสารของทั้งสองบริษัทก่อนเดินทาง ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-11-23 จาก{" "}
            {ext(OFFICIAL_SOURCES[1].url, "Nankai")}, {ext(OFFICIAL_SOURCES[0].url, "JR West")}, {ext(OFFICIAL_SOURCES[2].url, "สนามบินคันไซ")}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูตั๋ว Rapi:t บน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบกันตรง ๆ</span>
          <h2 className={styles.sectionTitle}>Haruka หรือ Rapi:t: ควรนั่งรถไฟสายไหน</h2>
          <p className={styles.bodyText}>
            นั่ง Rapi:t ไปนัมบะ และนั่ง Haruka ไปจุดหมายอื่นทั้งหมดในรายการนี้ ทั้งสองสายไม่ได้จอดสถานีเดียวกันในเมือง จึงเลือกตามที่ตั้งโรงแรม ไม่ใช่ตามค่าโดยสาร ดูรายละเอียดทั้งหมดใน{" "}
            <Link href="/guides/transport/haruka-vs-nankai-rapit" hrefLang="en" style={linkStyle}>เทียบ HARUKA กับ Nankai Rapi:t (ภาษาอังกฤษ)</Link>
          </p>
          <SimpleTable
            head={["", "JR Haruka", "Nankai Rapi:t"]}
            rows={harukaVsRapitRows.map((r) => [r.feature, r.haruka, r.rapit])}
          />
          <p className={styles.bodyText} style={note}>
            ค่าโดยสารเที่ยวเดียวผู้ใหญ่จาก JR West และ Nankai ตรวจสอบเมื่อ {CHECKED} เวลาเดินทางของ Haruka อ้างอิงจากสนามบินคันไซ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ตั๋วลดราคา Haruka</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Haruka ราคาลดคุ้มไหม</h2>
          <p className={styles.bodyText}>
            คุ้ม หากคุณเข้าเงื่อนไขและจะนั่ง Haruka อยู่แล้ว HARUKA One-way Ticket ของ JR West ราคา ¥1,900 ไปโอซาก้าหรือชินโอซาก้า และ ¥2,700 ไปเกียวโต รวมที่นั่งตู้โดยสารชั้นปกติแบบระบุที่นั่งหรือแบบไม่ระบุที่นั่ง โดยไม่ต้องซื้อตั๋วด่วนพิเศษแยก ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            มีข้อจำกัด 3 ข้อ ต้องมีหนังสือเดินทางต่างประเทศและสถานะผู้พำนักระยะสั้น JR West ระบุว่าซื้อในญี่ปุ่นไม่ได้ จึงวางแผนซื้อที่สนามบินไม่ได้ และแวะลงระหว่างทางไม่ได้ เพราะตั๋วจะใช้ไม่ได้ทันที หากวันเดียวกันจะนั่ง JR เที่ยวอื่นด้วย ควรเทียบราคากับ{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link>{" "}
            (1 วัน ¥2,700 3 วัน ¥5,500) ด้วย เพราะใช้กับที่นั่งแบบไม่ระบุที่นั่งของ Haruka และแบบระบุที่นั่งได้ 2 ครั้ง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูตั๋ว Haruka บน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>สนามบินคันไซไปเกียวโต</span>
          <h2 className={styles.sectionTitle}>จากสนามบินคันไซไปเกียวโตได้โดยตรงไหม</h2>
          <p className={styles.bodyText}>
            ได้ JR Haruka วิ่งตรงถึงสถานีเกียวโตในประมาณ 75 นาที และมีรถบัสลีมูซีนสายตรงประมาณ 1 ชั่วโมง 25 ถึง 30 นาที
          </p>
          <SimpleTable
            head={["วิธีเดินทาง", "เวลา", "ราคาผู้ใหญ่", "ถึง"]}
            rows={kyotoRows.map((r) => [r.option, r.time, r.price, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            JR West, สนามบินคันไซ และ Kansai Airport Transportation ตรวจสอบเมื่อ {CHECKED} เฉพาะรถบัสขาไปสนามบินเท่านั้นที่ต้องจอง เที่ยวแรกและเที่ยวสุดท้าย รถรับส่งแบบรวมไปโรงแรมในเกียวโต และสิ่งที่ควรทำเมื่อเครื่องลงดึกอยู่ใน{" "}
            <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={linkStyle}>สนามบินคันไซไปเกียวโต (ภาษาอังกฤษ)</Link>
          </p>
          <p className={styles.bodyText}>
            จะไปเกียวโตใช่ไหม{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link>{" "}
            ของ JR West แบบ 1 วันราคา ¥2,700 เท่ากับ HARUKA One-way Ticket ไปเกียวโต และใช้กับ JR เที่ยวอื่นทั้งหมดในวันนั้นได้ด้วย
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ระหว่างสองสนามบิน</span>
          <h2 className={styles.sectionTitle}>มีรถเดินทางระหว่างสนามบินคันไซกับสนามบินอิตามิไหม</h2>
          <p className={styles.bodyText}>
            มี เป็นรถบัสลีมูซีนสายตรง ใช้เวลาประมาณ 1 ชั่วโมง 10 ถึง 15 นาทีจากอาคารผู้โดยสาร 1 ผู้ใหญ่ ¥2,200 รถมีไม่บ่อย ออกจากอาคารผู้โดยสาร 1 วันละ 8 เที่ยว จึงควรตรวจเวลาให้ตรงกับเที่ยวบินก่อน
          </p>
          <SimpleTable
            head={["รถบัสสนามบินคันไซไปสนามบินอิตามิ", `ตรวจสอบเมื่อ ${CHECKED}`]}
            rows={itamiBusRows.map((r) => [r.item, r.value])}
          />
          <p className={styles.bodyText} style={note}>
            ตารางเวลาของ Kansai Airport Transportation บางเที่ยวเดินรถโดย Hankyu Kanko Bus ไม่มีรถออกจากอาคารผู้โดยสาร 1 ระหว่าง 12:00 ถึง 14:50 จึงควรเผื่อช่วงเวลาที่ว่างนี้ ตรวจสอบเวลาในตารางของผู้ให้บริการก่อนเดินทาง
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>สนามบินอิตามิ (ITM)</span>
          <h2 className={styles.sectionTitle}>เดินทางจากสนามบินอิตามิไปโอซาก้าอย่างไร</h2>
          <p className={styles.bodyText}>
            นั่งรถบัสลีมูซีน ไปอุเมดะประมาณ 25 ถึง 30 นาที ¥650 ไปนัมบะประมาณ 30 นาที ¥650 หรือไปชินโอซาก้าประมาณ 25 นาที ¥510
          </p>
          <SimpleTable
            head={["วิธีเดินทาง", "เวลา", "ราคาผู้ใหญ่", "เหมาะกับ"]}
            rows={itmOptions.map((r) => [r.option, r.time, r.price, r.bestFor])}
          />
          <p className={styles.bodyText} style={note}>
            รถบัสไปอุเมดะและนัมบะ ตรวจสอบข้อมูลจาก {ext(OFFICIAL_SOURCES[4].url, "Osaka Airport Transport")} เมื่อ 2026-11-23 ส่วนรถบัสไปชินโอซาก้าและโมโนเรลโอซาก้าตรวจสอบเมื่อ {TAXI_CHECKED} สนามบินอิตามิรับเฉพาะเที่ยวบินภายในประเทศ นักท่องเที่ยวจากต่างประเทศส่วนใหญ่จึงเดินทางถึงสนามบินคันไซ รถบัสไปอุเมดะออกจากจุดขึ้นรถหมายเลข 9 และรถบัสไปนัมบะออกจากจุดขึ้นรถหมายเลข 10
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>บัตร IC</span>
          <h2 className={styles.sectionTitle}>ใช้ ICOCA จากสนามบินได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ ICOCA ใช้จ่ายค่าโดยสาร JR Kansai Airport Rapid และรถไฟ Nankai จากสนามบินได้ และ JR West ระบุว่าใช้กับรถไฟและรถบัสทั่วญี่ปุ่นได้ แต่ Haruka และ Rapi:t ยังต้องซื้อตั๋วที่นั่งเพิ่มจากค่าโดยสาร
          </p>
          <p className={styles.bodyText}>
            JR West ขาย ICOCA ลายสำหรับนักท่องเที่ยวราคา ¥2,000 รวมค่ามัดจำ ¥500 ที่สำนักงานจำหน่ายตั๋ว JR สถานีคันไซแอร์พอร์ต ต้องใช้หนังสือเดินทางต่างประเทศและสถานะผู้พำนักระยะสั้น คนละ 1 ใบ ตรวจสอบข้อมูลจาก{" "}
            {ext("https://www.westjr.co.jp/global/en/howto/icoca/", "หน้า ICOCA ของ JR West")} เมื่อ 2026-11-23 วิธีเติมเงินและที่อื่นที่ใช้ได้อยู่ใน{" "}
            <Link href="/guides/transport/ic-cards-japan" hrefLang="en" style={linkStyle}>คู่มือบัตร IC ในญี่ปุ่น (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เครื่องลงดึก</span>
          <h2 className={styles.sectionTitle}>ถ้าเครื่องลงหลังเที่ยงคืนต้องทำอย่างไร</h2>
          <p className={styles.bodyText}>
            นั่งรถบัสกลางดึกแบบไม่รับเงินสดไปสถานีโอซาก้าเวลา 0:15 จากอาคารผู้โดยสาร 1 (ถึงสถานีโอซาก้าประมาณ 1:13) หรือจองรถส่วนตัวก่อนเดินทาง หลัง 0:15 วิธีเข้าเมืองอื่นมีเพียงแท็กซี่ซึ่งบวกค่าธรรมเนียมกลางคืน 20% Haruka ขบวนสุดท้ายออกประมาณ 22:16 รถบัสค่าโดยสารปกติเที่ยวสุดท้ายไปสถานีโอซาก้าออก 23:45 และรถรับส่งแบบรวม เช่น Green Tomato รับเฉพาะเที่ยวบินที่ลงถึง 20:30
          </p>
          <SimpleTable
            head={["วิธีเดินทาง", "เที่ยวสุดท้าย", "หมายเหตุ"]}
            rows={lateRows.map((r) => [r.option, r.last, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            รถบัสไปสถานีโอซาก้า ตรวจสอบข้อมูลจาก {ext("https://www.kate.co.jp/en/timetable/detail/UM", "Kansai Airport Transportation")} เมื่อ 2026-12-03 เวลา Haruka และ OCAT ตรวจสอบเมื่อ {CHECKED} ค่าธรรมเนียมแท็กซี่กลางคืนตรวจสอบเมื่อ {TAXI_CHECKED} (สนามบินคันไซ) ไม่ได้ยืนยันเวลารถไฟเที่ยวสุดท้ายของ Nankai จากหน้าของผู้ให้บริการ จึงควรตรวจสอบในระบบค้นหาตารางเวลาของ Nankai ตามวันที่เดินทาง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              จองรถส่วนตัวจากสนามบินคันไซตอนดึกบน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>รถไฟด่วนพิเศษ Haruka</span>
          <h2 className={styles.sectionTitle}>ควรรู้อะไรเกี่ยวกับ Haruka</h2>
          <Points items={harukaPoints} />
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              จองตั๋ว Haruka บน Klook →
            </KlookLink>
            <KlookLink href={JR_PASS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              จอง JR Pass (ใช้กับ Haruka ได้) บน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>Nankai Rapi:t</span>
          <h2 className={styles.sectionTitle}>ควรรู้อะไรเกี่ยวกับ Rapi:t</h2>
          <Points items={rapiTPoints} />
          <KlookLink
            href={RAPIT_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            จองตั๋ว Nankai Rapi:t บน Klook →
          </KlookLink>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>รถบัสลีมูซีนสนามบิน</span>
          <h2 className={styles.sectionTitle}>ควรนั่งรถบัสลีมูซีนจากสนามบินคันไซไหม</h2>
          <p className={styles.bodyText}>
            ควรนั่งหากกระเป๋าหนักหรือมีจุดจอดใกล้โรงแรม รถบัสลีมูซีนสนามบินให้บริการทั้งสนามบินคันไซและสนามบินอิตามิ มีสายตรงไปสถานีโอซาก้า นัมบะ (OCAT) อุเอฮงมาจิ และเกียวโต รถที่ออกจากสนามบินเข้าเมืองไม่รับจอง ที่นั่งจึงเป็นแบบมาก่อนได้ก่อน
          </p>
          <p className={styles.bodyText}>
            หรือไม่ต้องหิ้วกระเป๋าเดินทางเลยก็ได้ โรงแรมในโอซาก้าหรือเกียวโตส่งกระเป๋าไปสนามบินคันไซก่อนเที่ยวบินได้ และคุณไปรับที่ชั้นผู้โดยสารขาออกของอาคารผู้โดยสาร 1{" "}
            <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>คู่มือส่งกระเป๋าในญี่ปุ่น (ภาษาอังกฤษ)</Link>{" "}
            มีเวลาปิดรับ ค่าบริการของ Yamato และเคาน์เตอร์
          </p>
          <p className={styles.bodyText}>
            ขากลับ หากซื้อของแบบปลอดภาษีควรเผื่อเวลา ตั้งแต่ 1 พฤศจิกายน 2026{" "}
            <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={linkStyle}>การช้อปปลอดภาษีในญี่ปุ่นเป็นแบบขอคืนเงิน (ภาษาอังกฤษ)</Link>{" "}
            ต้องผ่านการตรวจของศุลกากรที่เครื่องในโถงผู้โดยสารขาออกของสนามบินคันไซก่อนเช็กอินกระเป๋า โดยสินค้ายังต้องอยู่ในกระเป๋าถือขึ้นเครื่อง
          </p>
          <KlookLink
            href={LIMO_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            จองรถบัสลีมูซีนสนามบินคันไซบน Klook →
          </KlookLink>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>เคล็ดลับ</span>
          <h2 className={styles.sectionTitle}>ควรรู้อะไรก่อนเดินทางถึงสนามบินคันไซ</h2>
          <Points items={tips} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            ต้องการซิมการ์ดที่สนามบินก่อนขึ้นรถไฟใช่ไหม อาคารผู้โดยสาร 1 สนามบินคันไซมีตู้ขายซิมที่ชั้น 1 ในจำนวนนี้ 2 ตู้เปิด 24 ชั่วโมง และเคาน์เตอร์ซิมเปิด 06:00–23:00{" "}
            <Link href="/th/guides/esim/japan-airport-sim-cards" style={linkStyle}>คู่มือซิมการ์ดที่สนามบิน</Link>{" "}
            รวมเคาน์เตอร์และตู้ทั้งหมดแยกตามอาคารผู้โดยสาร (ตรวจสอบเมื่อ 20 พ.ย. 2026) แพ็กเกจที่ควรซื้อ eSIM povo Osaka ของ KDDI และ WiFi ฟรีที่สนามบินคันไซและสนามบินอิตามิอยู่ใน{" "}
            <Link href="/guides/esim/japan-esim-osaka" hrefLang="en" style={linkStyle}>คู่มือ eSIM สำหรับโอซาก้า (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <BookingEsimCard lead="จะลงที่สนามบินคันไซใช่ไหม เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <KlookStayAreas
          heading="ควรพักที่ไหนให้เดินทางจากสนามบินสะดวก"
          intro="รถไฟจากสนามบินคันไซแบ่งตามย่านโรงแรม Rapi:t ไปโอซาก้าฝั่งหนึ่ง Haruka ไปอีกฝั่งหนึ่ง สายที่จอดใกล้โรงแรมคือสายที่ควรนั่ง หากยังไม่ได้จอง เลือกพักในย่านใดย่านหนึ่งด้านล่างจะช่วยให้ทั้งขามาถึงและขากลับสะดวก"
          areas={stayAreas}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "พักที่ไหนในโอซาก้า 2026: นัมบะ อุเมดะ หรือชินโอซาก้า (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass: ราคาและเส้นทางที่ใช้ได้" },
            { href: "/guides/transport/haruka-vs-nankai-rapit", title: "เทียบ HARUKA กับ Nankai Rapi:t (2026) (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "แผนเที่ยวโอซาก้า 2 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "แผนเที่ยวโอซาก้าและเกียวโต 3 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-airport-transfer", title: "คู่มือเดินทางจากสนามบินโตเกียว (2026): นาริตะและฮาเนดะเข้าเมือง (ภาษาอังกฤษ)" },
            { href: "/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: คุ้มไหมสำหรับทริปญี่ปุ่น (ภาษาอังกฤษ)" },
            { href: "/guides/transport/ic-cards-japan", title: "บัตร IC ในญี่ปุ่น 2026: Suica, Pasmo และวิธีใช้ (ภาษาอังกฤษ)" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เดินทางทั่วญี่ปุ่นด้วยรถไฟใช่ไหม</h2>
            <p className={styles.ctaBannerDesc}>
              JR Pass ใช้กับ Haruka จากสนามบินคันไซและชินคันเซ็นทุกขบวนระหว่างโอซาก้า เกียวโต และโตเกียวได้ ดูว่าคุ้มกับแผนการเดินทางของคุณหรือไม่
            </p>
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" className={styles.ctaBannerBtn}>
              อ่านคู่มือ JR Pass (ภาษาอังกฤษ) →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
