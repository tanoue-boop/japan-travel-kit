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
      subtitle="หมู่บ้านโดมน้ำแข็งที่เปิดเฉพาะคืนฤดูหนาวที่โฮชิโนะ รีสอร์ท โทมามุ ช่วงวันที่เปิด ค่าเข้าสำหรับผู้ที่ไม่ได้เข้าพัก สิ่งที่อยู่ข้างใน และการเดินทางด้วยรถไฟหรือรถบัสจากซัปโปโรและสนามบินนิวชิโตเสะ"
      badges={[`ตรวจสอบ ${CHECKED}`, "20 ธ.ค.–10 มี.ค.", "¥600 · 17:00–22:00"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>หมู่บ้านน้ำแข็ง โทมามุ (Ice Village)</strong> ที่โฮชิโนะ รีสอร์ท โทมามุ เปิดตั้งแต่ <strong>20 ธันวาคม 2026 ถึง 10 มีนาคม 2027</strong> (กำหนดการเบื้องต้น) ทุกเย็นเวลา <strong>17:00–22:00</strong> เวลาเข้าชมได้ช้าที่สุดคือ 21:30 ผู้เข้าชมแบบไปเช้าเย็นกลับเข้าได้ โดยจ่าย <strong>¥600</strong> (อายุ 7 ปีขึ้นไป) ส่วนผู้เข้าพักที่ Tomamu The Tower และ RISONARE Tomamu เข้าฟรี ยกเว้นบางแพ็กเกจ
          </p>
          <p className={styles.bodyText}>
            จากซัปโปโร รถไฟด่วนพิเศษ Tokachi หรือ Ozora ใช้เวลาถึงสถานีโทมามุ <strong>ประมาณ 100 นาที</strong> (¥5,880 ทุกที่นั่งเป็นแบบระบุที่นั่ง) จากสนามบินนิวชิโตเสะใช้เวลาประมาณ 90 นาที โดยเปลี่ยนขบวนที่สถานีมินามิชิโตเสะ (¥4,230) มีรถรับส่งฟรีรอรับทุกเที่ยวรถไฟ ใช้เวลาไปโรงแรมประมาณ 5 นาที ข้อมูลจากโฮชิโนะ รีสอร์ท และ JR Hokkaido ตรวจสอบ {CHECKED}
          </p>
        </>
      }
      main={{ href: DAY_TOUR_URL, label: "ดูทัวร์ 1 วันไปหมู่บ้านน้ำแข็งจากซัปโปโรบน Klook →" }}
      stats={[
        { label: "ช่วงเปิด", value: "20 ธ.ค. 2026–10 มี.ค. 2027" },
        { label: "เวลาเปิด", value: "17:00–22:00 (เข้าชมได้ช้าที่สุด 21:30)" },
        { label: "ผู้เข้าชมไม่ได้พัก", value: "¥600 (7 ปีขึ้นไป)" },
        { label: "จากซัปโปโร", value: "JR ประมาณ 100 นาที ¥5,880" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ถ้าทำได้ ให้พักค้างที่รีสอร์ท 1 คืน ผู้เข้าพักโรงแรมเข้าฟรี และรถบัสเที่ยวสุดท้ายจากโทมามุไปซัปโปโรออกเวลา 15:50 ก่อนหมู่บ้านเปิด ถ้ามาจากซัปโปโรเฉพาะช่วงค่ำ ให้นั่งรถไฟไป-กลับ และซื้อตั๋วขากลับก่อนออกเดินทาง (สถานีโทมามุไม่มีช่องขายตั๋ว) หรือจองทัวร์ 1 วันที่จบที่หมู่บ้านน้ำแข็ง
        </>
      }
      sections={[
        {
          label: "วันและเวลาเปิด",
          title: "หมู่บ้านน้ำแข็ง โทมามุ เปิดเมื่อไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>ทุกเย็นตั้งแต่ 20 ธันวาคม 2026 ถึง 10 มีนาคม 2027 เวลา 17:00–22:00</strong> วันที่เป็นกำหนดการเบื้องต้น และโดมจะเปิดทีละหลังตามที่น้ำแข็งแข็งตัว โรงแรมน้ำแข็ง (Ice Hotel) และโบสถ์น้ำแข็ง (Ice Chapel) จึงเริ่มเปิดวันที่ 20 มกราคม โฮชิโนะ รีสอร์ท ขอให้ผู้เข้าชมสอบถามว่าวันนั้นเปิดหรือไม่ที่แผนกต้อนรับหรือ Tomamu Concierge
            </p>
          ),
          table: {
            head: ["รายการ", "2026-27"],
            rows: [
              ["สรุป", "20 ธ.ค. 2026–10 มี.ค. 2027 เวลา 17:00–22:00 ¥600 (ผู้เข้าพักโรงแรมในรีสอร์ทฟรี)"],
              ["ช่วงเปิด", "20 ธ.ค. 2026–10 มี.ค. 2027 (กำหนดการเบื้องต้น)"],
              ["เวลาเปิด", "17:00–22:00 เข้าชมได้ช้าที่สุด 21:30"],
              ["ค่าเข้า", "¥600 อายุ 7 ปีขึ้นไป รวมภาษีแล้ว"],
              ["ผู้เข้าพักโรงแรม", "ฟรีสำหรับ Tomamu The Tower และ RISONARE Tomamu (ยกเว้นบางแพ็กเกจ)"],
              ["โรงแรมน้ำแข็ง / โบสถ์น้ำแข็ง", "ตั้งแต่ 20 ม.ค. 2027 (ถึง 20 ก.พ. / 14 ก.พ.)"],
            ],
            note: (
              <>
                ตรวจสอบ {CHECKED} {src(OFFICIAL, "โฮชิโนะ รีสอร์ท โทมามุ, Ice Village")}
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
                <strong>ได้ จ่าย ¥600 โฮชิโนะ รีสอร์ท ระบุว่าหมู่บ้านเปิดให้ทั้งผู้เข้าพักค้างคืนและผู้มาแบบไปเช้าเย็นกลับ</strong> เด็กอายุต่ำกว่า 7 ปีเข้าฟรี ผู้เข้าพักที่ Tomamu The Tower และ RISONARE Tomamu ไม่ต้องจ่าย (ยกเว้นบางแพ็กเกจ) การพักที่รีสอร์ท 1 คืนจึงเป็นวิธีที่ง่ายที่สุด เพราะหมู่บ้านเปิดเวลา 17:00 แต่รถบัส Resort Liner เที่ยวสุดท้ายไปซัปโปโรออกเวลา 15:50 การพักที่นี่ยังทำให้เดินไปเล่นสกีได้ในเช้าวันถัดไป ดู{" "}
                <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>บัตรลิฟต์สกีโทมามุ (ภาษาอังกฤษ)</Link> ซึ่งผู้เข้าพักโรงแรมได้ส่วนลด ¥500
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
              <strong>นั่งรถไฟด่วนพิเศษ Tokachi หรือ Ozora ประมาณ 100 นาทีจากซัปโปโร และประมาณ 90 นาทีจากสนามบิน</strong> ทุกที่นั่งเป็นแบบระบุที่นั่ง และสถานีโทมามุไม่มีช่องขายตั๋ว จึงควรซื้อตั๋วขากลับก่อนออกเดินทาง (ผ่าน JR-EAST Train Reservation สถานีที่มีเจ้าหน้าที่ หรือเครื่องขายตั๋วแบบไม่รับเงินสดใน Tomamu The Tower) รถบัส Resort Liner ไปได้โดยไม่ต้องเปลี่ยนรถ สะดวกเมื่อมีกระเป๋าและอุปกรณ์สกี แต่ต้องจองภายใน 18:00 ของวันก่อนเดินทาง และเที่ยวที่ไม่มีผู้จองเลยเมื่อเหลือ 9 วันก่อนออกเดินทางจะงดเดินรถ
            </p>
          ),
          table: {
            head: ["ต้นทาง", "วิธีเดินทาง", "เวลา", "ค่าโดยสาร (ผู้ใหญ่ เที่ยวเดียว)"],
            rows: [
              ["สรุป: ซัปโปโร", "JR Tokachi / Ozora ตรงถึง", "ประมาณ 100 นาที", "¥5,880 (แบบระบุที่นั่ง)"],
              ["สนามบินนิวชิโตเสะ", "JR เปลี่ยนขบวนที่มินามิชิโตเสะ", "ประมาณ 90 นาที", "¥4,230 (แบบระบุที่นั่ง)"],
              ["ซัปโปโร (New Otani Inn)", "รถบัส Resort Liner ต้องจอง", "7:50 → 10:50 / 10:55", "¥7,000"],
              ["สนามบินนิวชิโตเสะ", "รถบัส Resort Liner ต้องจอง", "10:00 → 12:05", "¥6,000"],
              ["ฟูราโนะ", "รถบัส Powder Belt Liner ต้องจอง", "ทุกวัน 2 ธ.ค.–30 มี.ค.", "¥5,500"],
              ["สถานีโทมามุ → โรงแรม", "รถรับส่งฟรี รอรับทุกเที่ยวรถไฟ", "ประมาณ 5 นาที", "ฟรี"],
            ],
            note: (
              <>
                ตรวจสอบ {CHECKED} {src(HOTEL_ACCESS, "Tomamu The Tower, การเดินทาง")};{" "}
                {src(ACCESS, "โฮชิโนะ รีสอร์ท โทมามุ, การเดินทาง")}; {src(JRH_FARE_URL, "JR Hokkaido, ตารางค่าโดยสาร")} (ซัปโปโร
                ¥5,880); {src(JRH_TOMAMU_PDF, "JR Hokkaido, ประกาศสถานีโทมามุ")} (สนามบิน ¥4,230);{" "}
                {src(BUS_URL, "Resort Liner ฤดูหนาว 2026-27")}
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "รถบัสรับส่ง ซัปโปโร ⇔ โทมามุ →" },
            { href: RAIL_PASS_URL, label: "Hokkaido Rail Pass (ใช้ไปโทมามุได้) →" },
            { href: ESIM_URL, label: "eSIM ญี่ปุ่น →" },
          ],
        },
        {
          label: "ข้างใน",
          title: "ในหมู่บ้านน้ำแข็งมีอะไรบ้าง (โรงแรมน้ำแข็ง บาร์น้ำแข็ง)?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>มีโดมน้ำแข็งและกิจกรรมราว 10 กว่าแห่ง ได้แก่ บาร์น้ำแข็ง (Ice Bar) โรงแรมน้ำแข็งที่พักค้างคืนได้ โบสถ์น้ำแข็ง ลานสเก็ตน้ำแข็ง และสไลเดอร์น้ำแข็ง</strong> ค่าเข้ารวมการเดินชมหมู่บ้าน สไลเดอร์ และการชมภายในโรงแรมน้ำแข็งและโบสถ์น้ำแข็งตามเวลาที่กำหนด ส่วนเครื่องดื่ม อาหาร การเช่ารองเท้าสเก็ต และการพักค้างคืนต้องจ่ายเพิ่ม
            </p>
          ),
          table: {
            head: ["ข้างใน", "ช่วงวันที่ (2026-27)", "ราคา / เวลา"],
            rows: [
              ["สรุป: บาร์น้ำแข็งและโรงแรมน้ำแข็งคือ 2 อย่างที่ควรวางแผนล่วงหน้า", "บาร์ตั้งแต่ 20 ธ.ค. โรงแรม 20 ม.ค.–20 ก.พ.", "เครื่องดื่มเริ่มต้น ¥1,500 โรงแรมคนละ ¥28,000 ต่อคืน"],
              ["บาร์น้ำแข็ง", "ตั้งแต่ 20 ธ.ค. 2026", "เครื่องดื่มในแก้วน้ำแข็งเริ่มต้น ¥1,500 เวลา 17:00–22:00"],
              ["โรงแรมน้ำแข็ง (พักค้างคืน)", "20 ม.ค.–20 ก.พ. 2027", "คนละ ¥28,000 เวลา 21:40–8:00 ชมฟรี 17:00–17:20, 18:20–19:20, 20:20–21:00"],
              ["ชายามบ่ายในน้ำแข็ง (ในโรงแรมน้ำแข็ง)", "20 ม.ค.–20 ก.พ. 2027", "คนละ ¥7,500 ต้องจอง รอบ 17:30 หรือ 19:30"],
              ["โบสถ์น้ำแข็ง", "20 ม.ค.–14 ก.พ. 2027", "ชม 20:30–21:55 คอนเสิร์ตฟรี 20:00–20:15"],
              ["ร้านอาหารน้ำแข็ง", "ตั้งแต่ 20 ธ.ค. 2026", "เมนู Iceberg Bouillabaisse และ Ice Cheese Fondue ¥1,500"],
              ["ลานสเก็ตน้ำแข็ง", "ตลอดช่วงเปิด", "เช่ารองเท้าสเก็ต ¥1,000"],
              ["สไลเดอร์น้ำแข็ง โดมน้ำแข็งสำหรับเด็ก พิพิธภัณฑ์น้ำแข็ง และไปรษณีย์น้ำแข็ง", "ตั้งแต่ 20 ธ.ค. 2026", "รวมในค่าเข้า / โปสการ์ดเริ่มต้น ¥250"],
            ],
            note: (
              <>
                ตรวจสอบ {CHECKED} {src(OFFICIAL, "โฮชิโนะ รีสอร์ท โทมามุ, Ice Village")} ร้านขนมหวานน้ำแข็ง สตูดิโอถ่ายภาพ และร้านเช่าชุดเปิดตั้งแต่ 30 ธันวาคม
              </>
            ),
          },
          ctas: [
            { href: HOTELS_URL, label: "พักที่โทมามุ (เข้าหมู่บ้านฟรี) →" },
            { href: SKI_BUS_URL, label: "รถบัสสกีซัปโปโร–โทมามุ + บัตรลิฟต์สกี →" },
          ],
        },
      ]}
      sameDay={{
        heading: "จองพร้อมคืนที่หมู่บ้านน้ำแข็ง",
        intro: "ทัวร์ 1 วันที่จบที่หมู่บ้านน้ำแข็ง รถบัสที่ขนอุปกรณ์สกีไปได้ และพาสที่ใช้นั่งรถไฟได้",
        tours: [
          withKlookLocale(lakeShikotsuTomamuIceVillageDayTour, LOCALE, {
            title: "ทัวร์ 1 วัน เทศกาลน้ำแข็งทะเลสาบชิโกะสึ และหมู่บ้านน้ำแข็ง โทมามุ",
            desc: "ทัวร์ 10 ชั่วโมงจากซัปโปโร ชมเทศกาลน้ำแข็งและหมู่บ้านน้ำแข็งที่โฮชิโนะ รีสอร์ท โทมามุ ราคาไม่รวมค่าเข้าเทศกาล",
          }),
          withKlookLocale(tomamuSkiBusLiftTicket, LOCALE, {
            title: "รถบัสสกีซัปโปโร–โทมามุ พร้อมบัตรลิฟต์สกี",
            desc: "รถบัสสกีไป-กลับระหว่างซัปโปโรกับโฮชิโนะ รีสอร์ท โทมามุ รับบัตรลิฟต์สกี 1 วันบนรถ",
          }),
          withKlookLocale(jrHokkaidoRailPass, LOCALE, {
            title: "JR Hokkaido Rail Pass",
            desc: "พาสที่ใช้ได้ทั่วฮอกไกโดของ JR Hokkaido ทั้งแบบใช้ติดต่อกันและแบบเลือกวัน เหมาะสำหรับเทียบราคาเมื่อบินเข้านิวชิโตเสะและเดินทางภายในฮอกไกโดโดยไม่ลงไปฮอนชู",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          จะเล่นสกีในทริปเดียวกันด้วยไหม? ดู{" "}
          <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>ราคาบัตรลิฟต์สกีโทมามุ (ภาษาอังกฤษ)</Link> (ออนไลน์ ¥9,200) สำหรับกิจกรรมช่วงค่ำและทริป 1 วันอื่นในหน้าหนาว{" "}
          <Link href="/th/guides/attractions/hokkaido-winter-tours" style={linkStyle}>ทัวร์ฮอกไกโด ฤดูหนาว</Link> เปรียบเทียบทัวร์รถบัส 1 วันจากซัปโปโร{" "}
          <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวฮอกไกโดหน้าหนาว 5 วัน (ภาษาอังกฤษ)</Link> บอกว่าควรพักที่รีสอร์ทคืนไหน และ{" "}
          <Link href="/th/guides/attractions/japan-winter-itinerary" style={linkStyle}>เที่ยวญี่ปุ่นหน้าหนาว</Link> วางแผนทั้งทริป ถ้ามาจากฟูราโนะ ดู{" "}
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>ซัปโปโรไปฟูราโนะ (ภาษาอังกฤษ)</Link> และ Powder Belt Liner ด้านบน
        </p>
      }
      faq={[
        {
          q: "หมู่บ้านน้ำแข็ง โทมามุ เปิดเมื่อไร?",
          a: `ตั้งแต่ 20 ธันวาคม 2026 ถึง 10 มีนาคม 2027 (กำหนดการเบื้องต้น) ทุกเย็นเวลา 17:00–22:00 เข้าชมได้ช้าที่สุด 21:30 โรงแรมน้ำแข็งและโบสถ์น้ำแข็งเปิดตั้งแต่ 20 มกราคม 2027 ตรวจสอบ ${CHECKED}`,
        },
        {
          q: "ไม่ได้พักโรงแรม เข้าหมู่บ้านน้ำแข็ง โทมามุ ได้ไหม?",
          a: "ได้ ผู้เข้าชมแบบไปเช้าเย็นกลับจ่าย ¥600 (อายุ 7 ปีขึ้นไป รวมภาษีแล้ว) ผู้เข้าพักที่ Tomamu The Tower และ RISONARE Tomamu เข้าฟรี ยกเว้นบางแพ็กเกจ",
        },
        {
          q: "เดินทางจากซัปโปโรไปโทมามุอย่างไร?",
          a: "นั่งรถไฟด่วนพิเศษ Tokachi หรือ Ozora ประมาณ 100 นาที ¥5,880 รวมที่นั่งแบบระบุที่นั่ง ทุกที่นั่งเป็นแบบระบุที่นั่งและสถานีโทมามุไม่มีช่องขายตั๋ว จึงควรซื้อตั๋วขากลับไว้ล่วงหน้า จากสถานีไปโรงแรมมีรถรับส่งฟรีประมาณ 5 นาที รถบัส Resort Liner แบบต้องจองออกจากซัปโปโรเวลา 7:50 (¥7,000)",
        },
        {
          q: "พักค้างคืนที่โรงแรมน้ำแข็งโทมามุได้ไหม?",
          a: "ได้ ตั้งแต่ 20 มกราคมถึง 20 กุมภาพันธ์ 2027 คนละ ¥28,000 ต่อคืน (21:40–8:00 มีถุงนอนกันหนาวให้) และชมโรงแรมน้ำแข็งได้ฟรีตามเวลาที่กำหนด",
        },
        {
          q: "ไปหมู่บ้านน้ำแข็งแบบไปเช้าเย็นกลับจากซัปโปโรได้ไหม?",
          a: "ได้ โดยนั่งรถไฟไป-กลับหรือไปกับทัวร์ 1 วัน รถบัส Resort Liner เที่ยวสุดท้ายไปซัปโปโรออกจากโทมามุเวลา 15:50 ก่อนหมู่บ้านเปิดเวลา 17:00 จึงใช้รถบัสนี้ไปชมช่วงค่ำไม่ได้ Klook มีทัวร์ 1 วันจากซัปโปโรที่รวมทะเลสาบชิโกะสึกับหมู่บ้านน้ำแข็ง",
        },
      ]}
      related={[
        { href: "/guides/attractions/tomamu-lift-ticket", title: "ราคาบัตรลิฟต์สกีโทมามุ 2026-27 (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/hokkaido-winter-tours", title: "ทัวร์ฮอกไกโด ฤดูหนาว 2026-27: ทัวร์ 1 วันจากซัปโปโร อาซาฮิยามะ บิเอะ โอตารุ" },
        { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "แผนเที่ยวฮอกไกโดหน้าหนาว 5 วัน (ภาษาอังกฤษ)" },
        { href: "/guides/transport/sapporo-to-furano", title: "ซัปโปโรไปฟูราโนะ: รถบัส JR และทัวร์หน้าหนาว (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "คืนฤดูหนาวที่โทมามุ",
        desc: "พักที่รีสอร์ทแล้วเข้าหมู่บ้านน้ำแข็งได้ฟรี เดินไปไม่ไกล",
        label: "ดูทัวร์ 1 วันไปหมู่บ้านน้ำแข็ง →",
      }}
    />
  );
}
