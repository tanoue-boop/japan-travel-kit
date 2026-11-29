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
import {
  hiroshimaMiyajimaJoinDayTour,
  hiroshimaPeaceHalfDayTour,
  hiroshimaPeaceMiyajimaBusTour,
  hiroshimaPeaceMuseumTicket,
  hiroshimaPeaceSameDayPrep,
  hiroshimaPeaceToursListUrl,
  hiroshimaPrivateWalkingTour,
  hiroshimaStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/hiroshima-peace-memorial-tours) section by section
// as of 2026-11-29 (task-jtk-20261129-TR01): same sections, tables, FAQ and Klook CTAs in the same
// places and order. Every figure, date and source is the English page's (hpmmuseum.jp,
// hiroshimacastle.jp, dive-hiroshima.com, Klook listings read 5 Nov 2026); nothing is added.
// Title term: สวนอนุสรณ์สันติภาพฮิโรชิม่า, with พิพิธภัณฑ์อนุสรณ์สันติภาพฮิโรชิม่า and
// โดมระเบิดปรมาณู, as Thai results (ana.co.jp/th, snowmonkeyresorts.com/th) write them. Tone
// kept factual.
// Klook ad id: the spare list in data/klook-adids.json was empty on 29 Nov 2026, so this page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/hiroshima-peace-memorial-tours";
const TITLE = "ทัวร์สวนอนุสรณ์สันติภาพฮิโรชิม่า 2026: ¥200";
const H1 = "ทัวร์สวนอนุสรณ์สันติภาพฮิโรชิม่า (2026): ค่าเข้าพิพิธภัณฑ์ ¥200 การซื้อตั๋วล่วงหน้า และเวลาเปิด";
const DESC =
  "ทัวร์สวนอนุสรณ์สันติภาพฮิโรชิม่า 2–5 ชั่วโมง พิพิธภัณฑ์ค่าเข้า ¥200 จองล่วงหน้าเฉพาะรอบเช้าและรอบเย็น";

const CHECKED = dateLabel("2026-11-05", LOCALE);
const TODAY = dateLabel("2026-11-29", LOCALE);
const LAST_CHECKED_ISO = "2026-11-29";
const MUSEUM_URL = "https://hpmmuseum.jp/modules/info/index.php?action=PageView&page_id=47&lang=eng";
const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const HALF_DAY_URL = klookFor(hiroshimaPeaceHalfDayTour.url, LOCALE);
const WALK_URL = klookFor(hiroshimaPrivateWalkingTour.url, LOCALE);
const BUS_URL = klookFor(hiroshimaPeaceMiyajimaBusTour.url, LOCALE);
const JOIN_URL = klookFor(hiroshimaMiyajimaJoinDayTour.url, LOCALE);
const MUSEUM_TICKET_URL = klookFor(hiroshimaPeaceMuseumTicket.url, LOCALE);
const LIST_URL = klookFor(hiroshimaPeaceToursListUrl, LOCALE);
const PARK_HOTELS_URL = klookFor(hiroshimaStayAreas[1].url, LOCALE);

const feeRows = [
  { who: "ผู้ใหญ่ (นักศึกษามหาวิทยาลัยขึ้นไป)", fee: "¥200", group: "คนละ ¥160 สำหรับ 30 คนขึ้นไป" },
  { who: "นักเรียนมัธยมปลาย", fee: "¥100", group: "ฟรี สำหรับ 20 คนขึ้นไป" },
  { who: "นักเรียนมัธยมต้นลงมา", fee: "ฟรี", group: "ฟรี" },
  { who: "อายุ 65 ปีขึ้นไป (แสดงพาสปอร์ต)", fee: "¥100", group: "–" },
];

const hoursRows = [
  { season: "มีนาคม–กรกฎาคม และกันยายน–พฤศจิกายน", open: "7:30–19:00 น.", reserved: "7:30–8:30 น. และ 17:30–18:30 น." },
  { season: "สิงหาคม", open: "7:30–20:00 น. (วันที่ 5 และ 6 สิงหาคม ถึง 21:00 น.)", reserved: "7:30–8:30 น. และ 18:30–19:30 น. (วันที่ 5 และ 6 สิงหาคม ถึง 20:30 น.)" },
  { season: "ธันวาคม–กุมภาพันธ์", open: "7:30–18:00 น.", reserved: "7:30–8:30 น. และ 16:30–17:30 น." },
];

const compareRows = [
  { what: "ค่าใช้จ่าย", self: "พิพิธภัณฑ์ ¥200 ออดิโอไกด์ ¥500", tour: "ราคาทัวร์บน Klook ตรวจสอบว่ารวมค่าเข้าพิพิธภัณฑ์หรือไม่" },
  { what: "คำอธิบาย", self: "ออดิโอไกด์ประมาณ 70 นาที มี 15 ภาษา", tour: "ไกด์ที่ถามคำถามได้" },
  { what: "เวลาที่ใช้", self: "ตามจังหวะของตัวเอง", tour: "2–5 ชั่วโมง ตามแต่ละทัวร์" },
  { what: "อนุสรณ์สถานในสวน", self: "เดินชมเอง หรือร่วมทัวร์อาสาสมัครฟรีในวันที่กำหนด", tour: "อยู่ในเส้นทางเดิน" },
  { what: "คิวเข้าชม", self: "ซื้อตั๋วออนไลน์เพื่อไม่ต้องต่อคิวซื้อตั๋ว", tour: "ตรวจสอบว่าทัวร์จัดการเรื่องตั๋วอย่างไร" },
  { what: "เหมาะกับ", self: "ผู้ที่อยากเข้าชมอย่างสงบด้วยตัวเอง", tour: "ผู้ที่อยากฟังคำอธิบายประวัติศาสตร์และถามคำถาม" },
];

const tourRows = [
  { title: "ทัวร์ประวัติศาสตร์ 2 ชั่วโมง", url: LIST_URL, hours: "2 ชั่วโมง", type: "ไกด์ภาษาอังกฤษ ทัวร์ใหม่ที่มีรีวิวน้อย" },
  { title: "ทัวร์โดมระเบิดปรมาณูและพิพิธภัณฑ์อนุสรณ์สันติภาพ", url: LIST_URL, hours: "3 ชั่วโมง", type: "กรุ๊ปส่วนตัว ภาษาอังกฤษหรือญี่ปุ่น" },
  { title: "ทัวร์เดินเที่ยวเมืองฮิโรชิม่าแบบส่วนตัว 4 ชั่วโมง", url: WALK_URL, hours: "4 ชั่วโมง", type: "ส่วนตัว เพิ่มปราสาทฮิโรชิม่าและสวนชุคเคเอ็น" },
  { title: "ทัวร์ครึ่งวันเมืองฮิโรชิม่า พิพิธภัณฑ์อนุสรณ์สันติภาพ และโดมระเบิดปรมาณู", url: HALF_DAY_URL, hours: "5 ชั่วโมง", type: "แบบกลุ่ม ภาษาอังกฤษและญี่ปุ่น" },
];

const bookingRows = [
  {
    site: "คำตอบ: เฉพาะช่วงขยายเวลาของพิพิธภัณฑ์อนุสรณ์สันติภาพ",
    booking: "ต้องซื้อตั๋วออนไลน์ล่วงหน้าสำหรับ 7:30–8:30 น. และรอบเย็น",
    fee: "พิพิธภัณฑ์ ผู้ใหญ่ ¥200",
    hours: "รอบเย็น 17:30–18:30 น. (กันยายน–พฤศจิกายน) และ 16:30–17:30 น. (ธันวาคม–กุมภาพันธ์)",
  },
  {
    site: "พิพิธภัณฑ์อนุสรณ์สันติภาพ เวลาปกติ",
    booking: "ไม่ต้อง ซื้อได้ที่พิพิธภัณฑ์หรือออนไลน์",
    fee: "ผู้ใหญ่ ¥200 มัธยมปลาย ¥100 มัธยมต้นลงมาฟรี",
    hours: "7:30–19:00 น. (กันยายน–พฤศจิกายน) และ 7:30–18:00 น. (ธันวาคม–กุมภาพันธ์) ปิด 30–31 ธันวาคม และกลางเดือนกุมภาพันธ์",
  },
  {
    site: "หอหลักปราสาทฮิโรชิม่า",
    booking: "ไม่มีอะไรต้องจอง ปิดตั้งแต่มีนาคม 2026",
    fee: "–",
    hours: "ชมได้เฉพาะภายนอก",
  },
  {
    site: "นิโนะมารุ ปราสาทฮิโรชิม่า (อาคารที่บูรณะ)",
    booking: "ไม่ต้อง",
    fee: "ฟรี",
    hours: "9:00–16:30 น. (ตุลาคม–มีนาคม) และ 9:00–17:30 น. (เมษายน–กันยายน) เข้าได้ถึง 30 นาทีก่อนปิด ปิดวันที่ 8 ธันวาคม และ 29–31 ธันวาคม",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "สถานที่อนุสรณ์ในฮิโรชิม่าแห่งไหนที่ต้องซื้อตั๋วล่วงหน้า?",
    a: `มีเพียงพิพิธภัณฑ์อนุสรณ์สันติภาพฮิโรชิม่า และเฉพาะช่วงขยายเวลา การเข้าชมตั้งแต่ 7:30 ถึง 8:30 น. และรอบเย็น (17:30–18:30 น. ในเดือนกันยายนถึงพฤศจิกายน และ 16:30–17:30 น. ในเดือนธันวาคมถึงกุมภาพันธ์) ต้องซื้อตั๋วออนไลน์ล่วงหน้า ในเวลาปกติซื้อตั๋ว ¥200 ได้ที่พิพิธภัณฑ์ ตรวจสอบที่ hpmmuseum.jp เมื่อ ${TODAY}`,
  },
  {
    q: "ควรจองทัวร์ปราสาทฮิโรชิม่าล่วงหน้านานแค่ไหน?",
    a: `ปราสาทฮิโรชิม่าไม่มีตั๋วให้จอง หอหลักปิดตั้งแต่มีนาคม 2026 ด้วยเหตุผลด้านความปลอดภัย และชมได้เฉพาะภายนอก ส่วนอาคารนิโนะมารุที่บูรณะแล้วเข้าฟรี เปิด 9:00 ถึง 16:30 น. ในเดือนตุลาคมถึงมีนาคม ทัวร์เดินพร้อมไกด์ที่รวมบริเวณปราสาทจองหลังจากกำหนดวันไปฮิโรชิม่าได้แล้วก็พอ ตรวจสอบที่ hiroshimacastle.jp เมื่อ ${TODAY}`,
  },
  {
    q: "ทัวร์สวนอนุสรณ์สันติภาพฮิโรชิม่าใช้เวลานานเท่าไร?",
    a: `ทัวร์พร้อมไกด์บน Klook ที่พาชมสวนอนุสรณ์สันติภาพ โดมระเบิดปรมาณู และพิพิธภัณฑ์ ใช้เวลา 2 ถึง 5 ชั่วโมง ตรวจสอบเมื่อ ${CHECKED} ดูสิ่งที่รวมอยู่ในหน้าทัวร์`,
  },
  {
    q: "ค่าเข้าพิพิธภัณฑ์อนุสรณ์สันติภาพฮิโรชิม่าเท่าไร?",
    a: `ผู้ใหญ่ ¥200 นักเรียนมัธยมปลาย ¥100 และนักเรียนมัธยมต้นลงมาเข้าฟรี ผู้ที่อายุ 65 ปีขึ้นไปจ่าย ¥100 เมื่อแสดงพาสปอร์ต ตรวจสอบที่เว็บไซต์ทางการของพิพิธภัณฑ์เมื่อ ${TODAY}`,
  },
  {
    q: "พิพิธภัณฑ์อนุสรณ์สันติภาพเปิดและปิดกี่โมง?",
    a: `เปิด 7:30 น. ตลอดปี ปิด 19:00 น. ในเดือนมีนาคมถึงกรกฎาคมและกันยายนถึงพฤศจิกายน ปิด 18:00 น. ในเดือนธันวาคมถึงกุมภาพันธ์ และปิด 20:00 น. ในเดือนสิงหาคม (วันที่ 5 และ 6 สิงหาคม ปิด 21:00 น.) เข้าได้ถึง 30 นาทีก่อนปิด ปิดวันที่ 30 และ 31 ธันวาคม และช่วงกลางเดือนกุมภาพันธ์ ตรวจสอบเมื่อ ${TODAY}`,
  },
];

/** Thai copy per English trip-prep item, in the English order. */
const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "ตั๋วชินคันเซ็น โตเกียว → ฮิโรชิม่า",
    ctaLabel: "ดูชินคันเซ็น โตเกียว → ฮิโรชิม่า →",
    why: "การเดินทางถึงในช่วงเช้าทำให้เข้าสวนได้ก่อนช่วงที่พิพิธภัณฑ์คนเยอะที่สุด",
  },
  {
    label: "โรงแรมใกล้สวนอนุสรณ์สันติภาพ",
    ctaLabel: "ดูโรงแรมใกล้เคียงบน Klook →",
    why: "การพักในระยะเดินถึงทำให้ใช้รอบเช้าที่ต้องซื้อตั๋วล่วงหน้าตั้งแต่ 7:30 น. ได้ ซึ่งผู้ที่เดินทางมาถึงในวันเดียวกันไปไม่ทัน",
  },
  {
    label: "ทัวร์ฮิโรชิม่าและมิยาจิมะ 1 วัน รวมเรือเฟอร์รี",
    ctaLabel: "ดูทัวร์มิยาจิมะ 1 วัน →",
    why: "สำหรับวันถัดไป หรือวันที่เริ่มเช้ากว่า ค่าเรือเฟอร์รีรวมอยู่ในการจองแล้ว",
  },
  {
    why: "ตั๋วออนไลน์ของพิพิธภัณฑ์ส่งมาเป็นบาร์โค้ดทางอีเมล และกล้องถ่ายทอดสดคิวก็อยู่บนเว็บไซต์ จึงควรมีอินเทอร์เน็ตมือถือก่อนถึงทางเข้า",
  },
];

const tripPrepItems: KlookTripPrepItem[] = hiroshimaPeaceSameDayPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_TH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(hiroshimaPeaceHalfDayTour, LOCALE, {
    title: "ทัวร์ครึ่งวันเมืองฮิโรชิม่า พิพิธภัณฑ์อนุสรณ์สันติภาพ และโดมระเบิดปรมาณู",
    desc: "ทัวร์แบบกลุ่ม 5 ชั่วโมง ภาษาอังกฤษและญี่ปุ่น พบไกด์ที่ถือป้าย Magical Trip Tour",
  }),
  withKlookLocale(hiroshimaPrivateWalkingTour, LOCALE, {
    title: "ทัวร์เดินเที่ยวเมืองฮิโรชิม่าแบบส่วนตัว 4 ชั่วโมง",
    desc: "ทัวร์เดินแบบส่วนตัวผ่านโดมระเบิดปรมาณู ปราสาทฮิโรชิม่า และสวนชุคเคเอ็น",
  }),
  withKlookLocale(hiroshimaPeaceMiyajimaBusTour, LOCALE, {
    title: "ทัวร์รถบัส 1 วัน พิพิธภัณฑ์อนุสรณ์สันติภาพฮิโรชิม่าและมิยาจิมะ",
    desc: "พิพิธภัณฑ์และศาลเจ้าอิสึกุชิมะในวันเดียวด้วยรถบัส หน้าทัวร์ระบุว่าคืนเงินเต็มจำนวนเมื่อยกเลิกก่อน 24 ชั่วโมง",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ทัวร์สวนอนุสรณ์สันติภาพฮิโรชิม่า" }];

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

export default function ThHiroshimaPeaceMemorialToursPage({ updated }: { updated: PageUpdated }) {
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
            วิธีเข้าชมสวนอนุสรณ์สันติภาพ โดมระเบิดปรมาณู และพิพิธภัณฑ์ ทั้งแบบมีไกด์และเที่ยวเอง
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "เวลาเปิดและค่าเข้าทางการ", "เทียบทัวร์กับเที่ยวเอง", "พาเด็กไปเที่ยว"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>พิพิธภัณฑ์อนุสรณ์สันติภาพฮิโรชิม่าค่าเข้าผู้ใหญ่ ¥200 เปิด 7:30 น. และต้องซื้อตั๋วออนไลน์ล่วงหน้าเฉพาะรอบ 7:30–8:30 น. กับรอบเย็น (16:30–17:30 น. ในเดือนธันวาคมถึงกุมภาพันธ์)</strong> ในเวลาปกติขายตั๋วที่พิพิธภัณฑ์ สวนอนุสรณ์สันติภาพและโดมระเบิดปรมาณูเข้าฟรีโดยไม่ต้องจอง และทัวร์สวนอนุสรณ์สันติภาพฮิโรชิม่าพร้อมไกด์บน Klook ใช้เวลา <strong>2 ถึง 5 ชั่วโมง</strong> หอหลักของปราสาทฮิโรชิม่าปิดตั้งแต่มีนาคม 2026 จึงไม่มีตั๋วปราสาทให้จอง ตรวจสอบที่ hpmmuseum.jp และ hiroshimacastle.jp เมื่อ {TODAY}
          </p>
          <h2 className={styles.sectionTitle}>สถานที่อนุสรณ์ในฮิโรชิม่าแห่งไหนที่ต้องซื้อตั๋วล่วงหน้า?</h2>
          <p className={styles.bodyText}>
            มีเพียงพิพิธภัณฑ์อนุสรณ์สันติภาพ และเฉพาะช่วงขยายเวลา การเข้าชมตั้งแต่ 7:30 ถึง 8:30 น. และรอบเย็น (17:30–18:30 น. ในเดือนกันยายนถึงพฤศจิกายน และ 16:30–17:30 น. ในเดือนธันวาคมถึงกุมภาพันธ์) ต้องซื้อตั๋วออนไลน์ล่วงหน้า ในเวลาปกติซื้อตั๋ว ¥200 ได้ที่พิพิธภัณฑ์ ส่วนสวนอนุสรณ์สันติภาพและโดมระเบิดปรมาณูอยู่กลางแจ้งและไม่ต้องจอง ตรวจสอบที่ hpmmuseum.jp เมื่อ {TODAY}
          </p>
          <h2 className={styles.sectionTitle}>ควรจองทัวร์ปราสาทฮิโรชิม่าล่วงหน้านานแค่ไหน?</h2>
          <p className={styles.bodyText}>
            ที่ตัวปราสาทไม่มีอะไรต้องจอง เว็บไซต์ทางการระบุว่าหอหลักปิดในเดือนมีนาคม 2026 เพราะคอนกรีตเสื่อมสภาพและสิ่งอำนวยความสะดวกเก่า และชมได้เฉพาะภายนอก ส่วนอาคารนิโนะมารุที่บูรณะแล้วยังเปิดให้เข้าฟรี เวลา 9:00–16:30 น. ในเดือนตุลาคมถึงมีนาคม (เข้าได้ถึง 30 นาทีก่อนปิด) ทัวร์เดินพร้อมไกด์ที่รวมบริเวณปราสาทจองหลังจากกำหนดวันไปฮิโรชิม่าได้แล้วก็พอ ตรวจสอบว่าเส้นทางทัวร์ไม่ได้ระบุว่าจะเข้าชมภายในหอหลัก
          </p>
          <Table
            head={["สถานที่", "ต้องจองล่วงหน้าไหม?", "ค่าเข้า", "เวลาเปิด"]}
            rows={bookingRows.map((r) => [r.site, r.booking, r.fee, r.hours])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED_ISO} แหล่งข้อมูลทางการ:{" "}
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp (เวลาเปิดและค่าเข้า)</a>{" "}
            และ{" "}
            <a href="https://hiroshimacastle.jp/" target="_blank" rel="noopener noreferrer" style={LINK}>hiroshimacastle.jp</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={WALK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูทัวร์เดินที่รวมบริเวณปราสาท →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ทัวร์พร้อมไกด์</p>
                <p className={styles.verdictStatValue}>2–5 ชั่วโมง</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>พิพิธภัณฑ์ ผู้ใหญ่</p>
                <p className={styles.verdictStatValue}>¥200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาเปิด</p>
                <p className={styles.verdictStatValue}>7:30 น. ตลอดปี</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ช่วงคนเยอะที่สุด</p>
                <p className={styles.verdictStatValue}>ประมาณ 11:00–15:00 น.</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ไม่จำเป็นต้องมีไกด์ แต่ไกด์ให้ข้อมูลเบื้องหลังที่ป้ายคำอธิบายไม่ได้บอก เลือกไกด์ถ้าอยากฟังคำอธิบายและถามคำถาม หรือเลือกออดิโอไกด์ ¥500 ถ้าอยากเข้าชมอย่างสงบ
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              ถ้าค้างคืน{" "}
              <Link href="/guides/attractions/hiroshima-2-day-itinerary" hrefLang="en">แผนเที่ยวฮิโรชิม่า 2 วัน (ภาษาอังกฤษ)</Link>{" "}
              จัดสวนและพิพิธภัณฑ์ไว้วันแรก และมิยาจิมะไว้วันที่สอง
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={HALF_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูทัวร์พร้อมไกด์ →
              </KlookLink>
              <KlookLink href={LIST_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                ดูทัวร์ทั้งหมดบน Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ไกด์</span>
          <h2 className={styles.sectionTitle}>ต้องมีไกด์ที่สวนอนุสรณ์สันติภาพฮิโรชิม่าไหม?</h2>
          <p className={styles.bodyText}>
            ไม่ต้อง สวนเดินชมได้อิสระ และพิพิธภัณฑ์มีคำอธิบายที่เข้าใจง่าย แต่ไกด์ช่วยเชื่อมโยงอนุสรณ์สถาน โดม และนิทรรศการเข้าด้วยกัน การฟังคำอธิบายมี 3 วิธี
          </p>
          <ul className={styles.bodyText}>
            <li><strong>ไกด์แบบเสียเงิน:</strong> จองบน Klook ใช้เวลา 2 ถึง 5 ชั่วโมง</li>
            <li><strong>ออดิโอไกด์ของพิพิธภัณฑ์:</strong> ¥500 ประมาณ 70 นาที มี 15 ภาษา ยืมได้ที่เคาน์เตอร์ชั้น 1 อาคารตะวันออก</li>
            <li><strong>ไกด์อาสาสมัครฟรี:</strong> ทัวร์ในสวนเวลา 10:45–12:15 น. และ 14:00–15:30 น. รับได้สูงสุด 10 คน ใครมาก่อนได้ก่อน ลงทะเบียนที่โต๊ะชั้น 1 อาคารตะวันออกได้ตั้งแต่ 15 นาทีก่อนเริ่ม จองล่วงหน้าไม่ได้</li>
          </ul>
          <p className={styles.bodyText}>
            ทัวร์อาสาสมัครไม่มีในเดือนกรกฎาคมถึงกันยายน วันที่ประกาศเตือนภัยโรคลมแดด วันที่ 1–3 มกราคม วันที่ 6 สิงหาคม และวันที่ 29 ธันวาคม ส่วนทัวร์ภายในพิพิธภัณฑ์งดให้บริการ นี่คือตารางที่ตรวจสอบเมื่อ {CHECKED} โปรดสอบถามที่พิพิธภัณฑ์อีกครั้ง
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ทัวร์</span>
          <h2 className={styles.sectionTitle}>ควรจองทัวร์สวนอนุสรณ์สันติภาพฮิโรชิม่าแบบไหน?</h2>
          <p className={styles.bodyText}>
            เลือกตามระยะเวลา 2 หรือ 3 ชั่วโมงเหมาะกับการแวะระหว่างต่อรถไฟ ส่วน 5 ชั่วโมงมีเวลาเข้าชมภายในพิพิธภัณฑ์ ตรวจสอบว่ารวมค่าเข้าพิพิธภัณฑ์หรือไม่ก่อนจอง ข้อมูลทัวร์ตรวจสอบบน Klook เมื่อ {CHECKED}
          </p>
          <Table
            head={["ทัวร์", "ระยะเวลา", "ประเภท"]}
            rows={tourRows.map((r) => [
              <KlookLink key={r.title} href={r.url} target="_blank" rel={KLOOK_REL} style={LINK}>
                {r.title}
              </KlookLink>,
              r.hours,
              r.type,
            ])}
          />
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            แถว 2 ชั่วโมงและ 3 ชั่วโมงลิงก์ไปที่รายการทัวร์ของพิพิธภัณฑ์บน Klook เงื่อนไขการยกเลิกต่างกันในแต่ละทัวร์ จึงควรอ่านก่อนชำระเงิน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>ทัวร์ดีกว่าเที่ยวเองไหม?</h2>
          <p className={styles.bodyText}>
            ทัวร์ดีกว่าถ้าต้องการความเข้าใจ ส่วนเที่ยวเองดีกว่าถ้าต้องการประหยัดเวลาและความสงบ พิพิธภัณฑ์ค่าเข้า ¥200 เที่ยวเองได้ไม่ยาก
          </p>
          <Table head={["", "เที่ยวเอง", "ทัวร์พร้อมไกด์"]} rows={compareRows.map((r) => [r.what, r.self, r.tour])} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ค่าเข้าพิพิธภัณฑ์อนุสรณ์สันติภาพฮิโรชิม่าเท่าไร?</h2>
          <p className={styles.bodyText}>
            ผู้ใหญ่ ¥200 และนักเรียนมัธยมต้นลงมาเข้าฟรี
          </p>
          <Table
            head={["ผู้เข้าชม", "ค่าเข้า", `ราคากลุ่ม (ตรวจสอบเมื่อ ${TODAY})`]}
            rows={feeRows.map((r) => [r.who, r.fee, r.group])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {LAST_CHECKED_ISO} ที่{" "}
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp (เวลาเปิดและค่าเข้า)</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={MUSEUM_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋วพิพิธภัณฑ์บน Klook →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="จองสำหรับทริปเดียวกัน"
          heading="ไปฮิโรชิม่าควรจองอะไรอีกบ้าง?"
          intro="ตั๋วพิพิธภัณฑ์เป็นแค่ส่วนเล็ก ๆ ของการเที่ยว ส่วนที่เหลือของทริปต้องใช้สิ่งเหล่านี้"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลาเปิด</span>
          <h2 className={styles.sectionTitle}>พิพิธภัณฑ์อนุสรณ์สันติภาพเปิดกี่โมง?</h2>
          <p className={styles.bodyText}>
            เปิด 7:30 น. ตลอดปี และปิดระหว่าง 18:00 ถึง 20:00 น. ตามฤดูกาล ชั่วโมงแรกและชั่วโมงสุดท้ายต้องซื้อตั๋วออนไลน์ล่วงหน้า เข้าได้ถึง 30 นาทีก่อนปิด
          </p>
          <Table
            head={["ช่วงเวลา", "เวลาเปิด", `เฉพาะตั๋วออนไลน์ (ตรวจสอบเมื่อ ${TODAY})`]}
            rows={hoursRows.map((r) => [r.season, r.open, r.reserved])}
          />
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            ปิดวันที่ 30 และ 31 ธันวาคม และวันที่ 15 ถึง 20 กุมภาพันธ์ 2027 เพื่อเปลี่ยนนิทรรศการ (ตรวจสอบวันปิดเมื่อ {CHECKED}) ตรวจสอบล่าสุด: {LAST_CHECKED_ISO} ที่{" "}
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp (เวลาเปิดและค่าเข้า)</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องซื้อตั๋วพิพิธภัณฑ์อนุสรณ์สันติภาพล่วงหน้าไหม?</h2>
          <p className={styles.bodyText}>
            รอบเช้าและรอบเย็นที่กำหนดไว้ต้องซื้อล่วงหน้า ในเวลาปกติจะซื้อล่วงหน้าหรือไม่ก็ได้ แต่พิพิธภัณฑ์แจ้งว่าในช่วงคนเยอะที่สุด ประมาณ 11:00 ถึง 15:00 น. อาจต้องรอซื้อตั๋วนาน และแนะนำให้ซื้อออนไลน์
          </p>
          <ul className={styles.bodyText}>
            <li><strong>วิธีซื้อ:</strong> เลือกรอบเวลาออนไลน์ ชำระเงิน แล้วแสดงบาร์โค้ดที่พิพิธภัณฑ์ส่งมาทางอีเมล</li>
            <li><strong>ซื้อล่วงหน้าได้นานแค่ไหน:</strong> สูงสุด 90 วัน ตามประกาศของพิพิธภัณฑ์ปี 2024</li>
            <li><strong>สิ่งที่ไม่รับประกัน:</strong> อาจจำกัดการเข้าชมเมื่อคนเยอะ ตั๋วออนไลน์ไม่ได้กำหนดเวลาเข้าที่แน่นอน และตั๋วออนไลน์อาจขายหมดก่อนเวลาเข้าชมรอบสุดท้าย</li>
            <li><strong>วันที่คนเยอะที่สุด:</strong> ช่วงโอบ้ง 8–16 สิงหาคม 2026 เข้าได้เฉพาะผู้ที่มีตั๋วออนไลน์ และจำกัด 1,000 คนต่อชั่วโมง ถ้าไปเดือนสิงหาคมหรือช่วงวันหยุด ตรวจสอบว่ามีประกาศลักษณะเดียวกันหรือไม่</li>
            <li><strong>ในวันที่ไป:</strong> <a href="https://hpmmuseum.jp/modules/info/index.php?action=PageView&page_id=443&lang=eng" target="_blank" rel="noopener noreferrer" style={LINK}>กล้องถ่ายทอดสด</a> ของพิพิธภัณฑ์แสดงทางเข้าและคิว</li>
          </ul>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลาที่ใช้</span>
          <h2 className={styles.sectionTitle}>ต้องใช้เวลาที่พิพิธภัณฑ์อนุสรณ์สันติภาพฮิโรชิม่านานแค่ไหน?</h2>
          <p className={styles.bodyText}>
            เผื่อเวลาประมาณ 2 ชั่วโมงสำหรับพิพิธภัณฑ์ และอีก 1 ชั่วโมงสำหรับสวน ออดิโอไกด์อย่างเดียวใช้เวลาประมาณ 70 นาที เวลาเหล่านี้เป็นการประมาณของเรา ไม่ใช่ของพิพิธภัณฑ์ ภายในโปรดรักษาความเงียบ ห้ามนำกระเป๋าใบใหญ่เข้า (ล็อกเกอร์หยอดเหรียญอยู่ชั้น 1 อาคารตะวันออก) ถ่ายรูปส่วนตัวได้ถ้าไม่ใช้แฟลช และห้ามใช้ขาตั้งกล้องและไม้เซลฟี่
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>พาเด็กไป</span>
          <h2 className={styles.sectionTitle}>พาเด็กเข้าชมพิพิธภัณฑ์ได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ แหล่งข้อมูลทางการที่ตรวจสอบไม่ได้กำหนดอายุขั้นต่ำ และพิพิธภัณฑ์มีสิ่งอำนวยความสะดวกสำหรับครอบครัวที่มีเด็กเล็ก แต่พิพิธภัณฑ์แสดงผลกระทบของระเบิดโดยตรง ภาพวาดของผู้รอดชีวิตบนเว็บไซต์มีภาพผู้บาดเจ็บและผู้เสียชีวิต และทัวร์หนึ่งบน Klook แจ้งว่าภาพบางส่วนอาจทำให้เด็กเล็กไม่สบายใจ
          </p>
          <ul className={styles.bodyText}>
            <li>นักเรียนมัธยมต้นลงมาเข้าฟรี</li>
            <li>ผู้ที่มากับเด็กก่อนวัยเรียนขอเข้าก่อนได้จากเจ้าหน้าที่ที่ทางเข้า</li>
            <li>นำรถเข็นเด็กเข้าได้ และพิพิธภัณฑ์ให้ยืมรถเข็นเด็กฟรี 4 คันที่เคาน์เตอร์ประชาสัมพันธ์</li>
            <li>เจ้าหน้าที่พาไปห้องให้นมได้เมื่อขอ และมีที่เปลี่ยนผ้าอ้อม</li>
            <li>พิพิธภัณฑ์ยังมีเว็บไซต์การศึกษาเรื่องสันติภาพสำหรับเด็ก ซึ่งสร้างจากเรื่องราวของซาดาโกะ</li>
          </ul>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>เดินทางไปสวนอนุสรณ์สันติภาพอย่างไร?</h2>
          <p className={styles.bodyText}>
            จากสถานีฮิโรชิม่าใช้เวลาประมาณ 17 ถึง 25 นาที ตามเส้นทางในหน้าการเดินทางของพิพิธภัณฑ์
          </p>
          <ul className={styles.bodyText}>
            <li><strong>รถรางสาย 2 หรือ 6 ประมาณ 25 นาที:</strong> ลงที่ป้าย Genbaku Domu Mae หรือนั่งสาย 1 ไปลงที่ Fukuro-machi</li>
            <li><strong>รถบัส Hiroshima Bus สาย 24 ประมาณ 20 นาที:</strong> ขึ้นจากทางออกฝั่งใต้ ลงที่ป้าย Heiwa kinen koen</li>
            <li><strong>รถบัสวนรอบเมือง Meipuru-pu ประมาณ 17 นาที:</strong> ขึ้นจากทางออกฝั่งชินคันเซ็น ลงที่ป้าย Heiwa kinen koen</li>
          </ul>
          <p className={styles.bodyText}>
            การเดินทางไปฮิโรชิม่า ดูคู่มือ{" "}
            <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" hrefLang="en" style={LINK}>ชินคันเซ็น โตเกียว ฮิโรชิม่า (ภาษาอังกฤษ)</Link>{" "}
            (มีตารางเทียบรถไฟกับเครื่องบิน) และ{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" hrefLang="en" style={LINK}>ชินคันเซ็น โอซาก้า ฮิโรชิม่า (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>รวมมิยาจิมะ</span>
          <h2 className={styles.sectionTitle}>เที่ยวฮิโรชิม่าและมิยาจิมะในวันเดียวได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ ถ้าออกเดินทางแต่เช้า ชมสวนและพิพิธภัณฑ์ก่อน แล้วนั่งเรือเฟอร์รีประมาณ 10 นาทีไปมิยาจิมะ แผนการเที่ยวอยู่ใน{" "}
            <Link href="/guides/attractions/hiroshima-miyajima-day-trip" hrefLang="en" style={LINK}>คู่มือเที่ยวฮิโรชิม่าและมิยาจิมะ 1 วัน (ภาษาอังกฤษ)</Link>{" "}
            ถ้าไม่อยากจัดการเอง ทัวร์ทั้งสองนี้ไปทั้งสองแห่ง
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูทัวร์รถบัสพิพิธภัณฑ์และมิยาจิมะ →
            </KlookLink>
            <KlookLink href={JOIN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูทัวร์ 1 วันแบบกลุ่ม →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="ทัวร์พร้อมไกด์ในฮิโรชิม่า"
          intro="ทัวร์ที่พาชมสวนและโดม ตรวจสอบจุดนัดพบและสิ่งที่รวมอยู่ก่อนจอง"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/hiroshima-2-day-itinerary", title: "แผนเที่ยวฮิโรชิม่า 2 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "เที่ยวฮิโรชิม่าและมิยาจิมะ 1 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/transport/tokyo-to-hiroshima-shinkansen", title: "ชินคันเซ็น โตเกียว ฮิโรชิม่า (ภาษาอังกฤษ)" },
            { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "ชินคันเซ็น โอซาก้า ฮิโรชิม่า (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "แผนเที่ยวญี่ปุ่น 14 วัน (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: ราคา" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>วางแผนไปสวนในช่วงเช้า</h2>
            <p className={styles.ctaBannerDesc}>
              พิพิธภัณฑ์คนเยอะที่สุดประมาณ 11:00 ถึง 15:00 น. การไปช่วงเช้าหรือพักใกล้ ๆ จึงช่วยได้
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={HALF_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูทัวร์พร้อมไกด์ →
              </KlookLink>
              <KlookLink href={PARK_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                โรงแรมใกล้สวน →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
