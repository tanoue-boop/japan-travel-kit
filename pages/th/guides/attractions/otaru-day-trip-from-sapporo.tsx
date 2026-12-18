import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WinterBookingTop from "../../../../components/WinterBookingTop";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  capeKamuiOtaruCanalCruiseDayTour,
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruAsarigawaSkiDayTour,
  otaruCanalCruiseSealCarving,
  otaruShakotanYoichiCoachTour,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoKokusaiSkiOtaruAquariumDayTour,
  sapporoSnowFestivalStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import {
  sapporoKokusaiOtaruDayTour,
  yoichiOtaruWalkingTour,
} from "../../../../lib/klook-links-winter-hokkaido";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import OtaruTenguyamaLine from "../../../../components/OtaruTenguyamaLine";
import Stay22Map from "../../../../components/Stay22Map";

// Added 12 Dec 2026 (task jtk-20261212-TR02). Mirrors the English guide
// (pages/guides/attractions/otaru-day-trip-from-sapporo.tsx) section for section; every figure,
// date and source comes from that page and none was added for this edition. The title leads
// with เที่ยวโอตารุ 1 วัน จากซัปโปโร, the Thai search term.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/otaru-day-trip-from-sapporo";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "เที่ยวโอตารุ 1 วัน จากซัปโปโร" }];

const OWN = dateLabel("2026-11-01", LOCALE);
const SEASON_ISO = "2026-11-06";
const SEASON = dateLabel(SEASON_ISO, LOCALE);
const FESTIVAL_CHECKED = dateLabel("2026-10-30", LOCALE);
const JMA_CHECKED = dateLabel("2026-10-28", LOCALE);
const LAST_CHECKED = dateLabel("2026-11-17", LOCALE);

const JR_FARE = "¥800";
const JR_FAST = "ประมาณ 35 นาที";
const BUS_FARE = "¥730";
const BUS_RETURN = "¥1,360";
const CRUISE_DAY = "¥1,800";
const CRUISE_NIGHT = "¥2,000";
const CRUISE_CHILD = "¥500";
const AIRPORT_FARE = "¥1,230";
const FEB_MAX = "0.4°C";
const SNOW_LIGHT_PATH = "6–13 กุมภาพันธ์ 2027";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const transportRows = [
  {
    leg: "คำตอบหลัก: ซัปโปโร → โอตารุ ด้วย JR Rapid Airport (快速エアポート)",
    time: "ประมาณ 35 นาที",
    fare: `ผู้ใหญ่เที่ยวเดียว ${JR_FARE} แบบไม่ระบุที่นั่ง; ที่นั่ง u-seat แบบระบุที่นั่ง (ตู้ที่ 4) ¥1,800`,
    note: `วิธีหลักที่ไม่ต้องจองอะไรเลย ตู้ที่ 1, 2, 3, 5 และ 6 เป็นแบบไม่ระบุที่นั่ง เป็นขบวนเดียวกับที่วิ่งไปสนามบินนิวชิโตเสะ จึงมีหลายขบวนต่อชั่วโมง และใช้ Kitaca, Suica, PASMO แตะที่ประตูตรวจตั๋วได้ทั้งหมด ค่าโดยสารและเวลาตรวจสอบซ้ำบนเว็บไซต์ JR Hokkaido เมื่อ ${LAST_CHECKED}`,
  },
  {
    leg: "ซัปโปโร → โอตารุ รถไฟธรรมดา (普通)",
    time: "ประมาณ 46 นาที",
    fare: `ผู้ใหญ่ ${JR_FARE} เท่ากับ Rapid`,
    note: "ราคาเท่ากันแต่ช้ากว่าราว 10 นาที จึงควรขึ้นเฉพาะเมื่อเป็นขบวนที่จอดอยู่ที่ชานชาลาพอดี ตัวเลขจากหน้าเดียวกันของ JR Hokkaido เมื่อ 30 ต.ค. 2026",
  },
  {
    leg: "ซัปโปโร → โอตารุ รถบัสทางด่วน (高速おたる号)",
    time: "ประมาณ 1 ชั่วโมงเมื่อผ่านมารุยามะ, 1 ชม. 3 นาทีเมื่อผ่านมหาวิทยาลัยฮอกไกโด, 1 ชม. 5 นาทีเมื่อผ่านโบโยได",
    fare: `เที่ยวเดียว ${BUS_FARE} ไป-กลับ ${BUS_RETURN}`,
    note: `${BUS_FARE} ที่ถูกกว่า ${JR_FARE} คือเหตุผลเดียวที่จะนั่งรถบัส แลกกับเวลาที่เพิ่มขึ้นราว 15 นาทีต่อเที่ยว ค่าโดยสารทางการของ Hokkaido Chuo Bus ตรวจสอบเมื่อ ${OWN}`,
  },
  {
    leg: "สนามบินนิวชิโตเสะ → โอตารุ แบบตรง",
    time: "เร็วที่สุด 73 นาที",
    fare: `${AIRPORT_FARE} คือค่าโดยสารถึงซัปโปโร โอตารุไกลกว่า จึงต้องซื้อตั๋วถึงโอตารุ`,
    note: `ตัวเลขทางการของ JR Hokkaido รถ Rapid Airport วิ่งผ่านซัปโปโรไปถึงโอตารุโดยไม่ต้องเปลี่ยนขบวน ถ้าเครื่องลงก่อนเที่ยง บ่ายวันที่เดินทางถึงก็ไปโอตารุได้ ตรวจสอบเมื่อ ${OWN}`,
  },
  {
    leg: "โอตารุ → โยอิจิ (โรงกลั่น Nikka)",
    time: "ประมาณ 30 นาทีด้วย JR สายหลักฮาโกดาเตะ หรือประมาณ 40 นาทีด้วยรถบัสจากจุดขึ้นรถบัสสถานีโอตารุ",
    fare: "สอบถามที่สถานี หน้าเว็บของผู้ให้บริการที่ตรวจสอบไม่ได้ระบุค่าโดยสารช่วงนี้",
    note: `หน้าการเดินทางทางการของ Nikka มีคำเตือนสำคัญ: "รถไฟระหว่างสถานีโอตารุกับสถานีโยอิจิมีน้อย" โรงกลั่นอยู่ห่างจากสถานีโยอิจิ เดิน 5 นาที ตรวจสอบเมื่อ ${OWN}`,
  },
  {
    leg: "ทัวร์ 1 วันพร้อมไกด์จากซัปโปโร",
    time: "ทั้งวัน รับที่ซัปโปโร",
    fare: "ต่อที่นั่ง ตามวันที่ ราคาบน Klook เปลี่ยนตามวัน จึงต้องเปิดหน้ารายการดู",
    note: "สิ่งที่จ่ายเงินซื้อไม่ใช่ช่วงไปโอตารุซึ่งง่ายอยู่แล้ว แต่เป็นส่วนที่ไปด้วยรถไฟไม่สะดวก ได้แก่ โยอิจิ แหลมคามุย ลานสกี หรือสวนสนุกหิมะ",
  },
];

const stopRows = [
  {
    stop: "คลองโอตารุ (小樽運河)",
    where: "เดินลงเนินจากสถานี JR โอตารุประมาณ 10 นาที",
    allow: "เดิน 30–45 นาที",
    cost: "เดินชมฟรี ล่องเรือแยกต่างหาก",
    note: "ภาพที่เห็นในรูปถ่ายคือแนวโกดังเก่าริมคลองกับโคมไฟแก๊สบนทางเดิน เป็นวิวจุดเดียว ไม่พอสำหรับทั้งบ่าย จึงควรจัดคู่กับการล่องเรือหรือถนนซาไกมาจิ แทนที่จะให้คลองเป็นจุดหมายเดียว",
  },
  {
    stop: "ล่องเรือคลองโอตารุ",
    where: "จุดขายตั๋วและท่าเรือที่สะพานชูโอ เดินจากสถานีไม่ไกล",
    allow: "40 นาที บวกเวลามาถึงก่อนออกเดินทาง 15 นาทีตามที่ผู้ให้บริการขอ",
    cost: `ผู้ใหญ่รอบกลางวัน ${CRUISE_DAY} รอบกลางคืน ${CRUISE_NIGHT} นักเรียนประถม (เด็ก) ${CRUISE_CHILD} ทั้งสองรอบ`,
    note: `ราคาและเวลาทางการของผู้ให้บริการ ตรวจสอบเมื่อ ${SEASON} ราคาผู้ใหญ่เริ่มตั้งแต่ระดับมัธยมต้น ในฤดูหนาวจะใช้เรือแบบมีหลังคา แต่ยังงดให้บริการเมื่ออากาศไม่ดี ซึ่งเกิดขึ้นจริงบ่อยบนชายฝั่งนี้ แนะนำรอบกลางคืน เพราะคลองสวยตอนเปิดโคมไฟมากกว่าตอนกลางวัน`,
  },
  {
    stop: "ถนนซาไกมาจิ (堺町通り)",
    where: "ย่านการค้าเก่าแก่ ต่อจากคลอง",
    allow: "1–2 ชั่วโมง",
    cost: "ฟรี แต่มักจะได้ใช้เงินที่นี่",
    note: "ร้านเครื่องแก้ว ร้านกล่องดนตรี ร้านขนม และนาฬิกาไอน้ำ อยู่ในอาคารธนาคารและโกดังเก่าที่ปรับปรุงใหม่ เวลาส่วนใหญ่ของวันในโอตารุหมดไปที่นี่ และเป็นเหตุผลที่แวะ 2 ชั่วโมงแล้วรู้สึกว่าสั้น",
  },
  {
    stop: "ซูชิ: ถนนร้านซูชิ (Sushiya-dori)และแผงลอยริมทาง",
    where: "ถัดจากคลองเข้าไปไม่กี่ช่วงตึก ไปทางสถานี",
    allow: "มื้อกลางวัน 1 ชั่วโมง",
    cost: "ตามราคาร้าน หน้านี้ไม่ระบุ",
    note: "โอตารุเป็นเมืองท่าประมง ซูชิคือสิ่งที่คนตั้งใจมากินมากกว่ามาถ่ายรูป ร้านดัง ๆ ช่วงสุดสัปดาห์ควรจองไว้ และเป็นการจองเดียวที่วันนี้ต้องใช้จริง ๆ",
  },
  {
    stop: "กระเช้าลอยฟ้าเท็งงุยามะ",
    where: "นั่งรถบัสจากสถานีเข้าไปทางด้านใน",
    allow: "1.5–2 ชั่วโมงรวมเวลาขึ้น",
    cost: "ฤดูหนาว 2026-27 ไป-กลับผู้ใหญ่ ¥2,000 เด็ก ¥1,000; ฤดูร้อน 2026 ผู้ใหญ่ ¥1,800",
    note: `หน้าทางการของกระเช้า ตรวจสอบเมื่อ ${SEASON}: ฤดูหนาวนี้เปิด 28 พ.ย. 2026 – 28 มี.ค. 2027 ทุก 12 นาทีตั้งแต่ 9:00 วันปกติเที่ยวขึ้นสุดท้าย 19:48 เที่ยวลงสุดท้าย 20:00 (ตรวจสอบซ้ำ 11 ธ.ค. 2026) และปิดเร็วกว่าในวันที่ 31 ธ.ค. และ 1–3 ม.ค. ถ้าอยากเห็นไฟของเมืองช่วงค่ำให้ไปช้าหน่อย ฤดูร้อน 2026 เปิด 25 เม.ย. – 3 พ.ย. และระหว่างฤดูปิดซ่อมบำรุง`,
  },
  {
    stop: "โรงกลั่นวิสกี้ Nikka โยอิจิ",
    where: "เมืองถัดไปทางตะวันตก เดิน 5 นาทีจากสถานี JR โยอิจิ",
    allow: "2–3 ชั่วโมงรวมเดินทางไป-กลับ",
    cost: "ทัวร์ชมฟรี บาร์ชิมวิสกี้ในพิพิธภัณฑ์มีค่าใช้จ่าย",
    note: `ข้อความทางการของ Nikka ตรวจสอบเมื่อ ${SEASON}: "ทัวร์ชมโรงกลั่นไม่มีค่าใช้จ่าย" และ "ขอให้จองล่วงหน้า" เปิดจองล่วงหน้าได้สูงสุด 4 สัปดาห์ และไม่รับคิวรอหน้างานในวันนั้น ถ้าไม่ได้จองยังเข้าร้านค้า ร้านอาหาร Rita's Kitchen และพิพิธภัณฑ์ Nikka ได้ แต่เข้าส่วนการผลิตไม่ได้ วันปิดทำการ 23 ธ.ค. – 7 ม.ค. และ 11 มิ.ย.`,
  },
];

const shapeRows = [
  {
    shape: "ครึ่งวัน (ออกจากที่พักจนกลับประมาณ 4 ชั่วโมง)",
    covers: "คลอง ถนนซาไกมาจิ นาฬิกาไอน้ำ และมื้อกลางวัน",
    verdict: "พอที่จะบอกว่าได้เห็นโอตารุแล้ว เหมาะเมื่อเวลาที่เหลือของวันจะใช้ในซัปโปโร",
    note: `รถไฟ ${JR_FARE} สองเที่ยว เวลาบนรถไฟรวมประมาณ 1 ชั่วโมง 10 นาที ออกจากซัปโปโร 9:00 กลับถึง 14:00 ยังมีบ่ายเต็ม ๆ`,
  },
  {
    shape: "ทั้งวัน (ประมาณ 8 ชั่วโมง)",
    covers: "ทั้งหมดข้างต้น บวกล่องเรือคลอง และเท็งงุยามะหรือพิพิธภัณฑ์สัตว์น้ำโอตารุ",
    verdict: "แบบที่คนส่วนใหญ่ควรเลือก เมืองนี้เหมาะกับบ่ายที่ไม่เร่งรีบมากกว่าเช้าที่รีบเดิน",
    note: "เหตุผลที่ควรอยู่นาน: คลองสวยกว่าหลังมืด และในฮอกไกโดตั้งแต่กลางฤดูใบไม้ร่วงถึงต้นฤดูใบไม้ผลิ ฟ้ามืดเร็วพอที่จะได้เห็นโดยไม่ต้องอยู่ดึก",
  },
  {
    shape: "วันยาวรวมโยอิจิ (10 ชั่วโมงขึ้นไป)",
    covers: "เช้าที่โอตารุ บ่ายที่โรงกลั่น Nikka",
    verdict: "คุ้มเพื่อโรงกลั่น และเป็นแบบเดียวของวันนี้ที่ทัวร์พร้อมไกด์ดีกว่าไปเองชัดเจน",
    note: `Nikka ขอให้จองล่วงหน้า และหน้าการเดินทางทางการเตือนว่ารถไฟระหว่างโอตารุกับโยอิจิมีน้อย การจองแบบระบุเวลาที่ปลายเส้นทางซึ่งรถไฟมีน้อยคือปัญหาที่ทัวร์พร้อมไกด์จัดการให้ ตรวจสอบเมื่อ ${OWN}`,
  },
  {
    shape: "ค้างคืนที่โอตารุ",
    covers: "คลองเปิดไฟ มื้อค่ำซูชิ และเช้าวันรุ่งขึ้นก่อนรถทัวร์มาถึง",
    verdict: "ตัวเลือกที่คนมองข้าม และแทบไม่เพิ่มค่าใช้จ่าย เพราะกลับซัปโปโรด้วยรถไฟ ¥800 เที่ยวเดียว",
    note: "แนะนำเป็นพิเศษช่วงสองสัปดาห์แรกของกุมภาพันธ์ ซึ่งมีงาน Snow Light Path ที่โอตารุ และห้องพักในซัปโปโรหายากที่สุดเพราะเทศกาลหิมะ",
  },
];

const faqItems = [
  {
    q: "ไปโอตารุจากซัปโปโรอย่างไร?",
    a: `นั่ง JR Rapid Airport (快速エアポート) จากสถานีซัปโปโร: ${JR_FAST} ผู้ใหญ่เที่ยวเดียว ${JR_FARE} ตามหน้าค่าโดยสารและเส้นทางแนะนำทางการของ JR Hokkaido (ตรวจสอบซ้ำ ${LAST_CHECKED}) ตู้ที่ 1, 2, 3, 5 และ 6 เป็นแบบไม่ระบุที่นั่ง และแตะ Kitaca, Suica, PASMO ที่ประตูตรวจตั๋วได้ จึงไม่ต้องซื้อล่วงหน้า ที่นั่ง u-seat ในตู้ที่ 4 รวมเป็น ¥1,800 คุ้มเฉพาะเมื่อมีกระเป๋าเดินทางหรือกระเป๋าสกี รถไฟธรรมดาราคาเท่ากัน ${JR_FARE} ใช้เวลาประมาณ 46 นาที (ตรวจสอบ 30 ต.ค. 2026) จึงควรขึ้นเฉพาะเมื่อเป็นขบวนที่จอดอยู่พอดี`,
  },
  {
    q: "รถไฟจากซัปโปโรไปโอตารุใช้เวลาเท่าไร ราคาเท่าไร?",
    a: `JR Rapid Airport ประมาณ 35 นาที เที่ยวเดียว ${JR_FARE} ไป-กลับ ¥1,600 เป็นตัวเลขทางการของ JR Hokkaido ตรวจสอบซ้ำ ${LAST_CHECKED} ที่นั่ง u-seat เที่ยวเดียว ¥1,800 ไม่มีพาสรถไฟใบไหนคุ้มสำหรับการไปโอตารุวันเดียว`,
  },
  {
    q: "เที่ยวโอตารุ 1 วันจากซัปโปโรคุ้มไหม?",
    a: `คุ้ม เป็นทริปไปเช้าเย็นกลับที่ถูกและใกล้ที่สุดจากซัปโปโร: ${JR_FARE} และ${JR_FAST}ต่อเที่ยว ไม่ต้องจองอะไร คลอง ถนนซาไกมาจิ และมื้อกลางวันซูชิ เดินเที่ยวได้ครึ่งวัน คลองอย่างเดียวใช้ราวครึ่งชั่วโมง จึงควรวางแผนโดยยึดซาไกมาจิและมื้ออาหารเป็นหลัก ช่วง Snow Light Path ${SNOW_LIGHT_PATH} ควรอยู่ถึงช่วงค่ำ`,
  },
  {
    q: "ควรใช้เวลาที่โอตารุกี่ชั่วโมง?",
    a: `ในเมือง 3–4 ชั่วโมงพอสำหรับคลอง ซาไกมาจิ และมื้อกลางวัน 5–6 ชั่วโมงจะเป็นวันเต็มที่รวมล่องเรือคลอง 40 นาที ${CRUISE_DAY} กับกระเช้าเท็งงุยามะหรือพิพิธภัณฑ์สัตว์น้ำ จะใช้ 10 ชั่วโมงขึ้นไปเฉพาะเมื่อเพิ่มโรงกลั่น Nikka ที่โยอิจิ`,
  },
  {
    q: "เที่ยวโอตารุจากซัปโปโร ควรไปทัวร์หรือนั่งรถไฟ?",
    a: `ถ้าไปแค่โอตารุ ให้นั่งรถไฟ: ${JR_FARE} และ${JR_FAST}ต่อเที่ยว และในเมืองเดินได้ทั้งหมด จองทัวร์เฉพาะเมื่อเพิ่มที่ที่ไปด้วยรถไฟยาก ได้แก่ โรงกลั่น Nikka โยอิจิ (ต้องจองล่วงหน้า รถไฟโอตารุ–โยอิจิมีน้อย) ลานสกี หรือสวนสนุกหิมะ เปรียบเทียบได้บน Klook จากปุ่มในหน้านี้`,
  },
  {
    q: "ไปโอตารุจากซัปโปโรแบบถูกที่สุดคืออะไร?",
    a: `รถบัส 高速おたる号 ของ Hokkaido Chuo Bus เที่ยวเดียว ${BUS_FARE} ไป-กลับ ${BUS_RETURN} (ตรวจสอบเมื่อ ${OWN}) ใช้เวลาประมาณ 1 ชั่วโมงถึง 1 ชั่วโมง 5 นาทีตามเส้นทาง ถูกกว่ารถไฟ ${JR_FARE} อยู่ ¥70 แต่ช้ากว่าราว 25–30 นาทีต่อเที่ยว จึงไม่คุ้ม เว้นแต่จุดเริ่มต้นอยู่ใกล้ป้ายรถบัสมากกว่าสถานี`,
  },
  {
    q: "โอตารุไปฤดูหนาวดีกว่าไหม?",
    a: `ถ้าจะชมคลอง ใช่ และมีสัปดาห์ที่แนะนำเป็นพิเศษ ตามหน้าทางการของสมาคมการท่องเที่ยวโอตารุ งาน Otaru Snow Light Path (小樽雪あかりの路) จัด ${SNOW_LIGHT_PATH} (ตรวจสอบซ้ำ ${SEASON}) สมาคมประกาศวันที่แล้วระบุว่า 「詳細は決まり次第お知らせいたします」 (จะแจ้งรายละเอียดเมื่อกำหนดแล้ว) งานปี 2027 จึงยืนยันแค่วันที่ หน้านี้จึงไม่ระบุเวลาหรือสถานที่จัด วันที่นี้แทบตรงกับเทศกาลหิมะซัปโปโร 2027 (4–11 ก.พ.) ซึ่งเป็นเหตุผลที่รถไฟแน่น และเป็นเหตุผลที่ควรเที่ยวทั้งสองงานในทริปเดียว ข้อควรรู้ช่วงฤดูหนาวมีสองข้อ ค่าปกติ 1991–2020 ของซัปโปโรจากสำนักอุตุนิยมวิทยาญี่ปุ่นระบุว่าอุณหภูมิสูงสุดเฉลี่ยรายวันในเดือนกุมภาพันธ์คือ ${FEB_MAX} (ตรวจสอบ ${JMA_CHECKED}) พื้นจึงเป็นหิมะอัดแน่นมากกว่าหิมะเปียก รองเท้ากันลื่นสำคัญกว่ากันน้ำ และผู้ให้บริการแจ้งว่าล่องเรือคลองจะงดเมื่ออากาศไม่ดี ซึ่งในฤดูหนาวเกิดขึ้นได้จริง จึงไม่ควรวางแผนล่องเรือไว้เพียงค่ำเดียวของทริป`,
  },
  {
    q: "ควรไปโอตารุกับโยอิจิในวันเดียวกันไหม?",
    a: `ถ้าสนใจวิสกี้ ใช่ และเป็นส่วนเดียวของวันนี้ที่ทัวร์ดีกว่ารถไฟ โรงกลั่นวิสกี้ Nikka โยอิจิเดิน 5 นาทีจากสถานี JR โยอิจิ และห่างจากโอตารุประมาณ 30 นาทีด้วย JR สายหลักฮาโกดาเตะ แต่หน้าการเดินทางทางการของ Nikka มีคำเตือนที่ตัดสินเรื่องนี้: "รถไฟระหว่างสถานีโอตารุกับสถานีโยอิจิมีน้อย" เมื่อรวมกับ FAQ ทางการของ Nikka ที่ว่า "ทัวร์ชมโรงกลั่นไม่มีค่าใช้จ่าย" แต่ "ขอให้จองล่วงหน้า" ก็คือการจองแบบระบุเวลาที่ปลายเส้นทางซึ่งรถไฟมีน้อย ตรงกับกรณีที่ควรจองทัวร์รถบัส ทั้งสองข้อตรวจสอบเมื่อ ${OWN} ถ้าไปเองโดยไม่ได้จอง ร้านค้า ร้านอาหาร Rita's Kitchen และพิพิธภัณฑ์ Nikka เปิดให้ทุกคน บาร์ชิมวิสกี้ในพิพิธภัณฑ์มีค่าใช้จ่าย แต่เข้าส่วนการผลิตไม่ได้ โรงกลั่นปิดทำการ 23 ธ.ค. – 7 ม.ค. และ 11 มิ.ย.`,
  },
  {
    q: "ล่องเรือคลองโอตารุราคาเท่าไร ต้องจองไหม?",
    a: `ผู้ใหญ่รอบกลางวัน ${CRUISE_DAY} รอบกลางคืน ${CRUISE_NIGHT} นักเรียนประถม (เด็ก) ${CRUISE_CHILD} ทั้งสองรอบ ล่อง 40 นาที เป็นตัวเลขทางการของผู้ให้บริการ ตรวจสอบเมื่อ ${OWN} ราคาผู้ใหญ่เริ่มตั้งแต่ระดับมัธยมต้น ขึ้นเรือที่จุดขายตั๋วและท่าเรือข้างสะพานชูโอ เดินจากสถานีไม่ไกล ผู้ให้บริการขอให้มาถึงก่อนออกเดินทาง 15 นาที ไม่จำเป็นต้องจองล่วงหน้า แต่จองไว้จะมั่นใจกว่า เพราะเป็นเรือลำเล็กที่วิ่งตามตาราง ในเมืองที่มีกรุ๊ปทัวร์มาก รอบบ่ายช่วงกุมภาพันธ์หรือสิงหาคมควรจองไว้ ส่วนวันธรรมดาในเดือนพฤษภาคมมักซื้อหน้างานได้ รอบกลางคืนคือรอบที่ควรวางแผน เพราะคลองสวยตอนเปิดไฟ และราคาต่างกันแค่ ¥200 คำเตือนจากผู้ให้บริการเอง: งดให้บริการเมื่ออากาศไม่ดี`,
  },
  {
    q: "ซื้อพาสรถไฟไปเที่ยวโอตารุวันเดียวคุ้มไหม?",
    a: `ไม่คุ้ม และต่างกันมาก รถไฟเที่ยวละ ${JR_FARE} ไป-กลับทั้งวัน ¥1,600 ส่วนราคาพาสทางการของ JR Hokkaido (ตรวจสอบเมื่อ ${OWN}) คือ Hokkaido Rail Pass 5 วันติดกัน ¥22,000, 7 วัน ¥28,000, 10 วัน ¥37,000 เมื่อซื้อก่อนเดินทาง และแพงขึ้น ¥1,000 ถ้าซื้อที่สถานี ทริปวันเดียวไม่มีทางคุ้ม พาสเริ่มคุ้มเมื่อเที่ยวทั้งสัปดาห์ และแม้ตอนนั้นใบที่ควรเทียบก่อนก็ไม่ใช่พาสทั้งเกาะ แต่เป็น Sapporo–Noboribetsu Area Pass 4 วัน ¥10,000 ซึ่งใช้กับชิโตเสะ ซัปโปโร โอตารุ และโนโบริเบ็ตสึได้ หรือ Sapporo–Furano Area Pass ¥11,000 ซึ่งใช้กับชิโตเสะ ซัปโปโร โอตารุ บิเอะ ฟุราโนะ และอาซาฮิคาวะได้ คู่มือเที่ยวฮอกไกโด 7 วันคำนวณเทียบกับเส้นทางจริงไว้แล้ว ถ้าไปโอตารุวันเดียว ซื้อตั๋ว ${JR_FARE} หรือแตะบัตร IC ก็พอ`,
  },
  {
    q: "พาเด็กเที่ยวโอตารุ 1 วันเหมาะไหม?",
    a: `เหมาะกว่าที่อื่นส่วนใหญ่ในฮอกไกโด เพราะเดินได้เกือบทั้งหมดและส่วนใหญ่ฟรี เดินริมคลอง นาฬิกาไอน้ำ ร้านกล่องดนตรีและร้านเครื่องแก้วบนถนนซาไกมาจิ ล้วนเดินถึงบนพื้นราบ ล่องเรือคลองนักเรียนประถม (เด็ก) ${CRUISE_CHILD} ผู้ใหญ่ ${CRUISE_DAY} พิพิธภัณฑ์สัตว์น้ำโอตารุเป็นที่ในร่มสำหรับบ่ายที่ฝนตกหรือหนาวจัด และในฤดูหนาว ทัวร์สวนสนุกหิมะ 1 วันจากซัปโปโรจัดโอตารุคู่กับการเล่นหิมะ ข้อควรระวังสองข้อ ทางจากสถานีไปคลองเป็นทางลง ขากลับจึงต้องเดินขึ้นเนินตอนที่เริ่มเหนื่อยจากการเดินเที่ยวแล้ว และรอบคลองกับซาไกมาจิเป็นถนนปูหิน ช่วงธันวาคม–มีนาคมมีหิมะอัดแน่น เข็นรถเข็นเด็กยากกว่าในเมืองซัปโปโร`,
  },
  {
    q: "ฝนตกที่โอตารุทำอะไรได้บ้าง?",
    a: `เที่ยวได้เกือบทั้งเมือง ซึ่งหายากสำหรับทริปวันเดียว ถนนซาไกมาจิเป็นถนนของร้านในร่ม ได้แก่ ร้านเครื่องแก้วที่ลงมือทำเองได้ ร้านกล่องดนตรี ร้านขนมและคาเฟ่ในอาคารธนาคารเก่า พิพิธภัณฑ์สัตว์น้ำโอตารุอยู่ในร่ม เป็นตัวเลือกหลักวันฝนตกเมื่อมากับเด็ก สิ่งที่ฝนกระทบจริงคือล่องเรือคลอง เพราะผู้ให้บริการงดเมื่ออากาศไม่ดี และกระเช้าเท็งงุยามะไม่มีประโยชน์เมื่อเมฆต่ำ เพราะจ่ายเงินเพื่อชมวิว ถ้าพยากรณ์อากาศไม่ดี ให้สลับลำดับ ไปซาไกมาจิและกินมื้อกลางวันแบบไม่เร่งรีบก่อน แล้วค่อยล่องเรือหรือขึ้นกระเช้าถ้าฟ้าเปิด นี่คือเหตุผลเดียวกับที่ทัวร์พร้อมไกด์บางรายการจัดโอตารุคู่กับที่ในร่มอย่างชิโรอิ โคอิบิโตะ พาร์ค`,
  },
  {
    q: "ไปโอตารุในวันที่เดินทางถึงสนามบินนิวชิโตเสะได้ไหม?",
    a: `ได้ และเป็นวิธีใช้บ่ายวันที่เดินทางถึงที่ดี หน้าสนามบินทางการของ JR Hokkaido ระบุว่าจากสนามบินนิวชิโตเสะถึงโอตารุเร็วที่สุด 73 นาที (ตรวจสอบเมื่อ ${OWN}) และ Rapid Airport วิ่งผ่านซัปโปโรโดยไม่ต้องเปลี่ยนขบวน จึงไม่ต้องไปฝากกระเป๋าก่อน หน้าเดียวกันระบุว่าช่วง 9:00–16:00 มีรถไฟสนามบินชั่วโมงละ 6 ขบวน และค่าโดยสารช่วงสนามบิน–ซัปโปโรคือ ${AIRPORT_FARE} มีเงื่อนไขสองข้อ ต้องเครื่องลงประมาณเที่ยงจึงจะมีบ่ายเต็ม ๆ และต้องมีที่วางกระเป๋า ตู้ล็อกเกอร์ที่สถานีโอตารุเต็มช่วงเทศกาล จึงควรพักที่โอตารุคืนนั้น หรือจองรถรับส่งไปโรงแรมในซัปโปโรก่อน ถ้าเครื่องลงช้ากว่านั้น ค่ำคืนริมคลองเปิดไฟก็ยังไปได้ เดินชมฟรีและเรือรอบกลางคืนออกหลังมืด`,
  },
];

const otaruSameTrip: KlookTripPrepItem[] = [
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู eSIM บน Klook →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "สิ่งที่เปลี่ยนแผนวันเที่ยวโอตารุคือประกาศ ไม่ใช่ตั๋ว ผู้ให้บริการแจ้งว่าล่องเรือคลองขึ้นกับสภาพอากาศ และรถไฟโอตารุ–โยอิจิมีน้อยจนพลาดขบวนเดียวก็ต้องจัดแผนบ่ายใหม่",
  },
  {
    label: "รถรับส่งสนามบินนิวชิโตเสะ (รถส่วนตัวและรถร่วม)",
    ctaLabel: "ดูรถรับส่งนิวชิโตเสะ →",
    url: klookFor(newChitoseAirportTransfers.url, LOCALE),
    why: "สำหรับคนที่ค้างคืนที่โอตารุพร้อมกระเป๋า Rapid Airport วิ่งถึงโอตารุโดยไม่ต้องเปลี่ยนขบวน เร็วที่สุด 73 นาที คนส่วนใหญ่จึงควรนั่งรถไฟ รถที่จองไว้เหมาะกับเครื่องลงดึกหรือกลุ่มที่มีกระเป๋าสกี",
  },
  {
    label: "Hokkaido Sapporo–Furano Area Pass (4 วัน)",
    ctaLabel: "ดูราคาพาส →",
    url: klookFor(sapporoFuranoAreaPass.url, LOCALE),
    why: "ไม่ใช่สำหรับโอตารุวันเดียวซึ่งไป-กลับ ¥1,600 ราคาทางการของ JR Hokkaido 4 วัน ¥11,000 ใช้กับโอตารุได้ จะเริ่มคุ้มเมื่อโอตารุอยู่ในทริปทั้งสัปดาห์ที่ไปอาซาฮิคาวะหรือฟุราโนะด้วย",
  },
  {
    label: "ทัวร์เดินเที่ยวโยอิจิและโอตารุ 1 วันจากซัปโปโร",
    ctaLabel: "ดูทัวร์โยอิจิและโอตารุ →",
    url: klookFor(yoichiOtaruWalkingTour.url, LOCALE),
    why: "ส่วนเดียวของวันที่จองไว้สะดวกกว่าชัดเจน ทัวร์โรงกลั่น Nikka เป็นการจองแบบระบุเวลา และหน้าการเดินทางทางการเตือนว่ารถไฟระหว่างโอตารุกับโยอิจิมีน้อย โรงกลั่นปิดทำการ 23 ธ.ค. – 7 ม.ค.",
  },
  {
    label: "โรงแรมใกล้สถานีโอตารุ",
    ctaLabel: "ดูโรงแรมโอตารุบน Klook →",
    url: klookFor(sapporoSnowFestivalStayAreas[2].url, LOCALE),
    why: "สำหรับคนที่เห็นว่าคลองสวยหลังมืดมากกว่าตอนกลางวัน และช่วง 6–13 กุมภาพันธ์ 2027 ที่มี Snow Light Path ขณะที่เทศกาลหิมะทำให้ห้องในซัปโปโรเต็ม",
  },
];

const TITLE = "เที่ยวโอตารุ 1 วัน จากซัปโปโร: JR ¥800";
const DESC =
  "เที่ยวโอตารุ 1 วัน จากซัปโปโร: JR 35 นาที ¥800 ไม่ต้องจอง ครึ่งวันเที่ยวคลอง ซาไกมาจิ ซูชิ";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function OtaruDayTripFromSapporoThPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>อัปเดต {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            เที่ยวโอตารุ 1 วัน จากซัปโปโร: <br />JR 35 นาที ¥800 และควรอยู่นานแค่ไหน
          </h1>
          <p className={styles.heroSubtitle}>
            {JR_FARE} และ{JR_FAST} ด้วยรถไฟที่มีหลายขบวนต่อชั่วโมง คลองใช้เวลาครึ่งชั่วโมง เวลาที่เหลือคือถนนซาไกมาจิ ร้านซูชิ และถ้าสนใจ โรงกลั่นวิสกี้
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${monthLabel(updated.iso, LOCALE)}`, "ราคาทางการพร้อมวันที่ตรวจสอบ", "วันจัด Snow Light Path 2027", "เทียบทัวร์กับรถไฟ"].map((t) => (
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
            <strong>เที่ยวโอตารุ 1 วัน จากซัปโปโร</strong> นั่ง JR Rapid Airport <strong>ประมาณ 35 นาที</strong>ต่อเที่ยว ผู้ใหญ่เที่ยวเดียว <strong>{JR_FARE}</strong> และไม่ต้องจองที่นั่ง (JR Hokkaido ตรวจสอบเมื่อ {LAST_CHECKED}) ครึ่งวันพอสำหรับคลอง ถนนซาไกมาจิ และมื้อกลางวันซูชิ ถ้าทั้งวันจะเพิ่มล่องเรือคลอง 40 นาทีได้ จองทัวร์เฉพาะเมื่อเพิ่มโรงกลั่น Nikka ที่โยอิจิ ลานสกี หรือสวนสนุกหิมะ
          </p>
        </section>

        <WinterBookingTop
          heading="หน้าหนาวนี้ ควรจองทัวร์โอตารุจากซัปโปโรแบบไหน?"
          checkedIso={SEASON_ISO}
          deadline={
            <>
              ถ้าจะไปช่วง Snow Light Path 6–13 กุมภาพันธ์ 2027 ควรจองทัวร์หรือห้องพักในโอตารุภายใน 31 ธันวาคม ถ้าอยากไปโรงกลั่น Nikka การจองเปิดล่วงหน้า 4 สัปดาห์ ทริปช่วง Snow Light Path จึงจองได้ประมาณตั้งแต่ 9 มกราคม และปิดทำการ 23 ธันวาคม – 7 มกราคม
            </>
          }
          tours={[
            {
              title: "ทัวร์ 1 วัน โอตารุ ชิโรอิ โคอิบิโตะ พาร์ค และสวนสนุกหิมะ",
              url: klookFor(otaruSnowParkDayTour.url, LOCALE),
              price: "ประมาณ US$65–76",
              duration: "ทั้งวัน",
              departs: "ซัปโปโร",
            },
            {
              title: "ทัวร์ 1 วัน สกีหรือเล่นหิมะที่ Sapporo Kokusai พร้อมเที่ยวโอตารุ",
              url: klookFor(sapporoKokusaiOtaruDayTour.url, LOCALE),
              price: null,
              duration: "10 ชั่วโมง",
              departs: "ซัปโปโร",
            },
            {
              title: "ทัวร์ 1 วัน ลานสกีโอตารุอาซาริกาวะออนเซ็นจากซัปโปโร",
              url: klookFor(otaruAsarigawaSkiDayTour.url, LOCALE),
              price: null,
              duration: "ดูในหน้ารายการ",
              departs: "ซัปโปโร",
            },
          ]}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาบนรถไฟ</p>
                <p className={styles.verdictStatValue}>ประมาณ 35 นาที (Rapid Airport)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ค่าโดยสารเที่ยวเดียว</p>
                <p className={styles.verdictStatValue}>ผู้ใหญ่ {JR_FARE}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาที่ควรเผื่อ</p>
                <p className={styles.verdictStatValue}>ครึ่งวัน ทั้งวันดีกว่า</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ต้องจองไหม?</p>
                <p className={styles.verdictStatValue}>ไม่ต้อง ยกเว้นโยอิจิและล่องเรือ</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>เที่ยวโอตารุ 1 วัน จากซัปโปโร</strong> นั่ง Rapid Airport เที่ยวละ <strong>{JR_FARE} และ{JR_FAST}</strong> ตามตัวเลขทางการของ JR Hokkaido (ตรวจสอบซ้ำ {LAST_CHECKED}) มีรถไฟหลายขบวนต่อชั่วโมงและแตะบัตร IC ที่ประตูตรวจตั๋วได้ จึงไม่ต้องจองอะไร ที่โอตารุมี<strong>คลอง</strong>กับโคมไฟแก๊ส เดินลงเนินจากสถานีประมาณ 10 นาที ใช้เวลาชมราว<strong>ครึ่งชั่วโมง</strong> <strong>ถนนซาไกมาจิ</strong> ย่านการค้าเก่าแก่ที่มีร้านเครื่องแก้ว ร้านกล่องดนตรี และอาคารธนาคารเก่า คือที่ที่ใช้เวลาหนึ่งถึงสองชั่วโมงจริง ๆ และ<strong>ซูชิ</strong>ของเมืองท่าประมง สิ่งที่ต้องจ่ายเงินหลัก ๆ คือ<strong>ล่องเรือคลอง</strong> ผู้ใหญ่รอบกลางวัน <strong>{CRUISE_DAY}</strong> รอบกลางคืน <strong>{CRUISE_NIGHT}</strong> นักเรียนประถม (เด็ก) <strong>{CRUISE_CHILD}</strong> ใช้เวลา <strong>40 นาที</strong> รอบกลางคืนดีกว่า เพราะคลองสวยตอนเปิดไฟมากกว่าตอนกลางวัน <strong>ครึ่งวัน</strong>พอสำหรับในเมือง คนส่วนใหญ่ควรเลือก<strong>ทั้งวัน</strong> และมีเพียง<strong>โรงกลั่น Nikka ที่โยอิจิ</strong>ที่คุ้มกับ 10 ชั่วโมง ราคาล่องเรือตรวจสอบเมื่อ {OWN}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                ทัวร์โยอิจิและโอตารุ →
              </KlookLink>
              <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                ดูตัวเลือกล่องเรือคลอง →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="จองในทริปเดียวกัน"
          heading="วันเที่ยวโอตารุต้องจองอะไรจริง ๆ"
          intro="รถไฟไม่อยู่ในรายการนี้ ค่าโดยสาร ¥800 ซื้อที่สถานีได้และเดินเที่ยวในเมืองฟรี ที่เหลือคืออินเทอร์เน็ตมือถือไว้รับประกาศเรื่องอากาศและตารางรถไฟ การเดินทางจากสนามบินถ้าค้างที่นี่ พาสเฉพาะเมื่อทริปยาวกว่าวันนี้ ทัวร์โยอิจิพร้อมไกด์ และห้องพักถ้ามาเพื่อชมคลองหลังมืด"
          items={otaruSameTrip}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>ไปโอตารุจากซัปโปโรอย่างไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            นั่ง <strong>Rapid Airport (快速エアポート)</strong> จากสถานีซัปโปโร <strong>{JR_FAST}</strong> ราคา <strong>{JR_FARE}</strong> เป็นตัวเลขทางการของ JR Hokkaido และเป็นคำตอบสำหรับเกือบทุกคน เพราะเป็นขบวนเดียวกับที่ไปสนามบินนิวชิโตเสะ มีหลายขบวนต่อชั่วโมง 5 ใน 6 ตู้เป็นแบบไม่ระบุที่นั่ง และแตะ Kitaca, Suica, PASMO ที่ประตูตรวจตั๋วได้ ตารางด้านล่างเพิ่มทางเลือกอื่น และช่วงเดียวในหน้านี้ที่ไม่สะดวกจริง ๆ คือโอตารุ–โยอิจิ
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ช่วงเดินทาง", "เวลา", "ค่าโดยสาร", "หมายเหตุ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transportRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {LAST_CHECKED} ที่มา: <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html" target="_blank" rel="noopener">ค่าโดยสาร JR Hokkaido</a> (ซัปโปโร–โอตารุ {JR_FARE} แบบระบุที่นั่ง ¥1,800) และ <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener">เส้นทางแนะนำฤดูหนาวของ JR Hokkaido</a> (ซัปโปโร → โอตารุ 35 นาที Rapid Airport) ตัวเลขจากสนามบินนิวชิโตเสะมาจากหน้าสนามบินของ JR Hokkaido ส่วนค่าโดยสารและเส้นทางรถบัสมาจาก Hokkaido Chuo Bus ทั้งสองตรวจสอบเมื่อ {OWN} ตัวเลขรถไฟธรรมดา 46 นาทีตรวจสอบเมื่อ 30 ต.ค. 2026 สำหรับ<Link href="/th/guides/attractions/sapporo-snow-festival-tours" style={{ color: "var(--text)", fontWeight: 600 }}>คู่มือเทศกาลหิมะซัปโปโร</Link>
          </p>
          <Stay22Map place="sapporoStation" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>มีอะไรบ้าง</span>
          <h2 className={styles.sectionTitle}>ที่โอตารุทำอะไรได้บ้าง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เดินหนึ่งถนน กินหนึ่งมื้อ แล้วค่อยตัดสินใจว่าจะเพิ่มล่องเรือหรือขึ้นเขา โอตารุเป็นเมืองท่าที่ไล่ลงเนินจากสถานี สิ่งที่ควรรู้ก่อนวางแผนคือแทบไม่ต้องเสียเงิน จาก 6 จุดด้านล่าง มีเพียง 2 จุดที่เสียค่าใช้จ่าย ที่เหลือเดินเข้าได้ฟรี
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["จุดแวะ", "ที่ตั้ง", "เวลาที่ควรเผื่อ", "ค่าใช้จ่าย", "สิ่งที่ควรรู้"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stopRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>คอลัมน์ “เวลาที่ควรเผื่อ” เป็นค่าประมาณที่เว็บไซต์นี้ใช้วางแผน</strong> ไม่ใช่ตัวเลขของผู้ให้บริการ คอลัมน์ค่าใช้จ่ายเป็นราคาที่ผู้ให้บริการหรือสมาคมการท่องเที่ยวประกาศเอง (ตรวจสอบเมื่อ {OWN}) ยกเว้นแถวร้านอาหาร ซึ่งไม่ระบุราคา ล่องเรือคลองคือสิ่งเดียวที่ควรจองล่วงหน้าในวันที่คนเยอะ และเป็นสิ่งเดียวในรายการที่อากาศอาจทำให้ไม่ได้ไป การงดเมื่ออากาศไม่ดีเป็นนโยบายที่ผู้ให้บริการระบุเอง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ล่องเรือคลอง + เวิร์กช็อป →
            </KlookLink>
            <KlookLink href={klookFor(capeKamuiOtaruCanalCruiseDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              แหลมคามุยและล่องเรือคลอง (ฤดูร้อน) →
            </KlookLink>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์โยอิจิและโอตารุ →
            </KlookLink>
          </div>
          <OtaruTenguyamaLine locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใช้เวลาเท่าไร</span>
          <h2 className={styles.sectionTitle}>ควรใช้เวลาที่โอตารุกี่ชั่วโมง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>ในเมือง 3–4 ชั่วโมงก็พอ 5–6 ชั่วโมงจะเป็นวันที่ดี</strong> เพราะการเดินทางด้วยรถไฟใช้เวลาน้อยและค่าโดยสารถูก คำถามจริงของหน้านี้จึงไม่ใช่ไปอย่างไร แต่จะให้เวลากับโอตารุเท่าไร และคำตอบเปลี่ยนทันทีเมื่อเพิ่มโยอิจิหรือคลองเปิดไฟเข้ามา ต่อไปนี้คือ 4 แบบ และสิ่งที่แต่ละแบบได้
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["รูปแบบวัน", "ได้เห็นอะไร", "สรุป", "สิ่งที่ควรรู้"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {shapeRows.map((row) => (
                    <tr key={row.shape}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.shape}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ฤดูหนาว</span>
          <h2 className={styles.sectionTitle}>โอตารุไปฤดูหนาวดีกว่าไหม?</h2>
          <p className={styles.bodyText}>
            ถ้าจะชมคลอง ใช่ และมีสัปดาห์ที่แนะนำเป็นพิเศษ ตามหน้าทางการของสมาคมการท่องเที่ยวโอตารุ งาน <strong>Otaru Snow Light Path (小樽雪あかりの路)</strong> จัด <strong>{SNOW_LIGHT_PATH}</strong> (ตรวจสอบซ้ำ {SEASON}) สมาคมประกาศวันที่แล้วระบุว่า 「詳細は決まり次第お知らせいたします」 (จะแจ้งรายละเอียดเมื่อกำหนดแล้ว) งานปี 2027 จึงประกาศแค่วันที่ และหน้านี้ก็ระบุแค่วันที่ ไม่คาดเดาเวลาและสถานที่จัด
          </p>
          <p className={styles.bodyText}>
            วันที่นี้แทบซ้อนกับ<strong>เทศกาลหิมะซัปโปโร 4–11 กุมภาพันธ์ 2027</strong> (ประกาศของคณะกรรมการ ตรวจสอบเมื่อ {FESTIVAL_CHECKED}) ช่วงสองสัปดาห์นี้ Rapid Airport จึงแน่น และโรงแรมในโอตารุเป็นทางเลือกจริงเมื่อห้องในซัปโปโรเต็ม ทั้งยังเป็นเหตุผลที่ควรเที่ยวทั้งสองงานในทริปเดียว <Link href="/th/guides/attractions/sapporo-snow-festival-tours">คู่มือเทศกาลหิมะซัปโปโร</Link>อธิบายฝั่งเทศกาลไว้ละเอียด และ<Link href="/th/guides/attractions/sapporo-snow-festival-itinerary">แผนเที่ยวเทศกาลหิมะซัปโปโร 3 วัน</Link> จัดค่ำที่โอตารุไว้ในวันที่ 2 ระหว่างวันที่ไปโอโดริกับสึโดมุ
          </p>
          <p className={styles.bodyText}>
            เรื่องที่ควรรู้สองข้อสำหรับโอตารุในเดือนกุมภาพันธ์ ค่าปกติ 1991–2020 ของซัปโปโรจากสำนักอุตุนิยมวิทยาญี่ปุ่นระบุว่า<strong>อุณหภูมิสูงสุดเฉลี่ยรายวัน</strong>ในเดือนกุมภาพันธ์ของบริเวณนี้คือ <strong>{FEB_MAX}</strong> (ตรวจสอบ {JMA_CHECKED}) หิมะบนพื้นจึงอัดแน่นมากกว่าเปียก รองเท้ากันลื่นสำคัญกว่ากันน้ำ และถนนปูหินรอบคลองกับซาไกมาจิคือพื้นที่ลื่นที่สุดของทริป อีกข้อคือผู้ให้บริการแจ้งว่า<strong>ล่องเรือคลองงดเมื่ออากาศไม่ดี</strong> ถ้ารอบเปิดไฟคือเหตุผลที่มา ควรเผื่อไว้อีกหนึ่งค่ำ สิ่งที่ยังเที่ยวได้ตามปกติคือการเดินชมคลอง โคมไฟ และถนนซาไกมาจิ เดินชมฟรีได้ไม่ว่าเรือจะออกหรือไม่
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              โอตารุและสวนสนุกหิมะ →
            </KlookLink>
            <KlookLink href={klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              สกีครึ่งวัน + โอตารุ →
            </KlookLink>
            <KlookLink href={klookFor(otaruAsarigawaSkiDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์สกีโอตารุอาซาริกาวะ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>โอตารุ + โยอิจิ</span>
          <h2 className={styles.sectionTitle}>ควรไปโอตารุกับโยอิจิในวันเดียวกันไหม?</h2>
          <p className={styles.bodyText}>
            ถ้าวิสกี้เป็นส่วนหนึ่งของเหตุผลที่มาฮอกไกโด ใช่ และเป็นช่วงเดียวของวันที่ทัวร์พร้อมไกด์ดีกว่าซื้อตั๋วรถไฟเองชัดเจน <strong>โรงกลั่นวิสกี้ Nikka โยอิจิ</strong> อยู่ห่างจากสถานี JR โยอิจิ <strong>เดิน 5 นาที</strong> ห่างจากโอตารุประมาณ <strong>30 นาที</strong>ด้วย JR สายหลักฮาโกดาเตะ หรือประมาณ <strong>40 นาที</strong>ด้วยรถบัสจากจุดขึ้นรถบัสสถานีโอตารุ เป็นตัวเลขทางการของ Nikka (ตรวจสอบเมื่อ {OWN}) และประโยคที่ตัดสินเรื่องนี้ก็อยู่ในหน้าเดียวกัน: <em>&ldquo;รถไฟระหว่างสถานีโอตารุกับสถานีโยอิจิมีน้อย&rdquo;</em>
          </p>
          <p className={styles.bodyText}>
            เพิ่มข้อเท็จจริงอีกสองข้อจาก FAQ ทางการของ Nikka <em>&ldquo;ทัวร์ชมโรงกลั่นไม่มีค่าใช้จ่าย&rdquo;</em> จึงไม่ต้องเผื่อค่าเข้า แต่ <em>&ldquo;ขอให้จองล่วงหน้า&rdquo;</em> ทัวร์จึงมีเวลาตายตัว การจองแบบระบุเวลาที่ปลายเส้นทางซึ่งรถไฟมีน้อยคือสถานการณ์ที่ทัวร์พร้อมไกด์เหมาะที่สุด หัวข้อนี้จึงแนะนำสองรายการด้านล่างแทนการซื้อตั๋วรถไฟ ถ้าไปเองโดยไม่ได้จอง ร้านค้าของโรงกลั่น Rita&apos;s Kitchen และพิพิธภัณฑ์ Nikka เปิดให้ทุกคน และบาร์ชิมวิสกี้ในพิพิธภัณฑ์มีค่าใช้จ่าย ส่วนการผลิตเข้าได้เฉพาะเมื่อจองทัวร์ วันปิดทำการของโรงกลั่นคือ <strong>23 ธันวาคม – 7 มกราคม</strong> และ <strong>11 มิถุนายน</strong> (ตรวจสอบซ้ำ {SEASON}) ช่วงปีใหม่ทั้งสองรายการจึงเข้าโรงกลั่นไม่ได้ รายการแรกเป็นทัวร์กลุ่มเล็ก 1 วัน เดินทางด้วยรถไฟและรถบัส มีผู้ช่วยที่พูดภาษาอังกฤษได้ รายการที่สองเป็นทัวร์รถบัสที่ชื่อรายการมีแหลมคามุยซึ่งต้องเดินทางตามถนนเลียบชายฝั่ง ก่อนจองช่วงธันวาคม–กุมภาพันธ์ควรตรวจสอบเส้นทางฤดูหนาวในหน้ารายการ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์เดินเที่ยวโยอิจิและโอตารุ →
            </KlookLink>
            <KlookLink href={klookFor(otaruShakotanYoichiCoachTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์รถบัสแหลมคามุย + โยอิจิ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>ทัวร์หรือรถไฟ</span>
          <h2 className={styles.sectionTitle}>ไปทัวร์คุ้มไหม หรือนั่งรถไฟไปเองดีกว่า?</h2>
          <p className={styles.bodyText}>
            ไปโอตารุให้นั่งรถไฟ จองรถบัสทัวร์เฉพาะสิ่งที่เพิ่มต่อจากโอตารุ นี่คือคำตอบทั้งหมด และมาจากค่าโดยสาร ไม่ใช่ความชอบส่วนตัว
          </p>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>นั่งรถไฟ ถ้าไปแค่โอตารุ</p>
              <p className={styles.whoForDesc}>
                {JR_FARE} และ{JR_FAST} มีหลายขบวนต่อชั่วโมง ไม่ต้องจอง แตะบัตร IC ที่ประตูตรวจตั๋ว คลอง ซาไกมาจิ และมื้อกลางวันซูชิอยู่ในระยะเดินถึงกันทั้งหมด จึงไม่มีที่ไหนที่ต้องมีไกด์ และไม่มีเวลาที่รถบัสช่วยประหยัดได้ ทัวร์ที่ใช้ทั้งวันกับโอตารุอย่างเดียวคือการจ่ายค่ารถบัสที่ไม่จำเป็น
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>จองทัวร์พร้อมไกด์ ถ้ามีโยอิจิ</p>
              <p className={styles.whoForDesc}>
                นี่คือกรณีที่ทัวร์จำเป็นจริง Nikka ขอให้จองล่วงหน้า และหน้าการเดินทางทางการเตือนว่ารถไฟระหว่างโอตารุกับโยอิจิมีน้อย คือมีเวลาตายตัวที่ปลายเส้นทางซึ่งรถไฟมีน้อย ทัวร์พร้อมไกด์แก้ได้ทั้งสองปัญหา และทัวร์รถบัสยังเพิ่มจุดที่ไปด้วยขนส่งสาธารณะยากกว่านี้ได้อีก
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>จองรถบัสทัวร์ ถ้ามีกิจกรรมหิมะ</p>
              <p className={styles.whoForDesc}>
                ลานสกีหรือสวนสนุกหิมะต้องมีบัตรลิฟต์สกี อุปกรณ์เช่า และการเดินทาง รายการทัวร์ขายทั้งสามอย่างในการจองเดียว สำหรับคนที่ไม่มีอุปกรณ์ จองแบบนี้ง่ายกว่าจัดเองทีละอย่าง และในเดือนกุมภาพันธ์ยังได้ช่วงเช้าในร่มหรือกิจกรรมก่อนบ่ายกลางแจ้งที่โอตารุ ทริปเทเนะ คิโรโระ และรุสุสึแบบวันเดียวเปรียบเทียบไว้ใน<Link href="/th/guides/attractions/sapporo-ski-day-trip">คู่มือทัวร์สกีซัปโปโร</Link>
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>ไม่ว่าแบบไหน ตรวจสอบเงื่อนไขการยกเลิก</p>
              <p className={styles.whoForDesc}>
                เฉพาะชายฝั่งนี้ ล่องเรือคลองงดเมื่ออากาศไม่ดีตามนโยบายของผู้ให้บริการ และทริปทางถนนในฮอกไกโดเดือนกุมภาพันธ์ก็อาจเป็นแบบเดียวกัน ก่อนจองรถบัสทัวร์ ให้อ่านว่าถ้าผู้ให้บริการยกเลิกจะเป็นอย่างไร และถ้าคุณยกเลิกเองจะเป็นอย่างไร สองกรณีนี้มักไม่เหมือนกัน และหน้านี้บอกไม่ได้ เพราะต่างกันตามรายการและวันที่
              </p>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            สิ่งที่ต้องจองซึ่งไม่ใช่ทั้งการเดินทางและทัวร์ คืออินเทอร์เน็ตมือถือ ล่องเรือคลองขึ้นกับสภาพอากาศ รถไฟโอตารุ–โยอิจิมีน้อย และรายละเอียด Snow Light Path ปี 2027 ยังไม่ประกาศตอนเขียนหน้านี้ ข้อมูลทั้งสามเรื่องต้องติดตามผ่านโทรศัพท์มือถือ ไม่ใช่สอบถามที่เคาน์เตอร์{" "}
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              ดู eSIM บน Klook →
            </KlookLink>{" "}
            <Link href="/th/guides/esim/best-esim-japan">คู่มือ eSIM ญี่ปุ่นที่ดีที่สุด</Link>เปรียบเทียบกับตัวเลือกอื่นไว้
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>พาส</span>
          <h2 className={styles.sectionTitle}>ซื้อพาสรถไฟไปเที่ยวโอตารุวันเดียวคุ้มไหม?</h2>
          <p className={styles.bodyText}>
            ไม่คุ้ม และต่างกันมากจนไม่ต้องใช้เครื่องคิดเลข ไป-กลับคือ <strong>¥1,600</strong> เทียบกับราคาพาสทางการของ JR Hokkaido (ตรวจสอบเมื่อ {OWN}) <strong>Hokkaido Rail Pass</strong> 5 วันติดกัน <strong>¥22,000</strong>, 7 วัน <strong>¥28,000</strong> และ 10 วัน <strong>¥37,000</strong> เมื่อซื้อก่อนเดินทาง และแพงขึ้น ¥1,000 ถ้าซื้อที่สถานี ทั้งสามแบบเป็นพาสใช้วันติดกัน ไม่มีแบบเลือกวันได้
          </p>
          <p className={styles.bodyText}>
            พาสเริ่มคุ้มเมื่อเที่ยวฮอกไกโดทั้งสัปดาห์ และแม้ตอนนั้นพาสทั้งเกาะก็มักไม่ใช่ใบที่เหมาะ พาสพื้นที่ 4 วันทั้งสองแบบของ JR Hokkaido ใช้กับโอตารุได้ <strong>Sapporo–Noboribetsu Area Pass</strong> ราคา <strong>¥10,000</strong> ใช้กับชิโตเสะ ซัปโปโร โอตารุ และโนโบริเบ็ตสึได้ ส่วน <strong>Sapporo–Furano Area Pass</strong> ราคา <strong>¥11,000</strong> ใช้กับชิโตเสะ ซัปโปโร โอตารุ บิเอะ ฟุราโนะ และอาซาฮิคาวะได้ (วันเที่ยวด้านในอยู่ใน<Link href="/guides/attractions/furano-biei-tour" hrefLang="en">คู่มือทัวร์ฟุราโนะและบิเอะจากซัปโปโร (ภาษาอังกฤษ)</Link> ทั้งแบบรถไฟและรถบัสทัวร์) ทริปหนึ่งสัปดาห์ที่พักในซัปโปโรควรเทียบสองใบนี้ก่อน เพราะเป็นเส้นทางที่ทริปแบบนี้ใช้จริง <Link href="/th/guides/attractions/hokkaido-7-day-itinerary">คู่มือเที่ยวฮอกไกโด 7 วัน</Link>คำนวณกับเส้นทาง 7 คืนจริง และ<Link href="/guides/transport/jr-pass-guide" hrefLang="en">คู่มือ JR Pass (ภาษาอังกฤษ)</Link>ใช้วิธีเดียวกันกับพาสทั่วประเทศ ถ้าไปโอตารุวันเดียว ซื้อตั๋ว {JR_FARE} หรือแตะบัตร IC ก็พอ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ดูราคาพาส JR Hokkaido →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ทริปฤดูหนาวส่วนที่เหลือ</span>
          <h2 className={styles.sectionTitle}>เที่ยวโอตารุหน้าหนาว ควรจับคู่กับอะไร?</h2>
          <p className={styles.bodyText}>
            โอตารุเป็นทริปวันเดียว จึงเหมาะที่สุดเมื่ออยู่ในทริปที่ยาวกว่า <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)</Link> จัดไว้เป็นวันที่ 2 ระหว่างวันในเมืองกับวันทัวร์รถบัสยาว และคู่มือ<Link href="/th/guides/attractions/hokkaido-winter-tours">ทัวร์ฮอกไกโด ฤดูหนาว</Link>เปรียบเทียบวันนี้กับทัวร์สวนสัตว์อาซาฮิยามะและบ่อน้ำสีฟ้าช่วงประดับไฟ และทัวร์หิมะ ถ้ามาฮอกไกโดเพื่อหิมะ <Link href="/th/guides/attractions/niseko-ski-tours">คู่มือทัวร์สกีนิเซโกะ</Link>แนะนำรีสอร์ตสกีของฮอกไกโด และโอตารุเป็นวันพักง่าย ๆ ระหว่างสนามบินกับภูเขา <Link href="/th/guides/attractions/japan-winter-itinerary">แผนเที่ยวญี่ปุ่นฤดูหนาว</Link>แสดงวิธีต่อช่วงฮอกไกโดเข้ากับเส้นทางบนเกาะฮอนชู ค่าเข้าและเวลาเปิดหน้าหนาวของสวนสัตว์อาซาฮิยามะ ดูได้ที่<Link href="/th/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">สวนสัตว์อาซาฮิยามะ</Link>
          </p>
          <p className={styles.bodyText}>
            ถ้าทริปเริ่มที่โตเกียวและฮอกไกโดไกลเกินไป บนเกาะฮอนชูก็มีทริปเที่ยวหิมะแบบไปเช้าเย็นกลับเช่นกัน <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en">ทัวร์ทาคายามะและชิราคาวาโกะ (ภาษาอังกฤษ)</Link> ให้เห็นถนนเก่าใต้หิมะ และ<Link href="/th/guides/attractions/jigokudani-snow-monkey-tour">ทัวร์ลิงแช่ออนเซ็นจิโกกุดานิ</Link>เป็นอีกทริปที่มีเฉพาะฤดูหนาว <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">สกีวันเดียวที่ GALA Yuzawa จากโตเกียว</Link>ทำหน้าที่แทนวันสกีจากซัปโปโรข้างต้น และถ้าคลองเปิดไฟคือสิ่งที่ดึงดูดคุณ คู่มือ<Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en">ไฟประดับโตเกียว (ภาษาอังกฤษ)</Link>รวบรวมจุดชมไฟประดับฤดูหนาวในโตเกียวไว้
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            พาสพื้นที่ทั้งสองแบบของ JR Hokkaido ใช้เดินทางไปโอตารุได้: <Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={linkStyle}>Sapporo–Noboribetsu Area Pass (ภาษาอังกฤษ)</Link> และ <Link href="/th/guides/transport/sapporo-furano-area-pass" style={linkStyle}>Sapporo-Furano Area Pass</Link>
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <Link href="/guides/attractions/otaru-aquarium-tickets" hrefLang="en" style={linkStyle}>พิพิธภัณฑ์สัตว์น้ำโอตารุ (ภาษาอังกฤษ)</Link> ปิดทำการ 24 พฤศจิกายน – 11 ธันวาคม 2026 ตั้งแต่ 12 ธันวาคมเปิด 10:00–16:00 (ผู้ใหญ่ช่วงฤดูหนาว ¥1,300)
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ฝั่งซัปโปโร <Link href="/guides/attractions/shiroi-koibito-park-tickets" hrefLang="en" style={linkStyle}>ชิโรอิ โคอิบิโตะ พาร์ค (ภาษาอังกฤษ)</Link> ในเขตนิชิ ผู้ใหญ่ ¥1,200 เปิด 10:00–17:30
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ถ้าอยากเล่นสกีใกล้ ๆ บัตรลิฟต์สกี 1 วันของ <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={linkStyle}>คิโรโระ (ภาษาอังกฤษ)</Link> ผู้ใหญ่ ¥9,200 ตั้งแต่ 12 ธันวาคม 2026 และ ¥5,800 ก่อนหน้านั้น
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="ทัวร์ที่จับคู่โอตารุกับที่อื่น"
          intro="ทัวร์ 4 รายการจากซัปโปโร แต่ละรายการจับคู่โอตารุกับที่ที่ไปด้วยรถไฟ ¥800 อย่างเดียวได้ยาก ได้แก่ โรงกลั่นโยอิจิ สวนสนุกหิมะ หรือลานสกี ถ้าไปแค่โอตารุ ไม่มีรายการไหนที่ต้องใช้แทนรถไฟ"
          tours={[
            withKlookLocale(yoichiOtaruWalkingTour, LOCALE, { title: "ทัวร์เดินเที่ยวโยอิจิและโอตารุ 1 วันจากซัปโปโร", desc: "กลุ่มเล็กเดินทางด้วยรถไฟและรถบัส มีผู้ช่วยที่พูดภาษาอังกฤษได้ ไปโรงกลั่น Nikka โยอิจิ โรงหมักสาเก และล่องเรือคลองโอตารุ เดินราว 4 กม." }),
            withKlookLocale(otaruShakotanYoichiCoachTour, LOCALE, { title: "ทัวร์รถบัส 1 วัน โอตารุ แหลมคามุย ชายฝั่งชิมามุย และโรงกลั่นโยอิจิ", desc: "ทั้งวันไล่ลงคาบสมุทรชาโกตัน พร้อมโรงกลั่นโยอิจิ เหมาะเมื่อโอตารุอย่างเดียวไม่พอสำหรับทั้งวัน" }),
            withKlookLocale(sapporoKokusaiOtaruDayTour, LOCALE, { title: "ทัวร์ 1 วัน สกีหรือเล่นหิมะที่ Sapporo Kokusai พร้อมเที่ยวโอตารุ", desc: "ทริป 10 ชั่วโมงพร้อมรถรับส่งไป-กลับซัปโปโร มีหลายแพ็กเกจสำหรับมือใหม่และระดับกลางถึงสูง" }),
            withKlookLocale(otaruSnowParkDayTour, LOCALE, { title: "ทัวร์ 1 วัน โอตารุ ชิโรอิ โคอิบิโตะ พาร์ค และสวนสนุกหิมะ", desc: "ทริปฮอกไกโดที่จับคู่คลองโอตารุและนาฬิกาไอน้ำกับชิโรอิ โคอิบิโตะ พาร์คและการเล่นหิมะ" }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "แผนเที่ยวซัปโปโร 3 วัน (ฤดูหนาว): เทศกาลหิมะ โอตารุ และสกี (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/sapporo-ski-day-trip", title: "ทัวร์สกีซัปโปโร 2026-27: เทเนะ คิโรโระ รุสุทสึ" },
            { href: "/guides/attractions/furano-biei-tour", title: "ทัวร์ฟุราโนะและบิเอะจากซัปโปโร (2026): ไฟประดับฤดูหนาว (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/hokkaido-rail-pass", title: "JR Hokkaido Rail Pass 2026: ราคา 5 วัน ¥22,000 คุ้มไหม" },
            { href: "/th/guides/attractions/hokkaido-7-day-itinerary", title: "เที่ยวฮอกไกโด 7 วัน 2027: แผนรายวัน" },
            { href: "/th/guides/attractions/sapporo-snow-festival-tours", title: "เทศกาลหิมะซัปโปโร 2027: 4–11 ก.พ." },
            { href: "/th/guides/attractions/japan-winter-itinerary", title: "เที่ยวญี่ปุ่นหน้าหนาว 2026-27: 7 และ 10 วัน หิมะ ออนเซ็น" },
            { href: "/th/guides/attractions/niseko-ski-tours", title: "เล่นสกีนิเซโกะ 2027: รถรับส่ง คลาส 4 พื้นที่" },
            { href: "/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "GALA Yuzawa เปิดเดือนไหน 2026-27" },
            { href: "/th/guides/attractions/jigokudani-snow-monkey-tour", title: "สวนลิงจิโกกุดานิ ลิงแช่ออนเซ็น 2027 ทัวร์" },
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "ทัวร์ชิราคาวาโกะและทาคายามะ 2026: 3 จุดออกเดินทางและราคา (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-illumination-tours", title: "ไฟประดับโตเกียว 2026: วันที่ เวลา และจุดฟรี (ภาษาอังกฤษ)" },
            { href: "/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass (2026): ราคา ขอบเขต และคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/th/guides/esim/best-esim-japan", title: "eSIM ญี่ปุ่น 2026: เทียบแพ็กเกจ และ eSIM ญี่ปุ่นของ Klook" },
            { href: "/guides/attractions", title: "ที่เที่ยวอื่น ๆ ในญี่ปุ่น → (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เที่ยวละ {JR_FARE} และมีเรื่องเดียวที่ต้องตัดสินใจ</h2>
            <p className={styles.ctaBannerDesc}>
              รถไฟไม่ต้องจอง สิ่งที่ต้องจองคือส่วนของวันที่ไม่ใช่โอตารุ ได้แก่ โรงกลั่นโยอิจิหรือลานสกี และล่องเรือคลองในวันที่คนเยอะ
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ดูทัวร์โยอิจิและโอตารุ →
              </KlookLink>
              <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ดูตัวเลือกล่องเรือคลอง →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
