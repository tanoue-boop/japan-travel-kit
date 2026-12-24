import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { fujiQHighlandAdmission, kawaguchikoYamanakakoBusTour, klookEsim } from "../../../../lib/klook-links";
import { mtFujiPanoramicRopewayTicket, kawaguchikoMusicForestTicket, mtFujiMultiAttractionPass } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/mt-fuji-panoramic-ropeway-tickets) as of 2026-12-24 (task
// jtk-20261225-TR01): same answer, stats, verdict, six sections (closures, hours, price, views, passes, booking)
// with their tables and buttons, same-day cards, links, five FAQ, related cards and banner, in the same order.
// Every figure and date is the English page's, read on mtfujiropeway.jp and the Fujikyu Mt. Fuji Pass page on
// 8 Dec 2026; nothing is added, and the 7–17 Dec 2026 closure is kept as the English page states it.
// Title terms: กระเช้าลอยฟ้า, Mt. Fuji Panoramic Ropeway, คาวากุจิโกะ, ราคา (japan.travel th, gltjp th). gltjp th
// writes the mountain ภูเขาเท็นโจ, the folktale คาจิคาจิยามะ and the shop ร้านชาทานุกิ.
// Klook keeps aid=119070 (no spare ad id on 24 Dec 2026).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/mt-fuji-panoramic-ropeway-tickets";
const CHECKED = dateLabel("2026-12-08", LOCALE);
const OFFICIAL = "https://www.mtfujiropeway.jp/guide/index.html";
const TOP = "https://www.mtfujiropeway.jp/";
const FAQ = "https://www.mtfujiropeway.jp/faq/index.html";
const PASS = "https://bus.fujikyu.co.jp/otoku/mtpass/";
const ROPEWAY_URL = klookFor(mtFujiPanoramicRopewayTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

const bookCtas = [
  { href: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE), label: "ดูทัวร์ 1 วันคาวากุจิโกะจากโตเกียวบน Klook →" },
  { href: ROPEWAY_URL, label: "ดูตั๋วกระเช้าไป-กลับบน Klook →" },
  { href: klookFor(mtFujiMultiAttractionPass.url, LOCALE), label: "ดู Mt. Fuji Pass (รถบัสและรถไฟ) บน Klook →" },
  { href: klookFor(klookEsim.url, LOCALE), label: "ดู eSIM ญี่ปุ่นบน Klook →" },
];

export default function ThMtFujiPanoramicRopewayTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="กระเช้าลอยฟ้า Mt. Fuji Panoramic Ropeway"
      title="กระเช้าลอยฟ้า Mt. Fuji Panoramic Ropeway คาวากุจิโกะ ราคา 2026"
      description="ราคากระเช้าลอยฟ้า Mt. Fuji Panoramic Ropeway คาวากุจิโกะ ไป-กลับ ¥1,200 เที่ยวเดียว ¥800 ปิด 7–17 ธ.ค. 2026"
      h1={<>กระเช้าลอยฟ้า Mt. Fuji Panoramic Ropeway คาวากุจิโกะ 2026: <br />ราคา เวลาเปิด และวันปิดทำการ</>}
      subtitle="กระเช้าลอยฟ้าคาจิคาจิยามะริมทะเลสาบคาวากุจิโกะ: ราคาตั้งแต่ 1 พฤศจิกายน 2026 วันปิดตรวจสภาพในเดือนธันวาคม เที่ยวสุดท้ายช่วงหน้าหนาว และใช้ Mt. Fuji Pass ได้หรือไม่"
      badges={[`ตรวจสอบข้อมูลเมื่อ ${CHECKED}`, "ปิด 7–17 ธ.ค. 2026", "ทะเลสาบคาวากุจิโกะ"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            กระเช้าลอยฟ้าภูเขาไฟฟูจิ พาโนรามา (Mt. Fuji Panoramic Ropeway / คาจิคาจิยามะ) ราคา{" "}
            <strong>ผู้ใหญ่ไป-กลับ ¥1,200 และเที่ยวเดียว ¥800</strong> (เด็ก ¥600 และ ¥400) ตั้งแต่ 1 พฤศจิกายน 2026{" "}
            <strong>ปิดตรวจสภาพประจำปีตั้งแต่ 7 ถึง 17 ธันวาคม 2026</strong> และตั้งแต่ 1 ธันวาคมถึง 28 กุมภาพันธ์ เที่ยวสุดท้ายขาขึ้นคือ 16:20 น. และเที่ยวสุดท้ายขาลงคือ 16:40 น.
          </p>
          <p className={styles.bodyText}>
            นอกช่วงตรวจสภาพ กระเช้าให้บริการทุกวันรวมถึงช่วงปีใหม่ ทุก 5–10 นาที หิมะ น้ำแข็ง หรือลมแรงอาจทำให้เปิดช้าหรืองดเดินรถ ใช้เวลา 3 นาทีถึงจุดชมวิวความสูง 1,075 เมตรบนภูเขาเท็นโจ (คาจิคาจิยามะ) ตรวจสอบข้อมูลจาก{" "}
            <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>เว็บไซต์ทางการ</a> เมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: ROPEWAY_URL, label: "ดูตั๋วกระเช้าบน Klook →" }}
      stats={[
        { label: "ไป-กลับ (ผู้ใหญ่)", value: "¥1,200" },
        { label: "เที่ยวเดียว (ผู้ใหญ่)", value: "¥800" },
        { label: "ปิดทำการ", value: "7–17 ธ.ค. 2026" },
        { label: "เที่ยวสุดท้ายขาขึ้นหน้าหนาว", value: "16:20" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ตั้งแต่ 18 ธันวาคม ให้ไปในวันที่ฟ้าใส และขึ้นกระเช้าขาขึ้นให้ทันภายใน 16:20 น. Mt. Fuji Pass ใช้ขึ้นกระเช้าไม่ได้ จึงต้องซื้อตั๋วไป-กลับ ¥1,200 หรือตั๋วชุด
        </>
      }
      sections={[
        {
          label: "วันปิดทำการ",
          title: "กระเช้า Mt. Fuji Panoramic Ropeway ปิดในเดือนธันวาคมไหม",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ปิด ตั้งแต่ 7 ถึง 17 ธันวาคม 2026 (ตามแผน 11 วัน) เพื่อตรวจสภาพประจำปีและเปลี่ยนอุปกรณ์ ร้านน้ำชาบนยอดเขาและชิงช้าก็ปิดด้วย กระเช้ากลับมาให้บริการวันที่ 18 ธันวาคม และเปิดตลอดช่วงปีใหม่
            </p>
          ),
          table: {
            head: ["วันที่ (หน้าหนาว 2026-27)", "สถานะ", "รายละเอียด"],
            rows: [
              ["สรุป", "ปิดเฉพาะ 7–17 ธันวาคม 2026", "วันอื่นเปิดทุกวัน รวมถึงช่วงปีใหม่"],
              ["7 ธันวาคม (จันทร์) – 17 ธันวาคม (พฤหัสบดี) 2026", "ปิด", "ตรวจสภาพประจำปีและเปลี่ยนอุปกรณ์ ร้านชาทานุกิ ลานโกริยากุ (Goriyaku Hiroba) และชิงช้าปิดด้วย"],
              ["18 ธันวาคม 2026 – 28 กุมภาพันธ์ 2027", "เปิด", "เที่ยวสุดท้ายหน้าหนาว: ขาขึ้น 16:20 น. ขาลง 16:40 น."],
              ["31 ธันวาคม – 3 มกราคม", "เปิด", "ไม่ปิดช่วงปีใหม่"],
              ["วันที่มีหิมะหรือน้ำแข็ง", "เปิดช้าหรืองดเดินรถทั้งวัน", "ต้องกำจัดหิมะและน้ำแข็งก่อน"],
              ["ลมแรง ฟ้าผ่า", "งดเดินรถโดยไม่แจ้งล่วงหน้า", "อาจต้องเดินลงเขา"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED}{" "}
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>ประกาศทางการ (mtfujiropeway.jp)</a> และ{" "}
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>FAQ ทางการ</a> ยังไม่มีประกาศปิดทำการวันอื่นในหน้าหนาว 2026-27
              </>
            ),
          },
        },
        {
          label: "เวลาเปิด",
          title: "หน้าหนาวกระเช้าเปิดถึงกี่โมง",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ตั้งแต่ 1 ธันวาคมถึง 28 กุมภาพันธ์ เที่ยวสุดท้ายขาขึ้นคือ 16:20 น. และเที่ยวสุดท้ายขาลงคือ 16:40 น. ช่วงอื่นของปีคือ 17:00 น. และ 17:20 น. ผู้ให้บริการไม่ได้ประกาศเวลาเที่ยวแรกแบบตายตัว และหากอากาศไม่ดี เที่ยวสุดท้ายอาจเร็วขึ้น
            </p>
          ),
          table: {
            head: ["เดือน", "เที่ยวสุดท้ายขาขึ้น", "เที่ยวสุดท้ายขาลง"],
            rows: [
              ["สรุป: ธันวาคม – กุมภาพันธ์", "16:20", "16:40"],
              ["ธันวาคม (ยกเว้น 7–17 ธันวาคม 2026)", "16:20", "16:40"],
              ["มกราคม – กุมภาพันธ์", "16:20", "16:40"],
              ["มีนาคม – พฤศจิกายน", "17:00", "17:20"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED}{" "}
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>FAQ ทางการ (mtfujiropeway.jp/faq/)</a> กระเช้าออกทุก 5–10 นาที ไม่ต้องจองล่วงหน้า เวลาเปิดให้บริการประกาศไว้ที่{" "}
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>หน้าแรกของเว็บไซต์ทางการ</a>
              </>
            ),
          },
        },
        {
          label: "ราคา",
          title: "กระเช้า Mt. Fuji Panoramic Ropeway ราคาเท่าไร",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ผู้ใหญ่ (ตั้งแต่มัธยมต้นขึ้นไป) ไป-กลับ ¥1,200 และนักเรียนประถม ¥600 ตั้งแต่ 1 พฤศจิกายน 2026 ตั๋วชุดที่รวมเรือในทะเลสาบ รถบัสวนรอบ หรือรถไฟ Fujikyu ใช้ได้ 2 วัน
            </p>
          ),
          table: {
            head: ["ตั๋ว", "ผู้ใหญ่", "เด็ก"],
            rows: [
              ["สรุป: ไป-กลับ (ผู้มาเที่ยวส่วนใหญ่)", "¥1,200", "¥600"],
              ["เที่ยวเดียว", "¥800", "¥400"],
              ["ไป-กลับ ส่วนลดผู้พิการ", "¥600", "¥300"],
              ["สุนัขขนาดเล็กหรือกลาง ไป-กลับ", "¥600", "—"],
              ["ตั๋วชุดกระเช้าและเรือ (2 วัน)", "¥1,700", "¥850"],
              ["ตั๋วชุดกระเช้าและรถรับส่งสวนโออิชิ (2 วัน ซื้อออนไลน์)", "¥2,500", "¥1,500"],
              ["Fujikyu Rail & Rope Coupon (2 วัน ซื้อออนไลน์)", "¥2,700", "¥1,350"],
              ["บัตรท่องเที่ยวรอบคาวากุจิโกะพร้อมรถบัส (2 วัน)", "¥3,300", "¥1,650"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุด: {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>ราคาทางการ (mtfujiropeway.jp/guide/)</a> จุดขายตั๋วรับบัตรชำระเงิน บัตร IC สำหรับการเดินทาง และ WeChat Pay ส่วน Klook ขายตั๋วไป-กลับในราคาของ Klook เอง
              </>
            ),
          },
          ctas: bookCtas,
        },
        {
          label: "วิว",
          title: "หน้าหนาวมองเห็นภูเขาไฟฟูจิจากยอดเขาไหม",
          body: (
            <p className={styles.bodyText}>
              หน้าหนาวเป็นฤดูที่ดีกว่า FAQ ของผู้ให้บริการระบุว่าหน้าหนาวมีฝนและหิมะน้อยกว่า โอกาสเห็นภูเขาไฟฟูจิจึงสูงขึ้น จุดชมวิวความสูง 1,075 เมตรมองเห็นภูเขาไฟฟูจิและทะเลสาบคาวากุจิโกะทั้งทะเลสาบ และในวันที่ฟ้าใสจะเห็นเทือกเขาแอลป์ตอนใต้ด้วย หลังมีน้ำค้างแข็ง จุดชมวิวและบันไดอาจเป็นน้ำแข็ง และอุณหภูมิต่ำกว่าโตเกียวประมาณ 2–3°C ก่อนขึ้นไป ให้ดู{" "}
              <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>กล้องถ่ายทอดสด 4K บนเว็บไซต์ทางการ</a>
            </p>
          ),
        },
        {
          label: "พาส",
          title: "ใช้ Mt. Fuji Pass ขึ้นกระเช้าได้ไหม",
          body: (
            <>
              <p className={styles.bodyText}>
                ไม่ได้ <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass (ภาษาอังกฤษ)</Link> (ผู้ใหญ่ 1 วัน ¥7,500, 2 วัน ¥10,200, 3 วัน ¥12,400) ใช้กับรถบัสและรถไฟของ Fujikyu ได้ และสถานที่ 20 แห่งในโบรชัวร์ของ Fujikyu ไม่มีกระเช้านี้ ตั๋วชุดของกระเช้าเองคือ Fujikyu Rail &amp; Rope Coupon ราคา ¥2,700 รวมกระเช้าไป-กลับและรถไฟ Fujikyu 2 วัน ซื้อได้ทางออนไลน์
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                ตรวจสอบล่าสุด: {CHECKED}{" "}
                <a href={PASS} target="_blank" rel="noopener" style={srcStyle}>หน้า Mt. Fuji Pass ทางการ</a> และโบรชัวร์{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>ตั๋วชุดของกระเช้า</a>
              </p>
            </>
          ),
        },
        {
          label: "การจอง",
          title: "ควรจองทัวร์ ซื้อตั๋ว หรือซื้อพาส",
          body: (
            <p className={styles.bodyText}>
              ไม่ต้องจอง ต่อคิวและซื้อตั๋วที่สถานีตีนเขาได้เลย การซื้อตั๋วล่วงหน้าช่วยแค่ไม่ต้องซื้อตั๋วที่จุดขาย ทัวร์ 1 วันจากโตเกียวเหมาะกับคนที่อยากจองรถบัสและจุดเที่ยวรอบทะเลสาบในครั้งเดียว ส่วน Mt. Fuji Pass เหมาะกับคนที่นั่งรถบัสเที่ยวรอบทะเลสาบทั้งห้า 2–3 วัน จากสถานีคาวากุจิโกะไปสถานีตีนเขาใช้เวลาประมาณ 15 นาที ทั้งเดินเท้าและนั่งรถบัสวนรอบคาวากุจิโกะ
            </p>
          ),
          ctas: bookCtas,
        },
      ]}
      sameDay={{
        heading: "วันเดียวกัน: เที่ยวรอบทะเลสาบคาวากุจิโกะ",
        intro: "พิพิธภัณฑ์กล่องดนตรีอยู่บนเส้นทางรถบัสวนรอบคาวากุจิโกะ และ Fuji-Q Highland ก็อยู่ในพื้นที่ทะเลสาบทั้งห้าของภูเขาไฟฟูจิเช่นกัน",
        tours: [
          withKlookLocale(kawaguchikoMusicForestTicket, LOCALE, {
            title: "ตั๋ว Kawaguchiko Music Forest Museum",
            desc: "ตั๋วเข้าพิพิธภัณฑ์กล่องดนตรีและสวนริมทะเลสาบคาวากุจิโกะ มีการแสดงออร์แกนในห้องโถง",
          }),
          withKlookLocale(fujiQHighlandAdmission, LOCALE, {
            title: "ตั๋วเข้าสวน Fuji-Q Highland",
            desc: "เข้าสวนโดยไม่มีพาสเครื่องเล่น เหมาะกับคนที่ไปชมวิวภูเขาไฟฟูจิและโซนธีม",
          }),
          withKlookLocale(mtFujiMultiAttractionPass, LOCALE, {
            title: "Mt. Fuji Pass (1, 2 หรือ 3 วัน)",
            desc: "พาสของ Fujikyu สำหรับชาวต่างชาติ ใช้กับรถบัสและรถไฟรอบภูเขาไฟฟูจิได้ พร้อมสิทธิ์เข้าชมและส่วนลดที่สถานที่ท่องเที่ยวริมทะเลสาบ",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          วางแผนทั้งวันได้ที่ <Link href="/th/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>เที่ยวคาวากุจิโกะ 1 วันจากโตเกียว</Link>{" "}
          <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>เที่ยวภูเขาไฟฟูจิ 1 วันจากโตเกียว (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass (ภาษาอังกฤษ)</Link> ถ้าค้างคืน{" "}
          <Link href="/guides/attractions/mt-fuji-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวภูเขาไฟฟูจิ 2 วัน (ภาษาอังกฤษ)</Link> จัดกระเช้าไว้ในวันที่ 1 คู่กับสวนโออิชิ และ{" "}
          <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>เรียวกังคาวากุจิโกะที่เห็นวิวภูเขาไฟฟูจิ (ภาษาอังกฤษ)</Link> อยู่ไม่ไกล เดินหรือนั่งรถบัสไปได้ เครื่องเล่นใกล้ ๆ ดูได้ที่{" "}
          <Link href="/th/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>ตั๋วฟูจิคิว ไฮแลนด์</Link> ถ้าอยากชมภูเขาไฟฟูจิจากอีกมุม{" "}
          <Link href="/guides/attractions/mishima-skywalk-tickets" hrefLang="en" style={linkStyle}>Mishima Skywalk (ภาษาอังกฤษ)</Link> ผู้ใหญ่เริ่มต้น ¥1,100 และเปิดทุกวัน
        </p>
      }
      faq={[
        {
          q: "กระเช้า Mt. Fuji Panoramic Ropeway ปิดในเดือนธันวาคมไหม",
          a: `ปิดเฉพาะ 7 ถึง 17 ธันวาคม 2026 (ตามแผน) เพื่อตรวจสภาพประจำปีและเปลี่ยนอุปกรณ์ กลับมาให้บริการวันที่ 18 ธันวาคม และเปิดช่วงปีใหม่ ตั้งแต่ 1 ธันวาคมถึง 28 กุมภาพันธ์ เที่ยวสุดท้ายขาขึ้นคือ 16:20 น. ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "กระเช้า Mt. Fuji Panoramic Ropeway ราคาเท่าไร",
          a: `ผู้ใหญ่ไป-กลับ ¥1,200 เที่ยวเดียว ¥800 เด็ก ¥600 และ ¥400 ราคานี้ใช้ตั้งแต่ 1 พฤศจิกายน 2026 ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "กระเช้าเปิดถึงกี่โมง",
          a: "ตั้งแต่ 1 ธันวาคมถึง 28 กุมภาพันธ์ เที่ยวสุดท้ายขาขึ้นคือ 16:20 น. และขาลง 16:40 น. ตั้งแต่มีนาคมถึงพฤศจิกายนคือ 17:00 น. และ 17:20 น. สภาพอากาศอาจทำให้เที่ยวสุดท้ายเร็วขึ้น",
        },
        {
          q: "หน้าหนาวมองเห็นภูเขาไฟฟูจิจากยอดเขาไหม",
          a: "หน้าหนาวมีโอกาสเห็นมากที่สุด ผู้ให้บริการระบุว่าช่วงนี้ฝนและหิมะน้อยกว่า จึงเห็นภูเขาไฟฟูจิจากจุดชมวิวความสูง 1,075 เมตรได้บ่อยกว่า เว็บไซต์ทางการมีกล้องถ่ายทอดสดจากจุดชมวิว",
        },
        {
          q: "ใช้ Mt. Fuji Pass ขึ้นกระเช้าได้ไหม",
          a: "ไม่ได้ Mt. Fuji Pass ใช้กับรถบัสและรถไฟของ Fujikyu และไม่มีกระเช้านี้ในรายการ ส่วน Fujikyu Rail & Rope Coupon (¥2,700 ซื้อออนไลน์) รวมกระเช้าไป-กลับกับรถไฟ Fujikyu 2 วัน",
        },
      ]}
      related={[
        { href: "/th/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "เที่ยวคาวากุจิโกะ 1 วัน" },
        { href: "/guides/attractions/mt-fuji-2-day-itinerary", title: "แผนเที่ยวภูเขาไฟฟูจิ 2 วัน (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/fuji-q-highland-tickets", title: "ตั๋วฟูจิคิว ไฮแลนด์" },
        { href: "/guides/transport/mt-fuji-pass", title: "Mt. Fuji Pass (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/kawaguchiko-music-forest-museum-tickets", title: "Kawaguchiko Music Forest Museum (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "ชมภูเขาไฟฟูจิจากคาจิคาจิยามะ",
        desc: "ตั๋วกระเช้าลอยฟ้า Mt. Fuji Panoramic Ropeway ไป-กลับ",
        label: "ดูตั๋วกระเช้า →",
      }}
    />
  );
}
