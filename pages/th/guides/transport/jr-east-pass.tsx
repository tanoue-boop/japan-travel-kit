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

// Thai edition of /guides/transport/jr-east-pass, as of 2026-12-03 (task jtk-20261203-TR03).
// Same sections, tables, FAQ (9) and Klook CTAs as the English page, in the same order. Every
// price, date and source is the English page's; nothing added and no first-hand claims.
// Title term: the Latin "JR East Pass" — JR East's own Thai pages keep the English name
// (jreast.co.jp/th/multi/pass/eastpass.html "JR EAST PASS", eastpass_n.html
// "JR EAST PASS - บริเวณ Nagano, Niigata -"), and Thai results write the areas as โทโฮคุ /
// นากาโนะ / นีงาตะ.
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/jr-east-pass";
const TITLE = "JR East Pass 2026: ราคา ¥35,000 โทโฮคุ นากาโนะ นีงาตะ คุ้มไหม";
const H1 = "JR East Pass 2026: ราคา ¥35,000 ใช้ที่ไหนได้ และคุ้มไหม?";
const DESC =
  "JR East Pass รวมเป็นใบเดียวตั้งแต่มีนาคม 2026 ราคา 5 วัน ¥35,000 หรือ 10 วัน ¥50,000 ใช้กับชินคันเซ็นไปโทโฮคุ นีงาตะ และนากาโนะได้ แต่ไปคานาซาวะไม่ได้";

const CHECKED_ISO = "2026-11-30";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FIRST_READ = dateLabel("2026-11-03", LOCALE);
const WIDE_CHECKED = dateLabel("2026-10-30", LOCALE);
const ARCH_CHECKED = dateLabel("2026-10-26", LOCALE);

const PASS_5 = "¥35,000";
const PASS_10 = "¥50,000";
const MODEL_ROUTE = "¥52,000";

const PASS_URL = klookFor(jrEastPass.url, LOCALE);
const WIDE_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const ESIM_LABEL = "ดูราคา eSIM ของ Klook →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { item: "5 วันติดต่อกัน", adult: PASS_5, child: "¥17,500", note: "เริ่มนับจากวันที่คุณเลือก" },
  { item: "10 วันติดต่อกัน", adult: PASS_10, child: "¥25,000", note: "แพงกว่าพาส 5 วันเพียง ¥15,000" },
  {
    item: "เด็ก 0–5 ปี",
    adult: "—",
    child: "ฟรี",
    note: "หน้าจองของ Klook ระบุว่าเด็กอายุต่ำกว่า 6 ปีที่ไม่ใช้ที่นั่งเดินทางได้ฟรี",
  },
  {
    item: "ผู้ที่ซื้อได้",
    adult: "ผู้ถือหนังสือเดินทางต่างชาติ",
    child: "—",
    note: "JR East ขายให้เฉพาะผู้ถือหนังสือเดินทางที่ไม่ใช่ของญี่ปุ่น ต้องนำหนังสือเดินทางฉบับจริงไปรับพาส",
  },
];

/** พาสรายภูมิภาคที่เลิกขายแล้ว เทียบกับพาสปัจจุบัน */
const areaRows = [
  {
    pass: "JR EAST PASS (Tohoku area)",
    status: "✗ เลิกขาย 13 มีนาคม 2026",
    covered: "ชินคันเซ็นโทโฮคุ อากิตะ ยามากาตะ และสาย JR East ทางเหนือ",
    now: "รวมอยู่ใน JR EAST PASS ใบเดียว",
  },
  {
    pass: "JR EAST PASS (Nagano, Niigata area)",
    status: "✗ เลิกขาย 13 มีนาคม 2026",
    covered: "ชินคันเซ็นโจเอ็ตสึ ชินคันเซ็นสายโฮคุริกุถึงโจเอ็ตสึเมียวโค และสายในนากาโนะกับนีงาตะ",
    now: "รวมอยู่ใน JR EAST PASS ใบเดียว",
  },
  {
    pass: "JR EAST PASS (ปัจจุบัน)",
    status: "✓ วางขายตั้งแต่ 14 มีนาคม 2026",
    covered: "JR East ทุกสาย ทั้งสองภูมิภาคเดิม และรถไฟพันธมิตรด้านล่าง",
    now: `${PASS_5} สำหรับ 5 วัน หรือ ${PASS_10} สำหรับ 10 วัน ติดต่อกัน`,
  },
];

const coverageRows = [
  {
    service: "ชินคันเซ็นโทโฮคุ อากิตะ ยามากาตะ และโจเอ็ตสึ",
    allowed: "✓ ใช้ได้",
    note: "ใช้ได้ทั้งแบบระบุที่นั่งและไม่ระบุที่นั่งในตู้โดยสารชั้นปกติของชินคันเซ็น JR East จึงไปเซ็นได โมริโอกะ อาโอโมริ อากิตะ ยามากาตะ และนีงาตะได้ทั้งหมด",
  },
  {
    service: "ชินคันเซ็นสายโฮคุริกุ โตเกียว – โจเอ็ตสึเมียวโค",
    allowed: "✓ เฉพาะช่วงของ JR East",
    note: "ไปคารุอิซาวะและนากาโนะได้ ช่วงหลังโจเอ็ตสึเมียวโคเป็นของ JR West จึงไปโทยามะและคานาซาวะไม่ได้",
  },
  {
    service: "รถด่วนพิเศษ รถด่วน รถเร็ว และรถไฟธรรมดาของ JR East (รวม BRT)",
    allowed: "✓ ใช้ได้",
    note: "รวม Narita Express จากสนามบินนาริตะด้วย",
  },
  {
    service: "Tokyo Monorail, Aoimori Railway, IGR Iwate Galaxy Railway, Sendai Airport Transit, Sanriku Railway, Hokuetsu Express, Echigo Tokimeki Railway (นาโอเอ็ตสึ–อาราอิ)",
    allowed: "✓ ใช้ได้",
    note: "รถไฟพันธมิตรที่ JR East ระบุสำหรับพาสนี้",
  },
  {
    service: "ชินคันเซ็นฮอกไกโด (ชินอาโอโมริ – ชินฮาโกดาเตะโฮคุโตะ)",
    allowed: "✗ ใช้ไม่ได้",
    note: "เดินรถโดย JR Hokkaido ช่วงนี้ JR East ขาย JR East–South Hokkaido Rail Pass แยกต่างหาก",
  },
  {
    service: "ชินคันเซ็นโทไกโด (โตเกียว – เกียวโต – โอซาก้า)",
    allowed: "✗ ใช้ไม่ได้",
    note: "เดินรถโดย JR Central ไม่มีพาสของ JR East ใบไหนใช้ได้",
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

const fareRows = [
  {
    journey: "ตัวอย่างของ JR East: Narita Express + ชินคันเซ็นโทโฮคุไปอาโอโมริผ่านเซ็นได แบบระบุที่นั่ง",
    fare: `ประมาณ ${MODEL_ROUTE}`,
    source: `JR East ตรวจสอบเมื่อ ${FIRST_READ}`,
    note: `เทียบกับพาส 5 วัน ${PASS_5} ประหยัดได้ประมาณ ¥17,000`,
  },
  {
    journey: "สนามบินนาริตะ → โตเกียว, N'EX เที่ยวเดียว",
    fare: "¥3,140",
    source: `JR East ตรวจสอบเมื่อ ${WIDE_CHECKED}`,
    note: "ใช้พาสได้ถ้าการเดินทางจากสนามบินอยู่ในวันที่พาสใช้ได้",
  },
  {
    journey: "ตั๋วแยกโตเกียว ⇄ เซ็นได นากาโนะ หรือเอจิโกะยูซาวะ",
    fare: "ไม่ได้ระบุ",
    source: "—",
    note: "JR East ไม่ได้เผยแพร่ตารางค่าโดยสารภาษาอังกฤษที่ตรวจสอบได้สำหรับเส้นทางเหล่านี้ เราจึงไม่ใส่ตัวเลขแทนการคาดเดา ตรวจสอบได้ในระบบค้นหาเส้นทางของ JR East ตามวันเดินทางของคุณ",
  },
];

const worthRows = [
  {
    plan: "โตเกียว → เซ็นได → อาโอโมริ ไปกลับใน 5 วัน",
    verdict: "✓ ซื้อพาส",
    why: `ตัวอย่างของ JR East คิดเฉพาะขาไปทางเหนือก็ประมาณ ${MODEL_ROUTE} เทียบกับพาส ${PASS_5}`,
  },
  {
    plan: "โตเกียว เที่ยวรอบโทโฮคุ และแวะนีงาตะหรือนากาโนะใน 10 วัน",
    verdict: "✓ ซื้อพาส 10 วัน",
    why: `${PASS_10} ใช้ได้ทั้งสองภูมิภาคเดิม ก่อนมีนาคม 2026 ต้องใช้พาส 2 ใบ`,
  },
  {
    plan: "เที่ยวไปกลับจากโตเกียวแค่นิกโก้ คารุอิซาวะ หรือ GALA Yuzawa",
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
    price: `${PASS_5} (5 วัน) / ${PASS_10} (10 วัน)`,
    covers: "JR East ทุกสาย รวมชินคันเซ็นโทโฮคุ โจเอ็ตสึ อากิตะ ยามากาตะ และโฮคุริกุถึงโจเอ็ตสึเมียวโค",
    pick: "ไปโทโฮคุ นีงาตะ หรือนากาโนะไกลกว่าการเที่ยวไปกลับจากโตเกียว",
  },
  {
    pass: "JR Tokyo Wide Pass",
    price: "¥16,000 (3 วัน)",
    covers: "JR East ในภูมิภาคคันโต รวม Fujikyu ไปคาวากุจิโกะ คารุอิซาวะ และ GALA Yuzawa",
    pick: "พักในโตเกียวแล้วเที่ยวไปกลับ 2–3 วัน",
  },
  {
    pass: "Hokuriku Arch Pass",
    price: "¥35,000 (7 วัน)",
    covers: "โตเกียว–คานาซาวะ–โอซาก้า ผ่านชินคันเซ็นสายโฮคุริกุ",
    pick: "โตเกียวไปคานาซาวะแล้วต่อไปคันไซ",
  },
  {
    pass: "JAPAN RAIL PASS (ทั่วประเทศ)",
    price: "¥53,000 / ¥84,000 / ¥105,000 (7 / 14 / 21 วัน)",
    covers: "JR ทั่วประเทศ รวมชินคันเซ็นโทไกโดและฮอกไกโด (Nozomi และ Mizuho ต้องจ่ายเพิ่ม)",
    pick: "ทริปที่เที่ยวทั้งญี่ปุ่นตะวันออกและตะวันตก",
  },
];

const buySteps = [
  {
    title: "ซื้อออนไลน์ก่อนเดินทาง",
    desc: `ผ่านเว็บไซต์ JR-EAST Train Reservation ของ JR East หรือช่องทางซื้ออย่าง Klook ซึ่งต้องนำใบยืนยันการจองไปแลกที่สถานีหลักของ JR East ตรวจสอบเมื่อ ${FIRST_READ}`,
  },
  {
    title: "รับพาสด้วยหนังสือเดินทางฉบับจริง",
    desc: "รับได้ที่ JR EAST Travel Service Center หรือเครื่องขายตั๋วแบบระบุที่นั่งที่มีเครื่องอ่านหนังสือเดินทาง ใช้สำเนาไม่ได้",
  },
  {
    title: "เลือกวันติดต่อกัน",
    desc: "5 หรือ 10 วันนับต่อเนื่องจากวันเริ่มต้น ไม่มีแบบเลือกวันเองแล้ว เพราะแบบ ‘5 วันใดก็ได้ภายใน 14 วัน’ ของพาสรายภูมิภาคเดิมยกเลิกไปพร้อมกัน",
  },
  {
    title: "จองที่นั่งก่อนขึ้นรถไฟ",
    desc: "พาสรวมที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติ ให้รับตั๋วที่นั่งที่เครื่องขายตั๋วหรือสำนักงานขายตั๋ว JR ก่อนขึ้นรถไฟ โดยเฉพาะขบวนที่ระบุที่นั่งทั้งขบวนอย่าง Hayabusa",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR East Pass ราคาเท่าไหร่?",
    a: "JR EAST PASS ราคา ¥35,000 สำหรับ 5 วันติดต่อกัน (เด็ก ¥17,500) หรือ ¥50,000 สำหรับ 10 วันติดต่อกัน (เด็ก ¥25,000) เป็นราคาของ JR East ตั้งแต่ 14 มีนาคม 2026 ตรวจสอบเมื่อ 17 พฤศจิกายน 2026",
  },
  {
    q: "ควรซื้อ JR East Pass แบบโทโฮคุ หรือแบบนากาโนะ นีงาตะ?",
    a: "ทั้งสองแบบไม่มีขายแล้ว JR East เลิกขายพาสพื้นที่โทโฮคุและพื้นที่นากาโนะ นีงาตะเมื่อ 13 มีนาคม 2026 และแทนด้วย JR EAST PASS ใบเดียวที่ใช้ได้กับ JR East ทุกสาย ตอนนี้ให้เลือกระหว่างแบบ 5 วัน (¥35,000) กับ 10 วัน (¥50,000)",
  },
  {
    q: "JR East Pass คุ้มไหม?",
    a: "คุ้มสำหรับการเดินทางไกลขึ้นเหนือจากโตเกียว ตัวอย่างของ JR East คือ Narita Express + ชินคันเซ็นโทโฮคุไปอาโอโมริผ่านเซ็นไดแบบระบุที่นั่ง ซื้อแยกประมาณ ¥52,000 เทียบกับพาส 5 วัน ¥35,000 ถ้าเที่ยวไปกลับจากโตเกียวอย่างเดียว JR Tokyo Wide Pass ¥16,000 ถูกกว่า",
  },
  {
    q: "JR East Pass ใช้กับชินคันเซ็นสายโฮคุริกุไปคานาซาวะได้ไหม?",
    a: "ไม่ได้ ใช้ได้เฉพาะช่วงของ JR East คือโตเกียวถึงโจเอ็ตสึเมียวโค จึงไปคารุอิซาวะและนากาโนะได้ แต่ไปโทยามะและคานาซาวะไม่ได้ ถ้าจะไปคานาซาวะ ลองดู Hokuriku Arch Pass (¥35,000) หรือซื้อตั๋วแยก",
  },
  {
    q: "JR East Pass จองที่นั่งได้ไหม?",
    a: "ได้ พาสรวมที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติโดยไม่มีค่าใช้จ่ายเพิ่ม ให้รับตั๋วที่นั่งที่เครื่องขายตั๋วแบบระบุที่นั่งหรือสำนักงานขายตั๋ว JR ก่อนขึ้นรถไฟ ส่วน Green Car และ GranClass ต้องจ่ายเพิ่ม",
  },
  {
    q: "JR East Pass ใช้วันติดต่อกัน หรือเลือกวันเองได้?",
    a: "ใช้วันติดต่อกัน พาสปัจจุบันใช้ได้ 5 หรือ 10 วันต่อเนื่องจากวันเริ่มต้นที่คุณเลือก แบบ ‘5 วันใดก็ได้ภายใน 14 วัน’ เป็นของพาสรายภูมิภาคเดิม ซึ่งยกเลิกไปเมื่อมีนาคม 2026",
  },
  {
    q: "JR East Pass ต่างจาก Tokyo Wide Pass อย่างไร?",
    a: "JR Tokyo Wide Pass ราคา ¥16,000 สำหรับ 3 วัน ใช้ได้ในภูมิภาคคันโต รวมคาวากุจิโกะ นิกโก้ คารุอิซาวะ และ GALA Yuzawa ส่วน JR EAST PASS ราคา ¥35,000 สำหรับ 5 วัน ใช้ได้กับ JR East ทุกสาย รวมเซ็นได อาโอโมริ อากิตะ ยามากาตะ นีงาตะ และนากาโนะ",
  },
  {
    q: "JR East Pass ใช้กับ Narita Express และ Tokyo Monorail ได้ไหม?",
    a: "ได้ Narita Express เป็นรถไฟของ JR East และ Tokyo Monorail ไปฮาเนดะเป็นหนึ่งในรถไฟพันธมิตรของพาสนี้",
  },
  {
    q: "JR East Pass ไปฮอกไกโดได้ไหม?",
    a: "ไม่ได้ ชินคันเซ็นฮอกไกโดหลังชินอาโอโมริเดินรถโดย JR Hokkaido เส้นทางนี้ JR East ขาย JR East–South Hokkaido Rail Pass แยกต่างหาก และเมื่อถึงฮอกไกโดแล้ว ใช้ Hokkaido Rail Pass เที่ยวทั่วเกาะได้",
  },
];

const tours = [
  withKlookLocale(jrEastPass, LOCALE, {
    title: "JR EAST PASS (5 หรือ 10 วันติดต่อกัน)",
    desc: "พาสรายภูมิภาคใบเดียวของ JR East ที่ขายบน Klook ใช้ได้กับ JR East ทุกสาย รวมชินคันเซ็นโทโฮคุ โจเอ็ตสึ อากิตะ ยามากาตะ และโฮคุริกุ (ถึงโจเอ็ตสึเมียวโค) รับพาสที่สถานีหลักของ JR East",
  }),
  withKlookLocale(galaNaebaSkiDayTripTokyo, LOCALE, {
    title: "ทริปสกี GALA Yuzawa / Naeba ไปกลับจากโตเกียว",
    desc: "ทริปไปกลับในวันเดียวช่วงฤดูหนาวจากโตเกียวไปลานสกีย่านยูซาวะด้วยรถเช่าเหมา เลือกลานสกีตอนจอง",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "เที่ยวคารุอิซาวะไปกลับจากโตเกียวด้วยชินคันเซ็น",
    desc: "แบบเที่ยวเอง: ชินคันเซ็นสายโฮคุริกุไปกลับ หน้าจองแนะนำ Prince Shopping Plaza, Kyu-Karuizawa Ginza, Karuizawa Taliesin และสระคุโมบะ",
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
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            ตั้งแต่มีนาคม 2026 ญี่ปุ่นตะวันออกทั้งหมดใช้พาสใบเดียว สรุปราคาของ JR East พาสใช้ได้ถึงไหน และเมื่อไหร่ที่ Tokyo Wide Pass หรือ JR Pass คุ้มกว่า
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาเมื่อ ${CHECKED}`, "ตัวเลขทางการของ JR East", "อธิบายพาสรายภูมิภาคเดิม"].map((t) => (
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
                <p className={styles.verdictStatLabel}>จำนวนวัน</p>
                <p className={styles.verdictStatValue}>ติดต่อกัน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>คานาซาวะ</p>
                <p className={styles.verdictStatValue}>ใช้ไม่ได้</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR East Pass</strong> (JR EAST PASS) คือพาสใบเดียวที่ใช้ได้กับ JR East ทุกสายจากโตเกียวไปอาโอโมริ นีงาตะ และนากาโนะ ราคา <strong>{PASS_5}</strong> สำหรับ 5 วันติดต่อกัน หรือ <strong>{PASS_10}</strong> สำหรับ 10 วัน (เด็ก ¥17,500 และ ¥25,000) ตั้งแต่ 14 มีนาคม 2026 เหลือพาสใบเดียว <strong>พาสพื้นที่โทโฮคุและพื้นที่นากาโนะ นีงาตะเดิมเลิกขายเมื่อ 13 มีนาคม 2026</strong> และแบบเลือก 5 วันเองก็ยกเลิกไปด้วย ใช้ได้กับ JR East ทุกสายทั้งแบบระบุที่นั่งและไม่ระบุที่นั่งในตู้โดยสารชั้นปกติ ได้แก่ <strong>ชินคันเซ็นโทโฮคุ อากิตะ ยามากาตะ และโจเอ็ตสึ</strong> และ <strong>ชินคันเซ็นสายโฮคุริกุถึงโจเอ็ตสึเมียวโค</strong> (ไปคารุอิซาวะและนากาโนะได้ แต่ไปคานาซาวะไม่ได้) รวมถึง Narita Express, Tokyo Monorail และรถไฟพันธมิตร 6 สาย (ค่าโดยสารจากนาริตะและฮาเนดะเข้าโตเกียวโดยไม่ใช้พาส ดูได้ใน <Link href="/guides/transport/tokyo-airport-transfer" hrefLang="en" style={textLink}>คู่มือเดินทางจากสนามบินโตเกียว (ภาษาอังกฤษ)</Link>) ใช้กับชินคันเซ็นโทไกโดและฮอกไกโดไม่ได้ ตัวอย่างของ JR East คือ N&apos;EX + ชินคันเซ็นโทโฮคุไปอาโอโมริผ่านเซ็นได ซื้อแยกประมาณ <strong>{MODEL_ROUTE}</strong> พาสนี้เหมาะกับโทโฮคุและการเดินทางไกล ถ้าเที่ยวไปกลับในคันโตจากโตเกียว 3 วัน <Link href="/th/guides/transport/tokyo-wide-pass" style={textLink}>JR Tokyo Wide Pass</Link> ราคา ¥16,000 ถูกกว่า ถ้าเที่ยวทั่วญี่ปุ่น เลือก JR Pass 7 วัน ¥53,000 ตรวจสอบเมื่อ {CHECKED}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ดู JR East Pass บน Klook →
              </KlookLink>
              <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ดู JR Tokyo Wide Pass แทน →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>JR East Pass ราคาเท่าไหร่?</h2>
          <p className={styles.bodyText}>
            {PASS_5} สำหรับ 5 วันติดต่อกัน หรือ {PASS_10} สำหรับ 10 วัน เด็กอายุ 6–11 ปีจ่ายครึ่งราคา
          </p>
          <Table head={["พาส", "ผู้ใหญ่", "เด็ก (6–11 ปี)", "หมายเหตุ"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} จากหน้าพาสของ JR East (jreast.co.jp/en/multi/pass/eastpass.html) และข่าวประชาสัมพันธ์วันที่ 28 มกราคม 2026 (jreast.co.jp/e/press/pdf/0128_pass_en.pdf) กติกาเด็กอายุต่ำกว่า 6 ปีอ้างอิงตามหน้าจองของ Klook
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>โทโฮคุ หรือนากาโนะ นีงาตะ?</span>
          <h2 className={styles.sectionTitle}>ควรซื้อ JR East Pass แบบโทโฮคุ หรือแบบนากาโนะ นีงาตะ?</h2>
          <p className={styles.bodyText}>
            ไม่ต้องเลือก เพราะทั้งสองแบบเลิกขายแล้ว JR East หยุดขายพาสรายภูมิภาคทั้งสองแบบเมื่อ 13 มีนาคม 2026 และวันถัดมาแทนด้วย JR EAST PASS ใบเดียวที่ใช้ได้ทั้งสองภูมิภาคเดิม คู่มือเก่าที่เทียบสองแบบนี้กำลังพูดถึงพาสที่ซื้อไม่ได้แล้ว
          </p>
          <Table head={["พาส", "สถานะ", "พื้นที่", "ตอนนี้"]}>
            {areaRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covered}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.now}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            สิ่งที่ต้องเลือกจริง ๆ คือ <strong>5 วัน หรือ 10 วัน</strong> ถ้าเที่ยวภูมิภาคเดียว (รอบโทโฮคุ หรือนีงาตะกับนากาโนะ) เลือกพาส 5 วัน ถ้าเที่ยวทั้งสองภูมิภาคหรืออยากเที่ยวช้า ๆ เลือกพาส 10 วัน แพงกว่าเพียง ¥15,000 ทริปสั้นอาจไม่ต้องใช้พาสเลย <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">แผนการเดินทางโทโฮคุฤดูหนาว 4 วัน (ภาษาอังกฤษ)</Link> (เซ็นได ซาโอ กินซังออนเซ็น) ใช้ตั๋ว JR รวม ¥25,820
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใช้กับอะไรได้</span>
          <h2 className={styles.sectionTitle}>JR East Pass ใช้กับอะไรได้บ้าง?</h2>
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
            สายรถไฟและรถไฟพันธมิตรตามที่ JR East ระบุ ตรวจสอบเมื่อ {FIRST_READ} ถ้าแผนการเดินทางใกล้ขอบพื้นที่ ให้ตรวจสอบสถานีปลายเขตในแผนที่เส้นทางอย่างเป็นทางการของ JR East
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>คานาซาวะ</span>
          <h2 className={styles.sectionTitle}>JR East Pass ใช้กับชินคันเซ็นสายโฮคุริกุไปคานาซาวะได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้เพียงบางช่วง JR East เดินรถชินคันเซ็นสายโฮคุริกุจากโตเกียวถึง <strong>โจเอ็ตสึเมียวโค</strong> และพาสใช้ได้ในช่วงนี้ ซึ่งพอสำหรับ <strong>คารุอิซาวะ</strong> และ <strong>นากาโนะ</strong> ช่วงจากโจเอ็ตสึเมียวโคไปโทยามะและ <strong>คานาซาวะ</strong> เป็นของ JR West จึงใช้ไม่ได้ ถ้าจะไปลานสกีหลังนากาโนะ <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en">วิธีเดินทางจากโตเกียวไปฮาคุบะ (ภาษาอังกฤษ)</Link> อธิบายว่าช่วงไหนใช้พาสได้ (ชินคันเซ็นไปนากาโนะ หรือรถไฟ Azusa ไปสถานีฮาคุบะ) และช่วงไหนใช้ไม่ได้ (รถบัส Alpico)
          </p>
          <p className={styles.bodyText}>
            ถ้าจะไปคานาซาวะ <Link href="/guides/transport/hokuriku-arch-pass" hrefLang="en" style={linkStyle}>Hokuriku Arch Pass (ภาษาอังกฤษ)</Link> (¥35,000 ตรวจสอบเมื่อ {ARCH_CHECKED}) ใช้กับโตเกียว–คานาซาวะ–โอซาก้าได้ <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>คู่มือชินคันเซ็นโตเกียว–คานาซาวะ (ภาษาอังกฤษ)</Link> เทียบพาสนี้กับตั๋วแยกและ JR Pass
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>คุ้มไหม</span>
          <h2 className={styles.sectionTitle}>JR East Pass คุ้มไหม?</h2>
          <p className={styles.bodyText}>
            ถ้าเดินทางไกลขึ้นเหนือ คุ้มแน่นอน ตัวอย่างของ JR East คือ Narita Express + ชินคันเซ็นโทโฮคุไปอาโอโมริผ่านเซ็นไดแบบระบุที่นั่ง ซื้อแยกประมาณ {MODEL_ROUTE} เทียบกับพาส 5 วัน {PASS_5} เราไม่ได้ใส่ค่าโดยสารตั๋วแยกโตเกียว–เซ็นได โตเกียว–นากาโนะ และโตเกียว–เอจิโกะยูซาวะ เพราะ JR East ไม่ได้เผยแพร่ตารางค่าโดยสารภาษาอังกฤษที่ตรวจสอบได้
          </p>
          <Table head={["เส้นทาง", "ค่าโดยสารปกติ", "แหล่งข้อมูล", "รายละเอียด"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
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
            ก่อนจ่ายเงิน ให้ดู 2 เรื่องในหน้าจอง คือ <strong>เงื่อนไขการยกเลิก</strong> และ <strong>สถานีที่ใช้แลกใบยืนยันการจอง</strong> ชินคันเซ็นช่วงฤดูสกีและวันหยุดสุดสัปดาห์ช่วงใบไม้เปลี่ยนสีในโทโฮคุเต็มเร็ว ให้จองที่นั่งทันทีที่ได้พาส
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
          <Table head={["พาส", "ราคา (ผู้ใหญ่)", "ใช้กับอะไรได้", "เหมาะกับ"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            JR EAST PASS ตรวจสอบเมื่อ {CHECKED} Tokyo Wide Pass จาก<Link href="/th/guides/transport/tokyo-wide-pass" style={textLink}>คู่มือ JR Tokyo Wide Pass</Link> ({WIDE_CHECKED}) ราคา JAPAN RAIL PASS จากตัวแทนจำหน่ายต่างประเทศตั้งแต่ 1 ตุลาคม 2026 จาก<Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>คู่มือ JR Pass (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อและรับ JR East Pass ได้ที่ไหน?</h2>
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
          <h2 className={styles.sectionTitle}>JR East Pass จองที่นั่งได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ พาสรวมที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติโดยไม่มีค่าใช้จ่ายเพิ่ม ให้รับตั๋วที่นั่งที่เครื่องขายตั๋วแบบระบุที่นั่งหรือสำนักงานขายตั๋ว JR ก่อนขึ้นรถไฟ ส่วน Green Car และ GranClass ต้องจ่ายค่าธรรมเนียมแยก
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เที่ยวไปกลับในวันเดียว</span>
          <h2 className={styles.sectionTitle}>GALA Yuzawa และคารุอิซาวะ ใช้พาสหรือทัวร์ดี?</h2>
          <p className={styles.bodyText}>
            ทั้งสองแห่งใช้ JR East Pass ได้ แต่ถ้าเป็นทริปเดียวที่ออกจากโตเกียว <Link href="/th/guides/transport/tokyo-wide-pass" style={linkStyle}>JR Tokyo Wide Pass</Link> ราคา ¥16,000 (3 วัน ถ้าไม่ใช้พาส คารุอิซาวะไปกลับ ¥11,860 และ GALA Yuzawa ไปกลับ ¥14,260) หรือทัวร์ไปกลับในวันเดียวถูกกว่า คู่มือ <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>วิธีไป GALA Yuzawa จากโตเกียว</Link> <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>เที่ยวคารุอิซาวะไปกลับ (ภาษาอังกฤษ)</Link> และ <Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>เที่ยวนิกโก้ไปกลับ (ภาษาอังกฤษ)</Link> เปรียบเทียบตัวเลือกไว้แล้ว
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทริปสกี GALA Yuzawa ไปกลับ →
            </KlookLink>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              เที่ยวคารุอิซาวะด้วยชินคันเซ็น →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ฝั่งโทโฮคุ <Link href="/guides/attractions/nasu-safari-park-tickets" hrefLang="en" style={linkStyle}>Nasu Safari Park (ภาษาอังกฤษ)</Link> นั่งรถบัสจากสถานีนาสุชิโอบาระหรือสถานีคุโรอิโซะ (ผู้ใหญ่ ¥3,200 รถบัสซาฟารีจ่ายแยก)
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ที่อิวาเตะ บัตรลิฟต์สกี 1 วันที่ <Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={linkStyle}>APPI Kogen (ภาษาอังกฤษ)</Link> ราคาผู้ใหญ่ ¥9,500 ตั้งแต่ 19 ธันวาคม และที่ <Link href="/guides/attractions/shizukuishi-lift-ticket" hrefLang="en" style={linkStyle}>Shizukuishi (ภาษาอังกฤษ)</Link> ¥6,800
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ที่เซ็นได <Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" hrefLang="en" style={linkStyle}>Sendai Umino-Mori Aquarium (ภาษาอังกฤษ)</Link> ผู้ใหญ่ ¥2,400 เปิด 10:00–17:00 น. ถึง 19 มีนาคม
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ที่โอมิยะ <Link href="/guides/attractions/railway-museum-saitama-tickets" hrefLang="en" style={linkStyle}>พิพิธภัณฑ์รถไฟไซตามะ (ภาษาอังกฤษ)</Link> ผู้ใหญ่ ¥1,500 ถ้าซื้อภายในวันก่อนหน้า และ ¥1,600 ถ้าซื้อในวันนั้น
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="จองอะไรต่อสำหรับทริป JR East"
          intro="พาสครอบคลุมรถไฟ ส่วนรายการด้านล่างสำหรับวันเที่ยวที่ปลายทาง เปิดหน้าจองเพื่อดูราคาปัจจุบันตามวันเดินทางของคุณ"
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "ทัวร์กินซังออนเซ็น (2026–27): ไปกลับ ฤดูหนาว และตะเกียงแก๊ส (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/zao-snow-monsters-tour", title: "ทัวร์ปีศาจหิมะซาโอ (2026–27): ฤดูกาล กระเช้า และทัวร์ (ภาษาอังกฤษ)" },
            { href: "/guides/transport/hokuriku-arch-pass", title: "JR Hokuriku Arch Pass 2026: ราคา ใช้กับอะไรได้ คุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/tokyo-wide-pass", title: "JR Tokyo Wide Pass 2026: ราคา ¥16,000 ใช้ที่ไหนได้ คุ้มไหม" },
            { href: "/guides/transport/jr-pass-guide", title: "ราคา JR Pass 2026: ราคาใหม่ และคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "ชินคันเซ็นโตเกียว–คานาซาวะ (2026): เวลา ราคา พาส (ภาษาอังกฤษ)" },
            { href: "/guides/transport/hokkaido-rail-pass", title: "Hokkaido Rail Pass (2026): ราคา และคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "สกี GALA Yuzawa จากโตเกียว 2026-27" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "เที่ยวคารุอิซาวะไปกลับจากโตเกียว (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/jigokudani-snow-monkey-tour", title: "ลิงหิมะจิโกกุดานิ 2027: ทัวร์จากโตเกียว" },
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
