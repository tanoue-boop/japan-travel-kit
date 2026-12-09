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
  klookEsim,
  odaibaHotelsUrl,
  skyhopHopOnHopOffBus,
  teamlabPlanetsTicketUrl,
  tokyoBayDinnerCruiseSymphony,
  tokyoBaySunsetBoatCruise,
  tokyoBaySunsetCruise,
  tokyoBayYakatabuneDinnerShow,
  tokyoJoypolisPassport,
  tokyoJoypolisTicket,
  tokyoSightseeingBusTour,
  tokyoAirportStayAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/tokyo-joypolis-tickets) section by section as of
// 2026-11-26 (task-jtk-20261126-TR01): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's (tokyo-joypolis.com, read 17 Nov
// 2026); nothing is added. Title term: ตั๋ว Tokyo Joypolis — Thai results keep the Latin name
// (the Tokyo Convention & Visitors Bureau's Thai page writes โตเกียวจอยโพลิส, given once in the hero).

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tokyo-joypolis-tickets";
const TITLE = "ตั๋ว Tokyo Joypolis 2026: ราคา Passport และเวลาเปิด";
const H1 = "ตั๋ว Tokyo Joypolis 2026: ราคา Passport และเวลาเปิด";
const DESC =
  "ตั๋ว Tokyo Joypolis: ค่าเข้า ¥1,700 Passport ¥6,000 คุ้มตั้งแต่เครื่องที่ 5 และแผนเที่ยวโอไดบะ";

const CHECKED_ISO = "2026-12-09";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);

const PASSPORT_URL = klookFor(tokyoJoypolisPassport.url, LOCALE);
const TICKET_URL = klookFor(tokyoJoypolisTicket.url, LOCALE);
const SUNSET_URL = klookFor(tokyoBaySunsetCruise.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const OFFICIAL = [
  { label: "หน้าราคาตั๋ว tokyo-joypolis.com", href: "https://tokyo-joypolis.com/ticket/" },
  { label: "รายชื่อเครื่องเล่นและราคาต่อครั้ง", href: "https://tokyo-joypolis.com/attraction/" },
  { label: "หน้าการเดินทาง", href: "https://tokyo-joypolis.com/access/" },
];

const priceRows = [
  {
    ticket: "แนะนำบัตรแบบใด",
    adult: "Passport หากเล่น 5 เครื่องขึ้นไป",
    child: "Passport หากเล่น 4 เครื่องขึ้นไป",
    what: "ถ้ามีแค่ตั๋วเข้า เครื่องเล่นราคาครั้งละ ¥700–¥1,000 ถ้าจะเล่น 5 เครื่องขึ้นไป (นักเรียน 4 เครื่อง) ให้ซื้อ Passport ถ้าน้อยกว่านั้น ซื้อบัตรเข้าชมแล้วจ่ายค่าเครื่องเล่นเป็นรายครั้ง",
  },
  {
    ticket: "ตั๋วเข้าอย่างเดียว (入場券)",
    adult: "¥1,700",
    child: "¥1,400",
    what: "สำหรับเข้าชมเท่านั้น ค่าเครื่องเล่นต้องจ่ายแยก",
  },
  {
    ticket: "ค่าเครื่องเล่นต่อครั้งสำหรับผู้ถือบัตรเข้าชม",
    adult: "¥700–¥1,000",
    child: "¥700–¥1,000",
    what: "ต่อคนต่อครั้ง รถไฟเหาะ, Halfpipe Tokyo และ NARUTO ราคา ¥1,000 เครื่องเล่นอื่นส่วนใหญ่ ¥700–¥900",
  },
  {
    ticket: "Passport (パスポート)",
    adult: "¥6,000",
    child: "¥5,000",
    what: "ค่าเข้าพร้อมเล่นเครื่องเล่นได้ไม่จำกัดทั้งวัน เป็นบัตรที่ตรงกับความต้องการของคนส่วนใหญ่",
  },
  {
    ticket: "อัปเกรดเป็น Passport หลังเข้าสวนสนุก (館内料金)",
    adult: "¥4,300",
    child: "¥3,600",
    what: "ราคาอัปเกรดสำหรับผู้ที่เข้ามาด้วยบัตรเข้าชมแล้ว ¥1,700 + ¥4,300 = ¥6,000 จึงไม่ใช่ส่วนลด",
  },
  {
    ticket: "Evening Passport (イブニングパスポート)",
    adult: "¥5,000",
    child: "¥4,000",
    what: "ขายตั้งแต่ 15:00 หรือ 16:00 ในวันที่สวนสนุกปิด 22:00 เล่นได้ไม่จำกัดจนปิดในวันนั้น",
  },
  {
    ticket: "อัปเกรดเป็น Evening Passport หลังเข้าสวนสนุก",
    adult: "¥3,300",
    child: "¥2,600",
    what: "คิดค่าอัปเกรดแบบเดียวกัน ¥1,700 + ¥3,300 = ¥5,000",
  },
  {
    ticket: "บัตร CHOI-NORI-NIGHT เล่นเครื่องเล่นได้ 2 ครั้ง (ちょいのりナイト2回券)",
    adult: "¥3,100",
    child: "¥3,100",
    what: "รวมค่าเข้าและเล่นเครื่องเล่นที่เลือกเองได้ 2 ครั้ง ราคาเดียวตั้งแต่ชั้นประถมขึ้นไป ขายตั้งแต่ 17:00 หรือ 18:00 ในวันที่ปิด 22:00",
  },
  {
    ticket: "Annual Passport (年間パスポート)",
    adult: "¥29,000",
    child: "¥24,000",
    what: "เล่นเครื่องเล่นได้ไม่จำกัดเป็นเวลาหนึ่งปี เหมาะเฉพาะคนที่อาศัยอยู่ในโตเกียว",
  },
];

const heightRows = [
  {
    limit: "ไม่จำกัดส่วนสูง",
    rides:
      "Pirate's Plunder, NARUTO Music Dancer, MISSION SPARK, Gyakuten Saiban in Joypolis, Fortune Forest, Laura & Carla, Attack on Titan THE ATTRACTION, MURDER LODGE",
    note: "เครื่องเล่น 8 จากทั้งหมด 21 รายการ พอให้เด็กเล็กเล่นได้สักพัก แต่ไม่มีเครื่องเล่นหวาดเสียวเลย",
  },
  {
    limit: "90 ซม. ขึ้นไป",
    rides: "Spicy Taxi, House of the Dead ~Scarlet Dawn~ THE ATTRACTION",
    note: "ข้อกำหนดส่วนสูงที่ต่ำที่สุดในสวนสนุก",
  },
  {
    limit: "110 ซม. ขึ้นไป",
    rides:
      "LASER SHOOTING ISSEN, Sonic Athletics, Ayakashi Yashiki, Wild Wing, Wild Jungle Brothers, Wild River The Treasure Hunt",
    note: "ข้อกำหนดที่ครอบครัวส่วนใหญ่ต้องพิจารณาก่อนมาเที่ยว และใช้ 110 ซม. เช่นเดียวกับเกณฑ์เข้าชมฟรี",
  },
  {
    limit: "130 ซม. ขึ้นไป",
    rides: "Gekion Live Coaster, Halfpipe Tokyo, Transformers Human Alliance Special",
    note: "รถไฟเหาะในร่มและ Halfpipe เป็นสองเครื่องเล่นที่มีชื่อเสียงที่สุดของ Joypolis",
  },
  {
    limit: "140 ซม. ขึ้นไป และมีข้อจำกัดส่วนสูงสูงสุด",
    rides: "Sadako ~Kurui Uranai no Yakata~ (140–185 ซม.), Storm-G (140–200 ซม.)",
    note: "มีเพียงสองรายการนี้ที่กำหนดทั้งส่วนสูงขั้นต่ำและสูงสุด",
  },
];

const comboRows = [
  {
    when: "คำตอบ",
    what: "ช่วงเช้า teamLab Planets ตั้งแต่ 15:00 เล่น Joypolis ด้วย Evening Passport แล้วไปชมวิวกลางคืนที่สวนสาธารณะริมทะเลโอไดบะ (Odaiba Marine Park)",
    ticket: "จองรอบ Planets ก่อน บัตร Joypolis ไม่ต้องระบุวันเข้าชม",
  },
  {
    when: "ช่วงเช้า",
    what: "teamLab Planets TOKYO ย่านโทโยสุ เดิน 3 นาทีจากทางออก 1A สถานีชินโทโยสุ (สาย Yurikamome) เปิด 8:00–22:00 เข้าได้ถึง 1 ชั่วโมงก่อนปิด",
    ticket: "ตั๋วระบุวันและรอบเข้าชม ผู้ใหญ่เริ่ม ¥3,800 บนเว็บไซต์จำหน่ายบัตรอย่างเป็นทางการ",
  },
  {
    when: "ช่วงกลางวัน",
    what: "นั่งสาย Yurikamome จากชินโทโยสุไปโอไดบะไคฮินโคเอ็น สายเดียวกัน ไม่ต้องเปลี่ยนรถ รับประทานอาหารกลางวันที่ DECKS Tokyo Beach",
    ticket: "บัตร IC",
  },
  {
    when: "ตั้งแต่ 15:00",
    what: "Tokyo Joypolis ชั้น 3–5 ของ DECKS เดิน 2 นาทีจากสถานีโอไดบะไคฮินโคเอ็น Evening Passport เริ่มขาย 15:00 (16:00 ในวันที่ปิด 22:00)",
    ticket: "Evening Passport ผู้ใหญ่ ¥5,000 / นักเรียน ¥4,000 เข้าชมได้จนถึง 45 นาทีก่อนเวลาปิด",
  },
  {
    when: "ช่วงค่ำ",
    what: "สวนสาธารณะริมทะเลโอไดบะ หน้า DECKS ทางสวนแนะนำให้ชมพระอาทิตย์ตกและวิวกลางคืนจากชายหาด จุดชมวิว หรือทางเดินลอยฟ้า",
    ticket: "ไม่ต้องจอง",
  },
  {
    when: "ทางเลือก",
    what: "ล่องเรือชมพระอาทิตย์ตกที่อ่าวโตเกียว ผ่านสะพานเรนโบว์และริมน้ำโอไดบะ หากอยากชมวิวกลางคืนจากบนเรือ",
    ticket: "จองล่วงหน้า ดูคู่มือล่องเรือ",
  },
];

const whoFor = [
  {
    title: "ซื้อ Passport ถ้า…",
    desc: `คุณจะเล่น 5 เครื่องขึ้นไป (นักเรียน 4 เครื่อง) Passport ผู้ใหญ่ ¥6,000 นักเรียน ¥5,000 เมื่อหักค่าเข้าแล้วจะเหลือค่าเครื่องเล่น ¥4,300 และ ¥3,600 ตามลำดับ ขณะที่เล่นครั้งเดียวราคา ¥700–¥1,000 ดังนั้นถ้าเลือกเครื่องละ ¥1,000 จะคุ้มเมื่อเล่น 5 เครื่อง และไม่ต้องคอยคำนวณค่าเครื่องเล่นทุกครั้งที่ต่อคิว ราคาจาก tokyo-joypolis.com เมื่อ ${CHECKED}`,
  },
  {
    title: "ซื้อตั๋วเข้าอย่างเดียวถ้า…",
    desc: `คุณอยากเล่นแค่สองสามเครื่อง เดินเล่นในโซนเกมอาร์เคด หรือเป็นผู้ใหญ่ที่มาด้วยเพื่อคอยดูแลสัมภาระ ค่าเข้าผู้ใหญ่ ¥1,700 นักเรียน ¥1,400 และอัปเกรดเป็น Passport ข้างในได้ในราคา ¥4,300 รวมเป็น ¥6,000 เท่าเดิม จึงไม่เสียเงินเพิ่มถ้าตัดสินใจอัปเกรดหน้างาน ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ซื้อตั๋วช่วงเย็นถ้า…",
    desc: `วางแผนไป Joypolis ในช่วงครึ่งหลังของวันเที่ยวโอไดบะ Evening Passport เริ่มขาย 15:00 (16:00 ในวันที่ปิด 22:00) ผู้ใหญ่ ¥5,000 เด็ก ¥4,000 และบัตร CHOI-NORI-NIGHT เล่นเครื่องเล่นได้ 2 ครั้ง ราคา ¥3,100 ตั้งแต่ 17:00 สำหรับทุกคนตั้งแต่ชั้นประถมขึ้นไป ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const steps = [
  {
    title: "ตรวจสอบเวลาเปิดปิดของวันที่จะไปในปฏิทินทางการก่อน",
    desc: `ขั้นตอนนี้ข้ามไม่ได้ Joypolis ไม่มีเวลาเปิดปิดตายตัว เว็บไซต์ทางการประกาศเวลาเปิดปิดเป็นช่วง ๆ ผ่านปฏิทิน และระบุว่าอาจเปลี่ยนโดยไม่แจ้งล่วงหน้า ประเภทบัตรช่วงเย็นและเวลาเริ่มขายในวันที่จะไป ขึ้นอยู่กับว่าวันนั้นปิด 22:00 หรือไม่ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "เลือกประเภทบัตรก่อนเลือกช่องทางซื้อ",
    desc: "ตั๋วเข้า Passport, Evening Passport และตั๋วกลางคืน 2 ครั้ง เป็นบัตรสี่ประเภทที่เงื่อนไขต่างกัน บัตรราคาถูกที่สุดกับแพงที่สุดต่างกันมากกว่า ¥4,000 เลือกจากตารางด้านบนก่อน แล้วค่อยเปิดหน้าผู้ขาย ควรเลือกประเภทบัตรให้ได้ก่อนเลือกช่องทางซื้อ",
  },
  {
    title: "จองล่วงหน้าหากต้องการชำระเงินผ่านหน้าเว็บภาษาไทยหรือใช้บัตรต่างประเทศ",
    desc: "Joypolis ขายตั๋วหน้างาน จึงไม่มีปัญหาเรื่องบัตรขายหมด สิ่งที่ยุ่งยากคือการจ่ายเงิน ที่ Klook ชำระเงินผ่านหน้าเว็บภาษาไทยได้ รับบัตรต่างประเทศ และได้รับ QR Code บนมือถือสำหรับสแกนที่ทางเข้าแทนการต่อแถวซื้อตั๋ว หน้าสินค้ายังระบุว่าจองในวันเข้าชมได้ ยืนยันทันที และยกเลิกฟรี ก่อนจ่ายเงินให้ตรวจสอบเงื่อนไขการยกเลิกสำหรับวันเข้าชมที่เลือก",
  },
  {
    title: "ไปถึงก่อนปิดอย่างน้อย 90 นาที และเร็วกว่านั้นจะดีกว่า",
    desc: `เข้าชมได้ถึง 45 นาทีก่อนเวลาปิด หลังจากนั้นเข้าไม่ได้ นอกจากนี้หน้าสินค้า Klook แนะนำให้เผื่อ 2 ถึง 4 ชั่วโมง และเครื่องเล่นอยู่บนพื้นที่ทั้งสามชั้น หากไปถึงในชั่วโมงสุดท้ายก่อนปิด จะมีเวลาแค่เดินดูรอบเดียว กฎเวลาเข้าสุดท้ายจาก tokyo-joypolis.com เมื่อ ${CHECKED}`,
  },
  {
    title: "เก็บบัตร Joypolis ไว้สำหรับการกลับเข้าชมอีกครั้ง",
    desc: `หน้าภาษาอังกฤษของทางการระบุว่าผู้ถือบัตร Joypolis ออกและกลับเข้าได้ไม่จำกัดครั้งในวันที่ออกบัตร และเว็บไซต์ภาษาญี่ปุ่นเพิ่มว่ากลับเข้าชมได้จนถึง 45 นาทีก่อนเวลาปิด จึงจัด Joypolis ไว้ในแผนเที่ยวร่วมกับที่อื่นในโอไดบะได้โดยไม่ต้องใช้ทั้งวัน ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Tokyo Joypolis Passport ราคาเท่าไร?",
    a: `Joypolis Passport ซึ่งรวมค่าเข้าและเล่นเครื่องเล่นได้ไม่จำกัดทั้งวัน ราคาหน้างานสำหรับผู้ใหญ่ (18 ปีขึ้นไป) คือ ¥6,000 นักเรียนประถม มัธยมต้น และมัธยมปลาย ¥5,000 หากอัปเกรดเป็น Passport หลังเข้าสวนสนุกด้วยบัตรเข้าชม ราคา ¥4,300 และ ¥3,600 รวมแล้วเท่ากัน หลัง 15:00 (16:00 ในวันที่ปิด 22:00) Evening Passport ราคา ¥5,000 และ ¥4,000 ตั๋วเข้าอย่างเดียว ¥1,700 และ ¥1,400 ข้อมูลจาก tokyo-joypolis.com เมื่อ ${CHECKED}`,
  },
  {
    q: "Tokyo Joypolis คุ้มไหม?",
    a: `คุ้ม ถ้ากลุ่มของคุณจะเล่นอย่างน้อย 5 เครื่องและทุกคนมีส่วนสูงตามข้อกำหนด ถ้ามีแค่ตั๋วเข้า เครื่องเล่นราคาครั้งละ ¥700 ถึง ¥1,000 ส่วนค่าเครื่องเล่น ¥4,300 ใน Passport ผู้ใหญ่จึงคุ้มเมื่อเล่น 5 เครื่อง (ถ้าเลือกเครื่องละ ¥1,000) ไปจนถึง 7 เครื่อง (ถ้าเลือกเครื่องละ ¥700) สำหรับเด็กที่สูงไม่ถึง 110 ซม. ซึ่งเล่นได้เฉพาะเครื่องที่ไม่จำกัดส่วนสูง จะคุ้มน้อยกว่า ราคาตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ต้องใช้เวลาที่ Joypolis นานแค่ไหน?",
    a: `เผื่อไว้ 2 ถึง 4 ชั่วโมง ตามที่หน้าสินค้า Klook ระบุ มีเครื่องเล่น 21 รายการบนพื้นที่สามชั้น และเข้าชมได้จนถึง 45 นาทีก่อนเวลาปิด ถ้าจะแวะสั้น ๆ ให้ไปถึงอย่างน้อย 90 นาทีก่อนปิด ออกและกลับเข้าได้ภายในวันเดียวกันจนถึงเวลาเข้าชมรอบสุดท้าย จึงออกไปกินข้าวแล้วกลับมาได้ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "Joypolis เหมาะกับผู้ใหญ่ไหม?",
    a: `เหมาะ สวนสนุกนี้เน้นเครื่องเล่นสำหรับวัยรุ่นและผู้ใหญ่ Gekion Live Coaster และ Halfpipe Tokyo กำหนดให้ผู้เล่นสูงอย่างน้อย 130 ซม. Storm-G กำหนดส่วนสูงผู้เล่น 140 ถึง 200 ซม. และเครื่องเล่นแนวสยองขวัญที่ใช้ระบบเสียง 3D อย่าง MURDER LODGE ไม่รับเด็กอายุต่ำกว่า 7 ปี Passport ผู้ใหญ่ราคา ¥6,000 ส่วนผู้ที่อายุ 60 ปีขึ้นไปเข้าฟรีเมื่อแสดงหลักฐานอายุ และอัปเกรดเป็น Passport ในสวนสนุกได้ในราคา ¥4,300 ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ไป Tokyo Joypolis อย่างไร?",
    a: `นั่งสาย Yurikamome ไปสถานีโอไดบะไคฮินโคเอ็น (Odaiba-Kaihinkoen) เดิน 2 นาที หรือสาย Rinkai ไปสถานีโตเกียวเทเลพอร์ต (Tokyo Teleport) เดิน 5 นาที หน้าการเดินทางทางการระบุว่าจากชิมบาชิประมาณ 13 นาที จากสถานีโตเกียวผ่านชิมบาชิประมาณ 23 นาทีด้วยสาย Yurikamome และจากชิบุยะประมาณ 18 นาที ชินจูกุ 23 นาทีด้วยสาย Rinkai Joypolis ตั้งอยู่ชั้น 3 ถึง 5 ของศูนย์การค้า DECKS Tokyo Beach เลขที่ 1-6-1 Daiba ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "ตั๋ว Tokyo Joypolis ราคาเท่าไร?",
    a: `ตั๋วเข้าอย่างเดียว ผู้ใหญ่อายุ 18 ปีขึ้นไป ¥1,700 นักเรียนประถม มัธยมต้น และมัธยมปลาย ¥1,400 Passport ที่รวมค่าเข้าและเล่นเครื่องเล่นได้ไม่จำกัดทั้งวัน ผู้ใหญ่ ¥6,000 นักเรียน ¥5,000 Evening Passport ขายตั้งแต่ 15:00 (16:00 ในวันที่ปิด 22:00) ราคา ¥5,000 และ ¥4,000 ส่วนตั๋ว CHOI-NORI-NIGHT ซึ่งรวมค่าเข้าและเครื่องเล่น 2 อย่างที่เลือกเอง ขายตั้งแต่ 17:00 ราคา ¥3,100 สำหรับทุกคนตั้งแต่ชั้นประถมขึ้นไป Annual Passport ผู้ใหญ่ ¥29,000 นักเรียน ¥24,000 ทั้งหมดจาก tokyo-joypolis.com เมื่อ ${CHECKED}`,
  },
  {
    q: "ตั๋วเข้ากับ Joypolis Passport ต่างกันอย่างไร?",
    a: `บัตรเข้าชมใช้เข้าสวนสนุก ส่วน Passport รวมสิทธิ์เล่นเครื่องเล่นด้วย ด้วยตั๋วเข้าผู้ใหญ่ ¥1,700 คุณจ่ายค่าเครื่องเล่นแยกแต่ละอย่าง และอัปเกรดเป็น Passport ข้างในได้ในราคา ¥4,300 รวมเป็น ¥6,000 พอดีกับราคา Passport หน้างาน การซื้อบัตรเข้าชมแล้วอัปเกรดทีหลังจึงจ่ายเท่ากัน เครื่องเล่นครั้งละ ¥700 ถึง ¥1,000 หากอยากเล่น 5 เครื่องขึ้นไป ควรเลือก Passport ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "มีตั๋ว Joypolis ช่วงเย็นที่ถูกกว่าไหม?",
    a: `มีสองแบบ Evening Passport ผู้ใหญ่ ¥5,000 นักเรียน ¥4,000 ถูกกว่า Passport ทั้งวัน ¥1,000 เริ่มขาย 15:00 ในวันปกติ หรือ 16:00 ในวันที่ปิด 22:00 ถูกกว่านั้นคือบัตร CHOI-NORI-NIGHT เล่นเครื่องเล่นได้ 2 ครั้ง ราคา ¥3,100 สำหรับทุกคนตั้งแต่ชั้นประถมขึ้นไป ขายตั้งแต่ 17:00 (18:00 ในวันที่ปิด 22:00) ใช้ได้กับค่าเข้าและเครื่องเล่น 2 อย่างที่เลือกเอง ทั้งสองแบบจากหน้าราคาทางการเมื่อ ${CHECKED}`,
  },
  {
    q: "Tokyo Joypolis เปิดกี่โมง?",
    a: `ช่วง 1–15 ธันวาคม 2026 เปิด 11:00–19:00 ในวันธรรมดา 10:00–19:00 วันที่ 5, 7 และ 14 ธ.ค. และ 10:00–20:00 วันที่ 6, 12 และ 13 ธ.ค. ส่วนตั้งแต่ 16 ธ.ค. ยังไม่ประกาศ เวลาเปิดไม่ตายตัว tokyo-joypolis.com ประกาศเวลาเปิดในปฏิทินเป็นช่วง ๆ และระบุว่าอาจเปลี่ยนโดยไม่แจ้งล่วงหน้า กฎสองข้อใช้ทุกวัน คือเข้าชมได้จนถึง 45 นาทีก่อนเวลาปิด และกลับเข้าชมได้จนถึง 45 นาทีก่อนเวลาปิดเช่นกัน ตั๋วเย็นขึ้นกับเวลาปิด (Evening Passport 15:00 หรือ 16:00 ตั๋วกลางคืน 17:00 หรือ 18:00) การดูวันที่ในปฏิทินจึงบอกด้วยว่าวันนั้นมีตั๋วเย็นแบบไหน ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "Tokyo Joypolis มีข้อจำกัดส่วนสูงไหม?",
    a: `มี 13 จาก 21 เครื่องเล่น และมีผลมากกว่าสวนสนุกส่วนใหญ่ 2 เครื่องกำหนด 90 ซม. ขึ้นไป 6 เครื่อง 110 ซม. ขึ้นไป 3 เครื่อง 130 ซม. ขึ้นไป รวมถึง Gekion Live Coaster และ Halfpipe Tokyo เครื่องเล่นชื่อดังสองรายการของสวนสนุก และอีก 2 รายการมีข้อกำหนดส่วนสูงสูงสุดด้วย Sadako รับ 140 ถึง 185 ซม. และ Storm-G กำหนดส่วนสูงผู้เล่น 140 ถึง 200 ซม. อีก 8 เครื่องไม่จำกัดเลย ข้อมูลจากหน้าเครื่องเล่นทางการเมื่อ ${CHECKED}`,
  },
  {
    q: "พาเด็กเล็กไป Tokyo Joypolis ได้ไหม?",
    a: `พาเข้าฟรีได้ แต่ดูตารางส่วนสูงก่อนวางแผนทั้งบ่าย เว็บไซต์ทางการให้เด็กก่อนวัยเรียนที่สูงไม่ถึง 110 ซม. เข้าฟรี และ 110 ซม. ก็เป็นเกณฑ์ต่ำสุดของเครื่องเล่น 6 อย่าง อีก 3 อย่างกำหนด 130 ซม. ในทางปฏิบัติ เด็กที่สูงไม่ถึง 110 ซม. เล่นได้ 8 เครื่องที่ไม่จำกัดส่วนสูงและชั้นเกมอาร์เคด ซึ่งก็ไปได้แต่ใช้เวลาไม่นาน เครื่องเล่นที่เกณฑ์ต่ำที่สุดคือ Spicy Taxi และ House of the Dead เริ่มที่ 90 ซม. ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ใครเข้าฟรีได้อีกบ้าง?",
    a: `หน้าราคาตั๋วทางการระบุไว้สี่กลุ่ม เด็กก่อนวัยเรียนที่สูงไม่ถึง 110 ซม. ผู้ที่อายุ 60 ปีขึ้นไปเมื่อแสดงหลักฐานอายุ หญิงตั้งครรภ์ที่แสดงสมุดบันทึกสุขภาพแม่และเด็ก และผู้ถือบัตรประจำตัวคนพิการพร้อมผู้ติดตามไม่เกิน 2 คน ถ้ามีคนในกลุ่มที่อยู่ในกลุ่มเหล่านี้ ให้ซื้อตั๋วของเขาที่สวนสนุกแทนการซื้อออนไลน์ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ต้องจองตั๋ว Tokyo Joypolis ล่วงหน้าไหม?",
    a: "ไม่ต้อง Joypolis ต่างจากโตเกียวดิสนีย์หรือ teamLab ตรงที่เดินเข้าได้เลย ไม่มีตั๋วระบุวันและไม่มีรอบเข้าชม จึงไม่มีอะไรขายหมดและไม่ต้องวางแผนล่วงหน้าหลายสัปดาห์ การจองออนไลน์เป็นเรื่องของการจ่ายเงินมากกว่าที่นั่ง ผู้ขายตั๋วออนไลน์ให้คุณซื้อผ่านหน้าภาษาไทย ใช้บัตรที่จ่ายผ่านได้จริง และได้ QR code ไว้สแกนที่ทางเข้า ถ้าคุณอยู่โอไดบะแล้วและมีบัตรญี่ปุ่น ซื้อที่จุดขายตั๋วหน้างานก็ได้เช่นกัน",
  },
  {
    q: "Tokyo Joypolis เป็นตัวเลือกที่ดีในวันฝนตกไหม?",
    a: "เป็นหนึ่งในตัวเลือกที่ดีกว่าในโตเกียว สวนสนุกทั้งหมดอยู่ในร่มภายในศูนย์การค้า และศูนย์การค้าเชื่อมกับส่วนอื่นของริมน้ำโอไดบะด้วยทางเดินมีหลังคาบางช่วง สถานี Yurikamome ห่างไปเพียง 2 นาที ถ้าล่องเรืออ่าวหรือจุดชมวิวกลางแจ้งต้องยกเลิกเพราะฝน ที่นี่เปลี่ยนแผนได้โดยไม่ต้องจองใหม่ และด้วยกฎกลับเข้าใหม่ คุณออกไปกินข้าวที่ DECKS แล้วกลับมาได้",
  },
  {
    q: "ในวันเดียวกันทำอะไรที่โอไดบะได้อีก?",
    a: "ล่องเรืออ่าวโตเกียวเข้ากันที่สุด เรือออกจากโอไดบะและท่าเรือฮิโนเดะที่อยู่ไม่ไกล และรอบเย็นตรงกับ Evening Passport พอดี มีเรื่องหนึ่งที่ต้องแก้ไขเพราะยังมีคนเข้าใจผิด teamLab Borderless ไม่ได้อยู่ที่โอไดบะแล้ว ปิดที่โอไดบะและเปิดใหม่ที่อาซาบุไดฮิลส์ วันที่ไปทั้ง Joypolis และ teamLab จึงเป็นสองย่านที่ต่างกันของโตเกียว ไม่ใช่ริมน้ำเดียวกัน และ Madame Tussauds Tokyo ซึ่งเคยอยู่ในอาคาร DECKS เดียวกันและมักขายเป็นตั๋วคอมโบกับ Joypolis ระบุบนเว็บไซต์ทางการว่าปิดให้บริการเมื่อ 30 กันยายน 2026",
  },
];

const sameDayCards: KlookSameDayCard[] = [
  {
    kind: "ตั๋ว",
    label: "ตั๋ว teamLab Planets TOKYO",
    ctaLabel: "จองรอบ teamLab Planets →",
    url: klookFor(teamlabPlanetsTicketUrl, LOCALE),
    why: "Planets อยู่ห่างสถานีชินโทโยสุ 3 นาที บนรถไฟสายยูริคาโมเมะเช่นเดียวกับ Joypolis แต่ขายตั๋วแบบระบุวันและรอบเข้าชม จึงเป็นสถานที่ที่ควรจองก่อนสำหรับวันเที่ยวโอไดบะ",
  },
  {
    kind: "โรงแรม",
    label: "โรงแรมในโอไดบะ",
    ctaLabel: "ดูโรงแรมโอไดบะบน Klook →",
    url: klookFor(odaibaHotelsUrl, LOCALE),
    why: "Evening Passport ใช้ได้จนสวนสนุกปิด และหลังจากนั้นค่อยไปชมวิวกลางคืนริมอ่าว การพักบนเกาะจึงไม่ต้องเดินทางข้ามอ่าวกลับที่พักตอนดึก",
  },
  {
    kind: "eSIM",
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    url: ESIM_URL,
    why: "Joypolis ประกาศเวลาเปิดทำการผ่านปฏิทิน โดยไม่มีเวลาเปิดปิดตายตัว และเวลาเริ่มขายบัตรช่วงเย็นก็ขึ้นกับเวลาทำการ จึงควรเช็กเวลาเปิดปิดของวันที่จะไปบนมือถือก่อนออกเดินทาง",
  },
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "ล่องเรือชมพระอาทิตย์ตกที่อ่าวโตเกียว",
    ctaLabel: "ดูล่องเรือชมพระอาทิตย์ตก →",
    url: SUNSET_URL,
    why: "เรือออกในช่วงเวลาพระอาทิตย์ตก ผ่านสะพานเรนโบว์และริมน้ำโอไดบะ เหมาะกับแผนช่วงบ่ายที่เล่น Joypolis ด้วย Evening Passport",
  },
  {
    label: "ล่องเรือดินเนอร์อ่าวโตเกียวบนเรือ Symphony",
    ctaLabel: "ดูล่องเรือดินเนอร์ Symphony →",
    url: klookFor(tokyoBayDinnerCruiseSymphony.url, LOCALE),
    why: "อีกทางเลือกสำหรับช่วงค่ำแบบมีอาหาร ล่องเรือพร้อมอาหารแบบฟูลคอร์ส 2 ชั่วโมง 30 นาที จากท่าเรือฮิโนเดะ ล่องชมบริเวณสะพานเรนโบว์",
  },
  {
    label: "รถบัสเปิดประทุนชมเมืองโตเกียว (Skyhop Bus)",
    ctaLabel: "ดูตั๋วรถบัสเปิดหลังคา →",
    url: klookFor(skyhopHopOnHopOffBus.url, LOCALE),
    why: "เส้นทางมีทั้งอาซากุสะ รปปงงิ–ชิบุยะ และโอไดบะ ใช้เดินทางไปโอไดบะและเที่ยวบริเวณใกล้เคียงในเวลาที่เหลือได้",
  },
  {
    label: "โรงแรมรอบสถานีโตเกียว / มารุโนอุจิ",
    ctaLabel: "ดูราคาโรงแรมบน Klook →",
    url: klookFor(tokyoAirportStayAreas[0].url, LOCALE),
    why: "รถบัสลีมูซีนจากทั้งสองสนามบินและ N'EX จากนาริตะจอดที่นี่ จึงเป็นย่านที่พักที่สะดวกที่สุดถ้าเที่ยวโอไดบะในช่วงต้นทริป",
  },
];

const tourPicks = [
  withKlookLocale(tokyoBaySunsetBoatCruise, LOCALE, {
    title: "ล่องเรือเล็กอ่าวโตเกียว ช่วงกลางวันและพระอาทิตย์ตก",
    desc: "ล่องเรือเล็ก 1 ชั่วโมงจากชิบาอุระ มีไกด์บนเรือ เป็นแบบไม่มีอาหารเย็น",
  }),
  withKlookLocale(tokyoBayYakatabuneDinnerShow, LOCALE, {
    title: "ล่องเรือยากาตะบุเนะพร้อมดินเนอร์และการแสดง อ่าวโตเกียว",
    desc: "เรือบ้านแบบดั้งเดิม 1 ชั่วโมง 30 นาที มีสุกี้ยากี้ เครื่องดื่มซอฟต์ดริงก์ไม่อั้น และขึ้นดาดฟ้าได้นอกชายฝั่งโอไดบะ",
  }),
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "ทัวร์รถบัสชมเมืองโตเกียว 1 วัน",
    desc: "ทัวร์มีไกด์ชมสวนพระราชวังอิมพีเรียล อาซากุสะ และโตเกียวสกายทรี พร้อมเสียงบรรยายหลายภาษา",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋ว Tokyo Joypolis" }];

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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>
    {label}
  </a>
);

export default function ThTokyoJoypolisTicketsPage({ updated }: { updated: PageUpdated }) {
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
            Tokyo Joypolis (โตเกียวจอยโพลิส) เป็นสวนสนุกในร่มของ SEGA ตั้งอยู่ตั้งแต่ชั้น 3 ขึ้นไปของอาคารในย่านโอไดบะ ห่างจากสถานีรถไฟสายยูริคาโมเมะ (Yurikamome) 2 นาที ตั๋วแต่ละแบบราคาเท่าไร ต้องเล่นกี่เครื่องถึงจะคุ้มกับราคา Passport และจะจัดไว้ในแผนเที่ยวโอไดบะอย่างไร
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาจากเว็บไซต์ทางการ พร้อมวันที่ตรวจสอบ", "จุดคุ้มทุนของ Passport"].map((t) => (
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
            ตั๋ว Tokyo Joypolis สำหรับผู้ใหญ่ ค่าเข้าอย่างเดียว ¥1,700 และ Joypolis Passport ที่เล่นเครื่องเล่นได้ไม่จำกัด ¥6,000 (นักเรียน ¥1,400 และ ¥5,000) ถ้ามีแค่ตั๋วเข้า เครื่องเล่นราคาครั้งละ ¥700–¥1,000 Passport จึงเริ่มคุ้มเมื่อเล่นประมาณ 5 เครื่องขึ้นไป มีบัตรราคาช่วงเย็นด้วย Evening Passport ราคา ¥5,000 ตั้งแต่ 15:00 (16:00 ในวันที่ปิด 22:00) และตั๋ว CHOI-NORI-NIGHT เล่น 2 ครั้ง ราคา ¥3,100 ตั้งแต่ 17:00 ควรเผื่อเวลาเที่ยว 2 ถึง 4 ชั่วโมง นั่งรถไฟสายยูริคาโมเมะ (Yurikamome) ไปสถานีโอไดบะไคฮินโคเอ็น (Odaiba-kaihinkoen; เดิน 2 นาที ประมาณ 13 นาทีจากชิมบาชิ) หรือรถไฟสายรินไค (Rinkai) ไปสถานีโตเกียวเทเลพอร์ต (เดิน 5 นาที) ข้อมูลราคาและการเดินทางจาก tokyo-joypolis.com ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ตั๋วเข้าอย่างเดียว</p>
                <p className={styles.verdictStatValue}>ผู้ใหญ่ ¥1,700 / นักเรียน ¥1,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Passport (เล่นเครื่องเล่นได้ไม่จำกัด)</p>
                <p className={styles.verdictStatValue}>ผู้ใหญ่ ¥6,000 / นักเรียน ¥5,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาที่ควรเผื่อ</p>
                <p className={styles.verdictStatValue}>2–4 ชั่วโมง เข้าชมได้จนถึง 45 นาทีก่อนเวลาปิด</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>การเดินทาง</p>
                <p className={styles.verdictStatValue}>2 นาทีจากสถานีโอไดบะไคฮินโคเอ็น</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ตั๋ว Tokyo Joypolis มีสี่แบบ ตั๋วเข้าอย่างเดียว ผู้ใหญ่ ¥1,700 นักเรียน ¥1,400 Passport ที่รวมค่าเข้าและเล่นเครื่องเล่นได้ไม่จำกัด ¥6,000 และ ¥5,000 Evening Passport ที่ขายตั้งแต่ 15:00 ราคา ¥5,000 และ ¥4,000 และตั๋วกลางคืน 2 ครั้งตั้งแต่ 17:00 ราคา ¥3,100 สำหรับทุกคน ไม่มีบัตรแบบระบุวันและบัตรไม่ขายหมด จึงควรเลือกประเภทบัตรให้เหมาะกับแผนเที่ยว มากกว่ารีบซื้อ และดูตารางส่วนสูงด้านล่างก่อน เพราะ เครื่องเล่น 13 จากทั้งหมด 21 รายการมีข้อกำหนดส่วนสูงขั้นต่ำ และเครื่องเล่นหลักสองรายการกำหนดให้ผู้เล่นสูงอย่างน้อย 130 ซม. ราคาจาก tokyo-joypolis.com เมื่อ {CHECKED}
            </p>
            <KlookLink
              href={PASSPORT_URL}
              target="_blank"
              rel={KLOOK_REL}
              className={styles.verdictBtn}
              style={{ marginTop: "1rem" }}
            >
              ดู Joypolis Passport บน Klook →
            </KlookLink>
          </div>
        </div>

        <KlookSameDayCards
          heading="จองกิจกรรมอื่นสำหรับวันเที่ยวโอไดบะ: teamLab Planets ที่พักริมอ่าว และอินเทอร์เน็ตมือถือ"
          cards={sameDayCards}
          footnote={
            <>
              รอบเข้าชมและราคา ดู{" "}
              <Link href="/th/guides/attractions/teamlab-planets-tickets">คู่มือตั๋ว teamLab Planets</Link>
            </>
          }
        />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>Tokyo Joypolis คืออะไร?</h2>
          <p className={styles.bodyText}>
            Tokyo Joypolis คือสวนสนุกในร่มของ SEGA อยู่ชั้น 3 ถึง 5 ของศูนย์การค้า DECKS Tokyo Beach เลขที่ 1-6-1 Daiba ในโอไดบะ ไม่ใช่สวนสนุกสไตล์ดิสนีย์ และไม่ได้ออกแบบมาให้เป็นแบบนั้น มีเครื่องเล่น 21 อย่าง ได้แก่ รถไฟเหาะในร่ม เครื่องเล่นจำลองฮาล์ฟไพป์ (Halfpipe) กิจกรรมสยองขวัญและไขปริศนาแบบเดินผ่านห้องต่าง ๆ และเครื่องเล่นและกิจกรรมจากผลงานลิขสิทธิ์อีกหลายรายการ ทั้งหมดอยู่ในอาคารเดียวกัน เหนือชั้นเกมอาร์เคด
          </p>
          <p className={styles.bodyText}>
            จึงมีจุดเด่นที่ชัดเจน อยู่ในร่มทั้งหมด เดินจากสถานี 2 นาที ไม่ต้องจองล่วงหน้า และใช้เวลาเพียง 2 ถึง 4 ชั่วโมงโดยไม่ต้องใช้ทั้งวัน สำหรับบ่ายวันฝนตก กลุ่มวัยรุ่น หรือครึ่งหลังของวันเที่ยวโอไดบะ ที่นี่เป็นหนึ่งในสถานที่ในโตเกียวที่จัดเข้าแผนเที่ยวได้ง่ายที่สุด สิ่งที่ต้องพิจารณาคือจะเลือกบัตรแบบใดจากทั้งสี่แบบ และทุกคนในกลุ่มมีส่วนสูงตามข้อกำหนดของเครื่องเล่นหรือไม่
          </p>
          <p className={styles.bodyText}>
            ถ้ากลุ่มของคุณอยากดูโชว์และพบตัวละครมากกว่าเล่นเครื่องเล่น สวนสนุกในร่มขนาดใหญ่อีกแห่งของโตเกียวคือ Sanrio Puroland ที่ทามะเซ็นเตอร์ ต่างจาก Joypolis ตรงที่จำหน่าย Passport แบบระบุวัน และต้องจองรอบเข้าชมด้วย ก่อนเลือกวันให้อ่าน{" "}
            <Link href="/th/guides/attractions/sanrio-puroland-tickets" style={linkStyle}>
              คู่มือตั๋ว Sanrio Puroland
            </Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>Tokyo Joypolis Passport ราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ผู้ใหญ่ ¥6,000 นักเรียน ¥5,000 หรือ Evening Passport ตั้งแต่ 15:00 ราคา ¥5,000 และ ¥4,000 ตารางด้านล่างแสดงบัตร Tokyo Joypolis ทุกประเภท แถวแรกแสดงจำนวนเครื่องเล่นที่ต้องเล่นจึงจะคุ้มกับราคา Passport &ldquo;นักเรียน&rdquo; เป็นประเภทบัตรที่สวนสนุกกำหนด (นักเรียนประถม มัธยมต้น และมัธยมปลาย) และ &ldquo;ผู้ใหญ่&rdquo; คืออายุ 18 ปีขึ้นไป
          </p>
          <Table
            head={["ตั๋ว", "ผู้ใหญ่ (18 ปีขึ้นไป)", "นักเรียน", "รายละเอียด"]}
            rows={priceRows.map((r) => [r.ticket, r.adult, r.child, r.what])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} แหล่งข้อมูลทางการ:{" "}
            {OFFICIAL.map((o, i) => (
              <span key={o.href}>
                {ext(o.href, o.label)}
                {i < OFFICIAL.length - 1 ? ", " : " "}
              </span>
            ))}
            แถวจุดคุ้มทุนคำนวณจากราคาเหล่านี้ เมื่อหักค่าเข้าออกจากราคา Passport จะเหลือค่าเครื่องเล่น ¥4,300 สำหรับผู้ใหญ่และ ¥3,600 สำหรับนักเรียน จึงเริ่มคุ้มเมื่อเล่น 5 เครื่อง (นักเรียน 4 เครื่อง) หากเลือกเครื่องละ ¥1,000 หรือ 7 เครื่อง (นักเรียน 6 เครื่อง) หากเลือกเครื่องละ ¥700 ราคาอาจเปลี่ยนแปลง โปรดตรวจสอบราคาอีกครั้งก่อนซื้อ และสวนสนุกไม่คืนเงินค่าตั๋ว ผู้ที่เข้าฟรีมีสี่กลุ่ม เด็กก่อนวัยเรียนที่สูงไม่ถึง 110 ซม. ผู้ที่อายุ 60 ปีขึ้นไปพร้อมหลักฐานอายุ หญิงตั้งครรภ์ที่แสดงสมุดบันทึกสุขภาพแม่และเด็ก และผู้ถือบัตรประจำตัวคนพิการพร้อมผู้ติดตามไม่เกิน 2 คน ค่าเข้าสถานที่อื่นทั่วญี่ปุ่นพร้อมวันที่ตรวจสอบ ดู{" "}
            <Link href="/th/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              ตารางราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น
            </Link>
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เลือกตั๋ว</span>
          <h2 className={styles.sectionTitle}>Tokyo Joypolis คุ้มไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            คุ้ม ถ้าคุณจะเล่น 5 เครื่องขึ้นไปและทุกคนมีส่วนสูงตามข้อกำหนด ถ้าเล่นแค่สองสามเครื่อง การซื้อบัตรเข้าชมแล้วจ่ายค่าเครื่องเล่นเป็นรายครั้งจะถูกกว่า บัตรรายวันทั้งสี่แบบเหมาะกับใครบ้าง:
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={PASSPORT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Joypolis Passport บน Klook →
            </KlookLink>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูบัตรเข้าชมอย่างเดียว →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เกณฑ์ส่วนสูง</span>
          <h2 className={styles.sectionTitle}>เครื่องเล่นไหนมีข้อจำกัดส่วนสูง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เครื่องเล่น 13 จากทั้งหมด 21 รายการมีข้อกำหนดส่วนสูงขั้นต่ำ และ 2 รายการมีข้อกำหนดส่วนสูงสูงสุดด้วย ควรดูตารางนี้ก่อนซื้อ Passport นักเรียนราคา ¥5,000 ให้เด็กที่สูง 105 ซม. และเป็นเหตุผลที่ควรดูเกณฑ์เข้าฟรี 110 ซม. อีกครั้ง เพราะเป็นข้อกำหนดส่วนสูงขั้นต่ำที่ใช้มากที่สุดในสวนสนุกด้วย
          </p>
          <Table head={["ข้อกำหนดส่วนสูง", "เครื่องเล่น", "ข้อควรรู้"]} rows={heightRows.map((r) => [r.limit, r.rides, r.note])} />
          <p className={styles.bodyText} style={noteStyle}>
            ข้อกำหนดทั้งหมดข้างต้นอ้างอิงจากหน้ารายละเอียดเครื่องเล่นแต่ละรายการบน tokyo-joypolis.com เมื่อ {CHECKED} เครื่องเล่นคอลแลบจะหมุนเวียนเปลี่ยนไป ถ้าไปเพราะเครื่องเล่นใดเครื่องหนึ่ง ให้ตรวจสอบรายชื่อเครื่องเล่นที่เปิดให้บริการในวันที่จะไป
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ผู้ใหญ่</span>
          <h2 className={styles.sectionTitle}>Joypolis เหมาะกับผู้ใหญ่ไหม?</h2>
          <p className={styles.bodyText}>
            เหมาะ เครื่องเล่นชื่อดังสองรายการของสวนสนุก Gekion Live Coaster และ Halfpipe Tokyo กำหนดให้ผู้เล่นสูงอย่างน้อย 130 ซม. และ Storm-G กำหนดส่วนสูงผู้เล่น 140 ถึง 200 ซม. เครื่องเล่นอื่น ๆ ก็เน้นวัยรุ่นและผู้ใหญ่เช่นกัน ทั้งเกมยิงอย่าง House of the Dead และ LASER SHOOTING ISSEN บ้านผีสิงซาดาโกะแบบเดินผ่าน และ MURDER LODGE เครื่องเล่นแนวสยองขวัญที่ใช้ระบบเสียง 3D ที่ไม่รับเด็กอายุต่ำกว่า 7 ปี Passport ผู้ใหญ่ราคา ¥6,000 ผู้ที่อายุ 60 ปีขึ้นไปเข้าฟรีเมื่อแสดงหลักฐานอายุ และอัปเกรดเป็น Passport ในสวนสนุกได้ในราคา ¥4,300 ข้อมูลจาก tokyo-joypolis.com เมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เวลาเปิดและการเดินทาง</span>
          <h2 className={styles.sectionTitle}>ไป Tokyo Joypolis อย่างไร?</h2>
          <p className={styles.bodyText}>
            นั่งสาย Yurikamome ไปสถานีโอไดบะไคฮินโคเอ็น เดิน 2 นาที หรือสาย Rinkai ไปสถานีโตเกียวเทเลพอร์ต เดิน 5 นาที รายละเอียดเส้นทางทั้งหมดอยู่ท้ายหัวข้อนี้
          </p>
          <h2 className={styles.sectionTitle}>ต้องใช้เวลาที่ Joypolis นานแค่ไหน?</h2>
          <p className={styles.bodyText}>
            เผื่อไว้ 2 ถึง 4 ชั่วโมงตามที่หน้าสินค้า Klook แนะนำ และไปถึงอย่างน้อย 90 นาทีก่อนปิด Joypolis ไม่มีเวลาเปิดปิดตายตัว เว็บไซต์ทางการประกาศเวลาเปิดปิดเป็นช่วง ๆ ผ่านปฏิทิน และระบุชัดว่าอาจเปลี่ยนโดยไม่แจ้งล่วงหน้า วิธีที่ตรงที่สุดจึงเป็นการเช็กเวลาเปิดปิดของวันที่จะไป แทนการเชื่อตัวเลขบนเว็บไซต์อื่น รวมถึงหน้านี้ กฎสองข้อใช้ทุกวัน <strong>เข้าชมได้จนถึง 45 นาทีก่อนเวลาปิด</strong> และกลับเข้าชมได้จนถึง 45 นาทีก่อนเวลาปิดเช่นกัน โดยหน้าภาษาอังกฤษของทางการระบุว่าผู้ถือบัตร Joypolis ออกและกลับเข้าได้ไม่จำกัดครั้งในวันที่ออกบัตร
          </p>
          <p className={styles.bodyText}>
            เวลาปิดยังเป็นตัวกำหนดเวลาเริ่มขายบัตรช่วงเย็นด้วย วันปกติ Evening Passport เริ่มขาย 15:00 และตั๋วกลางคืน 2 ครั้งเริ่ม 17:00 ในวันที่ปิด 22:00 จะเลื่อนเป็น 16:00 และ 18:00 ถ้าวางแผนใช้ตั๋วเย็น ให้ดูปฏิทินเป็นอย่างแรก
          </p>
          <p className={styles.bodyText}>
            การเดินทางไม่ยาก หน้าการเดินทางของผู้ให้บริการระบุสาย Yurikamome ไปสถานีโอไดบะไคฮินโคเอ็น เดินประมาณ 2 นาที หรือสาย Rinkai ไปสถานีโตเกียวเทเลพอร์ต ประมาณ 5 นาที จากชิมบาชิถึงโอไดบะไคฮินโคเอ็นประมาณ 13 นาที จากสถานีโตเกียวผ่านชิมบาชิประมาณ 23 นาที จากโทโยสุประมาณ 18 นาที ส่วนชิบุยะ ชินจูกุ และอิเคบุกุโระ ประมาณ 18, 23 และ 29 นาทีด้วยสาย Rinkai ทางสวนสนุกขอความร่วมมือให้เดินทางด้วยขนส่งสาธารณะ ทั้งหมดตรวจสอบเมื่อ {CHECKED}{" "}
            <Link href="/guides/transport/tokyo-transportation" hrefLang="en" style={linkStyle}>
              คู่มือการเดินทางในโตเกียว (ภาษาอังกฤษ)
            </Link>{" "}
            อธิบายการใช้สาย Yurikamome และ Rinkai กับบัตร IC และพาส และควรรู้ว่า{" "}
            <Link href="/th/guides/attractions/tokyo-subway-ticket" style={linkStyle}>
              Tokyo Subway Ticket
            </Link>{" "}
            ใช้กับทั้งสองสายไม่ได้
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>วิธีจองตั๋ว Tokyo Joypolis</h2>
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
            <KlookLink href={PASSPORT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดู Passport บน Klook →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="จองบัตร Joypolis แล้วใช่ไหม? เตรียมอินเทอร์เน็ตมือถือก่อนเดินทาง" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วันเที่ยวโอไดบะ</span>
          <h2 className={styles.sectionTitle}>เที่ยว teamLab Planets และ Joypolis ในวันเดียวได้ไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ได้ ทั้งสองแห่งเดินทางด้วยรถไฟสายยูริคาโมเมะได้ ช่วงเช้าเที่ยว Planets ตั้งแต่ 15:00 เล่น Joypolis ด้วย Evening Passport และช่วงค่ำไปชมวิวริมอ่าวโอไดบะ มีเพียง Planets เท่านั้นที่ต้องจองรอบเข้าชม
          </p>
          <Table head={["เวลา", "ทำอะไร", "ตั๋ว"]} rows={comboRows.map((r) => [r.when, r.what, r.ticket])} />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} แหล่งข้อมูลทางการ: {ext("https://tokyo-joypolis.com/ticket/", "ตั๋ว Tokyo Joypolis")},{" "}
            {ext("https://www.teamlab.art/e/planets/", "เวลาเปิดและการเดินทาง teamLab Planets")} และ{" "}
            {ext("https://teamlabplanets.dmm.com/en", "เว็บไซต์จำหน่ายบัตรอย่างเป็นทางการ")},{" "}
            {ext("https://www.tptc.co.jp/park/01_02", "สวนสาธารณะริมทะเลโอไดบะ")} ราคาผู้ใหญ่ของ teamLab เปลี่ยนตามวันและรอบ สำหรับข้อมูลการล่องเรือ ดู{" "}
            <Link href="/guides/attractions/tokyo-bay-cruise" hrefLang="en" style={linkStyle}>
              คู่มือล่องเรืออ่าวโตเกียว (ภาษาอังกฤษ)
            </Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASSPORT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Joypolis Passport บน Klook →
            </KlookLink>
            <KlookLink href={SUNSET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ล่องเรือชมพระอาทิตย์ตกที่อ่าวโตเกียว →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ส่วนที่เหลือของวัน</span>
          <h2 className={styles.sectionTitle}>วันนั้นทำอะไรที่โอไดบะได้อีก?</h2>
          <p className={styles.bodyText}>
            เที่ยว Joypolis 2 ถึง 4 ชั่วโมงก็ยังเหลือเวลาเกือบทั้งวัน และเพราะออกและกลับเข้าได้ จึงจัด Joypolis เป็นเพียงช่วงหนึ่งของวันได้ ไม่ต้องอยู่ทั้งวัน กิจกรรมที่จัดคู่กันได้ดีที่สุดคือกิจกรรมริมอ่าว เรือล่องอ่าวโตเกียวออกจากริมอ่าวโอไดบะและท่าเรือฮิโนเดะที่อยู่ไม่ไกล และรอบเย็นเข้ากับแผนที่ใช้ Evening Passport ตั้งแต่ 15:00 ได้พอดี{" "}
            <Link href="/guides/attractions/tokyo-bay-cruise" hrefLang="en" style={linkStyle}>
              คู่มือล่องเรืออ่าวโตเกียว (ภาษาอังกฤษ)
            </Link>{" "}
            อธิบายความต่างของเรือสองแบบที่ต่างกันมากแต่ค้นเจอด้วยคำค้นเดียวกัน พร้อมเวลาออกเรือและราคาทางการ
          </p>
          <p className={styles.bodyText}>
            มีเรื่องหนึ่งที่ควรเข้าใจให้ถูก เพราะยังมีคนเดินทางไปผิดย่าน <strong>teamLab Borderless ไม่ได้อยู่ที่โอไดบะแล้ว</strong> ปิดที่โอไดบะและเปิดใหม่ที่อาซาบุไดฮิลส์ การไปทั้ง Joypolis และ teamLab ในวันเดียวจึงต้องไปสองย่านและนั่งรถไฟสองต่อ{" "}
            <Link href="/th/guides/attractions/teamlab-borderless-tickets" style={linkStyle}>
              คู่มือตั๋ว teamLab Borderless
            </Link>{" "}
            มีที่ตั้งปัจจุบัน รอบเข้าชม และราคา teamLab อีกแห่งในโตเกียวคือ Planets อยู่บนสาย Yurikamome ที่คุณนั่งไปโอไดบะ เดิน 3 นาทีจากทางออก 1A สถานีชินโทโยสุ ตามข้อมูลของ teamLab และ{" "}
            <Link href="/th/guides/attractions/teamlab-planets-tickets" style={linkStyle}>
              คู่มือตั๋ว teamLab Planets
            </Link>{" "}
            มีรอบเข้าชมและเว็บไซต์จำหน่ายบัตรอย่างเป็นทางการ อีกแห่งหนึ่งคือ Madame Tussauds Tokyo ซึ่งอยู่ในอาคาร DECKS เดียวกับ Joypolis และมักขายเป็นตั๋วคอมโบด้วยกัน ระบุบนเว็บไซต์ทางการว่าปิดให้บริการเมื่อ 30 กันยายน 2026 ตั๋วคอมโบนั้นจึงไม่มีแล้ว
          </p>
          <p className={styles.bodyText}>
            หากต้องการจัด Joypolis ไว้ในทริปสั้น{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en" style={linkStyle}>
              แผนเที่ยวโตเกียว 3 วัน (ภาษาอังกฤษ)
            </Link>{" "}
            แนะนำวิธีจัดช่วงบ่ายริมอ่าวโดยไม่กระทบสองที่ที่ต้องจองรอบเข้าชม และ{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" hrefLang="en" style={linkStyle}>
              สิ่งที่ต้องทำในโตเกียว (ภาษาอังกฤษ)
            </Link>{" "}
            แบ่งสถานที่ในโตเกียวเป็นกลุ่มที่ต้องจองล่วงหน้าหลายสัปดาห์ และกลุ่มที่เข้าได้โดยไม่ต้องจอง Joypolis อยู่ในกลุ่มหลังอย่างชัดเจน
          </p>
        </section>

        <KlookTripPrep
          label="จองสำหรับวันเดียวกัน"
          heading="วันเที่ยวโอไดบะ มีอะไรน่าจองอีกบ้าง?"
          intro="เที่ยว Joypolis 2 ถึง 4 ชั่วโมงก็ยังเหลือช่วงเย็น และกิจกรรมริมอ่าวคือตัวเลือกที่เหมาะที่สุด"
          items={tripPrepItems}
        />

        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="ตั๋ว Tokyo Joypolis: คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="ส่วนที่เหลือของวันเที่ยวโอไดบะ"
          intro="ล่องเรืออ่าวโตเกียวสองรายการที่ออกจากฝั่งโอไดบะและฮิโนเดะ และทัวร์รถบัสชมเมือง สำหรับช่วงก่อนและหลัง Joypolis ราคา Klook เปลี่ยนตามวัน เปิดหน้าสินค้าเพื่อดูราคาและจุดขึ้นเรือในวันที่คุณไป"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/legoland-japan-tickets", title: "ตั๋ว LEGOLAND Japan (2026): ราคา เวลาเปิด คุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/ghibli-park-tickets", title: "ตั๋ว Ghibli Park (2026): ราคา วันเปิดขาย และวิธีซื้อจากต่างประเทศ (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/teamlab-planets-tickets", title: "ตั๋ว teamLab Planets: ราคา เวลาเปิด และวิธีจอง" },
            { href: "/guides/attractions/tokyo-bay-cruise", title: "ล่องเรืออ่าวโตเกียว (2026): ยากาตะบุเนะกับ Symphony เวลาและราคา (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/teamlab-borderless-tickets", title: "ตั๋ว teamLab Borderless: ราคา วิธีจอง และรอบเข้าชม" },
            { href: "/th/guides/attractions/sanrio-puroland-tickets", title: "ตั๋ว Sanrio Puroland 2026: ราคา PUROPASS ซื้อออนไลน์หรือหน้างาน" },
            { href: "/guides/attractions/fuji-q-highland-tickets", title: "ตั๋ว Fuji-Q Highland (2026): ราคา Free Pass และการเดินทาง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "แผนเที่ยวโตเกียว 3 วัน (2026): จองอะไร ตามลำดับไหน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "สิ่งที่ต้องทำในโตเกียว (2026): จองล่วงหน้าหรือเดินเข้าได้เลย (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: 24 ชม. ¥1,000, 48 ชม. ¥1,500, 72 ชม. ¥2,000" },
            { href: "/guides/transport/tokyo-transportation", title: "การเดินทางในโตเกียว (2026): รถไฟ รถไฟใต้ดิน และบัตร IC (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>ซื้อตั๋วที่เหมาะ ไม่ใช่ตั๋วแรกที่เห็น</h2>
            <p className={styles.ctaBannerDesc}>
              ที่นี่ไม่มีบัตรแบบระบุวันและบัตรไม่ขายหมด คำถามเดียวคือจะซื้อสินค้าแบบไหนในสี่แบบ ที่ Klook ชำระเงินผ่านหน้าเว็บภาษาไทยได้ รับบัตรต่างประเทศ และให้ QR code สำหรับทางเข้า ก่อนจ่ายเงินให้ตรวจสอบเงื่อนไขการยกเลิกสำหรับวันเข้าชมที่เลือก
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={PASSPORT_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู Joypolis Passport บน Klook →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
