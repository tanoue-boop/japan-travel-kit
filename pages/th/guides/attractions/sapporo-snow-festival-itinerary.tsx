import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoSnowFestivalStayAreas,
  sapporoJozankeiBuddhaDayTour,
  teineAllInclusiveSkiDayTrip,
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

// Mirrors the English guide (pages/guides/attractions/sapporo-snow-festival-itinerary.tsx) as of
// 18 December 2026, section for section (task jtk-20261218-TR02). Every figure, date and source comes
// from that page; none was added for this edition. Proper nouns follow the Thai
// sapporo-snow-festival-tours page (สถานที่จัดงานโอโดริ / ซูซูกิโนะ / สึโดมุ, Otaru Snow Light Path).
// The title leads with เทศกาลหิมะซัปโปโร แผนเที่ยว so it does not compete with the tours page.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/sapporo-snow-festival-itinerary";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "แผนเที่ยวเทศกาลหิมะซัปโปโร" }];

const CHECKED = dateLabel("2026-12-05", LOCALE);
const AIRPORT_FARE = "¥1,230";
const OTARU_FARE = "¥800";
const SUBWAY_FARE = "¥210";

type DayRow = { time: string; place: string; move: string; book: string; klook?: { label: string; url: string } };

const day1: DayRow[] = [
  {
    time: "ช่วงเช้า",
    place: "สนามบินนิวชิโตเสะ → สถานีซัปโปโร ฝากกระเป๋าไว้ที่โรงแรม",
    move: `JR Rapid Airport 33 นาที (Special Rapid) หรือ 37 นาที ${AIRPORT_FARE} ช่วงกลางวันมีชั่วโมงละ 6 เที่ยว`,
    book: "รถไฟไม่ต้องจอง สิ่งที่ควรจองก่อนเดินทางคือรถรับส่งจากสนามบินถึงหน้าโรงแรม",
    klook: { label: "รถรับส่งสนามบินนิวชิโตเสะ", url: klookFor(newChitoseAirportTransfers.url, LOCALE) },
  },
  {
    time: "13:00–16:00",
    place: "สถานที่จัดงานโอโดริตอนกลางวัน จากนิชิ 1 ถึงนิชิ 11 (ประติมากรรมหิมะขนาดใหญ่อยู่ที่นิชิ 4, 5, 7, 8 และ 10 การประกวดประติมากรรมหิมะนานาชาติอยู่ที่นิชิ 11)",
    move: `รถไฟใต้ดินไปสถานีโอโดริ ${SUBWAY_FARE} หรือเดินจากสถานีซัปโปโร ซึ่งส่วนใหญ่เดินใต้ดินได้`,
    book: "ไม่ต้อง เข้าฟรี",
    klook: { label: "eSIM ญี่ปุ่น", url: klookFor(klookEsim.url, LOCALE) },
  },
  {
    time: "16:30–17:30",
    place: "จุดชมวิวหอโทรทัศน์ซัปโปโร ที่ปลายด้านนิชิ 1 ของสถานที่จัดงานโอโดริ",
    move: "เดินภายในสถานที่จัดงาน",
    book: "ไม่ต้อง ซื้อตั๋วที่ช่องขายตั๋วชั้น 3 ผู้ใหญ่ ¥1,200 เปิดถึง 22:00 (เวลาเข้าชมได้ช้าที่สุด 21:50)",
  },
  {
    time: "17:30–20:00",
    place: "ชมไฟประดับที่สถานที่จัดงานโอโดริ (ถึง 22:00) และมื้อเย็น",
    move: "เดิน",
    book: "ไม่ต้อง",
  },
  {
    time: "20:00–22:00",
    place: "สถานที่จัดงานซูซูกิโนะ: ประติมากรรมน้ำแข็งบนถนนเอคิมาเอะ-โดริ มินามิ 4–6",
    move: `รถไฟใต้ดินสายนัมโบกุ 1 สถานี (${SUBWAY_FARE}) หรือเดินไปอีกไม่กี่ช่วงถนน`,
    book: "ไม่ต้อง เปิดไฟถึง 23:00 (วันที่ 11 ก.พ. ถึง 22:00)",
  },
];

const day2: DayRow[] = [
  {
    time: "ช่วงเช้า",
    place: "ซัปโปโร → โอตารุ (ถ้าจะดู Otaru Snow Light Path วันที่ 2 ต้องตรงกับวันที่ 6–11 ก.พ.)",
    move: `JR Rapid Airport ประมาณ 35 นาที เที่ยวละ ${OTARU_FARE}`,
    book: "รถไฟไม่ต้องจอง หรือเลือกเดินทางกับทัวร์พร้อมไกด์ก็ได้",
    klook: { label: "ทัวร์โอตารุและสวนหิมะ", url: klookFor(otaruSnowParkDayTour.url, LOCALE) },
  },
  {
    time: "11:00–16:00",
    place: "คลองโอตารุ ถนนซาไกมาจิ และมื้อกลางวัน",
    move: "เดินจากสถานีโอตารุ",
    book: "ไม่ต้อง",
  },
  {
    time: "ช่วงพลบค่ำ",
    place: "Otaru Snow Light Path: คลองโอตารุและทางรถไฟเทมิยะสายเก่า (มีที่ Otaru Art Base และ Otaru Port Square ด้วย)",
    move: "เดิน คลองและทางรถไฟเทมิยะสายเก่าเดินจากสถานีได้",
    book: "ไม่ต้อง เวลาเปิดไฟปี 2027 ยังไม่ประกาศ",
  },
  {
    time: "ช่วงค่ำ",
    place: "กลับซัปโปโร",
    move: `JR ประมาณ 35 นาที ${OTARU_FARE}`,
    book: "ไม่ต้อง",
  },
];

const day3: DayRow[] = [
  {
    time: "10:00–13:00",
    place: "ทางเลือก A: สถานที่จัดงานสึโดมุ สไลเดอร์หิมะและกิจกรรมเล่นหิมะ (เปิด 10:00–16:00)",
    move: "รถไฟใต้ดินสายโทโฮไปซากาเอะมาจิ แล้วต่อรถชัตเทิลบัสหรือเดินประมาณ 15 นาที",
    book: "เข้าชมไม่ต้องจอง บางกิจกรรมมีค่าใช้จ่าย",
  },
  {
    time: "14:00–16:45",
    place: "ทางเลือก A: จุดชมวิวฮิตสึจิงาโอกะ (羊ヶ丘展望台) รูปปั้นดร.คลาร์ก และพิพิธภัณฑ์เทศกาลหิมะ",
    move: "รถไฟใต้ดินสายโทโฮไปฟุกุซึมิ แล้วต่อรถบัสประมาณ 10 นาที",
    book: "ไม่ต้อง ซื้อตั๋วหน้างาน ผู้ใหญ่ ¥1,000 เวลาเข้าชมได้ช้าที่สุด 16:45",
  },
  {
    time: "ทั้งวัน",
    place: "ทางเลือก B: เล่นสกี 1 วันที่ซัปโปโร เทเนะ",
    move: "รถทัวร์จากใจกลางซัปโปโร",
    book: "ต้องจอง จองทัวร์ที่รวมอุปกรณ์และบัตรลิฟต์สกี",
    klook: { label: "ทริปสกีเทเนะแบบรวมทุกอย่าง", url: klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE) },
  },
  {
    time: "ช่วงค่ำ",
    place: "ดูไฟประดับที่โอโดริอีกครั้ง หรือบินกลับ",
    move: `JR ไปสนามบินนิวชิโตเสะ ${AIRPORT_FARE}`,
    book: "ถ้าเที่ยวต่อไปฟุราโนะหรือโนโบริเบ็ตสึ ให้เทียบราคา Area Pass",
    klook: { label: "Sapporo–Furano Area Pass", url: klookFor(sapporoFuranoAreaPass.url, LOCALE) },
  },
];

const siteRows = [
  {
    site: "ทั้ง 3 สถานที่จัดงาน",
    dates: "4 (พฤ.) – 11 (พฤ. วันหยุด) ก.พ. 2027",
    hours: "โอโดริและซูซูกิโนะชมได้ตลอดเวลา สึโดมุ 10:00–16:00",
    where: "ใจกลางซัปโปโร และสึโดมุในเขตฮิงาชิ",
    entry: "ฟรี",
  },
  {
    site: "สถานที่จัดงานโอโดริ",
    dates: "4–11 ก.พ. 2027",
    hours: "ชมได้ตลอดเวลา เปิดไฟถึง 22:00",
    where: "สวนโอโดริ นิชิ 1 ถึงนิชิ 11 สถานีโอโดริ",
    entry: "ฟรี (ลานสเก็ตที่นิชิ 3 มีค่าใช้จ่าย)",
  },
  {
    site: "สถานที่จัดงานซูซูกิโนะ",
    dates: "4–11 ก.พ. 2027",
    hours: "ชมได้ตลอดเวลา เปิดไฟถึง 23:00 (วันสุดท้าย 22:00)",
    where: "ถนนเอคิมาเอะ-โดริ มินามิ 4 ถึงมินามิ 6 สถานีซูซูกิโนะ",
    entry: "ฟรี",
  },
  {
    site: "สถานที่จัดงานสึโดมุ",
    dates: "4–11 ก.พ. 2027",
    hours: "10:00–16:00 ช่วงคนแน่นอาจปิดรับกิจกรรมก่อนเวลา",
    where: "Sapporo Community Dome สึโดมุ จากสถานีซากาเอะมาจิต่อรถชัตเทิลหรือเดิน 15 นาที",
    entry: "ฟรี บางกิจกรรมมีค่าใช้จ่าย",
  },
];

const bookRows = [
  {
    when: "ตอนนี้ (ธันวาคม)",
    what: "โรงแรมสำหรับเข้าพักในช่วงเทศกาล",
    why: "เทศกาลจัด 8 วันที่กำหนดแน่นอนในเมืองเดียว การจองห้องพักใกล้โอโดริ ซูซูกิโนะ และสถานีซัปโปโรจึงเป็นสิ่งที่หาทดแทนไม่ได้ ราคาห้องพักแตกต่างกันตามวันที่เข้าพัก ลองเทียบราคาคืนช่วงเทศกาลกับสัปดาห์ถัดไปเพื่อดูว่าช่วงเทศกาลแพงขึ้นเท่าไร",
  },
  {
    when: "ภายในประมาณ 31 ธันวาคม",
    what: "ทัวร์ไปเช้าเย็นกลับ (โอตารุ เล่นสกี)",
    why: "ทัวร์ที่ออกในฮอกไกโดช่วงกุมภาพันธ์อาจถูกยกเลิกเพราะหิมะ จึงควรจองไว้แต่เนิ่น ๆ และอ่านเงื่อนไขการยกเลิกขณะที่ยังเปลี่ยนแผนได้",
  },
  {
    when: "ก่อนเดินทาง",
    what: "eSIM และรถรับส่งสนามบินถ้ามีกระเป๋าเยอะหรือถึงดึก",
    why: `รถไฟราคา ${AIRPORT_FARE} และไม่ต้องจอง แต่บริการรถรับส่งและอินเทอร์เน็ตมือถือต้องเตรียมไว้ก่อน`,
  },
  {
    when: "วันที่ไป",
    what: "หอโทรทัศน์ ฮิตสึจิงาโอกะ ตั๋ว JR",
    why: "ซื้อได้ที่ช่องขายตั๋วหน้างานหรือที่สถานีทั้งหมด: ¥1,200, ¥1,000 และค่าโดยสาร",
  },
];

const gearRows = [
  {
    item: "รองเท้าบูตกันลื่น หรือแผ่นกันลื่นแบบสวมรองเท้า",
    why: "พื้นเป็นหิมะอัดแน่นและน้ำแข็งตลอดช่วงเทศกาล",
    where: "แผ่นกันลื่นประมาณ ¥1,000 ที่ร้านทางการของเทศกาลในสถานที่จัดงานโอโดริ ร้านสะดวกซื้อ และร้านค้าในสถานี ร้านทางการให้ยืมไม้เท้าฟรี",
  },
  {
    item: "หมวก ถุงมือ ผ้าพันคอ",
    why: "อุณหภูมิต่ำสุดเฉลี่ยรายวันของเดือนกุมภาพันธ์คือ −6.2°C และมีการเปิดไฟประดับประติมากรรมหลังฟ้ามืด",
    where: "เตรียมจากบ้าน ร้านสะดวกซื้อในซัปโปโรก็มีของพื้นฐานขาย",
  },
  {
    item: "เสื้อหลายชั้นที่ถอดได้",
    why: "อุณหภูมิสูงสุดเฉลี่ยรายวันข้างนอก 0.4°C แต่รถไฟใต้ดิน ทางเดินใต้ดิน และร้านค้าเปิดฮีตเตอร์",
    where: "เตรียมจากบ้าน",
  },
  {
    item: "เสื้อชั้นนอกกันน้ำ",
    why: "เดือนกุมภาพันธ์ตามค่าเฉลี่ยมีหิมะตก 116 ซม.",
    where: "เตรียมจากบ้าน",
  },
  {
    item: "อินเทอร์เน็ตมือถือ",
    why: "ใช้ดูแผนที่ เวลารถไฟ และประกาศของเทศกาลระหว่างเดินทาง",
    where: "เตรียม eSIM ก่อนเดินทาง",
  },
];

const faqItems = [
  {
    q: "เทศกาลหิมะซัปโปโร 2027 จัดเมื่อไร?",
    a: `4 (พฤ.) ถึง 11 (พฤ. วันหยุด) กุมภาพันธ์ 2027 รวม 8 วัน ทั้ง 3 สถานที่จัดงาน คือโอโดริ ซูซูกิโนะ และสึโดมุ ตามประกาศของคณะกรรมการจัดงานเทศกาลหิมะซัปโปโร ครั้งที่ 77 และหน้ากิจกรรมของสมาคมการท่องเที่ยวซัปโปโร เข้าชมฟรี ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "เที่ยวเทศกาลหิมะซัปโปโรต้องใช้กี่วัน? 3 วันพอไหม?",
    a: "3 วันพอ: วันแรกดูโอโดริและหอโทรทัศน์ตอนกลางวัน แล้วชมไฟประดับที่ซูซูกิโนะตอนค่ำ วันที่สองไปโอตารุและ Otaru Snow Light Path (6–13 ก.พ. 2027) วันที่สามไปสถานที่จัดงานสึโดมุกับฮิตสึจิงาโอกะ หรือไปเล่นสกี โอโดริเปิดไฟถึง 22:00 และซูซูกิโนะถึง 23:00 สถานที่จัดงานในเมืองจึงดูครบได้ในบ่ายและค่ำวันเดียว",
  },
  {
    q: "ช่วงเทศกาลหิมะควรพักที่ไหน?",
    a: "โอโดริ ซูซูกิโนะ หรือสถานีซัปโปโร โอโดริคือสถานที่จัดงานหลัก ซูซูกิโนะมีประติมากรรมน้ำแข็งที่เปิดไฟถึง 23:00 อยู่หน้าที่พัก ส่วนสถานีซัปโปโรเป็นที่รถไฟจากสนามบินมาถึง ห่างโอโดริ 1 สถานีรถไฟใต้ดินและเดินใต้ดินได้เกือบตลอดทาง จองทันทีที่วันเดินทางแน่นอน การจองห้องพักในช่วงเทศกาลเป็นสิ่งที่หาทดแทนไม่ได้",
  },
  {
    q: "ควรไป Otaru Snow Light Path ด้วยไหม?",
    a: "ควร ถ้ามีวันหนึ่งตรงกับ 6–11 กุมภาพันธ์ 2027 ซึ่งเป็นช่วงที่สองงานจัดพร้อมกัน โอตารุอยู่ห่างจากซัปโปโรประมาณ 35 นาทีด้วย JR Rapid Airport เที่ยวละ ¥800 และ Snow Light Path ประดับไฟที่คลองโอตารุและทางรถไฟเทมิยะสายเก่า เวลาเปิดไฟปี 2027 ยังไม่ประกาศ",
  },
  {
    q: "จากสนามบินนิวชิโตเสะไปงานเทศกาลหิมะอย่างไร?",
    a: "นั่ง JR Rapid Airport ไปสถานีซัปโปโร: Special Rapid ที่เร็วที่สุด 33 นาที หรือ Rapid 37 นาที ¥1,230 ช่วงกลางวันมีชั่วโมงละ 6 เที่ยว จากสถานีซัปโปโรไปโอโดริ 1 สถานีรถไฟใต้ดิน (¥210) และไปซูซูกิโนะ 2 สถานี",
  },
];

const TITLE = "เทศกาลหิมะซัปโปโร แผนเที่ยว 3 วัน 2027: ซัปโปโรและโอตารุ";
const DESC =
  "เทศกาลหิมะซัปโปโร แผนเที่ยว 3 วัน (4–11 ก.พ. 2027): โอโดริ หอโทรทัศน์ ประติมากรรมน้ำแข็งซูซูกิโนะ Otaru Snow Light Path แล้วต่อด้วยสึโดมุหรือเล่นสกี เข้าชมฟรี";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

function DayTable({ rows }: { rows: DayRow[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {["เวลา", "สถานที่", "การเดินทาง", "ต้องจองไหม?", "Klook"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.time + row.place}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.move}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.book}</td>
                <td style={{ fontSize: "0.86rem" }}>
                  {row.klook ? (
                    <KlookLink href={row.klook.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                      {row.klook.label} →
                    </KlookLink>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const sourceNote = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function SapporoSnowFestivalItineraryPage({ updated }: { updated: PageUpdated }) {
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
            เทศกาลหิมะซัปโปโร แผนเที่ยว 2027: <br />3 วันในซัปโปโรและโอตารุ
          </h1>
          <p className={styles.heroSubtitle}>
            3 วันในช่วงเทศกาล: สถานที่จัดงานในเมืองทั้งกลางวันและตอนเปิดไฟ Otaru Snow Light Path ในค่ำวันที่สองงานจัดพร้อมกัน และปิดท้ายที่สึโดมุหรือลานสกี
          </p>
          <div className={styles.heroBadges}>
            {["วันจัดงานปี 2027 จากคณะกรรมการ", "เวลา ค่าโดยสาร และเวลาเปิด พร้อมวันที่ตรวจสอบ", "ควรจองอะไรและเมื่อไร"].map((t) => (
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
            <strong>เทศกาลหิมะซัปโปโร 2027</strong> จัด<strong>วันที่ 4 ถึง 11 กุมภาพันธ์ 2027</strong> (8 วัน) ใน 3 สถานที่จัดงาน ได้แก่ <strong>โอโดริ</strong> (เปิดไฟถึง 22:00) <strong>ซูซูกิโนะ</strong> (เปิดไฟถึง 23:00) และ<strong>สึโดมุ</strong> (10:00–16:00) และ<strong>เข้าชมฟรีทั้ง 3 แห่ง</strong> <strong>แผนเที่ยวเทศกาลหิมะซัปโปโร</strong>นี้ใช้เวลา 3 วัน: <strong>วันที่ 1</strong> โอโดริ หอโทรทัศน์ (¥1,200) และประติมากรรมน้ำแข็งซูซูกิโนะตอนค่ำ <strong>วันที่ 2</strong> คลองโอตารุและ Otaru Snow Light Path (6–13 ก.พ. 2027) นั่ง JR 35 นาที {OTARU_FARE} <strong>วันที่ 3</strong> สถานที่จัดงานสึโดมุกับฮิตสึจิงาโอกะ (¥1,000) หรือเล่นสกีใกล้ซัปโปโร
          </p>
          <p className={styles.bodyText}>
            จองโรงแรมตอนนี้ และจองทัวร์ไปเช้าเย็นกลับภายในประมาณ 31 ธันวาคม ไม่ต้องใช้บัตรเข้าชมเทศกาล วางแผนให้วันที่ 2 ตรงกับช่วง 6–11 กุมภาพันธ์ ซึ่งเป็นช่วง 6 วันที่ทั้งสองเทศกาลจัดขึ้นพร้อมกัน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              โรงแรมซัปโปโร 4–11 ก.พ. →
            </KlookLink>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทัวร์โอตารุ 1 วัน →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              eSIM ญี่ปุ่น →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วันที่ 1</span>
          <h2 className={styles.sectionTitle}>วันที่ 1 ทำอะไร? โอโดริ หอโทรทัศน์ และซูซูกิโนะตอนค่ำ</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เมื่อเดินทางถึง นั่งรถไฟ {AIRPORT_FARE} เข้าซัปโปโร แล้วใช้ช่วงบ่ายและค่ำที่สถานที่จัดงานในเมืองทั้งสองแห่ง เที่ยวชมพื้นที่จัดงานทั้ง 11 ช่วงของสวนโอโดริในตอนกลางวัน ขึ้นหอโทรทัศน์ที่นิชิ 1 ในช่วงเริ่มเปิดไฟประดับ แล้วเดินไปซูซูกิโนะซึ่งเปิดไฟนานกว่าโอโดริ 1 ชั่วโมง
          </p>
          <DayTable rows={day1} />
          <p className={styles.bodyText} style={sourceNote}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูลทางการ:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com (ภาพรวมงานปี 2027)</a>,{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">JR Hokkaido (Rapid Airport)</a>,{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">หอโทรทัศน์ซัปโปโร</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วันที่ 2</span>
          <h2 className={styles.sectionTitle}>วันที่ 2 ทำอะไร? คลองโอตารุและ Otaru Snow Light Path</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            โอตารุอยู่ทางตะวันตก นั่ง JR Rapid Airport 35 นาที เที่ยวละ {OTARU_FARE} ออกเดินทางช่วงสาย เดินเที่ยวคลองและถนนซาไกมาจิ แล้วอยู่ต่อถึงช่วงพลบค่ำ ซึ่ง Snow Light Path จะเปิดไฟที่คลองและทางรถไฟเทมิยะสายเก่า เส้นทางเดินแบบเต็มอยู่ใน
            <Link href="/th/guides/attractions/otaru-day-trip-from-sapporo">คู่มือเที่ยวโอตารุ 1 วัน จากซัปโปโร</Link>
          </p>
          <DayTable rows={day2} />
          <p className={styles.bodyText} style={sourceNote}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูลทางการ:{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp (Otaru Snow Light Path 2027)</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">ค่าโดยสาร JR Hokkaido</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener noreferrer">เส้นทางแนะนำฤดูหนาวของ JR Hokkaido</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วันที่ 3</span>
          <h2 className={styles.sectionTitle}>วันที่ 3 ทำอะไร? สึโดมุกับฮิตสึจิงาโอกะ หรือเล่นสกี 1 วัน</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ทางเลือก A ใช้รถไฟใต้ดินสายโทโฮตลอดวัน: ทางเหนือคือสึโดมุ สถานที่จัดงานสำหรับครอบครัวที่มีสไลเดอร์หิมะ ทางใต้คือจุดชมวิวฮิตสึจิงาโอกะและพิพิธภัณฑ์เทศกาลหิมะ โปรดทราบว่าฮิตสึจิงาโอกะปิดปรับปรุงตั้งแต่ 1 เมษายน 2027 ทางเลือก B คือเล่นสกี 1 วัน{" "}
            <Link href="/th/guides/attractions/sapporo-ski-day-trip">คู่มือทัวร์สกีซัปโปโร</Link> เทียบเทเนะ คิโรโระ และรุสุทสึไว้แล้ว
          </p>
          <DayTable rows={day3} />
          <p className={styles.bodyText} style={sourceNote}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูลทางการ:{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ (สึโดมุ)</a>,{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/railpass/" target="_blank" rel="noopener noreferrer">พาสรถไฟ JR Hokkaido</a>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ต้องใช้พาสรถไฟไหม?</strong> 3 วันนี้ไม่ต้อง การเดินทางด้วยรถไฟ JR ในแผนนี้คือไป-กลับสนามบินและไป-กลับโอตารุ รวมค่าโดยสาร ¥4,060 ขณะที่ Sapporo–Furano Area Pass 4 วันซื้อก่อนเดินทางราคา ¥11,000 พาสจะเริ่มคุ้มเมื่อเพิ่มอาซาฮิกาวะ บิเอะ หรือฟุราโนะ เช่นใน{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">แผนเที่ยวฮอกไกโดหน้าหนาว 5 วัน (ภาษาอังกฤษ)</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ทริปสกีเทเนะ 1 วันจากซัปโปโร →
            </KlookLink>
            <KlookLink href={klookFor(sapporoFuranoAreaPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Sapporo–Furano Area Pass →
            </KlookLink>
            <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR Hokkaido Rail Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วันที่และสถานที่จัดงาน</span>
          <h2 className={styles.sectionTitle}>เทศกาลหิมะซัปโปโร 2027 จัดเมื่อไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>4 ถึง 11 กุมภาพันธ์ 2027</strong> รวม 8 วัน ทั้ง 3 สถานที่จัดงาน ตามประกาศของคณะกรรมการจัดงานเทศกาลหิมะซัปโปโร ครั้งที่ 77 และสมาคมการท่องเที่ยวซัปโปโรก็ระบุวันเดียวกัน เข้าชมฟรีทุกแห่ง ยกเว้นลานสเก็ตที่โอโดริและบางกิจกรรมที่สึโดมุ
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่จัดงาน", "วันที่ปี 2027", "เวลา / เปิดไฟ", "ที่ตั้ง", "ค่าเข้า"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {siteRows.map((row) => (
                    <tr key={row.site}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.site}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dates}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.entry}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูลทางการ:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com (ภาพรวมงานปี 2027)</a>,{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ</a>,{" "}
            <a href="https://www.sapporo.travel/en/event/event-list/sapporo-snow-festival/" target="_blank" rel="noopener noreferrer">sapporo.travel</a>{" "}
            ข้อมูลตัวเทศกาลและทัวร์รอบเทศกาลอยู่ใน
            <Link href="/th/guides/attractions/sapporo-snow-festival-tours">คู่มือเทศกาลหิมะซัปโปโร 2027</Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>จำนวนวัน</span>
          <h2 className={styles.sectionTitle}>เทศกาลหิมะซัปโปโรต้องใช้กี่วัน?</h2>
          <p className={styles.bodyText}>
            3 วัน ใช้เวลาช่วงบ่ายถึงค่ำของวันเดียวเที่ยวชมสถานที่จัดงานทั้งสองแห่งในเมือง วันที่สองเที่ยวโอตารุ และวันที่สามไปสึโดมุซึ่งเปิดแค่ 10:00–16:00 หรือไปเล่นสกี ถ้ามี 2 วันให้ตัดวันที่ 3 ออก ถ้ามี 4 หรือ 5 วันให้เพิ่ม
            <Link href="/th/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">สวนสัตว์อาซาฮิยามะ</Link>หรือนิเซโกะ ตาม
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">แผนเที่ยวฮอกไกโดหน้าหนาว (ภาษาอังกฤษ)</Link> ถ้าไปหน้าหนาวนอกช่วงเทศกาล
            <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)</Link> เที่ยวตลาดนิโจและสวนสัตว์อาซาฮิยามะแทนสถานที่จัดงาน ถ้าจะรวมเทศกาลเข้ากับทริปทั่วญี่ปุ่น เช่น เริ่มที่โตเกียวแล้วไปซัปโปโรและโอตารุใน 7 วัน หรือไปคานาซาวะและเกียวโตแทน ดูได้ใน
            <Link href="/th/guides/attractions/japan-winter-itinerary">คู่มือเที่ยวญี่ปุ่นหน้าหนาว</Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ที่พัก</span>
          <h2 className={styles.sectionTitle}>ช่วงเทศกาลหิมะควรพักที่ไหน?</h2>
          <p className={styles.bodyText}>
            โอโดริ ซูซูกิโนะ หรือสถานีซัปโปโร และจองทันทีที่วันเดินทางแน่นอน โอโดริคือสถานที่จัดงานหลัก ซูซูกิโนะมีประติมากรรมน้ำแข็งที่เปิดไฟถึง 23:00 อยู่หน้าที่พัก ส่วนสถานีซัปโปโรเป็นที่รถไฟจากสนามบินจอด ห่างโอโดริ 1 สถานีรถไฟใต้ดินและเดินใต้ดินได้เกือบตลอดทาง เปรียบเทียบแต่ละย่านได้ใน
            <Link href="/guides/attractions/where-to-stay-in-sapporo" hrefLang="en">คู่มือย่านที่พักในซัปโปโร (ภาษาอังกฤษ)</Link>
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เมื่อไร", "สิ่งที่ต้องจอง", "เหตุผล"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookRows.map((row) => (
                    <tr key={row.when}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูลทางการ:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com (วันจัดงานปี 2027)</a>,{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">หอโทรทัศน์ซัปโปโร</a>,{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a> ราคาโรงแรมเปลี่ยนตามวัน หน้านี้จึงไม่ระบุราคา
          </p>
        </section>

        <KlookStayAreas
          heading={"โรงแรมช่วงเทศกาล แยกตามย่าน"}
          intro={"ราคาห้องและห้องว่างขึ้นกับวันที่ ลิงก์ของแต่ละย่านจึงนำไปยังหน้าค้นหาโรงแรมบน Klook"}
          areas={sapporoSnowFestivalStayAreas.map((item, i) =>
            withKlookLocale(
              item,
              LOCALE,
              ([
                { area: "สถานีซัปโปโร", why: "ห่างโอโดริ 1 สถานีรถไฟใต้ดินหรือเดินผ่านทางเดินที่มีหลังคาคลุม และเป็นที่ JR Rapid Airport จากนิวชิโตเสะมาถึง ในช่วงเทศกาล 8 วันของเดือนกุมภาพันธ์ การกลับเข้าที่อุ่นระหว่างสถานที่จัดงานได้สำคัญกว่าวิวจากห้อง" },
                { area: "ซูซูกิโนะ", why: "ถนนหน้าที่พักคือสถานที่จัดงานประติมากรรมน้ำแข็ง สถานที่จัดงานซูซูกิโนะอยู่บนถนนเอคิมาเอะ-โดริ ระหว่างมินามิ 4 ถึงมินามิ 6 เปิดไฟถึง 23:00 ดูเสร็จแล้วเดินกลับที่พักได้ ไม่ต้องรีบขึ้นรถไฟใต้ดินเที่ยวสุดท้าย" },
                { area: "สถานีโอตารุ", why: "ทางเลือกเมื่อซัปโปโรเต็ม และยังเป็นจุดหมายท่องเที่ยวได้ด้วย โอตารุอยู่ห่าง 33–41 นาทีด้วย JR Rapid Airport สายฮาโกดาเตะ และจัด Otaru Snow Light Path ในช่วงเดียวกันของเดือนกุมภาพันธ์" },
              ] as Partial<typeof item>[])[i],
            ),
          )}
          mapPlace="odori"
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>โอตารุ</span>
          <h2 className={styles.sectionTitle}>ควรไป Otaru Snow Light Path ด้วยไหม?</h2>
          <p className={styles.bodyText}>
            ควร ถ้าทริปมีวันหนึ่งตรงกับ <strong>6–11 กุมภาพันธ์ 2027</strong> ซึ่งเป็นช่วงที่สองงานจัดพร้อมกัน ตามประกาศของสมาคมการท่องเที่ยวโอตารุ Otaru Snow Light Path จัด 6–13 กุมภาพันธ์ 2027 ประดับไฟที่คลองโอตารุและทางรถไฟเทมิยะสายเก่า และมีสไลเดอร์ขนาดใหญ่และงานรวมเมนูซุปที่ Otaru Port Square จากซัปโปโรนั่ง JR 35 นาที {OTARU_FARE} เวลาเปิดไฟปี 2027 ยังไม่ประกาศ
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูลทางการ:{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp</a>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เดินทางถึง</span>
          <h2 className={styles.sectionTitle}>จากสนามบินนิวชิโตเสะไปอย่างไร?</h2>
          <p className={styles.bodyText}>
            นั่ง JR Rapid Airport ไปสถานีซัปโปโร: Special Rapid ที่เร็วที่สุด <strong>33 นาที</strong> หรือ Rapid 37 นาที <strong>{AIRPORT_FARE}</strong> ช่วง 9:00–16:00 มีชั่วโมงละ 6 เที่ยว ที่นั่งจองในตู้ที่ 4 รวมเป็น ¥2,230 จากสถานีซัปโปโรไปโอโดริ 1 สถานีรถไฟใต้ดิน ({SUBWAY_FARE}) ถ้ามีกระเป๋าสกีหรือถึงดึก ใช้รถที่จองไว้ส่งถึงหน้าโรงแรมแทนได้ ดูการเทียบกับรถบัสสนามบินและแท็กซี่ได้ใน
            <Link href="/th/guides/transport/new-chitose-airport-to-sapporo">คู่มือสนามบินนิวชิโตเสะ ไปซัปโปโร</Link>
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูลทางการ:{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">jrhokkaido.co.jp/airport</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">ค่าโดยสาร JR Hokkaido</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(newChitoseAirportTransfers.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              รถรับส่งสนามบินนิวชิโตเสะ →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              eSIM ญี่ปุ่น →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การแต่งกาย</span>
          <h2 className={styles.sectionTitle}>ไปเทศกาลหิมะควรแต่งตัวอย่างไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ให้ความสำคัญกับการกันลื่นเป็นอันดับแรก ตามด้วยการรักษาความอบอุ่น ตามค่าเฉลี่ยภูมิอากาศช่วงปี 1991–2020 ของกรมอุตุนิยมวิทยาญี่ปุ่น เดือนกุมภาพันธ์ของซัปโปโรมีอุณหภูมิสูงสุดเฉลี่ยรายวัน 0.4°C และต่ำสุด −6.2°C และพื้นถนนปกคลุมด้วยหิมะที่อัดแน่นและน้ำแข็ง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ของที่ต้องเตรียม", "เหตุผล", "หาได้ที่ไหน"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gearRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูลทางการ:{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ (แผ่นกันลื่น การยืมไม้เท้า)</a>,{" "}
            <a href="https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=14&block_no=47412" target="_blank" rel="noopener noreferrer">ค่าปกติของซัปโปโร กรมอุตุนิยมวิทยาญี่ปุ่น</a>
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading={"ทัวร์ไปเช้าเย็นกลับช่วงเทศกาล"}
          intro={"ทัวร์มีไกด์จากซัปโปโรที่เหมาะกับวันที่ 2 หรือวันที่ 3 ราคาเปลี่ยนตามวันที่ จึงควรเปิดหน้ารายการตามวันเดินทางของคุณ"}
          tours={[
            withKlookLocale(otaruSnowParkDayTour, LOCALE, { title: "ทัวร์โอตารุ ชิโรอิ โคอิบิโตะ พาร์ก และสวนหิมะ", desc: "ทริปฮอกไกโดรวมคลองโอตารุและนาฬิกาไอน้ำ ชิโรอิ โคอิบิโตะ พาร์ก และจุดเล่นหิมะ" }),
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, { title: "ทริปสกีหรือสโนว์บอร์ด 1 วันที่ซัปโปโร เทเนะ แบบรวมทุกอย่าง", desc: "ทริปเทเนะจากซัปโปโรแบบไม่ต้องเตรียมอะไร: รถรับส่ง บัตรลิฟต์สกี สกีหรือบอร์ด รองเท้าสกี และชุดเสื้อผ้าสกีในการจองเดียว เหมาะกับมือใหม่" }),
            withKlookLocale(sapporoJozankeiBuddhaDayTour, LOCALE, { title: "ทัวร์ซัปโปโร โจซังเค และ Hill of the Buddha", desc: "เต็มวันรวมหุบเขาโจซังเค Hill of the Buddha ที่ออกแบบโดย Tadao Ando ชิโรอิ โคอิบิโตะ พาร์ก และพิพิธภัณฑ์เบียร์ เหมาะสำหรับเที่ยวซัปโปโร 1 วันนอกเหนือจากสถานที่จัดงานเทศกาล" }),
          ]}
        />

        <Related
          items={[
            { href: "/th/guides/attractions/sapporo-snow-festival-tours", title: "เทศกาลหิมะซัปโปโร 2027: 4–11 ก.พ." },
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "แผนเที่ยวซัปโปโร 3 วัน (2027): หน้าหนาว โอตารุ อาซาฮิยามะ (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/otaru-day-trip-from-sapporo", title: "เที่ยวโอตารุ 1 วัน จากซัปโปโร: JR ¥800" },
            { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "แผนเที่ยวฮอกไกโดหน้าหนาว 5 วัน (2026-27): 2 เส้นทางและค่าใช้จ่าย (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/where-to-stay-in-sapporo", title: "พักที่ไหนในซัปโปโร: โอโดริ สถานี หรือซูซูกิโนะ (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/sapporo-ski-day-trip", title: "ทัวร์สกีซัปโปโร 2026-27: เทเนะ 40 นาที คิโรโระ รุสุทสึ" },
            { href: "/th/guides/attractions/hokkaido-winter-tours", title: "ทัวร์ฮอกไกโด ฤดูหนาว 2026-27: ทัวร์ 1 วันจากซัปโปโร อาซาฮิยามะ บิเอะ โอตารุ" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>3 วัน ระหว่าง 4–11 กุมภาพันธ์ 2027</h2>
            <p className={styles.ctaBannerDesc}>
              เทศกาลเข้าชมฟรี สิ่งที่ควรจองตอนนี้คือห้องพักช่วงเทศกาลและทัวร์ไปเช้าเย็นกลับ
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ดูโรงแรมในซัปโปโร →
              </KlookLink>
              <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ดูทัวร์โอตารุ 1 วัน →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
