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
    skyliner: "อุเอโนะหรือนิปโปริ ไม่ต้องเปลี่ยนขบวน ส่วนอาซากุสะและฝั่งตะวันออกของโตเกียวต่ออีกช่วงสั้น ๆ",
    nex: "สถานีโตเกียว ชินางาวะ ชิบุยะ ชินจูกุ หรือโยโกฮาม่า ไม่ต้องเปลี่ยนขบวน และใช้ JR Pass นั่งได้โดยไม่เสียเงินเพิ่ม",
  },
  { feature: "ผู้ให้บริการ", skyliner: "Keisei Electric Railway (รถไฟเอกชน)", nex: "JR East" },
  {
    feature: "ค่าโดยสารผู้ใหญ่ เที่ยวเดียว",
    skyliner: "¥2,580 (ค่าโดยสาร ¥1,280 + ตั๋ว Liner ¥1,300) ใช้บัตร IC ¥2,567",
    nex: "โตเกียว ¥3,140 ชินางาวะ ชิบุยะ ชินจูกุ ¥3,330 โยโกฮาม่า ¥4,480 (ตู้โดยสารชั้นปกติ)",
  },
  {
    feature: "ส่วนลดสำหรับนักท่องเที่ยว",
    skyliner: "Skyliner Discount Ticket ซื้อออนไลน์: เที่ยวเดียว ¥2,310 ไป-กลับ ¥4,500",
    nex: "N'EX TOKYO Round Trip Ticket: ¥5,200 นั่งได้ 2 เที่ยวภายใน 14 วัน (ผู้ถือพาสปอร์ตต่างชาติ)",
  },
  {
    feature: "เวลาเร็วสุดที่ประกาศ",
    skyliner: "อาคาร 2·3 → นิปโปริ 36 นาที ถึงอุเอโนะ 41 นาที",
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
    skyliner: "แบบระบุที่นั่งทุกที่นั่ง",
    nex: "แบบระบุที่นั่ง และตั๋วแบบไม่ระบุที่นั่งราคาเดียวกันที่นั่งที่ว่างในตู้โดยสารชั้นปกติได้",
  },
  {
    feature: "กระเป๋าใบใหญ่",
    skyliner: "มีพื้นที่วางกระเป๋าทุกตู้ (กว้าง 1.52 ม.) พร้อมกล้อง",
    nex: "มีพื้นที่วางกระเป๋าใบใหญ่ ไม่ต้องจอง ใครมาก่อนได้ก่อน และมีชั้นวางเหนือศีรษะ",
  },
  { feature: "Wi-Fi ฟรี", skyliner: "มี (KEISEI FREE Wi-Fi)", nex: "มี" },
  { feature: "ปลั๊กไฟ", skyliner: "ทุกที่นั่ง", nex: "ทุกที่นั่ง" },
  {
    feature: "JR Pass",
    skyliner: "ใช้ไม่ได้ เป็นรถไฟเอกชน ต้องจ่ายเต็มราคา",
    nex: "ใช้ได้ นั่งแบบระบุที่นั่งชั้นปกติได้โดยไม่เสียเงินเพิ่ม",
  },
  { feature: "เปิดขาย", skyliner: "1 เดือนก่อนวันเดินทาง", nex: "1 เดือนก่อนวันเดินทาง" },
];

const alternativeRows = [
  {
    option: "Keisei Skyliner",
    time: "นิปโปริ 36 นาที อุเอโนะ 41 นาที",
    fare: "¥2,580 (ส่วนลดออนไลน์ ¥2,310)",
    note: "เร็วที่สุดเข้าโตเกียวฝั่งตะวันออก มีที่นั่งแน่นอน",
    checked: CHECKED,
  },
  {
    option: "Narita Express (N'EX)",
    time: "ถึงสถานีโตเกียวเร็วสุด 53 นาที",
    fare: "โตเกียว ¥3,140 ชินจูกุ ชิบุยะ ¥3,330 ไป-กลับ ¥5,200",
    note: "รถไฟขบวนเดียวที่ไปฝั่งตะวันตกและโยโกฮาม่าโดยไม่ต้องเปลี่ยนขบวน",
    checked: CHECKED,
  },
  {
    option: "Keisei Access Express",
    time: "ถึงอาซากุสะ 50 นาที",
    fare: "จ่ายแค่ค่าโดยสารพื้นฐาน ไม่ต้องซื้อตั๋ว Liner ¥1,300",
    note: "ใช้สาย Narita Sky Access เดียวกับ Skyliner ที่นั่งแบบรถไฟโดยสารทั่วไป",
    checked: CHECKED,
  },
  {
    option: "รถบัสลีมูซีนสนามบิน",
    time: "ถึงสถานีโตเกียว 1 ชม. 40 นาทีตามตารางเวลา",
    fare: "สถานีโตเกียว ¥3,100 ชินจูกุหรือชิบุยะ ¥3,600",
    note: "ใส่กระเป๋าใต้ท้องรถได้ 2 ใบ จอดที่โรงแรม ขึ้นกับสภาพการจราจร",
    checked: BUS_CHECKED,
  },
];

const destinationRows = [
  { dest: "อุเอโนะ", pick: "Skyliner", note: "สถานีปลายทาง: 41 นาทีจากอาคาร 2·3 ไม่ต้องเปลี่ยนขบวน" },
  {
    dest: "อาซากุสะ",
    pick: "Access Express (หรือ Skyliner + รถไฟใต้ดิน)",
    note: "Access Express ของ Keisei ถึงอาซากุสะใน 50 นาทีโดยไม่ต้องเปลี่ยนขบวนและไม่ต้องจ่ายค่า Liner",
  },
  {
    dest: "สถานีโตเกียว",
    pick: "N'EX",
    note: "53 นาทีโดยไม่ต้องเปลี่ยนขบวน Keisei ระบุ Skyliner + JR ไว้ที่ 47 นาที แต่ไม่รวมเวลาเปลี่ยนขบวนที่นิปโปริ",
  },
  { dest: "ชินจูกุ", pick: "N'EX", note: "จอดตรงที่ชินจูกุ ¥3,330 ส่วน Skyliner ต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ" },
  {
    dest: "ชิบุยะ",
    pick: "N'EX",
    note: "จอดตรงที่ชิบุยะ ¥3,330 ตามตัวเลขของ Keisei Skyliner + JR ใช้ 64 นาที ยังไม่รวมเวลาเปลี่ยนขบวน",
  },
  {
    dest: "อิเคบุคุโระ",
    pick: "Skyliner + JR",
    note: "N'EX ไม่จอดที่นี่ Keisei ระบุ Skyliner + JR ไว้ที่ 48 นาที ไม่รวมเวลาเปลี่ยนขบวน",
  },
  {
    dest: "โยโกฮาม่า",
    pick: "N'EX",
    note: "N'EX ขบวนที่ไปโอฟุนะจอดที่โยโกฮาม่า ¥4,480 ส่วน Skyliner เทียบไม่ได้เลย",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Skyliner หรือ N'EX แบบไหนเร็วกว่า?",
    a: `Skyliner เร็วกว่าถ้าไปสถานีที่ Skyliner จอด: Keisei ระบุว่าจากอาคาร 2·3 ของสนามบินนาริตะถึงนิปโปริเร็วสุด 36 นาที และถึงเคเซอุเอโนะ 41 นาที มีชั่วโมงละ 3 ขบวน ส่วน Narita Express (N'EX) ขบวนที่เร็วที่สุดของ JR East ใช้เวลา 53 นาทีจากสนามบินนาริตะถึงสถานีโตเกียว ถ้าไปสถานีโตเกียว ชินจูกุ ชิบุยะ หรือโยโกฮาม่า N'EX ไปถึงโดยไม่ต้องเปลี่ยนขบวน แต่ Skyliner ต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ เวลาที่ประหยัดได้จึงอาจหมดไปกับการเปลี่ยนขบวน ตรวจสอบที่ keisei.co.jp และ jreast.co.jp เมื่อ ${NEX_CHECKED}`,
  },
  {
    q: "จากนาริตะ N'EX หรือ Skyliner แบบไหนดีกว่า?",
    a: `ขึ้นกับสถานีที่คุณจะไป: อุเอโนะและนิปโปรินั่ง Skyliner ส่วนสถานีโตเกียว ชินจูกุ ชิบุยะ และโยโกฮาม่านั่ง N'EX ถ้าไปสองสถานีที่ Skyliner จอด Skyliner เร็วกว่า: Keisei ระบุว่าจากอาคาร 2·3 ของนาริตะถึงนิปโปริ 36 นาที และถึงเคเซอุเอโนะ 41 นาที ส่วน JR East ระบุว่า Narita Express (N'EX มักเขียนว่า NEX) จากสนามบินนาริตะถึงสถานีโตเกียวใช้ 53 นาที ถ้าไปสถานีโตเกียว ชินจูกุ ชิบุยะ หรือโยโกฮาม่า N'EX ไปถึงโดยไม่ต้องเปลี่ยนขบวน แต่ Skyliner ต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ ตัวเลข Skyliner + JR ถึงสถานีโตเกียวของ Keisei เองคือ 47 นาที ไม่รวมเวลาเปลี่ยนขบวน JR East ไม่ได้ประกาศเวลา N'EX ไปชินจูกุหรือชิบุยะเป็นตัวเลขเดียว ตัวเลข 36, 41 และ 53 นาทีตรวจสอบที่ keisei.co.jp และ jreast.co.jp เมื่อ ${NEX_CHECKED} ส่วนตัวเลข Skyliner + JR ตรวจสอบที่หน้าเส้นทางของ Keisei เมื่อ ${CHECKED}`,
  },
  {
    q: "Skyliner หรือ N'EX แบบไหนถูกกว่า?",
    a: `ถ้าเที่ยวเดียว Skyliner ถูกกว่า: ถึงอุเอโนะหรือนิปโปริ ¥2,580 หรือ ¥2,310 เมื่อใช้ส่วนลดออนไลน์ของ Keisei ส่วน N'EX ถึงสถานีโตเกียว ¥3,140 และถึงชินจูกุหรือชิบุยะ ¥3,330 ถ้าเป็นผู้ถือพาสปอร์ตต่างชาติและซื้อไป-กลับ ส่วนต่างจะน้อยลง: ตั๋วไป-กลับออนไลน์ของ Keisei ราคา ¥4,500 ส่วน N'EX TOKYO Round Trip Ticket ของ JR East ราคา ¥5,200 นั่งขาเข้า 1 เที่ยวและขาออก 1 เที่ยวภายใน 14 วัน ขึ้นลงที่สถานี JR ใดก็ได้ในเขตโตเกียวที่กำหนด ถ้าโรงแรมอยู่ฝั่งตะวันตก Skyliner ต้องบวกค่าโดยสาร JR หรือรถไฟใต้ดินจากนิปโปริเพิ่ม ซึ่งตั๋ว N'EX รวมไว้แล้ว ตรวจสอบราคาที่ keisei.co.jp และ jreast.co.jp เมื่อ ${NEX_CHECKED}`,
  },
  {
    q: "JR Pass ใช้กับ N'EX ได้ไหม?",
    a: `ได้ หน้าขอบเขตการใช้งานของ JAPAN RAIL PASS ระบุว่าใช้กับรถไฟด่วนพิเศษทุกขบวนของกลุ่ม JR ได้ และ Narita Express เป็นรถไฟด่วนพิเศษของ JR East ที่ไม่อยู่ในข้อยกเว้น JR East ระบุว่าผู้ถือพาสนั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติได้โดยไม่เสียเงินเพิ่ม แต่ไม่รวม Green Car ส่วน Skyliner เป็นรถไฟของ Keisei ซึ่งเป็นรถไฟเอกชน JR Pass จึงใช้ไม่ได้ ตั้งแต่ 1 ตุลาคม 2026 พาสชั้นปกติ 7 วันราคา ¥50,000 เมื่อซื้อจากเว็บไซต์ทางการ และ ¥53,000 เมื่อซื้อผ่านตัวแทนในต่างประเทศ ตรวจสอบที่ japanrailpass.net และ jreast.co.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "ต้องจอง Skyliner ล่วงหน้าไหม?",
    a: `ต้องมีตั๋วที่นั่งก่อนขึ้นรถ เพราะ Keisei ให้ Skyliner เป็นแบบระบุที่นั่งทุกที่นั่ง แต่ไม่จำเป็นต้องซื้อก่อนเดินทาง ที่นั่งเปิดขาย 1 เดือนก่อนวันเดินทาง และ Keisei ขายที่เคาน์เตอร์ตั๋ว Skyliner ในสถานีสนามบินในวันเดินทางด้วย การซื้อล่วงหน้าทำให้ได้ราคาออนไลน์ ¥2,310 แทน ¥2,580 และไม่ต้องต่อคิวที่เคาน์เตอร์ Skyliner มีชั่วโมงละ 3 ขบวน ถ้าขบวนหนึ่งขายหมด โดยทั่วไปก็แค่รอขบวนถัดไป ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ไปชินจูกุ นั่ง Skyliner หรือ N'EX?",
    a: `N'EX ชินจูกุเป็นสถานีที่ N'EX จอด ¥3,330 ในตู้โดยสารชั้นปกติโดยไม่ต้องเปลี่ยนขบวน Skyliner จอดปลายทางที่อุเอโนะ การไปชินจูกุจึงต้องหิ้วกระเป๋าเปลี่ยนไปขึ้น JR ที่นิปโปริ ถ้าคุณมี N'EX TOKYO Round Trip Ticket (¥5,200) เที่ยวกลับไปนาริตะขึ้นจากสถานีอื่นได้ เช่น ขึ้นที่สถานีโตเกียวแทนชินจูกุ JR East ไม่ได้ประกาศเวลานาริตะ–ชินจูกุเป็นตัวเลขเดียวในหน้า N'EX ให้ดูตารางเวลาของขบวนที่คุณจะนั่ง ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "วิธีที่ถูกที่สุดจากนาริตะเข้าโตเกียวคืออะไร?",
    a: `ถ้าเป็นรถไฟ คือ Access Express ของ Keisei: ใช้สาย Narita Sky Access เดียวกับ Skyliner แต่ไม่ต้องซื้อตั๋ว Liner ¥1,300 และถึงอาซากุสะใน 50 นาทีโดยไม่ต้องเปลี่ยนขบวน สิ่งที่ต้องยอมคือที่นั่งแบบรถไฟโดยสารทั่วไป ไม่รับประกันที่นั่งและไม่มีพื้นที่วางกระเป๋าโดยเฉพาะ ถ้าต้องการที่นั่งแน่นอน ตัวเลือกที่ถูกที่สุดคือ Skyliner ราคา ¥2,310 ด้วยส่วนลดออนไลน์ของ Keisei รถบัสลีมูซีนสนามบินถึงสถานีโตเกียว ¥3,100 และถึงชินจูกุ ¥3,600 (ตรวจสอบเมื่อ ${BUS_CHECKED}) แพงกว่ารถไฟทั้งสองแบบ แต่ใส่กระเป๋าไว้ใต้ท้องรถได้`,
  },
  {
    q: "ใช้ N'EX TOKYO Round Trip Ticket นั่งจากโตเกียวไปนาริตะก่อนได้ไหม?",
    a: `ไม่ได้ JR East ระบุว่าเที่ยวแรกต้องเป็นสนามบินนาริตะ → เขตโตเกียว และเที่ยวที่สองเป็นเขตโตเกียว → สนามบินนาริตะ ภายใน 14 วัน สลับลำดับไม่ได้ สองสถานีไม่จำเป็นต้องเป็นสถานีเดียวกัน คุณจึงลงที่ชินจูกุแล้วขากลับขึ้นที่สถานีโตเกียวได้ และเปลี่ยนไปขึ้นรถไฟ JR ขบวนอื่นในเขตนั้นได้โดยไม่ต้องออกจากประตูตรวจตั๋ว รับตั๋วได้เฉพาะที่สถานีสนามบินนาริตะอาคาร 1 หรืออาคาร 2·3 โดยแสดงพาสปอร์ต ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ถ้าเที่ยวบินล่าช้าแล้วตกรถไฟที่จองไว้ จะเป็นอย่างไร?",
    a: `สำหรับ N'EX JR East ระบุว่ายกเลิกและจองใหม่ทางออนไลน์ได้ก่อนรถออก และถ้าตกขบวนที่จองไว้ ยังนั่ง N'EX ขบวนหลังในวันเดียวกันได้ในที่นั่งที่ว่าง โดยต้องลุกให้ถ้าเจ้าของที่นั่งมา สำหรับ Skyliner หน้าของ Keisei ที่ตรวจสอบไม่ได้ระบุกฎกรณีตกขบวน ให้สอบถามที่เคาน์เตอร์ Skyliner ในสถานีสนามบินก่อนขึ้นรถ ที่นั่งแบบระบุที่นั่งของทั้งสองสายผูกกับขบวนใดขบวนหนึ่ง เที่ยวบินที่อาจล่าช้าจึงเป็นเหตุผลหลักที่ควรเผื่อเวลาเมื่อจอง ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const sameDayCards = [
  withKlookLocale(skylinerVsNexSameDayCards[0], LOCALE, {
    kind: "โรงแรม",
    label: "โรงแรมย่านอุเอโนะและอาซากุสะ",
    ctaLabel: "ดูราคาโรงแรมย่านอุเอโนะ →",
    why: "ถ้าคุณนั่ง Skyliner นี่คือฝั่งของเมืองที่รถไฟไปถึง Keisei ระบุว่าจากอาคาร 2·3 ของสนามบินนาริตะถึงอุเอโนะ 41 นาที",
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
    why: "ถ้าเที่ยวบินล่าช้า ต้องเปลี่ยนที่นั่งที่จองไว้จากโถงผู้โดยสารขาเข้า และการเปลี่ยนทางออนไลน์ต้องมีอินเทอร์เน็ตมือถือก่อนไปถึงรถไฟ",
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
    ctaLabel: "ดูบริการส่งกระเป๋าโรงแรม ⇔ สนามบิน →",
    why: "รถไฟทั้งสองแบบมีพื้นที่วางกระเป๋า แต่บันไดและการเปลี่ยนขบวนที่ต้นทางและปลายทางยังต้องยกกระเป๋าเอง ถ้าส่งจากโรงแรม กระเป๋าจะรออยู่ที่นาริตะหรือฮาเนดะ ดูเวลาปิดรับกระเป๋าที่โรงแรมในหน้ารายการ",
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
            Skyliner ไปอุเอโนะ ส่วน N&apos;EX ไปสถานีโตเกียว ชินจูกุ ชิบุยะ และโยโกฮาม่า เลือกตามสถานีที่ใกล้โรงแรมที่สุด ราคา เวลา และกฎของตั๋วนำมาจากเว็บไซต์ทางการของผู้ให้บริการทั้งสองราย
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาทางการ ระบุวันที่ตรวจสอบ", "เทียบตามจุดหมาย"].map((t) => (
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
            <strong>Skyliner หรือ N&apos;EX: ถ้าไปสถานีที่ Keisei Skyliner จอด Skyliner ทั้งเร็วกว่าและถูกกว่า จากอาคาร 2·3 ของนาริตะถึงอุเอโนะ 41 นาที ราคา ¥2,580 (ซื้อออนไลน์ ¥2,310) ส่วน Narita Express (N&apos;EX) ถึงสถานีโตเกียว 53 นาที ราคา ¥3,140</strong> นั่ง N&apos;EX ถ้าจะไปสถานีโตเกียว ชินจูกุ หรือชิบุยะ (¥3,330 ไม่ต้องเปลี่ยนขบวน ส่วน Skyliner ต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ) โยโกฮาม่า (¥4,480) หรือถ้ามี JR Pass ซึ่งใช้กับ N&apos;EX ได้แต่ใช้กับ Skyliner ไม่ได้ ถ้าไป-กลับด้วยพาสปอร์ตต่างชาติ ตั๋วไป-กลับออนไลน์ของ Skyliner ราคา ¥4,500 และ N&apos;EX TOKYO Round Trip Ticket ราคา ¥5,200
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["นาริตะ → โตเกียว", "ผู้ใหญ่ เที่ยวเดียว", "เวลาเร็วสุด", "ไปถึงโดยไม่เปลี่ยนขบวน", "JR Pass"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["สรุป", "Skyliner ถูกกว่า N'EX ไปโตเกียว ¥560", "Skyliner ถ้าไปสถานีที่จอด (41 กับ 53 นาที)", "ฝั่งอุเอโนะ: Skyliner / สถานีโตเกียว ชินจูกุ ชิบุยะ โยโกฮาม่า: N'EX", "N'EX เท่านั้น"],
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

        <KlookSameDayCards heading="จองสิ่งที่ต้องใช้ในวันเดินทางถึง" cards={sameDayCards} locale={LOCALE} />

        <ArrivalQuickBlock simbye airportTaxi />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>Keisei Skyliner ราคา ¥2,580 (ซื้อออนไลน์ ¥2,310) จากอาคาร 2·3 ของนาริตะถึงอุเอโนะเร็วสุด 41 นาที ส่วน JR Narita Express (N&apos;EX มักเขียนว่า NEX) ราคา ¥3,140 ถึงสถานีโตเกียว 53 นาที</strong> หรือ ¥3,330 ถึงชินจูกุและชิบุยะโดยไม่ต้องเปลี่ยนขบวน{" "}
              <strong>อุเอโนะ/นิปโปริ → Skyliner ส่วนโตเกียว/ชินจูกุ/ชิบุยะ → N&apos;EX</strong> และ JR Pass ใช้กับ N&apos;EX ได้แต่ใช้กับ Skyliner ไม่ได้ ตัวเลขของ Skyliner จาก keisei.co.jp และของ N&apos;EX จาก jreast.co.jp ตรวจสอบเมื่อ {NEX_CHECKED}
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
                <p className={styles.verdictStatLabel}>ไป-กลับ พาสปอร์ตต่างชาติ</p>
                <p className={styles.verdictStatValue}>N&apos;EX ¥5,200 / Skyliner ¥4,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ผู้ถือ JR Pass</p>
                <p className={styles.verdictStatValue}>N&apos;EX จองที่นั่งฟรี</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
              รู้สถานีที่จะลงก็ตัดสินใจได้ ตั๋วทั้งสองแบบเป็นการจองที่นั่งของขบวนใดขบวนหนึ่ง ถ้าจะซื้อล่วงหน้า ให้เลือกตั๋วที่ตรงกับสถานีของคุณ:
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
              หน้านี้ไม่ได้ระบุราคาของ Klook ให้เปิดหน้ารายการเพื่อดูราคาปัจจุบันและเงื่อนไขการยกเลิกของวันที่คุณเลือก อยากเทียบรถบัสและแท็กซี่ด้วย?{" "}
              <Link href="/guides/transport/tokyo-airport-transfer" style={linkStyle}>คู่มือเดินทางจากสนามบินโตเกียว (ภาษาอังกฤษ)</Link> เทียบทุกตัวเลือกจากนาริตะและฮาเนดะ ถ้าบินออกจากฮาเนดะ รถไฟทั้งสองแบบไม่ไปฮาเนดะ ดูรถบัสตรงและรถไฟวิ่งตรงได้ใน{" "}
              <Link href="/guides/transport/narita-to-haneda-transfer" style={linkStyle}>คู่มือเดินทางจากนาริตะไปฮาเนดะ (ภาษาอังกฤษ)</Link>
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ต้องใช้อินเทอร์เน็ตมือถือก่อนขึ้นรถไฟ? ทุกอาคารผู้โดยสารของนาริตะมีตู้ขาย SIM อัตโนมัติ และเคาน์เตอร์ SIM ส่วนใหญ่เปิด 07:00–21:00 ดูเคาน์เตอร์ ชั้น และเวลาเปิดของแต่ละอาคารได้ในตาราง{" "}
            <Link href="/th/guides/esim/japan-airport-sim-cards#narita" style={linkStyle}>ซิมการ์ดที่สนามบินนาริตะ</Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วิธีเลือก</span>
          <h2 className={styles.sectionTitle}>จากนาริตะ Skyliner หรือ N&apos;EX แบบไหนดีกว่า?</h2>
          <p className={styles.bodyText}>
            <strong>Skyliner ดีกว่าสำหรับโตเกียวฝั่งตะวันออก ส่วน N&apos;EX ดีกว่าสำหรับฝั่งตะวันตกและโยโกฮาม่า ไม่มีแบบไหนดีกว่าทุกที่</strong> สองสายนี้แทบไม่ทับกัน Skyliner วิ่งรวดเดียวบนเส้นทางของ Keisei เองไปนิปโปริและเคเซอุเอโนะเท่านั้น ส่วน N&apos;EX วิ่งบนเส้นทาง JR ไปโตเกียว ชินางาวะ ชิบุยะ และชินจูกุ และขบวนที่ไปโอฟุนะวิ่งต่อไปมูซาชิโคสุงิ โยโกฮาม่า โทสึกะ และโอฟุนะ
          </p>
          <p className={styles.bodyText}>
            คำถามที่ควรถามจึงไม่ใช่ &quot;ขบวนไหนเร็วกว่า&quot; แต่เป็น &quot;ขบวนไหนไปถึงสถานีของฉันโดยไม่ต้องเปลี่ยนขบวน&quot; ถ้าพักที่ชินจูกุแล้วนั่ง Skyliner ค่าโดยสารถูกกว่าแต่ต้องหิ้วกระเป๋าใบใหญ่เปลี่ยนขบวนที่นิปโปริ ถ้าพักที่อุเอโนะแล้วนั่ง N&apos;EX ไปสถานีโตเกียว ต้องจ่ายเพิ่ม ¥560 ถ้าคุณมี JR Pass นั่ง N&apos;EX ได้โดยไม่เสียเงินเพิ่ม แต่ Skyliner ต้องจ่ายเต็มราคา โดยทั่วไปจึงตัดสินใจได้ทันที
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบทีละข้อ</span>
          <h2 className={styles.sectionTitle}>Skyliner กับ N&apos;EX ต่างกันอย่างไรเมื่อเทียบทีละข้อ?</h2>
          <p className={styles.bodyText}>
            ถ้าไปถึงอุเอโนะ Skyliner ได้เปรียบทั้งเวลาและราคา: 41 นาที ¥2,580 ส่วน N&apos;EX ถึงสถานีโตเกียว 53 นาที ¥3,140 N&apos;EX ได้เปรียบเฉพาะที่ที่ Skyliner ไปไม่ถึงโดยไม่เปลี่ยนขบวน ได้แก่ สถานีโตเกียว ชินจูกุ ชิบุยะ และโยโกฮาม่า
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
            ตรวจสอบเมื่อ {CHECKED} และตรวจราคาและเวลาของรถไฟทั้งสองแบบอีกครั้งเมื่อ {NEX_CHECKED}: ค่าโดยสาร ที่นั่ง และการเปิดขายของ Skyliner จากหน้าตั๋วภาษาญี่ปุ่นและ FAQ ภาษาอังกฤษของ Keisei ส่วนลดและตัวเลข 36 นาทีจากหน้า Skyliner Discount Ticket จำนวนขบวนและ 41 นาทีถึงอุเอโนะจากหน้าภาพรวม Skyliner และ Wi-Fi จากหน้า KEISEI FREE Wi-Fi ค่าโดยสาร N&apos;EX จากหน้าตั๋ว N&apos;EX ของ JR East ซึ่งระบุว่าราคาเท่ากันตลอดปี เด็กจ่ายครึ่งราคาทั้งค่าโดยสารและค่าที่นั่งแบบระบุที่นั่ง ตัวเลข 53 นาที สถานีที่จอด พื้นที่วางกระเป๋า และปลั๊กไฟจากหน้า N&apos;EX ส่วนตั๋วไป-กลับและ Wi-Fi จากหน้า N&apos;EX TOKYO Round Trip Ticket การใช้ JR Pass จาก japanrailpass.net ราคาอาจเปลี่ยน ให้ตรวจสอบอีกครั้งเมื่อจอง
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
          heading="ควรจองอะไรเพิ่มพร้อมรถไฟจากสนามบิน?"
          intro="รถไฟพาคุณไปถึงสถานี สิ่งที่เหลือในวันที่เดินทางถึงคือที่พักใกล้สถานีและวิธีส่งกระเป๋า โรงแรมย่านอุเอโนะ Tokyo Subway Ticket และ eSIM อยู่ในการ์ดด้านบนของหน้า ทั้งหมดจองได้ด้วยบัญชี Klook เดียวกับตั๋วรถไฟ หน้านี้ไม่ได้ระบุราคา ให้เปิดแต่ละรายการเพื่อดูราคาปัจจุบัน"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตามจุดหมาย</span>
          <h2 className={styles.sectionTitle}>ควรนั่งรถไฟขบวนไหนตามที่ตั้งโรงแรม?</h2>
          <p className={styles.bodyText}>
            อุเอโนะและนิปโปริ: Skyliner ส่วนสถานีโตเกียว ชินจูกุ ชิบุยะ และโยโกฮาม่า: N&apos;EX อิเคบุคุโระและอาซากุสะเป็นสองที่ที่ตัวเลือกของ Keisei ซึ่งถูกกว่าคุ้มกว่า แม้รถไฟทั้งสองแบบจะไม่จอดที่นั่น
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
            เวลา Skyliner + JR และเวลาของ Access Express มาจากหน้าเส้นทางของ Keisei นับจากอาคาร 2·3 ของสนามบินนาริตะ ตรวจสอบเมื่อ {CHECKED} โดย Keisei ระบุว่าไม่รวมเวลาเปลี่ยนขบวน หน้า N&apos;EX ของ JR East ประกาศเฉพาะตัวเลข 53 นาทีถึงสถานีโตเกียว จึงไม่ได้ระบุเวลา N&apos;EX ไปชินจูกุ ชิบุยะ หรือโยโกฮาม่า ยังไม่แน่ใจว่าจะพักย่านไหน?{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo" style={linkStyle}>คู่มือเลือกย่านที่พักในโตเกียว (ภาษาอังกฤษ)</Link> เทียบแต่ละย่านไว้
          </p>
        </section>

        <HotelStayBlock city="tokyo" areas={["ueno", "tokyoStation", "shinjuku"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตัวเลือกอื่น</span>
          <h2 className={styles.sectionTitle}>จากนาริตะมีอะไรอีก: Access Express หรือรถบัสลีมูซีน?</h2>
          <p className={styles.bodyText}>
            Access Express เป็นรถไฟที่ถูกที่สุด (ไม่ต้องซื้อตั๋ว Liner ¥1,300 ถึงอาซากุสะ 50 นาที) ส่วนรถบัสลีมูซีนเป็นตัวเลือกเดียวที่รับกระเป๋าไว้ใต้ท้องรถ (สถานีโตเกียว ¥3,100)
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
            แถวรถไฟมาจาก keisei.co.jp และ jreast.co.jp แถวรถบัสมาจากหน้าเส้นทางของผู้ให้บริการที่ limousinebus.co.jp ซึ่งตรวจสอบสำหรับ{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>คู่มือค่าโดยสารรถบัสลีมูซีนจากนาริตะและฮาเนดะ (ภาษาอังกฤษ)</Link> เมื่อ {BUS_CHECKED} คู่มือนั้นมีทุกเส้นทางและกฎกระเป๋า 2 ใบ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>Skyliner หรือ N&apos;EX แบบไหนถูกกว่า?</h2>
          <p className={styles.bodyText}>
            <strong>ถ้าเที่ยวเดียว Skyliner ถูกกว่า: ¥2,580 หรือ ¥2,310 เมื่อซื้อออนไลน์ ส่วน N&apos;EX ถึงสถานีโตเกียว ¥3,140</strong> ค่าโดยสาร Skyliner คือค่าโดยสารพื้นฐาน ¥1,280 บวกตั๋ว Liner ¥1,300 (¥2,567 ถ้าแตะบัตร IC สำหรับค่าโดยสารพื้นฐาน) เด็กจ่าย ¥1,290 ส่วน N&apos;EX ในตู้โดยสารชั้นปกติ ไปโตเกียว ¥3,140 ไปชินางาวะ ชิบุยะ หรือชินจูกุ ¥3,330 และไปโยโกฮาม่า ¥4,480
          </p>
          <p className={styles.bodyText}>
            ถ้าซื้อไป-กลับ ส่วนต่างจะน้อยลง ตั๋วไป-กลับออนไลน์ของ Keisei ราคา ¥4,500 (เด็ก ¥2,240) และแลกตั๋วได้เฉพาะที่สองสถานีในสนามบิน N&apos;EX TOKYO Round Trip Ticket ของ JR East สำหรับผู้ถือพาสปอร์ตต่างชาติราคา ¥5,200 (เด็ก ¥2,600) นั่งขาเข้า 1 เที่ยวและขาออก 1 เที่ยวภายใน 14 วัน เทียบกับตั๋วไป-กลับปกติไปโตเกียว ¥6,280 ชินจูกุหรือชิบุยะ ¥6,660 และโยโกฮาม่า ¥8,960 เพราะตั๋วนี้ใช้ไปสถานี JR ใดก็ได้ในเขตโตเกียวที่กำหนดโดยไม่ต้องออกจากประตูตรวจตั๋ว ถ้าโรงแรมอยู่ฝั่งตะวันตก เมื่อบวกค่าโดยสารต่อจากนิปโปริของ Skyliner แล้ว ตั๋ว N&apos;EX ¥5,200 อาจถูกกว่าเมื่อคิดค่าเดินทางทั้งหมดถึงโรงแรม ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass ใช้กับ N&apos;EX ได้ไหม?</h2>
          <p className={styles.bodyText}>
            <strong>ได้ N&apos;EX เป็นรถไฟด่วนพิเศษของ JR East และ JAPAN RAIL PASS ใช้กับรถไฟด่วนพิเศษทุกขบวนของกลุ่ม JR ได้ แต่ใช้กับ Skyliner ไม่ได้</strong> หน้าขอบเขตการใช้งานของพาสระบุข้อยกเว้นไว้ (NOZOMI และ MIZUHO, Gran Class และช่วงที่ไม่ใช่ JR ของรถไฟที่วิ่งต่อเนื่อง) และ Narita Express ไม่อยู่ในนั้น JR East ระบุว่าผู้ถือพาสจองที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติได้โดยไม่เสียเงินเพิ่ม ที่ช่องขายตั๋ว เครื่องจองที่นั่ง หรือออนไลน์ แต่ไม่รวม Green Car
          </p>
          <p className={styles.bodyText}>
            ราคาพาสเมื่อซื้อผ่านตัวแทนขึ้นราคาเมื่อ 1 ตุลาคม 2026: พาสชั้นปกติ 7 วันราคา ¥50,000 บนเว็บไซต์ทางการ และ ¥53,000 จากตัวแทนในต่างประเทศ พาสจะคุ้มหรือไม่ขึ้นกับทั้งทริป ไม่ใช่แค่การเดินทางจากสนามบิน{" "}
            <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>คู่มือ JR Pass (ภาษาอังกฤษ)</Link> มีเครื่องคำนวณว่าเริ่มคุ้มเมื่อไร ตรวจสอบที่ japanrailpass.net และ jreast.co.jp เมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจอง Skyliner ล่วงหน้าไหม?</h2>
          <p className={styles.bodyText}>
            <strong>ต้องมีตั๋วที่นั่งก่อนขึ้นรถ แต่ไม่ต้องซื้อก่อนเดินทาง</strong> Keisei ให้ Skyliner เป็นแบบระบุที่นั่งทุกที่นั่ง เปิดขายที่นั่ง 1 เดือนก่อนวันเดินทาง และขายที่เคาน์เตอร์ตั๋ว Skyliner ในสถานีสนามบินในวันเดินทางด้วย มีชั่วโมงละ 3 ขบวน ถ้าขบวนหนึ่งขายหมด โดยทั่วไปก็แค่รอขบวนถัดไป ไม่ต้องเปลี่ยนไปใช้วิธีอื่น
          </p>
          <p className={styles.bodyText}>
            สิ่งที่ได้จากการจองล่วงหน้าจริง ๆ คือราคาและการไม่ต้องต่อคิว: ออนไลน์ ¥2,310 แทน ¥2,580 ที่เคาน์เตอร์ และใช้ตั๋วอิเล็กทรอนิกส์แทนการต่อคิวที่สถานีขาเข้า N&apos;EX ก็เหมือนกัน ที่นั่งเปิดขาย 1 เดือนล่วงหน้า และถ้าไม่อยากผูกกับขบวนใด ก็มีตั๋วแบบไม่ระบุที่นั่งราคาเดียวกัน ตั๋วไป-กลับของทั้งสองแบบต้องรับที่สถานีในสนามบินนาริตะ ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ชินจูกุ</span>
          <h2 className={styles.sectionTitle}>ไปชินจูกุ นั่ง Skyliner หรือ N&apos;EX?</h2>
          <p className={styles.bodyText}>
            <strong>N&apos;EX: ชินจูกุเป็นสถานีที่จอด ¥3,330 ไม่ต้องเปลี่ยนขบวน</strong>{" "}
            Skyliner จอดปลายทางที่อุเอโนะ การไปชินจูกุจึงต้องเปลี่ยนไปขึ้น JR ที่นิปโปริ ตั๋วถูกกว่า แต่ต้องนั่งรถไฟอีกขบวนและหิ้วกระเป๋าเปลี่ยนขบวน ชิบุยะก็เช่นกัน N&apos;EX จอดตรงที่ ¥3,330 ถ้าคุณใช้พาสปอร์ตต่างชาติและจะกลับออกทางนาริตะภายใน 14 วัน ให้ดูราคาตั๋วไป-กลับ ¥5,200 ก่อน ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ประหยัด</span>
          <h2 className={styles.sectionTitle}>วิธีที่ถูกที่สุดจากนาริตะเข้าโตเกียวคืออะไร?</h2>
          <p className={styles.bodyText}>
            <strong>ถ้าเป็นรถไฟ คือ Access Express ของ Keisei: ใช้เส้นทางเดียวกับ Skyliner โดยไม่ต้องซื้อตั๋ว Liner ¥1,300 ถึงอาซากุสะ 50 นาทีโดยไม่ต้องเปลี่ยนขบวน</strong> สิ่งที่ต้องยอมคือไม่มีที่นั่งแน่นอนและไม่มีพื้นที่วางกระเป๋า ซึ่งบนรถไฟโดยสารช่วงชั่วโมงเร่งด่วนถือว่าลำบากจริงถ้ามีกระเป๋าใบใหญ่ ถ้าต้องการที่นั่งแน่นอน ตัวเลือกที่ถูกที่สุดคือ Skyliner ราคา ¥2,310 เมื่อซื้อออนไลน์ รถบัสลีมูซีนสนามบินถึงสถานีโตเกียว ¥3,100 และถึงชินจูกุ ¥3,600 แพงกว่ารถไฟทั้งสองแบบ แต่เป็นตัวเลือกเดียวที่รับกระเป๋าไปจากคุณ{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>คู่มือรถบัสลีมูซีน (ภาษาอังกฤษ)</Link> มีทุกเส้นทาง ตัวเลขรถไฟตรวจสอบเมื่อ {CHECKED} และตัวเลขรถบัสเมื่อ {BUS_CHECKED}
          </p>
          <p className={styles.bodyText}>
            เมื่อเข้าเมืองแล้ว ตั๋วรถไฟสนามบินทั้งสองแบบใช้กับรถไฟใต้ดิน Tokyo Metro และ Toei ไม่ได้{" "}
            <Link href="/th/guides/attractions/tokyo-subway-ticket" style={linkStyle}>คู่มือ Tokyo Subway Ticket</Link> คำนวณว่าตั๋ว 24/48/72 ชั่วโมงเริ่มคุ้มเมื่อไร และ{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>แผนเที่ยวโตเกียว 3 วัน (ภาษาอังกฤษ)</Link> เริ่มได้จากทั้งฝั่งตะวันออกและตะวันตกของเมือง ส่วนการเลือกรถไฟใต้ดิน JR หรือบัตรโดยสาร IC ในเมืองและค่าเดินทางต่อวัน ดูได้ที่{" "}
            <Link href="/th/guides/transport/tokyo-transportation" style={linkStyle}>การเดินทางในโตเกียว</Link>
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "แท็กซี่สนามบินนาริตะ: ค่าโดยสารเหมาจ่ายเข้าโตเกียว (ภาษาอังกฤษ)" },
            { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "แท็กซี่ รถบัสลีมูซีน หรือรถไฟจากสนามบินโตเกียว (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-airport-transfer", title: "คู่มือเดินทางจากสนามบินโตเกียว 2026: นาริตะและฮาเนดะเข้าเมือง (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "รถบัสลีมูซีนสนามบินโตเกียว: ค่าโดยสารนาริตะและฮาเนดะ 2026 (ภาษาอังกฤษ)" },
            { href: "/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: คุ้มสำหรับทริปญี่ปุ่นไหม (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "พักย่านไหนในโตเกียว 2026 (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "แผนเที่ยวโตเกียว 3 วัน 2026: จองอะไร ตามลำดับไหน (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ราคา 24/48/72 ชม. ¥1,000–¥2,000" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองรถไฟที่ตรงกับสถานีของคุณ</h2>
            <p className={styles.ctaBannerDesc}>
              อุเอโนะ นิปโปริ หรืออาซากุสะ: Skyliner ส่วนสถานีโตเกียว ชินจูกุ ชิบุยะ หรือโยโกฮาม่า: N&apos;EX ตั๋วทั้งสองแบบเป็นการจองที่นั่งของขบวนใดขบวนหนึ่ง ตรวจสอบเงื่อนไขการยกเลิกของวันที่คุณเลือกก่อนชำระเงิน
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
