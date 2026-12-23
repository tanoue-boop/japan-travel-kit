import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hirakataParkTicket, kyotoRailwayMuseumTicket, kidsPlazaOsakaTicket, nifrelTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hirakata-park-tickets) as of 2026-12-23
// (task jtk-20261224-TR01): same answer, stats, two sections, table, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// hirakatapark.co.jp/information/calendar/ on 28 Nov 2026; nothing is added. Title terms: Hirakata
// Park (kept in Latin as Thai results write it), สวนสนุก and ตั๋ว; first mention
// สวนสนุกฮิราคาตะพาร์ค (Hirakata Park). Keihan as รถไฟเคฮัน, as on the other Thai pages.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/hirakata-park-tickets";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.hirakatapark.co.jp/information/calendar/";
const HOURS = "https://www.hirakatapark.co.jp/information/calendar/";
const TICKET_URL = klookFor(hirakataParkTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThHirakataParkTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="ตั๋ว Hirakata Park"
      title="ตั๋ว Hirakata Park 2026: ราคา Free Pass สวนสนุก"
      description="สวนสนุกฮิราคาตะพาร์ค (Hirakata Park) ตั๋วเข้าสวน ¥1,900 รวม Free Pass ¥5,300 พร้อมเวลาเปิดและวันปิดทำการเดือนธันวาคม"
      h1="ตั๋วสวนสนุกฮิราคาตะพาร์ค (Hirakata Park) 2026: ราคา Free Pass และเวลาเปิด"
      subtitle="สวนสนุกริมทางรถไฟเคฮันระหว่างโอซาก้ากับเกียวโต ราคาตั๋วเข้าสวนและ Free Pass ปฏิทินเดือนธันวาคม และวิธีเดินทาง"
      badges={[`ตรวจสอบเมื่อ ${CHECKED}`, "รวมเครื่องเล่น ¥5,300", "รถไฟเคฮัน"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            สวนสนุกฮิราคาตะพาร์ค (Hirakata Park) ขายตั๋วเข้าสวนและตั๋วเครื่องเล่นแยกกัน <strong>ตั๋วเข้าสวน + Free Pass (เล่นเครื่องเล่นได้ไม่จำกัดรอบ) สำหรับผู้ใหญ่ราคา ¥5,300</strong> เมื่อซื้อออนไลน์ (¥5,400 เมื่อซื้อที่สวนสนุก) ส่วนตั๋วเข้าสวนอย่างเดียวราคา ¥1,900 ออนไลน์ หรือ ¥2,000 ที่สวนสนุก นักเรียนประถมราคา ¥4,500 รวม Free Pass และเด็กอายุ 2 ปีขึ้นไปราคา ¥3,200
          </p>
          <p className={styles.bodyText}>
            ในฤดูหนาวสวนสนุกไม่ได้เปิดทุกวัน เดือนธันวาคม 2026 มีวันปิดทำการคือ 1–4, 7–11 และ 17 ธันวาคม และเปิด 10:00–20:00 น. ในวันเสาร์-อาทิตย์และตั้งแต่ 19 ธันวาคม สวนสนุกอยู่ติดกับสถานีฮิราคาตะโคเอ็น (Hirakatakoen) ของรถไฟเคฮัน Klook มีตั๋วเข้าสวนจำหน่าย ข้อมูล Hirakata Park ตรวจสอบเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูตั๋ว Hirakata Park บน Klook →" }}
      stats={[
        { label: "เข้าสวน + Free Pass", value: "ออนไลน์ ¥5,300" },
        { label: "เข้าสวนอย่างเดียว", value: "ออนไลน์ ¥1,900" },
        { label: "เด็ก (2 ปีขึ้นไป)", value: "รวม Free Pass ¥3,200" },
        { label: "สถานี", value: "ฮิราคาตะโคเอ็น" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> หากตั้งใจเล่นเครื่องเล่นหลายรอบ ให้ซื้อตั๋วเข้าสวน + Free Pass และควรดูปฏิทินก่อน เพราะวันธรรมดาหลายวันในเดือนธันวาคมเป็นวันปิดทำการ
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "ตั๋ว Hirakata Park ราคาเท่าไร",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ราคาออนไลน์เป็นราคาบน Asoview และ KKday ส่วนราคาที่สวนสนุกแพงกว่า ¥100 ผู้ใหญ่หมายถึงผู้ที่อยู่ระดับมัธยมต้นขึ้นไป ส่วนเด็กหมายถึงอายุ 2 ปีจนถึงก่อนเข้าเรียนประถม การเล่นเครื่องเล่นต้องใช้ Free Pass หรือตั๋วเครื่องเล่นแบบรายรอบ ในวันที่มีการประดับไฟ ตั๋วที่ใช้ได้ตั้งแต่ 16:00 น. (ตั๋วเข้าสวน + Free Pass ช่วงกลางคืน) ราคา ¥3,900 ออนไลน์ หรือ ¥4,300 ที่สวนสนุก
            </p>
          ),
          table: {
            head: ["ประเภทตั๋ว", "ผู้ใหญ่", "นักเรียนประถม", "เด็ก (2 ปีขึ้นไป)"],
            rows: [
              ["เข้าสวน + Free Pass (ออนไลน์)", "¥5,300", "¥4,500", "¥3,200"],
              ["เข้าสวน + Free Pass (ที่สวนสนุก)", "¥5,400", "¥4,600", "¥3,300"],
              ["เข้าสวนอย่างเดียว (ออนไลน์)", "¥1,900", "¥1,100", "¥1,100"],
              ["เข้าสวนอย่างเดียว (ที่สวนสนุก)", "¥2,000", "¥1,200", "¥1,200"],
              ["เข้าสวน + Winter Carnival (ออนไลน์)", "¥2,600", "¥1,800", "¥1,800"],
            ],
            note: (
              <>
                ราคาทางการ ตรวจสอบเมื่อ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                ราคาตั๋วเข้าสวนบน Klook เป็นไปตามที่ Klook กำหนด ควรตรวจสอบว่าตัวเลือกที่ซื้อรวม Free Pass หรือไม่
              </>
            ),
          },
        },
        {
          label: "เวลาเปิดและการเดินทาง",
          title: "เดือนธันวาคมเปิดวันไหน และเดินทางไปอย่างไร",
          body: (
            <p className={styles.bodyText}>
              เดือนธันวาคม 2026 สวนสนุกปิดทำการวันที่ 1–4, 7–11 และ 17 ธันวาคม เปิด 10:00–20:00 น. วันที่ 5–6, 12–13, 19–23 และ 26–30 ธันวาคม เปิด 10:00–21:00 น. วันที่ 24 และ 25 ธันวาคม และเปิด 10:00–17:00 น. วันที่ 14–16, 18 และ 31 ธันวาคม วันที่ 1 มกราคม 2027 ปิดทำการ สวนสนุกอยู่ติดกับสถานีฮิราคาตะโคเอ็นของรถไฟเคฮันซึ่งวิ่งระหว่างโอซาก้ากับเกียวโต{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองตั๋ว Hirakata Park ผ่าน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "เที่ยวต่อในทริปเดียวกัน: โอซาก้าและเกียวโตตามเส้นทางรถไฟเคฮัน",
        intro: "ฮิราคาตะอยู่ระหว่าง 2 เมือง จึงไปพิพิธภัณฑ์ในเกียวโตหรือโอซาก้าได้ในวันเดียวกัน",
        tours: [
          withKlookLocale(kyotoRailwayMuseumTicket, LOCALE, {
            title: "ตั๋วพิพิธภัณฑ์รถไฟเกียวโต",
            desc: "ตั๋วเข้าชมพิพิธภัณฑ์รถไฟของ JR West ในสวนอุเมโคจิ ห่างจากสถานีเกียวโต 1 สถานี",
          }),
          withKlookLocale(kidsPlazaOsakaTicket, LOCALE, {
            title: "ตั๋ว Kids Plaza Osaka",
            desc: "ตั๋วเข้าชมพิพิธภัณฑ์เด็กแบบลงมือทำที่โอกิมาจิ โอซาก้า",
          }),
          withKlookLocale(nifrelTicket, LOCALE, {
            title: "ตั๋วอิเล็กทรอนิกส์ NIFREL",
            desc: "ตั๋วเข้าชม \"พิพิธภัณฑ์มีชีวิต\" ของไคยูคังที่ EXPOCITY มีปลา นก และสัตว์เลี้ยงลูกด้วยนม สแกน QR Code ที่ประตูทางเข้า",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          วางแผนส่วนที่เหลือของทริปได้จาก{" "}
          <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>เที่ยวอะไรดีในโอซาก้า (ภาษาอังกฤษ)</Link>{" "}
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโอซาก้าและเกียวโต 3 วัน (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/attractions/osaka-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโอซาก้า 3 วัน (ภาษาอังกฤษ)</Link> หากเดินทางกับเด็ก ดู{" "}
          <Link href="/guides/attractions/kids-plaza-osaka-tickets" hrefLang="en" style={linkStyle}>Kids Plaza Osaka (ภาษาอังกฤษ)</Link>
        </p>
      }
      faq={[
        {
          q: "ตั๋ว Hirakata Park ราคาเท่าไร",
          a: `ตั๋วเข้าสวน + Free Pass สำหรับผู้ใหญ่ ¥5,300 ออนไลน์ และ ¥5,400 ที่สวนสนุก ตั๋วเข้าสวนอย่างเดียว ¥1,900 ออนไลน์ หรือ ¥2,000 ที่สวนสนุก ตรวจสอบเมื่อ ${CHECKED}`,
        },
        {
          q: "Hirakata Park เปิดทุกวันไหม",
          a: "ไม่ เดือนธันวาคม 2026 ปิดทำการวันที่ 1–4, 7–11 และ 17 ธันวาคม และวันที่ 1 มกราคม 2027 ควรดูปฏิทินทางการก่อนไป",
        },
        {
          q: "สวนสนุกเปิดกี่โมง",
          a: "ขึ้นอยู่กับวัน วันเสาร์-อาทิตย์และวันหยุดส่วนใหญ่ในเดือนธันวาคมเปิด 10:00–20:00 น. วันธรรมดาบางวันเปิด 10:00–17:00 น. และวันที่ 24 และ 25 ธันวาคม 2026 เปิด 10:00–21:00 น.",
        },
        {
          q: "เดินทางไป Hirakata Park อย่างไร",
          a: "นั่งรถไฟเคฮันสายหลักไปลงที่สถานีฮิราคาตะโคเอ็น สวนสนุกอยู่ติดกับสถานี",
        },
        {
          q: "เด็กต้องซื้อตั๋วไหม",
          a: "ต้องซื้อตั้งแต่อายุ 2 ปี เด็กอายุ 2 ปีจนถึงก่อนเข้าเรียนประถมจ่าย ¥3,200 สำหรับตั๋วเข้าสวน + Free Pass เมื่อซื้อออนไลน์ และนักเรียนประถมจ่าย ¥4,500",
        },
      ]}
      related={[
        { href: "/guides/attractions/things-to-do-osaka", title: "เที่ยวอะไรดีในโอซาก้า (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/kids-plaza-osaka-tickets", title: "ตั๋ว Kids Plaza Osaka (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/kyoto-railway-museum-tickets", title: "ตั๋วพิพิธภัณฑ์รถไฟเกียวโต (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/nifrel-osaka-tickets", title: "ตั๋ว NIFREL โอซาก้า (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "สวนสนุกระหว่างโอซาก้ากับเกียวโต",
        desc: "ตั๋วเข้าสวนสนุก Hirakata Park",
        label: "ดูตั๋ว Hirakata Park →",
      }}
    />
  );
}
