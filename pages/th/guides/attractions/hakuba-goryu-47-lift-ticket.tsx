import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hakubaHapponeBusLiftRental, hakubaExpressBusTokyo } from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental, tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hakuba-goryu-47-lift-ticket) as of 2026-12-21 (task
// jtk-20261221-F01): same answer, stats, verdict, three sections, one table (early bird last, ended), same-day
// cards, links, five FAQ, related cards and banner, in the same order. Figures are the English page's:
// hakuba47.co.jp/en/ and /ja/lift-tickets/ re-read 21 Dec 2026 (online early bird and window early rate both
// ended 15 Dec), hakuba47.co.jp/ja/news/news-3493/ (Hakuba47 reopens almost fully 22 Dec) and the 2025-26
// night-skiing notice hakubavalley.com/info_en/5844/; nothing is added. Title term: Hakuba Goryu บัตรลิฟต์สกี
// ราคา (Thailand), title and H1 unchanged; Latin resort names and ฮาคุบะ as on the other th Hakuba editions.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/hakuba-goryu-47-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const NIGHT = "https://www.hakubavalley.com/info_en/5844/";
const OFFICIAL = "https://hakuba47.co.jp/en/lift-tickets/";
const HOURS = "https://hakuba47.co.jp/en/lift-tickets/";
const TICKET_URL = klookFor(hakubaGoryu47LiftRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThHakubaGoryu47LiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกี Hakuba Goryu และ Hakuba47"
      title="Hakuba Goryu บัตรลิฟต์สกี ราคา 2026-27 วันละ ¥10,000"
      description="Hakuba Goryu บัตรลิฟต์สกี ราคา: บัตรร่วมกับ Hakuba47 วันละ ¥10,000 ออนไลน์ ¥9,500 3 วัน ¥25,000"
      h1={<>Hakuba Goryu บัตรลิฟต์สกี ราคา 2026-27: <br />ลานสกีฮาคุบะโกริวและ Hakuba47 วันละ ¥10,000</>}
      subtitle="ราคาบัตรร่วม Hakuba47 และ Goryu ตอนนี้ ที่เคาน์เตอร์และออนไลน์ แยกตามอายุ พร้อมรายละเอียดบัตรหลายวัน ราคาฤดูใบไม้ผลิ และสกีกลางคืน"
      badges={[`ตรวจสอบ ${CHECKED}`, "ออนไลน์ ¥9,500", "อายุ 13–22 ปี ¥6,500"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="goryu" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>บัตรลิฟต์สกี 1 วันที่ใช้ร่วมกันได้ทั้ง Hakuba Goryu และ Hakuba47 ราคา ¥10,000 สำหรับผู้ใหญ่ (23–64 ปี) ที่เคาน์เตอร์ขายบัตร หรือ ¥9,500 เมื่อซื้อออนไลน์</strong> บัตรใบเดียวใช้ได้กับทั้ง 2 โซนที่เชื่อมถึงกัน ตอนนี้วิธีที่ถูกที่สุดคือซื้อออนไลน์ บัตร 3 วันราคา ¥25,000 (เฉลี่ยวันละประมาณ ¥8,330 ใช้ในวันที่ไม่ติดกันได้) และหลัง 10 มีนาคม 2027 บัตร 1 วันช่วงฤดูใบไม้ผลิราคา ¥8,500 เมื่อซื้อออนไลน์ เยาวชนอายุ 13–22 ปีจ่าย ¥6,500 (ขายที่เคาน์เตอร์เท่านั้น ต้องแสดงบัตรประจำตัว) เด็กอายุ 6–12 ปี ¥4,500 และผู้มีอายุ 65–79 ปี ¥9,500 บัตร Early Bird ออนไลน์ 1 วันราคา ¥7,500 สิ้นสุดไปแล้วเมื่อวันที่ 15 ธันวาคม 2026
          </p>
          <p className={styles.bodyText}>
            ทุกราคารวมค่ามัดจำบัตร ¥500 ซึ่งรับคืนได้ที่เครื่องคืนเงินมัดจำในลานสกี หลังจากปิดไปเพราะหิมะไม่พอ Hakuba47 จะกลับมาเปิดเกือบทั้งหมดในวันที่ 22 ธันวาคม 2026 ในฮาคุบะ โซนที่เปิดให้เล่นสกีกลางคืนคือ Goryu (ฤดูกาลที่แล้ว 18:00–21:30 น. และบัตร Hakuba Valley ใช้ไม่ได้) Klook ขายบัตรลิฟต์สกีร่วมพร้อมบริการเช่าชุดอุปกรณ์สกีหรือสโนว์บอร์ด ตรวจสอบล่าสุดเมื่อ {CHECKED} จากหน้าบัตรลิฟต์สกีและประกาศบนเว็บไซต์อย่างเป็นทางการของ Hakuba47
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกี Hakuba47 และ Goryu ใน Klook →" }}
      stats={[
        { label: "1 วัน ออนไลน์", value: "¥9,500" },
        { label: "1 วัน ที่เคาน์เตอร์", value: "¥10,000" },
        { label: "เยาวชน 13–22 ปี", value: "¥6,500" },
        { label: "เด็ก 6–12 ปี", value: "¥4,500" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ราคาที่ควรรู้คือราคาเยาวชนซึ่งใช้ได้ถึงอายุ 22 ปี ถ้าอายุยังไม่ถึง 23 ปี ให้ซื้อที่เคาน์เตอร์และแสดงหนังสือเดินทางแทนการซื้อออนไลน์
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตร 1 วันของ Hakuba Goryu และ 47 ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ผู้ใหญ่ 1 วันราคา ¥10,000 ที่เคาน์เตอร์ และ ¥9,500 เมื่อซื้อออนไลน์ บัตร 2 วันและ 3 วันใช้ในวันที่ไม่ติดกันได้ภายในฤดูกาล มีเครื่องคืนค่ามัดจำบัตรที่ Hakuba47, Goryu Escal Plaza และ Iimori
            </p>
          ),
          table: {
            head: ["บัตร", "เด็ก 6–12 ปี", "เยาวชน 13–22 ปี", "ผู้ใหญ่ 23–64 ปี", "อายุ 65–79 ปี"],
            rows: [
              ["1 วัน ออนไลน์ (ซื้อครั้งแรก)", "¥4,300", "เฉพาะที่เคาน์เตอร์", "¥9,500", "¥9,000"],
              ["1 วัน ที่เคาน์เตอร์", "¥4,500", "¥6,500", "¥10,000", "¥9,500"],
              ["2 วัน ออนไลน์", "¥7,800", "เฉพาะที่เคาน์เตอร์", "¥17,500", "¥17,000"],
              ["3 วัน ออนไลน์", "¥11,300", "เฉพาะที่เคาน์เตอร์", "¥25,000", "¥24,500"],
              ["1 วัน ออนไลน์ ฤดูใบไม้ผลิ (หลัง 10 มี.ค.)", "¥3,800", "เฉพาะที่เคาน์เตอร์", "¥8,500", "—"],
              ["1 วัน ที่เคาน์เตอร์ ฤดูใบไม้ผลิ", "¥4,000", "¥6,500", "¥9,000", "—"],
              ["2 วัน ที่เคาน์เตอร์", "¥8,000", "¥11,500", "¥18,500", "¥17,500"],
              ["3 วัน ที่เคาน์เตอร์", "¥11,500", "¥16,500", "¥26,000", "¥25,000"],
              ["1 วัน Early Bird ออนไลน์ (สิ้นสุดแล้ว 15 ธ.ค. 2026)", "¥3,800", "—", "¥7,500", "—"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>hakuba47.co.jp/en/lift-tickets/</a>{" "}
                ราคาต้นฤดูกาลที่เคาน์เตอร์ (¥9,000) ก็ใช้ได้ถึง 15 ธันวาคมเท่านั้นและสิ้นสุดแล้ว ราคารวมค่ามัดจำบัตร ¥500 ที่รับคืนได้ Klook ขายบัตรลิฟต์สกีพร้อมอุปกรณ์เช่า โดย Klook กำหนดราคาเอง
              </>
            ),
          },
        },
        {
          label: "สกีกลางคืน",
          title: "Hakuba Goryu มีสกีกลางคืนไหม?",
          body: (
            <p className={styles.bodyText}>
              มี Goryu เป็นโซนในหุบเขาฮาคุบะที่เปิดให้เล่นสกีกลางคืน ฤดูกาล 2025-26 เปิด 18:00–21:30 น. ที่ลาน Toomi และ Iimori จนถึงปลายเดือนมีนาคม และบัตร Hakuba Valley ใช้ไม่ได้ ณ 11 ธันวาคม 2026 ยังไม่มีประกาศวันเปิดและราคาสกีกลางคืนของฤดูกาล 2026-27{" "}
              <a href={NIGHT} target="_blank" rel="noopener" style={linkStyle}>ประกาศของ Hakuba Valley (2025-26)</a> ส่วน Happo-one ไม่เปิดให้เล่นสกีกลางคืน ดู{" "}
              <Link href="/th/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>คู่มือราคาบัตรลิฟต์สกี Happo-one</Link>
            </p>
          ),
        },
        {
          label: "ช่วงเปิดและการเดินทาง",
          title: "ราคาฤดูใบไม้ผลิที่ถูกกว่าเริ่มเมื่อไร?",
          stay22: "goryu",
          body: (
            <p className={styles.bodyText}>
              ราคาฤดูใบไม้ผลิแบบออนไลน์เริ่มหลัง 10 มีนาคม 2027 (ประกาศราคาที่เคาน์เตอร์ฉบับภาษาญี่ปุ่นระบุว่าราคาที่เคาน์เตอร์เริ่มตั้งแต่ 15 มีนาคม) ส่วนราคาต้นฤดูกาลและบัตร Early Bird ออนไลน์สิ้นสุดแล้วทั้งคู่เมื่อวันที่ 15 ธันวาคม 2026 บัตรครึ่งวันใช้ได้ตั้งแต่เวลาเปิดถึง 13:00 น. หรือตั้งแต่ 12:00 น. ถึงเวลาปิด และเติมบัตรลิฟต์ทางออนไลน์เพื่อใช้ในวันถัดไปหรือที่ลานสกีอื่นใน Hakuba Valley ได้{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินเปิดให้บริการอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองบัตร Hakuba47 และ Goryu ใน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "ทริปเดียวกัน: ลานสกีอื่นในหุบเขาฮาคุบะ",
        intro: "บัตรลิฟต์ของลานสกีใหญ่อื่นในฮาคุบะและรถบัสจากโตเกียวก็จองได้ในแบบเดียวกัน",
        tours: [
          withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
            title: "Hakuba Happo-one: รถบัสไปกลับจากโตเกียว + บัตรลิฟต์สกี + เช่าอุปกรณ์",
            desc: "บัตรสำหรับขึ้นทั้งกระเช้ากอนโดลาและลิฟต์สกีของ Happo-one พร้อมเช่าชุดอุปกรณ์สกีหรือสโนว์บอร์ด และรถบัสไปกลับจากโตเกียว",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "บัตรลิฟต์สกี Tsugaike Kogen (เลือกเช่าอุปกรณ์ได้)",
            desc: "บัตรลิฟต์สกี 1 วันของ Tsugaike Kogen ซึ่งอยู่ทางเหนือสุดของหุบเขาฮาคุบะ เลือกเช่าชุดอุปกรณ์สกีและชุดเสื้อผ้าสกีเพิ่มได้",
          }),
          withKlookLocale(hakubaExpressBusTokyo, LOCALE, {
            title: "รถบัสด่วนฮาคุบะ (โตเกียว / โยโกฮาม่า ⇔ ฮาคุบะ)",
            desc: "รถบัสสายตรงระหว่างสถานีโตเกียว (ลานจอดรถคาจิบาชิ) หรือโยโกฮาม่า กับจุดจอดที่ลานสกีในฮาคุบะ มีรอบกลางคืนให้เลือก",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          ดูการเดินทางจากโตเกียวและข้อมูลรีสอร์ตอื่นได้ใน <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>แผนการเดินทางเล่นสกีญี่ปุ่น (ภาษาอังกฤษ)</Link> ที่พักฝั่ง Goryu หรือ Happo ดูได้ใน{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>ย่านที่พักในฮาคุบะ (ภาษาอังกฤษ)</Link> รถบัสจากนากาโนะจอดที่ Hakuba Goryu เป็นจุดแรก ดูรายละเอียดใน{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>โตเกียวไปฮาคุบะ (ภาษาอังกฤษ)</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกี Hakuba Goryu หรือ Hakuba47 ราคาเท่าไร?",
          a: `บัตรร่วม Hakuba47 และ Goryu 1 วันสำหรับผู้ใหญ่ราคา ¥10,000 ที่เคาน์เตอร์ หรือ ¥9,500 ออนไลน์ บัตร 3 วันออนไลน์ ¥25,000 และช่วงฤดูใบไม้ผลิ (หลัง 10 มีนาคม 2027) 1 วันราคา ¥8,500 ออนไลน์ หรือ ¥9,000 ที่เคาน์เตอร์ ตรวจสอบ ${CHECKED}`,
        },
        {
          q: "ยังมีบัตร Early Bird ของ Goryu อยู่ไหม?",
          a: `ไม่มีแล้ว บัตร Early Bird ออนไลน์ 1 วัน (ผู้ใหญ่ ¥7,500 เด็ก ¥3,800) สิ้นสุดเมื่อวันที่ 15 ธันวาคม 2026 ตอนนี้ถูกที่สุดคือซื้อออนไลน์ 1 วัน ¥9,500 หรือ 3 วัน ¥25,000 ตรวจสอบ ${CHECKED}`,
        },
        {
          q: "Hakuba Goryu มีสกีกลางคืนไหม?",
          a: "ฤดูกาล 2025-26 Goryu เปิดให้เล่นสกีกลางคืน 18:00–21:30 น. ที่ลาน Toomi และ Iimori และบัตร Hakuba Valley ใช้ไม่ได้ ณ 11 ธันวาคม 2026 ยังไม่มีประกาศวันเปิดสกีกลางคืนของฤดูกาล 2026-27",
        },
        {
          q: "มีบัตรใบเดียวสำหรับ Goryu และ Hakuba47 ไหม?",
          a: "มี Hakuba47 และ Hakuba Goryu ขายบัตรร่วมใบเดียวที่ใช้ได้กับทั้ง 2 โซนที่เชื่อมถึงกัน บัตร 2 วันและ 3 วันใช้ในวันที่ไม่ติดกันได้ภายในฤดูกาล ถ้าจะไปลานสกีอื่นในฮาคุบะด้วย ต้องใช้บัตร Hakuba Valley",
        },
        {
          q: "มีส่วนลดสำหรับเยาวชนไหม?",
          a: "มี ผู้มีอายุ 13–22 ปีจ่ายวันละ ¥6,500 ขายที่ Ticket Center เท่านั้น และต้องแสดงบัตรประจำตัวที่ระบุวันเกิด",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/hakuba-happo-one-lift-ticket", title: "บัตรลิฟต์สกี Happo-one ฤดูกาล 2026-27" },
        { href: "/th/guides/attractions/tsugaike-kogen-lift-ticket", title: "ราคาบัตรลิฟต์สกี Tsugaike" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "แผนการเดินทางเล่นสกีญี่ปุ่น (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "บัตร Hakuba47 และ Goryu พร้อมอุปกรณ์เช่า",
        desc: "บัตรลิฟต์สกีร่วมพร้อมชุดอุปกรณ์เช่า",
        label: "ดูบัตร Hakuba47 และ Goryu →",
      }}
    />
  );
}
