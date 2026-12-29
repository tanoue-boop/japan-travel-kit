import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import ThunderbirdLine from "../../../../components/ThunderbirdLine";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { jrKansaiHokurikuAreaPass, jrTakayamaHokurikuAreaPass } from "../../../../lib/klook-links-a35";
import {
  hokurikuArchPass,
  kanazawaKenrokuenHigashiChayaDayTour,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoKanazawaDayTour,
  amanohashidateIneFullDayTour,
  jrHarukaUrl,
} from "../../../../lib/klook-links";
import { JRWEST_PASS_BASE } from "../../../../lib/jrwest-pass-facts";

// Thai edition of /guides/transport/kansai-hokuriku-area-pass, as of 2026-12-12 (task jtk-20261212-TR03).
// Same answer, stats, verdict, seven sections with seven tables, CTAs, Thunderbird line, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every price, fare,
// date and source is the English page's (JR West pass and one-way pages re-read 9 Dec 2026; Kanazawa–Toyama
// from JR West's "きっぷのルール" Dec 2026 p.6; Nohi Bus Shirakawa-go fare read 8 Dec 2026); nothing added
// and no first-hand claims.
// Title term: Kansai-Hokuriku Area Pass — JR West's own Thai pass page keeps the Latin name (westjr.co.jp/
// travel-information/th/tickets-passes/jrwest-rail-pass/kansai_hokuriku/, read 12 Dec 2026); the Thai
// spelling พาสคันไซ-โฮคุริกุ that Thai searches use is in the title, H1 and description. The train stays
// Thunderbird.
// Klook ad id: the spare list in data/klook-adids.json was empty on 12 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
// R01 17 Dec 2026 sync (task jtk-20261217-R01): same nine sections, tables, hotel blocks, CTAs and four FAQ
// as the English page; JR West pages re-read 17 Dec 2026 (trains, area map, seat reservations, refunds).
// R04 29 Dec 2026 (jtk-20261229-R04): synced with the English page — one price for every purchase route,
// regular Osaka → Kanazawa ¥9,410 break-even rows, official area-map link, the "vs JR Pass" heading, the
// pick-up / exchange section (JR West receive search, railpass=5) and the HARUKA button after it.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/kansai-hokuriku-area-pass";
const CHECKED_ISO = "2026-12-29";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_hokuriku/`;
const HARUKA_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const HOKURIKU_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const KIPPU_RULES_P6 = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index6.html";
const ARCH_OFFICIAL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const HOKURIKU_OFFICIAL = `${JRWEST_PASS_BASE}hokuriku/`;
const KANSAI_AREA_OFFICIAL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const TAKAYAMA_OFFICIAL = "https://touristpass.jp/en/takayama_hokuriku/";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";
const NOHI_SHIRAKAWAGO = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const AREA_MAP = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/kansai_hokuriku_map.jpg";
const RECEIVE_MCO = "https://www.westjr.co.jp/global/en/ticket/receive/?railpass=5&mco=1&area=0";
const RECEIVE_ONLINE = "https://www.westjr.co.jp/global/en/ticket/receive/?railpass=5&online=1&area=0";
const RECEIVE_COUNTER = "https://www.westjr.co.jp/global/en/ticket/receive/?railpass=5&counter=1&area=0";
const PRESS_FARES = "https://www.westjr.co.jp/press/article/items/240123_00_press_hokurikukippu_1.pdf";
const PRESS_TIMES = "https://www.westjr.co.jp/press/article/items/231215_00_press_daiyakaisei_hokuriku.pdf";
const TICKETLESS = "https://www.jr-odekake.net/goyoyaku/campaign/hokurikukansai-ticketless/";

const PASS_URL = klookFor(jrKansaiHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const SHIRAKAWAGO_TOUR_URL = klookFor(shirakawagoKanazawaDayTour.url, LOCALE);
const GOKAYAMA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(kanazawaKenrokuenHigashiChayaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ThKansaiHokurikuAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="Kansai-Hokuriku Area Pass"
      title="Kansai-Hokuriku Area Pass ราคา ¥19,000 Thunderbird"
      description="Kansai-Hokuriku Area Pass ราคา ¥19,000 (พาสคันไซ-โฮคุริกุ) 7 วัน รถด่วน Thunderbird"
      h1={<>Kansai-Hokuriku Area Pass ราคา ¥19,000 (พาสคันไซ-โฮคุริกุ): <br />แผนที่ รถด่วน Thunderbird คุ้มไหม?</>}
      subtitle="พาส 7 วันของ JR West จากสนามบินคันไซ โอซาก้า และเกียวโต ไปฟุกุอิ คานาซาวะ และโทยามะ ราคาเท่าไร ใช้ได้ไกลแค่ไหน เริ่มคุ้มกว่าซื้อตั๋วแยกเมื่อไร และต่างจาก Hokuriku Arch Pass อย่างไร"
      badges={[`ตรวจสอบ ${CHECKED}`, "¥19,000 สำหรับ 7 วัน", "เฉพาะนักท่องเที่ยวต่างชาติ"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Kansai-Hokuriku Area Pass ราคา <strong>¥19,000 สำหรับผู้ใหญ่ และ ¥9,500 สำหรับเด็ก (6–11 ปี)</strong> ใช้ได้ <strong>7 วันติดต่อกัน</strong> และ JR West ระบุราคาเดียว ไม่ว่าจะซื้อใบแลกพาสจากต่างประเทศ จองผ่าน JR-WEST ONLINE TRAIN RESERVATION หรือซื้อที่บริษัทท่องเที่ยวในญี่ปุ่น ใช้รถไฟ JR West จากสนามบินคันไซ โอซาก้า และเกียวโต ไปถึงฟุกุอิ คานาซาวะ และโทยามะ รวมที่นั่งแบบระบุที่นั่งของ HARUKA, Thunderbird, <strong>ชินคันเซ็นโฮคุริคุช่วงสึรุกะถึงโจเอ็ตสึเมียวโค</strong> และ<strong>ชินคันเซ็นซันโยช่วงชินโอซาก้าถึงโอกายามะ</strong> โอซาก้า → คานาซาวะ <strong>ค่าโดยสารปกติเที่ยวละ ¥9,410</strong> (Thunderbird + ชินคันเซ็นโฮคุริคุ เปลี่ยนขบวนที่สึรุกะ) ไปกลับจึงเป็น ¥18,820 และถ้านั่งเพิ่มอีกเที่ยวที่ราคา ¥180 ขึ้นไป เช่น HARUKA จากสนามบินคันไซ พาสจะถูกกว่า
          </p>
          <p className={styles.bodyText}>
            พาสนี้ไปโตเกียวไม่ได้ (ใช้กับชินคันเซ็นโฮคุริคุทางตะวันออกของโจเอ็ตสึเมียวโค และชินคันเซ็นโทไกโด รวมถึงช่วงเกียวโต ⇄ ชินโอซาก้า ไม่ได้) และใช้กับรถบัสไปชิราคาวาโกะไม่ได้ จองที่นั่งได้ฟรี: ที่เครื่องขายตั๋วได้ 6 ครั้ง หลังจากนั้นต้องจองที่เคาน์เตอร์จำหน่ายตั๋วของ JR เฉพาะผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะ Temporary Visitor เท่านั้น ข้อมูลจากหน้าพาสของ JR West ตรวจสอบเมื่อ {CHECKED} (ท้ายหน้ายังระบุว่าข้อมูลเป็นของวันที่ 1 สิงหาคม 2024)
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "ดู Kansai-Hokuriku Area Pass ใน Klook →" }}
      stats={[
        { label: "ผู้ใหญ่ / เด็ก (6–11 ปี)", value: "¥19,000 / ¥9,500" },
        { label: "ระยะเวลา", value: "7 วันติดต่อกัน" },
        { label: "โอซาก้า ⇄ คานาซาวะ ไปกลับ", value: "ค่าโดยสารปกติ ¥18,820 / HOKURIKU One-way Ticket ¥16,000" },
        { label: "ใช้ไม่ได้", value: "ชินคันเซ็นโฮคุริคุฝั่งโตเกียว ชินคันเซ็นโทไกโด รถบัสไปชิราคาวาโกะ" },
      ]}
      verdict={
        <>
          <strong>สรุป:</strong> พาสนี้เหมาะกับทริปที่บินเข้าคันไซแล้วขึ้นไปคานาซาวะและโทยามะก่อนกลับมา ถ้าแค่ไปกลับคันไซ–คานาซาวะ ตั๋วเที่ยวเดียวของ JR West ถูกกว่า ถ้าเข้าญี่ปุ่นทางโตเกียวและออกทางโอซาก้า อ่าน{" "}
          <Link href="/th/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass เทียบกับ Kansai-Hokuriku Area Pass</Link>{" "}
          ด้านล่าง ถ้าสัปดาห์เดียวกันจะไปฮิโรชิมะหรือฮากาตะด้วย{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR West All Area Pass (ภาษาอังกฤษ)</Link>{" "}
          (¥26,000 สำหรับ 7 วัน) จ่ายเพิ่ม ¥7,000 แล้วใช้ชินคันเซ็นซันโยถึงฮากาตะได้
        </>
      }
      sections={[
        {
          label: "ราคา",
          title: "Kansai-Hokuriku Area Pass ราคาเท่าไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ผู้ใหญ่ ¥19,000 และเด็ก ¥9,500 สำหรับ 7 วันติดต่อกัน JR West ไม่ได้แยกราคาซื้อนอกญี่ปุ่นกับในญี่ปุ่น มีราคาเดียว เท่ากันทั้งบนเว็บไซต์ของ JR West บริษัทท่องเที่ยวต่างประเทศ และบริษัทท่องเที่ยวในญี่ปุ่น JR West ยังมีชุดพาสที่รวมพาสท่องเที่ยวของแต่ละจังหวัดอีก 3 แบบ
            </p>
          ),
          table: {
            head: ["พาส", "ผู้ใหญ่ (12 ปีขึ้นไป)", "เด็ก (6–11 ปี)", "จำนวนวัน"],
            rows: [
              ["คำตอบ: Kansai-Hokuriku Area Pass", "¥19,000", "¥9,500", "7 วันติดต่อกัน"],
              ["พาส + Have Fun in Fukui Pass", "¥19,800", "ไม่ได้ระบุ", "7 วันติดต่อกัน"],
              ["พาส + Have Fun in Ishikawa Pass (3 สถานที่)", "¥21,200", "ไม่ได้ระบุ", "7 วันติดต่อกัน"],
              ["พาส + Have Fun in Toyama Pass", "¥19,800", "ไม่ได้ระบุ", "7 วันติดต่อกัน"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai-Hokuriku Area Pass")} Klook ขายพาสในราคาที่ Klook กำหนดเอง เลือกวันเดินทางในหน้าจองเพื่อดูราคา
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "ดู Kansai-Hokuriku Area Pass ใน Klook →" }],
        },
        {
          label: "ขบวนที่ใช้ได้",
          title: "Kansai-Hokuriku Area Pass ใช้กับรถไฟขบวนไหนได้บ้าง?",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                ใช้ได้กับที่นั่งแบบระบุที่นั่งของชินคันเซ็นโฮคุริคุระหว่างสึรุกะและโจเอ็ตสึเมียวโค (ฟุกุอิ คานาซาวะ ชินทากาโอกะ โทยามะ) ชินคันเซ็นซันโยระหว่างชินโอซาก้าและโอกายามะ และ HARUKA, Thunderbird และ KONOTORI แต่ใช้กับชินคันเซ็นโทไกโดหรือขบวนที่เข้าโตเกียวไม่ได้ จากโอซาก้าหรือเกียวโตให้นั่ง Thunderbird ไปสึรุกะแล้วเปลี่ยนเป็นชินคันเซ็นที่นั่น ใช้พาสได้ทั้งสองช่วง ดูแผนที่เส้นทางได้ที่{" "}
                <a href={AREA_MAP} target="_blank" rel="noopener" style={linkStyle}>แผนที่พื้นที่ Kansai-Hokuriku ของ JR West</a> (ภาพทางการบน westjr.co.jp) หรือ{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>หน้าพาสของ JR West</a> ที่มีภาพนี้อยู่
              </p>
              <ThunderbirdLine locale={LOCALE} />
            </>
          ),
          table: {
            head: ["ใช้ได้", "ใช้ไม่ได้"],
            rows: [
              ["คำตอบ: โอซาก้า/เกียวโต → คานาซาวะ → โทยามะ (Thunderbird + ชินคันเซ็นโฮคุริคุ)", "ชินคันเซ็นทุกสายที่เข้าโตเกียว"],
              ["ชินคันเซ็นโฮคุริคุ สึรุกะ ⇔ โจเอ็ตสึเมียวโค แบบระบุที่นั่ง", "ชินคันเซ็นโฮคุริคุ โจเอ็ตสึเมียวโค ⇔ โตเกียว"],
              ["ชินคันเซ็นซันโย ชินโอซาก้า ⇔ โอกายามะ แบบระบุที่นั่ง (รวม NOZOMI และ MIZUHO)", "ชินคันเซ็นซันโย โอกายามะ ⇔ ฮากาตะ"],
              ["HARUKA, Thunderbird, KONOTORI และรถด่วนพิเศษอื่น แบบระบุที่นั่ง", "ชินคันเซ็นโทไกโด รวมถึงเกียวโต ⇔ ชินโอซาก้า (ใช้รถไฟสาย JR Kyoto แทน)"],
              ["รถไฟธรรมดา รถไฟ Rapid และรถไฟเร็วพิเศษของ JR West", "ที่นั่ง “A Seat” แบบเสียเงินของรถไฟเร็วพิเศษ (จ่ายแยก)"],
              ["SUPER HAKUTO / SUPER INABA ภายในพื้นที่", "ช่วงคามิโกริ ⇔ ทตโตริ (จ่ายค่าโดยสารแยก)"],
              ["IR Ishikawa คานาซาวะ ⇔ สึบาตะ และ Ainokaze Toyama โทยามะ ⇔ ทากาโอกะ เฉพาะนั่งตลอดช่วง", "ลงที่สถานีระหว่างทางของสองสายนี้"],
              ["Hapi-Line Fukui เอจิเซ็นฮานันโด ⇔ ฟุกุอิ รถไฟธรรมดา", "Hapi-Line Fukui นอกช่วงระหว่างสองสถานีนี้"],
              ["Kyoto Tango Railway (ฟุกุจิยามะ ⇔ อามาโนะฮาชิดาเตะ ⇔ โทโยโอกะ, มิยาซุ ⇔ นิชิไมซุรุ) ตามแผนที่พื้นที่", "เส้นทางนอกแผนที่พื้นที่"],
              ["Wakayama Electric Railway (วากายามะ ⇔ คิชิ) และ Noto Railway (นานาโอะ ⇔ วาคุระออนเซ็น) ตามแผนที่พื้นที่", "—"],
              ["West Japan JR Bus สายในพื้นที่", "รถบัสทางด่วน"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai-Hokuriku Area Pass หัวข้อ “Valid trains”, “Trains below cannot be used” และแผนที่พื้นที่")}
              </>
            ),
          },
        },
        {
          label: "การจองที่นั่ง",
          title: "Kansai-Hokuriku Area Pass จองที่นั่งได้กี่ครั้ง?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              จองได้ไม่จำกัดและไม่เสียเงิน แต่ที่เครื่องขายตั๋วจองได้แค่ 6 ครั้ง ตั้งแต่ครั้งที่ 7 ต้องจองที่เคาน์เตอร์จำหน่ายตั๋วของ JR ให้จองก่อนขึ้นรถไฟ ขบวนที่มีแต่ที่นั่งแบบระบุที่นั่งไม่มีตู้แบบไม่ระบุที่นั่ง
            </p>
          ),
          table: {
            head: ["จองที่ไหน", "กี่ครั้ง", "หมายเหตุ"],
            rows: [
              ["คำตอบ: เครื่องขายตั๋ว แล้วต่อด้วยเคาน์เตอร์จำหน่ายตั๋วของ JR", "เครื่องขายตั๋ว 6 ครั้ง ครั้งที่ 7 เป็นต้นไปที่เคาน์เตอร์จำหน่ายตั๋ว", "ฟรี จองก่อนขึ้นรถไฟ"],
              ["เครื่องขายตั๋ว", "ไม่เกิน 6 ครั้ง", "ใช้ไม่ได้กับพาสที่แลกหรือซื้อที่บริษัทท่องเที่ยว"],
              ["เคาน์เตอร์จำหน่ายตั๋วของ JR", "ไม่จำกัด", "ที่เดียวที่จองได้ตั้งแต่ครั้งที่ 7"],
              ["ออนไลน์ (JR-WEST ONLINE TRAIN RESERVATION)", "จองที่นั่งออนไลน์ได้", "เฉพาะพาสที่จองผ่านเว็บไซต์นั้น"],
              ["ขบวนที่มีแต่ที่นั่งแบบระบุที่นั่ง", "ต้องจองที่นั่ง", "ไม่มีที่นั่งแบบไม่ระบุที่นั่ง"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai-Hokuriku Area Pass หัวข้อ “Reserving a Reserved Seat Ticket”")}
              </>
            ),
          },
        },
        {
          label: "คุ้มไหม",
          title: "Kansai-Hokuriku Area Pass คุ้มไหมสำหรับโอซาก้าไปคานาซาวะ?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ด้วยค่าโดยสารปกติ โอซาก้า → คานาซาวะ เที่ยวละ ¥9,410 (Thunderbird ไปสึรุกะ แล้วต่อชินคันเซ็นโฮคุริคุ เร็วสุด 2 ชั่วโมง 9 นาที) พาส ¥19,000 จึงเท่ากับ 2.02 เที่ยว: ไปกลับอย่างเดียว (¥18,820) ยังขาด ¥180 และถ้านั่งเพิ่มอีกเที่ยวที่ราคา ¥180 ขึ้นไป พาสจะถูกกว่า ถ้าใช้ HOKURIKU One-way Ticket สำหรับนักท่องเที่ยวของ JR West ไปกลับเหลือ ¥16,000 เมื่อเทียบกับตั๋วนี้ พาสจะคุ้มเมื่อเพิ่ม HARUKA ไป-กลับสนามบินคันไซ หรือเพิ่มโทยามะหรือโอกายามะ ทริปเกียวโต ⇄ อามาโนะฮาชิดาเตะ 1 วันก็ใส่ในสัปดาห์เดียวกันได้ เพราะแผนที่พื้นที่ของ JR West วาด Kyoto Tango Railway ไปอามาโนะฮาชิดาเตะไว้ในพื้นที่ของพาส
            </p>
          ),
          table: {
            head: ["แผนการเดินทาง (ผู้ใหญ่)", "ซื้อตั๋วแยก", "พาส", "ผล"],
            rows: [
              ["คำตอบ: โอซาก้า → คานาซาวะ เที่ยวเดียว ค่าโดยสารปกติ + ค่าธรรมเนียมรถด่วนพิเศษแบบระบุที่นั่ง (Thunderbird + ชินคันเซ็นโฮคุริคุ เปลี่ยนที่สึรุกะ ช่วงปกติ)", "¥9,410", "¥19,000", "พาส = 2.02 เที่ยว"],
              ["โอซาก้า → คานาซาวะ → โอซาก้า ค่าโดยสารปกติ (¥9,410 ×2)", "¥18,820", "¥19,000", "ซื้อตั๋วแยกถูกกว่า ¥180"],
              ["สนามบินคันไซ → โอซาก้า (HARUKA One-way ¥1,900) + โอซาก้า ⇄ คานาซาวะ ค่าโดยสารปกติ", "¥20,720", "¥19,000", "ใช้พาสถูกกว่า ¥1,720"],
              ["โอซาก้า → คานาซาวะ → โอซาก้า (HOKURIKU One-way Ticket ×2 เฉพาะนักท่องเที่ยว)", "¥16,000", "¥19,000", "ซื้อตั๋วแยกถูกกว่า ¥3,000"],
              ["สนามบินคันไซ → โอซาก้า → คานาซาวะ → โอซาก้า → สนามบินคันไซ (+ HARUKA ¥1,900 ×2)", "¥19,800", "¥19,000", "ใช้พาสถูกกว่า ¥800"],
              ["สนามบินคันไซ → เกียวโต → คานาซาวะ → โทยามะ → โอซาก้า", "¥21,090", "¥19,000", "ใช้พาสถูกกว่า ¥2,090"],
              ["สนามบินคันไซ → เกียวโต, HARUKA One-way Ticket", "¥2,700", "รวมในพาส", "—"],
              ["เกียวโต → คานาซาวะ, HOKURIKU One-way Ticket (Thunderbird + ชินคันเซ็นโฮคุริคุ)", "¥6,500", "รวมในพาส", "—"],
              ["คานาซาวะ → โทยามะ ชินคันเซ็นโฮคุริคุแบบระบุที่นั่ง (ค่าโดยสาร ¥990 + ค่าธรรมเนียมรถด่วนพิเศษ ¥2,400 ช่วงปกติ)", "¥3,390", "รวมในพาส", "—"],
              ["โทยามะ → โอซาก้า, HOKURIKU One-way Ticket", "¥8,500", "รวมในพาส", "—"],
              ["แผนเดียวกัน แล้วนั่ง HARUKA กลับสนามบินคันไซ (โอซาก้า → สนามบินคันไซ ¥1,900)", "¥22,990", "¥19,000", "ใช้พาสถูกกว่า ¥3,990"],
              ["สนามบินคันไซ → เกียวโต → คานาซาวะ → เกียวโต → สนามบินคันไซ", "¥18,400", "¥19,000", "ซื้อตั๋วแยกถูกกว่า ¥600"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} ค่าโดยสารปกติ: {ext(PRESS_FARES, "ข่าวประชาสัมพันธ์ JR West 23 ม.ค. 2024 (“通常のおねだん” เขตเมืองโอซาก้า–คานาซาวะ ผู้ใหญ่ เที่ยวเดียว ช่วงปกติ ระบุที่นั่ง)")} ค่าโดยสารโอซาก้า–สึรุกะในเอกสารนี้ (¥2,310) ยังเท่ากับใน{" "}
                {ext(TICKETLESS, "หน้า 北陸・関西チケットレス ของ JR West")} เวลาเดินทาง: {ext(PRESS_TIMES, "ข่าวประชาสัมพันธ์ตารางเดินรถ JR West 15 ธ.ค. 2023")} แหล่งข้อมูลอื่น: {ext(HARUKA_OW, "JR West, HARUKA One-way Ticket")},{" "}
                {ext(HOKURIKU_OW, "JR West, HOKURIKU One-way Ticket")},{" "}
                {ext(KIPPU_RULES_P6, "JR West “きっぷのルール” (ธ.ค. 2026) ค่าโดยสารชินคันเซ็นโฮคุริคุ")} (อ่านเมื่อ 2026-12-09) ตั๋วเที่ยวเดียวเหล่านี้แวะลงระหว่างทางไม่ได้ จึงใช้ตั๋วโทยามะ–โอซาก้าแวะคานาซาวะไม่ได้
              </>
            ),
          },
          afterTable: (
            <>
              <HotelStayBlock
                city="kanazawa"
                as="h3"
                heading="พักที่คานาซาวะในสัปดาห์ที่ใช้พาส"
                intro="สถานีคานาซาวะคือจุดที่ชินคันเซ็นต่อจาก Thunderbird มาถึง ส่วนเคนโรคุเอ็นและฮิงาชิชายะนั่งรถบัสต่อไปไม่ไกล"
              />
              <HotelStayBlock
                city="kyoto"
                as="h3"
                mapArea={false}
                heading="พักที่เกียวโตก่อนหรือหลังไปโฮคุริคุ"
                intro="สถานีเกียวโตมีทั้ง HARUKA จากสนามบินคันไซ และ Thunderbird ไปสึรุกะ"
              />
            </>
          ),
          ctas: [
            { href: SHIRAKAWAGO_TOUR_URL, label: "ทัวร์ชิราคาวาโกะและคานาซาวะ 1 วัน ใน Klook →" },
            { href: KANAZAWA_TOUR_URL, label: "ทัวร์คานาซาวะ 1 วัน ใน Klook →" },
          ],
        },
        {
          label: "เทียบ JR Pass",
          title: "Kansai-Hokuriku Area Pass ต่างจาก JR Pass อย่างไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JAPAN RAIL PASS (ออนไลน์ ¥50,000 ตัวแทน ¥53,000 สำหรับ 7 วัน) ใช้กับ JR ทั่วญี่ปุ่น รวมชินคันเซ็นโทไกโดและชินคันเซ็นโฮคุริคุไปโตเกียว Kansai-Hokuriku Area Pass ถูกกว่า ¥31,000 สำหรับ 7 วันเท่ากัน แต่ใช้ได้เฉพาะ JR West: สิ้นสุดที่โจเอ็ตสึเมียวโค โอกายามะ และชินโอซาก้า จึงใช้กับชินคันเซ็นเกียวโต ⇄ ชินโอซาก้าและขบวนไปโตเกียวไม่ได้ ทั้งสองพาสใช้กับ HARUKA, Thunderbird และชินคันเซ็นโฮคุริคุช่วงสึรุกะ–คานาซาวะได้ ถ้าโตเกียวเป็นต้นทางหรือปลายทาง ตัวเลือกของ JR West คือ Hokuriku Arch Pass (¥35,000) ถ้าอยากเทียบพาสโฮคุริคุทั้งหมด ดู{" "}
              <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>คู่มือเทียบพาสโฮคุริคุ (ภาษาอังกฤษ)</Link> ส่วนเส้นทางผ่านทาคายามะ ดู{" "}
              <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>Takayama-Hokuriku เทียบกับ Kansai-Hokuriku Area Pass (ภาษาอังกฤษ)</Link>
            </p>
          ),
          table: {
            head: ["พาส", "ผู้ใหญ่ / เด็ก", "จำนวนวัน", "โตเกียว ⇄ คานาซาวะ", "โอซาก้า ⇄ คานาซาวะ", "เหมาะกับ"],
            rows: [
              ["คำตอบ: Kansai-Hokuriku Area Pass", "¥19,000 / ¥9,500", "7", "ไม่ได้", "ได้ (Thunderbird + ชินคันเซ็นโฮคุริคุ)", "คันไซ ⇔ คานาซาวะและโทยามะ ไปกลับ"],
              ["Hokuriku Arch Pass", "¥35,000 / ¥17,500", "7", "ได้", "ได้", "โตเกียว ⇔ คานาซาวะ ⇔ โอซาก้า แบบเที่ยวเดียว"],
              ["JAPAN RAIL PASS", "ออนไลน์ ¥50,000 / ตัวแทน ¥53,000", "7", "ได้", "ได้", "สัปดาห์ที่เดินทางโตเกียว ⇔ โอซาก้าด้วยชินคันเซ็นโทไกโดด้วย"],
              ["Hokuriku Area Pass", "¥7,000 / ¥3,500", "4", "ไม่ได้", "ไม่ได้", "วันที่เที่ยวในฟุกุอิ อิชิกาวะ และโทยามะ (แบบไม่ระบุที่นั่ง)"],
              ["Takayama-Hokuriku Area Tourist Pass", "¥19,800 / ¥9,900", "5", "ไม่ได้", "ได้ ผ่านทาคายามะ", "จากโอซาก้าหรือนาโงย่า ผ่านทาคายามะและรถบัสชิราคาวาโกะ"],
              ["Kansai Area Pass (WEST QR)", "¥2,700 (1 วัน) – ¥6,700 (4 วัน)", "1–4", "ไม่ได้", "ไม่ได้", "วันที่เที่ยวในคันไซ: รถไฟ JR ธรรมดาและ HARUKA ใช้กับชินคันเซ็นไม่ได้"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} (Kansai-Hokuriku, Arch Pass, JAPAN RAIL PASS, Takayama-Hokuriku) และ 2026-12-09 (Hokuriku Area Pass, Kansai Area Pass) แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai-Hokuriku Area Pass")},{" "}
                {ext(ARCH_OFFICIAL, "JR West, Hokuriku Arch Pass")}, {ext(JRP_PRICE, "ราคา JAPAN RAIL PASS")},{" "}
                {ext(HOKURIKU_OFFICIAL, "JR West, Hokuriku Area Pass")}, {ext(TAKAYAMA_OFFICIAL, "Takayama-Hokuriku Area Tourist Pass")},{" "}
                {ext(KANSAI_AREA_OFFICIAL, "JR West, Kansai Area Pass")}
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "ดู Kansai-Hokuriku Area Pass ใน Klook →" },
            { href: ARCH_URL, label: "ดู Hokuriku Arch Pass ใน Klook →" },
            { href: ESIM_URL, label: "eSIM ญี่ปุ่นใน Klook →" },
          ],
        },
        {
          label: "การคืนเงิน",
          title: "Kansai-Hokuriku Area Pass คืนเงินได้ไหม และต้องแลกพาสภายในเมื่อไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              คืนเงินได้เฉพาะก่อนเริ่มใช้ โดยหักค่าธรรมเนียม 10% (ขั้นต่ำ ¥220) ใบแลกพาสที่ซื้อนอกญี่ปุ่นต้องแลกเป็นพาสภายใน 3 เดือนนับจากวันที่ออก
            </p>
          ),
          table: {
            head: ["กรณี", "เงื่อนไข"],
            rows: [
              ["คำตอบ: คืนเงินก่อนเริ่มใช้", "ราคาพาสหักค่าธรรมเนียม 10% (ขั้นต่ำ ¥220 ต่อพาส)"],
              ["ใบแลกพาส (MCO / E-TICKET) จากบริษัทท่องเที่ยวนอกญี่ปุ่น", "แลกในญี่ปุ่นภายใน 3 เดือนนับจากวันที่ออก พร้อมหนังสือเดินทาง"],
              ["ใบแลกพาสที่ยังไม่ได้แลก", "คืนเงินที่บริษัทท่องเที่ยวต่างประเทศที่ขาย (มีค่าธรรมเนียมของบริษัทนั้น)"],
              ["พาสที่แลกแล้ว", "คืนเงินได้เฉพาะที่เคาน์เตอร์ของจุดแลกพาสในญี่ปุ่น ไม่ใช่ที่บริษัทท่องเที่ยว"],
              ["หลังเริ่มใช้หรือหมดอายุ", "คืนเงินไม่ได้"],
              ["รถไฟล่าช้าหรืองดเดินรถ", "คืนเงินไม่ได้ และไม่ขยายระยะเวลาใช้"],
              ["วันเริ่มใช้ จำนวนวัน ประเภทพาส", "เปลี่ยนไม่ได้หลังแลกพาสแล้ว"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "เปิดจอง 1 เดือนก่อนวันเดินทาง เวลา 10:00 น. ตามเวลาญี่ปุ่น ชำระด้วยบัตรเครดิตเท่านั้น (ใช้บัตรเสมือนไม่ได้) และมีเงื่อนไขคืนเงินของตัวเอง"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai-Hokuriku Area Pass หัวข้อ “Refunds” และ “Purchasing a Rail Pass”")}
              </>
            ),
          },
        },
        {
          label: "ชิราคาวาโกะ",
          title: "ใช้ Kansai-Hokuriku Area Pass ไปชิราคาวาโกะได้ไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ใช้พาสอย่างเดียวไม่ได้ พาสใช้เดินทางได้ถึงคานาซาวะหรือโทยามะ แต่รถบัสไปชิราคาวาโกะเป็นของ Nohi Bus และ Hokutetsu ไม่ใช่ JR จึงต้องจ่ายค่ารถบัสจากคานาซาวะเที่ยวละ ¥2,900 แยกต่างหาก ดูเวลารถได้ใน{" "}
              <Link href="/th/guides/transport/shirakawa-go-bus" style={linkStyle}>คู่มือรถบัสไปชิราคาวาโกะ</Link>
            </p>
          ),
          table: {
            head: ["วิธีไปชิราคาวาโกะ", "ค่าใช้จ่ายเพิ่มจากพาส", "หมายเหตุ"],
            rows: [
              ["คำตอบ: ใช้ Kansai-Hokuriku Area Pass ไปคานาซาวะ + รถบัสทางด่วน", "เที่ยวละ ¥2,900", "คานาซาวะ ⇔ ชิราคาวาโกะ 75–85 นาที ทุกเที่ยวต้องจองที่นั่ง"],
              ["ใช้ Kansai-Hokuriku Area Pass ไปคานาซาวะ + ทัวร์ 1 วันพร้อมไกด์", "ราคาทัวร์", "รถบัส ไกด์ และหมู่บ้านในการจองเดียว"],
              ["ใช้ Takayama-Hokuriku Area Tourist Pass แทน", "พาส ¥19,800 รวมรถบัส", "5 วัน จากโอซาก้าหรือนาโงย่า ผ่านทาคายามะ ชิราคาวาโกะ และคานาซาวะ"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} (หน้าพาส) และ 2026-12-08 (ค่ารถบัส) แหล่งข้อมูล:{" "}
                {ext(NOHI_SHIRAKAWAGO, "Nohi Bus, สายชิราคาวาโกะ")}, {ext(TAKAYAMA_OFFICIAL, "Takayama-Hokuriku Area Tourist Pass")}
              </>
            ),
          },
          ctas: [
            { href: SHIRAKAWAGO_TOUR_URL, label: "ทัวร์ชิราคาวาโกะและคานาซาวะ 1 วัน ใน Klook →" },
            { href: GOKAYAMA_TOUR_URL, label: "ทัวร์ชิราคาวาโกะและโกคายามะ จากคานาซาวะ →" },
            { href: TAKAYAMA_PASS_URL, label: "Takayama-Hokuriku Area Pass (รวมรถบัส) →" },
          ],
        },
        {
          label: "รับพาส",
          title: "รับหรือแลก Kansai-Hokuriku Area Pass ได้ที่ไหน?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              รับได้ที่เคาน์เตอร์จำหน่ายตั๋วของสถานี JR West ตามเส้นทาง: ถ้าลงที่สนามบินคันไซคือสถานี Kansai-airport (5:30–23:00) หรือที่ชินโอซาก้า โอซาก้า เกียวโต คานาซาวะ ใบแลกพาสจาก Klook หรือบริษัทท่องเที่ยวอื่นนอกญี่ปุ่นต้องแลกภายใน 3 เดือนนับจากวันที่ออก พร้อมหนังสือเดินทาง พาสที่จองผ่าน JR-WEST ONLINE TRAIN RESERVATION รับได้ที่เครื่องขายตั๋ว (หนังสือเดินทางแบบมีชิป IC) หรือเคาน์เตอร์จำหน่ายตั๋ว โดยใช้หมายเลขการจอง รหัส 4 หลักที่ตั้งไว้ และบัตรเครดิตที่ใช้ชำระ ถ้าซื้อที่เคาน์เตอร์ในญี่ปุ่น JR West ระบุเคาน์เตอร์บริษัทท่องเที่ยว (JTB, NTA) ไม่ใช่เคาน์เตอร์สถานี และขายล่วงหน้าได้ไม่เกิน 1 เดือนก่อนวันแรกที่ใช้
            </p>
          ),
          table: {
            head: ["ซื้อแบบไหน", "จุดรับพาสที่ JR West ระบุ", "สิ่งที่ต้องเตรียม"],
            rows: [
              ["คำตอบ: ใบแลกพาส (Klook หรือบริษัทท่องเที่ยวนอกญี่ปุ่น)", "สถานี Kansai-airport (5:30–23:00) และ Kansai Airport Terminal 1 Ticket Exchange Counter (8:00–20:00) สถานีชินโอซาก้า โอซาก้า เกียวโต ซันโนมิยะ นารา วากายามะ โอกายามะ ฟุกุจิยามะ สึรุกะ ฟุกุอิ โคมัตสึ คานาซาวะ ชินทากาโอกะ และโทยามะ Travel Service Center SHIN-OSAKA และ NTA TiS สาขาโอซาก้า เกียวโต ซันโนมิยะ คานาซาวะ", "ใบแลกพาส + หนังสือเดินทาง ภายใน 3 เดือนนับจากวันที่ออก"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "สถานี JR เดียวกัน (ไม่รวมสาขา NTA) และเพิ่มสถานีอุจิ เคียวบาชิ เทนโนจิ ชินอิมามิยะ JR นัมบะ นิชิคุโจ โกเบ ชินโกเบ ฮิเมจิ", "หมายเลขการจอง รหัส 4 หลัก บัตรเครดิตที่ใช้ชำระ หนังสือเดินทาง"],
              ["ซื้อในญี่ปุ่น (ไม่มีใบแลกพาส)", "JTB Kansai Tourist Information Center ที่สนามบินนานาชาติคันไซ (9:00–19:00) และเกียวโต NTA TiS สาขาชินโอซาก้า โอซาก้า เกียวโต และ NTA West Japan International Travel Branch", "หนังสือเดินทาง ขายล่วงหน้าได้ไม่เกิน 1 เดือน"],
              ["เริ่มที่คานาซาวะหรือโทยามะ", "สถานีคานาซาวะและโทยามะ 7:00–20:00 (ใบแลกพาสหรือการจองออนไลน์)", "เหมือนด้านบน"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: หน้าค้นหาจุดรับพาสนี้ของ JR West {ext(RECEIVE_MCO, "ใบแลกพาส")}, {ext(RECEIVE_ONLINE, "จองออนไลน์")},{" "}
                {ext(RECEIVE_COUNTER, "ซื้อในญี่ปุ่น")} (รายการระบุว่าเป็นข้อมูล ณ 1 กุมภาพันธ์ 2025), {ext(OFFICIAL, "หน้าพาส หัวข้อ “Purchasing a Rail Pass”")}
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "จองใบแลกพาสใน Klook →" },
            { href: HARUKA_URL, label: "ไม่ซื้อพาส? ดู HARUKA จากสนามบินคันไซใน Klook →" },
          ],
        },
        {
          label: "เงื่อนไข",
          title: "ใครใช้ Kansai-Hokuriku Area Pass ได้บ้าง?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              เฉพาะผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะ Temporary Visitor (短期滞在) ผู้มีสัญชาติญี่ปุ่นใช้ไม่ได้ แม้จะมีสิทธิ์พำนักถาวรในต่างประเทศ
            </p>
          ),
          table: {
            head: ["เงื่อนไข", "สิ่งที่ JR West ระบุ"],
            rows: [
              ["ผู้มีสิทธิ์ใช้", "ผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะ Temporary Visitor (短期滞在) ผู้มีสัญชาติญี่ปุ่นใช้ไม่ได้ แม้จะมีสิทธิ์พำนักถาวรในต่างประเทศ"],
              ["จำนวนวัน", "วันติดต่อกัน ตั้งแต่ 0:00 น. ของวันแรกถึง 24:00 น. ของวันสุดท้าย (เวลาญี่ปุ่น)"],
              ["การจองที่นั่ง", "ฟรี จองที่เครื่องขายตั๋วหรือเคาน์เตอร์จำหน่ายตั๋วก่อนขึ้นรถไฟ ตั้งแต่ครั้งที่ 7 จองได้เฉพาะที่เคาน์เตอร์จำหน่ายตั๋วของ JR"],
              ["เด็กเล็ก", "ผู้ถือพาส 1 คนพาเด็กอายุ 1–5 ปีนั่งฟรีได้ 2 คน ถ้าเด็กไม่ใช้ที่นั่งแบบระบุที่นั่ง"],
              ["การคืนเงิน", "เฉพาะก่อนเริ่มใช้: คืนราคาพาสหัก 10% (ขั้นต่ำ ¥220) เมื่อเริ่มใช้พาสแล้วคืนเงินไม่ได้"],
              ["การเปลี่ยนแปลง", "เมื่อนำใบแลกพาสไปแลกเป็นพาสแล้ว เปลี่ยนวันเริ่มใช้ จำนวนวัน และประเภทพาสไม่ได้"],
            ],
            note: <>ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai-Hokuriku Area Pass")}</>,
          },
        },
      ]}
      sameDay={{
        heading: "ทัวร์คานาซาวะที่จองคู่กับพาสได้",
        intro: "ทัวร์พร้อมไกด์ที่เริ่มจากคานาซาวะ และอีกหนึ่งทัวร์ฝั่งเกียวโตที่พาสนี้ใช้เดินทางไปได้",
        tours: [
          withKlookLocale(kanazawaKenrokuenHigashiChayaDayTour, LOCALE, {
            title: "ทัวร์คานาซาวะ 1 วัน: สวนเคนโรคุเอ็นและย่านฮิงาชิชายะ พร้อมทำเทมาริซูชิ",
            desc: "ทัวร์รถบัสแบบกลุ่ม แวะสวนเคนโรคุเอ็น ย่านโรงน้ำชาฮิงาชิชายะ และตลาดโอมิโจ พร้อมกิจกรรมทำเทมาริซูชิ",
          }),
          withKlookLocale(shirakawagoKanazawaDayTour, LOCALE, {
            title: "ทัวร์ชิราคาวาโกะและคานาซาวะ 1 วัน (เลือกนั่งชินคันเซ็นได้)",
            desc: "เที่ยวทั้งสองจุดของโฮคุริคุในการจองเดียว และหน้าจองมีตัวเลือกช่วงนั่งชินคันเซ็น",
          }),
          withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
            title: "ทัวร์อามาโนะฮาชิดาเตะและอิเนะ ฟุนายะ จากเกียวโต 1 วันเต็ม",
            desc: "ทัวร์รถบัสแบบกลุ่ม แวะวัดชิออนจิ เคเบิลคาร์อามาโนะฮาชิดาเตะ และมีเวลาอิสระรอบบ้านเรือนริมน้ำอิเนะ ระบุเวลา 07:30–18:30 และเรือชมอ่าวอิเนะเป็นตัวเลือกเสริม",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          แผนเที่ยวฝั่งปลายทางอยู่ใน{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>เที่ยวคานาซาวะ 2 วัน (ภาษาอังกฤษ)</Link> ส่วนทริปขึ้นภูเขาอยู่ใน{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>คู่มือทัวร์ทาคายามะและชิราคาวาโกะ (ภาษาอังกฤษ)</Link> ฝั่งคันไซ{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>เที่ยวคันไซ 5 วัน (ภาษาอังกฤษ)</Link> แสดงวิธีแบ่งหนึ่งสัปดาห์ระหว่างเกียวโต โอซาก้า และทริปไกล และ{" "}
          <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link> ใช้กับวันที่เที่ยวแค่เกียวโต โอซาก้า และนารา ถ้าเริ่มจากโตเกียว อ่าน{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>โตเกียวไปคานาซาวะ (ภาษาอังกฤษ)</Link> ถ้าจะเดินทางโตเกียว ⇄ โอซาก้าโดยผ่านโฮคุริคุ{" "}
          <Link href="/th/guides/transport/hokuriku-arch-pass" style={linkStyle}>Hokuriku Arch Pass</Link> (¥35,000 สำหรับ 7 วัน) ใช้กับชินคันเซ็นโฮคุริคุไปโตเกียว และรถไฟไปสนามบินนาริตะและฮาเนดะได้
        </p>
      }
      faq={[
        {
          q: "Kansai-Hokuriku Area Pass ราคาเท่าไร?",
          a: `ผู้ใหญ่ ¥19,000 และเด็กอายุ 6–11 ปี ¥9,500 สำหรับ 7 วันติดต่อกัน JR West ระบุราคาเดียว ไม่ว่าจะซื้อใบแลกพาสจากต่างประเทศ จองผ่าน JR-WEST ONLINE TRAIN RESERVATION หรือซื้อที่บริษัทท่องเที่ยวในญี่ปุ่น ข้อมูลจากหน้าพาสของ JR West ตรวจสอบเมื่อ ${CHECKED}`,
        },
        {
          q: "Kansai-Hokuriku Area Pass ใช้กับรถไฟขบวนไหนได้บ้าง?",
          a: "ใช้กับที่นั่งแบบระบุที่นั่งของชินคันเซ็นโฮคุริคุระหว่างสึรุกะและโจเอ็ตสึเมียวโค (ฟุกุอิ คานาซาวะ โทยามะ) ชินคันเซ็นซันโยระหว่างชินโอซาก้าและโอกายามะ และรถด่วนพิเศษอย่าง HARUKA, Thunderbird และ KONOTORI รวมถึงรถไฟธรรมดาและ Rapid ของ JR West ในพื้นที่ ใช้ไม่ได้กับชินคันเซ็นโฮคุริคุจากโจเอ็ตสึเมียวโคไปโตเกียว ชินคันเซ็นโทไกโด (รวมเกียวโตถึงชินโอซาก้า) และชินคันเซ็นซันโยทางตะวันตกของโอกายามะ",
        },
        {
          q: "Kansai-Hokuriku Area Pass คุ้มไหมสำหรับโอซาก้าไปคานาซาวะ?",
          a: "โอซาก้า → คานาซาวะ ค่าโดยสารปกติเที่ยวละ ¥9,410 (Thunderbird + ชินคันเซ็นโฮคุริคุ เปลี่ยนที่สึรุกะ ระบุที่นั่ง ช่วงปกติ) ไปกลับ ¥18,820 ถูกกว่าพาส ¥180 ถ้านั่งเพิ่มอีกเที่ยวที่ราคา ¥180 ขึ้นไป เช่น HARUKA จากสนามบินคันไซ พาสจะถูกกว่า ถ้าใช้ HOKURIKU One-way Ticket สำหรับนักท่องเที่ยว ไปกลับ ¥16,000 พาสจะคุ้มเมื่อเพิ่ม HARUKA ไปกลับ (ตั๋วแยกรวม ¥19,800) หรือแวะโทยามะ",
        },
        {
          q: "แลก Kansai-Hokuriku Area Pass ได้ที่ไหน?",
          a: "ที่เคาน์เตอร์จำหน่ายตั๋วของสถานี JR West เช่น Kansai-airport (5:30–23:00) ชินโอซาก้า โอซาก้า เกียวโต คานาซาวะ และโทยามะ พร้อมหนังสือเดินทาง ภายใน 3 เดือนนับจากวันที่ออกใบแลกพาส พาสที่จองผ่าน JR-WEST ONLINE TRAIN RESERVATION รับที่เครื่องขายตั๋วได้ด้วยถ้ามีหนังสือเดินทางแบบมีชิป IC",
        },
        {
          q: "Kansai-Hokuriku Area Pass หรือ Hokuriku Arch Pass?",
          a: "เลือก Kansai-Hokuriku Area Pass (¥19,000) ถ้าทริปเริ่มและจบที่คันไซ เลือก Hokuriku Arch Pass (¥35,000) เฉพาะเมื่อโตเกียวเป็นต้นทางหรือปลายทาง เพราะใช้กับชินคันเซ็นโฮคุริคุไปโตเกียวได้ ทั้งสองพาสใช้กับชินคันเซ็นโทไกโดไม่ได้ ถ้าต้องใช้สายนั้นคือ JAPAN RAIL PASS (ออนไลน์ ¥50,000)",
        },
      ]}
      related={[
        { href: "/th/guides/transport/hokuriku-arch-pass", title: "Hokuriku Arch Pass ราคา 2026: ¥35,000 7 วัน" },
        { href: "/guides/transport/hokuriku-area-pass", title: "JR Hokuriku Pass 2026: Arch, Kansai-Hokuriku และ Area Pass (ภาษาอังกฤษ)" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "Takayama-Hokuriku Area Pass 2026: ราคาและรถบัสชิราคาวาโกะ (ภาษาอังกฤษ)" },
        { href: "/guides/transport/jr-west-all-area-pass", title: "JR-WEST All Area Pass 2026: ¥26,000 สำหรับ 7 วัน (ภาษาอังกฤษ)" },
      ]}
      banner={{
        title: "จากคันไซไปคานาซาวะและโทยามะ 7 วัน",
        desc: "จองใบแลกพาสก่อนเดินทาง แล้วนำไปแลกที่สถานี JR West พร้อมหนังสือเดินทาง",
        label: "ดู Kansai-Hokuriku Area Pass →",
      }}
    />
  );
}
