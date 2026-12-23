import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import {
  asakusaKimonoAiwafukuNo1,
  asakusaKimonoTeaCeremony,
  asakusaKimonoYae,
  asakusaTableKimonoTeaCeremony,
  kyotoGionChairTeaCeremony,
  kyotoGionKimonoTeaCeremony,
  kyotoHighlightBusTour,
  kyotoNaraArashiyamaTour,
  shibuyaChaAnTeaCeremony,
  teaCeremonySameDayPrep,
  teaCeremonyTokyoBookBefore,
  teaCeremonyTokyoSameDayPrep,
  tokyoCasualTeaCeremony,
  tokyoMatchaKimonoTeaCeremony,
  tokyoMatchaTeaCeremonyExpert,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { gygJapanTeaCeremonies, gygKyotoTeaCeremonies, gygTokyoTeaCeremonies } from "../../../../lib/gyg-links";
import { articleJsonLd } from "../../../../lib/structured-data";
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

// Mirrors the English guide (pages/guides/attractions/tea-ceremony-japan.tsx) as of 18 December 2026,
// section for section (task jtk-20261218-TR03). Every price, time and source comes from that page
// (venues checked 11 December 2026); none was added for this edition. The title leads with
// พิธีชงชาญี่ปุ่น โตเกียว (Thailand); ชงชา, มัทฉะ and ใส่กิโมโน are in the body and FAQ.
//
// 22 Dec 2026 (task jtk-20261222-R04): mirrors the English page as of 22 December 2026. Venues re-checked
// 22 Dec: Chazen Ginza's kimono plan paused (Asakusa ¥8,000), Hotel Chinzanso tea-ceremony page (7–12
// guests ¥180,000, kimono dressing from ¥22,000), Imperial Hotel Toko-an added (¥5,000 / ¥8,000), new
// "free tea ceremony" section and the flow-and-manners lists. The table is re-sorted by published price.
// The "what to wear" FAQ is gone; ใส่กิโมโน stays in the kimono section.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/tea-ceremony-japan";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "พิธีชงชาญี่ปุ่น โตเกียว" }];

const CHECKED = dateLabel("2026-12-22", LOCALE);

// The Kyoto CTA of the English page (Klook 160630, near Kinkaku-ji), on the Thai locale path.
const TEA_CEREMONY_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1307860&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F160630-traditional-japanese-tea-ceremony-experience-in-kyoto%2F",
  LOCALE,
);

const OKURA_URL = "https://theokuratokyo.jp/experiences-and-activities/tea-ceremony/";
const MAIKOYA_TOKYO_URL = "https://mai-ko.com/tour/tea-ceremony-and-kimono-experience-tokyo/";
const MAIKOYA_SHINJUKU_URL = "https://mai-ko.com/tour/tea-ceremony-at-shinjuku-casual-clothes/";
const CHAZEN_GINZA_URL = "https://www.chazen-co.jp/ginza/";
const CHAZEN_ASAKUSA_URL = "https://www.chazen-co.jp/asakusa/";
const CHIKUSUIAN_URL = "https://www.chikusuian.com/exp/harajuku/";
const CHINZANSO_URL = "https://hotel-chinzanso-tokyo.com/activities/tea-ceremony-experience/";
const IMPERIAL_TOKOAN_URL = "https://www.tablecheck.com/en/shops/imperial-tokyo-tokoan/reserve";
const HAMARIKYU_URL = "https://www.tokyo-park.or.jp/park/hama-rikyu/facility/";
const HAMARIKYU_TOP_URL = "https://www.tokyo-park.or.jp/park/hama-rikyu/index.html";
const RIKUGIEN_URL = "https://www.tokyo-park.or.jp/park/rikugien/facility/";
const RIKUGIEN_TOP_URL = "https://www.tokyo-park.or.jp/park/rikugien/index.html";

const TITLE = "พิธีชงชาญี่ปุ่น โตเกียว 2026: 10 แห่ง ราคาและเวลา";
const DESC =
  "พิธีชงชาญี่ปุ่นในโตเกียว ราคา ¥3,500–¥5,720 สำหรับ 45–90 นาที ที่อาซากุสะ กินซ่า ชินจูกุ ฮาราจูกุ ใส่กิโมโนที่ Chazen ¥8,000 เทียบ 10 แห่ง พร้อมผู้สอนภาษาอังกฤษ";

const linkStyle = { color: "var(--red)", fontWeight: 600 };

const asakusaTea = klookFor(asakusaKimonoTeaCeremony.url, LOCALE);
const asakusaTableTea = klookFor(asakusaTableKimonoTeaCeremony.url, LOCALE);
const chaAnTea = klookFor(shibuyaChaAnTeaCeremony.url, LOCALE);
const meguroTea = klookFor(tokyoCasualTeaCeremony.url, LOCALE);
const toyosuTea = klookFor(tokyoMatchaTeaCeremonyExpert.url, LOCALE);
const matchaKimonoTea = klookFor(tokyoMatchaKimonoTeaCeremony.url, LOCALE);

type TokyoRow = {
  area: string;
  venue: string;
  kind: string;
  kimono: string;
  english: string;
  time: string;
  price: string;
  booking: string;
  book: { label: string; href: string; klook: boolean };
};

const tokyoRows: TokyoRow[] = [
  {
    area: "อาซากุสะ",
    venue: "แนะนำสำหรับครั้งแรก (มือใหม่ ใส่กิโมโน ภาษาอังกฤษ): Maikoya อาซากุสะ ใกล้วัดเซ็นโซจิ",
    kind: "คลาสประสบการณ์ในห้องชงชา",
    kimono: "รวมแล้ว คืนภายใน 18:00",
    english: "มี คลาสแบบกลุ่มภาษาอังกฤษ",
    time: "ประมาณ 90 นาที รวมแต่งตัว",
    price: "ตามวันที่ แสดงในปฏิทินการจอง",
    booking: "Klook หรือปฏิทินทางการ ยกเลิกฟรีก่อน 24 ชม. บน Klook",
    book: { label: "ดูบน Klook →", href: asakusaTea, klook: true },
  },
  {
    area: "กินซ่า",
    venue: "Chazen กินซ่า เดิน 1 นาทีจากสถานีฮิกาชิกินซ่า",
    kind: "คลาสประสบการณ์ในห้องชงชาขนาด 4 เสื่อทาทามิครึ่ง",
    kimono: "แพ็กเกจกิโมโนที่กินซ่างดชั่วคราว (ใช้ Chazen อาซากุสะแทน)",
    english: "ญี่ปุ่นหรืออังกฤษ",
    time: "ประมาณ 45 นาที",
    price: "แบบกลุ่ม ¥3,500 แบบส่วนตัว ¥5,000 (2 คนขึ้นไป)",
    booking: "แบบฟอร์มทางการ ทุกต้นชั่วโมง 10:00–17:00 ค่ายกเลิก 50% ตั้งแต่ 7 วันก่อน",
    book: { label: "หน้า Chazen กินซ่า →", href: CHAZEN_GINZA_URL, klook: false },
  },
  {
    area: "อาซากุสะ",
    venue: "Chazen อาซากุสะ เดิน 2 นาทีจากประตูคามินาริมง",
    kind: "คลาสประสบการณ์ในห้องชงชา",
    kimono: "แพ็กเกจกิโมโน ¥8,000 (ประมาณ 2 ชม. ร้านห่างไป 5 นาที คืนกิโมโนภายใน 17:30)",
    english: "ญี่ปุ่นหรืออังกฤษ",
    time: "ประมาณ 45 นาที",
    price: "แบบกลุ่ม ¥3,500 แบบส่วนตัว ¥5,000 (2 คนขึ้นไป)",
    booking: "แบบฟอร์มทางการ ทุกต้นชั่วโมง 10:00–17:00",
    book: { label: "หน้า Chazen อาซากุสะ →", href: CHAZEN_ASAKUSA_URL, klook: false },
  },
  {
    area: "โทราโนมง",
    venue: "The Okura Tokyo ห้อง Chosho-an",
    kind: "ห้องชงชาแบบดั้งเดิมในโรงแรม",
    kimono: "ไม่มี",
    english: "ไม่ได้ระบุ",
    time: "ประมาณ 60 นาที (หรือ 30 นาที เฉพาะชาและขนม)",
    price: "คนละ ¥5,000 ขั้นต่ำ 2 คน (30 นาที: ¥3,000)",
    booking: "จองกับโรงแรมล่วงหน้า 7 วันขึ้นไป อังคาร พฤหัสบดี เสาร์ 12:00, 13:30, 15:00",
    book: { label: "หน้าจองของโรงแรม →", href: OKURA_URL, klook: false },
  },
  {
    area: "ฮาราจูกุ",
    venue: "Chikusuian ฮาราจูกุ เดิน 1 นาทีจากสถานีฮาราจูกุ (ทางออกทาเคชิตะ)",
    kind: "บทเรียนพิธีชงชากับผู้สอน สูงสุด 6 คน",
    kimono: "ไม่มี",
    english: "จองผ่านหน้าภาษาอังกฤษ (ราคาและเวลาเท่ากัน)",
    time: "ประมาณ 80 นาที (มีแพ็กเกจมัทฉะ 30 นาทีด้วย)",
    price: "¥5,720 (มัทฉะ 30 นาที ¥3,300 แบบไม่ต้องจอง 1 ถ้วย ¥1,600)",
    booking: "จองทางการ วันและเวลาที่กำหนด แบบไม่ต้องจองล่วงหน้า",
    book: { label: "หน้า Chikusuian →", href: CHIKUSUIAN_URL, klook: false },
  },
  {
    area: "บุงเกียว (เมจิโระ)",
    venue: "Hotel Chinzanso Tokyo",
    kind: "ห้องชงชาแบบดั้งเดิมในสวนของโรงแรม แบบส่วนตัว",
    kimono: "แต่งกิโมโนเพิ่มได้ เริ่มที่คนละ ¥22,000",
    english: "อังกฤษ จีน หรือญี่ปุ่น",
    time: "ประมาณ 1 ชม.",
    price: "¥90,000 ต่อกลุ่ม 1–3 คน",
    booking: "จองกับโรงแรมล่วงหน้า 10 วันขึ้นไป วันธรรมดา 13:00–17:00",
    book: { label: "หน้าพิธีชงชาของโรงแรม →", href: CHINZANSO_URL, klook: false },
  },
  {
    area: "ชินจูกุ",
    venue: "Maikoya ชินจูกุ",
    kind: "คลาสประสบการณ์ ใส่ชุดของตัวเอง",
    kimono: "ไม่รวมในแพ็กเกจนี้ (มีแพ็กเกจกิโมโนแยก)",
    english: "มี คลาสแบบกลุ่มภาษาอังกฤษ",
    time: "45–60 นาที",
    price: "ตามวันที่ แสดงในปฏิทินการจอง",
    booking: "ปฏิทินทางการ อายุ 7 ปีขึ้นไป มาถึงก่อน 10 นาที",
    book: { label: "หน้า Maikoya ชินจูกุ →", href: MAIKOYA_SHINJUKU_URL, klook: false },
  },
  {
    area: "ชิบูย่า",
    venue: "Cha An",
    kind: "คลาสประสบการณ์กับปรมาจารย์ชงชา",
    kimono: "ไม่มี",
    english: "ดูในหน้าจอง",
    time: "40–50 นาที",
    price: "ตามวันที่บน Klook",
    booking: "เลือกรอบเวลาบน Klook",
    book: { label: "ดูบน Klook →", href: chaAnTea, klook: true },
  },
  {
    area: "เมกุโระ",
    venue: "Aeru ห่างจากชิบูย่า 2 สถานี",
    kind: "คลาสประสบการณ์ (ผู้สอนสำนัก Omotesenke)",
    kimono: "ไม่มี",
    english: "มี ผู้สอนพูดภาษาอังกฤษ",
    time: "45 นาที",
    price: "ตามวันที่บน Klook",
    booking: "เลือกรอบเวลาบน Klook",
    book: { label: "ดูบน Klook →", href: meguroTea, klook: true },
  },
  {
    area: "โทโยสุ",
    venue: "ห้องส่วนตัวใกล้ teamLab Planets",
    kind: "คลาสประสบการณ์ (ผู้สอนสำนัก Urasenke)",
    kimono: "ไม่มี",
    english: "มี",
    time: "แสดงในหน้าจอง",
    price: "ตามวันที่บน Klook",
    booking: "เลือกรอบเวลาบน Klook",
    book: { label: "ดูบน Klook →", href: toyosuTea, klook: true },
  },
];

const tokyoPriceRows = [
  { venue: "Chazen กินซ่าหรืออาซากุสะ", session: "ประมาณ 45 นาที: บรรยาย บดชาด้วยโม่หิน สาธิต ขนม และตีชาเอง", price: "แบบกลุ่ม ¥3,500 แบบส่วนตัว ¥5,000 (2 คนขึ้นไป)", note: "รวมภาษี ญี่ปุ่นหรืออังกฤษ ทุกต้นชั่วโมง 10:00–17:00" },
  { venue: "Chazen อาซากุสะ พร้อมกิโมโน", session: "ประมาณ 2 ชม. สำหรับ 2 คน แต่งตัวที่ร้านกิโมโนก่อน คืนกิโมโนภายใน 17:30", price: "แบบรวมกลุ่ม ¥8,000 (อายุ 6 ปีลงมา ¥7,000) แบบส่วนตัว ¥9,000", note: "รวมภาษี แพ็กเกจกิโมโนที่กินซ่างดชั่วคราว" },
  { venue: "Chikusuian ฮาราจูกุ", session: "ประมาณ 80 นาที บทเรียนกับผู้สอน ชา 2 ถ้วยและขนมตามฤดูกาล สูงสุด 6 คน", price: "¥5,720", note: "รวมภาษี ภาษาอังกฤษเมื่อจองผ่านหน้าภาษาอังกฤษ" },
  { venue: "Chikusuian ฮาราจูกุ", session: "ประมาณ 30 นาที ตีชาเอง 1 ถ้วย (ต้องจอง) หรือรับชา 1 ถ้วย 15–20 นาที (ไม่ต้องจอง)", price: "¥3,300 (จอง) ¥1,600 (ไม่ต้องจอง)", note: "รวมภาษี ¥3,300 เป็นราคาช่วงเวลาจำกัด ปกติ ¥3,500" },
  { venue: "The Okura Tokyo ห้อง Chosho-an (โทราโนมง)", session: "ประมาณ 60 นาที ชงชาเอง ขั้นต่ำ 2 คน", price: "คนละ ¥5,000", note: "รวมภาษีและค่าบริการ 15% จองล่วงหน้า 7 วันขึ้นไป" },
  { venue: "The Okura Tokyo ห้อง Chosho-an", session: "ประมาณ 30 นาที มัทฉะและขนม ไม่ได้ชงเอง", price: "คนละ ¥3,000", note: "จองทางโทรศัพท์เท่านั้น" },
  { venue: "Imperial Hotel Tokyo ห้อง Toko-an (ฮิบิยะ)", session: "แพ็กเกจชา: มัทฉะและขนม ประมาณ 30 นาที สำหรับ 1–5 คน", price: "คนละ ¥5,000 (แขกของโรงแรม ¥4,750)", note: "รวมภาษี ไม่มีข้อกำหนดเรื่องการแต่งกาย จองออนไลน์ได้ถึง 2 วันก่อน หลังจากนั้นจองทางโทรศัพท์" },
  { venue: "Imperial Hotel Tokyo ห้อง Toko-an", session: "ประสบการณ์พิธีชงชา: ฟังคำอธิบายแล้วชงชาเอง ประมาณ 60 นาที สำหรับ 1–4 คน สูงสุด 8 คน", price: "คนละ ¥8,000 (แขกของโรงแรม ¥7,600)", note: "รวมภาษี นำถุงเท้ามาเอง ถ้ามีสีขาวให้ใส่สีขาว" },
  { venue: "Hotel Chinzanso Tokyo (บุงเกียว)", session: "ประมาณ 1 ชม. แบบส่วนตัว ราคาต่อกลุ่ม", price: "1–3 คน ¥90,000, 4–6 คน ¥120,000, 7–12 คน ¥180,000", note: "รวมภาษีและค่าบริการ วันธรรมดา จองล่วงหน้า 10 วันขึ้นไป แต่งกิโมโนเพิ่มเริ่มที่ ¥22,000" },
  { venue: "Maikoya อาซากุสะ / ชินจูกุ", session: "ประมาณ 90 นาทีพร้อมกิโมโน (อาซากุสะ) 45–60 นาทีใส่ชุดของตัวเอง (ชินจูกุ)", price: "ตามวันที่", note: "ราคาต่อคนแสดงในปฏิทินการจอง รวมภาษี" },
  { venue: "คลาสบน Klook (อาซากุสะ ชิบูย่า เมกุโระ โทโยสุ)", session: "40 นาที ถึง 1 ชม. 30 นาที", price: "แสดงในหน้าจองแต่ละรายการ", note: "ราคาเปลี่ยนตามวันที่" },
  { venue: "ร้านชาในสวนฮามะริคิวและริคุกิเอ็น", session: "มัทฉะ (ริคุกิเอ็นมีขนมสด) ไม่มีคลาส", price: "ค่าเข้าสวน ¥300 (65 ปีขึ้นไป ¥150) บวกชุดชา", note: "ราคาชุดชาแสดงไว้ที่ร้านชา ไม่มีในหน้าของสวน" },
];

const tokyoTimeRows = [
  { format: "คลาสสั้นแบบลงมือทำ (พบบ่อยที่สุด)", example: "Chazen กินซ่าหรืออาซากุสะ (45 นาที) Cha An ชิบูย่า (40–50 นาที) Aeru เมกุโระ (45 นาที) Maikoya ชินจูกุ (45–60 นาที)", time: "40–60 นาที" },
  { format: "เฉพาะชาและขนม", example: "คลาสสั้นของ The Okura Tokyo แพ็กเกจชาของ Imperial Hotel ห้อง Toko-an แพ็กเกจมัทฉะของ Chikusuian ฮาราจูกุ", time: "ประมาณ 30 นาที" },
  { format: "ห้องชงชาในโรงแรม", example: "The Okura Tokyo, Imperial Hotel ห้อง Toko-an (1–4 คน), Hotel Chinzanso Tokyo", time: "ประมาณ 60 นาที" },
  { format: "บทเรียนเต็มรูปแบบกับผู้สอน", example: "Chikusuian ฮาราจูกุ", time: "ประมาณ 80 นาที" },
  { format: "ใส่กิโมโนและพิธีชงชา", example: "Maikoya อาซากุสะ คลาสแบบนั่งโต๊ะใกล้วัดเซ็นโซจิ เวิร์กช็อปมัทฉะและกิโมโน", time: "ประมาณ 90 นาที" },
  { format: "ร้านกิโมโนก่อน แล้วเข้าห้องชงชา", example: "แพ็กเกจกิโมโนของ Chazen อาซากุสะ (ที่กินซ่างดชั่วคราว)", time: "ประมาณ 2 ชม." },
];

// "Is there a free tea ceremony in Tokyo?" — same rows and figures as the English page.
const freeRows = [
  { place: "คำตอบ: ไม่มีคลาสฟรีที่ประกาศไว้", what: "ไม่มีสถานที่ในโตเกียวในคู่มือนี้ที่ประกาศพิธีชงชาฟรี มัทฉะที่ถูกที่สุดอยู่ที่ร้านชาในสวนของเมือง", price: "ค่าเข้าสวน ¥300 และค่าชุดชาแยกต่างหาก", note: "ร้านชาในสวนไม่รับจอง" },
  { place: "สวนฮามะริคิว Nakajima no Ochaya", what: "มัทฉะในร้านชาบนเกาะกลางสระ ไม่มีคลาส", price: "ค่าเข้าสวน ¥300 (65 ปีขึ้นไป ¥150 วัยประถมลงมาฟรี) บวกชุดชา", note: "9:00–16:45 สั่งได้ถึง 16:30 ปิด 29 ธ.ค.–1 ม.ค." },
  { place: "สวนฮามะริคิว ทัวร์นำชมเรือนชา", what: "ทัวร์นำชมเรือนชาในสวนโดยอาสาสมัคร ประมาณ 40 นาที ไม่มีการเสิร์ฟชา", price: "ฟรีเมื่อจ่ายค่าเข้าสวน", note: "วันพฤหัสบดี 11:00, 12:00, 13:00, 14:00 รับ 25 คนแรก อายุระดับมัธยมต้นขึ้นไป ต้องใส่ถุงเท้าเมื่อเข้าด้านใน" },
  { place: "สวนริคุกิเอ็น Fukiage-chaya", what: "ชุดมัทฉะพร้อมขนม ไม่มีคลาส", price: "ค่าเข้าสวน ¥300 (65 ปีขึ้นไป ¥150) บวกชุดชา", note: "9:00–16:45 สั่งได้ถึง 16:30 จ่ายเงินสดหรือบัตรเครดิต" },
  { place: "Chikusuian ฮาราจูกุ แบบไม่ต้องจอง", what: "รับมัทฉะ 1 ถ้วยและขนมสดในห้องชงชา 15–20 นาที", price: "¥1,600", note: "ไม่ต้องจอง ญี่ปุ่นหรืออังกฤษ" },
  { place: "The Okura Tokyo คลาสสั้น", what: "มัทฉะและขนมตามฤดูกาล ประมาณ 30 นาที ไม่ได้ชงเอง", price: "¥3,000", note: "จองทางโทรศัพท์เท่านั้น" },
];

// "What happens at a Japanese tea ceremony?" — Chazen's 45-minute programme and the etiquette each venue states.
const flowSteps = [
  "ฟังบรรยายสั้น ๆ เรื่องชาและห้องชงชา (Chazen) ส่วนที่ Chikusuian บทเรียนเริ่มด้วยวิธีโค้งคำนับและวิธีชมโทโคโนมะ (มุมจัดแสดงของประดับในห้อง)",
  "บดใบชาเป็นมัทฉะด้วยโม่หิน (Chazen)",
  "ผู้ดำเนินพิธีชงมัทฉะ 1 ถ้วยให้ดูตรงหน้าเป็นการสาธิต พร้อมอธิบายอุปกรณ์ไปด้วย",
  "ทานขนมตามฤดูกาลก่อน แล้วจึงดื่มมัทฉะ และชมถ้วยกับอุปกรณ์ (Chikusuian สอนวิธีชม)",
  "ตีมัทฉะในถ้วยของตัวเองแล้วดื่ม",
];

const mannersPoints = [
  "ต้องถอดรองเท้า จึงควรใส่ถุงเท้า: Chikusuian ขอให้ใส่ถุงเท้าสีขาว (ซื้อที่ร้านได้ ¥300) และ Imperial Hotel ขอให้นำถุงเท้ามาเอง ถ้ามีสีขาวให้ใส่สีขาว",
  "Chazen และ Imperial Hotel ไม่มีข้อกำหนดเรื่องการแต่งกาย ส่วน Maikoya ขอให้งดหมวก กางเกงยีนส์ขาด และเสื้อแขนกุด",
  "มาถึงก่อน 10 นาที: Maikoya ชินจูกุให้ผู้ที่มาสายเข้าได้ไม่เกิน 5 นาทีหลังเวลาเริ่ม",
  "ไม่ต้องนั่งคุกเข่าตลอดเวลา: Maikoya ระบุว่าไม่จำเป็นต้องนั่งเซซะตลอด และขอใช้เก้าอี้ได้หากมีเก้าอี้ว่าง",
];

const steps = [
  {
    title: "เลือกย่านที่เข้ากับแผนวันนั้น",
    desc: "อาซากุสะถ้าอยากใส่กิโมโนร่วมพิธีชงชาแล้วเดินเที่ยววัดเซ็นโซจิต่อ กินซ่าสำหรับคลาส 45 นาทีที่เดิน 1 นาทีจากสถานีฮิกาชิกินซ่า ฮาราจูกุหรือชินจูกุระหว่างช้อปปิ้ง ชิบูย่าหรือเมกุโระสำหรับคลาสสั้นระหว่างแผนอื่น โทโยสุถ้าไป teamLab Planets อยู่แล้ว และห้องชงชาในโรงแรมถ้าอยากได้ห้องที่เงียบและเป็นทางการกว่า",
  },
  {
    title: "จองรอบเวลา",
    desc: `คลาสบน Klook และ Maikoya จองตามวันและเวลาในปฏิทิน โดยแสดงราคาของวันที่คุณเลือก Chazen และ Chikusuian รับจองบนเว็บไซต์ของตัวเองในราคาคงที่ ห้อง Toko-an ของ Imperial Hotel จองออนไลน์ได้ถึง 2 วันก่อน หลังจากนั้นจองทางโทรศัพท์ The Okura Tokyo ต้องจองล่วงหน้าอย่างน้อย 7 วัน และ Hotel Chinzanso Tokyo อย่างน้อย 10 วัน ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    title: "ตรวจสอบที่นั่งและข้อจำกัด",
    desc: "ท่านั่งแบบดั้งเดิมคือเซซะ คุกเข่าบนเสื่อทาทามิ คลาสที่อาซากุสะมีแบบนั่งเก้าอี้ที่โต๊ะ และ Maikoya ขอใช้เก้าอี้ได้หากมีเก้าอี้ว่าง คลาสที่รวมกิโมโนบางแห่งไม่แนะนำให้ผู้ตั้งครรภ์เข้าร่วม จึงควรอ่านรายละเอียดในหน้าจอง",
  },
  {
    title: "วางแผนเวลาคืนกิโมโน",
    desc: `Maikoya อาซากุสะให้ใส่กิโมโนได้ถึง 18:00 ของวันเดียวกัน ถ้าจองรอบเช้าหรือบ่ายต้น ๆ จะมีเวลาเดินเที่ยวอาซากุสะในชุดกิโมโน ถ้าคลาสไม่มีกิโมโน ร้านเช่ากิโมโนในอาซากุสะจะกำหนดเวลาคืนเอง ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const faqItems = [
  {
    q: "พิธีชงชาญี่ปุ่นในโตเกียวราคาเท่าไร",
    a: `¥3,500 ถึง ¥5,720 ต่อคน สำหรับคลาส 45–80 นาที ในสถานที่ในโตเกียวที่ประกาศราคา: ¥3,500 สำหรับประมาณ 45 นาทีที่ Chazen กินซ่าหรืออาซากุสะ (แบบส่วนตัว ¥5,000) ¥5,000 สำหรับประมาณ 60 นาทีที่ The Okura Tokyo (ขั้นต่ำ 2 คน) และ ¥5,720 สำหรับประมาณ 80 นาทีที่ Chikusuian ฮาราจูกุ ห้อง Toko-an ของ Imperial Hotel คิด ¥8,000 สำหรับประมาณ 60 นาที ถ้าใส่กิโมโน Chazen อาซากุสะคิด ¥8,000 สำหรับประมาณ 2 ชม. Maikoya และคลาสบน Klook ราคาตามวันที่ ส่วน Hotel Chinzanso Tokyo คิดราคาต่อกลุ่ม เริ่มที่ ¥90,000 ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ร่วมพิธีชงชาในโตเกียวได้ที่ไหน",
    a: `อาซากุสะ (Maikoya พร้อมกิโมโน และ Chazen ใกล้ประตูคามินาริมง) กินซ่า (Chazen เดิน 1 นาทีจากสถานีฮิกาชิกินซ่า) ฮาราจูกุ (Chikusuian เดิน 1 นาทีจากสถานีฮาราจูกุ) ชินจูกุ (Maikoya ภาษาอังกฤษ) ชิบูย่า เมกุโระ และโทโยสุ หรือห้องชงชาในโรงแรม The Okura Tokyo, Imperial Hotel และ Hotel Chinzanso Tokyo ใน 10 แห่งที่เทียบไว้ มี 8 แห่งที่จัดคลาสเป็นภาษาอังกฤษ ถ้าเป็นครั้งแรก Maikoya อาซากุสะรวมกิโมโนและสอนเป็นภาษาอังกฤษ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "มีพิธีชงชาฟรีในโตเกียวไหม",
    a: `ไม่มีสถานที่ในคู่มือนี้ที่ประกาศพิธีชงชาฟรี มัทฉะที่ถูกที่สุดอยู่ที่ร้านชาในสวนฮามะริคิวและริคุกิเอ็น จ่ายค่าเข้าสวน ¥300 และค่าชุดชาแยกต่างหาก เปิด 9:00 ถึง 16:45 ไม่ต้องจอง ส่วน Chikusuian ฮาราจูกุเสิร์ฟมัทฉะ 1 ถ้วยแบบไม่ต้องจองในราคา ¥1,600 นอกจากนี้สวนฮามะริคิวมีทัวร์นำชมเรือนชาฟรีโดยอาสาสมัครทุกวันพฤหัสบดี เวลา 11:00, 12:00, 13:00 และ 14:00 (ประมาณ 40 นาที ไม่มีการเสิร์ฟชา) ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ต้องจองพิธีชงชาในโตเกียวล่วงหน้าไหม",
    a: `ต้องจองทุกคลาส: Klook และ Maikoya เปิดให้จองรอบตามวันและเวลาที่กำหนด Chazen และ Chikusuian รับจองบนเว็บไซต์ของตัวเอง Imperial Hotel จองออนไลน์ได้ถึง 2 วันก่อน The Okura Tokyo ต้องแจ้งล่วงหน้า 7 วัน และ Hotel Chinzanso Tokyo 10 วัน ที่ไม่ต้องจองมีเพียงแบบรับชา 1 ถ้วย คือแพ็กเกจ ¥1,600 ของ Chikusuian และร้านชาในสวนฮามะริคิวและริคุกิเอ็น (9:00 ถึง 16:45) ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ควรร่วมพิธีชงชาที่โตเกียวหรือเกียวโต",
    a: "เกียวโตถ้ามีเกียวโตอยู่ในแผนเที่ยวแล้ว เพราะห้องชงชาอยู่ในย่านเก่าของกิออนและใกล้วัดคินคะคุจิ โตเกียวถ้าไม่ได้ไปเกียวโต หรือมีเวลาแค่ช่วงบ่าย อาซากุสะมีแบบใส่กิโมโนร่วมพิธีชงชาเหมือนกัน และกินซ่ากับชิบูย่ามีคลาส 40–50 นาที",
  },
];

// The English page's three Klook trip-prep blocks, each line translated; urls on the Thai locale path.
const BOOK_BEFORE: Partial<KlookTripPrepItem>[] = [
  {
    label: "โตเกียว: พิธีชงชาพร้อมใส่กิโมโนที่อาซากุสะ",
    ctaLabel: "ดูพิธีชงชาใส่กิโมโนที่อาซากุสะ →",
    why: "ตัวเลือกสำหรับมือใหม่ ประมาณ 90 นาทีรวมกิโมโน สอนเป็นภาษาอังกฤษ จึงไม่ต้องเตรียมอะไรเพิ่ม",
  },
  {
    label: "เช่ากิโมโน Kimono Yae อาซากุสะ",
    ctaLabel: "ดูเช่ากิโมโนอาซากุสะ →",
    why: "สำหรับคลาสที่ไม่มีกิโมโน ร้านอยู่ข้างประตูคามินาริมง และหน้าจองระบุให้คืนชุดภายใน 17:30 จึงควรจองพิธีชงชาให้อยู่ในช่วงเวลานั้น",
  },
  {
    label: "ทัวร์เดินเที่ยวอาซากุสะและวัดเซ็นโซจิครึ่งวัน",
    ctaLabel: "ดูทัวร์เดินเที่ยวอาซากุสะ →",
    why: "เดินชมประตูคามินาริมง ถนนนากามิเสะ และวัดเซ็นโซจิกับไกด์ภาษาอังกฤษ ออกเดินทาง 10:00 หรือ 13:00 จัดไว้ก่อนหรือหลังรอบพิธีชงชาที่อาซากุสะได้",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ห้องชงชามักอยู่ชั้นบนหรือในซอย ถ้ามาถึงช้าอาจพลาดรอบที่จองไว้",
  },
];

const TOKYO_SAME_DAY: Partial<KlookTripPrepItem>[] = [
  {
    label: "เช่ากิโมโนพร้อมทำผม Aiwafuku อาซากุสะ สาขา 1",
    ctaLabel: "ดูเช่ากิโมโนอาซากุสะ →",
    why: "สำหรับคลาสที่ไม่มีกิโมโน เช่น ชิบูย่าหรือห้องชงชาในโรงแรม หน้าจองระบุเป็นการเช่า 6 ชม. พร้อมทำผม จึงควรจองพิธีชงชาให้อยู่ในช่วงเวลานั้น",
  },
  {
    label: "โรงแรมย่านอุเอโนะและอาซากุสะ",
    ctaLabel: "ดูโรงแรมอุเอโนะและอาซากุสะ →",
    why: "คลาสใส่กิโมโนร่วมพิธีชงชาส่วนใหญ่อยู่ที่อาซากุสะ การพักห่างไปไม่กี่สถานีทำให้ไปรอบเช้าได้สะดวก",
  },
  {
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชม.)",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    why: "อาซากุสะ ชิบูย่า โทราโนมง และฝั่งชิโอโดเมะที่ฮามะริคิวตั้งอยู่ อยู่บนสาย Tokyo Metro หรือ Toei ทั้งหมด ตั๋ว 24 ชม. ใบเดียวใช้ไปพิธีชงชาและเที่ยวรอบ ๆ ได้",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ห้องชงชามักอยู่ชั้นบนหรือในซอย ต้องใช้แผนที่ได้จึงจะไปถึงรอบที่จองไว้ตรงเวลา",
  },
];

const KYOTO_SAME_DAY: Partial<KlookTripPrepItem>[] = [
  {
    label: "เช่ากิโมโนพร้อมทำผมที่กิออน",
    ctaLabel: "ดูเช่ากิโมโน →",
    why: "สำหรับห้องชงชาที่ไม่มีกิโมโน แต่ให้ตรวจสอบเวลาคืนชุดเทียบกับรอบพิธีชงชาก่อน",
  },
  {
    label: "ทัวร์เดินเที่ยวกิออนยามค่ำ",
    ctaLabel: "ดูทัวร์กิออนยามค่ำ →",
    why: "พิธีชงชาช่วงบ่ายแก่ ๆ ทำให้ช่วงค่ำว่าง และทัวร์นี้เดินย่านเดียวกันหลังพระอาทิตย์ตก",
  },
  {
    label: "โรงแรมในกิออน",
    ctaLabel: "ดูราคาโรงแรมกิออน →",
    why: "พักใกล้ห้องชงชา ไม่ต้องเดินทางข้ามเมืองก่อนรอบเช้า",
  },
  {
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดู eSIM บน Klook →",
    why: "ที่อยู่ในการจองอยู่ในย่านที่มีซอยแคบ ต้องใช้แผนที่ได้จึงจะไปถึงตรงเวลา",
  },
];

const localPrep = (items: KlookTripPrepItem[], copy: Partial<KlookTripPrepItem>[]) =>
  items.map((item, i) => withKlookLocale(item, LOCALE, copy[i]));

const bookBefore = localPrep(teaCeremonyTokyoBookBefore, BOOK_BEFORE);
const tokyoSameDay = localPrep(teaCeremonyTokyoSameDayPrep, TOKYO_SAME_DAY);
const kyotoSameDay = localPrep(teaCeremonySameDayPrep, KYOTO_SAME_DAY);

// GetYourGuide URLs stay the English page's; only the card text is translated.
const gygTokyo = { ...gygTokyoTeaCeremonies, title: "พิธีชงชาในโตเกียว", what: "รายการในโตเกียว ส่วนใหญ่อยู่ที่อาซากุสะ ชินจูกุ และชิบูย่า" };
const gygKyoto = { ...gygKyotoTeaCeremonies, title: "พิธีชงชาในเกียวโต", what: "รายการในเกียวโต ทั้งกิออน ร้านชาในสวนของวัดคิโยมิสึ และห้องชงชาในวัด" };
const gygJapan = { ...gygJapanTeaCeremonies, title: "พิธีชงชาในญี่ปุ่น", what: "พิธีชงชาทั้งหมดที่ GetYourGuide ขายในญี่ปุ่นในรายการเดียว มีประโยชน์ถ้าเมืองที่คุณไปไม่ใช่เกียวโตหรือโตเกียว" };

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function KimonoRentalCtas() {
  return (
    <>
      <KlookLink href={klookFor(asakusaKimonoYae.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        เช่ากิโมโนอาซากุสะ (Kimono Yae) →
      </KlookLink>
      <KlookLink href={klookFor(asakusaKimonoAiwafukuNo1.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        เช่ากิโมโนพร้อมทำผม (Aiwafuku) →
      </KlookLink>
    </>
  );
}

function LastChecked() {
  return (
    <>
      ตรวจสอบล่าสุด: {CHECKED} หน้าทางการ:{" "}
      <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen กินซ่า</a>,{" "}
      <a href={CHAZEN_ASAKUSA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen อาซากุสะ</a>,{" "}
      <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian ฮาราจูกุ</a>,{" "}
      <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya ชินจูกุ</a>,{" "}
      <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>พิธีชงชา The Okura Tokyo</a>,{" "}
      <a href={CHINZANSO_URL} target="_blank" rel="noopener" style={linkStyle}>พิธีชงชา Hotel Chinzanso Tokyo</a>,{" "}
      <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>จองห้อง Toko-an ของ Imperial Hotel</a>,{" "}
      <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya อาซากุสะ</a>,{" "}
      <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>สวนฮามะริคิว</a>,{" "}
      <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>สวนริคุกิเอ็น</a>
    </>
  );
}

export default function TeaCeremonyJapanThPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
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
            พิธีชงชาญี่ปุ่น โตเกียว 2026: <br />10 แห่ง ราคาและเวลา
          </h1>
          <p className={styles.heroSubtitle}>
            10 แห่งสำหรับร่วมพิธีชงชาญี่ปุ่นในโตเกียว ทั้งคลาสมือใหม่ที่อาซากุสะ กินซ่า ฮาราจูกุ ชินจูกุ ชิบูย่า เมกุโระ และโทโยสุ และห้องชงชาในโรงแรม 2 แห่ง พร้อมเวลาที่ใช้ ราคา และแห่งไหนรวมกิโมโนหรือมีผู้สอนภาษาอังกฤษ
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${monthLabel(updated.iso, LOCALE)}`, "เทียบ 10 แห่ง", "ราคาทางการ"].map((t) => (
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
            <strong>พิธีชงชาญี่ปุ่นในโตเกียว</strong>ราคา <strong>¥3,500 ถึง ¥5,720 ต่อคน</strong> สำหรับคลาส 45–80 นาที ในสถานที่ที่ประกาศราคา: ¥3,500 สำหรับประมาณ 45 นาทีที่ Chazen ¥5,000 สำหรับประมาณ 60 นาทีที่ The Okura Tokyo และ ¥5,720 สำหรับประมาณ 80 นาทีที่ Chikusuian ถ้าอยากดื่มมัทฉะ 1 ถ้วยโดยไม่เข้าคลาส เริ่มที่ ¥1,600 (Chikusuian แบบไม่ต้องจอง) หรือค่าเข้าสวน ¥300 และค่าชุดชาแยกต่างหากที่สวนฮามะริคิว ถ้าใส่กิโมโนใช้เวลาประมาณ 90 นาทีถึง 2 ชม. (Chazen อาซากุสะ ¥8,000) และใน 10 แห่งที่เทียบไว้ด้านล่าง มี 8 แห่งที่จัดคลาสเป็นภาษาอังกฤษ ทุกคลาสต้องจองล่วงหน้า ตรวจสอบเมื่อ {CHECKED} จากเว็บไซต์ทางการของแต่ละแห่ง
          </p>
        </section>

        <KlookTripPrep
          label="จองก่อนเดินทาง"
          heading="ควรจองอะไรก่อนไปร่วมพิธีชงชาในโตเกียว"
          intro="ตัวพิธีชงชา กิโมโนถ้าคลาสไม่มีให้ ทัวร์เดินเที่ยวสำหรับช่วงที่เหลือของวัน และอินเทอร์เน็ตมือถือเพื่อหาห้องชงชาที่อยู่ชั้นบนให้ทันเวลา ราคาบน Klook เปลี่ยนตามวันที่ จึงควรเปิดหน้าจองเพื่อดูราคาของวันที่คุณไป"
          items={bookBefore}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ที่ไหนในโตเกียว</p>
                <p className={styles.verdictStatValue}>อาซากุสะ กินซ่า ชินจูกุ ฮาราจูกุ ชิบูย่า และโรงแรม 2 แห่ง</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ใช้เวลา</p>
                <p className={styles.verdictStatValue}>45–60 นาที, 80–90 นาทีถ้ามีบทเรียนหรือกิโมโน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ราคา</p>
                <p className={styles.verdictStatValue}>¥3,500–¥5,720, ใส่กิโมโน ¥8,000 (Chazen)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>ครั้งแรก</p>
                <p className={styles.verdictStatValue}>Maikoya อาซากุสะ รวมกิโมโน</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ไม่ต้องมีพื้นฐานมาก่อน อาซากุสะสำหรับใส่กิโมโนร่วมพิธีชงชา กินซ่า ชิบูย่า หรือเมกุโระสำหรับคลาสสั้น ฮาราจูกุสำหรับบทเรียนเต็มรูปแบบ และห้องชงชาในโรงแรมหากต้องการบรรยากาศที่เงียบสงบกว่า สองเรื่องที่ควรตรวจสอบก่อนจองคือที่นั่ง เพราะส่วนใหญ่เป็น<em>เซซะ</em> คือนั่งคุกเข่า และข้อจำกัดสำหรับผู้ตั้งครรภ์ที่ระบุในหน้าจอง
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={asakusaTableTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                ดูพิธีชงชาแบบนั่งโต๊ะที่อาซากุสะ →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection} id="tokyo-places">
          <span className={styles.sectionLabel}>10 แห่ง</span>
          <h2 className={styles.sectionTitle}>ร่วมพิธีชงชาในโตเกียวได้ที่ไหน</h2>
          <p className={styles.bodyText}>
            ในคลาสมือใหม่ที่อาซากุสะ กินซ่า ฮาราจูกุ ชินจูกุ ชิบูย่า เมกุโระ หรือโทโยสุ หรือในห้องชงชาแบบดั้งเดิมของ The Okura Tokyo และ Hotel Chinzanso ซึ่งต้องจองล่วงหน้าทั้งหมด ถ้าเป็นครั้งแรก ให้จอง Maikoya อาซากุสะ ซึ่งรวมกิโมโน สอนเป็นภาษาอังกฤษ และยกเลิกฟรีได้ถึง 24 ชม. ก่อนเวลาบน Klook ตารางเรียงจากราคาที่ประกาศไว้ถูกที่สุด ไปจนถึงแห่งที่ราคาเปลี่ยนตามวันที่
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ย่าน", "สถานที่", "ห้องชงชาหรือคลาส", "กิโมโน", "ภาษาอังกฤษ", "ใช้เวลา", "ราคา", "วิธีจอง", "จอง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.area}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kind}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kimono}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.english}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.book.klook ? (
                          <KlookLink href={row.book.href} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
                            {row.book.label}
                          </KlookLink>
                        ) : (
                          <a href={row.book.href} target="_blank" rel="noopener" style={linkStyle}>
                            {row.book.label}
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked /> ราคาที่ระบุเป็นเงินเยนอ้างอิงจากเว็บไซต์ทางการของแต่ละแห่งและรวมภาษีแล้ว แถวของ Klook ระบุเฉพาะเวลา สิ่งที่รวม และเงื่อนไขที่ระบุไว้ในหน้าจอง ไม่ระบุราคาบน Klook ส่วน &ldquo;แสดงในหน้าจอง&rdquo; หมายถึงรายละเอียดไม่ได้ระบุไว้ จึงควรตรวจสอบในหน้าจองสำหรับวันที่คุณไป
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              จองพิธีชงชาใส่กิโมโนที่อาซากุสะ →
            </KlookLink>
            <KlookLink href={chaAnTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              จอง Cha An ที่ชิบูย่า →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            <KimonoRentalCtas />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            จองคลาสที่ไม่มีกิโมโนแต่อยากใส่กิโมโน ให้เช่าที่อาซากุสะก่อน คู่มือ{" "}
            <Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en" style={linkStyle}>เช่ากิโมโนอาซากุสะ (ภาษาอังกฤษ)</Link>{" "}
            บอกเวลาคืนชุด ซึ่งกำหนดว่ารอบพิธีชงชาจะช้าได้ถึงกี่โมง
          </p>
        </section>

        <section className={styles.comparisonSection} id="tokyo-free">
          <span className={styles.sectionLabel}>ฟรีและราคาประหยัด</span>
          <h2 className={styles.sectionTitle}>มีพิธีชงชาฟรีในโตเกียวไหม</h2>
          <p className={styles.bodyText}>
            ไม่มีสถานที่ในคู่มือนี้ที่ประกาศคลาสฟรี มัทฉะที่ถูกที่สุดอยู่ที่ร้านชาในสวนฮามะริคิวหรือริคุกิเอ็น จ่ายค่าเข้าสวน ¥300 และค่าชุดชาแยกต่างหาก ไม่ต้องจอง ส่วนทัวร์นำชมเรือนชาฟรีวันพฤหัสบดีของสวนฮามะริคิวเป็นการนำชมอาคารเรือนชา ไม่ใช่กิจกรรมพิธีชงชา
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่", "ได้อะไร", "ค่าใช้จ่าย", "เวลาและเงื่อนไข"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {freeRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {CHECKED} หน้าทางการ:{" "}
            <a href={HAMARIKYU_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>สวนฮามะริคิว (ค่าเข้าสวน ทัวร์นำชม)</a>,{" "}
            <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>Nakajima no Ochaya</a>,{" "}
            <a href={RIKUGIEN_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>สวนริคุกิเอ็น (ค่าเข้าสวน)</a>,{" "}
            <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>Fukiage-chaya</a>,{" "}
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian ฮาราจูกุ</a>,{" "}
            <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>The Okura Tokyo</a> สวนไม่ได้ประกาศราคาชุดชา ราคาติดไว้ที่ร้านชาแต่ละแห่ง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              หรือคลาส 45 นาทีที่เมกุโระ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection} id="tokyo-price">
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>พิธีชงชาในโตเกียวราคาเท่าไร</h2>
          <p className={styles.bodyText}>
            ¥3,500 ถึง ¥5,720 ต่อคน: ¥3,500 สำหรับคลาสรวมกลุ่ม 45 นาทีที่ Chazen กินซ่าหรืออาซากุสะ ¥5,000 สำหรับประมาณ 60 นาทีที่ The Okura Tokyo และ ¥5,720 สำหรับบทเรียน 80 นาทีที่ Chikusuian ฮาราจูกุ ห้อง Toko-an ของ Imperial Hotel ราคา ¥5,000 สำหรับมัทฉะและขนม และ ¥8,000 ถ้าชงชาเอง แพ็กเกจกิโมโนของ Chazen อาซากุสะราคา ¥8,000 ส่วน Hotel Chinzanso คิดราคาต่อกลุ่มส่วนตัว เริ่มที่ ¥90,000 และ Maikoya กับคลาสบน Klook ราคาตามวันที่
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สถานที่", "คลาส", "ราคา", "หมายเหตุ", "ตรวจสอบเมื่อ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoPriceRows.map((row) => (
                    <tr key={row.venue + row.session}>
                      <td className={styles.tdProvider}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.session}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{CHECKED}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked /> ราคาบน Klook แสดงในหน้าจองแต่ละรายการ ไม่ได้ระบุไว้ที่นี่
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ดูราคาอาซากุสะสำหรับวันที่คุณไป →
            </KlookLink>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ดูคลาส 45 นาทีที่เมกุโระ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} id="tokyo-booking">
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจองพิธีชงชาในโตเกียวล่วงหน้าไหม</h2>
          <p className={styles.bodyText}>
            ต้อง ทุกคลาสพิธีชงชาในโตเกียวต้องจองล่วงหน้า: Klook และ Maikoya เปิดให้จองรอบตามวันและเวลาที่กำหนด Chazen และ Chikusuian รับจองบนเว็บไซต์ของตัวเอง ห้อง Toko-an ของ Imperial Hotel จองออนไลน์ได้ถึง 2 วันก่อน (หลังจากนั้นจองทางโทรศัพท์) The Okura Tokyo ต้องแจ้งล่วงหน้า 7 วัน และ Hotel Chinzanso Tokyo 10 วัน ที่ไม่ต้องจองมีเพียงแบบรับชา 1 ถ้วย คือแพ็กเกจ ¥1,600 ของ Chikusuian และร้านชาในสวนฮามะริคิวและริคุกิเอ็น เปิด 9:00 ถึง 16:45 (สั่งได้ถึง 16:30) ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            Chazen เริ่มคลาสทุกต้นชั่วโมงตั้งแต่ 10:00 ถึง 17:00 และคิดค่ายกเลิก 50% ตั้งแต่ 7 วันก่อนสำหรับการจองแบบรวมกลุ่ม (100% ในวันก่อนหน้า) The Okura Tokyo จัดคลาส 60 นาทีวันอังคาร พฤหัสบดี และเสาร์ เวลา 12:00, 13:30 และ 15:00 ทริป 1 สัปดาห์จึงมีวันให้เลือก 3 วัน คลาสบน Klook ขายรอบเวลาตามวันที่ และแสดงราคาของวันที่คุณเลือกก่อนชำระเงิน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ดูวันว่างพิธีชงชาใส่กิโมโนที่อาซากุสะ →
            </KlookLink>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ดูวันว่างคลาสที่เมกุโระ →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>กิโมโน</span>
          <h2 className={styles.sectionTitle}>ควรแต่งตัวอย่างไรไปร่วมพิธีชงชาญี่ปุ่น</h2>
          <p className={styles.bodyText}>
            ใส่ชุดของตัวเองและถุงเท้าที่สะอาด เพราะต้องถอดรองเท้าก่อนขึ้นเสื่อทาทามิ จะใส่กิโมโนหรือไม่ก็ได้ Chazen ไม่มีข้อกำหนดเรื่องการแต่งกาย Chikusuian ฮาราจูกุขอให้ใส่ถุงเท้าสีขาว และขายให้คู่ละ ¥300 ถ้าลืม ส่วนแพ็กเกจกิโมโนของ Chazen อาซากุสะ (¥8,000 ประมาณ 2 ชม. ที่กินซ่างดชั่วคราว) จะแต่งตัวให้ที่ร้านกิโมโนก่อน ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText}>
            ถ้าอยากใส่กิโมโนร่วมพิธีชงชาในการจองครั้งเดียว ให้เลือกคลาสที่อาซากุสะที่รวมกิโมโน ที่ Maikoya อาซากุสะ เวลาที่จองคือเวลาเริ่มแต่งกิโมโน พิธีชงชาเริ่มประมาณ 30 นาทีหลังจากนั้น ใช้เวลาทั้งหมดประมาณ 90 นาที และใส่กิโมโนต่อได้ถึง 18:00 ผู้เข้าร่วมต้องมีอายุ 7 ปีขึ้นไป ตรวจสอบเมื่อ {CHECKED} จาก{" "}
            <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>mai-ko.com</a>
          </p>
          <p className={styles.bodyText}>
            สำหรับฮาราจูกุ ชินจูกุ ชิบูย่า เมกุโระ หรือห้องชงชาในโรงแรม ซึ่งแพ็กเกจข้างต้นไม่มีกิโมโน ให้เช่ากิโมโนก่อน คู่มือ{" "}
            <Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en" style={linkStyle}>เช่ากิโมโนอาซากุสะ (ภาษาอังกฤษ)</Link>{" "}
            เทียบเวลาคืนชุด ซึ่งกำหนดว่ารอบพิธีชงชาจะช้าได้ถึงกี่โมง และคู่มือ{" "}
            <Link href="/guides/attractions/kimono-rental-japan" hrefLang="en" style={linkStyle}>เช่ากิโมโนในญี่ปุ่น (ภาษาอังกฤษ)</Link>{" "}
            เทียบว่าเมืองไหนเหมาะกับการเช่ากิโมโน ตั้งแต่เกียวโตถึงคามาคุระและคานาซาวะ คำแนะนำมารยาทของ Maikoya ขอให้ทุกคนใส่ถุงเท้า และงดหมวก กางเกงยีนส์ขาด และเสื้อแขนกุด
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={matchaKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              เวิร์กช็อปมัทฉะและกิโมโน →
            </KlookLink>
            <KimonoRentalCtas />
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลา</span>
          <h2 className={styles.sectionTitle}>พิธีชงชาญี่ปุ่นใช้เวลานานเท่าไร</h2>
          <p className={styles.bodyText}>
            40 ถึง 60 นาทีสำหรับพิธีชงชาอย่างเดียว และประมาณ 90 นาทีถ้าใส่กิโมโน เพราะครึ่งชั่วโมงแรกใช้แต่งตัว ที่สั้นที่สุดในโตเกียวคือ Cha An ที่ชิบูย่า 40 ถึง 50 นาที
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["รูปแบบ", "ที่ไหนในโตเกียว", "ใช้เวลา", "ตรวจสอบเมื่อ"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoTimeRows.map((row) => (
                    <tr key={row.format}>
                      <td className={styles.tdProvider}>{row.format}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.example}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{CHECKED}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked />
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={chaAnTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              40–50 นาทีที่ Cha An ชิบูย่า →
            </KlookLink>
            <KlookLink href={toyosuTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ผู้สอนสำนัก Urasenke ที่โทโยสุ →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="วันเดียวกันในโตเกียว"
          heading="วันเดียวกันในโตเกียวควรจองอะไรเพิ่ม"
          intro="พิธีชงชาในโตเกียวใช้เวลา 40 นาทีถึงชั่วโมงครึ่ง เวลาที่เหลือของวันเที่ยวได้ตามอัธยาศัย รายการนี้คือสิ่งที่จองไว้ก่อนหรือหลังพิธีชงชาได้"
          items={tokyoSameDay}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>ในพิธีชงชาญี่ปุ่นทำอะไรบ้าง</h2>
          <p className={styles.bodyText}>
            ผู้ดำเนินพิธีชงมัทฉะ 1 ถ้วย คือชาเขียวผงที่ตีจนเป็นฟอง แล้วเสิร์ฟพร้อมขนมตามฤดูกาล คลาสสำหรับนักท่องเที่ยวส่วนใหญ่จะให้คุณได้ชงมัทฉะเองต่อจากนั้น พิธีชงชาญี่ปุ่น หรือ <strong>chanoyu</strong> หรือ <strong>sado</strong> แปลว่า &ldquo;วิถีแห่งชา&rdquo; เป็นศาสตร์แห่งการต้อนรับและความงามตามฤดูกาลที่ขัดเกลามาหลายศตวรรษ และคลาสสำหรับนักท่องเที่ยวในโตเกียวออกแบบมาสำหรับมือใหม่ คลาส 45 นาทีทั่วไปที่ Chazen มีลำดับดังนี้
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {flowSteps.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText}>
            ใช้เวลาประมาณ 45 นาทีที่ Chazen 60 นาทีที่ The Okura Tokyo และ Imperial Hotel และ 80 นาทีสำหรับบทเรียนเต็มรูปแบบของ Chikusuian มารยาทที่แต่ละแห่งขอไว้:
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {mannersPoints.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {CHECKED} หน้าทางการ:{" "}
            <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>Chazen (ลำดับคลาส)</a>,{" "}
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>Chikusuian (ตารางเวลา)</a>,{" "}
            <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>Imperial Hotel ห้อง Toko-an</a>,{" "}
            <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>Maikoya ชินจูกุ</a>
          </p>
          <p className={styles.bodyText}>
            คู่มือนี้เน้นข้อมูลเกี่ยวกับพิธีชงชา คือที่ไหน ใช้เวลาเท่าไร และจองอย่างไร ส่วนข้อมูลเกี่ยวกับชา เช่น อุจิ วาซุกะ และการบดมัทฉะด้วยโม่หิน ดู{" "}
            <Link href="/guides/attractions/japan-matcha-experiences" hrefLang="en" style={linkStyle}>คู่มือประสบการณ์มัทฉะ (ภาษาอังกฤษ)</Link>{" "}
            ถ้าอยากทำอาหารแทนชงชา{" "}
            <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en" style={linkStyle}>คลาสทำอาหารในโตเกียวสำหรับมือใหม่ (ภาษาอังกฤษ)</Link>{" "}
            สอนทำซูชิในประมาณ 1.5 ชม. ที่เที่ยวอื่นในเมือง ดู{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" hrefLang="en" style={linkStyle}>เที่ยวโตเกียว (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>จองพิธีชงชาในโตเกียวอย่างไร</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              จองพิธีชงชาใส่กิโมโนที่อาซากุสะบน Klook →
            </KlookLink>
            <KlookLink href={asakusaTableTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              จองพิธีชงชาแบบนั่งโต๊ะที่อาซากุสะ →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ควรรู้</span>
          <h2 className={styles.sectionTitle}>ต้องนั่งคุกเข่าในพิธีชงชาไหม</h2>
          <p className={styles.bodyText}>
            ไม่ใช่ทุกคลาส ท่านั่งแบบดั้งเดิมคือเซซะ คุกเข่าบนเสื่อทาทามิ แต่ Maikoya บอกว่าไม่จำเป็นต้องนั่งท่านั้นตลอด และขอใช้เก้าอี้ได้หากมีเก้าอี้ว่าง ส่วนคลาสแบบนั่งโต๊ะใกล้วัดเซ็นโซจิให้นั่งที่โต๊ะ สอบถามได้ตอนจอง คลาสที่รวมกิโมโนบางแห่งไม่แนะนำให้ผู้ตั้งครรภ์เข้าร่วม ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ครอบครัว</span>
          <h2 className={styles.sectionTitle}>เด็กร่วมพิธีชงชาในโตเกียวได้ไหม</h2>
          <p className={styles.bodyText}>
            ได้ แต่ให้ตรวจสอบอายุขั้นต่ำในหน้าจอง Maikoya อาซากุสะรับผู้เข้าร่วมที่มีอายุ 7 ปีขึ้นไป Hotel Chinzanso คิดราคาต่อกลุ่มสูงสุด 12 คน ครอบครัวจึงจองทั้งห้อง ไม่ใช่จองเป็นที่นั่ง ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <section className={styles.bodySection} id="tokyo-or-kyoto">
          <span className={styles.sectionLabel}>เกียวโต</span>
          <h2 className={styles.sectionTitle}>อยากร่วมพิธีชงชาที่เกียวโตแทน?</h2>
          <p className={styles.bodyText}>
            จองที่เกียวโตถ้ามีเกียวโตอยู่ในแผนเที่ยวแล้ว ห้องชงชาอยู่ในกิออน ใกล้วัดคิโยมิสึและวัดคินคะคุจิ ในย่านที่คุณตั้งใจไปเดินอยู่แล้ว และคลาสที่กิออนบน Klook มีกิโมโนให้ใส่หรือให้นั่งเก้าอี้ ห้องชงชาในเกียวโต ราคา (¥3,300 ถึง ¥7,000 สำหรับพิธีชงชาแบบรวมกลุ่มในตัวเมืองเกียวโต และ ¥1,500 สำหรับชา 1 ถ้วยที่อุจิ) และแห่งไหนรวมกิโมโน เทียบไว้ในคู่มือ{" "}
            <Link href="/th/guides/attractions/kyoto-tea-ceremony" style={linkStyle}>พิธีชงชา เกียวโต</Link>{" "}
            คู่มือนี้เน้นเฉพาะพิธีชงชาในโตเกียว เที่ยวต่อด้วย{" "}
            <Link href="/guides/attractions/kyoto-kimono-rental" hrefLang="en" style={linkStyle}>เช่ากิโมโนเกียวโต (ภาษาอังกฤษ)</Link>{" "}
            <Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en" style={linkStyle}>ทัวร์เดินกิออนยามค่ำ (ภาษาอังกฤษ)</Link>{" "}
            ช่วงค่ำ หรือดู{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>แผนเที่ยวเกียวโต 3 วัน (ภาษาอังกฤษ)</Link>{" "}
            และ{" "}
            <Link href="/guides/attractions/things-to-do-kyoto" hrefLang="en" style={linkStyle}>ที่เที่ยวเกียวโต (ภาษาอังกฤษ)</Link>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kyotoGionKimonoTeaCeremony.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ดูพิธีชงชาใส่กิโมโนที่กิออน →
            </KlookLink>
            <KlookLink href={klookFor(kyotoGionChairTeaCeremony.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              ดูพิธีชงชาแบบนั่งเก้าอี้ที่กิออน →
            </KlookLink>
            <KlookLink href={TEA_CEREMONY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              พิธีชงชาเกียวโตใกล้วัดคินคะคุจิ →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygKyotoTeaCeremonies} />
          </div>
        </section>

        <KlookTripPrep
          label="วันเดียวกันในเกียวโต"
          heading="วันเดียวกันในเกียวโตควรจองอะไรเพิ่ม"
          intro="พิธีชงชาใช้เวลา 1–2 ชม. เวลาที่เหลือของวันในเกียวโตวางแผนได้ตามอัธยาศัย รายการนี้คือสิ่งที่จองไว้ก่อนหรือหลังพิธีชงชาได้"
          items={kyotoSameDay}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="เวลาที่เหลือของวันในเกียวโต"
          intro="ถ้าร่วมพิธีชงชาที่เกียวโต จะเป็นกิจกรรมส่วนหนึ่งของแผนเที่ยวในวันนั้น ไม่ได้ใช้ทั้งวัน เปิดหน้าจองเพื่อดูราคาปัจจุบันของวันที่คุณไป"
          tours={[
            withKlookLocale(kyotoHighlightBusTour, LOCALE, { title: "ทัวร์รถบัสไฮไลต์เกียวโต 1 วัน", desc: "วัดคิโยมิสึ วัดคินคะคุจิ ศาลเจ้าฟูชิมิอินาริ และป่าไผ่อาราชิยามะ ในวันเดียวพร้อมไกด์" }),
            withKlookLocale(kyotoNaraArashiyamaTour, LOCALE, { title: "ทัวร์เกียวโตและนาระ 1 วัน: รถไฟซากาโนะ สวนนาระ และฟูชิมิอินาริ", desc: "ออกจากโอซาก้า เที่ยวอาราชิยามะ รถไฟชมวิวซากาโนะ สวนนาระ และเสาโทริอิของศาลเจ้าฟูชิมิอินาริ" }),
          ]}
        />

        <GygCompare
          slug="tea-ceremony-japan"
          heading="พิธีชงชาบน GetYourGuide"
          intro="ห้องชงชารับคนได้ครั้งละไม่กี่คน ในสัปดาห์ที่คนเยอะจึงเต็มเร็วเป็นอันดับต้น ๆ และการเลือกสถานที่สำคัญกว่าการเลือกช่องทางจอง GetYourGuide แยกรายการตามเมือง ถ้าทริปของคุณไม่ผ่านโตเกียวหรือเกียวโต รายการทั้งญี่ปุ่นจะมีประโยชน์ เรื่องที่นั่งและข้อจำกัดสำหรับผู้ตั้งครรภ์ข้างต้นใช้กับทุกช่องทางที่จอง"
          listings={[gygTokyo, gygKyoto, gygJapan]}
        />

        <Related
          items={[
            { href: "/guides/attractions/asakusa-kimono-rental", title: "เช่ากิโมโนอาซากุสะ (2026): เวลาคืน ทำผม และจุดถ่ายรูป (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "เที่ยวโตเกียว (2026): อะไรต้องจองก่อน อะไรเดินเข้าได้เลย (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/japan-matcha-experiences", title: "ประสบการณ์มัทฉะในญี่ปุ่น (2026): เทียบร้านชาที่อุจิ เกียวโต และโตเกียว (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/tokyo-cooking-class", title: "คลาสทำอาหารโตเกียว (2026): ทำซูชิและราเมน (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kimono-rental-japan", title: "เช่ากิโมโนในญี่ปุ่น 2026: ราคา เมืองที่เหมาะ และควรจองล่วงหน้าเท่าไร (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "เช่ากิโมโนเกียวโต (2026): ย่านไหน รวมอะไร คืนเมื่อไร (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/kyoto-maiko-dinner", title: "มื้อค่ำกับไมโกะในเกียวโต (2026): ประเภท กฎของกิออน และการจอง (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/nara-day-trip", title: "เที่ยวนาระไปเช้าเย็นกลับจากเกียวโตหรือโอซาก้า: เส้นทาง เวลา และค่าใช้จ่าย 2026 (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>จองพิธีชงชาในโตเกียว</h2>
            <p className={styles.ctaBannerDesc}>
              45 ถึง 90 นาที ราคา ¥3,500 ถึง ¥5,720 ที่อาซากุสะ กินซ่า ชินจูกุ ฮาราจูกุ หรือห้องชงชาในโรงแรม ตรวจสอบที่นั่งและเวลาคืนกิโมโนตอนจอง
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ดูพิธีชงชาใส่กิโมโนที่อาซากุสะ →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygJapanTeaCeremonies} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
