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
      subtitle="บัตรโดยสารรถบัสและเรือเฟอร์รี่แบบไม่จำกัดเที่ยวในคิวชูและชิโมโนเซกิ: บัตร 5 แบบ ราคาแบบดิจิทัลเทียบกับแบบกระดาษ และเส้นทางที่ใช้ไม่ได้"
      badges={[`ตรวจสอบข้อมูลเมื่อวันที่ ${CHECKED}`, "เริ่มต้น ¥8,500", "คิวชู"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            SUNQ Pass ใช้ขึ้นรถบัสได้ไม่จำกัดเที่ยวบนเส้นทางประมาณ 2,400 เส้นทาง ได้แก่ <strong>รถบัสทางด่วน รถบัสประจำทาง และเรือเฟอร์รี่บางเส้นทาง</strong> ใน 7 จังหวัดของคิวชูและพื้นที่รอบชิโมโนเซกิ บัตรแบบดิจิทัลราคา <strong>¥12,000 สำหรับคิวชูทั้งหมด (3 วัน)</strong> ¥15,000 สำหรับคิวชูทั้งหมด (4 วัน) ¥10,000 สำหรับคิวชูตอนเหนือ (3 วัน) และ ¥8,500 สำหรับคิวชูตอนใต้ (3 วัน) ส่วนบัตรแบบกระดาษแพงกว่า ¥1,500–¥2,000
          </p>
          <p className={styles.bodyText}>
            บัตรดิจิทัล 3 วันใช้ได้ <strong>3 วันใดก็ได้ภายใน 5 วัน</strong> (บัตร 4 วันใช้ได้ 4 วันใดก็ได้ภายใน 7 วัน) ส่วนบัตรกระดาษต้องใช้ในวันติดต่อกัน รถบัสทางด่วนบางเส้นทางต้องจองที่นั่ง และ Klook ก็มีขาย SUNQ Pass เช่นกัน ตรวจสอบข้อมูลจากคณะกรรมการ SUNQ PASS เมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "ดู SUNQ Pass บน Klook →" }}
      stats={[
        { label: "คิวชูทั้งหมด 3 วัน (ดิจิทัล)", value: "¥12,000" },
        { label: "คิวชูทั้งหมด 4 วัน (ดิจิทัล)", value: "¥15,000" },
        { label: "คิวชูตอนเหนือ 3 วัน (ดิจิทัล)", value: "¥10,000" },
        { label: "คิวชูตอนใต้ 3 วัน (ดิจิทัล)", value: "¥8,500" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> บัตรคิวชูตอนเหนือใช้ได้ในฟุกุโอกะ นางาซากิ ซางะ โออิตะ และคุมาโมโตะ ซึ่งเพียงพอสำหรับเที่ยวฟุกุโอกะ ยูฟุอิน เบปปุ และนางาซากิ เลือกบัตรคิวชูทั้งหมดเฉพาะเมื่อจะไปคาโกชิมะหรือมิยาซากิด้วย SUNQ Pass ใช้กับรถบัส ใช้กับรถไฟ JR ไม่ได้ ถ้าจะนั่ง
          <Link href="/th/guides/transport/yufuin-no-mori-train" style={linkStyle}>รถไฟยูฟุอินโนะโมริ</Link>
          จากฮากาตะต้องใช้ตั๋ว JR หรือ Rail Pass ส่วน
          <Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>ทัวร์เกาะกุนกันจิมะ (ภาษาอังกฤษ)</Link>
          ที่นางาซากิต้องจองแยกต่างหาก
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "SUNQ Pass ราคาเท่าไร",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              บัตรแบบดิจิทัลซื้อผ่านสมาร์ทโฟน ส่วนบัตรแบบกระดาษขายที่เคาน์เตอร์ของบริษัทรถบัสและบริษัทท่องเที่ยวที่กำหนด บัตรคิวชูตอนเหนือและบัตรคิวชูทั้งหมดใช้ที่ชิโมโนเซกิในจังหวัดยามางุจิได้ด้วย
            </p>
          ),
          table: {
            head: ["บัตร", "ดิจิทัล", "กระดาษ"],
            rows: [
              ["คิวชูทั้งหมด + ชิโมโนเซกิ 3 วัน", "¥12,000 (3 วันใดก็ได้ภายใน 5 วัน)", "¥14,000 (3 วันติดต่อกัน)"],
              ["คิวชูทั้งหมด + ชิโมโนเซกิ 4 วัน", "¥15,000 (4 วันใดก็ได้ภายใน 7 วัน)", "¥17,000 (4 วันติดต่อกัน)"],
              ["คิวชูตอนเหนือ + ชิโมโนเซกิ 3 วัน", "¥10,000 (3 วันใดก็ได้ภายใน 5 วัน)", "¥12,000 (3 วันติดต่อกัน)"],
              ["คิวชูตอนใต้ 3 วัน", "¥8,500 (3 วันใดก็ได้ภายใน 5 วัน)", "¥10,000 (3 วันติดต่อกัน)"],
            ],
            note: (
              <>
                ราคา SUNQ PASS รวมภาษีแล้ว ตรวจสอบเมื่อ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                มีบัตรคิวชูตอนเหนือ 2 วันขายด้วย ดูราคาได้ที่เว็บไซต์ทางการ ส่วน Klook ขายบัตรนี้ในราคาที่ Klook กำหนดเอง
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
              บัตรคิวชูตอนเหนือใช้ได้ในจังหวัดฟุกุโอกะ ซางะ นางาซากิ โออิตะ และคุมาโมโตะ รวมถึงชิโมโนเซกิ ส่วนบัตรคิวชูตอนใต้ใช้ได้ในจังหวัดคุมาโมโตะ มิยาซากิ และคาโกชิมะ จุดขึ้นรถบางแห่งในจังหวัดคุมาโมโตะบนเส้นทางระยะไกล (ฮิโตโยชิ ยัตสึชิโระ ยามาโตะโจ) อยู่นอกพื้นที่ของบัตรคิวชูตอนเหนือ และเส้นทางที่ผ่านอาโสะและคุโรกาวะออนเซ็นใช้บัตรคิวชูตอนใต้ไม่ได้ SUNQ Pass ทุกแบบใช้กับรถบัสทางด่วนฟุกุโอกะ–นางาโตะ/ฮางิ และรถบัสกลางคืนฟุกุโอกะ–คาโกชิมะไม่ได้ รถบัสทางด่วนบางเส้นทางต้อง
              <a href={RESERVE} target="_blank" rel="noopener" style={linkStyle}>จองที่นั่ง</a>
            </p>
          ),
          ctas: [{ href: PASS_URL, label: "ซื้อ SUNQ Pass บน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "ทริปเดียวกัน: คิวชู",
        intro: "รายการจองที่เหมาะกับการเที่ยวคิวชูตอนเหนือด้วยรถบัส",
        tours: [
          withKlookLocale(huisTenBoschTicket, LOCALE, {
            title: "ตั๋วเข้าเฮาส์เทนบอช (1DAY Passport)",
            desc: "เข้าสวนและเล่นเครื่องเล่นได้ทั้งวันที่เฮาส์เทนบอชในนางาซากิ สแกนจากโทรศัพท์ที่ประตูทางเข้า",
          }),
          withKlookLocale(gunkanjimaCruiseTour, LOCALE, {
            title: "ล่องเรือขึ้นเกาะกุนกันจิมะ (Battleship Island) นางาซากิ",
            desc: "เรือขึ้นเกาะจากท่าเรือโทกิวะในนางาซากิ เช็กอินที่ Gunkanjima Digital Museum ก่อนออกเรือ",
          }),
          withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
            title: "ทัวร์คิวชู 1 วัน: รถไฟ Yufuin no Mori ยูฟุอิน วัดเนียวรินจิ ดาไซฟุ และบ่อนรกเบปปุ",
            desc: "ทัวร์แบบกลุ่ม 10.5 ชั่วโมงจากฟุกุโอกะ แผนการเดินทางหนึ่งรวมการเข้าชมบ่อนรก Umi Jigoku และการนั่งรถไฟ Yufuin no Mori อีกเส้นทางมีตั๋ว Umi Jigoku และ Kamado Jigoku",
          }),
          withKlookLocale(kumamotoCastleTakachihoTour, LOCALE, {
            title: "ทัวร์ 1 วันจากฟุกุโอกะ: ปราสาทคุมาโมโตะ โจไซเอ็ง และหุบเขาทาคาจิโฮ",
            desc: "ทัวร์ 10.5 ชั่วโมงจากฟุกุโอกะ มีไกด์ภาษาจีนและภาษาอังกฤษ เว็บไซต์ Klook ภาษาอื่นระบุรถไฟทาคาจิโฮและศาลเจ้าอามาโนะอิวาโตะด้วย จึงควรตรวจสอบจุดแวะก่อนจอง",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          ถ้าอยากเดินทางด้วยรถไฟ ลองเทียบกับ{" "}
          <Link href="/th/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR Kyushu Rail Pass</Link> ส่วนเส้นทางและจำนวนวัน ดู
          <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคิวชู 5 วัน (ภาษาอังกฤษ)</Link>{" "}
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวฟุกุโอกะ 2 วัน (ภาษาอังกฤษ)</Link> และ
          <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>คู่มือเที่ยวยูฟุอินและเบปปุ 1 วัน (ภาษาอังกฤษ)</Link>
          {" "}ถ้าเที่ยวในฟุกุโอกะและรอบ ๆ เพียง 1 วัน ลองเทียบ <Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>Fukuoka Tourist City Pass (ภาษาอังกฤษ)</Link> (¥2,500 หรือ ¥2,800 รวมดาไซฟุ) กับ<Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={linkStyle}>บัตรดาไซฟุและยานางาวะ (ภาษาอังกฤษ)</Link> (¥3,620 รวมล่องเรือยานางาวะ)
          {" "}ที่โออิตะ <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>Sanrio Harmonyland (ภาษาอังกฤษ)</Link> ขาย Day Passport ราคา ¥3,600 หรือ ¥4,200 และในเดือนธันวาคมปิดบางวันพุธและวันพฤหัสบดี
        </p>
      }
      faq={[
        {
          q: "SUNQ Pass ราคาเท่าไร",
          a: `บัตรดิจิทัล: คิวชูทั้งหมด ¥12,000 สำหรับ 3 วัน หรือ ¥15,000 สำหรับ 4 วัน คิวชูตอนเหนือ ¥10,000 และคิวชูตอนใต้ ¥8,500 สำหรับ 3 วัน บัตรกระดาษแพงกว่า ¥1,500–¥2,000 ตรวจสอบข้อมูลจาก SUNQ PASS เมื่อ ${CHECKED}`,
        },
        {
          q: "SUNQ Pass ใช้ขึ้นรถไฟได้ไหม",
          a: "ไม่ได้ ใช้กับรถบัสทางด่วน รถบัสประจำทาง และเรือเฟอร์รี่บางเส้นทางได้ ถ้าจะขึ้นรถไฟ JR ต้องใช้ JR Kyushu Rail Pass หรือตั๋วปกติ",
        },
        {
          q: "SUNQ Pass แบบดิจิทัลกับแบบกระดาษต่างกันอย่างไร",
          a: "บัตรดิจิทัล 3 วันใช้ได้ 3 วันใดก็ได้ภายใน 5 วันนับจากวันแรกที่ใช้ (บัตร 4 วันใช้ได้ 4 วันใดก็ได้ภายใน 7 วัน) และราคาถูกกว่า ส่วนบัตรกระดาษต้องใช้ในวันติดต่อกัน",
        },
        {
          q: "ใช้ SUNQ Pass ต้องจองที่นั่งไหม",
          a: "ต้องจองเฉพาะรถบัสทางด่วนบางเส้นทาง เว็บไซต์ SUNQ Pass มีลิงก์ไปยังบริการจองที่นั่งออนไลน์ของเส้นทางเหล่านั้น",
        },
        {
          q: "รถบัสสายไหนใช้ SUNQ Pass ไม่ได้",
          a: "SUNQ Pass ทุกแบบใช้กับรถบัสทางด่วนฟุกุโอกะ–นางาโตะ/ฮางิ และรถบัสกลางคืนฟุกุโอกะ–คาโกชิมะไม่ได้",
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
        desc: "ขึ้นรถบัสทางด่วนและรถบัสประจำทางทั่วคิวชูได้ไม่จำกัดเที่ยวด้วย SUNQ Pass",
        label: "ดู SUNQ Pass →",
      }}
    />
  );
}
