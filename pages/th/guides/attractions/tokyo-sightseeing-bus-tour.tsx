// Mirrors the English page (pages/guides/attractions/tokyo-sightseeing-bus-tour.tsx) as of
// 2026-12-22 (task jtk-20261223-TR01): same sections, tables, FAQ and Klook / GetYourGuide blocks in
// the same order, every figure unchanged (SKY HOP BUS ¥4,800 / ¥7,000, 3 routes and 19 stops from the
// operator's 1 June 2026 brochure timetable; Hato Bus English courses ¥6,300–¥15,000 and the open-top
// drive ¥2,200–¥2,400, read 14 Dec 2026). Title terms: รถบัสนำเที่ยวโตเกียว and ทัวร์รถบัสโตเกียว,
// with Hato Bus kept in English (checked 22 Dec 2026). The open-top double-decker is
// รถบัสสองชั้นแบบเปิดหลังคา; a bus run is เที่ยว and a stop is จุดจอด.
// No Klook ad id of its own: the spare list in data/klook-adids.json was empty on 22 Dec 2026.
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  TRAIL_BASE,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import { GygCompareButton } from "../../../../components/GygCompare";
import type { GygListing } from "../../../../lib/gyg-links";
import {
  hatoBusAfternoonTour,
  hatoBusMorningTour,
  klookEsim,
  skyhopBusDayTicket,
  skyhopHopOnHopOffBus,
  tokyoBusTourTripPrep,
  tokyoOpenTopBusSightseeing,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tokyo-sightseeing-bus-tour";
const TITLE = "รถบัสนำเที่ยวโตเกียว 2026: ราคา Hato Bus และ SKY HOP BUS";
const H1 = "รถบัสนำเที่ยวโตเกียว 2026: ทัวร์รถบัสโตเกียว Hato Bus เทียบกับรถบัสสองชั้นแบบเปิดหลังคา SKY HOP BUS";
const DESC =
  "รถบัสนำเที่ยวโตเกียว: SKY HOP BUS 1 วัน ¥4,800 ส่วนทัวร์รถบัสโตเกียว Hato Bus ¥6,300–¥15,000";
const GYG_SLUG = "th-tokyo-sightseeing-bus-tour";

const CHECKED = dateLabel("2026-12-14", LOCALE);
const HATO_EN_URL = "https://www.hatobus.com/v01/en/course";
const HATO_AE301_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE301";
const HATO_AE302_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE302";
const HATO_AE305_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE305";
const HATO_AE308_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE308";
const HATO_AE301_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE301";
const HATO_AE308_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE308";
const HATO_OPENTOP_URL = "https://www.hatobus.co.jp/feature/opentopbus";
const SKYHOP_URL = "https://skyhopbus.com/";
const SKYHOP_FAQ_URL = "https://skyhopbus.com/faq/";
const SKYHOP_BUSES_URL = "https://skyhopbus.com/bus_introduction";
const SKYHOP_BROCHURE_URL = "https://skyhopbus.com/other_services/p/digital%20brochure";
const SKYHOP_NEWS_URL = "https://skyhopbus.com/news";
const METRO_URL = "https://www.tokyometro.jp/en/ticket/travel/index.html";

const gygTokyoHopOnHopOff: GygListing = {
  title: "รถบัส hop-on hop-off และทัวร์รถบัสโตเกียว",
  what: "หมวดรถบัส hop-on hop-off โตเกียวของ GetYourGuide มีทั้งตั๋ว SKY HOP BUS และรถบัสเปิดหลังคาแบบวนรอบในรายการเดียว",
  url: "https://www.getyourguide.com/tokyo-l193/hop-on-hop-off-tours-tc9/",
};

const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const skyhopDay = withKlookLocale(skyhopBusDayTicket, LOCALE, {
  title: "ตั๋ว SKY HOP BUS 1 วัน / 2 วัน (Klook)",
  desc: "ตั๋วรถบัสเปิดหลังคาแบบ hop-on hop-off ใช้ได้ทั้ง 3 เส้นทางของ SKY HOP BUS ได้แก่ สายสีแดง (อาซากุสะ สกายทรี) สายสีน้ำเงิน (โตเกียวทาวเวอร์ โอไดบะ กินซ่า) และสายสีเขียว (ชินจูกุ ชิบูย่า) แลกตั๋วได้ที่จุดขายตั๋วในอาคารมารุโนะอุจิมิตสึบิชิหรือบนรถ",
});
const skyhopOther = withKlookLocale(skyhopHopOnHopOffBus, LOCALE, {
  title: "รถบัส hop-on hop-off โตเกียว (SKY HOP BUS)",
  desc: "ตั๋วรถบัสเปิดหลังคาแบบ hop-on hop-off สำหรับเส้นทางอาซากุสะ โอไดบะ และรปปงงิ–ชิบูย่า",
});
const hatoMorning = withKlookLocale(hatoBusMorningTour, LOCALE, {
  title: "ทัวร์ครึ่งวัน Hato Bus ไกด์ภาษาอังกฤษ (รอบเช้า)",
  desc: "ทัวร์ครึ่งวันภาษาอังกฤษของ Hato Bus รอบเช้า เลือกขึ้นรถได้ที่สถานีโตเกียวหรือสถานีชินจูกุ",
});
const hatoAfternoon = withKlookLocale(hatoBusAfternoonTour, LOCALE, {
  title: "ทัวร์ครึ่งวัน Hato Bus ไกด์ภาษาอังกฤษ (รอบบ่าย)",
  desc: "ทัวร์รอบบ่ายของ Hato Bus จากสถานีโตเกียว มีไกด์ภาษาอังกฤษพาชมพระราชวังอิมพีเรียล โตเกียวทาวเวอร์ และวัดเซ็นโซจิในอาซากุสะ กลับถึงประมาณ 18:00",
});
const dayBusTour = withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
  title: "ทัวร์รถบัสเที่ยวโตเกียว 1 วัน",
  desc: "ทัวร์รถบัสพร้อมไกด์ ชมสวนพระราชวังอิมพีเรียล อาซากุสะ และโตเกียวสกายทรี มีเสียงบรรยายหลายภาษา",
});
const openTopLoop = withKlookLocale(tokyoOpenTopBusSightseeing, LOCALE, {
  title: "รถบัสเปิดหลังคาชมเมืองโตเกียว (70 นาที)",
  desc: "รถบัสเปิดหลังคาวนรอบ 70 นาที ผ่านสถานีโตเกียว มารุโนะอุจิ อากาซากะ สวนด้านนอกศาลเจ้าเมจิ รปปงงิ โตเกียวทาวเวอร์ และกินซ่า มีเสียงบรรยายบันทึกไว้ 6 ภาษา",
});
const subway = withKlookLocale(tokyoSubwayTicket, LOCALE);
const esim = withKlookLocale(klookEsim, LOCALE);

const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "โรงแรมรอบสถานีโตเกียว / มารุโนะอุจิ",
    ctaLabel: "ดูราคาโรงแรมบน Klook →",
    why: "ทัวร์ภาษาอังกฤษของ Hato Bus และ SKY HOP BUS ออกจากฝั่งมารุโนะอุจิของสถานีโตเกียวทั้งคู่ พักแถวนี้แล้วเดินไปเช็กอินรอบ 08:20 ได้ในระยะสั้น ๆ",
  },
  {
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชม.)",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    why: "ทัวร์รถบัสใช้เวลาครึ่งวัน ส่วนพาสรถไฟใต้ดินใช้กับวันอื่น ๆ และช่วงเย็นหลังรถบัสส่งกลับได้",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "หลังออกจากโรงแรม คุณต้องเปิดจุดนัดพบ ตารางเวลา SKY HOP BUS และเสียงบรรยายผ่าน QR code บนมือถือทั้งหมด",
  },
];
const tripPrepItems: KlookTripPrepItem[] = tokyoBusTourTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_TH[i] ?? {}),
);

/** ตาราง 1 — ตัวเลือกรถบัสทั้งหมด แถวแรกคือข้อสรุป */
const busRows = [
  {
    name: "สรุป: อยากลงตรงไหนก็ได้ → ตั๋ว 1 วันของ SKY HOP BUS / อยากมีไกด์ภาษาอังกฤษอธิบายสด → Hato Bus TOKYO MORNING หรือ AFTERNOON",
    price: "¥4,800 / ¥6,300",
    time: "ทั้งวันที่ขึ้นรถ / ประมาณ 4 ชม.",
    route: "3 เส้นทาง 19 จุดจอด / เส้นทางตายตัว: พระราชวังอิมพีเรียล โตเกียวทาวเวอร์ อาซากุสะ",
    lang: "เสียงบรรยาย 7 ภาษา / ไกด์ภาษาอังกฤษตัวจริง",
    book: "ไม่ต้องจอง / ควรจองล่วงหน้า",
    verdict: true,
  },
  {
    name: "ตั๋ว SKY HOP BUS 1 วัน (hop-on hop-off)",
    price: "¥4,800 (เด็ก ¥2,400)",
    time: "ใช้ได้เฉพาะวันที่ขึ้นรถ ไม่ใช่ 24 ชม.",
    route: "สายสีแดง สีน้ำเงิน สีเขียว รวม 19 จุดจอด เปลี่ยนสายได้อิสระ",
    lang: "เสียงบรรยาย: อังกฤษ สเปน ฝรั่งเศส เยอรมัน จีน เกาหลี ญี่ปุ่น",
    book: "ไม่ต้อง: ซื้อได้ที่จุดขายตั๋วมารุโนะอุจิหรือบนรถ แนะนำให้ซื้อออนไลน์",
  },
  {
    name: "ตั๋ว SKY HOP BUS 2 วัน",
    price: "¥7,000 (เด็ก ¥3,500)",
    time: "2 วันติดกัน ไม่ใช่ 48 ชม.",
    route: "3 เส้นทางเดียวกัน",
    lang: "เสียงบรรยายเดียวกัน",
    book: "ไม่ต้อง ตั๋วออนไลน์ใช้ได้ภายใน 3 เดือนหลังซื้อ",
  },
  {
    name: "Hato Bus TOKYO MORNING (AE301)",
    price: "¥6,300 (เด็ก ¥4,300)",
    time: "ออกจากชินจูกุ 08:20 หรือสถานีโตเกียว 09:00 กลับถึงประมาณ 13:00",
    route: "ลานหน้าพระราชวังอิมพีเรียล จุดชมวิวหลัก (Main Deck) โตเกียวทาวเวอร์ วัดเซ็นโซจิและถนนนากามิเสะ",
    lang: "ไกด์ภาษาอังกฤษตัวจริง",
    book: "ควรจองล่วงหน้า รับ walk-in เฉพาะเมื่อยังมีที่นั่งว่าง ไม่มีรอบวันอังคารและวันศุกร์ 1–29 ธันวาคม",
  },
  {
    name: "Hato Bus TOKYO AFTERNOON (AE302)",
    price: "¥6,300 (เด็ก ¥4,300)",
    time: "ออกจากสถานีโตเกียว 14:00 กลับถึงประมาณ 18:00",
    route: "3 จุดเดียวกัน",
    lang: "ไกด์ภาษาอังกฤษตัวจริง",
    book: "ควรจองล่วงหน้า ไม่มีรอบวันอังคารและวันศุกร์ 1–29 ธันวาคม",
  },
  {
    name: "Hato Bus PANORAMIC TOKYO (AE308) เต็มวัน รวมอาหารกลางวัน",
    price: "¥13,000 (เด็ก ¥7,500)",
    time: "ออกจากสถานีโตเกียว 08:20 กลับถึงประมาณ 18:00",
    route: "ศาลเจ้าเมจิ ลานหน้าพระราชวังอิมพีเรียล โอไดบะ อาซากุสะ Tembo Deck ของสกายทรี",
    lang: "ไกด์ภาษาอังกฤษตัวจริง",
    book: "ควรจองล่วงหน้า มีรอบถึง 28 ธันวาคม 2026 ยกเว้นวันที่ประกาศงดทัวร์",
  },
  {
    name: "Hato Bus DYNAMIC TOKYO (AE305) เต็มวัน รวมอาหารกลางวันและล่องเรือในอ่าวโตเกียว",
    price: "¥15,000 (เด็ก ¥11,000)",
    time: "ออกจากชินจูกุ 08:00 หรือสถานีโตเกียว 08:40 กลับถึงประมาณ 17:20",
    route: "ลานหน้าพระราชวังอิมพีเรียล อาซากุสะ มัทฉะ โอไดบะ ล่องเรือในอ่าวโตเกียว โตเกียวทาวเวอร์",
    lang: "ไกด์ภาษาอังกฤษตัวจริง",
    book: "ควรจองล่วงหน้า มีรอบวันจันทร์ พุธ ศุกร์ ถึง 16 ธันวาคม 2026 แล้วกลับมาตั้งแต่มีนาคม 2027",
  },
  {
    name: "Hato Bus TOKYO Panorama Drive (รถบัสเปิดหลังคา ไม่แวะลงรถ)",
    price: "¥2,200–¥2,400",
    time: "ประมาณ 1 ชม. ทุก 30 นาที 09:00–16:30",
    route: "วนรอบจากสถานีโตเกียว นั่งบนรถตลอด",
    lang: "ระบบบรรยายหลายภาษาบนรถ",
    book: "ควรจองล่วงหน้า วิ่งถึง 14 มีนาคม 2027",
  },
  {
    name: "ทัวร์รถบัสอื่นบน Klook: ทัวร์รถบัสโตเกียว 1 วัน (สวนพระราชวังอิมพีเรียล อาซากุสะ สกายทรี)",
    price: "ดูในหน้าสินค้า",
    time: "เต็มวัน",
    route: "เส้นทางตายตัวตามหน้าสินค้า",
    lang: "ไกด์ภาษาอังกฤษ",
    book: "ต้องจอง ระบุวันที่",
  },
  {
    name: "ทัวร์รถบัสอื่นบน Klook: รถบัสเปิดหลังคาวนรอบ 70 นาที",
    price: "ดูในหน้าสินค้า",
    time: "70 นาที ไม่แวะลงรถ",
    route: "สถานีโตเกียว อากาซากะ รปปงงิ โตเกียวทาวเวอร์ กินซ่า",
    lang: "เสียงบรรยายบันทึกไว้หลายภาษา",
    book: "ต้องจอง ระบุวันที่",
  },
];

/** ตาราง 2 — เส้นทาง SKY HOP BUS (ตารางเวลาของผู้ให้บริการ ฉบับ 1 มิถุนายน 2026) */
const routeRows = [
  {
    route: "สายสีแดง — อาซากุสะ และโตเกียวสกายทรี (R1–R10)",
    stops:
      "โคเด็มมะโจ เรียวโงกุ (พิพิธภัณฑ์เอโดะ-โตเกียว) สถานีโตเกียวสกายทรี อาซากุสะ ฮานากาวาโดะ อาซากุสะ ทาวารามาจิ สถานีอุเอโนะ อุเอโนะ มัตสึซากายะ อากิฮาบาระ (สุเอฮิโรโจ) ชินนิฮงบาชิ",
    loop: "1 ชม. 30 นาที",
    deps: "วันละ 12 เที่ยว: เที่ยวแรก 09:15 เที่ยวสุดท้าย 16:30",
    gap: "25–65 นาที",
    last: "กลับถึง 18:00 เที่ยวสุดท้ายที่อาซากุสะ ฮานากาวาโดะ 17:08 สกายทรี 17:00",
  },
  {
    route: "สายสีน้ำเงิน — โตเกียวทาวเวอร์ โอไดบะ สึกิจิ และกินซ่า (B1–B6)",
    stops:
      "โตเกียวทาวเวอร์ โรงแรมโตเกียวพรินซ์ (วัดโซโจจิ) ฟูจิทีวี (โอไดบะ เที่ยวแรกและเที่ยวสุดท้ายไม่จอด) สถานีโตเกียวเทเลพอร์ต สึกิจิ / กินซ่า",
    loop: "1 ชม. 16 นาที–1 ชม. 22 นาที",
    deps: "วันละ 8 เที่ยว: เที่ยวแรก 09:15 เที่ยวสุดท้าย 18:10",
    gap: "35–95 นาที",
    last: "กลับถึง 19:26 (เที่ยวที่วิ่งหลังมืด) เที่ยวสุดท้ายที่โตเกียวทาวเวอร์ 18:30",
  },
  {
    route: "สายสีเขียว — ชินจูกุ และชิบูย่า (G1–G6)",
    stops:
      "สถานีชินจูกุเกียวเอ็นมาเอะ สถานีชินจูกุ ทางออกใต้ อาคารชินจูกุมิตซุย (นิชิชินจูกุ) ศาลาว่าการเขตชิบูย่า (ไปฮาราจูกุ) โตเกียวทาวเวอร์ (4 จาก 7 เที่ยว)",
    loop: "1 ชม. 30 นาที–1 ชม. 48 นาที ถ้าผ่านโตเกียวทาวเวอร์ 1 ชม. 52 นาที–1 ชม. 58 นาที",
    deps: "วันละ 7 เที่ยว: เที่ยวแรก 09:15 เที่ยวสุดท้าย 16:45",
    gap: "30 นาที–2 ชม. 10 นาที (ไม่มีเที่ยวออกระหว่าง 09:45–11:55)",
    last: "กลับถึง 18:33 เที่ยวสุดท้ายที่สถานีชินจูกุ ทางออกใต้ 17:22 ชิบูย่า 17:50",
  },
];

/** ตาราง 3 — ตั๋ว 1 วันและ 2 วัน ตกรอบละเท่าไร */
const ticketRows = [
  {
    ticket: "สรุป: นั่งตั้งแต่ 2 รอบขึ้นไปในวันเดียว หรือจะนั่งในวันที่สองด้วย",
    price: "¥4,800 / ¥7,000",
    valid: "วันที่ขึ้นรถ / 2 วันติดกัน",
    perLoop: "2 รอบ = รอบละ ¥2,400 / 3 รอบ = รอบละ ¥1,600",
    pays: "ตั๋ว 2 วันถูกกว่าตั๋ว 1 วันสองใบ ¥2,600",
    verdict: true,
  },
  {
    ticket: "ตั๋ว SKY HOP BUS 1 วัน",
    price: "¥4,800 (เด็ก ¥2,400)",
    valid: "เฉพาะวันที่ขึ้นรถ ไม่ใช่ 24 ชม. รถเที่ยวสุดท้ายกลับถึงมารุโนะอุจิ 19:26",
    perLoop: "1 รอบ ¥4,800 · 2 รอบ ¥2,400 · 3 รอบ ¥1,600",
    pays: "ที่ 2 รอบ ตกรอบละ ¥2,400 เท่ากับราคาสูงสุดของรถบัสเปิดหลังคาแบบไม่แวะลงรถของ Hato Bus (¥2,200–¥2,400) แต่ลงรถระหว่างทางได้",
  },
  {
    ticket: "ตั๋ว SKY HOP BUS 2 วัน",
    price: "¥7,000 (เด็ก ¥3,500)",
    valid: "2 วันติดกันนับจากวันที่ขึ้นรถครั้งแรก ไม่ใช่ 48 ชม.",
    perLoop: "วันละ ¥3,500 / 4 รอบใน 2 วัน = รอบละ ¥1,750",
    pays: "แพงกว่าตั๋ว 1 วัน ¥2,200 ส่วนตั๋ว 1 วันสองใบรวม ¥9,600",
  },
  {
    ticket: "เกณฑ์เทียบ: Hato Bus TOKYO Panorama Drive (A1301 รถบัสเปิดหลังคา)",
    price: "¥2,200–¥2,400 (เด็ก ¥1,100–¥1,200)",
    valid: "นั่งรถ 1 ชม. จากสถานีโตเกียว 1 รอบ ไม่ลงรถ",
    perLoop: "รอบเดียว ¥2,200–¥2,400",
    pays: "ถูกกว่าถ้าอยากนั่งผ่านโตเกียวทาวเวอร์ สะพานเรนโบว์ และกินซ่าแค่รอบเดียว",
  },
];

/** ตาราง 4 — ทัวร์ภาษาอังกฤษครึ่งวันและเต็มวันของ Hato Bus พร้อมวันให้บริการเดือนธันวาคม–กุมภาพันธ์ */
const hatoRows = [
  {
    course: "สรุป: เช้าวันแรกในโตเกียว → TOKYO MORNING / เต็มวันพร้อมอาหารกลางวัน → PANORAMIC TOKYO",
    length: "ประมาณ 4 ชม. / ประมาณ 9 ชม. 40 นาที",
    price: "¥6,300 / ¥13,000",
    times: "สถานีโตเกียว 09:00 → ประมาณ 13:00 / 08:20 → ประมาณ 18:00",
    winter: "ดูวันงดทัวร์ในปฏิทินของแต่ละคอร์ส",
    verdict: true,
  },
  {
    course: "TOKYO MORNING (AE301) ครึ่งวัน",
    length: "ประมาณ 4 ชม. (ถ้าออกจากชินจูกุ 4 ชม. 40 นาที)",
    price: "¥6,300 (เด็ก ¥4,300)",
    times: "ชินจูกุ 08:20 หรือสถานีโตเกียว 09:00 → สถานีโตเกียวประมาณ 13:00",
    winter:
      "ถึง 30 ธันวาคม ยกเว้นวันอังคารและวันศุกร์ 1–29 ธันวาคม ปี 2027 เริ่ม 3 มกราคม งดทัวร์วันที่ 4, 7, 11, 14, 19, 22, 26, 28, 31 มกราคม และวันจันทร์/พฤหัสบดี 1–25 กุมภาพันธ์",
  },
  {
    course: "TOKYO AFTERNOON (AE302) ครึ่งวัน",
    length: "ประมาณ 4 ชม.",
    price: "¥6,300 (เด็ก ¥4,300)",
    times: "สถานีโตเกียว 14:00 → ประมาณ 18:00",
    winter: "วันให้บริการเหมือน TOKYO MORNING",
  },
  {
    course: "PANORAMIC TOKYO (AE308) เต็มวัน รวมอาหารกลางวัน",
    length: "ประมาณ 9 ชม. 40 นาที",
    price: "¥13,000 (เด็ก ¥7,500)",
    times: "สถานีโตเกียว 08:20 หรือชินจูกุ 08:50 → สถานีโตเกียวประมาณ 18:00",
    winter: "ถึง 28 ธันวาคม ปี 2027 เริ่ม 5 มกราคม งดทัวร์ 12 และ 31 มกราคม",
  },
  {
    course: "DYNAMIC TOKYO (AE305) เต็มวัน รวมอาหารกลางวันและล่องเรือในอ่าวโตเกียว",
    length: "ประมาณ 8 ชม. 40 นาที",
    price: "¥15,000 (เด็ก ¥11,000)",
    times: "ชินจูกุ 08:00 หรือสถานีโตเกียว 08:40 → ประมาณ 17:20",
    winter: "วันจันทร์ พุธ ศุกร์ ถึง 16 ธันวาคม รอบถัดไปเริ่ม 2 มีนาคม",
  },
  {
    course: "TOKYO Panorama Drive (A1301) รถบัสเปิดหลังคา ไม่แวะลงรถ",
    length: "ประมาณ 1 ชม.",
    price: "¥2,200–¥2,400",
    times: "ออกจากสถานีโตเกียวทุก 30 นาที 09:00–16:30 (ไม่มีรอบ 13:00)",
    winter: "ทุกวันถึง 14 มีนาคม 2027 (ยกเว้น 7 มีนาคม) บางวันและบางรอบงดเดินรถ จะแสดงตอนจอง",
  },
];

/** ตาราง 5 — รถบัส รถไฟใต้ดิน หรือไกด์ */
const compareRows = [
  {
    way: "ทัวร์รถบัสพร้อมไกด์ (Hato Bus ภาษาอังกฤษครึ่งวัน)",
    cost: "¥6,300 ต่อครึ่งวัน",
    freedom: "ต่ำ: เส้นทางและเวลาตายตัว",
    best: "วันแรกในโตเกียว คนที่ยังปรับเวลาไม่ได้ ผู้สูงอายุ หรือคนที่อยากฟังคำอธิบายภาษาอังกฤษ",
  },
  {
    way: "Hop-on hop-off (SKY HOP BUS)",
    cost: "¥4,800 ต่อวัน",
    freedom: "ปานกลาง: 3 เส้นทางวนรอบ ลงตรงไหนก็ได้",
    best: "อยากเที่ยวหลายย่านโดยไม่ต้องวางแผนเปลี่ยนรถ เหมาะกับวันที่ฝนไม่ตก",
  },
  {
    way: "Tokyo Subway Ticket",
    cost: "¥1,000 / ¥1,500 / ¥2,000 สำหรับ 24 / 48 / 72 ชม.",
    freedom: "สูง: ใช้กับรถไฟใต้ดิน Tokyo Metro และ Toei ได้ทุกสาย (ไม่รวม JR) เที่ยวตามจังหวะของตัวเอง",
    best: "วันที่สองเป็นต้นไป หรือคนที่อ่านแผนที่รถไฟใต้ดินได้สบาย",
  },
  {
    way: "ไกด์ส่วนตัว",
    cost: "แต่ละไกด์กำหนดเอง คิดต่อกลุ่ม",
    freedom: "สูงที่สุด: เส้นทางและจังหวะของคุณเอง",
    best: "ครอบครัวหรือกลุ่มที่หารค่าใช้จ่ายได้และอยากได้แผนการเดินทางเฉพาะตัว",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ตั๋ว SKY HOP BUS 1 วันใช้ได้ 24 ชั่วโมงไหม?",
    a: "ไม่ได้ SKY HOP BUS ระบุว่าตั๋ว 1 วันราคา ¥4,800 ใช้ได้เฉพาะวันที่ขึ้นรถ ไม่ใช่ 24 ชั่วโมง และตั๋ว 2 วันราคา ¥7,000 ใช้ได้ 2 วันติดกันนับจากวันที่ขึ้นรถครั้งแรก ไม่ใช่ 48 ชั่วโมง ควรเริ่มนั่งตั้งแต่ช่วงเช้าเพื่อใช้ตั๋วให้คุ้มค่า",
  },
  {
    q: "ต้องจองทัวร์รถบัสโตเกียวล่วงหน้าไหม?",
    a: "SKY HOP BUS ไม่ต้องจอง มีขายตั๋วที่จุดขายตั๋วมารุโนะอุจิและบนรถ แต่ผู้ให้บริการแนะนำให้ซื้อออนไลน์ และตั๋วออนไลน์ใช้ได้ภายใน 3 เดือน ส่วน Hato Bus ในทางปฏิบัติควรจอง เพราะรับ walk-in เฉพาะเมื่อยังมีที่นั่งว่าง และในเดือนธันวาคม 2026 ทัวร์ครึ่งวันภาษาอังกฤษไม่มีรอบวันอังคารและวันศุกร์",
  },
  {
    q: "รถบัส hop-on hop-off โตเกียวแต่ละเส้นทางใช้เวลานานเท่าไร?",
    a: "ตามตารางเวลาของ SKY HOP BUS ฉบับ 1 มิถุนายน 2026 วนหนึ่งรอบจากมารุโนะอุจิ สายสีแดง (อาซากุสะ สกายทรี) ใช้ 1 ชม. 30 นาที สายสีน้ำเงิน (โตเกียวทาวเวอร์ โอไดบะ กินซ่า) 1 ชม. 16 นาที–1 ชม. 22 นาที และสายสีเขียว (ชินจูกุ ชิบูย่า) 1 ชม. 30 นาทีจนเกือบ 2 ชม. เที่ยวที่ผ่านโตเกียวทาวเวอร์ใช้เวลานานกว่า เที่ยวแรกออก 09:15 และเที่ยวสุดท้ายที่กลับถึงมารุโนะอุจิคือสายสีน้ำเงินเวลา 19:26 SKY HOP BUS วิ่งตอนฝนตกโดยแจกเสื้อกันฝน และอาจงดเดินรถเมื่อฝนตกหนักหรือลมแรง",
  },
  {
    q: "เด็กนั่งรถบัส hop-on hop-off โตเกียวได้ไหม?",
    a: "ได้ เด็กอายุต่ำกว่า 6 ปีนั่งตักผู้ปกครองขึ้น SKY HOP BUS ได้ฟรี ส่วนเด็กที่ต้องการที่นั่งของตัวเองจ่าย ¥2,400 สำหรับ 1 วัน บนรถไม่มีห้องน้ำ และระหว่างรถวิ่งไม่มีที่วางสัมภาระนอกจากช่องเก็บสัมภาระใต้ท้องรถ ส่วนทัวร์ครึ่งวันภาษาอังกฤษของ Hato Bus ราคาเด็กอายุ 6–11 ปีคือ ¥4,300",
  },
  {
    q: "ซื้อตั๋วรถบัส hop-on hop-off ในโตเกียวได้ที่ไหน?",
    a: "3 ช่องทาง: ซื้อออนไลน์ที่ skyhopbus.com (ตั๋วออนไลน์ใช้ได้ภายใน 3 เดือน) ที่จุดขายตั๋ว SKYBUS ในอาคารมารุโนะอุจิมิตสึบิชิข้างสถานีโตเกียว หรือบนรถที่จุดจอดใดก็ได้จาก 19 จุด Klook และ GetYourGuide ก็ขายตั๋ว SKY HOP BUS ใบเดียวกัน ที่นั่งไม่ได้ระบุไว้ ถ้ารถเต็มต้องรอคันถัดไป",
  },
];

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "รถบัสนำเที่ยวโตเกียว" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThTokyoSightseeingBusTourPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG[LOCALE],
            }),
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
            เปรียบเทียบรถบัสสองชั้นแบบเปิดหลังคาแบบ hop-on hop-off กับทัวร์ไกด์ภาษาอังกฤษของ Hato Bus ทั้งราคา เวลา เส้นทาง ภาษา และการจอง พร้อมตารางเส้นทาง และคำตอบว่านั่งช่วงหน้าหนาวได้ไหม
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาและตารางเวลาเมื่อ ${CHECKED}`, "ตัวเลขจากผู้ให้บริการเอง", "3 เส้นทาง 19 จุดจอด"].map((t) => (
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
                <p className={styles.verdictStatLabel}>SKY HOP BUS 1 วัน / 2 วัน</p>
                <p className={styles.verdictStatValue}>¥4,800 / ¥7,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เส้นทาง SKY HOP BUS</p>
                <p className={styles.verdictStatValue}>3 เส้นทาง 19 จุดจอด</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ทัวร์ภาษาอังกฤษ Hato Bus</p>
                <p className={styles.verdictStatValue}>¥6,300–¥15,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>จุดเริ่มต้น</p>
                <p className={styles.verdictStatValue}>มารุโนะอุจิ สถานีโตเกียว</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>รถบัสนำเที่ยวโตเกียว</strong>แบบ hop-on hop-off คือ SKY HOP BUS รถบัสสองชั้นแบบเปิดหลังคา ราคาผู้ใหญ่{" "}
              <strong>ตั๋ว 1 วัน ¥4,800 และตั๋ว 2 วัน ¥7,000</strong> มี 3 เส้นทางออกจากอาคารมารุโนะอุจิมิตสึบิชิ (Marunouchi Mitsubishi Building)
              ข้างสถานีโตเกียว สายสีแดง (อาซากุสะ สกายทรี) วนหนึ่งรอบ <strong>1 ชม. 30 นาที</strong> สายสีน้ำเงิน (โตเกียวทาวเวอร์ โอไดบะ กินซ่า){" "}
              <strong>ประมาณ 1 ชม. 20 นาที</strong> และสายสีเขียว (ชินจูกุ ชิบูย่า) <strong>1 ชม. 30 นาทีจนเกือบ 2 ชม.</strong> เที่ยวแรกออก 09:15
              ส่วน<strong>ทัวร์รถบัสโตเกียว</strong>อีกแบบคือ Hato Bus ซึ่งวิ่งเส้นทางตายตัวพร้อมไกด์ภาษาอังกฤษตัวจริง TOKYO MORNING หรือ AFTERNOON
              ประมาณ 4 ชม. ราคา <strong>¥6,300</strong> และทัวร์เต็มวันรวมอาหารกลางวัน <strong>¥13,000–¥15,000</strong> ตรวจสอบจากเว็บไซต์ทางการของผู้ให้บริการทั้งสองเมื่อ{" "}
              {CHECKED}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ตั๋ว SKY HOP BUS 1 วัน / 2 วัน →
              </KlookLink>
              <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                ทัวร์ครึ่งวัน Hato Bus ภาษาอังกฤษ →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>ควรเลือกทัวร์รถบัสโตเกียวแบบไหน?</h2>
          <p className={styles.bodyText}>
            ถ้าอยากเลือกจุดลงเอง เลือก SKY HOP BUS ถ้าอยากมีไกด์ภาษาอังกฤษอธิบายสด เลือก Hato Bus ตารางด้านล่างเทียบทุกตัวเลือกทั้งราคา เวลา เส้นทาง ภาษา และต้องจองล่วงหน้าหรือไม่
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ทัวร์", "ราคา (ผู้ใหญ่)", "ระยะเวลา", "เส้นทาง", "ภาษา", "ต้องจองล่วงหน้าไหม?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {busRows.map((row) => (
                    <tr key={row.name} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.lang}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล:{" "}
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a> และ{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>FAQ</a> ของเว็บไซต์ หน้าคอร์สของ Hato Bus{" "}
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={textLink}>TOKYO MORNING</a>,{" "}
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={textLink}>PANORAMIC TOKYO</a> และหน้า
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>รถบัสเปิดหลังคา</a> (hatobus.co.jp รายการทัวร์ภาษาอังกฤษอยู่ที่{" "}
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={textLink}>hatobus.com</a>) ทัวร์ Klook 2 รายการเขียนตามคำอธิบายในหน้าสินค้า เปิดหน้าสินค้าเพื่อดูราคาของวันที่คุณเดินทาง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ตั๋ว SKY HOP BUS →
            </KlookLink>
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ Hato Bus รอบเช้า →
            </KlookLink>
            <KlookLink href={dayBusTour.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์รถบัสโตเกียว 1 วัน →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            สำหรับวันอื่น ๆ:{" "}
            <KlookLink href={subway.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              Tokyo Subway Ticket (24 / 48 / 72 ชม.) →
            </KlookLink>{" "}
            ·{" "}
            <KlookLink href={esim.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              eSIM ญี่ปุ่นสำหรับแผนที่และเสียงบรรยาย →
            </KlookLink>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>รถบัส hop-on hop-off โตเกียวราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            <strong>ตั๋ว 1 วัน ¥4,800</strong> (เด็ก ¥2,400) และ <strong>ตั๋ว 2 วัน ¥7,000</strong> (เด็ก ¥3,500) ทั้งสองแบบใช้กับ SKY HOP BUS ได้ทั้ง 3 เส้นทาง
            เด็กอายุต่ำกว่า 6 ปีนั่งตักผู้ปกครองฟรี กลุ่มตั้งแต่ 15 คนขึ้นไป และผู้ถือบัตรผู้พิการพร้อมผู้ดูแล 1 คน ได้ส่วนลด 10%
          </p>
          <p className={styles.bodyText}>
            ตั๋ว 1 วันใช้ได้ถึงสิ้นวันที่ขึ้นรถ <strong>ไม่ใช่ 24 ชั่วโมง</strong> จึงควรเริ่มตั้งแต่ช่วงเช้า ส่วนตั๋ว 2 วันใช้ได้ 2 วันติดกัน ¥7,000 จึงตกวันละ ¥3,500
            ที่นั่งไม่ได้ระบุไว้ ถ้ารถเต็มต้องรอคันถัดไป บนรถไม่มีห้องน้ำ (รถจอดรอที่จุดจอด 5–45 นาที) และระหว่างรถวิ่งวางสัมภาระได้เฉพาะในช่องเก็บสัมภาระใต้ท้องรถ
            ถ้าเที่ยวแค่ย่านเดียว รถไฟใต้ดินถูกกว่า
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            ตั๋ว 1 วันหรือ 2 วัน: นั่งกี่รอบถึงคุ้มค่า?
          </h3>
          <p className={styles.bodyText}>
            2 รอบในวันเดียว ที่ 2 รอบ ตั๋ว 1 วันตกรอบละ ¥2,400 เท่ากับราคาสูงสุดที่ Hato Bus เก็บสำหรับการนั่งรถบัสเปิดหลังคา 1 ชั่วโมงโดยไม่ลงรถ ถ้า 3 รอบจะตกรอบละ ¥1,600
            ตั๋ว 2 วันแพงกว่าตั๋ว 1 วัน ¥2,200 และถูกกว่าตั๋ว 1 วันสองใบ ¥2,600 จึงควรซื้อเมื่อแน่ใจว่าจะนั่งในวันที่สองด้วย
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ตั๋ว", "ราคา (ผู้ใหญ่)", "ระยะเวลาใช้งาน", "ค่าใช้จ่ายต่อรอบ", "คุ้มค่าเมื่อไร"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.perLoop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล:{" "}
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a>,{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>FAQ</a> และ
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>โบรชัวร์ดิจิทัล (ฉบับ 1 มิถุนายน 2026)</a> และหน้า
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>รถบัสเปิดหลังคา</a>ของ Hato Bus ค่าใช้จ่ายต่อรอบคือราคาตั๋วหารด้วยจำนวนรอบที่นั่ง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ตั๋ว SKY HOP BUS 1 วัน / 2 วัน →
            </KlookLink>
            <KlookLink href={skyhopOther.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ตั๋ว SKY HOP BUS อีกรายการ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เส้นทาง</span>
          <h2 className={styles.sectionTitle}>รถบัส hop-on hop-off โตเกียวแต่ละเส้นทางใช้เวลานานเท่าไร?</h2>
          <p className={styles.bodyText}>
            ตามตารางเวลาของ SKY HOP BUS วนหนึ่งรอบ <strong>สายสีแดง</strong> (อาซากุสะ สกายทรี อุเอโนะ อากิฮาบาระ) ใช้ 1 ชม. 30 นาที <strong>สายสีน้ำเงิน</strong>{" "}
            (โตเกียวทาวเวอร์ โอไดบะ กินซ่า) 1 ชม. 16 นาที–1 ชม. 22 นาที และ <strong>สายสีเขียว</strong> (ชินจูกุ ชิบูย่า) 1 ชม. 30 นาทีจนเกือบ 2 ชม.
            ทั้ง 3 สายออกจากอาคารมารุโนะอุจิมิตสึบิชิเที่ยวแรก 09:15 สายสีแดงวิ่งวันละ 12 เที่ยว สีน้ำเงิน 8 เที่ยว และสีเขียว 7 เที่ยว ช่วงห่างระหว่างเที่ยวจึงอยู่ที่ 25 นาทีจนถึงกว่า 2 ชม.
            ตั๋วใบเดียวใช้ได้ทั้ง 3 สาย และเปลี่ยนสายที่มารุโนะอุจิ
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เส้นทาง", "จุดจอดหลักหลังมารุโนะอุจิ", "หนึ่งรอบ", "เที่ยวออกจากมารุโนะอุจิ", "ช่วงห่างระหว่างเที่ยว", "เที่ยวสุดท้าย"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 600 }}>
                    <td className={styles.tdProvider}>
                      สรุป: ใน 1 วัน → สายสีแดง 09:15 สีน้ำเงิน 11:20 สีเขียว 13:40 (นั่งครบ 3 สายโดยไม่ลงรถ) หรือเลือก 2 สายแล้วลงเที่ยวระหว่างทาง
                    </td>
                    <td style={{ fontSize: "0.85rem" }}>รวม 19 จุดจอด ทั้ง 3 สายเริ่มและสิ้นสุดที่มารุโนะอุจิ</td>
                    <td style={{ fontSize: "0.85rem" }}>ประมาณ 1 ชม. 16 นาที–2 ชม.</td>
                    <td style={{ fontSize: "0.85rem" }}>วันละ 27 เที่ยว 09:15–18:10</td>
                    <td style={{ fontSize: "0.85rem" }}>25 นาที–2 ชม. 10 นาที</td>
                    <td style={{ fontSize: "0.85rem" }}>รอบสุดท้ายกลับถึง 19:26 (สายสีน้ำเงิน)</td>
                  </tr>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.loop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.deps}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.gap}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED} เวลาจากตารางใน
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>โบรชัวร์ดิจิทัลของ SKY HOP BUS (ฉบับ 1 มิถุนายน 2026)</a> จุดจอดจาก{" "}
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a> เวลาหนึ่งรอบคือเวลาตั้งแต่ออกจนกลับถึงตามตาราง ซึ่งเปลี่ยนไปตามสภาพการจราจร รถเต็ม
            และการเปลี่ยนเส้นทาง SKY HOP BUS แจ้งการเปลี่ยนเส้นทางไว้ในหน้า
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={textLink}>ประกาศ</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ตั๋ว SKY HOP BUS 1 วัน / 2 วัน →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} label="ทัวร์รถบัสโตเกียวบน GetYourGuide →" />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            อยากมีไกด์มากกว่าดูตารางเวลาเอง?{" "}
            <KlookLink href={dayBusTour.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              ทัวร์รถบัสเที่ยวโตเกียว 1 วัน (สวนพระราชวังอิมพีเรียล อาซากุสะ สกายทรี) →
            </KlookLink>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            ตั๋วรถบัสไม่รวมค่าขึ้นจุดชมวิว ราคาขึ้นสกายทรี โตเกียวทาวเวอร์ และ Shibuya Sky อยู่ใน{" "}
            <Link href="/th/guides/attractions/tokyo-observation-decks" style={textLink}>คู่มือจุดชมวิวโตเกียว</Link> และราคาสกายทรีอย่างเดียวอยู่ใน{" "}
            <Link href="/th/guides/attractions/tokyo-skytree-tickets" style={textLink}>คู่มือตั๋ว Tokyo Skytree</Link> ถ้าฝนตกแล้วอยากใช้เวลาสักชั่วโมงแถวจุดจอดโอไดบะ ดู{" "}
            <Link href="/th/guides/attractions/tokyo-joypolis-tickets" style={textLink}>คู่มือตั๋ว Tokyo Joypolis</Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Hato Bus</span>
          <h2 className={styles.sectionTitle}>Hato Bus กับ SKY HOP BUS แบบไหนดีกว่า?</h2>
          <p className={styles.bodyText}>
            ถ้าเป็นครึ่งวันแรกที่อยากมีไกด์ภาษาอังกฤษตัวจริง Hato Bus เหมาะกว่า (¥6,300 ประมาณ 4 ชม. รวมค่าขึ้นจุดชมวิวหลัก Main Deck ของโตเกียวทาวเวอร์) ถ้าอยากเที่ยวทั้งวันตามจังหวะตัวเอง
            SKY HOP BUS เหมาะกว่า (¥4,800 3 เส้นทาง เสียงบรรยายบันทึกไว้) Hato Bus เป็นรถบัสมีหลังคาที่วิ่งเส้นทางตายตัว ส่วน SKY HOP BUS เป็นรถบัสสองชั้นแบบเปิดหลังคาที่ลงแล้วขึ้นใหม่ได้
          </p>
          <p className={styles.bodyText}>
            ทัวร์ภาษาอังกฤษของ Hato Bus: <strong>TOKYO MORNING (AE301)</strong> ออกจากสถานีชินจูกุ ทางออกตะวันออก 08:20 หรือสถานีโตเกียว ทางออกมารุโนะอุจิใต้ 09:00
            กลับถึงประมาณ 13:00 ส่วน <strong>TOKYO AFTERNOON (AE302)</strong> ออกจากสถานีโตเกียว 14:00 กลับถึงประมาณ 18:00 ทั้งสองคอร์สแวะลานหน้าพระราชวังอิมพีเรียล (40 นาที)
            จุดชมวิวหลัก Main Deck ของโตเกียวทาวเวอร์ (40 นาที) และวัดเซ็นโซจิกับถนนนากามิเสะ (60 นาที) ทัวร์เต็มวัน <strong>PANORAMIC TOKYO</strong> ¥13,000 (ศาลเจ้าเมจิ โอไดบะ
            และ Tembo Deck ของสกายทรี) และ <strong>DYNAMIC TOKYO</strong> ¥15,000 (ล่องเรือในอ่าวโตเกียว) รวมอาหารกลางวัน ในเดือนธันวาคม 2026 ทัวร์ครึ่งวันไม่มีรอบวันอังคารและวันศุกร์
            และคอร์สปี 2027 ยังคงราคา ¥6,300
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            Hato Bus ครึ่งวันหรือเต็มวัน: เทียบราคาและเวลา
          </h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["คอร์ส Hato Bus (ภาษาอังกฤษ)", "ระยะเวลา", "ราคา (ผู้ใหญ่)", "ออก → กลับ", "ธันวาคม–กุมภาพันธ์"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hatoRows.map((row) => (
                    <tr key={row.course} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.course}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.length}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.times}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.winter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText}>
            <strong>ก่อนจอง:</strong> หน้าสินค้า Hato Bus บน Klook ระบุว่ามาสายหรือไม่มาจะไม่ได้รับเงินคืน สถานีโตเกียวกว้างมาก เผื่อเวลาหาทางออกมารุโนะอุจิใต้ด้วย
          </p>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED} จากหน้าคอร์สของ Hato Bus (
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={textLink}>AE301</a>,{" "}
            <a href={HATO_AE302_URL} target="_blank" rel="noopener" style={textLink}>AE302</a>,{" "}
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={textLink}>AE308</a>,{" "}
            <a href={HATO_AE305_URL} target="_blank" rel="noopener" style={textLink}>AE305</a>, คอร์สปี 2027{" "}
            <a href={HATO_AE301_2027_URL} target="_blank" rel="noopener" style={textLink}>AE301</a> และ{" "}
            <a href={HATO_AE308_2027_URL} target="_blank" rel="noopener" style={textLink}>AE308</a> และหน้า
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>รถบัสเปิดหลังคา</a>) ระยะเวลานับจากออกจากสถานีโตเกียวจนถึงเวลากลับตามกำหนด
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ Hato Bus รอบเช้า →
            </KlookLink>
            <KlookLink href={hatoAfternoon.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ Hato Bus รอบบ่าย →
            </KlookLink>
            <KlookLink href={openTopLoop.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              รถบัสเปิดหลังคาวนรอบ 70 นาที →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>หน้าหนาว</span>
          <h2 className={styles.sectionTitle}>หน้าหนาวนั่งรถบัส hop-on hop-off โตเกียวคุ้มค่าไหม?</h2>
          <p className={styles.bodyText}>
            คุ้มค่าในวันที่อากาศแห้งและแจ่มใส ถ้าแต่งตัวกันลมสำหรับชั้นบนแบบเปิด แต่ถ้าวันนั้นหนาวและฝนตก ให้นั่ง Hato Bus ที่มีหลังคาแทน SKY HOP BUS แจ้งผู้โดยสารว่าหน้าหนาวต้องใส่เสื้อผ้าอุ่น ๆ
            และอาจมีหิมะตกช่วงมกราคมถึงมีนาคม
          </p>
          <p className={styles.bodyText}>
            <strong>วิ่งช่วงธันวาคมถึงกุมภาพันธ์ไหม?</strong> วิ่ง SKY HOP BUS ไม่ได้ประกาศตารางเวลาหน้าหนาวหรือวันหยุดวิ่งช่วงหน้าหนาว ตารางในโบรชัวร์ฉบับ 1 มิถุนายน 2026 คือตารางปัจจุบัน
            หน้าประกาศมีเพียงการเปลี่ยนเส้นทางเป็นครั้งคราว (เช่น สายสีแดงวันที่ 17, 18, 29 และ 30 มกราคม 2026) และงดเดินรถเฉพาะเมื่อฝนตกหนัก ลมแรง หรือกรมอุตุนิยมวิทยาญี่ปุ่นออกคำเตือน
            ในหน้าหนาว เที่ยว 18:10 ของสายสีน้ำเงินซึ่งกลับถึง 19:26 จะวิ่งผ่านโตเกียวทาวเวอร์และสะพานเรนโบว์หลังมืด ส่วน Hato Bus มีการเปลี่ยนแปลง ทัวร์ครึ่งวันภาษาอังกฤษไม่มีรอบวันอังคารและวันศุกร์ถึง
            29 ธันวาคม หยุดหลัง 30 ธันวาคม กลับมาวิ่ง 3 มกราคม 2027 โดยมีวันงดทัวร์ตามที่ประกาศ และไม่มีรอบวันจันทร์และวันพฤหัสบดี 1–25 กุมภาพันธ์ วันที่ทั้งหมดอยู่ในตาราง Hato Bus ด้านบน
          </p>
          <p className={styles.bodyText}>
            รถ SKY HOP BUS ส่วนใหญ่เปิดหลังคาทั้งคัน บางคันเป็นแบบ Half-Open ที่นั่งด้านหน้าชั้นบนมีหลังคาและฮีตเตอร์ และรถ Crystal ที่หลังคาเป็นกระจกมีเครื่องปรับอากาศ แต่ผู้ให้บริการใช้รถต่างกันในแต่ละวันและเลือกคันให้ไม่ได้
            รถวิ่งตอนฝนตกโดยแจกเสื้อกันฝน และอาจหยุดชั่วคราวเมื่อฟ้าผ่าหรือฝนตกหนักกะทันหัน เด็กอายุต่ำกว่า 6 ปีนั่งตักฟรี ถ้ามากับเด็กเล็กช่วงหน้าหนาว ดู{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>
              แผนเที่ยวโตเกียวกับเด็ก (ภาษาอังกฤษ)
            </Link>{" "}
            และทัวร์ชมไฟประดับช่วงเย็นเดือนธันวาคมอยู่ใน{" "}
            <Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en" style={linkStyle}>
              ทัวร์ชมไฟประดับโตเกียว (ภาษาอังกฤษ)
            </Link>
          </p>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED}{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>FAQ ของ SKY HOP BUS</a> (สภาพอากาศ){" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>โบรชัวร์</a>{" "}
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={textLink}>ประกาศ</a> และ{" "}
            <a href={SKYHOP_BUSES_URL} target="_blank" rel="noopener" style={textLink}>ประเภทรถ</a>
          </p>
        </section>

        <KlookTripPrep
          label="จองในทริปเดียวกัน"
          heading="ควรจองอะไรคู่กับทัวร์รถบัสโตเกียว"
          intro="ที่พักใกล้จุดออกรถ พาสสำหรับวันอื่น ๆ และอินเทอร์เน็ตมือถือ ราคาบน Klook เปลี่ยนตามวันที่ เปิดหน้าสินค้าเพื่อดูราคาของวันที่คุณเดินทาง"
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋วรถบัส hop-on hop-off ในโตเกียวได้ที่ไหน?</h2>
          <p className={styles.bodyText}>
            ซื้อออนไลน์ที่ skyhopbus.com ที่จุดขายตั๋ว SKYBUS ในอาคารมารุโนะอุจิมิตสึบิชิ หรือบนรถที่จุดจอดใดก็ได้จาก 19 จุด SKY HOP BUS แนะนำให้ซื้อออนไลน์ และตั๋วออนไลน์ใช้ได้วันไหนก็ได้ภายใน
            3 เดือนหลังซื้อ Klook และ GetYourGuide ก็ขายตั๋วใบเดียวกัน
          </p>
          <p className={styles.bodyText}>
            การซื้อตั๋วไม่ได้เป็นการสำรองที่นั่ง รถรับผู้โดยสารตามลำดับมาก่อน ถ้ารถเต็มต้องรอคันถัดไป สายสีน้ำเงินอาจรอนานถึง 1 ชม. 35 นาที และสายสีเขียวช่วงสายอาจรอเกิน 2 ชม. Hato Bus ตรงกันข้าม
            ควรจองวันที่และที่นั่งที่ hatobus.com (ภาษาอังกฤษ) หรือผ่าน Klook เพราะรับ walk-in เฉพาะเมื่อยังมีที่นั่งว่าง
          </p>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED}{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>FAQ ของ SKY HOP BUS</a>{" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>ตารางเวลาในโบรชัวร์</a> และ{" "}
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={textLink}>hatobus.com</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              จอง SKY HOP BUS บน Klook →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} />
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ทัวร์ Hato Bus รอบเช้า →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>จุดขึ้นรถ</span>
          <h2 className={styles.sectionTitle}>รถบัส hop-on hop-off โตเกียวออกจากที่ไหน?</h2>
          <p className={styles.bodyText}>
            ออกจาก<strong>อาคารมารุโนะอุจิมิตสึบิชิ</strong> (2-5 Marunouchi, Chiyoda-ku) ซึ่งเป็นจุดจอดแรกของทั้ง 3 สาย เดินจากสถานีโตเกียวฝั่งมารุโนะอุจิประมาณ 6 นาที
            จุดขายตั๋ว SKYBUS มารุโนะอุจิที่นี่ขายตั๋ว และคุณยังขึ้นรถที่จุดจอดอื่นอีก 18 จุดแล้วจ่ายบนรถได้ ถ้าพักที่ชินจูกุหรือชิบูย่า เริ่มนั่งสายสีเขียวจากที่นั่นได้เลย
          </p>
          <p className={styles.bodyText}>
            ทัวร์ภาษาอังกฤษของ Hato Bus ออกจากสถานีโตเกียว ทางออกมารุโนะอุจิใต้ (คอร์สเช้าและคอร์สเต็มวันออกจากสถานีชินจูกุ ทางออกตะวันออกได้ด้วย) จุดออกรถของผู้ให้บริการทั้งสองจึงอยู่ในระยะเดินถึงกัน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>รถบัสหรือรถไฟใต้ดิน</span>
          <h2 className={styles.sectionTitle}>ทัวร์รถบัสดีกว่ารถไฟใต้ดินหรือไกด์ส่วนตัวไหม?</h2>
          <p className={styles.bodyText}>
            ถ้าแค่ 1 วัน ส่วนใหญ่ใช่ แต่ถ้าทั้งทริป ไม่ใช่ รถบัสให้คำอธิบายภาษาอังกฤษหรือเส้นทางวนรอบที่จัดไว้แล้ว รถไฟใต้ดินถูกกว่ามากต่อวันและไปได้ทุกที่ ส่วนไกด์ส่วนตัวให้ทั้งอิสระและคำอธิบาย
            แต่ราคาต่อกลุ่มสูงกว่า
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["วิธีเที่ยวโตเกียว", "ค่าใช้จ่าย (ผู้ใหญ่)", "อิสระ", "เหมาะกับ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider}>{row.way}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.freedom}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ข้อมูลรถบัสตรวจสอบล่าสุดเมื่อ {CHECKED} ราคา Tokyo Subway Ticket ตรวจสอบที่{" "}
            <a href={METRO_URL} target="_blank" rel="noopener" style={textLink}>tokyometro.jp</a> เมื่อ 8 พฤศจิกายน 2026 ไกด์ส่วนตัวแต่ละคนตั้งราคาเอง จึงไม่ได้ระบุตัวเลขไว้
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            แผนที่หลายคนใช้คือนั่งรถบัสวันแรก แล้วใช้{" "}
            <Link href="/th/guides/attractions/tokyo-subway-ticket" style={linkStyle}>Tokyo Subway Ticket</Link> ในวันที่เหลือ ส่วนจะเที่ยวอะไรในวันเหล่านั้น ดู{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" hrefLang="en" style={linkStyle}>เที่ยวอะไรดีในโตเกียว (ภาษาอังกฤษ)</Link>{" "}
            <Link href="/guides/attractions/tokyo-1-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโตเกียว 1 วัน (ภาษาอังกฤษ)</Link> และ{" "}
            <Link href="/guides/attractions/tokyo-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโตเกียว 2 วัน (ภาษาอังกฤษ)</Link> ถ้าอยากเห็นพระราชวังอิมพีเรียล
            อากาซากะ และชิบูย่าในระดับถนน{" "}
            <Link href="/guides/attractions/tokyo-bike-tour" hrefLang="en" style={linkStyle}>ทัวร์ปั่นจักรยานโตเกียว (ภาษาอังกฤษ)</Link> พาไปได้ใน 3 ชั่วโมง และถ้ามีใบขับขี่
            สตรีทคาร์ทใน{" "}
            <Link href="/th/guides/attractions/tokyo-go-kart" style={linkStyle}>คู่มือโกคาร์ทโตเกียว</Link> ต้องใช้ใบขับขี่สากล
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={subway.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              Tokyo Subway Ticket →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="ทัวร์รถบัสโตเกียวบน Klook"
          intro="ตั๋ว hop-on hop-off ทัวร์ครึ่งวันพร้อมไกด์ และทัวร์รถบัสเต็มวัน เปิดหน้าสินค้าเพื่อดูราคาปัจจุบันของวันที่คุณเดินทาง"
          tours={[skyhopDay, hatoAfternoon, dayBusTour]}
        />

        <Related
          items={[
            { href: "/guides/attractions/things-to-do-tokyo", title: "เที่ยวอะไรดีในโตเกียว 2026: สถานที่ห้ามพลาดและราคา (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-observation-decks", title: "จุดชมวิวโตเกียว 2026: Shibuya Sky vs Skytree vs Tokyo Tower" },
            { href: "/guides/attractions/tokyo-1-day-itinerary", title: "แผนเที่ยวโตเกียว 1 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-2-day-itinerary", title: "แผนเที่ยวโตเกียว 2 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-christmas-itinerary", title: "แผนเที่ยวโตเกียวช่วงคริสต์มาส (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ราคา 24/48/72 ชม. ¥1,000–¥2,000" },
            { href: "/guides/attractions/tokyo-bike-tour", title: "ทัวร์ปั่นจักรยานโตเกียว (2026): จักรยานไฟฟ้า ปั่นกลางคืน และกฎจักรยาน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "พักย่านไหนดีในโตเกียว (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-skytree-tickets", title: "ตั๋ว Tokyo Skytree (2026): ราคา และเลือกชั้น 350 หรือ 450" },
            { href: "/th/guides/attractions/tokyo-go-kart", title: "โกคาร์ทโตเกียว 2026: ราคา ใบขับขี่สากล" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เลือกจุดลงเอง หรือให้ไกด์อธิบายให้ฟัง</h2>
            <p className={styles.ctaBannerDesc}>
              SKY HOP BUS ราคา ¥4,800 ต่อวัน ใช้ได้ 3 เส้นทาง ทัวร์ครึ่งวันภาษาอังกฤษของ Hato Bus ราคา ¥6,300 ออกจากสถานีโตเกียว
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู SKY HOP BUS →
              </KlookLink>
              <KlookLink href={hatoAfternoon.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูทัวร์ Hato Bus →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
