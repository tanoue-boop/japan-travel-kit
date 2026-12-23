import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import {
  jrKansaiWideAreaPass,
  klookEsim,
  kumanoKodoPrivateWalk,
  kumanoKoyaTwoDayTour,
  kumanoKuroshioTickets,
  kumanoMultiDayPilgrimage,
  kumanoNachiHayatamaTour,
  kumanoNachiNagoyaTour,
  kumanoSanzanExpressTour,
  kumanoSanzanPilgrimageTour,
  kumanoShirahamaTwoDayTour,
  kumanoWakayamaHotels,
  kumanoYunomineGuesthouse,
  osakaStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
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
import Stay22Map from "../../../../components/Stay22Map";

// Thai edition of /guides/attractions/kumano-kodo-tour, as of 2026-12-18 (task jtk-20261218-TR01).
// Same sections, five tables, FAQ (10, five of them in FAQPage as on the English page), trip prep,
// tour picks and Klook CTAs as the English page, in the same order. Every distance, time, fare, date
// and source is the English page's (tb-kumano.jp, wakayama-kanko.or.jp, visitwakayama.jp, hongu.jp,
// town.shirahama, westjr.co.jp, Klook search index); nothing added.
// Title term: คุมาโนะโคโด (Thailand), with ทัวร์คุมาโนะโคโด and เส้นทางแสวงบุญ in the body and FAQ.
// Klook ad id: the spare list in data/klook-adids.json was empty on 18 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/kumano-kodo-tour";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "คุมาโนะโคโด" }];

const OWN = dateLabel("2026-11-06", LOCALE);
const RECHECKED = dateLabel("2026-11-16", LOCALE);
const PRICE_DATE = dateLabel("2026-11-27", LOCALE);

const TITLE = "คุมาโนะโคโด 2026: ทัวร์ไปเช้าเย็นกลับจากโอซาก้า หรือเดิน 2 วัน และราคา";
const DESC =
  "ทัวร์คุมาโนะโคโดจากโอซาก้า: ทัวร์ไปเช้าเย็นกลับพร้อมไกด์ 10–12 ชั่วโมง 45 นาที เริ่มประมาณ US$75 บน Klook หรือเดินเส้นทางนากาเฮจิ 2 วัน ไม่จำเป็นต้องมีไกด์ และเส้นทางครึ่งวันยอดนิยมยาว 7 กม.";

const tourRows = [
  {
    tour: kumanoSanzanExpressTour,
    name: "ทัวร์คุมาโนะซันซัง 1 วัน (เลือกเส้นทางคุมาโนะ)",
    from: "โอซาก้า ชินไซบาชิ",
    time: "ระบุไว้ประมาณ 10 ชั่วโมง",
    stops: "ศาลเจ้าคุมาโนะฮงงูไทฉะ ฮายาทามะไทฉะ นาจิไทฉะ น้ำตกนาจิ และเดินเส้นทางโบราณช่วงสั้น ๆ",
    note: "รีวิวกล่าวถึงการเดินประมาณ 7 กม. จากฮชชินมงโอจิ และทั้งวัน 7:00–20:00 ไม่รวมค่าเข้าชมและอาหาร เวลาออกเดินทางเปลี่ยนตามเส้นทางและฤดูกาล",
  },
  {
    tour: kumanoSanzanPilgrimageTour,
    name: "ทัวร์แสวงบุญคุมาโนะโคโดและคุมาโนะซันซังเต็มวัน",
    from: "โอซาก้า",
    time: "ช่วงประมาณ 07:00–19:50",
    stops: "หน้าสินค้าระบุน้ำตกนาจิและคุมาโนะโคโด",
    note: "มีเวลาออกเดินทางหลายรอบ เลือกตอนชำระเงิน ไม่พบข้อมูลระยะทางเดิน",
  },
  {
    tour: kumanoNachiHayatamaTour,
    name: "ทัวร์รถบัสพร้อมไกด์ นาจิไทฉะและฮายาทามะไทฉะ",
    from: "โอซาก้า",
    time: "12 ชั่วโมง 45 นาที 07:30–20:15",
    stops: "นาจิไทฉะ น้ำตกนาจิ ฮายาทามะไทฉะ",
    note: "นำเที่ยวเป็นภาษาญี่ปุ่นโดยมีเครื่องแปลภาษา มีข้าวกล่องบนรถ บันไดหินเยอะ มีข้อกำหนดเรื่องจำนวนผู้เข้าร่วมขั้นต่ำ",
  },
  {
    tour: kumanoNachiNagoyaTour,
    name: "เดินคุมาโนะโคโดและน้ำตกนาจิ",
    from: "นาโกย่า",
    time: "11 ชั่วโมง",
    stops: "คุมาโนะนาจิไทฉะ และเดินสำรวจเส้นทางคุมาโนะประมาณ 4 ชั่วโมง",
    note: "เหมาะสำหรับผู้ที่พักในนาโกย่า โดยหน้าจองระบุว่ายกเลิกได้ฟรี",
  },
  {
    tour: kumanoKodoPrivateWalk,
    name: "ทัวร์เดินคุมาโนะโคโดแบบส่วนตัว (มรดกโลก)",
    from: "วากายามะ ไม่ใช่โอซาก้า",
    time: "6 ชั่วโมง ถึง 2 วัน",
    stops: "มีตัวเลือกเช่น ฮชชินมงโอจิ → ฮงงู โปรแกรมนาจิรวมการเดินเส้นทางไดมอนซากะและชมน้ำตก",
    note: "ไกด์ภาษาอังกฤษหรือญี่ปุ่น ตัวเลือกนาจินัดพบที่สถานีคิอิคัตสึอุระ 11:40 นำกระเป๋าเดินทางไปไม่ได้",
  },
];

const routeRows = [
  {
    section: "ฮชชินมงโอจิ → ศาลเจ้าคุมาโนะฮงงูไทฉะ",
    distance: "ประมาณ 7–7.5 กม.",
    time: "2–3 ชั่วโมง",
    climb: "+190 ม. / −460 ม.",
    rating: "2",
    note: "เส้นทางครึ่งวันยอดนิยม ส่วนใหญ่เป็นทางลง",
  },
  {
    section: "ทากิจิริโอจิ → ทากาฮาระ",
    distance: "3.7 กม.",
    time: "ประมาณ 2 ชั่วโมง",
    climb: "ไม่ได้ระบุ",
    rating: "2.5",
    note: "แม้ระยะทางจะสั้น แต่มีระดับความยากสูงกว่าเส้นทางครึ่งวันไปฮงงู",
  },
  {
    section: "ทากิจิริโอจิ → สึงิซากุระโอจิ",
    distance: "ประมาณ 17 กม.",
    time: "7–10 ชั่วโมง",
    climb: "+1,260 ม. / −850 ม.",
    rating: "4",
    note: "วันที่ 1 ถ้าอยากให้วันที่ 2 สั้นลง",
  },
  {
    section: "สึงิซากุระโอจิ → ศาลเจ้าคุมาโนะฮงงูไทฉะ",
    distance: "ประมาณ 21 กม.",
    time: "8–11 ชั่วโมง",
    climb: "+850 ม. / −1,360 ม.",
    rating: "4",
    note: "ระหว่างทางไม่มีร้านอาหาร เตรียมอาหารกลางวันไปเอง",
  },
  {
    section: "ชิกัตสึยุโอจิ → ศาลเจ้าคุมาโนะฮงงูไทฉะ",
    distance: "ประมาณ 24.5 กม.",
    time: "9–12 ชั่วโมง",
    climb: "+1,100 ม. / −1,380 ม.",
    rating: "4",
    note: "วันที่ 2 ถ้าพักที่ชิกัตสึยุ เป็นวันที่ต้องเดินนาน",
  },
  {
    section: "โคงุโมโทริโกเอะ (จากฝั่งฮงงูไปทางโคงุจิ)",
    distance: "ประมาณ 13 กม.",
    time: "4.5–6 ชั่วโมง",
    climb: "+670 ม. / −690 ม.",
    rating: "4",
    note: "บันไดหินที่มีมอสลื่นอันตรายเมื่อเปียก",
  },
  {
    section: "ไดมอนซากะ (ไปทางนาจิไทฉะ)",
    distance: "ทางเดินขึ้นเขาประมาณ 1 กม.",
    time: "ประมาณ 30 นาที",
    climb: "บันไดหิน 267 ขั้น",
    rating: "1.5",
    note: "ทางขึ้นสั้น ๆ ไปนาจิไทฉะ",
  },
];

const compareRows = [
  {
    point: "เวลาที่ใช้",
    day: "1 วัน 10–12 ชั่วโมง 45 นาที ออกจากโอซาก้า",
    stay: "เดิน 2 วัน บวกเวลาเดินทางไป-กลับทานาเบะ",
  },
  {
    point: "การเดิน",
    day: "ช่วงสั้น ๆ รีวิวของทัวร์หนึ่งกล่าวถึงประมาณ 7 กม.",
    stay: "ประมาณ 38–40 กม. จากทากิจิริโอจิถึงศาลเจ้าคุมาโนะฮงงูไทฉะ",
  },
  {
    point: "สิ่งที่ได้เห็น",
    day: "ศาลเจ้าใหญ่ได้ถึงทั้ง 3 แห่ง โดยรถบัส",
    stay: "เดินบนเส้นทางโบราณ ไปจบที่ศาลเจ้าใหญ่แห่งเดียวคือฮงงู",
  },
  {
    point: "การวางแผน",
    day: "จองครั้งเดียว ไม่ต้องต่อรถ",
    stay: "ที่พัก เวลารถบัส อาหารกลางวัน และกระเป๋า ต้องจัดการเอง",
  },
  {
    point: "กระเป๋า",
    day: "ฝากไว้ที่โรงแรมในโอซาก้า",
    stay: "แบกไปเอง หรือจองบริการขนกระเป๋าล่วงหน้าอย่างน้อย 20 วัน",
  },
  {
    point: "เหมาะกับ",
    day: "คนที่อยากลองดูครั้งแรกระหว่างทริปคันไซ",
    stay: "คนที่ตั้งใจมาเพื่อเดินโดยเฉพาะ",
  },
];

const transportRows = [
  {
    route: "รถไฟด่วนพิเศษคุโรชิโอะ (Kuroshio) ชินโอซาก้า → คิอิทานาเบะ",
    time: "ประมาณ 2 ชั่วโมง ถึง 2 ชั่วโมง 20 นาที",
    detail: "หน้าของสำนักงานการท่องเที่ยวระบุ 2 ชั่วโมง หน้าของจังหวัดวากายามะระบุประมาณ 2 ชั่วโมง 20 นาที รถไฟบางเที่ยวไปถึงแค่ชิราฮามะ",
    source: "tb-kumano.jp, wakayama-kanko.or.jp",
  },
  {
    route: "คุโรชิโอะ เทนโนจิ → คิอิทานาเบะ",
    time: "1 ชั่วโมง 45 นาที",
    detail: "จุดขึ้นรถไฟทางตอนใต้ของโอซาก้าที่ใช้เวลาเดินทางน้อยกว่า",
    source: "tb-kumano.jp",
  },
  {
    route: "คุโรชิโอะ เกียวโต → คิอิทานาเบะ",
    time: "2 ชั่วโมง 35 นาที",
    detail: "รถไฟไม่ได้วิ่งไป-กลับเกียวโตทุกเที่ยว",
    source: "tb-kumano.jp",
  },
  {
    route: "คุโรชิโอะ ชินโอซาก้า → ชิราฮามะ",
    time: "ประมาณ 2 ชั่วโมง 10 นาที",
    detail: "หน้ารถไฟของ Klook แสดงประมาณ 2 ชั่วโมง 23 นาทีจากสถานีโอซาก้าด้วยรถไฟเที่ยวที่เร็วที่สุด",
    source: "town.shirahama.wakayama.jp, klook.com",
  },
  {
    route: "รถบัส สถานีคิอิทานาเบะ → ทากิจิริ",
    time: "ประมาณ 40 นาที",
    detail: "จุดเริ่มต้นของนากาเฮจิ มีรถบัสออกจากชิราฮามะด้วย",
    source: "tb-kumano.jp, meikobus.jp",
  },
  {
    route: "รถบัส สถานีคิอิทานาเบะ → ฮชชินมงโอจิ",
    time: "ประมาณ 2 ชั่วโมงครึ่ง",
    detail: "จุดเริ่มต้นของเส้นทางครึ่งวัน",
    source: "wakayama-kanko.or.jp",
  },
  {
    route: "รถบัส ฮงงูไทฉะมาเอะ → คิอิทานาเบะ",
    time: "ประมาณ 2 ชั่วโมง",
    detail: "Ryujin Bus ไปชิราฮามะออนเซ็น 90 นาทีด้วยรถบัสด่วนของ Meiko Bus",
    source: "hongu.jp",
  },
  {
    route: "รถบัส ฮงงูไทฉะมาเอะ → สถานีชิงงู",
    time: "80 นาที",
    detail: "เส้นทางออกไปทางนาจิและคิอิคัตสึอุระ",
    source: "hongu.jp",
  },
];

const bagRows = [
  {
    option: "บริการขนกระเป๋ารายวัน",
    cost: "สอบถามได้",
    rule: "ใช้ได้เฉพาะระหว่างที่พักที่จองผ่าน KUMANO TRAVEL ทั้งสองแห่ง จองล่วงหน้าอย่างน้อย 20 วัน ที่ทานาเบะไม่รับจองบริการแบบกะทันหัน",
  },
  {
    option: "ส่งพัสดุวันถัดไปกับ Yamato",
    cost: "¥940–¥2,510 ตามขนาด อัตราคันไซ",
    rule: "ไม่ต้องจอง ของถึงวันถัดไปหรือหลังจากนั้น จึงต้องพกของที่ใช้ระหว่างเดินไปเอง ตอนส่งส่วนใหญ่จ่ายเป็นเงินสด",
  },
  {
    option: "ศูนย์ข้อมูลท่องเที่ยว TANABE",
    cost: "¥500 ต่อใบต่อวัน",
    rule: "ข้างสถานีคิอิทานาเบะ เปิดทุกวัน 9:00–18:00 ฝากได้สูงสุด 1 เดือน ไม่ต้องจอง",
  },
  {
    option: "ล็อกเกอร์หยอดเหรียญ สถานี JR คิอิทานาเบะ",
    cost: "¥400–¥700 ต่อวัน",
    rule: "สูงสุด 3 วัน มี 23 ตู้ 5:00–24:00",
  },
];

const faqItems = [
  {
    q: "เดินเส้นทางแสวงบุญคุมาโนะโคโดได้ใน 1 วันไหม",
    a: `ได้บางช่วง แต่ทั้งเส้นทางไม่ได้ เส้นทาง 1 วันที่นิยมคือฮชชินมงโอจิ → ศาลเจ้าคุมาโนะฮงงูไทฉะ ประมาณ 7 กม. 2–3 ชั่วโมง ทัวร์รถบัสจากโอซาก้าใช้เวลาประมาณ 10–12 ชั่วโมง 45 นาที แวะศาลเจ้าและเดินช่วงสั้น ๆ เส้นทางหลักนากาเฮจิยาวประมาณ 38 กม. ใช้เวลา 2 วัน (ตรวจสอบ ${OWN})`,
  },
  {
    q: "ทัวร์คุมาโนะโคโดต้องมีไกด์ไหม",
    a: "ไม่ต้อง ไม่มีข้อกำหนดที่ประกาศไว้ว่าต้องเดินพร้อมไกด์ และสำนักงานการท่องเที่ยวคุมาโนะ เมืองทานาเบะ (Tanabe City Kumano Tourism Bureau) เผยแพร่ข้อมูลเส้นทางและแผนที่สำหรับคนที่เดินเอง ไกด์ช่วยเล่าประวัติและนำทาง สำนักงานแนะนำให้ตรวจสอบว่าไกด์มีใบอนุญาตมัคคุเทศก์ล่ามระดับประเทศ หรือใบอนุญาตไกด์ท้องถิ่นโคยะซังและคุมาโนะ",
  },
  {
    q: "เส้นทางนากาเฮจิของคุมาโนะโคโดยากแค่ไหน",
    a: `ปานกลางถึงยาก สำนักงานการท่องเที่ยวให้ 2 ช่วงหลัก 4 จาก 5 คะแนน ช่วงแรกขึ้นเขาประมาณ 1,260 ม. และเดินวันละ 7–11 ชั่วโมง ฮชชินมงโอจิ → ฮงงูได้ 2 คะแนน และส่วนใหญ่เป็นทางลง สำนักงานระบุว่าการบาดเจ็บส่วนใหญ่เกิดจากลื่นล้มบนหินและรากไม้ (ตรวจสอบ ${OWN})`,
  },
  {
    q: "เดินทางจากโอซาก้าไปคุมาโนะโคโดอย่างไร",
    a: `นั่งรถไฟด่วนพิเศษคุโรชิโอะ (Kuroshio) จากชินโอซาก้าไปคิอิทานาเบะ ประมาณ 2 ชั่วโมง ถึง 2 ชั่วโมง 20 นาที แล้วต่อรถบัสประมาณ 40 นาทีไปทากิจิริ ถ้าไปฮชชินมงโอจิ รถบัสจากคิอิทานาเบะใช้เวลาประมาณ 2 ชั่วโมงครึ่ง การเดินทางด้วยระบบขนส่งสาธารณะจึงใช้เวลานานเกินกว่าจะไปเช้าเย็นกลับได้ ควรค้างคืนหรือจองทัวร์รถบัส (ตรวจสอบ ${OWN})`,
  },
  {
    q: "ช่วงไหนเหมาะกับการเดินคุมาโนะโคโดที่สุด",
    a: "ตามเว็บไซต์การท่องเที่ยวของจังหวัดวากายามะ ฤดูใบไม้ผลิและใบไม้ร่วงเป็นช่วงที่คนนิยมเดินมากที่สุด และที่พักในหมู่บ้านเล็ก ๆ จะเต็มในช่วงนี้ ช่วงมิถุนายน–กันยายน สำนักงานการท่องเที่ยวแนะนำให้ระวังความร้อน ฤดูหนาวยังเดินนากาเฮจิได้ แต่กลางวันสั้น รถบัสบางสายมีเที่ยวน้อยลง และที่พักบางแห่งปิด",
  },
  {
    q: "ไปคุมาโนะโคโดจากเกียวโตได้ไหม",
    a: "ได้ แต่ไม่มีทัวร์ Klook ในคู่มือนี้ที่ออกจากเกียวโต เกียวโต → คิอิทานาเบะใช้เวลา 2 ชั่วโมง 35 นาทีด้วยคุโรชิโอะ และรถไฟไม่ได้วิ่งจากเกียวโตทุกเที่ยว ทางเลือกที่ทำได้จริงคือค้างคืนที่ทานาเบะ หรือเดินทางไปโอซาก้าแต่เช้าเพื่อร่วมทัวร์ที่ออกจากชินไซบาชิ",
  },
  {
    q: "คุมาโนะโคโดเหมาะกับเด็กไหม",
    a: "เหมาะกับช่วงสั้น ๆ สำนักงานการท่องเที่ยวใช้หลักคร่าว ๆ ว่าประมาณ 1 กม. ต่ออายุ 1 ปี และเดินช้ากว่าผู้ใหญ่ ช่วงที่ง่ายที่สุดคือไดมอนซากะ และฮชชินมงโอจิ → ฮงงู ส่วนช่วงสึงิซากุระโอจิ → ฮงงูทั้งหมดไม่แนะนำสำหรับเด็กเล็ก ไม่มีคำแนะนำอย่างเป็นทางการเรื่องรถเข็นเด็ก และสำนักงานระบุว่าเส้นทางขรุขระ จึงไม่ควรวางแผนใช้รถเข็นเด็ก",
  },
  {
    q: "ควรแต่งตัวอย่างไรเมื่อเดินคุมาโนะโคโด",
    a: "รองเท้าที่แข็งแรงและใส่จนเข้าเท้าแล้ว กับเสื้อผ้าแห้งเร็วหลายชั้น สำนักงานการท่องเที่ยวแนะนำให้หลีกเลี่ยงผ้าฝ้าย พกชุดกันฝนและร่มพับ และใช้ผ้าคลุมกันฝนสำหรับเป้ ช่วงฤดูร้อนแนะนำกางเกงขายาวและเสื้อแขนยาวเนื้อบางแทนกางเกงขาสั้นและรองเท้าแตะ ส่วนหนึ่งเพื่อป้องกันเห็บ พกน้ำและไฟฉายขนาดเล็กไปเอง",
  },
  {
    q: "ถ้าฝนตกระหว่างเดินคุมาโนะโคโดจะเป็นอย่างไร",
    a: "โดยทั่วไปก็เดินต่อไปช้า ๆ คาบสมุทรคิอิเป็นพื้นที่ที่ฝนตกมากที่สุดแห่งหนึ่งในญี่ปุ่น และบันไดหินเก่าลื่นเป็นพิเศษเมื่อเปียก สำนักงานการท่องเที่ยวแนะนำให้งดเดินในสภาพอากาศรุนแรง และเตือนว่าพายุไต้ฝุ่นอาจทำให้เกิดน้ำป่าและดินถล่ม ตรวจพยากรณ์อากาศทุกเช้า และตรวจสอบว่าทัวร์ที่จองมีเงื่อนไขอย่างไรเมื่ออากาศไม่ดี",
  },
  {
    q: "ส่งกระเป๋าล่วงหน้าบนเส้นทางคุมาโนะโคโดได้ไหม",
    a: `ได้ บริการขนกระเป๋ารายวันใช้ได้เฉพาะระหว่างที่พักที่จองผ่าน KUMANO TRAVEL โดยต้องจองล่วงหน้าอย่างน้อย 20 วัน การส่งพัสดุวันถัดไปกับ Yamato ไม่ต้องจอง ราคา ¥940–¥2,510 ตามขนาดในอัตราคันไซ และฝากกระเป๋าที่ศูนย์ข้อมูลท่องเที่ยว TANABE ได้ในราคา ¥500 ต่อใบต่อวัน (ตรวจสอบ ${OWN})`,
  },
];

// The five questions carried into FAQPage, as on the English page; the visible list keeps all ten.
const FAQ_SCHEMA = [faqItems[0], faqItems[1], faqItems[9], faqItems[3], faqItems[2]];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "โรงแรมย่านนัมบะ",
    ctaLabel: "ดูโรงแรมย่านนัมบะ →",
    url: klookFor(osakaStayAreas[1].url, LOCALE),
    why: "ทัวร์คุมาโนะซันซังนัดพบที่ชินไซบาชิ ซึ่งอยู่บนสาย Midosuji เดียวกัน การพักที่นัมบะจึงทำให้ออกเดินทางแต่เช้าได้ง่าย",
  },
  {
    label: "โรงแรมในวากายามะ",
    ctaLabel: "ดูโรงแรมในวากายามะ →",
    url: klookFor(kumanoWakayamaHotels.url, LOCALE),
    why: "ถ้าเดินเอง การพักที่ทานาเบะหรือชิราฮามะในคืนก่อนเดินทำให้ขึ้นรถบัสเที่ยวแรกได้สะดวก",
  },
  {
    label: "J-Hoppers Kumano Yunomine Guesthouse",
    ctaLabel: "ดูเกสต์เฮาส์ที่ยุโนมิเนะ →",
    url: klookFor(kumanoYunomineGuesthouse.url, LOCALE),
    why: "ออนเซ็นยุโนมิเนะเป็น 1 ใน 3 ย่านออนเซ็นใกล้ฮงงู ซึ่งเป็นจุดสิ้นสุดของการเดิน 2 วัน",
  },
  {
    label: "ตั๋วรถไฟด่วนพิเศษคุโรชิโอะ (Kuroshio)",
    ctaLabel: "ดูตั๋วคุโรชิโอะ →",
    url: klookFor(kumanoKuroshioTickets.url, LOCALE),
    why: "ชินโอซาก้า → คิอิทานาเบะใช้เวลาประมาณ 2 ชั่วโมง ถึง 2 ชั่วโมง 20 นาที และเวลารถไฟเป็นตัวกำหนดว่าจะต่อรถบัสเที่ยวไหนได้",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู eSIM บน Klook →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "เช็กเวลารถบัสและแผนที่เส้นทางได้ง่ายกว่าเมื่อมีอินเทอร์เน็ตมือถือ และสำนักงานการท่องเที่ยวแนะนำให้พกโทรศัพท์ระหว่างเดิน",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const tdStyle = { fontSize: "0.86rem" } as const;
const smallStyle = { fontSize: "0.82rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function KumanoKodoTourThPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(FAQ_SCHEMA) }} />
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
            คุมาโนะโคโด 2026: <br />ทัวร์ 1–2 วันพร้อมไกด์ และราคา
          </h1>
          <p className={styles.heroSubtitle}>
            เส้นทางแสวงบุญอายุนับพันปีในเทือกเขาคิอิ ทางเลือกคือทัวร์รถบัสทั้งวันจากโอซาก้าที่ได้เดินช่วงสั้น ๆ หรือเดินจริงจัง 2 วัน
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${monthLabel(updated.iso, LOCALE)}`, "ระยะทางจากแหล่งทางการ พร้อมวันที่ตรวจสอบ", "เทียบทัวร์ 5 แบบ", "ทัวร์ไปเช้าเย็นกลับ หรือค้างคืน"].map((t) => (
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
            <strong>ทัวร์คุมาโนะโคโด</strong>จากโอซาก้าคือทัวร์รถบัสพร้อมไกด์ไปเช้าเย็นกลับประมาณ <strong>10–12 ชั่วโมง 45 นาที</strong> แวะศาลเจ้าใหญ่และเดินบนเส้นทางโบราณช่วงสั้น ๆ ราคา<strong>เริ่มประมาณ US$75</strong> บน Klook ส่วนทัวร์เดินป่าแบบส่วนตัวพร้อมไกด์ โปรแกรม 2 วันประมาณ US$138 (หน้าสินค้า Klook, {PRICE_DATE} ราคาเปลี่ยนตามวันที่) ช่วงที่นิยมเดินใน 1 วันคือ<strong>ฮชชินมงโอจิ → ศาลเจ้าคุมาโนะฮงงูไทฉะ ประมาณ 7 กม. 2–3 ชั่วโมง</strong> ส่วนใหญ่เป็นทางลง (สำนักงานการท่องเที่ยวคุมาโนะ เมืองทานาเบะ ตรวจสอบ {RECHECKED}) ทัวร์จัดการเรื่องการเดินทางให้ ถ้าไปเองต้องนั่งรถไฟจากชินโอซาก้าไปคิอิทานาเบะประมาณ 2 ชั่วโมง และรถบัสไปฮชชินมงโอจิอีก 2 ชั่วโมงครึ่ง นานเกินกว่าจะไปเช้าเย็นกลับได้ เส้นทางนากาเฮจิเต็มเส้นจากทากิจิริโอจิถึงฮงงู<strong>ยาวประมาณ 38 กม. ใช้เวลา 2 วัน</strong> และส่งกระเป๋าล่วงหน้าได้ด้วย Yamato (¥940–¥2,510 ตามขนาด) หรือบริการขนกระเป๋าระหว่างที่พักที่จองผ่าน KUMANO TRAVEL ระยะเวลาทัวร์และการเดินทางตรวจสอบ {OWN} จาก Klook สำนักงานการท่องเที่ยว และเว็บไซต์การท่องเที่ยวของจังหวัดวากายามะ
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ทัวร์ไปเช้าเย็นกลับจากโอซาก้า</p>
                <p className={styles.verdictStatValue}>10–12 ชั่วโมง 45 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เส้นทางครึ่งวันยอดนิยม</p>
                <p className={styles.verdictStatValue}>ประมาณ 7 กม. 2–3 ชั่วโมง</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ทากิจิริโอจิ → ฮงงู</p>
                <p className={styles.verdictStatValue}>ประมาณ 38 กม. 2 วัน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ชินโอซาก้า → คิอิทานาเบะ</p>
                <p className={styles.verdictStatValue}>ประมาณ 2 ชม. ถึง 2 ชม. 20 นาที</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ถ้ามาเที่ยวคันไซ ให้จองทัวร์คุมาโนะซันซัง 1 วันที่ออกจากชินไซบาชิ ถ้าตั้งใจมาเพื่อเดิน ให้เผื่อเวลา 2 วันโดยเริ่มจากทานาเบะ
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                ทัวร์คุมาโนะซันซัง 1 วัน →
              </KlookLink>
              <KlookLink href={klookFor(kumanoSanzanPilgrimageTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                ทัวร์แสวงบุญเต็มวัน →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>1 วัน</span>
          <h2 className={styles.sectionTitle}>เดินเส้นทางแสวงบุญคุมาโนะโคโดได้ใน 1 วันไหม</h2>
          <p className={styles.bodyText}>
            ได้บางช่วง สำนักงานการท่องเที่ยวเรียกฮชชินมงโอจิ → ศาลเจ้าคุมาโนะฮงงูไทฉะว่าเป็นเส้นทางครึ่งวันที่ดีมาก ประมาณ 7 กม. ใช้เวลา 2–3 ชั่วโมง ส่วนใหญ่เป็นทางลง เว็บไซต์ของจังหวัดวากายามะระบุระยะทางไว้ที่ 6.9 กม. ประมาณ 2 ชั่วโมง 30 นาทีโดยไม่รวมเวลาพัก นี่คือเส้นทางที่รีวิวของทัวร์คุมาโนะซันซังพูดถึง ถ้าจองเพราะอยากเดิน ควรอ่านกำหนดการก่อนจอง
          </p>
          <p className={styles.bodyText}>
            ถ้าไม่ไปกับทัวร์ การไปเช้าเย็นกลับจากโอซาก้าทำไม่ได้ ต้องใช้เวลาประมาณ 4 ชั่วโมงครึ่งถึง 5 ชั่วโมงต่อเที่ยวบนรถไฟคุโรชิโอะและรถบัสไปฮชชินมงโอจิ และตามตารางเดือนเมษายน 2024 ที่จังหวัดอ้างถึง รถบัสเที่ยวสุดท้ายจากฮงงูไปทางคิอิทานาเบะออก 16:40 ถ้าค้างที่ทานาเบะคืนก่อน จะเดินทากิจิริโอจิ → ชิกัตสึยุโอจิได้ใน 1 วันแล้วนั่งรถบัสกลับ
          </p>
          <p className={styles.bodyText}>
            หากต้องการเพิ่มเส้นทางนี้ในแผนเที่ยวหลายวัน เส้นทางนี้เหมาะกับวันว่างในโอซาก้าใน<Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">แผนเที่ยวญี่ปุ่น 14 วัน (ภาษาอังกฤษ)</Link> และ<Link href="/guides/attractions/things-to-do-osaka" hrefLang="en">คู่มือที่เที่ยวในโอซาก้า (ภาษาอังกฤษ)</Link>รวมที่เที่ยวอื่น ๆ ในเมืองไว้
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบทัวร์</span>
          <h2 className={styles.sectionTitle}>ควรจองทัวร์คุมาโนะโคโดแบบไหน</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เลือกทัวร์คุมาโนะซันซังถ้าอยากไปศาลเจ้าใหญ่ทั้ง 3 แห่งใน 1 วัน เลือกทัวร์รถบัสนาจิและฮายาทามะหากเน้นชมน้ำตกมากกว่าการเดินป่า และเลือกทัวร์ส่วนตัวถ้าอยู่ในพื้นที่คุมาโนะแล้วและอยากมีไกด์ระหว่างเดิน ไม่มีทัวร์ไหนในนี้ที่ออกจากเกียวโตหรือชิราฮามะ
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ทัวร์", "ออกจาก", "ระยะเวลา", "จุดแวะ", "ควรรู้", "ตรวจสอบ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={thStyle}>
                        <KlookLink href={klookFor(row.tour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={tdStyle}>{row.from}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.stops}</td>
                      <td style={tdStyle}>{row.note}</td>
                      <td style={smallStyle}>{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ข้อมูลในตารางมาจากหน้าทัวร์ตามที่แสดงในผลการค้นหา จึงไม่ได้มีครบทุกช่อง ทัวร์คุมาโนะซันซังเป็นรายการทัวร์เดียวที่มีเส้นทางให้เลือก 3 เส้นทาง จึงต้องเลือกแพ็กเกจคุมาโนะ เวลาออกเดินทาง 09:30 ที่ประกาศไว้เป็นตัวอย่างของเส้นทางเกาะอาวาจิ และผู้ให้บริการเปลี่ยนเวลาปีละ 2 ครั้ง จึงควรดูเวลาออกเดินทางของวันที่เลือก เปิดหน้าทัวร์เพื่อดูราคาปัจจุบัน จุดนัดพบที่แน่นอน และสิ่งที่รวมในแพ็กเกจ
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบ {PRICE_DATE} · ราคาเริ่มต้นบน Klook: ทัวร์คุมาโนะซันซัง 1 วันประมาณ US$75–86 ทัวร์แสวงบุญเต็มวันประมาณ US$113 ทัวร์เดินส่วนตัว (แผน 2 วัน 2–3 คน) ประมาณ US$138 ราคาเปลี่ยนตามวันที่และสกุลเงิน · ที่มา: หน้าทัวร์บน klook.com ที่ลิงก์ไว้ในตารางด้านบน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์คุมาโนะซันซัง →
            </KlookLink>
            <KlookLink href={klookFor(kumanoNachiHayatamaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์รถบัสนาจิและฮายาทามะ →
            </KlookLink>
            <KlookLink href={klookFor(kumanoKodoPrivateWalk.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์เดินแบบส่วนตัว →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เส้นทาง</span>
          <h2 className={styles.sectionTitle}>เส้นทางนากาเฮจิของคุมาโนะโคโดยากแค่ไหน</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ปานกลางถึงยาก สำนักงานการท่องเที่ยวคุมาโนะ เมืองทานาเบะให้ 2 ช่วงหลัก 4 จาก 5 คะแนน โดย 5 คือการเดินทั้งวันบนทางชันและยากสำหรับคนที่มีประสบการณ์ ส่วนเส้นทางครึ่งวันจากฮชชินมงโอจิได้ 2 คะแนน ให้เลือกจากความสูงสะสมที่ต้องเดินขึ้นและจำนวนชั่วโมงเดิน ไม่ใช่จากจำนวนกิโลเมตร
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ช่วง", "ระยะทาง", "เวลาเดิน", "ขึ้น / ลง", "ระดับ (1–5)", "ควรรู้", "ตรวจสอบ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.section}>
                      <td className={styles.tdProvider} style={thStyle}>{row.section}</td>
                      <td style={tdStyle}>{row.distance}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.climb}</td>
                      <td style={tdStyle}>{row.rating}</td>
                      <td style={tdStyle}>{row.note}</td>
                      <td style={smallStyle}>tb-kumano.jp, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตัวเลขทางการแตกต่างกันในแต่ละหน้า สำนักงานการท่องเที่ยวระบุทากิจิริโอจิ → ฮงงูไว้ประมาณ 38 กม. ในหน้าหนึ่ง และประมาณ 40 กม. ในแผนเดิน 2 วันที่แนะนำ ส่วนหน้าเส้นทางของจังหวัดวากายามะระบุประมาณ 40 กม. หน้าระดับความยากแสดงเวลาที่สั้นกว่า (เช่น สึงิซากุระโอจิ → ฮงงู 6.5 ชั่วโมง) สำหรับคนสุขภาพดีที่ไม่แบกเป้ ในวันอากาศดี ไม่รวมเวลาพัก คู่มือนี้ใช้เวลาที่ยาวกว่าจากหน้าแต่ละช่วง ซึ่งเหมาะกับการวางแผนมากกว่า ระดับความยากเป็นการประเมินของสำนักงานเอง หน้าเส้นทางของจังหวัดวากายามะยังกล่าวถึงทางเลี่ยงที่ช่องเขาอิวางามิและการเปิดเส้นทางอีกครั้งเมื่อไม่นานมานี้ จึงควรตรวจสภาพเส้นทางก่อนเดิน
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบ {RECHECKED} (ฮชชินมงโอจิ → ฮงงู ประมาณ 7 กม. 2–3 ชั่วโมง) · https://www.tb-kumano.jp/en/kumano-kodo/suggested-walks/
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>สำหรับการเดิน 2 วัน</strong> จังหวัดเตือนเรื่องทางขึ้นลงชันหลังโคบิโระโอจิ และช่วงยาวที่ไม่มีห้องน้ำหลังจากนั้น ระหว่างสึงิซากุระโอจิกับฮงงูไม่มีร้านอาหาร จึงควรขอข้าวกล่องจากที่พัก น้ำจากแหล่งน้ำธรรมชาติตามเส้นทางยังไม่ผ่านการตรวจคุณภาพ จึงควรเติมน้ำให้เต็มก่อนออกเดิน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ไปเช้าเย็นกลับหรือค้างคืน</span>
          <h2 className={styles.sectionTitle}>ทัวร์ไปเช้าเย็นกลับ หรือค้างคืนบนเส้นทาง แบบไหนดีกว่า</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ทัวร์ไปเช้าเย็นกลับดีกว่าถ้าคุมาโนะโคโดเป็นแค่จุดหนึ่งในทริปคันไซ การค้างคืนดีกว่าถ้าตั้งใจมาเพื่อเดิน เพราะทัวร์รถบัสได้เดินแค่ช่วงสั้น ๆ สำนักงานการท่องเที่ยวแนะนำให้พักที่ชิกัตสึยุระหว่างการเดิน 2 วัน และพักที่ทานาเบะ หรือทากาฮาระถ้ามาจากโอซาก้าหรือเกียวโต ในคืนก่อนเริ่มเดิน
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "ทัวร์ไปเช้าเย็นกลับจากโอซาก้า", "ค้าง 1 คืน เดิน 2 วัน"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.point}>
                      <td className={styles.tdProvider} style={thStyle}>{row.point}</td>
                      <td style={tdStyle}>{row.day}</td>
                      <td style={tdStyle}>{row.stay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>อยากค้างคืนโดยไม่ต้องวางแผนเอง?</strong> Klook มีทัวร์รถบัสที่รวมโรงแรม 1 คืนด้วย ทัวร์โคยะซัง 2 วันพาไปโคยะซัง คุมาโนะโคโด และน้ำตกนาจิ พร้อมอาหารกลางวันที่ตลาด Toretore และอาหารที่โรงแรม ทัวร์ชิราฮามะ 2 วันเพิ่มชายฝั่งซันดันเบกิและเซ็นโจจิกิ และเดินที่ไดมอนซากะ ทั้งสองทัวร์ไม่ใช่การเดินป่า 2 วัน จึงควรดูเวลาเดินในหน้าทัวร์ ส่วนทัวร์ที่ 3 คือทัวร์หลายวันไปฮงงูและนาจิ ให้ดูหน้าทัวร์ของวันที่เลือก
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKoyaTwoDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์โคยะซังและคุมาโนะ 2 วัน →
            </KlookLink>
            <KlookLink href={klookFor(kumanoShirahamaTwoDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์ชิราฮามะและนาจิ 2 วัน →
            </KlookLink>
            <KlookLink href={klookFor(kumanoMultiDayPilgrimage.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์หลายวันฮงงูและนาจิ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ไกด์</span>
          <h2 className={styles.sectionTitle}>เดินคุมาโนะโคโดต้องมีไกด์ไหม</h2>
          <p className={styles.bodyText}>
            ไม่ต้อง ไม่มีข้อกำหนดที่ประกาศไว้ว่าต้องเดินพร้อมไกด์ และสำนักงานการท่องเที่ยวเผยแพร่ข้อมูลเส้นทางและแผนที่สำหรับคนที่เดินเอง แต่สำนักงานก็บอกว่าการเดินพร้อมไกด์ท้องถิ่นเป็นหนึ่งในวิธีที่ดีที่สุดในการสัมผัสประสบการณ์การเดินป่าอย่างเต็มที่ และแนะนำให้ตรวจสอบใบอนุญาตมัคคุเทศก์ล่ามระดับประเทศ หรือใบอนุญาตไกด์ท้องถิ่นโคยะซังและคุมาโนะ ไกด์ส่วนตัวบน Klook เหมาะกับคนที่อยากฟังเรื่องประวัติระหว่างเดิน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKodoPrivateWalk.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              จองไกด์ส่วนตัว →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>เดินทางจากโอซาก้าไปคุมาโนะโคโดอย่างไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            นั่งรถไฟด่วนพิเศษคุโรชิโอะ (Kuroshio) ไปคิอิทานาเบะ แล้วต่อรถบัส ชินโอซาก้า → คิอิทานาเบะประมาณ 2 ชั่วโมง ถึง 2 ชั่วโมง 20 นาที และรถบัสไปทากิจิริประมาณ 40 นาที ชิราฮามะก็เป็นอีกทางเลือกสำหรับการพักค้างคืน เพราะมีรถบัสไปทากิจิริและฮงงูออกจากที่นั่นด้วย
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เส้นทาง", "เวลา", "ควรรู้", "ที่มาและวันที่ตรวจสอบ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transportRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={thStyle}>{row.route}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.detail}</td>
                      <td style={smallStyle}>{row.source}, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ซื้อตั๋วแบบไหน?</strong> JR West ระบุว่าคุโรชิโอะเป็นรถไฟด่วนพิเศษที่ใช้กับ <Link href="/th/guides/transport/kansai-wide-area-pass">Kansai WIDE Area Pass</Link> ได้ (ผู้ใหญ่ ¥12,000 เด็ก ¥6,000 5 วัน จองที่นั่งก่อนขึ้นรถ) และระบุชิราฮามะเป็นทริปที่ไปได้ด้วยพาส แผนที่พื้นที่ของพาสซึ่งตรวจสอบเมื่อ 3 ธ.ค. 2026 แสดงสายคุโรชิโอะผ่านคิอิทานาเบะไปถึงชิงงู ส่วน <Link href="/th/guides/attractions/kansai-area-pass">JR Kansai Area Pass</Link> ธรรมดาใช้กับคุโรชิโอะไม่ได้
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKuroshioTickets.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ตั๋วคุโรชิโอะ →
            </KlookLink>
            <KlookLink href={klookFor(jrKansaiWideAreaPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Kansai WIDE Area Pass →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            เวลารถบัสเป็นตัวเลขโดยประมาณ และเวลาของฮงงูนับจากฮงงู รถบัส JR ไม่วิ่งเส้นทางเหล่านี้ คู่มือนี้ไม่ได้ระบุค่ารถบัส จึงควรดูตารางค่าโดยสารของผู้ให้บริการ ตารางเวลาเปลี่ยนเมื่อ 19 กันยายน 2026 และรถบัสบางเที่ยวไปฮชชินมงโอจิวิ่งเฉพาะเมษายน–พฤศจิกายน ตรวจตารางเวลาล่าสุดในหน้ารถบัสของสำนักงานการท่องเที่ยวก่อนวางแผนต่อรถ
          </p>
        </section>

        <BookingEsimCard lead="กำลังวางแผนเส้นทางคุมาโนะโคโด? เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การแต่งกาย</span>
          <h2 className={styles.sectionTitle}>ควรแต่งตัวอย่างไรเมื่อเดินคุมาโนะโคโด</h2>
          <p className={styles.bodyText}>
            รองเท้าที่แข็งแรงและใส่จนเข้าเท้าแล้ว กับเสื้อผ้าแห้งเร็วหลายชั้น สำนักงานการท่องเที่ยวแนะนำให้หลีกเลี่ยงผ้าฝ้าย และใส่รองเท้าให้เข้าเท้าก่อนเดินทาง เตรียมชุดกันฝน ร่มพับ และผ้าคลุมกันฝนสำหรับเป้ ช่วงฤดูร้อนแนะนำกางเกงขายาวและเสื้อแขนยาวเนื้อบางแทนกางเกงขาสั้นและรองเท้าแตะ ซึ่งช่วยป้องกันเห็บด้วย ฤดูหนาวควรมีหมวกกันหนาวและถุงมือ และพกไฟฉายขนาดเล็กทุกครั้งที่อาจเดินจนมืด
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ฝน</span>
          <h2 className={styles.sectionTitle}>ถ้าฝนตกระหว่างเดินคุมาโนะโคโดจะเป็นอย่างไร</h2>
          <p className={styles.bodyText}>
            เตรียมพร้อมรับมือกับฝน และเดินให้ช้าลง สำนักงานการท่องเที่ยวระบุว่าคาบสมุทรคิอิเป็นพื้นที่ที่ฝนตกมากที่สุดแห่งหนึ่งในญี่ปุ่น และการบาดเจ็บส่วนใหญ่เกิดจากลื่นล้มบนทางหินและรากไม้ บันไดหินเก่าลื่นเป็นพิเศษเมื่อเปียก จึงต้องระวังบนบันไดหินอย่างไดมอนซากะ งดเดินในสภาพอากาศรุนแรง และพึงรู้ว่าพายุไต้ฝุ่นอาจทำให้เกิดน้ำป่าและดินถล่ม ดูเงื่อนไขกรณีอากาศไม่ดีในหน้าทัวร์ของวันที่เลือก
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ช่วงเวลา</span>
          <h2 className={styles.sectionTitle}>ช่วงไหนเหมาะกับการเดินคุมาโนะโคโดที่สุด</h2>
          <p className={styles.bodyText}>
            ฤดูใบไม้ผลิและใบไม้ร่วง ซึ่งเว็บไซต์การท่องเที่ยวของจังหวัดวากายามะระบุว่าเป็นช่วงที่คนนิยมเดินมากที่สุด เป็นช่วงที่ที่พักในหมู่บ้านเล็ก ๆ เต็มด้วย จึงควรจองที่พักก่อน นากาเฮจิเดินได้ทั้งปี แต่เส้นทางโคเฮจิระหว่างโคยะซังกับฮงงูปิดในฤดูหนาว
          </p>
          <p className={styles.bodyText}>
            <strong>ฤดูร้อน:</strong> สำนักงานการท่องเที่ยวแนะนำให้ระวังความร้อนตั้งแต่มิถุนายนถึงกันยายน และระบุว่าอุณหภูมิที่พยากรณ์ไว้อยู่ที่ 30–40°C ออกเดินแต่เช้า พกน้ำให้มาก และใช้รถบัสท้องถิ่นเพื่อให้เดินสั้นลง{" "}
            <strong>ฤดูหนาว:</strong> กลางวันสั้นที่สุด เว็บไซต์การท่องเที่ยวของฮงงูระบุว่าตั้งแต่ตุลาคมถึงพฤษภาคมจะมืดเร็ว และในป่าจะมืดเร็วกว่านั้น คำแนะนำของสำนักงานการท่องเที่ยวเตือนเรื่องอุณหภูมิต่ำกว่าจุดเยือกแข็งและหิมะตกเป็นครั้งคราวตั้งแต่ปลายธันวาคมถึงปลายกุมภาพันธ์ แม้บทความอีกชิ้นจะบอกว่าทางใต้ของคาบสมุทรอากาศไม่หนาวจัด ควรเตรียมตัวสำหรับกรณีที่หนาวกว่า รถบัสบางสายลดเที่ยววิ่ง และที่พักบางแห่งปิด
          </p>
          <p className={styles.bodyText}>
            ไม่ว่าฤดูไหน สำนักงานการท่องเที่ยวแนะนำให้ออกเดินแต่เช้าและตั้งเป้าถึงที่หมายระหว่าง 15:00–17:00 เพราะหุบเขาที่หมู่บ้านส่วนใหญ่ตั้งอยู่จะมืดก่อน
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ครอบครัว</span>
          <h2 className={styles.sectionTitle}>คุมาโนะโคโดเหมาะกับเด็กไหม</h2>
          <p className={styles.bodyText}>
            เหมาะกับช่วงสั้น ๆ สำนักงานการท่องเที่ยวใช้หลักคร่าว ๆ ว่าประมาณ 1 กม. ต่ออายุ 1 ปี และเดินช้ากว่าผู้ใหญ่ ช่วงที่ง่ายที่สุดคือไดมอนซากะ และฮชชินมงโอจิ → ฮงงู ส่วนช่วงสึงิซากุระโอจิ → ฮงงูทั้งหมดไม่แนะนำสำหรับเด็กเล็ก การพาทารกไปด้วยต้องเตรียมตัวมากเป็นพิเศษ ไม่มีคำแนะนำอย่างเป็นทางการเรื่องรถเข็นเด็ก และสำนักงานระบุว่าเส้นทางขรุขระ จึงไม่ควรวางแผนใช้รถเข็นเด็ก ตามบทความปี 2022 ของสำนักงาน รถบัสท้องถิ่นให้เด็กอายุต่ำกว่า 6 ปีนั่งฟรี และอายุ 6–11 ปีจ่ายครึ่งราคา ดูเงื่อนไขสำหรับเด็กในหน้าทัวร์ของวันที่เลือก ทัวร์รถบัส 10 ชั่วโมงขึ้นไปจะทำให้เด็กเหนื่อยมากกว่า
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>กระเป๋า</span>
          <h2 className={styles.sectionTitle}>ส่งกระเป๋าล่วงหน้าบนเส้นทางคุมาโนะโคโดได้ไหม</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ได้ แต่บริการขนกระเป๋าภายในวันต้องวางแผน ใช้ได้เฉพาะระหว่างที่พักที่จองผ่าน KUMANO TRAVEL โดยจองล่วงหน้าอย่างน้อย 20 วัน นอกจากนั้นให้ส่งกระเป๋าไปที่พักคืนสุดท้าย หรือฝากไว้ที่ทานาเบะ Klook ไม่มีบริการขนกระเป๋าหรือรถรับส่งสำหรับเส้นทางนี้ ถ้าไปทัวร์ไปเช้าเย็นกลับ ให้ฝากกระเป๋าไว้ที่โรงแรมในโอซาก้า ทัวร์เดินแบบส่วนตัวไม่อนุญาตให้นำกระเป๋าเดินทางไป
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ตัวเลือก", "ค่าใช้จ่าย", "ควรรู้", "ตรวจสอบ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bagRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={thStyle}>{row.option}</td>
                      <td style={tdStyle}>{row.cost}</td>
                      <td style={tdStyle}>{row.rule}</td>
                      <td style={smallStyle}>tb-kumano.jp, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ที่พัก</span>
          <h2 className={styles.sectionTitle}>เดินคุมาโนะโคโดควรพักที่ไหน</h2>
          <p className={styles.bodyText}>
            พักที่ทานาเบะในคืนก่อนเริ่มเดิน และพักที่ออนเซ็นยุโนมิเนะ ออนเซ็นคาวายุ หรือออนเซ็นวาตาราเสะหลังถึงฮงงู ซึ่งเป็น 3 ย่านที่หน้าเส้นทางของจังหวัดวากายามะระบุไว้ สำหรับคืนที่ค้างบนเส้นทาง จังหวัดแนะนำย่านชิกัตสึยุและโนนากะ และระบุว่าการพักใกล้สึงิซากุระโอจิมากขึ้นทำให้วันที่ 2 สั้นลง เว็บไซต์ KUMANO TRAVEL ของสำนักงานการท่องเที่ยวรับจองที่พักขนาดเล็ก และบริการขนกระเป๋าใช้ได้เฉพาะการจองผ่านเว็บไซต์นี้
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoWakayamaHotels.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              โรงแรมในวากายามะบน Klook →
            </KlookLink>
            <KlookLink href={klookFor(kumanoYunomineGuesthouse.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              เกสต์เฮาส์ที่ยุโนมิเนะ →
            </KlookLink>
          </div>
          <Stay22Map place="kumanoHongu" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ควรจองเมื่อไร และยกเลิกได้ไหม</h2>
          <p className={styles.bodyText}>
            สำหรับทัวร์ไปเช้าเย็นกลับ ให้จองเมื่อวันที่อยู่โอซาก้าแน่นอนแล้ว ไม่มีวันตายตัวที่ทัวร์จะถูกจองเต็ม เพราะที่ว่างขึ้นกับแต่ละทัวร์และแต่ละวัน สำหรับการเดิน 2 วัน กำหนดเวลาที่แน่นอนคือการจองบริการขนกระเป๋าล่วงหน้า 20 วัน และที่พักในหมู่บ้านเล็ก ๆ เป็นข้อจำกัดหลักในฤดูใบไม้ผลิและฤดูใบไม้ร่วง
          </p>
          <p className={styles.bodyText}>
            เงื่อนไขต่างกันในแต่ละทัวร์ ทัวร์รถบัสนาจิและฮายาทามะแสดงว่ายกเลิกฟรีถ้าแจ้งล่วงหน้า 24 ชั่วโมง และอาจถูกยกเลิกถ้าผู้เดินทางไม่ถึงจำนวนขั้นต่ำ หน้าหนึ่งระบุ 15 คนภายใน 14 วันก่อนออกเดินทาง อีกหน้าระบุ 20 คน ทัวร์จากนาโกย่าแสดงว่ายกเลิกฟรี สำหรับทัวร์อื่น ให้ตรวจเงื่อนไขของวันที่เลือกก่อนชำระเงิน ตรวจสอบเงื่อนไข {OWN}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ดูวันที่ว่างบน Klook →
            </KlookLink>
            <KlookLink href={klookFor(kumanoNachiNagoyaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์จากนาโกย่า →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="ก่อนเดินทาง"
          heading="ควรจองอะไรบ้างสำหรับคุมาโนะโคโด"
          intro="ทัวร์หรือการเดินเป็นเพียงส่วนหนึ่ง รายการต่อไปนี้เป็นตัวกำหนดเวลาเริ่มต้นของคุณ เปิดหน้าสินค้าเพื่อดูราคาในวันที่เลือก"
          items={tripPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ถ้าไปเองโดยไม่ใช้ทัวร์ <Link href="/guides/transport/ise-kumano-wakayama-area-pass" hrefLang="en" style={redLink}>Ise-Kumano-Wakayama Area Tourist Pass (ภาษาอังกฤษ)</Link> ของ JR Central ใช้เที่ยวรอบคาบสมุทรคิอิได้ 5 วัน รวมรถบัสไปนาจิและฮงงู และ <Link href="/guides/transport/koyasan-world-heritage-ticket" hrefLang="en" style={redLink}>Koyasan World Heritage Ticket (ภาษาอังกฤษ)</Link> ของ Nankai ใช้ไปโคยะซังจากโอซาก้าได้ รวมรถไฟและเคเบิลคาร์ไป-กลับ และรถบัสในโคยะซัง 2 วัน ราคา ¥3,980 จากนัมบะ
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            บนเส้นทางเลียบชายฝั่งไปคุมาโนะ ชิราฮามะมี <Link href="/guides/attractions/adventure-world-tickets" hrefLang="en" style={redLink}>Adventure World (ภาษาอังกฤษ)</Link> ซึ่งเป็นสวนสัตว์ พิพิธภัณฑ์สัตว์น้ำ และสวนสนุก (บัตร 1 วัน ¥5,300)
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="ทัวร์คุมาโนะโคโดบน Klook"
          intro="4 ทัวร์ที่ผู้อ่านส่วนใหญ่จะเลือก เปิดหน้าทัวร์เพื่อดูราคาปัจจุบัน จุดนัดพบ และตัวเลือกแพ็กเกจในวันที่เลือก"
          tours={[
            withKlookLocale(kumanoSanzanExpressTour, LOCALE, {
              title: "ทัวร์คุมาโนะซันซัง 1 วันจากโอซาก้า (เลือกเส้นทางคุมาโนะโคโด)",
              desc: "ประมาณ 10 ชั่วโมงจากชินไซบาชิไปฮงงู ฮายาทามะ และนาจิ พร้อมเดินบนเส้นทางโบราณช่วงสั้น ๆ เป็นทัวร์เดียวที่มี 3 เส้นทาง จึงต้องเลือกคุมาโนะ ค่าเข้าชมและอาหารจ่ายเพิ่ม",
            }),
            withKlookLocale(kumanoSanzanPilgrimageTour, LOCALE, {
              title: "ทัวร์แสวงบุญคุมาโนะโคโดและคุมาโนะซันซังเต็มวัน",
              desc: "ทัวร์ 1 วันจากโอซาก้าในช่วงประมาณ 07:00–19:50 มีเวลาออกเดินทางหลายรอบในกำหนดการเดียวกัน",
            }),
            withKlookLocale(kumanoNachiHayatamaTour, LOCALE, {
              title: "ทัวร์ 1 วันจากโอซาก้า คุมาโนะนาจิไทฉะ น้ำตกนาจิ และฮายาทามะไทฉะ",
              desc: "ทัวร์รถบัส 12 ชั่วโมง 45 นาที 07:30–20:15 พร้อมข้าวกล่อง บันไดหินเยอะ ควรใส่รองเท้าที่สบาย มีข้อกำหนดเรื่องจำนวนผู้เข้าร่วมขั้นต่ำ",
            }),
            withKlookLocale(kumanoKodoPrivateWalk, LOCALE, {
              title: "ทัวร์เดินคุมาโนะโคโดแบบส่วนตัว (มรดกโลก)",
              desc: "ไกด์ส่วนตัวภาษาอังกฤษหรือญี่ปุ่น 6 ชั่วโมงถึง 2 วัน มีตัวเลือกเช่น ฮชชินมงโอจิ → ฮงงู และเส้นทางนาจิจากสถานีคิอิคัตสึอุระ นำกระเป๋าเดินทางไปไม่ได้",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/things-to-do-osaka", title: "ที่เที่ยวในโอซาก้า (2026) (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: ราคา" },
            { href: "/guides/attractions/arima-onsen-day-trip", title: "อาริมะออนเซ็น ไปเช้าเย็นกลับ (2026): จากโอซาก้าหรือโกเบ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "แผนเที่ยวญี่ปุ่น 14 วัน (2026) (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/japan-10-day-itinerary", title: "แผนเที่ยวญี่ปุ่น 10 วัน 2026: โตเกียว เกียวโต โอซาก้า (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>ศาลเจ้าใหญ่ 3 แห่ง ใน 1 วันจากโอซาก้า</h2>
            <p className={styles.ctaBannerDesc}>
              ทัวร์รถบัสพร้อมไกด์พาไปศาลเจ้าคุมาโนะในเวลาประมาณ 10–12 ชั่วโมง 45 นาที ไม่ต้องวางแผนต่อรถเอง
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ดูทัวร์คุมาโนะซันซัง →
              </KlookLink>
              <KlookLink href={klookFor(kumanoNachiHayatamaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ดูทัวร์รถบัสนาจิ →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
