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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import NextBookingBlock from "../../../../components/NextBookingBlock";
import {
  jrHarukaUrl,
  kaiyukanLegolandCombo,
  kaiyukanNifrelCombo,
  kaiyukanSameDayCards,
  kaiyukanSameDayPrep,
  osakaAmazingPassKaiyukanCombo,
  osakaAquariumKaiyukanTicket,
  osakaMetroDayPass,
  osakaPrivateWalkingTour,
  osakaSightsHighRatePrep,
  osakaSkyVistaHalfDayBusTour,
  santaMariaDayCruise,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-aquarium-kaiyukan-tickets) section by
// section as of 2026-11-28 (task-jtk-20261128-TR01): same sections, tables, FAQ and Klook CTAs in
// the same places. Every figure, date and source is the English page's; nothing is added. Title
// term: พิพิธภัณฑ์สัตว์น้ำไคยูคัง — the name Thai results use for the aquarium (kintetsu.co.jp/thai,
// gltjp.com/th, jeepe.jp/th, enjoy-osaka-kyoto-kobe.com/th), with ตั๋ว in front as Thai searches
// write it. The pass keeps its English name, Osaka Amazing Pass, as on the other Thai Osaka pages.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/osaka-aquarium-kaiyukan-tickets";
// C01 (30 Nov 2026): official name and price band lead, as on the English page.
// C01 (7 Dec 2026): the official adult and child prices lead, as on the English page.
const TITLE = "ตั๋วพิพิธภัณฑ์สัตว์น้ำไคยูคัง ¥2,700–3,500";
const H1 = TITLE;
const DESC =
  "ตั๋วไคยูคัง จองออนไลน์ผู้ใหญ่ ¥2,700–¥3,200 วันพีค ¥3,500 ขายหน้างานเท่านั้น เด็ก ¥1,400–¥1,800 มีตั๋ววันนั้นขายที่จุดขาย";
/** 7 Dec 2026 (C01): price and hours calendars Dec 2026–Feb 2027, as on the English page. */
const RECHECKED_ISO = "2026-12-07";

const CHECKED_ISO = "2026-11-19";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
/** The 15-minute entry unit and the 10:00 / 20:00 hours pattern: last read on this date. */
const SET_CHECKED = dateLabel("2026-10-22", LOCALE);
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);

const OFFICIAL = {
  bands: "https://www.kaiyukan.com/info/group/",
  ticket: "https://www.kaiyukan.com/info/ticket/",
  calendar: "https://www.kaiyukan.com/info/ticket/kaiyukan/",
  hours: "https://www.kaiyukan.com/info/hours/",
  night: "https://www.kaiyukan.com/program/night/",
  harbor: "https://www.kaiyukan.com/thv/general/",
  captainLine: "https://www.kaiyukan.com/thv/captline/",
  santaMaria: "https://suijo-bus.osaka/intro/santamaria/",
  amazingPass: "https://osaka-amazing-pass.com/en/service_free.html",
};

const TICKET_URL = klookFor(osakaAquariumKaiyukanTicket.url, LOCALE);
const PASS_COMBO_URL = klookFor(osakaAmazingPassKaiyukanCombo.url, LOCALE);
const LEGO_COMBO_URL = klookFor(kaiyukanLegolandCombo.url, LOCALE);
const NIFREL_COMBO_URL = klookFor(kaiyukanNifrelCombo.url, LOCALE);
const SANTA_MARIA_URL = klookFor(santaMariaDayCruise.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const METRO_PASS_URL = klookFor(osakaMetroDayPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    ticket: "สรุป: ตั๋วออนไลน์เข้าชม (ระบุวันและรอบเวลา)",
    who: "ผู้ใหญ่ ¥2,700–¥3,200 / เด็ก ¥1,400–¥1,650",
    price: "¥2,700 – ¥3,200",
    what: "ราคากำหนดตามวันที่ และตั๋วออนไลน์เปิดขายล่วงหน้าประมาณ 30 วัน วันที่ราคา ¥3,200 จองได้เฉพาะรอบตั้งแต่ 15:00 น.",
  },
  {
    ticket: "วันพีค: ซื้อได้ที่จุดขายหน้างานเท่านั้น",
    who: "ผู้ใหญ่ / เด็ก / เด็กเล็ก",
    price: "¥3,500 / ¥1,800 / ¥900",
    what: "วันที่ราคา ¥3,500 ไม่รับจอง ต้องซื้อที่จุดขายในวันนั้น (ในปฏิทินคือ 29–31 ธันวาคม 2026 และ 23 กุมภาพันธ์ 2027)",
  },
  {
    ticket: "ตั๋วเข้าชม",
    who: "เด็ก — นักเรียนประถมและมัธยมต้น",
    price: "¥1,400 – ¥1,800",
    what: "¥1,400 ในวันที่ผู้ใหญ่ ¥2,700–¥2,800, ¥1,500 ในวัน ¥2,900, ¥1,650 ในวัน ¥3,200, ¥1,800 ในวัน ¥3,500",
  },
  {
    ticket: "ตั๋วเข้าชม",
    who: "เด็กเล็ก — อายุ 3 ปีขึ้นไป",
    price: "¥700 – ¥900",
    what: "ส่วนใหญ่ ¥700, ¥800 ในวัน ¥3,200, ¥900 ในวัน ¥3,500",
  },
  {
    ticket: "ตั๋วเข้าชม",
    who: "อายุ 2 ปีหรือต่ำกว่า",
    price: "ฟรี",
    what: "ไม่ต้องใช้ตั๋ว",
  },
  {
    ticket: "ตั๋วเข้าชมราคาพิเศษสำหรับผู้พิการ",
    who: "ผู้ถือบัตรประจำตัวคนพิการและผู้ดูแล 1 คน",
    price: "ครึ่งหนึ่งของราคาข้างต้น",
    what: "ใช้สมุดประจำตัวคนพิการ แอป Mirairo ID หรือ My Number Portal เป็นหลักฐานได้ แต่ใช้ภาพหน้าจอไม่ได้",
  },
  {
    ticket: "ชุดตั๋วไคยูคัง + เรือซานตามาเรียรอบกลางวัน",
    who: "ผู้ใหญ่ / มัธยมต้น / ประถม",
    price: "เริ่มต้น ¥4,200 / ¥2,900 / ¥2,150",
    what: "หากซื้อตั๋วแยกกันโดยคิดจากราคาค่าเข้าชมต่ำสุด จะมีราคารวม ¥4,700 / ¥3,400 / ¥2,400 ผู้ให้บริการเรือแจ้งว่าราคาชุดตั๋วอาจเปลี่ยนในช่วงไฮซีซัน",
  },
];

/** Dec 2026 – Feb 2027, as on the English page (read RECHECKED_ISO). Row 1 is the answer. */
const winterRows = [
  { dates: "ถูกที่สุด: วันธรรมดา 15–18 ธ.ค., 12 ม.ค. และ 15–29 ม.ค. (ยกเว้น 13–14)", adult: "¥2,700", child: "¥1,400", hours: "10:00–20:00 น. เข้ารอบสุดท้าย 19:00 น.", booking: "ตั๋วออนไลน์ล่วงหน้าประมาณ 30 วัน หรือจุดขายในวันนั้น" },
  { dates: "วันอื่น ๆ ส่วนใหญ่ในเดือนธันวาคม มกราคม และกุมภาพันธ์", adult: "¥2,800", child: "¥1,400", hours: "เปิด 9:30–10:30 น. ตามวันที่ ปิด 20:00 น.", booking: "ตั๋วออนไลน์หรือจุดขาย" },
  { dates: "25 ธ.ค., 3 ม.ค., 9 ม.ค., 12 ก.พ., 22 ก.พ.", adult: "¥2,900", child: "¥1,500", hours: "เปิด 8:30–9:30 น. ปิด 20:00 น.", booking: "ตั๋วออนไลน์หรือจุดขาย" },
  { dates: "26–28 ธ.ค., 1–2 ม.ค., 10–11 ม.ค., 11 ก.พ., 13–14 ก.พ., 20–21 ก.พ.", adult: "¥3,200", child: "¥1,650", hours: "เปิด 8:30–9:00 น. ปิด 20:00 น.", booking: "ตั๋วออนไลน์เฉพาะรอบตั้งแต่ 15:00 น. ก่อนหน้านั้นซื้อที่จุดขาย" },
  { dates: "29–31 ธ.ค. 2026, 23 ก.พ. 2027", adult: "¥3,500", child: "¥1,800", hours: "29–31 ธ.ค. 8:30–20:30 น. (เข้ารอบสุดท้าย 19:30 น.); 23 ก.พ. 9:00–20:00 น.", booking: "ไม่รับจอง — ซื้อที่จุดขายในวันนั้นเท่านั้น" },
  { dates: "13–14 ม.ค. 2027", adult: "ปิด", child: "ปิด", hours: "ปิดทำการ", booking: "—" },
];

const timingRows = [
  {
    when: "ตัวเลือกที่ดีที่สุด",
    official: "ค่าเข้าชมเป็นราคาที่กำหนดตามวันที่ให้สอดคล้องกับความต้องการ",
    means: "เลือกวันที่ราคาอยู่ช่วงต่ำในปฏิทินราคา ถ้าเป็นไปได้ให้เป็นวันธรรมดานอกช่วงปิดเทอม และเลือกรอบเข้าตั้งแต่ช่วงบ่ายแก่ ๆ",
  },
  {
    when: "วันที่คนมากที่สุด (ราคาสูงสุด)",
    official: "วันที่ผู้ใหญ่ราคา ¥3,200 รับจองเฉพาะรอบตั้งแต่ 15:00 น. วันที่ผู้ใหญ่ราคา ¥3,500 ไม่รับจอง",
    means: "ราคาตั๋วที่สูงในปฏิทินเป็นตัวบ่งชี้ว่าจะมีผู้เข้าชมจำนวนมาก วันแบบนี้ควรวางแผนไปช่วงบ่าย",
  },
  {
    when: "ไปโดยไม่มีตั๋ว",
    official: "จุดขายตั๋วหน้างานขายเฉพาะตั๋ววันนั้น ตั้งแต่เปิดจนถึงเวลาเข้าชมรอบสุดท้าย อาจไม่ได้รอบเวลาที่ต้องการและอาจต้องรอ",
    means: "ซื้อตั๋วออนไลน์แบบระบุวันและรอบเวลาแทน ซึ่งเปิดขายล่วงหน้าประมาณ 30 วัน",
  },
  {
    when: "ตั้งแต่ 17:00 น.",
    official: "โปรแกรมช่วงค่ำ 17:00–20:00 น. เข้าชมรอบสุดท้าย 19:00 น. เวลาเปลี่ยนตามฤดูกาล",
    means: "ใช้ตั๋วเข้าชมปกติได้ โดยมีการปรับแสงไฟและเสียงเพลง เป็นช่วงเย็นที่คนส่วนใหญ่ไม่เลือก",
  },
  {
    when: "เดินชมหนึ่งรอบ",
    official: "เส้นทางชมแบบทางเดียวใช้เวลา 90–120 นาทีต่อหนึ่งรอบ และไม่อนุญาตให้กลับเข้าชมหลังออกจากพิพิธภัณฑ์ตั้งแต่ 15 มิถุนายน 2026",
    means: "เผื่อเวลาสำหรับการเดินชมภายในพิพิธภัณฑ์สองชั่วโมง และกินข้าวก่อนเข้าหรือหลังออก ไม่ใช่ระหว่างทาง",
  },
];

const nearbyRows = [
  {
    what: "จับคู่ง่ายที่สุด: เรือซานตามาเรียรอบกลางวัน",
    time: "ประมาณ 45 นาที รอบกลางวัน 11:00–16:00 น. ออกทุกชั่วโมงตรง",
    price: "ผู้ใหญ่ ¥2,000 นักเรียนประถม ¥1,000 (เด็กก่อนวัยเรียนฟรี 1 คนต่อผู้ใหญ่ 1 คน)",
    pass: "ใช้ได้",
    note: "ขึ้นเรือที่ท่าเรือ Kaiyukan Nishi Hatoba ข้างพิพิธภัณฑ์ งดเดินเรือ 31 ธันวาคม และ 12 มกราคม – 5 กุมภาพันธ์ ขึ้นอยู่กับสภาพอากาศและคลื่นลม",
  },
  {
    what: "ชิงช้าสวรรค์ยักษ์เท็มโปซัน (112.5 ม.)",
    time: "อยู่ติดกัน เปิด 10:00–21:00 น. วันธรรมดา และ 10:00–22:00 น. วันหยุดสุดสัปดาห์และวันหยุดนักขัตฤกษ์",
    price: "¥1,000 (ราคาปกติตามรายการของพาส)",
    pass: "ใช้ได้",
    note: "ดำเนินการโดยผู้ให้บริการคนละราย จึงไม่มีชุดตั๋วไคยูคัง + ชิงช้าสวรรค์ ผู้ให้บริการเรือขายชุดตั๋วชิงช้าสวรรค์ + เรือซานตามาเรีย",
  },
  {
    what: "เรือ Captain Line ไป Universal Studios Japan",
    time: "ข้ามฟากประมาณ 10 นาที 9:30–20:00 น. ตารางเดินเรือเปลี่ยนแปลงในแต่ละเดือน",
    price: "ไป–กลับ ¥1,700 (ราคาปกติตามรายการของพาส)",
    pass: "ใช้ได้",
    note: "ท่าเรือ Universal City Port อยู่ห่างจากสถานียูนิเวอร์แซลซิตี้ (JR สายยูเมะซากิ) เดินประมาณ 5 นาที ไคยูคังขายชุดตั๋วรวม Captain Line",
  },
  {
    what: "LEGOLAND Discovery Center Osaka",
    time: "อยู่ในอาคารเดียวกัน วันธรรมดา 10:00–18:00 น. (เข้ารอบสุดท้าย 16:00 น.) วันหยุดสุดสัปดาห์ 10:00–19:00 น. (เข้ารอบสุดท้าย 17:00 น.)",
    price: "ดูที่เว็บไซต์ผู้ให้บริการ",
    pass: "เฉพาะวันที่ระบุ ต้องจองล่วงหน้า",
    note: "ไม่อนุญาตให้เข้าชมเป็นกลุ่มที่มีเฉพาะผู้ใหญ่หรือเฉพาะเด็ก ไคยูคังขายชุดตั๋วรวม LEGOLAND",
  },
];

const factRows = [
  {
    item: "รูปแบบตั๋ว",
    value: "เข้าชมตามวันและรอบเวลา ราคาเปลี่ยนตามวันที่ โดยปกติ ตั๋วออนไลน์จะเปิดขายล่วงหน้า 30 วัน",
    source: "kaiyukan.com/info/ticket/",
  },
  {
    item: "จุดขายตั๋วหน้างาน",
    value: "ขายเฉพาะตั๋ววันนั้น ตั้งแต่เปิดจนถึงเวลาเข้าชมรอบสุดท้าย รอบเวลาที่ต้องการอาจขายหมดแล้ว",
    source: "kaiyukan.com/info/ticket/",
  },
  {
    item: "เงื่อนไขการจองในวันที่มีผู้เข้าชมมากที่สุด",
    value: "วันที่ผู้ใหญ่ราคา ¥3,200 รับจองเฉพาะรอบตั้งแต่ 15:00 น. วันที่ผู้ใหญ่ราคา ¥3,500 ไม่รับจอง",
    source: "kaiyukan.com/info/group/",
  },
  {
    item: "โปรแกรมช่วงค่ำ",
    value: "17:00–20:00 น. เข้าชมรอบสุดท้าย 19:00 น. เวลาเปลี่ยนตามฤดูกาล",
    source: "kaiyukan.com/program/night/",
  },
  {
    item: "การกลับเข้าชมซ้ำ",
    value: "ไม่อนุญาตตั้งแต่ 15 มิถุนายน 2026 ตั๋วหนึ่งใบเข้าได้ครั้งเดียว",
    source: "kaiyukan.com/about/news/20564.html",
  },
  {
    item: "อายุต่ำกว่า 3 ปี",
    value: "อายุ 2 ปีหรือต่ำกว่าเข้าฟรี",
    source: "kaiyukan.com/info/ticket/kaiyukan/",
  },
  {
    item: "ทารก",
    value: "ห้องดูแลทารก (เตียงเปลี่ยนผ้าอ้อม เครื่องกดน้ำร้อนสำหรับชงนม) และห้องให้นม",
    source: "kaiyukan.com/info/area/",
  },
  {
    item: "ล็อกเกอร์และรถเข็น",
    value: "มีล็อกเกอร์ใกล้ทางเข้า ใน Kaiyukan Hall และข้างร้านของที่ระลึก สามารถขอยืมวีลแชร์ได้ที่เคาน์เตอร์ประชาสัมพันธ์",
    source: "kaiyukan.com/info/area/",
  },
  {
    item: "การเดินทาง",
    value: "สถานีโอซาก้าโค (สาย Chuo) ทางออก 1 เดินประมาณ 5 นาที มีที่จอดรถรองรับได้ประมาณ 1,000 คัน",
    source: "kaiyukan.com/info/access/",
  },
];

const whoFor = [
  {
    title: "ซื้อตั๋วออนไลน์แบบระบุวันและรอบเวลา ถ้า…",
    desc: `คุณไปวันหยุดสุดสัปดาห์ ช่วงวันหยุดยาว หรือวางแผนล่วงหน้าได้ ตั๋วออนไลน์ของผู้ให้บริการจะระบุวันและรอบเวลาเข้าชม และเปิดขายล่วงหน้าประมาณ 30 วันก่อนวันเข้าชม ผู้ให้บริการยังเตือนว่าการซื้อตั๋วที่เคาน์เตอร์ในวันเข้าชมอาจทำให้ไม่ได้รอบเวลาที่ต้องการ ตรวจสอบเมื่อ ${CHECKED}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M3 9h18M8 2v4M16 2v4" />
        <circle cx="12" cy="15" r="2.5" />
      </svg>
    ),
  },
  {
    title: "ไปช่วงเย็น ถ้า…",
    desc: `คุณอยากได้บรรยากาศที่คนน้อยลงและราคาถูกลง ตั้งแต่ 17:00 น. แสงไฟและเสียงเพลงจะเปลี่ยนเป็นโปรแกรมช่วงค่ำ และในวันที่ปิด 20:00 น. เข้าชมรอบสุดท้ายได้ถึง 19:00 น. วันที่ผู้ใหญ่ราคาสูงสุด ¥3,200 รับจองเฉพาะรอบตั้งแต่ 15:00 น. ดังนั้น ในวันที่มีผู้เข้าชมมากที่สุด คุณจึงต้องเลือกรอบจองช่วงบ่ายอยู่แล้ว ตรวจสอบเมื่อ ${CHECKED}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
  {
    title: "ซื้อชุดตั๋วรวม ถ้า…",
    desc: "วันนั้นคุณจะเที่ยวทั้งย่านริมน้ำเท็มโปซัน ไม่ใช่แค่เข้าชมพิพิธภัณฑ์สัตว์น้ำ พิพิธภัณฑ์มีแพ็กเกจตั๋วทางการที่รวมการล่องอ่าวด้วยเรือซานตามาเรีย เรือ Captain Line ไปยูนิเวอร์แซลซิตี้ หรือ LEGOLAND ที่อยู่ติดกัน และควรสังเกตสิ่งที่ไม่อยู่ในรายการด้วย ชิงช้าสวรรค์ยักษ์เท็มโปซันดำเนินการโดยผู้ให้บริการคนละราย จึงไม่มีตั๋วทางการแบบพิพิธภัณฑ์ + ชิงช้าสวรรค์",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 15h18l-2 5H5z" />
        <path d="M12 3v9M12 3l6 3-6 3" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "ตรวจสอบราคาของวันที่ต้องการเข้าชมในปฏิทินราคาก่อน",
    desc: `ไคยูคังใช้ระบบราคาแปรผัน (価格変動制) ค่าเข้าชมจึงกำหนดตามวันที่ให้สอดคล้องกับความต้องการ ไม่มีราคาตายตัวสำหรับทุกวัน ราคาผู้ใหญ่อยู่ที่ ¥2,700 ถึง ¥3,200 และผู้ให้บริการยังแจ้งถึงราคา ¥3,200 ที่รับจองเฉพาะรอบตั้งแต่ 15:00 น. กับราคา ¥3,500 ที่ไม่รับจองเลย ราคาตั๋วจะขึ้นอยู่กับวันที่คุณเลือกเข้าชม ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "เลือกรอบเวลาเข้าชม ไม่ใช่แค่วัน",
    desc: `ตั๋วออนไลน์ทางการเป็นตั๋วระบุวันและรอบเวลา (ตรวจสอบเมื่อ ${CHECKED}) โดยรอบเวลาแบ่งทุก 15 นาที (ตรวจสอบเมื่อ ${SET_CHECKED}) การเลือกรอบเข้าชมเป็นวิธีหลีกเลี่ยงช่วงที่มีผู้เข้าชมหนาแน่น ผู้ให้บริการคุมจำนวนผู้เข้าชมในแต่ละรอบให้คงที่ และในวันที่คนมากที่สุดจะรับจองเฉพาะรอบตั้งแต่ 15:00 น.`,
  },
  {
    title: "จองล่วงหน้าประมาณ 30 วัน",
    desc: `ผู้ให้บริการระบุว่าโดยปกติ ตั๋วออนไลน์จะเปิดขาย 30 วันก่อนวันเข้าชม และจุดขายหน้างานขายเฉพาะตั๋ววันนั้น ตั้งแต่เปิดจนถึงเวลาเข้าชมรอบสุดท้าย จึงมีช่วงเวลาจองที่ชัดเจน ไม่ต้องรีบจองตอนเที่ยงคืนสองสัปดาห์ก่อนเหมือนจุดชมวิวที่ต้องจองรอบในโตเกียว แต่ก็ไม่ได้จองได้ตลอด ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "หากต้องการชำระเงินผ่านหน้าเว็บภาษาไทยหรือใช้บัตรที่ออกในต่างประเทศ ให้ซื้อผ่านตัวแทนจำหน่าย",
    desc: "ระบบตั๋วออนไลน์ทางการเน้นภาษาญี่ปุ่น ใน Klook คุณซื้อตั๋วเข้าชมแบบเดียวกันด้วยบัตรที่ออกในต่างประเทศผ่านหน้าภาษาไทย และจะได้รับโค้ดสำหรับสแกนที่ทางเข้า ชุดตั๋วรวมและแพ็กเกจ Osaka Amazing Pass ก็อยู่ในที่เดียวกัน ก่อนจ่ายเงินให้ตรวจสอบกำหนดยกเลิกและตรวจสอบว่าตั๋วเป็นแบบระบุวันเข้าชมหรือไม่ เนื่องจากแต่ละรายการมีเงื่อนไขแตกต่างกัน",
  },
  {
    title: "วางแผนเดินชมให้เสร็จในครั้งเดียว เพราะไม่สามารถกลับเข้ามาได้หลังออกจากพิพิธภัณฑ์",
    desc: `นี่คือกฎที่คู่มือเที่ยวหลายแห่งยังไม่ได้อัปเดต ไคยูคังไม่อนุญาตให้กลับเข้าชมหลังออกจากพิพิธภัณฑ์ตั้งแต่ 15 มิถุนายน 2026 โดยให้เหตุผลว่าต้องการคุมจำนวนผู้เข้าชมในแต่ละรอบเวลาให้คงที่ การออกไปกินข้าวที่ Tempozan Marketplace แล้วกลับมาเดินรอบที่สองจึงทำไม่ได้อีกต่อไป ตั๋วหนึ่งใบเข้าได้ครั้งเดียว ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

/** The five questions in the FAQPage markup, as on the English page. */
const faqItems: FaqItem[] = [
  {
    q: "ตั๋วไคยูคังราคาเท่าไร",
    a: `ตั๋วไคยูคังในวันที่จองได้ราคาผู้ใหญ่ (นักเรียนมัธยมปลายหรืออายุ 16 ปีขึ้นไป) ¥2,700–¥3,200 นักเรียนประถมและมัธยมต้น ¥1,400–¥1,650 ส่วนวันพีคที่ขายเฉพาะหน้างาน (ในปฏิทินปัจจุบันคือ 29–31 ธันวาคม 2026 และ 23 กุมภาพันธ์ 2027) ราคา ¥3,500 / ¥1,800 เด็กเล็กอายุ 3 ปีขึ้นไป ¥700–¥900 อายุ 2 ปีหรือต่ำกว่าเข้าฟรี ราคากำหนดตามวันที่ในปฏิทินของพิพิธภัณฑ์ ตรวจสอบจาก kaiyukan.com เมื่อ ${RECHECKED}`,
  },
  {
    q: "ซื้อตั๋วไคยูคังที่หน้างานในวันนั้นได้ไหม",
    a: `ได้ จุดขายหน้างานขายเฉพาะตั๋ววันนั้นตั้งแต่เปิดจนถึงเวลาเข้ารอบสุดท้าย แต่แจ้งว่าอาจไม่ได้รอบเวลาที่ต้องการและอาจต้องรอ ตั๋วออนไลน์ทางการแบบระบุวันและรอบเวลาเปิดขายประมาณ 30 วันล่วงหน้า วันพีคราคา ¥3,500 ไม่รับจอง จึงต้องซื้อที่จุดขายเท่านั้น และวันที่ราคา ¥3,200 ตั๋วออนไลน์มีเฉพาะรอบตั้งแต่ 15:00 น. ตรวจสอบเมื่อ ${RECHECKED}`,
  },
  {
    q: "ต้องใช้เวลาที่ไคยูคังนานเท่าไร",
    a: `พิพิธภัณฑ์ระบุว่าเส้นทางชมแบบทางเดียวใช้เวลา 90–120 นาทีต่อหนึ่งรอบ เส้นทางเข้าชมเริ่มจากชั้นบนสุด แล้วค่อย ๆ วนลงมาผ่านตู้จัดแสดงต่าง ๆ รวมถึงตู้มหาสมุทรแปซิฟิกที่มีฉลามวาฬ จึงเดินเพียงรอบเดียว เนื่องจากไม่อนุญาตให้กลับเข้าชมหลังออกจากพิพิธภัณฑ์ตั้งแต่ 15 มิถุนายน 2026 จึงควรวางแผนเที่ยวชมให้เสร็จในครั้งเดียว แล้วเผื่อเวลาสำหรับเรือซานตามาเรีย (ประมาณ 45 นาที) หรือชิงช้าสวรรค์ที่อยู่ติดกัน ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ไคยูคังช่วงฤดูหนาวเปิดกี่โมงถึงกี่โมง",
    a: `ตั้งแต่ธันวาคม 2026 ถึงกุมภาพันธ์ 2027 ไคยูคังเปิดระหว่าง 8:30–10:30 น. ตามวันที่ (เร็วที่สุดช่วงปีใหม่และวันหยุด) ปิด 20:00 น. เข้ารอบสุดท้าย 19:00 น. วันที่ 29–31 ธันวาคมเปิดถึง 20:30 น. (เข้ารอบสุดท้าย 19:30 น.) ปิดทำการวันที่ 13–14 มกราคม 2027 วันที่ผู้ใหญ่ราคาถูกสุด ¥2,700 คือวันธรรมดากลางเดือนธันวาคมและครึ่งหลังของเดือนมกราคม ตรวจสอบจากปฏิทินเวลาเปิดและราคาของ kaiyukan.com เมื่อ ${RECHECKED}`,
  },
  {
    q: "ใช้ Osaka Amazing Pass เข้าไคยูคังได้ไหม",
    a: `ไม่ได้ ไคยูคังไม่อยู่ในรายชื่อสถานที่ที่สามารถใช้ Osaka Amazing Pass เข้าชมได้ ที่ตรวจสอบเมื่อ ${CHECKED} แต่พาส (1 วัน ¥3,500) ใช้กับสถานที่ท่องเที่ยวและกิจกรรมใกล้เคียงสามรายการได้ คือชิงช้าสวรรค์ยักษ์เท็มโปซัน เรือซานตามาเรียรอบกลางวัน และเรือ Captain Line ไป Universal City Port ถ้าวันที่ไปเท็มโปซันคุณใช้สิ่งเหล่านี้ด้วย พาสก็ยังคุ้มค่าได้ Klook ยังขายแพ็กเกจ Amazing Pass + ไคยูคังที่จ่ายเงินครั้งเดียวด้วย`,
  },
];

/** Further questions shown on the page but kept out of the FAQPage markup. */
const moreFaqItems: FaqItem[] = [
  {
    q: "ทำไมราคาตั๋วไคยูคังถึงเปลี่ยนตามวันที่",
    a: `เพราะพิพิธภัณฑ์เลือกใช้ระบบนี้ ไคยูคังระบุว่านำระบบราคาแปรผัน (価格変動制) มาใช้เพื่อตั้ง “ราคาที่เหมาะสม” ตามความต้องการ และรับผู้เข้าชมได้มากขึ้น ในทางปฏิบัติ วันอังคารที่มีผู้เข้าชมน้อยในเดือนกุมภาพันธ์กับวันเสาร์ในช่วงโกลเด้นวีคจึงมีราคาต่างกัน และราคาเพียงราคาเดียวที่ระบุไว้บนเว็บไซต์อื่นจึงไม่สามารถถูกต้องสำหรับทั้งสองวันได้ ราคาเองยังบอกได้ว่าคนจะมากแค่ไหน หากวันที่คุณเลือกเข้าชมมีราคาตั๋วอยู่ในระดับสูง วันนั้นคนจะมาก เหตุผลและประกาศเรื่องราคาแปรผันตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ควรไปไคยูคังช่วงไหนดีที่สุด",
    a: `วันธรรมดาที่ราคาอยู่ช่วงต่ำในปฏิทินราคา และเข้าตั้งแต่ช่วงบ่ายแก่ ๆ ผู้ให้บริการไม่ได้เผยแพร่ข้อมูลคาดการณ์ความหนาแน่นของผู้เข้าชม แต่ราคากำหนดตามความต้องการ วันที่ราคาสูงสุด (¥3,200) รับจองเฉพาะรอบตั้งแต่ 15:00 น. และโปรแกรมช่วงค่ำคือ 17:00–20:00 น. เข้าชมรอบสุดท้าย 19:00 น. (เวลาเปลี่ยนตามฤดูกาล) ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ที่ไคยูคังมีล็อกเกอร์หยอดเหรียญไหม",
    a: `มี 3 จุด คือใกล้ทางเข้าพิพิธภัณฑ์ ใน Kaiyukan Hall และใกล้ร้านของที่ระลึก ล็อกเกอร์ใน Kaiyukan Hall และข้างร้านสามารถใช้บริการได้โดยไม่ต้องซื้อตั๋วเข้าชมพิพิธภัณฑ์ และยังมีล็อกเกอร์ใน Tempozan Marketplace และใต้ชิงช้าสวรรค์ สามารถขอยืมวีลแชร์ได้ที่เคาน์เตอร์ประชาสัมพันธ์ ตรวจสอบจาก kaiyukan.com/info/area/ เมื่อ ${CHECKED}`,
  },
  {
    q: "ช่วงปีใหม่ ตั๋วไคยูคังแพงขึ้นไหม",
    a: `ใช่ ในปฏิทินที่ตรวจสอบเมื่อ ${RECHECKED} วันที่ 26–28 ธันวาคมและ 1–2 มกราคม ผู้ใหญ่ ¥3,200 (เด็ก ¥1,650) จองออนไลน์ได้เฉพาะรอบตั้งแต่ 15:00 น. ส่วน 29–31 ธันวาคม ราคา ¥3,500 (เด็ก ¥1,800) ไม่รับจอง ซื้อได้ที่จุดขายในวันนั้นเท่านั้น และเปิด 8:30–20:30 น. วันที่ 25 ธันวาคมและ 3 มกราคม ราคา ¥2,900`,
  },
  {
    q: "เดินทางไปพิพิธภัณฑ์สัตว์น้ำไคยูคังอย่างไร",
    a: `เส้นทางหลักคือรถไฟใต้ดิน Osaka Metro สาย Chuo ไปสถานีโอซาก้าโค ซึ่งชื่อทางการคือ 大阪港駅（海遊館前） แปลว่า “สถานีโอซาก้าโค หน้าไคยูคัง” แล้วออกทางออก 1 เดินประมาณ 5 นาที ถ้ามาจากฝั่ง Universal Studios Japan เรือ Captain Line จะเทียบท่า Kaiyukan Nishi Hatoba หน้าทางเข้าพอดี รถเมล์ Osaka City Bus จอดป้าย Tempozan Harbor Village และรถเมล์ Nankai Bus จอดป้าย Kaiyukan (Tempozan) และมีที่จอดรถรองรับได้ประมาณ 1,000 คัน ทั้งหมดตรวจสอบจาก kaiyukan.com/info/access/ เมื่อ ${CHECKED}`,
  },
  {
    q: "ออกไปกินข้าวกลางวันแล้วกลับเข้าไคยูคังได้ไหม",
    a: `ไม่ได้แล้ว และนี่เป็นข้อมูลที่คู่มือท่องเที่ยวส่วนใหญ่ยังระบุไม่ถูกต้อง ไคยูคังประกาศว่าไม่อนุญาตให้กลับเข้าชมหลังออกจากพิพิธภัณฑ์ตั้งแต่ 15 มิถุนายน 2026 โดยให้เหตุผลว่าต้องการคุมจำนวนผู้เข้าชมในแต่ละรอบเวลาให้คงที่ เพื่อให้ทุกคนสามารถเดินชมได้ตามความสะดวกของตนเอง ให้กินข้าวก่อนเข้าหรือหลังออก คนส่วนใหญ่กินที่ Tempozan Marketplace ที่อยู่ติดกัน และตั๋วเข้าชมยังใช้เป็นคูปองส่วนลดที่นั่นได้ด้วย ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "เที่ยวไคยูคังพร้อมชิงช้าสวรรค์เท็มโปซันหรือเรือซานตามาเรียได้ไหม",
    a: `ได้บางส่วน และความต่างนี้สำคัญตอนซื้อ พิพิธภัณฑ์จำหน่ายแพ็กเกจตั๋วทางการที่รวมกิจกรรมและสถานที่ท่องเที่ยวสามรายการ คือเรือซานตามาเรีย เรือจำลองแบบเรือใบที่ล่องอ่าวโอซาก้าประมาณ 45 นาที (ชุดตั๋วผู้ใหญ่เริ่มต้น ¥4,200) เรือ Captain Line ไป Universal City Port ข้ามน้ำประมาณ 10 นาที และ LEGOLAND Discovery Center Osaka ในอาคารเดียวกัน ส่วนชิงช้าสวรรค์ยักษ์เท็มโปซัน สูง 112.5 เมตร ใน Harbor Village เดียวกัน ไม่อยู่ในรายการและดำเนินการโดยผู้ให้บริการคนละราย จึงไม่มีตั๋วทางการแบบพิพิธภัณฑ์ + ชิงช้าสวรรค์ ให้ซื้อตั๋วชิงช้าสวรรค์ในวันนั้น หรือใช้ Osaka Amazing Pass ซึ่งใช้กับชิงช้าสวรรค์ได้ ทั้งหมดตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "พาเด็กเล็กไปไคยูคังคุ้มไหม",
    a: `เป็นหนึ่งในสถานที่ท่องเที่ยวหลักของโอซาก้าที่ไปกับครอบครัวได้ง่าย สิ่งที่ต้องคำนึงถึงคือการวางแผนเที่ยว ไม่ใช่เรื่องความสนุก อายุต่ำกว่า 3 ปีเข้าฟรี อายุ 3 ปีขึ้นไป ¥700–900 ตามวันที่ เส้นทางเป็นทางเดียวไม่ซับซ้อน และไฮไลต์อย่างฉลามวาฬในตู้มหาสมุทรแปซิฟิกกับเพนกวินแอนตาร์กติกาก็เป็นสิ่งที่เด็กเล็กอยากดูจริง ๆ ในอาคารมีห้องดูแลทารกพร้อมเตียงเปลี่ยนผ้าอ้อมและเครื่องกดน้ำร้อนสำหรับชงนม และมีห้องให้นม สิ่งที่ต้องคำนึงถึงในการวางแผนคือข้อกำหนดที่ไม่อนุญาตให้กลับเข้าชมหลังออกจากพิพิธภัณฑ์ ซึ่งทำให้ต้องชมให้จบในครั้งเดียว และเวลา 90–120 นาทีต่อหนึ่งรอบตามที่ผู้ให้บริการระบุ หน้าเว็บทางการที่ตรวจสอบไม่ได้ระบุกฎเรื่องรถเข็นเด็ก ถ้าต้องรู้ก่อนไปให้สอบถามที่ทางเข้า ราคาและสิ่งอำนวยความสะดวกตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "วันฝนตกในโอซาก้า ไปไคยูคังดีไหม",
    a: "เป็นตัวเลือกที่ดีที่สุดอย่างหนึ่ง แต่มีข้อจำกัดอยู่ข้อเดียว พิพิธภัณฑ์อยู่ในร่มทั้งหมด และ Tempozan Marketplace ที่อยู่ติดกันก็มีหลังคา ฝนจึงไม่กระทบการชมด้านใน แต่จากทางออก 1 ของสถานีโอซาก้าโคยังต้องเดิน 5 นาที และสิ่งที่นิยมจับคู่กันอย่างเรือซานตามาเรียล่องอ่าวกับชิงช้าสวรรค์ ก็เป็นส่วนของการเที่ยวเท็มโปซันที่ฝนทำให้เที่ยวไม่สนุก โดยเฉพาะเรือซานตามาเรียที่ออกเรือตามสภาพอากาศและคลื่นลม ถ้าพยากรณ์อากาศไม่ดี ให้ซื้อแค่ตั๋วเข้าชม แล้วค่อยล่องเรือและขึ้นชิงช้าสวรรค์ในวันอื่น",
  },
];

/** Thai copy per English card, keyed by the card's kind (each kind appears once). */
const SAME_DAY_TH: Record<string, Partial<KlookSameDayCard>> = {
  Cruise: {
    kind: "ล่องเรือ",
    label: "เรือซานตามาเรียรอบกลางวัน",
    ctaLabel: "ดูเรือซานตามาเรีย →",
    why: "ล่องรอบอ่าวโอซาก้าประมาณ 45 นาที จากท่าเรือข้างพิพิธภัณฑ์ เรือรอบกลางวันออกทุกชั่วโมงตรง",
  },
  Hotel: {
    kind: "โรงแรม",
    label: "โรงแรมใกล้ Universal Studios Japan (ยูนิเวอร์แซลซิตี้)",
    ctaLabel: "ดูโรงแรมย่านยูนิเวอร์แซลซิตี้ →",
    why: "เรือ Captain Line ใช้เวลาประมาณ 10 นาทีในการเดินทางจาก Universal City Port มายังหน้าพิพิธภัณฑ์สัตว์น้ำ",
  },
  Pass: {
    kind: "พาส",
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "ใช้เข้าไคยูคังไม่ได้ แต่ใช้กับชิงช้าสวรรค์เท็มโปซัน เรือซานตามาเรีย และ Captain Line ที่อยู่ติดกันได้",
  },
  Activity: {
    kind: "กิจกรรม",
    label: "ชิงช้าสวรรค์ยักษ์เท็มโปซัน",
    ctaLabel: "ดูชิงช้าสวรรค์ →",
    why: "ชิงช้าสวรรค์สูง 112.5 ม. อยู่ในย่านเท็มโปซันเดียวกับพิพิธภัณฑ์ เป็นอีกหนึ่งสถานที่ที่เหมาะสำหรับเที่ยวควบคู่กับพิพิธภัณฑ์สัตว์น้ำ",
  },
  "Food tour": {
    kind: "ฟู้ดทัวร์",
    label: "ทัวร์ชิมอาหารย่านโดทงโบริช่วงกลางวัน",
    ctaLabel: "ดูฟู้ดทัวร์ →",
    why: "ทัวร์จัดขึ้นระหว่างเวลา 11:00–14:00 น. จึงเหมาะสำหรับเที่ยวก่อนเดินทางด้วยรถไฟสาย Chuo ไปเข้าชมพิพิธภัณฑ์ในช่วงบ่าย",
  },
  eSIM: {
    kind: "eSIM",
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM ของ Klook →",
    why: "ทั้งตั๋วออนไลน์แบบระบุรอบเข้าชมและข้อมูลเส้นทางไปสถานีโอซาก้าโคสามารถเปิดดูผ่านมือถือได้ การมีอินเทอร์เน็ตมือถือตั้งแต่สนามบินจึงช่วยให้เปิดดูได้ตลอด",
  },
  "Airport train": {
    kind: "รถไฟสนามบิน",
    label: "ตั๋วรถไฟด่วนพิเศษ Nankai Rapi:t",
    ctaLabel: "ดูตั๋ว Rapi:t →",
    why: "รถไฟแบบระบุที่นั่งระหว่างสนามบินคันไซกับนัมบะ สำหรับวันเดินทางถึงหรือวันออกจากโอซาก้า",
  },
};

const sameDayCards: KlookSameDayCard[] = kaiyukanSameDayCards.map((card) =>
  withKlookLocale(card, LOCALE, SAME_DAY_TH[card.kind] ?? {}),
);

// The same-day cards under the main CTA leave the lower blocks, as on the English page.
const notInTopCards = (item: { url: string }) => !kaiyukanSameDayCards.some((c) => c.url === item.url);

// On the English page every item of kaiyukanSameDayPrep is also a same-day card, so this block
// renders its heading and intro with no lines, exactly as the English one does.
const sameDayPrepItems: KlookTripPrepItem[] = kaiyukanSameDayPrep
  .filter(notInTopCards)
  .map((item) => withKlookLocale(item, LOCALE));

const HIGH_RATE_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "ตั๋วเข้าชมหอคอยหลักของปราสาทโอซาก้า",
    ctaLabel: "ดูตั๋วปราสาทโอซาก้า →",
    why: "เข้าชมหอคอยหลัก 8 ชั้นและพิพิธภัณฑ์กำแพงหินโทโยโทมิ สแกนตั๋วที่ประตู ถ้ามี Osaka Amazing Pass ไม่ต้องซื้อ เพราะพาสใช้กับปราสาทได้อยู่แล้ว",
  },
  {
    label: "ตั๋วจุดชมวิว Umeda Sky Building",
    ctaLabel: "ดูตั๋ว Umeda Sky →",
    why: "จุดชมวิวกลางแจ้งรูปวงแหวนบนยอดอาคารแฝด ที่ระดับความสูง 173 ม. เดินจากสถานีโอซาก้าได้ เหมาะแวะช่วงเย็น และใช้ Amazing Pass ได้เช่นกัน",
  },
  {
    label: "ทัวร์ 1 วัน ปราสาทโอซาก้า Umeda Sky Building และล่องเรือทงโบริ",
    ctaLabel: "ดูทัวร์ 1 วันในโอซาก้า →",
    why: "เที่ยวปราสาท จุดชมวิวอุเมดะ และล่องเรือ Tombori River Cruise ที่โดทงโบริกับไกด์ในวันเดียว โดยไกด์จัดเส้นทางให้",
  },
];

const highRateItems: KlookTripPrepItem[] = osakaSightsHighRatePrep.map((item, i) =>
  withKlookLocale(item, LOCALE, HIGH_RATE_TH[i] ?? {}),
);

const tourPicks = [osakaSkyVistaHalfDayBusTour, osakaPrivateWalkingTour].filter(notInTopCards).map((tour) =>
  withKlookLocale(
    tour,
    LOCALE,
    tour.url === osakaSkyVistaHalfDayBusTour.url
      ? {
          title: "ทัวร์รถบัส 2 ชั้น Osaka Sky Vista ครึ่งวัน",
          desc: "ทัวร์กลุ่มครึ่งวันบนรถบัส 2 ชั้นแบบเปิดประทุน ผ่านปราสาทโอซาก้า โดทงโบริ และหอสึเท็นคาคุ",
        }
      : {
          title: "ทัวร์เดินเที่ยวโอซาก้าแบบส่วนตัว ครึ่งวัน / เต็มวัน",
          desc: "เดินเที่ยวย่านนัมบะและชินไซบาชิตามเส้นทางที่คุณเลือก กับไกด์ส่วนตัวที่พูดภาษาอังกฤษหรือญี่ปุ่น",
        },
  ),
);

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋วพิพิธภัณฑ์สัตว์น้ำไคยูคัง" }];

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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={c === 0 ? undefined : { fontSize: "0.86rem" }}>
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

export default function ThOsakaAquariumKaiyukanTicketsPage({ updated }: { updated: PageUpdated }) {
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
            ราคาตั๋วไคยูคังตามอายุ ข้อมูลจากเว็บไซต์ทางการที่ช่วยบอกว่าวันไหนคนเยอะ เวลาที่ใช้เดินชมหนึ่งรอบ และสิ่งที่เที่ยวคู่กันได้ที่เท็มโปซัน ทั้งชิงช้าสวรรค์ เรือซานตามาเรีย และเรือไป Universal Studios Japan
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ช่วงราคาทางการ พร้อมวันที่ตรวจสอบ", "อธิบายกฎการกลับเข้าชมซ้ำ"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>ตั๋วพิพิธภัณฑ์สัตว์น้ำไคยูคังราคาผู้ใหญ่ ¥2,700–¥3,200 และนักเรียนประถมและมัธยมต้น ¥1,400–¥1,650 เมื่อจองออนไลน์ ส่วนวันพีคอย่าง 29–31 ธันวาคมราคา ¥3,500 / ¥1,800 และขายที่จุดขายหน้างานในวันนั้นเท่านั้น</strong> จุดขายหน้างานขายตั๋ววันนั้นเสมอตั้งแต่เปิดจนถึงเวลาเข้ารอบสุดท้าย แต่อาจไม่มีรอบเวลาที่คุณต้องการ ตั๋วออนไลน์ทางการแบบระบุวันและรอบเวลา ซึ่งเปิดขายประมาณ 30 วันล่วงหน้า จึงแน่นอนกว่า เด็กเล็กอายุ 3 ปีขึ้นไป ¥700–¥900 อายุต่ำกว่า 3 ปีเข้าฟรี และช่วงธันวาคม–กุมภาพันธ์เปิด 8:30–10:30 น. ตามวันที่ ปิด 20:00 น. (ปฏิทินราคาและเวลาเปิดของ kaiyukan.com ตรวจสอบเมื่อ {RECHECKED})
          </p>
          <p className={styles.bodyText}>
            ไคยูคังไม่ได้ระบุช่วงเวลาที่มีผู้เข้าชมหนาแน่น แต่สามารถดูได้จากเงื่อนไขการจอง วันที่ผู้ใหญ่ราคา ¥3,200 จองออนไลน์ได้เฉพาะรอบตั้งแต่ 15:00 ไคยูคังอยู่ห่างจากทางออก 1 ของสถานีโอซาก้าโค Osaka Metro สาย Chuo เดินประมาณ 5 นาที และพิพิธภัณฑ์ระบุว่าเส้นทางชมแบบทางเดียวใช้เวลา 90–120 นาทีต่อหนึ่งรอบ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดูตั๋วไคยูคังตามวันที่ของคุณใน Klook →
            </KlookLink>
          </div>
          <NextBookingBlock region="osaka" locale="th" />
        </section>

        <KlookSameDayCards
          heading="สิ่งที่ควรจองไว้สำหรับวันเที่ยวไคยูคัง"
          cards={sameDayCards}
          footnote={
            <>
              Osaka Amazing Pass ใช้เข้าไคยูคังไม่ได้ (รายชื่อสถานที่ของ osaka-amazing-pass.com ตรวจสอบเมื่อ 23 พฤศจิกายน 2026) แต่ใช้กับชิงช้าสวรรค์เท็มโปซันและเรือซานตามาเรียได้ ถ้าเดินทางเข้าหรือออกทางสนามบินคันไซโดยผ่านเกียวโต ชินโอซาก้า หรือเทนโนจิ{" "}
              <KlookLink href={HARUKA_URL} adPlacement="same-day-cards" target="_blank" rel={KLOOK_REL}>
                ดูตั๋ว JR Haruka ใน Klook →
              </KlookLink>{" "}
              หากเน้นเดินทางด้วยรถไฟใต้ดินมากกว่าเที่ยวสถานที่ที่ต้องเสียค่าเข้าชม{" "}
              <KlookLink href={METRO_PASS_URL} adPlacement="same-day-cards" target="_blank" rel={KLOOK_REL}>
                ดูพาส Osaka Metro 1 วัน / 2 วันใน Klook →
              </KlookLink>{" "}
              (เปรียบเทียบกับ Enjoy Eco Card ที่จำหน่ายผ่านเครื่องจำหน่ายตั๋วอัตโนมัติในสถานีได้ใน{" "}
              <Link href="/th/guides/transport/osaka-metro-pass">
                คู่มือพาส Osaka Metro
              </Link>
              )
            </>
          }
        />

        <EsimCtaTop />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ค่าเข้าชมผู้ใหญ่</p>
                <p className={styles.verdictStatValue}>¥2,700–3,500 ตามวันที่</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาที่ควรเผื่อ</p>
                <p className={styles.verdictStatValue}>90–120 นาที สำหรับการเดินชมหนึ่งรอบตามเส้นทางที่กำหนด</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>การเดินทาง</p>
                <p className={styles.verdictStatValue}>สถานีโอซาก้าโค ทางออก 1 เดิน 5 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>การจอง</p>
                <p className={styles.verdictStatValue}>ตั๋วออนไลน์แบบระบุวันเข้าชม เปิดขายล่วงหน้า 30 วัน</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ตั๋วพิพิธภัณฑ์สัตว์น้ำไคยูคังไม่ได้มีราคาเดียว พิพิธภัณฑ์ใช้ระบบราคาแปรผัน ผู้ใหญ่จึงจ่ายระหว่าง <strong>¥2,700 ถึง ¥3,200</strong> ตามวันที่ (วันพีคที่ขายเฉพาะหน้างาน ¥3,500) เด็กวัยเรียน <strong>¥1,400–1,800</strong> เด็กเล็กอายุ 3 ปีขึ้นไป <strong>¥700–900</strong> และเด็กอายุต่ำกว่า 3 ปีเข้าชมฟรี ให้ซื้อตั๋วออนไลน์ทางการแบบระบุวันและรอบเวลา ซึ่งยืนยันรอบเวลาเข้าชมของคุณและเปิดขายประมาณ <strong>30 วัน</strong>ก่อนวันเข้าชม จุดขายหน้างานขายเฉพาะตั๋ววันนั้น ตั๋วออนไลน์จึงเป็นวิธีที่ไม่ต้องต่อคิวซื้อตั๋วด้วย เผื่อเวลา <strong>90–120 นาที</strong> (ระยะเวลาเดินชมต่อรอบตามที่พิพิธภัณฑ์ระบุ) และวางแผนให้ชมจบในครั้งเดียว เพราะ<strong>ไม่อนุญาตให้กลับเข้าชมหลังออกจากพิพิธภัณฑ์ตั้งแต่ 15 มิถุนายน 2026</strong> เดินจากทางออก 1 ของสถานีโอซาก้าโคบนสาย Chuo 5 นาที และ Osaka Amazing Pass <strong>ใช้ไม่ได้</strong> ทั้งหมดตรวจสอบจาก kaiyukan.com เมื่อ {CHECKED}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูตั๋วไคยูคังใน Klook →
              </KlookLink>
              <KlookLink href={PASS_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                แพ็กเกจรวม Osaka Amazing Pass →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>พิพิธภัณฑ์สัตว์น้ำไคยูคังคืออะไร</h2>
          <p className={styles.bodyText}>
            ไคยูคังคือพิพิธภัณฑ์สัตว์น้ำที่เท็มโปซัน ริมน้ำในเขตมินาโตะของโอซาก้า ออกแบบภายใต้แนวคิดเดียว คือการพาผู้เข้าชมไปสำรวจถิ่นอาศัยของสัตว์รอบมหาสมุทรแปซิฟิก โดยมีตู้จัดแสดงมหาสมุทรแปซิฟิกขนาดใหญ่ที่มีฉลามวาฬเป็นจุดเด่น ผู้ให้บริการระบุว่ามีสัตว์ประมาณ <strong>620 ชนิด 30,000 ตัว</strong> รวมถึงเพนกวินแอนตาร์กติกาที่ผู้เข้าชมส่วนใหญ่มักพูดถึงหลังจากเที่ยวชมเสร็จ
          </p>
          <p className={styles.bodyText}>
            มีสามเรื่องที่ควรคิดก่อนซื้อตั๋ว ราคาตั๋วเปลี่ยนแปลงตามวันเข้าชม แม้จะเข้าชมสถานที่เดียวกัน แต่ราคาก็แตกต่างกันไปในแต่ละวัน คุณต้องเลือกรอบเวลาเข้าชมขณะจอง ซึ่งเป็นวิธีเดียวที่คุณสามารถใช้วางแผนหลีกเลี่ยงช่วงคนเยอะได้ และตั้งแต่มิถุนายน 2026 ออกแล้วกลับเข้ามาไม่ได้ จึงควรวางแผนเที่ยวชมให้เสร็จในครั้งเดียว โดยไม่ออกไปกินอาหารกลางวันระหว่างการเข้าชม เนื้อหาต่อไปนี้จะอธิบายทั้งสามเรื่องพร้อมข้อมูลตัวเลขประกอบ
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋วไคยูคังปี 2026 ราคาเท่าไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ตั๋วไคยูคังผู้ใหญ่ราคา ¥2,700 ถึง ¥3,200 และเด็ก ¥1,400 ถึง ¥1,650 ในวันที่จองได้ ส่วนวันพีคที่ขายเฉพาะหน้างานราคา ¥3,500 / ¥1,800 ไคยูคังระบุว่าค่าเข้าชมเป็นราคาแปรผัน (入館料は変動価格) และราคาของวันที่คุณไปจะแสดงในปฏิทินราคา ประเภทตั๋วแบ่งตามช่วงอายุดังนี้
          </p>
          <Table
            head={["ตั๋ว", "สำหรับ", "ราคา (ทางการ)", "หมายเหตุ"]}
            rows={priceRows.map((r) => [r.ticket, r.who, <span key="p" style={{ whiteSpace: "nowrap" }}>{r.price}</span>, r.what])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {RECHECKED_ISO} — <a href={OFFICIAL.bands} target="_blank" rel="noopener">kaiyukan.com/info/group/</a> (ช่วงราคาและประกาศการจอง) และ <a href={OFFICIAL.calendar} target="_blank" rel="noopener">kaiyukan.com/info/ticket/kaiyukan/</a> (ปฏิทินราคา รวมถึงราคา ¥3,500) ; {CHECKED_ISO} — กฎส่วนลดผู้พิการ และ <a href={OFFICIAL.santaMaria} target="_blank" rel="noopener">suijo-bus.osaka/intro/santamaria/</a> (ชุดตั๋ว)
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            หน้าการจองแบบกลุ่มระบุช่วงราคา ¥2,700–¥3,200 ที่จองได้ไว้เป็นข้อความ ส่วนปฏิทินราคาแสดงราคาของแต่ละวัน รวมถึงวันที่ราคา ¥3,500 ซึ่งขายเฉพาะหน้างาน ราคาอาจเปลี่ยนแปลง โปรดตรวจสอบวันที่ต้องการเข้าชมก่อนซื้อตั๋ว ราคาค่าเข้าชมทั่วญี่ปุ่นพร้อมวันที่ตรวจสอบของแต่ละแห่งดูได้ใน{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" hrefLang="en" style={linkStyle}>
              ตารางราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น (ภาษาอังกฤษ)
            </Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดูตั๋วไคยูคังตามวันที่ของคุณใน Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ราคาใน Klook ก็เปลี่ยนตามวันที่เช่นกัน โปรดตรวจสอบราคาสำหรับวันที่ต้องการเข้าชมและเงื่อนไขการยกเลิกในหน้ารายละเอียดตั๋วก่อนชำระเงิน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วันที่ช่วงฤดูหนาว</span>
          <h2 className={styles.sectionTitle}>ตั๋วไคยูคังเดือนธันวาคม มกราคม และกุมภาพันธ์ราคาเท่าไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ส่วนใหญ่ผู้ใหญ่ ¥2,800 เด็ก ¥1,400 วันธรรมดาที่คนน้อยที่สุด ¥2,700 และวันที่ 29–31 ธันวาคม 2026 กับ 23 กุมภาพันธ์ 2027 ราคา ¥3,500 (ขายเฉพาะหน้างาน) ปิดทำการ 13–14 มกราคม 2027
          </p>
          <Table
            head={["วันที่", "ผู้ใหญ่", "เด็ก", "เวลาเปิด", "วิธีซื้อ"]}
            rows={winterRows.map((r, i) => [
              i === 0 ? <strong key="d">{r.dates}</strong> : r.dates,
              <span key="a" style={{ whiteSpace: "nowrap" }}>{r.adult}</span>,
              <span key="c" style={{ whiteSpace: "nowrap" }}>{r.child}</span>,
              r.hours,
              r.booking,
            ])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {RECHECKED_ISO} — <a href={OFFICIAL.calendar} target="_blank" rel="noopener">kaiyukan.com/info/ticket/kaiyukan/</a> (ปฏิทินราคา) และ <a href={OFFICIAL.hours} target="_blank" rel="noopener">kaiyukan.com/info/hours/</a> (ปฏิทินเวลาเปิด) เดือนมีนาคม 2027 ยังไม่ประกาศ เด็กเล็กอายุ 3 ปีขึ้นไป ¥700 วันราคา ¥3,200 เป็น ¥800 และวันราคา ¥3,500 เป็น ¥900
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดูตั๋วไคยูคังตามวันที่ของคุณใน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>กฎและสิ่งอำนวยความสะดวก</span>
          <h2 className={styles.sectionTitle}>กฎการเข้าชม เวลาเปิด และสิ่งอำนวยความสะดวกของไคยูคังเป็นอย่างไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            การเข้าชมเป็นแบบระบุวันและรอบเวลา ไม่อนุญาตให้กลับเข้าชมหลังออกจากพิพิธภัณฑ์ และช่วงค่ำเปิดให้เข้าชมถึง 20:00 น. โดยเข้าชมรอบสุดท้ายได้เวลา 19:00 น. ข้อมูลทั้งหมดด้านล่างอ้างอิงจากเว็บไซต์ทางการที่ระบุ พร้อมวันที่ตรวจสอบข้อมูล
          </p>
          <Table head={["หัวข้อ", "ข้อมูลทางการ", "แหล่งที่มา", "ตรวจสอบ"]} rows={factRows.map((r) => [r.item, r.value, r.source, CHECKED])} />
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เลือกตั๋ว</span>
          <h2 className={styles.sectionTitle}>ควรซื้อตั๋วไคยูคังแบบไหน</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ตั๋วเข้าชมไคยูคังใน Klook →
            </KlookLink>
            <KlookLink href={LEGO_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              รวม LEGOLAND ที่อยู่ติดกัน →
            </KlookLink>
            <KlookLink href={NIFREL_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              รวม NIFREL ที่ EXPOCITY →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
            LEGOLAND ที่อยู่ติดกันคือ LEGOLAND Discovery Center ซึ่งเป็นสถานที่ท่องเที่ยวในร่ม ไม่ใช่สวนสนุกกลางแจ้ง สวนสนุกเต็มรูปแบบคือ LEGOLAND Japan ที่นาโกย่า ราคา เวลาเปิด และการนั่งรถไฟสาย Aonami จากสถานีนาโกย่าอยู่ใน{" "}
            <Link href="/guides/attractions/legoland-japan-tickets" hrefLang="en" style={linkStyle}>
              คู่มือตั๋ว LEGOLAND Japan (ภาษาอังกฤษ)
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เวลาเปิดทำการและความหนาแน่นของผู้เข้าชม</span>
          <h2 className={styles.sectionTitle}>ควรไปไคยูคังช่วงไหนดีที่สุด</h2>
          <p className={styles.bodyText}>
            <strong>วันธรรมดาที่ราคาอยู่ช่วงต่ำในปฏิทินราคา และเข้าตั้งแต่ช่วงบ่ายแก่ ๆ</strong> หน้าเว็บทางการที่ตรวจสอบเมื่อ {CHECKED} ไม่ได้เผยแพร่ข้อมูลคาดการณ์ความหนาแน่นของผู้เข้าชม แต่เงื่อนไขการจองก็สะท้อนให้เห็นแนวโน้มเดียวกัน ในวันที่ผู้ใหญ่ราคาสูงสุด (¥3,200) ไคยูคังรับจองเฉพาะรอบตั้งแต่ 15:00 น. และโปรแกรมช่วงค่ำคือ <strong>17:00–20:00 น. เข้าชมรอบสุดท้าย 19:00 น.</strong> โดยเวลาเปลี่ยนตามฤดูกาล
          </p>
          <div style={{ margin: "1rem 0" }}>
            <Table head={["ช่วงเวลา", "สิ่งที่หน้าเว็บทางการระบุ", "ความหมายสำหรับคุณ"]} rows={timingRows.map((r) => [r.when, r.official, r.means])} />
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} — <a href={OFFICIAL.calendar} target="_blank" rel="noopener">kaiyukan.com/info/ticket/kaiyukan/</a>, <a href={OFFICIAL.bands} target="_blank" rel="noopener">kaiyukan.com/info/group/</a> (ประกาศการจองและเวลาหนึ่งรอบ 90–120 นาที), <a href={OFFICIAL.ticket} target="_blank" rel="noopener">kaiyukan.com/info/ticket/</a> (การขายที่จุดขายหน้างาน) และ <a href={OFFICIAL.night} target="_blank" rel="noopener">kaiyukan.com/program/night/</a>
          </p>
          <p className={styles.bodyText}>
            เวลาเปิดอยู่ในปฏิทินเดียวกับราคา ประกาศเป็นรายวัน และเว็บไซต์แนะนำให้ตรวจสอบข้อมูลของวันที่ต้องการเข้าชม ปฏิทินเดือนธันวาคม 2026 ถึงกุมภาพันธ์ 2027 แสดง <strong>เปิด 8:30–10:30 น. ปิด 20:00 น. เข้าชมรอบสุดท้าย 1 ชั่วโมงก่อนปิด</strong> (29–31 ธันวาคมถึง 20:30 น.) และปิดทำการเฉพาะ 13–14 มกราคม 2027 (ตรวจสอบเมื่อ {RECHECKED}) ตั้งแต่ 17:00 น. แสงไฟและเสียงเพลงจะเปลี่ยนเป็นโปรแกรมช่วงค่ำ ใช้ตั๋วเข้าชมปกติและชมตู้เดิม ซึ่งตรงกับช่วงบ่ายที่สามารถจองเข้าชมได้ในวันที่มีผู้เข้าชมมากที่สุด
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เวลาที่ใช้</span>
          <h2 className={styles.sectionTitle}>ต้องใช้เวลาที่ไคยูคังนานเท่าไร</h2>
          <p className={styles.bodyText}>
            <strong>90–120 นาที ตามที่พิพิธภัณฑ์ระบุ</strong> หน้าเว็บไซต์สำหรับการจองแบบกลุ่มของไคยูคังระบุระยะเวลานี้สำหรับการเดินชมหนึ่งรอบ (ตรวจสอบเมื่อ {CHECKED}) เส้นทางเข้าชมเริ่มจากชั้นบนสุด แล้วค่อย ๆ เดินลงมาผ่านตู้จัดแสดงต่าง ๆ ในทิศทางเดียว จึงเดินเพียงรอบเดียว ถ้าอยากยืนดูฉลามวาฬหน้าตู้มหาสมุทรแปซิฟิกนาน ๆ หรือแวะ Cafe R.O.F ที่อยู่หลังตู้ร่องลึกญี่ปุ่นและมีบางที่นั่งหันหน้าเข้าตู้ ให้เผื่อเวลาเพิ่ม
          </p>
          <p className={styles.bodyText}>
            ยังเหลือเวลาส่วนใหญ่ของวัน เท็มโปซันอยู่ริมอ่าว วิธีที่ง่ายที่สุดคือเที่ยวสถานที่อื่น ๆ ในย่านริมอ่าวควบคู่กันไป อย่างชิงช้าสวรรค์หรือเรือซานตามาเรีย หรือ Universal Studios Japan ที่อยู่อีกฝั่งของอ่าว{" "}
            <Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={linkStyle}>
              แผนเที่ยวโอซาก้า 2 วัน (ภาษาอังกฤษ)
            </Link>{" "}
            ใส่ไคยูคังไว้ในวันเต็มพร้อมเส้นทาง{" "}
            <Link href="/guides/attractions/osaka-3-day-itinerary" hrefLang="en" style={linkStyle}>
              แผนเที่ยวโอซาก้า 3 วัน (ภาษาอังกฤษ)
            </Link>{" "}
            ใส่ไว้ในช่วงบ่ายริมอ่าว และ{" "}
            <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>
              แผนเที่ยวโอซาก้าและเกียวโต 3 วัน (ภาษาอังกฤษ)
            </Link>{" "}
            แนะนำเป็นตัวเลือกในวันที่ 3 สำหรับวันที่ฝนตกหรือวันที่เน้นกิจกรรมสำหรับเด็ก
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การกลับเข้าชมซ้ำ</span>
          <h2 className={styles.sectionTitle}>ออกจากไคยูคังแล้วกลับเข้าไปอีกครั้งได้ไหม</h2>
          <p className={styles.bodyText}>
            <strong>ไม่ได้</strong> ไคยูคังไม่อนุญาตให้กลับเข้าชมหลังออกจากพิพิธภัณฑ์ตั้งแต่ <strong>15 มิถุนายน 2026</strong> โดยประกาศเมื่อ 21 พฤษภาคม 2026 ว่าเป็นหนึ่งในมาตรการคุมจำนวนผู้เข้าชมในแต่ละรอบเวลาให้คงที่ เพื่อให้ทุกคนสามารถเดินชมได้ตามความสะดวกของตนเอง (kaiyukan.com/about/news/20564.html ตรวจสอบเมื่อ {CHECKED})
          </p>
          <p className={styles.bodyText}>
            กินข้าวก่อนเข้าหรือหลังออก ร้านเครื่องดื่ม SEA SAW อยู่ในบริเวณก่อนถึงประตูตรวจตั๋ว Tempozan Marketplace อยู่ติดกัน และล็อกเกอร์ใน Kaiyukan Hall กับข้างร้านของที่ระลึกสามารถใช้บริการได้โดยไม่ต้องซื้อตั๋วเข้าชมพิพิธภัณฑ์ จึงฝากกระเป๋าก่อนเข้าได้สะดวก
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ไปกับเด็ก</span>
          <h2 className={styles.sectionTitle}>พาทารกและเด็กเล็กไปไคยูคังสะดวกไหม</h2>
          <p className={styles.bodyText}>
            <strong>สะดวก ตามรายการสิ่งอำนวยความสะดวกทางการ</strong> อายุ 2 ปีหรือต่ำกว่าเข้าฟรี และในอาคารมี<strong>ห้องดูแลทารก</strong>พร้อมเตียงเปลี่ยนผ้าอ้อมและเครื่องกดน้ำร้อนสำหรับชงนม รวมถึง<strong>ห้องให้นม</strong> สามารถขอยืมวีลแชร์ได้ที่เคาน์เตอร์ประชาสัมพันธ์ ทั้งหมดตรวจสอบจาก kaiyukan.com เมื่อ {CHECKED} หน้าเว็บทางการที่ตรวจสอบไม่ได้ระบุกฎเรื่องรถเข็นเด็ก หากการใช้รถเข็นเด็กมีผลต่อแผนการเที่ยว ควรสอบถามเจ้าหน้าที่บริเวณทางเข้า
          </p>
          <p className={styles.bodyText}>
            ครอบครัวที่พาเด็กเล็กมาด้วยสามารถวางแผนเที่ยวได้เช่นเดียวกับนักท่องเที่ยวทั่วไป แต่ต้องเตรียมตัวให้รอบคอบกว่า จองรอบเวลาไว้เพื่อไม่ให้เด็กเล็กต้องยืนต่อคิวซื้อตั๋ววันนั้น และเพราะไม่สามารถกลับเข้ามาได้หลังออกจากพิพิธภัณฑ์ ควรจัดเวลานอนกลางวันและเวลารับประทานอาหารของเด็กไว้ก่อนหรือหลังการเข้าชม ไม่ใช่ระหว่างการเข้าชม หากทริปนี้เน้นกิจกรรมสำหรับเด็ก{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              คู่มือย่านที่พักในโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            เปรียบเทียบย่านที่พักต่าง ๆ รวมถึงยูนิเวอร์แซลซิตี้ ซึ่งนั่งเรือ Captain Line ไปพิพิธภัณฑ์ได้ในเวลาสั้น ๆ
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>ต้องจองตั๋วพิพิธภัณฑ์สัตว์น้ำโอซาก้าล่วงหน้าไหม</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>ไม่บังคับ แต่แนะนำให้จอง</strong> จุดขายหน้างานขายเฉพาะตั๋ววันนั้นและเตือนว่าอาจไม่ได้รอบเวลาที่ต้องการ ส่วนตั๋วออนไลน์ทางการแบบระบุวันและรอบเวลาเปิดขายล่วงหน้าประมาณ 30 วัน (kaiyukan.com/info/ticket/ ตรวจสอบเมื่อ {CHECKED}) วิธีจองทีละขั้นตอนมีดังนี้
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋วไคยูคังใน Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="จองกิจกรรมสำหรับวันเดียวกันได้ในที่เดียว"
          heading="วันเที่ยวไคยูคังควรจองอะไรอีกบ้าง"
          intro="แม้จะใช้เวลาในพิพิธภัณฑ์สองถึงสามชั่วโมง ก็ยังมีเวลาเหลือสำหรับเที่ยวที่อื่นในวันเดียวกัน และพาสที่ใช้เข้าไคยูคังไม่ได้ก็ยังคุ้มค่าในอีกวันหนึ่ง รายการเหล่านี้จองได้ในบัญชี Klook เดียวกับตั๋ว"
          items={sameDayPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ชุดตั๋วรวม</span>
          <h2 className={styles.sectionTitle}>เที่ยวอะไรคู่กับไคยูคังได้บ้างในบริเวณใกล้เคียง</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>การล่องอ่าวด้วยเรือซานตามาเรียเป็นกิจกรรมที่เที่ยวควบคู่กับไคยูคังได้ง่ายที่สุด</strong> ขึ้นเรือที่ท่าข้างพิพิธภัณฑ์และใช้เวลาประมาณ 45 นาที พิพิธภัณฑ์จำหน่ายแพ็กเกจตั๋วทางการที่รวมกิจกรรมและสถานที่ท่องเที่ยวสามรายการ คือเรือซานตามาเรีย เรือ Captain Line และ LEGOLAND ส่วน Osaka Amazing Pass ใช้กับชิงช้าสวรรค์ เรือซานตามาเรีย และ Captain Line ได้ แต่ไม่สามารถใช้เข้าชมไคยูคังได้
          </p>
          <Table
            head={["สถานที่", "เวลา", "ราคา (ทางการ)", "Amazing Pass", "ควรรู้"]}
            rows={nearbyRows.map((r) => [r.what, r.time, r.price, r.pass, r.note])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} — <a href={OFFICIAL.santaMaria} target="_blank" rel="noopener">suijo-bus.osaka/intro/santamaria/</a> (ราคาเรือ ระยะเวลา ท่าเรือ), <a href={OFFICIAL.amazingPass} target="_blank" rel="noopener">osaka-amazing-pass.com/en/service_free.html</a> (เวลาเปิด วันหยุด ราคาตามรายการ และการใช้พาส), <a href={OFFICIAL.captainLine} target="_blank" rel="noopener">kaiyukan.com/thv/captline/</a> และ <a href={OFFICIAL.harbor} target="_blank" rel="noopener">kaiyukan.com/thv/general/</a> (เวลาข้ามฟาก ความสูงของชิงช้าสวรรค์)
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SANTA_MARIA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เรือซานตามาเรียใน Klook →
            </KlookLink>
            <KlookLink href={LEGO_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ไคยูคัง + LEGOLAND ใน Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            สังเกตสิ่งที่<strong>ไม่อยู่</strong>ในรายการชุดตั๋วของพิพิธภัณฑ์ <strong>ชิงช้าสวรรค์ยักษ์เท็มโปซัน</strong> สูง 112.5 เมตรจากพื้น และเป็นหนึ่งในชิงช้าสวรรค์ที่ใหญ่ที่สุดในโลก อยู่ใน Harbor Village เดียวกับพิพิธภัณฑ์ แต่ดำเนินการโดยผู้ให้บริการคนละราย จึงไม่มีชุดตั๋วทางการแบบพิพิธภัณฑ์ + ชิงช้าสวรรค์ ให้ซื้อตั๋วชิงช้าสวรรค์ในวันนั้น ถ้าทริปของคุณมี Universal Studios Japan แพ็กเกจตั๋วรวม <strong>Captain Line</strong> เป็นตัวเลือกที่ควรพิจารณา เพราะนั่งเรือ 10 นาทีจาก Universal City Port ถึงหน้าประตูพิพิธภัณฑ์ ทำให้สามารถเที่ยวทั้งสองสถานที่ที่อยู่คนละฝั่งของอ่าวได้ภายในช่วงบ่ายเดียว สิ่งที่ต้องจองสำหรับสวนสนุกอยู่ใน{" "}
            <Link href="/th/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              บัตร USJ มีกี่แบบ และ Express Pass ราคาเท่าไหร่
            </Link>{" "}
            และข้อมูลเปรียบเทียบที่พักในย่านยูนิเวอร์แซลซิตี้ ซึ่งสามารถนั่งเรือข้ามไปยังพิพิธภัณฑ์ได้ อยู่ใน{" "}
            <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={linkStyle}>
              คู่มือโรงแรมใกล้ USJ (ภาษาอังกฤษ)
            </Link>{" "}
            ชุดตั๋วและความสูง 112.5 ม. ของชิงช้าสวรรค์ตรวจสอบจาก kaiyukan.com เมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>เดินทางไปไคยูคังอย่างไร</h2>
          <p className={styles.bodyText}>
            นั่ง Osaka Metro <strong>สาย Chuo ไปสถานีโอซาก้าโค</strong> ซึ่งพิพิธภัณฑ์เรียกว่า 大阪港駅（海遊館前） แปลว่า “สถานีโอซาก้าโค หน้าไคยูคัง” แล้ว<strong>ออกทางออก 1 เดินประมาณ 5 นาที</strong> แทบทุกคนใช้เส้นทางนี้ และสาย Chuo วิ่งผ่านใจกลางเมือง จึงสามารถนั่งรถไฟจากสถานีฮนมาจิมาได้โดยไม่ต้องเปลี่ยนสาย หากเดินทางจากสถานีอื่น ๆ ในใจกลางเมือง ส่วนใหญ่จะต้องเปลี่ยนขบวนเพียงครั้งเดียว{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              คู่มือการเดินทางในโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            อธิบายว่าสาย Chuo เชื่อมกับเครือข่ายอย่างไร และ{" "}
            <Link href="/th/guides/transport/osaka-metro-pass" style={linkStyle}>
              คู่มือพาส Osaka Metro
            </Link>{" "}
            คำนวณว่าสำหรับแผนเที่ยวลักษณะนี้ ตั๋ว 1 วันคุ้มกว่าการจ่ายค่าโดยสารด้วยบัตร IC หรือไม่
          </p>
          <p className={styles.bodyText}>
            หน้าการเดินทางของผู้ให้บริการยังระบุอีกสามวิธี คือเรือ <strong>Captain Line</strong> จาก Universal City Port ซึ่งเทียบท่า Kaiyukan Nishi Hatoba ตรงหน้าทางเข้า รถเมล์ Osaka City Bus ป้าย Tempozan Harbor Village หรือรถเมล์ Nankai Bus ป้าย Kaiyukan (Tempozan) ซึ่งอยู่ห่างจากทางเข้าเพียงไม่กี่ก้าว และรถยนต์ โดยมีที่จอดรถรองรับได้ประมาณ 1,000 คัน ทั้งหมดตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เรื่องพาส</span>
          <h2 className={styles.sectionTitle}>ใช้ Osaka Amazing Pass เข้าไคยูคังได้ไหม</h2>
          <p className={styles.bodyText}>
            <strong>ไม่ได้</strong> ไคยูคังไม่อยู่ในรายชื่อสถานที่ที่สามารถใช้พาสเข้าชมได้ (osaka-amazing-pass.com ตรวจสอบเมื่อ {CHECKED}) และเป็นสถานที่ท่องเที่ยวที่มีค่าเข้าชมแพงที่สุดในบรรดาสถานที่ที่ใช้พาสไม่ได้ พาส (1 วัน ¥3,500 / 2 วัน ¥5,000) รวมการนั่ง Osaka Metro และรถเมล์ในเมืองแบบไม่จำกัดเที่ยว กับการเข้าชมฟรีประมาณ 40 แห่ง เช่น ปราสาทโอซาก้า จุดชมวิว Umeda Sky Building และเรือล่องแม่น้ำ (รวมถึง{" "}
            <Link href="/th/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              เรือล่องโดทงโบริ
            </Link>{" "}
            ที่ราคา ¥2,000 ถ้าไม่มีพาส) และที่อยู่ติดพิพิธภัณฑ์ คือชิงช้าสวรรค์ยักษ์เท็มโปซัน เรือซานตามาเรียรอบกลางวัน และ Captain Line ส่วน Universal Studios Japan ก็ไม่อยู่ในรายการเช่นกัน รายชื่อสถานที่ทั้งหมดและการคำนวณจุดคุ้มทุนอยู่ใน{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              คู่มือ Osaka Amazing Pass (ภาษาอังกฤษ)
            </Link>
          </p>
          <p className={styles.bodyText}>
            ประเด็นนี้จึงเกี่ยวข้องกับการวางแผนเที่ยวมากกว่าเรื่องค่าใช้จ่าย วันเที่ยวในเมืองที่เข้าสถานที่ในพาสสามถึงสี่แห่งคือวันที่พาสคุ้มค่า แต่วันที่ใช้ไปกับไคยูคังไม่ใช่ การซื้อพาสเพิ่มอีกวันสำหรับวันนี้จึงไม่คุ้มค่า แผนที่ใช้ได้ผลคือใช้พาสหนึ่งวันสำหรับเที่ยวในเมือง ส่วนอีกวันให้เที่ยวสถานที่ท่องเที่ยวหลักโดยไม่ใช้พาส ซึ่ง{" "}
            <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>
              คู่มือสิ่งที่น่าทำในโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            จัดไว้สำหรับทริป 2–3 วัน หากยังต้องการชำระค่าพาสและตั๋วเข้าชมพร้อมกัน Klook มีขาย Amazing Pass ที่รวมตั๋วไคยูคัง ซึ่งเป็นแพ็กเกจเดียวที่รวมทั้งสองรายการไว้ด้วยกัน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={PASS_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Amazing Pass + ไคยูคังใน Klook →
            </KlookLink>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เฉพาะพิพิธภัณฑ์ →
            </KlookLink>
          </div>
        </section>

        <div data-placement="kaiyukan-highrate-faq">
          <KlookTripPrep
            label="ทริปเดียวกัน"
            heading="จองสถานที่อื่นในโอซาก้าสำหรับทริปเดียวกันได้ที่ไหนบ้าง"
            intro="ไคยูคังใช้เวลาสองถึงสามชั่วโมง ยังเหลือเวลาไปปราสาทหรือจุดชมวิวอุเมดะในเย็นวันนั้นหรือวันถัดไป ทั้งสองแห่งใช้ Osaka Amazing Pass ได้ รายการต่อไปนี้จึงเหมาะสำหรับผู้ที่ไม่ได้ซื้อพาส"
            items={highRateItems}
            adPlacement="kaiyukan-highrate-faq"
          />
        </div>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            พิพิธภัณฑ์สัตว์น้ำในเครือไคยูคัง{" "}
            <Link href="/guides/attractions/nifrel-osaka-tickets" hrefLang="en" style={linkStyle}>
              NIFREL (ภาษาอังกฤษ)
            </Link>{" "}
            อยู่ที่ EXPOCITY ในเมืองซุอิตะ ผู้ใหญ่ ¥2,400 ปิด 19–20 มกราคม 2027
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            บนเกาะชิโกกุ{" "}
            <Link href="/guides/attractions/shikoku-aquarium-tickets" hrefLang="en" style={linkStyle}>
              Shikoku Aquarium (ภาษาอังกฤษ)
            </Link>{" "}
            ในจังหวัดคางาวะ ผู้ใหญ่ ¥2,600 นักเรียนประถมและมัธยมต้น ¥1,400
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ติดกันใน Tempozan Marketplace{" "}
            <Link href="/guides/attractions/legoland-discovery-center-osaka-tickets" hrefLang="en" style={linkStyle}>
              LEGOLAND Discovery Center Osaka (ภาษาอังกฤษ)
            </Link>{" "}
            ราคาออนไลน์ ¥2,900–3,300 สำหรับอายุ 3 ปีขึ้นไป
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="คำถามที่พบบ่อยเกี่ยวกับตั๋วไคยูคัง" />

        <KlookTourPicks
          heading="ช่วงเวลาที่เหลือของวันในโอซาก้า"
          intro="การเที่ยวชมไคยูคังใช้เวลาสองถึงสามชั่วโมง ยังเหลืออีกครึ่งวัน และเท็มโปซันอยู่ไกลจากย่านที่คนส่วนใหญ่อยากไปในโอซาก้า ทัวร์เหล่านี้จะพาไปเที่ยวย่านปราสาทโอซาก้า โดทงโบริ และชินเซไก ราคาใน Klook เปลี่ยนตามวันที่ โปรดเปิดหน้าสินค้าเพื่อดูราคาปัจจุบันและจุดนัดพบ"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/okinawa-churaumi-aquarium-tickets", title: "ตั๋วพิพิธภัณฑ์สัตว์น้ำชูราอุมิ โอกินาว่า 2026: ราคา เวลาเปิด การเดินทาง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/osaka-castle-tickets", title: "ตั๋วปราสาทโอซาก้า 2026: ราคา เวลาเปิด" },
            { href: "/th/guides/attractions/umeda-sky-building-tickets", title: "ตั๋ว Umeda Sky Building 2026: ราคา เวลาเปิด และเวลาพระอาทิตย์ตก" },
            { href: "/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass 2026: ¥3,500 คุ้มไหม พร้อมแผน 1 วัน (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/usj-tickets-express-pass", title: "บัตร USJ และ Express Pass USJ (2026): ควรซื้อแบบไหน" },
            { href: "/guides/attractions/things-to-do-osaka", title: "สิ่งที่น่าทำในโอซาก้า (2026): ที่ไหนพาสคุ้ม ที่ไหนไม่คุ้ม (ภาษาอังกฤษ)" },
            { href: "/guides/transport/osaka-transportation", title: "การเดินทางในโอซาก้า (2026): รถไฟใต้ดิน รถไฟ และบัตร IC (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/osaka-metro-pass", title: "Enjoy Eco Card 2026: ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ¥820 คุ้มไหม" },
            { href: "/guides/attractions/japan-attraction-ticket-prices", title: "ราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น 2026: ราคาทางการและกฎการจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions", title: "สิ่งที่น่าทำในญี่ปุ่นเพิ่มเติม (ภาษาอังกฤษ) →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เลือกรอบเวลา ไม่ใช่แค่วัน</h2>
            <p className={styles.ctaBannerDesc}>
              ราคาตั๋วแตกต่างกันตามวันเข้าชม และความหนาแน่นของผู้เข้าชมก็เปลี่ยนไปตามช่วงเวลา รอบเวลาเข้าชมจึงเป็นเรื่องที่ควรตัดสินใจให้ดี จองล่วงหน้าเพื่อใช้หน้าชำระเงินภาษาไทย สามารถชำระเงินด้วยบัตรที่ออกในต่างประเทศได้ และสแกนโค้ดเพื่อเข้าชมได้โดยไม่ต้องต่อคิวซื้อตั๋วหน้างาน ก่อนชำระเงิน โปรดตรวจสอบกำหนดเวลายกเลิกการจองสำหรับวันที่เลือกเข้าชม
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋วไคยูคังใน Klook →
              </KlookLink>
              <KlookLink href={PASS_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                แพ็กเกจรวม Osaka Amazing Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
