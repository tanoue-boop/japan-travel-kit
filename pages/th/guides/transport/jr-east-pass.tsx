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
  galaNaebaSkiDayTripTokyo,
  jrEastPass,
  jrTokyoWidePass,
  karuizawaShinkansenDayTrip,
  klookEsim,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import JrEastPassExtras from "../../../../components/JrEastPassExtras";
import Stay22Map from "../../../../components/Stay22Map";

// Thai edition of /guides/transport/jr-east-pass, as of 2026-12-03 (task jtk-20261203-TR03).
// Same sections, tables, FAQ (9) and Klook CTAs as the English page, in the same order. Every
// price, date and source is the English page's; nothing added and no first-hand claims.
// Title term: the Latin "JR East Pass" — JR East's own Thai pages keep the English name
// (jreast.co.jp/th/multi/pass/eastpass.html "JR EAST PASS", eastpass_n.html
// "JR EAST PASS - บริเวณ Nagano, Niigata -"), and Thai results write the areas as โทโฮคุ /
// นากาโนะ / นีงาตะ.
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// R05 (7 Dec 2026, task jtk-20261207-R05): synced with the English rewrite — same tables, numbers and 5 FAQs.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/jr-east-pass";
// C01 (23 Dec 2026, second and last title change on this edition): GSC landed on "jr east pass ราคา", and the
// result title Google showed was the "อัปเดต ธันวาคม 2026" line above the H1. Title = H1 = og = JSON-LD headline
// now lead with JR East Pass + ราคา + 2026 (the check-i18n term), then the official 5-day price; the
// "อัปเดต" line moved under the H1. Prices are the page's own (JR East pass page re-read 16 Dec 2026).
const TITLE = "JR East Pass ราคา 2026: ¥35,000 (5 วัน)";
const H1 = TITLE;
const DESC =
  "JR East Pass 5 วัน ¥35,000 / 10 วัน ¥50,000 ใช้ทั่วโทโฮคุ นากาโนะ นีงาตะ คุ้มไหม";

// R01 (30 Dec 2026): synced with the English page — price section first (JrEastPassExtras part="price"), one
// affiliate button before the first H2, pass comparison with child prices and days, price FAQ; title unchanged.
// R02 (16 Dec 2026): coverage (✓/✗/extra), break-even and JR East-South Hokkaido tables from
// components/JrEastPassExtras.tsx (same figures as the English page), opening answer and FAQ synced.
const CHECKED_ISO = "2026-12-16";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FIRST_READ = dateLabel("2026-11-03", LOCALE);
const WIDE_CHECKED = dateLabel("2026-10-30", LOCALE);
const ARCH_CHECKED = dateLabel("2026-10-26", LOCALE);

const PASS_5 = "¥35,000";
const PASS_10 = "¥50,000";
const MODEL_ROUTE = "¥52,000";
const OLD_TOHOKU = "¥30,000";
const OLD_NAGANO = "¥27,000";
const TOKYO_SENDAI = "¥11,430";
const SENDAI_AOMORI = "¥11,440";
const AOMORI_TOKYO = "¥17,910";
const LOOP_TOTAL = "¥40,780";
const LOOP_SAVING = "¥5,780";
const NEX = "¥3,140";
const LOOP_NEX_TOTAL = "¥47,060";
const LOOP_NEX_SAVING = "¥12,060";

const PRESS_URL = "https://www.jreast.co.jp/e/press/pdf/0128_pass_en.pdf";
const OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/eastpass.html";
const EKI_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_tohoku_hokkaido_hayabusa_normal.pdf";

const PASS_URL = klookFor(jrEastPass.url, LOCALE);
const WIDE_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const ESIM_LABEL = "ดูราคา eSIM ของ Klook →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

// R01 (30 Dec 2026): same columns and official sources as the English page (price adult / child, days, area).
const COMPARE_CHECKED_ISO = "2026-12-30";
const WIDE_OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";
const HOKKAIDO_OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/easthokkaido.html";
const ARCH_OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const JRP_OFFICIAL_URL = "https://japanrailpass.net/en/purchase/price/";

/** พาสสำหรับแต่ละภูมิภาคที่เลิกขายแล้ว เทียบกับพาสใหม่ — แถวแรกคือข้อสรุป */
const areaRows = [
  {
    pass: "JR EAST PASS ใหม่ (ตั้งแต่ 14 มีนาคม 2026)",
    price: `${PASS_5} (5 วัน) / ${PASS_10} (10 วัน)`,
    covered: "ครอบคลุมรถไฟ JR East ทุกสาย รวมพื้นที่ของพาสเดิมทั้งสองแบบไว้ในใบเดียว พร้อมรถไฟของบริษัทพันธมิตร รถด่วนพิเศษที่วิ่งตรงระหว่าง JR และ Tobu ไปนิกโก้ และรถบัส JR บางสาย",
    status: "✓ เปิดจำหน่าย",
  },
  {
    pass: "JR EAST PASS (Tohoku area)",
    price: `${OLD_TOHOKU} (5 วัน) / ¥48,000 (10 วัน)`,
    covered: "ชินคันเซ็นโทโฮคุ อากิตะ ยามากาตะ และสาย JR East ทางเหนือ",
    status: "✗ เลิกขาย 13 มีนาคม 2026",
  },
  {
    pass: "JR EAST PASS (Nagano, Niigata area)",
    price: `${OLD_NAGANO} (5 วัน)`,
    covered: "ชินคันเซ็นโจเอ็ตสึ ชินคันเซ็นสายโฮคุริกุถึงโจเอ็ตสึเมียวโค และสายในนากาโนะกับนีงาตะ",
    status: "✗ เลิกขาย 13 มีนาคม 2026",
  },
  {
    pass: "สิ่งที่เปลี่ยนไป",
    price: "แพงขึ้น ¥5,000 จากพาสโทโฮคุ 5 วันเดิม และ ¥8,000 จากพาสนากาโนะ นีงาตะเดิม",
    covered: "พาสเพียงใบเดียวใช้ได้ครบทั้งพื้นที่ของพาสเดิม 2 ใบ ทริปโทโฮคุ + นีงาตะ/นากาโนะใน 5 วันจ่ายน้อยกว่าพาสเดิมสองใบรวมกัน (¥57,000)",
    status: "ทั้งพาสรุ่นเดิมและรุ่นใหม่ต้องใช้งานในวันติดต่อกัน",
  },
];

/** ชินคันเซ็นที่ใช้พาสได้ ตั้งแต่ต้นสายถึงปลายสาย — แผนที่เส้นทางในรูปแบบตาราง */
const mapRows = [
  { line: "ชินคันเซ็นโทโฮคุ (Hayabusa, Yamabiko, Nasuno)", ends: "โตเกียว – เซ็นได – โมริโอกะ – ชินอาโอโมริ", on: "✓ ตลอดสายของ JR East" },
  { line: "ชินคันเซ็นอากิตะ (Komachi)", ends: "โมริโอกะ – คาคุโนดาเตะ – อากิตะ", on: "✓ ตลอดสาย" },
  { line: "ชินคันเซ็นยามากาตะ (Tsubasa)", ends: "ฟุกุชิมะ – ยามากาตะ – ชินโจ", on: "✓ ตลอดสาย" },
  { line: "ชินคันเซ็นโจเอ็ตสึ (Toki, Tanigawa)", ends: "โตเกียว – เอจิโกะยูซาวะ (ให้บริการถึง GALA Yuzawa ตามฤดูกาล) – นีงาตะ", on: "✓ ตลอดสาย" },
  { line: "ชินคันเซ็นสายโฮคุริกุ (Kagayaki, Hakutaka, Asama)", ends: "โตเกียว – คารุอิซาวะ – นากาโนะ – โจเอ็ตสึเมียวโค", on: "✓ ถึงโจเอ็ตสึเมียวโคเท่านั้น ไม่ถึงโทยามะหรือคานาซาวะ" },
  { line: "ชินคันเซ็นฮอกไกโด", ends: "ชินอาโอโมริ – ชินฮาโกดาเตะโฮคุโตะ", on: "✗ JR Hokkaido" },
  { line: "ชินคันเซ็นโทไกโด", ends: "โตเกียว – เกียวโต – โอซาก้า", on: "✗ JR Central" },
];

const coverageRows = [
  {
    service: "Hayabusa และ Komachi (ชินคันเซ็นโทโฮคุและอากิตะ)",
    allowed: "✓ ใช้ได้ โตเกียว – ชินอาโอโมริ",
    note: "เป็นขบวนระบุที่นั่งทั้งขบวน จึงต้องรับตั๋วที่นั่งก่อนขึ้น หลังจากผ่านสถานีชินอาโอโมริ รถไฟ Hayabusa จะเข้าสู่เส้นทางของ JR Hokkaido ซึ่งใช้พาสไม่ได้",
  },
  {
    service: "รถด่วนพิเศษ JR/Tobu: Nikko, Kinugawa, SPACIA Kinugawa",
    allowed: "✓ ใช้ได้",
    note: "ที่นั่งระบุที่นั่งชั้นปกติบนขบวนวิ่งตรงจากชินจูกุไปนิกโก้และคินุกาวะออนเซ็น ตามที่ข่าวประชาสัมพันธ์ของ JR East ระบุ รถบัส JR บางสายก็ใช้ได้ด้วย",
  },
  {
    service: "ชินคันเซ็นโทโฮคุ อากิตะ ยามากาตะ และโจเอ็ตสึ",
    allowed: "✓ ใช้ได้",
    note: "ใช้ได้ทั้งแบบระบุที่นั่งและไม่ระบุที่นั่งในตู้โดยสารชั้นปกติของชินคันเซ็น JR East จึงไปเซ็นได โมริโอกะ อาโอโมริ อากิตะ ยามากาตะ และนีงาตะได้ทั้งหมด",
  },
  {
    service: "ชินคันเซ็นสายโฮคุริกุ โตเกียว – โจเอ็ตสึเมียวโค",
    allowed: "✓ เฉพาะช่วงที่ JR East ให้บริการ",
    note: "ไปคารุอิซาวะและนากาโนะได้ ช่วงหลังสถานีโจเอ็ตสึเมียวโคให้บริการโดย JR West จึงไปโทยามะและคานาซาวะไม่ได้",
  },
  {
    service: "รถด่วนพิเศษ รถด่วน รถเร็ว และรถไฟธรรมดาของ JR East (รวม BRT)",
    allowed: "✓ ใช้ได้",
    note: "รวม Narita Express จากสนามบินนาริตะด้วย",
  },
  {
    service: "Tokyo Monorail, Aoimori Railway, IGR Iwate Galaxy Railway, Sendai Airport Transit, Sanriku Railway, Hokuetsu Express, Echigo Tokimeki Railway (นาโอเอ็ตสึ–อาราอิ)",
    allowed: "✓ ใช้ได้",
    note: "รถไฟของบริษัทพันธมิตรที่ JR East ระบุสำหรับพาสนี้",
  },
  {
    service: "ชินคันเซ็นฮอกไกโด (ชินอาโอโมริ – ชินฮาโกดาเตะโฮคุโตะ)",
    allowed: "✗ ใช้ไม่ได้",
    note: "เดินรถโดย JR Hokkaido ช่วงนี้ JR East ขาย JR East–South Hokkaido Rail Pass แยกต่างหาก",
  },
  {
    service: "ชินคันเซ็นโทไกโด (โตเกียว – เกียวโต – โอซาก้า)",
    allowed: "✗ ใช้ไม่ได้",
    note: "เส้นทางนี้ให้บริการโดย JR Central และใช้พาสของ JR East ไม่ได้ทุกประเภท",
  },
  {
    service: "Green Car และ GranClass",
    allowed: "✗ จ่ายเพิ่ม",
    note: "พาสใช้ได้เฉพาะตู้โดยสารชั้นปกติ",
  },
  {
    service: "Tokyo Metro, Toei Subway และรถเมล์ในเมือง",
    allowed: "✗ ใช้ไม่ได้",
    note: "เดินทางในเมืองให้ใช้บัตร IC",
  },
];

/** จุดคุ้มทุนจากค่าโดยสารทางการ (ที่นั่งระบุชั้นปกติ ช่วงปกติ) — แถวแรกคือข้อสรุป */
const fareRows = [
  {
    journey: "โตเกียว → เซ็นได → ชินอาโอโมริ → โตเกียว ใน 5 วัน",
    fare: LOOP_TOTAL,
    pass: PASS_5,
    note: `✓ พาส 5 วันประหยัด ${LOOP_SAVING}`,
  },
  { journey: "โตเกียว → เซ็นได (Hayabusa)", fare: TOKYO_SENDAI, pass: "—", note: "ค่าโดยสารพื้นฐาน ¥6,270 + ค่าธรรมเนียมรถด่วนพิเศษแบบระบุที่นั่ง ¥5,160" },
  { journey: "เซ็นได → ชินอาโอโมริ (Hayabusa)", fare: SENDAI_AOMORI, pass: "—", note: "ค่าโดยสาร ¥6,600 + ค่าธรรมเนียมรถด่วนพิเศษ ¥4,840" },
  { journey: "ชินอาโอโมริ → โตเกียว (Hayabusa)", fare: AOMORI_TOKYO, pass: "—", note: "ค่าโดยสาร ¥10,780 + ค่าธรรมเนียมรถด่วนพิเศษ ¥7,130" },
  {
    journey: "เส้นทางเดียวกัน + Narita Express ไปกลับ",
    fare: LOOP_NEX_TOTAL,
    pass: PASS_5,
    note: `✓ ประหยัด ${LOOP_NEX_SAVING} (N'EX เที่ยวละ ${NEX} ตรวจสอบเมื่อ ${WIDE_CHECKED})`,
  },
  {
    journey: "เดินทางไปกลับระหว่างโตเกียวกับเซ็นไดเท่านั้น",
    fare: "¥22,860",
    pass: PASS_5,
    note: "✗ ซื้อพาสแพงกว่า ¥12,140 — ซื้อตั๋วแยกคุ้มกว่า",
  },
  {
    journey: "ตัวอย่างของ JR East: N'EX + ชินคันเซ็นโทโฮคุไปอาโอโมริผ่านเซ็นได",
    fare: `ประมาณ ${MODEL_ROUTE}`,
    pass: PASS_5,
    note: `ค่าใช้จ่ายตามตัวอย่างที่ JR East ระบุ ตรวจสอบเมื่อ ${FIRST_READ}`,
  },
];

const worthRows = [
  {
    plan: "โตเกียว → เซ็นได → อาโอโมริ ไปกลับใน 5 วัน",
    verdict: "✓ ซื้อพาส",
    why: `ตั๋ว Hayabusa ทั้ง 3 ช่วง หากซื้อแยกรวม ${LOOP_TOTAL} เทียบกับพาส ${PASS_5} ถ้ารวม N'EX ไปกลับเป็น ${LOOP_NEX_TOTAL}`,
  },
  {
    plan: "โตเกียว ⇄ เซ็นได อย่างเดียว",
    verdict: "✗ ซื้อตั๋วแยก",
    why: `ไปกลับ ${TOKYO_SENDAI} × 2 = ¥22,860 ต่ำกว่า ${PASS_5} มาก`,
  },
  {
    plan: "โตเกียว เที่ยวรอบโทโฮคุ และแวะนีงาตะหรือนากาโนะใน 10 วัน",
    verdict: "✓ ซื้อพาส 10 วัน",
    why: `พาสราคา ${PASS_10} ใช้ได้ทั้งสองภูมิภาคเดิม ก่อนมีนาคม 2026 ต้องใช้พาส 2 ใบ`,
  },
  {
    plan: "เที่ยวแบบไปเช้าเย็นกลับจากโตเกียวเฉพาะนิกโก้ คารุอิซาวะ หรือ GALA Yuzawa",
    verdict: "✗ เลือกพาสอื่น",
    why: "JR Tokyo Wide Pass 3 วัน ¥16,000 ใช้เที่ยวไปกลับเหล่านี้ได้ในราคาไม่ถึงครึ่ง",
  },
  {
    plan: "โตเกียวไปคานาซาวะ",
    verdict: "✗ เลือกพาสอื่น",
    why: "พาสใช้ได้ถึงโจเอ็ตสึเมียวโคเท่านั้น Hokuriku Arch Pass (¥35,000) ใช้กับโตเกียว–คานาซาวะ–โอซาก้าได้",
  },
  {
    plan: "โตเกียว เกียวโต และโอซาก้า",
    verdict: "✗ เลือกพาสอื่น",
    why: "ใช้กับชินคันเซ็นโทไกโดไม่ได้ ลองเทียบราคากับ JR Pass ทั่วประเทศ หรือซื้อตั๋วช่วงนั้นแยก",
  },
];

const passRows = [
  {
    pass: "JR EAST PASS",
    price: `${PASS_5} / ${PASS_10} (เด็ก ¥17,500 / ¥25,000)`,
    days: "ต่อเนื่อง 5 หรือ 10 วัน",
    covers: "JR East ทุกสาย รวมชินคันเซ็นโทโฮคุ โจเอ็ตสึ อากิตะ ยามากาตะ และโฮคุริกุถึงโจเอ็ตสึเมียวโค",
    pick: "ไปโทโฮคุ นีงาตะ หรือนากาโนะไกลกว่าการเที่ยวไปกลับจากโตเกียว",
  },
  {
    pass: "JR Tokyo Wide Pass",
    price: "¥16,000 (เด็ก ¥8,000)",
    days: "ต่อเนื่อง 3 วัน",
    covers: "รถไฟ JR East ในภูมิภาคคันโต รวมถึงรถไฟ Fujikyu ไปคาวากุจิโกะ และเส้นทางไปคารุอิซาวะกับ GALA Yuzawa",
    pick: "พักในโตเกียวแล้วเที่ยวไปกลับ 2–3 วัน",
  },
  {
    pass: "JR East-South Hokkaido Rail Pass",
    price: "¥40,000 (เด็ก ¥20,000)",
    days: "ต่อเนื่อง 6 วัน",
    covers: "JR East รวมชินคันเซ็นฮอกไกโดและ JR Hokkaido ถึงฮาโกดาเตะ ซัปโปโร และโอตารุ",
    pick: "เที่ยวโทโฮคุแล้วต่อไปฮาโกดาเตะหรือซัปโปโร",
  },
  {
    pass: "Hokuriku Arch Pass",
    price: "¥35,000 (เด็ก ¥17,500)",
    days: "ต่อเนื่อง 7 วัน",
    covers: "โตเกียว–คานาซาวะ–โอซาก้า ผ่านชินคันเซ็นสายโฮคุริกุ",
    pick: "โตเกียวไปคานาซาวะแล้วต่อไปคันไซ",
  },
  {
    pass: "JAPAN RAIL PASS (ทั่วประเทศ)",
    price: "ออนไลน์ ¥50,000 / ¥80,000 / ¥100,000 (เด็ก ¥25,000 / ¥40,000 / ¥50,000)",
    days: "ต่อเนื่อง 7, 14 หรือ 21 วัน",
    covers: "JR ทั่วประเทศ รวมชินคันเซ็นโทไกโดและฮอกไกโด (Nozomi และ Mizuho ต้องจ่ายเพิ่ม)",
    pick: "ทริปที่เที่ยวทั้งญี่ปุ่นตะวันออกและตะวันตก",
  },
];

const buySteps = [
  {
    title: "ซื้อออนไลน์ก่อนเดินทาง หรือซื้อในญี่ปุ่น",
    desc: `JR East ขายผ่าน JR-EAST Train Reservation, JR EAST TRAVEL SERVICE CENTER ในพื้นที่พาส บางสถานี และบริษัทนำเที่ยวต่างประเทศที่ร่วมรายการ (ข่าวประชาสัมพันธ์ ตรวจสอบเมื่อ ${CHECKED}) ช่องทางอย่าง Klook จะออกใบยืนยันการจองที่นำไปแลกที่สถานีหลักของ JR East`,
  },
  {
    title: "ผู้ถือหนังสือเดินทางต่างชาติซื้อได้ รวมถึงผู้ที่พำนักอยู่ในญี่ปุ่น",
    desc: "ผู้ถือหนังสือเดินทางที่ไม่ใช่ของญี่ปุ่นซื้อได้ทุกคน JR East ไม่ได้กำหนดว่าผู้ซื้อต้องมีสถานะการพำนักแบบ Temporary Visitor ต่างจาก Hokuriku Arch Pass แสดงหนังสือเดินทางฉบับจริงเพื่อรับพาสที่ Travel Service Center หรือเครื่องขายตั๋วแบบระบุที่นั่งที่มีเครื่องอ่านหนังสือเดินทาง ไม่สามารถใช้สำเนาหนังสือเดินทางได้",
  },
  {
    title: "เลือกระยะเวลาใช้งานพาส",
    desc: "ระยะเวลาใช้งาน 5 หรือ 10 วันนับติดต่อกันตั้งแต่วันที่เริ่มใช้ พาสสำหรับแต่ละภูมิภาคเดิมก็ใช้วันติดต่อกันเช่นกัน จึงไม่มีแบบเลือกวันเองให้มองหา",
  },
  {
    title: "จองที่นั่งก่อนขึ้นรถไฟ",
    desc: "พาสรวมที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติ ให้รับตั๋วที่นั่งที่เครื่องขายตั๋วหรือเคาน์เตอร์จำหน่ายตั๋วของ JR ก่อนขึ้นรถไฟ โดยเฉพาะขบวนที่ระบุที่นั่งทั้งขบวนอย่าง Hayabusa",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR East Pass ครอบคลุมอะไรบ้าง?",
    a: "รถไฟ JR East ทุกขบวนในตู้ธรรมดา ทั้งที่นั่งจองและไม่จอง: ชินคันเซ็นโทโฮคุ (ถึงชินอาโอโมริ รวม Hayabusa) อาคิตะ ยามากาตะ โจเอ็ตสึ และโฮคุริคุ (ถึงโจเอ็ตสึเมียวโค), Narita Express และรถด่วนพิเศษ/รถธรรมดาของ JR East ทุกขบวน รวมถึง Tokyo Monorail, Aoimori, IGR, Sendai Airport Transit, Sanriku, Hokuetsu Express, Echigo Tokimeki (นาโอเอ็ตสึ–อาราอิ), รถด่วน JR–Tobu Nikko / Kinugawa / SPACIA Kinugawa และรถบัส JR ในพื้นที่ ไม่ครอบคลุมชินคันเซ็นโทไกโดและฮอกไกโด อิซุคิวโค ฟูจิคิว รถไฟใต้ดิน และรถบัสทางด่วน Green Car และ GranClass ต้องจ่ายเพิ่ม ตรวจสอบเมื่อ 16 ธันวาคม 2026",
  },
  {
    q: "JR East Pass ปี 2026 ราคาเท่าไหร่?",
    a: "JR EAST PASS ราคา ¥35,000 สำหรับ 5 วันติดต่อกัน (วันละ ¥7,000; เด็ก 6–11 ปี ¥17,500) หรือ ¥50,000 สำหรับ 10 วันติดต่อกัน (วันละ ¥5,000; เด็ก ¥25,000) เด็กต่ำกว่า 6 ปีที่ไม่ต้องใช้ที่นั่งจองไม่ต้องซื้อพาส และไม่มีราคานักเรียน ชินคันเซ็นโตเกียว ⇄ ชินอาโอโมริหรืออาคิตะไป-กลับ 1 ครั้ง หรือเซ็นไดหรือนีงาตะ 2 ครั้ง ค่าตั๋วก็แพงกว่าพาส 5 วันแล้ว พาสนี้มาแทนพาสพื้นที่โทโฮคุ (¥30,000 สำหรับ 5 วัน) และพาสพื้นที่นากาโนะ–นีงาตะ (¥27,000) ซึ่งเลิกขายเมื่อ 13 มีนาคม 2026 ตรวจสอบเมื่อ 30 ธันวาคม 2026",
  },
  {
    q: "JR East Pass คุ้มไหมสำหรับโตเกียว–อาโอโมริ?",
    a: "คุ้มแบบเฉียดฉิว Hayabusa โตเกียว ⇄ ชินอาโอโมริไป-กลับ ซื้อตั๋วแยก ¥35,820 (เที่ยวละ ¥17,910) มากกว่าพาส 5 วัน ¥35,000 อยู่ ¥820 ถ้าแวะเซ็นไดระหว่างทาง ตั๋วรวม ¥40,780 พาสประหยัด ¥5,780 (¥12,060 หากรวม Narita Express ไป-กลับ) ส่วนไป-กลับโตเกียว ⇄ เซ็นได (¥22,860) นีงาตะ (¥21,560) หรือนากาโนะ (¥16,500) อย่างเดียวไม่คุ้ม JR Pass เหมาะเมื่อมีเกียวโตหรือโอซาก้าในเส้นทาง",
  },
  {
    q: "JR East Pass กับ JR East-South Hokkaido Rail Pass อันไหนดีกว่า?",
    a: "ถ้าข้ามไปฮาโกดาเตะหรือซัปโปโร เลือก JR East-South Hokkaido Rail Pass (¥40,000 ต่อเนื่อง 6 วัน): แค่โตเกียว ⇄ ชินฮาโกดาเตะโฮคุโตะไป-กลับก็ ¥48,000 และ JR East Pass ไปได้แค่ชินอาโอโมริ ถ้าอยู่แต่ในฮนชู JR East Pass ถูกกว่า ¥5,000 และยังใช้กับ Sanriku Railway, Hokuetsu Express และ Echigo Tokimeki ได้",
  },
  {
    q: "ซื้อ JR East Pass ได้ที่ไหน?",
    a: "ซื้อได้ที่เว็บไซต์ JR-EAST Train Reservation ของ JR East, JR EAST TRAVEL SERVICE CENTER ในพื้นที่พาส บางสถานี หรือผ่านบริษัทนำเที่ยวต่างประเทศที่ร่วมรายการและช่องทางอย่าง Klook ผู้ถือหนังสือเดินทางที่ไม่ใช่ของญี่ปุ่นซื้อได้ทุกคน รวมถึงชาวต่างชาติที่พำนักในญี่ปุ่น รับพาสด้วยหนังสือเดินทางฉบับจริง",
  },
];

const tours = [
  withKlookLocale(jrEastPass, LOCALE, {
    title: "JR EAST PASS (5 หรือ 10 วันติดต่อกัน)",
    desc: "พาสสำหรับแต่ละภูมิภาคใบเดียวของ JR East ที่ขายบน Klook ใช้ได้กับ JR East ทุกสาย รวมชินคันเซ็นโทโฮคุ โจเอ็ตสึ อากิตะ ยามากาตะ และโฮคุริกุ (ถึงโจเอ็ตสึเมียวโค) รับพาสที่สถานีหลักของ JR East",
  }),
  withKlookLocale(galaNaebaSkiDayTripTokyo, LOCALE, {
    title: "ทริปสกี GALA Yuzawa / Naeba ไปกลับจากโตเกียว",
    desc: "ทริปไปกลับในวันเดียวช่วงฤดูหนาวจากโตเกียวไปลานสกีย่านยูซาวะด้วยรถเช่าเหมา เลือกลานสกีตอนจอง",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "เที่ยวคารุอิซาวะไปกลับจากโตเกียวด้วยชินคันเซ็น",
    desc: "แบบเที่ยวเอง: ชินคันเซ็นสายโฮคุริกุไปกลับ หน้าจองแนะนำ Prince Shopping Plaza, Kyu-Karuizawa Ginza, Karuizawa Taliesin และบึงคุโมบะ (Kumoba Pond)",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "JR East Pass" }];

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

export default function ThJrEastPassPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <p className={styles.heroSubtitle}>
            ตั้งแต่เดือนมีนาคม 2026 สามารถเดินทางทั่วญี่ปุ่นตะวันออกได้ด้วยพาสเพียงใบเดียว สรุปราคา JR East Pass เส้นทางที่ใช้ได้ และกรณีที่ Tokyo Wide Pass หรือ JR Pass คุ้มกว่า
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาเมื่อ ${dateLabel(COMPARE_CHECKED_ISO, LOCALE)}`, "ราคาอย่างเป็นทางการจาก JR East", "เปรียบเทียบพาสเดิมกับพาสใหม่"].map((t) => (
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
                <p className={styles.verdictStatLabel}>5 วัน (ผู้ใหญ่)</p>
                <p className={styles.verdictStatValue}>{PASS_5}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>10 วัน (ผู้ใหญ่)</p>
                <p className={styles.verdictStatValue}>{PASS_10}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>รูปแบบการใช้งาน</p>
                <p className={styles.verdictStatValue}>ใช้ติดต่อกัน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>คานาซาวะ</p>
                <p className={styles.verdictStatValue}>ไม่อยู่ในพื้นที่ใช้งาน</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR East Pass ราคา</strong> <strong>{PASS_5}</strong> สำหรับ 5 วันติดต่อกัน (วันละ ¥7,000) หรือ <strong>{PASS_10}</strong> สำหรับ 10 วัน (วันละ ¥5,000) เด็ก 6–11 ปี ¥17,500 / ¥25,000 เด็กต่ำกว่า 6 ปีที่ไม่ต้องใช้ที่นั่งจองไม่ต้องซื้อพาส แค่โตเกียว ⇄ ชินอาโอโมริไป-กลับ (ตั๋ว ¥35,820) หรือวงโตเกียว → เซ็นได → ชินอาโอโมริ ({LOOP_TOTAL}) ก็แพงกว่าพาส 5 วันแล้ว แต่โตเกียว ⇄ เซ็นได (¥22,860) หรือโตเกียว ⇄ นากาโนะ (¥16,500) ไป-กลับครั้งเดียวไม่คุ้ม พาสใช้ได้กับรถไฟ JR East ทุกขบวนในตู้ธรรมดา ไปได้ถึง <strong>ชินอาโอโมริ อาคิตะ ชินโจ นีงาตะ และโจเอ็ตสึเมียวโค</strong> ด้วยชินคันเซ็น (รวมคารุอิซาวะและนากาโนะ) ไปนิกโกและคินุงาวะออนเซ็นด้วยรถด่วน JR–Tobu และถึงมัตสึโมโตะ อิโต และโชชิที่ขอบแผนที่ <strong>ไม่ครอบคลุม</strong> ชินคันเซ็นโทไกโดและฮอกไกโด อิซุคิวโค ฟูจิคิว รถไฟใต้ดิน และรถบัสทางด่วน ส่วน Green Car ต้องจ่ายเพิ่ม ตรวจสอบเมื่อ {dateLabel(COMPARE_CHECKED_ISO, LOCALE)}
            </p>
            <p className={styles.verdictText}>
              ตั้งแต่ 14 มีนาคม 2026 เป็นพาสใบเดียวสำหรับพื้นที่ JR East ทั้งหมด มาแทน <strong>พาสพื้นที่โทโฮคุ ({OLD_TOHOKU}) และพาสพื้นที่นากาโนะ–นีงาตะ ({OLD_NAGANO})</strong> ซึ่งเลิกขายเมื่อ 13 มีนาคม 2026 รวม Narita Express และ Tokyo Monorail ด้วย (ค่าโดยสารจากสนามบินนาริตะและสนามบินฮาเนดะเข้าโตเกียวโดยไม่ใช้พาส ดูได้ใน <Link href="/th/guides/transport/tokyo-airport-transfer" style={textLink}>คู่มือการเดินทางจากสนามบินเข้าโตเกียว</Link>) พาสนี้เหมาะสำหรับการเที่ยวภูมิภาคโทโฮคุและการเดินทางระยะไกล หากพักในโตเกียวและเที่ยวแบบไปเช้าเย็นกลับในภูมิภาคคันโต 3 วัน <Link href="/th/guides/transport/tokyo-wide-pass" style={textLink}>JR Tokyo Wide Pass</Link> ราคา ¥16,000 ถูกกว่า ถ้าเที่ยวทั่วญี่ปุ่น เลือก JR Pass 7 วัน ¥53,000
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ดู JR East Pass บน Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* R01 (30 Dec 2026): price first, shared with the English page. */}
        <JrEastPassExtras locale="th" part="price" />
        <JrEastPassExtras locale="th" part="cover" />
        <JrEastPassExtras locale="th" part="worth" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบพาสเดิมกับพาสใหม่</span>
          <h2 className={styles.sectionTitle}>ปี 2026 อะไรเปลี่ยนไป: พาสโทโฮคุและนากาโนะ นีงาตะ เทียบกับพาสใหม่</h2>
          <p className={styles.bodyText}>
            พาสสำหรับแต่ละภูมิภาคทั้งสองแบบยุติการจำหน่ายแล้ว JR East หยุดขายเมื่อ 13 มีนาคม 2026 และวันถัดมาแทนด้วย JR EAST PASS ใบเดียวที่ใช้ได้ทั้งสองภูมิภาคเดิม ราคา {PASS_5} สำหรับ 5 วัน เทียบกับ {OLD_TOHOKU} และ {OLD_NAGANO} ของพาสสำหรับแต่ละภูมิภาค 5 วันเดิม พาสที่ซื้อภายใน 13 มีนาคมยังใช้ได้จนหมดอายุ
          </p>
          <Table head={["พาส", "ราคา (ผู้ใหญ่)", "พื้นที่", "สถานะ"]}>
            {areaRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covered}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} — พาสใหม่และการเลิกขายจาก<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">ข่าวประชาสัมพันธ์ของ JR East วันที่ 28 มกราคม 2026</a> ราคาเดิมจากหน้าพาสเดิมของ JR East (jreast.co.jp/en/multi/pass/eastpass_t.html และ eastpass_n.html ฉบับเก็บถาวรช่วงมกราคม–กุมภาพันธ์ 2026)
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            ควรซื้อ JR East Pass แบบโทโฮคุ หรือแบบนากาโนะ นีงาตะ?
          </h3>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            พาสทั้งสองแบบยุติการจำหน่ายแล้ว ปัจจุบันจึงเลือกได้ระหว่าง <strong>พาสแบบ 5 วันกับ 10 วัน</strong> ถ้าเที่ยวภูมิภาคเดียว (รอบโทโฮคุ หรือนีงาตะกับนากาโนะ) เลือกพาส 5 วัน ถ้าเที่ยวทั้งสองภูมิภาคหรือต้องการเที่ยวแบบไม่เร่งรีบ เลือกพาส 10 วัน แพงกว่าเพียง ¥15,000 ทริปสั้นอาจไม่ต้องใช้พาสเลย <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">แผนการเดินทางโทโฮคุฤดูหนาว 4 วัน (ภาษาอังกฤษ)</Link> (เซ็นได ซาโอ กินซังออนเซ็น) ใช้ตั๋ว JR รวม ¥25,820
          </p>
          <p className={styles.bodyText}>
            ไปนากาโนะเพื่อดูลิงแช่ออนเซ็น? พาสครอบคลุมชินคันเซ็นโตเกียว–นากาโนะ (เร็วสุด 79 นาที) แต่รถไฟ Nagano Electric Railway และรถบัสต่อไปยังสวนเป็นของเอกชน ต้องจ่ายแยก ดูเส้นทางและค่าเข้าใน{" "}
            <Link href="/th/guides/attractions/jigokudani-snow-monkey-tour">สวนลิงจิโกกุดานิ ลิงแช่ออนเซ็น</Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>แผนที่เส้นทาง</span>
          <h2 className={styles.sectionTitle}>แผนที่เส้นทาง JR East Pass: ใช้กับชินคันเซ็นสายไหนได้บ้าง?</h2>
          <p className={styles.bodyText}>
            สามารถใช้พาสเดินทางด้วยชินคันเซ็นของ JR East ได้ตลอดทุกสาย ยกเว้นชินคันเซ็นสายโฮคุริกุที่ใช้ได้ถึงโจเอ็ตสึเมียวโค ตารางด้านล่างแสดงเส้นทางที่สามารถใช้พาสได้ อีกสองสายที่ใช้พาสไม่ได้ให้บริการโดยบริษัท JR อื่น
          </p>
          <Table head={["ชินคันเซ็น", "สถานีต้นทาง–ปลายทาง", "ใช้พาสได้ไหม"]}>
            {mapRows.map((row) => (
              <tr key={row.line}>
                <td className={styles.tdProvider}>{row.line}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.ends}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.on}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} — พื้นที่ใช้งานตามที่ JR East ระบุใน<a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">หน้า JR EAST PASS</a> (มีแผนที่เส้นทางทางการ) และ<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">ข่าวประชาสัมพันธ์วันที่ 28 มกราคม 2026</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>รถไฟ</span>
          <h2 className={styles.sectionTitle}>JR East Pass ใช้กับ Hayabusa และ Narita Express ได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ทั้งคู่ Hayabusa และ Komachi ใช้ได้ระหว่างโตเกียวถึงชินอาโอโมริในที่นั่งระบุที่นั่งชั้นปกติ และ Narita Express จากสนามบินนาริตะเป็นรถด่วนพิเศษของ JR East ที่ใช้พาสได้ ส่วนที่ใช้ไม่ได้คือชินคันเซ็นฮอกไกโดช่วงหลังสถานีชินอาโอโมริ Green Car กับ GranClass และชินคันเซ็นโทไกโด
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
            ตรวจสอบล่าสุด: {CHECKED_ISO} — สายรถไฟ รถไฟของบริษัทพันธมิตร และรถไฟไปนิกโก้ตามที่ JR East ระบุใน<a href={PRESS_URL} target="_blank" rel="noopener noreferrer">ข่าวประชาสัมพันธ์</a> หากมีแผนเดินทางไปยังพื้นที่ใกล้สุดเขตที่ใช้พาสได้ ให้ตรวจสอบสถานีสุดท้ายที่ใช้พาสได้จากแผนที่เส้นทางอย่างเป็นทางการของ JR East
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>คานาซาวะ</span>
          <h2 className={styles.sectionTitle}>JR East Pass ใช้กับชินคันเซ็นสายโฮคุริกุไปคานาซาวะได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้เพียงบางช่วง JR East เดินรถชินคันเซ็นสายโฮคุริกุจากโตเกียวถึง <strong>โจเอ็ตสึเมียวโค</strong> และพาสใช้ได้ในช่วงนี้ จึงใช้เดินทางไป <strong>คารุอิซาวะ</strong> และ <strong>นากาโนะ</strong> ได้ ช่วงจากโจเอ็ตสึเมียวโคไปโทยามะและ <strong>คานาซาวะ</strong> เป็นของ JR West จึงใช้ไม่ได้ หากต้องการเดินทางต่อจากนากาโนะไปยังลานสกี <Link href="/th/guides/transport/tokyo-to-hakuba">วิธีเดินทางจากโตเกียวไปฮาคุบะ</Link> อธิบายว่าช่วงไหนใช้พาสได้ (ชินคันเซ็นไปนากาโนะ หรือรถด่วนพิเศษ Azusa ไปสถานีฮาคุบะ) และช่วงไหนใช้ไม่ได้ (รถบัส Alpico)
          </p>
          <p className={styles.bodyText}>
            ถ้าจะไปคานาซาวะ <Link href="/th/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass</Link> (¥35,000 ตรวจสอบเมื่อ {ARCH_CHECKED}) ใช้กับโตเกียว–คานาซาวะ–โอซาก้าได้ <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>คู่มือชินคันเซ็นโตเกียว–คานาซาวะ (ภาษาอังกฤษ)</Link> เทียบพาสนี้กับตั๋วแยกและ JR Pass
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>คุ้มไหม</span>
          <h2 className={styles.sectionTitle}>JR East Pass คุ้มไหมเมื่อเทียบกับ JR Pass?</h2>
          <p className={styles.bodyText}>
            คุ้มค่าหากเดินทางไกลถึงอาโอโมริ โตเกียว → เซ็นได → ชินอาโอโมริ แล้วกลับโตเกียว ซื้อตั๋วแยกรวม {LOOP_TOTAL} เทียบกับพาส 5 วัน {PASS_5} ประหยัด {LOOP_SAVING} ส่วน JR Pass 7 วัน (¥50,000 ซื้อออนไลน์ ¥53,000 ผ่านตัวแทน) คุ้มกว่าก็ต่อเมื่อมีเกียวโตหรือโอซาก้าในเส้นทาง เพราะ JR East Pass ใช้กับชินคันเซ็นโทไกโดไม่ได้
          </p>
          <Table head={["เส้นทาง", "ค่าใช้จ่ายเมื่อซื้อตั๋วแยก", "พาส", "ผลลัพธ์"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} — ค่าโดยสารเที่ยวเดียว + ค่าธรรมเนียมรถด่วนพิเศษระบุที่นั่ง ผู้ใหญ่ ช่วงปกติ จากตารางราคา eki-net ของ JR East สำหรับตั๋วที่ซื้อตั้งแต่วันที่ 14 มีนาคม 2026 (<a href={EKI_URL} target="_blank" rel="noopener noreferrer">pr_tohoku_hokkaido_hayabusa_normal.pdf</a>) ช่วงไฮซีซันค่าธรรมเนียมรถด่วนพิเศษแพงขึ้นช่วงละ ¥200–¥400 พาสจึงยิ่งคุ้มขึ้นเล็กน้อย
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              จอง JR East Pass บน Klook →
            </KlookLink>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["แผนการเดินทางของคุณ", "คำแนะนำ", "เหตุผล"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            ก่อนชำระเงิน ควรตรวจสอบ 2 เรื่องในหน้าจอง ได้แก่ <strong>เงื่อนไขการยกเลิก</strong> และ <strong>สถานีที่ใช้แลกใบยืนยันการจอง</strong> ที่นั่งชินคันเซ็นในช่วงฤดูสกีและวันหยุดสุดสัปดาห์ช่วงใบไม้เปลี่ยนสีในโทโฮคุมักถูกจองเต็มอย่างรวดเร็ว ให้จองที่นั่งทันทีที่ได้พาส
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ตรวจสอบ JR East Pass →
            </KlookLink>
            <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              เทียบกับ Tokyo Wide Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>JR East Pass เทียบ Tokyo Wide Pass และ JR Pass</h2>
          <Table head={["พาส", "ราคา (ผู้ใหญ่ / เด็ก)", "จำนวนวัน", "เส้นทางที่ใช้ได้", "เหมาะกับ"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.days}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {COMPARE_CHECKED_ISO} — หน้าทางการของ <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR EAST PASS</a>, <a href={WIDE_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR TOKYO Wide Pass</a>, <a href={HOKKAIDO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR East-South Hokkaido Rail Pass</a>, <a href={ARCH_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">Hokuriku Arch Pass</a> และ <a href={JRP_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JAPAN RAIL PASS</a> (ตัวแทนต่างประเทศ ¥53,000 / ¥84,000 / ¥105,000) แผนที่และทริปไปเช้าเย็นกลับดูได้ใน<Link href="/th/guides/transport/tokyo-wide-pass" style={textLink}>คู่มือ JR Tokyo Wide Pass</Link> และ<Link href="/th/guides/transport/jr-pass-guide" style={textLink}>คู่มือ JR Pass</Link>
          </p>
        </section>

        <JrEastPassExtras locale="th" part="hokkaido" />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อ JR East Pass ได้ที่ไหน?</h2>
          <p className={styles.bodyText}>
            ซื้อออนไลน์ที่ JR-EAST Train Reservation หรือช่องทางจำหน่ายก่อนเดินทาง หรือซื้อในญี่ปุ่นที่ JR EAST TRAVEL SERVICE CENTER ในพื้นที่พาสและบางสถานี ต้องใช้หนังสือเดินทางที่ไม่ใช่ของญี่ปุ่น (ชาวต่างชาติที่พำนักในญี่ปุ่นก็ซื้อได้) และนำหนังสือเดินทางฉบับจริงไปรับพาส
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู JR East Pass →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            การจองที่นั่งและใบยืนยันการจองอยู่ในโทรศัพท์ จึงต้องมีอินเทอร์เน็ตมือถือใช้ได้ตั้งแต่เดินทางถึง ดูการเปรียบเทียบใน <Link href="/th/guides/esim/best-esim-japan" style={textLink}>eSIM ญี่ปุ่น</Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>จองที่นั่ง</span>
          <h2 className={styles.sectionTitle}>ใช้ JR East Pass จองที่นั่งได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ พาสรวมที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติโดยไม่มีค่าใช้จ่ายเพิ่ม ให้รับตั๋วที่นั่งที่เครื่องขายตั๋วแบบระบุที่นั่งหรือเคาน์เตอร์จำหน่ายตั๋วของ JR ก่อนขึ้นรถไฟ ส่วน Green Car และ GranClass ต้องจ่ายค่าธรรมเนียมแยก
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เที่ยวไปกลับในวันเดียว</span>
          <h2 className={styles.sectionTitle}>เที่ยว GALA Yuzawa และคารุอิซาวะ ซื้อพาสหรือจองทัวร์ดีกว่า?</h2>
          <p className={styles.bodyText}>
            ใช้ JR East Pass เดินทางไปได้ทั้งสองแห่ง แต่หากเป็นการเดินทางออกจากโตเกียวเพียงทริปเดียว <Link href="/th/guides/transport/tokyo-wide-pass" style={linkStyle}>JR Tokyo Wide Pass</Link> ราคา ¥16,000 (3 วัน ถ้าไม่ใช้พาส คารุอิซาวะไปกลับ ¥11,860 และ GALA Yuzawa ไปกลับ ¥14,260) หรือทัวร์ไปกลับในวันเดียวถูกกว่า คู่มือ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>วิธีไป GALA Yuzawa จากโตเกียว</Link> <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>เที่ยวคารุอิซาวะไปกลับ (ภาษาอังกฤษ)</Link> และ <Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>เที่ยวนิกโก้ไปกลับ (ภาษาอังกฤษ)</Link> เปรียบเทียบตัวเลือกไว้แล้ว
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทริปสกี GALA Yuzawa ไปกลับ →
            </KlookLink>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              เที่ยวคารุอิซาวะด้วยชินคันเซ็น →
            </KlookLink>
          </div>
          <Stay22Map place="yuzawa" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ฝั่งโทโฮคุ <Link href="/guides/attractions/nasu-safari-park-tickets" hrefLang="en" style={linkStyle}>Nasu Safari Park (ภาษาอังกฤษ)</Link> นั่งรถบัสจากสถานีนาสุชิโอบาระหรือสถานีคุโรอิโซะ (ผู้ใหญ่ ¥3,200 รถบัสซาฟารีจ่ายแยก)
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ที่อิวาเตะ บัตรลิฟต์สกี 1 วันที่ <Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={linkStyle}>APPI Kogen (ภาษาอังกฤษ)</Link> ราคาผู้ใหญ่ ¥9,500 ตั้งแต่วันที่ 19 ธันวาคม ส่วนบัตรขึ้นลิฟต์สกีที่ <Link href="/guides/attractions/shizukuishi-lift-ticket" hrefLang="en" style={linkStyle}>Shizukuishi (ภาษาอังกฤษ)</Link> ราคา ¥6,800
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ที่เซ็นได <Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" hrefLang="en" style={linkStyle}>Sendai Umino-Mori Aquarium (ภาษาอังกฤษ)</Link> ผู้ใหญ่ ¥2,400 เปิด 10:00–17:00 น. ถึง 19 มีนาคม
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ที่โอมิยะ <Link href="/guides/attractions/railway-museum-saitama-tickets" hrefLang="en" style={linkStyle}>พิพิธภัณฑ์รถไฟไซตามะ (ภาษาอังกฤษ)</Link> ค่าเข้าชมผู้ใหญ่ ¥1,500 หากซื้อล่วงหน้าไม่เกินวันก่อนเข้าชม และ ¥1,600 หากซื้อในวันเข้าชม
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="กิจกรรมแนะนำสำหรับทริปด้วย JR East Pass"
          intro="พาสใช้สำหรับการเดินทางด้วยรถไฟ ส่วนรายการด้านล่างเป็นกิจกรรมสำหรับเที่ยวเมื่อถึงจุดหมาย ตรวจสอบราคาล่าสุดสำหรับวันที่ต้องการเดินทางได้จากหน้าจอง"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "ทัวร์กินซังออนเซ็น (2026–27): ไปกลับ ฤดูหนาว และตะเกียงแก๊ส (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/zao-snow-monsters-tour", title: "ทัวร์ซาโอะ จูเฮียว สโนว์มอนสเตอร์ 2026-27: ฤดูกาล กระเช้าลอยฟ้า และวิธีเดินทาง" },
            { href: "/th/guides/transport/hokuriku-arch-pass", title: "Hokuriku Arch Pass ราคา 2026: ¥35,000 7 วัน" },
            { href: "/th/guides/transport/tokyo-wide-pass", title: "JR Tokyo Wide Pass 2026: ราคา ¥16,000 ใช้ที่ไหนได้ คุ้มไหม" },
            { href: "/th/guides/transport/jr-pass-guide", title: "ราคา JR Pass 2026: ราคาใหม่ และคุ้มไหม" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "ชินคันเซ็นโตเกียว–คานาซาวะ (2026): เวลา ราคา พาส (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/hokkaido-rail-pass", title: "Hokkaido Rail Pass (2026): ราคา และคุ้มไหม" },
            { href: "/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "GALA Yuzawa เปิดเดือนไหน 2026-27" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "เที่ยวคารุอิซาวะไปกลับจากโตเกียว (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/jigokudani-snow-monkey-tour", title: "สวนลิงจิโกกุดานิ ลิงแช่ออนเซ็น 2027 ทัวร์" },
            { href: "/guides/attractions/nikko-day-trip", title: "เที่ยวนิกโก้ไปกลับจากโตเกียว (ภาษาอังกฤษ)" },
            { href: "/guides/transport", title: "คู่มือการเดินทางในญี่ปุ่นเพิ่มเติม (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>พาสใบเดียวสำหรับโทโฮคุ นีงาตะ และนากาโนะ</h2>
            <p className={styles.ctaBannerDesc}>
              {PASS_5} สำหรับ 5 วัน หรือ {PASS_10} สำหรับ 10 วัน รวมที่นั่งชินคันเซ็น ถ้าเที่ยวไปกลับจากโตเกียวอย่างเดียว <Link href="/th/guides/transport/tokyo-wide-pass" style={{ color: "inherit", fontWeight: 700 }}>JR Tokyo Wide Pass</Link> ราคาไม่ถึงครึ่ง
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู JR East Pass →
              </KlookLink>
              <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู Tokyo Wide Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
