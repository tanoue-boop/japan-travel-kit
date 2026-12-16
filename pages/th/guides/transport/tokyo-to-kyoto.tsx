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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { kyotoArrivalShinkansenPrep, shinkansenTokyoKyoto, tokyoToKyotoTripPrep } from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ShinkansenWhereToBuy, { JbtButton } from "../../../../components/ShinkansenWhereToBuy";

// Mirrors the English page (/guides/transport/tokyo-to-kyoto) section by section as of
// 2026-12-01 (task jtk-20261201-TR02): same sections, tables, FAQ (8) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: ชินคันเซ็น โตเกียว เกียวโต — the word order Thai results use for this route
// (ekitan.com/th tokyo-to-kyoto-shinkansen, shinkansentickets.net/th); the H1 adds โตเกียว ไป เกียวโต.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/tokyo-to-kyoto";
const TITLE = "ชินคันเซ็น โตเกียว เกียวโต 2026: ราคา";
const H1 = "โตเกียวไปเกียวโต 2026: ชินคันเซ็น ราคา เวลาเดินทาง และวิธีที่ถูกที่สุด";
const DESC =
  "ชินคันเซ็น โตเกียว เกียวโต: โนโซมิ ¥13,970 ราว 2 ชม. 15 นาที รถบัสกลางคืนเริ่ม ¥2,500";

const CHECKED = dateLabel("2026-11-07", LOCALE);

const NOZOMI_RESERVED = "¥13,970";
const HIKARI_RESERVED = "¥13,650";
const NON_RESERVED = "¥13,320";
const NOZOMI_GREEN = "¥18,840";
const HIKARI_GREEN = "¥18,520";
const NOZOMI_TICKET = "¥4,960";
const BUS_FROM = "¥2,500";
const ROUND_TRIP_NOZOMI = "¥27,940";
const ROUND_TRIP_HIKARI = "¥27,300";

const SMARTEX_SOURCE = `ตารางค่าโดยสาร smartEX (ฉบับ 1 เมษายน 2025) ตรวจสอบเมื่อ ${CHECKED}`;

const SHINKANSEN_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const JR_PASS_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F",
  LOCALE,
);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const optionsTable = [
  {
    option: "ชินคันเซ็นโนโซมิ (Nozomi)",
    time: "ราว 2 ชม. 15 นาที",
    price: `แบบระบุที่นั่ง ${NOZOMI_RESERVED}`,
    best: "นักท่องเที่ยวส่วนใหญ่ เป็นขบวนที่เร็วที่สุดและแพงกว่าฮิคาริเพียง ¥320",
    source: `เวลา: JR Central Tours ค่าโดยสาร: ${SMARTEX_SOURCE}`,
  },
  {
    option: "ชินคันเซ็นฮิคาริ (Hikari)",
    time: "ราว 2 ชม. 40 นาที",
    price: `แบบระบุที่นั่ง ${HIKARI_RESERVED}`,
    best: "ผู้ถือ JR Pass ซึ่งนั่งได้โดยไม่ต้องจ่ายเพิ่ม",
    source: `เวลา: JR Central Tours ค่าโดยสาร: ${SMARTEX_SOURCE}`,
  },
  {
    option: "ชินคันเซ็นโคดามะ (Kodama)",
    time: "ราว 3 ชม. 40 นาที",
    price: `แบบระบุที่นั่ง ${HIKARI_RESERVED}`,
    best: "ไม่ค่อยคุ้มค่า เพราะราคาเท่ากับฮิคาริแต่ใช้เวลาเดินทางนานกว่า 1 ชั่วโมง",
    source: `เวลา: JR Central Tours ค่าโดยสาร: ${SMARTEX_SOURCE}`,
  },
  {
    option: "รถบัสกลางคืน ที่นั่งแถวละ 4 (Seishun Eco Dream)",
    time: "ราว 7–8 ชั่วโมง",
    price: "¥3,300–¥12,500 หรือ ¥2,500–¥2,900 สำหรับค่าโดยสารราคาพิเศษ Super Tokuwari ซึ่งมีจำนวนที่นั่งจำกัด",
    best: "ค่าโดยสารต่ำที่สุด และประหยัดค่าโรงแรมได้ 1 คืน",
    source: `ค่าโดยสาร: West JR Bus ตรวจสอบเมื่อ ${CHECKED} เวลา: ตารางเดินรถของ JR Bus Kanto (ปรับปรุง 1 เมษายน 2025)`,
  },
  {
    option: "รถบัสกลางคืน ที่นั่งแถวละ 3 (Grand Dream)",
    time: "ราว 7–8 ชั่วโมง",
    price: "¥5,000–¥14,500 หรือ ¥4,400–¥14,000 สำหรับค่าโดยสารราคาพิเศษ Tokuwari ซึ่งมีจำนวนที่นั่งจำกัด",
    best: "เดินทางกลางคืนโดยมีที่นั่งกว้างกว่า",
    source: `ค่าโดยสาร: West JR Bus ตรวจสอบเมื่อ ${CHECKED} เวลา: ตารางเดินรถของ JR Bus Kanto (ปรับปรุง 1 เมษายน 2025)`,
  },
];

const seatTable = [
  { seat: "แบบไม่ระบุที่นั่ง", nozomi: NON_RESERVED, hikari: NON_RESERVED, note: "ไม่รับประกันว่าจะได้ที่นั่ง" },
  { seat: "ตู้โดยสารชั้นปกติ แบบระบุที่นั่ง", nozomi: NOZOMI_RESERVED, hikari: HIKARI_RESERVED, note: "มีที่นั่งที่จองไว้ในขบวนที่เลือก" },
  { seat: "ตู้ Green Car", nozomi: NOZOMI_GREEN, hikari: HIKARI_GREEN, note: "มีเฉพาะแบบระบุที่นั่ง และที่นั่งกว้างกว่า" },
];

const passTable = [
  { days: "7 วัน", agent: "¥53,000", site: "¥50,000" },
  { days: "14 วัน", agent: "¥84,000", site: "¥80,000" },
  { days: "21 วัน", agent: "¥105,000", site: "¥100,000" },
];

const nozomiAllReservedPeriods = [
  "21 – 23 พฤศจิกายน 2026",
  "25 ธันวาคม 2026 – 5 มกราคม 2027",
  "9 – 11 มกราคม 2027",
  "20 – 22 มีนาคม 2027",
];

const faqItems: FaqItem[] = [
  {
    q: "เดินทางจากโตเกียวไปเกียวโตแบบไหนถูกที่สุด?",
    a: `รถบัสระหว่างเมืองเที่ยวกลางคืน West JR Bus ระบุค่าโดยสารราคาพิเศษ Super Tokuwari ซึ่งมีจำนวนที่นั่งจำกัดของ Seishun Eco Dream (ที่นั่งแถวละ 4) ไว้ที่ ¥2,500–¥2,900 และค่าโดยสารปกติของรถบัสเที่ยวเดียวกันที่ ¥3,300–¥12,500 ขึ้นอยู่กับวันที่ ตรวจสอบเมื่อ ${CHECKED} ตั๋วราคาพิเศษมีจำนวนจำกัดและเปลี่ยนแปลงไม่ได้หลังซื้อ`,
  },
  {
    q: "ใช้ JR Pass นั่งชินคันเซ็นไปเกียวโตได้ไหม?",
    a: `ได้ ใช้กับฮิคาริและโคดามะได้โดยไม่ต้องจ่ายเพิ่ม แต่ใช้ JR Pass อย่างเดียวขึ้นโนโซมิไม่ได้ ผู้ถือพาสขึ้นโนโซมิได้โดยซื้อตั๋วพิเศษ ซึ่งโตเกียว–เกียวโตราคา ${NOZOMI_TICKET} ใช้ตั๋ว 1 ใบต่อการเดินทาง 1 เที่ยว และซื้อได้เฉพาะในญี่ปุ่น`,
  },
  {
    q: "ชินคันเซ็นจากโตเกียวไปเกียวโตใช้เวลากี่ชั่วโมง?",
    a: "ตาม JR Central Tours โนโซมิราว 2 ชั่วโมง 15 นาที ฮิคาริราว 2 ชั่วโมง 40 นาที และโคดามะราว 3 ชั่วโมง 40 นาที รถไฟทั้ง 3 ประเภทให้บริการบนเส้นทางโทไคโดชินคันเซ็นเดียวกันโดยไม่ต้องเปลี่ยนขบวน",
  },
  {
    q: "โนโซมิเร็วกว่าฮิคาริไหม?",
    a: `เร็วกว่าราว 25 นาที เพราะจอดแวะสถานีน้อยกว่า บน smartEX แบบระบุที่นั่งของโนโซมิราคา ${NOZOMI_RESERVED} และฮิคาริ ${HIKARI_RESERVED} ต่างกัน ¥320 ผู้ถือ JR Pass ไม่สามารถขึ้นโนโซมิได้หากไม่มีตั๋วพิเศษ`,
  },
  {
    q: "นั่งรถบัสกลางคืนจากโตเกียวไปเกียวโตได้ไหม?",
    a: "ได้ รถบัส Dream ของ JR Bus Kanto และ West JR Bus ออกจากสถานีโตเกียวตอนกลางคืนและถึงฝั่งคาราสุมะของสถานีเกียวโตในเช้าตรู่วันรุ่งขึ้น ตามตารางเดินรถที่ปรับปรุงเมื่อ 1 เมษายน 2025 โตเกียว–เกียวโตใช้เวลาราว 7–8 ชั่วโมง ถึงระหว่าง 05:16–07:02 น. เวลาอาจเปลี่ยน ควรตรวจสอบวันที่เดินทางก่อนจอง",
  },
  {
    q: "ใช้บัตรเครดิตต่างประเทศซื้อตั๋วชินคันเซ็นได้ไหม?",
    a: "ได้ บน smartEX ซึ่งจองได้ทั้งในและนอกญี่ปุ่น รับ Visa, Mastercard, JCB, American Express, Diners Club และ Discover บัตรต้องรองรับ 3-D Secure และบัตรเดบิตหรือบัตรเติมเงินอาจถูกผู้ออกบัตรปฏิเสธ ผู้ออกบัตรอาจเรียกเก็บค่าธรรมเนียมธุรกรรมต่างประเทศ",
  },
  {
    q: "จองชินคันเซ็นโตเกียว–เกียวโตล่วงหน้าได้กี่วัน?",
    a: "smartEX เปิดให้จองตั๋วตั้งแต่เวลา 5:30 น. ล่วงหน้า 1 ปีก่อนวันเดินทาง จนถึง 4 นาทีก่อนรถออก ผู้ถือ JR Pass สามารถจองที่นั่งได้ตั้งแต่เวลา 10:00 น. ล่วงหน้า 1 เดือนก่อนวันเดินทาง",
  },
  {
    q: "ค่าโดยสารชินคันเซ็นโตเกียว–เกียวโตจะขึ้นราคาไหม?",
    a: "ค่าโดยสารโนโซมิแบบระบุที่นั่งจะปรับขึ้น JR Central และ JR West ประกาศเมื่อ 16 ตุลาคม 2026 ว่าค่าโดยสารแบบระบุที่นั่งโตเกียว–เกียวโตจะเพิ่มขึ้น ¥700 สำหรับตั๋วที่ซื้อตั้งแต่ 1 กรกฎาคม 2027 ค่าโดยสารแบบไม่ระบุที่นั่งยังคงเดิม ส่วนค่า Green Car ขึ้นสำหรับการเดินทางตั้งแต่ 15 ธันวาคม 2027",
  },
];

const kyotoArrivalItems = [
  withKlookLocale(kyotoArrivalShinkansenPrep[0], LOCALE, {
    label: "โรงแรมรอบสถานีเกียวโต",
    ctaLabel: "ดูโรงแรมใกล้สถานีเกียวโตบน Klook →",
    why: "ชินคันเซ็นจอดที่สถานีนี้ จึงฝากกระเป๋าได้ภายในไม่กี่นาทีหลังลงจากรถไฟ",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[1], LOCALE, {
    label: "โรงแรมย่านชิโจ-คาวารามาจิ",
    ctaLabel: "ดูโรงแรมย่านชิโจ-คาวารามาจิบน Klook →",
    why: "เหมาะกว่าสำหรับผู้ที่อยากไปร้านอาหารและเที่ยวย่านกิออนในช่วงเย็น มากกว่าการขึ้นรถไฟแต่เช้า",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[2], LOCALE, {
    label: "ทัวร์รถบัสเที่ยวสถานที่ยอดนิยมในเกียวโต 1 วัน",
    ctaLabel: "ดูทัวร์รถบัสเกียวโต →",
    why: "วัดคินคะคุจิ ศาลเจ้าฟุชิมิอินาริ และอาราชิยามะอยู่คนละฝั่งของเมือง การเที่ยวกับทัวร์พร้อมไกด์จึงช่วยให้ไม่ต้องวางแผนการเดินทางระหว่างสถานที่แต่ละแห่งด้วยตัวเอง",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[3], LOCALE, {
    label: "ทัวร์เกียวโตและนารา 1 วัน (วัดคิโยมิซุเดระ ฟุชิมิอินาริ และสวนนารา)",
    ctaLabel: "ดูทัวร์เกียวโต–นารา →",
    why: "เที่ยววัดคิโยมิซุเดระ ศาลเจ้าฟุชิมิอินาริ และสวนนาราได้ในทัวร์เดียว เหมาะสำหรับวันแรกที่มีเวลาเที่ยวเต็มวันหลังเดินทางถึงเกียวโต",
  }),
];

const tripPrepItems = [
  withKlookLocale(tokyoToKyotoTripPrep[0], LOCALE, {
    label: "ตั๋วชินคันเซ็นโตเกียว → เกียวโต",
    ctaLabel: "ดูตั๋วโตเกียว → เกียวโต →",
    why: "ขายตามวันที่และประเภทที่นั่ง จึงเลือกขบวนและจองที่นั่ง E สำหรับชมภูเขาไฟฟูจิได้ก่อนเดินทาง",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[1], LOCALE, {
    label: "โรงแรมรอบสถานีเกียวโต",
    ctaLabel: "ดูโรงแรมใกล้สถานีเกียวโตบน Klook →",
    why: "ชินคันเซ็นจอดที่นี่และรถบัสกลางคืนก็จอดให้ผู้โดยสารลงที่นี่เช่นกัน จึงฝากกระเป๋าได้ภายในไม่กี่นาที",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[2], LOCALE, {
    label: "โรงแรมย่านชิโจ-คาวารามาจิ",
    ctaLabel: "ดูโรงแรมย่านชิโจ-คาวารามาจิบน Klook →",
    why: "เหมาะกว่าสำหรับผู้ที่อยากไปร้านอาหารและเที่ยวย่านกิออนในช่วงเย็น มากกว่าการขึ้นรถไฟแต่เช้า",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[3], LOCALE, {
    label: "ทัวร์เดินเท้ากลุ่มเล็กศาลเจ้าฟุชิมิอินาริ เกียวโต",
    ctaLabel: "ดูทัวร์เดินเท้าฟุชิมิอินาริ →",
    why: "นั่งรถไฟ JR จากสถานีเกียวโตไม่นาน จึงเป็นทัวร์ครึ่งวันพร้อมไกด์ที่จัดให้เข้ากับเวลาเดินทางถึงเกียวโตได้ง่ายที่สุด",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[4], LOCALE, {
    label: "ทัวร์เดินชมป่าไผ่อาราชิยามะยามเช้า",
    ctaLabel: "ดูทัวร์เดินเท้าอาราชิยามะ →",
    why: "เริ่มแต่เช้า จึงควรจองสำหรับช่วงเช้าของวันแรกที่มีเวลาเที่ยวเต็มวัน ไม่ใช่วันเดินทางถึงเกียวโต",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[5], LOCALE, {
    label: "ทัวร์รถบัสเที่ยวสถานที่ยอดนิยมในเกียวโต 1 วัน",
    ctaLabel: "ดูทัวร์รถบัสเกียวโต →",
    why: "วัดคินคะคุจิ ศาลเจ้าฟุชิมิอินาริ และอาราชิยามะอยู่คนละฝั่งของเมือง การเที่ยวกับทัวร์พร้อมไกด์จึงช่วยให้ไม่ต้องวางแผนการเดินทางระหว่างสถานที่แต่ละแห่งด้วยตัวเอง",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[6], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดูแพ็กเกจ eSIM บน Klook →",
    why: "แผนที่แบบเรียลไทม์และตั๋ว QR จำเป็นต้องมีอินเทอร์เน็ตมือถือตั้งแต่ลงรถไฟที่สถานีเกียวโต",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "โตเกียวไปเกียวโต" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThTokyoToKyotoPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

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
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            ควรจองขบวนและที่นั่งแบบไหน จองเมื่อไร และควรเตรียมอะไรไว้ก่อนเดินทางถึงเกียวโต
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ค่าโดยสาร JR และรถบัสพร้อมวันที่ตรวจสอบ", "ที่นั่งชมภูเขาไฟฟูจิ", "สิ่งที่ควรจอง"].map((t) => (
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
            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>โตเกียว → เกียวโต</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เร็วที่สุด</p>
                <p className={styles.verdictStatValue}>โนโซมิ ราว 2 ชม. 15 นาที {NOZOMI_RESERVED}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ถูกที่สุด</p>
                <p className={styles.verdictStatValue}>รถบัสกลางคืน เริ่ม {BUS_FROM}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR Pass</p>
                <p className={styles.verdictStatValue}>7 วัน ¥53,000 ไม่คุ้มค่าถ้าใช้แค่ไปกลับ</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>โตเกียวไปเกียวโต</strong>ด้วยชินคันเซ็นโนโซมิใช้เวลา<strong>ราว 2 ชั่วโมง 15 นาที</strong> และตั๋วเที่ยวเดียวแบบระบุที่นั่งผ่าน
              smartEX ของ JR ราคา <strong>{NOZOMI_RESERVED}</strong> (ผู้ใหญ่ ช่วงปกติ ตรวจสอบเมื่อ {CHECKED}) วิธีที่ถูกที่สุดคือรถบัสระหว่างเมืองเที่ยวกลางคืน
              <strong> เริ่ม {BUS_FROM}</strong> ซึ่งเป็นค่าโดยสารราคาพิเศษต่ำสุดของ West JR Bus โดยมีจำนวนที่นั่งจำกัด ส่วน JR Pass 7 วันราคา <strong>¥53,000</strong>{" "}
              เมื่อซื้อจากตัวแทนในต่างประเทศ จึงไม่คุ้มหากใช้เพียงเดินทางไปกลับระหว่างโตเกียวกับเกียวโต เพราะตั๋วไปกลับที่จองผ่าน smartEX มีราคารวม {ROUND_TRIP_NOZOMI} คู่มือนี้อธิบายการเดินทางจากโตเกียวไปทางตะวันตก
              ส่วนขากลับที่ออกจากสถานีเกียวโต ดูคู่มือ{" "}
              <Link href="/th/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
                ชินคันเซ็นจากเกียวโตไปโตเกียว
              </Link>
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูตั๋วโตเกียว → เกียวโต →
              </KlookLink>
              <JbtButton route="tokyoKyoto" locale="th" />
              <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูราคา JR Pass บน Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="จองพร้อมตั๋วรถไฟ"
          heading="สิ่งที่ควรจองในเกียวโตพร้อมกับตั๋วรถไฟ"
          intro="การเดินทางด้วยรถไฟของคุณสิ้นสุดที่สถานีเกียวโต ควรจองโรงแรมในเกียวโตและทัวร์พร้อมไกด์สำหรับเที่ยวชมสถานที่ต่าง ๆ ที่กระจายอยู่ทั่วเมือง ควบคู่ไปกับการจองตั๋วรถไฟ"
          items={kyotoArrivalItems}
        />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>เดินทางจากโตเกียวไปเกียวโตแบบไหนดีที่สุด?</h2>
          <p className={styles.bodyText}>
            สำหรับนักท่องเที่ยวส่วนใหญ่ ตัวเลือกที่ดีที่สุดคือชินคันเซ็นโนโซมิแบบระบุที่นั่ง เป็นขบวนที่เร็วที่สุด ไม่ต้องเปลี่ยนขบวน และแพงกว่าฮิคาริเพียง ¥320
            ถ้ามี JR Pass ให้นั่งฮิคาริ และหากต้องการประหยัดค่าเดินทางมากกว่าการนอนหลับสบาย 1 คืน ให้เลือกรถบัสกลางคืน ราคาทั้งหมดเป็นค่าโดยสารเที่ยวเดียวสำหรับผู้ใหญ่ 1 คน
            ตรวจสอบเมื่อ {CHECKED}
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ตัวเลือก", "เวลา", "ราคา", "เหมาะกับ", "แหล่งข้อมูลและวันที่ตรวจสอบ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {optionsTable.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td className={styles.ftEsim}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td className={styles.tdBestFor}>{row.best}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ราคาอาจเปลี่ยนแปลง ควรตรวจสอบก่อนซื้อ ตารางนี้ไม่รวมรถไฟธรรมดาและรถเช่า เนื่องจากไม่สามารถยืนยันข้อมูลสำหรับเส้นทางนี้จากผู้ให้บริการได้
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ค่าโดยสารชินคันเซ็น</span>
          <h2 className={styles.sectionTitle}>ชินคันเซ็นโตเกียวไปเกียวโตราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            บน smartEX โนโซมิแบบระบุที่นั่งราคา <strong>{NOZOMI_RESERVED}</strong> และฮิคาริหรือโคดามะ{" "}
            <strong>{HIKARI_RESERVED}</strong> ที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติและ Green Car ถูกลง ¥200 ในช่วงโลว์ซีซัน แพงขึ้น ¥200 ในช่วงไฮซีซัน
            และแพงขึ้น ¥400 ในช่วงที่คนเดินทางมากที่สุด
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ที่นั่ง", "โนโซมิ", "ฮิคาริ / โคดามะ", "สิ่งที่ได้"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seatTable.map((row) => (
                    <tr key={row.seat}>
                      <td className={styles.tdProvider}>{row.seat}</td>
                      <td className={styles.tdPrice}>{row.nozomi}</td>
                      <td className={styles.tdPrice}>{row.hikari}</td>
                      <td className={styles.tdBestFor}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ผู้ใหญ่ เที่ยวเดียว ช่วงปกติ แหล่งข้อมูล: {SMARTEX_SOURCE}
          </p>
          <p className={styles.bodyText}>
            ตั๋วที่ซื้อจากช่องขายตั๋วที่สถานีแพงกว่าเล็กน้อย สำหรับ{" "}
            <Link href="/th/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              ชินคันเซ็นจากโตเกียวไปโอซาก้า
            </Link>{" "}
            JR ระบุค่าโดยสารโนโซมิแบบระบุที่นั่งไว้ที่ ¥14,720 เทียบกับ ¥14,520 บน smartEX จึงควรเผื่อค่าโดยสารเพิ่มราว ¥200 สำหรับเส้นทางไปเกียวโตด้วย JR ไม่ได้เผยแพร่ค่าโดยสารที่สถานีสำหรับโตเกียว–เกียวโตในรูปแบบตาราง
            จึงไม่ได้นำมาแสดงในหน้านี้
          </p>
          <p className={styles.bodyText}>
            <strong>ค่าโดยสารจะเปลี่ยนในปี 2027</strong> JR Central และ JR West ประกาศเมื่อ 16 ตุลาคม 2026 ว่าค่าโดยสารโนโซมิแบบระบุที่นั่งในเส้นทางโตเกียว–เกียวโตจะเพิ่มขึ้น ¥700
            สำหรับตั๋วที่ซื้อตั้งแต่ 1 กรกฎาคม 2027 แบบไม่ระบุที่นั่งราคาเท่าเดิม และค่า Green Car ขึ้นสำหรับการเดินทางตั้งแต่ 15 ธันวาคม 2027
          </p>
          <p className={styles.bodyText}>
            <strong>การใช้บัตรที่ออกในต่างประเทศกับ smartEX</strong> smartEX รับ Visa, Mastercard, JCB, American Express, Diners Club และ Discover
            และจองจากนอกญี่ปุ่นได้ บัตรต้องรองรับ 3-D Secure และบัตรเดบิตหรือบัตรเติมเงินอาจถูกปฏิเสธ ถ้าลงทะเบียนบัตรไม่ได้
            สามารถซื้อตั๋วเส้นทางเดียวกันผ่าน Klook โดยเลือกวันเดินทางและประเภทที่นั่งได้ ตาราง{" "}
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              วิธีซื้อตั๋วชินคันเซ็น (ภาษาอังกฤษ)
            </Link>{" "}
            ในคู่มือชินคันเซ็นเปรียบเทียบ smartEX ช่องขายตั๋วที่สถานี Klook และ JR Pass ในเรื่องการชำระเงิน การเลือกที่นั่ง และการคืนเงิน
          </p>
          <p className={styles.bodyText}>
            จะเดินทางต่อไปไกลกว่านี้?{" "}
            <Link href="/th/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              คู่มือชินคันเซ็นจากโตเกียวไปโอซาก้า
            </Link>{" "}
            อธิบายการเดินทางต่อไปยังโอซาก้า และ{" "}
            <Link href="/th/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              คู่มือชินคันเซ็นจากเกียวโตไปโตเกียว
            </Link>{" "}
            อธิบายการเดินทางขากลับ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เลือกขบวนและที่นั่งบน Klook →
            </KlookLink>
          </div>
          <ShinkansenWhereToBuy route="tokyoKyoto" locale="th" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจองที่นั่ง</span>
          <h2 className={styles.sectionTitle}>ชินคันเซ็นโตเกียวไปเกียวโตต้องจองที่นั่งไหม?</h2>
          <p className={styles.bodyText}>
            ส่วนใหญ่ไม่จำเป็น แต่เราแนะนำให้จอง หน้าค้นหาตั๋วเส้นทางนี้บน Klook แสดงรถไฟ 433 ขบวนในวันที่ 13 พฤศจิกายน 2026 ตั้งแต่ 06:00 ถึง 21:31 น.
            จึงไม่ต้องรอขบวนถัดไปนาน ตั๋วแบบระบุที่นั่งราคา {NOZOMI_RESERVED} แพงกว่าโนโซมิแบบไม่ระบุที่นั่งเพียง ¥650 และ JR Central
            ก็แนะนำให้จองที่นั่งหากต้องการให้มั่นใจว่าจะมีที่นั่ง
          </p>
          <p className={styles.bodyText}>
            ในช่วงวันที่ต่อไปนี้ ต้องซื้อตั๋วแบบระบุที่นั่งหากเดินทางด้วยโนโซมิ โนโซมิให้บริการเฉพาะที่นั่งแบบระบุที่นั่งในทุกตู้โดยสาร มีเพียงฮิคาริและโคดามะที่ยังมีตู้แบบไม่ระบุที่นั่ง ซึ่ง JR Central
            เตือนว่าอาจแน่นมาก ตรวจสอบเมื่อ {CHECKED}:
          </p>
          <ul className={styles.bodyList}>
            {nozomiAllReservedPeriods.map((period) => (
              <li key={period}><strong>{period}</strong></li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            ในวันอื่น ๆ โนโซมิมีที่นั่งแบบไม่ระบุที่นั่งในตู้หมายเลข 1–2 ตู้ 1–5 ของฮิคาริ และตู้ 1–6 กับ 13–16 ของโคดามะ แต่ JR Central
            ระบุว่าอาจเปลี่ยนแปลงได้ ผู้ที่เดินทางพร้อมสัมภาระขนาดใหญ่ต้องจองที่นั่งแบบระบุที่นั่งที่มีพื้นที่วางสัมภาระ ดูรายละเอียดใน{" "}
            <Link href="/th/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              คู่มือชินคันเซ็นจากเกียวโตไปโตเกียว
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>กฎของ JR Pass</span>
          <h2 className={styles.sectionTitle}>ใช้ JR Pass ขึ้นโนโซมิได้ไหม?</h2>
          <p className={styles.bodyText}>
            ใช้ JR Pass อย่างเดียวขึ้นโนโซมิไม่ได้ JR ระบุว่าพาสใช้กับที่นั่งใด ๆ บนโนโซมิและมิซูโฮไม่ได้ จึงควรนั่งฮิคาริหรือโคดามะซึ่งพาสใช้ได้
            และจองที่นั่งบนขบวนเหล่านี้ได้โดยไม่ต้องจ่ายเพิ่ม
          </p>
          <p className={styles.bodyText}>
            ถ้าต้องการนั่งโนโซมิ ให้ซื้อตั๋วพิเศษสำหรับผู้ถือพาส โตเกียวหรือชินางาวะ–เกียวโตราคา <strong>{NOZOMI_TICKET}</strong>{" "}
            เท่ากันทั้ง Green Car แบบระบุที่นั่ง และแบบไม่ระบุที่นั่ง และต้องซื้อตั๋ว 1 ใบต่อการเดินทาง 1 เที่ยว เปิดขาย 1 เดือนก่อนเดินทาง
            และซื้อได้เฉพาะในญี่ปุ่นที่เครื่องขายตั๋ว JR ช่องขายตั๋ว และบริษัทนำเที่ยวบางแห่ง ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>คำนวณความคุ้มค่าของ JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass คุ้มไหมสำหรับโตเกียว–เกียวโต?</h2>
          <p className={styles.bodyText}>
            ไม่คุ้มค่าถ้าใช้แค่ไปกลับโตเกียว–เกียวโต ตั๋วแบบระบุที่นั่ง 2 ใบบน smartEX ราคา {ROUND_TRIP_NOZOMI} สำหรับโนโซมิ หรือ{" "}
            {ROUND_TRIP_HIKARI} สำหรับฮิคาริ ต่ำกว่าพาสที่ถูกที่สุดมาก
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["พาสชั้นปกติ", "ตัวแทนในต่างประเทศ", "เว็บไซต์ทางการ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passTable.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider}>{row.days}</td>
                      <td className={styles.tdPrice}>{row.agent}</td>
                      <td className={styles.tdPrice}>{row.site}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ราคาผู้ใหญ่จาก japanrailpass.net ตรวจสอบเมื่อ {CHECKED} ราคาที่ซื้อผ่านตัวแทนในต่างประเทศเป็นราคาของใบแลกรับ JR Pass (Exchange Order)
          </p>
          <p className={styles.bodyText}>
            JR Pass จะเริ่มคุ้มค่าเมื่อมีการเดินทางด้วยรถไฟเพิ่มอีกหลายเที่ยวภายในสัปดาห์เดียวกัน เช่น ไปฮิโรชิม่าหรือคานาซาวะ{" "}
            <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>
              คู่มือ JR Pass (ภาษาอังกฤษ)
            </Link>{" "}
            ช่วยคำนวณว่า JR Pass คุ้มค่ากับแผนการเดินทางของคุณหรือไม่
          </p>
          <KlookLink
            href={JR_PASS_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-flex" }}
          >
            ซื้อ JR Pass บน Klook →
          </KlookLink>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ตัวเลือกประหยัด</span>
          <h2 className={styles.sectionTitle}>เดินทางจากโตเกียวไปเกียวโตให้ถูกที่สุดต้องทำอย่างไร?</h2>
          <p className={styles.bodyText}>
            นั่งรถบัสระหว่างเมืองเที่ยวกลางคืน <strong>เริ่ม {BUS_FROM}</strong> ซึ่งเป็นราคา Super Tokuwari ของ Seishun Eco Dream (ที่นั่งแถวละ 4)
            ของ West JR Bus ที่นั่งราคานี้มีจำนวนจำกัด ราคานี้สำหรับผู้ใหญ่เท่านั้น และไม่สามารถเปลี่ยนแปลงตั๋วได้หลังจากซื้อแล้ว ค่าโดยสารปกติของรถบัสเที่ยวเดียวกันคือ
            ¥3,300–¥12,500 ขึ้นอยู่กับวันที่
          </p>
          <ul className={styles.bodyList}>
            <li><strong>ผู้ให้บริการ:</strong> JR Bus Kanto และ West JR Bus โดยจำหน่ายตั๋วผ่าน Kousoku Bus Net</li>
            <li><strong>ที่นั่ง:</strong> แถวละ 4 บน Seishun Eco Dream หรือแถวละ 3 บน Grand Dream เริ่ม ¥5,000 (¥4,400 สำหรับตั๋วราคาพิเศษที่มีจำนวนจำกัด)</li>
            <li><strong>รถบัสกลางวัน:</strong> West JR Bus ระบุราคาเริ่ม ¥2,700</li>
            <li><strong>เปิดขายตั๋ว:</strong> โดยปกติเริ่มเวลา 10:00 น. ล่วงหน้า 1 เดือนกับอีก 1 วันก่อนวันเดินทาง</li>
          </ul>
          <p className={styles.bodyText}>
            ตามตารางเดินรถของ JR Bus Kanto ที่ปรับปรุงเมื่อ 1 เมษายน 2025 รถบัสออกจากสถานีโตเกียวระหว่าง 21:50–23:20 น. และถึงฝั่งคาราสุมะของสถานีเกียวโตในช่วง
            05:16–07:02 น. โดยใช้เวลาเดินทางราว 7–8 ชั่วโมง โรงแรมส่วนใหญ่มักยังไม่เปิดให้เช็กอินในช่วงเช้าตรู่ จึงควรวางแผนว่าจะฝากกระเป๋าที่ไหน
            ค่าโดยสารตรวจสอบจาก West JR Bus เมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>วิวระหว่างทาง</span>
          <h2 className={styles.sectionTitle}>ควรนั่งชินคันเซ็นฝั่งไหนจึงจะเห็นภูเขาไฟฟูจิ?</h2>
          <p className={styles.bodyText}>
            ฝั่งขวาเมื่อเดินทางจากโตเกียวไปเกียวโต JR Central แนะนำให้เลือก<strong>ที่นั่ง E ในตู้ชั้นปกติ หรือที่นั่ง D ใน Green Car</strong>{" "}
            และหน้าเว็บไซต์ของ JR Central ที่ให้ข้อมูลเกี่ยวกับภูเขาไฟฟูจิก็ระบุว่ามองเห็นภูเขาไฟฟูจิได้ทางด้านขวา JR Central ระบุด้วยว่าอาจมองไม่เห็นภูเขาไฟฟูจิ ขึ้นอยู่กับสภาพอากาศ
            ตรวจสอบเมื่อ {CHECKED} ต้องจองตั๋วแบบระบุที่นั่งจึงจะเลือกตำแหน่งที่นั่งตามตัวอักษรได้ ตั๋วแบบไม่ระบุที่นั่งจึงไม่รับประกันว่าจะได้นั่งฝั่งที่เห็นภูเขาไฟฟูจิ
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ก่อนถึงเกียวโต</span>
          <h2 className={styles.sectionTitle}>ควรจองอะไรก่อนเดินทางถึงเกียวโต?</h2>
          <p className={styles.bodyText}>
            ควรจองตั๋วรถไฟและโรงแรมสำหรับคืนแรกก่อน จากนั้นจึงจองทัวร์ที่มีเวลาเริ่มต้นแน่นอน โนโซมิจากโตเกียวถึงเกียวโตในราว 2 ชั่วโมง 15 นาที
            ถ้าออกเดินทางตอนเช้าจะมีเวลาว่างทั้งบ่าย ถ้ามาด้วยรถบัสกลางคืน ควรวางแผนเที่ยวช่วงเช้าของวันแรกแบบไม่แน่นจนเกินไป
          </p>
          <p className={styles.bodyText}>
            เลือกย่านที่พักได้ใน{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>
              คู่มือเลือกที่พักในเกียวโต (ภาษาอังกฤษ)
            </Link>{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" style={linkStyle}>
              แผนเที่ยวเกียวโต 3 วัน (ภาษาอังกฤษ)
            </Link>{" "}
            เรียงลำดับสถานที่เที่ยว และ{" "}
            <Link href="/guides/transport/kyoto-transportation" style={linkStyle}>
              คู่มือการเดินทางในเกียวโต (ภาษาอังกฤษ)
            </Link>{" "}
            อธิบายรถบัสและรถไฟ มีแค่วันเดียว? หน้านี้เปรียบเทียบวิธีเดินทาง ส่วน{" "}
            <Link href="/guides/attractions/kyoto-day-trip-from-tokyo" style={linkStyle}>
              คู่มือเที่ยวเกียวโตแบบไปเช้าเย็นกลับจากโตเกียว (ภาษาอังกฤษ)
            </Link>{" "}
            วางแผนการเที่ยว ถ้ามี 5 วันสำหรับทั้งสองเมือง{" "}
            <Link href="/guides/attractions/japan-5-day-itinerary" style={linkStyle}>
              แผนเที่ยวญี่ปุ่น 5 วัน (ภาษาอังกฤษ)
            </Link>{" "}
            แนะนำให้เดินทางด้วยรถไฟในวันที่ 4 หลังจากพักในโตเกียว 3 คืน
          </p>
        </section>

        <KlookTripPrep
          label="วันแรก ๆ ในเกียวโต"
          heading="สิ่งที่ควรจองสำหรับวันแรก ๆ ในเกียวโต"
          intro="รายการที่ควรจอง เรียงตามลำดับการจองสำหรับทริปส่วนใหญ่ ตั๋วรถไฟ โรงแรม ทัวร์มีไกด์ แล้วจึงอินเทอร์เน็ตมือถือ"
          items={tripPrepItems}
        />

        <HotelStayBlock city="kyoto" />

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เคล็ดลับการเดินทาง</span>
          <h2 className={styles.sectionTitle}>เคล็ดลับการเดินทางโตเกียว–เกียวโต</h2>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /><path d="M9 9v.01M9 12v.01M9 15v.01" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>สถานีเกียวโตมีสองฝั่ง</p>
              <p className={styles.whoForDesc}>
                รถบัสกลางคืนของ JR จอดฝั่งคาราสุมะ ส่วนประตูตรวจตั๋วชินคันเซ็นอยู่ฝั่งฮาจิโจ ควรตรวจสอบว่าโรงแรมอยู่ฝั่งไหนก่อนเดินออกจากสถานีพร้อมกระเป๋าสัมภาระ
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>ส่งกระเป๋าล่วงหน้า</p>
              <p className={styles.whoForDesc}>
                ใช้บริการส่งกระเป๋าสัมภาระทักคิวบิน (Takkyubin) ส่งกระเป๋าใบใหญ่จากโรงแรมในโตเกียวไปเกียวโตล่วงหน้า 1 วัน จะได้เดินทางโดยไม่ต้องลากกระเป๋าหนักและไม่ต้องลากกระเป๋าผ่านสถานีที่คนแน่น
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>บัตร IC ใช้กับชินคันเซ็นไม่ได้</p>
              <p className={styles.whoForDesc}>
                ไม่สามารถใช้ Suica หรือ PASMO ชำระค่าโดยสารชินคันเซ็นได้ ต้องซื้อตั๋วชินคันเซ็นแยก ซื้อได้ที่เครื่องขายตั๋ว ช่องขายตั๋ว หรือซื้อออนไลน์ก่อนเดินทาง
              </p>
            </div>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/th/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "ชินคันเซ็น โตเกียว เกียวโต จองตั๋ว 2026: ราคา" },
            { href: "/guides/attractions/kyoto-day-trip-from-tokyo", title: "เที่ยวเกียวโตไปกลับจากโตเกียว: รถไฟ ค่าใช้จ่าย แผนเที่ยว (2026, ภาษาอังกฤษ)" },
            { href: "/guides/attractions/japan-5-day-itinerary", title: "แผนเที่ยวญี่ปุ่น 5 วัน: โตเกียวและเกียวโตรายวัน (2026, ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/tokyo-to-osaka-shinkansen", title: "ชินคันเซ็น โตเกียว โอซาก้า 2026: ราคา" },
            { href: "/th/guides/transport/kyoto-to-tokyo-shinkansen", title: "ชินคันเซ็น เกียวโต โตเกียว 2026: ราคา" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "โตเกียวไปคานาซาวะ (2026): เวลาเดินทางของรถไฟคางายากิ ประเภทที่นั่ง และความคุ้มค่าของพาส (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary", title: "แผนเที่ยวโตเกียว เกียวโต โอซาก้า 7 วัน (2026, ภาษาอังกฤษ)" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "แผนเที่ยวญี่ปุ่น 14 วัน (2026): 2 สัปดาห์รายวัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "ทัวร์เกียวโตและนารา 1 วันจากโอซาก้า (2026, ภาษาอังกฤษ)" },
            { href: "/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: คุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/guides/transport/shinkansen-guide", title: "คู่มือชินคันเซ็น 2026: ตั๋ว พาส และเคล็ดลับ (ภาษาอังกฤษ)" },
            { href: "/guides/transport/kyoto-transportation", title: "การเดินทางในเกียวโต (2026): เส้นทางไปแต่ละที่และค่าโดยสาร (ภาษาอังกฤษ)" },
            { href: "/guides/transport", title: "เปรียบเทียบการเดินทางในญี่ปุ่น (ภาษาอังกฤษ)" },
            { href: "/guides/transport/kyoto-subway-bus-pass", title: "พาสรถไฟใต้ดินและรถบัสเกียวโต 1 วัน คุ้มไหม? (2026, ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>กำลังวางแผนเที่ยวญี่ปุ่นด้วยรถไฟ?</h2>
            <p className={styles.ctaBannerDesc}>
              เปรียบเทียบ JR Pass กับการซื้อตั๋วแยกตามช่วงเส้นทาง และดูว่าพาสคุ้มค่ากับแผนการเดินทางของคุณหรือไม่ โดยอ้างอิงราคาปี 2026 พร้อมตัวอย่างเส้นทางการเดินทางจริง
            </p>
            <Link href="/guides/transport/jr-pass-guide" className={styles.ctaBannerBtn}>
              อ่านคู่มือ JR Pass (ภาษาอังกฤษ) →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
