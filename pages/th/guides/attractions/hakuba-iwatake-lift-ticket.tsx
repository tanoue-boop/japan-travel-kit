import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { naganoHakubaShuttleBus, spicyHakubaSkiRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";
import { iwatakeLiftTicketRental, hakubaHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/hakuba-iwatake-lift-ticket) as of 2026-12-19 (task
// jtk-20261219-TR02): same answer, stats, verdict, four sections, two tables, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read on 8 Dec 2026 from
// iwatake-mountain-resort.com/winter/rates and /access and the Alpico Nagano-Hakuba timetable and fare PDFs;
// nothing is added. Title term: บัตรลิฟต์สกี Hakuba Iwatake (Thailand), in the same form as the th
// hakuba-happo-one-lift-ticket edition; ฮาคุบะ อิวาทาเกะ and สกีรีสอร์ตฮาคุบะ appear in the body.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/hakuba-iwatake-lift-ticket";
const CHECKED = dateLabel("2026-12-08", LOCALE);
const OFFICIAL = "https://iwatake-mountain-resort.com/winter/rates";
const ACCESS = "https://iwatake-mountain-resort.com/access";
const BUS = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const TRIPCOM = tripcomHotelListUrl("hakuba", "hakuba-iwatake-lift-ticket");
const TICKET_URL = klookFor(iwatakeLiftTicketRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function ThHakubaIwatakeLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกี Hakuba Iwatake"
      title="บัตรลิฟต์สกี Hakuba Iwatake 2026-27 วันละ ¥7,500"
      description="บัตรลิฟต์สกี Hakuba Iwatake 2026-27 ผู้ใหญ่วันละ ¥7,500 ซื้อออนไลน์ล่วงหน้า ¥6,800 Early Bird ¥5,700 ขายถึง 13 ธ.ค. เด็ก ¥4,300 เปิด 18 ธ.ค."
      h1={<>บัตรลิฟต์สกี Hakuba Iwatake 2026-27 วันละ ¥7,500: <br />ราคา 1 วัน และราคาออนไลน์</>}
      subtitle="ค่าเล่นสกี 1 วันที่ฮาคุบะ อิวาทาเกะ ในฤดูกาล 2026-27 ราคาออนไลน์และ Early Bird ช่วงเปิดฤดูกาล และรถบัสจากนากาโนะ"
      badges={[`ตรวจสอบเมื่อวันที่ ${CHECKED}`, "วันละ ¥7,500", "เปิด 18 ธ.ค."]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>บัตร 1 วันของฮาคุบะ อิวาทาเกะ ราคา ¥7,500 สำหรับผู้ใหญ่</strong> ที่เคาน์เตอร์ขายบัตร ¥4,300 สำหรับเด็กชั้นประถม และ ¥7,100 สำหรับผู้มีอายุ 60 ปีขึ้นไป ถ้าซื้อออนไลน์ล่วงหน้าราคา ¥6,800 (เด็ก ¥3,900) บัตร 1 วันแบบ Early Bird (¥5,700) ขายถึงวันที่ 13 ธันวาคม 2026 เท่านั้น
          </p>
          <p className={styles.bodyText}>
            ฤดูกาล 2026-27 เปิดตั้งแต่ 18 ธันวาคม 2026 ถึง 28 มีนาคม 2027 ระหว่าง 18–25 ธันวาคม และ 15–28 มีนาคม บัตร 1 วันราคา ¥5,500 บัตรลิฟต์ทุกใบมีค่ามัดจำ ¥1,000 ซึ่งจะได้คืนเมื่อคืนบัตร Klook มีบัตร 1 วันที่เลือกเช่าอุปกรณ์เพิ่มได้ ตรวจสอบข้อมูลจากเว็บไซต์ทางการของฮาคุบะ อิวาทาเกะ เมาน์เทน รีสอร์ต เมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกี Iwatake ใน Klook →" }}
      stats={[
        { label: "1 วัน ผู้ใหญ่", value: "¥7,500" },
        { label: "ซื้อออนไลน์ล่วงหน้า", value: "¥6,800" },
        { label: "Early Bird (ถึง 13 ธ.ค.)", value: "¥5,700" },
        { label: "ต้นฤดูกาล / ฤดูใบไม้ผลิ", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ซื้อก่อนวันที่ 13 ธันวาคม ได้ราคา ¥5,700 หลังจากนั้น การซื้อออนไลน์ล่วงหน้าถูกกว่าราคาที่เคาน์เตอร์ ¥7,500 อยู่ ¥700
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกี Hakuba Iwatake ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ราคาที่เคาน์เตอร์ขายบัตรและราคาออนไลน์ของฤดูกาล 2026-27 เด็กคือนักเรียนชั้นประถม ผู้สูงอายุคือผู้มีอายุ 60 ปีขึ้นไปและต้องแสดงบัตรประจำตัว ผู้ใหญ่ 1 คนพาเด็กก่อนวัยเรียนขึ้นลิฟต์ได้ฟรี 1 คน บัตร 2 วันใช้ในวันที่ติดต่อกัน ในฤดูหนาวต้องจ่ายค่ามัดจำบัตร ¥1,000 เพิ่ม และจะได้คืนเมื่อคืนบัตร
            </p>
          ),
          table: {
            head: ["ประเภทบัตรลิฟต์", "ผู้ใหญ่", "เด็ก (ชั้นประถม)", "ผู้สูงอายุ 60 ปีขึ้นไป"],
            rows: [
              ["1 วัน", "¥7,500", "¥4,300", "¥7,100"],
              ["1 วัน ซื้อออนไลน์ล่วงหน้า", "¥6,800", "¥3,900", "—"],
              ["ครึ่งวัน (ช่วงเช้าหรือช่วงบ่าย)", "¥7,000", "¥3,700", "¥6,500"],
              ["2 วัน (วันติดต่อกัน)", "¥13,200", "¥7,300", "¥12,100"],
              ["2 วัน ซื้อออนไลน์ล่วงหน้า", "¥12,300", "¥6,800", "—"],
              ["Early Bird 1 วัน (ขายถึง 13 ธ.ค.)", "¥5,700", "¥3,600", "—"],
              ["1 วัน ต้นฤดูกาล / ฤดูใบไม้ผลิ", "¥5,500", "¥2,800", "¥5,500"],
            ],
            note: (
              <>
                ราคาทางการ ตรวจสอบเมื่อวันที่ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                Klook ขายบัตร 1 วันที่เลือกเช่าอุปกรณ์เพิ่มได้ ในราคาที่ Klook กำหนดเอง
              </>
            ),
          },
        },
        {
          label: "ช่วงเปิดฤดูกาล",
          title: "Hakuba Iwatake เปิดเมื่อไร?",
          body: (
            <p className={styles.bodyText}>
              ฤดูหนาว 2026-27 เปิดตั้งแต่ 18 ธันวาคม 2026 ถึง 28 มีนาคม 2027 ราคาต้นฤดูกาลใช้กับวันที่ 18–25 ธันวาคม และราคาฤดูใบไม้ผลิใช้กับวันที่ 15–28 มีนาคม บัตรช่วงเช้าใช้ได้ตั้งแต่เปิดจนถึง 13:00 น. และบัตรช่วงบ่ายใช้ได้ตั้งแต่ 12:00 น. ในวัน Kids&apos; Ski Day (20 ธ.ค., 17 ม.ค., 21 ก.พ. และ 21 มี.ค.) บัตร 1 วันสำหรับเด็กฟรี{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>หน้าราคาอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองบัตรลิฟต์สกี Iwatake ใน Klook →" }],
        },
        {
          label: "การเดินทาง",
          title: "เดินทางไป Hakuba Iwatake อย่างไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              จากสถานีนากาโนะ รถบัสด่วน Alpico ที่ไปฮาคุบะจอดหน้ากระเช้า Iwatake Gondola ภายในฮาคุบะมีรถรับส่งประจำหมู่บ้านฟรีไปกระเช้า ตั้งแต่ 18 ธันวาคม ถึง 28 มีนาคม สำหรับผู้ใช้บริการสกีรีสอร์ต{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>รถบัส Alpico นากาโนะ–ฮาคุบะ</a> รถบัสทางไกลจากชินจูกุในฤดูหนาววิ่งถึง Happo และไม่จอดที่ Iwatake ค่าโดยสารทุกเส้นทางและจุดลงรถของแต่ละสกีรีสอร์ตฮาคุบะ ดูได้ที่{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>คู่มือโตเกียวไปฮาคุบะ: รถบัสเทียบกับชินคันเซ็น (ภาษาอังกฤษ)</Link>
            </p>
          ),
          table: {
            head: ["ต้นทาง", "เส้นทาง", "เวลา", "ค่าโดยสาร (ผู้ใหญ่)"],
            rows: [
              ["สถานีนากาโนะ (ทางออกฝั่งตะวันออก)", "รถบัสด่วน Alpico ไปฮาคุบะ อิวาทาเกะ เมาน์เทน รีสอร์ต", "8:05 → 9:40", "¥3,500"],
              ["สถานีนากาโนะ (ทางออกฝั่งตะวันออก)", "รถบัสด่วนที่ไป Tsugaike ลงที่ Iwatake Shinden (ย่านเรียวกัง)", "เช่น 8:25 → 9:45", "¥3,500"],
              ["สถานีฮาคุบะ / Happo", "รถรับส่งประจำหมู่บ้านฟรีไปกระเช้า Iwatake Gondola", "ดูตารางเวลารถรับส่ง", "ฟรี"],
              ["Busta Shinjuku", "รถบัสทางไกลไป Happo Bus Terminal (จุดจอด Iwatake มีเฉพาะฤดูใบไม้ผลิถึงฤดูใบไม้ร่วง) แล้วต่อรถรับส่งประจำหมู่บ้าน", "7:35 → Happo 12:48", "เริ่มต้น ¥6,400 (ฤดูหนาว)"],
            ],
            note: (
              <>
                ตารางเวลาฤดูหนาว 12 ธ.ค. 2026 – 26 มี.ค. 2027 ตรวจสอบเมื่อวันที่ {CHECKED}{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>หน้าการเดินทางอย่างเป็นทางการ</a>
              </>
            ),
          },
          ctas: [{ href: klookFor(naganoHakubaShuttleBus.url, LOCALE), label: "จองรถรับส่งนากาโนะ–ฮาคุบะ ใน Klook →" }],
        },
        {
          label: "ที่พัก",
          title: "ไป Hakuba Iwatake ควรพักที่ไหน?",
          stay22: "iwatake",
          body: (
            <>
              <p className={styles.bodyText}>
                เรียวกังในย่าน Iwatake Shinden อยู่ที่เชิงลานสกี ส่วนย่าน Happo และรอบสถานีฮาคุบะต้องนั่งรถรับส่งไป แต่มีร้านอาหารมากกว่า ข้อมูลแต่ละย่านดูได้ที่{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>ย่านที่พักในฮาคุบะ (ภาษาอังกฤษ)</Link>
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={klookFor(hakubaHotelsUrl, LOCALE)} {...kBtn} className={styles.verdictBtn}>
                  ดูโรงแรมในฮาคุบะ ใน Klook →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  เทียบที่พักในฮาคุบะ ใน Trip.com →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "ทริปเดียวกัน: เช่าอุปกรณ์ในฮาคุบะและสกีรีสอร์ตอื่น",
        intro: "Iwatake อยู่ระหว่าง Happo-one กับ Tsugaike ในหุบเขาฮาคุบะ",
        tours: [
          withKlookLocale(spicyHakubaSkiRental, LOCALE, {
            title: "เช่าชุดสกีและสโนว์บอร์ด Spicy (ฮาคุบะ นากาโนะ)",
            desc: "จองชุดสกีและสโนว์บอร์ดล่วงหน้าจากร้าน Spicy ที่ Happo, Iwatake, Tsugaike, Echoland และ Wadano",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "รถบัสรับส่งสถานีนากาโนะ ⇔ ฮาคุบะ",
            desc: "รถบัส SNOWLINER จากทางออกฝั่งตะวันออกของสถานีนากาโนะไป Hakuba 47, Happo, Iwatake และ Tsugaike มีที่เก็บสกีและสโนว์บอร์ด",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "บัตรลิฟต์สกี Tsugaike Kogen (เลือกเช่าอุปกรณ์ได้)",
            desc: "บัตรลิฟต์สกี 1 วันของ Tsugaike Kogen ทางเหนือสุดของหุบเขาฮาคุบะ เลือกเช่าชุดอุปกรณ์สกีและชุดเสื้อผ้าสกีเพิ่มได้",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          สกีรีสอร์ตอื่นในหุบเขาฮาคุบะ ดู <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)</Link>{" "}
          <Link href="/th/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>ราคาบัตรลิฟต์สกี Happo-one</Link> และ{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>โตเกียวไปฮาคุบะ (ภาษาอังกฤษ)</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกี Hakuba Iwatake ราคาเท่าไร?",
          a: `ฤดูกาล 2026-27 บัตร 1 วันสำหรับผู้ใหญ่ราคา ¥7,500 ที่เคาน์เตอร์ขายบัตร และ ¥6,800 เมื่อซื้อออนไลน์ล่วงหน้า เด็กราคา ¥4,300 ตรวจสอบเมื่อวันที่ ${CHECKED}`,
        },
        {
          q: "มีบัตร Early Bird ไหม?",
          a: "มี บัตร 1 วันแบบ Early Bird ราคา ¥5,700 สำหรับผู้ใหญ่ และ ¥3,600 สำหรับเด็ก ขายถึงวันที่ 13 ธันวาคม 2026",
        },
        {
          q: "สกีรีสอร์ตฮาคุบะ อิวาทาเกะ เปิดเมื่อไรในฤดูกาล 2026-27?",
          a: "เปิดวันที่ 18 ธันวาคม 2026 และเปิดถึง 28 มีนาคม 2027 จนถึง 25 ธันวาคม บัตร 1 วันราคา ¥5,500",
        },
        {
          q: "บัตรลิฟต์มีค่ามัดจำไหม?",
          a: "มี ¥1,000 ได้คืนเมื่อคืนบัตรในฤดูหนาว (ยกเว้นบัตรที่สกปรกหรือเสียหาย)",
        },
        {
          q: "จากสถานีนากาโนะไป Hakuba Iwatake อย่างไร?",
          a: "นั่งรถบัสด่วน Alpico จากทางออกฝั่งตะวันออกของสถานีนากาโนะ เที่ยว 8:05 น. วิ่งถึงจุดจอด Hakuba Iwatake Mountain Resort ถึง 9:40 น. ค่าโดยสาร ¥3,500",
        },
      ]}
      related={[
        { href: "/th/guides/attractions/hakuba-happo-one-lift-ticket", title: "บัตรลิฟต์สกี Happo-one 2026-27" },
        { href: "/th/guides/attractions/tsugaike-kogen-lift-ticket", title: "ราคาบัตรลิฟต์สกี Tsugaike" },
        { href: "/guides/attractions/where-to-stay-in-hakuba", title: "ย่านที่พักในฮาคุบะ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "เล่นสกีที่ฮาคุบะ อิวาทาเกะ",
        desc: "บัตรลิฟต์สกี 1 วัน เลือกเช่าอุปกรณ์เพิ่มได้",
        label: "ดูบัตรลิฟต์สกี Iwatake →",
      }}
    />
  );
}
