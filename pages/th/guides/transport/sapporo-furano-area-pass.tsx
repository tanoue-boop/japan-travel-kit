import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { sapporoFuranoAreaPass, furanoBieiBluePondDayTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving } from "../../../../lib/klook-links";
import { JRH_CHECKED_ISO, JRH_PASS_URL } from "../../../../lib/jrhokkaido-pass-facts";

// Thai edition of /guides/transport/sapporo-furano-area-pass, as of 2026-12-13 (task jtk-20261213-TR01).
// Same answer, stats, verdict, five sections with five tables, CTAs, same-day cards, links, five FAQ,
// related cards and banner as the English page, in the same order. Every price, fare, date and source is
// the English page's (JR Hokkaido rail-pass page 27 Nov 2026, winter re-read and regular-fare page
// 2 Dec 2026); nothing added and no first-hand claims.
// Title term: the Latin "Sapporo-Furano Area Pass" with ราคา, as Thai searches write it; the H1 carries
// "พาสรถไฟ JR ซัปโปโร-ฟูราโนะ". JR Hokkaido has no Thai pass page.
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/sapporo-furano-area-pass";
const CHECKED = dateLabel(JRH_CHECKED_ISO, LOCALE);
const WINTER_CHECKED = dateLabel("2026-12-02", LOCALE);
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";

const PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ThSapporoFuranoAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Sapporo-Furano Area Pass"
      title="Sapporo-Furano Area Pass ราคา ¥11,000 4 วัน คุ้มไหม 2026"
      description="Sapporo-Furano Area Pass ราคา ¥11,000 (พาสรถไฟ JR ซัปโปโร-ฟูราโนะ) 4 วัน เมื่อซื้อล่วงหน้า (¥12,000 ที่สถานี) ขายตลอดปี ไปกลับซัปโปโร–ฟูราโนะผ่านอาซาฮิกาวะ ¥13,520"
      h1={<>Sapporo-Furano Area Pass ราคา 2026 (พาสรถไฟ JR ซัปโปโร-ฟูราโนะ): <br />4 วัน ¥11,000 หน้าหนาวคุ้มไหม?</>}
      subtitle="พาส 4 วันสำหรับรถไฟ JR Hokkaido ระหว่างสนามบินนิวชิโตเสะ ซัปโปโร โอตารุ อาซาฮิกาวะ บิเอ และฟูราโนะ พร้อมตัวอย่างค่าโดยสารของ JR Hokkaido เองว่าเริ่มคุ้มเมื่อไร"
      badges={[`ตรวจสอบ ${CHECKED}`, "¥11,000 สำหรับ 4 วัน", "ผู้ถือหนังสือเดินทางต่างชาติ"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Sapporo-Furano Area Pass ราคา <strong>¥11,000 สำหรับผู้ใหญ่ และ ¥5,500 สำหรับเด็ก (6–11 ปี)</strong> เมื่อซื้อก่อนเดินทาง หรือ ¥12,000 และ ¥6,000 เมื่อซื้อที่สถานีของ JR Hokkaido ใช้ได้ <strong>4 วันติดต่อกัน</strong> ใช้กับที่นั่งแบบระบุที่นั่งและแบบไม่ระบุที่นั่งในตู้โดยสารชั้นปกติของรถด่วนพิเศษ รถเร็ว และรถธรรมดาของ JR Hokkaido ระหว่างสนามบินนิวชิโตเสะ ซัปโปโร โอตารุ อาซาฮิกาวะ บิเอ และฟูราโนะได้ ใช้กับโทมามุไม่ได้ และใช้กับรถบัส JR Hokkaido รถไฟใต้ดินซัปโปโร และรถรางไม่ได้
          </p>
          <p className={styles.bodyText}>
            ตัวอย่างของ JR Hokkaido เอง: ไปกลับซัปโปโร–ฟูราโนะผ่านอาซาฮิกาวะ ค่าโดยสารปกติ ¥13,520 แค่ทริปนี้ทริปเดียว พาส ¥11,000 ก็ถูกกว่าแล้ว พาสนี้<strong>ขายและใช้ได้ตลอดปี</strong> จึงใช้ได้ตั้งแต่ธันวาคมถึงมีนาคมด้วย ถ้ารวมรถไฟสนามบินไป-กลับ (เที่ยวละ ¥1,230) ตลอด 4 วันจะประหยัดได้ <strong>¥4,980</strong> ผู้ถือหนังสือเดินทางที่ไม่ใช่ญี่ปุ่นใช้ได้ทุกคน จองใบแลกพาสผ่าน Klook หรือ JR-EAST Train Reservation แล้วแสดงหนังสือเดินทางเพื่อรับพาส ข้อมูลจากหน้าพาสของ JR Hokkaido ตรวจสอบเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "ดู Sapporo-Furano Area Pass ใน Klook →" }}
      stats={[
        { label: "ผู้ใหญ่ ซื้อล่วงหน้า / ซื้อที่สถานี", value: "¥11,000 / ¥12,000" },
        { label: "เด็ก (6–11 ปี)", value: "¥5,500 / ¥6,000" },
        { label: "ระยะเวลา", value: "4 วันติดต่อกัน" },
        { label: "เริ่มคุ้มเมื่อ", value: "ไปกลับซัปโปโร–ฟูราโนะ 1 ครั้ง (¥13,520)" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> คุ้มทันทีที่ 4 วันนั้นมีทริปไปกลับฟูราโนะหรือบิเอ เพราะทริปนี้ทริปเดียวก็แพงกว่าพาสแล้ว ถ้าจะไปฮาโกดาเตะหรือฮอกไกโดฝั่งตะวันออกด้วย ให้ดู Hokkaido Rail Pass แทน ส่วนถ้าไปโนโบริเบ็ตสึและโอตารุ พาสที่ตรงกับแผนคือ Sapporo-Noboribetsu Area Pass
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "Sapporo-Furano Area Pass ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ซื้อก่อนเดินทางถูกกว่า ¥1,000 ต่อผู้ใหญ่ 1 คน ราคาซื้อล่วงหน้าใช้กับใบแลกพาสจากบริษัทท่องเที่ยวนอกญี่ปุ่น (เช่น Klook) หรือการจองผ่าน JR-EAST Train Reservation
            </p>
          ),
          table: {
            head: ["ช่องทางซื้อ", "ผู้ใหญ่", "เด็ก (6–11 ปี)", "จำนวนวัน"],
            rows: [
              ["ก่อนเดินทาง (บริษัทท่องเที่ยวหรือ JR-EAST Train Reservation)", "¥11,000", "¥5,500", "4 วันติดต่อกัน"],
              ["สถานีที่ JR Hokkaido กำหนด", "¥12,000", "¥6,000", "4 วันติดต่อกัน"],
            ],
            note: (
              <>
                หน้าพาสของ JR Hokkaido ตรวจสอบเมื่อ {CHECKED} {ext(JRH_PASS_URL, "แหล่งข้อมูลทางการ")} Klook ขายพาสในราคาที่ Klook กำหนดเอง เลือกวันเดินทางในหน้าจองเพื่อดูราคา
              </>
            ),
          },
        },
        {
          label: "คุ้มไหม",
          title: "Sapporo-Furano Area Pass คุ้มไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR Hokkaido ให้ตัวอย่างเปรียบเทียบไว้หนึ่งแบบ และใช้ตัดสินใจได้เลย: ไปกลับฟูราโนะผ่านอาซาฮิกาวะแพงกว่าพาส ¥2,520 การเดินทางอื่นทั้งหมดใน 4 วัน เช่น รถไฟสนามบิน โอตารุ หรือไปบิเออีกวัน จึงไม่ต้องจ่ายเพิ่ม
            </p>
          ),
          table: {
            head: ["เส้นทาง", "ค่าโดยสารปกติ", "ใช้พาส"],
            rows: [["ซัปโปโร ⇔ ฟูราโนะ ไป-กลับ ผ่านอาซาฮิกาวะ", "¥13,520", "¥11,000 (ซื้อล่วงหน้า) รวมการเดินทางอื่นทั้งหมดใน 4 วัน"]],
            note: <>ตัวอย่างของ JR Hokkaido เองในหน้าพาส ตรวจสอบเมื่อ {CHECKED}</>,
          },
        },
        {
          label: "หน้าหนาว",
          title: "ค่ารถไฟซัปโปโรไปฟูราโนะหน้าหนาวเท่าไร และใช้พาสได้ไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ไปกลับซัปโปโร–ฟูราโนะผ่านอาซาฮิกาวะ ค่าโดยสารปกติ ¥13,520 และหน้าหนาวก็ใช้พาสได้ เพราะ JR Hokkaido ขายพาสนี้ตลอดปี ส่วนรถไฟตรง Furano Lavender Express ในตารางค่าโดยสารของ JR Hokkaido วิ่งเฉพาะหน้าร้อน ช่วงธันวาคมถึงมีนาคมจึงต้องไปทางอาซาฮิกาวะ
            </p>
          ),
          table: {
            head: ["การเดินทางใน 4 วัน (ผู้ใหญ่)", "ค่าโดยสารปกติ", "ใช้พาส (ซื้อล่วงหน้า)"],
            rows: [
              ["คำตอบ: สนามบินไป-กลับ + ซัปโปโร–ฟูราโนะไป-กลับ", "¥15,980", "¥11,000 ประหยัด ¥4,980"],
              ["ซัปโปโร ⇔ ฟูราโนะ ไป-กลับ ผ่านอาซาฮิกาวะ", "¥13,520", "¥11,000 ประหยัด ¥2,520"],
              ["สนามบินนิวชิโตเสะ ⇔ ซัปโปโร รถเร็ว Rapid Airport", "เที่ยวละ ¥1,230", "รวมในพาส"],
              ["ช่วงที่ขายพาส", "—", "ตลอดปี 4 วันติดต่อกัน"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ 2026-12-02{" "}
                {ext(JRH_PASS_URL, "พาสรถไฟของ JR Hokkaido")} และ {ext(JRH_FARE_URL, "ค่าโดยสารปกติของ JR Hokkaido")}
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "จอง Sapporo-Furano Area Pass ใน Klook →" }],
        },
        {
          label: "ใช้กับอะไรได้",
          title: "Sapporo-Furano Area Pass ใช้กับอะไรได้บ้าง?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR Hokkaido ระบุว่าพาสนี้ใช้เดินทางระหว่างสนามบินนิวชิโตเสะ ซัปโปโร โอตารุ ฟูราโนะ บิเอ และอาซาฮิกาวะ โทมามุอยู่นอกพื้นที่
            </p>
          ),
          table: {
            head: ["เงื่อนไข", "ที่ JR Hokkaido ระบุ"],
            rows: [
              ["ใครใช้ได้", "ผู้ถือหนังสือเดินทางที่ไม่ใช่ญี่ปุ่นทุกคน ต้องแสดงหนังสือเดินทางตัวจริงตอนซื้อหรือแลกพาส ใช้บัตรผู้พำนัก (residence card) หรือสำเนาแทนไม่ได้"],
              ["จำนวนวัน", "4 วันติดต่อกันนับจากวันเริ่มที่เลือก"],
              ["ที่นั่ง", "ที่นั่งแบบระบุที่นั่งและแบบไม่ระบุที่นั่งในตู้โดยสารชั้นปกติของรถด่วนพิเศษ รถเร็ว และรถธรรมดาในพื้นที่ รถด่วนพิเศษของ JR Hokkaido ทุกขบวนเป็นแบบระบุที่นั่งทั้งขบวน จึงต้องรับตั๋วที่นั่งก่อนขึ้นรถ ระบุที่นั่งบนรถไฟไม่ได้"],
              ["นอกพื้นที่", "จ่ายค่าโดยสารและค่าธรรมเนียมปกติสำหรับช่วงที่เกิน"],
              ["ใช้ไม่ได้", "รถบัส JR Hokkaido รถรางซัปโปโร และรถไฟใต้ดินซัปโปโร"],
            ],
            note: <>หน้าพาสของ JR Hokkaido ตรวจสอบเมื่อ {CHECKED}</>,
          },
        },
        {
          label: "วิธีซื้อ",
          title: "ซื้อ Sapporo-Furano Area Pass อย่างไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ซื้อได้ 3 ช่องทาง สองช่องทางแรกได้ราคาที่ถูกกว่า
            </p>
          ),
          table: {
            head: ["ช่องทางซื้อ", "ราคา", "ขั้นตอนต่อไป"],
            rows: [
              ["JR-EAST Train Reservation (ออนไลน์)", "ราคาซื้อล่วงหน้า", "รับพาสที่เคาน์เตอร์ที่กำหนดโดยแสดงหนังสือเดินทาง หรือที่เครื่องขายตั๋วที่อ่านหนังสือเดินทางได้ที่สถานีสนามบินนิวชิโตเสะหรือสถานีซัปโปโร"],
              ["บริษัทท่องเที่ยวนอกญี่ปุ่น (เช่น Klook)", "ราคาซื้อล่วงหน้า", "ตั๋วอิเล็กทรอนิกส์หรือใบแลกพาสแบบกระดาษ นำไปแลกที่เคาน์เตอร์ที่กำหนดโดยแสดงหนังสือเดินทาง"],
              ["สถานีที่ JR Hokkaido กำหนด", "ราคาที่สถานี (ผู้ใหญ่แพงกว่า ¥1,000)", "ซื้อได้ทันทีโดยแสดงหนังสือเดินทาง"],
            ],
            note: <>หน้าพาสของ JR Hokkaido ตรวจสอบเมื่อ {CHECKED}</>,
          },
          ctas: [{ href: PASS_URL, label: "จองใบแลกพาสใน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "ทัวร์ที่ไปจุดเดียวกับเส้นทางพาส",
        intro: "ทัวร์มีไกด์จากซัปโปโรไปจุดที่อยู่บนเส้นทางพาส ได้แก่ ฟูราโนะและบิเอ อาซาฮิกาวะ และโอตารุ",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "ทัวร์ 1 วันจากซัปโปโร: ฟูราโนะ บิเอ บ่อน้ำสีฟ้า และชิกิไซโนะโอกะ",
            desc: "ทัวร์ 1 วันในพื้นที่ตอนในของฮอกไกโด พาเที่ยวบ่อน้ำสีฟ้าชิโรกาเนะและเนินดอกไม้ชิกิไซโนะโอกะ มีนั่งรถแทรกเตอร์และเวิร์กช็อปทำหมอนลาเวนเดอร์รวมอยู่ในการจอง",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "ทัวร์ 1 วันสวนสัตว์อาซาฮิยามะหน้าหนาวจากซัปโปโร",
            desc: "ทัวร์หน้าหนาวจากซัปโปโรไปสวนสัตว์ที่อาซาฮิกาวะและเนินเขาบิเอ เลือกเพิ่มการขี่สโนว์โมบิลที่ชิกิไซโนะโอกะได้ในการจอง",
          }),
          withKlookLocale(otaruCanalCruiseSealCarving, LOCALE, {
            title: "ล่องเรือคลองโอตารุ + เวิร์กช็อปแกะสลักตราประทับ",
            desc: "ล่องเรือคลอง 40 นาทีพร้อมเวิร์กช็อปแกะตราประทับฮังโกะ เป็นกิจกรรมในร่มของช่วงบ่ายที่โอตารุ",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>คู่มือทัวร์ฟูราโนะและบิเอ (ภาษาอังกฤษ)</Link>{" "}
          เปรียบเทียบการนั่งรถไฟด้วยพาสนี้กับทัวร์รถบัส 1 วัน ส่วน{" "}
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>ซัปโปโรไปฟูราโนะ (ภาษาอังกฤษ)</Link>{" "}
          เปรียบเทียบรถไฟกับรถบัสทางด่วน ¥2,700 ซึ่งใช้พาสไม่ได้{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)</Link>{" "}
          และ{" "}
          <Link href="/th/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>แผนเที่ยวฮอกไกโด 7 วัน</Link>{" "}
          บอกว่าวันใช้พาส 4 วันควรอยู่ช่วงไหน{" "}
          <Link href="/th/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>ไปเช้าเย็นกลับโอตารุ</Link>{" "}
          ก็ใช้พาสได้ รวมถึงรถไฟสนามบินใน{" "}
          <Link href="/th/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>สนามบินนิวชิโตเสะไปซัปโปโร</Link>{" "}
          (37 นาที ¥1,230) ถ้าจะไปไกลกว่าอาซาฮิกาวะ อ่าน{" "}
          <Link href="/th/guides/transport/hokkaido-rail-pass" style={linkStyle}>คู่มือ Hokkaido Rail Pass</Link>{" "}
          ที่ฟูราโนะ{" "}
          <Link href="/guides/attractions/furano-lift-ticket" hrefLang="en" style={linkStyle}>Furano Ski Resort (ภาษาอังกฤษ)</Link>{" "}
          ขายบัตรลิฟต์สกี 1 วันสำหรับผู้ใหญ่ ¥9,000 ตั้งแต่ 5 ธันวาคม 2026 ถึง 22 มีนาคม 2027
        </p>
      }
      faq={[
        {
          q: "Sapporo-Furano Area Pass ราคาเท่าไร?",
          a: `ผู้ใหญ่ ¥11,000 และเด็กอายุ 6 ถึง 11 ปี ¥5,500 เมื่อซื้อก่อนเดินทาง ถ้าซื้อที่สถานี JR Hokkaido ราคา ¥12,000 และ ¥6,000 ใช้ได้ 4 วันติดต่อกัน ข้อมูลจาก JR Hokkaido ตรวจสอบเมื่อ ${CHECKED}`,
        },
        {
          q: "Sapporo-Furano Area Pass คุ้มไหม?",
          a: "คุ้มถ้า 4 วันนั้นมีทริปไปกลับซัปโปโร–ฟูราโนะ JR Hokkaido ระบุว่าไปกลับผ่านอาซาฮิกาวะค่าโดยสารปกติ ¥13,520 ซึ่งแพงกว่าพาส ¥11,000",
        },
        {
          q: "ใช้ Sapporo-Furano Area Pass ในหน้าหนาวได้ไหม?",
          a: `ได้ JR Hokkaido ขายพาสนี้ตลอดปี หน้าหนาวเส้นทางซัปโปโร–ฟูราโนะต้องไปทางอาซาฮิกาวะ (ไป-กลับ ¥13,520) พาส ¥11,000 จึงยังคุ้มจากทริปนี้ทริปเดียว ข้อมูลจาก JR Hokkaido ตรวจสอบเมื่อ ${WINTER_CHECKED}`,
        },
        {
          q: "Sapporo-Furano Area Pass ใช้ขึ้นรถไฟที่สนามบินนิวชิโตเสะได้ไหม?",
          a: "ได้ JR Hokkaido ระบุสนามบินนิวชิโตเสะเป็นหนึ่งในจุดที่พาสใช้เดินทางได้ ร่วมกับซัปโปโร โอตารุ ฟูราโนะ บิเอ และอาซาฮิกาวะ แต่ใช้กับรถบัส JR Hokkaido รถรางซัปโปโร และรถไฟใต้ดินซัปโปโรไม่ได้",
        },
        {
          q: "Sapporo-Furano Area Pass จองที่นั่งได้ไหม?",
          a: "ได้ รวมที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติ รถด่วนพิเศษของ JR Hokkaido ทุกขบวนเป็นแบบระบุที่นั่งทั้งขบวน จึงต้องรับตั๋วที่นั่งก่อนขึ้นรถ",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-noboribetsu-area-pass", title: "JR Sapporo-Noboribetsu Area Pass 2026: ราคาและคุ้มไหม (ภาษาอังกฤษ)" },
        { href: "/th/guides/transport/hokkaido-rail-pass", title: "JR Hokkaido Rail Pass 2026: ราคา 5 วัน ¥22,000 คุ้มไหม" },
        { href: "/guides/attractions/furano-biei-tour", title: "ทัวร์ฟูราโนะและบิเอ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "ไปฟูราโนะและบิเอด้วยรถไฟ",
        desc: "ซื้อล่วงหน้าได้ราคาถูกกว่า แล้วแสดงหนังสือเดินทางเพื่อรับพาสที่สนามบินหรือสถานีซัปโปโร",
        label: "ดู Sapporo-Furano Area Pass →",
      }}
    />
  );
}
