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
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  TK_FARES_CHECKED,
  TokyoKyotoBuyButtons,
  TokyoKyotoPeakDates,
  TokyoKyotoSeatFares,
} from "../../../../components/TokyoKyotoShinkansenFares";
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
const FARES = dateLabel(TK_FARES_CHECKED, LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "ชินคันเซ็น โตเกียว เกียวโต จองตั๋ว 2026: ราคา";
const DESC = `ราคาชินคันเซ็น โตเกียว เกียวโต: smartEX ¥13,970, Japan Bullet Train ${JBT_TOKYO_KYOTO_FROM} จองตั๋วเมื่อไร`;

const faq: FaqItem[] = [
  {
    q: "ตั๋วชินคันเซ็น โตเกียว เกียวโต ราคาเท่าไร?",
    a: `บน smartEX ของ JR เที่ยวเดียว โนโซมิ (Nozomi) แบบระบุที่นั่ง ¥13,970 ตั๋วแบบไม่ระบุที่นั่ง ¥13,320 และกรีนคาร์ ¥18,840 (ผู้ใหญ่ ช่วงปกติ) ส่วนฮิคาริและโคดามะ แบบระบุที่นั่ง ¥13,650 กรีนคาร์ ¥18,520 เด็ก (6–11 ปี) โนโซมิแบบระบุที่นั่ง ¥6,980 ราคาตั๋วแบบระบุที่นั่งและกรีนคาร์แพงขึ้น ¥200 ในช่วงไฮซีซัน และ ¥400 ในวันที่มีผู้โดยสารหนาแน่นที่สุด ตั๋วที่เคาน์เตอร์จำหน่ายตั๋วที่สถานีแพงกว่า ¥200 ราคาเริ่มต้นที่แสดงบนหน้าจองเส้นทางนี้ของ Japan Bullet Train คือ ${JBT_TOKYO_KYOTO_FROM} ซึ่งเป็นค่าตั๋ว JR บวกค่าธรรมเนียม ${JBT_FEE} ต่อคนต่อเที่ยว ตรวจสอบเมื่อ ${FARES}`,
  },
  {
    q: "จองชินคันเซ็นจากโตเกียวไปเกียวโตอย่างไร?",
    a: `ที่นั่งเปิดขายเวลา 10:00 น. ตามเวลาญี่ปุ่น ล่วงหน้า 1 เดือนก่อนวันเดินทาง จองเองได้บนเว็บไซต์หรือแอป smartEX ของ JR (สมัครฟรี ใช้บัตรที่รองรับการยืนยันตัวตนผ่านระบบ 3-D Secure ไม่มีค่าธรรมเนียม ใช้ตั๋ว QR ที่ประตู) หรือส่งคำขอถึง Japan Bullet Train ล่วงหน้าได้สูงสุด 5 เดือน แล้ว Japan Bullet Train จะดำเนินการจองให้เวลา 10:00 น. ตามเวลาญี่ปุ่น ล่วงหน้า 1 เดือนก่อนวันเดินทาง และส่ง QR Code ทางอีเมล (${JBT_FEE} ต่อคนต่อเที่ยว) ถ้ามี JR Pass ให้จองที่นั่งฮิคาริที่เคาน์เตอร์จำหน่ายตั๋วหรือเครื่องของ JR`,
  },
  {
    q: "มีตั๋วชินคันเซ็น โตเกียว เกียวโต ที่ถูกกว่านี้ไหม?",
    a: `มี ถ้าจองล่วงหน้าบน smartEX: EX Hayatoku 21 โนโซมิ ¥12,430 เมื่อจองล่วงหน้าอย่างน้อย 21 วัน และ EX Hayatoku 7 ฮิคาริหรือโคดามะ ¥11,940 เมื่อจองล่วงหน้าอย่างน้อย 7 วัน ตั๋วราคาพิเศษ EX Hayatoku มีจำนวนจำกัด ไม่เปิดจำหน่ายในช่วงที่มีผู้โดยสารหนาแน่น เช่น ช่วงปีใหม่ และตั๋ว EX Hayatoku 21 ไม่สามารถเปลี่ยนแปลงการจองได้ ถ้าไม่ได้จองล่วงหน้า ตั๋วแบบไม่ระบุที่นั่ง ¥13,320 ถูกที่สุด ตรวจสอบเมื่อ ${FARES}`,
  },
  {
    q: "ช่วงปีใหม่ต้องจองชินคันเซ็น โตเกียว เกียวโต ล่วงหน้าไหม?",
    a: "ต้องจอง ตั้งแต่ 25 ธ.ค. 2026 ถึง 5 ม.ค. 2027 โนโซมิทุกขบวนเป็นที่นั่งแบบระบุที่นั่งทั้งหมด ผู้ถือตั๋วแบบไม่ระบุที่นั่งขึ้นขบวนโนโซมิได้ แต่ต้องยืนบริเวณโถงทางขึ้นลงระหว่างตู้โดยสาร ราคาตั๋วแบบระบุที่นั่งแพงขึ้น ¥200 ในวันที่ 25–28 และ 31 ธ.ค. และ 4 ม.ค. และ ¥400 ในวันที่ 29–30 ธ.ค. และ 2–3 ม.ค. ข้อมูลของ JR Central วันที่ 9 ธ.ค. ระบุว่าขบวนช่วงเช้าวันที่ 26, 29, 30 ธ.ค. ที่ออกจากโตเกียวมีผู้โดยสารหนาแน่นที่สุด ส่วนเดือนมกราคม–กุมภาพันธ์ วันธรรมดาส่วนใหญ่เป็นช่วงนอกฤดูท่องเที่ยวที่ถูกลง ¥200 และช่วงสุดสัปดาห์เทศกาลตรุษจีน วันที่ 6–7 ก.พ. 2027 ใช้อัตราค่าโดยสารปกติ",
  },
  {
    q: "ชินคันเซ็น โตเกียว เกียวโต ต้องใช้ตั๋วกระดาษไหม?",
    a: "ไม่ต้อง สามารถใช้ QR Code ผ่านประตูตรวจตั๋วที่มีสัญลักษณ์ QR ของรถไฟชินคันเซ็นสายโทไคโดได้ เมื่อจองผ่าน smartEX หรือ Japan Bullet Train ให้สแกน QR Code ที่สถานีโตเกียวหรือชินางาวะ และสแกนอีกครั้งที่เกียวโต",
  },
];

const related: RelatedItem[] = [
  { href: "/th/guides/transport/tokyo-to-kyoto", title: "ชินคันเซ็นจากโตเกียวไปเกียวโต 2026: ราคา" },
  { href: "/th/guides/transport/kyoto-to-tokyo-shinkansen", title: "ชินคันเซ็นจากเกียวโตไปโตเกียว 2026: ราคา" },
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "จองตั๋วชินคันเซ็นออนไลน์: เว็บไซต์ JR เทียบกับ Japan Bullet Train (ภาษาอังกฤษ)" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "จองที่นั่งพร้อมพื้นที่วางสัมภาระขนาดใหญ่บนชินคันเซ็น: ประเภทที่นั่งและข้อกำหนดค่าธรรมเนียม ¥1,000 (ภาษาอังกฤษ)" },
  { href: "/th/guides/transport/tokyo-to-osaka-shinkansen", title: "ชินคันเซ็นจากโตเกียวไปโอซาก้า 2026: ราคา" },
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
      crumb="ชินคันเซ็น โตเกียว เกียวโต จองตั๋ว"
      h1={<>{TITLE}</>}
      subtitle="ราคาและเวลาเดินทางแยกตามที่นั่งและขบวน ซื้อตั๋วได้ที่ไหน ที่นั่งเปิดขายเมื่อไร วันช่วงปีใหม่ และต้องแสดงอะไรที่ประตูตรวจตั๋ว"
      badges={[`ตรวจสอบราคา ${FARES}`, "ราคา smartEX", "ขึ้นรถด้วย QR"]}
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
              <p className={styles.verdictStatLabel}>ตั๋วแบบไม่ระบุที่นั่ง / กรีนคาร์</p>
              <p className={styles.verdictStatValue}>¥13,320 / ¥18,840</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>เวลาเดินทางของขบวนโนโซมิ</p>
              <p className={styles.verdictStatValue}>ประมาณ 2 ชม. 12 นาที</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            ราคาตั๋ว<strong>ชินคันเซ็นจากโตเกียวไปเกียวโต</strong>คือ โนโซมิ (Nozomi) แบบระบุที่นั่ง <strong>¥13,970</strong> ตั๋วแบบไม่ระบุที่นั่ง <strong>¥13,320</strong> และกรีนคาร์ <strong>¥18,840</strong> (smartEX ของ JR ผู้ใหญ่ เที่ยวเดียว ช่วงปกติ) โนโซมิใช้เวลา<strong>ประมาณ 2 ชั่วโมง 12 นาที</strong> ตั๋วแบบระบุที่นั่งเปิดขาย<strong>เวลา 10:00 น. ตามเวลาญี่ปุ่น ล่วงหน้า 1 เดือนก่อนวันเดินทาง</strong> วิธี<strong>จองตั๋ว</strong>เป็นภาษาอังกฤษที่ง่ายที่สุดคือ smartEX ของ JR หากบัตรรองรับการยืนยันตัวตนผ่านระบบ 3-D Secure (ไม่มีค่าธรรมเนียม) หากไม่สามารถยืนยันตัวตนผ่านระบบดังกล่าวได้ สามารถส่งคำขอจองผ่าน <strong>Japan Bullet Train</strong> ล่วงหน้าได้สูงสุด 5 เดือน โดย Japan Bullet Train จะดำเนินการจองให้ คิดค่าธรรมเนียม {JBT_FEE} และส่ง QR Code ทางอีเมลเพื่อสแกนที่ประตูตรวจตั๋ว ตรวจสอบราคาเมื่อ {FARES}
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
        เลือกโนโซมิ ฮิคาริ หรือโคดามะ (Kodama) จากโตเกียวหรือชินางาวะ เลือกที่นั่งฝั่งที่มองเห็นภูเขาไฟฟูจิ ({JBT_OPTION_FUJI}) หรือที่นั่งพร้อมพื้นที่วางสัมภาระขนาดใหญ่ ({JBT_OPTION_BAGGAGE}) เพิ่มได้ คืนเงินเต็มจำนวนถ้าไม่มีที่นั่ง
      </InboundCta>

      <TokyoKyotoSeatFares locale={LOCALE} />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>ตามช่องทางซื้อ</span>
        <h2 className={styles.sectionTitle}>ซื้อตั๋วโตเกียว เกียวโต แต่ละช่องทางราคาเท่าไร?</h2>
        <p className={styles.bodyText}>
          <strong>โนโซมิแบบระบุที่นั่ง ¥13,970 ตามค่าตั๋ว JR</strong> ฮิคาริถูกกว่า ¥320 และช้ากว่าประมาณ 27 นาที ถ้าจองผ่านตัวแทน ค่าตั๋ว JR เท่าเดิม แต่บวกค่าธรรมเนียมออกตั๋ว {JBT_FEE} ต่อคนต่อเที่ยวเดียว ราคาเริ่มต้นที่แสดงบนหน้าจองเส้นทางนี้ของ Japan Bullet Train คือ {JBT_TOKYO_KYOTO_FROM}
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["ตั๋ว (ผู้ใหญ่ เที่ยวเดียว)", "smartEX (JR)", "เด็ก (6–11 ปี)", "Japan Bullet Train"]}
          verdict={["โนโซมิแบบระบุที่นั่ง ¥13,970", "¥6,980", `เริ่ม ${JBT_TOKYO_KYOTO_FROM}`]}
          rows={[
            ["โนโซมิ แบบระบุที่นั่ง", "¥13,970", "¥6,980", `ค่าตั๋ว JR + ${JBT_FEE}`],
            ["ฮิคาริ / โคดามะ แบบระบุที่นั่ง", "¥13,650", "¥6,820", `ค่าตั๋ว JR + ${JBT_FEE}`],
            ["ที่นั่งฝั่งภูเขาไฟฟูจิ", "เลือกที่นั่ง E เอง", "—", `ค่าบริการเพิ่มเติม ${JBT_OPTION_FUJI}`],
            ["ที่นั่งพร้อมพื้นที่วางสัมภาระขนาดใหญ่", "ไม่มีค่าใช้จ่ายเพิ่ม", "—", `ค่าบริการเพิ่มเติม ${JBT_OPTION_BAGGAGE}`],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(SMARTEX_PDF, "ตารางราคาแบบระบุที่นั่งของ smartEX")} (ณ วันที่ 1 เมษายน 2025 ช่วงปกติ), {ext(jbtSources.tokyoKyoto, "Japan Bullet Train โตเกียว–เกียวโต")}, {ext(jbtSources.terms, "ข้อกำหนด Japan Bullet Train ข้อ 2")} เวลาเดินทาง รถบัสกลางคืน และกฎ JR Pass อยู่ในคู่มือ <Link href="/th/guides/transport/tokyo-to-kyoto" style={linkStyle}>โตเกียว ไป เกียวโต: ราคา เวลาเดินทาง และวิธีที่ถูกที่สุด</Link>
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>วิธีและเวลาจอง</span>
        <h2 className={styles.sectionTitle}>จองตั๋วชินคันเซ็นโตเกียว เกียวโต อย่างไรและเมื่อไร?</h2>
        <p className={styles.bodyText}>
          <strong>จองล่วงหน้า 1 เดือนสำหรับช่วงปีใหม่ โกลเดนวีก ซากุระ และใบไม้เปลี่ยนสีในเกียวโต ช่วงอื่นจองล่วงหน้าไม่กี่วันก็พอ</strong> มีรถไฟวันละ 154 เที่ยว จึงมักมีที่นั่ง แต่ที่นั่งติดกันสองที่ ที่นั่งฝั่งภูเขาไฟฟูจิ และที่นั่งพร้อมพื้นที่วางสัมภาระขนาดใหญ่จะเต็มก่อน เว็บไซต์ของ Japan Bullet Train เองก็แนะนำให้จองเร็วสำหรับช่วงหยุดปีใหม่
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["ขั้นตอน", "smartEX (JR)", "Japan Bullet Train"]}
          rows={[
            ["ส่งคำขอ", "ส่งคำขอจองได้ตั้งแต่เวลา 5:30 น. ล่วงหน้า 1 ปี ยืนยันการจองหลังเวลา 8:00 น. ล่วงหน้า 1 เดือน (ไม่รับประกันว่าจะได้ที่นั่ง)", "ล่วงหน้าสูงสุด 5 เดือน"],
            ["การจอง", "คุณจองเอง ตั้งแต่เวลา 10:00 น. ตามเวลาญี่ปุ่น ล่วงหน้า 1 เดือนก่อนวันเดินทาง", "ตัวแทนจองให้ ตั้งแต่เวลา 10:00 น. ตามเวลาญี่ปุ่น ล่วงหน้า 1 เดือนก่อนวันเดินทาง"],
            ["การยืนยัน", "ทันที", "QR Codeภายใน 24 ชั่วโมงหลังดำเนินการ (ปกติเร็วกว่านั้น)"],
            ["วันเดินทาง", "ได้", "รับคำขอจอง 00:00–21:00 น. ตามเวลาญี่ปุ่น"],
            ["การยกเลิก", "ตามกฎการคืนเงินของ JR", "ยกเลิกได้ฟรีก่อนรับ QR Code หลังจากนั้นมีค่าธรรมเนียมการยกเลิก 20% ของค่าตั๋วและค่าธรรมเนียม"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(jbtSources.faq, "FAQ ของ Japan Bullet Train")}, {ext(jbtSources.cancellation, "นโยบายการยกเลิก")}, {ext("https://smart-ex.jp/en/product/plan/service/", "smartEX Service")} (คำขอจองล่วงหน้า ตรวจสอบเมื่อ 12 ธ.ค. 2026)
        </p>
        <TokyoKyotoBuyButtons locale={LOCALE} />
        <p className={styles.bodyText}>
          ถ้าจองเองบน smartEX ต้องสมัครสมาชิกก่อนด้วยบัตรที่รองรับการยืนยันตัวตนผ่านระบบ 3-D Secure ขั้นตอนสมัคร บัตรที่ใช้ได้ และการขึ้นรถด้วย QR หรือบัตร IC อยู่ใน<Link href="/th/guides/transport/smartex-guide" style={linkStyle}>คู่มือ smartEX สำหรับนักท่องเที่ยว</Link>
        </p>
        <HotelStayBlock city="kyoto" as="h3" locale={LOCALE} />
      </section>

      <TokyoKyotoPeakDates locale={LOCALE} />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>ขึ้นรถไฟ</span>
        <h2 className={styles.sectionTitle}>ขึ้นรถด้วย QR Codeที่สถานีโตเกียวอย่างไร?</h2>
        <p className={styles.bodyText}>
          <strong>สแกนที่ประตูตรวจตั๋วชินคันเซ็นที่มีสัญลักษณ์ QR และสแกนอีกครั้งที่เกียวโต</strong> ชินคันเซ็นโทไคโดเป็นสายที่ใช้ QR Codeของ Japan Bullet Train แทนตั๋วได้ จึงไม่ต้องรับตั๋วกระดาษ ขึ้นรถได้ที่โตเกียวหรือชินางาวะ ทั้งสองสถานีอยู่ในรายการเส้นทางของ Japan Bullet Train ถ้าพลาดรถไฟที่จองแบบระบุที่นั่งไว้ ยังนั่งแบบไม่ระบุที่นั่งในรถไฟเที่ยวหลังของวันเดียวกันได้
        </p>
        <p className={styles.bodyText}>
          กำลังวางแผนเดินทางขากลับใช่ไหม? คู่มือ <Link href="/th/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>ชินคันเซ็น เกียวโต โตเกียว</Link> อธิบายวิธีเดินทางจากเกียวโตไปโตเกียว และ <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" style={linkStyle}>วิธีจองตั๋วชินคันเซ็นออนไลน์ (ภาษาอังกฤษ)</Link> เปรียบเทียบเว็บไซต์จองตั๋วทั้งหมด ถ้าต้องการเทียบชินคันเซ็น รถบัสกลางคืน และเครื่องบิน ดู <Link href="/th/guides/transport/tokyo-to-kyoto" style={linkStyle}>วิธีเดินทางโตเกียว ไป เกียวโต</Link>
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>แผนเที่ยวเกียวโต</span>
        <h2 className={styles.sectionTitle}>ควรจองขบวนไหนให้เข้ากับแผนเที่ยวเกียวโต?</h2>
        <p className={styles.bodyText}>
          <strong>หากค้างคืนที่เกียวโต ให้เลือกขบวนโนโซมิช่วงเช้า หากไปเช้าเย็นกลับ ให้เลือกขบวนแรก</strong> ตามตารางเวลาของ JR Central วันที่ 21 ธ.ค. 2026 โนโซมิเวลา 08:00 ถึงเกียวโต 10:15 สามารถเริ่มเที่ยวตาม<Link href="/guides/attractions/kyoto-2-day-itinerary" style={linkStyle}>แผนเที่ยวเกียวโต 2 วัน (ภาษาอังกฤษ)</Link>ได้ตั้งแต่ช่วงบ่ายของวันแรก หาก<Link href="/guides/attractions/kyoto-day-trip-from-tokyo" style={linkStyle}>เที่ยวเกียวโตแบบไปเช้าเย็นกลับจากโตเกียว (ภาษาอังกฤษ)</Link> โนโซมิเวลา 06:00 ถึง 08:08 และตั๋วแบบระบุที่นั่งไปกลับรวม ¥27,940 ทั้ง <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" style={linkStyle}>แผนเที่ยวโตเกียว เกียวโต โอซาก้า 7 วัน (ภาษาอังกฤษ)</Link> และ <Link href="/guides/attractions/japan-first-time-itinerary" style={linkStyle}>แผนเที่ยวญี่ปุ่นครั้งแรก 9 วัน (ภาษาอังกฤษ)</Link> กำหนดให้เดินทางด้วยรถไฟขบวนนี้ในวันที่ 4 เลือกย่านที่พักก่อนจากคู่มือ <Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>พักที่ไหนดีในเกียวโต (ภาษาอังกฤษ)</Link>
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-tokyokyoto-bottom"
        href={jbtUrls.tokyoKyoto}
        label="ดูรถไฟโตเกียว → เกียวโต บน Japan Bullet Train →"
        heading="จองที่นั่งโตเกียว → เกียวโต"
      >
        เลือกรถไฟและตัวเลือกที่นั่งตอนนี้ QR Codeจะส่งมาทางอีเมลเมื่อได้ที่นั่งแล้ว
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
