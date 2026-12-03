import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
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
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกีนิเซโกะ"
      title="บัตรลิฟต์สกีนิเซโกะ 2026-27: ราคา"
      description="บัตรลิฟต์สกีนิเซโกะ All Mountain Pass ไฮซีซันวันละ ¥13,500 ช่วงปกติ ¥12,600 เด็ก ¥8,100"
      h1={<>บัตรลิฟต์สกีนิเซโกะ 2026-27: <br />All Mountain Pass เทียบบัตรเฉพาะรีสอร์ต</>}
      subtitle="บัตรลิฟต์สกีนิเซโกะฤดูกาล 2026-27 เทียบ All Mountain Pass ที่ใช้ได้ทั้ง 4 พื้นที่ กับบัตร Hirafu + Hanazono และบัตร Annupuri แบบ 1 วัน 2 วัน 5 วัน ช่วงบ่าย และกลางคืน"
      badges={[`ตรวจสอบ ${CHECKED}`, "ไฮซีซันวันละ ¥13,500", "4 พื้นที่เชื่อมกัน"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Niseko United All Mountain Pass 1 วัน ราคาที่เคาน์เตอร์สำหรับผู้ใหญ่คือ <strong>¥13,500 ช่วงไฮซีซัน</strong> (24 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027) และ <strong>¥12,600 ช่วงปกติ</strong> (12–23 ธันวาคม และ 1–22 มีนาคม) บัตรเฉพาะรีสอร์ต Grand Hirafu + Hanazono ราคา ¥12,500 ช่วงไฮซีซัน ถูกกว่า ¥1,000 และบัตร 1 วันเฉพาะ Annupuri ราคา ¥7,800 ถูกกว่า ¥5,700 ถ้าซื้อ All Mountain Pass ออนไลน์ ราคาวันไฮซีซันจะเหลือ ¥12,800
          </p>
          <p className={styles.bodyText}>
            เด็กอายุ 4–12 ปีจ่าย ¥8,100 ต่อวันช่วงไฮซีซันสำหรับ All Mountain Pass และเด็กอายุต่ำกว่า 4 ปีขึ้นลิฟต์ฟรี บัตรช่วงต้นฤดูกาล (28 พฤศจิกายน ถึง 11 ธันวาคม 2026) ขายที่รีสอร์ตเท่านั้น Klook ขายบัตรลิฟต์สกี Hirafu และ Hanazono พร้อมบริการส่งชุดอุปกรณ์สกีถึงโรงแรม ข้อมูลจากเว็บไซต์ Niseko United และเว็บไซต์ของแต่ละรีสอร์ต ตรวจสอบ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกีนิเซโกะใน Klook →" }}
      stats={[
        { label: "All Mountain 1 วัน ไฮซีซัน", value: "¥13,500" },
        { label: "All Mountain 1 วัน ช่วงปกติ", value: "¥12,600" },
        { label: "Hirafu + Hanazono 1 วัน ไฮซีซัน", value: "¥12,500" },
        { label: "เด็ก 4–12 ปี 1 วัน ไฮซีซัน", value: "¥8,100" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> All Mountain Pass แพงกว่าบัตร Hirafu + Hanazono วันละ ¥1,000 และใช้ที่ Niseko Village กับ Annupuri ได้ด้วย ถ้าพักที่ Hirafu และอยู่ไม่กี่วัน บัตรที่ถูกกว่าใช้ได้กับพื้นที่สกีประมาณ 60%
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกีนิเซโกะ 2026-27 ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              All Mountain Pass ผู้ใหญ่ราคาที่เคาน์เตอร์วันละ ¥13,500 ช่วงไฮซีซัน และ ¥12,600 ช่วงปกติ ผู้ที่อายุ 13–15 ปีและผู้สูงอายุ 65 ปีขึ้นไปจ่าย ¥11,500 ช่วงไฮซีซัน ช่วงต้นฤดูกาลและฤดูใบไม้ผลิ ราคา 1 วันลดลงเหลือ ¥8,800 (All Mountain) และ ¥7,800 (Hirafu + Hanazono) และช่วงสุดท้าย (5 เมษายน ถึง 5 พฤษภาคม 2027) เหลือ ¥6,300 บัตรตลอดฤดูกาล All Mountain สำหรับผู้ใหญ่ราคา ¥184,400 ดู{" "}
              <a href={SEASON} target="_blank" rel="noopener" style={linkStyle}>หน้าบัตรตลอดฤดูกาลอย่างเป็นทางการ</a>
            </p>
          ),
          table: {
            head: ["บัตร (ราคาที่เคาน์เตอร์)", "All Mountain ไฮซีซัน", "All Mountain ช่วงปกติ", "Hirafu + Hanazono ไฮซีซัน", "Hirafu + Hanazono ช่วงปกติ"],
            rows: [
              ["1 วัน ผู้ใหญ่", "¥13,500", "¥12,600", "¥12,500", "¥11,600"],
              ["1 วัน เด็ก 4–12 ปี", "¥8,100", "¥7,600", "¥7,500", "¥7,000"],
              ["2 วัน ผู้ใหญ่", "¥26,500", "¥24,700", "¥24,500", "¥22,700"],
              ["2 วัน เด็ก 4–12 ปี", "¥15,900", "¥14,800", "¥14,700", "¥13,600"],
              ["5 วัน ผู้ใหญ่", "¥65,500", "¥61,000", "¥60,500", "¥56,000"],
              ["5 วัน เด็ก 4–12 ปี", "¥39,300", "¥36,600", "¥36,300", "¥33,600"],
              ["ช่วงบ่าย 4 ชั่วโมง ผู้ใหญ่", "ไม่มีขาย", "ไม่มีขาย", "¥8,900", "¥8,300"],
              ["ช่วงบ่าย 4 ชั่วโมง เด็ก", "ไม่มีขาย", "ไม่มีขาย", "¥5,300", "¥5,000"],
              ["กลางคืนอย่างเดียว ผู้ใหญ่", "รวมในบัตรรายวัน", "รวมในบัตรรายวัน", "¥6,900", "¥6,400"],
              ["กลางคืนอย่างเดียว เด็ก", "รวมในบัตรรายวัน", "รวมในบัตรรายวัน", "¥4,100", "¥3,800"],
              ["50 ชั่วโมง ผู้ใหญ่ (ออนไลน์เท่านั้น)", "¥121,200", "¥121,200", "¥103,300", "¥103,300"],
            ],
            note: (
              <>
                ตรวจสอบ {CHECKED} ราคาออนไลน์ถูกกว่าประมาณ 5% เคาน์เตอร์ของ Grand Hirafu ไม่ขายบัตร Hirafu + Hanazono แบบ 4–7 วัน แหล่งข้อมูล: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "หน้าบัตรลิฟต์ hanazononiseko.com")} Klook ขายบัตร Hirafu และ Hanazono พร้อมเช่าอุปกรณ์ในราคาที่ Klook กำหนดเอง ตรวจสอบว่าแต่ละตัวเลือกใช้กับพื้นที่ใดได้บ้าง
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "บัตรลิฟต์สกีนิเซโกะ + เช่าอุปกรณ์ใน Klook →" },
            { href: RENTAL_URL, label: "จองเช่าชุดอุปกรณ์สกีนิเซโกะ →" },
            { href: SHUTTLE_URL, label: "จองรถบัสรับส่งนิเซโกะ →" },
          ],
        },
        {
          label: "เลือกบัตร",
          title: "ควรซื้อ All Mountain Pass หรือบัตรเฉพาะรีสอร์ต?",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                ถ้าต้องการเล่นที่ Niseko Village หรือ Annupuri นอกจาก Hirafu ให้ซื้อ All Mountain Pass ซึ่งแพงกว่าบัตร Hirafu + Hanazono วันละ ¥1,000 ช่วงไฮซีซัน Hanazono ระบุว่าบัตรของตนใช้ได้กับพื้นที่สกีทั้งหมดประมาณ 60% รถ Niseko United Shuttle ที่วิ่งระหว่างพื้นที่รับผู้ถือ All Mountain Pass และ Niseko United ระบุว่าบัตรของแต่ละรีสอร์ตใช้กับรถนี้ไม่ได้
              </p>
            </>
          ),
          table: {
            head: ["บัตร 1 วัน ผู้ใหญ่", "พื้นที่", "ไฮซีซัน", "ช่วงปกติ"],
            rows: [
              ["All Mountain Pass", "Hirafu, Hanazono, Village, Annupuri", "¥13,500", "¥12,600"],
              ["Hirafu + Hanazono", "Grand Hirafu, Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri + Niseko Village", "Annupuri, Niseko Village", "¥11,600", "¥11,100"],
              ["เฉพาะ Annupuri", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                ตรวจสอบ {CHECKED} ราคาที่เคาน์เตอร์ แหล่งข้อมูล: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "หน้าบัตรลิฟต์ hanazononiseko.com")}, {ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}{" "}
                การเดินทาง: <Link href="/guides/transport/sapporo-to-niseko-transfer" hrefLang="en" style={linkStyle}>ซัปโปโรไปนิเซโกะ (ภาษาอังกฤษ)</Link>{" "}
                ย่านที่พัก: <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>พักที่ไหนในนิเซโกะ (ภาษาอังกฤษ)</Link>{" "}
                คอร์สเรียนสกีและทัวร์พร้อมไกด์: <Link href="/th/guides/attractions/niseko-ski-tours" style={linkStyle}>เล่นสกีนิเซโกะ</Link>
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "จองบัตรลิฟต์สกีนิเซโกะใน Klook →" },
            { href: SHUTTLE_URL, label: "รถบัสสนามบิน–นิเซโกะใน Klook →" },
          ],
        },
        {
          label: "ซื้อออนไลน์",
          title: "ซื้อบัตรลิฟต์สกีนิเซโกะออนไลน์ได้ไหม?",
          body: (
            <p className={styles.bodyText}>
              ได้ สำหรับวันที่ตั้งแต่ 12 ธันวาคมเป็นต้นไป บัตรรายวัน 1–12 วัน บัตร 50 ชั่วโมง และบัตรตลอดฤดูกาลมีขายออนไลน์ ซื้อในวันที่ใช้ก็ได้ และถูกกว่าที่เคาน์เตอร์ประมาณ 5% การซื้อออนไลน์ครั้งแรกมีค่าบัตร IC ¥500 ต่อคน ซึ่งไม่คืนเงิน และชำระได้ด้วยบัตรเครดิตเท่านั้น รับบัตรด้วย QR code ที่เครื่องออกบัตรในพื้นที่ใดก็ได้จาก 4 พื้นที่ และบัตรใช้ได้ 15 นาทีหลังชำระเงิน บัตรช่วงต้นฤดูกาลและบัตรสำหรับเด็กอายุต่ำกว่า 4 ปีขายที่เคาน์เตอร์เท่านั้น และบัตรที่ซื้อออนไลน์ยกเลิกไม่ได้{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>บัตรลิฟต์ออนไลน์อย่างเป็นทางการ</a>
            </p>
          ),
        },
        {
          label: "สกีกลางคืน",
          title: "บัตรรวมสกีกลางคืนไหม?",
          body: (
            <p className={styles.bodyText}>
              รวม สำหรับบัตรรายวัน ตั้งแต่ 12 ธันวาคม 2026 ถึง 22 มีนาคม 2027 บัตร All Mountain รายวันใช้ได้จนสกีกลางคืนปิดในวันสุดท้ายของบัตร All Mountain Pass ไม่มีบัตรกลางคืนอย่างเดียว บัตรกลางคืนอย่างเดียวของ Hirafu + Hanazono (16:00–19:00) ราคา ¥6,900 ช่วงไฮซีซัน และ Annupuri ขายบัตรช่วง 16:30–19:30 ราคา ¥3,700{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>หน้าบัตรลิฟต์อย่างเป็นทางการ</a>
            </p>
          ),
        },
        {
          label: "วันเปิดและการเดินทาง",
          title: "แต่ละพื้นที่เปิดถึงเมื่อไรในฤดูกาล 2026-27?",
          body: (
            <p className={styles.bodyText}>
              ทั้ง 4 พื้นที่เปิดเมื่อ 28 พฤศจิกายน 2026 Grand Hirafu และ Annupuri มีกำหนดเปิดถึง 5 พฤษภาคม 2027 Hanazono ถึง 11 เมษายน และ Niseko Village ถึง 4 เมษายน บัตรหลายวันต้องใช้ในวันติดต่อกัน และผู้ซื้อต้องเป็นผู้ใช้บัตรเอง วันที่อาจเปลี่ยนตามปริมาณหิมะ{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองบัตรลิฟต์สกีนิเซโกะใน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "ทริปเดียวกัน: เช่าอุปกรณ์และการเดินทางในนิเซโกะ",
        intro: "ทริปนิเซโกะส่วนใหญ่ต้องจองเช่าอุปกรณ์และรถบัสรับส่งไปรีสอร์ตด้วย",
        tours: [
          withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
            title: "เช่าสกีและสโนว์บอร์ดนิเซโกะ (Rhythm, Hirafu)",
            desc: "จองสกีหรือสโนว์บอร์ด รองเท้า และชุดเสื้อผ้าสกีก่อนเดินทาง แล้วรับที่ Hirafu ใกล้ลิฟต์นิเซโกะ",
          }),
          withKlookLocale(nisekoResortShuttleBus, LOCALE, {
            title: "รถบัสรับส่งนิเซโกะ (สนามบินนิวชิโตเสะและซัปโปโร)",
            desc: "รถบัสตรงระหว่างนิเซโกะกับสนามบินนิวชิโตเสะหรือซัปโปโร รวมอุปกรณ์สกีและกระเป๋า 1 ใบต่อคนในการจอง",
          }),
          withKlookLocale(rusutsuLiftPassBusSapporo, LOCALE, {
            title: "บัตรลิฟต์สกีรุสึทสึ 1 วัน พร้อมรถบัสจากซัปโปโร",
            desc: "บัตรลิฟต์สกีรุสึทสึ 1 วัน พร้อมรถบัสสกีไปกลับจากใจกลางซัปโปโร บัตรใช้ได้เฉพาะวันที่นั่งรถบัส",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          การเดินทางจากสนามบินหรือในเมือง: <Link href="/guides/transport/sapporo-to-niseko-transfer" hrefLang="en" style={linkStyle}>รถบัสซัปโปโรไปนิเซโกะ (ภาษาอังกฤษ)</Link> พร้อมเวลารถบัสสกีฤดูหนาว{" "}
          ที่พักใกล้ลิฟต์: <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>พักที่ไหนในนิเซโกะ (ภาษาอังกฤษ)</Link> เทียบ Hirafu, Village, Annupuri และ Kutchan{" "}
          คอร์สเรียนสกีและทั้ง 4 พื้นที่ ดู <Link href="/th/guides/attractions/niseko-ski-tours" style={linkStyle}>เล่นสกีนิเซโกะ</Link> และ{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>แผนการเดินทางเล่นสกีญี่ปุ่น (ภาษาอังกฤษ)</Link> วันอื่นในฮอกไกโดช่วงฤดูหนาว ดู{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" hrefLang="en" style={linkStyle}>ทัวร์ฤดูหนาวฮอกไกโด (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/attractions/sapporo-ski-day-trip" hrefLang="en" style={linkStyle}>เล่นสกี 1 วันจากซัปโปโร (ภาษาอังกฤษ)</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น (ภาษาอังกฤษ)</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกีนิเซโกะ 2026-27 ราคาเท่าไร?",
          a: `Niseko United All Mountain Pass 1 วัน ราคาที่เคาน์เตอร์สำหรับผู้ใหญ่คือ ¥13,500 ช่วงไฮซีซัน (24 ธ.ค. 2026–28 ก.พ. 2027) ¥12,600 ช่วงปกติ และ ¥8,800 ช่วงต้นฤดูกาลและฤดูใบไม้ผลิ ซื้อออนไลน์ถูกกว่าประมาณ 5% ตรวจสอบ ${CHECKED}`,
        },
        {
          q: "ควรซื้อ All Mountain Pass หรือบัตรเฉพาะรีสอร์ต?",
          a: "All Mountain Pass ใช้ได้กับ Grand Hirafu, Hanazono, Niseko Village และ Annupuri ราคาวันละ ¥13,500 ช่วงไฮซีซัน บัตร Hirafu + Hanazono ราคา ¥12,500 และบัตร 1 วันเฉพาะ Annupuri ราคา ¥7,800 แต่บัตรเฉพาะรีสอร์ตใช้กับรถ Niseko United Shuttle ไม่ได้",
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
          a: "เด็กอายุ 4–12 ปีจ่ายวันละ ¥8,100 ช่วงไฮซีซัน และ ¥7,600 ช่วงปกติสำหรับ All Mountain Pass ผู้ที่อายุ 13–15 ปีจ่าย ¥11,500 และ ¥10,700 เด็กอายุ 3 ปีหรือต่ำกว่าขึ้นลิฟต์ฟรีเมื่อรับบัตรที่เคาน์เตอร์",
        },
      ]}
      related={[
        { href: "/th/guides/attractions/niseko-ski-tours", title: "เล่นสกีนิเซโกะ" },
        { href: "/guides/attractions/rusutsu-lift-ticket", title: "ราคาบัตรลิฟต์สกีรุสึทสึ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "ราคาบัตรลิฟต์สกีคิโรโระ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "แผนการเดินทางเล่นสกีญี่ปุ่น (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "เล่นสกีนิเซโกะ พร้อมส่งอุปกรณ์ถึงที่พัก",
        desc: "บัตรลิฟต์สกีนิเซโกะพร้อมบริการเช่าอุปกรณ์ส่งถึงที่พัก",
        label: "ดูบัตรลิฟต์สกีนิเซโกะ →",
      }}
    />
  );
}
