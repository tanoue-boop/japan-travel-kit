import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  jrHarukaUrl,
  nankaiRapitUrl,
  jrKansaiAreaPass,
  klookEsim,
  luggageDeliveryCards,
  osakaStayAreas,
  kyotoStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Thai edition of /guides/transport/haruka-vs-nankai-rapit, as of 2026-12-10 (task
// jtk-20261209-TR02). Same sections, table, question sections (6), FAQ (9) and Klook CTAs as the
// English page, in the same order. Every fare, time, date and source is the English page's
// (westjr.co.jp, nankai.co.jp, kansai-airport.or.jp, japanrailpass.net); nothing added.
// Title term: HARUKA กับ Rapi:t — the pair as Thai results write it (trvlogue.com/th
// "Haruka vs Rapi:t: จากสนามบินคันไซเข้าโอซาก้า เลือกแบบไหนดีสุด", ekitan.com/th Haruka and Rapi:t
// articles), with รถไฟจากสนามบินคันไซ after it. Names follow the site's osaka-airport-transfer and
// kansai-area-pass: HARUKA, Rapi:t ของ Nankai, สนามบินคันไซ, เทนโนจิ, JR Kansai Area Pass.
// Klook ad id: the spare list in data/klook-adids.json was empty on 10 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/transport/haruka-vs-nankai-rapit";
const TITLE = "HARUKA กับ Rapi:t 2026: รถไฟจากสนามบินคันไซไปเกียวโต นัมบะ ราคาและเวลา";
const H1_LINE = "HARUKA กับ Rapi:t 2026:";
const H1_REST = "ราคา เวลาเดินทาง และควรนั่งขบวนไหน";
const DESC =
  "HARUKA กับ Rapi:t (2026): จากสนามบินคันไซไปเกียวโตให้นั่ง HARUKA (¥2,700 ประมาณ 75 นาที) ไปนัมบะให้นั่ง Rapi:t ของ Nankai (¥1,410 เร็วสุด 34 นาที) พร้อมชินโอซาก้า อุเมดะ และเงื่อนไข JR Pass";

const CHECKED = dateLabel("2026-11-08", LOCALE);
const FREQ_CHECKED = dateLabel("2026-11-06", LOCALE);
const C01_CHECKED = dateLabel("2026-12-05", LOCALE);
const HARUKA_SRC = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const RAPIT_SRC = "https://www.nankai.co.jp/en_railway/ticket/rapit";

const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const EVERY = "ทุก 30–40 นาที (9:00–20:00) นอกช่วงนั้นชั่วโมงละ 1 ขบวน";
const HARUKA_SEATS = "ตู้แบบระบุที่นั่งและแบบไม่ระบุที่นั่ง";
const AREA_YES = "ได้ (แบบไม่ระบุที่นั่ง แบบระบุที่นั่งได้สูงสุด 2 ครั้ง)";

const destinationRows = [
  {
    dest: "คำแนะนำ",
    train: "เกียวโต ชินโอซาก้า อุเมดะ เทนโนจิ นั่ง HARUKA ส่วนนัมบะนั่ง Rapi:t",
    time: "34–75 นาที",
    fare: "¥1,410–¥2,700",
    freq: "—",
    seats: "—",
    jrPass: "เฉพาะ HARUKA",
    areaPass: "เฉพาะ HARUKA",
  },
  { dest: "เกียวโต", train: "JR HARUKA", time: "ประมาณ 75 นาที", fare: "¥2,700", freq: EVERY, seats: HARUKA_SEATS, jrPass: "ได้", areaPass: AREA_YES },
  { dest: "ชินโอซาก้า", train: "JR HARUKA", time: "ประมาณ 50 นาที", fare: "¥1,900", freq: EVERY, seats: HARUKA_SEATS, jrPass: "ได้", areaPass: AREA_YES },
  { dest: "สถานีโอซาก้า (อุเมดะ)", train: "JR HARUKA", time: "ประมาณ 45 นาที", fare: "¥1,900", freq: EVERY, seats: HARUKA_SEATS, jrPass: "ได้", areaPass: AREA_YES },
  { dest: "เทนโนจิ", train: "JR HARUKA", time: "ประมาณ 30 นาที", fare: "¥1,600", freq: EVERY, seats: HARUKA_SEATS, jrPass: "ได้", areaPass: AREA_YES },
  {
    dest: "นัมบะ (โดทงโบริ ชินไซบาชิ)",
    train: "รถไฟ Rapi:t ของ Nankai",
    time: "เร็วสุด 34 นาที",
    fare: "¥1,410 (Super Seat ¥1,590)",
    freq: "ดูตารางเวลาของ Nankai",
    seats: "แบบระบุที่นั่งทุกที่นั่ง",
    jrPass: "ไม่ได้",
    areaPass: "ไม่ได้",
  },
];

const questionSections = [
  {
    id: "faster",
    q: "ไปโอซาก้า HARUKA หรือ Rapi:t เร็วกว่ากัน?",
    a: "ขึ้นอยู่กับว่าจะไปย่านไหนของโอซาก้า ถ้าไปนัมบะ Rapi:t เป็นรถไฟที่เร็วที่สุด เร็วสุด 34 นาที (Nankai Airport Express ประมาณ 45 นาที) ถ้าไปเทนโนจิ สถานีโอซาก้า (อุเมดะ) และชินโอซาก้า HARUKA เป็นรถไฟสายตรง ใช้เวลาประมาณ 30, 45 และ 50 นาทีตามลำดับ",
    more: "HARUKA ไม่จอดที่นัมบะ และ Rapi:t ไม่ได้ไปอุเมดะหรือชินโอซาก้า ถ้าต้องเปลี่ยนขบวนระหว่างทาง ก็จะเสียเวลาที่ประหยัดได้ไป ให้เลือกรถไฟที่จอดสถานีใกล้โรงแรมที่สุด",
  },
  {
    id: "kyoto",
    q: "จากสนามบินคันไซไปเกียวโต HARUKA หรือ Nankai เร็วที่สุด?",
    a: "JR HARUKA วิ่งตรงจากสนามบินคันไซถึงสถานีเกียวโตในประมาณ 75 นาที ผู้ใหญ่ ¥2,700 ด้วย HARUKA One-way Ticket หรือใช้ JR Pass หรือ JR Kansai Area Pass ได้ ส่วน Rapi:t ของ Nankai วิ่งถึงนัมบะเท่านั้นและไม่ได้ไปเกียวโต จึงต้องเปลี่ยนขบวนอย่างน้อย 1 ครั้ง",
    more: "JR West ระบุว่า HARUKA One-way Ticket ซื้อในญี่ปุ่นไม่ได้ และสำหรับผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะผู้พำนักระยะสั้น (Temporary Visitor) จึงควรเตรียมไว้ก่อนเดินทาง ผู้ใช้ตั๋วนี้แวะลงระหว่างทางไม่ได้",
  },
  {
    id: "airport-express",
    q: "ไปนัมบะ ควรนั่ง Rapi:t หรือ Airport Express ของ Nankai?",
    a: "นั่ง Rapi:t ถ้าต้องการที่นั่งแบบระบุที่นั่งและไปถึงเร็วที่สุด เร็วสุด 34 นาที หรือนั่ง Nankai Airport Express ถ้าไม่อยากจ่ายค่าธรรมเนียมรถด่วนพิเศษ เพราะใช้แค่ตั๋วโดยสารธรรมดาและใช้เวลาประมาณ 45 นาที",
    more: "Rapi:t มีค่าธรรมเนียมรถด่วนพิเศษเพิ่มจากค่าโดยสาร ¥700 สำหรับ Regular Seat หรือ ¥910 สำหรับ Super Seat ซึ่ง Rapi:t Digital Ticket ของ Nankai รวมไว้เป็น ¥1,410 (Super Seat ¥1,590) ทั้งสองขบวนวิ่งระหว่างสนามบินคันไซกับนัมบะ และใช้ JR Pass ไม่ได้ทั้งคู่",
  },
  {
    id: "cheaper",
    q: "HARUKA กับ Rapi:t แบบไหนถูกกว่า?",
    a: "ถ้าเทียบตั๋วราคาลดสำหรับนักท่องเที่ยว Rapi:t ถูกกว่า: ไปนัมบะ ¥1,410 ด้วย Rapi:t Digital Ticket ของ Nankai ส่วน HARUKA One-way Ticket ของ JR West ไปเทนโนจิ ¥1,600 และไปโอซาก้าหรือชินโอซาก้า ¥1,900 ถ้ามี JR Pass หรือ JR Kansai Area Pass ไม่ต้องซื้อตั๋ว HARUKA เพิ่ม",
    more: "JR West ระบุว่าราคา HARUKA One-way Ticket เปลี่ยนสำหรับตั๋วที่ขายตั้งแต่วันที่ 1 พฤศจิกายน 2026 คู่มือเก่าจึงยังเขียนราคาอื่นอยู่ รถไฟทั้งสองขบวนไปคนละสถานี จึงควรเทียบค่าโดยสารถึงโรงแรมของคุณ ไม่ใช่ดูแค่ราคาที่ประกาศ",
  },
  {
    id: "jr-pass",
    q: "ใช้ JR Pass นั่ง HARUKA ได้ไหม?",
    a: "ได้ HARUKA เป็นรถไฟด่วนพิเศษของ JR West และเว็บไซต์ JAPAN RAIL PASS อย่างเป็นทางการระบุว่าพาสใช้กับรถไฟด่วนพิเศษได้ ส่วน Rapi:t ให้บริการโดย Nankai ซึ่งเป็นบริษัทรถไฟเอกชน จึงใช้ JR Pass ไม่ได้",
    more: "JR Kansai Area Pass ของ JR West ก็ใช้กับตู้แบบไม่ระบุที่นั่งของ HARUKA ได้ และจองที่นั่งแบบระบุที่นั่งได้สูงสุด 2 ครั้ง เคาน์เตอร์จำหน่ายตั๋วที่สถานีคันไซแอร์พอร์ตเปิด 5:30 ถึง 23:00",
  },
  {
    id: "rapit-seats",
    q: "นั่ง Rapi:t ต้องจองที่นั่งไหม?",
    a: "ต้องจอง ที่นั่งบน Rapi:t เป็นแบบระบุที่นั่งทั้งหมด ผู้โดยสารทุกคนจึงต้องมีตั๋วด่วนพิเศษของขบวนที่กำหนดเพิ่มจากค่าโดยสาร Rapi:t Digital Ticket ของ Nankai รวมทั้งสองอย่างไว้ในตั๋วเดียวสำหรับวันที่เลือก",
    more: "Nankai ให้ขอคืนเงิน Digital Ticket ที่ยังไม่ได้ใช้ในระบบได้จนถึง 5 นาทีก่อนรถออก Regular Seat อยู่ตู้ 1 ถึง 4 และ Super Seat อยู่ตู้ 5 และ 6 ไม่ว่าจะเลือกที่นั่งแบบไหนก็ถึงปลายทางพร้อมกัน",
  },
];

const faqItems: FaqItem[] = [
  ...questionSections.map((s) => ({ q: s.q, a: s.a })),
  {
    q: "HARUKA จอดที่นัมบะไหม?",
    a: "ไม่จอด HARUKA วิ่งจากสนามบินคันไซไปเทนโนจิ สถานีโอซาก้า ชินโอซาก้า และเกียวโต ถ้าไปนัมบะ รถไฟ Rapi:t ของ Nankai เร็วที่สุด เร็วสุด 34 นาที",
  },
  {
    q: "ซื้อ HARUKA One-way Ticket ที่สนามบินคันไซได้ไหม?",
    a: "ไม่ได้ JR West ระบุว่า HARUKA One-way Ticket ไม่ได้ขายในญี่ปุ่น ให้ซื้อก่อนเดินทาง แล้วรับตั๋วหรือเปิดใช้งานในญี่ปุ่นด้วยหนังสือเดินทาง ส่วน Rapi:t Digital Ticket ขายออนไลน์โดย Nankai สำหรับวันที่เลือก",
  },
  {
    q: "ชุด ICOCA & HARUKA ยังขายอยู่ไหม?",
    a: `หน้าข้อมูลตั๋วภาษาอังกฤษของ JR West ที่ตรวจสอบเมื่อ ${CHECKED} ระบุ HARUKA One-way Ticket เป็นตั๋วราคาลดของ HARUKA สำหรับนักท่องเที่ยว และไม่มีชุด ICOCA & HARUKA บัตร ICOCA ต้องซื้อแยกต่างหากที่เครื่องขายตั๋วในสถานีคันไซแอร์พอร์ต และ JR West ระบุว่าซื้อด้วยบัตรเครดิตไม่ได้`,
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "ตั๋วรถไฟด่วนสนามบิน JR HARUKA",
    ctaLabel: "ดูตั๋ว HARUKA →",
    url: HARUKA_URL,
    why: "สำหรับไปเกียวโต ชินโอซาก้า อุเมดะ หรือเทนโนจิ ตั๋ว HARUKA ราคาลดของ JR West ไม่ได้ขายในญี่ปุ่น จึงต้องซื้อก่อนเดินทาง",
  },
  {
    label: "ตั๋วรถไฟด่วนพิเศษ Rapi:t ของ Nankai",
    ctaLabel: "ดูตั๋ว Rapi:t →",
    url: RAPIT_URL,
    why: "สำหรับไปนัมบะ โดทงโบริ และชินไซบาชิ ทุกที่นั่งบน Rapi:t เป็นแบบระบุที่นั่ง ถ้าซื้อตั๋วขบวนที่กำหนดไว้ก่อน เมื่อเดินทางถึงก็ไม่ต้องต่อคิวซื้อตั๋ว",
  },
  {
    label: "JR Kansai Area Pass (1–4 วัน)",
    ctaLabel: "ดู JR Kansai Area Pass →",
    url: klookFor(jrKansaiAreaPass.url, LOCALE),
    why: "ควรเทียบราคาถ้าจะนั่ง JR ไปเกียวโต นาระ หรือฮิเมจิด้วย พาสนี้ของ JR West ใช้กับตู้แบบไม่ระบุที่นั่งของ HARUKA จากสนามบินได้",
  },
  {
    label: "โรงแรมย่านนัมบะ",
    ctaLabel: "ดูโรงแรมย่านนัมบะบน Klook →",
    url: klookFor(osakaStayAreas[1].url, LOCALE),
    why: "Rapi:t วิ่งไปถึงนัมบะ ถ้าพักย่านนี้ก็ไม่ต้องเปลี่ยนขบวนหลังบินมานาน",
  },
  {
    label: "โรงแรมย่านอุเมดะ / สถานีโอซาก้า",
    ctaLabel: "ดูโรงแรมย่านอุเมดะบน Klook →",
    url: klookFor(osakaStayAreas[0].url, LOCALE),
    why: "HARUKA จอดที่สถานีโอซาก้า ใช้เวลาประมาณ 45 นาทีจากสนามบินคันไซโดยไม่ต้องเปลี่ยนขบวน",
  },
  {
    label: "โรงแรมใกล้สถานีเกียวโต",
    ctaLabel: "ดูโรงแรมใกล้สถานีเกียวโตบน Klook →",
    url: klookFor(kyotoStayAreas[0].url, LOCALE),
    why: "สถานีเกียวโตเป็นสถานีปลายทางของ HARUKA ใช้เวลาจากสนามบินประมาณ 75 นาทีโดยไม่ต้องเปลี่ยนขบวน",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดูตัวเลือก eSIM บน Klook →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "หมายเลขชานชาลา QR Code ของตั๋ว และแผนที่ไปโรงแรมอยู่ในมือถือทั้งหมด ติดตั้งก่อนเดินทางแล้วใช้อินเทอร์เน็ตมือถือได้ทันทีหลังผ่านศุลกากร",
  },
  withKlookLocale(luggageDeliveryCards.harukaVsRapit, LOCALE, {
    label: "บริการส่งกระเป๋า (โรงแรมในโอซาก้า เกียวโต ⇔ สนามบินคันไซ)",
    ctaLabel: "ดูบริการส่งกระเป๋าจากโรงแรมไปสนามบินคันไซ →",
    why: "ไม่ว่าจะนั่ง HARUKA หรือ Rapi:t ก็ยังต้องเดินพร้อมสัมภาระระหว่างชานชาลากับโรงแรม ส่งกระเป๋าจากโรงแรมในโอซาก้าหรือเกียวโต แล้วไปรับที่สนามบินคันไซได้ ตรวจสอบในหน้าจองว่าโรงแรมของคุณอยู่ในพื้นที่ให้บริการหรือไม่",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "คู่มือส่งกระเป๋าในญี่ปุ่น (ภาษาอังกฤษ) →" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "HARUKA กับ Rapi:t" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThHarukaVsNankaiRapitPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />
            {H1_REST}
          </h1>
          <p className={styles.heroSubtitle}>
            ขบวนหนึ่งไปนัมบะ อีกขบวนไปเทนโนจิ อุเมดะ ชินโอซาก้า และเกียวโต ควรนั่งขบวนไหนขึ้นอยู่กับว่าโรงแรมของคุณอยู่ที่ไหน
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบราคาเมื่อ ${CHECKED}`, "เทียบตามจุดหมาย", "เงื่อนไข JR Pass"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <p className={styles.bodyText}>
          <strong>ไปเกียวโตให้นั่ง HARUKA ไปนัมบะให้นั่ง Rapi:t ของ Nankai</strong> JR HARUKA วิ่งตรงจากสนามบินคันไซถึงเกียวโตในประมาณ 75 นาที ราคา ¥2,700 ด้วย HARUKA One-way Ticket ของ JR West ส่วน Rapi:t ของ Nankai ถึงนัมบะเร็วสุด 34 นาที ราคา ¥1,410 ด้วย Rapi:t Digital Ticket ของ Nankai{" "}
          <strong>สำหรับชินโอซาก้าและอุเมดะ (สถานีโอซาก้า)</strong> HARUKA ก็เป็นรถไฟสายตรงเช่นกัน ประมาณ 50 และ 45 นาที ราคา ¥1,900 ทั้งสองสถานี และใช้ JR Pass กับ HARUKA ได้ แต่ใช้กับ Rapi:t ไม่ได้ ตรวจสอบค่าโดยสารผู้ใหญ่จาก JR West และ Nankai อีกครั้งเมื่อ {C01_CHECKED} ส่วนเวลาเดินทางตรวจสอบข้อมูลจากสนามบินคันไซและ Nankai เมื่อ {CHECKED}
        </p>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>นัมบะ ชินไซบาชิ</p>
                <p className={styles.verdictStatValue}>Rapi:t (เร็วสุด 34 นาที ¥1,410)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>อุเมดะ ชินโอซาก้า</p>
                <p className={styles.verdictStatValue}>HARUKA (45–50 นาที ¥1,900)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เกียวโต</p>
                <p className={styles.verdictStatValue}>HARUKA (75 นาที ¥2,700)</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              JR Kansai Airport Rapid ราคา ¥1,210 รถบัสลีมูซีน รถส่วนตัว และสนามบินอิตามิ เปรียบเทียบไว้ใน{" "}
              <Link href="/th/guides/transport/osaka-airport-transfer" style={{ fontWeight: 600 }}>คู่มือเดินทางจากสนามบินโอซาก้า</Link>{" "}
              ส่วนกรณีเครื่องลงหลังรถไฟเที่ยวสุดท้าย รถบัสเวลา 0:15 และรถส่วนตัว{" "}
              <Link href="/th/guides/transport/osaka-airport-transfer#by-destination" style={{ fontWeight: 600 }}>จากสนามบินคันไซไปโอซาก้า</Link>{" "}
              ก็อยู่ในหน้าเดียวกัน ถ้าจะไปเกียวโตเลย ดูการเทียบ HARUKA รถบัสลีมูซีน และรถรับส่งแบบรวมได้ที่{" "}
              <Link href="/guides/transport/kansai-airport-to-kyoto" style={{ fontWeight: 600 }}>สนามบินคันไซไปเกียวโต (ภาษาอังกฤษ)</Link>
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตามจุดหมาย</span>
          <h2 className={styles.sectionTitle}>เทียบ HARUKA กับ Rapi:t ตามจุดหมายปลายทาง</h2>
          <p className={styles.bodyText}>
            สถานีแต่ละแห่งในตารางนี้มีรถไฟเพียงหนึ่งในสองขบวนที่ไปถึงได้โดยไม่ต้องเปลี่ยนขบวน ดูว่าโรงแรมของคุณอยู่ใกล้สถานีไหน แล้วเลือกขบวนที่ไปถึงสถานีนั้น
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", textAlign: "left", fontSize: "0.8rem", paddingTop: "0.5rem" }}>
                  ตรวจสอบเมื่อ {CHECKED} ค่าโดยสารเที่ยวเดียวของผู้ใหญ่ด้วยตั๋วราคาลดสำหรับนักท่องเที่ยว
                </caption>
                <thead>
                  <tr>
                    {["จากสนามบินคันไซไป", "รถไฟสายตรง", "เวลา", "ผู้ใหญ่ เที่ยวเดียว", "ความถี่", "ที่นั่ง", "JR Pass", "JR Kansai Area Pass"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{row.train}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.freq}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.seats}</td>
                      <td>{row.jrPass}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.areaPass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            ค่าโดยสาร HARUKA: HARUKA One-way Ticket ของ JR West สำหรับผู้ถือหนังสือเดินทางต่างประเทศที่เข้าญี่ปุ่นด้วยสถานะผู้พำนักระยะสั้น (Temporary Visitor) ราคาเปลี่ยนสำหรับตั๋วที่ขายตั้งแต่วันที่ 1 พฤศจิกายน 2026 ค่าโดยสาร Rapi:t: Rapi:t Digital Ticket ของ Nankai (ราคานอกวงเล็บคือ Regular Seat ราคาในวงเล็บคือ Super Seat) เวลาและความถี่ของ HARUKA: สนามบินคันไซ (ตรวจสอบความถี่เมื่อ {FREQ_CHECKED}) เวลาของ Rapi:t: Nankai เงื่อนไขพาส: JR West และเว็บไซต์ JAPAN RAIL PASS หน้าข้อมูลตั๋วของ JR West ไม่มีชุด ICOCA &amp; HARUKA ตั๋วราคาลดของ HARUKA สำหรับนักท่องเที่ยวในปัจจุบันคือ HARUKA One-way Ticket และบัตร ICOCA ต้องซื้อแยกที่สถานี ค่าโดยสารปกติของ HARUKA และค่าโดยสารธรรมดาของ Nankai ไม่ได้ใส่ไว้ เพราะไม่มีประกาศในหน้าที่ตรวจสอบ
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: 2026-12-05 / {HARUKA_SRC} / {RAPIT_SRC} / https://www.nankai.co.jp/en_railway/access-timetable
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูตั๋ว HARUKA บน Klook →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              ดูตั๋ว Rapi:t บน Klook →
            </KlookLink>
          </div>
        </section>

        {questionSections.map((s) => (
          <section key={s.id} className={styles.bodySection}>
            <h2 className={styles.sectionTitle}>{s.q}</h2>
            <p className={styles.bodyText}>{s.a}</p>
            <p className={styles.bodyText}>{s.more}</p>
            {s.id === "jr-pass" && (
              <p className={styles.bodyText}>
                ถ้าจะนั่ง JR ไปเกียวโต นาระ หรือฮิเมจิในช่วงวันเดียวกัน ให้เทียบ{" "}
                <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link>{" "}
                กับการซื้อตั๋วแยกแต่ละเส้นทาง ในตัวเมือง รถไฟสนามบินทั้งสองขบวนใช้กับ{" "}
                <Link href="/th/guides/transport/osaka-metro-pass" style={linkStyle}>ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน</Link>{" "}
                ไม่ได้ ตั๋วนี้ใช้ได้ตั้งแต่ขึ้นรถไฟใต้ดิน ถ้าวันถัดไปจะไป Universal Studios Japan ดูประเภทและราคาของ{" "}
                <Link href="/th/guides/attractions/usj-tickets-express-pass" style={linkStyle}>บัตร USJ และ Express Pass</Link>{" "}
                ก่อน เพราะสวนสนุกไม่ขายบัตรที่ประตูแล้ว
              </p>
            )}
            {s.id === "kyoto" && (
              <p className={styles.bodyText}>
                HARUKA ไปถึงสถานีเกียวโต{" "}
                <Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>คู่มือย่านที่พักในเกียวโต (ภาษาอังกฤษ)</Link>{" "}
                จึงแนะนำย่านสถานีก่อนสำหรับทริปสั้น ถ้าแบ่งพักทั้งสองเมือง{" "}
                <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" style={linkStyle}>แผนเที่ยวโอซาก้าและเกียวโต 3 วัน (ภาษาอังกฤษ)</Link>{" "}
                จัดวันระหว่างสองเมืองไว้แล้ว ถ้าเดินทางถึงแล้วไปเกียวโตเลย{" "}
                <Link href="/th/guides/attractions/kansai-area-pass" style={linkStyle}>JR Kansai Area Pass</Link>{" "}
                แบบ 1 วันราคา ¥2,700 เท่ากับตั๋ว HARUKA เที่ยวเดียวไปเกียวโต และใช้กับ HARUKA ได้ จากสถานีเกียวโตไปจุดท่องเที่ยวหลัก ดูรถไฟหรือรถบัสและค่ารถบัส ¥230 ได้ที่{" "}
                <Link href="/guides/transport/kyoto-transportation" style={linkStyle}>คู่มือการเดินทางในเกียวโต (ภาษาอังกฤษ)</Link>
              </p>
            )}
            {s.id === "faster" && (
              <p className={styles.bodyText}>
                ยังไม่ได้จองที่พัก?{" "}
                <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>คู่มือย่านที่พักในโอซาก้า (ภาษาอังกฤษ)</Link>{" "}
                เทียบนัมบะ อุเมดะ และเทนโนจิ พร้อมบอกว่ารถไฟสนามบินสายไหนไปถึงแต่ละย่าน
              </p>
            )}
          </section>
        ))}

        <KlookTripPrep
          label="ก่อนเดินทาง"
          heading="ควรจองอะไรไว้ก่อนถึงสนามบินคันไซ"
          intro="เมื่อเลือกขบวนได้แล้ว นี่คือรายการที่ควรจองไว้เพื่อให้วันที่เดินทางถึงง่ายขึ้น โดยเฉพาะตั๋ว HARUKA ราคาลดซึ่งซื้อไม่ได้เมื่ออยู่ในญี่ปุ่นแล้ว"
          items={tripPrep}
        />

        <BookingEsimCard lead="เดินทางถึงสนามบินคันไซ? เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>สรุป</span>
          <h2 className={styles.sectionTitle}>HARUKA หรือ Rapi:t: ควรนั่งขบวนไหน?</h2>
          <p className={styles.verdictText}>
            รถไฟสองขบวนนี้แทบไม่ต้องนำมาเปรียบเทียบกัน เพราะไปคนละย่านของโอซาก้า สำหรับ<strong>นัมบะ</strong>และโอซาก้าตอนใต้{" "}
            <strong>Rapi:t ของ Nankai</strong> เป็นรถไฟสายตรงและตั๋วราคาลดก็ถูกกว่า
          </p>
          <p className={styles.verdictText}>
            สำหรับ<strong>เทนโนจิ อุเมดะ ชินโอซาก้า หรือเกียวโต</strong> หรือถ้ามี JR Pass หรือ JR Kansai Area Pass{" "}
            <strong>JR HARUKA</strong> ไปถึงได้โดยไม่ต้องเปลี่ยนขบวน เลือกขบวนตามสถานีใกล้โรงแรมของคุณ
          </p>
        </section>

        <EsimCtaBottom />

        <HotelStayBlock city="osaka" areas={["namba", "tennoji", "umeda"]} />
        <HotelStayBlock city="kyoto" />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/th/guides/attractions/kansai-area-pass", title: "JR Kansai Area Pass 2026: ราคา" },
            { href: "/th/guides/transport/osaka-airport-transfer", title: "สนามบินคันไซ ไปโอซาก้า 2026: Rapi:t ไปนัมบะ Haruka และรถบัสลีมูซีน" },
            { href: "/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: คุ้มไหมสำหรับทริปญี่ปุ่น (ภาษาอังกฤษ)" },
            { href: "/th/guides/transport/ic-cards-japan", title: "บัตร Suica PASMO ICOCA TOICA ต่างกันยังไง: บัตร IC ญี่ปุ่น 2026" },
            { href: "/th", title: "คู่มือภาษาไทยทั้งหมด →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>ซื้อตั๋วรถไฟจากสนามบินคันไซ</h2>
            <p className={styles.ctaBannerDesc}>
              ซื้อตั๋ว HARUKA หรือ Rapi:t ก่อนเดินทาง แล้วไปที่ชานชาลาได้ทันทีเมื่อถึงสนามบินคันไซ
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={HARUKA_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
                ซื้อตั๋ว HARUKA →
              </KlookLink>
              <KlookLink href={RAPIT_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
                ซื้อตั๋ว Rapi:t →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
