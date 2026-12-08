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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import { GygCompareButton } from "../../../../components/GygCompare";
import { gygSanrioPuroland } from "../../../../lib/gyg-links";
import {
  klookEsim,
  naritaLimousineBus,
  sanrioPurolandTicket,
  shibuyaFoodCultureWalkingTour,
  tokyoBaySunsetCruise,
  tokyoSightseeingBusTour,
  tokyoStayAreas,
  tokyoSubwayTicket,
  warnerBrosStudioTourTokyo,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/sanrio-puroland-tickets) section by section as of
// 2026-12-08 (task-jtk-20261207-TR01), the R06 version of 7 Dec 2026: same sections, tables, FAQ
// and Klook CTAs in the same order. Every figure, date and source is the English page's
// (puroland.jp, read 7 Dec 2026); nothing is added. Title term: "ตั๋ว Sanrio Puroland" — Thai
// sellers (Pelago th) write the park ซานริโอพูโรแลนด์ in the body and Sanrio Puroland in Latin.

const LOCALE = "th" as const;
const ROUTE = "/th/guides/attractions/sanrio-puroland-tickets";
const GYG_SLUG = "sanrio-puroland-tickets";
const TITLE = "ตั๋ว Sanrio Puroland 2026: ราคา PUROPASS ซื้อออนไลน์หรือหน้างาน";
const H1 = "ตั๋ว Sanrio Puroland 2026: ราคา ตั๋วเข้าก่อน PUROPASS และซื้อออนไลน์หรือหน้างาน";
const DESC =
  "ตั๋ว Sanrio Puroland 2026: ผู้ใหญ่ซื้อหน้างาน ¥3,900–¥6,900 ตามวันที่ ซื้อออนไลน์ถูกกว่า ¥100 ตั๋วเข้าก่อน PUROPASS ¥1,500 และควรใช้เวลากี่ชั่วโมง";

const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OPEN_TODAY = "9:00–18:00";

const TICKET_URL = klookFor(sanrioPurolandTicket.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SHINJUKU_HOTELS_URL = klookFor(tokyoStayAreas[0].url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const officialLink = { color: "var(--text)", fontWeight: 600 } as const;

function LastChecked({ sources }: { sources: { label: string; href: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      ตรวจสอบล่าสุด: {CHECKED_ISO} แหล่งข้อมูลอย่างเป็นทางการ:{" "}
      {sources.map((s, i) => (
        <span key={s.href}>
          {i > 0 ? ", " : ""}
          <a href={s.href} target="_blank" rel="noopener" style={officialLink}>
            {s.label}
          </a>
        </span>
      ))}
    </p>
  );
}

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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

const ticketTypeRows = [
  {
    ticket: "แนะนำ: Day Passport แบบ e-Passport อย่างเป็นทางการ (ตั๋วออนไลน์)",
    price: "ผู้ใหญ่ ¥3,800–¥6,800 เด็กและผู้สูงอายุ ¥2,700–¥5,700 (ถูกกว่าหน้างาน ¥100)",
    where: "ซื้อที่ puroland.jp ด้วยบัญชี Sanrio+ รวมการจองเวลาเข้าสวนแล้ว",
  },
  {
    ticket: "Day Passport (ตั๋ววันเดียว) ซื้อหน้างาน",
    price: "ผู้ใหญ่ ¥3,900–¥6,900 เด็ก (3–17 ปี) และผู้สูงอายุ (65 ปีขึ้นไป) ¥2,800–¥5,800 อายุต่ำกว่า 3 ปีเข้าฟรี",
    where: "ช่องขายตั๋ว เปิดตั้งแต่ 30 นาทีก่อนสวนเปิดจนถึง 90 นาทีก่อนสวนปิด",
  },
  {
    ticket: "Afternoon Passport (ตั๋วช่วงบ่าย เข้าได้ตั้งแต่ 14:00)",
    price: "ผู้ใหญ่ ¥2,800–¥4,600 เด็กและผู้สูงอายุ ¥2,500–¥4,300",
    where: "e-Passport อย่างเป็นทางการ หรือช่องขายตั๋ว",
  },
  {
    ticket: "ตั๋วจากตัวแทนจำหน่าย (Klook, KKday, MyRealTrip)",
    price: "ราคาของช่องทางซื้อนั้นสำหรับวันที่เลือก แสดงตอนชำระเงิน",
    where: "อยู่ในรายชื่อพาร์ตเนอร์จำหน่ายบนหน้าสำหรับนักท่องเที่ยวต่างชาติของ puroland.jp สอบถามเรื่องตั๋วกับช่องทางที่ซื้อ",
  },
  {
    ticket: "PUROPASS (บัตรสิทธิ์พิเศษ) แบบเข้าสวนก่อน: ตั๋วไม่ต้องรอคิวทางเข้า",
    price: "คนละ ¥1,500 หรือ ¥2,500 สำหรับ 2 คน ผู้ใหญ่และเด็กราคาเดียวกัน",
    where: "ขายล่วงหน้าทาง Lawson Ticket (ต้องสมัครสมาชิก) ไม่ใช่ตั๋วเข้าสวน",
  },
  {
    ticket: "PUROPASS ชมพาเหรด (ที่นั่งจอง)",
    price: "แถวหน้าสุด ¥3,000 ที่นั่ง S ¥2,000 ที่นั่ง A หรือที่ยืน ¥1,000",
    where: "ขายล่วงหน้าทาง Lawson Ticket มีจำนวนจำกัด",
  },
  {
    ticket: "PUROPASS ในสวน (โรงละคร เรือ และการพบตัวละคร)",
    price: "ราคาตามที่แสดงในสวนในวันนั้น",
    where: "ขายภายใน Puroland ในวันที่ไปเที่ยว",
  },
  {
    ticket: "VIP Tours (ทัวร์ VIP: ไกด์ส่วนตัว ช่องทางพิเศษ ที่นั่งชมพาเหรด และอาหาร)",
    price: "เริ่มต้น ¥400,000 สำหรับไม่เกิน 3 คน เพิ่มคนละ ¥120,000 (สูงสุด 10 คน)",
    where: "แบบฟอร์มคำขอที่ puroland.jp/language/plan-vip/ วันละ 1 กลุ่ม สูงสุด 5 ชั่วโมง",
  },
];

const priceRows = [
  {
    ticket: "แนะนำ: Day Passport ผู้ใหญ่ ซื้อหน้างาน",
    weekday: "¥3,900–¥5,600",
    weekend: "¥5,600–¥6,600",
    band: "¥3,900–¥6,900 ถ้าเป็น e-Passport อย่างเป็นทางการถูกกว่า ¥100",
  },
  { ticket: "Day Passport: ผู้ใหญ่ (18–64 ปี)", weekday: "¥3,900–¥5,600", weekend: "¥5,600–¥6,600", band: "¥3,900–¥6,900" },
  { ticket: "Day Passport: เด็ก (3–17 ปี) หรือผู้สูงอายุ (65 ปีขึ้นไป)", weekday: "¥2,800–¥4,500", weekend: "¥4,500–¥5,500", band: "¥2,800–¥5,800" },
  { ticket: "Afternoon Passport (เข้าได้ตั้งแต่ 14:00): ผู้ใหญ่", weekday: "¥2,800–¥3,800", weekend: "¥3,800–¥4,400", band: "¥2,800–¥4,600" },
  { ticket: "Afternoon Passport: เด็กหรือผู้สูงอายุ", weekday: "¥2,500–¥3,500", weekend: "¥3,500–¥4,100", band: "¥2,500–¥4,300" },
  { ticket: "อายุต่ำกว่า 3 ปี", weekday: "ฟรี", weekend: "ฟรี", band: "ฟรี" },
  { ticket: "PUROPASS แบบเข้าสวนก่อน (ซื้อเพิ่ม ไม่ใช่ตั๋วเข้าสวน)", weekday: "¥1,500", weekend: "¥1,500", band: "¥2,500 สำหรับ 2 คน" },
];

const gateRows = [
  {
    way: "แนะนำ: e-Passport อย่างเป็นทางการ ซื้อออนไลน์",
    weekday: "¥3,800–¥5,500",
    weekend: "¥5,500–¥6,500",
    saving: "ถูกกว่าราคาหน้างาน ¥100",
    reservation: "รวมแล้ว ยกเลิกได้ถึง 23:59 ของวันก่อนวันเข้าชม",
  },
  {
    way: "ซื้อที่ช่องขายตั๋วหน้างานในวันนั้น",
    weekday: "¥3,900–¥5,600",
    weekend: "¥5,600–¥6,600",
    saving: "ราคาตามปฏิทิน (เด็กและผู้สูงอายุ ¥2,800–¥5,500)",
    reservation: "ต้องจองแยก รอบเวลาในวันเดียวกันมีเฉพาะเมื่อยังเหลือ",
  },
  {
    way: "ซื้อหน้างาน + คูปองอย่างเป็นทางการสำหรับนักท่องเที่ยวต่างชาติ",
    weekday: "¥3,700–¥5,400",
    weekend: "¥5,400–¥6,400",
    saving: "ถูกกว่าราคาหน้างาน ¥200 คูปอง 1 ใบใช้ได้ไม่เกิน 5 คน ใช้ได้ถึง 31 มีนาคม 2027",
    reservation: "ต้องจองแยก และยังต้องต่อคิวที่ช่องขายตั๋ว",
  },
  {
    way: "วอเชอร์ Klook (เอเจนซีท่องเที่ยวออนไลน์)",
    weekday: "แสดงราคาของวันที่เลือกตอนชำระเงิน",
    weekend: "แสดงราคาของวันที่เลือกตอนชำระเงิน",
    saving: "ราคาและโปรโมชันของ Klook เอง เทียบกับแถว e-Passport สำหรับวันที่ไป",
    reservation: "ทำตามคำแนะนำในวอเชอร์ เงื่อนไขการยกเลิกของ Klook แสดงก่อนชำระเงิน",
  },
];

const hoursRows = [
  {
    period: "สรุป",
    weekday: "เปิด 9:00–10:00 ปิด 17:00 หรือ 18:00",
    weekend: "8:30–18:00 ถึงเดือนมกราคม และ 10:00–18:00 ตั้งแต่เดือนกุมภาพันธ์",
  },
  {
    period: "7–27 ธันวาคม 2026",
    weekday: "9:00–18:00 หรือ 9:30–17:00 (8:30–18:00 วันที่ 11 และ 25 ธันวาคม)",
    weekend: "8:30–18:00",
  },
  { period: "28 ธันวาคม 2026 – 5 มกราคม 2027", weekday: "8:30–18:00 ทุกวัน", weekend: "8:30–18:00" },
  {
    period: "8–31 มกราคม 2027",
    weekday: "9:30–17:00 (8:30–18:00 วันจันทร์ที่ 18 และ 25 มกราคม)",
    weekend: "8:30–18:00 (รวมวันจันทร์ที่ 11 มกราคม ซึ่งเป็นวันหยุดนักขัตฤกษ์)",
  },
  {
    period: "กุมภาพันธ์ – มีนาคม 2027",
    weekday: "10:00–17:00 (10:00–18:00 วันที่ 16 กุมภาพันธ์ และทุกวันตั้งแต่ 25 มีนาคม)",
    weekend: "10:00–18:00 (รวมวันหยุดนักขัตฤกษ์ 11 กุมภาพันธ์ 23 กุมภาพันธ์ และ 22 มีนาคม)",
  },
  {
    period: "วันปิดทำการ",
    weekday: "ธ.ค. 9, 10 / ม.ค. 6, 7, 13, 14 / ก.พ. 10, 17, 18, 24, 25 / มี.ค. 10, 11, 17, 18",
    weekend: "ไม่มีวันปิดทำการในวันเสาร์อาทิตย์จนถึง 31 มีนาคม 2027",
  },
  {
    period: "ช่องขายตั๋ว",
    weekday: "ตั้งแต่ 30 นาทีก่อนสวนเปิดจนถึง 90 นาทีก่อนสวนปิด",
    weekend: "เหมือนวันธรรมดา",
  },
  {
    period: "เวลาที่ควรใช้",
    weekday: "ทั้งวันหากต้องการดูพาเหรดทั้ง 2 รอบและการแสดงในโรงละครทั้ง 2 เรื่อง Afternoon Passport เข้าได้ตั้งแต่ 14:00",
    weekend: "เหมือนวันธรรมดา วันเสาร์อาทิตย์เปิดนานกว่า จึงมีรอบการแสดงช่วงเย็นเพิ่ม",
  },
  {
    period: "การเดินทาง",
    weekday: "เดิน 5 นาทีจากสถานี Tama Center (สาย Keio สาย Odakyu และ Tama Monorail)",
    weekend: "ประมาณ 30 นาทีจาก Shinjuku ด้วยรถไฟด่วนพิเศษสาย Keio",
  },
];

const bookingRows = [
  {
    route: "e-Passport อย่างเป็นทางการ: ตัวเลือกหลัก",
    when: "ก่อนวันเข้าชม ที่ puroland.jp (บัญชี Sanrio+) ถูกกว่าราคาช่องขายตั๋วในวันนั้น ¥100",
    rule: "เป็นพาสปอร์ตแบบเดียวที่รวมการจองเวลาเข้าสวน ใช้ได้เฉพาะวันที่ระบุ ยกเลิกได้ถึงวันก่อนวันเข้าชม",
  },
  {
    route: "วอเชอร์ Klook + การจองเวลาเข้าสวน",
    when: "ก่อนเดินทาง ชำระเงินผ่านหน้าภาษาไทยด้วยบัตรที่ออกในต่างประเทศได้",
    rule: "เงื่อนไขการยกเลิกของ Klook แสดงก่อนชำระเงิน ดูวิธีลงทะเบียนการจองเวลาเข้าสวนในวอเชอร์",
  },
  {
    route: "ตั๋วจากร้านสะดวกซื้อ Lawson หรือ FamilyMart",
    when: "ในญี่ปุ่น ที่ร้านหรือบนเว็บไซต์ภาษาญี่ปุ่นของร้าน",
    rule: "ใช้ได้เฉพาะวันที่ระบุและยกเลิกไม่ได้ การจองเวลาเข้าสวนต้องทำแยก",
  },
  {
    route: "ช่องขายตั๋วในวันนั้น",
    when: "ตั้งแต่ 30 นาทีก่อนสวนเปิดจนถึง 90 นาทีก่อนสวนปิด",
    rule: "ยังต้องจองเวลาเข้าสวน รอบเพิ่มเติมของวันนั้นเปิดช่วงสวนเปิด และมีเฉพาะเมื่อยังเหลือ",
  },
  {
    route: "PUROPASS บัตรสิทธิ์พิเศษ",
    when: "แบบเข้าสวนก่อนและที่นั่งชมพาเหรดขายล่วงหน้า (Lawson Ticket ต้องสมัครสมาชิก) ส่วนบัตรสำหรับโรงละครและเครื่องเล่นขายในสวนในวันนั้น",
    rule: "มีจำนวนจำกัด และขอคืนเงินไม่ได้หลังซื้อ",
  },
];

const busyRows = [
  {
    signal: "วันที่ราคาใกล้ระดับสูงสุด",
    meaning: "Puroland กำหนดราคาตามจำนวนผู้เข้าชมที่คาดไว้ และขยายช่วงราคาเมื่อ 1 สิงหาคม 2026 เพื่อกระจายผู้เข้าชม",
    action: "ซื้อพาสปอร์ตและจองเวลาเข้าสวนก่อนเดินทาง",
  },
  {
    signal: "วันที่ราคาใกล้ ¥3,900 (Day Passport ผู้ใหญ่)",
    meaning: "สวนคาดว่าวันนั้นจะมีผู้เข้าชมน้อย",
    action: "เป็นวันที่ถูกที่สุด และเหมาะที่สุดหากเลื่อนวันได้",
  },
  {
    signal: "ช่วงที่ช่องขายตั๋วคนเยอะ",
    meaning: "หน้าสำหรับนักท่องเที่ยวต่างชาติอย่างเป็นทางการแจ้งว่าอาจต้องรอ",
    action: "เตรียมตั๋วอิเล็กทรอนิกส์ไปเลย แทนการต่อคิวซื้อหน้างาน",
  },
  {
    signal: "วันปิดทำการ",
    meaning: "สวนมีวันที่ไม่เปิดให้บริการ ซึ่งแสดงอยู่ในตารางของสวน",
    action: "ดู puroland.jp/schedule/ ก่อนกำหนดวัน",
  },
];

const accessRows = [
  {
    from: "แนะนำ: จาก Shinjuku ด้วยสาย Keio",
    route: "รถไฟด่วนพิเศษสาย Keio ปลายทาง Hashimoto ลงที่สถานี Keio Tama Center ออกประตูตรวจตั๋วกลางแล้วเลี้ยวซ้าย",
    time: "ประมาณ 30 นาที แล้วเดิน 5 นาที",
    fare: "บัตร IC ¥356 ตั๋วกระดาษ ¥360",
  },
  {
    from: "จาก Shinjuku ด้วยสาย Odakyu",
    route: "สาย Odakyu ลงที่สถานี Odakyu Tama Center (ประมาณ 12 นาทีจาก Shin-Yurigaoka) ออกประตูตรวจตั๋วฝั่งตะวันตกแล้วเลี้ยวซ้าย",
    time: "เดิน 5 นาทีจากสถานี",
    fare: "ไม่ได้ระบุไว้ในหน้านี้ ดูตารางค่าโดยสารที่สถานี Odakyu Shinjuku",
  },
  {
    from: "Tachikawa",
    route: "Tama Monorail ไปสถานี Tama Center",
    time: "ประมาณ 23 นาที แล้วเดิน 5 นาที",
    fare: "—",
  },
  {
    from: "สนามบินนาริตะหรือฮาเนดะ",
    route: "รถบัสลีมูซีนสนามบินไปสถานี Keio Tama Center",
    time: "ประมาณ 90–140 นาที",
    fare: "จากนาริตะ ¥1,700 (เด็กครึ่งราคา)",
  },
];

const dayPlanRows = [
  {
    slot: "แนะนำ: ประมาณ 4 ชั่วโมง",
    plan: "พาเหรด 1 รอบ (25 นาที) KAWAII KABUKI (40 นาที) และ beyond words (25 นาที) พร้อมเวลาพบตัวละครและนั่งเรือ",
    ticket: "Day Passport ช่วงเช้า หรือ Afternoon Passport ตั้งแต่ 14:00",
  },
  {
    slot: "ช่วงเช้า ตั้งแต่สวนเปิดถึงประมาณ 13:00",
    plan: "KAWAII KABUKI 9:45 → พาเหรด 11:00 → beyond words 12:15 รับบัตรคิวดิจิทัลสำหรับพบตัวละครตอนสวนเปิด",
    ticket: "Day Passport",
  },
  {
    slot: "ช่วงบ่าย 14:00 ถึงเวลาปิด (ประมาณ 4 ชั่วโมง)",
    plan: "พาเหรด 15:00 → KAWAII KABUKI 16:00 → beyond words 17:35 สวนปิด 18:00",
    ticket: "Afternoon Passport ผู้ใหญ่เริ่มต้น ¥2,800",
  },
  {
    slot: "ทั้งวัน (8–9 ชั่วโมง)",
    plan: "พาเหรดทั้ง 2 รอบ (11:00 และ 15:00) การแสดงในโรงละครทั้ง 2 เรื่อง การพบตัวละคร เรือ และร้านค้า",
    ticket: "Day Passport เพิ่ม PUROPASS หากต้องการกำหนดเวลาดูการแสดงหรือเล่นเครื่องเล่น",
  },
];

const whoFor = [
  {
    title: "เลือก Day Passport ถ้า…",
    desc: "คุณอยากดูพาเหรดและการแสดง ซึ่งเป็นจุดเด่นของ Puroland มากกว่าเครื่องเล่น ผู้ใหญ่เที่ยวทั้งวันเริ่มต้น ¥3,900 ในวันที่ถูกที่สุด และสูงถึง ¥6,900 ในวันที่คนเยอะที่สุด ส่วนต่าง ¥3,000 นี้ขึ้นอยู่กับวันที่คุณเลือกทั้งหมด",
  },
  {
    title: "เลือก Afternoon Passport ถ้า…",
    desc: "คุณจัด Puroland แทรกกับแผนอื่น หรือมากับเด็กเล็กที่อยู่ทั้งวันไม่ไหว ตั๋วนี้เข้าได้ตั้งแต่ 14:00 ผู้ใหญ่เริ่มต้น ¥2,800 ถูกกว่า Day Passport ที่ถูกที่สุดประมาณ ¥1,000",
  },
  {
    title: "เลื่อนวันเที่ยว ถ้า…",
    desc: "ตารางเดินทางของคุณยังยืดหยุ่นได้ Puroland กำหนดราคาตามจำนวนผู้เข้าชมที่คาดไว้ และเพิ่มระดับราคาเมื่อ 1 สิงหาคม 2026 เพื่อกระจายผู้เข้าชมโดยเฉพาะ การเลื่อนไปวันที่ราคาถูกกว่าจึงเป็นวิธีประหยัดค่าตั๋วนี้ได้มากที่สุด",
  },
];

const steps = [
  {
    title: "ดูราคาของวันที่จะไป",
    desc: `Puroland ประกาศปฏิทินราคาแยกตามวันแทนราคาเดียว Day Passport ผู้ใหญ่อยู่ระหว่าง ¥3,900 ถึง ¥6,900 และบางราคาที่ต่ำกว่าจะไม่มีเลยในช่วงคนเยอะ เปิดปฏิทินก่อนเข้าหน้าซื้อตั๋ว ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "ซื้อพาสปอร์ต: e-Passport อย่างเป็นทางการ หรือ Klook",
    desc: "สวนแนะนำ e-Passport ของตัวเองว่าถูกกว่าช่องขายตั๋ว และเป็นพาสปอร์ตแบบเดียวที่รวมการจองเวลาเข้าสวน ต้องมีบัญชี Sanrio+ และยกเลิกได้ถึงวันก่อนวันเข้าชม Klook ขายตั๋วเข้าสวนแบบเดียวกันผ่านหน้าชำระเงินภาษาไทยพร้อมตั๋วอิเล็กทรอนิกส์ ซึ่งช่วยได้หากเว็บไซต์ญี่ปุ่นไม่รับบัตรที่ออกในต่างประเทศ",
  },
  {
    title: "ถ้าตั๋วไม่ใช่ e-Passport อย่างเป็นทางการ ให้ลงทะเบียนจองเวลาเข้าสวน",
    desc: `ขั้นตอนนี้คนพลาดกันบ่อย คำแนะนำเรื่องตั๋วอย่างเป็นทางการระบุว่าผู้ที่ไม่มีการจองเวลาเข้าสวนจะไม่ได้รับอนุญาตให้เข้า และไม่คืนเงินค่าพาสปอร์ต และการจองเวลาเข้าสวนอย่างเดียวก็เข้าสวนไม่ได้เช่นกัน ตรวจสอบข้อมูลเมื่อ ${CHECKED}`,
  },
  {
    title: "ซื้อ PUROPASS เพิ่มเฉพาะเมื่อการแสดง เครื่องเล่น หรือที่นั่งชมพาเหรดสำคัญกับคุณ",
    desc: "แบบเข้าสวนก่อนราคา ¥1,500 และที่นั่งชมพาเหรดราคา ¥1,000 ถึง ¥3,000 มีจำนวนจำกัดและขอคืนเงินไม่ได้ จึงควรซื้อหลังจากกำหนดวันแน่นอนแล้ว",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "ตั๋ว Sanrio Puroland ปี 2026 ราคาเท่าไร?",
    a: `Day Passport ซื้อหน้างานราคา ¥3,900 ถึง ¥6,900 สำหรับผู้ใหญ่อายุ 18–64 ปี และ ¥2,800 ถึง ¥5,800 สำหรับเด็กอายุ 3–17 ปีหรือผู้สูงอายุ 65 ปีขึ้นไป ขึ้นอยู่กับวันที่ ตั้งแต่ 7 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027 ผู้ใหญ่วันธรรมดาราคา ¥3,900 ถึง ¥5,600 และวันเสาร์อาทิตย์และวันหยุดนักขัตฤกษ์ ¥5,600 ถึง ¥6,600 ส่วน Afternoon Passport ที่เข้าได้ตั้งแต่ 14:00 ผู้ใหญ่ราคา ¥2,800 ถึง ¥4,600 เด็กอายุต่ำกว่า 3 ปีเข้าฟรี ตรวจสอบข้อมูลจาก puroland.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "ควรซื้อตั๋ว Sanrio Puroland ออนไลน์หรือซื้อหน้างาน?",
    a: `ซื้อออนไลน์ e-Passport อย่างเป็นทางการถูกกว่าราคาหน้างาน ¥100 และเป็นตั๋วแบบเดียวที่รวมการจองเวลาเข้าสวนซึ่งจำเป็นต้องมีจึงจะเข้าได้ นักท่องเที่ยวต่างชาติอาจเลือกแสดงคูปองส่วนลดอย่างเป็นทางการที่ช่องขายตั๋วเพื่อลด ¥200 แทน ใช้ได้ไม่เกิน 5 คน ถึง 31 มีนาคม 2027 แต่ยังต้องต่อคิวและจองเวลาเข้าสวนแยกเอง ตรวจสอบข้อมูลจาก puroland.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "ตั๋วไม่ต้องรอคิวของ Sanrio Puroland คุ้มไหม?",
    a: `ในวันเสาร์อาทิตย์และวันหยุดนักขัตฤกษ์ ส่วนใหญ่คุ้ม ตั๋วไม่ต้องรอคิวอย่างเป็นทางการคือ PUROPASS แบบเข้าสวนก่อน คนละ ¥1,500 หรือ ¥2,500 สำหรับ 2 คน ขายล่วงหน้าทาง Lawson Ticket ส่วนบัตรสำหรับโรงละคร เครื่องเล่น และการพบตัวละครขายในสวนในวันนั้น PUROPASS ไม่ใช่ตั๋วเข้าสวน จึงยังต้องมีพาสปอร์ตและการจองเวลาเข้าสวน และขอคืนเงินไม่ได้ ตรวจสอบข้อมูลจาก puroland.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "ควรใช้เวลาที่ Sanrio Puroland กี่ชั่วโมง?",
    a: `ประมาณ 4 ชั่วโมงพอสำหรับพาเหรด 1 รอบและการแสดงในโรงละครทั้ง 2 เรื่อง ในวันที่ 7 และ 12 ธันวาคม 2026 KAWAII KABUKI เริ่ม 9:45 พาเหรด 11:00 และ beyond words 12:15 และตั้งแต่ 14:00 จะมีชุดเดียวกันอีกครั้ง คือพาเหรด 15:00 KAWAII KABUKI 16:00 และ beyond words 17:35 หากอยากดูพาเหรดทั้ง 2 รอบให้อยู่ทั้งวัน ตรวจสอบข้อมูลจากตารางของ puroland.jp เมื่อ ${CHECKED}`,
  },
  {
    q: "ต้องจองตั๋ว Sanrio Puroland ล่วงหน้าไหม?",
    a: `ในทางปฏิบัติต้องจอง การเข้าสวนต้องมีการจองเวลาเข้าสวนสำหรับวันนั้นนอกเหนือจากพาสปอร์ต หากไม่มีจะไม่ได้รับอนุญาตให้เข้า ช่องขายตั๋วยังขายพาสปอร์ตในวันนั้นตั้งแต่ 30 นาทีก่อนสวนเปิดจนถึง 90 นาทีก่อนสวนปิด แต่การจองเวลาเข้าสวนในวันเดียวกันมีเฉพาะเมื่อยังเหลือที่ ตรวจสอบข้อมูลจาก puroland.jp เมื่อ ${CHECKED}`,
  },
];

const answerCards: KlookSameDayCard[] = [
  {
    kind: "โรงแรม",
    label: "โรงแรมย่าน Shinjuku",
    ctaLabel: "ดูโรงแรมย่าน Shinjuku บน Klook →",
    url: SHINJUKU_HOTELS_URL,
    why: "รถไฟด่วนพิเศษสาย Keio ไปสถานี Keio Tama Center ออกจาก Shinjuku และใช้เวลาประมาณ 30 นาที การพักย่าน Shinjuku จึงขึ้นรถไฟไปสวนได้จากสถานีใกล้ที่พัก ทันเวลาสวนเปิด 8:30 หรือ 9:30",
  },
  {
    kind: "eSIM",
    label: "eSIM ญี่ปุ่นของ Klook",
    ctaLabel: "ดูตัวเลือก eSIM บน Klook →",
    url: ESIM_URL,
    why: "เวลาการแสดง บัตรคิวดิจิทัลสำหรับพบตัวละคร และรอบจองเวลาเข้าสวนในวันเดียวกันอยู่บนโทรศัพท์ทั้งหมด จึงต้องมีอินเทอร์เน็ตมือถือภายในสวน ไม่ใช่แค่ Wi-Fi ของโรงแรม",
  },
];

const compareCards: KlookSameDayCard[] = [
  answerCards[0],
  {
    kind: "บัตรรถไฟใต้ดิน",
    label: "Tokyo Subway Ticket (24 / 48 / 72 ชั่วโมง)",
    ctaLabel: "ดู Tokyo Subway Ticket →",
    url: klookFor(tokyoSubwayTicket.url, LOCALE),
    why: "ไม่ได้ใช้ในวันไป Puroland (สาย Keio และสาย Odakyu ไป Tama Center ใช้บัตรนี้ไม่ได้) แต่ใช้ในวันเที่ยวในเมืองก่อนและหลัง นั่งสาย Tokyo Metro และ Toei ได้ 24, 48 หรือ 72 ชั่วโมง",
  },
  answerCards[1],
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "โรงแรมย่าน Shinjuku",
    ctaLabel: "ดูโรงแรมย่าน Shinjuku บน Klook →",
    url: SHINJUKU_HOTELS_URL,
    why: "ทั้งสาย Keio และสาย Odakyu ออกจาก Shinjuku และวิ่งไปถึง Tama Center การพักย่าน Shinjuku จึงขึ้นรถไฟไป Puroland ได้จากสถานีใกล้ที่พัก",
  },
  {
    label: "ทัวร์เดินชิมอาหารและวัฒนธรรม Shibuya ครึ่งวัน",
    ctaLabel: "ดูทัวร์เดินชิมอาหาร →",
    url: klookFor(shibuyaFoodCultureWalkingTour.url, LOCALE),
    why: "หน้าจองระบุว่า Day Passport ใช้เวลา 3 ถึง 5 ชั่วโมง จึงเหลืออีกครึ่งวันสำหรับทัวร์มีไกด์ครึ่งวันในใจกลางโตเกียว",
  },
  {
    label: "ล่องเรือชมพระอาทิตย์ตกอ่าวโตเกียว",
    ctaLabel: "ดูล่องเรือชมพระอาทิตย์ตก →",
    url: klookFor(tokyoBaySunsetCruise.url, LOCALE),
    why: "ล่องเรือช่วงเย็นผ่านสะพาน Rainbow Bridge และโตเกียวทาวเวอร์ ตรงกับเวลาที่ไฟเริ่มเปิด เหมาะเป็นแผนช่วงค่ำของวันที่ใช้ช่วงเช้าที่ Puroland",
  },
  {
    label: "รถบัสลีมูซีนสนามบินนาริตะ",
    ctaLabel: "ดูรถบัสลีมูซีน →",
    url: klookFor(naritaLimousineBus.url, LOCALE),
    why: "รถบัสสนามบินที่ใส่สัมภาระในช่องเก็บของใต้ท้องรถไปยังจุดจอดในใจกลางโตเกียว สำหรับวันเดินทางถึงก่อนวันเที่ยวสวนสนุก ดูรายชื่อจุดจอดใกล้โรงแรมก่อนจอง",
  },
];

const tourPicks = [
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "ทัวร์รถบัสเที่ยวโตเกียว 1 วัน",
    desc: "ทัวร์มีไกด์ไปสวนพระราชวังอิมพีเรียล อาซากุสะ และโตเกียวสกายทรี พร้อมออดิโอไกด์หลายภาษา",
  }),
  withKlookLocale(warnerBrosStudioTourTokyo, LOCALE, {
    title: "Warner Bros. Studio Tour Tokyo: The Making of Harry Potter",
    desc: "ตั๋วเข้าชมสตูดิโอทัวร์ที่ Toshimaen แบบระบุวันและเวลา จองได้ด้วยบัตรที่ออกในต่างประเทศ",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.th, { label: "ตั๋ว Sanrio Puroland" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ThSanrioPurolandTicketsPage({ updated }: { updated: PageUpdated }) {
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
            ตั๋วทุกประเภทของซานริโอพูโรแลนด์ (Sanrio Puroland) พร้อมราคาอย่างเป็นทางการปี 2026 สิ่งที่ได้จาก PUROPASS ตั๋วไม่ต้องรอคิว ควรซื้อออนไลน์หรือหน้างาน และต้องใช้เวลาเที่ยวกี่ชั่วโมง
          </p>
          <div className={styles.heroBadges}>
            {[`อัปเดต ${updatedLabel}`, "ราคาอย่างเป็นทางการ", "สวนสนุกในร่ม"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            ตั๋วซานริโอพูโรแลนด์ (Sanrio Puroland) ปี 2026 ราคา ¥3,900 ถึง ¥6,900 สำหรับ Day Passport ผู้ใหญ่ และ ¥2,800 ถึง ¥5,800 สำหรับเด็ก (3–17 ปี) หรือผู้สูงอายุ (65 ปีขึ้นไป) โดยกำหนดตามวันที่เข้าชมในปฏิทินอย่างเป็นทางการ ถ้าซื้อออนไลน์ e-Passport อย่างเป็นทางการ (ตั๋วออนไลน์ของสวน) ถูกกว่าราคาหน้างาน ¥100 และรวมการจองเวลาเข้าสวนที่ผู้เข้าชมทุกคนต้องมี ส่วนตั๋วที่ซื้อหน้างานในวันนั้นยังต้องจองเวลาเข้าสวน ซึ่งอาจเต็มแล้ว ตั๋วไม่ต้องรอคิวคือ PUROPASS แบบเข้าสวนก่อน คนละ ¥1,500 ซื้อเพิ่มจากพาสปอร์ต และประมาณ 4 ชั่วโมงพอสำหรับพาเหรด 1 รอบและการแสดงในโรงละครทั้ง 2 เรื่อง วันจันทร์ที่ 7 ธันวาคม สวนเปิด {OPEN_TODAY} ข้อมูลอย่างเป็นทางการ ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        <Disclosure />

        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
          <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
            ดูตั๋ว Sanrio Puroland สำหรับวันที่ไปบน Klook →
          </KlookLink>
          <GygCompareButton slug={GYG_SLUG} listing={gygSanrioPuroland} />
        </div>

        <KlookSameDayCards heading="จอง Puroland แล้ว? เตรียมที่พักและอินเทอร์เน็ตมือถือสำหรับทริปเดียวกัน" cards={answerCards} />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Day Passport ซื้อหน้างาน (ผู้ใหญ่)</p>
                <p className={styles.verdictStatValue}>¥3,900–¥6,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>e-Passport อย่างเป็นทางการ ซื้อออนไลน์</p>
                <p className={styles.verdictStatValue}>ถูกกว่าหน้างาน ¥100</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>สิ่งที่ต้องมีเพิ่ม</p>
                <p className={styles.verdictStatValue}>การจองเวลาเข้าสวน</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>จาก Shinjuku</p>
                <p className={styles.verdictStatValue}>ประมาณ 30 นาที (สาย Keio)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>สรุป:</strong> ราคากำหนดตามวันที่ ไม่ได้ขึ้นกับช่องทางซื้อ ให้เปิดปฏิทินของ Puroland แล้วเลื่อนไปวันที่ถูกกว่าถ้าทำได้ ซึ่งต่างกันได้ถึง ¥3,000 ต่อผู้ใหญ่ 1 คน ซื้อพาสปอร์ตก่อนเดินทาง และถ้าไม่ใช่ e-Passport อย่างเป็นทางการ (ซึ่งรวมการจองไว้แล้ว) ให้ลงทะเบียนจองเวลาเข้าสวนสำหรับวันเดียวกัน เพราะสวนไม่อนุญาตให้เข้าหากไม่มีการจอง ตรวจสอบข้อมูลจาก puroland.jp เมื่อ {CHECKED}
            </p>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              ดูตั๋ว Sanrio Puroland บน Klook →
            </KlookLink>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ตั๋ว Sanrio Puroland ราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Day Passport ผู้ใหญ่ราคา ¥3,900 ถึง ¥6,900 ที่หน้างาน และ Day Passport เด็กหรือผู้สูงอายุ ¥2,800 ถึง ¥5,800 กำหนดตามวันที่เข้าชม ส่วนตั๋วอื่นทั้งหมด ตั้งแต่ PUROPASS ตั๋วไม่ต้องรอคิวไปจนถึงทัวร์ VIP เป็นตั๋วที่ซื้อเพิ่มจากพาสปอร์ต
          </p>
          <Table
            head={["ประเภทตั๋ว", "ช่วงราคาอย่างเป็นทางการ", "ช่องทางซื้อ"]}
            rows={ticketTypeRows.map((r) => [r.ticket, r.price, r.where])}
          />
          <LastChecked
            sources={[
              { label: "ปฏิทินราคา puroland.jp", href: "https://www.puroland.jp/ticket/" },
              { label: "e-Passport อย่างเป็นทางการ puroland.jp", href: "https://www.puroland.jp/passport/e-passport/" },
              { label: "PUROPASS puroland.jp", href: "https://www.puroland.jp/puropass/" },
              { label: "หน้าสำหรับนักท่องเที่ยวต่างชาติ puroland.jp (พาร์ตเนอร์จำหน่าย)", href: "https://www.puroland.jp/language/" },
              { label: "VIP Tours puroland.jp", href: "https://www.puroland.jp/language/plan-vip/" },
            ]}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูตั๋ว Sanrio Puroland สำหรับวันที่ไปบน Klook →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ margin: "1.5rem 0 1rem" }}>
            ด้านล่างคือราคาช่องขายตั๋วในวันนั้นตามปฏิทิน แยกตามวันในสัปดาห์ สำหรับ 7 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027 โดยนับ 28 ธันวาคม ถึง 5 มกราคมเป็นราคาวันเสาร์อาทิตย์ ราคาเดือนมีนาคม 2027 ยังไม่มีในปฏิทิน
          </p>
          <Table
            head={["ตั๋ว (ราคาหน้างาน)", "วันธรรมดา", "เสาร์อาทิตย์และวันหยุดนักขัตฤกษ์", "ช่วงราคาทั้งหมดตั้งแต่ 1 ส.ค. 2026"]}
            rows={priceRows.map((r) => [r.ticket, r.weekday, r.weekend, r.band])}
          />
          <LastChecked
            sources={[
              { label: "ปฏิทินราคา puroland.jp", href: "https://www.puroland.jp/ticket/" },
              { label: "ราคาพาสปอร์ต puroland.jp (ปรับเมื่อ 1 ส.ค. 2026)", href: "https://www.puroland.jp/news/passport_information_2026/" },
              { label: "รายการพาสปอร์ต puroland.jp", href: "https://www.puroland.jp/passport/list/" },
              { label: "PUROPASS puroland.jp", href: "https://www.puroland.jp/puropass/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            Annual Passport (บัตรรายปี) ราคา ¥23,000 (ดิจิทัล) หรือ ¥25,000 (บัตร) สำหรับผู้ที่อายุ 18 ปีขึ้นไป และ ¥12,000 หรือ ¥14,000 สำหรับเด็ก มีบางวันที่ใช้ไม่ได้ หมู่คณะ 20 คนขึ้นไปได้ราคาหมู่คณะ
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ออนไลน์หรือหน้างาน</span>
          <h2 className={styles.sectionTitle}>ควรซื้อตั๋ว Sanrio Puroland ออนไลน์หรือซื้อหน้างาน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ซื้อออนไลน์ถูกกว่า ¥100 e-Passport อย่างเป็นทางการราคาต่ำกว่าราคาหน้างานของวันเดียวกัน ¥100 และเป็นตั๋วแบบเดียวที่รวมการจองเวลาเข้าสวน ส่วนลดจากราคาหน้างานที่มากที่สุดคือคูปองอย่างเป็นทางการสำหรับนักท่องเที่ยวต่างชาติ ลด ¥200 แต่ยังต้องต่อคิวที่ช่องขายตั๋วและจองเวลาเข้าสวนเอง
          </p>
          <Table
            head={["วิธีซื้อ", "ผู้ใหญ่ วันธรรมดา", "ผู้ใหญ่ เสาร์อาทิตย์และวันหยุดนักขัตฤกษ์", "เทียบกับราคาหน้างาน", "การจองเวลาเข้าสวน"]}
            rows={gateRows.map((r) => [r.way, r.weekday, r.weekend, r.saving, r.reservation])}
          />
          <LastChecked
            sources={[
              { label: "ปฏิทินราคา puroland.jp (ราคาช่องขายตั๋วในวันนั้น)", href: "https://www.puroland.jp/ticket/" },
              { label: "e-Passport อย่างเป็นทางการ puroland.jp", href: "https://www.puroland.jp/passport/e-passport/" },
              { label: "คูปองสำหรับนักท่องเที่ยวต่างชาติ puroland.jp", href: "https://www.puroland.jp/language/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            ช่วงราคา Day Passport ผู้ใหญ่ สำหรับ 7 ธันวาคม 2026 ถึง 28 กุมภาพันธ์ 2027 e-Passport ต้องใช้บัญชี Sanrio+ ส่วนคูปองใช้ได้กับการซื้อ Day Passport หรือ Afternoon Passport ที่ช่องขายตั๋ว 1 ครั้ง และใช้ร่วมกับคูปองอื่นไม่ได้ วอเชอร์ Klook เหมาะถ้าหน้าชำระเงินภาษาญี่ปุ่นไม่รับบัตรที่ออกในต่างประเทศ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              เทียบราคา Klook สำหรับวันที่ไป Puroland →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="จองไว้สำหรับทริปเดียวกับพาสปอร์ต Puroland" cards={compareCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลาเปิดปิด</span>
          <h2 className={styles.sectionTitle}>Sanrio Puroland เปิดกี่โมง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Sanrio Puroland เปิดระหว่าง 8:30 ถึง 10:00 และปิด 17:00 หรือ 18:00 ขึ้นอยู่กับวันที่ วันเสาร์อาทิตย์และวันหยุดนักขัตฤกษ์เปิด 8:30–18:00 จนถึงเดือนมกราคม 2027 และตั้งแต่เดือนกุมภาพันธ์สวนเปิด 10:00 บางวันพุธและวันพฤหัสบดีเป็นวันปิดทำการ จึงควรเช็กวันที่ก่อนซื้อ
          </p>
          <Table head={["ช่วงวันที่", "วันธรรมดา", "เสาร์อาทิตย์และวันหยุดนักขัตฤกษ์"]} rows={hoursRows.map((r) => [r.period, r.weekday, r.weekend])} />
          <LastChecked
            sources={[
              { label: "ตารางและปฏิทิน puroland.jp", href: "https://www.puroland.jp/schedule/" },
              { label: "คำแนะนำเรื่องตั๋ว puroland.jp", href: "https://www.puroland.jp/ticket/guidance/" },
              { label: "การเดินทาง puroland.jp", href: "https://www.puroland.jp/access/" },
            ]}
          />
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การจอง</span>
          <h2 className={styles.sectionTitle}>ต้องจองตั๋ว Sanrio Puroland ล่วงหน้าไหม?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ต้องจองเวลาเข้าสวน หากไม่มีการจองสำหรับวันนั้นจะไม่ได้รับอนุญาตให้เข้า แม้มีพาสปอร์ตแล้วก็ตาม ช่องขายตั๋วยังขายพาสปอร์ตในวันนั้น แต่การจองในวันเดียวกันมีเฉพาะเมื่อยังเหลือที่ จึงควรจองก่อนเดินทาง ซึ่ง e-Passport อย่างเป็นทางการทำได้ทั้งสองอย่างในการซื้อครั้งเดียว
          </p>
          <Table
            head={["วิธีจอง", "เมื่อไร", "เงื่อนไขการยกเลิกและการเข้าสวน"]}
            rows={bookingRows.map((r) => [r.route, r.when, r.rule])}
          />
          <LastChecked
            sources={[
              { label: "คำแนะนำเรื่องตั๋ว puroland.jp", href: "https://www.puroland.jp/ticket/guidance/" },
              { label: "รายการพาสปอร์ต puroland.jp", href: "https://www.puroland.jp/passport/list/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ควรเลือกแบบไหน:</strong> e-Passport อย่างเป็นทางการ ถ้าหน้าชำระเงินภาษาญี่ปุ่นรับบัตรของคุณ และวอเชอร์ Klook ถ้าไม่รับ หรือถ้าต้องการอ่านเงื่อนไขการยกเลิกเป็นภาษาไทยก่อนชำระเงิน ไม่ว่าแบบไหน การจองเวลาเข้าสวนคือขั้นตอนที่ตัดสินว่าคุณจะได้เข้าสวนหรือไม่
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูวันที่ว่างของ Sanrio Puroland บน Klook →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ตั๋วไม่ต้องรอคิว</span>
          <h2 className={styles.sectionTitle}>ตั๋วไม่ต้องรอคิวของ Sanrio Puroland คุ้มไหม?</h2>
          <p className={styles.bodyText}>
            ถ้าไปวันเสาร์อาทิตย์หรือวันหยุดนักขัตฤกษ์ ส่วนใหญ่คุ้ม ตั๋วไม่ต้องรอคิวของ Puroland เองคือ PUROPASS แบบเข้าสวนก่อน คนละ ¥1,500 (¥2,500 สำหรับ 2 คน) ให้เข้าอาคารก่อนผู้เข้าชมทั่วไป ส่วนบัตรสำหรับโรงละครและเครื่องเล่นขายในสวนในวันนั้น ปฏิทินกำหนดราคาแต่ละวันตามจำนวนผู้เข้าชมที่คาดไว้ วันที่ราคา ¥5,600 ขึ้นไปจึงเป็นวันที่การเข้าก่อนคุ้มค่า ส่วนวันธรรมดาที่ราคาใกล้ ¥3,900 แทบไม่ต่างกัน
          </p>
          <p className={styles.bodyText}>
            มี 3 เรื่องที่ควรรู้ก่อนจ่าย PUROPASS ไม่ใช่ตั๋วเข้าสวน จึงยังต้องมีพาสปอร์ตและการจองเวลาเข้าสวน บัตรที่ขายล่วงหน้าขายผ่าน Lawson Ticket (ระบบขายตั๋วของ Lawson) ซึ่งต้องมีบัญชีสมาชิก มีจำนวนจำกัด ใช้ไม่ได้หลังเวลาที่กำหนด และขอคืนเงินไม่ได้ และที่นั่งชมพาเหรดเป็น PUROPASS แยกต่างหาก ราคา ¥1,000 (ที่นั่ง A หรือที่ยืน) ถึง ¥3,000 (แถวหน้าสุด) ตอนนี้ตัวแทนจำหน่ายก็ขายตั๋ว Puroland แบบ &quot;ไม่ต้องรอคิว&quot; ด้วย ก่อนจ่ายให้ตรวจว่ารวม PUROPASS แบบเข้าสวนก่อนหรือมีแค่พาสปอร์ต และรวมการจองเวลาเข้าสวนหรือไม่ ระดับสูงสุดคือ VIP Tours (ทัวร์ VIP) ที่ขึ้นป้ายใหม่ในหน้าสำหรับนักท่องเที่ยวต่างชาติอย่างเป็นทางการ มีไกด์ส่วนตัวพูดภาษาญี่ปุ่นหรืออังกฤษนานสูงสุด 5 ชั่วโมง พร้อมช่องทางพิเศษ ที่นั่งจองชมพาเหรด และอาหารบุฟเฟต์ เริ่มต้น ¥400,000 สำหรับไม่เกิน 3 คน วันละ 1 กลุ่ม ต้องส่งคำขอ ตรวจสอบข้อมูลจาก puroland.jp เมื่อ {CHECKED}
          </p>
          <LastChecked
            sources={[
              { label: "PUROPASS puroland.jp", href: "https://www.puroland.jp/puropass/" },
              { label: "VIP Tours puroland.jp", href: "https://www.puroland.jp/language/plan-vip/" },
            ]}
          />
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>ทีละขั้นตอน</span>
          <h2 className={styles.sectionTitle}>จองตั๋ว Sanrio Puroland อย่างไร?</h2>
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
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ความหนาแน่น</span>
          <h2 className={styles.sectionTitle}>Sanrio Puroland คนเยอะที่สุดช่วงไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ดูจากปฏิทินราคาได้ดีที่สุด Puroland กำหนดราคาแต่ละวันตามจำนวนผู้เข้าชมที่คาดไว้ วันที่ราคาอยู่ระดับบนจึงเป็นวันที่สวนคาดว่าคนจะเยอะที่สุด
          </p>
          <Table head={["สัญญาณ", "ความหมาย", "สิ่งที่ควรทำ"]} rows={busyRows.map((r) => [r.signal, r.meaning, r.action])} />
          <LastChecked
            sources={[
              { label: "ประกาศปรับราคา puroland.jp", href: "https://www.puroland.jp/news/passport_information_2026/" },
              { label: "หน้าสำหรับนักท่องเที่ยวต่างชาติ puroland.jp", href: "https://www.puroland.jp/language/" },
              { label: "ตาราง puroland.jp", href: "https://www.puroland.jp/schedule/" },
            ]}
          />
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เลือกพาสปอร์ต</span>
          <h2 className={styles.sectionTitle}>Day Passport, Afternoon Passport หรือเลื่อนวัน?</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <BookingEsimCard lead="จอง Puroland แล้ว? เตรียมอินเทอร์เน็ตมือถือก่อนเดินทางถึงญี่ปุ่น" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การเดินทาง</span>
          <h2 className={styles.sectionTitle}>เดินทางจาก Shinjuku ไป Sanrio Puroland อย่างไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            นั่งรถไฟด่วนพิเศษสาย Keio (เคโอ) ปลายทาง Hashimoto จาก Shinjuku (ชินจูกุ) ไปลงสถานี Keio Tama Center ประมาณ 30 นาที บัตร IC ¥356 แล้วเดินประมาณ 5 นาทีถึงสวน สาย Odakyu และ Tama Monorail ก็จอดที่ Tama Center เช่นกัน
          </p>
          <Table
            head={["ต้นทาง", "เส้นทาง", "เวลา", "ค่าโดยสาร (ผู้ใหญ่)"]}
            rows={accessRows.map((r) => [r.from, r.route, r.time, r.fare])}
          />
          <LastChecked
            sources={[
              { label: "การเดินทาง puroland.jp", href: "https://www.puroland.jp/access/" },
              { label: "หน้าสำหรับนักท่องเที่ยวต่างชาติ puroland.jp", href: "https://www.puroland.jp/language/" },
              { label: "ตารางค่าโดยสารสถานี Shinjuku keio.co.jp", href: "https://www.keio.co.jp/global/routes/stations/shinjuku/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            ทั้งสองบริษัทรถไฟยังขายชุดพาสปอร์ตด้วย Keio Amusement Passport ขายที่สถานีสาย Keio และสาย Inokashira เฉพาะในวันที่ใช้ เป็น Day Passport รวมตั๋วรถไฟ 1 วันของสาย Keio และ Inokashira และนำไปแลกที่ช่องขายตั๋วของสวน ส่วน Odakyu ขาย EMot e-passport ที่รวมตั๋วไปกลับสาย Odakyu ทั้งสองแบบยังต้องจองเวลาเข้าสวน
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            สายเหล่านี้ไม่ใช่ Tokyo Metro หรือ Toei จึงใช้{" "}
            <Link href="/th/guides/attractions/tokyo-subway-ticket" style={officialLink}>
              Tokyo Subway Ticket
            </Link>{" "}
            กับเส้นทางนี้ไม่ได้ จ่ายค่าโดยสารสาย Keio หรือ Odakyu ด้วยบัตร IC ส่วนควรใช้บัตรไหนดูได้ใน{" "}
            <Link href="/guides/transport/tokyo-transportation" hrefLang="en" style={officialLink}>
              คู่มือการเดินทางในโตเกียว (ภาษาอังกฤษ)
            </Link>
          </p>
        </section>

        <KlookTripPrep
          label="จองสำหรับวันเดียวกัน"
          heading="วันไป Puroland ควรจองอะไรเพิ่ม?"
          intro="Puroland ใช้เวลาครึ่งวันในอาคารที่ Tama Center สิ่งที่ยังต้องจองจึงเป็นย่านที่พักและแผนสำหรับอีกครึ่งวัน"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เวลาที่ควรใช้</span>
          <h2 className={styles.sectionTitle}>ควรใช้เวลาที่ Sanrio Puroland กี่ชั่วโมง?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ประมาณ 4 ชั่วโมงพอสำหรับพาเหรด 1 รอบและการแสดงในโรงละครทั้ง 2 เรื่อง คือ KAWAII KABUKI และ beyond words หากอยากดูพาเหรดทั้ง 2 รอบให้อยู่ทั้งวัน เวลาด้านล่างมาจากตารางอย่างเป็นทางการของวันจันทร์ที่ 7 ธันวาคม 2026 (เปิด 9:00–18:00) และวันเสาร์ที่ 12 ธันวาคม (8:30–18:00) ซึ่งเวลาการแสดงตรงกัน เวลาเปลี่ยนตามวันที่ จึงควรเปิดตารางของวันที่คุณไป
          </p>
          <Table
            head={["ระยะเวลาเที่ยว", "สิ่งที่ทำได้ (ตาราง 7 และ 12 ธ.ค. 2026)", "ตั๋ว"]}
            rows={dayPlanRows.map((r) => [r.slot, r.plan, r.ticket])}
          />
          <LastChecked sources={[{ label: "ตาราง puroland.jp", href: "https://www.puroland.jp/schedule/" }]} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>สำหรับผู้ใหญ่</span>
          <h2 className={styles.sectionTitle}>Sanrio Puroland ผู้ใหญ่ไปเที่ยวคุ้มไหม?</h2>
          <p className={styles.bodyText}>
            คุ้ม ถ้าคุณชอบตัวละครของ Sanrio อย่าง Hello Kitty เพราะทั้งวันคือการแสดงในโรงละคร พาเหรด และการพบตัวละคร ไม่ใช่เครื่องเล่นหวาดเสียว และทั้งหมดอยู่ในร่ม ผู้ใหญ่อายุ 18–64 ปีจ่าย Day Passport เต็มราคา ¥3,900 ถึง ¥6,900 การเลือกวันธรรมดาหรือ Afternoon Passport จึงเป็นวิธีลดค่าใช้จ่าย
          </p>
          <p className={styles.bodyText}>
            เพราะอยู่ในร่ม จึงเหมาะเป็นวันสำรองเมื่อแผนกลางแจ้งต้องยกเลิกเพราะฝน ถ้าทริปมีวันเที่ยวสวนสนุกในโตเกียวเพียงวันเดียว{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" hrefLang="en" style={officialLink}>
              คู่มือที่เที่ยวในโตเกียว (ภาษาอังกฤษ)
            </Link>{" "}
            เปรียบเทียบกับดิสนีย์และสถานที่อื่นที่ต้องจองล่วงหน้า และ{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={officialLink}>
              แผนเที่ยวโตเกียวกับเด็ก (ภาษาอังกฤษ)
            </Link>{" "}
            จัดให้ Puroland มีวันของตัวเองทั้งวัน
          </p>
        </section>

        <FaqList items={faqItems} heading="คำถามที่พบบ่อย" />

        <KlookTourPicks
          heading="อีกครึ่งวันของวันไป Puroland"
          intro="หน้าจองของ Puroland ระบุว่าใช้เวลา 3 ถึง 5 ชั่วโมง จึงยังเหลือเวลาส่วนใหญ่ของวัน และทั้งสองรายการนี้จองได้ด้วยบัญชี Klook เดียวกับพาสปอร์ต ถ้าทริปเน้นสวนสนุกตัวละครมากกว่าวัด สตูดิโอทัวร์ Harry Potter ที่เนริมะคือที่ที่ใกล้เคียง Puroland ที่สุดในโตเกียว"
          tours={tourPicks}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            สวนสนุกอีกแห่งทางฝั่งตะวันตกของโตเกียว:{" "}
            <Link href="/guides/attractions/yomiuriland-tickets" hrefLang="en" style={linkStyle}>
              ตั๋ว Yomiuriland (ภาษาอังกฤษ)
            </Link>{" "}
            มีบัตร One-Day Pass และ After Pass ช่วงเย็น
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            สวนสนุกแห่งที่สองของ Sanrio คือ{" "}
            <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>
              Sanrio Harmonyland (ภาษาอังกฤษ)
            </Link>{" "}
            ที่โออิตะ Day Passport ราคา ¥3,600 หรือ ¥4,200
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            สำหรับแฟน Moomin{" "}
            <Link href="/guides/attractions/moominvalley-park-tickets" hrefLang="en" style={linkStyle}>
              Moominvalley Park (ภาษาอังกฤษ)
            </Link>{" "}
            ที่ฮันโนะ จังหวัดไซตามะ ขายบัตร 1 วันแบบซื้อล่วงหน้าราคา ¥3,900
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            สำหรับแฟนโดราเอมอน{" "}
            <Link href="/guides/attractions/fujiko-f-fujio-museum-tickets" hrefLang="en" style={linkStyle}>
              Fujiko F Fujio Museum (พิพิธภัณฑ์โดราเอมอน) (ภาษาอังกฤษ)
            </Link>{" "}
            ผู้ใหญ่ราคา ¥1,000 ต้องจองตั๋วแบบระบุเวลาล่วงหน้า
          </p>
        </section>

        <EsimCtaBottom />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "แผนเที่ยวโตเกียวกับเด็ก 5 วัน (2026) (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/ghibli-park-tickets", title: "ตั๋ว Ghibli Park (2026): ราคา วันเปิดขาย และวิธีซื้อจากต่างประเทศ (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/legoland-japan-tickets", title: "ตั๋ว LEGOLAND Japan (2026): ราคา เวลาเปิด และคุ้มไหม (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-disney-tickets", title: "ตั๋วดิสนีย์แลนด์โตเกียว (2026): บัตรระบุวัน และเลือกแลนด์หรือซี" },
            { href: "/th/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "ตั๋ว Warner Bros. Studio Tour Tokyo 2026: ราคา แพ็กเกจ แฮร์รี่ พอตเตอร์ โตเกียว" },
            { href: "/th/guides/attractions/fuji-q-highland-tickets", title: "ตั๋วฟูจิคิว ไฮแลนด์ 2026: ราคา" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "ตั๋วโตเกียวทาวเวอร์ (2026): ราคา Main Deck กับ Top Deck (ภาษาอังกฤษ)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "เที่ยวโตเกียว (2026): ที่ไหนต้องจองก่อน ที่ไหนเดินเข้าได้เลย (ภาษาอังกฤษ)" },
            { href: "/th/guides/attractions/tokyo-subway-ticket", title: "Tokyo Subway Ticket 2026: ตั๋วรถไฟใต้ดินโตเกียว 24 ชม. ¥1,000 72 ชม. ¥2,000" },
            { href: "/guides/transport/tokyo-transportation", title: "คู่มือการเดินทางในโตเกียว (2026): รถไฟ รถไฟใต้ดิน และบัตร IC (ภาษาอังกฤษ)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>ซื้อพาสปอร์ตให้เรียบร้อยก่อนเดินทาง</h2>
            <p className={styles.ctaBannerDesc}>
              Klook ขายตั๋วเข้า Sanrio Puroland ผ่านหน้าชำระเงินภาษาไทยพร้อมตั๋วอิเล็กทรอนิกส์ ซึ่งช่วยได้หากเว็บไซต์สถานที่ท่องเที่ยวญี่ปุ่นไม่รับบัตรของคุณ อย่าลืมลงทะเบียนจองเวลาเข้าสวนสำหรับวันเดียวกัน
            </p>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              ดูตั๋ว Sanrio Puroland →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
