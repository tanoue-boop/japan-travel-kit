import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  jrEastPass,
  klookEsim,
  mountZaoDestinationUrl,
  whereToStayTokyoAreas,
  zaoGinzanDayTourFromSendai,
  zaoGinzanTwoDayOnsenTour,
  zaoSnowMonsterIlluminationTour,
  zaoTwoDayTourFromTokyo,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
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

// Mirrors the English guide (pages/guides/attractions/zao-snow-monsters-tour.tsx) as of 21 December 2026 (task
// jtk-20261221-TR03), section for section. Every figure is the English page's (zaoropeway.co.jp,
// yamagatakanko.com, yamagatakotsu.jp and japan.travel, read 9 Nov 2026); nothing is added. Title term:
// ซาโอะ จูเฮียว สโนว์มอนสเตอร์ (Thailand; JNTO and GLTJP write จูเฮียวแห่งซาโอ). Klook keeps aid=119070 (no
// spare ad id on 21 Dec 2026).

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/zao-snow-monsters-tour";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "ทัวร์ชมสโนว์มอนสเตอร์ (จูเฮียว) ที่ซาโอะ" }];

const CHECKED = dateLabel("2026-11-09", LOCALE);

const DAY_TOUR_URL = klookFor(zaoGinzanDayTourFromSendai.url, LOCALE);
const NIGHT_TOUR_URL = klookFor(zaoSnowMonsterIlluminationTour.url, LOCALE);
const TWO_DAY_ONSEN_URL = klookFor(zaoGinzanTwoDayOnsenTour.url, LOCALE);
const TWO_DAY_TOKYO_URL = klookFor(zaoTwoDayTourFromTokyo.url, LOCALE);
const JR_EAST_URL = klookFor(jrEastPass.url, LOCALE);
const ZAO_ALL_URL = klookFor(mountZaoDestinationUrl, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const ropewayRows = [
  { leg: "สถานีซาโอะซันโรคุ → สถานีจิโซซันโจ (1,661 ม.) ไป-กลับ", adult: "¥4,400", child: "¥2,200", note: "สถานีบนยอดเขาสำหรับชมจูเฮียว เที่ยวเดียว ¥2,200 / ¥1,100" },
  { leg: "สถานีซาโอะซันโรคุ → สถานีจูเฮียวโคเง็น (1,331 ม.) ไป-กลับ", adult: "¥2,200", child: "¥1,100", note: "ถึงสถานีระหว่างทางเท่านั้น เที่ยวเดียว ¥1,200 / ¥600" },
  { leg: "สายซันโรคุ (ช่วงล่าง)", adult: "8:30–17:00", child: "7 นาที", note: "เวลาให้บริการอาจเปลี่ยนแปลง" },
  { leg: "สายซันโจ (ช่วงบน)", adult: "8:45–16:45", child: "10 นาที", note: "เวลาให้บริการอาจเปลี่ยนแปลง" },
  { leg: "เที่ยวขาขึ้นสุดท้ายสำหรับผู้ที่ไป-กลับยอดเขา", adult: "16:00 จากสถานีซาโอะซันโรคุ", child: "—", note: "กระเช้าลอยฟ้าอาจงดให้บริการเมื่ออากาศไม่ดี" },
];

const accessRows = [
  {
    from: "โตเกียว",
    route: "ชินคันเซ็นยามากาตะไปสถานียามากาตะ แล้วต่อรถบัสไปซาโอะออนเซ็น",
    time: "รถไฟประมาณ 2.5 ชั่วโมง ต่อรถบัสประมาณ 40–45 นาที และเดิน 10 นาที",
    fare: "รถบัสผู้ใหญ่ ¥1,200 เด็ก ¥600 ไม่ได้ระบุค่าชินคันเซ็นไว้ที่นี่",
    source: "japan.travel; yamagatakotsu.jp; yamagatakanko.com",
  },
  {
    from: "สถานียามากาตะ",
    route: "รถบัสของยามากาตะโคตสึ (Yamagata Kotsu)ไปสถานีขนส่งซาโอะออนเซ็น",
    time: "ตามตารางเวลาแต่ละเที่ยวประมาณ 36–40 นาที (STAY YAMAGATA ระบุ 45 นาที) วันละ 13 เที่ยว 6:50–18:55",
    fare: "ผู้ใหญ่ ¥1,200 เด็ก ¥600 ไม่มีส่วนลดไป-กลับ",
    source: "travel.yamagatakotsu.jp; yamagatakanko.com",
  },
  {
    from: "เซ็นได",
    route: "รถบัสด่วนฤดูหนาว จากทางออกฝั่งตะวันออกของสถานีเซ็นได → ซาโอะออนเซ็น (แบบระบุที่นั่ง)",
    time: "1 ชั่วโมง 25 นาที (8:00 → 9:25 ตามตารางเวลาฤดูกาล 2025-26)",
    fare: "ค่าโดยสารผู้ใหญ่ ¥2,500 ในฤดูกาล 2025-26 ส่วนตารางเวลา 2026-27 ยังไม่เผยแพร่บนเว็บไซต์ของผู้ให้บริการ",
    source: "yamagatakotsu.jp",
  },
  {
    from: "สถานีขนส่งซาโอะออนเซ็น",
    route: "เดินไปสถานีซาโอะซันโรคุ (กระเช้าลอยฟ้าซาโอะ)",
    time: "เดินประมาณ 10 นาที",
    fare: "—",
    source: "yamagatakanko.com",
  },
];

const tourRows = [
  {
    tour: "ทัวร์ไปเช้าเย็นกลับ กินซังออนเซ็นและจูเฮียวซาโอะ",
    from: "เซ็นได",
    days: "1 วัน",
    includes: "นั่งกระเช้าลอยฟ้าซาโอะขึ้นไปชมจูเฮียว กินซังออนเซ็น และอาหารกลางวันตามที่ระบุในชื่อทัวร์",
    night: "ไม่มี",
    url: DAY_TOUR_URL,
  },
  {
    tour: "ทัวร์ชมไฟประดับจูเฮียว",
    from: "สถานีเซ็นได",
    days: "ช่วงค่ำ หน้าทัวร์ระบุ 6 ชั่วโมง",
    includes: "รถรับส่งไป-กลับ และนั่งรถตะลุยหิมะ Nightcruiser ที่มีระบบทำความร้อน เข้าไปท่ามกลางจูเฮียวที่ประดับไฟ ไม่มีไกด์พูดภาษาอังกฤษ",
    night: "มี",
    url: NIGHT_TOUR_URL,
  },
  {
    tour: "ทัวร์ 2 วัน 1 คืน กินซังออนเซ็น ซาโอะ และหมู่บ้านสุนัขจิ้งจอก",
    from: "ดูในหน้าทัวร์",
    days: "2 วัน 1 คืน",
    includes: "พักโรงแรมออนเซ็น 1 คืน รวมอาหารเช้าและอาหารเย็น จูเฮียว กินซังออนเซ็น หมู่บ้านสุนัขจิ้งจอกซาโอะ",
    night: "ไม่มี",
    url: TWO_DAY_ONSEN_URL,
  },
  {
    tour: "ทัวร์ 2 วันจากโตเกียว รวมยามาเดระ",
    from: "โตเกียว",
    days: "2 วัน",
    includes: "กินซังออนเซ็น จูเฮียว วัดยามาเดระบนภูเขา และหมู่บ้านสุนัขจิ้งจอกซาโอะ",
    night: "ไม่มี",
    url: TWO_DAY_TOKYO_URL,
  },
];

const faqItems = [
  {
    q: "ชมจูเฮียวซาโอะได้ช่วงไหน",
    a: `ตั้งแต่เดือนธันวาคมถึงต้นเดือนมีนาคม โดยจูเฮียวจะใหญ่ที่สุดในเดือนกุมภาพันธ์ หน้าเว็บของกระเช้าลอยฟ้าซาโอะอธิบายว่าน้ำแข็งเริ่มเกาะในเดือนพฤศจิกายนและธันวาคม จากนั้นจูเฮียวจะใหญ่ขึ้นตั้งแต่เดือนมกราคม สวยที่สุดในเดือนกุมภาพันธ์ และละลายในเดือนมีนาคม ส่วนเว็บไซต์ท่องเที่ยวทางการของจังหวัดยามากาตะระบุเดือนธันวาคมถึงกุมภาพันธ์ โดยสวยที่สุดในเดือนกุมภาพันธ์ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ชมจูเฮียวซาโอะได้ที่ไหน",
    a: "ชมได้จากกระเช้าลอยฟ้าซาโอะที่ซาโอะออนเซ็น จังหวัดยามากาตะ นั่งสายซันโรคุ (7 นาที) ไปสถานีจูเฮียวโคเง็น แล้วเปลี่ยนไปสายซันโจ (10 นาที) ขึ้นไปยังสถานีจิโซซันโจที่ความสูง 1,661 ม. ซึ่งเป็นจุดที่มีจูเฮียว ค่ากระเช้าไป-กลับถึงยอดเขาผู้ใหญ่ ¥4,400 เด็ก ¥2,200",
  },
  {
    q: "เดินทางจากโตเกียวไปชมจูเฮียวซาโอะอย่างไร",
    a: "นั่งชินคันเซ็นยามากาตะไปสถานียามากาตะ (ประมาณ 2.5 ชั่วโมง) ต่อรถบัสของยามากาตะโคตสึ (Yamagata Kotsu)ไปสถานีขนส่งซาโอะออนเซ็น (¥1,200 ประมาณ 40–45 นาที) แล้วเดินประมาณ 10 นาทีไปกระเช้าลอยฟ้า ถ้าไปเช้าเย็นกลับจะเหลือเวลาบนยอดเขาน้อย ผู้เดินทางจากโตเกียวส่วนใหญ่จึงค้าง 1 คืนหรือเลือกทัวร์ 2 วัน",
  },
  {
    q: "เที่ยวซาโอะและกินซังออนเซ็นในวันเดียวได้ไหม",
    a: "หากออกเดินทางจากเซ็นได ก็เที่ยวทั้งสองแห่งในวันเดียวได้ด้วยทัวร์ไปเช้าเย็นกลับ กินซังออนเซ็นและจูเฮียวซาโอะ ถ้าออกจากโตเกียว ทัวร์บน Klook ที่รวมสองที่นี้เป็นทัวร์ 2 วัน",
  },
  {
    q: "ถ้ากระเช้าลอยฟ้างดให้บริการเพราะลมแรงจะเป็นอย่างไร",
    a: "กระเช้าลอยฟ้าแจ้งว่าอาจงดให้บริการเมื่ออากาศไม่ดี สำหรับทัวร์ไปเช้าเย็นกลับจากเซ็นได หน้าทัวร์ระบุว่าจะเปลี่ยนกิจกรรมเป็นการแช่เท้าที่ซาโอะออนเซ็นและคืนค่ากระเช้า ¥3,000 และถ้าจองกระเช้าลอยฟ้าซาโอะไม่ได้จะใช้กระเช้าลอยฟ้าซาโอะชูโอ (Zao Chuo Ropeway) แทน แต่ละทัวร์มีเงื่อนไขของตัวเอง จึงควรตรวจสอบเงื่อนไขในหน้ารายละเอียดทัวร์สำหรับวันที่ต้องการ",
  },
  {
    q: "ควรแต่งตัวอย่างไรไปชมจูเฮียว",
    a: "ควรสวมชุดกันหนาวให้ครบชุด กระเช้าลอยฟ้าซาโอะระบุว่าอุณหภูมิเฉลี่ยบนยอดเขาในเดือนมกราคมและกุมภาพันธ์อยู่ที่ -10 ถึง -15 °C และแนะนำให้นักท่องเที่ยวเตรียมเสื้อผ้ากันหนาวให้พร้อม ได้แก่ เสื้อกันหนาวชั้นนอกที่ให้ความอบอุ่นและกันน้ำ หมวก ถุงมือ และรองเท้าบูตกันลื่น",
  },
  {
    q: "การชมไฟประดับตอนกลางคืนคุ้มไหม",
    a: "เป็นทิวทัศน์ที่แตกต่างจากตอนกลางวัน ไม่ได้สวยกว่า หลังฟ้ามืดจะมีการประดับไฟที่จูเฮียว และรถหิมะ Nightcruiser จะพาเข้าไปท่ามกลางจูเฮียว ทัวร์ชมไฟประดับจากเซ็นไดรวมรถรับส่งไป-กลับ แหล่งข้อมูลทางการที่ตรวจสอบยังไม่ระบุวันประดับไฟของฤดูกาล 2026-27 จึงควรตรวจสอบเงื่อนไขในหน้ารายละเอียดทัวร์สำหรับวันที่ต้องการ",
  },
  {
    q: "ทัวร์จูเฮียวซาโอะเหมาะกับเด็กไหม",
    a: "กระเช้าลอยฟ้ามีค่าโดยสารสำหรับเด็ก (ค่าโดยสารไป-กลับถึงยอดเขา ¥2,200 สำหรับเด็กประถม) สิ่งที่ต้องเตรียมคือการรับมือกับความหนาวบนยอดเขา แต่ละทัวร์มีข้อกำหนดด้านอายุแตกต่างกัน จึงควรดูหน้าทัวร์ก่อนจอง",
  },
];

const sameTripItems: KlookTripPrepItem[] = [
  {
    label: "ทัวร์ 2 วันจากโตเกียว: กินซังออนเซ็น จูเฮียวซาโอะ ยามาเดระ และหมู่บ้านสุนัขจิ้งจอก",
    ctaLabel: "ดูทัวร์ 2 วันจากโตเกียว →",
    url: TWO_DAY_TOKYO_URL,
    why: "ถ้าไปเช้าเย็นกลับจากโตเกียวจะเหลือเวลาบนยอดเขาน้อยเกินไป ทัวร์ 2 วันที่รวมกินซังออนเซ็นจึงเหมาะกว่า",
  },
  {
    label: "JR EAST PASS (5 หรือ 10 วันติดต่อกัน)",
    ctaLabel: "ดู JR EAST PASS →",
    url: JR_EAST_URL,
    why: "ถ้าเดินทางเอง ทั้งชินคันเซ็นยามากาตะจากโตเกียวและชินคันเซ็นโทโฮคุที่ไปเซ็นไดให้บริการโดย JR East",
  },
  {
    label: "โรงแรมรอบสถานีโตเกียวและมารุโนะอุจิ",
    ctaLabel: "ดูโรงแรมใกล้สถานีโตเกียวบน Klook →",
    url: klookFor(whereToStayTokyoAreas[1].url, LOCALE),
    why: "ชินคันเซ็นไปยามากาตะและเซ็นไดออกจากสถานีโตเกียวทั้งคู่ การพักแถวนี้ในคืนก่อนขึ้นรถไฟเที่ยวเช้าจึงสะดวกที่สุด",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "การเปิดหรืองดให้บริการของกระเช้าลอยฟ้าขึ้นอยู่กับสภาพลมในวันนั้น ข้อความจากผู้ให้บริการทัวร์ หน้าสถานะการให้บริการกระเช้าลอยฟ้า และเวลารถบัส ต้องดูผ่านโทรศัพท์ทั้งหมด",
  },
];

const TITLE = "ทัวร์ซาโอะ จูเฮียว สโนว์มอนสเตอร์ 2026-27: ฤดูกาล กระเช้าลอยฟ้า และวิธีเดินทาง";
const DESC =
  "ซาโอะ จูเฮียว สโนว์มอนสเตอร์ ยามากาตะ: ช่วงที่จูเฮียวสวยที่สุด กระเช้าลอยฟ้า ¥4,400 ไป-กลับ วิธีเดินทางจากโตเกียวและเซ็นได และทัวร์ไปเช้าเย็นกลับหรือทัวร์ 2 วันที่ควรจอง";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function ThZaoSnowMonstersTourPage({ updated }: { updated: PageUpdated }) {
  const month = monthLabel(updated.iso, LOCALE);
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
          <p className={styles.eyebrow}>อัปเดต {month}</p>
          <h1 className={styles.heroTitle}>
            ทัวร์ซาโอะ จูเฮียว สโนว์มอนสเตอร์ 2026-27: <br />ช่วงเวลาที่ควรไป กระเช้าลอยฟ้า และทัวร์ที่ควรจอง
          </h1>
          <p className={styles.heroSubtitle}>
            ต้นไม้ที่ปกคลุมด้วยหิมะและน้ำแข็งจนเกิดเป็นจูเฮียวของซาโอะ จังหวัดยามากาตะ ชมได้บนยอดเขาโดยนั่งกระเช้าลอยฟ้า 2 ช่วงขึ้นไป คู่มือนี้รวบรวมช่วงเวลาที่เหมาะแก่การชม ราคา วิธีเดินทางจากโตเกียวและเซ็นได และทัวร์ 4 แบบ
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${month}`, "ราคาและเวลาทางการ พร้อมวันที่ตรวจสอบ", "เส้นทางจากโตเกียวและเซ็นได", "เปรียบเทียบทัวร์"].map((t) => (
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
            <span className={styles.verdictLabel}>คำตอบโดยสรุป</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ฤดูกาล</p>
                <p className={styles.verdictStatValue}>ธันวาคมถึงต้นมีนาคม สวยที่สุดเดือนกุมภาพันธ์</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>สถานที่</p>
                <p className={styles.verdictStatValue}>กระเช้าลอยฟ้าซาโอะ สถานีจิโซซันโจ (1,661 ม.)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>กระเช้าลอยฟ้า</p>
                <p className={styles.verdictStatValue}>ผู้ใหญ่ ไป-กลับ ¥4,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>จากโตเกียว</p>
                <p className={styles.verdictStatValue}>ทัวร์ 2 วัน หรือชินคันเซ็น + รถบัส</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>ทัวร์ชมสโนว์มอนสเตอร์ (จูเฮียว) ที่ซาโอะ</strong>พาไปซาโอะออนเซ็นในจังหวัดยามากาตะ ที่นี่มีต้นไม้ที่ปกคลุมด้วยหิมะและน้ำแข็ง (<em>จูเฮียว</em>) ให้ชม<strong>ตั้งแต่เดือนธันวาคมถึงต้นเดือนมีนาคม โดยจูเฮียวจะใหญ่ที่สุดในเดือนกุมภาพันธ์</strong> ชมได้บริเวณสถานีบนยอดเขาของ<strong>กระเช้าลอยฟ้าซาโอะ</strong> โดยนั่งช่วงล่าง 7 นาทีและช่วงบน 10 นาทีขึ้นไปสถานีจิโซซันโจที่ความสูง 1,661 ม. ค่ากระเช้าผู้ใหญ่ไป-กลับ <strong>¥4,400</strong> (zaoropeway.co.jp ตรวจสอบเมื่อ {CHECKED}) จากโตเกียวต้องนั่งชินคันเซ็นประมาณ 2.5 ชั่วโมงและรถบัสอีก 40–45 นาที ถ้าไปเช้าเย็นกลับจะเหลือเวลาบนยอดเขาน้อย ตัวเลือกที่นิยมจึงเป็น<strong>ทัวร์ไปเช้าเย็นกลับจากเซ็นได</strong>หรือ<strong>ทัวร์ 2 วันจากโตเกียว</strong> ซึ่งทั้งสองแบบรวมกินซังออนเซ็นไว้ด้วย
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                ทัวร์ไปเช้าเย็นกลับจากเซ็นได →
              </KlookLink>
              <KlookLink href={TWO_DAY_TOKYO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                ทัวร์ 2 วันจากโตเกียว →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ฤดูกาล</span>
          <h2 className={styles.sectionTitle}>ชมจูเฮียวซาโอะได้ช่วงไหน</h2>
          <p className={styles.bodyText}>
            <strong>ตั้งแต่เดือนธันวาคมถึงต้นเดือนมีนาคม ช่วงที่สวยที่สุดคือเดือนกุมภาพันธ์</strong> หน้าเว็บของกระเช้าลอยฟ้าซาโอะอธิบายกระบวนการเกิดจูเฮียวไว้ว่า ละอองน้ำเย็นจัดในเมฆหิมะจะแข็งตัวและเกาะตามกิ่งต้นสนในเดือนพฤศจิกายนและธันวาคม หิมะจะสะสมตามช่องว่างระหว่างกิ่งไม้ จูเฮียวจะก่อตัวและใหญ่ขึ้นตลอดเดือนมกราคม สวยที่สุดในเดือนกุมภาพันธ์ จากนั้นจูเฮียวจะเริ่มละลายและยุบตัวลงในเดือนมีนาคม เว็บไซต์ท่องเที่ยวทางการของจังหวัดยามากาตะ STAY YAMAGATA ระบุเดือนธันวาคมถึงกุมภาพันธ์ โดยสวยที่สุดในเดือนกุมภาพันธ์ ขนาดของจูเฮียวในแต่ละสัปดาห์ขึ้นอยู่กับสภาพอากาศก่อนหน้านั้น ช่วงปลายเดือนมกราคมหรือเดือนกุมภาพันธ์จึงเป็นช่วงที่มีโอกาสได้ชมจูเฮียวมากที่สุด ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            กระเช้าลอยฟ้างดให้บริการเพื่อตรวจสภาพช่วงฤดูใบไม้ร่วงตั้งแต่วันที่ 4 ถึง 13 พฤศจิกายน 2026 ก่อนเริ่มฤดูหนาว
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>กระเช้าลอยฟ้า</span>
          <h2 className={styles.sectionTitle}>กระเช้าลอยฟ้าซาโอะราคาเท่าไร และให้บริการกี่โมง</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>ค่าโดยสารไป-กลับถึงสถานีจิโซซันโจบนยอดเขา ผู้ใหญ่ ¥4,400</strong> เด็ก ¥2,200 (ราคาเด็กใช้กับนักเรียนประถม ส่วนราคาผู้ใหญ่ใช้กับมัธยมต้นขึ้นไป) ต้องนั่งกระเช้าลอยฟ้า 2 สาย โดยเปลี่ยนสายที่สถานีจูเฮียวโคเง็น เที่ยวขาขึ้นสุดท้ายสำหรับผู้ที่ไป-กลับยอดเขาคือ <strong>16:00</strong>
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ตั๋ว / สาย", "ผู้ใหญ่ (หรือเวลาให้บริการ)", "เด็ก (หรือเวลาที่ใช้)", "หมายเหตุ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ropewayRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            หน้าราคาและเวลาให้บริการของ zaoropeway.co.jp ตรวจสอบเมื่อ {CHECKED} เว็บไซต์ระบุว่าเวลาให้บริการอาจเปลี่ยนแปลง บางทัวร์รวมค่ากระเช้าไว้แล้ว บางทัวร์ต้องจ่ายเองในวันนั้น ควรดูหน้าทัวร์ว่าทัวร์ของคุณรวมอะไรบ้าง
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>เดินทางจากโตเกียวไปชมจูเฮียวซาโอะอย่างไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            นั่ง<strong>ชินคันเซ็นยามากาตะไปสถานียามากาตะ</strong> (ประมาณ 2.5 ชั่วโมง) ต่อ<strong>รถบัสของยามากาตะโคตสึ (Yamagata Kotsu)ไปซาโอะออนเซ็น</strong> (¥1,200 ประมาณ 40–45 นาที) แล้วเดินประมาณ 10 นาทีไปกระเช้าลอยฟ้า จากเซ็นไดมีรถบัสด่วนฤดูหนาวแบบระบุที่นั่งวิ่งตรงไปซาโอะออนเซ็น
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ต้นทาง", "เส้นทาง", "เวลา", "ค่าโดยสาร", "แหล่งข้อมูล"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.from}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.8rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบทั้งหมดเมื่อ {CHECKED} ผู้ให้บริการไม่ได้ระบุเวลาเดินทางของรถบัส จึงคำนวณจากตารางเวลาของแต่ละเที่ยว ส่วน STAY YAMAGATA ระบุ 45 นาที รถบัสด่วนจากเซ็นไดวิ่งเฉพาะหน้าหนาว และขณะตรวจสอบ เว็บไซต์ยังแสดงข้อมูลฤดูกาล 2025-26 (20 ธันวาคม 2025 ถึง 15 มีนาคม 2026) จึงควรเช็กวันให้บริการของฤดูกาล 2026-27 ก่อนวางแผน
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ซื้อพาสรถไฟคุ้มไหม?</strong> ทั้งชินคันเซ็นยามากาตะและชินคันเซ็นโทโฮคุที่ไปเซ็นไดให้บริการโดย JR East ถ้าทริปของคุณรวมเซ็นได กินซังออนเซ็น หรือนิกโกด้วย JR EAST PASS อาจเหมาะ ดูการคำนวณได้ใน<Link href="/th/guides/transport/jr-east-pass">คู่มือ JR East Pass</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_EAST_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR EAST PASS →
            </KlookLink>
          </div>
          <Stay22Map place="zao" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ทัวร์</span>
          <h2 className={styles.sectionTitle}>ควรจองทัวร์จูเฮียวซาโอะแบบไหน</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>เลือกตามเมืองต้นทางของคุณ</strong> ถ้าอยู่เซ็นไดแล้ว เลือกทัวร์ไปเช้าเย็นกลับที่รวมกินซังออนเซ็น หรือทัวร์ชมไฟประดับช่วงค่ำ ถ้าออกจากโตเกียว เลือกทัวร์ 2 วัน ซึ่งรวมการพักโรงแรมออนเซ็น 1 คืนและได้ไปกินซังออนเซ็นโดยไม่ต้องเดินทางไกลอีกรอบ
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ทัวร์", "ออกเดินทางจาก", "ระยะเวลา", "สิ่งที่รวมอยู่ในทัวร์", "ชมไฟประดับ", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.tour}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.days}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.includes}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.night}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          ดูวันที่เปิดให้จอง →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            จากหน้าทัวร์แต่ละรายการบน Klook ตรวจสอบเมื่อ {CHECKED} ไม่ได้ระบุราคาเพราะราคาบน Klook เปลี่ยนตามวันที่ จุดนัดพบ กำหนดเวลายกเลิกการจอง และเงื่อนไขกรณีกระเช้าลอยฟ้างดให้บริการแตกต่างกันไปตามแต่ละทัวร์
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ZAO_ALL_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ดูทัวร์ภูเขาซาโอะทั้งหมดบน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ซาโอะ + กินซังออนเซ็น</span>
          <h2 className={styles.sectionTitle}>เที่ยวซาโอะและกินซังออนเซ็นในวันเดียวได้ไหม</h2>
          <p className={styles.bodyText}>
            <strong>ถ้าออกจากเซ็นได ทำได้ด้วยทัวร์</strong> ทัวร์ไปเช้าเย็นกลับ กินซังออนเซ็นและจูเฮียวซาโอะพาขึ้นกระเช้าลอยฟ้าและเดินเล่นในย่านออนเซ็นเก่าแก่ในวันเดียว ถ้าเดินทางเองจะยากกว่า เพราะกินซังออนเซ็นกับซาโอะออนเซ็นอยู่ห่างกันมาก และต้องใช้รถบัสต่างสายกัน <strong>ถ้าออกจากโตเกียว</strong> ทัวร์บน Klook ที่รวมสองที่นี้เป็นทัวร์ 2 วัน ซึ่งรวมการพักโรงแรมออนเซ็น 1 คืนระหว่างทาง ส่วนข้อมูลย่านออนเซ็น รถรับส่งในฤดูหนาว และการพักค้างคืน ดูได้ใน{" "}
            <Link href="/guides/attractions/ginzan-onsen-tour" hrefLang="en">คู่มือทัวร์กินซังออนเซ็น (ภาษาอังกฤษ)</Link> ถ้าจะเที่ยวทั้งสองที่เอง <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">แผนเที่ยวโทโฮคุหน้าหนาว (ภาษาอังกฤษ)</Link> แนะนำแผนเที่ยว 4 วันจากโตเกียว โดยพักที่ซาโอะออนเซ็น 1 คืน และกินซังออนเซ็น 1 คืน ถ้าจะรวมซาโอะหรือกินซังเข้ากับทริปที่ยาวกว่าซึ่งรวมการเล่นสกีและการเที่ยวคานาซาวะ{" "}
            <Link href="/th/guides/attractions/japan-winter-itinerary">คู่มือเที่ยวญี่ปุ่นหน้าหนาว</Link>มีเส้นทาง 7 และ 10 วัน พร้อมบอกว่าพาสรถไฟใบไหนคุ้ม
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์กินซังและซาโอะไปเช้าเย็นกลับ (เซ็นได) →
            </KlookLink>
            <KlookLink href={TWO_DAY_ONSEN_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์ 2 วันพักโรงแรมออนเซ็น →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สภาพอากาศ</span>
          <h2 className={styles.sectionTitle}>ถ้ากระเช้าลอยฟ้างดให้บริการเพราะลมแรงจะเป็นอย่างไร</h2>
          <p className={styles.bodyText}>
            กระเช้าลอยฟ้าแจ้งไว้ชัดเจนว่าอาจงดให้บริการเมื่ออากาศไม่ดี โดยกลางฤดูหนาว สาเหตุส่วนใหญ่คือลมแรง การดำเนินการหลังจากนั้นขึ้นอยู่กับเงื่อนไขของแต่ละทัวร์ สำหรับทัวร์ไปเช้าเย็นกลับจากเซ็นได หน้าทัวร์ระบุว่าจะเปลี่ยนกิจกรรมเป็นการแช่เท้าที่ซาโอะออนเซ็น และ<strong>คืนค่ากระเช้า ¥3,000</strong> และถ้าจองกระเช้าลอยฟ้าซาโอะไม่ได้จะใช้กระเช้าลอยฟ้าซาโอะชูโอ (Zao Chuo Ropeway) ซึ่งเป็นอีกสายหนึ่งที่ออกจากหมู่บ้านเดียวกัน หน้าทัวร์เดียวกันยังระบุว่าถ้าอากาศไม่ดีอาจมองไม่เห็นจูเฮียว และทัวร์จะออกเดินทางตามปกติ ทัวร์อื่นมีเงื่อนไขของตัวเอง จึงควรตรวจสอบเงื่อนไขในหน้ารายละเอียดทัวร์สำหรับวันที่ต้องการ ถ้าเดินทางเอง เว็บไซต์ของกระเช้าลอยฟ้าแสดงสถานะของแต่ละสายในวันนั้น
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การแต่งกาย</span>
          <h2 className={styles.sectionTitle}>ควรแต่งตัวอย่างไรไปชมจูเฮียว</h2>
          <p className={styles.bodyText}>
            <strong>ควรสวมชุดกันหนาวให้ครบชุด</strong> กระเช้าลอยฟ้าซาโอะระบุว่าอุณหภูมิเฉลี่ยบนยอดเขาในเดือนมกราคมและกุมภาพันธ์อยู่ที่ <strong>-10 ถึง -15 °C</strong> แจ้งว่าอาจหนาวกว่านั้น และแนะนำให้นักท่องเที่ยวเตรียมเสื้อผ้ากันหนาวให้พร้อม ได้แก่ เสื้อกันหนาวชั้นนอกที่ให้ความอบอุ่น กันลม และกันน้ำ หมวกที่คลุมหู ถุงมือ และรองเท้าบูตกันลื่นสำหรับเดินบนหิมะบริเวณสถานีบนยอดเขา ไม่สามารถนำอุปกรณ์สกีและสโนว์บอร์ดขึ้นไปเล่นลงมาจากบริเวณจูเฮียวได้
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ชมไฟประดับ</span>
          <h2 className={styles.sectionTitle}>การชมไฟประดับตอนกลางคืนคุ้มไหม</h2>
          <p className={styles.bodyText}>
            เป็นทิวทัศน์ที่แตกต่างจากตอนกลางวัน ไม่ได้สวยกว่า หลังฟ้ามืดจะมีการประดับไฟที่จูเฮียว และรถหิมะ Nightcruiser จะพาเข้าไปท่ามกลางจูเฮียว ซึ่งเป็นประสบการณ์ที่การนั่งกระเช้าลอยฟ้าตอนกลางวันให้ไม่ได้ หน้ารายละเอียดทัวร์ชมไฟประดับจากเซ็นไดระบุว่าทัวร์ใช้เวลา 6 ชั่วโมงและรวมรถรับส่งไป-กลับ ซึ่งสำคัญเพราะรถบัสเที่ยวสุดท้ายจากซาโอะออนเซ็นออกในช่วงค่ำ ผู้ให้บริการกระเช้าลอยฟ้าประกาศเรื่องการประดับไฟเมื่อวันที่ 4 ตุลาคม 2026 แต่แหล่งข้อมูลทางการที่ตรวจสอบยังไม่ระบุวันและเวลาของฤดูกาล 2026-27 ไม่มีวันที่ตั๋วขายหมดแน่นอน เพราะขึ้นอยู่กับวันในสัปดาห์และสภาพหิมะ จึงควรตรวจสอบเงื่อนไขในหน้ารายละเอียดทัวร์สำหรับวันที่ต้องการ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NIGHT_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์ชมไฟประดับจากเซ็นได →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="จองพร้อมทัวร์"
          heading="สิ่งที่ควรจองพร้อมกับทัวร์ซาโอะ"
          intro="ทัวร์ 2 วันจากโตเกียว พาสรถไฟสำหรับเดินทางเอง ที่พักใกล้สถานีโตเกียว และอินเทอร์เน็ตมือถือ ราคาบน Klook เปลี่ยนตามวันที่ จึงควรเปิดหน้าทัวร์เพื่อดูราคาของวันที่ต้องการ"
          items={sameTripItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ไปกับเด็ก</span>
          <h2 className={styles.sectionTitle}>ทัวร์จูเฮียวซาโอะเหมาะกับเด็กไหม</h2>
          <p className={styles.bodyText}>
            กระเช้าลอยฟ้ามีค่าโดยสารสำหรับเด็ก (ค่าโดยสารไป-กลับถึงยอดเขา ¥2,200 สำหรับเด็กประถม) สิ่งที่ต้องเตรียมคือการรับมือกับความหนาวบนยอดเขา แต่ละทัวร์มีข้อกำหนดด้านอายุและที่นั่งสำหรับเด็กแตกต่างกัน จึงควรดูหน้าทัวร์ก่อนจอง
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            หากต้องการเล่นสกีท่ามกลางจูเฮียว ดู<Link href="/guides/attractions/zao-onsen-lift-ticket" hrefLang="en" style={linkStyle}>ราคาบัตรลิฟต์สกีซาโอะออนเซ็น (ภาษาอังกฤษ)</Link> (วันละ ¥8,000 ไฮซีซัน ¥9,000) ถ้าจะเล่นสกีที่อื่นในโทโฮคุ <Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={linkStyle}>APPI Kogen (ภาษาอังกฤษ)</Link> ผู้ใหญ่วันละ ¥9,500 ตั้งแต่ 19 ธันวาคม และ <Link href="/guides/attractions/shizukuishi-lift-ticket" hrefLang="en" style={linkStyle}>ชิซูกูอิชิ (Shizukuishi) (ภาษาอังกฤษ)</Link> ¥6,800
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            หากมีเวลาเที่ยวเพิ่มในเซ็นได <Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" hrefLang="en" style={linkStyle}>พิพิธภัณฑ์สัตว์น้ำเซ็นได อุมิโนะโมริ (Sendai Umino-Mori Aquarium) (ภาษาอังกฤษ)</Link> ผู้ใหญ่ ¥2,400 เปิด 10:00–17:00 ในหน้าหนาว
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="ทัวร์จูเฮียวซาโอะบน Klook"
          intro="มีทัวร์ที่ออกจากเซ็นได 2 ทัวร์ และทัวร์ 2 วันอีก 2 ทัวร์ ตรวจสอบระยะเวลา จุดนัดพบ และสิ่งที่รวมอยู่ในทัวร์ได้ในหน้ารายละเอียดของแต่ละทัวร์"
          tours={[
            withKlookLocale(zaoGinzanDayTourFromSendai, LOCALE, {
              title: "ทัวร์ไปเช้าเย็นกลับจากเซ็นได กินซังออนเซ็นและจูเฮียวซาโอะ",
              desc: "ทัวร์รถบัส 1 วันจากเซ็นได ขึ้นกระเช้าลอยฟ้าซาโอะไปชมจูเฮียว แล้วไปย่านออนเซ็นเก่าแก่ของกินซังออนเซ็น รวมอาหารกลางวันตามที่ระบุในชื่อทัวร์",
            }),
            withKlookLocale(zaoSnowMonsterIlluminationTour, LOCALE, {
              title: "ทัวร์ชมไฟประดับจูเฮียวซาโอะจากสถานีเซ็นได",
              desc: "ทัวร์ช่วงค่ำจากสถานีเซ็นได รวมรถรับส่งไป-กลับ นั่งรถตะลุยหิมะ Nightcruiser ที่มีระบบทำความร้อน เข้าไปท่ามกลางจูเฮียวที่ประดับไฟ หน้าทัวร์ระบุ 6 ชั่วโมง",
            }),
            withKlookLocale(zaoGinzanTwoDayOnsenTour, LOCALE, {
              title: "ทัวร์ 2 วัน กินซังออนเซ็น จูเฮียวซาโอะ และหมู่บ้านสุนัขจิ้งจอก (พักโรงแรมออนเซ็น)",
              desc: "2 วัน พักโรงแรมออนเซ็น 1 คืน รวมอาหารเช้าและอาหารเย็น ชมจูเฮียว กินซังออนเซ็น และหมู่บ้านสุนัขจิ้งจอกซาโอะ",
            }),
            withKlookLocale(zaoTwoDayTourFromTokyo, LOCALE, {
              title: "ทัวร์ 2 วันจากโตเกียว: กินซังออนเซ็น จูเฮียวซาโอะ ยามาเดระ และหมู่บ้านสุนัขจิ้งจอก",
              desc: "ทัวร์ 2 วันจากโตเกียว นอกจากชมจูเฮียวและเที่ยวกินซังออนเซ็นแล้ว ยังพาไปวัดยามาเดระบนภูเขาและหมู่บ้านสุนัขจิ้งจอกซาโอะด้วย",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "ทัวร์กินซังออนเซ็น (2026-27): ไปเช้าเย็นกลับ หน้าหนาว และตะเกียงแก๊ส (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/japan-winter-itinerary", title: "เที่ยวญี่ปุ่นหน้าหนาว 2026-27: 7 และ 10 วัน หิมะ ออนเซ็น" },
            { href: "/th/guides/attractions/jigokudani-snow-monkey-tour", title: "สวนลิงจิโกกุดานิ ลิงแช่ออนเซ็น 2027: ทัวร์ลิงหิมะจากโตเกียว ค่าเข้าสวน เวลาเปิดทำการ เส้นทางเดิน และเปรียบเทียบกับการเดินทางเอง" },
            { href: "/th/guides/transport/jr-east-pass", title: "JR East Pass 2026: ราคา ¥35,000 โทโฮคุ นากาโนะ นีงาตะ คุ้มไหม" },
            { href: "/th/guides/attractions/hokkaido-7-day-itinerary", title: "เที่ยวฮอกไกโด 7 วัน 2027: แผนรายวัน" },
            { href: "/th", title: "คู่มือเที่ยวญี่ปุ่นอื่น ๆ →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เดือนกุมภาพันธ์คือช่วงที่จูเฮียวสวยที่สุด</h2>
            <p className={styles.ctaBannerDesc}>
              จากเซ็นได เลือกทัวร์ไปเช้าเย็นกลับที่รวมกินซังออนเซ็น จากโตเกียว เลือกทัวร์ 2 วันพร้อมพักโรงแรมออนเซ็น 1 คืน
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ทัวร์ไปเช้าเย็นกลับจากเซ็นได →
              </KlookLink>
              <KlookLink href={TWO_DAY_TOKYO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ทัวร์ 2 วันจากโตเกียว →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
