// Mirrors the English page (pages/guides/attractions/mt-fuji-day-tour-from-tokyo.tsx) as of
// 2026-12-14 (task jtk-20261214-TR01): same sections, tables, FAQ, Klook/GetYourGuide blocks in
// the same order. Tour contents and durations are the English page's (Klook listings checked
// 19 Oct 2026); no figure has been added, and no price is quoted because Klook blocks automated
// reads. Title term: ทัวร์ภูเขาไฟฟูจิ 1 วัน จากโตเกียว (ทัวร์ฟูจิ in the description).
// Place names follow the Thai kawaguchiko-day-trip-from-tokyo and hakone-free-pass pages
// (ทะเลสาบคาวากุจิโกะ, โอชิโนะฮัคไก, สถานีที่ 5 ของ Fuji Subaru Line, โอวาคุดานิ, ทะเลสาบอาชิ).
// No Klook ad id of its own: the spare list was empty on 13 Dec 2026.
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
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import {
  fujiDayTour,
  fujiHakoneDayTour,
  fujiSubaruLineHakoneBusTour,
  fujiHakoneBulletTrainTour,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { gygFujiBusTours, gygFujiFromTokyo } from "../../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import Stay22Map from "../../../../components/Stay22Map";

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/mt-fuji-day-tour-from-tokyo";
const TITLE = "ทัวร์ภูเขาไฟฟูจิ 1 วัน จากโตเกียว 2026: เลือกทัวร์ไหนดี";
const H1 = "ทัวร์ภูเขาไฟฟูจิ 1 วัน จากโตเกียว (2026): เลือกทัวร์ไหน และได้เห็นอะไรจริง";
const DESC =
  "เทียบทัวร์ฟูจิ 4 แบบจากโตเกียว: ทัวร์ฟูจิอย่างเดียวหรือฟูจิ + ฮาโกเนะ สถานีที่ 5 ของ Fuji Subaru Line ทะเลสาบคาวากุจิโกะ โอชิโนะฮัคไก ใช้เวลาสูงสุดประมาณ 11 ชม. และวิธีจองจากต่างประเทศ";
const GYG_SLUG = "th-mt-fuji-day-tour-from-tokyo";

const CHECKED = dateLabel("2026-10-19", LOCALE);

const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const tourFuji = withKlookLocale(fujiDayTour, LOCALE, {
  title: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว",
  desc: "ทัวร์รถบัสเต็มวันไปสถานีที่ 5 ของภูเขาไฟฟูจิ ทะเลสาบคาวากุจิโกะ และโอชิโนะฮัคไก กลับถึงโตเกียวในตอนเย็นวันเดียวกัน",
});
const tourFujiHakone = withKlookLocale(fujiHakoneDayTour, LOCALE, {
  title: "ทัวร์ภูเขาไฟฟูจิ + ฮาโกเนะ 1 วัน",
  desc: "เที่ยวสถานีที่ 5 ของภูเขาไฟฟูจิ พร้อมชมพื้นที่ภูเขาไฟในฮาโกเนะและทะเลสาบอาชิ เดินทางจากโตเกียวแบบไปเช้าเย็นกลับ",
});
const tourSubaruBus = withKlookLocale(fujiSubaruLineHakoneBusTour, LOCALE, {
  title: "สถานีที่ 5 ของ Fuji Subaru Line ทะเลสาบอาชิ + ฮาโกเนะ ทัวร์แบบกลุ่ม",
  desc: "ทัวร์รถบัสแบบกลุ่มจากโตเกียว ไปสถานีที่ 5 ของ Fuji Subaru Line และล่องเรือทะเลสาบอาชิในวันเดียว",
});
const tourBulletReturn = withKlookLocale(fujiHakoneBulletTrainTour, LOCALE, {
  title: "ภูเขาไฟฟูจิ + ฮาโกเนะ (เลือกขากลับด้วยชินคันเซ็นได้)",
  desc: "เส้นทางเที่ยวสถานีที่ 5 และทะเลสาบอาชิแบบเดียวกัน เลือกนั่งชินคันเซ็นแทนรถบัสตอนกลับโตเกียวได้",
});

const tourRows = [
  {
    tour: "สถานีที่ 5 ของภูเขาไฟฟูจิ ทะเลสาบคาวากุจิโกะ โอชิโนะฮัคไก + โกเท็มบะ",
    covers: "แวะสถานีที่ 5 ทะเลสาบ หมู่บ้านบ่อน้ำพุ และเอาต์เล็ต",
    length: "ทัวร์เต็มวัน กลับถึงโตเกียวในช่วงเย็น",
    url: tourFuji.url,
    best: "ผู้ที่อยากแวะชมหลายจุดที่สุดในหนึ่งวัน",
  },
  {
    tour: "ทัวร์ภูเขาไฟฟูจิ + ฮาโกเนะ 1 วัน",
    covers: "สถานีที่ 5 หุบเขาภูเขาไฟโอวาคุดานิ (นั่งกระเช้าลอยฟ้าลงมา) และล่องเรือทะเลสาบอาชิ",
    length: "หน้าทัวร์ระบุประมาณ 11 ชั่วโมง",
    best: "ผู้ที่อยากเที่ยว 2 ที่ในวันเดียว",
    url: tourFujiHakone.url,
  },
  {
    tour: "สถานีที่ 5 ของ Fuji Subaru Line ทะเลสาบอาชิ + ฮาโกเนะ ทัวร์แบบกลุ่ม",
    covers: "เส้นทางเที่ยวฟูจิและฮาโกเนะแบบเดียวกัน ในรูปแบบรถบัสแบบกลุ่ม",
    length: "เต็มวันจากโตเกียว",
    best: "ผู้ที่ต้องการเดินทางด้วยรถบัสในราคาประหยัดกว่า",
    url: tourSubaruBus.url,
  },
  {
    tour: "ภูเขาไฟฟูจิ + ฮาโกเนะ ขากลับด้วยชินคันเซ็น",
    covers: "สถานีที่ 5 โอวาคุดานิ และทะเลสาบอาชิ เลือกขากลับด้วยชินคันเซ็นได้",
    length: "เต็มวันจากโตเกียว",
    best: "ผู้ที่ต้องการให้การเดินทางขากลับใช้เวลาน้อยลงและสะดวกสบายขึ้น",
    url: tourBulletReturn.url,
  },
];

const whoFor = [
  {
    title: "เลือกทัวร์ฟูจิอย่างเดียว ถ้า…",
    desc: "คุณตั้งใจมาเที่ยวภูเขาไฟฟูจิและอยากใช้เวลาชมวิวริมทะเลสาบ สถานีที่ 5 ทะเลสาบคาวากุจิโกะ และโอชิโนะฮัคไก อยู่ใกล้กันทางด้านเหนือของภูเขา ทัวร์ที่เที่ยวเฉพาะฟูจิจึงไม่เร่งรีบ มีเวลาเดินเที่ยวชมแต่ละจุดอย่างเต็มที่ แทนที่จะใช้เวลาส่วนใหญ่ไปกับการนั่งรถบัสจากจุดหนึ่งไปอีกจุดหนึ่ง",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18l6-13 5 8 3-4 4 9z" />
        <line x1="2" y1="21" x2="22" y2="21" />
      </svg>
    ),
  },
  {
    title: "เลือกทัวร์ฟูจิ + ฮาโกเนะ ถ้า…",
    desc: "คุณมีวันว่างแค่วันเดียวแต่อยากเที่ยว 2 ที่ ทัวร์แบบรวมจะพาไปเที่ยวหุบเขาภูเขาไฟโอวาคุดานิ นั่งกระเช้าลอยฟ้า และล่องเรือในทะเลสาบอาชิเพิ่มเติม ทัวร์ในตารางระบุไว้ประมาณ 11 ชั่วโมง แม้จะใช้เวลานาน แต่ก็ได้เที่ยวอย่างเต็มที่",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 17s2-3 5-3 4 3 7 3 4-3 4-3" />
        <path d="M5 12l4-7 4 6 2-2 4 5z" />
      </svg>
    ),
  },
  {
    title: "เที่ยวเองแทนการซื้อทัวร์ ถ้า…",
    desc: "คุณอยากเที่ยวตามแผนของตัวเองและไม่มีปัญหากับการต่อรถไฟและรถบัส โดยเฉพาะฮาโกเนะที่ใช้ Hakone Freepass ใบเดียวเที่ยวได้ตลอดเส้นทางแบบวงรอบ ส่วนสถานีที่ 5 ของภูเขาไฟฟูจิ ถ้าไม่ไปกับทัวร์หรือเช่ารถ จะไปได้ยากกว่า",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "ตัดสินใจว่าจะไปฟูจิอย่างเดียว หรือฟูจิกับฮาโกเนะ",
    desc: "นี่คือเรื่องหลักที่ต้องเลือก และเป็นตัวกำหนดว่าวันนั้นจะยาวแค่ไหน ทัวร์ที่เที่ยวเฉพาะฟูจิจะใช้เวลาทั้งหมดเที่ยวบริเวณด้านเหนือของภูเขา ส่วนทัวร์แบบรวมจะแบ่งเวลาส่วนหนึ่งไปเที่ยวหุบเขาภูเขาไฟและล่องเรือในทะเลสาบที่ฮาโกเนะ แลกกับการนั่งรถบัสนานขึ้น",
  },
  {
    title: "ตรวจสอบสภาพบริเวณสถานีที่ 5 ในวันที่จะเดินทาง",
    desc: `สถานีที่ 5 ของ Fuji Subaru Line เป็นจุดสูงสุดบนภูเขาไฟฟูจิที่ไปถึงได้ทางถนน หน้าทัวร์ในตารางระบุว่าสูง 2,300 เมตรจากระดับน้ำทะเล ที่นี่เป็นจุดชมวิวที่มีร้านค้าหลายแห่ง ไม่ใช่ยอดเขา ฤดูกาลปีนภูเขาไฟฟูจิอย่างเป็นทางการสิ้นสุดวันที่ 10 กันยายน และเส้นทางเดินขึ้นเขาด้านบนปิดในฤดูหนาว ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ทำความเข้าใจว่าการมองเห็นภูเขาไฟฟูจิขึ้นอยู่กับสภาพอากาศ",
    desc: "ไม่มีทัวร์ไหนรับประกันได้ว่าคุณจะได้เห็นภูเขาไฟฟูจิ ภูเขาไฟฟูจิมักมีเมฆบดบัง และมักมองเห็นได้ชัดกว่าในช่วงเดือนที่อากาศเย็นและแห้ง รวมถึงช่วงเช้า ผู้ให้บริการจัดทัวร์ไม่ว่าสภาพอากาศจะเป็นอย่างไร จึงควรเลือกวันเดินทางโดยพิจารณาจุดแวะอื่น ๆ ด้วย ไม่ใช่ดูแค่วิวยอดเขา",
  },
  {
    title: "จองวันเดินทางผ่านหน้าจองที่ใช้งานง่ายและรองรับบัตรของคุณ",
    desc: "ทัวร์เหล่านี้เดินทางด้วยรถบัสตามวันที่กำหนดและมีที่นั่งจำกัด วันที่ได้รับความนิยมจะเต็มก่อน Klook จองได้ง่ายและรับบัตรที่ออกในต่างประเทศ ซึ่งสำคัญ เพราะระบบจองของผู้ให้บริการในญี่ปุ่นหลายรายยังมีข้อจำกัดด้านภาษาและการชำระเงินด้วยบัตรที่ออกในต่างประเทศ",
  },
  {
    title: "วางแผนการเดินทางไปจุดนัดพบ",
    desc: "ทัวร์จากโตเกียวส่วนใหญ่ออกเดินทางตอนเช้าตรู่จากชินจูกุหรือใกล้สถานีโตเกียว ตรวจสอบตำแหน่งจุดนัดพบให้ชัดเจน แล้ววางแผนการเดินทางด้วยรถไฟใต้ดินหรือรถไฟ JR เที่ยวแรกของวันเพื่อให้ถึงจุดนัดพบทันเวลา หากไปไม่ทันเวลาออกเดินทางของรถบัส คุณจะร่วมทัวร์ไม่ได้",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียวคุ้มไหม?",
    a: "คุ้มสำหรับนักท่องเที่ยวส่วนใหญ่ที่มีเวลาเที่ยวเพียงหนึ่งวัน เหตุผลหลักคือการไปเองยากกว่าที่คิด สถานีที่ 5 ของ Fuji Subaru Line ไปด้วยรถไฟไม่ได้ การไปเองจึงต้องต่อรถบัสหรือเช่ารถ และจุดเที่ยวรอบภูเขาก็อยู่ห่างกัน ทัวร์รถบัสรวมการเดินทางไปยังจุดเที่ยวต่าง ๆ ไว้ในการจองครั้งเดียว สิ่งที่ต้องคำนึงถึงคือสภาพอากาศ ภูเขาไฟฟูจิมักถูกเมฆบัง และไม่มีทัวร์ไหนรับประกันได้ว่าคุณจะได้เห็น",
  },
  {
    q: "สถานีที่ 5 ของ Fuji Subaru Line คืออะไร?",
    a: `เป็นจุดสูงสุดบนภูเขาไฟฟูจิที่ไปถึงได้ทางถนน และเป็นจุดที่ทัวร์ 1 วันจากโตเกียวเกือบทุกทัวร์แวะ หน้าทัวร์ของ Klook ในตารางระบุว่าสูง 2,300 เมตรจากระดับน้ำทะเล ที่นี่เป็นจุดชมวิวที่มีร้านค้าและร้านอาหาร ไม่ใช่ยอดเขา ฤดูกาลปีนภูเขาไฟฟูจิอย่างเป็นทางการสิ้นสุดวันที่ 10 กันยายน และเส้นทางเดินขึ้นเขาจากสถานีที่ 5 ปิดในฤดูหนาว ทัวร์ 1 วันจึงเป็นการไปเที่ยวไหล่เขา ไม่ใช่การปีนเขา ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียวใช้เวลากี่ชั่วโมง?",
    a: `ควรเผื่อเวลาไว้ทั้งวัน ทัวร์ภูเขาไฟฟูจิ + ฮาโกเนะในหน้านี้ระบุประมาณ 11 ชั่วโมง และทัวร์ฟูจิอย่างเดียวก็กลับถึงโตเกียวตอนเย็นวันเดียวกัน ออกเดินทางตอนเช้าตรู่จากใจกลางโตเกียว หากแผนเที่ยวของคุณแน่น ควรเผื่อเวลาให้ทัวร์นี้ทั้งวัน ไม่ใช่ทริปครึ่งวัน ระยะเวลาอ้างอิงจากข้อมูลบนหน้าทัวร์ ณ วันที่ ${CHECKED}`,
  },
  {
    q: "ควรเลือกทัวร์ฟูจิอย่างเดียว หรือทัวร์ฟูจิ + ฮาโกเนะ?",
    a: "ทัวร์ฟูจิอย่างเดียวอยู่ทางด้านเหนือของภูเขา และมักแวะทะเลสาบคาวากุจิโกะกับหมู่บ้านบ่อน้ำพุโอชิโนะฮัคไก จึงเที่ยวได้โดยไม่ต้องเร่งรีบและมีเวลาชมแต่ละจุดอย่างเต็มที่ ทัวร์ฟูจิ + ฮาโกเนะเพิ่มหุบเขาภูเขาไฟโอวาคุดานิ กระเช้าลอยฟ้า และล่องเรือทะเลสาบอาชิ แต่ทริปจะใช้เวลานานกว่าและต้องใช้เวลาเดินทางมากกว่า หากคุณมีเวลาเที่ยวเพียงวันเดียว ให้เลือกทัวร์แบบรวม หากอยากเที่ยวให้น้อยจุดลงแต่มีเวลาชมแต่ละจุดอย่างเต็มที่ ให้เลือกทัวร์ฟูจิอย่างเดียว",
  },
  {
    q: "ถ้าฟ้าครึ้ม จะเห็นภูเขาไฟฟูจิจากทัวร์ไหม?",
    a: "ไม่สามารถรับประกันได้ว่าจะมองเห็น อากาศรอบภูเขาไฟฟูจิเปลี่ยนแปลงง่าย และมักมีเมฆบดบังภูเขาเป็นเวลานาน โดยเฉพาะในเดือนที่อากาศอุ่นและชื้น โดยทั่วไปจะมองเห็นชัดกว่าในช่วงที่อากาศเย็นและแห้งของปี และในช่วงเช้า ทัวร์ออกเดินทางทุกสภาพอากาศ จึงควรเลือกทัวร์ที่มีสถานที่และกิจกรรมอื่น ๆ ที่คุณสนใจอยู่แล้ว เช่น ทะเลสาบ หุบเขาภูเขาไฟ หรือการล่องเรือ",
  },
  {
    q: "เที่ยวภูเขาไฟฟูจิด้วยตัวเองแบบไปเช้าเย็นกลับโดยไม่ซื้อทัวร์ได้ไหม?",
    a: "คุณไปถึงย่านทะเลสาบคาวากุจิโกะเองได้ด้วยรถบัสทางด่วนหรือรถไฟ และจากที่นั่นมีรถบัสขึ้น Subaru Line ในช่วงที่เปิดให้บริการ แต่ต้องวางแผนการเดินทางให้ดี เพราะรถบัสมีรอบให้บริการไม่บ่อย และหากวางแผนเวลาขากลับผิดพลาด อาจกลับโตเกียวไม่ได้ เมื่อเทียบกันแล้ว ฮาโกเนะเดินทางไปเที่ยวด้วยตัวเองได้ง่ายกว่า เพราะ Hakone Freepass ใบเดียวใช้กับรถไฟ เคเบิลคาร์ กระเช้าลอยฟ้า รถบัส และเรือ ได้ทั้งเส้นทางวงรอบ",
  },
  {
    q: "ต้องใช้ JR Pass สำหรับทัวร์ภูเขาไฟฟูจิ 1 วันไหม?",
    a: "ไม่ต้อง ทัวร์ 1 วันจากโตเกียวเดินทางด้วยรถบัส และค่าเดินทางรวมอยู่ในราคาทัวร์แล้ว จึงไม่จำเป็นต้องใช้พาสรถไฟสำหรับทัวร์นี้ ข้อยกเว้นคือทัวร์ที่ให้เลือกขากลับโตเกียวด้วยชินคันเซ็น ซึ่งอาจใช้พาสสำหรับการเดินทางช่วงขากลับได้ ถ้าคุณกำลังพิจารณาพาสรถไฟสำหรับทั้งทริป คู่มือ JR Pass ของเรา (ภาษาอังกฤษ) คำนวณไว้ว่าต้องเดินทางมากน้อยเพียงใดจึงจะคุ้มกับราคาพาส",
  },
  {
    q: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียวออกเดินทางจากที่ไหน?",
    a: "ส่วนใหญ่ออกเดินทางตอนเช้าตรู่จากชินจูกุหรือย่านสถานีโตเกียว จุดนัดพบที่แน่นอนอยู่ในหน้าทัวร์ที่คุณจอง ตรวจสอบตอนจองและวางแผนเดินทางไปยังจุดนัดพบแต่เช้าให้ทันเวลาที่กำหนด เพราะรถบัสไม่รอ หากเดินทางไปยังจุดนัดพบด้วยรถไฟใต้ดิน Tokyo Metro หรือ Toei ใช้ Tokyo Subway Ticket ได้ แต่ใช้กับ JR ไม่ได้",
  },
];

const trail: Crumb[] = [
  { href: "/th/guides/attractions", label: "ตั๋วสถานที่ท่องเที่ยวญี่ปุ่น" },
  { label: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThMtFujiDayTourPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG[LOCALE],
            }),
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
            ทุกทัวร์แวะสถานีที่ 5 ของ Fuji Subaru Line สิ่งที่ต่างกันคือทัวร์จะใช้เวลาที่เหลือเที่ยวรอบภูเขาไฟฟูจิหรือไปเที่ยวฮาโกเนะ และคุณสะดวกนั่งรถบัสนานแค่ไหน
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ฟูจิอย่างเดียว vs ฟูจิ + ฮาโกเนะ", "สถานีที่ 5 คืออะไร"].map((t) => (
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
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ระยะเวลา</p>
                <p className={styles.verdictStatValue}>สูงสุดประมาณ 11 ชม.</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>จุดแวะหลัก</p>
                <p className={styles.verdictStatValue}>สถานีที่ 5 ของ Fuji Subaru Line</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ออกเดินทาง</p>
                <p className={styles.verdictStatValue}>ออกเดินทางจากใจกลางโตเกียวแต่เช้าตรู่</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>วิวภูเขาไฟฟูจิ</p>
                <p className={styles.verdictStatValue}>ไม่รับประกันว่าจะมองเห็น</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> หากคุณมีเวลาเที่ยวเพียงวันเดียว ให้เลือกทัวร์ฟูจิ + ฮาโกเนะเพื่อเที่ยวทั้ง 2 พื้นที่ภายในวันเดียว หากอยากเที่ยวให้น้อยจุดลงแต่มีเวลาชมแต่ละจุดอย่างเต็มที่ ให้เลือกทัวร์ฟูจิอย่างเดียวที่แวะทะเลสาบคาวากุจิโกะและโอชิโนะฮัคไก ไม่ว่าแบบไหนก็ใช้เวลาประมาณ 11 ชั่วโมง และภูเขาอาจถูกเมฆบัง จึงควรเลือกทัวร์ที่มีสถานที่อื่น ๆ ที่คุณอยากเที่ยวด้วย
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={tourFujiHakone.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดูทัวร์ภูเขาไฟฟูจิ 1 วันบน Klook →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygFujiFromTokyo} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>ทำไมคนส่วนใหญ่จึงไปกับทัวร์</h2>
          <p className={styles.bodyText}>
            การเดินทางจากโตเกียวไปภูเขาไฟฟูจิโดยรถยนต์ใช้เวลาประมาณ 2 ชั่วโมง แต่จุดที่นักท่องเที่ยวนิยมไปชมวิวแทบจะไม่สามารถเดินทางไปถึงด้วยรถไฟได้ สถานีที่ 5 ไม่มีสถานีรถไฟ Fuji Subaru Line เป็นถนนเก็บค่าผ่านทาง หากเดินทางเอง ต้องต่อรถบัสจากบริเวณคาวากุจิโกะ โดยรถจะออกตามรอบที่กำหนด หากออกเดินทางสายก็จะไม่ทันรถบัส ถ้าต้องการไปแค่ทะเลสาบ ดูการเปรียบเทียบรถบัสทางด่วน รถไฟด่วนพิเศษ Fuji Excursion และทัวร์ได้ใน
            <Link href="/th/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={textLink}>คู่มือเที่ยวคาวากุจิโกะเช้าเย็นกลับจากโตเกียว</Link> หากตั้งใจไปเล่นรถไฟเหาะที่สวนสนุกเชิงเขามากกว่าไปเที่ยวสถานีที่ 5 ก็ไม่ต้องซื้อทัวร์ เข้าสวนสนุกได้ฟรี ดูว่าการซื้อบัตรแบบเหมารวมหรือจ่ายแยกตามเครื่องเล่นแบบไหนคุ้มกว่ากันได้ใน
            <Link href="/th/guides/attractions/fuji-q-highland-tickets" style={textLink}>คู่มือตั๋วฟูจิคิว ไฮแลนด์</Link>
          </p>
          <p className={styles.bodyText}>
            นี่คือเหตุผลที่มีทัวร์ภูเขาไฟฟูจิแบบ 1 วันให้เลือกมากมาย และแต่ละทัวร์ก็ดูคล้ายกันในตอนแรก ทุกทัวร์แวะสถานีที่ 5 ความแตกต่างอยู่ที่ทัวร์จะพาไปเที่ยวที่ไหนในอีก 6 ชั่วโมงที่เหลือ ซึ่งควรใช้เป็นเกณฑ์ในการเลือกทัวร์
          </p>
          <p className={styles.bodyText}>
            ส่วนการเดินทางไปเที่ยวบริเวณทะเลสาบคาวากุจิโกะนั้นแตกต่างออกไป สามารถนั่งรถไฟสายตรงจากชินจูกุไปเที่ยวบริเวณคาวากุจิโกะ ทั้งเจดีย์ จุดชมวิวริมทะเลสาบ และโอชิโนะฮัคไกได้{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={textLink}>คู่มือเที่ยวภูเขาไฟฟูจิ 1 วันด้วยตัวเอง (ภาษาอังกฤษ)</Link> อธิบายเส้นทางนี้ ราคา Mt. Fuji Pass และวิธีวางแผนเที่ยวแบบไปเช้าเย็นกลับโดยไม่ต้องนั่งรถบัสทัวร์
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว 4 แบบ</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ทัวร์", "สิ่งที่รวมอยู่", "ระยะเวลา", "เหมาะกับ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider}>
                        <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.tdLink}>
                          {row.tour}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.length}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            รายการที่รวมในทัวร์และระยะเวลาอ้างอิงจากข้อมูลบน Klook ณ วันที่ {CHECKED} ไม่ได้ระบุราคาไว้ในตารางนี้ เพราะราคาทัวร์บน Klook แตกต่างกันตามวันเดินทาง ให้เปิดหน้าทัวร์เพื่อดูราคาปัจจุบันของวันที่คุณจะไป
          </p>
          <Stay22Map place="shinjuku" />
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เลือกแบบไหน</span>
          <h2 className={styles.sectionTitle}>ทัวร์แบบไหนเหมาะกับคุณ?</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            หากคุณสนใจเที่ยวฮาโกเนะมากที่สุด ฮาโกเนะก็เป็นพื้นที่ที่เหมาะกับการเที่ยวด้วยตัวเองที่สุดเช่นกัน ดูวิธีเดินทางและต่อรถตลอดเส้นทางแบบวงรอบใน
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en" style={textLink}>คู่มือเที่ยวฮาโกเนะ 1 วัน (ภาษาอังกฤษ)</Link> และดูราคาพาสที่ใช้กับเส้นทางนี้จากชินจูกุ รวมถึงว่าใช้วันเดียวคุ้มหรือไม่ ใน
            <Link href="/th/guides/attractions/hakone-free-pass" style={textLink}>คู่มือ Hakone Free Pass</Link>
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>วิธีจองทัวร์ภูเขาไฟฟูจิ 1 วัน</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            เรื่องรถไฟ ทั้งว่าควรซื้อพาสหรือไม่ และตัวเลือกขากลับด้วยชินคันเซ็นของบางทัวร์ใช้ร่วมกันอย่างไร ดูได้ใน
            <Link href="/th/guides/transport/jr-pass-guide" style={textLink}>คู่มือ JR Pass</Link> และ
            <Link href="/th/guides/transport/tokyo-transportation" style={textLink}>คู่มือการเดินทางในโตเกียว</Link>
          </p>
        </section>

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="ทัวร์ที่เปรียบเทียบข้างต้น"
          intro="ทั้ง 4 ทัวร์ออกจากโตเกียวและแวะสถานีที่ 5 ของ Fuji Subaru Line เปิดหน้าทัวร์เพื่อดูราคาและจุดออกเดินทางของวันที่คุณจะไป"
          tours={[tourFujiHakone, tourFuji, tourSubaruBus, tourBulletReturn]}
        />

        <GygCompare
          slug={GYG_SLUG}
          heading="ทัวร์ภูเขาไฟฟูจิ 1 วันบน GetYourGuide"
          intro="ทัวร์รถบัสแบบกลุ่มมีที่นั่งจำนวนจำกัดในวันที่กำหนด ดังนั้น สิ่งที่ควรดูจึงไม่ใช่ว่าทัวร์ฟูจิทัวร์ไหนดีที่สุด แต่เป็นทัวร์ไหนยังมีที่นั่งว่างในวันที่คุณจะเดินทาง GetYourGuide มีทัวร์จากผู้ให้บริการรายอื่น ๆ ให้เลือก ถ้า 4 ทัวร์ข้างต้นเต็มแล้ว ให้ดูที่นี่ก่อนยกเลิกแผนไปภูเขาไฟฟูจิ"
          listings={[gygFujiFromTokyo, gygFujiBusTours]}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            หากเที่ยวบริเวณทะเลสาบด้วยตัวเอง{" "}
            <Link href="/guides/attractions/kawaguchiko-music-forest-museum-tickets" hrefLang="en" style={linkStyle}>พิพิธภัณฑ์ Kawaguchiko Music Forest (ภาษาอังกฤษ)</Link> มีค่าเข้าชม ¥1,800 ในวันธรรมดา ใช้เวลา 26 นาทีด้วยรถบัสสายวนรอบจากสถานีคาวากุจิโกะ
          </p>
        </section>

        <EsimCtaBottom />

        <Related
          items={[
            { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "เรียวกังคาวากุจิโกะวิวภูเขาไฟฟูจิ (2026): 6 แห่ง (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "เที่ยวคาวากุจิโกะแบบไปเช้าเย็นกลับ 2026: รถบัสและรถไฟ" },
            { href: "/th/guides/attractions/tokyo-snow-day-trip", title: "ทัวร์เล่นหิมะ 1 วันจากโตเกียว 2026-27" },
            { href: "/th/guides/attractions/fuji-q-highland-tickets", title: "ตั๋วฟูจิคิว ไฮแลนด์ 2026: ราคา" },
            { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "เที่ยวฮาโกเนะ 1 วันจากโตเกียว (2026): ตารางเที่ยว ค่าใช้จ่าย และทัวร์ (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-skytree-tickets", title: "ตั๋ว Tokyo Skytree (2026): ราคา และเลือกชั้น 350 หรือ 450" },
            { href: "/guides/attractions/mt-fuji-day-trip-tokyo", title: "เที่ยวภูเขาไฟฟูจิ 1 วันจากโตเกียวด้วยตัวเอง (2026) (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ราคา 24/48/72 ชม. ¥1,000–¥2,000" },
            { href: "/th/guides/transport/jr-pass-guide", title: "คู่มือ JR Pass 2026: ราคา คุ้มไหม และวิธีซื้อ" },
            { href: "/th/guides/attractions/shibuya-sky-tickets", title: "ตั๋ว Shibuya Sky (2026): ราคา ช่วงเวลาแนะนำ และวิธีจอง" },
            { href: "/th/guides/attractions/hakone-free-pass", title: "Hakone Free Pass ราคา 2026: คุ้มไหม" },
            { href: "/th/guides/transport/tokyo-transportation", title: "การเดินทางในโตเกียว 2026: รถไฟใต้ดิน JR บัตร Suica หรือพาส ค่าใช้จ่ายต่อวัน" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>มีเวลาเพียงวันเดียว ก็เที่ยวได้ 2 พื้นที่</h2>
            <p className={styles.ctaBannerDesc}>
              ทัวร์ฟูจิ + ฮาโกเนะ พาเที่ยวสถานีที่ 5 ของ Fuji Subaru Line ชมหุบเขาโอวาคุดานิ และล่องเรือในทะเลสาบอาชิได้ภายในวันเดียว Klook จองได้ง่ายและรับบัตรที่ออกในต่างประเทศ
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={tourFujiHakone.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดูทัวร์ภูเขาไฟฟูจิ 1 วันบน Klook →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygFujiFromTokyo} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
