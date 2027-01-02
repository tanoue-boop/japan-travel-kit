import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { kiroroLiftPassShuttleFromSapporo, teineNightSkiingTour } from "../../../../lib/klook-links";
import { teineBusLiftTicket, sapporoKokusaiLiftTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/sapporo-teine-lift-ticket) as of 2027-01-03 (task
// jtk-20270103-TR03): same answer, stats, two sections, price table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from Sapporo Teine's
// own page (sapporo-teine.com/snow/lift-time) on 28 Nov 2026; nothing is added. Title term: ซัปโปโร เทเนะ
// (japan.travel/th "เทเนะ", the th sapporo-ski-day-trip edition) with บัตรลิฟต์สกี as on the th furano and
// niseko editions. Klook keeps aid=119070 (no spare ad id on 3 Jan 2027).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/sapporo-teine-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://sapporo-teine.com/snow/lift-time";
const HOURS = "https://sapporo-teine.com/snow/lift-time";
const BUS_URL = klookFor(teineBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThSapporoTeineLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกีซัปโปโร เทเนะ"
      title="ซัปโปโร เทเนะ บัตรลิฟต์สกี 2026-27: ราคา"
      description="บัตรลิฟต์สกีซัปโปโร เทเนะ 2026-27: ผู้ใหญ่ ¥9,800 ออนไลน์ ¥8,800 พร้อมบัตรกลางคืนและราคาเด็ก"
      h1={<>ซัปโปโร เทเนะ บัตรลิฟต์สกี 2026-27: <br />ราคารายวันและกลางคืน</>}
      subtitle="ค่าใช้จ่ายสำหรับการเล่นสกี 1 วันหรือช่วงค่ำที่ซัปโปโร เทเนะในฤดูกาล 2026-27 ราคาที่เคาน์เตอร์เทียบกับราคาออนไลน์ และแพ็กเกจรถบัสพร้อมบัตรลิฟต์สกีจากใจกลางซัปโปโร"
      badges={[`ตรวจสอบข้อมูลเมื่อ ${CHECKED}`, "ออนไลน์ ¥8,800", "กลางคืน 16:00–20:00"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            ในช่วงฤดูกาลปกติ (19 ธันวาคม 2026 ถึง 7 มีนาคม 2027) <strong>บัตรลิฟต์สกี 1 วันของซัปโปโร เทเนะ (Sapporo Teine) สำหรับผู้ใหญ่ราคา ¥9,800 ที่เคาน์เตอร์ หรือ ¥8,800 เมื่อซื้อออนไลน์</strong> ผู้สูงอายุ 65 ปีขึ้นไปและผู้มีอายุ 13–18 ปีจ่าย ¥8,500 (ออนไลน์ ¥7,500) เด็กอายุ 4–12 ปีจ่าย ¥6,500 (ออนไลน์ ¥5,500) เด็กอายุ 3 ปีหรือต่ำกว่าขึ้นลิฟต์สกีได้ฟรี
          </p>
          <p className={styles.bodyText}>
            บัตร 1 วันใช้ได้จนถึงเวลาปิดสกีกลางคืน และบัตรสกีกลางคืนสำหรับ 16:00–20:00 ราคา ¥3,900 (ออนไลน์ ¥2,900) ลานสกีเทเนะอยู่ในเขตเทเนะ ภายในเมืองซัปโปโร Klook เปิดให้จองรถบัสไป-กลับจากใจกลางซัปโปโรพร้อมบัตรลิฟต์สกี ข้อมูลจากเว็บไซต์ซัปโปโร เทเนะ ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "ดูรถบัสไปเทเนะพร้อมบัตรลิฟต์สกีบน Klook →" }}
      stats={[
        { label: "บัตร 1 วัน ออนไลน์", value: "¥8,800" },
        { label: "บัตร 1 วัน ที่เคาน์เตอร์", value: "¥9,800" },
        { label: "บัตรกลางคืน ออนไลน์", value: "¥2,900" },
        { label: "เด็ก 4–12 ปี ออนไลน์", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ซื้อออนไลน์จะประหยัดได้วันละ ¥1,000 หากไม่ได้ขับรถ แพ็กเกจรถบัสพร้อมบัตรลิฟต์สกีเป็นวิธีเดินทางจากตัวเมืองขึ้นไปที่ลานสกีที่ง่ายที่สุด
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกีซัปโปโร เทเนะราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ตารางด้านล่างเป็นราคาช่วงฤดูกาลปกติ ก่อนวันที่ 19 ธันวาคม บัตร 1 วันผู้ใหญ่ราคา ¥9,400 (ออนไลน์ ¥8,400) และระหว่าง 8 ถึง 28 มีนาคม ราคา ¥7,600 (ออนไลน์ ¥6,600) การซื้อออนไลน์ต้องลงทะเบียนสมาชิกก่อน จากนั้นนำ QR code ไปแลกเป็นบัตร IC ที่เครื่องบนชั้น 4 ของ Highland Ski Center หรือชั้น 3 ของ Olympia Ski Center
            </p>
          ),
          table: {
            head: ["ประเภทบัตร (19 ธ.ค.–7 มี.ค.)", "เคาน์เตอร์", "ออนไลน์"],
            rows: [
              ["บัตร 1 วัน ผู้ใหญ่", "¥9,800", "¥8,800"],
              ["บัตร 5 ชั่วโมง ผู้ใหญ่", "¥7,600", "¥6,600"],
              ["บัตรสกีกลางคืน ผู้ใหญ่", "¥3,900", "¥2,900"],
              ["บัตร 1 วัน 65 ปีขึ้นไป / 13–18 ปี", "¥8,500", "¥7,500"],
              ["บัตร 1 วัน เด็ก 4–12 ปี", "¥6,500", "¥5,500"],
              ["บัตร 25 ชั่วโมง ผู้ใหญ่", "—", "¥28,500"],
            ],
            note: (
              <>
                ราคาอย่างเป็นทางการ ตรวจสอบข้อมูลเมื่อ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลอย่างเป็นทางการ</a>{" "}
                Klook ขายแพ็กเกจรถบัสพร้อมบัตรลิฟต์สกีในราคาที่ระบุบน Klook
              </>
            ),
          },
        },
        {
          label: "เวลาเปิดและการเดินทาง",
          title: "แต่ละช่วงฤดูกาลและสกีกลางคืนเปิดเมื่อไร?",
          stay22: "sapporoStation",
          body: (
            <p className={styles.bodyText}>
              ช่วงต้นฤดูกาลเริ่มตั้งแต่วันเปิดลานสกีถึง 18 ธันวาคม 2026 ฤดูกาลปกติตั้งแต่ 19 ธันวาคม 2026 ถึง 7 มีนาคม 2027 และช่วงฤดูใบไม้ผลิตั้งแต่ 8 ถึง 28 มีนาคม 2027 บัตรสกีกลางคืนใช้ได้เวลา 16:00–20:00 และบัตร 1 วันใช้ได้จนถึงเวลาปิดสกีกลางคืน{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "จองแพ็กเกจเทเนะบน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "ทริปเดียวกัน: เล่นสกีวันอื่นจากซัปโปโร",
        intro: "เทเนะเป็นลานสกีขนาดใหญ่ที่อยู่ใกล้ตัวเมืองซัปโปโรที่สุด ส่วนลานสกีอื่นเหมาะสำหรับวันที่สอง",
        tours: [
          withKlookLocale(kiroroLiftPassShuttleFromSapporo, LOCALE, {
            title: "บัตรลิฟต์สกีคิโรโระ 6 ชั่วโมง และรถรับส่งไป-กลับจากซัปโปโร",
            desc: "ทริปหิมะพาวเดอร์ที่คิโรโระจากซัปโปโร: รถบัสไปลานสกีไป-กลับและบัตรลิฟต์สกี 6 ชั่วโมงรวมอยู่ในแพ็กเกจเดียว",
          }),
          withKlookLocale(sapporoKokusaiLiftTicket, LOCALE, {
            title: "บัตรลิฟต์สกีซัปโปโรโคคุไซ",
            desc: "บัตรลิฟต์สกีของซัปโปโรโคคุไซ ลานสกีเหนือโจซังเค ทางใต้ของเมืองซัปโปโร",
          }),
          withKlookLocale(teineNightSkiingTour, LOCALE, {
            title: "ทัวร์สกีกลางคืนที่ซัปโปโร เทเนะ จากซัปโปโร",
            desc: "เดินทางจากซัปโปโรไปเล่นสกีช่วงค่ำที่เทเนะ รวมรถรับส่ง อุปกรณ์สกีให้เช่า และบัตรลิฟต์สกี สำหรับคนที่เที่ยวในเมืองก่อนในช่วงกลางวัน",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          ลานสกีอื่นที่ไปได้จากตัวเมือง ดู <Link href="/th/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>ทัวร์สกีซัปโปโรแบบไปเช้าเย็นกลับ</Link>{" "}
          สำหรับวันอื่น ๆ ของทริป ดู <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)</Link>{" "}
          <Link href="/th/guides/attractions/sapporo-snow-festival-tours" style={linkStyle}>เทศกาลหิมะซัปโปโร</Link> และ{" "}
          <Link href="/th/guides/attractions/hokkaido-winter-tours" style={linkStyle}>ทัวร์ฮอกไกโดฤดูหนาว</Link> ก่อนออกเดินทาง ดู{" "}
          <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันการเดินทางสำหรับการเล่นสกีในญี่ปุ่น</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกีซัปโปโร เทเนะราคาเท่าไร?",
          a: `ตั้งแต่ 19 ธันวาคม 2026 ถึง 7 มีนาคม 2027 บัตร 1 วันผู้ใหญ่ราคา ¥9,800 ที่เคาน์เตอร์ หรือ ¥8,800 ออนไลน์ ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "เทเนะมีสกีกลางคืนไหม?",
          a: "มี บัตรสกีกลางคืนใช้ได้เวลา 16:00–20:00 ผู้ใหญ่ราคา ¥3,900 ที่เคาน์เตอร์ หรือ ¥2,900 ออนไลน์",
        },
        {
          q: "บัตรที่ซื้อออนไลน์ใช้อย่างไร?",
          a: "คุณจะได้รับ QR code แล้วนำไปแลกเป็นบัตร IC ที่เครื่องใน Highland Ski Center (ชั้น 4) หรือ Olympia Ski Center (ชั้น 3)",
        },
        {
          q: "เด็กเล่นสกีฟรีไหม?",
          a: "เด็กอายุ 3 ปีหรือต่ำกว่าขึ้นลิฟต์สกีได้ฟรี เด็กอายุ 4–12 ปีจ่ายวันละ ¥6,500 ที่เคาน์เตอร์ หรือ ¥5,500 ออนไลน์ ในช่วงฤดูกาลปกติ",
        },
        {
          q: "เทเนะอยู่ในซัปโปโรไหม?",
          a: "ใช่ ซัปโปโร เทเนะอยู่ในเขตเทเนะ ภายในเมืองซัปโปโร",
        },
      ]}
      related={[
        { href: "/th/guides/attractions/sapporo-ski-day-trip", title: "ทัวร์สกีซัปโปโรแบบไปเช้าเย็นกลับ" },
        { href: "/guides/attractions/sapporo-kokusai-lift-ticket", title: "ราคาบัตรลิฟต์สกีซัปโปโรโคคุไซ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "ราคาบัตรลิฟต์สกีคิโรโระ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "จากใจกลางซัปโปโรไปเทเนะ",
        desc: "รถบัสไป-กลับพร้อมบัตรลิฟต์สกี",
        label: "ดูแพ็กเกจเทเนะ →",
      }}
    />
  );
}
