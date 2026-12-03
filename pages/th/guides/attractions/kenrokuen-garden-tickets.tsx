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
            <strong>ค่าเข้าชมสวนเคนโรคุเอ็นสำหรับผู้ใหญ่ (อายุ 18 ปีขึ้นไป) อยู่ที่ ¥320</strong> และสำหรับผู้ที่มีอายุ 6–17 ปี อยู่ที่ ¥100 ผู้ที่มีอายุ 65 ปีขึ้นไปเข้าชมฟรีเมื่อแสดงบัตรที่ระบุอายุ และมีบางวันที่ทุกคนเข้าฟรี เช่น 31 ธันวาคมถึง 3 มกราคม
          </p>
          <p className={styles.bodyText}>
            ตั้งแต่ 16 ตุลาคมถึงสิ้นเดือนกุมภาพันธ์ สวนเปิด <strong>8:00–17:00 น.</strong> ทุกวัน (เข้าได้ถึง 16:30 น.) ในช่วงนี้ยังเข้าชมฟรีได้ตั้งแต่เวลา 6:00 น. ผ่านประตู 2 แห่ง ก่อนเวลาเปิดให้เข้าชมแบบเสียค่าเข้าชม Klook มีบัตรเข้าชมจำหน่าย ข้อมูลสวนเคนโรคุเอ็นตรวจสอบเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "ดูบัตรเข้าชมสวนเคนโรคุเอ็นบน Klook →" }}
      stats={[
        { label: "ผู้ใหญ่ (18 ปีขึ้นไป)", value: "¥320" },
        { label: "อายุ 6–17 ปี", value: "¥100" },
        { label: "เวลาเปิดฤดูหนาว", value: "8:00–17:00" },
        { label: "เข้าช่วงเช้าตรู่", value: "ฟรี" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> ค่าเข้าไม่แพง ประโยชน์หลักของการซื้อบัตรล่วงหน้าคือไม่ต้องต่อคิวซื้อบัตร ส่วนผู้ที่มาถึงแต่เช้าสามารถเข้าชมสวนได้ฟรีก่อนเวลา 7:45 น.
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "ค่าเข้าชมสวนเคนโรคุเอ็นเท่าไร",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ค่าเข้าชมสำหรับหมู่คณะอยู่ที่ ¥250 สำหรับผู้ใหญ่ และ ¥80 สำหรับเด็ก ช่วงที่เปิดให้เข้าชมฟรี ได้แก่ สัปดาห์ที่ดอกซากุระบาน เทศกาลฮยากุมังโงกุ 14–16 สิงหาคม 3 พฤศจิกายน และ 31 ธันวาคมถึง 3 มกราคม ร้านน้ำชาชิกุเระเท (Shigure-tei) มีค่าบริการแยกต่างหาก
            </p>
          ),
          table: {
            head: ["ประเภทผู้เข้าชม", "ราคา"],
            rows: [
              ["ผู้ใหญ่ (18 ปีขึ้นไป)", "¥320"],
              ["เด็ก (6–17 ปี)", "¥100"],
              ["ผู้ใหญ่ (หมู่คณะ)", "¥250"],
              ["เด็ก (หมู่คณะ)", "¥80"],
              ["อายุ 65 ปีขึ้นไป (แสดงบัตร)", "ฟรี"],
            ],
            note: (
              <>
                ราคาทางการ ตรวจสอบเมื่อ {CHECKED}{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>แหล่งข้อมูลทางการ</a>{" "}
                ผู้เข้าชมทุกคนเข้าชมฟรีได้ในวันที่กำหนดและในช่วงเช้าตรู่ ราคาบัตรเข้าชมบน Klook เป็นไปตามที่ Klook กำหนด
              </>
            ),
          },
        },
        {
          label: "เวลาเปิดทำการและทางเข้าสวน",
          title: "สวนเคนโรคุเอ็นเปิดกี่โมง",
          body: (
            <p className={styles.bodyText}>
              ตั้งแต่ 16 ตุลาคมถึงสิ้นเดือนกุมภาพันธ์ เปิด 8:00–17:00 น. (เข้าได้ถึง 16:30 น.) ตั้งแต่ 1 มีนาคมถึง 15 ตุลาคม เปิด 7:00–18:00 น. (เข้าได้ถึง 17:30 น.) เปิดทุกวัน ตั้งแต่ 1 พฤศจิกายนถึงสิ้นเดือนกุมภาพันธ์ สามารถเข้าชมฟรีในช่วงเช้าตรู่ได้ระหว่างเวลา 6:00–7:45 น. (เข้าได้ถึง 7:30 น.) ผ่านประตูเร็นจิมง (Renchimon) และประตูซุยชินซากะ (Zuishinzaka) เท่านั้น{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>ปฏิทินทางการ</a>
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "จองบัตรเข้าชมสวนเคนโรคุเอ็นผ่าน Klook →" }],
        },
      ]}
      sameDay={{
        heading: "เที่ยวต่อในทริปเดียวกัน: คานาซาวะและชิราคาวาโกะ",
        intro: "สวนตั้งอยู่ใจกลางเมืองคานาซาวะ จึงเที่ยวต่อกับกิจกรรมต่อไปนี้ได้สะดวก",
        tours: [
          withKlookLocale(vasaraKimonoKanazawa, LOCALE, {
            title: "เช่ากิโมโน VASARA คานาซาวะ",
            desc: "เช่ากิโมโนหรือยูกาตะ 1 วัน มีสาขาใกล้ปราสาทคานาซาวะและสวนเคนโรคุเอ็น จึงสามารถสวมกิโมโนเดินชมสวนและแวะร้านน้ำชาได้",
          }),
          withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
            title: "ทัวร์รถบัสจากคานาซาวะไปชิราคาวาโกะ โกคายามะ และฮิดะทาคายามะ",
            desc: "ทัวร์ที่ออกเดินทางจากคานาซาวะ โดยแวะหมู่บ้านโกคายามะ นอกเหนือจากชิราคาวาโกะและย่านเมืองเก่าทาคายามะ",
          }),
          withKlookLocale(jrHokurikuAreaPass, LOCALE, {
            title: "JR Hokuriku Area Pass (4 วัน)",
            desc: "นั่งชินคันเซ็นโฮคุริกุแบบไม่ระบุที่นั่งระหว่างสึรุงะถึงคุโรเบะอุนาซึกิออนเซ็น และรถไฟ JR ในฟุกุอิ อิชิกาวะ และโทยามะได้ 4 วัน",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          หากต้องการแผนการเดินทางแบบละเอียด ดู{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวคานาซาวะ 2 วัน (ภาษาอังกฤษ)</Link> และ{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>โตเกียวไปคานาซาวะโดยรถไฟ (ภาษาอังกฤษ)</Link> หากต้องการเที่ยวแบบไปเช้าเย็นกลับในช่วงฤดูหนาว เดินทางไป{" "}
          <Link href="/th/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>งานชมไฟประดับฤดูหนาวที่ชิราคาวาโกะ</Link>ได้ด้วยรถบัส ส่วน{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>ทัวร์ 1 วันชิราคาวาโกะและทาคายามะ (ภาษาอังกฤษ)</Link> จากคานาซาวะใช้เวลา 8–10 ชั่วโมง พร้อมไกด์ที่พูดภาษาอังกฤษ และ{" "}
          ใช้ <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>Hokuriku Area Pass (ภาษาอังกฤษ)</Link> เดินทางด้วยรถไฟในภูมิภาคนี้ได้
        </p>
      }
      faq={[
        {
          q: "ค่าเข้าชมสวนเคนโรคุเอ็นเท่าไร",
          a: `ผู้ใหญ่ (18 ปีขึ้นไป) ¥320 อายุ 6–17 ปี ¥100 ผู้ที่อายุ 65 ปีขึ้นไปเข้าฟรีเมื่อแสดงบัตร ตรวจสอบเมื่อ ${CHECKED}`,
        },
        {
          q: "ในช่วงฤดูหนาว สวนเปิดกี่โมง",
          a: "ตั้งแต่ 16 ตุลาคมถึงสิ้นเดือนกุมภาพันธ์ เปิด 8:00 ถึง 17:00 น. เข้าได้ถึง 16:30 น.",
        },
        {
          q: "เข้าฟรีได้ไหม",
          a: "ได้ ในช่วงเข้าชมเช้าตรู่ (6:00 ถึง 7:45 น. ตั้งแต่พฤศจิกายนถึงกุมภาพันธ์ ผ่านประตูเร็นจิมงและประตูซุยชินซากะ) และในวันที่เข้าฟรี เช่น 31 ธันวาคมถึง 3 มกราคม",
        },
        {
          q: "เปิดทุกวันไหม",
          a: "สวนเปิดทุกวัน มีเพียงร้านน้ำชาชิกุเระเทที่ปิดให้บริการในช่วงปีใหม่",
        },
        {
          q: "มีบัตรเข้าชมแบบรวมหรือไม่",
          a: "มี ทางสวนแนะนำบัตรเข้าชมแบบรวม เช่น บัตร Kenrokuen Plus One",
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
