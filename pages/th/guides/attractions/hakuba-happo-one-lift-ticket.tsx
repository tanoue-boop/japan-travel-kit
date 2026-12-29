import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hakubaHapponeBusLiftRental, hakubaSkiSnowboardRental, naganoHakubaShuttleBus } from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hakuba-happo-one-lift-ticket) as of 2026-12-21 (task
// jtk-20261221-F01): same answer, stats, verdict, three sections, two tables (early bird last, ended), next-step
// and ski cards under the main CTA, same-day cards, links, five FAQ, related cards and banner, in the same order.
// Figures are the English page's: happo-one.jp/en/ticket/ re-read 21 Dec 2026 and happo-one.jp/news/39887/
// (20 Dec 2026: first-ski rate extended to 25 Dec; Usagidaira, Kurobishi and the Usagidaira Bunny Area open from
// 21 Dec, lower area closed); lift hours as posted on 8 Dec 2026; nothing is added. Title term: บัตรลิฟต์สกี
// Happo-one — the Latin name leads and ฮาคุบะ follows, as on the th tsugaike edition. Title unchanged; H1 no
// longer mentions Early Bird.
// Task jtk-20261229-C01 (29 Dec 2026): description, badges, answer, stats[0], first price row, FAQ 1–3 mirror the
// English page (peak ¥9,800 from 28 Dec; FAQ 2 now the January 2027 day-pass question).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/hakuba-happo-one-lift-ticket";
const CHECKED = dateLabel("2026-12-29", LOCALE);
const OFFICIAL = "https://www.happo-one.jp/en/ticket/";
const HOURS = "https://www.happo-one.jp/en/ticket/";
const LIFTS = "https://www.happo-one.jp/gelande/lift";
const NEWS = "https://www.happo-one.jp/news/39887/";
const TICKET_URL = klookFor(hakubaHapponeBusLiftRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThHakubaHappoOneLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<><HakubaLiftNextSteps place="hakuba" locale={LOCALE} /><WinterSkiSameDayCards page="hakuba" /></>}
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกี Happo-one"
      title="บัตรลิฟต์สกี Happo-one 2026-27 วันละ ¥9,800"
      description="Happo-one ตอนนี้–ม.ค. ¥9,800/วัน เด็ก ¥4,900 เติมออนไลน์ ¥9,500 ถึง 22 มี.ค. ณ 29 ธ.ค."
      h1={<>บัตรลิฟต์สกี Happo-one 2026-27 วันละ ¥9,800: <br />ราคาแต่ละช่วงฤดูกาล</>}
      subtitle="ค่าเล่นสกี 1 วันที่ Happo-one ตอนนี้และในแต่ละช่วงของฤดูกาล 2026-27 ราคาเด็กและผู้สูงอายุ ลานที่เปิดอยู่ และกรณีที่บัตร Hakuba Valley คุ้มกว่า"
      badges={[`ตรวจสอบเมื่อวันที่ ${CHECKED}`, "¥9,800 ตอนนี้และเดือนมกราคม", "เติมออนไลน์ ¥9,500"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>บัตร 1 วันของ Happo-one ราคา ¥9,800 สำหรับผู้ใหญ่ (18–64 ปี) ตั้งแต่ตอนนี้ไปจนตลอดเดือนมกราคม</strong> ซึ่งเป็นราคาช่วงไฮซีซันที่ใช้ถึง 22 มีนาคม 2027 <strong>เด็กอายุ 6–17 ปีจ่าย ¥4,900</strong> ผู้มีอายุ 65 ปีขึ้นไปจ่าย ¥9,500 (ซื้อได้เฉพาะที่เคาน์เตอร์ขายบัตร ต้องแสดงบัตรประจำตัวที่มีรูปถ่าย) และเด็กอายุไม่เกิน 5 ปีขึ้นลิฟต์ฟรี <strong>ทางออนไลน์ บัตร 1 วันใบใหม่ราคา ¥9,800 และการเติมลงในบัตร IC ที่มีอยู่แล้วราคา ¥9,500</strong> (เด็ก ¥4,750) ราคาฤดูใบไม้ผลิ ¥6,400 เริ่มวันที่ 23 มีนาคม 2027 ตรวจสอบเมื่อ {CHECKED} จากหน้าบัตรลิฟต์อย่างเป็นทางการของ Happo-one และประกาศการเปิดให้บริการวันที่ 28 ธันวาคม
          </p>
          <p className={styles.bodyText}>
            <strong>สถานการณ์หิมะ:</strong> ตั้งแต่ 28 ธันวาคม 2026 ลาน Usagidaira, Kurobishi, Panorama และ Skyline รวมถึงพื้นที่ผู้เริ่มต้น Bunny Area เปิดแล้ว ส่วนลานช่วงล่างยังเล่นสกีไม่ได้ จึงต้องลงด้วยกระเช้า (
            <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>ประกาศอย่างเป็นทางการ</a>) ในฤดูกาล 2026-27 Happo-one ไม่เปิดให้เล่นสกีกลางคืน หากต้องการเล่นสกีที่สกีรีสอร์ตแห่งอื่นในหุบเขาฮาคุบะด้วย บัตร Hakuba Valley ราคาวันละ ¥11,100 สำหรับผู้ใหญ่ ใช้ได้กับสกีรีสอร์ต 10 แห่ง และขึ้นรถบัส Hakuba Valley ได้ Klook ขายแพ็กเกจ Happo-one ที่รวมรถบัสไปกลับจากโตเกียว บัตรลิฟต์สกี และการเช่าอุปกรณ์ ตรวจสอบล่าสุดเมื่อ {CHECKED} จากหน้าบัตรลิฟต์และประกาศอย่างเป็นทางการของ Hakuba Happo-one
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูแพ็กเกจ Happo-one ใน Klook →" }}
      stats={[
        { label: "1 วัน เติมออนไลน์", value: "¥9,500" },
        { label: "1 วัน ไฮซีซัน", value: "¥9,800" },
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
              ["1 วัน ราคาต้นฤดูกาล (สิ้นสุด 25 ธ.ค.)","¥6,400", "¥3,200", "¥6,000"],
              ["1 วัน ไฮซีซัน (ถึง 22 มี.ค.)", "¥9,800", "¥4,900", "¥9,500"],
              ["2 วัน ไฮซีซัน", "¥19,600", "¥9,800", "¥19,000"],
              ["ครึ่งวัน ไฮซีซัน", "¥8,100", "¥4,050", "—"],
              ["1 วัน ฤดูใบไม้ผลิ (ตั้งแต่ 23 มี.ค.)", "¥6,400", "¥3,200", "¥6,000"],
              ["Bunny Area (ผู้เริ่มต้น รวมกระเช้าไปกลับ)", "¥4,100", "¥2,800", "—"],
              ["บัตร Early Bird ออนไลน์ (สิ้นสุดแล้ว 30 พ.ย. 2026)", "2 วัน ¥16,600", "—", "—"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED}{" "}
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
              ราคาต้นฤดูกาลเดิมกำหนดไว้ 1 ถึง 18 ธันวาคม 2026 และขยายเวลาถึง 25 ธันวาคม จากนั้นราคาไฮซีซันใช้ถึง 22 มีนาคม 2027 และช่วงเล่นสกีในฤดูใบไม้ผลิคือ 23 มีนาคม ถึง 5 พฤษภาคม 2027 บัตร Early Bird ออนไลน์ขายตั้งแต่ 1 ตุลาคม ถึง 30 พฤศจิกายน 2026 และสิ้นสุดแล้ว ผู้ถือบัตร Hakuba Valley ขึ้นรถบัส Hakuba Valley ได้ในวันที่เล่นสกี ส่วนการเดินทาง รถบัสทางไกลจากชินจูกุและรถบัสจากนากาโนะจอดที่ Happo Bus Terminal ซึ่งเป็นจุดจอดของ Happo-one ราคาค่าโดยสารช่วงฤดูหนาวดูได้ที่{" "}
              <Link href="/th/guides/transport/tokyo-to-hakuba" style={linkStyle}>คู่มือโตเกียวไปฮาคุบะ: รถบัสเทียบกับชินคันเซ็น</Link>{" "}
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
          <Link href="/th/guides/transport/tokyo-to-hakuba" style={linkStyle}>โตเกียวไปฮาคุบะ</Link> ที่เที่ยวใกล้เคียง ดู{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>เล่นสกีที่โนซาวะออนเซ็น (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/th/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>สวนลิงจิโกกุดานิ ที่ลิงแช่ออนเซ็น</Link> รีสอร์ตถัดไปทางเหนือ ดู{" "}
          <Link href="/th/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>ราคาบัตรลิฟต์สกี Hakuba Iwatake</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกี Happo-one ราคาเท่าไร?",
          a: `บัตร 1 วันสำหรับผู้ใหญ่ราคา ¥9,800 ช่วงไฮซีซัน ตั้งแต่ตอนนี้ถึง 22 มี.ค. 2027 และ ¥6,400 ในฤดูใบไม้ผลิ (23 มี.ค. – 5 พ.ค. 2027) เด็กอายุ 6–17 ปีจ่าย ¥4,900 / ¥3,200 และผู้มีอายุ 65 ปีขึ้นไปจ่าย ¥9,500 / ¥6,000 บัตร 2 วันช่วงไฮซีซันราคา ¥19,600 และบัตรครึ่งวัน ¥8,100 ตรวจสอบเมื่อวันที่ ${CHECKED}`,
        },
        {
          q: "บัตร 1 วันของ Happo-one เดือนมกราคม 2027 ราคาเท่าไร?",
          a: `ผู้ใหญ่ (18–64 ปี) ¥9,800 เด็กอายุ 6–17 ปี ¥4,900 และผู้มีอายุ 65 ปีขึ้นไป ¥9,500 (ซื้อได้เฉพาะที่เคาน์เตอร์ขายบัตร ต้องแสดงบัตรประจำตัวที่มีรูปถ่าย) เด็กอายุไม่เกิน 5 ปีขึ้นลิฟต์ฟรี เดือนมกราคมอยู่ในช่วงไฮซีซัน (19 ธ.ค. 2026 – 22 มี.ค. 2027) ทางออนไลน์ บัตร 1 วันใบใหม่ก็ราคา ¥9,800 เช่นกัน และการเติมลงในบัตร IC ที่มีอยู่แล้วราคา ¥9,500 (เด็ก ¥4,750) ตรวจสอบเมื่อวันที่ ${CHECKED} ที่ happo-one.jp`,
        },
        {
          q: "ตอนนี้ Happo-one เปิดไหม?",
          a: "เปิดบางส่วน ตั้งแต่ 28 ธันวาคม 2026 ลาน Usagidaira, Kurobishi, Panorama และ Skyline รวมถึงพื้นที่ผู้เริ่มต้น Bunny Area เปิดแล้ว ส่วนลานช่วงล่างยังเล่นสกีไม่ได้ จึงต้องลงด้วยกระเช้า บัตร 1 วันราคา ¥9,800 ช่วงไฮซีซันถึง 22 มี.ค. 2027 จากนั้น ¥6,400 ในฤดูใบไม้ผลิ (ถึง 5 พ.ค. 2027)",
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
