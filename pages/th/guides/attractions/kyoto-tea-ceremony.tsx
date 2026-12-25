import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  kyotoCityFushimiArashiyamaTour,
  kyotoGionChairTeaCeremony,
  kyotoGionKimonoTeaCeremony,
  kyotoKimonoAiwafukuGion,
  kyotoKimonoAiwafukuKiyomizu,
  kyotoTeaCeremonyTastingMaking,
  kyotoTeaSameDayCards,
  kyotoTeaTripPrep,
  kyotoTraditionalTeaCeremonyUrl,
  ujiTaihoanWalkingTour,
  ujiTeaCeremonyKyotoDayTourFromOsaka,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Mirrors the English guide (pages/guides/attractions/kyoto-tea-ceremony.tsx) as of 19 December 2026,
// section for section (task jtk-20261219-TR01). Every price, time and source comes from that page
// (operators' sites checked 11 December 2026); none was added for this edition. The title leads with
// พิธีชงชา เกียวโต (Thailand); ประสบการณ์พิธีชงชา and ชงมัทฉะ are in the body. Gion is กิออน, as on the
// other Thai pages.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/kyoto-tea-ceremony";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "พิธีชงชา เกียวโต" }];

const CHECKED = dateLabel("2026-12-11", LOCALE);

const CAMELLIA_FLOWER_URL = "https://tea-kyoto.com/flower-general-information";
const CAMELLIA_GARDEN_URL = "https://tea-kyoto.com/garden-general-information";
const CAMELLIA_KIMONO_URL = "https://tea-kyoto.com/kimonoplan";
const CAMELLIA_CANCEL_URL = "https://tea-kyoto.com/cancellation-policy";
const MAIKOYA_GION_URL = "https://mai-ko.com/tour/kimono-tea-ceremony-gion-kiyomizu-at-the-registered-cultural-property/";
const MAIKOYA_NISHIKI_URL = "https://mai-ko.com/tour/tea-ceremony-and-kimono-experience-kyoto/";
const TAIHOAN_URL = "https://kyoto-uji-kankou.or.jp/taihoan-en.html";
const FUKUJUEN_URL = "https://experience.fukujuen.com/en/modelcourse/ujikoubou-make-uji-tea/";
const KOTO_URL = "https://teaceremony-kyoto.com/plan-price";
const JUAN_URL = "https://teaceremonykyoto.com/";

const TITLE = "พิธีชงชา เกียวโต 2026: ราคา ¥3,300–¥7,000 และสถานที่แนะนำ";
const DESC =
  "ประสบการณ์พิธีชงชา เกียวโต: รอบรวม 45–90 นาที ¥3,300–¥7,000 ต่อคน (คินคะคุจิ นิเนนซากะ กิออน) รอบส่วนตัวเริ่ม ¥7,700 กิโมโนเพิ่ม ¥3,000–¥6,000";

const gionKimonoTea = klookFor(kyotoGionKimonoTeaCeremony.url, LOCALE);
const gionChairTea = klookFor(kyotoGionChairTeaCeremony.url, LOCALE);
const tastingTea = klookFor(kyotoTeaCeremonyTastingMaking.url, LOCALE);
const kinkakujiTea = klookFor(kyotoTraditionalTeaCeremonyUrl, LOCALE);
const gionKimono = klookFor(kyotoKimonoAiwafukuGion.url, LOCALE);
const kiyomizuKimono = klookFor(kyotoKimonoAiwafukuKiyomizu.url, LOCALE);
const ujiWalk = klookFor(ujiTaihoanWalkingTour.url, LOCALE);
const ujiFromOsaka = klookFor(ujiTeaCeremonyKyotoDayTourFromOsaka.url, LOCALE);
const kyotoDayTour = klookFor(kyotoCityFushimiArashiyamaTour.url, LOCALE);

const K = ({ href, children }: { href: string; children: ReactNode }) => (
  <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener">{children}</KlookLink>
);
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Room = { name: ReactNode; area: string; length: string; price: string; kimono: string; english: string };

const rooms: Room[] = [
  {
    name: <>สรุป: พิธีชงชารอบแบบกลุ่มในตัวเมืองเกียวโต</>,
    area: "คินคะคุจิ ฮิงาชิยามะ กิออน เขตชิโมเกียว",
    length: "45–90 นาที",
    price: "ผู้ใหญ่ ¥3,300–¥7,000 ต่อคน (Koto ¥3,300, Camellia ¥4,000–¥5,000, Ju-An ¥4,800, Maikoya รวมกิโมโนประมาณ ¥7,000)",
    kimono: "Maikoya รวมแล้ว; Koto เพิ่ม ¥3,000, Camellia เพิ่ม ¥6,000",
    english: "รองรับภาษาอังกฤษทั้ง 4 แห่ง",
  },
  {
    name: <>{ext(KOTO_URL, "Tea Ceremony Koto")}: รอบแบบกลุ่ม</>,
    area: "ฝั่งตะวันตกเฉียงเหนือ: เดิน 1 นาทีจากจุดขึ้นรถบัสคินคะคุจิมิจิ",
    length: "45 นาที",
    price: "ผู้ใหญ่ ¥3,300, อายุต่ำกว่า 13 ปี ¥2,500; รอบส่วนตัว ¥7,700 ต่อคน",
    kimono: "เพิ่มบริการกิโมโนได้ในราคา ¥3,000",
    english: "ได้",
  },
  {
    name: <>{ext(JUAN_URL, "Ju-An ในวัด Jotoku-ji")}: รอบแบบกลุ่ม</>,
    area: "เขตชิโมเกียว ภายในวัด Jotoku-ji",
    length: "ประมาณ 60 นาที (เวิร์กช็อป)",
    price: "ผู้ใหญ่ ¥4,800, เด็ก ¥3,200; รอบส่วนตัว ¥55,000 ต่อการจอง (ผู้ใหญ่สูงสุด 4 คน + เด็ก 2 คน)",
    kimono: "ไม่ได้ระบุ",
    english: "ได้ มีเว็บไซต์ภาษาอังกฤษ",
  },
  {
    name: <>{ext(CAMELLIA_FLOWER_URL, "Camellia Flower Teahouse")}: รอบแบบกลุ่ม</>,
    area: "ฮิงาชิยามะ: นิเน็นซากะ ระหว่างวัดคิโยมิสึกับกิออน",
    length: "45 นาที เริ่มรอบทุกชั่วโมงตรง ตั้งแต่ 10:00–17:00 น.",
    price: "ผู้ใหญ่ ¥4,000 (¥5,000 ในเดือนมีนาคม เมษายน ตุลาคม พฤศจิกายน และช่วงปีใหม่); อายุ 6–12 ปี ¥2,500 / ¥3,000",
    kimono: "เพิ่มบริการกิโมโนได้ในราคา ¥6,000 ใส่ได้ทั้งวัน",
    english: "ได้ ดำเนินพิธีเป็นภาษาอังกฤษ",
  },
  {
    name: <>{ext(CAMELLIA_FLOWER_URL, "Camellia Flower Teahouse")}: รอบส่วนตัว</>,
    area: "ฮิงาชิยามะ: นิเน็นซากะ",
    length: "45 นาที",
    price: "¥8,000 ต่อคน (¥10,000 ในช่วงไฮซีซัน); สำหรับผู้เข้าร่วมคนเดียว ¥15,000 / ¥17,000",
    kimono: "เพิ่มบริการกิโมโนได้ในราคา ¥6,000 ใส่ได้ทั้งวัน",
    english: "ได้",
  },
  {
    name: ext(CAMELLIA_GARDEN_URL, "Camellia Garden Teahouse"),
    area: "ฝั่งตะวันตกเฉียงเหนือ: 1 นาทีจากวัดเรียวอันจิ ใกล้วัดคินคะคุจิ",
    length: "50 นาที รอบส่วนตัวเท่านั้น",
    price: "¥15,000 ต่อคนสำหรับ 2 คนขึ้นไป (¥18,000 ในช่วงไฮซีซัน); 1 คน ¥25,000 / ¥30,000",
    kimono: "ไม่มีให้บริการ",
    english: "ได้",
  },
  {
    name: ext(MAIKOYA_GION_URL, "Maikoya Gion Kiyomizu"),
    area: "กิออนและคิโยมิสึ ในอาคารที่ขึ้นทะเบียนเป็นทรัพย์สินทางวัฒนธรรม",
    length: "ประมาณ 90 นาที รวมเวลาแต่งกิโมโน",
    price: "ประมาณ ¥7,000 รวมกิโมโน (ข้อมูลราคาในหน้าเว็บ); ราคาต่างกันตามวันที่ในปฏิทินการจอง",
    kimono: "รวมแล้ว ใส่ได้ถึง 18:00",
    english: "ได้ รอบแบบกลุ่มภาษาอังกฤษ อายุ 7 ปีขึ้นไป",
  },
  {
    name: ext(MAIKOYA_NISHIKI_URL, "Maikoya Nishiki"),
    area: "ใจกลางเกียวโต ข้างตลาดนิชิกิ",
    length: "ประมาณ 90 นาที รวมเวลาแต่งกิโมโน",
    price: "ต่างกันตามวันที่ แสดงในปฏิทินการจอง",
    kimono: "รวมแล้ว ใส่ได้ถึง 18:00",
    english: "ได้ รอบแบบกลุ่มภาษาอังกฤษ อายุ 7 ปีขึ้นไป",
  },
  {
    name: ext(TAIHOAN_URL, "Taihoan (対鳳庵 โรงน้ำชาของเมืองอุจิ)"),
    area: "อุจิ ริมแม่น้ำอุจิ ใกล้วัดเบียวโดอิน",
    length: "อุสุฉะ 20–30 นาที; ชงมัทฉะเองประมาณ 40 นาที",
    price: "อุสุฉะ ¥1,500; ชงมัทฉะเอง ¥3,600 (จองล่วงหน้า 3 วัน)",
    kimono: "ไม่มีให้บริการ",
    english: "มีหน้าจองภาษาอังกฤษ ไม่ได้ระบุภาษาที่ใช้ในพิธี",
  },
  {
    name: ext(FUKUJUEN_URL, "Fukujuen Uji Kobo (福寿園): กิจกรรมบดชาด้วยโม่หิน"),
    area: "อุจิ",
    length: "40 นาที",
    price: "¥2,200 บดใบชาด้วยโม่หินให้เป็นผงมัทฉะ แล้วชงดื่ม (เป็นเวิร์กช็อป ไม่ใช่พิธีชงชา)",
    kimono: "ไม่มีให้บริการ",
    english: "มีหน้าภาษาอังกฤษ ไม่ได้ระบุภาษาที่ใช้",
  },
];

type BookRow = { place: string; how: string; cancel: string; fills: string };

const bookRows: BookRow[] = [
  {
    place: "Camellia (Flower และ Garden)",
    how: "ปฏิทินออนไลน์บน tea-kyoto.com; จองกิโมโนพร้อมพิธีชงชา",
    cancel: "คืนเงินเต็มจำนวนหากยกเลิกล่วงหน้า 3 วัน หลังจากนั้นไม่คืนเงิน; ยกเลิกเฉพาะบริการกิโมโนได้ล่วงหน้า 72 ชั่วโมง",
    fills: "รอบแบบกลุ่มรองรับผู้เข้าร่วมได้ 8 คน; มีนาคม เมษายน ตุลาคม พฤศจิกายน และช่วงปีใหม่เป็นเดือนที่ใช้ราคาไฮซีซัน",
  },
  {
    place: "Maikoya Gion Kiyomizu / Nishiki",
    how: "ปฏิทินการจองบน mai-ko.com ราคาตามวันที่",
    cancel: "ตามหน้านโยบายการยกเลิกและเลื่อนวันของ Maikoya",
    fills: "ต้องคืนกิโมโนเวลา 18:00 ไม่ว่าจะเริ่มกี่โมง รอบเช้าจึงได้ใส่กิโมโนเดินเที่ยวตอนกลางวันนานที่สุด",
  },
  {
    place: "Taihoan อุจิ",
    how: "แบบฟอร์มจองบนเว็บไซต์สมาคมการท่องเที่ยวเมืองอุจิ",
    cancel: "ไม่ได้ระบุในหน้าภาษาอังกฤษ",
    fills: "ปิดทำการ 21 ธันวาคม – 9 มกราคม; รอบชงมัทฉะเองต้องจองล่วงหน้า 3 วัน",
  },
  {
    place: "รายการบน Klook (กิออนและเกียวโต)",
    how: "เลือกวันและเวลาในหน้ารายการ",
    cancel: "เงื่อนไขแตกต่างกันไปตามกิจกรรม โปรดตรวจสอบก่อนชำระเงิน",
    fills: "กลุ่มเล็ก (รอบกิโมโนที่กิออนรับสูงสุด 10 คน)",
  },
];

const faqItems = [
  {
    q: "ร่วมพิธีชงชาที่เกียวโตได้ที่ไหนบ้าง?",
    a: `ที่ฮิงาชิยามะ มี Camellia Flower Teahouse บนนิเน็นซากะ ระหว่างวัดคิโยมิสึกับกิออน; ที่กิออนและข้างตลาดนิชิกิ มี Maikoya ที่รวมกิโมโน; ใกล้วัดเรียวอันจิและวัดคินคะคุจิ มี Camellia Garden Teahouse ซึ่งมีแต่รอบส่วนตัว; และที่อุจิ ซึ่งนั่งรถไฟ JR จากสถานีเกียวโต 16 นาที มี Taihoan โรงน้ำชาของเมือง ตรวจสอบเมื่อ ${CHECKED} จากเว็บไซต์ของผู้ให้บริการแต่ละราย`,
  },
  {
    q: "พิธีชงชาที่เกียวโตราคาเท่าไร?",
    a: `ผู้ใหญ่ ¥3,300 ถึง ¥7,000 ต่อคนสำหรับรอบแบบกลุ่มในตัวเมืองเกียวโต: Tea Ceremony Koto ใกล้วัดคินคะคุจิ ¥3,300, Camellia บนนิเน็นซากะ ¥4,000 (¥5,000 ในเดือนมีนาคม เมษายน ตุลาคม พฤศจิกายน และช่วงปีใหม่), Ju-An ในวัด Jotoku-ji ¥4,800 และ Maikoya ที่กิออนประมาณ ¥7,000 รวมกิโมโน รอบส่วนตัวเริ่มที่ ¥7,700 ต่อคน; อุสุฉะ 1 ถ้วยที่ Taihoan ในอุจิ ¥1,500 ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ประสบการณ์มัทฉะ ควรไปเกียวโตหรืออุจิ?",
    a: "เลือกเกียวโตถ้าอยากร่วมพิธีชงชาในห้องชงชาแบบมาจิยะระหว่างทางเที่ยววัด เลือกอุจิหากสนใจเรื่องชาโดยเฉพาะ อุจิอยู่ห่างจากสถานีเกียวโตประมาณ 16 นาทีด้วยรถไฟ Rapid สาย JR นาระ และกิจกรรมที่นั่นถูกกว่าและสั้นกว่า: Taihoan ¥1,500, กิจกรรมบดชาด้วยโม่หินที่ Fukujuen ¥2,200 แต่ไม่มีที่ไหนรวมกิโมโน และ Taihoan ปิดทำการตั้งแต่ 21 ธันวาคมถึง 9 มกราคม",
  },
  {
    q: "ต้องใส่กิโมโนร่วมพิธีชงชาที่เกียวโตไหม?",
    a: `ไม่ต้อง ใส่ถุงเท้าสะอาดและเสื้อผ้าที่สวมใส่สบายขณะนั่งก็พอ ถ้าอยากใส่ Maikoya รวมกิโมโนและให้ใส่ได้ถึง 18:00 ส่วน Camellia Flower Teahouse เพิ่มกิโมโนทั้งวันได้ในราคา ¥6,000 โดยแต่งตัว 1 ชั่วโมงก่อนพิธี Camellia Garden Teahouse และโรงน้ำชาในอุจิไม่มีบริการแต่งกิโมโน ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "พิธีชงชาที่เกียวโตเหมาะกับเด็กไหม?",
    a: "เหมาะ ถ้าอายุถึงเกณฑ์ขั้นต่ำของแต่ละห้อง: รอบแบบกลุ่มของ Camellia รับเด็กตั้งแต่ 6 ปี (¥2,500 หรือ ¥3,000 ในช่วงไฮซีซัน) รอบส่วนตัวตั้งแต่ 4 ปี และ Maikoya ตั้งแต่ 7 ปี ถ้าเด็กอายุน้อยกว่านั้น สอบถามผู้ให้บริการก่อน Camellia แจ้งว่า Flower Teahouse ไม่รับเด็กอายุ 3 ปีหรือต่ำกว่า",
  },
  {
    q: "พิธีชงชาที่เกียวโตใช้เวลานานเท่าไร?",
    a: "เฉพาะพิธีชงชาที่ Camellia 45 ถึง 50 นาที ที่ Maikoya ประมาณ 90 นาที เพราะต้องแต่งกิโมโนก่อนและพิธีเริ่มประมาณ 30 นาทีหลังเวลาที่จอง และที่ Taihoan ในอุจิ 20 ถึง 40 นาที",
  },
  {
    q: "ควรจองพิธีชงชาที่เกียวโตล่วงหน้านานแค่ไหน?",
    a: "นอกช่วงที่มีผู้เข้าร่วมจำนวนมาก จองล่วงหน้าไม่กี่วันก็พอ ส่วนเดือนมีนาคม เมษายน ตุลาคม พฤศจิกายน และช่วงปีใหม่ ซึ่ง Camellia ใช้ราคาไฮซีซัน ควรจองเร็วกว่านั้น รอบแบบกลุ่มมีจำนวนที่นั่งจำกัด คือ 8 คนที่ Camellia และ 10 คนในรายการกิโมโนที่กิออน และ Camellia คืนเงินเต็มจำนวนเฉพาะกรณียกเลิกล่วงหน้า 3 วัน รอบชงมัทฉะเองของ Taihoan ต้องจองล่วงหน้า 3 วัน",
  },
];

const SAME_DAY_TH: Partial<KlookSameDayCard>[] = [
  {
    label: "เช่ากิโมโนที่กิออนพร้อมทำผม: Aiwafuku Gion Shijo",
    kind: "กิโมโน",
    ctaLabel: "ดูเช่ากิโมโนกิออน →",
    why: "หากสถานที่จัดพิธีชงชาไม่มีบริการกิโมโน: เช่าทั้งวันพร้อมทำผม ใส่เดินเที่ยวกิออนต่อหลังพิธีชงชา",
  },
  {
    label: "โรงแรมย่านกิออนและฮิงาชิยามะ",
    kind: "โรงแรม",
    ctaLabel: "ดูโรงแรมกิออน →",
    why: "เดินไปห้องชงชาในกิออนได้ และเช้าวันรุ่งขึ้นเดินไปวัดคิโยมิสึได้",
  },
  {
    label: "ทัวร์เกียวโต 1 วัน: ศาลเจ้าฟุชิมิอินาริ อาราชิยามะ วัดคิโยมิสึ",
    kind: "ทัวร์ 1 วัน",
    ctaLabel: "ดูทัวร์เกียวโต 1 วัน →",
    why: "สำหรับเวลาที่เหลือของวัน: เที่ยวศาลเจ้าฟุชิมิอินาริ อาราชิยามะ และวัดคิโยมิสึกับไกด์ ออกเดินทางจากสถานีเกียวโต",
  },
];

const sameDayCards = kyotoTeaSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_TH[i]));

const TRIP_PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "เกียวโต: พิธีชงชาใส่กิโมโนที่ Orizuruya กิออน",
    ctaLabel: "ดูพิธีชงชาใส่กิโมโนที่กิออน →",
    why: "กิโมโน ทำผม และพิธีชงชา จองครั้งเดียวที่กิออน กลุ่มละไม่เกิน 10 คน เป็นวิธีที่ง่ายที่สุดในการได้ทั้งกิโมโนและพิธีชงชาในบ่ายเดียวกัน",
  },
  {
    label: "เกียวโต: พิธีชงชาแบบดั้งเดิมพร้อมมัทฉะและขนมญี่ปุ่น",
    ctaLabel: "ดูพิธีชงชาแบบนั่งเก้าอี้ที่กิออน →",
    why: "1 ชั่วโมงที่กิออน นั่งเก้าอี้ตลอด เหมาะกับคนที่นั่งคุกเข่าบนเสื่อทาทามิตลอดพิธีไม่ได้",
  },
  {
    label: "เช่ากิโมโนที่กิออนพร้อมทำผม: Aiwafuku Gion Shijo",
    ctaLabel: "ดูเช่ากิโมโนกิออน →",
    why: "หากสถานที่จัดพิธีชงชาไม่มีบริการกิโมโน: เช่าทั้งวันที่ร้านห่างจากฮานามิโคจิ 2 นาที ใส่ไปร่วมพิธีแล้วเดินเที่ยวกิออนต่อ",
  },
  {
    label: "ทัวร์เดินเที่ยวอุจิครึ่งวันพร้อมพิธีชงชาที่ Taihoan",
    ctaLabel: "ดูทัวร์อุจิพร้อม Taihoan →",
    why: "โรงน้ำชาของเมืองอุจิอยู่ในทัวร์ครึ่งวันที่มีไกด์ เหมาะกับคนที่อยากไปเมืองแห่งชามากกว่าห้องชงชาในตัวเมือง",
  },
  {
    label: "ทัวร์เกียวโต 1 วัน: ศาลเจ้าฟุชิมิอินาริ อาราชิยามะ วัดคิโยมิสึ",
    ctaLabel: "ดูทัวร์เกียวโต 1 วัน →",
    why: "สำหรับเวลาที่เหลือของวัน: เที่ยวศาลเจ้าฟุชิมิอินาริ อาราชิยามะ และวัดคิโยมิสึกับไกด์ ออกเดินทางจากสถานีเกียวโต",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "อีเมลยืนยันการจองพิธีชงชา ทางเดินจากจุดขึ้นรถบัสผ่านตรอกของนิเน็นซากะ และแผนที่ไปอุจิ ต้องเปิดดูบนมือถือทั้งหมด",
  },
];

const tripPrep = kyotoTeaTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_TH[i]));

const tourPicks = [
  withKlookLocale(kyotoGionKimonoTeaCeremony, LOCALE, {
    title: "เกียวโต: พิธีชงชาใส่กิโมโนที่ Orizuruya กิออน",
    desc: "1.5 ถึง 2 ชั่วโมง กลุ่มเล็กไม่เกิน 10 คน แต่งกิโมโนและทำผมก่อนเริ่มพิธี",
  }),
  withKlookLocale(kyotoGionChairTeaCeremony, LOCALE, {
    title: "เกียวโต: พิธีชงชาแบบดั้งเดิมพร้อมมัทฉะและขนมญี่ปุ่น",
    desc: "รอบ 1 ชั่วโมงที่กิออนแบบนั่งเก้าอี้ มีการสาธิต ชงมัทฉะเอง 1 ถ้วย และขนมเกียวโต",
  }),
  withKlookLocale(kyotoTeaCeremonyTastingMaking, LOCALE, {
    title: "เกียวโต: พิธีชงชา ชิมชา และชงมัทฉะเอง",
    desc: "รอบในเกียวโตที่เพิ่มการชิมชาเข้าไปจากรูปแบบชงเองทั่วไป ทำให้แยกความต่างของมัทฉะแต่ละเกรดได้",
  }),
  withKlookLocale(ujiTaihoanWalkingTour, LOCALE, {
    title: "ทัวร์เดินเที่ยวอุจิครึ่งวันพร้อมพิธีชงชาที่ Taihoan",
    desc: "สะพานอุจิ สวนนากาโนชิมะ และพิธีชงชาที่ Taihoan โรงน้ำชาของเมือง ในทัวร์เดินเที่ยวแบบกลุ่มครึ่งวัน",
  }),
  withKlookLocale(ujiTeaCeremonyKyotoDayTourFromOsaka, LOCALE, {
    title: "ทัวร์ 1 วันจากโอซาก้า: พิธีชงชาอุจิและไฮไลต์เกียวโต",
    desc: "ออกจากโอซาก้า ร่วมพิธีชงชาที่อุจิ พร้อมป่าไผ่อาราชิยามะ สวนมารุยามะ ศาลเจ้ายาซากะ และตลาดนิชิกิ",
  }),
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function KyotoTeaCeremonyThPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        {/* As on the English page, FAQPage carries the first five questions; the rest stay visible only. */}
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
          <p className={styles.eyebrow}>อัปเดต {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            พิธีชงชา เกียวโต 2026: <br />ราคา ¥3,300–¥7,000 และสถานที่แนะนำ
          </h1>
          <p className={styles.heroSubtitle}>
            ห้องชงชาในเกียวโตที่เปิดเผยราคา แบ่งตามย่าน ได้แก่ ฮิงาชิยามะ กิออน ย่านวัดฝั่งตะวันตกเฉียงเหนือ และอุจิ พร้อมระยะเวลา รวมกิโมโนหรือไม่ และใช้ภาษาอังกฤษหรือไม่
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${monthLabel(updated.iso, LOCALE)}`, "ราคาจากเว็บไซต์ของผู้ให้บริการ", "เทียบห้องชงชา 9 แห่ง"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>สรุปข้อมูลสำคัญ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>รอบแบบกลุ่ม</p>
                <p className={styles.verdictStatValue}>¥3,300–¥7,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ระยะเวลา</p>
                <p className={styles.verdictStatValue}>45 นาที หรือ 90 นาทีหากรวมการแต่งกิโมโน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ครั้งแรก</p>
                <p className={styles.verdictStatValue}>ฮิงาชิยามะหรือกิออน</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>ประสบการณ์พิธีชงชาที่เกียวโตราคา ¥3,300 ถึง ¥7,000 ต่อผู้ใหญ่ 1 คน</strong> สำหรับรอบแบบกลุ่ม 45 ถึง 90 นาที: Tea Ceremony Koto ใกล้วัดคินคะคุจิ ¥3,300, Camellia Flower Teahouse บนนิเน็นซากะ <strong>¥4,000</strong> (¥5,000 ในเดือนมีนาคม เมษายน ตุลาคม พฤศจิกายน และช่วงปีใหม่), Ju-An ในวัด Jotoku-ji ¥4,800 และ Maikoya ที่กิออนประมาณ ¥7,000 รวมกิโมโน รอบส่วนตัวเริ่มที่ ¥7,700 ต่อคน เลือก<strong>ฮิงาชิยามะหรือกิออน</strong>หากต้องการร่วมพิธีชงชาหลังเที่ยววัดคิโยมิสึและก่อนไปเดินเที่ยวกิออนช่วงค่ำ เลือกย่าน<strong>คินคะคุจิ</strong>สำหรับรอบแบบกลุ่มที่ถูกที่สุดหรือรอบส่วนตัว หรือไป<strong>อุจิ</strong> ซึ่งห่างจากสถานีเกียวโต 16 นาที เพื่อดื่มมัทฉะแบบบาง (อุสุฉะ) 1 ถ้วยในราคา ¥1,500 ราคาจากเว็บไซต์ของผู้ให้บริการแต่ละราย ตรวจสอบเมื่อ {CHECKED}
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              ถ้าจะร่วมพิธีที่โตเกียวแทน ที่อาซากุสะ กินซ่า ชินจูกุ หรือฮาราจูกุ ราคา ¥3,500 ถึง ¥5,720 สำหรับ 45 ถึง 90 นาที เทียบไว้ในคู่มือ<Link href="/th/guides/attractions/tea-ceremony-japan">พิธีชงชาญี่ปุ่น โตเกียว</Link> หน้านี้พูดถึงเกียวโตเท่านั้น ส่วนไร่ชาและโม่หินของอุจิ ดูได้ใน<Link href="/guides/attractions/japan-matcha-experiences" hrefLang="en">คู่มือประสบการณ์มัทฉะในญี่ปุ่น (ภาษาอังกฤษ)</Link>
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                พิธีชงชาใส่กิโมโนที่กิออน →
              </KlookLink>
              <KlookLink href={gionChairTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                พิธีชงชาแบบนั่งเก้าอี้ที่กิออน →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="วางแผนต่อในวันเดียวกัน: เช่ากิโมโน ที่พักในกิออน และที่เที่ยวอื่น ๆ ในเกียวโต" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ตารางราคา</span>
          <h2 className={styles.sectionTitle}>ร่วมพิธีชงชาที่เกียวโตได้ที่ไหนบ้าง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            มี 4 ย่าน และย่านมีผลต่อการเลือกมากกว่าราคา: ฮิงาชิยามะ (นิเน็นซากะ ใต้วัดคิโยมิสึ) กิออนและใจกลางเกียวโต ฝั่งตะวันตกเฉียงเหนือที่วัดเรียวอันจิและวัดคินคะคุจิ และอุจิ ด้านล่างคือห้องชงชาที่ผู้ให้บริการระบุระยะเวลาและราคาไว้บนเว็บไซต์ของผู้ให้บริการแต่ละแห่ง ราคาของ Maikoya แตกต่างกันตามวันที่เลือกจอง จึงไม่ได้ระบุราคาที่แน่นอนไว้ในตาราง
          </p>
          <SimpleTable
            head={["ห้องชงชา", "ย่าน", "ระยะเวลา", "ราคาต่อคน (รวมภาษี)", "กิโมโน", "ภาษาอังกฤษ"]}
            rows={rooms.map((r) => [r.name, r.area, r.length, r.price, r.kimono, r.english])}
          />
          <p className={styles.bodyText} style={note}>
            ตรวจสอบล่าสุด: {CHECKED} {ext(KOTO_URL, "Tea Ceremony Koto")}, {ext(JUAN_URL, "Ju-An")}, {ext(CAMELLIA_FLOWER_URL, "Camellia Flower Teahouse")}, {ext(CAMELLIA_GARDEN_URL, "Camellia Garden Teahouse")}, {ext(CAMELLIA_KIMONO_URL, "แพ็กเกจกิโมโนของ Camellia")} (tea-kyoto.com); {ext(MAIKOYA_GION_URL, "Maikoya Gion Kiyomizu")} และ {ext(MAIKOYA_NISHIKI_URL, "Maikoya Nishiki")} (mai-ko.com); {ext(TAIHOAN_URL, "Taihoan")} (สมาคมการท่องเที่ยวเมืองอุจิ); {ext(FUKUJUEN_URL, "Fukujuen Uji Kobo")} ราคาไฮซีซันของ Camellia ใช้ในเดือนมีนาคม เมษายน ตุลาคม พฤศจิกายน และช่วงปีใหม่ ราคาอาจเปลี่ยนแปลง ให้ยึดหน้าเว็บของผู้ให้บริการในวันที่คุณเลือก
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>พิธีชงชาที่เกียวโตราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            ผู้ใหญ่ ¥3,300 ถึง ¥7,000 ต่อคนสำหรับรอบแบบกลุ่มในตัวเมืองเกียวโต และ ¥7,700 ขึ้นไปสำหรับรอบส่วนตัว รอบแบบกลุ่มที่ถูกที่สุดคือ Tea Ceremony Koto ใกล้วัดคินคะคุจิ ¥3,300 สำหรับ 45 นาที (กิโมโนเพิ่ม ¥3,000); Ju-An ในวัด Jotoku-ji ¥4,800 ประมาณ 1 ชั่วโมง นอกตัวเมือง อุสุฉะ 1 ถ้วยพร้อมขนมที่ Taihoan ในอุจิ ¥1,500 และชงมัทฉะเองที่นั่น ¥3,600 สำหรับตัวเลือกราคาระดับกลาง มีพิธีชงชารอบแบบกลุ่มของ Camellia Flower Teahouse ¥4,000 ในช่วงปกติ และ ¥5,000 ในเดือนมีนาคม เมษายน ตุลาคม พฤศจิกายน และช่วงปีใหม่ เด็กอายุ 6 ถึง 12 ปี ¥2,500 หรือ ¥3,000 รวมการสาธิต ขนม 1 ชิ้น และมัทฉะ 1 ถ้วยที่คุณชงเอง รอบส่วนตัว: Flower Teahouse ¥8,000 ถึง ¥10,000 ต่อคน และ Garden Teahouse ใกล้วัดเรียวอันจิ ¥15,000 ถึง ¥18,000 กิโมโนที่ Camellia เพิ่ม ¥6,000 ส่วน Maikoya รวมอยู่ในราคาของวันที่คุณเลือกแล้ว
          </p>
          <p className={styles.bodyText}>
            รอบที่กิออนบน Klook ก็กำหนดราคาตามวันที่เช่นกัน <K href={gionKimonoTea}>พิธีชงชาใส่กิโมโนที่ Orizuruya กิออน</K> ใช้เวลา 1.5 ถึง 2 ชั่วโมง รับไม่เกิน 10 คน <K href={gionChairTea}>พิธีชงชา 1 ชั่วโมงแบบนั่งเก้าอี้ที่กิออน</K> เหมาะกับคนที่นั่งคุกเข่าไม่ได้ และ<K href={kinkakujiTea}>รอบใกล้วัดคินคะคุจิ</K> ใช้เวลา 45 นาทีถึง 1 ชั่วโมงกับผู้สอนจากสำนักอุระเซ็นเกะ (Urasenke)
          </p>
        </section>

        <KlookTripPrep
          label="จองไว้สำหรับวันเดียวกัน"
          heading="ควรจองอะไรคู่กับพิธีชงชาที่เกียวโต?"
          intro="พิธีชงชา กิโมโนหากสถานที่จัดพิธีชงชาไม่มีบริการกิโมโน และกิจกรรมที่เหลือของวัน ราคาบน Klook เปลี่ยนตามวันที่ เปิดหน้ารายการเพื่อดูราคาของวันที่คุณเลือก"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เกียวโตหรืออุจิ</span>
          <h2 className={styles.sectionTitle}>เกียวโตหรืออุจิ: ประสบการณ์มัทฉะแบบไหนดี?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เลือกเกียวโตถ้าอยากร่วมพิธีในบ้านแบบดั้งเดิมที่เรียกว่ามาจิยะระหว่างทางเที่ยววัด เลือกอุจิหากสนใจเรื่องชาโดยเฉพาะ อุจิอยู่ห่างจากสถานีเกียวโตประมาณ 16 นาทีด้วยรถไฟ Rapid สาย JR นาระ และร้านชาในอุจิดำเนินกิจการโดยบริษัทที่ปลูกและผสมชาเอง
          </p>
          <SimpleTable
            head={["", "ตัวเมืองเกียวโต (ฮิงาชิยามะ กิออน ฝั่งตะวันตกเฉียงเหนือ)", "อุจิ"]}
            rows={[
              ["การเดินทาง", "นั่งรถบัสหรือเดินระหว่างวัด", "รถไฟ Rapid สาย JR นาระ ประมาณ 16 นาทีจากสถานีเกียวโต"],
              ["กิจกรรม", "ชมการสาธิตพิธีชงชา แล้วชงมัทฉะเอง 1 ถ้วย", "ดื่มชา 1 ถ้วยที่ Taihoan ชงมัทฉะเอง หรือบดชาด้วยโม่หิน"],
              ["ราคา", "รอบแบบกลุ่มของ Camellia ¥4,000–¥5,000; Maikoya ตามวันที่", "¥1,500 (อุสุฉะที่ Taihoan), ¥2,200 (กิจกรรมบดชาด้วยโม่หินที่ Fukujuen), ¥3,600 (ชงมัทฉะเองที่ Taihoan)"],
              ["กิโมโน", "Maikoya รวมแล้ว; Camellia Flower เพิ่ม ¥6,000", "ไม่มีให้บริการ"],
              ["สถานที่เที่ยวใกล้เคียง", "วัดคิโยมิสึ กิออน วัดคินคะคุจิ", "วัดเบียวโดอินและแม่น้ำอุจิ"],
              ["วันปิดทำการ", "เปิดทุกวัน (ดูปฏิทิน)", "Taihoan: 21 ธ.ค. – 9 ม.ค."],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            ราคาในอุจิจาก {ext(TAIHOAN_URL, "kyoto-uji-kankou.or.jp")} และ {ext(FUKUJUEN_URL, "experience.fukujuen.com")} ตรวจสอบเมื่อ {CHECKED} ถ้าอยากไปอุจิกับไกด์ มี<K href={ujiWalk}>ทัวร์เดินเที่ยวอุจิพร้อมพิธีชงชาที่ Taihoan</K> หรือ<K href={ujiFromOsaka}>ทัวร์ 1 วันจากโอซาก้าที่มีพิธีชงชาที่อุจิ</K> แผนเที่ยวอุจิเต็มวันอยู่ใน<Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en">แผนเที่ยวเกียวโต 3 วัน (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>กิโมโน</span>
          <h2 className={styles.sectionTitle}>ต้องใส่กิโมโนไหม?</h2>
          <p className={styles.bodyText}>
            ไม่ต้อง ต้องถอดรองเท้าก่อนขึ้นไปบนเสื่อทาทามิ จึงใส่ถุงเท้าและเสื้อผ้าที่สวมใส่สบายขณะนั่ง สถานที่จัดพิธีชงชาเหล่านี้มีข้อกำหนดเพียงเท่านี้ ถ้าอยากใส่กิโมโน ให้เลือกสถานที่จัดพิธีชงชาตามบริการกิโมโนที่มีให้ Maikoya รวมกิโมโนและใส่ได้ถึง 18:00 ถ้าจองรอบเช้าก็ใส่กิโมโนเที่ยวกิออนและคิโยมิสึได้ทั้งบ่าย Camellia Flower Teahouse เพิ่มกิโมโนทั้งวันได้ในราคา ¥6,000 แต่งตัวที่สตูดิโอข้าง ๆ 1 ชั่วโมงก่อนพิธี ไม่มีบริการแต่งกิโมโนสำหรับหญิงตั้งครรภ์ แต่มีเสื้อคลุมฮาโอริให้สวมแทน Garden Teahouse และโรงน้ำชาในอุจิไม่มีบริการแต่งกิโมโน จึงควรเช่าก่อน คู่มือ<Link href="/guides/attractions/kyoto-kimono-rental" hrefLang="en">เช่ากิโมโนเกียวโต (ภาษาอังกฤษ)</Link>เทียบร้านและเวลาคืนชุด และคู่มือ<Link href="/guides/attractions/kimono-rental-japan" hrefLang="en">เช่ากิโมโนในญี่ปุ่น (ภาษาอังกฤษ)</Link>เทียบเกียวโตกับโตเกียว คามาคุระ โอซาก้า และคานาซาวะ ถ้าพิธีชงชาอยู่ในเมืองอื่นของเส้นทาง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={gionKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              เช่ากิโมโนกิออน →
            </KlookLink>
            <KlookLink href={kiyomizuKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              เช่ากิโมโนคิโยมิสึ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เด็ก</span>
          <h2 className={styles.sectionTitle}>พิธีชงชาที่เกียวโตเหมาะกับเด็กไหม?</h2>
          <p className={styles.bodyText}>
            เหมาะ ถ้าอายุถึงเกณฑ์ขั้นต่ำของแต่ละห้อง รอบแบบกลุ่มของ Camellia รับเด็กตั้งแต่ 6 ปี (¥2,500 หรือ ¥3,000 ในช่วงไฮซีซัน) และรอบส่วนตัวตั้งแต่ 4 ปี ส่วนรอบกิโมโนของ Maikoya สำหรับอายุ 7 ปีขึ้นไป Camellia Flower Teahouse ไม่รับเด็กอายุ 3 ปีหรือต่ำกว่า และขอให้ครอบครัวที่มีเด็กเล็กติดต่อก่อน ถ้ามากับเด็กเล็ก รอบส่วนตัวสะดวกกว่า เพราะไม่รบกวนผู้เข้าร่วมพิธีคนอื่น ๆ กิจกรรม 45 นาทีเป็นรอบที่สั้นกว่า ส่วนรอบกิโมโน 90 นาทีนานสำหรับเด็กเล็ก
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>พิธีชงชาในเกียวโตมักถูกจองเต็มช่วงไหน และยกเลิกได้ไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ห้องชงชามีขนาดเล็ก และช่วงที่มีผู้เข้าร่วมจำนวนมากคือเดือนที่ Camellia เก็บราคาสูงกว่า ได้แก่ มีนาคม เมษายน ตุลาคม พฤศจิกายน และช่วงปีใหม่ นอกเดือนเหล่านี้จองล่วงหน้าไม่กี่วัน ส่วนในเดือนเหล่านี้ให้จองเร็วกว่านั้น สถานที่เหล่านี้ไม่รับผู้เข้าร่วมที่ไม่ได้จองล่วงหน้า และหมดสิทธิ์คืนเงินก่อนวันจริงไม่กี่วัน
          </p>
          <SimpleTable
            head={["สถานที่", "วิธีจอง", "การยกเลิก", "ข้อควรทราบเกี่ยวกับการจอง"]}
            rows={bookRows.map((r) => [r.place, r.how, r.cancel, r.fills])}
          />
          <p className={styles.bodyText} style={note}>
            เงื่อนไขของ Camellia จาก {ext(CAMELLIA_CANCEL_URL, "tea-kyoto.com/cancellation-policy")}; ของ Maikoya จากหน้าจองที่ลิงก์ไว้ด้านบน; วันปิดทำการของ Taihoan จากหน้าเว็บของ Taihoan เอง ตรวจสอบทั้งหมดเมื่อ {CHECKED} ถ้าต้องการการจองที่สามารถเปลี่ยนวันได้แม้ใกล้ถึงวันเข้าร่วม อ่านเงื่อนไขการยกเลิกในหน้ารายการบน Klook ก่อนชำระเงิน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              พิธีชงชาใส่กิโมโนที่กิออน →
            </KlookLink>
            <KlookLink href={tastingTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ชิมชาและชงมัทฉะที่เกียวโต →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เวลาที่เหลือของวัน</span>
          <h2 className={styles.sectionTitle}>พิธีชงชาที่เกียวโตไปคู่กับอะไรได้ดี?</h2>
          <p className={styles.bodyText}>
            รอบที่นิเน็นซากะหรือกิออนเหมาะสำหรับร่วมพิธีชงชาหลังเที่ยววัดคิโยมิสึช่วงเช้าและก่อนไปเดินเที่ยวกิออนตอนพลบค่ำ ซึ่งเป็นเส้นทางวันที่ 1 ของ<Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en">แผนเที่ยวเกียวโต 2 วัน (ภาษาอังกฤษ)</Link> ช่วงค่ำในย่านเดียวกันมี<Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en">ทัวร์เดินกิออนยามค่ำ (ภาษาอังกฤษ)</Link> หรือ<Link href="/guides/attractions/kyoto-maiko-dinner" hrefLang="en">ดินเนอร์กับไมโกะ (ภาษาอังกฤษ)</Link> Garden Teahouse อยู่ห่างจากวัดเรียวอันจิ 1 นาที จึงเหมาะกับวันที่ไปวัดคินคะคุจิ ถ้าอยากเที่ยวกับไกด์ทั้งวัน <K href={kyotoDayTour}>ทัวร์เกียวโต 1 วัน</K> พาไปศาลเจ้าฟุชิมิอินาริ อาราชิยามะ และวัดคิโยมิสึ ออกเดินทางจากสถานีเกียวโต
          </p>
        </section>

        <BookingEsimCard lead="อีเมลยืนยันการจองพิธีชงชา ตรอกของนิเน็นซากะ และรถไฟไปอุจิ เตรียมอินเทอร์เน็ตมือถือไว้ก่อนเดินทาง" />

        <KlookTourPicks
          heading="พิธีชงชาเกียวโตและอุจิบน Klook"
          intro="รอบที่กิออนแบบใส่กิโมโนหรือนั่งเก้าอี้ รอบชิมชาและชงเอง Taihoan ที่อุจิ และทัวร์ 1 วันจากโอซาก้าที่มีพิธีชงชา ราคาบน Klook เปลี่ยนตามวันที่ เปิดหน้ารายการเพื่อดูราคาของวันที่คุณเลือก"
          tours={tourPicks}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/th/guides/attractions/tea-ceremony-japan", title: "พิธีชงชาญี่ปุ่น โตเกียว 2026: 10 แห่ง ราคาและเวลา" },
            { href: "/guides/attractions/japan-matcha-experiences", title: "ประสบการณ์มัทฉะในญี่ปุ่น: อุจิ เกียวโต โตเกียว (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "เช่ากิโมโนเกียวโต 2026: 8 ร้าน ราคา และสถานีเกียวโต (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/gion-night-walking-tour", title: "ทัวร์เดินกิออนยามค่ำ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kyoto-maiko-dinner", title: "ดินเนอร์กับไมโกะที่เกียวโต (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kyoto-2-day-itinerary", title: "แผนเที่ยวเกียวโต 2 วัน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kyoto-cooking-class", title: "คลาสทำอาหารเกียวโต (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>พิธีชงชาที่กิออน แล้วเที่ยวเกียวโตต่อ</h2>
            <p className={styles.ctaBannerDesc}>
              จองกิจกรรมชงชาสำหรับวันที่ต้องการก่อน แล้วค่อยจองกิโมโนหากสถานที่จัดพิธีชงชาไม่มีบริการกิโมโน
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                พิธีชงชาใส่กิโมโนที่กิออน →
              </KlookLink>
              <KlookLink href={gionKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                เช่ากิโมโนกิออน →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
