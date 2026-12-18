import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../../lib/inbound-partners";
import { InboundCta, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";

// Mirrors /guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking (task jtk-20261217-TR01):
// same sections, tables, FAQ (5) and Japan Bullet Train buttons in the same order. Every fare,
// time, date and source is the English page's. Title term: ชินคันเซ็น โตเกียว เกียวโต (Thailand),
// with จองตั๋ว and ราคา. The Klook route button in the quick answer is the one addition
// (check:i18n requires a Klook link on each edition).

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking";
const CHECKED = dateLabel(INBOUND_CHECKED, LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "ชินคันเซ็น โตเกียว เกียวโต จองตั๋ว 2026: ราคา";
const DESC = `ราคาชินคันเซ็น โตเกียว เกียวโต: smartEX ¥13,970, Japan Bullet Train ${JBT_TOKYO_KYOTO_FROM} จองตั๋วเมื่อไร`;

const faq: FaqItem[] = [
  {
    q: "ตั๋วชินคันเซ็น โตเกียว เกียวโต ราคาเท่าไร?",
    a: `บน smartEX ของ JR โนโซมิ (Nozomi) แบบระบุที่นั่ง ¥13,970 และฮิคาริ (Hikari) ¥13,650 (ผู้ใหญ่ ช่วงปกติ เด็ก ¥6,980 / ¥6,820) หน้าเส้นทางโตเกียว–เกียวโตของ Japan Bullet Train แสดงราคาเริ่มต้น ${JBT_TOKYO_KYOTO_FROM} และตามข้อกำหนดจะบวกค่าธรรมเนียมออกตั๋ว ${JBT_FEE} ต่อคนต่อเที่ยวเดียวเพิ่มจากค่าตั๋ว JR ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "จองตั๋วชินคันเซ็น โตเกียว เกียวโต ล่วงหน้าได้นานแค่ไหน?",
    a: "ที่นั่งเปิดขาย 1 เดือนก่อนวันเดินทาง เวลา 10:00 น. ตามเวลาญี่ปุ่น Japan Bullet Train รับคำขอล่วงหน้าได้สูงสุด 5 เดือนและจองให้เมื่อถึงเวลาเปิดขาย ส่วน smartEX ของ JR ก็เปิดขายวันเดียวกัน",
  },
  {
    q: "จองตั๋วชินคันเซ็น โตเกียว เกียวโต ในวันเดินทางได้ไหม?",
    a: "ได้ รถไฟออกจากโตเกียวตั้งแต่ประมาณ 06:00 ถึง 21:24 น. วันละ 154 เที่ยว Japan Bullet Train รับคำสั่งจองวันเดียวกันระหว่าง 00:00–21:00 น. ตามเวลาญี่ปุ่น สำหรับรถไฟที่ออกหลังจากนั้นอย่างน้อย 1 ชั่วโมง (ถ้าสั่งก่อน 10:00 น. จะได้รถไฟตั้งแต่ 11:00 น.) และเครื่องขายตั๋วที่สถานีขายได้ถึงเที่ยวสุดท้าย",
  },
  {
    q: "ชินคันเซ็น โตเกียว เกียวโต ต้องใช้ตั๋วกระดาษไหม?",
    a: "ไม่ต้อง ชินคันเซ็นโทไคโดรับ QR โค้ดที่ประตูตรวจตั๋วที่มีสัญลักษณ์ QR ดังนั้นการจองกับ Japan Bullet Train จะสแกนที่โตเกียวหรือชินางาวะ และสแกนอีกครั้งที่เกียวโต",
  },
  {
    q: "จากโตเกียวไปเกียวโต ภูเขาไฟฟูจิอยู่ฝั่งไหน?",
    a: `อยู่ฝั่งขวาเมื่อเดินทางไปทางตะวันตก: ที่นั่ง E ในตู้โดยสารชั้นปกติ และ D ในกรีนคาร์ (Green Car) Japan Bullet Train มีตัวเลือกที่นั่งฝั่งภูเขาไฟฟูจิ ${JBT_OPTION_FUJI} ต่อคน`,
  },
];

const related: RelatedItem[] = [
  { href: "/th/guides/transport/tokyo-to-kyoto", title: "ชินคันเซ็น โตเกียว เกียวโต 2026: ราคา" },
  { href: "/th/guides/transport/kyoto-to-tokyo-shinkansen", title: "ชินคันเซ็น เกียวโต โตเกียว 2026: ราคา" },
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "จองตั๋วชินคันเซ็นออนไลน์: เว็บไซต์ JR เทียบกับ Japan Bullet Train (ภาษาอังกฤษ)" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "จองที่นั่งสำหรับกระเป๋าใหญ่บนชินคันเซ็น: ที่นั่งและกฎ ¥1,000 (ภาษาอังกฤษ)" },
  { href: "/th/guides/transport/tokyo-to-osaka-shinkansen", title: "ชินคันเซ็น โตเกียว โอซาก้า 2026: ราคา" },
  { href: "/guides/transport/kyoto-transportation", title: "ค่ารถบัสและรถไฟใต้ดินเกียวโต 2026: บัส ¥230 รถไฟใต้ดิน ¥220–¥360 (ภาษาอังกฤษ)" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThTokyoKyotoTicketBookingPage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="จองตั๋วชินคันเซ็น โตเกียว เกียวโต"
      h1={<>ชินคันเซ็น โตเกียว เกียวโต จองตั๋ว: <br />ราคา จองเมื่อไร และวิธีขึ้นรถไฟ</>}
      subtitle="ซื้อตั๋วได้ที่ไหน แต่ละช่องทางซื้อคิดราคาเท่าไร ที่นั่งเปิดขายเมื่อไร และต้องแสดงอะไรที่ประตูตรวจตั๋ว"
      badges={[`ตรวจสอบ ${CHECKED}`, "ราคา smartEX", "ขึ้นรถด้วย QR"]}
      updated={updated}
      faq={faq}
      related={related}
    >
      <div className={styles.verdictBox}>
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
        </div>
        <div className={styles.verdictBody}>
          <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>ค่าตั๋ว JR (smartEX)</p>
              <p className={styles.verdictStatValue}>โนโซมิ ¥13,970</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Japan Bullet Train</p>
              <p className={styles.verdictStatValue}>เริ่ม {JBT_TOKYO_KYOTO_FROM}</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>รถไฟต่อวัน</p>
              <p className={styles.verdictStatValue}>154 เที่ยว, 06:00–21:24</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            สำหรับการ<strong>จองตั๋วชินคันเซ็น โตเกียว เกียวโต</strong> smartEX ของ JR ขายโนโซมิ (Nozomi) แบบระบุที่นั่งราคา ¥13,970 และฮิคาริ (Hikari) ¥13,650 ตั้งแต่ 1 เดือนก่อนวันเดินทาง และคุณจองเองในวันเปิดขายเวลา 10:00 น. ตามเวลาญี่ปุ่น <strong>Japan Bullet Train</strong> รับคำขอเป็นภาษาอังกฤษล่วงหน้าได้สูงสุด 5 เดือน จองให้เมื่อถึงเวลาเปิดขาย และส่ง QR โค้ดทางอีเมลเพื่อสแกนที่ประตูตรวจตั๋วโตเกียวและเกียวโต หน้าเส้นทางเริ่มต้นที่ {JBT_TOKYO_KYOTO_FROM} ถ้าต้องการให้มีคนจองที่นั่ง (ฝั่งภูเขาไฟฟูจิ พื้นที่วางกระเป๋าใหญ่) ให้โดยไม่ต้องสมัครบัญชี JR ก็จ่ายส่วนต่างนี้ ตรวจสอบเมื่อ {CHECKED}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KLOOK_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดูตั๋วชินคันเซ็น โตเกียว → เกียวโต บน Klook →
            </KlookLink>
          </div>
        </div>
      </div>

      <InboundCta
        placement="a48-jbt-tokyokyoto-top"
        href={jbtUrls.tokyoKyoto}
        label="จองโตเกียว → เกียวโต กับ Japan Bullet Train →"
        heading="โตเกียว → เกียวโต จองครั้งเดียวจบ"
        more={[{ href: jbtUrls.home, label: "เส้นทางอื่น" }, { href: jbtUrls.faq, label: "FAQ" }]}
      >
        เลือกโนโซมิ ฮิคาริ หรือโคดามะ (Kodama) จากโตเกียวหรือชินางาวะ เพิ่มตัวเลือกที่นั่งฝั่งภูเขาไฟฟูจิ ({JBT_OPTION_FUJI}) หรือที่นั่งที่มีพื้นที่วางกระเป๋าใหญ่ ({JBT_OPTION_BAGGAGE}) ได้ คืนเงินเต็มจำนวนถ้าไม่มีที่นั่ง
      </InboundCta>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>ราคา</span>
        <h2 className={styles.sectionTitle}>ตั๋วชินคันเซ็น โตเกียว เกียวโต ราคาเท่าไร?</h2>
        <p className={styles.bodyText}>
          <strong>โนโซมิแบบระบุที่นั่ง ¥13,970 ตามค่าตั๋ว JR</strong> ฮิคาริถูกกว่า ¥320 และช้ากว่าประมาณ 25 นาที ถ้าจองผ่านตัวแทน ค่าตั๋ว JR เท่าเดิม แต่บวกค่าธรรมเนียมออกตั๋ว {JBT_FEE} ต่อคนต่อเที่ยวเดียว ราคาเริ่มต้นบนหน้าเส้นทางของ Japan Bullet Train คือ {JBT_TOKYO_KYOTO_FROM}
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["ตั๋ว (ผู้ใหญ่ เที่ยวเดียว)", "smartEX (JR)", "เด็ก (6–11 ปี)", "Japan Bullet Train"]}
          verdict={["โนโซมิแบบระบุที่นั่ง", "¥13,970", "¥6,980", `เริ่ม ${JBT_TOKYO_KYOTO_FROM}`]}
          rows={[
            ["โนโซมิ แบบระบุที่นั่ง", "¥13,970", "¥6,980", `ค่าตั๋ว JR + ${JBT_FEE}`],
            ["ฮิคาริ / โคดามะ แบบระบุที่นั่ง", "¥13,650", "¥6,820", `ค่าตั๋ว JR + ${JBT_FEE}`],
            ["ที่นั่งฝั่งภูเขาไฟฟูจิ", "เลือกที่นั่ง E เอง", "—", `ตัวเลือก ${JBT_OPTION_FUJI}`],
            ["ที่นั่งที่มีพื้นที่วางกระเป๋าใหญ่", "ไม่มีค่าใช้จ่ายเพิ่ม", "—", `ตัวเลือก ${JBT_OPTION_BAGGAGE}`],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(SMARTEX_PDF, "ตารางราคาแบบระบุที่นั่งของ smartEX")} (ณ วันที่ 1 เมษายน 2025 ช่วงปกติ), {ext(jbtSources.tokyoKyoto, "Japan Bullet Train โตเกียว–เกียวโต")}, {ext(jbtSources.terms, "ข้อกำหนด Japan Bullet Train ข้อ 2")} เวลาเดินทาง รถบัสกลางคืน และกฎ JR Pass อยู่ในคู่มือ <Link href="/th/guides/transport/tokyo-to-kyoto" style={linkStyle}>โตเกียว ไป เกียวโต: ราคา เวลาเดินทาง และวิธีที่ถูกที่สุด</Link>
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>เวลาจอง</span>
        <h2 className={styles.sectionTitle}>ควรจองตั๋วโตเกียว เกียวโต เมื่อไร?</h2>
        <p className={styles.bodyText}>
          <strong>จองล่วงหน้า 1 เดือนสำหรับช่วงปีใหม่ โกลเดนวีก ซากุระ และใบไม้เปลี่ยนสีในเกียวโต ช่วงอื่นจองล่วงหน้าไม่กี่วันก็พอ</strong> มีรถไฟวันละ 154 เที่ยว จึงมักมีที่นั่ง แต่ที่นั่งติดกันสองที่ ที่นั่งฝั่งภูเขาไฟฟูจิ และที่นั่งสำหรับกระเป๋าใหญ่จะเต็มก่อน เว็บไซต์ของ Japan Bullet Train เองก็แนะนำให้จองเร็วสำหรับช่วงหยุดปีใหม่
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["ขั้นตอน", "smartEX (JR)", "Japan Bullet Train"]}
          rows={[
            ["ส่งคำขอ", "ส่งคำขอจองล่วงหน้าตั้งแต่ 5:30 น. 1 ปีก่อน ยืนยันหลัง 8:00 น. 1 เดือนก่อน (ไม่รับประกัน)", "ล่วงหน้าสูงสุด 5 เดือน"],
            ["การจอง", "คุณจองเอง ตั้งแต่ 10:00 น. ตามเวลาญี่ปุ่น 1 เดือนก่อน", "ตัวแทนจองให้ ตั้งแต่ 10:00 น. ตามเวลาญี่ปุ่น 1 เดือนก่อน"],
            ["การยืนยัน", "ทันที", "QR โค้ดภายใน 24 ชั่วโมงหลังดำเนินการ (ปกติเร็วกว่านั้น)"],
            ["วันเดินทาง", "ได้", "รับคำสั่งจอง 00:00–21:00 น. ตามเวลาญี่ปุ่น"],
            ["การยกเลิก", "ตามกฎการคืนเงินของ JR", "ฟรีก่อนได้รับ QR โค้ด หลังจากนั้น 20% ของค่าตั๋วและค่าธรรมเนียม"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(jbtSources.faq, "FAQ ของ Japan Bullet Train")}, {ext(jbtSources.cancellation, "นโยบายการยกเลิก")}, {ext("https://smart-ex.jp/en/product/plan/service/", "smartEX Service")} (คำขอจองล่วงหน้า ตรวจสอบเมื่อ 12 ธ.ค. 2026)
        </p>
        <p className={styles.bodyText}>
          ถ้าจองเองบน smartEX ต้องสมัครสมาชิกก่อนด้วยบัตรที่ผ่าน 3-D Secure ขั้นตอนสมัคร บัตรที่ใช้ได้ และการขึ้นรถด้วย QR หรือบัตร IC อยู่ใน<Link href="/guides/transport/smartex-guide" style={linkStyle}>คู่มือ smartEX สำหรับนักท่องเที่ยว (ภาษาอังกฤษ)</Link>
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>ขึ้นรถไฟ</span>
        <h2 className={styles.sectionTitle}>ขึ้นรถด้วย QR โค้ดที่สถานีโตเกียวอย่างไร?</h2>
        <p className={styles.bodyText}>
          <strong>สแกนที่ประตูตรวจตั๋วชินคันเซ็นที่มีสัญลักษณ์ QR และสแกนอีกครั้งที่เกียวโต</strong> ชินคันเซ็นโทไคโดเป็นสายที่ใช้ QR โค้ดของ Japan Bullet Train แทนตั๋วได้ จึงไม่ต้องรับตั๋วกระดาษ ขึ้นรถได้ที่โตเกียวหรือชินางาวะ ทั้งสองสถานีอยู่ในรายการเส้นทางของ Japan Bullet Train ถ้าพลาดรถไฟที่จองแบบระบุที่นั่งไว้ ยังนั่งแบบไม่ระบุที่นั่งในรถไฟเที่ยวหลังของวันเดียวกันได้
        </p>
        <p className={styles.bodyText}>
          เดินทางขากลับ? คู่มือ <Link href="/th/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>ชินคันเซ็น เกียวโต โตเกียว</Link> อธิบายเส้นทางไปทางตะวันออก และ <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" style={linkStyle}>วิธีจองตั๋วชินคันเซ็นออนไลน์ (ภาษาอังกฤษ)</Link> เทียบเว็บไซต์จองทุกแห่ง
        </p>
        <Stay22Map place="kyotoStation" />
      </section>

      <InboundCta
        placement="a48-jbt-tokyokyoto-bottom"
        href={jbtUrls.tokyoKyoto}
        label="ดูรถไฟโตเกียว → เกียวโต บน Japan Bullet Train →"
        heading="จองที่นั่งโตเกียว → เกียวโต"
      >
        เลือกรถไฟและตัวเลือกที่นั่งตอนนี้ QR โค้ดจะส่งมาทางอีเมลเมื่อได้ที่นั่งแล้ว
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
