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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import {
  kyotoHighlightBusTour,
  kyotoKimonoYumeyakata,
  kyotoTeamlabBiovortexWalkingTour,
  saganoRomanticTrainTicket,
  teamlabBiovortexKyotoTicket,
  teamlabKyotoSameDayCards,
  teamlabKyotoTripPrep,
  whereToStayKyotoAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { gygKyotoEntryTickets, gygTeamlabBiovortexKyoto } from "../../../../lib/gyg-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Thai edition of /guides/attractions/teamlab-kyoto-tickets, added 2026-12-04 (task
// jtk-20261204-TR02). Mirrors the English page section by section: lead answer, quick answer,
// same-day cards, price (with the online-vs-door H2), where, hours, booking rules, the four-venue
// comparison, trip prep, steps, FAQ (5), tour picks, stay areas, GetYourGuide, related guides and
// the closing banner. Every figure, date and source is the English page's; nothing first-hand.
// Title term: teamLab Biovortex Kyoto — Thai results (enjoy-osaka-kyoto-kobe.com/th "คู่มือเที่ยว
// teamLab Biovortex Kyoto: ตั๋วเข้าชม", teamlab.art/th) keep the English name; "ทีมแล็บ เกียวโต"
// returned no Thai-script page. No Klook ad id: the spare list was empty on 4 Dec 2026.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/teamlab-kyoto-tickets";
const GYG_SLUG = "th-teamlab-kyoto-tickets";
const TITLE = "ตั๋ว teamLab Biovortex Kyoto: ราคา ¥3,800 เวลาเปิด";
const H1 = "ตั๋ว teamLab Biovortex Kyoto (teamLab เกียวโต): ราคาและเวลาเปิด (2026)";
const DESC =
  "teamLab Biovortex Kyoto ผู้ใหญ่ ¥3,800 (ราคาผันแปร) อายุ 4–12 ปี ¥1,800 เปิด 9:00–21:00 เข้าชมได้ช้าที่สุด 19:30 เดิน 7 นาทีจากสถานีเกียวโต";

const CHECKED_ISO = "2026-11-11";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
// 2026-12-06 (task jtk-20261206-C01): re-read teamlab.art/e/kyoto/ and /faq/kyoto/ — prices unchanged;
// closed days now include 2027-02-09; FAQ "most visits around 2.5 hours" and "on sale around the 1st of
// the month, two months before". Price H2 moved directly under the lead, as on the English page.
const RECHECKED_ISO = "2026-12-06";
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.teamlab.art/e/kyoto/";
const OFFICIAL_FAQ_URL = "https://www.teamlab.art/faq/kyoto/";

const TEAMLAB_URL = klookFor(teamlabBiovortexKyotoTicket.url, LOCALE);
const WALKING_TOUR_URL = klookFor(kyotoTeamlabBiovortexWalkingTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    ticket: "ผู้ใหญ่ (18 ปีขึ้นไป)",
    price: "¥3,800",
    note: "เป็นราคาที่ประกาศ ไม่ใช่ราคาคงที่ teamLab ระบุว่าตั๋วผู้ใหญ่ใช้ระบบราคาผันแปร ราคาจึงเปลี่ยนตามวันและเวลาเข้าชมที่คุณเลือก",
  },
  {
    ticket: "อายุ 13–17 ปี",
    price: "¥2,800",
    note: "ต้องแสดงบัตรประจำตัวที่ประตูทางเข้าสำหรับตั๋วประเภทนี้",
  },
  { ticket: "อายุ 4–12 ปี", price: "¥1,800", note: "ราคาคงที่ทุกวัน" },
  { ticket: "อายุไม่เกิน 3 ปี", price: "ฟรี", note: "ไม่ต้องมีตั๋ว" },
  {
    ticket: "ผู้พิการ",
    price: "¥1,900",
    note: "สำหรับผู้ถือบัตรคนพิการและผู้ติดตาม 1 คน ต้องแสดงบัตรที่ทางเข้า",
  },
  {
    ticket: "Flexible Pass",
    price: "¥12,000",
    note: "ราคาเดียวกันทั้งผู้ใหญ่และเด็ก เลือกเฉพาะวันที่เข้าชม แล้วเข้าได้ทุกเวลาในช่วงเปิดทำการ เหมาะกับวันที่แผนการเดินทางยังไม่ลงตัว",
  },
  {
    ticket: "ซื้อหน้างาน",
    price: "+¥200",
    note: "teamLab เก็บค่าธรรมเนียมเพิ่ม ¥200 จากราคาออนไลน์สำหรับตั๋วที่ซื้อหน้างาน ทั้ง Entrance Pass และ Flexible Pass",
  },
];

const hoursRows = [
  { item: "เวลาเปิด", value: "9:00–21:00", note: "เวลาที่ teamLab ประกาศ และระบุว่าอาจเปลี่ยนแปลงได้" },
  { item: "เวลาเข้าชมได้ช้าที่สุด", value: "19:30", note: "ก่อนปิด 1 ชั่วโมงครึ่ง ควรวางแผนช่วงเย็นตามเวลานี้" },
  {
    item: "ระยะเวลาเข้าชม",
    value: "ไม่จำกัด",
    note: "FAQ อย่างเป็นทางการระบุว่าเมื่อเข้าไปแล้วไม่จำกัดระยะเวลาเข้าชม",
  },
  {
    item: "การกลับเข้าชมอีกครั้ง",
    value: "ไม่อนุญาต",
    note: "ออกมาแล้วกลับเข้าไปไม่ได้ ควรกินข้าวก่อน และวางแผนชมให้จบในรอบเดียว",
  },
  {
    item: "วันปิดทำการที่ประกาศแล้ว",
    value: "อังคาร 15 ธ.ค. 2026, อังคาร 19 ม.ค. 2027 และอังคาร 9 ก.พ. 2027",
    note: "ประกาศเป็นรายวันและระบุว่าอาจเปลี่ยนแปลงได้ ควรตรวจสอบวันที่คุณจะไป อย่าคิดว่าปิดเป็นวันประจำทุกสัปดาห์",
  },
  {
    item: "Teahouse in a Sea of Light",
    value: "10:30–20:45",
    note: "รับออเดอร์สุดท้าย 20:00 เป็นมุมดื่มชาภายในพิพิธภัณฑ์ ตามเวลาที่ teamLab ประกาศ",
  },
  {
    item: "Sketch Factory (ร้านค้า)",
    value: "11:00–21:00",
    note: "นำภาพที่วาดในผลงาน Graffiti Nature และ Sketch Ocean ไปทำเป็นเข็มกลัด แม่เหล็ก เสื้อยืด และกระเป๋าผ้า",
  },
  {
    item: "เวลาชมโดยทั่วไป",
    value: "ประมาณ 2.5 ชั่วโมง",
    note: "FAQ อย่างเป็นทางการของ teamLab ระบุว่าผู้เข้าชมส่วนใหญ่ใช้เวลาประมาณ 2.5 ชั่วโมง หน้าจองของ Klook แนะนำ 1–2 ชั่วโมง จึงควรเผื่อเวลาตามตัวเลขที่ยาวกว่า",
  },
];

const bookingRows = [
  {
    q: "ตั๋วเปิดขายเมื่อไร?",
    a: "เปิดขายราววันที่ 1 ของเดือน ล่วงหน้า 2 เดือนก่อนวันเข้าชม เช่น ตั๋วเข้าชมเดือนกุมภาพันธ์เปิดขายราว 1 ธันวาคม FAQ อย่างเป็นทางการของ teamLab เตือนว่าวันเสาร์อาทิตย์และวันหยุดอาจขายหมด จึงแนะนำให้ซื้อทันทีที่กำหนดวันได้",
  },
  {
    q: "ต้องระบุเวลาเข้าชมไหม?",
    a: "ต้องระบุ Entrance Pass แบบปกติซื้อโดยระบุวันและเวลาเข้าชม ราคาที่แสดงจึงขึ้นอยู่กับเวลาที่เลือก ยกเว้น Flexible Pass ที่เลือกเฉพาะวันที่เข้าชม แล้วเข้าได้ทุกเวลาในช่วงเปิดทำการ",
  },
  {
    q: "เปลี่ยนวันได้ไหม?",
    a: "ได้ สำหรับตั๋วที่ซื้อจากเว็บไซต์ขายตั๋วอย่างเป็นทางการของ teamLab โดยกด 'Modify ticket date' บนตั๋ว QR เปลี่ยนได้สูงสุด 3 ครั้ง และต้องเปลี่ยนอย่างช้า 2 ชั่วโมงก่อนเวลาบนตั๋ว ช่องทางซื้ออื่นมีเงื่อนไขแตกต่างกันไป ควรอ่านเงื่อนไขในหน้าชำระเงินก่อนจ่าย",
  },
  {
    q: "ราคาเปลี่ยนตามวันไหม?",
    a: "ราคาตั๋วผู้ใหญ่เปลี่ยนตามวันเข้าชม teamLab ระบุว่าตั๋วผู้ใหญ่ใช้ระบบราคาผันแปรตามวันและเวลา ¥3,800 คือราคาที่ประกาศ ส่วนตั๋วอายุ 13–17 ปี 4–12 ปี และตั๋วฟรีเป็นราคาคงที่",
  },
  {
    q: "ซื้อตั๋วหน้างานได้ไหม?",
    a: "ได้ ถ้าตั๋วในรอบเวลานั้นยังไม่หมด ในวันเข้าชมซื้อได้จากเว็บไซต์ขายตั๋วอย่างเป็นทางการหรือเครื่องขายตั๋วที่พิพิธภัณฑ์ ตั๋วหน้างานแพงกว่าราคาออนไลน์ ¥200 และวันที่ขายหมดแล้วก็ซื้อจากเครื่องไม่ได้ ถ้าไปวันเสาร์อาทิตย์ วันหยุด หรือช่วงเย็น ให้ถือว่าการซื้อหน้างานเป็นทางสำรอง",
  },
  {
    q: "ต้องเตรียมอะไรไปบ้าง?",
    a: "ตั๋ว QR และบัตรประจำตัวถ้ามีผู้ร่วมเดินทางอายุ 13–17 ปี เพราะจะตรวจที่ประตูทางเข้า รถเข็นเด็กนำเข้าไปข้างในไม่ได้ ต้องฝากไว้ที่จุดฝากสัมภาระ",
  },
];

const venueRows = [
  {
    venue: "teamLab Biovortex Kyoto",
    where: "เขตมินามิ เดิน 7 นาทีจากสถานีเกียวโต",
    what: "4 ชั้น กว่า 10,000 ตร.ม. ผลงานกว่า 50 ชิ้น พิพิธภัณฑ์ teamLab ที่ใหญ่ที่สุดในญี่ปุ่น",
    when: "9:00–21:00 เข้าชมได้ช้าที่สุด 19:30 ระบุเวลาเข้าชมหรือใช้ Flexible Pass",
    adult: "¥3,800 (ราคาผันแปร)",
  },
  {
    venue: "teamLab Planets TOKYO",
    where: "โทโยสุ โตเกียว",
    what: "เดินเท้าเปล่า มีโซนน้ำลึกถึงระดับเข่าผู้ใหญ่",
    when: "กลางวันและเย็น เข้าชมตามรอบทุก 30 นาที",
    adult: "เริ่มต้น ¥3,800",
  },
  {
    venue: "teamLab Borderless",
    where: "อาซาบุไดฮิลส์ โตเกียว",
    what: "เขาวงกตที่เดินชมได้โดยไม่มีเส้นทางตายตัว",
    when: "กลางวันและเย็น ระบุเวลาเข้าชมหรือใช้ Flexible Pass",
    adult: "เริ่มต้น ¥3,400",
  },
  {
    venue: "teamLab Botanical Garden Osaka",
    where: "สวนพฤกษศาสตร์นางาอิ โอซาก้า",
    what: "กลางแจ้ง ภายในสวนพฤกษศาสตร์ที่เปิดให้บริการจริง",
    when: "เปิดเฉพาะกลางคืน ไม่เปิดก่อน 18:00",
    adult: "¥1,800 (ราคาผันแปร)",
  },
];

const steps = [
  {
    title: "ตรวจสอบวันที่จะไปกับวันปิดทำการที่ประกาศไว้",
    desc: "ควรตรวจสอบเรื่องนี้เป็นอันดับแรก เพราะเป็นข้อผิดพลาดที่หลีกเลี่ยงได้ง่ายที่สุด teamLab ประกาศวันปิดทำการ 15 ธันวาคม 2026, 19 มกราคม 2027 และ 9 กุมภาพันธ์ 2027 และระบุว่าวันปิดอาจเปลี่ยนแปลงได้ จึงควรตรวจสอบวันที่ต้องการเข้าชมในปฏิทินอย่างเป็นทางการ แทนการคาดเดาจากวันในสัปดาห์",
  },
  {
    title: "เลือกเวลาเข้าชมก่อนเทียบราคา",
    desc: "ตั๋วผู้ใหญ่ใช้ราคาผันแปรตามวันและเวลา ¥3,800 ที่เห็นกันทั่วไปจึงเป็นราคาขั้นต่ำ ลองเลือกช่วงเวลาที่เหมาะกับแผนการเดินทางในเกียวโต แล้วเทียบราคาที่ปฏิทินแสดงก่อนตัดสินใจ",
  },
  {
    title: "เลือกระหว่าง Entrance Pass กับ Flexible Pass ¥12,000",
    desc: "Entrance Pass ถูกกว่าแต่ต้องเข้าตามเวลาที่ระบุ Flexible Pass เลือกเฉพาะวันที่เข้าชมและเข้าได้ทุกเวลาในช่วงเปิดทำการ คุ้มที่จะจ่ายเพิ่มในวันที่เที่ยววัดซึ่งอาจใช้เวลานานกว่าที่คิด",
  },
  {
    title: "เลือกช่องทางซื้อที่มีเงื่อนไขเหมาะกับแผนการเดินทาง",
    desc: "เว็บไซต์ขายตั๋วอย่างเป็นทางการของ teamLab เป็นช่องทางที่เปลี่ยนวันจากตั๋ว QR ได้สูงสุด 3 ครั้ง หน้าจองของ Klook จองและชำระเงินผ่านหน้าภาษาอังกฤษได้และรองรับบัตรที่ออกนอกญี่ปุ่น ส่วน GetYourGuide ก็ขายตั๋วพิพิธภัณฑ์เดียวกัน มีประโยชน์เมื่อเวลาที่ต้องการขายหมดในช่องทางหนึ่ง",
  },
  {
    title: "ดูเส้นทางเดินก่อน แล้วค่อยวางแผนช่วงเย็น",
    desc: "ตามข้อมูลของ teamLab พิพิธภัณฑ์อยู่ห่างจากทางออก Hachijo East ของสถานีเกียวโตโดยเดินเพียง 7 นาที และเดิน 11 นาทีจากสถานีชิจิโจของสาย Keihan เวลาเข้าชมได้ช้าที่สุดคือ 19:30 และปิด 21:00 ถ้าเข้าชมช่วงค่ำก็เดินกลับสถานีได้ ไม่ต้องนั่งรถบัสข้ามเมือง จึงเป็นเหตุผลที่ควรพักย่านสถานีเกียวโต",
  },
  {
    title: "ฝากรถเข็นเด็กไว้ และตรวจสอบเรื่องบัตรประจำตัว",
    desc: "FAQ อย่างเป็นทางการระบุว่านำรถเข็นเด็กเข้าไปข้างในไม่ได้ ต้องฝากไว้ที่จุดฝากสัมภาระ และผู้ที่อายุ 13–17 ปีต้องแสดงบัตรประจำตัวที่ประตูทางเข้าเพื่อใช้ตั๋วราคา ¥2,800 ซึ่งลืมได้ง่ายถ้าซื้อตั๋วไว้หลายสัปดาห์ก่อน",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ตั๋ว teamLab เกียวโตราคาเท่าไร?",
    a: `ตามราคาอย่างเป็นทางการของ teamLab Biovortex Kyoto ที่ตรวจสอบเมื่อ ${RECHECKED}: ผู้ใหญ่อายุ 18 ปีขึ้นไป ¥3,800 อายุ 13–17 ปี ¥2,800 อายุ 4–12 ปี ¥1,800 และเด็กอายุไม่เกิน 3 ปีเข้าฟรี หากซื้อตั๋วหน้างานต้องจ่ายเพิ่ม ¥200 ราคาผู้ใหญ่ต้องดูให้ดี เพราะ teamLab ระบุว่าตั๋วผู้ใหญ่ใช้ระบบราคาผันแปร ราคาจึงเปลี่ยนตามวันและเวลาเข้าชมที่เลือก ¥3,800 คือราคาขั้นต่ำ ไม่ใช่ราคาคงที่ นอกจากนี้ยังมี Flexible Pass ราคา ¥12,000 ทั้งผู้ใหญ่และเด็ก เลือกเฉพาะวันที่เข้าชมและเข้าได้ทุกเวลาในช่วงเปิดทำการ ผู้ที่อายุ 13–17 ปีต้องแสดงบัตรประจำตัวที่ประตูทางเข้า ถ้ามีผู้ร่วมเดินทางในช่วงอายุนี้ ควรพกพาสปอร์ตไปด้วย`,
  },
  {
    q: "teamLab Biovortex Kyoto เปิดกี่โมง?",
    a: `teamLab เกียวโตเปิด 9:00–21:00 เข้าชมได้ช้าที่สุด 19:30 เป็นเวลาอย่างเป็นทางการของ teamLab ที่ตรวจสอบเมื่อ ${RECHECKED} และระบุว่าอาจเปลี่ยนแปลงได้ FAQ อย่างเป็นทางการระบุว่าเมื่อเข้าไปแล้วไม่จำกัดเวลา และผู้เข้าชมส่วนใหญ่ใช้เวลาประมาณ 2.5 ชั่วโมง ถ้าอยากชมให้ครบควรเข้าภายในราว 18:30 วันปิดทำการที่ประกาศไว้คือ 15 ธันวาคม 2026, 19 มกราคม 2027 และ 9 กุมภาพันธ์ 2027 ภายในมี Teahouse in a Sea of Light เปิด 10:30–20:45 (รับออเดอร์สุดท้าย 20:00) และร้าน Sketch Factory เปิด 11:00–21:00 กลับเข้าใหม่ไม่ได้ จึงควรวางแผนชมให้จบในรอบเดียว`,
  },
  {
    q: "ซื้อออนไลน์กับซื้อหน้างานราคาเท่ากันไหม?",
    a: `ไม่เท่ากัน ออนไลน์ถูกกว่า ¥200 teamLab ระบุว่าตั๋วที่ซื้อหน้างานจะมีค่าธรรมเนียมเพิ่ม ¥200 จากราคาออนไลน์ ทั้ง Entrance Pass และ Flexible Pass ¥12,000 และการซื้อออนไลน์เป็นวิธีเดียวที่จองเวลาเข้าชมล่วงหน้าได้ ในวันเข้าชม เว็บไซต์ขายตั๋วอย่างเป็นทางการและเครื่องขายตั๋วที่พิพิธภัณฑ์จะขายได้เฉพาะเมื่อเวลานั้นยังไม่ขายหมด ตรวจสอบเมื่อ ${RECHECKED} จากหน้าเว็บไซต์อย่างเป็นทางการของพิพิธภัณฑ์`,
  },
  {
    q: "ต้องจองตั๋ว teamLab Biovortex Kyoto ล่วงหน้าไหม?",
    a: `ควรจอง ตั๋วเปิดขายราววันที่ 1 ของเดือน ล่วงหน้า 2 เดือนก่อนวันเข้าชม และ FAQ อย่างเป็นทางการเตือนว่าวันเสาร์อาทิตย์และวันหยุดอาจขายหมด (ตรวจสอบเมื่อ ${RECHECKED}) Entrance Pass แบบปกติซื้อโดยระบุวันและเวลาเข้าชม การจองล่วงหน้าจึงเป็นการเลือกเวลาที่ต้องการ ไม่ใช่การประหยัดเงิน teamLab รายงานว่ามีผู้เข้าชมกว่าหนึ่งล้านคนใน 9 เดือนแรกหลังเปิด ถ้าไปวันเสาร์อาทิตย์หรือวันหยุดจึงควรจองเวลาไว้ก่อน การจองเร็วที่นี่ก็ยืดหยุ่นกว่าที่อื่น เพราะตั๋วที่ซื้อจากเว็บไซต์ขายตั๋วอย่างเป็นทางการของ teamLab เปลี่ยนวันจากตั๋ว QR ได้สูงสุด 3 ครั้ง ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "จากสถานีเกียวโตไป teamLab เกียวโตอย่างไร?",
    a: `เดินประมาณ 7 นาทีจากทางออก Hachijo East ของสถานีเกียวโต ซึ่งอยู่ฝั่งใต้ของสถานี ฝั่งเดียวกับประตูตรวจตั๋วชินคันเซ็น ตามข้อมูลของ teamLab ที่ตรวจสอบเมื่อ ${RECHECKED} ถ้ามาสาย Keihan ให้ลงที่สถานีชิจิโจ แล้วเดินประมาณ 11 นาที teamLab Biovortex Kyoto ตั้งอยู่ที่ 21-5 Higashikujo Higashi-Iwamotocho เขตมินามิ จึงแวะได้ในบ่ายวันที่เดินทางถึงก่อนเช็กอิน หรือเช้าวันเดินทางกลับโดยฝากกระเป๋าไว้ในล็อกเกอร์ที่สถานี`,
  },
];

const SAME_DAY_TH: Partial<KlookSameDayCard>[] = [
  {
    label: "ทัวร์เดินเที่ยวเกียวโตและ teamLab Biovortex",
    kind: "ทัวร์",
    ctaLabel: "ดูทัวร์เดินเกียวโตและ teamLab →",
    why: "เที่ยววัดนิชิฮงกันจิและชมการแสดงแสงสีที่สถานีเกียวโตกับไกด์นำเที่ยว แล้วปิดท้ายทัวร์ด้วยการเข้าชม teamLab Biovortex",
  },
  {
    label: "โรงแรมย่านสถานีเกียวโต",
    kind: "โรงแรม",
    ctaLabel: "ดูโรงแรมย่านสถานีเกียวโต →",
    why: "เข้าชมได้ช้าที่สุด 19:30 และปิด 21:00 จากทางออก Hachijo East เดินกลับเพียง 7 นาที",
  },
  {
    label: "ทัวร์ 1 วันในเกียวโต: ฟูชิมิอินาริ อาราชิยามะ และคิโยมิสึเดระ",
    kind: "ทัวร์ 1 วัน",
    ctaLabel: "ดูทัวร์ 1 วันในเกียวโต →",
    why: "สำหรับช่วงกลางวัน: ทัวร์พร้อมไกด์ที่ออกจากฝั่ง Hachijo ของสถานีเกียวโต ฝั่งเดียวกับพิพิธภัณฑ์",
  },
];
const sameDayCards: KlookSameDayCard[] = teamlabKyotoSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_TH[i] ?? {}),
);

const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "ทัวร์เดินเที่ยวเกียวโตและ teamLab Biovortex",
    ctaLabel: "ดูทัวร์เดินเที่ยวเกียวโต →",
    why: "การชมพิพิธภัณฑ์ใช้เวลาเพียงไม่กี่ชั่วโมงของวัน ทัวร์นี้จัดช่วงก่อนเข้าชมให้ คือวัดนิชิฮงกันจิและการแสดงแสงสีที่สถานีเกียวโต ซึ่งอยู่ไม่ไกลกัน แล้วจบภายใน teamLab",
  },
  {
    label: "โรงแรมย่านสถานีเกียวโต",
    ctaLabel: "ดูโรงแรมย่านสถานีเกียวโตบน Klook →",
    why: "เข้าชมได้ช้าที่สุด 19:30 และปิด 21:00 ถ้าเข้าชมช่วงค่ำก็เดินกลับได้ ไม่ต้องนั่งรถบัส และพิพิธภัณฑ์อยู่ห่างจากทางออก Hachijo East ของสถานีโดยเดินเพียง 7 นาที",
  },
  {
    label: "ทัวร์รถบัสเที่ยวไฮไลต์เกียวโต 1 วัน",
    ctaLabel: "ดูทัวร์ไฮไลต์เกียวโต →",
    why: "ช่วงกลางวันของวันที่จบหลังฟ้ามืด: คิโยมิสึเดระ คินคะคุจิ ฟูชิมิอินาริ และอาราชิยามะ เที่ยวกับไกด์ภายในวันเดียว แล้วกลับถึงตัวเมืองทันเวลาเข้าชมช่วงเย็น",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    why: "การเข้าชมใช้ QR code ที่ระบุเวลา และการเปลี่ยนวันก็ทำบนเว็บไซต์ขายตั๋ว เตรียมอินเทอร์เน็ตมือถือไว้ก่อนจะสะดวกกว่าใช้ Wi-Fi ของสถานี",
  },
];
const tripPrepItems: KlookTripPrepItem[] = teamlabKyotoTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_TH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(kyotoTeamlabBiovortexWalkingTour, LOCALE, {
    title: "ทัวร์เดินเที่ยวเกียวโตและ teamLab Biovortex",
    desc: "ทัวร์เดินแบบกลุ่ม เที่ยววัดนิชิฮงกันจิและชมการแสดงแสงสีที่สถานีเกียวโต แล้วจบภายใน teamLab Biovortex เหมาะถ้าอยากให้พิพิธภัณฑ์เป็นช่วงสุดท้ายของบ่ายที่มีไกด์นำเที่ยว",
  }),
  withKlookLocale(kyotoHighlightBusTour, LOCALE, {
    title: "ทัวร์รถบัสเที่ยวไฮไลต์เกียวโต 1 วัน",
    desc: "คิโยมิสึเดระ คินคะคุจิ ฟูชิมิอินาริ และป่าไผ่อาราชิยามะ เที่ยวกับไกด์ภายในวันเดียว",
  }),
  withKlookLocale(saganoRomanticTrainTicket, LOCALE, {
    title: "ตั๋วรถไฟสายโรแมนติกซากาโนะ",
    desc: "ที่นั่งเที่ยวเดียวบนรถไฟโทรอกโกะ จากสถานีโทรอกโกะซากะถึงสถานีโทรอกโกะคาเมโอกะ เลือกตู้และหมายเลขที่นั่งตอนชำระเงิน",
  }),
  withKlookLocale(kyotoKimonoYumeyakata, LOCALE, {
    title: "เช่ากิโมโนเกียวโต ร้าน Yumeyakata",
    desc: "มีลายให้เลือกกว่า 500 แบบ และระบุวิธีคืนชุดไว้ครบ 3 แบบ: คืนที่ร้านภายใน 17:30 ของวันเดียวกัน คืนวันถัดไป 9:00–17:00 (มีค่าบริการ) หรือส่งคืนทางไปรษณีย์ (มีค่าบริการ)",
  }),
];

const STAY_TH = [
  { area: "สถานีเกียวโต", why: "เป็นจุดเริ่มต้นของรถบัสท่องเที่ยวสาย 100 และ 101 มีรถไฟใต้ดินสายคาราสึมะ และเป็นสถานีปลายทางของรถไฟ Haruka จากสนามบินคันไซ" },
  { area: "คาราสึมะโออิเกะ / ชิโจ", why: "จุดเดียวที่รถไฟใต้ดินสายคาราสึมะและสายโทไซตัดกัน จึงไปได้ทั้งสองฝั่งของเมืองโดยไม่ต้องนั่งรถบัส" },
  { area: "กิออน / ฮิงาชิยามะ", why: "มีรถบัสสาย 100 จากสถานีเกียวโต และสายโทไซที่สถานีซันโจเคฮังและฮิงาชิยามะ เดินไปคิโยมิสึเดระได้" },
  { area: "อาราชิยามะ", why: "ย่านพักเดียวที่รถบัสในเมืองและรถไฟใต้ดินทั้งสองสายไปไม่ถึง ใช้รถไฟ JR สายซากาโนะและรถไฟเคฟุกุ รันเด็นแทน จึงเดินไปป่าไผ่และสะพานโทเก็ตสึเกียวได้ก่อนนักท่องเที่ยวแบบไปเช้าเย็นกลับจะมาถึง" },
];
const stayAreas = whereToStayKyotoAreas.map((area, i) => withKlookLocale(area, LOCALE, STAY_TH[i] ?? {}));

const gygListings = [
  {
    ...gygTeamlabBiovortexKyoto,
    title: "teamLab Biovortex Kyoto",
    what: "หน้าของพิพิธภัณฑ์บน GetYourGuide ขายตั๋วเข้าชมแบบระบุวันของ teamLab ที่ใหญ่ที่สุดในญี่ปุ่น",
  },
  {
    ...gygKyotoEntryTickets,
    title: "ตั๋วเข้าชมสถานที่ในเกียวโต",
    what: "หมวดตั๋วเข้าชมในหน้ารวมของเกียวโต มีพิพิธภัณฑ์นี้อยู่ร่วมกับสถานที่ท่องเที่ยวอื่นในเมืองที่ต้องซื้อตั๋ว",
  },
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋ว teamLab Biovortex Kyoto" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThTeamlabKyotoTicketsPage({ updated }: { updated: PageUpdated }) {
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
            ราคา เวลาเปิด และวันปิดทำการอย่างเป็นทางการ ตรวจสอบอีกครั้งเมื่อ 6 ธันวาคม 2026 สำหรับพิพิธภัณฑ์ teamLab ที่ใหญ่ที่สุดในญี่ปุ่น เดินเพียง 7 นาทีจากสถานีเกียวโต
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ตรวจสอบราคาจากเว็บไซต์ทางการแล้ว", "9:00–21:00 เข้าชมได้ช้าที่สุด 19:30", "เทียบกับ Planets และ Borderless"].map((t) => (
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
            <strong>ตั๋ว teamLab เกียวโต</strong> (ชื่อทางการ <strong>teamLab Biovortex Kyoto</strong>) ราคา <strong>¥3,800</strong> สำหรับผู้ใหญ่อายุ 18 ปีขึ้นไป <strong>¥2,800</strong> สำหรับอายุ 13–17 ปี <strong>¥1,800</strong> สำหรับอายุ 4–12 ปี และเด็กอายุไม่เกิน 3 ปีเข้าฟรี ซื้อหน้างานเพิ่ม <strong>¥200</strong> ราคาตั๋วผู้ใหญ่เปลี่ยนตามวันและเวลาเข้าชม ¥3,800 จึงเป็นราคาขั้นต่ำ ส่วน <strong>Flexible Pass ¥12,000</strong> เลือกเฉพาะวันที่เข้าชม เปิด <strong>9:00–21:00 (เข้าชมได้ช้าที่สุด 19:30)</strong> ผู้เข้าชมส่วนใหญ่ใช้เวลา<strong>ประมาณ 2.5 ชั่วโมง</strong> <strong>เดิน 7 นาทีจากทางออก Hachijo East ของสถานีเกียวโต</strong> และตั๋วเปิดขายราววันที่ 1 ของเดือน ล่วงหน้า 2 เดือน ข้อมูลอย่างเป็นทางการของ teamLab ตรวจสอบล่าสุด {RECHECKED_ISO}
          </p>
          <div className={styles.pickCtaRow} style={{ marginBottom: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              จองเวลาเข้าชม teamLab เกียวโต →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            รู้จัก teamLab Biovortex Kyoto <strong>teamLab Biovortex Kyoto</strong> เปิดเมื่อ <strong>7 ตุลาคม 2025</strong> ที่ 21-5 Higashikujo Higashi-Iwamotocho เขตมินามิ เป็นพิพิธภัณฑ์ teamLab ที่ใหญ่ที่สุดในญี่ปุ่น มีผลงานกว่า 50 ชิ้นใน 4 ชั้น พื้นที่กว่า 10,000 ตารางเมตร และอยู่ห่างจากทางออก Hachijo East ของสถานีเกียวโต<strong>โดยเดินเพียง 7 นาที</strong> ไม่จำกัดระยะเวลาเข้าชม แต่ออกแล้วกลับเข้าไปอีกไม่ได้ วันปิดทำการที่ประกาศไว้คือ 15 ธันวาคม 2026, 19 มกราคม 2027 และ 9 กุมภาพันธ์ 2027 ที่นี่เป็นคนละพิพิธภัณฑ์กับ teamLab สองแห่งในโตเกียว ไม่ใช่นิทรรศการเดียวกันที่ย้ายมา
          </p>
        </section>

        {/* Q1 — price, directly under the lead answer (C01, 2026-12-06) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋ว teamLab เกียวโตราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            ตั๋ว teamLab เกียวโตราคาผู้ใหญ่ ¥3,800 (เปลี่ยนตามวันและเวลา) อายุ 13–17 ปี ¥2,800 อายุ 4–12 ปี ¥1,800 เด็กอายุไม่เกิน 3 ปีเข้าฟรี และหากซื้อตั๋วหน้างานต้องจ่ายเพิ่ม ¥200 ราคาอย่างเป็นทางการของ teamLab ตรวจสอบเมื่อ {RECHECKED_ISO}
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ประเภทตั๋ว", "ราคา", `รายละเอียด (ตรวจสอบเมื่อ ${RECHECKED})`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>ตรวจสอบล่าสุด: {RECHECKED_ISO}</strong> ที่มา:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener">หน้าเว็บไซต์อย่างเป็นทางการของ teamLab Biovortex Kyoto</a> ซึ่งระบุว่าตั๋วผู้ใหญ่ใช้ระบบราคาผันแปรตามวันและเวลา ราคาในตารางอ้างอิงจากข้อมูลตั๋วในหน้าเว็บไซต์ดังกล่าว ยอดที่ต้องจ่ายจริงดูได้จากหน้าชำระเงินเท่านั้น ราคาอย่างเป็นทางการของสถานที่อื่นดูได้ใน{" "}
            <Link href="/th/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              ตารางราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น
            </Link>
          </p>

          <h2 className={styles.pickName} style={{ marginTop: "1.75rem", marginBottom: "0.6rem" }}>
            ซื้อออนไลน์กับซื้อหน้างานราคาเท่ากันไหม?
          </h2>
          <p className={styles.bodyText}>
            <strong>ไม่เท่ากัน ต่างกัน ¥200</strong> teamLab เก็บค่าธรรมเนียมเพิ่ม ¥200 จากราคาออนไลน์สำหรับตั๋วที่ซื้อหน้างาน ทั้ง Entrance Pass และ Flexible Pass ในวันเข้าชมยังซื้อได้จากเว็บไซต์ขายตั๋วอย่างเป็นทางการหรือเครื่องขายตั๋วที่พิพิธภัณฑ์ แต่เฉพาะเมื่อตั๋วในรอบเวลานั้นยังไม่หมด การซื้อออนไลน์ล่วงหน้าจึงทั้งถูกกว่าและมั่นใจได้ว่าจะได้เวลาที่ต้องการ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              จองตั๋ว teamLab เกียวโตออนไลน์ →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="จองตั๋ว teamLab เกียวโตแล้วใช่ไหม? เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>สรุปข้อมูลสำคัญ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ผู้ใหญ่ / อายุ 4–12 ปี</p>
                <p className={styles.verdictStatValue}>¥3,800 / ¥1,800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาเปิด</p>
                <p className={styles.verdictStatValue}>9:00–21:00 เข้าชมได้ช้าที่สุด 19:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>การเดินทาง</p>
                <p className={styles.verdictStatValue}>เดิน 7 นาทีจากสถานีเกียวโต</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Flexible Pass</p>
                <p className={styles.verdictStatValue}>¥12,000 เลือกเฉพาะวันที่เข้าชม</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> จองโดยเลือกเวลาเข้าชม ไม่ใช่แค่วัน ตั๋วผู้ใหญ่ใช้ราคาผันแปร ราคาในปฏิทินการจองสำหรับวันที่ต้องการเข้าชมจึงเป็นราคาจริง และถ้าแผนการเดินทางที่เกียวโตยังอาจเปลี่ยน ให้ซื้อจากเว็บไซต์อย่างเป็นทางการของ teamLab เพราะเป็นตั๋วที่เปลี่ยนวันได้ 3 ครั้ง
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                จองตั๋ว teamLab เกียวโต →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="ก่อนและหลังเวลาเข้าชม: ทางไป ช่วงกลางวัน และที่พัก" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ที่ตั้ง</span>
          <h2 className={styles.sectionTitle}>teamLab Biovortex Kyoto อยู่ที่ไหน?</h2>
          <p className={styles.bodyText}>
            ที่อยู่คือ <strong>21-5 Higashikujo Higashi-Iwamotocho เขตมินามิ เกียวโต</strong> และตัวเลขที่สำคัญคือ <strong>7 นาที</strong> ซึ่งเป็นเวลาเดินจาก<strong>ทางออก Hachijo East</strong> ของสถานีเกียวโตตามที่ teamLab ประกาศ ประตูนี้อยู่ฝั่งใต้ของสถานี ฝั่งเดียวกับประตูตรวจตั๋วชินคันเซ็น ถ้ามาสาย Keihan สถานีชิจิโจอยู่ห่างประมาณ เดิน 11 นาที
          </p>
          <p className={styles.bodyText}>
            นี่คือเหตุผลที่พิพิธภัณฑ์นี้ใส่ในแผนการเดินทางที่เกียวโตได้ง่ายเป็นพิเศษ สถานที่ส่วนใหญ่ในเกียวโตต้องนั่งรถบัสหรือเปลี่ยนรถไฟใต้ดิน แต่ที่นี่เดินไปได้ในบ่ายวันที่เดินทางถึงก่อนเช็กอิน หรือเช้าวันเดินทางกลับโดยฝากกระเป๋าไว้ในล็อกเกอร์ที่สถานี และทำให้<strong>การพักย่านสถานีเกียวโต</strong>คุ้มกว่าปกติสำหรับที่นี่ ถ้าเข้าชม 19:00 พอปิดก็ไม่ต้องรีบไปขึ้นรถ เส้นทางรถบัสและรถไฟใต้ดินสองสายสำหรับที่อื่นดูได้ใน{" "}
            <Link href="/guides/transport/kyoto-transportation" hrefLang="en" style={linkStyle}>
              คู่มือการเดินทางในเกียวโต (ภาษาอังกฤษ)
            </Link>{" "}
            และ{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en" style={linkStyle}>
              คู่มือที่พักเกียวโต (ภาษาอังกฤษ)
            </Link>{" "}
            เปรียบเทียบย่านที่พักด้วยหลักเดียวกัน
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบที่อยู่และเวลาเดินจากทั้งสองสถานีเมื่อ {CHECKED} เวลาเดินจากสถานีมาจากหน้าเว็บไซต์อย่างเป็นทางการของ teamLab ส่วนที่อยู่โดยละเอียดมาจากหน้าจองพิพิธภัณฑ์ของ Klook พิพิธภัณฑ์เปิดเมื่อ 7 ตุลาคม 2025 และ teamLab ระบุว่าเป็นแห่งที่ใหญ่ที่สุดในญี่ปุ่น มีผลงานกว่า 50 ชิ้นใน 4 ชั้น พื้นที่กว่า 10,000 ตารางเมตร
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลาเปิด</span>
          <h2 className={styles.sectionTitle}>teamLab Biovortex Kyoto เปิดกี่โมง?</h2>
          <p className={styles.bodyText}>
            teamLab Biovortex Kyoto เปิด 9:00–21:00 เข้าชมได้ช้าที่สุด 19:30 และเมื่อเข้าไปแล้วไม่จำกัดเวลา ผู้เข้าชมส่วนใหญ่ใช้เวลาประมาณ 2.5 ชั่วโมง วันปิดทำการที่ประกาศไว้คือ 15 ธันวาคม 2026, 19 มกราคม 2027 และ 9 กุมภาพันธ์ 2027 ควรวางแผนช่วงเย็นตามเวลาเข้าชมได้ช้าที่สุด ไม่ใช่เวลาปิด
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["รายการ", "ข้อมูล", "หมายเหตุ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.value}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>ตรวจสอบล่าสุด: {RECHECKED_ISO}</strong> ที่มา:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener">หน้าเว็บไซต์อย่างเป็นทางการของ teamLab Biovortex Kyoto</a> (เวลาเปิด เวลาเข้าชมได้ช้าที่สุด การกลับเข้าชมอีกครั้ง วันปิดทำการ และ Sketch Factory ซึ่งระบุว่าอาจเปลี่ยนแปลงได้ทั้งหมด) และ{" "}
            <a href={OFFICIAL_FAQ_URL} target="_blank" rel="noopener">FAQ อย่างเป็นทางการ</a> (ไม่จำกัดระยะเวลาเข้าชม ส่วนใหญ่ใช้เวลาประมาณ 2.5 ชั่วโมง และ &ldquo;เวลาเปิดเปลี่ยนตามฤดูกาล&rdquo;) ส่วน 1–2 ชั่วโมงเป็นตัวเลขจากหน้าจองของ Klook วันปิดทำการนอกจาก 3 วันที่ประกาศไว้ยังไม่มีการประกาศ ควรตรวจสอบวันที่ต้องการเข้าชมในปฏิทิน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจองตั๋ว teamLab เกียวโตล่วงหน้าไหม?</h2>
          <p className={styles.bodyText}>
            ควรจองล่วงหน้า แต่ไม่ใช่เพียงเพราะตั๋วอาจขายหมด การเข้าชมต้องระบุเวลา การจองล่วงหน้าจึงเป็นการเลือกเวลาที่ต้องการ ไม่ใช่การประหยัดเงิน และถ้าแผนเปลี่ยนก็ไม่ใช่ปัญหาใหญ่อย่างที่คิด เพราะตั๋วจากเว็บไซต์อย่างเป็นทางการของ teamLab เปลี่ยนวันได้สูงสุด 3 ครั้ง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["คำถาม", `ข้อมูลอย่างเป็นทางการของ teamLab (ตรวจสอบเมื่อ ${CHECKED})`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            มี 3 ช่องทางซื้อ และเงื่อนไขไม่เหมือนกัน เว็บไซต์ขายตั๋วอย่างเป็นทางการของ teamLab เปลี่ยนวันจากตั๋ว QR ได้ 3 ครั้ง หน้าจองของ Klook จองและชำระเงินผ่านหน้าภาษาอังกฤษได้ รองรับบัตรที่ออกนอกญี่ปุ่น และแนะนำเวลาชม 1–2 ชั่วโมง ส่วน GetYourGuide ก็ขายตั๋วพิพิธภัณฑ์เดียวกัน มีประโยชน์ในวันที่เวลาเข้าชมในช่องทางหนึ่งขายหมดแล้ว พิพิธภัณฑ์ที่รายงานว่ามีผู้เข้าชมกว่าหนึ่งล้านคนใน 9 เดือนแรก ไม่ควรรอซื้อในวันเข้าชม
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋วบน Klook →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            <KlookLink href={WALKING_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูทัวร์เกียวโตแบบมีไกด์ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>teamLab เกียวโตหรือ teamLab โตเกียว แบบไหนดีกว่า?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            โดยทั่วไปควรเลือกตามเมืองที่พัก ทั้ง 4 แห่งเป็นคนละพิพิธภัณฑ์ ไม่ใช่นิทรรศการเดียวที่จัดใน 4 ที่ จุดที่เกียวโตดีกว่าชัดเจนคือขนาดและการเดินทาง เป็นแห่งที่ใหญ่ที่สุดใน 4 แห่ง และเป็นแห่งเดียวที่เดินจากสถานีชินคันเซ็นได้ภายใน 7 นาที
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่", "ที่ตั้ง", "ลักษณะ", "เวลาเปิด", "ราคาผู้ใหญ่"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {venueRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.when}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ข้อมูลเกียวโตตรวจสอบเมื่อ {CHECKED} ส่วนอีก 3 แห่งเป็นตัวเลขที่ตรวจสอบไว้ใน{" "}
            <Link href="/th/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              คู่มือ teamLab Planets
            </Link>{" "}
            <Link href="/th/guides/attractions/teamlab-borderless-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              คู่มือ teamLab Borderless
            </Link>{" "}
            และ{" "}
            <Link href="/th/guides/attractions/teamlab-botanical-garden-osaka-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              คู่มือ teamLab Botanical Garden Osaka
            </Link>{" "}
            ซึ่งแต่ละหน้ามีวันที่ตรวจสอบของตัวเอง ทั้ง 4 แห่งกำหนดราคาผู้ใหญ่ตามวัน ทุกตัวเลขจึงเป็นราคาเริ่มต้น ไม่ใช่ราคาคงที่
          </p>
        </section>

        <KlookTripPrep
          label="กิจกรรมอื่นในวันเดียวกัน"
          heading="ควรจองอะไรเพิ่มก่อนและหลังเวลาเข้าชม teamLab?"
          intro="การชมพิพิธภัณฑ์ใช้เวลาเพียงไม่กี่ชั่วโมงของวัน และเพราะอยู่ติดสถานี จึงใส่ไว้ตอนต้นหรือตอนท้ายของวันได้ง่าย รายการเหล่านี้เข้ากับการเข้าชมแบบระบุเวลาที่อยู่ห่างจากประตูตรวจตั๋วชินคันเซ็นโดยเดินเพียง 7 นาที"
          items={tripPrepItems}
        />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ขั้นตอนการจอง</span>
          <h2 className={styles.sectionTitle}>จองตั๋ว teamLab เกียวโตอย่างไร?</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว teamLab เกียวโต →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            สถานที่ในร่มใกล้สถานีเกียวโตอีกสองแห่ง: <Link href="/guides/attractions/kyoto-aquarium-tickets" hrefLang="en" style={linkStyle}>พิพิธภัณฑ์สัตว์น้ำเกียวโต (ภาษาอังกฤษ)</Link> และ<Link href="/guides/attractions/kyoto-railway-museum-tickets" hrefLang="en" style={linkStyle}>พิพิธภัณฑ์รถไฟเกียวโต (ภาษาอังกฤษ)</Link> ในสวนอุเมโคจิ
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="หนึ่งวันในเกียวโตที่มีพิพิธภัณฑ์อยู่ด้วย"
          intro="สามแบบที่ใส่ก่อนหรือหลังเวลาเข้าชมได้: ทัวร์เดินเที่ยวที่ปิดท้ายด้วยการเข้าชมพิพิธภัณฑ์ ทัวร์พร้อมไกด์ที่พาไปวัด 4 แห่งซึ่งถ้าไปเองต้องนั่งรถบัสทั้งวัน และกิจกรรมยอดนิยมของเกียวโตอีกสองอย่าง เปิดหน้าจองเพื่อดูที่ว่างและราคาปัจจุบันในวันที่คุณจะไป"
          tours={tourPicks}
        />

        <KlookStayAreas
          heading="พักที่ไหนถ้าเข้าชมช่วงค่ำ"
          intro="เข้าชมได้ช้าที่สุด 19:30 และพิพิธภัณฑ์ปิด 21:00 ที่นี่จึงเป็นหนึ่งในไม่กี่สถานที่ในเกียวโตที่การพักย่านสถานีเกียวโตเป็นตัวเลือกที่ดีที่สุด เพราะเดินกลับเพียง 7 นาที ส่วนย่านที่พักอีกสามแห่งเหมาะกับช่วงอื่นของทริป"
          areas={stayAreas}
        />

        <GygCompare
          slug={GYG_SLUG}
          heading="มีขายบน GetYourGuide ด้วย"
          intro="ตั๋วเข้าพิพิธภัณฑ์เป็นสิ่งที่ควรเปิดดูช่องทางซื้อที่สองไว้ teamLab ขายตั๋วที่นี่ตามวันและเวลาเข้าชม ในวันที่คนเยอะ คำถามจึงไม่ใช่ช่องทางไหนถูกกว่า แต่เป็นช่องทางไหนยังมีเวลาที่คุณต้องการ"
          listings={gygListings}
        />

        <Related
          items={[
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "ตั๋ว teamLab Fukuoka 2026: ราคา เวลา และการจอง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/teamlab-planets-tickets", title: "ตั๋ว teamLab Planets 2026 ราคา เวลา" },
            { href: "/th/guides/attractions/teamlab-borderless-tickets", title: "ตั๋ว teamLab Borderless (2026): ราคา รอบเวลา และช่องทางซื้อ" },
            { href: "/th/guides/attractions/teamlab-botanical-garden-osaka-tickets", title: "ตั๋ว teamLab Botanical Garden Osaka ราคาเท่าไร? ¥1,800" },
            { href: "/guides/attractions/things-to-do-kyoto", title: "เที่ยวเกียวโต (2026): ที่ไหนควรจองก่อน ที่ไหนไปได้เลย (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/where-to-stay-in-kyoto", title: "ที่พักเกียวโต (2026): เทียบย่านตามสายรถไฟและรถบัส (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "เช่ากิโมโนเกียวโต (2026): ราคา ร้าน และสิ่งที่รวมอยู่ (ภาษาอังกฤษ)" },
            { href: "/guides/transport/kyoto-transportation", title: "การเดินทางในเกียวโต (2026): เส้นทางไปแต่ละที่และค่าโดยสาร (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/japan-attraction-ticket-prices", title: "ราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น 2026: ราคาอย่างเป็นทางการและเงื่อนไขการจอง" },
            { href: "/guides/attractions", title: "ดูสถานที่เที่ยวอื่นในญี่ปุ่น → (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เลือกเวลาเข้าชม ไม่ใช่แค่วัน</h2>
            <p className={styles.ctaBannerDesc}>
              ตั๋วผู้ใหญ่ใช้ราคาผันแปรตามวันและเวลา ราคาในปฏิทินการจองสำหรับวันที่ต้องการเข้าชมจึงเป็นราคาจริง เข้าชมได้ช้าที่สุด 19:30 พิพิธภัณฑ์อยู่เดินเพียง 7 นาทีจากสถานีเกียวโต และตั๋วที่ซื้อจากเว็บไซต์อย่างเป็นทางการเปลี่ยนวันได้ 3 ครั้ง
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋ว teamLab เกียวโต →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
