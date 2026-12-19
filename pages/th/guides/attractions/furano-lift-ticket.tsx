import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { furanoBieiBluePondDayTour, asahiyamaZooWinterDayTour } from "../../../../lib/klook-links";
import { furanoSkiBusLiftTicket, shiroiKoibitoParkTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/furano-lift-ticket) as of 2026-12-14 (task
// jtk-20261214-TR03): same answer, stats, two sections, price table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from Furano Ski
// Resort's own page (princehotels.co.jp/ski/furano/winter/lift/) on 28 Nov 2026; nothing is added.
// Title term: ลานสกีฟูราโนะ บัตรลิฟต์สกี ราคา with Furano in Latin (Thai searches, from the task).
// ฟูราโนะ as on /th/guides/transport/sapporo-furano-area-pass. Klook keeps aid=119070 (no spare ad id).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/furano-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.princehotels.co.jp/ski/furano/winter/lift/";
const HOURS = "https://www.princehotels.co.jp/ski/furano/winter/lift/";
const BUS_URL = klookFor(furanoSkiBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThFuranoLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกีฟูราโนะ"
      title="ลานสกีฟูราโนะ (Furano) บัตรลิฟต์สกี ราคา 2026-27: รายวัน กลางคืน และรถบัส"
      description="ลานสกีฟูราโนะ (Furano) บัตรลิฟต์สกี ราคา 2026-27: ผู้ใหญ่วันละ ¥9,000 ตั้งแต่ 5 ธันวาคม ต้นฤดูกาลและฤดูใบไม้ผลิ ¥7,500 เด็กไม่เกินชั้นประถมฟรี"
      h1={<>ลานสกีฟูราโนะ (Furano) บัตรลิฟต์สกี ราคา 2026-27: <br />รายวัน กลางคืน และรถบัส</>}
      subtitle="ราคาบัตรลิฟต์สกีแบบ 1 วันของลานสกีฟูราโนะในฤดูกาล 2026-27 บัตรลิฟต์ฟรีสำหรับเด็ก การเล่นสกีตอนกลางคืน และรถบัสจากซัปโปโรไปลานสกีพร้อมบัตรลิฟต์สกี"
      badges={[`ตรวจสอบข้อมูลเมื่อ ${CHECKED}`, "วันละ ¥9,000", "เด็กฟรี"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>บัตรลิฟต์สกี 1 วันของลานสกีฟูราโนะสำหรับผู้ใหญ่ราคา ¥9,000</strong> ในช่วงฤดูกาลปกติ (5 ธันวาคม 2026 ถึง 22 มีนาคม 2027) และ ¥7,500 ในช่วงต้นฤดูกาล (28 พฤศจิกายน ถึง 4 ธันวาคม) และฤดูใบไม้ผลิ ผู้สูงอายุ 60 ปีขึ้นไปจ่ายถูกกว่า ¥500 เด็กระดับประถมศึกษาหรือต่ำกว่าได้บัตรลิฟต์สกีฟรี โดยรับบัตรได้ที่เคาน์เตอร์จำหน่ายบัตร
          </p>
          <p className={styles.bodyText}>
            บัตรแบบ 1 วันใช้ได้ตั้งแต่ 8:30 จนถึงพระอาทิตย์ตกหรือเวลาปิดให้บริการ สมาชิก SEIBU PRINCE CLUB (สมัครฟรี) ซื้อบัตรได้ในราคา ¥7,500 ในช่วงฤดูกาลปกติ Klook เปิดให้จองรถบัสสกีฮอกไกโดจากซัปโปโร โดยผู้โดยสารจะได้รับบัตรลิฟต์สกีบนรถบัส ข้อมูลจากเว็บไซต์ลานสกีฟูราโนะ ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "ดูรถบัสไปลานสกีฟูราโนะพร้อมบัตรลิฟต์สกีบน Klook →" }}
      stats={[
        { label: "บัตร 1 วัน ฤดูกาลปกติ", value: "¥9,000" },
        { label: "บัตร 1 วัน ต้นฤดูกาล / ฤดูใบไม้ผลิ", value: "¥7,500" },
        { label: "บัตร 4 ชั่วโมง", value: "¥8,200" },
        { label: "เด็ก", value: "ฟรี" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ครอบครัวประหยัดได้มากที่สุด เพราะเด็กได้บัตรลิฟต์สกีฟรี หากจะซื้อบัตรลิฟต์สกีสำหรับผู้ใหญ่ที่ลานสกี ควรสมัครสมาชิก SEIBU PRINCE CLUB (สมัครฟรี) ไว้ก่อน
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกีฟูราโนะราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ตารางด้านล่างแสดงราคาสำหรับบุคคลทั่วไป สมาชิก SEIBU PRINCE CLUB ซื้อบัตรได้ในราคา ¥6,000 ในช่วงต้นฤดูกาลและฤดูใบไม้ผลิ และ ¥7,500 ในช่วงฤดูกาลปกติ ราคาผู้สูงอายุสำหรับผู้มีอายุ 60 ปีขึ้นไป โดยต้องแสดงบัตรประจำตัว ค่ากระเช้าลอยฟ้าฟูราโนะ (Furano Ropeway) แบบไป-กลับ ¥3,700 บัตรที่ซื้อทางออนไลน์ไม่สามารถเปลี่ยนแปลงหรือขอคืนเงินได้
            </p>
          ),
          table: {
            head: ["ประเภทบัตร", "ผู้ใหญ่", "60 ปีขึ้นไป"],
            rows: [
              ["บัตร 1 วัน ช่วงฤดูกาลปกติ (5 ธ.ค.–22 มี.ค.)", "¥9,000", "¥8,500"],
              ["บัตร 1 วัน ช่วงต้นฤดูกาล (28 พ.ย.–4 ธ.ค.)", "¥7,500", "¥7,000"],
              ["บัตร 1 วัน ช่วงฤดูใบไม้ผลิ (23 มี.ค.–5 พ.ค.)", "¥7,500", "¥7,000"],
              ["4 ชั่วโมง", "¥8,200", "¥7,700"],
              ["บัตรสกีกลางคืน วันธรรมดา", "¥3,100", "¥2,900"],
              ["บัตรสกีกลางคืน วันหยุดสุดสัปดาห์และ 26 ธ.ค.–3 ม.ค.", "¥3,900", "¥3,700"],
            ],
            note: (
              <>
                ราคาทางการ ตรวจสอบข้อมูลเมื่อ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                Klook เปิดให้จองรถบัสจากซัปโปโรไปลานสกีพร้อมบัตรลิฟต์สกี ในราคาที่ระบุบน Klook
              </>
            ),
          },
        },
        {
          label: "เวลาเปิดและการเดินทาง",
          title: "ลานสกีเปิดเมื่อไร และเล่นสกีตอนกลางคืนได้กี่โมง?",
          body: (
            <p className={styles.bodyText}>
              ลานสกีเปิดในฤดูกาล 2026-27 ตั้งแต่ 28 พฤศจิกายน 2026 ถึง 5 พฤษภาคม 2027 บัตรแบบ 1 วันใช้ได้ตั้งแต่ 8:30 จนถึงพระอาทิตย์ตกหรือเวลาปิดให้บริการ ส่วนฤดูใบไม้ผลิใช้ได้ 9:00–16:00 เล่นสกีตอนกลางคืนได้เวลา 16:00–18:00 ในวันธรรมดา และ 16:00–19:30 ในวันหยุดสุดสัปดาห์ วันหยุดนักขัตฤกษ์ และช่วงวันที่ 26 ธันวาคม ถึง 3 มกราคม ตั้งแต่กลางเดือนธันวาคม (โซนฟูราโนะ) หรือปลายเดือนธันวาคม (โซนคิตะโนะมิเนะ) ถึง 21 มีนาคม 2027{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินทางการ</a>
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "จองรถบัสไปลานสกีฟูราโนะบน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "เที่ยวต่อในทริปเดียวกัน: ฟูราโนะ บิเอ และอาซาฮิกาวะในฤดูหนาว",
        intro: "บริเวณฟูราโนะยังมีที่เที่ยวอื่น ๆ ในฤดูหนาว และจองทัวร์ 1 วันจากซัปโปโรได้ผ่าน Klook",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "ทัวร์ 1 วันจากซัปโปโร: ฟูราโนะ บิเอ บ่อน้ำสีฟ้า และชิกิไซโนะโอกะ",
            desc: "ทัวร์ 1 วันในพื้นที่ตอนในของฮอกไกโด พาเที่ยวบ่อน้ำสีฟ้าชิโรกาเนะและเนินดอกไม้ชิกิไซโนะโอกะ รวมกิจกรรมนั่งรถแทรกเตอร์และเวิร์กช็อปทำหมอนลาเวนเดอร์ไว้ในการจองแล้ว",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "ทัวร์สวนสัตว์อาซาฮิยามะในฤดูหนาวแบบ 1 วันจากซัปโปโร",
            desc: "ทัวร์ฤดูหนาวจากซัปโปโรไปเที่ยวสวนสัตว์ที่อาซาฮิกาวะและชมเนินเขาที่บิเอ เลือกเพิ่มกิจกรรมขี่สโนว์โมบิลที่ชิกิไซโนะโอกะได้ตอนจอง",
          }),
          withKlookLocale(shiroiKoibitoParkTicket, LOCALE, {
            title: "ตั๋วเข้าชม Shiroi Koibito Park",
            desc: "ตั๋วเข้าโซนที่ต้องเสียค่าเข้าชมของสวนโรงงานช็อกโกแลตในซัปโปโร รวมการชมสายการผลิตในโรงงาน",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          ดูข้อมูลการท่องเที่ยวในพื้นที่เพิ่มเติมได้ที่ <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>คู่มือทัวร์ฟูราโนะและบิเอ (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/th/guides/transport/sapporo-furano-area-pass" style={linkStyle}>Sapporo-Furano Area Pass</Link> เราเปรียบเทียบรถบัสและรถไฟทุกแบบจาก{" "}
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>ซัปโปโรไปฟูราโนะ (ภาษาอังกฤษ)</Link> ไว้ในคู่มือแยก ส่วนรถบัสสกีแบบจองล่วงหน้าจากสนามบิน (ไปฟูราโนะ ¥6,000) เราเปรียบเทียบกับรถไฟไว้ในคู่มือ{" "}
          <Link href="/th/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>สนามบินนิวชิโตเสะไปฟูราโนะ นิเซโกะ หรือซัปโปโร</Link> หากวางแผนเที่ยวหลายวันในฤดูหนาว ดู{" "}
          <Link href="/th/guides/attractions/hokkaido-winter-tours" style={linkStyle}>ทัวร์ฮอกไกโดฤดูหนาว</Link> และ{" "}
          <Link href="/th/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>แผนเที่ยวฮอกไกโด 7 วัน</Link> สำหรับลานสกีที่อยู่ถัดไปอีก 1 สถานีบนเส้นทางเดียวกัน ดู{" "}
          <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>ราคาบัตรลิฟต์สกีโทมามุ (ภาษาอังกฤษ)</Link> ก่อนออกเดินทาง ดูข้อมูล
          <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันการเดินทางสำหรับการเล่นสกีในญี่ปุ่น</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกีฟูราโนะราคาเท่าไร?",
          a: `บัตรแบบ 1 วันสำหรับผู้ใหญ่ราคา ¥9,000 ในช่วง 5 ธันวาคม 2026 ถึง 22 มีนาคม 2027 และ ¥7,500 ตั้งแต่ 28 พฤศจิกายน ถึง 4 ธันวาคม และ 23 มีนาคม ถึง 5 พฤษภาคม 2027 ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "เด็กได้บัตรลิฟต์สกีที่ฟูราโนะฟรีไหม?",
          a: "ฟรี เด็กระดับประถมศึกษาหรือต่ำกว่าได้บัตรลิฟต์สกีฟรี โดยรับบัตรได้ที่เคาน์เตอร์จำหน่ายบัตร เด็กก่อนวัยเรียนต้องขึ้นลิฟต์สกีพร้อมผู้ปกครอง",
        },
        {
          q: "มีให้เล่นสกีตอนกลางคืนไหม?",
          a: "มี ตั้งแต่กลางเดือนธันวาคมถึง 21 มีนาคม 2027: 16:00–18:00 ในวันธรรมดา (¥3,100) และ 16:00–19:30 ในวันหยุดสุดสัปดาห์ วันหยุดนักขัตฤกษ์ และช่วงปีใหม่ (¥3,900)",
        },
        {
          q: "ลานสกีเปิดช่วงไหน?",
          a: "ตั้งแต่ 28 พฤศจิกายน 2026 ถึง 5 พฤษภาคม 2027",
        },
        {
          q: "มีส่วนลดสมาชิกไหม?",
          a: "มี สมาชิก SEIBU PRINCE CLUB (สมัครฟรี) ซื้อบัตร 1 วันได้ในราคา ¥7,500 ในช่วงฤดูกาลปกติ แทน ¥9,000",
        },
      ]}
      related={[
        { href: "/guides/attractions/furano-biei-tour", title: "ทัวร์ฟูราโนะและบิเอ (ภาษาอังกฤษ)" },
        { href: "/th/guides/transport/sapporo-furano-area-pass", title: "Sapporo-Furano Area Pass" },
        { href: "/th/guides/attractions/hokkaido-winter-tours", title: "ทัวร์ฮอกไกโดฤดูหนาว" },
        { href: "/th/guides/attractions/niseko-lift-ticket", title: "บัตรลิฟต์สกีนิเซโกะ 2026-27: บัตร All Mountain และบัตรสกีกลางคืน" },
      ]}
      banner={{
        title: "เดินทางจากซัปโปโรไปลานสกีฟูราโนะด้วยรถบัส",
        desc: "รถบัสไป-กลับพร้อมบัตรลิฟต์สกี",
        label: "ดูรถบัสไปลานสกีฟูราโนะ →",
      }}
    />
  );
}
