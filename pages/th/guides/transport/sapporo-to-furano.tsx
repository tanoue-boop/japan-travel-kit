import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  furanoBieiWinterDayTour,
  jrHokkaidoRailPass,
  klookEsim,
  sapporoFuranoAreaPass,
} from "../../../../lib/klook-links";
import { furanoSkiBusLiftTicket } from "../../../../lib/klook-links-a35";
import { furanoBieiWinterIlluminationTour } from "../../../../lib/klook-links-winter-hokkaido";
import { furanoHotelsUrl, furanoResortShuttleBus } from "../../../../lib/klook-links-hokkaido-winter-2";

// Mirrors the English page (/guides/transport/sapporo-to-furano) as of 2026-12-21 (task
// jtk-20261221-TR02): same answer, stats, four sections, four tables, Stay22 map, same-day cards, links,
// five FAQ, related cards and banner, in the same order. Every figure is the English page's (Chuo Bus
// winter timetable read 15 Dec 2026, JR Hokkaido read 9 Dec 2026); nothing is added. Title term:
// ซัปโปโร ไป ฟุราโนะ (Thailand); Furano is ฟุราโนะ throughout, as on most Thai pages here. Klook keeps
// aid=119070 (no spare ad id on 21 Dec 2026).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/sapporo-to-furano";
const CHECKED = dateLabel("2026-12-09", LOCALE);
const BUS_CHECKED = dateLabel("2026-12-15", LOCALE);
const BUS_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_WINTER_ROUTE_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/course/3b.html";
const JRH_FARE_PDF = "https://www.jrhokkaido.co.jp/fare/pdf/02.pdf";
const JRH_PASS_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/";
const TOMAMU_BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";
const SHUTTLE_URL = klookFor(furanoResortShuttleBus.url, LOCALE);
const AREA_PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SKI_BUS_URL = klookFor(furanoSkiBusLiftTicket.url, LOCALE);
const RAIL_PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const ILLUMINATION_TOUR_URL = klookFor(furanoBieiWinterIlluminationTour.url, LOCALE);
const DAY_TOUR_URL = klookFor(furanoBieiWinterDayTour.url, LOCALE);
const HOTELS_URL = klookFor(furanoHotelsUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ThSapporoToFuranoPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="จากซัปโปโรไปฟุราโนะ"
      title="ซัปโปโร ไป ฟุราโนะ 2026-27: วิธีเดินทางด้วยรถบัส รถไฟ JR และรถบัสสกี"
      description="ซัปโปโร ไป ฟุราโนะ: รถไฟ JR ผ่านทากิกาวะประมาณ 2 ชั่วโมง รถบัส Chuo Bus Kosoku Furano 3 ชั่วโมง ¥2,700 (หน้าหนาววันละ 6 เที่ยว) พร้อมรถบัสสกีและทัวร์ไปเช้าเย็นกลับ"
      h1={<>ซัปโปโร ไป ฟุราโนะ 2026-27: <br />วิธีเดินทางด้วยรถบัส รถไฟ JR และรถบัสสกี</>}
      subtitle="ทุกวิธีเดินทางจากซัปโปโรไปฟุราโนะในหน้าหนาว ทั้งรถไฟผ่านทากิกาวะหรืออาซาฮิกาวะ รถบัสทางด่วน รถบัสสกี และทัวร์ไปเช้าเย็นกลับ พร้อมระยะเวลาเดินทางและค่าโดยสารจากผู้ให้บริการโดยตรง"
      badges={[`ตรวจสอบ ${CHECKED}`, "รถบัส ¥2,700 · 3 ชั่วโมง", "JR ประมาณ 2 ชั่วโมง"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            จาก<strong>ซัปโปโรไปฟุราโนะ</strong> รถไฟ JR ใช้เวลา<strong>ประมาณ 2 ชั่วโมงเมื่อไปทางทากิกาวะ</strong> (นั่งรถไฟด่วนพิเศษ Lilac หรือ Kamui ไปทากิกาวะ แล้วเปลี่ยนขบวนเป็นรถไฟท้องถิ่น ประมาณ ¥4,760 รวมค่าระบุที่นั่ง) หรือประมาณ 2 ชั่วโมง 45 นาทีเมื่อไปทางอาซาฮิกาวะ (¥6,760 ซึ่งเป็นครึ่งหนึ่งของค่าโดยสารไป-กลับ ¥13,520 ที่ JR Hokkaido ประกาศไว้) ส่วน<strong>รถบัส Kosoku Furano</strong> ของรถบัสชูโอ (Chuo Bus) ออกจากสถานีซัปโปโรวันละ 6 เที่ยวตามตารางเวลาหน้าหนาว ถึงสถานีฟุราโนะโดยใช้เวลา <strong>3 ชั่วโมง ราคา ¥2,700</strong> ไม่ต้องจอง จ่ายค่าโดยสารตอนลงจากรถ
          </p>
          <p className={styles.bodyText}>
            รถไฟ Furano Lavender Express ให้บริการเฉพาะฤดูร้อน จึงงดเดินรถในฤดูหนาว คนที่ไปเล่นสกีจึงมีรถบัสตรงให้เลือกแทน ได้แก่ Hokkaido Resort Liner แบบจองล่วงหน้าจากสนามบินนิวชิโตเสะไปฟุราโนะ (¥6,000 ทุกวัน 1 ธันวาคม 2026–30 มีนาคม 2027) และรถบัสไปลานสกีจากโรงแรมในซัปโปโรที่รวมบัตรลิฟต์สกี ข้อมูลจากผู้ให้บริการ ตรวจสอบ {CHECKED}
          </p>
        </>
      }
      main={{ href: SHUTTLE_URL, label: "ดูรถบัสสกีซัปโปโร / สนามบิน → ฟุราโนะบน Klook →" }}
      stats={[
        { label: "ถูกที่สุด", value: "รถบัสทางด่วน ¥2,700 3 ชั่วโมง" },
        { label: "เร็วที่สุด", value: "JR ผ่านทากิกาวะ ประมาณ 2 ชั่วโมง" },
        { label: "พาสรถไฟ", value: "Area Pass ¥11,000 / 4 วัน" },
        { label: "เดินทางจากสนามบินไปลานสกีโดยตรง", value: "Resort Liner ¥6,000" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ถ้าไม่มีพาส JR ให้นั่งรถบัสทางด่วน ค่าโดยสารไม่ถึงครึ่งของ JR และช้ากว่าประมาณ 1 ชั่วโมง ถ้ามี Sapporo-Furano Area Pass หรือ Hokkaido Rail Pass ให้นั่ง JR ผ่านทากิกาวะ หากนำอุปกรณ์สกีไปด้วย ให้จองรถบัสสกีที่จอดที่โรงแรมในรีสอร์ต
        </>
      }
      sections={[
        {
          label: "เปรียบเทียบ",
          title: "วิธีเดินทางจากซัปโปโรไปฟุราโนะมีอะไรบ้าง?",
          stay22: "furano",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>นั่งรถบัสทางด่วนของ Chuo Bus ถ้าต้องการค่าโดยสารถูกที่สุด หรือนั่งรถไฟ JR ผ่านทากิกาวะถ้าต้องการใช้เวลาน้อยที่สุด</strong>{" "}
              รถบัสราคา ¥2,700 ไม่ต้องเปลี่ยนรถ ส่วนรถไฟ JR ใช้เวลาประมาณ 2 ชั่วโมงโดยเปลี่ยนขบวน 1 ครั้ง และแพงกว่ารถบัส เว้นแต่จะใช้พาสรถไฟ ทั้งสองแบบวิ่งตลอดหน้าหนาว
            </p>
          ),
          table: {
            head: ["วิธี", "เวลา", "ค่าโดยสาร (ผู้ใหญ่ เที่ยวเดียว)", "ความถี่", "การให้บริการในฤดูหนาว"],
            rows: [
              ["สรุป", "เร็วที่สุด → JR ผ่านทากิกาวะ (ประมาณ 2 ชั่วโมง)", "ถูกที่สุด → รถบัสทางด่วน (¥2,700)", "มีเที่ยวรถมากที่สุด → รถบัส (วันละ 6 เที่ยว)", "Lavender Express วิ่งเฉพาะหน้าร้อน"],
              ["Chuo Bus Kosoku Furano (สถานีซัปโปโร → สถานีฟุราโนะ)", "3 ชั่วโมง (8:50 → 11:50 ตารางเวลาหน้าหนาวตั้งแต่ 11 ธ.ค.)", "¥2,700 (ไป-กลับ ¥5,100) จ่ายตอนลงจากรถ ใช้บัตร IC ได้", "วันละ 6 เที่ยว 8:50–17:20", "ให้บริการ ไม่ต้องจองล่วงหน้า"],
              ["JR ผ่านทากิกาวะ: Lilac / Kamui + รถไฟท้องถิ่นสายเนมูโระ (Nemuro Line)", "ประมาณ 2 ชั่วโมง (เส้นทางหน้าหนาวของ JR: ฟุราโนะ 11:20 → ซัปโปโร 13:25)", "ประมาณ ¥4,760 (ค่าโดยสาร ¥3,080 + ค่าระบุที่นั่งถึงทากิกาวะ ¥1,680)", "ขึ้นอยู่กับเวลาของรถไฟท้องถิ่น โปรดดูตารางเวลา JR", "วิ่ง"],
              ["JR ผ่านอาซาฮิกาวะ: Lilac / Kamui + รถไฟท้องถิ่นสายฟุราโนะ (Furano Line)", "ประมาณ 2 ชั่วโมง 45 นาที (ซัปโปโร 10:00 → อาซาฮิกาวะ 11:25 → รถไฟท้องถิ่น)", "¥6,760 (JR Hokkaido: ไป-กลับ ¥13,520)", "ขึ้นอยู่กับเวลาของรถไฟท้องถิ่น โปรดดูตารางเวลา JR", "วิ่ง"],
              ["Furano Lavender Express (ไม่ต้องเปลี่ยนขบวน)", "ประมาณ 2 ชั่วโมง", "¥5,440", "ตามฤดูกาล", "งดเดินรถ: วิ่งเฉพาะหน้าร้อน"],
              ["Hokkaido Resort Liner (สนามบินนิวชิโตเสะ → ฟุราโนะ)", "รถบัสสกีแบบจองล่วงหน้าไปโรงแรมในรีสอร์ต", "¥6,000", "ทุกวัน 1 ธ.ค. 2026–30 มี.ค. 2027", "เฉพาะหน้าหนาว"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด {CHECKED} (รถบัส: {BUS_CHECKED}) {src(BUS_URL, "Chuo Bus, ตารางเวลาและค่าโดยสาร Kosoku Furano")};{" "}
                {src(JRH_FARE_URL, "JR Hokkaido, ตารางค่าโดยสารเส้นทางหลัก")};{" "}
                {src(JRH_FURANO_URL, "JR Hokkaido, ฟุราโนะและบิเอะ (ไป-กลับผ่านอาซาฮิกาวะ ¥13,520)")};{" "}
                {src(JRH_WINTER_ROUTE_URL, "JR Hokkaido, เส้นทางหน้าหนาวไปฟุราโนะ")};{" "}
                {src(JRH_FARE_PDF, "JR Hokkaido, ค่าโดยสารและค่าธรรมเนียมรถไฟด่วนพิเศษ (PDF)")} JR Hokkaido ไม่ได้ประกาศค่าโดยสารรวมสำหรับเส้นทางผ่านทากิกาวะ ¥3,080 คือค่าโดยสารพื้นฐานซัปโปโร–ฟุราโนะที่รวมอยู่ในราคาตั๋ว Lavender Express (¥5,440 หักค่าธรรมเนียมรถไฟด่วนพิเศษ ¥2,360) และ ¥1,680 คือค่าธรรมเนียมรถไฟด่วนพิเศษแบบระบุที่นั่งถึงทากิกาวะ
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "รถบัสรับส่งไปลานสกีฟุราโนะ →" },
            { href: AREA_PASS_URL, label: "Sapporo-Furano Area Pass (4 วัน) →" },
            { href: ESIM_URL, label: "eSIM ญี่ปุ่นสำหรับแอปรถบัสและรถไฟ →" },
          ],
        },
        {
          label: "รถบัส",
          title: "มีรถบัสตรงจากซัปโปโรไปฟุราโนะไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>มี Chuo Bus Kosoku Furano ออกจากสถานีซัปโปโรวันละ 6 เที่ยว</strong> ตามตารางเวลาหน้าหนาว (ตั้งแต่ 11 ธันวาคม) เที่ยว 8:50 ผ่านอากาบิระและอาชิเบ็ตสึ ถึงสถานีฟุราโนะ 11:50 เที่ยวสุดท้ายออก 17:20 ไม่ต้องจองล่วงหน้า ขึ้นรถที่จุดขึ้นรถบัสบริเวณสถานีซัปโปโร แล้วจ่าย ¥2,700 (หรือแตะบัตร IC) ตอนลงจากรถ บนรถมีห้องน้ำและ Wi-Fi ฟรี เก็บสัมภาระใบใหญ่ไว้ในช่องเก็บสัมภาระใต้ท้องรถได้ หากจะไปโรงแรมในสกีรีสอร์ตแทนตัวเมือง รถบัสสกีแบบจองล่วงหน้าจะจอดที่รีสอร์ต
            </p>
          ),
          table: {
            head: ["รถบัส", "ต้นทาง", "ปลายทาง", "ค่าโดยสาร", "การจอง"],
            rows: [
              ["สรุป: รถบัส Kosoku Furano ไม่ต้องจองล่วงหน้า", "สถานีซัปโปโร วันละ 6 เที่ยว", "สถานีฟุราโนะ 3 ชั่วโมง", "¥2,700", "ไม่ต้องจอง จ่ายตอนลงจากรถ"],
              ["Hokkaido Resort Liner", "สนามบินนิวชิโตเสะ", "โรงแรมในสกีรีสอร์ตฟุราโนะ", "¥6,000", "ต้องจอง ทุกวัน 1 ธ.ค.–30 มี.ค."],
              ["Powder Belt Liner", "โทมามุ", "New Furano Prince Hotel / ฟุราโนะ", "¥5,500", "ต้องจอง ทุกวัน 2 ธ.ค.–30 มี.ค."],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด {BUS_CHECKED} {src(BUS_URL, "Chuo Bus, Kosoku Furano")};{" "}
                {src(TOMAMU_BUS_URL, "โฮชิโนะ รีสอร์ท โทมามุ, Resort Liner หน้าหนาว 2026-27")} ข้อมูลค่าโดยสาร Resort Liner จากสนามบินอ้างอิงจาก<Link href="/th/guides/transport/new-chitose-airport-to-sapporo" style={{ color: "var(--text-muted)" }}>คู่มือสนามบินนิวชิโตเสะไปซัปโปโร</Link>ซึ่งตรวจสอบซ้ำในวันเดียวกัน
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "จองรถบัสรับส่งไปลานสกีฟุราโนะ →" },
            { href: SKI_BUS_URL, label: "รถบัสสกีซัปโปโร ⇔ ฟุราโนะ + บัตรลิฟต์สกี →" },
          ],
        },
        {
          label: "พาสรถไฟ",
          title: "ใช้พาส JR Hokkaido ไปฟุราโนะได้ไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>ได้ พาสของ JR Hokkaido ทั้งสองแบบใช้กับรถไฟไปฟุราโนะได้ทั้งสองเส้นทาง แต่ใช้กับรถบัสไม่ได้</strong>{" "}
              Sapporo-Furano Area Pass 4 วัน (ซื้อล่วงหน้า ¥11,000) ถูกกว่าค่าโดยสารไป-กลับผ่านอาซาฮิกาวะ 1 รอบ (¥13,520) และใช้กับรถไฟสนามบินได้ด้วย ส่วน Hokkaido Rail Pass (5 วัน ¥22,000) จะคุ้มก็ต่อเมื่อเดินทางไกลกว่านั้นภายในระยะเวลาที่พาสใช้ได้ ไปฮาโกดาเตะหรือฮอกไกโดตะวันออก โทมามุอยู่นอกพื้นที่ของ Area Pass ตารางเปรียบเทียบความคุ้มค่า จุดแลกพาส และทางเลือกรถบัสอยู่ในคู่มือ{" "}
              <Link href="/th/guides/transport/sapporo-furano-area-pass" style={linkStyle}>Sapporo-Furano Area Pass</Link>{" "}
              และ<Link href="/th/guides/transport/hokkaido-rail-pass" style={linkStyle}>คู่มือ Hokkaido Rail Pass</Link>
            </p>
          ),
          table: {
            head: ["ตั๋ว", "ราคา (ผู้ใหญ่)", "ใช้กับซัปโปโร → ฟุราโนะได้ไหม?"],
            rows: [
              ["สรุป: Sapporo-Furano Area Pass 4 วัน", "ซื้อล่วงหน้า ¥11,000 / ซื้อที่สถานี ¥12,000", "ใช้ได้กับรถไฟ JR ทั้งสองเส้นทาง แต่ใช้กับรถบัสไม่ได้"],
              ["Hokkaido Rail Pass 5 วัน", "¥22,000", "ใช้ได้กับรถไฟ JR ทั้งสองเส้นทาง แต่ใช้กับรถบัสไม่ได้"],
              ["ตั๋ว JR เที่ยวเดียวผ่านอาซาฮิกาวะ", "¥6,760 (ไป-กลับ ¥13,520)", "—"],
              ["รถบัสทางด่วน", "¥2,700", "ไม่ต้องใช้พาส"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด {CHECKED} {src(JRH_PASS_URL, "JR Hokkaido, พาสรถไฟ")};{" "}
                {src(JRH_FURANO_URL, "JR Hokkaido, ฟุราโนะและบิเอะ")}
              </>
            ),
          },
          ctas: [
            { href: AREA_PASS_URL, label: "Sapporo-Furano Area Pass →" },
            { href: RAIL_PASS_URL, label: "Hokkaido Rail Pass →" },
          ],
        },
        {
          label: "ไปเช้าเย็นกลับ",
          title: "เที่ยวฟุราโนะจากซัปโปโรแบบไปเช้าเย็นกลับในฤดูหนาว ไปกับทัวร์หรือเที่ยวเอง?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>ถ้าอยากชมไฟประดับที่บ่อน้ำสีฟ้า (Blue Pond) ของบิเอะและเที่ยวฟุราโนะในวันเดียว ให้ไปกับทัวร์รถบัส ถ้าไปแค่ฟุราโนะ นั่งรถไฟก็พอ</strong>{" "}
              ทัวร์รถบัสที่แนะนำใน<Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>คู่มือทัวร์ฟุราโนะและบิเอะ (ภาษาอังกฤษ)</Link>ใช้เวลาประมาณ 10–11.6 ชั่วโมง นั่งรถประมาณ 2.5 ชั่วโมงต่อเที่ยว และไม่ต้องขับรถบนหิมะเอง ถ้าไปด้วยรถไฟ JR ตามแผนเที่ยวฤดูหนาวที่ JR Hokkaido แนะนำ จะถึงนากะฟุราโนะ (ฟาร์มโทมิตะ) 12:34 และฟุราโนะ 14:56 จากนั้นนั่ง Lavender-Bus ไป Ningle Terrace ที่ New Furano Prince Hotel (17 นาที) โดยแผนเที่ยวที่ JR แนะนำให้พักที่ฟุราโนะ 1 คืน ถ้าไปเล่นสกี ให้นั่งรถบัสสกีที่รวมบัตรลิฟต์สกี ถ้าซื้อบัตรลิฟต์สกีอย่างเดียวราคา ¥9,000 (ดู
              <Link href="/th/guides/attractions/furano-lift-ticket" style={linkStyle}>ราคาบัตรลิฟต์สกีฟุราโนะ</Link>)
            </p>
          ),
          table: {
            head: ["แผน", "เวลา", "เหมาะกับ"],
            rows: [
              ["สรุป: ทัวร์รถบัสถ้าจะเที่ยวฟุราโนะ + บิเอะในวันเดียว", "ประมาณ 10–11.6 ชั่วโมง ทัวร์ชมไฟประดับกลับถึงประมาณ 20:30", "ชมไฟประดับที่บ่อน้ำสีฟ้า ไม่ต้องขับรถบนหิมะ"],
              ["เที่ยวเองด้วยรถไฟ JR (เส้นทางหน้าหนาวของ JR Hokkaido)", "ซัปโปโร 10:00 → นากะฟุราโนะ 12:34 → ฟุราโนะ 14:56", "ฟาร์มโทมิตะและ Ningle Terrace โดยค้างที่ฟุราโนะ 1 คืน"],
              ["รถบัสสกีรวมบัตรลิฟต์สกี", "ไป-กลับจากซัปโปโร", "เล่นสกีที่ลานสกีฟุราโนะ 1 วัน"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด {CHECKED} {src(JRH_WINTER_ROUTE_URL, "JR Hokkaido, เส้นทางหน้าหนาวไปฟุราโนะ")} เวลาทัวร์นำมาจากหน้า Klook ที่เปรียบเทียบไว้ในคู่มือทัวร์ฟุราโนะและบิเอะ (ภาษาอังกฤษ)
              </>
            ),
          },
          ctas: [
            { href: ILLUMINATION_TOUR_URL, label: "ทัวร์ชมไฟประดับหน้าหนาว ฟุราโนะและบิเอะ →" },
            { href: DAY_TOUR_URL, label: "ทัวร์หน้าหนาวไปเช้าเย็นกลับ ฟุราโนะและบิเอะ →" },
            { href: HOTELS_URL, label: "โรงแรมในฟุราโนะ →" },
          ],
        },
      ]}
      sameDay={{
        heading: "จองไปพร้อมกับการเดินทางไปฟุราโนะ",
        intro: "รถบัสสกี ทัวร์หน้าหนาว พาส และที่พัก เป็นรายการที่จองเต็มเร็วที่สุดสำหรับทริปฟุราโนะในเดือนมกราคมและกุมภาพันธ์",
        tours: [
          withKlookLocale(furanoSkiBusLiftTicket, LOCALE, {
            title: "รถบัสสกีไปฟุราโนะจากซัปโปโร + บัตรลิฟต์สกี",
            desc: "Hokkaido Ski Bus ไป-กลับระหว่างซัปโปโรกับฟุราโนะ รับบัตรลิฟต์สกีบนรถบัส",
          }),
          withKlookLocale(furanoBieiWinterIlluminationTour, LOCALE, {
            title: "ทัวร์ไปเช้าเย็นกลับ ฟุราโนะและบิเอะ เส้นทางชมไฟประดับหน้าหนาว",
            desc: "ประมาณ 10 ชั่วโมงจากซัปโปโร หน้าหนาวทัวร์จะไปจุดชมไฟประดับ หน้ารายละเอียดทัวร์แจ้งว่าทัวร์อาจปรับหรือยกเลิกได้เพราะสภาพอากาศหรืออุปกรณ์",
          }),
          withKlookLocale(jrHokkaidoRailPass, LOCALE, {
            title: "JR Hokkaido Rail Pass",
            desc: "พาสรถไฟ JR Hokkaido สำหรับเดินทางทั่วฮอกไกโด มีแบบใช้ต่อเนื่องและแบบเลือกวัน ควรเทียบราคาถ้าบินเข้านิวชิโตเสะและเดินทางเฉพาะในฮอกไกโด โดยไม่เดินทางต่อไปเกาะฮอนชู",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          วางแผนเที่ยวพื้นที่อื่นของฮอกไกโดด้วยไหม?{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)</Link>{" "}
          มีแผนเที่ยวสวนสัตว์อาซาฮิยามะและบิเอะ 1 วันโดยใช้เส้นทางรถไฟเดียวกัน และ{" "}
          <Link href="/th/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>เที่ยวฮอกไกโด 7 วัน</Link>{" "}
          พักที่ฟุราโนะในช่วงที่เที่ยวพื้นที่ตอนในของฮอกไกโด ถ้าเพิ่งเดินทางถึง{" "}
          <Link href="/th/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>สนามบินนิวชิโตเสะ ไปซัปโปโร</Link>{" "}
          ใช้เวลา 37 นาทีด้วย Rapid Airport จากฟุราโนะ นั่ง Powder Belt Liner (¥5,500) ไปโทมามุและ{" "}
          <Link href="/th/guides/attractions/tomamu-ice-village" style={linkStyle}>หมู่บ้านน้ำแข็ง โทมามุ</Link>ได้
        </p>
      }
      faq={[
        {
          q: "วิธีเดินทางจากซัปโปโรไปฟุราโนะมีอะไรบ้าง?",
          a: `นั่งรถบัสสาย Kosoku Furano ของ Chuo Bus จากสถานีซัปโปโร (หน้าหนาววันละ 6 เที่ยว 3 ชั่วโมง ¥2,700 ไม่ต้องจอง) หรือรถไฟ JR: ผ่านทากิกาวะประมาณ 2 ชั่วโมง (นั่งรถไฟด่วนพิเศษไปลงที่ทากิกาวะ แล้วเปลี่ยนขบวนเป็นรถไฟท้องถิ่น ประมาณ ¥4,760) หรือผ่านอาซาฮิกาวะประมาณ 2 ชั่วโมง 45 นาที (¥6,760) ตรวจสอบ ${BUS_CHECKED}`,
        },
        {
          q: "มีรถบัสตรงจากซัปโปโรไปฟุราโนะไหม?",
          a: "มี Kosoku Furano วิ่งจากสถานีซัปโปโรไปสถานีฟุราโนะวันละ 6 เที่ยว ระหว่าง 8:50–17:20 ตามตารางเวลาหน้าหนาว (ตั้งแต่ 11 ธันวาคม) ใช้เวลา 3 ชั่วโมง ราคา ¥2,700 จ่ายตอนลงจากรถหรือแตะบัตร IC ไม่ต้องจอง ในหน้าหนาวยังมีรถบัสสกีแบบจองล่วงหน้าไปโรงแรมในรีสอร์ตฟุราโนะ รวมถึง Hokkaido Resort Liner จากสนามบินนิวชิโตเสะ (¥6,000)",
        },
        {
          q: "ใช้พาส JR Hokkaido ไปฟุราโนะได้ไหม?",
          a: "ได้ Sapporo-Furano Area Pass (4 วัน ¥11,000 เมื่อซื้อล่วงหน้า) และ Hokkaido Rail Pass (5 วัน ¥22,000) ใช้กับรถไฟ JR ไปฟุราโนะได้ทั้งทางทากิกาวะและอาซาฮิกาวะ แต่ใช้กับ Chuo Bus ไม่ได้ทั้งสองแบบ การนั่ง JR ไป-กลับผ่านอาซาฮิกาวะ 1 รอบราคา ¥13,520 ดังนั้น Area Pass คุ้มแม้เดินทางไป-กลับเพียงครั้งเดียว",
        },
        {
          q: "Furano Lavender Express วิ่งในหน้าหนาวไหม?",
          a: "ไม่วิ่ง JR Hokkaido ระบุว่า Furano Lavender Express ที่ไม่ต้องเปลี่ยนขบวน (¥5,440) วิ่งเฉพาะหน้าร้อน ช่วงธันวาคมถึงมีนาคม รถไฟ JR ไปทางทากิกาวะหรืออาซาฮิกาวะโดยเปลี่ยนขบวน 1 ครั้ง",
        },
        {
          q: "ไปฟุราโนะแบบไปเช้าเย็นกลับจากซัปโปโรในหน้าหนาวคุ้มไหม?",
          a: "คุ้ม ถ้าไปกับทัวร์รถบัสหรือไปเล่นสกี ทัวร์รถบัสใช้เวลาประมาณ 10–11.6 ชั่วโมงและได้ชมไฟประดับที่บ่อน้ำสีฟ้าของบิเอะด้วย ส่วนรถบัสสกีรวมบัตรลิฟต์สกีแล้ว ถ้าไปด้วยรถไฟ แผนเที่ยวฤดูหนาวที่ JR Hokkaido แนะนำให้พักที่ฟุราโนะ 1 คืน",
        },
      ]}
      related={[
        { href: "/th/guides/transport/sapporo-furano-area-pass", title: "Sapporo-Furano Area Pass ราคา ¥11,000 4 วัน คุ้มไหม 2026" },
        { href: "/guides/attractions/furano-biei-tour", title: "ทัวร์ฟุราโนะและบิเอะ (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/furano-lift-ticket", title: "ลานสกีฟุราโนะ (Furano) บัตรลิฟต์สกี ราคา 2026-27: รายวัน กลางคืน และรถบัส" },
        { href: "/th/guides/transport/hokkaido-rail-pass", title: "JR Hokkaido Rail Pass 2026: ราคา 5 วัน ¥22,000 คุ้มไหม" },
        { href: "/th/guides/attractions/tomamu-ice-village", title: "หมู่บ้านน้ำแข็ง โทมามุ (Ice Village) 2026-27: วันเปิด เวลา และวิธีเดินทาง" },
      ]}
      banner={{
        title: "ซัปโปโรไปฟุราโนะในหน้าหนาว",
        desc: "รถบัสไปลานสกีที่จอดถึงโรงแรมในรีสอร์ต หรือรถบัสทางด่วนเข้าตัวเมืองที่ไม่ต้องจองล่วงหน้า",
        label: "ดูรถบัสรับส่งไปลานสกีฟุราโนะ →",
      }}
    />
  );
}
