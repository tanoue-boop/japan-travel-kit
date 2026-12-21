import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { asahiyamaZooWinterDayTour, sapporoTvTowerMoiwaSetTicket } from "../../../../lib/klook-links";
import { asahiyamaBieiHighlightsTour } from "../../../../lib/klook-links-winter-hokkaido";
import { otaruAquariumTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/asahiyama-zoo-day-trip-from-sapporo) as of 2026-12-16 (task
// jtk-20261216-TR01): same answer, stats, two sections, price table, same-day cards, links, five FAQ, related
// cards and banner, in the same order. Every figure is the English page's, read from Asahikawa City's Asahiyama
// Zoo pages on 28 Nov 2026; nothing is added. Title term: สวนสัตว์อาซาฮิยามะ (Thailand, from the task).
// Klook keeps aid=119070 (no spare ad id on 16 Dec 2026).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/asahiyama-zoo-day-trip-from-sapporo";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html";
const CALENDAR = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/event/event.html";
const TOUR_URL = klookFor(asahiyamaBieiHighlightsTour.url, LOCALE);
const WINTER_URL = klookFor(asahiyamaZooWinterDayTour.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThAsahiyamaZooDayTripPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="สวนสัตว์อาซาฮิยามะ"
      title="สวนสัตว์อาซาฮิยามะ 2026: ทัวร์จากซัปโปโร ค่าเข้า และเวลาเปิดหน้าหนาว"
      description="สวนสัตว์อาซาฮิยามะ ค่าเข้าผู้ใหญ่ ¥1,000 เด็กเข้าฟรี หน้าหนาวเปิด 10:30–15:30 วิธีไปจากซัปโปโรด้วยรถไฟและรถบัส หรือทัวร์ไปเช้าเย็นกลับพร้อมบิเอ"
      h1={<>สวนสัตว์อาซาฮิยามะ ไปเช้าเย็นกลับจากซัปโปโร: <br />ทัวร์ ค่าเข้า และเวลาเปิดหน้าหนาว</>}
      subtitle="สวนสัตว์อาซาฮิยามะในเมืองอาซาฮิกาวะช่วงหน้าหนาว: ค่าเข้า เวลาเปิดที่สั้นในหน้าหนาว วิธีเดินทางด้วยรถไฟและรถบัส และทัวร์รถบัสจากซัปโปโร"
      badges={[`ตรวจสอบข้อมูลเมื่อ ${CHECKED}`, "ผู้ใหญ่ ¥1,000", "ฮอกไกโด"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            ค่าเข้าสวนสัตว์อาซาฮิยามะ (Asahiyama Zoo) <strong>ผู้ใหญ่ ¥1,000</strong> นักเรียนมัธยมต้นหรือต่ำกว่าเข้าฟรี หน้าหนาวเปิด <strong>10:30–15:30</strong> (เวลาเข้าชมได้ช้าที่สุด 15:00) ตั้งแต่ 11 พฤศจิกายน ถึง 29 ธันวาคม 2026 และ 2 มกราคม ถึง 7 เมษายน 2027 และวันที่ 5–7 กุมภาพันธ์ 2027 เปิดช่วงค่ำถึง 20:30
          </p>
          <p className={styles.bodyText}>
            ถ้าเดินทางเอง ให้นั่ง JR จากซัปโปโรไปอาซาฮิกาวะ (ประมาณ 1 ชั่วโมง 30 นาที) แล้วต่อรถบัสจากจุดขึ้นรถหมายเลข 6 (ประมาณ 40 นาที) ค่า JR ไป-กลับ ¥10,880 ตามค่าโดยสารของ JR Hokkaido ส่วน{" "}
            <Link href="/th/guides/transport/sapporo-furano-area-pass" style={linkStyle}>JR Sapporo-Furano Area Pass</Link>{" "}
            แบบ 4 วัน (¥11,000 เมื่อซื้อล่วงหน้า) ใช้กับเส้นทางนี้และรถไฟไป-กลับสนามบินได้ วิธีที่ง่ายกว่าคือทัวร์ไปเช้าเย็นกลับจากซัปโปโรของ Klook ที่ไปสวนสัตว์พร้อมบ่อน้ำสีฟ้า (Shirogane Blue Pond) ที่บิเอ ตรวจสอบข้อมูลจากสวนสัตว์อาซาฮิยามะเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TOUR_URL, label: "ดูทัวร์สวนสัตว์อาซาฮิยามะจากซัปโปโรบน Klook →" }}
      stats={[
        { label: "ผู้ใหญ่", value: "¥1,000" },
        { label: "ระดับมัธยมต้นหรือต่ำกว่า", value: "ฟรี" },
        { label: "เวลาเปิดหน้าหนาว", value: "10:30–15:30" },
        { label: "ซัปโปโร → อาซาฮิกาวะ", value: "JR ประมาณ 1 ชม. 30 นาที" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> หน้าหนาวสวนสัตว์เปิดเพียงวันละ 5 ชั่วโมง การไปกับทัวร์รถบัสช่วยให้ไม่ต้องต่อรถบัสประจำทางเอง ตรวจสอบบน Klook ว่าทัวร์ที่เลือกรวมค่าเข้าหรือไม่
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "ค่าเข้าสวนสัตว์อาซาฮิยามะเท่าไร",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ตั๋วออนไลน์และตั๋วที่ร้านสะดวกซื้อมีเฉพาะบัตรผู้ใหญ่ ราคา ¥1,000 กลุ่มตั้งแต่ 25 คนขึ้นไปจ่ายคนละ ¥900
            </p>
          ),
          table: {
            head: ["ตั๋ว", "ราคา"],
            rows: [
              ["ผู้ใหญ่", "¥1,000"],
              ["นักเรียนมัธยมต้นหรือต่ำกว่า", "ฟรี"],
              ["บัตรรายปี", "¥1,400"],
            ],
            note: (
              <>
                ค่าเข้าสวนสัตว์อาซาฮิยามะ ตรวจสอบข้อมูลเมื่อ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                ราคาทัวร์ดูได้บน Klook
              </>
            ),
          },
        },
        {
          label: "เวลาเปิด",
          title: "สวนสัตว์อาซาฮิยามะเปิดช่วงไหนในหน้าหนาว",
          stay22: "sapporoStation",
          body: (
            <p className={styles.bodyText}>
              ปี 2026: 11 พฤศจิกายน – 29 ธันวาคม เวลา 10:30–15:30 ปี 2027: 2 มกราคม – 7 เมษายน เวลา 10:30–15:30 และวันที่ 5–7 กุมภาพันธ์เปิด 10:30–20:30 เวลาเข้าชมได้ช้าที่สุดคือ 30 นาทีก่อนปิด{" "}
              <a href={CALENDAR} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินวันเปิด</a>
            </p>
          ),
          ctas: [{ href: WINTER_URL, label: "ดูทัวร์สวนสัตว์อาซาฮิยามะหน้าหนาวบน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "เที่ยวฮอกไกโดวันอื่นจากซัปโปโร",
        intro: "ทัวร์และตั๋วบน Klook สำหรับทริปซัปโปโรช่วงหน้าหนาว",
        tours: [
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "ทัวร์ 1 วันสวนสัตว์อาซาฮิยามะหน้าหนาวจากซัปโปโร",
            desc: "ทัวร์หน้าหนาวจากซัปโปโรไปสวนสัตว์อาซาฮิยามะและเนินเขาบิเอ เลือกเพิ่มการขี่สโนว์โมบิลที่ชิกิไซโนะโอกะได้ตอนจอง",
          }),
          withKlookLocale(otaruAquariumTicket, LOCALE, {
            title: "ตั๋วเข้าพิพิธภัณฑ์สัตว์น้ำโอตารุ",
            desc: "ตั๋วเข้าพิพิธภัณฑ์สัตว์น้ำริมชายฝั่งชุคุตสึ นั่งรถบัสจากสถานี JR โอตารุ",
          }),
          withKlookLocale(sapporoTvTowerMoiwaSetTicket, LOCALE, {
            title: "ตั๋วชุดจุดชมวิว Sapporo TV Tower + กระเช้าภูเขาโมอิวะ",
            desc: "ตั๋วรวมจุดชมวิวที่ปลายสวนโอโดริกับกระเช้าภูเขาโมอิวะ จุดชมวิวอยู่ที่นิชิ 1 โจเมะ ซึ่งเป็นจุดเริ่มต้นของพื้นที่จัดแสดงประติมากรรมหิมะ 11 บล็อกในพื้นที่จัดงานโอโดริ",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          วางแผนวันอื่นของทริปได้ที่ <Link href="/th/guides/attractions/hokkaido-winter-tours" style={linkStyle}>ทัวร์ฮอกไกโด ฤดูหนาว</Link> <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>ทัวร์ฟูราโนะและบิเอ (ภาษาอังกฤษ)</Link> <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)</Link> และ <Link href="/th/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>เที่ยวฮอกไกโด 7 วัน</Link> ส่วนทริปไปเช้าเย็นกลับจากซัปโปโรอีกแบบ ดูที่ <Link href="/th/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>เที่ยวโอตารุ 1 วัน จากซัปโปโร</Link>
        </p>
      }
      faq={[
        {
          q: "ค่าเข้าสวนสัตว์อาซาฮิยามะเท่าไร",
          a: `ผู้ใหญ่ ¥1,000 นักเรียนมัธยมต้นหรือต่ำกว่าเข้าฟรี ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "สวนสัตว์อาซาฮิยามะเปิดกี่โมงในหน้าหนาว",
          a: "10:30–15:30 (เวลาเข้าชมได้ช้าที่สุด 15:00) ตั้งแต่ 11 พฤศจิกายน ถึง 29 ธันวาคม 2026 และ 2 มกราคม ถึง 7 เมษายน 2027 และวันที่ 5–7 กุมภาพันธ์ 2027 เปิดช่วงค่ำถึง 20:30",
        },
        {
          q: "ไปสวนสัตว์อาซาฮิยามะจากซัปโปโรอย่างไร",
          a: "นั่ง JR จากซัปโปโรไปอาซาฮิกาวะประมาณ 1 ชั่วโมง 30 นาที แล้วนั่งรถบัสจากจุดขึ้นรถหมายเลข 6 ที่สถานีอาซาฮิกาวะประมาณ 40 นาที ทัวร์รถบัสจากซัปโปโรไปถึงสวนสัตว์โดยตรง",
        },
        {
          q: "ช่วงปีใหม่สวนสัตว์เปิดไหม",
          a: "ปิดหลังวันที่ 29 ธันวาคม 2026 และเปิดอีกครั้งวันที่ 2 มกราคม 2027",
        },
        {
          q: "จองทัวร์สวนสัตว์อาซาฮิยามะบน Klook ได้ไหม",
          a: "ได้ Klook มีทัวร์รถบัสแบบกลุ่มไปเช้าเย็นกลับจากซัปโปโรที่แวะสวนสัตว์ บางทัวร์แวะบ่อน้ำสีฟ้า (Shirogane Blue Pond) ที่บิเอ และมีตัวเลือกขี่สโนว์โมบิลในหน้าหนาว",
        },
      ]}
      related={[
        { href: "/th/guides/attractions/hokkaido-winter-tours", title: "ทัวร์ฮอกไกโด ฤดูหนาว" },
        { href: "/guides/attractions/furano-biei-tour", title: "ทัวร์ฟูราโนะและบิเอ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/hokkaido-7-day-itinerary", title: "เที่ยวฮอกไกโด 7 วัน" },
      ]}
      banner={{
        title: "สวนสัตว์อาซาฮิยามะท่ามกลางหิมะ",
        desc: "ทัวร์รถบัสจากซัปโปโรไปสวนสัตว์อาซาฮิยามะ",
        label: "ดูทัวร์สวนสัตว์อาซาฮิยามะ →",
      }}
    />
  );
}
