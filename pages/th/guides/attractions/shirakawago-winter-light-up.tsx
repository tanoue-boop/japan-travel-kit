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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import {
  japanWinterStayAreas,
  klookEsim,
  shirakawagoLightUpTripPrep,
  shirakawagoTakayamaKanazawaDayTour,
  shirakawagoWinterLightUpTakayamaNagoyaBusTour,
  takayamaShirakawagoNagoyaDayTrip,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { shirakawagoLightUp2027NagoyaTour } from "../../../../lib/klook-links-winter-hub";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import EsimQuickLine from "../../../../components/EsimQuickLine";

// Mirrors the English page (/guides/attractions/shirakawago-winter-light-up) section by section as
// of 2026-11-26 (task-jtk-20261126-TR03): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's (shirakawa-go.gr.jp, nouhibus.co.jp
// and hokutetsu.co.jp, read 16 Nov 2026); nothing is added. Title term: ชิราคาวาโกะ ไลท์อัพ, as on
// gltjp.com/th; the body says ชมไฟประดับ, per the Thai style sheet. Nohi Bus and Hokuriku Railroad
// stay in Latin script as on the Thai winter itinerary. No ad id yet (spare list empty): ?aid=119070.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/shirakawago-winter-light-up";
const TITLE = "ชิราคาวาโกะ ไลท์อัพ 2027: วันงาน จองทัวร์";
const H1 = "ชิราคาวาโกะ ไลท์อัพ 2027: วันจัดงาน วิธีจอง และทัวร์ชมไฟประดับหมู่บ้านชิราคาวาโกะฤดูหนาว";
const DESC =
  "ชิราคาวาโกะ ไลท์อัพ 2027 มี 4 คืน 11–31 ม.ค. ต้องจองล่วงหน้า เทียบทัวร์ชมไฟประดับจากนาโกย่า";

// 11 Dec 2026 (task jtk-20261211-I01): status re-read with the English page (stays and both parking
// sales sold out, agency tours listed since 2 Dec).
const OWN = dateLabel("2026-12-11", LOCALE);
const NOHI_FARE_READ = dateLabel("2026-11-06", LOCALE);

const COACH_URL = klookFor(shirakawagoWinterLightUpTakayamaNagoyaBusTour.url, LOCALE);
const SMALL_GROUP_URL = klookFor(shirakawagoLightUp2027NagoyaTour.url, LOCALE);
const KANAZAWA_DAY_URL = klookFor(shirakawagoTakayamaKanazawaDayTour.url, LOCALE);
const NAGOYA_DAY_URL = klookFor(takayamaShirakawagoNagoyaDayTrip.url, LOCALE);
const TAKAYAMA_HOTELS_URL = klookFor(japanWinterStayAreas[3].url, LOCALE);
const KANAZAWA_HOTELS_URL = klookFor(japanWinterStayAreas[2].url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** Table 1: dates and the five ways in. First row is the answer. */
const wayRows = [
  {
    way: "ง่ายที่สุดตอนนี้: ทัวร์รถบัสชมไฟประดับ (บริษัทรถบัสประจำทางหรือบริษัทนำเที่ยว)",
    deck: "ทัวร์ของบริษัทรถบัสประจำทาง: บางแพ็กเกจรวมบัตรเข้าจุดชมวิว บางแพ็กเกจไม่รวม ทัวร์จากบริษัทนำเที่ยว: ไม่รวมบัตรเข้าจุดชมวิว",
    status: "ทัวร์ของบริษัทรถบัสประจำทางทยอยเปิดให้จองตามวันเดินทางระหว่าง 13 ต.ค. – 2 พ.ย. 2026 (Nohi Bus ไม่รับคิวสำรอง ที่นั่งที่ว่างจากการยกเลิกจะกลับมาแสดงในหน้าจอง) แพ็กเกจของบริษัทนำเที่ยวแสดงบนเว็บไซต์ของสมาคมตั้งแต่ 2 ธ.ค. 2026",
    book: "จองโดยตรงกับบริษัทรถบัสหรือบริษัทนำเที่ยว ไม่ใช่ผ่านสมาคมการท่องเที่ยว",
  },
  {
    way: "พักค้างคืนในหมู่บ้าน",
    deck: "รวม",
    status: "เต็มแล้ว: ปิดรับสมัครจับสลากวันที่ 31 ต.ค. และห้องพักที่เปิดให้จองเพิ่มตั้งแต่ 26 พ.ย. 2026 เวลา 13:00 น. ก็เต็มแล้ว",
    book: "เว็บไซต์สมาคมการท่องเที่ยว",
  },
  {
    way: "ขับรถมาเอง จองที่จอดรถ (ลานจอดรถ Midashima)",
    deck: "ไม่รวม",
    status: "เต็มแล้ว: รอบที่ 1 และรอบที่ 2 ที่เปิดจองวันที่ 1 ธ.ค. 2026 เวลา 13:00 น. (คันละ ¥7,000 (1–5 คน), ¥10,000 (6–10 คน))",
    book: "จองผ่านเว็บไซต์ของสมาคมการท่องเที่ยว ชำระเงินด้วยบัตรเครดิต และขอคืนเงินไม่ได้",
  },
  {
    way: "เดินทางด้วยแท็กซี่โดยใช้ที่จอดรถที่จองไว้",
    deck: "ไม่รวม",
    status: "ใช้ระบบจองที่จอดรถเดียวกับผู้ที่เดินทางด้วยรถยนต์ บริษัทแท็กซี่ในหมู่บ้านงดให้บริการในวันจัดงาน",
    book: "จองที่จอดรถก่อน แล้วจึงจองแท็กซี่",
  },
  {
    way: "เดินทางไปในวันงานโดยไม่ได้จองล่วงหน้า",
    deck: "—",
    status: "ไม่ได้: ไม่มีการจำหน่ายบัตรหน้างาน และตั้งแต่ 15:30 น. มีจุดตรวจทางเข้าเพื่อไม่ให้ผู้ที่ไม่มีบัตรเข้าหมู่บ้าน",
    book: "—",
  },
];

/** Table 2: ways to get there, on each operator's own figures. */
const routeRows = [
  {
    option: "รถบัสชมไฟประดับของ Klook จากนาโกย่า (แวะฮิดะทาคายามะระหว่างทาง)",
    time: "ใช้เวลา 12 ชม. 25 นาที ตามข้อมูลในหน้ารายละเอียดทัวร์ ออกจาก Meitetsu Bus Center",
    cost: "ดูราคาของวันที่คุณต้องการในหน้ารายละเอียดทัวร์",
    book: "จองบน Klook มีเจ้าหน้าที่ที่สื่อสารภาษาอังกฤษได้ หน้ารายละเอียดทัวร์ระบุว่ารับประกันการออกเดินทางทั้ง 4 วัน",
  },
  {
    option: "ทัวร์กลุ่มเล็กชมไฟประดับของ Klook จากนาโกย่า",
    time: "ใช้เวลาทั้งวัน ชมไฟประดับภายในหมู่บ้านเท่านั้น ไม่รวมสิทธิ์ขึ้นจุดชมวิว",
    cost: "ดูราคาของวันที่คุณต้องการในหน้ารายละเอียดทัวร์",
    book: "จองผ่าน Klook เป็นทัวร์กลุ่มประมาณ 9 คน มีบริการรับจากโรงแรมในย่านซาคาเอะหรือที่สถานีนาโกย่า",
  },
  {
    option: "รถบัสชมไฟประดับของ Nohi Bus จากทาคายามะ",
    time: "ออก 14:40–15:40 น. กลับถึง 20:20–20:45 น.",
    cost: "¥13,000 (พิพิธภัณฑ์กลางแจ้งบ้านทรงกัสโชและขนมเซ็นไซ (Zenzai)), ¥14,000 (บัตรเข้าใช้บริการออนเซ็น), ¥16,000 (บัตรเข้าจุดชมวิว)",
    book: "จองได้เฉพาะผ่านเว็บไซต์ของ Nohi Bus สูงสุด 6 คนต่อการจอง ไม่มีระบบลงชื่อรอคิว",
  },
  {
    option: "รถบัสชมไฟประดับของ Hokuriku Railroad (Hokutetsu) จากคานาซาวะ",
    time: "คานาซาวะ 14:30 → หมู่บ้าน 16:30–19:50 → คานาซาวะ 21:50",
    cost: "ผู้ใหญ่ ¥18,500 เด็ก ¥16,500 รวมบัตรเข้าจุดชมวิว",
    book: "จองผ่านเว็บไซต์ของ Hokutetsu หรือทางโทรศัพท์ สูงสุด 4 คนต่อการจอง",
  },
  {
    option: "รถบัสทางไกลแบบประจำทาง (เฉพาะกลางวัน)",
    time: "จากคานาซาวะใช้เวลา 1 ชม. 15 นาที จากทาคายามะใช้เวลาประมาณ 50 นาที",
    cost: `คานาซาวะ ผู้ใหญ่ ¥2,800 (Hokutetsu) ทาคายามะ ¥2,900 ตั้งแต่ 1 ธ.ค. (Nohi Bus ตรวจสอบเมื่อ ${NOHI_FARE_READ})`,
    book: "บัตรโดยสารแบบระบุที่นั่ง แต่รถเที่ยวสุดท้ายออกจากหมู่บ้าน 17:30 น. ก่อนงานชมไฟประดับจะสิ้นสุด",
  },
];

/** Table 3: where to sleep. */
const stayRows = [
  {
    base: "ทาคายามะ",
    why: "รถบัสชมไฟประดับของ Nohi Bus ออกเดินทางจากศูนย์รถบัสข้างสถานี JR ทาคายามะ และกลับถึงที่เดิมภายใน 20:45 น.",
    watch: "หลังงานชมไฟประดับจบ ไม่มีรถบัสประจำทางกลับไปทาคายามะ จึงต้องกลับด้วยรถบัสชมไฟประดับของ Nohi Bus",
  },
  {
    base: "คานาซาวะ",
    why: "รถบัสชมไฟประดับของ Hokutetsu ออกจากทางออกฝั่งตะวันตกของสถานีคานาซาวะและกลับถึง 21:50 น. อยู่บนเส้นทางโฮคุริคุชินคันเซ็น",
    watch: "รถบัสกลับถึงเวลา 21:50 น. จึงควรพักที่คานาซาวะในคืนนั้น แทนการนั่งรถไฟเที่ยวดึกต่อไปเมืองอื่น",
  },
  {
    base: "ที่พักแบบมินชูกุ (Minshuku) ในหมู่บ้านชิราคาวาโกะ",
    why: "ที่พักประเภทเดียวที่รวมบัตรเข้าจุดชมวิว และอยู่ในหมู่บ้านต่อได้หลังจากรถบัสนำเที่ยวออกไปแล้ว",
    watch: "การจองที่พักในคืนจัดงานใช้ระบบจับสลาก (ปิดรับสมัครแล้ว) ห้องพักที่มีผู้ยกเลิกจะเปิดให้จองแบบมาก่อนได้ก่อนวันที่ 26 พ.ย. 2026 เวลา 13:00 น.",
  },
  {
    base: "นาโกย่า",
    why: "นาโกย่าเป็นเมืองต้นทางของทัวร์รถบัสชมไฟประดับบน Klook และอยู่บนเส้นทางโทไคโดชินคันเซ็น",
    watch: "เป็นทริปที่ใช้เวลาเดินทางนานที่สุดในบรรดาสี่เมือง",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "งานชมไฟประดับชิราคาวาโกะปี 2027 จัดวันไหน?",
    a: `สี่คืน: 11 มกราคม (วันจันทร์ วันหยุดนักขัตฤกษ์) 17, 24 และ 31 มกราคม 2027 ทุกคืนเวลา 17:30–19:30 น. ในหมู่บ้านโอกิมาจิ เป็นการจัดงานครั้งที่ 41 ตามประกาศของสมาคมการท่องเที่ยวชิราคาวาโกะ (ตรวจสอบเมื่อ ${OWN}) สมาคมอาจยกเลิกงานหากคลื่นอากาศหนาวที่ปกคลุมทั่วประเทศทำให้การเดินทางติดขัดอย่างหนัก`,
  },
  {
    q: "ต้องจองล่วงหน้าเพื่อชมไฟประดับชิราคาวาโกะไหม?",
    a: `ต้องจอง ผู้เข้าร่วมงานทุกคนต้องจองล่วงหน้าและคล้องบัตรเข้างานไว้ที่คอ ไม่มีการจำหน่ายบัตรหน้างาน และตั้งแต่ 15:30 น. มีจุดตรวจทางเข้าเพื่อไม่ให้ผู้ที่ไม่มีบัตรเข้าหมู่บ้าน วิธีจองสิทธิ์เข้างานทั้งห้าแบบ ได้แก่ พักในหมู่บ้าน จองที่จอดรถสำหรับรถยนต์หรือแท็กซี่ ทัวร์ชมไฟประดับของบริษัทรถบัสประจำทาง หรือทัวร์รถบัสของบริษัทนำเที่ยว (ตรวจสอบเมื่อ ${OWN})`,
  },
  {
    q: "การเดินทางด้วยทัวร์เป็นวิธีที่ดีที่สุดในการไปชมไฟประดับหรือไม่?",
    a: "ใช่ สำหรับนักท่องเที่ยวส่วนใหญ่ รถบัสประจำทางเที่ยวสุดท้ายออกจากหมู่บ้าน 17:30 น. ก่อนงานชมไฟประดับจะสิ้นสุด การจองที่พักในหมู่บ้านใช้ระบบจับสลาก และผู้ที่เดินทางด้วยรถยนต์ต้องใช้ยางสำหรับถนนที่มีหิมะ รถบัสชมไฟประดับจากนาโกย่า ทาคายามะ หรือคานาซาวะจะสำรองสิทธิ์เข้างานไว้ให้และพาคุณกลับในคืนเดียวกัน",
  },
  {
    q: "ชมไฟประดับจากจุดชมวิวได้ไหม?",
    a: "ขึ้นได้เฉพาะผู้ที่มีบัตรเข้าจุดชมวิว ซึ่งไม่มีจำหน่ายแยก บัตรนี้รวมอยู่ในแพ็กเกจที่พักในหมู่บ้านที่ระบุว่ารวมสิทธิ์เข้าจุดชมวิว หรือทัวร์จุดชมวิวของบริษัทรถบัสประจำทาง เช่น คอร์ส ¥16,000 ของ Nohi Bus จากทาคายามะ หรือรถบัส ¥18,500 ของ Hokutetsu จากคานาซาวะ ผู้ที่มาด้วยรถยนต์ แท็กซี่ และทัวร์ของบริษัทนำเที่ยวจะชมไฟประดับจากในหมู่บ้าน",
  },
  {
    q: "ชิราคาวาโกะตอนกลางคืนเดือนมกราคมหนาวแค่ไหน?",
    a: `สมาคมการท่องเที่ยวระบุว่าช่วงเวลาจัดงาน อุณหภูมิอยู่ที่ −10°C ถึง 0°C และพื้นถนนมีน้ำแข็งเกาะ สมาคมแนะนำให้เตรียมเสื้อโค้ทกันหนาว รองเท้าบูทกันหนาวแบบกันน้ำ อุปกรณ์กันลื่นแบบสวมทับรองเท้า และไฟฉาย เพราะทางเดินมีแสงสว่างน้อย (ตรวจสอบเมื่อ ${OWN})`,
  },
  {
    q: "ในวันจัดงานชมไฟประดับ เที่ยวชิราคาวาโกะช่วงกลางวันได้ไหม?",
    a: "ได้ แต่มีข้อจำกัด ผู้ที่เดินทางด้วยรถยนต์ไม่ต้องจอง แต่ต้องเข้าลานจอดรถภายใน 15:00 น. และออกจากลานจอดรถภายใน 17:00 น. รถบัสนำเที่ยวต้องจองที่จอดรถล่วงหน้า เข้าภายใน 14:00 น. และออกภายใน 16:00 น. ถ้ามาด้วยรถบัสประจำทาง ต้องเลือกเที่ยวรถที่ถึงหมู่บ้านภายใน 15:20 น. ทางเดินไปจุดชมวิวปิด 15:45 น. และจุดชมวิวปิด 16:10 น.",
  },
  {
    q: "ยกเลิกหรือเปลี่ยนการจองชมไฟประดับได้ไหม?",
    a: "ไม่สามารถเปลี่ยนแปลงการจองที่จอดรถหรือขอคืนเงินได้ เว้นแต่คณะกรรมการจัดงานยกเลิกงาน Nohi Bus คิดค่าธรรมเนียม ¥100 หากยกเลิกก่อนออกเดินทาง และเปลี่ยนแปลงการจองหลังชำระเงินไม่ได้ สำหรับทัวร์ Klook ให้อ่านเงื่อนไขการยกเลิกในหน้ารายละเอียดทัวร์ก่อนชำระเงิน",
  },
  {
    q: "มีทัวร์ชมไฟประดับชิราคาวาโกะจากโตเกียวไหม?",
    a: "ไม่มีแบบไปเช้าเย็นกลับ ให้นั่งชินคันเซ็นไปนาโกย่าหรือคานาซาวะตั้งแต่วันก่อนวันจัดงาน แล้วขึ้นรถบัสชมไฟประดับจากที่นั่น ดูรายละเอียดเส้นทางคานาซาวะได้ในคู่มือโตเกียวไปคานาซาวะ (ภาษาอังกฤษ) ของเรา",
  },
];

const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "ทัวร์รถบัสชมไฟประดับชิราคาวาโกะฤดูหนาวและฮิดะทาคายามะ 1 วัน (จากนาโกย่า)",
    ctaLabel: "ดูรถบัสชมไฟประดับจากนาโกย่า →",
    why: "การเข้างานต้องจองล่วงหน้า และไม่มีรถบัสประจำทางออกจากหมู่บ้านหลังงานชมไฟประดับจบ การจองรถบัสที่สำรองสิทธิ์เข้างานไว้ให้จึงได้ทั้งการเดินทางและสิทธิ์เข้างานในการจองครั้งเดียว",
  },
  {
    label: "โรงแรมใกล้สถานีทาคายามะ",
    ctaLabel: "ดูโรงแรมในทาคายามะ →",
    why: "รถบัสชมไฟประดับของ Nohi Bus ออกเดินทางจากศูนย์รถบัสข้างสถานีทาคายามะ และกลับถึงที่เดิมเวลา 20:20–20:45 น. คืนนั้นจึงเดินกลับที่พักใกล้สถานีได้",
  },
  {
    label: "โรงแรมในคานาซาวะ",
    ctaLabel: "ดูโรงแรมในคานาซาวะ →",
    why: "รถบัสชมไฟประดับของ Hokutetsu ออกจากทางออกฝั่งตะวันตกของสถานีคานาซาวะเวลา 14:30 น. และกลับถึง 21:50 น. ถ้าไปเส้นทางนี้ การพักใกล้สถานีจึงเหมาะที่สุด",
  },
  {
    label: "Hokuriku Arch Pass",
    ctaLabel: "ดู Hokuriku Arch Pass →",
    why: "ถ้าเดินทางโตเกียว → คานาซาวะ → คันไซด้วยรถไฟ ใช้บัตรพาสนี้กับช่วงที่เดินทางด้วยรถไฟชินคันเซ็นได้ แต่ JR Pass ทุกประเภทใช้ขึ้นรถบัสไปชิราคาวาโกะไม่ได้",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    why: "ประกาศยกเลิกการชมไฟประดับเพราะคลื่นความหนาว ข้อมูลรถบัสล่าช้าเพราะหิมะและข้อมูลการเข้างานจะแจ้งทางออนไลน์ทั้งหมด และในหมู่บ้านไม่มีสถานีรถไฟให้สอบถามข้อมูล",
  },
];

const tripPrepItems: KlookTripPrepItem[] = shirakawagoLightUpTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_TH[i] ?? {}),
);

const stayAreas = [
  withKlookLocale(japanWinterStayAreas[3], LOCALE, {
    area: "สถานีทาคายามะ",
    why: "เมืองสำหรับพักค้างคืนในเขตภูเขาของเส้นทางนี้ และจุดขึ้นรถบัสชมไฟประดับชิราคาวาโกะเดือนมกราคม ศูนย์รถบัส Nohi Bus ตั้งอยู่ข้างสถานีรถไฟ งานจบ 19:30 น. เมื่อรถบัสกลับถึงทาคายามะก็เดินกลับที่พักได้เลย",
  }),
  withKlookLocale(japanWinterStayAreas[2], LOCALE, {
    area: "คานาซาวะ",
    why: "สองคืนที่ปลายทางโฮคุริคุชินคันเซ็น รถบัสไปสวนเค็นโรคุเอ็น (Kenroku-en) และรถบัสไปชิราคาวาโกะแบบต้องจองล่วงหน้าออกจากหน้าสถานี เป็นช่วงของทริปที่มีเวลาเผื่อน้อยที่สุด",
  }),
];

const tourPicks = [
  withKlookLocale(shirakawagoWinterLightUpTakayamaNagoyaBusTour, LOCALE, {
    title: "ทัวร์รถบัสชมไฟประดับชิราคาวาโกะฤดูหนาวและฮิดะทาคายามะ 1 วัน (จากนาโกย่า)",
    desc: "ทัวร์รถบัส 12 ชม. 25 นาที ออกจาก Meitetsu Bus Center ในนาโกย่า ให้บริการทั้งสี่คืนที่จัดงานในเดือนมกราคม มีเจ้าหน้าที่ที่สื่อสารภาษาอังกฤษได้ และแวะเมืองเก่าทาคายามะระหว่างทาง",
  }),
  withKlookLocale(shirakawagoLightUp2027NagoyaTour, LOCALE, {
    title: "ทัวร์ชมไฟประดับชิราคาวาโกะ สี่คืนในปี 2027 (จากนาโกย่า)",
    desc: "ทัวร์ 10–12 ชั่วโมงจากนาโกย่า ให้บริการทั้งสี่คืนที่จัดงานในเดือนมกราคม 2027 ชมไฟประดับภายในหมู่บ้านเท่านั้น เลือกบริการรับจากโรงแรมได้ ไกด์บรรยายเป็นภาษาจีน และหากผู้เข้าร่วมไม่ครบ 8 คน ทัวร์จะยกเลิกพร้อมคืนเงิน",
  }),
  withKlookLocale(shirakawagoTakayamaKanazawaDayTour, LOCALE, {
    title: "ทัวร์รถบัสชิราคาวาโกะและทาคายามะ 1 วัน จากคานาซาวะ",
    desc: "ทัวร์แบบกลุ่ม 8–10 ชั่วโมงตามหน้ารายละเอียดทัวร์ มีไกด์ที่มีใบอนุญาตและสื่อสารภาษาอังกฤษได้ เลือกได้ว่าจะกลับคานาซาวะหรือจบทัวร์ที่ทาคายามะ",
  }),
  withKlookLocale(takayamaShirakawagoNagoyaDayTrip, LOCALE, {
    title: "ทริปทาคายามะและชิราคาวาโกะ 1 วัน จากนาโกย่า",
    desc: "เดินทางไป–กลับจากสถานีนาโกย่า ประมาณ 11 ชั่วโมงตามหน้ารายละเอียดทัวร์ มีเวลาเที่ยวชิราคาวาโกะและย่านเมืองเก่าทาคายามะแห่งละประมาณ 2 ชั่วโมง",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ชิราคาวาโกะ ไลท์อัพ" }];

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

export default function ThShirakawagoWinterLightUpPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
          <p className={styles.heroSubtitle}>จัดเพียงสี่คืนในเดือนมกราคม และต้องจองล่วงหน้าเท่านั้น รวมทุกวิธีในการจองสิทธิ์เข้างาน รถบัสที่เดินทางกลับได้ภายในคืนเดียวกัน และเมืองที่ควรพัก</p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ข้อกำหนดจากสมาคมการท่องเที่ยวพร้อมวันที่ตรวจสอบ", "ค่าโดยสาร Nohi Bus และ Hokutetsu", "นาโกย่า ทาคายามะ คานาซาวะ"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* One Simbye-first eSIM line on the first screen (task jtk-20261208-P01). */}
        <EsimQuickLine />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>วันจัดงานปี 2027</p>
                <p className={styles.verdictStatValue}>11, 17, 24 และ 31 มกราคม</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาเปิดไฟประดับ</p>
                <p className={styles.verdictStatValue}>17:30–19:30 น.</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>การจอง</p>
                <p className={styles.verdictStatValue}>ต้องจอง ไม่มีการจำหน่ายบัตรหน้างาน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>วิธีเดินทางที่แนะนำที่สุด</p>
                <p className={styles.verdictStatValue}>ทัวร์รถบัสชมไฟประดับ</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>งานชมไฟประดับฤดูหนาวที่ชิราคาวาโกะ</strong>จัดขึ้นทั้งหมด<strong>สี่คืน: 11, 17, 24 และ 31 มกราคม 2027 เวลา 17:30–19:30 น.</strong> เข้าได้เฉพาะผู้ที่จองล่วงหน้า ไม่มีการจำหน่ายบัตรหน้างาน ที่พักในหมู่บ้านและที่จอดรถ (รอบที่ 2 เปิดจอง<strong>วันที่ 1 ธันวาคม 2026</strong>) <strong>เต็มแล้ว</strong> ตอนนี้จึงเหลือเพียงทัวร์รถบัสชมไฟประดับ และรถบัสประจำทางเที่ยวสุดท้ายออกจากหมู่บ้าน 17:30 น. ก่อนงานชมไฟประดับจะสิ้นสุด ทัวร์รถบัสชมไฟประดับจาก<strong>นาโกย่า ทาคายามะ หรือคานาซาวะ</strong>เป็นวิธีที่มั่นใจได้มากที่สุดสำหรับการเดินทางทั้งขาไปและขากลับ ข้อกำหนดทั้งหมดตรวจสอบจากเว็บไซต์ของสมาคมการท่องเที่ยวชิราคาวาโกะเมื่อ {OWN}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={COACH_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ทัวร์ชมไฟประดับจากนาโกย่า →
              </KlookLink>
              <KlookLink href={TAKAYAMA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                โรงแรมในทาคายามะ →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วันจัดงานและการจอง</span>
          <h2 className={styles.sectionTitle}>งานชมไฟประดับชิราคาวาโกะปี 2027 จัดวันไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>11 มกราคม (วันจันทร์ วันหยุดนักขัตฤกษ์) 17, 24 และ 31 มกราคม 2027</strong> ทุกคืนเวลา 17:30–19:30 น. ที่หมู่บ้านโอกิมาจิ งานครั้งที่ 41 จัดขึ้นตามวันดังกล่าวทั้งหมด สมาคมอาจยกเลิกงานคืนใดคืนหนึ่งหากคลื่นอากาศหนาวที่ปกคลุมทั่วประเทศทำให้การเดินทางติดขัดอย่างหนัก รูปแบบการจองสิทธิ์เข้าหมู่บ้านจะเป็นตัวกำหนดว่าคุณขึ้นไปยังจุดชมวิวได้หรือไม่:
          </p>
          <Table
            head={["วิธีจองสิทธิ์เข้างาน", "ขึ้นจุดชมวิวได้หรือไม่", "สถานะ (11 ธ.ค. 2026)", "จองที่ไหน"]}
            rows={wayRows.map((r) => [r.way, r.deck, r.status, r.book])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด {OWN}:{" "}
            <a href="https://shirakawa-go.gr.jp/events/441/" target="_blank" rel="noopener">
              สมาคมการท่องเที่ยวชิราคาวาโกะ ภาพรวมการชมไฟประดับปี 2027
            </a>
            ,{" "}
            <a href="https://shirakawa-go.gr.jp/events/459/" target="_blank" rel="noopener">
              ประกาศการจับสลากสิทธิ์จองที่พัก
            </a>{" "}
            บัตรเข้างานแต่ละใบใช้ได้เฉพาะวันที่ระบุ และต้องคล้องบัตรไว้ที่คอตลอดเวลาที่อยู่ในหมู่บ้าน
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจองล่วงหน้าเพื่อชมไฟประดับชิราคาวาโกะไหม?</h2>
          <p className={styles.bodyText}>
            ต้องจองล่วงหน้าทุกกรณี สมาคมใช้<strong>ระบบที่ผู้เข้าชมทุกคนต้องจองล่วงหน้าและมีบัตรเข้างาน</strong> ผู้ที่ไม่มีบัตรจะไม่ได้รับอนุญาตให้เข้างาน และ<strong>ไม่มีการจำหน่ายบัตรหน้างาน</strong> ตั้งแต่ 15:30 น. มีจุดตรวจที่ทางเข้าหมู่บ้าน ไม่มีการจำหน่ายบัตรเข้าจุดชมวิวแยกต่างหาก และไม่สามารถเปลี่ยนแปลงการจองหรือขอคืนเงินได้ เว้นแต่คณะกรรมการจัดงานยกเลิกงาน (ตรวจสอบเมื่อ {OWN})
          </p>
          <p className={styles.bodyText}>
            <strong>ตอนนี้ยังจองอะไรได้:</strong> เหลือเพียงทัวร์รถบัส ที่พักในหมู่บ้าน (จับสลากและห้องที่เปิดเพิ่ม 26 พ.ย.) และที่จอดรถทั้งสองรอบ (รอบที่ 2 เปิดจอง<strong>วันที่ 1 ธันวาคม 2026 เวลา 13:00 น.</strong>) เต็มแล้ว ทัวร์ของ Nohi Bus จากทาคายามะไม่รับคิวสำรอง แต่ที่นั่งที่ว่างจากการยกเลิกจะกลับมาแสดงในหน้าจอง และแพ็กเกจของบริษัทนำเที่ยวแสดงบนเว็บไซต์ของสมาคมตั้งแต่<strong>วันที่ 2 ธันวาคม 2026</strong> ทัวร์ชมไฟประดับจากนาโกย่าบน Klook ระบุวันในเดือนมกราคมไว้แล้ว ตรวจสอบวันเดินทางที่ต้องการในหน้ารายละเอียดทัวร์
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={COACH_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ชมไฟประดับและทาคายามะจากนาโกย่า →
            </KlookLink>
            <KlookLink href={SMALL_GROUP_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์กลุ่มเล็กชมไฟประดับ (ไกด์ภาษาจีน) →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>การเดินทางด้วยทัวร์เป็นวิธีที่ดีที่สุดในการไปชมไฟประดับหรือไม่?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ใช่ สำหรับนักท่องเที่ยวส่วนใหญ่ รถบัสประจำทางเที่ยวสุดท้ายออกเวลา 17:30 น. ก่อนงานชมไฟประดับจะสิ้นสุด รถบัสหรือ<strong>ทัวร์ชมไฟประดับชิราคาวาโกะ</strong>จะสำรองสิทธิ์เข้างานไว้ให้และพาคุณกลับในคืนเดียวกัน เลือกทัวร์ที่ออกเดินทางจากเมืองที่คุณพักอยู่
          </p>
          <Table head={["ตัวเลือก", "เวลา", "ราคา", "การจอง"]} rows={routeRows.map((r) => [r.option, r.time, r.cost, r.book])} />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด {OWN}:{" "}
            <a href="https://www.nouhibus.co.jp/shirakawa_lightup_2027/" target="_blank" rel="noopener">
              รถบัสชมไฟประดับของ Nohi Bus
            </a>
            ,{" "}
            <a href="https://www.hokutetsu.co.jp/news/shirakawago-lightup2027/" target="_blank" rel="noopener">
              รถบัสชมไฟประดับของ Hokutetsu
            </a>
            ,{" "}
            <a href="https://www.hokutetsu.co.jp/highway-bus/takayama/" target="_blank" rel="noopener">
              สายชิราคาวาโกะ–ทาคายามะของ Hokutetsu
            </a>{" "}
            ค่าโดยสารจากทาคายามะ ¥2,900 ของ Nohi Bus ตั้งแต่ 1 ธันวาคม ตรวจสอบเมื่อ {NOHI_FARE_READ} Nohi Bus และ Hokutetsu เปิดให้จองที่นั่งรถบัสชมไฟประดับตามวันเดินทางระหว่าง 13 ตุลาคมถึง 2 พฤศจิกายน Nohi Bus ไม่มีระบบลงชื่อรอคิว ที่นั่งจากการยกเลิกการจองจะเปิดให้จองอีกครั้งในหน้าการจอง รายละเอียดทัวร์ Klook เป็นไปตามที่หน้ารายละเอียดทัวร์ระบุ
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            ควรเลือกรถบัสชมไฟประดับแบบไหน?
          </h3>
          <p className={styles.bodyText}>
            <strong>พักที่ทาคายามะ:</strong> คอร์ส B ของ Nohi Bus (¥16,000) ถ้าอยากขึ้นจุดชมวิว ต้องเดินขึ้นเนินที่ปกคลุมด้วยหิมะ ใช้เวลาประมาณ 20 นาทีต่อเที่ยว หรือคอร์ส A (¥13,000) สำหรับเที่ยวชมหมู่บ้านและพิพิธภัณฑ์กลางแจ้ง <strong>พักที่คานาซาวะ:</strong> รถบัสของ Hokutetsu (¥18,500 รวมบัตรเข้าจุดชมวิว) อยู่ในหมู่บ้านประมาณ 3 ชั่วโมง 20 นาที <strong>พักที่นาโกย่า หรือจองผ่านเว็บไซต์ภาษาญี่ปุ่นไม่สะดวก:</strong> ทัวร์รถบัสบน Klook ซึ่งจองเป็นภาษาอังกฤษได้
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={COACH_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              รถบัสชมไฟประดับจากนาโกย่า (เจ้าหน้าที่ที่สื่อสารภาษาอังกฤษได้) →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>กลางวัน</span>
          <h2 className={styles.sectionTitle}>ในวันจัดงานชมไฟประดับ เที่ยวชิราคาวาโกะช่วงกลางวันได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ แต่ต้องออกเร็ว ในวันจัดงานทั้งสี่วัน ผู้ที่เดินทางด้วยรถยนต์จอดรถได้โดยไม่ต้องจองล่วงหน้า แต่ต้อง<strong>เข้าลานจอดรถภายใน 15:00 น. และออกจากลานจอดรถภายใน 17:00 น.</strong> รถบัสนำเที่ยวต้องจองที่จอดรถล่วงหน้า เข้าภายใน 14:00 น. และออกภายใน 16:00 น. ถ้ามาด้วยรถบัสประจำทาง ให้เลือกเที่ยวรถที่<strong>ถึงหมู่บ้านภายใน 15:20 น.</strong> ทางเดินไปจุดชมวิวปิด 15:45 น. และจุดชมวิวปิด 16:10 น. สมาคมแนะนำให้เผื่อเวลาเที่ยวหมู่บ้าน 2–3 ชั่วโมง และจอดรถภายใน 12:00 น. (ตรวจสอบเมื่อ {OWN})
          </p>
          <p className={styles.bodyText}>
            ถ้าไปกลางวันในวันอื่น เราได้เปรียบเทียบรอบรถและค่าโดยสารไว้ใน{" "}
            <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>
              คู่มือทัวร์ทาคายามะและชิราคาวาโกะ (ภาษาอังกฤษ)
            </Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANAZAWA_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์กลางวันจากคานาซาวะ →
            </KlookLink>
            <KlookLink href={NAGOYA_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์กลางวันจากนาโกย่า →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="สิ่งที่ควรจองเพิ่มเติมสำหรับทริปนี้"
          heading="ต้องจองอะไรบ้างสำหรับการชมไฟประดับชิราคาวาโกะ?"
          intro="รถบัสชมไฟประดับ ที่พักในเมืองต้นทางของรถบัส บัตรพาสรถไฟหากช่วยประหยัดค่าเดินทาง และอินเทอร์เน็ตมือถือ ราคาบน Klook เปลี่ยนตามวัน เปิดหน้ารายละเอียดทัวร์เพื่อดูราคาของวันที่คุณเดินทาง"
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สภาพอากาศ</span>
          <h2 className={styles.sectionTitle}>ชิราคาวาโกะตอนกลางคืนเดือนมกราคมหนาวแค่ไหน?</h2>
          <p className={styles.bodyText}>
            <strong>−10°C ถึง 0°C</strong> ในช่วงเวลาชมไฟประดับ ตามข้อมูลของสมาคมการท่องเที่ยว และพื้นถนนมีน้ำแข็งเกาะ เตรียมเสื้อโค้ทกันหนาว รองเท้าบูทกันหนาวแบบกันน้ำ อุปกรณ์กันลื่นแบบสวมทับรองเท้า และไฟฉาย เพราะทางเดินระหว่างบ้านเรือนมีแสงสว่างน้อย ห้ามใช้ขาตั้งกล้องบริเวณจุดชมวิว และห้ามบินโดรนภายในพื้นที่หมู่บ้านทั้งหมด
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            พาเด็กไปชมไฟประดับได้ไหม?
          </h3>
          <p className={styles.bodyText}>
            ได้ ถ้าแต่งตัวกันหนาวให้พร้อม Nohi Bus คิดราคาเดียวกันสำหรับผู้ใหญ่และนักเรียนระดับประถมศึกษา เด็กอายุต่ำกว่า 6 ปีเดินทางฟรีหากไม่ใช้ที่นั่งแยก ส่วนราคาเด็กของ Hokutetsu คือ ¥16,500 ทางไปจุดชมวิวต้องเดินขึ้นเนินบนหิมะ
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            ถ้างานถูกยกเลิกเพราะหิมะจะเป็นอย่างไร?
          </h3>
          <p className={styles.bodyText}>
            จะคืนเงินค่าที่จอดรถเฉพาะกรณีที่คณะกรรมการจัดงานประกาศยกเลิกงาน Nohi Bus แจ้งว่าหิมะอาจทำให้รถบัสล่าช้าและมีเวลาเที่ยวชมในหมู่บ้านน้อยลง สำหรับทัวร์ Klook ตรวจสอบเงื่อนไขเรื่องสภาพอากาศและการคืนเงินได้ในหน้ารายละเอียดทัวร์
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ที่พัก</span>
          <h2 className={styles.sectionTitle}>ควรพักที่ไหนเพื่อไปชมไฟประดับ?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ควรพักในเมืองต้นทางของรถบัสชมไฟประดับที่คุณจองไว้: ทาคายามะสำหรับ Nohi Bus คานาซาวะสำหรับ Hokutetsu และนาโกย่าสำหรับรถบัสของ Klook
          </p>
          <Table head={["เมืองที่พัก", "เหตุผล", "ข้อควรระวัง"]} rows={stayRows.map((r) => [r.base, r.why, r.watch])} />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด {OWN}:{" "}
            <a href="https://shirakawa-go.gr.jp/events/441/" target="_blank" rel="noopener">
              shirakawa-go.gr.jp
            </a>
            ,{" "}
            <a href="https://www.nouhibus.co.jp/shirakawa_lightup_2027/" target="_blank" rel="noopener">
              nouhibus.co.jp
            </a>
            ,{" "}
            <a href="https://www.hokutetsu.co.jp/news/shirakawago-lightup2027/" target="_blank" rel="noopener">
              hokutetsu.co.jp
            </a>{" "}
            แผนเที่ยวคานาซาวะสองวันรวมชิราคาวาโกะอยู่ใน{" "}
            <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>
              แผนเที่ยวคานาซาวะ 2 วัน (ภาษาอังกฤษ)
            </Link>{" "}
            และแผนเที่ยวเดือนมกราคมที่จัดให้ตรงกับวันจัดงานชมไฟประดับอยู่ใน{" "}
            <Link href="/th/guides/attractions/japan-winter-itinerary" style={linkStyle}>
              แผนเที่ยวญี่ปุ่นหน้าหนาว
            </Link>
          </p>
        </section>

        <KlookStayAreas
          heading="ค้นหาโรงแรมสำหรับการชมไฟประดับ"
          intro="ราคาห้องและห้องว่างเปลี่ยนตามวัน เราจึงใส่ลิงก์หน้าค้นหาโรงแรมบน Klook แยกตามแต่ละเมือง"
          areas={stayAreas}
          mapPlace="takayama"
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ข้อมูลการเข้างาน ข้อความแจ้งจุดนัดพบและเวลารับของรถบัส และประกาศยกเลิกเพราะคลื่นความหนาว ส่งมาทางออนไลน์ทั้งหมด{" "}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              ดูตัวเลือก Klook eSIM →
            </KlookLink>{" "}
            เดินทางมาจากโตเกียว? ดูรายละเอียดช่วงชินคันเซ็นได้ใน{" "}
            <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>
              คู่มือโตเกียวไปคานาซาวะ (ภาษาอังกฤษ)
            </Link>{" "}
            และคู่มือ{" "}
            <Link href="/th/guides/transport/hokuriku-arch-pass" style={linkStyle}>
              Hokuriku Arch Pass
            </Link>{" "}
            คำนวณว่าพาส 7 วันถูกกว่าตั๋วเดี่ยวหรือไม่ เมื่อคานาซาวะอยู่ระหว่างโตเกียวกับโอซาก้า
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ในวันปกติ <Link href="/th/guides/transport/shirakawa-go-bus" style={linkStyle}>รถบัสไปชิราคาวาโกะ</Link> จากทาคายามะราคา ¥2,900 เที่ยวเดียว ตั้งแต่ 1 ธันวาคม 2026 และไปคานาซาวะก็ราคา ¥2,900 เช่นกัน
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="ทัวร์ชิราคาวาโกะบน Klook"
          intro="รถบัสชมไฟประดับจากนาโกย่าสองแบบ และทัวร์กลางวันสองแบบสำหรับวันอื่น ตรวจสอบระยะเวลา จุดรับ และสิ่งที่รวมอยู่ได้ในหน้ารายละเอียดทัวร์แต่ละรายการ"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "ทัวร์ทาคายามะและชิราคาวาโกะ: ออกจากเมืองไหนดี (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "แผนเที่ยวคานาซาวะ 2 วัน: คานาซาวะและชิราคาวาโกะ (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/japan-winter-itinerary", title: "เที่ยวญี่ปุ่นหน้าหนาว 2027: แผนเที่ยว 12 วัน" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "โตเกียวไปคานาซาวะด้วยชินคันเซ็น (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/hokuriku-arch-pass", title: "Hokuriku Arch Pass ราคา 2026: ¥35,000 7 วัน" },
            { href: "/th/guides/attractions/hokkaido-winter-tours", title: "ทัวร์ฮอกไกโดหน้าหนาวจากซัปโปโร" },
            { href: "/guides/attractions", title: "ที่เที่ยวในญี่ปุ่นเพิ่มเติม (ภาษาอังกฤษ) →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จัดเพียงสี่คืน ไม่มีการจำหน่ายบัตรหน้างาน</h2>
            <p className={styles.ctaBannerDesc}>เลือกวันเดินทางและจองรถบัสชมไฟประดับที่ออกจากเมืองที่คุณพัก และเตรียมเสื้อผ้ากันหนาวสำหรับ −10°C</p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={COACH_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูทัวร์ชมไฟประดับ →
              </KlookLink>
              <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                โรงแรมในคานาซาวะ →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
