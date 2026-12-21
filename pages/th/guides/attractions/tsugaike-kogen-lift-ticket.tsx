import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/tsugaike-kogen-lift-ticket) as of 2026-12-21 (task
// jtk-20261221-F01): same answer, stats, verdict, two sections, one table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Figures are the English page's: tsugaike.gr.jp/snow/price
// re-read 21 Dec 2026 (early bird ended 30 Nov) and tsugaike.gr.jp/archives/19361 (19 Dec 2026: first-ski
// rate ¥8,000 extended from 12 Dec with no end date; upper Hannoki and Tsuganomori open); nothing is added.
// Title term: บัตรลิฟต์สกี Tsugaike — Thai results keep the resort name in Latin (Thai spellings vary:
// สึไกเกะ, ซึกาอิเกะ), so the Latin name leads and ฮาคุบะ follows. H1 no longer mentions Early Bird.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tsugaike-kogen-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const OFFICIAL = "https://www.tsugaike.gr.jp/snow/price";
const NOTICE = "https://www.tsugaike.gr.jp/archives/19361";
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
      description="บัตรลิฟต์สกี Tsugaike Kogen ตอนนี้วันละ ¥8,000 (ราคาต้นฤดูขยายเวลา) ไฮซีซัน ¥9,800 เด็ก ¥7,000"
      h1={<>บัตรลิฟต์สกี Tsugaike 2026-27: <br />ราคาบัตร 1 วัน</>}
      subtitle="ค่าเล่นสกี 1 วันที่ Hakuba Tsugaike ตอนนี้ ราคาต้นฤดูกาลที่ขยายเวลา ราคาไฮซีซันและฤดูใบไม้ผลิ บัตรพื้นที่ผู้เริ่มต้น และลานที่เปิดอยู่"
      badges={[`ตรวจสอบ ${CHECKED}`, "ตอนนี้วันละ ¥8,000", "ไม่มีบริการเล่นสกีตอนกลางคืน"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="tsugaike" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>ตอนนี้บัตร 1 วันของ Tsugaike ราคา ¥8,000 สำหรับผู้ใหญ่</strong> (เด็กประถม ¥5,600) เพราะ Tsugaike ขยายเวลาราคาต้นฤดูกาลตั้งแต่ 12 ธันวาคม 2026 โดยยังไม่กำหนดวันสิ้นสุด เนื่องจากเล่นสกีได้เฉพาะช่วงบนของภูเขา เมื่อเริ่มราคาไฮซีซัน บัตร 1 วัน<strong>ที่เคาน์เตอร์ราคา ¥9,800</strong> (เด็ก ¥7,000 ผู้มีอายุ 60 ปีขึ้นไป ¥8,000) ถึง 22 มีนาคม 2027 และตั้งแต่ 23 มีนาคม ถึง 5 พฤษภาคม กลับเป็น ¥8,000 บัตร Early Bird ราคา ¥6,500 สิ้นสุดไปแล้วเมื่อวันที่ 30 พฤศจิกายน 2026
          </p>
          <p className={styles.bodyText}>
            วันที่ 19 ธันวาคม ลานสกีจากสถานีบนของกระเช้า (ช่วงบนของ Hannoki และ Tsuganomori) เปิดแล้ว และมีลิฟต์เปิด 3 สาย บัตร 2 วันราคา ¥17,400 (เฉลี่ยวันละ ¥8,700) ฤดูกาล 2026-27 ไม่มีบริการเล่นสกีตอนกลางคืน Klook ขายบัตร 1 วันที่เลือกเช่าชุดอุปกรณ์สกีเพิ่มได้ ตรวจสอบล่าสุดเมื่อ {CHECKED} จากหน้าราคาอย่างเป็นทางการของ Tsugaike และประกาศวันที่ 19 ธันวาคม
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกี Tsugaike ใน Klook →" }}
      stats={[
        { label: "1 วัน ตอนนี้ (ราคาต้นฤดูกาล)", value: "¥8,000" },
        { label: "1 วัน ไฮซีซัน", value: "¥9,800" },
        { label: "2 วัน (เฉลี่ยต่อวัน)", value: "¥8,700" },
        { label: "ฤดูใบไม้ผลิ (ตั้งแต่ 23 มี.ค.)", value: "¥8,000" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ระหว่างที่ราคาต้นฤดูกาลยังขยายเวลาอยู่ บัตร 1 วันราคา ¥8,000 ในช่วงไฮซีซัน ถ้าอยากจ่ายน้อยกว่า ¥9,800 ให้เลือกบัตร 2 วัน (เฉลี่ยวันละ ¥8,700) หรือบัตรพื้นที่ผู้เริ่มต้น ¥5,900
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกี Tsugaike ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ผู้ใหญ่ 1 วัน ¥8,000 ระหว่างที่ยังเป็นราคาต้นฤดูกาล จากนั้น ¥9,800 ที่เคาน์เตอร์ บัตร 2 วันใช้ได้เฉพาะ 2 วันติดกัน เด็กก่อนวัยเรียนขึ้นลิฟต์ฟรีได้ 1 คนต่อผู้ใหญ่ 1 คน ผู้มีอายุ 60 ปีขึ้นไปต้องแสดงเอกสารยืนยันอายุในวันที่ใช้บัตร การซื้อบัตรออนไลน์เป็นการเติมสิทธิ์การใช้งานลงในบัตร IC ที่ได้รับจากการมาเล่นสกีครั้งก่อน ผู้ที่มาครั้งแรกจึงต้องซื้อที่เคาน์เตอร์หรือซื้อแบบแพ็กเกจ
            </p>
          ),
          table: {
            head: ["บัตร", "ผู้ใหญ่", "เด็ก (ประถม)", "อายุ 60 ปีขึ้นไป"],
            rows: [
              ["1 วัน ตอนนี้ — ราคาต้นฤดูกาล (ขยายเวลาตั้งแต่ 12 ธ.ค. ยังไม่กำหนดวันสิ้นสุด)", "¥8,000", "¥5,600", "—"],
              ["1 วัน ไฮซีซัน (ถึง 22 มี.ค.)", "¥9,800", "¥7,000", "¥8,000"],
              ["2 วัน (ติดกัน)", "¥17,400", "¥12,200", "¥14,300"],
              ["ช่วงเช้าหรือช่วงบ่าย", "¥7,800", "¥5,500", "¥6,400"],
              ["พื้นที่ผู้เริ่มต้น 1 วัน", "¥5,900", "¥4,100", "—"],
              ["1 วัน ฤดูใบไม้ผลิ (23 มี.ค. – 5 พ.ค.)", "¥8,000", "¥5,600", "—"],
              ["Early Bird 1 วัน (สิ้นสุดแล้ว 30 พ.ย. 2026)", "¥6,500", "¥4,600", "—"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>tsugaike.gr.jp/snow/price</a>{" "}
                และ{" "}
                <a href={NOTICE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>ประกาศวันที่ 19 ธันวาคม</a>{" "}
                บัตร Hakuba Valley (วันละ ¥11,100 สำหรับอายุ 13 ปีขึ้นไป) ใช้ที่ Tsugaike ได้ด้วย Klook ขายบัตรลิฟต์สกีที่เลือกเช่าอุปกรณ์เพิ่มได้ ในราคาที่ Klook กำหนดเอง
              </>
            ),
          },
        },
        {
          label: "เวลาและช่วงเปิด",
          title: "แต่ละราคาใช้ช่วงไหน และตอนนี้เปิดอะไรบ้าง?",
          stay22: "tsugaike",
          body: (
            <p className={styles.bodyText}>
              ราคาต้นฤดูกาลเดิมกำหนดไว้ 1–11 ธันวาคม 2026 และขยายเวลาตั้งแต่ 12 ธันวาคม จนกว่าจะมีประกาศใหม่ วันที่ 19 ธันวาคม ลานที่เปิดคือช่วงบนของ Hannoki และ Tsuganomori จากสถานีบนของกระเช้า โดยมีกระเช้า Eve Gondola ลิฟต์ Hannoki High-speed Pair และ Tsuga No. 2 Pair ให้บริการ ส่วนลานช่วงล่างยังปิดเพราะหิมะไม่พอ ราคาไฮซีซันที่เคาน์เตอร์ใช้ถึง 22 มีนาคม 2027 และราคาฤดูใบไม้ผลิใช้ตั้งแต่ 23 มีนาคม ถึง 5 พฤษภาคม บัตรช่วงเช้าใช้ได้ตั้งแต่เปิดถึง 13:00 และบัตรช่วงบ่ายใช้ได้ตั้งแต่ 12:00 ถึงเวลาปิด ฤดูกาล 2026-27 งดให้บริการเล่นสกีตอนกลางคืน{" "}
              <a href={NOTICE} target="_blank" rel="noopener" style={linkStyle}>ประกาศอย่างเป็นทางการ</a>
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
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>แผนการเดินทางเล่นสกีญี่ปุ่น (ภาษาอังกฤษ)</Link> ที่พักใกล้ Tsugaike และรีสอร์ตอื่น ดู{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>ย่านที่พักในฮาคุบะ (ภาษาอังกฤษ)</Link> รีสอร์ตอื่นในจังหวัดนากาโนะ ดู{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>เล่นสกีที่โนซาวะออนเซ็น (ภาษาอังกฤษ)</Link> รีสอร์ตถัดไปทางใต้ ดู{" "}
          <Link href="/th/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>ราคาบัตรลิฟต์สกี Hakuba Iwatake</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกี Tsugaike ราคาเท่าไร?",
          a: `บัตร 1 วันสำหรับผู้ใหญ่ตอนนี้ราคา ¥8,000 (ราคาต้นฤดูกาลที่ขยายเวลาตั้งแต่ 12 ธ.ค. 2026 จนกว่าจะมีประกาศใหม่) ช่วงไฮซีซัน ¥9,800 ที่เคาน์เตอร์ถึง 22 มี.ค. 2027 และกลับเป็น ¥8,000 ตั้งแต่ 23 มี.ค. ถึง 5 พ.ค. ตรวจสอบ ${CHECKED}`,
        },
        {
          q: "ยังมีบัตร Early Bird ของ Tsugaike อยู่ไหม?",
          a: "ไม่มีแล้ว บัตร Early Bird 1 วัน (ผู้ใหญ่ ¥6,500 เด็ก ¥4,600) สิ้นสุดเมื่อวันที่ 30 พฤศจิกายน 2026 ตอนนี้บัตร 1 วันที่ถูกที่สุดคือราคาต้นฤดูกาล ¥8,000 ส่วนช่วงไฮซีซัน บัตร 2 วันเฉลี่ยวันละ ¥8,700",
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
        { href: "/th/guides/attractions/hakuba-happo-one-lift-ticket", title: "ราคาบัตรลิฟต์สกี Happo-one" },
        { href: "/th/guides/attractions/hakuba-goryu-47-lift-ticket", title: "ราคาบัตรลิฟต์สกี Hakuba47 และ Goryu" },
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
