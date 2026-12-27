import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { jrHokkaidoRailPass, klookEsim } from "../../../../lib/klook-links";
import { lakeShikotsuTomamuIceVillageDayTour } from "../../../../lib/klook-links-winter-hokkaido";
import { tomamuHotelsUrl, tomamuSkiBusLiftTicket } from "../../../../lib/klook-links-a43";
import { tomamuResortShuttleBus, tomamuTheTowerHotelUrl } from "../../../../lib/klook-links-hokkaido-winter-2";

// Mirrors the English page (/guides/attractions/tomamu-ice-village) as of 2026-12-21 (task
// jtk-20261221-TR01): same answer, stats, four sections, three tables, Stay22 map, same-day cards, links,
// five FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// snowtomamu.jp, hoshinoresorts.com and jrhokkaido.co.jp on 9 Dec 2026; nothing is added. Title term:
// หมู่บ้านน้ำแข็ง โทมามุ (Ice Village) (Thailand), with โฮชิโนะ รีสอร์ท โทมามุ, โบสถ์น้ำแข็ง and
// โรงแรมน้ำแข็ง in the body. Klook keeps aid=119070 (no spare ad id on 21 Dec 2026).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tomamu-ice-village";
const CHECKED = dateLabel("2026-12-09", LOCALE);
const OFFICIAL = "https://www.snowtomamu.jp/winter/en/icevillage/";
const ACCESS = "https://www.snowtomamu.jp/winter/en/access/";
const HOTEL_ACCESS = "https://hoshinoresorts.com/en/hotels/tomamuthetower/access/";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_TOMAMU_PDF = "https://www.jrhokkaido.co.jp/CM/Info/notice_en/pdf/tomamu_202504_en.pdf";
const BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";
const DAY_TOUR_URL = klookFor(lakeShikotsuTomamuIceVillageDayTour.url, LOCALE);
const TOWER_URL = klookFor(tomamuTheTowerHotelUrl, LOCALE);
const HOTELS_URL = klookFor(tomamuHotelsUrl, LOCALE);
const SHUTTLE_URL = klookFor(tomamuResortShuttleBus.url, LOCALE);
const RAIL_PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SKI_BUS_URL = klookFor(tomamuSkiBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ThTomamuIceVillagePage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="หมู่บ้านน้ำแข็ง โทมามุ"
      title="หมู่บ้านน้ำแข็ง โทมามุ (Ice Village) 2026-27: วันเปิด เวลา และวิธีเดินทาง"
      description="หมู่บ้านน้ำแข็ง โทมามุ (Ice Village) 2026-27 เปิด 20 ธ.ค.–10 มี.ค. เวลา 17:00–22:00 ผู้เข้าชมแบบไปเช้าเย็นกลับ ¥600 ผู้เข้าพักโรงแรมในรีสอร์ทเข้าฟรี นั่ง JR จากซัปโปโรประมาณ 100 นาที"
      h1={<>หมู่บ้านน้ำแข็ง โทมามุ (Ice Village) 2026-27: <br />วันเปิด เวลา และวิธีเดินทาง</>}
      subtitle="หมู่บ้านน้ำแข็งที่เปิดให้เข้าชมเฉพาะช่วงค่ำในฤดูหนาว ณ โฮชิโนะ รีสอร์ท โทมามุ ช่วงเวลาเปิดให้บริการ ค่าเข้าชมสำหรับผู้ที่ไม่ได้เข้าพัก กิจกรรมภายในหมู่บ้าน และการเดินทางด้วยรถไฟหรือรถบัสจากซัปโปโรและสนามบินนิวชิโตเสะ"
      badges={[`ตรวจสอบข้อมูลเมื่อวันที่ ${CHECKED}`, "20 ธ.ค.–10 มี.ค.", "¥600 · 17:00–22:00"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>หมู่บ้านน้ำแข็ง โทมามุ (Ice Village)</strong> ที่โฮชิโนะ รีสอร์ท โทมามุ เปิดตั้งแต่ <strong>20 ธันวาคม 2026 ถึง 10 มีนาคม 2027</strong> (กำหนดการเบื้องต้น) ทุกวันในช่วงเวลา <strong>17:00–22:00</strong> โดยเข้าชมได้ถึงเวลา 21:30 เป็นรอบสุดท้าย ผู้ที่ไม่ได้เข้าพักค้างคืนเข้าได้ โดยจ่าย <strong>¥600</strong> (อายุ 7 ปีขึ้นไป) ส่วนผู้เข้าพักที่ Tomamu The Tower และ RISONARE Tomamu เข้าฟรี ยกเว้นบางแพ็กเกจ
          </p>
          <p className={styles.bodyText}>
            จากซัปโปโร นั่งรถไฟด่วนพิเศษ Tokachi หรือ Ozora ไปยังสถานีโทมามุ ใช้เวลา <strong>ประมาณ 100 นาที</strong> (¥5,880 ทุกที่นั่งเป็นแบบระบุที่นั่ง) จากสนามบินนิวชิโตเสะ ใช้เวลาเดินทางประมาณ 90 นาที โดยต้องเปลี่ยนขบวนที่สถานีมินามิชิโตเสะ (¥4,230) มีรถรับส่งฟรีคอยรับผู้โดยสารจากรถไฟทุกขบวน ใช้เวลาเดินทางไปโรงแรมประมาณ 5 นาที ข้อมูลจากโฮชิโนะ รีสอร์ท และ JR Hokkaido ตรวจสอบข้อมูลเมื่อวันที่ {CHECKED}
          </p>
        </>
      }
      main={{ href: DAY_TOUR_URL, label: "ดูทัวร์ 1 วันไปหมู่บ้านน้ำแข็งจากซัปโปโรบน Klook →" }}
      stats={[
        { label: "ช่วงเวลาเปิดให้บริการ", value: "20 ธ.ค. 2026–10 มี.ค. 2027" },
        { label: "เวลาเปิด", value: "17:00–22:00 (เข้าชมได้ช้าที่สุด 21:30)" },
        { label: "ผู้เข้าชมไม่ได้พัก", value: "¥600 (7 ปีขึ้นไป)" },
        { label: "จากซัปโปโร", value: "JR ประมาณ 100 นาที ¥5,880" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> หากเป็นไปได้ แนะนำให้พักที่รีสอร์ท 1 คืน ผู้เข้าพักโรงแรมเข้าฟรี และรถบัสเที่ยวสุดท้ายจากโทมามุไปซัปโปโรออกเวลา 15:50 ก่อนหมู่บ้านเปิด หากเดินทางมาจากซัปโปโรเพื่อเที่ยวเฉพาะช่วงค่ำ แนะนำให้เดินทางด้วยรถไฟไป-กลับ และซื้อตั๋วขากลับไว้ก่อนออกเดินทาง (สถานีโทมามุไม่มีเคาน์เตอร์จำหน่ายตั๋ว) หรือจองทัวร์ 1 วันที่สิ้นสุดที่หมู่บ้านน้ำแข็ง
        </>
      }
      sections={[
        {
          label: "วันและเวลาเปิด",
          title: "หมู่บ้านน้ำแข็ง โทมามุ เปิดเมื่อไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>ทุกเย็นตั้งแต่ 20 ธันวาคม 2026 ถึง 10 มีนาคม 2027 เวลา 17:00–22:00</strong> วันที่ดังกล่าวเป็นกำหนดการเบื้องต้น และโดมแต่ละหลังจะทยอยเปิดเมื่อน้ำแข็งก่อตัวเสร็จ โรงแรมน้ำแข็ง (Ice Hotel) และโบสถ์น้ำแข็ง (Ice Chapel) จึงจะเริ่มเปิดให้เข้าชมตั้งแต่วันที่ 20 มกราคม โฮชิโนะ รีสอร์ท แนะนำให้ผู้เข้าชมสอบถามเรื่องการเปิดให้บริการในวันนั้นที่แผนกต้อนรับหรือ Tomamu Concierge
            </p>
          ),
          table: {
            head: ["รายการ", "2026-27"],
            rows: [
              ["สรุป", "20 ธ.ค. 2026–10 มี.ค. 2027 เวลา 17:00–22:00 ¥600 (ผู้เข้าพักโรงแรมในรีสอร์ทฟรี)"],
              ["ช่วงเวลาเปิดให้บริการ", "20 ธ.ค. 2026–10 มี.ค. 2027 (กำหนดการเบื้องต้น)"],
              ["เวลาเปิด", "17:00–22:00 เข้าชมได้ช้าที่สุด 21:30"],
              ["ค่าเข้าชม", "¥600 อายุ 7 ปีขึ้นไป รวมภาษีแล้ว"],
              ["ผู้เข้าพักของโรงแรม", "ฟรีสำหรับ Tomamu The Tower และ RISONARE Tomamu (ยกเว้นบางแพ็กเกจ)"],
              ["โรงแรมน้ำแข็ง / โบสถ์น้ำแข็ง", "ตั้งแต่ 20 ม.ค. 2027 (โรงแรมถึง 20 ก.พ. / โบสถ์ถึง 14 ก.พ.)"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลเมื่อวันที่ {CHECKED} {src(OFFICIAL, "โฮชิโนะ รีสอร์ท โทมามุ, Ice Village")}
              </>
            ),
          },
          ctas: [
            { href: DAY_TOUR_URL, label: "ทัวร์ 1 วัน ทะเลสาบชิโกะสึ + หมู่บ้านน้ำแข็ง →" },
          ],
        },
        {
          label: "ผู้เข้าชมไม่ได้พัก",
          title: "ไม่ได้พักโรงแรม เข้าหมู่บ้านน้ำแข็ง โทมามุ ได้ไหม?",
          stay22: "tomamu",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>ได้ โดยชำระค่าเข้าชม ¥600 โฮชิโนะ รีสอร์ท ระบุว่าหมู่บ้านเปิดให้ทั้งผู้เข้าพักค้างคืนและผู้ที่ไม่ได้เข้าพักค้างคืน</strong> เด็กอายุต่ำกว่า 7 ปีเข้าฟรี ผู้เข้าพักที่ Tomamu The Tower และ RISONARE Tomamu ไม่ต้องจ่าย (ยกเว้นบางแพ็กเกจ) ดังนั้น การพักที่รีสอร์ท 1 คืนจึงเป็นวิธีที่สะดวกที่สุด เพราะหมู่บ้านเปิดเวลา 17:00 แต่รถบัส Resort Liner เที่ยวสุดท้ายไปซัปโปโรออกเวลา 15:50 การพักที่นี่ยังสะดวกต่อการเดินไปเล่นสกีในเช้าวันถัดไป ดู{" "}
                <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>บัตรลิฟต์สกีโทมามุ (ภาษาอังกฤษ)</Link> ซึ่งผู้เข้าพักโรงแรมจะได้รับส่วนลด ¥500
              </p>
            </>
          ),
          ctas: [
            { href: TOWER_URL, label: "จอง Tomamu The Tower บน Klook →" },
            { href: HOTELS_URL, label: "ดูโรงแรมทั้งหมดในโทมามุบน Klook →" },
          ],
        },
        {
          label: "การเดินทาง",
          title: "เดินทางจากซัปโปโรหรือสนามบินนิวชิโตเสะไปโทมามุอย่างไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>นั่งรถไฟด่วนพิเศษ Tokachi หรือ Ozora ประมาณ 100 นาทีจากซัปโปโร และประมาณ 90 นาทีจากสนามบิน</strong> ทุกที่นั่งเป็นแบบระบุที่นั่ง และสถานีโทมามุไม่มีเคาน์เตอร์จำหน่ายตั๋ว จึงควรซื้อตั๋วขากลับก่อนออกเดินทาง (ผ่าน JR-EAST Train Reservation สถานีที่มีเจ้าหน้าที่ประจำ หรือเครื่องจำหน่ายตั๋วแบบไม่รับเงินสดใน Tomamu The Tower) เดินทางด้วยรถบัส Resort Liner ได้โดยไม่ต้องเปลี่ยนรถ สะดวกสำหรับผู้ที่เดินทางพร้อมกระเป๋าและอุปกรณ์สกี แต่ต้องจองภายในเวลา 18:00 น. ของวันก่อนวันเดินทาง และหากเที่ยวใดไม่มีผู้จองเลยเมื่อถึง 9 วันก่อนวันเดินทาง เที่ยวนั้นจะงดเดินรถ
            </p>
          ),
          table: {
            head: ["ต้นทาง", "วิธีเดินทาง", "เวลา", "ค่าโดยสาร (ผู้ใหญ่ เที่ยวเดียว)"],
            rows: [
              ["สรุป: ซัปโปโร", "รถไฟ JR ขบวน Tokachi / Ozora ไปถึงโดยตรง", "ประมาณ 100 นาที", "¥5,880 (แบบระบุที่นั่ง)"],
              ["สนามบินนิวชิโตเสะ", "รถไฟ JR โดยเปลี่ยนขบวนที่สถานีมินามิชิโตเสะ", "ประมาณ 90 นาที", "¥4,230 (แบบระบุที่นั่ง)"],
              ["ซัปโปโร (New Otani Inn)", "รถบัส Resort Liner (ต้องจองล่วงหน้า)", "7:50 → 10:50 / 10:55", "¥7,000"],
              ["สนามบินนิวชิโตเสะ", "รถบัส Resort Liner (ต้องจองล่วงหน้า)", "10:00 → 12:05", "¥6,000"],
              ["ฟุราโนะ", "รถบัส Powder Belt Liner (ต้องจองล่วงหน้า)", "ทุกวัน 2 ธ.ค.–30 มี.ค.", "¥5,500"],
              ["สถานีโทมามุ → โรงแรม", "รถรับส่งฟรี คอยรับผู้โดยสารจากรถไฟทุกขบวน", "ประมาณ 5 นาที", "ฟรี"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลเมื่อวันที่ {CHECKED} {src(HOTEL_ACCESS, "Tomamu The Tower, การเดินทาง")};{" "}
                {src(ACCESS, "โฮชิโนะ รีสอร์ท โทมามุ, การเดินทาง")}; {src(JRH_FARE_URL, "JR Hokkaido, ตารางค่าโดยสาร")} (ซัปโปโร
                ¥5,880); {src(JRH_TOMAMU_PDF, "JR Hokkaido, ประกาศเกี่ยวกับสถานีโทมามุ")} (สนามบิน ¥4,230);{" "}
                {src(BUS_URL, "Resort Liner ฤดูหนาว 2026-27")}
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "รถบัสรับส่ง ซัปโปโร ⇔ โทมามุ →" },
            { href: RAIL_PASS_URL, label: "Hokkaido Rail Pass (ใช้เดินทางไปโทมามุได้) →" },
            { href: ESIM_URL, label: "eSIM ญี่ปุ่น →" },
          ],
        },
        {
          label: "ข้างใน",
          title: "ในหมู่บ้านน้ำแข็งมีอะไรบ้าง (โรงแรมน้ำแข็ง บาร์น้ำแข็ง)?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>มีโดมน้ำแข็งและกิจกรรมมากกว่า 10 รายการ ได้แก่ บาร์น้ำแข็ง (Ice Bar) โรงแรมน้ำแข็งสำหรับเข้าพักค้างคืน โบสถ์น้ำแข็ง ลานสเก็ตน้ำแข็ง และสไลเดอร์น้ำแข็ง</strong> ค่าเข้าชมรวมการเดินชมหมู่บ้าน การเล่นสไลเดอร์ และการเข้าชมภายในโรงแรมน้ำแข็งและโบสถ์น้ำแข็งตามเวลาที่กำหนด ส่วนเครื่องดื่ม อาหาร การเช่ารองเท้าสเก็ต และการพักค้างคืนต้องจ่ายเพิ่ม
            </p>
          ),
          table: {
            head: ["ข้างใน", "ช่วงวันที่ (2026-27)", "ราคา / เวลา"],
            rows: [
              ["สรุป: บาร์น้ำแข็งและโรงแรมน้ำแข็งคือ 2 อย่างที่ควรวางแผนล่วงหน้า", "บาร์น้ำแข็งเปิดตั้งแต่ 20 ธ.ค. ส่วนโรงแรมน้ำแข็งเปิด 20 ม.ค.–20 ก.พ.", "เครื่องดื่มราคาเริ่มต้นที่ ¥1,500 ส่วนโรงแรมน้ำแข็งคนละ ¥28,000 ต่อคืน"],
              ["บาร์น้ำแข็ง", "ตั้งแต่ 20 ธ.ค. 2026", "เครื่องดื่มที่เสิร์ฟในแก้วน้ำแข็งราคาเริ่มต้นที่ ¥1,500 เวลา 17:00–22:00"],
              ["โรงแรมน้ำแข็ง (พักค้างคืน)", "20 ม.ค.–20 ก.พ. 2027", "คนละ ¥28,000 เข้าพักเวลา 21:40–8:00 เข้าชมฟรีเวลา 17:00–17:20, 18:20–19:20 และ 20:20–21:00"],
              ["ชุดน้ำชายามบ่ายในโรงแรมน้ำแข็ง", "20 ม.ค.–20 ก.พ. 2027", "คนละ ¥7,500 ต้องจองล่วงหน้า รอบเวลา 17:30 หรือ 19:30"],
              ["โบสถ์น้ำแข็ง", "20 ม.ค.–14 ก.พ. 2027", "เข้าชมได้เวลา 20:30–21:55 และมีคอนเสิร์ตฟรีเวลา 20:00–20:15"],
              ["ร้านอาหารในโดมน้ำแข็ง", "ตั้งแต่ 20 ธ.ค. 2026", "มีเมนู Iceberg Bouillabaisse และ Ice Cheese Fondue ราคา ¥1,500"],
              ["ลานสเก็ตน้ำแข็ง", "ตลอดช่วงเปิด", "เช่ารองเท้าสเก็ต ¥1,000"],
              ["สไลเดอร์น้ำแข็ง โดมน้ำแข็งสำหรับเด็ก พิพิธภัณฑ์น้ำแข็ง และที่ทำการไปรษณีย์น้ำแข็ง", "ตั้งแต่ 20 ธ.ค. 2026", "รวมในค่าเข้าชม / โปสการ์ดเริ่มต้น ¥250"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลเมื่อวันที่ {CHECKED} {src(OFFICIAL, "โฮชิโนะ รีสอร์ท โทมามุ, Ice Village")} ร้านขนมหวานน้ำแข็ง สตูดิโอถ่ายภาพ และร้านเช่าชุดเปิดให้บริการตั้งแต่ 30 ธันวาคม
              </>
            ),
          },
          ctas: [
            { href: HOTELS_URL, label: "พักที่โทมามุ (เข้าชมหมู่บ้านฟรี) →" },
            { href: SKI_BUS_URL, label: "รถบัสสกีซัปโปโร–โทมามุ + บัตรลิฟต์สกี →" },
          ],
        },
      ]}
      sameDay={{
        heading: "จองร่วมกับค่ำคืนที่หมู่บ้านน้ำแข็ง",
        intro: "ทัวร์ 1 วันที่สิ้นสุดที่หมู่บ้านน้ำแข็ง รถบัสที่นำอุปกรณ์สกีขึ้นไปได้ และบัตรโดยสารที่ใช้นั่งรถไฟได้",
        tours: [
          withKlookLocale(lakeShikotsuTomamuIceVillageDayTour, LOCALE, {
            title: "ทัวร์ 1 วัน ชมเทศกาลน้ำแข็งทะเลสาบชิโกะสึและหมู่บ้านน้ำแข็งโทมามุ",
            desc: "ทัวร์ 10 ชั่วโมงจากซัปโปโร ชมเทศกาลน้ำแข็งและหมู่บ้านน้ำแข็งที่โฮชิโนะ รีสอร์ท โทมามุ ราคาไม่รวมค่าเข้าเทศกาล",
          }),
          withKlookLocale(tomamuSkiBusLiftTicket, LOCALE, {
            title: "รถบัสสกีซัปโปโร–โทมามุ พร้อมบัตรลิฟต์สกี",
            desc: "รถบัสสกีไป-กลับระหว่างซัปโปโรกับโฮชิโนะ รีสอร์ท โทมามุ โดยผู้โดยสารจะได้รับบัตรลิฟต์สกี 1 วันบนรถ",
          }),
          withKlookLocale(jrHokkaidoRailPass, LOCALE, {
            title: "JR Hokkaido Rail Pass",
            desc: "พาสของ JR Hokkaido ที่ใช้ได้ทั่วฮอกไกโด มีทั้งแบบใช้ติดต่อกันหลายวันและแบบเลือกวันใช้งาน เหมาะสำหรับเปรียบเทียบค่าเดินทาง เมื่อบินมาลงที่สนามบินนิวชิโตเสะและเที่ยวเฉพาะในฮอกไกโดโดยไม่เดินทางต่อไปยังฮอนชู",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          จะเล่นสกีในทริปเดียวกันด้วยไหม? ดู{" "}
          <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>ราคาบัตรลิฟต์สกีโทมามุ (ภาษาอังกฤษ)</Link> (ออนไลน์ ¥9,200) สำหรับกิจกรรมช่วงค่ำและทริป 1 วันอื่นในหน้าหนาว{" "}
          <Link href="/th/guides/attractions/hokkaido-winter-tours" style={linkStyle}>ทัวร์ฮอกไกโด ฤดูหนาว</Link> เปรียบเทียบทัวร์รถบัส 1 วันจากซัปโปโร{" "}
          <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวฮอกไกโดหน้าหนาว 5 วัน (ภาษาอังกฤษ)</Link> แนะนำว่าควรพักที่รีสอร์ทในคืนใด และ{" "}
          <Link href="/th/guides/attractions/japan-winter-itinerary" style={linkStyle}>เที่ยวญี่ปุ่นหน้าหนาว</Link> วางแผนทั้งทริป หากเดินทางมาจากฟุราโนะ ดูข้อมูลได้ที่คู่มือ{" "}
          <Link href="/th/guides/transport/sapporo-to-furano" style={linkStyle}>ซัปโปโรไปฟุราโนะ</Link> และ Powder Belt Liner ด้านบน
        </p>
      }
      faq={[
        {
          q: "หมู่บ้านน้ำแข็ง โทมามุ เปิดเมื่อไร?",
          a: `ตั้งแต่ 20 ธันวาคม 2026 ถึง 10 มีนาคม 2027 (กำหนดการเบื้องต้น) ทุกวันในช่วงเวลา 17:00–22:00 โดยเข้าชมได้ถึงเวลา 21:30 เป็นรอบสุดท้าย โรงแรมน้ำแข็งและโบสถ์น้ำแข็งเปิดตั้งแต่ 20 มกราคม 2027 ตรวจสอบข้อมูลเมื่อวันที่ ${CHECKED}`,
        },
        {
          q: "ไม่ได้พักโรงแรม เข้าหมู่บ้านน้ำแข็ง โทมามุ ได้ไหม?",
          a: "ได้ ผู้ที่ไม่ได้เข้าพักค้างคืนจ่าย ¥600 (อายุ 7 ปีขึ้นไป รวมภาษีแล้ว) ผู้เข้าพักที่ Tomamu The Tower และ RISONARE Tomamu เข้าฟรี ยกเว้นบางแพ็กเกจ",
        },
        {
          q: "เดินทางจากซัปโปโรไปโทมามุอย่างไร?",
          a: "นั่งรถไฟด่วนพิเศษ Tokachi หรือ Ozora ประมาณ 100 นาที ¥5,880 รวมที่นั่งแบบระบุที่นั่ง ทุกที่นั่งเป็นแบบระบุที่นั่งและสถานีโทมามุไม่มีเคาน์เตอร์จำหน่ายตั๋ว จึงควรซื้อตั๋วขากลับไว้ล่วงหน้า จากสถานีไปโรงแรมมีรถรับส่งฟรีประมาณ 5 นาที รถบัส Resort Liner แบบต้องจองออกจากซัปโปโรเวลา 7:50 (¥7,000)",
        },
        {
          q: "พักค้างคืนที่โรงแรมน้ำแข็งโทมามุได้ไหม?",
          a: "ได้ โดยเปิดให้เข้าพักตั้งแต่ 20 มกราคมถึง 20 กุมภาพันธ์ 2027 ราคาคนละ ¥28,000 ต่อคืน (21:40–8:00 มีถุงนอนกันหนาวให้) และเข้าชมโรงแรมน้ำแข็งได้ฟรีตามช่วงเวลาที่กำหนด",
        },
        {
          q: "ไปหมู่บ้านน้ำแข็งแบบไปเช้าเย็นกลับจากซัปโปโรได้ไหม?",
          a: "ได้ โดยนั่งรถไฟไป-กลับหรือไปกับทัวร์ 1 วัน รถบัส Resort Liner เที่ยวสุดท้ายไปซัปโปโรออกจากโทมามุเวลา 15:50 ซึ่งก่อนหมู่บ้านเปิดให้เข้าชมเวลา 17:00 จึงไม่สามารถใช้รถบัสเที่ยวนี้เพื่อชมหมู่บ้านช่วงค่ำได้ Klook มีทัวร์ 1 วันจากซัปโปโรที่รวมทะเลสาบชิโกะสึกับหมู่บ้านน้ำแข็ง",
        },
      ]}
      related={[
        { href: "/guides/attractions/tomamu-lift-ticket", title: "ราคาบัตรลิฟต์สกีโทมามุ 2026-27 (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/hokkaido-winter-tours", title: "ทัวร์ฮอกไกโด ฤดูหนาว 2026-27: ทัวร์ 1 วันจากซัปโปโร อาซาฮิยามะ บิเอะ โอตารุ" },
        { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "แผนเที่ยวฮอกไกโดหน้าหนาว 5 วัน (ภาษาอังกฤษ)" },
        { href: "/th/guides/transport/sapporo-to-furano", title: "ซัปโปโร ไป ฟุราโนะ 2026-27: วิธีเดินทางด้วยรถบัส รถไฟ JR และรถบัสสกี" },
      ]}
      banner={{
        title: "ค่ำคืนฤดูหนาวที่โทมามุ",
        desc: "เมื่อพักที่รีสอร์ท จะเข้าชมหมู่บ้านน้ำแข็งได้ฟรี และเดินไปได้ในระยะไม่ไกล",
        label: "ดูทัวร์ 1 วันไปหมู่บ้านน้ำแข็ง →",
      }}
    />
  );
}
