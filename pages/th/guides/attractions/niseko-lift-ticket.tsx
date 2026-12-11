import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/niseko-lift-ticket) as of 2026-12-11 (task
// jtk-20261211-R04, first edition jtk-20261203-TR02): same answer, stats, seven sections, five tables,
// the cards under the price table, same-day cards, links, five FAQ, related cards and banner, in the
// same order. Every figure is the English page's, read from niseko.ne.jp, hanazononiseko.com,
// grand-hirafu.jp and annupuri.info on 11 Dec 2026; nothing is added. Title term: บัตรลิฟต์สกีนิเซโกะ —
// นิเซโกะ as in /th/guides/attractions/niseko-ski-tours and Thai results (todolist-japan.com/th
// "บัตรลิฟต์ 2026–27", snowmonkeyresorts.com/th), บัตรลิฟต์สกี per the Thai ski wording rule. Area names
// stay in Latin as on the niseko-ski-tours edition.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/niseko-lift-ticket";
const CHECKED = dateLabel("2026-12-11", LOCALE);
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";
const FAST = "https://en.grand-hirafu.jp/news/hirafu_fast_pass/";
const BLACK = "https://hanazononiseko.com/en/winter/resort/lift-tickets-black-pass";
const COLLECTIVE = "https://www.niseko.ne.jp/en/mountain-collective/";
const GUIDE = "https://www.niseko.ne.jp/en/news/your-ultimate-guide-to-getting-lift-passes-at-niseko-united/";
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
      crumb="บัตรลิฟต์สกีนิเซโกะ 2026-27"
      title="บัตรลิฟต์สกีนิเซโกะ 2026-27: All Mountain และกลางคืน"
      description="บัตรลิฟต์สกีนิเซโกะ All Mountain วันละ ¥13,500 6 วัน ¥78,500 กลางคืน ¥6,900"
      h1={<>บัตรลิฟต์สกีนิเซโกะ 2026-27: <br />All Mountain และกลางคืน</>}
      subtitle="บัตรลิฟต์สกีนิเซโกะทุกแบบของฤดูกาล 2026-27 เรียงตามราคา: All Mountain Pass ที่ใช้ได้ทั้ง 4 พื้นที่ บัตร Hirafu + Hanazono และบัตร Annupuri สกีกลางคืน บัตรตลอดฤดูกาล และฟาสต์พาสใหม่ 2 แบบ"
      badges={[`ตรวจสอบข้อมูลเมื่อ ${CHECKED}`, "บัตร 1 วันช่วงไฮซีซัน ¥13,500", "ลานสกีทั้ง 4 แห่งเชื่อมต่อกัน"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Niseko United All Mountain Pass 1 วัน ราคาที่เคาน์เตอร์สำหรับผู้ใหญ่คือ <strong>¥13,500 ช่วงไฮซีซัน</strong> (24 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027) และ <strong>¥12,600 ช่วงปกติ</strong> ส่วน All Mountain Pass 6 วันราคา ¥78,500 ช่วงไฮซีซัน บัตรเฉพาะรีสอร์ต Grand Hirafu + Hanazono ราคาวันละ ¥12,500 ช่วงไฮซีซัน และบัตรกลางคืนอย่างเดียว (16:00–19:00) ราคา ¥6,900 ถ้าซื้อ All Mountain Pass ออนไลน์ บัตร 1 วันช่วงไฮซีซันจะเหลือ ¥12,800
          </p>
          <p className={styles.bodyText}>
            บัตร All Mountain Pass แบบ 1 วันสำหรับเด็กอายุ 4–12 ปี ราคา ¥8,100 ในช่วงไฮซีซัน และเด็กอายุต่ำกว่า 4 ปีขึ้นลิฟต์ฟรี บัตรช่วงต้นฤดูกาล (28 พฤศจิกายน ถึง 11 ธันวาคม 2026) ขายที่รีสอร์ตเท่านั้น Klook จำหน่ายบัตรลิฟต์สกี Hirafu และ Hanazono พร้อมบริการเช่าอุปกรณ์สกีและจัดส่งถึงโรงแรม ข้อมูลจากเว็บไซต์ Niseko United และเว็บไซต์ของแต่ละรีสอร์ต ตรวจสอบข้อมูลเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกีนิเซโกะใน Klook →" }}
      stats={[
        { label: "บัตร All Mountain แบบ 1 วัน ช่วงไฮซีซัน", value: "¥13,500" },
        { label: "บัตร All Mountain แบบ 6 วัน ช่วงไฮซีซัน", value: "¥78,500" },
        { label: "บัตร Hirafu + Hanazono แบบ 1 วัน ช่วงไฮซีซัน", value: "¥12,500" },
        { label: "บัตรกลางคืนอย่างเดียว Hirafu + Hanazono", value: "¥6,900" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> All Mountain Pass แพงกว่าบัตร Hirafu + Hanazono วันละ ¥1,000 และใช้ขึ้นลิฟต์ที่ Niseko Village และ Annupuri ได้ด้วย ซื้อออนไลน์ถูกลงประมาณ 5% หากพักที่ Hirafu และมีเวลาเที่ยวเพียงไม่กี่วัน บัตรราคาถูกกว่าใช้เล่นสกีได้ประมาณ 60% ของพื้นที่ทั้งหมด
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกีนิเซโกะ 2026-27 ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              All Mountain Pass ผู้ใหญ่ราคาที่เคาน์เตอร์วันละ ¥13,500 ช่วงไฮซีซัน และ 6 วัน ¥78,500 ถ้าซื้อออนไลน์ราคา ¥12,800 และ ¥74,500 Grand Hirafu และ Hanazono ใช้บัตรร่วมกันใบเดียว ส่วน Niseko Village ไม่มีบัตรรายวันเฉพาะ Village โดยขายรวมกับ Annupuri หรือรวมอยู่ใน All Mountain Pass ตารางด้านล่างเป็นราคาช่วงไฮซีซัน (24 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027)
            </p>
          ),
          table: {
            head: ["ประเภทบัตร (ไฮซีซัน, เคาน์เตอร์)", "ผู้ใหญ่ 1 วัน", "เด็ก 4–12 ปี 1 วัน", "ผู้ใหญ่ 6 วัน", "เด็ก 4–12 ปี 6 วัน"],
            rows: [
              ["คุ้มที่สุด: All Mountain ซื้อออนไลน์", "¥12,800", "¥7,600", "¥74,500", "¥44,700"],
              ["All Mountain Pass (ทั้ง 4 พื้นที่)", "¥13,500", "¥8,100", "¥78,500", "¥47,100"],
              ["Grand Hirafu + Hanazono (บัตรร่วมใบเดียว)", "¥12,500", "¥7,500", "¥72,500", "¥43,500"],
              ["Niseko Village (บัตร Annupuri + Village)", "¥11,600", "¥7,000", "ออนไลน์เท่านั้น", "ออนไลน์เท่านั้น"],
              ["เฉพาะ Annupuri", "¥7,800", "¥4,900", "¥41,300", "¥25,900"],
              ["กลางคืนอย่างเดียว Hirafu + Hanazono (16:00–19:00)", "¥6,900", "¥4,100", "—", "—"],
              ["กลางคืนอย่างเดียว Annupuri (16:30–19:30)", "¥3,700", "—", "—", "—"],
              ["All Mountain ตลอดฤดูกาล", "¥184,400 (ทั้งฤดูกาล)", "¥110,600 (ทั้งฤดูกาล)", "—", "—"],
            ],
            note: (
              <>
                Last checked: 2026-12-11 (ตรวจสอบข้อมูลเมื่อ {CHECKED}) เด็กอายุ 3 ปีหรือต่ำกว่าฟรี บัตร Annupuri + Village ขายที่เคาน์เตอร์แบบ 1–2 วัน และออนไลน์แบบ 1–7 วัน เคาน์เตอร์ของ Grand Hirafu ไม่ขายบัตร Hirafu + Hanazono แบบ 4–7 วัน แต่เคาน์เตอร์ของ Hanazono ขาย แหล่งข้อมูล: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "หน้าบัตรลิฟต์ hanazononiseko.com")}, {ext(ANNUPURI, "annupuri.info/en/lift-tickets/")},{" "}
                {ext(SEASON, "บัตรตลอดฤดูกาล")}
              </>
            ),
          },
          afterTable: <WinterSkiSameDayCards page="nisekoLiftTable" />,
        },
        {
          label: "ช่วงฤดูกาล",
          title: "บัตรลิฟต์สกีนิเซโกะช่วงปกติ ต้นฤดูกาล และฤดูใบไม้ผลิราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ช่วงปกติ (12–23 ธันวาคม 2026 และ 1–22 มีนาคม 2027) All Mountain Pass ราคาวันละ ¥12,600 ช่วงต้นฤดูกาลและฤดูใบไม้ผลิลดเหลือ ¥8,800 และช่วงท้ายฤดู (5 เมษายน ถึง 5 พฤษภาคม 2027) เหลือ ¥6,300 ผู้ที่อายุ 13–15 ปีและผู้สูงอายุ 65 ปีขึ้นไปจ่าย ¥11,500 ช่วงไฮซีซัน
            </p>
          ),
          table: {
            head: ["ประเภทบัตร (เคาน์เตอร์)", "ไฮซีซัน", "ช่วงปกติ", "ต้นฤดูกาลและฤดูใบไม้ผลิ", "ท้ายฤดู"],
            rows: [
              ["All Mountain 1 วัน ผู้ใหญ่", "¥13,500", "¥12,600", "¥8,800", "¥6,300"],
              ["All Mountain 1 วัน เด็ก 4–12 ปี", "¥8,100", "¥7,600", "¥5,300", "¥3,800"],
              ["All Mountain 6 วัน ผู้ใหญ่", "¥78,500", "¥73,100", "¥51,200", "—"],
              ["All Mountain 6 วัน เด็ก 4–12 ปี", "¥47,100", "¥43,900", "¥30,700", "—"],
              ["Hirafu + Hanazono 1 วัน ผู้ใหญ่", "¥12,500", "¥11,600", "¥7,800", "¥5,300"],
              ["Hirafu + Hanazono 1 วัน เด็ก 4–12 ปี", "¥7,500", "¥7,000", "¥4,700", "¥3,600"],
              ["Hirafu + Hanazono 6 วัน ผู้ใหญ่", "¥72,500", "¥67,100", "¥44,300", "¥31,800"],
              ["Hirafu + Hanazono ช่วงบ่าย 4 ชั่วโมง ผู้ใหญ่", "¥8,900", "¥8,300", "¥5,800", "¥5,000"],
              ["กลางคืนอย่างเดียว Hirafu + Hanazono ผู้ใหญ่", "¥6,900", "¥6,400", "—", "—"],
              ["All Mountain 50 ชั่วโมง (ออนไลน์เท่านั้น)", "¥121,200", "¥121,200", "¥121,200", "¥121,200"],
            ],
            note: (
              <>
                Last checked: 2026-12-11 (ตรวจสอบข้อมูลเมื่อ {CHECKED}) All Mountain Pass ไม่มีบัตรช่วงบ่ายหรือบัตรกลางคืนอย่างเดียว แหล่งข้อมูล:{" "}
                {ext(OFFICIAL, "niseko.ne.jp/en/lift/")}, {ext(HANAZONO, "หน้าบัตรลิฟต์ hanazononiseko.com")}
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "บัตรลิฟต์สกีนิเซโกะ + เช่าอุปกรณ์ใน Klook →" },
            { href: RENTAL_URL, label: "จองบริการเช่าอุปกรณ์สกีในนิเซโกะ →" },
          ],
        },
        {
          label: "เลือกบัตร",
          title: "All Mountain Pass ของนิเซโกะคุ้มไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              คุ้ม ถ้ามีวันไหนที่จะไปเล่นสกีที่ Niseko Village หรือ Annupuri: All Mountain Pass แพงกว่าบัตร Hirafu + Hanazono วันละ ¥1,000 ช่วงไฮซีซัน (6 วันต่างกัน ¥6,000) แต่ได้อีก 2 พื้นที่และขึ้นรถบัส Niseko United Shuttle ระหว่างพื้นที่ได้ฟรี Hanazono ระบุว่าบัตรร่วมของตนครอบคลุมประมาณ 60% ของพื้นที่เล่นสกี ทริปสั้นที่พักใน Hirafu และไม่ออกนอก Hirafu กับ Hanazono จึงถูกกว่าถ้าใช้บัตรนั้น
            </p>
          ),
          table: {
            head: ["บัตร 1 วัน ผู้ใหญ่", "พื้นที่", "ไฮซีซัน", "ช่วงปกติ"],
            rows: [
              ["All Mountain Pass", "Hirafu, Hanazono, Niseko Village, Annupuri + รถบัสรับส่ง", "¥13,500", "¥12,600"],
              ["Hirafu + Hanazono", "Grand Hirafu, Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri + Niseko Village", "Annupuri, Niseko Village", "¥11,600", "¥11,100"],
              ["เฉพาะ Annupuri", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                Last checked: 2026-12-11 (ตรวจสอบข้อมูลเมื่อ {CHECKED}) ราคาที่เคาน์เตอร์ Niseko United ระบุว่าบัตรเฉพาะรีสอร์ตใช้กับรถบัส Niseko United Shuttle ไม่ได้ แหล่งข้อมูล: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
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
          label: "ซื้อที่ไหน",
          title: "ซื้อบัตรลิฟต์สกีนิเซโกะที่ไหนถูกที่สุด?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ร้านค้าออนไลน์ทางการของ Niseko United: ราคาถูกกว่าเคาน์เตอร์ประมาณ 5% (วันไฮซีซัน ¥12,800 แทน ¥13,500) ซื้อในวันที่ใช้ก็ได้ และใช้ได้ 15 นาทีหลังชำระเงิน การซื้อครั้งแรกมีค่าบัตร IC ¥500 ที่ขอคืนไม่ได้ ชำระด้วยบัตรเครดิตเท่านั้น และบัตรออนไลน์ยกเลิกไม่ได้ ผู้ถือ Mountain Collective ได้ All Mountain ฟรี 2 วันที่นิเซโกะ{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>ซื้อบัตรลิฟต์สกีออนไลน์ผ่านเว็บไซต์ทางการ</a>
            </p>
          ),
          table: {
            head: ["ช่องทางซื้อ", "All Mountain ผู้ใหญ่ 1 วัน ไฮซีซัน", "เงื่อนไข"],
            rows: [
              ["ถูกที่สุด: ร้านค้าออนไลน์ Niseko United", "¥12,800", "ตั้งแต่ 12 ธ.ค.; ค่าบัตร IC ¥500 ครั้งแรก; บัตรเครดิตเท่านั้น; คืนเงินไม่ได้"],
              ["เคาน์เตอร์ขายตั๋วของรีสอร์ต", "¥13,500", "ช่องทางเดียวที่ซื้อบัตรต้นฤดูกาลและรับบัตรฟรีสำหรับเด็กต่ำกว่า 4 ปี"],
              ["All Mountain 8–12 วัน", "ออนไลน์เท่านั้น", "ไฮซีซัน 8 วัน ¥99,200; ไม่ขายที่เคาน์เตอร์"],
              ["Mountain Collective Pass", "ฟรี 2 วัน", "วันต่อไปลด 50%; รับบัตรได้ที่ฐานทั้ง 4 แห่ง"],
              ["Ikon Pass", "จำนวนวันตามระดับ Ikon", "เพื่อนและครอบครัว: ลด 25% สำหรับ All Mountain 1 วัน"],
              ["Klook (Hirafu + Hanazono พร้อมเช่าอุปกรณ์)", "ดูใน Klook", "ส่งอุปกรณ์ถึงโรงแรมในนิเซโกะ; ตรวจสอบพื้นที่ที่ใช้ได้"],
            ],
            note: (
              <>
                Last checked: 2026-12-11 (ตรวจสอบข้อมูลเมื่อ {CHECKED}) แหล่งข้อมูล: {ext(ONLINE, "niseko.ne.jp/en/online-liftpass/")},{" "}
                {ext(HANAZONO, "หน้าบัตรลิฟต์ hanazononiseko.com")}, {ext(COLLECTIVE, "Mountain Collective ที่นิเซโกะ")},{" "}
                {ext(GUIDE, "คู่มือบัตรลิฟต์ Niseko United")} บัตรออนไลน์ที่หายออกใหม่ได้ที่เคาน์เตอร์ ค่าธรรมเนียม ¥3,500
              </>
            ),
          },
          ctas: [{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกีนิเซโกะ + อุปกรณ์ใน Klook →" }],
        },
        {
          label: "ฟาสต์พาส",
          title: "นิเซโกะมีฟาสต์พาสไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              มี 2 แบบสำหรับฤดูกาล 2026-27 และทั้งคู่รวม All Mountain Pass 1 วัน: HIRAFU FAST PASS ราคา ¥300,000 ต่อกลุ่มไม่เกิน 4 คน (วันละ 10 กลุ่ม 18 ธันวาคม 2026 ถึง 22 มีนาคม 2027) ได้ช่องทางพิเศษทุกลิฟต์และกอนโดลาของ Grand Hirafu ส่วน Hanazono Black Pass ราคา ¥150,000 ต่อผู้ใหญ่ช่วงไฮซีซัน (20 ใบแรกของวัน) ได้ประตูพิเศษที่ Hanazono และขึ้นลิฟต์ #1 ได้ตั้งแต่ 7:30 ทั้งสองแบบยกเลิกไม่ได้
            </p>
          ),
          table: {
            head: ["ฟาสต์พาส", "ราคา", "จำนวนและการขาย", "สิ่งที่รวม"],
            rows: [
              ["HIRAFU FAST PASS (Grand Hirafu)", "¥300,000 สำหรับไม่เกิน 4 คน; +¥75,000 ต่อคนที่เพิ่ม (สูงสุด 6 คน)", "วันละ 10 กลุ่ม; จองผ่านเว็บไซต์ Grand Hirafu", "ช่องทางพิเศษ, All Mountain 1 วัน, เช่าอุปกรณ์เกรดสูง, ที่จอดรถหน้า King Gondola"],
              ["Hanazono Black Pass ผู้ใหญ่", "¥150,000 ไฮซีซัน / ¥130,000 ช่วงปกติ / ¥100,000 ต้นฤดูและฤดูใบไม้ผลิ", "20 ใบแรกของวัน; เคาน์เตอร์ Hanazono 308 ตั้งแต่ 7:00; ไม่ขายออนไลน์", "ประตูพิเศษทุกลิฟต์ของ Hanazono, ลิฟต์ #1 ตั้งแต่ 7:30, All Mountain 1 วัน"],
              ["Hanazono Black Pass เด็ก 4–12 ปี", "¥90,000 ไฮซีซัน / ¥70,000 ช่วงปกติ / ¥50,000 ต้นฤดูและฤดูใบไม้ผลิ", "เหมือนกัน", "เหมือนกัน"],
            ],
            note: (
              <>
                Last checked: 2026-12-11 (ตรวจสอบข้อมูลเมื่อ {CHECKED}) แหล่งข้อมูล: {ext(FAST, "en.grand-hirafu.jp HIRAFU FAST PASS")},{" "}
                {ext(BLACK, "hanazononiseko.com Black Pass")} คอร์สเรียนสกีของโรงเรียนสกีที่ Grand Hirafu ก็ใช้ช่องทางเฉพาะเช่นกัน
              </>
            ),
          },
        },
        {
          label: "สกีกลางคืน",
          title: "เล่นสกีกลางคืนที่นิเซโกะได้ไหม?",
          body: (
            <p className={styles.bodyText}>
              ได้ ตั้งแต่ 12 ธันวาคม 2026 ถึง 22 มีนาคม 2027 บัตร All Mountain รายวันใช้ได้จนสกีกลางคืนปิดในวันสุดท้ายของบัตร จึงรวมสกีกลางคืนแล้ว บัตรกลางคืนอย่างเดียวเป็นบัตรเฉพาะรีสอร์ต: Hirafu + Hanazono 16:00–19:00 ราคา ¥6,900 ช่วงไฮซีซัน และ ¥6,400 ช่วงปกติ (ออนไลน์ ¥6,200 และ ¥5,700) Annupuri 16:30–19:30 ราคา ¥3,700 และ Niseko Village ก็เปิดสกีกลางคืน 16:00–19:00{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>หน้าบัตรลิฟต์อย่างเป็นทางการ</a>,{" "}
              <a href={GUIDE} target="_blank" rel="noopener" style={linkStyle}>คู่มือบัตรลิฟต์ Niseko United</a>
            </p>
          ),
        },
        {
          label: "ช่วงเปิดให้บริการ",
          title: "ลานสกีแต่ละแห่งในนิเซโกะเปิดถึงเมื่อไรในฤดูกาล 2026-27?",
          body: (
            <p className={styles.bodyText}>
              ลานสกีทั้ง 4 แห่งเปิดให้บริการเมื่อ 28 พฤศจิกายน 2026 Grand Hirafu และ Annupuri มีกำหนดเปิดถึง 5 พฤษภาคม 2027 Hanazono ถึง 11 เมษายน และ Niseko Village ถึง 4 เมษายน บัตรหลายวันต้องใช้ในวันติดต่อกัน และผู้ซื้อต้องเป็นผู้ใช้บัตรเอง กำหนดการเปิดให้บริการอาจเปลี่ยนแปลงตามปริมาณหิมะ{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: SHUTTLE_URL, label: "จองรถบัสรับส่งนิเซโกะ →" }],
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
          <Link href="/th/guides/attractions/hokkaido-winter-tours" style={linkStyle}>ทัวร์ฤดูหนาวฮอกไกโด</Link> และ{" "}
          <Link href="/guides/attractions/sapporo-ski-day-trip" hrefLang="en" style={linkStyle}>ทริปเล่นสกี 1 วันจากซัปโปโร (ภาษาอังกฤษ)</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น (ภาษาอังกฤษ)</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกีนิเซโกะ 2026-27 ราคาเท่าไร?",
          a: `Niseko United All Mountain Pass 1 วัน ราคาที่เคาน์เตอร์สำหรับผู้ใหญ่คือ ¥13,500 ช่วงไฮซีซัน (24 ธ.ค. 2026–28 ก.พ. 2027) ¥12,600 ช่วงปกติ และ ¥8,800 ช่วงต้นฤดูกาลและฤดูใบไม้ผลิ ส่วน 6 วันราคา ¥78,500 ช่วงไฮซีซัน ซื้อออนไลน์ถูกกว่าประมาณ 5% ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "All Mountain Pass ของนิเซโกะคุ้มไหม?",
          a: "คุ้ม ถ้าจะไปเล่นที่ Niseko Village หรือ Annupuri: แพงกว่าบัตร Hirafu + Hanazono วันละ ¥1,000 ช่วงไฮซีซัน (¥13,500 เทียบ ¥12,500) และรวมรถบัส Niseko United Shuttle ระหว่าง 4 พื้นที่ บัตร Hirafu + Hanazono ครอบคลุมประมาณ 60% ของพื้นที่เล่นสกี",
        },
        {
          q: "ซื้อบัตรลิฟต์สกีนิเซโกะที่ไหนถูกที่สุด?",
          a: "ร้านค้าออนไลน์ทางการของ Niseko United ถูกกว่าเคาน์เตอร์ประมาณ 5% (All Mountain วันไฮซีซัน ¥12,800) การซื้อครั้งแรกมีค่าบัตร IC ¥500 บัตรช่วงต้นฤดูกาลขายที่เคาน์เตอร์เท่านั้น และผู้ถือ Mountain Collective ได้ All Mountain ฟรี 2 วัน",
        },
        {
          q: "นิเซโกะมีฟาสต์พาสไหม?",
          a: "มี HIRAFU FAST PASS ราคา ¥300,000 สำหรับไม่เกิน 4 คน วันละ 10 กลุ่ม ตั้งแต่ 18 ธ.ค. 2026 ถึง 22 มี.ค. 2027 และ Hanazono Black Pass ราคา ¥150,000 ต่อผู้ใหญ่ช่วงไฮซีซัน 20 ใบแรกของวัน ทั้งสองแบบรวม All Mountain Pass 1 วัน",
        },
        {
          q: "เล่นสกีกลางคืนที่นิเซโกะได้ไหม?",
          a: "ได้ ตั้งแต่ 12 ธ.ค. 2026 ถึง 22 มี.ค. 2027 บัตร All Mountain รายวันใช้ได้จนสกีกลางคืนปิด บัตรกลางคืนอย่างเดียวของ Hirafu + Hanazono (16:00–19:00) ราคา ¥6,900 ช่วงไฮซีซัน และของ Annupuri (16:30–19:30) ราคา ¥3,700",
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
