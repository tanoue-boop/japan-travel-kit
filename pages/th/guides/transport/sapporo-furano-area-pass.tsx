import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { klookEsim, sapporoFuranoAreaPass, furanoBieiBluePondDayTour, furanoBieiIlluminationTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving } from "../../../../lib/klook-links";
import { furanoHotelsUrl } from "../../../../lib/klook-links-hokkaido-winter-2";
import { JRH_PASS_URL } from "../../../../lib/jrhokkaido-pass-facts";

// Thai edition of /guides/transport/sapporo-furano-area-pass, as of 2026-12-13 (task jtk-20261213-TR01).
// Same answer, stats, verdict, five sections with five tables, CTAs, same-day cards, links, five FAQ,
// related cards and banner as the English page, in the same order. Every price, fare, date and source is
// the English page's; nothing added and no first-hand claims.
// Title term: the Latin "Sapporo-Furano Area Pass" with ราคา, as Thai searches write it; the H1 carries
// "พาสรถไฟ JR ซัปโปโร-ฟุราโนะ". JR Hokkaido has no Thai pass page.
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
// 15 Dec 2026 (task jtk-20261215-R01): body re-synced with the English page (sections, tables, notes, afterTable CTAs, FAQ, links, related); title, description, h1 and crumb unchanged.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/sapporo-furano-area-pass";
const CHECKED = dateLabel("2026-12-15", LOCALE);
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_MODEL_URL = "https://www.jrhokkaido.co.jp/global/english/travel/model/furano.html";
const JRH_COUNTERS_PDF = "https://www.jrhokkaido.co.jp/global/pdf/e-railpass-station.pdf";
const BUS_ASAHIKAWA_URL = "https://www.chuo-bus.co.jp/highway/?t=170&ope=list&o=1";
const BUS_FURANO_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";

const PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const FURANO_BIEI_TOUR_URL = klookFor(furanoBieiIlluminationTour.url, LOCALE);
const FURANO_HOTELS_URL = klookFor(furanoHotelsUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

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
      description="Sapporo-Furano Area Pass ราคา ¥11,000 (พาสรถไฟ JR ซัปโปโร-ฟุราโนะ) 4 วัน เมื่อซื้อล่วงหน้า (¥12,000 ที่สถานี) ขายตลอดปี ไปกลับซัปโปโร–ฟุราโนะผ่านอาซาฮิกาวะ ¥13,520"
      h1={<>Sapporo-Furano Area Pass ราคา 2026 (พาสรถไฟ JR ซัปโปโร-ฟุราโนะ): <br />4 วัน ¥11,000 หน้าหนาวคุ้มไหม?</>}
      subtitle="พาส 4 วันสำหรับรถไฟ JR Hokkaido ระหว่างสนามบินนิวชิโตเสะ ซัปโปโร โอตารุ อาซาฮิกาวะ บิเอะ และฟุราโนะ ทั้งราคา วิธีคำนวณความคุ้มค่า จุดแลกรับพาส และสิ่งที่ใช้พาสไม่ได้"
      badges={[`ตรวจสอบ ${CHECKED}`, "¥11,000 สำหรับ 4 วัน", "ผู้ถือหนังสือเดินทางต่างชาติ"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Sapporo-Furano Area Pass ราคา <strong>¥11,000 สำหรับผู้ใหญ่เมื่อซื้อก่อนเดินทาง</strong> (ใบแลกพาสจากบริษัทท่องเที่ยวนอกญี่ปุ่น หรือ JR-EAST Train Reservation) และ <strong>¥12,000 เมื่อซื้อที่สถานีของ JR Hokkaido</strong> เด็กอายุ 6–11 ปีราคา ¥5,500 และ ¥6,000 ใช้ได้ <strong>4 วันติดต่อกัน</strong> และขายตลอดปี ราคาเหล่านี้เป็นราคาที่ JR Hokkaido ประกาศเอง ตรวจสอบเมื่อ {CHECKED} ราคาที่ต่ำกว่านี้ เช่น ¥10,000 ที่เห็นในเว็บอื่น จึงไม่ใช่ราคาปัจจุบัน
          </p>
          <p className={styles.bodyText}>
            ค่าโดยสารปกติสำหรับการเดินทางไป-กลับซัปโปโร–ฟุราโนะผ่านอาซาฮิกาวะ 1 ครั้งคือ ¥13,520 แค่ใช้พาสเที่ยวฟุราโนะและบิเอะวันเดียวก็คุ้มแล้ว และถ้านั่งรถไฟสนามบินไป-กลับด้วย (เที่ยวละ ¥1,230) จะประหยัดได้ <strong>¥4,980</strong> แลกหรือซื้อพาสได้เฉพาะที่สถานีสนามบินนิวชิโตเสะ สถานีซัปโปโร หรือสถานีอาซาฮิกาวะ โดยแสดงหนังสือเดินทาง พาสนี้ใช้ได้กับรถไฟ JR เท่านั้น ใช้กับรถบัส JR Hokkaido รถไฟใต้ดินซัปโปโร และรถรางไม่ได้
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "ดู Sapporo-Furano Area Pass ใน Klook →" }}
      stats={[
        { label: "ผู้ใหญ่ ซื้อล่วงหน้า / ซื้อที่สถานี", value: "¥11,000 / ¥12,000" },
        { label: "เด็ก (6–11 ปี)", value: "¥5,500 / ¥6,000" },
        { label: "ระยะเวลา", value: "4 วันติดต่อกัน" },
        { label: "เริ่มคุ้มเมื่อ", value: "ไปกลับซัปโปโร–ฟุราโนะ 1 ครั้ง (¥13,520)" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> หากใน 4 วันนั้นมีทริปไป-กลับฟุราโนะหรือบิเอะ พาสก็คุ้มทันที เพราะค่าโดยสารปกติของทริปนี้เพียงทริปเดียวก็แพงกว่าพาสแล้ว ถ้าจะไปฮาโกดาเตะหรือฮอกไกโดฝั่งตะวันออกด้วย ให้ดู Hokkaido Rail Pass แทน ส่วนถ้าไปโนโบริเบ็ตสึและโอตารุ พาสที่เหมาะกับแผนนี้คือ Sapporo-Noboribetsu Area Pass
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "Sapporo-Furano Area Pass ปี 2026 ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>ผู้ใหญ่ ¥11,000 เมื่อซื้อก่อนเดินทาง และ ¥12,000 เมื่อซื้อที่สถานี</strong> ราคาที่ถูกกว่าเป็นราคาของใบแลกพาสที่ซื้อจากบริษัทท่องเที่ยวนอกญี่ปุ่น (Klook เป็นหนึ่งในนั้น) หรือการจองผ่าน JR-EAST Train Reservation ราคาไม่เปลี่ยนในหน้าหนาว เพราะ JR Hokkaido ขายพาสนี้ตลอดปี
            </p>
          ),
          table: {
            head: ["ช่องทางซื้อ", "ผู้ใหญ่", "เด็ก (6–11 ปี)", "จำนวนวัน"],
            rows: [
              ["คำตอบ: ซื้อก่อนเดินทางเพื่อจ่าย ¥11,000", "¥11,000", "¥5,500", "4 วันติดต่อกัน"],
              ["ก่อนเดินทาง (บริษัทท่องเที่ยวนอกญี่ปุ่นหรือ JR-EAST Train Reservation)", "¥11,000", "¥5,500", "4 วันติดต่อกัน"],
              ["ที่สถานีสนามบินนิวชิโตเสะ สถานีซัปโปโร หรือสถานีอาซาฮิกาวะ", "¥12,000", "¥6,000", "4 วันติดต่อกัน"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: 2026-12-15 {ext(JRH_PASS_URL, "JR Hokkaido, พาสรถไฟ")} JR Hokkaido ระบุว่าราคาใบแลกพาสที่ซื้อจากต่างประเทศอาจเปลี่ยนตามอัตราแลกเปลี่ยน Klook กำหนดราคาขายพาสเอง เลือกวันเดินทางในหน้าจองเพื่อดูราคา
              </>
            ),
          },
        },
        {
          label: "คุ้มไหม",
          title: "Sapporo-Furano Area Pass คุ้มไหมสำหรับเที่ยวฟุราโนะและบิเอะ 1 วัน?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>คุ้ม เพราะเที่ยวฟุราโนะและบิเอะด้วยรถไฟ JR วันเดียวก็แพงกว่าพาสแล้ว</strong> หน้าหนาวรถไฟไปทางซัปโปโร → อาซาฮิกาวะ → บิเอะ → ฟุราโนะ ด้วยสาย Furano Line และ JR Hokkaido ระบุค่าโดยสารไปกลับเส้นทางนี้ไว้ที่ ¥13,520 ถ้าไปแค่อาซาฮิกาวะ (สวนสัตว์อาซาฮิยามะ) ไปกลับ ¥10,880 ถูกกว่าพาส ¥120 จึงต้องนั่งรถไฟสนามบินเพิ่มอีก 1 เที่ยวถึงจะคุ้ม ดูการเปรียบเทียบเส้นทางอื่นและรถบัสได้ใน <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>ซัปโปโรไปฟุราโนะด้วยรถไฟและรถบัส (ภาษาอังกฤษ)</Link>
            </p>
          ),
          table: {
            head: ["การเดินทางใน 4 วัน (ผู้ใหญ่)", "ค่าโดยสารปกติ", "ใช้พาส (¥11,000 ซื้อล่วงหน้า)"],
            rows: [
              ["คำตอบ: ไปกลับฟุราโนะและบิเอะ 1 ครั้งก็คุ้มค่าพาสแล้ว", "¥13,520", "ประหยัด ¥2,520"],
              ["ไปกลับฟุราโนะและบิเอะ + สนามบินนิวชิโตเสะ ⇔ ซัปโปโร ไป-กลับ", "¥15,980", "ประหยัด ¥4,980"],
              ["ซัปโปโร ⇔ อาซาฮิกาวะ ไป-กลับอย่างเดียว (Lilac / Kamui)", "¥10,880", "แพงกว่า ¥120"],
              ["ซัปโปโร ⇔ อาซาฮิกาวะ ไป-กลับ + สนามบินไป-กลับ", "¥13,340", "ประหยัด ¥2,340"],
              ["แผนเที่ยวหน้าร้อน 4 วันที่ JR Hokkaido แนะนำ: สนามบิน ฟุราโนะและบิเอะ อาซาฮิกาวะ โอตารุ", "¥29,270", "ประหยัด ¥18,270"],
              ["ค่าโดยสารที่ใช้คำนวณ: สนามบิน ⇔ ซัปโปโร ¥1,230; ซัปโปโร ⇔ โอตารุ ¥800; อาซาฮิกาวะ ⇔ บิเอะ ¥680; อาซาฮิกาวะ ⇔ ฟุราโนะ ¥1,380 (เที่ยวเดียว)", "—", "รวมในพาสทั้งหมด"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: 2026-12-15 {ext(JRH_FURANO_URL, "JR Hokkaido, ฟุราโนะและบิเอะ (ไปกลับผ่านอาซาฮิกาวะ ¥13,520)")};{" "}
                {ext(JRH_FARE_URL, "JR Hokkaido, ตารางค่าโดยสารเส้นทางหลัก")};{" "}
                {ext(JRH_MODEL_URL, "JR Hokkaido, เส้นทางแนะนำ 4 วัน (¥29,270)")} ค่าโดยสารรถไฟสนามบินที่ใช้คำนวณเป็นราคาที่นั่งแบบไม่ระบุที่นั่ง แผนหน้าร้อนใช้ Furano Lavender Express และที่นั่งแบบระบุที่นั่ง
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                  จอง Sapporo-Furano Area Pass ใน Klook →
                </KlookLink>
                <KlookLink href={FURANO_BIEI_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  หรือทัวร์ 1 วันฟุราโนะและบิเอะจากซัปโปโร →
                </KlookLink>
              </div>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                พักในเมืองริมเส้นทางรถไฟช่วยให้ไม่ต้องออกเดินทางแต่เช้า: พักฟุราโนะถ้าจะไปลานสกีและ Ningle Terrace พักอาซาฮิกาวะถ้าจะไปสวนสัตว์และนั่งสาย Furano Line ไปบิเอะ
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
                <KlookLink href={FURANO_HOTELS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  โรงแรมในฟุราโนะบน Klook →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  eSIM ญี่ปุ่นสำหรับดูเวลารถไฟและจองที่นั่ง →
                </KlookLink>
              </div>
              <Stay22Map address="Asahikawa Station, Asahikawa, Japan" label="สถานีอาซาฮิกาวะ" locale={LOCALE} />
            </>
          ),
        },
        {
          label: "จุดแลกพาส",
          title: "แลก Sapporo-Furano Area Pass ได้ที่ไหน?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>เฉพาะที่สถานีสนามบินนิวชิโตเสะ สถานีซัปโปโร หรือสถานีอาซาฮิกาวะ</strong> ต้องนำหนังสือเดินทางของผู้เดินทางทุกคนไปด้วย (ใช้สำเนาหรือบัตรผู้พำนักแทนไม่ได้) พร้อมใบแลกพาสหรือหมายเลขการจอง JR-EAST Train Reservation เครื่องขายตั๋วที่สแกนหนังสือเดินทางได้ที่สนามบินและสถานีซัปโปโรใช้งานได้นอกเวลาทำการของเคาน์เตอร์ด้วย แต่รับใบแลกพาสแบบกระดาษไม่ได้
            </p>
          ),
          table: {
            head: ["จุดบริการ", "เวลาทำการ", "ทำอะไรได้"],
            rows: [
              ["คำตอบ: เฉพาะสถานีสนามบินนิวชิโตเสะ สถานีซัปโปโร หรือสถานีอาซาฮิกาวะ", "—", "สถานีอื่นแลกหรือขายพาสนี้ไม่ได้"],
              ["สถานีสนามบินนิวชิโตเสะ, JR Information Desk", "8:30–19:00", "นำใบแลกพาสไปแลกเป็นพาส รับพาสที่จองผ่าน JR-EAST Train Reservation ซื้อพาส"],
              ["สถานีสนามบินนิวชิโตเสะ, เครื่องขายตั๋วที่สแกนหนังสือเดินทางได้ (1 เครื่อง ข้าง JR Information Desk)", "7:00–22:00", "ซื้อพาส รับพาสที่จองผ่าน JR-EAST Train Reservation และตั๋วอิเล็กทรอนิกส์ของ Nippon Travel Agency ที่ออกตั้งแต่ 20 ต.ค. 2026"],
              ["สถานีซัปโปโร, JR Information Desk", "8:30–19:00", "นำใบแลกพาสไปแลกเป็นพาส รับพาสที่จองผ่าน JR-EAST Train Reservation ซื้อพาส"],
              ["สถานีซัปโปโร, เครื่องขายตั๋วที่สแกนหนังสือเดินทางได้ (West Concourse 2 เครื่อง, East Concourse 1 เครื่อง)", "5:30–23:50 (รับพาส JR-EAST ได้ถึง 23:30)", "เหมือนเครื่องที่สนามบิน"],
              ["เคาน์เตอร์สถานีอาซาฮิกาวะ", "9:30–17:30", "นำใบแลกพาสไปแลกเป็นพาส ซื้อพาส"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: 2026-12-15 {ext(JRH_COUNTERS_PDF, "JR Hokkaido, จุดแลก/ซื้อพาสรถไฟ (PDF)")};{" "}
                {ext(JRH_PASS_URL, "JR Hokkaido, วิธีซื้อ")} ใบแลกพาสมีอายุ 3 เดือนนับจากวันที่ออก (ตั๋วอิเล็กทรอนิกส์ 90 วัน) และชื่อในใบแลกพาสต้องตรงกับชื่อในหนังสือเดินทางทุกตัวอักษร เครื่องขายตั๋วรับใบแลกพาสแบบกระดาษและตั๋วอิเล็กทรอนิกส์ JTRweb ไม่ได้
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "จองใบแลกพาสใน Klook →" }],
        },
        {
          label: "ใช้กับอะไรได้",
          title: "ใช้กับรถบัส รถไฟใต้ดิน และ Lavender Express ได้ไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>ใช้พาสกับ Furano Lavender Express ได้ในช่วงที่เปิดให้บริการ ส่วนรถบัส รถไฟใต้ดิน และรถรางใช้ไม่ได้</strong> พาสนี้ใช้กับรถไฟ JR เท่านั้น ในตารางค่าโดยสารของ JR Hokkaido รถไฟตรง Lavender Express วิ่งเฉพาะหน้าร้อน ช่วงธันวาคมถึงมีนาคมจึงใช้พาสกับ Lilac หรือ Kamui ไปอาซาฮิกาวะ แล้วต่อรถธรรมดาสาย Furano Line
            </p>
          ),
          table: {
            head: ["การเดินทาง", "ใช้พาสได้ไหม?"],
            rows: [
              ["คำตอบ: เฉพาะรถไฟ JR ในพื้นที่", "รถด่วนพิเศษ รถเร็ว และรถธรรมดา ที่นั่งแบบระบุที่นั่งและไม่ระบุที่นั่งในตู้โดยสารชั้นปกติ"],
              ["Furano Lavender Express ซัปโปโร ⇔ ฟุราโนะ สายตรง", "ได้ ในช่วงที่เปิดให้บริการ (เฉพาะหน้าร้อน)"],
              ["รถด่วนพิเศษ Lilac / Kamui ซัปโปโร ⇔ อาซาฮิกาวะ (เส้นทางหน้าหนาว)", "ได้ ทุกที่นั่งเป็นแบบระบุที่นั่ง จึงต้องรับตั๋วระบุที่นั่งก่อนขึ้นรถ"],
              ["รถธรรมดาสาย Furano Line อาซาฮิกาวะ ⇔ บิเอะ ⇔ ฟุราโนะ", "ได้"],
              ["Rapid Airport สนามบินนิวชิโตเสะ ⇔ ซัปโปโร ⇔ โอตารุ", "ได้"],
              ["รถบัส JR Hokkaido", "ไม่ได้ (มีแค่ Hokkaido Rail Pass ที่ใช้กับรถบัส JR Hokkaido บางสายได้)"],
              ["รถไฟใต้ดินและรถรางซัปโปโร", "ไม่ได้"],
              ["รถบัสท้องถิ่น เช่น สถานีอาซาฮิกาวะ ⇔ สวนสัตว์อาซาฮิยามะ", "ไม่ได้ ต้องจ่ายค่าโดยสาร"],
              ["Green Car", "ไม่ได้ ต้องจ่ายค่าธรรมเนียมรถด่วนพิเศษและค่าธรรมเนียม Green Car"],
              ["สถานีโทมามุและ ROYCE' Town", "อยู่นอกพื้นที่ ต้องจ่ายค่าโดยสารเพิ่มสำหรับช่วงนั้น"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: 2026-12-15 {ext(JRH_PASS_URL, "JR Hokkaido, พาสรถไฟ")};{" "}
                {ext(JRH_FARE_URL, "JR Hokkaido, ตารางค่าโดยสาร (Lavender Express “Summer only”)")};{" "}
                {ext(JRH_MODEL_URL, "JR Hokkaido, เส้นทางแนะนำ (ไม่รวมรถบัสท้องถิ่น)")}
              </>
            ),
          },
        },
        {
          label: "ทางเลือกอื่น",
          title: "รถบัสทางด่วนถูกกว่า Sapporo-Furano Area Pass ไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>ถ้าไปฟุราโนะวันเดียว รถบัสถูกกว่า ถ้าไปทั้งฟุราโนะและอาซาฮิกาวะ พาสถูกกว่า</strong> ค่าโดยสารรถบัส Chuo Bus ไป-กลับฟุราโนะ ¥5,100 แต่ถ้าบวกรถบัสไปอาซาฮิกาวะ (ไป-กลับ ¥4,700) และรถไฟสนามบินไป-กลับ (¥2,460) รวมเป็น ¥12,260 แพงกว่าพาส ¥11,000 ซึ่งยังใช้ไปบิเอะและโอตารุได้ด้วย พาสใช้กับรถบัสทั้งสองสายนี้ไม่ได้
            </p>
          ),
          table: {
            head: ["ตัวเลือก (ผู้ใหญ่)", "ราคา", "เวลาจากซัปโปโร", "หมายเหตุ"],
            rows: [
              ["คำตอบ: ใช้พาสถ้านั่ง JR ตั้งแต่ 2 วันขึ้นไป ใช้รถบัสถ้าไปฟุราโนะวันเดียว", "พาส ¥11,000 เทียบกับรถบัสไป-กลับ ¥5,100", "—", "พาสใช้กับรถไฟสนามบินได้ด้วย"],
              ["Sapporo-Furano Area Pass 4 วัน", "¥11,000 ซื้อล่วงหน้า / ¥12,000 ที่สถานี", "นั่งรถไฟ JR ผ่านอาซาฮิกาวะไปฟุราโนะ ใช้เวลาประมาณ 2 ชม. 45 นาที", "รถไฟ JR เท่านั้น"],
              ["Chuo Bus Kosoku Furano ซัปโปโร ⇔ ฟุราโนะ", "เที่ยวเดียว ¥2,700 / ไป-กลับ ¥5,100", "3 ชม. (ตารางเวลาหน้าหนาว วันละ 6 เที่ยว)", "จ่ายค่าโดยสารตอนลงจากรถหรือใช้บัตร IC ใช้พาสไม่ได้"],
              ["Chuo Bus Kosoku Asahikawa ซัปโปโร ⇔ อาซาฮิกาวะ", "เที่ยวเดียว ¥2,500 / ไป-กลับ ¥4,700", "หน้าหนาวประมาณ 2 ชม. 25 นาที (หน้าร้อน 2 ชม. 05 นาที)", "ใช้พาสไม่ได้"],
              ["ตั๋ว JR ราคาปกติผ่านอาซาฮิกาวะ ซัปโปโร ⇔ ฟุราโนะ", "เที่ยวเดียว ¥6,760 / ไป-กลับ ¥13,520", "ประมาณ 2 ชม. 45 นาที", "—"],
              ["Hokkaido Rail Pass 5 วัน", "¥22,000 ซื้อล่วงหน้า", "—", "ทุกสายของ JR Hokkaido และรถบัส JR Hokkaido บางสาย"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: 2026-12-15 {ext(BUS_FURANO_URL, "Chuo Bus, Kosoku Furano")};{" "}
                {ext(BUS_ASAHIKAWA_URL, "Chuo Bus, Kosoku Asahikawa")}; {ext(JRH_FURANO_URL, "JR Hokkaido, ฟุราโนะและบิเอะ")};{" "}
                {ext(JRH_PASS_URL, "JR Hokkaido, พาสรถไฟ")} หน้าค่าโดยสารและหน้าข้อมูลพาสฉบับภาษาอังกฤษของ JR Hokkaido ไม่มีตั๋วลดราคา S-Kippu สำหรับเส้นทางนี้
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "Sapporo-Furano Area Pass ใน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "ทัวร์ที่ไปจุดหมายเดียวกับเส้นทางของพาส",
        intro: "ทัวร์พร้อมไกด์จากซัปโปโรไปจุดที่อยู่บนเส้นทางพาส ได้แก่ ฟุราโนะและบิเอะ อาซาฮิกาวะ และโอตารุ",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "ทัวร์ 1 วันจากซัปโปโร: ฟุราโนะ บิเอะ บ่อน้ำสีฟ้า และชิกิไซโนะโอกะ",
            desc: "ทัวร์ 1 วันในพื้นที่ตอนในของฮอกไกโด พาเที่ยวบ่อน้ำสีฟ้าชิโรกาเนะและเนินดอกไม้ชิกิไซโนะโอกะ การจองรวมการนั่งรถแทรกเตอร์และเวิร์กช็อปทำหมอนลาเวนเดอร์",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "ทัวร์ 1 วันสวนสัตว์อาซาฮิยามะหน้าหนาวจากซัปโปโร",
            desc: "ทัวร์หน้าหนาวจากซัปโปโรไปสวนสัตว์ที่อาซาฮิกาวะและเนินเขาบิเอะ เลือกเพิ่มการขี่สโนว์โมบิลที่ชิกิไซโนะโอกะได้ในการจอง",
          }),
          withKlookLocale(otaruCanalCruiseSealCarving, LOCALE, {
            title: "ล่องเรือคลองโอตารุ + เวิร์กช็อปแกะสลักตราประทับ",
            desc: "ล่องเรือคลอง 40 นาทีพร้อมเวิร์กช็อปแกะตราประทับฮังโกะ เป็นกิจกรรมในร่มสำหรับช่วงบ่ายที่โอตารุ",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>คู่มือทัวร์ฟุราโนะและบิเอะ (ภาษาอังกฤษ)</Link>{" "}
          เปรียบเทียบการนั่งรถไฟด้วยพาสนี้กับทัวร์รถบัส 1 วัน ส่วน{" "}
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>ซัปโปโรไปฟุราโนะ (ภาษาอังกฤษ)</Link>{" "}
          เปรียบเทียบรถไฟกับรถบัสทางด่วน ¥2,700 ซึ่งใช้พาสไม่ได้{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)</Link>{" "}
          และ{" "}
          <Link href="/th/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>แผนเที่ยวฮอกไกโด 7 วัน</Link>{" "}
          แนะนำว่าควรใช้พาส 4 วันในช่วงไหนของทริป{" "}
          <Link href="/th/guides/attractions/asahiyama-zoo-day-trip-from-sapporo" style={linkStyle}>ไปเช้าเย็นกลับสวนสัตว์อาซาฮิยามะ</Link>{" "}
          และ{" "}
          <Link href="/th/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>ไปเช้าเย็นกลับโอตารุ</Link>{" "}
          ก็ใช้พาสได้ รวมถึงรถไฟสนามบินใน{" "}
          <Link href="/th/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>สนามบินนิวชิโตเสะไปซัปโปโร</Link>{" "}
          (37 นาที ¥1,230) ถ้าจะไปไกลกว่าอาซาฮิกาวะ อ่าน{" "}
          <Link href="/th/guides/transport/hokkaido-rail-pass" style={linkStyle}>คู่มือ Hokkaido Rail Pass</Link>{" "}
          ที่ฟุราโนะ{" "}
          <Link href="/th/guides/attractions/furano-lift-ticket" style={linkStyle}>Furano Ski Resort</Link>{" "}
          ขายบัตรลิฟต์สกี 1 วันสำหรับผู้ใหญ่ ¥9,000 ตั้งแต่ 5 ธันวาคม 2026 ถึง 22 มีนาคม 2027
        </p>
      }
      faq={[
        {
          q: "Sapporo-Furano Area Pass ปี 2026 ราคาเท่าไร?",
          a: `ผู้ใหญ่ ¥11,000 และเด็กอายุ 6 ถึง 11 ปี ¥5,500 เมื่อซื้อก่อนเดินทาง ถ้าซื้อที่สถานีสนามบินนิวชิโตเสะ สถานีซัปโปโร หรือสถานีอาซาฮิกาวะ ราคา ¥12,000 และ ¥6,000 ใช้ได้ 4 วันติดต่อกันและขายตลอดปี ข้อมูลจาก JR Hokkaido ตรวจสอบเมื่อ ${CHECKED}`,
        },
        {
          q: "Sapporo-Furano Area Pass คุ้มไหมสำหรับเที่ยวฟุราโนะและบิเอะ 1 วัน?",
          a: "คุ้ม JR Hokkaido ระบุว่าไปกลับซัปโปโร–ฟุราโนะผ่านอาซาฮิกาวะ (ผ่านบิเอะ) ค่าโดยสารปกติ ¥13,520 ซึ่งแพงกว่าพาส ¥11,000 ถ้ารวมรถไฟสนามบินไป-กลับจะประหยัดได้ ¥4,980 แต่ถ้าไปฟุราโนะวันเดียวด้วยรถบัสทางด่วน (ไป-กลับ ¥5,100) รถบัสถูกกว่า",
        },
        {
          q: "แลก Sapporo-Furano Area Pass ได้ที่ไหน?",
          a: "เฉพาะที่สถานีสนามบินนิวชิโตเสะหรือสถานีซัปโปโร (JR Information Desk 8:30–19:00 เครื่องขายตั๋วที่สแกนหนังสือเดินทางได้ 7:00–22:00 และ 5:30–23:50) หรือสถานีอาซาฮิกาวะ (9:30–17:30) ต้องใช้หนังสือเดินทางของผู้เดินทางทุกคน",
        },
        {
          q: "Sapporo-Furano Area Pass ใช้กับรถบัส รถไฟใต้ดิน และ Lavender Express ได้ไหม?",
          a: "ใช้กับ Furano Lavender Express ได้ในช่วงที่เปิดให้บริการ (เฉพาะหน้าร้อน) และรถไฟ JR ในพื้นที่ แต่ใช้กับรถบัส JR Hokkaido รถบัสท้องถิ่น รถไฟใต้ดินซัปโปโร และรถรางไม่ได้ หน้าหนาวให้นั่ง Lilac หรือ Kamui ไปอาซาฮิกาวะแล้วต่อรถธรรมดาสาย Furano Line",
        },
        {
          q: "Sapporo-Furano Area Pass จองที่นั่งได้ไหม?",
          a: "ได้ พาสนี้ใช้กับที่นั่งแบบระบุที่นั่งในตู้โดยสารชั้นปกติได้ รถด่วนพิเศษของ JR Hokkaido ทุกขบวนเป็นแบบระบุที่นั่งทั้งขบวน จึงต้องรับตั๋วที่นั่งก่อนขึ้นรถ ส่วน Green Car ต้องจ่ายค่าธรรมเนียมเพิ่ม",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-noboribetsu-area-pass", title: "JR Sapporo-Noboribetsu Area Pass 2026: ¥10,000 4 วัน (ภาษาอังกฤษ)" },
        { href: "/th/guides/transport/hokkaido-rail-pass", title: "JR Hokkaido Rail Pass 2026: ราคา 5 วัน ¥22,000 คุ้มไหม" },
        { href: "/guides/attractions/furano-biei-tour", title: "ทัวร์ฟุราโนะและบิเอะ (ภาษาอังกฤษ)" },
        { href: "/guides/transport/sapporo-to-furano", title: "ซัปโปโรไปฟุราโนะ: รถบัส JR และทัวร์หน้าหนาว 2026-27 (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "ไปฟุราโนะและบิเอะด้วยรถไฟ",
        desc: "ซื้อล่วงหน้าได้ราคาถูกกว่า แล้วแสดงหนังสือเดินทางเพื่อรับพาสที่สนามบินหรือสถานีซัปโปโร",
        label: "ดู Sapporo-Furano Area Pass →",
      }}
    />
  );
}
