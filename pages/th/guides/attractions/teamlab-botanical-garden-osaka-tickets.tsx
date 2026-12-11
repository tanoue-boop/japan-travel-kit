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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  dotonboriCityCruise,
  osakaAmazingPass,
  osakaPrivateWalkingTour,
  shinsekaiNightFoodTour,
  teamlabBotanicalGardenOsakaTicket,
  teamlabBotanicalTripPrep,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Thai edition of /guides/attractions/teamlab-botanical-garden-osaka-tickets, added 2026-12-01
// (task jtk-20261201-TR01). Mirrors the English page section by section: lead answer, quick answer,
// price, hours, winter, booking rules, rain, trip prep, Osaka vs the two Tokyo venues, access,
// steps, FAQ (5), tour picks, related guides and the closing banner. Every figure, date and source
// is the English page's (teamlab.art exhibition page and FAQ, metronine.osaka, JMA normals, read
// 29 Nov 2026); nothing first-hand. Title term: Thai results keep the Latin name "teamLab Botanical
// Garden Osaka" (the Thai phrase ทีมแล็บ โอซาก้า สวนพฤกษศาสตร์ returned only English listings), so the
// title is ตั๋ว + the Latin name, with สวนพฤกษศาสตร์นากาอิ in the H1 and description. Nagai is นากาอิ
// and the line สาย Midosuji, as on the Thai winter itinerary.
// 7 Dec 2026 (task-jtk-20261207-C01): same change as the English page — question title = H1, price
// and winter-hours tables at the top with a conclusion row, JR Hanwa Line access; teamlab.art re-read
// 7 Dec, figures unchanged.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/teamlab-botanical-garden-osaka-tickets";
const TITLE = "ตั๋ว teamLab Botanical Garden Osaka ราคาเท่าไร? ¥1,800";
const H1 = TITLE;
const DESC =
  "ตั๋ว teamLab Botanical Garden Osaka ผู้ใหญ่ ¥1,800 เด็ก 6–15 ปี ¥500 (หน้างาน +¥200) หน้าหนาวเปิด 18:00–21:30 ปิด 1–8 ก.พ. 2027";

const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.teamlab.art/e/botanicalgarden/";

const TEAMLAB_URL = klookFor(teamlabBotanicalGardenOsakaTicket.url, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { ticket: "สรุป: ตั๋วผู้ใหญ่", advance: "¥1,800 (ราคาตามวัน)", door: "¥2,000 เฉพาะตั๋ววันนั้น อาจขายหมด" },
  { ticket: "ผู้ใหญ่ (16 ปีขึ้นไป)", advance: "¥1,800", door: "¥2,000 (+¥200)" },
  { ticket: "เด็กอายุ 6–15 ปี", advance: "¥500", door: "¥600 (+¥100)" },
  { ticket: "ส่วนลดผู้พิการ", advance: "¥900", door: "¥1,000 (+¥100)" },
  { ticket: "เด็กก่อนวัยเรียน", advance: "ฟรี", door: "ฟรี" },
];

const hoursRows = [
  { period: "9 พฤศจิกายน 2026 – 31 มกราคม 2027 (ช่วงปัจจุบัน)", open: "18:00–21:30", last: "20:30" },
  { period: "14 ธันวาคม 2026 และ 18 มกราคม 2027", open: "ปิด", last: "—" },
  { period: "1–8 กุมภาพันธ์ 2027", open: "ปิด", last: "—" },
  { period: "9–28 กุมภาพันธ์ 2027", open: "18:30–21:30", last: "20:30" },
];

const bookingRows = [
  {
    q: "ซื้อตั๋วหน้างานได้ไหม",
    a: "ได้ แต่ขายเฉพาะตั๋วของวันนั้นและแพงกว่า ผู้ใหญ่มีค่าธรรมเนียมเพิ่ม ¥200 ส่วนตั๋วเด็กและตั๋วส่วนลดผู้พิการเพิ่ม ¥100 หน้าทางการยังระบุว่าตั๋วหน้างานอาจขายหมด จึงควรใช้เป็นทางเลือกสำรองเท่านั้น",
  },
  {
    q: "เปลี่ยนวันได้ไหม",
    a: "ตั๋วที่ซื้อจากเว็บไซต์ทางการเปลี่ยนวันได้สูงสุด 3 ครั้ง จนถึง 21:00 น. ของวันเข้าชมที่ระบุบนตั๋ว ช่องทางซื้ออื่นมีเงื่อนไขแตกต่างกันไป จึงควรอ่านเงื่อนไขในหน้าชำระเงินก่อนจ่าย",
  },
  {
    q: "ยกเลิกได้ไหม",
    a: "ตั๋วจากเว็บไซต์ทางการยกเลิกได้ และต้องยกเลิกให้เสร็จก่อน 21:00 น. ของวันเข้าชมที่กำหนด ช่องทางซื้ออื่นใช้เงื่อนไขของตัวเองเช่นกัน",
  },
  {
    q: "ราคาเปลี่ยนตามวันไหม",
    a: "เปลี่ยน teamLab ระบุว่าใช้ระบบราคาตามความต้องการ (dynamic pricing) ¥1,800 จึงเป็นราคาผู้ใหญ่ที่ประกาศไว้ ไม่ใช่ราคาตายตัว ควรดูราคาของวันที่คุณจะไปในหน้าชำระเงิน",
  },
  {
    q: "ปิดวันไหนบ้าง",
    a: "เว็บไซต์อย่างเป็นทางการระบุว่าวันปิดไม่มีกำหนดตายตัว ได้แก่ 14 ธันวาคม 2026, 18 มกราคม 2027 และตลอดช่วงวันที่ 1–8 กุมภาพันธ์ 2027 ไม่มีวันหยุดประจำสัปดาห์ จึงควรตรวจสอบวันที่ต้องการเข้าชมในปฏิทินทางการ แทนการคาดเดาวันปิดจากรูปแบบเดิม",
  },
];

const venueRows = [
  {
    venue: "teamLab Botanical Garden Osaka",
    where: "สวนพฤกษศาสตร์นากาอิ เขตฮิงาชิซูมิโยชิ โอซาก้า",
    indoors: "กลางแจ้ง ภายในสวนพฤกษศาสตร์ที่เปิดให้บริการตามปกติ",
    when: "เปิดเฉพาะกลางคืน 18:00–21:30 ถึง 31 ม.ค. 2027 และ 18:30–21:30 ตั้งแต่ 9 ก.พ. 2027",
    adult: "¥1,800 (ราคาตามวัน)",
  },
  {
    venue: "teamLab Planets TOKYO",
    where: "โทโยสุ โตเกียว",
    indoors: "ในร่ม เดินเท้าเปล่าและมีโซนน้ำ",
    when: "กลางวันและช่วงค่ำ รอบเข้าชมทุก 30 นาที",
    adult: "เริ่มต้น ¥3,800",
  },
  {
    venue: "teamLab Borderless",
    where: "อาซาบุไดฮิลส์ โตเกียว",
    indoors: "ในร่ม เป็นห้องต่อกันแบบเขาวงกต",
    when: "กลางวันและช่วงค่ำ แบบระบุรอบหรือ Flexible Pass",
    adult: "เริ่มต้น ¥3,400",
  },
];

const steps = [
  {
    title: "เช็กก่อนว่าวันที่จะไปเป็นวันปิดหรือไม่",
    desc: "ควรตรวจสอบเรื่องนี้เป็นอย่างแรก หน้าทางการประกาศวันปิดทีละวัน ได้แก่ 14 ธันวาคม 2026, 18 มกราคม 2027 และ 1–8 กุมภาพันธ์ 2027 ควรตรวจสอบว่าคืนที่จะไปเปิดหรือไม่ แทนการคิดว่าเปิดแน่นอน",
  },
  {
    title: "ดูเวลาเปิดของช่วงที่คุณจะไป ไม่ใช่เวลา “ปกติ”",
    desc: "ที่นี่เปิดให้เข้าชมเฉพาะกลางคืน โดยเวลาเปิดขึ้นอยู่กับเวลาพระอาทิตย์ตก เวลาจึงเปลี่ยนไปตลอดปี ตั้งแต่ 9 พฤศจิกายน 2026 ถึง 31 มกราคม 2027 เปิด 18:00–21:30 เข้าได้ถึง 20:30 น. และ 9–28 กุมภาพันธ์ 2027 เปิด 18:30 น. เวลาที่ต้องยึดคือเวลาเข้าชมได้ช้าที่สุด ไม่ใช่เวลาปิด",
  },
  {
    title: "ซื้อตั๋วล่วงหน้า แทนการซื้อหน้างาน",
    desc: "ตั๋วผู้ใหญ่ล่วงหน้า ¥1,800 เทียบกับหน้างาน ¥2,000 และตั๋วเด็ก ¥500 เทียบกับ ¥600 หน้าทางการยังเตือนว่าตั๋วสำหรับวันนั้นอาจขายหมด ถ้าซื้อล่วงหน้าก็ไม่ต้องกังวลเรื่องนี้",
  },
  {
    title: "เลือกช่องทางซื้อให้เหมาะกับบัตรและแผนการเดินทาง",
    desc: "ตั๋วจากเว็บไซต์ขายตั๋วอย่างเป็นทางการเปลี่ยนวันได้สูงสุด 3 ครั้ง จนถึง 21:00 น. ของวันเข้าชม เป็นช่องทางที่ยืดหยุ่นที่สุดหากยังไม่แน่ใจว่าจะไปวันไหนระหว่างอยู่โอซาก้า Klook รับชำระด้วยบัตรที่ออกนอกญี่ปุ่น และขายทั้งบัตรเข้าชมอย่างเดียว หรือแบบรวมตั๋ว JR HARUKA เที่ยวเดียวจากสนามบินคันไซ",
  },
  {
    title: "แต่งกายให้เหมาะกับการเดินชมกลางแจ้งตอนกลางคืน และเช็กพยากรณ์อากาศ",
    desc: "นิทรรศการทั้งหมดอยู่กลางแจ้ง teamLab แนะนำให้แต่งกายตามฤดูกาลและสภาพอากาศ และ FAQ ระบุว่าเปิดแม้ฝนตก แต่ถ้ามีประกาศเตือนพายุ ฝนตกหนัก หรือฟ้าผ่า อาจเลื่อนเวลาเปิดหรือปิด จึงควรดูพยากรณ์อากาศในวันนั้น",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ตั๋ว teamLab Botanical Garden Osaka ราคาเท่าไร",
    a: `หน้าทางการของ teamLab ระบุผู้ใหญ่อายุ 16 ปีขึ้นไป ¥1,800 เด็กอายุ 6–15 ปี ¥500 ส่วนลดผู้พิการ ¥900 และเด็กก่อนวัยเรียนเข้าฟรี teamLab ใช้ระบบราคาตามวัน ราคาจึงอาจเปลี่ยนตามวันที่ และถ้าซื้อหน้างาน ตั๋วผู้ใหญ่แพงขึ้น ¥200 และตั๋วเด็กแพงขึ้น ¥100 ตรวจสอบเมื่อ ${CHECKED_ISO}`,
  },
  {
    q: "teamLab Botanical Garden Osaka เปิดกี่โมง",
    a: `เปิด 18:00 ถึง 21:30 น. เข้าได้ถึง 20:30 น. ทุกค่ำที่เปิดตั้งแต่ 9 พฤศจิกายน 2026 ถึง 31 มกราคม 2027 ตามตารางทางการที่ตรวจสอบเมื่อ ${CHECKED_ISO} ตั้งแต่ 9–28 กุมภาพันธ์ 2027 จะเปิดช้าลงเป็น 18:30 น. และยังปิด 21:30 น. หลังเวลาเข้าชมได้ช้าที่สุดจะเข้าไม่ได้`,
  },
  {
    q: "teamLab Botanical Garden Osaka เปิดหน้าหนาวไหม",
    a: "เปิด โดยเปิด 18:00–21:30 ตลอดเดือนธันวาคมและมกราคม และ 18:30–21:30 ตั้งแต่ 9 กุมภาพันธ์ 2027 ยกเว้นวันปิดที่ประกาศไว้ คือ 14 ธันวาคม 2026, 18 มกราคม 2027 และทั้งช่วง 1–8 กุมภาพันธ์ 2027 นิทรรศการทั้งหมดจัดกลางแจ้ง และตามค่าปกติ 1991–2020 ของกรมอุตุนิยมวิทยาญี่ปุ่น อุณหภูมิต่ำสุดเฉลี่ยรายวันของโอซาก้าในเดือนมกราคมคือ 3.0°C จึงควรแต่งตัวให้อยู่ข้างนอกได้หนึ่งชั่วโมงขึ้นไป",
  },
  {
    q: "teamLab Botanical Garden Osaka เปิดตอนฝนตกไหม",
    a: `เปิด FAQ ทางการของ teamLab ระบุว่าเปิดแม้ฝนตก แต่อาจปิดหรือระงับการเข้าชมชั่วคราวตามสถานการณ์ที่สถานที่จัดงาน ถ้ามีประกาศเตือนพายุ เตือนฝนตกหนัก หรือเตือนฟ้าผ่า อาจเลื่อนเวลาเปิดหรือปิดได้ ตรวจสอบเมื่อ ${CHECKED_ISO}`,
  },
  {
    q: "ต้องจองตั๋ว teamLab Botanical Garden Osaka ล่วงหน้าไหม",
    a: "ไม่จำเป็นเสมอไป เพราะมีขายตั๋วสำหรับวันนั้นหน้างาน แต่ซื้อล่วงหน้าถูกกว่า ¥200 สำหรับผู้ใหญ่ และ ¥100 สำหรับเด็ก หน้าทางการของ teamLab ยังเตือนว่าตั๋วหน้างานอาจขายหมด ตั๋วที่ซื้อจากเว็บไซต์ทางการเปลี่ยนวันได้สูงสุด 3 ครั้งจนถึง 21:00 น. ของวันเข้าชม การซื้อล่วงหน้าจึงแทบไม่ลดความยืดหยุ่น",
  },
];

const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "Osaka Amazing Pass",
    ctaLabel: "ดู Osaka Amazing Pass บน Klook →",
    why: "สวนเปิดเฉพาะกลางคืนและต้องซื้อตั๋วแยกต่างหาก จึงเหลือเพียงวางแผนช่วงก่อนเข้าชม Osaka Amazing Pass ใช้เข้าสถานที่ในเมืองได้กว่า 40 แห่ง และนั่ง Metro ระหว่างจุดต่าง ๆ ได้ รวมถึงสาย Midosuji ที่ใช้ไปนากาอิ",
  },
  {
    label: "โรงแรมย่านนัมบะ",
    ctaLabel: "ดูโรงแรมย่านนัมบะบน Klook →",
    why: "นากาอิอยู่บนสาย Midosuji สายเดียวกับนัมบะ ถ้าพักนัมบะ ขากลับหลัง 21:00 น. ก็เดินทางได้โดยไม่ต้องเปลี่ยนขบวน และช่วงบ่ายยังเดินไปโดทงโบริกับตลาดคุโรมงได้",
  },
  {
    label: "ทัวร์รถบัสสองชั้น Osaka Sky Vista ครึ่งวัน",
    ctaLabel: "ดูทัวร์รถบัสโอซาก้า →",
    why: "ทัวร์ครึ่งวันบนรถบัสสองชั้นแบบเปิดหลังคา จบก่อนเวลาเปิด 18:00 น. โดยมีเวลาเหลือ เหมาะกับช่วงกลางวัน หากจองเข้าชมเวลา 18:00 น. ไว้แล้ว",
  },
  {
    label: "Klook Japan eSIM",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ต้องสแกน QR Code ที่ประตูทางเข้าสวนตอนกลางคืน และเดินจากสถานีประมาณ 10 นาที ถ้าอินเทอร์เน็ตมือถือพร้อมใช้ก่อนออกจาก Wi-Fi ของโรงแรมจะสะดวกกว่า",
  },
];

const tripPrepItems: KlookTripPrepItem[] = teamlabBotanicalTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_TH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(osakaPrivateWalkingTour, LOCALE, {
    title: "ทัวร์เดินเที่ยวโอซาก้าแบบส่วนตัว ครึ่งวันหรือเต็มวัน",
    desc: "ไกด์ส่วนตัวที่พูดภาษาอังกฤษหรือญี่ปุ่น พาเที่ยวย่านนัมบะและชินไซบาชิตามเส้นทางที่คุณกำหนด",
  }),
  withKlookLocale(dotonboriCityCruise, LOCALE, {
    title: "ล่องเรือชมย่านโดทงโบริ โอซาก้า",
    desc: "ล่องเรือ 20 นาทีจากท่าเรือทาซาเอมอนบาชิ ผ่านป้ายกูลิโกะ มีที่นั่งแบบเลานจ์ นำเครื่องดื่มขึ้นเรือได้ และพาสัตว์เลี้ยงไปได้",
  }),
  withKlookLocale(shinsekaiNightFoodTour, LOCALE, {
    title: "ทัวร์อาหารกลางคืนย่านชินเซไก โอซาก้า กับไกด์ท้องถิ่น",
    desc: "ทัวร์แบบกลุ่ม 3 ชั่วโมง เวลา 17:30–20:30 น. สำหรับ 2–9 คน แวะร้านในชินเซไก 5 ร้าน อาหาร 15 อย่างและเครื่องดื่ม 3 แก้ว เช่น คุชิคัตสึ โดเตะยากิ ทาโกะยากิ โอเด้ง ยากิโทริ เกี๊ยวซ่า และไทยากิเป็นของหวาน นำเที่ยวเป็นภาษาอังกฤษ",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋ว teamLab Botanical Garden Osaka" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThTeamlabBotanicalGardenOsakaPage({ updated }: { updated: PageUpdated }) {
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
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            ตั๋วล่วงหน้าสำหรับผู้ใหญ่ ¥1,800 และเด็กอายุ 6–15 ปี ¥500 สวนเปิด 18:00–21:30 น. (เข้าได้ถึง 20:30 น.) ตั้งแต่ 9 พฤศจิกายน 2026 ถึง 31 มกราคม 2027 สถานีที่ใกล้ที่สุดคือนากาอิ สาย Midosuji ของ Osaka Metro เดินประมาณ 10 นาทีจากทางออก 3 (ข้อมูลจาก teamLab ตรวจสอบเมื่อ {CHECKED})
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาทางการ", "เปิดเฉพาะกลางคืน", "เทียบกับ Planets และ Borderless"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>ตั๋ว teamLab Botanical Garden Osaka ซื้อล่วงหน้าราคาผู้ใหญ่ (16 ปีขึ้นไป) ¥1,800 และเด็กอายุ 6–15 ปี ¥500</strong> ส่วนหน้างานราคา ¥2,000 / ¥600 ขายเฉพาะตั๋ววันนั้นและอาจขายหมด ช่วงฤดูหนาวเปิด <strong>18:00–21:30 น. (เข้าได้ถึง 20:30 น.)</strong> ตั้งแต่ 9 พฤศจิกายน 2026 ถึง 31 มกราคม 2027 และ 18:30–21:30 น. ตั้งแต่ 9 กุมภาพันธ์ 2027 ปิดวันที่ 14 ธันวาคม 2026, 18 มกราคม 2027 และ <strong>1–8 กุมภาพันธ์ 2027</strong> และ teamLab ใช้ระบบราคาตามวัน จึงควรดูราคาของวันที่จะไปตอนชำระเงิน
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ประเภทตั๋ว", "ซื้อล่วงหน้า", "ซื้อหน้างาน"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.advance}</td>
                      <td className={styles.tdPrice}>{row.door}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ช่วงหน้าหนาว", "เวลาเปิด", "เข้าได้ถึง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row, i) => (
                    <tr key={row.period} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.period}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {CHECKED_ISO} จาก <a href={OFFICIAL_URL} target="_blank" rel="noopener">{OFFICIAL_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              จองตั๋ว teamLab Botanical Garden บน Klook →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>ข้อมูลสำคัญ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ผู้ใหญ่ / เด็ก</p>
                <p className={styles.verdictStatValue}>¥1,800 / ¥500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เวลาเปิด (ถึง 31 ม.ค. 2027)</p>
                <p className={styles.verdictStatValue}>18:00–21:30 เข้าได้ถึง 20:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>การเดินทาง</p>
                <p className={styles.verdictStatValue}>นากาอิ (M26) เดิน 10 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ซื้อหน้างาน</p>
                <p className={styles.verdictStatValue}>ผู้ใหญ่ +¥200 อาจขายหมด</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ซื้อตั๋วล่วงหน้า เพราะถูกกว่าหน้างานและตั๋วหน้างานอาจหมด และตรวจสอบเวลาเปิดให้บริการของวันที่คุณจะไป แทนการอ้างอิงเวลาจากแหล่งอื่น เพราะที่นี่เปิดตามเวลาพระอาทิตย์ตกและเปลี่ยนเวลาทุกไม่กี่สัปดาห์
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูตั๋ว teamLab Botanical Garden →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋ว teamLab Botanical Garden Osaka ราคาเท่าไร</h2>
          <p className={styles.bodyText}>
            ผู้ใหญ่ (16 ปีขึ้นไป) ¥1,800 เด็กอายุ 6–15 ปี ¥500 ผู้ถือบัตรประจำตัวคนพิการ ¥900 และเด็กก่อนวัยเรียนเข้าฟรี ถ้าซื้อหน้างานในวันนั้นเพิ่ม ¥200 หรือ ¥100 teamLab ระบุว่าตั๋วแบบเสียเงินทุกประเภทมีราคาแตกต่างกันตามวันเข้าชม จึงควรดูราคาของวันที่คุณจะไปตอนชำระเงิน ตารางราคาทั้งหมดอยู่ด้านบนสุดของหน้านี้
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบราคาเมื่อ {CHECKED} จากหน้านิทรรศการอย่างเป็นทางการของ teamLab ซึ่งระบุด้วยว่าใช้ระบบราคาตามวัน ราคาผู้ใหญ่จึงอาจต่างกันตามวันที่ และยอดที่ต้องจ่ายจริงดูได้จากหน้าชำระเงินเท่านั้น ราคาในคอลัมน์ซื้อหน้างานรวมค่าธรรมเนียมเพิ่มที่หน้าเดียวกันประกาศไว้แล้ว (ผู้ใหญ่ +¥200 เด็กและส่วนลดผู้พิการ +¥100) และหน้าเดียวกันระบุว่าหน้างานจำหน่ายเฉพาะตั๋วสำหรับวันนั้นและอาจขายหมด สถานที่อื่นที่เราตรวจสอบแล้วดูได้ใน{" "}
            <Link href="/th/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              ตารางราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น
            </Link>
          </p>
        </section>

        <BookingEsimCard lead="หลังจองตั๋วเข้าชมแล้ว ควรเตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทางถึงญี่ปุ่น" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลาเปิด</span>
          <h2 className={styles.sectionTitle}>teamLab Botanical Garden Osaka เปิดกี่โมง</h2>
          <p className={styles.bodyText}>
            18:00–21:30 น. เข้าได้ถึง 20:30 น. ตั้งแต่ 9 พฤศจิกายน 2026 ถึง 31 มกราคม 2027 ที่นี่เปิดให้เข้าชมเฉพาะกลางคืน โดยเวลาเปิดขึ้นอยู่กับเวลาพระอาทิตย์ตก จึงประกาศเวลาเปิดแยกตามช่วงวันที่ และตั้งแต่ 9–28 กุมภาพันธ์ 2027 จะเปิด 18:30 น. ตารางเวลาแต่ละช่วงอยู่ด้านบนสุดของหน้านี้
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            เว็บไซต์อย่างเป็นทางการระบุว่าวันปิดไม่มีกำหนดตายตัวและเวลาเปิดเปลี่ยนตามฤดูกาล ยังไม่มีการประกาศเวลาหลัง 28 กุมภาพันธ์ 2027 จึงควรตรวจสอบวันที่ต้องการเข้าชมในปฏิทิน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>หน้าหนาว</span>
          <h2 className={styles.sectionTitle}>teamLab Botanical Garden Osaka เปิดหน้าหนาวไหม</h2>
          <p className={styles.bodyText}>
            เปิด ทุกค่ำตลอดเดือนธันวาคมและมกราคม เวลา 18:00–21:30 น. ยกเว้นวันปิดที่ประกาศไว้ คือ 14 ธันวาคม 2026 และ 18 มกราคม 2027 ช่วงที่ปิดในหน้าหนาวคือ <strong>1–8 กุมภาพันธ์ 2027</strong> ก่อนกลับมาเปิด 18:30 น. ตั้งแต่ 9 กุมภาพันธ์ นิทรรศการทั้งหมดจัดกลางแจ้ง จึงควรสวมเสื้อผ้ากันหนาวให้อยู่กลางแจ้งในค่ำฤดูหนาวของโอซาก้าได้หนึ่งชั่วโมงขึ้นไป
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูวันเปิดในฤดูหนาวบน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจองตั๋ว teamLab Botanical Garden Osaka ล่วงหน้าไหม</h2>
          <p className={styles.bodyText}>
            ไม่จำเป็นเสมอไป เพราะหน้างานมีขายตั๋วสำหรับวันนั้น แต่การซื้อล่วงหน้าทั้งถูกกว่าและไม่ต้องกังวลว่าจะหมด และที่นี่การซื้อล่วงหน้าเสียความยืดหยุ่นน้อยกว่าสถานที่ส่วนใหญ่ เพราะตั๋วจากเว็บไซต์ทางการเปลี่ยนวันได้สูงสุด 3 ครั้ง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["คำถาม", `ข้อมูลจาก teamLab (ตรวจสอบเมื่อ ${CHECKED})`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            ช่องทางซื้อที่ควรรู้มีสองช่องทาง ตั๋วจากเว็บไซต์ขายตั๋วอย่างเป็นทางการเปลี่ยนวันได้ 3 ครั้ง และมีอีเมลแจ้งเมื่อปิด ส่วน Klook รับชำระด้วยบัตรที่ออกนอกญี่ปุ่น และขายทั้งบัตรเข้าชมอย่างเดียว หรือแบบรวมตั๋ว JR HARUKA เที่ยวเดียวจากสนามบินคันไซ ซึ่งน่าดูถ้าคุณจะไปในค่ำวันที่เดินทางถึงญี่ปุ่น
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋วบน Klook →
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดู Osaka Amazing Pass →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>สภาพอากาศ</span>
          <h2 className={styles.sectionTitle}>teamLab Botanical Garden Osaka เปิดตอนฝนตกไหม</h2>
          <p className={styles.bodyText}>
            เปิด FAQ ทางการของ teamLab ระบุว่านิทรรศการเปิดแม้ฝนตก แต่อาจปิดหรือระงับการเข้าชมชั่วคราวตามสถานการณ์ที่สถานที่จัดงาน เกณฑ์ที่ระบุชัดเจนคือประกาศเตือนภัยทางสภาพอากาศ ถ้ามีประกาศเตือนพายุ เตือนฝนตกหนัก หรือเตือนฟ้าผ่า อาจเลื่อนเวลาเปิดหรือปิดในค่ำนั้น
          </p>
          <p className={styles.bodyText}>
            มีสองเรื่องที่ควรรู้เมื่อวางแผน ข้อแรก นิทรรศการทั้งหมดอยู่กลางแจ้งไม่มีหลังคา แม้จะเปิดตามปกติ แต่การเข้าชมในค่ำที่ฝนตกจะต่างไปมาก teamLab แนะนำเพียงให้แต่งกายตามฤดูกาลและสภาพอากาศ ข้อที่สอง การซื้อจากเว็บไซต์ขายตั๋วทางการมีข้อดีที่ไม่ค่อยมีใครพูดถึง คือประกาศปิดจะส่งไปยังอีเมลที่ใช้ซื้อตั๋ว คุณจึงรู้ก่อนเดินทางข้ามเมือง ถ้าจองวันไว้แล้วแต่พยากรณ์อากาศไม่ดี ให้ใช้สิทธิ์เปลี่ยนวันเข้าชมแทนการไปซื้อตั๋วหน้างาน
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบนโยบายเรื่องสภาพอากาศเมื่อ {CHECKED} จาก FAQ อย่างเป็นทางการของ teamLab สำหรับผู้ที่ไปหน้าหนาว ควรรู้ว่าการอยู่กลางแจ้งหนึ่งชั่วโมงหลัง 18:00 น. ในโอซาก้าเป็นอย่างไร ค่าปกติ 1991–2020 ของกรมอุตุนิยมวิทยาญี่ปุ่นระบุอุณหภูมิต่ำสุดเฉลี่ยรายวันของเดือนมกราคมที่ 3.0°C และอุณหภูมิเฉลี่ยทั้งเดือน 6.2°C
          </p>
        </section>

        <KlookTripPrep
          label="แผนเที่ยวช่วงอื่นของวัน"
          heading="ค่ำวันที่ไปนากาอิ ควรจองอะไรเพิ่ม"
          intro="ที่นี่ไม่เปิดก่อน 18:00 น. สิ่งที่ควรวางแผนจึงเป็นช่วงบ่ายก่อนเข้าชม และการเดินทางกลับด้วยสาย Midosuji หลังจากนั้น รายการด้านล่างเหมาะกับผู้ที่จะเข้าชมเวลา 18:00 น. ทางตอนใต้ของเมือง"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>Botanical Garden Osaka เทียบกับ teamLab Planets และ Borderless</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ถ้าต้องเลือกแห่งเดียว ให้เลือกตามเมืองที่คุณพัก เพราะทั้งสามแห่งให้ประสบการณ์ที่แตกต่างกัน ที่โอซาก้าอยู่กลางแจ้ง เปิดหลังมืด และราคาไม่ถึงครึ่ง ส่วนสองแห่งในโตเกียวอยู่ในร่ม เปิดตลอดวัน และจัดแสดงในห้องต่าง ๆ แทนเส้นทางเดินกลางแจ้ง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่", "ที่ตั้ง", "ในร่มหรือกลางแจ้ง", "เวลาเปิด", "ราคาผู้ใหญ่"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {venueRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.indoors}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ข้อมูลของโอซาก้าตรวจสอบเมื่อ {CHECKED} ส่วนราคาสองแห่งในโตเกียวเป็นตัวเลขที่ตรวจสอบไว้ใน{" "}
            <Link href="/th/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              คู่มือ teamLab Planets
            </Link>{" "}
            และ{" "}
            <Link href="/th/guides/attractions/teamlab-borderless-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              คู่มือ teamLab Borderless
            </Link>{" "}
            ซึ่งมีวันที่ตรวจสอบของแต่ละหน้า ทั้งสามแห่งตั้งราคาตามวัน แต่ละตัวเลขจึงเป็นราคาขั้นต่ำ ถ้าจะไปเกียวโตต่อ{" "}
            <Link href="/th/guides/attractions/teamlab-kyoto-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              คู่มือตั๋ว teamLab Biovortex Kyoto
            </Link>{" "}
            อธิบายพิพิธภัณฑ์ในร่มที่เดินจากสถานีเกียวโต 7 นาที เปิด 9:00–21:00 น.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>ไป teamLab Botanical Garden Osaka อย่างไร</h2>
          <p className={styles.bodyText}>
            นั่งสาย Midosuji ไปสถานีนากาอิ (M26) แล้วเดินประมาณ 10 นาทีจากทางออก 3 ตามเวลาเดินที่ Osaka Metro ประกาศ และ teamLab ระบุสถานีนากาอิ สาย JR Hanwa เดิน 12 นาทีด้วย (ตรวจสอบเมื่อ {CHECKED_ISO}) นิทรรศการอยู่ในสวนพฤกษศาสตร์นากาอิ ภายในสวนสาธารณะนากาอิ เลขที่ 1-23 Nagaikoen เขตฮิงาชิซูมิโยชิ ทางตอนใต้ของเมือง
          </p>
          <p className={styles.bodyText}>
            รถไฟสาย Midosuji ช่วยให้เดินทางช่วงค่ำได้สะดวก นัมบะ ชินไซบาชิ และอูเมดะอยู่บนสายนี้ทั้งหมด ทั้งขาไปและขากลับจึงเดินทางได้โดยไม่ต้องเปลี่ยนขบวนในช่วงค่ำ{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              คู่มือการเดินทางในโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            อธิบายสายนี้และค่าโดยสารด้วยบัตร IC และ{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              คู่มือที่พักโอซาก้า (ภาษาอังกฤษ)
            </Link>{" "}
            อธิบายข้อดีของการเลือกที่พักใกล้รถไฟสาย Midosuji ถ้าช่วงบ่ายอยู่ที่นัมบะก่อน{" "}
            <Link href="/th/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              ล่องเรือโดทงโบริ
            </Link>{" "}
            20 นาทีออกจากท่าเรือทาซาเอมอนบาชิทุกครึ่งชั่วโมงตั้งแต่ 11:00 น. ถ้าคุณเดินทางถึงสนามบินคันไซในวันเดียวกัน{" "}
            <Link href="/th/guides/transport/osaka-airport-transfer" style={linkStyle}>
              คู่มือเดินทางจากสนามบินโอซาก้า
            </Link>{" "}
            เปรียบเทียบ HARUKA กับ Rapi:t และ Klook ขายบัตรเข้าชมนี้แบบรวมตั๋ว HARUKA เที่ยวเดียว ซึ่งเหมาะกับวันที่เดินทางถึง
            ถ้าอีกวันของทริปคือ Universal Studios Japan{" "}
            <Link href="/th/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              บัตร USJ มีกี่แบบและราคาเท่าไหร่
            </Link>{" "}
            สรุป Studio Pass 3 แบบและ Express Pass 5 แบบตามปฏิทินราคาทางการ
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ขั้นตอนการจอง</span>
          <h2 className={styles.sectionTitle}>จองตั๋ว teamLab Botanical Garden Osaka อย่างไร</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว teamLab Botanical Garden →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="ช่วงบ่ายก่อนเข้าชม และช่วงค่ำหลังจากนั้น"
          intro="ถ้าเข้าชม 18:00 น. ก็ยังมีเวลาเที่ยวโอซาก้าได้ตลอดบ่าย และถ้าเลือกรอบดึกก็อาจหิวหลังออกมา ทั้งสามรายการนี้จองได้ด้วยบัญชี Klook เดียวกับบัตรเข้าชม"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "ตั๋ว teamLab Fukuoka 2026: ราคา เวลา และการจอง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/teamlab-planets-tickets", title: "ตั๋ว teamLab Planets 2026 ราคา เวลา" },
            { href: "/th/guides/attractions/teamlab-borderless-tickets", title: "ตั๋ว teamLab Borderless (2026): ราคา รอบเวลา และช่องทางซื้อ" },
            { href: "/guides/attractions/things-to-do-osaka", title: "เที่ยวโอซาก้า (2026): ที่ไหนพาสคุ้ม ที่ไหนไม่คุ้ม (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "แผนเที่ยวโอซาก้า 2 วัน (2026): รายวันและสิ่งที่ควรจอง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/osaka-attractions-pass", title: "Osaka Amazing Pass 2026: ราคา ที่เที่ยวฟรี คุ้มไหม" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "ที่พักโอซาก้า 2026: เทียบนัมบะ อูเมดะ และย่าน USJ (ภาษาอังกฤษ)" },
            { href: "/guides/transport/osaka-transportation", title: "การเดินทางในโอซาก้า (2026): รถไฟใต้ดิน รถไฟ และบัตร IC (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/japan-attraction-ticket-prices", title: "ราคาตั๋วสถานที่ท่องเที่ยวในญี่ปุ่น 2026: ราคาอย่างเป็นทางการและเงื่อนไขการจอง" },
            { href: "/guides/attractions", title: "ดูสถานที่เที่ยวอื่นในญี่ปุ่น → (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองก่อนตั๋วหน้างานจะหมด</h2>
            <p className={styles.ctaBannerDesc}>
              ตั๋วผู้ใหญ่ล่วงหน้า ¥1,800 เทียบกับหน้างาน ¥2,000 และหน้าทางการของ teamLab เตือนว่าตั๋วสำหรับวันนั้นอาจขายหมด Klook รับชำระด้วยบัตรที่ออกนอกญี่ปุ่น และขายทั้งบัตรเข้าชมอย่างเดียว หรือแบบรวมตั๋ว JR HARUKA เที่ยวเดียวจากสนามบินคันไซ
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูตั๋ว teamLab Botanical Garden →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
