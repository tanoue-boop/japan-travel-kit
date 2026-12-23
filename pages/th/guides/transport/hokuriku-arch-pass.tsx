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
  hokurikuArchPass,
  kanazawaHotels,
  klookEsim,
  shinkansenTokyoKanazawa,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoTakayamaKanazawaDayTour,
  toyamaHotels,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ThunderbirdLine from "../../../../components/ThunderbirdLine";
import HokurikuArchExtras from "../../../../components/HokurikuArchExtras";
import Stay22Map from "../../../../components/Stay22Map";

// Thai edition of /guides/transport/hokuriku-arch-pass, as of 2026-12-05 (task jtk-20261205-TR01).
// Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the same order. Every
// price, date and source is the English page's; nothing added and no first-hand claims.
// Title term: the Latin "Hokuriku Arch Pass" — JR West's Thai pass page
// (westjr.co.jp/travel-information/th/tickets-passes/other/hokuriku-arch-pass/, title
// "ข้อมูลเกี่ยวกับ Hokuriku Arch Pass") and JR East's Thai page (jreast.co.jp/th/multi/pass/hokurikuarch.html)
// keep the English name; Thai results search it with คุ้มไหม and ราคา.
// Klook ad id: the spare list in data/klook-adids.json was empty on 5 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/hokuriku-arch-pass";
// 7 Dec 2026 (Rank R03): title = H1 (one string, as in the English edition), first paragraph and the
// Tokyo → Kanazawa → Kyoto → Osaka ¥21,480 row match the English page; Kurobe Gorge benefit (ended
// 30 Nov) and the eki-net ¥7,200 paragraph (sale window closed) removed; FAQ now price / coverage /
// worth it / vs JR Pass / where to buy. Official pages re-read on 7 Dec 2026.
// C01 23 Dec 2026 (second and last title change on this edition): GSC landed on "hokuriku arch pass" and
// "hokuriku arch pass ราคา", so the title leads with exactly that phrase and the year, then the official adult
// price and the 7 days. Title = H1 = og = JSON-LD headline; the "อัปเดต" line now sits under the H1 (it had been
// shown as the result title). Figures unchanged from the official re-read noted below.
const TITLE = "Hokuriku Arch Pass ราคา 2026: ¥35,000 7 วัน";
const H1 = TITLE;
const DESC =
  "ผู้ใหญ่ ¥35,000 เด็ก ¥17,500 ใช้ได้ 7 วัน โตเกียว–คานาซาวะ–โอซาก้า เทียบ JR Pass";
const E5489_URL = "https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?shnId=125000391";
const HOKURIKU_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const HARUKA_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const PRESS_CHECKED_ISO = "2026-11-30";

const CHECKED = dateLabel("2026-11-04", LOCALE);
const RECHECKED_ISO = "2026-12-14";
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);
const WEST_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const WEST_ETICKET_URL = "https://www.westjr.co.jp/global/en/howto/guide/emco/";
const EAST_JAN_PRESS_URL = "https://www.jreast.co.jp/e/press/pdf/0128_pass_en.pdf";
const EAST_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const EAST_TERMS_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch_terms.html";
const EAST_PRESS_URL = "https://www.jreast.co.jp/press/2026/20261001_ho02.pdf";
const NEX_CHECKED = dateLabel("2026-10-30", LOCALE);
const MONORAIL_CHECKED = dateLabel("2026-10-25", LOCALE);
const JR_PASS_CHECKED = dateLabel("2026-10-30", LOCALE);
const EAST_CHECKED = dateLabel("2026-11-03", LOCALE);

const ADULT = "¥35,000";
const CHILD = "¥17,500";

const PASS_URL = klookFor(hokurikuArchPass.url, LOCALE);
const SHINKANSEN_URL = klookFor(shinkansenTokyoKanazawa.url, LOCALE);
const DAY_TOUR_URL = klookFor(shirakawagoTakayamaKanazawaDayTour.url, LOCALE);
const KANAZAWA_HOTELS_URL = klookFor(kanazawaHotels.url, LOCALE);
const TOYAMA_HOTELS_URL = klookFor(toyamaHotels.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const ESIM_LABEL = "ดูราคา eSIM ของ Klook →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** ตาราง 1: ราคา ช่องทางซื้อ และผู้มีสิทธิ์ใช้ แถวแรกคือสรุป */
const priceRows = [
  {
    item: "สรุป",
    value: `${ADULT} / ${CHILD}`,
    note: "ผู้ใหญ่ / เด็ก 7 วัน ราคาเท่ากันไม่ว่าจะซื้อออนไลน์ จากบริษัททัวร์ต่างประเทศ หรือในญี่ปุ่น ขึ้นจาก ¥30,000 / ¥15,000 สำหรับพาสที่ขายตั้งแต่ 14 มีนาคม 2026 JR West กำหนดราคาตามวันที่ซื้อ ไม่ใช่วันที่แลกหรือวันที่เดินทาง",
  },
  {
    item: "ก่อน 14 มีนาคม 2026",
    value: "¥30,000 / ¥15,000",
    note: "ราคาเดิมสำหรับผู้ใหญ่ / เด็ก ตามข่าวประชาสัมพันธ์ของ JR East วันที่ 28 มกราคม 2026 ประกาศเดียวกันขยายพื้นที่ใช้งานไปถึงเขตปริมณฑลโตเกียว สาย Chuo และสาย Oito",
  },
  {
    item: "บริษัทท่องเที่ยวต่างประเทศ (ใบแลกพาสหรือ E-TICKET)",
    value: ADULT,
    note: "JR West และ JR East ระบุช่องทางนี้ ต้องนำไปแลกในญี่ปุ่นพร้อมพาสปอร์ตภายใน 3 เดือนนับจากวันออก Klook ขายแบบนี้",
  },
  {
    item: "JR-WEST Online Train Reservation",
    value: ADULT,
    note: "เปิดจอง 1 เดือนก่อนวันเดินทาง เวลา 10:00 น. ตามเวลาญี่ปุ่น รับเฉพาะบัตรเครดิต ไม่รับบัตรเสมือนและบัตรที่ไม่มีหมายเลขบัตร",
  },
  {
    item: "JR-EAST Train Reservation",
    value: ADULT,
    note: "ช่องทางออนไลน์ของ JR East รับพาสในญี่ปุ่นด้วยพาสปอร์ตตัวจริง ไม่รับสำเนา",
  },
  {
    item: "บริษัทท่องเที่ยวในญี่ปุ่น",
    value: ADULT,
    note: "JR West ระบุช่องทางนี้ ขายได้ตั้งแต่ 1 เดือนก่อนวันแรกที่ใช้",
  },
  {
    item: "ผู้ใหญ่ (12 ปีขึ้นไป)",
    value: ADULT,
    note: `พาส 7 วัน JR West และ JR East แสดงราคานี้เหมือนกัน หน้าเว็บที่ยังเขียน ¥30,000 หรือ ¥25,500 เป็นข้อมูลเก่า ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    item: "เด็ก (6–11 ปี)",
    value: CHILD,
    note: "ครึ่งหนึ่งของราคาผู้ใหญ่พอดี นับอายุตามวันที่ออกใบแลกหรือวันที่ซื้อพาส",
  },
  {
    item: "เด็กอายุ 1–5 ปี",
    value: "ฟรี สูงสุด 2 คน",
    note: "ต่อผู้ถือพาสผู้ใหญ่หรือเด็ก 1 คน เด็กคนที่ 3 เด็กที่ใช้ที่นั่งแบบระบุที่นั่งคนเดียว หรือเด็กที่เดินทางคนเดียว ต้องใช้พาสเด็ก",
  },
  {
    item: "ระยะเวลาใช้งาน",
    value: "7 วันติดต่อกัน",
    note: "นับเป็นวันตามปฏิทินโดยอิงเวลาประเทศญี่ปุ่น ตั้งแต่ 00:00 น. ของวันแรกถึง 24:00 น. ของวันสุดท้าย มีขายแบบเดียว และไม่มีการขยายระยะเวลาใช้งานในกรณีที่รถไฟล่าช้า",
  },
  {
    item: "ผู้มีสิทธิ์ใช้",
    value: "Temporary Visitor",
    note: "ต้องมีพาสปอร์ตที่ออกโดยรัฐบาลต่างประเทศและเข้าญี่ปุ่นด้วยสถานะผู้พำนักระยะสั้น (Temporary Visitor) ผู้มีสัญชาติญี่ปุ่นใช้ไม่ได้ แม้มีสิทธิ์พำนักถาวรในต่างประเทศ",
  },
];

/** ตาราง 2: ใช้กับอะไรได้บ้าง */
const coverageRows = [
  {
    service: "สรุป",
    allowed: "โตเกียว → คานาซาวะ → โอซาก้า",
    note: "ชินคันเซ็นโฮคุริคุถึงสึรุกะ, Thunderbird ไปเกียวโตและโอซาก้า, HARUKA ไปสนามบินคันไซ, N'EX ไปนาริตะ และโตเกียวโมโนเรลไปฮาเนดะ ใช้กับชินคันเซ็นโทไกโด (Nozomi, Hikari, Kodama) และชินคันเซ็นซันโยไม่ได้",
  },
  {
    service: "เส้นทาง JR East ในพื้นที่โตเกียว สาย Chuo และสาย Oito",
    allowed: "✓ เพิ่มเมื่อ 14 มี.ค. 2026",
    note: "ตามข่าวประชาสัมพันธ์ของ JR East วันที่ 28 มกราคม 2026 พาสที่เริ่มใช้ตั้งแต่ 14 มีนาคม 2026 ใช้กับเส้นทางเหล่านี้ได้ด้วย ขอบเขตที่แน่นอนดูได้จากแผนที่ของ JR West และ JR East",
  },
  {
    service: "ชินคันเซ็นโฮคุริคุ โตเกียว ⇄ สึรุกะ",
    allowed: "✓ ใช้ได้",
    note: "เส้นทางหลักของพาส ผ่านคารุอิซาวะ นากาโนะ โทยามะ และคานาซาวะ จองที่นั่งก่อนขึ้นรถ Kagayaki เป็นแบบระบุที่นั่งทั้งขบวน จึงไม่มีตู้แบบไม่ระบุที่นั่ง",
  },
  {
    service: "รถไฟด่วนพิเศษธันเดอร์เบิร์ด (Thunderbird)",
    allowed: "✓ ใช้ได้",
    note: "JR West ระบุชื่อไว้ วิ่งจากสึรุกะไปเกียวโตและโอซาก้า ต้องจองที่นั่งแบบระบุที่นั่งก่อนขึ้นรถ",
  },
  {
    service: "รถไฟด่วนพิเศษ HARUKA (สนามบินคันไซ)",
    allowed: "✓ ใช้ได้",
    note: "JR West ระบุชื่อไว้เช่นกัน จึงเหมาะกับการเดินทางออกจากญี่ปุ่นทางสนามบินคันไซ",
  },
  {
    service: "นาริตะเอ็กซ์เพรส (N'EX)",
    allowed: "✓ ใช้ได้",
    note: "เงื่อนไขการใช้ของ JR East มีข้อกำหนดสำหรับผู้ถือพาสที่ขึ้น N'EX และหน้าจองของ Klook ก็ระบุไว้ หน้าเว็บของ JR West ไม่ได้กล่าวถึง ถ้าไม่ได้จองที่นั่ง นั่งที่นั่งว่างได้",
  },
  {
    service: "โตเกียวโมโนเรล",
    allowed: "✓ ใช้ได้",
    note: "JR West ระบุชื่อไว้ เป็นเส้นทางของพาสที่ไปถึงฮาเนดะ",
  },
  {
    service: "รถไฟเร็วพิเศษ (Special Rapid) รถไฟเร็ว (Rapid) และรถไฟธรรมดา (Local) ของ JR West และ JR East",
    allowed: "✓ ภายในพื้นที่ในแผนที่",
    note: "JR West ระบุจุดหมายเป็นโทยามะ อิชิกาวะ ฟุกุอิ ชิงะ เกียวโต และนารา ขอบเขตที่แน่นอนอยู่ในภาพแผนที่ ถ้าจะไปที่อื่น รวมถึงโกเบและฮิเมจิ ให้ดูแผนที่ก่อน",
  },
  {
    service: "IR Ishikawa, Ainokaze Toyama และ Hapi-Line Fukui",
    allowed: "◐ เฉพาะช่วงที่กำหนด",
    note: "คานาซาวะ–สึบาตะ (IR Ishikawa), โทยามะ–ทากาโอกะ (Ainokaze) และเอจิเซ็นฮานันโด–ฟุกุอิ (Hapi-Line) ต้องเดินทางตลอดช่วงที่กำหนด หากลงที่สถานีระหว่างทางจะใช้พาสไม่ได้",
  },
  {
    service: "ชินคันเซ็นโทไกโด โตเกียว ⇄ ชินโอซาก้า",
    allowed: "✗ ใช้ไม่ได้",
    note: "ข้อยกเว้นที่ตัดสินว่าจะใช้พาสนี้อย่างไร รถไฟที่คนส่วนใหญ่ใช้เดินทางโตเกียว–โอซาก้าคือขบวนที่ใช้พาสนี้ไม่ได้",
  },
  {
    service: "ชินคันเซ็นซันโย ชินโอซาก้า ⇄ ฮากาตะ",
    allowed: "✗ ใช้ไม่ได้",
    note: "ฮิโรชิม่าและฟุกุโอกะจึงอยู่นอกพื้นที่ ถ้าจะไปให้ใช้พาสอื่นของ JR West หรือ JR Pass",
  },
  {
    service: "Hayabusa และ Komachi",
    allowed: "✗ ต้องซื้อตั๋วเพิ่ม",
    note: "แม้จะเป็นช่วงชินคันเซ็นโทโฮคุและยามางาตะที่อยู่ในพื้นที่ ก็ต้องซื้อตั๋วรถไฟด่วนพิเศษแยก",
  },
  {
    service: "Green Car, GranClass และตู้นอน",
    allowed: "✗ เสียค่าใช้จ่ายเพิ่ม",
    note: "Green Car และ GranClass ต้องซื้อตั๋วแยก ส่วนตู้นอนใช้ไม่ได้เลย",
  },
];

/** ตาราง 3: เฉพาะค่าโดยสารที่ผู้ให้บริการเผยแพร่ ผู้ใหญ่ 1 คน ช่วงปกติ */
const fareRows = [
  {
    journey: "สนามบินนาริตะ → โตเกียว, N'EX",
    fare: "¥3,140",
    source: `ตรวจสอบข้อมูลจาก JR East เมื่อ ${NEX_CHECKED}`,
    note: "ตั๋วไป–กลับ N'EX ราคา ¥5,200",
  },
  {
    journey: "ฮาเนดะ ⇄ ฮามามัตสึโจ, โตเกียวโมโนเรล",
    fare: "¥520",
    source: `ตรวจสอบข้อมูลจาก Tokyo Monorail เมื่อ ${MONORAIL_CHECKED}`,
    note: "ทางที่ถูกกว่าในการเริ่มเส้นทางจากโตเกียว",
  },
  {
    journey: "โตเกียว → คานาซาวะ, ตู้โดยสารชั้นปกติแบบระบุที่นั่ง",
    fare: "¥14,400",
    source: `ตรวจสอบข้อมูลจาก JR West e5489 Shinkansen e-Ticket เมื่อ ${RECHECKED}`,
    note: "ราคาช่วงปกติ สำหรับการซื้อตั้งแต่ 14 มีนาคม 2026 JR West ระบุว่าช่วงไฮซีซัน ช่วงคนแน่น และช่วงโลว์ซีซันมีราคาต่างกัน ถึงสึรุกะ ¥16,380",
  },
  {
    journey: "คานาซาวะ ⇄ นากาโนะ, ตู้โดยสารชั้นปกติแบบระบุที่นั่ง",
    fare: "¥8,970",
    source: `ตรวจสอบข้อมูลจาก JR West e5489 Shinkansen e-Ticket เมื่อ ${RECHECKED}`,
    note: "ราคาช่วงปกติ ใช้คำนวณเฉพาะกรณีที่เพิ่มการเดินทางไป–กลับในตารางด้านล่าง",
  },
  {
    journey: "คานาซาวะ → เกียวโต, HOKURIKU One-way Ticket",
    fare: "¥6,500",
    source: `ตรวจสอบข้อมูลจาก JR West เมื่อ ${RECHECKED}`,
    note: "ตั๋วราคาพิเศษสำหรับนักท่องเที่ยวต่างชาติ ใช้กับชินคันเซ็นถึงสึรุกะและ Thunderbird ถึงโอซาก้า ¥8,000 หน้าเว็บของ JR West ระบุว่าเป็นราคา ณ กุมภาพันธ์ 2025 ไม่ได้แสดงค่าโดยสารปกติไว้ที่นี่",
  },
  {
    journey: "เกียวโต → โอซาก้า (หรือชินโอซาก้า), JR",
    fare: "¥580",
    source: `ตรวจสอบข้อมูลจากตารางค่าโดยสารของ JR West (PDF ข่าวประชาสัมพันธ์) เมื่อ ${dateLabel("2026-11-27", LOCALE)}`,
    note: "ค่าโดยสารพิเศษของ JR West ใช้ตั้งแต่ 1 เมษายน 2025 ราคาเท่ากันทั้งไปโอซาก้าและชินโอซาก้า",
  },
  {
    journey: "โอซาก้า → สนามบินคันไซ, HARUKA One-way Ticket",
    fare: "¥1,900",
    source: `ตรวจสอบข้อมูลจาก JR West เมื่อ ${RECHECKED}`,
    note: "ตั๋วราคาพิเศษสำหรับนักท่องเที่ยวต่างชาติ จากเกียวโต ¥2,700 หน้าเว็บของ JR West ระบุว่าราคาเปลี่ยนสำหรับตั๋วที่ขายตั้งแต่ 1 พฤศจิกายน 2026 และแสดงราคานี้",
  },
  {
    journey: "ชินโอซาก้า → โตเกียว, Nozomi แบบระบุที่นั่ง",
    fare: "¥14,720",
    source: `ตรวจสอบข้อมูลจาก JR Central / JR West เมื่อ ${dateLabel("2026-11-21", LOCALE)}`,
    note: "ราคาที่ช่องขายตั๋วในสถานี Hokuriku Arch Pass ใช้กับชินคันเซ็นโทไกโดไม่ได้ หากเดินทางกลับโตเกียวด้วยเส้นทางนี้ ต้องจ่ายค่าโดยสารส่วนนี้เพิ่มจากราคาพาส ใช้คำนวณเฉพาะกรณีเดินทางกลับโตเกียว",
  },
];

const ARCH = 35000;
const JRP = 50000;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
/** ผลเทียบ Arch Pass (extra = ตั๋วที่ยังต้องซื้อเพิ่มจากพาส) */
const archVerdict = (singles: number, extra = 0) => {
  const cost = ARCH + extra;
  return cost < singles ? `✓ ประหยัด ${yen(singles - cost)}` : cost === singles ? "◐ เท่ากัน" : `✗ แพงกว่า ${yen(cost - singles)}`;
};
const jrpVerdict = (singles: number) =>
  JRP < singles ? `✓ ประหยัด ${yen(singles - JRP)}` : `✗ แพงกว่า ${yen(JRP - singles)}`;

/** ตาราง 4: เทียบกับพาส ¥35,000 และ JR Pass ¥50,000 แถวแรกคือสรุป */
const scenarioRows = [
  {
    plan: "สรุป: ทริปปกติ โตเกียว → คานาซาวะ → เกียวโต → โอซาก้า",
    sum: "ทุกเส้นทางด้านล่างที่ไม่มีการเดินทางไป–กลับระยะไกลเพิ่ม",
    total: "¥21,480–¥36,200",
    arch: "✗ ซื้อตั๋วแยก",
    jrp: "✗ ซื้อตั๋วแยก",
  },
  {
    plan: "โตเกียว → คานาซาวะ → เกียวโต → โอซาก้า เท่านั้น",
    sum: "¥14,400 + ¥6,500 + ¥580",
    total: yen(21480),
    arch: archVerdict(21480),
    jrp: jrpVerdict(21480),
  },
  {
    plan: "โตเกียว → คานาซาวะ → เกียวโต → โอซาก้า → สนามบินคันไซ (ไม่รวมรถไฟสนามบินโตเกียว)",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥1,900",
    total: yen(23380),
    arch: archVerdict(23380),
    jrp: jrpVerdict(23380),
  },
  {
    plan: "เส้นทางเดียวกัน เข้าทางนาริตะด้วย N'EX",
    sum: "¥3,140 + ¥23,380",
    total: yen(26520),
    arch: archVerdict(26520),
    jrp: jrpVerdict(26520),
  },
  {
    plan: "เส้นทางไป–กลับ: โตเกียว → คานาซาวะ → เกียวโต → ชินโอซาก้า → โตเกียว (กลับด้วย Nozomi)",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥14,720",
    total: yen(36200),
    arch: `${archVerdict(36200, 14720)} (จ่าย Nozomi เพิ่ม)`,
    jrp: jrpVerdict(36200),
  },
  {
    plan: "เข้าทางนาริตะ โตเกียว → คานาซาวะ ไป–กลับ ออกทางนาริตะ",
    sum: "¥5,200 + ¥14,400 + ¥14,400",
    total: yen(34000),
    arch: archVerdict(34000),
    jrp: jrpVerdict(34000),
  },
  {
    plan: "ตัวอย่างของ JR East: นาริตะ → คานาซาวะ → นากาโนะ → นาริตะ",
    sum: "ตัวเลขของ JR East \"ประมาณ 38,000 เยน\"",
    total: "ประมาณ ¥38,000",
    arch: "✓ ประหยัดประมาณ ¥3,000",
    jrp: "✗ แพงกว่าประมาณ ¥12,000",
  },
  {
    plan: "เข้าทางนาริตะ คานาซาวะ → เกียวโต → โอซาก้า → สนามบินคันไซ และเพิ่มคานาซาวะ ⇄ นากาโนะ ไป–กลับ",
    sum: "¥26,520 + ¥8,970 + ¥8,970",
    total: yen(44460),
    arch: archVerdict(44460),
    jrp: jrpVerdict(44460),
  },
];

/** สรุปคำแนะนำ */
const worthRows = [
  {
    plan: "เดินทางเที่ยวเดียวจากโตเกียวไปคันไซผ่านคานาซาวะ",
    verdict: "✗ ซื้อตั๋วแยก",
    why: "ตามค่าโดยสารของผู้ให้บริการ โตเกียว → คานาซาวะ → เกียวโต → โอซาก้า ตั๋วแยกรวม ¥21,480 ถึงสนามบินคันไซ ¥23,380 หรือ ¥26,520 ถ้าเริ่มจากนาริตะ ส่วนพาสราคา ¥35,000 ตั๋วราคาพิเศษสำหรับนักท่องเที่ยวช่วงคานาซาวะ–เกียวโตทำให้ตั๋วแยกถูก และถึงจะใช้ค่าโดยสารปกติก็ไม่น่าจะชดเชยส่วนต่าง ¥8,480 ได้",
  },
  {
    plan: "เส้นทางเดียวกัน แต่เพิ่มทริปด้วยชินคันเซ็นโฮคุริคุ",
    verdict: "✓ อาจคุ้ม",
    why: "ต้องเพิ่มการเดินทางด้วยรถไฟระยะไกลจึงจะลดส่วนต่างได้ เพิ่มคานาซาวะ ⇄ นากาโนะ ไป–กลับ 1 ครั้ง จากที่จ่ายเกิน ¥8,480 จะกลายเป็นประหยัด ¥9,460",
  },
  {
    plan: "วนจากโอซาก้ากลับโตเกียว",
    verdict: "✗ ซื้อตั๋วแยก",
    why: "พาสใช้กับชินคันเซ็นโทไกโดขากลับโตเกียวไม่ได้ จึงต้องจ่าย Nozomi (¥14,720) เพิ่ม ตั๋วแยกสำหรับเส้นทางวนรวม ¥36,200 ส่วนพาสบวก Nozomi เป็น ¥49,720",
  },
  {
    plan: "โตเกียว ⇄ คานาซาวะ ไป–กลับ โดยมาถึงทางนาริตะ",
    verdict: "◐ ใกล้เคียง",
    why: "¥34,000 ตามราคาช่วงปกติ นั่งเพิ่มอีก 1 เที่ยวก็เริ่มคุ้มได้ หรือเดินทางช่วงคนแน่นที่ JR West ตั้งราคาต่างออกไปก็อาจคุ้ม ไม่ได้แสดงราคาช่วงไฮซีซันไว้ที่นี่",
  },
  {
    plan: "ไม่อยากคิดเรื่องตั๋วทีละช่วง",
    verdict: "◐ แล้วแต่คุณ",
    why: "การยอมจ่ายเพิ่มเพื่อใช้พาสใบเดียวตลอดสัปดาห์ จองที่นั่งด้วยพาสใบเดียว และเปลี่ยนขบวนได้ตามต้องการ เป็นเหตุผลที่เข้าใจได้ หากรู้ว่ากำลังจ่ายเพิ่มเพื่อความสะดวกนี้",
  },
  {
    plan: "ไปโตเกียว–โอซาก้าให้เร็วที่สุด",
    verdict: "✗ ไม่ใช่พาสที่เหมาะ",
    why: "ใช้กับชินคันเซ็นโทไกโดไม่ได้ ตั๋ว Nozomi แบบระบุที่นั่งเที่ยวเดียวที่ช่องขายตั๋วราคา ¥14,720 ถูกกว่าพาสมาก",
  },
  {
    plan: "อยากไปฮิโรชิม่า ฮาโกเนะ หรือฟุกุโอกะด้วย JR",
    verdict: "✗ พื้นที่ใช้งานของพาสไม่ครอบคลุม",
    why: "ใช้กับชินคันเซ็นซันโยไม่ได้ ถ้าจะนั่งชินคันเซ็นไปทางตะวันตกของชินโอซาก้าต้องซื้อตั๋วแยกหรือใช้พาสทั่วประเทศ",
  },
];

/**
 * สิทธิพิเศษ: ข่าวประชาสัมพันธ์ของ JR East วันที่ 1 ตุลาคม 2026 ผู้ถือ Arch Pass ที่แสดงพาสได้รับสิทธิ์
 * ที่สถานที่ในโทยามะ อิชิกาวะ และฟุกุอิ 1 ต.ค. 2026 – 5 พ.ค. 2027 เว้นแต่ระบุเป็นอย่างอื่น แสดงบางส่วน
 */
const benefitRows = [
  {
    place: "สิทธิพิเศษ",
    perk: "แสดงพาสเพื่อรับส่วนลดและของที่ระลึก",
    detail: "พิพิธภัณฑ์ ร้านค้า และสถานที่ท่องเที่ยวหลายสิบแห่งในโทยามะ อิชิกาวะ และฟุกุอิ ตั้งแต่ 1 ตุลาคม 2026 ถึง 5 พฤษภาคม 2027 ไม่ต้องซื้อตั๋วเพิ่ม ช่วงเวลาอาจต่างกันตามสถานที่",
  },
  {
    place: "Kanazawa Yuwaku Edo-mura และ Yumeji-kan (คานาซาวะ)",
    perk: "¥310 → ¥260",
    detail: "ค่าเข้าชมทั่วไปของแต่ละแห่ง",
  },
  {
    place: "Notojima Aquarium (อิชิกาวะ)",
    perk: "¥1,890 → ¥1,690",
    detail: "ค่าเข้าชมทั่วไป",
  },
  {
    place: "Ishikawa Zoo",
    perk: "¥840 → ¥740",
    detail: "ค่าเข้าชม",
  },
  {
    place: "ไดโอรามาโกดังอิฐแดงสึรุกะ (ฟุกุอิ)",
    perk: "ลด 20%, ¥400 → ¥320",
    detail: "มีของที่ระลึกด้วย 1 คนต่อพาส 1 ใบ สึรุกะคือสถานีที่เปลี่ยนขบวนไป Thunderbird",
  },
  {
    place: "Tojinbo Tower (ฟุกุอิ)",
    perk: "ลด 10%",
    detail: "จุดชมวิว ผู้ใหญ่ ¥500 ก่อนลด",
  },
  {
    place: "Toyama Prefectural Museum of Art",
    perk: "ราคาหมู่คณะ",
    detail: "ค่าเข้าชมนิทรรศการถาวร ยกเว้นนิทรรศการที่คณะกรรมการภายนอกจัด",
  },
];

/** ตาราง 5: เทียบกับพาสใกล้เคียง */
const passRows = [
  {
    pass: "Hokuriku Arch Pass",
    price: `${ADULT} (7 วัน)`,
    covers: "ชินคันเซ็นโฮคุริคุโตเกียว–สึรุกะ, Thunderbird, HARUKA, N'EX, โตเกียวโมโนเรล และ JR ในพื้นที่ตามแผนที่",
    missing: "ชินคันเซ็นโทไกโดและซันโย",
    pick: "ไปโตเกียว–คันไซแบบอ้อม และมีการเดินทางด้วยรถไฟเพิ่มเติมนอกเหนือจากเส้นทางเที่ยวเดียว",
  },
  {
    pass: "JAPAN RAIL PASS",
    price: "เว็บไซต์อย่างเป็นทางการ ¥50,000, ตัวแทนต่างประเทศ ¥53,000 (7 วัน)",
    covers: "JR ทั่วประเทศ รวมชินคันเซ็นโฮคุริคุและโทไกโด",
    missing: "Nozomi และ Mizuho ถ้าไม่จ่ายเพิ่ม",
    pick: "สัปดาห์ที่ต้องใช้สายโทไกโดหรือซันโยด้วย",
  },
  {
    pass: "JR East Pass",
    price: "¥35,000 (5 วัน), ¥50,000 (10 วัน)",
    covers: "เส้นทาง JR East ชินคันเซ็นโฮคุริคุถึงโจเอ็ตสึเมียวโคเท่านั้น",
    missing: "โทยามะ คานาซาวะ และคันไซทั้งหมด",
    pick: "ไปโทโฮคุ นีงาตะ หรือนากาโนะ มากกว่าคานาซาวะ",
  },
];

const buySteps = [
  {
    title: "เลือกช่องทางซื้อ",
    desc: `JR West ระบุไว้ 3 ช่องทาง: บริษัทท่องเที่ยวต่างประเทศ (ใบแลกพาสหรือ E-TICKET), JR-WEST Online Train Reservation และบริษัทท่องเที่ยวในญี่ปุ่น JR East ขายผ่าน JR-EAST Train Reservation และบริษัทท่องเที่ยวนอกญี่ปุ่น Klook ขายแบบสำหรับต่างประเทศ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ระวังกำหนดเวลา 2 อย่าง",
    desc: "ใบแลกพาสต้องนำไปแลกภายใน 3 เดือนนับจากวันออก JR-WEST Online เปิดจอง 1 เดือนก่อนวันเดินทาง เวลา 10:00 น. ตามเวลาญี่ปุ่นของวันที่เดียวกันในเดือนก่อนหน้า รับเฉพาะบัตรเครดิต ไม่รับบัตรเสมือนและบัตรที่ไม่มีหมายเลขบัตร บริษัทท่องเที่ยวในญี่ปุ่นขายได้ตั้งแต่ 1 เดือนก่อนวันแรกที่ใช้",
  },
  {
    title: "รับพาสเมื่อเดินทางถึงญี่ปุ่นด้วยพาสปอร์ตตัวจริง",
    desc: "นำใบแลกพาสและพาสปอร์ตไปที่จุดแลก ถ้าจองออนไลน์ ใช้หมายเลขการจอง รหัส ID 4 หลัก บัตรที่ใช้ชำระเงิน และพาสปอร์ต ที่เครื่องขายตั๋วหรือช่องขายตั๋ว เครื่องต้องใช้พาสปอร์ตที่มีชิป IC รับได้ที่นาริตะ ฮาเนดะอาคาร 3 สนามบินคันไซ และสถานีหลักในโตเกียว โฮคุริคุ และโอซาก้า (ตารางจุดรับพาสด้านล่าง) JR East ไม่รับสำเนาพาสปอร์ต",
  },
  {
    title: "เลือกวันเริ่มใช้ให้ดี",
    desc: "เมื่อแลกแล้ว เปลี่ยนวันเริ่ม ระยะเวลา และประเภทพาสไม่ได้ พาสใช้ได้ 7 วันติดต่อกัน จึงควรเริ่มในวันที่นั่งรถไฟระยะไกลเป็นเที่ยวแรก ไม่ใช่วันที่เดินทางถึง เว้นแต่จะขึ้นรถไฟทันทีในวันนั้น",
  },
  {
    title: "จองที่นั่งก่อนขึ้นรถไฟทุกขบวน",
    desc: "จองที่เครื่องขายตั๋วหรือช่องขายตั๋ว หรือบนเว็บไซต์ถ้าซื้อออนไลน์ ตั้งแต่การจองครั้งที่ 7 JR West ให้ผู้ถือพาสไปจองที่ช่องขายตั๋ว จอง Kagayaki ก่อน เพราะไม่มีตู้แบบไม่ระบุที่นั่งเลย",
  },
  {
    title: "รู้เงื่อนไขคืนเงินก่อนจ่าย",
    desc: "ก่อนใช้งาน JR West คืนเงินตามราคาขายหัก 10% (ขั้นต่ำ ¥220 ต่อพาส) ใบแลกพาสที่ยังไม่ได้แลกต้องคืนกับบริษัทที่ขาย ส่วนพาสที่แลกแล้วคืนได้เฉพาะที่จุดแลกในญี่ปุ่น หลังวันแรกคืนเงินไม่ได้ รถไฟล่าช้าก็ไม่คืนเงิน และพาสหายไม่ออกใหม่ เงื่อนไขการยกเลิกของ Klook ดูได้ในหน้าจอง",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR Hokuriku Arch Pass ปี 2026 ราคาเท่าไร?",
    a: `ผู้ใหญ่อายุ 12 ปีขึ้นไป ${ADULT} และเด็กอายุ 6–11 ปี ${CHILD} ใช้ได้ 7 วันติดต่อกัน ซึ่งเป็นแบบเดียวที่ขาย ขึ้นจาก ¥30,000 และ ¥15,000 สำหรับพาสที่ขายตั้งแต่ 14 มีนาคม 2026 ราคาเท่ากันไม่ว่าจะซื้อผ่านบริษัทท่องเที่ยวต่างประเทศ JR-WEST Online Train Reservation, JR-EAST Train Reservation หรือบริษัทท่องเที่ยวในญี่ปุ่น และเด็กอายุ 1–5 ปีเดินทางฟรีได้สูงสุด 2 คนต่อผู้ถือพาส 1 คน ตรวจสอบข้อมูลจาก westjr.co.jp และ jreast.co.jp เมื่อ ${RECHECKED}`,
  },
  {
    q: "Hokuriku Arch Pass ใช้กับรถไฟอะไรได้บ้าง?",
    a: "ใช้ที่นั่งแบบระบุที่นั่งของชินคันเซ็นโฮคุริคุระหว่างโตเกียวกับสึรุกะ รถไฟด่วนพิเศษ Thunderbird จากสึรุกะไปเกียวโตและโอซาก้า HARUKA ไปสนามบินคันไซ นาริตะเอ็กซ์เพรส โตเกียวโมโนเรลไปฮาเนดะ และรถไฟ JR ธรรมดาและรถเร็วภายในพื้นที่บนแผนที่ ใช้กับชินคันเซ็นโทไกโดและซันโย ตู้ Green Car และ GranClass ไม่ได้ ส่วน Hayabusa และ Komachi ต้องซื้อตั๋วเพิ่ม",
  },
  {
    q: "เดินทางโตเกียว → คานาซาวะ → เกียวโต → โอซาก้า ซื้อ Hokuriku Arch Pass คุ้มไหม?",
    a: `เที่ยวเดียวไม่คุ้ม ตั๋วแยกรวม ¥21,480 (e-ticket โตเกียว–คานาซาวะ ¥14,400, HOKURIKU One-way ถึงเกียวโต ¥6,500, เกียวโต–โอซาก้า ¥580) ถูกกว่าพาส ${ADULT} อยู่ ¥13,520 ถ้ากลับโตเกียวเส้นทางเดิมภายใน 7 วัน ตั๋วแยกรวม ¥42,960 พาสจึงประหยัด ¥7,960 และการเดินทางไกลเพิ่ม เช่น คานาซาวะ ⇄ นากาโนะ ไป–กลับ (เที่ยวละ ¥8,970) ก็ทำให้พาสคุ้ม Nozomi ไป-กลับ (¥29,440) ถูกกว่า แต่พาสใช้ไม่ได้ ตรวจสอบค่าโดยสารจากหน้าเว็บของ JR West เมื่อ ${RECHECKED}`,
  },
  {
    q: "Hokuriku Arch Pass ถูกกว่า JR Pass ไหม?",
    a: "ถูกกว่า JAPAN RAIL PASS แบบ 7 วันที่ซื้อผ่านเว็บไซต์อย่างเป็นทางการในราคา ¥50,000 อยู่ ¥15,000 และถูกกว่าราคาตัวแทนจำหน่าย ¥53,000 อยู่ ¥18,000 ควรซื้อ JR Pass เฉพาะเมื่อสัปดาห์นั้นใช้ชินคันเซ็นโทไกโดหรือซันโยด้วย เช่น โตเกียว ⇄ โอซาก้าแบบตรง หรือฮิโรชิมะ ซึ่ง Arch Pass ใช้ไม่ได้",
  },
  {
    q: "ซื้อและรับ Hokuriku Arch Pass ได้ที่ไหน?",
    a: "ซื้อจากบริษัทท่องเที่ยวต่างประเทศ (ใบแลกหรือ E-TICKET ซึ่ง Klook ขายแบบนี้), JR-WEST Online Train Reservation, JR-EAST Train Reservation หรือบริษัทท่องเที่ยวในญี่ปุ่น รับพาสด้วยพาสปอร์ตตัวจริงได้ที่นาริตะอาคาร 1 และ 2·3, ฮาเนดะอาคาร 3, สนามบินคันไซ และสถานีโตเกียว ชินจูกุ คานาซาวะ เกียวโต ชินโอซาก้า โอซาก้า เป็นต้นตามรายชื่อของ JR West ใบแลกต้องนำไปแลกภายใน 3 เดือนนับจากวันออก",
  },
];

const tours = [
  withKlookLocale(shirakawagoTakayamaKanazawaDayTour, LOCALE, {
    title: "ทัวร์รถบัส 1 วัน ชิราคาวาโกะและทาคายามะ จากคานาซาวะ",
    desc: "ทัวร์แบบกลุ่ม 8–10 ชั่วโมง มีไกด์ที่มีใบอนุญาตพูดภาษาอังกฤษ เลือกได้ว่าจะกลับคานาซาวะหรือแยกที่ทาคายามะ",
  }),
  withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
    title: "ทัวร์รถบัส ชิราคาวาโกะ โกคายามะ และฮิดะทาคายามะ จากคานาซาวะ",
    desc: "ทัวร์จากคานาซาวะที่แวะหมู่บ้านโกคายามะ นอกจากชิราคาวาโกะและเมืองเก่าทาคายามะ",
  }),
  withKlookLocale(hokurikuArchPass, LOCALE, {
    title: "JR Hokuriku Arch Pass (7 วัน)",
    desc: "พาสโตเกียว–คานาซาวะ–คันไซที่ขายบน Klook ใช้ได้ 7 วันติดต่อกันกับชินคันเซ็นโฮคุริคุระหว่างโตเกียวกับสึรุกะ แต่ใช้กับชินคันเซ็นโทไกโดไม่ได้",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "JR Hokuriku Arch Pass" }];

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

export default function ThHokurikuArchPassPage({ updated }: { updated: PageUpdated }) {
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
            พาสรถไฟ JR 7 วันระหว่างโตเกียวกับโอซาก้าโดยผ่านคานาซาวะ คู่มือนี้สรุปราคา รถไฟที่ใช้ได้ และการคำนวณว่าเมื่อไรจะคุ้มกว่าตั๋วแยก
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาเมื่อ ${RECHECKED}`, "ตัวเลขอย่างเป็นทางการของ JR West และ JR East", "คำนวณจุดที่เริ่มคุ้ม"].map((t) => (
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
                <p className={styles.verdictStatLabel}>ใช้ได้</p>
                <p className={styles.verdictStatValue}>7 วันติดต่อกัน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ชินคันเซ็นโทไกโด</p>
                <p className={styles.verdictStatValue}>ใช้ไม่ได้</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>Hokuriku Arch Pass ราคา</strong> <strong>{ADULT}</strong> สำหรับผู้ใหญ่ และ <strong>{CHILD}</strong> สำหรับเด็กอายุ 6–11 ปี ใช้ได้ <strong>7 วันติดต่อกัน</strong> (JR West และ JR East ตรวจสอบเมื่อ {RECHECKED}) เป็น<strong>พาสสำหรับเดินทางระหว่างโตเกียวกับโอซาก้าผ่านเส้นทางทางเหนือ</strong> ใช้กับ<strong>ชินคันเซ็นโฮคุริคุจากโตเกียวผ่านคานาซาวะถึงสึรุกะ</strong> แล้วต่อ<strong>ธันเดอร์เบิร์ด (Thunderbird) ไปเกียวโตและโอซาก้า</strong> รวมถึงนาริตะเอ็กซ์เพรส โตเกียวโมโนเรลไปฮาเนดะ และ HARUKA ไปสนามบินคันไซ แต่ใช้กับชินคันเซ็นโทไกโดและซันโยไม่ได้ เที่ยวเดียวผ่านคานาซาวะจึงซื้อตั๋วแยกถูกกว่า (<strong>¥21,480</strong>) และพาสจะคุ้มเมื่อ<strong>ไป-กลับผ่านโฮคุริคุทั้งสองขา</strong> (ตั๋วแยกรวม ¥42,960 ประหยัด ¥7,960) หรือมีการเดินทางระยะไกลเพิ่ม
            </p>
            <p className={styles.verdictText}>
              พาสนี้ใช้เดินทางโตเกียว ⇄ โอซาก้าโดยผ่านโฮคุริคุ ถ้าจะเที่ยวเฉพาะในภูมิภาคนี้ <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en">JR Hokuriku Area Pass (ภาษาอังกฤษ)</Link> (โทยามะ อิชิกาวะ และฟุกุอิเท่านั้น) และ <Link href="/th/guides/transport/kansai-hokuriku-area-pass">Kansai-Hokuriku Area Pass</Link> (คันไซถึงคานาซาวะและโทยามะ ไม่รวมโตเกียว) เป็นพาสของ JR West ที่ถูกกว่า พาสนี้ถูกกว่า JR Pass 7 วัน (ออนไลน์ ¥50,000 หรือ ¥53,000 จากตัวแทน ดู<Link href="/th/guides/transport/jr-pass-guide">คู่มือราคา JR Pass</Link>) ¥15,000 ถึง ¥18,000 และจนถึง 5 พฤษภาคม 2027 ผู้ถือพาสยังได้รับส่วนลดจากแคมเปญของ JR East ณ สถานที่ท่องเที่ยวในโทยามะ อิชิกาวะ และฟุกุอิ ตรวจสอบข้อมูลจากหน้าเว็บของ JR West และ JR East เมื่อ {RECHECKED}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ดู Hokuriku Arch Pass บน Klook →
              </KlookLink>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ดูเฉพาะตั๋วโตเกียว–คานาซาวะ →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>JR Hokuriku Arch Pass ปี 2026 ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            ผู้ใหญ่ {ADULT} และเด็ก {CHILD} ใช้ได้ 7 วันติดต่อกัน โดยราคาเท่ากันทุกช่องทางจำหน่าย แพงกว่าราคา ¥30,000 ก่อน 14 มีนาคม 2026 อยู่ ¥5,000 โดยข่าวประชาสัมพันธ์เดือนมกราคมของ JR East ระบุให้เพิ่มพื้นที่โตเกียว สาย Chuo และสาย Oito เข้าในพื้นที่ใช้งานตั้งแต่วันเดียวกัน มีพาสเพียงรูปแบบเดียว และราคาเท่ากันทุกช่องทางจำหน่าย เงื่อนไขของ JR West ระบุว่าราคาเป็นไปตามวันที่ซื้อ จึงควรซื้อเมื่อวันเดินทางแน่นอนแล้ว ไม่ต้องรอหวังราคาที่ถูกกว่าที่สถานี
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
            ตรวจสอบล่าสุด: {RECHECKED_ISO} JR West: <a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a> (หน้าเว็บระบุราคา ณ 28 มกราคม 2026) JR East: <a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a> ซึ่ง<a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">ข่าวประชาสัมพันธ์วันที่ 28 มกราคม 2026</a>แสดงราคา ¥35,000 และ ¥17,500 เหมือนกัน พร้อมราคาเดิม ¥30,000 และ ¥15,000
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู Hokuriku Arch Pass บน Klook (ใบแลก) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>จองไปพร้อมกันในทริปเดียว:</strong> พาสใช้ได้เฉพาะรถไฟ ที่พักในคานาซาวะและทัวร์ชิราคาวาโกะ 1 วันจะถูกจองเต็มเป็นรายวัน และต้องใช้อินเทอร์เน็ตมือถือจองที่นั่งระหว่างเดินทาง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ 1 วัน คานาซาวะ–ชิราคาวาโกะ →
            </KlookLink>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              โรงแรมในคานาซาวะ →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใช้กับอะไรได้</span>
          <h2 className={styles.sectionTitle}>Hokuriku Arch Pass ใช้กับรถไฟอะไรได้บ้าง? พื้นที่ใช้งานและเส้นทาง</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            โตเกียวไปโอซาก้าโดยผ่านคานาซาวะ รวมรถไฟสนามบินทั้งสองฝั่ง: ชินคันเซ็นโฮคุริคุถึงสึรุกะ, Thunderbird ต่อไปเกียวโตและโอซาก้า, HARUKA ไปสนามบินคันไซ และ N&apos;EX หรือโตเกียวโมโนเรลในโตเกียว ลองนึกภาพเส้นทางที่โค้งผ่านทางตอนเหนือของเกาะฮอนชู โดยมีโตเกียวอยู่ปลายด้านหนึ่ง คานาซาวะอยู่บริเวณส่วนโค้งด้านบน และโอซาก้ากับสนามบินคันไซอยู่ปลายอีกด้าน ส่วนชินคันเซ็นโทไกโดวิ่งผ่านเส้นทางด้านล่างของแนวโค้งนี้ ซึ่งใช้พาสไม่ได้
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
            ตรวจสอบล่าสุด: {RECHECKED_ISO} พื้นที่ใช้งานจากหน้าพาสของ JR West (<a href={WEST_URL} target="_blank" rel="noopener noreferrer">westjr.co.jp</a>) ข้อมูลนาริตะเอ็กซ์เพรสอ้างอิงจากเงื่อนไขการใช้งานของ JR East (<a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">jreast.co.jp</a>) และการขยายพื้นที่เดือนมีนาคม 2026 จาก<a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">ข่าวประชาสัมพันธ์วันที่ 28 มกราคม 2026</a>ของ JR East ขอบเขตพื้นที่ใช้งานแสดงอยู่ในภาพแผนที่ของ JR West ไม่ได้เขียนเป็นข้อความ ถ้าแผนการเดินทางอยู่ใกล้ขอบเขต ให้เปิดแผนที่ดู
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>จุดที่เริ่มคุ้ม</span>
          <h2 className={styles.sectionTitle}>เดินทางโตเกียว → คานาซาวะ → เกียวโต → โอซาก้า Hokuriku Arch Pass คุ้มไหม?</h2>
          <p className={styles.bodyText}>
            พาสจะคุ้มก็ต่อเมื่อมีการเดินทางด้วยรถไฟเพิ่มเติมนอกเหนือจากเส้นทางเที่ยวเดียวนี้: โตเกียว → คานาซาวะ → เกียวโต → โอซาก้า ตั๋วแยกรวม ¥21,480 (ถึงสนามบินคันไซ ¥23,380) เทียบกับพาส {ADULT} และ JR Pass 7 วันราคา ¥50,000 ก็ไม่คุ้มในทุกเส้นทางทั่วไปเช่นกัน ตารางด้านล่างรวมค่าโดยสารของเส้นทางยอดนิยมโดยใช้เฉพาะตัวเลขที่ผู้ให้บริการเผยแพร่ สองรายการเป็นตั๋วราคาพิเศษสำหรับนักท่องเที่ยว เพราะเป็นตัวเลขที่เผยแพร่ไว้ ถ้าคิดด้วยค่าโดยสารปกติยอดรวมจะสูงขึ้นเล็กน้อย ไม่ได้รวมราคาชินคันเซ็นช่วงไฮซีซัน แผนการเดินทางหน้าหนาวที่ใช้รถไฟของพาสทีละวัน ทั้งโตเกียว นากาโนะ คานาซาวะ ชิราคาวาโกะ เกียวโต และโอซาก้า ดูได้ที่<Link href="/guides/attractions/hokuriku-winter-itinerary" hrefLang="en">แผนเที่ยวโฮคุริคุหน้าหนาว (ภาษาอังกฤษ)</Link> ซึ่งคำนวณแบบเดียวกันสำหรับทริปขาเดียว 5 วัน
          </p>
          <Table head={["เส้นทาง (ผู้ใหญ่ 1 คน เที่ยวเดียว)", "ค่าโดยสาร", "ที่มา", "รายละเอียด"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.fare}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["ทริป", "การคำนวณ", "ตั๋วแยกรวม", `Arch Pass (${ADULT})`, "JR Pass 7 วัน (¥50,000)"]}>
              {scenarioRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
                  <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.total}</td>
                  <td style={{ fontSize: "0.88rem" }}>{row.arch}</td>
                  <td style={{ fontSize: "0.88rem" }}>{row.jrp}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {RECHECKED_ISO} โตเกียว–คานาซาวะ ¥14,400 และคานาซาวะ–นากาโนะ ¥8,970: <a href={E5489_URL} target="_blank" rel="noopener noreferrer">JR West e5489 Shinkansen e-Ticket</a> คานาซาวะ–เกียวโต ¥6,500: <a href={HOKURIKU_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HOKURIKU_ONEWAY_URL}</a> โอซาก้า–สนามบินคันไซ ¥1,900: <a href={HARUKA_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HARUKA_ONEWAY_URL}</a> พาส: <a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู JR Hokuriku Arch Pass บน Klook →
            </KlookLink>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["ทริปของคุณ", "คำแนะนำ", "เหตุผล"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {RECHECKED_ISO} ราคาตั๋ว HOKURIKU One-way และ HARUKA One-way จาก westjr.co.jp โตเกียว–คานาซาวะและคานาซาวะ–นากาโนะจากหน้า e5489 e-ticket ของ JR West และตัวอย่าง &quot;ประมาณ 38,000 เยน&quot; จากหน้าพาสของ JR East เกียวโต–โอซาก้า ¥580 จากตารางค่าโดยสารของ JR West (27 พฤศจิกายน 2026) Nozomi ¥14,720 จาก JR Central และ JR West (21 พฤศจิกายน 2026) และ JR Pass ¥50,000 เป็นราคาบนเว็บไซต์อย่างเป็นทางการ พาส: <a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a> และ <a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ควรซื้ออะไร:</strong> ซื้อพาสถ้าสัปดาห์นั้นมีการเดินทางด้วยชินคันเซ็นระยะไกลเพิ่ม ซื้อตั๋วแยกถ้าเดินทางเที่ยวเดียวผ่านคานาซาวะ ไม่ว่าจะเลือกแบบไหน พาสก็ไม่รวมที่พักในคานาซาวะและทัวร์ชิราคาวาโกะ 1 วัน ซึ่งต้องจองตามวันที่ต้องการใช้บริการ เมื่อวันเดินทางแน่นอนแล้ว ให้ตรวจสอบราคา ที่ว่าง และเงื่อนไขการยกเลิกในหน้าจอง ถ้าจะไปงานชมไฟประดับ 4 คืนเดือนมกราคม 2027 ที่ต้องจองล่วงหน้า อ่าน<Link href="/th/guides/attractions/shirakawago-winter-light-up">คู่มืองานชมไฟประดับชิราคาวาโกะ 2027</Link>ก่อน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดู Hokuriku Arch Pass บน Klook →
            </KlookLink>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              โรงแรมในคานาซาวะ →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ชิราคาวาโกะ 1 วันจากคานาซาวะ →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            ไม่ว่าจะเลือกแบบไหน ก่อนชำระเงินควรตรวจสอบ 2 เรื่อง ได้แก่<strong>วันเดินทางของคุณอยู่ในช่วงไหนตามการแบ่งช่วงของ JR West</strong> เพราะ ¥14,400 เป็นราคาช่วงปกติ และตรวจสอบ<strong>เงื่อนไขการยกเลิกในหน้าจอง</strong> เพราะตั๋วราคาพิเศษกับพาสมีเงื่อนไขคืนเงินต่างกัน และเมื่อแลกรับพาสแล้วจะเปลี่ยนสัปดาห์ที่เลือกไว้ได้ยาก
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดูรายละเอียด Hokuriku Arch Pass →
            </KlookLink>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดูราคาตั๋วโตเกียว–คานาซาวะ →
            </KlookLink>
          </div>
        </section>

        {/* 14 Dec 2026 (R02): same tables as the English page. */}
        <HokurikuArchExtras locale="th" part="tokaido" />
        <HokurikuArchExtras locale="th" part="stops" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>Hokuriku Arch Pass vs JR Pass แบบไหนถูกกว่า?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            คุ้มกว่าสำหรับสัปดาห์ที่เดินทางโตเกียว–คานาซาวะ–โอซาก้า Arch Pass ถูกกว่า JR Pass จากเว็บไซต์อย่างเป็นทางการ ¥15,000 และถูกกว่าที่ซื้อจากตัวแทนต่างประเทศ ¥18,000 JR Pass จะคุ้มกับเงินที่จ่ายเพิ่มก็ต่อเมื่อสัปดาห์นั้นใช้สายโทไกโดหรือซันโยด้วย สำหรับฝั่งตะวันออกของแผนที่เดียวกัน <Link href="/th/guides/transport/jr-east-pass" style={linkStyle}>JR East Pass</Link> ใช้กับโทโฮคุ นีงาตะ และนากาโนะได้ ราคา ¥35,000 (5 วัน) แต่ใช้กับชินคันเซ็นโฮคุริคุได้ถึงโจเอ็ตสึเมียวโคเท่านั้น จึงไปคานาซาวะไม่ได้ (JR East ตรวจสอบเมื่อ 2026-11-17)
          </p>
          <Table head={["พาส", "ราคา (ผู้ใหญ่)", "ใช้กับ", "ใช้ไม่ได้กับ", "เหมาะกับ"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.missing}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบ Arch Pass เมื่อ {CHECKED} ราคา JAPAN RAIL PASS ตรวจสอบข้อมูลจาก japanrailpass.net เมื่อ {JR_PASS_CHECKED} ราคา JR East Pass จากคู่มือของเรา ตรวจสอบเมื่อ {EAST_CHECKED} <Link href="/th/guides/transport/jr-pass-guide" style={textLink}>คู่มือ JR Pass</Link> มีเครื่องคำนวณจุดที่เริ่มคุ้มของพาสทั่วประเทศ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>รถไฟสนามบิน</span>
          <h2 className={styles.sectionTitle}>Hokuriku Arch Pass ใช้กับนาริตะเอ็กซ์เพรสหรือ HARUKA ได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ทั้งสองขบวน JR West ระบุ <strong>HARUKA</strong> เป็นรถไฟด่วนพิเศษแบบระบุที่นั่งที่ใช้พาสได้ จึงเดินทางจากสนามบินคันไซไปเกียวโต ชินโอซาก้า หรือโอซาก้าได้ เงื่อนไขการใช้ของ JR East ให้ใช้<strong>นาริตะเอ็กซ์เพรส</strong>ระหว่างสนามบินนาริตะกับโตเกียว และถ้าไม่ได้จองที่นั่งก็นั่งที่นั่งว่างได้ ส่วนฮาเนดะไปด้วยโตเกียวโมโนเรล ซึ่ง JR West ระบุไว้เช่นกัน Thunderbird ก็ใช้ได้ ปัจจุบันชินคันเซ็นวิ่งถึงสึรุกะแล้ว การเดินทางจากคานาซาวะไปเกียวโตหรือโอซาก้าจึงต้องเปลี่ยนขบวนที่สึรุกะ จองที่นั่งก่อนขึ้นรถ และ Green Car ต้องซื้อตั๋วเพิ่ม ตรวจสอบล่าสุด: {RECHECKED_ISO} <a href={WEST_URL} target="_blank" rel="noopener noreferrer">JR West</a> และ<a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">เงื่อนไขของ JR East</a> รายละเอียดการเดินทางจากสนามบินดูได้ที่ <Link href="/th/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>HARUKA เทียบกับ Nankai Rapi:t</Link> และ <Link href="/guides/transport/skyliner-vs-nex" hrefLang="en" style={linkStyle}>Skyliner เทียบกับ N&apos;EX (ภาษาอังกฤษ)</Link>
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-thunderbird. */}
          <ThunderbirdLine locale={LOCALE} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>E-TICKET</span>
          <h2 className={styles.sectionTitle}>ใช้ E-TICKET ของ Hokuriku Arch Pass จองที่นั่งได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ หลังจากแลก E-TICKET เป็นพาสในญี่ปุ่นแล้ว E-TICKET ที่บริษัทท่องเที่ยวต่างประเทศขายคือใบแลก ที่เครื่องขายตั๋วสีเขียวในสถานีรับพาส ให้สแกน QR code หรือกรอกหมายเลขใบแลก (Exchange Order No.) กรอกวันเริ่มใช้ และสแกนพาสปอร์ตที่มีชิป IC แล้วเครื่องจะออกพาสให้ (ถ้าพาสปอร์ตไม่มีชิป IC ให้ไปที่ช่องขายตั๋ว) หลังจากนั้นจองที่นั่งที่เครื่องขายตั๋วหรือช่องขายตั๋วก่อนขึ้นรถไฟทุกขบวน
          </p>
          <p className={styles.bodyText}>
            มีกฎ 3 ข้อที่ควรรู้ JR West ให้จองที่นั่งออนไลน์ได้เฉพาะพาสที่ซื้อผ่าน JR-WEST ONLINE TRAIN RESERVATION เมื่อออกพาสแล้วจะเปลี่ยนวันเริ่มใช้ไม่ได้ และ E-TICKET ต้องนำไปแลกภายใน 3 เดือนนับจากวันออก ถ้าขึ้นรถไฟด้วย E-TICKET ที่ยังไม่ได้แลก ต้องซื้อตั๋วใหม่บนรถไฟในราคาเต็ม ตรวจสอบล่าสุด: {RECHECKED_ISO} <a href={WEST_ETICKET_URL} target="_blank" rel="noopener noreferrer">{WEST_ETICKET_URL}</a> และ<a href={WEST_URL} target="_blank" rel="noopener noreferrer">หน้าพาสของ JR West</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>สิทธิพิเศษ</span>
          <h2 className={styles.sectionTitle}>Hokuriku Arch Pass มีโปรโมชันพิเศษไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            มี เป็นสิทธิพิเศษสำหรับผู้ถือพาส ไม่ใช่การลดราคาพาส ตั้งแต่ 1 ตุลาคม 2026 ถึง 5 พฤษภาคม 2027 แคมเปญ &quot;Ikitai Tabetai Nihonkai!&quot; ของ JR East ให้ผู้ถือ Hokuriku Arch Pass ที่แสดงพาสได้รับส่วนลดหรือของที่ระลึกที่สถานที่ในโทยามะ อิชิกาวะ และฟุกุอิ ราคาพาสยังคงเป็น {ADULT}
          </p>
          <Table head={["สถานที่", "เมื่อแสดงพาส", "เงื่อนไข"]}>
            {benefitRows.map((row) => (
              <tr key={row.place}>
                <td className={styles.tdProvider}>{row.place}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perk}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.detail}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {PRESS_CHECKED_ISO} ข่าวประชาสัมพันธ์ของ JR East วันที่ 1 ตุลาคม 2026 <a href={EAST_PRESS_URL} target="_blank" rel="noopener noreferrer">{EAST_PRESS_URL}</a> รายชื่อทั้งหมดลิงก์ไว้ในหน้าพาสของ JR East สถานที่อาจเปลี่ยนสิทธิพิเศษหรือเวลาเปิดทำการ จึงควรตรวจสอบก่อนไป
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เส้นทาง</span>
          <h2 className={styles.sectionTitle}>ใช้ Hokuriku Arch Pass จากโตเกียวไปโอซาก้าได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ แต่ต้องไปเส้นทางทางเหนือเท่านั้น คือชินคันเซ็นโฮคุริคุถึงสึรุกะ แล้วเปลี่ยนขบวนไปขึ้นรถไฟ Thunderbird ใช้กับชินคันเซ็นโทไกโดที่วิ่งตรงไม่ได้ ถ้าต้องการแค่เดินทางระหว่างสองเมือง ตั๋วแบบระบุที่นั่งเที่ยวเดียวบนสายโทไกโดที่ช่องขายตั๋วราคา ¥14,720 สำหรับ Nozomi หรือ ¥14,400 สำหรับ Hikari ตรวจสอบเมื่อ {CHECKED} ใน<Link href="/th/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>คู่มือชินคันเซ็นโตเกียว–โอซาก้า</Link> พาสนี้เหมาะเฉพาะเมื่อมีคานาซาวะอยู่ตรงกลางเส้นทาง ครึ่งแรกของทริปดูได้ที่<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>คู่มือชินคันเซ็นโตเกียว–คานาซาวะ (ภาษาอังกฤษ)</Link> ซึ่งเทียบ Kagayaki กับ Hakutaka และแสดงค่าโดยสารเที่ยวเดียวที่พาสนี้ต้องถูกกว่า
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อ Hokuriku Arch Pass ได้ที่ไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            จากตัวแทนต่างประเทศอย่าง Klook (ใบแลก), JR-WEST Online Train Reservation, JR-EAST Train Reservation หรือบริษัทท่องเที่ยวในญี่ปุ่น ราคา {ADULT} ทั้งหมด ทุกช่องทางต้องไปรับพาสที่ช่องขายตั๋วหรือเครื่องขายตั๋วของ JR ในญี่ปุ่นพร้อมพาสปอร์ตตัวจริง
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
              ดู Hokuriku Arch Pass →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            เราแนะนำ eSIM ในส่วนนี้เพราะการจองที่นั่งและการปรับแผนการเดินทางทำผ่านมือถือได้ ตัวเลือกอื่นเปรียบเทียบไว้ใน<Link href="/th/guides/esim/best-esim-japan" style={textLink}>eSIM ญี่ปุ่นที่ดีที่สุด</Link>
          </p>
        </section>

        <HokurikuArchExtras locale="th" part="pickup" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>กลางเส้นทาง</span>
          <h2 className={styles.sectionTitle}>ควรพักที่ไหนและจองอะไรในคานาซาวะ?</h2>
          <p className={styles.bodyText}>
            พาสใช้กับค่าเดินทางด้วยรถไฟได้ แต่ไม่รวมค่าใช้จ่ายสำหรับการเที่ยวในจุดแวะระหว่างทาง จึงควรจองที่พักและทริปในวันนั้นก่อน คนส่วนใหญ่พักที่คานาซาวะ โทยามะอยู่ห่างไปหนึ่งสถานีชินคันเซ็นทางฝั่งโตเกียว ชิราคาวาโกะใช้พาสไปไม่ได้ ทัวร์มีไกด์ 1 วันจากคานาซาวะจึงเป็นทางที่ง่ายที่สุด ดูการเปรียบเทียบกับทางเลือกอื่นได้ที่<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>คู่มือทาคายามะและชิราคาวาโกะ (ภาษาอังกฤษ)</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              โรงแรมในคานาซาวะ →
            </KlookLink>
            <KlookLink href={TOYAMA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              โรงแรมในโทยามะ →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ชิราคาวาโกะ 1 วันจากคานาซาวะ →
            </KlookLink>
          </div>
          <Stay22Map place="kanazawa" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            เริ่มจากโอซาก้าแทนโตเกียวใช่ไหม? <Link href="/th/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai-Hokuriku Area Pass</Link> ใช้จากคันไซถึงคานาซาวะและโทยามะได้ 7 วัน <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>JR Hokuriku Area Pass (ภาษาอังกฤษ)</Link> ใช้ได้ 4 วันเฉพาะในโฮคุริคุ <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>Takayama-Hokuriku Area Pass (ภาษาอังกฤษ)</Link> รวมรถบัสไปชิราคาวาโกะ และ <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR West All Area Pass (ภาษาอังกฤษ)</Link> ไปถึงฮิโรชิม่าและฮากาตะ
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="จองอะไรเพิ่มในทริปเดียวกัน"
          intro="พาสใช้ได้กับรถไฟ ไม่รวมทริปในแต่ละวัน ชิราคาวาโกะใช้พาสไปไม่ได้ คนส่วนใหญ่จึงจองทัวร์มีไกด์ 1 วันจากคานาซาวะเพิ่ม เปิดหน้าจองเพื่อดูราคาปัจจุบัน ที่ว่างในวันเดินทาง และเงื่อนไขการยกเลิก"
          tours={tours}
        />

        <BookingEsimCard lead="สามารถจองที่นั่งและตรวจสอบการเปลี่ยนชานชาลาผ่านมือถือได้ เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทางถึงญี่ปุ่น" />

        <Related
          items={[
            { href: "/guides/transport/tokyo-to-kanazawa", title: "ชินคันเซ็นโตเกียว–คานาซาวะ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "แผนเที่ยวคานาซาวะ 2 วัน: คานาซาวะและชิราคาวาโกะ (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/jr-east-pass", title: "JR East Pass 2026: ราคา ¥35,000 โทโฮคุ นากาโนะ นีงาตะ คุ้มไหม" },
            { href: "/th/guides/transport/jr-pass-guide", title: "ราคา JR Pass 2026: ราคาใหม่ตั้งแต่ 1 ต.ค. และคุ้มไหม" },
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "ทัวร์ทาคายามะและชิราคาวาโกะ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "เที่ยวคารุอิซาวะแบบไปเช้าเย็นกลับจากโตเกียว (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "แผนเที่ยวญี่ปุ่น 14 วัน (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/kintetsu-rail-pass", title: "Kintetsu Rail Pass 2026: ราคา 1, 2, 5 วัน และคุ้มไหม" },
            { href: "/guides/transport", title: "คู่มือการเดินทางเพิ่มเติม (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>รวมค่าโดยสารแต่ละช่วงก่อน แล้วค่อยตัดสินใจ</h2>
            <p className={styles.ctaBannerDesc}>
              พาส 7 วันราคา {ADULT} คุ้มเมื่อมีการเดินทางด้วยรถไฟระยะไกลเพิ่มภายในสัปดาห์นั้น ถ้าเดินทางเที่ยวเดียวผ่านคานาซาวะ ซื้อตั๋วแยกถูกกว่า
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู Hokuriku Arch Pass →
              </KlookLink>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋วโตเกียว–คานาซาวะ →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
