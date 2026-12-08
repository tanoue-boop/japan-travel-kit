import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/niseko-lift-ticket) as of 2026-12-03 (task
// jtk-20261203-TR02): same answer, stats, five sections, two tables, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// niseko.ne.jp, hanazononiseko.com, grand-hirafu.jp and annupuri.info on 3 Dec 2026; nothing is
// added. Title term: บัตรลิฟต์สกีนิเซโกะ — นิเซโกะ as in /th/guides/attractions/niseko-ski-tours and
// Thai results (todolist-japan.com/th "บัตรลิฟต์ 2026–27", snowmonkeyresorts.com/th), บัตรลิฟต์สกี per
// the Thai ski wording rule. Area names stay in Latin as on the niseko-ski-tours edition.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/niseko-lift-ticket";
const CHECKED = dateLabel("2026-12-03", LOCALE);
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";
const TICKET_URL = klookFor(nisekoLiftTicketGearDelivery.url, LOCALE);
const RENTAL_URL = klookFor(nisekoSkiSnowboardRental.url, LOCALE);
const SHUTTLE_URL = klookFor(nisekoResortShuttleBus.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ThNisekoLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<WinterSkiSameDayCards page="nisekoLift" />}
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกีนิเซโกะ"
      title="บัตรลิฟต์สกีนิเซโกะ 2026-27: ราคา"
      description="บัตรลิฟต์สกีนิเซโกะ All Mountain Pass ไฮซีซันวันละ ¥13,500 ช่วงปกติ ¥12,600 เด็ก ¥8,100"
      h1={<>บัตรลิฟต์สกีนิเซโกะ 2026-27: <br />All Mountain Pass เทียบบัตรเฉพาะรีสอร์ต</>}
      subtitle="บัตรลิฟต์สกีนิเซโกะฤดูกาล 2026-27 เทียบ All Mountain Pass ที่ใช้ได้ทั้ง 4 พื้นที่ กับบัตร Hirafu + Hanazono และบัตร Annupuri แบบ 1 วัน 2 วัน 5 วัน ช่วงบ่าย และกลางคืน"
      badges={[`ตรวจสอบข้อมูลเมื่อ ${CHECKED}`, "บัตร 1 วันช่วงไฮซีซัน ¥13,500", "ลานสกีทั้ง 4 แห่งเชื่อมต่อกัน"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Niseko United All Mountain Pass 1 วัน ราคาที่เคาน์เตอร์สำหรับผู้ใหญ่คือ <strong>¥13,500 ช่วงไฮซีซัน</strong> (24 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027) และ <strong>¥12,600 ช่วงปกติ</strong> (12–23 ธันวาคม และ 1–22 มีนาคม) บัตรเฉพาะรีสอร์ต Grand Hirafu + Hanazono ราคา ¥12,500 ช่วงไฮซีซัน ถูกกว่า ¥1,000 และบัตร 1 วันเฉพาะ Annupuri ราคา ¥7,800 ถูกกว่า ¥5,700 ถ้าซื้อ All Mountain Pass ออนไลน์ บัตร 1 วันช่วงไฮซีซันจะมีราคา ¥12,800
          </p>
          <p className={styles.bodyText}>
            บัตร All Mountain Pass แบบ 1 วันสำหรับเด็กอายุ 4–12 ปี ราคา ¥8,100 ในช่วงไฮซีซัน และเด็กอายุต่ำกว่า 4 ปีขึ้นลิฟต์ฟรี บัตรช่วงต้นฤดูกาล (28 พฤศจิกายน ถึง 11 ธันวาคม 2026) ขายที่รีสอร์ตเท่านั้น Klook จำหน่ายบัตรลิฟต์สกี Hirafu และ Hanazono พร้อมบริการเช่าอุปกรณ์สกีและจัดส่งถึงโรงแรม ข้อมูลจากเว็บไซต์ Niseko United และเว็บไซต์ของแต่ละรีสอร์ต ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกีนิเซโกะใน Klook →" }}
      stats={[
        { label: "บัตร All Mountain แบบ 1 วัน ช่วงไฮซีซัน", value: "¥13,500" },
        { label: "บัตร All Mountain แบบ 1 วัน ช่วงปกติ", value: "¥12,600" },
        { label: "บัตร Hirafu + Hanazono แบบ 1 วัน ช่วงไฮซีซัน", value: "¥12,500" },
        { label: "บัตร 1 วันสำหรับเด็กอายุ 4–12 ปี ช่วงไฮซีซัน", value: "¥8,100" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> All Mountain Pass แพงกว่าบัตร Hirafu + Hanazono วันละ ¥1,000 และยังใช้ขึ้นลิฟต์ที่ Niseko Village และ Annupuri ได้ด้วย หากพักที่ Hirafu และมีเวลาเที่ยวเพียงไม่กี่วัน บัตรราคาถูกกว่านี้ใช้เล่นสกีได้ประมาณ 60% ของพื้นที่เล่นสกีทั้งหมด
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกีนิเซโกะ 2026-27 ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              All Mountain Pass ผู้ใหญ่ราคาที่เคาน์เตอร์วันละ ¥13,500 ช่วงไฮซีซัน และ ¥12,600 ช่วงปกติ ผู้ที่อายุ 13–15 ปีและผู้สูงอายุ 65 ปีขึ้นไปจ่าย ¥11,500 ช่วงไฮซีซัน ในช่วงต้นฤดูกาลและฤดูใบไม้ผลิ ราคาบัตร 1 วันจะลดลงเหลือ ¥8,800 (All Mountain) และ ¥7,800 (Hirafu + Hanazono) และในช่วงท้ายฤดูสกี (5 เมษายน ถึง 5 พฤษภาคม 2027) เหลือ ¥6,300 บัตร All Mountain แบบตลอดฤดูกาลสำหรับผู้ใหญ่ราคา ¥184,400 ดู{" "}
              <a href={SEASON} target="_blank" rel="noopener" style={linkStyle}>หน้าบัตรตลอดฤดูกาลอย่างเป็นทางการ</a>
            </p>
          ),
          table: {
            head: ["ประเภทบัตร (ราคาที่เคาน์เตอร์)", "All Mountain ไฮซีซัน", "All Mountain ช่วงปกติ", "Hirafu + Hanazono ไฮซีซัน", "Hirafu + Hanazono ช่วงปกติ"],
            rows: [
              ["1 วัน ผู้ใหญ่", "¥13,500", "¥12,600", "¥12,500", "¥11,600"],
              ["1 วัน เด็ก 4–12 ปี", "¥8,100", "¥7,600", "¥7,500", "¥7,000"],
              ["2 วัน ผู้ใหญ่", "¥26,500", "¥24,700", "¥24,500", "¥22,700"],
              ["2 วัน เด็ก 4–12 ปี", "¥15,900", "¥14,800", "¥14,700", "¥13,600"],
              ["5 วัน ผู้ใหญ่", "¥65,500", "¥61,000", "¥60,500", "¥56,000"],
              ["5 วัน เด็ก 4–12 ปี", "¥39,300", "¥36,600", "¥36,300", "¥33,600"],
              ["ช่วงบ่าย 4 ชั่วโมง ผู้ใหญ่", "ไม่มีขาย", "ไม่มีขาย", "¥8,900", "¥8,300"],
              ["ช่วงบ่าย 4 ชั่วโมง เด็ก", "ไม่มีขาย", "ไม่มีขาย", "¥5,300", "¥5,000"],
              ["บัตรเล่นสกีเฉพาะช่วงกลางคืนสำหรับผู้ใหญ่", "รวมอยู่ในบัตร 1 วัน", "รวมอยู่ในบัตร 1 วัน", "¥6,900", "¥6,400"],
              ["บัตรเล่นสกีเฉพาะช่วงกลางคืนสำหรับเด็ก", "รวมอยู่ในบัตร 1 วัน", "รวมอยู่ในบัตร 1 วัน", "¥4,100", "¥3,800"],
              ["บัตร 50 ชั่วโมงสำหรับผู้ใหญ่ (จำหน่ายทางออนไลน์เท่านั้น)", "¥121,200", "¥121,200", "¥103,300", "¥103,300"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลเมื่อ {CHECKED} ราคาบัตรออนไลน์ถูกกว่าราคาที่เคาน์เตอร์ประมาณ 5% เคาน์เตอร์ของ Grand Hirafu ไม่ขายบัตร Hirafu + Hanazono แบบ 4–7 วัน แหล่งข้อมูล: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "หน้าบัตรลิฟต์ hanazononiseko.com")} Klook จำหน่ายแพ็กเกจบัตรลิฟต์สกี Hirafu และ Hanazono พร้อมบริการเช่าอุปกรณ์ โดยกำหนดราคาเอง ตรวจสอบว่าแต่ละตัวเลือกใช้กับพื้นที่ใดได้บ้าง
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "บัตรลิฟต์สกีนิเซโกะ + เช่าอุปกรณ์ใน Klook →" },
            { href: RENTAL_URL, label: "จองบริการเช่าอุปกรณ์สกีในนิเซโกะ →" },
            { href: SHUTTLE_URL, label: "จองรถบัสรับส่งนิเซโกะ →" },
          ],
        },
        {
          label: "เลือกบัตร",
          title: "ควรซื้อ All Mountain Pass หรือบัตรเฉพาะรีสอร์ต?",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                หากต้องการเล่นสกีที่ Niseko Village หรือ Annupuri นอกเหนือจาก Hirafu ให้ซื้อ All Mountain Pass ซึ่งแพงกว่าบัตร Hirafu + Hanazono วันละ ¥1,000 ช่วงไฮซีซัน Hanazono ระบุว่าผู้ถือบัตรสามารถเล่นสกีได้ประมาณ 60% ของพื้นที่เล่นสกีทั้งหมด ผู้ถือ All Mountain Pass สามารถใช้บริการรถบัส Niseko United Shuttle ที่วิ่งเชื่อมระหว่างลานสกีได้ และ Niseko United ระบุว่าผู้ถือบัตรลิฟต์เฉพาะรีสอร์ตไม่สามารถใช้บริการรถบัสนี้ได้
              </p>
            </>
          ),
          table: {
            head: ["บัตร 1 วัน ผู้ใหญ่", "พื้นที่", "ไฮซีซัน", "ช่วงปกติ"],
            rows: [
              ["All Mountain Pass", "Hirafu, Hanazono, Niseko Village, Annupuri", "¥13,500", "¥12,600"],
              ["Hirafu + Hanazono", "Grand Hirafu, Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri + Niseko Village", "Annupuri, Niseko Village", "¥11,600", "¥11,100"],
              ["เฉพาะ Annupuri", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลเมื่อ {CHECKED} ราคาที่เคาน์เตอร์ แหล่งข้อมูล: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "หน้าบัตรลิฟต์ hanazononiseko.com")}, {ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}{" "}
                การเดินทาง: <Link href="/th/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>การเดินทางจากซัปโปโรไปนิเซโกะ</Link>{" "}
                ย่านที่พัก: <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>พักที่ไหนในนิเซโกะ (ภาษาอังกฤษ)</Link>{" "}
                คอร์สเรียนสกีและทัวร์พร้อมไกด์: <Link href="/th/guides/attractions/niseko-ski-tours" style={linkStyle}>เล่นสกีที่นิเซโกะ</Link>
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "จองบัตรลิฟต์สกีนิเซโกะใน Klook →" },
            { href: SHUTTLE_URL, label: "ดูรถบัสรับส่งระหว่างสนามบินกับนิเซโกะบน Klook →" },
          ],
        },
        {
          label: "ซื้อออนไลน์",
          title: "ซื้อบัตรลิฟต์สกีนิเซโกะออนไลน์ได้ไหม?",
          body: (
            <p className={styles.bodyText}>
              ได้ สำหรับบัตรที่ใช้ตั้งแต่วันที่ 12 ธันวาคมเป็นต้นไป บัตรแบบ 1–12 วัน บัตร 50 ชั่วโมง และบัตรตลอดฤดูกาลมีขายออนไลน์ ซื้อในวันที่ใช้ก็ได้ และถูกกว่าที่เคาน์เตอร์ประมาณ 5% การซื้อออนไลน์ครั้งแรกต้องชำระค่าบัตร IC คนละ ¥500 ซึ่งไม่สามารถขอคืนได้ และการซื้อออนไลน์รับชำระด้วยบัตรเครดิตเท่านั้น สแกน QR Code ที่เครื่องออกบัตรของลานสกีแห่งใดก็ได้จากทั้ง 4 แห่งเพื่อรับบัตร และบัตรใช้ได้ 15 นาทีหลังชำระเงิน บัตรช่วงต้นฤดูกาลซื้อได้ที่เคาน์เตอร์เท่านั้น ส่วนบัตรฟรีสำหรับเด็กอายุต่ำกว่า 4 ปีต้องรับที่เคาน์เตอร์ และบัตรที่ซื้อออนไลน์ยกเลิกไม่ได้{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>ซื้อบัตรลิฟต์สกีออนไลน์ผ่านเว็บไซต์ทางการ</a>
            </p>
          ),
        },
        {
          label: "สกีกลางคืน",
          title: "บัตรลิฟต์สกีรวมการเล่นสกีช่วงกลางคืนด้วยไหม?",
          body: (
            <p className={styles.bodyText}>
              รวมอยู่ในบัตร 1 วัน ตั้งแต่ 12 ธันวาคม 2026 ถึง 22 มีนาคม 2027 บัตร All Mountain แบบรายวันใช้ได้จนถึงเวลาปิดให้บริการสกีช่วงกลางคืนในวันสุดท้ายที่บัตรมีผล All Mountain Pass ไม่มีบัตรกลางคืนอย่างเดียว บัตรกลางคืนอย่างเดียวของ Hirafu + Hanazono (16:00–19:00) ราคา ¥6,900 ช่วงไฮซีซัน และ Annupuri ขายบัตรช่วง 16:30–19:30 ราคา ¥3,700{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>หน้าบัตรลิฟต์อย่างเป็นทางการ</a>
            </p>
          ),
        },
        {
          label: "ช่วงเปิดให้บริการ",
          title: "ลานสกีแต่ละแห่งเปิดให้บริการถึงเมื่อไรในฤดูกาล 2026-27?",
          body: (
            <p className={styles.bodyText}>
              ลานสกีทั้ง 4 แห่งเปิดให้บริการเมื่อ 28 พฤศจิกายน 2026 Grand Hirafu และ Annupuri มีกำหนดเปิดถึง 5 พฤษภาคม 2027 Hanazono ถึง 11 เมษายน และ Niseko Village ถึง 4 เมษายน บัตรหลายวันต้องใช้ในวันติดต่อกัน และผู้ซื้อต้องเป็นผู้ใช้บัตรเอง กำหนดการเปิดให้บริการอาจเปลี่ยนแปลงตามปริมาณหิมะ{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองบัตรลิฟต์สกีนิเซโกะใน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "บริการเช่าอุปกรณ์และการเดินทางสำหรับทริปนิเซโกะ",
        intro: "นักท่องเที่ยวที่ไปเล่นสกีในนิเซโกะส่วนใหญ่มักจองบริการเช่าอุปกรณ์และรถบัสรับส่งไปยังลานสกีด้วย",
        tours: [
          withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
            title: "เช่าสกีและสโนว์บอร์ดนิเซโกะ (Rhythm, Hirafu)",
            desc: "จองสกีหรือสโนว์บอร์ด รองเท้า และชุดเสื้อผ้าสกีก่อนเดินทาง แล้วไปรับอุปกรณ์ที่ Hirafu ใกล้ลิฟต์สกี",
          }),
          withKlookLocale(nisekoResortShuttleBus, LOCALE, {
            title: "รถบัสรับส่งนิเซโกะ (สนามบินนิวชิโตเสะและซัปโปโร)",
            desc: "รถบัสตรงระหว่างนิเซโกะกับสนามบินนิวชิโตเสะหรือซัปโปโร การจองรวมการขนสัมภาระ ได้แก่ อุปกรณ์สกีและกระเป๋า 1 ใบต่อคน",
          }),
          withKlookLocale(rusutsuLiftPassBusSapporo, LOCALE, {
            title: "บัตรลิฟต์สกีรุสึทสึ 1 วัน พร้อมรถบัสจากซัปโปโร",
            desc: "บัตรลิฟต์สกีรุสึทสึ 1 วัน พร้อมรถบัสสกีไปกลับจากใจกลางซัปโปโร บัตรลิฟต์สกีใช้ได้เฉพาะวันที่เดินทางด้วยรถบัส",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          การเดินทางจากสนามบินหรือจากตัวเมือง: <Link href="/th/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>รถบัสจากซัปโปโรไปนิเซโกะ</Link> พร้อมตารางเวลารถบัสไปลานสกีช่วงฤดูหนาว{" "}
          ที่พักใกล้ลิฟต์สกี: <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>พักที่ไหนในนิเซโกะ (ภาษาอังกฤษ)</Link> เปรียบเทียบย่าน Hirafu, Niseko Village, Annupuri และ Kutchan{" "}
          ข้อมูลคอร์สเรียนสกีและลานสกีทั้ง 4 แห่ง ดูได้ที่ <Link href="/th/guides/attractions/niseko-ski-tours" style={linkStyle}>เล่นสกีที่นิเซโกะ</Link> และ{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>แผนการเดินทางไปเล่นสกีในญี่ปุ่น (ภาษาอังกฤษ)</Link> สำหรับกิจกรรมอื่น ๆ ในฮอกไกโดช่วงฤดูหนาว ดูได้ที่{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" hrefLang="en" style={linkStyle}>ทัวร์ฤดูหนาวฮอกไกโด (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/attractions/sapporo-ski-day-trip" hrefLang="en" style={linkStyle}>ทริปเล่นสกี 1 วันจากซัปโปโร (ภาษาอังกฤษ)</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น (ภาษาอังกฤษ)</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกีนิเซโกะ 2026-27 ราคาเท่าไร?",
          a: `Niseko United All Mountain Pass 1 วัน ราคาที่เคาน์เตอร์สำหรับผู้ใหญ่คือ ¥13,500 ช่วงไฮซีซัน (24 ธ.ค. 2026–28 ก.พ. 2027) ¥12,600 ช่วงปกติ และ ¥8,800 ช่วงต้นฤดูกาลและฤดูใบไม้ผลิ ซื้อออนไลน์ถูกกว่าประมาณ 5% ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "ควรซื้อ All Mountain Pass หรือบัตรเฉพาะรีสอร์ต?",
          a: "All Mountain Pass ใช้ได้กับ Grand Hirafu, Hanazono, Niseko Village และ Annupuri ราคาวันละ ¥13,500 ช่วงไฮซีซัน บัตร Hirafu + Hanazono ราคา ¥12,500 และบัตร 1 วันเฉพาะ Annupuri ราคา ¥7,800 แต่ผู้ถือบัตรลิฟต์เฉพาะรีสอร์ตไม่สามารถใช้บริการรถบัส Niseko United Shuttle ได้",
        },
        {
          q: "ซื้อบัตรลิฟต์สกีนิเซโกะออนไลน์ได้ไหม?",
          a: "ได้ ยกเว้นช่วงต้นฤดูกาล (28 พ.ย.–11 ธ.ค. 2026) บัตรออนไลน์ถูกกว่าประมาณ 5% การซื้อครั้งแรกมีค่าบัตร IC ¥500 และรับบัตรได้ที่เครื่องออกบัตรในพื้นที่ใดก็ได้จาก 4 พื้นที่",
        },
        {
          q: "บัตรลิฟต์สกีนิเซโกะรวมสกีกลางคืนไหม?",
          a: "รวม ตั้งแต่ 12 ธ.ค. 2026 ถึง 22 มี.ค. 2027 บัตร All Mountain รายวันใช้ได้จนสกีกลางคืนปิดในวันสุดท้าย บัตรกลางคืนอย่างเดียวของ Hirafu + Hanazono ราคา ¥6,900 ช่วงไฮซีซัน",
        },
        {
          q: "บัตรลิฟต์สกีนิเซโกะสำหรับเด็กราคาเท่าไร?",
          a: "เด็กอายุ 4–12 ปีจ่ายวันละ ¥8,100 ช่วงไฮซีซัน และ ¥7,600 ช่วงปกติสำหรับ All Mountain Pass สำหรับผู้ที่มีอายุ 13–15 ปี ราคาบัตรอยู่ที่ ¥11,500 และ ¥10,700 ตามลำดับ เด็กอายุ 3 ปีหรือต่ำกว่าขึ้นลิฟต์ฟรีเมื่อรับบัตรที่เคาน์เตอร์",
        },
      ]}
      related={[
        { href: "/th/guides/attractions/niseko-ski-tours", title: "เล่นสกีที่นิเซโกะ" },
        { href: "/guides/attractions/rusutsu-lift-ticket", title: "ราคาบัตรลิฟต์สกีรุสึทสึ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "ราคาบัตรลิฟต์สกีคิโรโระ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "แผนการเดินทางไปเล่นสกีในญี่ปุ่น (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "เล่นสกีที่นิเซโกะ พร้อมบริการส่งอุปกรณ์ถึงที่พัก",
        desc: "บัตรลิฟต์สกีนิเซโกะ พร้อมบริการเช่าอุปกรณ์และจัดส่งถึงที่พัก",
        label: "ดูบัตรลิฟต์สกีนิเซโกะ →",
      }}
    />
  );
}
