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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  jrHarukaUrl,
  osakaAmazingPass,
  osakaCastleNishinomaruWalkingTour,
  osakaCastleSameDayCards,
  osakaCastleTicket,
  osakaCastleTripPrep,
  osakaCastleUmedaTonboriDayTour,
  osakaSkyVistaHalfDayBusTour,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-castle-tickets) section by section as of
// 2026-11-26 (task-jtk-20261126-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's (osakacastle.net, osaka-info.jp,
// osaka-amazing-pass.com, read 23 Oct 2026; price row re-read 23 Nov 2026); nothing is added.
// Title term: ปราสาทโอซาก้า — the name Thai guides (trvlogue th, haveagood-holiday th) use, with
// ตั๋ว / ค่าเข้า. The pass keeps its English name, Osaka Amazing Pass, as on the other Thai pages.
//
// Re-aligned to the English page on 2026-12-03 (task-jtk-20261203-03): answer-first hero,
// "Pay before you go" cards (pass, castle walk, food tour, Osaka Metro pass, eSIM), the December
// glance table, question H2s, the booking section, the Yagura closure (2026 special openings ended
// 29 Nov) and the Gozabune's 28 Dec – 3 Jan closure. Same figures and sources as the English page.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/osaka-castle-tickets";
// jtk-20261220-C01 (20 Dec 2026): GSC 28 days landed on "ค่าเข้าปราสาทโอซาก้า", "ปราสาทโอซาก้า ค่าเข้า",
// "ปราสาทโอซาก้า ปิดกี่โมง" / "เปิดกี่โมง" (0 clicks; Google showed the breadcrumb-style name instead of the title),
// so title, H1, breadcrumb and JSON-LD now share one word order led by ค่าเข้าปราสาทโอซาก้า. osakacastle.net/guide/
// re-read by node fetch on 20 Dec 2026: 9:00–18:00, entry until 17:30, closed 28 Dec – 1 Jan, adult ¥1,200,
// university / high school ¥600, junior high and under free. First title change for this page.
const TITLE = "ค่าเข้าปราสาทโอซาก้า 2026: ¥1,200 เปิด-ปิดกี่โมง";
const H1 = "ค่าเข้าปราสาทโอซาก้า 2026: ¥1,200 เปิด-ปิดกี่โมง (9:00–18:00 น.) และ Osaka Amazing Pass";
const DESC =
  "ค่าเข้าปราสาทโอซาก้า 2026 ผู้ใหญ่ ¥1,200 นักศึกษา ¥600 เปิด 9:00 ปิด 18:00 น. เข้าได้ถึง 17:30 น. ปิด 28 ธ.ค.–1 ม.ค.";
const RECHECKED_CASTLE = dateLabel("2026-12-20", "th");

const LAST_CHECKED_ISO = "2026-12-03";
const CHECKED_ISO = "2026-12-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.osakacastle.net/guide/";
// The pass price is owned by lib/attraction-prices.ts, shared with the English page.
const PASS_1_DAY = priceLabel(PRICES.osakaAmazingPass.adult, LOCALE);

const TICKET_URL = klookFor(osakaCastleTicket.url, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);
const WALK_URL = klookFor(osakaCastleNishinomaruWalkingTour.url, LOCALE);
const DAY_TOUR_URL = klookFor(osakaCastleUmedaTonboriDayTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    tier: "ผู้ใหญ่",
    price: "¥1,200",
    what: "เข้าชมหอคอยหลักทั้ง 8 ชั้น และพิพิธภัณฑ์กำแพงหินโทโยโทมิ (Toyotomi Stone Wall Museum) ได้ในวันเดียวกัน",
  },
  {
    tier: "นักศึกษามหาวิทยาลัยและนักเรียนมัธยมปลาย",
    price: "¥600",
    what: "ต้องแสดงบัตรนักศึกษาที่ช่องขายตั๋ว นักศึกษาต่างชาติต้องแสดงบัตร ISIC ถ้าไม่มีบัตรจะคิดราคาผู้ใหญ่",
  },
  {
    tier: "นักเรียนระดับมัธยมต้นหรือต่ำกว่า",
    price: "ฟรี",
    what: "ต้องแสดงเอกสารยืนยันอายุ เช่น บัตรนักเรียน บัตรประกันสุขภาพ หรือพาสปอร์ต",
  },
  {
    tier: "ราคาสำหรับหมู่คณะตั้งแต่ 15 คนขึ้นไปที่เสียค่าเข้าชม",
    price: "¥1,080 / ¥540",
    what: "ราคาผู้ใหญ่และราคานักศึกษาตามลำดับ ผู้ที่อยู่ในเกณฑ์เข้าชมฟรียังคงเข้าชมได้ฟรี",
  },
  {
    tier: "ผู้ถือ Osaka Amazing Pass",
    price: "ฟรี",
    what: "เข้าชมได้ 1 ครั้งต่อวันที่ใช้บัตรพาส ไม่จำกัดช่วงเวลาในการใช้บัตรพาสเข้าชม",
  },
];

const parkRows = [
  {
    place: "Osaka Castle Museum (หอคอยหลัก)",
    fee: "ผู้ใหญ่ ¥1,200",
    hours: "9:00 – 18:00 น. (เข้าได้ถึง 17:30 น.)",
    pass: "เข้าฟรีด้วยพาส",
    note: "ตั๋วรวมพิพิธภัณฑ์กำแพงหินโทโยโทมิ ปิด 28 ธันวาคม – 1 มกราคม",
  },
  {
    place: "สวนนิชิโนมารุ (Nishinomaru Garden)",
    fee: "¥300 (ช่วงซากุระ ¥350)",
    hours: "มี.ค.–ต.ค. 9:00 – 17:00 น. / พ.ย.–ก.พ. 9:00 – 16:30 น. (เข้าได้ถึง 30 นาทีก่อนปิด)",
    pass: "เข้าฟรีด้วยพาส",
    note: "สวนสนามหญ้าที่มองเห็นหอคอยหลักในมุมสวยเหมือนภาพโปสการ์ด มีต้นซากุระราว 300 ต้น ปิดทุกวันจันทร์และช่วงปีใหม่",
  },
  {
    place: "เรือ Gozabune (Osaka-jo Gozabune)",
    fee: "ผู้ใหญ่ (16 ปีขึ้นไป) ¥1,800 วัยเรียน ¥900 อายุ 65 ปีขึ้นไป ¥1,200 เด็กก่อนวัยเรียนฟรี",
    hours: "10:00 – 16:30 น. (รอบสุดท้าย) ปิด 28 ธันวาคม – 3 มกราคม",
    pass: "ใช้บัตรพาสขึ้นเรือได้ฟรี แต่ต้องแลกบัตรโดยสารเมื่อไปถึง",
    note: "ล่องรอบคูเมืองชั้นในประมาณ 20 นาที เด็กอายุระดับมัธยมต้นหรือน้อยกว่าขึ้นเรือคนเดียวไม่ได้",
  },
  {
    place: "หอป้อมยางุระ (Osaka Castle Yagura)",
    fee: "¥900 สำหรับนักเรียนระดับมัธยมปลายขึ้นไป (รวมค่าเข้าสวนนิชิโนมารุ)",
    hours: "10:00 – 16:30 น. (เข้าได้ถึง 16:00 น.) เปิดเฉพาะวันที่มีการเปิดพิเศษ รอบปี 2026 สิ้นสุดเมื่อ 29 พฤศจิกายน",
    pass: "เข้าฟรีด้วยพาส",
    note: "หอป้อมที่ได้รับการขึ้นทะเบียนเป็นทรัพย์สินทางวัฒนธรรมที่สำคัญของญี่ปุ่น เป็นส่วนหนึ่งของแนวป้องกันปราสาท ไม่ใช่ตัวหอคอยหลัก ไม่เปิดในเดือนธันวาคม",
  },
  {
    place: "KAIYODO Figure Museum ใน MIRAIZA OSAKA-JO",
    fee: "ผู้ใหญ่ ¥1,000 / เด็ก ¥500",
    hours: "9:30 – 17:30 น. (เข้าได้ถึง 17:00 น.)",
    pass: "เข้าฟรีด้วยพาส",
    note: "อยู่ในอาคารกองบัญชาการทหารเดิมที่เชิงหอคอยหลัก ตัวอาคาร MIRAIZA เดินเข้าไปได้ฟรี",
  },
];

/** The one-line answers at the top of the page, December 2026 — the English page's glanceRows. */
const glanceRows = [
  {
    what: "คำตอบ: หอคอยหลัก",
    price: "ผู้ใหญ่ ¥1,200 · นักศึกษา ¥600 · ต่ำกว่ามัธยมปลายฟรี",
    hours: "9:00–18:00 น. เข้าได้ถึง 17:30 น. เดือนธันวาคมเปิดทุกวันถึงวันที่ 27 ปิด 28 ธ.ค. – 1 ม.ค.",
    crowds: "คนน้อยที่สุดตอนเปิด 9:00 น. วันที่คนมากอาจปิดคิวซื้อบัตรก่อน 17:30 น.",
    book: "ไม่จำเป็น ไม่มีการจองและไม่มีรอบเวลา บัตรออนไลน์เป็นทางเลือก",
  },
  {
    what: "สวนนิชิโนมารุ",
    price: "¥300 (หน้าเว็บไซต์ท่องเที่ยวของเมืองระบุ ¥200)",
    hours: "พ.ย.–ก.พ. 9:00–16:30 น. เข้าได้ถึง 16:00 น. ปิดวันจันทร์และช่วงปีใหม่",
    crowds: "ช่วงที่คนมากที่สุดคือฤดูซากุระ ไม่ใช่ฤดูหนาว",
    book: "ไม่จำเป็น จ่ายที่ทางเข้า",
  },
  {
    what: "เรือ Gozabune",
    price: "ผู้ใหญ่ (16 ปีขึ้นไป) ¥1,800",
    hours: "10:00–16:30 น. (รอบสุดท้าย) ปิด 28 ธ.ค. – 3 ม.ค.",
    crowds: "ที่นั่งมีจำกัด ขึ้นเรือได้เฉพาะเวลาที่พิมพ์บนใบขึ้นเรือ",
    book: "จองล่วงหน้าไม่ได้ ซื้อหรือแลกบัตรที่ซุ้มตั้งแต่ช่วงเช้า",
  },
  {
    what: "KAIYODO Figure Museum (MIRAIZA)",
    price: "ผู้ใหญ่ ¥1,000 · เด็ก ¥500",
    hours: "9:30–17:30 น. เข้าได้ถึง 17:00 น.",
    crowds: "อยู่ในร่ม เหมาะสำหรับวันฝนตก",
    book: "ไม่จำเป็น",
  },
  {
    what: "หอป้อมยางุระ",
    price: "¥900 สำหรับนักเรียนระดับมัธยมปลายขึ้นไป",
    hours: "เปิดเฉพาะวันที่มีการเปิดพิเศษ รอบปี 2026 สิ้นสุดเมื่อ 29 พฤศจิกายน",
    crowds: "—",
    book: "ไม่เปิดในเดือนธันวาคม",
  },
];

const accessRows = [
  {
    station: "JR สถานีโอซากะโจโคเอ็น (Osakajokoen) สาย Osaka Loop Line",
    walk: "ประมาณ 15–20 นาที",
    note: "สถานีที่นักท่องเที่ยวส่วนใหญ่ใช้ เดินเข้าทางฝั่ง Osaka-jo Hall ผ่านร้านคาเฟ่ที่เรียงรายอยู่ภายในสวน",
  },
  {
    station: "JR / Osaka Metro สถานีโมริโนะมิยะ (Morinomiya)",
    walk: "ประมาณ 15–20 นาที",
    note: "Metro ทางออก 1 และ 3-B ทางเข้าฝั่งใต้ เงียบกว่าทางจากโอซากะโจโคเอ็น",
  },
  {
    station: "Osaka Metro สถานีทานิมาจิ 4-โจเมะ (Tanimachi 4-chome)",
    walk: "ประมาณ 15–20 นาที",
    note: "สาย Tanimachi ทางออก 1-B สาย Chuo ทางออก 9 ทางเข้าฝั่งตะวันตกผ่านประตูโอเทมง (Otemon) ซึ่งเป็นประตูทางเข้าเก่าแก่ของปราสาท",
  },
  {
    station: "Osaka Metro / Keihan สถานีเท็มมะบาชิ (Temmabashi)",
    walk: "ประมาณ 15–20 นาที",
    note: "Metro สาย Tanimachi ทางออก 3 ทางเข้าฝั่งเหนือ ใกล้ท่าขึ้นเรือ Gozabune ที่สุด",
  },
  {
    station: "Osaka Metro สถานีโอซาก้าบิสซิเนสพาร์ก (Osaka Business Park)",
    walk: "ประมาณ 15–20 นาที",
    note: "สาย Nagahori Tsurumi-ryokuchi ทางออก 1 สะดวกสำหรับผู้ที่พักในย่าน OBP",
  },
];

const whoFor = [
  {
    title: "ไปตอน 9:00 น. ถ้า…",
    desc: `คุณอยากเข้าหอคอยหลักโดยไม่ต้องต่อคิว หอคอยหลักเปิด 9:00 น. และเว็บไซต์ของพิพิธภัณฑ์แจ้งว่าเมื่อคนมาก อาจจำกัดการเข้าก่อนเวลาปิดรับ 17:30 น. ชั่วโมงแรกหลังเปิดจึงเป็นช่วงเดียวที่ไม่ถูกจำกัด และยังเหลือช่วงบ่ายทั้งหมดสำหรับสวนและเรือ ตรวจสอบเมื่อ ${CHECKED}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "ไปช่วงบ่าย ถ้า…",
    desc: "คุณสนใจสวนมากกว่าพิพิธภัณฑ์ บริเวณสวนเข้าชมได้ฟรีและยังเดินเล่นได้หลังหอคอยหลักปิดเวลา 18:00 น. หลังมืดจะมีไฟส่องหอคอยหลัก และทางเดินจากประตูโอเทมงในช่วงแสงยามเย็นเป็นมุมถ่ายภาพที่ดีที่สุดของที่นี่ แต่ควรตรวจสอบเวลาปิดของสถานที่อื่นภายในบริเวณปราสาทที่ปิดเร็วกว่าหอคอยหลัก เรือ Gozabune รอบสุดท้าย 16:30 น. และหอป้อมยางุระปิด 16:30 น. เช่นกัน",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 18a5 5 0 0 0-10 0" />
        <line x1="12" y1="2" x2="12" y2="9" />
        <line x1="2" y1="22" x2="22" y2="22" />
      </svg>
    ),
  },
  {
    title: "ซื้อพาส ถ้า…",
    desc: `คุณจะเข้ามากกว่าหอคอยหลัก สถานที่ท่องเที่ยวที่มีค่าเข้าชม 5 แห่งในสวนปราสาทโอซาก้ารวมกันเป็น ¥5,200 สำหรับผู้ใหญ่ 1 คน และทั้ง 5 แห่งเข้าฟรีด้วย Osaka Amazing Pass ราคา ${PASS_1_DAY} ต่อวัน ซึ่งรวมรถไฟใต้ดินด้วย หอคอยหลัก เรือ และ KAIYODO Figure Museum (¥4,000) ก็เกินราคาพาสแล้ว รายชื่อสถานที่ตรวจสอบเมื่อ ${CHECKED} ราคาพาสตรวจสอบเมื่อ 3 ธันวาคม 2026`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16v5a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" />
        <path d="M12 6v12" strokeDasharray="2 3" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "นับจำนวนสถานที่ที่มีค่าเข้าชมก่อนเลือกซื้อบัตร",
    desc: `ค่าเข้าชมหอคอยหลักอยู่ที่ ¥1,200 และนักท่องเที่ยวส่วนใหญ่มักดูเฉพาะค่าเข้าชมส่วนนี้ แต่ภายในบริเวณปราสาทเดียวกันยังมีสถานที่ท่องเที่ยวที่มีค่าเข้าชมอีก 4 แห่ง คือ สวนนิชิโนมารุ เรือ Gozabune หอป้อมยางุระ และ KAIYODO Figure Museum ใน MIRAIZA รวมทั้งหมด ¥5,200 สำหรับผู้ใหญ่ 1 คน การเลือกบัตรขึ้นอยู่กับว่าคุณจะเข้าชม 2 แห่งหรือครบทั้ง 5 แห่ง ไม่ใช่ดูเฉพาะค่าเข้าชมหอคอยหลัก ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ถ้าเข้า 3 แห่งขึ้นไป พาสคุ้มกว่า",
    desc: `ทั้ง 5 แห่งเข้าฟรีด้วย Osaka Amazing Pass ราคา ${PASS_1_DAY} สำหรับ 1 วัน (ราคาทางการ ตรวจสอบเมื่อ 3 ธันวาคม 2026) หอคอยหลักกับเรือรวม ¥3,000 และหอคอยหลัก สวน กับเรือรวม ¥3,300 ทั้งสองแบบต่ำกว่าราคาพาสเล็กน้อย จึงคุ้มเมื่อนับค่ารถไฟใต้ดินของวันนั้นด้วย หอคอยหลัก เรือ และ KAIYODO Figure Museum รวม ¥4,000 ซึ่งสูงกว่าราคาบัตรพาส แม้จะเที่ยวเฉพาะภายในบริเวณปราสาท`,
  },
  {
    title: "ถ้าเข้าแค่หอคอยหลัก ซื้อบัตรเข้าชมเฉพาะหอคอยหลักล่วงหน้า",
    desc: "หอคอยหลักไม่รับจองการเข้าชมและไม่มีรอบเวลา จึงไม่มีอะไรบังคับ ช่องขายตั๋วขายบัตรในวันนั้น การซื้อล่วงหน้าคือการจ่ายเงินก่อน ไม่ใช่การจอง พิพิธภัณฑ์มีลิงก์ไปยังเว็บไซต์ขายบัตรของตัวเองจาก osakacastle.net และ Klook เป็นช่องทางภาษาไทยสำหรับตั๋วเข้าชมเดียวกันโดยจ่ายด้วยบัตรต่างประเทศ ควรซื้อล่วงหน้าในวันหยุดสุดสัปดาห์ช่วงฤดูใบไม้ผลิ ซึ่งเป็นช่วงที่เจ้าหน้าที่อาจปิดคิวซื้อบัตรก่อน 17:30 น. ตรวจสอบเงื่อนไขการยกเลิกในหน้าการจองของคุณก่อนจ่ายเงิน",
  },
  {
    title: "ซื้อตั๋วเรือ Gozabune หน้างานในวันที่ต้องการขึ้นเรือ",
    desc: "การล่องเรือเป็นกิจกรรมเดียวที่ไม่สามารถจองล่วงหน้าได้ ตั๋วขายที่ซุ้มด้านเหนือของหอคอยหลัก ทางตะวันตกของสะพานโกคุราคุบาชิ (Gokurakubashi) และผู้ถือบัตรพาสสามารถแลกบัตรโดยสารเรือแบบระบุรอบเวลาได้ที่เคาน์เตอร์เดียวกัน ที่นั่งมีจำกัดและขึ้นเรือได้เฉพาะรอบเวลาที่ระบุบนบัตรโดยสาร จึงควรแลกตั้งแต่ช่วงเช้า ไม่ใช่ตอน 16:00 น.",
  },
  {
    title: "เผื่อเวลา 1 ชั่วโมงสำหรับหอคอยหลัก และอีก 1 ชั่วโมงสำหรับเดินชมกำแพงปราสาท",
    desc: `เว็บไซต์ท่องเที่ยวทางการของโอซาก้าระบุว่าการชมพิพิธภัณฑ์ใช้เวลาประมาณ 60 นาที ซึ่งเป็นระยะเวลาที่เหมาะสำหรับชมนิทรรศการทั้ง 8 ชั้น โดยมีลิฟต์ขึ้นถึงชั้น 5 และเดินบันไดต่อไปจนถึงชั้นบนสุด บริเวณสวนรอบ ๆ ใช้อีก 1–2 ชั่วโมง คูเมือง ทางเข้าโอเทมง และกำแพงหินสมัยโทโยโทมิเป็นจุดที่เข้าชมได้ฟรีและคุ้มค่ากับเวลาที่ใช้มากที่สุด เวลาโดยประมาณตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ค่าเข้าปราสาทโอซาก้าเท่าไหร่?",
    a: `ตั๋วผู้ใหญ่เข้าหอคอยหลัก (Osaka Castle Museum) ราคา ¥1,200 นักศึกษามหาวิทยาลัยและนักเรียนมัธยมปลายจ่าย ¥600 โดยแสดงบัตรนักศึกษา และนักเรียนระดับมัธยมต้นหรือต่ำกว่าเข้าฟรีโดยแสดงเอกสารยืนยันอายุ หมู่คณะที่มีผู้เสียค่าเข้าชมตั้งแต่ 15 คนขึ้นไป เสียค่าเข้าชม ¥1,080 และ ¥540 ตามลำดับ ตั๋วรวมพิพิธภัณฑ์กำแพงหินโทโยโทมิในวันเดียวกัน นักศึกษาต่างชาติต้องแสดงบัตร ISIC ถ้าไม่มีบัตรจะคิดราคาผู้ใหญ่ ข้อมูลทั้งหมดจาก osakacastle.net และเว็บไซต์ท่องเที่ยวทางการของโอซาก้า ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ปราสาทโอซาก้าเปิดกี่โมง ปิดกี่โมง?",
    a: `หอคอยหลักเปิด 9:00 น. ปิด 18:00 น. จำหน่ายบัตรและเปิดให้เข้าชมได้ถึง 17:30 น. คือ 30 นาทีก่อนปิด ปิดตั้งแต่ 28 ธันวาคม ถึง 1 มกราคม เว็บไซต์ของพิพิธภัณฑ์ระบุข้อควรทราบสำหรับวันที่มีผู้เข้าชมจำนวนมาก คืออาจจำกัดการเข้าก่อน 17:30 น. เมื่อผู้เข้าชมมีจำนวนมาก หากมาถึงเวลา 17:00 น. ในช่วงฤดูชมซากุระ ก็อาจเข้าชมไม่ได้ บริเวณสวนไม่มีประตูกั้นทางเข้าและไม่มีเวลาปิด ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ควรใช้เวลาที่ปราสาทโอซาก้านานเท่าไหร่?",
    a: `เว็บไซต์ท่องเที่ยวทางการของโอซาก้าระบุว่าพิพิธภัณฑ์ใช้เวลาประมาณ 60 นาที ซึ่งสอดคล้องกับระยะเวลาที่ใช้เข้าชมจริง คือนิทรรศการ 8 ชั้น มีลิฟต์ขึ้นตรงถึงชั้น 5 จากนั้นเดินบันไดขึ้นไปจุดชมวิวชั้น 8 และเดินบันไดลงทั้งหมด เส้นทางเดินชมเป็นแบบทางเดียว ให้เผื่ออีกอย่างน้อย 1 ชั่วโมงสำหรับบริเวณสวน คูเมืองชั้นนอกและชั้นใน ทางเข้าประตูโอเทมง และกำแพงหินสมัยโทโยโทมิเข้าชมฟรี และเป็นส่วนที่ทำให้ที่นี่คุ้มค่าที่จะมา ถ้าจะเข้าสวนและขึ้นเรือด้วย ควรวางแผนเที่ยวปราสาทแบบครึ่งวัน ไม่ใช่เพียงแวะชมช่วงสั้น ๆ`,
  },
  {
    q: "ในสวนปราสาทโอซาก้ามีอะไรที่ต้องเสียเงินอีก?",
    a: `มีอีก 4 แห่งนอกจากหอคอยหลัก และนี่คือเหตุผลที่การเที่ยวปราสาทอาจใช้เงิน ¥5,200 แทน ¥1,200 สวนนิชิโนมารุ ¥300 (ช่วงซากุระ ¥350) เปิด 9:00–17:00 น. ตั้งแต่มีนาคมถึงตุลาคม และ 9:00–16:30 น. ตั้งแต่พฤศจิกายนถึงกุมภาพันธ์ ปิดวันจันทร์ เรือ Gozabune ผู้ใหญ่อายุ 16 ปีขึ้นไป ¥1,800 วัยเรียน ¥900 อายุ 65 ปีขึ้นไป ¥1,200 และเด็กก่อนวัยเรียนฟรี ให้บริการ 10:00 ถึง 16:30 น. ปิด 28 ธันวาคม ถึง 3 มกราคม หอป้อมยางุระ ¥900 สำหรับนักเรียนระดับมัธยมปลายขึ้นไป เปิด 10:00–16:30 น. เข้าได้ถึง 16:00 น. แต่เปิดเฉพาะวันที่มีการเปิดพิเศษ รอบปี 2026 สิ้นสุดเมื่อ 29 พฤศจิกายน จึงปิดในเดือนธันวาคม KAIYODO Figure Museum ใน MIRAIZA OSAKA-JO ผู้ใหญ่ ¥1,000 เด็ก ¥500 เปิด 9:30–17:30 น. ส่วนอื่นทั้งหมดในสวน ทั้งคูเมือง ประตู กำแพงหิน และตัวอาคาร MIRAIZA เข้าฟรี ราคาตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ปราสาทโอซาก้ารวมอยู่ใน Osaka Amazing Pass ไหม?",
    a: `รวมอยู่ หอคอยหลักเป็นสถานที่ลำดับที่ 18 ของพาส เข้าฟรี 1 ครั้งต่อวันที่ใช้พาส และสถานที่ท่องเที่ยวที่มีค่าเข้าชมอีก 4 แห่งในสวนก็ฟรีด้วย รายชื่อของผู้ให้บริการพาสมี Osaka Castle Museum สวนนิชิโนมารุ หอป้อมยางุระ KAIYODO Figure Museum ใน MIRAIZA และเรือ Gozabune รวมค่าเข้าชมเมื่อซื้อบัตรแยกหน้างาน ¥5,200 สำหรับผู้ใหญ่ 1 คน เทียบกับพาส 1 วันราคา ${PASS_1_DAY} ต่างจาก Umeda Sky Building ที่พาสใช้ได้เฉพาะก่อน 15:00 น. สถานที่ในปราสาทไม่จำกัดช่วงเวลาการใช้บัตรพาส แต่เรือ Gozabune ต้องนำพาสไปแลกใบขึ้นเรือที่ระบุเวลาที่เคาน์เตอร์ของเรือ รายชื่อสถานที่ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ซื้อ Osaka Amazing Pass เพื่อเที่ยวเฉพาะปราสาทโอซาก้าคุ้มไหม?",
    a: `คุ้มเฉพาะเมื่อเข้าสถานที่ท่องเที่ยวที่มีค่าเข้าชม 3 แห่ง หรือ 2 แห่งพร้อมนั่งรถไฟใต้ดินทั้งวัน พาสราคา ${PASS_1_DAY} (ราคาทางการ ตรวจสอบเมื่อ 3 ธันวาคม 2026) หอคอยหลัก (¥1,200) กับเรือ Gozabune (¥1,800) รวม ¥3,000 และเพิ่มสวนเป็น ¥3,300 ทั้งสองแบบยังต่ำกว่าราคาพาสจนกว่าจะรวมค่าโดยสาร Osaka Metro ที่ใช้บัตรพาสได้ด้วย หอคอยหลัก เรือ และ KAIYODO Figure Museum (¥1,000) รวม ¥4,000 ซึ่งเกินราคาพาส ถ้าเข้าแค่หอคอยหลัก พาสไม่คุ้มค่า คู่มือ Osaka Amazing Pass ของเรา (ภาษาอังกฤษ) คำนวณแบบเดียวกันสำหรับทั้งเมือง`,
  },
  {
    q: "ไปปราสาทโอซาก้าอย่างไร?",
    a: `เดินทางมายังปราสาทได้จาก 5 สถานี และทุกสถานีเดินประมาณ 15 ถึง 20 นาที สวนกว้างและหอคอยหลักอยู่ตรงกลาง จึงไม่มีทางที่สั้นกว่านี้ JR สถานีโอซากะโจโคเอ็น สาย Osaka Loop Line เป็นสถานีที่คนส่วนใหญ่ใช้ สถานีโมริโนะมิยะ (ทั้ง JR และ Osaka Metro) ใช้เข้าปราสาททางฝั่งใต้ Osaka Metro สถานีทานิมาจิ 4-โจเมะ (สาย Tanimachi ทางออก 1-B สาย Chuo ทางออก 9) พาเข้าทางประตูโอเทมง ซึ่งเป็นประตูทางเข้าเก่าแก่ของปราสาท สถานีเท็มมะบาชิของ Metro และ Keihan เป็นทางเข้าฝั่งเหนือ ใกล้เรือ Gozabune และสถานีโอซาก้าบิสซิเนสพาร์กเหมาะกับผู้ที่พักในย่าน OBP รถบัสประจำทางในเมืองจอดที่ป้าย Osakajo Otemae และ Babacho และเรือโดยสารในแม่น้ำจอดที่ท่า Osakajo-ko ข้อมูลสถานีและทางออกอ้างอิงจากเว็บไซต์ osakacastle.net ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ปราสาทโอซาก้าคนน้อยช่วงไหน?",
    a: `ช่วงเช้า และนอกช่วงสองสัปดาห์แรกของเดือนเมษายน หอคอยหลักเปิด 9:00 น. และเว็บไซต์ของพิพิธภัณฑ์ระบุว่าอาจจำกัดการเข้าก่อนเวลาปิดรับ 17:30 น. เมื่อคนมาก ซึ่งแสดงว่าช่วงกลางวันมีผู้เข้าชมหนาแน่น ช่วงไฮซีซันฤดูใบไม้ผลิมีกำหนดชัดเจน จะเลือกหลีกเลี่ยงช่วงนี้หรือตั้งใจไปให้ตรงช่วงนี้ก็ได้ ในปี 2026 สวนนิชิโนมารุเปิดชมซากุระยามค่ำตั้งแต่ 20 มีนาคม ถึง 12 เมษายน ขยายเวลาถึง 21:00 น. เข้าได้ถึง 20:30 น. และตั๋วราคา ¥350 เป็นสองสัปดาห์ที่สวยที่สุดของที่นี่ และคนมากที่สุดอย่างชัดเจน เช้าวันธรรมดานอกช่วงนี้จะต่างกันมาก`,
  },
  {
    q: "ต้องจองตั๋วปราสาทโอซาก้าล่วงหน้าไหม?",
    a: "ไม่ต้อง เว็บไซต์ของพิพิธภัณฑ์ระบุว่าไม่รับจองการเข้าชม ไม่มีรอบเวลา และช่องขายตั๋วที่หอคอยหลักขายบัตรสำหรับวันนั้นจนถึง 17:30 น. แต่ในวันที่คนมากเจ้าหน้าที่อาจปิดคิวซื้อบัตรเร็วกว่านั้น การซื้อล่วงหน้ามีไว้เพื่อความสะดวก พิพิธภัณฑ์มีลิงก์ไปยังเว็บไซต์ขายบัตรของตัวเอง และ Klook เป็นช่องทางภาษาไทยสำหรับตั๋วเข้าชมเดียวกัน จ่ายด้วยบัตรต่างประเทศและได้โค้ดสำหรับสแกน สองอย่างที่ไม่ควรรอจนบ่ายคือเรือ Gozabune ซึ่งที่นั่งมีจำกัดและต้องใช้ใบขึ้นเรือที่ระบุเวลา และทัวร์พร้อมไกด์ ซึ่งมีจำนวนผู้เข้าร่วมขั้นต่ำและเวลาเริ่มทัวร์ที่กำหนดไว้",
  },
  {
    q: "ปราสาทโอซาก้าเหมาะกับการพาเด็กไปไหม?",
    a: "หากพิจารณาจากค่าเข้าชม ถือว่าเหมาะ นักเรียนระดับมัธยมต้นหรือต่ำกว่าเข้าฟรีโดยแสดงเอกสารยืนยันอายุ ทำให้หอคอยหลักเป็นหนึ่งในสถานที่ท่องเที่ยวหลักที่ถูกที่สุดในเมืองสำหรับครอบครัว สิ่งที่ต้องคำนึงถึงคือระยะทางเดินและบันได ทุกสถานีเดินไปหอคอยหลัก 15 ถึง 20 นาที พิพิธภัณฑ์มี 8 ชั้นและลิฟต์ที่มีผู้ใช้หนาแน่น และทางเดินกลางแจ้งแทบไม่มีร่มเงาในช่วงกลางฤดูร้อน ส่วนสวนเป็นหนึ่งในไม่กี่ที่ในใจกลางโอซาก้าที่เด็กวิ่งเล่นได้ การล่องเรือ Gozabune เป็นกิจกรรมเสริมที่เด็ก ๆ มักจดจำได้ดี แต่เด็กอายุระดับมัธยมต้นหรือน้อยกว่าขึ้นเรือโดยไม่มีผู้ใหญ่ไม่ได้",
  },
  {
    q: "ไปปราสาทโอซาก้าวันที่ฝนตกดีไหม?",
    a: "ได้บางส่วน โดยแบ่งส่วนในร่มและกลางแจ้งได้ชัดเจน หอคอยหลักเป็นพิพิธภัณฑ์ในร่ม 8 ชั้น บัตรเข้าชมราคา ¥1,200 จึงใช้ได้โดยไม่ต้องกังวลเรื่องสภาพอากาศ และ KAIYODO Figure Museum ใน MIRAIZA ก็อยู่ในร่มเช่นกัน ส่วนกิจกรรมอื่นจะได้รับผลกระทบจากฝน เรือ Gozabune ล่องในคูเมืองกลางแจ้ง สวนนิชิโนมารุเป็นสนามหญ้า หอป้อมยางุระต้องเดินผ่านพื้นที่โล่ง และทางเดิน 15 ถึง 20 นาทีจากทุกสถานีไม่มีหลังคา วันที่ฝนตกให้ซื้อแค่หอคอยหลัก แล้วค่อยไปล่องเรือและเที่ยวสวนในวันอื่น",
  },
];

// The cards under the main CTA, localised one for one; the trip-prep block below drops the
// URLs these cards already carry, as on the English page.
const sameDayCards = [
  withKlookLocale(osakaCastleSameDayCards[0], LOCALE, {
    kind: "พาส",
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "หอคอยหลัก สวนนิชิโนมารุ เรือ Gozabune หอป้อมยางุระ และ KAIYODO Figure Museum ใช้บัตรพาสเข้าชมได้ทุกแห่ง รวมถึงใช้เดินทางระหว่างสถานที่ต่าง ๆ ด้วยรถไฟใต้ดิน แต่ใช้กับพิพิธภัณฑ์สัตว์น้ำ Kaiyukan ไม่ได้",
  }),
  withKlookLocale(osakaCastleSameDayCards[1], LOCALE, {
    kind: "ทัวร์",
    label: "ทัวร์เดินชมปราสาทโอซาก้าและสวนนิชิโนมารุแบบครึ่งวัน",
    ctaLabel: "ดูทัวร์เดินชมปราสาท →",
    why: "ทัวร์แบบกลุ่มครึ่งวันในบริเวณปราสาทและสวนนิชิโนมารุ สวนสนามหญ้าบริเวณเชิงหอคอยหลักที่ต้องซื้อบัตรเข้าชมแยกต่างหาก",
  }),
  withKlookLocale(osakaCastleSameDayCards[2], LOCALE, {
    kind: "ทัวร์อาหาร",
    label: "ทัวร์อาหารกลางวันที่โดทงโบริ",
    ctaLabel: "ดูทัวร์อาหาร →",
    why: "หน้ารายละเอียดทัวร์ระบุเวลา 11:00 ถึง 14:00 น. ที่โดทงโบริ เข้าหอคอยหลักตอน 9:00 น. แล้วไปกินมื้อกลางวันระหว่างเดินชมได้",
  }),
  withKlookLocale(osakaCastleSameDayCards[3], LOCALE, {
    kind: "พาสรถไฟใต้ดิน",
    label: "Osaka Metro บัตร 1 วัน / 2 วัน",
    ctaLabel: "ดูพาส Osaka Metro →",
    why: "สำหรับวันเที่ยวปราสาทที่ไม่ได้ใช้ Amazing Pass สถานีทานิมาจิ 4-โจเมะ โมริโนะมิยะ เท็มมะบาชิ และโอซาก้าบิสซิเนสพาร์กเป็นสถานีของ Osaka Metro ทั้งหมด และไปโดทงโบริต่อได้ในการนั่งอีกเที่ยวเดียว",
  }),
  withKlookLocale(osakaCastleSameDayCards[4], LOCALE, {
    kind: "eSIM",
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM ของ Klook →",
    why: "คุณสามารถดูโค้ดบัตรเข้าชม ข้อมูลทางออกสถานี และแผนที่จุดขายตั๋วเรือผ่านมือถือได้ทั้งหมด ภายในสวนที่ต้องใช้เวลาเดินจากฝั่งหนึ่งไปอีกฝั่งประมาณ 15–20 นาที",
  }),
];

const sameDayUrls = new Set(osakaCastleSameDayCards.map((c) => c.url));
const tripPrepCopy: Record<string, { label: string; ctaLabel: string; why: string }> = {
  [osakaCastleTripPrep[0].url]: {
    label: "โรงแรมย่านอุเมดะ / สถานีโอซาก้า",
    ctaLabel: "ดูโรงแรมใกล้สถานีโอซาก้าบน Klook →",
    why: "อุเมดะเป็นศูนย์กลางการเดินทางทางฝั่งเหนือของรถไฟใต้ดินสายมิโดสึจิและเชื่อมกับสถานีโอซาก้า ปราสาท จุดชมวิวอุเมดะ และรถไฟสำหรับเดินทางไปเมืองอื่นจึงนั่งรถไปไม่ไกลจากที่พัก",
  },
  [osakaCastleTripPrep[1].url]: {
    label: "โรงแรมย่านนัมบะ",
    ctaLabel: "ดูโรงแรมนัมบะบน Klook →",
    why: "อีกครึ่งหนึ่งของวันเดียวกันทางใต้ เดินจากนัมบะไปโดทงโบริและตลาดคุโรมงได้ และรถไฟสาย Nankai ไปสนามบินคันไซออกจากที่นี่",
  },
  [osakaCastleTripPrep[2].url]: {
    label: "ล่องเรือชมย่านโดทงโบริ โอซาก้า",
    ctaLabel: "ดูล่องเรือโดทงโบริ →",
    why: "ล่องเรือเป็นเวลา 20 นาทีจากท่าเรือทาซาเอมงบาชิผ่านป้าย Glico เหมาะสำหรับช่วงเย็นหลังเที่ยวปราสาท",
  },
  [osakaCastleTripPrep[3].url]: {
    label: "ทัวร์ชมเมืองยามค่ำคืนด้วยรถบัสสองชั้นแบบเปิดประทุน “Nani Wonder” โอซาก้า",
    ctaLabel: "ดูทัวร์รถบัสยามค่ำ →",
    why: "รถบัสเปิดประทุนยามค่ำออกจากสถานีขนส่งรถบัสที่สถานีโอซาก้า วิ่งตามถนนมิโดสึจิไปชินเซไก เหมาะสำหรับเที่ยวต่อหลังหอคอยหลักปิด",
  },
  [osakaCastleTripPrep[4].url]: {
    label: "Osaka Amazing Pass (1 วัน / 2 วัน)",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "พาสใช้เข้าหอคอยหลักได้ในบรรดาสถานที่ในเมือง พร้อมรถไฟใต้ดินระหว่างจุด จึงควรเทียบราคากับบัตรเข้าชมแยกก่อนซื้ออย่างใดอย่างหนึ่ง",
  },
};
const tripPrepItems = osakaCastleTripPrep
  .filter((item) => !sameDayUrls.has(item.url))
  .map((item) => withKlookLocale(item, LOCALE, tripPrepCopy[item.url]));

const tourPicks = [
  withKlookLocale(osakaCastleNishinomaruWalkingTour, LOCALE, {
    title: "ทัวร์เดินชมปราสาทโอซาก้าและสวนนิชิโนมารุแบบครึ่งวัน",
    desc: "ทัวร์แบบกลุ่มครึ่งวันในบริเวณปราสาทและสวนนิชิโนมารุ สวนสนามหญ้าที่มีค่าเข้าชมและมองเห็นหอคอยหลักในมุมสวยเหมือนภาพโปสการ์ด และมีต้นซากุระราว 300 ต้น",
  }),
  withKlookLocale(osakaCastleUmedaTonboriDayTour, LOCALE, {
    title: "ทัวร์ 1 วัน ปราสาทโอซาก้า Umeda Sky Building และล่องเรือโทนโบริ",
    desc: "ทัวร์พร้อมไกด์ที่พาไปปราสาท จุดชมวิวอุเมดะ และล่องเรือโดทงโบริในวันเดียว โดยมีไกด์ดูแลเส้นทางการเที่ยวชม",
  }),
  withKlookLocale(osakaSkyVistaHalfDayBusTour, LOCALE, {
    title: "ทัวร์รถบัส 2 ชั้น Osaka Sky Vista ครึ่งวัน",
    desc: "ทัวร์แบบกลุ่มครึ่งวันบนรถบัสสองชั้นแบบเปิดประทุน ผ่านปราสาทโอซาก้า โดทงโบริ และซึเท็นคาคุ",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ค่าเข้าปราสาทโอซาก้า 2026" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.86rem" }}>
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

export default function ThOsakaCastleTicketsPage({ updated }: { updated: PageUpdated }) {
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
            ค่าเข้าชมหอคอยหลักปราสาทโอซาก้าคือ <strong>¥1,200</strong> สำหรับผู้ใหญ่ (นักศึกษามหาวิทยาลัยและนักเรียนมัธยมปลาย ¥600 มัธยมต้นหรือต่ำกว่าฟรี) เปิด <strong>9:00 ถึง 18:00 น. เข้าได้ถึง 17:30 น.</strong> ในเดือนธันวาคม 2026 เปิดทุกวันถึงวันที่ 27 แล้วปิด <strong>28 ธันวาคม – 1 มกราคม</strong> ไม่มีการจองและไม่มีรอบเวลา ซื้อบัตรที่ช่องขายตั๋วหรือซื้อบัตรออนไลน์ล่วงหน้าได้ คิวเดียวที่ต้องระวังคือคิวซื้อบัตร ซึ่งเจ้าหน้าที่อาจปิดก่อน 17:30 น. ในวันที่คนมาก
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาทางการพร้อมวันที่ตรวจสอบ", "ราคาครบทั้ง 5 สถานที่ในสวน"].map((t) => (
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
                <p className={styles.verdictStatLabel}>หอคอยหลัก</p>
                <p className={styles.verdictStatValue}>ผู้ใหญ่ ¥1,200 นักศึกษา ¥600</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาเปิด</p>
                <p className={styles.verdictStatValue}>9:00–18:00 น. เข้าได้ถึง 17:30 น.</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาที่ควรเผื่อ</p>
                <p className={styles.verdictStatValue}>ใช้เวลาชมภายในอาคารประมาณ 60 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>การเดินทาง</p>
                <p className={styles.verdictStatValue}>เดิน 15–20 นาทีจากทุกสถานี</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ค่าเข้าปราสาทโอซาก้า (หอคอยหลัก) คือ <strong>¥1,200</strong> สำหรับผู้ใหญ่ เปิด <strong>9:00 น. ปิด 18:00 น.</strong> (เข้าได้ถึง 17:30 น.) ตรวจสอบราคาและเวลาเปิด-ปิดอีกครั้งเมื่อ {RECHECKED_CASTLE} ราคา <strong>¥600</strong> สำหรับนักศึกษามหาวิทยาลัยหรือนักเรียนมัธยมปลายที่แสดงบัตรนักเรียนหรือบัตรนักศึกษา และ <strong>ฟรี</strong> สำหรับนักเรียนระดับมัธยมต้นหรือต่ำกว่า ตั๋วใบเดียวรวมพิพิธภัณฑ์กำแพงหินโทโยโทมิด้วย หอคอยหลักเปิด <strong>9:00 ถึง 18:00 น. เข้าชมได้ถึง 17:30 น.</strong> ปิด 28 ธันวาคม ถึง 1 มกราคม และเว็บไซต์ท่องเที่ยวทางการของโอซาก้าระบุเวลาชม <strong>ประมาณ 60 นาที</strong> ทุกสถานีอยู่ห่างโดย <strong>เดิน 15 ถึง 20 นาที</strong> ค่าใช้จ่ายที่หลายคนมักไม่ได้เผื่อไว้คือ ในสวนยังมีสถานที่ท่องเที่ยวที่มีค่าเข้าชมอีก 4 แห่ง ได้แก่ สวนนิชิโนมารุ เรือ Gozabune หอป้อมยางุระ และ KAIYODO Figure Museum <strong>ค่าเข้าชมทั้ง 5 แห่งรวมกันอยู่ที่ ¥5,200 เมื่อซื้อบัตรหน้างาน หรือเข้าฟรีด้วย Osaka Amazing Pass ราคา {PASS_1_DAY}</strong> ในเดือนธันวาคมหอป้อมยางุระปิด (การเปิดพิเศษปี 2026 สิ้นสุดเมื่อ 29 พฤศจิกายน) 4 แห่งที่เปิดอยู่จึงรวมเป็น ¥4,300 ตรวจสอบทั้งหมดเมื่อ {CHECKED}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูตั๋วปราสาทโอซาก้าบน Klook →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                Osaka Amazing Pass →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards
          heading="จ่ายก่อนออกเดินทาง: พาส ทัวร์เดินชมหรือทัวร์อาหาร รถไฟใต้ดิน และอินเทอร์เน็ต"
          cards={sameDayCards}
          footnote={
            <>
              Osaka Amazing Pass ใช้เข้าหอคอยหลักได้ (สถานที่ลำดับที่ 18 บน osaka-amazing-pass.com ตรวจสอบเมื่อ 3 ธันวาคม 2026) แต่ใช้กับพิพิธภัณฑ์สัตว์น้ำ Kaiyukan ไม่ได้ ดู{" "}
              <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets" hrefLang="en">
                คู่มือตั๋ว Kaiyukan (ภาษาอังกฤษ)
              </Link>{" "}
              หากเดินทางมาถึงสนามบินคันไซและต้องการไปเกียวโต ชินโอซาก้า หรือเทนโนจิ แทนนัมบะ{" "}
              <KlookLink href={klookFor(jrHarukaUrl, LOCALE)} target="_blank" rel={KLOOK_REL}>
                ตั๋ว JR Haruka บน Klook →
              </KlookLink>
            </>
          }
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>สรุป · ธันวาคม 2026</span>
          <h2 className={styles.sectionTitle}>ราคา เวลาเปิด ความหนาแน่น และการจองปราสาทโอซาก้าในตารางเดียว</h2>
          <Table
            head={["", "ราคา", "เวลาเปิด (ธันวาคม)", "ความหนาแน่น", "ต้องจองล่วงหน้าไหม?"]}
            rows={glanceRows.map((r, i) =>
              i === 0
                ? [<strong key="w">{r.what}</strong>, <strong key="p">{r.price}</strong>, <strong key="h">{r.hours}</strong>, <strong key="c">{r.crowds}</strong>, <strong key="b">{r.book}</strong>]
                : [r.what, r.price, r.hours, r.crowds, r.book],
            )}
          />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: 2026-12-03 —{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">osakacastle.net/guide/</a>{" "}
            (ค่าเข้าหอคอยหลัก เวลาเปิด วันปิด และ “ไม่รับจองการเข้าชม”),{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com</a>{" "}
            (ค่าเข้า เวลาเปิด และวันปิดของสวน เรือ Gozabune หอป้อม และ KAIYODO) และเว็บไซต์ท่องเที่ยวทางการของโอซาก้าสำหรับ{" "}
            <a href="https://osaka-info.jp/spot/osaka-castle-nishinomaru-garden/" target="_blank" rel="noopener noreferrer">สวนนิชิโนมารุ</a>{" "}
            และ{" "}
            <a href="https://osaka-info.jp/spot/golden-wasen-osaka-castle-gozabune/" target="_blank" rel="noopener noreferrer">เรือ Gozabune</a>{" "}
            ค่าเข้าสวนเป็น ¥300 ในรายชื่อของผู้ให้บริการพาส แต่เป็น ¥200 ในหน้าของเมือง ควรตรวจสอบที่ทางเข้า ทุกแห่งในตารางนี้เข้าฟรีด้วย Osaka Amazing Pass
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>ตั๋วปราสาทโอซาก้าเข้าชมอะไรได้บ้าง?</h2>
          <p className={styles.bodyText}>
            บัตรราคา ¥1,200 ใช้เข้าชมอาคารหลักได้เพียงแห่งเดียว คือ <strong>Osaka Castle Museum</strong> ซึ่งเป็นหอคอยหลักที่สร้างขึ้นใหม่ มีนิทรรศการ 8 ชั้นเกี่ยวกับโทโยโทมิ ฮิเดโยชิ และเหตุการณ์ล้อมปราสาทที่นำไปสู่การล่มสลายของตระกูลโทโยโทมิ มีลิฟต์ขึ้นถึงชั้น 5 และบันไดขึ้นไปจุดชมวิวชั้น 8 รวมถึง <strong>พิพิธภัณฑ์กำแพงหินโทโยโทมิ</strong> ในวันเดียวกัน บัตรเข้าชมหลักใช้ได้เพียงเท่านี้
          </p>
          <p className={styles.bodyText}>
            ส่วนอื่นของปราสาทโอซาก้าเข้าฟรีหรือมีราคาแยก และหน้านี้มีไว้เพื่ออธิบายความต่างนี้ คูเมือง ประตู ทางเข้าโอเทมง และอาคาร MIRAIZA ที่อยู่บริเวณเชิงหอคอยหลักสามารถเข้าได้ฟรี สวน เรือในคูเมืองชั้นใน ป้อม และพิพิธภัณฑ์ฟิกเกอร์มีค่าเข้าชม ปิดเร็วกว่าหอคอยหลัก และมีจุดต่อคิวแยกกัน ถ้าเข้าทั้ง 5 แห่งจะเป็น <strong>¥5,200</strong> สำหรับผู้ใหญ่ 1 คนในเขตกำแพงเดียว บริเวณปราสาทจึงเป็นจุดที่แสดงให้เห็นความคุ้มค่าของ Osaka Amazing Pass ได้ชัดเจนที่สุดในโอซาก้า ราคาตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ค่าเข้าปราสาทโอซาก้าเท่าไหร่?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ค่าเข้าชมกำหนดตามประเภทผู้เข้าชม ราคาไม่เปลี่ยนแปลงตามวันเข้าชม ไม่มีส่วนลดเมื่อจองล่วงหน้า บัตรที่ซื้อจากช่องจำหน่ายบัตรและบัตรที่ซื้อออนไลน์มีราคาเท่ากัน เว็บไซต์ของพิพิธภัณฑ์ระบุว่าราคาปัจจุบันมีผลตั้งแต่ 1 เมษายน 2025
          </p>
          <Table head={["ผู้เข้าชม", "ค่าเข้า", "หมายเหตุ"]} rows={priceRows.map((r) => [r.tier, r.price, r.what])} />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED_ISO} —{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">osakacastle.net/guide/</a>{" "}
            (¥1,200 / ¥600 / ฟรี, 9:00–18:00 น., เข้าได้ถึง 17:30 น.) ราคานักศึกษาและราคากลุ่มจาก osakacastle.net และเว็บไซต์ท่องเที่ยวทางการของโอซาก้า ตรวจสอบเมื่อ {CHECKED} ราคาอาจเปลี่ยนแปลง ตรวจสอบก่อนซื้อ ค่าเข้าสถานที่อื่นทั่วญี่ปุ่นพร้อมวันที่ตรวจสอบดูได้ที่{" "}
            <Link href="/th/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              ตารางราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เวลาเปิด</span>
          <h2 className={styles.sectionTitle}>ปราสาทโอซาก้าเปิดกี่โมง ปิดกี่โมง?</h2>
          <p className={styles.bodyText}>
            หอคอยหลักเปิด <strong>9:00 ถึง 18:00 น. จำหน่ายบัตรและเปิดให้เข้าชมได้ถึง 17:30 น.</strong> คือ 30 นาทีก่อนปิด ปิดตั้งแต่ <strong>28 ธันวาคม ถึง 1 มกราคม</strong> และเปิดทุกวันที่เหลือของปี
          </p>
          <p className={styles.bodyText}>
            เว็บไซต์ของพิพิธภัณฑ์มีข้อควรทราบเกี่ยวกับการเข้าชม คือขอสงวนสิทธิ์ <strong>จำกัดการเข้าก่อน 17:30 น. เมื่อผู้เข้าชมมีจำนวนมาก</strong> ในทางปฏิบัติ การเดินทางมาถึงในช่วงบ่ายแก่ ๆ ของฤดูชมซากุระจึงอาจเข้าไม่ได้ และเป็นข้อมูลจากผู้ดูแลสถานที่ที่บ่งบอกชัดเจนที่สุดว่าช่วงใดมีผู้เข้าชมหนาแน่น สวนนอกหอคอยหลักไม่มีประตูกั้นทางเข้าและไม่มีเวลาปิด จึงเดินชมกำแพงปราสาทและหอคอยหลักที่เปิดไฟส่องสว่างได้หลังพิพิธภัณฑ์ปิดไปนานแล้ว เวลาเปิดตรวจสอบเมื่อ {CHECKED}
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

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจองตั๋วปราสาทโอซาก้าล่วงหน้าไหม?</h2>
          <p className={styles.bodyText}>
            <strong>ไม่ต้อง</strong> เว็บไซต์ของพิพิธภัณฑ์ระบุว่าไม่รับจองการเข้าชม ไม่มีรอบเวลา และช่องขายตั๋วขายบัตรสำหรับวันนั้นจนถึง 17:30 น. ข้อจำกัดเดียวคือคิวซื้อบัตร ในวันที่คนมากเจ้าหน้าที่อาจปิดคิวก่อน 17:30 น. การมาถึงหลัง 17:00 น. ในฤดูซากุระจึงมีความเสี่ยง ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            แต่การจ่ายล่วงหน้ายังมีประโยชน์ใน 2 กรณี ถ้าจะเข้าแค่หอคอยหลัก บัตรออนไลน์ (พิพิธภัณฑ์มีลิงก์ไปยังเว็บไซต์ขายบัตรของตัวเองจาก osakacastle.net และ Klook ขายบัตรเข้าชมเดียวกันโดยจ่ายด้วยบัตรต่างประเทศได้) ทำให้ไม่ต้องจ่ายเงินที่ช่องขายตั๋ว ถ้าจะเข้าสถานที่ที่มีค่าเข้าชมในปราสาท 3 แห่งขึ้นไป Osaka Amazing Pass ที่ซื้อไว้ก่อนเดินทางใช้ได้ทุกแห่ง ข้อยกเว้นภายในบริเวณปราสาทคือเรือ Gozabune ซึ่งจองล่วงหน้าไม่ได้ ต้องซื้อหรือแลกใบขึ้นเรือแบบระบุเวลาที่ซุ้มใกล้สะพานโกคุราคุบาชิ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ตั๋วปราสาทโอซาก้าบน Klook →
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Osaka Amazing Pass บน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ในเขตกำแพง</span>
          <h2 className={styles.sectionTitle}>ในสวนปราสาทโอซาก้ามีอะไรที่ต้องเสียเงินอีก?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            สถานที่ท่องเที่ยวที่มีค่าเข้าชม 5 แห่งในสวนเดียว นักท่องเที่ยวมักซื้อบัตรเข้าชมหอคอยหลัก ส่วนอีก 4 แห่งเป็นค่าใช้จ่ายเพิ่มเติมที่ต้องเผื่อไว้ และ 3 แห่งในนั้นปิดเร็วกว่าหอคอยหลัก
          </p>
          <Table
            head={["สถานที่", "ราคาปกติ", "เวลาเปิด", "ใช้พาสได้ไหม?", "ข้อควรรู้"]}
            rows={parkRows.map((r) => [r.place, r.fee, r.hours, r.pass, r.note])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            ราคาและเวลาเปิดจากรายชื่อสถานที่ของผู้ให้บริการ Osaka Amazing Pass ตรวจสอบเมื่อ {CHECKED} ราคาเรือ Gozabune ตามกลุ่มอายุและวันปิดของสวนจากเว็บไซต์ท่องเที่ยวทางการของโอซาก้าในวันเดียวกัน มีข้อควรทราบเกี่ยวกับค่าเข้าชมสวน สวนนิชิโนมารุราคา <strong>¥300</strong> ในรายชื่อปัจจุบันของผู้ให้บริการพาส แต่ยังเป็น <strong>¥200</strong> ในหน้าเก่าของเว็บไซต์ท่องเที่ยวของเมือง จึงควรถือว่าค่าเข้าสวนอยู่ที่ ¥200–300 และตรวจสอบราคาที่ทางเข้า ส่วนอื่นทั้งหมดในสวน ทั้งคูเมือง ทางเข้าโอเทมง กำแพงหิน และตัวอาคาร MIRAIZA เข้าฟรี
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ตั๋วปราสาทโอซาก้าบน Klook →
            </KlookLink>
            <KlookLink href={WALK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์เดินปราสาทและสวนนิชิโนมารุ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การใช้ Osaka Amazing Pass</span>
          <h2 className={styles.sectionTitle}>ปราสาทโอซาก้ารวมอยู่ใน Osaka Amazing Pass ไหม?</h2>
          <p className={styles.bodyText}>
            <strong>รวมอยู่</strong> หอคอยหลักเป็นสถานที่ลำดับที่ 18 ของ{" "}
            <Link href="/th/guides/attractions/osaka-attractions-pass" style={linkStyle}>
              Osaka Amazing Pass
            </Link>{" "}
            เข้าฟรี 1 ครั้งต่อวันที่ใช้พาส และพาสจะคุ้มเมื่อเข้าสถานที่ที่มีค่าเข้าชมในปราสาท 3 แห่ง รายชื่อของผู้ให้บริการพาสมีสถานที่ท่องเที่ยวที่มีค่าเข้าชมทั้ง 5 แห่งในสวนปราสาทโอซาก้า ได้แก่ พิพิธภัณฑ์ สวนนิชิโนมารุ หอป้อมยางุระ KAIYODO Figure Museum และเรือ Gozabune รวมค่าเข้าชมเมื่อซื้อบัตรแยกหน้างาน <strong>¥5,200</strong> สำหรับผู้ใหญ่ 1 คน เทียบกับพาส 1 วันราคา <strong>{PASS_1_DAY}</strong> และต่างจาก Umeda Sky Building ตรงที่ไม่มีสถานที่ใดจำกัดช่วงเวลาการใช้บัตรพาส
          </p>
          <p className={styles.bodyText}>
            ลองคำนวณค่าใช้จ่ายแบบง่าย ๆ พาสราคา {PASS_1_DAY} สำหรับ 1 วัน (ราคาทางการ ตรวจสอบเมื่อ 3 ธันวาคม 2026) หอคอยหลักกับเรือ Gozabune รวม <strong>¥3,000</strong> และหอคอยหลัก สวน กับเรือรวม <strong>¥3,300</strong> ทั้งสองแบบต่ำกว่าราคาพาสเล็กน้อย จึงคุ้มเมื่อนับค่ารถไฟใต้ดินของวันนั้น หอคอยหลัก เรือ และ KAIYODO Figure Museum รวม <strong>¥4,000</strong> ซึ่งสูงกว่าราคาบัตรพาส แม้จะเที่ยวเฉพาะภายในบริเวณปราสาท ถ้าเข้าแค่หอคอยหลัก พาสไม่คุ้มค่า หลักง่าย ๆ คือ เข้า 1 แห่งซื้อตั๋ว เข้า 3 แห่งขึ้นไปซื้อพาส{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              ราคาและตารางคำนวณความคุ้มค่าของ Osaka Amazing Pass (ภาษาอังกฤษ)
            </Link>{" "}
            เปรียบเทียบความคุ้มค่าของบัตรพาสสำหรับการเที่ยวทั่วเมืองด้วยวิธีเดียวกัน
          </p>
          <p className={styles.bodyText}>
            อีกเรื่องที่ควรรู้เมื่อวางแผนเที่ยวปราสาทด้วยบัตรพาส เกี่ยวข้องกับสถานที่อีกแห่งที่อยู่อีกฝั่งของเมือง{" "}
            <Link href="/th/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>
              คู่มือตั๋ว Umeda Sky Building
            </Link>{" "}
            อธิบายว่าพาสใช้กับจุดชมวิวนั้นได้เฉพาะ <strong>ก่อน 15:00 น.</strong> เงื่อนไขนี้จึงเป็นตัวกำหนดลำดับการเที่ยวในวันที่ใช้บัตรพาส คือจุดชมวิวอุเมดะตอนเช้า ปราสาทตอนบ่าย ไม่ใช่กลับกัน{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              คู่มือ Osaka Amazing Pass (ภาษาอังกฤษ)
            </Link>{" "}
            มีรายชื่อสถานที่กว่า 40 แห่ง ราคาพาส 2 วัน และสถานที่ใหญ่ 2 แห่งที่ใช้ไม่ได้ (วันไป Universal Studios Japan ต้องซื้อบัตรแยก ดู{" "}
            <Link href="/th/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              บัตร USJ มีกี่แบบ และ Express Pass ราคาเท่าไหร่
            </Link>
            ) และ{" "}
            <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>
              สิ่งที่น่าทำในโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            แนะนำวิธีจัดทริป 2 หรือ 3 วันโดยรวมสถานที่เหล่านี้ รายชื่อสถานที่ตรวจสอบเมื่อ {CHECKED} หากอยากชมหอคอยปราสาทดั้งเดิมแทนหอคอยที่สร้างขึ้นใหม่{" "}
            <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en" style={linkStyle}>
              เที่ยวปราสาทฮิเมจิ 1 วันจากโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            ใช้เวลาประมาณ 1 ชั่วโมงต่อเที่ยวด้วย JR Special Rapid
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Osaka Amazing Pass บน Klook →
            </KlookLink>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เฉพาะหอคอยหลัก →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>ไปปราสาทโอซาก้าอย่างไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            มีสถานีรถไฟ 5 แห่งรอบสวนปราสาท และ <strong>จากทุกสถานีต้องเดินไปยังหอคอยหลักประมาณ 15 ถึง 20 นาที</strong> เพราะบริเวณกว้างมากและไม่มีทางลัด สถานีที่เลือกมีผลแค่ทางเข้าปราสาท ไม่ได้ทำให้ระยะทางเดินต่างกัน
          </p>
          <Table head={["สถานี", "เดินไปหอคอยหลัก", "รายละเอียดเส้นทางเข้า"]} rows={accessRows.map((r) => [r.station, r.walk, r.note])} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            รถบัสประจำทางในเมืองจอดที่ป้าย Osakajo Otemae และ Babacho และเรือโดยสารในแม่น้ำจอดที่ท่า Osakajo-ko ทางฝั่งเหนือ ข้อมูลสถานีและทางออกอ้างอิงจากเว็บไซต์ osakacastle.net ตรวจสอบเมื่อ {CHECKED} เวลาเดินจากเว็บไซต์ท่องเที่ยวทางการของโอซาก้าในวันเดียวกัน{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              คู่มือการเดินทางในโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            อธิบายว่าสาย Chuo และสาย Tanimachi เชื่อมกับเส้นทางอื่นอย่างไร และ{" "}
            <Link href="/th/guides/transport/osaka-metro-pass" style={linkStyle}>
              คู่มือพาส Osaka Metro
            </Link>{" "}
            คำนวณว่าตั๋ว 1 วันธรรมดาประหยัดกว่าการจ่ายค่าโดยสารด้วยบัตร IC หรือไม่ ถ้าไม่ได้ซื้อ Amazing Pass
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>วิธีจองตั๋วปราสาทโอซาก้า</h2>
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
              ดูตั๋วปราสาทโอซาก้าบน Klook →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              พร้อมจุดชมวิวอุเมดะและล่องเรือ →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="จองบัตรเข้าชมปราสาทแล้วหรือยัง? เตรียมอินเทอร์เน็ตมือถือก่อนเดินทาง" />

        <KlookTripPrep
          label="กิจกรรมอื่น ๆ ที่จองเพิ่มได้ในวันเดียวกัน"
          heading="เที่ยวปราสาทโอซาก้าคู่กับอะไรในวันเดียวกันดี?"
          intro="การชมหอคอยหลักและกำแพงปราสาทใช้เวลาประมาณครึ่งวัน ปราสาทจึงเหมาะกับการไปโดทงโบริต่อในช่วงบ่ายหรือค่ำ เช่น ล่องเรือ 20 นาทีผ่านป้าย Glico หรือนั่งรถบัสเปิดประทุนยามค่ำหลังหอคอยหลักปิดเวลา 18:00 น. โรงแรมย่านอุเมดะและนัมบะทำให้ทั้งต้นวันและปลายวันอยู่ไม่ไกลจากที่พัก"
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ในวันที่ใช้พาส ให้ไป <Link href="/th/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>Umeda Sky Building</Link> ตอนเช้า เพราะพาสใช้ได้เฉพาะก่อน 15:00 น. แล้วค่อยมาปราสาทหลังจากนั้น ส่วน <Link href="/th/guides/attractions/dotonbori-river-cruise" style={linkStyle}>ล่องเรือโดทงโบริ</Link> ก็ใช้พาสได้และเหมาะเป็นกิจกรรมปิดท้ายวัน พิพิธภัณฑ์สัตว์น้ำ Kaiyukan ใช้พาสไม่ได้ จึงเหมาะกับวันอื่น
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อยเกี่ยวกับปราสาทโอซาก้า" />

        <KlookTourPicks
          heading="ทัวร์พร้อมไกด์และกิจกรรมในย่านอื่นของเมือง"
          intro="ใช้เวลา 1 ชั่วโมงชมหอคอยหลักและอีก 1 ชั่วโมงเดินชมกำแพงปราสาท รวมเป็นแผนเที่ยวครึ่งวัน และปราสาทตั้งอยู่ระหว่างอุเมดะกับโดทงโบริ และการเดินทางเชื่อมระหว่างสถานที่เหล่านี้ไม่สะดวกนัก ทัวร์แรกเป็นการชมบริเวณปราสาทและสวนพร้อมไกด์ ทัวร์ที่สองไปปราสาท จุดชมวิวอุเมดะ และล่องเรือในวันเดียว ราคาบน Klook เปลี่ยนตามวันที่ เปิดหน้าสินค้าเพื่อดูราคาปัจจุบันและจุดนัดพบ"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/th/guides/attractions/dotonbori-river-cruise", title: "ล่องเรือโดทงโบริ (2026): ราคา เวลาออกเรือ และท่าเรือ" },
            { href: "/th/guides/attractions/umeda-sky-building-tickets", title: "ตั๋ว Umeda Sky Building 2026: ราคา เวลาเปิด และเวลาพระอาทิตย์ตก" },
            { href: "/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass 2026: ¥3,500 คุ้มไหม พร้อมแผน 1 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/things-to-do-osaka", title: "สิ่งที่น่าทำในโอซาก้า (2026): ใช้บัตรพาสเที่ยวที่ไหนคุ้ม และที่ไหนไม่คุ้ม (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "ตั๋ว Kaiyukan (2026): ราคา เวลาเปิด และรอบเข้าชม (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/usj-tickets-express-pass", title: "บัตร USJ และ Express Pass USJ (2026): ควรซื้อแบบไหน" },
            { href: "/guides/transport/osaka-transportation", title: "การเดินทางในโอซาก้า (2026): รถไฟใต้ดิน รถไฟ และบัตร IC (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/osaka-metro-pass", title: "Enjoy Eco Card 2026: ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ¥820 คุ้มไหม" },
            { href: "/th/guides/attractions/japan-attraction-ticket-prices", title: "ราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น 2026: ราคาทางการและกฎการจอง" },
            { href: "/guides/attractions", title: "สิ่งที่น่าทำในญี่ปุ่นเพิ่มเติม (ภาษาอังกฤษ) →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เข้า 1 แห่ง หรือ 5 แห่ง?</h2>
            <p className={styles.ctaBannerDesc}>
              จำนวนสถานที่ที่คุณเลือกเข้าชมเป็นตัวกำหนดค่าใช้จ่ายในการเที่ยวปราสาท ถ้าเข้าแค่หอคอยหลัก ¥1,200 การซื้อบัตรเข้าชมเฉพาะหอคอยหลักเป็นตัวเลือกที่เหมาะสม ถ้าเพิ่มเรือ สวน หรือป้อม Osaka Amazing Pass จะคุ้มกว่าแม้จะเที่ยวเฉพาะภายในบริเวณปราสาท และใช้นั่งรถไฟใต้ดินได้ด้วย ตรวจสอบเงื่อนไขการยกเลิกในหน้าการจองของคุณก่อนจ่ายเงิน
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋วปราสาทโอซาก้าบน Klook →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                Osaka Amazing Pass →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
