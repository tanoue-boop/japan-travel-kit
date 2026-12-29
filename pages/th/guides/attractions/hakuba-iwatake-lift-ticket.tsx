import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { naganoHakubaShuttleBus, spicyHakubaSkiRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";
import { iwatakeLiftTicketRental, hakubaHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/hakuba-iwatake-lift-ticket) as of 2026-12-21 (task
// jtk-20261221-F01): same answer, stats, verdict, five sections (new "cheapest by date" table first), three
// tables, same-day cards, links, five FAQ, related cards and banner, in the same order. Figures are the English
// page's: iwatake-mountain-resort.com/winter/rates re-read 21 Dec 2026 (early bird ended 13 Dec), the news
// page (opened 18 Dec for sightseeing only, slopes open in stages), /access and the Alpico timetable and fare
// PDFs; nothing is added. Title term: บัตรลิฟต์สกี Hakuba Iwatake (Thailand), title and H1 unchanged.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/hakuba-iwatake-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const NEWS = "https://iwatake-mountain-resort.com/news";
const OFFICIAL = "https://iwatake-mountain-resort.com/winter/rates";
const ACCESS = "https://iwatake-mountain-resort.com/access";
const BUS = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const TRIPCOM = tripcomHotelListUrl("hakuba", "hakuba-iwatake-lift-ticket");
const TICKET_URL = klookFor(iwatakeLiftTicketRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function ThHakubaIwatakeLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="บัตรลิฟต์สกี Hakuba Iwatake"
      title="บัตรลิฟต์สกี Hakuba Iwatake 2026-27 วันละ ¥7,500"
      description="บัตรลิฟต์สกี Hakuba Iwatake ¥5,500 ถึง 25 ธ.ค. จากนั้นออนไลน์ ¥6,800 / เคาน์เตอร์ ¥7,500"
      h1={<>บัตรลิฟต์สกี Hakuba Iwatake 2026-27 วันละ ¥7,500: <br />ราคา 1 วัน และราคาออนไลน์</>}
      subtitle="ราคาบัตรลิฟต์สกีแบบ 1 วันในปัจจุบันของฮาคุบะ อิวาทาเกะ บัตรไหนถูกที่สุดในวันที่คุณไป เล่นสกีได้แล้วหรือยัง และรถบัสจากนากาโนะ"
      badges={[`ตรวจสอบเมื่อวันที่ ${CHECKED}`, "¥5,500 ถึง 25 ธ.ค.", "เปิดถึง 28 มี.ค."]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="iwatake" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>บัตร 1 วันของฮาคุบะ อิวาทาเกะ ที่ถูกที่สุดซึ่งซื้อได้ตอนนี้คือ ¥5,500 สำหรับผู้ใหญ่</strong> เป็นราคาช่วงต้นฤดูกาลสำหรับวันที่ 18–25 ธันวาคม 2026 (เด็ก ¥2,800) ตั้งแต่ 26 ธันวาคม <strong>ซื้อออนไลน์ล่วงหน้าราคา ¥6,800</strong> หรือ ¥7,500 ที่เคาน์เตอร์ขายบัตร (เด็ก ¥3,900 / ¥4,300) และในช่วง 15–28 มีนาคม 2027 ราคาจะกลับมาอยู่ที่ ¥5,500 การจำหน่ายบัตร Early Bird ราคา ¥5,700 สิ้นสุดลงแล้วเมื่อวันที่ 13 ธันวาคม 2026
          </p>
          <p className={styles.bodyText}>
            ฤดูกาล 2026-27 กำหนดเปิดตั้งแต่ 18 ธันวาคม 2026 ถึง 28 มีนาคม 2027 แต่ ณ วันที่ 21 ธันวาคม รีสอร์ตเปิดให้บริการเฉพาะกิจกรรมท่องเที่ยว หิมะยังไม่พอสำหรับเล่นสกี และจะทยอยเปิดลานสกีตามที่ประกาศบนเว็บไซต์ บัตรลิฟต์ทุกใบมีค่ามัดจำ ¥1,000 โดยจะได้รับเงินมัดจำคืนเมื่อส่งคืนบัตร Klook มีบัตร 1 วันที่เลือกเช่าอุปกรณ์เพิ่มได้ ตรวจสอบข้อมูลจากหน้าราคาอย่างเป็นทางการของฮาคุบะ อิวาทาเกะ เมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรลิฟต์สกี Iwatake บน Klook →" }}
      stats={[
        { label: "1 วัน 18–25 ธ.ค.", value: "¥5,500" },
        { label: "ออนไลน์ล่วงหน้า (ตั้งแต่ 26 ธ.ค.)", value: "¥6,800" },
        { label: "เคาน์เตอร์ขายบัตร", value: "¥7,500" },
        { label: "ฤดูใบไม้ผลิ (15–28 มี.ค.)", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> จนถึง 25 ธันวาคม บัตรต้นฤดูกาล ¥5,500 ถูกที่สุด ตั้งแต่ 26 ธันวาคม ควรซื้อออนไลน์ล่วงหน้า (¥6,800 หรือเฉลี่ยวันละ ¥6,150 ถ้าซื้อบัตร 2 วัน) แทนการจ่าย ¥7,500 ที่เคาน์เตอร์
        </>
      }
      sections={[
        {
          label: "ราคาถูกสุดตามวันที่",
          title: "บัตรลิฟต์สกี Iwatake แบบไหนถูกที่สุดในวันที่คุณเดินทางไป?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ขึ้นอยู่กับวันที่เล่นสกี ราคาช่วงต้นฤดูกาลและราคาฤดูใบไม้ผลิถูกกว่าราคาซื้อออนไลน์ล่วงหน้าช่วงปกติ ส่วนช่วงอื่นของฤดูกาล ราคาออนไลน์ถูกกว่าราคาที่เคาน์เตอร์ขายบัตร
            </p>
          ),
          table: {
            head: ["วันที่เล่นสกี", "บัตร 1 วันผู้ใหญ่ที่ถูกที่สุด", "เด็ก", "แทนที่จะจ่าย"],
            rows: [
              ["18–25 ธ.ค. 2026", "1 วัน ต้นฤดูกาล ¥5,500", "¥2,800", "เคาน์เตอร์ ¥7,500"],
              ["26 ธ.ค. 2026 – 14 มี.ค. 2027", "ออนไลน์ล่วงหน้า ¥6,800 (2 วัน ¥12,300)", "¥3,900", "เคาน์เตอร์ ¥7,500"],
              ["15–28 มี.ค. 2027", "1 วัน ฤดูใบไม้ผลิ ¥5,500", "¥2,800", "เคาน์เตอร์ ¥7,500"],
              ["Early Bird (สิ้นสุดการจำหน่ายแล้วเมื่อ 13 ธ.ค. 2026)", "¥5,700 — สิ้นสุดการจำหน่ายแล้ว", "¥3,600", "—"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุดเมื่อวันที่ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>iwatake-mountain-resort.com/winter/rates</a>
              </>
            ),
          },
        },
        {
          label: "ราคา",
          title: "บัตรลิฟต์สกี Hakuba Iwatake ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ผู้ใหญ่ 1 วัน ¥7,500 ที่เคาน์เตอร์ขายบัตร และ ¥6,800 เมื่อซื้อออนไลน์ล่วงหน้า ราคาสำหรับเด็กใช้กับนักเรียนระดับประถมศึกษา ราคาสำหรับผู้สูงอายุใช้กับผู้ที่มีอายุ 60 ปีขึ้นไปและต้องแสดงบัตรประจำตัว เด็กก่อนวัยเรียนขึ้นลิฟต์ได้ฟรี 1 คนต่อผู้ใหญ่ 1 คน บัตร 2 วันใช้ในวันที่ติดต่อกัน ในฤดูหนาวต้องจ่ายค่ามัดจำบัตร ¥1,000 เพิ่ม และจะได้รับเงินมัดจำคืนเมื่อส่งคืนบัตร
            </p>
          ),
          table: {
            head: ["ประเภทบัตรลิฟต์", "ผู้ใหญ่", "เด็ก (ชั้นประถม)", "ผู้สูงอายุ 60 ปีขึ้นไป"],
            rows: [
              ["1 วัน ต้นฤดูกาล (18–25 ธ.ค.) / ฤดูใบไม้ผลิ (15–28 มี.ค.)", "¥5,500", "¥2,800", "¥5,500"],
              ["1 วัน ซื้อออนไลน์ล่วงหน้า", "¥6,800", "¥3,900", "—"],
              ["1 วัน เคาน์เตอร์ขายบัตร", "¥7,500", "¥4,300", "¥7,100"],
              ["ครึ่งวัน (ช่วงเช้าหรือช่วงบ่าย)", "¥7,000", "¥3,700", "¥6,500"],
              ["2 วัน (วันติดต่อกัน)", "¥13,200", "¥7,300", "¥12,100"],
              ["2 วัน ซื้อออนไลน์ล่วงหน้า", "¥12,300", "¥6,800", "—"],
              ["Early Bird 1 วัน (สิ้นสุดการจำหน่ายแล้วเมื่อ 13 ธ.ค. 2026)", "¥5,700", "¥3,600", "—"],
            ],
            note: (
              <>
                ตรวจสอบล่าสุดเมื่อวันที่ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                บัตร Hakuba Valley (วันละ ¥11,100 สำหรับผู้ที่มีอายุ 13 ปีขึ้นไป) ใช้ที่ Iwatake ได้ด้วย Klook ขายบัตร 1 วันที่เลือกเช่าอุปกรณ์เพิ่มได้ ตามราคาที่ Klook กำหนด
              </>
            ),
          },
        },
        {
          label: "ช่วงเปิดฤดูกาล",
          title: "ตอนนี้ Hakuba Iwatake เล่นสกีได้หรือยัง?",
          body: (
            <p className={styles.bodyText}>
              ณ วันที่ 21 ธันวาคม 2026 ยังเล่นไม่ได้ รีสอร์ตเริ่มเปิดให้บริการในฤดูหนาววันที่ 18 ธันวาคม โดยเปิดให้บริการเฉพาะกิจกรรมท่องเที่ยว เช่น นั่งกระเช้า ชมวิวทิวทัศน์ และร่วมกิจกรรมต่าง ๆ เพราะลานสกียังมีหิมะไม่พอ รีสอร์ตจะทยอยเปิดลานสกีเมื่อหิมะตก และแจ้งการเปลี่ยนแปลงทั้งหมดผ่านหน้าข่าวสารของรีสอร์ต ฤดูสกีมีกำหนดเปิดให้บริการถึง 28 มีนาคม 2027 บัตรช่วงเช้าใช้ได้ตั้งแต่เปิดจนถึง 13:00 น. และบัตรช่วงบ่ายใช้ได้ตั้งแต่ 12:00 น. ในวัน Kids&apos; Ski Day (17 ม.ค., 21 ก.พ. และ 21 มี.ค.) เด็กได้รับบัตรลิฟต์สกีแบบ 1 วันฟรี{" "}
              <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>ประกาศการเปิดอย่างเป็นทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองบัตรลิฟต์สกี Iwatake บน Klook →" }],
        },
        {
          label: "การเดินทาง",
          title: "เดินทางไป Hakuba Iwatake อย่างไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              จากสถานีนากาโนะ รถบัสด่วน Alpico ที่ไปฮาคุบะจอดบริเวณหน้าสถานีกระเช้า Iwatake Gondola ภายในฮาคุบะมีรถชัตเทิลบัสฟรีภายในหมู่บ้านไปยังสถานีกระเช้า ตั้งแต่ 18 ธันวาคม ถึง 28 มีนาคม สำหรับผู้ใช้บริการสกีรีสอร์ต{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>รถบัส Alpico นากาโนะ–ฮาคุบะ</a> รถบัสทางไกลจากชินจูกุในฤดูหนาววิ่งถึง Happo และไม่จอดที่ Iwatake ค่าโดยสารทุกเส้นทางและจุดลงรถของแต่ละสกีรีสอร์ตฮาคุบะ ดูได้ที่{" "}
              <Link href="/th/guides/transport/tokyo-to-hakuba" style={linkStyle}>คู่มือโตเกียวไปฮาคุบะ: รถบัสเทียบกับชินคันเซ็น</Link>
            </p>
          ),
          table: {
            head: ["ต้นทาง", "เส้นทาง", "เวลา", "ค่าโดยสาร (ผู้ใหญ่)"],
            rows: [
              ["สถานีนากาโนะ (ทางออกฝั่งตะวันออก)", "รถบัสด่วน Alpico ไปฮาคุบะ อิวาทาเกะ เมาน์เทน รีสอร์ต", "8:05 → 9:40", "¥3,500"],
              ["สถานีนากาโนะ (ทางออกฝั่งตะวันออก)", "รถบัสด่วนที่ไป Tsugaike ลงที่ Iwatake Shinden (ย่านเรียวกัง)", "เช่น 8:25 → 9:45", "¥3,500"],
              ["สถานีฮาคุบะ / Happo", "รถชัตเทิลบัสฟรีภายในหมู่บ้านไปยังสถานีกระเช้า Iwatake Gondola", "ดูตารางเวลารถรับส่ง", "ฟรี"],
              ["Busta Shinjuku", "รถบัสทางไกลไป Happo Bus Terminal (รถบัสจอดที่ Iwatake เฉพาะช่วงฤดูใบไม้ผลิถึงฤดูใบไม้ร่วง) แล้วต่อรถชัตเทิลบัสภายในหมู่บ้าน", "7:35 → Happo 12:48", "เริ่มต้น ¥6,400 (ฤดูหนาว)"],
            ],
            note: (
              <>
                ตารางเวลาฤดูหนาว 12 ธ.ค. 2026 – 26 มี.ค. 2027 ตรวจสอบเมื่อวันที่ {CHECKED}{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>หน้าการเดินทางอย่างเป็นทางการ</a>
              </>
            ),
          },
          ctas: [{ href: klookFor(naganoHakubaShuttleBus.url, LOCALE), label: "จองรถรับส่งนากาโนะ–ฮาคุบะ บน Klook →" }],
        },
        {
          label: "ที่พัก",
          title: "ไป Hakuba Iwatake ควรพักที่ไหน?",
          stay22: "iwatake",
          body: (
            <>
              <p className={styles.bodyText}>
                เรียวกังในย่าน Iwatake Shinden อยู่ที่เชิงลานสกี หากพักในย่าน Happo หรือบริเวณสถานีฮาคุบะ ต้องนั่งรถรับส่งไปยังสกีรีสอร์ต แต่มีร้านอาหารมากกว่า ข้อมูลแต่ละย่านดูได้ที่{" "}
                <Link href="/th/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>ย่านที่พักในฮาคุบะ</Link>
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={klookFor(hakubaHotelsUrl, LOCALE)} {...kBtn} className={styles.verdictBtn}>
                  ดูโรงแรมในฮาคุบะ บน Klook →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  เทียบที่พักในฮาคุบะ บน Trip.com →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "ทริปเดียวกัน: เช่าอุปกรณ์ในฮาคุบะและสกีรีสอร์ตอื่น",
        intro: "Iwatake อยู่ระหว่าง Happo-one กับ Tsugaike ในหุบเขาฮาคุบะ",
        tours: [
          withKlookLocale(spicyHakubaSkiRental, LOCALE, {
            title: "เช่าอุปกรณ์สกีและสโนว์บอร์ดจากร้าน Spicy (ฮาคุบะ นากาโนะ)",
            desc: "จองอุปกรณ์สกีและสโนว์บอร์ดล่วงหน้าจากร้าน Spicy ที่ Happo, Iwatake, Tsugaike, Echoland และ Wadano",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "รถบัสรับส่งสถานีนากาโนะ ⇔ ฮาคุบะ",
            desc: "รถบัส SNOWLINER จากทางออกฝั่งตะวันออกของสถานีนากาโนะไป Hakuba 47, Happo, Iwatake และ Tsugaike มีพื้นที่เก็บอุปกรณ์สกีและสโนว์บอร์ด",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "บัตรลิฟต์สกี Tsugaike Kogen (เลือกเช่าอุปกรณ์ได้)",
            desc: "บัตรลิฟต์สกี 1 วันของ Tsugaike Kogen ทางเหนือสุดของหุบเขาฮาคุบะ เลือกเช่าชุดอุปกรณ์สกีและชุดเสื้อผ้าสกีเพิ่มได้",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          สกีรีสอร์ตอื่นในหุบเขาฮาคุบะ ดู <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)</Link>{" "}
          <Link href="/th/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>ราคาบัตรลิฟต์สกี Happo-one</Link> และ{" "}
          <Link href="/th/guides/transport/tokyo-to-hakuba" style={linkStyle}>โตเกียวไปฮาคุบะ</Link> ก่อนเดินทาง ดู{" "}
          <Link href="/th/guides/money/japan-ski-travel-insurance" style={linkStyle}>ประกันการเดินทางสำหรับเล่นสกีในญี่ปุ่น</Link>
        </p>
      }
      faq={[
        {
          q: "บัตรลิฟต์สกี Hakuba Iwatake ราคาเท่าไร?",
          a: `บัตร 1 วันสำหรับผู้ใหญ่ราคา ¥5,500 ระหว่าง 18–25 ธันวาคม 2026 จากนั้น ¥6,800 เมื่อซื้อออนไลน์ล่วงหน้า หรือ ¥7,500 ที่เคาน์เตอร์ขายบัตร และกลับเป็น ¥5,500 ระหว่าง 15–28 มีนาคม 2027 เด็กราคา ¥2,800, ¥3,900 หรือ ¥4,300 ตรวจสอบเมื่อวันที่ ${CHECKED}`,
        },
        {
          q: "ยังซื้อบัตร Early Bird ของ Iwatake ได้หรือไม่?",
          a: "ไม่มีแล้ว บัตร 1 วันแบบ Early Bird (ผู้ใหญ่ ¥5,700 เด็ก ¥3,600) สิ้นสุดเมื่อวันที่ 13 ธันวาคม 2026 ตอนนี้ถูกที่สุดคือบัตรต้นฤดูกาล ¥5,500 ถึง 25 ธันวาคม จากนั้นคือราคาออนไลน์ล่วงหน้า ¥6,800",
        },
        {
          q: "ตอนนี้ Hakuba Iwatake เล่นสกีได้หรือยัง?",
          a: "ณ วันที่ 21 ธันวาคม 2026 ยังเล่นไม่ได้ รีสอร์ตเริ่มเปิดให้บริการในฤดูหนาววันที่ 18 ธันวาคม โดยเปิดให้บริการเฉพาะกิจกรรมท่องเที่ยว เพราะลานสกียังมีหิมะไม่พอ และจะทยอยเปิดลานสกีเมื่อหิมะตก ฤดูสกีมีกำหนดเปิดให้บริการถึง 28 มีนาคม 2027",
        },
        {
          q: "บัตรลิฟต์มีค่ามัดจำไหม?",
          a: "มี ¥1,000 ได้รับเงินมัดจำคืนเมื่อส่งคืนบัตรในฤดูหนาว (ยกเว้นบัตรที่สกปรกหรือเสียหาย)",
        },
        {
          q: "จากสถานีนากาโนะไป Hakuba Iwatake อย่างไร?",
          a: "นั่งรถบัสด่วน Alpico จากทางออกฝั่งตะวันออกของสถานีนากาโนะ เที่ยว 8:05 น. ถึงจุดจอด Hakuba Iwatake Mountain Resort เวลา 9:40 น. ค่าโดยสาร ¥3,500",
        },
      ]}
      related={[
        { href: "/th/guides/attractions/hakuba-happo-one-lift-ticket", title: "บัตรลิฟต์สกี Happo-one 2026-27" },
        { href: "/th/guides/attractions/tsugaike-kogen-lift-ticket", title: "ราคาบัตรลิฟต์สกี Tsugaike" },
        { href: "/th/guides/attractions/where-to-stay-in-hakuba", title: "ที่พักฮาคุบะ 2026-27: เลือกย่านพักสกี ราคา และรถรับส่ง" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "ทัวร์สกีฮาคุบะ (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "เล่นสกีที่ฮาคุบะ อิวาทาเกะ",
        desc: "บัตรลิฟต์สกี 1 วัน เลือกเช่าอุปกรณ์เพิ่มได้",
        label: "ดูบัตรลิฟต์สกี Iwatake →",
      }}
    />
  );
}
