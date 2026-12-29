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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import Stay22Map from "../../../../components/Stay22Map";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  hakoneAshinokoHanaori,
  hakoneChisujiListing,
  hakoneFreepass,
  hakoneGinyu,
  hakoneGoraKadan,
  hakoneGoraKaraku,
  hakoneHotelIndigoGora,
  hakoneHotels,
  hakoneKaiSengokuhara,
  hakoneKowakienMikawaya,
  hakoneKowakienTenyu,
  hakoneRyokanKyuan,
  hakoneRyokanSameDayCards,
  hakoneRyokanTripPrep,
  hakoneSetsugetsukaSuiun,
  hakoneSusukinoharaIchinoyu,
  hakoneTensuiSaryo,
  hakoneTokinoyuSetsugetsuka,
  hakoneYoshiikeRyokan,
  hakoneYuyuListing,
  type KlookSameDayCard,
  type KlookTour,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../../lib/agoda-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Thai edition of /guides/attractions/hakone-ryokan-private-onsen, as of 2026-12-20 (task
// jtk-20261220-TR01). Same sections, tables, FAQ (5) and CTAs as the English page (last reworked
// 19 Dec 2026, R03), in the same order. Every price, room count, time and date is the English
// page's; nothing added and no first-hand claims.
// Title term: เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว (Thailand); ออนเซ็นในห้องพัก in the body; แนะนำ, not รีวิว.
// Klook ad id: the spare list in data/klook-adids.json was empty on 20 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// 29 Dec 2026 (task jtk-20261229-R01): same additions as the English page — answer-first lead, the
// walk-from-station table with age rules, three stays under ¥50,000 (3 Feb 2027) and the Odakyu
// Romancecar + Freepass table. Title, description and H1 unchanged.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/hakone-ryokan-private-onsen";
const SLUG = "th-hakone-ryokan-private-onsen";
const TITLE = "เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว 2026: แนะนำ 15 แห่ง";
const H1 = "เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว 2026: แนะนำ 15 แห่งที่มีออนเซ็นในห้องพักหรือบ่อส่วนตัว ตามย่านและราคา";
const DESC =
  "เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว 15 แห่ง ออนเซ็นในห้องพักหรือบ่อส่วนตัว 2 คนพร้อมอาหาร ¥45,780–¥137,500";

const CHECKED = "2026-11-23";
const NEW_CHECKED = "2026-12-11";
const PRICE_CHECKED = "2026-12-01";
const R03_CHECKED = "2026-12-19";
const OWN = dateLabel(CHECKED, LOCALE);
const NEW_OWN = dateLabel(NEW_CHECKED, LOCALE);
const PRICE_OWN = dateLabel(PRICE_CHECKED, LOCALE);
const R03 = dateLabel(R03_CHECKED, LOCALE);
const FIRST_READ = dateLabel("2026-11-07", LOCALE);
const PASS_DATE = dateLabel("2026-10-25", LOCALE);
// Walking table, under-¥50,000 picks and Odakyu fares, as the English page (task jtk-20261229-R01).
const R01_CHECKED = "2026-12-29";
const R01 = dateLabel(R01_CHECKED, LOCALE);
const ODAKYU_ROMANCECAR_URL = "https://odakyu-global.com/passes/romancecar/";
const ODAKYU_FREEPASS_URL = "https://odakyu-global.com/passes/hakone-freepass/";

const TRIPCOM = tripcomHotelListUrl("hakone", SLUG);
const AGODA = agodaCityUrl("hakone", LOCALE, SLUG);
const YURYO_PRICE_URL = "https://www.hakoneyuryo.jp/price/";
const YURYO_PRIVATE_URL = "https://www.hakoneyuryo.jp/spa/private/";
const HK_HOLIDAYS_URL = "https://www.gov.hk/en/about/abouthk/holiday/2027.htm";
const HANAORI_ACCESS_URL = "https://ashinoko-hanaori.orixhotelsandresorts.com/access/";

const HOTELS_URL = klookFor(hakoneHotels.url, LOCALE);
const FREEPASS_URL = klookFor(hakoneFreepass.url, LOCALE);
const k = (tour: KlookTour) => klookFor(tour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cellStyle = { fontSize: "0.86rem" } as const;
const pRel = "sponsored nofollow noopener";

/** Not on Klook: the row links the inn's own site, and its button goes to Klook's Hakone hotels. */
const saraOfficial: KlookTour = {
  title: "Tsuki no Yado Sara",
  desc: "เดิน 10 นาทีจากสถานีฮาโกเน่ยูโมโตะ ห้องพักทั้ง 56 ห้องมีบ่อแช่กลางแจ้ง",
  url: "https://dormy-hotels.com/resort/hotels/sara/",
};

type Inn = {
  hotel: KlookTour;
  ja: string;
  official?: boolean;
  area: string;
  type: string;
  roomBath: string;
  reservedBath: string;
  meals: string;
  access: string;
  station: string;
  price: string | null;
  priceNote: string;
};

const CALENDAR_ONLY = "แสดงเฉพาะในปฏิทินการจอง";

const inns: Inn[] = [
  {
    hotel: hakoneYoshiikeRyokan,
    ja: "吉池旅館",
    area: "ฮาโกเน่ยูโมโตะ",
    type: "บางห้อง + บ่อส่วนตัวแบบจองเวลา",
    roomBath: "กลางแจ้ง: Shiki no Ma (4 ห้อง) และ Hollywood Twin กึ่งกลางแจ้ง: Family Suite",
    reservedBath: "บ่อในร่ม 2 บ่อ มีค่าใช้จ่าย ต้องจองล่วงหน้า",
    meals: "มีแพ็กเกจทั้งแบบรวมอาหารและไม่รวมอาหาร รับประทานที่ห้องอาหาร",
    access: "เดิน 7 นาทีจากสถานีฮาโกเน่ยูโมโตะ",
    station: "ฮาโกเน่ยูโมโตะ เดิน 7 นาที",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: saraOfficial,
    ja: "月の宿 紗ら",
    official: true,
    area: "ฮาโกเน่ยูโมโตะ",
    type: "ทุกห้อง + บ่อส่วนตัว 2 บ่อ",
    roomBath: "ทั้ง 56 ห้อง: บ่อแช่กลางแจ้งริมแม่น้ำสุคุโมะ (ไม่ใช่น้ำออนเซ็น ยกเว้นห้อง 58 ตร.ม. ที่เป็นบ่อออนเซ็น)",
    reservedBath: "บ่อส่วนตัว 2 บ่อ",
    meals: "แพ็กเกจรวมอาหารเย็นและอาหารเช้า หรือห้องพักอย่างเดียว",
    access: "เดิน 10 นาทีจากสถานีฮาโกเน่ยูโมโตะ หรือรถรับส่ง ¥200",
    station: "ฮาโกเน่ยูโมโตะ เดิน 10 นาที",
    price: "¥50,200 พร้อมอาหารเช้า",
    priceNote: "16 ธ.ค. คืนนั้นไม่มีแพ็กเกจรวมอาหารเย็นเปิดให้จอง ห้องพักอย่างเดียว ¥45,200",
  },
  {
    hotel: hakoneGinyu,
    ja: "箱根吟遊",
    area: "มิยาโนชิตะ",
    type: "ทุกห้อง",
    roomBath: "ทุกห้อง: บ่อแช่กลางแจ้งบนระเบียงที่มองเห็นหุบเขาฮายาคาวะ",
    reservedBath: "จองใช้ Ginyu Spa ทั้งอาคารได้ช่วง 21:00–23:00",
    meals: "อาหารเย็นไคเซกิและอาหารเช้า เสิร์ฟในห้องพัก",
    access: "เดิน 3 นาทีจากสถานีมิยาโนชิตะ (รถไฟฮาโกเน่โทซัน)",
    station: "มิยาโนชิตะ เดิน 3 นาที",
    price: "¥85,000–¥133,400",
    priceNote: "ตารางราคาตามฤดูกาล พร้อมอาหารเย็นและอาหารเช้า",
  },
  {
    hotel: hakoneKowakienMikawaya,
    ja: "箱根小涌園 三河屋旅館",
    area: "โควาคุดานิ",
    type: "บางห้อง + บ่อสำหรับครอบครัวที่ผู้เข้าพักใช้ได้ฟรี",
    roomBath: "กลางแจ้ง: 10 จาก 25 ห้อง",
    reservedBath: "บ่อครอบครัวกึ่งกลางแจ้ง 1 บ่อ ฟรี ไม่ต้องจอง ประมาณ 60 นาที",
    meals: "อาหารเย็นที่ห้องอาหารในอาคารหลัก ไม่มีบริการอาหารในห้องพัก",
    access: "ป้ายรถบัสโฮไรเอ็ง หรือรถรับส่งจากสถานีโกระประมาณ 10 นาที",
    station: "โกระ ต่อรถรับส่งประมาณ 10 นาที",
    price: "เริ่มต้น ¥73,920",
    priceNote: "ห้องที่มีบ่อแช่กลางแจ้ง พร้อมอาหารเย็นและอาหารเช้า 16 ธ.ค.",
  },
  {
    hotel: hakoneRyokanKyuan,
    ja: "弓庵",
    area: "นิโนะไทระ (โควาคุดานิ)",
    type: "ทุกห้อง",
    roomBath: "ทั้ง 10 ห้อง: กลางแจ้ง 2 ห้อง กึ่งกลางแจ้ง 8 ห้อง ไม่มีบ่อรวม",
    reservedBath: "Ryujin 40 นาที มีค่าใช้จ่าย ต้องจองล่วงหน้า",
    meals: "อาหารเย็นไคเซกิและอาหารเช้า บางห้องรับประทานในห้องพักได้",
    access: "มีรถรับส่งจากสถานีโชโคคุโนะโมริและจุดอื่น ๆ ช่วง 14:30–17:30 โดยต้องแจ้งล่วงหน้า",
    station: "โชโคคุโนะโมริ มีรถรับส่งเมื่อแจ้ง",
    price: "¥90,000–¥106,000",
    priceNote: "ราคามาตรฐานวันธรรมดา อาคารหลัก",
  },
  {
    hotel: hakoneKowakienTenyu,
    ja: "箱根小涌園 天悠",
    area: "นิโนะไทระ (โควาคุดานิ)",
    type: "ทุกห้อง",
    roomBath: "ทั้ง 150 ห้อง: บ่อออนเซ็นกลางแจ้งในอ่างเซรามิกชิการากิ",
    reservedBath: "ไม่ได้ระบุ: บ่อในห้องพักคือออนเซ็นส่วนตัว",
    meals: "บุฟเฟต์ญี่ปุ่น-ตะวันตกที่ Dining Hakone หรือคอร์ส ห้องพิเศษ 6 ห้องรับประทานอาหารเย็นในห้องพัก",
    access: "รถบัสจากฮาโกเน่ยูโมโตะประมาณ 20 นาทีถึงป้ายเท็นยู หรือรถรับส่งฟรีจากโกระประมาณ 10 นาที",
    station: "โกระ รถรับส่งฟรีประมาณ 10 นาที",
    price: "เริ่มต้น ¥92,400",
    priceNote: "บุฟเฟต์อาหารเย็นและอาหารเช้า 16 ธ.ค. พร้อมอาหารเช้าอย่างเดียว ¥77,000",
  },
  {
    hotel: hakoneGoraKadan,
    ja: "強羅花壇",
    area: "โกระ",
    type: "บางห้อง + บ่อส่วนตัว",
    roomBath: "กลางแจ้ง: สวีท Aoi, Fuji และ Ume ห้อง Matsu, Tsubaki, Suzukake และห้องอ่างหินใหญ่",
    reservedBath: "ระบุว่ามีบ่อส่วนตัว สอบถามวิธีจองกับเรียวกัง",
    meals: "อาหารเย็นและอาหารเช้า โดยปกติเสิร์ฟในห้องพัก",
    access: "เดิน 5 นาทีจากสถานีโกระ หรือโทรเรียกรถรับส่งฟรี",
    station: "โกระ เดิน 5 นาที",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneGoraKaraku,
    ja: "箱根強羅 佳ら久",
    area: "โกระ",
    type: "ทุกห้อง + บ่อส่วนตัว 3 บ่อ",
    roomBath: "ทุกห้อง: บ่อออนเซ็นกลางแจ้งบนระเบียง",
    reservedBath: "บ่อส่วนตัว 3 บ่อ",
    meals: "อาหารเย็นคอร์สญี่ปุ่นที่ Mutsuki 17:00–21:30 หรือห้องอาหารกริลล์",
    access: "รถรับส่งฟรีจากสถานี JR โอดาวาระ วันละ 2 เที่ยว จองออนไลน์ 45–50 นาที",
    station: "รถรับส่งฟรีจากสถานี JR โอดาวาระ ประมาณ 45–50 นาที",
    price: "เริ่มต้น ¥137,500",
    priceNote: "ห้องดีลักซ์ อาหารเย็นญี่ปุ่นและอาหารเช้า 16 ธ.ค.",
  },
  {
    hotel: hakoneTokinoyuSetsugetsuka,
    ja: "季の湯 雪月花",
    area: "โกระ",
    type: "ทุกห้อง + บ่อส่วนตัว 3 บ่อ",
    roomBath: "ทั้ง 158 ห้อง: บ่อแช่กลางแจ้งไม้สนฮิโนกิ เรียวกังแจ้งว่าบ่อในห้องพักไม่ใช่น้ำออนเซ็น",
    reservedBath: "บ่อส่วนตัวกลางแจ้ง 3 บ่อ (Hanagasumi, Kangetsu, Manten)",
    meals: "มีห้องอาหาร 2 แห่ง ให้เลือกหม้อไฟตามฤดูกาลและอาหารญี่ปุ่นแบบคอร์ส หรือชาบูชาบูวากิวและซูชิ",
    access: "เดิน 1 นาทีจากสถานีโกระ",
    station: "โกระ เดิน 1 นาที",
    price: "เริ่มต้น ¥66,200",
    priceNote: "แพ็กเกจรวมอาหารเย็นเมนูปลาไหลและวากิว พร้อมอาหารเช้า 16 ธ.ค. พร้อมอาหารเช้าอย่างเดียว ¥50,600",
  },
  {
    hotel: hakoneSetsugetsukaSuiun,
    ja: "雪月花別邸 翠雲",
    area: "โกระ",
    type: "ทุกห้อง",
    roomBath: "ทุกห้อง: บ่อแช่กลางแจ้งไม้สนฮิโนกิ ใช้น้ำออนเซ็นธรรมชาติ",
    reservedBath: "ไม่ได้ระบุ",
    meals: "อาหารเย็นคอร์สญี่ปุ่นและอาหารเช้า รับเฉพาะผู้เข้าพักตั้งแต่ระดับมัธยมต้นขึ้นไป",
    access: "เดิน 5 นาทีจากสถานีโกระ 1 นาทีจากสถานีโคเอ็นชิตะของรถรางไต่เขา",
    station: "โกระ เดิน 5 นาที",
    price: "เริ่มต้น ¥87,000",
    priceNote: "แผนมาตรฐาน พร้อมอาหารเย็นและอาหารเช้า 16 ธ.ค. พร้อมอาหารเช้าอย่างเดียว ¥79,600",
  },
  {
    hotel: hakoneTensuiSaryo,
    ja: "天翠茶寮",
    area: "โกระ",
    type: "บางห้อง",
    roomBath: "อาคารเสริม: ห้อง 3 แบบที่มีบ่อออนเซ็นกลางแจ้ง (ออนเซ็นคิกะ) อาคารหลัก: ห้องที่มีบ่อกลางแจ้ง กึ่งกลางแจ้ง และบ่อชมวิว",
    reservedBath: "ไม่ได้ระบุ",
    meals: "อาหารเย็นไคเซกิ",
    access: "เดิน 2–3 นาทีจากสถานีโกระ",
    station: "โกระ เดิน 2–3 นาที",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneHotelIndigoGora,
    ja: "ホテルインディゴ箱根強羅",
    area: "โกระ (คิกะ)",
    type: "บ่อออนเซ็นในห้องพัก",
    roomBath: "IHG ระบุว่ามีบ่อออนเซ็นในห้องพัก แต่ไม่ได้บอกว่าห้องแบบไหนเป็นบ่อกลางแจ้ง จึงควรอ่านรายละเอียดห้องแต่ละแบบ",
    reservedBath: "สปาน้ำแร่แบบรวม ชายและหญิงใช้พื้นที่ร่วมกัน โดยต้องสวมชุดว่ายน้ำ",
    meals: "Riverside Kitchen & Bar อาหารเช้าบุฟเฟต์",
    access: "รถรับส่งฟรีจากสถานีโอดาวาระ รับจากสถานีโกระเมื่อแจ้ง",
    station: "โกระ มีรถรับเมื่อแจ้ง",
    price: null,
    priceNote: "แสดงเฉพาะในหน้าค้นหาการจอง",
  },
  {
    hotel: hakoneKaiSengokuhara,
    ja: "界 仙石原",
    area: "เซ็นโกกุฮาระ",
    type: "ทุกห้อง",
    roomBath: "ทั้ง 16 ห้อง: บ่อแช่กลางแจ้งส่วนตัวบนระเบียง",
    reservedBath: "ไม่ได้ระบุ",
    meals: "อาหารเย็นไคเซกิ",
    access: "ขับรถประมาณ 15 นาทีจากสถานีโกระ ไม่มีรถรับส่ง",
    station: "โกระ ขับรถประมาณ 15 นาที",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneSusukinoharaIchinoyu,
    ja: "すすきの原 一の湯",
    area: "เซ็นโกกุฮาระ",
    type: "ทุกห้อง",
    roomBath: "ทุกห้อง: บ่อแช่กลางแจ้ง (ห้องพักแบบทวิน ห้องพักสไตล์ญี่ปุ่น และห้องสวีทพร้อมซาวน่า)",
    reservedBath: "ไม่ได้ระบุ",
    meals: "ชาบูชาบูเนื้อโยเนซาวะพร้อมเครื่องดื่มไม่อั้น 70 นาที อาหารเช้าญี่ปุ่น",
    access: "รถบัสฮาโกเน่โทซันจากฮาโกเน่ยูโมโตะประมาณ 30 นาทีถึงป้ายไดกาทาเกะ แล้วเดิน 1 นาที",
    station: "ฮาโกเน่ยูโมโตะ รถบัสประมาณ 30 นาที",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneAshinokoHanaori,
    ja: "箱根・芦ノ湖 はなをり",
    area: "ทะเลสาบอาชิ (โทเง็นได)",
    type: "บางห้อง + บ่อส่วนตัวแบบจองเวลา",
    roomBath: "กลางแจ้ง: ห้องดีลักซ์ สแตนดาร์ด และแคชชวลทวินที่มีอ่างอาบน้ำกลางแจ้ง",
    reservedBath: "บ่อกึ่งกลางแจ้ง 2 บ่อ 40 นาที ¥3,000 เฉพาะแขกที่พัก ต้องจองล่วงหน้า",
    meals: "บุฟเฟต์ญี่ปุ่น-ตะวันตก อาหารเย็นและอาหารเช้า",
    access: "เดินจากโทเง็นได (กระเช้าลอยฟ้าและเรือทะเลสาบอาชิ) หรือรถรับส่งฟรีจากโกระประมาณ 20 นาที",
    station: "โทเง็นได (กระเช้าลอยฟ้า) เดิน 3 นาที",
    price: "เริ่มต้น ¥45,780",
    priceNote: "ห้องที่มีบ่อแช่กลางแจ้ง บุฟเฟต์อาหารเย็นและอาหารเช้า 16 ธ.ค.",
  },
];

const officialSources = [
  ["Yoshiike Ryokan", "https://www.yoshiike.org/"],
  ["Hakone Ginyu", "https://www.hakoneginyu.co.jp/en/"],
  ["Mikawaya", "https://hakonekowakien-mikawaya.jp/"],
  ["Kyuan", "https://kyuan.jp/"],
  ["Ten-yu", "https://www.ten-yu.com/room.html"],
  ["Gora Kadan", "https://www.gorakadan.com/"],
  ["Karaku", "https://gora-karaku.orixhotelsandresorts.com/"],
  ["KAI Sengokuhara", "https://hoshinoresorts.com/en/hotels/kaisengokuhara/"],
  ["Susukinohara Ichinoyu", "https://www.ichinoyu.co.jp/facilities/susuki/"],
  ["Hanaori", "https://ashinoko-hanaori.orixhotelsandresorts.com/contents/kashikiri/"],
  ["Tsuki no Yado Sara", "https://dormy-hotels.com/resort/hotels/sara/rooms/"],
  ["Tokinoyu Setsugetsuka", "https://dormy-hotels.com/resort/hotels/setsugetsuka/room/"],
  ["Setsugetsuka Bettei Suiun", "https://dormy-hotels.com/resort/hotels/suiun/"],
  ["Tensui Saryo", "https://www.tensui-saryo.com/category03/"],
  ["Hotel Indigo Hakone Gora", "https://www.ihg.com/hotelindigo/hotels/us/en/hakone/hkhhg/hoteldetail"],
] as const;

const priceSources = [
  ["Karaku", "https://go-ohr.reservation.jp/ja/hotels/ohr-gora-karaku/plans"],
  ["Hanaori", "https://go-ohr.reservation.jp/ja/hotels/ohr-ashinoko-hanaori/plans"],
  ["Ten-yu", "https://go-fujita-kanko.reservation.jp/ja/hotels/fkg026/plans"],
  ["Mikawaya", "https://go-fujita-kanko.reservation.jp/ja/hotels/fkg027/plans"],
  ["Hakone Ginyu", "https://www.hakoneginyu.co.jp/reservation.html"],
  ["Kyuan", "https://reserve.489ban.net/client/kyuan/0/plan"],
  ["Setsugetsuka, Suiun และ Sara", "https://dormy-hotels.com/reserve/search-plan"],
] as const;

const areaRows = [
  {
    area: "โกระ",
    inns: "ทุกห้อง: Karaku, Setsugetsuka, Suiun บางห้อง: Gora Kadan, Tensui Saryo บ่อออนเซ็นในห้องพัก: Hotel Indigo",
    budget: "¥66,200 (Setsugetsuka) ถึง ¥137,500 (Karaku)",
    fromYumoto: "รถไฟฮาโกเน่โทซัน 40–45 นาที",
    bestFor: "เส้นทางวงรอบฮาโกเน่: รถรางไต่เขา กระเช้าลอยฟ้า พิพิธภัณฑ์กลางแจ้ง Hakone Open-Air Museum",
  },
  {
    area: "โควาคุดานิและนิโนะไทระ",
    inns: "ทุกห้อง: Kyuan, Ten-yu บางห้อง: Mikawaya",
    budget: "¥73,920 (Mikawaya) ถึง ¥106,000 (Kyuan)",
    fromYumoto: "รถบัสประมาณ 20 นาที Ten-yu และ Mikawaya มีรถรับส่งจากโกระด้วย",
    bestFor: "เรียวกังขนาดใหญ่ที่ทุกห้องมีบ่อ (Ten-yu 150 ห้อง)",
  },
  {
    area: "มิยาโนชิตะ",
    inns: "ทุกห้อง: Hakone Ginyu",
    budget: "¥85,000 ถึง ¥133,400 (ตารางราคา Ginyu ตามฤดูกาล)",
    fromYumoto: "รถไฟฮาโกเน่โทซันประมาณ 28 นาที แล้วเดิน 3 นาที",
    bestFor: "อาหารไคเซกิในห้องพัก วิวหุบเขา",
  },
  {
    area: "ฮาโกเน่ยูโมโตะ",
    inns: "ทุกห้อง: Tsuki no Yado Sara บางห้อง: Yoshiike",
    budget: "¥50,200 พร้อมอาหารเช้า (Sara) Yoshiike แสดงเฉพาะในปฏิทินการจอง",
    fromYumoto: "เดิน 7–10 นาทีจากสถานี",
    bestFor: "เหมาะกับผู้ที่มาถึงดึกหรือออกเดินทางแต่เช้า เพราะฮาโกเน่ยูโมโตะเป็นสถานีปลายทางของ Romancecar",
  },
  {
    area: "เซ็นโกกุฮาระ",
    inns: "ทุกห้อง: KAI Sengokuhara, Susukinohara Ichinoyu",
    budget: "แสดงเฉพาะในปฏิทินการจอง",
    fromYumoto: "รถบัสฮาโกเน่โทซันประมาณ 30 นาที",
    bestFor: "เงียบสงบ ไปได้ด้วยรถบัสหรือรถยนต์เท่านั้น",
  },
  {
    area: "ทะเลสาบอาชิ (โทเง็นได)",
    inns: "บางห้อง: Hanaori",
    budget: "¥45,780 (ถูกที่สุดใน 15 แห่ง)",
    fromYumoto: "ประมาณ 60–65 นาทีผ่านโกระ (รถไฟ แล้วต่อรถรับส่งฟรีของเรียวกังประมาณ 20 นาที)",
    bestFor: "ท่าเรือทะเลสาบอาชิและสถานีกระเช้าลอยฟ้าอยู่ใกล้ที่พัก",
  },
];

const bathTypeRows = [
  {
    kind: "บ่อแช่กลางแจ้งในทุกห้อง",
    what: "อยู่บนระเบียงของห้องพัก ใช้ได้เป็นส่วนตัวตลอดเวลาที่เข้าพัก",
    cost: "รวมในค่าห้อง: 2 คน ¥45,200–¥137,500",
    stays: "Sara, Hakone Ginyu, Kyuan, Ten-yu, Karaku, Setsugetsuka, Suiun, KAI Sengokuhara, Susukinohara Ichinoyu (9 แห่ง)",
  },
  {
    kind: "บ่อแช่กลางแจ้งในห้องบางแบบ",
    what: "เช่นเดียวกับข้างต้น แต่เฉพาะเมื่อจองห้องแบบนั้น",
    cost: "Hanaori ¥45,780 เทียบกับ ¥43,060 ห้องไม่มีบ่อ, Mikawaya ¥73,920 เทียบกับ ¥42,240 ห้องไม่มีบ่อ",
    stays: "Yoshiike, Mikawaya, Gora Kadan, Tensui Saryo, Hanaori (5 แห่ง)",
  },
  {
    kind: "บ่อส่วนตัวแบบจองเวลา (คาชิคิริ) ที่เรียวกัง",
    what: "เป็นบ่อที่แยกจากห้องพัก จองใช้เป็นรอบ ๆ เฉพาะแขกที่พัก",
    cost: "Hanaori ¥3,000 ต่อ 40 นาที, Kyuan 40 นาที มีค่าใช้จ่าย, Yoshiike มีค่าใช้จ่าย",
    stays: "Hanaori (2), Karaku (3), Setsugetsuka (3), Sara (2), Yoshiike (2 บ่อในร่ม), Kyuan (1), Ginyu Spa 21:00–23:00",
  },
  {
    kind: "บ่อสำหรับครอบครัวที่ผู้เข้าพักใช้ได้ฟรี มาก่อนได้ก่อน",
    what: "กึ่งกลางแจ้ง ไม่ต้องจอง ประมาณ 60 นาที",
    cost: "ฟรีสำหรับแขกที่พัก",
    stays: "Mikawaya",
  },
  {
    kind: "บ่อส่วนตัวแบบไปเช้าเย็นกลับ ไม่ต้องค้างคืน",
    what: "ห้องอาบน้ำกลางแจ้งส่วนตัวพร้อมพื้นที่พักผ่อน ครั้งละ 120 นาที",
    cost: "ห้องละ ¥10,400–¥15,400 (วันธรรมดา ¥10,400 สูงสุด 2 คน)",
    stays: "Hakone Yuryo (箱根湯寮) ที่ฮาโกเน่ยูโมโตะ (19 ห้อง เป็นออนเซ็นแบบไปเช้าเย็นกลับ ไม่ใช่เรียวกัง)",
  },
];

const walkRows = [
  { inn: "Yoshiike", station: "ฮาโกเน่ยูโมโตะ", walk: "7 นาที (หรือรถบัสร่วม 3 นาที)", bath: "บางห้อง", age: "มีราคาเด็ก", price: "ดูได้เฉพาะในปฏิทินการจอง" },
  { inn: "Tsuki no Yado Sara", station: "ฮาโกเน่ยูโมโตะ", walk: "10 นาที", bath: "ทุกห้อง (ไม่ใช่น้ำออนเซ็น ยกเว้นห้อง 58 ตร.ม.)", age: "ไม่ได้ระบุ", price: "รวมอาหารเช้า ¥48,400; รวมอาหารเย็น ¥56,400" },
  { inn: "Setsugetsuka", station: "โกระ", walk: "1 นาที", bath: "ทุกห้อง (ไม้สนฮิโนกิ ไม่ใช่น้ำออนเซ็น)", age: "ไม่ได้ระบุ", price: "รวมอาหารเย็นและอาหารเช้า ¥47,000" },
  { inn: "Tensui Saryo", station: "โกระ", walk: "2–3 นาที", bath: "บางห้อง", age: "อาคารเสริม: ไม่รับเด็กระดับประถมหรือเล็กกว่า", price: "ดูได้เฉพาะในปฏิทินการจอง" },
  { inn: "Hakone Ginyu", station: "มิยาโนชิตะ", walk: "3 นาที", bath: "ทุกห้อง", age: "มีราคาเด็ก", price: "¥85,000–¥133,400 ตามฤดูกาล (ตารางราคา)" },
  { inn: "Hanaori", station: "โทเง็นได (กระเช้าลอยฟ้า)", walk: "ประมาณ 3 นาที", bath: "บางประเภทห้อง", age: "ไม่ได้ระบุ", price: "รวมอาหารเย็นและอาหารเช้า ¥41,360" },
  { inn: "Suiun", station: "โกระ", walk: "5 นาที (1 นาทีจากสถานีโคเอ็นชิตะ)", bath: "ทุกห้อง น้ำออนเซ็น", age: "★ รับเฉพาะผู้เข้าพักอายุระดับมัธยมต้นขึ้นไป", price: "รวมอาหารเย็นและอาหารเช้า ¥79,000" },
];

const under50Rows = [
  { inn: "Hanaori", where: "ทะเลสาบอาชิ ประมาณ 3 นาทีจากโทเง็นได", room: "ห้องแคชชวลทวินพร้อมบ่อแช่กลางแจ้ง อาหารเย็นและอาหารเช้าแบบบุฟเฟต์", price: "¥41,360" },
  { inn: "Setsugetsuka", where: "โกระ 1 นาทีจากสถานี", room: "ทุกห้องมีบ่อไม้ฮิโนกิกลางแจ้ง (ไม่ใช่น้ำออนเซ็น) แพ็กเกจมาตรฐาน อาหารเย็นและอาหารเช้า", price: "¥47,000" },
  { inn: "Tsuki no Yado Sara", where: "ฮาโกเน่ยูโมโตะ 10 นาทีจากสถานี", room: "ทุกห้องมีบ่อแช่กลางแจ้ง รวมเฉพาะอาหารเช้า (รวมอาหารเย็น ¥56,400)", price: "¥48,400" },
];

const bookingRows: string[][] = [
  ["พุธ 16 ธ.ค. 2026 (ไว้เทียบ)", "¥45,780", "¥137,500", "¥92,400", "¥73,920"],
  ["พฤหัส 31 ธ.ค. 2026", "¥120,920 เหลือ 3 ห้อง", "เต็ม", "¥125,400", "ห้องที่มีบ่อเต็ม (เหลือห้องไม่มีบ่อและสวีทอาคารเสริม)"],
  ["เสาร์ 2 ม.ค. 2027", "¥95,260", "¥138,500 ห้องแบบนี้เหลือ 1 ห้อง", "เต็ม ยกเว้นแพ็กเกจ 2 คืน", "เต็ม"],
  ["พุธ 13 ม.ค. 2027", "ไม่มีแผนเปิดขาย", "ไม่มีแผนเปิดขาย", "¥90,200", "ห้องที่มีบ่อเปิดขาย"],
  ["เสาร์ 6 ก.พ. 2027 (ตรุษจีน)", "ห้องที่มีบ่อเต็ม (ห้องไม่มีบ่อ ¥53,100)", "เริ่มต้น ¥122,000", "ห้องสแตนดาร์ดที่มีบ่อพร้อมอาหารเย็นเต็ม", "ห้องที่มีบ่อเปิดขาย"],
  ["พุธ 10 ก.พ. 2027", "¥42,720", "¥128,000", "¥91,960 (จองล่วงหน้า 30 วัน)", "ห้องที่มีบ่อเปิดขาย"],
];

const faqItems: FaqItem[] = [
  {
    q: "เรียวกังฮาโกเน่ที่มีออนเซ็นในห้องพักมีที่ไหนบ้าง",
    a: `จาก 15 แห่งในคู่มือนี้ มี 9 แห่งที่ทุกห้องมีบ่อแช่กลางแจ้ง ได้แก่ Tsuki no Yado Sara ที่ฮาโกเน่ยูโมโตะ, Hakone Ginyu ที่มิยาโนชิตะ, Kyuan และ Ten-yu ที่นิโนะไทระ, Karaku, Setsugetsuka และ Suiun ที่โกระ และ KAI Sengokuhara กับ Susukinohara Ichinoyu ที่เซ็นโกกุฮาระ ส่วน Yoshiike, Mikawaya, Gora Kadan, Hanaori และ Tensui Saryo มีอ่างอาบน้ำเฉพาะห้องพักบางประเภท บ่อในห้องพักของ Sara และ Setsugetsuka ไม่ใช่น้ำออนเซ็น ทั้งหมดระบุไว้ในเว็บไซต์ทางการของแต่ละเรียวกัง ตรวจสอบเมื่อ ${OWN} และ ${NEW_OWN}`,
  },
  {
    q: "เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว ราคาเท่าไร",
    a: `¥45,780–¥137,500 ต่อคืนสำหรับ 2 คน พร้อมอาหารเย็นและอาหารเช้า จากเรียวกัง 15 แห่ง มี 8 แห่งที่หน้าจองแสดงราคาวันพุธที่ 16 ธันวาคม 2026 ได้แก่ Hanaori ริมทะเลสาบอาชิ ¥45,780, Setsugetsuka ที่โกระ ¥66,200, Suiun ที่โกระ ¥87,000 และ Karaku ที่โกระ ¥137,500 ตารางราคาของ Hakone Ginyu อยู่ที่ ¥85,000–¥133,400 สำหรับ 2 คนตามฤดูกาล สำหรับวันพุธที่ 3 กุมภาพันธ์ 2027 มี 3 แห่งที่ต่ำกว่า ¥50,000 สำหรับ 2 คน: Hanaori ¥41,360 และ Setsugetsuka ¥47,000 พร้อมอาหารเย็นและอาหารเช้า และ Tsuki no Yado Sara ¥48,400 พร้อมอาหารเช้า (ตรวจสอบเมื่อ ${R01}) วันหยุดสุดสัปดาห์ เดือนพฤศจิกายน และช่วงปีใหม่แพงกว่า`,
  },
  {
    q: "ถ้าอยากพักเรียวกังที่มีออนเซ็นส่วนตัว ควรพักย่านไหนของฮาโกเน่",
    a: "มาครั้งแรกแนะนำโกระ: 6 จาก 15 แห่งอยู่ที่นี่ รถรางไต่เขาที่ขึ้นไปยังกระเช้าลอยฟ้าออกจากสถานีโกระ และนั่งรถไฟฮาโกเน่โทซันจากฮาโกเน่ยูโมโตะ 40–45 นาที ทะเลสาบอาชิมีราคาถูกที่สุดสำหรับห้องที่มีบ่อ (Hanaori ¥45,780 สำหรับ 2 คนพร้อมอาหารเย็น) ฮาโกเน่ยูโมโตะเดินทางสั้นที่สุด: Romancecar จากชินจูกุมาสุดสายที่นี่ในประมาณ 80 นาที (จ่ายเพิ่ม ¥1,200 นอกเหนือจากค่าโดยสารหรือ Hakone Free Pass) และจากสถานีเดินไป Yoshiike 7 นาที ไป Sara 10 นาที เซ็นโกกุฮาระเหมาะกับคนที่อยากได้ความเงียบ ไปได้ด้วยรถบัสหรือรถยนต์เท่านั้น",
  },
  {
    q: "ใช้ออนเซ็นส่วนตัวที่ฮาโกเน่โดยไม่ค้างคืนได้ไหม",
    a: `ได้ ที่ Hakone Yuryo ออนเซ็นแบบไปเช้าเย็นกลับ นั่งรถรับส่งฟรี 3 นาทีจากสถานีฮาโกเน่ยูโมโตะ มีห้องอาบน้ำกลางแจ้งส่วนตัว 19 ห้อง: ห้องสูงสุด 2 คน 120 นาที วันธรรมดา ¥10,400 วันหยุดสุดสัปดาห์ ¥11,400 และห้องสูงสุด 4 คน ¥12,400–¥15,400 จองออนไลน์ได้ล่วงหน้า 1 เดือน บ่อส่วนตัวแบบจองเวลาของเรียวกังใช้ได้เฉพาะแขกที่พัก ตรวจสอบเมื่อ ${R03}`,
  },
  {
    q: "เรียวกังฮาโกเน่ช่วงมกราคม–กุมภาพันธ์ 2027 ควรจองล่วงหน้านานแค่ไหน",
    a: "ถ้าพักช่วง 31 ธันวาคม–3 มกราคม หรือสุดสัปดาห์ตรุษจีนวันที่ 6 กุมภาพันธ์ ควรจองตอนนี้: ณ วันที่ 19 ธันวาคม Karaku เต็มแล้วในคืน 31 ธันวาคม และห้องที่มีบ่อของ Hanaori เต็มในคืน 6 กุมภาพันธ์ วันธรรมดากลางเดือนมกราคมและกุมภาพันธ์ยังว่างในราคาใกล้เคียงวันธรรมดาเดือนธันวาคม เช่น วันที่ 10 กุมภาพันธ์ Hanaori ¥42,720 และ Ten-yu ¥91,960 สำหรับ 2 คน",
  },
];

const SAME_DAY_TH: Partial<KlookSameDayCard>[] = [
  {
    label: "Romancecar ชินจูกุ–ฮาโกเน่ยูโมโตะ",
    kind: "ที่นั่งรถไฟ",
    ctaLabel: "ดูที่นั่ง Romancecar →",
    why: "Romancecar ช่วงชินจูกุ–ฮาโกเน่ยูโมโตะเป็นแบบระบุที่นั่งทุกที่นั่ง เที่ยวที่เร็วที่สุดใช้เวลา 75 นาทีจากชินจูกุถึงฮาโกเน่ยูโมโตะ ซึ่งเป็นจุดขึ้นรถบัสและรถไฟฮาโกเน่โทซันไปยังเรียวกัง",
  },
  {
    label: "ทัวร์รถบัสโอวาคุดานิ ทะเลสาบอาชิ และศาลเจ้าฮาโกเน่",
    kind: "ทัวร์ 1 วัน",
    ctaLabel: "ดูทัวร์ฮาโกเน่ 1 วัน →",
    why: "สำหรับวันก่อนเช็กอิน หรือเมื่อเรียวกังเต็ม: รถโค้ชพร้อมไกด์ออกจากโตเกียวไปโอวาคุดานิ กระเช้าลอยฟ้า และล่องเรือทะเลสาบอาชิ",
  },
  {
    label: "ทัวร์ 1 วัน ล่องเรือฮาโกเน่ รถรางไต่เขา และโอวาคุดานิ",
    kind: "ทัวร์ 1 วัน",
    ctaLabel: "ดูทัวร์ล่องเรือและรถรางไต่เขา →",
    why: "จองเรือทะเลสาบอาชิและกระเช้าเหนือโอวาคุดานิในครั้งเดียว เหมาะกับคนที่อยากเที่ยวฮาโกเน่แบบมีไกด์ แล้วใช้เวลาตอนค่ำที่เรียวกัง",
  },
];
const sameDayCards = hakoneRyokanSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_TH[i] ?? {}));

const PREP_TH: Partial<KlookTripPrepItem>[] = [
  {
    label: "Romancecar ชินจูกุ–ฮาโกเน่ยูโมโตะ",
    ctaLabel: "ดู Romancecar →",
    why: "Hakone Free Pass ไม่รวมค่าที่นั่ง Romancecar เที่ยวที่เร็วที่สุดใช้เวลา 75 นาทีจากชินจูกุถึงฮาโกเน่ยูโมโตะ และเรียวกังส่วนใหญ่ในคู่มือนี้แจ้งไว้ประมาณ 90 นาที",
  },
  {
    label: "ทัวร์รถบัสโอวาคุดานิ ทะเลสาบอาชิ และศาลเจ้าฮาโกเน่",
    ctaLabel: "ดูทัวร์ฮาโกเน่ 1 วัน →",
    why: "ถ้าวันที่เลือกค้างคืนไม่ได้ รถโค้ชพร้อมไกด์จากโตเกียวพาไปโอวาคุดานิ กระเช้าลอยฟ้า และล่องเรือทะเลสาบอาชิได้ในวันเดียว",
  },
  {
    label: "Klook eSIM ญี่ปุ่น",
    ctaLabel: "ดู eSIM ใน Klook →",
    why: "ต้องโทรเรียกรถรับส่งของ Gora Kadan จากสถานี และตรวจสอบเวลารถบัสทางโทรศัพท์จะสะดวกที่สุด",
  },
  {
    label: "โรงแรมทั้งหมดในฮาโกเน่",
    ctaLabel: "ดูโรงแรมในฮาโกเน่ →",
    why: "ถ้าเรียวกังในคู่มือนี้เต็มในวันที่เลือก นี่คือวิธีที่เร็วที่สุดในการเปรียบเทียบที่พักอื่น ๆ ดูรายละเอียดห้องแต่ละแบบว่ามีบ่อหรือไม่",
  },
  {
    label: "Hakone Free Pass (2 วัน / 3 วัน)",
    ctaLabel: "ดู Hakone Free Pass →",
    why: "ไม่มีแบบ 1 วัน จึงเหมาะกับการค้างคืนที่ฮาโกเน่ ตามราคาของโอดะคิว พาส 2 วันจากชินจูกุราคา ¥7,100",
  },
];
const prepItems: KlookTripPrepItem[] = hakoneRyokanTripPrep.map((item, i) => withKlookLocale(item, LOCALE, PREP_TH[i] ?? {}));

const tourPicks: KlookTour[] = inns
  .filter((row) => !row.official)
  .map((row) => withKlookLocale(row.hotel, LOCALE, { desc: `${row.area} ${row.roomBath}` }));

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceList({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <>
      {items.map(([name, href], i) => (
        <span key={href}>
          {name} <a href={href} target="_blank" rel="noopener noreferrer">{href.replace(/^https:\/\//, "")}</a>
          {i < items.length - 1 ? "; " : " "}
        </span>
      ))}
    </>
  );
}

function InnName({ row, ja }: { row: Inn; ja?: boolean }) {
  return (
    <>
      {row.official ? (
        <a href={row.hotel.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 600 }}>
          {row.hotel.title}
        </a>
      ) : (
        <KlookLink href={k(row.hotel)} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
          {row.hotel.title}
        </KlookLink>
      )}
      {ja && (
        <>
          <br />
          <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>{row.ja}</span>
        </>
      )}
    </>
  );
}

function BookCell({ row }: { row: Inn }) {
  return (
    <KlookLink href={row.official ? HOTELS_URL : k(row.hotel)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
      {row.official ? "ที่พักใกล้เคียงใน Klook →" : "Klook →"}
    </KlookLink>
  );
}

export default function ThHakoneRyokanPrivateOnsenPage({ updated }: { updated: PageUpdated }) {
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
            อ่างอาบน้ำกลางแจ้งส่วนตัวในห้องพัก หรือบ่อส่วนตัวที่จองเวลาใช้ได้ครั้งละ 40 นาที รวม 15 แห่งตั้งแต่ฮาโกเน่ยูโมโตะถึงทะเลสาบอาชิ พร้อมราคาสำหรับ 2 คนจากหน้าจองทางการของแต่ละเรียวกัง
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "15 แห่ง 6 ย่าน", "ราคาสำหรับ 2 คน", "ออนเซ็นในห้องพักหรือบ่อส่วนตัว"].map((t) => (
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
            <strong>เรียวกังฮาโกเน่ที่มีออนเซ็นส่วนตัว</strong>ในห้องพักเริ่มต้นที่ <strong>¥41,360 สำหรับ 2 คน พร้อมอาหารเย็นและอาหารเช้า</strong> (Hanaori ริมทะเลสาบอาชิ วันพุธที่ 3 กุมภาพันธ์ 2027 ตามหน้าจองทางการของเรียวกัง) และ 3 จาก 15 แห่งในคู่มือนี้ต่ำกว่า ¥50,000 สำหรับ 2 คน Romancecar จากชินจูกุไปฮาโกเน่ยูโมโตะใช้เวลา<strong>ประมาณ 80 นาที</strong> จ่าย ¥1,200 เพิ่มจาก Hakone Free Pass 2 วันจากชินจูกุ ¥7,100 และ Setsugetsuka อยู่ห่างจากสถานีโกระเดิน 1 นาที ซึ่งนั่งรถไฟฮาโกเน่โทซันต่อไปอีก 40–45 นาที
          </p>
          <p className={styles.bodyText}>
            เรียวกังเหล่านี้อยู่ที่โกระมากที่สุด: 6 จาก 15 แห่ง และอีก 3 แห่งอยู่ในย่านโควาคุดานิและนิโนะไทระซึ่งอยู่ติดกัน สำหรับวันพุธในเดือนธันวาคม ราคาทางการของเรียวกังสำหรับ 2 คนพร้อมอาหารเย็นและอาหารเช้าอยู่ที่ <strong>¥45,780–¥137,500</strong> ต่อคืน (Hanaori ¥45,780, Setsugetsuka ¥66,200, Karaku ที่โกระ ¥137,500) ช่วงปีใหม่แพงกว่าและเต็มก่อน (Hanaori ¥120,920 ในคืน 31 ธันวาคม ส่วน Karaku เต็มแล้วในคืนนั้น)
          </p>
          <p className={styles.bodyText}>
            9 จาก 15 แห่งมีบ่อแช่กลางแจ้งในทุกห้อง ถ้าต้องการบ่อส่วนตัวแค่รอบเดียว บ่อครอบครัวของ Mikawaya ที่โควาคุดานิฟรีสำหรับแขกที่พัก บ่อกึ่งกลางแจ้ง 2 บ่อของ Hanaori ราคา ¥3,000 ต่อ 40 นาที และถ้าไม่ค้างคืน Hakone Yuryo ที่ฮาโกเน่ยูโมโตะมีห้องอาบน้ำกลางแจ้งส่วนตัว 19 ห้อง เริ่มต้น ¥10,400 ต่อ 120 นาที ข้อมูลบ่อทั้งหมดมาจากเว็บไซต์ทางการของแต่ละเรียวกัง ตรวจสอบเมื่อ {OWN}, {NEW_OWN}, {R03} และ {R01} ส่วนราคาตรวจสอบเมื่อ {PRICE_OWN}, {NEW_OWN}, {R03} และ {R01}
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>รายชื่อเรียวกัง</span>
          <h2 className={styles.sectionTitle}>เรียวกังฮาโกเน่ที่มีออนเซ็นส่วนตัว แนะนำตามงบประมาณ</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            งบไม่เกิน ¥50,000 สำหรับ 2 คนพร้อมอาหารเย็น แนะนำ Hanaori ริมทะเลสาบอาชิ (¥45,780) ไม่เกิน ¥70,000 แนะนำ Setsugetsuka เดิน 1 นาทีจากสถานีโกระ (¥66,200) ไม่เกิน ¥100,000 แนะนำ Suiun ที่โกระ (¥87,000) หรือ Hakone Ginyu ที่มิยาโนชิตะ (เริ่มต้น ¥85,000) ซึ่งบ่อในห้องพักของทั้งสองแห่งเป็นน้ำออนเซ็น งบสูงกว่านั้นแนะนำ Karaku ที่โกระ (¥137,500) ทุกราคาเป็นราคาวันที่ 16 ธันวาคม 2026 จากหน้าจองทางการของเรียวกัง
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เรียวกัง", "ย่าน", "บ่อแช่กลางแจ้งส่วนตัว", "2 คน 1 คืน", "สถานีใกล้ที่สุด", "จอง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>แนะนำตามงบ</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>ไม่เกิน ¥50,000:</strong> Hanaori ทะเลสาบอาชิ ¥45,780{" "}
                      <strong>ไม่เกิน ¥70,000:</strong> Setsugetsuka โกระ ¥66,200{" "}
                      <strong>ไม่เกิน ¥100,000:</strong> Suiun โกระ ¥87,000{" "}
                      <strong>ไม่จำกัดงบ:</strong> Karaku โกระ ¥137,500 ทั้งหมดสำหรับ 2 คนพร้อมอาหารเย็นและอาหารเช้า{" "}
                      <strong>เดินทางสะดวกที่สุด:</strong> Yoshiike หรือ Sara ที่ฮาโกเน่ยูโมโตะ{" "}
                      <strong>เงียบสงบ:</strong> เซ็นโกกุฮาระ (KAI Sengokuhara, Susukinohara Ichinoyu)
                    </td>
                  </tr>
                  {inns.map((row) => (
                    <tr key={row.hotel.title}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <InnName row={row} ja />
                      </td>
                      <td style={cellStyle}>{row.area}</td>
                      <td style={cellStyle}>{row.type}</td>
                      <td style={cellStyle}>
                        {row.price ? <strong>{row.price}</strong> : "ดูราคาวันที่เลือกใน Klook"}
                        <br />
                        <span style={{ color: "var(--text-muted)" }}>{row.priceNote}</span>
                      </td>
                      <td style={cellStyle}>{row.station}</td>
                      <td style={cellStyle}>
                        <BookCell row={row} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {NEW_CHECKED} (ราคาของ 10 แห่งแรก: {PRICE_CHECKED}) ราคาอ้างอิงจากหน้าจองโดยตรงของเรียวกัง สำหรับผู้ใหญ่ 2 คนใน 1 ห้อง รวมภาษี ห้องราคาต่ำสุดที่มีบ่อของตัวเอง &quot;16 ธ.ค.&quot; หมายถึงเช็กอินวันพุธที่ 16 ธันวาคม 2026 หน้าราคา: <SourceList items={priceSources} /> เว็บไซต์ทางการของแต่ละเรียวกัง: <SourceList items={officialSources} /> ราคาใน Klook สำหรับคืนเดียวกันอาจต่างออกไป และที่พักในฮาโกเน่บน Klook มีภาษีอาบน้ำแร่เพิ่มคนละ ¥150 ต่อคืน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              เทียบเรียวกังฮาโกเน่ใน Klook →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hanaori →
            </KlookLink>
            <KlookLink href={k(hakoneTokinoyuSetsugetsuka)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Setsugetsuka →
            </KlookLink>
            <KlookLink href={k(hakoneSetsugetsukaSuiun)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Suiun →
            </KlookLink>
            <KlookLink href={k(hakoneGoraKaraku)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Karaku →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards
          heading="เดินทางไปเรียวกังอย่างไร และควรจองอะไรเพิ่ม"
          cards={sameDayCards}
          locale={LOCALE}
          footnote={
            <>
              Romancecar จากชินจูกุถึงฮาโกเน่ยูโมโตะใช้เวลา 75 นาทีถึงประมาณ 90 นาที ดูเวลาเดินทางตามเส้นทางวงรอบได้ใน{" "}
              <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en">คู่มือเที่ยวฮาโกเน่ไปเช้าเย็นกลับจากโตเกียว (ภาษาอังกฤษ)</Link> และการจัดคืนที่เรียวกังเข้ากับแผนเที่ยวอยู่ใน{" "}
              <Link href="/guides/attractions/hakone-2-day-itinerary" hrefLang="en">แผนเที่ยวฮาโกเน่ 2 วัน (ภาษาอังกฤษ)</Link>
            </>
          }
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บ่อในทุกห้อง ไปด้วยรถไฟ</p>
                <p className={styles.verdictStatValue}>Hakone Ginyu เดิน 3 นาที</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ราคาต่ำสุดของห้องที่มีบ่อ</p>
                <p className={styles.verdictStatValue}>Hanaori ¥45,780 สำหรับ 2 คน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>บ่อส่วนตัวโดยไม่ต้องจองห้องที่มีบ่อ</p>
                <p className={styles.verdictStatValue}>Mikawaya (ฟรี) · Hanaori (¥3,000)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ใกล้สถานี Romancecar ที่สุด</p>
                <p className={styles.verdictStatValue}>Yoshiike เดิน 7 นาที</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ถ้าต้องการบ่อในห้องพักและรับประทานอาหารในห้อง เลือก Hakone Ginyu หรือ Kyuan ถ้าต้องการเรียวกังขนาดใหญ่ที่ทุกห้องมีบ่อ เลือก Ten-yu หรือ Karaku หากต้องการพักในย่านที่เงียบสงบ เลือก KAI Sengokuhara หรือ Susukinohara Ichinoyu ถ้าต้องการพักริมทะเลสาบ เลือก Hanaori และถ้าต้องการเดินทางสะดวกที่สุด เลือก Yoshiike
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={k(hakoneGinyu)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดู Hakone Ginyu ใน Klook →
              </KlookLink>
              <KlookLink href={k(hakoneKowakienTenyu)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                ดู Ten-yu ใน Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ย่าน</span>
          <h2 className={styles.sectionTitle}>ควรพักย่านไหนของฮาโกเน่</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ถ้าจะเที่ยวเส้นทางวงรอบฮาโกเน่ แนะนำโกระ: 6 จาก 15 แห่งอยู่ที่นี่ รถรางไต่เขาที่ขึ้นไปยังกระเช้าลอยฟ้าออกจากสถานีโกระ และใช้เวลา 40–45 นาทีจากฮาโกเน่ยูโมโตะ ถ้ามาถึงดึกหรือออกเช้าให้พักฮาโกเน่ยูโมโตะ ถ้าอยากได้ความเงียบให้พักเซ็นโกกุฮาระ และถ้าอยากได้ห้องที่มีบ่อในราคาต่ำสุดให้พักทะเลสาบอาชิ (Hanaori ¥45,780 สำหรับ 2 คน)
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ย่าน", "ที่พักที่มีออนเซ็นส่วนตัว", "2 คน พร้อมอาหารเย็นและอาหารเช้า", "จากฮาโกเน่ยูโมโตะ", "เหมาะกับ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>แนะนำ</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>มาครั้งแรก:</strong> โกระ (มีที่พักที่มีบ่อในห้องมากที่สุด และเป็นจุดเริ่มเส้นทางวงรอบ){" "}
                      <strong>ราคาต่ำสุด:</strong> ทะเลสาบอาชิ Hanaori ¥45,780{" "}
                      <strong>เดินทางสั้นที่สุด:</strong> ฮาโกเน่ยูโมโตะ เดิน 7–10 นาที{" "}
                      <strong>เงียบสงบ:</strong> เซ็นโกกุฮาระ
                    </td>
                  </tr>
                  {areaRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.area}</td>
                      <td style={cellStyle}>{row.inns}</td>
                      <td style={cellStyle}>{row.budget}</td>
                      <td style={cellStyle}>{row.fromYumoto}</td>
                      <td style={cellStyle}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {R03_CHECKED} ราคาอ้างอิงจากหน้าจองโดยตรงของเรียวกังสำหรับวันพุธที่ 16 ธันวาคม 2026 (ตรวจสอบเมื่อ {PRICE_OWN} และ {NEW_OWN}) เวลาเดินทางจากหน้าการเดินทางของเรียวกังและ Hakone Navi ถ้าไปทะเลสาบอาชิผ่านโกระ ให้บวกรถรับส่งฟรีของ Hanaori ประมาณ 20 นาทีเข้ากับเวลารถไฟ (
            <a href={HANAORI_ACCESS_URL} target="_blank" rel="noopener noreferrer">ashinoko-hanaori.orixhotelsandresorts.com/access/</a>
            ) ถ้าออกจากชินจูกุ ให้บวกเวลา Romancecar ถึงฮาโกเน่ยูโมโตะ: เที่ยวที่เร็วที่สุด 75 นาที เที่ยวอื่นประมาณ 90 นาที รถไฟฮาโกเน่โทซัน รถรางไต่เขา กระเช้าลอยฟ้า และรถบัสฮาโกเน่โทซันใช้{" "}
            <Link href="/th/guides/attractions/hakone-free-pass" style={linkStyle}>Hakone Free Pass</Link> แบบ 2 วันได้ แต่ใช้กับรถบัสอิซุฮาโกเน่ไม่ได้
          </p>
          <Stay22Map place="hakoneOnsen" locale={LOCALE} />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              เรียวกังฮาโกเน่ใน Klook →
            </KlookLink>
            <KlookLink href={k(hakoneTokinoyuSetsugetsuka)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              โกระ: Setsugetsuka →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ทะเลสาบอาชิ: Hanaori →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} data-placement="hotel-compare" data-product-type="hotel">
          <h2 className={styles.sectionTitle}>เทียบวันเดียวกันใน Trip.com และ Agoda</h2>
          <p className={styles.bodyText}>
            ค้นหาที่พักในฮาโกเน่โดยระบุวันที่เข้าพัก แล้วดูว่าในรายละเอียดห้องแต่ละแบบเขียนว่ามีบ่อแช่กลางแจ้ง (open-air bath) หรือออนเซ็นส่วนตัว (private onsen) ราคาเป็นของแต่ละเว็บไซต์และเปลี่ยนตามวันที่
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={TRIPCOM} target="_blank" rel={pRel} data-partner="tripcom" className={styles.verdictBtn}>
              เทียบเรียวกังฮาโกเน่ใน Trip.com →
            </a>
            <a href={AGODA} target="_blank" rel={pRel} data-partner="agoda" className={styles.verdictBtn}>
              เทียบโรงแรมฮาโกเน่ใน Agoda →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ใกล้สถานี</span>
          <h2 className={styles.sectionTitle}>เรียวกังฮาโกเน่แห่งไหนเดินจากสถานีได้</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            7 จาก 15 แห่ง จากสถานีฮาโกเน่ยูโมโตะซึ่งเป็นปลายทางของ Romancecar จากชินจูกุ เดินไป Yoshiike 7 นาที และ Tsuki no Yado Sara 10 นาที ขึ้นไปบนเขา Setsugetsuka ห่างจากสถานีโกระ 1 นาที Tensui Saryo 2–3 นาที Suiun 5 นาที Hakone Ginyu ห่างจากสถานีมิยาโนชิตะ 3 นาที และ Hanaori ห่างจากสถานีกระเช้าโทเง็นไดประมาณ 3 นาที ไม่มีแห่งไหนใน 15 แห่งที่ระบุว่ารับเฉพาะผู้ใหญ่ (adults only) ที่ใกล้เคียงที่สุดคือ Suiun (★) ซึ่งรับเฉพาะผู้เข้าพักอายุระดับมัธยมต้นขึ้นไป
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เรียวกัง", "สถานี", "เดิน", "บ่อแช่กลางแจ้งในห้อง", "เด็ก", "2 คน 1 คืน (3 ก.พ. 2027)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>แนะนำ</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>ลงจาก Romancecar แล้วเดินไปได้เลย:</strong> Sara 10 นาที มีบ่อในทุกห้อง{" "}
                      <strong>ใกล้สถานีที่สุด:</strong> Setsugetsuka 1 นาทีจากโกระ ¥47,000 รวมอาหารเย็น{" "}
                      <strong>เน้นผู้ใหญ่:</strong> Suiun 5 นาทีจากโกระ บ่อในทุกห้องเป็นน้ำออนเซ็น
                    </td>
                  </tr>
                  {walkRows.map((row) => (
                    <tr key={row.inn}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.inn}</td>
                      <td style={cellStyle}>{row.station}</td>
                      <td style={cellStyle}><strong>{row.walk}</strong></td>
                      <td style={cellStyle}>{row.bath}</td>
                      <td style={cellStyle}>{row.age}</td>
                      <td style={cellStyle}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {R01_CHECKED} เวลาเดินจากหน้าการเดินทางของแต่ละเรียวกัง (yoshiike.org/access/, dormy-hotels.com สำหรับ Sara, Setsugetsuka และ Suiun, tensui-saryo.com/access/, hakoneginyu.co.jp/en/) และหน้าแพ็กเกจของ Hanaori กฎเรื่องอายุจาก yoshiike.org/faq/, hakoneginyu.co.jp/reservation.html, tensui-saryo.com/category03/ และหน้า Suiun บน dormy-hotels.com ราคาเป็นของผู้ใหญ่ 2 คนจากหน้าจองทางการของเรียวกังสำหรับวันพุธที่ 3 กุมภาพันธ์ 2027 รวมภาษี (dormy-hotels.com แสดงราคาต่อคน จึงคูณ 2) Hakone Ginyu ใช้ตารางราคา Gora Kadan ไม่ได้ระบุเวลาเดิน และจะมารับที่สถานีโกระเมื่อโทรแจ้ง อายุขั้นต่ำ 18 ปีในการเช็กอินของ Hotel Indigo เป็นกฎการจอง ไม่ใช่นโยบายรับเฉพาะผู้ใหญ่
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            เรียวกังฮาโกเน่ที่มีออนเซ็นส่วนตัวแห่งไหนราคาต่ำกว่า ¥50,000 สำหรับ 2 คน
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            3 แห่งในวันธรรมดาเดือนกุมภาพันธ์: Hanaori ริมทะเลสาบอาชิ (¥41,360) และ Setsugetsuka ที่โกระ (¥47,000) รวมอาหารเย็นและอาหารเช้า และ Tsuki no Yado Sara ที่ฮาโกเน่ยูโมโตะ (¥48,400 รวมอาหารเช้า) บ่อในห้องของ Setsugetsuka และ Sara เป็นน้ำร้อนธรรมดา ไม่ใช่ออนเซ็น ส่วน Hanaori มีบ่อเฉพาะประเภทห้องที่ขายแบบ &quot;มีบ่อแช่กลางแจ้ง&quot; จึงต้องจองประเภทห้องนั้น
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เรียวกัง", "ที่ตั้ง", "ห้องและแพ็กเกจ", "2 คน วันพุธที่ 3 ก.พ. 2027"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {under50Rows.map((row) => (
                    <tr key={row.inn}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.inn}</td>
                      <td style={cellStyle}>{row.where}</td>
                      <td style={cellStyle}>{row.room}</td>
                      <td style={cellStyle}><strong>{row.price}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {R01_CHECKED} บน go-ohr.reservation.jp (Hanaori ราคารวมสำหรับผู้ที่ไม่ใช่สมาชิก) และ dormy-hotels.com/reserve/search-plan (Setsugetsuka และ Sara) ผู้ใหญ่ 2 คน รวมภาษี (dormy-hotels.com เก็บภาษีอาบน้ำแร่เพิ่ม) ตอนตรวจสอบ Hanaori ไม่มีแพ็กเกจขายเลยสำหรับวันพุธที่ 20 มกราคม
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hanaori →
            </KlookLink>
            <KlookLink href={k(hakoneTokinoyuSetsugetsuka)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Setsugetsuka →
            </KlookLink>
            <KlookLink href={k(hakoneSetsugetsukaSuiun)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Suiun →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เทียบเรียวกัง</span>
          <h2 className={styles.sectionTitle}>เรียวกังฮาโกเน่แห่งไหนมีออนเซ็นในห้องพัก</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            9 จาก 15 แห่งมีบ่อแช่กลางแจ้งในทุกห้อง ได้แก่ Tsuki no Yado Sara, Hakone Ginyu, Kyuan, Ten-yu, Karaku, Setsugetsuka, Suiun, KAI Sengokuhara และ Susukinohara Ichinoyu ส่วน Yoshiike, Mikawaya, Gora Kadan, Hanaori และ Tensui Saryo มีอ่างอาบน้ำเฉพาะห้องพักบางประเภท จึงต้องตรวจสอบประเภทห้อง ไม่ใช่ดูแค่ชื่อเรียวกัง Hotel Indigo ระบุว่ามีบ่อออนเซ็นในห้องพักแต่ไม่ได้บอกว่าห้องไหนเป็นบ่อกลางแจ้ง บ่อในห้องพักของ Sara และ Setsugetsuka เป็นน้ำอุ่นธรรมดา ไม่ใช่ออนเซ็น ส่วนน้ำออนเซ็นอยู่ที่บ่อรวมและบ่อส่วนตัวของที่นั่น
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["เรียวกัง", "ย่าน", "บ่อส่วนตัว", "บ่อในห้องพัก", "บ่อส่วนตัวแบบจองเวลา", "อาหารเย็น", "การเดินทาง", "จอง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>แนะนำตามย่านและงบ</td>
                    <td colSpan={7} style={cellStyle}>
                      <strong>บ่อในทุกห้อง:</strong> ฮาโกเน่ยูโมโตะ (Sara), มิยาโนชิตะ (Hakone Ginyu), นิโนะไทระ (Kyuan, Ten-yu) หรือโกระ (Karaku, Setsugetsuka, Suiun) <strong>เงียบกว่า:</strong> เซ็นโกกุฮาระ (KAI Sengokuhara, Susukinohara Ichinoyu){" "}
                      <strong>ริมทะเลสาบ:</strong> Hanaori <strong>เดินทางสะดวกที่สุด:</strong> Yoshiike เดิน 7 นาทีจากสถานีฮาโกเน่ยูโมโตะ <strong>อยากประหยัด:</strong> จองห้องพักทั่วไปแล้วใช้บ่อส่วนตัวแบบจองเวลา ซึ่ง Mikawaya ให้ใช้ฟรี ส่วน Hanaori คิด ¥3,000 ต่อ 40 นาที
                    </td>
                  </tr>
                  {inns.map((row) => (
                    <tr key={row.hotel.title}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <InnName row={row} />
                      </td>
                      <td style={cellStyle}>{row.area}</td>
                      <td style={cellStyle}>{row.type}</td>
                      <td style={cellStyle}>{row.roomBath}</td>
                      <td style={cellStyle}>{row.reservedBath}</td>
                      <td style={cellStyle}>{row.meals}</td>
                      <td style={cellStyle}>{row.access}</td>
                      <td style={cellStyle}>
                        <BookCell row={row} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {NEW_CHECKED} สำหรับ Sara, Setsugetsuka, Suiun, Tensui Saryo และ Hotel Indigo ส่วนแห่งอื่น {CHECKED} เว็บไซต์ทางการ: <SourceList items={officialSources} /> Yoshiike, Mikawaya, Kyuan และ Gora Kadan ตรวจสอบครบครั้งแรกเมื่อ {FIRST_READ} หน้าห้องพักของ Kyuan แบ่งบ่อเป็นกลางแจ้ง 2 ห้องและกึ่งกลางแจ้ง 8 ห้อง Yoshiike ปิดวันที่ 7–10 ธันวาคม 2026 บ่อส่วนตัวของ Hanaori เปิด 15:00–22:00 และ 7:00–9:30 อาคารเสริมของ Tensui Saryo ไม่รับเด็กอายุระดับประถมหรือต่ำกว่า และ Suiun รับเฉพาะผู้เข้าพักตั้งแต่ระดับมัธยมต้นขึ้นไป
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneGinyu)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hakone Ginyu →
            </KlookLink>
            <KlookLink href={k(hakoneTensuiSaryo)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Tensui Saryo →
            </KlookLink>
            <KlookLink href={k(hakoneHotelIndigoGora)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hotel Indigo →
            </KlookLink>
            <KlookLink href={k(hakoneGoraKaraku)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Karaku →
            </KlookLink>
            <KlookLink href={k(hakoneKaiSengokuhara)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              KAI Sengokuhara →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hanaori →
            </KlookLink>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              โรงแรมทั้งหมดในฮาโกเน่ →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>อีก 2 แห่งใน Klook</strong> คู่มือนี้ไม่พบเว็บไซต์ทางการของ{" "}
            <KlookLink href={k(hakoneYuyuListing)} target="_blank" rel={KLOOK_REL}>YuYu Hakone</KlookLink>{" "}
            และ{" "}
            <KlookLink href={k(hakoneChisujiListing)} target="_blank" rel={KLOOK_REL}>Chisuji Ryokan</KlookLink>{" "}
            จึงไม่ได้ใส่ไว้ในตาราง อ่านรายละเอียดห้องใน Klook เพื่อดูว่าห้องที่จองมีบ่อแบบไหน
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ประเภทบ่อ</span>
          <h2 className={styles.sectionTitle}>ออนเซ็นในห้องพักกับบ่อส่วนตัวแบบจองเวลา (คาชิคิริ) ต่างกันอย่างไร</h2>
          <p className={styles.bodyText}>
            บ่อแช่กลางแจ้งในห้องพักมาพร้อมห้องและใช้ได้ตลอดคืน ส่วนบ่อคาชิคิริเป็นบ่อแยกจากห้องพักที่จองใช้เป็นรอบ ๆ และล็อกประตูระหว่างใช้ รอบละ 40–60 นาที และโดยทั่วไปใช้ได้เฉพาะแขกที่พัก จาก 15 แห่ง มี 9 แห่งที่มีบ่อในทุกห้อง และ 9 แห่งมีบ่อคาชิคิริ บ่อครอบครัว หรือสปาที่จองได้ ถ้าต้องการบ่อส่วนตัวโดยไม่ค้างคืน ให้ไปที่ Hakone Yuryo
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ประเภท", "สิ่งที่ได้", "ค่าใช้จ่าย", "มีที่ไหน (ในคู่มือนี้)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>แนะนำ</td>
                    <td colSpan={3} style={cellStyle}>
                      <strong>คู่รัก ครอบครัว หรือคนที่มีรอยสัก:</strong> บ่อในห้องพัก (เริ่มต้น ¥45,780 สำหรับ 2 คนที่ Hanaori){" "}
                      <strong>แช่บ่อส่วนตัวรอบเดียวก็พอ:</strong> ห้องธรรมดา + บ่อคาชิคิริ{" "}
                      <strong>ไปเช้าเย็นกลับ:</strong> Hakone Yuryo ¥10,400 ต่อ 120 นาทีในวันธรรมดา
                    </td>
                  </tr>
                  {bathTypeRows.map((row) => (
                    <tr key={row.kind}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.kind}</td>
                      <td style={cellStyle}>{row.what}</td>
                      <td style={cellStyle}>{row.cost}</td>
                      <td style={cellStyle}>{row.stays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {R03_CHECKED} สำหรับ Hakone Yuryo (
            <a href={YURYO_PRIVATE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/spa/private/</a>,{" "}
            <a href={YURYO_PRICE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/price/</a>) ส่วนเรียวกังเหมือนตารางด้านบน ({OWN} และ {NEW_OWN}) จากเว็บไซต์ทางการของแต่ละเรียวกังที่ระบุไว้ที่นั่น
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            ใช้ออนเซ็นส่วนตัวที่ฮาโกเน่โดยไม่ค้างคืนได้ไหม
          </h3>
          <p className={styles.bodyText}>
            ได้ ที่ Hakone Yuryo (箱根湯寮) ออนเซ็นแบบไปเช้าเย็นกลับ นั่งรถรับส่งฟรี 3 นาทีจากสถานีฮาโกเน่ยูโมโตะ (ไม่มีห้องพักค้างคืน) อาคาร Kaden มีห้องอาบน้ำกลางแจ้งส่วนตัว 19 ห้องพร้อมห้องพักผ่อน: ห้องสูงสุด 2 คน 7 ห้อง วันธรรมดา ¥10,400 วันหยุดสุดสัปดาห์และวันหยุดนักขัตฤกษ์ ¥11,400 ห้องสูงสุด 4 คน 8 ห้อง ¥12,400 / ¥13,400 และห้องใหญ่ 4 ห้อง ¥14,400 / ¥15,400 ทุกราคาเป็นราคาต่อห้องต่อ 120 นาที รวมผ้าเช็ดตัว ต่อเวลาได้ทีละ 30 นาที ตั้งแต่ 26 ธันวาคม 2026 ถึง 3 มกราคม 2027 ใช้ราคาวันหยุดสุดสัปดาห์ทุกวัน จองออนไลน์ได้ตั้งแต่ 1 เดือนล่วงหน้าจนถึง 15:00 ของวันก่อนหน้า เข้าได้ครั้งสุดท้ายเวลา 18:00 ในวันธรรมดาและ 19:00 ในวันหยุดสุดสัปดาห์ บ่อคาชิคิริของเรียวกังข้างต้นใช้ได้เฉพาะแขกที่พัก
          </p>
          <p className={styles.bodyText}>
            ห้องพักที่มีออนเซ็นส่วนตัวมีบ่อแช่กลางแจ้งอยู่บนระเบียงของห้อง และใช้ได้ทุกเวลาระหว่างการเข้าพัก บ่อคาชิคิริ (บ่อส่วนตัวแบบจองเวลา) เป็นบ่อแยกที่จองใช้เป็นรอบ ๆ และล็อกประตูระหว่างใช้: Hanaori 40 นาที ¥3,000, Kyuan 40 นาที และ Mikawaya ประมาณ 60 นาทีฟรี โดยใช้แบบมาก่อนได้ก่อน ไม่ต้องจอง บ่อกึ่งกลางแจ้งคือบ่อที่มีหลังคาแต่เปิดโล่งด้านหนึ่ง บ่อแบบจองทั้ง 2 บ่อของ Yoshiike อยู่ในร่ม Karaku และ Setsugetsuka มีแห่งละ 3 บ่อ และ Sara มี 2 บ่อ ที่ Hakone Ginyu จองอาคารสปาทั้งหลังได้ช่วง 21:00–23:00
          </p>
          <p className={styles.bodyText}>
            เลือกบ่อในห้องพักหากมีรอยสัก หรือเดินทางเป็นคู่หรือครอบครัว หรืออยากแช่ตอนดึกและอีกครั้งตอนเช้ามืด เลือกบ่อแบบจองถ้าแช่บ่อส่วนตัวรอบเดียวก็พอ เพราะไม่ต้องจ่ายค่าห้องแบบที่มีบ่อ ถ้าอยากเห็นภูเขาไฟฟูจินอกหน้าต่างแทนภูเขาของฮาโกเน่ คู่มือ{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>เรียวกังคาวากุจิโกะวิวฟูจิพร้อมออนเซ็นส่วนตัว (ภาษาอังกฤษ)</Link>{" "}
            เทียบเรียวกัง 6 แห่งที่ทะเลสาบคาวากุจิแบบเดียวกัน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneKowakienMikawaya)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูห้องพัก Mikawaya →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูห้องพัก Hanaori →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>เรียวกังฮาโกเน่ที่มีออนเซ็นส่วนตัวราคาเท่าไร</h2>
          <p className={styles.bodyText}>
            ¥45,780–¥137,500 ต่อคืนสำหรับ 2 คนพร้อมอาหารเย็นและอาหารเช้า สำหรับห้องราคาต่ำสุดที่มีบ่อของตัวเอง จาก 8 แห่งที่เว็บไซต์ทางการแสดงราคา ทุกราคาสำหรับผู้ใหญ่ 2 คนใน 1 ห้อง รวมภาษี สำหรับวันพุธที่ 16 ธันวาคม 2026 ตรวจสอบเมื่อ {PRICE_OWN} และ {NEW_OWN}:
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Hanaori (ทะเลสาบอาชิ):</strong> ¥45,780 สำหรับห้องแคชชวลทวินที่มีบ่อแช่กลางแจ้งพร้อมบุฟเฟต์ ห้องแบบเดียวกันที่ไม่มีบ่อราคา ¥43,060</li>
            <li><strong>Tsuki no Yado Sara (ฮาโกเน่ยูโมโตะ):</strong> ¥50,200 พร้อมอาหารเช้า หรือ ¥45,200 ห้องพักอย่างเดียว คืนนั้นไม่มีแพ็กเกจรวมอาหารเย็นเปิดให้จอง ทุกห้องมีบ่อแช่กลางแจ้ง</li>
            <li><strong>Setsugetsuka (โกระ):</strong> ¥66,200 สำหรับแพ็กเกจรวมอาหารเย็นเมนูสุกียากี้ปลาไหลและวากิวพร้อมอาหารเช้า หรือ ¥50,600 พร้อมอาหารเช้าอย่างเดียว คืนนั้นไม่มีแพ็กเกจรวมอาหารเย็นมาตรฐานเปิดให้จอง</li>
            <li><strong>Suiun (โกระ):</strong> ¥87,000 สำหรับแผนมาตรฐานพร้อมอาหารเย็นและอาหารเช้า ¥79,600 พร้อมอาหารเช้าอย่างเดียว และ ¥70,000 ห้องพักอย่างเดียว</li>
            <li><strong>Mikawaya (โควาคุดานิ):</strong> ¥73,920 สำหรับห้องรีโนเวตที่มีบ่อแช่กลางแจ้ง แผนจองล่วงหน้าฤดูหนาวพร้อมอาหารเย็นและอาหารเช้า ห้องในอาคารเสริมที่ไม่มีบ่อราคา ¥42,240</li>
            <li><strong>Hakone Ginyu (มิยาโนชิตะ):</strong> คนละ ¥42,500–¥66,700 เมื่อพัก 2 คนต่อห้อง เท่ากับ ¥85,000–¥133,400 สำหรับ 2 คน ตามฤดูกาลและชั้น รวมอาหารเย็นไคเซกิ อาหารเช้า ค่าบริการ และภาษี ช่วง 31 ธันวาคม–3 มกราคม ใช้ราคา C บวก ¥14,300</li>
            <li><strong>Kyuan (นิโนะไทระ):</strong> ราคามาตรฐานวันธรรมดาคนละ ¥45,000–¥53,000 สำหรับห้องในอาคารหลัก เท่ากับ ¥90,000–¥106,000 สำหรับ 2 คน</li>
            <li><strong>Ten-yu (นิโนะไทระ):</strong> ¥92,400 พร้อมบุฟเฟต์อาหารเย็นและอาหารเช้าในวันที่ 16 ธันวาคม หรือ ¥77,000 พร้อมอาหารเช้าอย่างเดียว</li>
            <li><strong>Karaku (โกระ):</strong> ¥137,500 สำหรับห้องดีลักซ์อาคารฝั่งตะวันออก พร้อมอาหารเย็นที่ Mutsuki และอาหารเช้า ในวันที่ 16 ธันวาคม</li>
          </ul>
          <p className={styles.bodyText}>
            Yoshiike, Gora Kadan, Tensui Saryo, KAI Sengokuhara, Susukinohara Ichinoyu และ Hotel Indigo แสดงราคาเฉพาะในปฏิทินการจอง จึงควรดูราคาวันที่เลือกใน Klook ราคาเปลี่ยนตามวันที่: ตารางราคาของ Hakone Ginyu มี 5 ฤดูกาล และที่พักในฮาโกเน่บน Klook มีภาษีอาบน้ำแร่เพิ่มคนละ ¥150 ต่อคืน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูราคาวันที่เลือก →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>รอยสัก</span>
          <h2 className={styles.sectionTitle}>มีรอยสักใช้ออนเซ็นส่วนตัวได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ ถ้าเป็นบ่อในห้องพักของคุณเอง ซึ่งเป็นเหตุผลที่ดีที่สุดในการจองห้องแบบนี้ เพราะใช้ได้คนเดียว องค์การส่งเสริมการท่องเที่ยวแห่งชาติญี่ปุ่น (JNTO) ระบุว่าออนเซ็นหลายแห่งไม่รับแขกที่มีรอยสักในบ่อรวม จึงควรเช็กกฎของเรียวกังก่อนใช้บ่อรวม มี 4 แห่งที่ระบุกฎไว้:
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Yoshiike:</strong> โดยหลักไม่รับรอยสักในบ่อรวม แต่ใช้บ่อรวมได้หากปิดรอยสักด้วยแผ่นปิดขนาด 10 × 14 ซม. ได้ภายใน 2 แผ่น แผ่นปิดมีขายที่แผนกต้อนรับ</li>
            <li><strong>Mikawaya:</strong> ใช้บ่อรวมไม่ได้ ให้ใช้บ่อแช่กลางแจ้งในห้องพักหรือบ่อครอบครัว</li>
            <li><strong>Gora Kadan:</strong> รอยสักแฟชั่นขนาดเล็กไม่เกินประมาณ A4 ใช้ได้ ถ้าใหญ่กว่านั้นให้ใช้บ่อส่วนตัว</li>
            <li><strong>Kyuan:</strong> ไม่มีบ่อรวม และ FAQ ไม่ได้ระบุกฎเรื่องรอยสัก ถ้าจะใช้บ่อแบบจองที่ใช้ร่วมกันให้สอบถามก่อน</li>
          </ul>
          <p className={styles.bodyText}>
            ตรวจสอบเมื่อ {FIRST_READ} ในเว็บไซต์ของแต่ละเรียวกัง ที่ 9 แห่งที่มีบ่อในทุกห้อง บ่อในห้องพักช่วยให้ไม่ต้องกังวลเรื่องนี้เลย สปาน้ำแร่ของ Hotel Indigo ชายหญิงใช้ร่วมกันโดยสวมชุดว่ายน้ำ ตรวจสอบเมื่อ {NEW_OWN}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>Free Pass</span>
          <h2 className={styles.sectionTitle}>Romancecar กับ Hakone Free Pass ไปเรียวกังใช้เวลาและค่าใช้จ่ายเท่าไร</h2>
          <p className={styles.bodyText}>
            จากชินจูกุถึงฮาโกเน่ยูโมโตะประมาณ 80 นาที และตามตัวอย่างของ Odakyu เอง ผู้ใหญ่ไปกลับ ¥9,500 คือ Hakone Free Pass 2 วันจากชินจูกุ (¥7,100) บวกตั๋ว Romancecar ขาไปและขากลับ (เที่ยวละ ¥1,200)
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["จากชินจูกุ", "เวลา", "ผู้ใหญ่ (เด็ก)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Romancecar ถึงฮาโกเน่ยูโมโตะ", "ประมาณ 80 นาที", "ตั๋วด่วนพิเศษ ¥1,200 (¥600) จ่ายเพิ่มจากพาสหรือค่าโดยสาร"],
                    ["Hakone Free Pass จากชินจูกุ", "2 วัน / 3 วัน", "¥7,100 (¥1,600) / ¥7,500 (¥1,850)"],
                    ["ฮาโกเน่ยูโมโตะ→โกระ รถไฟฮาโกเน่โทซัน", "40–45 นาที", "รวมใน Free Pass"],
                    ["ไปกลับด้วย Romancecar ทั้งสองขา", "", "¥9,500 (พาส 2 วัน + ¥1,200 × 2)"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row[0]}</td>
                      <td style={cellStyle}>{row[1]}</td>
                      <td style={cellStyle}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {R01_CHECKED} จาก Odakyu (
            <a href={ODAKYU_ROMANCECAR_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/romancecar/</a>,{" "}
            <a href={ODAKYU_FREEPASS_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/hakone-freepass/</a>
            ) ซื้อตั๋ว Romancecar ผ่าน EMot Online Tickets ถูกลง ¥50 เวลาถึงโกระเป็นของ Hakone Navi เช่นเดียวกับตารางย่าน
          </p>
          <p className={styles.bodyText}>
            พาสใช้จองเรียวกังไม่ได้ เพราะเป็นตั๋วโดยสาร ต้องจองห้องพักแยกต่างหาก พาสใช้กับการเดินทางไปเรียวกังส่วนใหญ่ได้ ได้แก่ รถไฟฮาโกเน่โทซันไปฮาโกเน่ยูโมโตะ มิยาโนชิตะ และโกระ รถรางไต่เขาและกระเช้าลอยฟ้าไปโทเง็นไดสำหรับ Hanaori และรถบัสฮาโกเน่โทซันไปเซ็นโกกุฮาระ ไม่รวมรถบัสอิซุฮาโกเน่ ส่วนรถรับส่งของเรียวกังจากโกระและโอดาวาระฟรีอยู่แล้ว ราคา เส้นทางที่ใช้ได้ และค่าที่นั่ง Romancecar อยู่ในคู่มือ{" "}
            <Link href="/th/guides/attractions/hakone-free-pass" style={linkStyle}>ราคา Hakone Free Pass</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FREEPASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hakone Free Pass ใน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ช่วงมกราคม–กุมภาพันธ์ 2027 ควรจองล่วงหน้านานแค่ไหน</h2>
          <p className={styles.bodyText}>
            ควรจองทันที หากเข้าพักในช่วง 31 ธันวาคม–3 มกราคม หรือสุดสัปดาห์วันที่ 6 กุมภาพันธ์ ณ วันที่ 19 ธันวาคม หน้าจองทางการของเรียวกังแสดงว่า Karaku เต็มในคืน 31 ธันวาคม คืน 2 มกราคม Mikawaya เต็มและ Ten-yu เหลือเฉพาะแพ็กเกจ 2 คืน และห้องที่มีบ่อของ Hanaori เต็มในคืนวันเสาร์ที่ 6 กุมภาพันธ์ ซึ่งเป็นวันตรุษจีนปี 2027 (ฮ่องกงหยุดวันที่ 6–9 กุมภาพันธ์) วันธรรมดากลางเดือนมกราคมและกุมภาพันธ์ยังว่างในราคาใกล้เคียงวันธรรมดาเดือนธันวาคม
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["คืนที่พัก (2 คน พร้อมอาหารเย็นและอาหารเช้า)", "Hanaori (ทะเลสาบอาชิ)", "Karaku (โกระ)", "Ten-yu (นิโนะไทระ)", "Mikawaya (โควาคุดานิ)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>สรุป</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>31 ธ.ค.–3 ม.ค. และ 6 ก.พ.:</strong> ควรจองทันที บางแห่งเต็มแล้ว และคืนช่วงปีใหม่แพงสุดถึง 2.6 เท่าของวันธรรมดาเดือนธันวาคม <strong>วันธรรมดาเดือนมกราคมและกุมภาพันธ์:</strong>{" "}
                      ยังมีห้องว่างในราคาใกล้เคียงวันธรรมดาเดือนธันวาคม และ Ten-yu ลด 5% เมื่อจองล่วงหน้า 30 วัน
                    </td>
                  </tr>
                  {bookingRows.map((row) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row[0]}</td>
                      {row.slice(1).map((c, i) => (
                        <td key={i} style={cellStyle}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            ตรวจสอบล่าสุด: {R03_CHECKED} ห้องราคาต่ำสุดที่มีอ่างอาบน้ำกลางแจ้งในห้อง ตามหน้าจองอย่างเป็นทางการของแต่ละเรียวกัง ผู้ใหญ่ 2 คน รวมภาษี ราคาไม่ใช่สมาชิก: Hanaori และ Karaku ที่ go-ohr.reservation.jp ส่วน Ten-yu (fkg026) และ Mikawaya (fkg027) ที่ go-fujita-kanko.reservation.jp (ลิงก์อยู่ใต้ตารางแรก) &quot;ไม่มีแผนเปิดขาย&quot; หมายถึงหน้านั้นไม่แสดงแผนใดเลยสำหรับคืนนั้นและไม่ได้บอกเหตุผล ตรุษจีน 2027:{" "}
            <a href={HK_HOLIDAYS_URL} target="_blank" rel="noopener noreferrer">gov.hk/en/about/abouthk/holiday/2027.htm</a> ห้องว่างเปลี่ยนทุกชั่วโมง ตารางนี้เป็นข้อมูล ณ เวลาที่ตรวจสอบ ไม่ใช่การคาดการณ์
          </p>
          <p className={styles.bodyText}>
            ข้อมูลทางการอีก 2 ข้อ: Hakone Ginyu คิดราคา C บวกคนละ ¥14,300 ช่วง 31 ธันวาคม–3 มกราคม และบ่อส่วนตัวของ Hakone Yuryo ใช้ราคาวันหยุดสุดสัปดาห์ทุกวันช่วง 26 ธันวาคม–3 มกราคม ห้องที่มีบ่อเป็นเพียงส่วนหนึ่งของหลายเรียวกัง: Mikawaya มี 10 จาก 25 ห้อง Kyuan มีทั้งหมดเพียง 10 ห้อง และ KAI Sengokuhara 16 ห้อง Gora Kadan เปิดให้จองห้องของเดือนที่อยู่ถัดไป 6 เดือน ทุกวันที่ 1 เวลา 12:30 ตามเวลาญี่ปุ่น
          </p>
          <p className={styles.bodyText}>
            อ่านเงื่อนไขการยกเลิกก่อนชำระเงิน เพราะต่างกันตามช่องทางที่จอง ที่ Gora Kadan การจองตรงยกเลิกฟรีถ้ายกเลิกล่วงหน้า 8 วันขึ้นไป ส่วนการจองผ่านบริษัทนำเที่ยวมีค่าธรรมเนียม 70% ตั้งแต่ 31 วันก่อน และ 100% ตั้งแต่ 14 วันก่อน ใน Klook ให้ดูเงื่อนไขที่แสดงสำหรับห้องที่เลือกก่อนชำระเงิน ที่พักในฮาโกเน่บน Klook ยังแสดงภาษีอาบน้ำแร่คนละ ¥150 ต่อคืนด้วย
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneRyokanKyuan)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูวันที่ว่างของ Kyuan →
            </KlookLink>
            <KlookLink href={k(hakoneSusukinoharaIchinoyu)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดู Susukinohara Ichinoyu →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ครอบครัว</span>
          <h2 className={styles.sectionTitle}>พาเด็กไปพักเรียวกังฮาโกเน่ได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้เกือบทุกแห่ง และห้องที่มีบ่อของตัวเองทำให้ทั้งครอบครัวแช่ด้วยกันได้ Gora Kadan ไม่จำกัดอายุ และให้ยืมของใช้เด็กอ่อน เช่น เตียงเด็กและกาต้มน้ำ Mikawaya มีเมนูเด็กแต่ไม่มีของใช้เด็กอ่อน Yoshiike ถามอายุเด็กแต่ละคนตอนจอง และอาหารเด็กทำตามเมนูผู้ใหญ่ Kyuan ยินดีรับเด็กแต่ไม่มีลิฟต์ Susukinohara Ichinoyu มีจานอาหารเด็ก และ KAI Sengokuhara ให้เด็กอายุไม่เกิน 6 ขวบนอนเตียงร่วมกับผู้ใหญ่ได้ 2 แห่งที่เพิ่มเข้ามาใหม่เหมาะกับผู้ใหญ่: Suiun รับเฉพาะผู้เข้าพักตั้งแต่ระดับมัธยมต้นขึ้นไป และห้องในอาคารเสริมของ Tensui Saryo ไม่รับเด็กอายุระดับประถมหรือต่ำกว่า ตรวจสอบเมื่อ {FIRST_READ}, {OWN} และ {NEW_OWN}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เวลา</span>
          <h2 className={styles.sectionTitle}>เรียวกังฮาโกเน่เช็กอินกี่โมง</h2>
          <p className={styles.bodyText}>
            เช็กอิน 14:00 ที่ Yoshiike และ Hakone Ginyu, 14:30 ที่ KAI Sengokuhara และ 15:00 ที่ Mikawaya, Kyuan, Gora Kadan, Sara, Setsugetsuka และ Hotel Indigo เช็กเอาต์ 10:00 ที่ Yoshiike และ Mikawaya และ 11:00 ที่ Hakone Ginyu, KAI Sengokuhara, Kyuan, Gora Kadan, Sara, Setsugetsuka และ Hotel Indigo ควรมาถึงทันอาหารเย็น: ผู้ที่จองแพ็กเกจรวมอาหารเย็นของ Yoshiike ต้องเช็กอินไม่เกิน 17:00, Kyuan ปิดรับเช็กอิน 18:00 และ Gora Kadan เริ่มอาหารเย็นได้ช้าสุด 19:00
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ค้างคืนหรือไปเช้าเย็นกลับ</span>
          <h2 className={styles.sectionTitle}>ควรค้างคืนที่ฮาโกเน่ หรือไปเช้าเย็นกลับ</h2>
          <p className={styles.bodyText}>
            ค้างคืนถ้าจุดประสงค์คือการแช่ออนเซ็น การพักค้างคืนทำให้มีเวลาอยู่ที่เรียวกัง 19–20 ชั่วโมง พร้อมอาหารเย็นและอาหารเช้า ส่วนการไปเช้าเย็นกลับมักเป็นการแช่บ่อสาธารณะแล้วนั่งรถไฟกลับ การเดินทางก็ง่ายขึ้นด้วย:{" "}
            <Link href="/th/guides/attractions/hakone-free-pass" style={linkStyle}>Hakone Free Pass</Link> ไม่มีแบบ 1 วัน และพาส 2 วันจากชินจูกุราคา ¥7,100 บวกค่าที่นั่ง Romancecar ¥1,200 (ตรวจสอบเมื่อ {PASS_DATE}) แบบไปเช้าเย็นกลับดูได้ใน{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>คู่มือเที่ยวฮาโกเน่ 1 วัน (ภาษาอังกฤษ)</Link> สิ่งที่ทำรอบคืนที่พักแบบรายชั่วโมงดูได้ใน{" "}
            <Link href="/guides/attractions/hakone-2-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวฮาโกเน่ 2 วัน (ภาษาอังกฤษ)</Link> ถ้าฮาโกเน่เป็นจุดหนึ่งในทริปที่ยาวกว่า{" "}
            <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวโตเกียว 7 วัน (ภาษาอังกฤษ)</Link> จัดคืนที่ฮาโกเน่เป็นทริปออกจากโตเกียว และ{" "}
            <Link href="/th/guides/attractions/japan-winter-itinerary" style={linkStyle}>คู่มือเที่ยวญี่ปุ่นหน้าหนาว</Link> จับคู่กับวันเที่ยวหิมะ ในคันไซ อาริมะออนเซ็นใกล้โกเบมีแผนใช้เรียวกังแบบไม่ค้างคืนพร้อมบ่อส่วนตัวในช่วงบ่าย ดูได้ใน{" "}
            <Link href="/guides/attractions/arima-onsen-day-trip" hrefLang="en" style={linkStyle}>คู่มือเที่ยวอาริมะออนเซ็น 1 วัน (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <KlookTripPrep
          label="จองสำหรับทริปเดียวกัน"
          heading="ค้างคืนที่ฮาโกเน่ ควรจองอะไรเพิ่ม"
          intro="เมื่อได้ห้องพักแล้ว รายการด้านล่างช่วยจัดส่วนที่เหลือของทริป เปิดหน้ารายการเพื่อดูราคาในวันที่เลือก"
          items={prepItems}
          locale={LOCALE}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            พักในโตเกียวแทน? <Link href="/guides/attractions/spa-laqua-tokyo-tickets" hrefLang="en" style={linkStyle}>Spa LaQua (ภาษาอังกฤษ)</Link> (เริ่มต้น ¥3,500) และ <Link href="/guides/attractions/manyo-club-toyosu-tickets" hrefLang="en" style={linkStyle}>Manyo Club Toyosu (ภาษาอังกฤษ)</Link> (¥3,850) เป็นออนเซ็นในเมือง ทั้งสองแห่งไม่อนุญาตให้ผู้ที่มีรอยสักซึ่งไม่ได้ปิดเข้าใช้บ่อรวม
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="เรียวกังฮาโกเน่ใน Klook"
          intro="มีเรียวกัง 14 แห่งในตารางที่จองผ่าน Klook ได้ เปิดดูราคาปัจจุบันและแบบห้องในวันที่เลือก"
          tours={tourPicks}
          locale={LOCALE}
        />

        <Related
          items={[
            { href: "/th/guides/attractions/hakone-free-pass", title: "Hakone Free Pass ราคา 2026: คุ้มไหม" },
            { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "เรียวกังคาวากุจิโกะวิวฟูจิ 2026: 6 แห่ง เริ่มต้น ¥28,600 (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "เที่ยวฮาโกเน่ไปเช้าเย็นกลับจากโตเกียว 2026: แผนตามเวลา ค่าใช้จ่าย และทัวร์ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/hakone-2-day-itinerary", title: "แผนเที่ยวฮาโกเน่ 2 วัน 2026: เส้นทางวงรอบ คืนที่เรียวกัง และพิพิธภัณฑ์ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-7-day-itinerary", title: "แผนเที่ยวโตเกียว 7 วัน 2026: ทริปออกนอกเมือง พาส และการจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "พักที่ไหนในโตเกียว 2026: เทียบย่านตามสายรถไฟและสนามบิน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/japan-10-day-itinerary", title: "แผนเที่ยวญี่ปุ่น 10 วัน 2026: โตเกียว เกียวโต โอซาก้า รายวัน (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/japan-winter-itinerary", title: "เที่ยวญี่ปุ่นหน้าหนาว 2026-27: 7 และ 10 วัน หิมะ ออนเซ็น" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เลือกแบบห้อง ไม่ใช่แค่เลือกเรียวกัง</h2>
            <p className={styles.ctaBannerDesc}>
              5 จาก 15 แห่งมีอ่างอาบน้ำส่วนตัวเฉพาะห้องพักบางประเภท จึงควรเช็กแบบห้องและวันที่ก่อน
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={k(hakoneGinyu)} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                ดู Hakone Ginyu →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                โรงแรมทั้งหมดในฮาโกเน่ →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
