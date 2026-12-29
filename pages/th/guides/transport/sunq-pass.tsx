import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { yufuinBeppuNoMoriTour, kumamotoCastleTakachihoTour } from "../../../../lib/klook-links";
import { sunqPassKyushu, huisTenBoschTicket, gunkanjimaCruiseTour } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/transport/sunq-pass) as of 2026-12-29 (task jtk-20261229-TR03): same
// answer, stats, two sections, price table, Stay22 map, same-day cards, links, five FAQ, related cards and
// banner, in the same order. Every figure is the English page's, read from sunqpass.jp on 28 Nov 2026;
// nothing is added (the Northern 2-day price stays unprinted, no Klook price). Title terms: SUNQ Pass /
// บัตรรถบัสคิวชู / ราคา (few Thai articles, so the English name plus a description). Klook keeps
// aid=119070 (no spare ad id on 29 Dec 2026).
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/sunq-pass";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.sunqpass.jp/en/about/";
const RESERVE = "https://www.sunqpass.jp/en/reserve/";
const PASS_URL = klookFor(sunqPassKyushu.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThSunqPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="SUNQ Pass"
      title="SUNQ Pass 2026: ราคาบัตรรถบัสคิวชู และเส้นทางที่ใช้ได้"
      description="SUNQ Pass 2026 บัตรรถบัสคิวชู ราคาแบบดิจิทัล: คิวชูทั้งหมด 3 วัน ¥12,000, 4 วัน ¥15,000, คิวชูตอนเหนือ ¥10,000, คิวชูตอนใต้ ¥8,500 พร้อมเส้นทางที่ใช้ได้และวิธีซื้อ"
      h1={<>SUNQ Pass 2026: <br />ราคาบัตรรถบัสคิวชู และเส้นทางที่ใช้ได้</>}
      subtitle="บัตรโดยสารสำหรับขึ้นรถบัสและเรือเฟอร์รีได้ไม่จำกัดเที่ยวในคิวชูและชิโมโนเซกิ: บัตร 5 แบบ เปรียบเทียบราคาบัตรแบบดิจิทัลกับบัตรแบบกระดาษ และเส้นทางที่ใช้ไม่ได้"
      badges={[`ตรวจสอบข้อมูลเมื่อวันที่ ${CHECKED}`, "เริ่มต้น ¥8,500", "คิวชู"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            SUNQ Pass ใช้เดินทางได้ไม่จำกัดเที่ยวในประมาณ 2,400 เส้นทาง ครอบคลุม<strong>รถบัสทางไกล (Highway Bus) รถบัสประจำทาง และเรือเฟอร์รีบางเส้นทาง</strong> ใน 7 จังหวัดของคิวชูและพื้นที่รอบชิโมโนเซกิ บัตรดิจิทัล<strong>แบบทั่วคิวชูราคา ¥12,000 (3 วัน)</strong> และ ¥15,000 (4 วัน) แบบคิวชูตอนเหนือราคา ¥10,000 (3 วัน) และแบบคิวชูตอนใต้ราคา ¥8,500 (3 วัน) ส่วนบัตรแบบกระดาษมีราคาสูงกว่า ¥1,500–¥2,000
          </p>
          <p className={styles.bodyText}>
            บัตรดิจิทัลแบบ 3 วัน <strong>สามารถเลือกใช้วันใดก็ได้ 3 วันภายในระยะเวลา 5 วัน</strong> (บัตรแบบ 4 วัน สามารถเลือกใช้วันใดก็ได้ 4 วันภายในระยะเวลา 7 วัน) ส่วนบัตรแบบกระดาษต้องใช้ติดต่อกันตามจำนวนวันที่กำหนด รถบัสทางไกลบางเส้นทางต้องจองที่นั่ง และ Klook ก็มีขาย SUNQ Pass เช่นกัน ตรวจสอบข้อมูลจากคณะกรรมการ SUNQ PASS เมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "ดู SUNQ Pass บน Klook →" }}
      stats={[
        { label: "ทั่วคิวชู 3 วัน (ดิจิทัล)", value: "¥12,000" },
        { label: "ทั่วคิวชู 4 วัน (ดิจิทัล)", value: "¥15,000" },
        { label: "คิวชูตอนเหนือ 3 วัน (ดิจิทัล)", value: "¥10,000" },
        { label: "คิวชูตอนใต้ 3 วัน (ดิจิทัล)", value: "¥8,500" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> บัตรคิวชูตอนเหนือใช้ได้ในฟุกุโอกะ นางาซากิ ซางะ โออิตะ และคุมาโมโตะ ซึ่งเพียงพอสำหรับเที่ยวฟุกุโอกะ ยูฟุอิน เบปปุ และนางาซากิ เลือกบัตรแบบทั่วคิวชูเฉพาะกรณีที่มีแผนเดินทางไปคาโกชิมะหรือมิยาซากิด้วย SUNQ Pass เป็นบัตรโดยสารรถบัส ไม่สามารถใช้ขึ้นรถไฟ JR ได้ ถ้าจะนั่ง
          <Link href="/th/guides/transport/yufuin-no-mori-train" style={linkStyle}>รถไฟยูฟุอินโนะโมริ</Link>
          จากฮากาตะต้องใช้ตั๋ว JR หรือ Rail Pass ส่วน
          <Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>ทัวร์เกาะกุงกันจิมะ (Gunkanjima) ในนางาซากิ (ภาษาอังกฤษ)</Link>
          {" "}ต้องจองแยกต่างหาก
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "SUNQ Pass ราคาเท่าไร",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              สามารถซื้อบัตรแบบดิจิทัลผ่านสมาร์ทโฟนได้ ส่วนบัตรแบบกระดาษขายที่เคาน์เตอร์ของบริษัทรถบัสและบริษัทนำเที่ยวที่กำหนด บัตรคิวชูตอนเหนือและบัตรแบบทั่วคิวชูสามารถใช้เดินทางในเมืองชิโมโนเซกิ จังหวัดยามากุจิ ได้ด้วย
            </p>
          ),
          table: {
            head: ["บัตร", "ดิจิทัล", "กระดาษ"],
            rows: [
              ["ทั่วคิวชู + ชิโมโนเซกิ 3 วัน", "¥12,000 (3 วันใดก็ได้ภายใน 5 วัน)", "¥14,000 (3 วันติดต่อกัน)"],
              ["ทั่วคิวชู + ชิโมโนเซกิ 4 วัน", "¥15,000 (4 วันใดก็ได้ภายใน 7 วัน)", "¥17,000 (4 วันติดต่อกัน)"],
              ["คิวชูตอนเหนือ + ชิโมโนเซกิ 3 วัน", "¥10,000 (3 วันใดก็ได้ภายใน 5 วัน)", "¥12,000 (3 วันติดต่อกัน)"],
              ["คิวชูตอนใต้ 3 วัน", "¥8,500 (3 วันใดก็ได้ภายใน 5 วัน)", "¥10,000 (3 วันติดต่อกัน)"],
            ],
            note: (
              <>
                ราคา SUNQ PASS รวมภาษีแล้ว ตรวจสอบเมื่อ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                มีบัตรแบบคิวชูตอนเหนือ 2 วันจำหน่ายด้วย ดูราคาได้ที่เว็บไซต์ทางการ ส่วนราคาจำหน่ายบัตรบน Klook เป็นไปตามที่ Klook กำหนด
              </>
            ),
          },
        },
        {
          label: "พื้นที่ใช้งาน",
          title: "ใช้ SUNQ Pass ที่ไหนได้บ้าง",
          stay22: "hakata",
          body: (
            <p className={styles.bodyText}>
              บัตรคิวชูตอนเหนือใช้ได้ในจังหวัดฟุกุโอกะ ซางะ นางาซากิ โออิตะ และคุมาโมโตะ รวมถึงชิโมโนเซกิ ส่วนบัตรคิวชูตอนใต้ใช้ได้ในจังหวัดคุมาโมโตะ มิยาซากิ และคาโกชิมะ จุดจอดรับผู้โดยสารบางแห่งของรถบัสทางไกลในจังหวัดคุมาโมโตะ (ฮิโตโยชิ ยัตสึชิโระ ยามาโตะโจ) อยู่นอกพื้นที่ที่ใช้บัตรคิวชูตอนเหนือได้ และไม่สามารถใช้บัตรคิวชูตอนใต้กับเส้นทางที่ผ่านอาโสะและคุโรกาวะออนเซ็นได้ ไม่สามารถใช้ SUNQ Pass ทุกประเภทกับรถบัสทางไกลฟุกุโอกะ–นางาโตะ/ฮางิ และรถบัสกลางคืนฟุกุโอกะ–คาโกชิมะได้ รถบัสทางไกลบางเส้นทางต้อง
              <a href={RESERVE} target="_blank" rel="noopener" style={linkStyle}>จองที่นั่ง</a>
            </p>
          ),
          ctas: [{ href: PASS_URL, label: "ซื้อ SUNQ Pass บน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "กิจกรรมสำหรับทริปเที่ยวคิวชู",
        intro: "กิจกรรมและสถานที่ท่องเที่ยวที่เหมาะกับทริปเที่ยวคิวชูตอนเหนือด้วยรถบัส",
        tours: [
          withKlookLocale(huisTenBoschTicket, LOCALE, {
            title: "ตั๋วเข้าเฮาส์เทนบอช (1DAY Passport)",
            desc: "สามารถเข้าสวนสนุกเฮาส์เทนบอชในนางาซากิและเล่นเครื่องเล่นได้ตลอดทั้งวัน แสดงตั๋วบนมือถือเพื่อสแกนที่ประตูทางเข้า",
          }),
          withKlookLocale(gunkanjimaCruiseTour, LOCALE, {
            title: "ทัวร์ล่องเรือและขึ้นเกาะกุงกันจิมะ (Battleship Island) ในนางาซากิ",
            desc: "เรือสำหรับไปขึ้นเกาะ ออกจากท่าเรือโทกิวะในนางาซากิ เช็กอินที่ Gunkanjima Digital Museum ก่อนเรือออก",
          }),
          withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
            title: "ทัวร์คิวชู 1 วัน: รถไฟ Yufuin no Mori ยูฟุอิน วัดเนียวอิรินจิ (Nyoirinji) ดาไซฟุ และบ่อนรกเบปปุ",
            desc: "ทัวร์แบบกลุ่มระยะเวลา 10.5 ชั่วโมง ออกเดินทางจากฟุกุโอกะ โปรแกรมทัวร์แบบหนึ่งรวมการเข้าชมบ่อนรก Umi Jigoku และการนั่งรถไฟ Yufuin no Mori ส่วนโปรแกรมทัวร์อีกแบบรวมบัตรเข้าชม Umi Jigoku และ Kamado Jigoku",
          }),
          withKlookLocale(kumamotoCastleTakachihoTour, LOCALE, {
            title: "ทัวร์ 1 วันจากฟุกุโอกะ: ปราสาทคุมาโมโตะ ซากุระโนะบาบะ โจไซเอ็น และช่องเขาทาคาจิโฮ",
            desc: "ทัวร์ 10.5 ชั่วโมงจากฟุกุโอกะ มีไกด์ภาษาจีนและภาษาอังกฤษ หน้ารายละเอียดทัวร์บน Klook ในภาษาอื่นระบุว่ามีรถไฟทาคาจิโฮและศาลเจ้าอามาโนะอิวาโตะด้วย จึงควรตรวจสอบสถานที่ที่รวมอยู่ในโปรแกรมทัวร์ก่อนจอง",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          ถ้าอยากเดินทางด้วยรถไฟ ลองเปรียบเทียบ SUNQ Pass กับ{" "}
          <Link href="/th/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass</Link> สำหรับการวางแผนเส้นทางและระยะเวลาเดินทาง ดู
          <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคิวชู 5 วัน (ภาษาอังกฤษ)</Link>{" "}
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวฟุกุโอกะ 2 วัน (ภาษาอังกฤษ)</Link> และ
          <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>คู่มือเที่ยวยูฟุอินและเบปปุ 1 วัน (ภาษาอังกฤษ)</Link>
          {" "}หากมีเวลาเที่ยวฟุกุโอกะและพื้นที่ใกล้เคียงเพียง 1 วัน ลองเทียบ <Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>Fukuoka Tourist City Pass (ภาษาอังกฤษ)</Link> (¥2,500 หรือ ¥2,800 สำหรับแบบที่ครอบคลุมดาไซฟุด้วย) กับ<Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={linkStyle}>บัตรดาไซฟุและยานางาวะ (ภาษาอังกฤษ)</Link> (¥3,620 รวมล่องเรือยานางาวะ)
          {" "}สวนสนุก <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>Sanrio Harmonyland (ภาษาอังกฤษ)</Link> ในจังหวัดโออิตะ จำหน่ายบัตร Day Passport ราคา ¥3,600 หรือ ¥4,200 และในเดือนธันวาคมปิดบางวันพุธและวันพฤหัสบดี
        </p>
      }
      faq={[
        {
          q: "SUNQ Pass ราคาเท่าไร",
          a: `บัตรดิจิทัลแบบทั่วคิวชูราคา ¥12,000 (3 วัน) และ ¥15,000 (4 วัน) แบบคิวชูตอนเหนือราคา ¥10,000 (3 วัน) และแบบคิวชูตอนใต้ราคา ¥8,500 (3 วัน) ส่วนบัตรแบบกระดาษมีราคาสูงกว่า ¥1,500–¥2,000 ตรวจสอบข้อมูลจาก SUNQ PASS เมื่อ ${CHECKED}`,
        },
        {
          q: "SUNQ Pass ใช้ขึ้นรถไฟได้ไหม",
          a: "ไม่ได้ ใช้กับรถบัสทางไกล รถบัสประจำทาง และเรือเฟอร์รีบางเส้นทางได้ ถ้าจะขึ้นรถไฟ JR ต้องใช้ JR Kyushu Rail Pass หรือตั๋วรถไฟปกติ",
        },
        {
          q: "SUNQ Pass แบบดิจิทัลกับแบบกระดาษต่างกันอย่างไร",
          a: "บัตรดิจิทัลแบบ 3 วัน สามารถเลือกใช้วันใดก็ได้ 3 วันภายในระยะเวลา 5 วันนับจากวันแรกที่ใช้ (บัตรแบบ 4 วัน สามารถเลือกใช้วันใดก็ได้ 4 วันภายในระยะเวลา 7 วัน) และราคาถูกกว่า ส่วนบัตรแบบกระดาษต้องใช้ติดต่อกันตามจำนวนวันที่กำหนด",
        },
        {
          q: "ใช้ SUNQ Pass ต้องจองที่นั่งไหม",
          a: "ต้องจองที่นั่งเฉพาะรถบัสทางไกลบางเส้นทาง เว็บไซต์ SUNQ Pass มีลิงก์สำหรับจองที่นั่งออนไลน์ในเส้นทางที่ต้องจองล่วงหน้า",
        },
        {
          q: "รถบัสสายไหนใช้ SUNQ Pass ไม่ได้",
          a: "ไม่สามารถใช้ SUNQ Pass ทุกประเภทกับรถบัสทางไกลฟุกุโอกะ–นางาโตะ/ฮางิ และรถบัสกลางคืนฟุกุโอกะ–คาโกชิมะได้",
        },
      ]}
      related={[
        { href: "/th/guides/transport/jr-kyushu-rail-pass", title: "JR Kyushu Rail Pass 2026: ราคาทุกแบบ" },
        { href: "/guides/attractions/kyushu-5-day-itinerary", title: "แผนเที่ยวคิวชู 5 วัน (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "แผนเที่ยวฟุกุโอกะ 2 วัน (ภาษาอังกฤษ)" },
        { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "เที่ยวยูฟุอินและเบปปุ 1 วัน (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "เที่ยวคิวชูด้วยรถบัส",
        desc: "เดินทางทั่วคิวชูด้วยรถบัสทางไกลและรถบัสประจำทางได้ไม่จำกัดเที่ยวด้วย SUNQ Pass",
        label: "ดู SUNQ Pass →",
      }}
    />
  );
}
