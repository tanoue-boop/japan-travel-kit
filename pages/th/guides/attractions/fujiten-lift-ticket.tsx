import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import KlookLink from "../../../../components/KlookLink";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import {
  fujitenSnowFunOishiParkTour,
  kawaguchikoHotel,
  kawaguchikoPrivateDayTour,
  yetiSkiDayTrip,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { fujitenLiftTicket, mtFujiPanoramicRopewayTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/fujiten-lift-ticket) as of 2026-12-23 (task
// jtk-20261224-TR02): same answer, stats, verdict, four sections (price, entrance fee, opening, shuttle bus)
// with their tables, same-day cards, links, five FAQ, related cards and banner, in the same order. Every
// figure is the English page's, read from fujiten.net (and the Fujikyu shuttle page it links) on 16 Dec 2026
// (shuttle 5 Dec 2026); nothing is added. Title terms: Fujiten Snow Resort (kept in Latin script), ลานสกี,
// ภูเขาไฟฟูจิ, บัตรลิฟต์สกี (fun-japan th). Product names follow /th/guides/attractions/tokyo-snow-day-trip.
// Klook keeps aid=119070 (no spare ad id on 23 Dec 2026).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/fujiten-lift-ticket";
const CHECKED = dateLabel("2026-12-16", LOCALE);
const BUS_CHECKED = dateLabel("2026-12-05", LOCALE);
const OFFICIAL = "https://www.fujiten.net/charges/";
const TOP_URL = "https://www.fujiten.net/";
const KIDS_URL = "https://www.fujiten.net/slopeguide/childrenisland/";
const VIEW_LIFT_URL = "https://www.fujiten.net/slopeguide/observation/";
const HOURS = "https://www.fujiten.net/access/";
const BUS_URL = "https://www.fujikanko-travel.jp/fujiten_bus/";
const TOUR_URL = klookFor(fujitenSnowFunOishiParkTour.url, LOCALE);
const LIFT_URL = klookFor(fujitenLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const mutedLink = { color: "var(--text-muted)" } as const;

const fujitenSameDayCards: KlookSameDayCard[] = [
  {
    kind: "ทัวร์",
    label: "เล่นหิมะที่ Fujiten และชมวิวภูเขาไฟฟูจิจากสวนโออิชิ",
    why: "รถโค้ชจากโตเกียว เล่นหิมะที่ Fujiten และชมวิวภูเขาไฟฟูจิจากสวนโออิชิในการจองครั้งเดียว ไม่ต้องขับรถและไม่ต้องดูเวลารถรับส่ง",
    ctaLabel: "ดูทัวร์เล่นหิมะ Fujiten →",
    url: TOUR_URL,
  },
  {
    kind: "ทัวร์",
    label: "ทัวร์ส่วนตัว 1 วันคาวากุจิโกะจากโตเกียว (เลือกจุดเองได้)",
    why: "มีคนขับที่เป็นไกด์พาเที่ยวทะเลสาบด้านล่าง จึงจัดเวลาแวะ Fujiten ได้เอง",
    ctaLabel: "ดูทัวร์ส่วนตัวคาวากุจิโกะ →",
    url: klookFor(kawaguchikoPrivateDayTour.url, LOCALE),
  },
  {
    kind: "โรงแรม",
    label: "Kawaguchiko Hotel",
    why: "พักริมทะเลสาบคาวากุจิโกะแล้วไปถึงลานสกีได้ตั้งแต่เช้า รถรับส่งจากสถานีคาวากุจิโกะออกเวลา 9:50 น.",
    ctaLabel: "ดู Kawaguchiko Hotel →",
    url: klookFor(kawaguchikoHotel.url, LOCALE),
  },
];

export default function ThFujitenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกี Fujiten Snow Resort"
      title="Fujiten Snow Resort 2026-27: ราคาบัตรลิฟต์สกี ลานสกีภูเขาไฟฟูจิ"
      description="Fujiten Snow Resort ลานสกีเชิงภูเขาไฟฟูจิใกล้ทะเลสาบคาวากุจิโกะ บัตรลิฟต์สกี 1 วันผู้ใหญ่ ¥5,800 วันธรรมดา ¥6,800 วันหยุด ลานเล่นหิมะเด็ก ¥1,400 เปิดปลายเดือนธันวาคม"
      h1={<>Fujiten Snow Resort 2026-27: <br />ราคาบัตรลิฟต์สกี ค่าเข้า และวันเปิดลานสกีภูเขาไฟฟูจิ</>}
      subtitle="ค่าใช้จ่ายสำหรับเล่นสกี 1 วันที่ลานสกีบนภูเขาไฟฟูจิใกล้ทะเลสาบคาวากุจิโกะในฤดูกาล 2026-27 ทั้งวันธรรมดา วันหยุด และกลางคืน"
      badges={[`ตรวจสอบข้อมูลเมื่อ ${CHECKED}`, "วันธรรมดา ¥5,800", "เปิดปลาย ธ.ค."]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            ลานสกี Fujiten Snow Resort (ฟุจิเทน, ふじてんスノーリゾート) ฤดูกาล 2026-27{" "}
            <strong>บัตรลิฟต์สกี 1 วันสำหรับผู้ใหญ่ราคา ¥5,800 ในวันธรรมดา</strong> และ ¥6,800 ในวันเสาร์-อาทิตย์ วันหยุดนักขัตฤกษ์ และช่วงปีใหม่ (¥7,300 ใน 7 วันพิเศษ) บวกค่ามัดจำบัตร IC ¥500 ที่ได้คืน ตัวลานสกีไม่มีค่าผ่านประตู{" "}
            <strong>ค่าเข้า</strong>มีสองจุด คือ ลานเล่นหิมะเด็ก Chibikko Ai Land <strong>¥1,400</strong> (ฟรีเมื่อมีบัตร 1 วัน) และลิฟต์ชมวิวภูเขาไฟฟูจิไป-กลับ ¥3,300 เมื่อวันที่ 16 ธันวาคม 2026 Fujiten แจ้งว่าคาดว่าจะ{" "}
            <strong>เปิดให้เล่นสกีในช่วงปลายเดือนธันวาคม 2026</strong> และฤดูกาลจะยาวถึงต้นเดือนเมษายน 2027
          </p>
          <p className={styles.bodyText}>
            บัตร 1 วันสำหรับเด็ก (อายุ 4 ปีถึงชั้นประถม) ราคา ¥4,000 และ ¥5,500 สกีกลางคืน (16:00–21:00 น.) ราคา ¥3,000 เริ่ม 26 ธันวาคม รถรับส่งจากสถานีคาวากุจิโกะราคาไป-กลับ ¥4,400 ข้อมูลจากเว็บไซต์ Fujiten Snow Resort ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TOUR_URL, label: "จองทัวร์เล่นหิมะ Fujiten จากโตเกียวบน Klook →" }}
      stats={[
        { label: "บัตร 1 วัน วันธรรมดา", value: "¥5,800" },
        { label: "บัตร 1 วัน วันหยุด", value: "¥6,800" },
        { label: "ลานเล่นหิมะเด็ก", value: "¥1,400" },
        { label: "วันเปิด", value: "ปลาย ธ.ค. 2026" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ถ้าเป็นไปได้ให้ไปวันธรรมดา บัตร 1 วันถูกกว่า ¥1,000 และจอดรถฟรี ส่วนวันเสาร์-อาทิตย์ค่าจอดรถคันละ ¥1,000
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกี Fujiten Snow Resort ฤดูกาล 2026-27 ราคาเท่าไร",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ราคาที่จุดจำหน่ายบัตรของลานสกีสำหรับฤดูกาล 2026-27 เด็กหมายถึงอายุ 4 ปีถึงชั้นประถม ผู้สูงอายุหมายถึง 60 ปีขึ้นไป เด็กอายุไม่เกิน 3 ปีขึ้นลิฟต์สกีฟรีเมื่อมากับผู้ปกครอง วันพิเศษคือ 9 และ 10 มกราคม และ 11, 13, 20, 21 และ 23 กุมภาพันธ์
            </p>
          ),
          table: {
            head: ["บัตร (ผู้ใหญ่)", "วันธรรมดา", "วันหยุด / ช่วงปีใหม่", "วันพิเศษ"],
            rows: [
              ["สรุป: บัตร 1 วันผู้ใหญ่", "¥5,800", "¥6,800", "¥7,300"],
              ["บัตร 1 วัน (9:00–16:30 น.)", "¥5,800", "¥6,800", "¥7,300"],
              ["บัตร 4 ชั่วโมง", "¥4,800", "¥5,800", "¥6,300"],
              ["บัตร Super 1 วัน (รวมกลางคืน)", "—", "¥7,800", "¥8,300"],
              ["บัตรกลางคืน (16:00–21:00 น.)", "—", "¥3,000", "¥3,000"],
              ["บัตร 1 วัน เด็ก", "¥4,000", "¥5,500", "¥6,000"],
              ["บัตร 1 วัน อายุ 60 ปีขึ้นไป", "¥5,000", "¥6,300", "¥6,800"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>{" "}
                บัตรลิฟต์สกีทุกใบมีค่ามัดจำบัตร IC ¥500 เพิ่ม
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={LIFT_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  ดูบัตรลิฟต์สกี Fujiten บน Klook →
                </KlookLink>
              </div>
              <KlookSameDayCards heading="วันเดียวกันที่ Fujiten: ทัวร์ ทัวร์ส่วนตัว หรือโรงแรมริมทะเลสาบ" cards={fujitenSameDayCards} />
            </>
          ),
        },
        {
          label: "ค่าเข้า",
          title: "Fujiten Snow Resort มีค่าเข้าเท่าไร",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              หน้าราคาของ Fujiten ไม่มีค่าผ่านประตูของตัวลานสกี ผู้เข้าชมจ่ายเฉพาะลิฟต์สกี ลานเล่นหิมะ หรือลิฟต์ชมวิวที่ใช้ Chibikko Ai Land (เลื่อนหิมะ ลานเล่นหิมะ และลานสกีสำหรับผู้เริ่มต้นสำหรับเด็ก) ราคาคนละ ¥1,400 และเข้าได้ฟรีจนถึง 16:30 น. เมื่อมีบัตร 1 วัน ส่วนผู้ที่ไม่เล่นสกีขึ้นลิฟต์ชมวิวภูเขาไฟฟูจิได้ในราคาไป-กลับ ¥3,300
            </p>
          ),
          table: {
            head: ["ค่าเข้า", "ราคา", "หมายเหตุ"],
            rows: [
              ["สรุป: ลานเล่นหิมะ Chibikko Ai Land", "คนละ ¥1,400", "ผู้ใหญ่และเด็กราคาเดียวกัน อายุไม่เกิน 3 ปีฟรี ฟรีเมื่อมีบัตร 1 วัน บัตร Super 1 วัน บัตร Super ช่วงบ่าย หรือบัตรรายฤดูกาล"],
              ["ลิฟต์ชมวิวภูเขาไฟฟูจิและจุดชมวิว", "ไป-กลับ ¥3,300", "ผู้ใหญ่และเด็กราคาเดียวกัน อายุไม่เกิน 3 ปีฟรี ขายบัตร 8:30–15:30 น. ขึ้นรอบสุดท้าย 15:45 น. ไม่เปิดใน 7 วันพิเศษ"],
              ["เช่าเลื่อนหิมะ (Chibikko Ai Land)", "¥1,000", "นำเลื่อนหิมะมาเองได้ ยกเว้นเลื่อนโลหะหรือไม้"],
              ["ที่จอดรถ", "คันละ ¥1,000", "วันเสาร์-อาทิตย์ วันหยุดนักขัตฤกษ์ และ 26 ธ.ค.–3 ม.ค. ฟรีในวันธรรมดาและหลัง 15:00 น."],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED}{" "}
                <a href={KIDS_URL} target="_blank" rel="noopener" style={mutedLink}>{KIDS_URL}</a>,{" "}
                <a href={VIEW_LIFT_URL} target="_blank" rel="noopener" style={mutedLink}>{VIEW_LIFT_URL}</a>,{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>{" "}
                บัตร 4 ชั่วโมงและบัตรขึ้นครั้งเดียวไม่รวม Chibikko Ai Land และบัตรลิฟต์สกีปกติใช้ขึ้นลิฟต์ชมวิวไป-กลับไม่ได้
              </>
            ),
          },
          ctas: [{ href: TOUR_URL, label: "จองทัวร์เล่นหิมะ Fujiten จากโตเกียว →" }],
        },
        {
          label: "วันเปิด",
          title: "Fujiten Snow Resort ฤดูกาล 2026-27 เปิดวันไหน",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ปลายเดือนธันวาคม 2026 เมื่อ {CHECKED} หน้าแรกของเว็บไซต์ Fujiten ระบุว่าคาดว่าจะเปิดฤดูกาล 2026-27 ในช่วงปลายเดือนธันวาคม โดยยังไม่ประกาศวันที่แน่นอน และจะปิดต้นเดือนเมษายน 2027 ก่อนหน้านั้นเปิดเฉพาะลิฟต์ชมวิวภูเขาไฟฟูจิและจุดชมวิว (ตั้งแต่ 5 ธันวาคม ยังเล่นสกีไม่ได้) ลิฟต์สกีเปิด 9:00–16:30 น. (วันพิเศษเริ่ม 8:30 น.)
            </p>
          ),
          table: {
            head: ["ฤดูกาล 2026-27", "วันที่", "เวลา"],
            rows: [
              ["สรุป: เปิดให้เล่นสกี", "ปลายเดือนธันวาคม 2026 (คาดการณ์ ยังไม่ประกาศวันที่)", "ลิฟต์สกี 9:00–16:30 น."],
              ["เปิดเฉพาะลิฟต์ชมวิวและจุดชมวิว", "ตั้งแต่ 5 ธันวาคม 2026", "9:00–16:30 น."],
              ["สกีกลางคืน", "26 ธันวาคม 2026–7 มีนาคม 2027: เสาร์ อาทิตย์ วันหยุดนักขัตฤกษ์ 26–30 ธ.ค. และ 2–3 ม.ค. (ยกเว้น 31 ธ.ค. และ 1 ม.ค.)", "16:00–21:00 น."],
              ["วันพิเศษ (เริ่ม 8:30 น.)", "9, 10 มกราคม และ 11, 13, 20, 21, 23 กุมภาพันธ์ 2027", "ลิฟต์สกี 8:30–16:30 น."],
              ["ปิดฤดูกาล", "ต้นเดือนเมษายน 2027", "—"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED}{" "}
                <a href={TOP_URL} target="_blank" rel="noopener" style={mutedLink}>{TOP_URL}</a>,{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>{" "}
                หน้าราคายังเขียนว่า &quot;กลางเดือนธันวาคม&quot; ส่วนประกาศปลายเดือนธันวาคมบนหน้าแรกเป็นข้อมูลที่ใหม่กว่า
              </>
            ),
          },
        },
        {
          label: "รถรับส่ง",
          title: "มีรถบัสจากสถานีคาวากุจิโกะไป Fujiten ไหม",
          stay22: "kawaguchikoStation",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              มี เป็นรถรับส่งแบบเสียค่าบริการที่ลิงก์อยู่ใน
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>หน้าการเดินทาง</a>ของ Fujiten ราคาไป-กลับ ¥4,400 สำหรับทุกคนอายุ 4 ปีขึ้นไป ไม่มีตั๋วเที่ยวเดียว ให้บริการ 25 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027 ที่จอดรถฟรีในวันธรรมดา และคันละ ¥1,000 ในวันเสาร์-อาทิตย์ วันหยุดนักขัตฤกษ์ และ 26 ธันวาคม–3 มกราคม รถรับส่งออกจากสถานีคาวากุจิโกะ ถ้าพักที่ทะเลสาบคืนก่อนก็ขึ้นรอบแรกได้ คู่มือ{" "}
              <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>
                เรียวกังคาวากุจิโกะวิวภูเขาไฟฟูจิ (ภาษาอังกฤษ)
              </Link>{" "}
              เปรียบเทียบเรียวกัง 11 แห่ง เริ่มต้น ¥28,600 สำหรับ 2 คนพร้อมอาหารเย็นและอาหารเช้า
            </p>
          ),
          table: {
            head: ["รถรับส่งจากสถานีคาวากุจิโกะ", "ค่าโดยสาร", "เวลา"],
            rows: [
              ["สรุป: ไป-กลับ อายุ 4 ปีขึ้นไป", "¥4,400", "25 ธ.ค. 2026–28 ก.พ. 2027"],
              ["สถานีคาวากุจิโกะ → Fujiten", "รวมแล้ว", "9:50, 11:15 น."],
              ["Fujiten → สถานีคาวากุจิโกะ", "รวมแล้ว", "15:45, 16:45 น."],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED}{" "}
                <a href={BUS_URL} target="_blank" rel="noopener" style={mutedLink}>{BUS_URL}</a>{" "}
                ผู้ให้บริการไม่ได้ระบุเวลาเดินทาง
              </>
            ),
          },
          ctas: [{ href: LIFT_URL, label: "จองบัตรลิฟต์สกี Fujiten บน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "วันเดียวกัน: เที่ยวรอบภูเขาไฟฟูจิเพิ่ม",
        intro: "Fujiten อยู่ใกล้ทะเลสาบทั้งห้าของภูเขาไฟฟูจิ จึงรวมกิจกรรมเหล่านี้ไว้ในทริปเดียวกันได้",
        tours: [
          withKlookLocale(yetiSkiDayTrip, LOCALE, {
            title: "ทริปสกี 1 วันที่ Yeti บริเวณสถานีที่ 2 ของภูเขาไฟฟูจิ",
            desc: "บัตรลิฟต์สกี ชุดอุปกรณ์สกี และรถโค้ชจากโตเกียวในการจองครั้งเดียว พร้อมคอร์สเรียนสกีแบบกลุ่ม (ไม่มีคอร์สสโนว์บอร์ด)",
          }),
          withKlookLocale(mtFujiPanoramicRopewayTicket, LOCALE, {
            title: "กระเช้า Mt. Fuji Panoramic Ropeway ไป-กลับ",
            desc: "กระเช้าไป-กลับจากทะเลสาบคาวากุจิโกะถึงจุดชมวิวภูเขาคาจิคาจิ มองเห็นภูเขาไฟฟูจิ",
          }),
          withKlookLocale(kawaguchikoPrivateDayTour, LOCALE, {
            title: "ทัวร์ส่วนตัว 1 วันคาวากุจิโกะจากโตเกียว (เลือกจุดเองได้)",
            desc: "ทัวร์ส่วนตัว 1 วันพร้อมไกด์ภาษาอังกฤษรอบฝั่งเหนือของทะเลสาบคาวากุจิโกะตามจุดที่เลือก ไม่ต้องดูตารางรถบัส",
          }),
        ],
      }}
      links={
        <>
          <p className={styles.bodyText}>
            <strong>ก่อนออกเดินทาง:</strong> ประกันการเดินทางทั่วไปหลายแบบไม่คุ้มครองสโนว์บอร์ดและสกี หากไม่ได้ซื้อความคุ้มครองกีฬาฤดูหนาวเพิ่ม และบางแบบไม่คุ้มครองการเล่นนอกเส้นทางที่กำหนด ควรตรวจสอบกรมธรรม์ก่อนไปเล่นสกีที่ภูเขาไฟฟูจิ ดูคู่มือ{" "}
            <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น</Link>
          </p>
          <p className={styles.bodyText}>
            ทะเลสาบด้านล่างดูได้ที่คู่มือ <Link href="/th/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>เที่ยวคาวากุจิโกะ 1 วันจากโตเกียว</Link> และ{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>เที่ยวภูเขาไฟฟูจิ 1 วันจากโตเกียว (ภาษาอังกฤษ)</Link> ลานสกีอื่นดูได้ที่{" "}
            <Link href="/th/guides/attractions/tokyo-snow-day-trip" style={linkStyle}>เที่ยวหิมะ 1 วันจากโตเกียว</Link> ส่วนการเดินทางรอบทะเลสาบดูที่{" "}
            <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass (ภาษาอังกฤษ)</Link>
          </p>
        </>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกี Fujiten Snow Resort ฤดูกาล 2026-27 ราคาเท่าไร",
          a: `บัตร 1 วันผู้ใหญ่ฤดูกาล 2026-27 ราคา ¥5,800 ในวันธรรมดา และ ¥6,800 ในวันเสาร์-อาทิตย์ วันหยุดนักขัตฤกษ์ และช่วงปีใหม่ ส่วน 7 วันพิเศษราคา ¥7,300 บวกค่ามัดจำบัตร IC ¥500 ที่ได้คืน ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "Fujiten Snow Resort มีค่าเข้าไหม",
          a: `ตัวลานสกีไม่มีค่าผ่านประตู ลานเล่นหิมะ Chibikko Ai Land ราคาคนละ ¥1,400 (ฟรีเมื่อมีบัตร 1 วัน อายุไม่เกิน 3 ปีฟรี) และลิฟต์ชมวิวภูเขาไฟฟูจิไป-กลับ ¥3,300 ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "Fujiten Snow Resort ฤดูกาล 2026-27 เปิดวันไหน",
          a: "Fujiten คาดว่าจะเปิดให้เล่นสกีในช่วงปลายเดือนธันวาคม 2026 และปิดต้นเดือนเมษายน 2027 ณ วันที่ 16 ธันวาคม 2026 ยังไม่ประกาศวันที่แน่นอน ลิฟต์ชมวิวและจุดชมวิวเปิดตั้งแต่ 5 ธันวาคม",
        },
        {
          q: "รถรับส่งไป Fujiten ฟรีไหม",
          a: `ไม่ฟรี รถรับส่งจากสถานีคาวากุจิโกะราคาไป-กลับ ¥4,400 สำหรับทุกคนอายุ 4 ปีขึ้นไป ให้บริการ 25 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027 ตรวจสอบข้อมูลเมื่อ ${BUS_CHECKED}`,
        },
        {
          q: "มีสกีกลางคืนไหม",
          a: "มี เวลา 16:00–21:00 น. ในวันเสาร์-อาทิตย์และวันหยุดนักขัตฤกษ์ ตั้งแต่ 26 ธันวาคม 2026 ถึง 7 มีนาคม 2027 รวมถึง 26–30 ธันวาคม และ 2–3 มกราคม บัตรกลางคืนราคา ¥3,000",
        },
      ]}
      related={[
        { href: "/th/guides/attractions/tokyo-snow-day-trip", title: "เที่ยวหิมะ 1 วันจากโตเกียว" },
        { href: "/th/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "เที่ยวคาวากุจิโกะ 1 วัน" },
        { href: "/guides/attractions/mt-fuji-panoramic-ropeway-tickets", title: "Mt. Fuji Panoramic Ropeway (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/karuizawa-prince-ski-lift-ticket", title: "บัตรลิฟต์สกี Karuizawa Prince (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "เล่นสกีโดยมีภูเขาไฟฟูจิอยู่ตรงหน้า",
        desc: "ทัวร์เล่นหิมะ 1 วันที่ Fujiten พร้อมรถโค้ชจากโตเกียวและวิวภูเขาไฟฟูจิจากสวนโออิชิ",
        label: "ดูทัวร์เล่นหิมะ Fujiten →",
      }}
    />
  );
}
