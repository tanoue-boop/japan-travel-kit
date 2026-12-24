import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { snowMonkeySukiyakiTourTokyo, snowMonkeysZenkojiSakeNaganoTour } from "../../../../lib/klook-links-winter-honshu";
import { nozawaOnsenLiftTicket } from "../../../../lib/klook-links-a35";
import { shigaKogenLiftTicket, shigaKogenHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/shiga-kogen-lift-ticket) as of 2026-12-24 (task jtk-20261225-TR03):
// same answer, stats, verdict, four sections, two tables, same-day cards, links, five FAQ, related cards and banner,
// in the same order. Every figure is the English page's (window and online prices re-read 19 Dec 2026 on
// shigakogen-ski.or.jp; Nagaden winter express timetable read 8 Dec 2026). Title terms: Shiga Kogen (kept in
// English, as Thai results write it) + ลานสกี / บัตรลิฟต์สกี / ราคา; ชิงะโคเง็น is the spelling the Thai ski
// insurance page already uses. Ski-area names stay in English.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/shiga-kogen-lift-ticket";
const CHECKED = dateLabel("2026-12-19", LOCALE);
const OFFICIAL = "https://www.shigakogen-ski.or.jp/english/ticket/";
const ONLINE = "https://www.shigakogen-ski.or.jp/english/ticket/online.html";
const PURCHASE = "https://www.shigakogen-ski.or.jp/purchase/";
const ACCESS = "https://www.shigakogen-ski.or.jp/access/";
const BUS = "http://www.nagadenbus.co.jp/express/winter/shigakogen/";
const TRIPCOM = tripcomHotelListUrl("yamanouchi", "shiga-kogen-lift-ticket");
const TICKET_URL = klookFor(shigaKogenLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function ThShigaKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกี Shiga Kogen"
      title="ลานสกี Shiga Kogen ราคาบัตรลิฟต์สกี 2026-27: วันละ ¥9,500 ออนไลน์ ¥8,500"
      description="ราคาบัตรลิฟต์สกี ลานสกี Shiga Kogen 2026-27: ผู้ใหญ่ 1 วัน ¥9,500 ที่เคาน์เตอร์ขายบัตร ¥8,500 ออนไลน์ เด็ก ¥4,000 บัตรเดียวใช้ได้ทั้ง 18 ลานสกี ต้นฤดูกาลและฤดูใบไม้ผลิ ¥7,500"
      h1={<>ลานสกี Shiga Kogen ราคาบัตรลิฟต์สกี 2026-27: <br />เคาน์เตอร์ ¥9,500 ออนไลน์ ¥8,500</>}
      subtitle="ค่าเล่นสกี 1 วันที่ Shiga Kogen ฤดูกาล 2026-27 ทั้งที่เคาน์เตอร์ขายบัตรและออนไลน์ ราคาบัตรหลายวันและต้นฤดูกาล ช่องทางซื้อ และวิธีเดินทางจากนากาโนะ"
      badges={[`ตรวจสอบเมื่อวันที่ ${CHECKED}`, "เคาน์เตอร์ ¥9,500", "ออนไลน์ ¥8,500", "18 ลานสกี"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>บัตรลิฟต์สกี 1 วันของชิงะโคเง็น (Shiga Kogen) สำหรับผู้ใหญ่ราคา ¥9,500 ที่เคาน์เตอร์ขายบัตร และ ¥8,500 เมื่อซื้อออนไลน์</strong> ถูกกว่า ¥1,000 เด็กถึงชั้นประถม ¥4,000 (ออนไลน์ ¥3,500) นักเรียนอายุ 13–18 ปี ¥6,500 (¥6,000) และผู้สูงอายุ 60 ปีขึ้นไป ¥8,000 (¥7,500) บัตรใบเดียวใช้กับลิฟต์สกีและกระเช้า 45 ตัวของทั้ง 18 ลานสกีใน Shiga Kogen ได้ ฤดูกาล 2026-27 เปิดตั้งแต่ 5 ธันวาคม 2026 ถึง 5 พฤษภาคม 2027 ลิฟต์สกีเปิด 8:30–16:30 น.
          </p>
          <p className={styles.bodyText}>
            บัตรออนไลน์ขายผ่าน asoview!, WAmazing, ร้าน LINE อย่างเป็นทางการ (CRAFT) และ Rakuten Travel แล้วนำคิวอาร์โค้ดไปรับบัตร key ticket ที่เครื่อง SKIOSK หรือเคาน์เตอร์ขายบัตร ช่วง 5–18 ธันวาคม และ 1 เมษายน – 5 พฤษภาคม 2027 บัตร 1 วันผู้ใหญ่ราคา ¥7,500 ทั้งที่เคาน์เตอร์และออนไลน์ บัตร 2–10 วันไม่จำเป็นต้องใช้ในวันที่ติดต่อกัน ตรวจสอบข้อมูลจากสมาคมกระเช้าและลิฟต์ Shiga Kogen เมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกี Shiga Kogen ใน Klook →" }}
      stats={[
        { label: "1 วัน ผู้ใหญ่ (เคาน์เตอร์)", value: "¥9,500" },
        { label: "1 วัน ผู้ใหญ่ (ออนไลน์)", value: "¥8,500" },
        { label: "1 วัน เด็ก (เคาน์เตอร์)", value: "¥4,000" },
        { label: "ต้นฤดูกาล / ฤดูใบไม้ผลิ", value: "¥7,500" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ซื้อออนไลน์ประหยัดวันละ ¥1,000 และบัตรใบเดียวใช้ได้ทั้ง 18 ลานสกี ถ้าพัก 1 สัปดาห์ บัตร 5 วัน (ออนไลน์ ¥40,500 เคาน์เตอร์ ¥45,500) ใช้แบบไม่ติดต่อกันได้
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกี Shiga Kogen ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              บัตรรวมทุกลานสกีซื้อออนไลน์ถูกกว่าที่เคาน์เตอร์วันละ ¥1,000 นักเรียนคือผู้มีอายุ 13–18 ปีที่มีบัตรนักเรียน เด็กคืออายุ 12 ปีลงมา ผู้สูงอายุคืออายุ 60 ปีขึ้นไปและต้องแสดงบัตรประจำตัว ผู้ใหญ่ที่ซื้อบัตร 1 คนพาเด็กก่อนวัยเรียนขึ้นลิฟต์ได้ฟรี 1 คน บัตร key ticket ไม่มีค่ามัดจำ เก็บไว้เติมเงินออนไลน์ใช้ครั้งต่อไปได้ บัตร 4 ชั่วโมงขายที่เคาน์เตอร์เท่านั้น
            </p>
          ),
          table: {
            head: ["ประเภทบัตรลิฟต์สกี", "ผู้ใหญ่", "นักเรียน", "เด็ก", "ผู้สูงอายุ 60 ปีขึ้นไป"],
            rows: [
              ["ถูกที่สุด: 1 วัน ออนไลน์", "¥8,500", "¥6,000", "¥3,500", "¥7,500"],
              ["2 วัน ออนไลน์", "¥16,500", "¥11,500", "¥6,500", "¥14,500"],
              ["5 วัน ออนไลน์", "¥40,500", "¥28,000", "¥15,500", "¥35,500"],
              ["1 วัน เคาน์เตอร์", "¥9,500", "¥6,500", "¥4,000", "¥8,000"],
              ["2 วัน เคาน์เตอร์", "¥18,500", "¥12,500", "¥7,500", "¥15,500"],
              ["3 วัน เคาน์เตอร์", "¥27,500", "¥18,500", "¥11,000", "¥23,000"],
              ["5 วัน เคาน์เตอร์", "¥45,500", "¥30,500", "¥18,000", "¥38,000"],
              ["4 ชั่วโมง เฉพาะเคาน์เตอร์", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
              ["1 วัน ต้นฤดูกาล / ฤดูใบไม้ผลิ (เคาน์เตอร์หรือออนไลน์)", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุดเมื่อวันที่ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>ราคาที่เคาน์เตอร์</a>{" · "}
                <a href={ONLINE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>ราคาออนไลน์</a>{" · "}
                <a href={PURCHASE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>ช่องทางซื้อออนไลน์</a>{" "}
                Klook ขายบัตรรวมทุกลานสกีในราคาที่ Klook กำหนดเอง
              </>
            ),
          },
        },
        {
          label: "ฤดูกาล",
          title: "ฤดูสกีของ Shiga Kogen คือช่วงไหน?",
          body: (
            <p className={styles.bodyText}>
              ฤดูกาล 2026-27 เปิดตั้งแต่ 5 ธันวาคม 2026 ถึง 5 พฤษภาคม 2027 ราคาต้นฤดูกาลใช้ช่วง 5–18 ธันวาคม และราคาฤดูใบไม้ผลิใช้ช่วง 1 เมษายน – 5 พฤษภาคม ทั้งสองแบบใช้ได้เฉพาะวันที่ติดต่อกัน ลิฟต์สกีเปิด 8:30–16:30 น. แตกต่างกันตามสภาพอากาศและลานสกี ในวัน Kids&apos; Ski Day (20 ธ.ค., 17 ม.ค., 21 ก.พ., 21 มี.ค. และ 18 เม.ย.) บัตร 1 วันสำหรับเด็กฟรี{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>หน้าบัตรลิฟต์สกีอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองบัตรลิฟต์สกี Shiga Kogen ใน Klook →" }],
        },
        {
          label: "การเดินทาง",
          title: "เดินทางไป Shiga Kogen อย่างไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              นั่งชินคันเซ็นโฮคุริกุไปนากาโนะ แล้วขึ้นรถบัสด่วน Nagaden จากทางออกฝั่งตะวันออกตรงไปถึงลานสกี รถบัสวิ่งทุกวันในฤดูหนาว และขึ้นรถได้ที่ทางออกฝั่งตะวันออกของสถานีนากาโนะเพียงจุดเดียว{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>ตารางเวลารถบัส Nagaden</a>
            </p>
          ),
          table: {
            head: ["ต้นทาง", "เส้นทาง", "เวลา", "ค่าโดยสาร (ผู้ใหญ่)"],
            rows: [
              ["โตเกียว", "ชินคันเซ็นโฮคุริกุไปนากาโนะ", "1 ชม. 19 นาที", "ดูที่ JR East"],
              ["สถานีนากาโนะ (ทางออกฝั่งตะวันออก)", "รถบัสด่วน Nagaden ไป Shiga Kogen Yamanoeki", "ประมาณ 1 ชม. 18 นาที (9:10 → 10:28)", "¥3,000"],
              ["สถานีนากาโนะ (ทางออกฝั่งตะวันออก)", "รถบัสคันเดียวกันต่อไปถึง Okushiga Kogen Hotel", "ประมาณ 1 ชม. 50 นาที", "¥3,000"],
              ["สถานีนากาโนะ", "รถไฟ Nagaden ไปยุดะนากะ แล้วต่อรถบัสประจำทาง", "เปลี่ยนรถที่ยุดะนากะ", "ดูที่ Nagaden"],
            ],
            note: (
              <>
                ตารางเวลารถบัสด่วนฤดูหนาว 5 ธ.ค. 2026 – 5 เม.ย. 2027: ออกทุกวันเวลา 9:10, 10:30, 11:15, 13:10, 13:20, 14:30 และ 17:05 น. และเพิ่มเที่ยว 8:15 น. ทุกวันเสาร์ตั้งแต่ 19 ธ.ค. ตรวจสอบเมื่อวันที่ 8 ธันวาคม 2026{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>หน้าการเดินทางอย่างเป็นทางการ</a>
              </>
            ),
          },
        },
        {
          label: "ที่พัก",
          title: "ไป Shiga Kogen ควรพักที่ไหน?",
          stay22: "shigaKogen",
          body: (
            <>
              <p className={styles.bodyText}>
                โรงแรมตั้งอยู่ข้างลานสกีในเมืองยามะโนะอุจิ (Yamanouchi) บริเวณ Ichinose, Yakebitai (โรงแรมเครือ Prince), Okushiga และ Hasuike ส่วนยุดะนากะและชิบุออนเซ็นที่อยู่ต่ำลงไปใกล้สวนลิงหิมะมากกว่า แต่ต้องนั่งรถบัสขึ้นมาทุกวัน
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={klookFor(shigaKogenHotelsUrl, LOCALE)} {...kBtn} className={styles.verdictBtn}>
                  ดูโรงแรม Shiga Kogen ใน Klook →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  เปรียบเทียบโรงแรม Yamanouchi ใน Trip.com →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "ทริปเดียวกัน: ลิงหิมะและโนซาวะออนเซ็น",
        intro: "ลิงหิมะจิโกกุดานิอยู่ต่ำลงไปจาก Shiga Kogen บนถนนสายเดียวกัน และโนซาวะออนเซ็นเป็นรีสอร์ตสกีถัดไปทางเหนือ",
        tours: [
          withKlookLocale(snowMonkeysZenkojiSakeNaganoTour, LOCALE, {
            title: "ทัวร์ลิงหิมะ วัดเซนโกจิ และสาเกในนากาโนะ",
            desc: "ทัวร์มีไกด์จากสถานีนากาโนะ สำหรับผู้นั่งชินคันเซ็นด้วยพาส JR เที่ยวลิง เซนโกจิ และแวะสาเกโดยไม่ต้องต่อรถไฟเอกชนและรถบัส",
          }),
          withKlookLocale(snowMonkeySukiyakiTourTokyo, LOCALE, {
            title: "ทัวร์ลิงหิมะจากโตเกียว พร้อมมื้อกลางวันสุกี้ยากี้เนื้อ",
            desc: "รถโค้ช 12 ชั่วโมงจากชินจูกุ รวมค่าเข้าสวนและมื้อกลางวันสุกี้ยากี้เนื้อ จุดแวะบ้านหิมะ Kamakura no Sato มีเฉพาะช่วงประมาณปลายมกราคมถึงปลายกุมภาพันธ์",
          }),
          withKlookLocale(nozawaOnsenLiftTicket, LOCALE, {
            title: "บัตรลิฟต์สกี 1 วัน โนซาวะออนเซ็น",
            desc: "บัตรลิฟต์สกี 1 วันของลานสกีโนซาวะออนเซ็นทางตอนเหนือของจังหวัดนากาโนะ",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          วางแผนทั้งสัปดาห์ได้ที่ <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวสกีญี่ปุ่น (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/attractions/nagano-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวนากาโนะ 2 วัน (ภาษาอังกฤษ)</Link> ถ้าจะแวะดูลิงระหว่างทาง ดู{" "}
          <Link href="/th/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>คู่มือทัวร์สวนลิงจิโกกุดานิ</Link> ส่วนรีสอร์ตถัดไป ดู{" "}
          <Link href="/guides/attractions/nozawa-onsen-lift-ticket" hrefLang="en" style={linkStyle}>ราคาบัตรลิฟต์สกีโนซาวะออนเซ็น (ภาษาอังกฤษ)</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันเดินทาง เล่นสกี ญี่ปุ่น</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกี Shiga Kogen ฤดูกาล 2026-27 ราคาเท่าไร?",
          a: `บัตรรวมทุกลานสกี 1 วันสำหรับผู้ใหญ่ ¥9,500 ที่เคาน์เตอร์ และ ¥8,500 ออนไลน์ เด็ก ¥4,000 (ออนไลน์ ¥3,500) นักเรียนอายุ 13–18 ปี ¥6,500 (¥6,000) และผู้สูงอายุ ¥8,000 (¥7,500) ตรวจสอบเมื่อ ${CHECKED}`,
        },
        {
          q: "ซื้อบัตรลิฟต์สกี Shiga Kogen ออนไลน์ถูกกว่าไหม?",
          a: "ถูกกว่า ผู้ใหญ่ประหยัดวันละ ¥1,000 (¥8,500 แทน ¥9,500) ซื้อได้ทาง asoview!, WAmazing, ร้าน LINE อย่างเป็นทางการ และ Rakuten Travel แล้วนำคิวอาร์โค้ดไปรับบัตร key ticket ที่ SKIOSK หรือเคาน์เตอร์ขายบัตร บัตรต้นฤดูกาลและฤดูใบไม้ผลิราคาเท่ากันทั้งสองช่องทาง",
        },
        {
          q: "บัตรใบเดียวใช้ได้ทั่วทั้ง Shiga Kogen ไหม?",
          a: "ได้ บัตรรวมทุกลานสกีใช้กับลิฟต์สกีและกระเช้า 45 ตัวของทั้ง 18 ลานสกีใน Shiga Kogen ได้",
        },
        {
          q: "บัตรหลายวันต้องใช้ในวันที่ติดต่อกันไหม?",
          a: "ไม่ต้อง บัตร 2–10 วันใช้แบบไม่ติดต่อกันได้ภายในฤดูกาล 2026-27 ยกเว้นบัตรต้นฤดูกาลและบัตรฤดูใบไม้ผลิ ซึ่งใช้ได้เฉพาะวันที่ติดต่อกัน",
        },
        {
          q: "เดินทางจากสถานีนากาโนะไป Shiga Kogen อย่างไร?",
          a: "ขึ้นรถบัสด่วน Nagaden จากทางออกฝั่งตะวันออกของสถานีนากาโนะ ถึง Shiga Kogen Yamanoeki ในประมาณ 1 ชั่วโมง 18 นาที ค่าโดยสาร ¥3,000 ในฤดูหนาววิ่งทุกวันตั้งแต่ 5 ธันวาคม 2026 ถึง 5 เมษายน 2027",
        },
      ]}
      related={[
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "ราคาบัตรลิฟต์สกีโนซาวะออนเซ็น (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/jigokudani-snow-monkey-tour", title: "สวนลิงจิโกกุดานิ ลิงแช่ออนเซ็น" },
        { href: "/th/guides/attractions/hakuba-iwatake-lift-ticket", title: "บัตรลิฟต์สกี Hakuba Iwatake" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "แผนเที่ยวสกีญี่ปุ่น (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "เล่นสกีทั้ง 18 ลานสกีของ Shiga Kogen",
        desc: "บัตรรวมทุกลานสกี จองไว้ก่อนวันเดินทาง",
        label: "ดูบัตรลิฟต์สกี Shiga Kogen →",
      }}
    />
  );
}
