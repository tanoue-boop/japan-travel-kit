import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import ThunderbirdLine from "../../../../components/ThunderbirdLine";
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
const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/kansai-hokuriku-area-pass";
const CHECKED_ISO = "2026-12-09";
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

const PASS_URL = klookFor(jrKansaiHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const SHIRAKAWAGO_TOUR_URL = klookFor(shirakawagoKanazawaDayTour.url, LOCALE);
const GOKAYAMA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(kanazawaKenrokuenHigashiChayaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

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
            Kansai-Hokuriku Area Pass ราคา <strong>¥19,000 สำหรับผู้ใหญ่ และ ¥9,500 สำหรับเด็ก (6–11 ปี)</strong> ใช้รถไฟ JR West ระหว่างสนามบินคันไซ โอซาก้า เกียวโต สึรุกะ ฟุกุอิ คานาซาวะ และโทยามะได้ <strong>7 วันติดต่อกัน</strong> รวมที่นั่งแบบระบุที่นั่งของรถด่วนพิเศษ Thunderbird และชินคันเซ็นโฮคุริคุช่วงสึรุกะถึงโจเอ็ตสึเมียวโค พาสนี้คุ้มกับแผนวนรอบอย่าง <strong>สนามบินคันไซ → เกียวโต → คานาซาวะ → โทยามะ → โอซาก้า ซึ่งซื้อตั๋วแยกรวม ¥21,090</strong> ใช้พาสจึงประหยัด ¥2,090 ส่วนสนามบินคันไซ → เกียวโต → คานาซาวะ แล้วกลับโดยไม่แวะโทยามะ ใช้ตั๋วเที่ยวเดียวสำหรับนักท่องเที่ยวของ JR West รวม ¥18,400 ถูกกว่าพาส ¥600
          </p>
          <p className={styles.bodyText}>
            พาสนี้ไปโตเกียวไม่ได้ (ใช้กับชินคันเซ็นโฮคุริคุทางตะวันออกของโจเอ็ตสึเมียวโคและชินคันเซ็นโทไกโดไม่ได้) และใช้กับรถบัสไปชิราคาวาโกะไม่ได้ ซื้อใบแลกพาสจากบริษัทท่องเที่ยวอย่าง Klook หรือจองผ่าน JR-WEST ONLINE TRAIN RESERVATION ได้ตั้งแต่ 1 เดือนก่อนวันเดินทาง เฉพาะผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะ Temporary Visitor เท่านั้น ข้อมูลจากหน้าพาสของ JR West ตรวจสอบเมื่อ {CHECKED}
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "ดู Kansai-Hokuriku Area Pass ใน Klook →" }}
      stats={[
        { label: "ผู้ใหญ่ / เด็ก (6–11 ปี)", value: "¥19,000 / ¥9,500" },
        { label: "ระยะเวลา", value: "7 วันติดต่อกัน" },
        { label: "แผนวนรอบที่เริ่มคุ้ม", value: "สนามบินคันไซ → เกียวโต → คานาซาวะ → โทยามะ → โอซาก้า: ซื้อตั๋วแยกรวม ¥21,090" },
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
              ผู้ใหญ่ ¥19,000 และเด็ก ¥9,500 สำหรับ 7 วันติดต่อกัน ราคาเท่ากันทั้งบนเว็บไซต์ของ JR West และเมื่อซื้อผ่านบริษัทท่องเที่ยว JR West ยังมีชุดพาสที่รวมพาสท่องเที่ยวของแต่ละจังหวัดอีก 3 แบบ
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
        },
        {
          label: "คุ้มไหม",
          title: "Kansai-Hokuriku Area Pass คุ้มไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              คุ้มเมื่อในสัปดาห์นั้นมีโทยามะหรือการเดินทางไกลอีกช่วงหนึ่ง ราคาแต่ละช่วงด้านล่างคิดตามตั๋วเที่ยวเดียวสำหรับนักท่องเที่ยวของ JR West ถ้ามีตั๋วแบบนั้น ซึ่งถูกกว่าตั๋วปกติ การเทียบนี้จึงเป็นกรณีที่พาสเสียเปรียบที่สุด
            </p>
          ),
          table: {
            head: ["แผนการเดินทาง (ผู้ใหญ่ เที่ยวเดียวทุกช่วง)", "ซื้อตั๋วแยก", "พาส", "ผล"],
            rows: [
              ["คำตอบ: สนามบินคันไซ → เกียวโต → คานาซาวะ → โทยามะ → โอซาก้า", "¥21,090", "¥19,000", "ใช้พาสถูกกว่า ¥2,090"],
              ["สนามบินคันไซ → เกียวโต, HARUKA One-way Ticket", "¥2,700", "รวมในพาส", "—"],
              ["เกียวโต → คานาซาวะ, HOKURIKU One-way Ticket (Thunderbird + ชินคันเซ็นโฮคุริคุ)", "¥6,500", "รวมในพาส", "—"],
              ["คานาซาวะ → โทยามะ ชินคันเซ็นโฮคุริคุแบบระบุที่นั่ง (ค่าโดยสาร ¥990 + ค่าธรรมเนียมรถด่วนพิเศษ ¥2,400 ช่วงปกติ)", "¥3,390", "รวมในพาส", "—"],
              ["โทยามะ → โอซาก้า, HOKURIKU One-way Ticket", "¥8,500", "รวมในพาส", "—"],
              ["แผนเดียวกัน แล้วนั่ง HARUKA กลับสนามบินคันไซ (โอซาก้า → สนามบินคันไซ ¥1,900)", "¥22,990", "¥19,000", "ใช้พาสถูกกว่า ¥3,990"],
              ["สนามบินคันไซ → เกียวโต → คานาซาวะ → โอซาก้า (ไม่แวะโทยามะ)", "¥17,200", "¥19,000", "ซื้อตั๋วแยกถูกกว่า ¥1,800"],
              ["สนามบินคันไซ → เกียวโต → คานาซาวะ → เกียวโต → สนามบินคันไซ", "¥18,400", "¥19,000", "ซื้อตั๋วแยกถูกกว่า ¥600"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(HARUKA_OW, "JR West, HARUKA One-way Ticket")},{" "}
                {ext(HOKURIKU_OW, "JR West, HOKURIKU One-way Ticket")},{" "}
                {ext(KIPPU_RULES_P6, "JR West “きっぷのルール” (ธ.ค. 2026) ค่าโดยสารชินคันเซ็นโฮคุริคุ")} ตั๋วเที่ยวเดียวเหล่านี้แวะลงระหว่างทางไม่ได้ จึงใช้ตั๋วโทยามะ–โอซาก้าแวะคานาซาวะไม่ได้
              </>
            ),
          },
        },
        {
          label: "แผนที่และเส้นทาง",
          title: "Kansai-Hokuriku Area Pass ใช้กับชินคันเซ็นโฮคุริคุไปคานาซาวะได้ไหม?",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                ได้ ใช้กับชินคันเซ็นโฮคุริคุแบบระบุที่นั่งระหว่างสึรุกะและโจเอ็ตสึเมียวโค ซึ่งผ่านฟุกุอิ คานาซาวะ ชินทากาโอกะ และโทยามะ จากโอซาก้าหรือเกียวโตให้นั่ง Thunderbird ไปสึรุกะแล้วเปลี่ยนขบวนเป็นชินคันเซ็นที่นั่น ใช้พาสได้ทั้งสองช่วง ขอบเขตของพาสคือโจเอ็ตสึเมียวโคทางตะวันออก โอกายามะบนชินคันเซ็นซันโยทางตะวันตก และสนามบินคันไซทางใต้ ดูแผนที่ได้ที่{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>หน้าพาสของ JR West</a>
              </p>
              <ThunderbirdLine locale={LOCALE} />
            </>
          ),
          table: {
            head: ["ขบวนรถ / เส้นทาง", "ใช้ได้ไหม", "รายละเอียด"],
            rows: [
              ["คำตอบ: โอซาก้า/เกียวโต → คานาซาวะ → โทยามะ", "ได้", "Thunderbird ไปสึรุกะ แล้วต่อชินคันเซ็นโฮคุริคุ แบบระบุที่นั่งทั้งสองขบวน"],
              ["ชินคันเซ็นโฮคุริคุ", "ได้", "สึรุกะ ⇔ โจเอ็ตสึเมียวโค แบบระบุที่นั่ง"],
              ["ชินคันเซ็นซันโย", "บางช่วง", "ชินโอซาก้า ⇔ โอกายามะ แบบระบุที่นั่ง"],
              ["รถด่วนพิเศษ", "ได้", "ที่นั่งแบบระบุที่นั่งของ HARUKA, Thunderbird, KONOTORI และขบวนอื่น"],
              ["SUPER HAKUTO / SUPER INABA", "บางช่วง", "ช่วงคามิโกริ ⇔ ทตโตริ ต้องจ่ายค่าโดยสารแยก"],
              ["รถไฟธรรมดา รถไฟ Rapid และรถไฟเร็วพิเศษของ JR West", "ได้", "ตู้ “A Seat” ต้องจ่ายเพิ่มแยก"],
              ["รถไฟภาคที่สามในโฮคุริคุ", "เฉพาะเดินทางตลอดช่วง", "IR Ishikawa (คานาซาวะ–สึบาตะ), Ainokaze Toyama (โทยามะ–ทากาโอกะ), Hapi-Line Fukui (เอจิเซ็นฮานันโด–ฟุกุอิ)"],
              ["West Japan JR Bus", "เฉพาะสายในพื้นที่", "ใช้กับรถบัสทางด่วนไม่ได้"],
              ["ชินคันเซ็นโฮคุริคุไปโตเกียว", "ไม่ได้", "โจเอ็ตสึเมียวโค ⇔ โตเกียว"],
              ["ชินคันเซ็นโทไกโด", "ไม่ได้", "ชินโอซาก้า ⇔ โตเกียว และเกียวโต ⇔ ชินโอซาก้า (ใช้รถไฟ JR สายธรรมดาแทน)"],
              ["ชินคันเซ็นซันโยทางตะวันตกของโอกายามะ", "ไม่ได้", "โอกายามะ ⇔ ฮากาตะ"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai-Hokuriku Area Pass ขบวนที่ใช้ได้")}
              </>
            ),
          },
        },
        {
          label: "เลือกพาส",
          title: "Kansai-Hokuriku Area Pass หรือ Hokuriku Arch Pass?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              เลือก Kansai-Hokuriku ถ้าทริปเริ่มและจบที่คันไซ เลือก Hokuriku Arch Pass (¥35,000) เฉพาะเมื่อโตเกียวเป็นต้นทางหรือปลายทาง เพราะพาสนี้ใช้กับชินคันเซ็นโฮคุริคุไปโตเกียวได้ด้วย ถ้าอยากเทียบทั้งสามแบบ ดู{" "}
              <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>คู่มือเทียบพาสโฮคุริคุ (ภาษาอังกฤษ)</Link> ส่วนเส้นทางผ่านทาคายามะ ดู{" "}
              <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>Takayama-Hokuriku เทียบกับ Kansai-Hokuriku Area Pass (ภาษาอังกฤษ)</Link>
            </p>
          ),
          table: {
            head: ["พาส", "ผู้ใหญ่ / เด็ก", "จำนวนวัน", "ไปคานาซาวะได้ไหม?", "เหมาะกับ"],
            rows: [
              ["คำตอบ: Kansai-Hokuriku Area Pass", "¥19,000 / ¥9,500", "7", "ได้ (Thunderbird + ชินคันเซ็นโฮคุริคุ)", "คันไซ ⇔ คานาซาวะและโทยามะ ไปกลับ"],
              ["Hokuriku Arch Pass", "¥35,000 / ¥17,500", "7", "ได้ และต่อไปโตเกียวได้", "โตเกียว ⇔ คานาซาวะ ⇔ โอซาก้า แบบทางเดียว"],
              ["Kansai Area Pass (WEST QR)", "¥2,700 (1 วัน) – ¥6,700 (4 วัน)", "1–4", "ไม่ได้", "วันที่เที่ยวในคันไซ: รถไฟ JR ธรรมดาและ HARUKA ใช้กับชินคันเซ็นไม่ได้"],
              ["JAPAN RAIL PASS", "ออนไลน์ ¥50,000 / ตัวแทน ¥53,000", "7", "ได้", "สัปดาห์ที่ไปโตเกียวด้วยชินคันเซ็นโทไกโดด้วย"],
              ["Hokuriku Area Pass", "¥7,000 / ¥3,500", "4", "เฉพาะในโฮคุริคุ", "วันที่เที่ยวในฟุกุอิ อิชิกาวะ และโทยามะ (แบบไม่ระบุที่นั่ง)"],
              ["Takayama-Hokuriku Area Tourist Pass", "¥19,800 / ¥9,900", "5", "ได้ ผ่านทาคายามะ", "จากโอซาก้าหรือนาโงย่า ผ่านทาคายามะและรถบัสชิราคาวาโกะ"],
            ],
            note: (
              <>
                ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "JR West, Kansai-Hokuriku Area Pass")},{" "}
                {ext(ARCH_OFFICIAL, "JR West, Hokuriku Arch Pass")}, {ext(KANSAI_AREA_OFFICIAL, "JR West, Kansai Area Pass")},{" "}
                {ext(JRP_PRICE, "ราคา JAPAN RAIL PASS")}, {ext(HOKURIKU_OFFICIAL, "JR West, Hokuriku Area Pass")},{" "}
                {ext(TAKAYAMA_OFFICIAL, "Takayama-Hokuriku Area Tourist Pass")}
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "ดู Kansai-Hokuriku Area Pass ใน Klook →" },
            { href: ARCH_URL, label: "ดู Hokuriku Arch Pass ใน Klook →" },
            { href: SHIRAKAWAGO_TOUR_URL, label: "ทัวร์ชิราคาวาโกะและคานาซาวะ 1 วัน ใน Klook →" },
            { href: KANAZAWA_TOUR_URL, label: "ทัวร์คานาซาวะ 1 วัน ใน Klook →" },
            { href: ESIM_URL, label: "eSIM ญี่ปุ่นใน Klook →" },
          ],
        },
        {
          label: "ชิราคาวาโกะ",
          title: "ใช้ Kansai-Hokuriku Area Pass ไปชิราคาวาโกะได้ไหม?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ใช้พาสอย่างเดียวไม่ได้ พาสพาไปถึงคานาซาวะหรือโทยามะ แต่รถบัสไปชิราคาวาโกะเป็นของ Nohi Bus และ Hokutetsu ไม่ใช่ JR จึงต้องจ่ายค่ารถบัสจากคานาซาวะเที่ยวละ ¥2,900 แยกต่างหาก ดูเวลารถได้ใน{" "}
              <Link href="/guides/transport/shirakawa-go-bus" hrefLang="en" style={linkStyle}>คู่มือรถบัสไปชิราคาวาโกะ (ภาษาอังกฤษ)</Link>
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
          label: "วิธีซื้อ",
          title: "ซื้อ Kansai-Hokuriku Area Pass ได้อย่างไร?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ซื้อจาก Klook จะได้รับใบแลกพาส แล้วนำไปแลกเป็นพาสในญี่ปุ่นพร้อมหนังสือเดินทาง ภายใน 3 เดือนนับจากวันที่ออกใบแลก
            </p>
          ),
          table: {
            head: ["ช่องทางซื้อ", "สิ่งที่ได้รับ", "ขั้นต่อไป"],
            rows: [
              ["Klook หรือบริษัทท่องเที่ยวอื่นนอกญี่ปุ่น", "ใบแลกพาส (MCO หรือ E-TICKET)", "แลกภายใน 3 เดือนนับจากวันที่ออก ที่จุดแลกพาสของ JR West ในญี่ปุ่น พร้อมหนังสือเดินทาง"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "การจองบนเว็บไซต์ของ JR West ชำระด้วยบัตรเครดิต", "เปิดจอง 1 เดือนก่อนวันแรกที่ใช้ ตั้งแต่ 10:00 น. ตามเวลาญี่ปุ่น รับพาสที่เครื่องขายตั๋ว (หนังสือเดินทางแบบมีชิป IC) หรือที่สำนักงานขายตั๋ว"],
              ["บริษัทท่องเที่ยวในญี่ปุ่น", "พาส", "ขายจนถึง 1 เดือนก่อนวันแรกที่ใช้"],
            ],
            note: <>ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: {ext(OFFICIAL, "หน้าพาสของ JR West หัวข้อ “Purchasing a Rail Pass”")}</>,
          },
          ctas: [{ href: PASS_URL, label: "จองใบแลกพาสใน Klook →" }],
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
              ["ผู้มีสิทธิ์ใช้", "ผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะ Temporary Visitor (短期滞在) ผู้มีสัญชาติญี่ปุ่นใช้ไม่ได้ รวมถึงผู้มีสิทธิ์พำนักถาวรในต่างประเทศ"],
              ["จำนวนวัน", "วันติดต่อกัน ตั้งแต่ 0:00 น. ของวันแรกถึง 24:00 น. ของวันสุดท้าย (เวลาญี่ปุ่น)"],
              ["การจองที่นั่ง", "ฟรี จองที่เครื่องขายตั๋วหรือสำนักงานขายตั๋วก่อนขึ้นรถไฟ ตั้งแต่ครั้งที่ 7 จองได้เฉพาะที่สำนักงานขายตั๋วของ JR"],
              ["เด็กเล็ก", "ผู้ถือพาส 1 คนพาเด็กอายุ 1–5 ปีนั่งฟรีได้ 2 คน ถ้าเด็กไม่ใช้ที่นั่งแบบระบุที่นั่ง"],
              ["การคืนเงิน", "เฉพาะก่อนเริ่มใช้: คืนราคาพาสหัก 10% (ขั้นต่ำ ¥220) เมื่อเริ่มใช้พาสแล้วคืนเงินไม่ได้"],
              ["การเปลี่ยนแปลง", "เมื่อแลกใบแลกเป็นพาสแล้ว เปลี่ยนวันเริ่มใช้ จำนวนวัน และประเภทพาสไม่ได้"],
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
          a: `ผู้ใหญ่ ¥19,000 และเด็กอายุ 6–11 ปี ¥9,500 สำหรับ 7 วันติดต่อกัน ข้อมูลจากหน้าพาสของ JR West ตรวจสอบเมื่อ ${CHECKED}`,
        },
        {
          q: "Kansai-Hokuriku Area Pass ใช้กับชินคันเซ็นโฮคุริคุไปคานาซาวะได้ไหม?",
          a: "ได้ ใช้กับชินคันเซ็นโฮคุริคุแบบระบุที่นั่งระหว่างสึรุกะและโจเอ็ตสึเมียวโค ซึ่งรวมฟุกุอิ คานาซาวะ และโทยามะ และใช้กับ Thunderbird ระหว่างโอซาก้า เกียวโต และสึรุกะได้ แต่ใช้กับชินคันเซ็นโฮคุริคุทางตะวันออกของโจเอ็ตสึเมียวโคไปโตเกียวไม่ได้",
        },
        {
          q: "Kansai-Hokuriku Area Pass คุ้มไหม?",
          a: "คุ้มถ้าแผนวนรอบมีโทยามะ: สนามบินคันไซ → เกียวโต → คานาซาวะ → โทยามะ → โอซาก้า ซื้อตั๋วแยกรวม ¥21,090 ส่วนพาสราคา ¥19,000 ถ้าไปสนามบินคันไซ → เกียวโต → คานาซาวะ แล้วกลับโดยไม่แวะโทยามะ ใช้ตั๋วเที่ยวเดียว HARUKA และ HOKURIKU ของ JR West รวม ¥18,400 ซื้อตั๋วแยกจึงถูกกว่า ¥600",
        },
        {
          q: "Kansai-Hokuriku Area Pass หรือ Hokuriku Arch Pass?",
          a: "เลือก Kansai-Hokuriku Area Pass (¥19,000) ถ้าทริปเริ่มและจบที่คันไซ เลือก Hokuriku Arch Pass (¥35,000) เฉพาะเมื่อโตเกียวเป็นต้นทางหรือปลายทาง เพราะใช้กับชินคันเซ็นโฮคุริคุไปโตเกียวได้ ทั้งสองพาสใช้กับชินคันเซ็นโทไกโดไม่ได้",
        },
        {
          q: "ใช้ Kansai-Hokuriku Area Pass ไปชิราคาวาโกะได้ไหม?",
          a: "ใช้พาสอย่างเดียวไม่ได้ ใช้พาสไปคานาซาวะ แล้วนั่งรถบัสทางด่วนของ Nohi Bus หรือ Hokutetsu เที่ยวละ ¥2,900 (ค่าโดยสารตั้งแต่ 1 ธันวาคม 2026) พาสที่รวมรถบัสไปชิราคาวาโกะคือ Takayama-Hokuriku Area Tourist Pass (¥19,800 สำหรับ 5 วัน)",
        },
      ]}
      related={[
        { href: "/th/guides/transport/hokuriku-arch-pass", title: "JR Hokuriku Arch Pass ราคา ¥35,000" },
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
