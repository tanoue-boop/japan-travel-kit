import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hakubaHapponeBusLiftRental, hakubaSkiSnowboardRental, naganoHakubaShuttleBus } from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hakuba-happo-one-lift-ticket) as of 2026-12-11 (task
// jtk-20261211-TR02): same answer, stats, two sections, one table, ski cards under the main CTA,
// same-day cards, links, five FAQ, related cards and banner, in the same order. Every figure is the
// English page's, read from happo-one.jp/en/ticket/ and happo-one.jp/ticket/ (checked 3 Dec 2026);
// nothing is added. Title term: บัตรลิฟต์สกี Happo-one — Thai results keep the resort name in Latin
// (Klook "Hakuba Happo-One Ski Resort Lift Ticket", todolist-japan.com/th); Thai spellings vary
// (ฮัปโปะโอเนะ on gltjp.com/th), so the Latin name leads and ฮาคุบะ follows, as on the th tsugaike edition.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/hakuba-happo-one-lift-ticket";
// 11 Dec 2026 (task jtk-20261211-C02): follows the English page's CTR edit — ¥9,800 in the title, night-skiing
// section with the lift-hours table, snow status (happo-one.jp/news/40106/), FAQ on current status and night skiing.
const CHECKED = dateLabel("2026-12-11", LOCALE);
const OFFICIAL = "https://www.happo-one.jp/en/ticket/";
const HOURS = "https://www.happo-one.jp/en/ticket/";
const LIFTS = "https://www.happo-one.jp/gelande/lift";
const NEWS = "https://www.happo-one.jp/news/40106/";
const TICKET_URL = klookFor(hakubaHapponeBusLiftRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThHakubaHappoOneLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<WinterSkiSameDayCards page="hakuba" />}
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกี Happo-one"
      title="บัตรลิฟต์สกี Happo-one 2026-27 วันละ ¥9,800"
      description="บัตรลิฟต์สกี Happo-one ฮาคุบะ ไฮซีซันวันละ ¥9,800 ต้นฤดูและฤดูใบไม้ผลิ ¥6,400 Early Bird ปิดขายแล้ว ไม่เปิดให้เล่นสกีกลางคืน"
      h1={<>บัตรลิฟต์สกี Happo-one 2026-27 วันละ ¥9,800: <br />ราคา และ Early Bird</>}
      subtitle="ค่าเล่นสกี 1 วันที่ Happo-one ในแต่ละช่วงของฤดูกาล 2026-27 ราคาเด็กและผู้สูงอายุ สกีกลางคืน และกรณีที่บัตร Hakuba Valley คุ้มกว่า"
      badges={[`ตรวจสอบเมื่อวันที่ ${CHECKED}`, "ไฮซีซัน ¥9,800", "บัตร Early Bird สิ้นสุดการจำหน่ายวันที่ 30 พ.ย."]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>บัตร 1 วันของ Happo-one ราคา ¥9,800 สำหรับผู้ใหญ่ (18–64 ปี) ช่วงไฮซีซัน</strong> (19 ธันวาคม 2026 ถึง 22 มีนาคม 2027) และ ¥6,400 ช่วงต้นฤดูกาล (1–18 ธันวาคม) และฤดูใบไม้ผลิ <strong>บัตร Early Bird ออนไลน์ขายตั้งแต่ 1 ตุลาคม ถึง 30 พฤศจิกายน 2026 และปิดขายแล้ว</strong> บัตร Early Bird ประเภทเดียวที่นักท่องเที่ยวซึ่งไม่มีบัตรมายนัมเบอร์ (My Number Card) ของญี่ปุ่นซื้อได้ คือบัตร 2 วัน ราคา ¥16,600 ในฤดูกาล 2026-27 Happo-one ไม่เปิดให้เล่นสกีกลางคืน เด็กอายุ 6–17 ปีจ่ายครึ่งหนึ่งของราคาผู้ใหญ่ (¥4,900 ช่วงไฮซีซัน) ผู้มีอายุ 65 ปีขึ้นไปจ่าย ¥9,500 และเด็กอายุไม่เกิน 5 ปีขึ้นลิฟต์ฟรี
          </p>
          <p className={styles.bodyText}>
            <strong>สถานการณ์หิมะ:</strong> เมื่อ 11 ธันวาคม 2026 Happo-one เลื่อนการกลับมาเปิดให้เล่นสกีเนื่องจากปริมาณหิมะไม่เพียงพอ และจะแจ้งวันเปิดให้เล่นสกีผ่านเว็บไซต์ ส่วนกระเช้า Adam Gondola และลิฟต์ Alpen Quad ยังคงเปิดให้บริการสำหรับการขึ้นชมวิวตามปกติ (
            <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>ประกาศอย่างเป็นทางการ</a>) หากต้องการเล่นสกีที่สกีรีสอร์ตแห่งอื่นในพื้นที่ฮาคุบะด้วย บัตร Hakuba Valley ราคาวันละ ¥11,100 สำหรับผู้ใหญ่ ใช้ได้กับสกีรีสอร์ต 10 แห่ง และขึ้นรถบัส Hakuba Valley ได้ Klook ขายแพ็กเกจ Happo-one ที่รวมรถบัสไปกลับจากโตเกียว บัตรลิฟต์สกี และการเช่าอุปกรณ์ ตรวจสอบข้อมูลจากหน้าบัตรลิฟต์อย่างเป็นทางการของ Hakuba Happo-one เมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูแพ็กเกจ Happo-one ใน Klook →" }}
      stats={[
        { label: "1 วัน ไฮซีซัน", value: "¥9,800" },
        { label: "1 วัน ต้นฤดูกาล / ฤดูใบไม้ผลิ", value: "¥6,400" },
        { label: "เด็ก 6–17 ปี ไฮซีซัน", value: "¥4,900" },
        { label: "บัตร Hakuba Valley", value: "¥11,100" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ถ้าเล่นสกีที่ Happo-one อย่างเดียว ซื้อบัตร Happo-one ก็พอ ส่วนวันที่จะไปเล่นที่ Goryu, Tsugaike หรือ Iwatake ให้จ่ายเพิ่ม ¥1,300 เพื่อซื้อบัตร Hakuba Valley
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกี Happo-one ฤดูกาล 2026-27 ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ราคาที่เคาน์เตอร์ขายบัตร เด็กคือผู้มีอายุ 6–17 ปี (นักเรียนมัธยมต้นและมัธยมปลายต้องแสดงบัตรนักเรียน) บัตร 2 วันสามารถใช้ในวันที่ไม่ติดต่อกันได้ ถ้าลิฟต์งดให้บริการเพราะสภาพอากาศ สามารถใช้บัตรในวันอื่นได้ แต่ไม่สามารถขอคืนเงินได้ การซื้อบัตรลิฟต์ทางออนไลน์แล้วโหลดลงในบัตร IC ที่มีอยู่แล้วจะถูกกว่าเล็กน้อย (วันละ ¥9,500 ช่วงไฮซีซัน)
            </p>
          ),
          table: {
            head: ["ประเภทบัตรลิฟต์", "ผู้ใหญ่ 18–64 ปี", "เด็ก 6–17 ปี", "ผู้สูงอายุ 65 ปีขึ้นไป"],
            rows: [
              ["1 วัน ไฮซีซัน", "¥9,800", "¥4,900", "¥9,500"],
              ["2 วัน ไฮซีซัน", "¥19,600", "¥9,800", "¥19,000"],
              ["ครึ่งวัน ไฮซีซัน", "¥8,100", "¥4,050", "—"],
              ["1 วัน ต้นฤดูกาล (1–18 ธ.ค.)", "¥6,400", "¥3,200", "¥6,000"],
              ["1 วัน ฤดูใบไม้ผลิ (ตั้งแต่ 23 มี.ค.)", "¥6,400", "¥3,200", "¥6,000"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: 2026-12-11{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/en/ticket/</a>{" "}
                บัตร Hakuba Valley แบ่งกลุ่มอายุต่างออกไป: วันละ ¥11,100 สำหรับอายุ 13 ปีขึ้นไป และ ¥6,400 สำหรับอายุ 6–12 ปี Klook ขายแพ็กเกจในราคาที่ Klook กำหนดเอง
              </>
            ),
          },
        },
        {
          label: "สกีกลางคืนและเวลาลิฟต์",
          title: "Happo-one เปิดให้เล่นสกีกลางคืนไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ในฤดูกาล 2026-27 ไม่เปิดให้เล่นสกีกลางคืน หน้าข้อมูลบัตรลิฟต์และเวลาให้บริการลิฟต์ของ Happo-one ไม่ได้ระบุบัตรสำหรับเล่นสกีกลางคืนหรือการให้บริการลิฟต์ช่วงเย็น และลิฟต์หลักสิ้นสุดการให้บริการประมาณ 15:10–15:30 น. ถ้าอยากเล่นสกีกลางคืนในพื้นที่ฮาคุบะ ฤดูกาลที่แล้ว Hakuba Goryu เปิดสกีกลางคืน 18:00–21:30 ที่ลาน Toomi และ Iimori (
              <Link href="/th/guides/attractions/hakuba-goryu-47-lift-ticket" style={linkStyle}>บัตรลิฟต์สกี Hakuba Goryu และ Hakuba47</Link>)
            </p>
          ),
          table: {
            head: ["ลิฟต์", "เวลาเริ่มให้บริการ", "เวลาสิ้นสุดการให้บริการ"],
            rows: [
              ["สรุป: เปิดเฉพาะกลางวัน ไม่มีลิฟต์กลางคืน", "ตั้งแต่ 8:00", "ราว 15:10–15:30"],
              ["Adam Gondola", "8:00", "เที่ยวขึ้นรอบสุดท้าย 14:00 น. เที่ยวลงรอบสุดท้าย 16:00 น."],
              ["Panorama", "8:15", "15:30"],
              ["Kokusai 3", "8:15", "15:20"],
              ["Alpen Quad", "8:30", "15:10"],
              ["Kurobishi Quad", "8:40", "15:10"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: 2026-12-11{" "}
                <a href={LIFTS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/gelande/lift</a>{" "}
                (เวลาที่ประกาศเมื่อ 8 ธ.ค. 2026 เปลี่ยนตามหิมะและสภาพอากาศ)
              </>
            ),
          },
        },
        {
          label: "ช่วงเปิดและการเดินทาง",
          title: "ต้นฤดูกาล ไฮซีซัน และฤดูใบไม้ผลิคือเมื่อไร?",
          stay22: "hakuba",
          body: (
            <p className={styles.bodyText}>
              ต้นฤดูกาลคือ 1 ถึง 18 ธันวาคม 2026 ไฮซีซันคือ 19 ธันวาคม 2026 ถึง 22 มีนาคม 2027 และช่วงเล่นสกีในฤดูใบไม้ผลิคือ 23 มีนาคม ถึง 5 พฤษภาคม 2027 บัตร Early Bird ออนไลน์ขายตั้งแต่ 1 ตุลาคม ถึง 30 พฤศจิกายน 2026 และปิดขายแล้ว ผู้ถือบัตร Hakuba Valley ขึ้นรถบัส Hakuba Valley ได้ในวันที่เล่นสกี ส่วนการเดินทาง รถบัสทางไกลจากชินจูกุและรถบัสจากนากาโนะจอดที่ Happo Bus Terminal ซึ่งเป็นจุดจอดของ Happo-one ราคาค่าโดยสารช่วงฤดูหนาวดูได้ที่{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>คู่มือโตเกียวไปฮาคุบะ: รถบัสเทียบกับชินคันเซ็น (ภาษาอังกฤษ)</Link>{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองแพ็กเกจ Happo-one ใน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "การเดินทางและการเช่าอุปกรณ์สำหรับทริปฮาคุบะ",
        intro: "ทริปฮาคุบะส่วนใหญ่ต้องใช้รถบัสจากนากาโนะหรือโตเกียว และชุดอุปกรณ์สกีเช่าด้วย",
        tours: [
          withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
            title: "เช่าอุปกรณ์สกีและสโนว์บอร์ดในฮาคุบะ 1–7 วัน",
            desc: "แพ็กเกจเช่าอุปกรณ์ในหมู่บ้านฮาคุบะ คิดราคาตามจำนวนวัน จองล่วงหน้าได้โดยไม่ต้องต่อคิวในเช้าวันนั้น",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "รถบัสรับส่งสถานีนากาโนะ ⇔ ฮาคุบะ",
            desc: "รถบัส SNOWLINER จากทางออกฝั่งตะวันออกของสถานีนากาโนะไป Hakuba 47, Happo, Iwatake และ Tsugaike มีที่เก็บสกีและสโนว์บอร์ด",
          }),
          withKlookLocale(hakubaGoryu47LiftRental, LOCALE, {
            title: "บัตรลิฟต์สกี Hakuba Goryu และ Hakuba47 + เช่าอุปกรณ์",
            desc: "บัตรลิฟต์สกีที่ใช้ได้ทั้ง Hakuba Goryu และ Hakuba47 ซึ่งเชื่อมถึงกัน พร้อมชุดอุปกรณ์สกีหรือสโนว์บอร์ด",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          การเดินทางจากโตเกียวและรีสอร์ตอื่น ดู <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>แผนการเดินทางเล่นสกีญี่ปุ่น (ภาษาอังกฤษ)</Link> สำหรับแผนเที่ยว 5 วันที่เล่นสกีที่ Happo-one 1 วัน ดูได้ใน{" "}
          <Link href="/guides/attractions/hakuba-5-day-ski-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวสกีฮาคุบะ (ภาษาอังกฤษ)</Link> ที่พักใกล้ลิฟต์ ดู{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>ย่านที่พักในฮาคุบะ (ภาษาอังกฤษ)</Link> (Happo, Wadano, Echoland หรือ Goryu) และรถไฟกับรถบัสจากโตเกียว ดู{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>โตเกียวไปฮาคุบะ (ภาษาอังกฤษ)</Link> ที่เที่ยวใกล้เคียง ดู{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>เล่นสกีที่โนซาวะออนเซ็น (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/th/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>สวนลิงจิโกกุดานิ ที่ลิงแช่ออนเซ็น</Link> รีสอร์ตถัดไปทางเหนือ ดู{" "}
          <Link href="/guides/attractions/hakuba-iwatake-lift-ticket" hrefLang="en" style={linkStyle}>ราคาบัตรลิฟต์สกี Hakuba Iwatake (ภาษาอังกฤษ)</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกี Happo-one ราคาเท่าไร?",
          a: `บัตร 1 วันสำหรับผู้ใหญ่ราคา ¥9,800 ตั้งแต่ 19 ธ.ค. 2026 ถึง 22 มี.ค. 2027 และ ¥6,400 ช่วงต้นฤดูกาล (1–18 ธ.ค.) และตั้งแต่ 23 มี.ค. 2027 ตรวจสอบเมื่อวันที่ ${CHECKED}`,
        },
        {
          q: "Happo-one มีบัตร Early Bird ไหม?",
          a: `สิ้นสุดการจำหน่ายแล้วสำหรับฤดูกาล 2026-27 Happo-one ขายบัตร Early Bird ออนไลน์ตั้งแต่ 1 ตุลาคม ถึง 30 พฤศจิกายน 2026 และปิดขายแล้ว บัตร Early Bird ส่วนใหญ่จำหน่ายเฉพาะผู้ถือบัตรมายนัมเบอร์ (My Number Card) ซึ่งเป็นผู้พำนักในญี่ปุ่น ส่วนบัตร Early Bird 2 วันที่ทุกคนซื้อได้ราคา ¥16,600 ตอนนี้บัตร 1 วันใบใหม่ที่ซื้อออนไลน์ราคาเท่ากับที่เคาน์เตอร์ (¥9,800 ช่วงไฮซีซัน) และการซื้อบัตรลิฟต์ทางออนไลน์แล้วโหลดลงในบัตร IC ที่มีอยู่แล้วราคา ¥9,500 ตรวจสอบเมื่อวันที่ ${CHECKED}`,
        },
        {
          q: "ตอนนี้ Happo-one เปิดไหม?",
          a: "ณ 11 ธันวาคม 2026 ยังไม่เปิดให้เล่นสกี Happo-one เลื่อนการกลับมาเปิดให้เล่นสกีเนื่องจากปริมาณหิมะไม่เพียงพอ และจะแจ้งวันเปิดให้เล่นสกีผ่านเว็บไซต์ ส่วนกระเช้าและ Alpen Quad ยังคงเปิดให้บริการสำหรับการขึ้นชมวิวตามปกติ ฤดูกาลแบ่งเป็นต้นฤดูกาล (1–18 ธ.ค.) ไฮซีซัน (19 ธ.ค. 2026 – 22 มี.ค. 2027) และฤดูใบไม้ผลิ (ถึง 5 พ.ค. 2027)",
        },
        {
          q: "Happo-one เปิดให้เล่นสกีกลางคืนไหม?",
          a: "ในฤดูกาล 2026-27 Happo-one ไม่เปิดให้เล่นสกีกลางคืน ลิฟต์หลักสิ้นสุดการให้บริการประมาณ 15:10–15:30 น. ส่วน Hakuba Goryu เปิดสกีกลางคืน 18:00–21:30 ที่ลาน Toomi และ Iimori ในฤดูกาล 2025-26 และไม่สามารถใช้บัตร Hakuba Valley สำหรับการเล่นสกีกลางคืนได้",
        },
        {
          q: "บัตร Hakuba Valley คืออะไร?",
          a: "บัตรลิฟต์สกีที่ใช้ได้กับสกีรีสอร์ต 10 แห่ง รวมถึง Happo-one, Goryu, Hakuba47, Iwatake และ Tsugaike ราคาวันละ ¥11,100 สำหรับอายุ 13 ปีขึ้นไป และขึ้นรถบัส Hakuba Valley ได้ในวันที่เล่นสกี",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/hakuba-goryu-47-lift-ticket", title: "บัตรลิฟต์สกี Hakuba Goryu และ Hakuba47 ฤดูกาล 2026-27" },
        { href: "/th/guides/attractions/tsugaike-kogen-lift-ticket", title: "ราคาบัตรลิฟต์สกี Tsugaike" },
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "ราคาบัตรลิฟต์สกีโนซาวะออนเซ็น (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "จองทริปจากโตเกียวไป Happo-one ได้ในครั้งเดียว",
        desc: "รถบัส บัตรลิฟต์สกี และการเช่าอุปกรณ์รวมกัน",
        label: "ดูแพ็กเกจ Happo-one →",
      }}
    />
  );
}
