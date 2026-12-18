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
import {
  iseFutamiBusTourOsaka,
  iseShrineOkageGuidedTour,
  jrKansaiAreaPass,
  kintetsuRailPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  naraHotels,
  osakaStayAreas,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { KintetsuJrTable, KintetsuMapLinks, KintetsuPassTable } from "../../../../components/KintetsuJrFacts";
import Stay22Map from "../../../../components/Stay22Map";

// Thai edition of /guides/transport/kintetsu-rail-pass, as of 2026-12-05 (task jtk-20261205-TR03).
// Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the same order. Every
// price, fare, date and source is the English page's (kintetsu.co.jp pass pages re-read 4 Dec
// 2026, AONIYOSHI fares 27 Nov 2026, fare tables 4 Nov 2026); nothing added and no first-hand
// claims.
// Title term: the Latin "Kintetsu Rail Pass" — Kintetsu's own Thai pages keep "KINTETSU RAIL PASS
// 1day/2day/5day/5day plus" as the product names, and Thai results (kintetsu.co.jp/foreign/thai,
// th.jal.japantravel.com) lead with the Latin name. The Thai spelling คินเท็ตสึเรลพาส (Kintetsu's
// Thai heading "เที่ยวนารา-มิเอะด้วยคินเท็ตสึเรลพาส") goes in the H1 and description. Station
// and bus names follow Kintetsu's Thai pages (รถไฟฟ้าคินเท็ตสึ, รถบัสนาราโคซือ, รถบัสมิเอะโคซือ).
// Klook ad id: the spare list in data/klook-adids.json was empty on 5 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

// Dec 12 R04 (jtk-20261212-R04): same changes as the English page — JR Pass answer paragraph, the
// JR-vs-Kintetsu table (replacing the old JR Pass section), the shared pass table with buses and where
// to buy, a route-map section, two renamed question headings and FAQ 2/3/5. Tables and numbers come
// from components/KintetsuJrFacts.tsx so every language matches.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/kintetsu-rail-pass";
const TITLE = "Kintetsu Rail Pass 2026: ราคา 1, 2, 5 วัน และคุ้มไหม";
const H1 = "Kintetsu Rail Pass (คินเท็ตสึเรลพาส) 2026: ราคา 1, 2, 5 วัน และคุ้มไหม";
const DESC =
  "ราคา Kintetsu Rail Pass (คินเท็ตสึเรลพาส) 2026: 1 วัน ¥1,900, 2 วัน ¥3,700, 5 วัน ¥4,900, 5day plus ¥6,700 ค่ารถด่วนพิเศษจ่ายแยก ใช้ JR Pass ไม่ได้ และเริ่มคุ้มเมื่อไหร่";

const CHECKED = dateLabel("2026-12-12", LOCALE);
const FARES_CHECKED = dateLabel("2026-11-04", LOCALE);
const KANSAI_CHECKED = dateLabel("2026-11-03", LOCALE);
const ISE_PASS_CHECKED = dateLabel("2026-11-28", LOCALE);
const LAST_CHECKED = "2026-12-12";
const AONI_CHECKED = dateLabel("2026-11-27", LOCALE);
const AONI_LAST_CHECKED = "2026-11-27";

const OFFICIAL_AONIYOSHI_URL = "https://www.kintetsu.co.jp/senden/aoniyoshi/";
const OFFICIAL_FARES_URL = "https://www.kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf";

const PASS_URL = klookFor(kintetsuRailPass.url, LOCALE);
const NARA_TOUR_URL = klookFor(kyotoNaraKiyomizuTour.url, LOCALE);
const KANSAI_PASS_URL = klookFor(jrKansaiAreaPass.url, LOCALE);
const ISE_TOUR_URL = klookFor(iseShrineOkageGuidedTour.url, LOCALE);
const ISE_BUS_URL = klookFor(iseFutamiBusTourOsaka.url, LOCALE);
const NAMBA_HOTELS_URL = klookFor(osakaStayAreas[1].url, LOCALE);
const NARA_HOTELS_URL = klookFor(naraHotels.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const ESIM_LABEL = "ดูราคา eSIM ของ Klook →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** ตาราง 2: ใช้กับอะไรได้บ้าง */
const coverageRows = [
  {
    service: "สรุป",
    allowed: "เฉพาะรถไฟคินเท็ตสึ",
    note: "ขึ้นรถไฟธรรมดาและรถด่วนภายในพื้นที่ของพาสได้โดยไม่ต้องซื้อตั๋วเพิ่ม รถด่วนพิเศษ (AONIYOSHI, HINOTORI, Shimakaze และขบวนอื่น) ต้องซื้อตั๋วรถด่วนพิเศษเพิ่ม ใช้กับ JR, Osaka Metro และรถไฟไปสนามบินไม่ได้",
  },
  {
    service: "รถไฟธรรมดาและรถด่วนของคินเท็ตสึ",
    allowed: "✓ ภายในพื้นที่ของพาส",
    note: "คินเท็ตสึระบุว่ารถด่วน (EXPRESS) และรถไฟธรรมดา (LOCAL) ขึ้นได้โดยใช้เพียงพาสหรือตั๋วโดยสารปกติ พื้นที่ใช้งานต่างกันตามแบบของพาส",
  },
  {
    service: "รถด่วนพิเศษ",
    allowed: "✗ ต้องซื้อตั๋วแยก",
    note: "คินเท็ตสึระบุว่าใช้พาสอย่างเดียวขึ้นรถด่วนพิเศษไม่ได้ ทุกที่นั่งเป็นแบบระบุที่นั่ง และต้องซื้อตั๋วรถด่วนพิเศษเพิ่ม พาสใช้แทนค่าโดยสารพื้นฐานเท่านั้น",
  },
  {
    service: "ที่นั่งพิเศษในรถไฟท่องเที่ยว",
    allowed: "✗ จ่ายเพิ่ม",
    note: "Shimakaze, HINOTORI, Blue Symphony และ AONIYOSHI เป็นรถด่วนพิเศษทั้งหมด จึงต้องซื้อตั๋วรถด่วนพิเศษเพิ่มเช่นกัน และที่นั่งพรีเมียมต้องจ่ายเพิ่มอีก",
  },
  {
    service: "รถไฟอิกะ",
    allowed: "✓ 5day และ plus",
    note: "ระบุไว้ในหน้าของพาส 5 วันทั้งสองแบบ ให้แสดงหน้าจอตั๋วย่อยแก่เจ้าหน้าที่แทนการสแกน",
  },
  {
    service: "เคเบิลคาร์",
    allowed: "✓ ช่วงที่ระบุ",
    note: "คู่มือตั๋วดิจิทัลของคินเท็ตสึอธิบายวิธีขึ้นเคเบิลคาร์ด้วยการแสดงหน้าจอตั๋วย่อยแก่เจ้าหน้าที่ พื้นที่ของ 1day มีช่วงโทริอิมาเอะ–อิโคมะซันโจ",
  },
  {
    service: "กระเช้าลอยฟ้า",
    allowed: "✗ ใช้ไม่ได้",
    note: "คินเท็ตสึระบุว่าใช้พาสกับกระเช้าลอยฟ้าไม่ได้ ดังนั้น 5day plus ใช้กับรถบัสไปกระเช้าลอยฟ้าโกไซโชได้ แต่ใช้กับตัวกระเช้าไม่ได้",
  },
  {
    service: "รถบัส",
    allowed: "◐ ขึ้นอยู่กับแบบของพาส",
    note: "1day และ 2day: รถบัสนาราโคซือเท่านั้น / 5day: ใช้กับรถบัสไม่ได้ / 5day plus: รถบัสนาราโคซือ มิเอะโคซือ และรถบัส Kamome ของเมืองโทบะ",
  },
  {
    service: "Osaka Metro, รถไฟใต้ดินเกียวโต และ Hanshin",
    allowed: "✗ ใช้ไม่ได้",
    note: "ถ้ารถไฟวิ่งต่อเนื่องออกจากสายคินเท็ตสึ ให้ลงที่สถานีสุดท้ายของคินเท็ตสึ (นางาตะ, โอซาก้านัมบะ หรือทาเคดะ) หรือซื้อตั๋วปกติที่สถานีต้นทาง",
  },
  {
    service: "สาย JR และรถไฟไปสนามบินคันไซ",
    allowed: "✗ ใช้ไม่ได้",
    note: "พาสนี้เป็นของคินเท็ตสึ จึงใช้กับรถไฟไปสนามบินทั้งสองสายไม่ได้ ต้องวางแผนการเดินทางไปสนามบินแยกต่างหาก",
  },
];

/** ตาราง 3: ค่าโดยสารผู้ใหญ่ จากตารางค่าโดยสารของคินเท็ตสึ */
const fareRows = [
  { journey: "สรุป", basic: "พาสจ่ายส่วนนี้แทน", express: "ต้องจ่ายเสมอ", total: "ถ้าไม่มีพาส" },
  { journey: "โอซาก้านัมบะ → คินเท็ตสึนารา", basic: "¥680", express: "¥520", total: "¥1,200" },
  { journey: "เกียวโต → คินเท็ตสึนารา", basic: "¥760", express: "¥520", total: "¥1,280" },
  { journey: "โอซาก้านัมบะ → เกียวโต", basic: "¥1,140", express: "¥920", total: "¥2,060" },
  { journey: "โอซาก้านัมบะ → อิเซะชิ", basic: "¥2,170", express: "¥1,340", total: "¥3,510" },
  { journey: "โอซาก้านัมบะ → คาชิโกจิมะ", basic: "¥2,770", express: "¥1,640", total: "¥4,410" },
  { journey: "เกียวโต → อิเซะชิ", basic: "¥2,430", express: "¥1,640", total: "¥4,070" },
  { journey: "คินเท็ตสึนาโกย่า → อิเซะชิ", basic: "¥1,740", express: "¥1,340", total: "¥3,080" },
  { journey: "คินเท็ตสึนาโกย่า → คาชิโกจิมะ", basic: "¥2,370", express: "¥1,640", total: "¥4,010" },
  { journey: "โอซาก้านัมบะ → คินเท็ตสึนาโกย่า", basic: "¥2,860", express: "¥1,930", total: "¥4,790" },
];

/** ตาราง 4: เทียบด้วยค่าโดยสารพื้นฐาน เพราะพาสไม่รวมค่ารถด่วนพิเศษ */
const worthRows = [
  {
    plan: "สรุป",
    sum: "ไปกลับเพียงครั้งเดียวมักไม่คุ้ม เดินทางต่อเนื่อง 2 ช่วงมักคุ้ม",
    pass: "ทุกแบบ",
    verdict: "รวมค่าโดยสารพื้นฐานของคุณ",
  },
  { plan: "โอซาก้า ⇄ นารา ไปกลับ", sum: "¥680 × 2 = ¥1,360", pass: "1day ¥1,900", verdict: "✗ ซื้อพาสแพงกว่า ¥540" },
  { plan: "เกียวโต ⇄ นารา ไปกลับ", sum: "¥760 × 2 = ¥1,520", pass: "1day ¥1,900", verdict: "✗ ซื้อพาสแพงกว่า ¥380" },
  {
    plan: "โอซาก้า → นารา → เกียวโต → โอซาก้า ในวันเดียว",
    sum: "¥680 + ¥760 + ¥1,140 = ¥2,580",
    pass: "1day ¥1,900",
    verdict: "✓ ประหยัด ¥680",
  },
  {
    plan: "เส้นทาง 3 เมืองข้างต้น และไปกลับนาราจากโอซาก้าอีกครั้งในวันถัดไป",
    sum: "¥2,580 + ¥1,360 = ¥3,940",
    pass: "2day ¥3,700",
    verdict: "✓ ประหยัด ¥240",
  },
  {
    plan: "เกียวโต → อิเซะชิ แล้วอิเซะชิ → โอซาก้านัมบะ",
    sum: "¥2,430 + ¥2,170 = ¥4,600",
    pass: "5day ¥4,900",
    verdict: "✗ ซื้อพาสแพงกว่า ¥300",
  },
  {
    plan: "เกียวโต → อิเซะชิ → โอซาก้านัมบะ และไปกลับโอซาก้า ⇄ นารา",
    sum: "¥4,600 + ¥1,360 = ¥5,960",
    pass: "5day ¥4,900",
    verdict: "✓ ประหยัด ¥1,060",
  },
  { plan: "โอซาก้า ⇄ อิเซะชิ ไปกลับ", sum: "¥2,170 × 2 = ¥4,340", pass: "5day ¥4,900", verdict: "✗ ซื้อพาสแพงกว่า ¥560" },
  { plan: "โอซาก้า ⇄ คาชิโกจิมะ ไปกลับ", sum: "¥2,770 × 2 = ¥5,540", pass: "5day ¥4,900", verdict: "✓ ประหยัด ¥640" },
  { plan: "นาโกย่า ⇄ อิเซะชิ ไปกลับ", sum: "¥1,740 × 2 = ¥3,480", pass: "5day ¥4,900", verdict: "✗ ซื้อพาสแพงกว่า ¥1,420" },
  { plan: "นาโกย่า ⇄ คาชิโกจิมะ ไปกลับ", sum: "¥2,370 × 2 = ¥4,740", pass: "5day ¥4,900", verdict: "✗ ซื้อพาสแพงกว่า ¥160" },
  {
    plan: "โอซาก้า → อิเซะชิ → นาโกย่า และไปกลับโอซาก้า ⇄ นารา",
    sum: "¥2,170 + ¥1,740 + ¥1,360 = ¥5,270",
    pass: "5day ¥4,900",
    verdict: "✓ ประหยัด ¥370",
  },
];

/** ตาราง 5: ไปนาราด้วยคินเท็ตสึหรือ JR */
const compareRows = [
  {
    item: "สรุป",
    kintetsu: "พักย่านนัมบะ หรือไปนารา อิเซะ โยชิโนะ",
    jr: "เดินทางถึงสนามบินคันไซ หรือทริปที่ใช้ JR เป็นหลัก",
  },
  {
    item: "ราคา",
    kintetsu: "1 วัน ¥1,900 หรือเที่ยวเดียวจากโอซาก้านัมบะ ¥680",
    jr: `1 วัน ¥2,700 ถึง 4 วัน ¥6,700 ตรวจสอบเมื่อ ${KANSAI_CHECKED}`,
  },
  {
    item: "สถานีในนารา",
    kintetsu: "คินเท็ตสึนารา สถานีที่เดินไปสวนนาราได้ใกล้กว่าในสองสถานี",
    jr: "JR นารา ไกลจากสวนกว่าเล็กน้อย",
  },
  {
    item: "จากเกียวโตไปนารา",
    kintetsu: "รถด่วนพิเศษประมาณ 34 นาที (ค่ารถด่วนพิเศษพาสไม่รวม)",
    jr: "JR Rapid ประมาณ 41 นาที",
  },
  {
    item: "สนามบินคันไซ",
    kintetsu: "ใช้ไม่ได้",
    jr: "ใช้กับ HARUKA ได้",
  },
  {
    item: "รถบัสในนารา",
    kintetsu: "รถบัสนาราโคซือใช้ได้กับ 1day, 2day และ 5day plus แต่ใช้กับ 5day ไม่ได้",
    jr: "ใช้ไม่ได้",
  },
  {
    item: "ศาลเจ้าอิเซะ",
    kintetsu: "5day (¥4,900) และ 5day plus ไปถึงอิเซะชิ โทบะ และคาชิโกจิมะ",
    jr: `ใช้ไม่ได้ Ise-Kumano-Wakayama Area Tourist Pass ของ JR ราคา ¥16,500 สำหรับ 5 วัน ตรวจสอบเมื่อ ${ISE_PASS_CHECKED}`,
  },
  {
    item: "พื้นที่อื่น",
    kintetsu: "อิเซะ ชิมะ และนาโกย่า สำหรับพาส 5 วัน",
    jr: "โกเบ ฮิเมจิ และพื้นที่คันไซอื่นของ JR West",
  },
];

/** ตาราง 6: AONIYOSHI ผู้ใหญ่ ต่อคน เมื่อนั่งที่นั่งคู่ 2 คน */
const aoniyoshiRows = [
  { journey: "สรุป", basic: "ใช้พาสแทนได้", express: "จ่ายเพิ่ม", special: "จ่ายเพิ่ม", withPass: "¥730–¥1,130" },
  { journey: "โอซาก้านัมบะ ⇄ คินเท็ตสึนารา", basic: "¥680", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "เกียวโต ⇄ คินเท็ตสึนารา", basic: "¥760", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "โอซาก้านัมบะ ⇄ เกียวโต", basic: "¥1,140", express: "¥920", special: "¥210", withPass: "¥1,130" },
];

const buySteps = [
  {
    title: "ซื้อออนไลน์ หรือผ่านบริษัทท่องเที่ยวในต่างประเทศ",
    desc: `คินเท็ตสึขายพาสเป็นตั๋วดิจิทัลออนไลน์ตลอด 24 ชั่วโมง และขายผ่านบริษัทท่องเที่ยวในต่างประเทศ รวมถึง Klook การจองหนึ่งครั้งซื้อได้สูงสุด 4 ใบ ตรวจสอบเมื่อ ${FARES_CHECKED}`,
  },
  {
    title: "ไม่ต้องไปรับตั๋ว",
    desc: "พาสเป็นรหัส QR ที่เปลี่ยนตลอดเวลาบนโทรศัพท์ จึงไม่มีตั๋วกระดาษให้ไปรับที่จุดขายตั๋ว พาสที่ซื้อจากคินเท็ตสึเปิดจากใบยืนยันการจองในเบราว์เซอร์ ส่วนบล็อกของ Klook อธิบายการเปิดใช้งานในแอป หากหน้าจองระบุวิธีอื่น ให้ทำตามคำแนะนำในใบยืนยันการจอง",
  },
  {
    title: "เริ่มใช้ภายใน 180 วัน และเปิดใช้งานพาสในวันแรกที่เดินทาง",
    desc: "คินเท็ตสึระบุว่าต้องเริ่มใช้พาสภายใน 180 วันหลังซื้อ กด Activate Tickets ในวันแรก การเปิดใช้งานยกเลิกไม่ได้ และเมื่อเปิดใช้งานตั๋วย่อยใบหนึ่ง ตั๋วทุกใบจะเปิดใช้งานพร้อมกัน",
  },
  {
    title: "สแกนหน้าจอจริงที่ประตูตรวจตั๋ว",
    desc: "ใช้ภาพแคปหน้าจอไม่ได้ เพราะรหัส QR เปลี่ยนทุก 5 นาที และต้องเชื่อมต่ออินเทอร์เน็ต ปิดการแปลอัตโนมัติของเบราว์เซอร์และโหมดมืด หากใช้โทรศัพท์เครื่องเดียวทั้งกลุ่ม ให้คนอื่นผ่านประตูตรวจตั๋วก่อน แล้วคนที่ถือโทรศัพท์ผ่านเป็นคนสุดท้าย",
  },
  {
    title: "ซื้อที่นั่งรถด่วนพิเศษแยก",
    desc: "จองได้ทางเว็บไซต์ของคินเท็ตสึ หรือที่เคาน์เตอร์ขายตั๋วรถด่วนพิเศษและเครื่องขายตั๋วที่สถานี ซื้อเฉพาะตั๋วรถด่วนพิเศษแล้วใช้พาสแทนค่าโดยสารพื้นฐานได้ ตั๋วที่ซื้อผ่านเว็บไซต์ต้องเปลี่ยนผ่านเว็บไซต์นั้น",
  },
  {
    title: "พกหนังสือเดินทางไว้",
    desc: "พาสนี้สำหรับนักท่องเที่ยวต่างชาติที่เข้าประเทศด้วยสถานะ Temporary Visitor โอนให้ผู้อื่นไม่ได้ และคินเท็ตสึขอให้พกหนังสือเดินทางไว้เพื่อแสดงเมื่อถูกขอ หน้าจองของ Klook ระบุว่าผู้ถือหนังสือเดินทางญี่ปุ่นและผู้พำนักในญี่ปุ่นใช้ไม่ได้",
  },
  {
    title: "ดูเงื่อนไขการคืนเงินก่อนจ่าย",
    desc: "เงื่อนไขของคินเท็ตสึระบุว่าพาสที่ซื้อออนไลน์หรือผ่านตัวแทนขอคืนเงินที่เคาน์เตอร์ขายตั๋วในสถานีไม่ได้ และไม่คืนเงินกรณีรถไฟล่าช้า การเปิดใช้งานยกเลิกไม่ได้ หากซื้อผ่าน Klook จะใช้เงื่อนไขการยกเลิกในหน้าจอง",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Kintetsu Rail Pass ราคาเท่าไร?",
    a: `ผู้ใหญ่อายุ 12 ปีขึ้นไป: 1day ¥1,900, 2day ¥3,700, 5day ¥4,900 และ 5day plus ¥6,700 เด็กอายุ 6–11 ปีจ่าย ¥950, ¥1,850, ¥2,450 และ ¥3,350 เด็กอายุต่ำกว่า 6 ปีไม่เสียค่าโดยสาร ทั้ง 4 แบบต้องซื้อตั๋วรถด่วนพิเศษเพิ่ม ตรวจสอบข้อมูลจาก kintetsu.co.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "ไปนาราและเกียวโต ควรใช้พาสคินเท็ตสึแบบไหน?",
    a: "เที่ยวโอซาก้า นารา เกียวโตในวันเดียวใช้ 1day (¥1,900) ถ้าวันที่สองไปอาสึกะ โยชิโนะ หรือนั่งรถบัส Nara Kotsu ใช้ 2day (¥3,700) ถ้าไปกลับครั้งเดียวไม่ต้องใช้พาส ไปกลับ Osaka-Namba–นารา ¥1,360 และเกียวโต–นารา ¥1,520 ถูกกว่า 1day ทั้งคู่ ส่วนเที่ยวสามเมืองในวันเดียวค่าโดยสารพื้นฐาน ¥2,580 ประหยัด ¥680 พาสไม่รวมค่าลิมิเต็ดเอกซ์เพรส จึงคำนวณจากค่าโดยสารพื้นฐานเท่านั้น",
  },
  {
    q: "JR Pass ใช้กับรถด่วนพิเศษคินเท็ตสึได้ไหม?",
    a: "ไม่ได้ คินเท็ตสึเป็นรถไฟเอกชนที่แยกจาก JR และไม่อยู่ในช่วงเส้นทางที่ไม่ใช่ JR ที่ JR Pass ระบุไว้ จึงใช้ JR Pass ขึ้นรถไฟคินเท็ตสึไม่ได้ไม่ว่าจะเป็นรถด่วนพิเศษหรือไม่ JR Kansai Area Pass ก็เช่นกัน ผู้ถือ JR Pass นั่ง JR Nara Line Rapid จากเกียวโตถึง JR Nara ได้ในประมาณ 41 นาที หรือ JR Rapid Mie จากนาโกย่าถึง Ise-shi ประมาณ 1 ชม. 20 นาที โดยจ่ายเพิ่มเฉพาะช่วง Ise Railway ระหว่าง Kawarada–Tsu",
  },
  {
    q: "Kintetsu Rail Pass รวมรถด่วนพิเศษของคินเท็ตสึไหม?",
    a: "ไม่รวม พาสทั้ง 4 แบบรวมเฉพาะค่าโดยสารพื้นฐาน จึงต้องซื้อตั๋วรถด่วนพิเศษเพิ่ม: ที่นั่งมาตรฐานโอซาก้านัมบะ–นารา ¥520, โอซาก้านัมบะ–เกียวโต ¥920 และไปอิเซะชิ ¥1,340 JR Pass ก็ใช้ไม่ได้ทั้งสองแบบ รถไฟท่องเที่ยว AONIYOSHI ต้องซื้อตั๋วตู้พิเศษเพิ่มด้วย: ผู้ใหญ่ต่อคนเมื่อนั่งที่นั่งคู่ 2 คน ช่วงโอซาก้านัมบะหรือเกียวโต–คินเท็ตสึนารา ¥520 + ¥210 = ¥730 และโอซาก้านัมบะ–เกียวโต ¥920 + ¥210 = ¥1,130 โดยหลักแล้วเดินรถทุกวันยกเว้นวันพฤหัสบดี",
  },
  {
    q: "Kintetsu Rail Pass คุ้มไหมสำหรับอิเซะ?",
    a: "คุ้มเฉพาะเมื่อเป็นส่วนหนึ่งของทริปที่ยาวขึ้น ไปอิเซะต้องใช้ 5day (¥4,900) หรือ 5day plus (¥6,700) JR Kansai Area Pass ไปไม่ถึงอิเซะ และ 1day กับ 2day ของคินเท็ตสึใช้ได้เฉพาะโอซาก้า นารา เกียวโต ไปกลับนาโกย่า–Ise-shi ค่าโดยสารพื้นฐาน ¥3,480 และ Osaka-Namba–Ise-shi ¥4,340 ถูกกว่าพาสทั้งคู่ จึงคุ้มเมื่อไปต่อถึง Kashikojima หรือเพิ่มวันเที่ยวอีกวัน นั่งรถด่วนพิเศษไป Ise-shi เพิ่มเที่ยวละ ¥1,340",
  },
];

const tours = [
  withKlookLocale(kintetsuRailPass, LOCALE, {
    title: "Kintetsu Rail Pass (1 วัน / 2 วัน / 5 วัน / Plus)",
    desc: "พาสดิจิทัลที่ขายบน Klook ใช้กับรถไฟคินเท็ตสึในโอซาก้า นารา เกียวโต นาโกย่า และมิเอะ ที่นั่งรถด่วนพิเศษต้องซื้อตั๋วแยก",
  }),
  withKlookLocale(kyotoNaraKiyomizuTour, LOCALE, {
    title: "ทัวร์เกียวโตและนารา 1 วัน: วัดคิโยมิซุเดระ ศาลเจ้าฟูชิมิอินาริ และสวนนารา",
    desc: "เที่ยววัดและศาลเจ้าในวันเดียว ออกเดินทางจากโอซาก้าหรือเกียวโต",
  }),
  withKlookLocale(iseShrineOkageGuidedTour, LOCALE, {
    title: "ทัวร์ศาลเจ้าอิเซะและถนนโอคาเงะโยโกโจพร้อมไกด์",
    desc: "เที่ยวศาลเจ้าและถนนโอคาเงะโยโกโจพร้อมไกด์เมื่อมาถึงอิเซะ ใช้พาสเดินทางมา และใช้ทัวร์นี้สำหรับเที่ยวในพื้นที่",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "Kintetsu Rail Pass" }];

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

export default function ThKintetsuRailPassPage({ updated }: { updated: PageUpdated }) {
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
            พาสดิจิทัล 4 แบบสำหรับรถไฟคินเท็ตสึในโอซาก้า นารา เกียวโต นาโกย่า และอิเซะชิมะ ราคาของแต่ละแบบ และค่าโดยสารที่ใช้คำนวณว่าทริปแบบไหนเริ่มคุ้ม
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาเมื่อ ${CHECKED}`, "ตัวเลขจากคินเท็ตสึ", "คำนวณความคุ้มค่า"].map((t) => (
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
                <p className={styles.verdictStatLabel}>1day / 2day</p>
                <p className={styles.verdictStatValue}>¥1,900 / ¥3,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>5day / 5day plus</p>
                <p className={styles.verdictStatValue}>¥4,900 / ¥6,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เด็ก (6–11 ปี)</p>
                <p className={styles.verdictStatValue}>ครึ่งราคา</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>รถด่วนพิเศษ</p>
                <p className={styles.verdictStatValue}>ซื้อตั๋วเพิ่ม</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>Kintetsu Rail Pass</strong> ราคาผู้ใหญ่ <strong>1 วัน ¥1,900</strong>, <strong>2 วัน ¥3,700</strong>, <strong>5 วัน ¥4,900</strong> และ <strong>5day plus ¥6,700</strong> (เด็ก ¥950 ถึง ¥3,350) ตรวจสอบข้อมูลจาก kintetsu.co.jp เมื่อ {CHECKED} ตั๋วรถด่วนพิเศษต้องซื้อเพิ่มเสมอ (โอซาก้านัมบะ–นารา ¥520) และ <strong>JR Pass ใช้กับคินเท็ตสึไม่ได้</strong> ผู้ถือ JR Pass จึงต้องจ่ายค่าโดยสารเกียวโต–คินเท็ตสึนารา ¥760 หรือนั่ง JR ไปสถานี JR นารา
            </p>
            <p className={styles.verdictText}>
              <strong>JR Pass ใช้กับคินเท็ตสึได้ไหม? ไม่ได้</strong> คินเท็ตสึเป็นรถไฟเอกชนที่แยกจาก JR จึงใช้ JR Pass ขึ้นรถไฟคินเท็ตสึไม่ได้ทุกขบวน และต้องซื้อตั๋วลิมิเต็ดเอกซ์เพรสแยกด้วย ถ้ามี JR Pass ให้นั่ง JR แทน: เกียวโตถึง JR Nara ประมาณ 41 นาที (ไม่มีพาส ¥720) และนาโกย่าถึง Ise-shi ด้วย JR Rapid Mie ประมาณ 1 ชม. 20 นาที แต่ยังต้องจ่ายค่าโดยสารช่วง Ise Railway ระหว่าง Kawarada–Tsu เอง
            </p>
            <p className={styles.verdictText}>
              1day และ 2day ใช้กับสายคินเท็ตสึรอบโอซาก้า นารา และเกียวโต ส่วนพาส 5 วันทั้งสองแบบไปถึงนาโกย่าและอิเซะชิมะ พาสเริ่มคุ้มเมื่อเดินทางต่อเนื่อง 2 ช่วง เช่น โอซาก้า นารา และเกียวโตในวันเดียว (ค่าโดยสาร ¥2,580) แต่ไม่คุ้มสำหรับไปกลับนาราอย่างเดียว (¥1,360)
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ดู Kintetsu Rail Pass บน Klook →
              </KlookLink>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                หรือทัวร์นาราพร้อมไกด์ 1 วัน →
              </KlookLink>
              <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                {ESIM_LABEL}
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Next step: the localized counterpart of the English page's <NextStepCards set={...} />. */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>ขั้นตอนถัดไป</span>
          <h2 className={styles.sectionTitle}>เตรียมอินเทอร์เน็ตมือถือสำหรับพาส QR แล้วจึงซื้อพาส</h2>
          <p className={styles.bodyText}>พาสเป็นรหัส QR ที่เปลี่ยนทุก 5 นาที โทรศัพท์จึงต้องเชื่อมต่ออินเทอร์เน็ตตอนผ่านประตูตรวจตั๋ว</p>
          <div className={styles.sameDayGrid}>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>eSIM</span>
              <span className={styles.sameDayTitle}>{"eSIM ญี่ปุ่นของ Klook"}</span>
              <span className={styles.sameDayWhy}>ประตูตรวจตั๋วไม่รับภาพแคปหน้าจอ จึงควรเปิดอินเทอร์เน็ตมือถือไว้ตลอดทริป</span>
              <span className={styles.sameDayCta}>ดูแพ็กเกจ eSIM ของ Klook →</span>
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>พาสรถไฟ</span>
              <span className={styles.sameDayTitle}>{"Kintetsu Rail Pass (1, 2 หรือ 5 วัน)"}</span>
              <span className={styles.sameDayWhy}>1day และ 2day ใช้ในโอซาก้า นารา เกียวโต ส่วนพาส 5 วันไปถึงนาโกย่าและอิเซะชิมะ</span>
              <span className={styles.sameDayCta}>ดู Kintetsu Rail Pass →</span>
            </KlookLink>
            <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>ที่พัก</span>
              <span className={styles.sameDayTitle}>{"โรงแรมย่านนัมบะ"}</span>
              <span className={styles.sameDayWhy}>รถไฟคินเท็ตสึไปนาราออกจากสถานีโอซาก้านัมบะ</span>
              <span className={styles.sameDayCta}>ดูโรงแรมบน Klook →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            ลิงก์ด้านบนจะพาคุณไปยัง Klook ซึ่งจ่ายค่าคอมมิชชันให้เราโดยที่คุณไม่ต้องจ่ายเพิ่ม ราคาและที่นั่งว่างขึ้นอยู่กับ Klook จึงควรตรวจสอบหน้าจองตามวันที่เดินทาง
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection} id="jr-pass">
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass ใช้กับรถด่วนพิเศษคินเท็ตสึได้ไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ไม่ได้ คินเท็ตสึไม่ใช่บริษัท JR และไม่อยู่ในช่วงเส้นทางที่ไม่ใช่ JR ไม่กี่ช่วงที่ JR Pass ระบุไว้ จึงใช้ JR Pass ขึ้นรถไฟคินเท็ตสึไม่ได้ ไม่ว่าจะเป็นรถด่วนพิเศษหรือไม่ ตารางด้านล่างเทียบเส้นทาง JR Pass กับเส้นทางคินเท็ตสึใน 4 เส้นทางที่นักท่องเที่ยวถามบ่อย JR Kansai Area Pass ก็ใช้กับคินเท็ตสึไม่ได้เช่นกัน
          </p>
          <KintetsuJrTable locale="th" />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            ดังนั้นถ้ามี <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>JR Pass (ภาษาอังกฤษ)</Link> ไปนาราจากเกียวโตด้วย JR ได้สะดวก และไปอิเซะจากนาโกย่าด้วย Rapid Mie โดยจ่ายค่าโดยสาร Ise Railway เพิ่ม ส่วนโอซาก้าไปอิเซะไม่มี JR สายตรง เส้นทางนี้จึงเหมาะกับรถด่วนพิเศษคินเท็ตสึประมาณ 1 ชม. 45 นาทีและ Kintetsu Rail Pass
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>Kintetsu Rail Pass ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            Kintetsu Rail Pass ราคาผู้ใหญ่ 1day ¥1,900, 2day ¥3,700, 5day ¥4,900 และ 5day plus ¥6,700 เด็กอายุ 6–11 ปีครึ่งราคา ความต่างหลักอยู่ที่พื้นที่ใช้งานและรถบัสที่รวมอยู่: 1day และ 2day ใช้รอบโอซาก้า นารา เกียวโต พาส 5 วันไปถึงนาโกย่า อิเซะ และชิมะ และมีเพียง 5day plus ที่รวมรถบัสอิเซะ-ชิมะ
          </p>
          <KintetsuPassTable locale="th" />
          <p className={styles.bodyText} style={noteStyle}>
            แต่ละพาสมีสิทธิพิเศษที่สถานที่ประมาณ 40 แห่ง (1day, 2day) หรือประมาณ 70 แห่ง (พาส 5 วัน) ใช้ได้แห่งละ 1 ครั้ง ค่าลิมิเต็ดเอกซ์เพรส (ที่นั่งธรรมดา: นัมบะ–นารา ¥520, นัมบะ–เกียวโต ¥920, ถึง Ise-shi ¥1,340) อยู่ในตารางค่าโดยสารด้านล่าง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              จอง Kintetsu Rail Pass (1, 2 หรือ 5 วัน) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            อยากเที่ยวกับไกด์? ทัวร์เกียวโต-นาราพาเที่ยวทั้งวันจากโอซาก้าหรือเกียวโต ส่วนทัวร์อิเซะพาชมศาลเจ้าหลังจากถึงอิเซะแล้ว
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={NARA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์เกียวโต-นารา 1 วัน →
            </KlookLink>
            <KlookLink href={ISE_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ศาลเจ้าอิเซะพร้อมไกด์ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใช้กับอะไรได้</span>
          <h2 className={styles.sectionTitle}>Kintetsu Rail Pass ใช้กับอะไรได้บ้าง?</h2>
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
            ตรวจสอบข้อมูลจากหน้าพาส เงื่อนไข ตั๋วดิจิทัล และ FAQ ของคินเท็ตสึเมื่อ {FARES_CHECKED} และตรวจสอบราคากับกฎรถด่วนพิเศษอีกครั้งเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection} id="map">
          <span className={styles.sectionLabel}>แผนที่</span>
          <h2 className={styles.sectionTitle}>แผนที่ Kintetsu Rail Pass: ขึ้นได้ถึงไหนบ้าง?</h2>
          <p className={styles.bodyText}>
            1day: Osaka-Namba–Kintetsu-Nara, Kyoto–Tsutsui, Nagata–Ikoma และเคเบิลคาร์ Ikoma (Toriimae–Ikomasanjo) · 2day: คินเท็ตสึทุกสายในจังหวัดโอซาก้า นารา และเกียวโต · พาส 5 วันทั้งสองแบบ: คินเท็ตสึทุกสายจาก Osaka-Namba, Kyoto และ Kintetsu-Nagoya ถึง Ise-shi, Toba และ Kashikojima รวมถึง Iga Tetsudo ส่วน 5day plus รวมรถบัส Nara Kotsu และรถบัส 4 พื้นที่ในจังหวัดมิเอะด้วย
          </p>
          <KintetsuMapLinks locale="th" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>รถด่วนพิเศษ</span>
          <h2 className={styles.sectionTitle}>Kintetsu Rail Pass รวมรถด่วนพิเศษคินเท็ตสึไหม?</h2>
          <p className={styles.bodyText}>
            ไม่รวม ทั้ง Kintetsu Rail Pass และ JR Pass ไม่รวมรถด่วนพิเศษของคินเท็ตสึ จึงต้องซื้อตั๋วรถด่วนพิเศษ (โอซาก้านัมบะ–นารา ¥520, โอซาก้านัมบะ–เกียวโต ¥920, ไปอิเซะชิ ¥1,340) คินเท็ตสึระบุว่าใช้พาสอย่างเดียวขึ้นรถด่วนพิเศษไม่ได้ และทุกที่นั่งของรถด่วนพิเศษเป็นแบบระบุที่นั่ง ในทางปฏิบัติ พาสใช้แทนค่าโดยสารพื้นฐาน แล้วคุณจ่ายค่าในคอลัมน์ที่สามของตารางด้านล่างเพิ่ม รถด่วนและรถไฟธรรมดาไม่ต้องจ่ายเพิ่ม ดังนั้นสิ่งที่ต้องตัดสินใจในแต่ละเที่ยวคือเวลาที่ประหยัดได้คุ้มกับค่ารถด่วนพิเศษหรือไม่ ไม่ใช่ว่าพาสใช้ได้หรือไม่
          </p>
          <p className={styles.bodyText}>
            ซื้อเฉพาะตั๋วรถด่วนพิเศษออนไลน์พร้อมเลือกที่นั่งได้ หรือซื้อที่เคาน์เตอร์หรือเครื่องขายตั๋วในสถานี ตั๋วออนไลน์เปลี่ยนขบวนได้ฟรีสูงสุด 3 ครั้ง ตั๋วแบบอื่นเปลี่ยนได้ 1 ครั้งก่อนรถออก คืนเงินได้เฉพาะก่อนรถออก โดยหักค่าธรรมเนียม
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>AONIYOSHI</span>
          <h2 className={styles.sectionTitle}>ใช้ Kintetsu Rail Pass ขึ้น AONIYOSHI ได้ไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ได้ แต่ต้องจ่ายเพิ่ม ¥730 ถึง ¥1,130 ต่อผู้ใหญ่หนึ่งคน AONIYOSHI เป็นรถด่วนพิเศษเพื่อการท่องเที่ยวระหว่างโอซาก้านัมบะ คินเท็ตสึนารา และเกียวโต พาสจึงใช้แทนค่าโดยสารพื้นฐาน และคุณซื้อตั๋วรถด่วนพิเศษกับตั๋วตู้พิเศษเพิ่ม โดยหลักแล้วเดินรถทุกวันยกเว้นวันพฤหัสบดี และคินเท็ตสึไม่ขายตั๋วรถด่วนพิเศษแบบต่อขบวนกับขบวนนี้
          </p>
          <Table head={["เส้นทาง", "ค่าโดยสารพื้นฐาน", "ค่ารถด่วนพิเศษ", "ค่าตู้พิเศษ", "จ่ายเพิ่มเมื่อมีพาส"]}>
            {aoniyoshiRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.basic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.special}</td>
                <td className={styles.tdPrice}>{row.withPass}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ราคาผู้ใหญ่ต่อคน เมื่อนั่งที่นั่งคู่ 2 คน หรือที่นั่งซาลอน 3–4 คน เด็กจ่ายครึ่งราคา ปัดขึ้นเป็นหลัก ¥10 หากนั่งที่นั่งคู่คนเดียว ต้องซื้อตั๋วรถด่วนพิเศษและตั๋วตู้พิเศษราคาเด็กเพิ่มอีกชุด ตรวจสอบข้อมูลจากหน้า AONIYOSHI ของคินเท็ตสึเมื่อ {AONI_CHECKED}
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {AONI_LAST_CHECKED}{" "}
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>
          </p>
        </section>


        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>คุ้มไหม</span>
          <h2 className={styles.sectionTitle}>ไปนาราและเกียวโต ควรใช้พาสคินเท็ตสึแบบไหน?</h2>
          <p className={styles.bodyText}>
            เที่ยวโอซาก้า นารา เกียวโตในวันเดียวใช้ 1day (¥1,900) ถ้าวันที่สองไปอาสึกะ โยชิโนะ หรือนั่งรถบัส Nara Kotsu ไปโฮริวจิใช้ 2day (¥3,700) และถ้าไปกลับนาราแค่ครั้งเดียวไม่ต้องซื้อพาส เริ่มคุ้มเมื่อเดินทางต่อเนื่อง 2 ช่วงขึ้นไป ไปกลับโอซาก้า–นารา (¥1,360) หรือเกียวโต–นารา (¥1,520) ถูกกว่า 1day ¥1,900 แต่เที่ยวโอซาก้า นารา และเกียวโตในวันเดียว (¥2,580) จะประหยัด ¥680 ลองรวมค่าโดยสารพื้นฐานของวันที่คุณเดินทาง ค่ารถด่วนพิเศษไม่ต้องนำมารวม เพราะต้องจ่ายไม่ว่าจะมีพาสหรือไม่ ค่าโดยสารด้านล่างเป็นราคาผู้ใหญ่ เที่ยวเดียว จากตารางของคินเท็ตสึ ค่าโดยสารเด็กคือครึ่งหนึ่งของผู้ใหญ่ ปัดขึ้นเป็นหลัก ¥10
          </p>
          <Table head={["เส้นทาง (เที่ยวเดียว)", "ค่าโดยสารพื้นฐาน", "ค่ารถด่วนพิเศษ", "รวม"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice}>{row.basic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.total}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            จากตารางค่ารถด่วนพิเศษของคินเท็ตสึ เทียบกับตารางค่าโดยสาร ณ 14 มีนาคม 2026 เมื่อ {FARES_CHECKED} เส้นทางโอซาก้านัมบะ เกียวโต และนารา ตรวจสอบอีกครั้งจากตารางค่าโดยสาร AONIYOSHI ของคินเท็ตสึเมื่อ {AONI_CHECKED} และไม่มีการเปลี่ยนแปลง ค่ารถด่วนพิเศษเป็นราคาที่นั่งมาตรฐาน ที่นั่งพรีเมียมแพงกว่า
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {AONI_LAST_CHECKED} (ค่าโดยสารโอซาก้า เกียวโต และนารา) และ 2026-11-04 (ค่าโดยสารอิเซะและนาโกย่า){" "}
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>{" "}
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_FARES_URL}</a>
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["แผนการเดินทาง", "ค่าโดยสารพื้นฐาน", "พาส", "ผล"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
                  <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.pass}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>หลักง่าย ๆ:</strong> ไปกลับเพียงครั้งเดียวมักไม่คุ้ม เดินทางต่อเนื่อง 2 ช่วงมักคุ้ม สิทธิประโยชน์ของสถานที่และรถบัสอาจเปลี่ยนผลในกรณีที่ใกล้เคียงกัน แต่เราไม่ได้ยืนยันค่ารถบัส จึงไม่ได้นำมารวม และด้วยเหตุนี้ <strong>5day plus</strong> จึงไม่มีในตาราง ส่วนที่แพงกว่า 5day อยู่ ¥1,800 จะคุ้มก็ต่อเมื่อคุณนั่งรถบัสในอิเซะ โทบะ และชิมะหลายเที่ยว จึงควรเช็กค่ารถบัสของวันที่จะนั่งก่อน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู Kintetsu Rail Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>Kintetsu Rail Pass กับ Kansai Area Pass: ไปนาราและอิเซะใช้แบบไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ถ้าไปอิเซะ ใช้ Kintetsu Rail Pass 5day (¥4,900) เพราะ JR Kansai Area Pass ไปไม่ถึงอิเซะ ส่วน{" "}
            <Link href="/guides/transport/ise-kumano-wakayama-area-pass" hrefLang="en" style={linkStyle}>
              Ise-Kumano-Wakayama Area Tourist Pass (ภาษาอังกฤษ)
            </Link>{" "}
            ของ JR (¥16,500) ออกแบบมาสำหรับเที่ยวรอบคาบสมุทรคิอิ ถ้าไปนาราแบบไปเช้าเย็นกลับวันเดียว ไม่ต้องซื้อพาสใดเลย ซื้อตั๋วเที่ยวเดียว 2 ใบก็พอ หากแผนการเดินทางเหมาะกับพาส ให้เลือกตามย่านที่พักและสนามบินที่เดินทางถึง พักย่านนัมบะเหมาะกับคินเท็ตสึ ส่วนผู้ที่เดินทางถึงสนามบินคันไซเหมาะกับ JR เพราะ{" "}
            <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>
              JR Kansai Area Pass
            </Link>{" "}
            รวม HARUKA พาสรถไฟเอกชนที่เคยใช้กับคินเท็ตสึ Hankyu และ Keihan ได้ คือ{" "}
            <Link href="/guides/transport/kansai-thru-pass" hrefLang="en" style={linkStyle}>
              Kansai Thru Pass (ภาษาอังกฤษ)
            </Link>{" "}
            เลิกขายแล้ว และพาสที่มาแทนคือ KANSAI RAILWAY PASS LITE (¥5,200 สำหรับ 2 วัน)
          </p>
          <Table head={["", "Kintetsu Rail Pass", "JR Kansai Area Pass"]}>
            {compareRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.kintetsu}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.jr}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            เวลาเดินทางเกียวโต–นาราจากคู่มือท่องเที่ยวอย่างเป็นทางการของนารา ตัวเลขเดียวกับใน{" "}
            <Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en" style={textLink}>
              แผนเที่ยวญี่ปุ่นครั้งแรก (ภาษาอังกฤษ)
            </Link>{" "}
            ดูแผนเที่ยวครึ่งวันและเต็มวันเมื่อถึงนาราได้ที่{" "}
            <Link href="/guides/attractions/nara-day-trip" hrefLang="en" style={textLink}>
              คู่มือเที่ยวนาราแบบไปเช้าเย็นกลับจากเกียวโตหรือโอซาก้า (ภาษาอังกฤษ)
            </Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู Kintetsu Rail Pass →
            </KlookLink>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู Kansai Area Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>อิเซะชิมะ</span>
          <h2 className={styles.sectionTitle}>Kintetsu Rail Pass คุ้มไหมสำหรับอิเซะ?</h2>
          <p className={styles.bodyText}>
            คุ้มเฉพาะเมื่ออิเซะเป็นส่วนหนึ่งของทริปที่ยาวขึ้น 5day (¥4,900) แพงกว่าไปกลับ Osaka-Namba–Ise-shi ธรรมดา (ค่าโดยสารพื้นฐาน ¥4,340) แต่ถูกกว่าไปกลับ Kashikojima (¥5,540) ได้ ด้วยพาส 5 วันทั้งสองแบบ ส่วน 1day และ 2day ไปไม่ถึง ค่าโดยสารพื้นฐานไปอิเซะชิจากโอซาก้านัมบะเที่ยวละ ¥2,170 และจากคินเท็ตสึนาโกย่า ¥1,740 ถ้าต้องการขึ้นรถด่วนพิเศษต้องจ่ายเพิ่ม ¥1,340 ไปกลับธรรมดาไม่คุ้มกับพาส ¥4,900 แต่ถ้าเดินทางต่อไปถึงคาชิโกจิมะ หรือไปต่อจากอิเซะถึงนาโกย่าและเพิ่มอีกวันที่นารา พาสจะคุ้ม
          </p>
          <p className={styles.bodyText}>
            ถ้าไม่อยากวางแผนเอง มีทัวร์พร้อมไกด์ในอิเซะ และทัวร์รถบัสที่ใช้แทนรถไฟได้ทั้งหมด ทัวร์รถบัสด้านล่างระบุว่าเป็นภาษาญี่ปุ่น มีเครื่องแปลภาษา และต้องมีผู้เข้าร่วมอย่างน้อย 20 คน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ISE_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์อิเซะพร้อมไกด์ →
            </KlookLink>
            <KlookLink href={ISE_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์รถบัสไปอิเซะจากโอซาก้า →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>รับ Kintetsu Rail Pass ได้ที่ไหน?</h2>
          <p className={styles.bodyText}>ไม่ต้องไปรับ ขั้นตอนการซื้อและการใช้มีดังนี้</p>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู Kintetsu Rail Pass →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            พาสนี้ต้องเชื่อมต่ออินเทอร์เน็ตมือถือตลอดมากกว่าพาสส่วนใหญ่ เพราะต้องแสดง QR Code จากหน้าจอตั๋วโดยตรงที่ประตูตรวจตั๋ว และใช้ภาพแคปหน้าจอแทนไม่ได้ ดูตัวเลือกอื่นได้ใน{" "}
            <Link href="/th/guides/esim/best-esim-japan" style={textLink}>
              คู่มือเทียบ eSIM ญี่ปุ่น
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ที่พัก</span>
          <h2 className={styles.sectionTitle}>ควรพักที่ไหนเพื่อใช้ Kintetsu Rail Pass?</h2>
          <p className={styles.bodyText}>
            ย่านนัมบะ เพราะรถไฟไปนาราออกจากสถานีโอซาก้านัมบะ และสายคินเท็ตสึเชื่อมกับ Osaka Metro ที่นี่ ถ้าอยากไปวัดตั้งแต่เช้า การพักที่นาราสักคืนก็เป็นทางเลือกที่ดี เปรียบเทียบย่านต่าง ๆ ได้ใน{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              คู่มือย่านที่พักในโอซาก้า (ภาษาอังกฤษ)
            </Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              โรงแรมย่านนัมบะ →
            </KlookLink>
            <KlookLink href={NARA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              โรงแรมในนารา →
            </KlookLink>
          </div>
          <Stay22Map place="namba" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            สวนสนุก 2 แห่งในจังหวัดมิเอะตามเส้นทางคินเท็ตสึ: <Link href="/guides/attractions/shima-spain-village-tickets" hrefLang="en" style={linkStyle}>Shima Spain Village (ภาษาอังกฤษ)</Link> (นั่งคินเท็ตสึไปสถานีอุงาตะ แล้วต่อรถบัส) และ <Link href="/guides/attractions/nagashima-spa-land-tickets" hrefLang="en" style={linkStyle}>Nagashima Spa Land (ภาษาอังกฤษ)</Link>
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ใกล้สถานีโทบะของคินเท็ตสึ <Link href="/guides/attractions/toba-aquarium-tickets" hrefLang="en" style={linkStyle}>พิพิธภัณฑ์สัตว์น้ำโทบะ (ภาษาอังกฤษ)</Link> ผู้ใหญ่ ¥2,800 เปิดทุกวัน 9:30–17:00 น.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            บัตรเข้าชม 2 แห่งตามเส้นทาง: <Link href="/guides/attractions/mikimoto-pearl-island-tickets" hrefLang="en" style={linkStyle}>เกาะไข่มุกมิกิโมโตะ (ภาษาอังกฤษ)</Link> ใกล้สถานีโทบะ (¥1,650) และ <Link href="/guides/attractions/iga-ninja-museum-tickets" hrefLang="en" style={linkStyle}>พิพิธภัณฑ์นินจาอิกะ (ภาษาอังกฤษ)</Link> ใกล้สถานีอุเอโนะชิ (¥1,000)
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="จองอะไรเพิ่มคู่กับพาส"
          intro="พาสใช้สำหรับรถไฟ ส่วนวันเที่ยวที่ปลายทางเลือกได้จากรายการด้านล่าง เปิดหน้าจองเพื่อดูราคาปัจจุบันตามวันที่เดินทาง"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/nara-day-trip", title: "เที่ยวนาราแบบไปเช้าเย็นกลับ 2026 (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: ราคา" },
            { href: "/guides/transport/kansai-thru-pass", title: "Kansai Thru Pass 2026: เลิกขายแล้ว และพาสที่มาแทน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "แผนเที่ยวโอซาก้า 2 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "แผนเที่ยวโอซาก้าและเกียวโต 3 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/transport/osaka-transportation", title: "คู่มือการเดินทางในโอซาก้า (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/hokuriku-arch-pass", title: "JR Hokuriku Arch Pass ราคา ¥35,000" },
            { href: "/guides/transport", title: "คู่มือการเดินทางอื่น ๆ (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เดินทางต่อเนื่อง 2 ช่วง พาสก็เริ่มคุ้ม</h2>
            <p className={styles.ctaBannerDesc}>
              วันละ ¥1,900 ในโอซาก้า นารา และเกียวโต หรือ ¥4,900 สำหรับ 5 วันไปถึงอิเซะและนาโกย่า ถ้าไปกลับนาราครั้งเดียว ซื้อตั๋วเที่ยวเดียว 2 ใบ
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู Kintetsu Rail Pass →
              </KlookLink>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูทัวร์นาราพร้อมไกด์ 1 วัน →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
