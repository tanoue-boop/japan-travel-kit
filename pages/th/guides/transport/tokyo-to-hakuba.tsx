import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  hakubaAirportShuttleBus,
  hakubaExpressBusTokyo,
  hakubaHotelsUrl,
  hakubaSkiSnowboardRental,
  jrEastPass,
  jrPassWholeJapan,
  klookEsim,
  luggageDeliveryCards,
  naganoHakubaShuttleBus,
  shinkansenTokyoNagano,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/transport/tokyo-to-hakuba) as of 2026-12-22 (task jtk-20261222-TR01): same
// answer, three stats, comparison table with the verdict row first, winter timetables, five question sections,
// same-day booking block, Hakuba hotels, five FAQ, related cards and banner. Every figure is the English page's
// (re-read 9 Dec 2026); nothing is added. Title term: โตเกียว ไป ฮาคุบะ, with ชินคันเซ็น and รถบัส. Resort and
// stop names stay in Latin script as on the th Hakuba lift-ticket pages. Klook keeps aid=119070 (no spare ad id).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/tokyo-to-hakuba";
const CHECKED = dateLabel("2026-12-09", LOCALE);

const EKI_PRICE_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf";
const JRE_TIME_URL = "https://media.jreast.co.jp/articles/6416";
const JRE_LUGGAGE_URL = "https://www.jreast.co.jp/en/multi/luggage-area/";
const JRE_AZUSA_URL = "https://www.jreast.co.jp/press/2026/20261022_ho.pdf";
const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";
const ALPICO_BAGS_URL = "https://www.alpico.co.jp/traffic/caution/";
const HV_ACCESS_URL = "https://www.hakubavalley.com/en/access_en/";
const HAPPO_TRAIN_URL = "https://www.happo-one.jp/en/access/by-train/";
const SNOW_SHUTTLE_URL = "https://naganonow.com/book-nagano-snow-shuttle/";
const ALPICO_WINTER_FARE_URL =
  "https://www.alpico.co.jp/traffic/datas/files/2026/11/12/89b93bedcc9c552023565774d2c5f783fdf495ce.pdf";

const SHINKANSEN_URL = klookFor(shinkansenTokyoNagano.url, LOCALE);
const NAGANO_BUS_URL = klookFor(naganoHakubaShuttleBus.url, LOCALE);
const EXPRESS_BUS_URL = klookFor(hakubaExpressBusTokyo.url, LOCALE);
const AIRPORT_BUS_URL = klookFor(hakubaAirportShuttleBus.url, LOCALE);
const LUGGAGE_URL = klookFor(luggageDeliveryCards.hakuba.url, LOCALE);
const GORYU_URL = klookFor(hakubaGoryu47LiftRental.url, LOCALE);
const RENTAL_URL = klookFor(hakubaSkiSnowboardRental.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const EAST_PASS_URL = klookFor(jrEastPass.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const HOTELS_URL = klookFor(hakubaHotelsUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{label}</a>
);

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "รถบัสรับส่งสถานีนากาโนะ ⇔ ฮาคุบะ",
    ctaLabel: "จองรถบัสนากาโนะ–ฮาคุบะ →",
    url: NAGANO_BUS_URL,
    why: "ชินคันเซ็นไปถึงแค่นากาโนะ ช่วง 70 นาทีสุดท้ายไปฮาคุบะต้องนั่งรถบัสนี้ และรถบัสฤดูหนาวของ Alpico ต้องจองทุกเที่ยว",
  },
  {
    label: "โรงแรมในฮาคุบะ",
    ctaLabel: "ดูโรงแรมในฮาคุบะ →",
    url: HOTELS_URL,
    why: "รถบัสจอดที่ Hakuba Goryu สถานีฮาคุบะ และ Happo Bus Terminal จองที่พักก่อนจะได้รู้ว่าต้องลงจุดไหน",
  },
  {
    label: "รถบัสรับส่งฮาคุบะ (นาริตะ ฮาเนดะ และโตเกียว)",
    ctaLabel: "ดูรถบัสจากสนามบิน →",
    url: AIRPORT_BUS_URL,
    why: "ถ้าเดินทางไปฮาคุบะในวันที่ถึงญี่ปุ่น รถบัสจากนาริตะหรือฮาเนดะตรงไปสกีรีสอร์ตใช้แทนรถไฟกับรถบัสได้ และขนกระเป๋าสกีไปด้วยได้",
  },
  {
    label: "บริการส่งกระเป๋า (โรงแรมในโตเกียว ⇔ นาริตะ / ฮาเนดะ)",
    ctaLabel: "ดูบริการส่งกระเป๋าโรงแรม ⇔ สนามบิน →",
    url: LUGGAGE_URL,
    why: "ถ้าแวะโตเกียวก่อนหรือหลังฮาคุบะ ส่งกระเป๋าเดินทางใบใหญ่ระหว่างโรงแรมในโตเกียวกับสนามบินแยกไปได้ แล้วถือแค่กระเป๋าสกีขึ้นชินคันเซ็นและรถรับส่ง ขนาดที่รับจำกัดต่อใบ จึงควรเช็กกระเป๋าสกีกับรายละเอียดในหน้าจองก่อน",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู Klook eSIM →",
    url: ESIM_URL,
    why: "ที่นั่ง การจองรถบัส และเวลารถรับส่ง ต้องเช็กผ่านมือถือทั้งหมดระหว่างทางจากสถานีโตเกียวถึงลานสกี",
  },
];

export default function ThTokyoToHakubaPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="โตเกียว ไป ฮาคุบะ"
      title="โตเกียว ไป ฮาคุบะ 2026-27: ชินคันเซ็น รถบัส และรถบัสจากสนามบิน"
      description="โตเกียว ไป ฮาคุบะ: ชินคันเซ็น + รถบัส ¥11,750 ใน 2 ชม. 50 นาที รถบัสตรงจากชินจูกุ เริ่มต้น ¥6,400 และรถบัสจากสนามบิน"
      h1={<>โตเกียว ไป ฮาคุบะ 2026-27: <br />ชินคันเซ็น รถบัส และรถบัสจากสนามบิน</>}
      subtitle="วิธีเดินทางจากโตเกียวและสนามบินไปหุบเขาฮาคุบะในหน้าหนาวทุกแบบ พร้อมเวลาและค่าโดยสารจากผู้ให้บริการ จุดลงรถของแต่ละสกีรีสอร์ต และแต่ละเส้นทางขนกระเป๋าสกีได้หรือไม่"
      badges={["ค่าโดยสารจาก JR East และ Alpico", "ตารางเวลาฤดูหนาว", "กฎการขนกระเป๋าสกี"]}
      updated={updated}
      quickEsim
      answer={
        <p className={styles.bodyText}>
          วิธีเดินทาง<strong>โตเกียว ไป ฮาคุบะ</strong>ที่เร็วที่สุดคือนั่ง<strong>ชินคันเซ็นสายโฮคุริกุไปสถานีนากาโนะ</strong> แล้วต่อ<strong>รถบัสด่วน Alpico</strong> ใช้เวลาเร็วสุด 2 ชม. 50 นาที เที่ยวเดียว ¥11,750 (ชินคันเซ็นแบบระบุที่นั่ง ¥8,250 + รถบัส ¥3,500) และรถบัสต้องจองล่วงหน้าตั้งแต่ 12 ธันวาคม วิธีที่ถูกที่สุดคือ<strong>รถบัสตรงจาก Busta Shinjuku</strong> ไม่ต้องเปลี่ยนรถ 5 ชม. 13 นาที วันจันทร์–พฤหัสบดี ¥6,400 (ช่วงไฮซีซัน ¥7,800) ส่วนจากสนามบิน รถบัส <strong>Nagano Snow Shuttle</strong> วิ่งฮาเนดะ → ฮาคุบะ 5 ชม. 45 นาที ¥12,900 ไม่รวมภาษี และนาริตะ → ฮาคุบะ 6 ชม. 40 นาที ¥13,400 ไม่รวมภาษี (19 ธันวาคม – 7 มีนาคม) ตรวจสอบข้อมูลจากผู้ให้บริการเมื่อ {CHECKED}
        </p>
      }
      main={{ href: SHINKANSEN_URL, label: "ชินคันเซ็นโตเกียว → นากาโนะ →" }}
      stats={[
        { label: "เร็วที่สุด", value: "ชินคันเซ็น + รถบัส 2 ชม. 50 นาที ¥11,750" },
        { label: "ถูกที่สุด", value: "รถบัสชินจูกุ 5 ชม. 13 นาที เริ่มต้น ¥6,400" },
        { label: "จากสนามบิน", value: "รถบัสจากฮาเนดะ 5 ชม. 45 นาที ¥12,900 + ภาษี" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> นั่งชินคันเซ็นไปนากาโนะแล้วต่อรถบัส Alpico เว้นแต่จะเน้นประหยัด มี JR Pass หรือเดินทางในวันที่ถึงญี่ปุ่น รถบัสตรงจากชินจูกุถูกกว่า ¥3,950–¥5,350 แต่ช้ากว่าราว 2 ชม. 20 นาที รถไฟด่วนพิเศษ Azusa เป็นเส้นทาง JR ตลอดสาย ส่วนรถบัสจากสนามบินไม่ต้องเปลี่ยนรถหลังลงเครื่อง ชินคันเซ็นกับรถบัสต้องจองแยกกัน
        </>
      }
      underMainCta={
        <>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NAGANO_BUS_URL} {...kBtn} className={styles.pickCta}>
              รถบัสนากาโนะ → ฮาคุบะ →
            </KlookLink>
          </div>
          <WinterSkiSameDayCards page="hakuba" />
          <KlookTripPrep
            headingLevel={3}
            label="จองในวันเดียวกัน"
            heading="สิ่งที่ควรจองในวันเดียวกับที่จองที่นั่ง"
            intro="ชินคันเซ็นไปถึงแค่นากาโนะ ไม่ถึงฮาคุบะ รถบัส ที่พักที่รถบัสไปส่ง กระเป๋าเดินทางที่ไม่อยากลากไปด้วย และอินเทอร์เน็ตมือถือสำหรับเช็กทุกอย่าง ควรจัดการไปพร้อมกับตอนจองรถไฟ"
            items={tripPrep}
          />
        </>
      }
      sections={[
        {
          label: "เปรียบเทียบ",
          title: "วิธีเดินทางจากโตเกียวไปฮาคุบะมีแบบไหนบ้าง?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>นั่งชินคันเซ็นไปนากาโนะแล้วต่อรถบัส Alpico เว้นแต่งบประมาณ JR Pass หรือการเดินทางในวันที่ถึงญี่ปุ่นทำให้แบบอื่นเหมาะกว่า</strong>{" "}
              รถบัสตรงจากชินจูกุถูกกว่า ¥3,950–¥5,350 แต่ช้ากว่าราว 2 ชม. 20 นาที รถไฟด่วนพิเศษ Azusa เป็นเส้นทาง JR ตลอดสาย และรถบัสจากสนามบินเป็นแบบที่ไม่ต้องเปลี่ยนรถหลังลงเครื่อง ชินคันเซ็นกับรถบัสต้องจองแยกกัน
            </p>
          ),
          table: {
            head: ["วิธีเดินทาง", "เวลา", "ค่าโดยสาร (ผู้ใหญ่ เที่ยวเดียว)", "เปลี่ยนรถ", "สกี", "จุดลงรถในฮาคุบะ"],
            rows: [
              [
                "สรุป",
                "เร็วที่สุด → ชินคันเซ็น + รถบัส (2 ชม. 50 นาที)",
                "ถูกที่สุด → รถบัสกลางวันจากชินจูกุ (เริ่มต้น ¥6,400)",
                "ไม่ต้องเปลี่ยนรถ → รถบัสชินจูกุหรือรถบัสจากสนามบิน",
                "ทุกเส้นทางช่วงกลางวันขนสกีได้ฟรี",
                "ไป Iwatake ในหน้าหนาว → มีแค่รถบัสจากนากาโนะที่จอด",
              ],
              [
                "ชินคันเซ็นสายโฮคุริกุไปนากาโนะ + รถบัสด่วน Alpico",
                "เริ่มต้น 2 ชม. 50 นาที: ประมาณ 80 นาที (Kagayaki) + รถบัสตรง 70 นาที",
                "¥8,250 + ¥3,500 = ¥11,750 (แบบระบุที่นั่ง ช่วงปกติ รถบัสไป Tsugaike ¥3,800)",
                "1 ครั้ง (จุดขึ้นรถบัสทางออกฝั่งตะวันออก สถานีนากาโนะ) รถไฟกับรถบัสใช้ตั๋วแยกกัน",
                "ได้ ชินคันเซ็น: พื้นที่วางสัมภาระฟรี มาก่อนได้ก่อน รถบัส: ใส่ถุงคลุมแล้ววางในช่องเก็บสัมภาระ",
                "Hakuba Goryu, สถานีฮาคุบะ, Happo Bus Terminal, Hakuba Iwatake Mountain Resort, Tsugaike",
              ],
              [
                "รถบัสทางไกลตรงจาก Busta Shinjuku → ฮาคุบะ",
                "5 ชม. 13 นาที (7:35 → Happo 12:48) รถบัสกลางคืน 23:05 → 5:50",
                "จันทร์–พฤหัสบดี ¥6,400 ศุกร์และวันก่อนวันหยุด ¥6,800 เสาร์อาทิตย์และวันหยุด ¥7,200 ช่วงไฮซีซัน ¥7,800 ราคาจองเว็บเริ่มต้น ¥6,600 รถบัสกลางคืน +¥2,000",
                "ไม่ต้อง",
                "รถบัสกลางวัน: ได้ ใส่ถุงคลุมแล้ววางในช่องเก็บสัมภาระ รถบัสกลางคืน: ฝากสกีและสโนว์บอร์ดไม่ได้",
                "Hakuba Goryu, Hakuba-cho, Snow Peak Land Station, Happo Bus Terminal หน้าหนาวไม่จอด Iwatake และ Tsugaike",
              ],
              [
                "รถไฟด่วนพิเศษ Azusa + JR สาย Oito",
                "เริ่มต้น 3 ชม. 40 นาที Azusa ขบวนที่ 83 ชินจูกุ 10:02 → ฮาคุบะ 14:10 ใน 70 วันของหน้าหนาว",
                "เช็กราคาตามวันที่ใน Eki-net (JR East ไม่ได้ประกาศค่าโดยสารชินจูกุ–ฮาคุบะ) ใช้ JR Pass และ JR EAST PASS ได้",
                "Azusa ขบวนที่ 83 ไม่ต้องเปลี่ยนขบวน ขบวนอื่นเปลี่ยนขบวน 1 ครั้งไปสาย Oito",
                "ได้ ตามกฎสัมภาระของ JR East: พื้นที่ฟรี มาก่อนได้ก่อน",
                "สถานีฮาคุบะ ต่อรถบัสท้องถิ่นไป Happo-one อีก 5 นาที",
              ],
              [
                "รถบัสจากสนามบิน (Nagano Snow Shuttle) จากฮาเนดะ / นาริตะ",
                "ฮาเนดะ 10:15 → 16:00 (5 ชม. 45 นาที) นาริตะ 9:30 → 16:10 (6 ชม. 40 นาที)",
                "ฮาเนดะ ¥12,900 นาริตะ ¥13,400 ทั้งคู่ไม่รวมภาษี (หน้าเว็บผู้ให้บริการ)",
                "ไม่ต้อง",
                "ได้: อุปกรณ์สกีและสัมภาระ 1 ชิ้นต่อคน (ข้อมูลในหน้า Klook)",
                "จุดลงรถในหุบเขาฮาคุบะที่เลือกตอนจอง",
              ],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลเมื่อ {CHECKED} แหล่งข้อมูล: {src(EKI_PRICE_URL, "JR East ราคาตั๋ว Shinkansen eTicket (โฮคุริกุ)")} (โตเกียว–นากาโนะ แบบระบุที่นั่ง ¥8,250 ช่วงปกติ ซื้อตั้งแต่ 14 มีนาคม 2026),{" "}
                {src(JRE_TIME_URL, "JR East โตเกียวไปนากาโนะ")} (Kagayaki ประมาณ 80 นาที), {src(ALPICO_NAGANO_URL, "Alpico นากาโนะ–ฮาคุบะ")} และ{" "}
                {src(ALPICO_WINTER_FARE_URL, "ตารางค่าโดยสารฤดูหนาว")} (Goryu, สถานีฮาคุบะ, Happo และ Hakuba Iwatake Mountain Resort ¥3,500 Tsugaike ¥3,800),{" "}
                {src(ALPICO_SHINJUKU_URL, "Alpico ชินจูกุ–ฮาคุบะ")} (จุดจอดและค่าโดยสารฤดูหนาว), {src(JRE_AZUSA_URL, "JR East รถไฟเสริมฤดูหนาว")} (Azusa ขบวนที่ 83),{" "}
                {src(HV_ACCESS_URL, "Hakuba Valley การเดินทาง")} (2 ชม. 50 นาที และ 3 ชม. 40 นาที), {src(SNOW_SHUTTLE_URL, "Nagano Snow Shuttle ตารางเวลาและค่าโดยสาร")},{" "}
                {src(JRE_LUGGAGE_URL, "JR East สัมภาระขนาดใหญ่")}, {src(ALPICO_BAGS_URL, "Alpico สัมภาระและสกี")} บัตรลิฟต์สกีของแต่ละรีสอร์ต ดู{" "}
                <Link href="/th/guides/attractions/hakuba-goryu-47-lift-ticket" style={{ color: "var(--text-muted)" }}>บัตรลิฟต์สกี Goryu</Link>,{" "}
                <Link href="/th/guides/attractions/hakuba-happo-one-lift-ticket" style={{ color: "var(--text-muted)" }}>บัตรลิฟต์สกี Happo-one</Link> และ{" "}
                <Link href="/th/guides/attractions/hakuba-iwatake-lift-ticket" style={{ color: "var(--text-muted)" }}>บัตรลิฟต์สกี Iwatake</Link>
              </>
            ),
          },
          afterTable: (
            <>
              <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
                ตารางเวลาฤดูหนาว (ธันวาคม–มีนาคม)
              </h3>
              <ul className={styles.bodyText}>
                <li>รถบัสชินจูกุ–ฮาคุบะ: ตารางเวลาฤดูหนาว 5 ธันวาคม 2026 – 31 มีนาคม 2027 ค่าโดยสารช่วงไฮซีซัน (¥7,800) วันที่ 25 ธันวาคม – 3 มกราคม, 11–14 กุมภาพันธ์ และ 20–23 กุมภาพันธ์</li>
                <li>รถบัสนากาโนะ–ฮาคุบะ: 12 ธันวาคม 2026 – 26 มีนาคม 2027 ต้องจองทุกเที่ยว เปิดจองล่วงหน้า 2 เดือนตั้งแต่ 4:00 บนรถไม่มีห้องน้ำ</li>
                <li>Azusa ขบวนที่ 83 ที่วิ่งตรงถึงฮาคุบะ: 19–27 และ 30–31 ธันวาคม, 1 และ 4–31 มกราคม, 1–28 กุมภาพันธ์</li>
                <li>Nagano Snow Shuttle จากสนามบิน: 19 ธันวาคม – 7 มีนาคม (บางเที่ยวเริ่ม 26 ธันวาคม หรือ 9 มกราคม)</li>
              </ul>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                <strong>จองส่วนที่เต็มก่อนเป็นอันดับแรก:</strong> ที่นั่งรถบัส รถบัสจากสนามบินถ้าเดินทางในวันที่ถึงญี่ปุ่น ตามด้วยบัตรลิฟต์สกีและการเช่าอุปกรณ์ และอินเทอร์เน็ตมือถือสำหรับแอปรถบัสและเวลารถรับส่ง
              </p>
            </>
          ),
          ctas: [
            { href: EXPRESS_BUS_URL, label: "รถบัสด่วนโตเกียว → ฮาคุบะ →" },
            { href: NAGANO_BUS_URL, label: "รถบัสนากาโนะ → ฮาคุบะ →" },
            { href: AIRPORT_BUS_URL, label: "รถรับส่งนาริตะ / ฮาเนดะ → ฮาคุบะ →" },
            { href: LUGGAGE_URL, label: "ส่งกระเป๋าเดินทางใบใหญ่ไปสนามบิน →" },
            { href: GORYU_URL, label: "บัตรลิฟต์สกี Goryu และ Hakuba47 + เช่าอุปกรณ์ →" },
            { href: RENTAL_URL, label: "เช่าอุปกรณ์สกีในฮาคุบะ →" },
            { href: ESIM_URL, label: "eSIM ญี่ปุ่น →" },
          ],
        },
        {
          label: "รถบัสตรง",
          title: "มีรถบัสตรงจากโตเกียวไปฮาคุบะไหม?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>มี ออกจาก Busta Shinjuku ใช้เวลา 5 ชม. 13 นาที</strong> รถบัสทางไกลของ Alpico / Keio ในหน้าหนาว (5 ธันวาคม 2026 – 31 มีนาคม 2027) มีวันละไม่เกิน 6 เที่ยว จอดที่ Hakuba Goryu, Hakuba-cho, Snow Peak Land Station และ Happo Bus Terminal เที่ยว 7:35 ถึง Happo เวลา 12:48 ค่าโดยสารคงที่ฤดูหนาวคือ จันทร์–พฤหัสบดี ¥6,400 ศุกร์และวันก่อนวันหยุด ¥6,800 เสาร์อาทิตย์และวันหยุด ¥7,200 และช่วงไฮซีซัน (25 ธันวาคม – 3 มกราคม, 11–14 กุมภาพันธ์, 20–23 กุมภาพันธ์) ¥7,800 ถ้าจองผ่านเว็บ ราคาจะเปลี่ยนตามวัน เริ่มต้น ¥6,600 รถบัสกลางคืนเที่ยว 23:05 (ถึง Happo 5:50) แพงกว่า ¥2,000 และ<strong>ฝากสกีและสโนว์บอร์ดไม่ได้</strong> Alpico แนะนำให้ส่งล่วงหน้า เปิดจองที่นั่งล่วงหน้า 1 เดือน บนเว็บเปิดตั้งแต่ 4:00 ในหน้าหนาวรถบัสไม่วิ่งต่อไป Hakuba Iwatake และ Tsugaike (สองจุดนี้มีเฉพาะตารางเวลาฤดูใบไม้ผลิถึงฤดูใบไม้ร่วง) ถ้าจะไป{" "}
                <Link href="/th/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>Hakuba Iwatake</Link> ในหน้าหนาว รถบัสจากนากาโนะจอดที่ Hakuba Iwatake Mountain Resort ส่วนรถรับส่งในหุบเขาจาก Happo ดูได้ใน{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>คู่มือที่พักในฮาคุบะ (ภาษาอังกฤษ)</Link>
              </p>
              <p className={styles.bodyText} style={note}>
                ตรวจสอบข้อมูลเมื่อ {CHECKED} จาก {src(ALPICO_SHINJUKU_URL, "Alpico รถบัสทางไกลชินจูกุ–ฮาคุบะ")} และ {src(ALPICO_BAGS_URL, "Alpico สกีและสโนว์บอร์ด")}
              </p>
            </>
          ),
          ctas: [{ href: EXPRESS_BUS_URL, label: "รถบัสด่วนโตเกียว / โยโกฮามะ → ฮาคุบะ →" }],
        },
        {
          label: "พาสรถไฟ",
          title: "นั่งชินคันเซ็นไปฮาคุบะได้ไหม?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>ได้แค่ถึงนากาโนะ</strong> ฮาคุบะไม่มีสถานีชินคันเซ็น ชินคันเซ็นสายโฮคุริกุจากโตเกียวถึงนากาโนะใช้เวลาประมาณ 80 นาที (แบบระบุที่นั่ง ¥8,250) และช่วง 70 นาทีสุดท้ายเป็นรถบัส Alpico (¥3,500) รถไฟ JR ที่เข้าหุบเขา (สาย Oito) ออกจากมัตสึโมโตะ ไม่ใช่นากาโนะ จึงต้องต่อรถบัสจากชินคันเซ็น
              </p>
              <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
                JR Pass ใช้เดินทางไปฮาคุบะได้ไหม?
              </h3>
              <p className={styles.bodyText}>
                <strong>ใช้กับรถไฟได้ แต่ใช้กับรถบัสไม่ได้</strong> JAPAN RAIL PASS และ{" "}
                <Link href="/th/guides/transport/jr-east-pass" style={linkStyle}>JR EAST PASS</Link> (5 วันติดต่อกัน ¥35,000) ใช้กับชินคันเซ็นสายโฮคุริกุถึงนากาโนะ และรถไฟ Azusa กับ JR สาย Oito ไปจนถึงสถานีฮาคุบะได้ จากสถานีฮาคุบะไป Happo-one นั่งรถบัสท้องถิ่น 5 นาที ทั้งสองพาสใช้กับรถบัส Alpico จากนากาโนะ (¥3,500) และรถบัสทางไกลจากชินจูกุไม่ได้ ไป-กลับโตเกียว–นากาโนะด้วย eTicket ราคา ¥16,500 ถ้าเดินทางแค่เส้นนี้ พาสจะไม่คุ้มค่า แต่จะคุ้มเมื่อช่วงวันเดียวกันมี{" "}
                <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>โนซาวะออนเซ็น (ภาษาอังกฤษ)</Link>, GALA Yuzawa หรือเส้นทางโทโฮคุด้วย ถ้ามีพาส เส้นทาง Azusa ที่เป็น JR ตลอดสายช่วยประหยัดค่ารถบัส ถ้าไม่มีพาส ชินคันเซ็นกับรถบัสเร็วกว่า
              </p>
              <p className={styles.bodyText} style={note}>
                ตรวจสอบข้อมูลเมื่อ {CHECKED} จาก {src(EKI_PRICE_URL, "JR East ราคา eTicket")}, {src(HAPPO_TRAIN_URL, "Happo-one การเดินทางโดยรถไฟ")} ราคา JR EAST PASS ตรวจสอบซ้ำในวันเดียวกันสำหรับ{" "}
                <Link href="/th/guides/transport/jr-east-pass" style={{ color: "var(--text-muted)" }}>คู่มือ JR East Pass</Link>
              </p>
            </>
          ),
          ctas: [
            { href: EAST_PASS_URL, label: "JR EAST PASS (5 หรือ 10 วัน) →" },
            { href: JR_PASS_URL, label: "JAPAN RAIL PASS →" },
          ],
        },
        {
          label: "จากสนามบิน",
          title: "จากนาริตะหรือฮาเนดะไปฮาคุบะอย่างไร?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>นั่งรถบัสจากสนามบินที่ไม่ต้องเปลี่ยนรถ หรือนั่งรถไฟผ่านสถานีโตเกียว</strong> Nagano Snow Shuttle วิ่งฮาเนดะ 10:15 → หุบเขาฮาคุบะ 16:00 ราคา ¥12,900 ไม่รวมภาษี (19 ธันวาคม – 7 มีนาคม มีเที่ยวเสริม 7:45 และ 8:00 ตั้งแต่ 26 ธันวาคม และเที่ยว 21:15 ตั้งแต่ 9 มกราคม) และนาริตะ 9:30 → 16:10 ราคา ¥13,400 ไม่รวมภาษี ผู้ให้บริการระบุว่าใช้เวลา 5.5–6.5 ชั่วโมง แวะพักระหว่างทาง บนรถไม่มีห้องน้ำ และขอให้เผื่อเวลา 60–85 นาทีระหว่างเครื่องลงจอดกับเวลารถออก ถ้านั่งรถไฟ เส้นทางจากนาริตะที่ Happo-one แนะนำคือ Narita Express ไปโตเกียว (ประมาณ 1 ชั่วโมง) ต่อชินคันเซ็นไปนากาโนะ แล้วต่อรถบัสด่วน จากฮาเนดะต้องนั่งโมโนเรลไปฮามามัตสึโจ (15 นาที) และ JR ไปโตเกียว (5 นาที) ก่อน รวมแล้วต้องเปลี่ยนรถ 2 ครั้งพร้อมกระเป๋าสกีในวันที่ถึงญี่ปุ่น ถ้าพักโตเกียวก่อน 1 คืน ส่งกระเป๋าเดินทางใบใหญ่ไปสนามบินรอเที่ยวบินขากลับได้ (ดู{" "}
                <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>บริการส่งกระเป๋าในญี่ปุ่น (ภาษาอังกฤษ)</Link>)
              </p>
              <p className={styles.bodyText} style={note}>
                ตรวจสอบข้อมูลเมื่อ {CHECKED} จาก {src(SNOW_SHUTTLE_URL, "Nagano Snow Shuttle ตารางเวลานาริตะและฮาเนดะ")} และ {src(HAPPO_TRAIN_URL, "Happo-one การเดินทางโดยรถไฟ")}
              </p>
            </>
          ),
          ctas: [{ href: AIRPORT_BUS_URL, label: "รถบัสนาริตะ / ฮาเนดะ → ฮาคุบะ →" }],
        },
        {
          label: "กระเป๋าสกี",
          title: "ขนสกีขึ้นรถบัสได้ไหม?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>รถบัสกลางวันได้ รถบัสกลางคืนไม่ได้</strong> Alpico รับสกีและสโนว์บอร์ดไว้ในช่องเก็บสัมภาระฟรีบนรถบัสประจำทาง รถบัสด่วน และรถบัสทางไกลช่วงกลางวัน ทั้งรถบัสนากาโนะ–ฮาคุบะ และรถบัสกลางวันจากชินจูกุ และกำหนดให้ใส่ถุงคลุมสกีและสโนว์บอร์ดทุกชิ้น รถบัสทางไกลกลางคืน (รวมเที่ยว 23:05 จากชินจูกุ) ฝากสกีและสโนว์บอร์ดไม่ได้เพราะช่องเก็บสัมภาระไม่พอ Alpico แนะนำให้ส่งล่วงหน้าทางบริการขนส่ง ส่วนชินคันเซ็นและ Azusa นั้น JR East ไม่รับจองพื้นที่สำหรับสัมภาระขนาดใหญ่ มาก่อนได้ก่อน และพื้นที่มีจำกัดในฤดูสกี
              </p>
              <p className={styles.bodyText} style={note}>
                ตรวจสอบข้อมูลเมื่อ {CHECKED} จาก {src(ALPICO_BAGS_URL, "Alpico สัมภาระ สกี และสโนว์บอร์ด")} และ {src(JRE_LUGGAGE_URL, "JR East สัมภาระขนาดใหญ่")}
              </p>
            </>
          ),
          ctas: [
            { href: LUGGAGE_URL, label: "ส่งกระเป๋า (โรงแรมในโตเกียว ⇔ สนามบิน) →" },
            { href: RENTAL_URL, label: "เช่าอุปกรณ์สกีที่ฮาคุบะแทน →" },
          ],
        },
        {
          label: "การจอง",
          title: "ต้องจองรถบัสนากาโนะ–ฮาคุบะไหม?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>ในหน้าหนาวต้องจอง</strong> ตั้งแต่ 12 ธันวาคม 2026 ถึง 26 มีนาคม 2027 รถบัส Alpico ระหว่างนากาโนะกับฮาคุบะต้องจองทุกเที่ยว และ Alpico เตือนว่าถ้าไม่ได้จองอาจขึ้นรถไม่ได้ เปิดจองล่วงหน้า 2 เดือนตั้งแต่ 4:00 และปิดจอง 30 นาทีก่อนรถออกจากจุดแรก รถบัสตรงใช้เวลา 70 นาที เที่ยวอื่นนานสุด 2 ชม. 5 นาที บนรถไม่มีห้องน้ำ ค่าโดยสารไป Hakuba Goryu, สถานีฮาคุบะ, Happo Bus Terminal หรือ Hakuba Iwatake Mountain Resort ¥3,500 และไป Tsugaike ¥3,800 จะจองลงจุดไหนขึ้นอยู่กับที่พัก ดู{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>คู่มือที่พักในฮาคุบะ (ภาษาอังกฤษ)</Link> บัตรลิฟต์สกีและแพ็กเกจอยู่ใน{" "}
                <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)</Link> แผนเที่ยวรายวันหลังถึงฮาคุบะอยู่ใน{" "}
                <Link href="/guides/attractions/hakuba-5-day-ski-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวสกีฮาคุบะ 5 วัน (ภาษาอังกฤษ)</Link> ส่วนสกีรีสอร์ตที่อยู่ใกล้โตเกียวกว่าฮาคุบะ เช่น GALA Yuzawa และ Naeba เปรียบเทียบไว้ในตาราง{" "}
                <Link href="/guides/attractions/best-ski-resorts-japan" hrefLang="en" style={linkStyle}>สกีรีสอร์ตที่ดีที่สุดในญี่ปุ่น (ภาษาอังกฤษ)</Link>
              </p>
              <p className={styles.bodyText} style={note}>
                ตรวจสอบข้อมูลเมื่อ {CHECKED} จาก {src(ALPICO_NAGANO_URL, "Alpico นากาโนะ–ฮาคุบะ")} (PDF ตารางเวลาและค่าโดยสารฤดูหนาว)
              </p>
            </>
          ),
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={NAGANO_BUS_URL} {...kBtn} className={styles.pickCta}>
                  จองรถบัสนากาโนะ → ฮาคุบะ →
                </KlookLink>
                <KlookLink href={HOTELS_URL} {...kBtn} className={styles.pickCta}>
                  โรงแรมในฮาคุบะ →
                </KlookLink>
              </div>
              <HotelStayBlock city="hakuba" />
              <BookingEsimCard lead="จองรถไฟและรถบัสไปฮาคุบะแล้ว เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทางด้วย" />
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "สิ่งที่ต้องใช้เมื่อถึงฮาคุบะ",
        intro: "เมื่อนั่งรถบัสถึงฮาคุบะแล้ว ยังต้องมีบัตรลิฟต์สกีและอุปกรณ์เช่า",
        tours: [
          withKlookLocale(hakubaGoryu47LiftRental, LOCALE, {
            title: "บัตรลิฟต์สกี Hakuba Goryu และ Hakuba47 + เช่าอุปกรณ์",
            desc: "บัตรลิฟต์สกีร่วมของโซน Hakuba Goryu และ Hakuba47 ที่เชื่อมต่อกัน พร้อมชุดอุปกรณ์สกีหรือสโนว์บอร์ด",
          }),
          withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
            title: "เช่าอุปกรณ์สกีและสโนว์บอร์ดในฮาคุบะ (1–7 วัน)",
            desc: "แพ็กเกจเช่าอุปกรณ์ในหมู่บ้านฮาคุบะ คิดราคาตามจำนวนวัน จองล่วงหน้าได้โดยไม่ต้องต่อคิวตอนเช้า",
          }),
          withKlookLocale(hakubaExpressBusTokyo, LOCALE, {
            title: "รถบัสด่วนฮาคุบะ (โตเกียว / โยโกฮามะ ⇔ ฮาคุบะ)",
            desc: "รถบัสตรงระหว่างสถานีโตเกียว (ลานจอดรถ Kajibashi) หรือโยโกฮามะ กับจุดจอดในเขตสกีฮาคุบะ มีรถบัสกลางคืนให้เลือก",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          ที่เล่นสกีนอกฮาคุบะ ดู{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>สกีที่โนซาวะออนเซ็น (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวสกีญี่ปุ่น (ภาษาอังกฤษ)</Link> สัมภาระอื่นนอกจากกระเป๋าสกี ดู{" "}
          <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>บริการส่งกระเป๋าในญี่ปุ่น (ภาษาอังกฤษ)</Link> ราคาพาส JR ดู{" "}
          <Link href="/th/guides/transport/jr-east-pass" style={linkStyle}>คู่มือ JR East Pass</Link>
        </p>
      }
      faq={[
        {
          q: "วิธีเดินทางจากโตเกียวไปฮาคุบะ?",
          a: `เร็วที่สุดคือชินคันเซ็นสายโฮคุริกุจากโตเกียวไปนากาโนะ (Kagayaki ประมาณ 80 นาที แบบระบุที่นั่ง ¥8,250) แล้วต่อรถบัสด่วน Alpico จากทางออกฝั่งตะวันออกของสถานีนากาโนะ (รถบัสตรง 70 นาที ¥3,500 หน้าหนาวต้องจอง) รวม ¥11,750 เร็วสุด 2 ชม. 50 นาที ถูกที่สุดคือรถบัสตรงจาก Busta Shinjuku 5 ชม. 13 นาที เริ่มต้น ¥6,400 จากฮาเนดะหรือนาริตะ รถบัส Nagano Snow Shuttle วิ่งตรงถึงฮาคุบะ ประมาณ 5 ชม. 45 นาที ถึง 6 ชม. 40 นาที ราคา ¥12,900–¥13,400 ไม่รวมภาษี ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
        },
        {
          q: "มีรถบัสตรงจากโตเกียวไปฮาคุบะไหม?",
          a: "มี รถบัสทางไกลของ Alpico / Keio วิ่งจาก Busta Shinjuku ไป Hakuba Goryu, Hakuba-cho, Snow Peak Land Station และ Happo Bus Terminal ใช้เวลา 5 ชม. 13 นาที หน้าหนาว (5 ธันวาคม 2026 – 31 มีนาคม 2027) มีวันละไม่เกิน 6 เที่ยว ค่าโดยสารฤดูหนาว จันทร์–พฤหัสบดี ¥6,400 ศุกร์ ¥6,800 เสาร์อาทิตย์ ¥7,200 และช่วงไฮซีซัน ¥7,800 รถบัสกลางคืนเที่ยว 23:05 เพิ่ม ¥2,000 และฝากสกีหรือสโนว์บอร์ดไม่ได้ ต้องจองล่วงหน้า เปิดจองล่วงหน้า 1 เดือน หน้าหนาวไม่จอดที่ Hakuba Iwatake และ Tsugaike",
        },
        {
          q: "นั่งชินคันเซ็นไปฮาคุบะได้ไหม?",
          a: "ไปได้ไม่ถึงปลายทาง ชินคันเซ็นสายโฮคุริกุจอดที่นากาโนะ (จากโตเกียวประมาณ 80 นาที แบบระบุที่นั่ง ¥8,250) ฮาคุบะไม่มีสถานีชินคันเซ็น ช่วง 70 นาทีสุดท้ายจึงเป็นรถบัส Alpico (¥3,500) JAPAN RAIL PASS และ JR EAST PASS (5 วัน ¥35,000) ใช้กับชินคันเซ็น รถไฟ Azusa และสาย Oito ไปสถานีฮาคุบะได้ แต่ใช้กับรถบัสไม่ได้",
        },
        {
          q: "จากนาริตะหรือฮาเนดะไปฮาคุบะอย่างไร?",
          a: "นั่งรถบัส Nagano Snow Shuttle: ฮาเนดะ 10:15 → ฮาคุบะ 16:00 ราคา ¥12,900 ไม่รวมภาษี หรือนาริตะ 9:30 → 16:10 ราคา ¥13,400 ไม่รวมภาษี วิ่ง 19 ธันวาคม – 7 มีนาคม ไม่ต้องเปลี่ยนรถ ถ้านั่งรถไฟ ใช้ Narita Express ไปโตเกียว (ประมาณ 1 ชั่วโมง) หรือจากฮาเนดะนั่งโมโนเรลและ JR (ประมาณ 20 นาที) แล้วต่อชินคันเซ็นและรถบัส Alpico",
        },
        {
          q: "ขนสกีขึ้นรถบัสไปฮาคุบะได้ไหม?",
          a: "รถบัสกลางวันได้ รถบัสกลางคืนไม่ได้ Alpico รับสกีและสโนว์บอร์ดไว้ในช่องเก็บสัมภาระฟรีบนรถบัสประจำทาง รถบัสด่วน และรถบัสทางไกลช่วงกลางวัน โดยต้องใส่ถุงคลุม แต่รถบัสทางไกลกลางคืน (รวมเที่ยว 23:05 จากชินจูกุ) ฝากไม่ได้ และแนะนำให้ส่งล่วงหน้าทางบริการขนส่ง",
        },
      ]}
      related={[
        { href: "/guides/attractions/where-to-stay-in-hakuba", title: "ที่พักในฮาคุบะ (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/hakuba-happo-one-lift-ticket", title: "บัตรลิฟต์สกี Hakuba Happo-one 2026-27" },
        { href: "/th/guides/attractions/hakuba-goryu-47-lift-ticket", title: "บัตรลิฟต์สกี Hakuba Goryu และ 47 2026-27" },
        { href: "/th/guides/attractions/hakuba-iwatake-lift-ticket", title: "ราคาบัตรลิฟต์สกี Hakuba Iwatake" },
        { href: "/th/guides/transport/jr-east-pass", title: "คู่มือ JR East Pass" },
        { href: "/guides/transport/japan-luggage-delivery", title: "บริการส่งกระเป๋าในญี่ปุ่น (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/nozawa-onsen-ski", title: "สกีที่โนซาวะออนเซ็น (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "แผนเที่ยวสกีญี่ปุ่น (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "รถไฟไปนากาโนะ รถบัสไปลานสกี",
        desc: "จองรถบัสทันทีที่ได้รถไฟ รถบัสฤดูหนาวจากนากาโนะต้องจองทุกเที่ยว",
        label: "ตั๋วโตเกียว → นากาโนะ →",
      }}
    />
  );
}
