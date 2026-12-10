import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/tsugaike-kogen-lift-ticket) as of 2026-12-05 (task
// jtk-20261205-TR02): same answer, stats, two sections, one table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from
// tsugaike.gr.jp/snow/price on 28 Nov 2026; nothing is added. Title term: บัตรลิฟต์สกี Tsugaike —
// Thai results keep the resort name in Latin (snowmonkeyresorts.com/th "Hakuba Tsugaike Kogen Ski
// Resort", klook.com "Tsugaike Kogen Ski Resort Lift Ticket"); Thai spellings vary (สึไกเกะ, ซึกาอิเกะ),
// so the Latin name leads and ฮาคุบะ follows. บัตรลิฟต์สกี per the Thai ski wording rule.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tsugaike-kogen-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.tsugaike.gr.jp/snow/price";
const HOURS = "https://www.tsugaike.gr.jp/snow/price";
const TICKET_URL = klookFor(tsugaikeLiftTicketRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThTsugaikeKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกี Tsugaike"
      title="บัตรลิฟต์สกี Tsugaike Kogen ฮาคุบะ 2026-27: ราคา"
      description="บัตรลิฟต์สกี Tsugaike Kogen ผู้ใหญ่วันละ ¥9,800 เด็กประถม ¥7,000 ต้นฤดูและฤดูใบไม้ผลิ ¥8,000"
      h1={<>บัตรลิฟต์สกี Tsugaike 2026-27: <br />บัตร 1 วัน และบัตร Early Bird</>}
      subtitle="ค่าเล่นสกี 1 วันที่ Hakuba Tsugaike ฤดูกาล 2026-27 ราคา Early Bird และราคาฤดูใบไม้ผลิ บัตรสำหรับผู้เริ่มต้น และสิ่งที่เปลี่ยนไปในฤดูกาลนี้"
      badges={[`ตรวจสอบ ${CHECKED}`, "วันละ ¥9,800", "ไม่มีบริการเล่นสกีตอนกลางคืน"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>บัตร 1 วันของ Tsugaike ราคา ¥9,800 สำหรับผู้ใหญ่</strong> (ตั้งแต่ระดับมัธยมต้นขึ้นไป) ¥7,000 สำหรับเด็กประถม และ ¥8,000 สำหรับผู้มีอายุ 60 ปีขึ้นไป และนักเรียนมัธยมต้นและมัธยมปลายที่มีบัตรนักเรียน ราคานี้ใช้กับบัตรที่ซื้อหน้าเคาน์เตอร์ตั้งแต่ 12 ธันวาคม 2026 ถึง 22 มีนาคม 2027
          </p>
          <p className={styles.bodyText}>
            ตั้งแต่เริ่มฤดูกาลถึง 11 ธันวาคม และตั้งแต่ 23 มีนาคม ถึง 5 พฤษภาคม 2027 บัตร 1 วันสำหรับผู้ใหญ่ราคา ¥8,000 บัตร Early Bird 1 วัน (¥6,500) ขายถึง 30 พฤศจิกายน 2026 เท่านั้น ฤดูกาล 2026-27 ไม่มีบริการเล่นสกีตอนกลางคืน Klook ขายบัตร 1 วันที่เลือกเช่าชุดอุปกรณ์สกีเพิ่มได้ ตรวจสอบข้อมูลจากเว็บไซต์ Tsugaike เมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกี Tsugaike ใน Klook →" }}
      stats={[
        { label: "1 วัน ผู้ใหญ่", value: "¥9,800" },
        { label: "1 วัน เด็ก", value: "¥7,000" },
        { label: "ต้นฤดูกาล / ฤดูใบไม้ผลิ", value: "¥8,000" },
        { label: "Early Bird (ถึง 30 พ.ย.)", value: "¥6,500" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ถ้าซื้อก่อน 30 พฤศจิกายน บัตร Early Bird ถูกที่สุด หลังจากนั้นราคาช่วงไฮซีซันคือวันละ ¥9,800
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกี Tsugaike ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ราคาที่เคาน์เตอร์ บัตร 2 วันใช้ได้เฉพาะ 2 วันติดกัน เด็กก่อนวัยเรียนขึ้นลิฟต์ฟรีได้ 1 คนต่อผู้ใหญ่ 1 คน ผู้มีอายุ 60 ปีขึ้นไปต้องแสดงเอกสารยืนยันอายุในวันที่ใช้บัตร การซื้อบัตรออนไลน์เป็นการเติมสิทธิ์การใช้งานลงในบัตร IC ที่ได้รับจากการมาเล่นสกีครั้งก่อน ผู้ที่มาครั้งแรกจึงต้องซื้อที่เคาน์เตอร์หรือซื้อแบบแพ็กเกจ
            </p>
          ),
          table: {
            head: ["บัตร", "ผู้ใหญ่", "เด็ก (ประถม)", "อายุ 60 ปีขึ้นไป"],
            rows: [
              ["1 วัน", "¥9,800", "¥7,000", "¥8,000"],
              ["2 วัน (ติดกัน)", "¥17,400", "¥12,200", "¥14,300"],
              ["ช่วงเช้าหรือช่วงบ่าย", "¥7,800", "¥5,500", "¥6,400"],
              ["พื้นที่ผู้เริ่มต้น 1 วัน", "¥5,900", "¥4,100", "—"],
              ["1 วัน ต้นฤดูกาลและฤดูใบไม้ผลิ", "¥8,000", "¥5,600", "—"],
            ],
            note: (
              <>
                ราคาอย่างเป็นทางการ ตรวจสอบ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลอย่างเป็นทางการ</a>{" "}
                Klook ขายบัตรลิฟต์สกีที่เลือกเช่าอุปกรณ์เพิ่มได้ ในราคาที่ Klook กำหนดเอง
              </>
            ),
          },
        },
        {
          label: "เวลาและช่วงเปิด",
          title: "แต่ละราคาใช้ช่วงไหน?",
          body: (
            <p className={styles.bodyText}>
              ราคาต้นฤดูกาลและฤดูใบไม้ผลิใช้ตั้งแต่เริ่มฤดูกาลถึง 11 ธันวาคม 2026 และตั้งแต่ 23 มีนาคม ถึง 5 พฤษภาคม 2027 ราคาไฮซีซันใช้กับบัตรที่ซื้อหน้าเคาน์เตอร์ตั้งแต่ 12 ธันวาคม 2026 ถึง 22 มีนาคม 2027 บัตรช่วงเช้าใช้ได้ตั้งแต่เปิดถึง 13:00 และบัตรช่วงบ่ายใช้ได้ตั้งแต่ 12:00 ถึงเวลาปิด ฤดูกาล 2026-27 งดให้บริการเล่นสกีตอนกลางคืน{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองบัตร Tsugaike ใน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "ทริปเดียวกัน: การเดินทางในฮาคุบะและรีสอร์ตอื่น",
        intro: "Tsugaike ตั้งอยู่ทางเหนือสุดของหุบเขาฮาคุบะ (HAKUBA VALLEY) และมีรถบัสสายเดียวกับสกีรีสอร์ตอื่น ๆ ให้บริการ",
        tours: [
          withKlookLocale(tsugaikeBusLiftRental, LOCALE, {
            title: "Hakuba Tsugaike Kogen: รถบัสไปกลับจากโตเกียว + บัตรลิฟต์สกี + เช่าอุปกรณ์",
            desc: "บัตรลิฟต์สกี Tsugaike Kogen ทางเหนือสุดของหุบเขาฮาคุบะ พร้อมชุดอุปกรณ์สกีหรือสโนว์บอร์ด และรถบัสไปกลับจากโตเกียว",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "รถบัสรับส่งสถานีนากาโนะ ⇔ ฮาคุบะ",
            desc: "รถบัส SNOWLINER จากทางออกฝั่งตะวันออกของสถานีนากาโนะไป Hakuba 47, Happo, Iwatake และ Tsugaike มีที่เก็บสกีและสโนว์บอร์ด",
          }),
          withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
            title: "Hakuba Happo-one: รถบัสไปกลับจากโตเกียว + บัตรลิฟต์สกี + เช่าอุปกรณ์",
            desc: "บัตรสำหรับขึ้นทั้งกระเช้ากอนโดลาและลิฟต์สกีของ Happo-one พร้อมชุดอุปกรณ์สกีหรือสโนว์บอร์ด และรถบัสไปกลับจากโตเกียว",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          การเดินทางจากโตเกียวและรีสอร์ตอื่น ดู <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>แผนการเดินทางเล่นสกีญี่ปุ่น (ภาษาอังกฤษ)</Link> รีสอร์ตอื่นในจังหวัดนากาโนะ ดู{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>เล่นสกีที่โนซาวะออนเซ็น (ภาษาอังกฤษ)</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น (ภาษาอังกฤษ)</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกี Tsugaike ราคาเท่าไร?",
          a: `บัตร 1 วันสำหรับผู้ใหญ่ราคา ¥9,800 ที่เคาน์เตอร์ตั้งแต่ 12 ธ.ค. 2026 ถึง 22 มี.ค. 2027 และ ¥8,000 ช่วงต้นและปลายฤดูกาล ตรวจสอบ ${CHECKED}`,
        },
        {
          q: "มีบัตร Early Bird ไหม?",
          a: "มี บัตร Early Bird 1 วันราคา ¥6,500 สำหรับผู้ใหญ่ และ ¥4,600 สำหรับเด็ก ขายถึง 30 พฤศจิกายน 2026",
        },
        {
          q: "Tsugaike มีสกีกลางคืนไหม?",
          a: "ไม่มี Tsugaike แจ้งว่างดให้บริการเล่นสกีตอนกลางคืนในฤดูกาล 2026-27",
        },
        {
          q: "เด็กขึ้นลิฟต์สกีฟรีไหม?",
          a: "เด็กก่อนวัยเรียนขึ้นลิฟต์ฟรีได้ 1 คนต่อผู้ใหญ่ 1 คน เด็กประถมจ่ายวันละ ¥7,000",
        },
        {
          q: "มาครั้งแรกซื้อออนไลน์ได้ไหม?",
          a: "การซื้อบัตรออนไลน์เป็นการเติมสิทธิ์การใช้งานลงในบัตร IC ที่ได้รับจากการมาเล่นสกีครั้งก่อน ผู้ที่มาครั้งแรกต้องซื้อที่เคาน์เตอร์หรือซื้อแบบแพ็กเกจ เช่น บัตรของ Klook",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/hakuba-happo-one-lift-ticket", title: "ราคาบัตรลิฟต์สกี Happo-one (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/hakuba-goryu-47-lift-ticket", title: "ราคาบัตรลิฟต์สกี Hakuba47 และ Goryu (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/nozawa-onsen-ski", title: "เล่นสกีที่โนซาวะออนเซ็น (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "เล่นสกีทางเหนือของหุบเขาฮาคุบะ",
        desc: "บัตร 1 วันของ Tsugaike เลือกเช่าอุปกรณ์เพิ่มได้",
        label: "ดูบัตรลิฟต์สกี Tsugaike →",
      }}
    />
  );
}
