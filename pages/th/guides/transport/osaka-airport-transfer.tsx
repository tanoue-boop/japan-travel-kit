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
import { AT_NIGHT, INBOUND_REL, airportTaxiSources, airportTaxiUrls } from "../../../../lib/inbound-partners";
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
// 2026-12-11 (task jtk-20261211-R01): the same airport x destination table, Uber / taxi / Klook
// door-to-door table, question headings and FAQ as the English page; Nankai's ¥970 ordinary fare
// (kensaku.nankai.co.jp), Kansai Airport's taxi table and Uber's route-page average as read there.
// 2026-12-22 (task jtk-20261222-R05): mirrors the English rebuild — every transfer mode x destination
// table (MK flat rate from mk-group.co.jp/osaka/airport/, Airport Taxi's fixed fares from its /en/rates),
// the KIX → Namba group-size table, the late-arrival rows (Airport Taxi, MK, ride apps) and the FAQ.
// Uber's route-page average is no longer quoted: ride-app fares are not published by an operator.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/osaka-airport-transfer";
const TITLE = "สนามบินคันไซ ไปโอซาก้า 2026: Rapi:t ไปนัมบะ Haruka และรถบัสลีมูซีน";
const H1 = "สนามบินคันไซ ไปโอซาก้า 2026: นัมบะ อุเมดะ และสนามบินอิตามิเข้าเมือง";
const DESC =
  "สนามบินคันไซ ไปโอซาก้า: นัมบะด้วย Rapi:t ¥1,410 ใน 34 นาที อุเมดะด้วย JR ¥1,210 หรือ Haruka ¥1,900 รถบัส ¥1,400 สนามบินอิตามิ ¥650 และการเดินทางตอนดึก";

const CHECKED = dateLabel("2026-11-23", LOCALE);
const TAXI_CHECKED = dateLabel("2026-12-11", LOCALE);
const OLD_CHECKED = dateLabel("2026-11-06", LOCALE);
/** Every mode table, the break-even table and the late-arrival table were re-read on this date. */
const R05_CHECKED = "2026-12-22";
const MK_URL = "https://www.mk-group.co.jp/osaka/airport/";

const OFFICIAL_SOURCES = [
  { name: "JR West, HARUKA One-way Ticket", url: "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/" },
  { name: "Nankai, Rapi:t Digital Ticket", url: "https://www.nankai.co.jp/en_railway/ticket/rapit" },
  { name: "สนามบินคันไซ ข้อมูลรถไฟ", url: "https://www.kansai-airport.or.jp/en/access/from-airport/train" },
  { name: "Kansai Airport Transportation ค่าโดยสารรถบัส", url: "https://www.kate.co.jp/en/timetable/" },
  { name: "Osaka Airport Transport รถบัสสนามบินอิตามิ", url: "https://www.okkbus.co.jp/en/timetable/U/" },
  { name: "Kansai Airport Transportation รถบัสไป USJ", url: "https://www.kate.co.jp/en/timetable/detail/NU" },
  { name: "Green Tomato รถรับส่งแบบร่วมโดยสารจากสนามบินคันไซ", url: "https://www.greentomato-j.com/eng/shuttle/kix.php" },
  { name: "Nankai ค้นหาค่าโดยสาร", url: "https://kensaku.nankai.co.jp/pc/U1" },
  { name: "สนามบินคันไซ ค่าแท็กซี่", url: "https://www.kansai-airport.or.jp/en/access/from-airport/taxi" },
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

/** ตาราง 1: สนามบิน × ปลายทาง วิธีที่เร็วที่สุด เวลา ค่าโดยสาร วิธีที่ถูกที่สุด และกรณีเที่ยวบินมาถึงช่วงดึก แถวแรกคือข้อสรุป */
const answerRows = [
  { route: "ข้อสรุป", fastest: "นัมบะ: Rapi:t / อุเมดะ ชินโอซาก้า เกียวโต: Haruka / USJ: รถบัส / จากสนามบินอิตามิ: รถบัส", time: "34–75 นาที", fare: "¥1,410–¥2,700", cheapest: "นัมบะ: Nankai Airport Express ¥970 / อุเมดะ: JR Rapid ¥1,210 / อิตามิ: รถบัส ¥650", late: "หลังเที่ยงคืนมีรถบัสเฉพาะไปสถานีโอซาก้า (0:15) นอกนั้นใช้รถที่จองไว้ล่วงหน้าหรือแท็กซี่" },
  { route: "สนามบินคันไซ → นัมบะ / ชินไซบาชิ", fastest: "รถไฟ Rapi:t ของ Nankai", time: "เร็วสุด 34 นาที", fare: "¥1,410 (Digital Ticket)", cheapest: "Nankai Airport Express ¥970 ประมาณ 43 นาที", late: "รถบัสไป OCAT เที่ยวสุดท้าย 21:25 รถบัสเที่ยวดึกงดเดินรถ แท็กซี่ประมาณ ¥23,320" },
  { route: "สนามบินคันไซ → อุเมดะ / สถานีโอซาก้า", fastest: "JR Haruka", time: "ประมาณ 45–50 นาที", fare: "¥1,900 (HARUKA One-way)", cheapest: "JR Kansai Airport Rapid ¥1,210 ประมาณ 65–70 นาที", late: "มี: รถบัส 23:45 (¥1,800) และ 0:15 (¥2,700 ไม่รับเงินสด)" },
  { route: "สนามบินคันไซ → ชินโอซาก้า", fastest: "JR Haruka", time: "ประมาณ 50 นาที", fare: "¥1,900 (HARUKA One-way)", cheapest: "JR Haruka ¥1,900", late: "Haruka ขบวนสุดท้ายประมาณ 22:16 แท็กซี่ประมาณ ¥25,480" },
  { route: "สนามบินคันไซ → ยูนิเวอร์แซล สตูดิโอ เจแปน", fastest: "รถบัสลีมูซีน", time: "ประมาณ 1 ชั่วโมง 10 นาที", fare: "¥1,800", cheapest: "รถบัสลีมูซีน ¥1,800", late: "เที่ยวสุดท้าย 17:10 จากอาคารผู้โดยสาร 1 แท็กซี่ประมาณ ¥21,970" },
  { route: "สนามบินคันไซ → เกียวโต", fastest: "JR Haruka", time: "ประมาณ 75 นาที", fare: "¥2,700 (HARUKA One-way)", cheapest: "JR Haruka ¥2,700 (รถบัส ¥2,800)", late: "Haruka ขบวนสุดท้ายประมาณ 22:16 รถบัสเที่ยวสุดท้าย 23:20" },
  { route: "สนามบินอิตามิ → อุเมดะ", fastest: "รถบัสลีมูซีน", time: "ประมาณ 25–30 นาที", fare: "¥650", cheapest: "รถบัสลีมูซีน ¥650", late: "ให้บริการเฉพาะเที่ยวบินภายในประเทศ ควรตรวจสอบเวลารถบัสเที่ยวสุดท้ายให้สอดคล้องกับเวลาที่เที่ยวบินมาถึง" },
  { route: "สนามบินอิตามิ → นัมบะ", fastest: "รถบัสลีมูซีน", time: "ประมาณ 30 นาที", fare: "¥650", cheapest: "รถบัสลีมูซีน ¥650", late: "ให้บริการเฉพาะเที่ยวบินภายในประเทศ ควรตรวจสอบเวลารถบัสเที่ยวสุดท้ายให้สอดคล้องกับเวลาที่เที่ยวบินมาถึง" },
  { route: "สนามบินคันไซ → สนามบินอิตามิ", fastest: "รถบัสลีมูซีนสายตรง", time: "ประมาณ 70–75 นาที", fare: "¥2,200", cheapest: "รถบัสลีมูซีนสายตรง ¥2,200", late: "เที่ยวสุดท้าย 19:10 จากอาคารผู้โดยสาร 1 แท็กซี่ประมาณ ¥28,630" },
];

/**
 * ตาราง 2 (R05, 2026-12-22): วิธีเดินทางทุกแบบ × ปลายทาง สนามบินคันไซ → นัมบะ / อุเมดะ / เกียวโต และสนามบินอิตามิ → อุเมดะ
 * พร้อมคอลัมน์กระเป๋าและเที่ยวบินดึก แถวแรกคือข้อสรุป ไม่ระบุราคา Klook และค่าโดยสารแอปเรียกรถ (ผู้ให้บริการไม่ได้เผยแพร่)
 */
const transferRows = [
  { mode: "ข้อสรุป", namba: "รถไฟ ¥970–¥1,410", umeda: "รถไฟ ¥1,210–¥1,900", kyoto: "HARUKA ¥2,700", itami: "รถบัส ¥650", bags: "กระเป๋าใบใหญ่หรือ 3 คนขึ้นไป: รถรับส่งที่คิดราคาต่อคัน", late: "หลัง 0:15: รถที่จองล่วงหน้าหรือแท็กซี่" },
  { mode: "รถไฟ (Nankai / JR)", namba: "Airport Express ¥970 43 นาที · Rapi:t ¥1,410 34 นาที", umeda: "JR Rapid ¥1,210 65–70 นาที · Haruka ¥1,900 47 นาที", kyoto: "Haruka ¥2,700 75 นาที", itami: "โมโนเรล ¥200 + Hankyu", bags: "ถือขึ้นรถเอง มีชั้นวางกระเป๋าใน Rapi:t และ Haruka", late: "Haruka ขบวนสุดท้ายประมาณ 22:16" },
  { mode: "รถบัสลีมูซีน", namba: "ไป OCAT ¥1,400 50 นาที", umeda: "¥1,800 60 นาที", kyoto: "¥2,800 85–90 นาที", itami: "¥650 25–30 นาที", bags: "เก็บใต้ท้องรถ ไม่ต้องจอง", late: "สถานีโอซาก้า 23:45 และ 0:15 (¥2,700 ไม่รับเงินสด) เกียวโต 23:20" },
  { mode: "รถรับส่งแบบร่วมโดยสาร", namba: "Green Tomato คนละ ¥8,800", umeda: "Green Tomato คนละ ¥8,800", kyoto: "Yasaka คนละ ¥4,300", itami: "—", bags: "Green Tomato: คนละ 2 ใบ", late: "Green Tomato รับเที่ยวบินที่ลง 5:00–20:30 / Yasaka จองภายใน 12:00 ล่วงหน้า 2 วัน" },
  { mode: "แท็กซี่ราคาเหมา (MK)", namba: "เขตชูโอ ¥15,400 เขตนานิวะ ¥14,800", umeda: "เขตคิตะ ¥16,400", kyoto: "เริ่มต้น ¥23,800 (ทางออกฮาจิโจ)", itami: "เขตคิตะ ¥5,700", bags: "คิดต่อคัน Alphard (5 ที่นั่ง) +¥2,000 HiAce (9 ที่นั่ง) +¥8,000", late: "ต้องจอง รับจองทางโทรศัพท์ 24 ชั่วโมง ไม่รวมค่าทางด่วนและค่าจอดรถที่สนามบิน" },
  { mode: "รถราคาตายตัว (Airport Taxi)", namba: "¥22,790 (ทุกเขตในเมืองโอซาก้า)", umeda: "¥22,790", kyoto: "¥32,860 (เขตใจกลางเมือง)", itami: "¥22,790 (เมืองโอซาก้า)", bags: "Alphard: สูงสุด 5 คน กระเป๋า 1–4 ใบ ไม่มีที่นั่งเด็ก", late: "ตลอด 24 ชั่วโมง +¥3,500 ช่วง 22:00–5:59 รวมค่าทางด่วน" },
  { mode: "แท็กซี่มิเตอร์", namba: "ประมาณ ¥23,320 รวมค่าทางด่วน 50 นาที", umeda: "ประมาณ ¥24,400 50 นาที", kyoto: "ประมาณ ¥43,150 100 นาที", itami: "—", bags: "ตามพื้นที่ท้ายรถ", late: "มีที่จุดขึ้นแท็กซี่ตลอดคืน +20% ช่วง 22:00–5:00" },
  { mode: "รถรับส่งส่วนตัว (Klook)", namba: "ดูราคาบน Klook", umeda: "ดูราคาบน Klook", kyoto: "ดูราคาบน Klook", itami: "ดูราคาบน Klook", bags: "เลือกขนาดรถตอนจอง", late: "ระบุว่าให้บริการ 24 ชั่วโมง" },
  { mode: "Uber, DiDi, GO (แอป)", namba: "ค่าโดยสารแสดงในแอป", umeda: "ค่าโดยสารแสดงในแอป", kyoto: "ค่าโดยสารแสดงในแอป", itami: "—", bags: "ขึ้นกับรถที่ได้", late: "มีจุดรับผู้โดยสารของแอปที่อาคาร 1 และอาคาร 2" },
];

/**
 * ตาราง 3 (R05): สนามบินคันไซ → นัมบะ (เขตชูโอ) ค่าใช้จ่ายรวมทั้งกลุ่มตามจำนวนคน MK = ราคาเหมา ¥15,400 + ค่าทางด่วน ¥2,260
 * (ประมาณการของสนามบินคันไซถึงใจกลางโอซาก้า) + ค่าจอดรถสนามบินคันไซ ¥1,000 / 5 คน = Alphard (+¥2,000)
 * Alphard ของ Airport Taxi นั่งได้ 5 คน รวมค่าทางด่วน สนามบินคันไซไม่ได้ระบุจำนวนคนของแท็กซี่มิเตอร์ จึงเว้นช่อง 5 คนไว้
 */
const groupRows = [
  { mode: "ข้อสรุป", p1: "รถไฟ", p2: "รถไฟ", p3: "รถไฟ", p4: "รถไฟ (รถแพงกว่าคนละ ¥3,255)", p5: "รถไฟ (รถแพงกว่าคนละ ¥2,722)" },
  { mode: "Nankai Airport Express (คนละ ¥970)", p1: "¥970", p2: "¥1,940", p3: "¥2,910", p4: "¥3,880", p5: "¥4,850" },
  { mode: "Rapi:t (คนละ ¥1,410)", p1: "¥1,410", p2: "¥2,820", p3: "¥4,230", p4: "¥5,640", p5: "¥7,050" },
  { mode: "แท็กซี่ราคาเหมา MK รวมค่าทางด่วนและค่าจอดรถ", p1: "¥18,660", p2: "¥18,660", p3: "¥18,660", p4: "¥18,660", p5: "¥20,660" },
  { mode: "— MK ต่อคน", p1: "¥18,660", p2: "¥9,330", p3: "¥6,220", p4: "¥4,665", p5: "¥4,132" },
  { mode: "Airport Taxi (ราคาตายตัว รวมค่าทางด่วน)", p1: "¥22,790", p2: "¥22,790", p3: "¥22,790", p4: "¥22,790", p5: "¥22,790" },
  { mode: "แท็กซี่มิเตอร์ (ประมาณ)", p1: "¥23,320", p2: "¥23,320", p3: "¥23,320", p4: "¥23,320", p5: "—" },
];

const kixOptions = [
  { option: "รถไฟ Rapi:t ของ Nankai ไปนัมบะ", time: "34–38 นาที", price: "Digital Ticket ¥1,410", bestFor: "นัมบะ โดทงโบริ" },
  { option: "Nankai Airport Express ไปนัมบะ", time: "ประมาณ 43 นาที", price: "ค่าโดยสารปกติ ¥970", bestFor: "นัมบะโดยไม่ต้องซื้อตั๋วระบุที่นั่ง" },
  { option: "JR Haruka ไปเทนโนจิ", time: "ประมาณ 30 นาที", price: "ราคาพิเศษ ¥1,600", bestFor: "เทนโนจิ อาเบโนะ" },
  { option: "JR Haruka ไปสถานีโอซาก้า", time: "ประมาณ 45–50 นาที", price: "ราคาพิเศษ ¥1,900", bestFor: "อุเมดะ" },
  { option: "JR Kansai Airport Rapid ไปสถานีโอซาก้า", time: "ประมาณ 65–70 นาที", price: "¥1,210", bestFor: "อุเมดะแบบประหยัด ใช้ ICOCA" },
  { option: "JR Haruka ไปชินโอซาก้า", time: "ประมาณ 50 นาที", price: "ราคาพิเศษ ¥1,900", bestFor: "ต่อชินคันเซ็น" },
  { option: "รถบัสลีมูซีนไปนัมบะ (OCAT)", time: "ประมาณ 50 นาที", price: "¥1,400", bestFor: "กระเป๋าหนัก นัมบะ" },
  { option: "รถบัสลีมูซีนไปสถานีโอซาก้า", time: "ประมาณ 60 นาที", price: "¥1,800", bestFor: "กระเป๋าหนัก อุเมดะ" },
  { option: "รถบัสลีมูซีนไปอุเอฮงมาจิ", time: "ประมาณ 55 นาที", price: "¥1,800", bestFor: "อุเอฮงมาจิ ชินไซบาชิ" },
  { option: "รถรับส่งส่วนตัว (Klook)", time: "ถึงหน้าโรงแรม", price: "ราคาต่อคัน ดูบน Klook", bestFor: "ครอบครัว กลุ่ม" },
  { option: "แท็กซี่มิเตอร์ไปเขตคิตะ โอซาก้า", time: "ประมาณ 50 นาที", price: "ประมาณ ¥24,400 รวมค่าทางด่วน", bestFor: "กลุ่ม ถึงหน้าโรงแรม" },
];

const fareRows = [
  { route: "สนามบินคันไซ → นัมบะ", service: "Nankai Airport Express ค่าโดยสารปกติหรือ ICOCA", adult: "¥970", child: "—", source: "Nankai ค้นหาค่าโดยสาร, 2026-12-11" },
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
  { item: "การจอง", value: "ไม่รับจองล่วงหน้า ให้บริการตามลำดับการมาถึง" },
  { item: "จุดขึ้นรถที่สนามบินอิตามิ", value: "ออกจากจุดขึ้นรถบัสหมายเลข 5" },
];

const itmOptions = [
  { option: "รถบัสลีมูซีนไปอุเมดะ", time: "ประมาณ 25–30 นาที", price: "¥650", bestFor: "โรงแรมย่านอุเมดะ สถานีโอซาก้า" },
  { option: "รถบัสลีมูซีนไปนัมบะ", time: "ประมาณ 30 นาที", price: "¥650", bestFor: "นัมบะ โดทงโบริ (จุดขึ้นรถหมายเลข 10)" },
  { option: "รถบัสลีมูซีนไปชินโอซาก้า", time: "ประมาณ 25 นาที", price: "¥510", bestFor: "ต่อชินคันเซ็น" },
  { option: "โมโนเรลไปโฮตารุงาอิเกะ แล้วต่อรถไฟ Hankyu", time: "โมโนเรลประมาณ 3 นาที", price: "ค่าโดยสารโมโนเรล ¥200 ไม่รวมค่าโดยสาร Hankyu", bestFor: "ไปอุเมดะด้วยรถไฟตลอดทาง" },
];

const kyotoRows = [
  { option: "JR Haruka", time: "ประมาณ 75 นาที", price: "เที่ยวเดียวราคาพิเศษ ¥2,700", note: "ตรงถึงสถานีเกียวโต" },
  { option: "รถบัสลีมูซีน", time: "ประมาณ 1 ชั่วโมง 25 นาทีถึง 1 ชั่วโมง 30 นาที", price: "¥2,800", note: "ลงที่สถานีเกียวโต ฝั่งทางออกฮาจิโจ" },
];

const lateRows = [
  { option: "JR Haruka", last: "ประมาณ 22:16 จากสนามบินคันไซ", note: "ถึงสถานีโอซาก้าประมาณ 23:03" },
  { option: "รถบัสลีมูซีนไปนัมบะ (OCAT)", last: "ประมาณ 21:25 อาคารผู้โดยสาร 1", note: "¥1,400" },
  { option: "รถบัสลีมูซีนไปเกียวโต", last: "ประมาณ 23:20 อาคารผู้โดยสาร 1", note: "¥2,800" },
  { option: "รถบัสลีมูซีนไปสถานีโอซาก้า", last: "23:45 อาคารผู้โดยสาร 1", note: "¥1,800 เป็นเที่ยวสุดท้ายที่ใช้ค่าโดยสารปกติ" },
  { option: "รถบัสเที่ยวดึกไปสถานีโอซาก้า", last: "0:15 อาคารผู้โดยสาร 1", note: "ถึงสถานีโอซาก้าประมาณ 1:13 ผู้ใหญ่ ¥2,700 เด็ก ¥1,350 (ตรวจสอบเมื่อ 23 พ.ย.) ไม่รับเงินสด และหากที่นั่งเต็ม จะไม่มีรถบัสเที่ยวเสริม" },
  { option: "รถรับส่งส่วนตัว (Klook)", last: "ทุกเวลา ต้องจองล่วงหน้า", note: "Klook ระบุว่ารถรับส่งส่วนตัวจากสนามบินคันไซให้บริการ 24 ชั่วโมง ราคาต่อคัน จองก่อนเดินทาง" },
  { option: "รถราคาตายตัว (Airport Taxi)", last: "ตลอด 24 ชั่วโมง ต้องจองล่วงหน้า", note: "¥22,790 ไปทุกเขตในเมืองโอซาก้า รวมค่าทางด่วน +¥3,500 ระหว่าง 22:00 ถึง 5:59 การจองช่วง 1:00–4:00 ยกเลิกฟรีได้ถึง 18:00 ของ 2 วันก่อนเท่านั้น" },
  { option: "แท็กซี่ราคาเหมา (MK)", last: "ต้องจองล่วงหน้า", note: "เขตชูโอ (นัมบะ) ¥15,400 เขตคิตะ (อุเมดะ) ¥16,400 ไม่รวมค่าทางด่วนและค่าจอดรถสนามบินคันไซ ¥1,000 รับจองทางโทรศัพท์ 24 ชั่วโมง" },
  { option: "รถบัสเที่ยวดึกไป Nankai นัมบะ", last: "งดเดินรถ", note: "Kansai Airport Transportation ระบุว่าเส้นทางนี้ไม่ได้ให้บริการ" },
  { option: "แท็กซี่", last: "ตลอดคืน", note: "หน้าค่าโดยสารของสนามบินคันไซระบุว่าบวกเพิ่ม 20% ระหว่าง 22:00 ถึง 5:00 ไปนัมบะจึงประมาณ ¥27,530 (ค่าโดยสาร ¥21,060 + 20% บวกค่าทางด่วน ¥2,260)" },
  { option: "Uber, DiDi, GO", last: "ขึ้นกับรถที่อยู่ใกล้", note: "สนามบินคันไซระบุจุดรับผู้โดยสารของแอปเรียกรถไว้ที่อาคารผู้โดยสาร 1 และอาคารผู้โดยสาร 2 ค่าโดยสารแสดงในแอป" },
];

const harukaVsRapitRows = [
  { feature: "ผู้ให้บริการ", haruka: "JR West", rapit: "Nankai (รถไฟเอกชน)" },
  { feature: "ค่าโดยสารเที่ยวเดียว", haruka: "โอซาก้าหรือชินโอซาก้า ¥1,900 เกียวโต ¥2,700 (ราคาพิเศษ)", rapit: "¥1,410 (Digital Ticket)" },
  { feature: "เวลาเดินทาง", haruka: "เทนโนจิ 30 โอซาก้า 45–50 ชินโอซาก้า 50 เกียวโต 75 นาที", rapit: "ถึงนัมบะเร็วสุด 34 นาที" },
  { feature: "ใช้ JR Pass ได้", haruka: "ได้", rapit: "ไม่ได้" },
  { feature: "JR Kansai Area Pass", haruka: "ใช้กับตู้โดยสารแบบไม่ระบุที่นั่งได้", rapit: "ไม่ได้" },
  { feature: "สถานีที่ไปถึงได้โดยไม่ต้องเปลี่ยนขบวน", haruka: "เทนโนจิ โอซาก้า ชินโอซาก้า เกียวโต", rapit: "นัมบะ" },
  { feature: "ตั๋วราคาพิเศษ", haruka: "HARUKA One-way Ticket", rapit: "Rapi:t Digital Ticket" },
];

const destinationRows = [
  { dest: "นัมบะ (โดทงโบริ ชินไซบาชิ)", pick: "รถไฟ Rapi:t ของ Nankai", note: "ตรงถึงเร็วสุด 34 นาที ไม่ต้องเปลี่ยนขบวน" },
  { dest: "อุเมดะ / สถานีโอซาก้า", pick: "Haruka", note: "ตรงถึงประมาณ 45 นาที รถบัสลีมูซีนใช้เวลาประมาณ 60 นาที" },
  { dest: "เทนโนจิ", pick: "Haruka", note: "JR Haruka ตรงถึงประมาณ 30 นาที" },
  { dest: "ชินโอซาก้า", pick: "Haruka", note: "ตรงถึงประมาณ 50 นาที เหมาะสำหรับต่อชินคันเซ็น" },
  { dest: "อุเอฮงมาจิ", pick: "รถบัสลีมูซีน", note: "ประมาณ 55 นาที ไม่ต้องเปลี่ยนรถไฟ ¥1,800" },
  { dest: "เกียวโต", pick: "Haruka", note: "ตรงถึงประมาณ 75 นาที ไม่ต้องเปลี่ยนขบวน (เที่ยวเดียวราคาพิเศษ ¥2,700 หรือใช้ JR Pass)" },
];

const harukaPoints = [
  {
    title: "ใช้ JR Pass ได้",
    desc: "Haruka ให้บริการโดย JR West และใช้ Japan Rail Pass ได้ ผู้ถือพาสจองที่นั่งได้ที่สำนักงานจำหน่ายตั๋ว JR ที่สถานีคันไซแอร์พอร์ต ซึ่ง JR West ระบุว่าเปิด 5:30 ถึง 23:00",
  },
  {
    title: "ไปตรงถึงโอซาก้า เกียวโต และชินโอซาก้า",
    desc: "Haruka วิ่งตรงจากสนามบินคันไซไปเทนโนจิ (ประมาณ 30 นาที) สถานีโอซาก้า (ประมาณ 45–50 นาที) ชินโอซาก้า (ประมาณ 50 นาที) และเกียวโต (ประมาณ 75 นาที) หากเดินทางต่อไปเกียวโตหรือขึ้นชินคันเซ็นที่ชินโอซาก้า นั่งรถไฟขบวนเดิมได้ตลอดเส้นทางโดยไม่ต้องเปลี่ยนขบวน",
  },
  {
    title: "ตั๋วเที่ยวเดียวราคาพิเศษสำหรับนักท่องเที่ยวต่างชาติ",
    desc: "HARUKA One-way Ticket ของ JR West สำหรับผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะผู้พำนักระยะสั้น (Temporary Visitor) JR West ระบุว่าซื้อในญี่ปุ่นไม่ได้ จึงควรเตรียมไว้ก่อนเดินทาง บัตร ICOCA ต้องซื้อแยกจากเครื่องขายตั๋วที่สถานี",
  },
  {
    title: "ช่วงกลางวันมีทุก 30 ถึง 40 นาที",
    desc: "สนามบินคันไซระบุว่ามีรถไฟ 1 ขบวนทุก 30 ถึง 40 นาทีระหว่าง 9:00 ถึง 20:00 และนอกช่วงเวลาดังกล่าวมีรถไฟชั่วโมงละ 1 ขบวน ขบวนแรกออกประมาณ 6:31 ในวันธรรมดา และ 6:40 ในวันหยุดสุดสัปดาห์และวันหยุดนักขัตฤกษ์ ขบวนสุดท้ายประมาณ 22:16",
  },
];

const rapiTPoints = [
  {
    title: "ไปนัมบะได้เร็วที่สุด",
    desc: "Nankai ระบุว่าขบวนที่เร็วที่สุดใช้เวลา 34 นาทีระหว่างสนามบินคันไซกับนัมบะ สถานีนัมบะสะดวกสำหรับไปย่านโดทงโบริและชินไซบาชิ และเป็นหนึ่งในสองย่านศูนย์กลางของโอซาก้าคู่กับอุเมดะ",
  },
  {
    title: "ใช้ JR Pass ไม่ได้",
    desc: "Rapi:t ให้บริการโดยบริษัทรถไฟเอกชน Nankai ไม่ใช่ JR จึงใช้ JR Pass ไม่ได้ Nankai ขาย Rapi:t Digital Ticket ที่รวมค่าโดยสารและตั๋วด่วนพิเศษ ใช้ได้เฉพาะวันที่เลือก และขอคืนเงินในแอปได้จนถึง 5 นาทีก่อนรถออกหากยังไม่ได้ใช้",
  },
  {
    title: "ที่นั่ง 2 ประเภท ใช้เวลาเดินทางเท่ากัน",
    desc: "ผู้โดยสาร Rapi:t ทุกคนต้องมีตั๋วด่วนพิเศษเพิ่มจากค่าโดยสาร ผู้ใหญ่ ¥700 สำหรับ Regular Seat หรือ ¥910 สำหรับ Super Seat มีค่าธรรมเนียมเพิ่ม ¥300 หากซื้อบนรถไฟ หรือได้ส่วนลด ¥150 เมื่อซื้อผ่านบริการ Ticketless ของ Nankai ที่นั่งทั้งสองประเภทอยู่ในขบวนเดียวกัน ผู้ที่เลือก Super Seat จึงได้พื้นที่มากขึ้น แต่ไม่ได้ถึงเร็วขึ้น",
  },
];

const tips = [
  {
    title: "สนามบินคันไซอยู่บนเกาะเทียม ควรเผื่อเวลา",
    desc: "สนามบินนานาชาติคันไซสร้างบนเกาะเทียมที่ถมทะเลนอกชายฝั่งโอซาก้า ทั้งรถยนต์และรถไฟต้องข้ามสะพานเดียวกัน เมื่อเดินทางกลับไปขึ้นเครื่องควรเผื่อเวลาไว้",
  },
  {
    title: "ตรวจสอบว่าเที่ยวบินของคุณมาถึงอาคารผู้โดยสารใด",
    desc: "รถบัสลีมูซีนจอดที่อาคารผู้โดยสาร 2 ก่อน แล้วจึงจอดที่อาคารผู้โดยสาร 1 ประมาณ 15 นาทีต่อมา เวลาในคู่มือนี้เป็นเวลาของอาคารผู้โดยสาร 1 หากเที่ยวบินมาถึงอาคารผู้โดยสาร 2 ต้องขึ้นรถบัสก่อนเวลาที่ระบุ",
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
    q: "จากสนามบินคันไซไปโอซาก้า วิธีไหนดีที่สุด",
    a: "การเดินทางไปโรงแรมส่วนใหญ่ด้วยรถไฟสะดวกที่สุด ไปนัมบะ รถไฟ Rapi:t ของ Nankai เร็วสุด 34 นาที ¥1,410 ด้วย Rapi:t Digital Ticket ไปสถานีโอซาก้า (อุเมดะ) หรือชินโอซาก้า JR Haruka ประมาณ 45 ถึง 50 นาที ¥1,900 ด้วย HARUKA One-way Ticket รถบัสลีมูซีนไปนัมบะ (OCAT) ¥1,400 ไปสถานีโอซาก้าหรือยูนิเวอร์แซล สตูดิโอ เจแปน ¥1,800 โดยเก็บกระเป๋าใต้ท้องรถ",
  },
  {
    q: "จากสนามบินคันไซไปนัมบะ วิธีไหนถูกที่สุด",
    a: "Nankai Airport Express ค่าโดยสารปกติ ¥970 ใช้เวลาประมาณ 43 นาที ไม่ต้องซื้อตั๋วระบุที่นั่งและใช้ ICOCA ได้ Rapi:t แพงกว่า ¥440 ที่ ¥1,410 ด้วย Digital Ticket และเร็วกว่าประมาณ 9 นาที รถบัสลีมูซีนไป OCAT ¥1,400 ประมาณ 50 นาที",
  },
  {
    q: "รถรับส่งส่วนตัวจากสนามบินในโอซาก้าราคาเท่าไร",
    a: "คิดราคาต่อคัน ไม่ใช่ต่อคน แท็กซี่ราคาเหมาของ MK จากสนามบินคันไซไปเขตชูโอ (นัมบะ) ¥15,400 และเขตคิตะ (อุเมดะ) ¥16,400 ไม่รวมค่าทางด่วนและค่าจอดรถ ¥1,000 รวมแล้วไปนัมบะประมาณ ¥18,660 ราคาตายตัวของ Airport Taxi ไปทุกเขตในเมืองโอซาก้า ¥22,790 รวมค่าทางด่วน ส่วนแท็กซี่มิเตอร์ประมาณ ¥23,320 สำหรับ 4 คน MK ตกคนละประมาณ ¥4,665 เทียบกับ Rapi:t คนละ ¥1,410 รถจึงให้ความสะดวกถึงหน้าโรงแรม แต่ไม่ได้ช่วยประหยัด",
  },
  {
    q: "ถ้าเครื่องลงสนามบินคันไซตอนดึก ควรเดินทางอย่างไร",
    a: "Haruka ขบวนสุดท้ายออกประมาณ 22:16 (ถึงสถานีโอซาก้าประมาณ 23:03) หลังจากรถไฟหยุดให้บริการ รถบัสลีมูซีนไปสถานีโอซาก้าออก 23:45 (¥1,800) และรถบัสเที่ยวดึกที่ไม่รับชำระด้วยเงินสดออก 0:15 (¥2,700 ถึงประมาณ 1:13) รถบัสไปเกียวโตเที่ยวสุดท้าย 23:20 หลังจากนั้นต้องใช้รถที่จองไว้ก่อนเดินทาง (Airport Taxi บวกเพิ่ม ¥3,500 ระหว่าง 22:00 ถึง 5:59) หรือแท็กซี่ ซึ่งคิดค่าโดยสารเพิ่ม 20% ระหว่าง 22:00 ถึง 5:00 รถรับส่งแบบร่วมโดยสาร เช่น Green Tomato รับเฉพาะเที่ยวบินที่ลงถึง 20:30",
  },
  {
    q: "เดินทางจากสนามบินคันไซไปสนามบินอิตามิอย่างไร",
    a: "นั่งรถบัสลีมูซีนสายตรง ประมาณ 1 ชั่วโมง 10 ถึง 15 นาที ผู้ใหญ่ ¥2,200 ออกจากอาคารผู้โดยสาร 1 สนามบินคันไซวันละ 8 เที่ยว (เที่ยวสุดท้าย 19:10) ไม่รับจอง แท็กซี่ประมาณ ¥28,630 รวมค่าทางด่วน จากสนามบินอิตามิเข้าเมือง รถบัสไปอุเมดะหรือนัมบะ ¥650 ประมาณ 30 นาที",
  },
];

const ninjaWifi = pocketWifi("ninja-wifi");

const arrivalPrep = [
  withKlookLocale(osakaAirportArrivalPrep[0], LOCALE, {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ดูจุดขึ้นรถบัส วิธีเปลี่ยนชานชาลา และแผนที่ไปโรงแรมได้ทั้งหมดผ่านโทรศัพท์มือถือ ติดตั้งไว้ก่อนเดินทาง แล้วจะใช้อินเทอร์เน็ตมือถือได้ทันทีที่ผ่านศุลกากร",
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
    why: "สำหรับเที่ยวชมเมืองหลังเดินทางถึงโอซาก้า ใช้กับ Osaka Metro รถบัสในเมือง และสถานที่ท่องเที่ยวกว่า 40 แห่งได้ แต่ใช้กับรถไฟสนามบินทั้งสองสายและยูนิเวอร์แซล สตูดิโอ เจแปนไม่ได้",
  }),
  withKlookLocale(osakaAirportArrivalPrep[2], LOCALE, {
    label: "JR Kansai Area Pass",
    ctaLabel: "ดู JR Kansai Area Pass →",
    why: "ควรเทียบราคาหากจะนั่ง JR ไปเกียวโต นาระ หรือฮิเมจิด้วย เพราะพาสของ JR West ใช้กับตู้โดยสารแบบไม่ระบุที่นั่งของ Haruka ได้",
  }),
  withKlookLocale(osakaAirportArrivalPrep[3], LOCALE, {
    label: "โรงแรมย่านอุเมดะ",
    ctaLabel: "ดูโรงแรมย่านอุเมดะบน Klook →",
    why: "Haruka จอดที่สถานีโอซาก้า ผู้ที่พักย่านอุเมดะจึงเดินทางจากสนามบินคันไซด้วยรถไฟได้โดยไม่ต้องเปลี่ยนขบวน และรถบัสลีมูซีนจากสนามบินอิตามิก็จอดในย่านเดียวกัน",
  }),
  withKlookLocale(osakaAirportArrivalPrep[4], LOCALE, {
    label: "โรงแรมย่านนัมบะ",
    ctaLabel: "ดูโรงแรมย่านนัมบะบน Klook →",
    why: "Rapi:t มีสถานีปลายทางที่นี่ ผู้ที่พักย่านนัมบะจึงไม่ต้องเปลี่ยนขบวนหลังนั่งเครื่องบินมานาน",
  }),
  withKlookLocale(osakaAirportArrivalPrep[5], LOCALE, {
    label: "โรงแรมใกล้ยูนิเวอร์แซล สตูดิโอ เจแปน (ยูนิเวอร์แซล ซิตี้)",
    ctaLabel: "ดูโรงแรมย่านยูนิเวอร์แซล ซิตี้บน Klook →",
    why: "เหมาะหากสวนสนุกคือเป้าหมายของทริป จากสถานียูนิเวอร์แซล ซิตี้ เดินไปประตูสวนสนุกประมาณ 5 นาที",
  }),
  withKlookLocale(osakaAirportArrivalPrep[6], LOCALE, {
    label: "ทัวร์อาหารโอซาก้า",
    ctaLabel: "ดูทัวร์อาหารโอซาก้า →",
    why: "แผนสำหรับเย็นวันแรกนอกถนนโดทงโบริสายหลัก โดยไม่ต้องวางเส้นทางเอง",
  }),
  withKlookLocale(osakaAirportArrivalPrep[7], LOCALE, {
    label: "ทัวร์เกียวโตและนาระ 1 วัน",
    ctaLabel: "ดูทัวร์ 1 วัน →",
    why: "ทัวร์พร้อมไกด์ออกเดินทางจากโอซาก้า เที่ยววัดคิโยมิสึ ศาลเจ้าฟูชิมิอินาริ และสวนนาระ โดยจองเพียงครั้งเดียว",
  }),
  withKlookLocale(luggageDeliveryCards.osakaAirportTransfer, LOCALE, {
    label: "ส่งกระเป๋าไปสนามบินคันไซ",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "วิธีใช้บริการจัดส่งกระเป๋าเดินทาง (ภาษาอังกฤษ) →" },
    ctaLabel: "ดูบริการส่งกระเป๋า →",
    why: "สำหรับเที่ยวบินขากลับ ฝากกระเป๋าที่โรงแรมในโอซาก้าหรือเกียวโตแล้วไปรับที่สนามบินคันไซ เช้าวันสุดท้ายจึงไม่ต้องลากกระเป๋าขึ้นรถไฟ ตรวจสอบในหน้าจองว่าโรงแรมของคุณอยู่ในพื้นที่ให้บริการหรือไม่ และเวลาปิดรับฝากกระเป๋า",
  }),
];

const stayAreas = [
  withKlookLocale(osakaAirportStayAreas[0], LOCALE, {
    area: "นัมบะ",
    why: "รถไฟ Rapi:t ของ Nankai วิ่งจากสนามบินคันไซมาถึงที่นี่ในประมาณ 40 นาที โดยไม่ต้องเปลี่ยนขบวน",
  }),
  withKlookLocale(osakaAirportStayAreas[1], LOCALE, {
    area: "เทนโนจิ",
    why: "สถานีแรกในตัวเมืองที่ JR Haruka จอด ใช้เวลาจากสนามบินคันไซ 30 นาที และใช้ JR Pass ได้",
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
            วิธีที่ถูกที่สุดและเร็วที่สุดจากสนามบินคันไซ (KIX) และสนามบินอิตามิไปนัมบะ อุเมดะ ชินโอซาก้า USJ และเกียวโต รวมไว้ในตารางเดียว แล้วเทียบรถรับส่งส่วนตัว แท็กซี่ราคาเหมา รถรับส่งแบบร่วมโดยสาร และแอปเรียกรถ พร้อมค่าใช้จ่ายสำหรับ 1 ถึง 5 คน
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ตารางเปรียบเทียบการเดินทางจากสนามบินไปยังแต่ละจุดหมาย", "เทียบรถรับส่งส่วนตัว แท็กซี่ และรถไฟ"].map((t) => (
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
          <strong>จากสนามบินคันไซไปนัมบะ Nankai Airport Express ถูกที่สุด ¥970 ประมาณ 43 นาที และ Rapi:t เร็วที่สุด เร็วสุด 34 นาที ¥1,410</strong> ไปอุเมดะด้วย JR Haruka ¥1,900 ประมาณ 47 นาที และจากสนามบินอิตามิ รถบัสไปอุเมดะ ¥650{" "}<strong>รถที่จองล่วงหน้าคิดราคาต่อคัน</strong> แท็กซี่ราคาเหมาของ MK ไปนัมบะรวมค่าทางด่วนและค่าจอดรถที่สนามบินแล้วประมาณ ¥18,660 และราคาตายตัวของ Airport Taxi ไปทุกเขตในเมืองโอซาก้า ¥22,790{" "}<strong>แม้ไป 4 คน (คนละประมาณ ¥4,665 เทียบกับ Rapi:t ¥1,410) รถไฟก็ยังถูกกว่า ควรจองรถเมื่อไป 3 คนขึ้นไปพร้อมกระเป๋าใบใหญ่ มีเด็กเล็ก หรือเครื่องลงหลัง 22:00</strong>
        </p>
        <p className={styles.bodyText}>
          หากเที่ยวบินมาถึงช่วงดึก Haruka ขบวนสุดท้ายออกประมาณ 22:16 และรถบัสเที่ยวสุดท้ายไปสถานีโอซาก้าออก 0:15 (ไม่รับเงินสด) หลังจากนั้นต้องใช้รถที่จองล่วงหน้าหรือแท็กซี่ที่บวกเพิ่ม 20% ค่าโดยสารของ Nankai, JR West, สนามบินคันไซ, Kansai Airport Transportation, MK และ Airport Taxi ตรวจสอบซ้ำเมื่อ {dateLabel(R05_CHECKED, LOCALE)} ส่วนรถบัสสนามบินอิตามิตรวจสอบเมื่อ {CHECKED}
        </p>

        <section className={styles.comparisonSection} id="by-destination">
          <span className={styles.sectionLabel}>สนามบิน × ปลายทาง</span>
          <h2 className={styles.sectionTitle}>จากสนามบินคันไซไปโอซาก้า วิธีไหนดีที่สุด</h2>
          <p className={styles.bodyText}>
            นั่ง Rapi:t ไปนัมบะ และนั่ง Haruka ไปอุเมดะ ชินโอซาก้า หรือเกียวโต หากจะไป USJ หรือมีกระเป๋าเดินทางใบใหญ่ แนะนำให้นั่งรถบัสลีมูซีน และหากไปเป็นกลุ่มพร้อมกระเป๋าหรือเครื่องลงหลังเที่ยงคืน ให้จองรถไว้ล่วงหน้า ดูสนามบินที่คุณเดินทางไปถึงและย่านที่พักของคุณในตารางด้านล่าง แถวแรกคือข้อสรุป และคอลัมน์สุดท้ายแสดงตัวเลือกการเดินทางเมื่อเที่ยวบินมาถึงช่วงดึก
          </p>
          <SimpleTable
            head={["สนามบิน → ย่าน", "เร็วที่สุด", "เวลา", "ค่าโดยสารผู้ใหญ่", "ถูกที่สุด", "เที่ยวบินมาถึงช่วงดึก"]}
            rows={answerRows.map((r) => [r.route, r.fastest, r.time, r.fare, r.cheapest, r.late])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-12-11 (Rapi:t, ค่าโดยสารปกติของ Nankai, Haruka, รถบัสลีมูซีนจากสนามบินคันไซ และตารางค่าแท็กซี่ของสนามบินคันไซ ส่วน JR Rapid และรถบัสสนามบินอิตามิ 2026-11-23) เป็นค่าโดยสารเที่ยวเดียวสำหรับผู้ใหญ่ ค่าโดยสาร Haruka เป็นราคา HARUKA One-way Ticket ของ JR West สำหรับผู้ถือหนังสือเดินทางต่างประเทศที่ได้รับอนุญาตให้พำนักระยะสั้น ซึ่งซื้อในญี่ปุ่นไม่ได้ ระยะเวลาเดินทางด้วยรถบัสนับจากอาคารผู้โดยสาร 1 และอาจนานขึ้นหากการจราจรติดขัด ค่าแท็กซี่เป็นราคาประมาณที่รวมค่าทางด่วนแล้ว ตามข้อมูลของสนามบินคันไซ แหล่งข้อมูล:{" "}
            {OFFICIAL_SOURCES.map((s, i) => (
              <span key={s.url}>
                {ext(s.url, s.name)}
                {i < OFFICIAL_SOURCES.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              รถรับส่งแบบร่วมโดยสารจากสนามบินคันไซไปโอซาก้าบน Klook →
            </KlookLink>
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              รถรับส่งส่วนตัวจากสนามบินคันไซ (ทุกเวลา) บน Klook →
            </KlookLink>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ตั๋ว Haruka บน Klook →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ตั๋ว Rapi:t บน Klook →
            </KlookLink>
            <KlookLink href={ESIM_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              eSIM ญี่ปุ่นใช้ได้ทันทีที่สนามบิน →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            ควรจองอะไรก่อนเดินทางถึง
          </h3>
          <p className={styles.bodyText}>
            สิ่งที่ควรเตรียมก่อนออกเดินทางมีสองอย่าง ได้แก่ ตั๋วระบุที่นั่งและอินเทอร์เน็ตมือถือ HARUKA One-way Ticket ไม่ขายในญี่ปุ่น และ eSIM ที่ติดตั้งก่อนบินจะใช้งานได้ตั้งแต่ที่จุดขึ้นรถบัส รถรับส่งส่วนตัวเหมาะกับกลุ่มหรือผู้ที่เที่ยวบินมาถึงช่วงดึก หากยังไม่ได้จองโรงแรม ให้เลือกย่านที่พักตามเส้นทางรถไฟจากสนามบินก่อน{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>พักที่ไหนในโอซาก้า (ภาษาอังกฤษ)</Link> เทียบนัมบะ (Rapi:t) กับอุเมดะและชินโอซาก้า (HARUKA)
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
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
              <span className={styles.sameDayWhy}>เดินทางจากสนามบินคันไซไปนัมบะได้โดยไม่ต้องเปลี่ยนขบวน เหมาะกับผู้ที่พักโรงแรมย่านนัมบะหรือชินไซบาชิ</span>
              <span className={styles.sameDayCta}>ดูตั๋ว Rapi:t →</span>
            </KlookLink>
            <KlookLink href={LIMO_NEXT_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>สนามบินคันไซ → จุดจอดใกล้โรงแรม</span>
              <span className={styles.sameDayTitle}>{"รถบัสลีมูซีนสนามบินคันไซ (เที่ยวเดียว)"}</span>
              <span className={styles.sameDayWhy}>นั่งรถบัสไปสถานีโอซาก้า นัมบะ เกียวโต และยูนิเวอร์แซล สตูดิโอ เจแปน ไม่ต้องขนกระเป๋าเปลี่ยนขบวนรถไฟ</span>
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
            ลิงก์ด้านบนจะพาคุณไปยัง Klook ซึ่งจ่ายค่าคอมมิชชันให้เราโดยที่คุณไม่ต้องจ่ายเพิ่ม ราคาและจำนวนที่นั่งว่างเป็นไปตามข้อมูลบน Klook จึงควรตรวจสอบหน้าจองตามวันที่เดินทาง
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ถูกที่สุด</span>
          <h2 className={styles.sectionTitle}>จากสนามบินคันไซไปนัมบะ วิธีไหนถูกที่สุด</h2>
          <p className={styles.bodyText}>
            Nankai Airport Express ถูกที่สุด ค่าโดยสารปกติ ¥970 ประมาณ 43 นาที ไม่ต้องซื้อตั๋วระบุที่นั่งและใช้ ICOCA ได้ Rapi:t แพงกว่า ¥440 ที่ ¥1,410 ด้วย Digital Ticket แต่ได้ที่นั่งจองและเร็วกว่าประมาณ 9 นาที ส่วนรถบัสลีมูซีนไป OCAT ¥1,400 ประมาณ 50 นาที ไปอุเมดะ JR Kansai Airport Rapid ถูกที่สุดที่ ¥1,210 ประมาณ 65 ถึง 70 นาที และผู้ถือ JR Pass นั่ง Haruka ได้โดยไม่ต้องจ่ายเพิ่ม ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-12-11 จาก{" "}{ext(OFFICIAL_SOURCES[7].url, "ระบบค้นหาค่าโดยสารของ Nankai")} (สนามบินคันไซ–นัมบะ 42.8 กม.) และ {ext(OFFICIAL_SOURCES[2].url, "หน้าข้อมูลรถไฟของสนามบินคันไซ")}
          </p>
          <p className={styles.bodyText}>
            JR Rapid จอดหลายสถานี และเริ่มมีผู้โดยสารหนาแน่นตั้งแต่สถานีฮิเนโนะและเทนโนจิ หากมีกระเป๋าใบใหญ่ Haruka หรือรถบัสจะสะดวกกว่า เมื่อเดินทางถึงตัวเมืองแล้ว{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>คู่มือการเดินทางในโอซาก้า (ภาษาอังกฤษ)</Link> อธิบายรถไฟใต้ดินและพาสรายวัน
          </p>
        </section>

        {/* R05 (2026-12-22): every transfer mode in one table, then the group-size break-even */}
        <section className={styles.comparisonSection} id="door-to-door">
          <span className={styles.sectionLabel}>รถรับส่งส่วนตัว รถรับส่งแบบร่วมโดยสาร แท็กซี่ และรถไฟ</span>
          <h2 className={styles.sectionTitle}>รถรับส่งส่วนตัวจากสนามบินในโอซาก้าราคาเท่าไร</h2>
          <p className={styles.bodyText}>
            รถรับส่งส่วนตัวคิดราคาต่อคัน แท็กซี่ราคาเหมาของ MK จากสนามบินคันไซไปเขตชูโอ (นัมบะ) ¥15,400 และเขตคิตะ (อุเมดะ) ¥16,400 ไม่รวมค่าทางด่วน ส่วนราคาตายตัวของ Airport Taxi ไปทุกเขตในเมืองโอซาก้า ¥22,790 รวมค่าทางด่วนแล้ว รถรับส่งแบบร่วมโดยสารคิดต่อคน (ไปโรงแรมในโอซาก้า ¥8,800 ไปเกียวโต ¥4,300) และรถไฟหรือรถบัสคนละ ¥650 ถึง ¥2,800
          </p>
          <SimpleTable
            head={["วิธีเดินทาง", "สนามบินคันไซ → นัมบะ", "สนามบินคันไซ → อุเมดะ", "สนามบินคันไซ → เกียวโต", "สนามบินอิตามิ → อุเมดะ", "กระเป๋า", "เที่ยวบินมาถึงช่วงดึก"]}
            rows={transferRows.map((r) => [r.mode, r.namba, r.umeda, r.kyoto, r.itami, r.bags, r.late])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {R05_CHECKED} จาก {ext(OFFICIAL_SOURCES[8].url, "หน้าแท็กซี่ของสนามบินคันไซ")} (ค่าแท็กซี่มิเตอร์รวมค่าทางด่วน บวกเพิ่ม 20% ตอนกลางคืน ตัวอย่างราคาไปเกียวโตของ MK รถรับส่ง Yasaka และจุดรับผู้โดยสารของแอปเรียกรถ){" "}{ext(MK_URL, "ตารางราคาเหมารถรับส่งสนามบินของ MK")} (เที่ยวเดียวต่อคัน ไม่รวมค่าทางด่วน ค่าจอดรถ ¥1,000 เมื่อรับที่สนามบินคันไซ และ ¥300 ที่สนามบินอิตามิ){" "}{ext(airportTaxiSources.rates, "ตารางราคาของ Airport Taxi")} (ต่อคัน รวมค่าทางด่วน){" "}{ext(OFFICIAL_SOURCES[6].url, "Green Tomato")}, {ext(OFFICIAL_SOURCES[3].url, "Kansai Airport Transportation")}, {ext(OFFICIAL_SOURCES[1].url, "Nankai")} และ {ext(OFFICIAL_SOURCES[0].url, "JR West")} ราคาบน Klook เปลี่ยนตามวันที่และขนาดรถ และค่าโดยสารของแอปเรียกรถกำหนดในแอป จึงไม่ได้ระบุไว้ที่นี่
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-transfer-table">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              จองรถรับส่งส่วนตัวจากสนามบินคันไซบน Klook →
            </KlookLink>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              รถรับส่งแบบร่วมโดยสารจากสนามบินคันไซบน Klook →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi: สนามบินคันไซไปโอซาก้า คันละ ¥22,790 →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.86rem", color: "var(--text-muted)" }}>
            Alphard ของ Airport Taxi นั่งได้สูงสุด 5 คน กระเป๋าเดินทาง 1–4 ใบ คนขับรอที่สนามบินฟรี 30 นาที ยกเลิกฟรีได้ถึง 18:00 ตามเวลาญี่ปุ่นของวันก่อนเดินทาง และช่วง 22:00–5:59 บวกเพิ่ม {AT_NIGHT} ไม่มีที่นั่งเด็ก ครอบครัวที่มีเด็กเล็กจึงควรสอบถามจากหน้ารายการของ Klook หรือ MK (ลิงก์พันธมิตร)
          </p>
          <p className={styles.bodyText}>
            พักใกล้สวนสนุกใช่ไหม{" "}
            <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={linkStyle}>คู่มือโรงแรมใกล้ USJ (ภาษาอังกฤษ)</Link> มีข้อมูลรถบัสสายตรงจากสนามบินคันไซไปยูนิเวอร์แซล ซิตี้
          </p>
        </section>

        <section className={styles.comparisonSection} id="taxi-worth-it">
          <span className={styles.sectionLabel}>ตามจำนวนคน</span>
          <h2 className={styles.sectionTitle}>นั่งแท็กซี่จากสนามบินคันไซไปนัมบะคุ้มไหม</h2>
          <p className={styles.bodyText}>
            หากดูที่ราคา ไม่คุ้ม รถไฟถูกกว่าในทุกจำนวนคน ไป 4 คน รถราคาเหมาของ MK ไปนัมบะตกคนละประมาณ ¥4,665 (รวมค่าทางด่วนและค่าจอดรถ ¥18,660) เทียบกับ Rapi:t ¥1,410 รถจึงแพงกว่าคนละประมาณ ¥3,255 แต่คุ้มที่จะจ่ายเพิ่มหากมีกระเป๋าใบใหญ่ มีเด็กเล็ก โรงแรมอยู่ไกลสถานี หรือเครื่องลงหลัง 22:00 ซึ่งแท็กซี่จากจุดขึ้นรถบวกเพิ่ม 20%
          </p>
          <SimpleTable
            head={["สนามบินคันไซ → นัมบะ รวมทั้งกลุ่ม", "1 คน", "2 คน", "3 คน", "4 คน", "5 คน"]}
            rows={groupRows.map((r) => [r.mode, r.p1, r.p2, r.p3, r.p4, r.p5])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {R05_CHECKED} เป็นค่าโดยสารผู้ใหญ่ ราคา MK = ราคาเหมาไปเขตชูโอ ¥15,400 + ค่าทางด่วน ¥2,260 (ประมาณการของสนามบินคันไซถึงใจกลางโอซาก้า) + ค่าจอดรถสนามบินคันไซ ¥1,000 สำหรับ 5 คนใช้ Alphard ของ MK (+¥2,000) แท็กซี่มิเตอร์ = ราคาประมาณรวมค่าทางด่วนช่วงกลางวันของสนามบินคันไซ แหล่งข้อมูล:{" "}{ext(MK_URL, "MK")}, {ext(airportTaxiSources.rates, "Airport Taxi")}, {ext(OFFICIAL_SOURCES[8].url, "สนามบินคันไซ")}, {ext(OFFICIAL_SOURCES[7].url, "Nankai ค้นหาค่าโดยสาร")}, {ext(OFFICIAL_SOURCES[1].url, "Nankai Rapi:t")}
          </p>
          <p className={styles.bodyText}>
            ไปเกียวโตส่วนต่างจะแคบลง HARUKA One-way Ticket 4 ใบ ¥10,800 รถรับส่งแบบร่วมโดยสาร Yasaka 4 ที่นั่ง ¥17,200 และราคาเหมาของ MK ไปสถานีเกียวโต (ทางออกฮาจิโจ) เริ่มต้น ¥23,800 บวกค่าทางด่วน ¥4,360 และค่าจอดรถ ¥1,000 ตกคนละประมาณ ¥7,290 สนามบินอิตามิเป็นสนามบินเดียวที่ค่ารถใกล้เคียงรถบัส MK ไปเขตคิตะ (อุเมดะ) ¥5,700 บวกค่าทางด่วนและค่าจอดรถ ¥300 เทียบกับรถบัสคนละ ¥650 อีกทางเลือกหนึ่งคือส่งกระเป๋าล่วงหน้า ดู{" "}
            <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>คู่มือส่งกระเป๋าในญี่ปุ่น (ภาษาอังกฤษ)</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-group-table">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              รถรับส่งส่วนตัวจากสนามบินคันไซสำหรับครอบครัว (Klook) →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ตั๋ว Rapi:t บน Klook →
            </KlookLink>
          </div>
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
            หากพักย่านนัมบะให้นั่งรถไฟ Rapi:t ของ Nankai และหากพักย่านอุเมดะ เทนโนจิ หรือชินโอซาก้าให้นั่ง JR Haruka รถบัสลีมูซีนเหมาะกับกระเป๋าหนัก ส่วนแท็กซี่ไปส่งถึงหน้าโรงแรมได้ แต่ค่าโดยสารสูง
          </p>
          <SimpleTable
            head={["วิธีเดินทาง", "เวลา", "ราคาผู้ใหญ่", "เหมาะกับ"]}
            rows={kixOptions.map((r) => [r.option, r.time, r.price, r.bestFor])}
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-11-23 (ค่าโดยสารเที่ยวเดียวผู้ใหญ่จาก Nankai, JR West, สนามบินคันไซ และ Kansai Airport Transportation ส่วนตารางค่าแท็กซี่ของสนามบินคันไซ {TAXI_CHECKED}) ราคาพิเศษของ Haruka เป็นราคา HARUKA One-way Ticket ของ JR West สำหรับนักท่องเที่ยวต่างชาติที่เข้าเงื่อนไข เวลาอาจนานขึ้นเมื่อรถติด
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตามจุดหมาย</span>
          <h2 className={styles.sectionTitle}>ควรนั่งรถไฟจากสนามบินสายไหนให้เหมาะกับย่านที่พัก</h2>
          <p className={styles.bodyText}>
            เลือกรถไฟที่จอดที่สถานีใกล้โรงแรม เพราะการขนกระเป๋าเปลี่ยนขบวนรถไฟเหนื่อยกว่าการนั่งรถไฟนานขึ้นอีกไม่กี่นาที ยังไม่ได้จองที่พักใช่ไหม{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>พักที่ไหนในโอซาก้า (ภาษาอังกฤษ)</Link>{" "}
            เทียบแต่ละย่านตามสถานีที่รถไฟจากสนามบินจอด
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
          intro="เมื่อเลือกวิธีเดินทางจากสนามบินแล้ว ควรเตรียมสิ่งต่อไปนี้ไว้ด้วย คู่มือเลือกที่พักด้านล่างเปรียบเทียบย่านที่พักตามเส้นทางรถไฟและการเดินทางจากสนามบิน"
          items={arrivalPrep}
        />
        <p className={styles.bodyText}>
          ยังเลือกย่านที่พักไม่ได้ใช่ไหม ดู{" "}
          <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>พักที่ไหนในโอซาก้า (ภาษาอังกฤษ)</Link> แล้ววางแผนการเดินทางด้วย{" "}
          <Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโอซาก้า 2 วัน (ภาษาอังกฤษ)</Link> หรือ{" "}
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโอซาก้าและเกียวโต 3 วัน (ภาษาอังกฤษ)</Link> สำหรับทริป 5 วันที่เดินทางเข้าและออกญี่ปุ่นผ่านสนามบินคันไซ โดยแวะโกเบในขากลับ ดู{" "}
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
            rows={fareRows.map((r) => [r.route, r.service, r.adult, r.child, r.source.includes("2026-") ? r.source : `${r.source}, ${CHECKED}`])}
          />
          <p className={styles.bodyText} style={note}>
            หน้าเว็บของ JR West ระบุว่าราคาเปลี่ยนสำหรับตั๋วที่ขายตั้งแต่ 1 พฤศจิกายน 2026 หากไม่ใช้ Digital Ticket ค่าโดยสาร Rapi:t คิดจากค่าโดยสารปกติบวกค่าตั๋วรถไฟด่วนพิเศษสำหรับผู้ใหญ่ ¥700 และ สำหรับ Nankai Airport Express ผู้โดยสารจ่ายเพียงค่าโดยสารปกติ (¥970 จากระบบค้นหาค่าโดยสารของ Nankai เมื่อ 2026-12-11) ดังนั้นหากซื้อตั๋วกระดาษ Rapi:t จะเป็น ¥1,670 ตารางนี้ไม่ได้ใส่ค่าโดยสารปกติของ Haruka เพราะตรวจสอบข้อมูลจาก JR West ไม่ได้ในวันที่ตรวจสอบ ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-12-11 จาก{" "}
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
            นั่ง Rapi:t ไปนัมบะ และนั่ง Haruka ไปจุดหมายอื่นทั้งหมดในรายการนี้ รถไฟทั้งสองสายไม่ได้จอดที่สถานีเดียวกันในตัวเมือง จึงเลือกตามที่ตั้งโรงแรม ไม่ใช่ตามค่าโดยสาร ดูรายละเอียดทั้งหมดใน{" "}
            <Link href="/th/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>เทียบ HARUKA กับ Nankai Rapi:t</Link>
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
          <h2 className={styles.sectionTitle}>ตั๋ว Haruka ราคาพิเศษคุ้มไหม</h2>
          <p className={styles.bodyText}>
            คุ้ม หากคุณเข้าเงื่อนไขและจะนั่ง Haruka อยู่แล้ว HARUKA One-way Ticket ของ JR West ราคา ¥1,900 ไปโอซาก้าหรือชินโอซาก้า และ ¥2,700 ไปเกียวโต รวมที่นั่งตู้โดยสารชั้นปกติแบบระบุที่นั่งหรือแบบไม่ระบุที่นั่ง โดยไม่ต้องซื้อตั๋วด่วนพิเศษแยก ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            มีข้อจำกัด 3 ข้อ ต้องมีหนังสือเดินทางต่างประเทศและสถานะผู้พำนักระยะสั้น JR West ระบุว่าซื้อในญี่ปุ่นไม่ได้ จึงซื้อหลังเดินทางถึงสนามบินในญี่ปุ่นไม่ได้ และแวะลงระหว่างทางไม่ได้ เพราะตั๋วจะใช้ไม่ได้ทันที หากวันเดียวกันจะนั่ง JR เที่ยวอื่นด้วย ควรเทียบราคากับ{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link>{" "}
            (1 วัน ¥2,700 3 วัน ¥5,500) ด้วย เพราะใช้กับตู้โดยสารแบบไม่ระบุที่นั่งของ Haruka และแบบระบุที่นั่งได้ 2 ครั้ง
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
            ได้ JR Haruka วิ่งตรงถึงสถานีเกียวโตโดยใช้เวลาประมาณ 75 นาที และมีรถบัสลีมูซีนสายตรงประมาณ 1 ชั่วโมง 25 ถึง 30 นาที
          </p>
          <SimpleTable
            head={["วิธีเดินทาง", "เวลา", "ราคาผู้ใหญ่", "ถึง"]}
            rows={kyotoRows.map((r) => [r.option, r.time, r.price, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            JR West, สนามบินคันไซ และ Kansai Airport Transportation ตรวจสอบเมื่อ {CHECKED} เฉพาะรถบัสขาไปสนามบินเท่านั้นที่ต้องจอง เที่ยวแรกและเที่ยวสุดท้าย รถรับส่งแบบร่วมโดยสารไปโรงแรมในเกียวโต และสิ่งที่ควรทำเมื่อเที่ยวบินมาถึงช่วงดึกอยู่ใน{" "}
            <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={linkStyle}>สนามบินคันไซไปเกียวโต (ภาษาอังกฤษ)</Link>
          </p>
          <p className={styles.bodyText}>
            จะไปเกียวโตใช่ไหม{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link>{" "}
            ของ JR West แบบ 1 วันราคา ¥2,700 เท่ากับ HARUKA One-way Ticket ไปเกียวโต และใช้นั่งรถไฟ JR เที่ยวอื่นทั้งหมดในวันนั้นได้ด้วย
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ระหว่างสองสนามบิน</span>
          <h2 className={styles.sectionTitle}>เดินทางจากสนามบินคันไซไปสนามบินอิตามิอย่างไร</h2>
          <p className={styles.bodyText}>
            นั่งรถบัสลีมูซีนสายตรง ใช้เวลาประมาณ 1 ชั่วโมง 10 ถึง 15 นาทีจากอาคารผู้โดยสาร 1 ผู้ใหญ่ ¥2,200 (เที่ยวสุดท้าย 19:10 ตรวจสอบซ้ำเมื่อ {dateLabel(R05_CHECKED, LOCALE)}) รถบัสมีเที่ยวไม่บ่อย ออกจากอาคารผู้โดยสาร 1 วันละ 8 เที่ยว จึงควรตรวจเวลาให้ตรงกับเที่ยวบินก่อน ส่วนแท็กซี่มิเตอร์ระหว่างสองสนามบินประมาณ ¥28,630 รวมค่าทางด่วน (หน้าแท็กซี่ของสนามบินคันไซ)
          </p>
          <SimpleTable
            head={["รถบัสสนามบินคันไซไปสนามบินอิตามิ", `ตรวจสอบเมื่อ ${CHECKED}`]}
            rows={itamiBusRows.map((r) => [r.item, r.value])}
          />
          <p className={styles.bodyText} style={note}>
            ตารางเวลาของ Kansai Airport Transportation บางเที่ยวเดินรถโดย Hankyu Kanko Bus ไม่มีรถออกจากอาคารผู้โดยสาร 1 ระหว่าง 12:00 ถึง 14:50 จึงควรคำนึงถึงช่วงที่ไม่มีรถให้บริการนี้เมื่อวางแผนเดินทาง ตรวจสอบเวลาในตารางของผู้ให้บริการก่อนเดินทาง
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
            รถบัสไปอุเมดะและนัมบะ ตรวจสอบข้อมูลจาก {ext(OFFICIAL_SOURCES[4].url, "Osaka Airport Transport")} เมื่อ 2026-11-23 ส่วนรถบัสไปชินโอซาก้าและโมโนเรลโอซาก้าตรวจสอบเมื่อ {OLD_CHECKED} สนามบินอิตามิให้บริการเฉพาะเที่ยวบินภายในประเทศ นักท่องเที่ยวจากต่างประเทศส่วนใหญ่จึงเดินทางถึงสนามบินคันไซ รถบัสไปอุเมดะออกจากจุดขึ้นรถหมายเลข 9 และรถบัสไปนัมบะออกจากจุดขึ้นรถหมายเลข 10
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>บัตร IC</span>
          <h2 className={styles.sectionTitle}>ใช้ ICOCA จากสนามบินได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ ICOCA ใช้จ่ายค่าโดยสาร JR Kansai Airport Rapid และรถไฟ Nankai จากสนามบินได้ และ JR West ระบุว่าใช้กับรถไฟและรถบัสทั่วญี่ปุ่นได้ แต่ Haruka และ Rapi:t ยังต้องซื้อตั๋วรถไฟด่วนพิเศษเพิ่มจากค่าโดยสาร
          </p>
          <p className={styles.bodyText}>
            JR West จำหน่ายบัตร ICOCA ลายพิเศษสำหรับนักท่องเที่ยวราคา ¥2,000 รวมค่ามัดจำ ¥500 ที่สำนักงานจำหน่ายตั๋ว JR สถานีคันไซแอร์พอร์ต ต้องใช้หนังสือเดินทางต่างประเทศและสถานะผู้พำนักระยะสั้น คนละ 1 ใบ ตรวจสอบข้อมูลจาก{" "}
            {ext("https://www.westjr.co.jp/global/en/howto/icoca/", "หน้า ICOCA ของ JR West")} เมื่อ 2026-11-23 ดูวิธีเติมเงินและสถานที่อื่นที่ใช้บัตรได้ใน{" "}
            <Link href="/th/guides/transport/ic-cards-japan" style={linkStyle}>คู่มือบัตร IC ในญี่ปุ่น</Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เที่ยวบินมาถึงช่วงดึก</span>
          <h2 className={styles.sectionTitle} id="late-night">ถ้าเครื่องลงสนามบินคันไซตอนดึก ควรเดินทางอย่างไร</h2>
          <p className={styles.bodyText}>
            Haruka ขบวนสุดท้ายออกจากสนามบินคันไซประมาณ 22:16 (ถึงสถานีโอซาก้าประมาณ 23:03) หลังจากนั้นรถบัสไปสถานีโอซาก้าออก 23:45 และรถบัสเที่ยวดึกที่ไม่รับชำระด้วยเงินสดออกจากอาคารผู้โดยสาร 1 เวลา 0:15 (ถึงสถานีโอซาก้าประมาณ 1:13) หลัง 0:15 ต้องเข้าเมืองด้วยรถที่จองก่อนเดินทาง (Airport Taxi ¥22,790 + {AT_NIGHT} ช่วงกลางคืน หรือราคาเหมาของ MK) หรือแท็กซี่จากจุดขึ้นรถซึ่งบวกเพิ่ม 20% และรถรับส่งแบบร่วมโดยสาร เช่น Green Tomato รับเฉพาะเที่ยวบินที่ลงถึง 20:30
          </p>
          <SimpleTable
            head={["วิธีเดินทาง", "เที่ยวสุดท้าย", "หมายเหตุ"]}
            rows={lateRows.map((r) => [r.option, r.last, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {R05_CHECKED}: รถบัสไปสถานีโอซาก้าและ OCAT จาก {ext("https://www.kate.co.jp/en/timetable/detail/UM", "Kansai Airport Transportation")} ค่าโดยสารเพิ่มช่วงกลางคืนของแท็กซี่และจุดรับผู้โดยสารของแอปเรียกรถจาก {ext(OFFICIAL_SOURCES[8].url, "หน้าแท็กซี่ของสนามบินคันไซ")}, {ext(MK_URL, "MK")} และ {ext(airportTaxiSources.home, "Airport Taxi")} ส่วนเวลา Haruka ตรวจสอบเมื่อ {CHECKED} ยังไม่ได้ยืนยันเวลารถไฟ Nankai ขบวนสุดท้ายจากเว็บไซต์ของผู้ให้บริการ จึงควรตรวจสอบในระบบค้นหาตารางเวลาของ Nankai ตามวันที่เดินทาง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-late-night">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              จองรถรับส่งส่วนตัวจากสนามบินคันไซตอนดึกบน Klook →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi: ราคาตายตัว ตลอด 24 ชั่วโมง →
            </a>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>รถไฟด่วนพิเศษ Haruka</span>
          <h2 className={styles.sectionTitle}>สิ่งที่ควรรู้เกี่ยวกับ Haruka</h2>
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
          <h2 className={styles.sectionTitle}>สิ่งที่ควรรู้เกี่ยวกับ Rapi:t</h2>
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
            ควรนั่งหากกระเป๋าหนักหรือมีจุดจอดใกล้โรงแรม รถบัสลีมูซีนสนามบินให้บริการทั้งสนามบินคันไซและสนามบินอิตามิ มีสายตรงไปสถานีโอซาก้า นัมบะ (OCAT) อุเอฮงมาจิ และเกียวโต รถบัสที่ออกจากสนามบินเข้าตัวเมืองไม่รับจองล่วงหน้า จึงให้บริการตามลำดับการมาถึง
          </p>
          <p className={styles.bodyText}>
            หรือไม่ต้องหิ้วกระเป๋าเดินทางเลยก็ได้ ส่งกระเป๋าจากโรงแรมในโอซาก้าหรือเกียวโตไปสนามบินคันไซก่อนขึ้นเครื่องได้ แล้วไปรับกระเป๋าที่ชั้นผู้โดยสารขาออกของอาคารผู้โดยสาร 1{" "}
            <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>คู่มือส่งกระเป๋าในญี่ปุ่น (ภาษาอังกฤษ)</Link>{" "}
            มีเวลาปิดรับ ค่าบริการของ Yamato และเคาน์เตอร์
          </p>
          <p className={styles.bodyText}>
            ขากลับ หากซื้อสินค้าปลอดภาษีควรเผื่อเวลา ตั้งแต่ 1 พฤศจิกายน 2026{" "}
            <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={linkStyle}>การซื้อสินค้าปลอดภาษีในญี่ปุ่นเป็นระบบขอคืนภาษี (ภาษาอังกฤษ)</Link>{" "}
            ต้องผ่านการตรวจของศุลกากรที่เครื่องในโถงผู้โดยสารขาออกของสนามบินคันไซก่อนโหลดกระเป๋า โดยสินค้ายังต้องอยู่ในสัมภาระที่ถือขึ้นเครื่อง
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
            ต้องการซิมการ์ดที่สนามบินก่อนขึ้นรถไฟใช่ไหม อาคารผู้โดยสาร 1 สนามบินคันไซมีตู้ขายซิมที่ชั้น 1 ในจำนวนนี้มี 2 ตู้ที่ให้บริการตลอด 24 ชั่วโมง และเคาน์เตอร์ซิมเปิด 06:00–23:00{" "}
            <Link href="/th/guides/esim/japan-airport-sim-cards" style={linkStyle}>คู่มือซิมการ์ดที่สนามบิน</Link>{" "}
            รวมเคาน์เตอร์และตู้ทั้งหมดแยกตามอาคารผู้โดยสาร (ตรวจสอบเมื่อ 20 พ.ย. 2026) แพ็กเกจที่ควรซื้อ eSIM povo Osaka ของ KDDI และ WiFi ฟรีที่สนามบินคันไซและสนามบินอิตามิอยู่ใน{" "}
            <Link href="/guides/esim/japan-esim-osaka" hrefLang="en" style={linkStyle}>คู่มือ eSIM สำหรับโอซาก้า (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <BookingEsimCard lead="จะเดินทางมาถึงสนามบินคันไซใช่ไหม เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <KlookStayAreas
          heading="ควรพักที่ไหนให้เดินทางจากสนามบินสะดวก"
          intro="การเลือกสายรถไฟจากสนามบินคันไซขึ้นอยู่กับย่านที่พัก Rapi:t และ Haruka จอดคนละย่านในโอซาก้า ควรเลือกสายที่จอดสถานีใกล้โรงแรม หากยังไม่ได้จอง เลือกพักในย่านใดย่านหนึ่งด้านล่างจะช่วยให้ทั้งขามาถึงและขากลับสะดวก"
          areas={stayAreas}
          mapPlace="namba"
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "พักที่ไหนในโอซาก้า 2026: นัมบะ อุเมดะ หรือชินโอซาก้า (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass: ราคาและเส้นทางที่ใช้ได้" },
            { href: "/th/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA กับ Rapi:t 2026: รถไฟจากสนามบินคันไซไปเกียวโต นัมบะ ราคาและเวลา" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "แผนเที่ยวโอซาก้า 2 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "แผนเที่ยวโอซาก้าและเกียวโต 3 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-airport-transfer", title: "คู่มือเดินทางจากสนามบินโตเกียว (2026): นาริตะและฮาเนดะเข้าเมือง (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: คุ้มไหมสำหรับทริปญี่ปุ่น" },
            { href: "/th/guides/transport/ic-cards-japan", title: "บัตร Suica, PASMO, ICOCA และ TOICA ต่างกันอย่างไร: บัตร IC ญี่ปุ่น 2026" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เดินทางทั่วญี่ปุ่นด้วยรถไฟใช่ไหม</h2>
            <p className={styles.ctaBannerDesc}>
              JR Pass ใช้กับ Haruka จากสนามบินคันไซและชินคันเซ็นทุกขบวนระหว่างโอซาก้า เกียวโต และโตเกียวได้ ดูว่าคุ้มกับแผนการเดินทางของคุณหรือไม่
            </p>
            <Link href="/th/guides/transport/jr-pass-guide" className={styles.ctaBannerBtn}>
              อ่านคู่มือ JR Pass →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
