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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  jrKyushuRailPass,
  yufuinBeppuNoMoriTour,
  yufuinHotelsUrl,
  yufuinNoMoriSameDayPrep,
  yufuinNoMoriSeatUrl,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../../lib/agoda-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Thai edition of /guides/transport/yufuin-no-mori-train, as of 2026-12-19 (task jtk-20261219-TR03).
// Same sections, tables, FAQ (5) and CTAs as the English page (reworked 18 Dec 2026, R01), in the
// same order. Every time, fare and date is the English page's (JR Kyushu, checked 18 Dec 2026);
// nothing added and no first-hand claims.
// Title term: รถไฟยูฟุอินโนะโมริ (Thailand); จองที่นั่ง and ตารางเวลา in the body.
// Klook ad id: the spare list in data/klook-adids.json was empty on 19 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/yufuin-no-mori-train";
const SLUG = "th-yufuin-no-mori-train";
const TITLE = "รถไฟยูฟุอินโนะโมริ 2026: ตารางเวลา ราคา";
const DESC =
  "ตารางเวลารถไฟยูฟุอินโนะโมริ จองที่นั่งด้วย JR Pass และราคาเที่ยวเดียว ¥6,130 จากฮากาตะ";

const CHECKED_ISO = "2026-12-18";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);

const JRK_TRAIN_URL = "https://www.jrkyushu.co.jp/trains/yufuinnomori/";
const JRK_EN_URL = "https://www.jrkyushu.co.jp/english/train/yufuin_no_mori.html";
const JRK_BOOK_URL = "https://train.yoyaku.jrkyushu.co.jp/inbound/";
const JRK_BOOK_FAQ = "https://www.jrkyushu.co.jp/english/faq/tr.html";
const JRK_PASS_URL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const JRP_ROUTE_URL = "https://japanrailpass.net/en/about_jrp/route/";
const BUS_URL = "https://www.nishitetsu.jp/bus/highwaybus/rosen/yufuin.html";

const PASS_URL = klookFor(jrKyushuRailPass.url, LOCALE);
const HOTELS_URL = klookFor(yufuinHotelsUrl, LOCALE);
const SEAT_URL = klookFor(yufuinNoMoriSeatUrl, LOCALE);
const TOUR_URL = klookFor(yufuinBeppuNoMoriTour.url, LOCALE);
const TRIPCOM_YUFUIN = tripcomHotelListUrl("yufu", SLUG);
const TRIPCOM_BEPPU = tripcomHotelListUrl("beppu", SLUG);
const AGODA_YUFUIN = agodaCityUrl("yufu", LOCALE, SLUG);

const FARE = "¥6,130";
const NET_FARE = "¥5,600";
const RETURN = "¥12,260";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;
const pRel = "sponsored nofollow noopener";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Train = { no: string; from: string; dep: string; hita: string; yufuin: string; end: string };

/** ตารางเวลา JR คิวชู ฉบับ 14 มี.ค. 2026 (ตรวจสอบจากหน้าภาษาญี่ปุ่นเมื่อ 18 ธ.ค. 2026) */
const down: Train[] = [
  { no: "Yufuin no Mori ขบวนที่ 1", from: "ฮากาตะ", dep: "9:17", hita: "10:37", yufuin: "ถึง 11:31", end: "วิ่งถึงยูฟุอิน" },
  { no: "Yufuin no Mori ขบวนที่ 3", from: "ฮากาตะ", dep: "10:11", hita: "11:33", yufuin: "ออก 12:32", end: "วิ่งต่อไปโออิตะ 13:20 ถึงเบปปุ 13:31" },
  { no: "Yufuin no Mori ขบวนที่ 5", from: "ฮากาตะ", dep: "14:38", hita: "15:56", yufuin: "ถึง 16:50", end: "วิ่งถึงยูฟุอิน" },
];
const up: Train[] = [
  { no: "Yufuin no Mori ขบวนที่ 2", from: "ยูฟุอิน", dep: "12:01", hita: "13:01", yufuin: "ถึงฮากาตะ 14:19", end: "ออกจากยูฟุอิน" },
  { no: "Yufuin no Mori ขบวนที่ 4", from: "เบปปุ", dep: "14:36", hita: "16:53", yufuin: "ถึงฮากาตะ 18:10", end: "โออิตะ 14:58 ออกจากยูฟุอิน 15:56" },
  { no: "Yufuin no Mori ขบวนที่ 6", from: "ยูฟุอิน", dep: "17:17", hita: "18:12", yufuin: "ถึงฮากาตะ 19:27", end: "ออกจากยูฟุอิน" },
];

type Step = { step: string; what: string; where: string };

const steps: Step[] = [
  {
    step: "1. ตรวจสอบว่าใช้พาสได้",
    what: "JAPAN RAIL PASS: ใช้ได้ (รถด่วนพิเศษทุกสายของ JR) JR Kyushu Rail Pass: แบบ All Kyushu และ Northern Kyushu ใช้ได้ แบบ Southern Kyushu ใช้ไม่ได้",
    where: "japanrailpass.net และหน้าพาสของ JR คิวชู",
  },
  {
    step: "2. ตรวจสอบจำนวนครั้งที่จองที่นั่งได้ฟรี",
    what: "All Kyushu: ไม่จำกัด Northern Kyushu: รวมสูงสุด 6 ครั้ง การจองที่นั่งบน Yufuin no Mori ใช้สิทธิ์ 1 ครั้งต่อเที่ยว (ไป-กลับใช้สิทธิ์ 2 ครั้ง)",
    where: "หน้าพาสของ JR คิวชู",
  },
  {
    step: "3. เลือกเที่ยวรถไฟ",
    what: "ขบวนที่ 1, 3, 5 ออกจากฮากาตะ (9:17, 10:11, 14:38) ขบวนที่ 2, 4, 6 ขากลับ (ออกจากยูฟุอิน 12:01, 15:56, 17:17) ทุกที่นั่งในทุกตู้เป็นแบบระบุที่นั่ง",
    where: "ตารางเวลาด้านบน",
  },
  {
    step: "4. จองที่นั่งก่อนขึ้นรถไฟ",
    what: "จองฟรีที่เคาน์เตอร์จำหน่ายตั๋ว JR (Midori no Madoguchi) ของ JR คิวชู หรือเครื่องจำหน่ายตั๋วแบบระบุที่นั่งในคิวชู ไม่สามารถจองที่นั่งหลังขึ้นรถไฟแล้วได้",
    where: "สถานีฮากาตะหรือสถานี JR คิวชูทุกแห่ง",
  },
  {
    step: "หรือ: จองล่วงหน้าก่อนเดินทาง",
    what: "JR KYUSHU RAIL PASS Online Booking มีที่นั่งของรถไฟท่องเที่ยว D&S (Design & Story) อย่างรถไฟขบวนนี้ในราคา ¥1,500 ต่อช่วง (เด็กครึ่งราคา) โดยไม่นับรวมในสิทธิ์จองที่นั่งฟรี 6 ครั้ง",
    where: "JR KYUSHU RAIL PASS Online Booking",
  },
  {
    step: "5. ขึ้นรถไฟ",
    what: "ผ่านประตูตรวจตั๋วด้วยพาส และเก็บตั๋วระบุที่นั่งไว้คู่กับพาส JR คิวชูแจ้งว่าใช้ตั๋วระบุที่นั่งอย่างเดียวผ่านประตูตรวจตั๋วอัตโนมัติไม่ได้",
    where: "ฮากาตะ ยูฟุอิน หรือเบปปุ",
  },
];

type Fare = { item: string; price: string; note: string };

const fares: Fare[] = [
  { item: "ฮากาตะ → ยูฟุอิน ตั๋วปกติ", price: FARE, note: `ค่าโดยสาร + ค่าธรรมเนียมรถด่วนพิเศษแบบระบุที่นั่ง ผู้ใหญ่เที่ยวเดียว ไป-กลับ ${RETURN}` },
  { item: "ฮากาตะ → ยูฟุอิน Kyushu Net Kippu (ซื้อออนไลน์เท่านั้น)", price: NET_FARE, note: "ตั๋วลดราคาที่ JR คิวชูขายทางเว็บเท่านั้น แบบระบุที่นั่ง" },
  { item: "ฮากาตะ → ฮิตะ ตั๋วปกติ", price: "¥4,160", note: "Kyushu Net Kippu ¥3,030" },
  { item: "ช่วงไฮซีซันและโลว์ซีซัน", price: "แตกต่างตามวัน", note: "JR คิวชู: ค่าธรรมเนียมรถด่วนพิเศษแบบระบุที่นั่งต่างกันตามวันเดินทาง ¥6,130 ด้านบนคือยอดรวมที่ JR คิวชูประกาศ" },
  { item: "ผู้ถือพาสจองที่นั่งล่วงหน้าทางออนไลน์", price: "¥1,500", note: "ต่อช่วงบน JR KYUSHU RAIL PASS Online Booking จองที่สถานีในคิวชูได้ฟรี" },
  { item: "เปรียบเทียบ: รถบัสด่วนระหว่างเมือง ฟุกุโอกะ (เท็นจิน) → ยูฟุอิน", price: "¥3,250", note: "ราว 2 ชม. 25 นาที ราคาจองออนไลน์ ¥2,880" },
];

const faqItems: FaqItem[] = [
  {
    q: "ใช้ JR Pass ขึ้นรถไฟยูฟุอินโนะโมริได้ไหม",
    a: "ได้ JAPAN RAIL PASS ใช้กับรถด่วนพิเศษทุกสายของ JR แบบระบุที่นั่งได้ ส่วน JR Kyushu Rail Pass ใช้ได้กับแบบ All Kyushu (จองที่นั่งฟรีไม่จำกัด) และ Northern Kyushu (สูงสุด 6 ครั้ง) แบบ Southern Kyushu ใช้ไม่ได้ รถไฟขบวนนี้เป็นแบบระบุที่นั่งทั้งหมด จึงต้องจองที่นั่งก่อนขึ้นรถไฟ",
  },
  {
    q: "จองที่นั่งรถไฟยูฟุอินโนะโมริด้วย JR Pass อย่างไร",
    a: "จองที่นั่งฟรีที่เคาน์เตอร์จำหน่ายตั๋ว JR (Midori no Madoguchi) ของ JR คิวชู หรือเครื่องจำหน่ายตั๋วแบบระบุที่นั่งในคิวชูก่อนขึ้นรถไฟ ผู้ถือ JR Kyushu Rail Pass จองล่วงหน้าบน JR KYUSHU RAIL PASS Online Booking ได้ในราคา ¥1,500 ต่อช่วง ไม่สามารถจองที่นั่งหลังขึ้นรถไฟแล้วได้",
  },
  {
    q: "ถ้าไม่มีพาส รถไฟยูฟุอินโนะโมริราคาเท่าไร",
    a: `ผู้ใหญ่เที่ยวเดียวจากฮากาตะถึงยูฟุอิน ${FARE} (ค่าโดยสารรวมค่าธรรมเนียมรถด่วนพิเศษแบบระบุที่นั่ง ซึ่งต่างกันตามวันเดินทาง) ไป-กลับ ${RETURN} หรือ ${NET_FARE} ถ้าซื้อ Kyushu Net Kippu ออนไลน์ของ JR คิวชู ฮากาตะ–ฮิตะ ¥4,160 ตรวจสอบจากหน้าข้อมูลรถไฟ Yufuin no Mori บนเว็บไซต์ JR คิวชูเมื่อ ${CHECKED}`,
  },
  {
    q: "ตารางเวลารถไฟยูฟุอินโนะโมริ ออกจากฮากาตะกี่โมง",
    a: "9:17 (ขบวนที่ 1), 10:11 (ขบวนที่ 3 วิ่งต่อถึงเบปปุ 13:31) และ 14:38 (ขบวนที่ 5) ขากลับออกจากยูฟุอิน 12:01, 15:56 (ขบวนที่ 4 ออกจากเบปปุ 14:36) และ 17:17 ถึงฮากาตะ 14:19, 18:10 และ 19:27 ตามตารางเวลา JR คิวชู ฉบับ 14 มีนาคม 2026",
  },
  {
    q: "รถไฟยูฟุอินโนะโมริวิ่งทุกวันไหม",
    a: "ตามปฏิทินของ JR คิวชู (ข้อมูล ณ 22 ตุลาคม 2026) ทั้ง 3 เที่ยวในแต่ละทิศวิ่งทุกวันตั้งแต่ 5 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027 ยกเว้นวันที่ 13–15 และ 18–21 มกราคม 2027 ซึ่งรถไฟขบวนที่ 3 และ 4 จะเปลี่ยนเป็นรถไฟด่วนพิเศษยูฟุในเวลาเดิม วันเดินรถตั้งแต่มีนาคม 2027 จะประกาศราวกลางเดือนมกราคม",
  },
];

const PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR Kyushu Rail Pass (Northern, Southern หรือ All Kyushu)",
    ctaLabel: "ดู JR Kyushu Rail Pass →",
    why: "ราคาตั๋วไป-กลับฮากาตะ–ยูฟุอิน เมื่อซื้อตั๋วเที่ยวเดียวแยก 2 ใบ รวม ¥12,260 ส่วนพาส Northern Kyushu 3 วัน ¥15,000 ใช้โดยสารและจองที่นั่งบนรถไฟ Yufuin no Mori ได้ จึงคุ้มค่าหากเดินทางไปเบปปุหรือนางาซากิเพิ่มเติมภายในช่วงวันที่ใช้พาส",
  },
  {
    label: "โรงแรมในยูฟุอิน",
    ctaLabel: "ดูโรงแรมในยูฟุอิน →",
    why: "Yufuin no Mori เที่ยวสุดท้ายกลับฮากาตะออกจากยูฟุอิน 17:17 การค้างคืนที่ยูฟุอินทำให้นั่งรถไฟเที่ยวละ 2 ชั่วโมงแล้วยังเที่ยวในเมืองได้เต็มวัน",
  },
  {
    label: "ทัวร์ 1 วันในคิวชู: รถไฟ Yufuin no Mori ยูฟุอิน วัดเนียวรินจิ ดาไซฟุ และบ่อนรกเบปปุ",
    ctaLabel: "ดูทัวร์ยูฟุอินและเบปปุ →",
    why: "ถ้ารถไฟวันที่คุณต้องการเต็ม ทัวร์รถบัสไปเช้าเย็นกลับจากฟุกุโอกะจองครั้งเดียวได้ทั้งยูฟุอินและบ่อนรกเบปปุ",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    why: "เปิดจองที่นั่งออนไลน์เวลา 10:00 ตามเวลาญี่ปุ่น 1 เดือนล่วงหน้า และหมายเลขรับตั๋วส่งมาทางอีเมล จึงต้องมีอินเทอร์เน็ตมือถือตั้งแต่เดินทางถึงญี่ปุ่น",
  },
];
const prepItems: KlookTripPrepItem[] = yufuinNoMoriSameDayPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, PREP_TH[i] ?? {}),
);

const trail: Crumb[] = [...TRAIL_BASE.th, { label: TITLE }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, caption, children }: { head: string[]; caption?: string; children: ReactNode }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          {caption && (
            <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>{caption}</caption>
          )}
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

function TrainTable({ caption, trains, toLabel }: { caption: string; trains: Train[]; toLabel: string }) {
  return (
    <Table caption={caption} head={["รถไฟ", "ออกเดินทาง", "ฮิตะ", toLabel, "เส้นทาง"]}>
      {trains.map((t) => (
        <tr key={t.no}>
          <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{t.no}</td>
          <td style={cell}>{t.from} {t.dep}</td>
          <td style={cell}>{t.hita}</td>
          <td className={styles.tdPrice} style={cell}>{t.yufuin}</td>
          <td style={cell}>{t.end}</td>
        </tr>
      ))}
    </Table>
  );
}

export default function ThYufuinNoMoriTrainPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            รถไฟท่องเที่ยวด่วนพิเศษของ JR คิวชูจากฮากาตะไปยูฟุอินในปี 2026: เวลาของทุกเที่ยว วิธีจองที่นั่งด้วย JR Pass หรือ JR Kyushu Rail Pass และราคาเมื่อไม่มีพาส
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "เวลาและราคาจาก JR คิวชู", "ปฏิทินวันเดินรถถึง ก.พ. 2027"].map((t) => (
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
                <p className={styles.verdictStatLabel}>ฮากาตะ → ยูฟุอิน</p>
                <p className={styles.verdictStatValue}>ราว 2 ชม. 10–20 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>มี JR Pass หรือพาส Northern / All Kyushu</p>
                <p className={styles.verdictStatValue}>จองที่นั่งได้โดยไม่เสียเพิ่ม</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ไม่มีพาส ผู้ใหญ่เที่ยวเดียว</p>
                <p className={styles.verdictStatValue}>{FARE}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              ทุกที่นั่งบน<strong>รถไฟยูฟุอินโนะโมริ</strong> (Yufuin no Mori) เป็นแบบระบุที่นั่ง ใช้เวลาจากฮากาตะถึงยูฟุอินราว 2 ชั่วโมง 10–20 นาที วันละ 3 เที่ยวในแต่ละทิศ <strong>JAPAN RAIL PASS</strong> และ <strong>JR Kyushu Rail Pass แบบ All Kyushu หรือ Northern Kyushu</strong> ใช้กับรถไฟขบวนนี้ได้ และจองที่นั่งฟรีที่เคาน์เตอร์ขายตั๋วหรือเครื่องจำหน่ายตั๋วของ JR คิวชูก่อนขึ้นรถไฟ (Northern Kyushu จองฟรีได้ 6 ครั้ง All Kyushu ไม่จำกัด) ถ้าไม่มีพาส ผู้ใหญ่<strong>เที่ยวเดียว {FARE}</strong> รวมค่าโดยสารและค่าธรรมเนียมรถด่วนพิเศษแบบระบุที่นั่งแล้ว ({NET_FARE} ถ้าซื้อ Kyushu Net Kippu ออนไลน์ของ JR คิวชู) ตัวเลขจาก JR คิวชู ตรวจสอบเมื่อ {CHECKED}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                JR Kyushu Rail Pass →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                โรงแรมในยูฟุอิน →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="จองในวันเดียวกัน"
          heading="สิ่งที่ควรจองในวันเดียวกับที่นั่ง"
          intro="ที่นั่งจองกับ JR คิวชูโดยตรง ส่วนพาสที่ใช้จองที่นั่งได้ ที่พักในยูฟุอิน ทางเลือกสำรองเมื่อรถไฟเต็ม และอินเทอร์เน็ตมือถือสำหรับรับตั๋ว ควรจัดการไปพร้อมกันตอนที่เปิดหน้าจองอยู่"
          items={prepItems}
        />

        <section className={styles.comparisonSection} id="timetable">
          <span className={styles.sectionLabel}>ตารางเวลา</span>
          <h2 className={styles.sectionTitle}>ตารางเวลารถไฟยูฟุอินโนะโมริ 2026</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>วันละ 3 เที่ยวในแต่ละทิศ: ออกจากฮากาตะ 9:17, 10:11 และ 14:38 ขากลับออกจากยูฟุอิน 12:01, 15:56 และ 17:17</strong> รถไฟขบวนที่ 3 เดินทางต่อจากยูฟุอินไปยังโออิตะและเบปปุ (13:31) และขบวนที่ 4 ออกจากเบปปุ (14:36) อีก 4 เที่ยววิ่งเฉพาะระหว่างฮากาตะกับยูฟุอิน นี่คือตารางเวลาของ JR คิวชู ฉบับ 14 มีนาคม 2026 ซึ่งยังใช้อยู่เมื่อ {CHECKED}
          </p>
          <TrainTable caption="ฮากาตะ → ยูฟุอิน / เบปปุ" trains={down} toLabel="ยูฟุอิน" />
          <TrainTable caption="ยูฟุอิน / เบปปุ → ฮากาตะ" trains={up} toLabel="ถึง" />
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} แหล่งข้อมูล: {ext(JRK_TRAIN_URL, "ตารางเวลา Yufuin no Mori ของ JR คิวชู (ภาษาญี่ปุ่น)")} ({JRK_TRAIN_URL}) ทุกเที่ยวจอดที่โทสุ คุรุเมะ อามากาเสะ และบุงโงะโมริด้วย สำหรับขบวนที่ 3 JR คิวชูแสดงเวลาออกจากยูฟุอิน (12:32) ไม่ใช่เวลาถึง หน้าภาษาอังกฤษของ JR คิวชูยังแสดงตารางเวลาที่ใช้ถึง 13 มีนาคม 2026
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>วันเดินรถ:</strong> ตามปฏิทินของ JR คิวชู (ข้อมูล ณ 22 ตุลาคม 2026) ทั้ง 6 เที่ยววิ่งทุกวันตั้งแต่ 5 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027 ยกเว้นวันที่ 13–15 และ 18–21 มกราคม 2027 โดยรถไฟขบวนที่ 3 และ 4 จะเปลี่ยนเป็น<em>รถไฟด่วนพิเศษยูฟุ</em> ซึ่งใช้ตารางเวลาและจอดตามสถานีเดิม โดยไม่มีพนักงานให้บริการผู้โดยสารและไม่มีบริการจำหน่ายสินค้าบนรถไฟ ส่วนขบวนที่ 1, 2, 5 และ 6 ใช้ขบวนรถรุ่นแรก วันเดินรถตั้งแต่มีนาคม 2027 จะประกาศราวกลางเดือนมกราคม 2027
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SEAT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูที่นั่ง Yufuin no Mori บน Klook →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection} id="jr-pass">
          <span className={styles.sectionLabel}>จองด้วย JR Pass</span>
          <h2 className={styles.sectionTitle}>จองที่นั่งรถไฟยูฟุอินโนะโมริด้วย JR Pass อย่างไร</h2>
          <p className={styles.bodyText}>
            <strong>จองที่นั่งฟรีที่เคาน์เตอร์ขายตั๋วหรือเครื่องจำหน่ายตั๋วแบบระบุที่นั่งของ JR คิวชูก่อนขึ้นรถไฟ</strong> JAPAN RAIL PASS และ JR Kyushu Rail Pass แบบ All Kyushu และ Northern Kyushu ใช้โดยสารและจองที่นั่งบนรถไฟ Yufuin no Mori ได้ ส่วนแบบ Southern Kyushu ใช้กับเส้นทางนี้ไม่ได้
          </p>
          <Table head={["ขั้นตอน", "สิ่งที่ต้องทำ", "ที่ไหน"]}>
            <tr>
              <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>สรุป</td>
              <td style={cell}>
                <strong>JR Pass หรือพาส Northern / All Kyushu → จองฟรีในคิวชู ส่วนพาส Southern → ต้องซื้อตั๋วแยก</strong>
              </td>
              <td style={cell}>ควรจองทันทีในวันที่เปิดให้จอง เนื่องจาก JR คิวชูแจ้งว่ารถไฟขบวนนี้ถูกจองเต็มทุกวัน</td>
            </tr>
            {steps.map((s) => (
              <tr key={s.step}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{s.step}</td>
                <td style={cell}>{s.what}</td>
                <td style={cell}>{s.where}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} แหล่งข้อมูล: {ext(JRK_PASS_URL, "JR Kyushu Rail Pass")} ({JRK_PASS_URL}), {ext(JRP_ROUTE_URL, "ขอบเขตการใช้ JAPAN RAIL PASS")}, {ext(JRK_TRAIN_URL, "Yufuin no Mori ของ JR คิวชู")}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR Kyushu Rail Pass (Northern หรือ All Kyushu) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ถ้าไม่มีพาส</strong> จองบน JR-KYUSHU Train Reservation (ภาษาอังกฤษ) ได้ตั้งแต่ 10:00 ตามเวลาญี่ปุ่น 1 เดือนก่อนวันเดินทาง จนถึง 6 นาทีก่อนรถออก ระหว่าง 5:30–23:30 ตามเวลาญี่ปุ่น แล้วรับตั๋วที่เคาน์เตอร์ขายตั๋วหรือเครื่องจำหน่ายตั๋วแบบระบุที่นั่งของ JR คิวชูหรือ JR เวสต์ ตั๋วแบบนี้ใช้ร่วมกับ JR Kyushu Rail Pass ไม่ได้ พาสแบบไหนคุ้มกับเส้นทางของคุณ ดูได้ในคู่มือ{" "}
            <Link href="/th/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass</Link> แค่ไป-กลับฮากาตะ–ยูฟุอินก็ {RETURN} เทียบกับพาส Northern 3 วัน ¥15,000
          </p>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} {ext(JRK_BOOK_FAQ, "คำถามที่พบบ่อยของ JR-KYUSHU Train Reservation")}, {ext(JRK_EN_URL, "Yufuin no Mori ของ JR คิวชู (ภาษาอังกฤษ)")}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={JRK_BOOK_URL} target="_blank" rel="noopener noreferrer" className={styles.pickCta}>
              JR-KYUSHU Train Reservation (ทางการ) →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection} id="price">
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ถ้าไม่มีพาส รถไฟยูฟุอินโนะโมริราคาเท่าไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>ผู้ใหญ่เที่ยวเดียวจากฮากาตะถึงยูฟุอิน {FARE} ไป-กลับ {RETURN}</strong> JR คิวชูประกาศค่าโดยสารและค่าธรรมเนียมรถด่วนพิเศษแบบระบุที่นั่งเป็นยอดรวม และระบุว่าค่าธรรมเนียมรถด่วนพิเศษต่างกันตามวันเดินทาง ส่วน Kyushu Net Kippu ออนไลน์ราคา {NET_FARE}
          </p>
          <Table head={["ตั๋ว", "ราคา (ผู้ใหญ่ เที่ยวเดียว)", "หมายเหตุ"]}>
            <tr>
              <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>สรุป</td>
              <td className={styles.tdPrice} style={cell}><strong>{FARE}</strong></td>
              <td style={cell}><strong>ออนไลน์ {NET_FARE} ถ้ามี JR Pass หรือพาส Northern / All Kyushu ไม่ต้องจ่ายเพิ่ม</strong></td>
            </tr>
            {fares.map((f) => (
              <tr key={f.item}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{f.item}</td>
                <td className={styles.tdPrice} style={cell}>{f.price}</td>
                <td style={cell}>{f.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} แหล่งข้อมูล: {ext(JRK_TRAIN_URL, "ราคา Yufuin no Mori ของ JR คิวชู")} ({JRK_TRAIN_URL}), {ext(JRK_PASS_URL, "การจองที่นั่งด้วย JR Kyushu Rail Pass")}, {ext(BUS_URL, "รถบัสด่วนระหว่างเมืองฟุกุโอกะ–ยูฟุอินของนิชิเท็ตสึ")}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>รถไฟหรือรถบัส</span>
          <h2 className={styles.sectionTitle}>จากฟุกุโอกะ รถบัสถูกกว่ารถไฟยูฟุอินโนะโมริไหม</h2>
          <p className={styles.bodyText}>
            <strong>รถบัสถูกกว่า: ¥3,250 เทียบกับรถไฟ {FARE} แต่ใช้เวลานานกว่า 5–15 นาที</strong> รถบัสด่วนระหว่างเมืองจากเท็นจินถึงสถานียูฟุอินใช้เวลาราว 2 ชั่วโมง 25 นาที (ราคาจองออนไลน์ ¥2,880) และเป็นแบบระบุที่นั่งทั้งหมด รถไฟ Yufuin no Mori วิ่งวันละ 3 เที่ยว มีตู้จำหน่ายอาหารและเครื่องดื่มและหน้าต่างบานใหญ่ หากถือ JR Pass หรือ JR Kyushu Rail Pass แบบที่ใช้กับรถไฟขบวนนี้ได้ ก็โดยสารได้โดยไม่เสียค่าใช้จ่ายเพิ่มเติม จึงเลือกรถไฟได้เลย ถ้าอยากเที่ยวทั้งยูฟุอินและบ่อนรกเบปปุในวันเดียว ทัวร์รถบัสไปได้ทั้งสองที่ เปรียบเทียบไว้ในคู่มือ{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>
              ทัวร์ยูฟุอินและเบปปุจากฟุกุโอกะ (ภาษาอังกฤษ)
            </Link>{" "}
            และบัตรเข้าชมบ่อนรกอยู่ในคู่มือ{" "}
            <Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>บัตรเข้าชมบ่อนรกเบปปุ (ภาษาอังกฤษ)</Link>
          </p>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} {ext(BUS_URL, "รถบัสด่วนระหว่างเมืองฟุกุโอกะ–ยูฟุอินของนิชิเท็ตสึ")}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทัวร์ยูฟุอินและเบปปุไปเช้าเย็นกลับจากฟุกุโอกะ →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ที่พัก:</strong> รถไฟเที่ยวสุดท้ายกลับออกจากยูฟุอิน 17:17 การค้างคืนทำให้เที่ยวได้เต็มวัน ดู{" "}
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>โรงแรมในยูฟุอินบน Klook</KlookLink>,{" "}
            <a href={TRIPCOM_YUFUIN} target="_blank" rel={pRel} data-partner="tripcom" style={linkStyle}>ที่พักในยูฟุอินบน Trip.com</a>,{" "}
            <a href={AGODA_YUFUIN} target="_blank" rel={pRel} data-partner="agoda" style={linkStyle}>ที่พักในยูฟุอินบน Agoda</a> หรือ{" "}
            <a href={TRIPCOM_BEPPU} target="_blank" rel={pRel} data-partner="tripcom" style={linkStyle}>ที่พักในเบปปุบน Trip.com</a> (ขบวนที่ 4 ออกจากเบปปุ 14:36)
          </p>
        </section>

        <HotelStayBlock city="beppu-yufuin" />

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <Related
          items={[
            { href: "/th/guides/transport/jr-kyushu-rail-pass", title: "JR Kyushu Rail Pass 2026: ราคาทุกแบบ" },
            { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "ทัวร์ยูฟุอินและเบปปุจากฟุกุโอกะ 2026: ทัวร์ รถไฟ และเวลาแช่ออนเซ็น (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/beppu-hells-tickets", title: "บัตรเข้าชมบ่อนรกเบปปุ 2026: ราคา เวลาเปิด และบัตรรวม 7 บ่อ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kyushu-5-day-itinerary", title: "แผนเที่ยวคิวชู 5 วัน 2026: ฟุกุโอกะ เบปปุ คุมาโมโตะ ทาคาจิโฮะ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "แผนเที่ยวฟุกุโอกะ 2 วัน 2026: ดาไซฟุ ยานางาวะ หรือยูฟุอิน (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/sunq-pass", title: "SUNQ Pass 2026: ราคาบัตรรถบัสคิวชู และเส้นทางที่ใช้ได้" },
            { href: "/guides/attractions/harmonyland-tickets", title: "บัตรเข้า Harmonyland 2026: ราคา เวลาเปิด และวันปิดทำการ (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองที่นั่งในวันที่เปิดจอง</h2>
            <p className={styles.ctaBannerDesc}>
              JR คิวชูแจ้งว่าที่นั่งบนรถไฟ Yufuin no Mori ถูกจองเต็มทุกวัน จัดการพาสและที่พักในยูฟุอินให้เรียบร้อยก่อน
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                JR Kyushu Rail Pass →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                โรงแรมในยูฟุอิน →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
