import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  asahiyamaWinterBluePondTour,
  japanWinterStayAreas,
  klookEsim,
  lakeShikotsuIceFestivalHalfDayTour,
  newChitoseSapporoSharedTransfer,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoSnowFestivalStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import {
  asahiyamaBieiHighlightsTour,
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

// Thai edition of /guides/attractions/hokkaido-winter-tours, as of 2026-12-10 (task
// jtk-20261209-TR03). Same sections, three tables, FAQ (8), trip prep, stay areas, tour picks and
// Klook CTAs as the English page, in the same order. Every date, fare, time and source is the English
// page's; nothing added. Place names follow the site's th sapporo-snow-festival-tours and
// hokkaido-7-day-itinerary (สวนสัตว์อาซาฮิยามะ, บ่อน้ำสีฟ้าบิเอะ, นิงเกิล เทอร์เรซ, สนามบินนิวชิโตเสะ,
// เทศกาลน้ำแข็งทะเลสาบชิโกะสึ). Title term: ทัวร์ฮอกไกโด ฤดูหนาว with ทัวร์ 1 วัน (th.trip.com
// "ทัวร์ 1 วัน ฮอกไกโด + สวนสัตว์อาซาฮิยามะ ... บ่อน้ำสีฟ้าชิโรกาเน" listings 64919305 and 81022102).
// Klook ad id: the spare list in data/klook-adids.json was empty on 10 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/hokkaido-winter-tours";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "ทัวร์ฮอกไกโด ฤดูหนาว" }];

const OWN = dateLabel("2026-11-16", LOCALE);
const OTARU_LIGHTS = dateLabel("2026-11-06", LOCALE);

const TITLE = "ทัวร์ฮอกไกโด ฤดูหนาว 2026-27: ทัวร์ 1 วันจากซัปโปโร อาซาฮิยามะ บิเอะ โอตารุ";
const DESC =
  "เทียบทัวร์ฮอกไกโด ฤดูหนาว แบบไปเช้าเย็นกลับจากซัปโปโร: สวนสัตว์อาซาฮิยามะกับขบวนพาเหรดเพนกวิน บ่อน้ำสีฟ้าบิเอะเปิดไฟประดับ โอตารุ และสกี พร้อมวันจัดงานฤดูหนาว 2027 และตารางเทียบทัวร์กับรถไฟ";

type TourRow = { tour: string; where: string; length: string; season: string; who: string };

const tourRows: TourRow[] = [
  {
    tour: "ถ้ายังตัดสินใจไม่ได้ แนะนำทัวร์นี้: สวนสัตว์อาซาฮิยามะหน้าหนาว + น้ำตกชิราฮิเงะ + บ่อน้ำสีฟ้าเปิดไฟประดับ",
    where: "อาซาฮิคาวะ และบิเอะ (ชิโรกาเนะ)",
    length: "เต็มวัน กลับถึงซัปโปโรหลังฟ้ามืด (ดูที่หน้าจอง)",
    season: "สวนสัตว์เปิดฤดูหนาว 11 พฤศจิกายน 2026 – 7 เมษายน 2027 ขบวนพาเหรดเพนกวินปลายธันวาคม – กลางมีนาคม บ่อน้ำสีฟ้าเปิดไฟ 22 ตุลาคม 2026 – 21 เมษายน 2027",
    who: "คนที่มาฮอกไกโดหน้าหนาวครั้งแรก และคนที่อยากได้ทั้งขบวนพาเหรดเพนกวินและบ่อน้ำสีฟ้าตอนเปิดไฟในการจองเดียว",
  },
  {
    tour: "สวนสัตว์อาซาฮิยามะ บ่อน้ำสีฟ้าบิเอะ และนิงเกิล เทอร์เรซ (มีตัวเลือกสโนว์โมบิล)",
    where: "อาซาฮิคาวะ บิเอะ ฟูราโนะ (นิงเกิล เทอร์เรซ)",
    length: "เต็มวัน ขายหลายเส้นทาง",
    season: "วันของสวนสัตว์และบ่อน้ำสีฟ้าเหมือนด้านบน สโนว์โมบิลเป็นตัวเลือกหน้าหนาวที่ต้องจ่ายเพิ่ม",
    who: "คนที่อยากเพิ่มกิจกรรมบนหิมะเข้าไปในวันเที่ยวสวนสัตว์",
  },
  {
    tour: "โอตารุ ชิโรอิโคอิบิโตะพาร์ก และสวนสนุกหิมะ",
    where: "โอตารุ และฝั่งตะวันตกของซัปโปโร",
    length: "1 วัน",
    season: "ช่วงที่มีหิมะ เทศกาลแสงไฟหิมะโอตารุ 6–13 กุมภาพันธ์ 2027",
    who: "ครอบครัว และวันแรกในซัปโปโร นั่งรถสั้นที่สุด",
  },
  {
    tour: "ทัวร์เดินเที่ยวโยอิจิและโอตารุ",
    where: "โรงกลั่น Nikka โยอิจิ โรงหมักสาเก คลองโอตารุ",
    length: "1 วัน เดินทางด้วยรถไฟและรถบัส เดินราว 4 กม.",
    season: "มีทั้งปี หน้าหนาวต้องเดินบนหิมะ",
    who: "คนชอบวิสกี้ กลุ่มเล็กที่มีผู้ช่วยพูดภาษาอังกฤษได้",
  },
  {
    tour: "เล่นสกีหรือเล่นหิมะที่ Sapporo Kokusai + โอตารุ",
    where: "ลานสกี Sapporo Kokusai และโอตารุ",
    length: "ประมาณ 10 ชั่วโมง",
    season: "ฤดูสกี",
    who: "นักสกีมือใหม่ถึงขั้นสูง ที่อยากแวะโอตารุตอนขากลับ",
  },
  {
    tour: "เทศกาลน้ำแข็งทะเลสาบชิโกะสึ ครึ่งวัน",
    where: "ทะเลสาบชิโกะสึ เมืองชิโตเสะ",
    length: "ครึ่งวัน ถึงช่วงค่ำ",
    season: "จัดงาน 30 มกราคม – 23 กุมภาพันธ์ 2027 เปิดไฟ 16:30–20:00 น.",
    who: "คนที่อยู่ซัปโปโรในเดือนกุมภาพันธ์และมีบ่ายว่าง",
  },
];

const diyRows = [
  {
    trip: "สวนสัตว์อาซาฮิยามะ",
    diy: "รถไฟ JR Lilac หรือ Kamui ไปอาซาฮิคาวะ 1 ชม. 25 นาที ¥5,440 เที่ยวเดียว (แบบระบุที่นั่งทั้งขบวน) แล้วต่อรถบัส 40 นาที",
    changes: "เปลี่ยน 1 ครั้ง (รถไฟ → รถบัส)",
    risk: "เวลาเข้าชมได้ช้าที่สุด 15:00 น. ถ้ารถไฟล่าช้าเพราะหิมะ เวลาในสวนสัตว์ที่สั้นอยู่แล้วจะยิ่งน้อยลง",
    verdict: "ถ้าออกเช้า ไปสวนสัตว์อย่างเดียวนั่งรถไฟได้",
  },
  {
    trip: "สวนสัตว์อาซาฮิยามะ + บ่อน้ำสีฟ้าเปิดไฟประดับ",
    diy: "เหมือนด้านบน แล้วกลับอาซาฮิคาวะ นั่งรถไฟท้องถิ่นไปบิเอะ (¥680) ต่อรถบัสโดโฮกุราว 20 นาทีไปบ่อน้ำ",
    changes: "เปลี่ยน 3 ครั้ง",
    risk: "บ่อน้ำเปิดไฟหลังฟ้ามืด และอยู่ห่างสถานีบิเอะมาก รถบัสขากลับมีน้อยและถนนมีน้ำแข็งเกาะ",
    verdict: "จองทัวร์",
  },
  {
    trip: "โอตารุ",
    diy: "JR Rapid Airport 35 นาที ¥800 เที่ยวเดียว ตู้แบบไม่ระบุที่นั่งใช้บัตร IC ได้",
    changes: "ไม่ต้องเปลี่ยน",
    risk: "ต่ำ คลองเดินไปจากสถานีโอตารุได้",
    verdict: "นั่งรถไฟไป เว้นแต่อยากไปสวนสนุกหิมะด้วย",
  },
  {
    trip: "เทศกาลน้ำแข็งทะเลสาบชิโกะสึ",
    diy: "รถบัสรับส่งตามฤดูกาล หรือรถบัสประจำทางผ่านชิโตเสะ",
    changes: "ขึ้นกับรถบัส",
    risk: "งานเปิดไฟถึง 20:00 น. ขากลับเป็นถนนบนเขาที่มืด",
    verdict: "ทัวร์ หรือที่นั่งรถบัสรับส่ง",
  },
];

const eventRows = [
  {
    event: "เทศกาลหิมะซัปโปโร 2027",
    dates: "4–11 กุมภาพันธ์ 2027 (โอโดริ ซูซูกิโนะ ซึโดมุ)",
    note: "เข้าฟรี จองที่พักในซัปโปโรก่อน",
    source: `snowfes.com, ${OWN}`,
  },
  {
    event: "ขบวนพาเหรดเพนกวินที่สวนสัตว์อาซาฮิยามะ",
    dates: "ราวปลายธันวาคม – กลางมีนาคม 11:00 และ 14:30 น. (มีนาคมเฉพาะ 11:00 น.)",
    note: "จัดเฉพาะเมื่อมีหิมะ วันเริ่มประกาศในโซเชียลมีเดียของสวนสัตว์ อาจงดเพราะสภาพอากาศ",
    source: `city.asahikawa.hokkaido.jp, ${OWN}`,
  },
  {
    event: "สวนสัตว์อาซาฮิยามะ ฤดูหนาว",
    dates: "11 พฤศจิกายน 2026 – 7 เมษายน 2027 เวลา 10:30–15:30 น. เวลาเข้าชมได้ช้าที่สุด 15:00 น. วันปิดทำการ 30 ธันวาคม – 1 มกราคม",
    note: "ผู้ใหญ่ ¥1,000 นักเรียนมัธยมต้นลงไปเข้าฟรี",
    source: `city.asahikawa.hokkaido.jp, ${OWN}`,
  },
  {
    event: "บ่อน้ำสีฟ้าบิเอะเปิดไฟประดับ",
    dates: "22 ตุลาคม 2026 – 21 เมษายน 2027 เริ่ม 16:30 น. (ธ.ค.) 17:00 น. (ม.ค.) 17:30 น. (ก.พ.) 18:00 น. (มี.ค.) ถึง 21:00 น.",
    note: "หิมะปกคลุมผิวน้ำ อาจยกเลิกเมื่ออากาศไม่ดี",
    source: `biei-hokkaido.jp, ${OWN}`,
  },
  {
    event: "เทศกาลน้ำแข็งชิโตเสะ ทะเลสาบชิโกะสึ",
    dates: "30 มกราคม – 23 กุมภาพันธ์ 2027 เวลา 10:00–20:00 น. เปิดไฟ 16:30–20:00 น.",
    note: "วันธรรมดา ¥1,000 เสาร์ อาทิตย์ และวันหยุด ¥3,000 (ตั้งแต่มัธยมต้นขึ้นไป)",
    source: `hyoutou-special.asia, ${OWN}`,
  },
  {
    event: "เทศกาลแสงไฟหิมะโอตารุ (Otaru Snow Light Path)",
    dates: "6–13 กุมภาพันธ์ 2027",
    note: "จุดเทียนเรียงตามคลองช่วงค่ำ",
    source: `otaru.gr.jp, ${OTARU_LIGHTS}`,
  },
];

const faqItems = [
  {
    q: "ทัวร์ฮอกไกโดฤดูหนาวจากซัปโปโร แบบไหนน่าไปที่สุด?",
    a: `มี 3 แบบ: สวนสัตว์อาซาฮิยามะกับบ่อน้ำสีฟ้าบิเอะเปิดไฟประดับ โอตารุ (คู่กับสวนสนุกหิมะหรือโรงกลั่นโยอิจิ) และวันกิจกรรมบนหิมะ เช่น ตัวเลือกสโนว์โมบิล หรือเล่นสกีที่ Sapporo Kokusai ถ้าไปได้ทัวร์เดียว ให้เลือกทัวร์อาซาฮิยามะกับบ่อน้ำสีฟ้าหน้าหนาว เพราะขบวนพาเหรดเพนกวินจัดแค่ราวปลายธันวาคมถึงกลางมีนาคม และบ่อน้ำเปิดไฟแค่ 22 ตุลาคม 2026 ถึง 21 เมษายน 2027 (ตรวจสอบข้อมูลจากเว็บไซต์ทางการเมื่อ ${OWN})`,
  },
  {
    q: "ขบวนพาเหรดเพนกวินที่สวนสัตว์อาซาฮิยามะจัดเมื่อไร?",
    a: `ในช่วงที่มีหิมะ ราวปลายธันวาคมถึงกลางมีนาคม เวลา 11:00 และ 14:30 น. ส่วนเดือนมีนาคมเฉพาะ 11:00 น. สวนสัตว์ประกาศวันเริ่มในโซเชียลมีเดีย และอาจงดเพราะสภาพอากาศหรือหิมะ สวนสัตว์เปิดช่วงฤดูหนาว 11 พฤศจิกายน 2026 ถึง 7 เมษายน 2027 เวลา 10:30 ถึง 15:30 น. ปิด 30 ธันวาคมถึง 1 มกราคม (ตรวจสอบข้อมูลเมื่อ ${OWN})`,
  },
  {
    q: "บ่อน้ำสีฟ้าเปิดไฟประดับในหน้าหนาวไหม?",
    a: `เปิด เมืองบิเอะเปิดไฟที่บ่อน้ำสีฟ้าตั้งแต่ 22 ตุลาคม 2026 ถึง 21 เมษายน 2027 เริ่ม 16:30 น. ในเดือนธันวาคม 17:00 น. ในมกราคม 17:30 น. ในกุมภาพันธ์ และ 18:00 น. ในมีนาคม จนถึง 21:00 น. หน้าหนาวหิมะปกคลุมผิวน้ำ จึงเห็นต้นไม้และหิมะที่มีแสงไฟแทนน้ำสีฟ้า และอาจงดการประดับไฟเมื่อสภาพอากาศไม่ดี (ตรวจสอบข้อมูลเมื่อ ${OWN})`,
  },
  {
    q: "หน้าหนาวควรไปทัวร์หรือนั่งรถไฟเอง?",
    a: "นั่งรถไฟไปโอตารุ (35 นาที ¥800) และไปสวนสัตว์อาซาฮิยามะอย่างเดียวได้ถ้าออกเช้า แต่ถ้าจะไปสวนสัตว์และดูบ่อน้ำสีฟ้าเปิดไฟด้วย ให้จองทัวร์ เพราะนั่ง JR กับรถบัสต้องเปลี่ยน 3 ครั้ง บ่อน้ำเปิดไฟหลังฟ้ามืดและอยู่ไกลจากสถานีบิเอะ และถนนมีน้ำแข็งเกาะ",
  },
  {
    q: "ทัวร์ไปเช้าเย็นกลับจากซัปโปโรหน้าหนาวใช้เวลานานแค่ไหน?",
    a: "ส่วนใหญ่เต็มวัน ทัวร์สกี Sapporo Kokusai กับโอตารุระบุไว้ประมาณ 10 ชั่วโมง ส่วนทริปเทศกาลน้ำแข็งทะเลสาบชิโกะสึเป็นครึ่งวันถึงช่วงค่ำ ก่อนจองให้ดูเวลารับและเวลากลับที่หน้าจอง",
  },
  {
    q: "ถ้าหิมะทำให้ทัวร์ล่าช้าจะเป็นอย่างไร?",
    a: "หน้าจองทัวร์ฮอกไกโดฤดูหนาวของ Klook แจ้งว่าหิมะอาจทำให้รถบัสล่าช้า จุดแวะอาจถูกสลับหรือย่นเวลา และถ้าไปถึงช้าอาจพลาดขบวนพาเหรดเพนกวิน อ่านเงื่อนไขการยกเลิกและสภาพอากาศในหน้าจอง และเผื่อวันสำรองไว้ อย่าจองทัวร์ในวันสุดท้าย",
  },
  {
    q: "เทศกาลหิมะซัปโปโร 2027 จัดเมื่อไร?",
    a: `4 ถึง 11 กุมภาพันธ์ 2027 ที่สวนโอโดริ ซูซูกิโนะ และซึโดมุ (snowfes.com ตรวจสอบข้อมูลเมื่อ ${OWN}) ช่วงเดียวกับเทศกาลน้ำแข็งทะเลสาบชิโกะสึ (30 มกราคม ถึง 23 กุมภาพันธ์ 2027) และเทศกาลแสงไฟหิมะโอตารุจัด 6 ถึง 13 กุมภาพันธ์ 2027`,
  },
  {
    q: "ไปทัวร์ฮอกไกโดหน้าหนาวควรแต่งตัวอย่างไร?",
    a: "เสื้อผ้าสำหรับอากาศต่ำกว่าศูนย์องศามาก และรองเท้าบูตที่กันลื่น สวนสัตว์แจ้งว่าทางเดินเป็นเนินและลื่นเมื่อมีหิมะ ส่วนบ่อน้ำสีฟ้าและทะเลสาบชิโกะสึจะไปช่วงหลังฟ้ามืด ซึ่งเป็นช่วงที่หนาวที่สุดของวัน",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "ทัวร์สวนสัตว์อาซาฮิยามะหน้าหนาว น้ำตกชิราฮิเงะ และบ่อน้ำสีฟ้าเปิดไฟประดับ",
    ctaLabel: "ดูทัวร์อาซาฮิยามะหน้าหนาว →",
    url: klookFor(asahiyamaWinterBluePondTour.url, LOCALE),
    why: "ทัวร์เฉพาะหน้าหนาวที่รวมสวนสัตว์ น้ำตกชิราฮิเงะ และบ่อน้ำสีฟ้าตอนเปิดไฟไว้ในการจองเดียว หลังเวลาเข้าชมได้ช้าที่สุดของสวนสัตว์ 15:00 น. ช่วงนี้ต่อด้วยรถไฟและรถบัสเองได้ยาก",
  },
  {
    label: "โรงแรมรอบสถานีซัปโปโร",
    ctaLabel: "ดูโรงแรมแถวสถานีซัปโปโร →",
    url: klookFor(japanWinterStayAreas[6].url, LOCALE),
    why: "ทัวร์รถบัสจากซัปโปโรส่วนใหญ่มีจุดนัดพบใกล้สถานีซัปโปโรก่อน 8:00 น. พักในระยะเดินสั้น ๆ จึงไม่ต้องเดินทางตอนเช้าที่มืดและถนนมีน้ำแข็งเกาะ",
  },
  {
    label: "ฮอกไกโด ซัปโปโร–ฟูราโนะ แอเรียพาส (4 วัน)",
    ctaLabel: "ดูพาสซัปโปโร–ฟูราโนะ →",
    url: klookFor(sapporoFuranoAreaPass.url, LOCALE),
    why: "ใช้เฉพาะเมื่อไปอาซาฮิคาวะหรือโอตารุด้วย JR แทนทัวร์ ใช้กับสายสนามบิน โอตารุ และอาซาฮิคาวะได้ 4 วัน ถูกกว่าซื้อตั๋วแยกแต่ละช่วง",
  },
  {
    label: "รถรับส่งสนามบินนิวชิโตเสะแบบกลุ่ม (ซัปโปโรและโฮชิโนะรีสอร์ท)",
    ctaLabel: "ดูรถรับส่งสนามบิน →",
    url: klookFor(newChitoseSapporoSharedTransfer.url, LOCALE),
    why: "จองที่นั่งจากสนามบินนิวชิโตเสะถึงหน้าโรงแรมพร้อมกระเป๋าหน้าหนาว แทนการนั่งรถไฟแล้วเดินบนหิมะที่อัดแน่น",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "ข้อความนัดรับของทัวร์ การล่าช้าเพราะหิมะ และประกาศขบวนพาเหรดเพนกวินในโซเชียลมีเดียของสวนสัตว์ ล้วนติดตามได้ทางโทรศัพท์มือถือ",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function HokkaidoWinterToursThPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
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
            ทัวร์ฮอกไกโด ฤดูหนาว 2026-27: <br />ควรจองทัวร์ไปเช้าเย็นกลับจากซัปโปโรแบบไหน
          </h1>
          <p className={styles.heroSubtitle}>
            เทียบทัวร์ไปเช้าเย็นกลับจากซัปโปโร 6 แบบ ทั้งสวนสัตว์ที่มีเพนกวินเดินบนหิมะ บ่อน้ำสีฟ้าเปิดไฟประดับ โอตารุ โยอิจิ สกี และเทศกาลน้ำแข็ง พร้อมวันเฉพาะหน้าหนาวที่แต่ละทัวร์ต้องอาศัย
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${monthLabel(updated.iso, LOCALE)}`, "วันจัดงานหน้าหนาวจากแหล่งทางการ พร้อมวันที่ตรวจสอบ", "ตารางเทียบทัวร์กับรถไฟ", "ไม่ระบุราคา Klook ดูตามวันเดินทาง"].map((t) => (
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
                <p className={styles.verdictStatLabel}>ตัวเลือกแรก</p>
                <p className={styles.verdictStatValue}>สวนสัตว์อาซาฮิยามะ + บ่อน้ำสีฟ้าเปิดไฟประดับ</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ขบวนพาเหรดเพนกวิน</p>
                <p className={styles.verdictStatValue}>ปลายธันวาคม – กลางมีนาคม 11:00 และ 14:30 น.</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บ่อน้ำสีฟ้าเปิดไฟ</p>
                <p className={styles.verdictStatValue}>22 ตุลาคม 2026 – 21 เมษายน 2027</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เทศกาลหิมะซัปโปโร 2027</p>
                <p className={styles.verdictStatValue}>4–11 กุมภาพันธ์</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>ทัวร์ฮอกไกโด ฤดูหนาว</strong>จากซัปโปโรมี 3 แบบ: <strong>สวนสัตว์อาซาฮิยามะกับบ่อน้ำสีฟ้าบิเอะเปิดไฟประดับ</strong> <strong>โอตารุหรือโยอิจิ</strong> และ<strong>วันกิจกรรมบนหิมะ</strong> (ตัวเลือกสโนว์โมบิล หรือเล่นสกีที่ Sapporo Kokusai) ทุกแบบใช้เวลาเต็มวัน ทัวร์สกีกับโอตารุระบุไว้ประมาณ 10 ชั่วโมง ส่วนเทศกาลน้ำแข็งทะเลสาบชิโกะสึเป็นครึ่งวัน ขบวนพาเหรดเพนกวินของสวนสัตว์จัดแค่ราว<strong>ปลายธันวาคมถึงกลางมีนาคม</strong> (11:00 และ 14:30 น.) และบ่อน้ำเปิดไฟ<strong>ตั้งแต่ 22 ตุลาคม 2026 ถึง 21 เมษายน 2027</strong> ถ้าจองได้ทัวร์เดียว ให้จองทัวร์สวนสัตว์กับบ่อน้ำสีฟ้าหน้าหนาว ตรวจสอบข้อมูลวันที่จากเว็บไซต์ทางการของสวนสัตว์และเมืองบิเอะเมื่อ {OWN}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                ทัวร์สวนสัตว์และบ่อน้ำสีฟ้าหน้าหนาว →
              </KlookLink>
              <KlookLink href={klookFor(asahiyamaBieiHighlightsTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                สวนสัตว์ + ตัวเลือกสโนว์โมบิล →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>ทัวร์ฮอกไกโดฤดูหนาวจากซัปโปโร แบบไหนน่าไปที่สุด?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ทัวร์อาซาฮิยามะกับบ่อน้ำสีฟ้าหน้าหนาว เพราะไฮไลต์ทั้งสองอย่างมีแค่หน้าหนาว โอตารุเป็นวันเที่ยวสบาย ๆ และนั่งรถไฟไปเองได้ (ดู<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">คู่มือเที่ยวโอตารุไปเช้าเย็นกลับจากซัปโปโร (ภาษาอังกฤษ)</Link>) ส่วนวันกิจกรรมบนหิมะเหมาะกับคนที่มาเพื่อเล่นหิมะโดยเฉพาะ <strong>ทัวร์ฮอกไกโดฤดูหนาวจากซัปโปโร</strong>ทุกรายการด้านล่างนัดรวมในเมือง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ทัวร์", "ไปที่ไหน", "ระยะเวลา", "ช่วงเวลาจัดกิจกรรมในฤดูหนาว", "เหมาะกับ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider} style={thStyle}>{row.tour}</td>
                      <td style={thStyle}>{row.where}</td>
                      <td style={thStyle}>{row.length}</td>
                      <td style={thStyle}>{row.season}</td>
                      <td style={thStyle}>{row.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลเมื่อ {OWN} จาก{" "}
            <a href="https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/news-blog/news.html" target="_blank" rel="noopener">ประกาศฤดูหนาวของสวนสัตว์อาซาฮิยามะ</a>{" "}
            <a href="https://www.biei-hokkaido.jp/ja/27188/" target="_blank" rel="noopener">ประกาศเปิดไฟของเมืองบิเอะ</a>{" "}
            <a href="https://hyoutou-special.asia/" target="_blank" rel="noopener">เทศกาลน้ำแข็งทะเลสาบชิโกะสึ</a> ระยะเวลาและรายละเอียดทัวร์เป็นไปตามหน้าจองของ Klook วันจัดเทศกาลแสงไฟหิมะโอตารุตรวจสอบข้อมูลจาก otaru.gr.jp เมื่อ {OTARU_LIGHTS} Klook ไม่ได้ประกาศราคาตายตัว เปิดหน้าจองตามวันเดินทางเพื่อดูราคา
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              สวนสัตว์หน้าหนาว + บ่อน้ำสีฟ้าเปิดไฟ →
            </KlookLink>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              โอตารุ + สวนสนุกหิมะ →
            </KlookLink>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              โยอิจิและโอตารุ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สวนสัตว์อาซาฮิยามะ</span>
          <h2 className={styles.sectionTitle}>ขบวนพาเหรดเพนกวินที่สวนสัตว์อาซาฮิยามะจัดเมื่อไร?</h2>
          <p className={styles.bodyText}>
            ราว<strong>ปลายธันวาคมถึงกลางมีนาคม</strong> เมื่อมีหิมะแล้ว เวลา <strong>11:00 และ 14:30 น.</strong> ส่วนเดือนมีนาคมเฉพาะ 11:00 น. สวนสัตว์ประกาศวันเริ่มในโซเชียลมีเดีย และอาจงดหรือเปลี่ยนเส้นทางเพราะสภาพอากาศ ฤดูหนาวเปิด<strong>ตั้งแต่ 11 พฤศจิกายน 2026 ถึง 7 เมษายน 2027</strong> เวลา 10:30 ถึง 15:30 น. เวลาเข้าชมได้ช้าที่สุด 15:00 น. และปิด 30 ธันวาคมถึง 1 มกราคม ค่าเข้าผู้ใหญ่ ¥1,000 นักเรียนมัธยมต้นลงไปเข้าฟรี (ตรวจสอบข้อมูลเมื่อ {OWN})
          </p>
          <p className={styles.bodyText}>
            <strong>สิ่งที่ต้องคิดตอนจอง:</strong> เลือกวันทัวร์ระหว่างปลายธันวาคมถึงกลางมีนาคม และเลือกทัวร์ที่ไปถึงก่อน 14:30 น. หน้าจองทัวร์หน้าหนาวของ Klook แจ้งว่าหิมะอาจทำให้รถบัสล่าช้า และถ้าไปถึงช้าอาจพลาดขบวนพาเหรดเพนกวิน
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>บิเอะ</span>
          <h2 className={styles.sectionTitle}>บ่อน้ำสีฟ้าเปิดไฟประดับในหน้าหนาวไหม?</h2>
          <p className={styles.bodyText}>
            เปิด <strong>ตั้งแต่ 22 ตุลาคม 2026 ถึง 21 เมษายน 2027</strong> เริ่ม 16:30 น. ในธันวาคม 17:00 น. ในมกราคม 17:30 น. ในกุมภาพันธ์ และ 18:00 น. ในมีนาคม ปิดไฟ 21:00 น. หน้าหนาวหิมะปกคลุมผิวน้ำ แทนที่จะเห็นน้ำสีฟ้า จะเห็นแสงไฟส่องกระทบหิมะ ต้นสนลาร์ช และเกล็ดหิมะที่ตกลงมา น้ำตกชิราฮิเงะที่อยู่ใกล้กันเปิดไฟทั้งปีตั้งแต่พระอาทิตย์ตกถึง 21:00 น. อาจงดการประดับไฟเมื่อสภาพอากาศไม่ดี (ตรวจสอบข้อมูลจาก biei-hokkaido.jp เมื่อ {OWN})
          </p>
          <p className={styles.bodyText}>
            บ่อน้ำอยู่ห่างสถานี JR บิเอะราว 20 นาทีโดยรถยนต์หรือรถบัสโดโฮกุ การไปดูไฟหลังเที่ยวสวนสัตว์จึงเป็นช่วงที่ทำได้ยากถ้าไม่มีรถบัสทัวร์ ทัวร์ฟูราโนะและบิเอะตลอดทั้งปีเทียบไว้ใน<Link href="/guides/attractions/furano-biei-tour" hrefLang="en">คู่มือทัวร์ฟูราโนะและบิเอะ (ภาษาอังกฤษ)</Link> ถ้าไปด้วยรถไฟ <Link href="/th/guides/transport/sapporo-furano-area-pass">JR Sapporo-Furano Area Pass</Link> (4 วัน ¥11,000 ขายทั้งปี) ใช้ไปอาซาฮิคาวะ บิเอะ และฟูราโนะได้ ส่วนการเดินทางจากสนามบินอยู่ใน<Link href="/th/guides/transport/new-chitose-airport-to-sapporo">สนามบินนิวชิโตเสะไปซัปโปโร</Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ทัวร์หรือรถไฟ</span>
          <h2 className={styles.sectionTitle}>หน้าหนาวควรไปทัวร์หรือนั่งรถไฟเอง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            โอตารุนั่งรถไฟ บ่อน้ำสีฟ้าไปกับทัวร์ ถ้าไปสวนสัตว์อย่างเดียวและออกเช้าก็ไปด้วย JR กับรถบัสได้ แต่ถ้าเพิ่มบ่อน้ำตอนเปิดไฟ ต้องเปลี่ยนรถ 3 ครั้งหลังฟ้ามืดบนถนนที่เป็นน้ำแข็ง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["จุดหมาย", "ไปด้วย JR และรถบัส", "เปลี่ยนรถ", "ความเสี่ยงหน้าหนาว", "คำแนะนำ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {diyRows.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider} style={thStyle}>{row.trip}</td>
                      <td style={thStyle}>{row.diy}</td>
                      <td style={thStyle}>{row.changes}</td>
                      <td style={thStyle}>{row.risk}</td>
                      <td style={thStyle}>{row.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลเมื่อ {OWN} จาก{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html" target="_blank" rel="noopener">ค่าโดยสาร JR Hokkaido</a>{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener">เส้นทางหน้าหนาวของ JR Hokkaido</a>{" "}
            <a href="https://www.biei-hokkaido.jp/ja/shirogane-blue-pond/" target="_blank" rel="noopener">การเดินทางไปบ่อน้ำสีฟ้าบิเอะ</a> เป็นค่าโดยสารเที่ยวเดียวของผู้ใหญ่ เด็กอายุ 6–11 ปีจ่ายครึ่งราคา วันเที่ยวโอตารุแบบละเอียดอยู่ใน<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">คู่มือเที่ยวโอตารุจากซัปโปโร (ภาษาอังกฤษ)</Link>
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-otaru. */}
          <OtaruTenguyamaLine locale={LOCALE} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ก่อนจ่ายเงิน</span>
          <h2 className={styles.sectionTitle}>ก่อนจองทัวร์หน้าหนาวควรเช็กอะไร?</h2>
          <p className={styles.bodyText}>
            3 เรื่องในหน้าจอง: <strong>เงื่อนไขสภาพอากาศ</strong> (หิมะอาจทำให้รถบัสล่าช้าหรือต้องสลับลำดับจุดแวะ) <strong>ระยะเวลายกเลิกได้</strong> และ<strong>สิ่งที่รวมในราคา</strong> ทัวร์อาซาฮิยามะหน้าหนาวรวมค่าเข้าสวนสัตว์แล้ว แต่อาหารกลางวันที่สวนสัตว์ต้องจ่ายเอง อย่าจองในวันสุดท้ายที่ฮอกไกโด เพราะถ้าหิมะทำให้ทัวร์ถูกยกเลิกหรือย่นเวลา จะไม่มีวันให้เลื่อนไป
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            รวมสโนว์โมบิลไหม?
          </h3>
          <p className={styles.bodyText}>
            ไม่รวมในราคา ทัวร์อาซาฮิยามะ บ่อน้ำสีฟ้า และนิงเกิล เทอร์เรซขายสโนว์โมบิลเป็นตัวเลือกหน้าหนาวที่ต้องจ่ายเพิ่มในบางเส้นทาง ตรวจสอบว่าวันเดินทางของคุณเป็นเส้นทางไหน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(asahiyamaBieiHighlightsTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              สวนสัตว์ บ่อน้ำสีฟ้า และตัวเลือกสโนว์โมบิล →
            </KlookLink>
            <KlookLink href={klookFor(sapporoKokusaiOtaruDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              สกี Sapporo Kokusai + โอตารุ →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="จองไปพร้อมกันในทริปนี้"
          heading="จองอะไรไปพร้อมกับทัวร์ฮอกไกโดหน้าหนาว"
          intro="ตัวทัวร์ ที่พักใกล้จุดนัดรับ พาสถ้าไปด้วยรถไฟ การเดินทางจากสนามบิน และอินเทอร์เน็ตมือถือ ราคา Klook เปลี่ยนตามวัน เปิดหน้าจองตามวันเดินทางเพื่อดูราคา"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>งานฤดูหนาว</span>
          <h2 className={styles.sectionTitle}>ทัวร์จากซัปโปโรไปงานฤดูหนาวไหนได้บ้าง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ต้นถึงกลางกุมภาพันธ์คนมากที่สุด เพราะเทศกาลหิมะซัปโปโร เทศกาลน้ำแข็งทะเลสาบชิโกะสึ และเทศกาลแสงไฟหิมะโอตารุจัดซ้อนกัน และโรงแรมในซัปโปโรถูกจองเต็มก่อน เทศกาลหิมะเข้าชมฟรีและไม่ต้องใช้ตั๋ว คู่มือ<Link href="/th/guides/attractions/sapporo-snow-festival-tours">เทศกาลหิมะซัปโปโร 2027</Link>จึงรวบรวมสิ่งที่ควรจองรอบวันที่ 4 ถึง 11 กุมภาพันธ์ 2027 แทน
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            สถานที่ชมลิงแช่ออนเซ็นท่ามกลางหิมะไม่ได้อยู่ในฮอกไกโด แต่อยู่ที่นากาโนะ เดินทางจากโตเกียวด้วยชินคันเซ็นได้เร็วสุด 79 นาที ถ้าทริปฤดูหนาวผ่านโตเกียวด้วย ดู<Link href="/th/guides/attractions/jigokudani-snow-monkey-tour">ทัวร์ลิงหิมะ สวนลิงจิโกกุดานิ</Link> สำหรับค่าเข้า เวลาเปิด และทัวร์จากโตเกียว
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["งาน", "วันจัดงาน (ทางการ)", "หมายเหตุ", "แหล่งข้อมูลและวันที่ตรวจสอบ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {eventRows.map((row) => (
                    <tr key={row.event}>
                      <td className={styles.tdProvider} style={thStyle}>{row.event}</td>
                      <td style={thStyle}>{row.dates}</td>
                      <td style={thStyle}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลเมื่อ {OWN} จาก{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener">snowfes.com</a>{" "}
            <a href="https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html" target="_blank" rel="noopener">ค่าเข้าสวนสัตว์อาซาฮิยามะ</a>{" "}
            <a href="https://www.biei-hokkaido.jp/ja/27188/" target="_blank" rel="noopener">biei-hokkaido.jp</a>{" "}
            <a href="https://hyoutou-special.asia/" target="_blank" rel="noopener">hyoutou-special.asia</a> แผนเที่ยวสัปดาห์เทศกาลอยู่ใน<Link href="/th/guides/attractions/sapporo-snow-festival-tours">คู่มือเทศกาลหิมะซัปโปโร</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(lakeShikotsuIceFestivalHalfDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              เทศกาลน้ำแข็งทะเลสาบชิโกะสึ ครึ่งวัน →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วางแผน</span>
          <h2 className={styles.sectionTitle}>ทริปซัปโปโรใส่ทัวร์หน้าหนาวได้กี่ทัวร์?</h2>
          <p className={styles.bodyText}>
            1–2 ทัวร์ ถ้าพัก 3 คืน มักใช้วันหนึ่งเที่ยวในเมือง อีกวันไปโอตารุ และอีกวันนั่งทัวร์รถบัสทั้งวัน <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)</Link> จัดแบบนั้นไว้ ทริป 1 สัปดาห์ที่พักสองเมืองอยู่ใน<Link href="/th/guides/attractions/hokkaido-7-day-itinerary">แผนเที่ยวฮอกไกโด 7 วัน</Link> 5 วันที่ใส่ทัวร์เหล่านี้ในเช้าที่เหมาะอยู่ใน<Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">แผนเที่ยวฮอกไกโดหน้าหนาว 5 วัน (ภาษาอังกฤษ)</Link> และแผนเที่ยวทั่วญี่ปุ่นที่สลับไปซัปโปโรในเดือนกุมภาพันธ์อยู่ใน<Link href="/th/guides/attractions/japan-winter-itinerary">แผนเที่ยวญี่ปุ่นหน้าหนาว</Link>
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            พาเด็กไปทัวร์หน้าหนาวได้ไหม?
          </h3>
          <p className={styles.bodyText}>
            ได้ ถ้าใส่เสื้อหลายชั้นให้อุ่นพอ สวนสัตว์ให้นักเรียนมัธยมต้นลงไปเข้าฟรี และทัวร์โอตารุกับสวนสนุกหิมะนั่งรถสั้นที่สุด ส่วนทัวร์อาซาฮิยามะกับบ่อน้ำสีฟ้าเต็มวันใช้เวลานานและจบหลังฟ้ามืด จึงเหมาะกับเด็กโตมากกว่า
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            ควรแต่งตัวอย่างไร?
          </h3>
          <p className={styles.bodyText}>
            เสื้อผ้าสำหรับอากาศต่ำกว่าศูนย์องศามาก และรองเท้าบูตที่กันลื่น สวนสัตว์แจ้งว่าทางเดินที่เป็นเนินอาจลื่นเมื่อมีหิมะ และทั้งบ่อน้ำสีฟ้าและทะเลสาบชิโกะสึเป็นจุดที่ไปช่วงหลังฟ้ามืด
          </p>
        </section>

        <KlookStayAreas
          heading="พักที่ไหนสำหรับทัวร์หน้าหนาวจากซัปโปโร"
          intro="ทัวร์รถบัสส่วนใหญ่มีจุดนัดพบใกล้สถานีซัปโปโรหรือโอโดริ ราคาห้องพักเปลี่ยนตามวัน ลิงก์ของแต่ละย่านจึงไปยังหน้าค้นหาโรงแรมของ Klook"
          areas={[sapporoSnowFestivalStayAreas[0], sapporoSnowFestivalStayAreas[1], sapporoSnowFestivalStayAreas[2]].map((item, i) =>
            withKlookLocale(item, LOCALE, ([
              { area: "สถานีซัปโปโร", why: "ห่างโอโดริหนึ่งสถานีหรือเดินในทางที่มีหลังคา และเป็นจุดที่ Rapid Airport จากสนามบินนิวชิโตเสะจอด ในช่วงเทศกาล 8 วันเดือนกุมภาพันธ์ ความสะดวกในการเดินทางสำคัญกว่าวิว เพราะเป็นย่านที่ทำให้กลับเข้าในร่มระหว่างชมงานได้" },
              { area: "ซูซูกิโนะ", why: "งานประติมากรรมน้ำแข็งอยู่บนถนนหน้าที่พัก สถานที่จัดงานซูซูกิโนะอยู่ตามเอคิมาเอะ-โดริระหว่างมินามิ 4 ถึง 6 เปิดไฟถึง 23:00 ช่วงดึกจึงเดินกลับได้ ไม่ต้องรีบขึ้นรถไฟใต้ดินเที่ยวสุดท้าย" },
              { area: "สถานีโอตารุ", why: "ตัวเลือกสำรองเมื่อโรงแรมในซัปโปโรถูกจองเต็ม และเป็นเมืองที่น่าเที่ยวในตัวเอง โอตารุอยู่ห่าง 33–41 นาทีด้วย Rapid Airport บนรถไฟ JR สายฮาโกดาเตะ และมีเทศกาลแสงไฟหิมะโอตารุในช่วงเดียวกันของเดือนกุมภาพันธ์" },
            ] as Partial<typeof item>[])[i]),
          )}
          mapPlace="sapporoStation"
        />
        <p className={styles.bodyText}>
          โอโดริ สถานีซัปโปโร หรือซูซูกิโนะ ย่านไหนเหมาะกับคุณ ดูได้ใน<Link href="/guides/attractions/where-to-stay-in-sapporo" hrefLang="en">คู่มือที่พักซัปโปโร (ภาษาอังกฤษ)</Link> ซึ่งเทียบจุดนัดรับของทัวร์กับสถานที่จัดเทศกาลหิมะไว้ด้วยกัน
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ข้อความนัดรับ การล่าช้าเพราะหิมะ และประกาศขบวนพาเหรดเพนกวินล้วนติดตามได้ทางโทรศัพท์มือถือ{" "}
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              ดูตัวเลือก eSIM ของ Klook →
            </KlookLink>{" "}
            <Link href="/th/guides/esim/best-esim-japan">คู่มือ eSIM ญี่ปุ่นที่ดีที่สุด</Link>เปรียบเทียบตัวเลือกอื่นไว้
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ดูเวลาเปิดและค่าเข้าชมสวนสัตว์ได้ที่<Link href="/th/guides/attractions/asahiyama-zoo-day-trip-from-sapporo" style={redLink}>เที่ยวสวนสัตว์อาซาฮิยามะไปเช้าเย็นกลับจากซัปโปโร</Link> (ผู้ใหญ่ ¥1,000 เด็กเข้าฟรี)
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ถ้าเที่ยวเองในหน้าหนาว <Link href="/guides/attractions/noboribetsu-bear-park-tickets" hrefLang="en" style={redLink}>สวนหมีโนโบริเบ็ตสึ (ภาษาอังกฤษ)</Link> เปิด 9:30–16:30 น. และ <Link href="/guides/attractions/shiroi-koibito-park-tickets" hrefLang="en" style={redLink}>ชิโรอิโคอิบิโตะพาร์ก (ภาษาอังกฤษ)</Link> เปิด 10:00–17:30 น. ถ้าไปด้วยรถไฟ <Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={redLink}>ซัปโปโร–โนโบริเบ็ตสึ แอเรียพาส (ภาษาอังกฤษ)</Link> (4 วัน ¥10,000 เมื่อซื้อล่วงหน้า) ใช้กับสนามบินนิวชิโตเสะ โอตารุ และโนโบริเบ็ตสึได้
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            วันเล่นสกี ดู<Link href="/th/guides/attractions/niseko-lift-ticket" style={redLink}>ราคาบัตรลิฟต์สกีนิเซโกะ</Link> <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={redLink}>บัตรลิฟต์สกีคิโรโระ (ภาษาอังกฤษ)</Link> (¥9,200 ต่อวันตั้งแต่ 12 ธันวาคม) และ<Link href="/guides/attractions/furano-lift-ticket" hrefLang="en" style={redLink}>ลานสกีฟูราโนะ (ภาษาอังกฤษ)</Link> (¥9,000 ต่อวัน เด็กถึงวัยประถมเข้าฟรี) สำหรับโฮชิโนะรีสอร์ท โทมามุ ดู<Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={redLink}>ราคาบัตรลิฟต์สกีโทมามุ (ภาษาอังกฤษ)</Link> (ออนไลน์ ¥9,200) และ<Link href="/guides/attractions/tomamu-ice-village" hrefLang="en" style={redLink}>หมู่บ้านน้ำแข็งโทมามุ (ภาษาอังกฤษ)</Link> (20 ธันวาคม – 10 มีนาคม 17:00–22:00 น. ¥600) ถ้าจะไปฟูราโนะเอง <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={redLink}>ซัปโปโรไปฟูราโนะ (ภาษาอังกฤษ)</Link> เทียบรถบัสกับ JR ไว้
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="ทัวร์ไปเช้าเย็นกลับจากซัปโปโรหน้าหนาว"
          intro="ทัวร์อาซาฮิยามะ 2 รายการ โอตารุ 2 รายการ ทัวร์สกี และเทศกาลน้ำแข็ง ระยะเวลา จุดนัดรับ และสิ่งที่รวมอยู่ดูได้ในหน้าจองแต่ละรายการ"
          tours={[
            withKlookLocale(asahiyamaWinterBluePondTour, LOCALE, {
              title: "ทัวร์สวนสัตว์อาซาฮิยามะหน้าหนาว น้ำตกชิราฮิเงะ และบ่อน้ำสีฟ้าเปิดไฟประดับ",
              desc: "ทัวร์รถบัสหน้าหนาวจากซัปโปโร รวมค่าเข้าสวนสัตว์และรถบัสไปกลับ จบที่บ่อน้ำสีฟ้าหลังฟ้ามืด อาหารกลางวันที่สวนสัตว์จ่ายเอง",
            }),
            withKlookLocale(asahiyamaBieiHighlightsTour, LOCALE, {
              title: "ทัวร์ 1 วันจากซัปโปโร สวนสัตว์อาซาฮิยามะ บ่อน้ำสีฟ้าบิเอะ และนิงเกิล เทอร์เรซ",
              desc: "รถบัสไปเช้าเย็นกลับจากซัปโปโรไปสวนสัตว์อาซาฮิยามะ บ่อน้ำสีฟ้าบิเอะ และนิงเกิล เทอร์เรซ ขายหลายเส้นทาง หน้าหนาวมีตัวเลือกสโนว์โมบิลที่ต้องจ่ายเพิ่ม",
            }),
            withKlookLocale(otaruSnowParkDayTour, LOCALE, {
              title: "ทัวร์ 1 วัน โอตารุ ชิโรอิโคอิบิโตะพาร์ก และสวนสนุกหิมะ",
              desc: "เที่ยวฮอกไกโด 1 วัน รวมคลองโอตารุและนาฬิกาไอน้ำ ชิโรอิโคอิบิโตะพาร์ก และจุดเล่นหิมะ",
            }),
            withKlookLocale(yoichiOtaruWalkingTour, LOCALE, {
              title: "ทัวร์เดินเที่ยวโยอิจิและโอตารุ 1 วันจากซัปโปโร",
              desc: "กลุ่มเล็กเดินทางด้วยรถไฟและรถบัส มีผู้ช่วยพูดภาษาอังกฤษได้ ไปโรงกลั่น Nikka โยอิจิ โรงหมักสาเก และล่องเรือคลองโอตารุ เดินราว 4 กม.",
            }),
            withKlookLocale(sapporoKokusaiOtaruDayTour, LOCALE, {
              title: "เล่นสกีหรือเล่นหิมะที่ Sapporo Kokusai พร้อมเที่ยวโอตารุ",
              desc: "ทริป 10 ชั่วโมงพร้อมรถไปกลับจากซัปโปโร ขายหลายแพ็กเกจ ทั้งสำหรับมือใหม่และระดับกลางถึงสูง",
            }),
            withKlookLocale(lakeShikotsuIceFestivalHalfDayTour, LOCALE, {
              title: "ทัวร์ครึ่งวันเทศกาลน้ำแข็งทะเลสาบชิโกะสึจากซัปโปโร",
              desc: "เทศกาลน้ำแข็งเฉพาะหน้าหนาวที่ทะเลสาบชิโกะสึ ไปกับไกด์ครึ่งวันจากซัปโปโร เป็นอีกงานเดือนกุมภาพันธ์ในฝั่งนี้ของฮอกไกโด",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "แผนเที่ยวซัปโปโร 3 วัน (หน้าหนาว): เทศกาลหิมะ โอตารุ และสกี (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/furano-biei-tour", title: "ทัวร์ฟูราโนะและบิเอะจากซัปโปโร: ไฟประดับหน้าหนาว (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "เที่ยวโอตารุไปเช้าเย็นกลับจากซัปโปโร (2027) (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/sapporo-snow-festival-tours", title: "เทศกาลหิมะซัปโปโร 2027" },
            { href: "/th/guides/attractions/sapporo-ski-day-trip", title: "ทัวร์สกีซัปโปโร 2026-27: เทเนะ คิโรโระ รุสุทสึ" },
            { href: "/th/guides/attractions/hokkaido-7-day-itinerary", title: "แผนเที่ยวฮอกไกโด 7 วัน" },
            { href: "/th/guides/attractions/japan-winter-itinerary", title: "แผนเที่ยวญี่ปุ่นหน้าหนาว" },
            { href: "/guides/attractions", title: "ที่เที่ยวอื่น ๆ ในญี่ปุ่น → (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>วันเที่ยวที่มีแค่หน้าหนาว</h2>
            <p className={styles.ctaBannerDesc}>
              เลือกวันระหว่างปลายธันวาคมถึงกลางมีนาคม จองทัวร์รถบัสสวนสัตว์และบ่อน้ำสีฟ้า และเผื่อวันสำรองไว้สำหรับหิมะ
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ดูทัวร์อาซาฮิยามะหน้าหนาว →
              </KlookLink>
              <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                โรงแรมแถวสถานีซัปโปโร →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
