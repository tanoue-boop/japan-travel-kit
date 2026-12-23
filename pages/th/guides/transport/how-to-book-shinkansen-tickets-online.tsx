import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import fares from "../../../../data/jr-fares.json";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_OPTION_WINDOW,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../../lib/inbound-partners";
import { shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import KlookLink from "../../../../components/KlookLink";
import { InboundCta, InboundLink, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";

// Mirrors /guides/transport/how-to-book-shinkansen-tickets-online (task jtk-20261224-TR03): same sections,
// tables, FAQ (5) and Japan Bullet Train buttons in the same order; every fare, time, date and source is the
// English page's (smartEX price lists as of 1 Apr 2025, JR rules read 17 Dec 2026, Japan Bullet Train terms
// read 11 Dec 2026). Title terms: จองตั๋วชินคันเซ็น, วิธีจอง, ออนไลน์. Reserved / non-reserved are written
// แบบระบุที่นั่ง / แบบไม่ระบุที่นั่ง as on the other th shinkansen pages. The English page has no Klook button
// (Klook is a table row only), so none is added here.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/how-to-book-shinkansen-tickets-online";
const CHECKED = dateLabel(INBOUND_CHECKED, LOCALE);
const LAST_CHECKED = dateLabel("2026-12-17", LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const SMARTEX_PDF_NR = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const SMARTEX_BAGGAGE = "https://smart-ex.jp/en/entraining/oversized-baggage/";
const JRC_BAGGAGE = "https://global.jr-central.co.jp/en/info/oversized-baggage/";
const JRC_GOLDEN = "https://global.jr-central.co.jp/en/goldenroute/shinkansen/";
const JRW_OVERVIEW = "https://www.westjr.co.jp/global/en/ticket/overview/";
const JRW_RECEIVE = "https://www.westjr.co.jp/global/en/howto/train-reservation/receive/";
const JRK_SERVICE = "https://www.jrkyushu.co.jp/english/train_reservation/service/";
const JRE_GUIDE = "https://www.jreast.co.jp/en/multi/ticket/guide.html";
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const seg = (id: string) => {
  const s = fares.segments.find((x) => x.id === id);
  if (!s) throw new Error(`jr-fares.json: missing segment ${id}`);
  return s;
};
const hm = (m: number) => `${Math.floor(m / 60)} ชม. ${String(m % 60).padStart(2, "0")} นาที`;
/** Thai names for the three jr-fares.json rows the English table prints (same trains). */
const NAMES: Record<string, { route: string; train: string }> = {
  "tokyo-kyoto": { route: "โตเกียว → เกียวโต", train: "ชินคันเซ็นสายโทไกโด (โนโซมิ)" },
  "tokyo-shin-osaka": { route: "โตเกียว → ชินโอซาก้า", train: "ชินคันเซ็นสายโทไกโด (ฮิคาริ)" },
  "tokyo-hiroshima": { route: "โตเกียว → ฮิโรชิม่า", train: "ฮิคาริ + ซากุระ (เปลี่ยนขบวนที่ชินโอซาก้า)" },
};
const TOKYO_KYOTO = seg("tokyo-kyoto");
const FARE_ROWS = [TOKYO_KYOTO, seg("tokyo-shin-osaka"), seg("tokyo-hiroshima")];
const TK = yen(TOKYO_KYOTO.fareYen);

const TITLE = "วิธีจองตั๋วชินคันเซ็นออนไลน์ 2026: 6 ช่องทาง ราคา และกฎสัมภาระ";
const DESC = `วิธีจองตั๋วชินคันเซ็นออนไลน์: เปิดขาย 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนเดินทาง โตเกียว–เกียวโต แบบระบุที่นั่ง ${TK} เทียบ smartEX, JR East, JR West, JR Kyushu และ Japan Bullet Train`;

const faq: FaqItem[] = [
  {
    q: "จองตั๋วชินคันเซ็นออนไลน์ก่อนถึงญี่ปุ่นได้ไหม?",
    a: `ได้ smartEX (ชินคันเซ็นสายโทไกโด ซันโย และคิวชู), JR-EAST Train Reservation, JR-WEST ONLINE TRAIN RESERVATION และ JR-KYUSHU Train Reservation ใช้เป็นภาษาอังกฤษได้ทั้งหมด จ่ายด้วยบัตรเครดิตที่ออกในต่างประเทศได้ และเปิดขายที่นั่ง 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนวันเดินทาง ส่วน Japan Bullet Train ซึ่งเป็นตัวแทนอย่างเป็นทางการ รับคำขอล่วงหน้าได้ถึง 5 เดือน แล้วจองให้ในวันที่เปิดขาย ตรวจสอบเมื่อ ${LAST_CHECKED}`,
  },
  {
    q: "ตั๋วชินคันเซ็นราคาเท่าไร?",
    a: `โนโซมิจากโตเกียวไปเกียวโต ตู้โดยสารชั้นปกติแบบระบุที่นั่ง ราคาเที่ยวเดียว ${TK} สำหรับผู้ใหญ่ในช่วงปกติ และแบบไม่ระบุที่นั่ง ¥13,320 (ตารางราคา smartEX ณ วันที่ 1 เม.ย. 2025) โตเกียว–ชินโอซาก้าด้วยฮิคาริ ${yen(seg("tokyo-shin-osaka").fareYen)} และโตเกียว–ฮิโรชิม่า ${yen(seg("tokyo-hiroshima").fareYen)} เว็บไซต์ของ JR เองไม่เก็บค่าธรรมเนียมการจอง`,
  },
  {
    q: "Japan Bullet Train น่าเชื่อถือไหม?",
    a: `ดำเนินการโดย Inbound Platform Corp. ซึ่งระบุว่าเป็นตัวแทนจำหน่ายตั๋วชินคันเซ็นอย่างเป็นทางการที่ทำสัญญาโดยตรงกับ JR East, JR Central, JR West และ JR Kyushu และจองผ่านระบบของ JR เอง บริษัทนี้ไม่ใช่ JR จึงเก็บค่าธรรมเนียมออกตั๋ว ${JBT_FEE} ต่อคนต่อเที่ยวเดียว เพิ่มจากราคาของ JR ถ้าไม่มีที่นั่ง จะคืนเงินเต็มจำนวน`,
  },
  {
    q: "มีกระเป๋าเดินทางใบใหญ่ ต้องจองที่นั่งบนชินคันเซ็นไหม?",
    a: "ต้องจอง บนชินคันเซ็นสายโทไกโด ซันโย และคิวชู ถ้ากระเป๋ามีผลรวมสามด้าน 161–250 ซม. ให้จองที่นั่งที่มีพื้นที่วางสัมภาระขนาดใหญ่ (ไม่มีค่าใช้จ่ายเพิ่ม) ถ้าไม่จองต้องจ่ายค่าสัมภาระ ¥1,000 บนรถไฟ และกระเป๋าที่เกิน 250 ซม. นำขึ้นรถไฟไม่ได้ บน smartEX จองที่นั่งแบบนี้ได้ตั้งแต่วันเปิดขาย 1 เดือนก่อนเดินทางเท่านั้น",
  },
  {
    q: "ยกเลิกตั๋วชินคันเซ็นที่จองผ่าน Japan Bullet Train ได้ไหม?",
    a: "ยกเลิกฟรีก่อนได้รับ QR Code หลังจากนั้น การจองสายโทไกโด ซันโย และคิวชูยกเลิกได้ถึง 1 ชั่วโมงก่อนรถออก และเส้นทางที่ใช้ตั๋วกระดาษยกเลิกได้ถึง 2 วันก่อนเดินทาง โดยเสียค่าธรรมเนียม 20% ของราคาตั๋วรวมค่าธรรมเนียมออกตั๋ว ค่าตัวเลือกที่นั่งและค่าธรรมเนียมการชำระเงินต่างประเทศไม่คืน",
  },
];

const related: RelatedItem[] = [
  { href: "/th/guides/transport/smartex-guide", title: "SmartEX วิธีจองตั๋วชินคันเซ็น 2026: สมัครสมาชิกและจ่ายด้วยบัตรเครดิตต่างประเทศ" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "กฎสัมภาระชินคันเซ็น 2026: 160–250 ซม. ต้องจองที่นั่ง (ภาษาอังกฤษ)" },
  { href: "/th/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "ชินคันเซ็น โตเกียว เกียวโต จองตั๋ว 2026: ราคา" },
  { href: "/guides/transport/shinkansen-guide", title: "คู่มือชินคันเซ็น 2026: ตั๋ว พาส และเคล็ดลับสำหรับครั้งแรก (ภาษาอังกฤษ)" },
  { href: "/th/guides/transport/tokyo-to-kyoto", title: "ชินคันเซ็น โตเกียว เกียวโต 2026: ราคา" },
  { href: "/th/guides/transport/tokyo-to-osaka-shinkansen", title: "ชินคันเซ็น โตเกียว โอซาก้า 2026: ราคา" },
  { href: "/th/guides/transport/jr-pass-guide", title: "JR Pass วิธีซื้อ คุ้มไหม 2026: ราคาใหม่ 1 ต.ค. (7 วัน ¥53,000)" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThHowToBookShinkansenOnlinePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="วิธีจองตั๋วชินคันเซ็นออนไลน์"
      h1={<>วิธีจองตั๋วชินคันเซ็นออนไลน์ 2026: <br />6 ช่องทาง ราคา และกฎสัมภาระ</>}
      subtitle="จองตั๋วชินคันเซ็นออนไลน์ได้ 6 ช่องทาง ราคาตั๋ว แบบระบุที่นั่งหรือไม่ระบุที่นั่ง และกฎกระเป๋าเดินทางใบใหญ่ เพื่อจองให้เสร็จก่อนออกเดินทาง"
      badges={[`ตรวจสอบเมื่อ ${LAST_CHECKED}`, "ราคา JR ตาม smartEX", "กฎตามเว็บไซต์ของ JR"]}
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
              <p className={styles.verdictStatLabel}>เปิดขายที่นั่ง</p>
              <p className={styles.verdictStatValue}>1 เดือนก่อน 10:00 น. เวลาญี่ปุ่น</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>โตเกียว → เกียวโต</p>
              <p className={styles.verdictStatValue}>แบบระบุที่นั่ง {TK}</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>ง่ายที่สุดเป็นภาษาอังกฤษ</p>
              <p className={styles.verdictStatValue}>ตัวแทน +{JBT_FEE}</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>ตั๋วชินคันเซ็น</strong>เปิดขายออนไลน์ 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนวันเดินทาง และโนโซมิแบบระบุที่นั่งจากโตเกียวไป
            เกียวโตราคาเที่ยวเดียว {TK} (ผู้ใหญ่ ช่วงปกติ) บน smartEX ของ JR เอง ก่อนถึงญี่ปุ่น คุณซื้อตั๋วเป็นภาษาอังกฤษได้บนเว็บไซต์
            JR 4 แห่งโดยไม่มีค่าธรรมเนียมการจอง ได้แก่ smartEX, JR-EAST Train Reservation, JR-WEST ONLINE TRAIN RESERVATION และ
            JR-KYUSHU Train Reservation หรือซื้อผ่าน <strong>Japan Bullet Train</strong> ตัวแทนอย่างเป็นทางการที่รับคำขอล่วงหน้าได้ถึง
            5 เดือน และเก็บเพิ่ม {JBT_FEE} ต่อคนต่อเที่ยวเดียว ตรวจสอบเมื่อ {LAST_CHECKED}
          </p>
        </div>
      </div>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>เปรียบเทียบ</span>
        <h2 className={styles.sectionTitle}>จองตั๋วชินคันเซ็นออนไลน์ได้ที่ไหนบ้าง?</h2>
        <p className={styles.bodyText}>
          <strong>ถ้าต้องการราคาของ JR โดยไม่มีค่าธรรมเนียม ให้ซื้อบนเว็บไซต์ของบริษัท JR แต่ละแห่ง ถ้าต้องการสั่งซื้อครั้งเดียวเป็น
          ภาษาอังกฤษ ให้ซื้อผ่านตัวแทน</strong> เว็บไซต์ JR แต่ละแห่งขายเฉพาะสายของตัวเอง แผนการเดินทางโตเกียว → เกียวโต → คานาซาวะ
          จึงอาจต้องใช้สองเว็บไซต์ ส่วนตัวแทนจองผ่านระบบเดียวกันของ JR และเก็บค่าธรรมเนียมสำหรับบริการนี้
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["ช่องทาง", "สายที่ขาย", "ภาษาอังกฤษ", "จองก่อนถึงญี่ปุ่น?", "ค่าธรรมเนียมเพิ่มจากราคาตั๋ว", "วิธีรับตั๋ว"]}
          verdict={[
            "โทไกโด ซันโย คิวชู: smartEX ถ้าต้องการสั่งครั้งเดียวเป็นภาษาอังกฤษ: Japan Bullet Train",
            "เว็บไซต์ JR แต่ละแห่งขายเฉพาะพื้นที่ของตัวเอง",
            "ทั้ง 6 ช่องทาง",
            "ได้ทั้ง 6 ช่องทาง",
            "เว็บไซต์ JR ¥0",
            "โทไกโด ซันโย คิวชู สแกน QR ที่ประตูตรวจตั๋ว สายอื่นใช้ตั๋วกระดาษ",
          ]}
          rows={[
            ["smartEX (JR Central / West / Kyushu)", "ชินคันเซ็นสายโทไกโด ซันโย คิวชู", "มี (แอปในบางประเทศ เว็บไซต์ใช้ได้ทุกประเทศ)", "ได้ สมัครสมาชิกฟรี ใช้บัตรที่ออกในต่างประเทศ ส่งคำขอล่วงหน้าได้ตั้งแต่ 1 ปีก่อน", "ไม่มี", "สแกน QR Code ที่ประตูตรวจตั๋ว การรับตั๋วกระดาษสิ้นสุด 31 มี.ค. 2027"],
            ["JR-EAST Train Reservation", "ชินคันเซ็นและรถด่วนพิเศษของ JR East", "มี", "ได้ จองได้ทั้งในญี่ปุ่นและจากต่างประเทศ", "ไม่มี", "รับตั๋วที่เครื่องออกตั๋วแบบระบุที่นั่งที่มีเครื่องอ่านพาสปอร์ต หรือ Travel Service Center"],
            ["JR-WEST ONLINE TRAIN RESERVATION", "รถไฟ JR West รวมชินคันเซ็นสายซันโยและโฮคุริกุ", "มี", "ได้ จ่ายด้วยบัตรเครดิต", "ไม่มี", "รับตั๋วที่สถานี JR West, Shikoku, Kyushu และสถานีที่กำหนดของ JR Central / East ต้องนำบัตรที่ใช้จ่ายเงินไปด้วย"],
            ["JR-KYUSHU Train Reservation", "ชินคันเซ็นสายคิวชู นิชิคิวชู ซันโย โทไกโด และรถด่วนพิเศษของ JR Kyushu / West", "มี", "ได้ จองได้ 05:30–23:00 น. เวลาญี่ปุ่น เฉพาะราคาปกติ", "ไม่มี", "รับตั๋วที่สถานี JR Kyushu (หรือ JR West) ด้วยบัตรและหมายเลขการจอง"],
            ["Japan Bullet Train (ตัวแทน)", "ชินคันเซ็นและรถด่วนพิเศษของ JR East, Central, West, Kyushu", "8 ภาษา", "ได้ ส่งคำขอล่วงหน้าได้ถึง 5 เดือน", `${JBT_FEE} ต่อคนต่อเที่ยวเดียว`, "สแกน QR ที่ประตูตรวจตั๋ว (โทไกโด ซันโย คิวชู) หรือแลกเป็นตั๋วกระดาษ"],
            [<KlookLink key="klook" href={KLOOK_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>{"Klook (ตัวแทน)"}</KlookLink>, "ตั๋วชินคันเซ็นในหน้ารถไฟญี่ปุ่นของ Klook", "มี", "ได้", "ค่าบริการแสดงตอนชำระเงิน", "ตามที่ระบุในหน้ารายละเอียดตั๋ว"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {LAST_CHECKED} แหล่งข้อมูล: {ext(JRC_GOLDEN, "JR Central คู่มือชินคันเซ็นสายโทไกโด")} (smartEX),{" "}
          {ext(JRE_GUIDE, "JR East คู่มือการซื้อตั๋ว")}, {ext(JRW_OVERVIEW, "JR-WEST ONLINE TRAIN RESERVATION")}{" "}
          และ {ext(JRW_RECEIVE, "วิธีรับตั๋ว")}, {ext(JRK_SERVICE, "JR-KYUSHU Train Reservation")},{" "}
          {ext(jbtSources.terms, "ข้อกำหนดของ Japan Bullet Train ข้อ 2")} และ {ext(jbtSources.faq, "FAQ")}
        </p>

        <InboundCta
          placement="a48-jbt-online-top"
          href={jbtUrls.home}
          label="ค้นหาตั๋วชินคันเซ็นบน Japan Bullet Train →"
          heading="จองเป็นภาษาอังกฤษ รับ QR Code"
          more={[
            { href: jbtUrls.tokyoKyoto, label: "โตเกียว → เกียวโต" },
            { href: jbtUrls.tokyoOsaka, label: "โตเกียว → โอซาก้า" },
            { href: jbtUrls.booking, label: "ขั้นตอนการจอง" },
          ]}
        >
          สั่งซื้อครั้งเดียวรวมรถไฟต่อกันได้สูงสุด 4 ขบวนข้ามบริษัท JR โดยไม่ต้องมีบัญชีสมาชิกรถไฟ จ่ายด้วย Visa, Mastercard, AmEx,
          JCB, Diners, Apple Pay, Google Pay, Alipay หรือ WeChat Pay ถ้าจองที่นั่งไม่ได้จะคืนเงินเต็มจำนวน ฝ่ายบริการลูกค้าตอบ
          8:00–23:00 น. เวลาญี่ปุ่น
        </InboundCta>

        <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
          ถ้าจะจองสายโทไกโดเอง วิธีสมัครสมาชิก การตรวจสอบบัตร และการขึ้นรถไฟด้วย QR อยู่ในคู่มือ{" "}
          <Link href="/th/guides/transport/smartex-guide" style={linkStyle}>SmartEX วิธีจองตั๋วชินคันเซ็น</Link> ถ้าเดินทางเฉพาะ
          โตเกียว → เกียวโต ขบวนรถไฟ ที่นั่ง และฝั่งที่เห็นภูเขาไฟฟูจิ ดูได้ที่{" "}
          <Link href="/th/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking" style={linkStyle}>ชินคันเซ็น โตเกียว เกียวโต จองตั๋ว</Link>
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>ราคา</span>
        <h2 className={styles.sectionTitle}>ตั๋วชินคันเซ็นราคาเท่าไร?</h2>
        <p className={styles.bodyText}>
          <strong>โนโซมิแบบระบุที่นั่งจากโตเกียวไปเกียวโต {TK}</strong> เที่ยวเดียว ผู้ใหญ่ ช่วงปกติ เป็นราคาของ JR ที่เท่ากันทุกเว็บไซต์
          ของ JR เด็กอายุ 6–11 ปีจ่ายประมาณครึ่งราคา ราคาตั๋วมีสองส่วน คือตั๋วค่าโดยสารพื้นฐาน กับตั๋วชินคันเซ็น (ค่าธรรมเนียมรถด่วนพิเศษ)
          แบบระบุที่นั่งหรือไม่ระบุที่นั่ง ตั๋วกระดาษจึงพิมพ์ออกมาสองใบ ({ext(JRE_GUIDE, "JR East คู่มือตั๋ว")})
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["เส้นทาง (เที่ยวเดียว)", "ขบวน", "ตู้โดยสารชั้นปกติ แบบระบุที่นั่ง", "เวลาเดินทาง"]}
          verdict={[NAMES["tokyo-kyoto"].route, NAMES["tokyo-kyoto"].train, TK, hm(TOKYO_KYOTO.minutes)]}
          rows={FARE_ROWS.map((s) => [NAMES[s.id].route, NAMES[s.id].train, yen(s.fareYen), hm(s.minutes)])}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {LAST_CHECKED} ราคาผู้ใหญ่ช่วงปกติ แหล่งข้อมูล: {ext(SMARTEX_PDF, "ตารางราคาแบบระบุที่นั่งของ smartEX")}{" "}
          (ณ วันที่ 1 เม.ย. 2025) รถไฟช่วงเทศกาลแพงขึ้นเล็กน้อย และช่วงคนน้อยถูกลงเล็กน้อย
        </p>
        <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
          ราคาเดียวกัน ให้ตัวแทนจองให้เป็นภาษาอังกฤษ:{" "}
          <InboundLink href={jbtUrls.tokyoKyoto}>โตเกียว → เกียวโต บน Japan Bullet Train (ราคาตั๋ว + ค่าธรรมเนียม {JBT_FEE}) →</InboundLink>
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>ที่นั่ง</span>
        <h2 className={styles.sectionTitle}>เลือกแบบระบุที่นั่งหรือไม่ระบุที่นั่ง?</h2>
        <p className={styles.bodyText}>
          <strong>ถ้าเดินทางช่วงคนเยอะหรือมีกระเป๋าใบใหญ่ ให้จองแบบระบุที่นั่ง แบบไม่ระบุที่นั่งโตเกียว → เกียวโตถูกกว่า ¥650 แต่อาจต้อง
          ยืน</strong> แบบไม่ระบุที่นั่งใครมาก่อนได้นั่งก่อน และมีเพียงไม่กี่ตู้
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["", "แบบระบุที่นั่ง", "แบบไม่ระบุที่นั่ง"]}
          verdict={["ราคาโตเกียว → เกียวโต", `${TK} (โนโซมิ), ¥13,650 (ฮิคาริ)`, "¥13,320"]}
          rows={[
            ["ตู้ไหน", "ที่นั่งที่จองไว้", "โนโซมิ ตู้ที่ 1–2, ฮิคาริ ตู้ที่ 1–5, โคดามะ ตู้ที่ 1–6 และ 13–16"],
            ["จองออนไลน์ล่วงหน้าได้ไหม?", "ได้ ตั้งแต่ 1 เดือนก่อน", "ซื้อได้เฉพาะตั๋ว ไม่มีการระบุที่นั่ง"],
            ["ที่นั่งที่มีพื้นที่วางสัมภาระขนาดใหญ่", "มี ถ้าจองไว้", "ไม่มี"],
            ["ถ้าตกรถไฟ", "นั่งตู้แบบไม่ระบุที่นั่งของขบวนหลังจากนั้นในวันเดียวกัน", "ขึ้นขบวนไหนก็ได้หลังจากนั้นในวันเดียวกัน"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {LAST_CHECKED} แหล่งข้อมูล: {ext(SMARTEX_PDF, "ตารางราคาแบบระบุที่นั่ง")} และ{" "}
          {ext(SMARTEX_PDF_NR, "แบบไม่ระบุที่นั่งของ smartEX")} (ณ วันที่ 1 เม.ย. 2025),{" "}
          {ext(JRC_GOLDEN, "JR Central คู่มือชินคันเซ็นสายโทไกโด")} (หมายเลขตู้ การตกรถไฟ)
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>สัมภาระ</span>
        <h2 className={styles.sectionTitle}>กระเป๋าใบใหญ่ต้องจองพื้นที่วางไหม?</h2>
        <p className={styles.bodyText}>
          <strong>ต้องจอง บนชินคันเซ็นสายโทไกโด ซันโย และคิวชู สำหรับกระเป๋าที่ผลรวมสามด้านเกิน 160 ซม.</strong> ให้จองที่นั่งที่มีพื้นที่
          วางสัมภาระขนาดใหญ่ ซึ่งไม่มีค่าใช้จ่ายเพิ่ม หรือจ่าย ¥1,000 บนรถไฟ
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["ขนาดกระเป๋า (ยาว + กว้าง + สูง)", "ต้องทำอะไร", "ค่าใช้จ่าย"]}
          verdict={["161–250 ซม.", "จองที่นั่งที่มีพื้นที่วางสัมภาระขนาดใหญ่", "ไม่มีค่าใช้จ่ายเพิ่ม (¥1,000 ถ้าไม่ได้จอง)"]}
          rows={[
            ["ไม่เกิน 160 ซม.", "ชั้นวางเหนือศีรษะ ที่วางเท้า หรือพื้นที่วางสัมภาระบริเวณทางเชื่อมตู้", "ฟรี ไม่ต้องจอง"],
            ["161–250 ซม.", "ที่นั่งที่มีพื้นที่วางสัมภาระขนาดใหญ่ (แถวสุดท้ายของบางตู้)", "เท่ากับที่นั่งแบบระบุที่นั่ง"],
            ["เกิน 250 ซม.", "นำขึ้นรถไฟไม่ได้", "—"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {LAST_CHECKED} แหล่งข้อมูล: {ext(JRC_BAGGAGE, "JR Central สัมภาระขนาดใหญ่")},{" "}
          {ext(SMARTEX_BAGGAGE, "smartEX การนำสัมภาระขึ้นรถไฟ")}
        </p>
        <p className={styles.bodyText}>
          ที่นั่งแบบนี้มีจำนวนน้อย และบน smartEX ส่งคำขอล่วงหน้าก่อนวันเปิดขายไม่ได้ จึงควรจองตอน 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อน
          เดินทาง Japan Bullet Train ขายตัวเลือกพื้นที่วางสัมภาระขนาดใหญ่ {JBT_OPTION_BAGGAGE} ต่อคน (คืนเงินถ้าจองไม่ได้) ผังที่นั่งและ
          รายละเอียดแต่ละตู้อยู่ในคู่มือ{" "}
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage" hrefLang="en" style={linkStyle}>จองที่นั่งสำหรับสัมภาระขนาดใหญ่บนชินคันเซ็น (ภาษาอังกฤษ)</Link>
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>JR โดยตรง</span>
        <h2 className={styles.sectionTitle}>เว็บไซต์ JR ถูกกว่าตัวแทนไหม?</h2>
        <p className={styles.bodyText}>
          <strong>ถูกกว่า เว็บไซต์ของ JR เก็บเฉพาะราคาของ JR ไม่มีค่าใช้จ่ายอื่น</strong> smartEX ระบุราคาโนโซมิแบบระบุที่นั่งจาก
          โตเกียวไปเกียวโต {TK} และฮิคาริ ¥13,650 หน้าโตเกียว–เกียวโตของ Japan Bullet Train แสดงราคาเริ่มต้น {JBT_TOKYO_KYOTO_FROM}{" "}
          (ตรวจสอบเมื่อ {CHECKED}) สูงกว่าราคาโนโซมิของ smartEX ประมาณ ¥2,580 ข้อกำหนดของบริษัทระบุค่าธรรมเนียมออกตั๋ว {JBT_FEE}{" "}
          ต่อคนต่อเที่ยวเดียว แตกต่างกันตามภาษาของเว็บไซต์ที่ใช้จอง ถ้าเดินทางสองคนไป-กลับ ต้องจ่ายค่าธรรมเนียมนี้สี่ครั้ง
        </p>
        <p className={styles.bodyText}>
          สิ่งที่ต้องทำเองเมื่อใช้เว็บไซต์ JR คือ สมัครบัญชีแยกในแต่ละเว็บไซต์ จองเองตอนเปิดขาย และตรวจดูว่าบริษัทไหนขายช่วงไหน
          ถ้าทำได้ ให้จองกับ JR โดยตรง ราคาและขบวนรถไฟของเส้นทางหลักอยู่ใน{" "}
          <Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={linkStyle}>คู่มือชินคันเซ็น (ภาษาอังกฤษ)</Link>
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>ตัวแทน</span>
        <h2 className={styles.sectionTitle}>ค่าธรรมเนียมของ Japan Bullet Train ได้บริการอะไรบ้าง?</h2>
        <p className={styles.bodyText}>
          <strong>เจ้าหน้าที่จองที่นั่งให้เป็นภาษาของคุณทันทีที่เปิดขาย</strong> คุณส่งคำขอได้ล่วงหน้าถึง 5 เดือน ตัวแทนเริ่มจัดการตอน
          10:00 น. เวลาญี่ปุ่นในวันที่ตรงกับ 1 เดือนก่อนเดินทาง และส่ง QR Code ทางอีเมลเมื่อได้ที่นั่ง (ภายใน 24 ชั่วโมงหลังเริ่มจัดการ
          ส่วนใหญ่เร็วกว่านั้น) ถ้ารถไฟเต็ม จะติดต่อเพื่อเปลี่ยนวันเวลา หรือคืนเงินเต็มจำนวน
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["รายการ", "Japan Bullet Train", "แหล่งข้อมูล"]}
          rows={[
            ["ค่าธรรมเนียมออกตั๋ว", `${JBT_FEE} ต่อคน ต่อเที่ยวเดียว (รวมภาษี)`, "ข้อกำหนดข้อ 2"],
            ["ตัวเลือกที่นั่ง", `ริมหน้าต่างหรือริมทางเดิน ${JBT_OPTION_WINDOW}, ฝั่งภูเขาไฟฟูจิ ${JBT_OPTION_FUJI}, พื้นที่วางสัมภาระขนาดใหญ่ ${JBT_OPTION_BAGGAGE} (ต่อคน คืนเงินถ้าจองไม่ได้)`, "ข้อกำหนดข้อ 2"],
            ["ค่าธรรมเนียมการชำระเงินต่างประเทศ", "เก็บเพิ่ม ไม่ได้เปิดเผยจำนวนเงิน", "ข้อกำหนดข้อ 2"],
            ["ช่วงเวลาจอง", "ส่งคำขอล่วงหน้าได้ถึง 5 เดือน เริ่มจัดการ 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อน", "FAQ"],
            ["รถไฟวันเดียวกัน", "สั่งได้ 00:00–21:00 น. เวลาญี่ปุ่น ขึ้นอยู่กับที่นั่งว่าง", "FAQ"],
            ["การสั่งซื้อหนึ่งครั้ง", "รถไฟต่อกันได้สูงสุด 4 ขบวน ไม่ต้องมีบัญชีสมาชิกรถไฟ 8 ภาษา", "หน้าแรก"],
            ["การยกเลิก", "ฟรีก่อนได้รับ QR Code หลังจากนั้น 20% ของราคาตั๋วรวมค่าธรรมเนียม ค่าตัวเลือกไม่คืน", "FAQ, ข้อกำหนด"],
            ["JR Pass", "ไม่ขาย ขายเฉพาะตั๋วแยกตามเส้นทาง", "FAQ"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          ตรวจสอบล่าสุด: {CHECKED} (ค่าธรรมเนียมตรวจซ้ำเมื่อ {LAST_CHECKED}) {ext(jbtSources.terms, "ข้อกำหนดและเงื่อนไข")},{" "}
          {ext(jbtSources.faq, "FAQ")}, {ext(jbtSources.cancellation, "นโยบายการยกเลิก")}
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <InboundLink href={jbtUrls.booking}>ดูขั้นตอนการจองของ Japan Bullet Train →</InboundLink>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>ช่วงเวลา</span>
        <h2 className={styles.sectionTitle}>ควรจองตั๋วชินคันเซ็นเมื่อไร?</h2>
        <p className={styles.bodyText}>
          <strong>ช่วงปีใหม่ โกลเดนวีก สัปดาห์ซากุระบาน และทริปที่มีกระเป๋าใบใหญ่ ให้จองในวันที่เปิดขาย 1 เดือนก่อนเดินทาง</strong>{" "}
          นอกช่วงเหล่านี้ ที่นั่งชินคันเซ็นสายโทไกโดมักยังมีเหลือก่อนเดินทางไม่กี่วัน และ Japan Bullet Train รับคำสั่งซื้อรถไฟวันเดียวกัน
          ตั้งแต่ 00:00 ถึง 21:00 น. เวลาญี่ปุ่น
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>ตั๋ว</span>
        <h2 className={styles.sectionTitle}>ขึ้นรถไฟด้วยตั๋วออนไลน์อย่างไร?</h2>
        <p className={styles.bodyText}>
          <strong>บนชินคันเซ็นสายโทไกโด ซันโย และคิวชู ให้สแกน QR Code ที่ประตูตรวจตั๋ว สายอื่นต้องรับตั๋วกระดาษ</strong> เส้นทางที่จอง
          ผ่าน JR-EAST Train Reservation, JR-WEST ONLINE TRAIN RESERVATION หรือ JR-KYUSHU Train Reservation (รวมคำสั่งซื้อผ่านตัวแทน
          ในสายเหล่านั้น) ต้องรับตั๋วกระดาษจากเครื่องออกตั๋วแบบระบุที่นั่งของ JR หรือช่องขายตั๋วก่อนขึ้นรถไฟ และไม่ใช่ทุกสถานีที่ออกตั๋ว
          ให้ได้ แต่ละเว็บไซต์ระบุสถานีที่รับตั๋วได้ไว้ ถ้าตกรถไฟแบบระบุที่นั่ง ยังนั่งแบบไม่ระบุที่นั่งในขบวนหลังจากนั้นในวันเดียวกันได้
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-online-bottom"
        href={jbtUrls.home}
        label="จองตั๋วชินคันเซ็นบน Japan Bullet Train →"
        heading="พร้อมจองแล้วใช่ไหม?"
      >
        ส่งคำขอได้ตั้งแต่ตอนนี้ ตัวแทนจะจองที่นั่งตั้งแต่ 10:00 น. เวลาญี่ปุ่น 1 เดือนก่อนวันเดินทาง และคืนเงินเต็มจำนวนถ้าจองที่นั่งไม่ได้
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
