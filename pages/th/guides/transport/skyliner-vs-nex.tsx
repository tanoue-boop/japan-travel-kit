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
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  keiseiSkylinerUrl,
  luggageDeliveryCards,
  naritaExpressRoundTripUrl,
  skylinerVsNexSameDayCards,
  skylinerVsNexSameDayPrep,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Thai edition of /guides/transport/skyliner-vs-nex, as of 2026-12-14 (task jtk-20261214-TR02).
// Same sections, tables, FAQ (9) and Klook CTAs as the English page, in the same order. Every fare,
// time, date and source is the English page's (keisei.co.jp, jreast.co.jp, japanrailpass.net,
// limousinebus.co.jp); nothing added. Title terms: Skyliner หรือ N'EX เปรียบเทียบ and
// เดินทางจากสนามบินนาริตะเข้าโตเกียว, as Thai results write them.
// Klook ad id: data/klook-adids.json had no spare on 14 Dec 2026, so the page publishes on ?aid=119070.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/skyliner-vs-nex";
const TITLE = "Skyliner หรือ N'EX เปรียบเทียบ 2026: เดินทางจากสนามบินนาริตะเข้าโตเกียว ราคาและเวลา";
const H1_LINE = "Skyliner หรือ N'EX เปรียบเทียบ:";
const H1_REST = "เดินทางจากสนามบินนาริตะเข้าโตเกียว แบบไหนเร็วกว่าและถูกกว่า (2026)";
const DESC =
  "Skyliner หรือ N'EX: Skyliner ¥2,580 ถึงอุเอโนะ 41 นาที ส่วน N'EX ถึงสถานีโตเกียว ¥3,140 ใช้เวลา 53 นาที ไปชินจูกุ ¥3,330 เทียบราคา เวลา และสถานีที่จอดในตารางเดียว";

const CHECKED_ISO = "2026-11-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const SKYLINER_CHECKED_ISO = "2026-12-07";
const NEX_CHECKED_ISO = "2026-12-07";
const NEX_CHECKED = dateLabel(NEX_CHECKED_ISO, LOCALE);
const BUS_CHECKED = dateLabel("2026-10-22", LOCALE);
const KEISEI_TICKET_URL = "https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/skyliner/ticket.php";
const KEISEI_DISCOUNT_URL = "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/tickets/coupon.php";
const JR_NEX_TICKETS_URL = "https://www.jreast.co.jp/en/multi/nex/tickets/";

const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;

const compareRows = [
  {
    feature: "ถ้าโรงแรมอยู่ใกล้",
    skyliner: "อุเอโนะหรือนิปโปริ ไม่ต้องเปลี่ยนขบวน ส่วนอาซากุสะและฝั่งตะวันออกของโตเกียว ต้องต่อรถอีกช่วงสั้น ๆ",
    nex: "สถานีโตเกียว ชินางาวะ ชิบุยะ ชินจูกุ หรือโยโกฮาม่า ไม่ต้องเปลี่ยนขบวน และใช้ JR Pass นั่งได้โดยไม่เสียเงินเพิ่ม",
  },
  { feature: "ผู้ให้บริการ", skyliner: "Keisei Electric Railway (รถไฟเอกชน)", nex: "JR East" },
  {
    feature: "ค่าโดยสารเที่ยวเดียวสำหรับผู้ใหญ่",
    skyliner: "¥2,580 (ค่าโดยสาร ¥1,280 + ตั๋ว Liner (ค่าที่นั่ง Skyliner) ¥1,300) ใช้บัตร IC ¥2,567",
    nex: "โตเกียว ¥3,140 ชินางาวะ ชิบุยะ ชินจูกุ ¥3,330 โยโกฮาม่า ¥4,480 (ตู้โดยสารชั้นปกติ)",
  },
  {
    feature: "ส่วนลดสำหรับนักท่องเที่ยว",
    skyliner: "Skyliner Discount Ticket ซื้อออนไลน์: เที่ยวเดียว ¥2,310 ไป-กลับ ¥4,500",
    nex: "N'EX TOKYO Round Trip Ticket: ¥5,200 นั่งได้ 2 เที่ยวภายใน 14 วัน (ผู้ถือหนังสือเดินทางต่างชาติ)",
  },
  {
    feature: "ระยะเวลาเดินทางที่สั้นที่สุดตามที่ประกาศ",
    skyliner: "อาคารผู้โดยสาร 2·3 → นิปโปริ 36 นาที ถึงอุเอโนะ 41 นาที",
    nex: "สนามบินนาริตะ → สถานีโตเกียว 53 นาที",
  },
  {
    feature: "สถานีที่ไปถึงโดยไม่ต้องเปลี่ยนขบวน",
    skyliner: "นิปโปริและเคเซอุเอโนะเท่านั้น",
    nex: "โตเกียว ชินางาวะ ชิบุยะ ชินจูกุ ส่วนขบวนที่ไปโอฟุนะจอดมูซาชิโคสุงิ โยโกฮาม่า โทสึกะ โอฟุนะด้วย",
  },
  {
    feature: "จำนวนขบวน",
    skyliner: "ชั่วโมงละ 3 ขบวน (Keisei)",
    nex: "ไม่ได้ระบุในหน้าของ JR East ที่ตรวจสอบ ให้ดูตารางเวลาเมื่อจอง",
  },
  {
    feature: "ที่นั่ง",
    skyliner: "ทุกที่นั่งเป็นแบบระบุที่นั่ง",
    nex: "มีทั้งแบบระบุที่นั่งและแบบไม่ระบุที่นั่งในราคาเดียวกัน ผู้ถือตั๋วแบบไม่ระบุที่นั่งนั่งที่นั่งว่างในตู้โดยสารชั้นปกติได้",
  },
  {
    feature: "สัมภาระขนาดใหญ่",
    skyliner: "มีพื้นที่วางสัมภาระทุกตู้ (กว้าง 1.52 ม.) พร้อมกล้องวงจรปิด",
    nex: "มีพื้นที่วางสัมภาระขนาดใหญ่โดยไม่ต้องจอง ใช้ตามลำดับก่อนหลัง และมีชั้นวางเหนือศีรษะ",
  },
  { feature: "Wi-Fi ฟรี", skyliner: "มี (KEISEI FREE Wi-Fi)", nex: "มี" },
  { feature: "ปลั๊กไฟ", skyliner: "ทุกที่นั่ง", nex: "ทุกที่นั่ง" },
  {
    feature: "JR Pass",
    skyliner: "ใช้ไม่ได้ เป็นรถไฟเอกชน ต้องจ่ายเต็มราคา",
    nex: "ใช้ได้ จองที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติได้โดยไม่เสียเงินเพิ่ม",
  },
  { feature: "เปิดขาย", skyliner: "1 เดือนก่อนวันเดินทาง", nex: "1 เดือนก่อนวันเดินทาง" },
];

const alternativeRows = [
  {
    option: "Keisei Skyliner",
    time: "นิปโปริ 36 นาที อุเอโนะ 41 นาที",
    fare: "¥2,580 (ส่วนลดออนไลน์ ¥2,310)",
    note: "เดินทางเข้าโตเกียวฝั่งตะวันออกได้เร็วที่สุด มีที่นั่งแน่นอน",
    checked: CHECKED,
  },
  {
    option: "Narita Express (N'EX)",
    time: "ถึงสถานีโตเกียวเร็วสุด 53 นาที",
    fare: "โตเกียว ¥3,140 ชินจูกุ ชิบุยะ ¥3,330 ไป-กลับ ¥5,200",
    note: "รถไฟแบบเดียวที่ไปโตเกียวฝั่งตะวันตกและโยโกฮาม่าได้โดยไม่ต้องเปลี่ยนขบวน",
    checked: CHECKED,
  },
  {
    option: "Keisei Access Express",
    time: "ถึงอาซากุสะ 50 นาที",
    fare: "จ่ายแค่ค่าโดยสารพื้นฐาน ไม่ต้องซื้อตั๋ว Liner ¥1,300",
    note: "ใช้สาย Narita Sky Access เดียวกับ Skyliner ที่นั่งแบบรถไฟชานเมืองทั่วไป",
    checked: CHECKED,
  },
  {
    option: "รถบัสลีมูซีนสนามบิน",
    time: "ถึงสถานีโตเกียว 1 ชม. 40 นาทีตามตารางเวลา",
    fare: "สถานีโตเกียว ¥3,100 ชินจูกุหรือชิบุยะ ¥3,600",
    note: "ฝากสัมภาระไว้ใต้ท้องรถได้ 2 ใบ จอดที่โรงแรม ขึ้นกับสภาพการจราจร",
    checked: BUS_CHECKED,
  },
];

const destinationRows = [
  { dest: "อุเอโนะ", pick: "Skyliner", note: "สถานีปลายทาง: 41 นาทีจากอาคารผู้โดยสาร 2·3 ไม่ต้องเปลี่ยนขบวน" },
  {
    dest: "อาซากุสะ",
    pick: "Access Express (หรือ Skyliner + รถไฟใต้ดิน)",
    note: "Access Express ของ Keisei ถึงอาซากุสะใน 50 นาทีโดยไม่ต้องเปลี่ยนขบวนและไม่ต้องจ่ายค่าตั๋ว Liner",
  },
  {
    dest: "สถานีโตเกียว",
    pick: "N'EX",
    note: "53 นาทีโดยไม่ต้องเปลี่ยนขบวน Keisei ระบุว่าการเดินทางด้วย Skyliner + JR ใช้เวลา 47 นาที แต่ไม่รวมเวลาเปลี่ยนขบวนที่นิปโปริ",
  },
  { dest: "ชินจูกุ", pick: "N'EX", note: "ถึงชินจูกุได้โดยไม่ต้องเปลี่ยนขบวน ¥3,330 ส่วน Skyliner ต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ" },
  {
    dest: "ชิบุยะ",
    pick: "N'EX",
    note: "ถึงชิบุยะได้โดยไม่ต้องเปลี่ยนขบวน ¥3,330 ตามตัวเลขของ Keisei Skyliner + JR ใช้ 64 นาที ยังไม่รวมเวลาเปลี่ยนขบวน",
  },
  {
    dest: "อิเคบุคุโระ",
    pick: "Skyliner + JR",
    note: "N'EX ไม่จอดที่นี่ Keisei ระบุว่าการเดินทางด้วย Skyliner + JR ใช้เวลา 48 นาที ไม่รวมเวลาเปลี่ยนขบวน",
  },
  {
    dest: "โยโกฮาม่า",
    pick: "N'EX",
    note: "N'EX ขบวนที่ไปโอฟุนะจอดที่โยโกฮาม่า ¥4,480 ส่วน Skyliner ไม่ใช่ตัวเลือกที่เทียบได้สำหรับเส้นทางนี้",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Skyliner หรือ N'EX แบบไหนเร็วกว่า?",
    a: `Skyliner ใช้เวลาน้อยกว่าเมื่อเดินทางไปสถานีที่รถจอด: Keisei ระบุว่าจากอาคารผู้โดยสาร 2·3 ของสนามบินนาริตะถึงนิปโปริเร็วสุด 36 นาที และถึงเคเซอุเอโนะ 41 นาที มีชั่วโมงละ 3 ขบวน ส่วน Narita Express (N'EX) ขบวนที่เร็วที่สุดของ JR East ใช้เวลา 53 นาทีจากสนามบินนาริตะถึงสถานีโตเกียว ถ้าไปสถานีโตเกียว ชินจูกุ ชิบุยะ หรือโยโกฮาม่า N'EX ไปถึงโดยไม่ต้องเปลี่ยนขบวน แต่ Skyliner ต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ เวลาที่ประหยัดได้จึงอาจต้องใช้ไปกับการเปลี่ยนขบวน ตรวจสอบที่ keisei.co.jp และ jreast.co.jp เมื่อ ${NEX_CHECKED}`,
  },
  {
    q: "จากนาริตะ N'EX หรือ Skyliner แบบไหนดีกว่า?",
    a: `ขึ้นกับสถานีที่คุณจะไป: อุเอโนะและนิปโปรินั่ง Skyliner ส่วนสถานีโตเกียว ชินจูกุ ชิบุยะ และโยโกฮาม่านั่ง N'EX หากเดินทางไปสถานีใดสถานีหนึ่งจากสองสถานีที่ Skyliner จอด Skyliner จะเร็วกว่า: Keisei ระบุว่าจากอาคารผู้โดยสาร 2·3 ของสนามบินนาริตะถึงนิปโปริ 36 นาที และถึงเคเซอุเอโนะ 41 นาที ส่วน JR East ระบุว่า Narita Express (N'EX มักเขียนว่า NEX) จากสนามบินนาริตะถึงสถานีโตเกียวใช้ 53 นาที ถ้าไปสถานีโตเกียว ชินจูกุ ชิบุยะ หรือโยโกฮาม่า N'EX ไปถึงโดยไม่ต้องเปลี่ยนขบวน แต่ Skyliner ต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ Keisei ระบุว่าการเดินทางถึงสถานีโตเกียวด้วย Skyliner + JR ใช้เวลา 47 นาที ไม่รวมเวลาเปลี่ยนขบวน JR East ไม่ได้ระบุระยะเวลาเดินทางด้วย N'EX ไปชินจูกุหรือชิบุยะเป็นค่าเดียว ตัวเลข 36, 41 และ 53 นาทีตรวจสอบที่ keisei.co.jp และ jreast.co.jp เมื่อ ${NEX_CHECKED} ส่วนตัวเลข Skyliner + JR ตรวจสอบที่หน้าเส้นทางของ Keisei เมื่อ ${CHECKED}`,
  },
  {
    q: "Skyliner หรือ N'EX แบบไหนถูกกว่า?",
    a: `สำหรับการเดินทางเที่ยวเดียว Skyliner ถูกกว่า: ถึงอุเอโนะหรือนิปโปริ ¥2,580 หรือ ¥2,310 เมื่อใช้ส่วนลดออนไลน์ของ Keisei ส่วน N'EX ถึงสถานีโตเกียว ¥3,140 และถึงชินจูกุหรือชิบุยะ ¥3,330 ถ้าเป็นผู้ถือหนังสือเดินทางต่างชาติและซื้อตั๋วไป-กลับ ส่วนต่างของค่าโดยสารจะลดลง: ตั๋วไป-กลับออนไลน์ของ Keisei ราคา ¥4,500 ส่วน N'EX TOKYO Round Trip Ticket ของ JR East ราคา ¥5,200 ใช้เดินทางจากสนามบินเข้าเมือง 1 เที่ยว และจากเมืองกลับสนามบิน 1 เที่ยว ภายใน 14 วัน ขึ้นลงที่สถานี JR ใดก็ได้ในเขตโตเกียวที่กำหนด ถ้าโรงแรมอยู่ฝั่งตะวันตก หากนั่ง Skyliner ต้องจ่ายค่าโดยสาร JR หรือรถไฟใต้ดินจากนิปโปริเพิ่ม ซึ่งตั๋ว N'EX รวมไว้แล้ว ตรวจสอบราคาที่ keisei.co.jp และ jreast.co.jp เมื่อ ${NEX_CHECKED}`,
  },
  {
    q: "JR Pass ใช้กับ N'EX ได้ไหม?",
    a: `ได้ หน้าที่ระบุขอบเขตการใช้ JAPAN RAIL PASS ระบุว่าใช้กับรถไฟด่วนพิเศษทุกขบวนของกลุ่ม JR ได้ และ Narita Express เป็นรถไฟด่วนพิเศษของ JR East ที่ไม่อยู่ในข้อยกเว้น JR East ระบุว่าผู้ถือพาสจองที่นั่งในตู้โดยสารชั้นปกติได้โดยไม่เสียเงินเพิ่ม แต่ไม่รวม Green Car ส่วน Skyliner เป็นรถไฟของ Keisei ซึ่งเป็นรถไฟเอกชน JR Pass จึงใช้ไม่ได้ ตั้งแต่ 1 ตุลาคม 2026 พาสชั้นปกติ 7 วันราคา ¥50,000 เมื่อซื้อจากเว็บไซต์ทางการ และ ¥53,000 เมื่อซื้อผ่านตัวแทนในต่างประเทศ ตรวจสอบที่ japanrailpass.net และ jreast.co.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "ต้องจอง Skyliner ล่วงหน้าไหม?",
    a: `ต้องมีตั๋วแบบระบุที่นั่งก่อนขึ้นรถ เพราะ Skyliner ของ Keisei เป็นรถไฟที่ทุกที่นั่งเป็นแบบระบุที่นั่ง แต่ไม่จำเป็นต้องซื้อก่อนเดินทางมาญี่ปุ่น เปิดจำหน่ายตั๋ว 1 เดือนก่อนวันเดินทาง และ Keisei ขายที่เคาน์เตอร์ตั๋ว Skyliner ในสถานีสนามบินในวันเดินทางด้วย การซื้อล่วงหน้าทำให้ได้ราคาออนไลน์ ¥2,310 แทน ¥2,580 และไม่ต้องต่อคิวที่เคาน์เตอร์ Skyliner มีชั่วโมงละ 3 ขบวน ถ้าขบวนหนึ่งขายหมด โดยทั่วไปก็แค่รอขบวนถัดไป ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ไปชินจูกุ นั่ง Skyliner หรือ N'EX?",
    a: `N'EX ถึงสถานีชินจูกุได้โดยไม่ต้องเปลี่ยนขบวน ค่าโดยสารตู้โดยสารชั้นปกติ ¥3,330 Skyliner สิ้นสุดที่สถานีอุเอโนะ หากจะไปชินจูกุจึงต้องขนสัมภาระไปต่อรถไฟ JR ที่นิปโปริ ถ้าคุณมี N'EX TOKYO Round Trip Ticket (¥5,200) ในเที่ยวกลับไปสนามบินนาริตะ ขึ้นรถไฟจากสถานีอื่นได้ เช่น ขึ้นที่สถานีโตเกียวแทนชินจูกุ JR East ไม่ได้ระบุระยะเวลาเดินทางนาริตะ–ชินจูกุเป็นค่าเดียวในหน้า N'EX ให้ดูตารางเวลาของขบวนที่คุณจะนั่ง ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "วิธีที่ถูกที่สุดจากนาริตะเข้าโตเกียวคืออะไร?",
    a: `ถ้าเป็นรถไฟ คือ Access Express ของ Keisei: ใช้สาย Narita Sky Access เดียวกับ Skyliner แต่ไม่ต้องซื้อตั๋ว Liner ¥1,300 และถึงอาซากุสะใน 50 นาทีโดยไม่ต้องเปลี่ยนขบวน ข้อแลกเปลี่ยนคือที่นั่งแบบรถไฟชานเมืองทั่วไป ไม่รับประกันว่าจะมีที่นั่งและไม่มีพื้นที่วางสัมภาระโดยเฉพาะ หากต้องการให้มีที่นั่งแน่นอน ตัวเลือกที่ถูกที่สุดคือ Skyliner ราคา ¥2,310 ด้วยส่วนลดออนไลน์ของ Keisei รถบัสลีมูซีนสนามบินถึงสถานีโตเกียว ¥3,100 และถึงชินจูกุ ¥3,600 (ตรวจสอบเมื่อ ${BUS_CHECKED}) แพงกว่ารถไฟทั้งสองแบบ แต่ฝากสัมภาระไว้ใต้ท้องรถได้`,
  },
  {
    q: "ใช้ N'EX TOKYO Round Trip Ticket นั่งจากโตเกียวไปนาริตะก่อนได้ไหม?",
    a: `ไม่ได้ JR East ระบุว่าเที่ยวแรกต้องเดินทางจากสนามบินนาริตะ → เขตโตเกียว และเที่ยวที่สองต้องเดินทางจากเขตโตเกียว → สนามบินนาริตะ ภายใน 14 วัน สลับลำดับไม่ได้ สถานีที่ลงในเที่ยวแรกกับสถานีที่ขึ้นในเที่ยวที่สองไม่จำเป็นต้องเป็นสถานีเดียวกัน คุณจึงลงที่ชินจูกุแล้วขากลับขึ้นที่สถานีโตเกียวได้ และเปลี่ยนไปขึ้นรถไฟ JR ขบวนอื่นในเขตนั้นได้โดยไม่ต้องออกจากประตูตรวจตั๋ว แลกรับตั๋วได้เฉพาะที่สถานีรถไฟในอาคารผู้โดยสาร 1 หรืออาคารผู้โดยสาร 2·3 ของสนามบินนาริตะ โดยแสดงหนังสือเดินทาง ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "หากเที่ยวบินล่าช้าจนขึ้นรถไฟขบวนที่จองไว้ไม่ทัน จะทำอย่างไร?",
    a: `สำหรับ N'EX JR East ระบุว่ายกเลิกการจองและจองใหม่ทางออนไลน์ได้ก่อนรถไฟออก และหากขึ้นขบวนที่จองไว้ไม่ทัน ยังนั่ง N'EX ขบวนถัดไปในวันเดียวกันได้โดยนั่งในที่นั่งว่าง โดยต้องลุกให้ผู้ที่จองที่นั่งนั้นเมื่อผู้จองมาถึง สำหรับ Skyliner หน้าเว็บไซต์ของ Keisei ที่ตรวจสอบไม่ได้ระบุเงื่อนไขกรณีขึ้นขบวนที่จองไว้ไม่ทัน ให้สอบถามที่เคาน์เตอร์ Skyliner ในสถานีสนามบินก่อนขึ้นรถ การจองที่นั่งของรถไฟทั้งสองแบบเป็นการจองสำหรับขบวนที่ระบุ เที่ยวบินที่อาจล่าช้าจึงเป็นเหตุผลหลักที่ควรเผื่อเวลาเมื่อจอง ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const sameDayCards = [
  withKlookLocale(skylinerVsNexSameDayCards[0], LOCALE, {
    kind: "โรงแรม",
    label: "โรงแรมย่านอุเอโนะและอาซากุสะ",
    ctaLabel: "ดูราคาโรงแรมย่านอุเอโนะ →",
    why: "หากเดินทางด้วย Skyliner พื้นที่นี้อยู่ฝั่งที่รถไฟวิ่งไปถึง Keisei ระบุว่าจากอาคารผู้โดยสาร 2·3 ของสนามบินนาริตะถึงอุเอโนะ 41 นาที",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[1], LOCALE, {
    kind: "พาส",
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชั่วโมง)",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    why: "ตั๋วรถไฟสนามบินทั้งสองแบบใช้กับรถไฟใต้ดิน Tokyo Metro และ Toei ไม่ได้ ตั๋วนี้ใช้ได้ 24, 48 หรือ 72 ชั่วโมง",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[2], LOCALE, {
    kind: "eSIM",
    label: "Klook Japan eSIM",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "หากเที่ยวบินล่าช้า ต้องเปลี่ยนการจองที่นั่งขณะอยู่ในโถงผู้โดยสารขาเข้า และการเปลี่ยนการจองทางออนไลน์ต้องใช้อินเทอร์เน็ตมือถือก่อนขึ้นรถไฟ",
  }),
];

const tripPrep = [
  withKlookLocale(skylinerVsNexSameDayPrep[0], LOCALE, {
    label: "โรงแรมย่านสถานีโตเกียวและมารุโนะอุจิ",
    ctaLabel: "ดูราคาโรงแรมบน Klook →",
    why: "ถ้าคุณนั่ง N'EX นี่คือสถานีแรกที่จอด JR East ระบุว่าขบวนที่เร็วที่สุดจากสนามบินนาริตะถึงสถานีโตเกียวใช้ 53 นาทีโดยไม่ต้องเปลี่ยนขบวน",
  }),
  withKlookLocale(luggageDeliveryCards.skylinerVsNex, LOCALE, {
    label: "บริการส่งกระเป๋า (โรงแรมในโตเกียว ⇔ นาริตะ / ฮาเนดะ)",
    ctaLabel: "ดูบริการส่งสัมภาระระหว่างโรงแรม ⇔ สนามบิน →",
    why: "รถไฟทั้งสองแบบมีพื้นที่วางสัมภาระ แต่ยังต้องยกสัมภาระขึ้นลงบันไดและขนเองเมื่อเปลี่ยนขบวนทั้งที่ต้นทางและปลายทาง หากส่งสัมภาระจากโรงแรม สามารถรับสัมภาระได้ที่สนามบินนาริตะหรือฮาเนดะ ตรวจสอบเวลาสุดท้ายที่ฝากสัมภาระกับโรงแรมได้ในหน้ารายละเอียดบริการ",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "คู่มือส่งกระเป๋าในญี่ปุ่น (ภาษาอังกฤษ) →" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "Skyliner หรือ N'EX" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThSkylinerVsNexPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />
            {H1_REST}
          </h1>
          <p className={styles.heroSubtitle}>
            Skyliner ไปอุเอโนะ ส่วน N&apos;EX ไปสถานีโตเกียว ชินจูกุ ชิบุยะ และโยโกฮาม่า เลือกตามสถานีที่ใกล้โรงแรมที่สุด ค่าโดยสาร ระยะเวลาเดินทาง และเงื่อนไขการใช้ตั๋วนำมาจากเว็บไซต์ทางการของผู้ให้บริการทั้งสองราย
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาอ้างอิงจากเว็บไซต์ทางการ พร้อมวันที่ตรวจสอบ", "เทียบตามจุดหมาย"].map((t) => (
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
            <strong>Skyliner หรือ N&apos;EX: ถ้าไปสถานีที่ Keisei Skyliner จอด Skyliner ทั้งเร็วกว่าและถูกกว่า จากอาคารผู้โดยสาร 2·3 ของสนามบินนาริตะถึงอุเอโนะ 41 นาที ราคา ¥2,580 (ซื้อออนไลน์ ¥2,310) ส่วน Narita Express (N&apos;EX) ถึงสถานีโตเกียว 53 นาที ราคา ¥3,140</strong> เลือก N&apos;EX หากต้องการเดินทางไปสถานีโตเกียว ชินจูกุ หรือชิบุยะ (¥3,330 ไม่ต้องเปลี่ยนขบวน ส่วน Skyliner ต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ) โยโกฮาม่า (¥4,480) หรือถ้ามี JR Pass ซึ่งใช้กับ N&apos;EX ได้แต่ใช้กับ Skyliner ไม่ได้ หากซื้อตั๋วไป-กลับและถือหนังสือเดินทางต่างชาติ ตั๋วไป-กลับออนไลน์ของ Skyliner ราคา ¥4,500 และ N&apos;EX TOKYO Round Trip Ticket ราคา ¥5,200
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["นาริตะ → โตเกียว", "ผู้ใหญ่ เที่ยวเดียว", "ระยะเวลาเดินทางที่สั้นที่สุด", "ไปถึงโดยไม่เปลี่ยนขบวน", "JR Pass"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["สรุป", "Skyliner ถูกกว่า N'EX ที่ไปสถานีโตเกียว ¥560", "Skyliner เร็วกว่าเมื่อไปสถานีที่รถจอด (41 เทียบกับ 53 นาที)", "ฝั่งอุเอโนะ: Skyliner / สถานีโตเกียว ชินจูกุ ชิบุยะ โยโกฮาม่า: N'EX", "N'EX เท่านั้น"],
                    ["Keisei Skyliner", "¥2,580 (ออนไลน์ ¥2,310)", "อุเอโนะ 41 นาที นิปโปริ 36 นาที", "นิปโปริ เคเซอุเอโนะ", "ใช้ไม่ได้"],
                    ["Narita Express (N'EX)", "โตเกียว ¥3,140 ชินจูกุ ชิบุยะ ¥3,330 โยโกฮาม่า ¥4,480", "สถานีโตเกียว 53 นาที", "โตเกียว ชินางาวะ ชิบุยะ ชินจูกุ โยโกฮาม่า", "ใช้ได้ จองที่นั่งฟรี"],
                  ].map((r, i) => (
                    <tr key={r[0]} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      {r.map((c, j) => (
                        <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={j === 0 ? undefined : { fontSize: "0.86rem" }}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {NEX_CHECKED_ISO} ·{" "}
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener">{KEISEI_DISCOUNT_URL}</a> ·{" "}
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener">{JR_NEX_TICKETS_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginBottom: "0.5rem" }}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ซื้อตั๋ว Skyliner บน Klook →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ซื้อตั๋ว N&apos;EX ไป-กลับบน Klook →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="จองบริการที่จำเป็นสำหรับวันที่เดินทางถึงญี่ปุ่น" cards={sameDayCards} locale={LOCALE} />

        <ArrivalQuickBlock simbye airportTaxi />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>Keisei Skyliner ราคา ¥2,580 (ซื้อออนไลน์ ¥2,310) จากอาคารผู้โดยสาร 2·3 ของสนามบินนาริตะถึงอุเอโนะเร็วสุด 41 นาที ส่วน JR Narita Express (N&apos;EX มักเขียนว่า NEX) ราคา ¥3,140 ถึงสถานีโตเกียว 53 นาที</strong> หรือ ¥3,330 ถึงชินจูกุและชิบุยะโดยไม่ต้องเปลี่ยนขบวน{" "}
              <strong>อุเอโนะ/นิปโปริ → Skyliner ส่วนโตเกียว/ชินจูกุ/ชิบุยะ → N&apos;EX</strong> และ JR Pass ใช้กับ N&apos;EX ได้แต่ใช้กับ Skyliner ไม่ได้ ข้อมูลของ Skyliner อ้างอิงจาก keisei.co.jp และข้อมูลของ N&apos;EX อ้างอิงจาก jreast.co.jp ตรวจสอบเมื่อ {NEX_CHECKED}
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>โตเกียวฝั่งตะวันออก (อุเอโนะ อาซากุสะ)</p>
                <p className={styles.verdictStatValue}>Skyliner ¥2,580</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>โตเกียวฝั่งตะวันตก โยโกฮาม่า</p>
                <p className={styles.verdictStatValue}>N&apos;EX ¥3,140–4,480</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ตั๋วไป-กลับสำหรับผู้ถือหนังสือเดินทางต่างชาติ</p>
                <p className={styles.verdictStatValue}>N&apos;EX ¥5,200 / Skyliner ¥4,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ผู้ถือ JR Pass</p>
                <p className={styles.verdictStatValue}>N&apos;EX จองที่นั่งฟรี</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
              เมื่อรู้ว่าจะลงสถานีไหน ก็เลือกได้ว่าควรนั่งรถไฟแบบใด การจองที่นั่งของรถไฟทั้งสองแบบเป็นการจองสำหรับขบวนที่ระบุ ถ้าจะซื้อล่วงหน้า ให้เลือกตั๋วตามสถานีปลายทางของคุณ:
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
              <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ฝั่งอุเอโนะ: ตั๋ว Skyliner บน Klook →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                ฝั่งตะวันตก: ตั๋ว N&apos;EX ไป-กลับ →
              </KlookLink>
            </div>
            <p className={styles.bodyText} style={{ fontSize: "0.82rem", marginTop: "0.75rem", color: "var(--text-muted)" }}>
              หน้านี้ไม่ได้ระบุราคาของ Klook ให้ตรวจสอบราคาปัจจุบันในหน้าจองและเงื่อนไขการยกเลิกของวันที่คุณเลือก อยากเทียบรถบัสและแท็กซี่ด้วย?{" "}
              <Link href="/guides/transport/tokyo-airport-transfer" style={linkStyle}>คู่มือการเดินทางจากสนามบินเข้าสู่โตเกียว (ภาษาอังกฤษ)</Link> เทียบทุกตัวเลือกจากนาริตะและฮาเนดะ หากต้องขึ้นเครื่องที่สนามบินฮาเนดะ รถไฟทั้งสองแบบไม่ได้ไปสนามบินฮาเนดะ ดูรถบัสและรถไฟที่เดินทางได้โดยไม่ต้องต่อรถได้ใน{" "}
              <Link href="/guides/transport/narita-to-haneda-transfer" style={linkStyle}>คู่มือเดินทางจากนาริตะไปฮาเนดะ (ภาษาอังกฤษ)</Link>
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ต้องใช้อินเทอร์เน็ตมือถือก่อนขึ้นรถไฟ? ทุกอาคารผู้โดยสารของนาริตะมีตู้จำหน่ายซิมการ์ดอัตโนมัติ และเคาน์เตอร์ SIM ส่วนใหญ่เปิด 07:00–21:00 ดูตำแหน่งเคาน์เตอร์ ชั้น และเวลาเปิดให้บริการของแต่ละอาคารผู้โดยสารได้ในตาราง{" "}
            <Link href="/th/guides/esim/japan-airport-sim-cards#narita" style={linkStyle}>ซิมการ์ดที่สนามบินนาริตะ</Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วิธีเลือก</span>
          <h2 className={styles.sectionTitle}>จากนาริตะ Skyliner หรือ N&apos;EX แบบไหนดีกว่า?</h2>
          <p className={styles.bodyText}>
            <strong>Skyliner ดีกว่าสำหรับโตเกียวฝั่งตะวันออก ส่วน N&apos;EX ดีกว่าสำหรับฝั่งตะวันตกและโยโกฮาม่า ไม่มีรถไฟแบบไหนที่เหมาะกับทุกจุดหมาย</strong> รถไฟทั้งสองแบบแทบไม่มีเส้นทางทับซ้อนกัน Skyliner วิ่งรวดเดียวบนเส้นทางของ Keisei เองไปนิปโปริและเคเซอุเอโนะเท่านั้น ส่วน N&apos;EX วิ่งบนเส้นทาง JR ไปโตเกียว ชินางาวะ ชิบุยะ และชินจูกุ และขบวนที่มุ่งหน้าไปโอฟุนะจะวิ่งต่อไปยังมูซาชิโคสุงิ โยโกฮาม่า โทสึกะ และโอฟุนะ
          </p>
          <p className={styles.bodyText}>
            คำถามที่ควรถามจึงไม่ใช่ &quot;ขบวนไหนเร็วกว่า&quot; แต่เป็น &quot;รถไฟขบวนไหนไปถึงสถานีปลายทางได้โดยไม่ต้องเปลี่ยนขบวน&quot; ถ้าพักที่ชินจูกุแล้วนั่ง Skyliner ค่าโดยสารถูกกว่าแต่ต้องเปลี่ยนขบวนที่นิปโปริพร้อมสัมภาระใบใหญ่ ถ้าพักที่อุเอโนะแล้วนั่ง N&apos;EX ไปสถานีโตเกียว ต้องจ่ายเพิ่ม ¥560 ถ้าคุณมี JR Pass นั่ง N&apos;EX ได้โดยไม่เสียเงินเพิ่ม แต่ Skyliner ต้องจ่ายเต็มราคา โดยทั่วไปจึงเลือกได้ทันทีว่าควรนั่งรถไฟแบบไหน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบทีละข้อ</span>
          <h2 className={styles.sectionTitle}>Skyliner กับ N&apos;EX แตกต่างกันอย่างไรในแต่ละด้าน?</h2>
          <p className={styles.bodyText}>
            หากเดินทางไปอุเอโนะ Skyliner ได้เปรียบทั้งเวลาและราคา: 41 นาที ¥2,580 ส่วน N&apos;EX ถึงสถานีโตเกียว 53 นาที ¥3,140 N&apos;EX ได้เปรียบเฉพาะการเดินทางไปสถานีที่ Skyliner ไปไม่ถึงโดยไม่เปลี่ยนขบวน ได้แก่ สถานีโตเกียว ชินจูกุ ชิบุยะ และโยโกฮาม่า
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "Keisei Skyliner", "Narita Express (N'EX)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.tdProvider}>{row.feature}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.skyliner}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.nex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
            ตรวจสอบล่าสุด: {SKYLINER_CHECKED_ISO} (Skyliner) และ {NEX_CHECKED_ISO} (ราคาและเวลาของ N&apos;EX) แหล่งข้อมูล:{" "}
            <a href={KEISEI_TICKET_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>ค่าโดยสาร Keisei Skyliner</a>,{" "}
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Skyliner Discount Ticket</a>{" "}
            และ{" "}
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>ตั๋ว N&apos;EX ของ JR East</a>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบเมื่อ {CHECKED} และตรวจราคาและเวลาของรถไฟทั้งสองแบบอีกครั้งเมื่อ {NEX_CHECKED}: ค่าโดยสาร ที่นั่ง และระยะเวลาเปิดจำหน่ายตั๋ว Skyliner จากหน้าตั๋วภาษาญี่ปุ่นและ FAQ ภาษาอังกฤษของ Keisei ส่วนลดและตัวเลข 36 นาทีจากหน้า Skyliner Discount Ticket จำนวนขบวนและ 41 นาทีถึงอุเอโนะจากหน้าแนะนำบริการ Skyliner และ Wi-Fi จากหน้า KEISEI FREE Wi-Fi ค่าโดยสาร N&apos;EX จากหน้าตั๋ว N&apos;EX ของ JR East ซึ่งระบุว่าราคาเท่ากันตลอดปี เด็กจ่ายครึ่งราคาทั้งค่าโดยสารพื้นฐานและค่าที่นั่งแบบระบุที่นั่ง ตัวเลข 53 นาที สถานีที่จอด พื้นที่วางสัมภาระ และปลั๊กไฟจากหน้า N&apos;EX ส่วนตั๋วไป-กลับและ Wi-Fi จากหน้า N&apos;EX TOKYO Round Trip Ticket เงื่อนไขการใช้ JR Pass อ้างอิงจาก japanrailpass.net ราคาอาจเปลี่ยน ให้ตรวจสอบอีกครั้งเมื่อจอง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว Skyliner บน Klook →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว N&apos;EX ไป-กลับบน Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="จองสำหรับวันเดียวกัน"
          heading="ควรจองอะไรเพิ่มเติมพร้อมกับตั๋วรถไฟจากสนามบิน?"
          intro="เมื่อเดินทางถึงสถานีแล้ว สิ่งที่ต้องเตรียมสำหรับวันที่เดินทางถึงคือที่พักใกล้สถานีและบริการส่งสัมภาระ โรงแรมย่านอุเอโนะ Tokyo Subway Ticket และ eSIM แสดงอยู่ในรายการด้านบนของหน้านี้ ทั้งหมดจองได้ผ่านบัญชี Klook เดียวกับที่ใช้จองตั๋วรถไฟ หน้านี้ไม่ได้ระบุราคา ให้เปิดแต่ละรายการเพื่อดูราคาปัจจุบัน"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตามจุดหมาย</span>
          <h2 className={styles.sectionTitle}>ควรเลือกนั่งรถไฟแบบไหนตามทำเลที่พัก?</h2>
          <p className={styles.bodyText}>
            อุเอโนะและนิปโปริ: Skyliner ส่วนสถานีโตเกียว ชินจูกุ ชิบุยะ และโยโกฮาม่า: N&apos;EX สำหรับอิเคบุคุโระและอาซากุสะ การเดินทางด้วยรถไฟของ Keisei ซึ่งถูกกว่าจะคุ้มกว่า แม้รถไฟทั้งสองแบบจะไม่จอดที่นั่น
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["พักใกล้", "นั่ง", "เหตุผล"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td style={{ fontWeight: 700, color: "var(--sumi)" }}>{row.pick}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ระยะเวลาเดินทางด้วย Skyliner + JR และ Access Express มาจากหน้าเส้นทางของ Keisei นับจากอาคารผู้โดยสาร 2·3 ของสนามบินนาริตะ ตรวจสอบเมื่อ {CHECKED} โดย Keisei ระบุว่าไม่รวมเวลาเปลี่ยนขบวน หน้า N&apos;EX ของ JR East ระบุเฉพาะระยะเวลา 53 นาทีถึงสถานีโตเกียว จึงไม่ได้ระบุเวลา N&apos;EX ไปชินจูกุ ชิบุยะ หรือโยโกฮาม่า ยังไม่แน่ใจว่าจะพักย่านไหน?{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo" style={linkStyle}>คู่มือเลือกย่านที่พักในโตเกียว (ภาษาอังกฤษ)</Link> มีข้อมูลเปรียบเทียบแต่ละย่าน
          </p>
        </section>

        <HotelStayBlock city="tokyo" areas={["ueno", "tokyoStation", "shinjuku"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตัวเลือกอื่น</span>
          <h2 className={styles.sectionTitle}>ทางเลือกอื่นจากสนามบินนาริตะ: Access Express หรือรถบัสลีมูซีน?</h2>
          <p className={styles.bodyText}>
            Access Express เป็นรถไฟที่ถูกที่สุด (ไม่ต้องซื้อตั๋ว Liner ¥1,300 ถึงอาซากุสะ 50 นาที) ส่วนรถบัสลีมูซีนเป็นทางเลือกเดียวที่ฝากสัมภาระไว้ในช่องเก็บสัมภาระใต้ท้องรถได้ (สถานีโตเกียว ¥3,100)
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["จากนาริตะ", "เวลา", "ค่าโดยสารผู้ใหญ่", "ควรรู้", "ตรวจสอบเมื่อ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {alternativeRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.8rem", whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ข้อมูลรถไฟในตารางอ้างอิงจาก keisei.co.jp และ jreast.co.jp ข้อมูลรถบัสในตารางอ้างอิงจากหน้าเส้นทางของผู้ให้บริการที่ limousinebus.co.jp ซึ่งตรวจสอบสำหรับ{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>คู่มือค่าโดยสารรถบัสลีมูซีนจากนาริตะและฮาเนดะ (ภาษาอังกฤษ)</Link> เมื่อ {BUS_CHECKED} คู่มือดังกล่าวมีข้อมูลทุกเส้นทางและเงื่อนไขการฝากสัมภาระ 2 ใบ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>Skyliner หรือ N&apos;EX แบบไหนถูกกว่า?</h2>
          <p className={styles.bodyText}>
            <strong>สำหรับการเดินทางเที่ยวเดียว Skyliner ถูกกว่า: ¥2,580 หรือ ¥2,310 เมื่อซื้อออนไลน์ ส่วน N&apos;EX ถึงสถานีโตเกียว ¥3,140</strong> ค่าโดยสาร Skyliner ประกอบด้วยค่าโดยสารพื้นฐาน ¥1,280 และตั๋ว Liner ¥1,300 (¥2,567 หากชำระค่าโดยสารพื้นฐานด้วยบัตร IC) เด็กจ่าย ¥1,290 ส่วน N&apos;EX ในตู้โดยสารชั้นปกติ ไปโตเกียว ¥3,140 ไปชินางาวะ ชิบุยะ หรือชินจูกุ ¥3,330 และไปโยโกฮาม่า ¥4,480
          </p>
          <p className={styles.bodyText}>
            หากซื้อตั๋วไป-กลับ ส่วนต่างของค่าโดยสารจะลดลง ตั๋วไป-กลับออนไลน์ของ Keisei ราคา ¥4,500 (เด็ก ¥2,240) และแลกรับตั๋วได้เฉพาะที่สถานีรถไฟทั้งสองแห่งในสนามบิน N&apos;EX TOKYO Round Trip Ticket ของ JR East สำหรับผู้ถือหนังสือเดินทางต่างชาติราคา ¥5,200 (เด็ก ¥2,600) ใช้เดินทางจากสนามบินเข้าเมือง 1 เที่ยว และจากเมืองกลับสนามบิน 1 เที่ยว ภายใน 14 วัน เมื่อเทียบกับค่าโดยสารไป-กลับราคาปกติถึงสถานีโตเกียว ¥6,280 ชินจูกุหรือชิบุยะ ¥6,660 และโยโกฮาม่า ¥8,960 เพราะตั๋วนี้ใช้เดินทางไปสถานี JR ใดก็ได้ภายในเขตโตเกียวที่กำหนดโดยไม่ต้องออกจากประตูตรวจตั๋ว ถ้าโรงแรมอยู่ฝั่งตะวันตก เมื่อรวมค่าโดยสารรถไฟที่ต้องต่อจากนิปโปริหลังลงจาก Skyliner แล้ว ตั๋ว N&apos;EX ¥5,200 อาจถูกกว่าเมื่อคิดค่าเดินทางทั้งหมดถึงโรงแรม ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass ใช้กับ N&apos;EX ได้ไหม?</h2>
          <p className={styles.bodyText}>
            <strong>ได้ N&apos;EX เป็นรถไฟด่วนพิเศษของ JR East และ JAPAN RAIL PASS ใช้กับรถไฟด่วนพิเศษทุกขบวนของกลุ่ม JR ได้ แต่ใช้กับ Skyliner ไม่ได้</strong> หน้าที่ระบุขอบเขตการใช้พาสมีรายละเอียดข้อยกเว้น (NOZOMI และ MIZUHO, Gran Class และช่วงเส้นทางที่ไม่ใช่ของ JR ในรถไฟที่วิ่งต่อเนื่องเข้าเส้นทางของบริษัทอื่น) และ Narita Express ไม่อยู่ในรายการข้อยกเว้นดังกล่าว JR East ระบุว่าผู้ถือพาสจองที่นั่งในตู้โดยสารชั้นปกติได้โดยไม่เสียเงินเพิ่ม ผ่านเคาน์เตอร์จำหน่ายตั๋ว เครื่องจองที่นั่ง หรือช่องทางออนไลน์ แต่ไม่รวม Green Car
          </p>
          <p className={styles.bodyText}>
            ราคาพาสที่ซื้อผ่านตัวแทนจำหน่ายปรับขึ้นเมื่อ 1 ตุลาคม 2026: พาสชั้นปกติ 7 วันราคา ¥50,000 บนเว็บไซต์ทางการ และ ¥53,000 จากตัวแทนในต่างประเทศ พาสจะคุ้มหรือไม่ขึ้นกับทั้งทริป ไม่ใช่แค่การเดินทางจากสนามบิน{" "}
            <Link href="/th/guides/transport/jr-pass-guide" style={linkStyle}>คู่มือ JR Pass</Link> มีเครื่องมือคำนวณว่าใช้เท่าไรจึงคุ้มกับราคาพาส ตรวจสอบที่ japanrailpass.net และ jreast.co.jp เมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจอง Skyliner ล่วงหน้าไหม?</h2>
          <p className={styles.bodyText}>
            <strong>ต้องมีตั๋วแบบระบุที่นั่งก่อนขึ้นรถ แต่ไม่จำเป็นต้องซื้อก่อนเดินทางมาญี่ปุ่น</strong> Skyliner ของ Keisei เป็นรถไฟที่ทุกที่นั่งเป็นแบบระบุที่นั่ง เปิดจำหน่ายตั๋ว 1 เดือนก่อนวันเดินทาง และขายที่เคาน์เตอร์ตั๋ว Skyliner ในสถานีสนามบินในวันเดินทางด้วย มีชั่วโมงละ 3 ขบวน ถ้าขบวนหนึ่งขายหมด โดยทั่วไปก็แค่รอขบวนถัดไป ไม่ต้องเปลี่ยนไปใช้วิธีอื่น
          </p>
          <p className={styles.bodyText}>
            ข้อดีของการจองล่วงหน้าคือราคาและการไม่ต้องต่อคิว: ออนไลน์ ¥2,310 แทน ¥2,580 ที่เคาน์เตอร์ และใช้ตั๋วอิเล็กทรอนิกส์ได้โดยไม่ต้องต่อคิวที่สถานีรถไฟในสนามบินเมื่อเดินทางถึง N&apos;EX ก็เหมือนกัน เปิดจำหน่ายตั๋ว 1 เดือนล่วงหน้า และหากไม่ต้องการระบุขบวนล่วงหน้า ก็มีตั๋วแบบไม่ระบุที่นั่งราคาเดียวกัน ตั๋วไป-กลับของรถไฟทั้งสองแบบต้องแลกรับที่สถานีรถไฟในสนามบินนาริตะ ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ชินจูกุ</span>
          <h2 className={styles.sectionTitle}>ไปชินจูกุ นั่ง Skyliner หรือ N&apos;EX?</h2>
          <p className={styles.bodyText}>
            <strong>N&apos;EX: ถึงสถานีชินจูกุได้โดยไม่ต้องเปลี่ยนขบวน ¥3,330</strong>{" "}
            Skyliner สิ้นสุดที่สถานีอุเอโนะ การไปชินจูกุจึงต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ ตั๋วถูกกว่า แต่ต้องต่อรถไฟอีกขบวนพร้อมขนสัมภาระไปด้วย ชิบุยะก็เช่นกัน N&apos;EX ไปถึงได้โดยไม่ต้องเปลี่ยนขบวน ¥3,330 หากถือหนังสือเดินทางต่างชาติและจะเดินทางออกจากญี่ปุ่นทางสนามบินนาริตะภายใน 14 วัน ควรพิจารณาตั๋วไป-กลับ ¥5,200 ก่อน ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ประหยัด</span>
          <h2 className={styles.sectionTitle}>วิธีที่ถูกที่สุดจากนาริตะเข้าโตเกียวคืออะไร?</h2>
          <p className={styles.bodyText}>
            <strong>ถ้าเป็นรถไฟ คือ Access Express ของ Keisei: ใช้เส้นทางเดียวกับ Skyliner โดยไม่ต้องซื้อตั๋ว Liner ¥1,300 ถึงอาซากุสะ 50 นาทีโดยไม่ต้องเปลี่ยนขบวน</strong> ข้อแลกเปลี่ยนคือไม่รับประกันที่นั่งและไม่มีพื้นที่วางสัมภาระโดยเฉพาะ ซึ่งบนรถไฟชานเมืองช่วงเวลาเร่งด่วนจะลำบากมากหากมีสัมภาระขนาดใหญ่ หากต้องการให้มีที่นั่งแน่นอน ตัวเลือกที่ถูกที่สุดคือ Skyliner ราคา ¥2,310 เมื่อซื้อออนไลน์ รถบัสลีมูซีนสนามบินถึงสถานีโตเกียว ¥3,100 และถึงชินจูกุ ¥3,600 แพงกว่ารถไฟทั้งสองแบบ แต่เป็นทางเลือกเดียวที่รับฝากสัมภาระไว้ใต้ท้องรถ{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>คู่มือรถบัสลีมูซีน (ภาษาอังกฤษ)</Link> มีทุกเส้นทาง ตรวจสอบข้อมูลรถไฟเมื่อ {CHECKED} และข้อมูลรถบัสเมื่อ {BUS_CHECKED}
          </p>
          <p className={styles.bodyText}>
            เมื่อเข้าเมืองแล้ว ตั๋วรถไฟสนามบินทั้งสองแบบใช้กับรถไฟใต้ดิน Tokyo Metro และ Toei ไม่ได้{" "}
            <Link href="/th/guides/attractions/tokyo-subway-ticket" style={linkStyle}>คู่มือ Tokyo Subway Ticket</Link> คำนวณว่าตั๋ว 24/48/72 ชั่วโมงจะคุ้มเมื่อใช้เท่าไร และ{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>แผนเที่ยวโตเกียว 3 วัน (ภาษาอังกฤษ)</Link> เริ่มต้นได้ทั้งจากฝั่งตะวันออกและฝั่งตะวันตกของเมือง ส่วนการเลือกระหว่างรถไฟใต้ดิน รถไฟ JR และบัตร IC สำหรับเดินทางในเมือง รวมถึงค่าเดินทางต่อวัน ดูได้ที่{" "}
            <Link href="/th/guides/transport/tokyo-transportation" style={linkStyle}>การเดินทางในโตเกียว</Link>
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "แท็กซี่จากสนามบินนาริตะ: ค่าโดยสารแบบเหมาจ่ายเข้าโตเกียว (ภาษาอังกฤษ)" },
            { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "แท็กซี่ รถบัสลีมูซีน หรือรถไฟจากสนามบินโตเกียว (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-airport-transfer", title: "คู่มือการเดินทางจากสนามบินเข้าสู่โตเกียว 2026: นาริตะและฮาเนดะเข้าเมือง (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "รถบัสลีมูซีนสนามบินโตเกียว: ค่าโดยสารจากนาริตะและฮาเนดะ 2026 (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: ใช้เที่ยวญี่ปุ่นคุ้มไหม" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "พักย่านไหนในโตเกียว 2026 (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "แผนเที่ยวโตเกียว 3 วัน 2026: ควรจองอะไรและจองตามลำดับใด (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ราคา 24/48/72 ชม. ¥1,000–¥2,000" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองตั๋วรถไฟให้ตรงกับสถานีปลายทาง</h2>
            <p className={styles.ctaBannerDesc}>
              อุเอโนะ นิปโปริ หรืออาซากุสะ: Skyliner ส่วนสถานีโตเกียว ชินจูกุ ชิบุยะ หรือโยโกฮาม่า: N&apos;EX การจองที่นั่งของรถไฟทั้งสองแบบเป็นการจองสำหรับขบวนที่ระบุ ตรวจสอบเงื่อนไขการยกเลิกสำหรับวันเดินทางที่เลือกก่อนชำระเงิน
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ตั๋ว Skyliner บน Klook →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                ตั๋ว N&apos;EX ไป-กลับ →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
