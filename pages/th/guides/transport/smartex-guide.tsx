import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { JBT_FEE, jbtSources, jbtUrls } from "../../../../lib/inbound-partners";
import { klookEsim, kyotoStayAreas, jrHarukaUrl, shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import jrFares from "../../../../data/jr-fares.json";
import KlookLink from "../../../../components/KlookLink";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import ShinkansenWhereToBuy from "../../../../components/ShinkansenWhereToBuy";
import { InboundCta, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";

// Mirrors /guides/transport/smartex-guide (task jtk-20261222-TR03): same sections, tables, FAQ (5),
// Japan Bullet Train buttons and Klook button in the same order; every fare, time, date and source is the
// English page's. Title term: SmartEX วิธีจองตั๋วชินคันเซ็น (with บัตรเครดิตต่างประเทศ). The topic is
// registering and paying with a card issued outside Japan; smartEX's screens are English / Japanese only, so no
// Thai screen is claimed, and the app countries are the English page's list. Klook on /th/, aid=119070.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/smartex-guide";
const CHECKED = dateLabel("2026-12-12", LOCALE);
const CHECKED_C01 = dateLabel("2026-12-18", LOCALE);
const SX = "https://smart-ex.jp/en";
const SX_PDF = `${SX}/product/plan/service/pdf/service_fares_reserved.pdf`;
const SX_REGISTER = `${SX}/beginner/entry/sp/`;
const SX_BEGINNER = `${SX}/beginner/`;
const SX_SERVICE = `${SX}/product/plan/service/`;
const SX_CARDS_FAQ = `${SX}/faq/category/detail/?id=449`;
const SX_WHEN_FAQ = `${SX}/faq/category/detail/?id=459`;
const SX_LINES_FAQ = `${SX}/faq/category/detail/?id=461`;
const SX_VISITOR_IC_FAQ = `${SX}/faq/category/detail/?id=484`;
const SX_QR_FAQ = `${SX}/faq/category/detail/?id=542`;
const SX_PICKUP_END = `${SX}/topics/detail/?id=897`;
const SX_HAYATOKU21 = `${SX}/product/hayatoku21/`;
const SX_JRPASS_FAQ = `${SX}/faq/category/detail/?id=462`;
const JRP_RESERVATION = "https://www.japanrailpass-reservation.net/";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const kyotoMin = jrFares.segments.find((s) => s.id === "tokyo-kyoto")?.minutes ?? 132;
const hm = (m: number) => `${Math.floor(m / 60)} ชม. ${String(m % 60).padStart(2, "0")} นาที`;

const TITLE = "SmartEX วิธีจองตั๋วชินคันเซ็น 2026: สมัครสมาชิกและจ่ายด้วยบัตรเครดิตต่างประเทศ";
const DESC =
  "SmartEX วิธีจองตั๋วชินคันเซ็นด้วยบัตรเครดิตต่างประเทศ ไม่มีค่าสมาชิก เปิดขาย 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อน";

const faq: FaqItem[] = [
  {
    q: "smartEX มีภาษาอังกฤษไหม?",
    a: "มี smartEX (smart-ex.jp/en) และแอป smartEX ใช้เป็นภาษาอังกฤษได้ และสมัครสมาชิกและจองจากนอกญี่ปุ่นด้วยบัตรเครดิตที่ออกในต่างประเทศได้ smartEX ขายเฉพาะชินคันเซ็นสายโทไกโด ซันโย และคิวชู เปิดขาย 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนวันเดินทาง",
  },
  {
    q: "ใช้บัตรเครดิตต่างประเทศกับ smartEX ได้ไหม?",
    a: "ได้ smartEX รับ Visa, Mastercard, JCB, American Express, Diners Club และ Discover รวมถึงบัตรที่ออกนอกญี่ปุ่น โดยบัตรต้องรองรับ 3-D Secure และธนาคารผู้ออกบัตรต้องอนุญาตการชำระเงินต่างประเทศ ต้องกรอกชื่อบนหน้าบัตรเป็นตัวอักษรภาษาอังกฤษโดยไม่มีขีดกลางหรือจุด บัตรเดบิตและบัตรเติมเงินอาจถูกธนาคารผู้ออกบัตรปฏิเสธ",
  },
  {
    q: "ใช้ smartEX กับ JR Pass ได้ไหม?",
    a: "ไม่ได้ smartEX ใช้ร่วมกับ Japan Rail Pass ไม่ได้ และที่นั่งที่จองบน smartEX ใช้เป็นการจองที่นั่งของ JR Pass ไม่ได้ ผู้ถือพาสต้องจองที่นั่งบน JAPAN RAIL PASS Reservation หรือที่ช่องขายตั๋ว JR หรือเครื่องจองที่นั่ง",
  },
  {
    q: "สมัครสมาชิก smartEX ฟรีไหม?",
    a: `ฟรี smartEX ไม่มีค่าสมาชิกรายปี จ่ายเฉพาะค่าตั๋วที่จอง โดยตัดเงินเป็นเงินเยนจากบัตรเครดิตที่ลงทะเบียนไว้ ต้องอายุ 18 ปีขึ้นไป และบัตรต้องผ่าน 3-D Secure ตรวจสอบข้อมูลจาก smart-ex.jp เมื่อ ${CHECKED_C01}`,
  },
  {
    q: "ถ้าตกรถไฟที่จองไว้บน smartEX จะทำอย่างไร?",
    a: "ถ้าเป็นราคาปกติของ smartEX นั่งที่นั่งแบบไม่ระบุที่นั่งในขบวนที่ออกช้ากว่าในวันเดียวกันและเส้นทางเดียวกันได้ ส่วนราคาส่วนลด EX Hayatoku ใช้ได้เฉพาะขบวนที่จองไว้ การเปลี่ยนก่อนรถออกทำได้ฟรีไม่จำกัดครั้ง ถ้ารู้ว่าจะไปไม่ทัน ให้เปลี่ยนการจองไว้ก่อน",
  },
];

const related: RelatedItem[] = [
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "จองตั๋วชินคันเซ็นออนไลน์: เทียบเว็บไซต์ JR และ Japan Bullet Train (ภาษาอังกฤษ)" },
  { href: "/guides/transport/shinkansen-guide", title: "คู่มือชินคันเซ็น 2026: ตั๋ว พาส และเคล็ดลับสำหรับครั้งแรก (ภาษาอังกฤษ)" },
  { href: "/th/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "ชินคันเซ็น โตเกียว เกียวโต จองตั๋ว 2026: ราคา" },
  { href: "/th/guides/transport/tokyo-to-osaka-shinkansen", title: "ชินคันเซ็น โตเกียว โอซาก้า 2026: ราคา" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "กฎสัมภาระชินคันเซ็น 2026: 160–250 ซม. ต้องจองที่นั่ง (ภาษาอังกฤษ)" },
  { href: "/th/guides/transport/ic-cards-japan", title: "บัตร Suica PASMO ICOCA TOICA ต่างกันยังไง: บัตร IC ญี่ปุ่น 2026" },
];

const sameDayCards = [
  {
    label: "โรงแรมรอบสถานีเกียวโต",
    ctaLabel: "ดูโรงแรมสถานีเกียวโตบน Klook →",
    url: klookFor(kyotoStayAreas[0].url, LOCALE),
    kind: "โรงแรม",
    why: "โนโซมิสายโทไกโดทุกขบวนจอดสถานีเกียวโต พักใกล้สถานีจึงลากกระเป๋าจากชานชาลาขึ้นลิฟต์ก็ถึง",
  },
  {
    label: "ตั๋วรถไฟด่วนสนามบิน JR HARUKA",
    ctaLabel: "ดูตั๋ว HARUKA →",
    url: klookFor(jrHarukaUrl, LOCALE),
    kind: "สนามบิน",
    why: "smartEX ไม่ขายช่วงสนามบิน HARUKA วิ่งจากสนามบินคันไซไปชินโอซาก้าและเกียวโต ซึ่งเป็นสถานีที่ชินคันเซ็นออกหรือถึง",
  },
  {
    label: "Klook Japan eSIM",
    ctaLabel: "ดู eSIM บน Klook →",
    url: klookFor(klookEsim.url, LOCALE),
    kind: "อินเทอร์เน็ต",
    why: "ตั๋ว QR ของ smartEX ประกาศเปลี่ยนแปลง และรหัสผ่านใช้ครั้งเดียวส่งมาที่มือถือทั้งหมด จึงต้องมีอินเทอร์เน็ตมือถือก่อนไปถึงสถานี",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThSmartexGuidePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="SmartEX วิธีจองตั๋วชินคันเซ็น"
      h1={<>SmartEX วิธีจองตั๋วชินคันเซ็น 2026: <br />สมัครสมาชิกและจ่ายด้วยบัตรเครดิตต่างประเทศ</>}
      subtitle="นักท่องเที่ยวสมัครบริการจองชินคันเซ็นของ JR เองอย่างไร ใช้บัตรต่างประเทศใบไหนได้ ขายสายไหนบ้าง และผ่านประตูตรวจตั๋วด้วย QR Code หรือบัตร IC อย่างไร"
      badges={[`ตรวจสอบเมื่อ ${CHECKED_C01}`, "กฎตาม smart-ex.jp", "ราคาตามตารางราคา smartEX"]}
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
              <p className={styles.verdictStatLabel}>สมาชิก</p>
              <p className={styles.verdictStatValue}>ฟรี อายุ 18+ ใช้บัตรเครดิต</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>โนโซมิ โตเกียว → เกียวโต</p>
              <p className={styles.verdictStatValue}>แบบระบุที่นั่ง ¥13,970</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>การขึ้นรถไฟ</p>
              <p className={styles.verdictStatValue}>สแกน QR Code หรือบัตร IC</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>SmartEX</strong> (smart-ex.jp/en และแอป smartEX) คือบริการจองออนไลน์ทางการของ JR Central, JR West และ JR Kyushu
            ไม่มีค่าสมาชิกรายปี (¥0) ใครที่อายุ 18 ปีขึ้นไปสมัครสมาชิกจากต่างประเทศได้ด้วยบัตร Visa, Mastercard, JCB, American Express,
            Diners Club หรือ Discover ที่ผ่าน 3-D Secure ที่นั่งชินคันเซ็นสายโทไกโด ซันโย และคิวชู (โตเกียวถึงคาโกชิม่า-ชูโอ) เปิดขาย{" "}
            <strong>10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนเดินทาง</strong> และโนโซมิแบบระบุที่นั่งจากโตเกียวไปเกียวโตราคา <strong>¥13,970</strong>{" "}
            จองสายโทโฮคุ โฮคุริกุ หรือสายอื่นของ JR East ไม่ได้ และใช้ร่วมกับ Japan Rail Pass ไม่ได้ ขึ้นรถไฟโดยสแกน QR Code ของตั๋ว
            หรือแตะบัตร IC ที่ลงทะเบียนไว้ที่ประตูตรวจตั๋วชินคันเซ็น ส่วนการรับตั๋วกระดาษที่เครื่องทำได้ถึง 31 มี.ค. 2027 เท่านั้น
          </p>
        </div>
      </div>

      <section className={styles.bodySection}>
        <ShinkansenWhereToBuy route="general" variant="smartex" locale={LOCALE} />
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>เปรียบเทียบ</span>
        <h2 className={styles.sectionTitle}>smartEX หรือช่องทางอื่น: ควรจองแบบไหน?</h2>
        <p className={styles.bodyText}>
          <strong>ถ้าจองเส้นทางโตเกียว–โอซาก้า–ฮิโรชิม่า–ฟุกุโอกะเอง smartEX ถูกที่สุด ถ้าติดปัญหาเรื่องการสมัครหรือบัตร
          ตัวแทนจองที่ใช้ภาษาอังกฤษได้สะดวกที่สุด</strong> ตารางนี้เทียบ smartEX กับอีกสามช่องทางที่นักท่องเที่ยวมักใช้ซื้อที่นั่งเดียวกัน
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["ช่องทาง", "ภาษา", "การชำระเงิน", "สายที่จองได้", "เลือกที่นั่ง", "การเปลี่ยนแปลง", "วิธีขึ้นรถไฟ"]}
          verdict={[
            "เน้นราคาใช้ smartEX เน้นความสะดวกใช้ตัวแทนจอง",
            "ทั้งสี่ช่องทางใช้ภาษาอังกฤษได้",
            "smartEX ต้องใช้บัตรที่รองรับ 3-D Secure",
            "สายโทโฮคุ / โฮคุริกุ จองได้เฉพาะตัวแทนจองและสถานี",
            "smartEX มีผังที่นั่ง",
            "smartEX: ฟรี ไม่จำกัดครั้ง",
            "smartEX ตัวแทนจอง และ Klook ใช้ QR Code",
          ]}
          rows={[
            [
              <a key="sx" href={SX_BEGINNER} target="_blank" rel="noopener noreferrer">smartEX (JR Central / West / Kyushu)</a>,
              "เว็บไซต์และแอปภาษาอังกฤษ",
              "Visa, Mastercard, JCB, AmEx, Diners, Discover ตัดเงินเป็นเงินเยนตอนจอง",
              "เฉพาะชินคันเซ็นสายโทไกโด ซันโย คิวชู",
              "ผังที่นั่ง 5:30–23:30 น. เวลาญี่ปุ่น",
              "ฟรีไม่จำกัดครั้งก่อนรถออก ภายใน 3 เดือน (ยกเว้น EX Hayatoku)",
              "ตั๋ว QR หรือบัตร IC ที่ลงทะเบียนไว้ รับตั๋วกระดาษได้ถึง 31 มี.ค. 2027",
            ],
            [
              "Japan Bullet Train (ตัวแทนจอง)",
              "8 ภาษา ติดต่อได้ 8:00–23:00 น. เวลาญี่ปุ่น",
              `บัตร, Apple Pay, Google Pay, Alipay, WeChat Pay ค่าตั๋ว JR + ค่าธรรมเนียม ${JBT_FEE} ต่อคนต่อเที่ยวเดียว`,
              "ชินคันเซ็นและรถไฟด่วนพิเศษของ JR East, Central, West และ Kyushu",
              "ตัวเลือกริมหน้าต่าง/ริมทางเดิน ¥700 ฝั่งภูเขาไฟฟูจิ ¥1,000",
              "ยกเลิกฟรีก่อนได้ QR Code หลังจากนั้นเสีย 20% ของค่าตั๋วและค่าธรรมเนียม",
              "สแกน QR ที่ประตูตรวจตั๋ว (โทไกโด / ซันโย / คิวชู) หรือแลกเป็นตั๋วกระดาษ",
            ],
            [
              "ช่องขายตั๋วหรือเครื่องขายตั๋ว JR",
              "เครื่องมีเมนูภาษาอังกฤษ",
              "เงินสดหรือบัตรที่สถานี",
              "ทุกสายของ JR",
              "แจ้งที่ช่องขายตั๋วหรือเลือกที่เครื่อง",
              "ที่ช่องขายตั๋วก่อนรถออก",
              "ตั๋วกระดาษ",
            ],
            [
              "ตั๋วชินคันเซ็นออนไลน์ Klook",
              "ภาษาอังกฤษ",
              "จ่ายบน Klook ก่อนเดินทาง",
              "หน้าตั๋วเส้นทางชินคันเซ็นสายโทไกโด",
              "ชั้นที่นั่งตามที่ระบุในหน้าตั๋ว",
              "ตามเงื่อนไขในหน้าตั๋ว",
              "ขึ้นรถด้วย QR ตามที่ระบุในหน้าตั๋ว",
            ],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(SX_BEGINNER, "สรุปบริการ smartEX")},{" "}
          {ext(SX_CARDS_FAQ, "FAQ smartEX: บัตรที่ใช้ได้")}, {ext(SX_SERVICE, "บริการ smartEX (เปลี่ยนและคืนตั๋ว)")},{" "}
          {ext(SX_PICKUP_END, "ประกาศ smartEX วันที่ 1 ธ.ค. 2026 (รับตั๋วได้ถึง 31 มี.ค. 2027)")};{" "}
          {ext(jbtSources.terms, "ข้อกำหนด Japan Bullet Train ข้อ 2")} และ {ext(jbtSources.faq, "FAQ")}
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-top"
        href={jbtUrls.home}
        label="จองเป็นภาษาอังกฤษกับ Japan Bullet Train →"
        heading="ไม่อยากสมัครสมาชิก? ให้ตัวแทนจองแทน"
        more={[
          { href: jbtUrls.tokyoKyoto, label: "โตเกียว → เกียวโต" },
          { href: jbtUrls.tokyoOsaka, label: "โตเกียว → โอซาก้า" },
          { href: jbtUrls.booking, label: "ขั้นตอนการจอง" },
        ]}
      >
        สำหรับคนที่บัตรไม่ผ่าน 3-D Secure ของ smartEX หรือต้องนั่งรถไฟสายโทโฮคุหรือโฮคุริกุด้วย Japan Bullet Train
        ตัวแทนทางการที่มีสัญญากับ JR East, Central, West และ Kyushu จองที่นั่งเป็นภาษาอังกฤษให้โดยไม่ต้องมีบัญชีสมาชิกรถไฟ
        แล้วส่ง QR Code ทางอีเมล โดยคิดเพิ่ม {JBT_FEE} ต่อคนต่อเที่ยวเดียวจากค่าตั๋ว JR ถ้าจองเองบน smartEX จะไม่เสียค่าธรรมเนียมนี้
        ถ้าบัตรของคุณใช้ได้ ให้<a href={SX_REGISTER} target="_blank" rel="noopener noreferrer">สมัครสมาชิก smartEX</a>แทน
      </InboundCta>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>ขั้นตอน</span>
        <h2 className={styles.sectionTitle}>สมัครสมาชิกและจองบน smartEX อย่างไร?</h2>
        <p className={styles.bodyText}>
          <strong>มี 5 ขั้นตอน และขั้นแรกทำครั้งเดียว: สมัครด้วยอีเมลและบัตร จากนั้นค้นหา จ่ายเงิน และสแกน QR Code ขึ้นรถไฟ</strong>{" "}
          การสมัครต้องใช้บัตรเครดิตและอีเมลที่รับจดหมายจากโดเมน @expy.jp ได้
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["ขั้นตอน", "สิ่งที่ต้องทำ", "ข้อควรระวัง"]}
          verdict={["สมัครครั้งเดียวก่อนเดินทาง", "จองได้ตั้งแต่ 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อน", "ขึ้นรถด้วย QR หรือบัตร IC"]}
          rows={[
            ["1. สมัครสมาชิก", "บน smart-ex.jp/en หรือแอป smartEX แตะ Register แล้วกรอกอีเมล จากนั้นเปิดลิงก์ที่ส่งมา", "อนุญาตอีเมลจาก @expy.jp แอปมีในสโตร์ของสหรัฐฯ แคนาดา ออสเตรเลีย สิงคโปร์ ฮ่องกง มาเลเซีย และไทย (ไต้หวันใช้ Express Ride App)"],
            ["2. เพิ่มบัตร", "กรอกชื่อ วันเกิด รหัสผ่าน แล้วกรอกเลขบัตร วันหมดอายุ และชื่อบนหน้าบัตรเป็นตัวอักษรภาษาอังกฤษ", "ต้องผ่าน 3-D Secure กรอกชื่อโดยไม่มีขีดกลางหรือจุด บัตรขนาดเล็ก (mini card) และบัตรเสมือนใช้บางฟังก์ชันไม่ได้"],
            ["3. เพิ่มบัตร IC (ไม่บังคับ)", "กรอกหมายเลขบัตร Suica, PASMO, ICOCA หรือบัตร IC ที่ใช้ได้ทั่วประเทศ", "Welcome Suica และ PASMO PASSPORT ใช้ได้แต่มีวันหมดอายุ สมาชิก 1 คนต่อบัตร IC 1 ใบ"],
            ["4. จอง", "เลือกวัน สถานี ขบวน และที่นั่ง จองได้สูงสุด 6 คนต่อการจอง", "ตัดเงินเป็นเงินเยนทันที บน Safari ที่เปิด iCloud Private Relay หน้าชำระเงินอาจค้าง ให้ใช้ Chrome หรือแอป"],
            ["5. ขึ้นรถไฟ", "สแกน QR Code ของตั๋วหรือแตะบัตร IC ที่ประตูตรวจตั๋วชินคันเซ็นที่มีเครื่องหมาย QR แล้วรับใบ Seat Information", "ถ้าเพิ่มลง Apple Wallet ไม่ได้ ให้พิมพ์ QR ออกมา ใบ Seat Information คือหลักฐานว่ามีตั๋วบนรถไฟ"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(SX_REGISTER, "smartEX วิธีสมัครสมาชิก")},{" "}
          {ext(`${SX}/entraining/qr/`, "การขึ้นรถด้วยตั๋ว QR")}, {ext(`${SX}/topics/detail/?id=852`, "ประกาศเรื่องชื่อผู้ถือบัตร")},{" "}
          {ext(`${SX}/topics/detail/?id=900`, "ประกาศเรื่อง Safari วันที่ 9 ธ.ค. 2026")}
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>ราคา</span>
        <h2 className={styles.sectionTitle}>ชินคันเซ็นบน smartEX ราคาเท่าไร?</h2>
        <p className={styles.bodyText}>
          <strong>จากโตเกียว โนโซมิแบบระบุที่นั่งไปนาโกย่า ¥11,100 เกียวโต ¥13,970 ชินโอซาก้า ¥14,520 และฮิโรชิม่า ¥19,560</strong>{" "}
          ถูกกว่าราคาที่สถานีประมาณ ¥200 ถ้านั่งเฉพาะฮิคาริ โคดามะ หรือซากุระจะถูกลงอีกเล็กน้อย ราคานี้เป็นราคาผู้ใหญ่ 1 คนในช่วงปกติ
          smartEX บวก ¥200 ในช่วงไฮซีซัน บวก ¥400 ในช่วงที่คนแน่นที่สุด และลด ¥200 ในช่วงนอกฤดู (เป็นสองเท่าสำหรับการเดินทางที่ข้ามจากสายโทไกโดไปสายซันโย)
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["จากโตเกียวไป", "โนโซมิ (แบบระบุที่นั่ง)", "เฉพาะฮิคาริ / โคดามะ / ซากุระ", "เวลาเดินทางของโนโซมิทั่วไป"]}
          verdict={["เกียวโต: ¥13,970 เส้นทางที่จองมากที่สุด", "เร็วที่สุด", "ถูกกว่าสูงสุด ¥850", `ถึงเกียวโต ${hm(kyotoMin)}`]}
          rows={[
            ["นาโกย่า", "¥11,100", "¥10,890", "1 ชม. 35 นาที–1 ชม. 40 นาที"],
            ["เกียวโต", "¥13,970", "¥13,650", hm(kyotoMin)],
            ["ชินโอซาก้า", "¥14,520", "¥14,200", "2 ชม. 27 นาที"],
            ["ฮิโรชิม่า", "¥19,560", "¥18,710", "3 ชม. 47 นาที (ขบวนตรง)"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(SX_PDF, "ตารางราคาที่นั่งแบบระบุที่นั่ง smartEX (PDF ณ 1 เม.ย. 2025)")}{" "}
          เวลาเดินทางตามคู่มือ{" "}
          <Link href="/th/guides/transport/tokyo-to-kyoto" style={linkStyle}>โตเกียว ไป เกียวโต</Link>,{" "}
          <Link href="/th/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>โตเกียว ไป โอซาก้า</Link>,{" "}
          <Link href="/th/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>โตเกียว ไป นาโกย่า</Link> และ{" "}
          <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" hrefLang="en" style={linkStyle}>โตเกียว ไป ฮิโรชิม่า (ภาษาอังกฤษ)</Link>{" "}
          ของเรา ถ้าจองล่วงหน้า 21 วัน ราคาโนโซมิแบบ {ext(SX_HAYATOKU21, "EX Hayatoku 21")} (ส่วนลดจองล่วงหน้า) โตเกียว–ชินโอซาก้าคือ ¥12,980
          (ที่นั่งจำกัด เปลี่ยนไม่ได้ ไม่ขายในวันช่วงคนแน่น)
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <KlookLink href={KLOOK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
            บัตรใช้กับ smartEX ไม่ได้? ดูตั๋วชินคันเซ็นโตเกียว → เกียวโตบน Klook →
          </KlookLink>
        </div>
      </section>

      <KlookSameDayCards
        heading="จองปลายทางไว้ด้วย: โรงแรมเกียวโต HARUKA และ eSIM"
        cards={sameDayCards}
        locale={LOCALE}
        footnote={
          <>
            ตั๋ว QR ประกาศเปลี่ยนแปลง และข้อมูลที่นั่ง (Seat Information) อยู่ในมือถือทั้งหมด ดู{" "}
            <Link href="/th/guides/esim/best-esim-japan">คู่มือ eSIM ญี่ปุ่น</Link> ก่อนเดินทาง
          </>
        }
      />

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>ชาวต่างชาติ</span>
        <h2 className={styles.sectionTitle}>ชาวต่างชาติใช้ smartEX ได้ไหม?</h2>
        <p className={styles.bodyText}>
          <strong>ได้ smartEX ทำมาให้จองจากประเทศของคุณก่อนเดินทางถึงญี่ปุ่น</strong> ไม่มีเงื่อนไขเรื่องถิ่นที่อยู่หรือพาสปอร์ต
          ขอแค่อายุ 18 ปีขึ้นไป มีบัตรเครดิตและอีเมล เว็บไซต์และแอปใช้เป็นภาษาอังกฤษได้ และจองให้ผู้ร่วมเดินทางที่ไม่ใช่สมาชิกได้
          (สูงสุด 6 คนต่อการจอง) แต่ smartEX ไม่ขายสายอื่นนอกจากชินคันเซ็นสายโทไกโด ซันโย และคิวชู และใช้ร่วมกับ Japan Rail Pass ไม่ได้
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>JR Pass</span>
        <h2 className={styles.sectionTitle}>ใช้ smartEX กับ JR Pass ได้ไหม?</h2>
        <p className={styles.bodyText}>
          <strong>ไม่ได้ smartEX ใช้ร่วมกับ Japan Rail Pass ไม่ได้ และที่นั่งที่จองบน smartEX ใช้เป็นที่นั่งจองของพาสหลังเดินทางถึงญี่ปุ่นไม่ได้</strong>{" "}
          ถ้ามี JR Pass ให้จองที่นั่งชินคันเซ็นบนเว็บไซต์ JAPAN RAIL PASS Reservation ของกลุ่ม JR หรือที่ช่องขายตั๋ว JR
          หรือเครื่องจองที่นั่ง ส่วน JR-EAST Train Reservation ของ JR East ก็ไม่รับจองที่นั่งด้วย JR Pass เช่นกัน
          ถ้าไม่แน่ใจว่าพาสคุ้มกับเส้นทางของคุณไหม ดู<Link href="/th/guides/transport/jr-pass-guide" style={linkStyle}>คู่มือ JR Pass</Link>
        </p>
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED_C01} แหล่งข้อมูล: {ext(SX_JRPASS_FAQ, "FAQ smartEX: ใช้ Japan Rail Pass กับบริการนี้ได้ไหม")},{" "}
          {ext(JRP_RESERVATION, "JAPAN RAIL PASS Reservation")},{" "}
          {ext("https://www.jreast.co.jp/en/multi/faq/", "FAQ ของ JR East")}
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>บัตร</span>
        <h2 className={styles.sectionTitle}>smartEX ใช้บัตรเครดิตใบไหนได้บ้าง?</h2>
        <p className={styles.bodyText}>
          <strong>Visa, Mastercard, JCB, American Express, Diners Club และ Discover ที่ออกในประเทศใดก็ได้ ถ้าบัตรผ่าน 3-D Secure</strong>{" "}
          ตอนสมัครจะมีรายการกันวงเงิน ¥1 แต่ไม่ได้ตัดเงินจริง ปัญหาที่พบบ่อยมาจากฝั่งธนาคารผู้ออกบัตร เช่น ยังไม่ได้ตั้งค่า 3-D Secure
          บล็อกการจ่ายเงินออนไลน์ต่างประเทศ หรือธนาคารปฏิเสธบัตรเดบิตหรือบัตรเติมเงินเพราะ smartEX อาจตัดเงินสองครั้งระหว่างการเปลี่ยนการจอง
          ถ้าบัตรถูกปฏิเสธ ให้ขอธนาคารอนุญาตการชำระเงินหรือลองใช้บัตรใบอื่น การเปลี่ยนแต่ละครั้งจะตัดค่าตั๋วใหม่ก่อนแล้วจึงคืนค่าตั๋วเดิม
          บัตรที่มีค่าธรรมเนียมธุรกรรมต่างประเทศจึงอาจเสียค่าธรรมเนียมมากกว่าหนึ่งครั้ง
        </p>
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(SX_CARDS_FAQ, "FAQ smartEX: ลงทะเบียนบัตรเครดิตไม่ได้")},{" "}
          {ext(`${SX}/faq/category/detail/?id=456`, "บัตรเดบิตและบัตรเติมเงิน")}
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>การขึ้นรถไฟ</span>
        <h2 className={styles.sectionTitle}>ขึ้นรถไฟด้วย smartEX อย่างไร (บัตร IC หรือสแกน QR Code)?</h2>
        <p className={styles.bodyText}>
          <strong>สแกน QR Code ของตั๋ว หรือแตะบัตร IC ที่ผูกไว้ ที่ประตูตรวจตั๋วชินคันเซ็นที่มีเครื่องหมาย QR แล้วเก็บใบ Seat Information
          ที่ประตูพิมพ์ออกมา</strong> บน iPhone เพิ่มตั๋ว QR ลง Apple Wallet ได้ (ยกเว้นถ้าติดตั้ง Mobile Suica ไว้) ส่วนมือถืออื่น smartEX
          แจ้งว่าประตูอาจอ่านหน้าจอไม่ได้ ให้พิมพ์ออกมา ถ้ามี Suica, PASMO หรือ ICOCA อยู่แล้ว บัตร IC ง่ายที่สุด: ลงทะเบียนครั้งเดียว
          และระบุบัตรแยกให้ผู้ร่วมเดินทางแต่ละคนในการจอง (การจองตั๋วเด็กต้องใช้บัตร IC สำหรับเด็ก) Welcome Suica และ PASMO PASSPORT
          ใช้ได้แต่หมดอายุ 28 วันหลังซื้อ และบัตรที่ซื้อจากต่างประเทศต้องใช้ผ่านประตูในพื้นที่ Suica หรือ PASMO ก่อน
          การรับตั๋วกระดาษที่เครื่องสิ้นสุดวันที่ 31 มี.ค. 2027 รายละเอียดเรื่องบัตรดูได้ใน
          <Link href="/th/guides/transport/ic-cards-japan" style={linkStyle}>คู่มือบัตร IC ญี่ปุ่น</Link>
        </p>
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(SX_QR_FAQ, "FAQ smartEX: ใช้ QR โดยไม่พิมพ์")},{" "}
          {ext(SX_VISITOR_IC_FAQ, "บัตร IC สำหรับนักท่องเที่ยวต่างชาติ")}, {ext(SX_PICKUP_END, "การสิ้นสุดบริการรับตั๋ว")}
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>สายรถไฟ</span>
        <h2 className={styles.sectionTitle}>จองชินคันเซ็นสายโทโฮคุหรือโฮคุริกุบน smartEX ได้ไหม?</h2>
        <p className={styles.bodyText}>
          <strong>ไม่ได้ smartEX ขายเฉพาะชินคันเซ็นสายโทไกโด ซันโย และคิวชู ระหว่างโตเกียวกับคาโกชิม่า-ชูโอ</strong> ชินคันเซ็นสายโทโฮคุ
          ฮอกไกโด โจเอ็ตสึ ยามากาตะ อาคิตะ และโฮคุริกุ (โตเกียวไปเซ็นได นีงาตะ คานาซาวะ ฯลฯ) ต้องจองบนเว็บไซต์ของ JR East เอง
          ที่สถานี หรือผ่านตัวแทนจองที่จองสายของ JR East ได้ รถไฟธรรมดาไปและกลับจากสถานีชินคันเซ็นก็ต้องจ่ายแยกเช่นกัน เช่น ใช้บัตร IC
          ถ้าไปโตเกียว–คานาซาวะ ดู
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>โตเกียว ไป คานาซาวะ (ภาษาอังกฤษ)</Link>
        </p>
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(SX_LINES_FAQ, "FAQ smartEX: ช่วงเส้นทางที่ใช้ได้")}
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>ตัวแทนจอง</span>
        <h2 className={styles.sectionTitle}>smartEX หรือ Japan Bullet Train: แบบไหนง่ายกว่า?</h2>
        <p className={styles.bodyText}>
          <strong>Japan Bullet Train ง่ายกว่า ส่วน smartEX ถูกกว่า</strong> บน smartEX คุณต้องสมัครสมาชิก ผ่าน 3-D Secure ของบัตร
          และเลือกที่นั่งเอง โดยจ่ายแค่ค่าตั๋ว JR ส่วน Japan Bullet Train ไม่ต้องมีบัญชีสมาชิกรถไฟ จองรถไฟของ JR East ได้ด้วย
          รับคำขอล่วงหน้าได้ถึง 5 เดือนและจองให้ตอน 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนเดินทาง แล้วส่ง QR Code ทางอีเมล โดยคิด {JBT_FEE}{" "}
          ต่อคนต่อเที่ยวเดียว สองคนเดินทางไป-กลับต้องจ่ายค่าธรรมเนียมนี้ 4 ครั้ง การเปรียบเทียบที่รวมเว็บไซต์ของ JR East และ JR West ด้วยอยู่ใน
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" hrefLang="en" style={linkStyle}>วิธีจองตั๋วชินคันเซ็นออนไลน์ (ภาษาอังกฤษ)</Link>
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>ช่วงเวลาจอง</span>
        <h2 className={styles.sectionTitle}>จองบน smartEX ล่วงหน้าได้นานแค่ไหน?</h2>
        <p className={styles.bodyText}>
          <strong>ที่นั่งเปิดขาย 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนวันเดินทาง และจองได้จนถึง 4 นาทีก่อนรถออก</strong> smartEX
          ยังรับคำขอจองล่วงหน้าตั้งแต่ 5:30 น. 1 ปีก่อน และยืนยันขบวนและที่นั่งหลัง 8:00 น. ของวันที่ครบ 1 เดือนก่อนเดินทาง
          แล้วแจ้งผลทางอีเมล คำขอนี้ไม่ได้รับประกันว่าจะได้ที่นั่ง ผังที่นั่งเปิดให้ดู 5:30–23:30 น. เวลาญี่ปุ่น ถ้าเดินทางช่วงปีใหม่
          โกลเดนวีก และช่วงซากุระ หรือต้องการที่นั่งที่มีพื้นที่วางสัมภาระขนาดใหญ่ ให้จองในวันแรกที่เปิดขาย ดู
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage" hrefLang="en" style={linkStyle}>การจองที่นั่งพร้อมพื้นที่สัมภาระขนาดใหญ่บนชินคันเซ็น (ภาษาอังกฤษ)</Link>
        </p>
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} แหล่งข้อมูล: {ext(SX_WHEN_FAQ, "FAQ smartEX: เปิดจองเมื่อไร")},{" "}
          {ext(SX_SERVICE, "บริการ smartEX")}
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-bottom"
        href={jbtUrls.home}
        label="ค้นหารถไฟบน Japan Bullet Train →"
        heading="บัตรถูกปฏิเสธ หรือต้องใช้สายของ JR East?"
      >
        Japan Bullet Train จองรถไฟสายโทไกโด ซันโย คิวชู โทโฮคุ และโฮคุริกุได้ในคำสั่งจองภาษาอังกฤษครั้งเดียว
        และคืนเงินเต็มจำนวนถ้าจองที่นั่งไม่ได้
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
