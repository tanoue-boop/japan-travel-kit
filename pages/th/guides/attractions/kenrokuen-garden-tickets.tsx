import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { vasaraKimonoKanazawa, shirakawagoGokayamaKanazawaBusTour } from "../../../../lib/klook-links";
import { kenrokuenGardenTicket, jrHokurikuAreaPass } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/kenrokuen-garden-tickets) as of 2026-12-01
// (task jtk-20261201-TR03): same answer, stats, two sections, table, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// the prefecture's own page (shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html) on
// 28 Nov 2026; nothing is added. Title term: สวนเคนโรคุเอ็น — the Thai spelling Thai results
// use for the garden next to "ค่าเข้า" / "ค่าเข้าชม".
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/kenrokuen-garden-tickets";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html";
const HOURS = "https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html";
const TICKET_URL = klookFor(kenrokuenGardenTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ThKenrokuenGardenTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="ค่าเข้าสวนเคนโรคุเอ็น"
      title="สวนเคนโรคุเอ็น ค่าเข้า 2026: เวลาเปิด เข้าฟรี"
      description="ค่าเข้าสวนเคนโรคุเอ็น ผู้ใหญ่ ¥320 อายุ 6–17 ปี ¥100 ช่วงกลางเดือนตุลาคมถึงกุมภาพันธ์เปิด 8:00–17:00 น. มีช่วงเช้าตรู่และวันที่เข้าฟรี"
      h1="สวนเคนโรคุเอ็น ค่าเข้า 2026: ราคา เวลาเปิด และช่วงที่เข้าฟรี"
      subtitle="ค่าเข้าชมสวนชื่อดังของคานาซาวะ เวลาเปิดช่วงฤดูหนาว และช่วงเช้าตรู่กับวันหยุดที่เข้าชมได้ฟรี"
      badges={[`ตรวจสอบเมื่อ ${CHECKED}`, "ผู้ใหญ่ ¥320", "เปิดทุกวัน"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>ค่าเข้าสวนเคนโรคุเอ็นสำหรับผู้ใหญ่ (อายุ 18 ปีขึ้นไป) คือ ¥320</strong> และอายุ 6–17 ปี ¥100 ผู้ที่อายุ 65 ปีขึ้นไปเข้าฟรีเมื่อแสดงบัตรที่ระบุอายุ และมีบางวันที่ทุกคนเข้าฟรี เช่น 31 ธันวาคมถึง 3 มกราคม
          </p>
          <p className={styles.bodyText}>
            ตั้งแต่ 16 ตุลาคมถึงสิ้นเดือนกุมภาพันธ์ สวนเปิด <strong>8:00–17:00 น.</strong> ทุกวัน (เข้าได้ถึง 16:30 น.) ในช่วงนี้ยังเดินเข้าฟรีได้ตั้งแต่ 6:00 น. ผ่านประตู 2 แห่งก่อนเวลาเปิดแบบเสียค่าเข้า Klook มีบัตรเข้าชมจำหน่าย ข้อมูลสวนเคนโรคุเอ็นตรวจสอบเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรเข้าชมสวนเคนโรคุเอ็นใน Klook →" }}
      stats={[
        { label: "ผู้ใหญ่ (18 ปีขึ้นไป)", value: "¥320" },
        { label: "อายุ 6–17 ปี", value: "¥100" },
        { label: "เวลาเปิดฤดูหนาว", value: "8:00–17:00" },
        { label: "เข้าช่วงเช้าตรู่", value: "ฟรี" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ค่าเข้าไม่แพง การซื้อบัตรไว้ก่อนจึงช่วยหลัก ๆ ในเรื่องไม่ต้องต่อคิวซื้อบัตร ส่วนคนที่ตื่นเช้าสามารถชมสวนได้ฟรีก่อน 7:45 น.
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "ค่าเข้าสวนเคนโรคุเอ็นเท่าไร",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ราคากลุ่มคือผู้ใหญ่ ¥250 และเด็ก ¥80 วันที่เข้าฟรีได้แก่ สัปดาห์ซากุระบาน เทศกาลฮยากุมังโงกุ 14–16 สิงหาคม 3 พฤศจิกายน และ 31 ธันวาคมถึง 3 มกราคม ร้านน้ำชาชิกุเระเท (Shigure-tei) เก็บค่าบริการแยกต่างหาก
            </p>
          ),
          table: {
            head: ["ประเภทผู้เข้าชม", "ราคา"],
            rows: [
              ["ผู้ใหญ่ (18 ปีขึ้นไป)", "¥320"],
              ["เด็ก (6–17 ปี)", "¥100"],
              ["กลุ่ม ผู้ใหญ่", "¥250"],
              ["กลุ่ม เด็ก", "¥80"],
              ["อายุ 65 ปีขึ้นไป (แสดงบัตร)", "ฟรี"],
            ],
            note: (
              <>
                ราคาทางการ ตรวจสอบเมื่อ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                ทุกคนเข้าฟรีในวันที่กำหนดและในช่วงเข้าชมเช้าตรู่ บัตรของ Klook ขายในราคาที่ Klook กำหนดเอง
              </>
            ),
          },
        },
        {
          label: "เวลาเปิดและทางเข้า",
          title: "สวนเคนโรคุเอ็นเปิดกี่โมง",
          body: (
            <p className={styles.bodyText}>
              ตั้งแต่ 16 ตุลาคมถึงสิ้นเดือนกุมภาพันธ์ เปิด 8:00–17:00 น. (เข้าได้ถึง 16:30 น.) ตั้งแต่ 1 มีนาคมถึง 15 ตุลาคม เปิด 7:00–18:00 น. (เข้าได้ถึง 17:30 น.) เปิดทุกวัน ตั้งแต่ 1 พฤศจิกายนถึงสิ้นเดือนกุมภาพันธ์ เข้าฟรีช่วงเช้าตรู่ได้เวลา 6:00–7:45 น. (เข้าได้ถึง 7:30 น.) ผ่านประตูเร็นจิมง (Renchimon) และประตูซุยชินซากะ (Zuishinzaka) เท่านั้น{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองบัตรสวนเคนโรคุเอ็นใน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "เที่ยวต่อในทริปเดียวกัน: คานาซาวะและชิราคาวาโกะ",
        intro: "สวนอยู่กลางเมืองคานาซาวะ จึงเที่ยวต่อกับรายการเหล่านี้ได้สะดวก",
        tours: [
          withKlookLocale(vasaraKimonoKanazawa, LOCALE, {
            title: "เช่ากิโมโน VASARA คานาซาวะ",
            desc: "เช่ากิโมโนหรือยูกาตะ 1 วัน มีสาขาใกล้ปราสาทคานาซาวะและสวนเคนโรคุเอ็น จึงใส่เดินชมสวนและร้านน้ำชาได้",
          }),
          withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
            title: "ทัวร์รถบัสชิราคาวาโกะ โกคายามะ และฮิดะทาคายามะ จากคานาซาวะ",
            desc: "ทัวร์ออกจากคานาซาวะที่แวะหมู่บ้านโกคายามะ นอกเหนือจากชิราคาวาโกะและย่านเมืองเก่าทาคายามะ",
          }),
          withKlookLocale(jrHokurikuAreaPass, LOCALE, {
            title: "JR Hokuriku Area Pass (4 วัน)",
            desc: "นั่งชินคันเซ็นโฮคุริกุแบบไม่ระบุที่นั่งระหว่างสึรุงะถึงคุโรเบะอุนาซึกิอนเซ็น และรถไฟ JR ในฟุกุอิ อิชิกาวะ และโทยามะได้ 4 วัน",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          ถ้าต้องการแผนการเดินทางแบบเต็ม ดู{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคานาซาวะ 2 วัน (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>โตเกียวไปคานาซาวะโดยรถไฟ (ภาษาอังกฤษ)</Link> ถ้าจะเที่ยวหนึ่งวันในฤดูหนาว{" "}
          <Link href="/th/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>งานชมไฟประดับชิราคาวาโกะฤดูหนาว</Link> อยู่ห่างออกไปแค่นั่งรถบัส ส่วน{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>ทัวร์ 1 วันชิราคาวาโกะและทาคายามะ (ภาษาอังกฤษ)</Link> จากคานาซาวะใช้เวลา 8–10 ชั่วโมง พร้อมไกด์ภาษาอังกฤษ และ{" "}
          <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>Hokuriku Area Pass (ภาษาอังกฤษ)</Link> ใช้นั่งรถไฟในภูมิภาคนี้ได้
        </p>
      }
      faq={[
        {
          q: "ค่าเข้าสวนเคนโรคุเอ็นเท่าไร",
          a: `ผู้ใหญ่ (18 ปีขึ้นไป) ¥320 อายุ 6–17 ปี ¥100 ผู้ที่อายุ 65 ปีขึ้นไปเข้าฟรีเมื่อแสดงบัตร ตรวจสอบเมื่อ ${CHECKED}`,
        },
        {
          q: "เวลาเปิดช่วงฤดูหนาวคือกี่โมง",
          a: "ตั้งแต่ 16 ตุลาคมถึงสิ้นเดือนกุมภาพันธ์ เปิด 8:00 ถึง 17:00 น. เข้าได้ถึง 16:30 น.",
        },
        {
          q: "เข้าฟรีได้ไหม",
          a: "ได้ ในช่วงเข้าชมเช้าตรู่ (6:00 ถึง 7:45 น. ตั้งแต่พฤศจิกายนถึงกุมภาพันธ์ ผ่านประตูเร็นจิมงและประตูซุยชินซากะ) และในวันที่เข้าฟรี เช่น 31 ธันวาคมถึง 3 มกราคม",
        },
        {
          q: "เปิดทุกวันไหม",
          a: "เปิดทุกวัน มีเพียงร้านน้ำชาชิกุเระเทที่ปิดช่วงปีใหม่",
        },
        {
          q: "มีบัตรรวมไหม",
          a: "มี ทางสวนระบุบัตรรวม เช่น บัตร Kenrokuen Plus One",
        },
      ]}
      related={[
        { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "แผนเที่ยวคานาซาวะ 2 วัน (ภาษาอังกฤษ)" },
        { href: "/guides/transport/tokyo-to-kanazawa", title: "โตเกียวไปคานาซาวะ (ภาษาอังกฤษ)" },
        { href: "/th/guides/attractions/shirakawago-winter-light-up", title: "ชมไฟประดับชิราคาวาโกะฤดูหนาว" },
        { href: "/guides/transport/hokuriku-area-pass", title: "Hokuriku Area Pass (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "สวนชื่อดังของคานาซาวะ",
        desc: "บัตรเข้าชมสวนเคนโรคุเอ็น",
        label: "ดูบัตรเข้าชมสวนเคนโรคุเอ็น →",
      }}
    />
  );
}
