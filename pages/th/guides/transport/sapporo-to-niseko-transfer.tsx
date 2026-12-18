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
import {
  hokkaidoPrivateCarCharterNiseko,
  japanWinterStayAreas,
  klookEsim,
  nisekoLiftTicketGearDelivery,
  nisekoResortShuttleBus,
  nisekoTransferTripPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import EsimQuickLine from "../../../../components/EsimQuickLine";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import Stay22Map from "../../../../components/Stay22Map";

// Mirrors the English page (/guides/transport/sapporo-to-niseko-transfer) section by section as of
// 2026-12-11 (task jtk-20261211-R07; first mirrored 2026-12-04, task jtk-20261204-TR01): same
// sections, four tables, FAQ (5) and Klook CTAs in the same order. Every fare, time, date and source
// is the English page's (checked 11 Dec 2026, incl. JR Hokkaido fare table 06.pdf and timetable);
// nothing is added. Title term: ซัปโปโรไปนิเซโกะ / เดินทางไปนิเซโกะ — the Thai phrases searched for this
// trip, written as on the Thai niseko-lift-ticket and new-chitose editions. Operator and resort
// names stay in Latin (Hokkaido Chuo Bus, Hokkaido Resort Liner, Hirafu, Annupuri) as on the Thai
// niseko-lift-ticket edition; towns are in Thai script (คุจจัง, โอตารุ).
// No Klook ad id: the spare list in data/klook-adids.json was empty on 4 Dec 2026.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/sapporo-to-niseko-transfer";
const TITLE = "ซัปโปโรไปนิเซโกะ รถบัส vs รถไฟ 2026-27";
const H1 = "ซัปโปโรไปนิเซโกะ รถบัส vs รถไฟ vs รถรับส่ง (ค่าโดยสาร 2026-27)";
const DESC =
  "ซัปโปโรไปนิเซโกะ: รถบัสสกี ¥6,000 รถบัสทางด่วน ¥2,320 ไม่ต้องจอง รถไฟ JR ¥2,240";

const CHECKED = dateLabel("2026-12-11", LOCALE);

const SKIBUS_URL = "https://www.nisekobus.co.jp/timetable/";
const KOSOKU_URL = "https://www.chuo-bus.co.jp/highway/?t=26&ope=list&o=1";
const LINER_URL = "https://www.access-n.jp/winter2026/skibus/detail/101chitose_rusutsu_niseko.html";
const LINER_SAPPORO_URL = "https://www.access-n.jp/winter2026/skibus/detail/sapporo_rusutsu_niseko.html";
const NU_URL = "https://www.niseko.ne.jp/en/getting-to-niseko/";
const NU_SAPPORO_URL = "https://www.niseko.ne.jp/en/getting-to-niseko2/";
const JR_IC_URL = "https://www.jrhokkaido.co.jp/CM/Info/notice_en/pdf/ic_card_202408_en.pdf";
const JR_FARE_URL = "https://www.jrhokkaido.co.jp/fare/pdf/06.pdf";
const JR_DOWN_URL = "https://jrhokkaidonorikae.com/vtime/vtime.php?s=2851";
const JR_UP_URL = "https://jrhokkaidonorikae.com/vtime/vtime.php?s=2850";
const SKIBUS_EN_URL = "https://teikan.chuo-bus.co.jp/en/course/7768";

const SHUTTLE_URL = klookFor(nisekoResortShuttleBus.url, LOCALE);
const CAR_URL = klookFor(hokkaidoPrivateCarCharterNiseko.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const HOTELS_URL = klookFor(japanWinterStayAreas[7].url, LOCALE);
const GEAR_URL = klookFor(nisekoLiftTicketGearDelivery.url, LOCALE);

// Same-day cards under the shuttle CTA, as on the English page (task-jtk-20261207-04): lift ticket
// with gear delivery (131157), Niseko hotels, eSIM. Live in Klook's search index on 7 Dec 2026. No price.
const sameDayCards: KlookSameDayCard[] = [
  { kind: "บัตรลิฟต์ + เช่าอุปกรณ์", label: "บัตรลิฟต์สกีนิเซโกะ + ส่งอุปกรณ์ถึงโรงแรม", ctaLabel: "ดูบัตรลิฟต์และเช่าอุปกรณ์ →", url: GEAR_URL, why: "คุณเดินทางไปนิเซโกะพร้อมสัมภาระด้วยรถบัส ส่วนบริการนี้จะจัดส่งบัตรลิฟต์และชุดสกีหรือสโนว์บอร์ดถึงโรงแรมในนิเซโกะ ไม่ต้องแบกสกีจากซัปโปโร" },
  { kind: "โรงแรม", label: "โรงแรมในนิเซโกะ", ctaLabel: "ดูโรงแรมในนิเซโกะ →", url: HOTELS_URL, why: "รถบัสสกีและ Resort Liner จอดที่โรงแรมใน Hirafu และ Village จุดลงรถจึงขึ้นอยู่กับโรงแรมที่คุณจอง" },
  { kind: "eSIM", label: "Klook eSIM ญี่ปุ่น", ctaLabel: "ดู eSIM →", url: ESIM_URL, why: "ดูการจองรถบัส ประกาศเกี่ยวกับหิมะ และเบอร์โทรติดต่อรถรับส่งของโรงแรมบนมือถือได้ตั้งแต่ลงเครื่องที่สนามบินนิวชิโตเสะ" },
];

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const K = ({ href, children }: { href: string; children: ReactNode }) => (
  <KlookLink href={href} target="_blank" rel={KLOOK_REL} style={linkStyle}>{children}</KlookLink>
);
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>{label}</a>
);

type ModeRow = { mode: string; time: string; fare: string; runs: string; booking: string; skis: string };

const modeRows: ModeRow[] = [
  {
    mode: "แนะนำถ้ามีอุปกรณ์สกี: รถบัสสกีนิเซโกะ (Chuo Bus ออกจากทางออกฝั่งเหนือของสถานีซัปโปโร)",
    time: "ถึง Hirafu 3 ชั่วโมง 6 นาที แล้ววิ่งต่อไป Niseko Village และ Annupuri",
    fare: "¥6,000 (ไปกลับ ¥10,000)",
    runs: "วันละ 2 เที่ยว (07:50, 09:20) 12 ธันวาคม 2026 – 22 มีนาคม 2027",
    booking: "ต้องจอง",
    skis: "ได้ เป็นรถบัสสกีที่จอดตามโรงแรม",
  },
  {
    mode: "Hokkaido Resort Liner (รับผู้โดยสารตามโรงแรมในซัปโปโร)",
    time: "ขึ้นอยู่กับเวลารับที่โรงแรม",
    fare: "¥6,000 (เด็ก ¥5,000)",
    runs: "ทุกวัน 2 ธันวาคม 2026 – 31 มีนาคม 2027",
    booking: "ต้องจองล่วงหน้า รถจอดเฉพาะจุดที่มีผู้จองไว้",
    skis: "อุปกรณ์สกี 1 ชุด + กระเป๋าสัมภาระอีก 1 ใบ ต้องเก็บสกีไว้ในกระเป๋าหรือเคสสำหรับใส่สกี ห้ามสวมรองเท้าสกีขณะขึ้นรถ",
  },
  {
    mode: "ถูกที่สุดแบบไม่ต้องเปลี่ยนรถ: Chuo Bus รถบัสทางด่วน Kosoku Niseko-go (ออกจากหน้าสถานีซัปโปโร)",
    time: "ถึงคุจจัง 2 ชั่วโมง 39 นาที ถึง Iroha 3 ชั่วโมง 12 นาที",
    fare: "ไปคุจจัง ¥2,320 ไป Iroha ¥2,820",
    runs: "วันละ 3 เที่ยว (08:35, 10:35, 13:35) ตลอดปี",
    booking: "ไม่ต้องจองล่วงหน้า ชำระค่าโดยสารตอนลงรถ ใช้บัตร IC ได้",
    skis: "กระเป๋าใหญ่ใส่ใต้ท้องรถ ไม่จอดที่ Hirafu",
  },
  {
    mode: "ถูกที่สุด: รถไฟ JR เปลี่ยนขบวนที่โอตารุ ไปสถานีคุจจังหรือสถานีนิเซโกะ",
    time: "ราว 2–2.5 ชั่วโมงถึงคุจจังรวมเวลาเปลี่ยนขบวน Niseko Liner 2 ชั่วโมง 2 นาที",
    fare: "ไปคุจจัง ¥2,240 ไปสถานีนิเซโกะ ¥2,530 ใช้ Hokkaido Rail Pass ได้",
    runs: "โอตารุ → คุจจัง วันละ 12 ขบวน ตลอดปี ขบวนตรง 1 ขบวน (Niseko Liner ออกจากซัปโปโร 17:50)",
    booking: "ไม่ต้องจอง ซื้อตั๋วกระดาษ (ใช้บัตร IC ไปคุจจังและนิเซโกะไม่ได้)",
    skis: "ต้องถือสัมภาระเองขณะเปลี่ยนขบวน แล้วต่อรถบัสหรือแท็กซี่ไปลานสกี",
  },
  {
    mode: "เร็วที่สุด: รถรับส่งส่วนตัว",
    time: "ราว 2–2.5 ชั่วโมง หากมีหิมะบนถนนจะใช้เวลานานกว่านี้",
    fare: "เริ่มต้น ¥25,000 ต่อคัน (จากสนามบิน)",
    runs: "เลือกเวลาออกเดินทางเองได้",
    booking: "ต้องจอง",
    skis: "ส่งถึงหน้าที่พัก",
  },
  {
    mode: "เช่ารถขับเอง",
    time: "ราว 2–2.5 ชั่วโมง (ทางหลวงหมายเลข 230 ราว 92 กม. ถึง Hirafu)",
    fare: "เริ่มต้นวันละ ¥8,000 ไม่รวมค่าน้ำมัน",
    runs: "เลือกเวลาออกเดินทางเองได้",
    booking: "ต้องจอง",
    skis: "ขึ้นอยู่กับพื้นที่เก็บสัมภาระของรถ",
  },
];

const sapporoBusRows = [
  ["ทางออกฝั่งเหนือของสถานีซัปโปโร → Hirafu (รถบัสสกี ต้องจอง)", "07:50, 09:20 (มาโกะมาไน 08:30, 10:00)", "10:56, 12:26", "¥6,000"],
  ["Hirafu → สถานีซัปโปโร (รถบัสสกี ต้องจอง)", "14:39, 15:59", "17:45, 19:05", "¥6,000"],
  ["หน้าสถานีซัปโปโร → คุจจัง (Kosoku Niseko-go ไม่ต้องจอง)", "08:35, 10:35, 13:35", "11:14, 13:14, 16:14 (Iroha 11:47, 13:47, 16:47)", "¥2,320 (ไป Iroha ¥2,820)"],
];

// JR Hokkaido, Hakodate Line, December 2026 timetable. Sapporo → Otaru is about 32 min by Rapid Airport.
const trainRows = [
  ["ซัปโปโร → คุจจัง ขบวนตรง (รถไฟเร็ว Niseko Liner)", "17:50", "19:52", "¥2,240"],
  ["โอตารุ → คุจจัง (เปลี่ยนขบวนที่โอตารุ)", "06:13, 08:06, 09:36, 10:59, 12:24, 13:49, 15:36, 17:46, 18:43, 19:30, 21:35, 22:30", "07:44, 09:23, 10:52, 12:15, 13:51, 15:07, 16:50, 19:02, 19:52, 20:47, 22:49, 23:45", "¥2,240 จากซัปโปโร"],
  ["คุจจัง → ซัปโปโร ขบวนตรง", "06:19; Niseko Liner 06:56 (สถานีนิเซโกะ 06:38)", "08:18; 08:50", "¥2,240"],
  ["คุจจัง → โอตารุ (เปลี่ยนขบวนไปซัปโปโร)", "05:19, 08:01, 09:34, 11:46, 12:55, 14:09, 16:21, 17:44, 18:32, 19:28, 21:40", "06:34, 09:17, 10:47, 13:01, 14:09, 15:26, 17:36, 19:02, 19:49, 20:44, 22:50", "¥2,240 ถึงซัปโปโร"],
];

const airportBusRows = [
  ["สนามบินนิวชิโตเสะ (ภายในประเทศ) → Hirafu", "10:00, 13:40, 14:40, 15:30", "13:33, 17:13, 18:13, 19:03", "¥6,000"],
  ["Hirafu → สนามบินนิวชิโตเสะ (ภายในประเทศ)", "08:00, 09:00, 10:00, 15:30", "11:28, 12:28, 13:28, 18:58", "¥6,000"],
];

const faqItems: FaqItem[] = [
  {
    q: "นั่งรถบัสจากซัปโปโรไปนิเซโกะอย่างไร?",
    a: `มี 2 วิธี รถบัสสกีนิเซโกะ (Chuo Bus) ที่ต้องจองออกจากทางออกฝั่งเหนือของสถานีซัปโปโรเวลา 07:50 และ 09:20 ถึง Hirafu ใน 3 ชั่วโมง 6 นาที ราคา ¥6,000 ให้บริการ 12 ธันวาคม 2026 ถึง 22 มีนาคม 2027 ส่วน Hokkaido Resort Liner รับผู้โดยสารที่โรงแรมในซัปโปโรทุกวัน ราคา ¥6,000 ถ้าไม่อยากจอง ให้นั่ง Kosoku Niseko-go ของ Chuo Bus ที่วิ่งวันละ 3 เที่ยว ถึงคุจจังใน 2 ชั่วโมง 39 นาที ราคา ¥2,320 และไป Iroha ¥2,820 ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "มีรถไฟตรงจากซัปโปโรไปนิเซโกะไหม?",
    a: `มีวันละ 1 ขบวน คือรถไฟเร็ว Niseko Liner ออกจากซัปโปโร 17:50 ถึงคุจจัง 19:52 รถไฟจากซัปโปโรไปนิเซโกะขบวนอื่นทั้งหมดต้องเปลี่ยนขบวนที่โอตารุ (ราว 32 นาทีจากซัปโปโร) ซึ่งมีรถไฟวิ่งต่อไปคุจจังวันละ 12 ขบวน ใช้เวลาราว 1 ชั่วโมง 15 นาที ค่าโดยสารไปคุจจัง ¥2,240 ไปสถานีนิเซโกะ ¥2,530 ใช้บัตร IC ไม่ได้ แต่ใช้ Hokkaido Rail Pass ได้ จากทั้งสองสถานีต้องต่อรถบัสหรือแท็กซี่ไปลานสกี ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ต้องจองรถบัสซัปโปโร–นิเซโกะล่วงหน้าไหม?",
    a: "รถบัสสกีฤดูหนาวและ Hokkaido Resort Liner ต้องจอง เพราะรับเฉพาะผู้ที่จองไว้ Niseko United แนะนำให้จองล่วงหน้าอย่างน้อย 3 วัน และเร็วกว่านั้นถ้าเดินทางช่วงปลายธันวาคมถึงต้นมกราคม ส่วน Kosoku Niseko-go ของ Chuo Bus ที่วิ่งตลอดปีไม่รับจอง ขึ้นรถที่หน้าสถานีซัปโปโรแล้วจ่ายตอนลงรถ Hokkaido Access Network คิดค่ายกเลิก 30% เมื่อยกเลิก 7–2 วันก่อนเดินทาง 40% วันก่อนเดินทาง และ 50% ในวันเดินทาง",
  },
  {
    q: "ไปนิเซโกะจากซัปโปโรพร้อมกระเป๋าสกี วิธีไหนดีที่สุด?",
    a: "รถบัสสกีที่จองไว้หรือ Resort Liner ใส่สกีหรือสโนว์บอร์ดในเคสไว้ใต้ท้องรถพร้อมกระเป๋าอีก 1 ใบต่อคน และรถจอดที่โรงแรมใน Hirafu และ Niseko Village ห้ามสวมรองเท้าสกีขณะขึ้นรถ ถ้าเป็นกลุ่มที่ทุกคนมีกระเป๋าสโนว์บอร์ด รถส่วนตัวจะสะดวกกว่า ส่วนรถไฟต้องถือสัมภาระทั้งหมดเองตอนเปลี่ยนขบวนที่โอตารุ และอีกครั้งจากสถานีคุจจัง",
  },
  {
    q: "เดินทางจากสนามบินนิวชิโตเสะไปนิเซโกะอย่างไร?",
    a: "นั่งรถบัสสกีตรงจากสนามบิน มีเฉพาะฤดูหนาวและต้องจองล่วงหน้า ได้แก่ Hokkaido Resort Liner (ทุกวัน 1 ธันวาคม 2026 – 30 มีนาคม 2027 ถ้าวิ่งตรงใช้เวลาราว 2 ชั่วโมง 30 นาทีถึง Hirafu) หรือรถบัสสกีนิเซโกะ (12 ธันวาคม 2026 – 22 มีนาคม 2027 วันละ 4 เที่ยวจากอาคารผู้โดยสารภายในประเทศ) ราคาเที่ยวเดียว ¥6,000 ทั้งคู่ ควรเผื่อเวลา 45 นาทีหลังเที่ยวบินภายในประเทศลงจอด และ 90 นาทีหลังเที่ยวบินระหว่างประเทศ",
  },
];

const tripPrepItems = [
  withKlookLocale(nisekoTransferTripPrep[0], LOCALE, {
    label: "โรงแรมในนิเซโกะ",
    ctaLabel: "ดูโรงแรมในนิเซโกะ →",
    why: "รถบัสสกีทุกสายจอดเฉพาะโรงแรมและจุดจอดที่กำหนดในนิเซโกะ รถบัสที่ต้องจองและจุดลงรถจึงขึ้นอยู่กับที่พักที่คุณเลือก",
  }),
  withKlookLocale(nisekoTransferTripPrep[1], LOCALE, {
    label: "บัตรลิฟต์สกี Hirafu + รถบัสไปกลับจากซัปโปโร",
    ctaLabel: "ดูบัตรลิฟต์สกี Hirafu + รถบัส →",
    why: "สำหรับผู้ที่พักในซัปโปโรและไม่ได้ค้างคืนที่นิเซโกะ ได้รถบัสไปกลับพร้อมบัตรลิฟต์สกี Grand Hirafu 6 ชั่วโมงในการจองครั้งเดียว",
  }),
  withKlookLocale(nisekoTransferTripPrep[2], LOCALE, {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    why: "ช่วงธันวาคมถึงมีนาคม การยืนยันการจองรถบัส ประกาศเรื่องหิมะและสภาพถนน รวมถึงเบอร์โทรรถรับส่งของโรงแรม ล้วนต้องเช็กผ่านมือถือ",
  }),
  withKlookLocale(nisekoTransferTripPrep[3], LOCALE, {
    label: "รถบัสรับส่งนิเซโกะ (สนามบินนิวชิโตเสะ ซัปโปโร)",
    ctaLabel: "ดูรถบัสรับส่งนิเซโกะ →",
    why: "จองที่นั่งรถบัสจากสนามบินนิวชิโตเสะหรือซัปโปโร ใส่ชุดอุปกรณ์สกีและกระเป๋า 1 ใบต่อคนไว้ใต้ท้องรถได้",
  }),
  withKlookLocale(nisekoTransferTripPrep[4], LOCALE, {
    label: "รถรับส่งส่วนตัวไปนิเซโกะ",
    ctaLabel: "ดูรถส่วนตัว →",
    why: "รถ 7–14 ที่นั่ง ออกตามเวลาที่เลือกเอง เหมาะกับกลุ่มที่มีกระเป๋าสโนว์บอร์ด หรือผู้ที่เดินทางด้วยเที่ยวบินที่เวลาไม่ตรงกับรถบัส",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ซัปโปโรไปนิเซโกะ รถบัส vs รถไฟ" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function ThSapporoToNisekoTransferPage({ updated }: { updated: PageUpdated }) {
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
            รวมรถบัสทุกสายจากซัปโปโรไปนิเซโกะ รถไฟที่เปลี่ยนขบวนที่โอตารุ และรถรับส่งส่วนตัว พร้อมตารางเวลาฤดูหนาว ค่าโดยสารเที่ยวเดียว จำนวนเที่ยวต่อวัน เงื่อนไขการจอง และข้อกำหนดในการนำอุปกรณ์สกีขึ้นรถของแต่ละวิธี
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ตารางเวลาฤดูหนาว 2026-27 จากผู้ให้บริการ", "ค่าโดยสาร JR จากตารางของ JR Hokkaido"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* One Simbye-first eSIM line on the first screen (task jtk-20261208-P01). */}
        <EsimQuickLine />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เร็วที่สุด</p>
                <p className={styles.verdictStatValue}>รถรับส่งส่วนตัว ราว 2–2.5 ชม.</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ถูกที่สุด</p>
                <p className={styles.verdictStatValue}>JR ¥2,240 ราว 2 ชม. เปลี่ยนที่โอตารุ</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เหมาะกับผู้ที่มีสัมภาระเยอะ</p>
                <p className={styles.verdictStatValue}>รถบัสสกี ¥6,000, 3 ชม. 6 นาที</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>รถบัสจากซัปโปโรไปนิเซโกะ</strong>ใช้เวลา <strong>3 ชั่วโมง 6 นาที</strong>ถึง Hirafu ราคา <strong>¥6,000</strong> ถ้านั่งรถบัสสกีฤดูหนาวที่ต้องจอง (Chuo Bus, 12 ธันวาคม 2026 – 22 มีนาคม 2027) หรือ Hokkaido Resort Liner ที่รับจากโรงแรมในซัปโปโร หรือใช้เวลา <strong>2 ชั่วโมง 39 นาที</strong>ถึงคุจจัง ราคา <strong>¥2,320</strong> ถ้านั่ง Kosoku Niseko-go ของ Chuo Bus วันละ 3 เที่ยว ไม่ต้องจอง <strong>รถไฟจากซัปโปโรไปนิเซโกะ</strong>ราคา <strong>¥2,240</strong> ถึงคุจจัง ใช้เวลาราว <strong>2 ถึง 2.5 ชั่วโมง</strong> โดยเปลี่ยนขบวนที่โอตารุ (มีขบวนตรง Niseko Liner วันละ 1 ขบวน ออก 17:50) ส่วนรถรับส่งส่วนตัวเร็วที่สุด ราว 2 ถึง 2.5 ชั่วโมงจากหน้าประตูถึงหน้าประตู (ราคาอ้างอิงของ Niseko United จากนิวชิโตเสะเริ่มต้น ¥25,000 ต่อคัน) ถ้ามีสกีและกระเป๋าเดินทาง ให้จองรถบัสสกี ข้อมูลจาก Chuo Bus, Niseko Bus, Hokkaido Access Network, JR Hokkaido และ Niseko United ตรวจสอบเมื่อ {CHECKED}
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              หากต้องการเปรียบเทียบทัวร์สกีและคอร์สเรียนสกีแทนข้อมูลการเดินทาง ดู{" "}
              <Link href="/th/guides/attractions/niseko-ski-tours" style={linkStyle}>ทัวร์สกีนิเซโกะ</Link> ราคาบัตรลิฟต์สกีอยู่ใน{" "}
              <Link href="/th/guides/attractions/niseko-lift-ticket" style={linkStyle}>บัตรลิฟต์สกีนิเซโกะ</Link> ควรพักย่านไหนอยู่ใน{" "}
              <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>ย่านที่พักในนิเซโกะ (ภาษาอังกฤษ)</Link> และแผนเที่ยวหลังเดินทางถึงอยู่ใน{" "}
              <Link href="/guides/attractions/niseko-5-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวนิเซโกะ 5 วัน (ภาษาอังกฤษ)</Link>
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                รถบัสรับส่งนิเซโกะ →
              </KlookLink>
              <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                รถรับส่งส่วนตัวไปนิเซโกะ →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Ski cards under the main CTA (task jtk-20261208-P01). */}
        <WinterSkiSameDayCards page="nisekoTransfer" />

        <KlookSameDayCards
          heading="ควรจองอะไรเพิ่มพร้อมรถบัสไปนิเซโกะ?"
          cards={sameDayCards}
          locale={LOCALE}
          footnote={<>เลือกย่านที่พักได้ใน <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>ย่านที่พักในนิเซโกะ (ภาษาอังกฤษ)</Link> และดูราคาบัตรลิฟต์ 1 วันและหลายวันใน <Link href="/th/guides/attractions/niseko-lift-ticket" style={linkStyle}>บัตรลิฟต์สกีนิเซโกะ</Link></>}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ทุกวิธี</span>
          <h2 className={styles.sectionTitle}>ซัปโปโรไปนิเซโกะ: รถบัส รถไฟ หรือรถรับส่ง แบบไหนดีที่สุด?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            นักสกีส่วนใหญ่ควรจองรถบัสสกี ราคา ¥6,000 จากสถานีซัปโปโรถึงจุดจอดตามโรงแรมใน Hirafu และใส่สกีไว้ใต้ท้องรถได้ ตารางด้านล่างแสดงค่าโดยสารผู้ใหญ่เที่ยวเดียวจากซัปโปโรของแต่ละวิธี โดยแนะนำวิธีแรกในตาราง
          </p>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="transport-esim-h2" lead="อินเทอร์เน็ตสำหรับใช้แผนที่และแอปค้นหาเส้นทางรถไฟทันทีที่ลงเครื่อง:" />
          <SimpleTable
            head={["วิธีเดินทาง", "เวลา", "ค่าโดยสารเที่ยวเดียว", "เที่ยวรถ", "การจอง", "สกีและกระเป๋า"]}
            rows={modeRows.map((r) => [r.mode, r.time, r.fare, r.runs, r.booking, r.skis])}
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-11 แหล่งข้อมูล: {ext(KOSOKU_URL, "Hokkaido Chuo Bus, Kosoku Niseko-go")}; {ext(SKIBUS_EN_URL, "Chuo Bus รถบัสสกีชิโตเสะ/ซัปโปโร ⇔ นิเซโกะ (ภาษาอังกฤษ)")}; {ext(SKIBUS_URL, "ตารางเวลาฤดูหนาวของ Niseko Bus")}; {ext(LINER_SAPPORO_URL, "Hokkaido Access Network ซัปโปโร ⇔ Rusutsu/นิเซโกะ")}; {ext(NU_SAPPORO_URL, "Niseko United จากนิวชิโตเสะ/ซัปโปโร (ภาษาอังกฤษ)")} และ {ext(NU_URL, "การเดินทางไปนิเซโกะ (ภาษาอังกฤษ)")}; {ext(JR_FARE_URL, "ตารางค่าโดยสารสายหลักของ JR Hokkaido")} (ซัปโปโร–คุจจัง 93.0 กม. ช่วง 91–100 กม.); {ext(JR_DOWN_URL, "ตารางเวลารถไฟ JR Hokkaido โอตารุ → Oshamambe")}; {ext(JR_IC_URL, "ประกาศเรื่องบัตร IC ของ JR Hokkaido (ภาษาอังกฤษ)")} ค่าโดยสารเด็ก: รถบัสสกี ¥3,000, Resort Liner ¥5,000, JR ครึ่งราคา ราคารถรับส่งส่วนตัวและรถเช่าเป็นราคาอ้างอิงจากนิวชิโตเสะของ Niseko United
          </p>
          <WinterSkiSameDayCards page="nisekoTransferTable" />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              รถรับส่งส่วนตัวไปนิเซโกะ →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            จุดลงรถบัสขึ้นอยู่กับที่พักที่คุณเลือก เลือกย่านใน{" "}
            <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>ย่านที่พักในนิเซโกะ (ภาษาอังกฤษ)</Link> แล้วดูราคาบัตรลิฟต์สกีใน{" "}
            <Link href="/th/guides/attractions/niseko-lift-ticket" style={linkStyle}>บัตรลิฟต์สกีนิเซโกะ</Link> มี eSIM แล้วจะเช็กการจองรถบัส ประกาศเรื่องหิมะ และเบอร์โทรติดต่อรถรับส่งของโรงแรมบนมือถือได้ตั้งแต่เดินทางถึงญี่ปุ่น
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>รถบัส</span>
          <h2 className={styles.sectionTitle}>นั่งรถบัสจากซัปโปโรไปนิเซโกะอย่างไร?</h2>
          <p className={styles.bodyText}>
            ถ้าต้องการลงที่จุดจอดตามโรงแรมให้จองรถบัสสกี ถ้าไม่อยากจองให้นั่ง Kosoku Niseko-go ของ Chuo Bus <strong>รถบัสสกีนิเซโกะ</strong> (Chuo Bus เป็นผู้ให้บริการ) ออกจากทางออกฝั่งเหนือของสถานีซัปโปโรเวลา 07:50 และ 09:20 จอดที่มาโกะมาไน ถึง Hirafu ใน 3 ชั่วโมง 6 นาที แล้ววิ่งต่อไป Hilton Niseko Village และ Annupuri ราคาเที่ยวเดียว ¥6,000 ไปกลับ ¥10,000 ให้บริการ 12 ธันวาคม 2026 ถึง 22 มีนาคม 2027 <strong>Hokkaido Resort Liner</strong> รับผู้โดยสารที่โรงแรมในซัปโปโรทุกวัน ตั้งแต่ 2 ธันวาคม 2026 ถึง 31 มีนาคม 2027 ราคา ¥6,000 เช่นกัน และจอดเฉพาะจุดที่มีผู้จองไว้ <strong>Kosoku Niseko-go</strong> วิ่งตลอดปีจากหน้าสถานีซัปโปโร วันละ 3 เที่ยว ไปคุจจัง ¥2,320 ไป Iroha ¥2,820 จ่ายตอนลงรถ (ใช้บัตร IC ได้) รถสายนี้ไม่จอดที่ Hirafu ผู้ที่พักใน Hirafu จึงต้องลงที่คุจจังแล้วต่อรถบัสประจำทางหรือแท็กซี่ ใน Klook จองที่นั่งจากโรงแรมในซัปโปโรหรือสนามบินได้ที่หน้าจอง <K href={SHUTTLE_URL}>รถบัสรับส่งนิเซโกะ</K>
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>ตารางเวลารถบัสซัปโปโร ⇔ นิเซโกะ ฤดูหนาว 2026-27</h3>
          <SimpleTable head={["เส้นทาง", "ออก", "ถึง", "ผู้ใหญ่เที่ยวเดียว"]} rows={sapporoBusRows} />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-11 แหล่งข้อมูล: {ext(SKIBUS_URL, "ตารางเวลารถบัสสกีและ Kosoku Niseko-go 2026-27 ของ Niseko Bus")}; {ext(SKIBUS_EN_URL, "หน้ารถบัสสกีของ Chuo Bus (ภาษาอังกฤษ)")}; {ext(NU_SAPPORO_URL, "Niseko United (ภาษาอังกฤษ)")} จองรถบัสสกีผ่าน Chuo Bus Sapporo Terminal (0570-200-600) วันเริ่มและวันสิ้นสุดการให้บริการเปลี่ยนตามปริมาณหิมะ ตารางเวลาฤดูหนาวของ Kosoku Niseko-go เริ่มใช้ 11 ธันวาคม 2026 วันเสาร์อาทิตย์รถเที่ยวแรกขากลับถึงซัปโปโรเวลา 13:18 Niseko United เตือนว่าช่วงธันวาคมถึงมีนาคม หิมะตกหนักอาจทำให้รถบัสล่าช้าหรืองดเดินรถ
          </p>
          <Stay22Map place="hirafu" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจองรถบัสซัปโปโร–นิเซโกะล่วงหน้าไหม?</h2>
          <p className={styles.bodyText}>
            รถบัสสกีฤดูหนาวและ Resort Liner ต้องจอง ส่วน Kosoku Niseko-go ไม่ต้องจอง รถบัสสกีรับเฉพาะผู้ที่จองไว้ (ขึ้นรถแล้วนั่งที่ไหนก็ได้) จองทางโทรศัพท์ที่ Chuo Bus Sapporo Terminal หรือผ่านแบบฟอร์มภาษาอังกฤษของ Chuo Bus ส่วน Resort Liner จองกับ Hokkaido Access Network และจอดเฉพาะจุดที่มีผู้จองไว้ Niseko United แนะนำให้จองล่วงหน้าอย่างน้อย 3 วัน และเร็วกว่านั้นถ้าเดินทางช่วงปลายธันวาคมถึงต้นมกราคม ซึ่งเป็นช่วงที่ที่นั่งเต็มเร็วที่สุด ค่ายกเลิกที่นั่ง Resort Liner คือ 30% เมื่อยกเลิก 7–2 วันก่อนเดินทาง 40% วันก่อนเดินทาง 50% ในวันเดินทาง และ 100% ถ้าไม่มาขึ้นรถ ถ้าจะเล่นสกีด้วย Chuo Bus มี <strong>Niseko All-Mountain Ski Bus Package</strong> คือรถบัสไปกลับจากซัปโปโรหรือนิวชิโตเสะพร้อมบัตร All-Mountain 1 วัน ราคา ¥17,000 (ผู้ใหญ่ 12 ธันวาคม – 22 มีนาคม) แพ็กเกจนี้จองผ่านแบบฟอร์มภาษาอังกฤษไม่ได้ ให้จองตั๋วไปกลับแล้วขอแพ็กเกจตอนชำระเงิน ส่วน Kosoku Niseko-go ไม่ต้องเตรียมอะไร ขึ้นรถที่หน้าสถานีซัปโปโรแล้วจ่ายตอนลงรถด้วยบัตร IC หรือเงินสด
          </p>
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-11 แหล่งข้อมูล: {ext(SKIBUS_EN_URL, "Chuo Bus รถบัสสกีชิโตเสะ/ซัปโปโร ⇔ นิเซโกะ และแพ็กเกจ (ภาษาอังกฤษ)")}; {ext(LINER_URL, "Hokkaido Access Network เงื่อนไขการยกเลิก")}; {ext(NU_SAPPORO_URL, "Niseko United (ภาษาอังกฤษ)")}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>รถไฟ</span>
          <h2 className={styles.sectionTitle}>มีรถไฟตรงจากซัปโปโรไปนิเซโกะไหม?</h2>
          <p className={styles.bodyText}>
            มีวันละ 1 ขบวน คือรถไฟเร็ว <strong>Niseko Liner</strong> ออกจากซัปโปโร 17:50 ถึงคุจจัง 19:52 <strong>รถไฟจากซัปโปโรไปนิเซโกะ</strong>ขบวนอื่นทั้งหมดต้องเปลี่ยนขบวนที่โอตารุ ซึ่งอยู่ห่างจากซัปโปโรราว 32 นาทีด้วย Rapid Airport และมีรถไฟวิ่งต่อไปคุจจังวันละ 12 ขบวน ใช้เวลาราว 1 ชั่วโมง 15 นาที รวมเวลารอแล้วทั้งเส้นทางใช้เวลาราว 2 ถึง 2.5 ชั่วโมง ค่าโดยสารผู้ใหญ่ไปคุจจัง ¥2,240 ไปสถานีนิเซโกะ ¥2,530 ถูกกว่ารถบัสเล็กน้อย แต่จากทั้งสองสถานีต้องต่อรถบัสประจำทางหรือแท็กซี่ไปลานสกี JR Hokkaido ไม่รับบัตร IC สำหรับการเดินทางไปคุจจังหรือนิเซโกะ ให้ซื้อตั๋วกระดาษหรือใช้{" "}
            <Link href="/th/guides/transport/hokkaido-rail-pass" style={linkStyle}>Hokkaido Rail Pass</Link> ถ้าหิมะตกหนัก ให้เช็ก{ext("https://www3.jrhokkaido.co.jp/webunkou/", "สถานะการเดินรถของ JR Hokkaido")}ก่อนออกเดินทาง
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>ตารางเวลารถไฟซัปโปโร ⇔ คุจจัง ธันวาคม 2026</h3>
          <SimpleTable head={["ขบวน", "ออก", "ถึง", "ค่าโดยสารผู้ใหญ่"]} rows={trainRows} />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-11 แหล่งข้อมูล: {ext(JR_DOWN_URL, "ตารางเวลารถไฟ JR Hokkaido โอตารุ → Oshamambe")}; {ext(JR_UP_URL, "Oshamambe → โอตารุ")}; {ext(JR_FARE_URL, "ตารางค่าโดยสารสายหลักของ JR Hokkaido")} (91–100 กม. ¥2,240, 101–120 กม. ¥2,530); {ext(JR_IC_URL, "ประกาศเรื่องบัตร IC ของ JR Hokkaido (ภาษาอังกฤษ)")} เวลาตามตารางเดินรถเดือนธันวาคม 2026 และอาจเปลี่ยนเมื่อหิมะตกหนัก
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>จากสนามบิน</span>
          <h2 className={styles.sectionTitle}>เดินทางจากสนามบินนิวชิโตเสะไปนิเซโกะอย่างไร?</h2>
          <p className={styles.bodyText}>
            นั่งรถบัสสกีที่จองไว้ตรงจากสนามบิน ไม่ต้องเข้าเมืองซัปโปโรก่อน <strong>Hokkaido Resort Liner</strong> ให้บริการทุกวัน ตั้งแต่ 1 ธันวาคม 2026 ถึง 30 มีนาคม 2027 ราคา ¥6,000 (เด็ก ¥5,000) ถ้าวิ่งตรงใช้เวลาราว 2 ชั่วโมง 30 นาทีถึงลานจอดรถที่ 1 ของ Hirafu และนานขึ้นราว 10 นาทีถ้าแวะ Rusutsu <strong>รถบัสสกีนิเซโกะ</strong>ออกจากอาคารผู้โดยสารภายในประเทศ (จุดขึ้นรถบัสหมายเลข 8) วันละ 4 เที่ยว ตั้งแต่ 12 ธันวาคม 2026 ถึง 22 มีนาคม 2027 ราคา ¥6,000 และแวะพักระหว่างทาง ควรเผื่อเวลาอย่างน้อย 45 นาทีหลังเที่ยวบินภายในประเทศลงจอด และ 90 นาทีหลังเที่ยวบินระหว่างประเทศ เพราะ Resort Liner ระบุว่ารถจะไม่รอผู้โดยสาร ถ้าจะพักในเมืองซัปโปโรก่อน 1 คืน ดูการเดินทางจากสนามบินเข้าเมืองได้ใน{" "}
            <Link href="/th/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>สนามบินนิวชิโตเสะไปซัปโปโร</Link>
          </p>
          <SimpleTable head={["เส้นทาง", "ออก", "ถึง", "ผู้ใหญ่เที่ยวเดียว"]} rows={airportBusRows} />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: 2026-12-11 แหล่งข้อมูล: {ext(SKIBUS_URL, "ตารางเวลารถบัสสกีของ Niseko Bus")}; {ext(LINER_URL, "Hokkaido Access Network สนามบิน ⇔ Rusutsu/นิเซโกะ")}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              จองรถบัสรับส่งนิเซโกะ →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="จองก่อนเดินทาง"
          heading="ก่อนทริปสกีนิเซโกะควรจองอะไรบ้าง?"
          intro="จุดลงรถบัสขึ้นอยู่กับที่พักที่คุณเลือก จึงควรจองที่พักก่อนแล้วค่อยจองที่นั่ง ราคาใน Klook เปลี่ยนตามวันที่ ให้เปิดหน้าจองเพื่อดูราคาของวันที่เดินทาง"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>สัมภาระ</span>
          <h2 className={styles.sectionTitle}>ไปนิเซโกะจากซัปโปโรพร้อมกระเป๋าสกี วิธีไหนดีที่สุด?</h2>
          <p className={styles.bodyText}>
            รถบัสสกีที่จองไว้หรือ Resort Liner ใส่สกีในกระเป๋าไว้ใต้ท้องรถ และรถจอดที่โรงแรมใน Hirafu และ Niseko Village จึงไม่ต้องถือสัมภาระผ่านสถานีใด ๆ Resort Liner ของ Hokkaido Access Network ให้ใส่ชุดอุปกรณ์สกีกับกระเป๋าสัมภาระอีก 1 ใบต่อคน สกีและสโนว์บอร์ดต้องใส่กระเป๋าสกีหรือเคส และห้ามสวมรองเท้าสกีขณะขึ้นรถ หน้าจอง <K href={SHUTTLE_URL}>รถบัสรับส่งนิเซโกะ</K> ของ Klook ก็นำสัมภาระขึ้นรถได้ในปริมาณเท่ากัน คือสกีหรือสโนว์บอร์ดกับกระเป๋า 1 ใบ Kosoku Niseko-go ของ Chuo Bus ให้ใส่กระเป๋าใหญ่ใต้ท้องรถ แต่เป็นรถบัสประจำทาง ถ้าทุกคนในกลุ่มมีกระเป๋าสโนว์บอร์ดและกระเป๋าเดินทาง การจอง<K href={CAR_URL}>รถส่วนตัว</K>ที่ออกตามเวลาที่เลือกเองจะสะดวกกว่า ราคาอ้างอิงของ Niseko United สำหรับรถรับส่งส่วนตัวจากสนามบินเริ่มต้น ¥25,000 ต่อคัน ถ้านั่งรถไฟ ต้องถือสัมภาระทั้งหมดเองตอนเปลี่ยนขบวนที่โอตารุ และอีกครั้งจากสถานีคุจจังไปขึ้นรถบัสหรือแท็กซี่
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              รถรับส่งส่วนตัวไปนิเซโกะ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>บนลานสกี</span>
          <h2 className={styles.sectionTitle}>ก่อนขึ้นรถบัสควรเตรียมอะไรให้เรียบร้อย?</h2>
          <p className={styles.bodyText}>
            บัตรลิฟต์สกี การเช่าชุดอุปกรณ์สกี และประกันการเดินทาง ราคาบัตร 1 วันและหลายวันของ Niseko United อยู่ใน{" "}
            <Link href="/th/guides/attractions/niseko-lift-ticket" style={linkStyle}>บัตรลิฟต์สกีนิเซโกะ</Link> การเทียบคอร์สเรียนสกี การเช่าอุปกรณ์ และทัวร์บัตรลิฟต์สกี + รถบัสแบบไปเช้าเย็นกลับจากซัปโปโรอยู่ใน{" "}
            <Link href="/th/guides/attractions/niseko-ski-tours" style={linkStyle}>ทัวร์สกีนิเซโกะ</Link> และความคุ้มครองการเล่นนอกเส้นทางที่กำหนด การกู้ภัย และอุปกรณ์อยู่ใน{" "}
            <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันเดินทางสำหรับสกีในญี่ปุ่น</Link> รถบัส Resort Liner ยังมีเส้นทางไป Rusutsu ด้วย ดู{" "}
            <Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en" style={linkStyle}>บัตรลิฟต์สกี Rusutsu (ภาษาอังกฤษ)</Link> และมีรถบัสสกีฤดูหนาวจากซัปโปโรไป{" "}
            <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={linkStyle}>Kiroro (ภาษาอังกฤษ)</Link> แยกต่างหาก
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              โรงแรมในนิเซโกะ →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="การยืนยันการจองรถบัส ประกาศเรื่องหิมะ และรถรับส่งของโรงแรม เตรียมอินเทอร์เน็ตมือถือให้พร้อมก่อนเดินทางไปนิเซโกะ" />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/th/guides/attractions/niseko-lift-ticket", title: "บัตรลิฟต์สกีนิเซโกะ 2026-27: All Mountain และกลางคืน" },
            { href: "/guides/attractions/where-to-stay-in-niseko", title: "ย่านที่พักในนิเซโกะ (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/niseko-ski-tours", title: "ทัวร์สกีนิเซโกะ" },
            { href: "/th/guides/attractions/sapporo-ski-day-trip", title: "ทัวร์สกีซัปโปโรแบบไปเช้าเย็นกลับ" },
            { href: "/th/guides/transport/new-chitose-airport-to-sapporo", title: "สนามบินนิวชิโตเสะไปซัปโปโร: รถไฟและรถบัส" },
            { href: "/th/guides/money/japan-ski-travel-insurance", title: "ประกันเดินทางสำหรับสกีในญี่ปุ่น" },
            { href: "/guides/attractions/japan-ski-trip-itinerary", title: "แผนการเดินทางทริปสกีญี่ปุ่น (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/rusutsu-lift-ticket", title: "บัตรลิฟต์สกี Rusutsu (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kiroro-lift-ticket", title: "บัตรลิฟต์สกี Kiroro (ภาษาอังกฤษ)" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>ซัปโปโรไปนิเซโกะ จองไว้ก่อนฤดูหิมะ</h2>
            <p className={styles.ctaBannerDesc}>
              จองที่นั่งรถบัสสกีหรือรถรับส่งส่วนตัว แล้วจองที่พัก ที่นั่งช่วงฤดูหนาวจะเต็มเร็วตั้งแต่ปลายธันวาคม
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                รถบัสรับส่งนิเซโกะ →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                โรงแรมในนิเซโกะ →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
