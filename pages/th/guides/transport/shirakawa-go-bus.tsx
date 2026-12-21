import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  hokurikuArchPass,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoLineBusTicket,
  shirakawagoLightUpTakayamaDayTour,
  takayamaShirakawagoOneDayBusTour,
} from "../../../../lib/klook-links";
import { jrTakayamaHokurikuAreaPass, takayamaShirakawagoHighwayBusTicket } from "../../../../lib/klook-links-a35";

// Thai edition of /guides/transport/shirakawa-go-bus, as of 2026-12-22 (task jtk-20261222-TR02).
// Same answer, stats, verdict, five sections (two tables), CTAs, same-day cards, links, five FAQ, related
// cards and banner as the English page, in the same order. Every fare, time, date and source is the English
// page's (Nohi Bus, Hokutetsu and light-up pages read 8 Dec 2026); nothing added and no first-hand claims.
// Title term: รถบัสไปชิราคาวาโกะ, with คานาซาว่า, ทาคายาม่า and ตารางเวลา (task search terms; the body keeps
// the site's usual คานาซาวะ / ทาคายามะ). Company names in Latin as on the Thai shirakawago-winter-light-up
// page (Nohi Bus, Hokutetsu, Meitetsu). "Non-reserved" runs are เที่ยวที่ไม่ต้องจอง (not JR แบบไม่ระบุที่นั่ง);
// the lights are ชมไฟประดับ. Klook ad id: the spare list in data/klook-adids.json was empty on 22 Dec 2026,
// so the page publishes on the ?aid=119070 fallback.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/shirakawa-go-bus";
const CHECKED_ISO = "2026-12-08";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const HOKUTETSU = "https://www.hokutetsu.co.jp/highway-bus/takayama/";
const HOKUTETSU_NAGOYA = "https://www.hokutetsu.co.jp/highway-bus/shirakawa/";
const DEC_TIMETABLE = "https://www.nouhibus.co.jp/261020-2/";
const LIGHTUP_NOHI = "https://www.nouhibus.co.jp/shirakawa_lightup_2027en/";
const LIGHTUP_HOKUTETSU = "https://www.hokutetsu.co.jp/news/shirakawago-lightup2027/";
const JRPASS = "https://japanrailpass.net/en/about_jrp/route/";

const BUS_URL = klookFor(takayamaShirakawagoHighwayBusTicket.url, LOCALE);
const LINE_URL = klookFor(shirakawagoLineBusTicket.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const TAKAYAMA_TOUR_URL = klookFor(takayamaShirakawagoOneDayBusTour.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const LIGHTUP_TOUR_URL = klookFor(shirakawagoLightUpTakayamaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

const bookCtas = [
  { href: BUS_URL, label: "ดูรถบัสทาคายามะ–ชิราคาวาโกะแบบต้องจองบน Klook →" },
  { href: LINE_URL, label: "ดูตั๋วสาย Shirakawa-go Line เที่ยวที่ไม่ต้องจองบน Klook →" },
  { href: KANAZAWA_TOUR_URL, label: "ดูทัวร์ชิราคาวาโกะจากคานาซาวะบน Klook →" },
  { href: TAKAYAMA_TOUR_URL, label: "ดูทัวร์ชิราคาวาโกะจากทาคายามะบน Klook →" },
  { href: TAKAYAMA_PASS_URL, label: "Takayama-Hokuriku Area Pass (รวมรถบัส) →" },
  { href: ARCH_URL, label: "Hokuriku Arch Pass (รถไฟโตเกียว–คานาซาวะ) →" },
  { href: ESIM_URL, label: "ดู eSIM ญี่ปุ่นบน Klook →" },
];

export default function ThShirakawaGoBusPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="รถบัสไปชิราคาวาโกะ"
      title="รถบัสไปชิราคาวาโกะ 2026: ตารางเวลาและราคาจากคานาซาว่า ทาคายาม่า"
      description="รถบัสไปชิราคาวาโกะจากคานาซาว่า ¥2,900 75–85 นาที วันละ 11 เที่ยว ต้องจองทุกเที่ยว จากทาคายาม่า ¥2,900 ประมาณ 50 นาที วิธีจองรถบัส JR Pass และรถบัสชมไฟประดับ"
      h1="รถบัสไปชิราคาวาโกะ 2026: ตารางเวลาและราคาจากคานาซาว่า ทาคายาม่า"
      subtitle="รถบัสทางด่วนจากคานาซาวะและทาคายามะไปชิราคาวาโกะ: ราคาตั้งแต่ 1 ธันวาคม 2026 เวลาเดินทาง จำนวนเที่ยวต่อวัน วิธีจองรถบัส และสิ่งที่เปลี่ยนไปในคืนชมไฟประดับเดือนมกราคม 2027"
      badges={[`ตรวจสอบเมื่อ ${CHECKED}`, "¥2,900 จากคานาซาวะหรือทาคายามะ", "รถบัสจากคานาซาวะ: ต้องจองทุกเที่ยว"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            รถบัสจากคานาซาวะไปชิราคาวาโกะราคา <strong>¥2,900 เที่ยวเดียว ใช้เวลา 75–85 นาที</strong> มีวันละ 11 เที่ยว และต้องจองที่นั่งล่วงหน้าทุกที่นั่ง จากทาคายามะก็ราคา{" "}
            <strong>¥2,900 ใช้เวลาประมาณ 50 นาที</strong> มีวันละ 16 เที่ยวไป-กลับ บางเที่ยวต้องจอง ส่วนที่เหลือเป็นเที่ยวที่ไม่ต้องจอง
          </p>
          <p className={styles.bodyText}>
            หน้าหนาว หิมะและแถวรถที่รอเข้าลานจอดรถของหมู่บ้านอาจทำให้รถบัสล่าช้า 2 ชั่วโมงขึ้นไป ในคืนชมไฟประดับ (11, 17, 24 และ 31 มกราคม 2027) รถบัสเที่ยวสุดท้ายออกจากหมู่บ้านเวลา 17:30–17:55 น. ก่อนไฟประดับจะปิดเวลา 19:30 น. ขากลับจึงต้องใช้รถบัสชมไฟประดับ ตรวจสอบข้อมูลจาก{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>Nohi Bus</a> และ{" "}
            <a href={HOKUTETSU} target="_blank" rel="noopener" style={linkStyle}>Hokutetsu</a> เมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "ดูรถบัสทาคายามะ–ชิราคาวาโกะบน Klook →" }}
      stats={[
        { label: "คานาซาวะ ⇄ ชิราคาวาโกะ", value: "¥2,900 · 75–85 นาที" },
        { label: "ทาคายามะ ⇄ ชิราคาวาโกะ", value: "¥2,900 · ประมาณ 50 นาที" },
        { label: "จำนวนเที่ยว (คานาซาวะ)", value: "วันละ 11 เที่ยว ต้องจองทุกเที่ยว" },
        { label: "เที่ยวสุดท้ายจากหมู่บ้าน", value: "ไปทาคายามะ 17:30 · ไปคานาซาวะ 17:55" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ถ้าออกจากคานาซาวะ ให้จองที่นั่งล่วงหน้าได้สูงสุด 1 เดือนผ่าน Japan Bus Online หรือ Hokutetsu ถ้าออกจากทาคายามะ ให้จองเที่ยวที่ต้องจอง หรือขึ้นเที่ยวที่ไม่ต้องจองด้วยตั๋วบนมือถือ ถ้าจะไปงานชมไฟประดับ ให้จองรถบัสชมไฟประดับหรือทัวร์แทน
        </>
      }
      sections={[
        {
          label: "ตารางเวลาและราคา",
          title: "นั่งรถบัสจากคานาซาวะไปชิราคาวาโกะอย่างไร?",
          stay22: "takayama",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ขึ้นรถบัสทางด่วนที่ทางออกฝั่งตะวันตกของสถานีคานาซาวะ (จุดขึ้นรถหมายเลข 4) ราคา ¥2,900 เที่ยวเดียว ใช้เวลา 75–85 นาที เที่ยวแรก 8:00 น. เที่ยวสุดท้าย 16:00 น. สายทาคายามะมี Hokutetsu และ Nohi Bus วิ่งวันละ 9 เที่ยว และสายนาโกย่ามี Hokutetsu และ Meitetsu วิ่งเพิ่มอีก 2 เที่ยว ทุกเที่ยวต้องจองล่วงหน้า
            </p>
          ),
          table: {
            head: ["เส้นทาง (เที่ยวเดียว)", "ราคาผู้ใหญ่", "เวลาเดินทาง", "เที่ยวต่อวัน", "วิธีจอง"],
            rows: [
              ["สรุป: คานาซาวะหรือทาคายามะ → ชิราคาวาโกะ", "¥2,900", "75–85 นาที / ประมาณ 50 นาที", "11 / 16", "คานาซาวะ: ต้องจอง ทาคายามะ: บางเที่ยวต้องจอง"],
              ["สถานีคานาซาวะ → ชิราคาวาโกะ", "¥2,900", "75–85 นาที", "11 เที่ยว (8:00–16:00)", "ต้องจอง: Japan Bus Online เว็บไซต์ Hokutetsu หรือโทร 076-234-0123"],
              ["ชิราคาวาโกะ → สถานีคานาซาวะ", "¥2,900", "75–85 นาที", "11 เที่ยว (เที่ยวสุดท้าย 17:55)", "ต้องจอง เปิดจองล่วงหน้า 1 เดือน"],
              ["ศูนย์รถบัส Nohi Bus ทาคายามะ → ชิราคาวาโกะ", "¥2,900", "ประมาณ 50 นาที", "16 เที่ยวไป-กลับ", "เที่ยวที่ต้องจองจองออนไลน์ เที่ยวที่ไม่ต้องจองใช้ตั๋วบนมือถือของ Nohi Bus หรือ Klook"],
              ["ชิราคาวาโกะ → ทาคายามะ", "¥2,900", "ประมาณ 50–70 นาที", "เที่ยวสุดท้าย 17:30 (ถึง 18:35)", "เหมือนข้างบน"],
              ["ทาคายามะ → คานาซาวะ (สายตรง เริ่ม 1 ธ.ค. 2026)", "¥4,400", "2 ชั่วโมง (9:10 → 11:10)", "ขาละ 1 เที่ยว", "ต้องจอง ไม่จอดที่ชิราคาวาโกะ"],
              ["ชิราคาวาโกะ → โทยามะ / ทากาโอกะ", "¥2,400 / ¥2,200", "ดูตารางเวลา", "3 / 5", "ส่วนใหญ่ต้องจอง"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED_ISO} ที่มา: {ext(OFFICIAL, "ตารางเวลาและราคา Nohi Bus")},{" "}
                {ext(DEC_TIMETABLE, "การเปลี่ยนตารางเวลา Nohi Bus วันที่ 1 ธันวาคม 2026")},{" "}
                {ext(HOKUTETSU, "Hokutetsu สายชิราคาวาโกะ–ทาคายามะ")} และ{" "}
                {ext(HOKUTETSU_NAGOYA, "Hokutetsu สายชิราคาวาโกะ–นาโกย่า")} Nohi Bus ปรับราคาคานาซาวะ–ชิราคาวาโกะเป็น ¥2,900 ตั้งแต่ 1 ธันวาคม 2026 แต่ตารางราคาของ Hokutetsu ยังแสดง ¥2,800 เด็กอายุต่ำกว่า 6 ปีนั่งฟรีถ้าไม่ใช้ที่นั่ง (ผู้ใหญ่ 1 คนต่อเด็ก 1 คน)
              </>
            ),
          },
        },
        {
          label: "การจอง",
          title: "ต้องจองรถบัสไปชิราคาวาโกะไหม?",
          body: (
            <>
              <p className={styles.bodyText}>
                ถ้าออกจากคานาซาวะ ต้องจอง รถบัสทุกเที่ยวระหว่างคานาซาวะและชิราคาวาโกะเป็นแบบระบุที่นั่ง และเปิดขายตั้งแต่วันที่เดียวกันของเดือนก่อนวันเดินทาง จองรถบัสได้ที่{" "}
                <a href="https://www.japanbusonline.com/" target="_blank" rel="noopener" style={linkStyle}>Japan Bus Online</a>{" "}
                (เว็บไซต์จองภาษาอังกฤษที่ Nohi Bus ลิงก์ไป ส่วน Hokutetsu ลิงก์ไปเว็บไซต์ภาษาญี่ปุ่น Hassha Orai Net) หรือโทรหา Hokutetsu (076-234-0123 เวลา 8:00–18:00 น.) การจองที่ยังไม่ชำระเงินจะถูกยกเลิกอัตโนมัติเมื่อถึงกำหนดชำระ
              </p>
              <p className={styles.bodyText}>
                ถ้าออกจากทาคายามะ เฉพาะเที่ยวที่มีเครื่องหมาย R ในตารางเวลาเท่านั้นที่ต้องจอง ส่วนเที่ยวอื่นเป็นเที่ยวที่ไม่ต้องจอง ขึ้นตามลำดับคิว และ Nohi Bus มีตั๋วบนมือถือสำหรับเที่ยวเหล่านี้ บน Klook ซื้อได้ทั้งที่นั่งรถบัสทางด่วนแบบต้องจอง และตั๋วสาย Shirakawa-go Line สำหรับเที่ยวที่ไม่ต้องจอง Takayama-Hokuriku Area Pass ใช้กับรถบัสเหล่านี้ได้ แต่เที่ยวที่ต้องจองยังต้องจองที่นั่งแยก
              </p>
            </>
          ),
          ctas: bookCtas,
        },
        {
          label: "JR Pass",
          title: "ใช้ JR Pass กับรถบัสทาคายามะ–ชิราคาวาโกะได้ไหม?",
          body: (
            <>
              <p className={styles.bodyText}>
                ไม่ได้ JR Pass แบบทั่วประเทศใช้ได้เฉพาะรถบัสประจำทางในท้องถิ่นของ JR ใช้กับรถบัสทางด่วนไม่ได้ และรถบัสไปชิราคาวาโกะให้บริการโดย Nohi Bus, Hokutetsu และบริษัทอื่นที่ไม่ใช่ JR จึงต้องจ่าย ¥2,900 ต่อเที่ยว Hokuriku Arch Pass ใช้ได้เฉพาะรถไฟเช่นกัน และ{" "}
                <Link href="/th/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>Kansai-Hokuriku Area Pass</Link>{" "}
                ก็เช่นกัน ใช้เดินทางจากโอซาก้าหรือเกียวโตไปคานาซาวะได้ แต่ใช้ขึ้นรถบัสไม่ได้ พาสที่รวมรถบัสคือ{" "}
                <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>Takayama-Hokuriku Area Pass (ภาษาอังกฤษ)</Link>{" "}
                (¥19,800 สำหรับ 5 วัน) ซึ่งใช้กับรถบัสระหว่างทาคายามะ ชิราคาวาโกะ คานาซาวะ และโทยามะได้
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                ตรวจสอบล่าสุด: {CHECKED_ISO} ที่มา: {ext(JRPASS, "ขอบเขตการใช้งาน JAPAN RAIL PASS")}
              </p>
            </>
          ),
        },
        {
          label: "ชมไฟประดับ 2027",
          title: "ไปงานชมไฟประดับหน้าหนาว ใช้รถบัสหรือทัวร์?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ใช้รถบัสชมไฟประดับหรือทัวร์ งานชมไฟประดับวันที่ 11, 17, 24 และ 31 มกราคม 2027 จัดเวลา 17:30–19:30 น. และต้องมีบัตรเข้างานล่วงหน้า ยังไม่มีประกาศเพิ่มเที่ยวรถบัสประจำทาง และ Nohi Bus แจ้งว่าไม่มีรถบัสประจำทางกลับทาคายามะหลังงานจบ
            </p>
          ),
          table: {
            head: ["ตัวเลือก (คืนชมไฟประดับ)", "ราคา", "เวลา", "การจอง"],
            rows: [
              ["สรุป: จองรถบัสชมไฟประดับหรือทัวร์", "เริ่มต้น ¥13,000 (ทาคายามะ)", "กลับในคืนเดียวกัน", "จองออนไลน์ ที่นั่งมีจำนวนจำกัด"],
              ["รถบัสชมไฟประดับของ Nohi Bus จากทาคายามะ (A / C / B รวมจุดชมวิว)", "¥13,000 / ¥14,000 / ¥16,000", "ออก 14:40–15:40 กลับถึง 20:20–20:45", "จองทางเว็บไซต์เท่านั้น สูงสุด 6 คนต่อการจอง ไม่มีรายชื่อสำรอง"],
              ["รถบัสชมไฟประดับของ Hokutetsu จากคานาซาวะ (รวมบัตรจุดชมวิว)", "¥18,500 (เด็ก ¥16,500)", "14:30 → 21:50 อยู่ในหมู่บ้าน 3 ชั่วโมง 20 นาที", "เว็บไซต์หรือโทรศัพท์ สูงสุด 4 คนต่อการจอง"],
              ["รถบัสประจำทาง (เที่ยวกลางวันเท่านั้น)", "¥2,900", "เที่ยวสุดท้ายออก 17:30 (ไปทาคายามะ) และ 17:55 (ไปคานาซาวะ)", "ออกก่อนไฟประดับปิด เข้างานไม่ได้"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED_ISO} ที่มา: {ext(LIGHTUP_NOHI, "รถบัสชมไฟประดับ Nohi Bus 2027")} และ{" "}
                {ext(LIGHTUP_HOKUTETSU, "รถบัสชมไฟประดับ Hokutetsu 2027")} เปิดขายระหว่างวันที่ 13 ตุลาคม ถึง 2 พฤศจิกายน 2026 ที่นั่งที่ถูกยกเลิกจะกลับมาเปิดจองในหน้าจอง
              </>
            ),
          },
          ctas: [
            { href: LIGHTUP_TOUR_URL, label: "ดูทัวร์รถบัสชมไฟประดับจากทาคายามะบน Klook →" },
            { href: ESIM_URL, label: "ดู eSIM ญี่ปุ่นบน Klook →" },
          ],
        },
        {
          label: "หน้าหนาว",
          title: "รถบัสไปชิราคาวาโกะวิ่งในหน้าหนาวไหม?",
          body: (
            <p className={styles.bodyText}>
              วิ่งตลอดหน้าหนาวตามตารางเวลาเดิม Nohi Bus เตือนว่าหิมะ การปิดทางด่วน และแถวรถที่รอเข้าลานจอดรถของหมู่บ้าน อาจทำให้ทั้งเวลาถึงและเวลาออกของรถบัสล่าช้า 2 ชั่วโมงขึ้นไป จึงควรเผื่อเวลาก่อนต่อรถไฟหรือรถบัสคันอื่น ตั้งแต่ 29 ธันวาคมถึง 3 มกราคม รถบัสวิ่งตามตารางวันหยุดสุดสัปดาห์ และจุดขึ้นรถโกคายามะ สุกะนุมะ มีรถจอดเฉพาะเดือนเมษายนถึงพฤศจิกายน
            </p>
          ),
        },
      ]}
      sameDay={{
        heading: "ทริปเดียวกัน: ทาคายามะ ชิราคาวาโกะ และคานาซาวะ",
        intro: "ทัวร์มีไกด์จองครั้งเดียวได้ทั้งเส้นทาง ส่วนทัวร์ชมไฟประดับพาคุณกลับในคืนเดียวกัน",
        tours: [
          withKlookLocale(takayamaShirakawagoOneDayBusTour, LOCALE, {
            title: "ทัวร์รถบัสทาคายามะและชิราคาวาโกะ 1 วัน จากทาคายามะ",
            desc: "ทัวร์จากทาคายามะอีกรายการบน Klook สำหรับวันที่อยากเที่ยวหมู่บ้านและเมืองเก่าโดยไม่แวะโกคายามะ",
          }),
          withKlookLocale(shirakawagoLightUpTakayamaDayTour, LOCALE, {
            title: "ทัวร์รถบัสชมไฟประดับชิราคาวาโกะ 1 วัน จากทาคายามะ",
            desc: "ทัวร์ในวันชมไฟประดับหน้าหนาว ระยะเวลา 5–5.5 ชั่วโมงตามหน้ารายละเอียดทัวร์ เลือกเข้าพิพิธภัณฑ์กลางแจ้งหรือจุดชมวิวซากปราสาทโอกิมาจิได้",
          }),
          withKlookLocale(jrTakayamaHokurikuAreaPass, LOCALE, {
            title: "JR Takayama-Hokuriku Area Tourist Pass (5 วัน)",
            desc: "5 วันจากโอซาก้าหรือนาโกย่าไปทาคายามะ ชิราคาวาโกะ คานาซาวะ และโทยามะ รวมรถบัส Nohi Bus และรถบัส World Heritage ที่ผ่านชิราคาวาโกะ",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          ส่วนอื่นของทริป อ่าน{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>คู่มือทัวร์ทาคายามะและชิราคาวาโกะ (ภาษาอังกฤษ)</Link>{" "}
          <Link href="/th/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>คู่มือชมไฟประดับชิราคาวาโกะ 2027</Link>{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคานาซาวะ 2 วัน (ภาษาอังกฤษ)</Link>{" "}
          และ{" "}
          <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>Takayama-Hokuriku Area Pass (ภาษาอังกฤษ)</Link>{" "}
          ถ้าจะใส่รถบัสลงใน{" "}
          <Link href="/guides/attractions/takayama-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวทาคายามะ 3 วัน (ภาษาอังกฤษ)</Link>{" "}
          ดูแผนพร้อมเวลาที่ไปชิราคาวาโกะวันที่ 2 และไปคานาซาวะหรือนาโกย่าวันที่ 3 ถ้าเดินทางจากคานาซาวะในหน้าหนาวระหว่างทางจากโตเกียวไปโอซาก้า{" "}
          <Link href="/guides/attractions/hokuriku-winter-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคานาซาวะและชิราคาวาโกะหน้าหนาว 5 วัน (ภาษาอังกฤษ)</Link>{" "}
          จัดรถบัสไว้ในวันที่ 3 ถ้าจะไปเทือกเขาแอลป์ตอนเหนือในอีกวัน{" "}
          <Link href="/guides/attractions/shinhotaka-ropeway-tickets" hrefLang="en" style={linkStyle}>กระเช้าชินโฮตากะ (ภาษาอังกฤษ)</Link>{" "}
          ราคาผู้ใหญ่ไป-กลับ ¥3,800 มีกระเช้าทุก 30 นาที
        </p>
      }
      faq={[
        {
          q: "นั่งรถบัสจากคานาซาวะไปชิราคาวาโกะอย่างไร?",
          a: `ขึ้นรถบัสทางด่วนที่ทางออกฝั่งตะวันตกของสถานีคานาซาวะ ราคา ¥2,900 เที่ยวเดียว (ราคาของ Nohi Bus ตั้งแต่ 1 ธันวาคม 2026) ใช้เวลา 75–85 นาที วันละ 11 เที่ยวระหว่าง 8:00–16:00 น. ทุกที่นั่งต้องจอง ตรวจสอบเมื่อ ${CHECKED}`,
        },
        {
          q: "ต้องจองรถบัสไปชิราคาวาโกะไหม?",
          a: "ถ้าออกจากคานาซาวะ ต้องจอง รถบัสทุกเที่ยวต้องจองล่วงหน้า เปิดจองล่วงหน้า 1 เดือนผ่าน Japan Bus Online หรือโทรหา Hokutetsu ถ้าออกจากทาคายามะ เฉพาะเที่ยวที่มีเครื่องหมาย R เท่านั้นที่ต้องจอง ส่วนเที่ยวอื่นเป็นเที่ยวที่ไม่ต้องจอง",
        },
        {
          q: "รถบัสจากทาคายามะไปชิราคาวาโกะราคาเท่าไร?",
          a: "¥2,900 เที่ยวเดียว ตั้งแต่ 1 ธันวาคม 2026 ใช้เวลาประมาณ 50 นาที มีวันละ 16 เที่ยวไป-กลับ ทาคายามะไปคานาซาวะราคา ¥4,400",
        },
        {
          q: "ใช้ JR Pass กับรถบัสทาคายามะ–ชิราคาวาโกะได้ไหม?",
          a: "ไม่ได้ JR Pass ใช้ได้เฉพาะรถบัสประจำทางในท้องถิ่นของ JR และรถบัสไปชิราคาวาโกะให้บริการโดย Nohi Bus, Hokutetsu และบริษัทอื่นที่ไม่ใช่ JR แต่ Takayama-Hokuriku Area Pass ใช้กับรถบัสเหล่านี้ได้",
        },
        {
          q: "นั่งรถบัสประจำทางไปงานชมไฟประดับชิราคาวาโกะได้ไหม?",
          a: "ไปช่วงค่ำไม่ได้ รถบัสเที่ยวสุดท้ายออกจากหมู่บ้านเวลา 17:30 น. (ไปทาคายามะ) และ 17:55 น. (ไปคานาซาวะ) ก่อนไฟประดับจะปิดเวลา 19:30 น. และการเข้างานต้องมีบัตรล่วงหน้า ให้จองรถบัสชมไฟประดับจากทาคายามะหรือคานาซาวะ หรือทัวร์ชมไฟประดับ",
        },
      ]}
      related={[
        { href: "/guides/attractions/takayama-shirakawago-tour", title: "ทัวร์ทาคายามะและชิราคาวาโกะ (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/shirakawago-winter-light-up", title: "ชิราคาวาโกะ ไลท์อัพ 2027: วันงาน จองทัวร์" },
        { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "แผนเที่ยวคานาซาวะ 2 วัน (ภาษาอังกฤษ)" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "Takayama-Hokuriku Area Pass (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "ทาคายามะไปชิราคาวาโกะ",
        desc: "ที่นั่งรถบัสทางด่วนแบบต้องจอง เที่ยวเดียว",
        label: "ดูตั๋วรถบัสไปชิราคาวาโกะ →",
      }}
    />
  );
}
