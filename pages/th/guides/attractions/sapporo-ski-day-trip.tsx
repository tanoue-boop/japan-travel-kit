import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  japanWinterStayAreas,
  kiroroLiftPassShuttleFromSapporo,
  klookEsim,
  newChitoseSapporoSharedTransfer,
  nisekoHirafuLiftPassBusTour,
  otaruAsarigawaSkiDayTour,
  sapporoKokusaiSkiOtaruAquariumDayTour,
  sapporoSkiSnowboardListUrl,
  sapporoTeineDestinationUrl,
  teineAllInclusiveSkiDayTrip,
  teineChineseLessonDayTour,
  teineNightSkiingTour,
  teinePrivateSkiDayWithTransfer,
  teinePrivateSkiLessons,
  teineSharedBusTransfer,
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
import Stay22Map from "../../../../components/Stay22Map";

// Thai edition of /guides/attractions/sapporo-ski-day-trip, as of 2026-12-17 (task
// jtk-20261217-TR03). Same sections, three tables, FAQ (5), trip prep, eSIM card, tour picks and Klook
// CTAs as the English page, in the same order. Every date, price, time and source is the English page's
// (sapporo-teine.com, kiroro.co.jp, rusutsu.com, the Klook Kiroro listing); nothing added. Place names
// follow the site's th niseko-ski-tours, otaru-day-trip-from-sapporo and japan-ski-travel-insurance
// (ซัปโปโร เทเนะ, คิโรโระ, รุสุทสึ, สนามบินนิวชิโตเสะ). Title term: ทัวร์สกีซัปโปโร, with ไปเช้าเย็นกลับ
// and ลานสกี in the body.
// Klook ad id: the spare list in data/klook-adids.json was empty on 17 Dec 2026, so the page publishes
// on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/sapporo-ski-day-trip";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "ทัวร์สกีซัปโปโร" }];

const OWN = dateLabel("2026-11-10", LOCALE);
/** Season dates, access times and 1-day prices re-read on the three resort sites. */
const REREAD = dateLabel("2026-11-15", LOCALE);
/** Teine opening date, access time and regular 1-day price re-read on sapporo-teine.com. */
const TEINE_REREAD = dateLabel("2026-11-22", LOCALE);

const TITLE = "ทัวร์สกีซัปโปโร 2026-27: เทเนะ 40 นาที คิโรโระ รุสุทสึ";
const DESC =
  "ทัวร์สกีซัปโปโรแบบไปเช้าเย็นกลับ: ลานสกีเทเนะอยู่ห่างจากตัวเมือง 40 นาทีและเปิดแล้วตั้งแต่ 22 พ.ย. 2026 ส่วนคิโรโระและรุสุทสึ (รถบัส 105 นาที) เปิด 28 พ.ย. จองทัวร์สกี 1 วันได้ที่ Klook";

const resortRows = [
  {
    resort: "ซัปโปโร เทเนะ (Sapporo Teine)",
    time: "ขับรถประมาณ 40 นาทีจากใจกลางซัปโปโร หรือแท็กซี่ประมาณ 45 นาทีจากสถานีซัปโปโร",
    opens: "เปิดแล้วตั้งแต่ 22 พ.ย. 2026",
    lift: "¥9,800 ที่เคาน์เตอร์จำหน่ายตั๋ว / ¥8,800 เมื่อซื้อออนไลน์ (ผู้ใหญ่ 19 ธ.ค.–7 มี.ค.) เด็ก 4–12 ปี ¥6,500 / ¥5,500",
    night: "มี: โซน Olympia 16:00–20:00 วันที่ 5 ธ.ค. 2026 – 28 มี.ค. 2027",
    source: "sapporo-teine.com",
  },
  {
    resort: "คิโรโระ (Kiroro)",
    time: "ตามตารางเวลาเดินทางของแพ็กเกจ 6 ชั่วโมงบน Klook ออกจากสถานีซัปโปโร 7:00 ถึงคิโรโระ 8:15",
    opens: "28 พ.ย. 2026",
    lift: "ผู้ใหญ่ ¥9,200 เด็ก 6–12 ปี ¥5,500 (ช่วงไฮซีซัน 12 ธ.ค. 2026 – 11 เม.ย. 2027)",
    night: "ลิฟต์ Center Express เปิดถึง 19:00 จนถึง 31 มีนาคม",
    source: "kiroro.co.jp และหน้ารายละเอียดแพ็กเกจบน Klook",
  },
  {
    resort: "รุสุทสึ (Rusutsu)",
    time: "105 นาทีด้วยรถบัส RUSUTSU EXPRESS (เที่ยวเดียว ¥3,000)",
    opens: "28 พ.ย. 2026 (กำหนดการ)",
    lift: "¥16,700 ที่เคาน์เตอร์จำหน่ายตั๋ว / ¥13,200 เมื่อซื้อออนไลน์ (ผู้ใหญ่ 19 ธ.ค. 2026 – 14 มี.ค. 2027) เด็ก 4–12 ปี ¥8,300 / ¥6,400",
    night: "มี: 16:00–20:00 ตั้งแต่กลางเดือนธันวาคมถึง 30 มีนาคม 2027",
    source: "rusutsu.com",
  },
];

const tourRows = [
  { type: "รถบัสอย่างเดียว", what: "ที่นั่งบนรถบัสไปลานสกี ซื้อบัตรลิฟต์สกีเอง และนำชุดอุปกรณ์สกีไปเองหรือเช่าที่ลานสกี", fits: "คนที่มีชุดอุปกรณ์สกีของตัวเอง", url: klookFor(teineSharedBusTransfer.url, LOCALE), label: "รถบัสไปเทเนะ" },
  { type: "บัตรลิฟต์สกี + รถบัส", what: "รถบัสไป-กลับและบัตรลิฟต์สกี 6 ชั่วโมงรวมอยู่ในแพ็กเกจเดียว", fits: "ผู้ที่ต้องการเล่นสกีบนหิมะพาวเดอร์ที่คิโรโระหรือไปนิเซโกะแบบ 1 วัน", url: klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE), label: "คิโรโระ บัตรลิฟต์สกี + รถบัส" },
  { type: "รวมทุกอย่าง (รวมค่าเช่า)", what: "รถรับส่ง บัตรลิฟต์สกี อุปกรณ์สกีหรือสโนว์บอร์ด รองเท้าสกี และชุดสกี", fits: "คนที่ไม่มีอุปกรณ์เลย และมือใหม่", url: klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE), label: "เทเนะ แบบรวมทุกอย่าง" },
  { type: "รวมคอร์สเรียนสกีแบบกลุ่ม", what: "รถรับส่ง ชุดอุปกรณ์สกี บัตรลิฟต์สกี และคอร์สเรียนกับครูผู้สอนที่พูดภาษาจีน", fits: "มือใหม่ที่อยากเรียนเป็นกลุ่ม", url: klookFor(teineChineseLessonDayTour.url, LOCALE), label: "เทเนะ พร้อมคอร์สเรียน" },
  { type: "คอร์สเรียนส่วนตัว", what: "เรียนสกีกับครูผู้สอนส่วนตัวตลอดทั้งวัน เลือกได้ว่าจะรวมรถรับส่งหรือไม่", fits: "ครอบครัว และผู้ที่เล่นสกีเป็นครั้งแรก", url: klookFor(teinePrivateSkiDayWithTransfer.url, LOCALE), label: "คอร์สเรียนสกีส่วนตัวที่เทเนะ 1 วัน" },
  { type: "สกีกลางคืน", what: "ช่วงค่ำที่เทเนะ รวมรถรับส่ง อุปกรณ์สกีให้เช่า และบัตรลิฟต์สกี", fits: "คนที่อยากเที่ยวในเมืองก่อนในช่วงกลางวัน", url: klookFor(teineNightSkiingTour.url, LOCALE), label: "ทัวร์เทเนะกลางคืน" },
  { type: "สกี + เที่ยวชม", what: "เล่นสกีครึ่งวันและเที่ยวโอตารุอีกครึ่งวัน", fits: "กลุ่มที่มีทั้งผู้ที่เล่นสกีและผู้ที่ไม่เล่นสกี", url: klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE), label: "โคคุไซ + โอตารุ" },
];

const seasonRows = [
  { resort: "ซัปโปโร เทเนะ", open: "22 พฤศจิกายน 2026 (เปิดแล้ว)", close: "5 พฤษภาคม 2027 (ตั้งแต่ 29 มีนาคมเปิดเฉพาะโซน Highland)", note: "ช่วงฤดูสกีปกติ 19 ธ.ค. – 7 มี.ค." },
  { resort: "คิโรโระ", open: "28 พฤศจิกายน 2026", close: "5 พฤษภาคม 2027", note: "ไฮซีซัน 12 ธ.ค. – 11 เม.ย." },
  { resort: "รุสุทสึ", open: "28 พฤศจิกายน 2026 (กำหนดการ)", close: "31 มีนาคม 2027", note: "ช่วงฤดูสกีปกติ 19 ธ.ค. – 14 มี.ค." },
];

const faqItems = [
  {
    q: "ไปเล่นสกีแบบไปเช้าเย็นกลับจากซัปโปโรได้ไหม",
    a: `ได้ ซัปโปโร เทเนะอยู่ห่างจากใจกลางซัปโปโรประมาณ 40 นาทีโดยรถยนต์ คิโรโระใช้เวลาประมาณ 1 ชั่วโมง 15 นาทีตามตารางของแพ็กเกจ Klook (ออกจากสถานีซัปโปโร 7:00 ถึงคิโรโระ 8:15) และรุสุทสึใช้เวลา 105 นาทีด้วยรถบัส RUSUTSU EXPRESS เทเนะเปิดเมื่อ 22 พฤศจิกายน 2026 ส่วนคิโรโระและรุสุทสึเปิด 28 พฤศจิกายน 2026 (เว็บไซต์ของลานสกี ตรวจสอบเทเนะเมื่อ ${TEINE_REREAD} และคิโรโระกับรุสุทสึเมื่อ ${REREAD}) ทัวร์สกีซัปโปโรรวมรถบัสและบัตรลิฟต์สกีไว้ด้วยกัน และแบบรวมทุกอย่างยังรวมค่าเช่าอุปกรณ์สกีและชุดสกีด้วย`,
  },
  {
    q: "ลานสกีไหนใกล้ซัปโปโรที่สุด",
    a: `ตามข้อมูลของลานสกี ลานสกีซัปโปโร เทเนะ อยู่ห่างจากใจกลางซัปโปโรประมาณ 40 นาทีเมื่อเดินทางโดยรถยนต์ หรือนั่งแท็กซี่ประมาณ 45 นาทีจากสถานี JR ซัปโปโร (ตรวจสอบเมื่อ ${TEINE_REREAD}) บัตรลิฟต์สกี 1 วันช่วงฤดูสกีปกติ (19 ธันวาคม 2026 ถึง 7 มีนาคม 2027) สำหรับผู้ใหญ่ราคา ¥9,800 ที่เคาน์เตอร์จำหน่ายตั๋ว หรือ ¥8,800 เมื่อซื้อออนไลน์`,
  },
  {
    q: "ฤดูสกีที่ซัปโปโรเริ่มเมื่อไร (2026-27)",
    a: `ซัปโปโร เทเนะเปิดเมื่อ 22 พฤศจิกายน 2026 ช้ากว่ากำหนดเดิม 1 วัน ส่วนคิโรโระและรุสุทสึเปิด 28 พฤศจิกายน 2026 (วันของรุสุทสึเป็นกำหนดการ) ช่วงฤดูสกีปกติซึ่งเปิดเส้นทางมากที่สุดเริ่ม 12 ธันวาคมที่คิโรโระ และ 19 ธันวาคมที่เทเนะและรุสุทสึ ตรวจสอบจากเว็บไซต์ของลานสกีเมื่อ ${REREAD} วันเปิดฤดูสกีขึ้นอยู่กับปริมาณหิมะ`,
  },
  {
    q: "เทเนะ คิโรโระ หรือรุสุทสึ ที่ไหนเหมาะกับทริปไปเช้าเย็นกลับ",
    a: "เทเนะเหมาะกับทริปที่สั้นที่สุดและสกีกลางคืน คิโรโระเหมาะกับผู้ที่ต้องการสัมผัสหิมะที่ลานสกีซึ่งใช้เวลาเดินทางประมาณ 1 ชั่วโมง 15 นาที โดยมีแพ็กเกจรวมบัตรลิฟต์สกีและรถบัสไว้ด้วยกัน รุสุทสึเหมาะกับผู้ที่ต้องการใช้เวลาเล่นสกีนานที่สุด แต่บัตรลิฟต์สกีแพงกว่า (¥16,700 ที่เคาน์เตอร์ในช่วงฤดูสกีปกติ) และนั่งรถ 105 นาทีต่อเที่ยว",
  },
  {
    q: "ทัวร์สกีซัปโปโร 1 วันรวมค่าเช่าอุปกรณ์สกีและคอร์สเรียนไหม",
    a: "บางทัวร์รวม ทัวร์เทเนะแบบรวมทุกอย่างรวมรถรับส่ง บัตรลิฟต์สกี อุปกรณ์สกีหรือสโนว์บอร์ด รองเท้าสกี และชุดสกี บางทัวร์เพิ่มคอร์สเรียนสกีแบบกลุ่มหรือแบบส่วนตัว แพ็กเกจรถบัสอย่างเดียวและแพ็กเกจบัตรลิฟต์สกี + รถบัสไม่รวมค่าเช่าอุปกรณ์สกี จึงควรดูรายการที่รวมในหน้ารายละเอียดแพ็กเกจบน Klook ก่อนจอง",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "โรงแรมรอบสถานีซัปโปโร",
    ctaLabel: "ดูโรงแรมซัปโปโรบน Klook →",
    url: klookFor(japanWinterStayAreas[6].url, LOCALE),
    why: "ทัวร์สกีและรถบัสทุกรายการในคู่มือนี้ออกจากใจกลางซัปโปโรตอนเช้าตรู่ การพักใกล้จุดขึ้นรถทำให้ไปทันเที่ยว 7:00 หรือ 8:00 ได้ง่าย",
  },
  {
    label: "บริการรถรับส่งแบบร่วมโดยสารจากสนามบินนิวชิโตเสะไปซัปโปโร",
    ctaLabel: "ดูรถรับส่งสนามบิน →",
    url: klookFor(newChitoseSapporoSharedTransfer.url, LOCALE),
    why: "จองที่นั่งจากสนามบินนิวชิโตเสะเข้าเมืองพร้อมสัมภาระไว้ก่อนเดินทาง แทนที่จะไปซื้อที่โถงผู้โดยสารขาเข้า",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "ลิฟต์หยุดเมื่อมีลมแรงและรถบัสล่าช้าเมื่อหิมะตก ข้อความจากผู้ให้บริการทัวร์และข้อมูลสถานะการให้บริการลิฟต์สกีจะส่งมาทางโทรศัพท์มือถือ ไม่ได้แจ้งผ่านป้ายประกาศ",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function SapporoSkiDayTripThPage({ updated }: { updated: PageUpdated }) {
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
            ทัวร์สกีซัปโปโร 2026-27: เทเนะ 40 นาที คิโรโระ รุสุทสึ เปรียบเทียบทัวร์ไปเช้าเย็นกลับ
          </h1>
          <p className={styles.heroSubtitle}>
            ลานสกี 3 แห่งที่ไปเช้าเย็นกลับจากโรงแรมในซัปโปโรได้ พร้อมเวลาเดินทาง ราคาบัตรลิฟต์สกีจากแหล่งทางการ สกีกลางคืน วันเปิดฤดูกาล และประเภทของทัวร์
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${monthLabel(updated.iso, LOCALE)}`, "ราคาบัตรลิฟต์สกีจากเว็บไซต์ทางการ พร้อมวันที่ตรวจสอบข้อมูล", "สกีกลางคืน", "เปรียบเทียบทัวร์"].map((t) => (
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
                <p className={styles.verdictStatLabel}>ใกล้ที่สุด</p>
                <p className={styles.verdictStatValue}>ซัปโปโร เทเนะ ประมาณ 40 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บัตรลิฟต์สกีเทเนะ 1 วัน</p>
                <p className={styles.verdictStatValue}>¥9,800 ที่เคาน์เตอร์จำหน่ายตั๋ว / ¥8,800 เมื่อซื้อออนไลน์</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ไกลออกไป</p>
                <p className={styles.verdictStatValue}>คิโรโระ (~1 ชม. 15 นาที) และรุสุทสึ (105 นาที)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>วันเปิดฤดูกาล</p>
                <p className={styles.verdictStatValue}>เทเนะเปิด 22 พ.ย. คิโรโระและรุสุทสึ 28 พ.ย. 2026</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              สำหรับ<strong>ทัวร์สกีซัปโปโร</strong>แบบไปเช้าเย็นกลับ <strong>ซัปโปโร เทเนะ</strong>อยู่ห่างจากใจกลางซัปโปโรประมาณ <strong>40 นาทีโดยรถยนต์</strong> และเปิดฤดูกาล 2026-27 เมื่อ <strong>22 พฤศจิกายน 2026</strong> ส่วน<strong>คิโรโระ</strong> (ประมาณ 1 ชั่วโมง 15 นาทีตามตารางของแพ็กเกจสกี) และ<strong>รุสุทสึ</strong> (<strong>105 นาที</strong>ด้วยรถบัส RUSUTSU EXPRESS) เปิด <strong>28 พฤศจิกายน 2026</strong> ในช่วงฤดูสกีปกติ บัตรลิฟต์สกี 1 วันสำหรับผู้ใหญ่ราคา ¥9,800 ที่เคาน์เตอร์จำหน่ายตั๋วของเทเนะ (¥8,800 เมื่อซื้อออนไลน์) ¥9,200 ที่คิโรโระ และ ¥16,700 ที่เคาน์เตอร์ของรุสุทสึ (ตรวจสอบเทเนะเมื่อ {TEINE_REREAD} คิโรโระและรุสุทสึเมื่อ {REREAD}) <strong>ทัวร์เทเนะแบบรวมทุกอย่าง</strong>รวมรถรับส่ง บัตรลิฟต์สกี อุปกรณ์สกีให้เช่า และชุดสกี จึงไม่ต้องเตรียมอุปกรณ์สกีไปเอง นิเซโกะก็ไปแบบวันเดียวได้เช่นกัน แต่ใช้เวลาเดินทางนานกว่า และมีคู่มือแยกไว้แล้ว
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                เทเนะ แบบรวมทุกอย่าง 1 วัน →
              </KlookLink>
              <KlookLink href={klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                คิโรโระ บัตรลิฟต์สกี + รถบัส →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ลานสกี</span>
          <h2 className={styles.sectionTitle}>ลานสกีไหนใกล้ซัปโปโรที่สุด</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ลานสกี<strong>ซัปโปโร เทเนะ</strong> อยู่ห่างจากใจกลางเมืองประมาณ 40 นาทีเมื่อเดินทางโดยรถยนต์ และเป็นแห่งเดียวในสามแห่งที่ซื้อตั๋วกลางคืนแล้วออกจากโรงแรมในซัปโปโรไปเล่นช่วงค่ำได้สะดวก คิโรโระและรุสุทสึใช้เวลาเดินทางนานกว่า และรุสุทสึมีราคาบัตรลิฟต์สกีสูงที่สุดในสามแห่ง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ลานสกี", "จากซัปโปโร", "วันเปิดฤดูสกี (2026-27)", "บัตรลิฟต์สกี 1 วัน (2026–27)", "สกีกลางคืน", "แหล่งข้อมูล"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {resortRows.map((row) => (
                    <tr key={row.resort}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.resort}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.opens}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.lift}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.night}</td>
                      <td style={{ fontSize: "0.8rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            จากหน้าบัตรลิฟต์สกีและหน้าการเดินทางของแต่ละลานสกี ตรวจสอบเมื่อ {REREAD} บัตรลิฟต์สกี 1 วันของเทเนะใช้ได้จนถึงเวลาปิดให้บริการสกีกลางคืน หน้าการเดินทางทางการของคิโรโระไม่ได้ระบุเวลาเดินทางจากซัปโปโร เวลาเดินทางไปคิโรโระจึงอ้างอิงจากตารางเวลาที่แสดงในหน้ารายละเอียดแพ็กเกจบน Klook ตารางราคาของคิโรโระมีหัวตารางเป็น 2025-26 แต่วันที่เป็นของฤดูกาล 2026–27 ราคาช่วงต้นฤดูและฤดูใบไม้ผลิถูกกว่า ดูตารางฤดูกาลด้านล่าง
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: 2026-11-22 (เทเนะ) https://sapporo-teine.com/snow/access และ https://sapporo-teine.com/snow/lift-time 2026-11-15 (คิโรโระ รุสุทสึ) https://www.kiroro.co.jp/lift_price/ https://rusutsu.com/en/winter-lift-tickets/ และ https://rusutsu.com/en/access-shuttle-bus-sapporo/
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สกีไปเช้าเย็นกลับจากซัปโปโร</span>
          <h2 className={styles.sectionTitle}>ไปเล่นสกีแบบไปเช้าเย็นกลับจากซัปโปโรได้ไหม</h2>
          <p className={styles.bodyText}>
            <strong>ได้ทั้งสามแห่ง</strong> เทเนะใกล้ที่สุด ขับรถประมาณ 40 นาที หรือนั่ง JR ไปสถานีเทเนะแล้วต่อรถบัส JR Hokkaido Bus อีก 16 นาที สำหรับคิโรโระ รถบัสในแพ็กเกจของ Klook ออกจากสถานีซัปโปโร 7:00 และถึงลานสกี 8:15 สำหรับรุสุทสึ รถบัส RUSUTSU EXPRESS ออกจากใจกลางซัปโปโร 8:00 ถึง 9:45–10:05 และออกจากลานสกี 16:40–17:00 ถึงซัปโปโร 18:45 รถบัสนี้ให้บริการตั้งแต่ 28 พฤศจิกายน 2026 ถึง 31 มีนาคม 2027 และต้องจองออนไลน์ภายใน 15:00 ของวันก่อนเดินทาง
          </p>
          <p className={styles.bodyText}>
            <strong>นิเซโกะ</strong>ก็มีแพ็กเกจบัตรลิฟต์สกี + รถบัสแบบวันเดียวจากซัปโปโร แต่นั่งรถนานกว่า ถ้าจะค้างที่รีสอร์ต เรียนสกี หรือดูข้อมูลพื้นที่ทั้ง 4 แห่งของนิเซโกะ ดู<Link href="/th/guides/attractions/niseko-ski-tours">คู่มือทัวร์สกีนิเซโกะ</Link> ส่วนรถบัสไปลานสกีและรถบัสของ Chuo Bus พร้อมตารางเดินรถช่วงฤดูหนาว ดูได้ในคู่มือ <Link href="/th/guides/transport/sapporo-to-niseko-transfer">รถบัสจากซัปโปโรไปนิเซโกะ</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(nisekoHirafuLiftPassBusTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              นิเซโกะ บัตรลิฟต์สกี + รถบัสจากซัปโปโร →
            </KlookLink>
          </div>
          <Stay22Map place="sapporoStation" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ทัวร์สกีซัปโปโร เทเนะ</span>
          <h2 className={styles.sectionTitle}>ทัวร์สกีซัปโปโรรวมค่าเช่าอุปกรณ์สกีและคอร์สเรียนไหม</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>บางทัวร์รวม บางทัวร์ไม่รวม</strong> ทัวร์เทเนะแบบรวมทุกอย่างรวมรถรับส่ง บัตรลิฟต์สกี อุปกรณ์สกีหรือสโนว์บอร์ด รองเท้าสกี และชุดสกี ทัวร์ที่รวมคอร์สเรียนสกีจะมีครูผู้สอนด้วย ส่วนแพ็กเกจรถบัสอย่างเดียวและแพ็กเกจบัตรลิฟต์สกี + รถบัส ต้องเช่าอุปกรณ์เอง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ประเภท", "สิ่งที่รวมในการจอง", "เหมาะกับ", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.type}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.type}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.fits}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.label} →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            จากหน้ารายละเอียดแพ็กเกจแต่ละรายการบน Klook ตรวจสอบเมื่อ {OWN} ไม่ได้ระบุราคา เพราะราคาบน Klook เปลี่ยนตามวันที่ จุดขึ้นรถ ภาษาที่ใช้สอน ข้อจำกัดอายุ และเงื่อนไขกรณีลิฟต์สกีหยุดให้บริการเนื่องจากลมแรง กำหนดไว้ในแต่ละหน้ารายละเอียดแพ็กเกจ รายการคอร์สเรียนส่วนตัวแบบไม่รวมรถรับส่ง (เทเนะ ภูเขาโมอิวะ หรือบังเค) ให้ผู้เรียนจัดการเช่าอุปกรณ์เอง และต้องมีประกันอุบัติเหตุก่อนเรียน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teinePrivateSkiLessons.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              คอร์สเรียนส่วนตัวที่เทเนะ →
            </KlookLink>
            <KlookLink href={klookFor(sapporoSkiSnowboardListUrl, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์สกีซัปโปโรทั้งหมดบน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เลือกลานสกี</span>
          <h2 className={styles.sectionTitle}>เทเนะ คิโรโระ หรือรุสุทสึ เลือกที่ไหนดี</h2>
          <p className={styles.bodyText}>
            เลือก<strong>เทเนะ</strong>ถ้ามีเวลาน้อย เพิ่งเริ่มเล่นสกี หรือต้องการเล่นสกีกลางคืนหลังจากเที่ยวในเมืองช่วงบ่าย เลือก<strong>คิโรโระ</strong>ถ้าอยากไปลานสกีที่อยู่ห่างออกไปประมาณ 1 ชั่วโมง 15 นาที พร้อมแพ็กเกจที่รวมรถบัสและบัตรลิฟต์สกี 6 ชั่วโมง เลือก<strong>รุสุทสึ</strong>หากต้องการใช้เวลาเล่นสกีนานที่สุด แต่ราคาที่เคาน์เตอร์สูงที่สุด (ผู้ใหญ่ ¥16,700 ในช่วงฤดูสกีปกติ ¥13,200 ออนไลน์) และนั่งรถบัส 105 นาทีต่อเที่ยว สำหรับครอบครัว บัตรเด็ก (4–12 ปี) ของเทเนะราคา ¥6,500 ที่เคาน์เตอร์จำหน่ายตั๋วในช่วงฤดูสกีปกติ และเด็กอายุไม่เกิน 3 ปีใช้ลิฟต์สกีได้ฟรี
          </p>
          <p className={styles.bodyText}>
            ถ้าในกลุ่มมีทั้งผู้ที่เล่นสกีและผู้ที่ไม่เล่นสกี ทริปลานสกีซัปโปโรโคคุไซ + โอตารุแบ่งเวลาระหว่างหิมะกับเมืองริมคลอง และลานสกีอาซาริงาวะในเมืองโอตารุเป็นทริปสกีที่ใช้เวลาน้อยที่สุดในย่านโอตารุ ส่วนการเที่ยวในเมืองอยู่ใน<Link href="/th/guides/attractions/otaru-day-trip-from-sapporo">คู่มือเที่ยวโอตารุ 1 วันจากซัปโปโร</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              สกีโคคุไซ + โอตารุ →
            </KlookLink>
            <KlookLink href={klookFor(otaruAsarigawaSkiDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              สกีโอตารุ อาซาริงาวะ 1 วัน →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สกีกลางคืน</span>
          <h2 className={styles.sectionTitle}>สกีกลางคืนที่เทเนะคุ้มไหม</h2>
          <p className={styles.bodyText}>
            <strong>คุ้ม ถ้าใช้ช่วงกลางวันเที่ยวในซัปโปโรก่อน</strong> เทเนะเปิดให้เล่นสกีกลางคืนเวลา <strong>16:00–20:00 น.</strong> (ลิฟต์เที่ยวสุดท้าย 19:40) ที่โซน Olympia ตั้งแต่ 5 ธันวาคม 2026 ถึง 28 มีนาคม 2027 ตั๋วกลางคืนสำหรับผู้ใหญ่ราคา ¥3,900 ที่เคาน์เตอร์จำหน่ายตั๋ว หรือ ¥2,900 ออนไลน์ และสำหรับเด็ก ¥2,800 / ¥1,800 ตั๋วนี้ใช้ได้เฉพาะโซน Olympia บริเวณเชิงเขา ส่วนโซน Highland บนภูเขาไม่เปิดช่วงกลางคืน รุสุทสึก็เปิด 16:00–20:00 ตั้งแต่กลางเดือนธันวาคม แต่นั่งรถ 105 นาทีต่อเที่ยว จึงเป็นทริปช่วงค่ำที่ใช้เวลานานมาก
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teineNightSkiingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์สกีกลางคืนที่เทเนะ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ฤดูกาล</span>
          <h2 className={styles.sectionTitle}>ฤดูสกีที่ซัปโปโรเริ่มเมื่อไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>ปลายเดือนพฤศจิกายน</strong> เทเนะเปิดเมื่อ 22 พฤศจิกายน 2026 ส่วนคิโรโระและรุสุทสึเปิด 28 พฤศจิกายน ช่วงต้นฤดูราคาถูกกว่าแต่เปิดเส้นทางน้อยกว่า ส่วนช่วงฤดูสกีปกติเริ่มกลางเดือนธันวาคม
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ลานสกี", "วันเปิดฤดูสกี", "วันสิ้นสุดฤดูสกี", "ช่วงฤดูสกีปกติ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seasonRows.map((row) => (
                    <tr key={row.resort}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.resort}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.close}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            sapporo-teine.com, kiroro.co.jp และ rusutsu.com ตรวจสอบเมื่อ {REREAD} วันเปิดฤดูสกีขึ้นอยู่กับปริมาณหิมะ บัตร 1 วันสำหรับผู้ใหญ่ช่วงต้นฤดู: เทเนะ ¥9,400 / ¥8,400 ออนไลน์ (ถึง 18 ธ.ค.) คิโรโระ ¥5,800 (ถึง 11 ธ.ค.) รุสุทสึ ¥7,900 ที่เคาน์เตอร์จำหน่ายตั๋ว (ถึง 11 ธ.ค.)
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: 2026-11-22 (เทเนะ) https://sapporo-teine.com/snow/ 2026-11-15 (คิโรโระ รุสุทสึ) https://www.kiroro.co.jp/operating_hours/ และ https://rusutsu.com/en/winter-lift-tickets/
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ควรจองเมื่อไร และถ้าวันนั้นลมแรงจะเป็นอย่างไร</h2>
          <p className={styles.bodyText}>
            จองอย่างช้าที่สุดวันก่อนเดินทาง รถบัส RUSUTSU EXPRESS ปิดรับจองเวลา 15:00 ของวันก่อนเดินทาง และบัตรลิฟต์สกีออนไลน์ของเทเนะถูกกว่าราคาที่เคาน์เตอร์จำหน่ายตั๋ว ¥1,000 ถ้าวันเดินทางตรงกับเทศกาลหิมะเดือนกุมภาพันธ์ ให้จองโรงแรมในซัปโปโรก่อน วันจัดงานอยู่ใน<Link href="/th/guides/attractions/sapporo-snow-festival-tours">คู่มือเทศกาลหิมะซัปโปโร</Link> และ<Link href="/th/guides/attractions/sapporo-snow-festival-itinerary">แผนเที่ยวเทศกาลหิมะซัปโปโร 3 วัน</Link>เว้นวันที่ 3 ไว้สำหรับไปเล่นสกี วันที่ลมแรง ลิฟต์ด้านบนอาจไม่เปิด และเทเนะแจ้งว่าเวลาเปิดเปลี่ยนตามสภาพอากาศ การคืนเงินหรือเลื่อนวันของทัวร์กำหนดไว้ในแต่ละหน้ารายละเอียดแพ็กเกจ จึงควรอ่านเงื่อนไขการยกเลิกก่อนเลือกวัน
          </p>
          <p className={styles.bodyText}>
            <strong>ประกัน:</strong> บางรายการที่มีคอร์สเรียนสกีกำหนดให้มีประกันอุบัติเหตุ และประกันเดินทางแบบทั่วไปอาจไม่คุ้มครองการเล่นสกี คู่มือ <Link href="/th/guides/money/japan-ski-travel-insurance">ประกันเดินทางเล่นสกีญี่ปุ่น</Link> อธิบายสิ่งที่ต้องตรวจสอบ รวมถึงสิ่งที่ทริปสกีครอบครัวที่ฮอกไกโดต้องมี
          </p>
        </section>

        <KlookTripPrep
          label="จองพร้อมทัวร์"
          heading="สิ่งที่ควรจองวันเดียวกับทัวร์สกี"
          intro="ที่พักใกล้จุดขึ้นรถ รถรับส่งสนามบิน และอินเทอร์เน็ตมือถือ ราคาบน Klook เปลี่ยนตามวันที่ จึงควรเปิดหน้ารายละเอียดแพ็กเกจเพื่อดูราคาของวันเดินทาง"
          items={tripPrep}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การแต่งกาย</span>
          <h2 className={styles.sectionTitle}>หากไม่มีอุปกรณ์สกีเป็นของตัวเอง ควรแต่งกายอย่างไร</h2>
          <p className={styles.bodyText}>
            จองทัวร์ที่รวมค่าเช่าชุดสกี ทัวร์เทเนะแบบรวมทุกอย่าง 1 วันระบุว่ารวมอุปกรณ์สกีหรือสโนว์บอร์ด รองเท้าสกี และชุดสกี ควรนำถุงมือ หมวก แว่นตาสกี (หากมี) และเสื้อผ้ากันหนาวสำหรับสวมด้านในไปเอง แพ็กเกจบัตรลิฟต์สกี + รถบัสไม่รวมค่าเช่าอุปกรณ์สกี จึงต้องเช่าเพิ่มที่ลานสกี หรือเลือกทัวร์แบบรวมทุกอย่าง
          </p>
        </section>

        <BookingEsimCard lead="ข้อความเรื่องจุดขึ้นรถ สถานะลิฟต์ และเวลารถบัสส่งมาที่โทรศัพท์ทั้งหมด เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ราคาบัตรลิฟต์สกี 2026-27: <Link href="/guides/attractions/sapporo-teine-lift-ticket" hrefLang="en" style={redLink}>ซัปโปโร เทเนะ (ภาษาอังกฤษ)</Link> ¥8,800 ออนไลน์ <Link href="/guides/attractions/sapporo-kokusai-lift-ticket" hrefLang="en" style={redLink}>บัตรลิฟต์สกีซัปโปโรโคคุไซ (ภาษาอังกฤษ)</Link> ¥6,700 ออนไลน์ <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={redLink}>บัตรลิฟต์สกีคิโรโระ (ภาษาอังกฤษ)</Link> ¥9,200 และ <Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en" style={redLink}>รุสุทสึ (ภาษาอังกฤษ)</Link> ¥13,200 ออนไลน์ สำหรับผู้ใหญ่ 1 คน 1 วันในช่วงฤดูสกีปกติ
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="ทัวร์สกีซัปโปโรแบบไปเช้าเย็นกลับบน Klook"
          intro="ทัวร์เทเนะทั้งกลางวันและกลางคืน ทริปส่วนตัว 1 วัน และแพ็กเกจบัตรลิฟต์สกี + รถบัสไปคิโรโระ สิ่งที่รวมและจุดขึ้นรถอยู่ในแต่ละหน้ารายละเอียดแพ็กเกจ"
          tours={[
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, {
              title: "ทริปสกีหรือสโนว์บอร์ด 1 วันที่ซัปโปโร เทเนะ แบบรวมทุกอย่าง",
              desc: "ทริปเล่นสกีที่เทเนะจากซัปโปโรโดยไม่ต้องเตรียมอุปกรณ์สกีไปเอง: รถรับส่ง บัตรลิฟต์สกี อุปกรณ์สกีหรือสโนว์บอร์ด รองเท้าสกี และชุดสกีรวมอยู่ในแพ็กเกจเดียว เป็นแพ็กเกจที่เหมาะสำหรับผู้เล่นมือใหม่",
            }),
            withKlookLocale(teineNightSkiingTour, LOCALE, {
              title: "ทัวร์สกีกลางคืนที่ซัปโปโร เทเนะ จากซัปโปโร",
              desc: "เดินทางจากซัปโปโรไปเล่นสกีช่วงค่ำที่เทเนะ รวมรถรับส่ง อุปกรณ์สกีให้เช่า และบัตรลิฟต์สกี สำหรับคนที่เที่ยวในเมืองก่อนในช่วงกลางวัน",
            }),
            withKlookLocale(teinePrivateSkiDayWithTransfer, LOCALE, {
              title: "คอร์สเรียนสกีส่วนตัว 1 วันที่ซัปโปโร เทเนะ พร้อมรถรับส่ง",
              desc: "เรียนสกีกับครูผู้สอนส่วนตัวตลอดทั้งวันที่เทเนะ พร้อมรถรับส่งจากซัปโปโร สำหรับผู้ที่เล่นสกีเป็นครั้งแรกหรือครอบครัว",
            }),
            withKlookLocale(kiroroLiftPassShuttleFromSapporo, LOCALE, {
              title: "บัตรลิฟต์สกีคิโรโระ 6 ชั่วโมง และรถรับส่งไป-กลับจากซัปโปโร",
              desc: "ทริปหิมะพาวเดอร์ที่คิโรโระจากซัปโปโร: รถบัสไปลานสกีไป-กลับและบัตรลิฟต์สกี 6 ชั่วโมงรวมอยู่ในแพ็กเกจเดียว",
            }),
          ]}
        />

        <div className={styles.pickCtaRow} style={{ marginTop: "1rem", justifyContent: "center" }}>
          <KlookLink href={klookFor(sapporoTeineDestinationUrl, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            ทุกรายการของซัปโปโร เทเนะบน Klook →
          </KlookLink>
        </div>

        <Related
          items={[
            { href: "/th/guides/attractions/niseko-ski-tours", title: "ทัวร์สกีนิเซโกะ (2027): รถรับส่ง คอร์สเรียน และพื้นที่ 4 แห่ง" },
            { href: "/th/guides/attractions/sapporo-snow-festival-tours", title: "เทศกาลหิมะซัปโปโร 2027" },
            { href: "/th/guides/attractions/otaru-day-trip-from-sapporo", title: "เที่ยวโอตารุ 1 วันจากซัปโปโร" },
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/hokkaido-7-day-itinerary", title: "แผนเที่ยวฮอกไกโด 7 วัน" },
            { href: "/th/guides/money/japan-ski-travel-insurance", title: "ประกันเดินทางเล่นสกีญี่ปุ่น" },
            { href: "/th/guides/attractions/japan-winter-itinerary", title: "แผนเที่ยวญี่ปุ่นหน้าหนาว" },
            { href: "/guides/attractions/japan-ski-trip-itinerary", title: "แผนทริปสกีญี่ปุ่น (ภาษาอังกฤษ)" },
            { href: "/guides/attractions", title: "ที่เที่ยวอื่น ๆ ในญี่ปุ่น → (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เดินทางจากซัปโปโรถึงลานสกีใน 40 นาที</h2>
            <p className={styles.ctaBannerDesc}>
              เทเนะแบบรวมทุกอย่าง หรือคิโรโระพร้อมบัตรลิฟต์สกีและรถบัส
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                เทเนะ แบบรวมทุกอย่าง 1 วัน →
              </KlookLink>
              <KlookLink href={klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                คิโรโระ บัตรลิฟต์สกี + รถบัส →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
