import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  jrKansaiWideAreaPass,
  jrHarukaUrl,
  klookEsim,
  kinosakiCrabLunchDayTour,
  amanohashidateIneFullDayTour,
  himejiCastleKokoenGuidedTour,
  kobeBeefHarbourKitanoDayTour,
} from "../../../../lib/klook-links";
import { JRWEST_PASS_BASE } from "../../../../lib/jrwest-pass-facts";

// Thai edition of /guides/transport/kansai-wide-area-pass, as of 2026-12-11 (task jtk-20261211-TR03).
// Same answer, stats, verdict, six sections with six tables, CTAs, same-day cards, links, five FAQ,
// related cards and banner as the English page, in the same order. Every price, fare, date and source
// is the English page's (JR West kansai_wide page re-read 7 Dec 2026; fares read 3 Dec 2026); nothing
// added and no first-hand claims. Station names follow the th kansai-area-pass edition; pass and train
// names stay in Latin as there.
// Title term: Kansai WIDE Area Pass — Thai results keep the Latin name (JR West's Thai pass page
// westjr.co.jp/travel-information/th/tickets-passes/jrwest-rail-pass/kansai_wide/, gltjp.com/th
// "KANSAI WIDE AREA PASS"); no Thai transliteration such as พาสคันไซไวด์ appeared in the results.
// Klook ad id: the spare list in data/klook-adids.json was empty on 11 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/kansai-wide-area-pass";
const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FARES_CHECKED_ISO = "2026-12-03";
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_wide/`;
const MAP = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/kansai_wide_map.jpg";
const RULES_BOOK = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index15.html";
const SMARTEX = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KANSAI_AREA = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const HARUKA_ONE_WAY = "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/";

const PASS_URL = klookFor(jrKansaiWideAreaPass.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KINOSAKI_TOUR_URL = klookFor(kinosakiCrabLunchDayTour.url, LOCALE);
const AMANOHASHIDATE_TOUR_URL = klookFor(amanohashidateIneFullDayTour.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ThKansaiWideAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Kansai WIDE Area Pass"
      title="JR Kansai WIDE Area Pass 2026: ราคา แผนที่ และคุ้มไหม"
      description="JR Kansai WIDE Area Pass 2026: ผู้ใหญ่ ¥12,000 เด็ก ¥6,000 สำหรับ 5 วัน สถานีที่ใช้ได้ตั้งแต่โอกายามะถึงคิโนซากิ ชิราฮามะ และทาคามัตสึ และแผนการเดินทางแบบไหนที่คุ้ม"
      h1={<>JR Kansai WIDE Area Pass 2026: <br />ราคา แผนที่ และคุ้มไหม?</>}
      subtitle="สรุปพาส Kansai WIDE ในหน้าเดียว: ราคา 5 วัน พื้นที่ที่ใช้ได้ไกลแค่ไหน รถไฟขบวนไหนใช้ได้ และแผนการเดินทางที่ประหยัดได้มากกว่าราคาพาสถึงสองเท่า"
      badges={[`ตรวจสอบ ${CHECKED}`, "¥12,000 สำหรับ 5 วัน", "เฉพาะนักท่องเที่ยวต่างชาติ"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            JR Kansai WIDE Area Pass ราคา <strong>¥12,000 สำหรับผู้ใหญ่ และ ¥6,000 สำหรับเด็ก (6–11 ปี)</strong> ใช้ได้ <strong>5 วันติดต่อกัน</strong> (ตรวจสอบข้อมูลจาก JR West เมื่อ {CHECKED}) ใช้กับ JR รอบเกียวโต โอซาก้า โกเบ และนาราได้ รวมถึง<strong>ชินคันเซ็นซันโยไปโอกายามะ</strong> <strong>คิโนซากิออนเซ็น</strong> <strong>อามาโนะฮาชิดาเตะ</strong> ทตโตริ <strong>ชิราฮามะ</strong> และ<strong>ทาคามัตสึ</strong> ซื้อออนไลน์ก่อนเดินทาง โดยซื้อใบแลกพาสผ่าน Klook หรือบริษัทท่องเที่ยวอื่นนอกประเทศญี่ปุ่น หรือจองผ่าน JR-WEST ONLINE TRAIN RESERVATION แล้วรับพาสที่สถานี JR West พร้อมแสดงหนังสือเดินทาง
          </p>
          <p className={styles.bodyText}>
            ชินคันเซ็นที่ใช้ได้มีเฉพาะแบบระบุที่นั่งช่วงชินโอซาก้า–โอกายามะ (รวม Nozomi) ค่าโดยสารไป-กลับเมื่อจองผ่าน smartEX อยู่ที่ ¥12,520 ซึ่งแพงกว่าพาส ใช้กับชินคันเซ็นโทไกโด (เกียวโต–ชินโอซาก้า) และชินคันเซ็นทางตะวันตกของโอกายามะไม่ได้ และเฉพาะผู้ที่เข้าญี่ปุ่นด้วยสถานะ Temporary Visitor เท่านั้นที่ใช้พาสนี้ได้
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "ดู Kansai WIDE Area Pass บน Klook →" }}
      stats={[
        { label: "ผู้ใหญ่ / เด็ก (6–11 ปี)", value: "¥12,000 / ¥6,000" },
        { label: "ระยะเวลา", value: "5 วันติดต่อกัน" },
        { label: "ชินคันเซ็น", value: "ชินโอซาก้า ⇔ โอกายามะ แบบระบุที่นั่ง (ใช้กับ Nozomi ได้)" },
        { label: "ไปได้ไกลสุด", value: "โอกายามะ ทาคามัตสึ คิโนซากิ ทตโตริ ชิราฮามะ" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> เลือกพาส WIDE หากภายใน 5 วันมีแผนเดินทางไกลออกนอกพื้นที่หลักของคันไซอย่างน้อย 1 เที่ยว เช่น ชินคันเซ็นไปโอกายามะ KONOTORI ไปคิโนซากิออนเซ็น หรือ KUROSHIO ไปชิราฮามะ ถ้าเที่ยวแค่เกียวโต โอซาก้า นารา และโกเบ พาสที่เหมาะคือ WEST QR Kansai Area Pass (¥2,700 สำหรับ 1 วัน ถึง ¥6,700 สำหรับ 4 วัน)
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "Kansai WIDE Area Pass ปี 2026 ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ผู้ใหญ่ ¥12,000 และเด็กอายุ 6–11 ปี ¥6,000 สำหรับ 5 วันติดต่อกัน ไม่มีพาสแบบที่ใช้ได้น้อยกว่าหรือมากกว่า 5 วัน อายุนับตามวันที่ออกใบแลกพาสหรือวันที่ซื้อพาส และผู้ถือพาส 1 คนพาเด็กอายุ 1–5 ปีเดินทางฟรีได้ 2 คน ถ้าเด็กไม่ใช้ที่นั่งแบบระบุที่นั่ง
            </p>
          ),
          table: {
            head: ["พาส", "ผู้ใหญ่ (12 ปีขึ้นไป)", "เด็ก (6–11 ปี)", "ระยะเวลาใช้งาน", "ผู้ใหญ่ต่อวัน"],
            rows: [["Kansai WIDE Area Pass", "¥12,000", "¥6,000", "5 วันติดต่อกัน", "¥2,400"]],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai WIDE Area Pass")} Klook ขายพาสในราคาที่ Klook กำหนดเอง เลือกวันเดินทางในหน้าจองเพื่อดูราคา
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "จอง Kansai WIDE Area Pass ผ่าน Klook →" },
            { href: HARUKA_URL, label: "ต้องการแค่รถไฟไปสนามบิน? ตั๋ว HARUKA →" },
          ],
        },
        {
          label: "เลือกพาส",
          title: "Kansai Area Pass กับ Kansai WIDE Area Pass ควรซื้อแบบไหน?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ถ้าเดินทางเฉพาะในพื้นที่เกียวโต โอซาก้า นารา โกเบ และฮิเมจิตลอดทริป ซื้อ Kansai Area Pass ถ้ามีแผนเดินทางไปโอกายามะ คิโนซากิออนเซ็น อามาโนะฮาชิดาเตะ ชิราฮามะ หรือทาคามัตสึ ซื้อ Kansai WIDE Area Pass เพราะ Area Pass ใช้กับชินคันเซ็นไม่ได้ และใช้กับรถไฟด่วนพิเศษได้เฉพาะ HARUKA
            </p>
          ),
          table: {
            head: ["", "ราคา (ผู้ใหญ่ / เด็ก)", "ระยะเวลาใช้งาน", "พื้นที่", "ชินคันเซ็น ชินโอซาก้า–โอกายามะ", "HARUKA", "เหมาะกับ"],
            rows: [
              ["คำแนะนำ", "เฉพาะพื้นที่หลักของคันไซ → Kansai Area Pass", "—", "มีแผนเดินทางไปโอกายามะ คิโนซากิ อามาโนะฮาชิดาเตะ ชิราฮามะ หรือทาคามัตสึ → WIDE", "—", "—", "—"],
              ["Kansai WIDE Area Pass", "¥12,000 / ¥6,000", "5 วันติดต่อกัน", "คันไซ และโอกายามะ ทาคามัตสึ คิโนซากิออนเซ็น อามาโนะฮาชิดาเตะ ทตโตริ ชิราฮามะ", "ใช้ได้ แบบระบุที่นั่ง (รวม Nozomi)", "ใช้ได้ แบบระบุที่นั่ง รวมถึง KUROSHIO, KONOTORI, SUPER HAKUTO", "5 วันที่มีการเดินทางไกลออกนอกคันไซอย่างน้อย 1 เที่ยว"],
              ["WEST QR Kansai Area Pass", "¥2,700 / ¥1,350 (1 วัน) ถึง ¥6,700 / ¥3,350 (4 วัน)", "1, 2, 3 หรือ 4 วัน", "เกียวโต โอซาก้า นารา โกเบ ฮิเมจิ วากายามะ", "ไม่ได้ — “ใช้กับชินคันเซ็นไม่ได้”", "ที่นั่งแบบไม่ระบุที่นั่งใช้ได้ไม่จำกัด และที่นั่งแบบระบุที่นั่งใช้ได้ 2 ครั้ง ใช้กับรถไฟด่วนพิเศษขบวนอื่นไม่ได้", "1–4 วันในคันไซ เริ่มจากสนามบินคันไซ"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai WIDE Area Pass")},{" "}
                {ext(KANSAI_AREA, "JR West, WEST QR Kansai Area Pass")} อ่านคู่มือพาสที่มีระยะเวลาใช้งานสั้นกว่าได้ที่{" "}
                <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link> ถ้าจะไปฮิโรชิมะและมิยาจิมะ ดู{" "}
                <Link href="/guides/transport/kansai-hiroshima-area-pass" hrefLang="en" style={linkStyle}>Kansai-Hiroshima Area Pass (ภาษาอังกฤษ)</Link> ถ้าจะไปมัตสึเอะและชายฝั่งซันอิน ดู{" "}
                <Link href="/guides/transport/kansai-sanin-area-pass" hrefLang="en" style={linkStyle}>Kansai-San&apos;in Area Pass (ภาษาอังกฤษ)</Link>
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "Kansai WIDE Area Pass บน Klook →" },
            { href: HARUKA_URL, label: "รถไฟสนามบิน HARUKA บน Klook →" },
          ],
        },
        {
          label: "แผนที่",
          title: "JR Kansai WIDE Area Pass ใช้เดินทางไปได้ไกลแค่ไหน?",
          stay22: "umeda",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ทางตะวันตกถึงโอกายามะ คุราชิกิ และทาคามัตสึ ทางเหนือถึงคิโนซากิออนเซ็น อามาโนะฮาชิดาเตะ และทตโตริ ทางใต้ถึงชิราฮามะและชิงงู ทางตะวันออกถึงไมบาระและสึรุกะ ตารางด้านล่างแสดงสถานีหลักตามพื้นที่ ส่วนทุกเส้นทางดูได้จาก{" "}
              <a href={MAP} target="_blank" rel="noopener" style={linkStyle}>แผนที่ Kansai WIDE Area Pass อย่างเป็นทางการ</a>ของ JR West
            </p>
          ),
          table: {
            head: ["พื้นที่", "สถานีหลัก", "รถไฟที่ใช้พาสได้"],
            rows: [
              ["พื้นที่หลักของคันไซ", "เกียวโต โอซาก้า ชินโอซาก้า โกเบ (ซันโนมิยะ) นารา โอตสึ ฮิเมจิ", "รถไฟ JR Special Rapid, Rapid และรถไฟธรรมดา (บริการ A Seat ต้องชำระค่าบริการเพิ่มเติม)"],
              ["สนามบินคันไซ", "สนามบินคันไซ เทนโนจิ ชินโอซาก้า เกียวโต", "รถไฟด่วนพิเศษ HARUKA แบบระบุที่นั่ง"],
              ["ตะวันตก: โอกายามะ", "ชินโอซาก้า ชินโกเบ ฮิเมจิ โอกายามะ", "ชินคันเซ็นซันโยแบบระบุที่นั่ง รวมถึงขบวน NOZOMI และ MIZUHO"],
              ["ตะวันตก: คุราชิกิและชิโกกุ", "โอกายามะ คุราชิกิ อุโนะ ทาคามัตสึ", "รถไฟ Rapid และรถไฟธรรมดาของ JR West และ JR Shikoku"],
              ["เหนือ: คิโนซากิ", "โอซาก้า ฟุกุจิยามะ โทโยโอกะ คิโนซากิออนเซ็น", "รถไฟด่วนพิเศษ KONOTORI แบบระบุที่นั่ง"],
              ["เหนือ: อามาโนะฮาชิดาเตะ", "ฟุกุจิยามะ นิชิไมซูรุ มิยาซุ อามาโนะฮาชิดาเตะ โทโยโอกะ", "Kyoto Tango Railway (อยู่ในแผนที่ของ JR West)"],
              ["เหนือ: ทตโตริ", "คามิโกริ จิซุ ทตโตริ", "รถไฟด่วนพิเศษ SUPER HAKUTO แบบระบุที่นั่ง วิ่งผ่านเส้นทางของ Chizu Express"],
              ["ใต้: ชิราฮามะ", "เทนโนจิ วากายามะ ชิราฮามะ ชิงงู", "รถไฟด่วนพิเศษ KUROSHIO แบบระบุที่นั่ง"],
              ["ตะวันออก", "ไมบาระ โอมิ-อิมาซึ สึรุกะ โอบามะ", "รถไฟธรรมดาของ JR และรถบัสประจำทาง West Japan JR Bus สายโอมิ-อิมาซึ ⇔ โอบามะ"],
              ["ใช้ไม่ได้", "เกียวโต ⇔ ชินโอซาก้า ⇔ โตเกียว และโอกายามะ ⇔ ฮิโรชิมะ ⇔ ฮากาตะ", "ชินคันเซ็นโทไกโด ชินคันเซ็นซันโยทางตะวันตกของโอกายามะ และรถบัสทางด่วน"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} (หน้าพาส) และแผนที่เมื่อ {FARES_CHECKED_ISO} JR West ระบุรถไฟด่วนพิเศษว่า &ldquo;HARUKA, KUROSHIO, KONOTORI, SUPER HAKUTO ฯลฯ&rdquo; สำหรับขบวนที่มีแต่ที่นั่งแบบระบุที่นั่ง ให้จองที่นั่งก่อนขึ้นรถไฟ (ฟรี) แหล่งข้อมูล: {ext(OFFICIAL, "หน้าพาสของ JR West")}, {ext(MAP, "แผนที่พาสของ JR West")}
              </>
            ),
          },
        },
        {
          label: "คุ้มไหม",
          title: "Kansai WIDE Area Pass คุ้มไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              พาสนี้คุ้มก็ต่อเมื่อมีแผนเดินทางไกลภายใน 5 วัน: แค่ค่ารถไฟไป-กลับคิโนซากิออนเซ็น 1 เที่ยวก็สูงกว่าราคาพาสเล็กน้อย ส่วนค่าเดินทางเที่ยวโอกายามะและฮิเมจิภายในวันเดียวยังต่ำกว่าราคาพาส และแผน 5 วันที่ไปทั้งสองที่ ค่าตั๋วแยกรวมกันเกินสองเท่าของราคาพาส
            </p>
          ),
          table: {
            head: ["แผนการเดินทาง (รวมค่าตั๋วเที่ยวเดียวสำหรับผู้ใหญ่)", "ซื้อตั๋วแยก", "พาส ¥12,000"],
            rows: [
              ["1. โอซาก้า → คิโนซากิออนเซ็น → โอซาก้า นั่ง KONOTORI ทั้งไปและกลับ", "¥6,140 + ¥6,140 = ¥12,280", "ใช้พาสประหยัด ¥280"],
              ["2. ชินโอซาก้า → โอกายามะ (ชินคันเซ็น) → ฮิเมจิ (ชินคันเซ็น) → โอซาก้า (JR Special Rapid)", "¥6,260 + ¥3,930 + ¥1,460 = ¥11,650", "ซื้อพาสแพงกว่า ¥350"],
              ["3. แผนเที่ยวแบบวงรอบ 5 วัน: สนามบินคันไซ → เกียวโต (HARUKA) → คิโนซากิออนเซ็น → โอซาก้า → ฮิเมจิ → โอกายามะ → ชินโอซาก้า", "¥2,700 + ¥5,370 + ¥6,140 + ¥1,460 + ¥3,930 + ¥6,260 = ¥25,860", "ใช้พาสประหยัด ¥13,860"],
              ["ค่าโดยสารที่ใช้คำนวณ", "เกียวโต → คิโนซากิออนเซ็น ¥2,640 + ค่าธรรมเนียมรถด่วนพิเศษ ¥2,730, โอซาก้า ⇔ คิโนซากิออนเซ็น ¥3,410 + ¥2,730, โอซาก้า ⇔ ฮิเมจิ ¥1,460", "ค่าโดยสารชินคันเซ็นคำนวณจากราคาตั๋วแบบระบุที่นั่งของ smartEX (ชินโอซาก้า ⇔ โอกายามะ ¥6,260, ฮิเมจิ ⇔ โอกายามะ ¥3,930) และตั๋วเที่ยวเดียว HARUKA ¥2,700"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {FARES_CHECKED_ISO} สำหรับค่าโดยสาร และ {CHECKED_ISO} สำหรับราคาพาส คิดตามช่วงปกติ ตู้โดยสารชั้นปกติแบบระบุที่นั่ง ช่วงไฮซีซันค่าธรรมเนียมรถด่วนพิเศษสูงกว่า ¥200–¥400 แหล่งข้อมูล:{" "}
                {ext(RULES_BOOK, "JR West “きっぷのルール” ธ.ค. 2026 ตารางค่าโดยสาร")},{" "}
                {ext(SMARTEX, "ราคา smartEX แบบระบุที่นั่ง (PDF)")}, {ext(HARUKA_ONE_WAY, "ตั๋วเที่ยวเดียว HARUKA ของ JR West")},{" "}
                {ext(OFFICIAL, "JR West Kansai WIDE Area Pass")}
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "จอง Kansai WIDE Area Pass ผ่าน Klook →" },
            { href: KINOSAKI_TOUR_URL, label: "ทัวร์คิโนซากิออนเซ็น 1 วัน พร้อมอาหารกลางวันเมนูปู →" },
            { href: AMANOHASHIDATE_TOUR_URL, label: "ทัวร์อามาโนะฮาชิดาเตะและอิเนะ 1 วัน →" },
            { href: ESIM_URL, label: "eSIM ญี่ปุ่นของ Klook สำหรับทริปนี้ →" },
          ],
        },
        {
          label: "วิธีซื้อ",
          title: "ซื้อ Kansai WIDE Area Pass ได้อย่างไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ซื้อออนไลน์ก่อนเดินทาง บริษัทท่องเที่ยวอย่าง Klook จะส่งใบแลกพาสให้ จากนั้นนำใบแลกพาสพร้อมหนังสือเดินทางไปแลกเป็นพาสที่สถานี JR West ภายใน 3 เดือนนับจากวันที่ออกใบแลกพาส
            </p>
          ),
          table: {
            head: ["ช่องทางซื้อ", "สิ่งที่ได้รับ", "ขั้นต่อไป"],
            rows: [
              ["Klook หรือบริษัทท่องเที่ยวอื่นนอกญี่ปุ่น", "ใบแลกพาส (MCO หรือ E-TICKET)", "นำใบแลกพาสพร้อมหนังสือเดินทางไปแลกเป็นพาสที่จุดแลกพาสของ JR West ในญี่ปุ่น ภายใน 3 เดือนนับจากวันที่ออกใบแลกพาส"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "การจองบนเว็บไซต์ของ JR West ชำระด้วยบัตรเครดิต", "เริ่มจองได้ 1 เดือนก่อนวันเริ่มใช้พาส ตั้งแต่ 10:00 น. ตามเวลาญี่ปุ่น รับพาสที่เครื่องขายตั๋ว (หนังสือเดินทางแบบมีชิป IC) หรือที่สำนักงานขายตั๋ว"],
              ["บริษัทท่องเที่ยวในญี่ปุ่น", "พาส", "ขายจนถึง 1 เดือนก่อนวันแรกที่ใช้"],
            ],
            note: <>ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "หน้าพาสของ JR West หัวข้อ “Purchasing a Rail Pass”")}</>,
          },
          ctas: [{ href: PASS_URL, label: "จองใบแลกพาสผ่าน Klook →" }],
        },
        {
          label: "เงื่อนไข",
          title: "ใครใช้ Kansai WIDE Area Pass ได้บ้าง?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะ Temporary Visitor ส่วนผู้มีสัญชาติญี่ปุ่นใช้ไม่ได้ แม้จะอาศัยอยู่ต่างประเทศ
            </p>
          ),
          table: {
            head: ["เงื่อนไข", "สิ่งที่ JR West ระบุ"],
            rows: [
              ["ผู้มีสิทธิ์ใช้", "ผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะ Temporary Visitor (短期滞在) ผู้มีสัญชาติญี่ปุ่นใช้ไม่ได้ รวมถึงผู้มีสิทธิพำนักถาวรในต่างประเทศ"],
              ["ระยะเวลาใช้งาน", "ใช้งานได้เป็นวันติดต่อกัน ตั้งแต่ 0:00 น. ของวันแรกถึง 24:00 น. ของวันสุดท้าย (เวลาญี่ปุ่น)"],
              ["การจองที่นั่ง", "จองที่นั่งได้ฟรีที่เครื่องขายตั๋วหรือสำนักงานขายตั๋วก่อนขึ้นรถไฟ ตั้งแต่ครั้งที่ 7 จองได้เฉพาะที่สำนักงานขายตั๋วของ JR"],
              ["เด็กเล็ก", "ผู้ถือพาส 1 คนพาเด็กอายุ 1–5 ปีเดินทางฟรีได้ 2 คน ถ้าเด็กไม่ใช้ที่นั่งแบบระบุที่นั่ง"],
              ["การคืนเงิน", "ขอคืนเงินได้เฉพาะก่อนเริ่มใช้พาส โดยหักค่าธรรมเนียม 10% (ขั้นต่ำ ¥220) เมื่อเริ่มใช้พาสแล้วคืนเงินไม่ได้"],
              ["การเปลี่ยนแปลง", "หลังจากนำใบแลกพาสไปแลกเป็นพาสแล้ว จะไม่สามารถเปลี่ยนวันเริ่มใช้ ระยะเวลาใช้งาน หรือประเภทพาสได้"],
            ],
            note: <>ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West Kansai WIDE Area Pass")}</>,
          },
        },
      ]}
      sameDay={{
        heading: "ทริปไปเช้าเย็นกลับที่ใช้พาสนี้เดินทางได้",
        intro: "ทัวร์พร้อมไกด์ไปยังจุดหมายที่เดินทางจากโอซาก้าและเกียวโตได้ด้วยพาส WIDE",
        tours: [
          withKlookLocale(kinosakiCrabLunchDayTour, LOCALE, {
            title: "ทัวร์คิโนซากิออนเซ็นและคาซึมิ 1 วัน พร้อมอาหารกลางวันเมนูปู จากโอซาก้า",
            desc: "ทัวร์รถบัสแบบกลุ่ม มีอาหารกลางวันแบบคอร์สปูและเวลาเที่ยวคิโนซากิออนเซ็นตามอัธยาศัย หน้าจองระบุว่าไกด์พูดภาษาญี่ปุ่นและใช้เครื่องแปลภาษาช่วย และค่าเข้าออนเซ็นต้องจ่ายแยก",
          }),
          withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
            title: "ทัวร์อามาโนะฮาชิดาเตะและอิเนะ ฟุนายะ จากเกียวโต 1 วันเต็ม",
            desc: "ทัวร์รถบัสแบบกลุ่ม แวะวัดชิออนจิ เคเบิลคาร์อามาโนะฮาชิดาเตะ และมีเวลาเดินชมบ้านเรือนริมน้ำในอิเนะตามอัธยาศัย ระบุเวลา 07:30–18:30 และเรือชมอ่าวอิเนะเป็นตัวเลือกเสริม",
          }),
          withKlookLocale(himejiCastleKokoenGuidedTour, LOCALE, {
            title: "ทัวร์ปราสาทฮิเมจิและสวนโคโคเอ็นพร้อมไกด์ 3.5 ชั่วโมง",
            desc: "เดินชมปราสาทและสวนกับไกด์ เริ่มต้นที่ฮิเมจิ เหมาะกับนักเดินทางที่นั่งรถไฟไปฮิเมจิเอง",
          }),
          withKlookLocale(kobeBeefHarbourKitanoDayTour, LOCALE, {
            title: "ทัวร์โกเบ 1 วัน พร้อมมื้ออาหารเนื้อโกเบ: ชิงช้าสวรรค์ริมท่าเรือ คิตาโนะ อาริมะออนเซ็น และภูเขาร็อกโกะ",
            desc: "ทัวร์รอบโกเบที่รวมมื้อเนื้อโกเบไว้ในราคาแล้ว จึงไม่ต้องจองร้านอาหารแยกเอง",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          เรามีคู่มือแยกสำหรับทริปไปเช้าเย็นกลับที่เหมาะกับพาส WIDE มากที่สุด:{" "}
          <Link href="/guides/attractions/kinosaki-onsen-day-trip" hrefLang="en" style={linkStyle}>คิโนซากิออนเซ็นไปเช้าเย็นกลับ (ภาษาอังกฤษ)</Link>{" "}
          <Link href="/th/guides/attractions/amanohashidate-ine-day-trip" style={linkStyle}>อามาโนะฮาชิดาเตะและอิเนะไปเช้าเย็นกลับ</Link>{" "}
          และ{" "}
          <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en" style={linkStyle}>ปราสาทฮิเมจิไปเช้าเย็นกลับ (ภาษาอังกฤษ)</Link> ถ้าต้องการพาสแบบสั้นกว่า อ่าน{" "}
          <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>คู่มือ JR Kansai Area Pass</Link> และดูแผนเที่ยว 5 วันที่ใช้พาสนี้ได้ใน{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคันไซ 5 วัน (ภาษาอังกฤษ)</Link> หากต้องการพาสเดียวที่ใช้ได้ทั่วพื้นที่ของ JR West ให้เลือก{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR West All Area Pass (ภาษาอังกฤษ)</Link> หากมีแผนเดินทางต่อไปเที่ยวทั่วเกาะชิโกกุ{" "}
          <Link href="/guides/transport/all-shikoku-rail-pass" hrefLang="en" style={linkStyle}>ALL SHIKOKU Rail Pass (ภาษาอังกฤษ)</Link>{" "}
          ใช้กับ JR Shikoku และรถไฟเอกชนบนเกาะได้ พาสที่จำหน่ายตั้งแต่ 1 ธันวาคม 2026 ราคา 3 วัน ¥15,000 และ 7 วัน ¥23,000 รวมที่นั่งสำรอง
          {" "}ที่โกเบ <Link href="/guides/attractions/kobe-suma-seaworld-tickets" hrefLang="en" style={linkStyle}>Kobe Suma Sea World (ภาษาอังกฤษ)</Link> ค่าเข้าชมสำหรับผู้ใหญ่ ¥2,900–3,700 ขึ้นอยู่กับฤดูกาล ปกติเปิด 10:00–18:00 น.
          {" "}จากฮิเมจิ <Link href="/guides/attractions/himeji-central-park-tickets" hrefLang="en" style={linkStyle}>Himeji Central Park (ภาษาอังกฤษ)</Link> มีซาฟารีและเครื่องเล่น ค่าเข้าชมสำหรับผู้ใหญ่ ¥4,200–4,600 ขึ้นอยู่กับวันที่
        </p>
      }
      faq={[
        {
          q: "Kansai WIDE Area Pass ราคาเท่าไร?",
          a: `ผู้ใหญ่ ¥12,000 และเด็กอายุ 6–11 ปี ¥6,000 สำหรับ 5 วันติดต่อกัน ตรวจสอบข้อมูลจากหน้าพาสของ JR West เมื่อ ${CHECKED}`,
        },
        {
          q: "Kansai WIDE Area Pass คุ้มไหม?",
          a: "คุ้มถ้ามีแผนเดินทางไกลภายใน 5 วัน: ไปกลับคิโนซากิออนเซ็นจากโอซาก้าซื้อตั๋วแยกรวม ¥12,280 ค่าโดยสารชินคันเซ็นไป-กลับชินโอซาก้า–โอกายามะเมื่อจองผ่าน smartEX อยู่ที่ ¥12,520 และแผนวนรอบสนามบินคันไซ–เกียวโต–คิโนซากิออนเซ็น–โอซาก้า–ฮิเมจิ–โอกายามะ–ชินโอซาก้า ซื้อตั๋วแยกรวม ¥25,860 ถ้าเที่ยวแค่เกียวโต โอซาก้า และนารา Kansai Area Pass (¥2,700–¥6,700) ถูกกว่า",
        },
        {
          q: "แผนที่ Kansai WIDE Area Pass ดูได้ที่ไหน?",
          a: "ดูได้ในหน้า Kansai WIDE Area Pass ของ JR West และตารางสถานีในหน้านี้แสดงพื้นที่เดียวกันแยกตามเส้นทาง พาสนี้ใช้ได้ทางตะวันตกไปจนถึงโอกายามะ คุราชิกิ และทาคามัตสึ ทางเหนือถึงคิโนซากิออนเซ็น อามาโนะฮาชิดาเตะ และทตโตริ ทางใต้ถึงชิราฮามะและชิงงู และทางตะวันออกถึงสึรุกะ",
        },
        {
          q: "Kansai WIDE Area Pass ใช้กับชินคันเซ็นได้ไหม?",
          a: "ได้เฉพาะชินคันเซ็นซันโยระหว่างชินโอซาก้าและโอกายามะ แบบระบุที่นั่ง รวม Nozomi และ Mizuho ส่วนชินคันเซ็นโทไกโด (ชินโอซาก้าไปเกียวโตและโตเกียว) และชินคันเซ็นซันโยทางตะวันตกของโอกายามะใช้ไม่ได้ ถ้าจะไปฮิโรชิมะต้องใช้ Kansai-Hiroshima Area Pass",
        },
        {
          q: "Kansai WIDE Area Pass ใช้ขึ้น HARUKA จากสนามบินคันไซได้ไหม?",
          a: "ได้ HARUKA แบบระบุที่นั่งเป็นหนึ่งในรถไฟด่วนพิเศษที่ใช้พาสนี้ได้ จึงเริ่มใช้พาสในวันที่นั่งรถไฟจากสนามบิน โดยนับเป็นวันแรกของ 5 วันได้",
        },
      ]}
      related={[
        { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass" },
        { href: "/guides/transport/kansai-thru-pass", title: "Kansai Thru Pass (ยกเลิกแล้ว) และพาสที่ใช้แทน (ภาษาอังกฤษ)" },
        { href: "/guides/transport/kansai-hiroshima-area-pass", title: "JR Kansai-Hiroshima Area Pass (ภาษาอังกฤษ)" },
        { href: "/guides/transport/kansai-sanin-area-pass", title: "Kansai-San'in Area Pass 2026: ราคา พื้นที่ใช้งาน และวิธีซื้อ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/kinosaki-onsen-day-trip", title: "คิโนซากิออนเซ็นไปเช้าเย็นกลับ (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "5 วันนอกพื้นที่หลักของคันไซ",
        desc: "จองใบแลกพาสก่อนเดินทาง แล้วแลกเป็นพาสที่สถานี JR West พร้อมหนังสือเดินทาง",
        label: "ดู Kansai WIDE Area Pass →",
      }}
    />
  );
}
