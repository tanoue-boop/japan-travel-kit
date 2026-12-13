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
      subtitle="ค่าเล่นสกี 1 วันที่ลานสกีฟูราโนะในฤดูกาล 2026-27 บัตรลิฟต์ฟรีสำหรับเด็ก สกีกลางคืน และรถบัสสกีจากซัปโปโรที่รวมบัตรลิฟต์สกี"
      badges={[`ตรวจสอบข้อมูลเมื่อ ${CHECKED}`, "วันละ ¥9,000", "เด็กฟรี"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>บัตรลิฟต์สกี 1 วันของลานสกีฟูราโนะสำหรับผู้ใหญ่ราคา ¥9,000</strong> ในช่วงฤดูกาลปกติ (5 ธันวาคม 2026 ถึง 22 มีนาคม 2027) และ ¥7,500 ในช่วงต้นฤดูกาล (28 พฤศจิกายน ถึง 4 ธันวาคม) และฤดูใบไม้ผลิ ผู้สูงอายุ 60 ปีขึ้นไปจ่ายน้อยกว่า ¥500 เด็กไม่เกินชั้นประถมได้บัตรลิฟต์สกีฟรี โดยรับบัตรฟรีที่เคาน์เตอร์ขายตั๋ว
          </p>
          <p className={styles.bodyText}>
            บัตร 1 วันใช้ได้ตั้งแต่ 8:30 จนถึงพระอาทิตย์ตกหรือเวลาปิด สมาชิก SEIBU PRINCE CLUB (สมัครฟรี) จ่าย ¥7,500 ในช่วงฤดูกาลปกติ Klook ขายรถบัสสกีฮอกไกโดจากซัปโปโร โดยแจกบัตรลิฟต์สกีบนรถ ข้อมูลจากเว็บไซต์ลานสกีฟูราโนะ ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "ดูรถบัสสกีฟูราโนะพร้อมบัตรลิฟต์สกีใน Klook →" }}
      stats={[
        { label: "บัตร 1 วัน ฤดูกาลปกติ", value: "¥9,000" },
        { label: "บัตร 1 วัน ต้นฤดูกาล / ฤดูใบไม้ผลิ", value: "¥7,500" },
        { label: "บัตร 4 ชั่วโมง", value: "¥8,200" },
        { label: "เด็ก", value: "ฟรี" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ครอบครัวประหยัดได้มากที่สุดเพราะเด็กเล่นสกีฟรี ถ้าจะซื้อบัตรผู้ใหญ่ที่ลานสกี ให้สมัครสมาชิก SEIBU PRINCE CLUB ซึ่งสมัครฟรีก่อน
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกีฟูราโนะราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ตารางด้านล่างเป็นราคาทั่วไป สมาชิก SEIBU PRINCE CLUB จ่าย ¥6,000 ในช่วงต้นฤดูกาลและฤดูใบไม้ผลิ และ ¥7,500 ในช่วงฤดูกาลปกติ ราคาผู้สูงอายุสำหรับอายุ 60 ปีขึ้นไป ต้องแสดงบัตรประจำตัว กระเช้าลอยฟ้าฟูราโนะ (Furano Ropeway) ไป-กลับ ¥3,700 บัตรที่ซื้อออนไลน์เปลี่ยนหรือขอคืนเงินไม่ได้
            </p>
          ),
          table: {
            head: ["ประเภทบัตร", "ผู้ใหญ่", "60 ปีขึ้นไป"],
            rows: [
              ["1 วัน ฤดูกาลปกติ (5 ธ.ค.–22 มี.ค.)", "¥9,000", "¥8,500"],
              ["1 วัน ต้นฤดูกาล (28 พ.ย.–4 ธ.ค.)", "¥7,500", "¥7,000"],
              ["1 วัน ฤดูใบไม้ผลิ (23 มี.ค.–5 พ.ค.)", "¥7,500", "¥7,000"],
              ["4 ชั่วโมง", "¥8,200", "¥7,700"],
              ["กลางคืน วันธรรมดา", "¥3,100", "¥2,900"],
              ["กลางคืน วันหยุดสุดสัปดาห์และ 26 ธ.ค.–3 ม.ค.", "¥3,900", "¥3,700"],
            ],
            note: (
              <>
                ราคาทางการ ตรวจสอบข้อมูลเมื่อ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                Klook ขายรถบัสสกีจากซัปโปโรพร้อมบัตรลิฟต์สกีในราคาของ Klook เอง
              </>
            ),
          },
        },
        {
          label: "เวลาเปิดและการเดินทาง",
          title: "ลานสกีเปิดเมื่อไร และสกีกลางคืนกี่โมง?",
          body: (
            <p className={styles.bodyText}>
              ฤดูกาล 2026-27 เปิดตั้งแต่ 28 พฤศจิกายน 2026 ถึง 5 พฤษภาคม 2027 บัตร 1 วันใช้ได้ตั้งแต่ 8:30 จนถึงพระอาทิตย์ตกหรือเวลาปิด และ 9:00–16:00 ในฤดูใบไม้ผลิ สกีกลางคืนเปิด 16:00–18:00 ในวันธรรมดา และ 16:00–19:30 ในวันหยุดสุดสัปดาห์ วันหยุดนักขัตฤกษ์ และ 26 ธันวาคม ถึง 3 มกราคม ตั้งแต่กลางเดือนธันวาคม (โซนฟูราโนะ) หรือปลายเดือนธันวาคม (โซนคิตะโนะมิเนะ) ถึง 21 มีนาคม 2027{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินทางการ</a>
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "จองรถบัสสกีฟูราโนะใน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "เที่ยวต่อในทริปเดียวกัน: ฟูราโนะ บิเอ และอาซาฮิกาวะหน้าหนาว",
        intro: "พื้นที่ฟูราโนะมีที่เที่ยวหน้าหนาวด้วย และ Klook ขายทัวร์ 1 วันจากซัปโปโร",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "ทัวร์ 1 วันจากซัปโปโร: ฟูราโนะ บิเอ บ่อน้ำสีฟ้า และชิกิไซโนะโอกะ",
            desc: "ทัวร์ 1 วันในพื้นที่ตอนในของฮอกไกโด พาเที่ยวบ่อน้ำสีฟ้าชิโรกาเนะและเนินดอกไม้ชิกิไซโนะโอกะ มีนั่งรถแทรกเตอร์และเวิร์กช็อปทำหมอนลาเวนเดอร์รวมอยู่ในการจอง",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "ทัวร์ 1 วันสวนสัตว์อาซาฮิยามะหน้าหนาวจากซัปโปโร",
            desc: "ทัวร์หน้าหนาวจากซัปโปโรไปสวนสัตว์ที่อาซาฮิกาวะและเนินเขาบิเอ เลือกเพิ่มการขี่สโนว์โมบิลที่ชิกิไซโนะโอกะได้ในการจอง",
          }),
          withKlookLocale(shiroiKoibitoParkTicket, LOCALE, {
            title: "ตั๋วเข้าชม Shiroi Koibito Park",
            desc: "ตั๋วเข้าโซนที่ต้องเสียค่าเข้าชมของสวนโรงงานช็อกโกแลตในซัปโปโร รวมการชมไลน์การผลิตในโรงงาน",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          ข้อมูลพื้นที่ดูได้ที่ <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>คู่มือทัวร์ฟูราโนะและบิเอ (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/th/guides/transport/sapporo-furano-area-pass" style={linkStyle}>Sapporo-Furano Area Pass</Link> รถบัสและรถไฟทุกแบบจาก{" "}
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>ซัปโปโรไปฟูราโนะ (ภาษาอังกฤษ)</Link> เปรียบเทียบไว้ในคู่มือแยก ส่วนรถบัสสกีแบบจองล่วงหน้าจากสนามบิน (ไปฟูราโนะ ¥6,000) เทียบกับรถไฟไว้ใน{" "}
          <Link href="/th/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>สนามบินนิวชิโตเสะไปฟูราโนะ นิเซโกะ หรือซัปโปโร</Link> ถ้าเที่ยวหน้าหนาวหลายวัน ดู{" "}
          <Link href="/th/guides/attractions/hokkaido-winter-tours" style={linkStyle}>ทัวร์ฮอกไกโด ฤดูหนาว</Link> และ{" "}
          <Link href="/th/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>แผนเที่ยวฮอกไกโด 7 วัน</Link> ลานสกีที่อยู่ถัดไปอีก 1 สถานีบนเส้นทางเดียวกัน ดู{" "}
          <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>ราคาบัตรลิฟต์สกีโทมามุ (ภาษาอังกฤษ)</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น (ภาษาอังกฤษ)</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกีฟูราโนะราคาเท่าไร?",
          a: `บัตร 1 วันสำหรับผู้ใหญ่ราคา ¥9,000 ตั้งแต่ 5 ธันวาคม 2026 ถึง 22 มีนาคม 2027 และ ¥7,500 ตั้งแต่ 28 พฤศจิกายน ถึง 4 ธันวาคม และ 23 มีนาคม ถึง 5 พฤษภาคม 2027 ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "เด็กเล่นสกีที่ฟูราโนะฟรีไหม?",
          a: "ฟรี เด็กไม่เกินชั้นประถมได้บัตรลิฟต์สกีฟรี โดยรับบัตรที่เคาน์เตอร์ขายตั๋ว เด็กก่อนวัยเรียนต้องขึ้นลิฟต์พร้อมผู้ปกครอง",
        },
        {
          q: "มีสกีกลางคืนไหม?",
          a: "มี ตั้งแต่กลางเดือนธันวาคมถึง 21 มีนาคม 2027: 16:00–18:00 ในวันธรรมดา (¥3,100) และ 16:00–19:30 ในวันหยุดสุดสัปดาห์ วันหยุดนักขัตฤกษ์ และช่วงปีใหม่ (¥3,900)",
        },
        {
          q: "ฤดูกาลเปิดเมื่อไร?",
          a: "ตั้งแต่ 28 พฤศจิกายน 2026 ถึง 5 พฤษภาคม 2027",
        },
        {
          q: "มีส่วนลดสมาชิกไหม?",
          a: "มี สมาชิก SEIBU PRINCE CLUB (สมัครฟรี) จ่ายวันละ ¥7,500 ในช่วงฤดูกาลปกติ แทน ¥9,000",
        },
      ]}
      related={[
        { href: "/guides/attractions/furano-biei-tour", title: "ทัวร์ฟูราโนะและบิเอ (ภาษาอังกฤษ)" },
        { href: "/th/guides/transport/sapporo-furano-area-pass", title: "Sapporo-Furano Area Pass" },
        { href: "/th/guides/attractions/hokkaido-winter-tours", title: "ทัวร์ฮอกไกโด ฤดูหนาว" },
        { href: "/th/guides/attractions/niseko-lift-ticket", title: "บัตรลิฟต์สกีนิเซโกะ 2026-27: All Mountain และกลางคืน" },
      ]}
      banner={{
        title: "ไปฟูราโนะจากซัปโปโรด้วยรถบัสสกี",
        desc: "รถบัสไป-กลับพร้อมบัตรลิฟต์สกี",
        label: "ดูรถบัสสกีฟูราโนะ →",
      }}
    />
  );
}
