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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { shinkansenTokyoOsaka, type KlookSameDayCard } from "../../../../lib/klook-links";
import {
  disneyAreaOsakaNightBus,
  nightBusArrivalCards,
  nightBusSameDayCards,
  nightBusTripPrep,
  tokyoOsakaBusRoute,
  vipLinerNightBusTokyoOsaka,
} from "../../../../lib/klook-links-p1204";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/tokyo-to-osaka-night-bus) section by section as of
// 2026-12-09 (task jtk-20261209-TR01): same sections, tables, FAQ (5) and Klook CTAs in the same
// order, including the arrival-morning block added on 9 Dec. Every fare, time, date and source is
// the English page's; nothing is added.
// Title term: รถบัสข้ามคืน โตเกียว โอซาก้า — as Thai results write the trip (fun-japan.jp/th 13343
// on overnight buses Tokyo–Osaka); รถบัสกลางคืน, the other common phrase, is in the description and
// matches our th shinkansen page. Stop name: สถานีขนส่งบัสตะชินจูกุ (Busta Shinjuku), as that page.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/tokyo-to-osaka-night-bus";
const H1 = "รถบัสข้ามคืน โตเกียว โอซาก้า: เทียบราคาและที่นั่ง";
const TITLE = "รถบัสข้ามคืน โตเกียว โอซาก้า: ราคา ที่นั่ง WILLER และ JR Dream";
const DESC =
  "รถบัสกลางคืนโตเกียว–โอซาก้าใช้เวลา 8–10 ชม. ที่นั่งถูกสุดคืนเดือนธันวาคม ¥3,000–¥8,900 (ชินคันเซ็น ¥13,870) ถึงโอซาก้า 6:00–7:30 น. จุดขึ้นรถ กระเป๋า และเช้าวันแรก";

const CHECKED = dateLabel("2026-12-04", LOCALE);

const JRBUS_FARE_URL = "https://timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html";
const JRBUS_TT_URL = "https://www.jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf";
const JRBUS_BAG_URL = "https://www.nishinihonjrbus.co.jp/trans/express/guide/caution/";
const WILLER_SEARCH_URL = "https://travel.willer.co.jp/en/bus_search/tokyo/all/osaka/all/";
const WILLER_BAG_URL = "https://willerexpress.com/st/3/en/pc/guide/departure.php";
const SMARTEX_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const VIP3_URL = "https://vipliner.biz/bus-list/vip3/?lang=ENG";
const VIP_OSAKA_URL = "https://vipliner.biz/lounge/osaka/?lang=ENG";
const VIP_NAMBA_URL = "https://vipliner.biz/lounge/namba/?lang=ENG";
const KUROMON_INFO_URL = "https://kuromon.com/jp/information-center/";
const OSAKA_CASTLE_URL = "https://www.osakacastle.net/guide/";

const VIP_LINER_URL = klookFor(vipLinerNightBusTokyoOsaka.url, LOCALE);
const BUS_ROUTE_URL = klookFor(tokyoOsakaBusRoute.url, LOCALE);
const DISNEY_BUS_URL = klookFor(disneyAreaOsakaNightBus.url, LOCALE);
const SHINKANSEN_URL = klookFor(shinkansenTokyoOsaka.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

/** The first morning after the bus, in the order the places open (English page, read 9 Dec 2026). */
const morningRows: { place: string; open: string; why: string; cost: string }[] = [
  {
    place: "รถบัสถึง",
    open: "5:59 น. สถานีโอซาก้า (JR Dream); 6:50 น. ชินโอซาก้า, 7:10 น. อุเมดะ, 7:30 น. นัมบะ (VIP Liner 3)",
    why: "เวลาถึงต่างกันตามเที่ยวรถ ตรวจสอบเที่ยวรถที่จองไว้จากตารางเดินรถของบริษัทรถบัส",
    cost: "—",
  },
  {
    place: "ตลาดคุโรมง (นัมบะ / นิปปงบาชิ)",
    open: "ร้านขายปลาที่เปิดเร็วที่สุด 6:00 น. (ปิดวันอาทิตย์และวันหยุดนักขัตฤกษ์) ร้านส่วนใหญ่ 8:30–10:00 น.",
    why: "กินอาหารเช้าเป็นอาหารทะเลย่างและผลไม้ระหว่างที่เมืองเริ่มตื่น",
    cost: "จ่ายแยกแต่ละร้าน",
  },
  {
    place: "Osaka VIP Lounge (อุเมดะ)",
    open: "6:30–11:00 น. (และ 13:00–23:30 น.)",
    why: "อาบน้ำ เปลี่ยนเสื้อผ้า และฝากกระเป๋าเดินทาง ผู้ที่ไม่ได้โดยสาร VIP Liner ก็ใช้ได้โดยเสียค่าบริการ",
    cost: "เลานจ์ 1 ชั่วโมง + แพ็กเกจฝากกระเป๋า ¥1,500",
  },
  {
    place: "VIP villa Namba",
    open: "7:00–11:00 น. (และ 16:00–23:00 น.)",
    why: "บริการแบบเดียวกันที่จุดลงรถนัมบะ",
    cost: "มีค่าบริการ ดูในหน้าเลานจ์",
  },
  {
    place: "ศูนย์ข้อมูลตลาดคุโรมง (Information Center)",
    open: "9:00–18:00 น. ทุกวัน",
    why: "พื้นที่พักฟรีที่นั่งกินอาหารได้ มีห้องน้ำ",
    cost: "ฟรี",
  },
  {
    place: "หอคอยหลักปราสาทโอซาก้า",
    open: "9:00–18:00 น. (เวลาเข้าชมได้ช้าที่สุด 17:30 น.) บริเวณสวนเข้าฟรี",
    why: "ข้างในไม่มีล็อกเกอร์หยอดเหรียญ ช่องขายตั๋วจึงรับฝากกระเป๋า",
    cost: "ผู้ใหญ่ ¥1,200 ฝากกระเป๋าใบละ ¥100 (9:00–17:30 น.)",
  },
];

type Row = { company: string; seat: string; time: string; fare: string; stops: ReactNode; booking: string };

const rows: Row[] = [
  {
    company: "JR Bus: Seishun Eco Dream",
    seat: "4 ที่นั่งต่อแถว",
    time: "ประมาณ 8 ชม. 30 นาที (สถานีโตเกียว 21:30 น. → สถานีโอซาก้า 5:59 น.)",
    fare: "¥3,300–¥12,500 ตามวันที่ (ราคาพิเศษ ¥2,500–¥2,900 ที่นั่งจำกัด)",
    stops: "ทางออกยาเอสุใต้ของสถานีโตเกียว, สถานีขนส่งบัสตะชินจูกุ (Busta Shinjuku) → สถานีขนส่งรถบัสทางไกล JR ที่สถานีโอซาก้า",
    booking: "kousokubus.net เปิดขาย 1 เดือน 1 วันก่อนเดินทาง เวลา 10:00 น.",
  },
  {
    company: "JR Bus: Grand Dream",
    seat: "3 ที่นั่งต่อแถว แยกที่นั่ง",
    time: "เดินทางกลางคืน ใช้เวลาเท่ากับรายการข้างต้น",
    fare: "¥5,000–¥14,500 ตามวันที่",
    stops: "สถานีโตเกียว, Busta Shinjuku และจุดขึ้นรถอื่นในโตเกียว → สถานีโอซาก้า",
    booking: "kousokubus.net",
  },
  {
    company: "JR Bus: Dream Relier",
    seat: "Advance (3 ที่นั่งต่อแถว) หรือ Precious (กึ่งห้องส่วนตัว)",
    time: "ข้ามคืน",
    fare: "Advance ¥11,000–¥15,000; Precious ¥15,000–¥19,000",
    stops: "โตเกียว / ชินจูกุ → สถานีโอซาก้า",
    booking: "kousokubus.net",
  },
  {
    company: "WILLER EXPRESS",
    seat: "4 ที่นั่งต่อแถว, 3 ที่นั่งต่อแถว, ที่นั่งแบบพรีเมียม 3 ที่นั่งต่อแถว",
    time: "ประมาณ 8–10 ชม. (เช่น ชินจูกุ 24:55 น. → อุเมดะ 08:50 น.)",
    fare: "4 ที่นั่ง ¥4,800–¥8,600; 3 ที่นั่ง ¥7,000–¥8,400; ที่นั่งระดับสูงสุด ¥9,400–¥14,900",
    stops: "สถานีชินจูกุ, อิเคะบุคุโระ, โตเกียวดิสนีย์แลนด์ / ดิสนีย์ซี → WILLER Bus Terminal Umeda, เกียวโต",
    booking: "WILLER TRAVEL (ภาษาอังกฤษ)",
  },
  {
    company: "Kintetsu Bus ร่วมกับ Nishi Tokyo Bus",
    seat: "3 ที่นั่งต่อแถว มีห้องน้ำ",
    time: "ข้ามคืน (ชินจูกุ 21:10 น. → เกียวโตตั้งแต่ 5:00 น.)",
    fare: "¥6,900–¥10,900",
    stops: "Busta Shinjuku ชั้น 4, โตเกียว → ฝั่งฮาจิโจของสถานีเกียวโต แล้วต่อไปโอซาก้า",
    booking: "ขายบน WILLER TRAVEL",
  },
  {
    company: "บริษัทรถบัสราคาประหยัด (เช่น JAM JAM EXPRESS)",
    seat: "4 ที่นั่งต่อแถว",
    time: "ข้ามคืน (ดิสนีย์รีสอร์ต 22:20 น. → อุเมดะตั้งแต่ 6:45 น.)",
    fare: "เริ่ม ¥3,000",
    stops: "Bus Terminal Tokyo Yaesu, ดิสนีย์รีสอร์ต → อุเมดะ, นัมบะ",
    booking: "WILLER TRAVEL ช่องเก็บสัมภาระจำกัด 120 ซม. และ 10 กก.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "รถบัสข้ามคืนจากโตเกียวไปโอซาก้าราคาเท่าไร?",
    a: `ที่นั่งปกติหรือแบบ 3 ที่นั่งต่อแถวราคาประมาณ ¥3,000 ถึง ¥15,000 ต่อเที่ยวตามวันที่ (กึ่งห้องส่วนตัวสูงสุด ¥19,000) ในผลค้นหาของ WILLER TRAVEL ที่นั่งถูกที่สุดของแต่ละคืนในเดือนธันวาคมอยู่ที่ ¥3,000–¥8,900 ส่วน Seishun Eco Dream แบบ 4 ที่นั่งต่อแถวของ JR ราคา ¥3,300–¥12,500 ตามวันที่ และ Grand Dream แบบ 3 ที่นั่งต่อแถว ¥5,000–¥14,500 คืนวันเสาร์อาทิตย์และวันหยุดราคาสูงที่สุด ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    q: "รถบัสข้ามคืนโตเกียว–โอซาก้าออกจากที่ไหน?",
    a: "ส่วนใหญ่ออกจากสถานีขนส่งบัสตะชินจูกุ (Busta Shinjuku สถานีขนส่งรถบัสทางด่วนที่ทางออกใหม่ฝั่งใต้ของสถานีชินจูกุ) และสถานีโตเกียว (รถ JR ออกจากทางออกยาเอสุฝั่งใต้ รถบริษัทอื่นออกจาก Bus Terminal Tokyo Yaesu) บางเที่ยวออกจากอิเคะบุคุโระและโตเกียวดิสนีย์รีสอร์ต ที่โอซาก้าจะลงที่สถานีโอซาก้า อุเมดะ และนัมบะ",
  },
  {
    q: "นำกระเป๋าเดินทางขึ้นรถบัสข้ามคืนได้ไหม?",
    a: "โดยทั่วไปได้ 1 ใบขนาดกลาง รถบัส JR รับคนละ 1 ชิ้นในช่องเก็บสัมภาระ ขนาดรวมยาว + กว้าง + สูงไม่เกิน 1.5 ม. และไม่รับกระเป๋าเดินทางใบใหญ่ WILLER EXPRESS รับได้สูงสุด 2 ชิ้น ชิ้นละไม่เกิน 155 ซม. แต่รถบัสสองชั้นไม่มีช่องเก็บสัมภาระ บางบริษัทราคาประหยัดจำกัดที่ 120 ซม. และ 10 กก.",
  },
  {
    q: "รถบัสข้ามคืนถึงโอซาก้ากี่โมง?",
    a: "ประมาณ 6:00 ถึง 9:00 น. รถบัส Dream เที่ยวแรกของ JR ที่ออกจากสถานีโตเกียว 21:30 น. ถึงสถานีโอซาก้า 5:59 น. รถ VIP Liner ที่ออกจาก Busta Shinjuku 21:15 น. ถึงนัมบะ 7:30 น. และรถ WILLER ที่ออกจากชินจูกุ 24:55 น. ถึงอุเมดะ 08:50 น. เวลาถึงต่างกันตามเที่ยวรถ ตรวจสอบเที่ยวรถที่จองไว้จากตารางเดินรถของบริษัทรถบัส ตรวจสอบข้อมูลเมื่อ 9 ธันวาคม 2026",
  },
  {
    q: "ลงรถบัสข้ามคืนที่โอซาก้าตอนเช้าตรู่แล้วทำอะไรได้บ้าง?",
    a: "ฝากกระเป๋า กินอาหารเช้า แล้วเริ่มเที่ยวตอน 9:00 น. Osaka VIP Lounge ที่อุเมดะเปิด 6:30 น. และมีแพ็กเกจเลานจ์ 1 ชั่วโมงพร้อมฝากกระเป๋าราคา ¥1,500 ร้านขายปลาที่เปิดเร็วที่สุดของตลาดคุโรมงเปิด 6:00 น. และร้านส่วนใหญ่เปิดภายใน 10:00 น. หอคอยหลักปราสาทโอซาก้าเปิด 9:00 น. และช่องขายตั๋วรับฝากกระเป๋าใบละ ¥100 ตรวจสอบข้อมูลจากเว็บไซต์ของเลานจ์ ตลาด และปราสาทเมื่อ 9 ธันวาคม 2026",
  },
];

const arrivalCards: KlookSameDayCard[] = [
  withKlookLocale(nightBusArrivalCards[0], LOCALE, {
    label: "Osaka Amazing Pass",
    kind: "พาส · วันแรก",
    ctaLabel: "ดู Osaka Amazing Pass →",
    why: "นั่งรถไฟใต้ดินและรถบัสในเมืองได้ตั้งแต่จุดลงรถ เข้าชมหอคอยหลักปราสาทโอซาก้า (ตั้งแต่ 9:00 น.) และล่องเรือ Tombori ได้ด้วย ใช้พาสเดียวได้ทั้งวันที่เดินทางถึง",
  }),
  withKlookLocale(nightBusArrivalCards[1], LOCALE, {
    label: "ทัวร์อาหารกลุ่มเล็กตลาดคุโรมงและโดทงโบริ",
    kind: "ทัวร์ · ช่วงเช้า",
    ctaLabel: "ดูทัวร์คุโรมงและโดทงโบริ →",
    why: "เริ่ม 10:00 น. เดินไม่ไกลจากจุดลงรถที่นัมบะ กินอาหารเช้าในตลาดแทนการรอเช็กอิน",
  }),
  withKlookLocale(nightBusArrivalCards[2], LOCALE, {
    label: "ทัวร์เดินชมปราสาทโอซาก้าและสวนนิชิโนะมารุแบบกลุ่ม",
    kind: "ทัวร์ · ช่วงเช้า",
    ctaLabel: "ดูทัวร์เดินชมปราสาทโอซาก้า →",
    why: "บริเวณปราสาทเปิดก่อนหอคอยหลักเปิด 9:00 น. ฝากกระเป๋าไว้ที่โรงแรมแล้วใช้เวลาช่วงเช้าของวันแรกไปกับทัวร์เดินชมที่มีไกด์นำ",
  }),
  withKlookLocale(nightBusArrivalCards[3], LOCALE, {
    label: "โรงแรมย่านนัมบะ",
    kind: "โรงแรม · วันที่ถึง",
    ctaLabel: "ดูโรงแรมย่านนัมบะ →",
    why: "VIP Liner และรถบัสราคาประหยัดหลายบริษัทจอดปลายทางที่นัมบะ โรงแรมย่านนี้รับฝากกระเป๋าตั้งแต่เช้า สอบถามเรื่องเช็กอินก่อนเวลาตอนจอง",
  }),
  withKlookLocale(nightBusArrivalCards[4], LOCALE, {
    label: "โรงแรมใกล้ยูนิเวอร์แซล สตูดิโอ เจแปน",
    kind: "โรงแรม · USJ",
    ctaLabel: "ดูโรงแรมใกล้ USJ →",
    why: "ลงรถบัสแล้วไปสวนสนุกได้เลย ฝากกระเป๋าเดินทางไว้ที่โรงแรมในยูนิเวอร์แซลซิตี้ แล้วไปถึงประตูทางเข้าตั้งแต่ช่วงเช้า",
  }),
  withKlookLocale(nightBusArrivalCards[5], LOCALE, {
    label: "บริการส่งกระเป๋าวันเดียวกัน คันโต ⇄ คันไซ",
    kind: "กระเป๋า · 5%",
    ctaLabel: "ดูบริการส่งกระเป๋าวันเดียวกัน →",
    why: "ใช้ได้เมื่อรถบัสรับกระเป๋าในช่องเก็บสัมภาระได้ใบเดียว ฝากกระเป๋าใบใหญ่กับโรงแรมในโตเกียวก่อน 11:00 น. แล้วกระเป๋าจะถึงโรงแรมในโอซาก้าภายใน 21:00 น. วันเดียวกัน",
  }),
  withKlookLocale(nightBusArrivalCards[6], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    kind: "อินเทอร์เน็ตมือถือ",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "แผนที่ไปเคาน์เตอร์รับฝากกระเป๋า โรงแรม และรถไฟขบวนแรกตอน 6 โมงเช้า รวมถึงอีเมลแจ้งการขึ้นรถจากบริษัทรถบัสคืนก่อนเดินทาง ต้องดูบนโทรศัพท์ทั้งหมด",
  }),
];

const sameDayCards: KlookSameDayCard[] = [
  withKlookLocale(nightBusSameDayCards[0], LOCALE, {
    label: "รถบัสข้ามคืน VIP Liner โตเกียว – โอซาก้า / เกียวโต",
    kind: "รถบัสข้ามคืน",
    ctaLabel: "ดูรถบัสข้ามคืน VIP Liner →",
    why: "รถบัสข้ามคืนที่จองเป็นภาษาอังกฤษได้ ราคาเดียว ใส่กระเป๋าเดินทาง 1 ใบในช่องเก็บสัมภาระ และประหยัดค่าโรงแรม 1 คืน",
  }),
  withKlookLocale(nightBusSameDayCards[1], LOCALE, {
    label: "โรงแรมใกล้อุเมดะ (สถานีโอซาก้า)",
    kind: "โรงแรม · วันที่ถึง",
    ctaLabel: "ดูโรงแรมย่านอุเมดะ →",
    why: "รถบัสข้ามคืนถึงสถานีโอซาก้าและอุเมดะราว 6:00 ถึง 9:00 น. โรงแรมแถวนี้รับฝากกระเป๋าไว้จนถึงเวลาเช็กอิน",
  }),
  withKlookLocale(nightBusSameDayCards[2], LOCALE, {
    label: "ตั๋วชินคันเซ็นโตเกียว → โอซาก้า",
    kind: "ชินคันเซ็น",
    ctaLabel: "ดูตั๋วโตเกียว → โอซาก้า →",
    why: "ถ้ารถบัสวันที่คุณเดินทางขายหมดแล้ว รถไฟโนโซมิใช้เวลาประมาณ 2 ชม. 30 นาที และไม่มีกำหนดปิดการจองล่วงหน้า",
  }),
  withKlookLocale(nightBusSameDayCards[3], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    kind: "อินเทอร์เน็ตมือถือ",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "หมายเลขจุดขึ้นรถที่ Busta Shinjuku ตำแหน่งรถบัสแบบเรียลไทม์ และเส้นทางไปโรงแรมตอน 6 โมงเช้า ต้องดูบนโทรศัพท์ทั้งหมด",
  }),
];

const tripPrep = [
  withKlookLocale(nightBusTripPrep[0], LOCALE, {
    label: "ตั๋วรถบัสโตเกียว → โอซาก้า (ทุกบริษัท)",
    ctaLabel: "เทียบรถบัสโตเกียว → โอซาก้า →",
    why: "รถบัสกลางวันและข้ามคืนจากหลายบริษัทในหน้าเดียวตามวันที่คุณเลือก ที่นั่งราคาถูกจะขายหมดก่อนในคืนวันศุกร์และคืนวันหยุด",
  }),
  withKlookLocale(nightBusTripPrep[1], LOCALE, {
    label: "รถบัสข้ามคืนโตเกียวและย่านดิสนีย์ – โอซาก้า",
    ctaLabel: "ดูรถบัสข้ามคืนจากย่านดิสนีย์ →",
    why: "ขึ้นรถที่โตเกียวดิสนีย์รีสอร์ต วันสุดท้ายในโตเกียวจึงเที่ยวสวนสนุกได้ทั้งวันโดยไม่ต้องกลับเข้าเมือง",
    guide: { href: "/th/guides/transport/tokyo-to-osaka-shinkansen", label: "หรือนั่งชินคันเซ็น →" },
  }),
  withKlookLocale(nightBusTripPrep[2], LOCALE, {
    label: "โรงแรมใกล้อุเมดะ (สถานีโอซาก้า)",
    ctaLabel: "ดูโรงแรมย่านอุเมดะ →",
    why: "ที่สำหรับฝากกระเป๋าเดินทางและอาบน้ำหลังถึงตอน 6 โมงเช้า",
    guide: { href: "/guides/attractions/where-to-stay-in-osaka", label: "คู่มือเลือกย่านพักในโอซาก้า (ภาษาอังกฤษ) →" },
  }),
  withKlookLocale(nightBusTripPrep[3], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ตั๋วอิเล็กทรอนิกส์และข้อความแจ้งการขึ้นรถของบริษัทรถบัสส่งมาทางอีเมลหรือแอป จึงต้องมีอินเทอร์เน็ตมือถือก่อนขึ้นรถ",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "รถบัสข้ามคืน โตเกียว โอซาก้า" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThTokyoToOsakaNightBusPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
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
            วิธีเดินทางจากโตเกียวไปโอซาก้าที่ถูกที่สุดคือรถบัสข้ามคืน ราคาแต่ละคืนเท่าไร ควรจองที่นั่งแบบไหน และกระเป๋าเดินทางขึ้นรถได้หรือไม่
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ค่าโดยสารจาก JR Bus และ WILLER", "ข้ามคืน 8–10 ชั่วโมง"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาเดินทาง</p>
                <p className={styles.verdictStatValue}>ประมาณ 8–10 ชั่วโมง</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ที่นั่งถูกสุด เดือนธันวาคม</p>
                <p className={styles.verdictStatValue}>¥3,000–¥8,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ถ้านั่งชินคันเซ็น</p>
                <p className={styles.verdictStatValue}>¥13,870 ประมาณ 2 ชม. 30 นาที</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>รถบัสข้ามคืน โตเกียว โอซาก้า</strong> ใช้เวลาประมาณ 8 ถึง 10 ชั่วโมง ออกเดินทางราว 20:30 ถึง 1:00 น. และถึงโอซาก้าราว 6:00 ถึง 9:00 น.
              ในผลค้นหาของ WILLER TRAVEL ที่นั่งถูกที่สุดของแต่ละคืนในเดือนธันวาคมอยู่ที่ ¥3,000–¥8,900 ส่วน Seishun Eco Dream แบบ 4 ที่นั่งต่อแถวของ JR
              ราคา ¥3,300–¥12,500 ตามวันที่ เทียบกับชินคันเซ็นแบบไม่ระบุที่นั่ง ¥13,870 <strong>รถบัสกลางคืน</strong>จึงประหยัดได้ประมาณ ¥5,000–¥10,900
              และค่าโรงแรม 1 คืน ราคาของบริษัทรถบัส ตรวจสอบข้อมูลเมื่อ {CHECKED}
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.6rem" }}>
              <strong>เวลาถึง:</strong> รถ JR Dream ถึงสถานีโอซาก้า 5:59 น. และรถ VIP Liner ที่ออกจาก Busta Shinjuku 21:15 น. ถึงนัมบะ 7:30 น.
              (ตรวจสอบเที่ยวรถที่จองไว้จากตารางเดินรถของบริษัทรถบัส) สถานที่ที่เปิดให้บริการตั้งแต่เช้าตรู่ ได้แก่ Osaka VIP Lounge ที่อุเมดะ (ตั้งแต่ 6:30 น. มีค่าบริการ มีแพ็กเกจฝากกระเป๋า)
              ร้านขายปลาที่เปิดเร็วที่สุดของตลาดคุโรมง (ตั้งแต่ 6:00 น.) และช่องขายตั๋วปราสาทโอซาก้าที่รับฝากกระเป๋าใบละ ¥100 (ตั้งแต่ 9:00 น.){" "}
              <a href="#osaka-early-morning">เช้าวันแรกทำอะไรดี</a>
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>ควรจองรถบัสข้ามคืนโตเกียว–โอซาก้าบริษัทไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>ถ้าอยากนอนหลับให้เลือกแบบ 3 ที่นั่งต่อแถว ถ้าเน้นราคาให้เลือกแบบ 4 ที่นั่งต่อแถว</strong> บริษัทหลักสองรายคือรถ Dream ของ JR และ WILLER
            EXPRESS ค่าโดยสารเปลี่ยนตามวันที่มากกว่าตามบริษัท และคืนวันศุกร์ วันหยุด และช่วงสิ้นปีแพงที่สุด
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["บริษัท", "ประเภทที่นั่ง", "เวลาเดินทาง", "ค่าโดยสาร (ผู้ใหญ่ เที่ยวเดียว)", "ขึ้น → ลง", "การจอง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>สรุป</td>
                    <td style={cell}><strong>3 ที่นั่งต่อแถวเพื่อการนอน 4 ที่นั่งต่อแถวเพื่อราคา</strong></td>
                    <td style={cell}>ข้ามคืน 8–10 ชม.</td>
                    <td style={cell}>เริ่ม ¥3,000 ที่นั่งถูกสุดคืนละ ¥3,000–¥8,900 ในเดือนธันวาคม</td>
                    <td style={cell}>Busta Shinjuku หรือสถานีโตเกียว → สถานีโอซาก้า / อุเมดะ</td>
                    <td style={cell}>จองวันเสาร์อาทิตย์ล่วงหน้า JR เปิดขาย 1 เดือน 1 วันก่อนเดินทาง</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.company}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.company}</td>
                      <td style={cell}>{r.seat}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.fare}</td>
                      <td style={cell}>{r.stops}</td>
                      <td style={cell}>{r.booking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-04 แหล่งข้อมูล: {ext(JRBUS_FARE_URL, "ค่าโดยสารโตเกียว ⇔ โอซาก้าของ West JR Bus")} (ค่าโดยสารปัจจุบันตามประเภทที่นั่ง),{" "}
            {ext(JRBUS_TT_URL, "ตารางเวลารถบัส Dream ของ JR Bus Kanto (PDF)")} (สถานีโตเกียว 21:30 น. → สถานีโอซาก้า 5:59 น. เปิดขาย 1 เดือน 1 วันก่อนเดินทาง),{" "}
            {ext(WILLER_SEARCH_URL, "ผลค้นหาโตเกียว → โอซาก้าของ WILLER TRAVEL")} (ปฏิทินค่าโดยสารเดือนธันวาคมและเที่ยวรถที่แสดงเมื่อ 4 ธ.ค. ราคาของบริษัทรถบัส)
            ค่าโดยสารเปลี่ยนตามวันที่ เปิดหน้าจองเพื่อดูราคาวันที่คุณเดินทาง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={VIP_LINER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูรถบัสข้ามคืน VIP Liner บน Klook →
            </KlookLink>
            <KlookLink href={BUS_ROUTE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เทียบรถบัสโตเกียว → โอซาก้า →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} id="osaka-early-morning">
          <span className={styles.sectionLabel}>เช้าวันแรก</span>
          <h2 className={styles.sectionTitle}>ลงรถบัสข้ามคืนที่โอซาก้าตอนเช้าตรู่แล้วทำอะไรได้บ้าง?</h2>
          <p className={styles.bodyText}>
            <strong>ฝากกระเป๋าก่อน แล้วกินอาหารเช้าและเดินเล่นจนสถานที่ท่องเที่ยวเปิด 9:00 น.</strong> รถบัสข้ามคืนถึงระหว่าง 5:59 น. (JR ที่สถานีโอซาก้า)
            ถึงประมาณ 7:30 น. (VIP Liner ที่นัมบะ) ก่อนเวลาเช็กอินช่วงบ่ายหลายชั่วโมง ช่วงเช้าจึงใช้ไปกับโรงแรมหรือเลานจ์ที่รับฝากกระเป๋า อาหารเช้าที่ตลาดคุโรมง
            และบริเวณปราสาทโอซาก้าที่เข้าฟรี หรือไปยูนิเวอร์แซล สตูดิโอ เจแปนได้เลย
          </p>
        </section>

        <KlookSameDayCards
          heading="ถ้าถึงโอซาก้าช่วง 6–7 โมงเช้า ควรจองรายการต่อไปนี้ไว้ตั้งแต่วันก่อน"
          cards={arrivalCards}
          adPlacement="arrival-cards"
          locale={LOCALE}
          footnote={
            <>
              แผนสำหรับเช้าวันแรก:{" "}
              <Link href="/guides/attractions/osaka-kuromon-market-tour" style={linkStyle}>ทัวร์อาหารและเวลาเปิดตลาดคุโรมง (ภาษาอังกฤษ)</Link>,{" "}
              <Link href="/guides/attractions/usj-hotels" style={linkStyle}>โรงแรมใกล้ยูนิเวอร์แซล สตูดิโอ เจแปน (ภาษาอังกฤษ)</Link> และ{" "}
              <Link href="/guides/attractions/osaka-4-day-itinerary" style={linkStyle}>แผนการเดินทางโอซาก้า 4 วัน (ภาษาอังกฤษ)</Link>
            </>
          }
        />

        <section className={styles.bodySection}>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่", "เปิดตั้งแต่", "ทำไมควรไปก่อน", "ค่าใช้จ่าย"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>สรุป</td>
                    <td style={cell}><strong>ฝากกระเป๋า 6:30–7:00 น. เที่ยวตั้งแต่ 9:00 น.</strong></td>
                    <td style={cell}>ฝากกระเป๋า กินอาหารเช้า แล้วไปปราสาทหรือ USJ</td>
                    <td style={cell}>จองโรงแรมที่รับฝากกระเป๋าไว้ตั้งแต่วันก่อน</td>
                  </tr>
                  {morningRows.map((r) => (
                    <tr key={r.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.place}</td>
                      <td style={cell}>{r.open}</td>
                      <td style={cell}>{r.why}</td>
                      <td style={cell}>{r.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-09 {ext(VIP3_URL, "ตารางเวลา VIP Liner 3")} (Busta Shinjuku 21:15 น. → นัมบะ 7:30 น.),{" "}
            {ext(VIP_OSAKA_URL, "Osaka VIP Lounge")}, {ext(VIP_NAMBA_URL, "VIP villa Namba")},{" "}
            {ext(KUROMON_INFO_URL, "ศูนย์ข้อมูลตลาดคุโรมง")}, {ext(OSAKA_CASTLE_URL, "คู่มือเข้าชมพิพิธภัณฑ์ปราสาทโอซาก้า")} (เวลาเปิดและการฝากกระเป๋า),{" "}
            {ext(JRBUS_TT_URL, "ตารางเวลารถบัส Dream ของ JR Bus Kanto")} ช่วงปีใหม่เวลาเปิดต่างออกไป และหอคอยหลักปราสาทปิด 28 ธ.ค. – 1 ม.ค.
          </p>
          <p className={styles.bodyText}>
            แผนเที่ยวช่วงที่เหลือของทริป ทั้งนัมบะ อุเมดะ และทริปไปเช้าเย็นกลับ อยู่ใน{" "}
            <Link href="/guides/attractions/osaka-4-day-itinerary" style={linkStyle}>แผนการเดินทางโอซาก้า 4 วัน (ภาษาอังกฤษ)</Link> ถ้านั่งรถบัสมาเพื่อเที่ยวสวนสนุก
            เปรียบเทียบ{" "}
            <Link href="/guides/attractions/usj-hotels" style={linkStyle}>โรงแรมใกล้ยูนิเวอร์แซล สตูดิโอ เจแปน (ภาษาอังกฤษ)</Link> ตามระยะเดินถึงประตูทางเข้า
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>รถบัสข้ามคืนจากโตเกียวไปโอซาก้าราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            <strong>ประมาณ ¥3,000 ถึง ¥15,000 (กึ่งห้องส่วนตัว ¥19,000) ขึ้นอยู่กับคืนที่เดินทางและประเภทที่นั่ง</strong> ในปฏิทินเดือนธันวาคมของ WILLER TRAVEL
            ที่นั่งถูกที่สุดคือ ¥3,000 ในคืนกลางสัปดาห์ และ ¥8,600–¥8,900 ช่วงสิ้นปี รถบัสแบบ 4 ที่นั่งต่อแถวของ WILLER EXPRESS ราคา ¥4,800–¥8,600
            และที่นั่งแบบพรีเมียม 3 ที่นั่งต่อแถวถึง ¥14,900 ค่าโดยสารของ JR ประกาศเป็นช่วงราคา: Seishun Eco Dream แบบ 4 ที่นั่งต่อแถว ¥3,300–¥12,500,
            Grand Dream แบบ 3 ที่นั่งต่อแถว ¥5,000–¥14,500 และที่นั่งกึ่งห้องส่วนตัวของ Dream Relier สูงสุด ¥19,000 วิธีที่ถูกที่สุดจากโตเกียวไปโอซาก้าจึงเป็นการจอง
            ที่นั่ง 4 ที่นั่งต่อแถวคืนกลางสัปดาห์ไว้ล่วงหน้า ตั๋วราคาพิเศษของ JR ¥2,500–¥2,900 มีจำนวนจำกัดและเปลี่ยนแปลงการจองไม่ได้
          </p>
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-04 {ext(WILLER_SEARCH_URL, "WILLER TRAVEL โตเกียว → โอซาก้า")},{" "}
            {ext(JRBUS_FARE_URL, "ตารางค่าโดยสาร West JR Bus")}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>รถบัสหรือรถไฟ</span>
          <h2 className={styles.sectionTitle}>รถบัสข้ามคืนคุ้มกว่าชินคันเซ็นไหม?</h2>
          <p className={styles.bodyText}>
            <strong>ถ้าดูที่ค่าใช้จ่าย คุ้มกว่า ส่วนวันรุ่งขึ้นจะเป็นอย่างไรขึ้นอยู่กับว่าคุณนอนหลับบนที่นั่งได้ดีแค่ไหน</strong> รถบัสถูกกว่าชินคันเซ็นแบบไม่ระบุที่นั่ง ¥13,870
            ประมาณ ¥5,000–¥10,900 และประหยัดค่าโรงแรมอีก 1 คืน แต่ใช้เวลา 8–10 ชั่วโมง และถึงโอซาก้าก่อนร้านค้าเปิด รถไฟโนโซมิใช้เวลาประมาณ 2 ชม. 30 นาที
            และไม่ต้องจองล่วงหน้า ค่าโดยสาร เวลา และกฎของ JR Pass อยู่ใน{" "}
            <Link href="/th/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>ชินคันเซ็น โตเกียว โอซาก้า</Link>
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "รถบัสข้ามคืน", "ชินคันเซ็น (โนโซมิ)"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>สรุป</td>
                    <td style={cell}><strong>ประหยัด ¥5,000–¥10,900 และค่าโรงแรม 1 คืน</strong></td>
                    <td style={cell}>ประหยัดเวลา 5 ชม. 30 นาที ถึง 7 ชม. 30 นาที และได้นอนเต็มคืน</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>ค่าโดยสาร</td>
                    <td style={cell}>ที่นั่งถูกสุด ¥3,000–¥8,900 ต่อคืนในเดือนธันวาคม</td>
                    <td style={cell}>แบบไม่ระบุที่นั่ง ¥13,870 แบบระบุที่นั่ง ¥14,720 (smartEX ¥14,520)</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>เวลา</td>
                    <td style={cell}>ประมาณ 8–10 ชม.</td>
                    <td style={cell}>ประมาณ 2 ชม. 30 นาที (ค่ามัธยฐาน 2 ชม. 27 นาที)</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>กระเป๋า</td>
                    <td style={cell}>กระเป๋าขนาดกลาง 1 ใบในช่องเก็บสัมภาระ (กฎต่างกันตามบริษัท)</td>
                    <td style={cell}>กระเป๋าขนาดรวมเกิน 160 ซม. ต้องจองที่นั่งสำหรับสัมภาระขนาดใหญ่</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>การจอง</td>
                    <td style={cell}>ต้องจอง ที่นั่งราคาถูกขายหมดในวันเสาร์อาทิตย์</td>
                    <td style={cell}>ตู้โดยสารแบบไม่ระบุที่นั่งไม่ต้องจอง</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-04 {ext(SMARTEX_URL, "ราคาแบบไม่ระบุที่นั่งของ smartEX")} (โตเกียว–ชินโอซาก้า ¥13,870) ค่าโดยสารแบบระบุที่นั่ง เวลาเดินทาง
            และกฎสัมภาระตรวจสอบเมื่อ 30 พ.ย. 2026 สำหรับคู่มือชินคันเซ็นของเรา ค่าโดยสารรถบัสจาก {ext(WILLER_SEARCH_URL, "WILLER TRAVEL")}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ตั๋วชินคันเซ็นโตเกียว → โอซาก้า →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="จองไปพร้อมกับทริปไปโอซาก้า" cards={sameDayCards} locale={LOCALE} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>จุดขึ้นรถ</span>
          <h2 className={styles.sectionTitle}>รถบัสข้ามคืนโตเกียว–โอซาก้าออกจากที่ไหน?</h2>
          <p className={styles.bodyText}>
            <strong>ส่วนใหญ่ออกจาก Busta Shinjuku และสถานีโตเกียว</strong> รถ Dream ของ JR ออกจากทางออกยาเอสุใต้ของสถานีโตเกียว และจากสถานีขนส่งบัสตะชินจูกุ
            (Busta Shinjuku) สถานีขนส่งรถบัสทางด่วนที่ทางออกใหม่ฝั่งใต้ของสถานีชินจูกุ WILLER EXPRESS รับผู้โดยสารที่สถานีชินจูกุ อิเคะบุคุโระ
            และจุดขึ้นรถโตเกียวดิสนีย์แลนด์และดิสนีย์ซี รถบัสราคาประหยัดบางบริษัทใช้ Bus Terminal Tokyo Yaesu ที่โอซาก้า รถ JR จอดที่สถานีขนส่งรถบัสทางไกล JR ที่สถานีโอซาก้า WILLER จอดที่สถานีขนส่งของบริษัทในย่านอุเมดะ และรถบัสของบริษัทอื่นจอดที่นัมบะ วิธีเดินทางจากจุดลงรถไปโรงแรมอยู่ใน{" "}
            <Link href="/guides/transport/osaka-transportation" style={linkStyle}>คู่มือการเดินทางในโอซาก้า (ภาษาอังกฤษ)</Link> ถ้าจะไปเกียวโต
            รถหลายเที่ยวจอดที่สถานีเกียวโตก่อน ดู{" "}
            <Link href="/th/guides/transport/tokyo-to-kyoto" style={linkStyle}>โตเกียวไปเกียวโต</Link>
          </p>
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-04 {ext(JRBUS_TT_URL, "ตารางเวลารถบัส Dream ของ JR Bus Kanto")},{" "}
            {ext(WILLER_SEARCH_URL, "WILLER TRAVEL โตเกียว → โอซาก้า")} (จุดขึ้นและจุดลงรถของแต่ละเที่ยว)
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DISNEY_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              รถบัสข้ามคืนจากย่านดิสนีย์ →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>กระเป๋า</span>
          <h2 className={styles.sectionTitle}>นำกระเป๋าเดินทางขึ้นรถบัสข้ามคืนได้ไหม?</h2>
          <p className={styles.bodyText}>
            <strong>โดยทั่วไปได้ 1 ใบขนาดกลาง ตรวจสอบกฎของบริษัทก่อนจอง</strong> ช่องเก็บสัมภาระใช้ร่วมกันและแต่ละบริษัทจำกัดต่างกัน
            กระเป๋าที่มีขนาดเกินกำหนดอาจไม่ได้รับอนุญาตให้นำขึ้นรถ
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["บริษัท", "ช่องเก็บสัมภาระ", "ขนาดสูงสุด", "นำขึ้นรถ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>สรุป</td>
                    <td style={cell}><strong>คนละ 1 ใบ</strong></td>
                    <td style={cell}>ขนาดรวมไม่เกิน 150 ซม. (ยาว + กว้าง + สูง)</td>
                    <td style={cell}>กระเป๋าใบเล็กเท่านั้น</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>JR Bus (Dream)</td>
                    <td style={cell}>1 ชิ้น</td>
                    <td style={cell}>ขนาดรวมไม่เกิน 1.5 ม. ไม่รับกระเป๋าเดินทางใบใหญ่</td>
                    <td style={cell}>ขนาดรวมไม่เกิน 1 ม.</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>WILLER EXPRESS</td>
                    <td style={cell}>สูงสุด 2 ชิ้น รถบัสสองชั้นไม่มีช่องเก็บสัมภาระ</td>
                    <td style={cell}>ชิ้นละ 155 ซม.</td>
                    <td style={cell}>รวมไม่ถึง 10 กก.</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>ผู้ให้บริการรายอื่นที่เปิดให้จองผ่าน WILLER</td>
                    <td style={cell}>1 ชิ้น</td>
                    <td style={cell}>JAM JAM EXPRESS: 120 ซม. และ 10 กก.</td>
                    <td style={cell}>ตามบริษัท</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-04 {ext(JRBUS_BAG_URL, "ข้อควรทราบสำหรับผู้โดยสารของ West JR Bus")},{" "}
            {ext(WILLER_BAG_URL, "กฎสัมภาระของ WILLER EXPRESS")} หน้าจอง VIP Liner บน Klook ระบุว่าฝากกระเป๋าเดินทางได้ 1 ใบ น้ำหนักไม่เกิน 30 กก.
          </p>
          <p className={styles.bodyText}>
            กระเป๋าใบใหญ่ส่งล่วงหน้าด้วย TA-Q-BIN ของ Yamato จะสะดวกกว่า ราคาและเวลาปิดรับฝากอยู่ใน{" "}
            <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>คู่มือส่งกระเป๋าในญี่ปุ่น (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <KlookTripPrep
          label="จองก่อนเดินทาง"
          heading="ควรจองอะไรบ้างสำหรับรถบัสข้ามคืนไปโอซาก้า?"
          intro="ที่นั่งรถบัสขายหมดก่อนในคืนวันศุกร์ คืนวันหยุด และช่วงสิ้นปี รองลงมาคือที่พักสำหรับฝากกระเป๋าตอนเช้าและอินเทอร์เน็ตมือถือ ราคาบน Klook เปลี่ยนตามวันที่ เปิดหน้าจองเพื่อดูราคาวันที่คุณเดินทาง"
          items={tripPrep}
        />

        <HotelStayBlock city="osaka" areas={["umeda", "namba"]} />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/th/guides/transport/tokyo-to-osaka-shinkansen", title: "ชินคันเซ็น โตเกียว โอซาก้า 2026: ราคา" },
            { href: "/th/guides/transport/tokyo-to-kyoto", title: "ชินคันเซ็น โตเกียว เกียวโต 2026: ราคา" },
            { href: "/guides/transport/osaka-transportation", title: "การเดินทางในโอซาก้า 2026: รถไฟใต้ดิน รถไฟ และบัตร IC (ภาษาอังกฤษ)" },
            { href: "/guides/transport/japan-luggage-delivery", title: "บริการส่งกระเป๋าในญี่ปุ่น 2026: ราคา TA-Q-BIN และเวลาปิดรับ (ภาษาอังกฤษ)" },
            { href: "/guides/transport/shinkansen-guide", title: "คู่มือชินคันเซ็น 2026: ตั๋ว พาส และเคล็ดลับสำหรับมือใหม่ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "พักย่านไหนในโอซาก้า 2026: นัมบะ อุเมดะ ชินโอซาก้า (ภาษาอังกฤษ)" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>โตเกียวไปโอซาก้าแบบข้ามคืน</h2>
            <p className={styles.ctaBannerDesc}>
              ที่นั่งราคาถูกขายหมดก่อนในวันเสาร์อาทิตย์ จองรถบัสก่อน แล้วจองโรงแรมใกล้จุดลงรถ
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={VIP_LINER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูรถบัสข้ามคืนบน Klook →
              </KlookLink>
              <KlookLink href={BUS_ROUTE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                รถบัสโตเกียว → โอซาก้าทั้งหมด →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
