import type { ReactNode } from "react";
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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  tokyoDisneyOneDayPassport,
  tokyoDisneySeaSameDayCards,
  tokyoDisneyTripPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, monthLabel } from "../../../../lib/i18n";

// Thai edition of /guides/attractions/tokyo-disneysea-tickets, as of 2026-12-12 (task jtk-20261212-TR01).
// Same answer, quick answer, five question sections with five tables, CTAs, same-day cards, hotel block,
// trip-prep, eSIM card, five FAQ, related cards and banner as the English page, in the same order. Every
// price, date, closure and source is the English page's (Tokyo Disney Resort's own pages, read 6 Dec 2026);
// nothing added and no first-hand claims. The resort has no Thai site (/th/ answered 404 on 12 Dec 2026),
// so area, attraction and show names stay in the resort's English, as the th tokyo-disney-tickets edition
// does. Title term: ตั๋วโตเกียวดิสนีย์ซี (Tokyo DisneySea) ราคา วิธีซื้อ.
// Klook ad id: the spare list in data/klook-adids.json was empty on 12 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tokyo-disneysea-tickets";
const LAST_CHECKED = "2026-12-06";
const CAL_URL = "https://www.tokyodisneyresort.jp/en/ticket/index.html";
const CAL_DEC_URL = "https://www.tokyodisneyresort.jp/en/ticket/index/202612/";
const ATTR_URL = "https://www.tokyodisneyresort.jp/en/tds/attraction.html";
const DPA_URL = "https://www.tokyodisneyresort.jp/en/tdr/guide/app_service/disneypremieraccess.html";
const FS_FAQ_URL = "https://faq-en.tokyodisneyresort.jp/answer/6838947bb5f9218ff51a969e/";
const VALIDITY_URL = "https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/";
const CHANGE_URL = "https://www.tokyodisneyresort.jp/en/ticket/change/howto.html";
const TICKET_URL = klookFor(tokyoDisneyOneDayPassport.url, LOCALE);

const TITLE = "ตั๋วโตเกียวดิสนีย์ซี (Tokyo DisneySea) 2026: ราคา วิธีซื้อ";
const DESC =
  "ตั๋ว Tokyo DisneySea ผู้ใหญ่ ¥8,900–¥12,400 ตามวัน วิธีซื้อล่วงหน้า 2 เดือน และวันที่ถูกที่สุด";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** Price by date, adult / junior (12–17) / child (4–11). First row is the answer. */
const priceRows: ReactNode[][] = [
  ["คำตอบ: ทุกวันตั้งแต่ 6 ธันวาคม 2026 ถึง 3 เมษายน 2027", "¥8,900–¥12,400", "¥7,400–¥10,200", "¥5,300–¥5,900", "แตกต่างกันตามวัน"],
  ["วันธรรมดาเดือนธันวาคม 2026 (7–11, 14–18, 21–23 ธ.ค.)", "¥10,900", "¥9,000", "¥5,600", "เปิดขายแล้ว"],
  ["วันอาทิตย์เดือนธันวาคม (6, 13, 20), 24 ธ.ค. และ 27–31 ธ.ค.", "¥11,900", "¥9,800", "¥5,900", "เปิดขายแล้ว"],
  ["12, 19, 25 และ 26 ธันวาคม (ราคาสูงสุด)", "¥12,400", "¥10,200", "¥5,900", "เปิดขายแล้ว"],
  ["1–3 มกราคม 2027", "¥11,900", "¥9,800", "¥5,900", "เปิดขายแล้ว"],
  ["6–8 มกราคม (ราคาต่ำสุด)", "¥8,900", "¥7,400", "¥5,300", "เปิดขายแล้ว"],
  ["วันธรรมดาเดือนมกราคม–มีนาคม (รวม 4, 5, 11 ม.ค.)", "¥9,900", "¥8,200", "¥5,600", "เปิดขายแล้วถึงตั๋ววันที่ 6 ก.พ. ตั๋ววันหลังจากนั้นทยอยเปิดขายทุกวันเวลา 14:00 น. ตามเวลาญี่ปุ่น"],
  ["วันหยุดสุดสัปดาห์เดือนมกราคม–มีนาคม และ 20–26 มีนาคม", "¥10,900", "¥9,000", "¥5,600", "เปิดขายแล้วถึงตั๋ววันที่ 6 ก.พ. ตั๋ววันหลังจากนั้นทยอยเปิดขายทุกวันเวลา 14:00 น. ตามเวลาญี่ปุ่น"],
  ["27 มีนาคม – 3 เมษายน (ปิดเทอมฤดูใบไม้ผลิ)", "¥11,900", "¥9,800", "¥5,900", "ยังไม่เปิดขาย"],
];

/** Where to buy. First row is the recommendation. */
const buyRows: ReactNode[][] = [
  [
    "แนะนำ: เว็บไซต์หรือแอปทางการ",
    "ทุกวันตั้งแต่ 14:00 น. ตามเวลาญี่ปุ่น สำหรับวันเดียวกันในอีก 2 เดือนข้างหน้า",
    "เปลี่ยนวันออนไลน์ได้ฟรีภายในระยะเวลาใช้งาน ไม่คืนเงินกรณีเหตุผลส่วนตัว",
    "วันเดียวกันของปีถัดจากวันที่ซื้อ",
  ],
  [
    "เอเจนซีท่องเที่ยวออนไลน์ต่างประเทศที่ได้รับอนุญาต (เช่น Klook)",
    "วันที่ช่องทางซื้อเปิดขาย ชำระเงินเป็นภาษาไทยด้วยบัตรต่างประเทศได้",
    "ติดต่อผ่านช่องทางซื้อ ตามเงื่อนไขของช่องทางนั้น",
    "วันเดียวกันของเดือนถัดจากวันเข้าสวน",
  ],
  ["ประตูทางเข้า Tokyo DisneySea", "ไม่มีขาย ไม่มีตั๋วก็เข้าสวนไม่ได้", "—", "—"],
];

/** The eight areas and the headline rides in each, from the official attraction list. */
const areaRows: ReactNode[][] = [
  ["Fantasy Springs (โซนใหม่ล่าสุด)", "Anna and Elsa's Frozen Journey, Rapunzel's Lantern Festival, Peter Pan's Never Land Adventure, Fairy Tinker Bell's Busy Buggies", "ทุกคนที่เข้าสวนแล้วเข้าโซนนี้ได้ เล่นได้โดยต่อแถวหรือใช้ Premier Access"],
  ["Mediterranean Harbor (ใกล้ทางเข้า)", "Soaring: Fantastic Flight, Venetian Gondolas และโชว์ในอ่าว", "Soaring เป็นอีกเครื่องเล่นที่คนรีบไปตั้งแต่สวนเปิด"],
  ["American Waterfront", "Toy Story Mania!, Tower of Terror (เวอร์ชัน \"Level 13\" ช่วง 13 ม.ค. – 31 มี.ค. 2027)", "ทั้งสองเครื่องเล่นมี Premier Access"],
  ["Port Discovery", "Nemo & Friends SeaRider, DisneySea Electric Railway", "Electric Railway งดให้บริการ 8 ม.ค. – 10 ก.พ. 2027"],
  ["Lost River Delta", "Indiana Jones Adventure: Temple of the Crystal Skull, Raging Spirits", "Raging Spirits งดให้บริการ 17 มี.ค. – 10 เม.ย. 2027"],
  ["Arabian Coast", "Sindbad's Storybook Voyage, The Magic Lamp Theater", "Magic Lamp งดให้บริการ 8–22 ธ.ค. 2026"],
  ["Mermaid Lagoon", "The Whirlpool, Blowfish Balloon Race, Ariel's Playground (ในร่ม)", "โซนสำหรับเด็กเล็ก Ariel's Playground งดให้บริการ 5 ม.ค. – 15 ก.พ. 2027"],
  ["Mysterious Island (ในภูเขาไฟ)", "Journey to the Center of the Earth, 20,000 Leagues Under the Sea", "Journey งดให้บริการ 8 ม.ค. – 8 มี.ค. 2027"],
];

/** Disney Premier Access at DisneySea, per person per access. First row is the answer. */
const dpaRows: ReactNode[][] = [
  ["คำตอบ: ใช้ Standby Pass ที่ฟรีหรือต่อแถวก่อน จ่ายเงินเฉพาะเครื่องเล่นเดียวที่อยากเล่นที่สุด", "¥0–¥2,500", "ซื้อในแอป ครั้งละ 1 รายการต่อตั๋วเข้าสวน 1 ใบ"],
  ["Anna and Elsa's Frozen Journey", "¥2,500", "Fantasy Springs"],
  ["Soaring: Fantastic Flight", "¥2,500", "Mediterranean Harbor"],
  ["Rapunzel's Lantern Festival / Peter Pan's Never Land Adventure", "รายการละ ¥2,000", "Fantasy Springs"],
  ["Toy Story Mania! / Journey to the Center of the Earth", "รายการละ ¥2,000", "Journey งดให้บริการ 8 ม.ค. – 8 มี.ค. 2027"],
  ["Tower of Terror / Raging Spirits / Indiana Jones Adventure", "รายการละ ¥1,500", "—"],
  ["โชว์: Believe! Sea of Dreams, Dance the Globe!, Dreams Take Flight", "รายการละ ¥2,500", "จุดชมที่มีหมายเลขกำหนด"],
];

/** Closures that change a 2026–27 visit. First row is the answer. */
const closureRows: ReactNode[][] = [
  ["คำตอบ: ถ้าอยากเล่นเครื่องเล่นหลักครบทุกตัว ให้ไปก่อน 8 ม.ค. หรือหลัง 8 มี.ค. 2027", "Journey to the Center of the Earth เป็นเครื่องเล่นหลักเพียงตัวเดียวที่งดให้บริการหลายสัปดาห์ในฤดูหนาวนี้"],
  ["The Magic Lamp Theater", "8–22 ธันวาคม 2026"],
  ["Ariel's Playground", "5 มกราคม – 15 กุมภาพันธ์ 2027"],
  ["Journey to the Center of the Earth", "8 มกราคม – 8 มีนาคม 2027"],
  ["DisneySea Electric Railway (ทั้งสองสถานี)", "8 มกราคม – 10 กุมภาพันธ์ 2027"],
  ["Raging Spirits", "17 มีนาคม – 10 เมษายน 2027"],
  ["Sindbad's Storybook Voyage", "17 มีนาคม – 16 เมษายน 2027"],
  ["Anna and Elsa's Frozen Journey", "7–30 เมษายน 2027"],
  ["Soaring: Fantastic Flight", "10–11 เมษายน 2027"],
  ["เวลาเปิดสั้นลง (9:00–18:30 น.)", "22 มกราคม, 5 และ 19 กุมภาพันธ์, 5 มีนาคม 2027 (28 มกราคม ถึง 19:00 น.)"],
];

const faqItems: FaqItem[] = [
  {
    q: "ตั๋ว Tokyo DisneySea ราคาเท่าไร",
    a: `1-Day Passport ของ Tokyo DisneySea สำหรับผู้ใหญ่ราคา ¥8,900–¥12,400 แล้วแต่วัน ตามปฏิทินราคาทางการของ Tokyo Disney Resort (6 ธันวาคม 2026 ถึง 3 เมษายน 2027) คือ ¥10,900–¥12,400 ในเดือนธันวาคม 2026, ¥8,900 ในวันที่ 6–8 มกราคม 2027 และ ¥9,900 ในวันธรรมดาส่วนใหญ่ช่วงมกราคม–มีนาคม เยาวชน (12–17 ปี) ¥7,400–¥10,200 เด็ก (4–11 ปี) ¥5,300–¥5,900 และอายุไม่เกิน 3 ปีเข้าฟรี ตรวจสอบล่าสุด: ${LAST_CHECKED}`,
  },
  {
    q: "ซื้อตั๋ว Tokyo DisneySea อย่างไร",
    a: `ซื้อบนเว็บไซต์หรือแอปทางการของ Tokyo Disney Resort ซึ่งเปิดขายแต่ละวันล่วงหน้า 2 เดือน ทุกวันเวลา 14:00 น. ตามเวลาญี่ปุ่น หรือซื้อจากเอเจนซีท่องเที่ยวออนไลน์ที่ได้รับอนุญาต เช่น Klook ที่ประตูไม่มีขายตั๋ว และวันที่ตั๋วขายหมดจะเข้าสวนไม่ได้ ตั๋วจากเว็บไซต์ทางการใช้ได้ถึงวันเดียวกันของปีถัดจากวันที่ซื้อ และเปลี่ยนวันออนไลน์ได้ฟรี ส่วนตั๋วจากเอเจนซีออนไลน์ต่างประเทศใช้ได้ถึง 1 เดือนหลังวันเข้าสวน ตรวจสอบล่าสุด: ${LAST_CHECKED}`,
  },
  {
    q: "Fantasy Springs ต้องซื้อตั๋วแยกไหม",
    a: `ไม่ต้อง ตาม FAQ ของ Tokyo Disney Resort ทุกคนที่เข้า Tokyo DisneySea แล้วเข้า Fantasy Springs ได้ และทุกคนเล่นเครื่องเล่นได้โดยต่อแถว ในแอปยังมีขาย Disney Premier Access ด้วย คือ Anna and Elsa's Frozen Journey ¥2,500 ส่วน Rapunzel's Lantern Festival และ Peter Pan's Never Land Adventure รายการละ ¥2,000 ตรวจสอบล่าสุด: ${LAST_CHECKED}`,
  },
  {
    q: "ไป Tokyo DisneySea วันไหนถูกที่สุด",
    a: `วันที่ 6, 7 และ 8 มกราคม 2027 ผู้ใหญ่ ¥8,900 ซึ่งเป็นราคาต่ำสุดในปฏิทินทางการตั้งแต่ธันวาคม 2026 ถึงต้นเมษายน 2027 วันธรรมดาส่วนใหญ่ตั้งแต่ 4 มกราคมถึงกลางมีนาคมราคา ¥9,900 วันหยุดสุดสัปดาห์ ¥10,900 และวันที่ 12, 19, 25, 26 ธันวาคม แพงที่สุดที่ ¥12,400 ทั้งนี้ Journey to the Center of the Earth งดให้บริการ 8 มกราคม – 8 มีนาคม 2027 ตรวจสอบล่าสุด: ${LAST_CHECKED}`,
  },
  {
    q: "เที่ยว Tokyo Disneyland และ DisneySea ในวันเดียวได้ไหม",
    a: `ใช้ตั๋วใบเดียวไม่ได้ 1-Day Passport ทุกใบระบุสวน 1 แห่งและวันที่ 1 วัน และเปลี่ยนสวนหรือประเภทตั๋วภายหลังไม่ได้ ถ้าจะไปทั้งสองสวนจึงต้องมีตั๋ว 2 ใบ ซึ่งปกติจะแบ่งไป 2 วัน ทั้งสองสวนราคาเท่ากันทุกวัน ตรวจสอบล่าสุด: ${LAST_CHECKED}`,
  },
];

/** The English page's same-day cards (Maihama hotel, Haneda bus, eSIM), in Thai, on Klook's th path. */
const SAME_DAY_COPY: Partial<KlookSameDayCard>[] = [
  {
    label: "โรงแรมรอบไมฮามะ",
    ctaLabel: "ดูโรงแรมไมฮามะบน Klook →",
    kind: "โรงแรม",
    why: "Tokyo DisneySea เปิด 9:00–21:00 น. ในวันส่วนใหญ่ พักที่ไมฮามะจะไปถึงประตูทันช่วงสวนเปิดที่คนรีบไป Soaring และ Fantasy Springs และเดินทางกลับที่พักได้สะดวกหลังชมโชว์กลางคืน",
  },
  {
    label: "รถบัสลีมูซีนสนามบินฮาเนดะ",
    ctaLabel: "ดูรถบัสจากฮาเนดะ →",
    kind: "รถบัสสนามบิน",
    why: "หน้าจองรถบัสจากสนามบินฮาเนดะระบุ Tokyo Disney Resort เป็นหนึ่งในปลายทาง วันที่เดินทางถึงจึงไปถึงรีสอร์ตได้เลยโดยเก็บกระเป๋าไว้ใต้ท้องรถ",
  },
  {
    label: "Klook Japan eSIM",
    ctaLabel: "ดูตัวเลือก eSIM บน Klook →",
    kind: "eSIM",
    why: "Disney Premier Access, Standby Pass และ Mobile Order ใช้ผ่านแอป Tokyo Disney Resort ในสวนทั้งหมด ทั้งวันจึงต้องใช้อินเทอร์เน็ตมือถือ",
  },
];
const sameDayCards: KlookSameDayCard[] = tokyoDisneySeaSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_COPY[i]));

/** The English page's remaining trip-prep items (Urayasu hotels, Narita bus), in Thai. */
const tripPrepItems = [
  withKlookLocale(tokyoDisneyTripPrep[1], LOCALE, {
    label: "โรงแรมในอุรายาสุ / ชินอุรายาสุ",
    ctaLabel: "ดูโรงแรมอุรายาสุบน Klook →",
    why: "ห่างออกไปอีก 1 สถานีและโดยทั่วไปถูกกว่าโรงแรมติดรีสอร์ต โรงแรมหลายแห่งแถวนี้มีรถรับส่งฟรีไปประตูสวน แต่ต้องดูตารางรถรับส่งแทนการนั่งโมโนเรล",
  }),
  withKlookLocale(tokyoDisneyTripPrep[3], LOCALE, {
    label: "รถบัสลีมูซีนสนามบินนาริตะ",
    ctaLabel: "ดูรถบัสลีมูซีน →",
    why: "ถ้าเดินทางถึงที่นาริตะ ผู้ให้บริการ Airport Limousine รายเดียวกันวิ่งไปยังจุดจอดที่โรงแรมและสถานีในใจกลางโตเกียวพร้อมรับกระเป๋าใต้ท้องรถ แต่ละเส้นทางมีปลายทางต่างกัน จึงควรดูรายชื่อจุดจอดของวันที่เดินทางก่อนจอง",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋วโตเกียวดิสนีย์ซี" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? (r === 0 ? { fontWeight: 700 } : undefined) : { fontSize: "0.88rem", fontWeight: r === 0 ? 700 : undefined }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600 }}>
      {children}
    </a>
  );
}

export default function ThTokyoDisneySeaTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.th }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "Tokyo DisneySea 1-Day Passport",
              description: DESC,
              brand: "Tokyo Disney Resort",
              currency: "JPY",
              lowPrice: 5300,
              highPrice: 12400,
              offerCount: 3,
            }),
          }}
        />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>
            ตั๋วโตเกียวดิสนีย์ซี (Tokyo DisneySea) 2026: <br />ราคา วิธีซื้อ และวันที่ถูกที่สุด
          </h1>
          <p className={styles.heroSubtitle}>
            ราคา 1-Day Passport ของ Tokyo DisneySea ทุกวันจนถึงต้นเมษายน 2027 ช่องทางซื้อ Fantasy Springs และวันไหนถูกที่สุด พร้อมเครื่องเล่นที่งดให้บริการในวันนั้น
          </p>
          <div className={styles.heroBadges}>
            {["ปฏิทินราคาทางการ", "เงื่อนไขการเข้าโซน Fantasy Springs", "เครื่องเล่นงดให้บริการ 2026–27"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>1-Day Passport ของ Tokyo DisneySea (โตเกียวดิสนีย์ซี) สำหรับผู้ใหญ่ราคา ¥8,900–¥12,400</strong> กำหนดราคาตามวันในปฏิทินทางการของ Tokyo Disney Resort คือ ¥10,900–¥12,400 ในเดือนธันวาคม 2026, ¥8,900 ในวันที่ 6–8 มกราคม 2027 และ ¥9,900 ในวันธรรมดาส่วนใหญ่ช่วงมกราคม–มีนาคม (เยาวชน ¥7,400–¥10,200 เด็ก ¥5,300–¥5,900){" "}
            <strong>ตั๋วขายทางออนไลน์เท่านั้น</strong> ซื้อได้บนเว็บไซต์หรือแอปทางการตั้งแต่ 14:00 น. ตามเวลาญี่ปุ่น ล่วงหน้า 2 เดือนก่อนวันเข้าสวน หรือซื้อจากช่องทางที่ได้รับอนุญาต เช่น Klook และที่ประตูไม่มีขาย Fantasy Springs ไม่ต้องซื้อตั๋วเพิ่ม ทุกคนที่เข้าสวนสนุกแล้วสามารถเข้าโซนนี้และต่อคิวเล่นเครื่องเล่นได้ หรือจ่าย ¥2,000–¥2,500 ซื้อ Disney Premier Access ราคา เวลาเปิดขาย และเงื่อนไขตรวจสอบจากหน้าทางการของรีสอร์ตเมื่อ {LAST_CHECKED}
          </p>
          <p className={styles.bodyText}>
            คู่มือนี้พูดถึง Tokyo DisneySea อย่างเดียว เงื่อนไขที่ใช้ร่วมกันทั้งสองสวน (ประเภทตั๋ว ระยะเวลาใช้งาน การเปลี่ยนวัน และตั๋วระบุวันกับตั๋วไม่ระบุวัน) อยู่ในคู่มือ{" "}
            <Link href="/th/guides/attractions/tokyo-disney-tickets" style={linkStyle}>
              ตั๋วดิสนีย์แลนด์โตเกียว
            </Link>{" "}
            ส่วนที่พักสำหรับเข้าสวนแต่เช้าอยู่ใน{" "}
            <Link href="/guides/attractions/tokyo-disney-hotels" hrefLang="en" style={linkStyle}>
              โรงแรมโตเกียวดิสนีย์ (ภาษาอังกฤษ)
            </Link>
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>สรุปสั้น</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1-Day Passport ผู้ใหญ่</p>
                <p className={styles.verdictStatValue}>¥8,900–¥12,400 ตามวัน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เปิดขาย</p>
                <p className={styles.verdictStatValue}>14:00 น. เวลาญี่ปุ่น ล่วงหน้า 2 เดือน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Fantasy Springs</p>
                <p className={styles.verdictStatValue}>รวมในตั๋วแล้ว ต่อแถวหรือ Premier Access ¥2,000–¥2,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>วันที่ถูกที่สุด</p>
                <p className={styles.verdictStatValue}>6–8 ม.ค. 2027, ¥8,900</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> เลือกวันก่อน (ทั้งราคาและเครื่องเล่นที่งดให้บริการขึ้นอยู่กับวัน) ซื้อทันทีที่เปิดขายล่วงหน้า 2 เดือน และติดตั้งแอปในมือถือก่อนวันเข้าสวน เพราะ Premier Access, Standby Pass และ Mobile Order ใช้งานในแอปทั้งหมด ถ้าเว็บไซต์ทางการไม่รับบัตรต่างประเทศ Klook เป็นช่องทางซื้อที่ได้รับอนุญาตและมีหน้าชำระเงินภาษาไทย
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูตั๋ว Tokyo DisneySea บน Klook →
              </KlookLink>
            </div>
            <KlookSameDayCards
              heading="จองพร้อมตั๋ว DisneySea: โรงแรม รถบัสสนามบิน eSIM"
              cards={sameDayCards}
              locale={LOCALE}
              footnote={
                <>
                  Disney Hotels, Official Hotels และโรงแรมที่ให้สิทธิ์เข้า Tokyo DisneySea ก่อนเวลาเปิดปกติ เปรียบเทียบไว้ใน{" "}
                  <Link href="/guides/attractions/tokyo-disney-hotels" hrefLang="en">โรงแรมโตเกียวดิสนีย์ (ภาษาอังกฤษ)</Link>
                </>
              }
            />
          </div>
        </div>

        <EsimCtaTop />

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Tokyo DisneySea ปี 2026–27 ราคาเท่าไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            1-Day Passport ผู้ใหญ่ราคา ¥8,900–¥12,400 แล้วแต่วัน รีสอร์ตใช้ราคาแบบผันแปร และราคาของ Tokyo Disneyland ในแต่ละวันก็เท่ากับ DisneySea ตั๋วช่วงค่ำถูกกว่า คือ After 5 Passport (วันธรรมดา ตั้งแต่ 17:00 น.) ผู้ใหญ่ ¥6,600 ในวันธรรมดาเดือนธันวาคม และ After 3 Passport (วันหยุดสุดสัปดาห์และวันหยุดนักขัตฤกษ์ ตั้งแต่ 15:00 น.) ¥9,500–¥9,900 ในวันหยุดสุดสัปดาห์เดือนธันวาคม
          </p>
          <Table head={["วันที่ (Tokyo DisneySea)", "ผู้ใหญ่ (18 ปีขึ้นไป)", "เยาวชน (12–17 ปี)", "เด็ก (4–11 ปี)", "สถานะการขาย"]} rows={priceRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED}</strong> · ที่มา: <Source href={CAL_URL}>tokyodisneyresort.jp/en/ticket/</Source>{" "}
            และปฏิทินรายเดือนตั้งแต่ <Source href={CAL_DEC_URL}>/en/ticket/index/202612/</Source> ถึง 202703 ข้อมูล ณ 14:20 น. วันที่ 6 ธันวาคม 2026 อายุไม่เกิน 3 ปีเข้าฟรี วันตั้งแต่ 7 กุมภาพันธ์ 2027 แสดงราคาแล้ว แต่จะเปิดขายทีละวันเวลา 14:00 น. ตามเวลาญี่ปุ่นล่วงหน้า 2 เดือน ราคากำหนดโดยรีสอร์ตและอาจเปลี่ยนแปลงได้
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ซื้อจากช่องทางที่ได้รับอนุญาต: ดู DisneySea 1-Day Passport บน Klook →
            </KlookLink>
          </div>
        </section>

        {/* Q2 — how to book */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วิธีซื้อ</span>
          <h2 className={styles.sectionTitle}>ซื้อตั๋ว Tokyo DisneySea อย่างไร</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ซื้อออนไลน์เท่านั้น บนเว็บไซต์หรือแอปทางการ แต่ละวันเปิดขายล่วงหน้า 2 เดือน ทุกวันเวลา 14:00 น. ตามเวลาญี่ปุ่น หรือซื้อจากเอเจนซีท่องเที่ยวออนไลน์ที่ได้รับอนุญาต เช่น Klook ที่ทางเข้าสวนสนุกไม่มีจำหน่ายตั๋ว และรีสอร์ตแจ้งว่าวันที่ตั๋วขายหมดจะเข้าสวนไม่ได้ แต่ตั๋วที่ขายหมดแล้วอาจกลับมาขายอีกโดยไม่แจ้งล่วงหน้า
          </p>
          <Table head={["ช่องทางซื้อ", "เวลาและวิธีซื้อ", "การเปลี่ยนแปลงและคืนเงิน", "ใช้ได้ถึง"]} rows={buyRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED}</strong> · ที่มา: <Source href={CAL_URL}>ตารางการขาย</Source>,{" "}
            <Source href={VALIDITY_URL}>FAQ ระยะเวลาใช้งาน</Source> และ <Source href={CHANGE_URL}>การเปลี่ยนตั๋วเข้าสวน</Source>{" "}
            (tokyodisneyresort.jp) เวลา 14:00 น. ที่โตเกียวตรงกับ 05:00 น. ที่ลอนดอน และ 13:00 น. ของวันก่อนหน้าที่ลอสแอนเจลิส เงื่อนไขทั้งหมดของทั้งสองสวนอยู่ในคู่มือ{" "}
            <Link href="/th/guides/attractions/tokyo-disney-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              ตั๋วดิสนีย์แลนด์โตเกียว
            </Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูวันที่ซื้อได้ของ DisneySea บน Klook →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="tokyo" areas={["disneyResort", "maihama", "tokyoStation"]} locale={LOCALE} />

        {/* Q3 — areas and Fantasy Springs */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>โซนในสวน</span>
          <h2 className={styles.sectionTitle}>Tokyo DisneySea มีอะไรบ้าง และ Fantasy Springs ต้องซื้อตั๋วแยกไหม</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            มี 8 โซนตามธีม และ Fantasy Springs เป็นหนึ่งในนั้น ไม่ต้องซื้อตั๋วแยก FAQ ของ Tokyo Disney Resort ระบุว่าทุกคนที่เข้า Tokyo DisneySea แล้วเข้า Fantasy Springs ได้ และทุกคนเล่นเครื่องเล่นได้โดยต่อแถว โดยมี Disney Premier Access ขายสำหรับ 3 ใน 4 เครื่องเล่น สวนอยู่ในช่วงฉลองครบรอบ 25 ปี &ldquo;Sparkling Jubilee&rdquo; ถึง 31 มีนาคม 2027
          </p>
          <Table head={["โซน", "เครื่องเล่นหลัก", "หมายเหตุปี 2026–27"]} rows={areaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED}</strong> · ที่มา: <Source href={ATTR_URL}>Tokyo DisneySea attractions</Source>{" "}
            (โซน เวลาเปิด และการงดให้บริการชั่วคราว) และ <Source href={FS_FAQ_URL}>FAQ ของ Fantasy Springs</Source> (อัปเดต 31 สิงหาคม 2026) ร้านอาหาร 3 ร้านใน Fantasy Springs รับสั่งผ่าน Disney Mobile Order เท่านั้น
          </p>
        </section>

        {/* Q4 — best days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วันที่ควรไป</span>
          <h2 className={styles.sectionTitle}>ปี 2026–27 ควรไป Tokyo DisneySea วันไหน</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ถ้าดูที่ราคา คือ 6–8 มกราคม 2027 (¥8,900) รองลงมาคือวันธรรมดาราคา ¥9,900 ตั้งแต่มกราคมถึงกลางมีนาคม รีสอร์ตไม่ได้เผยแพร่ข้อมูลคาดการณ์จำนวนผู้เข้าชม แต่ปฏิทินราคาแสดงราคาสูงสุดในวันเสาร์เดือนธันวาคมและวันคริสต์มาส (¥12,400) รวมถึงช่วงปีใหม่และปิดเทอมฤดูใบไม้ผลิ (¥11,900) ก่อนเลือกวันในฤดูหนาวให้ดูเครื่องเล่นที่งดให้บริการก่อน Journey to the Center of the Earth งดให้บริการ 8 มกราคม – 8 มีนาคม 2027
          </p>
          <Table head={["การงดให้บริการหรือการเปลี่ยนแปลง", "วันที่"]} rows={closureRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED}</strong> · ที่มา: <Source href={ATTR_URL}>Tokyo DisneySea attractions (หัวข้อสิ่งอำนวยความสะดวกที่งดให้บริการชั่วคราว)</Source>{" "}
            และเวลาเปิดแต่ละวันใน <Source href={CAL_DEC_URL}>ปฏิทินตั๋วทางการ</Source> เวลาเปิดปกติคือ 9:00–21:00 น. การงดให้บริการกำหนดโดยรีสอร์ตและอาจเพิ่มหรือเลื่อนได้
          </p>
        </section>

        <KlookTripPrep
          label="จองสำหรับทริปเดียวกัน"
          heading="ต้องจองอะไรอีกก่อนไป DisneySea"
          intro="ย่านโรงแรมที่ถูกกว่าซึ่งห่างออกไป 1 สถานี และรถบัสจากนาริตะถ้าเดินทางถึงที่นั่น เปิดหน้าจองเพื่อดูราคาในวันที่เดินทาง"
          items={tripPrepItems}
          locale={LOCALE}
        />

        {/* Q5 — the day itself */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วันเข้าสวน</span>
          <h2 className={styles.sectionTitle}>Disney Premier Access ที่ DisneySea ราคาเท่าไร และคุ้มไหม</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ¥1,500–¥2,500 ต่อคนต่อรอบ แยกจากตั๋วเข้าสวน Anna and Elsa&apos;s Frozen Journey และ Soaring: Fantastic Flight ราคา ¥2,500 ส่วน Rapunzel, Peter Pan, Toy Story Mania! และ Journey to the Center of the Earth ราคา ¥2,000 ซื้อในแอป Tokyo Disney Resort ได้ครั้งละ 1 รายการต่อตั๋วเข้าสวน 1 ใบ (รายการถัดไปซื้อได้หลังผ่านไป 60 นาที หรือเมื่อถึงเวลาที่จองไว้ แล้วแต่อย่างไหนถึงก่อน) มีจำนวนจำกัด และยกเลิกหรือเปลี่ยนไม่ได้หลังชำระเงิน
          </p>
          <Table head={["Disney Premier Access", "ราคาต่อรอบ", "โซน / หมายเหตุ"]} rows={dpaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>ตรวจสอบล่าสุด: {LAST_CHECKED}</strong> · ที่มา: <Source href={DPA_URL}>Disney Premier Access</Source>{" "}
            (tokyodisneyresort.jp) เด็กอายุไม่เกิน 3 ปีเล่นได้ฟรีเมื่อไปกับผู้ใหญ่ที่ซื้อแล้ว ผู้ที่ไม่มีแอปหรือบัตรซื้อได้ที่ Guest Relations และจุดอื่น ๆ ในสวน
          </p>
        </section>

        <BookingEsimCard lead="Premier Access, Standby Pass และ Mobile Order ใช้ผ่านแอป Tokyo Disney Resort ในสวนทั้งหมด วันที่ไป DisneySea จึงต้องใช้อินเทอร์เน็ตมือถือตั้งแต่ประตูทางเข้า" />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            จะใส่ DisneySea ในทริปที่ยาวขึ้นใช่ไหม ต้องใช้เวลาเต็ม 1 วันของ{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโตเกียว 3 วัน (ภาษาอังกฤษ)</Link> และครอบครัวเปรียบเทียบกับ Disneyland ได้ใน{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>เที่ยวโตเกียวกับเด็ก (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อยเรื่องตั๋ว Tokyo DisneySea" />

        <Related
          items={[
            { href: "/th/guides/attractions/tokyo-disney-tickets", title: "ตั๋วดิสนีย์แลนด์โตเกียว (2026): บัตรระบุวัน และเลือกแลนด์หรือซี" },
            { href: "/guides/attractions/tokyo-disney-hotels", title: "โรงแรมโตเกียวดิสนีย์ 2026: 16 แห่ง Disney, Official และ Partner (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "แผนเที่ยวโตเกียว 3 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "แผนเที่ยวโตเกียวกับเด็ก (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/japan-attraction-ticket-prices", title: "ราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น" },
            { href: "/guides/attractions/klook-vs-kkday-japan", title: "Klook กับ KKday สำหรับญี่ปุ่น 2026 (ภาษาอังกฤษ)" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เลือกวัน แล้วจองที่พัก</h2>
            <p className={styles.ctaBannerDesc}>
              ตั๋ว DisneySea ของวันที่คุณเลือกเปิดขายล่วงหน้า 2 เดือน เวลา 14:00 น. ตามเวลาญี่ปุ่น พักที่ไมฮามะแล้วเดินไปทันสวนเปิด 9:00 น. ได้สบาย ๆ
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ตั๋ว DisneySea →
              </KlookLink>
              <KlookLink href={sameDayCards[0].url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                โรงแรมไมฮามะ →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
