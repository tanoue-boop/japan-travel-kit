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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  fujitenSnowFunOishiParkTour,
  galaYuzawaLiftTicket,
  hanedaLimousineBus,
  klookEsim,
  tokyoStayAreas,
  yetiBeginnerLessonSnowFunTour,
  yetiDestinationUrl,
  yetiOnsenFullDayTour,
  yetiSkiDayTrip,
  yetiSnowDayTripFromTokyo,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import Stay22Map from "../../../../components/Stay22Map";

// Thai edition of /guides/attractions/tokyo-snow-day-trip, as of 2026-12-13 (task jtk-20261213-TR02).
// Same sections, tables, FAQ and Klook CTAs in the same places as the English page; every date, price
// and source is the English page's (resort sites read 11 and 16 Nov 2026, GALA 1 Nov 2026). Nothing is
// added and there are no first-hand claims.
// Title terms: ทัวร์เล่นหิมะ จากโตเกียว 1 วัน and ไปเช้าเย็นกลับ (Thai searches, from the task). Resort names
// stay Latin (Yeti, Fujiten, GALA Yuzawa) as on the existing Thai pages; stations are in Thai script.
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tokyo-snow-day-trip";
const TITLE = "ทัวร์เล่นหิมะ จากโตเกียว 1 วัน 2026-27";
const H1 = "ทัวร์เล่นหิมะ จากโตเกียว 1 วัน 2026-27: เทียบ Fujiten, Yeti และ GALA Yuzawa แบบไปเช้าเย็นกลับ";
const DESC =
  "ทัวร์เล่นหิมะจากโตเกียว 1 วัน: Yeti เปิดแล้ว Fujiten เปิดปลาย ธ.ค. GALA เลื่อนเปิดลานสกี (ตอนนี้เล่นหิมะ เลื่อนหิมะได้) เทียบทัวร์บน Klook";

const OWN = dateLabel("2026-11-11", LOCALE);
const RECHECKED = dateLabel("2026-11-16", LOCALE);

const FUJITEN_URL = klookFor(fujitenSnowFunOishiParkTour.url, LOCALE);
const YETI_URL = klookFor(yetiSnowDayTripFromTokyo.url, LOCALE);
const YETI_LESSON_URL = klookFor(yetiBeginnerLessonSnowFunTour.url, LOCALE);
const YETI_ONSEN_URL = klookFor(yetiOnsenFullDayTour.url, LOCALE);
const YETI_SKI_URL = klookFor(yetiSkiDayTrip.url, LOCALE);
const YETI_ALL_URL = klookFor(yetiDestinationUrl, LOCALE);
const GALA_LIFT_URL = klookFor(galaYuzawaLiftTicket.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const placeRows = [
  [
    "Fujiyama Snow Resort Yeti",
    "สถานีที่ 2 ของภูเขาไฟฟูจิ จังหวัดชิซุโอกะ (ระดับความสูง 1,300–1,450 ม.)",
    "รถบัส Yeti Liner จากชินจูกุ 2 ชม. 30 นาที (ตั้งแต่ 5 ธ.ค. ค่าโดยสารรวมบัตรลิฟต์สกี 1 วัน) หรือไปกับทัวร์",
    "ลานเลื่อนหิมะโดยเฉพาะ (มีกำหนดเปิดต้น ธ.ค.) และลานเล่นหิมะ (มีกำหนดเปิดปลาย ธ.ค.) มีห้องสำหรับเด็กอยู่ข้าง ๆ",
    "เปิดฤดูกาล 2026–27 แล้วเมื่อตรวจสอบ วันที่ 16 พ.ย. เปิด 9:00–22:00 น. เล่นสกีกลางคืนตั้งแต่ 15:30 น.",
  ],
  [
    "Fujiten Snow Resort",
    "ด้านเหนือของภูเขาไฟฟูจิ หมู่บ้านนารุซาวะ จังหวัดยามานาชิ",
    "นั่งรถไฟไปสถานีคาวากุจิโกะ แล้วต่อแท็กซี่ราว 20 นาที หรือรถรับส่งแบบเสียค่าบริการที่วิ่งตามฤดูกาล หรือไปกับทัวร์",
    "ลานเล่นหิมะสำหรับเด็ก Chibikko Ai Land มีเลื่อนหิมะให้เช่า",
    "ลานสกีมีกำหนดเปิดปลาย ธ.ค. 2026 ถึงต้น เม.ย. 2027 ตอนนี้เปิดเฉพาะลิฟต์ชมวิวภูเขาไฟฟูจิ (ตั้งแต่ 5 ธ.ค.)",
  ],
  [
    "GALA Yuzawa",
    "เอจิโกะยุซาวะ จังหวัดนีงาตะ",
    "ชินคันเซ็นจากสถานีโตเกียว ขบวนที่เร็วที่สุด 71 นาที สถานีอยู่ในลานสกี",
    "Yukiasobi Park: ลานเลื่อนหิมะและลานเล่นหิมะฟรี",
    "เลื่อนการเปิดลานสกีจาก 19 ธ.ค. เพราะหิมะไม่พอ (ยังไม่กำหนดวัน) ตอนนี้เล่นหิมะและเลื่อนหิมะ 8:10–16:00 น. (21 ธ.ค.)",
  ],
];

const tourRows = [
  { kind: "เล่นหิมะ + เที่ยวชมภูเขาไฟฟูจิ", tour: "Fujiten และสวนโออิชิ", from: "โตเกียว", length: "11 ชั่วโมง", note: "ชมวิวภูเขาไฟฟูจิฝั่งตรงข้ามทะเลสาบคาวากุจิโกะจากสวนโออิชิ แล้วไปเล่นหิมะที่ Fujiten", url: FUJITEN_URL },
  { kind: "เล่นหิมะหรือเล่นสกี (เลือกแพ็กเกจ)", tour: "ทริป 1 วัน Yeti", from: "สถานีโตเกียว ชินจูกุ", length: "11 ชั่วโมง", note: "แพ็กเกจสกี สโนว์บอร์ด เลื่อนหิมะ หรือรถรับส่งอย่างเดียว ไม่ยกเลิกเพราะฝนตก", url: YETI_URL },
  { kind: "ลองเล่นสกีสำหรับมือใหม่", tour: "คลาสสกีมือใหม่และเล่นหิมะที่ Yeti", from: "โตเกียว (ดูในหน้าจอง)", length: "เต็มวัน", note: "รวมการเดินทาง ชุดอุปกรณ์สกีให้เช่าพร้อมเสื้อและกางเกงสกี และครูฝึก แพ็กเกจมือใหม่ไม่รวมบัตรลิฟต์สกี ไม่รวมหมวกกันน็อกและแว่นตาสกี", url: YETI_LESSON_URL },
  { kind: "หิมะ + ออนเซ็น", tour: "Yeti และออนเซ็น", from: "โตเกียว", length: "07:30–18:30 น.", note: "เล่นหิมะหรือเล่นสกี แล้วแช่ออนเซ็น Konohana no Yu อายุ 3–69 ปี ยกเลิกฟรีถึง 24 ชั่วโมงก่อนเดินทาง", url: YETI_ONSEN_URL },
  { kind: "เล่นสกีทั้งวัน", tour: "ทริปสกี 1 วัน Yeti", from: "โตเกียว", length: "เต็มวัน", note: "รวมบัตรลิฟต์สกีและชุดอุปกรณ์สกี มีคลาสสกีแบบกลุ่มเท่านั้น ไม่มีคลาสสโนว์บอร์ด", url: YETI_SKI_URL },
];

const gearRows = [
  ["ชุดเสื้อผ้าสกี (เสื้อและกางเกง)", "มีให้เช่า: ไซซ์ผู้ใหญ่ S–5L ไซซ์เด็ก 80–160 ในวันที่คนเยอะบางไซซ์อาจหมด", "มีให้เช่า: ชุดละ ¥5,000 ต่อวันสำหรับผู้ใหญ่ ¥3,000 สำหรับเด็ก ไซซ์ 80 ซม. ถึง 4L", "รวมอยู่ในอุปกรณ์เช่าของทัวร์มือใหม่ Yeti"],
  ["ถุงมือและหมวก", "ไม่มีให้เช่า (มีขายที่ร้าน)", "ไม่มีให้เช่า", "เตรียมถุงมือกันน้ำให้เด็กทุกคน ถ้าถุงมือไหมพรมเปียก จะเล่นเลื่อนหิมะต่อไม่ได้"],
  ["แว่นตาสกีหรือแว่นกันแดด", "ไม่มีให้เช่า (มีขายที่ร้าน)", "แว่นกันแดดไม่มีให้เช่า", "วันที่ฟ้าใส แสงสะท้อนจากหิมะแรงมาก"],
  ["เลื่อนหิมะ", "ใช้ได้เฉพาะเลื่อนพลาสติกบนลานเลื่อนหิมะ ห้ามใช้บนลานสกี", "เช่าได้ที่ Chibikko Ai Land อันละ ¥800 ห้ามใช้เลื่อนโลหะหรือไม้", "ทริป 1 วัน Yeti มีแพ็กเกจเลื่อนหิมะ"],
  ["รองเท้า", "ชุดอุปกรณ์สกีและสโนว์บอร์ดรวมรองเท้าบู๊ต", "ชุดอุปกรณ์สกีและสโนว์บอร์ดรวมรองเท้าบู๊ต", "ถ้าเล่นหิมะอย่างเดียว สวมรองเท้าบู๊ตกันน้ำตั้งแต่ออกจากที่พัก"],
  ["บัตรประจำตัว", "—", "การเช่าต้องใช้ข้อมูลยืนยันตัวตน (ใบขับขี่หรือหมายเลขโทรศัพท์)", "พกหนังสือเดินทางไปด้วย"],
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "Yeti, Fujiten และ GALA Yuzawa เปิดฤดูกาล 2026-27 เมื่อไร",
    a: `Yeti เปิดแล้ว วันที่ 16 พฤศจิกายน 2026 เปิด 9:00–22:00 น. และเล่นสกีกลางคืนตั้งแต่ 15:30 น. แต่ลานเลื่อนหิมะมีกำหนดเปิดต้นเดือนธันวาคม และลานเล่นหิมะมีกำหนดเปิดปลายเดือนธันวาคม Fujiten มีกำหนดเปิดปลายเดือนธันวาคม 2026 GALA Yuzawa เลื่อนการเปิดลานสกีจากวันที่ 19 ธันวาคมเพราะหิมะไม่พอ (ยังไม่กำหนดวันใหม่) วันที่ 21 ธันวาคมเปิดเฉพาะกระเช้า ลานเล่นหิมะ และลานเลื่อนหิมะ (8:10–16:00 น.) ข้อมูลจากเว็บไซต์ของแต่ละลานสกี ตรวจสอบเมื่อ 21 ธันวาคม 2026`,
  },
  {
    q: "ไปดูหิมะแบบไปเช้าเย็นกลับจากโตเกียวได้ที่ไหน",
    a: `ที่เชิงเขาภูเขาไฟฟูจิ Fujiyama Snow Resort Yeti (ชิซุโอกะ) และ Fujiten Snow Resort (ยามานาชิ) เป็นลานเล่นหิมะ 2 แห่งที่ทัวร์ 1 วันจากโตเกียวพาไป และรถบัส Yeti Liner จากชินจูกุใช้เวลา 2 ชั่วโมง 30 นาที ถ้าเน้นเล่นสกีเป็นหลัก GALA Yuzawa ใช้เวลา 71 นาทีจากสถานีโตเกียวด้วยชินคันเซ็นขบวนที่เร็วที่สุด ตรวจสอบเมื่อ ${OWN}`,
  },
  {
    q: "เล่นหิมะโดยไม่เล่นสกีได้ไหม",
    a: "ได้ Yeti มีลานเลื่อนหิมะโดยเฉพาะ (มีกำหนดเปิดต้นเดือนธันวาคม) และลานเล่นหิมะ (มีกำหนดเปิดปลายเดือนธันวาคม) ส่วน Fujiten มีลานเล่นหิมะสำหรับเด็ก Chibikko Ai Land พร้อมเลื่อนหิมะให้เช่าราคา ¥800 ลานสกีของ Yeti ห้ามใช้เลื่อนหิมะ บน Klook ทริป 1 วัน Yeti มีแพ็กเกจเลื่อนหิมะ และทัวร์ Fujiten และสวนโออิชิเป็นทริปเล่นหิมะ",
  },
  {
    q: "Yeti หรือ Fujiten แบบไหนเหมาะกับมือใหม่",
    a: "เลือก Yeti ถ้าอยากไปตั้งแต่ต้นฤดูกาลและต้องการการเดินทางที่ง่ายที่สุด เพราะเปิดตั้งแต่ฤดูใบไม้ร่วงและรถบัส Yeti Liner ออกจากชินจูกุ เลือก Fujiten ถ้าต้องการวิวภูเขาไฟฟูจิและแวะเที่ยวในวันเดียวกัน เพราะทัวร์ของ Klook ไปสวนโออิชิริมทะเลสาบคาวากุจิโกะด้วย Fujiten มีกำหนดเปิดปลายเดือนธันวาคม 2026",
  },
  {
    q: "ทัวร์เล่นหิมะจากโตเกียว 1 วันเหมาะกับเด็กไหม",
    a: "เหมาะ ถ้าวางแผนการเดินทางไว้ก่อน Yeti มีห้องสำหรับเด็กข้างลานเล่นหิมะและคิดค่าบริการเด็กตั้งแต่อายุ 3 ปีขึ้นไป Fujiten มีลานเล่นหิมะ Chibikko Ai Land ทัวร์ Yeti และออนเซ็นบน Klook รับผู้เข้าร่วมอายุ 3–69 ปี ทั้ง 2 ลานสกีไม่มีถุงมือและหมวกให้เช่า จึงควรเตรียมไปจากบ้าน",
  },
  {
    q: "ไปเล่นหิมะ 1 วันควรใส่อะไร",
    a: "เสื้อและกางเกงกันน้ำ (ทั้ง 2 ลานสกีมีให้เช่า) ถุงมือกันน้ำและหมวก (ทั้ง 2 แห่งไม่มีให้เช่า) ถุงเท้าหนาและรองเท้าบู๊ตกันน้ำ ในวันที่ฟ้าใส แว่นกันแดดหรือแว่นตาสกีช่วยได้ Yeti มีถุงมือ หมวก และแว่นตาสกีขายที่ร้าน",
  },
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "ทริป 1 วัน Fujiyama Snow Resort Yeti จากโตเกียว",
    ctaLabel: "ดูทริป 1 วัน Yeti →",
    url: YETI_URL,
    why: "รถบัสออกจากสถานีโตเกียวหรือชินจูกุ มีแพ็กเกจสกี สโนว์บอร์ด เลื่อนหิมะ หรือรถรับส่งอย่างเดียว Yeti เปิดแล้วตั้งแต่วันที่ 16 พฤศจิกายน จึงเป็นที่เล่นหิมะเพียงแห่งเดียวที่จองทริปได้ในช่วงต้นฤดูกาล",
  },
  {
    label: "โรงแรมย่านชินจูกุ",
    ctaLabel: "ดูโรงแรมในชินจูกุบน Klook →",
    url: klookFor(tokyoStayAreas[0].url, LOCALE),
    why: "ทัวร์เล่นหิมะและรถบัส Yeti Liner ออกจากชินจูกุตอนเช้า การพักใกล้สถานีจึงช่วยให้พาเด็กออกเดินทางแต่เช้าได้สะดวกขึ้น",
  },
  {
    label: "รถบัสลีมูซีนสนามบินฮาเนดะ",
    ctaLabel: "ดูรถบัสฮาเนดะ →",
    url: klookFor(hanedaLimousineBus.url, LOCALE),
    why: "ชินจูกุเป็นหนึ่งในจุดหมายของรถบัสลีมูซีนจากสนามบินฮาเนดะ ในวันที่เดินทางถึง จึงไปยังสถานีเดียวกับที่รถทัวร์เล่นหิมะออกเดินทางได้เลย",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู eSIM บน Klook →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "ถนนบนภูเขาอาจปิดเพราะหิมะ และข้อความแจ้งความล่าช้าจากทัวร์หรือการเปลี่ยนเวลาเปิดของลานสกีจะแจ้งทางโทรศัพท์มือถือ ไม่ได้ติดประกาศไว้",
  },
];

const tourPicks = [
  withKlookLocale(fujitenSnowFunOishiParkTour, LOCALE, {
    title: "เล่นหิมะที่ Fujiten และชมวิวภูเขาไฟฟูจิจากสวนโออิชิ",
    desc: "ทริป 11 ชั่วโมงจากโตเกียว ชมวิวภูเขาไฟฟูจิฝั่งตรงข้ามทะเลสาบคาวากุจิโกะจากสวนโออิชิ แล้วไปเล่นหิมะที่ Fujiten Snow Resort",
  }),
  withKlookLocale(yetiSnowDayTripFromTokyo, LOCALE, {
    title: "ทริป 1 วัน Fujiyama Snow Resort Yeti จากโตเกียว",
    desc: "ทริปรถบัส 11 ชั่วโมงตั้งแต่ออกเดินทางจนกลับ จากสถานีโตเกียวหรือชินจูกุ เลือกแพ็กเกจสกี สโนว์บอร์ด เลื่อนหิมะ หรือรถรับส่งอย่างเดียว",
  }),
  withKlookLocale(yetiBeginnerLessonSnowFunTour, LOCALE, {
    title: "คลาสสกีมือใหม่และเล่นหิมะที่ Yeti จากโตเกียว",
    desc: "รวมการเดินทาง เช่าสกีหรือสโนว์บอร์ดพร้อมเสื้อและกางเกงสกี และครูฝึก สำหรับผู้ที่เพิ่งเริ่มเล่นครั้งแรก แพ็กเกจมือใหม่ไม่รวมบัตรลิฟต์สกี",
  }),
  withKlookLocale(yetiOnsenFullDayTour, LOCALE, {
    title: "ทัวร์ 1 วัน Fuji Snow Resort Yeti และออนเซ็น",
    desc: "เล่นหิมะหรือเล่นสกีที่ Yeti แล้วแช่ออนเซ็น Konohana no Yu ออกจากโตเกียว 07:30–18:30 น. สำหรับอายุ 3–69 ปี",
  }),
  withKlookLocale(yetiSkiDayTrip, LOCALE, {
    title: "ทริปสกี 1 วันที่ Yeti บริเวณสถานีที่ 2 ของภูเขาไฟฟูจิ",
    desc: "จองครั้งเดียวได้ทั้งบัตรลิฟต์สกี ชุดอุปกรณ์สกี และรถบัสจากโตเกียว มีคลาสสกีแบบกลุ่ม (ไม่มีคลาสสโนว์บอร์ด)",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ทัวร์เล่นหิมะจากโตเกียว 1 วัน" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `blank-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.85rem" }}>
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

export default function ThTokyoSnowDayTripPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.heroSubtitle}>
            ทริปเล่นหิมะแบบไปเช้าเย็นกลับจากโตเกียว สำหรับคนที่อยากเห็นหิมะมากกว่าเล่นสกีทั้งวัน ทั้งการเล่นเลื่อนหิมะ การลองเล่นสกีครั้งแรก
            การไปกับเด็กเล็ก และการชมวิวภูเขาไฟฟูจิ
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "วันเปิดฤดูกาล 2026–27", "ไม่เล่นสกีก็ไปได้", "เด็กและการแต่งกาย"].map((t) => (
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
            <strong>ทริปเล่นหิมะแบบไปเช้าเย็นกลับจากโตเกียวในฤดูกาล 2026-27</strong> มีจุดหมายคือแถบภูเขาไฟฟูจิหรือนีงาตะ{" "}
            <strong>Fujiyama Snow Resort Yeti เปิดแล้ว</strong> (วันที่ 16 พฤศจิกายน 2026 เปิด 9:00–22:00 น.) และใช้เวลา 2 ชั่วโมง 30
            นาทีจากชินจูกุด้วยรถบัส Yeti Liner ตั้งแต่วันที่ 5 ธันวาคม{" "}
            <strong>Fujiten Snow Resort มีกำหนดเปิดปลายเดือนธันวาคม 2026</strong> และ{" "}
            <strong>GALA Yuzawa เลื่อนการเปิดลานสกีจากวันที่ 19 ธันวาคม 2026 เพราะหิมะไม่พอ</strong> (ยังไม่กำหนดวันใหม่ วันที่ 21 ธันวาคมเล่นหิมะและเลื่อนหิมะได้) ใช้เวลา 71 นาทีจากสถานีโตเกียวด้วยชินคันเซ็นขบวนที่เร็วที่สุด
            (เวลาเดินทางของ GALA ตรวจสอบเมื่อ 1 พฤศจิกายน ส่วนด้านบนของเว็บไซต์ระบุ 77 นาที) ถ้าอยากเล่นเลื่อนหิมะโดยไม่เล่นสกี ลานเลื่อนหิมะของ
            Yeti มีกำหนดเปิดต้นเดือนธันวาคม และ Fujiten มีลานเล่นหิมะ Chibikko Ai Land ทัวร์เล่นหิมะจึงเหมาะที่สุดตั้งแต่ปลายเดือนธันวาคม
            วันเปิดอ้างอิงจากเว็บไซต์ของแต่ละลานสกี ตรวจสอบเมื่อ {RECHECKED}
          </p>
        </section>

        <KlookTripPrep
          label="จองทริปนี้"
          heading="จองทริปเล่นหิมะ 1 วัน"
          intro="ทัวร์ ที่พักใกล้จุดขึ้นรถที่ชินจูกุ รถบัสสนามบิน และอินเทอร์เน็ตมือถือ ราคาบน Klook เปลี่ยนตามวันเดินทาง เปิดหน้าจองเพื่อดูราคาในวันที่คุณเดินทาง"
          items={tripPrepItems}
          headingLevel={3}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ไปที่ไหน</p>
                <p className={styles.verdictStatValue}>Yeti หรือ Fujiten บนภูเขาไฟฟูจิ</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>จากชินจูกุ</p>
                <p className={styles.verdictStatValue}>รถบัส Yeti Liner 2 ชม. 30 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ไม่เล่นสกี</p>
                <p className={styles.verdictStatValue}>ลานเลื่อนหิมะและลานเล่นหิมะ</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เล่นหิมะได้ตั้งแต่</p>
                <p className={styles.verdictStatValue}>เดือนธันวาคม (ดูกำหนดวันเปิดด้านล่าง)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>ทัวร์เล่นหิมะจากโตเกียว 1 วัน</strong> ส่วนใหญ่เป็นทัวร์รถบัสไปลานเล่นหิมะบนภูเขาไฟฟูจิ ได้แก่{" "}
              <strong>Fujiyama Snow Resort Yeti</strong> หรือ <strong>Fujiten Snow Resort</strong> รถบัส Yeti Liner จากชินจูกุใช้เวลา{" "}
              <strong>2 ชั่วโมง 30 นาที</strong> และทัวร์จากโตเกียวใช้เวลา<strong>ราว 11 ชั่วโมงตั้งแต่ออกเดินทางจนกลับถึง</strong>{" "}
              ไม่จำเป็นต้องเล่นสกีเป็น ทั้ง 2 แห่งมีลานเลื่อนหิมะและลานเล่นหิมะ และถ้าเลือกทัวร์ที่รวมค่าเช่าชุดและอุปกรณ์ ก็ไม่ต้องนำชุดและอุปกรณ์ไปเอง
              ถ้าเน้นเล่นสกีเป็นหลัก ให้นั่งชินคันเซ็นไป <strong>GALA Yuzawa</strong> แทน ใช้เวลา 71 นาทีจากสถานีโตเกียวด้วยขบวนที่เร็วที่สุด
              ตรวจสอบจากเว็บไซต์ของแต่ละลานสกีเมื่อ {OWN}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                เล่นหิมะที่ Fujiten พร้อมวิวฟูจิ →
              </KlookLink>
              <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ทริป 1 วัน Yeti จากโตเกียว →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ไปที่ไหน</span>
          <h2 className={styles.sectionTitle}>ไปดูหิมะแบบไปเช้าเย็นกลับจากโตเกียวได้ที่ไหน</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>ที่ Yeti หรือ Fujiten บนภูเขาไฟฟูจิ หรือ GALA Yuzawa ในนีงาตะ</strong> Yeti และ Fujiten เป็นลานเล่นหิมะที่ทัวร์ 1
            วันจากโตเกียวพาไป และทั้ง 2 แห่งมีพื้นที่เล่นเลื่อนหิมะ ส่วน GALA เป็นลานสกีที่มีสถานีชินคันเซ็นของตัวเอง
          </p>
          <Table head={["สถานที่", "ที่ตั้ง", "การเดินทางจากโตเกียว", "ลานเล่นหิมะ", "ฤดูกาล 2026–27"]} rows={placeRows} />
          <p className={styles.bodyText} style={noteStyle}>
            ข้อมูล Yeti จาก yeti-resort.com (หน้าแรก คู่มือพื้นที่ FAQ และหน้ารถบัส Liner) และ Fujiten จาก fujiten.net (หน้าแรก
            เวลาเปิดและค่าบริการ FAQ และการเดินทาง) ตรวจสอบทั้งหมดเมื่อ {OWN} วันเปิดฤดูกาลและเวลาเดินทางโดยรถไฟของ GALA Yuzawa จาก
            gala.co.jp ตรวจสอบเมื่อ 1 พฤศจิกายน 2026 ส่วนลานเล่นหิมะจาก gala.co.jp ตรวจสอบเมื่อ {OWN} วันเปิดทั้งหมดอาจเปลี่ยนได้ตามหิมะและสภาพอากาศ
            จึงควรเช็กหน้าเว็บของลานสกีในสัปดาห์ที่จะไป
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: 2026-11-16 https://www.yeti-resort.com/ https://fujiten.net/ https://gala.co.jp/winter/
          </p>
          <Stay22Map place="tokyoStation" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ไม่ต้องเล่นสกี</span>
          <h2 className={styles.sectionTitle}>เล่นหิมะโดยไม่เล่นสกีได้ไหม</h2>
          <p className={styles.bodyText}>
            <strong>ได้ทั้ง 3 แห่ง</strong> Yeti มีลานเลื่อนหิมะโดยเฉพาะและลานเล่นหิมะแยกต่างหาก โดยมีห้องสำหรับเด็กอยู่ข้าง ๆ
            ลานเลื่อนหิมะใช้ได้เฉพาะเลื่อนพลาสติกธรรมดา และห้ามใช้เลื่อนหิมะบนลานสกี ลานเล่นหิมะสำหรับเด็ก Chibikko Ai Land ของ Fujiten
            ให้เช่าเลื่อนหิมะอันละ ¥800 ส่วน Yukiasobi Park ของ GALA ที่อยู่ด้านล่างของโซนกลาง (Central Area) มีลานเลื่อนหิมะและลานเล่นหิมะฟรี
          </p>
          <p className={styles.bodyText}>
            ถ้าไปกับทัวร์ ให้เลือกแพ็กเกจที่ตรงกับที่ต้องการ ทริป 1 วัน Yeti มีแพ็กเกจเลื่อนหิมะนอกเหนือจากแพ็กเกจสกีและสโนว์บอร์ด
            ส่วนทัวร์ Fujiten เป็นทริปเล่นหิมะที่แวะเที่ยวด้วย
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              แพ็กเกจเลื่อนหิมะ Yeti →
            </KlookLink>
            <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์เล่นหิมะ Fujiten →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เลือกที่ไหนดี</span>
          <h2 className={styles.sectionTitle}>Yeti หรือ Fujiten แบบไหนเหมาะกับมือใหม่</h2>
          <p className={styles.bodyText}>
            <strong>เลือก Yeti ถ้าต้องการทริปที่เดินทางสะดวกที่สุด เลือก Fujiten ถ้าต้องการวิวภูเขาไฟฟูจิและแวะเที่ยว</strong> Yeti เปิดเร็วที่สุด
            อยู่บนภูเขาไฟฟูจิที่ระดับความสูง 1,300–1,450 ม. มีรถบัส Liner ของตัวเองจากชินจูกุ และมีทัวร์จากสถานีโตเกียวและชินจูกุ เส้นทางสกี 4
            เส้นทาง (A ถึง D) กับลานเลื่อนหิมะทำให้พื้นที่ไม่กว้าง มือใหม่จึงหาทางได้ง่ายในวันแรก Fujiten อยู่ทางด้านเหนือของภูเขาไฟฟูจิและหันหน้าเข้าหาภูเขา
            มีลิฟต์ชมวิว และทัวร์ของ Klook ไปสวนโออิชิริมทะเลสาบคาวากุจิโกะด้วย ซึ่งเป็นจุดชมวิวภูเขาไฟฟูจิฝั่งตรงข้ามทะเลสาบที่มีชื่อเสียง
          </p>
          <p className={styles.bodyText}>
            ไม่สามารถรับประกันได้ว่าจะเห็นยอดเขาชัด เมฆอาจบังได้ทุกวันไม่ว่าจะไปลานสกีไหน ถ้าเป้าหมายหลักคือเล่นสกีมากกว่าเล่นหิมะ{" "}
            <Link href="/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>
              คู่มือไป GALA Yuzawa จากโตเกียว
            </Link>{" "}
            อธิบายชินคันเซ็นสายตรงจากสถานีโตเกียว เงื่อนไขการใช้ JR Pass และราคาบัตรลิฟต์สกีกับค่าเช่าอุปกรณ์ของ GALA
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ทัวร์</span>
          <h2 className={styles.sectionTitle}>ทัวร์เล่นหิมะ Fujiten หรือทัวร์ Yeti: ควรจองทัวร์ไหนจากโตเกียว</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>เลือกตามสิ่งที่อยากทำในวันนั้น</strong> เล่นหิมะอย่างเดียว เรียนสกีครั้งแรก แช่ออนเซ็นหลังเล่นหิมะ หรือแวะชมภูเขาไฟฟูจิระหว่างทาง
          </p>
          <Table
            head={["ประเภท", "ทัวร์", "จุดออกเดินทาง", "ระยะเวลา", "ข้อมูลในหน้าจอง", ""]}
            rows={tourRows.map((row) => [
              row.kind,
              row.tour,
              row.from,
              row.length,
              row.note,
              <KlookLink key="cta" href={row.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                ดูวันที่ →
              </KlookLink>,
            ])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            ข้อมูลจากหน้าจองแต่ละรายการบน Klook ตรวจสอบเมื่อ {OWN} ไม่ได้ระบุราคา เพราะราคาบน Klook เปลี่ยนตามวันเดินทางและแพ็กเกจ
            จุดนัดพบ สิ่งที่รวมในแพ็กเกจ และระยะเวลายกเลิกฟรีแตกต่างกันในแต่ละรายการ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_ALL_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์ Yeti ทั้งหมดบน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ไปเมื่อไร</span>
          <h2 className={styles.sectionTitle}>ฤดูหิมะใกล้โตเกียวเริ่มเมื่อไร</h2>
          <p className={styles.bodyText}>
            <strong>Yeti เปิดตั้งแต่ฤดูใบไม้ร่วง แต่การเล่นหิมะเริ่มในเดือนธันวาคม</strong> เมื่อตรวจสอบวันที่ {OWN} Yeti เปิดแล้ว
            (วันนั้นเปิด 9:00–18:00 น.) โดยเปิดเส้นทางสกีช่วงต้นฤดูกาล ลานเลื่อนหิมะมีกำหนดเปิดต้นเดือนธันวาคม และลานเล่นหิมะมีกำหนดเปิดปลายเดือนธันวาคม
            Fujiten มีกำหนดเปิดปลายเดือนธันวาคม 2026 ถึงต้นเดือนเมษายน 2027 GALA Yuzawa เลื่อนการเปิดลานสกีจากวันที่ 19 ธันวาคม และจะประกาศวันใหม่ (ตรวจสอบ 21 ธันวาคม 2026)
          </p>
          <p className={styles.bodyText}>
            <strong>ช่วงที่ดีที่สุดสำหรับเล่นเลื่อนหิมะ:</strong> ปลายเดือนธันวาคมถึงกุมภาพันธ์ ซึ่งเป็นช่วงที่ลานเล่นหิมะทุกแห่งมีกำหนดเปิดแล้ว
            รถบัส Yeti Liner จากชินจูกุเริ่มวิ่งวันที่ 5 ธันวาคม ถ้าคุณวางแผนเดินทางในวันหยุดสุดสัปดาห์หรือช่วงปีใหม่ ให้จองทัวร์ทันทีที่กำหนดวันได้
            ไม่ต้องรอดูพยากรณ์อากาศ และตรวจสอบระยะเวลายกเลิกฟรีของรายการนั้นตอนจอง
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เดินทางเอง</span>
          <h2 className={styles.sectionTitle}>เดินทางไปเองโดยไม่ใช้ทัวร์ได้อย่างไร</h2>
          <p className={styles.bodyText}>
            <strong>Yeti:</strong> รถบัส Liner ของลานสกีจากสถานีชินจูกุ (2 ชั่วโมง 30 นาที ตั้งแต่ 5 ธันวาคม ค่าโดยสารรวมบัตรลิฟต์สกี 1
            วัน) หรือรถบัสประจำทางจากสถานีโกเท็มบะ มิชิมะ หรือซุโซโนะ <strong>Fujiten:</strong> นั่งรถไฟไปสถานีคาวากุจิโกะ แล้วต่อแท็กซี่ราว
            20 นาที หรือรถรับส่งแบบเสียค่าบริการที่วิ่งในฤดูกาล ถ้าไปกับเด็ก ทัวร์จะง่ายกว่า เพราะจัดการเรื่องอุปกรณ์ได้ที่ลานสกี และมีรถบัสรอรับกลับ
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ควรใส่อะไร</span>
          <h2 className={styles.sectionTitle}>ไปเล่นหิมะ 1 วันควรใส่อะไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>เช่าชุดเสื้อผ้าสกี แต่นำถุงมือและหมวกไปเอง</strong> ทั้ง 2 ลานสกีให้เช่าเสื้อและกางเกงไซซ์ผู้ใหญ่และเด็ก
            แต่ไม่มีที่ไหนให้เช่าถุงมือหรือหมวก
          </p>
          <Table head={["รายการ", "Yeti", "Fujiten", "คำแนะนำ"]} rows={gearRows} />
          <p className={styles.bodyText} style={noteStyle}>
            ข้อมูลจาก yeti-resort.com (FAQ และคู่มือพื้นที่) และ fujiten.net (หน้าการเช่า) ตรวจสอบเมื่อ {OWN} ราคาเช่า 1 วันเป็นราคาที่
            Fujiten กำหนด ส่วนราคาของ Yeti อยู่ในหน้าการเช่าของ Yeti ทั้ง 2 แห่งมีอุปกรณ์ให้เช่าจำนวนจำกัดในวันที่คนเยอะ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เด็ก</span>
          <h2 className={styles.sectionTitle}>ทริปเล่นหิมะ 1 วันเหมาะกับเด็กไหม</h2>
          <p className={styles.bodyText}>
            <strong>เหมาะ เพราะมีลานเล่นหิมะที่ทำไว้สำหรับเด็กโดยเฉพาะ</strong> Yeti คิดค่าบริการเด็กตั้งแต่อายุ 3 ปีขึ้นไป มีห้องสำหรับเด็กข้างลานเล่นหิมะ
            และมีโต๊ะเปลี่ยนผ้าอ้อมในอาคารให้เช่าอุปกรณ์ โปรแกรมเด็กแบบฟรีสิ้นสุดแล้ว และมีกำหนดเปิดคลาสสำหรับเด็กเล็กแบบมีค่าใช้จ่าย Chibikko
            Ai Land ของ Fujiten เป็นลานเล่นหิมะสำหรับเด็ก ทัวร์ Yeti และออนเซ็นบน Klook รับผู้เข้าร่วมอายุ 3–69 ปี ทริป 11 ชั่วโมงถือว่ายาวสำหรับเด็กเล็ก
            จึงควรเตรียมของว่างและเสื้อผ้าสำรอง ดูทริปครอบครัวเพิ่มเติมได้ที่{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>
              แผนเที่ยวโตเกียวกับเด็ก (ภาษาอังกฤษ)
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สภาพอากาศและการยกเลิก</span>
          <h2 className={styles.sectionTitle}>ถ้าฝนตกหรือหิมะตกหนักจะเป็นอย่างไร</h2>
          <p className={styles.bodyText}>
            <strong>ทัวร์ส่วนใหญ่ยังออกตามปกติ</strong> หน้าจองทริป 1 วัน Yeti ระบุว่าไม่ยกเลิกเพราะฝนตก และเวลารับส่งอาจเปลี่ยนตามการจราจรและสภาพอากาศ
            ทัวร์ Yeti และออนเซ็นยกเลิกฟรีถึง 24 ชั่วโมงก่อนเดินทาง แต่ละทัวร์กำหนดเวลายกเลิกต่างกัน จึงควรอ่านก่อนชำระเงิน
            ถ้าวางแผนเล่นสกีหรือสโนว์บอร์ดแทนการเล่นหิมะ ให้ตรวจสอบก่อนว่ากรมธรรม์ระบุว่าคุ้มครองกิจกรรมนั้น{" "}
            <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>
              คู่มือประกันเดินทางสำหรับเล่นสกีและสโนว์บอร์ดในญี่ปุ่น
            </Link>{" "}
            อธิบายความคุ้มครองบนลานสกี หมวกกันน็อก และค่าใช้จ่ายในการกู้ภัย
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_ONSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์ Yeti และออนเซ็น →
            </KlookLink>
            <KlookLink href={YETI_LESSON_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              คลาสมือใหม่และเล่นหิมะ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วางแผนเที่ยวฤดูหนาว</span>
          <h2 className={styles.sectionTitle}>ควรจัดทริปเล่นหิมะ 1 วันไว้ในแผนเที่ยวฤดูหนาวอย่างไร</h2>
          <p className={styles.bodyText}>
            เป็นทริป 1 วันโดยใช้โตเกียวเป็นที่พัก ถ้าอยากไปที่ที่หิมะหนากว่าที่ทริปไปเช้าเย็นกลับไปถึงได้{" "}
            <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en" style={linkStyle}>
              แผนเที่ยวโทโฮคุฤดูหนาว (ภาษาอังกฤษ)
            </Link>{" "}
            ใช้เวลา 4 วันที่เซ็นได สโนว์มอนสเตอร์ที่ซาโอะ และกินซังออนเซ็น{" "}
            <Link href="/th/guides/attractions/japan-winter-itinerary" style={linkStyle}>
              แผนเที่ยวญี่ปุ่นฤดูหนาว
            </Link>{" "}
            มีวันเล่นหิมะรวมอยู่ในทริปหลายวัน ถ้าไม่ได้เน้นเที่ยวหิมะ{" "}
            <Link href="/th/guides/attractions/mt-fuji-day-tour-from-tokyo" style={linkStyle}>
              คู่มือทัวร์ภูเขาไฟฟูจิ 1 วัน
            </Link>{" "}
            และ{" "}
            <Link href="/th/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>
              คู่มือเที่ยวคาวากุจิโกะ 1 วัน
            </Link>{" "}
            อธิบายการเที่ยวชมรอบทะเลสาบ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_LIFT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              บัตรลิฟต์สกี GALA Yuzawa →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="ข้อความนัดรับจากทัวร์ ประกาศเวลาเปิดของลานสกี และประกาศปิดถนน จะแจ้งทางโทรศัพท์มือถือทั้งหมด เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <p className={styles.bodyText}>
          ไป Fujiten ได้จากสถานีคาวากุจิโกะ ซึ่งอยู่บนเส้นทางรถไฟ Fujikyu สายเดียวกับสวนสนุก ถ้าอยากเล่นเครื่องเล่นในสวนสนุกระหว่างทริปแถบภูเขาไฟฟูจิ ดู{" "}
          <Link href="/th/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>
            คู่มือตั๋วฟูจิคิว ไฮแลนด์
          </Link>
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            สำหรับทริปสกีที่ยาวกว่าจากโตเกียว บัตรลิฟต์สกีผู้ใหญ่ของ{" "}
            <Link href="/th/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>
              Happo-one
            </Link>{" "}
            ที่ฮาคุบะราคาวันละ ¥9,800 ในไฮซีซัน และ ¥6,400 ในเดือนธันวาคมก่อนวันที่ 19
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ราคาบัตรลิฟต์สกีผู้ใหญ่ใกล้โตเกียวฤดูกาล 2026-27:{" "}
            <Link href="/guides/attractions/fujiten-lift-ticket" hrefLang="en" style={linkStyle}>
              Fujiten Snow Resort (ภาษาอังกฤษ)
            </Link>{" "}
            วันธรรมดาวันละ ¥5,800{" "}
            <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={linkStyle}>
              Karuizawa Prince Hotel Ski Resort (ภาษาอังกฤษ)
            </Link>{" "}
            ตอนนี้ ¥8,000 และ ¥10,000 ตั้งแต่ 19 ธันวาคม และ{" "}
            <Link href="/guides/attractions/naeba-lift-ticket" hrefLang="en" style={linkStyle}>
              บัตรลิฟต์สกี Naeba (ภาษาอังกฤษ)
            </Link>{" "}
            ¥9,800 Karuizawa Prince อยู่ติดสถานีคารุอิซาวะ จึงเล่นสกีและช้อปปิ้งที่เอาท์เล็ตได้ในวันเดียว ดู{" "}
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>
              ทริปคารุอิซาวะ 1 วันจากโตเกียว (ภาษาอังกฤษ)
            </Link>{" "}
            ใช้เวลาราว 1 ชั่วโมงด้วยโฮคุริกุชินคันเซ็น เที่ยวเดียว ¥5,930
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="ทัวร์เล่นหิมะจากโตเกียว 1 วันบน Klook"
          intro="เล่นหิมะ เรียนสกีครั้งแรก แช่ออนเซ็น หรือชมวิวภูเขาไฟฟูจิ ดูระยะเวลา จุดนัดพบ และสิ่งที่รวมอยู่ในแต่ละรายการได้ในหน้าจอง"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "GALA Yuzawa เปิดเดือนไหน 2026-27" },
            { href: "/th/guides/attractions/japan-winter-itinerary", title: "แผนเที่ยวญี่ปุ่นฤดูหนาว" },
            { href: "/th/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว" },
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "แผนเที่ยวโตเกียวกับเด็ก (ภาษาอังกฤษ)" },
            { href: "/th", title: "คู่มือเที่ยวญี่ปุ่นเพิ่มเติม →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เล่นหิมะที่ภูเขาไฟฟูจิ กลับถึงโตเกียวทันมื้อเย็น</h2>
            <p className={styles.ctaBannerDesc}>เล่นหิมะพร้อมวิวที่ Fujiten หรือทริป 1 วัน Yeti ที่มีแพ็กเกจเลื่อนหิมะ</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                เล่นหิมะที่ Fujiten →
              </KlookLink>
              <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ทริป 1 วัน Yeti →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
